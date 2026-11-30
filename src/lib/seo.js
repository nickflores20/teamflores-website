import { VIDEOS, watchUrl } from '../content/videos';
import {
  SITE_URL, BRAND_NAME, OFFICER, COMPANY, ZILLOW_PROFILE, LINKEDIN_URL, NMLS_PERSON_URL, NMLS_COMPANY_URL,
} from '../config/site';
import { ARTICLES } from '../content/articles';
import { OFFICE } from '../config/office';
import { nickWorkStateCodes, stateName } from '../content/states';
import { FAQS, stateFaqs, faqPlain } from '../content/faqs';
import LEYLINE_LOGO from '../content/leyline-logo.json';
import { CITY_PAGES } from '../content/city-pages';
import { STATE_INFO } from '../content/state-info';

// Which questions a page's FAQPage schema uses: exactly the list the page shows.
const faqsFor = (route) => {
  if (route.kind === 'calc') return (CALCS[route.calc] && CALCS[route.calc].faqs) || [];
  if (route.kind === 'city') return CITY_PAGES[route.key].faqs;
  return route.kind === 'state' ? stateFaqs(route.code) : (['article', 'commercial'].includes(route.kind) && FAQS[route.slug]) || [];
};

const OG_IMAGE = `${SITE_URL}/assets/og-image.jpg`;

import { canonicalFor, robotsContent } from './seo-lite';

export { canonicalFor, robotsContent };

// Where Nick works comes from the states data (never typed here).
const areaServed = () =>
  nickWorkStateCodes().map((c) => ({ '@type': 'State', name: stateName(c) }));

