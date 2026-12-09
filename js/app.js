/**
 * ============================================================================
 * HỆ THỐNG WEBSITE & BÁO GIÁ VẬT TƯ ĐIỆN - THIẾT BỊ ĐIỆN CAO CẤP DUY PHONG
 * Mã Khách Hàng: A Thành BN
 * Địa chỉ: 549 Ngô Gia Tự, Ninh Xá, TP. Bắc Ninh | Hotline/Zalo: 0968.599.951
 * ============================================================================
 */

const STORAGE_KEYS = {
    PRODUCTS: 'duyphong_athanhbn_products_v20261210_brenna24',
    CART_BOQ: 'duyphong_athanhbn_boq_v1',
    QUOTES:   'duyphong_athanhbn_quotes_v1'
};

// Hàm tạo ảnh minh họa SVG sắc nét chuẩn Luxury Black & Gold cho sản phẩm (Đảm bảo 100% không bao giờ lỗi ảnh kể cả khi offline)
function createProductSvgDataUri(title, brand, code, accentColor = '#E09F3E', iconText = '⚡') {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="480" height="320" viewBox="0 0 480 320">
        <defs>
            <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#0B0F17"/>
                <stop offset="55%" stop-color="#161F30"/>
                <stop offset="100%" stop-color="#0F172A"/>
            </linearGradient>
            <linearGradient id="gold" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stop-color="${accentColor}"/>
                <stop offset="100%" stop-color="#FCD34D"/>
            </linearGradient>
        </defs>
        <rect width="480" height="320" fill="url(#bg)"/>
        <circle cx="400" cy="60" r="110" fill="${accentColor}" opacity="0.08"/>
        <circle cx="70" cy="260" r="90" fill="#06B6D4" opacity="0.07"/>
        <rect x="20" y="20" width="440" height="280" rx="14" fill="none" stroke="${accentColor}" stroke-opacity="0.35" stroke-width="1.5"/>
        <text x="45" y="65" fill="#FCD34D" font-family="Arial, sans-serif" font-size="15" font-weight="bold" letter-spacing="1">${brand.toUpperCase()} • DUY PHONG ELECTRICS</text>
        <text x="405" y="135" font-family="Segoe UI Emoji, Arial" font-size="68" text-anchor="middle">${iconText}</text>
        <text x="45" y="175" fill="#FFFFFF" font-family="Arial, sans-serif" font-size="22" font-weight="bold">${title}</text>
        <rect x="45" y="205" width="170" height="32" rx="6" fill="rgba(212,175,55,0.16)" stroke="${accentColor}" stroke-width="1"/>
        <text x="130" y="226" fill="#FCD34D" font-family="monospace" font-size="14" font-weight="bold" text-anchor="middle">CHÍNH HÃNG</text>
        <text x="45" y="272" fill="#94A3B8" font-family="Arial, sans-serif" font-size="13">549 Ngô Gia Tự, Ninh Xá, Bắc Ninh • 0968.599.951</text>
    </svg>`;
    return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
}

// Danh mục sản phẩm khởi tạo sát thực tế cửa hàng Duy Phong (549 Ngô Gia Tự, Bắc Ninh) & Top 3 Website ngành điện
const INITIAL_PRODUCTS = [
    {
        "id": "tp-01",
        "sku": "TP-DON-1X",
        "name": "Dây Điện Đơn Tròn Trần Phú 1 Lõi (450/750V)",
        "category": "day-cap",
        "brand": "Trần Phú",
        "price": 11000,
        "unit": "Mét",
        "discount": 12,
        "variants": [
            "1x0.75 mm² (5,900 đ/m)",
            "1x1.0 mm² (7,500 đ/m)",
            "1x1.5 mm² (11,000 đ/m)",
            "1x2.5 mm² (17,900 đ/m)",
            "1x4.0 mm² (27,700 đ/m)",
            "1x6.0 mm² (40,800 đ/m)",
            "1x10.0 mm² tròn (72,500 đ/m)"
        ],
        "desc": "Dây đơn tròn 1 ruột đồng tinh khiết 99.99% Trần Phú, vỏ PVC chống cháy. Đầy đủ màu Đỏ, Vàng, Xanh dương, Đen.",
        "image": "assets/images/products/day-don-tran-phu.jpg"
    },
    {
        "id": "tp-02",
        "sku": "TP-PE-TIEPDIA",
        "name": "Dây Điện Tiếp Địa Vàng/Xanh Trần Phú (Dây PE Thoát Sét)",
        "category": "day-cap",
        "brand": "Trần Phú",
        "price": 11000,
        "unit": "Mét",
        "discount": 12,
        "variants": [
            "1x1.5 mm² Tiếp địa (11,000 đ/m)",
            "1x2.5 mm² Tiếp địa (17,900 đ/m)",
            "1x4.0 mm² Tiếp địa (27,700 đ/m)",
            "1x6.0 mm² Tiếp địa (40,800 đ/m)"
        ],
        "desc": "Dây tiếp địa Trần Phú sọc vàng/xanh tiêu chuẩn kỹ thuật an toàn điện lực, triệt tiêu dòng rò và chống sét lan truyền.",
        "image": "assets/images/products/day-tiep-dia-tran-phu.jpg"
    },
    {
        "id": "tp-03",
        "sku": "TP-DOI-2X",
        "name": "Dây Điện Đôi Tròn & Dây Súp Trần Phú (2 Ruột Đồng)",
        "category": "day-cap",
        "brand": "Trần Phú",
        "price": 23600,
        "unit": "Mét",
        "discount": 12,
        "variants": [
            "Dây đôi tròn 2x0.75 mm² (13,500 đ/m)",
            "Dây đôi tròn 2x1.0 mm² (17,100 đ/m)",
            "Dây đôi tròn 2x1.5 mm² (23,600 đ/m)",
            "Dây đôi tròn 2x2.5 mm² (38,600 đ/m)",
            "Dây đôi tròn 2x4.0 mm² (58,200 đ/m)",
            "Dây đôi tròn 2x6.0 mm² (86,000 đ/m)",
            "Dây tròn 3x0.75 mm² (19,800 đ/m)",
            "Dây súp dẹt 2x0.75 mm² (11,700 đ/m)"
        ],
        "desc": "Dây điện đôi 2 ruột đồng Trần Phú bọc PVC cách điện kép, thích hợp chạy dây bóng điện, quạt, ổ cắm gia đình.",
        "image": "assets/images/products/day-doi-tran-phu.jpg"
    },
    {
        "id": "tp-04",
        "sku": "TP-CAP-MEM",
        "name": "Cáp Điện Mềm Nhiều Lõi Trần Phú (2 Ruột, 3 Ruột, 4 Ruột)",
        "category": "day-cap",
        "brand": "Trần Phú",
        "price": 25800,
        "unit": "Mét",
        "discount": 12,
        "variants": [
            "Cáp mềm 2x0.75 mm² (15,200 đ/m)",
            "Cáp mềm 2x1.0 mm² (18,500 đ/m)",
            "Cáp mềm 2x1.5 mm² (25,800 đ/m)",
            "Cáp mềm 2x2.5 mm² (41,600 đ/m)",
            "Cáp mềm 2x4.0 mm² (63,200 đ/m)",
            "Cáp mềm 2x6.0 mm² (93,700 đ/m)",
            "Cáp mềm 3x1.5 mm² (36,700 đ/m)",
            "Cáp mềm 3x2.5 mm² (59,800 đ/m)",
            "Cáp mềm 3x4.0 mm² (90,300 đ/m)",
            "Cáp mềm 3x6.0 mm² (135,000 đ/m)",
            "Cáp mềm 4x1.5 mm² (48,200 đ/m)",
            "Cáp mềm 4x2.5 mm² (77,700 đ/m)",
            "Cáp mềm 4x4.0 mm² (118,400 đ/m)",
            "Cáp mềm 4x6.0 mm² (175,400 đ/m)"
        ],
        "desc": "Cáp điện tròn nhiều ruột đồng mềm bện xoắn Trần Phú, mềm dẻo chịu lực cơ học, chuyên dùng cấp nguồn điều hòa, động cơ.",
        "image": "assets/images/products/cap-mem-tran-phu.jpg"
    },
    {
        "id": "tp-05",
        "sku": "TP-NET-LAN",
        "name": "Dây Cáp Mạng Internet U/UTP Trần Phú (Cat5e & Cat6)",
        "category": "day-cap",
        "brand": "Trần Phú",
        "price": 15500,
        "unit": "Mét",
        "discount": 10,
        "variants": [
            "Dây mạng Cat5e U/UTP (12,000 đ/m)",
            "Dây mạng Cat6 U/UTP (15,500 đ/m)"
        ],
        "desc": "Cáp mạng xoắn đôi 4 đôi 8 lõi đồng nguyên chất Trần Phú, băng thông truyền dữ liệu Gigabit tốc độ cao, không suy hao.",
        "image": "assets/images/products/day-mang-tran-phu.jpg"
    },
    {
        "id": "tp-06",
        "sku": "TP-OCAM-DAY",
        "name": "Ổ Cắm Kéo Dài Đa Năng Chống Giật Trần Phú (Có USB & Type-C)",
        "category": "cong-tac-o-cam",
        "brand": "Trần Phú",
        "price": 205000,
        "unit": "Chiếc",
        "discount": 12,
        "variants": [
            "A40-4D (Dây 1.8m, 4 ổ cắm) - 205,000 đ",
            "A40-4D (Dây 3.0m, 4 ổ cắm) - 255,000 đ",
            "A33-3D3U (Dây 1.8m, 3 ổ + 3 USB) - 365,000 đ",
            "A33-3D3U (Dây 3.0m, 3 ổ + 3 USB) - 415,000 đ",
            "A63-3D3T3U (Dây 1.8m, 6 ổ + 3 Type-C/USB) - 465,000 đ",
            "A63-3D3T3U (Dây 3.0m, 6 ổ + 3 Type-C/USB) - 515,000 đ",
            "A23-1D1T3U (Dây 1.5m, ổ cắm để bàn) - 315,000 đ"
        ],
        "desc": "Ổ cắm kéo dài thế hệ mới Trần Phú, rơ-le chống quá tải tự ngắt, cổng sạc nhanh USB/Type-C, vỏ nhựa chống cháy chịu nhiệt 750°C.",
        "image": "assets/images/products/o-cam-day-tran-phu.webp"
    },
    {
        "id": "cds-01",
        "sku": "CDS-DON-1X",
        "name": "Dây Điện Đơn 1 Lõi Cadisun VCm / VSF (Đỏ, Đen, Vàng, Xanh)",
        "category": "day-cap",
        "brand": "Cadisun",
        "price": 9079,
        "unit": "Mét",
        "discount": 12,
        "variants": [
            "1x0.5 mm² (3,521 đ/m)",
            "1x0.75 mm² (5,107 đ/m)",
            "1x1.0 mm² (6,355 đ/m)",
            "1x1.5 mm² (9,079 đ/m)",
            "1x2.5 mm² (14,868 đ/m)",
            "1x4.0 mm² (23,746 đ/m)",
            "1x6.0 mm² (36,342 đ/m)",
            "1x10.0 mm² (64,161 đ/m)",
            "1x1.5 mm² VCSH Chống sét (9,475 đ/m)",
            "1x2.5 mm² VCSH Chống sét (15,116 đ/m)",
            "1x4.0 mm² VCSH Chống sét (24,669 đ/m)",
            "1x6.0 mm² VCSH Chống sét (37,074 đ/m)"
        ],
        "desc": "Dây điện đơn 1 ruột đồng mềm Cadisun chính hãng bọc nhựa PVC cách điện cao cấp, đủ kích cỡ và màu sắc thi công nhà ở gia đình.",
        "image": "assets/images/products/day-don-cadisun.jpg"
    },
    {
        "id": "cds-02",
        "sku": "CDS-DOI-2X",
        "name": "Dây Điện Đôi Dẹt VCmd & Dây Tròn 2 Lõi Cadisun",
        "category": "day-cap",
        "brand": "Cadisun",
        "price": 19480,
        "unit": "Mét",
        "discount": 12,
        "variants": [
            "Dây đôi 2x0.5 mm² (7,884 đ/m)",
            "Dây đôi 2x0.75 mm² (11,256 đ/m)",
            "Dây đôi 2x1.0 mm² (13,978 đ/m)",
            "Dây đôi 2x1.5 mm² (19,480 đ/m)",
            "Dây đôi 2x2.5 mm² (31,746 đ/m)",
            "Dây đôi 2x4.0 mm² (50,481 đ/m)",
            "Dây đôi 2x6.0 mm² (76,339 đ/m)"
        ],
        "desc": "Dây điện đôi 2 ruột đồng Cadisun vỏ bọc dẻo dai, dễ bóc tách đấu nối cho các thiết bị đèn chiếu sáng, quạt trần, ổ cắm.",
        "image": "assets/images/products/day-doi-cadisun.jpg"
    },
    {
        "id": "cds-03",
        "sku": "CDS-VCTF-MEM",
        "name": "Cáp Điện Mềm Tròn VCTF Cadisun (2 Ruột, 3 Ruột, 4 Ruột)",
        "category": "day-cap",
        "brand": "Cadisun",
        "price": 20941,
        "unit": "Mét",
        "discount": 12,
        "variants": [
            "Cáp mềm 2x0.75 mm² VCTF (12,247 đ/m)",
            "Cáp mềm 2x1.0 mm² VCTF (15,053 đ/m)",
            "Cáp mềm 2x1.5 mm² VCTF (20,941 đ/m)",
            "Cáp mềm 2x2.5 mm² VCTF (33,902 đ/m)",
            "Cáp mềm 2x4.0 mm² VCTF (53,466 đ/m)",
            "Cáp mềm 2x6.0 mm² VCTF (80,257 đ/m)",
            "Cáp mềm 3x1.5 mm² VCTF (30,098 đ/m)",
            "Cáp mềm 3x2.5 mm² VCTF (49,334 đ/m)",
            "Cáp mềm 3x4.0 mm² VCTF (77,136 đ/m)",
            "Cáp mềm 3x6.0 mm² VCTF (117,212 đ/m)",
            "Cáp mềm 4x1.5 mm² VCTF (39,586 đ/m)",
            "Cáp mềm 4x2.5 mm² VCTF (64,561 đ/m)",
            "Cáp mềm 4x4.0 mm² VCTF (101,619 đ/m)",
            "Cáp mềm 4x6.0 mm² VCTF (154,312 đ/m)"
        ],
        "desc": "Cáp tròn mềm VCTF Cadisun chịu uốn gập di động cao, dùng đấu nối máy móc cơ khí, thiết bị xưởng sản xuất, quạt hút.",
        "image": "assets/images/products/cap-mem-cadisun.jpg"
    },
    {
        "id": "cds-04",
        "sku": "CDS-CV-CXV-1X",
        "name": "Cáp Đồng Hạ Thế CV & CXV 1 Lõi Cadisun (0.6/1kV)",
        "category": "day-cap",
        "brand": "Cadisun",
        "price": 27962,
        "unit": "Mét",
        "discount": 12,
        "variants": [
            "Cáp CV 1x1.5 mm² (9,700 đ/m)",
            "Cáp CV 1x2.5 mm² (15,750 đ/m)",
            "Cáp CV 1x4.0 mm² (25,741 đ/m)",
            "Cáp CV 1x6.0 mm² (37,523 đ/m)",
            "Cáp CV 1x10.0 mm² (60,903 đ/m)",
            "Cáp CV 1x16.0 mm² (95,024 đ/m)",
            "Cáp CV 1x25.0 mm² (147,470 đ/m)",
            "Cáp CV 1x35.0 mm² (203,684 đ/m)",
            "Cáp CV 1x50.0 mm² (278,381 đ/m)",
            "Cáp CXV 1x16 mm² (97,363 đ/m)",
            "Cáp CXV 1x25 mm² (150,138 đ/m)",
            "Cáp CXV 1x35 mm² (206,790 đ/m)",
            "Cáp CXV 1x50 mm² (281,650 đ/m)",
            "Cáp CXV 1x70 mm² (401,644 đ/m)",
            "Cáp CXV 1x95 mm² (556,260 đ/m)",
            "Cáp CXV 1x120 mm² (699,309 đ/m)",
            "Cáp CXV 1x150 mm² (868,376 đ/m)",
            "Cáp CXV 1x185 mm² (1,080,746 đ/m)",
            "Cáp CXV 1x240 mm² (1,422,257 đ/m)"
        ],
        "desc": "Cáp lực hạ thế 1 ruột đồng Cadisun cách điện XLPE/PVC 0.6/1kV, tải dòng lớn kéo trục chính từ trạm biến áp vào tủ điện tổng.",
        "image": "assets/images/products/cap-cv-cadisun.jpg"
    },
    {
        "id": "cds-05",
        "sku": "CDS-CAP-3P4W",
        "name": "Cáp Điện Lực Treo 3 Pha 4 Lõi (3 Pha + 1 Trung Tính) Cadisun",
        "category": "day-cap",
        "brand": "Cadisun",
        "price": 148064,
        "unit": "Mét",
        "discount": 12,
        "variants": [
            "3x2.5 + 1x1.5 mm² (66,682 đ/m)",
            "3x4 + 1x2.5 mm² (103,818 đ/m)",
            "3x6 + 1x4 mm² (148,064 đ/m)",
            "3x10 + 1x6 mm² (231,457 đ/m)",
            "3x16 + 1x10 mm² (359,346 đ/m)",
            "3x25 + 1x16 mm² (559,817 đ/m)",
            "3x35 + 1x16 mm² (731,719 đ/m)",
            "3x50 + 1x25 mm² (1,016,662 đ/m)",
            "3x70 + 1x35 mm² (1,441,521 đ/m)",
            "3x95 + 1x50 mm² (1,971,399 đ/m)",
            "3x120 + 1x70 mm² (2,528,361 đ/m)",
            "3x150 + 1x70 mm² (3,039,268 đ/m)",
            "3x185 + 1x150 mm² (4,151,805 đ/m)",
            "3x240 + 1x150 mm² (5,188,933 đ/m)"
        ],
        "desc": "Cáp đồng treo hạ thế 3 pha 4 lõi Cadisun cấp nguồn tủ phân phối MSB/DB cho nhà xưởng, trạm máy công nghiệp Bắc Ninh.",
        "image": "assets/images/products/cap-3pha-4loi-cadisun.jpg"
    },
    {
        "id": "cds-06",
        "sku": "CDS-CAP-2X-4X",
        "name": "Cáp Đồng Treo 2 Lõi & 4 Lõi Bằng Nhau Cadisun",
        "category": "day-cap",
        "brand": "Cadisun",
        "price": 112870,
        "unit": "Mét",
        "discount": 12,
        "variants": [
            "Cáp 2x1.5 mm² (24,363 đ/m)",
            "Cáp 2x2.5 mm² (37,228 đ/m)",
            "Cáp 2x4.0 mm² (57,319 đ/m)",
            "Cáp 2x6.0 mm² (84,231 đ/m)",
            "Cáp 2x10 mm² (132,356 đ/m)",
            "Cáp 2x16 mm² (202,534 đ/m)",
            "Cáp 4x1.5 mm² (47,739 đ/m)",
            "Cáp 4x2.5 mm² (73,091 đ/m)",
            "Cáp 4x4.0 mm² (112,870 đ/m)",
            "Cáp 4x6.0 mm² (161,735 đ/m)",
            "Cáp 4x10 mm² (255,100 đ/m)",
            "Cáp 4x16 mm² (394,728 đ/m)",
            "Cáp 4x25 mm² (614,666 đ/m)",
            "Cáp 4x35 mm² (844,730 đ/m)",
            "Cáp 4x50 mm² (1,150,811 đ/m)"
        ],
        "desc": "Cáp đồng hạ thế treo Cadisun 2 ruột & 4 ruột bằng nhau cách điện XLPE/PVC bền chắc, vận hành an toàn tuyệt đối.",
        "image": "assets/images/products/cap-3pha-4loi-cadisun.jpg"
    },
    {
        "id": "cds-07",
        "sku": "CDS-CAP-NGAM-DSTA",
        "name": "Cáp Ngầm Chôn Đất Bọc Giáp Băng Thép DSTA Cadisun",
        "category": "day-cap",
        "brand": "Cadisun",
        "price": 174353,
        "unit": "Mét",
        "discount": 12,
        "variants": [
            "Cáp ngầm 2x2.5 mm² DSTA (48,808 đ/m)",
            "Cáp ngầm 2x4.0 mm² DSTA (69,786 đ/m)",
            "Cáp ngầm 2x6.0 mm² DSTA (95,322 đ/m)",
            "Cáp ngầm 2x10 mm² DSTA (144,819 đ/m)",
            "Cáp ngầm 2x16 mm² DSTA (217,514 đ/m)",
            "Cáp ngầm 2x25 mm² DSTA (328,795 đ/m)",
            "Cáp ngầm 4x2.5 mm² DSTA (84,913 đ/m)",
            "Cáp ngầm 4x4.0 mm² DSTA (124,428 đ/m)",
            "Cáp ngầm 4x6.0 mm² DSTA (174,353 đ/m)",
            "Cáp ngầm 4x10 mm² DSTA (268,895 đ/m)",
            "Cáp ngầm 4x16 mm² DSTA (409,919 đ/m)",
            "Cáp ngầm 4x25 mm² DSTA (632,447 đ/m)",
            "Cáp ngầm 4x35 mm² DSTA (865,292 đ/m)",
            "Cáp ngầm 4x50 mm² DSTA (1,175,649 đ/m)",
            "Cáp ngầm 3x16+1x10 mm² DSTA (378,155 đ/m)",
            "Cáp ngầm 3x25+1x16 mm² DSTA (576,439 đ/m)",
            "Cáp ngầm 3x35+1x16 mm² DSTA (750,279 đ/m)",
            "Cáp ngầm 3x50+1x25 mm² DSTA (1,038,253 đ/m)",
            "Cáp ngầm 3x70+1x35 mm² DSTA (1,485,242 đ/m)",
            "Cáp ngầm 3x95+1x50 mm² DSTA (2,019,834 đ/m)"
        ],
        "desc": "Cáp ngầm bọc 2 lớp giáp băng thép mạ kẽm DSTA Cadisun, chôn trực tiếp dưới đất, chống chuột gặm nhấm và ẩm ngập.",
        "image": "assets/images/products/cap-ngam-cadisun.jpg"
    },
    {
        "id": "cdg-01",
        "sku": "CDG-CV-CXV-1X",
        "name": "Cáp Đồng Hạ Thế CV & CXV 1 Lõi Cadi-Gold (0.6/1kV)",
        "category": "day-cap",
        "brand": "Cadi-Gold",
        "price": 20100,
        "unit": "Mét",
        "discount": 13.2,
        "variants": [
            "Cáp CV 1x2.5 mm² (12,100 đ/m)",
            "Cáp CV 1x4.0 mm² (20,100 đ/m)",
            "Cáp CV 1x6.0 mm² (29,300 đ/m)",
            "Cáp CV 1x10.0 mm² (47,700 đ/m)",
            "Cáp CV 1x16.0 mm² (74,500 đ/m)",
            "Cáp CV 1x25.0 mm² (115,600 đ/m)",
            "Cáp CV 1x35.0 mm² (159,900 đ/m)",
            "Cáp CV 1x50.0 mm² (218,500 đ/m)",
            "Cáp CXV 1x16 mm² (76,100 đ/m)",
            "Cáp CXV 1x25 mm² (117,500 đ/m)",
            "Cáp CXV 1x35 mm² (162,000 đ/m)",
            "Cáp CXV 1x50 mm² (220,900 đ/m)",
            "Cáp CXV 1x70 mm² (315,200 đ/m)",
            "Cáp CXV 1x95 mm² (436,800 đ/m)",
            "Cáp CXV 1x120 mm² (549,300 đ/m)",
            "Cáp CXV 1x150 mm² (682,100 đ/m)",
            "Cáp CXV 1x185 mm² (849,000 đ/m)",
            "Cáp CXV 1x240 mm² (1,117,600 đ/m)"
        ],
        "desc": "Dòng sản phẩm Cadi-Gold cao cấp của Cadisun, ruột đồng tinh chất, cách điện XLPE 90°C tiêu chuẩn châu Âu.",
        "image": "assets/images/products/day-don-cadisun.jpg"
    },
    {
        "id": "cdg-02",
        "sku": "CDG-CAP-3P4W",
        "name": "Cáp Điện Lực Treo 3 Pha 4 Lõi Cadi-Gold (3 Pha + 1 Trung Tính)",
        "category": "day-cap",
        "brand": "Cadi-Gold",
        "price": 115900,
        "unit": "Mét",
        "discount": 13.2,
        "variants": [
            "3x2.5 + 1x1.5 mm² (51,300 đ/m)",
            "3x4 + 1x2.5 mm² (80,100 đ/m)",
            "3x6 + 1x4 mm² (115,900 đ/m)",
            "3x10 + 1x6 mm² (181,400 đ/m)",
            "3x16 + 1x10 mm² (282,800 đ/m)",
            "3x25 + 1x16 mm² (436,500 đ/m)",
            "3x35 + 1x16 mm² (570,900 đ/m)",
            "3x50 + 1x25 mm² (794,100 đ/m)",
            "3x70 + 1x35 mm² (1,126,700 đ/m)",
            "3x95 + 1x50 mm² (1,541,600 đ/m)",
            "3x120 + 1x70 mm² (1,977,200 đ/m)",
            "3x150 + 1x70 mm² (2,498,300 đ/m)",
            "3x185 + 1x120 mm² (3,117,900 đ/m)",
            "3x240 + 1x120 mm² (3,926,900 đ/m)"
        ],
        "desc": "Cáp treo 3 pha 4 lõi Cadi-Gold cấp điện trục đứng tòa nhà, xưởng sản xuất KCN Bắc Ninh, vận hành ổn định không phát nhiệt.",
        "image": "assets/images/products/day-doi-cadisun.jpg"
    },
    {
        "id": "cdg-03",
        "sku": "CDG-CAP-2X-4X",
        "name": "Cáp Đồng Treo 2 Lõi & 4 Lõi Cadi-Gold",
        "category": "day-cap",
        "brand": "Cadi-Gold",
        "price": 87100,
        "unit": "Mét",
        "discount": 13.2,
        "variants": [
            "Cáp 2x1.5 mm² (18,300 đ/m)",
            "Cáp 2x2.5 mm² (28,300 đ/m)",
            "Cáp 2x4.0 mm² (43,900 đ/m)",
            "Cáp 2x6.0 mm² (64,900 đ/m)",
            "Cáp 2x10 mm² (102,400 đ/m)",
            "Cáp 2x16 mm² (157,400 đ/m)",
            "Cáp 4x2.5 mm² (56,200 đ/m)",
            "Cáp 4x4.0 mm² (87,100 đ/m)",
            "Cáp 4x6.0 mm² (125,400 đ/m)",
            "Cáp 4x10 mm² (200,300 đ/m)",
            "Cáp 4x16 mm² (307,400 đ/m)",
            "Cáp 4x25 mm² (479,400 đ/m)",
            "Cáp 4x35 mm² (659,300 đ/m)",
            "Cáp 4x50 mm² (898,500 đ/m)"
        ],
        "desc": "Cáp đồng hạ thế 2 ruột & 4 ruột Cadi-Gold độ tin cậy cao, chuyên dùng trạm bơm, điều hòa trung tâm VRV, chiller.",
        "image": "assets/images/products/cap-3pha-4loi-cadisun.jpg"
    },
    {
        "id": "cdg-04",
        "sku": "CDG-CAP-NGAM-DSTA",
        "name": "Cáp Đồng Ngầm Chôn Đất Bọc Giáp Băng Thép DSTA Cadi-Gold",
        "category": "day-cap",
        "brand": "Cadi-Gold",
        "price": 135800,
        "unit": "Mét",
        "discount": 13.2,
        "variants": [
            "Cáp ngầm 2x2.5 mm² DSTA (37,300 đ/m)",
            "Cáp ngầm 2x4.0 mm² DSTA (53,700 đ/m)",
            "Cáp ngầm 2x6.0 mm² DSTA (74,100 đ/m)",
            "Cáp ngầm 2x10 mm² DSTA (112,800 đ/m)",
            "Cáp ngầm 2x16 mm² DSTA (169,700 đ/m)",
            "Cáp ngầm 4x2.5 mm² DSTA (65,900 đ/m)",
            "Cáp ngầm 4x4.0 mm² DSTA (96,800 đ/m)",
            "Cáp ngầm 4x6.0 mm² DSTA (135,800 đ/m)",
            "Cáp ngầm 4x10 mm² DSTA (212,000 đ/m)",
            "Cáp ngầm 4x16 mm² DSTA (323,500 đ/m)",
            "Cáp ngầm 4x25 mm² DSTA (494,100 đ/m)",
            "Cáp ngầm 3x16+1x10 mm² DSTA (295,500 đ/m)",
            "Cáp ngầm 3x25+1x16 mm² DSTA (450,300 đ/m)",
            "Cáp ngầm 3x35+1x16 mm² DSTA (586,300 đ/m)",
            "Cáp ngầm 3x50+1x25 mm² DSTA (811,400 đ/m)",
            "Cáp ngầm 3x70+1x35 mm² DSTA (1,161,200 đ/m)"
        ],
        "desc": "Cáp ngầm lực bọc giáp băng thép DSTA Cadi-Gold, chống ẩm ngập, côn trùng gặm nhấm, an toàn cho hệ thống điện ngầm đô thị & KCN.",
        "image": "assets/images/products/cap-ngam-cadisun.jpg"
    },
    {
        "id": "cdg-05",
        "sku": "CDG-CAP-MEM",
        "name": "Cáp Điện Mềm Nhiều Lõi Cadi-Gold (2 Ruột, 3 Ruột, 4 Ruột)",
        "category": "day-cap",
        "brand": "Cadi-Gold",
        "price": 25100,
        "unit": "Mét",
        "discount": 13.2,
        "variants": [
            "Cáp mềm 2x1.5 mm² (15,450 đ/m)",
            "Cáp mềm 2x2.5 mm² (25,100 đ/m)",
            "Cáp mềm 3x1.0 mm² (16,000 đ/m)",
            "Cáp mềm 3x1.5 mm² (22,350 đ/m)",
            "Cáp mềm 3x2.5 mm² (36,780 đ/m)",
            "Cáp mềm 3x4.0 mm² (57,750 đ/m)",
            "Cáp mềm 3x6.0 mm² (88,000 đ/m)",
            "Cáp mềm 4x1.5 mm² (29,460 đ/m)",
            "Cáp mềm 4x2.5 mm² (48,250 đ/m)",
            "Cáp mềm 4x4.0 mm² (76,200 đ/m)",
            "Cáp mềm 4x6.0 mm² (116,100 đ/m)"
        ],
        "desc": "Cáp đồng mềm nhiều ruột Cadi-Gold vỏ PVC bền dẻo, dùng đấu nối tủ động lực và thiết bị di động trong nhà xưởng.",
        "image": "assets/images/products/cap-mem-cadisun.jpg"
    }
,
{
        id: 'dp-01',
        sku: 'TP-VCm-2.5',
        name: 'Dây Điện Đơn Mềm Trần Phú Chính Hãng (Cuộn 100m)',
        category: 'day-cap',
        brand: 'Trần Phú',
        price: 685000,
        unit: 'Cuộn (100m)',
        discount: 10,
        variants: ['Tiết diện 1.5mm² (Đỏ/Xanh/Vàng)', 'Tiết diện 2.5mm² (Đỏ/Xanh/Đen)', 'Tiết diện 4.0mm² (Chạy nguồn chính)', 'Tiết diện 6.0mm² (Chạy trục tổng)'],
        desc: 'Dây đồng nguyên chất 99.99% dẫn điện tối ưu, vỏ PVC chống cháy lan chuyên dùng đi âm tường xây nhà mới.',
        image: 'assets/images/products/day-don-tran-phu.jpg'
    },
    {
        id: 'dp-02',
        sku: 'CDV-CV-4.0',
        name: 'Dây Cáp Điện Đơn Cứng Cadivi CV Chính Hãng',
        category: 'day-cap',
        brand: 'Cadivi',
        price: 1120000,
        unit: 'Cuộn (100m)',
        discount: 10,
        variants: ['CV 1.5mm² - 450/750V', 'CV 2.5mm² - 450/750V', 'CV 4.0mm² - 450/750V', 'CV 6.0mm² - 450/750V', 'CV 10.0mm² - Cáp nguồn tổng'],
        desc: 'Thương hiệu quốc gia Cadivi, chịu tải cao cho điều hòa, bình nóng lạnh, bếp từ và trục đứng nhà ống 2-5 tầng.',
        image: 'assets/images/products/cap-cv-cadivi.jpg'
    },
    {
        id: 'dp-03',
        sku: 'CDS-3P-4x16',
        name: 'Cáp Đồng Hạ Thế 3 Pha 4 Lõi Cadisun (Dùng Cho Nhà Xưởng)',
        category: 'day-cap',
        brand: 'Cadisun',
        price: 165000,
        unit: 'Mét',
        discount: 10,
        variants: ['CVV 3x6 + 1x4 mm²', 'CVV 3x10 + 1x6 mm²', 'CVV 3x16 + 1x10 mm²', 'CVV 3x25 + 1x16 mm²', 'CVV 3x35 + 1x16 mm²'],
        desc: 'Cáp lực 3 pha cấp nguồn tổng cho tủ điện MSB/DB nhà xưởng vừa và nhỏ tại các KCN Bắc Ninh. Cắt lẻ theo số mét yêu cầu.',
        image: 'assets/images/products/cap-3pha-4loi-cadisun.jpg'
    },
    {
        id: 'dp-04',
        sku: 'BRT-LUX-G1',
        name: 'Bộ Công Tắc & Ổ Cắm Cao Cấp BRENNA Viền Kim Loại',
        category: 'cong-tac-o-cam',
        brand: 'Brenna',
        price: 145000,
        unit: 'Bộ',
        discount: 10,
        variants: ['Ổ cắm đôi 3 chấu mặt Vàng Champagne', 'Công tắc 2 hạt mặt Vàng Champagne', 'Công tắc 3 hạt mặt Xám Titan', 'Công tắc 1 hạt 2 chiều (Cầu thang)', 'Hạt mạng LAN + Tivi đồng bộ'],
        desc: 'Dòng thiết bị mặt viền sang trọng trưng bày trực tiếp tại Showroom Duy Phong, tiếp điểm đồng hợp kim đàn hồi chống đánh lửa.',
        image: 'assets/images/products/cong-tac-brenna-vang.jpg'
    },
    {
        id: 'dp-05',
        sku: 'VNI-PRO-S2',
        name: 'Bộ Công Tắc & Ổ Cắm Cao Cấp VANNI Chính Hãng',
        category: 'cong-tac-o-cam',
        brand: 'Vanni',
        price: 125000,
        unit: 'Bộ',
        discount: 10,
        variants: ['Bộ ổ cắm đôi 3 chấu đa năng', 'Bộ công tắc 1 chiều (1-2-3 hạt)', 'Bộ công tắc cầu thang 2 chiều', 'Công tắc bình nóng lạnh 20A có đèn báo'],
        desc: 'Thiết kế hiện đại, mặt nhựa Polycarbonate chống ố vàng, bảo hành đổi mới dài hạn cho công trình nhà dân & biệt thự.',
        image: 'assets/images/products/cong-tac-vanni.jpg'
    },
    {
        id: 'dp-06',
        sku: 'PANA-WIDE-W',
        name: 'Bộ Công Tắc Ổ Cắm Panasonic Dòng Wide / Halumie',
        category: 'cong-tac-o-cam',
        brand: 'Panasonic',
        price: 118000,
        unit: 'Bộ',
        discount: 10,
        variants: ['Bộ ổ cắm đôi 3 chấu có màn che', 'Bộ 1 công tắc + 1 ổ cắm', 'Bộ 2 công tắc 1 chiều', 'Bộ 3 công tắc 1 chiều', 'Công tắc 2 cực 20A cho Điều hòa/Nóng lạnh'],
        desc: 'Dòng sản phẩm Panasonic bền bỉ theo năm tháng, được các thợ điện Bắc Ninh tin dùng nhiều nhất cho nhà xây mới.',
        image: 'assets/images/products/cong-tac-panasonic-wide.jpg'
    },
    {
        id: 'dp-07',
        sku: 'NNC-DL-9W',
        name: 'Đèn LED Âm Trần Downlight Nanoco / Panasonic Đổi Màu',
        category: 'chieu-sang',
        brand: 'Nanoco',
        price: 115000,
        unit: 'Cái',
        discount: 10,
        variants: ['9W Đổi 3 màu (Lỗ khoét Φ90mm)', '12W Đổi 3 màu (Lỗ khoét Φ110mm)', '9W Ánh sáng Trắng 6500K (Φ90mm)', '9W Ánh sáng Vàng ấm 3000K (Φ90mm)'],
        desc: 'Đế nhôm đúc tản nhiệt nhanh, chip LED RG0 chống chói bảo vệ mắt, ánh sáng trung thực CRI > 80 cho phòng khách & phòng ngủ.',
        image: 'assets/images/products/den-led-am-tran-downlight.jpg'
    },
    {
        id: 'dp-08',
        sku: 'RD-BN-40W',
        name: 'Đèn LED Bán Nguyệt & Tuýp LED Rạng Đông 1.2m Siêu Sáng',
        category: 'chieu-sang',
        brand: 'Rạng Đông',
        price: 168000,
        unit: 'Bộ',
        discount: 10,
        variants: ['Bán nguyệt 1.2m - 40W Trắng', 'Bán nguyệt 1.2m - 50W Siêu sáng', 'Bộ Tuýp LED đôi 1.2m - 2x20W', 'Bán nguyệt 0.6m - 20W'],
        desc: 'Giải pháp chiếu sáng tiết kiệm điện cho hành lang, bếp, phòng sinh hoạt chung, cửa hàng và văn phòng nhà xưởng.',
        image: 'assets/images/products/den-led-ban-nguyet-rang-dong.jpg'
    },
    {
        id: 'dp-09',
        sku: 'HB-IND-150W',
        name: 'Đèn LED Highbay & Đèn Pha Nhà Xưởng Công Nghiệp IP65',
        category: 'chieu-sang',
        brand: 'MPE',
        price: 890000,
        unit: 'Bộ',
        discount: 10,
        variants: ['Highbay Nhà xưởng 100W (Chóa nhôm)', 'Highbay Nhà xưởng 150W (Chóa nhôm)', 'Highbay Nhà xưởng 200W (Trần cao >7m)', 'Đèn Pha LED Ngoài Trời 100W IP66'],
        desc: 'Chuyên dụng chiếu sáng nhà xưởng sản xuất, kho hàng, bãi xe KCN với tuổi thọ 30.000 giờ, chống bụi và ẩm IP65.',
        image: 'assets/images/products/den-highbay-mpe.jpg'
    },
    {
        id: 'dp-10',
        sku: 'SCH-MCB-2P',
        name: 'Aptomat Tép (MCB) & Chống Giật (RCBO) Schneider / Panasonic',
        category: 'dong-cat-tu-dien',
        brand: 'Schneider',
        price: 155000,
        unit: 'Cái',
        discount: 10,
        variants: ['MCB 1P 16A/20A (Nhánh chiếu sáng/ổ cắm)', 'MCB 2P 32A/40A (Điều hòa/Bếp từ)', 'MCB 2P 63A (Aptomat tổng từng tầng)', 'RCBO Chống giật 2P 40A/63A 30mA'],
        desc: 'Thiết bị bảo vệ quá tải, ngắn mạch và chống dòng rò giật điện an toàn tuyệt đối cho từng phòng và từng tầng gia đình.',
        image: 'assets/images/products/aptomat-rcbo-schneider.jpg'
    },
    {
        id: 'dp-11',
        sku: 'LS-MCCB-3P',
        name: 'Aptomat Khối 3 Pha (MCCB) & Khởi Động Từ LS Hàn Quốc',
        category: 'dong-cat-tu-dien',
        brand: 'LS',
        price: 980000,
        unit: 'Cái',
        discount: 10,
        variants: ['MCCB ABN103c 3P 63A (18kA)', 'MCCB ABN103c 3P 100A (18kA)', 'MCCB ABN203c 3P 150A/200A (30kA)', 'Contactor MC-32a / MC-50a 380V'],
        desc: 'Thiết bị đóng cắt công nghiệp chính hãng LS Hàn Quốc, đầy đủ CO/CQ dùng lắp tủ điện tổng nhà xưởng và máy sản xuất.',
        image: 'assets/images/products/aptomat-khoi-mccb-ls.jpg'
    },
    {
        id: 'dp-12',
        sku: 'NNC-BOX-12M',
        name: 'Tủ Điện Âm Tường Gia Đình & Vỏ Tủ Điện Sơn Tĩnh Điện Nhà Xưởng',
        category: 'dong-cat-tu-dien',
        brand: 'Nanoco',
        price: 265000,
        unit: 'Cái',
        discount: 10,
        variants: ['Tủ âm tường 8-12 Module nắp kim loại', 'Tủ âm tường 16-18 Module (Nhà 3 tầng)', 'Vỏ tủ điện công nghiệp 400x600x200mm', 'Vỏ tủ điện tổng xưởng 600x800x250mm'],
        desc: 'Tủ điện thẩm mỹ cao cho gia đình và vỏ tủ thép sơn tĩnh điện dày 1.2mm - 1.5mm cho công trình nhà xưởng.',
        image: 'assets/images/tu-dien-chong-giat-gia-dinh.jpg'
    },
    {
        id: 'dp-13',
        sku: 'NNC-PIPE-20',
        name: 'Ống Luồn Dây Điện Chống Cháy (Ống Ruột Gà & Ống Cứng + Đế Âm)',
        category: 'vat-tu-phu-kien',
        brand: 'Nanoco',
        price: 245000,
        unit: 'Cuộn / Lô',
        discount: 10,
        variants: ['Ống ruột gà chống cháy Φ16 (Cuộn 50m)', 'Ống ruột gà chống cháy Φ20 (Cuộn 50m)', 'Combo 50 Đế âm tường đơn chống cháy', 'Ống cứng luồn dây PVC Φ20 (Bó 25 cây)'],
        desc: 'Vật tư giai đoạn 1 (đi phần thô âm tường, âm sàn bê tông) không thể thiếu khi khởi công xây nhà mới.',
        image: 'assets/images/products/ong-luon-tran-phu.jpg'
    },
    {
        id: 'dp-14',
        sku: 'PANA-FAN-5B',
        name: 'Quạt Trần Đèn & Quạt Hút Âm Trần Chính Hãng Panasonic / Nanoco',
        category: 'vat-tu-phu-kien',
        brand: 'Panasonic',
        price: 2150000,
        unit: 'Bộ',
        discount: 10,
        variants: ['Quạt trần 5 cánh động cơ DC tiết kiệm điện', 'Quạt trần 4 cánh có điều khiển từ xa', 'Quạt thông gió âm trần phòng vệ sinh 240x240'],
        desc: 'Lắp đặt hoàn thiện đồng bộ cho phòng khách, phòng ngủ và khu vệ sinh, vận hành êm ái, bảo hành chính hãng.',
        image: 'assets/images/products/quat-tran-panasonic.jpg'
    }
];

// 3 Gói Combo Gợi Ý Nhanh (1-Click nạp toàn bộ danh sách vật tư theo quy mô công trình)
const PROJECT_COMBOS = {
    'nha-pho': {
        title: 'Gói Vật Tư Nhà Phố / Nhà Ống 2-3 Tầng',
        customerType: 'Chu-nha-xay-moi',
        items: [
            { productId: 'dp-tp-vcm-25', qty: 6 },
            { productId: 'dp-tp-vcm-15', qty: 5 },
            { productId: 'dp-cdv-cv-40', qty: 2 },
            { productId: 'sino-s18a01', qty: 20 },
            { productId: 'sino-s18a02', qty: 55 },
            { productId: 'sino-s18a03', qty: 20 },
            { productId: 'panasonic-pm021', qty: 16 },
            { productId: 'panasonic-pa53', qty: 16 },
            { productId: 'sino-s18a15', qty: 45 },
            { productId: 'sino-s18a16', qty: 30 },
            { productId: 'sino-s18a07', qty: 120 },
            { productId: 'ls-ya25', qty: 8 },
            { productId: 'ls-ya26', qty: 8 },
            { productId: 'ls-ya29', qty: 2 },
            { productId: 'rang-dong-rd54', qty: 60 },
            { productId: 'rang-dong-ro02', qty: 12 },
            { productId: 'sino-sgs12', qty: 45 }
        ]
    },
    'hoan-thien-bill': {
        title: 'Gói Hoàn Thiện Chuẩn Bill Thực Tế Duy Phong',
        customerType: 'Tho-dien-cong-trinh',
        items: [
            { productId: 'sino-s18a01', qty: 60 },
            { productId: 'sino-s18a02', qty: 200 },
            { productId: 'sino-s18a03', qty: 50 },
            { productId: 'panasonic-pm021', qty: 50 },
            { productId: 'panasonic-pa53', qty: 50 },
            { productId: 'sino-s18a15', qty: 120 },
            { productId: 'sino-s18a16', qty: 110 },
            { productId: 'sino-s18a07', qty: 500 },
            { productId: 'panasonic-pf12', qty: 25 },
            { productId: 'ls-ya25', qty: 25 },
            { productId: 'ls-ya26', qty: 22 },
            { productId: 'ls-ya29', qty: 7 },
            { productId: 'rang-dong-rd54', qty: 200 },
            { productId: 'rang-dong-ro02', qty: 40 }
        ]
    },
    'biet-thu': {
        title: 'Gói Vật Tư Biệt Thự / Nhà Vườn Cao Cấp',
        customerType: 'Chu-nha-xay-moi',
        items: [
            { productId: 'dp-cdv-cv-60', qty: 4 },
            { productId: 'dp-tp-vcm-25', qty: 12 },
            { productId: 'dp-brt-oc3', qty: 55 },
            { productId: 'dp-brt-ct2', qty: 25 },
            { productId: 'dp-brt-ct3', qty: 20 },
            { productId: 'panasonic-pm21', qty: 12 },
            { productId: 'rang-dong-rd54', qty: 80 },
            { productId: 'rang-dong-ro04', qty: 18 },
            { productId: 'dp-sch-rcbo', qty: 6 },
            { productId: 'ls-ya29', qty: 4 },
            { productId: 'dp-nnc-tu18', qty: 4 },
            { productId: 'dp-pana-qt5c', qty: 3 },
            { productId: 'sino-sgs13', qty: 60 }
        ]
    },
    'nha-xuong': {
        title: 'Gói Thi Công Nhà Xưởng Vừa & Nhỏ (200m² - 800m²)',
        customerType: 'Nha-thau-xuong',
        items: [
            { productId: 'dp-cds-3p-16', qty: 85 },
            { productId: 'dp-cdv-cv-40', qty: 6 },
            { productId: 'dp-mpe-hb150', qty: 16 },
            { productId: 'dp-rd-bn50', qty: 20 },
            { productId: 'dp-ls-mccb100', qty: 2 },
            { productId: 'dp-ls-mccb63', qty: 6 },
            { productId: 'dp-ls-mc32', qty: 4 },
            { productId: 'ls-yg01', qty: 4 },
            { productId: 'dp-tu-xn68', qty: 1 },
            { productId: 'sino-sgs14', qty: 40 }
        ]
    }
};

// Trạng thái toàn cục của ứng dụng
let state = {
    products: [],
    boqCart: [], // Mảng { cartId, productId, sku, name, brand, variant, unit, price, discount, qty, isCustom }
    quotes: [],  // Danh sách yêu cầu báo giá gửi về Admin
    activeCategory: 'all',
    activeBrand: 'all',
    searchQuery: '',
    viewMode: 'table', // 'table' (chính mặc định) | 'grid'
    currentPage: 1,    // Trang hiện tại
    pageSize: 20,      // Giới hạn 20 dòng / trang
    uploadedImageDataUrl: ''
};

// Định dạng tiền tệ VNĐ
function formatVND(amount) {
    return new Intl.NumberFormat('vi-VN').format(Math.round(amount || 0)) + ' đ';
}

// Trích xuất giá cụ thể của từng quy cách / phân loại
function getVariantPrice(product, variantText) {
    if (typeof variantText === 'string') {
        const catMatch = variantText.match(/Catalog:\s*([\d\.,]+)\s*đ/i);
        if (catMatch) {
            const p = parseInt(catMatch[1].replace(/[,\.]/g, ''), 10);
            if (!isNaN(p) && p > 0) return p;
        }
        const m = variantText.match(/([\d\.,]+)\s*đ/);
        if (m) {
            const p = parseInt(m[1].replace(/[,\.]/g, ''), 10);
            if (!isNaN(p) && p > 0) return p;
        }
    }
    return Number(product.price) || 0;
}

// Cập nhật giá theo thời gian thực khi khách chọn quy cách khác
function onVariantChange(productId, variantValue) {
    const product = state.products.find(p => p.id === productId);
    if (!product) return;
    const priceEl = document.getElementById('price-val-' + productId);
    if (priceEl) {
        const vPrice = getVariantPrice(product, variantValue);
        priceEl.textContent = formatVND(vPrice);
    }
}


// Hiển thị thông báo Toast góc màn hình
function showToast(message, icon = 'fa-check-circle') {
    const container = document.getElementById('toastContainer');
    if (!container) return;
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<i class="fas ${icon}" style="color: var(--primary); font-size: 1.1rem;"></i> <span>${message}</span>`;
    container.appendChild(toast);
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(100%)';
        setTimeout(() => toast.remove(), 300);
    }, 3200);
}

