// Reads the LIVE Zillow rating and review count for Nick's profile and writes src/content/zillow-live.json.
// The site never types these numbers: reviews.js reads them from that file. Run before a build you plan to show or launch:
//   npm run reviews:live
// It only reads the headline numbers. Review TEXT is copied separately (scripts/build-reviews.mjs) and is never edited.
// If Zillow does not load or the numbers cannot be found, the file is left alone and this exits with an error. It does not try to get around a block.
import { chromium } from 'playwright-core';
import fs from 'node:fs';

const URL_ = 'https://www.zillow.com/lender-profile/floresnick/';
const browser = await chromium.launch();
const page = await (await browser.newContext({ viewport: { width: 1280, height: 900 } })).newPage();
let ok = false;
try {
  const resp = await page.goto(URL_, { waitUntil: 'domcontentloaded', timeout: 45000 });
  await page.waitForTimeout(3500);
  const text = await page.evaluate(() => document.body.innerText);
  const m = text.match(/(\d\.\d+)\s*Stars?\s*[^\d\n]{0,4}\s*(\d+)\s*Reviews/i);
  if (resp && resp.status() === 200 && m) {
    const live = { rating: m[1], count: Number(m[2]), readOn: new Date().toISOString().slice(0, 10), source: URL_ };
    fs.writeFileSync('src/content/zillow-live.json', JSON.stringify(live, null, 2) + '\n');
    console.log('Zillow live:', live);
    ok = true;
  } else console.error('Could not find the rating and count on the page (status', resp && resp.status(), '). File not changed.');
} catch (e) { console.error('Could not read Zillow:', String(e.message).slice(0, 120), '. File not changed.'); }
await browser.close();
process.exit(ok ? 0 : 1);
