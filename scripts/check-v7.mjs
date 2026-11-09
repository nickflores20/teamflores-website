// Playwright checks for the v7 work: location suggestion (with a mocked /api/geo), the cycling headline, every animation with reduced motion
// on and off, the map panel, and (as the pages arrive) /learn and the two tools. Usage: node scripts/check-v7.mjs [baseUrl]
import { chromium } from 'playwright-core';

const base = process.argv[2] || 'http://localhost:3200';
const browser = await chromium.launch();
let fails = 0;
const ok = (name, cond, extra = '') => { if (!cond) fails++; console.log(cond ? 'ok  ' : 'FAIL', name, cond ? '' : extra); };
const geo = async (page, body, status = 200) => page.route('**/api/geo', (r) => r.fulfill({ status, contentType: 'application/json', body }));
const newPage = async (opts = {}) => {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, ...opts });
  const page = await ctx.newPage();
  const errs = [];
  page.on('pageerror', (e) => errs.push(String(e)));
  page.on('console', (m) => { if (m.type() === 'error' && !/api\/geo|Failed to load resource/.test(m.text())) errs.push(m.text()); });
  return { ctx, page, errs };
};

// ── location suggestion ──
{
  const { ctx, page, errs } = await newPage();
  await geo(page, '{"region":"AZ"}');
  await page.goto(base + '/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(1200);
  ok('geo: the hero card dropdown is set to the guessed state', (await page.inputValue('#gs-card-state')) === 'AZ');
  ok('geo: it says "We guessed Arizona. Change."', /We guessed Arizona\. Change/.test(await page.locator('.n-gs .n-guess').innerText()));
  await page.locator('.n-gs .n-guess__change').click();
  ok('geo: Change moves focus to the dropdown', await page.evaluate(() => document.activeElement && document.activeElement.id === 'gs-card-state'));
  await page.selectOption('#gs-card-state', 'NV');
  ok('geo: choosing a state removes the note', (await page.locator('.n-gs .n-guess').count()) === 0);
  await page.locator('#cta-state').scrollIntoViewIfNeeded();
  ok('geo: the closing band dropdown is set too', (await page.inputValue('#cta-state')) === 'AZ');
  await page.selectOption('#gs-card-state', 'AL');
  ok('geo: a state Nick is not licensed in shows the standard message', /Nick is not licensed in that state/.test(await page.locator('.n-gs .n-notice').innerText()));
  await page.goto(base + '/get-started', { waitUntil: 'networkidle' });
  await page.waitForTimeout(1200);
  await page.click('.n-choice >> text=Buying a home');
  await page.waitForTimeout(350);
  ok('geo: Get started suggests the state on its state question', (await page.inputValue('#gs-state')) === 'AZ' && /We guessed Arizona/.test(await page.locator('.n-guess').innerText()));
  ok('geo: no console errors', errs.length === 0, JSON.stringify(errs));
  await ctx.close();
}
{
  const { ctx, page } = await newPage();
  await geo(page, '{"region":"ZZ"}');
  await page.goto(base + '/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(1000);
  ok('geo: a code that is not a state is ignored', (await page.inputValue('#gs-card-state')) === '' && (await page.locator('.n-guess').count()) === 0);
  await ctx.close();
}
{
  const { ctx, page } = await newPage();
  await geo(page, 'nope', 500);
  await page.goto(base + '/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(1000);
  ok('geo: an error falls back silently', (await page.inputValue('#gs-card-state')) === '' && (await page.locator('.n-guess').count()) === 0);
  await page.selectOption('#gs-card-state', 'TX');
  await page.click('.n-gs button[type="submit"]');
  await page.waitForURL(/get-started/);
  ok('geo: nothing is blocked when it fails', /state=TX/.test(page.url()));
  await ctx.close();
}
{
  const { ctx, page } = await newPage();
  await geo(page, '{"region":"TX"}');
  await page.goto(base + '/get-started?goal=buy&state=NV', { waitUntil: 'networkidle' });
  await page.waitForTimeout(1200);
  ok('geo: a state already chosen (in the link) is never replaced', (await page.locator('.n-progress p').innerText()).includes('Step 3 of 4'));
  await page.click('text=Back');
  await page.waitForTimeout(350);
  ok('geo: it kept Nevada', (await page.inputValue('#gs-state')) === 'NV' && (await page.locator('.n-guess').count()) === 0);
  await ctx.close();
}

// ── cycling headline ──
{
  const { ctx, page } = await newPage();
  await page.clock.install();
  await page.goto(base + '/', { waitUntil: 'networkidle' });
  const h1 = page.locator('.n-home h1');
  ok('headline: the H1 reads one plain sentence', /^Home loans in\s+your state,\s+explained plainly\.$/.test((await h1.evaluate((e) => e.textContent)).replace(/\s+/g, ' ').trim()));
  await page.clock.runFor(2600);
  ok('headline: after 2.5 seconds a state name shows, aria-hidden', (await page.locator('.n-cycle__word[aria-hidden="true"]').count()) === 1);
  ok('headline: the plain words "your state" stay in the page for screen readers', /your state/.test(await h1.evaluate((e) => e.textContent)));
  const first = await page.locator('.n-cycle__word').innerText();
  await page.clock.runFor(2500);
  ok('headline: it moves to the next state', (await page.locator('.n-cycle__word').innerText()) !== first);
  await page.hover('.n-home__text');
  const held = await page.locator('.n-cycle__word').innerText();
  await page.clock.runFor(6000);
  ok('headline: it stops on hover', (await page.locator('.n-cycle__word').innerText()) === held);
  await page.mouse.move(5, 5);
  await page.clock.runFor(2500 * 25);
  ok('headline: after two loops it stops on the plain sentence', (await page.locator('.n-cycle__word').count()) === 0 && (await page.locator('.n-cycle .n-sr').count()) === 0);
  await ctx.close();
}
{
  const { ctx, page } = await newPage({ reducedMotion: 'reduce' });
  await page.clock.install();
  await page.goto(base + '/', { waitUntil: 'networkidle' });
  await page.clock.runFor(8000);
  ok('headline: reduced motion shows the static sentence only', (await page.locator('.n-cycle__word').count()) === 0);
  await ctx.close();
}

// ── reduced motion: every animation off, every final state shown ──
{
  const { ctx, page } = await newPage({ reducedMotion: 'reduce' });
  await page.goto(base + '/', { waitUntil: 'networkidle' });
  await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 400) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 40)); } });
  await page.waitForTimeout(300);
  const r = await page.evaluate(() => ({
    anims: document.getAnimations().length,
    armed: document.querySelectorAll('.is-armed').length,
    reveal: [...document.querySelectorAll('[data-reveal]')].filter((e) => getComputedStyle(e).opacity !== '1').length,
    headings: [...document.querySelectorAll('main h2')].filter((e) => getComputedStyle(e).clipPath !== 'none').length,
    heroImg: getComputedStyle(document.querySelector('.n-home__main img')).animationName,
    tile: getComputedStyle(document.querySelector('.n-tile .n-stock img')).transitionDuration,
    steps: [...document.querySelectorAll('.n-how li')].filter((e) => getComputedStyle(e).opacity !== '1').length,
    chunks: performance.getEntriesByType('resource').map((x) => x.name).filter((n) => /gsap|scrolltrigger/i.test(n)).length,
  }));
  ok('reduced motion: nothing is animating', r.anims === 0, JSON.stringify(r));
  ok('reduced motion: nothing is armed or hidden', r.armed === 0 && r.reveal === 0 && r.headings === 0 && r.steps === 0, JSON.stringify(r));
  ok('reduced motion: hero photo, tiles and the rest have no animation or transition', r.heroImg === 'none' && /^0s/.test(r.tile), JSON.stringify(r));
  ok('reduced motion: no animation library is loaded', r.chunks === 0);
  await page.goto(base + '/fha-loans', { waitUntil: 'networkidle' });
  ok('reduced motion: no read line on loan pages', (await page.evaluate(() => document.documentElement.dataset.read || '')) === '');
  await page.goto(base + '/get-started', { waitUntil: 'networkidle' });
  await page.click('.n-choice >> text=Buying a home');
  ok('reduced motion: Get started steps do not slide', await page.locator('.n-step').evaluate((e) => getComputedStyle(e).animationName === 'none'));
  await ctx.close();
}

