// Screenshots every page at 1280 and 375. Usage: node scripts/design-shots.mjs <before|after> [baseUrl]
// Saves screenshots/design-v2/<label>/<slug>-<width>.png (full page). Uses Puppeteer (installed) the way Playwright would be used.
import fs from 'node:fs';
import path from 'node:path';
import puppeteer from 'puppeteer';

const label = process.argv[2] || 'run';
const base = process.argv[3] || 'http://localhost:3000';
const out = path.join('screenshots', process.env.SHOTS_DIR || 'design-v2', label);
fs.mkdirSync(out, { recursive: true });

const sitemap = fs.existsSync('dist/sitemap.xml')
  ? [...fs.readFileSync('dist/sitemap.xml', 'utf8').matchAll(/<loc>([^<]*)<\/loc>/g)].map((m) => new URL(m[1]).pathname)
  : [];
const routes = [...new Set(['/', '/fha-loans', '/va-loans', '/first-time-buyer', '/nevada-down-payment-assistance', '/refinance', '/cash-out-refinance', '/conventional-loans', '/jumbo-loans', '/henderson-mortgage-loan-officer', '/las-vegas-mortgage-loan-officer', '/summerlin-mortgage-loan-officer', '/southern-highlands-mortgage-loan-officer', '/reviews', '/where-we-lend', '/mortgage-calculator', '/about', '/contact', '/privacy-disclosures', '/this-page-does-not-exist', ...sitemap])];

const b = await puppeteer.launch({ args: ['--no-sandbox'] });
for (const r of routes) {
  const slug = r === '/' ? 'home' : r.slice(1).replace(/\//g, '-');
  for (const w of [1280, 375]) {
    const p = await b.newPage();
    await p.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'no-preference' }]);
    await p.setViewport({ width: w, height: w === 1280 ? 900 : 812 });
    await p.goto(base + r, { waitUntil: 'networkidle0', timeout: 45000 });
    await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 400) { window.scrollTo(0, y); await new Promise((x) => setTimeout(x, 150)); } window.scrollTo(0, 0); });
    // The house outline is drawn by scroll position, so show the page with it in view (and drawn).
    await p.evaluate(async () => { const h = document.querySelector('[data-house]'); if (h) { const sec = h.closest('section'); window.scrollTo(0, sec.getBoundingClientRect().bottom + window.scrollY - window.innerHeight * 0.6); await new Promise((x) => setTimeout(x, 1200)); } });
    await new Promise((x) => setTimeout(x, 500));
    await p.screenshot({ path: path.join(out, `${slug}-${w}.png`), fullPage: true });
    await p.close();
  }
  console.log('shot', slug);
}
await b.close();
