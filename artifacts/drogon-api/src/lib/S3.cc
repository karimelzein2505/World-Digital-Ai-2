#include "S3.h"
#include "config/Config.h"
#include <curl/curl.h>
#include <openssl/hmac.h>
#include <openssl/sha.h>
#include <openssl/evp.h>
#include <nlohmann/json.hpp>
#include <openssl/rand.h>
#include <sstream>
#include <iomanip>
#include <ctime>
#include <stdexcept>
#include <algorithm>

namespace {

// Hex-encode bytes
std::string hexEncode(const unsigned char* data, size_t len) {
    std::ostringstream ss;
    for (size_t i = 0; i < len; i++)
        ss << std::hex << std::setw(2) << std::setfill('0') << (int)data[i];
    return ss.str();
}

// SHA-256 hash of a string, returned as hex
std::string sha256Hex(const std::string& data) {
    unsigned char hash[SHA256_DIGEST_LENGTH];
    EVP_MD_CTX* ctx = EVP_MD_CTX_new();
    EVP_DigestInit_ex(ctx, EVP_sha256(), nullptr);
    EVP_DigestUpdate(ctx, data.data(), data.size());
    EVP_DigestFinal_ex(ctx, hash, nullptr);
    EVP_MD_CTX_free(ctx);
    return hexEncode(hash, SHA256_DIGEST_LENGTH);
}

// HMAC-SHA256 returning raw bytes
std::vector<uint8_t> hmacSha256Raw(const std::string& key, const std::string& data) {
    std::vector<uint8_t> out(EVP_MAX_MD_SIZE);
    unsigned int outLen = 0;
    HMAC(EVP_sha256(),
         key.data(), (int)key.size(),
         reinterpret_cast<const unsigned char*>(data.data()), data.size(),
         out.data(), &outLen);
    out.resize(outLen);
    return out;
}

std::vector<uint8_t> hmacSha256Raw(const std::vector<uint8_t>& key, const std::string& data) {
    std::vector<uint8_t> out(EVP_MAX_MD_SIZE);
    unsigned int outLen = 0;
    HMAC(EVP_sha256(),
         key.data(), (int)key.size(),
         reinterpret_cast<const unsigned char*>(data.data()), data.size(),
         out.data(), &outLen);
    out.resize(outLen);
    return out;
}

// SHA-256 hash of raw bytes, returned as hex
std::string sha256HexBytes(const std::vector<uint8_t>& data) {
    unsigned char hash[SHA256_DIGEST_LENGTH];
    EVP_MD_CTX* ctx = EVP_MD_CTX_new();
    EVP_DigestInit_ex(ctx, EVP_sha256(), nullptr);
    EVP_DigestUpdate(ctx, data.data(), data.size());
    EVP_DigestFinal_ex(ctx, hash, nullptr);
    EVP_MD_CTX_free(ctx);
    return hexEncode(hash, SHA256_DIGEST_LENGTH);
}

std::string generateUUID() {
    unsigned char buf[16];
    RAND_bytes(buf, sizeof(buf));
    // Set version 4 and variant bits
    buf[6] = (buf[6] & 0x0f) | 0x40;
    buf[8] = (buf[8] & 0x3f) | 0x80;
    char uuid[37];
    snprintf(uuid, sizeof(uuid),
             "%02x%02x%02x%02x-%02x%02x-%02x%02x-%02x%02x-%02x%02x%02x%02x%02x%02x",
             buf[0], buf[1], buf[2],  buf[3],
             buf[4], buf[5], buf[6],  buf[7],
             buf[8], buf[9], buf[10], buf[11],
             buf[12], buf[13], buf[14], buf[15]);
    return std::string(uuid);
}

std::string generateKey(S3::Folder folder, const std::string& originalName) {
    std::string ext;
    auto dotPos = originalName.rfind('.');
    if (dotPos != std::string::npos) ext = originalName.substr(dotPos);
    return S3::folderPrefix(folder) + "/" + generateUUID() + ext;
}

// libcurl write callback for S3
size_t writeCallback(char* ptr, size_t size, size_t nmemb, std::string* data) {
    data->append(ptr, size * nmemb);
    return size * nmemb;
}

// libcurl read callback for S3 body
struct ReadState {
    const uint8_t* data;
    size_t offset;
    size_t total;
};

size_t readCallback(char* dest, size_t size, size_t nmemb, void* userp) {
    auto* st = reinterpret_cast<ReadState*>(userp);
    size_t remaining = st->total - st->offset;
    size_t toWrite = std::min(size * nmemb, remaining);
    if (toWrite == 0) return 0;
    memcpy(dest, st->data + st->offset, toWrite);
    st->offset += toWrite;
    return toWrite;
}

} // anonymous namespace

