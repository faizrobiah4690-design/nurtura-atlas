import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

const HERO_BG_PATH =
  'C:/Users/sklei/.gemini/antigravity/brain/df7f84ac-5139-425f-9d6b-66cb28bb807d/abi_ummi_hero_cover_v2_1797557778733.jpg';
const NEWSREADER_FONT_PATH = path.join(
  ROOT_DIR,
  'node_modules/@fontsource-variable/newsreader/files/newsreader-latin-wght-normal.woff2'
);
const SANS_FONT_PATH = path.join(
  ROOT_DIR,
  'node_modules/@fontsource-variable/plus-jakarta-sans/files/plus-jakarta-sans-latin-wght-normal.woff2'
);

const OUT_PATHS = [
  path.join(ROOT_DIR, 'public', 'og-preview-my.jpg'),
  path.join(ROOT_DIR, 'public', 'og-preview.jpg'),
];

function toDataUri(filePath, mimeType) {
  if (!fs.existsSync(filePath)) {
    throw new Error(`Missing required asset: ${filePath}`);
  }
  const b64 = fs.readFileSync(filePath).toString('base64');
  return `data:${mimeType};base64,${b64}`;
}

async function main() {
  const heroBgUri = toDataUri(HERO_BG_PATH, 'image/jpeg');
  const serifFontUri = toDataUri(NEWSREADER_FONT_PATH, 'font/woff2');
  const sansFontUri = toDataUri(SANS_FONT_PATH, 'font/woff2');

  const html = `<!doctype html>
<html lang="ms">
  <head>
    <meta charset="UTF-8" />
    <style>
      @font-face {
        font-family: 'NewsreaderLocal';
        src: url('${serifFontUri}') format('woff2');
        font-weight: 200 800;
        font-style: normal;
        font-display: block;
      }
      @font-face {
        font-family: 'PlusJakartaLocal';
        src: url('${sansFontUri}') format('woff2');
        font-weight: 200 800;
        font-style: normal;
        font-display: block;
      }
      * {
        box-sizing: border-box;
        margin: 0;
        padding: 0;
      }
      html, body {
        width: 1200px;
        height: 630px;
        overflow: hidden;
        background: #F6F3EC;
        font-family: 'PlusJakartaLocal', system-ui, sans-serif;
        color: #1F1A17;
      }
      .canvas {
        position: relative;
        width: 1200px;
        height: 630px;
        background-image: url('${heroBgUri}');
        background-size: cover;
        background-position: center;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        padding: 46px 60px 42px;
      }
      .scrim {
        position: absolute;
        inset: 0;
        background: linear-gradient(
          90deg,
          rgba(246, 243, 236, 0.96) 0%,
          rgba(246, 243, 236, 0.91) 48%,
          rgba(246, 243, 236, 0.45) 74%,
          rgba(246, 243, 236, 0.04) 94%,
          rgba(246, 243, 236, 0) 100%
        );
        pointer-events: none;
      }
      .content {
        position: relative;
        z-index: 2;
        display: flex;
        flex-direction: column;
        height: 100%;
        justify-content: space-between;
      }
      .topbar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 16px;
      }
      .brand-row {
        display: flex;
        align-items: center;
        gap: 12px;
      }
      .brand-mark {
        width: 34px;
        height: 34px;
        border-radius: 8px;
        border: 1.5px solid rgba(180, 75, 42, 0.35);
        background: rgba(255, 253, 249, 0.9);
        display: flex;
        align-items: center;
        justify-content: center;
        color: #B44B2A;
      }
      .brand-name {
        font-family: 'NewsreaderLocal', Georgia, serif;
        font-size: 26px;
        font-weight: 700;
        letter-spacing: -0.02em;
        color: #1F1A17;
      }
      .brand-sep {
        color: rgba(31, 26, 23, 0.28);
        font-size: 20px;
        margin: 0 2px;
      }
      .brand-sub {
        font-size: 16px;
        font-weight: 600;
        color: #4E463F;
      }
      .lang-pill {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        padding: 7px 14px;
        border-radius: 999px;
        background: rgba(255, 253, 249, 0.92);
        border: 1px solid rgba(31, 26, 23, 0.14);
        font-size: 13px;
        font-weight: 700;
        letter-spacing: 0.05em;
        color: #1F1A17;
      }
      .lang-pill .bm-tag {
        color: #B44B2A;
      }
      .hero {
        max-width: 675px;
        margin-top: 8px;
      }
      .accent-rule {
        width: 48px;
        height: 3.5px;
        border-radius: 2px;
        background: #B44B2A;
        margin-bottom: 20px;
      }
      h1 {
        font-family: 'NewsreaderLocal', Georgia, serif;
        font-size: 56px;
        line-height: 1.08;
        font-weight: 700;
        letter-spacing: -0.025em;
        color: #1F1A17;
        margin-bottom: 18px;
      }
      .subtitle {
        font-size: 21px;
        line-height: 1.46;
        font-weight: 500;
        color: #3B342E;
        max-width: 620px;
        margin-bottom: 26px;
      }
      .pillars {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 24px;
      }
      .pillar {
        display: inline-flex;
        align-items: center;
        gap: 9px;
        font-size: 15px;
        font-weight: 700;
        color: #2A2420;
      }
      .dot {
        width: 9px;
        height: 9px;
        border-radius: 999px;
      }
      .dot-science { background: #B44B2A; }
      .dot-practice { background: #5A6B47; }
      .dot-islamic { background: #2B625C; }
      .footer {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding-top: 16px;
        border-top: 1px solid rgba(31, 26, 23, 0.14);
        font-size: 15px;
      }
      .footer-left {
        font-weight: 600;
        color: #4E463F;
      }
      .footer-right {
        font-weight: 700;
        color: #B44B2A;
        background: rgba(255, 253, 249, 0.88);
        padding: 4px 12px;
        border-radius: 999px;
        border: 1px solid rgba(180, 75, 42, 0.2);
      }
    </style>
  </head>
  <body>
    <main class="canvas">
      <div class="scrim"></div>
      <div class="content">
        <header class="topbar">
          <div class="brand-row">
            <div class="brand-mark">
              <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M12 7v14" />
                <path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z" />
              </svg>
            </div>
            <span class="brand-name">Nurtura Atlas</span>
            <span class="brand-sep">|</span>
            <span class="brand-sub">Kurikulum &amp; Atlas Keibubapaan</span>
          </div>
          <div class="lang-pill">
            <span class="bm-tag">BM UTAMA</span>
            <span>&middot;</span>
            <span>ENGLISH</span>
          </div>
        </header>

        <section class="hero">
          <div class="accent-rule"></div>
          <h1>Rumah Tenang. Hati Terdidik.<br />Dari Bayi Hingga Dewasa.</h1>
          <p class="subtitle">
            50 buku keibubapaan utama, kurikulum 7 langkah, 18 skrip saat genting &amp; audio suara manusia dalam Bahasa Melayu &amp; English.
          </p>
          <div class="pillars">
            <span class="pillar"><span class="dot dot-science"></span>Sains Otak &amp; Psikologi</span>
            <span class="pillar"><span class="dot dot-practice"></span>Seni &amp; Praktik Keluarga</span>
            <span class="pillar"><span class="dot dot-islamic"></span>Hikmah Wahyu &amp; Sejagat</span>
          </div>
        </section>

        <footer class="footer">
          <span class="footer-left">Panduan Ibu Ayah Malaysia &amp; Global &nbsp;&middot;&nbsp; Makmal Interaktif &nbsp;&middot;&nbsp; Kad Kongsi</span>
          <span class="footer-right">nurtura-atlas.myedulab.workers.dev</span>
        </footer>
      </div>
    </main>
  </body>
</html>`;

  const browser = await chromium.launch({
    channel: 'msedge',
    headless: true,
    args: ['--disable-gpu', '--no-sandbox'],
  });

  try {
    const context = await browser.newContext({
      viewport: { width: 1200, height: 630 },
      deviceScaleFactor: 1,
    });
    const page = await context.newPage();
    await page.setContent(html, { waitUntil: 'load' });
    await page.evaluate(async () => {
      if (document.fonts && document.fonts.ready) {
        await document.fonts.ready;
      }
    });

    const buffer = await page.screenshot({
      type: 'jpeg',
      quality: 90,
      clip: { x: 0, y: 0, width: 1200, height: 630 },
    });

    for (const outPath of OUT_PATHS) {
      fs.writeFileSync(outPath, buffer);
      const stat = fs.statSync(outPath);
      if (stat.size <= 40 * 1024 || stat.size >= 280 * 1024) {
        throw new Error(`Unexpected OG image size (${stat.size} bytes) at ${outPath}`);
      }
      console.log(`[og] Wrote ${path.relative(ROOT_DIR, outPath)} (${(stat.size / 1024).toFixed(1)} KB)`);
    }

    await context.close();
  } finally {
    await browser.close();
  }
}

main().catch((err) => {
  console.error('[og] Failed:', err);
  process.exit(1);
});
