#include "HealthController.h"
#include <drogon/drogon.h>
#include <json/json.h>
#include <chrono>
#include <ctime>
#include <iomanip>
#include <sstream>

void HealthController::check(
    const HttpRequestPtr& req,
    std::function<void(const HttpResponsePtr&)>&& callback) const
{
    Json::Value root;
    root["status"] = "ok";
    root["service"] = "worlddigitalai-api";
    root["version"] = "1.0.0";

    auto now = std::chrono::system_clock::now();
    auto t = std::chrono::system_clock::to_time_t(now);
    std::ostringstream oss;
    oss << std::put_time(std::gmtime(&t), "%Y-%m-%dT%H:%M:%SZ");
    root["timestamp"] = oss.str();

    auto resp = HttpResponse::newHttpJsonResponse(root);
    resp->addHeader("Access-Control-Allow-Origin", "*");
    resp->addHeader("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
    resp->addHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
    callback(resp);
}
