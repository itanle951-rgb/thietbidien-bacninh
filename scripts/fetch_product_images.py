#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Công cụ tải & tối ưu ảnh sản phẩm CHÍNH HÃNG 100% từ:
- Sitemap 3.419 URLs của rangdong.com.vn (Rạng Đông)
- WP Media API của thietbidienpanasonic.com (Panasonic)
- WP Media API của thietbidiensinovanlock.vn (Sino)
Chuẩn hóa vuông 600x600px nền trắng sạch, lưu tập trung tại a-thanh-bn/assets/images/products-catalog/.
"""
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
OUT_DIR = ROOT / "assets" / "images" / "products-catalog"
MANIFEST_PATH = ROOT / "data" / "product_image_manifest.json"
OUT_DIR.mkdir(parents=True, exist_ok=True)
MANIFEST_PATH.parent.mkdir(parents=True, exist_ok=True)

HEADERS = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36",
    "Accept-Language": "vi-VN,vi;q=0.9,en;q=0.8",
}

PILOT_FAMILIES = [
    # PANASONIC (10 dòng) — WP Media API thietbidienpanasonic.com
    {"key": "panasonic-cong-tac-minerva", "brand": "Panasonic", "source": "wp_media", "site": "https://thietbidienpanasonic.com", "queries": ["minerva"], "label": "Công tắc Panasonic Minerva"},
    {"key": "panasonic-cong-tac-halumie-wide", "brand": "Panasonic", "source": "wp_media", "site": "https://thietbidienpanasonic.com", "queries": ["halumie", "wide", "cong-tac"], "label": "Công tắc Panasonic Wide / Halumie"},
    {"key": "panasonic-o-cam-doi-3-chau", "brand": "Panasonic", "source": "wp_media", "site": "https://thietbidienpanasonic.com", "queries": ["o-cam-doi", "o-cam", "WEV1582"], "label": "Ổ cắm đôi 3 chấu Panasonic"},
    {"key": "panasonic-o-cam-am-san", "brand": "Panasonic", "source": "wp_media", "site": "https://thietbidienpanasonic.com", "queries": ["DUF", "san", "am-san"], "label": "Ổ cắm âm sàn Panasonic"},
    {"key": "panasonic-quat-hut-am-tran", "brand": "Panasonic", "source": "wp_media", "site": "https://thietbidienpanasonic.com", "queries": ["quat-hut", "FV-24", "thong-gio"], "label": "Quạt hút âm trần Panasonic"},
    {"key": "panasonic-quat-hut-gan-tuong", "brand": "Panasonic", "source": "wp_media", "site": "https://thietbidienpanasonic.com", "queries": ["gan-tuong", "FV-20", "quat-thong-gio"], "label": "Quạt hút gắn tường Panasonic"},
    {"key": "panasonic-quat-tran-5-canh", "brand": "Panasonic", "source": "wp_media", "site": "https://thietbidienpanasonic.com", "queries": ["quat-tran", "F-60"], "label": "Quạt trần 5 cánh Panasonic"},
    {"key": "panasonic-tu-dien-am-tuong", "brand": "Panasonic", "source": "wp_media", "site": "https://thietbidienpanasonic.com", "queries": ["tu-dien", "BQDX"], "label": "Tủ điện âm tường Panasonic"},
    {"key": "panasonic-o-cam-mang-lan", "brand": "Panasonic", "source": "wp_media", "site": "https://thietbidienpanasonic.com", "queries": ["mang", "lan", "cat5", "tivi"], "label": "Ổ cắm mạng LAN Panasonic"},
    {"key": "panasonic-bang-keo-cach-dien", "brand": "Panasonic", "source": "wp_media", "site": "https://thietbidienpanasonic.com", "queries": ["bang-keo", "nanoco", "ong-luon"], "label": "Phụ kiện & Băng keo Nanoco"},
    # RẠNG ĐÔNG (12 dòng) — Sitemap 3.419 URLs rangdong.com.vn
    {"key": "rang-dong-den-op-tran", "brand": "Rạng Đông", "source": "rd_sitemap", "patterns": ["ln12", "op-tran-led", "den-led-op-tran"], "label": "Đèn LED ốp trần Rạng Đông LN12"},
    {"key": "rang-dong-den-am-tran-downlight", "brand": "Rạng Đông", "source": "rd_sitemap", "patterns": ["at04", "at10", "downlight-am-tran"], "label": "Đèn LED âm trần Downlight Rạng Đông"},
    {"key": "rang-dong-den-pha-led", "brand": "Rạng Đông", "source": "rd_sitemap", "patterns": ["cp06", "den-led-chieu-pha", "chieu-pha"], "label": "Đèn LED chiếu pha Rạng Đông CP06"},
    {"key": "rang-dong-den-tuyp-led-t8", "brand": "Rạng Đông", "source": "rd_sitemap", "patterns": ["m11", "m26", "bo-den-led-tube", "tuyp-led"], "label": "Bộ đèn LED Tube T8 / Bán nguyệt Rạng Đông"},
    {"key": "rang-dong-den-duong-led", "brand": "Rạng Đông", "source": "rd_sitemap", "patterns": ["csd02", "den-duong-led", "chieu-sang-duong"], "label": "Đèn LED chiếu sáng đường Rạng Đông CSD02"},
    {"key": "rang-dong-den-ban-hoc-led", "brand": "Rạng Đông", "source": "rd_sitemap", "patterns": ["rl-19", "rl-18", "den-ban-hoc", "den-ban-led"], "label": "Đèn bàn LED bảo vệ thị lực Rạng Đông"},
    {"key": "rang-dong-o-cam-da-nang", "brand": "Rạng Đông", "source": "rd_sitemap", "patterns": ["oc02", "o-cam-keo-dai", "o-cam-da-nang"], "label": "Ổ cắm đa năng Rạng Đông OC02"},
    {"key": "rang-dong-den-panel-600x600", "brand": "Rạng Đông", "source": "rd_sitemap", "patterns": ["p06-600", "panel-600", "den-led-panel"], "label": "Đèn LED Panel 600x600 Rạng Đông"},
    {"key": "rang-dong-den-highbay-nha-xuong", "brand": "Rạng Đông", "source": "rd_sitemap", "patterns": ["hb02", "hb03", "highbay", "nha-xuong"], "label": "Đèn LED Highbay nhà xưởng Rạng Đông"},
    {"key": "rang-dong-den-led-day", "brand": "Rạng Đông", "source": "rd_sitemap", "patterns": ["ld03", "led-day", "den-led-day"], "label": "Đèn LED dây Rạng Đông LD03"},
    {"key": "rang-dong-vot-bat-muoi", "brand": "Rạng Đông", "source": "rd_sitemap", "patterns": ["vbm", "vot-bat-muoi", "vot-muoi"], "label": "Vợt bắt muỗi Rạng Đông"},
    {"key": "rang-dong-binh-giu-nhiet", "brand": "Rạng Đông", "source": "rd_sitemap", "patterns": ["bgn", "binh-giu-nhiet", "phich-nuoc"], "label": "Bình giữ nhiệt Inox Rạng Đông"},
    # SINO (8 dòng) — WP Media API thietbidiensinovanlock.vn
    {"key": "sino-ong-luon-day-sp", "brand": "Sino", "source": "wp_media", "site": "https://thietbidiensinovanlock.vn", "queries": ["ong-luon", "sp90", "ong-cung"], "label": "Ống luồn dây điện PVC Sino SP"},
    {"key": "sino-cut-noi-chu-t-l-sp", "brand": "Sino", "source": "wp_media", "site": "https://thietbidiensinovanlock.vn", "queries": ["cut", "noi-ong", "co-noi"], "label": "Cút chữ T / Cút chữ L Sino SP"},
    {"key": "sino-hop-chia-nga-sp", "brand": "Sino", "source": "wp_media", "site": "https://thietbidiensinovanlock.vn", "queries": ["hop-noi", "chia-nga", "hop-chia"], "label": "Hộp chia ngả / Hộp nối Sino SP"},
    {"key": "sino-kep-do-khop-noi-ong-sp", "brand": "Sino", "source": "wp_media", "site": "https://thietbidiensinovanlock.vn", "queries": ["kep", "khop-noi", "phu-kien-ong"], "label": "Kẹp đỡ & Khớp nối ống Sino SP"},
    {"key": "sino-lo-xo-uon-ong-sp", "brand": "Sino", "source": "wp_media", "site": "https://thietbidiensinovanlock.vn", "queries": ["lo-xo", "uon-ong"], "label": "Lò xo uốn ống Sino SP"},
    {"key": "sino-o-cam-cong-tac-s18a", "brand": "Sino", "source": "wp_media", "site": "https://thietbidiensinovanlock.vn", "queries": ["s18", "s19", "cong-tac", "o-cam"], "label": "Ổ cắm & Công tắc Sino S18A / S19"},
    {"key": "sino-de-am-tuong", "brand": "Sino", "source": "wp_media", "site": "https://thietbidiensinovanlock.vn", "queries": ["de-am", "de-noi"], "label": "Đế âm tường Sino"},
    {"key": "sino-tu-dien-am-tuong", "brand": "Sino", "source": "wp_media", "site": "https://thietbidiensinovanlock.vn", "queries": ["tu-dien", "aptomat", "mcb"], "label": "Tủ điện âm tường Sino"},
]


def fetch_text(url: str, timeout: int = 12) -> str:
    req = urllib.request.Request(url, headers=HEADERS)
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return r.read().decode("utf-8", errors="ignore")


def load_rangdong_sitemap_urls() -> list:
    try:
        sm = fetch_text("https://rangdong.com.vn/sitemap.xml", timeout=15)
        return re.findall(r"<loc>(https?://[^<]+)</loc>", sm)
    except Exception as e:
        print(f"[!] Không tải được sitemap Rạng Đông: {e}")
        return []


def search_wp_media(site: str, queries: list, used_urls: set) -> list:
    found = []
    for q in queries:
        try:
            u = f"{site}/wp-json/wp/v2/media?search={urllib.parse.quote(q)}&per_page=8"
            arr = json.loads(fetch_text(u, timeout=12))
            if not isinstance(arr, list):
                continue
            for item in arr:
                src = item.get("source_url") if isinstance(item, dict) else ""
                if not src:
                    continue
                low = src.lower()
                if any(b in low for b in ["logo", "banner", "slider", "merry", "christmas", "dai-ly", "avatar", "icon", ".svg", ".gif"]):
                    continue
                if src not in used_urls and src not in found:
                    found.append(src)
            if found:
                break
        except Exception:
            continue
    return found


def search_rangdong_via_sitemap(sitemap_urls: list, patterns: list, used_urls: set) -> list:
    matched_pages = []
    for pat in patterns:
        for u in sitemap_urls:
            low = u.lower()
            if pat in low and not any(b in low for b in ["/category/", "/tin-tuc/", "/blog/", "sitemap"]):
                if u not in matched_pages:
                    matched_pages.append(u)
            if len(matched_pages) >= 4:
                break
        if matched_pages:
            break

    imgs = []
    for page_url in matched_pages[:3]:
        try:
            html = fetch_text(page_url, timeout=12)
            og = re.search(r'<meta[^>]+property=["\']og:image["\'][^>]+content=["\'](https?://[^"\']+)["\']', html, re.I)
            if og and "/uploads/products/" in og.group(1).lower():
                if og.group(1) not in used_urls:
                    imgs.append(og.group(1))
            for m in re.findall(r'(?:https?://rangdong\.com\.vn)?(/uploads/products/[^\s"\'<>]+\.(?:jpg|jpeg|png|webp))', html, re.I):
                full = "https://rangdong.com.vn" + m
                if full not in used_urls and full not in imgs and not any(b in full.lower() for b in ["banner", "logo", "icon"]):
                    imgs.append(full)
            if imgs:
                break
        except Exception:
            continue
    return imgs


def download_and_optimize_square(url: str, dest: Path) -> tuple:
    req = urllib.request.Request(url, headers={**HEADERS, "Referer": url})
    with urllib.request.urlopen(req, timeout=12) as resp:
        data = resp.read()
    if len(data) < 3500:
        return False, "too_small_bytes"
    im = Image.open(io.BytesIO(data))
    w, h = im.size
    if w < 180 or h < 180:
        return False, f"small_dim_{w}x{h}"

    if im.mode in ("RGBA", "LA") or (im.mode == "P" and "transparency" in im.info):
        rgba = im.convert("RGBA")
        bg = Image.new("RGB", rgba.size, (255, 255, 255))
        bg.paste(rgba, mask=rgba.split()[3])
        im = bg
    else:
        im = im.convert("RGB")

    im.thumbnail((560, 560), Image.LANCZOS)
    canvas = Image.new("RGB", (600, 600), (255, 255, 255))
    canvas.paste(im, ((600 - im.width) // 2, (600 - im.height) // 2))
    canvas.save(dest, "JPEG", quality=86, optimize=True)
    return True, f"OK ({w}x{h} -> 600x600, {dest.stat().st_size // 1024}KB)"


def main():
    # Dọn sạch file cũ trong products-catalog để đảm bảo 100% ảnh chính hãng mới
    for old_f in OUT_DIR.glob("*.jpg"):
        try:
            old_f.unlink()
        except Exception:
            pass

    rd_urls = load_rangdong_sitemap_urls()
    print(f"[i] Đã nạp {len(rd_urls)} URLs từ sitemap Rạng Đông.")

    used_urls = set()
    results = []
    ok_count = 0

    for idx, fam in enumerate(PILOT_FAMILIES, 1):
        out_file = OUT_DIR / f"{fam['key']}.jpg"
        rel_path = f"assets/images/products-catalog/{fam['key']}.jpg"

        if fam["source"] == "rd_sitemap":
            candidates = search_rangdong_via_sitemap(rd_urls, fam["patterns"], used_urls)
        else:
            candidates = search_wp_media(fam["site"], fam["queries"], used_urls)

        saved = False
        chosen_src = ""
        note = "not_found"
        for u in candidates:
            try:
                ok, info = download_and_optimize_square(u, out_file)
                if ok:
                    saved = True
                    chosen_src = u
                    used_urls.add(u)
                    note = info
                    break
            except Exception:
                continue

        if saved:
            ok_count += 1
            print(f"[{idx:02d}/{len(PILOT_FAMILIES)}] ✓ {fam['key']}.jpg — {note} | {chosen_src[:80]}")
            results.append({**fam, "image": rel_path, "source_url": chosen_src, "status": "ok", "info": note})
        else:
            print(f"[{idx:02d}/{len(PILOT_FAMILIES)}] ✗ {fam['key']} — {note}")
            results.append({**fam, "image": "", "status": "failed", "info": note})
        time.sleep(0.2)

    MANIFEST_PATH.write_text(json.dumps({
        "updated_at": time.strftime("%Y-%m-%d %H:%M:%S"),
        "pilot_brands": ["Panasonic", "Rạng Đông", "Sino"],
        "total_families": len(PILOT_FAMILIES),
        "downloaded_ok": ok_count,
        "families": results
    }, ensure_ascii=False, indent=2), encoding="utf-8")

    # Tạo Contact Sheet kiểm tra bằng mắt thật
    imgs = sorted(OUT_DIR.glob("*.jpg"))
    if imgs:
        cols, cell = 6, 220
        rows = (len(imgs) + cols - 1) // cols
        sheet = Image.new("RGB", (cols * cell, rows * (cell + 26)), (245, 245, 245))
        draw = ImageDraw.Draw(sheet)
        try:
            font = ImageFont.truetype("C:/Windows/Fonts/arial.ttf", 12)
        except Exception:
            font = ImageFont.load_default()
        for i, p in enumerate(imgs):
            r, c = divmod(i, cols)
            im = Image.open(p).convert("RGB").resize((cell - 10, cell - 10), Image.LANCZOS)
            sheet.paste(im, (c * cell + 5, r * (cell + 26) + 5))
            draw.text((c * cell + 6, r * (cell + 26) + cell - 2), p.stem[:30], fill=(20, 20, 20), font=font)
        sheet_out = Path(r"C:\Users\Admin\.gemini\antigravity\brain\d9bc30b9-112c-4bb1-84b5-124128834323\scratch\official_pilot_sheet.jpg")
        sheet.save(sheet_out, "JPEG", quality=88)
        print(f"CONTACT_SHEET_SAVED={sheet_out} ({len(imgs)} images)")

    print(f"\nDONE OFFICIAL V2: {ok_count}/{len(PILOT_FAMILIES)} images saved in {OUT_DIR}")


if __name__ == "__main__":
    main()
