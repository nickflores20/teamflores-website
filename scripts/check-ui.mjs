// Playwright UI checks on the built site: mega menus (mouse, keyboard, touch), mobile menu, tabs, the Get started flow, the map,
// and "every page is within 3 clicks". Usage: node scripts/check-ui.mjs [baseUrl]
import { chromium } from 'playwright-core';
import fs from 'node:fs';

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
  p.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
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
  await p.hover('button[data-menu="talk"]');
  await p.waitForTimeout(250);
  ok('mouse: Talk to Nick shows phone and email', (await p.locator('#menu-talk a[href^="tel:"]').count()) === 1 && (await p.locator('#menu-talk a[href^="mailto:"]').count()) === 1 && (await vis(p, '#menu-talk')));
  await p.mouse.move(10, 10);
  await p.click('#quick-tab-refinancing');
  ok('mouse: quick tab switches', (await vis(p, '#quick-panel-refinancing')) && !(await vis(p, '#quick-panel-buying')));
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
  await p.focus('#quick-tab-buying');
  await p.keyboard.press('ArrowRight');
  ok('keyboard: arrow key moves tabs', (await p.evaluate(() => document.activeElement.id === 'quick-tab-refinancing')) && (await vis(p, '#quick-panel-refinancing')));
  await p.keyboard.press('End');
  ok('keyboard: End jumps to the last tab', await p.evaluate(() => document.activeElement.id === 'quick-tab-equity'));
  await p.locator('.n-usmap').scrollIntoViewIfNeeded();
  await p.waitForSelector('.n-usmap path');
  await p.focus('.n-usmap path');
  const first = await p.locator('.n-usmap__info').innerText();
  await p.keyboard.press('ArrowRight');
  const second = await p.locator('.n-usmap__info').innerText();
  ok('keyboard: map arrow moves and announces a state', first !== second && /not verified as licensed/.test(second), `${first} | ${second}`);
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
  await p.selectOption('#gs-state', 'TX');
  ok('flow: unverified state shows the licensing notice', /may not be licensed/.test(await p.locator('.n-notice').innerText()));
  await p.tap('button:has-text("Continue")');
  ok('flow: continue is not blocked', await p.locator('.n-choice').first().isVisible());
  await p.tap('button:has-text("Back")');
  ok('flow: back works and keeps the answer', (await p.inputValue('#gs-state')) === 'TX');
  await p.tap('button:has-text("Continue")');
  await p.tap('.n-choice >> text=As soon as possible');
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
  ok('flow: payload goes to the lead handler with the state as location', posted && posted.goal === 'Refinance my home' && posted.location === 'Texas' && posted.consent === true && posted.page === 'get-started', JSON.stringify(posted));
  ok('flow: payload has no sensitive fields', posted && !Object.keys(posted).some((k) => /ssn|dob|birth|income|credit|account/i.test(k)));
  await ctx.close();
}

// ── every page within 3 clicks ──
{
  const sitemap = [...fs.readFileSync('dist/sitemap.xml', 'utf8').matchAll(/<loc>([^<]*)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  const p = await ctx.newPage();
  await p.goto(base + '/', { waitUntil: 'networkidle' });
  const headerFooter = await p.evaluate(() => [...document.querySelectorAll('header a[href^="/"], footer a[href^="/"]')].map((a) => a.getAttribute('href').split('#')[0]));
  const set = new Set(headerFooter);
  const pages = [...new Set([...sitemap, '/get-started', '/disclosures-and-licenses', '/terms', '/accessibility', '/where-we-lend'])];
  const missing = pages.filter((x) => x !== '/' && !set.has(x));
  ok('3 clicks: every published page is one click from any page (header or footer)', missing.length === 0, missing.join(', '));
  await ctx.close();
}
await browser.close();
console.log(fails ? `${fails} checks failed` : 'all UI checks passed');
process.exit(fails ? 1 : 0);
