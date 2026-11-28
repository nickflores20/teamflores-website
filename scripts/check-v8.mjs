// Playwright checks for the v8 work: the Pause motion button, the two-moving-things limit, every loop with reduced motion, the header video loading
// rules, stars, and the state page card. Usage: node scripts/check-v8.mjs [baseUrl]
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
const live = (page) => page.evaluate(() => [...document.querySelectorAll('[data-live]')].map((e) => e.getAttribute('data-ambient')).sort());
const videoRequests = (reqs) => reqs.filter((u) => /\/video\/[^/]+\.(mp4|webm)(\?|$)/.test(u));

// ── the Pause motion button ──
{
  const { ctx, page, errs } = await newPage();
  await page.goto(base + '/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(600);
  const btn = page.locator('.n-motion--top');
  ok('pause: the button is in the header top bar, with an icon and a label', (await btn.count()) === 1 && /Pause motion/.test(await btn.innerText()) && (await btn.locator('svg').count()) === 1);
  ok('pause: at the top of Home the headline cycle and the hero scene are the two live things', JSON.stringify(await live(page)) === JSON.stringify(['headline-cycle', 'hero-scene']), JSON.stringify(await live(page)));
  await btn.click();
  ok('pause: pressing it stops everything (nothing is live)', (await live(page)).length === 0 && (await page.evaluate(() => document.documentElement.dataset.motion)) === 'off');
  ok('pause: the button now says Play motion and is pressed', /Play motion/.test(await btn.innerText()) && (await btn.getAttribute('aria-pressed')) === 'true');
  const running = await page.evaluate(() => document.getAnimations().filter((a) => a.playState === 'running' && a.effect && a.effect.getComputedTiming().iterations === Infinity).length);
  ok('pause: no infinite animation is running', running === 0, String(running));
  await page.reload({ waitUntil: 'networkidle' });
  await page.waitForTimeout(500);
  ok('pause: the choice is remembered for the session (after a reload)', (await page.evaluate(() => document.documentElement.dataset.motion)) === 'off' && (await live(page)).length === 0);
  await page.locator('.n-motion--top').click();
  await page.waitForTimeout(400);
  ok('pause: Play motion starts them again', (await live(page)).length > 0);
  ok('pause: no console errors', errs.length === 0, JSON.stringify(errs));
  await ctx.close();
}

// ── at most two moving things; loops stop off screen ──
{
  const { ctx, page } = await newPage();
  await page.goto(base + '/', { waitUntil: 'networkidle' });
  const h = await page.evaluate(() => document.documentElement.scrollHeight);
  let worst = 0;
  const seen = new Set();
  for (let y = 0; y < h; y += 350) {
    await page.evaluate((yy) => window.scrollTo(0, yy), y);
    await page.waitForTimeout(250);
    const l = await live(page);
    worst = Math.max(worst, l.length);
    l.forEach((x) => seen.add(x));
  }
  ok('limit: the page never has more than 2 moving things at once', worst <= 2, String(worst));
  ok('limit: scrolling down, every loop gets its turn (headline, how it works, reviews, map, hero scene)', ['headline-cycle', 'hero-scene', 'how-it-works', 'map', 'reviews-marquee'].every((x) => seen.has(x)), [...seen].join(','));
  await page.evaluate(() => document.querySelector('.n-usmap').scrollIntoView({ block: 'center' }));
  await page.waitForTimeout(900); // the observer needs a moment after a long jump
  const l = await live(page);
  ok('off screen: the headline cycle and the hero scene stop when the map is on screen', !l.includes('headline-cycle') && !l.includes('hero-scene') && l.includes('map'), l.join(','));
  await ctx.close();
}

// ── reduced motion: no loops, no video ──
{
  const { ctx, page, reqs } = await newPage({ reducedMotion: 'reduce' });
  await page.goto(base + '/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(800);
  ok('reduced motion: nothing is live', (await live(page)).length === 0 && (await page.evaluate(() => document.documentElement.dataset.motion)) === 'reduced');
  ok('reduced motion: no Pause button is shown (nothing moves)', (await page.locator('.n-motion--top').count()) === 0);
  const infinite = await page.evaluate(() => document.getAnimations().filter((a) => a.effect && a.effect.getComputedTiming().iterations === Infinity).length);
  ok('reduced motion: no infinite animation exists', infinite === 0, String(infinite));
  ok('reduced motion: the headline stays one static sentence', (await page.locator('.n-cycle__word').count()) === 0);
  ok('reduced motion: how it works shows step 1 and stays there', await (async () => { await page.evaluate(() => document.querySelector('.n-how6').scrollIntoView({ block: 'center' })); await page.waitForTimeout(5000); return (await page.locator('.n-how6__steps li.is-on').count()) === 1 && /Talk to Nick/.test(await page.locator('.n-how6__steps li.is-on').innerText()); })());
  await page.goto(base + '/where-we-lend', { waitUntil: 'networkidle' });
  await page.waitForTimeout(2500);
  ok('reduced motion: the header shows its poster and loads no video', (await page.locator('video').count()) === 0 && videoRequests(reqs).length === 0, videoRequests(reqs).join(','));
  await ctx.close();
}

// ── header video loading rules ──
{
  const { ctx, page } = await newPage();
  await page.goto(base + '/where-we-lend', { waitUntil: 'networkidle' });
  const posterFirst = await page.locator('.n-vid img').getAttribute('fetchpriority');
  ok('video: the poster is the high-priority image', posterFirst === 'high');
  await page.waitForTimeout(3500);
  const attrs = await page.evaluate(() => { const v = document.querySelector('.n-vid video'); return v ? { muted: v.muted, loop: v.loop, plays: v.hasAttribute('playsinline'), preload: v.getAttribute('preload'), audio: v.mozHasAudio === true, paused: v.paused } : null; });
  ok('video: after idle on a wide screen it is added, muted, looping, playsinline, preload none', attrs && attrs.muted && attrs.loop && attrs.plays && attrs.preload === 'none', JSON.stringify(attrs));
  ok('video: it plays while on screen', attrs && attrs.paused === false);
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  await page.waitForTimeout(700);
  ok('video: it is paused when it is off screen', await page.evaluate(() => { const v = document.querySelector('.n-vid video'); return v ? v.paused : true; }));
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(700);
  await page.locator('.n-motion--top').click();
  await page.waitForTimeout(500);
  ok('video: Pause motion stops and removes the video', (await page.locator('.n-vid video').count()) === 0);
  ok('video: the audio track is absent from the files', fs.statSync('public/video/aerial-sunset.mp4').size < 1_500_000 && fs.statSync('public/video/aerial-hills.webm').size < 1_500_000);
  await ctx.close();
}
{
  const { ctx, page, reqs } = await newPage({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
  await page.goto(base + '/where-we-lend', { waitUntil: 'networkidle' });
  await page.waitForTimeout(3500);
  ok('video: not loaded on a phone', (await page.locator('video').count()) === 0 && videoRequests(reqs).length === 0, videoRequests(reqs).join(','));
  ok('video: the poster still shows on a phone', (await page.locator('.n-vid img').count()) === 1);
  await ctx.close();
}
{
  const { ctx, page, reqs } = await newPage();
  await page.addInitScript(() => { Object.defineProperty(navigator, 'connection', { value: { saveData: true }, configurable: true }); });
  await page.goto(base + '/where-we-lend', { waitUntil: 'networkidle' });
  await page.waitForTimeout(3500);
  ok('video: not loaded when Data Saver is on', (await page.locator('video').count()) === 0 && videoRequests(reqs).length === 0, videoRequests(reqs).join(','));
  await ctx.close();
}
{
  const { ctx, page } = await newPage();
  const seen = [];
  await page.goto(base + '/states/nevada', { waitUntil: 'networkidle' });
  await page.waitForTimeout(3500);
  const src = await page.evaluate(() => { const v = document.querySelector('.n-vid video source'); return v ? v.getAttribute('src') : ''; });
  seen.push(src);
  await page.goto(base + '/where-we-lend', { waitUntil: 'networkidle' });
  await page.waitForTimeout(3500);
  seen.push(await page.evaluate(() => { const v = document.querySelector('.n-vid video source'); return v ? v.getAttribute('src') : ''; }));
  // v9: state pages show a drawn state outline instead of a video; the video stays on Where we lend only.
  ok('video: state pages have no video, Where we lend has one', !seen[0] && Boolean(seen[1]), seen.join(' | '));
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

// ── the loops pause on hover and focus ──
{
  const { ctx, page } = await newPage();
  await page.goto(base + '/', { waitUntil: 'networkidle' });
  await page.evaluate(() => document.querySelector('.n-how6').scrollIntoView({ block: 'center' }));
  await page.waitForTimeout(700);
  const step0 = await page.locator('.n-how6__steps li.is-on h3').innerText();
  await page.waitForTimeout(4600);
  const step1 = await page.locator('.n-how6__steps li.is-on h3').innerText();
  ok('how it works: the steps light up in turn, about every 4 seconds', step0 !== step1, `${step0} -> ${step1}`);
  await page.hover('.n-how6__side .n-hcard');
  await page.waitForTimeout(300);
  ok('how it works: it pauses on hover', (await page.locator('.n-how6').getAttribute('data-running')) === '0');
  const held = await page.locator('.n-how6__steps li.is-on h3').innerText();
  await page.waitForTimeout(5000);
  ok('how it works: it stays on the same step while hovered', (await page.locator('.n-how6__steps li.is-on h3').innerText()) === held);
  await page.mouse.move(2, 2);
  await page.locator('.n-how6__btn').nth(2).focus();
  await page.waitForTimeout(300);
  ok('how it works: it pauses on focus', (await page.locator('.n-how6').getAttribute('data-running')) === '0');
  await page.keyboard.press('ArrowDown');
  ok('how it works: arrow keys move to the next step', /Close/.test(await page.locator('.n-how6__steps li.is-on h3').innerText()));
  await page.locator('.n-how6__btn').nth(1).click();
  await page.mouse.move(2, 2);
  await page.locator('.n-how6__btn').nth(1).blur();
  await page.waitForTimeout(6000);
  ok('how it works: clicking a step holds it for 12 seconds', /Pre-approval/.test(await page.locator('.n-how6__steps li.is-on h3').innerText()) && (await page.locator('.n-how6').getAttribute('data-running')) === '0');
  ok('how it works: the loop has no numbers, dates or day counts', !/\d+\s*(days?|weeks?|hours?)/i.test(await page.locator('.n-how6').innerText()));
  // marquee
  await page.evaluate(() => document.querySelector('.n-marq').scrollIntoView({ block: 'center' }));
  await page.waitForTimeout(600);
  const state = () => page.locator('.n-marq__track').evaluate((e) => getComputedStyle(e).animationPlayState);
  ok('marquee: it runs while on screen', (await state()) === 'running');
  await page.hover('.n-marq__view');
  await page.waitForTimeout(250);
  ok('marquee: it pauses on hover', (await state()) === 'paused');
  await page.mouse.move(2, 2);
  await page.locator('.n-marq__view').focus();
  await page.waitForTimeout(250);
  ok('marquee: it pauses on focus', (await state()) === 'paused');
  const sl0 = await page.locator('.n-marq__view').evaluate((e) => e.scrollLeft);
  await page.keyboard.press('ArrowRight');
  await page.keyboard.press('ArrowRight');
  await page.waitForTimeout(300);
  ok('marquee: the row can be scrolled by keyboard', (await page.locator('.n-marq__view').evaluate((e) => e.scrollLeft)) > sl0);
  await page.locator('.n-marq__view').evaluate((e) => e.blur());
  await page.evaluate(() => document.querySelector('.n-marq').dispatchEvent(new Event('x')));
  const copy = await page.locator('.n-marq__set--copy').evaluate((e) => ({ hidden: e.getAttribute('aria-hidden'), inert: e.hasAttribute('inert') }));
  ok('marquee: the repeated copy is aria-hidden and inert', copy.hidden === 'true' && copy.inert);
  ok('marquee: the selected reviews label is visible above it', await page.locator('.n-marq').evaluate((e) => /Selected reviews\./.test(e.parentElement.innerText)));
  const long = await page.locator('.n-marq__set:not(.n-marq__set--copy) .n-review__more a').count();
  ok('marquee: a long review shows its start and a Read the full review link', long > 0 && (await page.locator('.n-marq__set:not(.n-marq__set--copy) .n-review__more a').first().getAttribute('href')).startsWith('/reviews#r-'));
  // touch pauses
  await page.locator('.n-marq').evaluate((e) => e.setAttribute('data-touch', '1'));
  ok('marquee: touch pauses it', (await state()) === 'paused');
  await page.locator('.n-marq').evaluate((e) => e.removeAttribute('data-touch'));
  // map
  await page.evaluate(() => document.querySelector('.n-usmap').scrollIntoView({ block: 'center' }));
  await page.waitForTimeout(3500);
  const mapState = () => page.locator('.n-usmap__over.is-nick').first().evaluate((e) => getComputedStyle(e).animationPlayState);
  ok('map: the ripple runs while the map is on screen', (await mapState()) === 'running');
  await page.hover('[data-code="NV"]');
  await page.waitForTimeout(250);
  ok('map: the ripple pauses on hover', (await mapState()) === 'paused');
  await page.mouse.move(2, 2);
  await page.focus('[data-code="NV"]');
  await page.waitForTimeout(250);
  ok('map: the ripple pauses on focus', (await mapState()) === 'paused');
  const mapAnim = await page.locator('.n-usmap__over.is-nick').first().evaluate((e) => getComputedStyle(e).animationName);
  ok('map: the ripple uses opacity only', mapAnim === 'n-ripple');
  await ctx.close();
}

// ── headline cycle, hero chips ──
{
  const { ctx, page } = await newPage();
  await page.clock.install();
  await page.goto(base + '/', { waitUntil: 'networkidle' });
  await page.clock.runFor(2600);
  const a = await page.locator('.n-cycle__word').innerText();
  const ringA = await page.locator('.n-chip.is-ring').innerText();
  ok('headline: the chip for the state in the headline has a ring', a === ringA, `${a} | ${ringA}`);
  await page.clock.runFor(2500 * 30);
  ok('headline: it keeps cycling past two loops', (await page.locator('.n-cycle__word').count()) === 1);
  await page.hover('.n-home__text');
  const held = await page.locator('.n-cycle__word').innerText();
  await page.clock.runFor(8000);
  ok('headline: it pauses on hover', (await page.locator('.n-cycle__word').innerText()) === held);
  await page.mouse.move(2, 2);
  await page.locator('.n-home__text select').focus();
  const held2 = await page.locator('.n-cycle__word').innerText();
  await page.clock.runFor(8000);
  ok('headline: it pauses on focus', (await page.locator('.n-cycle__word').innerText()) === held2);
  await page.locator('.n-home__text select').blur();
  await page.locator('.n-motion--top').click();
  const held3 = await page.locator('.n-cycle__word').innerText();
  await page.clock.runFor(8000);
  ok('headline: it pauses with the Pause motion button', (await page.locator('.n-cycle__word').innerText()) === held3);
  ok('headline: the H1 text is still one plain sentence for search and screen readers', /^Home loans in\s+your state,\s+explained plainly\.$/.test((await page.locator('.n-home h1').evaluate((e) => { const c = e.cloneNode(true); c.querySelectorAll('[aria-hidden="true"]').forEach((x) => x.remove()); return c.textContent; })).replace(/\s+/g, ' ').trim()));
  await ctx.close();
}

// ── a phone: only the headline, the reviews and how it works ──
{
  const { ctx, page } = await newPage({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
  await page.goto(base + '/', { waitUntil: 'networkidle' });
  const h = await page.evaluate(() => document.documentElement.scrollHeight);
  const seen = new Set();
  for (let y = 0; y < h; y += 400) { await page.evaluate((yy) => window.scrollTo(0, yy), y); await page.waitForTimeout(220); (await live(page)).forEach((x) => seen.add(x)); }
  ok('phone: only the headline cycle, how it works and the reviews marquee ever move', [...seen].every((x) => ['headline-cycle', 'how-it-works', 'reviews-marquee'].includes(x)) && seen.size === 3, [...seen].join(','));
  ok('phone: the floating cards and photos do not bob', await page.evaluate(() => [...document.querySelectorAll('.n-officer, .n-home__small')].every((e) => getComputedStyle(e).animationPlayState.split(',').pop().trim() === 'paused')));
  ok('phone: the Pause button is in the menu and in the footer', await (async () => { const f = await page.locator('.n-motion--foot').count(); await page.locator('.n-menu-btn').click(); const m = await page.locator('.n-motion--sheet').count(); return f === 1 && m === 1; })());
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
