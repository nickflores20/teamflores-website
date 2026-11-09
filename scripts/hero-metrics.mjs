// Hero fit check on the dev or built site: at each width, does the h1 take 3 lines, and do the text, card, chips and trust row fit one screen?
// Usage: node scripts/hero-metrics.mjs [baseUrl]
import { chromium } from 'playwright-core';
const base = process.argv[2] || 'http://localhost:3000';
const b = await chromium.launch();
for (const [w, h] of [[1280, 800], [1440, 900], [1920, 1080], [375, 812]]) {
  const p = await (await b.newContext({ viewport: { width: w, height: h }, reducedMotion: 'reduce' })).newPage();
  await p.goto(base + '/', { waitUntil: 'networkidle' });
  const r = await p.evaluate(() => {
    const h1 = document.querySelector('.n-home h1');
    const lines = Math.round(h1.getBoundingClientRect().height / parseFloat(getComputedStyle(h1).lineHeight));
    const q = (s) => document.querySelector(s)?.getBoundingClientRect();
    return { lines, h1font: getComputedStyle(h1).fontSize, card: Math.round(q('.n-gs').bottom), chips: Math.round(q('.n-chips').bottom), trust: Math.round(q('.n-trust').bottom), media: Math.round(q('.n-home__media').bottom), vh: innerHeight, over: document.documentElement.scrollWidth - innerWidth, left: Math.round(q('.n-home__text').left) };
  });
  console.log(w + 'x' + h, JSON.stringify(r));
}
await b.close();
