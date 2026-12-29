#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
OUT_FILE="$ROOT_DIR/labkit_docs_bundle.md"

{
  echo "# labkit_docs_bundle.md"
  echo
  echo "> Bundled automatically from AGENTS.md and docs/*.md"
  echo
  echo "========================================="
  echo "FILE: AGENTS.md"
  echo "========================================="
  cat "$ROOT_DIR/AGENTS.md"
  echo

  for f in "$ROOT_DIR"/docs/*.md; do
    [ -e "$f" ] || continue
    echo "========================================="
    echo "FILE: docs/$(basename "$f")"
    echo "========================================="
    cat "$f"
    echo
  done
} > "$OUT_FILE"

echo "[OK] Bundle dibuat: $OUT_FILE"
