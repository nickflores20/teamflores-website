// Playwright checks: nothing on the site moves by itself (no Pause button, no loops, no video, no autoplay; 2026-11-28), stars, and the
// state page card. Usage: node scripts/check-v8.mjs [baseUrl]
import { chromium } from 'playwright-core';
import fs from 'node:fs';

const base = process.argv[2] || 'http://localhost:3200';
const ratings = JSON.parse(fs.readFileSync('src/content/review-ratings.json', 'utf8'));
const browser = await chromium.launch();
let fails = 0;
const ok = (name, cond, extra = '') => { if (!cond) fails++; console.log(cond ? 'ok  ' : 'FAIL', name, cond ? '' : extra); };
const newPage = async (opts = {}) => {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, ...opts });
  const page = await ctx.newPage();
  const errs = [];
  const reqs = [];
  page.on('pageerror', (e) => errs.push(String(e)));
  page.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
  page.on('request', (r) => reqs.push(r.url()));
  return { ctx, page, errs, reqs };
};
const videoRequests = (reqs) => reqs.filter((u) => /\/video\/[^/]+\.(mp4|webm)(\?|$)/.test(u));

// ── nothing moves by itself (2026-11-28): no Pause button, no loops, no auto-playing video, no autoplay steps ──
{
  const PAGES = ['/', '/where-we-lend', '/commercial-financing', '/fha-loans', '/states/nevada/henderson'];
  for (const path of PAGES) {
    const { ctx, page, reqs } = await newPage();
    await page.goto(base + path, { waitUntil: 'networkidle' });
    await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 400) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 80)); } });
    await page.waitForTimeout(3000);
    ok(`${path}: no Pause motion button`, (await page.locator('.n-motion, button:has-text("Pause motion")').count()) === 0);
    const loops = await page.evaluate(() => document.getAnimations().filter((a) => a.effect && a.effect.getComputedTiming().iterations === Infinity).length);
    ok(`${path}: no looping animation`, loops === 0, String(loops));
    const long = await page.evaluate(() => document.getAnimations().filter((a) => a.effect && a.effect.getComputedTiming().duration > 1000).length);
    ok(`${path}: every animation is under one second`, long === 0, String(long));
    ok(`${path}: no video element and no video request`, (await page.locator('video').count()) === 0 && videoRequests(reqs).length === 0, videoRequests(reqs).join(','));
    await ctx.close();
  }
}
{
  const { ctx, page } = await newPage();
  await page.goto(base + '/', { waitUntil: 'networkidle' });
  await page.evaluate(() => document.querySelector('.n-how6').scrollIntoView({ block: 'center' }));
  await page.waitForTimeout(6000);
  ok('how it works: it stays on step 1 until the visitor picks a step', /Talk/.test(await page.locator('.n-how6__steps li.is-on h3').innerText()));
  await page.locator('.n-how6__steps li').nth(2).locator('button').click();
  ok('how it works: picking a step shows it', /Find your home/.test(await page.locator('.n-how6__steps li.is-on h3').innerText()));
  ok('home: the headline is one static sentence about Nevada', (await page.locator('h1').innerText()).replace(/\s+/g, ' ').trim() === 'Home loans in Nevada, explained plainly.');
  ok('home: the reviews are a still row (no marquee)', (await page.locator('.n-marq').count()) === 0 && (await page.locator('.n-home-reviews .n-review').count()) === 3);
  await ctx.close();
}
{
  const { ctx, page } = await newPage();
  await page.goto(base + '/where-we-lend', { waitUntil: 'networkidle' });
  ok('where we lend: the header shows its still poster as the high-priority image', (await page.locator('.n-vid img').getAttribute('fetchpriority')) === 'high');
  await ctx.close();
}
{
  const { ctx, page } = await newPage({ reducedMotion: 'reduce' });
  await page.goto(base + '/', { waitUntil: 'networkidle' });
  await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 400) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); } });
  await page.waitForTimeout(800);
  ok('reduced motion: no animation runs at all', await page.evaluate(() => document.getAnimations().filter((a) => a.playState === 'running').length === 0));
  ok('reduced motion: no section is left hidden', (await page.locator('[data-reveal]:not(.n-in)').count()) === 0);
  await ctx.close();
}