// Khởi tạo dữ liệu từ LocalStorage hoặc toàn bộ 420 sản phẩm danh mục nhà máy
function initData() {
    const catalogData = (typeof window !== 'undefined' && window.ALL_PRODUCTS_DATA && Array.isArray(window.ALL_PRODUCTS_DATA) && window.ALL_PRODUCTS_DATA.length > 0)
        ? window.ALL_PRODUCTS_DATA
        : [...INITIAL_PRODUCTS];

    const savedProducts = localStorage.getItem(STORAGE_KEYS.PRODUCTS);
    if (savedProducts) {
        try {
            const parsed = JSON.parse(savedProducts);
            if (Array.isArray(parsed) && parsed.length >= 200) {
                state.products = parsed;
            } else {
                state.products = [...catalogData];
                saveProducts();
            }
        } catch (e) {
            state.products = [...catalogData];
            saveProducts();
        }
    } else {
        state.products = [...catalogData];
        saveProducts();
    }

    const savedCart = localStorage.getItem(STORAGE_KEYS.CART_BOQ);
    if (savedCart) {
        try {
            state.boqCart = JSON.parse(savedCart);
            // Cập nhật lại giá chính xác cho các mục nếu có
            if (Array.isArray(state.boqCart)) {
                state.boqCart.forEach(item => {
                    const found = state.products.find(p => p.id === item.productId || p.sku === item.sku);
                    if (found && found.price) {
                        item.price = Number(found.price);
                    }
                });
            }
        } catch (e) {
            state.boqCart = [];
        }
    }

    const savedQuotes = localStorage.getItem(STORAGE_KEYS.QUOTES);
    if (savedQuotes) {
        try {
            state.quotes = JSON.parse(savedQuotes);
        } catch (e) {
            state.quotes = [];
        }
    }
}

