import puppeteer from 'puppeteer';
const [url, sel, out, ...waits] = process.argv.slice(2);
const b = await puppeteer.launch({ args: ['--no-sandbox'] });
const p = await b.newPage();
await p.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'no-preference' }]);
await p.setViewport({ width: 1280, height: 900 });
await p.goto(url, { waitUntil: 'networkidle0' });
await p.evaluate((s) => document.querySelector(s).scrollIntoView({ block: 'center' }), sel);
let i = 0;
for (const w of waits) {
  await new Promise((r) => setTimeout(r, Number(w)));
  const el = await p.$(sel);
  await el.screenshot({ path: out.replace('.png', `-${i++}.png`) });
}
console.log(await p.evaluate(() => [...document.querySelectorAll('[data-live]')].map((e) => e.getAttribute('data-ambient')).join(',')));
await b.close();
