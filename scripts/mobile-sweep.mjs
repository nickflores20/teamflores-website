// Mobile sweep: real mobile emulation (touch, device pixel ratio 3) at 360x780, 390x844, 430x932 and 768x1024.
// For each page: a screenshot of every section (one per screen height), the open mobile menu with every accordion open, and automatic checks:
// horizontal scroll, invisible or low-contrast text (axe color-contrast), clipped or overlapping header text, the fixed bars covering a button
// or field, tap targets under 44px, inputs under 16px (iPhone zooms on focus), content stuck invisible (opacity 0), and stretched images.
// Usage: node scripts/mobile-sweep.mjs <baseUrl> <outDir> [widths=360,390,430,768] [pages=...]
import { chromium } from 'playwright-core';
import fs from 'node:fs';
import path from 'node:path';

const [base, out, widthsArg, pagesArg] = process.argv.slice(2);
const SIZES = { 360: 780, 390: 844, 430: 932, 768: 1024 };
const widths = (widthsArg || '360,390,430,768').split(',').map(Number);
const PAGES = (pagesArg || '/,/commercial-financing,/get-started,/calculators,/calculators/mortgage-payment,/learn,/states/arizona,/states/nevada/henderson').split(',');
const axe = fs.readFileSync('node_modules/axe-core/axe.min.js', 'utf8');
fs.mkdirSync(out, { recursive: true });
const slug = (p) => (p === '/' ? 'home' : p.slice(1).replace(/\//g, '-'));
const report = [];

const checks = () => {
  const vw = window.innerWidth;
  const issues = [];
  const vis = (e) => { const r = e.getBoundingClientRect(); const cs = getComputedStyle(e); return r.width > 0 && r.height > 0 && cs.visibility !== 'hidden' && cs.display !== 'none'; };
  const name = (e) => `${e.tagName.toLowerCase()}${e.id ? `#${e.id}` : ''}${e.className && typeof e.className === 'string' ? `.${e.className.trim().split(/\s+/).slice(0, 2).join('.')}` : ''} "${(e.innerText || e.value || e.getAttribute('aria-label') || '').trim().slice(0, 40)}"`;
  if (document.documentElement.scrollWidth > vw + 1) {
    const wide = [...document.querySelectorAll('body *')].filter((e) => vis(e) && e.getBoundingClientRect().right > vw + 1 && !e.closest('[class*="tablewrap"],.n-marq__view,.k-tablewrap')).slice(0, 3).map(name);
    issues.push(`horizontal scroll (${document.documentElement.scrollWidth - vw}px): ${wide.join(', ')}`);
  }
  document.querySelectorAll('a, button, input:not([type=hidden]), select, textarea, [role=button], summary').forEach((e) => {
    if (!vis(e) || e.closest('[aria-hidden="true"]') || e.tabIndex < 0) return;
    const r = e.getBoundingClientRect();
    const inline = getComputedStyle(e).display === 'inline' && e.closest('p, li, dd, span.n-review__by, figcaption, address, td');
    if (!inline && r.height < 43.5 && !(e.type === 'checkbox' || e.type === 'radio')) issues.push(`tap target ${Math.round(r.width)}x${Math.round(r.height)}: ${name(e)}`);
  });
  document.querySelectorAll('input:not([type=checkbox]):not([type=radio]):not([type=hidden]), select, textarea').forEach((e) => {
    if (!vis(e) || e.tabIndex < 0) return;
    const fs_ = parseFloat(getComputedStyle(e).fontSize);
    if (fs_ < 16) issues.push(`input font ${fs_}px (iPhone zooms): ${name(e)}`);
  });
  const bars = [...document.querySelectorAll('.n-bar, .n-textnick')].filter(vis).map((b) => b.getBoundingClientRect());
  if (bars.length) {
    document.querySelectorAll('main button, main a.n-btn, main a.r-btn, main a.c-btn, main input, main select, main textarea').forEach((e) => {
      if (!vis(e)) return;
      const r = e.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) return;
      // Only flag what stays covered when the page is scrolled as far as it goes (a fixed bar over content mid-scroll is normal).
      if (bars.some((b) => r.bottom > b.top + 2 && r.top < b.bottom && r.right > b.left && r.left < b.right)) e.dataset.underBar = '1';
    });
  }
  document.querySelectorAll('main *').forEach((e) => {
    const cs = getComputedStyle(e);
    if (cs.opacity === '0' && e.innerText && e.innerText.trim().length > 20 && !e.closest('[aria-hidden="true"]') && !e.closest('[hidden]')) issues.push(`invisible content (opacity 0): ${name(e)}`);
  });
  document.querySelectorAll('.n-header *').forEach((e) => {
    if (!vis(e) || !e.childNodes.length || ![...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) return;
    const r = e.getBoundingClientRect();
    if (r.left < -1 || r.right > vw + 1) issues.push(`header text off screen: ${name(e)}`);
    // Visually hidden labels (1px, clipped on purpose for screen readers) are not clipped text.
    if (r.width > 2 && e.scrollHeight > e.clientHeight + 2 && getComputedStyle(e).overflow !== 'visible') issues.push(`header text clipped: ${name(e)}`);
  });
  const headerKids = [...document.querySelectorAll('.n-mainbar__in > *')].filter(vis).map((e) => [e, e.getBoundingClientRect()]);
  for (let i = 0; i < headerKids.length; i += 1) for (let j = i + 1; j < headerKids.length; j += 1) {
    const [a, ra] = headerKids[i]; const [b, rb] = headerKids[j];
    if (ra.right > rb.left + 1 && rb.right > ra.left + 1 && ra.bottom > rb.top + 1 && rb.bottom > ra.top + 1) issues.push(`header items overlap: ${name(a)} and ${name(b)}`);
  }
  document.querySelectorAll('main img').forEach((e) => {
    if (!vis(e) || !e.naturalWidth) return;
    const r = e.getBoundingClientRect();
    const fit = getComputedStyle(e).objectFit;
    if (fit !== 'cover' && fit !== 'contain' && Math.abs(r.width / r.height - e.naturalWidth / e.naturalHeight) > 0.08) issues.push(`stretched image: ${e.getAttribute('src')}`);
  });
  return issues;
};

const browser = await chromium.launch();
for (const w of widths) {
  for (const p of PAGES) {
    const ctx = await browser.newContext({ viewport: { width: w, height: SIZES[w] || 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true,
      userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1' });
    const page = await ctx.newPage();
    const errs = [];
    page.on('pageerror', (e) => errs.push(String(e)));
    await page.route('**/api/lead', (r) => r.fulfill({ status: 200, contentType: 'application/json', body: '{"ok":true}' }));
    await page.goto(base + p, { waitUntil: 'networkidle' });
    // scroll through (lazy images, fade-ins), then screenshot each screen
    const h = await page.evaluate(() => document.documentElement.scrollHeight);
    const vh = SIZES[w] || 844;
    let k = 0;
    for (let y = 0; y < h; y += vh) {
      await page.evaluate((yy) => window.scrollTo(0, yy), y);
      await page.waitForTimeout(650);
      await page.screenshot({ path: path.join(out, `${slug(p)}-${w}-${String(k).padStart(2, '0')}.png`) });
      k += 1;
      if (k > 30) break;
    }
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(300);
    const issues = await page.evaluate(checks);
    // fixed bars over a button or field, checked at the very bottom of the page (where nothing can scroll out from under them)
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    await page.waitForTimeout(400);
    const covered = await page.evaluate(() => {
      const bars = [...document.querySelectorAll('.n-bar, .n-textnick')].filter((b) => getComputedStyle(b).display !== 'none').map((b) => b.getBoundingClientRect());
      return [...document.querySelectorAll('main button, main a.n-btn, main a.r-btn, main a.c-btn, main input, main select, main textarea, footer a, footer input, footer button')].filter((e) => {
        const r = e.getBoundingClientRect();
        return r.height > 0 && r.top < innerHeight && r.bottom > 0 && bars.some((b) => r.bottom > b.top + 2 && r.top < b.bottom && r.right > b.left && r.left < b.right);
      }).slice(0, 4).map((e) => `${e.tagName.toLowerCase()} "${(e.innerText || e.placeholder || '').trim().slice(0, 30)}"`);
    });
    covered.forEach((c) => issues.push(`a fixed bar covers ${c} at the bottom of the page`));
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.addScriptTag({ content: axe });
    const contrast = await page.evaluate(async () => (await window.axe.run(document, { runOnly: ['color-contrast'] })).violations.flatMap((v) => v.nodes.map((n) => `low contrast: ${n.target.join(' ')} (${(n.any[0] && n.any[0].message || '').replace(/Element has insufficient color contrast of /, '').slice(0, 90)})`)));
    issues.push(...contrast);
    // the mobile menu, with every accordion open
    if (await page.locator('.n-menu-btn').isVisible()) {
      await page.tap('.n-menu-btn');
      await page.waitForTimeout(400);
      await page.screenshot({ path: path.join(out, `${slug(p)}-${w}-menu.png`) });
      const accs = page.locator('.n-acc__btn');
      for (let i = 0; i < await accs.count(); i += 1) { await accs.nth(i).tap(); await page.waitForTimeout(150); }
      if (await accs.count()) await page.screenshot({ path: path.join(out, `${slug(p)}-${w}-menu-open.png`), fullPage: true });
      const menuIssues = await page.evaluate(() => {
        const m = document.querySelector('#n-menu');
        if (!m) return [];
        const res = [];
        const bg = getComputedStyle(m).backgroundColor;
        res.push(`menu background ${bg}`);
        return res;
      });
      issues.push(...menuIssues.map((x) => `(info) ${x}`));
    }
    if (errs.length) issues.push(`page errors: ${errs.join(' | ')}`);
    report.push({ page: p, width: w, issues });
    console.log(`${p} @${w}: ${issues.filter((x) => !x.startsWith('(info)')).length} issue(s)`);
    await ctx.close();
  }
}
await browser.close();
fs.writeFileSync(path.join(out, 'report.json'), JSON.stringify(report, null, 2));
console.log('wrote', path.join(out, 'report.json'));
