#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Quét toàn bộ 353 mã sản phẩm Rạng Đông trong js/products.js, khớp chính xác mã model
với Sitemap 3.419 URLs của chính website hãng rangdong.com.vn và tải ảnh gốc 800x800px
lưu tập trung tại a-thanh-bn/assets/images/products-sku/rangdong-<model>.jpg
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


def load_rangdong_products() -> list:
    out = subprocess.check_output(
        ["node", "-e", "global.window={}; require('./a-thanh-bn/js/products.js'); console.log(JSON.stringify(global.window.ALL_PRODUCTS_DATA.filter(p=>p.brand==='Rạng Đông')));"],
        cwd=str(ROOT.parent),
    )
    return json.loads(out.decode("utf-8"))


def fetch_text(url: str, timeout: int = 12) -> str:
    req = urllib.request.Request(url, headers=HEADERS)
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return r.read().decode("utf-8", errors="ignore")


def extract_rd_model_key(name: str) -> tuple:
    """
    Trích mã model chính xác của Rạng Đông từ tên sản phẩm.
    Trả về (family_code, power_or_size_tokens, slug_key).
    Ví dụ:
      'Đèn LED ốp trần LN12 170/15W 6500K' -> ('ln12', ['170', '15w'], 'ln12-170-15w')
      'Đèn LED Chiếu pha CP06 70W 6500K SS' -> ('cp06', ['70w'], 'cp06-70w')
      'Đèn bàn LED bảo vệ thị lực RD-RL-19 5W' -> ('rl-19', ['5w'], 'rl-19')
    """
    s = (name or "").strip()
    s_low = s.lower()

    # Các mẫu mã model Rạng Đông phổ biến nhất
    patterns = [
        r"\b(rd-[a-z]{2,4}-[a-z0-9\.]+)\b",          # RD-RL-19, RD-BGN045ST1, RD-RL-18
        r"\b(rd\.[a-z0-9]+)\b",                      # RD.RCBO, RD.02
        r"\b(vbm\s*rd\.?\d+)\b",                     # VBM RD.02
        r"\b(qhat\d+)\b",                            # QHAT01
        r"\b(csd\d+[a-z0-9]*)\b",                    # CSD02
        r"\b(ln\d+[a-z0-9]*)\b",                     # LN12, LN09, LN10
        r"\b(at\d+[a-z0-9]*)\b",                     # AT04, AT10, AT06, AT20
        r"\b(cp\d+[a-z0-9]*)\b",                     # CP06, CP04
        r"\b(hb\d+[a-z0-9]*)\b",                     # HB02, HB03
        r"\b(nt\d+[a-z0-9]*)\b",                     # NT01
        r"\b(oc\d+[a-z0-9]*)\b",                     # OC02, OC01
        r"\b(ld\d+[a-z0-9]*)\b",                     # LD03
        r"\b(tr\d+[a-z0-9]*)\b",                     # TR70N1, TR80N1, TR100N1
        r"\b(p0\d[a-z0-9]*)\b",                      # P06, P07, P08
        r"\b(m\d{2}[a-z0-9]*)\b",                    # M11, M26, M36
        r"\b(t8|t5)\b",                              # Tube T8, T5
        r"\b(a\d{2}n\d|a60n\d|a55n\d|a70n\d)\b",     # Bulb A60N1...
        r"\b(d\s*at\d+|d\s*ln\d+|d\s*cp\d+)\b",
        r"\b(ss\d+|pt\d+|cb\d+|kn\d+|bd\s*m\d+)\b",
    ]
    model = ""
    for pat in patterns:
        m = re.search(pat, s_low)
        if m:
            model = re.sub(r"\s+", "-", m.group(1).strip())
            break

    if not model:
        # Fallback: lấy cụm chữ+số đầu tiên dạng XX01
        m2 = re.search(r"\b([a-z]{1,5}\d{2,4}[a-z0-9]*)\b", s_low)
        if m2:
            model = m2.group(1)

    # Chuẩn hóa gọn mã model
    model_clean = re.sub(r"^rd-", "", model)
    model_clean = model_clean.replace(".", "-")

    # Lấy công suất / kích thước đặc trưng (VD: 15w, 70w, 12w, 600x600, 110)
    extra_tokens = []
    for tok in re.findall(r"\b(\d{2,4}x\d{2,4}|\d{1,3}w|\d{2,3}/\d{1,3}w)\b", s_low):
        clean_t = tok.replace("/", "-")
        if clean_t not in extra_tokens:
            extra_tokens.append(clean_t)

    if not model_clean:
        # Không có mã -> dùng 3 từ khóa chính
        words = re.findall(r"[a-z0-9]{2,}", s_low.replace("đ", "d"))
        model_clean = "-".join(words[:3]) if words else "rangdong"

    # Tạo key gọn đại diện cho dòng sản phẩm (model + công suất đầu tiên nếu có)
    if extra_tokens and len(model_clean) <= 6:
        slug_key = f"{model_clean}-{extra_tokens[0]}"
    else:
        slug_key = model_clean

    slug_key = re.sub(r"[^a-z0-9\-]+", "-", slug_key).strip("-")[:45]
    return model_clean, extra_tokens, slug_key


