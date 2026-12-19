#!/bin/bash
# Renders every *.tall.svg figure to a 1000x1500 PNG — the Pinterest pin size.
# Same asset the article shows on mobile, so pin and page never drift apart.
set -e
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
OUT="$ROOT/_content/pins"
CH="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
mkdir -p "$OUT"
for f in "$ROOT"/_content/figures/*.tall.svg; do
  name=$(basename "$f" .svg)
  "$CH" --headless=new --disable-gpu --hide-scrollbars --default-background-color=00000000 \
        --virtual-time-budget=3000 --window-size=1000,1500 \
        --screenshot="$OUT/$name.png" "file://$f" 2>/dev/null
  echo "  $name.png"
done
echo "pins -> $OUT"
