#pragma once

#include <drogon/HttpController.h>
#include <drogon/HttpResponse.h>

using namespace drogon;

class AuthController : public drogon::HttpController<AuthController> {
public:
    METHOD_LIST_BEGIN
        ADD_METHOD_TO(AuthController::login,    "/api/v1/auth/login",    Post, Options);
        ADD_METHOD_TO(AuthController::logout,   "/api/v1/auth/logout",   Post, Options);
        ADD_METHOD_TO(AuthController::refresh,  "/api/v1/auth/refresh",  Post, Options);
    METHOD_LIST_END

    void login(const HttpRequestPtr& req,
               std::function<void(const HttpResponsePtr&)>&& callback) const;

    void logout(const HttpRequestPtr& req,
                std::function<void(const HttpResponsePtr&)>&& callback) const;

    void refresh(const HttpRequestPtr& req,
                 std::function<void(const HttpResponsePtr&)>&& callback) const;

private:
    void addCorsHeaders(const HttpResponsePtr& resp) const;
};