def find_best_rd_url(sitemap_urls: list, model: str, extra_tokens: list, sample_name: str) -> list:
    """Chấm điểm tất cả URL trong sitemap rangdong.com.vn để tìm đúng trang sản phẩm."""
    m_flat = model.replace("-", "")
    scored = []
    for u in sitemap_urls:
        low = u.lower()
        if any(b in low for b in ["/category/", "/tin-tuc/", "/blog/", "sitemap", "/gioi-thieu", "/tuyen-dung"]):
            continue
        u_flat = low.replace("-", "").replace("_", "")
        score = 0
        if f"-{model}-" in low or f"/{model}-" in low or low.endswith(f"-{model}.html"):
            score += 50
        elif model in low:
            score += 35
        elif len(m_flat) >= 4 and m_flat in u_flat:
            score += 25
        else:
            continue

        for tok in extra_tokens:
            if tok in low or tok.replace("-", "") in u_flat:
                score += 20
            # Khớp riêng phần watt (VD: 15w trong 170-15w)
            w_m = re.search(r"(\d+w)", tok)
            if w_m and w_m.group(1) in low:
                score += 10

        # Thưởng nếu khớp từ khóa loại sản phẩm
        sn = sample_name.lower()
        if "ốp trần" in sn and "op-tran" in low: score += 15
        if "pha" in sn and "pha" in low: score += 15
        if "đường" in sn and "duong" in low: score += 15
        if "bàn" in sn and "ban" in low: score += 15
        if "highbay" in sn.replace(" ", "") and ("highbay" in low or "nha-xuong" in low): score += 15
        if "panel" in sn and "panel" in low: score += 15
        if "ổ cắm" in sn and "o-cam" in low: score += 15
        if "muỗi" in sn and ("muoi" in low or "vbm" in low): score += 15
        if "bình giữ nhiệt" in sn and ("giu-nhiet" in low or "bgn" in low or "phich" in low): score += 15
        if "tube" in sn and ("tube" in low or "tuyp" in low): score += 15
        if "dây" in sn and "day" in low: score += 15
        if "quạt" in sn and "quat" in low: score += 15
        if "aptomat" in sn and ("aptomat" in low or "rcbo" in low or "mcb" in low): score += 15

        scored.append((score, u))

    scored.sort(key=lambda x: x[0], reverse=True)
    return [u for _, u in scored[:4]]


def extract_product_image_from_rd_page(page_url: str, model: str) -> str:
    """Chỉ lấy ảnh gốc sản phẩm chính trên trang rangdong.com.vn, tuyệt đối không lấy ảnh sidebar downlight!"""
    html = fetch_text(page_url, timeout=12)
    m_flat = model.replace("-", "")
    is_downlight_model = model.startswith(("at", "d-at"))

    # 1. Ưu tiên og:image nếu nằm trong /uploads/products/ và khớp loại
    og = re.search(r'<meta[^>]+property=["\']og:image["\'][^>]+content=["\'](https?://[^"\']+)["\']', html, re.I)
    if og:
        u = og.group(1)
        ul = u.lower()
        if "/uploads/products/" in ul and (is_downlight_model or "downlight" not in ul):
            return u

    # 2. Tìm tất cả ảnh /uploads/products/ trong trang, ưu tiên ảnh có chứa mã model trong đường dẫn!
    all_imgs = re.findall(r'(?:https?://rangdong\.com\.vn)?(/uploads/products/[^\s"\'<>]+\.(?:jpg|jpeg|png|webp))', html, re.I)
    strict_hits = []
    loose_hits = []
    for rel in all_imgs:
        low = rel.lower()
        if any(b in low for b in ["banner", "logo", "icon", "tem-", "chung-nhan"]):
            continue
        if not is_downlight_model and ("downlight" in low or "/at04/" in low or "/at10/" in low or "/at06" in low):
            continue
        full = "https://rangdong.com.vn" + rel
        if model in low or (len(m_flat) >= 4 and m_flat in low.replace("-", "")):
            if full not in strict_hits:
                strict_hits.append(full)
        else:
            if full not in loose_hits:
                loose_hits.append(full)

    if strict_hits:
        return strict_hits[0]
    if loose_hits:
        return loose_hits[0]
    return ""


