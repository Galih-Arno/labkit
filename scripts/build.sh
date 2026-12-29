#!/usr/bin/env bash
set -euo pipefail

export PATH="$HOME/.local/bin:$PATH"
ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
SITE_DIR="$ROOT_DIR/site"

echo "[INFO] Membangun Tailwind CSS..."
tailwindcss -i "$SITE_DIR/static/css/input.css" -o "$SITE_DIR/static/css/output.css" --minify

echo "[INFO] Menjalankan zola check dan zola build..."
cd "$SITE_DIR"
zola check
zola build

echo "[OK] Build selesai: $SITE_DIR/public"
