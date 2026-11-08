// Usage: node scripts/shot-one.mjs <url> <out.png> [width=1280] [waitMs=2500] [full=1] [reduce=0]
import puppeteer from 'puppeteer';
const [url, out, w = '1280', wait = '2500', full = '1', reduce = '0'] = process.argv.slice(2);
const b = await puppeteer.launch({ args: ['--no-sandbox'] });
const p = await b.newPage();
const errs = [];
p.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
p.on('pageerror', (e) => errs.push(String(e)));
await p.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: reduce === '1' ? 'reduce' : 'no-preference' }]);
await p.setViewport({ width: Number(w), height: 900 });
await p.goto(url, { waitUntil: 'networkidle0' });
await new Promise((r) => setTimeout(r, Number(wait)));
if (full === '1') { // walk down the page so scroll-driven drawings and fades finish
  const h = await p.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < h; y += 300) { await p.evaluate((yy) => window.scrollTo(0, yy), y); await new Promise((r) => setTimeout(r, 120)); }
  await new Promise((r) => setTimeout(r, 900));
  await p.evaluate(() => window.scrollTo(0, 0)); await new Promise((r) => setTimeout(r, 400));
}
await p.screenshot({ path: out, fullPage: full === '1' });
console.log('errors:', errs.length ? errs : 'none');
await b.close();
