{pkgs}: {
  deps = [
    pkgs.cyrus_sasl
    pkgs.pkg-config
    pkgs.nlohmann_json
    pkgs.curl
    pkgs.mongocxx
    pkgs.nodejs_22
    pkgs.caddy
    pkgs.c-ares
    pkgs.libuuid
    pkgs.brotli
    pkgs.zlib
    pkgs.hiredis
    pkgs.postgresql
    pkgs.jsoncpp
    pkgs.openssl
    pkgs.drogon
    pkgs.cmake
  ];
}