function saveProducts() {
    localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(state.products));
    populateBrandFilter();
}

function saveCart() {
    localStorage.setItem(STORAGE_KEYS.CART_BOQ, JSON.stringify(state.boqCart));
    renderBoqSection();
    updateHeaderAndFloatingBadges();
}

function saveQuotes() {
    localStorage.setItem(STORAGE_KEYS.QUOTES, JSON.stringify(state.quotes));
    updateAdminQuoteBadge();
}

function normalizeSearchText(str) {
    return (str || '')
        .toString()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/đ/g, 'd')
        .replace(/Đ/g, 'D')
        .toLowerCase()
        .trim();
}

function matchProductQuery(p, rawQuery) {
    const q = normalizeSearchText(rawQuery);
    if (!q) return true;
    const tokens = q.split(/\s+/).filter(Boolean);
    const haystack = normalizeSearchText(`${p.name || ''} ${p.sku || ''} ${p.brand || ''} ${p.desc || ''} ${p.categoryName || ''}`);
    return tokens.every(t => haystack.includes(t));
}

// Lọc sản phẩm theo danh mục, thương hiệu, từ khóa
function getFilteredProducts() {
    return state.products.filter(p => {
        const matchCat = state.activeCategory === 'all' || p.category === state.activeCategory;
        const matchBrand = state.activeBrand === 'all' || p.brand.toLowerCase() === state.activeBrand.toLowerCase();
        const matchSearch = matchProductQuery(p, state.searchQuery);
        return matchCat && matchBrand && matchSearch;
    });
}

// Tự động cập nhật dropdown lọc Thương hiệu & dải nút lọc Thương hiệu
function syncBrandFilterUI() {
    const select = document.getElementById('brandFilterSelect');
    if (select) select.value = state.activeBrand || 'all';
    document.querySelectorAll('.brand-filter-pill').forEach(btn => {
        const b = btn.getAttribute('data-brand') || 'all';
        btn.classList.toggle('active', b.toLowerCase() === (state.activeBrand || 'all').toLowerCase());
    });
}

window.selectBrennaColor = function(colorQuery) {
    state.activeBrand = 'Brenna';
    state.activeCategory = 'all';
    state.searchQuery = colorQuery || '';
    state.currentPage = 1;
    const searchInput = document.getElementById('globalSearchInput');
    if (searchInput) searchInput.value = state.searchQuery;
    const searchClearBtn = document.getElementById('searchClearBtn');
    if (searchClearBtn) searchClearBtn.hidden = !state.searchQuery;
    document.querySelectorAll('.cat-tab').forEach((b, i) => b.classList.toggle('active', i === 0));
    syncBrandFilterUI();
    renderCatalog();
    const toolbarEl = document.querySelector('#catalog-section .catalog-toolbar');
    if (toolbarEl) toolbarEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
};

window.setBrandFilter = function(brandName) {
    state.activeBrand = brandName || 'all';
    state.currentPage = 1;
    // Bấm vào thương hiệu nào -> nếu bấm hãng cụ thể thì tự mở về "Tất cả sản phẩm" để chỉ ra đúng hãng đó
    if (state.activeBrand !== 'all') {
        state.activeCategory = 'all';
        document.querySelectorAll('.cat-tab').forEach((b, i) => b.classList.toggle('active', i === 0));
    }
    syncBrandFilterUI();
    renderCatalog();
};

