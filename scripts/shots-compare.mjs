// Full-page screenshots of the main pages (reduced motion, so they are the same every time), and a pixel comparison of two sets.
// Usage: node scripts/shots-compare.mjs shoot <outDir> [baseUrl]      node scripts/shots-compare.mjs diff <dirA> <dirB>
import fs from 'node:fs';
import path from 'node:path';
import puppeteer from 'puppeteer';
import sharp from 'sharp';

const PAGES = ['/', '/fha-loans', '/where-we-lend', '/states/nevada', '/first-time-buyer', '/about', '/contact', '/reviews', '/get-started', '/mortgage-calculator', '/learn', '/tools/document-checklist', '/tools/which-loan', '/privacy-disclosures', '/states/washington'];
const [mode, a, b] = process.argv.slice(2);

if (mode === 'shoot') {
  const base = b || 'http://localhost:3000';
  fs.mkdirSync(a, { recursive: true });
  const br = await puppeteer.launch({ args: ['--no-sandbox'] });
  for (const w of [1280, 375]) {
    for (const p of PAGES) {
      const pg = await br.newPage();
      await pg.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
      await pg.setViewport({ width: w, height: 900 });
      await pg.goto(base + p, { waitUntil: 'networkidle0', timeout: 60000 });
      await pg.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 500) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 30)); } window.scrollTo(0, 0); });
      await new Promise((r) => setTimeout(r, 700));
      await pg.screenshot({ path: path.join(a, `${p === '/' ? 'home' : p.slice(1).replace(/\//g, '-')}-${w}.png`), fullPage: true });
      await pg.close();
    }
  }
  await br.close();
} else if (mode === 'diff') {
  let worst = 0;
  for (const f of fs.readdirSync(a).filter((x) => x.endsWith('.png'))) {
    if (!fs.existsSync(path.join(b, f))) { console.log('missing', f); continue; }
    const [x, y] = await Promise.all([sharp(path.join(a, f)).raw().toBuffer({ resolveWithObject: true }), sharp(path.join(b, f)).raw().toBuffer({ resolveWithObject: true })]);
    if (x.info.width !== y.info.width || x.info.height !== y.info.height) { console.log(f.padEnd(34), 'SIZE', `${x.info.width}x${x.info.height}`, 'vs', `${y.info.width}x${y.info.height}`); worst = 1; continue; }
    let diff = 0;
    const n = x.info.width * x.info.height;
    for (let i = 0; i < n; i += 1) {
      const o = i * x.info.channels;
      if (Math.abs(x.data[o] - y.data[o]) + Math.abs(x.data[o + 1] - y.data[o + 1]) + Math.abs(x.data[o + 2] - y.data[o + 2]) > 24) diff += 1;
    }
    const pct = (diff / n) * 100;
    if (pct > 0.05) worst = 1;
    console.log(f.padEnd(34), pct.toFixed(3) + '% of pixels differ');
  }
  process.exit(worst);
}
