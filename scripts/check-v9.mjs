// Playwright checks for the v9 work, on the built site. Usage: node scripts/with-server.mjs -- node scripts/check-v9.mjs [baseUrl]
// Covers: no notes or markers in the served pages, the About licenses paragraph matches the states data, no placeholder text, a styled 404,
// the reduced-motion review row, the map panel beside the map, the office card (buttons, copy, vCard, click-to-load map), the sun and hill motif
// under Pause and reduced motion, the Nevada pages and their links, and the hero chips carrying the goal.
// Stars, flagged reviews and the two-moving-things limit are in check-v8.mjs; prerender in check-prerender.mjs; image sharpness in
// check-image-sizes.mjs; titles, FAQs and schema in check-seo.mjs.
import { chromium } from 'playwright-core';
import fs from 'node:fs';

const base = process.argv[2] || 'http://localhost:3200';
const routes = JSON.parse(fs.readFileSync('.cache/routes.json', 'utf8'));
const browser = await chromium.launch();
let fails = 0;
const ok = (name, cond, extra = '') => { if (!cond) fails++; console.log(cond ? 'ok  ' : 'FAIL', name, cond ? '' : extra); };
const newPage = async (opts = {}) => {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, reducedMotion: 'no-preference', ...opts });
  const page = await ctx.newPage();
  const errs = [];
  const reqs = [];
  page.on('pageerror', (e) => errs.push(String(e)));
  page.on('console', (m) => { if (m.type() === 'error' && !/\/api\/geo/.test(m.text())) errs.push(m.text()); });
  page.on('request', (r) => reqs.push(r.url()));
  return { ctx, page, errs, reqs };
};

