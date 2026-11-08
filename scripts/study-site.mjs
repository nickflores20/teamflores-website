// Study helper. Usage: node scripts/study-site.mjs <url> <outDir> <prefix>
// Screenshots the top of the page at 1280 and 375, plus full page, and prints colors, fonts and image/logo candidates found in the DOM.
import { chromium } from 'playwright-core';
const [url, dir, prefix] = process.argv.slice(2);
const browser = await chromium.launch();
for (const w of [1280, 375]) {
  const ctx = await browser.newContext({ viewport: { width: w, height: w === 1280 ? 800 : 812 }, reducedMotion: 'no-preference', userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124 Safari/537.36' });
  const p = await ctx.newPage();
  try {
    await p.goto(url, { waitUntil: 'domcontentloaded', timeout: 45000 });
    await p.waitForTimeout(4500);
    await p.screenshot({ path: `${dir}/${prefix}-${w}-top.png` });
    await p.screenshot({ path: `${dir}/${prefix}-${w}-full.png`, fullPage: true });
    if (w === 1280) {
      const info = await p.evaluate(() => {
        const cs = (el) => getComputedStyle(el);
        const fonts = new Set(); const colors = new Map();
        document.querySelectorAll('body *').forEach((e) => { const s = cs(e); fonts.add(s.fontFamily.split(',')[0].trim()); for (const k of ['color', 'backgroundColor']) { const v = s[k]; if (v && !v.includes('0, 0, 0, 0')) colors.set(v, (colors.get(v) || 0) + 1); } });
        const imgs = [...document.querySelectorAll('img,svg')].slice(0, 12).map((i) => ({ tag: i.tagName, src: i.currentSrc || i.getAttribute('src') || '', alt: i.getAttribute('alt') || i.getAttribute('aria-label') || '', w: Math.round(i.getBoundingClientRect().width), h: Math.round(i.getBoundingClientRect().height) }));
        const links = [...document.querySelectorAll('header a, nav a')].slice(0, 40).map((a) => (a.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 30) + ' -> ' + a.getAttribute('href'));
        return { title: document.title, fonts: [...fonts].slice(0, 8), colors: [...colors.entries()].sort((a, b) => b[1] - a[1]).slice(0, 10), imgs, links, theme: document.querySelector('meta[name=theme-color]')?.content || null };
      });
      console.log(JSON.stringify(info, null, 1));
    }
  } catch (e) { console.log('FAIL', w, String(e.message).slice(0, 120)); }
  await ctx.close();
}
await browser.close();
