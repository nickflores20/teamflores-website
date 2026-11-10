// Reads the star rating each review has ON ITS SOURCE and writes src/content/review-ratings.json. Never invents one.
//   npm run reviews:ratings
// Bankrate shows each review's own score ("10 / 10"). The Zillow reviews panel has to load for its per-review stars to be read; if it shows
// "Connection error" (it did on 2026-11-08 and 2026-11-09 in an automated browser) nothing is written for Zillow, and those reviews show no stars
// on the site until the ratings are read (or Nick copies them from his own profile into review-ratings.json). This script does not try to get
// around a block.
import { chromium } from 'playwright-core';
import fs from 'node:fs';

// reviews.js imports a JSON file (which plain Node will not load without an attribute), so the REVIEWS array is read out of its text.
const src = fs.readFileSync('src/content/reviews.js', 'utf8');
const START = 'export const REVIEWS = ';
const body = src.slice(src.indexOf(START) + START.length, src.indexOf('// Newest first'));
const REVIEWS = JSON.parse(body.split(String.fromCharCode(10)).filter((l) => !l.trim().startsWith('//')).join(String.fromCharCode(10)).trim().replace(/;$/, ''));
const FILE = 'src/content/review-ratings.json';
const prev = fs.existsSync(FILE) ? JSON.parse(fs.readFileSync(FILE, 'utf8')) : { ratings: {} };
const ratings = { ...prev.ratings };
const today = new Date().toISOString().slice(0, 10);
const notes = [];
const norm = (s) => s.replace(/\s+/g, ' ').trim();

const browser = await chromium.launch();
const page = await (await browser.newContext({ viewport: { width: 1280, height: 900 } })).newPage();

// ---------- Bankrate ----------
try {
  const resp = await page.goto('https://www.bankrate.com/mortgages/reviews/sunnyhillfinancial/', { waitUntil: 'domcontentloaded', timeout: 45000 });
  await page.waitForTimeout(3500);
  const text = await page.evaluate(() => document.body.innerText);
  if (resp && resp.status() === 200) {
    for (const r of REVIEWS.filter((x) => x.source === 'Bankrate')) {
      const at = text.indexOf(norm(r.text).slice(0, 60));
      const flat = text.replace(/\s+/g, ' ');
      const i = flat.indexOf(norm(r.text).slice(0, 60));
      if (at < 0 && i < 0) { notes.push(`Bankrate: review text for ${r.id} not found on the page`); continue; }
      // the score sits just before the review text: "Excellent Oct 19, 2026 10 / 10 <text>"
      const before = flat.slice(Math.max(0, i - 120), i);
      const m = before.match(/(\d{1,2})\s*\/\s*(\d{1,2})\s*$/);
      if (m) { ratings[r.id] = { value: Number(m[1]), scale: Number(m[2]), source: 'Bankrate', readOn: today }; console.log('Bankrate', r.id, `${m[1]} / ${m[2]}`); } else notes.push(`Bankrate: no score found next to ${r.id}`);
    }
  } else notes.push(`Bankrate: status ${resp && resp.status()}`);
} catch (e) { notes.push(`Bankrate: ${String(e.message).slice(0, 80)}`); }

// ---------- Zillow ----------
try {
  await page.goto('https://www.zillow.com/lender-profile/floresnick/', { waitUntil: 'domcontentloaded', timeout: 45000 });
  await page.waitForTimeout(4000);
  const blocked = await page.getByText('Connection error').count();
  const dates = await page.evaluate(() => (document.body.innerText.match(/\d{1,2}\/\d{1,2}\/\d{4}/g) || []).length);
  if (blocked || !dates) notes.push('Zillow: the reviews panel did not load ("Connection error"), so no per-review stars were read. Nothing was written for Zillow.');
  else {
    // Each review block starts at its date; its stars are an element labelled "N out of 5 stars" inside it.
    const found = await page.evaluate(() => {
      const out = [];
      const rx = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/;
      document.querySelectorAll('span, div, p, time').forEach((el) => {
        if (el.children.length === 0 && rx.test(el.textContent.trim())) {
          let box = el;
          for (let k = 0; k < 6 && box.parentElement; k += 1) { box = box.parentElement; if (box.querySelector('[aria-label$="out of 5 stars"]')) break; }
          const star = box.querySelector('[aria-label$="out of 5 stars"]');
          out.push({ date: el.textContent.trim(), stars: star ? star.getAttribute('aria-label') : null, text: box.innerText.slice(0, 400) });
        }
      });
      return out;
    });
    for (const r of REVIEWS.filter((x) => x.source === 'Zillow')) {
      const [y, m, d] = r.date.split('-');
      const hit = found.find((f) => { const [mm, dd, yy] = f.date.split('/'); return Number(mm) === Number(m) && Number(dd) === Number(d) && yy === y && norm(f.text).includes(r.name.split(' ')[0]); });
      const v = hit && hit.stars && hit.stars.match(/^(\d(?:\.\d)?) out of 5 stars$/);
      if (v) { ratings[r.id] = { value: Number(v[1]), scale: 5, source: 'Zillow', readOn: today }; console.log('Zillow', r.id, v[1]); } else notes.push(`Zillow: no stars found for ${r.id}`);
    }
  }
} catch (e) { notes.push(`Zillow: ${String(e.message).slice(0, 80)}`); }

await browser.close();
fs.writeFileSync(FILE, JSON.stringify({ ...prev, readOn: today, ratings, notes }, null, 2) + '\n');
console.log('\n' + (notes.length ? notes.join('\n') : 'All ratings read.'));
