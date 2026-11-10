import { STATE_ORDER, STATE_INFO } from '../content/state-info';
import { stateName } from '../content/states';

// Route table: single source for the router, prerender, sitemap and SEO tags.
// Titles stay under 60 characters and descriptions under 155 (the build checks this).
const T = (t) => `${t} | Nick Flores`;

const article = (slug, title, description, extra = {}) => ({ path: `/${slug}`, kind: 'article', slug, title: T(title), description, ...extra });

// The Nevada places live under /states/nevada/. Henderson and Las Vegas are linked from the Nevada page. Summerlin and Southern Highlands are kept
// as noindex drafts, linked from nowhere and out of the sitemap, until Nick writes local notes (they are listed in VERIFY-LIST.md).
const place = (slug, loc, title, description, extra = {}) => ({ path: `/states/nevada/${loc}`, kind: 'article', slug, title: T(title), description, ...extra });

export const ROUTES = [
  { path: '/', kind: 'home', title: 'Home Loans by State | Nick Flores, SunnyHill Financial', description: 'Nick Flores, Division Director at SunnyHill Financial, helps buyers and homeowners in the states where he is licensed with FHA, VA and other loans.' },

  article('buy-a-home', 'Buying a Home', 'The steps to buying a home, from the first call to closing, and which loan to look at. Plain answers from Nick Flores of SunnyHill Financial.'),
  article('first-time-buyer', 'First-Time Home Buyer', 'Buying your first home? See the steps, the paperwork and the down payment help to ask about. Talk with Nick Flores.'),
  article('down-payment-help', 'Down Payment Help', 'Where help with a down payment can come from, who to ask, and where to read the official rules. Plain answers from Nick Flores.'),
  article('fha-loans', 'FHA Loans', 'Thinking about an FHA loan? See who they fit, how mortgage insurance works, and what to gather. Talk with Nick Flores of SunnyHill Financial.'),
  article('va-loans', 'VA Loans', 'How do VA loans work? Learn who may qualify, what to ask, and how to get ready. Talk with Nick Flores of SunnyHill Financial.'),
  article('refinance', 'Mortgage Refinance', 'Should you refinance? Learn how to weigh the costs, the break-even point and the new term. Plain answers from Nick Flores.'),
  article('rate-and-term-refinance', 'Rate-and-Term Refinance', 'What a rate-and-term refinance is, how to tell if it pays off, and what it costs. Plain answers from Nick Flores of SunnyHill Financial.'),
  article('va-refinance', 'VA Refinance', 'VA refinance options for eligible veterans, service members and surviving spouses: who they are for and what to ask. Talk with Nick Flores.'),
  article('cash-out-refinance', 'Cash-Out Refinance', 'What a cash-out refinance is, the risks, and what to ask before you borrow against your home. Plain answers from Nick Flores.'),
  article('conventional-loans', 'Conventional Loans', 'Compare fixed and adjustable conventional loans, plus when mortgage insurance applies. Plain answers from Nick Flores of SunnyHill Financial.'),
  article('jumbo-loans', 'Jumbo Loans', 'Do you need a jumbo loan? Learn how jumbo loans differ and how to prepare. Talk with Nick Flores of SunnyHill Financial.'),

  place('henderson-mortgage-loan-officer', 'henderson', 'Henderson Mortgage Loan Officer', 'Looking for a mortgage loan officer in Henderson, NV? Nick Flores explains FHA, VA, conventional and jumbo options for Henderson homes.'),
  place('las-vegas-mortgage-loan-officer', 'las-vegas', 'Las Vegas Mortgage Loan Officer', 'Looking for a mortgage loan officer in Las Vegas? Nick Flores explains FHA, VA, conventional and jumbo options across the valley.'),
  // Thin until Nick adds local details: noindex and out of the sitemap.
  place('summerlin-mortgage-loan-officer', 'summerlin', 'Summerlin Mortgage Loan Officer', 'Draft: mortgage help near Summerlin, Nevada, from Nick Flores of SunnyHill Financial. Not linked and not indexed until it has local notes.', { noindexAlways: true }),
  place('southern-highlands-mortgage-loan-officer', 'southern-highlands', 'Southern Highlands Mortgage Loan Officer', 'Draft: mortgage help near Southern Highlands, Nevada, from Nick Flores of SunnyHill Financial. Not linked or indexed until it has local notes.', { noindexAlways: true }),

  { path: '/get-started', kind: 'getstarted', title: T('Get Started'), description: 'Answer a few questions and Nick Flores will call you. This is not an application and not a commitment to lend.', noindexAlways: true },
  { path: '/reviews', kind: 'reviews', title: T('Reviews of Nick Flores'), description: 'Read what clients say about Nick Flores on Zillow and Bankrate, with dates and a link to each source. Newest first.' },
  { path: '/where-we-lend', kind: 'where', title: T('Where We Lend'), description: 'The states where Nick Flores and SunnyHill Financial are licensed, on one map, with a plain list and a link to NMLS Consumer Access.' },
  // One page per state Nick is licensed in. Short on purpose: noindex until Nick adds local detail (about 300 honest words).
  ...STATE_ORDER.map((code) => {
    const name = stateName(code);
    return { path: `/states/${STATE_INFO[code].slug}`, kind: 'state', code, title: T(`${name} Home Loans`), description: `Home loans in ${name} with Nick Flores of SunnyHill Financial: loan options, the state housing agency and regulator, and how to start.`, noindexAlways: true };
  }),
  { path: '/mortgage-calculator', kind: 'calculator', title: T('Mortgage Payment Calculator'), description: 'Estimate a monthly mortgage payment with this educational calculator. Not a rate quote or commitment to lend. From Nick Flores' },
  { path: '/loans', kind: 'loans-index', title: T('Home Loan Options'), description: 'Every loan Nick Flores of SunnyHill Financial explains on this site: FHA, VA, conventional and jumbo loans, refinancing, and help for buyers.' },
  { path: '/tools', kind: 'tools-index', title: T('Mortgage Tools'), description: 'Free tools from Nick Flores: a mortgage payment calculator, a document checklist and a guide to which loan pages to read first.' },
  { path: '/learn', kind: 'learn', title: T('Learn About Home Loans'), description: 'Short videos from SunnyHill Financial about home loans, with a plain summary of each. Education only, not a rate or a commitment to lend.' },
  { path: '/tools/document-checklist', kind: 'tool-documents', title: T('Mortgage Document Checklist'), description: 'Answer four questions and get a plain list of documents lenders commonly ask for. A general list, not a loan decision. From Nick Flores.' },
  { path: '/tools/which-loan', kind: 'tool-which-loan', title: T('Which Loan Should I Read About?'), description: 'Four plain questions that point you to the loan pages worth reading first. General education, not a loan decision or a commitment to lend.' },
  { path: '/about', kind: 'about', title: 'About Nick Flores | SunnyHill Financial', description: 'Meet Nick Flores, Division Director at SunnyHill Financial, NMLS #422150, who helps home buyers and homeowners in the states where he is licensed.' },
  { path: '/contact', kind: 'contact', title: 'Contact Nick Flores | SunnyHill Financial', description: 'Call Nick Flores at (702) 497-6370 or send a short message to talk about your home loan goals. His office is in Henderson, Nevada.' },
  { path: '/privacy', kind: 'legal', title: T('Privacy Policy'), description: 'How the website of Nick Flores, SunnyHill Financial, NMLS #422150, handles your information when you send a message.' },
  { path: '/disclosures-and-licenses', kind: 'disclosures', title: T('Disclosures and Licenses'), description: 'Licenses, NMLS numbers and loan disclosures for Nick Flores and SunnyHill Financial. Only states checked on NMLS Consumer Access are listed.' },
  { path: '/terms', kind: 'terms', title: T('Terms of Use'), description: 'The plain terms for using the website of Nick Flores, SunnyHill Financial, NMLS #422150. Education only, not an offer or a commitment to lend.' },
  { path: '/accessibility', kind: 'accessibility', title: T('Accessibility'), description: 'How the website of Nick Flores, SunnyHill Financial, is built for keyboards, screen readers and zoom, and how to get help if anything is hard to use.' },

  // Drafts kept from the earlier site: noindex, not linked, not in the sitemap.
  { path: '/non-qm-loans', kind: 'draft', slug: 'non-qm-loans', title: T('Non-QM Loans'), description: 'Draft page, pending SunnyHill confirmation. Not published.', noindexAlways: true },
  { path: '/dscr-investor-loans', kind: 'draft', slug: 'dscr-investor-loans', title: T('DSCR Loans'), description: 'Draft page, pending SunnyHill confirmation. Not published.', noindexAlways: true },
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
export const REDIRECTS = [
  // previous site
  { from: '/states', to: '/where-we-lend' },
  { from: '/learning-center', to: '/first-time-buyer' },
  { from: '/loan-types', to: '/' },
  { from: '/price-your-loan', to: '/mortgage-calculator' },
  { from: '/apply', to: '/contact' },
  // first restructure URLs
  ...OLD_PROGRAMS.map((s) => ({ from: `/loan-programs/${s}`, to: `/${s}` })),
  { from: '/nevada/las-vegas', to: '/states/nevada/las-vegas' },
  { from: '/nevada/henderson', to: '/states/nevada/henderson' },
  { from: '/nevada/reno', to: '/reno-mortgage-loan-officer' },
  { from: '/nevada/sparks', to: '/sparks-mortgage-loan-officer' },
  // the Nevada places and the Nevada down payment page moved (the site is state-first now)
  { from: '/henderson-mortgage-loan-officer', to: '/states/nevada/henderson' },
  { from: '/las-vegas-mortgage-loan-officer', to: '/states/nevada/las-vegas' },
  { from: '/privacy-disclosures', to: '/privacy' },
  { from: '/summerlin-mortgage-loan-officer', to: '/states/nevada/summerlin' },
  { from: '/southern-highlands-mortgage-loan-officer', to: '/states/nevada/southern-highlands' },
  { from: '/nevada-down-payment-assistance', to: '/down-payment-help' },
  // design preview, never published
  { from: '/preview-noir', to: '/' },
];

export const findRoute = (pathname) => {
  const clean = pathname.length > 1 ? pathname.replace(/\/$/, '') : pathname;
  return ROUTES.find((r) => r.path === clean) || NOT_FOUND_ROUTE;
};
