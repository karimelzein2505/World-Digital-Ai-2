#pragma once
#include <drogon/HttpController.h>

class CareerCtrl : public drogon::HttpController<CareerCtrl> {
public:
    METHOD_LIST_BEGIN
        ADD_METHOD_TO(CareerCtrl::apply, "/v1/career/apply", drogon::Post, "CorsFilter");
    METHOD_LIST_END

    void apply(const drogon::HttpRequestPtr& req,
               std::function<void(const drogon::HttpResponsePtr&)>&& cb);
};
