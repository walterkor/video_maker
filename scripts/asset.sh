#!/usr/bin/env bash
# Render an asset composition WITH AN ALPHA CHANNEL, so it can be laid over
# other footage in an editor. Output goes to out/assets/.
#
#   npm run asset -- <CompId>                 # webm (vp9 + alpha), web + Premiere
#   npm run asset -- <CompId> mov             # ProRes 4444, safest in Premiere/FCP
#   npm run asset -- <CompId> both
#   npm run asset -- <CompId> webm --with-audio
#   npm run asset -- <CompId> both --props='{"title":"..."}'
#
# Two things are non-obvious and handled here:
#   * remotion.config.ts sets the video image format to jpeg, which has no
#     alpha. --image-format=png overrides it; without it the result is opaque.
#   * ProRes needs --pixel-format=yuva444p10le as well. --prores-profile=4444
#     alone still encodes at the default yuv420p, which drops the alpha.
#   * assets are overlays, so audio is muted unless you pass --with-audio.
# Any further flags are passed straight through to `remotion render`.
set -euo pipefail

COMP="${1:?usage: asset.sh <composition-id> [webm|mov|both] [--with-audio] [extra remotion flags]}"
shift

FORMAT="webm"
if [[ $# -gt 0 && "$1" != --* ]]; then
  FORMAT="$1"
  shift
fi

FLAGS=(--muted)
EXTRA=()
for arg in "$@"; do
  if [[ "$arg" == "--with-audio" ]]; then
    FLAGS=()
  else
    EXTRA+=("$arg")
  fi
done

mkdir -p out/assets

render_webm() {
  npx remotion render "$COMP" "out/assets/${COMP}.webm" \
    --codec=vp9 --image-format=png --pixel-format=yuva420p --crf=15 \
    ${FLAGS[@]+"${FLAGS[@]}"} ${EXTRA[@]+"${EXTRA[@]}"}
}

render_mov() {
  npx remotion render "$COMP" "out/assets/${COMP}.mov" \
    --codec=prores --prores-profile=4444 --image-format=png \
    --pixel-format=yuva444p10le \
    ${FLAGS[@]+"${FLAGS[@]}"} ${EXTRA[@]+"${EXTRA[@]}"}
}

case "$FORMAT" in
  webm) render_webm ;;
  mov) render_mov ;;
  both) render_webm; render_mov ;;
  *) echo "unknown format: $FORMAT (expected webm | mov | both)" >&2; exit 1 ;;
esac

echo "asset written to out/assets/"
