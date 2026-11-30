// White text over photos: axe cannot measure it, so this does. For each state hero (and the commercial hero) at 1440 and 390: hide the text,
// screenshot the hero, and for every text line take the 90th-percentile brightness of the pixels under it (overlay included). AA needs 4.5:1
// for normal text and 3:1 for large text (the headline). Usage: node scripts/with-server.mjs -- node scripts/check-hero-contrast.mjs [baseUrl]
import { chromium } from 'playwright-core';
import sharp from 'sharp';

const base = process.argv[2] || 'http://localhost:3200';
const PAGES = ['arizona', 'california', 'florida', 'nevada', 'oregon', 'tennessee', 'texas', 'utah', 'virginia', 'washington'].map((s) => [`/states/${s}`, '.n-pagehero--skyfull']).concat([['/commercial-financing', '.c-hero']]);
// Every city hero too (the photo city pages and the Nevada city pages). CITIES=0 skips them.
if (process.env.CITIES !== '0') {
  const { CITY_PAGES, cityPath } = await import('../src/content/city-pages.js');
  for (const s of ['henderson', 'las-vegas', 'summerlin', 'north-las-vegas', 'reno', 'boulder-city']) PAGES.push([`/states/nevada/${s}`, '.n-pagehero--skyfull']);
  for (const k of Object.keys(CITY_PAGES)) PAGES.push([cityPath(k), '.n-pagehero--skyfull']);
}
const lum = (r, g, b) => { const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
let fails = 0;
const browser = await chromium.launch();
for (const w of [1440, 390]) {
  for (const [path, sel] of PAGES) {
    const page = await browser.newPage({ viewport: { width: w, height: w > 900 ? 900 : 844 }, deviceScaleFactor: 1 });
    await page.goto(base + path, { waitUntil: 'networkidle' });
    await page.waitForTimeout(400);
    const boxes = await page.evaluate((s) => {
      const hero = document.querySelector(s);
      const hr = hero.getBoundingClientRect();
      const own = (e) => { const c = e.cloneNode(true); c.querySelectorAll('.n-btn, .c-btn').forEach((x) => x.remove()); return c.textContent.trim(); };
      const els = [...hero.querySelectorAll('h1, p, .n-crumbs, a:not(.n-btn):not(.c-btn)')].filter((e) => own(e) && getComputedStyle(e).display !== 'none');
      const out = [];
      els.forEach((e) => {
        const range = document.createRange(); range.selectNodeContents(e);
        [...range.getClientRects()].forEach((r) => { if (r.width > 4 && r.height > 4) out.push({ x: r.x - hr.x, y: r.y - hr.y + window.scrollY * 0, w: r.width, h: r.height, large: e.tagName === 'H1' || parseFloat(getComputedStyle(e).fontSize) >= 24, label: e.innerText.trim().slice(0, 30) }); });
      });
      const st = document.createElement('style');
      st.textContent = `.n-bar, .n-textnick { display: none !important; } .n-header { position: static !important; } ${s} *:not(img):not(picture):not(source) { -webkit-text-fill-color: transparent !important; color: transparent !important; text-shadow: none !important; text-decoration-color: transparent !important; border-color: transparent !important; } ${s} .n-btn, ${s} .c-btn { visibility: hidden !important; }`;
      document.head.appendChild(st);
      return { boxes: out, hw: hr.width, hh: hr.height };
    }, sel);
    await page.waitForTimeout(100);
    const shot = await page.locator(sel).screenshot();
    if (process.env.DEBUG_DIR) {
      const svg = `<svg width="${boxes.hw}" height="${boxes.hh}">${boxes.boxes.map((b) => `<rect x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" fill="none" stroke="red"/>`).join('')}</svg>`;
      await sharp(shot).composite([{ input: Buffer.from(svg), top: 0, left: 0 }]).png().toFile(`${process.env.DEBUG_DIR}/${path.replace(/\//g, '_')}-${w}.png`).catch((e) => console.log('dbg', e.message));
    }
    const img = sharp(shot);
    const { data, info } = await img.raw().toBuffer({ resolveWithObject: true });
    let worst = 99; let worstLabel = '';
    for (const b of boxes.boxes) {
      const vals = [];
      for (let y = Math.max(0, Math.floor(b.y)); y < Math.min(info.height, b.y + b.h); y += 2) {
        for (let x = Math.max(0, Math.floor(b.x)); x < Math.min(info.width, b.x + b.w); x += 2) {
          const i = (y * info.width + x) * info.channels;
          vals.push(lum(data[i], data[i + 1], data[i + 2]));
        }
      }
      if (!vals.length) continue;
      vals.sort((a, c) => a - c);
      const p90 = vals[Math.floor(vals.length * 0.9)];
      const ratio = 1.05 / (p90 + 0.05);
      const need = b.large ? 3 : 4.5;
      if (ratio / need < worst) { worst = ratio / need; worstLabel = `${b.label} ${ratio.toFixed(2)}:1 (needs ${need})`; }
    }
    const ok = worst >= 1;
    if (!ok) fails++;
    console.log(`${ok ? 'ok  ' : 'FAIL'} ${path} @${w}: worst line ${worstLabel}`);
    await page.close();
  }
}
await browser.close();
console.log(fails ? `\n${fails} hero(es) below AA.` : '\nAll hero text passes AA.');
process.exit(fails ? 1 : 0);
