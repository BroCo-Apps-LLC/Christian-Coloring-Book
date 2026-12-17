#!/usr/bin/env python3
"""
check_page.py - automated checks for one coloring page (Illustration Style Guide v0.1).

Usage:
    python3 check_page.py PAGE.png --band C [--art-width 7.5] [--clean OUT.png]

The image is treated as the art box (default 7.5 in wide). Answers the "A" items
on the Coloring Page Quality Checklist:
  1.1 resolution at final size     1.2 gray pixels      1.3 linework touching the edge
  1.4 stray specks                 2.2 smallest area    2.3 number of colorable areas
  2.5 open white space             3.2 large solid black fills
With --clean, also writes a pure black-and-white (1-bit) copy at 600 DPI.
Needs Pillow and numpy. Uses scipy if installed (faster); works without it.
"""
import argparse
from collections import deque
import numpy as np
from PIL import Image

# band: (min smallest area in inches, (min regions, max regions), min white share or None)
BANDS = {
    "A": (1.0, (5, 20), 0.40),
    "B": (0.5, (15, 60), 0.40),
    "C": (0.3, (40, 150), 0.25),
    "D": (0.15, (100, 400), None),
    "E": (0.10, (300, 700), None),
    "F": (0.08, (500, 10**9), None),
    "G": (0.06, (500, 10**9), None),
}

def label(mask):
    """Connected components (4-connected) of a boolean mask. Returns (labels, count)."""
    try:
        from scipy import ndimage
        return ndimage.label(mask)
    except ImportError:
        h, w = mask.shape
        lab = np.zeros((h, w), dtype=np.int32)
        n = 0
        for y0, x0 in zip(*np.nonzero(mask)):
            if lab[y0, x0]:
                continue
            n += 1
            lab[y0, x0] = n
            q = deque([(y0, x0)])
            while q:
                y, x = q.popleft()
                for ny, nx in ((y-1, x), (y+1, x), (y, x-1), (y, x+1)):
                    if 0 <= ny < h and 0 <= nx < w and mask[ny, nx] and not lab[ny, nx]:
                        lab[ny, nx] = n
                        q.append((ny, nx))
        return lab, n

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("image")
    ap.add_argument("--band", required=True, choices=BANDS.keys())
    ap.add_argument("--art-width", type=float, default=7.5, help="printed width of the art in inches")
    ap.add_argument("--clean", help="write a 1-bit 600 DPI copy here")
    a = ap.parse_args()

    min_area_in, (rmin, rmax), white_min = BANDS[a.band]
    im = Image.open(a.image).convert("L")
    w, h = im.size
    dpi = w / a.art_width
    g = np.asarray(im)
    results = []

    def add(item, ok, msg):
        results.append((item, "CHECK" if ok is None else ("PASS" if bool(ok) else "FAIL"), msg))

    add("1.1 Resolution", dpi >= 300, f"{w}x{h}px = {dpi:.0f} DPI at {a.art_width} in wide (need 300+, 600 preferred, or vector)")

    gray = ((g > 40) & (g < 215)).mean()
    add("1.2 Pure black/white", True if gray < 0.001 else (None if gray < 0.03 else False),
        f"{gray*100:.2f}% gray pixels (under 0.1% = clean; generator output usually needs thresholding)")

    black = g < 128
    edge = max(2, int(0.02 * min(w, h)))
    border = np.concatenate([black[:edge].ravel(), black[-edge:].ravel(), black[:, :edge].ravel(), black[:, -edge:].ravel()])
    add("1.3 Linework off the edge", border.mean() < 0.002, f"{border.mean()*100:.2f}% of the outer edge band is black")

    # Work at ~100 DPI for region analysis so it runs fast without scipy.
    # Pool with "any black" so thin lines survive the shrink and areas stay separated.
    k = max(1, int(round(dpi / 100)))
    ink = g < 160
    hh, ww = (h // k) * k, (w // k) * k
    ink = ink[:hh, :ww].reshape(hh // k, k, ww // k, k).any(axis=(1, 3))
    s = ~ink
    px_per_in = dpi / k
    sq = lambda inches: (inches * px_per_in) ** 2

    lab, n = label(~s)  # black components -> specks
    sizes = np.bincount(lab.ravel())[1:] if n else np.array([])
    specks = int((sizes < sq(0.02)).sum()) if n else 0
    add("1.4 Stray specks", specks <= 5, f"{specks} tiny black specks (under 0.02 in)")

    # Solid black fills: any 0.15 in square that is entirely black (thicker than any allowed line)
    kk = max(2, int(round(0.15 * px_per_in)))
    ii = np.pad(ink.astype(np.int32), ((1, 0), (1, 0))).cumsum(0).cumsum(1)
    win = ii[kk:, kk:] - ii[:-kk, kk:] - ii[kk:, :-kk] + ii[:-kk, :-kk]
    solid_sq_in = (win == kk * kk).sum() / px_per_in ** 2
    add("3.2 No solid black fills", True if solid_sq_in < 0.01 else None,
        f"about {solid_sq_in:.2f} sq in of solid black (eye dots are fine; anything bigger, look)")

    lab, n = label(s)  # white regions = colorable areas (the outer background counts as one)
    sizes = np.bincount(lab.ravel())[1:]
    colorable = sizes[sizes >= sq(0.05)]  # ignore slivers between double lines
    smallest_in = (np.sqrt(colorable.min()) / px_per_in) if len(colorable) else 0
    tiny = int((colorable < sq(min_area_in)).sum())
    add("2.2 Smallest area", None if tiny else True,
        f"{tiny} areas under the band minimum of about {min_area_in} in across (smallest is about {smallest_in:.2f} in). A few small details are fine; many means too busy")
    add("2.3 Number of areas", rmin <= len(colorable) <= rmax,
        f"{len(colorable)} colorable areas (Band {a.band} range {rmin}-{rmax if rmax < 10**8 else 'no max'})")

    white = s.mean()
    if white_min is not None:
        add("2.5 Open white space", white >= white_min + 0.35,
            f"{white*100:.0f}% of the page is white (line art usually 85%+; band needs generous open areas)")

    print(f"\nPage check: {a.image}  (Band {a.band})\n" + "-" * 60)
    for item, status, msg in results:
        print(f"{status:5}  {item:28} {msg}")
    print("-" * 60 + "\nCHECK = a person should look; FAIL = fix before print.\n")

    if a.clean:
        target_w = int(600 * a.art_width)
        up = im.resize((target_w, int(h * target_w / w)), Image.LANCZOS)
        bw = up.point(lambda v: 255 if v >= 128 else 0).convert("1")
        bw.save(a.clean, dpi=(600, 600))
        print(f"Wrote 1-bit 600 DPI copy: {a.clean}")

if __name__ == "__main__":
    main()
