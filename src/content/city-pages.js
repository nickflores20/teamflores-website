// City pages outside Nevada, under /states/<state>/<city> (the Nevada city pages are in cities.js and keep their own template).
// Rules (FACTS.md and the city brief, 2026-11-30): every page is written on its own, and scripts/check-city-copy.mjs fails the build when two
// city pages share a sentence longer than 12 words. No loan limits, prices, market stats, rates or dollar figures. Each page names its county,
// 4 to 6 real neighborhoods or nearby areas, the state's homebuyer programs by their real names (linked to the official agency), the loans Nick
// offers, 4 local questions in plain text, 2 nearby city pages and the state page. Nick's office is in Henderson, NV, so every page here says
// "Serving <City>" and shows no local street address.
// Markup is the same as articles.js: [text](/path), [text](https://...), [[VERIFY: WHO: what]].

// The state homebuyer programs, by their real names, each linked to the agency that runs it.
const AZ_PROGRAMS = '[HOME+PLUS](https://homeplusaz.com/) is Arizona\'s statewide homebuyer program. The Arizona Industrial Development Authority runs it. The [Arizona Department of Housing](https://housing.az.gov/) lists more help.';
const CA_PROGRAMS = '[CalHFA](https://www.calhfa.ca.gov/homebuyer/programs/) is the California Housing Finance Agency. Its programs include the [MyHome Assistance Program](https://www.calhfa.ca.gov/homebuyer/programs/myhome.htm) and Dream For All.';

