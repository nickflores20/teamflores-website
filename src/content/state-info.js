// One entry per state Nick is licensed in (see states.js). Used by /states/<slug>, the map links and the footer.
// Order matters: the five live ad states first (NV, AZ, FL, TN, VA), then CA, OR, TX, UT, WA.
//
// Agency = the state's housing finance agency. Regulator = the state office that licenses mortgage loan originators.
// Every link below was written from the agency's and regulator's own public names. They are [[VERIFY]] items for compliance
// (confirm each is the right office and the link still works), and scripts/check-links.mjs fails the build if one stops loading.
// No rates, payments or limits belong in these pages.

export const STATE_ORDER = ['NV', 'AZ', 'FL', 'TN', 'VA', 'CA', 'OR', 'TX', 'UT', 'WA'];

export const STATE_INFO = {
  NV: {
    slug: 'nevada',
    // Nevada has enough sourced content (programs, office, loan guides) to be indexed. Other states stay noindex until Nick adds local detail.
    indexable: true,
    // Nevada loan guides, linked from the Nevada page.
    guides: [
      { to: '/states/nevada/fha-loans', title: 'FHA loans in Nevada', text: 'County limits, the state program and who licenses loan officers.' },
      { to: '/states/nevada/va-loans', title: 'VA loans in Nevada', text: 'Nevada help for veterans and where to check a license.' },
      { to: '/states/nevada/down-payment-help', title: 'Down payment help in Nevada', text: 'How Home Is Possible works and how to apply.' },
    ],
    agency: { name: 'Nevada Housing Division', url: 'https://housing.nv.gov/', programs: 'Its Home Is Possible programs are for first-time buyers, for buyers who are not first-time, and for teachers.', programsUrl: 'https://www.homeispossiblenv.org/' },
    regulator: { name: 'Nevada Division of Mortgage Lending', url: 'https://mld.nv.gov/' },
    local: 'Nick\'s office is in Henderson, so Nevada is where he is closest.',
    places: [
      { to: '/states/nevada/henderson', title: 'Henderson', text: 'Where Nick\'s office is.' },
      { to: '/states/nevada/las-vegas', title: 'Las Vegas', text: 'How Nick works with buyers across the valley.' },
      { to: '/states/nevada/summerlin', title: 'Summerlin', text: 'The master-planned community on the west side.' },
      { to: '/states/nevada/north-las-vegas', title: 'North Las Vegas', text: 'Including VA loans near Nellis Air Force Base.' },
      { to: '/states/nevada/boulder-city', title: 'Boulder City', text: 'Older homes near Lake Mead.' },
      { to: '/states/nevada/reno', title: 'Reno', text: 'Serving Reno and Washoe County remotely.' },
    ],
    // Nevada-only sources and facts live here, not on the shared loan pages.
    programs: [
      { h: 'Who runs down payment programs in Nevada?', blocks: [
        'The Nevada Housing Division runs a homebuyer program called Home Is Possible. Its site talks about down payment help for first-time buyers, a version for buyers who are not first-time, and one for teachers. The program site is [homeispossiblenv.org](nhd), and the agency site is [housing.nv.gov](nhdAgency). The program also lists homebuyer education classes on [its education page](nhdEducation). [How Home Is Possible works](/states/nevada/down-payment-help) has more.',
        'Other help may exist through local governments, employers, or nonprofits. Ask your lender and your agent what they know of. [[VERIFY: NHD: whether any other Nevada programs should be listed]]',
        'Who qualifies, whether help must be repaid, and which loans a program works with are set by the program. This page does not state amounts or terms. [[VERIFY: NHD: current eligibility rules, how each program works including repayment, and which programs work with which loans]]',
      ] },
      { h: 'Does SunnyHill Financial take part?', blocks: [
        '[[VERIFY: SUNNYHILL: confirm whether SunnyHill is an approved lender for Nevada Housing Division programs]] If Nick cannot help with a program, he will tell you. The program keeps its own [list of lenders](nhdLenders).',
      ] },
    ],
  },
  AZ: {
    slug: 'arizona',
    agency: { name: 'Arizona Department of Housing', url: 'https://housing.az.gov/' },
    regulator: { name: 'Arizona Department of Insurance and Financial Institutions', url: 'https://difi.az.gov/' },
    local: 'Arizona borders Nevada.',
  },
  FL: {
    slug: 'florida',
    agency: { name: 'Florida Housing Finance Corporation', url: 'https://www.floridahousing.org/' },
    regulator: { name: 'Florida Office of Financial Regulation', url: 'https://flofr.gov/' },
  },
  TN: {
    slug: 'tennessee',
    agency: { name: 'Tennessee Housing Development Agency (THDA)', url: 'https://thda.org/' },
    regulator: { name: 'Tennessee Department of Financial Institutions', url: 'https://www.tn.gov/tdfi.html' },
  },
  VA: {
    slug: 'virginia',
    agency: { name: 'Virginia Housing', url: 'https://www.virginiahousing.com/' },
    regulator: { name: 'Virginia State Corporation Commission, Bureau of Financial Institutions', url: 'https://www.scc.virginia.gov/' },
    local: 'If you served, see the [VA loans page](/va-loans).',
  },
  CA: {
    slug: 'california',
    agency: { name: 'California Housing Finance Agency (CalHFA)', url: 'https://www.calhfa.ca.gov/' },
    regulator: { name: 'California Department of Financial Protection and Innovation', url: 'https://dfpi.ca.gov/' },
    local: 'California borders Nevada.',
  },
  OR: {
    slug: 'oregon',
    agency: { name: 'Oregon Housing and Community Services', url: 'https://www.oregon.gov/ohcs/' },
    regulator: { name: 'Oregon Division of Financial Regulation', url: 'https://dfr.oregon.gov/' },
  },
  TX: {
    slug: 'texas',
    agency: { name: 'Texas Department of Housing and Community Affairs (TDHCA)', url: 'https://www.tdhca.texas.gov/' },
    regulator: { name: 'Texas Department of Savings and Mortgage Lending', url: 'https://www.sml.texas.gov/' },
    local: 'Texas has its own complaint notice for mortgage loan originators. It is part of the disclosures below once compliance supplies the approved text.',
  },
  UT: {
    slug: 'utah',
    agency: { name: 'Utah Housing Corporation', url: 'https://utahhousingcorp.org/' },
    regulator: { name: 'Utah Division of Real Estate', url: 'https://realestate.utah.gov/' },
    local: 'Utah borders Nevada.',
  },
  WA: {
    slug: 'washington',
    agency: { name: 'Washington State Housing Finance Commission', url: 'https://www.wshfc.org/' },
    regulator: { name: 'Washington Department of Financial Institutions', url: 'https://dfi.wa.gov/' },
  },
};

export const stateBySlug = (slug) => Object.entries(STATE_INFO).find(([, v]) => v.slug === slug);
export const stateLink = (code) => (STATE_INFO[code] ? `/states/${STATE_INFO[code].slug}` : null);
