"""Generuje ikony aplikacji (adaptive + legacy) w motywie hiszpańskim.
Motyw: wachlarz (abanico) w barwach Hiszpanii — naprzemienne segmenty
czerwieni i złota na granatowym tle z delikatną siatką. Znak „Hola Guide”.
"""

import os
from PIL import Image, ImageDraw

NAVY = (11, 16, 23, 255)
RED = (198, 11, 30, 255)
GOLD = (255, 196, 0, 255)
WOOD = (224, 180, 124, 255)

RES = os.path.dirname(os.path.abspath(__file__))
MIPMAP = os.path.join(RES, "android", "app", "src", "main", "res")


def draw_grid(d, size, step, color, width=1):
    s = size
    k = step
    n = 0
    while k * n < s:
        d.line([(k * n, 0), (k * n, s)], fill=color, width=width)
        d.line([(0, k * n), (s, k * n)], fill=color, width=width)
        n += 1


def spain_fan(d, cx, cy, R):
    """Hiszpański wachlarz (abanico): półkole segmentów czerwono-złotych."""
    R = int(R)
    px = int(cx)
    py = int(cy + R * 0.5)  # nit poniżej środka
    bbox = [px - R, py - R, px + R, py + R]

    n = 7
    span = 180.0
    start = 180.0
    step = span / n
    for i in range(n):
        color = RED if i % 2 == 0 else GOLD
        d.pieslice(bbox, start + i * step, start + (i + 1) * step, fill=color)

    # drewniane listwy (dolna prosta krawędź wachlarza)
    stick_w = max(2, R // 12)
    d.line([(px, py), (px - R, py)], fill=WOOD, width=stick_w)
    d.line([(px, py), (px + R, py)], fill=WOOD, width=stick_w)

    # nit (złota, z czerwoną obwódką)
    rr = max(3, R // 8)
    d.ellipse([px - rr, py - rr, px + rr, py + rr], fill=GOLD, outline=RED, width=max(1, rr // 3))


def render(size, with_bg, round_mask=False):
    img = Image.new("RGBA", (size, size), NAVY if with_bg else (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    cx = size / 2
    cy = size / 2
    if with_bg:
        draw_grid(d, size, max(8, size // 12), (255, 255, 255, 14))
        R = (size / 2) * 0.64
    else:
        # adaptive foreground: bezpieczna strefa (66%) — mniejszy wachlarz
        R = (size / 2) * 0.54
    spain_fan(d, cx, cy, R)
    if round_mask:
        mask = Image.new("L", (size, size), 0)
        ImageDraw.Draw(mask).ellipse([0, 0, size - 1, size - 1], fill=255)
        img.putalpha(mask)
    return img


def save(img, path):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    img.save(path, "PNG")


DENS_LEGACY = {"mdpi": 48, "hdpi": 72, "xhdpi": 96, "xxhdpi": 144, "xxxhdpi": 192}
DENS_FG = {"mdpi": 108, "hdpi": 162, "xhdpi": 216, "xxhdpi": 324, "xxxhdpi": 432}

for dens, size in DENS_LEGACY.items():
    save(render(size, with_bg=True), os.path.join(MIPMAP, f"mipmap-{dens}", "ic_launcher.png"))
    save(render(size, with_bg=True, round_mask=True), os.path.join(MIPMAP, f"mipmap-{dens}", "ic_launcher_round.png"))

for dens, size in DENS_FG.items():
    save(render(size, with_bg=False), os.path.join(MIPMAP, f"mipmap-{dens}", "ic_launcher_foreground.png"))

# favicon + ikona dla www
WWW = os.path.join(RES, "www")
save(render(192, with_bg=True), os.path.join(WWW, "favicon.png"))
save(render(512, with_bg=True), os.path.join(WWW, "icon.png"))

print("Ikony hiszpańskie (wachlarz) wygenerowane (app + www).")
