import { STATE_ORDER, STATE_INFO } from '../content/state-info';
import { stateName } from '../content/states';
import { CALC_META as CALCS, CALC_ORDER, calcPath } from '../content/calc-meta';
import { LEARN, LEARN_ORDER, learnPath } from '../content/learn';
import { CITY_PAGES, cityPath, NV_CITY_PHOTO } from '../content/city-pages';

// Route table: single source for the router, prerender, sitemap and SEO tags.
// Titles stay under 60 characters and descriptions under 155 (the build checks this).
const T = (t) => `${t} | Nick Flores`;
// The first title under 60 characters wins, so a long name drops the tail instead of being cut off.
const fit = (...titles) => titles.find((t) => t.length < 60) || titles[titles.length - 1];
// Loan pages: "FHA Loans | Nick Flores, NMLS 422150 | SunnyHill Financial". States: "{State} Home Loans | Nick Flores | SunnyHill Financial".
const loanT = (name) => fit(`${name} | Nick Flores, NMLS 422150 | SunnyHill Financial`, `${name} | Nick Flores, NMLS 422150 | SunnyHill`, `${name} | Nick Flores, NMLS 422150`);
const placeT = (name) => fit(`${name} | Nick Flores | SunnyHill Financial`, `${name} | Nick Flores | SunnyHill`, `${name} | Nick Flores`);
const cityT = (city) => fit(`Mortgage Loan Officer in ${city}, NV | Nick Flores | SunnyHill Financial`, `Mortgage Loan Officer in ${city}, NV | Nick Flores`);

const article = (slug, title, description, extra = {}) => ({ path: `/${slug}`, kind: 'article', slug, title: T(title), description, ...extra });
const loan = (slug, name, description) => ({ path: `/${slug}`, kind: 'article', slug, title: loanT(name), description });

// The Nevada places live under /states/nevada/. Henderson and Las Vegas are linked from the Nevada page. Summerlin and Southern Highlands are kept
// as noindex drafts, linked from nowhere and out of the sitemap, until Nick writes local notes (they are listed in VERIFY-LIST.md).
const place = (slug, loc, title, description, extra = {}) => ({ path: `/states/nevada/${loc}`, kind: 'article', slug, title, description, ...(NV_CITY_PHOTO[slug] ? { sky: NV_CITY_PHOTO[slug] } : {}), ...extra });
// City pages outside Nevada (src/content/city-pages.js): "Home Loans in Phoenix, AZ | Nick Flores | SunnyHill Financial", shortened to fit.
const homeT = (name, code) => fit(`Home Loans in ${name}, ${code} | Nick Flores | SunnyHill Financial`, `Home Loans in ${name}, ${code} | Nick Flores | SunnyHill`, `Home Loans in ${name}, ${code} | Nick Flores`);

