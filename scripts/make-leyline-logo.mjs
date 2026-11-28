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
