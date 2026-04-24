#include "Email.h"
#include "HttpClient.h"
#include "config/Config.h"
#include <nlohmann/json.hpp>
#include <stdexcept>
#include <iostream>

namespace Email {

bool sendTemplate(const To& to,
                  const std::string& templateId,
                  const std::map<std::string, std::string>& data) {
    std::string apiKey = Config::sendgridKey();
    if (apiKey.empty() || templateId.empty()) return true; // not configured → skip

    using json = nlohmann::json;

    json dyn;
    for (auto& [k, v] : data) dyn[k] = v;

    json body = {
        {"from", {{"email", Config::emailFrom()}, {"name", Config::senderName()}}},
        {"personalizations", json::array({
            {
                {"to", json::array({ {{"email", to.address}, {"name", to.name}} })},
                {"dynamic_template_data", dyn}
            }
        })},
        {"template_id", templateId}
    };

    try {
        auto resp = HttpClient::postJson(
            "https://api.sendgrid.com/v3/mail/send",
            body.dump(),
            {{"Authorization", "Bearer " + apiKey}}
        );
        return (resp.status >= 200 && resp.status < 300);
    } catch (const std::exception& e) {
        std::cerr << "[Email] SendGrid error: " << e.what() << "\n";
        return false;
    }
}

bool sendSignupConfirmation(const std::string& toEmail, const std::string& firstName) {
    return sendTemplate({toEmail, firstName}, Config::tmplSignup(),
                        {{"firstName", firstName}});
}

bool sendSubscriptionCreated(const std::string& toEmail, const std::string& firstName, const std::string& plan) {
    return sendTemplate({toEmail, firstName}, Config::tmplSubCreated(),
                        {{"firstName", firstName}, {"plan", plan}});
}

bool sendSubscriptionPaused(const std::string& toEmail, const std::string& firstName) {
    return sendTemplate({toEmail, firstName}, Config::tmplSubPaused(),
                        {{"firstName", firstName}});
}

bool sendSubscriptionResumed(const std::string& toEmail, const std::string& firstName) {
    return sendTemplate({toEmail, firstName}, Config::tmplSubResumed(),
                        {{"firstName", firstName}});
}

bool sendSubscriptionWillEnd(const std::string& toEmail, const std::string& firstName, const std::string& endDate) {
    return sendTemplate({toEmail, firstName}, Config::tmplSubWillEnd(),
                        {{"firstName", firstName}, {"endDate", endDate}});
}

bool sendCareerConfirmation(const std::string& toEmail, const std::string& applicantName) {
    return sendTemplate({toEmail, applicantName}, Config::tmplCareerConf(),
                        {{"applicantName", applicantName}});
}

bool sendCareerApplication(const std::string& adminEmail, const std::string& applicantName, const std::string& position) {
    return sendTemplate({adminEmail, "HR"}, Config::tmplCareerApp(),
                        {{"applicantName", applicantName}, {"position", position}});
}

} // namespace Email