// BreadcrumbList (Home, then this page) and, on loan and local pages, an Article. No ratings, reviews, address or hours.
function extraNodes(route, orgId, personId) {
  const nodes = [];
  const art = route.kind === 'article' ? ARTICLES[route.slug] : null;
  if (route.path !== '/') {
    // The same trail the page shows: article crumbs, Home / Where we lend / {State} on state pages, or Home / this page.
    // A middle crumb with no page of its own (such as "Buy") is left out of the schema.
    const crumbs = ((art && art.crumbs)
      || (route.kind === 'state' && [{ label: 'Home', to: '/' }, { label: 'Where we lend', to: '/where-we-lend' }, { label: stateName(route.code) }])
      || (route.kind === 'city' && [{ label: 'Home', to: '/' }, { label: 'Where we lend', to: '/where-we-lend' }, { label: stateName(route.city.code), to: `/states/${STATE_INFO[route.city.code].slug}` }, { label: route.city.name }])
      || (route.kind === 'calc' && [{ label: 'Home', to: '/' }, { label: 'Calculators', to: '/calculators' }, { label: CALCS[route.calc].short }])
      || (route.kind === 'learn-article' && [{ label: 'Home', to: '/' }, { label: 'Learn', to: '/learn' }, { label: LEARN[route.learn].title }])
      || [{ label: 'Home', to: '/' }, { label: route.title.split(' | ')[0] }]).filter((c, i, all) => c.to || i === all.length - 1);
    nodes.push({
      '@type': 'BreadcrumbList',
      '@id': `${canonicalFor(route.path)}#breadcrumb`,
      itemListElement: crumbs.map((c, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: c.label,
        item: i === crumbs.length - 1 || !c.to ? canonicalFor(route.path) : canonicalFor(c.to),
      })),
    });
  }
  if (route.kind === 'commercial') {
    // LeyLine Lending as an Organization, with SunnyHill Financial as its parent (the owner's description; tagged for SunnyHill on the page).
    nodes.push({
      '@type': 'Organization',
      '@id': `${SITE_URL}/commercial-financing#leyline`,
      name: 'LeyLine Lending',
      slogan: 'Capital for Complex Transactions.',
      ...(LEYLINE_LOGO.src ? { logo: `${SITE_URL}/brand_assets/leyline-logo-200.webp` } : {}),
      url: canonicalFor(route.path),
      parentOrganization: { '@type': 'Organization', name: COMPANY.legalName, identifier: { '@type': 'PropertyValue', propertyID: 'NMLS', value: COMPANY.nmls } },
      employee: { '@id': personId },
    });
    // The commercial division as a Service. No amounts, rates or terms.
    nodes.push({
      '@type': 'Service',
      '@id': `${canonicalFor(route.path)}#service`,
      name: 'Commercial financing',
      serviceType: 'Commercial real estate and project financing',
      description: route.description,
      url: canonicalFor(route.path),
      provider: { '@id': `${SITE_URL}/commercial-financing#leyline` },
      areaServed: { '@type': 'Country', name: 'United States' },
    });
  }
  // FAQPage only from the "Common questions" list the page shows (src/content/faqs.js).
  const faqs = faqsFor(route);
  if (faqs.length) {
    nodes.push({
      '@type': 'FAQPage',
      '@id': `${canonicalFor(route.path)}#faq`,
      mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: faqPlain(f.a) } })),
    });
  }
  if (route.kind === 'learn') {
    // One VideoObject per video, from its real title, upload date and length. The thumbnail is the site image, never a frame from a video.
    VIDEOS.forEach((v) => nodes.push({
      '@type': 'VideoObject',
      '@id': `${canonicalFor(route.path)}#video-${v.id}`,
      name: v.title,
      description: v.summary,
      thumbnailUrl: OG_IMAGE,
      uploadDate: v.uploaded,
      duration: v.iso,
      embedUrl: `https://www.youtube.com/embed/${v.id}`,
      contentUrl: watchUrl(v),
      publisher: { '@id': orgId },
    }));
  }
  if (route.kind === 'learn-article') {
    nodes.push({
      '@type': 'Article',
      '@id': `${canonicalFor(route.path)}#article`,
      headline: LEARN[route.learn].title,
      description: route.description,
      articleSection: route.learn && LEARN[route.learn].category,
      mainEntityOfPage: { '@id': `${canonicalFor(route.path)}#webpage` },
      author: { '@id': personId },
      publisher: { '@id': orgId },
      image: OG_IMAGE,
    });
  }
  if (route.kind === 'calc') {
    // A free calculator that runs in the browser. No offers, prices or ratings.
    nodes.push({
      '@type': 'WebApplication',
      '@id': `${canonicalFor(route.path)}#app`,
      name: CALCS[route.calc].name,
      description: route.description,
      url: canonicalFor(route.path),
      applicationCategory: 'FinanceApplication',
      operatingSystem: 'Any (runs in a web browser)',
      isAccessibleForFree: true,
      provider: { '@id': orgId },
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

// Person + LocalBusiness (FinancialService) for Nick's Henderson office, with SunnyHill Financial as the parent company. No reviews or ratings.
export function buildSchema(route) {
  const orgId = `${SITE_URL}/#financialservice`;
  const personId = `${SITE_URL}/#person`;
  const siteId = `${SITE_URL}/#website`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        // A local mortgage broker: FinancialService is a LocalBusiness type in schema.org, and both are named so either reading works.
        '@type': ['LocalBusiness', 'FinancialService'],
        '@id': orgId,
        name: BRAND_NAME,
        url: `${SITE_URL}/`,
        telephone: OFFICER.phoneE164,
        email: OFFICER.email,
        description:
          `Mortgage broker services from ${OFFICER.name}, ${OFFICER.title} at ${COMPANY.legalName}, for home buyers and homeowners in the states where he is licensed.`,
        // A city page adds its own city to the area served.
        areaServed: [...areaServed(), ...(route.city ? [{ '@type': 'City', name: `${route.city.name}, ${route.city.code}`, containedInPlace: { '@type': 'AdministrativeArea', name: route.city.independent ? stateName(route.city.code) : `${route.city.county}, ${stateName(route.city.code)}` } }] : [])],
        employee: { '@id': personId },
        // Nick's Henderson office, from the one OFFICE_ADDRESS value in src/config/office.js (the owner's decision, 11/28/2026).
        // VERIFY BEFORE LAUNCH: confirm Henderson is a registered SunnyHill branch on NMLS. Hours stay out until confirmed.
        ...(OFFICE.hasAddress ? {
          address: { '@type': 'PostalAddress', streetAddress: `${OFFICE.street}, ${OFFICE.suite}`, addressLocality: OFFICE.city, addressRegion: OFFICE.region, postalCode: OFFICE.zip, addressCountry: 'US' },
        } : {}),
        // SunnyHill Financial, the parent company, at its San Francisco main office.
        parentOrganization: {
          '@type': 'Organization',
          name: COMPANY.legalName,
          identifier: { '@type': 'PropertyValue', propertyID: 'NMLS', value: COMPANY.nmls },
          sameAs: [NMLS_COMPANY_URL],
          address: { '@type': 'PostalAddress', streetAddress: '600 California St, Suite 12-032', addressLocality: 'San Francisco', addressRegion: 'CA', postalCode: '94108', addressCountry: 'US' },
          telephone: '+15102889800',
        },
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
        sameAs: [ZILLOW_PROFILE, NMLS_PERSON_URL, ...(LINKEDIN_URL ? [LINKEDIN_URL] : [])],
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

import stockManifest from '../content/stock.json';
import { CALCS } from '../content/calculators';
import { LEARN } from '../content/learn';

const FONT_PRELOADS = ['/fonts/inter-normal-200-700.woff2'];

function preloadTags(route) {
  const tags = FONT_PRELOADS.map((h) => '<link rel="preload" href="' + h + '" as="font" type="font/woff2" crossorigin />');
  // The home page's largest image is the hero photo. Preload the same file the browser will choose (matches the srcset and sizes in stock.jsx),
  // first in the head, ahead of the fonts, so it is requested first.
  // Home: Nick's headshot is the largest image in the hero.
  if (route.path === '/') tags.unshift('<link rel="preload" as="image" type="image/avif" href="/brand_assets/nick-336.avif" fetchpriority="high" />');
  // The commercial hero photo is that page's largest image: fetched first, the same file the image tag will pick.
  if (route.path === '/commercial-financing') {
    const hero = stockManifest['com-houston'].kinds.bg;
    tags.unshift(`<link rel="preload" as="image" type="image/avif" media="(min-width: 768px)" imagesrcset="${hero.widths.map((w) => `/stock/com-houston-bg-${w}.avif ${w}w`).join(', ')}" imagesizes="100vw" fetchpriority="high" />`);
  }
  // A state or city page's largest image is its photo behind the hero (route.sky: the same srcset and sizes SkyPicture uses).
  const slot = route.sky;
  const sky = slot && stockManifest[slot];
  const bg = sky && sky.kinds && sky.kinds.bg;
  const sq = sky && sky.kinds && sky.kinds.square;
  if (sq) tags.unshift(`<link rel="preload" as="image" type="image/avif" media="(max-width: 599px)" imagesrcset="${sq.widths.map((w) => `/stock/${slot}-square-${w}.avif ${w}w`).join(', ')}" imagesizes="60vw" fetchpriority="high" />`);
  if (bg) tags.unshift(`<link rel="preload" as="image" type="image/avif"${sq ? ' media="(min-width: 600px)"' : ''} imagesrcset="${bg.widths.map((w) => `/stock/${slot}-bg-${w}.avif ${w}w`).join(', ')}" imagesizes="100vw" fetchpriority="high" />`);
  // Pages whose header is a video: the poster is the largest image, so it is fetched first.
  const poster = route.path === '/where-we-lend' ? 'aerial-sunset' : '';
  if (poster) tags.push(`<link rel="preload" as="image" type="image/avif" imagesrcset="/video/${poster}-poster-640.avif 640w, /video/${poster}-poster-960.avif 960w, /video/${poster}-poster-1280.avif 1280w" imagesizes="(min-width: 1024px) 560px, 100vw" fetchpriority="high" />`);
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
    `<meta property="og:image:alt" content="Nick Flores, Division Director at SunnyHill Financial: your home loan, explained clearly" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(route.title)}" />`,
    `<meta name="twitter:description" content="${esc(route.description)}" />`,
    `<meta name="twitter:image" content="${esc(OG_IMAGE)}" />`,
    `<meta name="author" content="${esc(OFFICER.name)}" />`,
    `<script type="application/ld+json" id="ld-json">${ld}</script>`,
  ].join('\n    ');
}