export const ROUTES = [
  { path: '/', kind: 'home', title: 'Home Loans in Your State | Nick Flores, SunnyHill Financial', description: 'FHA, VA, conventional and jumbo loans in Arizona, California, Florida, Nevada, Oregon, Tennessee, Texas, Virginia and Washington. Nick Flores, NMLS 422150.' },

  article('buy-a-home', 'Buying a Home', 'The steps to buying a home, from the first call to closing, and which loan to look at. Plain answers from Nick Flores of SunnyHill Financial.'),
  article('first-time-buyer', 'First-Time Home Buyer', 'Buying your first home? See the steps, the paperwork and the down payment help to ask about. Talk with Nick Flores.'),
  article('down-payment-help', 'Down Payment Help', 'Where help with a down payment can come from, who to ask, and where to read the official rules. Plain answers from Nick Flores.'),
  loan('fha-loans', 'FHA Loans', 'Thinking about an FHA loan? See who they fit, how mortgage insurance works, and what to gather. Talk with Nick Flores of SunnyHill Financial.'),
  loan('va-loans', 'VA Loans', 'How do VA loans work? Learn who may qualify, what to ask, and how to get ready. Talk with Nick Flores of SunnyHill Financial.'),
  article('refinance', 'Mortgage Refinance', 'Should you refinance? Learn how to weigh the costs, the break-even point and the new term. Plain answers from Nick Flores.'),
  article('rate-and-term-refinance', 'Rate-and-Term Refinance', 'What a rate-and-term refinance is, how to tell if it pays off, and what it costs. Plain answers from Nick Flores of SunnyHill Financial.'),
  article('va-refinance', 'VA Refinance', 'VA refinance options for eligible veterans, service members and surviving spouses: who they are for and what to ask. Talk with Nick Flores.'),
  article('cash-out-refinance', 'Cash-Out Refinance', 'What a cash-out refinance is, the risks, and what to ask before you borrow against your home. Plain answers from Nick Flores.'),
  loan('conventional-loans', 'Conventional Loans', 'Compare fixed and adjustable conventional loans, plus when mortgage insurance applies. Plain answers from Nick Flores of SunnyHill Financial.'),
  loan('jumbo-loans', 'Jumbo Loans', 'Do you need a jumbo loan? Learn how jumbo loans differ and how to prepare. Talk with Nick Flores of SunnyHill Financial.'),

  // Nevada city pages (src/content/cities.js). `city` feeds the areaServed schema.
  place('henderson-mortgage-loan-officer', 'henderson', cityT('Henderson'), 'Mortgage loan officer in Henderson, NV, with a local office: Nick Flores compares FHA, VA, conventional and jumbo loans for Henderson homes.', { city: { name: 'Henderson', county: 'Clark County', code: 'NV' } }),
  place('las-vegas-mortgage-loan-officer', 'las-vegas', cityT('Las Vegas'), 'Home loans in Las Vegas, NV, from Downtown to Centennial Hills: Nick Flores of SunnyHill Financial explains your FHA, VA and conventional choices.', { city: { name: 'Las Vegas', county: 'Clark County', code: 'NV' } }),
  place('summerlin-mortgage-loan-officer', 'summerlin', cityT('Summerlin'), 'Buying in Summerlin, NV? Nick Flores explains HOAs, jumbo and conventional loans and Nevada programs for the west side of the valley.', { city: { name: 'Summerlin', county: 'Clark County', code: 'NV' } }),
  place('north-las-vegas-mortgage-loan-officer', 'north-las-vegas', cityT('North Las Vegas'), 'Home loans in North Las Vegas, NV, including VA loans for families near Nellis Air Force Base. Plain answers from Nick Flores, NMLS 422150.', { city: { name: 'North Las Vegas', county: 'Clark County', code: 'NV' } }),
  place('reno-nv-mortgage-loan-officer', 'reno', cityT('Reno'), 'Serving Reno, NV and Washoe County: Nick Flores, a Nevada-licensed loan officer at SunnyHill Financial, helps by phone, email and video.', { city: { name: 'Reno', county: 'Washoe County', code: 'NV' } }),
  place('boulder-city-mortgage-loan-officer', 'boulder-city', cityT('Boulder City'), 'Home loans in Boulder City, NV, near Lake Mead: what older homes mean for FHA and VA appraisals, and the loans to compare. From Nick Flores.', { city: { name: 'Boulder City', county: 'Clark County', code: 'NV' } }),
  // Nevada loan pages, from HUD, VA and Nevada Housing Division sources (linked from the Nevada page and the national loan pages).
  place('nevada-fha-loans', 'fha-loans', loanT('Nevada FHA Loans'), 'FHA loans in Nevada: how HUD county limits work, Home Is Possible, and who licenses loan officers. From Nick Flores, NMLS 422150, SunnyHill Financial.'),
  place('nevada-va-loans', 'va-loans', loanT('Nevada VA Loans'), 'VA loans in Nevada: who is eligible, the COE, the funding fee, and Nevada help for veterans. From Nick Flores, NMLS 422150, SunnyHill Financial.'),
  place('nevada-down-payment-help', 'down-payment-help', placeT('Nevada Down Payment Help'), "How Nevada's Home Is Possible down payment program works: who runs it, who it is for, the class it requires and how to apply."),
  // Thin until Nick adds local details: noindex and out of the sitemap.
  place('southern-highlands-mortgage-loan-officer', 'southern-highlands', T('Southern Highlands Mortgage Loan Officer'), 'Draft: mortgage help near Southern Highlands, Nevada, from Nick Flores of SunnyHill Financial. Not linked or indexed until it has local notes.', { noindexAlways: true }),

  { path: '/get-started', kind: 'getstarted', title: T('Get Started'), description: 'Answer a few questions and Nick Flores will call you. This is not an application and not a commitment to lend.', noindexAlways: true },
  { path: '/reviews', kind: 'reviews', title: T('Reviews of Nick Flores'), description: 'Read what clients say about Nick Flores on Zillow and Bankrate, with dates and a link to each source. Newest first.' },
  { path: '/where-we-lend', kind: 'where', title: T('Where We Lend'), description: 'The states where Nick Flores and SunnyHill Financial are licensed, on one map, with a plain list and a link to NMLS Consumer Access.' },
  // One page per state Nick is licensed in. Short on purpose: noindex until Nick adds local detail (about 300 honest words).
  ...STATE_ORDER.map((code) => {
    const name = stateName(code);
    return { path: `/states/${STATE_INFO[code].slug}`, kind: 'state', code, sky: `sky-${code.toLowerCase()}`, title: placeT(`${name} Home Loans`), description: `Home loans in ${name} with Nick Flores of SunnyHill Financial: loan options, the state housing agency and regulator, and how to start.`, noindexAlways: !STATE_INFO[code].indexable };
  }),
  // City pages for the other licensed states, written one by one (src/content/city-pages.js). In the sitemap.
  ...Object.entries(CITY_PAGES).map(([key, c]) => ({ path: cityPath(key), kind: 'city', key, title: homeT(c.name, c.code), description: c.description, sky: c.photo, city: { name: c.name, county: c.county, code: c.code, independent: Boolean(c.independent) } })),
  // Round 6: the calculators hub and ten calculators, each on its own page.
  { path: '/calculators', kind: 'calculators', title: T('Mortgage Calculators'), description: 'Ten free mortgage calculators: affordability, payment, refinance, rent vs. buy, payoff, equity and more. Your numbers only, no rates filled in.' },
  ...CALC_ORDER.map((slug) => ({ path: calcPath(slug), kind: 'calc', calc: slug, title: fit(`${CALCS[slug].name.replace(/^./, (x) => x.toUpperCase())} | Nick Flores`, `${CALCS[slug].short} Calculator | Nick Flores`), description: `${CALCS[slug].line} An estimate from your own numbers, not a rate quote.` })),
  // Round 6: the Learn center articles.
  ...LEARN_ORDER.map((slug) => ({ path: learnPath(slug), kind: 'learn-article', learn: slug, title: T(LEARN[slug].title.replace(/\?$/, '')), description: LEARN[slug].description })),
  // Round 6: resource pages (the article template).
  article('buy-first-time-homebuyer', 'First-Time Homebuyer Resources', 'First-time homebuyer resources: the steps, the calculators, where down payment help comes from and free counseling. From Nick Flores, NMLS 422150.', { path: '/buy/first-time-homebuyer' }),
  article('buy-va-military', 'VA and Military Homebuyers', 'For veterans and service members: how VA loans work, how BAH can count as income, and planning a purchase around a PCS move. From Nick Flores.', { path: '/buy/va-military' }),
  article('refinance-debt-consolidation', 'Debt Consolidation Refinance', 'How a cash-out refinance can combine other debts, what it costs, and why your home secures the debt. Plain answers from Nick Flores.', { path: '/refinance/debt-consolidation' }),
  article('buy-relocation', 'Moving to a New State', 'Buying a home in another state: how loan officer licensing works, the states where Nick Flores can help, and what to plan for when moving.', { path: '/buy/relocation' }),
  { path: '/mortgage-calculator', kind: 'calculator', title: T('Mortgage Payment Calculator'), description: 'Estimate a monthly mortgage payment with this educational calculator. Not a rate quote or commitment to lend. From Nick Flores' },
  { path: '/loans', kind: 'loans-index', title: T('Home Loan Options'), description: 'Every loan Nick Flores of SunnyHill Financial explains on this site: FHA, VA, conventional and jumbo loans, refinancing, and help for buyers.' },
  { path: '/commercial-financing', kind: 'commercial', slug: 'commercial-financing', title: 'Commercial Real Estate & Data Center Financing | LeyLine', description: '$250M+ commercial real estate, construction and data center financing nationwide from LeyLine Lending, SunnyHill Financial\'s commercial division.' },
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
  { from: '/nevada-down-payment-assistance', to: '/states/nevada/down-payment-help' },
  // design preview, never published
  { from: '/preview-noir', to: '/' },
];

export const findRoute = (pathname) => {
  const clean = pathname.length > 1 ? pathname.replace(/\/$/, '') : pathname;
  return ROUTES.find((r) => r.path === clean) || NOT_FOUND_ROUTE;
};
