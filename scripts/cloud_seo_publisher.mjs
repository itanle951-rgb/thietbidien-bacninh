import fs from 'fs';
import path from 'path';
import { execFileSync } from 'child_process';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DOMAIN = 'https://thietbidien-bacninh.com';
const INDEXNOW_KEY = 'duyphongbacninh2026indexnowkey0968599951';

const GEMINI_API_KEY = process.env.GEMINI_API_KEY || '';
const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN || '';
const TELEGRAM_CHAT_ID = process.env.TELEGRAM_CHAT_ID || '';
const FB_PAGE_ID = (process.env.FB_PAGE_ID || '').trim();
const FB_PAGE_ACCESS_TOKEN = (process.env.FB_PAGE_ACCESS_TOKEN || '').trim();

const PRIORITY_TOPICS = [
  'Mặt ổ cắm và mặt công tắc âm tường: Cách chọn Brena, Panasonic, Sino bền đẹp chống lỏng phích',
  'Quạt Điện Cơ Thống Nhất (Vinawind) chính hãng tại Bắc Ninh: Bảng giá quạt trần, quạt treo tường 2026',
  'Thiết bị điện Bắc Ninh mua ở đâu uy tín? Top tiêu chí chọn tổng kho vật tư xây nhà giá gốc',
  'Dây điện chính hãng Trần Phú, Cadisun, Cadivi: Bảng giá & cách chọn đúng tiết diện không lo hàng giả',
  'Công tắc ổ cắm Sino S18A, S19 và ống luồn dây điện cứng Sino SP: Bảng giá vật tư điện Bắc Ninh'
];

const TOPICS = [
  'Thiết Bị Điện Duy Phong 549 Ngô Gia Tự Bắc Ninh: Địa chỉ tổng kho vật tư điện chính hãng giá gốc',
  'Bảng giá dây điện Trần Phú 1.5mm2, 2.5mm2, 4.0mm2 mới nhất tại Bắc Ninh',
  'Báo giá cáp điện Cadisun và Cadivi chính hãng cho nhà thầu công trình Bắc Ninh',
  'Hướng dẫn chọn công tắc ổ cắm Panasonic Wide, Halumie và Sino S18A S19 cho nhà phố',
  'Review chi tiết 5 màu mặt kính công tắc Brena và cách phối màu theo nội thất',
  'Đèn LED âm trần đổi màu và đèn bán nguyệt Rạng Đông: Cách tính số lượng theo m2 phòng',
  'So sánh Aptomat MCB, MCCB LS Electric và Schneider cho tủ điện nhà dân và nhà xưởng',
  'Quạt Điện Cơ Thống Nhất (Vinawind) và quạt hút Panasonic: Lựa chọn bền bỉ cho gia đình',
  'Ống luồn dây điện cứng Sino SP, ghen bán nguyệt và phụ kiện đi dây âm tường chuẩn kỹ thuật',
  'Vật tư điện Vinakip: Bảng điện, cầu dao hộp, ổ cắm chịu tải 6600W-8000W cho gia đình và xưởng',
  'Cách lập bảng dự toán vật tư điện nhà ống 3 đến 5 tầng không phát sinh chi phí',
  'So sánh dây điện Trần Phú và Cadi-Gold: Nên chọn hãng nào cho công trình nhà phố Bắc Ninh?',
  'Bảng giá mặt công tắc ổ cắm Vanni và Panasonic Minerva cho biệt thự hiện đại',
  'Trọn bộ thiết bị điện nhà 2 tầng 100m2 hết bao nhiêu tiền tại Bắc Ninh?',
  'Chọn mặt công tắc màu trắng, vàng champagne hay xám titan để không bị lỗi thời sau 10 năm',
  'Đèn mắt trâu 110/12W Rạng Đông và đèn ốp trần 10W: Bố trí ánh sáng chuẩn từng phòng',
  '5 sai lầm thường gặp khi tự mua dây điện và thiết bị đóng cắt xây nhà mới',
  'Cách kiểm tra tem QR chống hàng giả dây cáp Trần Phú, Cadisun và thiết bị điện chính hãng',
  'Dây điện cáp ngầm DSTA Cadisun và cáp ngầm hạ thế: Tiêu chuẩn chôn ngầm cho biệt thự & nhà xưởng',
  'Checklist nghiệm thu hệ thống điện âm tường trước khi trát tường và đóng trần thạch cao',
  'Hướng dẫn chia lộ điện cho bếp từ, bình nóng lạnh, điều hòa chuẩn an toàn không nhảy át',
  'Cách tính chọn dây điện tổng vào nhà 1 pha và 3 pha chịu tải điều hòa mùa hè Bắc Ninh',
  'Sơ đồ đấu nối công tắc cầu thang 2 chiều và công tắc trung gian 3 chiều đơn giản dễ hiểu',
  'Tại sao nên lắp Aptomat chống giật RCBO riêng cho bình nóng lạnh và máy giặt?',
  'Khoảng cách lắp đặt đèn LED âm trần phòng khách, phòng ngủ không bị chói mắt',
  'Kinh nghiệm đi dây mạng LAN Cat6 và cáp tivi âm tường không bị nhiễu sóng điện',
  'Tiêu chuẩn chiều cao lắp ổ cắm, công tắc, tủ điện âm tường cho nhà ở Việt Nam',
  'Cách chọn chiết áp quạt trần và công tắc 20A bình nóng lạnh bền bỉ không đánh tia lửa điện',
  'Giải pháp chiếu sáng Highbay MPE và tủ điện tổng 3 pha cho nhà xưởng KCN Quế Võ, Yên Phong',
  'Cung cấp vật tư điện công trình KCN Tiên Sơn, VSIP Bắc Ninh: Đầy đủ CO/CQ, giao hỏa tốc 2H',
  'Cách chọn khởi động từ (Contactor) và rơ le nhiệt LS bảo vệ động cơ 3 pha nhà xưởng',
  'Tiêu chuẩn chọn cáp điện 3 pha 4 lõi Cadisun cho xưởng sản xuất cơ khí tại Bắc Ninh',
  'Báo giá thiết bị điện cho dãy nhà trọ công nhân tại Yên Phong, Quế Võ tiết kiệm bền bỉ',
  'Giải pháp chiếu sáng đèn pha LED Rạng Đông và đèn đường cho sân bãi, kho hàng Bắc Ninh',
  'Chính sách chiết khấu và thu hồi vật tư điện nguyên hộp dư cho nhà thầu tại Duy Phong Bắc Ninh',
  'Cách bóc tách khối lượng vật tư điện từ bản vẽ CAD trong 30 phút cho chủ đầu tư',
  'Nguyên nhân Aptomat chống giật nhảy liên tục vào mùa nồm ẩm miền Bắc và cách xử lý',
  'Dấu hiệu nhận biết dây điện âm tường bị quá tải cần nâng cấp ngay trước mùa nắng nóng',
  'Cách tính công suất chịu tải của ổ cắm đa năng khi dùng đồng thời nồi lẩu, bếp từ, lò vi sóng',
  'Hướng dẫn bảo trì tủ điện gia đình định kỳ 6 tháng giúp phòng chống cháy nổ tuyệt đối',
  'Có nên thay toàn bộ bóng tuýp huỳnh quang cũ sang đèn LED bán nguyệt Rạng Đông?',
  'Kinh nghiệm chọn quạt thông gió nhà vệ sinh và phòng kín giúp nhà luôn khô thoáng'
];