function populateBrandFilter() {
    const select = document.getElementById('brandFilterSelect');
    const pillsEl = document.getElementById('catalogBrandPills');
    const counts = new Map();
    state.products.forEach(p => {
        if (!p.brand) return;
        counts.set(p.brand, (counts.get(p.brand) || 0) + 1);
    });
    const brands = Array.from(counts.keys()).sort((a, b) => (counts.get(b) - counts.get(a)) || a.localeCompare(b, 'vi'));
    const current = state.activeBrand || 'all';

    if (select) {
        select.innerHTML = `<option value="all">⚡ Tất cả thương hiệu (${state.products.length} mặt hàng)</option>` +
            brands.map(b => `<option value="${b}" ${b === current ? 'selected' : ''}>Hãng: ${b} (${counts.get(b)} mặt hàng)</option>`).join('');
    }

    if (pillsEl) {
        const esc = (s) => (s || '').replace(/"/g, '&quot;');
        pillsEl.innerHTML = `<button type="button" class="brand-filter-pill ${current === 'all' ? 'active' : ''}" data-brand="all" onclick="setBrandFilter('all')">Tất cả (${state.products.length})</button>` +
            brands.map(b => `<button type="button" class="brand-filter-pill ${b.toLowerCase() === current.toLowerCase() ? 'active' : ''}" data-brand="${esc(b)}" onclick="setBrandFilter('${esc(b).replace(/'/g, "\'")}')">${b} <span style="opacity:0.75;">(${counts.get(b)})</span></button>`).join('');
    }
}

// Render Danh mục Sản phẩm (Cả chế độ Lưới Thẻ và Chế độ Bảng Chọn Nhanh)
function renderCatalog() {
    const filtered = getFilteredProducts();
    const gridEl = document.getElementById('productsGrid') || document.getElementById('productGridContainer');
    const tableWrapperEl = document.getElementById('productsTableWrapper') || document.getElementById('quickTableWrapper');
    const tableBodyEl = document.getElementById('productsTableBody') || document.getElementById('quickTableBody');
    const countLabel = document.getElementById('filteredProductCount') || document.getElementById('catalogCountLabel');
    const paginationEl = document.getElementById('catalogPagination');

    const totalItems = filtered.length;
    const totalPages = Math.max(1, Math.ceil(totalItems / state.pageSize));
    if (state.currentPage > totalPages) state.currentPage = totalPages;
    if (state.currentPage < 1) state.currentPage = 1;

    const startIdx = (state.currentPage - 1) * state.pageSize;
    const endIdx = Math.min(startIdx + state.pageSize, totalItems);
    const pagedProducts = filtered.slice(startIdx, endIdx);

    if (countLabel) {
        countLabel.innerHTML = totalItems > 0
            ? `Hiển thị <strong>${startIdx + 1} - ${endIdx}</strong> / <strong>${totalItems}</strong> mặt hàng chính hãng (Trang <strong>${state.currentPage}</strong> / ${totalPages})`
            : `Hiển thị 0 mặt hàng chính hãng`;
    }

    if (totalItems === 0) {
        if (gridEl) {
            gridEl.innerHTML = `
                <div style="grid-column: 1 / -1; text-align: center; padding: 48px 20px; background: var(--bg-card); border-radius: 12px; border: 1px dashed var(--border-gold);">
                    <i class="fas fa-box-open" style="font-size: 2.5rem; color: var(--primary); margin-bottom: 12px;"></i>
                    <h3>Không tìm thấy sản phẩm khớp bộ lọc</h3>
                    <p style="color: var(--text-secondary); margin: 8px 0 16px;">Bạn có thể xóa bộ lọc hoặc nhập trực tiếp tên vật tư vào ô "Thêm Vật Tư Ngoài Danh Mục" bên dưới.</p>
                    <button class="btn btn-outline-gold" onclick="resetCatalogFilters()"><i class="fas fa-sync"></i> Xem tất cả sản phẩm</button>
                </div>
            `;
        }
        if (tableBodyEl) {
            tableBodyEl.innerHTML = `
                <tr>
                    <td colspan="6" style="text-align: center; padding: 36px 16px; color: var(--text-secondary);">
                        <i class="fas fa-box-open" style="font-size: 2rem; color: var(--primary); margin-bottom: 10px; display: block;"></i>
                        Không tìm thấy sản phẩm khớp với từ khóa hoặc bộ lọc đã chọn.
                        <div style="margin-top: 12px;">
                            <button class="btn btn-outline-gold" onclick="resetCatalogFilters()"><i class="fas fa-sync"></i> Xem tất cả sản phẩm</button>
                        </div>
                    </td>
                </tr>
            `;
        }
        if (paginationEl) paginationEl.innerHTML = '';
        return;
    }

    // 1. Render Grid Cards (cho 20 sản phẩm trang hiện tại)
    if (gridEl) {
        gridEl.innerHTML = pagedProducts.map(p => {
            const variants = Array.isArray(p.variants) && p.variants.length > 0 ? p.variants : ['Tiêu chuẩn chính hãng'];
            const inCartItems = state.boqCart.filter(item => item.productId === p.id);
            const totalQtyInCart = inCartItems.reduce((sum, item) => sum + item.qty, 0);

            return `
                <div class="product-card ${totalQtyInCart > 0 ? 'in-quote' : ''}" id="card-${p.id}">
                    <div class="product-thumb-wrap">
                        <img src="${p.image}" alt="${p.name}" loading="lazy" onerror="this.onerror=null; this.src='${createProductSvgDataUri(p.name.slice(0,22), p.brand, p.sku, p.brandColor || '#E09F3E')}';"/>
                        <span class="product-brand-tag">${p.brand}</span>
                        <span class="product-catalog-badge" style="position: absolute; top: 12px; right: 12px; background: rgba(212,175,55,0.18); color: var(--primary-light); border: 1px solid rgba(212,175,55,0.35); font-size: 0.72rem; padding: 3px 8px; border-radius: 4px; font-weight: 600;"><i class="fas fa-certificate"></i> Giá Catalog</span>
                        ${totalQtyInCart > 0 ? `<div class="in-quote-ribbon"><i class="fas fa-check-circle"></i> Đã chọn: ${totalQtyInCart} ${p.unit}</div>` : ''}
                    </div>
                    <div class="product-body">
                        <div style="font-size: 0.76rem; color: var(--accent-cyan); font-weight: 600; margin-bottom: 4px;"><i class="fas fa-certificate" style="color: var(--primary);"></i> Phân phối chính hãng</div>
                        <h3 class="product-title">${p.name}</h3>
                        <p class="product-desc">${p.desc || ''}</p>
                        
                        <div class="product-variant-box" style="margin-bottom: 10px;">
                            <div style="font-size: 0.75rem; color: var(--text-muted); margin-bottom: 4px;"><i class="fas fa-certificate" style="color: var(--primary);"></i> Thông số / Quy cách:</div>
                            <div style="color: #FFF8F0; font-weight: 600; font-size: 0.88rem; background: #281F19; padding: 6px 10px; border-radius: 6px; border: 1px solid rgba(224,159,62,0.3);">${p.spec || (p.variants && p.variants[0]) || 'Chính hãng'}</div>
                        </div>

                        <div class="product-price-row">
                            <div>
                                <div style="font-size: 0.72rem; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 2px;">Giá Catalog niêm yết:</div>
                                <span class="price-main" id="price-val-${p.id}">${formatVND(p.price)}</span>
                                <span class="price-unit">/ ${p.unit}</span>
                            </div>
                            <span style="font-size: 0.76rem; color: var(--accent-green); font-weight: 600;">Sẵn hàng tại kho BN</span>
                        </div>

                        <div class="product-order-controls">
                            <div class="qty-row">
                                <div class="qty-stepper">
                                    <button type="button" class="qty-btn" onclick="stepProductQty('${p.id}', -1)">−</button>
                                    <input type="number" min="1" value="1" class="qty-input" id="qty-${p.id}" aria-label="Số lượng"/>
                                    <button type="button" class="qty-btn" onclick="stepProductQty('${p.id}', 1)">+</button>
                                </div>
                                <div class="quick-qty-chips">
                                    <button type="button" class="chip-qty" onclick="stepProductQty('${p.id}', 5)">+5</button>
                                    <button type="button" class="chip-qty" onclick="stepProductQty('${p.id}', 10)">+10</button>
                                    <button type="button" class="chip-qty" onclick="stepProductQty('${p.id}', 50)">+50</button>
                                </div>
                            </div>
                            <button type="button" class="btn btn-gold" style="width: 100%;" onclick="addToQuoteFromCard('${p.id}')">
                                <i class="fas fa-cart-plus"></i> Thêm Vào Danh Sách Báo Giá
                            </button>
                        </div>
                    </div>
                </div>
            `;
        }).join('');
    }

    // 2. Render Quick Table Mode (Chế độ Bảng Kê Nhanh Chính - 20 dòng trang hiện tại)
    if (tableBodyEl) {
        tableBodyEl.innerHTML = pagedProducts.map(p => {
            const variants = Array.isArray(p.variants) && p.variants.length > 0 ? p.variants : ['Tiêu chuẩn chính hãng'];
            const inCartItems = state.boqCart.filter(item => item.productId === p.id);
            const currentQty = inCartItems.reduce((s, i) => s + i.qty, 0);

            return `
                <tr>
                    <td>
                        <div style="display: flex; align-items: center; gap: 10px;">
                            <img src="${p.image}" class="table-thumb" alt="${p.name}" loading="lazy" onerror="this.onerror=null; this.src='${createProductSvgDataUri(p.name.slice(0,18), p.brand, p.sku, p.brandColor || '#E09F3E')}';"/>
                            <div>
                                <div style="font-weight: 700; color: var(--text-primary);">${p.name}</div>
                                <div style="font-size: 0.76rem; color: var(--accent-cyan); margin-top: 3px;">Hãng phân phối: <strong style="color: var(--primary); font-weight: 700;">${p.brand}</strong></div>
                            </div>
                        </div>
                    </td>
                    <td>
                        <div style="color: #FFF8F0; font-weight: 600; font-size: 0.88rem; line-height: 1.4;"><span style="display:inline-block; background: #281F19; color: #FFF8F0; padding: 4px 10px; border-radius: 6px; border: 1px solid rgba(224,159,62,0.3); font-weight: 600;">${p.spec || (p.variants && p.variants[0]) || 'Chính hãng'}</div></span></div>
                    </td>
                    <td style="text-align: center;"><strong>${p.unit}</strong></td>
                    <td>
                        <div style="color: var(--primary-light); font-weight: 700;" id="tbl-price-${p.id}">${formatVND(p.price)}</div>
                        <div style="font-size: 0.74rem; color: var(--text-muted);">Giá Catalog chính hãng</div>
                    </td>
                    <td>
                        <div style="display: flex; align-items: center; gap: 6px;">
                            <input type="number" min="0" value="${currentQty > 0 ? currentQty : 0}" id="tbl-qty-${p.id}" class="form-control" style="width: 90px; text-align: center; font-weight: 700; border-color: var(--border-gold);"/>
                            <button class="chip-qty" onclick="document.getElementById('tbl-qty-${p.id}').value = parseInt(document.getElementById('tbl-qty-${p.id}').value || 0) + 10">+10</button>
                        </div>
                    </td>
                    <td>
                        <button class="btn btn-outline-gold" style="padding: 7px 12px; font-size: 0.82rem;" onclick="addSingleFromTable('${p.id}')">
                            <i class="fas fa-plus"></i> Đưa vào DS
                        </button>
                    </td>
                </tr>
            `;
        }).join('');
    }

    // Chuyển đổi hiển thị giữa Grid và Table
    if (state.viewMode === 'table') {
        if (gridEl) gridEl.style.display = 'none';
        if (tableWrapperEl) tableWrapperEl.classList.add('active');
    } else {
        if (gridEl) gridEl.style.display = 'grid';
        if (tableWrapperEl) tableWrapperEl.classList.remove('active');
    }

    // Render bộ điều khiển phân trang
    renderCatalogPagination(totalItems, totalPages);
}

// Chuyển trang danh mục và cuộn mượt về đầu khu vực sản phẩm
function changeCatalogPage(newPage) {
    const filtered = getFilteredProducts();
    const totalPages = Math.max(1, Math.ceil(filtered.length / state.pageSize));
    if (newPage < 1) newPage = 1;
    if (newPage > totalPages) newPage = totalPages;
    state.currentPage = newPage;
    renderCatalog();
    const catalogEl = document.getElementById('catalog-section');
    if (catalogEl) {
        catalogEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

// Render phân trang thanh lịch (Previous, 1, 2, 3 ... 21, Next)
function renderCatalogPagination(totalItems, totalPages) {
    const paginationEl = document.getElementById('catalogPagination');
    if (!paginationEl) return;

    if (totalItems <= state.pageSize) {
        paginationEl.innerHTML = `
            <div class="page-info-summary">
                Hiển thị tất cả <strong>${totalItems}</strong> sản phẩm
            </div>
            <div></div>
        `;
        return;
    }

    const startItem = (state.currentPage - 1) * state.pageSize + 1;
    const endItem = Math.min(state.currentPage * state.pageSize, totalItems);

    // Tính toán các nút hiển thị số trang với dấu ...
    let pages = [];
    if (totalPages <= 7) {
        for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
        pages.push(1);
        if (state.currentPage > 3) pages.push('...');
        const start = Math.max(2, state.currentPage - 1);
        const end = Math.min(totalPages - 1, state.currentPage + 1);
        for (let i = start; i <= end; i++) {
            if (!pages.includes(i)) pages.push(i);
        }
        if (state.currentPage < totalPages - 2) pages.push('...');
        if (!pages.includes(totalPages)) pages.push(totalPages);
    }

    const pagesHtml = pages.map(p => {
        if (p === '...') {
            return `<span class="page-btn dots">…</span>`;
        }
        return `<button type="button" class="page-btn ${p === state.currentPage ? 'active' : ''}" onclick="changeCatalogPage(${p})">${p}</button>`;
    }).join('');

    paginationEl.innerHTML = `
        <div class="page-info-summary">
            Hiển thị dòng <strong>${startItem} - ${endItem}</strong> / <strong>${totalItems}</strong> sản phẩm (Trang <strong>${state.currentPage}</strong> / ${totalPages})
        </div>
        <div class="pagination-pages">
            <button type="button" class="page-btn" ${state.currentPage <= 1 ? 'disabled' : ''} onclick="changeCatalogPage(${state.currentPage - 1})" title="Trang trước">
                <i class="fas fa-chevron-left"></i> Trước
            </button>
            ${pagesHtml}
            <button type="button" class="page-btn" ${state.currentPage >= totalPages ? 'disabled' : ''} onclick="changeCatalogPage(${state.currentPage + 1})" title="Trang sau">
                Sau <i class="fas fa-chevron-right"></i>
            </button>
        </div>
    `;
}

// Tăng/giảm số lượng trên thẻ sản phẩm
function stepProductQty(productId, delta) {
    const input = document.getElementById(`qty-${productId}`);
    if (!input) return;
    let current = parseInt(input.value, 10) || 1;
    current += delta;
    if (current < 1) current = 1;
    input.value = current;
}

// Thêm sản phẩm từ Thẻ sản phẩm vào Danh sách Báo giá
function addToQuoteFromCard(productId) {
    const product = state.products.find(p => p.id === productId);
    if (!product) return;

    const qtyEl = document.getElementById(`qty-${productId}`);
    const selectedVariant = product.spec || (product.variants && product.variants[0]) || 'Chính hãng';
    const qty = Math.max(1, parseInt(qtyEl ? qtyEl.value : 1, 10) || 1);

    upsertBoqItem(product, selectedVariant, qty, true);
    if (qtyEl) qtyEl.value = 1;
    renderCatalog();
    showToast(`Đã thêm <strong>${qty} ${product.unit}</strong> "${product.name}" vào Danh sách báo giá!`);
}

// Thêm 1 dòng từ Chế độ Bảng Kê Nhanh
function addSingleFromTable(productId) {
    const product = state.products.find(p => p.id === productId);
    if (!product) return;
    const qtyEl = document.getElementById(`tbl-qty-${productId}`);
    const selectedVariant = product.spec || (product.variants && product.variants[0]) || 'Chính hãng';
    let qty = parseInt(qtyEl ? qtyEl.value : 1, 10) || 0;
    if (qty <= 0) qty = 1;
    if (qtyEl) qtyEl.value = qty;

    upsertBoqItem(product, selectedVariant, qty, false);
    renderCatalog();
    showToast(`Đã cập nhật <strong>${qty} ${product.unit}</strong> "${product.name}" vào Bảng báo giá!`);
}

// Nút "Cập Nhật Hàng Loạt" tất cả các dòng có số lượng > 0 trong Chế độ Bảng Kê Nhanh
function applyBulkTableSelection() {
    let countAdded = 0;
    const inputs = document.querySelectorAll('input[id^="tbl-qty-"]');

    inputs.forEach(input => {
        const qty = parseInt(input.value, 10) || 0;
        if (qty > 0) {
            const prodId = input.id.replace('tbl-qty-', '');
            const product = state.products.find(p => p.id === prodId);
            if (product) {
                const selectedVariant = product.spec || (product.variants && product.variants[0]) || 'Chính hãng';
                upsertBoqItem(product, selectedVariant, qty, false);
                countAdded++;
            }
        }
    });

    if (countAdded === 0) {
        showToast('Vui lòng nhập số lượng (>0) cho ít nhất 1 sản phẩm đã chọn!', 'fa-exclamation-circle');
        return;
    }

    renderCatalog();
    showToast(`Đã gom thành công <strong>${countAdded} mặt hàng</strong> vào Danh sách báo giá!`);
    const boqSection = document.getElementById('boq-section');
    if (boqSection) boqSection.scrollIntoView({ behavior: 'smooth' });
}

// Hàm thêm hoặc cộng dồn sản phẩm vào giỏ BOQ
function upsertBoqItem(product, variant, qty, accumulate = true) {
    const cartId = `${product.id}__${variant}`;
    const existing = state.boqCart.find(item => item.cartId === cartId);
    const actualPrice = Number(product.price) || 0;

    if (existing) {
        existing.qty = accumulate ? (existing.qty + qty) : qty;
        if (!existing.price || existing.price === Number(product.price)) existing.price = actualPrice;
    } else {
        state.boqCart.push({
            cartId,
            productId: product.id,
            sku: product.sku,
            name: product.name,
            brand: product.brand,
            variant,
            unit: product.unit,
            price: actualPrice,
            discount: Math.min(Math.max(Number(product.discount) || 10, 5), 15),
            qty: qty,
            isCustom: false
        });
    }
    saveCart();
}

// Nạp nhanh 1 Gói Combo Công Trình (Nhà phố / Biệt thự / Nhà xưởng)
function loadProjectCombo(comboKey) {
    const combo = PROJECT_COMBOS[comboKey];
    if (!combo) return;

    combo.items.forEach(entry => {
        const product = state.products.find(p => p.id === entry.productId);
        if (product) {
            const variant = product.spec || entry.variant || 'Chính hãng';
            upsertBoqItem(product, variant, entry.qty, false);
        }
    });

    const customerTypeSelect = document.getElementById('quoteCustomerType');
    if (customerTypeSelect && combo.customerType) {
        customerTypeSelect.value = combo.customerType;
    }

    renderCatalog();
    renderBoqSection();
    showToast(`Đã nạp <strong>${combo.title}</strong> (${combo.items.length} hạng mục) vào Danh sách báo giá!`);
    document.getElementById('boq-section').scrollIntoView({ behavior: 'smooth' });
}

// Thêm vật tư ngoài danh mục do khách hoặc thợ điện tự gõ
function addCustomBoqItem() {
    const nameEl = document.getElementById('customItemName');
    const specEl = document.getElementById('customItemSpec');
    const unitEl = document.getElementById('customItemUnit');
    const qtyEl  = document.getElementById('customItemQty');

    const name = (nameEl.value || '').trim();
    const spec = (specEl.value || '').trim() || 'Theo yêu cầu thực tế';
    const unit = (unitEl.value || '').trim() || 'Cái/Bộ';
    const qty  = Math.max(1, parseInt(qtyEl.value, 10) || 1);

    if (!name) {
        showToast('Vui lòng nhập tên vật tư cần mua thêm!', 'fa-info-circle');
        nameEl.focus();
        return;
    }

    state.boqCart.push({
        cartId: 'custom_' + Date.now(),
        productId: 'custom',
        sku: 'TU-CHON',
        name: name,
        brand: 'Theo yêu cầu',
        variant: spec,
        unit: unit,
        price: 0, // Cửa hàng sẽ báo giá trực tiếp
        discount: 0,
        qty: qty,
        isCustom: true
    });

    nameEl.value = '';
    specEl.value = '';
    qtyEl.value = '1';
    saveCart();
    showToast(`Đã thêm mục tự chọn "${name}" (SL: ${qty} ${unit}) vào phiếu báo giá!`);
}

// Cập nhật số lượng hoặc xóa dòng trong bảng BOQ
function updateBoqItemQty(cartId, newQty) {
    const qty = parseInt(newQty, 10);
    if (isNaN(qty) || qty <= 0) {
        removeBoqItem(cartId);
        return;
    }
    const item = state.boqCart.find(i => i.cartId === cartId);
    if (item) {
        item.qty = qty;
        saveCart();
        renderBoqSection();
        renderCatalog();
        updateHeaderAndFloatingBadges();
    }
}

function updateBoqQty(cartId, newQty) {
    updateBoqItemQty(cartId, newQty);
}

function removeBoqItem(cartId) {
    state.boqCart = state.boqCart.filter(i => i.cartId !== cartId);
    saveCart();
    renderBoqSection();
    renderCatalog();
    updateHeaderAndFloatingBadges();
}

function clearAllBoq() {
    if (state.boqCart.length === 0) return;
    state.boqCart = [];
    saveCart();
    renderBoqSection();
    renderCatalog();
    updateHeaderAndFloatingBadges();
    showToast('Đã làm mới toàn bộ danh sách vật tư báo giá.');
}

// Tính toán tổng tiền niêm yết & chiết khấu dự kiến theo nhóm khách hàng
function calculateBoqSummary() {
    const customerTypeEl = document.getElementById('quoteCustomerType');
    const customerType = customerTypeEl ? customerTypeEl.value : 'Chu-nha-xay-moi';

    // Hệ số chiết khấu tham khảo theo phân khúc khách hàng
    let bonusDiscountFactor = 0.7; // Chủ nhà xây mới hưởng ~75% mức CK tối đa
    if (customerType === 'Tho-dien-doi-tac') bonusDiscountFactor = 1.0; // Thợ điện Bắc Ninh hưởng tối đa CK đại lý
    if (customerType === 'Nha-thau-xuong') bonusDiscountFactor = 1.0;   // Nhà thầu nhà xưởng hưởng tối đa CK dự án

    let totalItems = state.boqCart.length;
    let totalUnits = 0;
    let subtotalListed = 0;
    let estimatedDiscount = 0;

    state.boqCart.forEach(item => {
        totalUnits += item.qty;
        const lineListed = (item.price || 0) * item.qty;
        subtotalListed += lineListed;
        const effectiveRate = (Math.min(Math.max(Number(item.discount) || 10, 5), 15) * bonusDiscountFactor) / 100;
        estimatedDiscount += lineListed * effectiveRate;
    });

    const finalEstimated = Math.max(0, subtotalListed - estimatedDiscount);
    return {
        totalItems,
        totalUnits,
        subtotalListed,
        estimatedDiscount,
        finalEstimated
    };
}

// Render Bảng Danh Sách Yêu Cầu Báo Giá (BOQ Section)
function renderBoqSection() {
    const tbody = document.getElementById('boqTableBody');
    if (!tbody) return;

    if (state.boqCart.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="8" style="text-align: center; padding: 36px 16px; color: var(--text-secondary);">
                    <i class="fas fa-clipboard-list" style="font-size: 2.2rem; color: var(--primary); margin-bottom: 10px; display: block;"></i>
                    Danh sách báo giá của bạn đang trống. Hãy chọn sản phẩm ở trên hoặc bấm vào <strong>3 Gói Combo Mẫu</strong> để nạp danh sách nhanh!
                </td>
            </tr>
        `;
    } else {
        tbody.innerHTML = state.boqCart.map((item, idx) => {
            const lineTotal = (item.price || 0) * item.qty;
            return `
                <tr>
                    <td style="text-align: center; color: var(--text-muted); font-weight: 700;">${idx + 1}</td>
                    <td style="text-align: left;">
                        <div style="font-weight: 700; color: #FFF8F0; line-height: 1.35; font-size: 0.95rem;">${item.name}</div>
                        <div style="font-size: 0.76rem; color: var(--text-muted); margin-top: 3px;">
                            Hãng phân phối: <span style="color: var(--primary); font-weight: 600;">${item.brand}</span>
                        </div>
                    </td>
                    <td style="text-align: left;">
                        <span style="color: #E8D5C4; font-weight: 600; font-size: 0.88rem; line-height: 1.4; display: inline-block;">
                            ${item.variant}
                        </span>
                    </td>
                    <td style="text-align: center; color: #E8D5C4; font-weight: 600;">${item.unit}</td>
                    <td style="text-align: right; font-weight: 600; color: #E8D5C4; white-space: nowrap;">
                        ${item.isCustom ? '<em style="color:var(--accent-cyan)">Báo giá sau</em>' : (item.price > 0 ? formatVND(item.price) : '<span style="color: var(--accent-gold); font-style: italic;">Chờ báo giá</span>')}
                    </td>
                    <td style="text-align: center;">
                        <div class="boq-qty-stepper">
                            <button type="button" class="boq-qty-btn" onclick="updateBoqItemQty('${item.cartId}', ${item.qty - 1})">−</button>
                            <input type="number" min="1" class="boq-qty-input" value="${item.qty}" onchange="updateBoqItemQty('${item.cartId}', this.value)" aria-label="Số lượng"/>
                            <button type="button" class="boq-qty-btn" onclick="updateBoqItemQty('${item.cartId}', ${item.qty + 1})">+</button>
                        </div>
                    </td>
                    <td style="text-align: right; font-weight: 700; color: var(--primary-light); white-space: nowrap;">
                        ${item.isCustom ? 'Chờ báo giá' : (lineTotal > 0 ? formatVND(lineTotal) : '---')}
                    </td>
                    <td style="text-align: center;" class="no-print">
                        <button type="button" class="boq-del-btn" onclick="removeBoqItem('${item.cartId}')" title="Xóa mặt hàng này">
                            <i class="fas fa-trash-alt"></i>
                        </button>
                    </td>
                </tr>
            `;
        }).join('');
    }

    const summary = calculateBoqSummary();
    const elTotalItems = document.getElementById('summaryTotalItems');
    const elSubtotal = document.getElementById('summarySubtotal');
    const elDiscount = document.getElementById('summaryDiscount');
    const elFinal = document.getElementById('summaryFinal');

    if (elTotalItems) elTotalItems.textContent = `${summary.totalItems} đầu mục (${summary.totalUnits} sản phẩm)`;
    if (elSubtotal) elSubtotal.textContent = formatVND(summary.subtotalListed);
    if (elDiscount) elDiscount.textContent = 'A Thành báo riêng qua Zalo';
    if (elFinal) elFinal.textContent = formatVND(summary.subtotalListed);
}

// Cập nhật số đếm trên Header và Thanh Nổi Dưới Cùng
function updateHeaderAndFloatingBadges() {
    const summary = calculateBoqSummary();
    const headerBadge = document.getElementById('headerBoqCount') || document.getElementById('headerQuoteBadge');
    const floatBar = document.getElementById('floatingQuoteBar');
    const floatCount = document.getElementById('floatingItemCount') || document.getElementById('floatingBoqBadge');
    const floatTotal = document.getElementById('floatingTotalAmount');

    if (headerBadge) headerBadge.textContent = summary.totalItems;
    if (floatCount) floatCount.textContent = `${summary.totalItems} mặt hàng (Tổng SL: ${summary.totalUnits})`;
    if (floatTotal) floatTotal.textContent = formatVND(summary.subtotalListed);

    if (floatBar) {
        if (summary.totalItems > 0) {
            floatBar.classList.remove('hidden');
        } else {
            floatBar.classList.add('hidden');
        }
    }
}

// Tạo nội dung văn bản tổng hợp để gửi Zalo hoặc lưu trữ
function buildQuoteTextPayload(quoteObj) {
    let lines = [
        `📋 YÊU CẦU BÁO GIÁ VẬT TƯ ĐIỆN - DUY PHONG BN`,
        `Mã phiếu: ${quoteObj.code} | Ngày: ${quoteObj.createdAt}`,
        `----------------------------------------`,
        `👤 Khách hàng: ${quoteObj.customerName}`,
        `📞 SĐT/Zalo: ${quoteObj.customerPhone}`,
        `🏷️ Phân loại: ${quoteObj.customerTypeLabel}`,
        `📍 Công trình: ${quoteObj.projectAddress}`,
        `📝 Ghi chú: ${quoteObj.notes || 'Không có'}`,
        `----------------------------------------`,
        `📦 DANH SÁCH VẬT TƯ CẦN BÁO GIÁ (${quoteObj.items.length} mục):`
    ];

    quoteObj.items.forEach((item, idx) => {
        lines.push(`${idx + 1}. ${item.name} [${item.variant}] - SL: ${item.qty} ${item.unit} (${item.isCustom ? 'Báo giá riêng' : formatVND(item.price) + '/' + item.unit})`);
    });

    lines.push(`----------------------------------------`);
    lines.push(`💰 Tạm tính theo giá niêm yết: ${formatVND(quoteObj.summary.subtotalListed)}`);
    lines.push(`🎁 Chiết khấu dự kiến: -${formatVND(quoteObj.summary.estimatedDiscount)}`);
    lines.push(`✅ TỔNG DỰ KIẾN SAU CHIẾT KHẤU: ${formatVND(quoteObj.summary.finalEstimated)}`);
    lines.push(`(Nhờ A Thành BN - 0968.599.951 kiểm tra tồn kho và báo giá ưu đãi tốt nhất theo số lượng đơn hàng giúp tôi!)`);

    return lines.join('\n');
}

// Xử lý khi Khách Hàng bấm "GỬI YÊU CẦU BÁO GIÁ CHO CHỦ WEBSITE"
function submitQuoteRequest(sendViaZalo = false) {
    if (state.boqCart.length === 0) {
        showToast('Danh sách sản phẩm đang trống! Hãy chọn ít nhất 1 sản phẩm trước khi gửi báo giá.', 'fa-exclamation-triangle');
        document.getElementById('catalog-section').scrollIntoView({ behavior: 'smooth' });
        return;
    }

    const nameEl = document.getElementById('quoteCustomerName');
    const phoneEl = document.getElementById('quoteCustomerPhone');
    const typeEl = document.getElementById('quoteCustomerType');
    const addrEl = document.getElementById('quoteProjectAddress');
    const noteEl = document.getElementById('quoteNotes');

    const customerName = (nameEl.value || '').trim();
    const customerPhone = (phoneEl.value || '').trim();
    const customerType = typeEl.value;
    const customerTypeLabel = typeEl.options[typeEl.selectedIndex].text;
    const projectAddress = (addrEl.value || '').trim() || 'Khu vực Bắc Ninh';
    const notes = (noteEl.value || '').trim();

    if (!customerName || !customerPhone) {
        showToast('Vui lòng nhập Họ tên và Số điện thoại/Zalo để cửa hàng liên hệ báo giá!', 'fa-user-check');
        if (!customerName) nameEl.focus();
        else phoneEl.focus();
        return;
    }

    const summary = calculateBoqSummary();
    const quoteCode = 'BG-' + Math.floor(100000 + Math.random() * 900000);
    const nowStr = new Date().toLocaleString('vi-VN');

    const newQuote = {
        id: 'q_' + Date.now(),
        code: quoteCode,
        createdAt: nowStr,
        customerName,
        customerPhone,
        customerType,
        customerTypeLabel,
        projectAddress,
        notes,
        status: 'Mới nhận - Chờ báo giá',
        items: JSON.parse(JSON.stringify(state.boqCart)),
        summary
    };

    state.quotes.unshift(newQuote);
    saveQuotes();

    // 1. Tự động gửi Email thông báo đơn hàng mới ngầm về hộp thư của bạn
    sendSilentEmailNotification(newQuote, false);

    // 2. Bắn ngầm dữ liệu về Webhook nội bộ (nếu Admin có cài đặt) mà khách không hề biết
    triggerSilentInternalWebhook(newQuote);

    // 3. Bắn thông báo đơn báo giá mới tức thì về Hermes Bot Telegram
    try {
        fetch('https://itan-telegram-bot.onrender.com/api/lead', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            keepalive: true,
            body: JSON.stringify({
                customerName,
                customerPhone,
                customerType: customerTypeLabel || customerType,
                projectAddress,
                notes,
                subtotalListed: summary.subtotalListed || 0,
                items: newQuote.items.map(it => ({ name: it.name, qty: it.qty, unit: it.unit }))
            })
        }).catch(() => {});
    } catch (e) {}

    // Hiển thị thông báo xác nhận lịch sự cho khách hàng (Không bật popup Zalo làm phiền khách)
    const resultBanner = document.getElementById('quoteSuccessBanner');
    if (resultBanner) {
        resultBanner.style.display = 'block';
        resultBanner.innerHTML = `
            <div>
                <h4 style="color: var(--accent-green); font-size: 1.08rem; margin-bottom: 6px; display: flex; align-items: center; gap: 8px;">
                    <i class="fas fa-check-circle"></i> Đã gửi yêu cầu báo giá thành công! (Mã phiếu: ${quoteCode})
                </h4>
                <p style="font-size: 0.9rem; color: var(--text-primary); line-height: 1.55;">
                    Cảm ơn Quý khách <strong>${customerName}</strong>. Danh sách <strong>${summary.totalItems} mặt hàng (Tổng SL: ${summary.totalUnits})</strong> đã được chuyển vào hệ thống nội bộ của <strong>Thiết Bị Điện Cao Cấp Duy Phong (A Thành BN)</strong>.
                </p>
                <p style="font-size: 0.84rem; color: var(--primary-light); margin-top: 6px;">
                    <i class="fas fa-headset"></i> Cửa hàng đang kiểm tra tồn kho và sẽ phản hồi báo giá ưu đãi tốt nhất qua SĐT/Zalo <strong>${customerPhone}</strong> của Quý khách trong ít phút!
                </p>
            </div>
        `;
    }

    showToast(`Đã gửi yêu cầu báo giá thành công! Mã phiếu: ${quoteCode}`);
}

// ============================================================================
// HỆ THỐNG TỰ ĐỘNG GỬI EMAIL NGẦM MỖI KHI CÓ ĐƠN MỚI (FORMSUBMIT AJAX API)
// ============================================================================
const DEFAULT_ADMIN_EMAIL = 'itanle951@gmail.com';

function getAdminNotifyEmail() {
    const saved = (localStorage.getItem('duyphong_athanhbn_notify_email_v1') || '').trim();
    if (!saved || saved === 'hoangthinh.logistics1688@gmail.com') {
        localStorage.setItem('duyphong_athanhbn_notify_email_v1', DEFAULT_ADMIN_EMAIL);
        return DEFAULT_ADMIN_EMAIL;
    }
    return saved;
}

function getAdminNotifyCcEmail() {
    return (localStorage.getItem('duyphong_athanhbn_notify_cc_v1') || '').trim();
}

function saveAdminEmailSettings() {
    const emailInput = document.getElementById('adminNotifyEmailInput');
    const ccInput = document.getElementById('adminNotifyCcEmailInput');
    const email = emailInput ? emailInput.value.trim() : DEFAULT_ADMIN_EMAIL;
    const cc = ccInput ? ccInput.value.trim() : '';

    if (!email) {
        showToast('Vui lòng nhập địa chỉ Email nhận thông báo đơn hàng!', 'fa-exclamation-circle');
        return;
    }

    localStorage.setItem('duyphong_athanhbn_notify_email_v1', email);
    localStorage.setItem('duyphong_athanhbn_notify_cc_v1', cc);
    showToast(`Đã lưu cấu hình nhận đơn tự động qua Email: <strong>${email}</strong>`);
}

function sendSilentEmailNotification(quoteObj, isManualTest = false) {
    const targetEmail = getAdminNotifyEmail();
    const ccEmail = getAdminNotifyCcEmail();
    if (!targetEmail) return;

    const emailPayload = {
        _subject: `⚡ [ĐƠN BÁO GIÁ MỚI ${quoteObj.code}] KH: ${quoteObj.customerName} (${quoteObj.customerPhone}) - Duy Phong BN`,
        _template: 'table',
        _captcha: 'false',
        '01_Mã_Phiếu_Báo_Giá': quoteObj.code,
        '02_Thời_Gian_Đặt': quoteObj.createdAt,
        '03_Tên_Khách_Hàng': quoteObj.customerName,
        '04_SĐT_Zalo_Khách': quoteObj.customerPhone,
        '05_Phân_Loại_Khách': quoteObj.customerTypeLabel,
        '06_Địa_Chỉ_Công_Trình': quoteObj.projectAddress,
        '07_Ghi_Chú_Đơn_Hàng': quoteObj.notes || 'Không có',
        '08_Tổng_Số_Mặt_Hàng': `${quoteObj.summary.totalItems} mục (Tổng SL: ${quoteObj.summary.totalUnits})`
    };

    if (ccEmail) {
        emailPayload._cc = ccEmail;
    }

    // Đưa từng mặt hàng vào bảng trong Email để chủ web đọc ngay trên điện thoại
    quoteObj.items.forEach((item, idx) => {
        const stt = String(idx + 1).padStart(2, '0');
        const lineMoney = item.isCustom ? 'Báo giá riêng' : formatVND((item.price || 0) * item.qty);
        emailPayload[`Vật_Tư_${stt}`] = `${item.name} | Phân loại: ${item.variant} | SL: ${item.qty} ${item.unit} | Đơn giá: ${formatVND(item.price)} | Thành tiền: ${lineMoney}`;
    });

    emailPayload['97_Tổng_Giá_Niêm_Yết'] = formatVND(quoteObj.summary.subtotalListed);
    emailPayload['98_Chiết_Khấu_Dự_Kiến'] = `- ${formatVND(quoteObj.summary.estimatedDiscount)}`;
    emailPayload['99_TỔNG_SAU_CHIẾT_KHẤU'] = formatVND(quoteObj.summary.finalEstimated);

    fetch(`https://formsubmit.co/ajax/${encodeURIComponent(targetEmail)}`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        },
        body: JSON.stringify(emailPayload)
    })
    .then(res => res.json())
    .then(data => {
        quoteObj.emailSentTo = targetEmail;
        saveQuotes();
        renderAdminQuotesList();
        if (isManualTest) {
            showToast(`Đã gửi Email tới <strong>${targetEmail}</strong>! (Hãy kiểm tra Hộp thư đến hoặc Spam để bấm Activate nếu là lần đầu).`);
        }
    })
    .catch(() => {
        if (isManualTest) {
            showToast('Không thể kết nối máy chủ gửi Email. Vui lòng kiểm tra kết nối mạng!', 'fa-exclamation-triangle');
        }
    });
}

function sendTestEmailNotification() {
    saveAdminEmailSettings();
    const targetEmail = getAdminNotifyEmail();
    const sampleQuote = state.quotes[0] || {
        id: 'test_' + Date.now(),
        code: 'BG-TEST99',
        createdAt: new Date().toLocaleString('vi-VN'),
        customerName: 'Khách Hàng Test Hệ Thống Email',
        customerPhone: '0968.599.951',
        customerTypeLabel: '🏠 Chủ nhà đang xây / hoàn thiện nhà ở gia đình',
        projectAddress: '549 Ngô Gia Tự, Ninh Xá, TP. Bắc Ninh',
        notes: 'Đây là Email kiểm tra tính năng tự động báo đơn mới về hộp thư của bạn.',
        items: [
            { name: 'Dây Điện Đơn Mềm Trần Phú Chính Hãng', variant: 'Tiết diện 2.5mm²', qty: 6, unit: 'Cuộn (100m)', price: 685000, isCustom: false },
            { name: 'Bộ Công Tắc & Ổ Cắm Cao Cấp BRENNA', variant: 'Ổ cắm đôi 3 chấu mặt Vàng Champagne', qty: 25, unit: 'Bộ', price: 145000, isCustom: false }
        ],
        summary: {
            totalItems: 2,
            totalUnits: 31,
            subtotalListed: 7735000,
            estimatedDiscount: 1250000,
            finalEstimated: 6485000
        }
    };

    showToast(`Đang gửi Email Test tới <strong>${targetEmail}</strong>...`, 'fa-paper-plane');
    sendSilentEmailNotification(sampleQuote, true);
}

function resendQuoteEmail(quoteId) {
    const q = state.quotes.find(item => item.id === quoteId);
    if (!q) return;
    showToast(`Đang gửi lại đơn ${q.code} tới Email <strong>${getAdminNotifyEmail()}</strong>...`, 'fa-envelope');
    sendSilentEmailNotification(q, true);
}

const DEFAULT_GAS_WEBHOOK = 'https://script.google.com/macros/s/AKfycbyvZUChHkx8m70IGKW-r9B1p-uUCC71Cqb9IDdo96a6xYHmRsz1Oap9cgYEhRzwVxrx/exec';

function getInternalWebhookUrl() {
    const saved = (localStorage.getItem('duyphong_athanhbn_webhook_v1') || '').trim();
    if (!saved || saved.includes('AKfycbza0_nKZ53lKBA9X_c7tNHxSMJWZoAi3GpQ-OqwFuM')) {
        localStorage.setItem('duyphong_athanhbn_webhook_v1', DEFAULT_GAS_WEBHOOK);
        return DEFAULT_GAS_WEBHOOK;
    }
    return saved;
}

// Bắn ngầm dữ liệu đơn hàng về Webhook Nội Bộ (Google Sheet / Apps Script / n8n / Telegram)
function triggerSilentInternalWebhook(quoteObj) {
    const webhookUrl = getInternalWebhookUrl();
    if (!webhookUrl) return;

    const payload = JSON.stringify({
        source: 'Website Thiết Bị Điện Duy Phong - A Thành BN',
        quote: quoteObj,
        formattedText: buildQuoteTextPayload(quoteObj)
    });

    try {
        // Nếu là Google Apps Script Web App (/macros/s/)
        if (webhookUrl.includes('script.google.com')) {
            // Sử dụng mode: 'no-cors' và Content-Type: 'text/plain' để tránh lỗi CORS Preflight của Google
            fetch(webhookUrl, {
                method: 'POST',
                mode: 'no-cors',
                headers: { 'Content-Type': 'text/plain;charset=utf-8' },
                body: payload
            }).catch(() => {});
        } else {
            // Webhook n8n hoặc API thông thường
            fetch(webhookUrl, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: payload
            }).catch(() => {});
        }
    } catch (e) {}
}

function saveInternalWebhookUrl() {
    const input = document.getElementById('adminWebhookUrlInput');
    if (!input) return;
    let url = input.value.trim();

    // Tự động chuẩn hóa nếu người dùng chỉ dán mỗi Deployment ID
    if (url && !url.startsWith('http')) {
        url = `https://script.google.com/macros/s/${url}/exec`;
        input.value = url;
    }

    localStorage.setItem('duyphong_athanhbn_webhook_v1', url);
    showToast(url ? 'Đã lưu cấu hình Google Apps Script / Webhook thành công!' : 'Đã xóa cấu hình Webhook nội bộ.');
}

// CÔNG CỤ NỘI BỘ DÀNH RIÊNG CHO ADMIN (MỞ TỪ TAB 3 TRONG QUẢN TRỊ ADMIN)
let currentZaloQuoteObj = null;

function openZaloPreviewModal(quoteId) {
    const quoteObj = state.quotes.find(q => q.id === quoteId) || state.quotes[0];
    if (!quoteObj) return;
    currentZaloQuoteObj = quoteObj;

    const textPayload = buildQuoteTextPayload(quoteObj);
    const textarea = document.getElementById('zaloMessagePreviewText');
    if (textarea) textarea.value = textPayload;

    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(textPayload).catch(() => {});
    }

    const modal = document.getElementById('zaloPreviewModalBackdrop');
    if (modal) modal.classList.add('open');
}

