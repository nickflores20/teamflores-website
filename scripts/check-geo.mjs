// Location personalization: the API with mocked Vercel headers, then the home page with /api/geo mocked for Arizona (Phoenix), Nevada
// (Henderson), Ohio (unlicensed) and no location, at 1440 and 390. Checks the line under the headline, the preselected state, the card
// order, "Popular near you", the note for Ohio, that commercial pages never ask, and that nothing shifts (CLS). Screens in screenshots/geo/.
// Usage: node scripts/check-geo.mjs [baseUrl] [outDir]
import { chromium } from 'playwright-core';
import handler from '../api/geo.js';

const base = process.argv[2] || 'http://localhost:3200';
const out = process.argv[3] || 'screenshots/geo';
let fails = 0;
const ok = (name, cond, extra = '') => { if (!cond) fails++; console.log(cond ? 'ok  ' : 'FAIL', name, cond ? '' : extra); };

// 1. The API: only { state, city }, and {} outside the US or with no headers.
const call = (headers) => { let body; const res = { setHeader() {}, status() { return { send: (b) => { body = JSON.parse(b); } }; } }; handler({ headers }, res); return body; };
ok('api: Arizona', JSON.stringify(call({ 'x-vercel-ip-country': 'US', 'x-vercel-ip-country-region': 'AZ', 'x-vercel-ip-city': 'Phoenix' })) === '{"state":"AZ","city":"Phoenix"}');
ok('api: an encoded city', call({ 'x-vercel-ip-country': 'US', 'x-vercel-ip-country-region': 'NV', 'x-vercel-ip-city': 'North%20Las%20Vegas' }).city === 'North Las Vegas');
ok('api: outside the US gives {}', JSON.stringify(call({ 'x-vercel-ip-country': 'CA', 'x-vercel-ip-country-region': 'ON', 'x-vercel-ip-city': 'Toronto' })) === '{}');
ok('api: no headers gives {}', JSON.stringify(call({})) === '{}');
ok('api: junk city dropped', call({ 'x-vercel-ip-country': 'US', 'x-vercel-ip-country-region': 'OH', 'x-vercel-ip-city': '<script>' }).city === '');

const CASES = [
  { id: 'arizona', geo: { state: 'AZ', city: 'Phoenix' }, line: 'Helping homebuyers in Arizona', first: 'Arizona', near: null },
  { id: 'nevada', geo: { state: 'NV', city: 'Henderson' }, line: 'Helping homebuyers in Nevada', first: 'Nevada', near: 'Henderson home loans' },
  { id: 'ohio', geo: { state: 'OH', city: 'Columbus' }, line: "Nick isn't licensed in Ohio yet. Here's what you can do.", first: 'Arizona', near: null },
  { id: 'none', geo: {}, line: '', first: 'Arizona', near: null },
];
const browser = await chromium.launch();
for (const w of (process.env.GEO_WIDTHS || '1440,390').split(',').map(Number)) {
  for (const c of CASES) {
    const m = w < 900;
    const ctx = await browser.newContext({ viewport: { width: w, height: m ? 844 : 900 }, deviceScaleFactor: m ? 3 : 1, isMobile: m, hasTouch: m });
    const p = await ctx.newPage();
    let asked = 0;
    await p.route('**/api/geo', (r) => { asked += 1; r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(c.geo) }); });
    await p.addInitScript(() => { window.__cls = 0; new PerformanceObserver((l) => { for (const e of l.getEntries()) if (!e.hadRecentInput) window.__cls += e.value; }).observe({ type: 'layout-shift', buffered: true }); });
    await p.goto(base + '/', { waitUntil: 'networkidle' });
    await p.waitForTimeout(1200);
    const tag = `${w} ${c.id}`;
    const line = (await p.locator('.r-geo').innerText()).trim();
    ok(`${tag}: the line under the headline`, line === c.line, JSON.stringify(line));
    const sel = await p.locator('#gs-card-state').inputValue();
    ok(`${tag}: the state picker`, sel === (c.geo.state || ''), sel);
    ok(`${tag}: no layout shift (CLS ${(await p.evaluate(() => window.__cls)).toFixed(3)})`, (await p.evaluate(() => window.__cls)) < 0.001);
    ok(`${tag}: Get started visible without scrolling`, await p.evaluate(() => { const b = document.querySelector('.r-hero .n-gs button[type=submit]').getBoundingClientRect(); const bar = document.querySelector('.n-bar'); const lim = bar && getComputedStyle(bar).display !== 'none' ? bar.getBoundingClientRect().top : innerHeight; return b.bottom <= lim; }));
    ok(`${tag}: the hero note for a state Nick is not licensed in is only the line (no second notice)`, (await p.locator('.r-hero .n-notice').count()) === 0);
    await p.screenshot({ path: `${out}/${c.id}-hero-${w}.png` });
    const first = (await p.locator('.n-statecard2__name').first().innerText()).split('\n')[0].trim();
    ok(`${tag}: first state card`, first === c.first, first);
    const near = (await p.locator('.r-near').count()) ? await p.locator('.r-near').innerText() : null;
    ok(`${tag}: Popular near you`, c.near ? (near || '').includes(c.near) && near.includes('Nevada home loans') : near === null, near);
    await p.evaluate(async () => { const el = document.querySelector('.r-where'); const top = el.getBoundingClientRect().top + scrollY; for (let y = top - 200; y < top + el.offsetHeight; y += 300) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 120)); } });
    await p.waitForTimeout(1600);
    await p.locator('.r-where').screenshot({ path: `${out}/${c.id}-where-${w}.png` });
    ok(`${tag}: asked once`, asked === 1, String(asked));
    // Commercial: never asks.
    asked = 0;
    await p.goto(base + '/commercial-financing', { waitUntil: 'networkidle' });
    await p.waitForTimeout(800);
    ok(`${tag}: commercial page never asks for location`, asked === 0, String(asked));
    await ctx.close();
  }
}
// The HTML everyone gets is the same: the line is empty in the static page.
const html = await (await fetch(base + '/')).text();
ok('static HTML: the location line is empty', /<p class="r-geo" data-geo=""><\/p>/.test(html));
await browser.close();
console.log(fails ? `${fails} checks failed` : 'all geo checks passed');
process.exit(fails ? 1 : 0);
