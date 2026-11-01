"""Converts the method page's screenshot PNGs to WebP at 1360 px wide and prints each one's CSS size.
python3 -I scripts/method-webp.py <png dir> <out dir>   (run by scripts/method-shots.mjs)
"""
import pathlib, sys
from PIL import Image

src, out = map(pathlib.Path, sys.argv[1:3])
out.mkdir(parents=True, exist_ok=True)
for p in sorted(src.glob("*.png")):
    im = Image.open(p).convert("RGB")
    if im.width != 1360:
        im = im.resize((1360, round(im.height * 1360 / im.width)), Image.LANCZOS)
    dest = out / (p.stem + ".webp")
    im.save(dest, "WEBP", quality=82, method=6)
    print(f"{dest.name}: 680 x {im.height // 2} CSS px, {dest.stat().st_size // 1024} KiB")
