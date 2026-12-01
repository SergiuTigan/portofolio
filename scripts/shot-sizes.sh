#!/bin/sh
# Smaller copies of every screenshot for srcset: web shots at 800/1200 px,
# phone and panel shots at 400 px. Needs cwebp. Re-run after scripts/shots.mjs.
cd "$(dirname "$0")/../public/shots" || exit 1
for f in */*.webp; do
  case "$f" in *-400.webp|*-800.webp|*-1200.webp) continue ;; esac
  w=$(cwebp -quiet -print_psnr "$f" -o /dev/null 2>/dev/null >/dev/null; webpinfo "$f" 2>/dev/null | awk '/Width:/ {print $2; exit}')
  base="${f%.webp}"
  if [ "${w:-0}" -ge 1600 ]; then
    for s in 800 1200; do [ -f "$base-$s.webp" ] || cwebp -quiet -q 80 -resize "$s" 0 "$f" -o "$base-$s.webp"; done
  elif [ "${w:-0}" -ge 600 ]; then
    [ -f "$base-400.webp" ] || cwebp -quiet -q 80 -resize 400 0 "$f" -o "$base-400.webp"
  fi
done
