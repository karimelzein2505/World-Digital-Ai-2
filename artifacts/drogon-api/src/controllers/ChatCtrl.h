#pragma once
#include <drogon/HttpController.h>

class ChatCtrl : public drogon::HttpController<ChatCtrl> {
public:
    METHOD_LIST_BEGIN
    ADD_METHOD_TO(ChatCtrl::chat, "/v1/chat", drogon::Post, "CorsFilter");
    METHOD_LIST_END

    void chat(const drogon::HttpRequestPtr& req,
              std::function<void(const drogon::HttpResponsePtr&)>&& callback);
};