export const CITY_PAGES = {
  // ───────────── Arizona ─────────────
  'az-phoenix': {
    code: 'AZ', slug: 'phoenix', name: 'Phoenix', county: 'Maricopa County', photo: 'city-az-phoenix',
    description: 'Home loans in Phoenix, AZ: FHA, VA, conventional and jumbo loans, HOME+PLUS and refinancing, explained by Nick Flores, NMLS 422150.',
    lead: 'Serving Phoenix. Nick Flores helps buyers and owners across the state capital compare their loan choices in plain words, by phone and email.',
    intro: [
      'Phoenix is a big city made of very different parts, from century-old bungalows near downtown to newer tract homes on the edges of the valley. The right loan often depends on which of those you are buying.',
      'If you already own here, a refinance can change your term or move you off an adjustable rate. Nick walks through what it costs and how long it takes to pay off before you decide.',
    ],
    areasLead: 'Phoenix is the seat of Maricopa County. Buyers often ask about these parts of the city:',
    areas: ['Arcadia, below Camelback Mountain on the east side.', 'Ahwatukee Foothills, south of South Mountain Park.', 'Desert Ridge, in the far north near Loop 101.', 'Laveen, the southwest village with newer subdivisions.', 'The Willo Historic District, with older homes near downtown.'],
    programs: `${AZ_PROGRAMS} Maricopa County buyers can also ask about Home in Five Advantage, a program from the county's industrial development authorities.`,
    loansLead: 'FHA and conventional loans come up most with Phoenix buyers, and veterans should add VA to the list. Each loan has its own guide:',
    faqs: [
      { q: 'Does it matter if a Phoenix home has a pool?', a: 'It can. An appraiser looks at the pool\'s condition, and an FHA or VA appraisal also checks it for safety. Tell Nick early if the home you want has one, so nothing surprises you during the appraisal.' },
      { q: 'Is a Phoenix mailing address always inside the city?', a: 'Not always. Some addresses that say Phoenix sit in unincorporated Maricopa County or another town, which can change who provides services and how property taxes are billed. Your title company confirms it.' },
      { q: 'Can I buy in Phoenix while I still live out of state?', a: 'Yes. The application, documents and updates all move by phone, email and secure upload. You will still want a local agent and a local home inspector.' },
      { q: 'Should I refinance my Phoenix home now?', a: 'Only if the numbers work for you. Nick compares your current loan with a new one, including the closing costs and how many months it would take to earn them back.' },
    ],
    near: ['az-scottsdale', 'az-mesa'],
    learn: 'fha-vs-va-vs-conventional',
  },

  'az-scottsdale': {
    code: 'AZ', slug: 'scottsdale', name: 'Scottsdale', county: 'Maricopa County', photo: 'city-az-scottsdale',
    description: 'Buying or refinancing in Scottsdale, AZ? Nick Flores explains jumbo, conventional and VA loans, HOA dues and Arizona programs.',
    lead: 'Serving Scottsdale. Nick Flores helps buyers weigh jumbo and conventional loans for homes from Old Town to the McDowell Mountains.',
    intro: [
      'Scottsdale homes range from condos near the arts district to large lots in the north, so a single buyer may look at very different loans. A larger purchase can call for a jumbo loan, which has its own rules.',
      'Owners here often ask about a cash-out refinance for a remodel. Nick explains the risks first, because the new loan is secured by your home.',
    ],
    areasLead: 'Scottsdale is in Maricopa County, east of Phoenix. Areas buyers ask about:',
    areas: ['Old Town Scottsdale, the walkable center with the arts district.', 'McCormick Ranch, a planned community with lakes and paths.', 'Gainey Ranch, a gated community built around a golf club.', 'DC Ranch, in the north near the McDowell Mountains.', 'The McDowell Sonoran Preserve, the desert open space along the city\'s north and east.'],
    programs: `${AZ_PROGRAMS} Some programs set limits on price or income, so ask whether one fits a Scottsdale purchase before you count on it.`,
    loansLead: 'Many Scottsdale purchases start with a jumbo or conventional comparison. Every loan Nick offers is listed here:',
    faqs: [
      { q: 'When does a Scottsdale home need a jumbo loan?', a: 'When the loan amount is above the conforming limit for Maricopa County. Nick checks the current limit for your county and tells you which side of it your loan falls on.' },
      { q: 'How do HOA dues affect a Scottsdale loan?', a: 'A lender counts the dues as part of your monthly housing cost. Many Scottsdale communities have a master association and a smaller one, so ask your agent for both.' },
      { q: 'Can I buy a second home in Scottsdale?', a: 'Often, yes. A second home has its own loan rules, which differ from those for a primary home or a rental. Tell Nick how you plan to use the home so he compares the right options.' },
      { q: 'Does a casita or guest house change the appraisal?', a: 'It can. The appraiser decides how a separate living space counts toward the value. Ask about it early if the home you like has one.' },
    ],
    near: ['az-phoenix', 'az-mesa'],
    learn: 'how-much-house-can-i-afford',
  },

  'az-mesa': {
    code: 'AZ', slug: 'mesa', name: 'Mesa', county: 'Maricopa County', photo: 'city-az-mesa',
    description: 'Home loans in Mesa, AZ, from Downtown Mesa to Eastmark: FHA, VA and conventional loans and Arizona help for buyers. From Nick Flores.',
    lead: 'Serving Mesa. Nick Flores helps first-time buyers and longtime owners in the East Valley compare loans before they sign anything.',
    intro: [
      'Mesa is one of the largest cities in Arizona, and it mixes established neighborhoods west of Loop 101 with new master-planned communities farther east. First-time buyers here often weigh FHA against a conventional loan.',
      'For owners, a rate-and-term refinance can shorten the loan or swap an adjustable rate for a fixed one. Nick shows the break-even month so you can judge it yourself.',
    ],
    areasLead: 'Mesa is in Maricopa County, in the East Valley. Areas buyers ask about include:',
    areas: ['Downtown Mesa, along Main Street and the light rail.', 'Dobson Ranch, a planned community in west Mesa.', 'Las Sendas, in the foothills of the Usery Mountains.', 'Eastmark, a newer community in southeast Mesa.', 'The Salt River and Red Mountain, at the city\'s northeast edge.'],
    programs: `${AZ_PROGRAMS} Home in Five Advantage, from the Maricopa County industrial development authorities, is another name to ask about.`,
    loansLead: 'These are the loans Nick offers to Mesa buyers and owners, each with a plain guide:',
    faqs: [
      { q: 'Is Mesa a good place for a first home?', a: 'Nick cannot tell you where to buy, but he can show you what each loan needs. Mesa has older homes and new builds, and the loan you choose can affect which ones fit.' },
      { q: 'Do new-build communities in east Mesa affect the loan?', a: 'They can. A builder may offer its own lender, and some communities add special district taxes or association dues. Compare the full monthly cost before you choose.' },
      { q: 'Can retirees in Mesa get a mortgage?', a: 'Yes. Retirement income, pensions and Social Security can count when they are documented. Bring your award letters and statements to the first call.' },
      { q: 'How long does a Mesa purchase usually take to close?', a: 'It depends on the loan, the appraisal and how quickly documents come in. Nick gives you a list of what he needs up front, which keeps the timeline moving.' },
    ],
    near: ['az-gilbert', 'az-chandler'],
    learn: 'first-time-homebuyer-steps',
  },

  'az-tucson': {
    code: 'AZ', slug: 'tucson', name: 'Tucson', county: 'Pima County', photo: 'city-az-tucson',
    description: 'Home loans in Tucson, AZ and Pima County, including VA loans near Davis-Monthan Air Force Base. Plain answers from Nick Flores, NMLS 422150.',
    lead: 'Serving Tucson. Nick Flores helps buyers in Pima County, including military families at Davis-Monthan Air Force Base, by phone and email.',
    intro: [
      'Tucson sits in a desert basin ringed by mountain ranges, two hours south of Phoenix. Many homes here are older adobe or block construction, and that can matter for an appraisal.',
      'Veterans and service members at Davis-Monthan often compare a VA loan with FHA. Nick lays both out with your own numbers, and he asks about your report date early.',
    ],
    areasLead: 'Tucson is the seat of Pima County. Nearby areas buyers ask about:',
    areas: ['Sam Hughes, the historic neighborhood next to the University of Arizona.', 'Armory Park, one of the older districts south of downtown.', 'The Catalina Foothills, in unincorporated Pima County to the north.', 'Rita Ranch, on the southeast side near Davis-Monthan.', 'Oro Valley and Marana, separate towns northwest of the city.'],
    programs: `${AZ_PROGRAMS} Pima County and the City of Tucson have also run local programs through their industrial development authorities. [[VERIFY: NICK: which Tucson programs are open now]]`,
    loansLead: 'VA, FHA and conventional loans are all available to Tucson buyers. Read each guide here:',
    faqs: [
      { q: 'How does a VA loan work near Davis-Monthan?', a: 'The same way it works anywhere: VA backs the loan and a lender makes it, for eligible veterans, service members and some surviving spouses. Your first step is the Certificate of Eligibility.' },
      { q: 'Do older adobe homes cause appraisal problems?', a: 'They can need extra attention. An appraiser looks at the roof, the walls and any repairs, and FHA and VA appraisals also check the property standards for those programs.' },
      { q: 'Is the Catalina Foothills part of Tucson?', a: 'No. Most of the Catalina Foothills is unincorporated Pima County, so city services and taxes can differ from those inside Tucson. Your title company confirms the details.' },
      { q: 'Can students or university staff buy in Tucson?', a: 'Anyone who qualifies can apply. A lender looks at steady income, so a new job or a contract role may need extra documents. Ask Nick what yours would need.' },
    ],
    near: ['az-chandler', 'az-phoenix'],
    learn: 'va-loan-basics',
  },

  'az-chandler': {
    code: 'AZ', slug: 'chandler', name: 'Chandler', county: 'Maricopa County', photo: 'city-az-chandler',
    description: 'Home loans in Chandler, AZ: conventional, FHA and VA loans, refinancing and Arizona help for buyers. Explained by Nick Flores of SunnyHill Financial.',
    lead: 'Serving Chandler. Nick Flores helps families and tech workers in the southeast Valley compare purchase and refinance options.',
    intro: [
      'Chandler grew quickly around its tech employers, so many homes date from the last few decades and sit in planned neighborhoods with associations. Buyers here often relocate for work and need a clear timeline.',
      'If you bought in Chandler a few years ago, you may be asking whether to refinance or tap your equity. Nick compares those choices with the loan you already have.',
    ],
    areasLead: 'Chandler is in Maricopa County, south of Tempe. Buyers ask about these areas:',
    areas: ['Downtown Chandler, around the historic square.', 'Ocotillo, a lake community in the south.', 'Fulton Ranch, in the southeast of the city.', 'Sun Groves, with homes near Loop 202.', 'Sun Lakes, an age-restricted community just to the south.'],
    programs: `${AZ_PROGRAMS} Home in Five Advantage, run by the Maricopa County industrial development authorities, may also apply to a Chandler home.`,
    loansLead: 'Chandler buyers and owners can read about every loan Nick offers:',
    faqs: [
      { q: 'I am relocating to Chandler for a job. Can I start before I move?', a: 'Yes. You can start the application from anywhere. An offer letter for the new job helps, so have it ready when you call.' },
      { q: 'Does Chandler have many HOA communities?', a: 'Many neighborhoods here have one. A lender counts the dues as part of your housing cost, so get the amount from your agent before you compare loans.' },
      { q: 'Should I refinance or take cash out of my Chandler home?', a: 'They do different jobs. A rate-and-term refinance changes the loan itself, while a cash-out refinance borrows more against the home. Nick explains which one matches your goal.' },
      { q: 'Is Sun Lakes part of Chandler?', a: 'No. Sun Lakes is an unincorporated, age-restricted community in Maricopa County next to Chandler. It has its own rules for who can live there.' },
    ],
    near: ['az-gilbert', 'az-mesa'],
    learn: 'should-i-refinance',
  },

  'az-gilbert': {
    code: 'AZ', slug: 'gilbert', name: 'Gilbert', county: 'Maricopa County', photo: 'city-az-gilbert',
    description: 'Buying or refinancing in Gilbert, AZ? Nick Flores explains FHA, VA and conventional loans, home equity and Arizona programs for the town.',
    lead: 'Serving Gilbert. Nick Flores helps growing families in the town compare loans for a first home, a bigger home or a refinance.',
    intro: [
      'Gilbert is a town, not a city, and most of its neighborhoods were built as planned communities. Buyers moving up from a starter home often have equity to use toward the next one.',
      'Nick can show what your current home could put toward a down payment, and which loan fits once you know that number.',
    ],
    areasLead: 'Gilbert is in Maricopa County, between Mesa and Chandler. Areas buyers ask about:',
    areas: ['The Heritage District, the town\'s original downtown.', 'Agritopia, a neighborhood built around an urban farm.', 'Val Vista Lakes, with homes around man-made lakes.', 'Power Ranch, in the southeast of town.', 'Seville, a golf community in the far south.'],
    programs: `${AZ_PROGRAMS} Gilbert buyers can also ask about Home in Five Advantage from the Maricopa County industrial development authorities.`,
    loansLead: 'Every loan Nick offers in Gilbert has a plain guide:',
    faqs: [
      { q: 'How does selling my old home help me buy in Gilbert?', a: 'The equity you take from the sale can go toward the new down payment. If the sale closes after the purchase, ask Nick how lenders treat that timing.' },
      { q: 'Is Gilbert a town or a city?', a: 'It is a town, the Town of Gilbert, even though it is as large as many cities. That does not change how a mortgage works.' },
      { q: 'Can I use a VA loan in Gilbert?', a: 'Yes, if you are eligible. VA loans work for homes in planned communities, and the appraiser checks the home against VA property standards.' },
      { q: 'Do I need a bigger loan for a larger Gilbert home?', a: 'Sometimes. If the loan amount is above the county\'s conforming limit, it becomes a jumbo loan with its own rules. Nick checks this for your price range.' },
    ],
    near: ['az-chandler', 'az-mesa'],
    learn: 'how-home-equity-works',
  },

  // ───────────── California ─────────────
  'ca-los-angeles': {
    code: 'CA', slug: 'los-angeles', name: 'Los Angeles', county: 'Los Angeles County', photo: 'city-ca-los-angeles',
    description: 'Home loans in Los Angeles, CA: jumbo, conventional, FHA and VA loans, CalHFA programs and refinancing. Plain answers from Nick Flores.',
    lead: 'Serving Los Angeles. Nick Flores helps buyers and owners across the city compare loans, from condos near downtown to homes in the Valley.',
    intro: [
      'Los Angeles is a city of neighborhoods, each with its own mix of condos, duplexes and single-family homes. Many purchases here involve a jumbo loan or a large down payment, so it helps to plan early.',
      'Owners in Los Angeles who have built equity may be weighing a refinance or a cash-out. Nick explains the costs and the risks of each before you apply.',
    ],
    areasLead: 'The City of Los Angeles is in Los Angeles County, alongside many separate cities. Neighborhoods buyers ask about:',
    areas: ['Silver Lake, in the hills northwest of downtown.', 'Highland Park, in Northeast Los Angeles.', 'Eagle Rock, next to Highland Park and Glendale.', 'Westchester, near the coast by LAX.', 'Sherman Oaks, in the San Fernando Valley.'],
    programs: `${CA_PROGRAMS} Each program sets who qualifies, and some require a homebuyer education class first.`,
    loansLead: 'Jumbo and conventional loans are common here, and FHA and VA are options too. Read about each:',
    faqs: [
      { q: 'Is my home in the City of Los Angeles or another city?', a: 'Check the property records. Places like Santa Monica, Culver City and Glendale are separate cities inside Los Angeles County, even though they share the area.' },
      { q: 'Can I buy a duplex in Los Angeles and live in one unit?', a: 'Often, yes. FHA, VA and conventional loans can cover a two to four unit home you live in. Rent from the other unit may help you qualify, with the right documents.' },
      { q: 'Do I need earthquake insurance for a Los Angeles loan?', a: 'Lenders require homeowners insurance. Earthquake coverage is a separate policy. Ask your insurance agent what makes sense for the home you are buying.' },
      { q: 'What is a jumbo loan, and will I need one?', a: 'A jumbo loan is a mortgage above the conforming loan limit for the county. Nick checks the current Los Angeles County limit against your loan amount.' },
    ],
    near: ['ca-irvine', 'ca-san-diego'],
    learn: 'how-much-house-can-i-afford',
  },

  'ca-san-diego': {
    code: 'CA', slug: 'san-diego', name: 'San Diego', county: 'San Diego County', photo: 'city-ca-san-diego',
    description: 'Home loans in San Diego, CA, including VA loans for Navy and Marine families. CalHFA programs and every loan explained by Nick Flores.',
    lead: 'Serving San Diego. Nick Flores helps military families and civilian buyers around the bay compare VA, FHA, conventional and jumbo loans.',
    intro: [
      'San Diego has one of the largest military communities in the country, so many buyers here are on orders. A VA loan is often the first loan they compare.',
      'Civilian buyers look at FHA, conventional and jumbo loans, depending on the neighborhood. Nick puts your choices side by side, using your own figures.',
    ],
    areasLead: 'San Diego is the seat of San Diego County. Areas buyers ask about include:',
    areas: ['North Park, east of Balboa Park.', 'Clairemont, a mid-century neighborhood north of Mission Bay.', 'Point Loma, on the peninsula west of the bay.', 'Mira Mesa, in the north near the Miramar air station.', 'La Jolla, the coastal community in the northwest of the city.'],
    programs: `${CA_PROGRAMS} San Diego buyers who served can combine some state programs with a VA loan; the program decides.`,
    loansLead: 'Every loan Nick offers in San Diego, starting with VA, has its own guide:',
    faqs: [
      { q: 'I just got orders to San Diego. When should I call?', a: 'As early as you can. Tell Nick your report date, and he will plan the Certificate of Eligibility, the appraisal and closing around it.' },
      { q: 'Can I keep my home elsewhere and still use a VA loan here?', a: 'Sometimes. It depends on your remaining entitlement. Nick can look at your Certificate of Eligibility and explain what is left.' },
      { q: 'Does a condo near the coast need special approval?', a: 'For an FHA or VA loan, the condo project may need to be approved by that program. Ask your agent for the project name so it can be checked early.' },
      { q: 'Is La Jolla part of the City of San Diego?', a: 'Yes. La Jolla is a community within the City of San Diego, not a separate city, even though many people think of it as its own town.' },
    ],
    near: ['ca-irvine', 'ca-los-angeles'],
    learn: 'va-loan-basics',
  },

  'ca-san-francisco': {
    code: 'CA', slug: 'san-francisco', name: 'San Francisco', county: 'City and County of San Francisco', photo: 'city-ca-san-francisco',
    description: 'Home loans in San Francisco, CA: jumbo and conventional loans, condos, CalHFA programs and refinancing, explained by Nick Flores.',
    lead: 'Serving San Francisco. Nick Flores helps buyers in the city compare jumbo and conventional loans for condos, flats and single-family homes.',
    intro: [
      'San Francisco has more condos and multi-unit buildings than most cities, and each type of property can change which loans fit. A jumbo loan is common here.',
      'SunnyHill Financial\'s main office is in San Francisco, though Nick works from Henderson, Nevada. He works with San Francisco clients by phone, email and video.',
    ],
    areasLead: 'San Francisco is a consolidated city and county: the City and County of San Francisco. Neighborhoods buyers ask about:',
    areas: ['The Sunset District, west of Golden Gate Park.', 'The Richmond District, north of the park.', 'Noe Valley, south of the Castro.', 'Bernal Heights, on the hill south of the Mission.', 'The Excelsior, in the southern part of the city.'],
    programs: `${CA_PROGRAMS} The city runs its own programs too; check the program's rules before you plan on one.`,
    loansLead: 'Here is every loan Nick offers for a San Francisco home:',
    faqs: [
      { q: 'Can I get a loan for a tenancy-in-common unit?', a: 'A tenancy in common is owned differently from a condo, and fewer lenders offer loans for it. Ask Nick early whether one is available for the unit you like.' },
      { q: 'Does an FHA loan work for a San Francisco condo?', a: 'Only if the condo project is approved for FHA, or the unit qualifies another way. Many buyers here use a conventional or jumbo loan instead.' },
      { q: 'Is San Francisco a city or a county?', a: 'Both. It is the only consolidated city and county in California, so one government handles both roles.' },
      { q: 'Can I meet Nick in person in San Francisco?', a: 'Nick works from Henderson, Nevada. Most of the work happens by phone, email and video, with documents uploaded securely.' },
    ],
    near: ['ca-san-jose', 'ca-sacramento'],
    learn: 'fha-vs-va-vs-conventional',
  },

  'ca-san-jose': {
    code: 'CA', slug: 'san-jose', name: 'San Jose', county: 'Santa Clara County', photo: 'city-ca-san-jose',
    description: 'Home loans in San Jose, CA and Santa Clara County: jumbo loans, refinancing and CalHFA programs for Silicon Valley buyers. From Nick Flores.',
    lead: 'Serving San Jose. Nick Flores helps Silicon Valley buyers and owners sort through jumbo loans, refinancing and income from stock.',
    intro: [
      'San Jose is the largest city in Silicon Valley, and many buyers here are paid partly in stock or bonuses. That kind of income can count, but it needs the right documents.',
      'Owners who have held their homes for years may be thinking about a refinance. Nick runs the numbers on your current loan before suggesting anything.',
    ],
    areasLead: 'San Jose is the seat of Santa Clara County. Areas buyers ask about include:',
    areas: ['Willow Glen, with tree-lined streets southwest of downtown.', 'The Rose Garden, near the Municipal Rose Garden.', 'Almaden Valley, in the south of the city.', 'Evergreen, in the eastern foothills.', 'Berryessa, in the northeast.'],
    programs: `${CA_PROGRAMS} Santa Clara County buyers should check each program's price and income rules first.`,
    loansLead: 'San Jose buyers and owners can compare every loan Nick offers:',
    faqs: [
      { q: 'Can stock income from my job help me qualify?', a: 'It can, when it has a history and is likely to continue. Lenders usually want to see past vesting and statements. Ask Nick what yours would need.' },
      { q: 'Do I need a jumbo loan in San Jose?', a: 'It depends on the loan amount and the conforming limit for Santa Clara County. Nick checks the current limit for you.' },
      { q: 'Is Willow Glen a separate city?', a: 'No. Willow Glen is a neighborhood of San Jose. It was its own town until the 1930s, which is why it has its own downtown.' },
      { q: 'I am moving to San Jose for a tech job. Can I start now?', a: 'Yes. A signed offer letter can help, and you can apply before you arrive. Tell Nick your start date.' },
    ],
    near: ['ca-san-francisco', 'ca-sacramento'],
    learn: 'should-i-refinance',
  },

  'ca-sacramento': {
    code: 'CA', slug: 'sacramento', name: 'Sacramento', county: 'Sacramento County', photo: 'city-ca-sacramento',
    description: 'Home loans in Sacramento, CA, the state capital: FHA, VA and conventional loans, CalHFA programs and first-home steps from Nick Flores.',
    lead: 'Serving Sacramento. Nick Flores helps first-time buyers and state workers in the capital compare FHA, conventional and VA loans.',
    intro: [
      'Sacramento draws many first-time buyers, including state employees and people moving inland from the Bay Area. The first question is usually how much to put down.',
      'Nick explains how FHA and conventional loans treat a smaller down payment, and when state help is worth asking about.',
    ],
    areasLead: 'Sacramento is the state capital and the seat of Sacramento County. Neighborhoods buyers ask about:',
    areas: ['Land Park, around William Land Park.', 'East Sacramento, near McKinley Park.', 'Midtown, the walkable grid east of downtown.', 'Natomas, in the north of the city.', 'The Pocket and Greenhaven, along the river in the south.'],
    programs: `${CA_PROGRAMS} Those programs can be a good fit for a first home in Sacramento; the agency sets the rules.`,
    loansLead: 'All of the loans Nick offers in Sacramento are below, each with a guide:',
    faqs: [
      { q: 'Can I use CalHFA help with an FHA loan in Sacramento?', a: 'Some CalHFA programs pair with FHA first mortgages. The agency decides which combinations are allowed, and a participating lender has to offer them.' },
      { q: 'I work for the state. Does my income count the usual way?', a: 'State salaries count like any other steady job. Bring recent pay stubs and your W-2s to the first call.' },
      { q: 'Does flood risk matter for a Sacramento home?', a: 'It can. Parts of the area are in flood zones, and a lender may require flood insurance. Your agent or insurer can check the flood map for the address.' },
      { q: 'Is West Sacramento part of Sacramento?', a: 'No. West Sacramento is a separate city across the river, in Yolo County.' },
    ],
    near: ['ca-san-francisco', 'ca-san-jose'],
    learn: 'first-time-homebuyer-steps',
  },

  'ca-irvine': {
    code: 'CA', slug: 'irvine', name: 'Irvine', county: 'Orange County', photo: 'city-ca-irvine',
    description: 'Buying in Irvine, CA? Nick Flores explains jumbo and conventional loans, Mello-Roos, HOA dues and CalHFA programs for Orange County homes.',
    lead: 'Serving Irvine. Nick Flores helps buyers in Orange County\'s planned city understand jumbo loans, HOA dues and Mello-Roos before they offer.',
    intro: [
      'Irvine was built as a planned city, with villages laid out around parks, schools and paths. Newer villages often carry special taxes and association dues.',
      'Those monthly costs count toward what you can borrow, so Nick includes them from the first conversation.',
    ],
    areasLead: 'Irvine is in Orange County, south of Tustin. Villages buyers ask about include:',
    areas: ['Woodbridge, around its two lakes.', 'Northwood, in the north of the city.', 'Turtle Rock, in the hills near the university.', 'Quail Hill, along the I-405.', 'The Great Park Neighborhoods, around the Orange County Great Park.'],
    programs: `${CA_PROGRAMS} Orange County homes can be above some program limits; ask before you plan on one.`,
    loansLead: 'Here are the loans Nick offers for an Irvine home, each explained:',
    faqs: [
      { q: 'What is Mello-Roos, and does it affect my Irvine loan?', a: 'Mello-Roos is a special tax that some communities use to pay for roads, schools and parks. A lender counts it in your monthly cost. Your agent can find out whether a home has one.' },
      { q: 'Do Irvine HOAs change what I can borrow?', a: 'Yes. Association dues are part of your monthly housing cost. Some villages have a master association and a smaller one too.' },
      { q: 'Can parents help with an Irvine down payment?', a: 'Gift funds from family are allowed on many loans, with a gift letter and proof of where the money came from. Ask Nick what your loan needs.' },
      { q: 'Is there a loan for university staff in Irvine?', a: 'Some employers have their own housing programs. Nick can tell you which loans he offers, and you can ask your employer about theirs.' },
    ],
    near: ['ca-los-angeles', 'ca-san-diego'],
    learn: 'how-much-house-can-i-afford',
  },
};

