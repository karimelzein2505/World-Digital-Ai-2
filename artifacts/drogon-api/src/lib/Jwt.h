#pragma once
#include <string>
#include <stdexcept>

namespace Jwt {

struct Payload {
    std::string userId;
    std::string email;
    std::string role; // "user" | "admin"
};

// Sign a JWT using HS256 — returns the full token string
std::string sign(const Payload& payload, const std::string& secret, long expirySeconds = 604800);

// Verify + decode a JWT — throws on invalid/expired token
Payload verify(const std::string& token, const std::string& secret);

// Extract Bearer token from Authorization header value
std::string extractBearer(const std::string& authHeader);

} // namespace Jwt
