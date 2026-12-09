#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Regcheck 아이콘·공유 카드(og.png 1200×630)를 만든다. 화면과 같은 팔레트, Pillow 만 사용.

실행: python3 scripts/make_og.py
"""
from __future__ import annotations

import pathlib

from PIL import Image, ImageDraw, ImageFont

ROOT = pathlib.Path(__file__).resolve().parents[1]
ASSETS = ROOT / "assets"

FONT_SANS = ["/usr/share/fonts/pickle-hwp/NotoSansCJKkr-Regular.otf", "/usr/share/fonts/truetype/nanum/NanumGothic.ttf"]
FONT_SANS_B = ["/usr/share/fonts/pickle-hwp/NotoSansCJKkr-Bold.otf", "/usr/share/fonts/pickle-hwp/NotoSansCJKkr-Regular.otf", "/usr/share/fonts/truetype/nanum/NanumGothicBold.ttf"]
FONT_SERIF_B = ["/usr/share/fonts/pickle-hwp/NotoSerifCJKkr-Bold.otf", "/usr/share/fonts/pickle-hwp/NotoSerifCJKkr-Regular.otf", "/usr/share/fonts/truetype/nanum/NanumMyeongjoBold.ttf"]
FONT_MONO = ["/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf"]

PAPER = (238, 242, 243)
CARD = (251, 252, 254)
INK = (17, 24, 32)
INK2 = (27, 37, 48)
MUT = (70, 82, 94)
FAINT = (86, 99, 112)
RULE = (203, 213, 222)
TEAL = (31, 58, 95)
TEAL_2 = (45, 79, 120)
RUST = (138, 59, 42)
CREAM = (219, 228, 240)


def _font(paths, size):
    for p in paths:
        if pathlib.Path(p).exists():
            try:
                return ImageFont.truetype(p, size)
            except OSError:
                continue
    return ImageFont.load_default()


def sans(size):
    return _font(FONT_SANS, size)


def sans_b(size):
    return _font(FONT_SANS_B, size)


def serif_b(size):
    return _font(FONT_SERIF_B, size)


def mono(size):
    return _font(FONT_MONO, size)


SVG = (
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" role="img" aria-label="Regcheck">\n'
    '<rect width="64" height="64" rx="13" fill="#1f3a5f"/>\n'
    '<rect x="12" y="9" width="30" height="46" rx="3" fill="#dbe4f0"/>\n'
    '<path d="M17 18h20M17 25h20M17 32h13" stroke="#1f3a5f" stroke-width="2.2" stroke-linecap="round"/>\n'
    '<path d="M17 40h8" stroke="#8a3b2a" stroke-width="2.2" stroke-linecap="round" stroke-dasharray="3 3"/>\n'
    '<circle cx="44" cy="43" r="9" fill="#1f3a5f" stroke="#dbe4f0" stroke-width="2.4"/>\n'
    '<path d="M40 43l3 3 5-6" stroke="#dbe4f0" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" fill="none"/>\n'
    '</svg>\n'
)


def doc(d, s, x, y, paper, ink, accent):
    """서류 한 장과 날인 — 근거와 심사를 표시한다."""
    w, h = 15 * s, 19 * s
    d.rounded_rectangle([x, y, x + w, y + h], radius=max(1, int(2 * s)), outline=ink, width=max(1, int(2.2 * s)), fill=paper)
    for i, frac in enumerate((0.2, 0.34, 0.48)):
        d.line([x + 4 * s, y + h * frac, x + w - (5 if i == 2 else 4) * s, y + h * frac], fill=ink, width=max(1, int(1.9 * s)))
    rr = 6.2 * s
    cx, cy = x + w + 2 * s, y + h - 6 * s
    d.ellipse([cx - rr, cy - rr, cx + rr, cy + rr], fill=ink, outline=accent, width=max(1, int(2.2 * s)))
    d.line([cx - rr * 0.5, cy, cx - rr * 0.05, cy + rr * 0.45, ], fill=paper, width=max(1, int(2.4 * s)))
    d.line([cx - rr * 0.05, cy + rr * 0.45, cx + rr * 0.55, cy - rr * 0.45], fill=paper, width=max(1, int(2.4 * s)))


def icons() -> None:
    (ASSETS / "favicon.svg").write_text(SVG, encoding="utf-8")
    for size, name in [(32, "favicon-32.png"), (180, "apple-touch-icon.png"), (192, "icon-192.png"), (512, "icon-512.png")]:
        img = Image.new("RGBA", (size, size), (0, 0, 0, 0))
        d = ImageDraw.Draw(img)
        s = size / 64
        d.rounded_rectangle([0, 0, size - 1, size - 1], radius=int(size * 13 / 64), fill=TEAL)
        doc(d, 1.25 * s, 14 * s, 11 * s, CREAM, TEAL, RUST)
        img.save(ASSETS / name)


def og_card() -> None:
    W, H = 1200, 630
    img = Image.new("RGB", (W, H), PAPER)
    d = ImageDraw.Draw(img)
    for x in range(0, W, 40):
        d.line([x, 0, x, H], fill=(229, 235, 237), width=1)
    for y in range(0, H, 40):
        d.line([0, y, W, y], fill=(229, 235, 237), width=1)
    d.rectangle([0, 0, W, 10], fill=TEAL)

    d.rounded_rectangle([64, 54, 118, 108], radius=12, fill=TEAL)
    doc(d, 1.55, 78, 64, CREAM, CREAM, (240, 180, 160))
    d.text((136, 50), "Regcheck", font=serif_b(38), fill=INK)
    d.text((138, 106), "규제안 대장 점검 · regulatory agenda", font=sans(17), fill=MUT)

    d.text((64, 166), "이 규제,", font=serif_b(50), fill=INK)
    d.text((64, 228), "근거부터", font=serif_b(52), fill=INK)
    d.text((64, 292), "갖췄는가", font=serif_b(50), fill=INK)
    d.text((64, 372), "근거 조문·비용과 편익·대안과 중복.", font=sans(20), fill=INK2)
    d.text((64, 406), "여덟 신호로 규제안 대장을 판정합니다.", font=sans(20), fill=INK2)
    d.text((64, 452), "대장은 브라우저를 떠나지 않습니다.", font=sans(18), fill=MUT)

    d.rounded_rectangle([742, 112, 1146, 522], radius=18, fill=CARD, outline=RULE, width=2)
    d.text((770, 136), "표본 · 가상 3개 부처 2027년 대장", font=sans_b(17), fill=INK)
    d.rounded_rectangle([770, 172, 846, 250], radius=12, fill=(245, 227, 220), outline=RUST, width=2)
    d.text((798, 188), "D", font=serif_b(40), fill=RUST)
    d.text((866, 180), "60.2", font=serif_b(50), fill=TEAL)
    d.text((1006, 208), "/ 100", font=mono(21), fill=FAINT)

    d.text((770, 278), "규제 조치 분포", font=sans_b(13), fill=MUT)
    total = 344
    segs = [(int(total * 0.688), TEAL), (int(total * 0.188), TEAL_2), (int(total * 0.125), (143, 162, 173))]
    x = 770
    for w, c in segs:
        d.rectangle([x, 300, x + max(2, w - 2), 314], fill=c)
        x += w
    for i, (lab, c) in enumerate([("신설", TEAL), ("강화", TEAL_2), ("완화", (143, 162, 173))]):
        xx = 770 + i * 68
        d.rectangle([xx, 328, xx + 10, 338], fill=c)
        d.text((xx + 15, 326), lab, font=sans(12), fill=MUT)

    d.text((770, 370), "분석서 미작성 5 · 공고 부족 3", font=sans_b(16), fill=RUST)
    d.text((770, 396), "일몰 미설정 3 · 중복 미검토 7", font=sans(14), fill=MUT)
    d.text((770, 422), "규제안 16건 · 부처 15곳 · 지적 21가지", font=sans(15), fill=MUT)
    d.text((770, 472), "전송 0 · 서버 0 · KO/EN", font=sans(14), fill=FAINT)

    d.text((64, 540), "changgi.github.io/regcheck · MIT · no server", font=mono(19), fill=MUT)
    img.save(ROOT / "og.png")


if __name__ == "__main__":
    icons()
    og_card()
