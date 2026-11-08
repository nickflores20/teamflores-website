// Usage: node scripts/shot-clip.mjs <url> <out.png> [width=1280] [y=0] [height=1400] [reduce=0]
// A screenshot of one slice of the page (so long pages stay readable at full size).
import puppeteer from 'puppeteer';
const [url, out, w = '1280', y = '0', h = '1400', reduce = '0'] = process.argv.slice(2);
const b = await puppeteer.launch({ args: ['--no-sandbox'] });
const p = await b.newPage();
await p.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: reduce === '1' ? 'reduce' : 'no-preference' }]);
await p.setViewport({ width: Number(w), height: 900 });
await p.goto(url, { waitUntil: 'networkidle0' });
const total = await p.evaluate(() => document.documentElement.scrollHeight);
for (let s = 0; s < total; s += 300) { await p.evaluate((yy) => window.scrollTo(0, yy), s); await new Promise((r) => setTimeout(r, 80)); }
await p.evaluate(() => window.scrollTo(0, 0));
await new Promise((r) => setTimeout(r, 600));
await p.screenshot({ path: out, captureBeyondViewport: true, clip: { x: 0, y: Number(y), width: Number(w), height: Math.min(Number(h), total - Number(y)) } });
await b.close();
