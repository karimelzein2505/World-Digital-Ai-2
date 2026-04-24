#pragma once
#include <string>
#include <vector>
#include <openssl/evp.h>
#include <openssl/rand.h>
#include <sstream>
#include <iomanip>
#include <stdexcept>

// PBKDF2-HMAC-SHA256 password hashing / verification
// Format: "pbkdf2$SHA256$<iterations>$<hex_salt>$<hex_hash>"
// Compatible with 210,000 iterations (OWASP 2023 recommendation for PBKDF2-SHA256)

namespace Password {

inline std::string hexEncode(const std::vector<uint8_t>& data) {
    std::ostringstream ss;
    for (uint8_t b : data) ss << std::hex << std::setw(2) << std::setfill('0') << (int)b;
    return ss.str();
}

inline std::vector<uint8_t> hexDecode(const std::string& hex) {
    std::vector<uint8_t> out(hex.size() / 2);
    for (size_t i = 0; i < out.size(); i++) {
        unsigned int b;
        std::istringstream(hex.substr(i * 2, 2)) >> std::hex >> b;
        out[i] = static_cast<uint8_t>(b);
    }
    return out;
}

inline std::string hash(const std::string& password, int iterations = 210000) {
    // Generate 32-byte salt
    std::vector<uint8_t> salt(32);
    if (RAND_bytes(salt.data(), (int)salt.size()) != 1)
        throw std::runtime_error("Failed to generate salt");

    // Derive key
    std::vector<uint8_t> key(32);
    if (PKCS5_PBKDF2_HMAC(
            password.c_str(), (int)password.size(),
            salt.data(), (int)salt.size(),
            iterations, EVP_sha256(),
            (int)key.size(), key.data()) != 1)
        throw std::runtime_error("PBKDF2 failed");

    return "pbkdf2$SHA256$" + std::to_string(iterations) +
           "$" + hexEncode(salt) +
           "$" + hexEncode(key);
}

inline bool verify(const std::string& password, const std::string& stored) {
    // Parse stored hash
    auto splitOn = [](const std::string& s, char delim) {
        std::vector<std::string> parts;
        std::istringstream iss(s);
        std::string part;
        while (std::getline(iss, part, delim)) parts.push_back(part);
        return parts;
    };
    auto parts = splitOn(stored, '$');
    if (parts.size() != 5 || parts[0] != "pbkdf2") return false;

    int iterations = std::stoi(parts[2]);
    auto salt = hexDecode(parts[3]);
    auto expectedKey = hexDecode(parts[4]);

    // Derive key from supplied password
    std::vector<uint8_t> key(expectedKey.size());
    if (PKCS5_PBKDF2_HMAC(
            password.c_str(), (int)password.size(),
            salt.data(), (int)salt.size(),
            iterations, EVP_sha256(),
            (int)key.size(), key.data()) != 1)
        return false;

    // Constant-time compare
    if (key.size() != expectedKey.size()) return false;
    uint8_t diff = 0;
    for (size_t i = 0; i < key.size(); i++) diff |= (key[i] ^ expectedKey[i]);
    return diff == 0;
}

} // namespace Password
