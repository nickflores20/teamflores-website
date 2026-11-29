// LeyLine Lending logo: converts the supplied logo file to WebP and tells the site to show it.
// Usage: node scripts/make-leyline-logo.mjs <path to the logo file, PNG or JPG>
//   Writes public/brand_assets/leyline-logo-160.webp, -320.webp and -480.webp (never wider than the original) and
//   src/content/leyline-logo.json, which the commercial page reads. Until that file names a logo, the page shows no logo at all.
// The logo is used exactly as supplied: no redrawing, no recoloring, no cropping.
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const src = process.argv[2];
if (!src || !fs.existsSync(src)) {
  console.error('Give the path to the LeyLine logo file, for example: node scripts/make-leyline-logo.mjs brand_assets/leyline-logo.png');
  process.exit(1);
}
const meta = await sharp(src).metadata();
const widths = [160, 320, 480].filter((w) => w <= meta.width);
if (!widths.includes(meta.width) && meta.width < 480) widths.push(meta.width); // keep the full supplied size too
fs.mkdirSync('public/brand_assets', { recursive: true });
for (const w of widths) {
  await sharp(src).resize({ width: w }).webp({ quality: 90 }).toFile(path.join('public/brand_assets', `leyline-logo-${w}.webp`));
}
const height = Math.round((meta.height / meta.width) * 160);
fs.writeFileSync('src/content/leyline-logo.json', `${JSON.stringify({
  src: `/brand_assets/leyline-logo-${widths[0]}.webp`,
  srcSet: widths.map((w) => `/brand_assets/leyline-logo-${w}.webp ${w}w`).join(', '),
  width: 160, height, source: path.basename(src),
}, null, 2)}\n`);
console.log(`LeyLine logo: ${widths.join(', ')} px WebP from ${path.basename(src)} (${meta.width}x${meta.height}).`);

// The mark alone (the gold and white "LL", without the name, the tagline or the navy square), for the header and footer. Found from the
// supplied file itself: the rows and columns of bright pixels above the name. The navy background is keyed out to transparency (pixels
// close to the corner color fade out); the mark's own pixels are not changed.
{
  const { data, info } = await sharp(src).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const W = info.width; const H = info.height;
  const lum = (x, y) => { const i = (y * W + x) * 3; return data[i] + data[i + 1] + data[i + 2]; };
  const rowBright = (y) => { let c = 0; for (let x = 0; x < W; x++) if (lum(x, y) > 250) c++; return c; };
  let top = 0; while (top < H && rowBright(top) === 0) top++;
  let bottom = top; while (bottom < H && rowBright(bottom) > 0) bottom++; // the mark ends at the first empty row
  let left = W; let right = 0;
  for (let y = top; y < bottom; y++) for (let x = 0; x < W; x++) if (lum(x, y) > 120) { left = Math.min(left, x); right = Math.max(right, x); }
  const pad = 3;
  const box = { left: Math.max(0, left - pad), top: Math.max(0, top - pad), width: Math.min(W, right + pad + 1) - Math.max(0, left - pad), height: Math.min(H, bottom + pad) - Math.max(0, top - pad) };
  const bg = [data[0], data[1], data[2]];
  const crop = await sharp(src).removeAlpha().extract(box).raw().toBuffer({ resolveWithObject: true });
  const out = Buffer.alloc(crop.info.width * crop.info.height * 4);
  for (let i = 0, j = 0; i < crop.data.length; i += 3, j += 4) {
    const d = Math.abs(crop.data[i] - bg[0]) + Math.abs(crop.data[i + 1] - bg[1]) + Math.abs(crop.data[i + 2] - bg[2]);
    out[j] = crop.data[i]; out[j + 1] = crop.data[i + 1]; out[j + 2] = crop.data[i + 2];
    out[j + 3] = Math.max(0, Math.min(255, Math.round((d - 24) * 3))); // background to clear, soft edge
  }
  const mark = sharp(out, { raw: { width: crop.info.width, height: crop.info.height, channels: 4 } });
  await mark.clone().webp({ quality: 92, alphaQuality: 100 }).toFile('public/brand_assets/leyline-mark.webp');
  const m = JSON.parse(fs.readFileSync('src/content/leyline-logo.json', 'utf8'));
  m.mark = { src: '/brand_assets/leyline-mark.webp', width: crop.info.width, height: crop.info.height };
  fs.writeFileSync('src/content/leyline-logo.json', `${JSON.stringify(m, null, 2)}\n`);
  console.log(`LeyLine mark: ${crop.info.width} x ${crop.info.height} px, background keyed out.`);
}
