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

void ChatCtrl::chat(const drogon::HttpRequestPtr& req,
                    std::function<void(const drogon::HttpResponsePtr&)>&& cb) {

    // ── Parse request body ─────────────────────────────────────────────────────
    json body;
    try {
        body = json::parse(req->getBody());
    } catch (...) {
        cb(jsonResp({{"error", "Invalid JSON body"}}, drogon::k400BadRequest));
        return;
    }

    // ── Validate messages array ────────────────────────────────────────────────
    if (!body.contains("messages") || !body["messages"].is_array() || body["messages"].empty()) {
        cb(jsonResp({{"error", "messages array is required"}}, drogon::k400BadRequest));
        return;
    }

    // ── Read API key from CHAT_BOT env var ─────────────────────────────────────
    std::string apiKey = env("CHAT_BOT");
    if (apiKey.empty()) {
        std::cerr << "[Chat] CHAT_BOT env var is not set\n";
        cb(jsonResp({{"error", "Chatbot service not configured"}}, drogon::k503ServiceUnavailable));
        return;
    }

    // ── Build OpenAI request ───────────────────────────────────────────────────
    // Prepend system prompt
    std::string systemPrompt = body.value("systemPrompt",
        "You are a helpful assistant for WorldDigital.ai, an AI-powered digital marketing platform. "
        "You help users understand our services, answer questions about digital marketing (Google Ads, "
        "Meta Ads, Snapchat Ads), and guide them through our platform. Keep replies concise and friendly.");

    json messages = json::array();
    messages.push_back({{"role", "system"}, {"content", systemPrompt}});
    for (auto& msg : body["messages"]) {
        messages.push_back(msg);
    }

    json openaiPayload = {
        {"model",       "gpt-4o-mini"},
        {"messages",    messages},
        {"max_tokens",  600},
        {"temperature", 0.7}
    };

    // ── Call OpenAI ────────────────────────────────────────────────────────────
    HttpClient::Response resp;
    try {
        resp = HttpClient::postJson(
            "https://api.openai.com/v1/chat/completions",
            openaiPayload.dump(),
            {
                {"Authorization", "Bearer " + apiKey},
            }
        );
    } catch (const std::exception& e) {
        std::cerr << "[Chat] OpenAI request failed: " << e.what() << "\n";
        cb(jsonResp({{"error", "Failed to reach AI service"}}, drogon::k502BadGateway));
        return;
    }

    // ── Parse OpenAI response ──────────────────────────────────────────────────
    if (resp.status != 200) {
        std::cerr << "[Chat] OpenAI returned HTTP " << resp.status << ": " << resp.body << "\n";
        cb(jsonResp({{"error", "AI service error"}}, drogon::k502BadGateway));
        return;
    }

    json openaiResp;
    try {
        openaiResp = json::parse(resp.body);
    } catch (...) {
        cb(jsonResp({{"error", "Invalid AI response"}}, drogon::k502BadGateway));
        return;
    }

    // ── Extract reply ──────────────────────────────────────────────────────────
    try {
        std::string reply = openaiResp["choices"][0]["message"]["content"].get<std::string>();
        cb(jsonResp({{"reply", reply}, {"role", "assistant"}}));
    } catch (...) {
        cb(jsonResp({{"error", "Unexpected AI response format"}}, drogon::k502BadGateway));
    }
}
