#!/usr/bin/env bash
set -euo pipefail
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
# Kill any stale process holding the port (prevents "Address already in use" on restart)
fuser -k "${DROGON_PORT:-8000}/tcp" 2>/dev/null || true
sleep 0.5
exec "$SCRIPT_DIR/build/worlddigitalai_api"
