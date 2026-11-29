// Learn center articles (/learn/<slug>). Plain words, short sentences, written for Nick Flores. Markup as in articles.js:
// [text](/path) inside link, [text](sourceKey or https://...) outside link, [[VERIFY: WHO: what]] pending note.
// Rules: no rates, APRs, payments, loan limits, fee percentages, credit cutoffs or DTI numbers. No promises. No superlatives.
// Read time is counted from the words (about 200 a minute), never typed.

export const LEARN_CATEGORIES = [
  ['buying', 'Buying'], ['first-time', 'First-time buyers'], ['refinancing', 'Refinancing'],
  ['equity', 'Home equity'], ['va', 'VA and military'], ['budget', 'Credit and budgeting'],
];

export const LEARN = {
  'first-time-homebuyer-steps': {
    title: 'First-time homebuyer steps',
    line: 'The steps from your first question to the keys, in order, with what to do at each one.',
    category: 'first-time',
    description: 'The steps to buying your first home, in order: budget, pre-approval, house hunting, the offer, underwriting and closing. Plain words from Nick Flores.',
    calc: 'home-affordability',
    loan: ['/first-time-buyer', 'First-time buyers'],
    sections: [
      { h: 'Start with your budget', blocks: [
        'Before you look at homes, look at your own numbers. What do you earn each month, what do you already pay on debts, and how much cash do you have saved? Those three things shape everything that follows.',
        'Think about the monthly payment you would be comfortable with, not only the most a lender might allow. A home comes with property taxes, insurance, repairs and, in some places, HOA dues. The [home affordability calculator](/calculators/home-affordability) can help you see a price range from your own numbers.',
      ] },
      { h: 'Check your credit', blocks: [
        'Your credit history affects which loans you can get and what they cost. You can get your credit reports for free at [AnnualCreditReport.com](https://www.annualcreditreport.com/), the site the federal government points people to.',
        'Look for mistakes, such as accounts you do not recognize or late payments that were on time. If you find one, the credit bureau has a process to dispute it. Fixing errors early gives them time to clear.',
      ] },
      { h: 'Save for more than the down payment', blocks: [
        'The down payment is the part of the price you pay up front. Each loan program sets its own minimum, and some are lower than many buyers expect. The [down payment calculator](/calculators/down-payment) shows the cash a given share of the price would take.',
        'You will also need money for closing costs, prepaid items like insurance and property taxes, and moving. Some buyers can get help from a state housing agency program. See [down payment help](/down-payment-help).',
      ] },
      { h: 'Get pre-approved', blocks: [
        'A pre-approval is a lender\'s review of your income, assets, debts and credit. It tells you roughly how much you may be able to borrow and shows sellers you are a serious buyer. It is not a commitment to lend, and it can change.',
        'Nick will tell you which documents to gather. Most lenders ask for pay stubs, tax returns or W-2s, bank statements and a photo ID. Please do not send documents through a website form.',
      ] },
      { h: 'Find a real estate agent and shop', blocks: [
        'A buyer\'s agent helps you find homes, understand the local market and write an offer. Ask how they are paid before you sign anything with them.',
        'Make a short list of what you need and what you would like. Visit homes at different times of day. Look past the paint and furniture at the roof, the windows, the heating and cooling and the neighborhood.',
      ] },
      { h: 'Make an offer and get an inspection', blocks: [
        'Your agent writes the offer: the price, the earnest money deposit, the closing date and any conditions, such as a home inspection or an appraisal. The seller can accept, reject or counter.',
        'A home inspection looks for problems you cannot see on a walk-through. It is separate from the appraisal, which the lender orders to check the home\'s value.',
      ] },
      { h: 'Underwriting and closing', blocks: [
        'Once your offer is accepted, your loan goes to underwriting. The underwriter checks your file and the appraisal and may ask for more documents. Answer quickly, and do not open new credit or make big purchases while you wait.',
        'Before closing you receive a Closing Disclosure. The [CFPB explains each line](cfpbEstimate) of the Loan Estimate and closing forms. Compare it with your Loan Estimate and ask about anything that changed. Then you sign, pay your closing costs and get the keys.',
      ] },
      { h: 'Where to get help', blocks: [
        'The [CFPB\'s home buying guide](cfpbBuying) walks through every step. A HUD-approved housing counselor can review your situation, often for free or at low cost: [find one here](hudCounselors).',
        'Nick can answer questions at any step. Call or [send a message](/contact).',
      ] },
    ],
  },
  'how-much-house-can-i-afford': {
    title: 'How much house can I afford?',
    line: 'How income, debts, savings and the monthly payment fit together, and how to pick a number you are comfortable with.',
    category: 'budget',
    description: 'How to work out how much house you can afford from your income, debts, savings and the full monthly cost of owning. Plain words from Nick Flores.',
    calc: 'home-affordability',
    loan: ['/buy-a-home', 'Buying a home'],
    sections: [
      { h: 'Two different questions', blocks: [
        'There are two questions here, and they are not the same. One is how much a lender might let you borrow. The other is how much you are comfortable paying every month. The second one matters more, because you are the one who lives with the payment.',
      ] },
      { h: 'What lenders look at', blocks: [
        'Lenders look at your income, your monthly debts, your credit history, your savings and the home itself. They compare your monthly debts, including the new housing payment, with your income. Each loan program sets its own limits.',
        'This site does not list those limits, because they vary by program and change over time. Nick can tell you what applies to you.',
      ] },
      { h: 'The full monthly cost of a home', blocks: [
        'A mortgage payment is more than principal and interest. Most include property taxes and homeowners insurance, collected each month in an escrow account. Some loans have mortgage insurance. Some homes have HOA dues.',
        'Then there are costs that are not on the bill: repairs, maintenance, utilities that may be higher than in a rental, and furniture. Build those into your budget too. The [mortgage payment calculator](/calculators/mortgage-payment) shows how the pieces add up.',
      ] },
      { h: 'Cash you need up front', blocks: [
        'You need cash for the down payment, closing costs and prepaid items. It helps to keep savings left over after closing, for repairs or a job change. A home with no cushion left can be stressful.',
        'The [down payment calculator](/calculators/down-payment) helps you plan. [Down payment help](/down-payment-help) explains where assistance can come from.',
      ] },
      { h: 'A simple way to find your number', blocks: [
        { list: [
          'Add up your monthly take-home pay and your fixed bills.',
          'Decide what monthly housing payment still leaves room for savings and everyday life.',
          'Use the [affordability calculator](/calculators/home-affordability) with that comfort level to see a price range.',
          'Ask Nick to check the numbers against the loan you are considering.',
        ] },
        'If the range is lower than you hoped, you can save longer, pay down debts first, or look at different areas or types of homes.',
      ] },
      { h: 'Where to learn more', blocks: [
        'The [CFPB\'s home buying guide](cfpbBuying) has worksheets for budgeting. A [HUD-approved housing counselor](hudCounselors) can go through your budget with you.',
      ] },
    ],
  },
  'fha-vs-va-vs-conventional': {
    title: 'FHA vs. VA vs. conventional',
    line: 'Who each loan is for, how it works, and how it is paid for, side by side.',
    category: 'buying',
    description: 'FHA, VA and conventional loans compared in plain words: who each one fits, who backs it, and how mortgage insurance and fees work. From Nick Flores.',
    calc: 'mortgage-payment',
    loan: ['/loans', 'All loan options'],
    sections: [
      { h: 'Three common choices', blocks: [
        'Most home buyers look at one of three kinds of loans: FHA, VA or conventional. A bank or mortgage company makes all three. The difference is who backs the loan and what rules come with it.',
      ] },
      { h: 'FHA loans', blocks: [
        'The Federal Housing Administration, part of HUD, insures FHA loans. The insurance protects the lender, which can make it easier for some buyers to qualify, such as buyers with a smaller down payment or a shorter credit history.',
        'Every FHA loan has mortgage insurance, paid partly up front and partly each month. The home must meet HUD\'s property standards. FHA loans are for homes you will live in. Read more on the [FHA loans page](/fha-loans).',
      ] },
      { h: 'VA loans', blocks: [
        'The U.S. Department of Veterans Affairs backs VA loans for eligible veterans, active-duty service members and certain surviving spouses. VA decides who is eligible.',
        'Eligible borrowers may not need a down payment, and VA loans do not have monthly mortgage insurance. There can be a one-time VA funding fee, and some borrowers do not pay it. Read more on the [VA loans page](/va-loans) and in [VA loan basics](/learn/va-loan-basics).',
      ] },
      { h: 'Conventional loans', blocks: [
        'A conventional loan has no government insurance or guarantee. Many follow rules set by Fannie Mae and Freddie Mac. [[VERIFY: SUNNYHILL: confirm Fannie Mae and Freddie Mac wording]]',
        'With a smaller down payment, conventional loans usually have private mortgage insurance, which can often be removed later. They can be fixed or adjustable. Read more on the [conventional loans page](/conventional-loans).',
      ] },
      { h: 'How to compare them', blocks: [
        'Ask for a Loan Estimate on each loan you are considering, for the same home and down payment. Compare the monthly payment, the cash needed at closing and the total cost over the years you expect to keep the loan.',
        'The answer depends on your numbers. For some buyers a conventional loan costs less over time. For others FHA or VA does. Nick can show you them side by side. The [mortgage payment calculator](/calculators/mortgage-payment) helps you test numbers of your own.',
      ] },
    ],
  },
  'should-i-refinance': {
    title: 'Should I refinance?',
    line: 'The reasons people refinance, the costs, and how to tell whether it pays off for you.',
    category: 'refinancing',
    description: 'When a refinance can make sense, what it costs, how the break-even point works, and the questions to ask first. Plain words from Nick Flores.',
    calc: 'refinance',
    loan: ['/refinance', 'Refinancing'],
    sections: [
      { h: 'What a refinance is', blocks: [
        'A refinance replaces your current mortgage with a new one. The new loan pays off the old one, and you make payments on the new loan from then on.',
      ] },
      { h: 'Why people refinance', blocks: [
        { list: [
          'To change the rate or the term, for a different monthly payment or to pay the loan off sooner. See [rate-and-term refinance](/rate-and-term-refinance).',
          'To switch from an adjustable rate to a fixed rate, or the other way around.',
          'To take cash out of their equity. See [cash-out refinance](/cash-out-refinance).',
          'To remove a co-borrower, or to change the loan type.',
        ] },
      ] },
      { h: 'What it costs', blocks: [
        'A refinance has closing costs, much like the loan you have now did. They can include lender fees, an appraisal and title costs. Some can be rolled into the loan, which raises the balance.',
        'Your Loan Estimate lists every cost. The [CFPB explains the form](cfpbEstimate).',
      ] },
      { h: 'The break-even point', blocks: [
        'If a refinance lowers your monthly payment, divide the closing costs by the monthly savings. That is how many months it takes to earn back what you paid. If you plan to keep the home longer than that, the refinance may pay off.',
        'The [refinance calculator](/calculators/refinance) does this math with your own numbers.',
      ] },
      { h: 'Watch the term', blocks: [
        'Starting a new long term can lower the payment while adding years of interest. A lower payment does not always mean you save money in total. Ask for the total cost over the time you expect to keep the loan.',
        'Nick will not promise that a refinance lowers your payment or saves you money. He will show you the numbers both ways.',
      ] },
      { h: 'Questions to ask', blocks: [
        { list: [
          'How long do I plan to stay in this home?',
          'What are the total closing costs, and are any rolled into the loan?',
          'What is my break-even point?',
          'What will I pay in total over the years I expect to keep the loan, compared with keeping my current loan?',
        ] },
      ] },
    ],
  },
  'how-home-equity-works': {
    title: 'How home equity works',
    line: 'What equity is, how it grows, and what borrowing against it really means.',
    category: 'equity',
    description: 'What home equity is, how it builds as you pay your loan and as values change, and the risks of borrowing against it. Plain words from Nick Flores.',
    calc: 'home-equity',
    loan: ['/cash-out-refinance', 'Cash-out refinance'],
    sections: [
      { h: 'What equity is', blocks: [
        'Equity is the part of your home you own outright: the home\'s value minus everything you owe on it. If your home is worth more than you owe, you have equity. The [home equity calculator](/calculators/home-equity) shows yours from your own numbers.',
      ] },
      { h: 'How equity grows', blocks: [
        'Equity grows in two ways. Each payment pays down part of the loan balance. And if home values in your area rise, the value of your home rises too.',
        'It can also shrink. If values fall, or if you borrow more against the home, your equity goes down. Early in a loan, most of each payment goes to interest, so equity from payments builds slowly at first. The [amortization calculator](/calculators/amortization) shows how.',
      ] },
      { h: 'Ways to use equity', blocks: [
        'Homeowners sometimes borrow against their equity for repairs, to pay off other debts or for another large cost. One way is a [cash-out refinance](/cash-out-refinance), which replaces your mortgage with a bigger one and pays you the difference.',
        'Other options exist, such as a home equity loan or line of credit. Nick can tell you which ones SunnyHill offers. [[VERIFY: SUNNYHILL: which home equity products are offered]]',
      ] },
      { h: 'The risk comes first', blocks: [
        'When you borrow against your home, the home secures the loan. If you cannot make the payments, you could lose it. That is a bigger risk than an unsecured debt like a credit card.',
        'Ask what the new loan will cost in total, not only the monthly payment, and think about why you are borrowing. Borrowing for a repair that protects the home is different from borrowing for something that will not last.',
      ] },
      { h: 'How lenders see your equity', blocks: [
        'A lender uses an appraisal, not your own estimate, to value the home. Lenders also limit how much of your equity you can borrow against. The limit depends on the loan program.',
      ] },
    ],
  },
  'va-loan-basics': {
    title: 'VA loan basics',
    line: 'Who may be eligible, the Certificate of Eligibility, the funding fee and the steps to buy.',
    category: 'va',
    description: 'VA home loan basics for veterans, service members and surviving spouses: eligibility, the COE, the funding fee and the steps. From Nick Flores.',
    calc: 'va-housing-allowance',
    loan: ['/va-loans', 'VA loans'],
    sections: [
      { h: 'What a VA loan is', blocks: [
        'A VA loan is a home loan backed by the U.S. Department of Veterans Affairs. A private lender makes the loan, and VA guarantees part of it. It is a benefit earned through service.',
      ] },
      { h: 'Who may be eligible', blocks: [
        'Many veterans, active-duty service members, National Guard and Reserve members, and certain surviving spouses may be eligible. The rules depend on when and how long you served. [VA explains eligibility](vaEligibility).',
        'VA decides eligibility, not the lender.',
      ] },
      { h: 'The Certificate of Eligibility', blocks: [
        'The Certificate of Eligibility (COE) shows a lender you may be eligible. A lender can often request it for you, or you can [request it from VA](vaCoe).',
      ] },
      { h: 'What makes VA loans different', blocks: [
        { list: [
          'Eligible borrowers may not need a down payment.',
          'There is no monthly mortgage insurance.',
          'There can be a one-time VA funding fee. Some borrowers, such as many with a service-connected disability, do not pay it. [VA explains the fee](vaFee).',
          'The home must be your primary residence and meet VA\'s minimum property requirements.',
        ] },
      ] },
      { h: 'Using your housing allowance', blocks: [
        'If you receive a Basic Allowance for Housing (BAH), lenders often count it as income. The [VA and military housing allowance calculator](/calculators/va-housing-allowance) turns your BAH, other income and debts into an estimated price range.',
        'VA also looks at residual income: the money left each month after major expenses. Nick can walk you through it.',
      ] },
      { h: 'The steps', blocks: [
        { list: [
          'Get your COE, or ask Nick to request it.',
          'Get pre-approved and find an agent who knows VA loans.',
          'Make an offer. The VA appraisal checks the value and the property requirements.',
          'Underwriting, then closing.',
        ] },
        'Read more on the [VA loans page](/va-loans) and the [VA and military buyers page](/buy/va-military).',
      ] },
    ],
  },
};

