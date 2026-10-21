import sys
from PIL import Image

SRC = "scripts/logo-src/oryza-source.jpeg"
OUT_PUBLIC = "public/logo"
OUT_SRC = "src/assets"

img = Image.open(SRC).convert("RGBA")
W, H = img.size  # 1600 x 800
print("source size", W, H)

def make_transparent(im):
    """Turn near-black background transparent, keep white marks."""
    im = im.convert("RGBA")
    datas = im.getdata()
    new_data = []
    for r, g, b, a in datas:
        if r < 25 and g < 25 and b < 25:
            new_data.append((r, g, b, 0))
        else:
            new_data.append((r, g, b, a))
    im.putdata(new_data)
    return im

def crop_bbox(im, pad=0):
    """Crop to the bounding box of non-transparent (visible) pixels."""
    alpha = im.split()[-1]
    bbox = alpha.getbbox()
    if not bbox:
        return im
    l, t, r, b = bbox
    l = max(0, l - pad)
    t = max(0, t - pad)
    r = min(im.width, r + pad)
    b = min(im.height, b + pad)
    return im.crop((l, t, r, b))

# Full lockup: monogram + ORYZA + tagline (whole image, trimmed to content)
full_rgba = make_transparent(img.copy())
full_trimmed = crop_bbox(full_rgba, pad=20)
full_trimmed.save(f"{OUT_SRC}/oryza-logo-full.png")

# Monogram-only region (the Q icon), based on visual proportions of the 1600x800 source
mono_box = (int(W*0.42), int(H*0.12), int(W*0.58), int(H*0.47))
mono = img.crop(mono_box)
mono = make_transparent(mono)
mono = crop_bbox(mono, pad=10)
mono.save(f"{OUT_SRC}/oryza-monogram.png")

# Wordmark + tagline (below the monogram) for navbar/footer lockup without icon
word_box = (0, int(H*0.44), W, H)
word = img.crop(word_box)
word = make_transparent(word)
word = crop_bbox(word, pad=10)
word.save(f"{OUT_SRC}/oryza-wordmark.png")

def export_square_icon(mono_img, size, bg=(0,0,0,255), filename=None):
    """Place the monogram centered on a black square canvas."""
    canvas = Image.new("RGBA", (size, size), bg)
    m = mono_img.copy()
    scale = (size * 0.72) / max(m.width, m.height)
    new_w, new_h = int(m.width * scale), int(m.height * scale)
    m = m.resize((new_w, new_h), Image.LANCZOS)
    x = (size - new_w) // 2
    y = (size - new_h) // 2
    canvas.alpha_composite(m, (x, y))
    canvas.convert("RGB").save(filename)

export_square_icon(mono, 16, filename=f"{OUT_PUBLIC}/favicon-16x16.png")
export_square_icon(mono, 32, filename=f"{OUT_PUBLIC}/favicon-32x32.png")
export_square_icon(mono, 180, filename=f"{OUT_PUBLIC}/apple-touch-icon.png")
export_square_icon(mono, 512, filename=f"{OUT_PUBLIC}/icon-512.png")

# OG / share image: full lockup centered on black 1200x630
og = Image.new("RGBA", (1200, 630), (0,0,0,255))
fl = full_trimmed.copy()
scale = min(1200*0.7/fl.width, 630*0.7/fl.height)
new_w, new_h = int(fl.width*scale), int(fl.height*scale)
fl_r = fl.resize((new_w, new_h), Image.LANCZOS)
x = (1200 - new_w)//2
y = (630 - new_h)//2
og.alpha_composite(fl_r, (x, y))
og.convert("RGB").save(f"{OUT_PUBLIC}/og-image.png")

# Navbar-ready full logo PNG (transparent) at a reasonable width
nav = full_trimmed.copy()
nav_scale = 480 / nav.width
nav = nav.resize((480, int(nav.height*nav_scale)), Image.LANCZOS)
nav.save(f"{OUT_PUBLIC}/oryza-logo-nav.png")

print("done")