const FALLBACK_IMAGES = [
  'assets/images/cua-hang-mat-tien.jpg',
  'assets/images/products/day-don-tran-phu.jpg',
  'assets/images/products/day-cap-cadisun.jpg',
  'assets/images/products/cong-tac-brenna-vang.jpg',
  'assets/images/products/den-am-tran-rang-dong.jpg',
  'assets/images/products/aptomat-rcbo-schneider.jpg',
  'assets/images/products/aptomat-mccb-ls.jpg'
];

function getVnDateParts() {
  const now = new Date(Date.now() + 7 * 3600 * 1000);
  const dd = String(now.getUTCDate()).padStart(2, '0');
  const mm = String(now.getUTCMonth() + 1).padStart(2, '0');
  const yyyy = String(now.getUTCFullYear());
  const hh = String(now.getUTCHours()).padStart(2, '0');
  const mi = String(now.getUTCMinutes()).padStart(2, '0');
  const ss = String(now.getUTCSeconds()).padStart(2, '0');
  return { vnDate: `${dd}/${mm}/${yyyy}`, verTag: `${yyyy}${mm}${dd}_${hh}${mi}${ss}` };
}

function loadExistingArticles() {
  const txt = fs.readFileSync(path.join(ROOT, 'js', 'articles-data.js'), 'utf8');
  const titles = [...txt.matchAll(/"title"\s*:\s*"([^"]+)"/g)].map(m => m[1]);
  const dates = [...txt.matchAll(/"createdAt"\s*:\s*"([^"]+)"/g)].map(m => m[1]);
  const images = [...txt.matchAll(/"image"\s*:\s*"([^"]+)"/g)].map(m => m[1]);
  return { txt, titles, dates, images };
}