// ── every page: no notes, markers or placeholder words in what a visitor sees ──
{
  const { ctx, page, errs } = await newPage();
  const bad = [];
  for (const r of routes) {
    await page.goto(base + r.path, { waitUntil: 'domcontentloaded' });
    const html = await page.content();
    const txt = await page.locator('body').innerText();
    if (/\[\[|VERIFY|n-pending|DESIGN\.md|waiting on/.test(html)) bad.push(`${r.path}: marker in HTML`);
    if (/lorem ipsum|placeholder|\bTODO\b|\bTBD\b|coming soon|your text here/i.test(txt)) bad.push(`${r.path}: placeholder text`);
  }
  ok(`markers: none of ${routes.length} pages has a note, marker or placeholder text`, bad.length === 0, bad.join('; '));
  ok('markers: no console errors across the pages', errs.length === 0, errs.slice(0, 3).join(' | '));
  await ctx.close();
}

// ── About: the licenses paragraph comes from states.js ──
{
  const { ctx, page } = await newPage();
  await page.goto(base + '/about', { waitUntil: 'networkidle' });
  const para = page.locator('main p', { hasText: 'Nick is licensed in' }).first();
  const about = (await para.locator('a[href^="/states/"]').evaluateAll((as) => as.map((a) => a.getAttribute('href')))).sort();
  const footer = (await page.locator('footer a[href^="/states/"]').evaluateAll((as) => as.map((a) => a.getAttribute('href')))).sort();
  const statePages = routes.filter((r) => r.kind === 'state').map((r) => r.path).sort();
  ok('about: the licenses paragraph lists the same states as the footer', about.length > 0 && JSON.stringify(about) === JSON.stringify([...new Set(footer)].filter((p) => statePages.includes(p)).sort()), `${about} vs ${footer}`);
  ok('about: the count in the paragraph matches the list', new RegExp(`licensed in (${about.length} states|one state)`).test(await para.innerText()));
  ok('about: no typed state count elsewhere on the page', !/licensed in \d+ states/.test((await page.locator('main').innerText()).replace(await para.innerText(), '')));
  await ctx.close();
}

// ── the 404 page is styled ──
{
  const { ctx, page } = await newPage();
  const res = await page.goto(base + '/this-page-does-not-exist', { waitUntil: 'networkidle' });
  ok('404: the status is 404', res.status() === 404, String(res.status()));
  ok('404: it has the site header, footer and a plain heading', (await page.locator('header').count()) >= 1 && (await page.locator('footer').count()) >= 1 && /could not find/i.test(await page.locator('h1').innerText()));
  ok('404: the heading uses the display font, not a browser default', /Schibsted/.test(await page.locator('h1').evaluate((e) => getComputedStyle(e).fontFamily)));
  ok('404: it offers ways forward', (await page.locator('main a').count()) >= 3);
  await ctx.close();
}

// ── reduced motion: the review row still shows at least three cards; never a lone review under the trust bar ──
{
  const { ctx, page } = await newPage({ reducedMotion: 'reduce' });
  await page.goto(base + '/', { waitUntil: 'networkidle' });
  const row = page.locator('.n-marq').first();
  await row.scrollIntoViewIfNeeded();
  const vis = await page.evaluate(() => {
    const view = document.querySelector('.n-marq__view');
    if (!view) return 0;
    const v = view.getBoundingClientRect();
    return [...view.querySelectorAll('.n-marq__set:not(.n-marq__set--copy) > *')].filter((c) => { const b = c.getBoundingClientRect(); return b.width > 0 && b.left < v.right && b.right > v.left; }).length;
  });
  ok(`reduced motion: the review row shows at least 3 cards (${vis})`, vis >= 3);
  ok('home: no single review sits under the trust bar', (await page.locator('.n-home .n-quote, .n-hero .n-quote').count()) === 0);
  await ctx.close();
}

// ── where we lend: the panel opens beside the map on desktop, as a sheet on phones ──
{
  const { ctx, page } = await newPage();
  await page.goto(base + '/where-we-lend', { waitUntil: 'networkidle' });
  await page.locator('.n-usmap__map').scrollIntoViewIfNeeded();
  await page.waitForSelector('.n-usmap__map path[role="button"]');
  await page.locator('.n-usmap__map path[role="button"]').first().click();
  await page.waitForSelector('.n-usmap__panel');
  const map = await page.locator('.n-usmap__map').boundingBox();
  const panel = await page.locator('.n-usmap__panel').boundingBox();
  ok('map: on desktop the panel is to the right of the map, level with it', panel.x >= map.x + map.width - 4 && panel.y < map.y + map.height, JSON.stringify({ map, panel }));
  await ctx.close();
}
{
  const { ctx, page } = await newPage({ viewport: { width: 375, height: 812 }, isMobile: true, hasTouch: true });
  await page.goto(base + '/where-we-lend', { waitUntil: 'networkidle' });
  await page.locator('.n-usmap__map').scrollIntoViewIfNeeded();
  await page.waitForSelector('.n-usmap__map path[role="button"]');
  await page.locator('.n-usmap__map path[role="button"]').first().tap();
  await page.waitForSelector('.n-usmap__panel');
  await page.waitForTimeout(700);
  const pos = await page.locator('.n-usmap__panel').evaluate((e) => { const b = e.getBoundingClientRect(); return { pos: getComputedStyle(e).position, bottom: Math.round(b.bottom), h: window.innerHeight }; });
  ok('map: on a phone the panel is a bottom sheet', pos.pos === 'fixed' && Math.abs(pos.bottom - pos.h) <= 2, JSON.stringify(pos));
  await ctx.close();
}

// ── the office card ──
{
  const { ctx, page, reqs, errs } = await newPage({ acceptDownloads: true, permissions: ['clipboard-read', 'clipboard-write'] });
  await page.goto(base + '/contact', { waitUntil: 'networkidle' });
  const card = page.locator('.n-office').first();
  await card.scrollIntoViewIfNeeded();
  await page.waitForTimeout(400);
  ok('office: no map service is contacted before the click', !reqs.some((u) => /openstreetmap|google\.com\/maps|maps\.apple/.test(u)));
  ok('office: Call is a tel link', /^tel:\+1/.test(await card.locator('a', { hasText: /^Call$/ }).getAttribute('href')));
  ok('office: directions open Google Maps and Apple Maps', /google\.com\/maps\/dir/.test(await card.locator('a', { hasText: 'Google Maps' }).first().getAttribute('href')) && /maps\.apple\.com/.test(await card.locator('a', { hasText: 'Apple Maps' }).getAttribute('href')));
  await card.locator('button', { hasText: 'Copy address' }).click();
  ok('office: Copy address says Copied', await card.locator('button', { hasText: 'Copied' }).waitFor({ timeout: 1500 }).then(() => true, () => false));
  ok('office: the clipboard holds the address', /Coronado Center Drive.*Henderson, NV 89052/.test(await page.evaluate(() => navigator.clipboard.readText())));
  await page.waitForTimeout(2300);
  ok('office: it goes back to Copy address after 2 seconds', (await card.locator('button', { hasText: 'Copy address' }).count()) === 1);
  const [dl] = await Promise.all([page.waitForEvent('download'), card.locator('button', { hasText: 'Save Nick' }).click()]);
  const vcf = fs.readFileSync(await dl.path(), 'utf8');
  ok('office: Save contact downloads nick-flores.vcf with the NMLS note', dl.suggestedFilename() === 'nick-flores.vcf' && /BEGIN:VCARD/.test(vcf) && /NOTE:NMLS 422150/.test(vcf) && /TEL;/.test(vcf));
  await card.locator('.n-office__poster').click();
  await page.waitForSelector('.n-office__map iframe');
  ok('office: the map loads only after the click', /openstreetmap\.org\/export\/embed/.test(await page.locator('.n-office__map iframe').getAttribute('src')));
  ok('office: no console errors', errs.length === 0, errs.join(' | '));
  await ctx.close();
}

// ── the sun and hill motif: rises once, never under Pause or reduced motion ──
{
  const { ctx, page } = await newPage();
  await page.goto(base + '/', { waitUntil: 'networkidle' });
  await page.locator('.n-motion--top').click();
  await page.reload({ waitUntil: 'networkidle' });
  await page.locator('.n-arch').first().scrollIntoViewIfNeeded();
  await page.waitForTimeout(400);
  ok('motif: with Pause on, the arch and hill sun do not rise', (await page.locator('.n-arch.n-riseonce, .n-hill__sun.n-riseonce').count()) === 0);
  await ctx.close();
}
{
  const { ctx, page } = await newPage({ reducedMotion: 'reduce' });
  await page.goto(base + '/', { waitUntil: 'networkidle' });
  await page.locator('.n-arch').first().scrollIntoViewIfNeeded();
  await page.waitForTimeout(400);
  const st = await page.locator('.n-arch').first().evaluate((e) => ({ o: getComputedStyle(e).opacity, t: getComputedStyle(e).transitionDuration }));
  ok('motif: under reduced motion the arch is shown, with no transition', st.o === '1' && /^0s/.test(st.t), JSON.stringify(st));
  await ctx.close();
}
{
  const { ctx, page } = await newPage();
  await page.goto(base + '/', { waitUntil: 'networkidle' });
  const sun = page.locator('.n-hill__sun').first();
  await sun.scrollIntoViewIfNeeded();
  await page.waitForTimeout(1400);
  ok('motif: with motion on, the hill sun rises once and settles', (await sun.evaluate((e) => getComputedStyle(e).opacity)) === '1');
  await ctx.close();
}

// ── Nevada pages and links ──
{
  const { ctx, page, errs } = await newPage();
  await page.goto(base + '/states/nevada', { waitUntil: 'networkidle' });
  for (const p of ['/states/nevada/fha-loans', '/states/nevada/va-loans', '/states/nevada/down-payment-help']) {
    ok(`nevada: the Nevada page links ${p}`, (await page.locator(`main a[href="${p}"]`).count()) >= 1);
  }
  await page.goto(base + '/fha-loans', { waitUntil: 'networkidle' });
  ok('nevada: the FHA page links the Nevada FHA page', (await page.locator('main a[href="/states/nevada/fha-loans"]').count()) >= 1);
  await page.goto(base + '/va-loans', { waitUntil: 'networkidle' });
  ok('nevada: the VA page links the Nevada VA page', (await page.locator('main a[href="/states/nevada/va-loans"]').count()) >= 1);
  await page.goto(base + '/states/nevada/va-loans', { waitUntil: 'networkidle' });
  ok('nevada: the VA page carries the VA disclaimer', /not endorsed or sponsored by the Department of Veterans Affairs/.test(await page.locator('main').innerText()));
  ok('nevada: Get started is pre-filled with Nevada', (await page.locator('a[href^="/get-started?state=NV"]').count()) >= 1);
  ok('nevada: it links the national VA page', (await page.locator('main a[href="/va-loans"]').count()) >= 1);
  await page.goto(base + '/states/nevada/down-payment-help', { waitUntil: 'networkidle' });
  // textContent, so folded answers count too. The sentence must also be in the visible lead.
  const t = (await page.locator('main').textContent()).replace(/\s+/g, ' ');
  ok('nevada: the lead says plainly that the page does not claim participation', /does not say that Nick or SunnyHill Financial is a participating lender/.test(await page.locator('.n-pagehero__lead').innerText()));
  ok('nevada: down payment help links homeispossiblenv.org', (await page.locator('main a[href^="https://www.homeispossiblenv.org"]').count()) >= 1);
  const SAFE = 'does not say that Nick or SunnyHill Financial is a participating lender';
  ok('nevada: down payment help never says Nick or SunnyHill takes part', t.includes(SAFE) && !/(SunnyHill|Nick)( Financial)? (is|are) an? (approved|participating)/i.test(t.split(SAFE).join(' ')), String(t.includes(SAFE)) + ' ' + (t.split(SAFE).join(' ').match(/.{50}(SunnyHill|Nick)( Financial)? (is|are) an? (approved|participating).{30}/i) || [''])[0]);
  ok('nevada: no amounts or percentages on the down payment page', !/\d\s?%|percent|\$\d/.test(t));
  await page.goto(base + '/states/nevada/henderson', { waitUntil: 'networkidle' });
  ok('city: the local notes section stays hidden while empty', !/Local notes from Nick/.test(await page.locator('main').innerText()));
  ok('nevada: no console errors', errs.length === 0, errs.join(' | '));
  await ctx.close();
}

// ── the hero chips carry the goal ──
{
  const { ctx, page } = await newPage();
  await page.goto(base + '/', { waitUntil: 'networkidle' });
  const before = await page.locator('a.n-chip').evaluateAll((as) => as.map((a) => a.getAttribute('href')));
  await page.locator('input[name="goal"][value="refinance"]').check({ force: true });
  const hrefs = await page.locator('a.n-chip').evaluateAll((as) => as.map((a) => a.getAttribute('href')));
  ok('hero: the state chips carry the chosen goal', before.length > 0 && before.every((h) => /\?goal=buy$/.test(h)) && hrefs.every((h) => /\?goal=refinance$/.test(h)), hrefs.join(','));
  await ctx.close();
}

await browser.close();
console.log(fails ? `\n${fails} check(s) failed.` : '\nAll v9 checks passed.');
process.exit(fails ? 1 : 0);
