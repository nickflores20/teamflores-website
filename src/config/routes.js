import { PROGRAMS, isPublishedProgram } from '../content/programs';
import { CITIES, isPublishedCity } from '../content/cities';

// Route table: single source for the router, prerender, sitemap and SEO tags.
// Titles stay under 60 characters. The full SunnyHill name lives in schema and social tags.
const withBrand = (t) => `${t} | Nick Flores Sr.`;

// Pages already rebuilt in the Warm Noir design (own header, footer, banner). Others still use the live shell.
const NOIR_KINDS = { 'fha-loans': 'noir-fha', 'va-loans': 'noir-va', henderson: 'noir-henderson' };

export const ROUTES = [
  {
    path: '/',
    kind: 'home',
    title: withBrand('Nevada Mortgage Loan Officer'),
    description:
      'Nick Flores Sr. helps Henderson and Las Vegas buyers compare FHA, VA, conventional and jumbo loans in plain words. Start your pre-approval today.',
  },
  ...CITIES.map((c) => ({
    path: `/${c.slug}-mortgage-loan-officer`,
    kind: NOIR_KINDS[c.slug] || 'city',
    noir: Boolean(NOIR_KINDS[c.slug]),
    slug: c.slug,
    noindexAlways: !isPublishedCity(c),
    title: withBrand(c.title),
    description: c.description,
  })),
  ...PROGRAMS.map((p) => ({
    path: `/${p.slug}`,
    kind: NOIR_KINDS[p.slug] || 'program',
    noir: Boolean(NOIR_KINDS[p.slug]),
    slug: p.slug,
    noindexAlways: !isPublishedProgram(p),
    title: withBrand(p.title),
    description: p.description,
  })),
  {
    path: '/mortgage-calculator',
    kind: 'calculator',
    title: withBrand('Mortgage Payment Calculator'),
    description:
      'Estimate a monthly mortgage payment with this educational calculator. Not a rate quote or commitment to lend. From Nick Flores Sr.',
  },
  {
    path: '/about',
    kind: 'about',
    title: 'About Nick Flores Sr. | SunnyHill Financial',
    description:
      'Meet Nick Flores Sr., Division Director at SunnyHill Financial, NMLS #422150, serving home buyers in Henderson and Las Vegas, Nevada.',
  },
  {
    path: '/contact',
    kind: 'contact',
    title: 'Contact Nick Flores Sr. | SunnyHill Financial',
    description:
      'Call Nick Flores Sr. at 702-497-6370 or send a short message to talk about your Henderson or Las Vegas home loan goals.',
  },
  // Warm Noir design preview. Not linked, noindex, not in the sitemap, until the design is approved.
  {
    path: '/preview-noir',
    kind: 'noir-home',
    noir: true,
    noindexAlways: true,
    title: 'Design Preview: Home | Nick Flores Sr.',
    description: 'Design preview of the Warm Noir direction. Draft, not for indexing.',
  },
  {
    path: '/privacy-disclosures',
    kind: 'legal',
    title: withBrand('Privacy and Disclosures'),
    description:
      'Privacy practices and important disclosures for the website of Nick Flores Sr., SunnyHill Financial, NMLS #422150.',
  },
];

export const NOT_FOUND_ROUTE = {
  path: '/404',
  kind: 'notfound',
  title: withBrand('Page Not Found'),
  description: 'The page you were looking for could not be found.',
  noindexAlways: true,
};

// Every old URL, 301 on Vercel (vercel.json) and <Navigate> in the SPA. Kept in sync by scripts/prerender.mjs.
export const REDIRECTS = [
  // previous site
  { from: '/states', to: '/las-vegas-mortgage-loan-officer' },
  { from: '/learning-center', to: '/first-time-buyer' },
  { from: '/loan-types', to: '/' },
  { from: '/price-your-loan', to: '/mortgage-calculator' },
  { from: '/apply', to: '/contact' },
  // first restructure URLs
  ...PROGRAMS.map((p) => ({ from: `/loan-programs/${p.slug}`, to: `/${p.slug}` })),
  ...CITIES.map((c) => ({ from: `/nevada/${c.slug}`, to: `/${c.slug}-mortgage-loan-officer` })),
];

export const findRoute = (pathname) => {
  const clean = pathname.length > 1 ? pathname.replace(/\/$/, '') : pathname;
  return ROUTES.find((r) => r.path === clean) || NOT_FOUND_ROUTE;
};
