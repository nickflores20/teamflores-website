// Stock image pipeline. Usage: node scripts/make-stock.mjs
//
// Originals live in assets/stock-inbox/ (not committed: they are large). assets/stock-inbox/sources.json says what each one is:
//   "<slot>": { "file": "pexels-...-ID.jpg", "alt": "...", "url": "...", "photographer": "...", "site": "Pexels", "license": "Pexels License",
//               "date": "2026-11-08", "kinds": ["tile", "wide"], "crop": { "bottom": 0.2 }, "saturation": 0.88, "position": "centre" }
//   kinds: which shapes to export. hero 5:4, wide 21:9, tile 4:3, portrait 4:5, bg 16:9, square 1:1.
//   people: true marks a stock photo with people in it (ASSETS.md says so; they are lifestyle only, never next to reviews, never clients).
//   crop: fractions to cut from each side BEFORE resizing (used to remove a stray sign: it is cut out, never blurred or painted over).
//   saturation: an extra multiplier on top of the shared grade (below 1 calms a vivid photo, above 1 warms a dull one).
//   brightness, sharpen: optional light lift for one photo (brightness 1.1 = 10 percent brighter; sharpen = sigma, about 0.6).
//
// Every photo gets ONE shared light grade (a touch less saturation, a very slight warm shift). Nothing is retouched. A photo narrower than the
// biggest width asked for is exported only up to its own size (never enlarged). Output: AVIF and WebP at several widths in public/stock/,
// src/content/stock.json (what the pages read), and the stock table in ASSETS.md (file, source URL, photographer, site, license, date).
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const KINDS = {
  // Widths include 2x sizes for the CSS sizes the pages use. A file is never exported wider than the original, and no page shows an image
  // wider than 60 percent of the original's width (scripts/check-image-sizes.mjs).
  hero: { ratio: 5 / 4, widths: [800, 1200, 1600, 2000] },
  wide: { ratio: 21 / 9, widths: [640, 1000, 1400, 2000] },
  tile: { ratio: 4 / 3, widths: [480, 800, 1200] },
  portrait: { ratio: 4 / 5, widths: [560, 900, 1200] },
  bg: { ratio: 16 / 9, widths: [800, 1400, 2000] },
  square: { ratio: 1, widths: [320, 480, 640, 960] },
};
const inbox = 'assets/stock-inbox';
const out = 'public/stock';
// One slot only: node scripts/make-stock.mjs <slot>  (keeps every other file and manifest entry). No argument rebuilds everything.
const only = process.argv[2];
if (!only) fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });
const sources = fs.existsSync(`${inbox}/sources.json`) ? JSON.parse(fs.readFileSync(`${inbox}/sources.json`, 'utf8')) : {};
const manifest = only && fs.existsSync('src/content/stock.json') ? JSON.parse(fs.readFileSync('src/content/stock.json', 'utf8')) : {};
const problems = [];

// The shared grade: slightly softer color, a touch warmer. The same numbers for every image.
// brightness and sharpen are optional per photo (a light lift for a hero that reads dull); nothing is painted, cloned or removed.
// lightness lifts the shadows (added to L*), warm pushes the color toward gold (1 = the shared grade). Both optional, per photo.
const grade = (img, extraSat = 1, bright = 1, sharpen = 0, lightness = 0, warm = 1) => {
  const w = warm;
  const g = img.modulate({ saturation: 0.92 * extraSat, brightness: bright, ...(lightness ? { lightness } : {}) })
    .recomb([[1.02 * (1 + (w - 1) * 0.8), 0, 0], [0, 1 + (w - 1) * 0.2, 0], [0, 0, 0.96 / w]]);
  return sharpen ? g.sharpen({ sigma: sharpen }) : g;
};

