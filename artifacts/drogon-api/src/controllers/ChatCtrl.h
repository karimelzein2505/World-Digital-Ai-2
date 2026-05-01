#pragma once
#include <drogon/HttpController.h>

class ChatCtrl : public drogon::HttpController<ChatCtrl> {
public:
    METHOD_LIST_BEGIN
    ADD_METHOD_TO(ChatCtrl::chat,  "/v1/chat",  drogon::Post, "CorsFilter");
    ADD_METHOD_TO(ChatCtrl::debug, "/v1/debug", drogon::Get,  "CorsFilter");
    METHOD_LIST_END

    void chat(const drogon::HttpRequestPtr& req,
              std::function<void(const drogon::HttpResponsePtr&)>&& callback);

    void debug(const drogon::HttpRequestPtr& req,
               std::function<void(const drogon::HttpResponsePtr&)>&& callback);
};
