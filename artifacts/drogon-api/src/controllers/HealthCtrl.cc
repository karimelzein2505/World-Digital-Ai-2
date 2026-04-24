#include "HealthCtrl.h"
#include <drogon/HttpResponse.h>
#include <nlohmann/json.hpp>

void HealthCtrl::asyncHandleHttpRequest(
    const drogon::HttpRequestPtr& req,
    std::function<void(const drogon::HttpResponsePtr&)>&& callback) {

    nlohmann::json j = {
        {"status",  "ok"},
        {"service", "WorldDigital.ai API (C++ Drogon)"},
        {"version", "2.0.0"}
    };

    auto resp = drogon::HttpResponse::newHttpResponse();
    resp->setStatusCode(drogon::k200OK);
    resp->setContentTypeCode(drogon::CT_APPLICATION_JSON);
    resp->setBody(j.dump());
    callback(resp);
}
