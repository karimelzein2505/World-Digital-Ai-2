#include <drogon/drogon.h>
#include "lib/Database.h"
#include "config/Config.h"
#include <iostream>
#include <cstdlib>

// Controllers — Drogon discovers them via the METHOD_LIST macros
#include "controllers/HealthCtrl.h"
#include "controllers/AuthCtrl.h"
#include "controllers/StripeCtrl.h"
#include "controllers/AdGenerateCtrl.h"
#include "controllers/UploadCtrl.h"
#include "controllers/CareerCtrl.h"
#include "controllers/EnterpriseCtrl.h"

// Filters
#include "filters/AuthFilter.h"
#include "filters/CorsFilter.h"

int main() {
    // ── MongoDB ───────────────────────────────────────────────────────────────
    std::string mongoUri  = Config::mongoUri();
    std::string dbName    = Config::dbName();
    if (!mongoUri.empty()) {
        try {
            Database::init(mongoUri, dbName);
            std::cout << "[DB] MongoDB pool initialised on: " << dbName << "\n";
        } catch (const std::exception& e) {
            std::cerr << "[DB] Warning: " << e.what() << " — continuing without database\n";
        }
    } else {
        std::cerr << "[DB] Warning: MONGODB_URI not set — database features disabled\n";
    }

    // ── Port ──────────────────────────────────────────────────────────────────
    int port = std::stoi(Config::port());

    // ── Drogon app configuration ──────────────────────────────────────────────
    drogon::app()
        .setLogLevel(trantor::Logger::kInfo)
        .setLogPath("./")
        .addListener("0.0.0.0", port)
        .addListener("::", port)
        .setThreadNum(4)
        .setMaxConnectionNum(1000)
        .setClientMaxBodySize(20 * 1024 * 1024)  // 20 MB for file uploads
        .registerPreSendingAdvice([](const drogon::HttpRequestPtr& req,
                                     const drogon::HttpResponsePtr& resp) {
            // Add CORS headers to every response (not just preflight)
            std::string origin = Config::corsOrigin();
            std::string reqOrigin = req->getHeader("Origin");
            std::string allowOrigin = (origin == "*") ? "*" : reqOrigin;
            resp->addHeader("Access-Control-Allow-Origin",
                            allowOrigin.empty() ? "*" : allowOrigin);
            resp->addHeader("Access-Control-Allow-Credentials", "true");
        });

    std::cout << "[API] WorldDigital.ai C++ Drogon server starting on port " << port << "\n";
    drogon::app().run();
    return 0;
}
