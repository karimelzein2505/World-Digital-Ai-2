#pragma once
#include <string>
#include <map>
#include <functional>

namespace HttpClient {

struct Response {
    long status = 0;
    std::string body;
};

struct Request {
    std::string url;
    std::string method = "GET"; // GET, POST, PUT, PATCH, DELETE
    std::map<std::string, std::string> headers;
    std::string body; // raw body for POST/PUT
    int timeoutSeconds = 30;
};

// Synchronous HTTP request
Response send(const Request& req);

// Convenience helpers
Response get(const std::string& url, const std::map<std::string, std::string>& headers = {});
Response postJson(const std::string& url,
                  const std::string& jsonBody,
                  const std::map<std::string, std::string>& extraHeaders = {});

} // namespace HttpClient
