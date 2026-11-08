// Serves ./warm-noir on :3100 and screenshots it at 390, 768 and 1440 px.
// Usage: node scripts/warm-noir-shots.mjs [label]
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import puppeteer from 'puppeteer';

const root = path.resolve('warm-noir');
const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml' };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]);
  if (p.endsWith('/')) p += 'index.html';
  const f = path.join(root, p);
  if (!f.startsWith(root) || !fs.existsSync(f)) { res.writeHead(404); return res.end('nf'); }
  res.writeHead(200, { 'Content-Type': types[path.extname(f)] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(res);
}).listen(3100);

const label = process.argv[2] || 'run';
const out = path.join('screenshots', 'warm-noir', label);
fs.mkdirSync(out, { recursive: true });
const browser = await puppeteer.launch({ args: ['--no-sandbox'] });
for (const w of [390, 768, 1440]) {
  const page = await browser.newPage();
  await page.setViewport({ width: w, height: w === 1440 ? 900 : 844 });
  await page.goto('http://localhost:3100/index.html', { waitUntil: 'networkidle0' });
  await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 500) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 80)); } window.scrollTo(0, 0); });
  await new Promise(r => setTimeout(r, 900));
  const m = await page.evaluate(() => {
    const small = new Set(); const tap = [];
    document.querySelectorAll('body *').forEach((el) => {
      const cs = getComputedStyle(el); if (cs.display === 'none' || cs.visibility === 'hidden') return;
      if ([...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim()) && parseFloat(cs.fontSize) < 12) small.add(el.className + ' ' + cs.fontSize);
      if (el.matches('a,button') && !el.closest('p,li.x')) { const r = el.getBoundingClientRect(); if (r.width && r.height < 44 && cs.display !== 'inline') tap.push((el.textContent.trim().slice(0, 20)) + ' ' + Math.round(r.height)); }
    });
    return { overflow: document.documentElement.scrollWidth - window.innerWidth, h: document.documentElement.scrollHeight, small: [...small], tap };
  });
  console.log(`${w}: overflowPx=${m.overflow} height=${m.h} under12px=${m.small.length} smallTap=${m.tap.length}`, m.tap.slice(0, 6).join(' | '));
  await page.screenshot({ path: path.join(out, `home-${w}-top.png`) });
  await page.screenshot({ path: path.join(out, `home-${w}-full.png`), fullPage: true });
  await page.close();
}
await browser.close(); server.close();
