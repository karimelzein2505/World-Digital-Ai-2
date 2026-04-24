#pragma once
#include <drogon/HttpController.h>

class AuthCtrl : public drogon::HttpController<AuthCtrl> {
public:
    METHOD_LIST_BEGIN
        ADD_METHOD_TO(AuthCtrl::signup,         "/v1/auth/signup",         drogon::Post, "CorsFilter");
        ADD_METHOD_TO(AuthCtrl::login,          "/v1/auth/login",          drogon::Post, "CorsFilter");
        ADD_METHOD_TO(AuthCtrl::me,             "/v1/auth/me",             drogon::Get,  "AuthFilter", "CorsFilter");
        ADD_METHOD_TO(AuthCtrl::refresh,        "/v1/auth/refresh",        drogon::Post, "AuthFilter", "CorsFilter");
        ADD_METHOD_TO(AuthCtrl::logout,         "/v1/auth/logout",         drogon::Post, "CorsFilter");
        ADD_METHOD_TO(AuthCtrl::forgotPassword, "/v1/auth/forgot-password",drogon::Post, "CorsFilter");
    METHOD_LIST_END

    void signup(const drogon::HttpRequestPtr& req,
                std::function<void(const drogon::HttpResponsePtr&)>&& cb);
    void login(const drogon::HttpRequestPtr& req,
               std::function<void(const drogon::HttpResponsePtr&)>&& cb);
    void me(const drogon::HttpRequestPtr& req,
            std::function<void(const drogon::HttpResponsePtr&)>&& cb);
    void refresh(const drogon::HttpRequestPtr& req,
                 std::function<void(const drogon::HttpResponsePtr&)>&& cb);
    void logout(const drogon::HttpRequestPtr& req,
                std::function<void(const drogon::HttpResponsePtr&)>&& cb);
    void forgotPassword(const drogon::HttpRequestPtr& req,
                        std::function<void(const drogon::HttpResponsePtr&)>&& cb);
};
