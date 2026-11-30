// City page screenshots: each state page's "Cities we serve" grid, and full pages for the given city pages, at 1440 and 390.
// Usage: node scripts/shots-cities.mjs <baseUrl> <outDir> <state slugs, comma> <city paths, comma>
import { chromium } from 'playwright-core';
import fs from 'node:fs';

const [base, out, statesArg, citiesArg] = process.argv.slice(2);
fs.mkdirSync(out, { recursive: true });
const b = await chromium.launch();
const open = async (w, path) => {
  const mobile = w < 900;
  const ctx = await b.newContext({ viewport: { width: w, height: mobile ? 844 : 900 }, deviceScaleFactor: mobile ? 3 : 1, isMobile: mobile, hasTouch: mobile });
  const p = await ctx.newPage();
  await p.goto(base + path, { waitUntil: 'networkidle' });
  // scroll through once so lazy images load, then back to the top
  await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 500) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); } window.scrollTo(0, 0); });
  await p.waitForTimeout(600);
  return { ctx, p };
};
for (const w of [1440, 390]) {
  for (const s of statesArg.split(',')) {
    const { ctx, p } = await open(w, `/states/${s}`);
    const grid = p.locator('.r-citycards');
    await grid.scrollIntoViewIfNeeded();
    await p.waitForTimeout(400);
    const box = await grid.boundingBox();
    // the heading above the grid is part of the shot
    await p.screenshot({ path: `${out}/${s}-cities-${w}.png`, clip: { x: 0, y: Math.max(0, box.y - 90 + (await p.evaluate(() => window.scrollY))), width: w, height: box.height + 110 }, fullPage: true });
    await ctx.close();
    console.log(`${s}-cities-${w}`);
  }
  for (const c of citiesArg.split(',')) {
    const { ctx, p } = await open(w, c);
    const name = c.split('/').slice(2).join('-');
    await p.screenshot({ path: `${out}/${name}-${w}.png`, fullPage: true });
    await p.screenshot({ path: `${out}/${name}-hero-${w}.png` });
    await ctx.close();
    console.log(`${name}-${w}`);
  }
}
await b.close();
