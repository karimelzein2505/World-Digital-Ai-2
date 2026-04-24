#pragma once
#include <drogon/HttpSimpleController.h>

class HealthCtrl : public drogon::HttpSimpleController<HealthCtrl> {
public:
    void asyncHandleHttpRequest(
        const drogon::HttpRequestPtr& req,
        std::function<void(const drogon::HttpResponsePtr&)>&& callback) override;

    PATH_LIST_BEGIN
        PATH_ADD("/health", drogon::Get);
        PATH_ADD("/v1/health", drogon::Get);
    PATH_LIST_END
};