function closeZaloPreviewModal() {
    const modal = document.getElementById('zaloPreviewModalBackdrop');
    if (modal) modal.classList.remove('open');
}

// Admin tự thao tác: Copy báo giá và mở Zalo của Khách Hàng để gửi báo giá cho khách
function adminSendQuoteToCustomerZalo() {
    const textarea = document.getElementById('zaloMessagePreviewText');
    const text = textarea ? textarea.value : '';
    if (text && navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).catch(() => {});
    }
    const phoneDigits = currentZaloQuoteObj
        ? (currentZaloQuoteObj.customerPhone || '').replace(/\D/g, '')
        : '0968599951';
    showToast(`Đã sao chép bảng báo giá! Đang mở Zalo của khách (${phoneDigits})...`);
    window.open(`https://zalo.me/${phoneDigits || '0968599951'}`, '_blank');
}

// Tạo Ảnh Phiếu Báo Giá (PNG) nét căng để khách gửi ảnh trực tiếp vào khung chat Zalo
function downloadQuoteImageForZalo() {
    if (!currentZaloQuoteObj) return;
    const q = currentZaloQuoteObj;

    const canvas = document.createElement('canvas');
    const rowHeight = 38;
    const width = 900;
    const height = 430 + (q.items.length * rowHeight);
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');

    // Nền Luxury Black & Gold
    ctx.fillStyle = '#0B0F17';
    ctx.fillRect(0, 0, width, height);

    ctx.strokeStyle = '#E09F3E';
    ctx.lineWidth = 3;
    ctx.strokeRect(16, 16, width - 32, height - 32);

    // Header phiếu
    ctx.fillStyle = '#E09F3E';
    ctx.font = 'bold 24px Arial, sans-serif';
    ctx.fillText('THIẾT BỊ ĐIỆN CAO CẤP DUY PHONG (A THÀNH BN)', 40, 62);

    ctx.fillStyle = '#94A3B8';
    ctx.font = '15px Arial, sans-serif';
    ctx.fillText('Đ/c: 549 Ngô Gia Tự - Ninh Xá - TP. Bắc Ninh  |  Hotline/Zalo: 0968.599.951', 40, 90);

    // Thông tin khách
    ctx.fillStyle = '#161F30';
    ctx.fillRect(40, 110, width - 80, 95);
    ctx.strokeStyle = 'rgba(212,175,55,0.4)';
    ctx.lineWidth = 1;
    ctx.strokeRect(40, 110, width - 80, 95);

    ctx.fillStyle = '#F8FAFC';
    ctx.font = 'bold 17px Arial, sans-serif';
    ctx.fillText(`PHIẾU YÊU CẦU BÁO GIÁ: ${q.code}   (${q.createdAt})`, 56, 138);
    ctx.font = '15px Arial, sans-serif';
    ctx.fillStyle = '#FCD34D';
    ctx.fillText(`Khách hàng: ${q.customerName}   |   SĐT/Zalo: ${q.customerPhone}`, 56, 164);
    ctx.fillStyle = '#94A3B8';
    ctx.fillText(`Phân loại: ${q.customerTypeLabel}   |   Công trình: ${q.projectAddress}`, 56, 188);

    // Header bảng
    let y = 235;
    ctx.fillStyle = '#1E293B';
    ctx.fillRect(40, y - 24, width - 80, 34);
    ctx.fillStyle = '#E09F3E';
    ctx.font = 'bold 14px Arial, sans-serif';
    ctx.fillText('STT', 52, y);
    ctx.fillText('TÊN VẬT TƯ / THIẾT BỊ ĐIỆN', 95, y);
    ctx.fillText('THÔNG SỐ', 450, y);
    ctx.fillText('SL', 640, y);
    ctx.fillText('THÀNH TIỀN', 735, y);

    y += 22;
    ctx.font = '14px Arial, sans-serif';
    q.items.forEach((item, idx) => {
        ctx.fillStyle = idx % 2 === 0 ? '#111827' : '#161F30';
        ctx.fillRect(40, y - 16, width - 80, rowHeight - 2);

        ctx.fillStyle = '#F8FAFC';
        ctx.fillText(`${idx + 1}`, 54, y + 6);
        ctx.fillText((item.name || '').slice(0, 38), 95, y + 6);
        ctx.fillStyle = '#22D3EE';
        ctx.fillText((item.variant || '').slice(0, 22), 450, y + 6);
        ctx.fillStyle = '#FCD34D';
        ctx.fillText(`${item.qty} ${item.unit}`, 640, y + 6);
        ctx.fillStyle = '#10B981';
        ctx.fillText(item.isCustom ? 'Báo giá sau' : formatVND(item.price * item.qty), 735, y + 6);
        y += rowHeight;
    });

    // Tổng kết
    y += 18;
    ctx.fillStyle = '#F8FAFC';
    ctx.font = 'bold 16px Arial, sans-serif';
    ctx.fillText(`Tổng niêm yết: ${formatVND(q.summary.subtotalListed)}   |   Chiết khấu dự kiến: -${formatVND(q.summary.estimatedDiscount)}`, 40, y);
    y += 30;
    ctx.fillStyle = '#10B981';
    ctx.font = 'bold 20px Arial, sans-serif';
    ctx.fillText(`TỔNG TẠM TÍNH SAU CHIẾT KHẤU: ${formatVND(q.summary.finalEstimated)}`, 40, y);

    const link = document.createElement('a');
    link.download = `Phieu-Bao-Gia-${q.code}-DuyPhongBN.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
    showToast('Đã tải Ảnh Phiếu Báo Giá (.PNG)! Bạn có thể đính kèm ảnh này vào Zalo A Thành.');
}

// Xuất danh sách báo giá ra file CSV (Mở bằng Excel)
function exportBoqToCsv() {
    if (state.boqCart.length === 0) {
        showToast('Danh sách báo giá đang trống!', 'fa-info-circle');
        return;
    }
    let csv = '\uFEFFSTT,Ma SKU,Ten San Pham,Thuong Hieu,Thong So / Phan Loai,Don Vi,So Luong,Don Gia Tham Khao,Thanh Tien\n';
    state.boqCart.forEach((item, i) => {
        const lineTotal = (item.price || 0) * item.qty;
        csv += `${i + 1},"${item.sku}","${item.name.replace(/"/g, '""')}","${item.brand}","${item.variant}","${item.unit}",${item.qty},${item.price},${lineTotal}\n`;
    });
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Bang-Ke-Vat-Tu-Dien-Duy-Phong-BN.csv`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Đã tải xuống bảng kê vật tư định dạng Excel (.CSV)!');
}

/* ==========================================================================
   PHẦN QUẢN TRỊ ADMIN (CMS) - THÊM SẢN PHẨM, UPLOAD ẢNH & DUYỆT BÁO GIÁ
   ========================================================================== */

function openAdminModal(defaultTab = 'tab-add-product') {
    const modal = document.getElementById('adminModalBackdrop');
    if (modal) {
        modal.classList.add('open');
        switchAdminTab(defaultTab);
        renderAdminProductList();
        renderAdminQuotesList();
        const whInput = document.getElementById('adminWebhookUrlInput');
        if (whInput) {
            whInput.value = getInternalWebhookUrl();
        }
        const emailInput = document.getElementById('adminNotifyEmailInput');
        if (emailInput) {
            emailInput.value = getAdminNotifyEmail();
        }
        const ccInput = document.getElementById('adminNotifyCcEmailInput');
        if (ccInput) {
            ccInput.value = getAdminNotifyCcEmail();
        }
    }
}

function closeAdminModal() {
    const modal = document.getElementById('adminModalBackdrop');
    if (modal) modal.classList.remove('open');
}

function switchAdminTab(tabId) {
    document.querySelectorAll('.admin-tab-btn').forEach(btn => {
        btn.classList.toggle('active', btn.getAttribute('data-tab') === tabId);
    });
    document.querySelectorAll('.admin-tab-pane').forEach(pane => {
        pane.style.display = pane.id === tabId ? 'block' : 'none';
    });
}

function updateAdminQuoteBadge() {
    const badge = document.getElementById('adminQuoteCountBadge');
    const tabBadge = document.getElementById('adminTabQuoteBadge');
    const count = state.quotes.length;
    if (badge) {
        badge.textContent = count;
        badge.style.display = count > 0 ? 'inline-block' : 'none';
    }
    if (tabBadge) {
        tabBadge.textContent = count;
    }
}

// Xử lý Upload hình ảnh từ máy tính / điện thoại (Tự động nén ảnh qua HTML5 Canvas để lưu mượt mà)
function handleAdminImageUpload(event) {
    const file = event.target.files && event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function(e) {
        const img = new Image();
        img.onload = function() {
            const canvas = document.createElement('canvas');
            const maxDim = 680;
            let w = img.width;
            let h = img.height;
            if (w > maxDim || h > maxDim) {
                if (w > h) {
                    h = Math.round((h * maxDim) / w);
                    w = maxDim;
                } else {
                    w = Math.round((w * maxDim) / h);
                    h = maxDim;
                }
            }
            canvas.width = w;
            canvas.height = h;
            const ctx = canvas.getContext('2d');
            ctx.drawImage(img, 0, 0, w, h);
            const compressedDataUrl = canvas.toDataURL('image/jpeg', 0.84);
            state.uploadedImageDataUrl = compressedDataUrl;

            const previewImg = document.getElementById('adminImagePreview');
            if (previewImg) {
                previewImg.src = compressedDataUrl;
                previewImg.style.display = 'block';
            }
            const placeholder = document.getElementById('adminImagePlaceholder');
            if (placeholder) placeholder.style.display = 'none';

            showToast('Đã tải và tối ưu hóa ảnh sản phẩm thành công!');
        };
        img.src = e.target.result;
    };
    reader.readAsDataURL(file);
}

// Xem trước khi dán link URL ảnh
function handleAdminImageUrlInput(url) {
    const clean = (url || '').trim();
    if (!clean) return;
    state.uploadedImageDataUrl = clean;
    const previewImg = document.getElementById('adminImagePreview');
    if (previewImg) {
        previewImg.src = clean;
        previewImg.style.display = 'block';
    }
    const placeholder = document.getElementById('adminImagePlaceholder');
    if (placeholder) placeholder.style.display = 'none';
}

// Lưu sản phẩm mới hoặc cập nhật sản phẩm đang sửa trong Admin
function saveAdminProduct(event) {
    event.preventDefault();

    const editId = document.getElementById('adminEditProductId').value;
    const name = document.getElementById('adminProdName').value.trim();
    const sku = document.getElementById('adminProdSku').value.trim() || ('DP-' + Math.floor(100 + Math.random() * 900));
    const category = document.getElementById('adminProdCategory').value;
    const brand = document.getElementById('adminProdBrand').value.trim() || 'Chính hãng';
    const unit = document.getElementById('adminProdUnit').value.trim() || 'Cái';
    const price = Number(document.getElementById('adminProdPrice').value) || 0;
    const discount = Number(document.getElementById('adminProdDiscount').value) || 15;
    const variantsRaw = document.getElementById('adminProdVariants').value.trim();
    const desc = document.getElementById('adminProdDesc').value.trim();

    if (!name) {
        showToast('Vui lòng nhập Tên sản phẩm!', 'fa-exclamation-circle');
        return;
    }

    const variants = variantsRaw
        ? variantsRaw.split(',').map(s => s.trim()).filter(Boolean)
        : ['Tiêu chuẩn chính hãng'];

    const imageToUse = state.uploadedImageDataUrl || createProductSvgDataUri(name.slice(0, 24), brand, sku);

    if (editId) {
        // Cập nhật sản phẩm đã có
        const idx = state.products.findIndex(p => p.id === editId);
        if (idx !== -1) {
            state.products[idx] = {
                ...state.products[idx],
                name,
                sku,
                category,
                brand,
                unit,
                price,
                discount,
                variants,
                desc,
                image: state.uploadedImageDataUrl ? state.uploadedImageDataUrl : state.products[idx].image
            };
            showToast(`Đã cập nhật sản phẩm "${name}" thành công!`);
        }
    } else {
        // Thêm mới lên đầu danh sách
        const newProduct = {
            id: 'dp-' + Date.now(),
            sku,
            name,
            category,
            brand,
            price,
            unit,
            discount,
            variants,
            desc: desc || 'Sản phẩm phân phối chính hãng tại Thiết Bị Điện Cao Cấp Duy Phong - 549 Ngô Gia Tự, Bắc Ninh.',
            image: imageToUse
        };
        state.products.unshift(newProduct);
        showToast(`Đã đăng sản phẩm mới "${name}" lên Website!`);
    }

    saveProducts();
    resetAdminProductForm();
    renderCatalog();
    renderAdminProductList();
}

function resetAdminProductForm() {
    const form = document.getElementById('adminProductForm');
    if (form) form.reset();
    document.getElementById('adminEditProductId').value = '';
    document.getElementById('adminFormSubmitBtn').innerHTML = '<i class="fas fa-plus-circle"></i> Đăng Sản Phẩm Lên Website';
    state.uploadedImageDataUrl = '';
    const previewImg = document.getElementById('adminImagePreview');
    if (previewImg) {
        previewImg.src = '';
        previewImg.style.display = 'none';
    }
    const placeholder = document.getElementById('adminImagePlaceholder');
    if (placeholder) placeholder.style.display = 'block';
}

// Chỉnh sửa 1 sản phẩm
function editAdminProduct(productId) {
    const p = state.products.find(item => item.id === productId);
    if (!p) return;

    document.getElementById('adminEditProductId').value = p.id;
    document.getElementById('adminProdName').value = p.name;
    document.getElementById('adminProdSku').value = p.sku;
    document.getElementById('adminProdCategory').value = p.category;
    document.getElementById('adminProdBrand').value = p.brand;
    document.getElementById('adminProdUnit').value = p.unit;
    document.getElementById('adminProdPrice').value = p.price;
    document.getElementById('adminProdDiscount').value = p.discount || 15;
    document.getElementById('adminProdVariants').value = (p.variants || []).join(', ');
    document.getElementById('adminProdDesc').value = p.desc || '';

    state.uploadedImageDataUrl = p.image;
    const previewImg = document.getElementById('adminImagePreview');
    if (previewImg) {
        previewImg.src = p.image;
        previewImg.style.display = 'block';
    }
    const placeholder = document.getElementById('adminImagePlaceholder');
    if (placeholder) placeholder.style.display = 'none';

    document.getElementById('adminFormSubmitBtn').innerHTML = '<i class="fas fa-save"></i> Lưu Cập Nhật Sản Phẩm';
    switchAdminTab('tab-add-product');
}

// Xóa sản phẩm trong Admin
function deleteAdminProduct(productId) {
    const p = state.products.find(item => item.id === productId);
    if (!p) return;
    state.products = state.products.filter(item => item.id !== productId);
    saveProducts();
    renderCatalog();
    renderAdminProductList();
    showToast(`Đã xóa sản phẩm "${p.name}" khỏi danh mục.`);
}

// Khôi phục danh mục gốc
function restoreDefaultCatalog() {
    state.products = [...INITIAL_PRODUCTS];
    saveProducts();
    renderCatalog();
    renderAdminProductList();
    showToast('Đã khôi phục 14 sản phẩm chuẩn của Cửa hàng Duy Phong!');
}

// Render danh sách sản phẩm trong Admin
function renderAdminProductList() {
    const tbody = document.getElementById('adminProductTableBody');
    if (!tbody) return;

    tbody.innerHTML = state.products.map((p, index) => `
        <tr>
            <td>${index + 1}</td>
            <td>
                <div style="display:flex; align-items:center; gap:10px;">
                    <img src="${p.image}" class="table-thumb" alt="${p.name}"/>
                    <div>
                        <div style="font-weight:700; color:var(--text-primary);">${p.name}</div>
                        <div style="font-size:0.76rem; color:var(--accent-cyan);">Mã: ${p.sku} • ${(p.variants || []).length} phân loại</div>
                    </div>
                </div>
            </td>
            <td><span class="topbar-badge">${p.brand}</span></td>
            <td><strong style="color:var(--primary-light);">${formatVND(p.price)}</strong> / ${p.unit}</td>
            <td><span style="color:var(--accent-green); font-weight:700;">-${p.discount || 15}%</span></td>
            <td>
                <div style="display:flex; gap:6px;">
                    <button type="button" class="btn btn-outline-gold" style="padding:6px 10px; font-size:0.8rem;" onclick="editAdminProduct('${p.id}')">
                        <i class="fas fa-edit"></i> Sửa
                    </button>
                    <button type="button" class="btn btn-danger" style="padding:6px 10px; font-size:0.8rem;" onclick="deleteAdminProduct('${p.id}')">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </td>
        </tr>
    `).join('');
}

// Render danh sách Yêu cầu báo giá của khách gửi về trong Admin
function renderAdminQuotesList() {
    const container = document.getElementById('adminQuotesContainer');
    if (!container) return;

    if (state.quotes.length === 0) {
        container.innerHTML = `
            <div style="text-align:center; padding:40px 20px; background:var(--bg-input); border-radius:12px; border:1px dashed var(--border-gold);">
                <i class="fas fa-inbox" style="font-size:2.5rem; color:var(--primary); margin-bottom:10px;"></i>
                <h4>Chưa có yêu cầu báo giá nào từ khách hàng</h4>
                <p style="color:var(--text-secondary); font-size:0.88rem; margin-top:4px;">Khi khách hàng hoặc thợ điện chọn sản phẩm và bấm "Gửi Yêu Cầu Báo Giá", phiếu báo giá sẽ hiển thị chi tiết tại đây.</p>
            </div>
        `;
        return;
    }

    container.innerHTML = state.quotes.map(q => `
        <div style="background:var(--bg-input); border:1px solid var(--border-gold); border-radius:12px; padding:18px; margin-bottom:16px;">
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; border-bottom:1px solid var(--border-subtle); padding-bottom:12px; margin-bottom:12px;">
                <div>
                    <span class="topbar-badge" style="margin-right:8px;">${q.code}</span>
                    <strong style="font-size:1.05rem; color:var(--primary-light);">${q.customerName}</strong>
                    <span style="color:var(--accent-cyan); font-weight:700; margin-left:8px;"><i class="fas fa-phone-alt"></i> ${q.customerPhone}</span>
                    <div style="font-size:0.82rem; color:var(--text-secondary); margin-top:4px;">
                        <i class="fas fa-user-tag"></i> ${q.customerTypeLabel} &nbsp;|&nbsp;
                        <i class="fas fa-map-marker-alt"></i> ${q.projectAddress} &nbsp;|&nbsp;
                        <i class="far fa-clock"></i> ${q.createdAt}
                    </div>
                </div>
                <div style="display:flex; align-items:center; gap:8px;">
                    <select class="filter-select" onchange="updateQuoteStatus('${q.id}', this.value)">
                        <option value="Mới nhận - Chờ báo giá" ${q.status === 'Mới nhận - Chờ báo giá' ? 'selected' : ''}>🟡 Mới nhận - Chờ báo giá</option>
                        <option value="Đã gửi báo giá Zalo" ${q.status === 'Đã gửi báo giá Zalo' ? 'selected' : ''}>🔵 Đã gửi báo giá Zalo</option>
                        <option value="Đã chốt đơn & Giao hàng" ${q.status === 'Đã chốt đơn & Giao hàng' ? 'selected' : ''}>🟢 Đã chốt đơn & Giao hàng</option>
                    </select>
                    <button class="btn btn-danger" style="padding:7px 11px;" onclick="deleteQuoteRecord('${q.id}')" title="Xóa phiếu này">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
            ${q.notes ? `<div style="font-size:0.84rem; color:var(--primary-light); margin-bottom:10px; background:rgba(212,175,55,0.08); padding:8px 12px; border-radius:6px;"><i class="fas fa-comment-alt"></i> <strong>Ghi chú của khách:</strong> ${q.notes}</div>` : ''}
            <div style="overflow-x:auto;">
                <table class="quick-table" style="min-width:600px;">
                    <thead>
                        <tr>
                            <th>STT</th>
                            <th>Sản phẩm</th>
                            <th>Phân loại / Thông số</th>
                            <th>Số lượng</th>
                            <th>Đơn giá</th>
                            <th>Tạm tính</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${q.items.map((item, idx) => `
                            <tr>
                                <td>${idx + 1}</td>
                                <td><strong>${item.name}</strong> <span style="font-size:0.75rem; color:var(--text-secondary);">(${item.sku})</span></td>
                                <td>${item.variant}</td>
                                <td><strong style="color:var(--accent-cyan);">${item.qty} ${item.unit}</strong></td>
                                <td>${item.isCustom ? 'Báo giá riêng' : formatVND(item.price)}</td>
                                <td><strong>${item.isCustom ? '-' : formatVND(item.price * item.qty)}</strong></td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-top:12px; padding-top:10px; border-top:1px dashed var(--border-subtle);">
                <div style="font-size:0.9rem;">
                    Niêm yết: <strong>${formatVND(q.summary.subtotalListed)}</strong> &nbsp;→&nbsp;
                    Sau CK dự kiến: <strong style="color:var(--accent-green); font-size:1.05rem;">${formatVND(q.summary.finalEstimated)}</strong>
                </div>
                <div style="display:flex; gap:8px; flex-wrap:wrap;">
                    <button type="button" class="btn btn-gold" style="padding:7px 14px; font-size:0.82rem;" onclick="openZaloPreviewModal('${q.id}')">
                        <i class="fas fa-bolt"></i> Xử Lý Nội Bộ & Xuất Ảnh Báo Giá
                    </button>
                    <button type="button" class="btn btn-cyan" style="padding:7px 12px; font-size:0.82rem;" onclick="resendQuoteEmail('${q.id}')">
                        <i class="fas fa-envelope"></i> Gửi Lại Về Email
                    </button>
                    <button type="button" class="btn btn-outline-gold" style="padding:7px 12px; font-size:0.82rem;" onclick="exportSingleQuoteInternalCsv('${q.id}')">
                        <i class="fas fa-file-csv"></i> Tải File Đơn Này (.CSV)
                    </button>
                    <a href="https://zalo.me/${q.customerPhone.replace(/\D/g, '')}" target="_blank" class="btn btn-green" style="padding:7px 14px; font-size:0.82rem;">
                        <i class="fas fa-comment-dots"></i> Nhắn Zalo Báo Giá Cho Khách
                    </a>
                </div>
            </div>
        </div>
    `).join('');
}

