// Reduced-motion and normal-motion checks on the built site. Usage: node scripts/check-motion.mjs [baseUrl]
import puppeteer from 'puppeteer';
const base = process.argv[2] || 'http://localhost:3200';
const b = await puppeteer.launch({ args: ['--no-sandbox'] });
for (const reduce of [true, false]) {
  const p = await b.newPage();
  const reqs = []; const errs = [];
  p.on('request', (r) => reqs.push(r.url()));
  p.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
  p.on('pageerror', (e) => errs.push(String(e)));
  await p.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: reduce ? 'reduce' : 'no-preference' }]);
  await p.setViewport({ width: 1280, height: 900 });
  await p.goto(`${base}/`, { waitUntil: 'networkidle0' });
  await new Promise((r) => setTimeout(r, 2200));
  const r = await p.evaluate(() => {
    const h1 = document.querySelector('[data-hero] h1');
    const strokes = [...document.querySelectorAll('.n-ridge path')].map((x) => getComputedStyle(x).strokeDashoffset);
    return { htmlClass: document.documentElement.className, h1Opacity: getComputedStyle(h1).opacity, ridge: strokes, lines: document.querySelectorAll('.n-line').length, reveal: document.querySelectorAll('[data-reveal]').length, animations: document.getAnimations().length };
  });
  console.log(reduce ? 'REDUCED' : 'NORMAL ', JSON.stringify(r), 'motion chunk requested:', reqs.some((u) => /motion-/.test(u)), 'errors:', errs.length);
  await p.close();
}
await b.close();
