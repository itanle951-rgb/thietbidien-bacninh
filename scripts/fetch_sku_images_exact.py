#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Bộ máy tải ảnh sản phẩm CHÍNH HÃNG THEO ĐÚNG TỪNG MÃ MODEL SKU (800x800px, quality=92, nền trắng sạch)
Lưu tập trung toàn bộ vào 1 thư mục duy nhất: a-thanh-bn/assets/images/products-sku/
"""
import argparse
import concurrent.futures
import io
import json
import re
import sys
import time
import urllib.parse
import urllib.request
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8")

ROOT = Path(__file__).resolve().parent.parent
SKU_DIR = ROOT / "assets" / "images" / "products-sku"
MANIFEST_PATH = ROOT / "data" / "sku_images_manifest.json"
SKU_DIR.mkdir(parents=True, exist_ok=True)
MANIFEST_PATH.parent.mkdir(parents=True, exist_ok=True)

HEADERS = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36",
    "Accept-Language": "vi-VN,vi;q=0.9,en;q=0.8",
}


def load_products() -> list:
    import subprocess
    out = subprocess.check_output(
        ["node", "-e", "global.window={}; require('./a-thanh-bn/js/products.js'); console.log(JSON.stringify(global.window.ALL_PRODUCTS_DATA));"],
        cwd=str(ROOT.parent),
    )
    return json.loads(out.decode("utf-8"))


def extract_model_codes(name: str, sku: str = "") -> list:
    """Trích xuất mã model chính hãng từ tên sản phẩm (VD: WZV7841W, WMT501-VN, FV-24CH7, BQDX12T11AV)."""
    codes = []
    # 1. Lấy mã trong dấu ngoặc đơn (...)
    for m in re.findall(r"\(([A-Za-z0-9\-/\.]{4,22})\)", name or ""):
        c = m.strip()
        if any(ch.isdigit() for ch in c) and any(ch.isalpha() for ch in c):
            codes.append(c)
    # 2. Lấy mã dạng WZV..., WEV..., WMT..., WNV..., WNG..., WEG..., FV-..., F-..., DUF..., BQDX..., NMV..., FKPC...
    for m in re.findall(r"\b(?:W[A-Z]{2}\d[A-Z0-9\-]*|FV-[A-Z0-9\-]+|F-\d{2}[A-Z0-9\-]+|DUF[A-Z0-9\-]+|BQDX[A-Z0-9\-]+|NMV\d+|FKPC\d+|LN\d+[A-Z0-9]*|AT\d+[A-Z0-9]*|CP\d+[A-Z0-9]*|CSD\d+[A-Z0-9]*|HB\d+[A-Z0-9]*|LD\d+[A-Z0-9]*|OC\d+[A-Z0-9]*|RD-[A-Z0-9\-]+|E\d{3}[A-Z0-9/]*|S1[89][A-Z0-9/]*|SP\s?\d{4})\b", name or "", re.I):
        c = m.replace(" ", "").strip()
        if c not in codes:
            codes.append(c)
    # 3. Nếu mã có hậu tố -VN hoặc -7W, thêm bản gốc không hậu tố để tăng tỉ lệ khớp
    expanded = []
    for c in codes:
        if c not in expanded:
            expanded.append(c)
        base = re.sub(r"-(?:VN|7W|7MYZ|7MB|1)$", "", c, flags=re.I)
        if base != c and len(base) >= 5 and base not in expanded:
            expanded.append(base)
    return expanded


def fetch_json(url: str, timeout: int = 10):
    req = urllib.request.Request(url, headers=HEADERS)
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return json.loads(r.read().decode("utf-8"))


def lookup_panasonic_sku_image(codes: list) -> tuple:
    """Tra chính xác từng mã SKU trên thietbidienpanasonic.com WP REST API."""
    for code in codes:
        try:
            q = urllib.parse.quote(code)
            arr = fetch_json(f"https://thietbidienpanasonic.com/wp-json/wp/v2/product?search={q}&per_page=5&_embed=1", timeout=10)
            if not isinstance(arr, list):
                continue
            code_norm = re.sub(r"[^a-z0-9]", "", code.lower())
            # Ưu tiên khớp CHÍNH XÁC mã code trong tiêu đề hoặc URL ảnh
            for it in arr:
                title = (it.get("title", {}) or {}).get("rendered", "")
                slug = it.get("slug", "")
                fm = (it.get("_embedded", {}) or {}).get("wp:featuredmedia", [])
                img = fm[0].get("source_url", "") if fm and isinstance(fm[0], dict) else ""
                if not img:
                    continue
                hay = re.sub(r"[^a-z0-9]", "", f"{title} {slug} {img}".lower())
                if code_norm in hay:
                    return img, code
        except Exception:
            continue
    return "", ""


def download_hq_square(url: str, dest: Path) -> tuple:
    req = urllib.request.Request(url, headers={**HEADERS, "Referer": url})
    with urllib.request.urlopen(req, timeout=14) as resp:
        data = resp.read()
    if len(data) < 2500:
        return False, "too_small"
    im = Image.open(io.BytesIO(data))
    w, h = im.size
    if w < 150 or h < 150:
        return False, f"dim_{w}x{h}"

    if im.mode in ("RGBA", "LA") or (im.mode == "P" and "transparency" in im.info):
        rgba = im.convert("RGBA")
        bg = Image.new("RGB", rgba.size, (255, 255, 255))
        bg.paste(rgba, mask=rgba.split()[3])
        im = bg
    else:
        im = im.convert("RGB")

    # Chuẩn Showroom 800x800 nền trắng sắc nét (không phóng mờ ảnh nhỏ quá mức)
    target = 740
    if max(im.width, im.height) > target:
        im.thumbnail((target, target), Image.LANCZOS)
    else:
        # Phóng nhẹ tối đa 1.4x nếu ảnh cỡ 400-550px để vừa khung đẹp
        scale = min(1.4, target / max(im.width, im.height))
        if scale > 1.02:
            im = im.resize((int(im.width * scale), int(im.height * scale)), Image.LANCZOS)

    canvas = Image.new("RGB", (800, 800), (255, 255, 255))
    canvas.paste(im, ((800 - im.width) // 2, (800 - im.height) // 2))
    canvas.save(dest, "JPEG", quality=92, optimize=True)
    return True, f"{w}x{h}->800x800 ({dest.stat().st_size // 1024}KB)"


def safe_filename(brand: str, code: str) -> str:
    b = re.sub(r"[^a-z0-9]+", "-", brand.lower()).strip("-")
    c = re.sub(r"[^a-z0-9]+", "-", code.lower()).strip("-")
    return f"{b}-{c}.jpg"


def process_panasonic(prods: list, limit: int = 0):
    pana = [p for p in prods if p.get("brand") == "Panasonic"]
    if limit > 0:
        pana = pana[:limit]

    # Tải manifest cũ nếu có
    manifest = {}
    if MANIFEST_PATH.exists():
        try:
            manifest = json.loads(MANIFEST_PATH.read_text(encoding="utf-8"))
        except Exception:
            manifest = {}

    # Gom theo mã model duy nhất để không query lặp cùng 1 mã
    code_to_prods = {}
    for p in pana:
        codes = extract_model_codes(p.get("name", ""), p.get("sku", ""))
        if not codes:
            continue
        primary = codes[0].upper()
        if primary not in code_to_prods:
            code_to_prods[primary] = {"codes": codes, "ids": [], "sample": p.get("name", "")}
        code_to_prods[primary]["ids"].append(p["id"])

    print(f"[+] Panasonic: {len(pana)} SKUs -> {len(code_to_prods)} mã model duy nhất cần tra chính xác.")

    def worker(item):
        primary, meta = item
        fname = safe_filename("panasonic", primary)
        out_path = SKU_DIR / fname
        rel_path = f"assets/images/products-sku/{fname}"
        if out_path.exists() and out_path.stat().st_size > 5000:
            return primary, meta, rel_path, "exists", ""
        img_url, matched_code = lookup_panasonic_sku_image(meta["codes"])
        if not img_url:
            return primary, meta, "", "not_found", ""
        try:
            ok, info = download_hq_square(img_url, out_path)
            if ok:
                return primary, meta, rel_path, "ok", f"{info} | {img_url}"
            return primary, meta, "", f"dl_err:{info}", img_url
        except Exception as e:
            return primary, meta, "", f"err:{str(e)[:50]}", img_url

    ok_codes = 0
    done = 0
    with concurrent.futures.ThreadPoolExecutor(max_workers=6) as ex:
        for primary, meta, rel_path, status, note in ex.map(worker, list(code_to_prods.items())):
            done += 1
            if rel_path:
                ok_codes += 1
                for pid in meta["ids"]:
                    manifest[pid] = {"image": rel_path, "model": primary, "brand": "Panasonic"}
            if done % 25 == 0 or done == len(code_to_prods):
                print(f"  Tiến độ: {done}/{len(code_to_prods)} mã | Đã lấy chuẩn: {ok_codes}")

    MANIFEST_PATH.write_text(json.dumps(manifest, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"\n[DONE PANASONIC] Khớp chính xác {ok_codes}/{len(code_to_prods)} mã model ({sum(1 for v in manifest.values() if v.get('brand')=='Panasonic')} SKUs)!")

    # Tạo Contact Sheet 24 mã đầu (gồm WZV7841W..WZV6845W) để kiểm tra bằng mắt thật
    sample_imgs = sorted(SKU_DIR.glob("panasonic-wzv*.jpg"))[:12]
    other_imgs = [p for p in sorted(SKU_DIR.glob("panasonic-*.jpg")) if p not in sample_imgs][:12]
    pick = sample_imgs + other_imgs
    if pick:
        cols, cell = 6, 220
        rows = (len(pick) + cols - 1) // cols
        sheet = Image.new("RGB", (cols * cell, rows * (cell + 26)), (245, 245, 245))
        draw = ImageDraw.Draw(sheet)
        try:
            font = ImageFont.truetype("C:/Windows/Fonts/arial.ttf", 12)
        except Exception:
            font = ImageFont.load_default()
        for i, p in enumerate(pick):
            r, c = divmod(i, cols)
            im = Image.open(p).convert("RGB").resize((cell - 10, cell - 10), Image.LANCZOS)
            sheet.paste(im, (c * cell + 5, r * (cell + 26) + 5))
            draw.text((c * cell + 6, r * (cell + 26) + cell - 2), p.stem[:28], fill=(20, 20, 20), font=font)
        sheet_out = Path(r"C:\Users\Admin\.gemini\antigravity\brain\d9bc30b9-112c-4bb1-84b5-124128834323\scratch\panasonic_sku_sheet.jpg")
        sheet.save(sheet_out, "JPEG", quality=90)
        print(f"SHEET_SAVED={sheet_out} ({len(pick)} images)")


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--brand", default="Panasonic")
    ap.add_argument("--limit", type=int, default=0)
    args = ap.parse_args()
    prods = load_products()
    if args.brand == "Panasonic":
        process_panasonic(prods, args.limit)