function normWordSet(s) {
  const stop = new Set(['cho', 'tai', 'bac', 'ninh', 'cua', 'voi', 'cac', 'nhung', 'khi', 'nhu', 'the', 'nao', 'hay', 'trong', 'theo', 'moi', 'nhat', 'chinh', 'hang', 'thiet', 'dien']);
  return new Set(
    String(s || '')
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd').replace(/Đ/g, 'D')
      .toLowerCase().replace(/[^a-z0-9\s]/g, ' ')
      .split(/\s+/).filter(w => w.length >= 2 && !stop.has(w))
  );
}

function titleJaccard(a, b) {
  const sa = normWordSet(a), sb = normWordSet(b);
  if (!sa.size || !sb.size) return 0;
  let inter = 0;
  for (const w of sa) if (sb.has(w)) inter++;
  return inter / (sa.size + sb.size - inter);
}

function pickNextTopic(existingTitles) {
  // Ưu tiên phủ sạch 5 từ khóa mục tiêu còn thiếu trước tiên
  for (const pCand of PRIORITY_TOPICS) {
    const isDup = existingTitles.some(old => titleJaccard(pCand, old) >= 0.35);
    if (!isDup) return pCand;
  }
  const dayIdx = Math.floor(Date.now() / 86400000) % TOPICS.length;
  const ordered = [...TOPICS.slice(dayIdx), ...TOPICS.slice(0, dayIdx)];
  for (const cand of ordered) {
    const isDup = existingTitles.some(old => titleJaccard(cand, old) >= 0.35);
    if (!isDup) return cand;
  }
  return ordered[0];
}

function slugifyImgName(s) {
  return String(s || '')
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd').replace(/Đ/g, 'D')
    .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60);
}

function generateCloudCoverImage(title, category, existingImages) {
  const slug = slugifyImgName(title) || `bai-viet-${Math.floor(Date.now() / 1000)}`;
  const relImg = `assets/images/${slug}-${Math.floor(Date.now() / 1000)}.jpg`;
  const absImg = path.join(ROOT, relImg);
  const pyScript = path.join(ROOT, 'scripts', 'generate_cloud_banner.py');
  if (fs.existsSync(pyScript)) {
    for (const pyBin of ['python3', 'python']) {
      try {
        execFileSync(pyBin, [pyScript, '--title', title, '--category', category || 'Kỹ Thuật Điện', '--out', absImg], { stdio: 'inherit' });
        if (fs.existsSync(absImg) && fs.statSync(absImg).size > 10000) {
          return relImg;
        }
      } catch (e) {
        // Thử binary python tiếp theo
      }
    }
  }
  return pickUniqueImage(existingImages);
}

function pickUniqueImage(existingImages) {
  const recent = new Set(existingImages.slice(0, 5));
  for (const img of FALLBACK_IMAGES) {
    if (fs.existsSync(path.join(ROOT, img)) && !recent.has(img)) return img;
  }
  return 'assets/images/cua-hang-mat-tien.jpg';
}

