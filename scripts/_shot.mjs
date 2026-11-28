import { chromium } from 'playwright-core';
const [base, out, ...jobs] = process.argv.slice(2);
const b = await chromium.launch();
for (const job of jobs) {
  const [route, w, name, sel] = job.split(',');
  const p = await b.newPage({ viewport: { width: Number(w), height: 900 }, reducedMotion: 'no-preference' });
  const errs = [];
  p.on('pageerror', (e) => errs.push(String(e)));
  p.on('console', (m) => { if (m.type() === 'error' && !/api\/geo/.test(m.text())) errs.push(m.text()); });
  await p.goto(base + route, { waitUntil: 'networkidle' });
  await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 300) { window.scrollTo(0, y); await new Promise((x) => setTimeout(x, 80)); } window.scrollTo(0, 0); });
  await p.waitForTimeout(1500);
  if (sel === 'top') await p.screenshot({ path: `${out}/${name}.png`, clip: { x: 0, y: 0, width: Number(w), height: 900 } });
  else if (sel === 'full') await p.screenshot({ path: `${out}/${name}.png`, fullPage: true });
  else { const el = p.locator(sel).first(); await el.scrollIntoViewIfNeeded(); await p.waitForTimeout(500); await el.screenshot({ path: `${out}/${name}.png` }); }
  console.log(name, errs.length ? errs.join(' | ') : 'ok');
  await p.close();
}
await b.close();
