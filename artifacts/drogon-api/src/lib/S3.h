#pragma once
#include <cstdint>
#include <string>
#include <vector>

namespace S3 {

enum class Folder { Logos, Resumes, CoverLetters };

struct UploadResult {
    std::string key;
    std::string url;
};

// Validate file MIME type and size for a given folder
struct ValidationResult {
    bool valid = true;
    std::string error;
};
ValidationResult validateFile(Folder folder, const std::string& mimeType, size_t sizeBytes);

// Upload file bytes to S3 using AWS Signature v4 + libcurl
// Returns the S3 URL and key
UploadResult upload(Folder folder,
                    const std::vector<uint8_t>& data,
                    const std::string& mimeType,
                    const std::string& originalName);

// Convert Folder enum to path prefix
std::string folderPrefix(Folder f);

} // namespace S3
