// Utah is Temporary Authority, never "licensed": the map's third style and legend item, the exact hover and tap text, the Utah card and
// page wording, the lists, and the legend contrast (text 4.5:1, the key's dotted outline 3:1 against the page).
// Usage: node scripts/check-utah.mjs [baseUrl]
import { chromium } from 'playwright-core';

const base = process.argv[2] || 'http://localhost:3200';
const TEXT = 'Nick Flores operates in Utah under Temporary Authority while his license application is reviewed. NMLS #422150.';
const browser = await chromium.launch();
let fails = 0;
const ok = (name, cond, extra = '') => { if (!cond) fails++; console.log(cond ? 'ok  ' : 'FAIL', name, cond ? '' : extra); };
const BAD = /(Nick (Flores )?is licensed in Utah|licensed in Utah|Utah license is being checked|Nick is not licensed)/;

for (const vp of [{ width: 1280, height: 900 }, { width: 390, height: 844, isMobile: true, hasTouch: true }]) {
  const tag = vp.width;
  const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height }, isMobile: !!vp.isMobile, hasTouch: !!vp.hasTouch });
  const p = await ctx.newPage();
  await p.goto(base + '/', { waitUntil: 'networkidle' });
  await p.locator('.n-usmap').scrollIntoViewIfNeeded();
  await p.waitForSelector('.n-usmap__s[data-code="UT"]');
  ok(`${tag} home: Utah has the Temporary Authority style`, (await p.locator('.n-usmap__over.is-temporary').count()) === 1 && (await p.locator('.n-usmap__s.is-temporary[data-code="UT"]').count()) === 1);
  ok(`${tag} home: the legend has "Temporary Authority"`, /Temporary Authority/.test(await p.locator('.n-usmap__legend').innerText()));
  const ut = p.locator('.n-usmap__s[data-code="UT"]');
  if (vp.hasTouch) await ut.tap(); else { await ut.hover(); ok(`${tag} home: Utah hover text`, (await p.locator('.n-usmap__info').innerText()).trim() === `Utah: ${TEXT}`, await p.locator('.n-usmap__info').innerText()); await ut.click(); }
  await p.waitForSelector('.n-usmap__panel');
  ok(`${tag} home: Utah tap/click panel text`, (await p.locator('.n-usmap__panel p').first().innerText()).trim() === TEXT, await p.locator('.n-usmap__panel p').first().innerText());
  const card = p.locator('.n-statecard2', { hasText: 'Utah' });
  ok(`${tag} home: the Utah card says Temporary Authority`, /Temporary Authority/.test(await card.innerText()) && !/Licensed/i.test(await card.innerText()));
  // Legend contrast: the text against the page, and the dotted key outline against the page (non-text, 3:1).
  const c = await p.evaluate(() => {
    const rgb = (s) => s.match(/[\d.]+/g).slice(0, 3).map(Number);
    const lum = ([r, g, b]) => { const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
    const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };
    const bgOf = (el) => { for (let e = el; e; e = e.parentElement) { const b = getComputedStyle(e).backgroundColor; if (b && !/rgba\(0, 0, 0, 0\)|transparent/.test(b)) return rgb(b); } return [255, 255, 255]; };
    const key = [...document.querySelectorAll('.n-usmap__key')].find((k) => /Temporary Authority/.test(k.textContent));
    const span = key.querySelector('span'); const rect = key.querySelector('svg > rect');
    const bg = bgOf(key);
    return { text: ratio(rgb(getComputedStyle(span).color), bg), outline: ratio(rgb(getComputedStyle(rect).stroke), bg), bg };
  });
  ok(`${tag} legend text contrast ${c.text.toFixed(2)}:1 (AA 4.5)`, c.text >= 4.5);
  ok(`${tag} legend dotted key contrast ${c.outline.toFixed(2)}:1 (non-text 3:1)`, c.outline >= 3);
  for (const path of ['/', '/where-we-lend', '/states/utah', '/disclosures-and-licenses', '/about', '/contact']) {
    await p.goto(base + path, { waitUntil: 'networkidle' });
    const t = await p.locator('body').innerText();
    ok(`${tag} ${path}: Utah never called licensed`, !BAD.test(t), (t.match(BAD) || [])[0]);
    if (path === '/states/utah') {
      ok(`${tag} /states/utah: the lead is the Temporary Authority sentence`, (await p.locator('.n-pagehero').innerText()).includes(TEXT));
      ok(`${tag} /states/utah: the side card says Temporary Authority`, /Temporary Authority/.test(await p.locator('.n-statecard__h').innerText()));
    }
    if (path === '/where-we-lend') ok(`${tag} where we lend: Utah is not in the "licensed in" list`, !/Utah/.test(await p.locator('.n-usmap__list ul').first().innerText()) && /Temporary Authority in/.test(await p.locator('.n-usmap__list').innerText()));
  }
  await ctx.close();
}
await browser.close();
console.log(fails ? `${fails} checks failed` : 'all Utah checks passed');
process.exit(fails ? 1 : 0);
