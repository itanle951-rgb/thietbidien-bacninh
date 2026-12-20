const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const DOMAIN = 'https://thietbidien-bacninh.com';
const HOTLINE_DISPLAY = '0968.599.951';
const HOTLINE_TEL = '0968599951';
const ZALO_URL = 'https://zalo.me/0968599951';
const ADDRESS = '549 Ngô Gia Tự, P. Ninh Xá, TP. Bắc Ninh';

global.window = {};
require(path.join(ROOT, 'js', 'articles-data.js'));
require(path.join(ROOT, 'js', 'products.js'));

const articles = Array.isArray(global.window.ALL_SEO_ARTICLES) ? global.window.ALL_SEO_ARTICLES : [];
const products = Array.isArray(global.window.ALL_PRODUCTS_DATA) ? global.window.ALL_PRODUCTS_DATA : [];

function slugify(text) {
  return (text || '')
    .toString()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 72);
}

function escHtml(s) {
  return (s || '')
    .toString()
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function formatVnd(n) {
  const num = Number(n) || 0;
  if (num <= 0) return 'Liên hệ Zalo';
  return num.toLocaleString('vi-VN') + ' đ';
}

function parseIsoDate(dateStr) {
  const fallback = new Date().toISOString().slice(0, 10);
  if (!dateStr) return fallback;
  const s = String(dateStr).trim();
  const isoMatch = s.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (isoMatch) return `${isoMatch[1]}-${isoMatch[2]}-${isoMatch[3]}`;
  const vnMatch = s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  if (vnMatch) {
    const d = vnMatch[1].padStart(2, '0');
    const m = vnMatch[2].padStart(2, '0');
    return `${vnMatch[3]}-${m}-${d}`;
  }
  return fallback;
}

function getSlug(art) {
  if (art.id && /^[a-z0-9-]{15,}$/.test(art.id) && !art.id.startsWith('art-')) {
    return art.id.slice(0, 72);
  }
  return slugify(art.title) || art.id;
}

// Chuyển <h3> thành <h2> cho chuẩn cấu trúc H1 -> H2 -> H3 trong bài viết
function normalizeArticleHeadings(html) {
  if (!html) return '';
  if (/<h2[\s>]/i.test(html)) return html;
  return html.replace(/<h3(\b[^>]*)>/gi, '<h2$1>').replace(/<\/h3>/gi, '</h2>');
}

// Tự động tách FAQ từ nội dung bài viết để sinh Schema FAQPage
function extractFaqsFromHtml(html) {
  const faqs = [];
  if (!html) return faqs;
  const faqSectionMatch = html.match(/câu hỏi thường gặp[\s\S]*$/i);
  if (!faqSectionMatch) return faqs;
  const section = faqSectionMatch[0];

  // Mẫu 1: <strong>Câu hỏi?</strong> ... <p>Trả lời</p> hoặc trong <li>
  const liRegex = /<li[^>]*>([\s\S]*?)<\/li>/gi;
  let m;
  while ((m = liRegex.exec(section)) !== null && faqs.length < 4) {
    const raw = m[1];
    const qMatch = raw.match(/<(?:strong|b)[^>]*>([\s\S]*?)<\/(?:strong|b)>/i);
    if (qMatch) {
      const q = qMatch[1].replace(/<[^>]+>/g, '').replace(/^[\d.\-\s]+/, '').trim();
      const a = raw.replace(qMatch[0], '').replace(/<[^>]+>/g, ' ').replace(/^[\s:–-]+/, '').replace(/\s+/g, ' ').trim();
      if (q.length >= 12 && a.length >= 20) {
        faqs.push({ q, a });
      }
    }
  }

  // Mẫu 2: <p><strong>Hỏi...</strong><br>Đáp...</p>
  if (faqs.length === 0) {
    const pRegex = /<p[^>]*>([\s\S]*?)<\/p>/gi;
    let pm;
    while ((pm = pRegex.exec(section)) !== null && faqs.length < 4) {
      const raw = pm[1];
      const qMatch = raw.match(/<(?:strong|b)[^>]*>([\s\S]*?)<\/(?:strong|b)>/i);
      if (qMatch && /\?/.test(qMatch[1])) {
        const q = qMatch[1].replace(/<[^>]+>/g, '').trim();
        const a = raw.replace(qMatch[0], '').replace(/<[^>]+>/g, ' ').replace(/^[\s:–-]+/, '').replace(/\s+/g, ' ').trim();
        if (q.length >= 12 && a.length >= 20) {
          faqs.push({ q, a });
        }
      }
    }
  }
  return faqs;
}

// Khớp sản phẩm thực từ js/products.js theo từ khóa tiêu đề bài viết
function matchProductsForArticle(art) {
  const hay = `${art.title || ''} ${art.category || ''} ${art.summary || ''}`.toLowerCase();
  const brandMatchers = [
    { keys: ['trần phú', 'tran phu'], brands: ['Trần Phú'] },
    { keys: ['cadisun', 'cáp ngầm', 'cap ngam'], brands: ['Cadisun'] },
    { keys: ['cadi-gold', 'cadivi'], brands: ['Cadi-Gold', 'Cadivi'] },
    { keys: ['brena', 'mặt kính', 'mat kinh'], brands: ['Brena'] },
    { keys: ['panasonic', 'nanoco', 'wide', 'halumie'], brands: ['Panasonic', 'Nanoco'] },
    { keys: ['sino', 'ống luồn', 'ong luon', 's18a', 's19'], brands: ['Sino'] },
    { keys: ['rạng đông', 'rang dong', 'mắt trâu', 'âm trần', 'ốp trần'], brands: ['Rạng Đông'] },
    { keys: ['mpe', 'highbay', 'nhà xưởng', 'nha xuong'], brands: ['MPE', 'LS'] },
    { keys: ['aptomat', 'rcbo', 'mcb', 'mccb', 'schneider', ' ls '], brands: ['LS', 'Schneider'] },
    { keys: ['vinakip'], brands: ['Vinakip'] },
    { keys: ['vanni'], brands: ['Vanni'] },
    { keys: ['quạt', 'vinawind', 'điện cơ thống nhất'], brands: ['Điện Cơ Thống Nhất'] },
  ];

  let picked = [];
  for (const rule of brandMatchers) {
    if (rule.keys.some(k => hay.includes(k))) {
      const found = products.filter(p => rule.brands.includes(p.brand) && Number(p.price) > 0);
      picked.push(...found.slice(0, 6));
    }
  }

  // Nếu là bài tổng hợp (dự toán, nhà 5 tầng, sai lầm...) thì lấy bộ đại diện đa hãng
  if (picked.length < 4) {
    const featuredBrands = ['Trần Phú', 'Cadisun', 'Brena', 'Rạng Đông', 'LS', 'Panasonic'];
    for (const b of featuredBrands) {
      const p = products.find(x => x.brand === b && Number(x.price) > 0);
      if (p && !picked.some(y => y.id === p.id)) picked.push(p);
    }
  }

  // Lọc trùng & lấy tối đa 6 mã
  const unique = [];
  const seen = new Set();
  for (const p of picked) {
    if (!seen.has(p.id)) {
      seen.add(p.id);
      unique.push(p);
    }
    if (unique.length >= 6) break;
  }
  return unique;
}

// ============================================================================
// 10 TRANG ĐÍCH THƯƠNG HIỆU / DANH MỤC TĨNH (PROGRAMMATIC SEO LANDING PAGES)
// ============================================================================
const BRAND_LANDING_PAGES = [
  {
    slug: 'day-dien-tran-phu-bac-ninh',
    title: 'Bảng Giá Dây Điện Trần Phú Chính Hãng Tại Bắc Ninh (2026)',
    h1: 'Bảng Giá Dây Điện Trần Phú Chính Hãng Tại Bắc Ninh',
    brands: ['Trần Phú'],
    keywords: 'dây điện trần phú, dây điện trần phú bắc ninh, dây điện chính hãng, bảng giá dây điện trần phú 1.5 2.5 4.0, thiết bị điện duy phong',
    description: 'Tổng kho phân phối dây điện Trần Phú chính hãng 100% tại 549 Ngô Gia Tự, TP. Bắc Ninh. Đủ dây đơn mềm, dây đôi mềm, cáp đồng bọc 1.5 - 10mm² có tem QR chống giả. Báo giá Zalo 0968.599.951.',
    intro: 'Tổng Kho Thiết Bị Điện Duy Phong (549 Ngô Gia Tự, TP. Bắc Ninh) sẵn kho đầy đủ 71+ quy cách dây điện Trần Phú chính hãng: dây đơn mềm VCm, dây đôi mềm VCmd, dây tròn đặc VC từ 1.0mm² đến 10mm². Cam kết 100% đồng nguyên chất 99.99%, tem QR kiểm tra chính hãng, giao tận chân công trình trong 2 giờ.',
    brandFilter: 'Trần Phú'
  },
  {
    slug: 'day-dien-cadisun-bac-ninh',
    title: 'Bảng Giá Dây Cáp Điện Cadisun & Cáp Ngầm Tại Bắc Ninh (2026)',
    h1: 'Bảng Giá Dây Cáp Điện Cadisun & Cáp Ngầm Chính Hãng Bắc Ninh',
    brands: ['Cadisun'],
    keywords: 'dây điện cadisun, dây điện cáp ngầm, cáp điện cadisun bắc ninh, dây điện chính hãng, cáp ngầm dsta cadisun, thiết bị điện duy phong',
    description: 'Tổng kho phân phối 220+ mã dây cáp điện Cadisun, cáp ngầm DSTA, cáp treo 3 pha cho nhà phố và KCN Bắc Ninh (Quế Võ, Yên Phong, Tiên Sơn). Đủ CO/CQ, báo giá nhanh Zalo 0968.599.951.',
    intro: 'Dây cáp điện Cadisun là lựa chọn số 1 của nhà thầu cơ điện và chủ nhà tại Bắc Ninh nhờ lõi đồng tinh khiết, độ bền cách điện cao và giá thành tối ưu. Kho Duy Phong luôn sẵn hơn 220 mã dây dân dụng, cáp đồng trục, cáp ngầm giáp băng thép DSTA đầy đủ chứng chỉ CO/CQ.',
    brandFilter: 'Cadisun'
  },
  {
    slug: 'day-dien-cadi-gold-cadivi-bac-ninh',
    title: 'Bảng Giá Dây Cáp Điện Cadi-Gold & Cadivi Chính Hãng Bắc Ninh',
    h1: 'Bảng Giá Dây Cáp Điện Cadi-Gold & Cadivi Tại Bắc Ninh',
    brands: ['Cadi-Gold', 'Cadivi'],
    keywords: 'dây điện cadi-gold, dây điện cadivi bắc ninh, dây điện chính hãng, dây cáp điện công trình, thiết bị điện bắc ninh',
    description: 'Cung cấp 129+ mã dây cáp điện Cadi-Gold và Cadivi chính hãng tại Bắc Ninh. Chiết khấu tốt cho thợ điện & nhà thầu xây dựng. Liên hệ Tổng Kho Duy Phong Zalo 0968.599.951.',
    intro: 'Kho Thiết Bị Điện Duy Phong phân phối trực tiếp dây cáp điện Cadi-Gold (124 mã) và Cadivi chính hãng phục vụ công trình dân dụng, biệt thự và nhà xưởng tại TP. Bắc Ninh, Từ Sơn, Quế Võ, Yên Phong.',
    brandFilter: 'Cadi-Gold'
  },
  {
    slug: 'cong-tac-o-cam-brena',
    title: 'Công Tắc Ổ Cắm Brena 5 Màu Mặt Kính Cao Cấp — Bảng Giá 2026',
    h1: 'Công Tắc Ổ Cắm Brena Mặt Kính Cao Cấp Chính Hãng Bắc Ninh',
    brands: ['Brena'],
    keywords: 'công tắc ổ cắm brena, mặt công tắc, mặt ổ cắm, mặt kính brena, công tắc brena bắc ninh, thiết bị điện duy phong',
    description: 'Bảng giá đầy đủ 24 mã công tắc ổ cắm Brena mặt kính cao cấp (Trắng Ngọc, Vàng Champagne, Xám Titan, Viền Vàng Vân Dệt, Đen Viền Vàng) tại Tổng Kho Duy Phong Bắc Ninh. Zalo 0968.599.951.',
    intro: 'Công tắc ổ cắm Brena nổi bật với 5 phiên bản mặt kính cường lực và viền kim loại sang trọng, hạt bấm êm ái, tiếp điểm đồng đàn hồi cao. Kho Duy Phong sẵn đủ mặt 1/2/3 lỗ, mặt át khối và 10 loại hạt công tắc, ổ cắm, hạt mạng, chiết áp quạt.',
    brandFilter: 'Brena'
  },
  {
    slug: 'cong-tac-o-cam-panasonic-bac-ninh',
    title: 'Bảng Giá Công Tắc Ổ Cắm Panasonic & Nanoco Chính Hãng Bắc Ninh',
    h1: 'Bảng Giá Công Tắc Ổ Cắm & Thiết Bị Điện Panasonic, Nanoco Bắc Ninh',
    brands: ['Panasonic', 'Nanoco'],
    keywords: 'công tắc panasonic bắc ninh, mặt công tắc, mặt ổ cắm, panasonic wide halumie, thiết bị điện nanoco, thiết bị điện duy phong',
    description: 'Kho sẵn 408+ mã công tắc ổ cắm Panasonic dòng Wide, Halumie, Minerva, tủ điện, quạt hút và thiết bị Nanoco chính hãng tại 549 Ngô Gia Tự, TP. Bắc Ninh. Báo giá Zalo 0968.599.951.',
    intro: 'Thiết Bị Điện Duy Phong là địa chỉ phân phối uy tín hơn 400 mã sản phẩm Panasonic & Nanoco chính hãng tại Bắc Ninh: công tắc ổ cắm dòng Wide, Halumie, Refina, aptomat tép, quạt hút âm trần và ống luồn dây chất lượng cao.',
    brandFilter: 'Panasonic'
  },
  {
    slug: 'cong-tac-o-cam-sino-bac-ninh',
    title: 'Bảng Giá Công Tắc Ổ Cắm Sino S18A, S19 & Ống Luồn Dây SP Bắc Ninh',
    h1: 'Bảng Giá Thiết Bị Điện Sino (S18A, S19, Ống Ghen SP) Tại Bắc Ninh',
    brands: ['Sino'],
    keywords: 'công tắc ổ cắm sino, mặt công tắc, mặt ổ cắm, ống luồn dây điện sino sp, thiết bị điện sino bắc ninh',
    description: 'Phân phối 172+ mã công tắc ổ cắm Sino S18A, S19, đế âm, ống luồn dây cứng SP, ống ruột gà và phụ kiện thi công âm tường chính hãng tại Bắc Ninh. Zalo 0968.599.951.',
    intro: 'Dòng sản phẩm Sino Vanlock (S18A, S19) cùng hệ ống luồn dây cứng SP, ghen bán nguyệt và đế âm Sino là vật tư không thể thiếu trong mọi công trình dân dụng và chung cư tại Bắc Ninh nhờ độ bền cao và chi phí cực kỳ hợp lý.',
    brandFilter: 'Sino'
  },
  {
    slug: 'den-led-rang-dong-bac-ninh',
    title: 'Bảng Giá Đèn LED Rạng Đông Chính Hãng Tại Bắc Ninh (353+ Mã)',
    h1: 'Bảng Giá Đèn LED Rạng Đông Chính Hãng Tại Bắc Ninh',
    brands: ['Rạng Đông'],
    keywords: 'đèn led rạng đông bắc ninh, đèn mắt trâu 110/12w rạng đông, đèn âm trần rạng đông, đèn ốp trần rạng đông, thiết bị điện duy phong',
    description: 'Tổng kho 353+ mã đèn LED Rạng Đông chính hãng tại Bắc Ninh: đèn âm trần mắt trâu 110/12W, đèn đổi 3 màu, đèn ốp trần, đèn bán nguyệt, đèn pha LED công trình. Zalo 0968.599.951.',
    intro: 'Kho Duy Phong sẵn hơn 350 mã đèn LED Rạng Đông chính hãng sử dụng chip LED Samsung tuổi thọ 25.000–30.000 giờ, bảo hành chính hãng 24 tháng: đèn mắt trâu 110/12W, đèn âm trần đổi màu, đèn ốp tường 10W, đèn tuýp bán nguyệt và đèn pha ngoài trời.',
    brandFilter: 'Rạng Đông'
  },
  {
    slug: 'aptomat-ls-schneider-bac-ninh',
    title: 'Bảng Giá Aptomat LS Electric & Schneider Chính Hãng Bắc Ninh',
    h1: 'Bảng Giá Aptomat MCB, MCCB, RCBO LS & Schneider Tại Bắc Ninh',
    brands: ['LS', 'Schneider'],
    keywords: 'aptomat ls bắc ninh, aptomat chống giật rcbo schneider, mccb 3 pha ls, thiết bị đóng cắt nhà xưởng bắc ninh',
    description: 'Phân phối 127+ mã Aptomat MCB, MCCB 3 pha, khởi động từ LS Electric và Aptomat chống giật RCBO Schneider chính hãng cho nhà dân & nhà xưởng KCN Bắc Ninh. Zalo 0968.599.951.',
    intro: 'Hệ thống thiết bị đóng cắt LS Electric (Hàn Quốc) và Schneider Electric (Pháp) tại Tổng Kho Duy Phong đáp ứng đầy đủ nhu cầu bảo vệ quá tải, ngắn mạch và chống giật an toàn tuyệt đối cho hộ gia đình lẫn tủ điện 3 pha nhà xưởng KCN Yên Phong, Quế Võ.',
    brandFilter: 'LS'
  },
  {
    slug: 'thiet-bi-dien-vinakip-vanni-mpe',
    title: 'Bảng Giá Vật Tư Điện Vinakip, Vanni & Đèn Nhà Xưởng MPE Bắc Ninh',
    h1: 'Bảng Giá Thiết Bị Điện Vinakip, Vanni & Đèn LED MPE Bắc Ninh',
    brands: ['Vinakip', 'Vanni', 'MPE'],
    keywords: 'thiết bị điện vinakip, công tắc ổ cắm vanni, đèn highbay nhà xưởng mpe, vật tư điện bắc ninh',
    description: 'Kho sẵn 106+ mã bảng điện, ổ cắm chịu tải 6600W Vinakip, công tắc ổ cắm Vanni và đèn Highbay nhà xưởng MPE chính hãng tại Bắc Ninh. Báo giá Zalo 0968.599.951.',
    intro: 'Tổng hợp hơn 100 mã thiết bị điện chuyên dụng từ Vinakip (ổ cắm công suất lớn, cầu dao, phích cắm), Vanni (mặt công tắc hiện đại) và MPE (đèn Highbay 100W–200W cho nhà xưởng KCN Bắc Ninh).',
    brandFilter: 'Vinakip'
  },
  {
    slug: 'quat-dien-co-thong-nhat-bac-ninh',
    title: 'Bảng Giá Quạt Điện Cơ Thống Nhất (Vinawind) Chính Hãng Bắc Ninh',
    h1: 'Bảng Giá Quạt Điện Cơ Thống Nhất (Vinawind) Tại Bắc Ninh',
    brands: ['Điện Cơ Thống Nhất'],
    keywords: 'quạt điện cơ thống nhất, quạt vinawind bắc ninh, quạt trần quạt treo tường vinawind, thiết bị điện duy phong',
    description: 'Cung cấp 38+ mẫu quạt Điện Cơ Thống Nhất (Vinawind) chính hãng tại Bắc Ninh: quạt trần, quạt treo tường điều khiển, quạt cây, quạt thông gió công nghiệp. Zalo 0968.599.951.',
    intro: 'Quạt Điện Cơ Thống Nhất (Vinawind) nổi tiếng siêu bền, gió khỏe, động cơ dây đồng vận hành êm ái suốt nhiều năm. Kho Duy Phong có sẵn 38+ mẫu quạt dân dụng và quạt thông gió phục vụ gia đình, trường học và nhà xưởng tại Bắc Ninh.',
    brandFilter: 'Điện Cơ Thống Nhất'
  }
];

const todayIso = new Date().toISOString().slice(0, 10);
const outArticlesDir = path.join(ROOT, 'bai-viet');
const outCategoryDir = path.join(ROOT, 'danh-muc');
const outAreaDir = path.join(ROOT, 'khu-vuc');
fs.mkdirSync(outArticlesDir, { recursive: true });
fs.mkdirSync(outCategoryDir, { recursive: true });
fs.mkdirSync(outAreaDir, { recursive: true });

// ============================================================================
// 5 TRANG ĐÍCH ĐỊA PHƯƠNG THEO HUYỆN & KCN BẮC NINH (LOCAL PROGRAMMATIC SEO)
// ============================================================================
const LOCAL_AREA_PAGES = [
  {
    slug: 'thiet-bi-dien-tu-son',
    areaName: 'TP. Từ Sơn & KCN VSIP Bắc Ninh',
    title: 'Tổng Kho Thiết Bị Điện Tại TP. Từ Sơn Bắc Ninh — Giao Nhanh 2H',
    h1: 'Tổng Kho Thiết Bị Điện Chính Hãng Tại TP. Từ Sơn, Bắc Ninh',
    keywords: 'thiết bị điện từ sơn, dây điện trần phú từ sơn, cửa hàng thiết bị điện từ sơn bắc ninh, công tắc brena từ sơn, thiết bị điện duy phong',
    description: 'Cung cấp 1.648+ mã dây điện Trần Phú, Cadisun, công tắc Brena, Panasonic, đèn LED Rạng Đông giao hỏa tốc 2H tới TP. Từ Sơn, Đồng Kỵ, Đình Bảng, KCN VSIP Bắc Ninh. Zalo 0968.599.951.',
    intro: 'Tổng Kho Thiết Bị Điện Duy Phong (549 Ngô Gia Tự, TP. Bắc Ninh) phục vụ giao hỏa tốc trong 1–2 giờ tới toàn bộ phường/xã tại TP. Từ Sơn (Đình Bảng, Đồng Kỵ, Tân Hồng, Đông Ngàn, Phù Khê, Châu Khê) và KCN VSIP Bắc Ninh. Đầy đủ dây cáp Trần Phú, Cadisun, mặt kính Brena cao cấp cho nhà phố, biệt thự và showroom gỗ mỹ nghệ.',
    focusBrands: ['Trần Phú', 'Brena', 'Panasonic', 'Rạng Đông', 'LS']
  },
  {
    slug: 'vat-tu-dien-kcn-yen-phong',
    areaName: 'KCN Yên Phong & Huyện Yên Phong',
    title: 'Cung Cấp Vật Tư Điện KCN Yên Phong Bắc Ninh — Đầy Đủ CO/CQ',
    h1: 'Cung Cấp Vật Tư Điện Công Trình & Nhà Xưởng KCN Yên Phong Bắc Ninh',
    keywords: 'vật tư điện kcn yên phong, thiết bị điện yên phong bắc ninh, cáp điện 3 pha yên phong, aptomat ls yên phong, đèn highbay mpe yên phong',
    description: 'Tổng kho phân phối cáp động lực 3 pha Cadisun, cáp ngầm DSTA, Aptomat MCCB LS, Schneider, đèn Highbay MPE & Rạng Đông giao hỏa tốc vào KCN Yên Phong I, II-C và thị trấn Chờ. Đủ CO/CQ. Zalo 0968.599.951.',
    intro: 'Đáp ứng tiến độ khắt khe của các nhà thầu cơ điện M&E, xưởng phụ trợ Samsung và khu nhà trọ công nhân tại KCN Yên Phong (Yên Trung, Long Châu, Đông Phong, Thị trấn Chờ). Kho Duy Phong luôn sẵn cáp đồng Cadisun/Trần Phú, thiết bị đóng cắt LS/Schneider, đèn Highbay nhà xưởng kèm đầy đủ chứng chỉ CO/CQ.',
    focusBrands: ['Cadisun', 'LS', 'MPE', 'Rạng Đông', 'Sino']
  },
  {
    slug: 'vat-tu-dien-kcn-que-vo',
    areaName: 'KCN Quế Võ 1, 2, 3 & TX. Quế Võ',
    title: 'Cung Cấp Vật Tư Điện KCN Quế Võ 1, 2, 3 Bắc Ninh — Giá Tổng Kho',
    h1: 'Tổng Kho Vật Tư Điện Nhà Xưởng & Dân Dụng Tại TX. Quế Võ, Bắc Ninh',
    keywords: 'vật tư điện kcn quế võ, thiết bị điện quế võ bắc ninh, dây cáp điện quế võ, đèn nhà xưởng quế võ, thiết bị điện duy phong',
    description: 'Giao vật tư điện hỏa tốc 30–90 phút tới KCN Quế Võ 1, 2, 3, Phố Mới, Phương Liễu, Nam Sơn. Sẵn 1.648+ mã dây Cadisun, Trần Phú, LS, Schneider, Rạng Đông, Sino, Brena. Zalo 0968.599.951.',
    intro: 'Nằm ngay trục kết nối từ TP. Bắc Ninh đi TX. Quế Võ, đội xe kho Thiết Bị Điện Duy Phong giao hàng liên tục mỗi ngày tới KCN Quế Võ 1–2–3, Phố Mới, Phương Liễu, Bồng Lai, Đại Xuân. Hỗ trợ bóc tách bảng kê BOQ trong 30 phút, chiết khấu 5%–15% và thu hồi 100% vật tư nguyên hộp dư.',
    focusBrands: ['Cadisun', 'Trần Phú', 'LS', 'Rạng Đông', 'Vinakip']
  },
  {
    slug: 'thiet-bi-dien-tien-du-tien-son',
    areaName: 'Huyện Tiên Du & KCN Tiên Sơn, Đại Đồng',
    title: 'Thiết Bị Điện Tiên Du & KCN Tiên Sơn, Đại Đồng Hoàn Sơn Bắc Ninh',
    h1: 'Tổng Kho Thiết Bị Điện Chính Hãng Tại Tiên Du & KCN Tiên Sơn Bắc Ninh',
    keywords: 'thiết bị điện tiên du, vật tư điện kcn tiên sơn, vật tư điện đại đồng hoàn sơn, dây điện chính hãng tiên du, thiết bị điện duy phong',
    description: 'Phân phối dây cáp điện, công tắc ổ cắm, đèn LED và thiết bị đóng cắt chính hãng giao nhanh tới Thị trấn Lim, Nội Duệ, Hoàn Sơn, KCN Tiên Sơn, KCN Đại Đồng – Hoàn Sơn. Zalo 0968.599.951.',
    intro: 'Phục vụ nhanh chóng cho chủ nhà xây mới và các đội thợ điện tại Thị trấn Lim, Nội Duệ, Liên Bão, Tân Chi cùng các nhà máy trong KCN Tiên Sơn và KCN Đại Đồng – Hoàn Sơn. Cam kết 100% hàng chính hãng có tem QR xác thực nhà máy, báo giá minh bạch qua Zalo 0968.599.951.',
    focusBrands: ['Trần Phú', 'Panasonic', 'Brena', 'Sino', 'Rạng Đông']
  },
  {
    slug: 'thiet-bi-dien-thuan-thanh-bac-ninh',
    areaName: 'TX. Thuận Thành & KCN Thuận Thành 2, 3',
    title: 'Tổng Kho Thiết Bị Điện Tại Thuận Thành Bắc Ninh — Giao Tận Công Trình',
    h1: 'Cung Cấp Thiết Bị Điện Xây Nhà & KCN Tại TX. Thuận Thành, Bắc Ninh',
    keywords: 'thiết bị điện thuận thành, dây điện trần phú thuận thành, vật tư điện kcn thuận thành bắc ninh, cửa hàng thiết bị điện thuận thành',
    description: 'Tổng kho Duy Phong giao vật tư điện chính hãng tận chân công trình tại Hồ, Gia Đông, Song Hồ, Thanh Khương, KCN Thuận Thành 2 & 3. Đủ 1.648+ mã Trần Phú, Cadisun, Brena, Rạng Đông. Zalo 0968.599.951.',
    intro: 'Đáp ứng nhu cầu xây dựng nhà phố, biệt thự và nhà xưởng bùng nổ tại TX. Thuận Thành (Phường Hồ, Gia Đông, Xuân Lâm, Ninh Xá, KCN Thuận Thành 2 & 3). Đặt hàng trọn gói tại Tổng Kho Duy Phong giúp chủ nhà tiết kiệm 10%–15% so với mua lẻ, giao xe kho tận chân công trình.',
    focusBrands: ['Trần Phú', 'Cadisun', 'Brena', 'Rạng Đông', 'Điện Cơ Thống Nhất']
  }
];

const articlesWithSlugs = articles.map(a => {
  const s = getSlug(a);
  const isoDate = parseIsoDate(a.createdAt);
  return { ...a, slug: s, isoDate };
});

const generatedArticleFiles = [];
const generatedCategoryFiles = [];
const generatedAreaFiles = [];
const slugMap = {};

// Liên kết nhanh 10 danh mục (dùng ở footer/sidebar bài viết & chéo danh mục)
const categoryLinksHtml = BRAND_LANDING_PAGES.map(c =>
  `<a href="../danh-muc/${c.slug}.html" style="display:inline-block; padding:6px 12px; border-radius:999px; border:1px solid rgba(224,159,62,0.35); background:#140E0A; color:#FCD34D; font-size:0.8rem; font-weight:600; text-decoration:none;">${escHtml(c.brands.join(' / '))}</a>`
).join('\n');

// ============================================================================
// PHẦN 1: SINH TRANG BÀI VIẾT HTML TĨNH CHUẨN SEO (bai-viet/<slug>.html)
// ============================================================================
for (const art of articlesWithSlugs) {
  slugMap[art.id] = art.slug;
  const canonicalUrl = `${DOMAIN}/bai-viet/${art.slug}.html`;
  const cleanImg = (art.image || 'assets/images/cua-hang-mat-tien.jpg').split('?')[0].replace(/^\/+/, '');
  const absImgUrl = `${DOMAIN}/${cleanImg}`;
  const relImgUrl = `../${cleanImg}`;

  const related = articlesWithSlugs.filter(x => x.id !== art.id).slice(0, 3);
  const relatedHtml = related.map(r => `
    <a href="${r.slug}.html" style="display:block; background:#1C1612; border:1px solid rgba(224,159,62,0.28); border-radius:10px; padding:14px; text-decoration:none; color:#FFF8F0;">
      <div style="font-size:0.75rem; color:var(--primary-light); font-weight:700; margin-bottom:6px;">${escHtml(r.category || 'Kỹ Thuật Điện')}</div>
      <div style="font-size:0.95rem; font-weight:700; line-height:1.4; margin-bottom:6px;">${escHtml(r.title)}</div>
      <div style="font-size:0.8rem; color:#94A3B8;">Đọc chi tiết →</div>
    </a>
  `).join('');

  // Chuẩn hóa heading H1 -> H2 -> H3
  const normalizedBody = normalizeArticleHeadings(art.content || `<p>${escHtml(art.summary)}</p>`);

  // Bảng giá sản phẩm thực khớp từ js/products.js
  const matchedProds = matchProductsForArticle(art);
  const productTableHtml = matchedProds.length > 0 ? `
    <section style="margin-top:26px; padding:18px; background:#140E0A; border:1px solid rgba(224,159,62,0.38); border-radius:12px;">
      <h2 style="font-size:1.12rem; color:#FCD34D; margin:0 0 6px;"><i class="fas fa-tags"></i> Bảng Giá Tham Khảo Tại Kho Duy Phong Bắc Ninh</h2>
      <p style="font-size:0.84rem; color:#CBD5E1; margin:0 0 12px;">Giá niêm yết tham khảo trích trực tiếp từ kho 1.648+ mã hàng chính hãng. Nhắn Zalo <strong>${HOTLINE_DISPLAY}</strong> nhận chiết khấu công trình 5% – 15%.</p>
      <div style="overflow-x:auto; -webkit-overflow-scrolling:touch;">
        <table style="width:100%; border-collapse:collapse; font-size:0.86rem; min-width:520px;">
          <thead>
            <tr style="border-bottom:1px solid rgba(224,159,62,0.35); color:#FCD34D; text-align:left;">
              <th style="padding:8px 10px;">Sản phẩm</th>
              <th style="padding:8px 10px;">Hãng</th>
              <th style="padding:8px 10px;">ĐVT</th>
              <th style="padding:8px 10px; text-align:right;">Giá niêm yết</th>
            </tr>
          </thead>
          <tbody>
            ${matchedProds.map(p => `
              <tr style="border-bottom:1px solid rgba(255,255,255,0.08);">
                <td style="padding:8px 10px; color:#FFF8F0; font-weight:600;">${escHtml(p.name)}</td>
                <td style="padding:8px 10px; color:#FCD34D;">${escHtml(p.brand)}</td>
                <td style="padding:8px 10px; color:#CBD5E1;">${escHtml(p.unit || 'Cái')}</td>
                <td style="padding:8px 10px; text-align:right; color:#FDE68A; font-weight:700; white-space:nowrap;">${formatVnd(p.price)}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
      <div style="margin-top:12px; display:flex; gap:10px; flex-wrap:wrap;">
        <a href="../#catalog-section" class="btn btn-outline-gold" style="padding:7px 14px; font-size:0.82rem;"><i class="fas fa-boxes-stacked"></i> Xem Đủ 1.648+ Mã Tại Kho</a>
        <a href="${ZALO_URL}" target="_blank" class="btn btn-gold" style="padding:7px 14px; font-size:0.82rem;"><i class="fas fa-phone-alt"></i> Nhận Giá Chiết Khấu Zalo</a>
      </div>
    </section>
  ` : '';

  const articleJsonLd = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: art.title,
    description: art.summary,
    image: absImgUrl,
    datePublished: art.isoDate,
    dateModified: art.isoDate,
    author: {
      '@type': 'Person',
      name: art.author || 'Kỹ sư A Thành BN'
    },
    publisher: {
      '@type': 'Organization',
      name: 'Thiết Bị Điện Duy Phong',
      logo: {
        '@type': 'ImageObject',
        url: `${DOMAIN}/favicon-512x512.png`
      }
    },
    mainEntityOfPage: canonicalUrl
  }, null, 2);

  const breadcrumbJsonLd = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Trang Chủ', item: `${DOMAIN}/` },
      { '@type': 'ListItem', position: 2, name: 'Bài Viết', item: `${DOMAIN}/bai-viet/` },
      { '@type': 'ListItem', position: 3, name: art.title, item: canonicalUrl }
    ]
  }, null, 2);

  const faqs = extractFaqsFromHtml(normalizedBody);
  const faqSchemaTag = faqs.length > 0 ? `
    <script type="application/ld+json">${JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map(f => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a }
      }))
    }, null, 2)}</script>` : '';

  const pageHtml = `<!DOCTYPE html>
