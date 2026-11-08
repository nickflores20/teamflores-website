// Responsive headshot files. The source is 336 x 424, so nothing is enlarged. Only resizing and re-encoding:
// no retouching, no crop of the face, background left as shot. The original JPG stays in brand_assets/.
import sharp from 'sharp';

const src = 'brand_assets/nick.jpg';
for (const w of [224, 336]) {
  const img = sharp(src).resize({ width: w, withoutEnlargement: true });
  await img.clone().avif({ quality: 60 }).toFile(`public/brand_assets/nick-${w}.avif`);
  await img.clone().webp({ quality: 80 }).toFile(`public/brand_assets/nick-${w}.webp`);
}
console.log('headshot files written');
