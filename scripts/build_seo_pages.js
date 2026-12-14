const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
global.window = {};
require(path.join(ROOT, 'js', 'articles-data.js'));
const articles = global.window.ALL_SEO_ARTICLES || [];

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
  return (s || '').toString()
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function getSlug(art) {
  if (art.id && /^[a-z0-9-]{15,}$/.test(art.id) && !art.id.startsWith('art-')) {
    return art.id;
  }
  return slugify(art.title) || art.id;
}

const outDir = path.join(ROOT, 'bai-viet');
fs.mkdirSync(outDir, { recursive: true });

const todayIso = new Date().toISOString().slice(0, 10);
const slugMap = {};
const generatedFiles = [];

const articlesWithSlugs = articles.map(a => {
  const s = getSlug(a);
  slugMap[a.id] = s;
  return { ...a, slug: s };
});

for (const art of articlesWithSlugs) {
  const canonicalUrl = `https://thietbidien-bacninh.com/bai-viet/${art.slug}.html`;
  const cleanImg = (art.image || 'assets/images/cua-hang-mat-tien.jpg').split('?')[0].replace(/^\/+/, '');
  const absImgUrl = `https://thietbidien-bacninh.com/${cleanImg}`;
  const relImgUrl = `../${cleanImg}`;

  const related = articlesWithSlugs.filter(x => x.id !== art.id).slice(0, 3);
  const relatedHtml = related.map(r => `
    <a href="${r.slug}.html" style="display:block; background:#1C1612; border:1px solid rgba(224,159,62,0.28); border-radius:10px; padding:14px; text-decoration:none; color:#FFF8F0;">
      <div style="font-size:0.75rem; color:var(--primary-light); font-weight:700; margin-bottom:6px;">${escHtml(r.category || 'Kỹ Thuật Điện')}</div>
      <div style="font-size:0.95rem; font-weight:700; line-height:1.4; margin-bottom:6px;">${escHtml(r.title)}</div>
      <div style="font-size:0.8rem; color:#94A3B8;">Đọc chi tiết →</div>
    </a>
  `).join('');

  const articleJsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": art.title,
    "description": art.summary,
    "image": absImgUrl,
    "author": {
      "@type": "Person",
      "name": art.author || "Kỹ sư A Thành BN"
    },
    "publisher": {
      "@type": "Organization",
      "name": "Thiết Bị Điện Duy Phong",
      "logo": {
        "@type": "ImageObject",
        "url": "https://thietbidien-bacninh.com/assets/images/logo.svg"
      }
    },
    "mainEntityOfPage": canonicalUrl
  }, null, 2);

  const breadcrumbJsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Trang Chủ", "item": "https://thietbidien-bacninh.com/" },
      { "@type": "ListItem", "position": 2, "name": "Bài Viết", "item": "https://thietbidien-bacninh.com/bai-viet/" },
      { "@type": "ListItem", "position": 3, "name": art.title, "item": canonicalUrl }
    ]
  }, null, 2);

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
    <meta property="og:type" content="article">
    <meta property="og:url" content="${canonicalUrl}">
    <meta property="og:title" content="${escHtml(art.title)}">
    <meta property="og:description" content="${escHtml(art.summary)}">
    <meta property="og:image" content="${absImgUrl}">
    <meta name="twitter:card" content="summary_large_image">
    <link rel="icon" type="image/svg+xml" href="../assets/images/logo-icon.svg">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700;800&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <link rel="stylesheet" href="../css/style.css?v=20261214_seo">
    <script type="application/ld+json">${articleJsonLd}</script>
    <script type="application/ld+json">${breadcrumbJsonLd}</script>
    <style>
        .seo-article-wrap { max-width: 860px; margin: 28px auto 48px; padding: 28px; background: #1C1612; border: 1.5px solid var(--border-gold); border-radius: 14px; }
        .seo-breadcrumb { font-size: 0.84rem; color: var(--text-muted); margin-bottom: 14px; }
        .seo-breadcrumb a { color: var(--primary-light); text-decoration: none; }
        .seo-article-wrap h1 { font-size: 1.7rem; line-height: 1.38; color: #FFF8F0; margin: 10px 0 12px; font-weight: 800; }
        .seo-article-meta { font-size: 0.84rem; color: #94A3B8; margin-bottom: 18px; display: flex; gap: 14px; flex-wrap: wrap; }
        .seo-article-cover { width: 100%; max-height: 440px; object-fit: cover; border-radius: 10px; margin-bottom: 22px; }
        .seo-article-body { color: #E8D5C4; line-height: 1.8; font-size: 0.98rem; }
        .seo-article-body h3 { color: #FCD34D; font-size: 1.18rem; margin: 22px 0 10px; }
        .seo-article-body ul { padding-left: 20px; margin: 10px 0 16px; }
        .seo-article-body li { margin-bottom: 8px; }
        .seo-related-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; margin-top: 14px; }
        @media (max-width: 768px) {
            .seo-article-wrap { padding: 18px 16px; margin: 16px 12px 32px; }
            .seo-article-wrap h1 { font-size: 1.32rem; }
            .seo-related-grid { grid-template-columns: 1fr; }
        }
    </style>
</head>
<body>
    <div class="topbar">
        <div class="container topbar-inner">
            <div class="topbar-left">
                <span class="topbar-badge"><i class="fas fa-shield-alt"></i> TỔNG KHO PHÂN PHỐI CHÍNH HÃNG</span>
                <span class="topbar-item"><i class="fas fa-map-marker-alt"></i> 549 Ngô Gia Tự - Ninh Xá - TP. Bắc Ninh</span>
                <a href="tel:0968599951" class="topbar-item"><i class="fas fa-phone-volume"></i> Hotline: <strong>0968.599.951</strong></a>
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
                <a href="https://zalo.me/0968599951" target="_blank" class="btn btn-gold"><i class="fas fa-phone-alt"></i> Zalo: 0968.599.951</a>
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
                <span><i class="far fa-calendar-alt" style="color:var(--primary);"></i> ${escHtml(art.createdAt || todayIso)}</span>
                <span><i class="fas fa-user-edit" style="color:var(--primary);"></i> ${escHtml(art.author || 'A Thành BN')}</span>
                <span><i class="fas fa-map-marker-alt" style="color:var(--primary);"></i> Thiết Bị Điện Duy Phong • 549 Ngô Gia Tự, TP. Bắc Ninh</span>
            </div>
            <img src="${relImgUrl}" alt="${escHtml(art.title)}" class="seo-article-cover" loading="eager">
            <div class="seo-article-body">
                ${art.content || `<p>${escHtml(art.summary)}</p>`}
            </div>
            <div style="margin-top:26px; padding:18px; background:#140E0A; border:1px dashed var(--border-gold); border-radius:10px; display:flex; justify-content:space-between; align-items:center; gap:14px; flex-wrap:wrap;">
                <div>
                    <div style="color:#FCD34D; font-weight:800; margin-bottom:4px;">Tổng Kho Thiết Bị Điện Duy Phong — 549 Ngô Gia Tự, TP. Bắc Ninh</div>
                    <div style="font-size:0.88rem; color:#E8D5C4;">Cần dự toán vật tư xây nhà hoặc báo giá 1.648+ mã hàng chính hãng? Nhắn ngay Zalo <strong>0968.599.951</strong>.</div>
                </div>
                <div style="display:flex; gap:10px; flex-wrap:wrap;">
                    <a href="../#estimator-section" class="btn btn-outline-gold"><i class="fas fa-ruler-combined"></i> Dự Toán m²</a>
                    <a href="https://zalo.me/0968599951" target="_blank" class="btn btn-gold"><i class="fas fa-phone-alt"></i> Báo Giá Zalo</a>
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
                © 2026 Thiết Bị Điện Duy Phong • 549 Ngô Gia Tự, Ninh Xá, TP. Bắc Ninh • Hotline/Zalo: 0968.599.951
            </div>
        </div>
    </footer>
</body>
</html>`;

  const outPath = path.join(outDir, `${art.slug}.html`);
  fs.writeFileSync(outPath, pageHtml, 'utf8');
  generatedFiles.push(`bai-viet/${art.slug}.html`);
}

// Generate comprehensive sitemap.xml with all static article pages
const sitemapUrls = [
  `  <url>\n    <loc>https://thietbidien-bacninh.com/</loc>\n    <lastmod>${todayIso}</lastmod>\n    <changefreq>daily</changefreq>\n    <priority>1.0</priority>\n  </url>`,
  `  <url>\n    <loc>https://thietbidien-bacninh.com/bai-viet/</loc>\n    <lastmod>${todayIso}</lastmod>\n    <changefreq>daily</changefreq>\n    <priority>0.9</priority>\n  </url>`,
  ...articlesWithSlugs.map(art =>
    `  <url>\n    <loc>https://thietbidien-bacninh.com/bai-viet/${art.slug}.html</loc>\n    <lastmod>${todayIso}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>0.8</priority>\n  </url>`
  )
];

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapUrls.join('\n')}\n</urlset>\n`;
fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), sitemapXml, 'utf8');

console.log(`Generated ${generatedFiles.length} static SEO article pages & updated sitemap.xml (${sitemapUrls.length} URLs)!`);
