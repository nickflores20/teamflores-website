import {
  ALLOW_INDEXING, SITE_URL, BRAND_NAME, OFFICER, COMPANY, SERVICE_CITIES,
} from '../config/site';

const OG_IMAGE = `${SITE_URL}/assets/og-image.jpg`;

export const canonicalFor = (path) => `${SITE_URL}${path === '/' ? '/' : path}`;

export const robotsContent = (route) =>
  ALLOW_INDEXING && !route.noindexAlways ? 'index, follow' : 'noindex, nofollow';

const areaServed = () =>
  SERVICE_CITIES.map((c) => ({
    '@type': 'City',
    name: `${c.name}, NV`,
    containedInPlace: { '@type': 'State', name: 'Nevada' },
  }));

// Person + FinancialService. No street address, email, or company NMLS until confirmed.
export function buildSchema(route) {
  const orgId = `${SITE_URL}/#financialservice`;
  const personId = `${SITE_URL}/#person`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'FinancialService',
        '@id': orgId,
        name: BRAND_NAME,
        url: `${SITE_URL}/`,
        telephone: OFFICER.phoneE164,
        description:
          'Mortgage loan officer services for home buyers and homeowners in Las Vegas and Henderson, Nevada.',
        areaServed: areaServed(),
        employee: { '@id': personId },
      },
      {
        '@type': 'Person',
        '@id': personId,
        name: OFFICER.name,
        jobTitle: OFFICER.title,
        telephone: OFFICER.phoneE164,
        url: `${SITE_URL}/about`,
        image: `${SITE_URL}${OFFICER.photo}`,
        identifier: { '@type': 'PropertyValue', propertyID: 'NMLS', value: OFFICER.nmls },
        worksFor: { '@type': 'Organization', name: COMPANY.name },
        affiliation: { '@id': orgId },
        areaServed: areaServed(),
      },
      {
        '@type': 'WebPage',
        '@id': `${canonicalFor(route.path)}#webpage`,
        url: canonicalFor(route.path),
        name: route.title,
        description: route.description,
        isPartOf: { '@type': 'WebSite', name: BRAND_NAME, url: `${SITE_URL}/` },
        about: { '@id': orgId },
      },
    ],
  };
}

const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const FONT_PRELOADS = {
  noir: ['/fonts/instrument-serif-normal-400.woff2', '/fonts/instrument-sans-normal-400.woff2'],
  live: ['/fonts/eb-garamond-normal-400.woff2', '/fonts/nunito-normal-400.woff2'],
};

function preloadTags(route) {
  const noir = route.kind && route.kind.startsWith('noir');
  const tags = (noir ? FONT_PRELOADS.noir : FONT_PRELOADS.live).map(
    (h) => `<link rel="preload" href="${h}" as="font" type="font/woff2" crossorigin />`
  );
  if (noir) {
    tags.push('<link rel="preload" href="/assets/noir/hero-dusk-home-m.webp" as="image" type="image/webp" media="(max-width: 767px)" fetchpriority="high" />');
    tags.push('<link rel="preload" href="/assets/noir/hero-dusk-home.webp" as="image" type="image/webp" media="(min-width: 768px)" fetchpriority="high" />');
  }
  return tags;
}

export function buildHeadTags(route) {
  const canonical = canonicalFor(route.path);
  const ld = JSON.stringify(buildSchema(route)).replace(/</g, '\u003c');
  return [
    ...preloadTags(route),
    `<title>${esc(route.title)}</title>`,
    `<meta name="description" content="${esc(route.description)}" />`,
    `<meta name="robots" content="${robotsContent(route)}" />`,
    `<link rel="canonical" href="${esc(canonical)}" />`,
    `<meta property="og:site_name" content="${esc(BRAND_NAME)}" />`,
    `<meta property="og:locale" content="en_US" />`,
    `<meta property="og:title" content="${esc(route.title)}" />`,
    `<meta property="og:description" content="${esc(route.description)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:url" content="${esc(canonical)}" />`,
    `<meta property="og:image" content="${esc(OG_IMAGE)}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="Nick Flores Sr., Division Director at SunnyHill Financial: your home loan, explained clearly" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(route.title)}" />`,
    `<meta name="twitter:description" content="${esc(route.description)}" />`,
    `<meta name="twitter:image" content="${esc(OG_IMAGE)}" />`,
    `<meta name="author" content="${esc(OFFICER.name)}" />`,
    `<script type="application/ld+json" id="ld-json">${ld}</script>`,
  ].join('\n    ');
}
