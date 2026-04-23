{pkgs}: {
  deps = [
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
