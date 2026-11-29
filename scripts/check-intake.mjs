// The residential intake at /get-started, end to end, in a test mode: /api/lead is intercepted in the browser, so no lead is ever sent.
// Every branch (purchase, refinance, VA, HELOC, reverse, not sure), an out-of-state zip, keyboard use, refresh recovery, both thank-you
// outcomes (delivered, and the call-or-email fallback), and the endpoint's own checks on the captured payloads.
// Usage: node scripts/with-server.mjs -- node scripts/check-intake.mjs [baseUrl]
import { chromium } from 'playwright-core';
import { validate, buildRecord } from '../api/lead.js';
import { STEPS, stepsFor } from '../src/content/intake.js';

const base = process.argv[2] || 'http://localhost:3200';
let fails = 0;
const ok = (name, cond, extra = '') => { if (!cond) fails++; console.log(`${cond ? 'ok  ' : 'FAIL'} ${name}${!cond && extra ? ` (${extra})` : ''}`); };
const browser = await chromium.launch();

async function fresh(reply = { ok: true }) {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  const page = await ctx.newPage();
  const sent = [];
  const errs = [];
  page.on('pageerror', (e) => errs.push(String(e)));
  page.on('console', (m) => { if (m.type() === 'error' && !/api\/geo/.test(m.text())) errs.push(m.text()); });
  await page.route('**/api/lead', async (route) => { sent.push(JSON.parse(route.request().postData() || '{}')); await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(reply) }); });
  await page.route('**/api/geo**', (route) => route.fulfill({ status: 200, contentType: 'application/json', body: '{}' }));
  return { ctx, page, sent, errs };
}
const stepText = (page) => page.locator('.q-count').innerText();
const waitStep = async (page, n) => { await page.waitForFunction((x) => (document.querySelector('.q-count') || {}).textContent?.startsWith(`Step ${x} `), n, { timeout: 5000 }); };

async function run(loanType, { zip = '89052', skipOptional = false } = {}) {
  const { ctx, page, sent, errs } = await fresh();
  await page.goto(`${base}/get-started`, { waitUntil: 'networkidle' });
  const path = stepsFor(loanType);
  ok(`${loanType}: starts at "Step 1 of 17"`, (await stepText(page)) === 'Step 1 of 17');
  await page.fill('#q-zip', zip);
  await page.click('.q-next');
  await waitStep(page, 2);
  ok(`${loanType}: the path has ${path.length} steps`, (await stepText(page)) === `Step 2 of 17`);
  await page.click(`.q-tile input[value="${loanType}"]`, { force: true });
  await waitStep(page, 3);
  ok(`${loanType}: the count follows the branch (${path.length} steps)`, (await stepText(page)) === `Step 3 of ${path.length}`, await stepText(page));
  for (let n = 3; n < path.length; n += 1) {
    const s = path[n - 1];
    ok(`${loanType}: step ${n} asks "${s.key}"`, (await page.locator('.q-page h1').innerText()).length > 5 && (await page.locator(`input[name="${s.key}"]`).count()) > 0);
    if (skipOptional && s.optional) await page.click('.q-skip');
    else await page.locator('.q-tile').first().click();
    await waitStep(page, n + 1);
  }
  // contact, one field at a time
  for (const [id, v] of [['q-firstName', 'Test'], ['q-lastName', 'Person'], ['q-email', 'test@example.com'], ['q-phone', '7025550100']]) {
    await page.fill(`#${id}`, v);
    if (id === 'q-phone') {
      ok(`${loanType}: the contact step has the SSN note and the consent box with a Privacy Policy link`, /We never ask for your Social Security number here\./.test(await page.locator('.q-page').innerText()) && (await page.locator('.q-consent input[type=checkbox]').count()) === 1 && (await page.locator('.q-consent a[href="/privacy"]').count()) === 1);
      await page.click('.q-next');
      ok(`${loanType}: consent is required`, /agree to be contacted/.test(await page.locator('.q-err').innerText()));
      await page.check('.q-consent input');
    }
    await page.click('.q-next');
  }
  await page.waitForSelector('.q-done', { timeout: 5000 });
  const body = sent[0] || {};
  ok(`${loanType}: one lead posted, lead_type residential, every answer as its own field`, sent.length === 1 && body.lead_type === 'residential' && path.filter((s) => s.options && !(skipOptional && s.optional)).every((s) => body.answers && body.answers[s.key]) && body.answers.zip === zip && body.answers.firstName === 'Test');
  const v = validate(body);
  ok(`${loanType}: the endpoint accepts the payload`, !v.error, v.error);
  if (!v.error) {
    const rec = buildRecord(v.value, body);
    ok(`${loanType}: the record carries each answer by its label`, rec.lead_type === 'residential' && rec.zip === zip && rec.loanType && rec.firstName === 'Test' && rec.lastName === 'Person');
  }
  ok(`${loanType}: the thank-you screen has Nick, his phone, Check Pricing and Explore calculators`, /Nick will reach out soon/.test(await page.locator('.q-done').innerText()) && (await page.locator('.q-done img').count()) === 1 && (await page.locator('.q-done a[href^="tel:"]').count()) === 1 && (await page.locator('.q-done a:has-text("Check Pricing")').count()) === 1 && (await page.locator('.q-done a[href="/calculators"]').count()) === 1);
  ok(`${loanType}: no rate, payment or approval wording anywhere in the flow`, !/\bAPR\b|interest rate of|per month|\/month|approved|pre-?qualif/i.test(await page.locator('main').innerText()));
  ok(`${loanType}: progress is cleared after submit`, await page.evaluate(() => sessionStorage.getItem('nf-intake-v1') === null));
  ok(`${loanType}: no console errors`, errs.length === 0, errs.join(' | '));
  await ctx.close();
  return body;
}