// The Nevada city pages (cities.js) carry a photo too, and appear in the Nevada "Cities we serve" grid.
export const NV_CITY_PHOTO = {
  'henderson-mortgage-loan-officer': 'city-nv-henderson',
  'las-vegas-mortgage-loan-officer': 'city-nv-las-vegas',
  'summerlin-mortgage-loan-officer': 'city-nv-summerlin',
  'north-las-vegas-mortgage-loan-officer': 'city-nv-north-las-vegas',
  'reno-nv-mortgage-loan-officer': 'city-nv-reno',
  'boulder-city-mortgage-loan-officer': 'city-nv-boulder-city',
};
const NV_GRID = [
  ['henderson', 'Henderson'], ['las-vegas', 'Las Vegas'], ['summerlin', 'Summerlin'],
  ['north-las-vegas', 'North Las Vegas'], ['reno', 'Reno'], ['boulder-city', 'Boulder City'],
].map(([s, n]) => ({ to: `/states/nevada/${s}`, name: n, photo: `city-nv-${s}` }));

export const STATE_SLUG = { AZ: 'arizona', CA: 'california', FL: 'florida', NV: 'nevada', TX: 'texas' };
export const cityPath = (key) => `/states/${STATE_SLUG[CITY_PAGES[key].code]}/${CITY_PAGES[key].slug}`;

// "Cities we serve" on each state page that has city pages: photo cards, in the order written above.
export const cityGrid = (code) => (code === 'NV' ? NV_GRID
  : Object.entries(CITY_PAGES).filter(([, c]) => c.code === code).map(([k, c]) => ({ to: cityPath(k), name: c.name, photo: c.photo })));