// ── animations with motion on ──
{
  const { ctx, page, errs } = await newPage();
  await page.goto(base + '/', { waitUntil: 'networkidle' });
  ok('motion: hero photos have entrance animations', await page.evaluate(() => [...document.querySelectorAll('.n-home__small, .n-gs, .n-officer')].every((e) => getComputedStyle(e).animationName !== 'none')));
  ok('motion: the house photo settles', await page.evaluate(() => getComputedStyle(document.querySelector('.n-home__main img')).animationName === 'n-settle'));
  const mid = (i) => page.evaluate((k) => { const li = document.querySelectorAll('.n-how li')[k]; const r = li.getBoundingClientRect(); window.scrollBy(0, r.top + r.height / 2 - window.innerHeight * 0.5); }, i);
  await mid(0);
  await page.waitForTimeout(800);
  const s0 = await page.locator('.n-hcard').getAttribute('data-step');
  await mid(3);
  await page.waitForTimeout(800);
  const s1 = await page.locator('.n-hcard').getAttribute('data-step');
  ok('motion: the how-it-works card changes as the steps pass', s0 !== s1, `${s0} -> ${s1}`);
  ok('motion: a section heading reveals through a mask, once', await page.evaluate(() => document.querySelectorAll('main h2.n-mask.is-in').length > 0));
  await page.locator('.n-tiles').scrollIntoViewIfNeeded();
  const before = await page.locator('.n-tile--1').evaluate((e) => getComputedStyle(e).transform);
  await page.hover('.n-tile--1');
  await page.waitForTimeout(400);
  const after = await page.locator('.n-tile--1').evaluate((e) => getComputedStyle(e).transform);
  ok('motion: a tile lifts on hover', before !== after && /matrix/.test(after), `${before} -> ${after}`);
  ok('motion: a tile lifts on keyboard focus too', await (async () => { await page.mouse.move(2, 2); await page.focus('.n-tile--2'); await page.waitForTimeout(400); return /matrix/.test(await page.locator('.n-tile--2').evaluate((e) => getComputedStyle(e).transform)); })());
  // reviews row
  await page.locator('.n-reviews--row').scrollIntoViewIfNeeded();
  const row = await page.locator('.n-reviews--row').evaluate((e) => ({ snap: getComputedStyle(e).scrollSnapType, ox: getComputedStyle(e).overflowX, more: e.scrollWidth > e.clientWidth }));
  ok('motion: reviews are a horizontal snap row', /x/.test(row.snap) && row.ox === 'auto' && row.more, JSON.stringify(row));
  await page.click('.n-rowbtn[aria-label="Next reviews"]');
  await page.waitForTimeout(700);
  ok('motion: the Next button scrolls the row', (await page.locator('.n-reviews--row').evaluate((e) => e.scrollLeft)) > 100);
  const sl = await page.locator('.n-reviews--row').evaluate((e) => e.scrollLeft);
  await page.waitForTimeout(2500);
  ok('motion: the row never moves by itself', (await page.locator('.n-reviews--row').evaluate((e) => e.scrollLeft)) === sl);
  // header blur
  await page.evaluate(() => window.scrollTo(0, 500));
  await page.waitForTimeout(300);
  ok('motion: the header gains its blur after scrolling', (await page.locator('.n-header').getAttribute('data-scrolled')) === 'true');
  // loan page read line
  await page.goto(base + '/fha-loans', { waitUntil: 'networkidle' });
  ok('motion: a loan page has the read line', (await page.evaluate(() => document.documentElement.dataset.read)) === '1');
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight / 2));
  await page.waitForTimeout(500);
  const sx = await page.locator('.n-readbar').evaluate((e) => new DOMMatrix(getComputedStyle(e).transform).a);
  ok('motion: the read line has filled partway', sx > 0.2 && sx < 0.9, String(sx));
  // Get started slide direction
  await page.goto(base + '/get-started', { waitUntil: 'networkidle' });
  await page.click('.n-choice >> text=Buying a home');
  ok('motion: Get started slides forward', await page.locator('.n-step').evaluate((e) => e.classList.contains('n-step--fwd')));
  await page.waitForTimeout(350);
  await page.click('button:has-text("Back")');
  ok('motion: Back slides the other way', await page.locator('.n-step').evaluate((e) => e.classList.contains('n-step--back')));
  ok('motion: no console errors', errs.length === 0, JSON.stringify(errs));
  await ctx.close();
}

