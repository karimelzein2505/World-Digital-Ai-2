#include "EnterpriseCtrl.h"
#include "lib/Database.h"
#include "lib/Email.h"
#include "config/Config.h"
#include <bsoncxx/builder/stream/document.hpp>
#include <bsoncxx/oid.hpp>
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

void EnterpriseCtrl::contact(const drogon::HttpRequestPtr& req,
                              std::function<void(const drogon::HttpResponsePtr&)>&& cb) {
    auto body = parseBody(req);

    std::string name     = body.value("name", "");
    std::string email    = body.value("email", "");
    std::string company  = body.value("company", "");
    std::string message  = body.value("message", "");

    if (name.empty() || email.empty() || company.empty() || message.empty()) {
        cb(jsonResp({{"message", "All fields are required"}}, drogon::k400BadRequest));
        return;
    }

    std::string lowerEmail = email;
    for (char& c : lowerEmail) c = (char)std::tolower((unsigned char)c);

    try {
        auto entry = Database::acquire();
        auto col   = Database::collection(entry, "enterprise_inquiries");

        bsoncxx::oid id;
        long now = (long)std::time(nullptr);
        using bsoncxx::builder::stream::document;
        using bsoncxx::builder::stream::finalize;
        auto doc = document{}
            << "_id"       << id
            << "name"      << name
            << "email"     << lowerEmail
            << "company"   << company
            << "message"   << message
            << "status"    << "new"
            << "createdAt" << (int64_t)now
            << finalize;
        col.insert_one(doc.view());

        cb(jsonResp({
            {"message", "Thank you for your inquiry. Our team will reach out within 24 hours."},
            {"id", id.to_string()}
        }, drogon::k201Created));

    } catch (const std::exception& e) {
        // Even if DB fails, acknowledge the contact
        cb(jsonResp({{"message", "Thank you for your inquiry. Our team will reach out within 24 hours."}}));
    }
}
