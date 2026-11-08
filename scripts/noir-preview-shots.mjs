// node scripts/noir-preview-shots.mjs [label]   (needs `npm run preview` on :3000)
import puppeteer from 'puppeteer';
import fs from 'node:fs';
import path from 'node:path';
const label = process.argv[2] || 'run';
const out = path.join('screenshots', 'noir-preview', label);
fs.mkdirSync(out, { recursive: true });
const pages = { home: '/', fha: '/fha-loans', reviews: '/reviews', henderson: '/henderson-mortgage-loan-officer', calc: '/mortgage-calculator' };
const b = await puppeteer.launch({ args: ['--no-sandbox'] });
for (const [name, url] of Object.entries(pages)) {
  for (const w of [375, 1280]) {
    const p = await b.newPage(); const errs = [];
    p.on('console', (m) => { if (m.type() === 'error') errs.push(m.text().slice(0, 80)); });
    await p.setViewport({ width: w, height: w === 1280 ? 800 : 812 });
    await p.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'no-preference' }]);
    await p.goto('http://localhost:3000' + url, { waitUntil: 'networkidle0' });
    await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 450) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 70)); } window.scrollTo(0, 0); });
    await new Promise(r => setTimeout(r, 900));
    const m = await p.evaluate(() => ({ over: document.documentElement.scrollWidth - innerWidth, h: document.documentElement.scrollHeight, h1: document.querySelectorAll('h1').length }));
    console.log(`${name}@${w}: overflow=${m.over} height=${m.h} h1=${m.h1} consoleErrors=${errs.length}`, errs[0] || '');
    await p.screenshot({ path: path.join(out, `${name}-${w}-top.png`) });
    await p.screenshot({ path: path.join(out, `${name}-${w}-full.png`), fullPage: true });
    await p.close();
  }
}
await b.close();
