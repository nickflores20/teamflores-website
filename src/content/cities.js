// Nevada city pages, under /states/nevada/<city>. Each one is written on its own: no paragraph is shared between two city pages.
// Rules (FACTS.md, 2026-11-28): no loan limits, market stats, rates or dollar figures. Each page has its county, 3 to 5 neighborhoods or
// nearby areas, Nevada's homebuyer programs by name only, 4 local FAQs (src/content/faqs.js) and links to every loan page.
// Only Henderson and Las Vegas name the Henderson office address; every other city page says "Serving <City>."
// Markup is the same as articles.js: [text](/path), [text](sourceKey or https://...), [[VERIFY: WHO: what]].
import { OFFICE } from '../config/office';

const ADDRESS = OFFICE.hasAddress ? `${OFFICE.street}, ${OFFICE.suite}, ${OFFICE.city}, ${OFFICE.region} ${OFFICE.zip}` : 'Henderson, NV';

// Every loan page, linked from every city page (a list of links, not copy).
export const LOAN_LINKS = [
  '[FHA loans](/fha-loans)', '[VA loans](/va-loans)', '[Conventional loans, fixed or adjustable](/conventional-loans)', '[Jumbo loans](/jumbo-loans)',
  '[Refinancing](/refinance)', '[Rate-and-term refinance](/rate-and-term-refinance)', '[VA refinance](/va-refinance)', '[Cash-out refinance](/cash-out-refinance)',
  '[Buying your first home](/first-time-buyer)', '[FHA loans in Nevada](/states/nevada/fha-loans)', '[VA loans in Nevada](/states/nevada/va-loans)',
];

const crumbs = (label) => [{ label: 'Home', to: '/' }, { label: 'Where we lend', to: '/where-we-lend' }, { label: 'Nevada', to: '/states/nevada' }, { label }];

