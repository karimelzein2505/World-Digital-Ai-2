#!/usr/bin/env bash
# WorldDigital AI — Drogon C++ Backend Build Script
# Usage: ./build.sh [Release|Debug]

set -e

BUILD_TYPE="${1:-Release}"
BUILD_DIR="$(dirname "$0")/build"
DROGON_PREFIX="/nix/store/rjk27zblijkzpn6fcrb4lpzicmclmwcy-drogon-1.9.10"
JSONCPP_PREFIX="/nix/store/64glrhh06kswiq95c1xfj9kmli32rnpv-jsoncpp-1.9.6"
UUID_PREFIX="/nix/store/12n3bb8jydmpziyh22ka53gnasywqqss-libossp-uuid-1.6.2"

mkdir -p "$BUILD_DIR"
cd "$BUILD_DIR"

echo "==> Configuring (${BUILD_TYPE})..."
cmake .. \
  -DCMAKE_BUILD_TYPE="${BUILD_TYPE}" \
  -DCMAKE_PREFIX_PATH="${DROGON_PREFIX};${JSONCPP_PREFIX};${UUID_PREFIX}"

echo "==> Building..."
make worlddigitalai-api -j"$(nproc)"

echo "==> Done: ${BUILD_DIR}/worlddigitalai-api"