def download_hq_square(url: str, dest: Path) -> tuple:
    parts = urllib.parse.urlsplit(url)
    safe_u = urllib.parse.urlunsplit((parts.scheme, parts.netloc, urllib.parse.quote(parts.path, safe="/:@!$&'()*+,;=-._~"), parts.query, parts.fragment))
    req = urllib.request.Request(safe_u, headers={**HEADERS, "Referer": "https://rangdong.com.vn/"})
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

    im.thumbnail((740, 740), Image.LANCZOS)
    canvas = Image.new("RGB", (800, 800), (255, 255, 255))
    canvas.paste(im, ((800 - im.width) // 2, (800 - im.height) // 2))
    canvas.save(dest, "JPEG", quality=92, optimize=True)
    return True, f"{w}x{h}->800x800 ({dest.stat().st_size // 1024}KB)"


def main():
    prods = load_rangdong_products()
    print(f"[+] Tổng sản phẩm Rạng Đông trong website: {len(prods)} mã.")

    sm_xml = fetch_text("https://rangdong.com.vn/sitemap.xml", timeout=15)
    sitemap_urls = re.findall(r"<loc>(https?://[^<]+)</loc>", sm_xml)
    print(f"[+] Đã nạp {len(sitemap_urls)} URLs chính hãng từ rangdong.com.vn/sitemap.xml.")

    # Gom theo (model + công suất) để tải từng mẫu chính xác
    groups = {}
    for p in prods:
        model, extras, slug_key = extract_rd_model_key(p.get("name", ""))
        if slug_key not in groups:
            groups[slug_key] = {"model": model, "extras": extras, "ids": [], "sample": p.get("name", "")}
        groups[slug_key]["ids"].append(p["id"])

    print(f"[+] Phân tách thành {len(groups)} dòng/mã model Rạng Đông riêng biệt cần lấy ảnh gốc.")

    manifest = {}
    if MANIFEST_PATH.exists():
        try:
            manifest = json.loads(MANIFEST_PATH.read_text(encoding="utf-8"))
        except Exception:
            manifest = {}

    def worker(item):
        slug_key, meta = item
        fname = f"rangdong-{slug_key}.jpg"
        out_path = SKU_DIR / fname
        rel_path = f"assets/images/products-sku/{fname}"
        if out_path.exists() and out_path.stat().st_size > 4000:
            return slug_key, meta, rel_path, "exists", ""
        urls = find_best_rd_url(sitemap_urls, meta["model"], meta["extras"], meta["sample"])
        for u in urls:
            try:
                img_u = extract_product_image_from_rd_page(u, meta["model"])
                if img_u:
                    ok, info = download_hq_square(img_u, out_path)
                    if ok:
                        return slug_key, meta, rel_path, "ok", f"{info} | {img_u}"
            except Exception:
                continue
        return slug_key, meta, "", "not_found", meta["sample"]

    ok_groups = 0
    ok_skus = 0
    missed = []
    done = 0
    with concurrent.futures.ThreadPoolExecutor(max_workers=6) as ex:
        for slug_key, meta, rel_path, status, note in ex.map(worker, list(groups.items())):
            done += 1
            if rel_path:
                ok_groups += 1
                ok_skus += len(meta["ids"])
                for pid in meta["ids"]:
                    manifest[pid] = {"image": rel_path, "model": slug_key.upper(), "brand": "Rạng Đông"}
            else:
                missed.append((slug_key, len(meta["ids"]), meta["sample"]))
            if done % 25 == 0 or done == len(groups):
                print(f"  Tiến độ: {done}/{len(groups)} nhóm | Đã lấy chuẩn: {ok_groups} nhóm ({ok_skus}/{len(prods)} mã)")

    MANIFEST_PATH.write_text(json.dumps(manifest, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"\n[DONE RẠNG ĐÔNG] Đã tải chuẩn {ok_groups}/{len(groups)} nhóm ảnh gốc ({ok_skus}/{len(prods)} SKUs)!")
    if missed:
        missed.sort(key=lambda x: x[1], reverse=True)
        print("Top nhóm chưa khớp sitemap trực tiếp:")
        for sk, cnt, smp in missed[:15]:
            print(f"  [{cnt}] {sk} -> {smp}")

    # Tạo Contact Sheet 30 ảnh đầu tiên để kiểm duyệt bằng mắt thật
    rd_imgs = sorted(SKU_DIR.glob("rangdong-*.jpg"))[:30]
    if rd_imgs:
        cols, cell = 6, 220
        rows = (len(rd_imgs) + cols - 1) // cols
        sheet = Image.new("RGB", (cols * cell, rows * (cell + 26)), (245, 245, 245))
        draw = ImageDraw.Draw(sheet)
        try: font = ImageFont.truetype("C:/Windows/Fonts/arial.ttf", 11)
        except Exception: font = ImageFont.load_default()
        for i, p in enumerate(rd_imgs):
            r, c = divmod(i, cols)
            im = Image.open(p).convert("RGB").resize((cell - 10, cell - 10), Image.LANCZOS)
            sheet.paste(im, (c * cell + 5, r * (cell + 26) + 5))
            draw.text((c * cell + 6, r * (cell + 26) + cell - 2), p.stem[:30], fill=(20, 20, 20), font=font)
        sheet_out = Path(r"C:\Users\Admin\.gemini\antigravity\brain\d9bc30b9-112c-4bb1-84b5-124128834323\scratch\rangdong_sku_sheet.jpg")
        sheet.save(sheet_out, "JPEG", quality=90)
        print(f"RD_SHEET_SAVED={sheet_out} ({len(rd_imgs)} images)")


if __name__ == "__main__":
    main()
