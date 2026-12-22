#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Tự động vẽ ảnh bìa bài viết chuẩn Luxury Black & Gold (1200x675) có chọn ảnh nền
đúng chủ đề sản phẩm trong kho a-thanh-bn/assets/images/ — chạy tốt trên cả Windows lẫn Ubuntu Cloud!
"""
import argparse
import os
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont, ImageFilter

ROOT = Path(__file__).resolve().parent.parent

TOPIC_BG_RULES = [
    (["cáp ngầm", "cap ngam", "cadisun", "3 pha", "dây điện tổng", "day dien tong", "tiết diện"], [
        "assets/images/products/day-cap-cadisun.jpg",
        "assets/images/products/day-don-tran-phu.jpg",
        "assets/images/kho-day-cap-thiet-bi.jpg",
    ]),
    (["trần phú", "tran phu", "cadivi", "dây điện", "day dien", "tem qr"], [
        "assets/images/products/day-don-tran-phu.jpg",
        "assets/images/kho-day-cap-thiet-bi.jpg",
    ]),
    (["brena", "mặt kính", "mặt công tắc", "mặt ổ cắm", "công tắc", "ổ cắm", "panasonic", "sino", "vanni"], [
        "assets/images/products/mat-brenna-kinh-vang.jpg",
        "assets/images/products/mat-brenna-kinh-xam.jpg",
        "assets/images/products/cong-tac-brenna-vang.jpg",
    ]),
    (["đèn", "den led", "âm trần", "rạng đông", "highbay", "chiếu sáng", "mắt trâu"], [
        "assets/images/products/den-am-tran-rang-dong.jpg",
        "assets/images/products/den-ban-nguyet-rang-dong.jpg",
    ]),
    (["aptomat", "rcbo", "mcb", "mccb", "tủ điện", "chia lộ", "chống giật", "schneider", "ls", "khởi động từ"], [
        "assets/images/products/aptomat-rcbo-schneider.jpg",
        "assets/images/products/aptomat-khoi-mccb-ls.jpg",
        "assets/images/tu-dien-chong-giat-gia-dinh.jpg",
    ]),
    (["quạt", "vinawind", "thống nhất", "thông gió"], [
        "assets/images/cua-hang-mat-tien.jpg",
    ]),
    (["dự toán", "nhà 2 tầng", "nhà 3 tầng", "nhà 5 tầng", "trọn bộ", "xây nhà"], [
        "assets/images/du-toan-vat-tu-dien-nha-pho.jpg",
        "assets/images/thi-cong-dien-am-tuong-nha-pho.jpg",
        "assets/images/cua-hang-mat-tien.jpg",
    ]),
]


def load_font(size: int, bold: bool = True):
    candidates = [
        "C:/Windows/Fonts/arialbd.ttf" if bold else "C:/Windows/Fonts/arial.ttf",
        "C:/Windows/Fonts/segoeuib.ttf" if bold else "C:/Windows/Fonts/segoeui.ttf",
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf" if bold else "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
        "/usr/share/fonts/truetype/noto/NotoSans-Bold.ttf" if bold else "/usr/share/fonts/truetype/noto/NotoSans-Regular.ttf",
        "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf",
    ]
    for p in candidates:
        if os.path.exists(p):
            try:
                return ImageFont.truetype(p, size)
            except Exception:
                continue
    return ImageFont.load_default()


def pick_bg_path(title: str, category: str) -> Path:
    # Ưu tiên ảnh chụp thật tại kho 549 Ngô Gia Tự nếu đã có trong assets/images/real-warehouse/
    real_dir = ROOT / "assets" / "images" / "real-warehouse"
    if real_dir.exists():
        real_imgs = sorted([p for p in real_dir.iterdir() if p.suffix.lower() in {".jpg", ".jpeg", ".png", ".webp"}])
        if real_imgs:
            idx = abs(hash(title)) % len(real_imgs)
            return real_imgs[idx]

    hay = f"{title} {category}".lower()
    for keys, imgs in TOPIC_BG_RULES:
        if any(k in hay for k in keys):
            for rel in imgs:
                p = ROOT / rel
                if p.exists():
                    return p
    for fallback in ["assets/images/kho-day-cap-thiet-bi.jpg", "assets/images/cua-hang-mat-tien.jpg"]:
        p = ROOT / fallback
        if p.exists():
            return p
    return None


def wrap_lines(text: str, font, max_w: int, draw: ImageDraw.ImageDraw):
    words = text.split()
    lines, cur = [], []
    for w in words:
        test = " ".join(cur + [w])
        bbox = draw.textbbox((0, 0), test, font=font)
        if bbox[2] - bbox[0] <= max_w:
            cur.append(w)
        else:
            if cur:
                lines.append(" ".join(cur))
            cur = [w]
    if cur:
        lines.append(" ".join(cur))
    return lines[:3]


def render_banner(title: str, category: str, out_path: Path):
    W, H = 1200, 675
    bg_path = pick_bg_path(title, category)

    if bg_path and bg_path.exists():
        base = Image.open(bg_path).convert("RGB")
        # Crop center cover 1200x675
        ratio = max(W / base.width, H / base.height)
        nw, nh = int(base.width * ratio), int(base.height * ratio)
        base = base.resize((nw, nh), Image.LANCZOS)
        left = (nw - W) // 2
        top = (nh - H) // 2
        base = base.crop((left, top, left + W, top + H))
        base = base.filter(ImageFilter.GaussianBlur(radius=1.5))
    else:
        base = Image.new("RGB", (W, H), (15, 23, 42))

    overlay = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    od = ImageDraw.Draw(overlay)
    # Gradient tối sang trọng từ trái sang phải & dưới lên trên để chữ nổi bật 100%
    for x in range(W):
        alpha = int(225 - (x / W) * 95)
        od.line([(x, 0), (x, H)], fill=(12, 10, 9, alpha))
    for y in range(H):
        if y > H * 0.55:
            a2 = int(((y - H * 0.55) / (H * 0.45)) * 120)
            od.line([(0, y), (W, y)], fill=(10, 8, 6, a2))

    # Khung viền vàng Luxury
    od.rounded_rectangle([24, 24, W - 24, H - 24], radius=18, outline=(212, 175, 55, 200), width=3)

    img = Image.alpha_composite(base.convert("RGBA"), overlay)
    draw = ImageDraw.Draw(img)

    f_badge = load_font(24, bold=True)
    f_title = load_font(48, bold=True)
    f_sub = load_font(24, bold=False)
    f_footer = load_font(24, bold=True)

    # Nhãn thương hiệu góc trên trái
    brand_txt = "THIẾT BỊ ĐIỆN DUY PHONG • BẮC NINH"
    draw.rounded_rectangle([54, 52, 575, 98], radius=10, fill=(212, 175, 55, 235))
    draw.text((74, 62), brand_txt, fill=(15, 12, 10), font=f_badge)

    # Nhãn chuyên mục
    cat_txt = (category or "CẨM NANG KỸ THUẬT").upper()
    cb = draw.textbbox((0, 0), cat_txt, font=f_badge)
    cw = cb[2] - cb[0]
    draw.rounded_rectangle([54, 122, 54 + cw + 40, 166], radius=999, fill=(28, 22, 18, 220), outline=(252, 211, 77, 220), width=2)
    draw.text((74, 131), cat_txt, fill=(252, 211, 77), font=f_badge)

    # Tiêu đề bài viết (tối đa 3 dòng)
    lines = wrap_lines(title, f_title, W - 130, draw)
    y_cursor = 210
    for ln in lines:
        draw.text((57, y_cursor + 3), ln, fill=(0, 0, 0), font=f_title)
        draw.text((54, y_cursor), ln, fill=(255, 248, 240), font=f_title)
        y_cursor += 66

    # Dòng mô tả địa chỉ
    draw.text((54, y_cursor + 18), "Tổng kho 1.648+ mã chính hãng • 549 Ngô Gia Tự, TP. Bắc Ninh", fill=(232, 213, 196), font=f_sub)

    # Thanh footer chuẩn NAP duy nhất 0968.599.951
    fy = H - 102
    draw.rounded_rectangle([54, fy, W - 54, fy + 54], radius=10, fill=(20, 14, 10, 235), outline=(212, 175, 55, 160), width=2)
    draw.text((76, fy + 14), "Kỹ sư A Thành BN  •  thietbidien-bacninh.com", fill=(203, 213, 225), font=f_sub)
    hl = "Hotline/Zalo: 0968.599.951"
    hb = draw.textbbox((0, 0), hl, font=f_footer)
    draw.text((W - 76 - (hb[2] - hb[0]), fy + 13), hl, fill=(252, 211, 77), font=f_footer)

    out_path.parent.mkdir(parents=True, exist_ok=True)
    img.convert("RGB").save(out_path, "JPEG", quality=92)
    print(f"[OK] Banner created: {out_path} (bg={bg_path.name if bg_path else 'solid'})")


if __name__ == "__main__":
    p = argparse.ArgumentParser()
    p.add_argument("--title", required=True)
    p.add_argument("--category", default="Kỹ Thuật Điện")
    p.add_argument("--out", required=True)
    args = p.parse_args()
    render_banner(args.title, args.category, Path(args.out))
