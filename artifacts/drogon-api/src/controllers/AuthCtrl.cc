#include "AuthCtrl.h"
#include "lib/Database.h"
#include "lib/Jwt.h"
#include "lib/Password.h"
#include "lib/Email.h"
#include "lib/Recaptcha.h"
#include "config/Config.h"
#include <bsoncxx/builder/stream/document.hpp>
#include <bsoncxx/oid.hpp>
#include <bsoncxx/types.hpp>
#include <drogon/HttpResponse.h>
#include <nlohmann/json.hpp>
#include <stdexcept>
#include <ctime>

// ── Helpers ────────────────────────────────────────────────────────────────────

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

// ── Signup ─────────────────────────────────────────────────────────────────────

void AuthCtrl::signup(const drogon::HttpRequestPtr& req,
                       std::function<void(const drogon::HttpResponsePtr&)>&& cb) {
    auto body = parseBody(req);
    std::string firstName = body.value("firstName", "");
    std::string lastName  = body.value("lastName", "");
    std::string email     = body.value("email", "");
    std::string password  = body.value("password", "");
    std::string recaptcha = body.value("recaptchaToken", "");

    if (firstName.empty() || lastName.empty() || email.empty() || password.empty()) {
        cb(jsonResp({{"message", "All fields are required"}}, drogon::k400BadRequest));
        return;
    }
    if (password.size() < 8) {
        cb(jsonResp({{"message", "Password must be at least 8 characters"}}, drogon::k400BadRequest));
        return;
    }

    // reCAPTCHA
    if (!recaptcha.empty() && !Recaptcha::verify(recaptcha)) {
        cb(jsonResp({{"message", "reCAPTCHA verification failed"}}, drogon::k400BadRequest));
        return;
    }

    try {
        auto entry = Database::acquire();
        auto col   = Database::collection(entry, "users");

        // Lowercase email
        std::string lowerEmail = email;
        for (char& c : lowerEmail) c = (char)std::tolower((unsigned char)c);

        // Check existing
        using bsoncxx::builder::stream::document;
        using bsoncxx::builder::stream::finalize;
        auto existing = col.find_one(document{} << "email" << lowerEmail << finalize);
        if (existing) {
            cb(jsonResp({{"message", "Email already registered"}}, drogon::k409Conflict));
            return;
        }

        // Hash password
        std::string hashedPw = Password::hash(password);

        // Create user document
        bsoncxx::oid uid;
        long now = (long)std::time(nullptr);
        auto userDoc = document{}
            << "_id"                << uid
            << "email"              << lowerEmail
            << "password"           << hashedPw
            << "firstName"          << firstName
            << "lastName"           << lastName
            << "role"               << "user"
            << "subscriptionStatus" << "inactive"
            << "stripeCustomerId"   << ""
            << "stripePlan"         << ""
            << "createdAt"          << (int64_t)now
            << finalize;

        col.insert_one(userDoc.view());

        // Issue JWT
        Jwt::Payload jwtPay;
        jwtPay.userId = uid.to_string();
        jwtPay.email  = lowerEmail;
        jwtPay.role   = "user";
        long expiry = std::stol(Config::jwtExpiry());
        std::string token = Jwt::sign(jwtPay, Config::jwtSecret(), expiry);

        // Send welcome email (non-blocking, ignore errors)
        try { Email::sendSignupConfirmation(lowerEmail, firstName); } catch (...) {}

        cb(jsonResp({
            {"token", token},
            {"user", {
                {"id",        uid.to_string()},
                {"email",     lowerEmail},
                {"firstName", firstName},
                {"lastName",  lastName},
                {"role",      "user"},
                {"subscriptionStatus", "inactive"}
            }}
        }, drogon::k201Created));

    } catch (const std::exception& e) {
        cb(jsonResp({{"message", std::string("Signup failed: ") + e.what()}}, drogon::k500InternalServerError));
    }
}

// ── Login ──────────────────────────────────────────────────────────────────────

