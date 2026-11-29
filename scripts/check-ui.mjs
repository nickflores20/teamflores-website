// Playwright UI checks on the built site: mega menus (mouse, keyboard, touch), mobile menu, tabs, the Get started flow, the map,
// and "every page is within 3 clicks". Usage: node scripts/check-ui.mjs [baseUrl]
import { chromium } from 'playwright-core';
import { readRoutes } from './lib-routes.mjs';

const base = process.argv[2] || 'http://localhost:3200';
const browser = await chromium.launch();
let fails = 0;
const ok = (name, cond, extra = '') => { if (!cond) fails++; console.log(cond ? 'ok  ' : 'FAIL', name, cond ? '' : extra); };
const vis = (p, sel) => p.locator(sel).isVisible();

// ── mouse ──
{
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  const p = await ctx.newPage();
  const errs = [];
  p.on('pageerror', (e) => errs.push(String(e)));
  p.on('console', (m) => { if (m.type() === 'error' && !/\/api\/geo/.test(m.location().url || '')) errs.push(m.text()); });
  await p.goto(base + '/', { waitUntil: 'networkidle' });
  await p.hover('button[data-menu="buy"]');
  await p.waitForTimeout(250);
  ok('mouse: hover opens Buy menu', await vis(p, '#menu-buy'));
  ok('mouse: menu has Get started and Popular', (await p.locator('#menu-buy >> text=Get started').count()) === 1 && (await p.locator('#menu-buy >> text=Popular').count()) === 1);
  await p.mouse.move(640, 600);
  await p.waitForTimeout(400);
  ok('mouse: leaving closes it', !(await vis(p, '#menu-buy')));
  await p.click('button[data-menu="loans"]');
  ok('mouse: click opens Loan options', await vis(p, '#menu-loans'));
  await p.hover('button[data-menu="refinance"]');
  await p.waitForTimeout(250);
  ok('mouse: the Refinance mega menu has Get started, Popular and Calculators columns', (await vis(p, '#menu-refinance')) && (await p.locator('#menu-refinance .n-mega__col').count()) === 3 && (await p.locator('#menu-refinance a[href^="/calculators/"]').count()) >= 3);
  ok('header: the phone, Check Pricing and Apply now sit on the right', (await p.locator('.n-hdr-cta a[href^="tel:"]').count()) === 1 && (await p.locator('.n-hdr-cta a:has-text("Check Pricing")').count()) === 1 && (await p.locator('.n-hdr-cta a:has-text("Apply now")').count()) === 1);
  await p.mouse.move(10, 10);
  ok('mouse: the two big cards link to the buy and refinance pages', (await p.locator('.r-paths a').evaluateAll((a) => a.map((x) => x.getAttribute('href')))).join() === '/first-time-buyer,/refinance');
  await p.click('#fit-tab-cash');
  ok('mouse: comparison tab switches', (await vis(p, '#fit-panel-cash')) && !(await vis(p, '#fit-panel-loans')));
  ok('mouse: no console errors', errs.length === 0, JSON.stringify(errs));
  await ctx.close();
}

// ── keyboard ──
{
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  const p = await ctx.newPage();
  await p.goto(base + '/', { waitUntil: 'networkidle' });
  await p.focus('button[data-menu="refinance"]');
  await p.keyboard.press('Enter');
  ok('keyboard: Enter opens Refinance', await vis(p, '#menu-refinance'));
  await p.keyboard.press('Tab');
  ok('keyboard: Tab moves into the menu', await p.evaluate(() => !!document.activeElement.closest('#menu-refinance')));
  await p.keyboard.press('Escape');
  ok('keyboard: Escape closes', !(await vis(p, '#menu-refinance')));
  ok('keyboard: focus returns to the tab', await p.evaluate(() => document.activeElement.getAttribute('data-menu') === 'refinance'));
  await p.keyboard.press('Space');
  ok('keyboard: Space opens', await vis(p, '#menu-refinance'));
  await p.keyboard.press('Escape');
  await p.focus('#fit-tab-loans');
  await p.keyboard.press('ArrowRight');
  ok('keyboard: arrow key moves tabs', (await p.evaluate(() => document.activeElement.id === 'fit-tab-cash')) && (await vis(p, '#fit-panel-cash')));
  await p.keyboard.press('Home');
  ok('keyboard: Home jumps to the first tab', await p.evaluate(() => document.activeElement.id === 'fit-tab-loans'));
  await p.locator('.n-usmap').scrollIntoViewIfNeeded();
  await p.waitForSelector('.n-usmap__s');
  await p.focus('.n-usmap__s');
  const first = await p.locator('.n-usmap__info').innerText();
  await p.keyboard.press('ArrowRight');
  const second = await p.locator('.n-usmap__info').innerText();
  ok('keyboard: map arrow moves and announces a state', first !== second && /licensed/.test(second), `${first} | ${second}`);
  ok('keyboard: map says which group a state is in', /SunnyHill Financial is licensed here|neither/i.test(second) || /Nick Flores is licensed here/.test(second), second);
  await ctx.close();
}