for (const [slot, src] of Object.entries(sources)) {
  if (src.unused || (only && only !== slot)) continue;
  const input = path.join(inbox, src.file || '');
  if (!src.file || !fs.existsSync(input)) { problems.push(`${slot}: file ${src.file} is missing from ${inbox}`); continue; }
  if (!src.alt || !src.url || !src.photographer || !src.license || !Array.isArray(src.kinds)) { problems.push(`${slot}: needs alt, url, photographer, license and kinds`); continue; }
  const meta = await sharp(input).rotate().metadata();
  const c = { top: 0, right: 0, bottom: 0, left: 0, ...(src.crop || {}) };
  const cropBox = {
    left: Math.round(meta.width * c.left), top: Math.round(meta.height * c.top),
    width: Math.round(meta.width * (1 - c.left - c.right)), height: Math.round(meta.height * (1 - c.top - c.bottom)),
  };
  const entry = { alt: src.alt, people: Boolean(src.people), kinds: {} };
  for (const kind of src.kinds) {
    const spec = KINDS[kind];
    if (!spec) { problems.push(`${slot}: unknown kind ${kind}`); continue; }
    // the biggest crop the photo can give at this shape, so nothing is ever enlarged
    const maxW = Math.min(cropBox.width, Math.floor(cropBox.height * spec.ratio));
    const widths = spec.widths.filter((w) => w <= maxW);
    if (!widths.length) widths.push(maxW);
    // A photo between two standard widths also gets its own full width, so a wide slot is not stuck at the next size down.
    else if (maxW > widths[widths.length - 1] && maxW < spec.widths[spec.widths.length - 1] && maxW - widths[widths.length - 1] > 200) widths.push(maxW);
    for (const w of widths) {
      const h = Math.round(w / spec.ratio);
      const base = grade(sharp(input).rotate().extract(cropBox).resize(w, h, { fit: 'cover', position: src.position || 'centre' }), src.saturation || 1, src.brightness || 1, src.sharpen || 0, src.lightness || 0, src.warm || 1);
      await base.clone().avif({ quality: 52 }).toFile(`${out}/${slot}-${kind}-${w}.avif`);
      await base.clone().webp({ quality: 76 }).toFile(`${out}/${slot}-${kind}-${w}.webp`);
    }
    const top = widths[widths.length - 1];
    entry.kinds[kind] = { w: top, h: Math.round(top / spec.ratio), widths };
  }
  entry.source = { url: src.url, photographer: src.photographer, site: src.site || '', license: src.license, date: src.date || new Date().toISOString().slice(0, 10), file: src.file };
  manifest[slot] = entry;
}

fs.writeFileSync('src/content/stock.json', JSON.stringify(manifest, null, 2) + '\n');

// ASSETS.md: replace everything between the two markers
const rows = Object.entries(manifest).map(([slot, m]) => `| public/stock/${slot}-*.avif and .webp (${Object.keys(m.kinds).join(', ')}) | ${m.people ? 'STOCK PEOPLE: ' : ''}${m.alt} | ${m.source.url} | ${m.source.photographer} | ${m.source.site} | ${m.source.license} | ${m.source.date} |`);
const section = `<!-- stock:start -->\n## Stock images\n\nFree-license photos, color-graded together (one light grade, no retouching) by \`scripts/make-stock.mjs\`. No readable signs, logos or house numbers. No footer credit is required. Rows marked STOCK PEOPLE show people: the Pexels license gives no model releases, so those photos are lifestyle use only (hero, path tiles, split sections, loan page headers, Get started done screen), never next to reviews or quotes, never in Meet Nick, never captioned as clients, never given a name or a story.\n\n| File | What it shows | Source URL | Photographer | Site | License | Date |\n| --- | --- | --- | --- | --- | --- | --- |\n${rows.length ? rows.join('\n') : '| none yet | | | | | | |'}\n<!-- stock:end -->`;
let assets = fs.readFileSync('ASSETS.md', 'utf8');
assets = /<!-- stock:start -->[\s\S]*<!-- stock:end -->/.test(assets) ? assets.replace(/<!-- stock:start -->[\s\S]*<!-- stock:end -->/, section) : `${assets.trimEnd()}\n\n${section}\n`;
fs.writeFileSync('ASSETS.md', assets);

console.log(`${Object.keys(manifest).length} photos done.`);
if (problems.length) { console.error('Problems:\n - ' + problems.join('\n - ')); process.exit(1); }
