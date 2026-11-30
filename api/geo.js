// GET /api/geo: the visitor's approximate state and city, from the host's geolocation headers, and nothing else: { state, city }.
// Vercel sends x-vercel-ip-country, x-vercel-ip-country-region and x-vercel-ip-city (URL-encoded) on every request. Nothing is stored,
// logged or forwarded: the values are read from the request, sent back in the response, and forgotten. No browser location prompt is used.
// Outside the US, or on any other host (or locally), the headers are absent and the answer is {}, so the page stays the default.

const clean = (v) => String(v || '').trim();

export default function handler(req, res) {
  const region = clean(req.headers['x-vercel-ip-country-region']).toUpperCase();
  const country = clean(req.headers['x-vercel-ip-country']).toUpperCase();
  let city = clean(req.headers['x-vercel-ip-city']);
  try { city = decodeURIComponent(city); } catch { city = ''; }
  if (!/^[\p{L} .'-]{1,60}$/u.test(city)) city = '';
  res.setHeader('Cache-Control', 'private, no-store');
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  const usable = /^[A-Z]{2}$/.test(region) && country === 'US';
  res.status(200).send(JSON.stringify(usable ? { state: region, city } : {}));
}
