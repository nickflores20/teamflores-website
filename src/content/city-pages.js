// City pages outside Nevada, under /states/<state>/<city> (the Nevada city pages are in cities.js and keep their own template).
// Rules (FACTS.md and the city brief, 2026-11-30): every page is written on its own, and scripts/check-city-copy.mjs fails the build when two
// city pages share a sentence longer than 12 words. No loan limits, prices, market stats, rates or dollar figures. Each page names its county,
// 4 to 6 real neighborhoods or nearby areas, the state's homebuyer programs by their real names (linked to the official agency), the loans Nick
// offers, 4 local questions in plain text, 2 nearby city pages and the state page. Nick's office is in Henderson, NV, so every page here says
// "Serving <City>" and shows no local street address.
// Markup is the same as articles.js: [text](/path), [text](https://...), [[VERIFY: WHO: what]].

// Program names come from state-info.js (programList), shown with the wording: '<Program> is run by <agency>. Ask Nick whether it's
// available through SunnyHill for your situation.' Nothing here may say or imply that Nick or SunnyHill offers a program.
// Maricopa County pages add Home in Five Advantage.
const HOME_IN_FIVE = { name: 'Home in Five Advantage', by: 'the Industrial Development Authority of Maricopa County', url: 'https://homein5advantage.com/' };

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
    extraPrograms: [HOME_IN_FIVE],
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
    extraPrograms: [HOME_IN_FIVE], programsNote: 'Some programs set limits on price or income, so ask whether one fits a Scottsdale purchase before you count on it.',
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
    extraPrograms: [HOME_IN_FIVE],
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
    programsNote: 'Pima County and the City of Tucson have also run local programs through their industrial development authorities. [[VERIFY: NICK: which Tucson programs are open now]]',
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
    extraPrograms: [HOME_IN_FIVE],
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
    extraPrograms: [HOME_IN_FIVE],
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
    programsNote: 'Each program sets who qualifies, and some require a homebuyer education class first.',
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
    programsNote: 'San Diego buyers who served can combine some state programs with a VA loan; the program decides.',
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
    programsNote: "The city runs its own programs too; check the program's rules before you plan on one.",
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
    programsNote: "Santa Clara County buyers should check each program's price and income rules first.",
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
    programsNote: 'Those programs can be a good fit for a first home in Sacramento; the agency sets the rules.',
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
    programsNote: 'Orange County homes can be above some program limits; ask before you plan on one.',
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

  // ───────────── Florida ─────────────
  'fl-miami': {
    code: 'FL', slug: 'miami', name: 'Miami', county: 'Miami-Dade County', photo: 'city-fl-miami',
    description: 'Home loans in Miami, FL: condos, flood and wind insurance, FHA, VA, conventional and jumbo loans, and Florida Housing programs. From Nick Flores.',
    lead: 'Serving Miami. Nick Flores helps buyers in Miami-Dade compare loans for condos, townhomes and houses, with insurance costs counted from the start.',
    intro: [
      'A large share of Miami homes are condos, and a condo loan depends on the building as much as on the buyer. The association\'s finances and inspections can decide which loans are open to you.',
      'Insurance matters here too. Windstorm and flood coverage are part of the monthly cost a lender looks at, so Nick asks for quotes early.',
    ],
    areasLead: 'Miami is the seat of Miami-Dade County. Neighborhoods buyers ask about:',
    areas: ['Brickell, the high-rise district south of the Miami River.', 'Coconut Grove, along Biscayne Bay.', 'Little Havana, west of downtown.', 'Edgewater, on the bay north of downtown.', 'Kendall, in unincorporated Miami-Dade to the southwest.'],
    programsNote: "Miami buyers can ask about these by name and check each one's rules with the agency.",
    loansLead: 'Every loan Nick offers for a Miami home, with a guide for each:',
    faqs: [
      { q: 'Why does the condo building matter for my Miami loan?', a: 'Lenders review the building, not just the unit: its budget, its reserves and any open repairs. Some loans are not available in buildings that fall short. Ask for the association documents early.' },
      { q: 'What are milestone inspections for Florida condos?', a: 'Florida law requires structural inspections for many older condo buildings, and the association may need to fund repairs. A big repair can affect dues and the loan review.' },
      { q: 'Do I need flood insurance in Miami?', a: 'If the home is in a high-risk flood zone and the loan is federally backed or regulated, the lender will require it. Even outside those zones, many owners buy it.' },
      { q: 'Is Miami Beach part of Miami?', a: 'No. Miami Beach is a separate city on the barrier islands across Biscayne Bay, also in Miami-Dade County.' },
    ],
    near: ['fl-fort-lauderdale', 'fl-orlando'],
    learn: 'how-much-house-can-i-afford',
  },

  'fl-orlando': {
    code: 'FL', slug: 'orlando', name: 'Orlando', county: 'Orange County', photo: 'city-fl-orlando',
    description: 'Home loans in Orlando, FL: FHA, VA and conventional loans, Florida Housing programs and new-build questions, explained by Nick Flores.',
    lead: 'Serving Orlando. Nick Flores helps first-time buyers and families in Central Florida compare loans for new and older homes.',
    intro: [
      'Orlando has grown outward in rings of new subdivisions, so many buyers choose between a builder\'s new home and an older one closer in. Each choice raises its own loan questions.',
      'First-time buyers here often compare FHA with a conventional loan and ask about state help. Nick explains what each one asks of you.',
    ],
    areasLead: 'Orlando is the seat of Orange County, in Central Florida. Areas buyers ask about include:',
    areas: ['College Park, with older homes around its lakes.', 'Baldwin Park, built on the site of a former naval training center.', 'Lake Nona, a planned community in the southeast.', 'Thornton Park, east of downtown near Lake Eola.', 'Winter Park, the separate city just to the north.'],
    programsNote: 'Orlando first-time buyers in particular should ask which of these fit their loan.',
    loansLead: 'Here is each loan Nick offers in Orlando:',
    faqs: [
      { q: 'Should I use the builder\'s lender for a new Orlando home?', a: 'You can compare. A builder may offer incentives tied to its own lender, so line the offers up side by side, including the costs, before you decide.' },
      { q: 'What is a CDD fee on an Orlando home?', a: 'Many newer Florida communities sit in a community development district, which charges a yearly assessment on the tax bill. A lender counts it in your housing cost.' },
      { q: 'Is Winter Park part of Orlando?', a: 'No. Winter Park is its own city in Orange County, north of downtown Orlando.' },
      { q: 'Can I buy a home to rent out near the parks?', a: 'An investment property has different loan rules from a home you live in. Tell Nick how you plan to use it so he compares the right options.' },
    ],
    near: ['fl-tampa', 'fl-jacksonville'],
    learn: 'first-time-homebuyer-steps',
  },

  'fl-tampa': {
    code: 'FL', slug: 'tampa', name: 'Tampa', county: 'Hillsborough County', photo: 'city-fl-tampa',
    description: 'Home loans in Tampa, FL, including VA loans near MacDill Air Force Base, Florida Housing programs and refinancing. From Nick Flores.',
    lead: 'Serving Tampa. Nick Flores helps buyers around the bay, including military families at MacDill Air Force Base, weigh their loan choices.',
    intro: [
      'Tampa mixes bungalows in its older neighborhoods with newer homes in the suburbs north of the city. Being on Tampa Bay means flood zones are part of nearly every search.',
      'MacDill brings many service members here, and a VA loan is often where they start. Nick plans the timeline around your orders.',
    ],
    areasLead: 'Tampa is the seat of Hillsborough County, on Tampa Bay. Areas buyers ask about:',
    areas: ['Hyde Park, near Bayshore Boulevard.', 'Seminole Heights, with older bungalows north of downtown.', 'Ybor City, the historic district east of downtown.', 'New Tampa, the newer area in the north of the city.', 'Westchase, in unincorporated Hillsborough County to the northwest.'],
    programsNote: 'Tampa buyers who served may also want to compare these with a VA loan.',
    loansLead: 'Tampa buyers can compare every loan Nick offers:',
    faqs: [
      { q: 'How do I use a VA loan near MacDill?', a: 'Start with your Certificate of Eligibility, then tell Nick your report date. VA backs the loan; a lender makes it, and the home must meet VA property standards.' },
      { q: 'Does a flood zone change a Tampa purchase?', a: 'It can add flood insurance to your monthly cost, which a lender counts. Check the flood map for the address before you make an offer.' },
      { q: 'Are older Tampa bungalows harder to finance?', a: 'Not usually, but the appraisal and inspection may find items to fix, such as an old roof. Insurers also look closely at roof age in Florida.' },
      { q: 'Is Westchase in the City of Tampa?', a: 'No. Westchase is in unincorporated Hillsborough County, so county services apply there.' },
    ],
    near: ['fl-orlando', 'fl-miami'],
    learn: 'va-loan-basics',
  },

  'fl-jacksonville': {
    code: 'FL', slug: 'jacksonville', name: 'Jacksonville', county: 'Duval County', photo: 'city-fl-jacksonville',
    description: 'Home loans in Jacksonville, FL and Duval County, including VA loans for Navy families. Florida Housing programs explained by Nick Flores.',
    lead: 'Serving Jacksonville. Nick Flores helps Navy families and civilian buyers along the St. Johns River compare VA, FHA and conventional loans.',
    intro: [
      'Jacksonville covers more land than any other city in the lower 48 states, so a search can range from river neighborhoods to the beaches. The Navy bases bring a steady stream of buyers on orders.',
      'Nick helps veterans see whether a VA loan or another option fits better, and he explains how entitlement works if you have used VA before.',
    ],
    areasLead: 'Jacksonville and Duval County share one consolidated government. Areas buyers ask about:',
    areas: ['Riverside and Avondale, historic neighborhoods along the river.', 'San Marco, across the river from downtown.', 'Mandarin, in the south along the St. Johns.', 'The Southside, with newer communities near the Town Center.', 'Jacksonville Beach, a separate city on the coast.'],
    programsNote: 'Ask whether any of them work alongside the loan you plan to use in Duval County.',
    loansLead: 'All of Nick\'s loan options for a Jacksonville home are here:',
    faqs: [
      { q: 'Can I use VA again if I used it at my last duty station?', a: 'Often, yes. It depends on whether your entitlement was restored or how much remains. Nick can review your Certificate of Eligibility with you.' },
      { q: 'Is Jacksonville Beach part of Jacksonville?', a: 'No. Jacksonville Beach, Neptune Beach and Atlantic Beach are separate cities in Duval County, outside the consolidated government.' },
      { q: 'What does a consolidated city-county mean for me?', a: 'Most of Duval County is governed by the City of Jacksonville, so the city provides services across most of the county.' },
      { q: 'Do I need wind coverage in Jacksonville?', a: 'Lenders require homeowners insurance that covers wind. Ask your insurance agent how a hurricane deductible works on the policy.' },
    ],
    near: ['fl-orlando', 'fl-tampa'],
    learn: 'fha-vs-va-vs-conventional',
  },

  'fl-fort-lauderdale': {
    code: 'FL', slug: 'fort-lauderdale', name: 'Fort Lauderdale', county: 'Broward County', photo: 'city-fl-fort-lauderdale',
    description: 'Home loans in Fort Lauderdale, FL: waterfront homes, condos, jumbo and conventional loans and Florida Housing programs. From Nick Flores.',
    lead: 'Serving Fort Lauderdale. Nick Flores helps buyers in Broward County with condos, canal homes and second homes compare their loans.',
    intro: [
      'Fort Lauderdale is laced with canals, and many homes sit on the water. Waterfront homes bring questions about flood zones, seawalls and insurance that affect the loan.',
      'Second-home buyers are common here as well. Nick explains how a second-home loan differs from one for the home you live in.',
    ],
    areasLead: 'Fort Lauderdale is the seat of Broward County. Neighborhoods buyers ask about include:',
    areas: ['Las Olas Isles, along the canals off Las Olas Boulevard.', 'Victoria Park, east of downtown.', 'Rio Vista, south of the New River.', 'Coral Ridge, in the northeast near the beach.', 'Flagler Village, north of downtown.'],
    programsNote: "Broward buyers should check each program's price and income limits before counting on one.",
    loansLead: 'Every loan Nick offers in Fort Lauderdale has its own guide:',
    faqs: [
      { q: 'Does a seawall affect my Fort Lauderdale loan?', a: 'It can come up in the inspection and appraisal. Ask the seller about the seawall\'s condition and any repair plans early.' },
      { q: 'Can I buy a Fort Lauderdale condo as a second home?', a: 'Often, yes, if the building qualifies and you meet the second-home rules. The building review matters as much as your own file.' },
      { q: 'Is a jumbo loan common for waterfront homes?', a: 'Many waterfront purchases need one when the loan is above the conforming limit for Broward County. Nick checks your amount against the current limit.' },
      { q: 'What is the difference between Fort Lauderdale and Broward County?', a: 'Fort Lauderdale is the largest city in Broward County. The county has many other cities, so check which one the address is in.' },
    ],
    near: ['fl-miami', 'fl-orlando'],
    learn: 'how-home-equity-works',
  },

  // ───────────── Texas ─────────────
  'tx-houston': {
    code: 'TX', slug: 'houston', name: 'Houston', county: 'Harris County', photo: 'city-tx-houston',
    description: 'Home loans in Houston, TX: FHA, VA and conventional loans, MUD taxes, flood insurance and Texas programs. Plain answers from Nick Flores.',
    lead: 'Serving Houston. Nick Flores helps buyers in Harris County compare loans, with property taxes, MUD fees and flood insurance counted early.',
    intro: [
      'Houston has no zoning code, so homes, shops and townhouses often sit side by side. Many suburbs are served by utility districts that add their own tax.',
      'Flooding is part of every Houston search. Nick asks for an insurance quote early, because it changes the monthly payment a lender looks at.',
    ],
    areasLead: 'Houston is the seat of Harris County, and parts of the city reach into neighboring counties. Areas buyers ask about:',
    areas: ['The Heights, with bungalows north of downtown.', 'Montrose, west of downtown.', 'Meyerland, in the southwest along Brays Bayou.', 'Kingwood, in the far northeast.', 'Clear Lake, near NASA\'s Johnson Space Center.'],
    programsNote: 'Houston buyers can ask Nick which programs a participating lender offers for their loan.',
    loansLead: 'These are Nick\'s loan options for a Houston home:',
    faqs: [
      { q: 'What is a MUD tax on a Houston home?', a: 'A municipal utility district builds water and sewer service for a neighborhood and charges a tax for it. It shows up on the tax bill, and a lender counts it.' },
      { q: 'Has the home flooded before?', a: 'Texas sellers must disclose known flooding and flood insurance claims. Read that disclosure closely and check the flood map for the address.' },
      { q: 'Does Texas have a state income tax?', a: 'No, but property taxes do much of the work instead. Your loan estimate will show the escrow for taxes and insurance.' },
      { q: 'Can I take cash out of my Houston home?', a: 'Texas has its own rules for cash-out loans on a homestead, including limits and a waiting period. Nick explains them before you apply.' },
    ],
    near: ['tx-austin', 'tx-san-antonio'],
    learn: 'how-much-house-can-i-afford',
  },

  'tx-dallas': {
    code: 'TX', slug: 'dallas', name: 'Dallas', county: 'Dallas County', photo: 'city-tx-dallas',
    description: 'Home loans in Dallas, TX: conventional, FHA, VA and jumbo loans, homestead and cash-out rules, and Texas programs. From Nick Flores.',
    lead: 'Serving Dallas. Nick Flores helps buyers and owners across the city compare loans, from Oak Cliff bungalows to towers in Uptown.',
    intro: [
      'Dallas sprawls across several counties, and the same street name can lead to very different neighborhoods. Older homes near the center and new ones at the edges call for different questions.',
      'Owners who have built equity often ask about a Texas cash-out loan. Nick walks through the state\'s rules first, because they differ from most states.',
    ],
    areasLead: 'Dallas is the seat of Dallas County, and it reaches into Collin, Denton, Kaufman and Rockwall counties. Areas buyers ask about:',
    areas: ['Lakewood, near White Rock Lake.', 'Lake Highlands, northeast of the lake.', 'The Bishop Arts District, in North Oak Cliff.', 'Preston Hollow, in north Dallas.', 'Uptown, just north of downtown.'],
    programsNote: 'Dallas buyers should confirm which of these a participating lender can offer.',
    loansLead: 'Each loan Nick offers for a Dallas home is listed here:',
    faqs: [
      { q: 'What is a Texas homestead exemption?', a: 'It lowers the taxable value of the home you live in. You apply with the county appraisal district after you buy.' },
      { q: 'How is a Texas cash-out loan different?', a: 'Texas sets special rules for borrowing against a homestead, including how much you can borrow and how often. Nick explains them for your home.' },
      { q: 'Which county is my Dallas address in?', a: 'Most of Dallas is in Dallas County, but parts are in four other counties. The county affects your property tax bill.' },
      { q: 'Can I buy a Dallas condo with an FHA loan?', a: 'Only if the project is approved for FHA, or the unit qualifies another way. Ask your agent for the building name early.' },
    ],
    near: ['tx-fort-worth', 'tx-plano'],
    learn: 'how-home-equity-works',
  },

  'tx-austin': {
    code: 'TX', slug: 'austin', name: 'Austin', county: 'Travis County', photo: 'city-tx-austin',
    description: 'Home loans in Austin, TX: jumbo and conventional loans, income from tech jobs, Texas programs and refinancing, explained by Nick Flores.',
    lead: 'Serving Austin. Nick Flores helps buyers in the state capital, many of them new to Texas, compare conventional, jumbo and FHA loans.',
    intro: [
      'Austin draws buyers from across the country, often for tech jobs with stock grants and bonuses. That income can count toward a loan when it is well documented.',
      'Owners who bought before prices rose may be weighing a refinance. Nick compares it with your current loan before he suggests anything.',
    ],
    areasLead: 'Austin is the seat of Travis County, and the city also reaches into Williamson and Hays counties. Areas buyers ask about:',
    areas: ['Hyde Park, near the University of Texas.', 'Travis Heights, south of Lady Bird Lake.', 'Mueller, built on the site of the old airport.', 'East Austin, east of I-35.', 'Circle C Ranch, in the southwest.'],
    programsNote: 'Ask which ones fit an Austin purchase; the programs set their own limits.',
    loansLead: 'Austin buyers can read about every loan Nick offers:',
    faqs: [
      { q: 'Can my bonus or stock count as income in Austin?', a: 'It can, with a history and documents showing it is likely to continue. Nick tells you exactly what a lender will ask for.' },
      { q: 'I am moving to Austin from another state. What changes?', a: 'The loan works much the same, but Texas has its own title, survey and homestead rules. Nick explains each one as it comes up.' },
      { q: 'Is a survey required for an Austin home?', a: 'A survey is common on Texas purchases, and the title company may ask for one. Sometimes the seller\'s existing survey can be used.' },
      { q: 'Do HOAs affect Austin loans?', a: 'Yes. Association dues count as part of your housing cost, so get the amount before you compare loans.' },
    ],
    near: ['tx-san-antonio', 'tx-houston'],
    learn: 'should-i-refinance',
  },

  'tx-san-antonio': {
    code: 'TX', slug: 'san-antonio', name: 'San Antonio', county: 'Bexar County', photo: 'city-tx-san-antonio',
    description: 'Home loans in San Antonio, TX, including VA loans near Joint Base San Antonio. Texas programs and every loan explained by Nick Flores.',
    lead: 'Serving San Antonio. Nick Flores helps military families at Joint Base San Antonio and civilian buyers compare VA, FHA and conventional loans.',
    intro: [
      'San Antonio is known as Military City, USA, and many buyers here are veterans or on active duty. A VA loan is usually the first one they compare.',
      'Civilian buyers often weigh FHA against a conventional loan. Nick shows both side by side with your own figures.',
    ],
    areasLead: 'San Antonio is the seat of Bexar County. Areas buyers ask about include:',
    areas: ['King William, the historic district south of downtown.', 'Monte Vista, with older homes north of downtown.', 'Stone Oak, in the far north of the city.', 'Alamo Heights, a separate city surrounded by San Antonio.', 'The River Walk area downtown.'],
    programsNote: 'San Antonio veterans can ask how these work alongside a VA loan.',
    loansLead: 'San Antonio buyers and owners can compare these loans:',
    faqs: [
      { q: 'How does a VA loan work near Joint Base San Antonio?', a: 'The same way as anywhere: VA backs the loan for eligible veterans and service members, and a lender makes it. Start with your Certificate of Eligibility.' },
      { q: 'Can my housing allowance count toward the loan?', a: 'BAH can count as income when it is documented on your leave and earnings statement. Nick explains how lenders treat it.' },
      { q: 'Is Alamo Heights part of San Antonio?', a: 'No. Alamo Heights is a separate city surrounded by San Antonio, with its own city government and school district.' },
      { q: 'Do older San Antonio homes need repairs before a VA loan?', a: 'Sometimes. A VA appraisal checks the home against VA property standards, and some items may need fixing before closing.' },
    ],
    near: ['tx-austin', 'tx-houston'],
    learn: 'va-loan-basics',
  },

  'tx-fort-worth': {
    code: 'TX', slug: 'fort-worth', name: 'Fort Worth', county: 'Tarrant County', photo: 'city-tx-fort-worth',
    description: 'Home loans in Fort Worth, TX: FHA, VA and conventional loans, new-build questions and Texas programs, explained by Nick Flores.',
    lead: 'Serving Fort Worth. Nick Flores helps buyers in Tarrant County compare loans for older homes near downtown and new ones in the north.',
    intro: [
      'Fort Worth keeps its western roots in the Stockyards while it grows fast to the north. Buyers often pick between a historic home and a new build.',
      'New-build buyers here ask about builder incentives and special district taxes. Nick helps you compare the full monthly cost.',
    ],
    areasLead: 'Fort Worth is the seat of Tarrant County. Areas buyers ask about:',
    areas: ['Fairmount, a historic district south of downtown.', 'Arlington Heights, west of the Cultural District.', 'Tanglewood, in the southwest.', 'The Near Southside, around Magnolia Avenue.', 'Alliance, the growing area in the far north.'],
    programsNote: 'Fort Worth buyers should ask a participating lender which ones fit.',
    loansLead: 'Every loan Nick offers for a Fort Worth home is below:',
    faqs: [
      { q: 'Are new homes in north Fort Worth in special tax districts?', a: 'Many are in districts that charge their own tax for roads and utilities. Ask for the total tax rate for the address before you compare loans.' },
      { q: 'Can I use a VA loan near the Fort Worth naval air station?', a: 'Yes, if you are eligible. VA loans work across Tarrant County, and Nick can plan around your timeline.' },
      { q: 'Is Arlington part of Fort Worth?', a: 'No. Arlington is a separate city between Fort Worth and Dallas, also in Tarrant County.' },
      { q: 'Do historic Fort Worth homes have special rules?', a: 'Homes in a historic district may need approval for exterior changes. That does not change the loan, but it may change your renovation plans.' },
    ],
    near: ['tx-dallas', 'tx-plano'],
    learn: 'first-time-homebuyer-steps',
  },

  'tx-plano': {
    code: 'TX', slug: 'plano', name: 'Plano', county: 'Collin County', photo: 'city-tx-plano',
    description: 'Home loans in Plano, TX: conventional and jumbo loans for relocating buyers, homestead rules and Texas programs, from Nick Flores.',
    lead: 'Serving Plano. Nick Flores helps families relocating for corporate jobs in Collin County compare loans and plan their timeline.',
    intro: [
      'Plano is home to several large company headquarters, so many buyers arrive on a relocation package. The timing of the move often shapes the loan.',
      'Families here also ask about school-year moves and selling a home in another state. Nick helps line up both sides.',
    ],
    areasLead: 'Plano is mostly in Collin County, with a small part in Denton County. Areas buyers ask about:',
    areas: ['Legacy West, the mixed-use district in west Plano.', 'Willow Bend, near the Shops at Willow Bend.', 'Downtown Plano, the historic center by the rail station.', 'Deerfield, a planned neighborhood in west Plano.', 'Arbor Hills Nature Preserve, the open space in the west.'],
    programsNote: 'Plano buyers can ask whether any of these fit their price range.',
    loansLead: 'Here are the loans Nick offers for a Plano home:',
    faqs: [
      { q: 'Can a relocation package help with my Plano purchase?', a: 'Some employers cover closing costs or help sell your old home. Bring the package details so Nick can account for them.' },
      { q: 'Can I buy in Plano before my old home sells?', a: 'Sometimes. It depends on whether you can carry both payments, or on how the sale is structured. Nick shows how lenders count the old home.' },
      { q: 'Which county is a Plano address in?', a: 'Most of Plano is in Collin County, and a small western part is in Denton County. The county affects the tax bill.' },
      { q: 'Do I need a jumbo loan in Plano?', a: 'Only if the loan amount is above the conforming limit for the county. Nick checks the current limit for you.' },
    ],
    near: ['tx-dallas', 'tx-fort-worth'],
    learn: 'how-much-house-can-i-afford',
  },

  // ───────────── Washington ─────────────
  'wa-seattle': {
    code: 'WA', slug: 'seattle', name: 'Seattle', county: 'King County', photo: 'city-wa-seattle',
    description: 'Home loans in Seattle, WA: jumbo, conventional, FHA and VA loans, condo and townhome reviews, and Washington programs. From Nick Flores.',
    lead: 'Serving Seattle. Nick Flores helps buyers in the city compare loans for condos, townhomes and houses, and explains jumbo rules when they apply.',
    intro: [
      'Seattle has rows of new townhomes and condo towers next to older craftsman houses. A lender reviews each kind of home a little differently.',
      'Many buyers here are paid partly in company stock. Nick explains how a lender treats that pay and which records to gather before you apply.',
    ],
    areasLead: 'Seattle is the seat of King County. Neighborhoods buyers ask about:',
    areas: ['Ballard, north of the Ship Canal.', 'Capitol Hill, east of downtown.', 'West Seattle, across the Duwamish Waterway.', 'Beacon Hill, on the ridge south of downtown.', 'Wallingford, between Green Lake and Lake Union.'],
    programsNote: 'The commission also lists help for veterans and for buyers in some local areas; its site has the details.',
    loansLead: 'Seattle buyers often set a jumbo loan beside a conventional one. Each option has a plain guide:',
    faqs: [
      { q: 'Does a Seattle townhome count as a condo for the loan?', a: 'It depends on how the property was set up. Some townhomes are sold as condo units that share the land, and those need a condo review. Your title report shows which kind you are buying.' },
      { q: 'How does a lender count stock pay from my job?', a: 'Vested stock can count as income when it has a track record and is likely to continue. Expect to share past statements and your vesting schedule. Nick tells you what your file needs.' },
      { q: 'Can rent from a backyard cottage help me qualify?', a: 'Sometimes, but the rules are strict and depend on the loan. Ask Nick before you count on income from an accessory dwelling unit.' },
      { q: 'Will my Seattle purchase need a jumbo loan?', a: 'That depends on the loan amount. A loan above the conforming limit for King County is a jumbo loan, and Nick checks which side of the line yours falls on.' },
    ],
    near: ['wa-bellevue', 'wa-tacoma'],
    learn: 'how-much-house-can-i-afford',
  },

  'wa-bellevue': {
    code: 'WA', slug: 'bellevue', name: 'Bellevue', county: 'King County', photo: 'city-wa-bellevue',
    description: 'Buying or refinancing in Bellevue, WA? Nick Flores explains jumbo and conventional loans, income from stock, and Washington homebuyer programs.',
    lead: 'Serving Bellevue. Nick Flores helps Eastside buyers sort through jumbo loans, relocation timelines and income from stock or bonuses.',
    intro: [
      'Bellevue sits across Lake Washington from Seattle and has its own downtown of high-rise condos. Neighborhoods of single-family homes spread out to the east and south.',
      'Buyers moving here for a new role often need a firm closing date. Nick lists the steps and documents up front so that date can hold.',
    ],
    areasLead: 'Bellevue is in King County, on the Eastside. Areas buyers ask about:',
    areas: ['Downtown Bellevue, with high-rise condos near Bellevue Square.', 'West Bellevue, between downtown and Lake Washington.', 'Crossroads, in the east-central part of the city.', 'Factoria, near Interstate 90.', 'Somerset, on the hill above Factoria.'],
    programsNote: 'East King County cities have also worked with ARCH, A Regional Coalition for Housing, on homebuyer help. [[VERIFY: NICK: whether ARCH homebuyer help is open now]]',
    loansLead: 'Bellevue purchases often begin with a jumbo comparison. Every loan Nick offers has its own guide:',
    faqs: [
      { q: 'Can bonus pay count toward a Bellevue loan?', a: 'It can when you have received it steadily. A lender looks at what you were paid in past years and whether it is likely to continue.' },
      { q: 'Do downtown Bellevue condos need extra review?', a: 'Yes. The lender reviews the building as well as you, including its budget, its insurance and how many units owners live in. Ask the listing agent for the condo documents early.' },
      { q: 'Can I buy in Bellevue before I sell my current home?', a: 'Sometimes. A lender counts both housing payments unless the old home is sold or under contract. Nick shows you how each path looks with your numbers.' },
      { q: 'Is Bellevue in the same county as Seattle?', a: 'Yes, both are in King County, so the same county loan limit applies. Each city provides its own services, and the tax bill depends on the exact taxing districts.' },
    ],
    near: ['wa-seattle', 'wa-tacoma'],
    learn: 'how-home-equity-works',
  },

  'wa-tacoma': {
    code: 'WA', slug: 'tacoma', name: 'Tacoma', county: 'Pierce County', photo: 'city-wa-tacoma',
    description: 'Buying in Tacoma, WA? Nick Flores explains VA loans near Joint Base Lewis-McChord, FHA and conventional loans, and Washington programs.',
    lead: 'Serving Tacoma. Nick Flores helps Pierce County buyers, including service members at Joint Base Lewis-McChord, compare their loan choices.',
    intro: [
      'Tacoma is a port city on Commencement Bay, with Mount Rainier rising to the southeast. Many homes here are older, from early craftsman houses to postwar ranches.',
      'Military families moving to the base often buy on a tight schedule. Nick starts the VA eligibility paperwork early so it does not hold up the closing.',
    ],
    areasLead: 'Tacoma is the seat of Pierce County. Areas buyers ask about:',
    areas: ['The Stadium District, near Stadium High School and the bay.', 'The Proctor District, in the North End.', 'Hilltop, on the rise above downtown.', 'Old Town, along the waterfront north of downtown.', 'University Place and Lakewood, separate cities to the southwest.'],
    programsNote: "Veterans buying near Tacoma can also ask about the commission's down payment help for veterans.",
    loansLead: 'VA, FHA and conventional loans all come up with Tacoma buyers. Read each guide:',
    faqs: [
      { q: 'Do I need to be stationed at JBLM to use a VA loan here?', a: 'No. VA eligibility comes from your service, not from your current base. Eligible veterans, service members and some surviving spouses can use it for a home anywhere.' },
      { q: 'Can I keep my Tacoma home as a rental after new orders?', a: 'Often, yes. A VA or FHA loan is for a home you live in when you buy it, and what happens after a move depends on the loan. Ask Nick about your plans before you buy.' },
      { q: 'Are older Tacoma homes harder to finance?', a: 'Not usually, but the appraisal and the inspection carry more weight. Old wiring, roofs or foundations can lead to repairs the lender wants finished before closing.' },
      { q: 'Is Ruston part of Tacoma?', a: 'No. Ruston is a small separate town beside Point Defiance, surrounded by Tacoma. Your title company confirms which city an address is in.' },
    ],
    near: ['wa-seattle', 'wa-bellevue'],
    learn: 'va-loan-basics',
  },

  'wa-spokane': {
    code: 'WA', slug: 'spokane', name: 'Spokane', county: 'Spokane County', photo: 'city-wa-spokane',
    description: 'Home loans in Spokane, WA: FHA, VA and conventional loans, refinancing and Washington homebuyer programs. Explained by Nick Flores, NMLS 422150.',
    lead: 'Serving Spokane. Nick Flores helps buyers and owners in eastern Washington compare loans by phone and email.',
    intro: [
      'Spokane is the largest city in eastern Washington, built around the falls of the Spokane River. Its neighborhoods run from historic mansions to postwar houses and newer subdivisions.',
      'Some buyers here look at homes on a well and septic just outside the city. Nick explains what a lender asks for when a home is not on city water.',
    ],
    areasLead: 'Spokane is the seat of Spokane County. Areas buyers ask about:',
    areas: ['The South Hill, with older homes above downtown.', "Browne's Addition, a historic district west of downtown.", 'Kendall Yards, a newer neighborhood on the north bank of the river.', 'Hillyard, in the northeast.', 'Spokane Valley, a separate city to the east.'],
    programsNote: 'Home Advantage is not limited to first-time buyers, so repeat buyers in Spokane can ask about it too.',
    loansLead: 'These are the loans Nick offers for a Spokane home:',
    faqs: [
      { q: 'Does Fairchild Air Force Base change anything for a VA loan?', a: 'No. A VA loan works the same for a home near Fairchild as anywhere else. Your first step is the Certificate of Eligibility.' },
      { q: 'Can I buy a Spokane home with a well and septic system?', a: 'Yes, with a few extra steps. A lender may want a water test and a septic inspection, and the appraiser notes both on the report.' },
      { q: 'Can winter weather delay a Spokane closing?', a: 'It can slow some inspections or repairs, like a roof check under snow. If the appraiser asks for a repair, the lender may need it finished before closing.' },
      { q: 'Is Spokane Valley part of Spokane?', a: 'No. Spokane Valley is its own city in Spokane County. City services and taxes differ, so confirm the address with your title company.' },
    ],
    near: ['wa-tacoma', 'wa-seattle'],
    learn: 'first-time-homebuyer-steps',
  },

  'wa-vancouver': {
    code: 'WA', slug: 'vancouver', name: 'Vancouver', county: 'Clark County', photo: 'city-wa-vancouver',
    description: 'Home loans in Vancouver, Washington and Clark County: FHA, VA and conventional loans and refinancing. Plain answers from Nick Flores, NMLS 422150.',
    lead: 'Serving Vancouver, Washington. Nick Flores helps Clark County buyers compare loans, including buyers who work across the river in Oregon.',
    intro: [
      'Vancouver sits on the north bank of the Columbia River, across from Portland. Its new waterfront has condos, and its east side has many planned subdivisions.',
      'Plenty of residents commute into Oregon. A lender reviews pay from an Oregon employer the same way as pay from one in Washington.',
    ],
    areasLead: 'Vancouver is the seat of Clark County, Washington. Areas buyers ask about:',
    areas: ['Downtown and the Columbia River waterfront.', 'Uptown Village, just north of downtown.', "Fisher's Landing, on the city's east side.", 'Salmon Creek, an unincorporated area to the north.', 'Camas, a separate city to the east.'],
    programsNote: 'A home on this side of the river is in Washington, so the Washington programs are the ones that apply.',
    loansLead: 'Every loan Nick offers for a Vancouver home has a plain guide:',
    faqs: [
      { q: 'Is this page about Vancouver, Washington or Vancouver, Canada?', a: 'Vancouver, Washington, in Clark County. Nick is licensed in Washington, not in Canada.' },
      { q: 'I work in Portland. Can I buy a home in Vancouver?', a: 'Yes. Where you work does not change the loan rules for a Washington home. The lender needs your usual pay records and job history.' },
      { q: 'Should I look at Oregon or Washington homebuyer programs?', a: 'Programs follow the home, not your job. A Vancouver home is in Washington, so ask about the Washington State Housing Finance Commission programs.' },
      { q: 'Are new subdivisions in east Vancouver different to finance?', a: 'The loan works the same way, but a builder may offer its own lender and incentives. Compare the full monthly cost, including any HOA dues, before you choose.' },
    ],
    near: ['or-portland', 'wa-tacoma'],
    learn: 'should-i-refinance',
  },

  // ───────────── Oregon ─────────────
  'or-portland': {
    code: 'OR', slug: 'portland', name: 'Portland', county: 'Multnomah County', photo: 'city-or-portland',
    description: 'Home loans in Portland, OR: FHA, VA, conventional and jumbo loans, older-home questions and Oregon programs. From Nick Flores, NMLS 422150.',
    lead: 'Serving Portland. Nick Flores helps buyers and owners across the city compare loans, from east side bungalows to condos in the Pearl.',
    intro: [
      'Portland has many older homes, and an inspection here can turn up an old heating oil tank, dated wiring or a worn sewer line. Each one can affect the loan.',
      'For owners, a refinance can change the term or the type of rate. Nick sets the costs beside the monthly change so you can decide.',
    ],
    areasLead: 'Most of Portland is in Multnomah County, and small parts reach into Washington and Clackamas counties. Areas buyers ask about:',
    areas: ['The Alberta Arts District, in Northeast Portland.', 'Sellwood-Moreland, along the Willamette in Southeast.', 'Laurelhurst, around Laurelhurst Park.', 'St. Johns, in North Portland near the St. Johns Bridge.', 'The Pearl District, with condos north of downtown.'],
    programsNote: 'The City of Portland has also offered homebuyer help through local partners. [[VERIFY: NICK: which Portland programs are open now]]',
    loansLead: 'These are the loans Nick offers for a Portland home:',
    faqs: [
      { q: 'What is a Home Energy Score in Portland?', a: 'Portland asks sellers of most houses to get a Home Energy Score before they list. It describes how much energy the home uses. It does not change the loan, but it can help you plan.' },
      { q: 'What if the inspection finds an old oil tank?', a: 'Many older Portland houses once heated with oil. A buried tank may need testing or decommissioning, and the lender may want it settled before closing.' },
      { q: 'Can I buy a Pearl District condo with an FHA loan?', a: 'Only if the building is approved for FHA or can be. Nick checks the building early so you know which loans fit.' },
      { q: 'Is all of Portland in Multnomah County?', a: 'Almost all. A few edges of the city reach into Washington and Clackamas counties, which can change the tax bill. Your title company confirms it.' },
    ],
    near: ['wa-vancouver', 'or-salem'],
    learn: 'how-home-equity-works',
  },

  'or-bend': {
    code: 'OR', slug: 'bend', name: 'Bend', county: 'Deschutes County', photo: 'city-or-bend',
    description: 'Home loans in Bend, OR and Deschutes County: conventional, jumbo, FHA and VA loans, second homes and Oregon programs. From Nick Flores.',
    lead: 'Serving Bend. Nick Flores helps Central Oregon buyers compare loans for a first home, a move-up home or a second home.',
    intro: [
      'Bend sits on the Deschutes River at the edge of the Cascades. Some buyers live here all year, and others want a second home for weekends.',
      'How you plan to use the home decides which loan rules apply. Nick asks about that first, then compares the options that fit.',
    ],
    areasLead: 'Bend is the seat of Deschutes County. Areas buyers ask about:',
    areas: ['Old Bend, the historic neighborhood near Drake Park.', 'NorthWest Crossing, a newer neighborhood on the west side.', 'Awbrey Butte, on the hill northwest of downtown.', 'The Old Mill District, along the river south of downtown.', 'Tumalo, an unincorporated area to the northwest.'],
    programsNote: 'Programs like these are usually for a home you will live in, so ask before planning one for a second home.',
    loansLead: 'Bend buyers can read about each loan Nick offers:',
    faqs: [
      { q: 'Can I buy a second home in Bend?', a: 'Often, yes. A second home has its own rules, and it has to be a place you use yourself, not a full-time rental. Tell Nick how you plan to use it.' },
      { q: 'Does wildfire risk affect a Bend loan?', a: 'It can affect your home insurance, and a lender needs proof of coverage before closing. Get a quote early, because insurance is part of your monthly cost.' },
      { q: 'What if a home outside town has a well or septic system?', a: 'Rural homes around Bend often have both. Expect the lender to want proof that the water is safe and the septic system works.' },
      { q: 'Is Sunriver part of Bend?', a: 'No. Sunriver is a resort community south of Bend in Deschutes County. It has an owners association with rules of its own.' },
    ],
    near: ['or-salem', 'or-eugene'],
    learn: 'how-much-house-can-i-afford',
  },

  'or-salem': {
    code: 'OR', slug: 'salem', name: 'Salem', county: 'Marion County', photo: 'city-or-salem',
    description: 'Home loans in Salem, OR: FHA, VA and conventional loans, refinancing and Oregon homebuyer programs. Explained by Nick Flores, NMLS 422150.',
    lead: 'Serving Salem. Nick Flores helps buyers in the state capital, including state employees, compare purchase and refinance options.',
    intro: [
      'Salem is the capital of Oregon, set in the middle of the Willamette Valley. Many buyers here work for the state, and steady public-sector pay is simple to document.',
      'First-time buyers in Salem often weigh FHA against a conventional loan. Nick lays out both with your numbers so you can compare them side by side.',
    ],
    areasLead: 'Salem is the seat of Marion County, and West Salem is in Polk County. Areas buyers ask about:',
    areas: ['West Salem, across the Willamette River.', 'South Salem, in the hills south of downtown.', 'The Grant neighborhood, with older homes north of the Capitol.', 'Sunnyslope, in the south of the city.', 'Keizer, a separate city to the north.'],
    programsNote: 'Flex Lending has a FirstHome option for first-time buyers and a NextStep option for any buyer.',
    loansLead: 'Every loan Nick offers in Salem is listed here:',
    faqs: [
      { q: 'Does a state job make a Salem loan easier?', a: 'A steady job with clear pay stubs and tax forms is easy for a lender to review. The loan rules are the same as for any other employer.' },
      { q: 'Is West Salem in a different county?', a: 'Yes. West Salem is in Polk County, while most of Salem is in Marion County. That can change the property tax bill, so check the address.' },
      { q: 'Can I use a VA loan in Salem?', a: 'Yes, if you are eligible. VA loans are not tied to a base, so they work for a home anywhere in Oregon.' },
      { q: 'Is Keizer part of Salem?', a: 'No. Keizer is its own city just north of Salem in Marion County, with its own city services.' },
    ],
    near: ['or-portland', 'or-eugene'],
    learn: 'fha-vs-va-vs-conventional',
  },

  'or-eugene': {
    code: 'OR', slug: 'eugene', name: 'Eugene', county: 'Lane County', photo: 'city-or-eugene',
    description: 'Home loans in Eugene, OR and Lane County: FHA, VA and conventional loans, buying near campus and Oregon programs. From Nick Flores.',
    lead: 'Serving Eugene. Nick Flores helps Lane County buyers, including university staff and parents of students, compare their loan choices.',
    intro: [
      'Eugene is home to the University of Oregon and sits where the Willamette and McKenzie rivers meet. Its neighborhoods range from older homes near campus to newer ones at the edges of town.',
      'Some parents buy a home near campus for a student to live in. Nick explains how lenders treat that kind of purchase before you make an offer.',
    ],
    areasLead: 'Eugene is the seat of Lane County. Areas buyers ask about:',
    areas: ['South Eugene, in the hills south of campus.', 'The Friendly Area, around Friendly Street.', 'Whiteaker, north of downtown.', 'Santa Clara and River Road, in the north of the city.', 'Springfield, a separate city to the east.'],
    programsNote: 'First-time buyers in Eugene can ask about the down payment help Oregon funds through local organizations.',
    loansLead: 'These are the loans Nick offers for a Eugene home:',
    faqs: [
      { q: 'Can I buy a home for my child who is a student?', a: 'Often, yes. Some loans let a parent buy a home for a child to live in, and the rules differ from those for a home you live in yourself. Ask Nick which ones apply to your plan.' },
      { q: 'Can university staff use their pay to qualify?', a: 'Yes. Salaried staff show their pay with pay stubs and tax forms. A grant-funded or contract role may need an extra letter, so ask Nick early.' },
      { q: 'Is Springfield part of Eugene?', a: 'No. Springfield is its own city just east of Eugene, also in Lane County. Services and taxes differ, so check the address.' },
      { q: 'Do older homes near campus need a closer inspection?', a: 'A careful look at the roof, wiring and sewer line is worth it. If the appraiser asks for repairs, the lender may want them done first.' },
    ],
    near: ['or-salem', 'or-bend'],
    learn: 'first-time-homebuyer-steps',
  },

  // ───────────── Tennessee ─────────────
  'tn-nashville': {
    code: 'TN', slug: 'nashville', name: 'Nashville', county: 'Davidson County', photo: 'city-tn-nashville',
    description: 'Home loans in Nashville, TN: FHA, VA, conventional and jumbo loans, refinancing and THDA programs. Plain answers from Nick Flores, NMLS 422150.',
    lead: 'Serving Nashville. Nick Flores helps buyers and owners across Davidson County compare loans, from East Nashville cottages to new builds in Antioch.',
    intro: [
      'Nashville and Davidson County share one metro government, so most addresses here fall under Metro Nashville. Older cottages, infill townhomes and new subdivisions all sit within it.',
      'Plenty of buyers are moving here from other states. Nick can start the loan before you arrive, so you shop with a preapproval in hand.',
    ],
    areasLead: 'Nashville shares a consolidated government with Davidson County. Areas buyers ask about:',
    areas: ['East Nashville, across the Cumberland River from downtown.', '12 South, a walkable street south of downtown.', 'Germantown, just north of downtown.', 'Sylvan Park, on the west side.', 'Donelson, near the airport on the east side.'],
    programsNote: 'Homeownership for Heroes is aimed at veterans, service members and some public servants, such as teachers.',
    loansLead: 'Nashville buyers can read about every loan Nick offers:',
    faqs: [
      { q: 'Can I start a Nashville loan before I move to Tennessee?', a: 'Yes. Nick works by phone and email, and you send documents through a secure upload. If you are moving for a new job, keep the offer letter handy.' },
      { q: 'What should I know about infill homes in Nashville?', a: 'Many older lots have been split for two new homes. Check whether the home sits on its own lot or is part of a shared regime, because that changes how a lender reviews it.' },
      { q: 'Is Brentwood part of Nashville?', a: 'No. Brentwood is its own city in Williamson County, just south of Davidson County. The county line changes the property tax bill and the schools.' },
      { q: 'Does Tennessee tax wages?', a: 'No, Tennessee has no income tax on wages. A lender still reviews your full pay, your debts and the property taxes in the usual way.' },
    ],
    near: ['tn-chattanooga', 'tn-knoxville'],
    learn: 'first-time-homebuyer-steps',
  },

  'tn-memphis': {
    code: 'TN', slug: 'memphis', name: 'Memphis', county: 'Shelby County', photo: 'city-tn-memphis',
    description: 'Home loans in Memphis, TN and Shelby County: FHA, VA and conventional loans, older-home questions and THDA programs. From Nick Flores.',
    lead: 'Serving Memphis. Nick Flores helps Shelby County buyers compare loans for a first home, a historic house or a refinance.',
    intro: [
      'Memphis sits on bluffs above the Mississippi River, in the far southwest corner of Tennessee. Many neighborhoods have older brick homes under mature trees.',
      'Older houses can need repairs that show up in the appraisal. Nick explains how each loan handles repairs before you write an offer.',
    ],
    areasLead: 'Memphis is the seat of Shelby County. Areas buyers ask about:',
    areas: ['Midtown, between downtown and East Memphis.', 'Cooper-Young, a historic district in Midtown.', 'East Memphis, around Poplar Avenue.', 'Harbor Town, on Mud Island across from downtown.', 'Germantown and Collierville, separate cities to the east.'],
    programsNote: 'Shelby County and the City of Memphis have also run local down payment help. [[VERIFY: NICK: which Memphis programs are open now]]',
    loansLead: 'These are the loans Nick offers for a Memphis home:',
    faqs: [
      { q: 'Can I use a VA loan near Naval Support Activity Mid-South?', a: 'Yes, if you are eligible. The base is in Millington, north of Memphis, and a VA loan works for a home anywhere in Tennessee.' },
      { q: 'Do I need flood insurance in Memphis?', a: 'Only if the home sits in a mapped flood zone or the lender asks for it. Ask for a flood zone check early, because insurance is part of your monthly cost.' },
      { q: 'Is Germantown part of Memphis?', a: 'No. Germantown is a separate city in Shelby County, east of Memphis. Its services and city taxes differ from those in Memphis.' },
      { q: 'What if the appraisal on an older Memphis home calls for repairs?', a: 'The lender may want them finished before closing. Your agent can ask the seller to make them, or you can renegotiate the price.' },
    ],
    near: ['tn-nashville', 'tn-chattanooga'],
    learn: 'how-much-house-can-i-afford',
  },

  'tn-knoxville': {
    code: 'TN', slug: 'knoxville', name: 'Knoxville', county: 'Knox County', photo: 'city-tn-knoxville',
    description: 'Home loans in Knoxville, TN and Knox County: FHA, VA and conventional loans, refinancing and THDA programs. Explained by Nick Flores.',
    lead: 'Serving Knoxville. Nick Flores helps East Tennessee buyers, including University of Tennessee staff, compare their loan choices.',
    intro: [
      'Knoxville sits on the Tennessee River in East Tennessee, with the Great Smoky Mountains to the southeast. Its neighborhoods range from Victorian homes to newer subdivisions west of the city.',
      'Some buyers here also look at a cabin in the mountains. A second home has its own loan rules, and Nick explains them before you shop.',
    ],
    areasLead: 'Knoxville is the seat of Knox County. Areas buyers ask about:',
    areas: ['Fourth and Gill, a historic district north of downtown.', 'Sequoyah Hills, along the river west of campus.', 'Bearden, in West Knoxville.', 'South Knoxville, across the river from downtown.', 'Farragut, a separate town to the southwest.'],
    programsNote: 'Great Choice Plus is down payment help that goes with a Great Choice Home Loan.',
    loansLead: 'Knoxville buyers can read each loan guide here:',
    faqs: [
      { q: 'Can UT staff use their pay to buy in Knoxville?', a: 'Yes. Regular university pay is documented like any other job. A new hire can often use an offer letter, so ask Nick what yours needs.' },
      { q: 'Can I buy a mountain cabin as a second home?', a: 'Often, yes, if you will use it yourself. A cabin that is rented out most of the year falls under different rules. Tell Nick how you plan to use it.' },
      { q: 'Is Farragut part of Knoxville?', a: 'No. Farragut is its own town in Knox County, southwest of the city. Services and town taxes differ, so check the address.' },
      { q: 'Does a hillside lot affect a Knoxville loan?', a: 'Usually not on its own. The appraiser looks at access, drainage and the condition of the home, and a steep driveway can come up in the inspection.' },
    ],
    near: ['tn-chattanooga', 'tn-nashville'],
    learn: 'should-i-refinance',
  },

  'tn-chattanooga': {
    code: 'TN', slug: 'chattanooga', name: 'Chattanooga', county: 'Hamilton County', photo: 'city-tn-chattanooga',
    description: 'Home loans in Chattanooga, TN and Hamilton County: FHA, VA and conventional loans, refinancing and THDA programs. From Nick Flores.',
    lead: 'Serving Chattanooga. Nick Flores helps Hamilton County buyers compare loans for homes from the North Shore to Signal Mountain.',
    intro: [
      'Chattanooga sits in a bend of the Tennessee River, ringed by Lookout Mountain, Signal Mountain and Missionary Ridge. Hillside streets and river views shape many neighborhoods.',
      'The Georgia line is only a short drive south of downtown. Nick lends on the Tennessee side, so check which state a home is in before you make an offer.',
    ],
    areasLead: 'Chattanooga is the seat of Hamilton County. Areas buyers ask about:',
    areas: ['The North Shore, across the river from downtown.', 'St. Elmo, a historic district at the foot of Lookout Mountain.', 'Highland Park, east of downtown.', 'Riverview, near the river on the north side.', 'Signal Mountain, a separate town on the mountain to the north.'],
    programsNote: 'Chattanooga buyers who served, or who work in public service, can ask about Homeownership for Heroes.',
    loansLead: 'Every loan Nick offers for a Chattanooga home has a plain guide:',
    faqs: [
      { q: 'Can Nick help with a home across the line in Georgia?', a: 'No. Nick is licensed in Tennessee, not in Georgia, so he can help only with homes on the Tennessee side.' },
      { q: 'Is Lookout Mountain in Tennessee or Georgia?', a: 'Both. The mountain crosses the state line, and each state has a town named Lookout Mountain. The address and the county tell you which one a home is in.' },
      { q: 'Can I buy in Chattanooga if I work remotely?', a: 'Yes. A lender looks at a remote job like any other, using your pay stubs, tax forms and a check with your employer.' },
      { q: 'Is Signal Mountain part of Chattanooga?', a: 'No. Signal Mountain is its own town in Hamilton County, with its own town services, so check the address.' },
    ],
    near: ['tn-knoxville', 'tn-nashville'],
    learn: 'how-home-equity-works',
  },

  // ───────────── Virginia ─────────────
  // Richmond, Virginia Beach, Alexandria and Norfolk are independent cities (part of no county); Arlington is a county with no cities in it.
  'va-richmond': {
    code: 'VA', slug: 'richmond', name: 'Richmond', county: 'independent city', independent: true, photo: 'city-va-richmond',
    description: 'Home loans in Richmond, VA: FHA, VA, conventional and jumbo loans, older-home questions and Virginia Housing programs. From Nick Flores.',
    lead: 'Serving Richmond. Nick Flores helps buyers and owners in the capital compare loans, from row houses in the Fan to homes south of the James.',
    intro: [
      'Richmond is the capital of Virginia, built along the falls of the James River. Many neighborhoods have row houses and homes that are a century old or more.',
      "A historic home can bring a closer appraisal and a local district's rules on exterior changes. Nick explains what to ask before you make an offer.",
    ],
    areasLead: 'Richmond is an independent city, so it is not part of any county; Henrico and Chesterfield counties border it. Areas buyers ask about:',
    areas: ['The Fan District, with row houses west of downtown.', 'Church Hill, east of downtown above the river.', 'The Museum District, next to the Fan.', 'Forest Hill, south of the James River.', 'Henrico County, which wraps around the city to the north and east.'],
    programsNote: 'Virginia Housing pairs its grants and second mortgages with its own first mortgages, so ask how the pieces fit together.',
    loansLead: 'These are the loans Nick offers for a Richmond home:',
    faqs: [
      { q: 'Is Richmond in Henrico County?', a: 'No. Richmond is an independent city, so it has no county. Many addresses that say Richmond are really in Henrico or Chesterfield County, which changes the tax bill.' },
      { q: 'Does a historic district limit what I can do to a Richmond home?', a: 'It can. Some districts review exterior changes like windows and porches. That does not change the loan, but it can change your plans.' },
      { q: 'Are Richmond row houses harder to finance?', a: 'Not usually. A row house on its own lot is reviewed like any house, while a unit in a condo building also needs a condo review.' },
      { q: 'Do older Richmond homes need a closer inspection?', a: 'A careful look at the roof, the foundation and any old plumbing is worth it. Repairs the appraiser flags may need to be done before closing.' },
    ],
    near: ['va-alexandria', 'va-norfolk'],
    learn: 'first-time-homebuyer-steps',
  },

  'va-virginia-beach': {
    code: 'VA', slug: 'virginia-beach', name: 'Virginia Beach', county: 'independent city', independent: true, photo: 'city-va-virginia-beach',
    description: 'Home loans in Virginia Beach, VA: VA, FHA and conventional loans near the bases, flood zones and Virginia Housing programs. From Nick Flores.',
    lead: 'Serving Virginia Beach. Nick Flores helps Hampton Roads buyers, including Navy families, compare their loan choices.',
    intro: [
      'Virginia Beach runs from the oceanfront to farmland in the south. Naval Air Station Oceana and Joint Expeditionary Base Little Creek-Fort Story are both in the city.',
      'Military moves often come on short notice. Nick starts the VA eligibility step early so the loan keeps pace with your orders.',
    ],
    areasLead: 'Virginia Beach is an independent city, so no county surrounds it. Areas buyers ask about:',
    areas: ['The Oceanfront, along Atlantic Avenue.', 'The North End, north of the resort strip.', 'Kempsville, in the middle of the city.', 'Great Neck, along Broad Bay and Linkhorn Bay.', 'Sandbridge, a beach community in the southeast.'],
    programsNote: 'Virginia Housing also lists grants for military buyers; its site has the details.',
    loansLead: 'VA, FHA and conventional loans all come up with Virginia Beach buyers. Each has a plain guide:',
    faqs: [
      { q: 'Do I need flood insurance near the water?', a: 'Only if the home is in a mapped flood zone or the lender asks for it. Many coastal homes are, so check the flood zone before you make an offer.' },
      { q: 'Can I buy a condo at the Oceanfront?', a: 'Often, yes, if the building qualifies. Some oceanfront buildings run like hotels, and a lender may not treat those as a home.' },
      { q: 'Is Virginia Beach part of Norfolk?', a: 'No. They are separate independent cities that share a border, and each one sets its own property tax.' },
      { q: 'How does a VA loan work for a Navy family here?', a: 'VA backs the loan, and a lender makes it, for eligible service members, veterans and some surviving spouses. Your first step is the Certificate of Eligibility.' },
    ],
    near: ['va-norfolk', 'va-richmond'],
    learn: 'va-loan-basics',
  },

  'va-arlington': {
    code: 'VA', slug: 'arlington', name: 'Arlington', county: 'Arlington County', photo: 'city-va-arlington',
    description: 'Home loans in Arlington, VA: conventional, jumbo, FHA and VA loans, condos near the Metro and Virginia Housing programs. From Nick Flores.',
    lead: 'Serving Arlington. Nick Flores helps buyers in Arlington County compare loans for condos near the Metro, townhomes and single-family homes.',
    intro: [
      'Arlington sits across the Potomac River from Washington, D.C. Many buyers here choose a condo or townhome near one of the Metro stations.',
      'Many buyers work for the federal government or for a contractor. Nick explains how a lender reviews government pay and contract work.',
    ],
    areasLead: 'Arlington is Arlington County, a county with no separate cities inside it. Areas buyers ask about:',
    areas: ['Clarendon, along the Orange Line.', 'Ballston, at the west end of the Orange Line corridor.', 'Rosslyn, across the Key Bridge from Georgetown.', 'Shirlington, in the south of the county.', 'Lyon Park, a neighborhood of older homes near Clarendon.'],
    programsNote: 'Arlington County has also run homebuyer help for moderate-income buyers. [[VERIFY: NICK: which Arlington programs are open now]]',
    loansLead: 'Arlington buyers often set a condo loan beside a jumbo loan for a house. Every guide is here:',
    faqs: [
      { q: 'Is Arlington a city or a county?', a: 'It is a county. Arlington County has no incorporated cities, so an Arlington address is simply in the county.' },
      { q: 'How does a lender treat federal contract work?', a: 'A contract job with a steady history can count like other work. If your contract is new or ends soon, the lender may ask for more, so tell Nick early.' },
      { q: 'Do condos near the Metro need a building review?', a: "Yes. The lender looks at the building's budget, insurance and owner mix, and an FHA or VA loan needs the building to be approved. Ask for the condo documents early." },
      { q: 'Can I buy in Arlington if I work in the District?', a: 'Yes. A job across the river is reviewed like any other job. The lender needs your usual pay records and work history.' },
    ],
    near: ['va-alexandria', 'va-richmond'],
    learn: 'how-much-house-can-i-afford',
  },

  'va-alexandria': {
    code: 'VA', slug: 'alexandria', name: 'Alexandria', county: 'independent city', independent: true, photo: 'city-va-alexandria',
    description: 'Home loans in Alexandria, VA: conventional, jumbo, FHA and VA loans, historic Old Town homes and Virginia Housing programs. From Nick Flores.',
    lead: 'Serving Alexandria. Nick Flores helps buyers compare loans for Old Town row houses, condos and homes across the city.',
    intro: [
      'Alexandria sits on the Potomac just south of Washington, D.C., and its Old Town dates to colonial times. Many homes there are historic row houses on brick sidewalks.',
      'Away from Old Town, the city has postwar neighborhoods, garden apartments and newer condos. Nick helps you compare loans for whichever one you choose.',
    ],
    areasLead: 'Alexandria is an independent city, so it is not part of a county; Fairfax County borders it. Areas buyers ask about:',
    areas: ['Old Town, along the Potomac waterfront.', 'Del Ray, north of Old Town.', 'Rosemont, near the King Street Metro.', 'Parkfairfax, with garden condos near Shirlington.', 'The West End, near Interstate 395.'],
    programsNote: 'The City of Alexandria has also offered its own homebuyer help. [[VERIFY: NICK: which Alexandria programs are open now]]',
    loansLead: 'These are the loans Nick offers for an Alexandria home:',
    faqs: [
      { q: 'Is an Alexandria address always in the city?', a: 'No. Many addresses that say Alexandria are in Fairfax County, outside the city. That changes the tax bill and the services, so check before you buy.' },
      { q: "Does Old Town's historic district affect a purchase?", a: 'Exterior changes there go through a city review, so plans for windows, doors or additions can take longer. The loan rules stay the same.' },
      { q: 'Can I use an FHA loan for a Parkfairfax condo?', a: 'Only if the building is approved for FHA. Nick checks its status early so you know which loans fit.' },
      { q: 'How do lenders treat a federal job?', a: 'Federal pay is steady and easy to document with pay stubs and tax forms. A move between agencies usually causes no trouble when there is no gap.' },
    ],
    near: ['va-arlington', 'va-richmond'],
    learn: 'fha-vs-va-vs-conventional',
  },

  'va-norfolk': {
    code: 'VA', slug: 'norfolk', name: 'Norfolk', county: 'independent city', independent: true, photo: 'city-va-norfolk',
    description: 'Home loans in Norfolk, VA: VA loans near Naval Station Norfolk, FHA and conventional loans, flood zones and Virginia Housing programs.',
    lead: 'Serving Norfolk. Nick Flores helps Navy families and other buyers in Norfolk compare their loan choices by phone and email.',
    intro: [
      'Norfolk is home to Naval Station Norfolk, and water surrounds much of the city. Neighborhoods range from historic Ghent to homes along the Lafayette River.',
      'Some Norfolk streets flood at high tide, so flood zones and insurance come up early. Nick asks for an insurance quote before you count on a payment.',
    ],
    areasLead: 'Norfolk is an independent city with no county around it. Areas buyers ask about:',
    areas: ['Ghent, with older homes near downtown.', 'Larchmont, along the Lafayette River.', 'Ocean View, on the Chesapeake Bay shore.', 'Colonial Place, on a peninsula in the Lafayette River.', 'East Beach, a newer neighborhood on the bay.'],
    programsNote: 'Norfolk buyers who served can ask whether a Virginia Housing grant works with a VA loan.',
    loansLead: 'Every loan Nick offers for a Norfolk home has its own guide:',
    faqs: [
      { q: 'Can I use a VA loan near Naval Station Norfolk?', a: 'Yes. Eligible service members, veterans and some surviving spouses can use a VA loan for a Norfolk home. Start with your Certificate of Eligibility.' },
      { q: 'Why do lenders ask about flood zones in Norfolk?', a: 'If the home is in a mapped flood zone, the lender requires flood insurance. That cost is part of the monthly payment the lender reviews.' },
      { q: 'Can I rent out my Norfolk home if I get new orders?', a: 'Often, yes, once you have lived in it as your loan requires. Ask Nick how your loan treats a move, so you can plan the rental early.' },
      { q: 'Is Norfolk in a county?', a: 'No. Norfolk is an independent city with its own government, so there is no county tax bill on top of the city one.' },
    ],
    near: ['va-virginia-beach', 'va-richmond'],
    learn: 'should-i-refinance',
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

export const STATE_SLUG = { AZ: 'arizona', CA: 'california', FL: 'florida', NV: 'nevada', OR: 'oregon', TN: 'tennessee', TX: 'texas', VA: 'virginia', WA: 'washington' };
export const cityPath = (key) => `/states/${STATE_SLUG[CITY_PAGES[key].code]}/${CITY_PAGES[key].slug}`;

// "Cities we serve" on each state page that has city pages: photo cards, in the order written above.
export const cityGrid = (code) => (code === 'NV' ? NV_GRID
  : Object.entries(CITY_PAGES).filter(([, c]) => c.code === code).map(([k, c]) => ({ to: cityPath(k), name: c.name, photo: c.photo })));