// ── map panel ──
{
  const { ctx, page, errs } = await newPage();
  await page.goto(base + '/', { waitUntil: 'networkidle' });
  await page.locator('.n-usmap').scrollIntoViewIfNeeded();
  await page.waitForSelector('[data-code="NV"]');
  await page.waitForTimeout(1500);
  const order = await page.evaluate(() => [...document.querySelectorAll('.n-usmap__over.is-nick')].map((e) => parseInt(e.style.getPropertyValue('--d'), 10)));
  ok('map: Nick\'s states fill one after another (staggered delays)', new Set(order).size === order.length && order.length === 10, JSON.stringify(order));
  const nvDelay = await page.evaluate(() => parseInt(document.querySelectorAll('.n-usmap__over.is-nick')[0].style.getPropertyValue('--d'), 10));
  const firstCode = await page.evaluate(() => {
    const els = [...document.querySelectorAll('.n-usmap__over.is-nick')];
    const idx = els.findIndex((e) => parseInt(e.style.getPropertyValue('--d'), 10) === 0);
    return document.querySelectorAll('.n-usmap__s')[0] ? idx : -1;
  });
  ok('map: the first state to fill has no delay', nvDelay >= 0 && firstCode >= 0);
  await page.hover('[data-code="NV"]');
  await page.waitForTimeout(300);
  ok('map: hover lifts a state', (await page.locator('.n-usmap__over.is-lift').count()) === 1);
  await page.click('[data-code="NV"]');
  const panel = page.locator('.n-usmap__panel');
  ok('map: clicking a state opens a panel with its name', (await panel.locator('h3').innerText()) === 'Nevada');
  ok('map: the panel says who is licensed', /Nick Flores is licensed in Nevada/.test(await panel.innerText()));
  ok('map: the panel links to the state page and the housing agency', (await panel.locator('a[href="/states/nevada"]').count()) === 1 && (await panel.locator('a[href^="https://housing.nv.gov"]').count()) === 1);
  await page.keyboard.press('Escape');
  ok('map: Escape closes it and returns focus to the state', (await page.locator('.n-usmap__panel').count()) === 0 && (await page.evaluate(() => document.activeElement.getAttribute('data-code'))) === 'NV');
  await page.focus('[data-code="AL"]');
  await page.keyboard.press('Enter');
  ok('map: Enter opens a company-only state and offers the phone number', /SunnyHill Financial is licensed in Alabama\. Nick Flores is not/.test(await page.locator('.n-usmap__panel').innerText()) && (await page.locator('.n-usmap__panel a[href^="tel:"]').count()) === 1);
  ok('map: no console errors', errs.length === 0, JSON.stringify(errs));
  await ctx.close();
}

