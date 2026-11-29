// The ten calculators: the math with normal and edge inputs (zero, blank, huge, junk), then every calculator page in a browser with the same
// inputs. Fails on NaN, Infinity, "undefined", a prefilled rate, a missing disclaimer or NMLS line, or a console error.
// Usage: node scripts/with-server.mjs -- node scripts/check-calculators.mjs [baseUrl]
import { chromium } from 'playwright-core';
import * as M from '../src/calc/math.js';

const base = process.argv[2] || 'http://localhost:3200';
let fails = 0;
const ok = (name, cond, extra = '') => { if (!cond) fails++; console.log(`${cond ? 'ok  ' : 'FAIL'} ${name}${!cond && extra ? ` (${extra})` : ''}`); };
const finite = (o) => JSON.stringify(o, (k, v) => (typeof v === 'number' && !Number.isFinite(v) ? '__BAD__' : v)).indexOf('__BAD__') === -1;

// ── math ──
const near = (a, b, tol = 0.01) => Math.abs(a - b) <= tol;
ok('math: 300,000 over 30 years at 6 gives the standard payment', near(M.monthlyPI(300000, 6, 30), 1798.65));
ok('math: a zero rate divides evenly', near(M.monthlyPI(120000, 0, 10), 1000));
ok('math: blank and junk inputs read as null', M.num('') === null && M.num('abc') === null && M.num('.') === null && M.num(undefined) === null);
ok('math: commas and dollar signs are read', M.num('$400,000') === 400000);
ok('math: huge inputs are capped so results stay finite', M.num('1e400') === null && M.num('99999999999999') === M.MAX_MONEY);
ok('math: a rate above the cap is capped', M.rateOf('500') === 30);
const cases = {
  affordability: [
    M.affordability({ monthlyIncome: 8000, debts: 400, down: 20000, ratePct: 6, years: 30, sharePct: 40, housingCosts: 400 }),
    M.affordability({ monthlyIncome: 8000, debts: 99999, down: 0, ratePct: 6, years: 30, sharePct: 40 }),
    M.affordability({ monthlyIncome: M.MAX_MONEY, debts: 0, down: M.MAX_MONEY, ratePct: 0, years: 40, sharePct: 100 }),
    M.affordability({ monthlyIncome: 0, debts: 0, down: 0, ratePct: 0, years: 1, sharePct: 0 }),
  ],
  payment: [M.mortgagePayment({ price: 400000, down: 40000, years: 30, ratePct: 6.5, taxYear: 3600, insYear: 1500, hoa: 0 }), M.mortgagePayment({ price: 0, years: 30, ratePct: 0 }), M.mortgagePayment({ price: M.MAX_MONEY, down: 0, years: 1, ratePct: 30 })],
  refinance: [M.refinance({ balance: 300000, currentPayment: 2100, years: 30, ratePct: 5, closing: 6000 }), M.refinance({ balance: 300000, currentPayment: 100, years: 30, ratePct: 5 }), M.refinance({ balance: 0, currentPayment: 0, years: 1, ratePct: 0 })],
  rentVsBuy: [M.rentVsBuy({ rent: 2200, price: 400000, years: 7, appreciationPct: 3, down: 40000, ratePct: 6 }), M.rentVsBuy({ rent: 0, price: 0, years: 40, ratePct: 0 }), M.rentVsBuy({ rent: M.MAX_MONEY, price: M.MAX_MONEY, years: 40, appreciationPct: 20, ratePct: 30 })],
  amortize: [M.amortize(300000, 6, 30), M.amortize(1, 0, 1), M.amortize(M.MAX_MONEY, 30, 40)],
  equity: [M.homeEquity({ value: 450000, balance: 280000 }), M.homeEquity({ value: 0, balance: 10 }), M.homeEquity({ value: M.MAX_MONEY, balance: M.MAX_MONEY })],
  payoff: [M.payoff({ balance: 250000, ratePct: 6, payment: 1800, extra: 200 }), M.payoff({ balance: 250000, ratePct: 30, payment: 10 }), M.payoff({ balance: 0, ratePct: 0, payment: 0 })],
  down: [M.downPayment({ price: 400000, sharePct: 10, closing: 8000 }), M.downPayment({ price: 0, sharePct: 0 }), M.downPayment({ price: M.MAX_MONEY, sharePct: 100 })],
  consolidate: [M.consolidate({ debts: [{ balance: 8000, payment: 240 }, { balance: 14000, payment: 410 }], ratePct: 9, years: 5 }), M.consolidate({ debts: [{ balance: 0, payment: 0 }], ratePct: 0, years: 1 }), M.consolidate({ debts: [], ratePct: 5, years: 5 })],
};
Object.entries(cases).forEach(([k, list]) => list.forEach((r, i) => ok(`math: ${k} case ${i + 1} has no NaN or Infinity`, r === null || finite(r), JSON.stringify(r).slice(0, 120))));
ok('math: refinance with a lower payment gives a break-even month', cases.refinance[0].breakEven > 0);
ok('math: a payment that does not cover interest is flagged, not looped', cases.payoff[1].neverPaid === true);
ok('math: the amortization schedule ends at zero', near(cases.amortize[0].rows.at(-1).balance, 0, 0.01) && cases.amortize[0].rows.length === 360);
ok('math: extra payments save time and interest', cases.payoff[0].monthsSaved > 0 && cases.payoff[0].interestSaved > 0);
ok('math: money() never prints NaN', M.money(NaN) === '—' && M.money(Infinity) === '—' && M.money(1234.5) === '$1,235');

