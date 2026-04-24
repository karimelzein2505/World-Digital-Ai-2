#include "CareerCtrl.h"
#include "lib/Database.h"
#include "lib/Email.h"
#include "lib/Recaptcha.h"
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

void CareerCtrl::apply(const drogon::HttpRequestPtr& req,
                        std::function<void(const drogon::HttpResponsePtr&)>&& cb) {
    auto body = parseBody(req);

    std::string firstName      = body.value("firstName", "");
    std::string lastName       = body.value("lastName", "");
    std::string email          = body.value("email", "");
    std::string phone          = body.value("phone", "");
    std::string position       = body.value("position", "");
    std::string linkedInUrl    = body.value("linkedInUrl", "");
    std::string portfolioUrl   = body.value("portfolioUrl", "");
    std::string experience     = body.value("experience", "");
    std::string message        = body.value("message", "");
    std::string resumeUrl      = body.value("resumeUrl", "");
    std::string coverLetterUrl = body.value("coverLetterUrl", "");
    std::string recaptcha      = body.value("recaptchaToken", "");

    if (firstName.empty() || lastName.empty() || email.empty() ||
        phone.empty() || position.empty() || experience.empty() || message.empty()) {
        cb(jsonResp({{"message", "All required fields must be filled"}}, drogon::k400BadRequest));
        return;
    }

    if (!recaptcha.empty() && !Recaptcha::verify(recaptcha)) {
        cb(jsonResp({{"message", "reCAPTCHA verification failed"}}, drogon::k400BadRequest));
        return;
    }

    std::string lowerEmail = email;
    for (char& c : lowerEmail) c = (char)std::tolower((unsigned char)c);

    try {
        auto entry = Database::acquire();
        auto col   = Database::collection(entry, "career_applications");

        bsoncxx::oid appId;
        long now = (long)std::time(nullptr);
        using bsoncxx::builder::stream::document;
        using bsoncxx::builder::stream::finalize;
        auto doc = document{}
            << "_id"           << appId
            << "firstName"     << firstName
            << "lastName"      << lastName
            << "email"         << lowerEmail
            << "phone"         << phone
            << "position"      << position
            << "linkedInUrl"   << linkedInUrl
            << "portfolioUrl"  << portfolioUrl
            << "experience"    << experience
            << "message"       << message
            << "resumeUrl"     << resumeUrl
            << "coverLetterUrl"<< coverLetterUrl
            << "status"        << "received"
            << "createdAt"     << (int64_t)now
            << finalize;

        col.insert_one(doc.view());

        std::string adminEmail = Config::emailFrom().empty() ? "hr@worlddigital.ai" : Config::emailFrom();
        std::string fullName   = firstName + " " + lastName;
        try {
            Email::sendCareerConfirmation(lowerEmail, fullName);
            Email::sendCareerApplication(adminEmail, fullName, position);
        } catch (...) {}

        cb(jsonResp({
            {"message", "Application submitted successfully"},
            {"id", appId.to_string()}
        }, drogon::k201Created));

    } catch (const std::exception& e) {
        cb(jsonResp({{"message", std::string("Failed to submit application: ") + e.what()}}, drogon::k500InternalServerError));
    }
}