export const CITY_ARTICLES = {
  'henderson-mortgage-loan-officer': {
    h1: 'Henderson, NV mortgage loan officer',
    lead: 'Nick Flores works from an office in Henderson, so this is the city he knows best. He helps Henderson buyers and homeowners compare loans in plain words, from the first call to closing.',
    crumbs: crumbs('Henderson'),
    reviews: { city: 'Henderson', name: 'Henderson' },
    localNotes: '',
    related: [
      { to: '/states/nevada', title: 'Nevada home loans', text: 'The state page: programs, the regulator and every Nevada city Nick serves.' },
      { to: '/states/nevada/las-vegas', title: 'Las Vegas home loans', text: 'The city next door, and the rest of the valley.' },
      { to: '/states/nevada/boulder-city', title: 'Boulder City home loans', text: 'A short drive southeast, past Railroad Pass.' },
    ],
    sections: [
      { h: 'Who can help with a home loan in Henderson?', blocks: [
        `Nick Flores, Division Director at SunnyHill Financial (NMLS #422150; company NMLS #1708856), can. His office is at ${ADDRESS}, so a Henderson buyer can sit down with him across town instead of across the state. [[VERIFY: SUNNYHILL: confirm Henderson is a registered SunnyHill branch on NMLS]]`,
        'He walks through each option side by side with your own numbers, and he tells you what he needs before he needs it. Read more on his [About page](/about).',
      ] },
      { h: 'Which county is Henderson in, and which areas does Nick work in?', blocks: [
        'Henderson is its own city in Clark County, southeast of Las Vegas. Buyers often ask about these parts of town:',
        { list: ['Green Valley, one of the older planned areas of the city.', 'Anthem, in the hills on the south side.', 'Seven Hills, near the I-215.', 'Inspirada, a newer planned community in the southwest.', 'Lake Las Vegas, on the east side around the lake.'] },
        '[[VERIFY: NICK: confirm the Henderson areas you work in]]',
      ] },
      { h: 'Which loans can I ask about for a Henderson home?', blocks: [
        'FHA and VA loans are the two programs Nick helps with most, and SunnyHill also offers fixed-rate, adjustable-rate and jumbo loans. Each has its own guide:',
        { list: LOAN_LINKS },
      ] },
      { h: 'What homebuyer programs does Nevada run?', blocks: [
        'Home Is Possible is run by the Nevada Housing Division. Ask Nick whether it\'s available through SunnyHill for your situation. It has programs for first-time buyers, for buyers who are not first-time, for teachers and for veterans. The [Nevada down payment help page](/states/nevada/down-payment-help) explains how it works; the program sets the rules.',
      ] },
      { h: 'Can I meet Nick at the Henderson office?', blocks: [
        'Yes. Call (702) 497-6370 first so he is there when you arrive. The office card below has directions and a map that loads only when you ask for it. [[VERIFY: NICK: confirm whether visits are by appointment]]',
      ] },
    ],
  },

  'las-vegas-mortgage-loan-officer': {
    h1: 'Las Vegas, NV mortgage loan officer',
    lead: 'Nick Flores helps buyers and homeowners across Las Vegas, from Downtown to Centennial Hills, from his office just over the line in Henderson.',
    crumbs: crumbs('Las Vegas'),
    reviews: { city: 'Las Vegas', name: 'Las Vegas' },
    localNotes: '',
    related: [
      { to: '/states/nevada', title: 'Nevada home loans', text: 'The Nevada page: who licenses loan officers and where else Nick works.' },
      { to: '/states/nevada/henderson', title: 'Henderson home loans', text: 'Where Nick\'s office is.' },
      { to: '/states/nevada/north-las-vegas', title: 'North Las Vegas home loans', text: 'The separate city on the north side of the valley.' },
    ],
    sections: [
      { h: 'Who helps Las Vegas buyers with a mortgage?', blocks: [
        'Nick Flores, a Division Director at SunnyHill Financial, NMLS #422150. SunnyHill Financial, Inc. is NMLS #1708856. He is licensed in Nevada and works with buyers and owners all over the Las Vegas valley.',
        `When you want to meet in person, his office is in Henderson at ${ADDRESS}. Most of the work can also happen by phone and email. [[VERIFY: NICK: confirm you meet Las Vegas clients by phone, email and at the office]]`,
      ] },
      { h: 'Which county and which neighborhoods?', blocks: [
        'Las Vegas is in Clark County. Many homes with a "Las Vegas" mailing address are outside the city limits, in unincorporated Clark County, so the local government can differ from street to street. Areas buyers ask about include:',
        { list: ['Centennial Hills, in the northwest.', 'Downtown Las Vegas, the older core of the city.', 'The Lakes, built around a man-made lake on the west side.', 'Summerlin, the master-planned community on the western edge (it has [its own page](/states/nevada/summerlin)).', 'Spring Valley, in unincorporated Clark County southwest of the Strip.'] },
        '[[VERIFY: NICK: confirm the Las Vegas areas you work in]]',
      ] },
      { h: 'What loans can I compare for a Las Vegas home?', blocks: [
        'Most Las Vegas buyers Nick talks with compare an FHA loan with a conventional one, and veterans add a VA loan to the comparison. Every option has a plain guide:',
        { list: LOAN_LINKS },
      ] },
      { h: 'Is there help with the down payment in Las Vegas?', blocks: [
        'Home Is Possible is run by the Nevada Housing Division. Ask Nick whether it\'s available through SunnyHill for your situation. Its site lists Home Is Possible for first-time buyers, a version with no first-time requirement, Home Is Possible for Teachers, and a page for veterans. Read [down payment help in Nevada](/states/nevada/down-payment-help) first.',
      ] },
    ],
  },

  'summerlin-mortgage-loan-officer': {
    h1: 'Summerlin, NV mortgage loan officer',
    lead: 'Serving Summerlin. Nick Flores helps buyers in the master-planned community on the west side of the Las Vegas valley weigh their loan choices before they make an offer.',
    crumbs: crumbs('Summerlin'),
    reviews: null,
    localNotes: '',
    related: [
      { to: '/states/nevada', title: 'Nevada home loans', text: 'Nevada-wide: the housing agency, the regulator and the city list.' },
      { to: '/states/nevada/las-vegas', title: 'Las Vegas home loans', text: 'The city most of Summerlin sits in.' },
      { to: '/states/nevada/north-las-vegas', title: 'North Las Vegas home loans', text: 'Across the valley to the northeast.' },
    ],
    sections: [
      { h: 'Who can I talk to about a Summerlin home loan?', blocks: [
        'Serving Summerlin, Nick Flores (NMLS #422150) is a Division Director with SunnyHill Financial, Inc. (NMLS #1708856). He is licensed in Nevada and meets Summerlin clients by phone, by email, or at his office in Henderson.',
        'A good first call covers the price range you are looking at, how much cash you want to keep after closing, and how long you plan to stay. From there he lines up the loans that fit.',
      ] },
      { h: 'Where is Summerlin, and what is nearby?', blocks: [
        'Summerlin is a master-planned community, not a city. Most of it is inside the City of Las Vegas, and Summerlin South is in unincorporated Clark County. It is divided into villages, each with its own feel:',
        { list: ['The Ridges, a gated village in the hills.', 'Sun City Summerlin, an age-restricted community for buyers 55 and older.', 'Downtown Summerlin, the shopping and dining center.', 'Summerlin South, the part outside the city limits.', 'Red Rock Canyon National Conservation Area, just to the west.'] },
        '[[VERIFY: NICK: confirm the Summerlin villages you work in]]',
      ] },
      { h: 'Which loans fit a Summerlin purchase?', blocks: [
        'Summerlin has a wide range of homes, so the right loan varies. A larger purchase can call for a jumbo loan, while a first home may fit FHA or a conventional loan. Compare them here:',
        { list: LOAN_LINKS },
      ] },
      { h: 'Do HOAs matter for a Summerlin loan?', blocks: [
        'They do. Summerlin homes belong to a community association, and many villages add their own association too. A lender counts those dues as part of your monthly housing cost, so ask your agent for the dues and the rules early. [[VERIFY: SUNNYHILL: how HOA dues are treated]]',
      ] },
      { h: 'What state programs can a Summerlin buyer look at?', blocks: [
        'Home Is Possible is run by the Nevada Housing Division. Ask Nick whether it\'s available through SunnyHill for your situation. It applies across the state, including Summerlin: there are programs for first-time buyers, repeat buyers, teachers and veterans. The program decides who qualifies; [read how it works](/states/nevada/down-payment-help).',
      ] },
    ],
  },

  'north-las-vegas-mortgage-loan-officer': {
    h1: 'North Las Vegas, NV mortgage loan officer',
    lead: 'Serving North Las Vegas. Nick Flores helps buyers in the city on the north side of the valley, including military families near Nellis Air Force Base who are weighing a VA loan.',
    crumbs: crumbs('North Las Vegas'),
    reviews: null,
    localNotes: '',
    related: [
      { to: '/states/nevada', title: 'Nevada home loans', text: 'Back to Nevada: programs, licensing and every city page.' },
      { to: '/states/nevada/las-vegas', title: 'Las Vegas home loans', text: 'The neighboring city to the south.' },
      { to: '/states/nevada/henderson', title: 'Henderson home loans', text: 'Across the valley, where Nick keeps his office.' },
    ],
    sections: [
      { h: 'Who helps North Las Vegas buyers?', blocks: [
        'Serving North Las Vegas: Nick Flores, Division Director at SunnyHill Financial (NMLS #422150; SunnyHill Financial, Inc. NMLS #1708856). He holds a Nevada mortgage loan originator license and works with North Las Vegas clients by phone and email, or at his Henderson office.',
        'If you are moving here on orders, tell him your report date early. The timeline shapes every step, from the Certificate of Eligibility to closing.',
      ] },
      { h: 'Which county is North Las Vegas in, and which areas?', blocks: [
        'North Las Vegas is a separate city from Las Vegas, with its own city government, in Clark County. Areas buyers ask about:',
        { list: ['Aliante, a planned community on the north end.', 'Eldorado, in the northwest part of the city.', 'Craig Ranch, around the regional park of the same name.', 'Nellis Air Force Base, on the northeast edge of the valley.', 'Centennial Hills, across the line in Las Vegas.'] },
        '[[VERIFY: NICK: confirm the North Las Vegas areas you work in]]',
      ] },
      { h: 'How does a VA loan work near Nellis?', blocks: [
        'A VA loan is a benefit for eligible veterans, service members and certain surviving spouses; VA backs it and a lender makes it. It works the same way in North Las Vegas as anywhere else. Start with [VA loans in Nevada](/states/nevada/va-loans), and if you already own and want to refinance, see [VA refinance](/va-refinance).',
      ] },
      { h: 'Which loans can I compare?', blocks: [
        'VA is only one choice. Many North Las Vegas buyers also look at FHA and conventional loans. Here is every guide:',
        { list: LOAN_LINKS },
      ] },
      { h: 'Which Nevada programs should I know by name?', blocks: [
        'Home Is Possible is run by the Nevada Housing Division. Ask Nick whether it\'s available through SunnyHill for your situation. It has a veterans page alongside its programs for first-time buyers, repeat buyers and teachers; [this page explains the program](/states/nevada/down-payment-help).',
      ] },
    ],
  },

  'reno-nv-mortgage-loan-officer': {
    h1: 'Reno, NV mortgage loan officer',
    lead: 'Serving Reno. Nick Flores helps buyers and homeowners in Reno and the Truckee Meadows by phone, email and video, with the same Nevada license he uses in Las Vegas.',
    crumbs: crumbs('Reno'),
    reviews: null,
    localNotes: '',
    related: [
      { to: '/states/nevada', title: 'Nevada home loans', text: 'The statewide page, from Las Vegas to Washoe County.' },
      { to: '/states/nevada/las-vegas', title: 'Las Vegas home loans', text: 'Another Nevada city Nick serves.' },
      { to: '/states/nevada/henderson', title: 'Henderson home loans', text: 'Where Nick\'s office is, in Southern Nevada.' },
    ],
    sections: [
      { h: 'Can a Southern Nevada loan officer help with a Reno home?', blocks: [
        'Yes. A Nevada mortgage loan originator license covers the whole state, and Nick Flores holds one (NMLS #422150, with SunnyHill Financial, Inc., NMLS #1708856). Serving Reno does not need a Reno office: the application, documents and updates move by phone, email and secure upload.',
        'The appraisal and the title work are done locally, by people who know Washoe County. [[VERIFY: NICK: confirm how you work with Reno clients, including video calls]]',
      ] },
      { h: 'Which county is Reno in, and what areas are close by?', blocks: [
        'Reno is the county seat of Washoe County, in the Truckee Meadows in northern Nevada. Areas buyers ask about include:',
        { list: ['Midtown, south of downtown along Virginia Street.', 'Somersett, a planned community in the northwest hills.', 'Caughlin Ranch, in the southwest.', 'South Meadows, along the south end of the city.', 'Sparks, the separate city just to the east.'] },
        '[[VERIFY: NICK: confirm the Reno areas you work in]]',
      ] },
      { h: 'What loans can a Reno buyer compare?', blocks: [
        'The programs are the same across Nevada; only the county details change. Every option is explained here:',
        { list: LOAN_LINKS },
      ] },
      { h: 'Does Home Is Possible cover Washoe County?', blocks: [
        'Home Is Possible is run by the Nevada Housing Division. Ask Nick whether it\'s available through SunnyHill for your situation. Its site names programs for first-time buyers, repeat buyers, teachers and veterans. Check the program\'s own pages for Washoe County details, and see [how the program works](/states/nevada/down-payment-help).',
      ] },
    ],
  },

  'boulder-city-mortgage-loan-officer': {
    h1: 'Boulder City, NV mortgage loan officer',
    lead: 'Serving Boulder City. Nick Flores helps buyers in the small city near Lake Mead and Hoover Dam, where older homes and a limited supply of new ones shape the search.',
    crumbs: crumbs('Boulder City'),
    reviews: null,
    localNotes: '',
    related: [
      { to: '/states/nevada', title: 'Nevada home loans', text: 'All of Nevada: state programs, the license regulator and other cities.' },
      { to: '/states/nevada/henderson', title: 'Henderson home loans', text: 'The nearest city, and where Nick\'s office is.' },
      { to: '/states/nevada/las-vegas', title: 'Las Vegas home loans', text: 'Across the valley to the northwest.' },
    ],
    sections: [
      { h: 'Who can help with a Boulder City home loan?', blocks: [
        'Serving Boulder City: Nick Flores, Division Director at SunnyHill Financial, NMLS #422150 (company NMLS #1708856). His office is in Henderson, the next city up US 93, and he also works by phone and email.',
        'Because the city limits new building, many of the homes for sale here are older ones, so it helps to know early which loan you will use and what its appraisal checks.',
      ] },
      { h: 'Which county, and what is around Boulder City?', blocks: [
        'Boulder City is in Clark County, southeast of Henderson. The city controls how much new housing is built under its growth control ordinance. Nearby:',
        { list: ['The historic downtown, built when Hoover Dam was going up.', 'Lake Mead National Recreation Area, on the city\'s eastern edge.', 'Hoover Dam, a short drive east.', 'Railroad Pass, the gap toward Henderson.'] },
        '[[VERIFY: NICK: confirm the Boulder City areas you work in]]',
      ] },
      { h: 'Do older homes change the loan?', blocks: [
        'They can. An FHA or VA appraisal checks the home against the program\'s property standards as well as its value, and older homes are more likely to need a repair first. Tell your agent early which loan you plan to use. The [FHA guide](/fha-loans) and the [VA guide](/va-loans) explain the standards.',
      ] },
      { h: 'Which loans can I look at?', blocks: [
        'Every loan Nick offers has a plain guide:',
        { list: LOAN_LINKS },
      ] },
      { h: 'What Nevada homebuyer programs are there?', blocks: [
        'Home Is Possible is run by the Nevada Housing Division. Ask Nick whether it\'s available through SunnyHill for your situation. The division names four programs: first-time buyers, buyers who are not first-time, teachers, and veterans; [see how it works](/states/nevada/down-payment-help).',
      ] },
    ],
  },
};