// ── touch (a big touch screen, desktop layout) ──
{
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 }, hasTouch: true });
  const p = await ctx.newPage();
  await p.goto(base + '/', { waitUntil: 'networkidle' });
  await p.tap('button[data-menu="buy"]');
  ok('touch: tap opens Buy', await vis(p, '#menu-buy'));
  await p.tap('button[data-menu="loans"]');
  ok('touch: tapping another tab switches menus', (await vis(p, '#menu-loans')) && !(await vis(p, '#menu-buy')));
  await p.tap('h1');
  ok('touch: tapping outside closes', !(await vis(p, '#menu-loans')));
  await ctx.close();
}

// ── phone ──
{
  const ctx = await browser.newContext({ viewport: { width: 375, height: 812 }, hasTouch: true, isMobile: true });
  const p = await ctx.newPage();
  await p.goto(base + '/', { waitUntil: 'networkidle' });
  ok('phone: desktop tabs hidden', !(await vis(p, '.n-nav')));
  ok('phone: sticky bar shows Call and Apply now', (await p.locator('.n-bar >> text=Call').count()) === 1 && (await p.locator('.n-bar >> text=Apply now').count()) === 1 && (await vis(p, '.n-bar')));
  await p.tap('.n-menu-btn');
  ok('phone: menu sheet opens', await vis(p, '#n-menu'));
  await p.tap('#n-menu >> button:has-text("Buy")');
  ok('phone: accordion expands', await vis(p, '#m-buy'));
  await p.keyboard.press('Escape');
  ok('phone: Escape closes the sheet', !(await vis(p, '#n-menu')));
  await p.tap('.n-menu-btn');
  await p.tap('#n-menu >> button:has-text("Loan options")');
  await p.tap('#m-loans >> text=FHA loans');
  await p.waitForURL('**/fha-loans');
  ok('phone: accordion link navigates and closes the sheet', p.url().endsWith('/fha-loans') && !(await vis(p, '#n-menu')));
  const overflow = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  ok('phone: no sideways scroll', overflow <= 0, String(overflow));
  await ctx.close();
}

