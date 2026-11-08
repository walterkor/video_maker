#!/usr/bin/env bash
# Render every Nth frame of a composition at 40% scale and tile them into
# contact sheets under out/sheets/. Look at those before rendering an mp4.
#
#   npm run preview -- Template           # every 60th frame (2 s at 30 fps)
#   npm run preview -- Template    30     # every 30th frame
set -euo pipefail
COMP="${1:?usage: preview-sheet.sh <composition-id> [every-nth-frame]}"
STEP="${2:-60}"
rm -rf out/frames out/sheets
npx remotion render "$COMP" --sequence --image-format=jpeg --every-nth-frame="$STEP" --scale=0.4 --jpeg-quality=85 out/frames
python3 scripts/contact-sheet.py out/frames out/sheets "$STEP"
rm -rf out/frames
echo "contact sheets written to out/sheets/"
