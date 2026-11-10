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
ok('mock off: the banner is the draft-pending-approval banner', /DRAFT, pending company compliance approval/.test(await p.locator('.n-banner').innerText()));
ok('mock off: no [[VERIFY]] note reaches a build (they are listed in VERIFY-LIST.md and shown in dev with ?showTags=1)', (await p.locator('.n-pending').count()) === 0 && !/\[\[VERIFY/.test(await p.content()));
await p.goto(base + '/where-we-lend', { waitUntil: 'networkidle' });
await p.locator('.n-usmap').scrollIntoViewIfNeeded();
await p.waitForSelector('.n-usmap__s');
ok('mock off: no state is lit (nothing is verified: true)', (await p.locator('.n-usmap__over').count()) === 0);
ok('mock off: the list says no state is listed yet', /No state is listed yet/.test(await p.locator('.n-usmap__list').innerText()));
await browser.close();
console.log(fails ? `${fails} checks failed` : 'all mock-off checks passed');
process.exit(fails ? 1 : 0);
