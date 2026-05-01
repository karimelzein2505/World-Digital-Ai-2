cmake_minimum_required(VERSION 3.16)
project(worlddigitalai_api CXX C)

set(CMAKE_CXX_STANDARD 17)
set(CMAKE_CXX_STANDARD_REQUIRED ON)
set(CMAKE_C_STANDARD 99)

if(NOT CMAKE_BUILD_TYPE)
  set(CMAKE_BUILD_TYPE Release)
endif()

# ── Package discovery ─────────────────────────────────────────────────────────
# CMAKE_PREFIX_PATH is set by build.sh to all required Nix store paths
find_package(Drogon   REQUIRED)
find_package(mongocxx REQUIRED)
find_package(bsoncxx  REQUIRED)
find_package(CURL     REQUIRED)
find_package(OpenSSL  REQUIRED)
find_package(nlohmann_json REQUIRED)

# ── Sources ───────────────────────────────────────────────────────────────────
set(LIB_SRC
  src/lib/Database.cc
  src/lib/Jwt.cc
  src/lib/HttpClient.cc
  src/lib/Email.cc
  src/lib/Recaptcha.cc
  src/lib/Stripe.cc
  src/lib/OpenAI.cc
  src/lib/S3.cc
)

set(FILTER_SRC
  src/filters/AuthFilter.cc
  src/filters/CorsFilter.cc
)

set(CTRL_SRC
  src/controllers/HealthCtrl.cc
  src/controllers/AuthCtrl.cc
  src/controllers/StripeCtrl.cc
  src/controllers/AdGenerateCtrl.cc
  src/controllers/UploadCtrl.cc
  src/controllers/CareerCtrl.cc
  src/controllers/EnterpriseCtrl.cc
  src/controllers/ChatCtrl.cc
)

add_executable(worlddigitalai_api
  main.cc
  ${LIB_SRC}
  ${FILTER_SRC}
  ${CTRL_SRC}
)

target_include_directories(worlddigitalai_api PRIVATE
  ${CMAKE_CURRENT_SOURCE_DIR}/src
)

# OSSP UUID — required by Drogon's internal UUID utilities
set(OSSP_UUID_LIB "/nix/store/k9yi9adxhlf4nna4xbls9m0r4m4vidhb-libossp-uuid-1.6.2/lib/libuuid.so")

target_link_libraries(worlddigitalai_api PRIVATE
  Drogon::Drogon
  mongo::mongocxx_shared
  mongo::bsoncxx_shared
  CURL::libcurl
  OpenSSL::SSL
  OpenSSL::Crypto
  nlohmann_json::nlohmann_json
  ${OSSP_UUID_LIB}
)
