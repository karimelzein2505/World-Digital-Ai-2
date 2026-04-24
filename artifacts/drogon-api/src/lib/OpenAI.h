#pragma once
#include <string>
#include <vector>

namespace OpenAI {

struct AdGenerateRequest {
    std::string platform;   // "meta" | "google" | "snapchat"
    std::string objective;  // e.g. "brand awareness"
    std::string audience;   // target audience description
    std::string tone;       // "professional" | "casual" | "playful"
    std::string industry;   // e.g. "e-commerce"
    std::string product;    // product/service name
    std::string language;   // e.g. "English"
    bool generateImage = false;
    std::string imageStyle; // e.g. "photorealistic"
};

struct AdGenerateResult {
    std::string headline;
    std::string body;
    std::string cta;
    std::string imageUrl;  // empty if generateImage=false
};

// Generate ad copy and optional image
AdGenerateResult generate(const AdGenerateRequest& req);

// Simple connectivity check
bool ping();

} // namespace OpenAI
