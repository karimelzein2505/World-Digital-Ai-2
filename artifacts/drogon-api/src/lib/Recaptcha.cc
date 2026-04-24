#include "Recaptcha.h"
#include "HttpClient.h"
#include "config/Config.h"
#include <nlohmann/json.hpp>
#include <stdexcept>

namespace Recaptcha {

bool verify(const std::string& token) {
    std::string secret = Config::recaptchaSecret();
    if (secret.empty()) return true; // not configured → skip

    std::string url = "https://www.google.com/recaptcha/api/siteverify"
                      "?secret=" + secret + "&response=" + token;
    try {
        auto resp = HttpClient::get(url);
        if (resp.status != 200) return false;
        auto j = nlohmann::json::parse(resp.body);
        return j.value("success", false);
    } catch (...) {
        return false;
    }
}

} // namespace Recaptcha
