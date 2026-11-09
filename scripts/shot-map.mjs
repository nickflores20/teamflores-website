// Opens the map panel for a state and screenshots it. Usage: node scripts/shot-map.mjs <url> <out.png> [CODE=NV]
import puppeteer from 'puppeteer';
const [url, out, code = 'NV'] = process.argv.slice(2);
const b = await puppeteer.launch({ args: ['--no-sandbox'] });
const p = await b.newPage();
await p.setViewport({ width: 1280, height: 1000 });
await p.goto(url, { waitUntil: 'networkidle0' });
await p.evaluate(() => document.querySelector('.n-usmap').scrollIntoView());
await new Promise((r) => setTimeout(r, 2500));
await p.evaluate((c) => document.querySelector(`[data-code="${c}"]`).dispatchEvent(new MouseEvent('click', { bubbles: true })), code);
await new Promise((r) => setTimeout(r, 500));
await p.screenshot({ path: out });
await b.close();
