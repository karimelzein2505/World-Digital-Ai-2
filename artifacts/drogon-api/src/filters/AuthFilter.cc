#include "AuthFilter.h"
#include "lib/Jwt.h"
#include "config/Config.h"
#include <drogon/HttpResponse.h>
#include <nlohmann/json.hpp>

void AuthFilter::doFilter(const drogon::HttpRequestPtr& req,
                           drogon::FilterCallback&& fcb,
                           drogon::FilterChainCallback&& fccb) {
    std::string auth = req->getHeader("Authorization");
    std::string token = Jwt::extractBearer(auth);

    if (token.empty()) {
        auto resp = drogon::HttpResponse::newHttpResponse();
        resp->setStatusCode(drogon::k401Unauthorized);
        resp->setContentTypeCode(drogon::CT_APPLICATION_JSON);
        resp->setBody(R"({"message":"Authentication required"})");
        fcb(resp);
        return;
    }

    try {
        auto payload = Jwt::verify(token, Config::jwtSecret());
        // Store payload in request attributes for downstream handlers
        req->getAttributes()->insert("userId", payload.userId);
        req->getAttributes()->insert("email",  payload.email);
        req->getAttributes()->insert("role",   payload.role);
        fccb();
    } catch (const std::exception& e) {
        auto resp = drogon::HttpResponse::newHttpResponse();
        resp->setStatusCode(drogon::k401Unauthorized);
        resp->setContentTypeCode(drogon::CT_APPLICATION_JSON);
        resp->setBody(R"({"message":"Invalid or expired token"})");
        fcb(resp);
    }
}
