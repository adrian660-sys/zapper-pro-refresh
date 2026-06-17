#!/bin/bash
# Lokalni predogled v brskalniku - za pitch brez Vercela
set -euo pipefail
cd "$(dirname "$0")/.."
echo "Zaganjam lokalni server..."
echo "Odpri: http://localhost:3000"
echo "Ustavi s Ctrl+C"
npm run dev
