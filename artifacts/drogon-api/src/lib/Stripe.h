#pragma once
#include <string>
#include <nlohmann/json.hpp>

namespace Stripe {

// Create a Stripe Checkout session for a subscription
// Returns the session URL on success, throws on error
std::string createCheckoutSession(
    const std::string& userId,
    const std::string& email,
    const std::string& plan,
    const std::string& successUrl,
    const std::string& cancelUrl
);

// Create a Billing Portal session
// Returns the portal URL on success, throws on error
std::string createBillingPortalSession(
    const std::string& customerId,
    const std::string& returnUrl
);

// Verify the Stripe-Signature header and return parsed event
// Throws on invalid signature
nlohmann::json constructWebhookEvent(
    const std::string& rawBody,
    const std::string& signature,
    const std::string& secret
);

// Simple connectivity check
bool ping();

} // namespace Stripe