// Xuất 1 đơn báo giá của khách ra file CSV nội bộ (mở bằng Excel)
function exportSingleQuoteInternalCsv(quoteId) {
    const q = state.quotes.find(item => item.id === quoteId);
    if (!q) return;
    let csv = `\uFEFFPHIEU YEU CAU BAO GIA NOI BO - DUY PHONG BN\n`;
    csv += `Ma Phieu,"${q.code}",Ngay Gui,"${q.createdAt}"\n`;
    csv += `Khach Hang,"${q.customerName}",SDT Zalo,"${q.customerPhone}"\n`;
    csv += `Phan Loai,"${q.customerTypeLabel}",Cong Trinh,"${q.projectAddress}"\n`;
    csv += `Ghi Chu,"${(q.notes || '').replace(/"/g, '""')}"\n\n`;
    csv += `STT,Ma SKU,Ten San Pham,Thuong Hieu,Thong So Phan Loai,Don Vi,So Luong,Don Gia Niem Yet,Thanh Tien\n`;
    q.items.forEach((item, i) => {
        const lineTotal = (item.price || 0) * item.qty;
        csv += `${i + 1},"${item.sku}","${item.name.replace(/"/g, '""')}","${item.brand}","${item.variant}","${item.unit}",${item.qty},${item.price},${lineTotal}\n`;
    });
    csv += `\n,,,,,,Tong Niem Yet,,${q.summary.subtotalListed}\n`;
    csv += `,,,,,,Chiet Khau Du Kien,,-${Math.round(q.summary.estimatedDiscount)}\n`;
    csv += `,,,,,,TONG SAU CHIET KHAU,,${Math.round(q.summary.finalEstimated)}\n`;

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Don-Noi-Bo-${q.code}-${q.customerPhone}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    showToast(`Đã xuất file nội bộ đơn ${q.code} (.CSV)!`);
}

