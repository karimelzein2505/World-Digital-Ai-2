#include "OpenAI.h"
#include "HttpClient.h"
#include "config/Config.h"
#include <nlohmann/json.hpp>
#include <stdexcept>
#include <sstream>

namespace {

nlohmann::json openaiPost(const std::string& path, const nlohmann::json& body) {
    std::string key = Config::openaiApiKey();
    if (key.empty()) throw std::runtime_error("OPENAI_API_KEY not configured");

    auto resp = HttpClient::postJson(
        "https://api.openai.com" + path,
        body.dump(),
        {{"Authorization", "Bearer " + key}}
    );
    auto j = nlohmann::json::parse(resp.body);
    if (resp.status < 200 || resp.status >= 300) {
        std::string msg = j.contains("error") ? j["error"].value("message", "OpenAI error") : "OpenAI error";
        throw std::runtime_error(msg);
    }
    return j;
}

} // anonymous namespace

namespace OpenAI {

AdGenerateResult generate(const AdGenerateRequest& req) {
    using json = nlohmann::json;

    // Build the system + user prompt
    std::ostringstream sysMsg;
    sysMsg << "You are an expert digital marketing copywriter specializing in "
           << req.platform << " advertising. "
           << "Generate compelling, platform-optimized ad copy that drives conversions.";

    std::ostringstream userMsg;
    userMsg << "Create an ad for the following:\n"
            << "Product/Service: " << req.product << "\n"
            << "Industry: " << req.industry << "\n"
            << "Objective: " << req.objective << "\n"
            << "Target Audience: " << req.audience << "\n"
            << "Tone: " << req.tone << "\n"
            << "Language: " << req.language << "\n"
            << "Platform: " << req.platform << "\n\n"
            << "Return a JSON object with these exact keys: headline, body, cta.\n"
            << "headline: Short punchy headline (max 40 chars for Meta/Snapchat, max 30 for Google)\n"
            << "body: Main ad copy (max 125 chars for Meta, max 90 for Google, max 160 for Snapchat)\n"
            << "cta: Call to action text (e.g. Shop Now, Learn More, Sign Up)\n"
            << "Return ONLY the JSON, no markdown code blocks.";

    json chatBody = {
        {"model", "gpt-4o"},
        {"messages", {
            {{"role", "system"}, {"content", sysMsg.str()}},
            {{"role", "user"},   {"content", userMsg.str()}}
        }},
        {"response_format", {{"type", "json_object"}}},
        {"max_tokens", 500},
        {"temperature", 0.7}
    };

    auto chatResp = openaiPost("/v1/chat/completions", chatBody);
    std::string rawContent = chatResp["choices"][0]["message"]["content"];
    auto parsed = json::parse(rawContent);

    AdGenerateResult result;
    result.headline = parsed.value("headline", "");
    result.body     = parsed.value("body", "");
    result.cta      = parsed.value("cta", "");

    // Optionally generate image
    if (req.generateImage && !Config::openaiApiKey().empty()) {
        std::string prompt =
            "Professional " + req.platform + " advertisement image for " + req.product +
            " in " + req.industry + " industry. Style: " + req.imageStyle +
            ". Clean, modern, high-quality marketing visual.";

        json imgBody = {
            {"model", "dall-e-3"},
            {"prompt", prompt},
            {"n", 1},
            {"size", "1024x1024"},
            {"quality", "standard"}
        };
        try {
            auto imgResp = openaiPost("/v1/images/generations", imgBody);
            result.imageUrl = imgResp["data"][0].value("url", "");
        } catch (...) {
            // Image generation failed — non-fatal
        }
    }

    return result;
}

bool ping() {
    try {
        auto resp = HttpClient::get(
            "https://api.openai.com/v1/models",
            {{"Authorization", "Bearer " + Config::openaiApiKey()}}
        );
        return resp.status == 200;
    } catch (...) {
        return false;
    }
}

} // namespace OpenAI
