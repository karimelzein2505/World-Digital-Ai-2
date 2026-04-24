#include "AdGenerateCtrl.h"
#include "lib/OpenAI.h"
#include "lib/Database.h"
#include "config/Config.h"
#include <bsoncxx/builder/stream/document.hpp>
#include <bsoncxx/oid.hpp>
#include <bsoncxx/types.hpp>
#include <mongocxx/options/find.hpp>
#include <drogon/HttpResponse.h>
#include <nlohmann/json.hpp>
#include <ctime>

static auto jsonResp(const nlohmann::json& j, drogon::HttpStatusCode code = drogon::k200OK) {
    auto resp = drogon::HttpResponse::newHttpResponse();
    resp->setStatusCode(code);
    resp->setContentTypeCode(drogon::CT_APPLICATION_JSON);
    resp->setBody(j.dump());
    return resp;
}

static nlohmann::json parseBody(const drogon::HttpRequestPtr& req) {
    try { return nlohmann::json::parse(req->getBody()); }
    catch (...) { return nlohmann::json::object(); }
}

// ── Generate ───────────────────────────────────────────────────────────────────

void AdGenerateCtrl::generate(const drogon::HttpRequestPtr& req,
                               std::function<void(const drogon::HttpResponsePtr&)>&& cb) {
    std::string userId = req->getAttributes()->get<std::string>("userId");
    auto body = parseBody(req);

    OpenAI::AdGenerateRequest genReq;
    genReq.platform      = body.value("platform",      "meta");
    genReq.objective     = body.value("objective",     "brand awareness");
    genReq.audience      = body.value("audience",      "general audience");
    genReq.tone          = body.value("tone",          "professional");
    genReq.industry      = body.value("industry",      "general");
    genReq.product       = body.value("product",       "");
    genReq.language      = body.value("language",      "English");
    genReq.generateImage = body.value("generateImage", false);
    genReq.imageStyle    = body.value("imageStyle",    "photorealistic");

    if (genReq.product.empty()) {
        cb(jsonResp({{"message", "product is required"}}, drogon::k400BadRequest));
        return;
    }

    try {
        auto result = OpenAI::generate(genReq);

        // Save draft to DB
        bsoncxx::oid genId;
        long now = (long)std::time(nullptr);
        try {
            auto entry = Database::acquire();
            auto col   = Database::collection(entry, "ad_generations");
            using bsoncxx::builder::stream::document;
            using bsoncxx::builder::stream::finalize;
            auto doc = document{}
                << "_id"       << genId
                << "userId"    << userId
                << "platform"  << genReq.platform
                << "product"   << genReq.product
                << "headline"  << result.headline
                << "body"      << result.body
                << "cta"       << result.cta
                << "imageUrl"  << result.imageUrl
                << "status"    << "draft"
                << "createdAt" << (int64_t)now
                << finalize;
            col.insert_one(doc.view());
        } catch (...) {} // DB failure is non-fatal for generation

        cb(jsonResp({
            {"id",       genId.to_string()},
            {"headline", result.headline},
            {"body",     result.body},
            {"cta",      result.cta},
            {"imageUrl", result.imageUrl},
            {"platform", genReq.platform}
        }, drogon::k201Created));

    } catch (const std::exception& e) {
        cb(jsonResp({{"message", std::string("Generation failed: ") + e.what()}}, drogon::k500InternalServerError));
    }
}

// ── Confirm ────────────────────────────────────────────────────────────────────

void AdGenerateCtrl::confirm(const drogon::HttpRequestPtr& req,
                              std::function<void(const drogon::HttpResponsePtr&)>&& cb) {
    std::string userId = req->getAttributes()->get<std::string>("userId");
    auto body = parseBody(req);
    std::string adId = body.value("id", "");

    if (adId.empty()) {
        cb(jsonResp({{"message", "id is required"}}, drogon::k400BadRequest));
        return;
    }

    try {
        auto entry = Database::acquire();
        auto col   = Database::collection(entry, "ad_generations");
        using bsoncxx::builder::stream::document;
        using bsoncxx::builder::stream::finalize;
        bsoncxx::oid oid(adId);
        col.update_one(
            document{} << "_id" << oid << "userId" << userId << finalize,
            document{} << "$set"
                << bsoncxx::builder::stream::open_document
                    << "status" << "confirmed"
                    << "confirmedAt" << (int64_t)std::time(nullptr)
                << bsoncxx::builder::stream::close_document
            << finalize
        );
        cb(jsonResp({{"message", "Ad confirmed"}}));
    } catch (const std::exception& e) {
        cb(jsonResp({{"message", e.what()}}, drogon::k500InternalServerError));
    }
}

// ── History ────────────────────────────────────────────────────────────────────

void AdGenerateCtrl::history(const drogon::HttpRequestPtr& req,
                              std::function<void(const drogon::HttpResponsePtr&)>&& cb) {
    std::string userId = req->getAttributes()->get<std::string>("userId");

    try {
        auto entry = Database::acquire();
        auto col   = Database::collection(entry, "ad_generations");
        using bsoncxx::builder::stream::document;
        using bsoncxx::builder::stream::finalize;

        mongocxx::options::find opts;
        opts.sort(document{} << "createdAt" << -1 << finalize);
        opts.limit(50);

        auto cursor = col.find(document{} << "userId" << userId << finalize, opts);
        nlohmann::json items = nlohmann::json::array();
        for (auto& doc : cursor) {
            nlohmann::json item;
            item["id"]       = doc["_id"].get_oid().value.to_string();
            item["platform"] = doc["platform"] ? std::string(doc["platform"].get_string().value) : "";
            item["product"]  = doc["product"]  ? std::string(doc["product"].get_string().value)  : "";
            item["headline"] = doc["headline"] ? std::string(doc["headline"].get_string().value) : "";
            item["body"]     = doc["body"]     ? std::string(doc["body"].get_string().value)     : "";
            item["cta"]      = doc["cta"]      ? std::string(doc["cta"].get_string().value)      : "";
            item["imageUrl"] = doc["imageUrl"] ? std::string(doc["imageUrl"].get_string().value) : "";
            item["status"]   = doc["status"]   ? std::string(doc["status"].get_string().value)   : "";
            item["createdAt"]= doc["createdAt"] ? doc["createdAt"].get_int64().value : 0;
            items.push_back(item);
        }
        cb(jsonResp(items));
    } catch (const std::exception& e) {
        cb(jsonResp({{"message", e.what()}}, drogon::k500InternalServerError));
    }
}
