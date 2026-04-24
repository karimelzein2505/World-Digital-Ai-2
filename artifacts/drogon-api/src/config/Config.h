#pragma once
#include <cstdlib>
#include <string>
#include <stdexcept>
#include <unordered_map>

// Helper to read an env var (returns empty string if missing)
inline std::string env(const char* key, const char* fallback = "") {
    const char* val = std::getenv(key);
    return val ? std::string(val) : std::string(fallback);
}

// Helper to require an env var (throws if missing)
inline std::string envRequired(const char* key) {
    const char* val = std::getenv(key);
    if (!val || std::string(val).empty())
        throw std::runtime_error(std::string("Missing required env var: ") + key);
    return std::string(val);
}

namespace Config {
    // Server
    inline std::string port()        { return env("PORT", "8080"); }
    inline std::string corsOrigin()  { return env("CORS_ORIGIN", "*"); }
    inline std::string frontendUrl() { return env("FRONTEND_URL", "http://localhost:3000"); }

    // Auth / JWT
    inline std::string jwtSecret()  { return env("ACCESS_TOKEN_SECRET"); }
    inline std::string jwtExpiry()  { return env("ACCESS_TOKEN_EXPIRY", "604800"); } // 7 days in seconds

    // MongoDB
    inline std::string mongoUri()   { return env("MONGODB_URI"); }
    inline std::string dbName()     { return env("MONGODB_DB_NAME", "worlddigitalai"); }

    // Stripe
    inline std::string stripeSecretKey()    { return env("STRIPE_SECRET_KEY"); }
    inline std::string stripeWebhookSecret(){ return env("STRIPE_WEBHOOK_SECRET"); }

    // Price IDs
    inline std::string priceId(const std::string& plan) {
        static const std::unordered_map<std::string,std::string> envMap = {
            {"meta-monthly",    "PRICE_META_MONTHLY"},
            {"meta-yearly",     "PRICE_META_YEARLY"},
            {"google-monthly",  "PRICE_GOOGLE_MONTHLY"},
            {"google-yearly",   "PRICE_GOOGLE_YEARLY"},
            {"meta-google-monthly",  "PRICE_META_GOOGLE_MONTHLY"},
            {"meta-google-yearly",   "PRICE_META_GOOGLE_YEARLY"},
            {"snapchat-monthly", "PRICE_SNAPCHAT_MONTHLY"},
            {"snapchat-yearly",  "PRICE_SNAPCHAT_YEARLY"},
            {"all-monthly",     "PRICE_META_GOOGLE_SNAPCHAT_MONTHLY"},
            {"all-yearly",      "PRICE_META_GOOGLE_SNAPCHAT_YEARLY"},
        };
        auto it = envMap.find(plan);
        if (it == envMap.end()) throw std::runtime_error("Unknown plan: " + plan);
        return env(it->second.c_str());
    }

    // OpenAI
    inline std::string openaiApiKey() { return env("OPENAI_API_KEY"); }

    // AWS S3
    inline std::string awsKeyId()     { return env("AWS_ACCESS_KEY_ID"); }
    inline std::string awsKeySecret() { return env("AWS_SECRET_ACCESS_KEY"); }
    inline std::string awsRegion()    { return env("AWS_REGION", "us-east-1"); }
    inline std::string s3Bucket()     { return env("S3_BUCKET_NAME"); }

    // SendGrid
    inline std::string sendgridKey()  { return env("SENDGRID_API_KEY"); }
    inline std::string emailFrom()    { return env("EMAIL_FROM"); }
    inline std::string senderName()   { return env("EMAIL_SENDER_NAME", "WorldDigital.ai"); }
    inline std::string tmplSignup()   { return env("SENDGRID_TEMPLATE_SIGNUP_ID"); }
    inline std::string tmplSubCreated()  { return env("SENDGRID_TEMPLATE_CREATE_ID"); }
    inline std::string tmplSubPaused()   { return env("SENDGRID_TEMPLATE_PAUSE_ID"); }
    inline std::string tmplSubResumed()  { return env("SENDGRID_TEMPLATE_RESUME_ID"); }
    inline std::string tmplSubWillEnd()  { return env("SENDGRID_TEMPLATE_WILLEND_ID"); }
    inline std::string tmplCareerApp()   { return env("SENDGRID_TEMPLATE_CAREER_APPLICATION_ID"); }
    inline std::string tmplCareerConf()  { return env("SENDGRID_TEMPLATE_CAREER_CONFIRMATION_ID"); }

    // reCAPTCHA
    inline std::string recaptchaSecret() { return env("RECAPTCHA_SECRET_KEY"); }

    // Meta Ads
    inline std::string fbAccessToken()  { return env("FB_ACCESS_TOKEN"); }
    inline std::string fbAdAccountId()  { return env("FB_AD_ACCOUNT_ID"); }
    inline std::string fbPageId()       { return env("FB_PAGE_ID"); }
    inline std::string metaApiVersion() { return env("META_API_VERSION", "v19.0"); }

    // Google Ads
    inline std::string googleClientId()    { return env("GOOGLE_CLIENT_ID"); }
    inline std::string googleClientSecret(){ return env("GOOGLE_CLIENT_SECRET"); }
    inline std::string googleDevToken()    { return env("GOOGLE_DEVELOPER_TOKEN"); }

    // Snapchat Ads
    inline std::string snapAdAccountId()  { return env("SNAP_AD_ACCOUNT_ID"); }
    inline std::string snapClientId()     { return env("SNAP_CLIENT_ID"); }
    inline std::string snapClientSecret() { return env("SNAP_CLIENT_SECRET"); }
    inline std::string snapAccessToken()  { return env("SNAP_ACCESS_TOKEN"); }
}
