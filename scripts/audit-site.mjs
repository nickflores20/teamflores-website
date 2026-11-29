// Site audit on the built site (run `npm run build` then `npx vite preview --port 3100`).
// For every route: console errors, sideways scroll at 375/768/1280, small text and tap targets, and axe-core accessibility.
// Usage: node scripts/audit-site.mjs <path to axe.min.js> [baseUrl]
import fs from 'node:fs';
import puppeteer from 'puppeteer';
import { allPaths } from './lib-routes.mjs';

const axeSource = fs.readFileSync(process.argv[2], 'utf8');
const base = process.argv[3] || 'http://localhost:3100';
const sitemapPaths = allPaths();
const extra = ['/get-started', '/terms', '/accessibility', '/disclosures-and-licenses', '/states/nevada/summerlin', '/states/nevada/southern-highlands', '/non-qm-loans', '/dscr-investor-loans', '/reno-mortgage-loan-officer', '/sparks-mortgage-loan-officer'];
const routes = [...new Set([...sitemapPaths, ...extra])];

const b = await puppeteer.launch({ args: ['--no-sandbox'] });
const rows = [];
for (const r of routes) {
  const row = { route: r, console: 0, overflow: [], small: 0, tap: 0, axe: [] };
  for (const w of [375, 390, 768, 1280]) {
    const p = await b.newPage();
    p.on('console', (m) => { if (m.type() === 'error') row.console++; });
    p.on('pageerror', () => { row.console++; });
    await p.setViewport({ width: w, height: 900 });
    await p.goto(base + r, { waitUntil: 'networkidle0', timeout: 45000 });
    await new Promise((x) => setTimeout(x, 400));
    const m = await p.evaluate(() => {
      let small = 0; let tap = 0;
      document.querySelectorAll('body *').forEach((el) => {
        const cs = getComputedStyle(el);
        if (cs.display === 'none' || cs.visibility === 'hidden') return;
        if ([...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim()) && parseFloat(cs.fontSize) < 12) small++;
        if (el.matches('a,button') && !el.closest('p,li > span,address,blockquote,figcaption,.n-facts,.n-crumbs,article > p')) {
          const rc = el.getBoundingClientRect();
          if (rc.width && rc.height < 44 && cs.display !== 'inline') tap++;
        }
      });
      return { over: document.documentElement.scrollWidth - window.innerWidth, small, tap };
    });
    if (m.over > 0) row.overflow.push(`${w}:+${m.over}`);
    if (w === 375) { row.small = m.small; row.tap = m.tap; }
    // axe at a phone width (390) and at desktop (1280).
    if (w === 390 || w === 1280) {
      await p.addScriptTag({ content: axeSource });
      const res = await p.evaluate(async () => (await window.axe.run(document, { resultTypes: ['violations'] })).violations.map((v) => `${v.id}(${v.impact}) x${v.nodes.length}`));
      row.axe.push(...res.map((x) => `${w}:${x}`));
    }
    await p.close();
  }
  rows.push(row);
  console.log(`${r.padEnd(46)} console:${row.console} overflow:${row.overflow.join(',') || 'none'} small:${row.small} tap:${row.tap} axe:${row.axe.join(' | ') || 'none'}`);
}
await b.close();
