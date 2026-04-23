#include "AuthController.h"
#include <drogon/drogon.h>
#include <json/json.h>

void AuthController::addCorsHeaders(const HttpResponsePtr& resp) const {
    resp->addHeader("Access-Control-Allow-Origin", "*");
    resp->addHeader("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
    resp->addHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
}

void AuthController::login(
    const HttpRequestPtr& req,
    std::function<void(const HttpResponsePtr&)>&& callback) const
{
    if (req->method() == Options) {
        auto resp = HttpResponse::newHttpResponse();
        resp->setStatusCode(k204NoContent);
        addCorsHeaders(resp);
        callback(resp);
        return;
    }

    auto body = req->getJsonObject();
    if (!body || !body->isMember("email") || !body->isMember("password")) {
        Json::Value err;
        err["message"] = "email and password are required";
        auto resp = HttpResponse::newHttpJsonResponse(err);
        resp->setStatusCode(k400BadRequest);
        addCorsHeaders(resp);
        callback(resp);
        return;
    }

    const std::string email = (*body)["email"].asString();

    // Stub: return 501 until auth service is fully wired
    Json::Value result;
    result["message"] = "authentication service is not yet configured";
    result["email"] = email;
    auto resp = HttpResponse::newHttpJsonResponse(result);
    resp->setStatusCode(k501NotImplemented);
    addCorsHeaders(resp);
    callback(resp);
}

void AuthController::logout(
    const HttpRequestPtr& req,
    std::function<void(const HttpResponsePtr&)>&& callback) const
{
    if (req->method() == Options) {
        auto resp = HttpResponse::newHttpResponse();
        resp->setStatusCode(k204NoContent);
        addCorsHeaders(resp);
        callback(resp);
        return;
    }

    Json::Value result;
    result["message"] = "logged out";
    auto resp = HttpResponse::newHttpJsonResponse(result);
    addCorsHeaders(resp);
    callback(resp);
}

void AuthController::refresh(
    const HttpRequestPtr& req,
    std::function<void(const HttpResponsePtr&)>&& callback) const
{
    if (req->method() == Options) {
        auto resp = HttpResponse::newHttpResponse();
        resp->setStatusCode(k204NoContent);
        addCorsHeaders(resp);
        callback(resp);
        return;
    }

    Json::Value result;
    result["message"] = "token refresh not yet implemented";
    auto resp = HttpResponse::newHttpJsonResponse(result);
    resp->setStatusCode(k501NotImplemented);
    addCorsHeaders(resp);
    callback(resp);
}
