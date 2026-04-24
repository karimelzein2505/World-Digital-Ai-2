#include "StripeCtrl.h"
#include "lib/Stripe.h"
#include "lib/Database.h"
#include "lib/Email.h"
#include "config/Config.h"
#include <bsoncxx/builder/stream/document.hpp>
#include <bsoncxx/oid.hpp>
#include <bsoncxx/types.hpp>
#include <drogon/HttpResponse.h>
#include <nlohmann/json.hpp>
#include <stdexcept>
#include <iostream>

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

// ── Create Checkout ────────────────────────────────────────────────────────────

void StripeCtrl::createCheckout(const drogon::HttpRequestPtr& req,
                                  std::function<void(const drogon::HttpResponsePtr&)>&& cb) {
    std::string userId = req->getAttributes()->get<std::string>("userId");
    std::string email  = req->getAttributes()->get<std::string>("email");
    auto body = parseBody(req);
    std::string plan       = body.value("plan", "");
    std::string successUrl = body.value("successUrl", Config::frontendUrl() + "/dashboard?session_id={CHECKOUT_SESSION_ID}");
    std::string cancelUrl  = body.value("cancelUrl",  Config::frontendUrl() + "/subscribe");

    if (plan.empty()) {
        cb(jsonResp({{"message", "plan is required"}}, drogon::k400BadRequest));
        return;
    }

    try {
        std::string url = Stripe::createCheckoutSession(userId, email, plan, successUrl, cancelUrl);
        cb(jsonResp({{"url", url}}));
    } catch (const std::exception& e) {
        cb(jsonResp({{"message", e.what()}}, drogon::k400BadRequest));
    }
}

// ── Create Portal ──────────────────────────────────────────────────────────────

void StripeCtrl::createPortal(const drogon::HttpRequestPtr& req,
                               std::function<void(const drogon::HttpResponsePtr&)>&& cb) {
    std::string userId = req->getAttributes()->get<std::string>("userId");
    auto body = parseBody(req);
    std::string returnUrl = body.value("returnUrl", Config::frontendUrl() + "/dashboard");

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
        if (!view["stripeCustomerId"]) {
            cb(jsonResp({{"message", "No Stripe customer found"}}, drogon::k400BadRequest));
            return;
        }
        std::string customerId(view["stripeCustomerId"].get_string().value);
        if (customerId.empty()) {
            cb(jsonResp({{"message", "No Stripe customer found"}}, drogon::k400BadRequest));
            return;
        }
        std::string url = Stripe::createBillingPortalSession(customerId, returnUrl);
        cb(jsonResp({{"url", url}}));
    } catch (const std::exception& e) {
        cb(jsonResp({{"message", e.what()}}, drogon::k400BadRequest));
    }
}

// ── Webhook ────────────────────────────────────────────────────────────────────

void StripeCtrl::webhook(const drogon::HttpRequestPtr& req,
                          std::function<void(const drogon::HttpResponsePtr&)>&& cb) {
    std::string sig    = req->getHeader("stripe-signature");
    std::string secret = Config::stripeWebhookSecret();
    std::string body   = std::string(req->getBody());

    if (sig.empty() || secret.empty()) {
        cb(jsonResp({{"message", "Missing signature"}}, drogon::k400BadRequest));
        return;
    }

    nlohmann::json event;
    try {
        event = Stripe::constructWebhookEvent(body, sig, secret);
    } catch (const std::exception& e) {
        cb(jsonResp({{"message", e.what()}}, drogon::k400BadRequest));
        return;
    }

    std::string eventType = event.value("type", "");
    auto data = event["data"]["object"];

    try {
        auto entry = Database::acquire();
        auto col   = Database::collection(entry, "users");
        using bsoncxx::builder::stream::document;
        using bsoncxx::builder::stream::finalize;

        if (eventType == "checkout.session.completed") {
            std::string userId      = data["metadata"].value("userId", "");
            std::string plan        = data["metadata"].value("plan", "");
            std::string customerId  = data.value("customer", "");
            if (!userId.empty()) {
                bsoncxx::oid oid(userId);
                col.update_one(
                    document{} << "_id" << oid << finalize,
                    document{} << "$set"
                        << bsoncxx::builder::stream::open_document
                            << "subscriptionStatus" << "active"
                            << "stripeCustomerId"   << customerId
                            << "stripePlan"         << plan
                        << bsoncxx::builder::stream::close_document
                    << finalize
                );
                // Send confirmation email
                auto userResult = col.find_one(document{} << "_id" << oid << finalize);
                if (userResult) {
                    auto view = userResult->view();
                    std::string userEmail = std::string(view["email"].get_string().value);
                    std::string firstName = view["firstName"] ? std::string(view["firstName"].get_string().value) : "";
                    try { Email::sendSubscriptionCreated(userEmail, firstName, plan); } catch (...) {}
                }
            }
        } else if (eventType == "customer.subscription.updated") {
            std::string customerId = data.value("customer", "");
            std::string status     = data.value("status", "");
            std::string subStatus  = (status == "active" || status == "trialing") ? "active" : "inactive";
            if (!customerId.empty()) {
                col.update_one(
                    document{} << "stripeCustomerId" << customerId << finalize,
                    document{} << "$set"
                        << bsoncxx::builder::stream::open_document
                            << "subscriptionStatus" << subStatus
                        << bsoncxx::builder::stream::close_document
                    << finalize
                );
            }
        } else if (eventType == "customer.subscription.deleted") {
            std::string customerId = data.value("customer", "");
            if (!customerId.empty()) {
                col.update_one(
                    document{} << "stripeCustomerId" << customerId << finalize,
                    document{} << "$set"
                        << bsoncxx::builder::stream::open_document
                            << "subscriptionStatus" << "inactive"
                            << "stripePlan"          << ""
                        << bsoncxx::builder::stream::close_document
                    << finalize
                );
            }
        } else if (eventType == "customer.subscription.paused") {
            std::string customerId = data.value("customer", "");
            if (!customerId.empty()) {
                col.update_one(
                    document{} << "stripeCustomerId" << customerId << finalize,
                    document{} << "$set"
                        << bsoncxx::builder::stream::open_document
                            << "subscriptionStatus" << "paused"
                        << bsoncxx::builder::stream::close_document
                    << finalize
                );
            }
        }
    } catch (const std::exception& e) {
        std::cerr << "[Stripe Webhook] DB error: " << e.what() << "\n";
    }

    cb(jsonResp({{"received", true}}));
}