void AuthCtrl::login(const drogon::HttpRequestPtr& req,
                      std::function<void(const drogon::HttpResponsePtr&)>&& cb) {
    auto body = parseBody(req);
    std::string email    = body.value("email", "");
    std::string password = body.value("password", "");

    if (email.empty() || password.empty()) {
        cb(jsonResp({{"message", "Email and password are required"}}, drogon::k400BadRequest));
        return;
    }

    std::string lowerEmail = email;
    for (char& c : lowerEmail) c = (char)std::tolower((unsigned char)c);

    try {
        auto entry = Database::acquire();
        auto col   = Database::collection(entry, "users");

        using bsoncxx::builder::stream::document;
        using bsoncxx::builder::stream::finalize;
        auto result = col.find_one(document{} << "email" << lowerEmail << finalize);

        if (!result) {
            cb(jsonResp({{"message", "Invalid email or password"}}, drogon::k401Unauthorized));
            return;
        }

        auto view = result->view();
        std::string storedHash(view["password"].get_string().value);

        if (!Password::verify(password, storedHash)) {
            cb(jsonResp({{"message", "Invalid email or password"}}, drogon::k401Unauthorized));
            return;
        }

        std::string userId = view["_id"].get_oid().value.to_string();
        std::string role   = std::string(view["role"].get_string().value);
        std::string subStatus = std::string(view["subscriptionStatus"].get_string().value);
        std::string firstName = view["firstName"] ? std::string(view["firstName"].get_string().value) : "";
        std::string lastName  = view["lastName"]  ? std::string(view["lastName"].get_string().value)  : "";

        Jwt::Payload jwtPay;
        jwtPay.userId = userId;
        jwtPay.email  = lowerEmail;
        jwtPay.role   = role;
        long expiry   = std::stol(Config::jwtExpiry());
        std::string token = Jwt::sign(jwtPay, Config::jwtSecret(), expiry);

        cb(jsonResp({
            {"token", token},
            {"user", {
                {"id",                 userId},
                {"email",              lowerEmail},
                {"firstName",          firstName},
                {"lastName",           lastName},
                {"role",               role},
                {"subscriptionStatus", subStatus}
            }}
        }));

    } catch (const std::exception& e) {
        cb(jsonResp({{"message", std::string("Login failed: ") + e.what()}}, drogon::k500InternalServerError));
    }
}

// ── Me ─────────────────────────────────────────────────────────────────────────

void AuthCtrl::me(const drogon::HttpRequestPtr& req,
                   std::function<void(const drogon::HttpResponsePtr&)>&& cb) {
    std::string userId = req->getAttributes()->get<std::string>("userId");
    std::string email  = req->getAttributes()->get<std::string>("email");
    std::string role   = req->getAttributes()->get<std::string>("role");

    try {
        auto entry = Database::acquire();
        auto col   = Database::collection(entry, "users");

        using bsoncxx::builder::stream::document;
        using bsoncxx::builder::stream::finalize;
        bsoncxx::oid oid(userId);
        auto result = col.find_one(document{} << "_id" << oid << finalize);

        if (!result) {
            cb(jsonResp({{"message", "User not found"}}, drogon::k404NotFound));
            return;
        }

        auto view = result->view();
        std::string firstName = view["firstName"] ? std::string(view["firstName"].get_string().value) : "";
        std::string lastName  = view["lastName"]  ? std::string(view["lastName"].get_string().value)  : "";
        std::string subStatus = view["subscriptionStatus"] ? std::string(view["subscriptionStatus"].get_string().value) : "inactive";
        std::string stripePlan = view["stripePlan"] ? std::string(view["stripePlan"].get_string().value) : "";
        std::string stripeCustomerId = view["stripeCustomerId"] ? std::string(view["stripeCustomerId"].get_string().value) : "";

        cb(jsonResp({
            {"id",                 userId},
            {"email",              email},
            {"firstName",          firstName},
            {"lastName",           lastName},
            {"role",               role},
            {"subscriptionStatus", subStatus},
            {"stripePlan",         stripePlan},
            {"stripeCustomerId",   stripeCustomerId}
        }));

    } catch (const std::exception& e) {
        cb(jsonResp({{"message", std::string("Failed to fetch user: ") + e.what()}}, drogon::k500InternalServerError));
    }
}

// ── Refresh ────────────────────────────────────────────────────────────────────

void AuthCtrl::refresh(const drogon::HttpRequestPtr& req,
                        std::function<void(const drogon::HttpResponsePtr&)>&& cb) {
    std::string userId = req->getAttributes()->get<std::string>("userId");
    std::string email  = req->getAttributes()->get<std::string>("email");
    std::string role   = req->getAttributes()->get<std::string>("role");

    Jwt::Payload jwtPay;
    jwtPay.userId = userId;
    jwtPay.email  = email;
    jwtPay.role   = role;
    long expiry   = std::stol(Config::jwtExpiry());
    std::string token = Jwt::sign(jwtPay, Config::jwtSecret(), expiry);

    cb(jsonResp({{"token", token}}));
}

// ── Logout ─────────────────────────────────────────────────────────────────────

void AuthCtrl::logout(const drogon::HttpRequestPtr& req,
                       std::function<void(const drogon::HttpResponsePtr&)>&& cb) {
    // Stateless JWT — client simply discards the token
    cb(jsonResp({{"message", "Logged out"}}));
}

// ── Forgot Password ────────────────────────────────────────────────────────────

void AuthCtrl::forgotPassword(const drogon::HttpRequestPtr& req,
                               std::function<void(const drogon::HttpResponsePtr&)>&& cb) {
    auto body  = parseBody(req);
    std::string email = body.value("email", "");
    if (email.empty()) {
        cb(jsonResp({{"message", "Email is required"}}, drogon::k400BadRequest));
        return;
    }
    // Always return success to prevent email enumeration
    cb(jsonResp({{"message", "If that email exists, a reset link has been sent"}}));
}
