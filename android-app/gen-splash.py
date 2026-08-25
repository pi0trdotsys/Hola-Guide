"""Generuje splash screen z brandingiem Hola Guide (hiszpański wachlarz).
Układ: granatowe tło + siatka + wachlarz (abanico) + wordmark + podtytuł + stopka.
Pobiera wymiary wszystkich istniejących splash.png i renderuje z proporcjonalnym skalowaniem.
"""
import os
from PIL import Image, ImageDraw, ImageFont

NAVY = (11, 16, 23, 255)
RED = (198, 11, 30, 255)
GOLD = (255, 196, 0, 255)
WOOD = (224, 180, 124, 255)
TEXT_SOFT = (232, 240, 247, 255)
MUTED = (150, 166, 180, 255)

RES = os.path.dirname(os.path.abspath(__file__))
SPLASH_DIR = os.path.join(RES, "android", "app", "src", "main", "res")


def find_splash_files(base):
    out = []
    for root, _dirs, files in os.walk(base):
        for f in files:
            if f == "splash.png":
                out.append(os.path.join(root, f))
    return out


def load_font(size):
    candidates = [
        "/System/Library/Fonts/Supplemental/Arial Bold.ttf",
        "/System/Library/Fonts/Supplemental/Arial.ttf",
        "/System/Library/Fonts/Supplemental/Helvetica.ttf",
        "/Library/Fonts/Arial Unicode.ttf",
    ]
    for c in candidates:
        if os.path.exists(c):
            try:
                return ImageFont.truetype(c, size)
            except Exception:
                pass
    return ImageFont.load_default()


def draw_grid(d, w, h, step, color):
    x = 0
    while x < w:
        d.line([(x, 0), (x, h)], fill=color, width=1)
        x += step
    y = 0
    while y < h:
        d.line([(0, y), (w, y)], fill=color, width=1)
        y += step


def spain_fan(d, cx, cy, R):
    R = int(R)
    px = int(cx)
    py = int(cy + R * 0.5)
    bbox = [px - R, py - R, px + R, py + R]
    n = 7
    span = 180.0
    start = 180.0
    step = span / n
    for i in range(n):
        color = RED if i % 2 == 0 else GOLD
        d.pieslice(bbox, start + i * step, start + (i + 1) * step, fill=color)
    stick_w = max(2, R // 12)
    d.line([(px, py), (px - R, py)], fill=WOOD, width=stick_w)
    d.line([(px, py), (px + R, py)], fill=WOOD, width=stick_w)
    rr = max(3, R // 8)
    d.ellipse([px - rr, py - rr, px + rr, py + rr], fill=GOLD, outline=RED, width=max(1, rr // 3))


def draw_tracked(d, text, cx, y, font, fill, letter_w):
    total = 0
    for ch in text:
        total += (letter_w * 2) if ch == " " else letter_w
    x = int(cx - total / 2)
    for ch in text:
        if ch != " ":
            d.text((x, y), ch, font=font, fill=fill)
        x += (letter_w * 2) if ch == " " else letter_w


def render_splash(w, h):
    img = Image.new("RGB", (w, h), NAVY)
    d = ImageDraw.Draw(img)
    draw_grid(d, w, h, 40, (255, 255, 255, 12))

    short = min(w, h)

    # wachlarz w górnej części
    mark_r = int(short * 0.14)
    mark_cy = int(h * 0.32)
    spain_fan(d, w // 2, mark_cy, mark_r)

    # wordmark: HOLA GUIDE
    f_big = load_font(int(short * 0.085))
    letter_w = int(short * 0.085 * 0.72)
    draw_tracked(d, "HOLA GUIDE", w // 2, mark_cy + mark_r + int(short * 0.03), f_big, TEXT_SOFT, letter_w)

    # podtytuł
    f_mid = load_font(int(short * 0.038))
    mid = "Hiszpania · wrzesień 2026"
    bb = d.textbbox((0, 0), mid, font=f_mid)
    tw = bb[2] - bb[0]
    d.text(((w - tw) // 2, mark_cy + mark_r + int(short * 0.16)), mid, font=f_mid, fill=GOLD)

    # stopka
    f_small = load_font(int(short * 0.026))
    foot = "hola guide · andalucía"
    bb = d.textbbox((0, 0), foot, font=f_small)
    tw = bb[2] - bb[0]
    d.text(((w - tw) // 2, h - int(short * 0.07)), foot, font=f_small, fill=MUTED)

    return img


def main():
    files = find_splash_files(SPLASH_DIR)
    for f in files:
        with Image.open(f) as im:
            w, h = im.size
        out = render_splash(w, h)
        out.save(f, "PNG")
        print(f"  {os.path.relpath(f, SPLASH_DIR)} -> {w}x{h}")
    print("Splash Hola Guide wygenerowany.")


if __name__ == "__main__":
    main()