// ── /learn: click-to-load videos ──
{
  const { ctx, page, errs } = await newPage();
  const reqs = [];
  page.on('request', (r) => reqs.push(r.url()));
  await page.goto(base + '/learn', { waitUntil: 'networkidle' });
  ok('learn: five videos are listed', (await page.locator('.n-vcard').count()) === 5);
  ok('learn: no request goes to YouTube or Google before a click', !reqs.some((u) => /youtube|ytimg|googlevideo|google\.com/.test(u)), reqs.filter((u) => /youtube|ytimg/.test(u)).join(','));
  ok('learn: there is no iframe and no player before a click', (await page.locator('iframe').count()) === 0);
  ok('learn: each video has a plain summary and the YouTube link', (await page.locator('.n-vcard a[href^="https://www.youtube.com/watch?v="]').count()) === 5);
  await page.locator('.n-video--poster').first().click();
  await page.waitForSelector('iframe');
  ok('learn: pressing play loads the privacy-enhanced player', /^https:\/\/www\.youtube-nocookie\.com\/embed\//.test(await page.locator('iframe').getAttribute('src')));
  const ld = await page.evaluate(() => [...document.querySelectorAll('script[type="application/ld+json"]')].map((e) => e.textContent).join(''));
  ok('learn: VideoObject schema is there for every video, with real dates', (ld.match(/"@type":"VideoObject"/g) || []).length === 5 && /"uploadDate":"2018-09-18"/.test(ld));
  ok('learn: no rate or claim is quoted in the page text', !/low rate|no more docs|\d\.\d+\s?%/i.test(await page.locator('main').innerText()));
  ok('learn: the about menu and the footer both link to it', (await page.locator('.n-footer a[href="/learn"]').count()) >= 1 && (await page.locator('#menu-about a[href="/learn"]').count()) === 1);
  await page.goto(base + '/', { waitUntil: 'networkidle' });
  ok('learn: Home has a Learn first row of three', (await page.locator('#h-learn').count()) === 1 && (await page.locator('.n-vgrid--3 .n-vcard').count()) === 3);
  ok('learn: no console errors', errs.length === 0, JSON.stringify(errs));
  await ctx.close();
}

// ── tools ──
{
  const { ctx, page, errs } = await newPage();
  await page.goto(base + '/tools/document-checklist', { waitUntil: 'networkidle' });
  ok('checklist: the top line is there', /This is a general list\. Your loan may need more or less\. This is not a loan decision\./.test(await page.locator('main').innerText()));
  await page.waitForSelector('.n-tool');
  await page.locator('label:has-text("Buy a home")').click();
  await page.locator('label:has-text("I am self-employed")').click();
  await page.locator('label:has-text("Yes")').first().click();
  const txt = await page.locator('.n-tool__out').innerText();
  ok('checklist: a buyer who is self-employed and served gets all four groups', /purchase contract/.test(txt) && /tax returns/i.test(txt) && /Certificate of Eligibility/.test(txt) && /photo ID/.test(txt));
  ok('checklist: every item has a source or a VERIFY tag', await page.locator('.n-checklist li').evaluateAll((els) => els.every((e) => e.querySelector('.n-tool__src a, .n-tool__src .n-pending'))));
  ok('checklist: it never says the person qualifies or is approved', !/qualif|eligible for|approved|you will get/i.test(txt.replace(/Certificate of Eligibility/g, '')));
  await page.locator('label:has-text("Refinance my home")').click();
  ok('checklist: switching to a refinance swaps the buyer items for the current-home items', !/purchase contract/.test(await page.locator('.n-tool__out').innerText()) && /mortgage statement/.test(await page.locator('.n-tool__out').innerText()));
  await page.focus('input[name="goal"][value="buy"]');
  await page.keyboard.press('ArrowRight');
  ok('checklist: keyboard arrow keys move between answers', await page.locator('input[name="goal"][value="refinance"]').isChecked());
  ok('checklist: there is a print button and no email button', (await page.locator('button:has-text("Print")').count()) === 1 && (await page.locator('button:has-text("mail")').count()) === 0);
  ok('checklist: no console errors', errs.length === 0, JSON.stringify(errs));
  await ctx.close();
}
{
  const { ctx, page, errs } = await newPage({ hasTouch: true, viewport: { width: 390, height: 844 } });
  await page.goto(base + '/tools/which-loan', { waitUntil: 'networkidle' });
  await page.waitForSelector('.n-tool');
  ok('which-loan: the disclaimer is shown', /General education\. Not a loan decision or a commitment to lend\./.test(await page.locator('.n-tool__out').innerText()));
  ok('which-loan: four questions', (await page.locator('.n-tool__q').count()) === 4);
  await page.locator('label:has-text("Buy a home")').tap();
  await page.locator('fieldset:has-text("served") label:has-text("Yes")').tap();
  await page.locator('label:has-text("I have not bought a home before")').tap();
  await page.locator('label:has-text("A larger loan")').tap();
  const links = await page.locator('.n-tool__out a[href^="/"]').evaluateAll((a) => a.map((x) => x.getAttribute('href')));
  ok('which-loan: it links to the matching education pages', ['/buy-a-home', '/first-time-buyer', '/down-payment-help', '/va-loans', '/jumbo-loans'].every((h) => links.includes(h)), links.join(','));
  const out = await page.locator('.n-tool__out').innerText();
  ok('which-loan: it never says qualify, eligible or approved', !/qualif|eligib|approved/i.test(out), out);
  ok('which-loan: no numbers are asked for or shown', !/\$|\d\s?%|\d{3}/.test(out.replace(/\(\d{3}\)/g, '')));
  ok('which-loan: no console errors', errs.length === 0, JSON.stringify(errs));
  await ctx.close();
  // the tool code is its own chunk: Home does not load it
  const c2 = await browser.newContext();
  const q = await c2.newPage();
  const loaded = [];
  q.on('request', (r) => loaded.push(r.url()));
  await q.goto(base + '/', { waitUntil: 'networkidle' });
  ok('tools: Home does not load the tool code', !loaded.some((u) => /WhichLoan|DocumentChecklist/.test(u)));
  await q.goto(base + '/tools/which-loan', { waitUntil: 'networkidle' });
  ok('tools: the tool page loads its own chunk', loaded.some((u) => /WhichLoan/.test(u)));
  await c2.close();
}

await browser.close();
console.log(fails ? `${fails} checks failed` : 'all v7 checks passed');
process.exit(fails ? 1 : 0);