// ── Get started flow ──
{
  const ctx = await browser.newContext({ viewport: { width: 375, height: 812 }, hasTouch: true, isMobile: true });
  const p = await ctx.newPage();
  let posted = null;
  await p.route('**/api/lead', (r) => {
    posted = JSON.parse(r.request().postData());
    r.fulfill({ status: 200, contentType: 'application/json', body: '{"ok":true}' });
  });
  await p.goto(base + '/get-started', { waitUntil: 'networkidle' });
  ok('flow: starts at step 1 with three choices', (await p.locator('.n-choice').count()) === 3 && /Step 1 of 4/.test(await p.locator('.n-progress').innerText()));
  await p.tap('.n-choice >> text=Refinancing');
  ok('flow: step 2 asks for a state', await vis(p, '#gs-state'));
  const groups = await p.locator('#gs-state optgroup').evaluateAll((els) => els.map((e) => e.label));
  ok('flow: states are ordered Nick first, then other SunnyHill states, then the rest', /Nick Flores is licensed in/.test(groups[0]) && /also licensed in/.test(groups[1]) && /All other states/.test(groups[2]), groups.join(' | '));
  await p.selectOption('#gs-state', 'NV');
  ok('flow: a Nick state shows no licensing notice', (await p.locator('.n-notice').count()) === 0);
  await p.selectOption('#gs-state', 'AL');
  ok('flow: a state outside the Nick list shows the right-person notice', /Nick is not licensed in that state\. Call us and we will point you to the right person/.test(await p.locator('.n-notice').innerText()));
  await p.tap('button:has-text("Continue")');
  ok('flow: continue is not blocked', await p.locator('.n-choice').first().isVisible());
  await p.waitForTimeout(350); // the step slides in for 260ms
  await p.evaluate(() => window.scrollTo(0, document.body.scrollHeight)); // the fixed Call / Apply bar covers the bottom of a short screen
  await p.tap('button:has-text("Back")');
  ok('flow: back works and keeps the answer', (await p.inputValue('#gs-state')) === 'AL');
  await p.tap('button:has-text("Continue")');
  await p.waitForTimeout(350);
  await p.tap('.n-choice >> text=As soon as possible');
  await p.waitForTimeout(350);
  const labels = (await p.locator('label').allInnerTexts()).join(' | ');
  ok('flow: step 4 asks only name, phone, email and best time', /Full name/.test(labels) && /Phone/.test(labels) && /Email/.test(labels) && /Best time/.test(labels) && !/social|birth|income|credit|account/i.test(labels), labels);
  await p.tap('button:has-text("Send to Nick")');
  ok('flow: validation shows errors', (await p.locator('.n-err').count()) >= 3);
  await p.fill('#gs-name', 'Test Person');
  await p.fill('#gs-phone', '702-555-0100');
  await p.fill('#gs-email', 'test@example.com');
  await p.check('input[type=checkbox]');
  await p.tap('button:has-text("Send to Nick")');
  await p.waitForSelector('text=Nick will be in touch');
  const doneText = (await p.locator('.n-flow').innerText()).replace(/pre-approval[^.]*\./gi, '');
  ok('flow: done screen has no approval or qualified language', !/approved|qualif/i.test(doneText), doneText);
  ok('flow: payload carries the state, timeline, contact time and the consent version', posted && posted.goal === 'Refinance my home' && posted.state === 'Alabama' && posted.timeline === 'As soon as possible' && posted.preferredContactTime === 'Any time' && posted.consentVersion && posted.consentText && posted.consent === true && posted.page === 'get-started', JSON.stringify(posted));
  ok('flow: payload has no sensitive fields', posted && !Object.keys(posted).some((k) => /ssn|dob|birth|income|credit|account/i.test(k)));
  await ctx.close();
}

// ── every page within 3 clicks ──
{
  const published = readRoutes().filter((r) => r.kind !== 'draft' && !r.noindexAlways).map((r) => r.path);
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  const p = await ctx.newPage();
  const links = async (path) => {
    await p.goto(base + path, { waitUntil: 'networkidle' });
    return p.evaluate(() => [...document.querySelectorAll('a[href^="/"]')].map((a) => a.getAttribute('href').split('#')[0].split('?')[0]));
  };
  const one = new Set(await links('/'));
  one.add('/');
  const two = new Set(one);
  // second click: the hubs the header links to (Where we lend, Learn, Calculators)
  for (const hub of ['/where-we-lend', '/learn', '/calculators']) for (const l of await links(hub)) two.add(l);
  const three = new Set(two);
  for (const l of await links('/states/nevada')) three.add(l);
  const far = published.filter((x) => !three.has(x));
  ok('3 clicks: every published page is within 3 clicks of the home page (menus and footer, then the map, learn and calculator hubs, then a state page)', far.length === 0, far.join(', '));
  const notNevada = published.filter((x) => /^\/states\/nevada\/./.test(x) && one.has(x));
  ok('the Nevada places are linked from the Nevada page only, not from the home page, menus or footer', notNevada.length === 0, notNevada.join(', '));
  const inHeaderFooter = published.filter((x) => !one.has(x));
  console.log('     (reached by header or footer in one click: ' + (published.length - inHeaderFooter.length) + ' of ' + published.length + '; the rest through where we lend)');
  await ctx.close();
}

