#!/bin/bash
# Deploy static out/ folder only - bypasses Vercel Next.js builder.
set -euo pipefail

cd "$(dirname "$0")/.."

echo "==> Local build..."
npm run build

if [ ! -f "out/index.html" ]; then
  echo "ERROR: out/index.html missing."
  exit 1
fi

echo ""
echo "==> Upload out/ to Vercel (static files only)..."
npx vercel deploy out --prod --yes

echo ""
echo "Done. Open https://zapper-pro-refresh.vercel.app"
echo ""
echo "If routes-manifest error persists:"
echo "  1. Delete project zapper-pro-refresh in Vercel dashboard"
echo "  2. Run: rm -rf .vercel && ./scripts/deploy-vercel.sh"
