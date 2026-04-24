#pragma once
#include <drogon/HttpFilter.h>

// Adds CORS headers to every response and handles OPTIONS preflight
class CorsFilter : public drogon::HttpFilter<CorsFilter> {
public:
    void doFilter(const drogon::HttpRequestPtr& req,
                  drogon::FilterCallback&& fcb,
                  drogon::FilterChainCallback&& fccb) override;
};
