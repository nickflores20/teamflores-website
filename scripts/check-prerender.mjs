// Prerender checks on the built site: every public page is complete HTML before any JavaScript runs.
// 1. Fetches the raw HTML of 10 routes (no browser) and checks the title, meta description, canonical, one H1, body text over 300 characters,
//    internal links and JSON-LD.  2. Opens them in a browser with JavaScript turned off and checks the H1 and key text are visible.
// 3. Opens them with JavaScript on and checks there is no hydration warning or console error. Usage: node scripts/check-prerender.mjs [baseUrl]
import { chromium } from 'playwright-core';

const base = process.argv[2] || 'http://localhost:3200';
const ROUTES = [
  ['/', 'explained plainly'],
  ['/fha-loans', 'mortgage insurance'],
  ['/va-loans', 'Certificate of Eligibility'],
  ['/conventional-loans', 'government agency'],
  ['/states/nevada', 'Nevada Housing Division'],
  ['/states/arizona', 'Arizona'],
  ['/states/nevada/henderson', 'Henderson'],
  ['/where-we-lend', 'NMLS Consumer Access'],
  ['/reviews', 'Selected reviews'],
  ['/tools/document-checklist', 'commonly'],
  ['/about', 'Nick is licensed in'],
  ['/contact', 'Nick'],
];
let fails = 0;
const ok = (name, cond, extra = '') => { if (!cond) fails++; console.log(cond ? 'ok  ' : 'FAIL', name, cond ? '' : extra); };
const textOf = (html) => html.slice(html.indexOf('<div id="root">')).replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/g, ' ').replace(/\s+/g, ' ').trim();

for (const [path, key] of ROUTES) {
  const res = await fetch(base + path);
  const html = await res.text();
  const title = (html.match(/<title>([^<]*)<\/title>/) || [])[1] || '';
  const desc = (html.match(/<meta name="description" content="([^"]*)"/) || [])[1] || '';
  const canon = (html.match(/<link rel="canonical" href="([^"]*)"/) || [])[1] || '';
  const h1s = (html.match(/<h1[\s>]/g) || []).length;
  const body = textOf(html);
  const links = (html.slice(html.indexOf('<div id="root">')).match(/href="\/[^"]*"/g) || []).length;
  const ld = [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map((m) => { try { return JSON.parse(m[1]); } catch { return null; } });
  ok(`${path}: title, description and canonical are in the HTML`, title.length > 10 && desc.length > 50 && /^https?:\/\//.test(canon), JSON.stringify({ title, desc: desc.length, canon }));
  ok(`${path}: one H1, ${body.length} characters of body text, ${links} internal links`, h1s === 1 && body.length > 300 && links > 10);
  ok(`${path}: JSON-LD parses`, ld.length > 0 && ld.every(Boolean));
  ok(`${path}: the key text "${key}" is in the HTML`, body.includes(key));
}

const browser = await chromium.launch();
{
  const ctx = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 1280, height: 900 } });
  const page = await ctx.newPage();
  for (const [path, key] of ROUTES) {
    await page.goto(base + path, { waitUntil: 'load' });
    ok(`no JavaScript: ${path} shows its H1 and "${key}"`, (await page.locator('h1').first().isVisible()) && (await page.locator('main').innerText()).includes(key));
  }
  await ctx.close();
}
{
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  const page = await ctx.newPage();
  const errs = [];
  page.on('console', (m) => { if (['error', 'warning'].includes(m.type()) && /hydrat|did not match|Minified React error|server rendered/i.test(m.text())) errs.push(`${page.url()}: ${m.text().slice(0, 140)}`); });
  page.on('pageerror', (e) => errs.push(`${page.url()}: ${String(e).slice(0, 140)}`));
  for (const [path] of ROUTES) { await page.goto(base + path, { waitUntil: 'networkidle' }); await page.waitForTimeout(300); }
  ok('JavaScript on: no hydration warning or error on any of these pages', errs.length === 0, errs.join('\n'));
  const before = await page.locator('main').innerText();
  await page.waitForTimeout(800);
  ok('JavaScript on: no doubled content after hydration (one H1, one footer)', (await page.locator('h1').count()) === 1 && (await page.locator('footer.n-footer').count()) === 1 && before.length > 300);
  await ctx.close();
}
await browser.close();
console.log(fails ? `${fails} checks failed` : 'all prerender checks passed');
process.exit(fails ? 1 : 0);
