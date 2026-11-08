import {
  ALLOW_INDEXING, SITE_URL, BRAND_NAME, OFFICER, COMPANY, SERVICE_CITIES,
} from '../config/site';
import { ARTICLES } from '../content/articles';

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


// BreadcrumbList (Home, then this page) and, on loan and local pages, an Article. No ratings, reviews, address or hours.
function extraNodes(route, orgId, personId) {
  const nodes = [];
  const art = route.kind === 'article' ? ARTICLES[route.slug] : null;
  if (route.path !== '/') {
    const last = (art && art.crumbs && art.crumbs[art.crumbs.length - 1].label) || route.title.split(' | ')[0];
    nodes.push({
      '@type': 'BreadcrumbList',
      '@id': `${canonicalFor(route.path)}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: last, item: canonicalFor(route.path) },
      ],
    });
  }
  if (art && !route.noindexAlways) {
    nodes.push({
      '@type': 'Article',
      '@id': `${canonicalFor(route.path)}#article`,
      headline: art.h1,
      description: route.description,
      mainEntityOfPage: { '@id': `${canonicalFor(route.path)}#webpage` },
      author: { '@id': personId },
      publisher: { '@id': orgId },
      image: OG_IMAGE,
    });
  }
  return nodes;
}

// Person + FinancialService. No street address, email, or company NMLS until confirmed.
export function buildSchema(route) {
  const orgId = `${SITE_URL}/#financialservice`;
  const personId = `${SITE_URL}/#person`;
  const siteId = `${SITE_URL}/#website`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'FinancialService',
        '@id': orgId,
        name: BRAND_NAME,
        url: `${SITE_URL}/`,
        telephone: OFFICER.phoneE164,
        email: OFFICER.email,
        identifier: { '@type': 'PropertyValue', propertyID: 'NMLS', value: COMPANY.nmls },
        legalName: COMPANY.legalName,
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
        email: OFFICER.email,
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
        isPartOf: { '@id': siteId },
        about: { '@id': orgId },
      },
      { '@type': 'WebSite', '@id': siteId, name: BRAND_NAME, url: `${SITE_URL}/`, publisher: { '@id': orgId } },
      ...extraNodes(route, orgId, personId),
    ],
  };
}

const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const FONT_PRELOADS = ['/fonts/schibsted-grotesk-normal-600-800.woff2', '/fonts/public-sans-normal-400-600.woff2'];

function preloadTags() {
  return FONT_PRELOADS.map((h) => '<link rel="preload" href="' + h + '" as="font" type="font/woff2" crossorigin />');
}

export function buildHeadTags(route) {
  const canonical = canonicalFor(route.path);
  const ld = JSON.stringify(buildSchema(route)).replace(/</g, '\u003c');
  return [
    ...preloadTags(),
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
