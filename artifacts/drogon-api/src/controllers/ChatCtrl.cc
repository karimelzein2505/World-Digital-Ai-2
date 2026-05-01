#include "ChatCtrl.h"
#include "lib/HttpClient.h"
#include "config/Config.h"
#include <drogon/HttpResponse.h>
#include <nlohmann/json.hpp>
#include <iostream>

using json = nlohmann::json;

static auto jsonResp(const json& body, drogon::HttpStatusCode code = drogon::k200OK) {
    auto resp = drogon::HttpResponse::newHttpResponse();
    resp->setStatusCode(code);
    resp->setContentTypeCode(drogon::CT_APPLICATION_JSON);
    resp->setBody(body.dump());
    return resp;
}

// ── GET /v1/debug ──────────────────────────────────────────────────────────────

void ChatCtrl::debug(const drogon::HttpRequestPtr&,
                     std::function<void(const drogon::HttpResponsePtr&)>&& cb) {
    std::string apiKey = env("CHAT_BOT");
    bool keyExists = !apiKey.empty();
    std::cout << "[Debug] CHAT_BOT exists: " << (keyExists ? "yes" : "NO") << std::endl;
    cb(jsonResp({
        {"chat_bot_exists",  keyExists},
        {"server_working",   true},
        {"backend",          "C++ Drogon 1.9.10"}
    }));
}

// ── POST /v1/chat ──────────────────────────────────────────────────────────────

void ChatCtrl::chat(const drogon::HttpRequestPtr& req,
                    std::function<void(const drogon::HttpResponsePtr&)>&& cb) {

    std::cout << "[Chat] POST /v1/chat received" << std::endl;

    // ── Parse body ─────────────────────────────────────────────────────────────
    json body;
    try {
        body = json::parse(req->getBody());
    } catch (...) {
        std::cout << "[Chat] ERROR: invalid JSON body" << std::endl;
        cb(jsonResp({{"error", "Invalid JSON body"}}, drogon::k400BadRequest));
        return;
    }

    // ── Extract user message (supports both { message } and { messages: [...] } ) ──
    std::string userMessage;
    if (body.contains("message") && body["message"].is_string()) {
        // Simple format: { "message": "hello" }
        userMessage = body["message"].get<std::string>();
    } else if (body.contains("messages") && body["messages"].is_array() && !body["messages"].empty()) {
        // Array format: { "messages": [{ role, content }, ...] } — take last user message
        for (auto it = body["messages"].rbegin(); it != body["messages"].rend(); ++it) {
            if ((*it).value("role", "") == "user") {
                userMessage = (*it).value("content", "");
                break;
            }
        }
    }

    if (userMessage.empty()) {
        std::cout << "[Chat] ERROR: no user message found in body" << std::endl;
        cb(jsonResp({{"error", "message field is required"}}, drogon::k400BadRequest));
        return;
    }

    std::cout << "[Chat] User message: " << userMessage.substr(0, 80) << std::endl;

    // ── Read API key ───────────────────────────────────────────────────────────
    std::string apiKey = env("CHAT_BOT");
    std::cout << "[Chat] CHAT_BOT key present: " << (!apiKey.empty() ? "yes" : "NO — aborting") << std::endl;

    if (apiKey.empty()) {
        cb(jsonResp({{"error", "Chatbot not configured: CHAT_BOT secret is missing"}},
                    drogon::k503ServiceUnavailable));
        return;
    }

    // ── Build OpenAI messages array ────────────────────────────────────────────
    json openaiPayload = {
        {"model", "gpt-4o-mini"},
        {"messages", json::array({
            {{"role", "system"}, {"content",
                "You are a helpful AI assistant for WorldDigital.ai. "
                "Help users with digital marketing, plans, pricing, and getting started."}},
            {{"role", "user"}, {"content", userMessage}}
        })},
        {"max_tokens",  600},
        {"temperature", 0.7}
    };

    // ── Call OpenAI ────────────────────────────────────────────────────────────
    HttpClient::Response resp;
    try {
        resp = HttpClient::postJson(
            "https://api.openai.com/v1/chat/completions",
            openaiPayload.dump(),
            {{"Authorization", "Bearer " + apiKey}}
        );
    } catch (const std::exception& e) {
        std::cout << "[Chat] ERROR: libcurl exception: " << e.what() << std::endl;
        cb(jsonResp({{"error", std::string("Network error: ") + e.what()}},
                    drogon::k502BadGateway));
        return;
    }

    // ── Handle OpenAI errors ───────────────────────────────────────────────────
    if (resp.status != 200) {
        std::cout << "[Chat] ERROR: OpenAI returned HTTP " << resp.status
                  << " — body: " << resp.body.substr(0, 200) << std::endl;
        json errBody;
        try { errBody = json::parse(resp.body); } catch (...) { errBody = json::object(); }
        std::string errMsg = errBody.value("error", json{{"message", "OpenAI error"}})
                                    .value("message", "OpenAI error (HTTP " + std::to_string(resp.status) + ")");
        cb(jsonResp({{"error", errMsg}}, drogon::k502BadGateway));
        return;
    }

    // ── Parse and return reply ─────────────────────────────────────────────────
    json openaiResp;
    try {
        openaiResp = json::parse(resp.body);
        std::string reply = openaiResp["choices"][0]["message"]["content"].get<std::string>();
        std::cout << "[Chat] OpenAI replied (" << reply.size() << " chars)" << std::endl;
        cb(jsonResp({{"reply", reply}, {"role", "assistant"}}));
    } catch (const std::exception& e) {
        std::cout << "[Chat] ERROR parsing OpenAI response: " << e.what() << std::endl;
        cb(jsonResp({{"error", "Unexpected response from AI service"}},
                    drogon::k502BadGateway));
    }
}
