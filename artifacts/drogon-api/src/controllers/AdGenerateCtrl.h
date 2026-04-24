#pragma once
#include <drogon/HttpController.h>

class AdGenerateCtrl : public drogon::HttpController<AdGenerateCtrl> {
public:
    METHOD_LIST_BEGIN
        ADD_METHOD_TO(AdGenerateCtrl::generate, "/v1/ads/generate",         drogon::Post, "AuthFilter", "CorsFilter");
        ADD_METHOD_TO(AdGenerateCtrl::confirm,  "/v1/ads/confirm",          drogon::Post, "AuthFilter", "CorsFilter");
        ADD_METHOD_TO(AdGenerateCtrl::history,  "/v1/ads/history",          drogon::Get,  "AuthFilter", "CorsFilter");
    METHOD_LIST_END

    void generate(const drogon::HttpRequestPtr& req,
                  std::function<void(const drogon::HttpResponsePtr&)>&& cb);
    void confirm(const drogon::HttpRequestPtr& req,
                 std::function<void(const drogon::HttpResponsePtr&)>&& cb);
    void history(const drogon::HttpRequestPtr& req,
                 std::function<void(const drogon::HttpResponsePtr&)>&& cb);
};
