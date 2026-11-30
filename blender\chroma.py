# Chroma-key the generated green-screen portrait into a clean transparent cut-out.
import sys, numpy as np
from PIL import Image
from scipy import ndimage
src, out = sys.argv[1], sys.argv[2]
im = np.asarray(Image.open(src).convert('RGB')).astype(np.float32)
r, g, b = im[..., 0], im[..., 1], im[..., 2]
key = g - np.maximum(r, b)
a = 1.0 - np.clip((key - 40) / (150 - 40), 0, 1)
# largest solid component
solid = a > 0.5
lab, n = ndimage.label(solid)
if n > 1:
    sizes = ndimage.sum(solid, lab, range(1, n + 1))
    keep = lab == (np.argmax(sizes) + 1)
    keep = ndimage.binary_fill_holes(keep)
    keep = ndimage.binary_dilation(keep, iterations=3)
    a = a * keep
# despill: no channel of the subject may be greener than its brightest neighbour channel
mx = np.maximum(r, b)
spill = np.clip(g - mx, 0, None)
g2 = g - spill * 0.92
# translucent wings: pull residual spill toward warm cream
warm = np.stack([r + spill * 0.35, g2 + spill * 0.25, b + spill * 0.05], -1)
rgb = np.clip(warm, 0, 255)
rgba = np.dstack([rgb, a * 255]).astype(np.uint8)
ys, xs = np.where(a > 0.05)
pad = 12
y0, y1, x0, x1 = max(ys.min() - pad, 0), ys.max() + pad, max(xs.min() - pad, 0), xs.max() + pad
img = Image.fromarray(rgba[y0:y1, x0:x1])
H = 1100
img = img.resize((round(img.width * H / img.height), H), Image.LANCZOS)
img.save(out, 'WEBP', quality=90, method=6)
print(img.size)
