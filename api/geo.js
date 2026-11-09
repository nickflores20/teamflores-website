// GET /api/geo: returns the visitor's approximate region (a two-letter state code) from the host's geolocation header, and nothing else.
// Vercel sends x-vercel-ip-country and x-vercel-ip-country-region on every request. Nothing is stored, logged or forwarded: the value
// is read from the request, sent back in the response, and forgotten. The page uses it only to suggest a state in a dropdown.
// On any other host (or locally) the header is absent and the answer is an empty object, so the page quietly does nothing.

export default function handler(req, res) {
  const region = String(req.headers['x-vercel-ip-country-region'] || '').trim().toUpperCase();
  const country = String(req.headers['x-vercel-ip-country'] || '').trim().toUpperCase();
  res.setHeader('Cache-Control', 'private, no-store');
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  const usable = /^[A-Z]{2}$/.test(region) && (!country || country === 'US');
  res.status(200).send(JSON.stringify(usable ? { region } : {}));
}
