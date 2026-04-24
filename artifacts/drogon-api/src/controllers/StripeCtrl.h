#pragma once
#include <drogon/HttpController.h>

class StripeCtrl : public drogon::HttpController<StripeCtrl> {
public:
    METHOD_LIST_BEGIN
        ADD_METHOD_TO(StripeCtrl::createCheckout,    "/v1/stripe/create-checkout-session", drogon::Post, "AuthFilter", "CorsFilter");
        ADD_METHOD_TO(StripeCtrl::createPortal,      "/v1/stripe/create-portal-session",  drogon::Post, "AuthFilter", "CorsFilter");
        ADD_METHOD_TO(StripeCtrl::webhook,           "/v1/stripe/webhook",                drogon::Post, "CorsFilter");
    METHOD_LIST_END

    void createCheckout(const drogon::HttpRequestPtr& req,
                        std::function<void(const drogon::HttpResponsePtr&)>&& cb);
    void createPortal(const drogon::HttpRequestPtr& req,
                      std::function<void(const drogon::HttpResponsePtr&)>&& cb);
    void webhook(const drogon::HttpRequestPtr& req,
                 std::function<void(const drogon::HttpResponsePtr&)>&& cb);
};
