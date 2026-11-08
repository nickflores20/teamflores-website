import { STATE_ORDER, STATE_INFO } from '../content/state-info';
import { stateName } from '../content/states';

// Route table: single source for the router, prerender, sitemap and SEO tags.
// Titles stay under 60 characters and descriptions under 155 (the build checks this).
const T = (t) => `${t} | Nick Flores Sr.`;

const article = (slug, title, description, extra = {}) => ({ path: `/${slug}`, kind: 'article', slug, title: T(title), description, ...extra });

export const ROUTES = [
  { path: '/', kind: 'home', title: T('Home Loans in Henderson and Las Vegas'), description: 'Nick Flores Sr., Division Director at SunnyHill Financial, helps people in Henderson and Las Vegas with FHA, VA and first-time buyer loans.' },

  article('fha-loans', 'FHA Loans in Nevada', 'Thinking about an FHA loan in Nevada? See who they fit, how mortgage insurance works, and what to gather. Talk with Nick Flores Sr.'),
  article('va-loans', 'VA Loans in Nevada', 'How do VA loans work in Nevada? Learn who may qualify, what to ask, and what Nellis AFB families should know. Talk with Nick Flores Sr.'),
  article('first-time-buyer', 'First-Time Home Buyer in Nevada', 'Buying your first home in Henderson or Las Vegas? See the steps, the paperwork and the down payment help to ask about. Talk with Nick Flores Sr.'),
  article('nevada-down-payment-assistance', 'Nevada Down Payment Assistance', 'How Nevada down payment help works in general, who to ask, and where to read the official rules. Plain answers from Nick Flores Sr.'),
  article('refinance', 'Mortgage Refinance in Nevada', 'Should you refinance in Nevada? Learn how to weigh the costs, the break-even point and the new term. Plain answers from Nick Flores Sr.'),
  article('rate-and-term-refinance', 'Rate-and-Term Refinance', 'What a rate-and-term refinance is, how to tell if it pays off, and what it costs. Plain answers from Nick Flores of SunnyHill Financial.'),
  article('va-refinance', 'VA Refinance', 'VA refinance options for eligible veterans, service members and surviving spouses: who they are for and what to ask. Talk with Nick Flores.'),
  article('cash-out-refinance', 'Cash-Out Refinance in Nevada', 'What a cash-out refinance is, the risks, and what to ask before you borrow against your home. Plain answers from Nick Flores Sr.'),
  article('conventional-loans', 'Conventional Loans in Nevada', 'Compare fixed and adjustable conventional loans in Nevada, plus when mortgage insurance applies. Plain answers from Nick Flores Sr.'),
  article('jumbo-loans', 'Jumbo Loans in Nevada', 'Do you need a jumbo loan for a Henderson or Las Vegas home? Learn how jumbo loans differ and how to prepare. Talk with Nick Flores Sr.'),

  article('henderson-mortgage-loan-officer', 'Henderson Mortgage Loan Officer', 'Looking for a mortgage loan officer in Henderson, NV? Nick Flores Sr. explains FHA, VA, conventional and jumbo options for Henderson homes.'),
  article('las-vegas-mortgage-loan-officer', 'Las Vegas Mortgage Loan Officer', 'Looking for a mortgage loan officer in Las Vegas? Nick Flores Sr. explains FHA, VA, conventional and jumbo options across the valley.'),
  // Thin until Nick adds local details: noindex and out of the sitemap.
  article('summerlin-mortgage-loan-officer', 'Summerlin Mortgage Loan Officer', 'Draft: mortgage help near Summerlin from Nick Flores Sr. Waiting on local details from Nick. Not published.', { noindexAlways: true }),
  article('southern-highlands-mortgage-loan-officer', 'Southern Highlands Mortgage Loan Officer', 'Draft: mortgage help near Southern Highlands from Nick Flores Sr. Waiting on local details from Nick. Not published.', { noindexAlways: true }),

  { path: '/get-started', kind: 'getstarted', title: T('Get Started'), description: 'Answer a few questions and Nick Flores Sr. will call you. This is not an application and not a commitment to lend.', noindexAlways: true },
  { path: '/reviews', kind: 'reviews', title: T('Reviews of Nick Flores Sr.'), description: 'Read what clients say about Nick Flores Sr. on Zillow and Bankrate, with dates and a link to each source. Newest first.' },
  { path: '/where-we-lend', kind: 'where', title: T('Where We Lend'), description: 'Where Nick Flores Sr. helps with home loans. States are listed only after each one is checked on NMLS Consumer Access.' },
  // One page per state Nick is licensed in. Short on purpose: noindex until Nick adds local detail (about 300 honest words).
  ...STATE_ORDER.map((code) => {
    const name = stateName(code);
    return { path: `/states/${STATE_INFO[code].slug}`, kind: 'state', code, title: T(`${name} Home Loans`), description: `Home loans in ${name} with Nick Flores of SunnyHill Financial: loan options, the state housing agency and regulator, and how to start.`, noindexAlways: true };
  }),
  { path: '/mortgage-calculator', kind: 'calculator', title: T('Mortgage Payment Calculator'), description: 'Estimate a monthly mortgage payment with this educational calculator. Not a rate quote or commitment to lend. From Nick Flores Sr.' },
  { path: '/about', kind: 'about', title: 'About Nick Flores Sr. | SunnyHill Financial', description: 'Meet Nick Flores Sr., Division Director at SunnyHill Financial, NMLS #422150, serving home buyers in Henderson and Las Vegas, Nevada.' },
  { path: '/contact', kind: 'contact', title: 'Contact Nick Flores Sr. | SunnyHill Financial', description: 'Call Nick Flores Sr. at (702) 497-6370 or send a short message to talk about your Henderson or Las Vegas home loan goals.' },
  { path: '/privacy-disclosures', kind: 'legal', title: T('Privacy Policy'), description: 'How the website of Nick Flores Sr., SunnyHill Financial, NMLS #422150, handles your information when you send a message.' },
  { path: '/disclosures-and-licenses', kind: 'disclosures', title: T('Disclosures and Licenses'), description: 'Licenses, NMLS numbers and loan disclosures for Nick Flores Sr. and SunnyHill Financial. Only states checked on NMLS Consumer Access are listed.' },
  { path: '/terms', kind: 'terms', title: T('Terms of Use'), description: 'The plain terms for using the website of Nick Flores, SunnyHill Financial, NMLS #422150. Education only, not an offer or a commitment to lend.' },
  { path: '/accessibility', kind: 'accessibility', title: T('Accessibility'), description: 'How the website of Nick Flores, SunnyHill Financial, is built for keyboards, screen readers and zoom, and how to get help if anything is hard to use.' },

  // Drafts kept from the earlier site: noindex, not linked, not in the sitemap.
  { path: '/non-qm-loans', kind: 'draft', slug: 'non-qm-loans', title: T('Non-QM Loans in Nevada'), description: 'Draft page, pending SunnyHill confirmation. Not published.', noindexAlways: true },
  { path: '/dscr-investor-loans', kind: 'draft', slug: 'dscr-investor-loans', title: T('DSCR Loans in Nevada'), description: 'Draft page, pending SunnyHill confirmation. Not published.', noindexAlways: true },
  { path: '/reno-mortgage-loan-officer', kind: 'draft', slug: 'reno-mortgage-loan-officer', title: T('Reno Mortgage Loan Officer'), description: 'Draft page. Nick\'s office is in Henderson. Not published.', noindexAlways: true },
  { path: '/sparks-mortgage-loan-officer', kind: 'draft', slug: 'sparks-mortgage-loan-officer', title: T('Sparks Mortgage Loan Officer'), description: 'Draft page. Nick\'s office is in Henderson. Not published.', noindexAlways: true },
];

