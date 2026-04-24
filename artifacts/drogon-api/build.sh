#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
BUILD_DIR="$SCRIPT_DIR/build"

DROGON_ROOT="/nix/store/rjk27zblijkzpn6fcrb4lpzicmclmwcy-drogon-1.9.10"
MONGOCXX_ROOT="/nix/store/nvr6ypw7byvbbbw5byad8lfwnsy6rgr5-mongocxx-4.0.0"
MONGOC_ROOT="/nix/store/x964k4drn3c5nmzcdy4y1n3vf6k4ibvs-mongoc-1.30.3"
SASL_ROOT="/nix/store/s1dw7f9va7yi945d9zykvm0y5zhc1cqy-cyrus-sasl-2.1.28"
OPENSSL_ROOT=$(pkg-config --variable=prefix openssl 2>/dev/null || echo "")
NLOHMANN_ROOT=$(pkg-config --cflags nlohmann_json 2>/dev/null | sed 's/-I//' | tr -d ' ' | sed 's|/include$||')

PREFIX_PATH="${DROGON_ROOT};${MONGOCXX_ROOT};${MONGOC_ROOT};${SASL_ROOT}"
[ -n "$OPENSSL_ROOT" ] && PREFIX_PATH="${PREFIX_PATH};${OPENSSL_ROOT}"
[ -n "$NLOHMANN_ROOT" ] && PREFIX_PATH="${PREFIX_PATH};${NLOHMANN_ROOT}"

mkdir -p "$BUILD_DIR"
cd "$BUILD_DIR"

cmake "$SCRIPT_DIR" \
    -DCMAKE_BUILD_TYPE=Release \
    -DCMAKE_PREFIX_PATH="$PREFIX_PATH" \
    -DCMAKE_EXPORT_COMPILE_COMMANDS=ON \
    -Wno-dev \
    "$@"

cmake --build . --parallel "$(nproc)"
echo "==> Build complete: $BUILD_DIR/worlddigitalai_api"