async function generateWithGemini(topic, existingTitles) {
  if (!GEMINI_API_KEY) {
    throw new Error('Thiếu GEMINI_API_KEY trong GitHub Actions Secrets.');
  }
  const prompt = `Bạn là Kỹ sư Trưởng & Chuyên gia SEO cho Tổng Kho Thiết Bị Điện Duy Phong (https://thietbidien-bacninh.com/), 549 Ngô Gia Tự, P. Ninh Xá, TP. Bắc Ninh, Hotline/Zalo duy nhất: 0968.599.951.
DANH SÁCH BÀI ĐÃ ĐĂNG (KHÔNG TRÙNG TIÊU ĐỀ):
${existingTitles.slice(0, 20).map(t => `- ${t}`).join('\n')}

Hãy viết 1 bài chuẩn SEO hoàn toàn mới dài 850-1100 từ về chủ đề: "${topic}".
Yêu cầu bắt buộc:
- Tiêu đề 55-75 ký tự chứa từ khóa chính, không trùng bài cũ.
- Nội dung HTML5 dùng <h2> (3-4 mục chính), <p>, <ul><li>, <strong>.
- Chèn 2 internal links:
  1) <a href="https://thietbidien-bacninh.com/#estimator-section" style="color:#FCD34D;">Máy tính dự toán vật tư điện theo m²</a>
  2) <a href="https://thietbidien-bacninh.com/#catalog-section" style="color:#FCD34D;">Bảng giá 1.648+ thiết bị điện chính hãng Duy Phong</a>
- Có mục <h2>Câu hỏi thường gặp (FAQ)</h2> gồm 2 câu dạng <ul><li><strong>Câu hỏi?</strong> Trả lời...</li></ul>.
- Kết bài chuẩn NAP: Thiết Bị Điện Duy Phong – 549 Ngô Gia Tự, P. Ninh Xá, TP. Bắc Ninh – Hotline/Zalo: 0968.599.951. Tuyệt đối viết đúng tên hãng Brena và không ghi số 0904.511.227.

Trả về JSON hợp lệ với 4 key: title, category, summary, content_html.`;

  const models = ['gemini-3.5-flash-lite', 'gemini-3.1-flash-lite', 'gemini-2.5-flash-lite', 'gemini-2.5-flash', 'gemini-flash-lite-latest', 'gemini-flash-latest'];
  for (const m of models) {
    try {
      const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${m}:generateContent?key=${GEMINI_API_KEY}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { responseMimeType: 'application/json', temperature: 0.7 }
        })
      });
      if (!res.ok) {
        const errBody = await res.text();
        console.warn(`[!] Model ${m} HTTP ${res.status}: ${errBody.slice(0, 180)}`);
        continue;
      }
      const data = await res.json();
      let raw = (data?.candidates?.[0]?.content?.parts?.[0]?.text || '').trim();
      raw = raw.replace(/^```json\s*/i, '').replace(/^```\s*/i, '').replace(/\s*```$/i, '').trim();
      const firstBrace = raw.indexOf('{');
      const lastBrace = raw.lastIndexOf('}');
      if (firstBrace !== -1 && lastBrace > firstBrace) raw = raw.slice(firstBrace, lastBrace + 1);
      const parsed = JSON.parse(raw);
      if (parsed && parsed.title && parsed.content_html) {
        console.log(`[OK] Sinh bài thành công bằng model ${m}`);
        return parsed;
      }
    } catch (e) {
      console.warn(`[!] Model ${m} lỗi:`, e.message);
    }
  }
  throw new Error('Tất cả model Gemini đều bận — dừng xuất bản để tránh Thin Content.');
}

async function pingIndexNow(urls) {
  try {
    const res = await fetch('https://api.indexnow.org/indexnow', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({
        host: 'thietbidien-bacninh.com',
        key: INDEXNOW_KEY,
        keyLocation: `${DOMAIN}/${INDEXNOW_KEY}.txt`,
        urlList: urls
      })
    });
    console.log(`[✓] IndexNow status: ${res.status}`);
  } catch (e) {
    console.warn('[!] IndexNow warning:', e.message);
  }
}

async function publishToFacebookPage(artObj, liveUrl) {
  if (!FB_PAGE_ID || !FB_PAGE_ACCESS_TOKEN) {
    console.log('[i] Chưa cấu hình FB_PAGE_ID / FB_PAGE_ACCESS_TOKEN — bỏ qua đăng Fanpage Facebook.');
    return '';
  }
  const message =
    `⚡ ${artObj.title}\n\n` +
    `${artObj.summary}\n\n` +
    `👉 Xem chi tiết & bảng giá thực tế tại đây:\n${liveUrl}\n\n` +
    `🏪 TỔNG KHO THIẾT BỊ ĐIỆN DUY PHONG — 1.648+ MÃ CHÍNH HÃNG\n` +
    `📍 549 Ngô Gia Tự, P. Ninh Xá, TP. Bắc Ninh\n` +
    `📞 Hotline / Zalo báo giá chiết khấu: 0968.599.951\n` +
    `🚚 Giao hỏa tốc 2H TP. Bắc Ninh, Từ Sơn, KCN Yên Phong, Quế Võ, Tiên Sơn!\n\n` +
    `#ThietBiDienDuyPhong #ThietBiDienBacNinh #DayDienTranPhu #DayDienCadisun #CongTacBrena #DenLedRangDong`;

  try {
    const body = new URLSearchParams({
      message,
      link: liveUrl,
      access_token: FB_PAGE_ACCESS_TOKEN
    });
    const res = await fetch(`https://graph.facebook.com/v21.0/${FB_PAGE_ID}/feed`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body
    });
    const data = await res.json();
    if (res.ok && data.id) {
      const fbUrl = `https://www.facebook.com/${data.id}`;
      console.log(`[✓] Đã tự động đăng Fanpage Facebook: ${fbUrl}`);
      return fbUrl;
    }
    console.warn('[!] Facebook Graph API warning:', JSON.stringify(data).slice(0, 200));
  } catch (e) {
    console.warn('[!] Facebook auto-post warning:', e.message);
  }
  return '';
}

