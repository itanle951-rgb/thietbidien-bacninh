#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Tải ảnh gốc chính hãng 800x800px cho 6 hãng:
- Sino (172 mã) -> huynhlai.vn + thietbidiensinovanlock.vn
- LS Electric (123 mã) -> huynhlai.vn
- Trần Phú (71 mã) -> tranphucable.com.vn/sitemap.xml
- Nanoco (12 mã) -> thietbidiennanoco.vn
- Cadivi (5 mã) & Schneider (4 mã) -> huynhlai.vn
Lưu tập trung toàn bộ tại a-thanh-bn/assets/images/products-sku/
"""
import concurrent.futures
import io
import json
import re
import subprocess
import sys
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

HEADERS = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36",
    "Accept-Language": "vi-VN,vi;q=0.9,en;q=0.8",
}


def load_all_products() -> list:
    out = subprocess.check_output(
        ["node", "-e", "global.window={}; require('./a-thanh-bn/js/products.js'); console.log(JSON.stringify(global.window.ALL_PRODUCTS_DATA));"],
        cwd=str(ROOT.parent),
    )
    return json.loads(out.decode("utf-8"))


def safe_url(u: str) -> str:
    parts = urllib.parse.urlsplit(u)
    return urllib.parse.urlunsplit((parts.scheme, parts.netloc, urllib.parse.quote(parts.path, safe="/:@!$&'()*+,;=-._~"), parts.query, parts.fragment))


def fetch_text(url: str, timeout: int = 12) -> str:
    req = urllib.request.Request(safe_url(url), headers=HEADERS)
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return r.read().decode("utf-8", errors="ignore")


def fetch_json(url: str, timeout: int = 10):
    return json.loads(fetch_text(url, timeout=timeout))


def download_hq_square(url: str, dest: Path, crop_nanoco_frame: bool = False) -> tuple:
    req = urllib.request.Request(safe_url(url), headers={**HEADERS, "Referer": url})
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

    # Cắt bỏ khung viền vàng/logo đại lý nếu tải từ thietbidiennanoco.vn
    if crop_nanoco_frame and w >= 600 and h >= 600:
        im = im.crop((int(w * 0.11), int(h * 0.13), int(w * 0.89), int(h * 0.90)))

    im.thumbnail((740, 740), Image.LANCZOS)
    canvas = Image.new("RGB", (800, 800), (255, 255, 255))
    canvas.paste(im, ((800 - im.width) // 2, (800 - im.height) // 2))
    canvas.save(dest, "JPEG", quality=92, optimize=True)
    return True, f"{w}x{h}->800x800 ({dest.stat().st_size // 1024}KB)"


def search_wp_product(site: str, queries: list, must_tokens: list = None) -> str:
    for q in queries:
        try:
            arr = fetch_json(f"{site}/wp-json/wp/v2/product?search={urllib.parse.quote(q)}&per_page=5&_embed=1", timeout=10)
            if not isinstance(arr, list):
                continue
            for it in arr:
                title = (it.get("title", {}) or {}).get("rendered", "").lower()
                slug = str(it.get("slug", "")).lower()
                fm = (it.get("_embedded", {}) or {}).get("wp:featuredmedia", [])
                img = fm[0].get("source_url", "") if fm and isinstance(fm[0], dict) else ""
                if not img or any(b in img.lower() for b in ["logo", "banner", "christmas", ".gif", ".svg"]):
                    continue
                if must_tokens:
                    hay = re.sub(r"[^a-z0-9]", "", f"{title} {slug} {img.lower()}")
                    if not any(re.sub(r"[^a-z0-9]", "", t.lower()) in hay for t in must_tokens):
                        continue
                return img
        except Exception:
            continue
    return ""


def search_wp_media(site: str, queries: list) -> str:
    for q in queries:
        try:
            arr = fetch_json(f"{site}/wp-json/wp/v2/media?search={urllib.parse.quote(q)}&per_page=6", timeout=10)
            if not isinstance(arr, list):
                continue
            for it in arr:
                src = it.get("source_url", "") if isinstance(it, dict) else ""
                if src and not any(b in src.lower() for b in ["logo", "banner", "dai-ly", "avatar", ".gif", ".svg"]):
                    return src
        except Exception:
            continue
    return ""


def extract_model_for_brand(brand: str, name: str) -> tuple:
    """Trả về (group_key, queries, must_tokens)."""
    s = (name or "").strip()
    sl = s.lower()

    if brand == "LS":
        m = re.search(r"\b(abn\d+[a-z]*|abs\d+[a-z]*|abe\d+[a-z]*|eb[sc]\d+[a-z]*|mc-\d+[a-z]*|mt-\d+[a-z]*|bkn[a-z0-9\-]*|rkn[a-z0-9\-]*|bkh[a-z0-9\-]*|grk[a-z0-9\-]*)\b", sl)
        if m:
            code = m.group(1)
            return f"ls-{code}", [code, f"LS {code}"], [code]
        if "chống giật" in sl or "elcb" in sl or "rcbo" in sl:
            return "ls-rcbo-chong-giat", ["RCBO LS", "ELCB LS", "RKN LS"], ["ls"]
        if "khởi động từ" in sl or "contactor" in sl:
            return "ls-contactor-mc", ["MC-32a LS", "Contactor LS"], ["ls", "mc"]
        if "rơ le" in sl or "nhiệt" in sl:
            return "ls-role-nhiet", ["MT-32 LS", "rơ le nhiệt LS"], ["ls", "mt"]
        if "mccb" in sl or "khối" in sl or "3p" in sl:
            return "ls-mccb-3p", ["ABN103c LS", "MCCB LS"], ["ls", "abn", "mccb"]
        if "1p" in sl:
            return "ls-mcb-1p", ["BKN 1P LS", "MCB 1P LS"], ["ls", "bkn", "mcb"]
        if "2p" in sl:
            return "ls-mcb-2p", ["BKN 2P LS", "MCB 2P LS"], ["ls", "bkn", "mcb"]
        return "ls-mcb-ls", ["BKN LS", "MCB LS"], ["ls"]

    if brand == "Sino":
        m = re.search(r"\(([a-z0-9/\-\+]{3,18})\)", sl)
        code = m.group(1).replace("/", "-").replace("+", "-") if m else ""
        if "hộp chia" in sl or "e240" in sl or "v240" in sl:
            return "sino-hop-chia-nga", ["E240 Sino", "hộp chia ngả Sino", "hop-chia"], ["sino", "e240", "hop"]
        if "hộp nối" in sl or "e265" in sl:
            return "sino-hop-noi-sp", ["E265 Sino", "hộp nối Sino", "hop-noi"], ["sino", "e265", "hop"]
        if "cút chữ \"t\"" in sl or "cút chữ t" in sl or "e246" in sl:
            return "sino-cut-chu-t", ["E246 Sino", "cút chữ T Sino", "cut-chu-T"], ["sino", "e246", "cut"]
        if "cút chữ \"l\"" in sl or "cút chữ l" in sl or "e244" in sl:
            return "sino-cut-chu-l", ["E244 Sino", "cút chữ L Sino", "cut-chu-L"], ["sino", "e244", "cut"]
        if "kẹp đỡ" in sl or "e280" in sl:
            return "sino-kep-do-ong", ["E280 Sino", "kẹp đỡ ống Sino", "kep-do"], ["sino", "e280", "kep"]
        if "khớp nối" in sl or "e258" in sl:
            return "sino-khop-noi-ong", ["E258 Sino", "khớp nối ống Sino", "khop-noi"], ["sino", "e258", "khop"]
        if "lò xo" in sl or "lss" in sl:
            return "sino-lo-xo-uon-ong", ["LSS16 Sino", "lò xo uốn ống Sino", "lo-xo"], ["sino", "lss", "loxo"]
        if "ống ghen" in sl or "ống luồn" in sl or "sp 90" in sl or "sp90" in sl:
            return "sino-ong-luon-day-sp", ["SP9016 Sino", "ống luồn dây cứng Sino", "ong-luon"], ["sino", "sp90", "ong"]
        if "ruột gà" in sl:
            return "sino-ong-ruot-ga", ["ống ruột gà Sino", "ruot-ga"], ["sino", "ruotga"]
        if "s18" in sl or "s19" in sl or "ổ đôi" in sl or "ổ đơn" in sl or "ổ và" in sl or "công tắc" in sl or "mặt " in sl:
            if "ổ đôi" in sl:
                return "sino-o-doi-s18a", ["S18AUE2", "ổ đôi S18A Sino"], ["s18", "sino"]
            return "sino-mat-cong-tac-s18a", ["S18A Sino", "S18 Sino", "S19 Sino"], ["s18", "s19", "sino"]
        if "đế âm" in sl or "đế nổi" in sl:
            return "sino-de-am-tuong", ["đế âm Sino", "S2157 Sino", "de-am"], ["sino", "deam", "s2157"]
        if "tủ điện" in sl or "vỏ tủ" in sl:
            return "sino-tu-dien-am-tuong", ["tủ điện Sino", "E4FC Sino", "tu-dien"], ["sino", "tudien"]
        if code:
            return f"sino-{code[:20]}", [code, f"Sino {code}"], ["sino"]
        return "sino-thiet-bi-sino", ["S18A Sino"], ["sino"]

    if brand == "Nanoco":
        if "tủ điện" in sl:
            return "nanoco-tu-dien-am-tuong", ["tủ điện âm tường Nanoco", "tủ điện Nanoco"], ["nanoco", "tudien"]
        if "âm trần" in sl or "led" in sl:
            return "nanoco-den-led-am-tran", ["đèn led âm trần đổi màu Nanoco", "đèn downlight Nanoco"], ["nanoco", "led", "amtran", "downlight"]
        return "nanoco-thiet-bi", [s[:30]], ["nanoco"]

    if brand == "Cadivi":
        return "cadivi-day-cv", ["CV 2.5 Cadivi", "dây điện CV Cadivi"], ["cadivi", "cv"]

    if brand == "Schneider":
        if "rcbo" in sl or "chống giật" in sl:
            return "schneider-rcbo-2p", ["RCBO 2P Schneider", "Easy9 RCBO Schneider"], ["schneider", "rcbo"]
        if "1p" in sl:
            return "schneider-mcb-1p", ["MCB 1P Schneider", "Easy9 1P Schneider"], ["schneider", "1p", "mcb"]
        return "schneider-mcb-2p", ["MCB 2P Schneider", "Easy9 2P Schneider"], ["schneider", "2p", "mcb"]

    return "", [], []


def fetch_tranphu_images(prods: list, manifest: dict):
    tp = [p for p in prods if p.get("brand") == "Trần Phú"]
    if not tp:
        return
    try:
        sm = fetch_text("https://tranphucable.com.vn/sitemap.xml", timeout=15)
        tp_urls = re.findall(r"<loc>(https?://[^<]+)</loc>", sm)
    except Exception as e:
        print(f"[!] Lỗi tải sitemap Trần Phú: {e}")
        tp_urls = []
    print(f"[+] Trần Phú: {len(tp)} mã | Sitemap tranphucable.com.vn: {len(tp_urls)} URLs")

    tp_families = [
        ("tranphu-day-don-mem-vcm", ["day-don-mem", "cu-pvc", "vcm", "day-dien-dan-dung"]),
        ("tranphu-day-doi-mem-vcmd", ["day-doi-mem", "ovcmd", "vcmd", "day-sup"]),
        ("tranphu-cap-dong-boc-cv", ["cap-dien-ha-the", "cvv", "cxv", "cap-dong"]),
        ("tranphu-day-don-cung-vc", ["day-don-cung", "vc-"]),
    ]

    found_imgs = {}
    for key, pats in tp_families:
        out_path = SKU_DIR / f"{key}.jpg"
        rel_path = f"assets/images/products-sku/{key}.jpg"
        if out_path.exists() and out_path.stat().st_size > 4000:
            found_imgs[key] = rel_path
            continue
        matched_pages = [u for u in tp_urls if any(pt in u.lower() for pt in pats) and "/tin-tuc" not in u.lower()][:4]
        for pu in matched_pages:
            try:
                html = fetch_text(pu, timeout=10)
                og = re.search(r'<meta[^>]+property=["\']og:image["\'][^>]+content=["\'](https?://[^"\']+)["\']', html, re.I)
                cands = []
                if og:
                    cands.append(og.group(1))
                for m in re.findall(r'https?://[^\s"\'<>]+\.(?:jpg|jpeg|png|webp)', html, re.I):
                    if any(k in m.lower() for k in ["upload", "product", "san-pham", "media", "storage"]) and not any(b in m.lower() for b in ["logo", "icon", "banner", "slide"]):
                        cands.append(m)
                for c in cands[:4]:
                    try:
                        ok, info = download_hq_square(c, out_path)
                        if ok:
                            found_imgs[key] = rel_path
                            print(f"  ✓ {key}.jpg — {info} | {c[:70]}")
                            break
                    except Exception:
                        continue
                if key in found_imgs:
                    break
            except Exception:
                continue

    mapped = 0
    for p in tp:
        n = (p.get("name") or "").lower()
        chosen = None
        if any(k in n for k in ["đôi", "súp", "2x", "vcmd"]):
            chosen = found_imgs.get("tranphu-day-doi-mem-vcmd")
        elif any(k in n for k in ["cáp", "cvv", "cxv", "3x", "4x"]):
            chosen = found_imgs.get("tranphu-cap-dong-boc-cv")
        elif "cứng" in n:
            chosen = found_imgs.get("tranphu-day-don-cung-vc")
        if not chosen:
            chosen = found_imgs.get("tranphu-day-don-mem-vcm") or next(iter(found_imgs.values()), None)
        if chosen:
            manifest[p["id"]] = {"image": chosen, "model": "TRANPHU", "brand": "Trần Phú"}
            mapped += 1
    print(f"[DONE TRẦN PHÚ] Phủ {mapped}/{len(tp)} mã từ tranphucable.com.vn ({len(found_imgs)} dòng ảnh gốc).")


def main():
    prods = load_all_products()
    manifest = {}
    if MANIFEST_PATH.exists():
        try:
            manifest = json.loads(MANIFEST_PATH.read_text(encoding="utf-8"))
        except Exception:
            manifest = {}

    # 1. Trần Phú từ tranphucable.com.vn
    fetch_tranphu_images(prods, manifest)

    # 2. LS, Sino, Nanoco, Cadivi, Schneider
    target_brands = ["LS", "Sino", "Nanoco", "Cadivi", "Schneider"]
    groups = {}
    for p in prods:
        b = p.get("brand", "")
        if b not in target_brands:
            continue
        key, queries, must = extract_model_for_brand(b, p.get("name", ""))
        if not key:
            continue
        if key not in groups:
            groups[key] = {"brand": b, "queries": queries, "must": must, "ids": [], "sample": p.get("name", "")}
        groups[key]["ids"].append(p["id"])

    print(f"[+] Đang tải {len(groups)} nhóm mã chính hãng cho {target_brands}...")

    def worker(item):
        key, meta = item
        out_path = SKU_DIR / f"{key}.jpg"
        rel_path = f"assets/images/products-sku/{key}.jpg"
        if out_path.exists() and out_path.stat().st_size > 4000:
            return key, meta, rel_path, "exists"
        b = meta["brand"]
        img_u = ""
        crop_nano = False
        if b == "Nanoco":
            img_u = search_wp_product("https://thietbidiennanoco.vn", meta["queries"], meta["must"])
            crop_nano = True
        elif b == "Sino":
            img_u = search_wp_product("https://huynhlai.vn", meta["queries"], meta["must"])
            if not img_u:
                img_u = search_wp_media("https://thietbidiensinovanlock.vn", meta["queries"])
        else:
            img_u = search_wp_product("https://huynhlai.vn", meta["queries"], meta["must"])

        if not img_u:
            return key, meta, "", "not_found"
        try:
            ok, info = download_hq_square(img_u, out_path, crop_nanoco_frame=crop_nano)
            if ok:
                return key, meta, rel_path, f"ok:{info}"
            return key, meta, "", f"dl_err:{info}"
        except Exception as e:
            return key, meta, "", f"err:{str(e)[:40]}"

    ok_g = 0
    with concurrent.futures.ThreadPoolExecutor(max_workers=6) as ex:
        for key, meta, rel_path, status in ex.map(worker, list(groups.items())):
            if rel_path:
                ok_g += 1
                for pid in meta["ids"]:
                    manifest[pid] = {"image": rel_path, "model": key.upper(), "brand": meta["brand"]}
                print(f"  ✓ [{meta['brand']}] {key}.jpg ({len(meta['ids'])} SKUs) — {status}")
            else:
                print(f"  ✗ [{meta['brand']}] {key} ({len(meta['ids'])} SKUs) — {status}")

    MANIFEST_PATH.write_text(json.dumps(manifest, ensure_ascii=False, indent=2), encoding="utf-8")

    # Tạo Contact Sheet kiểm duyệt bằng mắt thật cho toàn bộ ảnh mới của 6 hãng này
    prefixes = ("ls-", "sino-", "tranphu-", "nanoco-", "cadivi-", "schneider-")
    new_imgs = sorted([p for p in SKU_DIR.glob("*.jpg") if p.name.startswith(prefixes)])[:36]
    if new_imgs:
        cols, cell = 6, 220
        rows = (len(new_imgs) + cols - 1) // cols
        sheet = Image.new("RGB", (cols * cell, rows * (cell + 26)), (245, 245, 245))
        draw = ImageDraw.Draw(sheet)
        try: font = ImageFont.truetype("C:/Windows/Fonts/arial.ttf", 11)
        except Exception: font = ImageFont.load_default()
        for i, p in enumerate(new_imgs):
            r, c = divmod(i, cols)
            im = Image.open(p).convert("RGB").resize((cell - 10, cell - 10), Image.LANCZOS)
            sheet.paste(im, (c * cell + 5, r * (cell + 26) + 5))
            draw.text((c * cell + 6, r * (cell + 26) + cell - 2), p.stem[:30], fill=(20, 20, 20), font=font)
        sheet_out = Path(r"C:\Users\Admin\.gemini\antigravity\brain\d9bc30b9-112c-4bb1-84b5-124128834323\scratch\batch2_6brands_sheet.jpg")
        sheet.save(sheet_out, "JPEG", quality=90)
        print(f"BATCH2_SHEET={sheet_out} ({len(new_imgs)} images)")

    print(f"\n[DONE BATCH 2] {ok_g}/{len(groups)} nhóm tải thành công!")


if __name__ == "__main__":
    main()
