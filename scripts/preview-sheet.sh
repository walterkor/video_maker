#!/usr/bin/env bash
# Render every Nth frame of a composition at 40% scale and tile them into
# contact sheets under out/sheets/. Look at those before rendering an mp4.
#
#   npm run preview -- Template           # every 60th frame (2 s at 30 fps)
#   npm run preview -- Template    30     # every 30th frame
#   npm run preview -- Template    60 --props='{"platform":"shorts"}'   # extra args go to remotion render
set -euo pipefail
COMP="${1:?usage: preview-sheet.sh <composition-id> [every-nth-frame] [remotion render flags...]}"
STEP="${2:-60}"
shift $(( $# > 2 ? 2 : $# ))
rm -rf out/frames out/sheets
npx remotion render "$COMP" --sequence --image-format=jpeg --every-nth-frame="$STEP" --scale=0.4 --jpeg-quality=85 out/frames "$@"
# Use whichever python has Pillow (plain `python3` may be a bare system/pyenv one).
PY=$(for p in python3 python3.13 python3.12 /opt/homebrew/bin/python3; do command -v "$p" >/dev/null && "$p" -c 'import PIL' 2>/dev/null && echo "$p" && break; done)
"${PY:?no python with Pillow found: pip install pillow}" scripts/contact-sheet.py out/frames out/sheets "$STEP"
rm -rf out/frames
echo "contact sheets written to out/sheets/"
