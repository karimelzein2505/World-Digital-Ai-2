#include "CorsFilter.h"
#include "config/Config.h"
#include <drogon/HttpResponse.h>

void CorsFilter::doFilter(const drogon::HttpRequestPtr& req,
                           drogon::FilterCallback&& fcb,
                           drogon::FilterChainCallback&& fccb) {
    std::string origin = Config::corsOrigin();
    // If a specific origin is configured and the request has an Origin header, use it
    std::string reqOrigin = req->getHeader("Origin");
    std::string allowOrigin = origin == "*" ? "*" : reqOrigin;

    // Handle preflight
    if (req->getMethod() == drogon::Options) {
        auto resp = drogon::HttpResponse::newHttpResponse();
        resp->setStatusCode(drogon::k204NoContent);
        resp->addHeader("Access-Control-Allow-Origin",  allowOrigin);
        resp->addHeader("Access-Control-Allow-Methods", "GET, POST, PUT, PATCH, DELETE, OPTIONS");
        resp->addHeader("Access-Control-Allow-Headers", "Content-Type, Authorization, Stripe-Signature, x-admin-key");
        resp->addHeader("Access-Control-Max-Age",       "86400");
        if (!allowOrigin.empty() && allowOrigin != "*")
            resp->addHeader("Vary", "Origin");
        fcb(resp);
        return;
    }

    // Non-preflight: attach CORS headers via afterCallback
    fccb();
}
