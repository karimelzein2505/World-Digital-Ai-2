#pragma once
#include <drogon/HttpController.h>

class EnterpriseCtrl : public drogon::HttpController<EnterpriseCtrl> {
public:
    METHOD_LIST_BEGIN
        ADD_METHOD_TO(EnterpriseCtrl::contact, "/v1/enterprise/contact", drogon::Post, "CorsFilter");
    METHOD_LIST_END

    void contact(const drogon::HttpRequestPtr& req,
                 std::function<void(const drogon::HttpResponsePtr&)>&& cb);
};
