// Motion study: opens each site at 1440 wide with Playwright, captures a frame every 400 ms for 8 seconds at the top of the page and at 3 scroll
// positions, and saves each run as a contact sheet (20 frames, read left to right, top to bottom) in screenshots/motion-study/.
// A site that blocks automation (a block page, a challenge, an error status) is skipped and written down; this does not try to get around it.
// Usage: node scripts/motion-study.mjs [name ...]   (no names = all)
import { chromium } from 'playwright-core';
import sharp from 'sharp';
import fs from 'node:fs';

const SITES = {
  apple: 'https://www.apple.com/macbook-air/',
  stripe: 'https://stripe.com/',
  mercury: 'https://mercury.com/',
  wealthfront: 'https://www.wealthfront.com/',
  betterment: 'https://www.betterment.com/',
  ramp: 'https://ramp.com/',
  linear: 'https://linear.app/',
  vu: 'https://vu.com/',
  better: 'https://better.com/',
  sofi: 'https://www.sofi.com/',
  compass: 'https://www.compass.com/',
};
const want = process.argv.slice(2);
const out = 'screenshots/motion-study';
fs.mkdirSync(out, { recursive: true });
const FRAMES = 20;
const EVERY = 400;
const log = {};

const browser = await chromium.launch();
for (const [name, url] of Object.entries(SITES)) {
  if (want.length && !want.includes(name)) continue;
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  try {
    const resp = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 40000 });
    await page.waitForTimeout(2500);
    const status = resp ? resp.status() : 0;
    const text = (await page.evaluate(() => document.body ? document.body.innerText.slice(0, 600) : '')).toLowerCase();
    if (status >= 400 || /access denied|are you a robot|verify you are human|captcha|unusual traffic|request blocked|attention required/.test(text)) {
      log[name] = `BLOCKED (status ${status}); skipped, not worked around`;
      console.log(name, log[name]);
      await ctx.close();
      continue;
    }
    // dismiss nothing and click nothing: only look.
    const height = await page.evaluate(() => document.documentElement.scrollHeight);
    const spots = [['top', 0], ['q1', Math.round(height * 0.25)], ['q2', Math.round(height * 0.5)], ['q3', Math.round(height * 0.75)]];
    for (const [label, y] of spots) {
      if (y) { await page.evaluate((yy) => window.scrollTo(0, yy), y); await page.waitForTimeout(300); }
      const frames = [];
      for (let i = 0; i < FRAMES; i += 1) {
        frames.push(await page.screenshot({ type: 'jpeg', quality: 45 }));
        await page.waitForTimeout(EVERY - 120);
      }
      const thumbs = await Promise.all(frames.map((f) => sharp(f).resize(360, 225).toBuffer()));
      await sharp({ create: { width: 1800, height: 900, channels: 3, background: '#fff' } })
        .composite(thumbs.map((b, i) => ({ input: b, left: (i % 5) * 360, top: Math.floor(i / 5) * 225 })))
        .jpeg({ quality: 70 }).toFile(`${out}/${name}-${label}.jpg`);
    }
    log[name] = `ok, page height ${height}px`;
    console.log(name, log[name]);
  } catch (e) {
    log[name] = `ERROR ${String(e.message).slice(0, 80)}; skipped`;
    console.log(name, log[name]);
  }
  await ctx.close();
}
await browser.close();
fs.writeFileSync(`${out}/log.json`, JSON.stringify({ ...(fs.existsSync(`${out}/log.json`) ? JSON.parse(fs.readFileSync(`${out}/log.json`, 'utf8')) : {}), ...log }, null, 2));
