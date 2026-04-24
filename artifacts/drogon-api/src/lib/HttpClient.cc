#include "HttpClient.h"
#include <curl/curl.h>
#include <stdexcept>

namespace {

size_t writeCallback(char* ptr, size_t size, size_t nmemb, std::string* data) {
    data->append(ptr, size * nmemb);
    return size * nmemb;
}

} // anonymous namespace

namespace HttpClient {

Response send(const Request& req) {
    CURL* curl = curl_easy_init();
    if (!curl) throw std::runtime_error("Failed to init libcurl");

    Response resp;
    curl_easy_setopt(curl, CURLOPT_URL, req.url.c_str());
    curl_easy_setopt(curl, CURLOPT_WRITEFUNCTION, writeCallback);
    curl_easy_setopt(curl, CURLOPT_WRITEDATA, &resp.body);
    curl_easy_setopt(curl, CURLOPT_TIMEOUT, (long)req.timeoutSeconds);
    curl_easy_setopt(curl, CURLOPT_SSL_VERIFYPEER, 1L);
    curl_easy_setopt(curl, CURLOPT_FOLLOWLOCATION, 1L);

    // Method
    if (req.method == "POST")       curl_easy_setopt(curl, CURLOPT_POST, 1L);
    else if (req.method == "PUT")   curl_easy_setopt(curl, CURLOPT_CUSTOMREQUEST, "PUT");
    else if (req.method == "PATCH") curl_easy_setopt(curl, CURLOPT_CUSTOMREQUEST, "PATCH");
    else if (req.method == "DELETE") curl_easy_setopt(curl, CURLOPT_CUSTOMREQUEST, "DELETE");

    // Body
    if (!req.body.empty() && (req.method == "POST" || req.method == "PUT" || req.method == "PATCH")) {
        curl_easy_setopt(curl, CURLOPT_POSTFIELDS, req.body.c_str());
        curl_easy_setopt(curl, CURLOPT_POSTFIELDSIZE, (long)req.body.size());
    }

    // Headers
    struct curl_slist* hdrs = nullptr;
    for (auto& [k, v] : req.headers) {
        std::string h = k + ": " + v;
        hdrs = curl_slist_append(hdrs, h.c_str());
    }
    if (hdrs) curl_easy_setopt(curl, CURLOPT_HTTPHEADER, hdrs);

    CURLcode res = curl_easy_perform(curl);
    if (res != CURLE_OK) {
        std::string err = curl_easy_strerror(res);
        if (hdrs) curl_slist_free_all(hdrs);
        curl_easy_cleanup(curl);
        throw std::runtime_error("curl error: " + err);
    }

    curl_easy_getinfo(curl, CURLINFO_RESPONSE_CODE, &resp.status);
    if (hdrs) curl_slist_free_all(hdrs);
    curl_easy_cleanup(curl);
    return resp;
}

Response get(const std::string& url, const std::map<std::string, std::string>& headers) {
    Request req;
    req.url = url;
    req.method = "GET";
    req.headers = headers;
    return send(req);
}

Response postJson(const std::string& url, const std::string& jsonBody,
                  const std::map<std::string, std::string>& extraHeaders) {
    Request req;
    req.url = url;
    req.method = "POST";
    req.body = jsonBody;
    req.headers = extraHeaders;
    req.headers["Content-Type"] = "application/json";
    req.headers["Accept"]       = "application/json";
    return send(req);
}

} // namespace HttpClient