// ── stars ──
{
  const { ctx, page, errs } = await newPage();
  await page.goto(base + '/reviews', { waitUntil: 'networkidle' });
  const agg = page.locator('.n-rating .n-stars');
  ok('stars: the aggregate has stars with a hidden sentence', (await agg.count()) === 1 && /out of 5 stars/.test(await agg.locator('.n-sr').innerText()));
  const rating = await page.evaluate(() => document.querySelector('.n-rating strong').textContent);
  ok('stars: the aggregate fill matches the live rating (fractional)', Math.abs(parseFloat(await agg.evaluate((e) => e.style.getPropertyValue('--p'))) - (parseFloat(rating) / 5) * 100) < 0.2, rating);
  ok('stars: the aggregate text says the rating, the count and the read date', /out of 5, from all \d+ reviews on Zillow \(read/.test(await page.locator('.n-rating').innerText()));
  const cards = await page.locator('.n-review').evaluateAll((els) => els.map((e) => ({ id: e.id.replace(/^r-/, ''), stars: e.querySelector('.n-stars .n-sr') ? e.querySelector('.n-stars .n-sr').textContent : '', tag: !!e.querySelector('.n-pending') })));
  const bad = cards.filter((c) => { const r = ratings.ratings[c.id]; return r ? !c.stars || c.tag : c.stars || !c.tag; });
  ok('stars: a review shows stars only if its source rating was read, otherwise no stars and a VERIFY tag', cards.length > 0 && bad.length === 0, JSON.stringify(bad));
  const shownIds = cards.map((c) => c.id);
  const src = fs.readFileSync('src/content/reviews.js', 'utf8');
  const flagged = [...src.matchAll(/"id": "([^"]+)"[\s\S]*?"claimFlag": (\[[^\]]*\])/g)].filter((m) => JSON.parse(m[2]).length).map((m) => m[1]);
  ok('stars: flagged reviews (claim words) are not displayed', flagged.length > 0 && flagged.every((id) => !shownIds.includes(id)), JSON.stringify({ flagged, shownIds }));
  ok('stars: every shown review has its source rating (no blanks left)', cards.every((c) => c.stars && !c.tag), JSON.stringify(cards));
  ok('stars: the held 2026-07-23 review keeps its stored rating and stays hidden', ratings.ratings['zillow-2026-07-23-mohammadtehrani'] && ratings.ratings['zillow-2026-07-23-mohammadtehrani'].value === 1 && !shownIds.includes('zillow-2026-07-23-mohammadtehrani'));
  const all = ratings.zillowProfile.ratings.map((x) => x.stars);
  ok('stars: the 24 profile ratings average to the live Zillow rating', Math.abs(all.reduce((a, b) => a + b, 0) / all.length - parseFloat(rating)) < 0.005, String(all.length));
  ok('stars: every star row is aria-hidden SVG with a hidden sentence', await page.locator('.n-stars').evaluateAll((els) => els.every((e) => [...e.querySelectorAll('svg')].every((s) => s.getAttribute('aria-hidden') === 'true') && e.querySelector('.n-sr'))));
  ok('stars: the selected reviews label and the Zillow link stay', /Selected reviews\./.test(await page.locator('main').innerText()) && (await page.locator('a[href="https://www.zillow.com/lender-profile/floresnick/"]').count()) > 0);
  const ld = await page.evaluate(() => [...document.querySelectorAll('script[type="application/ld+json"]')].map((e) => e.textContent).join(''));
  ok('stars: there is no review or rating schema', !/aggregateRating|"@type":"Review"|reviewRating/.test(ld));
  for (const path of ['/', '/fha-loans', '/states/nevada']) {
    await page.goto(base + path, { waitUntil: 'networkidle' });
    ok(`stars: stars appear on ${path}`, (await page.locator('.n-stars').count()) > 0);
  }
  ok('stars: no console errors', errs.length === 0, JSON.stringify(errs));
  await ctx.close();
}

// ── state page card ──
{
  const { ctx, page, errs } = await newPage();
  await page.goto(base + '/states/arizona', { waitUntil: 'networkidle' });
  await page.waitForSelector('.n-minimap svg');
  const card = page.locator('.n-statecard');
  ok('state page: a sticky card with a mini map and Nick\'s contact card', (await card.count()) === 1 && (await card.evaluate((e) => getComputedStyle(e).position)) === 'sticky');
  ok('state page: the mini map highlights this state only', (await page.locator('.n-minimap .n-usmap__over.is-nick').count()) === 1 && /Arizona highlighted/.test(await page.locator('.n-minimap svg').getAttribute('aria-label')));
  ok('state page: the card has the headshot, name, NMLS and phone', (await card.locator('img[alt*="Nick Flores"]').count()) === 1 && /NMLS #422150/.test(await card.innerText()) && (await card.locator('a[href^="tel:"]').count()) === 1);
  ok('state page: Get started is pre-filled with the state', (await card.locator('a[href="/get-started?state=AZ"]').count()) === 1);
  ok('state page: the mini map has no hit layer (it is a picture)', (await page.locator('.n-minimap [role="button"]').count()) === 0);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.waitForTimeout(300);
  ok('state page: the card stacks above the article on a phone', await card.evaluate((e) => getComputedStyle(e).position !== 'sticky' && e.getBoundingClientRect().left < 40));
  ok('state page: no console errors', errs.length === 0, JSON.stringify(errs));
  await ctx.close();
}

await browser.close();
console.log(fails ? `${fails} checks failed` : 'all v8 checks passed');
process.exit(fails ? 1 : 0);
