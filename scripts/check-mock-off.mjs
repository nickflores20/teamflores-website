// Checks a build made with mock mode OFF: VITE_MOCK_APPROVED=false npm run build, then serve dist and run this against it.
// (npm run check:mock-off does the build, the check and a normal rebuild.) Usage: node scripts/check-mock-off.mjs [baseUrl]
import { chromium } from 'playwright-core';

const base = process.argv[2] || 'http://localhost:3200';
const browser = await chromium.launch();
let fails = 0;
const ok = (name, cond, extra = '') => { if (!cond) fails++; console.log(cond ? 'ok  ' : 'FAIL', name, cond ? '' : extra); };
const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
const p = await ctx.newPage();
await p.goto(base + '/', { waitUntil: 'networkidle' });
ok('mock off: no draft banner in a production build (it shows in dev only)', (await p.locator('.n-banner').count()) === 0);
ok('mock off: no [[VERIFY]] note reaches a build (they are listed in VERIFY-LIST.md and shown in dev with ?showTags=1)', (await p.locator('.n-pending').count()) === 0 && !/\[\[VERIFY/.test(await p.content()));
await p.goto(base + '/where-we-lend', { waitUntil: 'networkidle' });
await p.locator('.n-usmap').scrollIntoViewIfNeeded();
await p.waitForSelector('.n-usmap__s');
// With mock mode off only verified rows count: Nick's nine states read from his NMLS record (2026-11-28). Owner-confirmed company rows
// stay unlit. Utah (Temporary Authority) keeps its own dotted style.
ok('mock off: only the nine verified states are lit', (await p.locator('.n-usmap__over.is-nick').count()) === 9 && (await p.locator('.n-usmap__over.is-company').count()) === 0);
ok('mock off: Utah keeps its Temporary Authority style (from the NMLS record), never the licensed one', (await p.locator('.n-usmap__over.is-temporary').count()) === 1 && (await p.locator('.n-usmap__over.is-nick[d]').count()) === 9);
ok('mock off: Utah is not in the "licensed in" list', !/Utah/.test(await p.locator('.n-usmap__list ul').first().innerText()));
await browser.close();
console.log(fails ? `${fails} checks failed` : 'all mock-off checks passed');
process.exit(fails ? 1 : 0);