<html lang="vi">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${escHtml(art.title)} | Thiết Bị Điện Duy Phong Bắc Ninh</title>
    <meta name="description" content="${escHtml(art.summary)}">
    <meta name="robots" content="index, follow">
    <meta name="keywords" content="thiết bị điện, thiết bị điện duy phong, thiết bị điện bắc ninh, ${escHtml(art.category || '')}, dây điện chính hãng, mặt công tắc, mặt ổ cắm">
    <link rel="canonical" href="${canonicalUrl}">
    <link rel="alternate" type="application/rss+xml" title="Thiết Bị Điện Duy Phong RSS" href="${DOMAIN}/rss.xml">
    <meta property="og:type" content="article">
    <meta property="og:url" content="${canonicalUrl}">
    <meta property="og:title" content="${escHtml(art.title)}">
    <meta property="og:description" content="${escHtml(art.summary)}">
    <meta property="og:image" content="${absImgUrl}">
    <meta property="article:published_time" content="${art.isoDate}">
    <meta name="twitter:card" content="summary_large_image">
    <link rel="icon" href="/favicon.ico" sizes="any">
    <link rel="icon" type="image/png" sizes="48x48" href="/favicon-48x48.png">
    <link rel="icon" type="image/png" sizes="96x96" href="/favicon-96x96.png">
    <link rel="icon" type="image/png" sizes="192x192" href="/favicon-192x192.png">
    <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">
    <link rel="manifest" href="/site.webmanifest">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700;800&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <link rel="stylesheet" href="../css/style.css?v=20261215_seo">
    <script type="application/ld+json">${articleJsonLd}</script>
    <script type="application/ld+json">${breadcrumbJsonLd}</script>${faqSchemaTag}
    <style>
        .seo-article-wrap { max-width: 880px; margin: 28px auto 48px; padding: 28px; background: #1C1612; border: 1.5px solid var(--border-gold); border-radius: 14px; }
        .seo-breadcrumb { font-size: 0.84rem; color: var(--text-muted); margin-bottom: 14px; }
        .seo-breadcrumb a { color: var(--primary-light); text-decoration: none; }
        .seo-article-wrap h1 { font-size: 1.7rem; line-height: 1.38; color: #FFF8F0; margin: 10px 0 12px; font-weight: 800; }
        .seo-article-meta { font-size: 0.84rem; color: #94A3B8; margin-bottom: 18px; display: flex; gap: 14px; flex-wrap: wrap; }
        .seo-article-cover { width: 100%; max-height: 440px; object-fit: cover; border-radius: 10px; margin-bottom: 22px; }
        .seo-article-body { color: #E8D5C4; line-height: 1.8; font-size: 0.98rem; }
        .seo-article-body h2 { color: #FCD34D; font-size: 1.24rem; margin: 24px 0 10px; font-weight: 800; }
        .seo-article-body h3 { color: #FDE68A; font-size: 1.08rem; margin: 18px 0 8px; font-weight: 700; }
        .seo-article-body ul { padding-left: 20px; margin: 10px 0 16px; }
        .seo-article-body li { margin-bottom: 8px; }
        .seo-related-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; margin-top: 14px; }
        @media (max-width: 768px) {
            .seo-article-wrap { padding: 18px 14px; margin: 14px 0 28px; }
            .seo-article-wrap h1 { font-size: 1.3rem; }
            .seo-related-grid { grid-template-columns: 1fr; }
        }
    </style>
</head>
<body>
    <div class="topbar">
        <div class="container topbar-inner">
            <div class="topbar-left">
                <span class="topbar-badge"><i class="fas fa-shield-alt"></i> TỔNG KHO PHÂN PHỐI CHÍNH HÃNG</span>
                <span class="topbar-item"><i class="fas fa-map-marker-alt"></i> ${ADDRESS}</span>
                <a href="tel:${HOTLINE_TEL}" class="topbar-item"><i class="fas fa-phone-volume"></i> Hotline: <strong>${HOTLINE_DISPLAY}</strong></a>
            </div>
        </div>
    </div>

    <header class="site-header">
        <div class="container header-inner">
            <a href="../" class="brand-wrap"><img src="../assets/images/logo.svg" alt="Thiết Bị Điện Duy Phong" style="height: 46px; width: auto;"></a>
            <nav class="header-nav">
                <a href="../"><i class="fas fa-home"></i> Trang Chủ</a>
                <a href="../#catalog-section"><i class="fas fa-boxes-stacked"></i> Sản Phẩm</a>
                <a href="../#estimator-section"><i class="fas fa-ruler-combined"></i> Dự Toán m²</a>
                <a href="./" class="nav-active"><i class="fas fa-newspaper"></i> Bài Viết</a>
                <a href="../#boq-section"><i class="fas fa-calculator"></i> Báo Giá</a>
            </nav>
            <div class="header-actions">
                <a href="${ZALO_URL}" target="_blank" class="btn btn-gold"><i class="fas fa-phone-alt"></i> Zalo: ${HOTLINE_DISPLAY}</a>
            </div>
        </div>
    </header>

    <main class="container">
        <article class="seo-article-wrap">
            <nav class="seo-breadcrumb" aria-label="Breadcrumb">
                <a href="../">Trang Chủ</a> &rsaquo; <a href="./">Bài Viết</a> &rsaquo; <span>${escHtml(art.category || 'Kỹ Thuật Điện')}</span>
            </nav>
            <span style="display:inline-block; background:rgba(224,159,62,0.2); color:#FCD34D; padding:4px 12px; border-radius:999px; font-size:0.78rem; font-weight:700;">${escHtml(art.category || 'Kỹ Thuật Điện')}</span>
            <h1>${escHtml(art.title)}</h1>
            <div class="seo-article-meta">
                <span><i class="far fa-calendar-alt" style="color:var(--primary);"></i> <time datetime="${art.isoDate}">${escHtml(art.createdAt || art.isoDate)}</time></span>
                <span><i class="fas fa-user-edit" style="color:var(--primary);"></i> ${escHtml(art.author || 'A Thành BN')}</span>
                <span><i class="fas fa-map-marker-alt" style="color:var(--primary);"></i> Thiết Bị Điện Duy Phong • ${ADDRESS}</span>
            </div>
            <img src="${relImgUrl}" alt="${escHtml(art.title)}" class="seo-article-cover" loading="eager">
            <div class="seo-article-body">
                ${normalizedBody}
            </div>
            ${productTableHtml}
            <div style="margin-top:24px; padding:18px; background:#140E0A; border:1px dashed var(--border-gold); border-radius:10px; display:flex; justify-content:space-between; align-items:center; gap:14px; flex-wrap:wrap;">
                <div>
                    <div style="color:#FCD34D; font-weight:800; margin-bottom:4px;">Tổng Kho Thiết Bị Điện Duy Phong — ${ADDRESS}</div>
                    <div style="font-size:0.88rem; color:#E8D5C4;">Cần dự toán vật tư xây nhà hoặc báo giá 1.648+ mã hàng chính hãng? Nhắn ngay Zalo <strong>${HOTLINE_DISPLAY}</strong>.</div>
                </div>
                <div style="display:flex; gap:10px; flex-wrap:wrap;">
                    <a href="../#estimator-section" class="btn btn-outline-gold"><i class="fas fa-ruler-combined"></i> Dự Toán m²</a>
                    <a href="${ZALO_URL}" target="_blank" class="btn btn-gold"><i class="fas fa-phone-alt"></i> Báo Giá Zalo</a>
                </div>
            </div>
            <div style="margin-top:24px;">
                <div style="font-size:0.86rem; color:#CBD5E1; font-weight:700; margin-bottom:8px;">Tra cứu nhanh bảng giá theo thương hiệu tại Bắc Ninh:</div>
                <div style="display:flex; flex-wrap:wrap; gap:8px;">
                    ${categoryLinksHtml}
                </div>
            </div>
            <div style="margin-top:28px;">
                <h2 style="font-size:1.1rem; color:#FFF8F0; margin-bottom:6px;"><i class="fas fa-book-open" style="color:var(--primary);"></i> Bài Viết Liên Quan</h2>
                <div class="seo-related-grid">${relatedHtml}</div>
            </div>
        </article>
    </main>

    <footer class="site-footer">
        <div class="container">
            <div style="border-top: 1px solid var(--border-subtle); padding-top: 18px; text-align: center; font-size: 0.82rem; color: var(--text-muted);">
                © 2026 Thiết Bị Điện Duy Phong • ${ADDRESS} • Hotline/Zalo: ${HOTLINE_DISPLAY}
            </div>
        </div>
    </footer>
</body>
</html>`;

  const outPath = path.join(outArticlesDir, `${art.slug}.html`);
  fs.writeFileSync(outPath, pageHtml, 'utf8');
  generatedArticleFiles.push(`bai-viet/${art.slug}.html`);
}

// ============================================================================
// PHẦN 2: SINH 10 TRANG ĐÍCH THƯƠNG HIỆU TĨNH (danh-muc/<slug>.html)
// ============================================================================
for (const cat of BRAND_LANDING_PAGES) {
  const canonicalUrl = `${DOMAIN}/danh-muc/${cat.slug}.html`;
  const catProds = products.filter(p => cat.brands.includes(p.brand));
  const displayProds = catProds.slice(0, 40);
  const firstImg = (displayProds[0] && displayProds[0].image) ? displayProds[0].image.replace(/^\/+/, '') : 'assets/images/cua-hang-mat-tien.jpg';
  const absOgImg = `${DOMAIN}/${firstImg}`;

  const itemListJsonLd = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: cat.title,
    description: cat.description,
    url: canonicalUrl,
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: catProds.length,
      itemListElement: displayProds.slice(0, 15).map((p, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        item: {
          '@type': 'Product',
          name: p.name,
          brand: { '@type': 'Brand', name: p.brand },
          offers: {
            '@type': 'Offer',
            priceCurrency: 'VND',
            price: Number(p.price) || 0,
            availability: 'https://schema.org/InStock',
            seller: { '@type': 'Organization', name: 'Thiết Bị Điện Duy Phong' }
          }
        }
      }))
    }
  }, null, 2);

  const breadcrumbJsonLd = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Trang Chủ', item: `${DOMAIN}/` },
      { '@type': 'ListItem', position: 2, name: cat.h1, item: canonicalUrl }
    ]
  }, null, 2);

  const rowsHtml = displayProds.map((p, i) => {
    const pImg = (p.image || 'assets/images/cua-hang-mat-tien.jpg').replace(/^\/+/, '');
    return `
      <tr style="border-bottom:1px solid rgba(255,255,255,0.08);">
        <td style="padding:10px 8px; color:#94A3B8; text-align:center;">${i + 1}</td>
        <td style="padding:10px 8px;">
          <div style="display:flex; align-items:center; gap:10px;">
            <img src="../${escHtml(pImg)}" alt="${escHtml(p.name)}" loading="lazy" style="width:48px; height:48px; object-fit:cover; border-radius:6px; background:#fff; flex-shrink:0;">
            <div>
              <div style="color:#FFF8F0; font-weight:700; line-height:1.35;">${escHtml(p.name)}</div>
              <div style="font-size:0.78rem; color:#94A3B8;">${escHtml(p.spec || p.categoryName || '')}</div>
            </div>
          </div>
        </td>
        <td style="padding:10px 8px; color:#FCD34D; font-weight:600; white-space:nowrap;">${escHtml(p.brand)}</td>
        <td style="padding:10px 8px; color:#CBD5E1; white-space:nowrap;">${escHtml(p.unit || 'Cái')}</td>
        <td style="padding:10px 8px; text-align:right; color:#FDE68A; font-weight:800; white-space:nowrap;">${formatVnd(p.price)}</td>
      </tr>
    `;
  }).join('');

  const relatedArticlesForCat = articlesWithSlugs.filter(a => {
    const t = `${a.title} ${a.summary}`.toLowerCase();
    return cat.brands.some(b => t.includes(b.toLowerCase()));
  }).slice(0, 3);
  const relArts = relatedArticlesForCat.length > 0 ? relatedArticlesForCat : articlesWithSlugs.slice(0, 3);

  const catHtml = `<!DOCTYPE html>
<html lang="vi">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${escHtml(cat.title)} | Thiết Bị Điện Duy Phong</title>
    <meta name="description" content="${escHtml(cat.description)}">
    <meta name="robots" content="index, follow">
    <meta name="keywords" content="${escHtml(cat.keywords)}">
    <link rel="canonical" href="${canonicalUrl}">
    <link rel="alternate" type="application/rss+xml" title="Thiết Bị Điện Duy Phong RSS" href="${DOMAIN}/rss.xml">
    <meta property="og:type" content="website">
    <meta property="og:url" content="${canonicalUrl}">
    <meta property="og:title" content="${escHtml(cat.title)}">
    <meta property="og:description" content="${escHtml(cat.description)}">
    <meta property="og:image" content="${absOgImg}">
    <meta name="twitter:card" content="summary_large_image">
    <link rel="icon" href="/favicon.ico" sizes="any">
    <link rel="icon" type="image/png" sizes="48x48" href="/favicon-48x48.png">
    <link rel="icon" type="image/png" sizes="96x96" href="/favicon-96x96.png">
    <link rel="icon" type="image/png" sizes="192x192" href="/favicon-192x192.png">
    <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">
    <link rel="manifest" href="/site.webmanifest">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700;800&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <link rel="stylesheet" href="../css/style.css?v=20261215_seo">
    <script type="application/ld+json">${itemListJsonLd}</script>
    <script type="application/ld+json">${breadcrumbJsonLd}</script>
    <style>
        .cat-hero { background: linear-gradient(145deg, #1A130F 0%, #261C15 100%); border-bottom: 1px solid var(--border-gold); padding: 28px 0 24px; }
        .cat-hero h1 { font-size: 1.75rem; font-weight: 800; color: #FFF8F0; margin: 10px 0 10px; line-height: 1.35; }
        .cat-hero p { color: #E8D5C4; font-size: 0.94rem; line-height: 1.65; max-width: 820px; }
        .cat-box { margin: 22px 0 36px; padding: 20px; background: #1C1612; border: 1.5px solid var(--border-gold); border-radius: 14px; }
        .cat-table-wrap { overflow-x: auto; -webkit-overflow-scrolling: touch; }
        .cat-table { width: 100%; border-collapse: collapse; font-size: 0.88rem; min-width: 580px; }
        .cat-related-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; margin-top: 12px; }
        @media (max-width: 768px) {
            .cat-hero h1 { font-size: 1.32rem; }
            .cat-box { padding: 14px 12px; }
            .cat-related-grid { grid-template-columns: 1fr; }
        }
    </style>
</head>
<body>
    <div class="topbar">
        <div class="container topbar-inner">
            <div class="topbar-left">
                <span class="topbar-badge"><i class="fas fa-shield-alt"></i> TỔNG KHO PHÂN PHỐI CHÍNH HÃNG</span>
                <span class="topbar-item"><i class="fas fa-map-marker-alt"></i> ${ADDRESS}</span>
                <a href="tel:${HOTLINE_TEL}" class="topbar-item"><i class="fas fa-phone-volume"></i> Hotline: <strong>${HOTLINE_DISPLAY}</strong></a>
            </div>
        </div>
    </div>

    <header class="site-header">
        <div class="container header-inner">
            <a href="../" class="brand-wrap"><img src="../assets/images/logo.svg" alt="Thiết Bị Điện Duy Phong" style="height: 46px; width: auto;"></a>
            <nav class="header-nav">
                <a href="../"><i class="fas fa-home"></i> Trang Chủ</a>
                <a href="../#catalog-section" class="nav-active"><i class="fas fa-boxes-stacked"></i> Sản Phẩm</a>
                <a href="../#estimator-section"><i class="fas fa-ruler-combined"></i> Dự Toán m²</a>
                <a href="../bai-viet/"><i class="fas fa-newspaper"></i> Bài Viết</a>
                <a href="../#boq-section"><i class="fas fa-calculator"></i> Báo Giá</a>
            </nav>
            <div class="header-actions">
                <a href="${ZALO_URL}" target="_blank" class="btn btn-gold"><i class="fas fa-phone-alt"></i> Zalo: ${HOTLINE_DISPLAY}</a>
            </div>
        </div>
    </header>

    <section class="cat-hero">
        <div class="container">
            <nav style="font-size:0.84rem; color:#94A3B8; margin-bottom:8px;">
                <a href="../" style="color:var(--primary-light); text-decoration:none;">Trang Chủ</a> &rsaquo; <span>${escHtml(cat.brands.join(' / '))}</span>
            </nav>
            <span style="display:inline-block; background:rgba(224,159,62,0.2); color:#FCD34D; padding:4px 12px; border-radius:999px; font-size:0.78rem; font-weight:700;">SẴN KHO ${catProds.length} MÃ CHÍNH HÃNG TẠI BẮC NINH</span>
            <h1>${escHtml(cat.h1)}</h1>
            <p>${escHtml(cat.intro)}</p>
            <div style="margin-top:16px; display:flex; gap:10px; flex-wrap:wrap;">
                <a href="${ZALO_URL}" target="_blank" class="btn btn-gold"><i class="fas fa-phone-alt"></i> Nhận Chiết Khấu 5% – 15% Qua Zalo</a>
                <a href="../#catalog-section" class="btn btn-outline-gold"><i class="fas fa-calculator"></i> Lập Bảng Kê Báo Giá Ngay</a>
            </div>
        </div>
    </section>

    <main class="container">
        <section class="cat-box">
            <div style="display:flex; justify-content:space-between; align-items:center; gap:12px; flex-wrap:wrap; margin-bottom:14px;">
                <h2 style="font-size:1.2rem; color:#FCD34D; margin:0;"><i class="fas fa-list-ul"></i> Bảng Giá Niêm Yết ${escHtml(cat.brands.join(' & '))} (Hiển thị ${displayProds.length}/${catProds.length} mã tiêu biểu)</h2>
                <a href="../#catalog-section" style="color:#FCD34D; font-size:0.86rem; font-weight:700; text-decoration:none;">Xem đủ ${catProds.length} mã tại trang chủ →</a>
            </div>
            <div class="cat-table-wrap">
                <table class="cat-table">
                    <thead>
                        <tr style="border-bottom:1.5px solid rgba(224,159,62,0.45); color:#FCD34D; text-align:left;">
                            <th style="padding:10px 8px; width:44px; text-align:center;">STT</th>
                            <th style="padding:10px 8px;">Tên sản phẩm &amp; Quy cách</th>
                            <th style="padding:10px 8px;">Thương hiệu</th>
                            <th style="padding:10px 8px;">ĐVT</th>
                            <th style="padding:10px 8px; text-align:right;">Giá tham khảo</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${rowsHtml}
                    </tbody>
                </table>
            </div>
            <div style="margin-top:18px; padding:16px; background:#140E0A; border:1px dashed var(--border-gold); border-radius:10px; display:flex; justify-content:space-between; align-items:center; gap:12px; flex-wrap:wrap;">
                <div style="color:#E8D5C4; font-size:0.88rem;">Cần báo giá chiết khấu riêng cho nhà phố 3–5 tầng hoặc dự án KCN Bắc Ninh? Gửi danh sách qua Zalo <strong style="color:#FCD34D;">${HOTLINE_DISPLAY}</strong> — phản hồi trong 15 phút.</div>
                <a href="${ZALO_URL}" target="_blank" class="btn btn-gold"><i class="fab fa-whatsapp"></i> Chat Zalo A Thành</a>
            </div>
        </section>

        <section style="margin-bottom:32px;">
            <h2 style="font-size:1.1rem; color:#FFF8F0; margin-bottom:10px;"><i class="fas fa-layer-group" style="color:var(--primary);"></i> Danh Mục Thương Hiệu Khác Tại Kho Duy Phong</h2>
            <div style="display:flex; flex-wrap:wrap; gap:8px;">
                ${BRAND_LANDING_PAGES.map(o => `<a href="${o.slug}.html" style="display:inline-block; padding:7px 14px; border-radius:999px; border:1px solid ${o.slug === cat.slug ? '#FCD34D' : 'rgba(224,159,62,0.35)'}; background:${o.slug === cat.slug ? 'rgba(224,159,62,0.22)' : '#1C1612'}; color:#FCD34D; font-size:0.82rem; font-weight:700; text-decoration:none;">${escHtml(o.brands.join(' / '))}</a>`).join('\n')}
            </div>
        </section>

        <section style="margin-bottom:44px;">
            <h2 style="font-size:1.1rem; color:#FFF8F0; margin-bottom:10px;"><i class="fas fa-book-open" style="color:var(--primary);"></i> Cẩm Nang Kỹ Thuật Liên Quan</h2>
            <div class="cat-related-grid">
                ${relArts.map(r => `
                  <a href="../bai-viet/${r.slug}.html" style="display:block; background:#1C1612; border:1px solid rgba(224,159,62,0.28); border-radius:10px; padding:14px; text-decoration:none; color:#FFF8F0;">
                    <div style="font-size:0.75rem; color:var(--primary-light); font-weight:700; margin-bottom:6px;">${escHtml(r.category || 'Kỹ Thuật Điện')}</div>
                    <div style="font-size:0.95rem; font-weight:700; line-height:1.4; margin-bottom:6px;">${escHtml(r.title)}</div>
                    <div style="font-size:0.8rem; color:#94A3B8;">Đọc chi tiết →</div>
                  </a>
                `).join('')}
            </div>
        </section>
    </main>

    <footer class="site-footer">
        <div class="container">
            <div style="border-top: 1px solid var(--border-subtle); padding-top: 18px; text-align: center; font-size: 0.82rem; color: var(--text-muted);">
                © 2026 Thiết Bị Điện Duy Phong • ${ADDRESS} • Hotline/Zalo: ${HOTLINE_DISPLAY}
            </div>
        </div>
    </footer>
</body>
</html>`;

  fs.writeFileSync(path.join(outCategoryDir, `${cat.slug}.html`), catHtml, 'utf8');
  generatedCategoryFiles.push(`danh-muc/${cat.slug}.html`);
}

// ============================================================================
// PHẦN 2.5: SINH 5 TRANG ĐÍCH ĐỊA PHƯƠNG HUYỆN & KCN BẮC NINH (khu-vuc/<slug>.html)
// ============================================================================
for (const area of LOCAL_AREA_PAGES) {
  const canonicalUrl = `${DOMAIN}/khu-vuc/${area.slug}.html`;
  const areaProds = [];
  for (const b of area.focusBrands) {
    const matches = products.filter(p => p.brand === b && Number(p.price) > 0).slice(0, 3);
    areaProds.push(...matches);
  }
  const topProds = areaProds.slice(0, 12);

  const serviceJsonLd = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: 'Phân phối & Giao hỏa tốc thiết bị điện chính hãng',
    name: area.title,
    description: area.description,
    areaServed: { '@type': 'Place', name: area.areaName + ', Bắc Ninh' },
    provider: {
      '@type': 'HardwareStore',
      name: 'Thiết Bị Điện Duy Phong',
      url: `${DOMAIN}/`,
      telephone: '+84968599951',
      address: {
        '@type': 'PostalAddress',
        streetAddress: '549 Ngô Gia Tự, Phường Ninh Xá',
        addressLocality: 'TP. Bắc Ninh',
        addressRegion: 'Bắc Ninh',
        addressCountry: 'VN'
      }
    }
  }, null, 2);

  const breadcrumbJsonLd = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Trang Chủ', item: `${DOMAIN}/` },
      { '@type': 'ListItem', position: 2, name: area.areaName, item: canonicalUrl }
    ]
  }, null, 2);

  const areaRowsHtml = topProds.map((p, i) => `
    <tr style="border-bottom:1px solid rgba(255,255,255,0.08);">
      <td style="padding:9px 8px; color:#94A3B8; text-align:center;">${i + 1}</td>
      <td style="padding:9px 8px; color:#FFF8F0; font-weight:600;">${escHtml(p.name)}</td>
      <td style="padding:9px 8px; color:#FCD34D; white-space:nowrap;">${escHtml(p.brand)}</td>
      <td style="padding:9px 8px; color:#CBD5E1; white-space:nowrap;">${escHtml(p.unit || 'Cái')}</td>
      <td style="padding:9px 8px; text-align:right; color:#FDE68A; font-weight:800; white-space:nowrap;">${formatVnd(p.price)}</td>
    </tr>
  `).join('');

  const areaHtml = `<!DOCTYPE html>
<html lang="vi">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${escHtml(area.title)} | Thiết Bị Điện Duy Phong</title>
    <meta name="description" content="${escHtml(area.description)}">
    <meta name="robots" content="index, follow">
    <meta name="keywords" content="${escHtml(area.keywords)}">
    <link rel="canonical" href="${canonicalUrl}">
    <link rel="alternate" type="application/rss+xml" title="Thiết Bị Điện Duy Phong RSS" href="${DOMAIN}/rss.xml">
    <meta property="og:type" content="website">
    <meta property="og:url" content="${canonicalUrl}">
    <meta property="og:title" content="${escHtml(area.title)}">
    <meta property="og:description" content="${escHtml(area.description)}">
    <meta property="og:image" content="${DOMAIN}/assets/images/cua-hang-mat-tien.jpg">
    <meta name="twitter:card" content="summary_large_image">
    <link rel="icon" href="/favicon.ico" sizes="any">
    <link rel="icon" type="image/png" sizes="48x48" href="/favicon-48x48.png">
    <link rel="icon" type="image/png" sizes="96x96" href="/favicon-96x96.png">
    <link rel="icon" type="image/png" sizes="192x192" href="/favicon-192x192.png">
    <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">
    <link rel="manifest" href="/site.webmanifest">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700;800&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <link rel="stylesheet" href="../css/style.css?v=20261217_local">
    <script type="application/ld+json">${serviceJsonLd}</script>
    <script type="application/ld+json">${breadcrumbJsonLd}</script>
    <style>
        .area-hero { background: linear-gradient(145deg, #1A130F 0%, #261C15 100%); border-bottom: 1px solid var(--border-gold); padding: 28px 0 24px; }
        .area-hero h1 { font-size: 1.72rem; font-weight: 800; color: #FFF8F0; margin: 10px 0; line-height: 1.35; }
        .area-hero p { color: #E8D5C4; font-size: 0.94rem; line-height: 1.65; max-width: 840px; }
        .area-grid-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; margin: 20px 0; }
        .area-card { background: #1C1612; border: 1px solid rgba(224,159,62,0.3); border-radius: 12px; padding: 16px; }
        .area-box { margin: 20px 0 32px; padding: 20px; background: #1C1612; border: 1.5px solid var(--border-gold); border-radius: 14px; }
        .area-table-wrap { overflow-x: auto; -webkit-overflow-scrolling: touch; }
        .area-table { width: 100%; border-collapse: collapse; font-size: 0.88rem; min-width: 540px; }
        @media (max-width: 768px) {
            .area-hero h1 { font-size: 1.3rem; }
            .area-grid-3 { grid-template-columns: 1fr; }
            .area-box { padding: 14px 12px; }
        }
    </style>
</head>
<body>
    <div class="topbar">
        <div class="container topbar-inner">
            <div class="topbar-left">
                <span class="topbar-badge"><i class="fas fa-truck-fast"></i> GIAO HỎA TỐC 2H TẠI ${escHtml(area.areaName.toUpperCase())}</span>
                <span class="topbar-item"><i class="fas fa-map-marker-alt"></i> ${ADDRESS}</span>
                <a href="tel:${HOTLINE_TEL}" class="topbar-item"><i class="fas fa-phone-volume"></i> Hotline: <strong>${HOTLINE_DISPLAY}</strong></a>
            </div>
        </div>
    </div>

    <header class="site-header">
        <div class="container header-inner">
            <a href="../" class="brand-wrap"><img src="../assets/images/logo.svg" alt="Thiết Bị Điện Duy Phong" style="height: 46px; width: auto;"></a>
            <nav class="header-nav">
                <a href="../"><i class="fas fa-home"></i> Trang Chủ</a>
                <a href="../#catalog-section"><i class="fas fa-boxes-stacked"></i> Sản Phẩm</a>
                <a href="../#estimator-section"><i class="fas fa-ruler-combined"></i> Dự Toán m²</a>
                <a href="../bai-viet/"><i class="fas fa-newspaper"></i> Bài Viết</a>
                <a href="../#boq-section"><i class="fas fa-calculator"></i> Báo Giá</a>
            </nav>
            <div class="header-actions">
                <a href="${ZALO_URL}" target="_blank" class="btn btn-gold"><i class="fas fa-phone-alt"></i> Zalo: ${HOTLINE_DISPLAY}</a>
            </div>
        </div>
    </header>

    <section class="area-hero">
        <div class="container">
            <nav style="font-size:0.84rem; color:#94A3B8; margin-bottom:8px;">
                <a href="../" style="color:var(--primary-light); text-decoration:none;">Trang Chủ</a> &rsaquo; <span>Khu Vực Giao Hàng</span> &rsaquo; <span>${escHtml(area.areaName)}</span>
            </nav>
            <span style="display:inline-block; background:rgba(224,159,62,0.2); color:#FCD34D; padding:4px 12px; border-radius:999px; font-size:0.78rem; font-weight:700;">TỔNG KHO DUY PHONG • PHỤC VỤ ${escHtml(area.areaName.toUpperCase())}</span>
            <h1>${escHtml(area.h1)}</h1>
            <p>${escHtml(area.intro)}</p>
            <div style="margin-top:16px; display:flex; gap:10px; flex-wrap:wrap;">
                <a href="${ZALO_URL}" target="_blank" class="btn btn-gold"><i class="fas fa-phone-alt"></i> Nhận Báo Giá Giao Tận Nơi (Zalo)</a>
                <a href="../#estimator-section" class="btn btn-outline-gold"><i class="fas fa-ruler-combined"></i> Tính Dự Toán Vật Tư Theo m²</a>
            </div>
        </div>
    </section>

    <main class="container">
        <div class="area-grid-3">
            <div class="area-card">
                <div style="color:#FCD34D; font-weight:800; margin-bottom:6px;"><i class="fas fa-truck-fast"></i> Giao Hỏa Tốc Trong 2 Giờ</div>
                <div style="font-size:0.86rem; color:#E8D5C4; line-height:1.55;">Xe tải kho Duy Phong chạy tuyến hằng ngày tới ${escHtml(area.areaName)}, giao tận chân công trình dân dụng và cổng KCN.</div>
            </div>
            <div class="area-card">
                <div style="color:#FCD34D; font-weight:800; margin-bottom:6px;"><i class="fas fa-qrcode"></i> 100% Tem QR &amp; Đủ CO/CQ</div>
                <div style="font-size:0.86rem; color:#E8D5C4; line-height:1.55;">Đầy đủ giấy xuất xưởng, kiểm định chất lượng CO/CQ nhà máy Trần Phú, Cadisun, LS, Schneider, Rạng Đông, Brena.</div>
            </div>
            <div class="area-card">
                <div style="color:#FCD34D; font-weight:800; margin-bottom:6px;"><i class="fas fa-rotate-left"></i> Thu Hồi Hàng Dư 100%</div>
                <div style="font-size:0.86rem; color:#E8D5C4; line-height:1.55;">Chủ nhà &amp; thợ điện tại ${escHtml(area.areaName)} hoàn toàn yên tâm: dây nguyên cuộn hoặc thiết bị nguyên hộp dư được nhập lại 100%.</div>
            </div>
        </div>

        <section class="area-box">
            <h2 style="font-size:1.18rem; color:#FCD34D; margin:0 0 12px;"><i class="fas fa-tags"></i> Bảng Giá Vật Tư Điện Phổ Biến Giao Tại ${escHtml(area.areaName)}</h2>
            <div class="area-table-wrap">
                <table class="area-table">
                    <thead>
                        <tr style="border-bottom:1.5px solid rgba(224,159,62,0.45); color:#FCD34D; text-align:left;">
                            <th style="padding:9px 8px; width:44px; text-align:center;">STT</th>
                            <th style="padding:9px 8px;">Sản phẩm chính hãng</th>
                            <th style="padding:9px 8px;">Thương hiệu</th>
                            <th style="padding:9px 8px;">ĐVT</th>
                            <th style="padding:9px 8px; text-align:right;">Giá tham khảo</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${areaRowsHtml}
                    </tbody>
                </table>
            </div>
            <div style="margin-top:16px; display:flex; gap:10px; flex-wrap:wrap; align-items:center; justify-content:space-between;">
                <span style="font-size:0.86rem; color:#CBD5E1;">Chiết khấu riêng <strong>5% – 15%</strong> theo khối lượng công trình.</span>
                <a href="${ZALO_URL}" target="_blank" class="btn btn-gold"><i class="fab fa-whatsapp"></i> Gửi Bảng Kê Nhận Giá Sỉ Zalo</a>
            </div>
        </section>

        <section style="margin-bottom:28px;">
            <h2 style="font-size:1.08rem; color:#FFF8F0; margin-bottom:10px;">Khu Vực Giao Hàng Khác Tại Bắc Ninh:</h2>
            <div style="display:flex; flex-wrap:wrap; gap:8px;">
                ${LOCAL_AREA_PAGES.map(o => `<a href="${o.slug}.html" style="display:inline-block; padding:7px 14px; border-radius:999px; border:1px solid ${o.slug === area.slug ? '#FCD34D' : 'rgba(224,159,62,0.35)'}; background:${o.slug === area.slug ? 'rgba(224,159,62,0.22)' : '#1C1612'}; color:#FCD34D; font-size:0.82rem; font-weight:700; text-decoration:none;">${escHtml(o.areaName)}</a>`).join('\n')}
            </div>
        </section>

        <section style="margin-bottom:40px;">
            <h2 style="font-size:1.08rem; color:#FFF8F0; margin-bottom:10px;">Tra Cứu Bảng Giá Theo Thương Hiệu:</h2>
            <div style="display:flex; flex-wrap:wrap; gap:8px;">
                ${categoryLinksHtml}
            </div>
        </section>
    </main>

    <footer class="site-footer">
        <div class="container">
            <div style="border-top: 1px solid var(--border-subtle); padding-top: 18px; text-align: center; font-size: 0.82rem; color: var(--text-muted);">
                © 2026 Thiết Bị Điện Duy Phong • ${ADDRESS} • Hotline/Zalo: ${HOTLINE_DISPLAY}
            </div>
        </div>
    </footer>
</body>
</html>`;

  fs.writeFileSync(path.join(outAreaDir, `${area.slug}.html`), areaHtml, 'utf8');
  generatedAreaFiles.push(`khu-vuc/${area.slug}.html`);
}

// ============================================================================
// PHẦN 3: BƠM DANH SÁCH LINK TĨNH VÀO bai-viet/index.html ĐỂ GOOGLEBOT ĐỌC NGAY
// ============================================================================
const articlesIndexPath = path.join(outArticlesDir, 'index.html');
if (fs.existsSync(articlesIndexPath)) {
  let idxHtml = fs.readFileSync(articlesIndexPath, 'utf8');
  const staticListBlock = `<!-- SEO_STATIC_ARTICLES_START -->
        <noscript>
            <div style="margin:18px 0; padding:18px; background:#1C1612; border:1px solid rgba(224,159,62,0.3); border-radius:12px;">
                <h2 style="color:#FCD34D; font-size:1.1rem; margin-bottom:10px;">Danh sách bài viết kỹ thuật &amp; báo giá thiết bị điện Bắc Ninh</h2>
                <ul style="padding-left:18px; line-height:1.9;">
                    ${articlesWithSlugs.map(a => `<li><a href="${a.slug}.html" style="color:#FFF8F0;">${escHtml(a.title)}</a> (${escHtml(a.createdAt || a.isoDate)})</li>`).join('\n                    ')}
                </ul>
            </div>
        </noscript>
        <nav aria-label="Danh mục thương hiệu thiết bị điện" style="margin:10px 0 28px; padding:16px; background:#1C1612; border:1px solid rgba(224,159,62,0.28); border-radius:12px;">
            <div style="font-size:0.86rem; color:#FCD34D; font-weight:700; margin-bottom:10px;"><i class="fas fa-tags"></i> Bảng Giá Chuyên Sâu Theo Thương Hiệu Tại Bắc Ninh:</div>
            <div style="display:flex; flex-wrap:wrap; gap:8px;">
                ${BRAND_LANDING_PAGES.map(c => `<a href="../danh-muc/${c.slug}.html" style="display:inline-block; padding:6px 12px; border-radius:999px; border:1px solid rgba(224,159,62,0.35); background:#140E0A; color:#FFF8F0; font-size:0.8rem; text-decoration:none;">${escHtml(c.brands.join(' / '))}</a>`).join('\n                ')}
            </div>
        </nav>
        <!-- SEO_STATIC_ARTICLES_END -->`;

  if (/<!-- SEO_STATIC_ARTICLES_START -->[\s\S]*?<!-- SEO_STATIC_ARTICLES_END -->/.test(idxHtml)) {
    idxHtml = idxHtml.replace(/<!-- SEO_STATIC_ARTICLES_START -->[\s\S]*?<!-- SEO_STATIC_ARTICLES_END -->/, staticListBlock);
  } else {
    idxHtml = idxHtml.replace('<div class="articles-page-grid" id="allArticlesGrid"></div>', `<div class="articles-page-grid" id="allArticlesGrid"></div>\n        ${staticListBlock}`);
  }
  fs.writeFileSync(articlesIndexPath, idxHtml, 'utf8');
}

// ============================================================================
// PHẦN 4: SINH SITEMAP.XML (CHUẨN LASTMOD RIÊNG TỪNG BÀI + 10 TRANG HÃNG) & RSS.XML
// ============================================================================
const sitemapUrls = [
  `  <url>\n    <loc>${DOMAIN}/</loc>\n    <lastmod>${todayIso}</lastmod>\n    <changefreq>daily</changefreq>\n    <priority>1.0</priority>\n  </url>`,
  `  <url>\n    <loc>${DOMAIN}/bai-viet/</loc>\n    <lastmod>${todayIso}</lastmod>\n    <changefreq>daily</changefreq>\n    <priority>0.9</priority>\n  </url>`,
  ...BRAND_LANDING_PAGES.map(c =>
    `  <url>\n    <loc>${DOMAIN}/danh-muc/${c.slug}.html</loc>\n    <lastmod>${todayIso}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>0.9</priority>\n  </url>`
  ),
  ...LOCAL_AREA_PAGES.map(a =>
    `  <url>\n    <loc>${DOMAIN}/khu-vuc/${a.slug}.html</loc>\n    <lastmod>${todayIso}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>0.9</priority>\n  </url>`
  ),
  ...articlesWithSlugs.map(art =>
    `  <url>\n    <loc>${DOMAIN}/bai-viet/${art.slug}.html</loc>\n    <lastmod>${art.isoDate}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>0.8</priority>\n  </url>`
  )
];

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapUrls.join('\n')}\n</urlset>\n`;
fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), sitemapXml, 'utf8');

const rssItems = articlesWithSlugs.slice(0, 30).map(art => {
  const link = `${DOMAIN}/bai-viet/${art.slug}.html`;
  const pubDate = new Date(`${art.isoDate}T08:00:00+07:00`).toUTCString();
  return `    <item>
      <title>${escHtml(art.title)}</title>
      <link>${link}</link>
      <guid isPermaLink="true">${link}</guid>
      <pubDate>${pubDate}</pubDate>
      <category>${escHtml(art.category || 'Kỹ Thuật Điện')}</category>
      <description>${escHtml(art.summary)}</description>
    </item>`;
}).join('\n');

const rssXml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Thiết Bị Điện Duy Phong Bắc Ninh — Cẩm Nang &amp; Báo Giá</title>
    <link>${DOMAIN}/</link>
    <description>Tổng kho 1.648+ mã thiết bị điện chính hãng tại 549 Ngô Gia Tự, TP. Bắc Ninh. Hotline/Zalo: ${HOTLINE_DISPLAY}.</description>
    <language>vi-VN</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <atom:link href="${DOMAIN}/rss.xml" rel="self" type="application/rss+xml" />
${rssItems}
  </channel>
</rss>
`;
fs.writeFileSync(path.join(ROOT, 'rss.xml'), rssXml, 'utf8');

// Xuất manifest để Hermes Auto Publisher đọc trực tiếp danh sách file vừa build
const manifest = {
  builtAt: new Date().toISOString(),
  articleCount: generatedArticleFiles.length,
  categoryCount: generatedCategoryFiles.length,
  areaCount: generatedAreaFiles.length,
  sitemapUrlCount: sitemapUrls.length,
  slugMap,
  articleFiles: generatedArticleFiles,
  categoryFiles: generatedCategoryFiles,
  areaFiles: generatedAreaFiles
};
fs.writeFileSync(path.join(__dirname, '.seo_build_manifest.json'), JSON.stringify(manifest, null, 2), 'utf8');

console.log(`Generated ${generatedArticleFiles.length} static articles + ${generatedCategoryFiles.length} brand pages + ${generatedAreaFiles.length} local area pages + rss.xml + sitemap.xml (${sitemapUrls.length} URLs)!`);
