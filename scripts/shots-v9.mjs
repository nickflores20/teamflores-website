// v9 screenshots: eight pages at 375, 1280, 1440 and 1920, full page, saved to screenshots/design-v9/<slug>-<width>.png.
// Usage: node scripts/with-server.mjs -- node scripts/shots-v9.mjs [baseUrl]
import fs from 'node:fs';
import path from 'node:path';
import puppeteer from 'puppeteer';

const base = process.argv[2] || 'http://localhost:3200';
const out = path.join('screenshots', 'design-v9');
fs.mkdirSync(out, { recursive: true });
const pages = [
  ['/', 'home'], ['/about', 'about'], ['/contact', 'contact'], ['/states/nevada/fha-loans', 'nevada-fha-loans'],
  ['/states/arizona', 'state-arizona'], ['/where-we-lend', 'where-we-lend'], ['/reviews', 'reviews'], ['/this-page-does-not-exist', '404'],
];
const b = await puppeteer.launch({ args: ['--no-sandbox'] });
for (const [route, slug] of pages) {
  for (const w of [375, 1280, 1440, 1920]) {
    const p = await b.newPage();
    await p.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'no-preference' }]);
    await p.setViewport({ width: w, height: w === 375 ? 812 : 900 });
    await p.goto(base + route, { waitUntil: 'networkidle0', timeout: 45000 });
    // scroll through once so lazy images load and one-time rises settle, then back to the top
    await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 400) { window.scrollTo(0, y); await new Promise((x) => setTimeout(x, 120)); } window.scrollTo(0, 0); });
    await new Promise((x) => setTimeout(x, 1200));
    await p.screenshot({ path: path.join(out, `${slug}-${w}.png`), fullPage: true });
    await p.close();
  }
  console.log('shot', route);
}
await b.close();