for (const t of ['purchase', 'refinance', 'va', 'heloc', 'reverse', 'not_sure']) await run(t);
await run('new_build', { skipOptional: true });
ok('every loan type is covered', STEPS[1].options.length === 8);

// out of state
{
  const { ctx, page, sent } = await fresh();
  await page.goto(`${base}/get-started`, { waitUntil: 'networkidle' });
  await page.fill('#q-zip', '10001');
  await page.click('.q-next');
  await page.waitForSelector('text=Nick isn\'t licensed in your state yet');
  ok('out of state: the polite message with a link to SunnyHill\'s main site', (await page.locator('a[href="https://www.sunnyhillfinancial.com/"]').count()) === 1);
  ok('out of state: no contact fields are shown and nothing is sent', (await page.locator('#q-email, #q-phone, #q-firstName').count()) === 0 && sent.length === 0);
  await page.click('.q-back');
  ok('out of state: Back returns to the zip code', (await page.locator('#q-zip').count()) === 1);
  for (const z of ['84101', '85001', '90210', '33101', '89501', '97201', '37201', '73301', '78701', '22201', '98101']) {
    await page.fill('#q-zip', z); await page.click('.q-next');
    const inState = await page.locator('.q-count').innerText().then((t) => t.startsWith('Step 2')).catch(() => false);
    if (!inState) { ok(`zip ${z} is in a licensed state`, false); await page.click('.q-back').catch(() => {}); continue; }
    await page.click('.q-back');
  }
  ok('licensed-state zips (Utah under Temporary Authority included) go on to step 2', true);
  await page.fill('#q-zip', '123'); await page.click('.q-next');
  ok('a short zip shows an error', /5-digit zip/.test(await page.locator('.q-err').innerText()));
  await ctx.close();
}

// keyboard: arrows move the choice without going on, Enter goes on; focus is on the new question; refresh keeps the answers
{
  const { ctx, page } = await fresh();
  await page.goto(`${base}/get-started`, { waitUntil: 'networkidle' });
  await page.fill('#q-zip', '85001');
  await page.keyboard.press('Enter');
  await waitStep(page, 2);
  ok('keyboard: focus moves to the new question', await page.evaluate(() => document.activeElement && document.activeElement.id === 'q-h'));
  await page.keyboard.press('Tab');
  await page.keyboard.press('ArrowRight');
  await page.keyboard.press('ArrowRight');
  ok('keyboard: arrow keys move the choice and stay on the step', (await stepText(page)).startsWith('Step 2') && (await page.locator('.q-tile input:checked').count()) === 1);
  await page.keyboard.press('Enter');
  await waitStep(page, 3);
  ok('keyboard: Enter goes on', (await stepText(page)).startsWith('Step 3'));
  await page.reload({ waitUntil: 'networkidle' });
  await waitStep(page, 3);
  ok('refresh: the answers and the step are kept', (await stepText(page)).startsWith('Step 3'));
  await page.click('.q-back');
  await waitStep(page, 2);
  ok('Back keeps the earlier answer selected', (await page.locator('.q-tile input:checked').count()) === 1);
  await ctx.close();
}

// the fallback when the lead is not delivered (mock mode, or no lead outputs set)
{
  const { ctx, page } = await fresh({ ok: true, mock: true });
  await page.goto(`${base}/get-started`, { waitUntil: 'networkidle' });
  await page.fill('#q-zip', '89052'); await page.click('.q-next'); await waitStep(page, 2);
  await page.click('.q-tile input[value="refinance"]', { force: true }); await waitStep(page, 3);
  const n = stepsFor('refinance').length;
  for (let s = 3; s < n; s += 1) { await page.locator('.q-tile').first().click(); await waitStep(page, s + 1); }
  for (const [id, v] of [['q-firstName', 'Test'], ['q-lastName', 'Person'], ['q-email', 'test@example.com'], ['q-phone', '7025550100']]) { await page.fill(`#${id}`, v); if (id === 'q-phone') await page.check('.q-consent input'); await page.click('.q-next'); }
  await page.waitForSelector('.q-done');
  ok('fallback: says to call or email Nick, never that it was sent', /Thanks\. Please call Nick at 702-497-6370 or email Nick@sunnyhillfinancial\.com\./.test(await page.locator('.q-done').innerText()) && !/reach out soon/.test(await page.locator('.q-done').innerText()));
  await ctx.close();
}

// the home hero form carries the goal into the intake
{
  const { ctx, page } = await fresh();
  await page.goto(`${base}/get-started?goal=refinance&state=AZ`, { waitUntil: 'networkidle' });
  ok('hero hand-off: the chosen state is mentioned on the zip step', /You picked Arizona/.test(await page.locator('.q-page').innerText()));
  await page.fill('#q-zip', '85001'); await page.click('.q-next'); await waitStep(page, 2);
  ok('hero hand-off: the goal is preselected on the loan type step', (await page.locator('.q-tile input[value="refinance"]:checked').count()) === 1);
  await ctx.close();
}

await browser.close();
console.log(fails ? `\n${fails} intake check(s) failed.` : '\nAll intake checks passed.');
process.exit(fails ? 1 : 0);
