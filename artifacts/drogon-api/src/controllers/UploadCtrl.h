#pragma once
#include <drogon/HttpController.h>

class UploadCtrl : public drogon::HttpController<UploadCtrl> {
public:
    METHOD_LIST_BEGIN
        ADD_METHOD_TO(UploadCtrl::uploadLogo,        "/v1/upload/logo",         drogon::Post, "AuthFilter", "CorsFilter");
        ADD_METHOD_TO(UploadCtrl::uploadResume,      "/v1/upload/resume",       drogon::Post, "AuthFilter", "CorsFilter");
        ADD_METHOD_TO(UploadCtrl::uploadCoverLetter, "/v1/upload/cover-letter", drogon::Post, "AuthFilter", "CorsFilter");
    METHOD_LIST_END

    void uploadLogo(const drogon::HttpRequestPtr& req,
                    std::function<void(const drogon::HttpResponsePtr&)>&& cb);
    void uploadResume(const drogon::HttpRequestPtr& req,
                      std::function<void(const drogon::HttpResponsePtr&)>&& cb);
    void uploadCoverLetter(const drogon::HttpRequestPtr& req,
                           std::function<void(const drogon::HttpResponsePtr&)>&& cb);
};
