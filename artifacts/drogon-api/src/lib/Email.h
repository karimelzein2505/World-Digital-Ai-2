#pragma once
#include <string>
#include <map>
#include <vector>

namespace Email {

struct To {
    std::string address;
    std::string name;
};

// Send a SendGrid dynamic template email
bool sendTemplate(const To& to,
                  const std::string& templateId,
                  const std::map<std::string, std::string>& data);

// Convenience wrappers
bool sendSignupConfirmation(const std::string& toEmail, const std::string& firstName);
bool sendSubscriptionCreated(const std::string& toEmail, const std::string& firstName, const std::string& plan);
bool sendSubscriptionPaused(const std::string& toEmail, const std::string& firstName);
bool sendSubscriptionResumed(const std::string& toEmail, const std::string& firstName);
bool sendSubscriptionWillEnd(const std::string& toEmail, const std::string& firstName, const std::string& endDate);
bool sendCareerConfirmation(const std::string& toEmail, const std::string& applicantName);
bool sendCareerApplication(const std::string& adminEmail, const std::string& applicantName, const std::string& position);

} // namespace Email
