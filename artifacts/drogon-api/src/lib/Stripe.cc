#include "Stripe.h"
#include "HttpClient.h"
#include "config/Config.h"
#include <openssl/hmac.h>
#include <openssl/evp.h>
#include <nlohmann/json.hpp>
#include <sstream>
#include <stdexcept>
#include <ctime>
#include <iomanip>
#include <algorithm>

namespace {

// URL-encode a string for application/x-www-form-urlencoded
std::string urlEncode(const std::string& s) {
    std::ostringstream out;
    for (unsigned char c : s) {
        if (std::isalnum(c) || c == '-' || c == '_' || c == '.' || c == '~')
            out << c;
        else
            out << '%' << std::uppercase << std::setw(2) << std::setfill('0') << std::hex << (int)c;
    }
    return out.str();
}

// Make a Stripe API request (form-encoded POST or GET)
nlohmann::json stripeRequest(const std::string& method,
                              const std::string& path,
                              const std::string& formBody = "") {
    std::string key = Config::stripeSecretKey();
    if (key.empty()) throw std::runtime_error("STRIPE_SECRET_KEY not configured");

    std::string url = "https://api.stripe.com" + path;
    HttpClient::Request req;
    req.url    = url;
    req.method = method;
    req.headers["Authorization"]  = "Bearer " + key;
    req.headers["Stripe-Version"] = "2024-06-20";

    if (!formBody.empty()) {
        req.headers["Content-Type"] = "application/x-www-form-urlencoded";
        req.body = formBody;
    }

    auto resp = HttpClient::send(req);
    auto j    = nlohmann::json::parse(resp.body);
    if (resp.status < 200 || resp.status >= 300) {
        std::string msg = j.contains("error") ? j["error"].value("message", "Stripe error") : "Stripe error";
        throw std::runtime_error(msg);
    }
    return j;
}

// Hex-encode bytes
std::string hexEncode(const unsigned char* data, size_t len) {
    std::ostringstream ss;
    for (size_t i = 0; i < len; i++)
        ss << std::hex << std::setw(2) << std::setfill('0') << (int)data[i];
    return ss.str();
}

} // anonymous namespace

namespace Stripe {

std::string createCheckoutSession(const std::string& userId, const std::string& email,
                                   const std::string& plan,
                                   const std::string& successUrl, const std::string& cancelUrl) {
    std::string priceId = Config::priceId(plan);
    if (priceId.empty()) throw std::runtime_error("Price ID not configured for plan: " + plan);

    std::string body =
        "mode=subscription"
        "&customer_email=" + urlEncode(email) +
        "&line_items[0][price]=" + urlEncode(priceId) +
        "&line_items[0][quantity]=1"
        "&success_url=" + urlEncode(successUrl) +
        "&cancel_url=" + urlEncode(cancelUrl) +
        "&metadata[userId]=" + urlEncode(userId) +
        "&metadata[plan]=" + urlEncode(plan);

    auto j = stripeRequest("POST", "/v1/checkout/sessions", body);
    return j.value("url", "");
}

std::string createBillingPortalSession(const std::string& customerId, const std::string& returnUrl) {
    std::string body =
        "customer=" + urlEncode(customerId) +
        "&return_url=" + urlEncode(returnUrl);

    auto j = stripeRequest("POST", "/v1/billing_portal/sessions", body);
    return j.value("url", "");
}

nlohmann::json constructWebhookEvent(const std::string& rawBody,
                                      const std::string& signature,
                                      const std::string& secret) {
    // Parse Stripe-Signature: t=timestamp,v1=signature
    std::string ts, v1;
    std::istringstream ss(signature);
    std::string part;
    while (std::getline(ss, part, ',')) {
        if (part.substr(0, 2) == "t=")  ts = part.substr(2);
        if (part.substr(0, 3) == "v1=") v1 = part.substr(3);
    }
    if (ts.empty() || v1.empty()) throw std::runtime_error("Invalid Stripe-Signature header");

    // Check timestamp within 300 seconds
    long now = static_cast<long>(std::time(nullptr));
    long eventTime = std::stol(ts);
    if (std::abs(now - eventTime) > 300) throw std::runtime_error("Stripe webhook timestamp too old");

    // Compute expected signature
    std::string payload = ts + "." + rawBody;
    unsigned char hash[EVP_MAX_MD_SIZE];
    unsigned int  hashLen = 0;
    HMAC(EVP_sha256(),
         secret.data(), (int)secret.size(),
         reinterpret_cast<const unsigned char*>(payload.data()), payload.size(),
         hash, &hashLen);
    std::string expected = hexEncode(hash, hashLen);

    if (expected != v1) throw std::runtime_error("Stripe webhook signature mismatch");

    return nlohmann::json::parse(rawBody);
}

bool ping() {
    try {
        stripeRequest("GET", "/v1/balance");
        return true;
    } catch (...) {
        return false;
    }
}

} // namespace Stripe
