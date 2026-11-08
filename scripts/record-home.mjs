// Records a short video of the home page being scrolled, with Playwright. Usage: node scripts/record-home.mjs [baseUrl]
// Saves screenshots/design-v3/home-scroll.webm. Reduced motion is NOT set, so the hero and the scroll-drawn house play.
import { chromium } from 'playwright-core';
import fs from 'node:fs';
import path from 'node:path';

const base = process.argv[2] || 'http://localhost:3200';
const dir = 'screenshots/design-v3';
fs.mkdirSync(dir, { recursive: true });
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 }, reducedMotion: 'no-preference', recordVideo: { dir, size: { width: 1280, height: 800 } } });
const page = await ctx.newPage();
await page.goto(`${base}/`, { waitUntil: 'networkidle' });
await page.waitForTimeout(1800); // hero reveal
const total = await page.evaluate(() => document.documentElement.scrollHeight - innerHeight);
for (let y = 0; y <= total; y += 40) { await page.mouse.wheel(0, 40); await page.waitForTimeout(16); }
await page.waitForTimeout(800);
const video = page.video();
await ctx.close();
await browser.close();
const out = path.join(dir, 'home-scroll.webm');
fs.renameSync(await video.path(), out);
console.log('saved', out, Math.round(fs.statSync(out).size / 1024), 'KB');
