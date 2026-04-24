#include "UploadCtrl.h"
#include "lib/S3.h"
#include "config/Config.h"
#include <drogon/MultiPart.h>
#include <drogon/HttpResponse.h>
#include <nlohmann/json.hpp>
#include <cstdint>
#include <vector>
#include <string>
#include <algorithm>

static auto jsonResp(const nlohmann::json& j, drogon::HttpStatusCode code = drogon::k200OK) {
    auto resp = drogon::HttpResponse::newHttpResponse();
    resp->setStatusCode(code);
    resp->setContentTypeCode(drogon::CT_APPLICATION_JSON);
    resp->setBody(j.dump());
    return resp;
}

// Derive a MIME type string from file extension
static std::string mimeFromExtension(std::string_view ext) {
    // Lowercase the extension for comparison
    std::string e(ext);
    std::transform(e.begin(), e.end(), e.begin(), ::tolower);
    if (e == ".jpg" || e == ".jpeg") return "image/jpeg";
    if (e == ".png")  return "image/png";
    if (e == ".gif")  return "image/gif";
    if (e == ".webp") return "image/webp";
    if (e == ".svg")  return "image/svg+xml";
    if (e == ".pdf")  return "application/pdf";
    if (e == ".doc")  return "application/msword";
    if (e == ".docx") return "application/vnd.openxmlformats-officedocument.wordprocessingml.document";
    return "application/octet-stream";
}

static void handleUpload(const drogon::HttpRequestPtr& req,
                          std::function<void(const drogon::HttpResponsePtr&)>&& cb,
                          S3::Folder folder) {
    drogon::MultiPartParser mp;
    if (mp.parse(req) != 0) {
        cb(jsonResp({{"message", "Invalid multipart form data"}}, drogon::k400BadRequest));
        return;
    }

    auto& files = mp.getFiles();
    if (files.empty()) {
        cb(jsonResp({{"message", "No file provided"}}, drogon::k400BadRequest));
        return;
    }

    const auto& file     = files[0];
    std::string extSv    = std::string(file.getFileExtension());
    std::string mimeType = mimeFromExtension(extSv);
    size_t      sizeBytes    = file.fileLength();
    std::string originalName = file.getFileName();

    auto valid = S3::validateFile(folder, mimeType, sizeBytes);
    if (!valid.valid) {
        cb(jsonResp({{"message", valid.error}}, drogon::k400BadRequest));
        return;
    }

    const char* rawData = file.fileData();
    std::vector<uint8_t> data(rawData, rawData + sizeBytes);

    try {
        auto result = S3::upload(folder, data, mimeType, originalName);
        cb(jsonResp({{"url", result.url}, {"key", result.key}}));
    } catch (const std::exception& e) {
        cb(jsonResp({{"message", e.what()}}, drogon::k500InternalServerError));
    }
}

void UploadCtrl::uploadLogo(const drogon::HttpRequestPtr& req,
                             std::function<void(const drogon::HttpResponsePtr&)>&& cb) {
    handleUpload(req, std::move(cb), S3::Folder::Logos);
}

void UploadCtrl::uploadResume(const drogon::HttpRequestPtr& req,
                               std::function<void(const drogon::HttpResponsePtr&)>&& cb) {
    handleUpload(req, std::move(cb), S3::Folder::Resumes);
}

void UploadCtrl::uploadCoverLetter(const drogon::HttpRequestPtr& req,
                                    std::function<void(const drogon::HttpResponsePtr&)>&& cb) {
    handleUpload(req, std::move(cb), S3::Folder::CoverLetters);
}
