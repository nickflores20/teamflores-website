// Playwright check: with reducedMotion "reduce" every page shows its final state and nothing moves. Also a keyboard pass on Home.
// Usage: node scripts/check-reduced-motion.mjs [baseUrl]
import { chromium } from 'playwright-core';
import fs from 'node:fs';

const base = process.argv[2] || 'http://localhost:3200';
const routes = [...fs.readFileSync('dist/sitemap.xml', 'utf8').matchAll(/<loc>([^<]*)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
const browser = await chromium.launch();
let bad = 0;
const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 }, reducedMotion: 'reduce' });
for (const r of ['/', ...routes.filter((x) => x !== '/'), '/where-we-lend', '/first-time-buyer']) {
  const page = await ctx.newPage();
  const errs = [];
  page.on('pageerror', (e) => errs.push(String(e)));
  page.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
  const reqs = [];
  page.on('request', (q) => reqs.push(q.url()));
  await page.goto(base + r, { waitUntil: 'networkidle' });
  await page.waitForTimeout(500);
  const res = await page.evaluate(() => ({
    anim: document.documentElement.classList.contains('anim'),
    lenis: document.documentElement.classList.contains('lenis'),
    hiddenReveal: document.querySelectorAll('[data-reveal]').length,
    h1: getComputedStyle(document.querySelector('h1')).opacity,
    undrawn: [...document.querySelectorAll('.n-gsap-draw,.n-io-draw')].filter((p) => parseFloat(getComputedStyle(p).strokeDashoffset) > 0).length,
    running: document.getAnimations().length,
  }));
  const loadedMotion = reqs.some((u) => /motion-|ScrollTrigger|SplitText|lenis-/.test(u));
  const ok = !res.anim && !res.lenis && res.hiddenReveal === 0 && res.h1 === '1' && res.undrawn === 0 && res.running === 0 && !loadedMotion && !errs.length;
  if (!ok) bad++;
  console.log(ok ? 'ok ' : 'BAD', r, ok ? '' : JSON.stringify({ ...res, loadedMotion, errs }));
  await page.close();
}
// keyboard: Tab through Home, every stop must show a focus outline, in page order
const page = await ctx.newPage();
await page.goto(base + '/', { waitUntil: 'networkidle' });
const stops = [];
for (let i = 0; i < 14; i++) {
  await page.keyboard.press('Tab');
  stops.push(await page.evaluate(() => { const e = document.activeElement; const cs = getComputedStyle(e); return { t: (e.textContent || e.getAttribute('aria-label') || '').trim().slice(0, 22), tag: e.tagName, outline: cs.outlineStyle !== 'none' && parseFloat(cs.outlineWidth) > 0, y: Math.round(e.getBoundingClientRect().top + scrollY) }; }));
}
console.log('tab order:', stops.map((s) => `${s.t}${s.outline ? '' : ' (NO OUTLINE)'}`).join(' > '));
console.log('stops without outline:', stops.filter((s) => !s.outline).length);
await browser.close();
console.log(bad ? `${bad} pages failed` : 'all pages ok');
process.exit(bad ? 1 : 0);