export const LEARN_ORDER = ['first-time-homebuyer-steps', 'how-much-house-can-i-afford', 'fha-vs-va-vs-conventional', 'should-i-refinance', 'how-home-equity-works', 'va-loan-basics'];
export const learnPath = (slug) => `/learn/${slug}`;

const words = (a) => [a.title, a.line, ...a.sections.flatMap((s) => [s.h, ...s.blocks.flatMap((b) => (typeof b === 'string' ? [b] : b.list || []))])]
  .join(' ').replace(/\[\[[^\]]*\]\]/g, '').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').split(/\s+/).filter(Boolean).length;
export const readMinutes = (slug) => Math.max(1, Math.round(words(LEARN[slug]) / 200));

// Which articles go under each loan page (Related articles). Calculator pages use their own list in calculators.js.
export const LOAN_ARTICLES = {
  'fha-loans': ['fha-vs-va-vs-conventional', 'first-time-homebuyer-steps', 'how-much-house-can-i-afford'],
  'va-loans': ['va-loan-basics', 'fha-vs-va-vs-conventional', 'how-much-house-can-i-afford'],
  'conventional-loans': ['fha-vs-va-vs-conventional', 'how-much-house-can-i-afford', 'first-time-homebuyer-steps'],
  'jumbo-loans': ['how-much-house-can-i-afford', 'fha-vs-va-vs-conventional', 'first-time-homebuyer-steps'],
  refinance: ['should-i-refinance', 'how-home-equity-works', 'fha-vs-va-vs-conventional'],
  'rate-and-term-refinance': ['should-i-refinance', 'how-home-equity-works', 'how-much-house-can-i-afford'],
  'va-refinance': ['va-loan-basics', 'should-i-refinance', 'how-home-equity-works'],
  'cash-out-refinance': ['how-home-equity-works', 'should-i-refinance', 'how-much-house-can-i-afford'],
  'first-time-buyer': ['first-time-homebuyer-steps', 'how-much-house-can-i-afford', 'fha-vs-va-vs-conventional'],
  'buy-a-home': ['first-time-homebuyer-steps', 'how-much-house-can-i-afford', 'fha-vs-va-vs-conventional'],
  'down-payment-help': ['first-time-homebuyer-steps', 'how-much-house-can-i-afford', 'fha-vs-va-vs-conventional'],
  'nevada-fha-loans': ['fha-vs-va-vs-conventional', 'first-time-homebuyer-steps', 'how-much-house-can-i-afford'],
  'nevada-va-loans': ['va-loan-basics', 'fha-vs-va-vs-conventional', 'how-much-house-can-i-afford'],
  'buy-first-time-homebuyer': ['first-time-homebuyer-steps', 'how-much-house-can-i-afford', 'fha-vs-va-vs-conventional'],
  'buy-va-military': ['va-loan-basics', 'how-much-house-can-i-afford', 'fha-vs-va-vs-conventional'],
  'refinance-debt-consolidation': ['how-home-equity-works', 'should-i-refinance', 'how-much-house-can-i-afford'],
  'buy-relocation': ['first-time-homebuyer-steps', 'how-much-house-can-i-afford', 'fha-vs-va-vs-conventional'],
};