// ── every calculator page in a browser ──
const SLUGS = ['home-affordability', 'mortgage-payment', 'refinance', 'rent-vs-buy', 'amortization', 'home-equity', 'mortgage-payoff', 'down-payment', 'va-housing-allowance', 'debt-consolidation'];
const browser = await chromium.launch();
const bad = (t) => /NaN|Infinity|undefined|\[object/.test(t);
for (const slug of SLUGS) {
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  const errs = [];
  page.on('pageerror', (e) => errs.push(String(e)));
  page.on('console', (m) => { if (m.type() === 'error' && !/api\/geo/.test(m.text())) errs.push(m.text()); });
  await page.goto(`${base}/calculators/${slug}`, { waitUntil: 'networkidle' });
  const result = page.locator('.k-result');
  const rates = page.locator('.k-form input[placeholder="Enter a rate"]');
  const rateCount = await rates.count();
  ok(`${slug}: the rate field is blank with the placeholder "Enter a rate"`, slug === 'home-equity' || slug === 'down-payment' || (rateCount === 1 && (await rates.inputValue()) === ''));
  const text0 = await result.innerText();
  ok(`${slug}: the disclaimer and both NMLS numbers are under the calculator`, /Estimate only\. Not a loan offer or a commitment to lend\./.test(text0) && /NMLS #1708856/.test(text0) && /NMLS #422150/.test(text0));
  const inputs = page.locator('.k-form input[type="text"]');
  const n = await inputs.count();
  const fillAll = async (v) => { for (let i = 0; i < n; i += 1) await inputs.nth(i).fill(v); };
  // normal: example values plus a rate (and a share where asked)
  if (rateCount) await rates.fill('6.5');
  for (const ph of ['Your choice', 'Share of the price']) { const f = page.locator(`.k-form input[placeholder="${ph}"]`); if (await f.count()) await f.fill('35'); }
  const appr = page.locator('.k-form input[placeholder="Your guess, can be 0"]'); if (await appr.count()) await appr.fill('3');
  const tNormal = await result.innerText();
  ok(`${slug}: normal inputs show a big number`, (await page.locator('.k-big strong').count()) === 1 && /\$/.test(await page.locator('.k-big strong').innerText()) && !bad(tNormal), tNormal.slice(0, 120));
  for (const [label, v] of [['zero', '0'], ['blank', ''], ['huge', '999999999999999'], ['junk', 'abc'], ['negative', '-500']]) {
    await fillAll(v);
    const t = await result.innerText();
    ok(`${slug}: ${label} inputs show no NaN, Infinity or crash`, !bad(t) && (await page.locator('.k-result').count()) === 1, t.slice(0, 120));
  }
  if (slug === 'amortization') {
    await fillAll(''); await inputs.nth(0).fill('200,000'); await rates.fill('5'); await inputs.nth(2).fill('15');
    await page.click('.k-toggle button:has-text("By month")');
    ok('amortization: the monthly table has one row per month', (await page.locator('.k-table tbody tr').count()) === 180);
  }
  ok(`${slug}: no console errors`, errs.length === 0, errs.join(' | '));
  await page.close();
}

// the hub: tabs and the helper
{
  const page = await browser.newPage();
  await page.goto(`${base}/calculators`, { waitUntil: 'networkidle' });
  ok('hub: ten calculators under All', (await page.locator('.r-calcs li').count()) === 10);
  await page.click('.r-tabs button:has-text("Refinance")');
  const refi = await page.locator('.r-calcs li').count();
  await page.click('.r-tabs button:has-text("Buy a home")');
  const buy = await page.locator('.r-calcs li').count();
  ok('hub: the tabs filter the list', refi > 0 && buy > 0 && refi < 10 && buy < 10, `${refi} ${buy}`);
  await page.check('input[name="h-mode"][value="buy"]', { force: true });
  await page.check('input[name="h-goal"][value="budget"]', { force: true });
  await page.check('input[name="h-mil"][value="yes"]', { force: true });
  ok('hub: the helper recommends the VA calculator for a military buyer working out a budget', /VA and military housing allowance calculator/.test(await page.locator('.r-helper__pick').innerText()));
  await page.close();
}
await browser.close();
console.log(fails ? `\n${fails} calculator check(s) failed.` : '\nAll calculator checks passed.');
process.exit(fails ? 1 : 0);
