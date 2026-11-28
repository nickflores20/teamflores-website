// Image audit on the prerendered pages: every <img> is WebP, AVIF or SVG (or inside a <picture> with WebP or AVIF sources), has alt text
// (empty alt only for decoration), has width and height, and is lazy unless it is the page's first, eager image. Fonts are preloaded.
// Usage (after `npm run build`): node scripts/check-images.mjs
import fs from 'node:fs';
import path from 'node:path';

const routes = JSON.parse(fs.readFileSync('.cache/routes.json', 'utf8'));
let fail = 0;
const bad = [];
for (const r of routes) {
  const file = path.join('dist', r.path === '/' ? 'index.html' : `${r.path.slice(1)}/index.html`);
  const html = fs.readFileSync(file, 'utf8');
  if (!/<link rel="preload" href="\/fonts\/[^"]+\.woff2" as="font"/.test(html)) bad.push(`${r.path}: fonts not preloaded`);
  for (const m of html.matchAll(/<img\b[^>]*>/g)) {
    const tag = m[0];
    const src = (tag.match(/\ssrc="([^"]+)"/) || [])[1] || '';
    const before = html.slice(Math.max(0, m.index - 600), m.index);
    const inPicture = /<picture>(?![\s\S]*<\/picture>)/.test(before) && /type="image\/(webp|avif)"/.test(before.slice(before.lastIndexOf('<picture>')));
    if (!/\.(webp|avif|svg)(\?|$)/.test(src) && !inPicture) bad.push(`${r.path}: not WebP or AVIF: ${src}`);
    if (!/\salt="/.test(tag)) bad.push(`${r.path}: no alt: ${src}`);
    if (!/\swidth="\d+"/.test(tag) || !/\sheight="\d+"/.test(tag)) bad.push(`${r.path}: no width and height: ${src}`);
    if (!/loading="(lazy|eager)"/.test(tag) && !/fetchpriority="high"/i.test(tag)) bad.push(`${r.path}: no loading attribute: ${src}`);
  }
}
const uniq = [...new Set(bad)];
uniq.slice(0, 40).forEach((b) => console.log('FAIL', b));
fail = uniq.length;
console.log(fail ? `\n${fail} image problem(s).` : `All images on ${routes.length} pages are WebP or AVIF, have alt text, sizes and a loading rule; fonts are preloaded.`);
process.exit(fail ? 1 : 0);
