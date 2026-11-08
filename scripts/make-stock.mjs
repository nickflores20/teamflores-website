// Stock image pipeline. Usage: node scripts/make-stock.mjs
//
// A person downloads free-license photos (Unsplash, Pexels) in a normal browser and drops them in assets/stock-inbox/ named by slot:
//   front-door, suburban-house, desert-house, kitchen, keys, boxes, street, hills   (.jpg, .jpeg, .png or .webp)
// plus assets/stock-inbox/sources.json with one entry per slot:
//   { "front-door": { "alt": "A front door with a warm light beside it", "url": "https://...", "photographer": "Name", "site": "Unsplash", "license": "Unsplash License", "date": "2026-11-08" } }
// Rules (STOCK-IMAGES.md): no recognizable faces, no casino or Strip or tourist images, no flags or military images, no fake signs.
//
// For each photo this script applies ONE light color grade shared by all (a touch less saturation and a very slight warm shift: no
// retouching, no effects), crops a 4:1 banner (480, 800, 1200 wide) and a 4:3 tile (360, 640 wide), writes AVIF and WebP into
// public/stock/, writes src/content/stock.json (what the pages read) and rewrites the stock section of ASSETS.md.
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const SLOTS = ['front-door', 'suburban-house', 'desert-house', 'kitchen', 'keys', 'boxes', 'street', 'hills'];
const inbox = 'assets/stock-inbox';
const out = 'public/stock';
fs.mkdirSync(out, { recursive: true });
const sources = fs.existsSync(`${inbox}/sources.json`) ? JSON.parse(fs.readFileSync(`${inbox}/sources.json`, 'utf8')) : {};
const files = fs.existsSync(inbox) ? fs.readdirSync(inbox) : [];
const manifest = {};
const problems = [];

// The shared grade: slightly softer color, a touch warmer. The same numbers for every image.
const grade = (img) => img.modulate({ saturation: 0.92 }).recomb([[1.02, 0, 0], [0, 1, 0], [0, 0, 0.96]]);

for (const slot of SLOTS) {
  const file = files.find((f) => f.replace(/\.[^.]+$/, '') === slot && /\.(jpe?g|png|webp)$/i.test(f));
  if (!file) continue;
  const src = sources[slot];
  if (!src || !src.alt || !src.url || !src.photographer || !src.license) { problems.push(`${slot}: sources.json needs alt, url, photographer and license`); continue; }
  const input = path.join(inbox, file);
  const meta = await sharp(input).metadata();
  if (meta.width < 1200) { problems.push(`${slot}: the photo is ${meta.width}px wide, 1200 or more is needed (it would be enlarged)`); continue; }
  const entry = { alt: src.alt, banner: { w: 1200, h: 300, widths: [480, 800, 1200] }, tile: { w: 640, h: 480, widths: [360, 640] } };
  for (const [kind, ratio, widths] of [['banner', 4, [480, 800, 1200]], ['tile', 4 / 3, [360, 640]]]) {
    for (const w of widths) {
      const h = Math.round(w / ratio);
      const base = grade(sharp(input).rotate().resize(w, h, { fit: 'cover', position: 'centre' }));
      await base.clone().avif({ quality: 55 }).toFile(`${out}/${slot}-${kind}-${w}.avif`);
      await base.clone().webp({ quality: 78 }).toFile(`${out}/${slot}-${kind}-${w}.webp`);
    }
  }
  manifest[slot] = entry;
  manifest[slot].source = { url: src.url, photographer: src.photographer, site: src.site || '', license: src.license, date: src.date || new Date().toISOString().slice(0, 10) };
}

fs.writeFileSync('src/content/stock.json', JSON.stringify(manifest, null, 2) + '\n');

// ASSETS.md: replace everything between the two markers
const rows = Object.entries(manifest).map(([slot, m]) => `| public/stock/${slot}-banner-*.avif, .webp and ${slot}-tile-*.avif, .webp | ${m.alt} | ${m.source.url} | ${m.source.photographer} | ${m.source.license} | ${m.source.date} |`);
const section = `<!-- stock:start -->\n## Stock images\n\nFree-license photos, color-graded together (one light grade, no retouching) by \`scripts/make-stock.mjs\`. None shows a recognizable face.\n\n| File | What it shows | Source URL | Photographer | License | Date |\n| --- | --- | --- | --- | --- | --- |\n${rows.length ? rows.join('\n') : '| none yet | | | | | |'}\n<!-- stock:end -->`;
let assets = fs.readFileSync('ASSETS.md', 'utf8');
assets = /<!-- stock:start -->[\s\S]*<!-- stock:end -->/.test(assets) ? assets.replace(/<!-- stock:start -->[\s\S]*<!-- stock:end -->/, section) : `${assets.trimEnd()}\n\n${section}\n`;
fs.writeFileSync('ASSETS.md', assets);

console.log(`${Object.keys(manifest).length} of ${SLOTS.length} slots done.`);
if (problems.length) { console.error('Problems:\n - ' + problems.join('\n - ')); process.exit(1); }
