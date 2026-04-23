#include <drogon/drogon.h>
#include <iostream>
#include <cstdlib>

int main() {
    const char* port_env = std::getenv("API_PORT");
    int port = port_env ? std::atoi(port_env) : 8080;

    drogon::app()
        .addListener("0.0.0.0", port)
        .setThreadNum(4)
        .setLogPath("./logs")
        .setLogLevel(trantor::Logger::kInfo)
        .run();

    return 0;
}
