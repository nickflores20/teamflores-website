// Rule: never display an image wider than 60 percent of its native (original) width, and use no photo twice on one page.
// Opens each page at 1280 and 375 wide, reads every raster image's rendered width, finds the native width of the original file (the stock photos'
// originals are in assets/stock-inbox, the headshot and logos are their own files), and fails on any image shown above 60 percent.
// Exempt from the sharpness rule: the home hero background, and the full-width decorative photo bands (.n-strip under a green wash,
// .n-ll__band under a navy wash, the state page skylines under a cream wash), which are shown full bleed from 2000px files.
// The Gemini illustrations (ai-*-bg) are also exempt from the 60 percent rule: Gemini makes them 1376px wide at most.
// Usage: node scripts/check-image-sizes.mjs [baseUrl]
import { chromium } from 'playwright-core';
import sharp from 'sharp';
import fs from 'node:fs';

const base = process.argv[2] || 'http://localhost:3200';
const PAGES = ['/', '/fha-loans', '/va-loans', '/first-time-buyer', '/buy-a-home', '/down-payment-help', '/cash-out-refinance', '/rate-and-term-refinance', '/va-refinance', '/where-we-lend', '/states/nevada', '/states/washington', '/states/nevada/henderson', '/states/nevada/las-vegas', '/about', '/contact', '/reviews', '/get-started', '/learn', '/refinance', '/jumbo-loans', '/conventional-loans', '/disclosures-and-licenses', '/mortgage-calculator', '/loans', '/tools'];
const sources = JSON.parse(fs.readFileSync('assets/stock-inbox/sources.json', 'utf8'));
const native = new Map();
const nativeWidth = async (src) => {
  if (native.has(src)) return native.get(src);
  let w = 0;
  const m = src.match(/\/stock\/(.+?)-(?:hero|wide|tile|portrait|bg|square)-\d+\.(?:avif|webp)$/);
  if (m && sources[m[1]]) {
    const f = `assets/stock-inbox/${sources[m[1]].file}`;
    if (fs.existsSync(f)) w = (await sharp(f).metadata()).width || 0;
  } else if (/^\/brand_assets\/nick-\d+\./.test(src)) {
    w = 336; // every nick-*.avif/webp is made from the one 336 x 424 headshot, so 336 is its native width
  } else if (src.startsWith('/brand_assets/') || src.startsWith('/assets/')) {
    const f = `public${src}`;
    if (fs.existsSync(f)) w = (await sharp(f).metadata()).width || 0;
  }
  native.set(src, w);
  return w;
};

const browser = await chromium.launch();
let fails = 0;
const bad = [];
for (const width of [1440, 1280, 375]) {
  const ctx = await browser.newContext({ viewport: { width, height: 900 } });
  const page = await ctx.newPage();
  for (const path of PAGES) {
    await page.goto(base + path, { waitUntil: 'networkidle' });
    await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 40)); } window.scrollTo(0, 0); });
    await page.waitForTimeout(400);
    const imgs = await page.evaluate(() => [...document.querySelectorAll('img')].filter((i) => i.complete && i.naturalWidth > 0 && i.getBoundingClientRect().width > 0 && !/\.svg/.test(i.currentSrc)).map((i) => ({ src: new URL(i.currentSrc).pathname, w: i.getBoundingClientRect().width, file: Number((new URL(i.currentSrc).pathname.match(/-(\d+)\.(?:avif|webp|jpe?g|png)$/) || [])[1]) || i.naturalWidth, hero: !!i.closest('.n-home__main'), nick: !!i.closest('.n-nick, .r-nick, .r-meet, .c-contact'), strip: !!i.closest('.n-strip, .n-ll__band, .n-ll__bg, .n-home__bg, .n-pagehero__sky, .n-pagehero__bg'), alt: i.alt })));
    const photos = new Map();
    for (const i of imgs) {
      const nw = await nativeWidth(i.src);
      // Sharpness: the file the browser picked must be at least 1.5 times the width it is shown at (2 times for the home hero photo).
      // The home hero portrait is the owner's choice (2026-11-28): up to 280px from the 336px headshot, never enlarged (at most 1x native).
      const need = i.nick ? i.w : (i.hero ? 2 : 1.5) * i.w;
      if (!/brand_assets\/(sunnyhill-logo|equal-housing|leyline-logo)/.test(i.src) && !/(home-(golden|dusk)|ai-[a-z-]+)-bg/.test(i.src) && !i.strip && i.file + 0.5 < need) bad.push(`${path} @${width}: ${i.src.split('/').pop()} is ${i.file}px wide but shown at ${Math.round(i.w)}px (needs ${Math.round(need)}px)`);
      const logo = /brand_assets\/(sunnyhill-logo|equal-housing|leyline-logo)/.test(i.src); // logos come only at the size supplied
      const gemini = /\/stock\/ai-[a-z-]+-bg-/.test(i.src); // Gemini illustrations come at 1376px at most, shown as washed backgrounds
      if (!logo && !gemini && nw && i.w > nw * (i.nick ? 1 : 0.6) + 0.5) bad.push(`${path} @${width}: ${i.src.split('/').pop()} shown ${Math.round(i.w)}px of native ${nw}px (${Math.round((i.w / nw) * 100)}%)`);
      const slot = (i.src.match(/\/stock\/(.+?)-(?:hero|wide|tile|portrait|bg|square)-\d+/) || [])[1];
      if (slot) photos.set(slot, (photos.get(slot) || 0) + 1);
    }
    for (const [slot, n] of photos) if (n > 1) bad.push(`${path} @${width}: photo "${slot}" is used ${n} times on one page`);
  }
  await ctx.close();
}
await browser.close();
[...new Set(bad)].forEach((b) => { fails += 1; console.log('FAIL', b); });
console.log(fails ? `${fails} image problems` : 'all images are within 60 percent of native width and no photo repeats on a page');
process.exit(fails ? 1 : 0);
