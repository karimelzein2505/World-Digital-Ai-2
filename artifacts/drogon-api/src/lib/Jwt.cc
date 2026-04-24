#include "Jwt.h"
#include <openssl/hmac.h>
#include <openssl/evp.h>
#include <openssl/sha.h>
#include <openssl/rand.h>
#include <nlohmann/json.hpp>
#include <ctime>
#include <sstream>
#include <stdexcept>
#include <algorithm>

// ─────────────────────────────────────────────────────────────────────────────
// Base64url encode/decode (RFC 4648 §5, no padding)
// ─────────────────────────────────────────────────────────────────────────────
static std::string b64urlEncode(const unsigned char* data, size_t len) {
    static const char table[] = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";
    std::string out;
    out.reserve(((len + 2) / 3) * 4);
    for (size_t i = 0; i < len; i += 3) {
        unsigned char b0 = data[i];
        unsigned char b1 = (i + 1 < len) ? data[i + 1] : 0;
        unsigned char b2 = (i + 2 < len) ? data[i + 2] : 0;
        out += table[(b0 >> 2) & 0x3f];
        out += table[((b0 & 3) << 4) | (b1 >> 4)];
        if (i + 1 < len) out += table[((b1 & 0xf) << 2) | (b2 >> 6)];
        if (i + 2 < len) out += table[b2 & 0x3f];
    }
    return out;
}

static std::string b64urlEncodeStr(const std::string& s) {
    return b64urlEncode(reinterpret_cast<const unsigned char*>(s.data()), s.size());
}

static std::string b64urlDecode(const std::string& in) {
    auto ch2val = [](char c) -> int {
        if (c >= 'A' && c <= 'Z') return c - 'A';
        if (c >= 'a' && c <= 'z') return c - 'a' + 26;
        if (c >= '0' && c <= '9') return c - '0' + 52;
        if (c == '-') return 62;
        if (c == '_') return 63;
        return -1;
    };
    std::string out;
    int val = 0, bits = -8;
    for (char c : in) {
        int v = ch2val(c);
        if (v < 0) continue;
        val = (val << 6) + v;
        bits += 6;
        if (bits >= 0) {
            out += static_cast<char>((val >> bits) & 0xff);
            bits -= 8;
        }
    }
    return out;
}

// ─────────────────────────────────────────────────────────────────────────────
// HMAC-SHA256
// ─────────────────────────────────────────────────────────────────────────────
static std::string hmacSha256(const std::string& key, const std::string& data) {
    unsigned char hash[EVP_MAX_MD_SIZE];
    unsigned int hashLen = 0;
    HMAC(EVP_sha256(),
         key.data(), static_cast<int>(key.size()),
         reinterpret_cast<const unsigned char*>(data.data()), data.size(),
         hash, &hashLen);
    return b64urlEncode(hash, hashLen);
}

// ─────────────────────────────────────────────────────────────────────────────
// Public API
// ─────────────────────────────────────────────────────────────────────────────
namespace Jwt {

std::string sign(const Payload& payload, const std::string& secret, long expirySeconds) {
    using json = nlohmann::json;

    // Header
    json header = { {"alg", "HS256"}, {"typ", "JWT"} };
    std::string headerB64 = b64urlEncodeStr(header.dump());

    // Claims
    long now = static_cast<long>(std::time(nullptr));
    json claims = {
        {"sub",   payload.userId},
        {"email", payload.email},
        {"role",  payload.role},
        {"iat",   now},
        {"exp",   now + expirySeconds}
    };
    std::string claimsB64 = b64urlEncodeStr(claims.dump());

    std::string signingInput = headerB64 + "." + claimsB64;
    std::string signature    = hmacSha256(secret, signingInput);

    return signingInput + "." + signature;
}

Payload verify(const std::string& token, const std::string& secret) {
    using json = nlohmann::json;

    // Split into three parts
    auto dot1 = token.find('.');
    if (dot1 == std::string::npos) throw std::runtime_error("Invalid JWT format");
    auto dot2 = token.find('.', dot1 + 1);
    if (dot2 == std::string::npos) throw std::runtime_error("Invalid JWT format");

    std::string headerB64  = token.substr(0, dot1);
    std::string claimsB64  = token.substr(dot1 + 1, dot2 - dot1 - 1);
    std::string signature  = token.substr(dot2 + 1);

    // Verify signature
    std::string expected = hmacSha256(secret, headerB64 + "." + claimsB64);
    if (expected != signature) throw std::runtime_error("Invalid JWT signature");

    // Decode + parse claims
    std::string claimsJson = b64urlDecode(claimsB64);
    json claims = json::parse(claimsJson);

    // Check expiry
    long now = static_cast<long>(std::time(nullptr));
    long exp = claims.value("exp", 0L);
    if (now > exp) throw std::runtime_error("JWT expired");

    Payload p;
    p.userId = claims.value("sub", "");
    p.email  = claims.value("email", "");
    p.role   = claims.value("role", "user");
    return p;
}

std::string extractBearer(const std::string& authHeader) {
    const std::string prefix = "Bearer ";
    if (authHeader.size() > prefix.size() &&
        authHeader.substr(0, prefix.size()) == prefix) {
        return authHeader.substr(prefix.size());
    }
    return "";
}

} // namespace Jwt
