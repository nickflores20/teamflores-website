import { SONAR_URLS, UTM, CTAS } from '../config/site';

// Builds the tool URL with UTM parameters. `page` is the slug of the page the button sits on,
// so clicks can be attributed per page. Existing query parameters (like originator) are kept.
export function ctaUrl(ctaKey, page = 'home') {
  const cta = CTAS[ctaKey];
  const base = SONAR_URLS[ctaKey];
  try {
    const url = new URL(base);
    url.searchParams.set('utm_source', UTM.source);
    url.searchParams.set('utm_medium', UTM.medium);
    url.searchParams.set('utm_campaign', UTM.campaign);
    url.searchParams.set('utm_content', cta.utmContent);
    url.searchParams.set('utm_term', page || 'home');
    return url.toString();
  } catch {
    return base;
  }
}
