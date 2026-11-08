// Step 1 research helper. Usage:
//   node scripts/research-shots.mjs galleries         -> screenshots each gallery top, prints outbound links
//   node scripts/research-shots.mjs sites <url>...    -> screenshots the top of each site at 1280 wide
import puppeteer from 'puppeteer';
import fs from 'node:fs';

const out = 'screenshots/research';
fs.mkdirSync(out, { recursive: true });
const GALLERIES = [
  ['webstacks', 'https://webstacks.com/blog/fintech-websites'],
  ['designrush', 'https://www.designrush.com/best-designs/websites/banking-finance?type=list'],
  ['awwwards-finance', 'https://www.awwwards.com/websites/finance/'],
  ['awwwards-real-estate', 'https://www.awwwards.com/websites/real-estate/'],
  ['awwwards-portfolio', 'https://www.awwwards.com/websites/portfolio/'],
  ['godly', 'https://godly.website'],
  ['landbook', 'https://land-book.com'],
];
const slug = (u) => u.replace(/^https?:\/\/(www\.)?/, '').replace(/[^a-z0-9]+/gi, '-').replace(/-+$/, '').slice(0, 50);
const b = await puppeteer.launch({ args: ['--no-sandbox'] });
const mode = process.argv[2];

async function shot(name, url, full = false) {
  const p = await b.newPage();
  await p.setViewport({ width: 1280, height: 800 });
  try {
    await p.goto(url, { waitUntil: 'domcontentloaded', timeout: 30000 });
    await new Promise((r) => setTimeout(r, 3500));
    await p.screenshot({ path: `${out}/${name}.png`, fullPage: full });
    const links = await p.evaluate(() => [...document.querySelectorAll('a[href^="http"]')].map((a) => ({ h: a.href, t: (a.textContent || '').trim().slice(0, 40) })));
    await p.close();
    return links;
  } catch (e) { console.log('FAIL', url, String(e.message).slice(0, 80)); await p.close(); return []; }
}

if (mode === 'galleries') {
  for (const [n, u] of GALLERIES) {
    const host = new URL(u).hostname.replace('www.', '');
    const links = await shot(`gallery-${n}`, u);
    const ext = [...new Set(links.filter((l) => !l.h.includes(host) && !/(twitter|facebook|linkedin|instagram|youtube|google|apple\.com|cloudflare|gstatic|webflow\.com|framer\.com|pinterest|tiktok|medium\.com)/.test(l.h)).map((l) => l.h.split('?')[0]))];
    console.log(`## ${n} (${ext.length})`); ext.slice(0, 60).forEach((l) => console.log(l));
  }
} else {
  for (const u of process.argv.slice(3)) { await shot(slug(u), u); console.log('ok', slug(u)); }
}
await b.close();