async function sendTelegram(msg) {
  if (!TELEGRAM_BOT_TOKEN || !TELEGRAM_CHAT_ID) return;
  try {
    await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: TELEGRAM_CHAT_ID, text: msg, parse_mode: 'HTML' })
    });
  } catch (e) {
    console.warn('[!] Telegram warning:', e.message);
  }
}

async function main() {
  const { vnDate, verTag } = getVnDateParts();
  const { txt, titles, dates, images } = loadExistingArticles();

  // Chống đăng trùng ngày nếu Hermes Local đã đăng sáng hôm nay
  if (dates.includes(vnDate) && process.env.FORCE_PUBLISH !== 'true') {
    console.log(`[i] Đã có bài đăng ngày ${vnDate} (từ Hermes Local). Cloud bỏ qua để tránh đăng đúp.`);
    return;
  }

  const topic = pickNextTopic(titles);
  console.log(`[+] Cloud SEO Publisher chọn chủ đề: ${topic}`);

  const art = await generateWithGemini(topic, titles);

  // Quality Gate & chuẩn hóa Brena / Hotline
  for (const k of ['title', 'summary', 'content_html']) {
    art[k] = String(art[k] || '')
      .replace(/\b(Bretina|Brenna)\b/gi, 'Brena')
      .replace(/0904[\.\s-]?511[\.\s-]?227/g, '0968.599.951');
  }
  const plainWords = art.content_html.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
  if (plainWords < 420) {
    throw new Error(`Quality Gate chặn bài mỏng (${plainWords} từ < 420 từ).`);
  }

  const artId = `art-${Math.floor(Date.now() / 1000)}`;
  const coverImageRel = generateCloudCoverImage(art.title.trim(), (art.category || 'Kỹ Thuật Điện').trim(), images);
  const newObj = {
    id: artId,
    title: art.title.trim(),
    category: (art.category || 'Kỹ Thuật Điện').trim(),
    author: 'A Thành BN',
    createdAt: vnDate,
    summary: art.summary.trim(),
    image: coverImageRel,
    content: art.content_html
  };

  const match = txt.match(/window\.ALL_SEO_ARTICLES\s*=\s*\[/);
  if (!match) throw new Error('Không tìm thấy window.ALL_SEO_ARTICLES trong js/articles-data.js');

  const insertPos = match.index + match[0].length;
  const newJs = txt.slice(0, insertPos) + '\n' + JSON.stringify(newObj, null, 2) + ',\n' + txt.slice(insertPos);
  const articlesJsPath = path.join(ROOT, 'js', 'articles-data.js');
  fs.writeFileSync(articlesJsPath, newJs, 'utf8');

  // Verify cú pháp JS bằng node --check
  execFileSync('node', ['--check', articlesJsPath], { stdio: 'inherit' });

  // Bump ?v= trong index.html và bai-viet/index.html
  for (const rel of ['index.html', 'bai-viet/index.html']) {
    const p = path.join(ROOT, rel);
    if (fs.existsSync(p)) {
      const h = fs.readFileSync(p, 'utf8').replace(/articles-data\.js\?v=[A-Za-z0-9_]+/g, `articles-data.js?v=${verTag}`);
      fs.writeFileSync(p, h, 'utf8');
    }
  }

  // Build toàn bộ trang tĩnh + 10 trang hãng + sitemap.xml + rss.xml
  execFileSync('node', [path.join(ROOT, 'scripts', 'build_seo_pages.js')], { stdio: 'inherit' });

  const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'scripts', '.seo_build_manifest.json'), 'utf8'));
  const slug = manifest.slugMap?.[artId] || '';
  const liveUrl = slug ? `${DOMAIN}/bai-viet/${slug}.html` : `${DOMAIN}/bai-viet/`;

  await pingIndexNow([liveUrl, `${DOMAIN}/bai-viet/`, `${DOMAIN}/`]);
  const fbUrl = await publishToFacebookPage(newObj, liveUrl);
  const fbLine = fbUrl ? `\n📘 Fanpage: ${fbUrl}` : '';
  await sendTelegram(`☁️ <b>[CLOUD SEO] ĐÃ TỰ ĐỘNG ĐĂNG BÀI MỚI (${vnDate})</b>\n\n📰 <b>${newObj.title}</b>\n🔗 ${liveUrl}${fbLine}\n✅ Quality Gate: PASS (${plainWords} từ) • IndexNow: Đã ping`);
  console.log(`[✓] Cloud SEO Publisher hoàn tất: ${liveUrl}`);
}

main().catch(err => {
  console.error('[X] Cloud SEO Publisher dừng an toàn:', err.message);
  process.exit(1);
});