// ── mock mode on (the default): notes hidden, banner text, reveal with ?showTags=1 ──
{
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  const p = await ctx.newPage();
  await p.goto(base + '/', { waitUntil: 'networkidle' });
  // The draft banner shows in dev only (npm run dev); a production build has none (2026-11-28).
  ok('build: no draft banner in a production build', (await p.locator('.n-banner').count()) === 0);
  ok('build: no [[VERIFY]] note is in the page at all', (await p.locator('.n-pending').count()) === 0 && !/\[\[|VERIFY/.test(await p.content()));
  await p.goto(base + '/?showTags=1', { waitUntil: 'networkidle' });
  await p.waitForTimeout(300);
  ok('build: ?showTags=1 shows nothing in a build (it works in dev only)', (await p.locator('.n-pending').count()) === 0);
  ok('mock: the map is lit for the nine licensed states (Utah is Temporary Authority, unlit)', await (async () => { await p.goto(base + '/where-we-lend', { waitUntil: 'networkidle' }); await p.locator('.n-usmap').scrollIntoViewIfNeeded(); await p.waitForSelector('.n-usmap__over'); return (await p.locator('.n-usmap__over.is-nick').count()) === 9; })());
  ok('mock: the Equal Housing logo is in the footer', (await p.locator('footer img[alt="Equal Housing Opportunity logo"]').count()) === 1);
  await ctx.close();
}

// ── hero card: the goal and state carry into Get started ──
{
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  const p = await ctx.newPage();
  await p.goto(base + '/', { waitUntil: 'networkidle' });
  ok('hero: card is on screen without scrolling', await p.locator('.n-gs').evaluate((e) => e.getBoundingClientRect().bottom <= window.innerHeight));
  ok('hero: Buying is selected to start with', await p.locator('.n-seg input[value="buy"]').isChecked());
  await p.locator('.n-seg input[value="buy"]').focus();
  await p.keyboard.press('ArrowRight');
  ok('hero: arrow key moves the segmented control', await p.locator('.n-seg input[value="refinance"]').isChecked());
  await p.selectOption('#gs-card-state', 'NV');
  await p.click('.n-gs button[type="submit"]');
  await p.waitForURL(/\/get-started/);
  ok('hero: the URL carries goal and state', /goal=refinance/.test(p.url()) && /state=NV/.test(p.url()), p.url());
  await p.waitForSelector('#gs-h1');
  await p.waitForTimeout(300);
  ok('hero: Get started opens at step 3 with the answers kept', (await p.locator('.n-progress p').innerText()).includes('Step 3 of 4'));
  await p.click('text=Back');
  ok('hero: going back shows the chosen state', (await p.inputValue('#gs-state')) === 'NV');
  await ctx.close();
  const c2 = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  const q = await c2.newPage();
  await q.goto(base + '/get-started?goal=buy', { waitUntil: 'networkidle' });
  await q.waitForTimeout(300);
  ok('hero: a goal alone opens at step 2 (state)', (await q.locator('.n-progress p').innerText()).includes('Step 2 of 4'));
  await c2.close();
}

// ── reduced motion: nothing moves and nothing is left hidden ──
{
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, reducedMotion: 'reduce' });
  const p = await ctx.newPage();
  await p.goto(base + '/', { waitUntil: 'networkidle' });
  await p.waitForTimeout(400);
  ok('reduced motion: no section is armed (hidden)', (await p.locator('.n-fade.is-armed').count()) === 0);
  ok('reduced motion: the hero photo has no animation', await p.locator('.r-nick img').first().evaluate((e) => getComputedStyle(e).animationName === 'none'));
  ok('reduced motion: nothing is animating', await p.evaluate(() => document.getAnimations().length === 0));
  await ctx.close();
  const c2 = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  const q = await c2.newPage();
  await q.goto(base + '/', { waitUntil: 'networkidle' });
  await q.waitForTimeout(300);
  ok('motion on: the header gains its blur after scrolling', await (async () => { await q.evaluate(() => window.scrollTo(0, 600)); await q.waitForTimeout(300); return (await q.locator('.n-header').getAttribute('data-scrolled')) === 'true'; })());
  await c2.close();
}

await browser.close();
console.log(fails ? `${fails} checks failed` : 'all UI checks passed');
process.exit(fails ? 1 : 0);