namespace S3 {

std::string folderPrefix(Folder f) {
    switch (f) {
        case Folder::Logos:        return "logos";
        case Folder::Resumes:      return "resumes";
        case Folder::CoverLetters: return "cover-letters";
    }
    return "uploads";
}

ValidationResult validateFile(Folder folder, const std::string& mimeType, size_t sizeBytes) {
    const size_t maxSize = 10ULL * 1024 * 1024; // 10MB
    if (sizeBytes > maxSize) return {false, "File exceeds 10MB limit"};

    if (folder == Folder::Logos) {
        static const std::vector<std::string> allowed = {
            "image/jpeg", "image/png", "image/gif", "image/webp", "image/svg+xml"
        };
        if (std::find(allowed.begin(), allowed.end(), mimeType) == allowed.end())
            return {false, "Logos must be JPEG, PNG, GIF, WebP, or SVG"};
    } else {
        // Resumes and cover letters
        static const std::vector<std::string> allowed = {
            "application/pdf",
            "application/msword",
            "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
        };
        if (std::find(allowed.begin(), allowed.end(), mimeType) == allowed.end())
            return {false, "Documents must be PDF or Word (.doc/.docx)"};
    }
    return {true, ""};
}

UploadResult upload(Folder folder, const std::vector<uint8_t>& data,
                    const std::string& mimeType, const std::string& originalName) {
    std::string keyId     = Config::awsKeyId();
    std::string keySecret = Config::awsKeySecret();
    std::string region    = Config::awsRegion();
    std::string bucket    = Config::s3Bucket();

    if (keyId.empty() || keySecret.empty() || bucket.empty())
        throw std::runtime_error("AWS S3 not configured (check AWS_ACCESS_KEY_ID, AWS_SECRET_ACCESS_KEY, S3_BUCKET_NAME)");

    std::string key = generateKey(folder, originalName);

    // Build date/time strings for AWS SigV4
    std::time_t now = std::time(nullptr);
    std::tm* utc    = std::gmtime(&now);
    char dateTimeBuf[17], dateBuf[9];
    std::strftime(dateTimeBuf, sizeof(dateTimeBuf), "%Y%m%dT%H%M%SZ", utc);
    std::strftime(dateBuf, sizeof(dateBuf), "%Y%m%d", utc);
    std::string dateTime(dateTimeBuf);
    std::string date(dateBuf);

    std::string host       = bucket + ".s3." + region + ".amazonaws.com";
    std::string url        = "https://" + host + "/" + key;
    std::string payloadHash = sha256HexBytes(data);

    // Canonical request
    std::string canonicalHeaders =
        "content-type:" + mimeType + "\n"
        "host:" + host + "\n"
        "x-amz-content-sha256:" + payloadHash + "\n"
        "x-amz-date:" + dateTime + "\n";

    std::string signedHeaders = "content-type;host;x-amz-content-sha256;x-amz-date";

    std::string canonicalReq =
        "PUT\n/" + key + "\n\n" +
        canonicalHeaders + "\n" +
        signedHeaders + "\n" +
        payloadHash;

    // String to sign
    std::string credScope = date + "/" + region + "/s3/aws4_request";
    std::string stringToSign =
        "AWS4-HMAC-SHA256\n" +
        dateTime + "\n" +
        credScope + "\n" +
        sha256Hex(canonicalReq);

    // Signing key derivation
    auto kDate    = hmacSha256Raw("AWS4" + keySecret, date);
    auto kRegion  = hmacSha256Raw(kDate, region);
    auto kService = hmacSha256Raw(kRegion, "s3");
    auto kSigning = hmacSha256Raw(kService, "aws4_request");
    auto sig      = hmacSha256Raw(kSigning, stringToSign);

    std::string sigHex = hexEncode(sig.data(), sig.size());
    std::string credential = keyId + "/" + credScope;
    std::string authHeader =
        "AWS4-HMAC-SHA256 Credential=" + credential +
        ", SignedHeaders=" + signedHeaders +
        ", Signature=" + sigHex;

    // Upload via libcurl
    CURL* curl = curl_easy_init();
    if (!curl) throw std::runtime_error("Failed to init curl for S3 upload");

    std::string respBody;
    ReadState readSt{data.data(), 0, data.size()};

    struct curl_slist* headers = nullptr;
    headers = curl_slist_append(headers, ("Host: " + host).c_str());
    headers = curl_slist_append(headers, ("Content-Type: " + mimeType).c_str());
    headers = curl_slist_append(headers, ("x-amz-date: " + dateTime).c_str());
    headers = curl_slist_append(headers, ("x-amz-content-sha256: " + payloadHash).c_str());
    headers = curl_slist_append(headers, ("Authorization: " + authHeader).c_str());

    curl_easy_setopt(curl, CURLOPT_URL, url.c_str());
    curl_easy_setopt(curl, CURLOPT_UPLOAD, 1L);
    curl_easy_setopt(curl, CURLOPT_READFUNCTION, readCallback);
    curl_easy_setopt(curl, CURLOPT_READDATA, &readSt);
    curl_easy_setopt(curl, CURLOPT_INFILESIZE_LARGE, (curl_off_t)data.size());
    curl_easy_setopt(curl, CURLOPT_HTTPHEADER, headers);
    curl_easy_setopt(curl, CURLOPT_WRITEFUNCTION, writeCallback);
    curl_easy_setopt(curl, CURLOPT_WRITEDATA, &respBody);
    curl_easy_setopt(curl, CURLOPT_SSL_VERIFYPEER, 1L);
    curl_easy_setopt(curl, CURLOPT_TIMEOUT, 60L);

    CURLcode res = curl_easy_perform(curl);
    long httpCode = 0;
    curl_easy_getinfo(curl, CURLINFO_RESPONSE_CODE, &httpCode);
    curl_slist_free_all(headers);
    curl_easy_cleanup(curl);

    if (res != CURLE_OK) throw std::runtime_error(std::string("S3 upload curl error: ") + curl_easy_strerror(res));
    if (httpCode < 200 || httpCode >= 300) throw std::runtime_error("S3 upload failed, HTTP " + std::to_string(httpCode) + ": " + respBody);

    return {key, "https://" + host + "/" + key};
}

} // namespace S3
