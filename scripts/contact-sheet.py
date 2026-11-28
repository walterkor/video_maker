"""Tile rendered frames into labelled contact sheets for a quick visual check.

Usage: python3 scripts/contact-sheet.py <frames-dir> <out-dir> <every-nth-frame> [fps]
Requires Pillow (pip install pillow).
"""
import glob
import os
import sys

from PIL import Image, ImageDraw

src, out, step = sys.argv[1], sys.argv[2], int(sys.argv[3])
fps = int(sys.argv[4]) if len(sys.argv) > 4 else 30
files = sorted(glob.glob(os.path.join(src, "element-*.jpeg")))
w, h = Image.open(files[0]).size
# landscape: 4x3 tiles of 640x360; portrait (Shorts): 6x2 tiles of 360x640
cols, rows, tw, th = (4, 3, 640, 360) if w >= h else (6, 2, 360, 640)
bar = 28
per = cols * rows
os.makedirs(out, exist_ok=True)
for si in range(0, len(files), per):
    chunk = files[si : si + per]
    sheet = Image.new("RGB", (cols * tw, rows * (th + bar)), "#222")
    d = ImageDraw.Draw(sheet)
    for j, f in enumerate(chunk):
        idx = si + j
        frame = idx * step
        im = Image.open(f).resize((tw, th))
        x = (j % cols) * tw
        y = (j // cols) * (th + bar)
        sheet.paste(im, (x, y + bar))
        d.text((x + 8, y + 6), f"#{idx}  frame {frame}  t={frame / fps:.1f}s", fill="#fff")
    p = os.path.join(out, f"sheet-{si // per:02d}.jpg")
    sheet.save(p, quality=85)
    print(p)
