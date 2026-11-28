// External link check on the built site. Usage: node scripts/check-links.mjs
import fs from 'node:fs';
import path from 'node:path';

const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? (['assets', 'fonts', 'brand_assets'].includes(e.name) ? [] : walk(path.join(d, e.name))) : e.name.endsWith('.html') ? [path.join(d, e.name)] : []));
const urls = new Map();
for (const f of walk('dist')) {
  const h = fs.readFileSync(f, 'utf8');
  for (const m of h.matchAll(/href="(https?:\/\/[^"]+)"/g)) {
    const u = m[1].replace(/&amp;/g, '&');
    if (u.includes('PLACEHOLDER-DOMAIN.example') || /^https:\/\/(www\.)?teamfloreslending\.com/.test(u)) continue; // the site itself (canonical, og:url)
    if (!urls.has(u)) urls.set(u, path.relative('dist', f).split(path.sep).join('/'));
  }
}
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36';
let bad = 0;
for (const [u, from] of urls) {
  try {
    const r = await fetch(u, { headers: { 'User-Agent': UA }, redirect: 'follow', signal: AbortSignal.timeout(25000) });
    const blocked = r.status === 429 || r.status === 403;
    const ok = r.status < 400;
    if (!ok && !blocked) bad++;
    console.log(`${ok ? 'ok ' : blocked ? 'NOTE' : 'BAD'} ${r.status} ${u.slice(0, 110)}${r.url !== u ? '  -> ' + r.url.slice(0, 70) : ''}  (first seen on ${from})`);
  } catch (e) { bad++; console.log(`BAD ERR ${u.slice(0, 110)} ${e.message.slice(0, 40)}`); }
}
console.log(`\n${urls.size} external links, ${bad} problems`);