export const NOT_FOUND_ROUTE = {
  path: '/404',
  kind: 'notfound',
  title: T('Page Not Found'),
  description: 'The page you were looking for could not be found.',
  noindexAlways: true,
};

// Every old URL, 301 on Vercel (vercel.json) and <Navigate> in the SPA. Kept in sync by scripts/prerender.mjs.
const OLD_PROGRAMS = ['fha-loans', 'va-loans', 'conventional-loans', 'jumbo-loans', 'non-qm-loans', 'dscr-investor-loans', 'refinance', 'first-time-buyer'];
const OLD_CITIES = ['las-vegas', 'henderson', 'reno', 'sparks'];
export const REDIRECTS = [
  // previous site
  { from: '/states', to: '/where-we-lend' },
  { from: '/learning-center', to: '/first-time-buyer' },
  { from: '/loan-types', to: '/' },
  { from: '/price-your-loan', to: '/mortgage-calculator' },
  { from: '/apply', to: '/contact' },
  // first restructure URLs
  ...OLD_PROGRAMS.map((s) => ({ from: `/loan-programs/${s}`, to: `/${s}` })),
  ...OLD_CITIES.map((s) => ({ from: `/nevada/${s}`, to: `/${s}-mortgage-loan-officer` })),
  // design preview, never published
  { from: '/preview-noir', to: '/' },
];

export const findRoute = (pathname) => {
  const clean = pathname.length > 1 ? pathname.replace(/\/$/, '') : pathname;
  return ROUTES.find((r) => r.path === clean) || NOT_FOUND_ROUTE;
};
