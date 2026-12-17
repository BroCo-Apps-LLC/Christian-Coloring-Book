# Replace RGB art images with true 1-bit black/white images (smaller, pure K).
import sys, zlib, glob, pikepdf
from PIL import Image
pdf_in, art_dir, pdf_out = sys.argv[1:4]
arts = sorted(glob.glob(f"{art_dir}/img-*.png"))
pdf = pikepdf.open(pdf_in)
k = 0
for page in pdf.pages:
    for name, xo in list(page.images.items()):
        im = Image.open(arts[k]).convert("1")
        assert (im.width, im.height) == (int(xo.Width), int(xo.Height))
        xo.write(zlib.compress(im.tobytes(), 9), filter=pikepdf.Name.FlateDecode)
        xo.ColorSpace = pikepdf.Name.DeviceGray
        xo.BitsPerComponent = 1
        for key in ("/SMask", "/DecodeParms"):
            if key in xo: del xo[key]
        k += 1
pdf.save(pdf_out, compress_streams=True)
print("replaced", k, "images ->", pdf_out)
