#!/bin/bash
# Nalozi zapper-pro-refresh na GitHub (zazeni v svojem terminalu)
set -euo pipefail

cd "$(dirname "$0")/.."

echo "==> Preverjam GitHub prijavo..."
gh auth status

echo ""
echo "==> Git commit..."
rm -rf .git
git init
git add -A
git commit -m "$(cat <<'EOF'
Zapper-Pro demo prototip — vizualna posodobitev

Next.js demo z vsebino iz zapper-pro.si.
EOF
)"

echo ""
echo "==> Ustvarjam GitHub repozitorij in pusham..."
if gh repo view adrian660-sys/zapper-pro-refresh &>/dev/null; then
  echo "Repozitorij ze obstaja, pusham..."
  git branch -M main
  git remote add origin "https://github.com/adrian660-sys/zapper-pro-refresh.git" 2>/dev/null || git remote set-url origin "https://github.com/adrian660-sys/zapper-pro-refresh.git"
  git push -u origin main
else
  gh repo create zapper-pro-refresh --public --source=. --remote=origin --push
fi

echo ""
echo "Koncano!"
echo "Repo: https://github.com/adrian660-sys/zapper-pro-refresh"
echo ""
echo "Zdaj odpri: https://vercel.com/new"
echo "Importaj zapper-pro-refresh in klikni Deploy."