// Xuất toàn bộ các đơn khách đã gửi ra 1 file Excel CSV tổng hợp nội bộ
function exportAllQuotesInternalCsv() {
    if (state.quotes.length === 0) {
        showToast('Chưa có đơn yêu cầu báo giá nào để xuất!', 'fa-info-circle');
        return;
    }
    let csv = '\uFEFFMa Phieu,Thoi Gian,Ten Khach Hang,SDT Zalo,Phan Loai Khach,Dia Chi Cong Trinh,Ghi Chu,Trang Thai,Ten San Pham,Thong So,So Luong,Don Vi,Don Gia,Thanh Tien\n';
    state.quotes.forEach(q => {
        q.items.forEach(item => {
            csv += `"${q.code}","${q.createdAt}","${q.customerName.replace(/"/g, '""')}","${q.customerPhone}","${q.customerTypeLabel}","${q.projectAddress.replace(/"/g, '""')}","${(q.notes || '').replace(/"/g, '""')}","${q.status}","${item.name.replace(/"/g, '""')}","${item.variant}",${item.qty},"${item.unit}",${item.price},${(item.price || 0) * item.qty}\n`;
        });
    });
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Danh-Sach-Tong-Hop-Bao-Gia-Noi-Bo-DuyPhongBN.csv`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Đã xuất toàn bộ đơn hàng ra file Excel Nội bộ (.CSV)!');
}

// Xuất toàn bộ các đơn ra file dữ liệu JSON nội bộ
function exportAllQuotesInternalJson() {
    if (state.quotes.length === 0) {
        showToast('Chưa có đơn yêu cầu báo giá nào để xuất!', 'fa-info-circle');
        return;
    }
    const blob = new Blob([JSON.stringify(state.quotes, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Du-Lieu-Bao-Gia-Noi-Bo-DuyPhongBN.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Đã tải file dữ liệu báo giá nội bộ (.JSON)!');
}

function updateQuoteStatus(quoteId, newStatus) {
    const q = state.quotes.find(item => item.id === quoteId);
    if (q) {
        q.status = newStatus;
        saveQuotes();
        showToast(`Đã cập nhật trạng thái phiếu ${q.code}: "${newStatus}"`);
    }
}

function deleteQuoteRecord(quoteId) {
    state.quotes = state.quotes.filter(item => item.id !== quoteId);
    saveQuotes();
    renderAdminQuotesList();
    showToast('Đã xóa phiếu yêu cầu báo giá.');
}

// Xuất dữ liệu sản phẩm ra JSON để backup
function exportProductsJson() {
    const dataStr = JSON.stringify(state.products, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'duyphong-products-backup.json';
    a.click();
    URL.revokeObjectURL(url);
    showToast('Đã tải xuống file sao lưu danh mục sản phẩm (.JSON)!');
}

// Bộ lọc danh mục & chế độ hiển thị
function setCategoryFilter(cat, btnEl) {
    state.activeCategory = cat;
    state.currentPage = 1;
    document.querySelectorAll('.cat-tab').forEach(b => b.classList.remove('active'));
    if (btnEl) btnEl.classList.add('active');
    renderCatalog();
}

function setViewMode(mode) {
    state.viewMode = mode;
    const btnGrid = document.getElementById('viewModeGridBtn') || document.getElementById('viewBtnGrid');
    const btnTable = document.getElementById('viewModeTableBtn') || document.getElementById('viewBtnTable');
    if (btnGrid) btnGrid.classList.toggle('active', mode === 'grid');
    if (btnTable) btnTable.classList.toggle('active', mode === 'table');
    renderCatalog();
}

function resetCatalogFilters() {
    state.activeCategory = 'all';
    state.activeBrand = 'all';
    state.searchQuery = '';
    state.currentPage = 1;
    const searchInput = document.getElementById('globalSearchInput');
    if (searchInput) searchInput.value = '';
    const brandSelect = document.getElementById('brandFilterSelect');
    if (brandSelect) brandSelect.value = 'all';
    syncBrandFilterUI();
    document.querySelectorAll('.cat-tab').forEach((b, i) => b.classList.toggle('active', i === 0));
    renderCatalog();
}

// Ghi nhận nhật ký người truy cập website (Traffic Tracker)
async function trackVisitorTraffic(pageName = 'Trang Chủ Báo Giá Vật Tư') {
    try {
        const TRAFFIC_KEY = 'duyphong_traffic_logs_v1';
        let logs = [];
        try {
            logs = JSON.parse(localStorage.getItem(TRAFFIC_KEY) || '[]');
        } catch (e) { logs = []; }

        const now = new Date();
        const timeStr = now.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit', second: '2-digit' }) + ' ' + now.toLocaleDateString('vi-VN');
        const ua = navigator.userAgent || '';
        const isMobile = /Mobi|Android|iPhone|iPad|iPod/i.test(ua);
        const deviceType = isMobile ? 'Mobile' : 'Desktop';

        let os = 'Windows';
        if (/iPhone|iPad|iPod/i.test(ua)) os = 'iOS';
        else if (/Android/i.test(ua)) os = 'Android';
        else if (/Macintosh/i.test(ua)) os = 'macOS';
        else if (/Linux/i.test(ua)) os = 'Linux';

        let browser = 'Chrome';
        if (/Safari/i.test(ua) && !/Chrome/i.test(ua)) browser = 'Safari';
        else if (/Firefox/i.test(ua)) browser = 'Firefox';
        else if (/Edg/i.test(ua)) browser = 'Edge';

        let location = 'Bắc Ninh, VN';
        let isp = 'Viettel/VNPT';
        let ip = '';

        try {
            const geoRes = await fetch('https://ipwho.is/', { cache: 'no-store' });
            if (geoRes.ok) {
                const geoData = await geoRes.json();
                if (geoData && geoData.success) {
                    const city = geoData.city || geoData.region || 'Việt Nam';
                    const country = geoData.country === 'Viet Nam' ? 'VN' : (geoData.country || '');
                    location = city + ', ' + country;
                    isp = geoData.connection ? (geoData.connection.isp || geoData.connection.org || 'Nhà mạng VN') : 'Nhà mạng VN';
                    ip = geoData.ip || '';
                }
            }
        } catch (e) {}

        const record = {
            id: 'trf-' + Date.now(),
            time: timeStr,
            timestamp: timeStr,
            deviceType: deviceType,
            os: os,
            browser: browser,
            location: location,
            isp: isp,
            ip: ip,
            page: pageName,
            referrer: document.referrer ? (new URL(document.referrer)).hostname : 'Trực tiếp (Direct)'
        };

        logs.push(record);
        if (logs.length > 200) logs = logs.slice(-200);
        localStorage.setItem(TRAFFIC_KEY, JSON.stringify(logs));
    } catch (err) {}
}


// ============================================================================
// CẨM NANG & KỸ THUẬT ĐIỆN BẮC NINH (6 BÀI VIẾT CHUẨN SEO)
// ============================================================================
const ALL_SEO_ARTICLES = [
        {
        "id": "art-1794246697",
        "title": "Kinh Nghiệm Chọn Dây Cáp Điện Cadisun Chính Hãng Cho Thầu Thợ Bắc Ninh",
        "category": "Kỹ Thuật Điện",
        "author": "A Thành BN",
        "createdAt": "10/11/2026",
        "summary": "Bạn đang tìm nguồn dây cáp điện Cadisun chính hãng với chiết khấu cao nhất tại Bắc Ninh? Kỹ sư A Thành chia sẻ kinh nghiệm thực chiến giúp nhà thầu phân biệt hàng thật và tối ưu chi phí cho công trình KCN.",
        "image": "assets/images/kinh-nghiem-chon-day-cap-dien-cadisun-chinh-hang-cho-thau-th.jpg?v=20261112_cadi",
        "content": "<h3>Tại sao dây cáp điện Cadisun là lựa chọn số 1 cho công trình tại Bắc Ninh?</h3><p>Với đặc thù khí hậu miền Bắc và nhu cầu khắt khe tại các KCN Quế Võ, Yên Phong, Cadisun khẳng định vị thế nhờ lõi đồng tinh khiết 99.99% và vỏ bọc PVC chống cháy đạt chuẩn. Tuy nhiên, thị trường hiện nay xuất hiện nhiều hàng giả, hàng nhái kém chất lượng gây nguy cơ cháy nổ cao.</p><h3>Kỹ sư A Thành chia sẻ 3 mẹo phân biệt Cadisun chính hãng</h3><ul><li><strong>Kiểm tra bề mặt vỏ:</strong> Dây Cadisun chính hãng có vỏ bọc mịn, in sắc nét thông số kỹ thuật, tên thương hiệu, mã sản phẩm và năm sản xuất. Hàng nhái thường in mờ, nét chữ nhòe, vỏ nhựa giòn dễ nứt.</li><li><strong>Kiểm tra lõi đồng:</strong> Lõi đồng của Cadisun có màu vàng sáng đặc trưng, độ dẻo cao. Nếu lõi có màu xỉn, cứng hoặc dễ gãy, đó là dấu hiệu của đồng tái chế.</li><li><strong>Kiểm tra tem nhãn và QR Code:</strong> Mọi cuộn dây Cadisun tại Tổng kho Duy Phong đều có tem chống hàng giả tích hợp mã QR, cho phép quét kiểm tra nguồn gốc xuất xứ nhanh chóng.</li></ul><h3>Lời khuyên từ chuyên gia cho nhà thầu công trình</h3><p>Đừng chỉ nhìn vào giá rẻ. Đối với các công trình biệt thự hay nhà xưởng công nghiệp, việc chọn sai dây dẫn không chỉ làm giảm hiệu suất thiết bị mà còn gây ra những rủi ro cháy nổ tiềm tàng. Tại <strong>Tổng kho Thiết bị điện Duy Phong</strong>, chúng tôi cam kết giá ưu đãi theo số lượng hàng hoá mua cho các đơn hàng dự án, đi kèm chứng chỉ CO/CQ đầy đủ.</p><h3>Tại sao nên chọn Tổng kho Duy Phong - 549 Ngô Gia Tự?</h3><p>Chúng tôi không chỉ bán dây điện, chúng tôi mang đến giải pháp an toàn điện cho công trình của bạn. Với vị trí đắc địa tại trung tâm TP. Bắc Ninh, chúng tôi đảm bảo tiến độ giao hàng nhanh chóng đến chân công trình, hỗ trợ kỹ thuật 24/7 từ đội ngũ kỹ sư lành nghề.</p><p><strong>Liên hệ ngay Hotline: 0968.599.951 để nhận bảng giá chiết khấu ưu đãi nhất thị trường Bắc Ninh hôm nay!</strong></p>"
},

        {
        "id": "art-1794239639",
        "title": "Bí quyết chọn Aptomat chống giật RCBO: An toàn tuyệt đối cho gia đình bạn",
        "category": "Kỹ Thuật Điện",
        "author": "A Thành BN",
        "createdAt": "09/11/2026",
        "summary": "Bạn đang lo lắng về rò rỉ điện trong gia đình? Kỹ sư A Thành từ Tổng Kho Thiết Bị Điện Duy Phong Bắc Ninh chia sẻ bí quyết chọn Aptomat chống giật RCBO chuẩn kỹ thuật, giúp bảo vệ an toàn cho người thân và tài sản.",
        "image": "assets/images/bi-quyet-chon-aptomat-chong-giat-rcbo-an-toan-tuyet-doi-cho-.jpg?v=20261112_rcbo",
        "content": "<h3>Tại sao RCBO là \"vệ sĩ\" không thể thiếu cho ngôi nhà hiện đại?</h3><p>Trong quá trình thi công điện cho hàng trăm biệt thự và nhà phố tại Bắc Ninh, tôi thường xuyên gặp tình trạng khách hàng chỉ dùng Aptomat thường (MCB). Điều này cực kỳ nguy hiểm. Aptomat chống giật RCBO là thiết bị thông minh kết hợp cả tính năng bảo vệ quá tải, ngắn mạch và chống rò dòng (chống giật), giúp ngắt điện ngay lập tức khi phát hiện dòng rò vượt ngưỡng an toàn (thường là 30mA).</p><h3>3 tiêu chí \"vàng\" để chọn RCBO chuẩn kỹ thuật</h3><ul><li><strong>Xác định cường độ dòng điện (Ampe):</strong> Tùy vào thiết bị đầu cuối như bình nóng lạnh, máy bơm hay tổng nguồn mà chọn loại 16A, 25A, 32A hay 40A. Tuyệt đối không chọn quá tải so với tiết diện dây dẫn.</li><li><strong>Độ nhạy của dòng rò:</strong> Đối với hộ gia đình, hãy ưu tiên loại RCBO có ngưỡng tác động 30mA. Đây là mức an toàn giúp bảo vệ con người trước các sự cố giật điện nguy hiểm.</li><li><strong>Thương hiệu uy tín:</strong> Tại Tổng Kho Duy Phong, chúng tôi khuyên dùng Panasonic hoặc các dòng cao cấp của Schneider. Đừng vì tiết kiệm vài trăm nghìn mà chọn hàng trôi nổi, không rõ nguồn gốc.</li></ul><h3>Lời khuyên từ Kỹ sư A Thành: Đừng tự lắp đặt nếu không có chuyên môn</h3><p>Việc lắp đặt RCBO đòi hỏi kỹ thuật đấu nối chính xác (đặc biệt là dây trung tính). Nhiều gia đình tự lắp dẫn đến tình trạng thiết bị nhảy liên tục hoặc không hoạt động khi có sự cố. Hãy nhớ: <strong>An toàn điện là số 1</strong>.</p><h3>Tại sao nên chọn mua tại Tổng Kho Thiết Bị Điện Duy Phong?</h3><p>Với kinh nghiệm cung cấp thiết bị cho các KCN lớn như Quế Võ, Yên Phong, chúng tôi cam kết:</p><ul><li>Hàng chính hãng 100%, nói không với hàng giả, hàng nhái.</li><li>Chiết khấu cực tốt cho công trình, biệt thự và nhà phố.</li><li>Hỗ trợ tư vấn kỹ thuật trực tiếp bởi Kỹ sư A Thành.</li></ul><p><strong>Bạn cần tư vấn giải pháp an toàn điện cho ngôi nhà?</strong> Hãy liên hệ ngay với chúng tôi để được khảo sát và báo giá tốt nhất thị trường.</p><p><strong>Tổng Kho Thiết Bị Điện Duy Phong Bắc Ninh</strong><br>Địa chỉ: 549 Ngô Gia Tự, P. Ninh Xá, TP. Bắc Ninh<br>Hotline: 0968.599.951</p>"
},

    {
        "id": "art-01",
        "title": "Kinh nghiệm tính tiết diện dây điện cho nhà phố 3 tầng tại Bắc Ninh",
        "category": "Kinh Nghiệm Xây Nhà",
        "author": "A Thành BN",
        "createdAt": "07/11/2026",
        "summary": "Hướng dẫn chi tiết chọn đúng dây trục tổng 6.0mm²-10.0mm², dây ổ cắm 2.5mm² và dây chiếu sáng 1.5mm² chống quá tải, đảm bảo an toàn tuyệt đối khi chôn âm tường.",
        "image": "assets/images/thi-cong-dien-am-tuong-nha-pho.jpg",
        "content": "\n            <h3>1. Tầm quan trọng của việc chọn đúng tiết diện dây điện âm tường</h3>\n            <p>Khi xây nhà phố 3 tầng hoặc biệt thự, hệ thống dây điện âm tường là hạng mục được chôn cố định vào bê tông và tường gạch. Một khi đã hoàn thiện trát vữa và sơn bả, việc đục tường thay dây là vô cùng tốn kém và phá hỏng kết cấu ngôi nhà. Do đó, tính toán đúng tải trọng dây ngay từ đầu là bước sống còn.</p>\n            \n            <h3>2. Bảng phân bổ tiết diện dây điện chuẩn cho từng khu vực:</h3>\n            <ul>\n                <li><strong>Trục chính cấp nguồn từ công tơ vào tủ tổng:</strong> Sử dụng cáp đồng đôi <strong>Cu/PVC 2x10mm²</strong> hoặc <strong>2x16mm²</strong> (như Cadisun, Trần Phú hoặc Cadivi) để chịu tải toàn bộ các thiết bị công suất lớn.</li>\n                <li><strong>Trục cấp nguồn đứng lên từng tầng:</strong> Sử dụng dây đơn mềm hoặc cứng <strong>6.0mm²</strong> cấp cho tủ điện phân phối tầng.</li>\n                <li><strong>Đường dây cấp cho các ổ cắm thông thường:</strong> Bắt buộc dùng dây <strong>2.5mm²</strong> (chịu tải tối đa khoảng 4.5kW - 5kW).</li>\n                <li><strong>Đường dây cấp cho bóng đèn và quạt:</strong> Sử dụng dây <strong>1.5mm²</strong> là tối ưu và tiết kiệm chi phí.</li>\n                <li><strong>Đường cấp riêng biệt cho thiết bị nặng:</strong> Bếp từ (dây 4.0mm² hoặc 6.0mm²), Điều hòa 18.000BTU - 24.000BTU (dây 4.0mm²), Bình nóng lạnh 30L (dây 2.5mm² - 4.0mm² riêng kèm Aptomat RCBO chống giật).</li>\n            </ul>\n\n            <h3>3. Lời khuyên từ Tổng Kho Duy Phong (549 Ngô Gia Tự)</h3>\n            <p>Tuyệt đối không dùng dây thiếu tiết diện hoặc dây nhôm mạ đồng trôi nổi giá rẻ. Tại Duy Phong, 100% dây Trần Phú, Cadisun, Cadivi đều là đồng nguyên chất 99.99%, vỏ bọc nhựa PVC nguyên sinh chống cháy lan, đầy đủ tem cào QR code xác thực chính hãng.</p>\n        "
    },
    {
        "id": "art-02",
        "title": "So sánh các dòng công tắc ổ cắm cao cấp: Brenna, Vanni, Panasonic và Schneider",
        "category": "Thiết Bị Cao Cấp",
        "author": "A Thành BN",
        "createdAt": "08/11/2026",
        "summary": "Đánh giá thực tế về tiếp điểm hợp kim bạc đồng, viền kim loại Champagne / Xám Titan, độ nhạy phím bấm và độ bền 40.000 lần bật tắt cho biệt thự và nhà phố hiện đại.",
        "image": "assets/images/products/cong-tac-brenna-vang.jpg",
        "content": "\n            <h3>1. Xu hướng thiết bị điện cao cấp cho công trình hiện đại 2026</h3>\n            <p>Thời đại ngày nay, công tắc và ổ cắm không chỉ đơn thuần là phụ kiện dẫn điện mà còn là điểm nhấn nội thất thể hiện gu thẩm mỹ sang trọng của chủ nhà. Các dòng viền kim loại phay xước cao cấp đang dần thay thế hoàn toàn các loại mặt nhựa thông thường.</p>\n\n            <h3>2. Đánh giá chi tiết 4 thương hiệu hàng đầu:</h3>\n            <ul>\n                <li><strong>Brenna (Viền hợp kim nhôm xước - Mặt Vàng Champagne & Xám Titan):</strong> Đang là dòng bán chạy số 1 tại Bắc Ninh cho các công trình nhà phố liền kề và biệt thự. Cảm giác bấm êm ái, tiếp điểm hợp kim bạc chịu tải 16A chống tóe lửa, lá đồng đàn hồi cao cắm rút 10.000 lần không lỏng.</li>\n                <li><strong>Vanni:</strong> Thiết kế mặt vuông phẳng tinh giản, góc cạnh vuông vắn mang phong cách kiến trúc Châu Âu tối giản, độ hoàn thiện tinh xảo.</li>\n                <li><strong>Panasonic (Dòng Wide & Halumie):</strong> Thương hiệu quốc dân bền bỉ, dễ mua dễ thay thế, độ tin cậy đã được kiểm chứng qua hàng chục năm.</li>\n                <li><strong>Schneider (AvatarOn / Zencelo):</strong> Đỉnh cao công nghệ bấm phẳng hoàn toàn, cơ chế phím nảy phẳng ấn tượng, giá thành thuộc phân khúc cao cấp.</li>\n            </ul>\n\n            <h3>3. Trải nghiệm trực tiếp tại Showroom Duy Phong</h3>\n            <p>Mời quý khách và các bác thợ điện ghé qua số <strong>549 Ngô Gia Tự, P. Ninh Xá, TP. Bắc Ninh</strong> để trực tiếp cầm trên tay, bấm thử các mẫu công tắc thực tế trên bảng demo và nhận bảng báo giá chiết khấu đại lý tốt nhất.</p>\n        "
    },
    {
        "id": "art-03",
        "title": "Sơ đồ lắp tủ điện gia đình an toàn: Cách chọn Aptomat MCB, RCBO chống giật và chống sét",
        "category": "An Toàn Điện Dân Dụng",
        "author": "A Thành BN",
        "createdAt": "09/11/2026",
        "summary": "Bí quyết phân tầng bảo vệ tủ điện tổng: Aptomat chống dòng rò RCBO 30mA cho bình nóng lạnh, khu ẩm ướt và MCB tép độc lập từng phòng chống chập cháy lan.",
        "image": "assets/images/tu-dien-chong-giat-gia-dinh.jpg",
        "content": "\n            <h3>1. Vì sao mỗi tầng phải có tủ điện riêng biệt?</h3>\n            <p>Nhiều gia đình tiết kiệm chi phí chỉ lắp 1 tủ điện tổng ở tầng 1. Khi xảy ra sự cố chập điện ở tầng 3, cả nhà sẽ bị mất điện toàn bộ và người nhà phải lần mò trong bóng tối xuống tầng 1 để gạt át. Bố trí tủ điện âm tường theo từng tầng giúp cô lập sự cố, kiểm tra dễ dàng và tuyệt đối an toàn cho trẻ nhỏ.</p>\n\n            <h3>2. Phân biệt MCB, RCCB và RCBO:</h3>\n            <ul>\n                <li><strong>MCB (Aptomat tép):</strong> Chỉ có chức năng bảo vệ quá tải và ngắn mạch (chập mạch). Không có khả năng chống điện giật khi người chạm vào dây nóng.</li>\n                <li><strong>RCCB (Chống dòng rò thuần túy):</strong> Phát hiện dòng rò rỉ ra vỏ thiết bị hoặc người chạm vào điện để ngắt ngay trong 0.03 giây, nhưng không có chức năng chống ngắn mạch (phải dùng kèm MCB).</li>\n                <li><strong>RCBO (Thiết bị tích hợp 2 trong 1 hoàn hảo):</strong> Vừa chống quá tải ngắn mạch, vừa chống dòng rò chống giật (độ nhạy 30mA). Đây là dòng sản phẩm khuyến nghị hàng đầu cho phòng tắm, bình nóng lạnh và bếp từ.</li>\n            </ul>\n\n            <h3>3. Khuyến nghị cấu hình tủ điện gia đình chuẩn:</h3>\n            <p>Tủ điện âm tường Sino hoặc Schneider 12 - 16 module: 1 Aptomat khối tổng 2P 50A/63A, nhánh điều hòa 20A, nhánh bình nóng lạnh dùng riêng RCBO 2P 20A 30mA, nhánh chiếu sáng 10A, nhánh ổ cắm 16A/20A.</p>\n        "
    },
    {
        "id": "art-04",
        "title": "Bảng dự toán trọn gói vật tư điện cho nhà phố 3 - 4 tầng 2026: Báo giá ưu đãi & mẹo tối ưu chi phí",
        "category": "Báo Giá Công Trình",
        "author": "A Thành BN",
        "createdAt": "09/11/2026",
        "summary": "Bóc tách khối lượng mẫu: Dây cáp âm tường, ống luồn SP Sino, đế âm, tủ điện, ổ cắm công tắc và đèn LED âm trần. Hướng dẫn lấy chiết khấu kịch sàn tại kho Duy Phong.",
        "image": "assets/images/du-toan-vat-tu-dien-nha-pho.jpg",
        "content": "\n            <h3>1. Tổng quan ngân sách vật tư điện cho nhà phố 80m² x 3.5 tầng</h3>\n            <p>Chi phí hoàn thiện vật tư điện cho một căn nhà phố tiêu chuẩn thường dao động từ <strong>35 triệu đến 65 triệu đồng</strong> tùy thuộc vào cấp độ thiết bị (phổ thông hay cao cấp viền kim loại). Bóc tách khối lượng chính xác giúp chủ nhà không bị dư thừa lãng phí hoặc mua nhầm giá lẻ đắt đỏ.</p>\n\n            <h3>2. Bóc tách danh mục vật tư cơ bản:</h3>\n            <ul>\n                <li><strong>Dây cáp điện (Trần Phú / Cadisun):</strong> Khoảng 12 - 18 cuộn các loại (1.5mm², 2.5mm², 4.0mm², 6.0mm²) và cáp nguồn tổng 2x10mm² hoặc 2x16mm². Chi phí ước tính: 18tr - 28tr.</li>\n                <li><strong>Ống luồn dây & phụ kiện âm tường:</strong> Ống luồn d16/d20 chống cháy, đế âm đơn/đôi Sino, hộp chia ngả, băng dính điện nano. Chi phí ước tính: 4tr - 6tr.</li>\n                <li><strong>Công tắc & Ổ cắm (Brenna / Panasonic):</strong> 35 - 50 bộ ổ cắm 3 chấu đa năng, 20 - 30 phím công tắc, mặt che điều hòa, bình nóng lạnh. Chi phí ước tính: 7tr - 15tr.</li>\n                <li><strong>Tủ điện & Aptomat đóng cắt:</strong> 1 tủ tổng tầng 1 + 3 tủ phân phối tầng, hệ thống RCBO chống giật. Chi phí: 4tr - 8tr.</li>\n                <li><strong>Đèn LED âm trần & Chiếu sáng:</strong> Đèn âm trần 7W/9W đổi 3 màu, đèn rọi ray trang trí, đèn ban công. Chi phí: 5tr - 12tr.</li>\n            </ul>\n\n            <h3>3. Mẹo nhận chiết khấu kịch sàn tại Cửa hàng Duy Phong</h3>\n            <p>Khi gom trọn gói toàn bộ vật tư từ phần thô đến phần hoàn thiện tại <strong>Tổng Kho Duy Phong (0968.599.951)</strong>, gia chủ sẽ được áp dụng mức giá chiết khấu dự án kịch sàn (giá ưu đãi theo khối lượng hàng hoá mua thực tế), hỗ trợ vận chuyển tận chân công trình tại Bắc Ninh.</p>\n        "
    },
    {
        "id": "art-05",
        "title": "Cách phân biệt dây điện Trần Phú, Cadivi chính hãng và dây giả trên thị trường Bắc Ninh",
        "category": "Cảnh Báo & Kinh Nghiệm",
        "author": "A Thành BN",
        "createdAt": "09/11/2026",
        "summary": "5 dấu hiệu nhận biết dây đồng thật: Tem chống hàng giả phủ cào quét mã QR, chữ in laser sắc nét trên vỏ bọc PVC, ruột đồng đỏ óng và độ mềm dẻo của lớp cách điện.",
        "image": "assets/images/kho-day-cap-thiet-bi.jpg",
        "content": "\n            <h3>1. Mối nguy hại tiềm ẩn từ dây điện làm giả, thiếu tiết diện</h3>\n            <p>Dây điện giả hoặc dây nhôm mạ đồng trôi nổi thường có điện trở suất cao, phát nhiệt mạnh khi gia đình bật điều hòa hoặc bình nóng lạnh. Nhiệt độ cao làm nóng chảy lớp vỏ nhựa cách điện, dẫn đến nguy cơ chập cháy âm tường cực kỳ nguy hiểm.</p>\n\n            <h3>2. 4 cách kiểm tra nhanh dây điện chính hãng tại chỗ:</h3>\n            <ul>\n                <li><strong>Kiểm tra tem cào chống hàng giả:</strong> Dây Trần Phú chính hãng luôn có tem phủ cào chứa mã an ninh để gửi tin nhắn SMS về tổng đài hoặc quét mã QR xác thực qua ứng dụng chính thức.</li>\n                <li><strong>Chữ in laser dập nổi trên vỏ dây:</strong> Khoảng cách mỗi mét dây đều có in sắc nét tên thương hiệu, mã hiệu dây, tiết diện chuẩn (VD: <em>CO DIEN TRAN PHU VCm 1x2.5mm² 450/750V TCVN 6610-3</em>). Dây giả chữ thường nhòe, cạo nhẹ là bong tróc.</li>\n                <li><strong>Kiểm tra ruột đồng:</strong> Tuốt lớp vỏ nhựa ra xem lõi đồng: Đồng nguyên chất có màu đỏ ánh kim sáng bóng, mềm dẻo, xoắn lại nhiều lần không gãy. Ruột đồng pha tạp chất thường xỉn màu, cứng và giòn.</li>\n                <li><strong>Độ đàn hồi của vỏ nhựa PVC:</strong> Dùng móng tay bẻ gập sợi dây, vỏ nhựa chính hãng sẽ co giãn tốt và không xuất hiện vệt nứt trắng.</li>\n            </ul>\n\n            <h3>3. Cam kết của Tổng Kho Duy Phong</h3>\n            <p>Tổng Kho Thiết Bị Điện Duy Phong cam kết bồi thường gấp 10 lần giá trị đơn hàng nếu phát hiện dây giả, hàng nhái. Mọi cuộn dây xuất kho đều có hóa đơn, chứng chỉ xuất xưởng rõ ràng.</p>\n        "
    },
    {
        "id": "art-06",
        "title": "Cẩm nang chọn đèn LED âm trần đổi 3 màu: Nhiệt độ màu & công suất chuẩn cho từng không gian",
        "category": "Chiếu Sáng & Thẩm Mỹ",
        "author": "A Thành BN",
        "createdAt": "09/11/2026",
        "summary": "Tư vấn bố trí ánh sáng 3000K (vàng ấm), 4000K (trung tính), 6500K (trắng sáng) cho phòng khách, phòng ngủ và bếp giúp tôn vẻ đẹp trần thạch cao và bảo vệ thị lực.",
        "image": "assets/images/cua-hang-mat-tien.jpg",
        "content": "\n            <h3>1. Đèn LED âm trần đổi 3 màu - Xu hướng chiếu sáng hiện đại</h3>\n            <p>Thay vì sử dụng bóng đèn đơn sắc một màu, dòng đèn LED âm trần 3 chế độ màu (thay đổi qua mỗi lần bật/tắt công tắc) cho phép gia chủ linh hoạt chuyển đổi bầu không khí theo từng thời điểm trong ngày.</p>\n\n            <h3>2. Ứng dụng của từng nhiệt độ màu ánh sáng:</h3>\n            <ul>\n                <li><strong>Ánh sáng trắng (6500K):</strong> Mang lại sự tỉnh táo, sáng rõ, thích hợp cho thời điểm làm việc, đọc sách, học tập hoặc khi dọn dẹp nhà cửa.</li>\n                <li><strong>Ánh sáng trung tính (4000K):</strong> Màu ánh sáng ban ngày tự nhiên nhất, trung thực, dịu mắt, là sự lựa chọn số 1 cho phòng khách hiện đại và phòng bếp nấu ăn.</li>\n                <li><strong>Ánh sáng vàng ấm (3000K):</strong> Tạo cảm giác ấm cúng, thư giãn, giảm căng thẳng thần kinh trước khi ngủ, cực kỳ lý tưởng cho phòng ngủ và bàn ăn sum họp gia đình.</li>\n            </ul>\n\n            <h3>3. Mẹo tính khoảng cách khoét lỗ đèn trần thạch cao</h3>\n            <p>Đèn LED âm trần 7W hoặc 9W nên được bố trí cách nhau khoảng <strong>1.0m đến 1.2m</strong> và cách chân tường khoảng <strong>0.5m - 0.6m</strong> để ánh sáng lan tỏa đều khắp phòng, không bị sọc bóng tối.</p>\n        "
    }
];

// Render danh sách bài viết ngoài trang chủ
function renderHomeArticles() {
    const container = document.getElementById('articlesGrid') || document.getElementById('homeArticlesContainer');
    if (!container) return;

    const ARTICLES_KEY = 'duyphong_articles_v1';
    let articles = [...ALL_SEO_ARTICLES];
    try {
        const saved = localStorage.getItem(ARTICLES_KEY);
        if (saved) {
            const parsed = JSON.parse(saved);
            if (Array.isArray(parsed)) {
                // Hợp nhất: Luôn ưu tiên các bài viết mới từ ALL_SEO_ARTICLES, đồng thời giữ lại bài admin tự thêm
                parsed.forEach(p => {
                    if (p && p.id && !articles.some(a => a.id === p.id)) {
                        articles.push(p);
                    }
                });
            }
        }
        // Luôn cập nhật lại localStorage để mọi người dùng đều thấy ngay bài viết mới
        localStorage.setItem(ARTICLES_KEY, JSON.stringify(articles));
    } catch (e) {
        articles = ALL_SEO_ARTICLES;
    }

    container.innerHTML = articles.map(art => `
        <div class="product-card" onclick="openArticleModal('${art.id}')" style="display:flex; flex-direction:column; justify-content:space-between; background: #1C1612; border: 1px solid rgba(224,159,62,0.3); box-shadow: 0 8px 25px rgba(0,0,0,0.5); border-radius: 12px; overflow: hidden; transition: transform 0.25s, box-shadow 0.25s; cursor: pointer;">
            <div>
                <div style="position:relative; height:190px; overflow:hidden; background: #140E0A;">
                    <img src="${art.image}" alt="${art.title}" style="width:100%; height:100%; object-fit:cover; transition:transform 0.4s;" onmouseover="this.style.transform='scale(1.06)'" onmouseout="this.style.transform='scale(1)'">
                    <span class="product-badge-discount" style="top:10px; left:10px; right:auto; background: linear-gradient(135deg, #FCD34D, #E09F3E); color: #0B0F17; font-weight: 700;">${art.category}</span>
                </div>
                <div style="padding: 16px 16px 0;">
                    <div style="font-size:0.78rem; color:#94A3B8; margin-bottom:8px; display:flex; align-items:center; gap:10px;">
                        <span><i class="far fa-calendar-alt" style="color:var(--primary);"></i> ${art.createdAt}</span>
                        <span>•</span>
                        <span><i class="fas fa-user-edit" style="color:var(--primary);"></i> ${art.author}</span>
                    </div>
                    <h4 style="font-size:1.05rem; color:#FFF8F0; font-weight:700; line-height:1.45; margin-bottom:10px;">${art.title}</h4>
                    <p style="font-size:0.86rem; color:#E8D5C4; line-height:1.55; display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden;">${art.summary}</p>
                </div>
            </div>
            <div style="padding: 14px 16px 16px; margin-top:14px; border-top:1px solid rgba(255,255,255,0.08); display:flex; justify-content:space-between; align-items:center;">
                <button type="button" class="btn btn-outline-gold" style="padding:6px 14px; font-size:0.82rem; font-weight:600;" onclick="event.stopPropagation(); openArticleModal('${art.id}')">
                    <i class="fas fa-book-reader"></i> Đọc Bài Viết
                </button>
                <a href="https://zalo.me/0968599951" target="_blank" class="btn btn-primary" style="padding:6px 12px; font-size:0.82rem;" onclick="event.stopPropagation()">
                    <i class="fab fa-whatsapp"></i> Hỏi A Thành
                </a>
            </div>
        </div>
    `).join('');
}

// Mở Modal Xem Toàn Bộ Nội Dung Bài Viết Chuẩn SEO
window.openArticleModal = function(id) {
    // 1. Tìm trong ALL_SEO_ARTICLES trước, sau đó tìm trong localStorage
    let art = ALL_SEO_ARTICLES.find(a => a.id === id);
    if (!art) {
        try {
            const saved = localStorage.getItem('duyphong_articles_v1');
            if (saved) {
                const parsed = JSON.parse(saved);
                if (Array.isArray(parsed)) {
                    art = parsed.find(a => a.id === id);
                }
            }
        } catch (e) {}
    }
    if (!art) {
        console.warn('Không tìm thấy bài viết ID:', id);
        return;
    }

    let modal = document.getElementById('articleDetailModal');
    if (!modal) {
        const modalHtml = `
            <div id="articleDetailModal" class="modal-overlay" onclick="handleArticleBackdropClick(event)" style="display:none; position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.85); z-index:99999; backdrop-filter:blur(6px); align-items:center; justify-content:center; padding:16px;">
                <div class="modal-content" style="background:#1C1612; border:1.5px solid var(--primary); border-radius:14px; max-width:780px; width:100%; max-height:90vh; overflow-y:auto; padding:24px; position:relative; box-shadow:0 25px 60px rgba(0,0,0,0.85); color:#FFF8F0;">
                    <button type="button" onclick="closeArticleModal()" style="position:sticky; top:0; float:right; background:#281F19; border:1px solid var(--border-gold); color:#FFF8F0; font-size:1.4rem; width:36px; height:36px; border-radius:50%; cursor:pointer; line-height:1; z-index:10;" aria-label="Đóng">&times;</button>
                    
                    <span id="modalArtCategory" class="badge-pill" style="background:rgba(224,159,62,0.22); color:#FCD34D; font-weight:700; margin-bottom:12px; display:inline-block;"></span>
                    <h2 id="modalArtTitle" style="color:#FFF8F0; font-size:1.4rem; font-weight:800; line-height:1.4; margin-bottom:12px;"></h2>
                    
                    <div style="font-size:0.82rem; color:#94A3B8; margin-bottom:18px; padding-bottom:12px; border-bottom:1px solid rgba(255,255,255,0.1); display:flex; gap:16px; flex-wrap:wrap;">
                        <span id="modalArtAuthor"><i class="fas fa-user-edit" style="color:var(--primary);"></i> </span>
                        <span id="modalArtDate"><i class="far fa-calendar-alt" style="color:var(--primary);"></i> </span>
                        <span><i class="fas fa-map-marker-alt" style="color:var(--primary);"></i> Cửa hàng Duy Phong - 549 Ngô Gia Tự, TP. Bắc Ninh</span>
                    </div>

                    <div style="margin-bottom:20px; border-radius:10px; overflow:hidden; max-height:360px;">
                        <img id="modalArtImage" src="" alt="" style="width:100%; height:auto; object-fit:cover;">
                    </div>

                    <div id="modalArtBody" style="line-height:1.75; font-size:0.96rem; color:#E8D5C4;"></div>

                    <div style="margin-top:28px; padding:18px; background:#281F19; border-radius:10px; border:1px dashed var(--border-gold); text-align:center;">
                        <h4 style="color:#FCD34D; font-size:1.1rem; margin-bottom:8px;"><i class="fas fa-phone-alt"></i> Cần Tư Vấn Kỹ Thuật & Báo Giá Công Trình?</h4>
                        <p style="font-size:0.88rem; color:#E8D5C4; margin-bottom:14px;">Liên hệ ngay với A Thành Duy Phong để nhận bóc tách khối lượng và bảng chiết khấu đại lý tốt nhất tại Bắc Ninh.</p>
                        <a href="https://zalo.me/0968599951" target="_blank" class="btn btn-primary" style="padding:10px 24px; font-weight:700; font-size:0.95rem;">
                            <i class="fab fa-whatsapp"></i> Hotline / Zalo: 0968.599.951
                        </a>
                    </div>
                </div>
            </div>
        `;
        document.body.insertAdjacentHTML('beforeend', modalHtml);
        modal = document.getElementById('articleDetailModal');
    }

    document.getElementById('modalArtCategory').textContent = art.category || 'Cẩm nang';
    document.getElementById('modalArtTitle').textContent = art.title || '';
    document.getElementById('modalArtAuthor').innerHTML = '<i class="fas fa-user-edit" style="color:var(--primary);"></i> Tác giả: ' + (art.author || 'A Thành BN');
    document.getElementById('modalArtDate').innerHTML = '<i class="far fa-calendar-alt" style="color:var(--primary);"></i> Ngày đăng: ' + (art.createdAt || '');
    document.getElementById('modalArtImage').src = art.image || 'assets/images/kho-day-cap-thiet-bi.jpg';
    document.getElementById('modalArtImage').alt = art.title || '';
    document.getElementById('modalArtBody').innerHTML = art.content || '<p>' + (art.summary || '') + '</p>';

    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';

    // Cập nhật URL Hash để có thể copy gửi link trực tiếp
    try {
        if (window.location.hash !== '#' + id) {
            history.replaceState(null, '', '#' + id);
        }
    } catch (e) {}
};

window.handleArticleBackdropClick = function(event) {
    if (event.target && event.target.id === 'articleDetailModal') {
        closeArticleModal();
    }
};

window.closeArticleModal = function() {
    const modal = document.getElementById('articleDetailModal');
    if (modal) modal.style.display = 'none';
    document.body.style.overflow = '';
    try {
        if (window.location.hash && window.location.hash.startsWith('#art-')) {
            history.replaceState(null, '', window.location.pathname + window.location.search);
        }
    } catch (e) {}
};

// Đóng modal bằng phím ESC
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeArticleModal();
    }
});

// Tự động kiểm tra URL Hash hoặc Param để mở bài viết khi khách bấm link trực tiếp
function checkUrlForArticle() {
    try {
        const hash = window.location.hash ? window.location.hash.replace('#', '') : '';
        const params = new URLSearchParams(window.location.search);
        const artParam = params.get('article');
        const targetId = (hash && hash.startsWith('art-')) ? hash : (artParam && artParam.startsWith('art-') ? artParam : null);

        if (targetId) {
            setTimeout(() => {
                const sec = document.getElementById('cam-nang-section') || document.getElementById('articlesGrid');
                if (sec) sec.scrollIntoView({ behavior: 'smooth' });
                openArticleModal(targetId);
            }, 350);
        }
    } catch (e) {}
}
window.addEventListener('hashchange', checkUrlForArticle);


// Hàm khởi động toàn bộ ứng dụng
function initApplication() {
    initData();
    populateBrandFilter();
    renderCatalog();
    renderBoqSection();
    renderHomeArticles();
    checkUrlForArticle();
    trackVisitorTraffic();
    updateHeaderAndFloatingBadges();
    updateAdminQuoteBadge();

    // Lắng nghe ô tìm kiếm + Dropdown gợi ý tức thì
    const searchInput = document.getElementById('globalSearchInput');
    const searchDropdown = document.getElementById('searchDropdown');
    const searchClearBtn = document.getElementById('searchClearBtn');
    const escHtml = (s) => (s || '').toString().replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

    function jumpToCatalogResults() {
        if (searchDropdown) searchDropdown.hidden = true;
        if (state.searchQuery.trim() && getFilteredProducts().length === 0) {
            const anyGlobal = state.products.some(p => matchProductQuery(p, state.searchQuery));
            if (anyGlobal) {
                state.activeCategory = 'all';
                state.activeBrand = 'all';
                const brandSelectEl = document.getElementById('brandFilterSelect');
                if (brandSelectEl) brandSelectEl.value = 'all';
                document.querySelectorAll('.cat-tab').forEach((btn, idx) => btn.classList.toggle('active', idx === 0));
                renderCatalog();
            }
        }
        const catalogEl = document.getElementById('catalog-section');
        if (catalogEl) catalogEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    function renderSearchDropdown(queryText) {
        if (!searchDropdown) return;
        const q = (queryText || '').trim();
        if (searchClearBtn) searchClearBtn.hidden = !q;
        if (!q) {
            searchDropdown.hidden = true;
            searchDropdown.innerHTML = '';
            return;
        }
        const matches = state.products.filter(p => matchProductQuery(p, q));
        if (matches.length === 0) {
            searchDropdown.innerHTML = `<div class="search-dd-empty">Không tìm thấy sản phẩm phù hợp với "<strong>${escHtml(q)}</strong>"</div>`;
            searchDropdown.hidden = false;
            return;
        }
        const topItems = matches.slice(0, 8);
        searchDropdown.innerHTML = topItems.map(p => `
            <div class="search-dd-item" data-search-pick="${escHtml(p.sku || p.name)}">
                <img src="${escHtml(p.image || 'assets/images/products/cong-tac-brenna-vang.jpg')}" alt="${escHtml(p.name)}" onerror="this.style.display='none'">
                <div class="search-dd-info">
                    <div class="search-dd-name">${escHtml(p.name)}</div>
                    <div class="search-dd-meta">${escHtml(p.brand)} • Mã: ${escHtml(p.sku)}</div>
                </div>
                <div class="search-dd-price">${formatVND(p.price)}</div>
            </div>
        `).join('') + `<div class="search-dd-footer" id="searchDdViewAll"><i class="fas fa-arrow-down"></i> Xem tất cả ${matches.length} kết quả trong Danh mục</div>`;
        searchDropdown.hidden = false;

        searchDropdown.querySelectorAll('.search-dd-item').forEach(row => {
            row.addEventListener('click', () => {
                const picked = row.getAttribute('data-search-pick') || q;
                if (searchInput) searchInput.value = picked;
                state.searchQuery = picked;
                state.activeCategory = 'all';
                state.activeBrand = 'all';
                state.currentPage = 1;
                const brandSelectEl = document.getElementById('brandFilterSelect');
                if (brandSelectEl) brandSelectEl.value = 'all';
                document.querySelectorAll('.cat-tab').forEach((btn, idx) => btn.classList.toggle('active', idx === 0));
                renderCatalog();
                jumpToCatalogResults();
            });
        });
        const viewAllBtn = document.getElementById('searchDdViewAll');
        if (viewAllBtn) viewAllBtn.addEventListener('click', jumpToCatalogResults);
    }

    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            state.searchQuery = e.target.value;
            state.currentPage = 1;
            renderCatalog();
            renderSearchDropdown(e.target.value);
        });
        searchInput.addEventListener('focus', (e) => {
            if (e.target.value.trim()) renderSearchDropdown(e.target.value);
        });
        searchInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                jumpToCatalogResults();
            } else if (e.key === 'Escape') {
                if (searchDropdown) searchDropdown.hidden = true;
            }
        });
    }

    if (searchClearBtn) {
        searchClearBtn.addEventListener('click', () => {
            if (searchInput) {
                searchInput.value = '';
                searchInput.focus();
            }
            state.searchQuery = '';
            state.currentPage = 1;
            renderCatalog();
            renderSearchDropdown('');
        });
    }

    document.addEventListener('click', (e) => {
        if (searchDropdown && !e.target.closest('.header-search')) {
            searchDropdown.hidden = true;
        }
    });

    // Lắng nghe lọc thương hiệu
    const brandSelect = document.getElementById('brandFilterSelect');
    if (brandSelect) {
        brandSelect.addEventListener('change', (e) => {
            window.setBrandFilter(e.target.value);
        });
    }

    // Lắng nghe thay đổi loại khách hàng để tính lại chiết khấu tự động
    const customerTypeSelect = document.getElementById('quoteCustomerType');
    if (customerTypeSelect) {
        customerTypeSelect.addEventListener('change', () => {
            renderBoqSection();
            updateHeaderAndFloatingBadges();
        });
    }
}

// Khởi chạy khi DOM sẵn sàng (hỗ trợ cả trường hợp script load sau khi DOM đã ready)
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApplication);
} else {
    initApplication();
}

// ==========================================================================
// 9. PHƯƠNG ÁN A: LỌC THƯƠNG HIỆU NHANH & MÁY TÍNH DỰ TOÁN VẬT TƯ THEO m²
// ==========================================================================
window.filterByBrandQuick = function(brandName) {
    if (typeof state !== 'undefined') {
        state.brandFilter = brandName;
        state.categoryFilter = 'all';
        state.currentPage = 1;
        const searchInput = document.getElementById('globalSearchInput');
        if (searchInput) searchInput.value = '';
        state.searchQuery = '';
        // Sync brand select or brand chips if present
        document.querySelectorAll('.brand-chip').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.brand === brandName);
        });
        if (typeof renderCatalog === 'function') renderCatalog();
    }
    const target = document.getElementById('catalog-section');
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
};

let currentEstimatorType = 'nhapho';

window.selectEstimatorType = function(type) {
    currentEstimatorType = type;
    ['nhapho', 'bietthu', 'xuong'].forEach(t => {
        const el = document.getElementById('est-type-' + t);
        if (el) el.classList.toggle('active', t === type);
    });

    const areaEl = document.getElementById('estAreaRange');
    const floorsGroup = document.getElementById('estFloorsGroup');
    const floorsEl = document.getElementById('estFloorsRange');

    if (type === 'xuong') {
        if (areaEl) { areaEl.min = 100; areaEl.max = 2000; areaEl.value = 400; }
        if (floorsEl) floorsEl.value = 1;
        if (floorsGroup) floorsGroup.style.opacity = '0.5';
    } else if (type === 'bietthu') {
        if (areaEl) { areaEl.min = 80; areaEl.max = 600; areaEl.value = 150; }
        if (floorsEl) floorsEl.value = 4;
        if (floorsGroup) floorsGroup.style.opacity = '1';
    } else {
        if (areaEl) { areaEl.min = 40; areaEl.max = 300; areaEl.value = 90; }
        if (floorsEl) floorsEl.value = 6;
        if (floorsGroup) floorsGroup.style.opacity = '1';
    }
    window.updateEstimator();
};

function computeEstimatorBreakdown(type, area, floors) {
    const totalArea = area * floors;
    if (type === 'xuong') {
        const s = totalArea / 400;
        return [
            { label: 'Cáp 3 pha 4 lõi Cadisun', qty: Math.max(40, Math.round(85 * s)), unit: 'Mét', productId: 'dp-cds-3p-16', kw: 'Cadisun', unitPrice: 245000 },
            { label: 'Cáp nhánh Cadivi 4.0mm²', qty: Math.max(2, Math.round(6 * s)), unit: 'Cuộn', productId: 'dp-cdv-cv-40', kw: 'Cadivi', unitPrice: 1650000 },
            { label: 'Đèn LED Highbay 150W', qty: Math.max(6, Math.round(16 * s)), unit: 'Bộ', productId: 'dp-mpe-hb150', kw: 'Highbay', unitPrice: 850000 },
            { label: 'Đèn Bán nguyệt 1.2m 50W', qty: Math.max(8, Math.round(20 * s)), unit: 'Bộ', productId: 'dp-rd-bn50', kw: 'Bán nguyệt', unitPrice: 195000 },
            { label: 'Át khối MCCB 3P 100A LS', qty: Math.max(1, Math.round(2 * s)), unit: 'Cái', productId: 'dp-ls-mccb100', kw: 'MCCB', unitPrice: 850000 },
            { label: 'Át khối MCCB 3P 63A LS', qty: Math.max(2, Math.round(6 * s)), unit: 'Cái', productId: 'dp-ls-mccb63', kw: 'MCCB', unitPrice: 650000 },
            { label: 'Khởi động từ 3P MC-32a LS', qty: Math.max(2, Math.round(4 * s)), unit: 'Cái', productId: 'dp-ls-mc32', kw: 'Khởi động từ', unitPrice: 420000 },
            { label: 'Rơ le nhiệt MT32 LS', qty: Math.max(2, Math.round(4 * s)), unit: 'Cái', productId: 'ls-yg01', kw: 'Rơ le', unitPrice: 280000 },
            { label: 'Vỏ tủ điện tổng 600x800', qty: Math.max(1, Math.round(1 * s)), unit: 'Tủ', productId: 'dp-tu-xn68', kw: 'Vỏ tủ', unitPrice: 1250000 },
            { label: 'Ổ cắm & Công tắc văn phòng', qty: Math.max(10, Math.round(25 * s)), unit: 'Cái', productId: 'sino-s18a08', kw: 'Ổ đôi', unitPrice: 45000 },
            { label: 'Ống ghen SP tròn 32 Sino', qty: Math.max(20, Math.round(40 * s)), unit: 'Cây', productId: 'sino-sgs14', kw: 'Ống ghen', unitPrice: 32000 }
        ];
    }

    // Helper làm tròn khối lượng vật tư chuẩn thợ thầu (theo lố, hộp, số chẵn)
    const roundStep = (val, step, minVal) => {
        const rounded = Math.round(val / step) * step;
        return Math.max(minVal, rounded);
    };

    // Chuẩn thực tế công trình Cửa Hàng Duy Phong: Nhà 6 tầng x 90m² = 540m² sàn (Khách hàng Anh Tài Hoan)
    const density = type === 'bietthu' ? 1.15 : 1.0;
    const scale = (totalArea / 540) * density;

    // Phân bổ dây điện thực tế (14 cuộn 2.5mm² cấp ổ cắm, 10 cuộn 1.5mm² cấp chiếu sáng)
    const wire25 = roundStep(14 * scale, 1, 2);
    const wire15 = roundStep(10 * scale, 1, 2);

    // Át 63A: 1 át tổng cả nhà + 1 át tổng cho mỗi tầng (chuẩn an toàn điện)
    const at63Qty = Math.max(2, 1 + floors);

    return [
        { label: 'Mặt 1 lỗ (Goneo / Sino)', qty: roundStep(60 * scale, 5, 5), unit: 'Cái', productId: 'sino-s18a01', kw: 'Mặt 1 lỗ', unitPrice: 12460 },
        { label: 'Mặt 2 lỗ (Goneo / Sino)', qty: roundStep(200 * scale, 10, 10), unit: 'Cái', productId: 'sino-s18a02', kw: 'Mặt 2 lỗ', unitPrice: 12460 },
        { label: 'Mặt 3 lỗ (Goneo / Sino)', qty: roundStep(50 * scale, 5, 5), unit: 'Cái', productId: 'sino-s18a03', kw: 'Mặt 3 lỗ', unitPrice: 12460 },
        { label: 'Mặt át khối (Goneo / Pana)', qty: roundStep(50 * scale, 5, 5), unit: 'Cái', productId: 'panasonic-pm021', kw: 'Mặt 2 át', unitPrice: 12460 },
        { label: 'Át khối 30A G8 (Goneo / Pana)', qty: roundStep(50 * scale, 5, 5), unit: 'Cái', productId: 'panasonic-pa53', kw: 'Át đen 30A', unitPrice: 45000 },
        { label: 'Hạt công tắc 1 chiều (Goneo)', qty: roundStep(120 * scale, 10, 10), unit: 'Hạt', productId: 'sino-s18a15', kw: 'Hạt CT', unitPrice: 15836 },
        { label: 'Hạt công tắc 2 chiều (Goneo)', qty: roundStep(110 * scale, 10, 10), unit: 'Hạt', productId: 'sino-s18a16', kw: '2 chiều', unitPrice: 25828 },
        { label: 'Hạt ổ cắm 2 chấu (Goneo)', qty: roundStep(500 * scale, 20, 20), unit: 'Cái', productId: 'sino-s18a07', kw: 'Ổ đơn', unitPrice: 27100 },
        { label: 'Hạt đèn báo (Goneo / Pana)', qty: roundStep(25 * scale, 5, 5), unit: 'Cái', productId: 'panasonic-pf12', kw: 'Đèn báo', unitPrice: 27612 },
        { label: 'Át cài 2P 25A (Goneo / LS)', qty: roundStep(25 * scale, 5, 2), unit: 'Cái', productId: 'ls-ya25', kw: '2 cực 25A', unitPrice: 121982 },
        { label: 'Át cài 2P 32A (Goneo / LS)', qty: roundStep(22 * scale, 2, 2), unit: 'Cái', productId: 'ls-ya26', kw: '2 cực 32A', unitPrice: 121982 },
        { label: 'Át cài 2P 63A (Át tổng nhà & tầng)', qty: at63Qty, unit: 'Cái', productId: 'ls-ya29', kw: '2 cực 63A', unitPrice: 148932 },
        { label: 'Đèn mắt trâu 110/12W trắng RĐ', qty: roundStep(200 * scale, 10, 10), unit: 'Cái', productId: 'rang-dong-rd54', kw: '110/12W', unitPrice: 95000 },
        { label: 'Đèn ốp tường 10W Rạng Đông', qty: roundStep(40 * scale, 5, 4), unit: 'Cái', productId: type === 'bietthu' ? 'rang-dong-ro04' : 'rang-dong-ro02', kw: 'ốp trần', unitPrice: 85000 },
        { label: 'Dây Trần Phú 2.5mm² & 1.5mm²', qty: wire25 + wire15, unit: 'Cuộn', productId: 'dp-tp-vcm-25', kw: '2.5mm', splitWire: { wire25, wire15 }, unitPrice: 1054000 },
        { label: 'Ống ghen SP 20 & Vít mặt', qty: roundStep(70 * scale, 5, 10), unit: 'Cây/Lạng', productId: 'sino-sgs12', kw: 'Ống ghen SP tròn 20', unitPrice: 18500 }
    ];
}

let currentEstimatorBreakdown = [];

window.updateEstimator = function(preserveCustom = false) {
    const areaEl = document.getElementById('estAreaRange');
    const floorsEl = document.getElementById('estFloorsRange');
    if (!areaEl || !floorsEl) return;

    const area = parseInt(areaEl.value, 10) || 90;
    const floors = currentEstimatorType === 'xuong' ? 1 : (parseInt(floorsEl.value, 10) || 6);
    const totalArea = area * floors;

    const areaValEl = document.getElementById('estAreaVal');
    const floorsValEl = document.getElementById('estFloorsVal');
    const totalAreaEl = document.getElementById('estTotalArea');
    if (areaValEl) areaValEl.textContent = area + ' m²';
    if (floorsValEl) floorsValEl.textContent = floors + ' tầng';
    if (totalAreaEl) totalAreaEl.textContent = totalArea.toLocaleString('vi-VN') + ' m² sàn';

    if (!preserveCustom || currentEstimatorBreakdown.length === 0) {
        currentEstimatorBreakdown = computeEstimatorBreakdown(currentEstimatorType, area, floors);
    }

    renderEstimatorGrid();
    recalculateEstimatorBudget();
};

window.renderEstimatorGrid = function() {
    const gridEl = document.getElementById('estResultGrid');
    if (!gridEl) return;
    gridEl.innerHTML = currentEstimatorBreakdown.map((item, idx) => `
        <div class="est-res-item">
            <span class="est-res-label" title="${item.label}">${item.label}</span>
            <div class="est-res-stepper">
                <button type="button" class="est-step-btn" onclick="changeEstQty(${idx}, -1)" title="Giảm số lượng">-</button>
                <input type="number" id="est-qty-input-${idx}" class="est-step-input" value="${item.qty}" min="0" max="9999" oninput="setEstQty(${idx}, this.value)" onchange="setEstQty(${idx}, this.value)">
                <button type="button" class="est-step-btn" onclick="changeEstQty(${idx}, 1)" title="Tăng số lượng">+</button>
                <span class="est-step-unit">${item.unit}</span>
            </div>
        </div>
    `).join('');
};

window.changeEstQty = function(idx, delta) {
    if (!currentEstimatorBreakdown || !currentEstimatorBreakdown[idx]) return;
    const currentQty = currentEstimatorBreakdown[idx].qty;
    const newQty = Math.max(0, currentQty + delta);
    currentEstimatorBreakdown[idx].qty = newQty;
    if (currentEstimatorBreakdown[idx].splitWire) {
        const w25 = Math.round(newQty * 0.58);
        const w15 = newQty - w25;
        currentEstimatorBreakdown[idx].splitWire = { wire25: w25, wire15: w15 };
    }
    const inputEl = document.getElementById('est-qty-input-' + idx);
    if (inputEl) inputEl.value = newQty;
    recalculateEstimatorBudget();
};

window.setEstQty = function(idx, val) {
    if (!currentEstimatorBreakdown || !currentEstimatorBreakdown[idx]) return;
    const newQty = Math.max(0, parseInt(val, 10) || 0);
    currentEstimatorBreakdown[idx].qty = newQty;
    if (currentEstimatorBreakdown[idx].splitWire) {
        const w25 = Math.round(newQty * 0.58);
        const w15 = newQty - w25;
        currentEstimatorBreakdown[idx].splitWire = { wire25: w25, wire15: w15 };
    }
    recalculateEstimatorBudget();
};

window.recalculateEstimatorBudget = function() {
    const areaEl = document.getElementById('estAreaRange');
    const floorsEl = document.getElementById('estFloorsRange');
    const area = parseInt((areaEl || {}).value, 10) || 90;
    const floors = currentEstimatorType === 'xuong' ? 1 : (parseInt((floorsEl || {}).value, 10) || 6);
    const totalArea = area * floors;

    let catalogEst = 0;
    if (Array.isArray(currentEstimatorBreakdown) && currentEstimatorBreakdown.length > 0) {
        currentEstimatorBreakdown.forEach(item => {
            let p = item.unitPrice || 0;
            if (!p && typeof state !== 'undefined' && Array.isArray(state.products)) {
                const found = state.products.find(x => x.id === item.productId);
                if (found && found.price) p = found.price;
            }
            if (item.splitWire) {
                const w25 = item.splitWire.wire25 || Math.round(item.qty * 0.58);
                const w15 = item.qty - w25;
                catalogEst += w25 * 1250000 + w15 * 780000;
            } else {
                catalogEst += (p || 35000) * (item.qty || 0);
            }
        });
    }

    if (catalogEst <= 0) {
        catalogEst = totalArea * 150000;
    }

    // Giá theo số lượng đặt hàng tại Tổng Kho Duy Phong (ưu đãi 3% - 10% theo khối lượng mua)
    const minCost = catalogEst * 0.90; // Mua số lượng lớn (giảm ~10%)
    const maxCost = catalogEst * 0.97; // Mua số lượng thông thường (giảm ~3%)
    const fmt = (n) => Math.round(n / 100000) * 100000;

    const catEl = document.getElementById('estCatalogText');
    const budEl = document.getElementById('estBudgetText');
    if (catEl) catEl.textContent = formatVND(fmt(catalogEst));
    if (budEl) budEl.textContent = formatVND(fmt(minCost)) + ' – ' + formatVND(fmt(maxCost));
};

window.applyEstimatorToBoq = function() {
    if (typeof state === 'undefined' || !Array.isArray(state.products)) return;

    const pickById = (id, kw) => state.products.find(pr => pr.id === id) || state.products.find(pr => pr.name.toLowerCase().includes((kw || '').toLowerCase())) || state.products[0];
    const itemsToAdd = [];

    currentEstimatorBreakdown.forEach(entry => {
        if (entry.qty <= 0) return;
        if (entry.splitWire) {
            if (entry.splitWire.wire25 > 0) itemsToAdd.push({ product: pickById('dp-tp-vcm-25', '2.5mm'), qty: entry.splitWire.wire25 });
            if (entry.splitWire.wire15 > 0) itemsToAdd.push({ product: pickById('dp-tp-vcm-15', '1.5mm'), qty: entry.splitWire.wire15 });
        } else {
            itemsToAdd.push({ product: pickById(entry.productId, entry.kw), qty: entry.qty });
        }
    });

    state.boqCart = [];
    itemsToAdd.filter(e => e.product && e.qty > 0).forEach(entry => {
        const pr = entry.product;
        state.boqCart.push({
            cartId: pr.id + '_est_' + Date.now() + Math.random().toString(36).slice(2, 6),
            productId: pr.id,
            name: pr.name,
            brand: pr.brand,
            variant: pr.spec || (pr.variants && pr.variants[0]) || 'Tiêu chuẩn chính hãng',
            unit: pr.unit,
            price: pr.price || 0,
            qty: entry.qty,
            isCustom: false
        });
    });

    if (typeof saveBoqCart === 'function') saveBoqCart();
    if (typeof renderBoqSection === 'function') renderBoqSection();
    if (typeof updateHeaderAndFloatingBadges === 'function') updateHeaderAndFloatingBadges();

    const boqEl = document.getElementById('boq-section');
    if (boqEl) boqEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    if (typeof showToast === 'function') {
        showToast('Đã nạp ' + state.boqCart.length + ' vật tư với số lượng tùy chỉnh vào bảng báo giá!');
    }
};

document.addEventListener('DOMContentLoaded', () => {
    if (typeof window.updateEstimator === 'function') window.updateEstimator();
});
