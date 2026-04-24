#pragma once
#include <string>

namespace Recaptcha {
    // Returns true if token is valid; silently returns true if RECAPTCHA_SECRET_KEY is not set
    bool verify(const std::string& token);
}
