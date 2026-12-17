# Convert extracted gray art to clean 1-bit at 2x (≈654 ppi at 6.74 in), remove specks.
import sys, glob, os, numpy as np
from PIL import Image
from scipy import ndimage
src, dst = sys.argv[1], sys.argv[2]
os.makedirs(dst, exist_ok=True)
for f in sorted(glob.glob(f"{src}/img-*.png")):
    im = Image.open(f).convert("L")
    im = im.resize((im.width*2, im.height*2), Image.LANCZOS)
    a = np.array(im) < 140            # True = black ink
    lab, n = ndimage.label(a)
    sizes = ndimage.sum(a, lab, range(1, n+1))
    small = np.isin(lab, np.nonzero(sizes < 30)[0] + 1)   # specks < ~0.008 sq in at 654 ppi
    a[small] = False
    out = Image.fromarray(np.where(a, 0, 255).astype(np.uint8)).convert("1")
    out.save(os.path.join(dst, os.path.basename(f)), dpi=(654, 654))
    print(os.path.basename(f), "specks removed:", int(small.any() and len(np.unique(lab[small]))))
