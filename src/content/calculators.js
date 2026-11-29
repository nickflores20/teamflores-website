// The ten calculators: the words on each page (intro, how it works, three questions), which tab they sit under on /calculators, and which
// articles and loan pages they link to. The math and the forms are in src/calc/. Plain text only, so the schema and the FAQ code can read it.
// Rules: no rates, APRs or promised payments anywhere. Every number comes from the visitor. No DTI limits, credit cutoffs or loan limits.
// FAQ answers never contain "%", "percent" or "APR" (scripts/check-seo.mjs checks the FAQ schema).

export const CALC_DISCLAIMER = 'Estimate only. Not a loan offer or a commitment to lend. Your actual rate, payment, and costs depend on your credit, the property, and loan program. Talk to Nick for real numbers.';

export const CALCS = {
  'home-affordability': {
    name: 'Home affordability calculator',
    short: 'Home affordability',
    line: 'Your income, debts and down payment, turned into an estimated price range.',
    tabs: ['buy'],
    icon: 'house',
    intro: 'How much house can you afford? Enter your income, your monthly debts, your down payment and a rate you want to test. The calculator turns them into an estimated price range. You choose how much of your income you want to spend on debts each month, so the range follows your comfort level, not a rule from this page.',
    how: [
      'Your gross monthly income is your yearly income divided by twelve. The share you choose sets your total monthly budget for all debts. Your current monthly debts come out of that budget, and so does the estimate you enter for taxes, insurance and HOA dues. What is left is the most you would put toward principal and interest.',
      'That monthly amount, the rate you entered and the loan term give a loan amount. Your down payment is added to get a price. The low end of the range uses a slightly smaller budget, to leave some room.',
      'Lenders set their own limits, and they look at more than income and debts: credit, savings, the property and the loan program all count. Nick can tell you what applies to you.',
    ],
    faqs: [
      { q: 'Is this how much a lender will approve?', a: 'No. It is an estimate from the numbers you enter. A lender looks at your full file, including credit, income documents, savings and the property, before deciding anything.' },
      { q: 'Why do I enter the rate?', a: 'This site does not post rates. Rates change and depend on your situation. Enter one you want to test, or ask Nick for a real quote.' },
      { q: 'What counts as a monthly debt?', a: 'Payments that show on a credit report, such as car loans, student loans, credit card minimums and personal loans. Everyday bills like groceries and utilities are not counted, but they still matter to your budget.' },
    ],
    articles: ['how-much-house-can-i-afford', 'first-time-homebuyer-steps', 'fha-vs-va-vs-conventional'],
    loans: [['/first-time-buyer', 'First-time buyers'], ['/fha-loans', 'FHA loans']],
  },
  'mortgage-payment': {
    name: 'Mortgage payment calculator',
    short: 'Mortgage payment',
    line: 'A monthly payment estimate with principal, interest, taxes, insurance and HOA.',
    tabs: ['buy'],
    icon: 'calculator',
    intro: 'Estimate a monthly mortgage payment. Enter the price, your down payment, the loan term and a rate you want to test, then add property taxes, homeowners insurance and any HOA dues. The calculator shows one monthly total and how it breaks down.',
    how: [
      'The loan amount is the price minus your down payment. Principal and interest use the standard formula for a fixed-rate loan that is paid off over the term you choose.',
      'Property taxes and homeowners insurance are entered as yearly amounts and divided by twelve, because most lenders collect them each month in an escrow account. HOA dues are added as you enter them.',
      'Some loans also have mortgage insurance, and some have other costs. They are not included here. Your Loan Estimate lists every cost.',
    ],
    faqs: [
      { q: 'Why is there no rate filled in?', a: 'This site does not post rates. Enter a rate you want to test. For a real number, ask Nick for a quote based on your situation.' },
      { q: 'Does this include mortgage insurance?', a: 'No. FHA loans have mortgage insurance, and conventional loans can too with a smaller down payment. Nick can tell you whether it applies and how much it would be.' },
      { q: 'Where do I find property taxes?', a: 'A home listing often shows the last tax bill. Your county assessor or treasurer has the official amount.' },
    ],
    articles: ['how-much-house-can-i-afford', 'fha-vs-va-vs-conventional', 'first-time-homebuyer-steps'],
    loans: [['/conventional-loans', 'Conventional loans'], ['/fha-loans', 'FHA loans']],
  },
  refinance: {
    name: 'Refinance calculator',
    short: 'Refinance',
    line: 'A new payment estimate and how many months it takes to cover the closing costs.',
    tabs: ['refinance'],
    icon: 'refresh',
    intro: 'Would a refinance pay off for you? Enter your current balance and payment, the new term, a rate you want to test and the closing costs. The calculator estimates the new payment and how many months of savings it would take to cover the closing costs.',
    how: [
      'The new payment is principal and interest on your current balance, over the new term, at the rate you entered. It is compared with the principal and interest you pay now.',
      'If the new payment is lower, the break-even point is the closing costs divided by the monthly savings. If you plan to keep the home longer than that, the refinance may pay off. If not, it may not.',
      'A new term can restart the clock, so you may pay interest for longer even with a lower payment. Ask Nick to compare the total cost over the time you expect to keep the loan.',
    ],
    faqs: [
      { q: 'What is a break-even point?', a: 'The number of months it takes for the monthly savings to add up to what you paid to refinance. After that point the savings are yours.' },
      { q: 'Should I include taxes and insurance in my current payment?', a: 'No. Enter only principal and interest, so the two payments are compared the same way. Taxes and insurance usually stay about the same after a refinance.' },
      { q: 'Does a lower payment always mean I save money?', a: 'No. A longer term can mean more interest over the life of the loan. Nick will not promise that a refinance saves you money, and he will show you the full picture.' },
    ],
    articles: ['should-i-refinance', 'how-home-equity-works', 'fha-vs-va-vs-conventional'],
    loans: [['/refinance', 'Refinancing'], ['/rate-and-term-refinance', 'Rate-and-term refinance']],
  },
  'rent-vs-buy': {
    name: 'Rent vs. buy calculator',
    short: 'Rent vs. buy',
    line: 'A simple side-by-side of renting and buying over the years you choose.',
    tabs: ['buy'],
    icon: 'house',
    intro: 'Is it better to rent or buy? Enter your rent, a home price, how many years you plan to stay and your own guess at how home values will change. The calculator compares what you would pay renting with what buying would cost after the equity you build.',
    how: [
      'Renting: your monthly rent, times the number of months you stay. Rent increases are not included, so the rent side may be low over long stays.',
      'Buying: your down payment, plus principal and interest at the rate you enter, plus the monthly taxes, insurance and HOA you enter. At the end, the home is valued with your appreciation guess and the remaining loan balance is subtracted. That equity is taken off the cost of owning.',
      'Selling costs, repairs, moving costs and tax effects are not included. Home values can go down as well as up. Treat this as a starting point for a conversation, not a decision.',
    ],
    faqs: [
      { q: 'What appreciation should I enter?', a: 'There is no right number. Home values can rise or fall. Try a few guesses, including zero, to see how much the answer depends on it.' },
      { q: 'Why does the number of years matter so much?', a: 'Buying has up-front costs. The longer you stay, the more time equity has to build and the more those costs are spread out.' },
      { q: 'Is this financial advice?', a: 'No. It is a simple estimate from your own numbers. A housing counselor or a financial adviser can help you weigh the decision.' },
    ],
    articles: ['first-time-homebuyer-steps', 'how-much-house-can-i-afford', 'how-home-equity-works'],
    loans: [['/buy-a-home', 'Buying a home'], ['/first-time-buyer', 'First-time buyers']],
  },
  amortization: {
    name: 'Amortization calculator',
    short: 'Amortization',
    line: 'A year-by-year and month-by-month schedule of principal, interest and balance.',
    tabs: ['buy', 'refinance'],
    icon: 'list',
    intro: 'See how a loan is paid down. Enter the loan amount, a rate you want to test and the term. The calculator shows the monthly principal and interest and a schedule of how much of each payment goes to principal and to interest, by year or by month.',
    how: [
      'Each month, interest is charged on the balance that is left. The rest of the payment goes to principal. Early on, more of each payment is interest. Later, more is principal.',
      'The schedule assumes a fixed rate, the same payment every month and no extra payments. Taxes, insurance and mortgage insurance are not included.',
      'To see what extra payments would do, try the mortgage payoff calculator.',
    ],
    faqs: [
      { q: 'Why is so much of the early payment interest?', a: 'Interest is charged on the balance. The balance is largest at the start, so the interest part is largest then. As the balance drops, more of each payment goes to principal.' },
      { q: 'Does this work for an adjustable-rate loan?', a: 'Only for the period before the rate can change. After that the payment can go up or down. The CFPB explains how adjustable loans work.' },
      { q: 'Is this my real schedule?', a: 'No. Your lender gives you the actual figures. This is an estimate from the numbers you enter.' },
    ],
    articles: ['fha-vs-va-vs-conventional', 'should-i-refinance', 'how-home-equity-works'],
    loans: [['/conventional-loans', 'Conventional loans'], ['/refinance', 'Refinancing']],
  },
  'home-equity': {
    name: 'Home equity calculator',
    short: 'Home equity',
    line: 'Your estimated equity: what the home is worth minus what you owe.',
    tabs: ['refinance'],
    icon: 'wallet',
    intro: 'How much equity do you have? Enter what you think your home is worth and what you owe on your mortgage, and any other loans secured by the home. The calculator shows your estimated equity and how much of the home you own.',
    how: [
      'Equity is the home value minus every loan secured by it. If you owe more than the home is worth, equity is below zero.',
      'The home value you enter is your own estimate. A lender uses an appraisal, which can come in higher or lower.',
      'Having equity does not mean you can borrow all of it. Lenders set their own limits, and borrowing against your home puts it at risk if you cannot repay.',
    ],
    faqs: [
      { q: 'How do I estimate my home value?', a: 'Look at recent sales of similar homes near you, or ask a real estate agent. Online estimates can be far off. An appraisal is what a lender uses.' },
      { q: 'Can I borrow against all of my equity?', a: 'Usually not. Lenders limit how much you can borrow against your home, and the limit depends on the loan program. Nick can tell you what applies.' },
      { q: 'What can I use equity for?', a: 'People use it for repairs, to pay off other debt, or for other large costs. Your home secures the loan, so the reason you borrow matters.' },
    ],
    articles: ['how-home-equity-works', 'should-i-refinance', 'first-time-homebuyer-steps'],
    loans: [['/cash-out-refinance', 'Cash-out refinance'], ['/refinance/debt-consolidation', 'Debt consolidation']],
  },
  'mortgage-payoff': {
    name: 'Mortgage payoff calculator',
    short: 'Mortgage payoff',
    line: 'How much time and interest an extra monthly payment could save.',
    tabs: ['refinance'],
    icon: 'target',
    intro: 'What if you paid a little extra each month? Enter your balance, your rate, your monthly principal and interest payment and an extra amount. The calculator estimates how much sooner the loan would be paid off and how much interest you would save.',
    how: [
      'The calculator runs your loan month by month: interest on the balance, then the rest of the payment to principal. It does this twice, once with your payment and once with the extra amount added.',
      'The difference in months is the time saved. The difference in total interest is the interest saved.',
      'Some loans have rules about extra payments. Check with your servicer that extra money goes to principal.',
    ],
    faqs: [
      { q: 'Where do I find my rate and balance?', a: 'Your monthly mortgage statement shows both. Use the principal and interest part of your payment, not the total with escrow.' },
      { q: 'Is paying extra always a good idea?', a: 'It depends. Some people keep savings or pay off other debts first. A financial adviser can help you decide.' },
      { q: 'What if my payment does not cover the interest?', a: 'Then the balance would never go down. Check the numbers you entered, especially the rate and the payment.' },
    ],
    articles: ['how-home-equity-works', 'should-i-refinance', 'how-much-house-can-i-afford'],
    loans: [['/refinance', 'Refinancing'], ['/rate-and-term-refinance', 'Rate-and-term refinance']],
  },
  'down-payment': {
    name: 'Down payment calculator',
    short: 'Down payment',
    line: 'The cash you need for the down payment and closing costs, plus where to look for help.',
    tabs: ['buy'],
    icon: 'coins',
    intro: 'How much cash do you need to buy? Enter the price and the share you plan to put down. The calculator shows the down payment, the loan amount and, if you add an estimate, the closing costs. Then pick your state to find its housing agency, which runs any state down payment help.',
    how: [
      'The down payment is the price times the share you choose. The loan amount is what is left. Closing costs are added as you enter them.',
      'Each loan program sets its own minimum down payment. This page does not state them. Nick can tell you what applies to the loan you are considering.',
      'Many states have a housing finance agency with homebuyer programs, and some include down payment help. Who qualifies and how it works is set by each program.',
    ],
    faqs: [
      { q: 'What is the smallest down payment I can make?', a: 'It depends on the loan program. Some government-backed loans allow a smaller down payment than many buyers expect, and VA loans may allow none for eligible borrowers. Nick can tell you the current rules.' },
      { q: 'Do I need cash for more than the down payment?', a: 'Usually, yes. Closing costs, prepaid items such as insurance and taxes, and moving costs add up. Ask Nick for an estimate early.' },
      { q: 'Where can I find down payment help?', a: 'Start with your state housing finance agency. Its programs are linked on each state page on this site. Ask Nick how a program fits with your loan.' },
    ],
    articles: ['first-time-homebuyer-steps', 'how-much-house-can-i-afford', 'fha-vs-va-vs-conventional'],
    loans: [['/down-payment-help', 'Down payment help'], ['/first-time-buyer', 'First-time buyers']],
  },
  'va-housing-allowance': {
    name: 'VA and military housing allowance calculator',
    short: 'VA / military housing allowance',
    line: 'Your BAH, other income and debts, turned into an estimated price range.',
    tabs: ['buy'],
    icon: 'shield',
    intro: 'Using your Basic Allowance for Housing (BAH) to buy? Enter your monthly BAH, your other income, your monthly debts and a rate you want to test. The calculator turns them into an estimated price range. You choose how much of your income you want to spend on debts each month.',
    how: [
      'Your BAH and your other monthly income are added together. The share you choose sets your total monthly budget for all debts. Your current debts and the taxes, insurance and HOA estimate you enter come out of that budget. What is left goes toward principal and interest.',
      'That amount, the rate and the term give a loan amount. Any down payment you enter is added to get a price. VA loans may allow no down payment for eligible borrowers.',
      'VA has its own rules, including a look at residual income, the money left each month after major expenses. Nick can walk you through them. VA decides who is eligible.',
    ],
    faqs: [
      { q: 'Can BAH count as income for a VA loan?', a: 'Lenders often count BAH as income, but the rules depend on your situation and the loan. Nick can tell you how yours would be treated.' },
      { q: 'Do I need a down payment for a VA loan?', a: 'Eligible borrowers may not need one. There can be a VA funding fee and closing costs. The VA explains the funding fee on its site.' },
      { q: 'Who is eligible for a VA loan?', a: 'Many veterans, active-duty service members, and certain surviving spouses. VA decides eligibility and issues the Certificate of Eligibility.' },
    ],
    articles: ['va-loan-basics', 'how-much-house-can-i-afford', 'first-time-homebuyer-steps'],
    loans: [['/va-loans', 'VA loans'], ['/buy/va-military', 'VA and military buyers']],
  },
  'debt-consolidation': {
    name: 'Debt consolidation calculator',
    short: 'Debt consolidation',
    line: 'Your total monthly debt payments now, compared with one combined payment.',
    tabs: ['refinance'],
    icon: 'layers',
    intro: 'Thinking about combining debts? List your debts with their balances and monthly payments, then enter a rate and term you want to test for one combined loan. The calculator compares your total monthly payments now with the estimated payment after.',
    how: [
      'Your current total is the sum of the monthly payments you list. The combined payment is principal and interest on the total balance, at the rate and term you enter.',
      'A lower monthly payment does not always mean you pay less. Stretching debts over a longer term can mean more interest in total. The calculator shows the total interest on the combined loan so you can see it.',
      'If the combined loan is a cash-out refinance, your home secures the debt. Credit card debt is usually unsecured. That is a real change in risk.',
    ],
    faqs: [
      { q: 'Will consolidating lower my payment?', a: 'It might, and it might not. It depends on the rate, the term and the debts. Nick will not promise a lower payment, and he will show you the full cost.' },
      { q: 'Can I use my home to consolidate debt?', a: 'A cash-out refinance can pay off other debts. Your home then secures that money, so missing payments puts the home at risk.' },
      { q: 'What debts can be combined?', a: 'Often credit cards, personal loans and car loans. Nick can tell you what a lender would include.' },
    ],
    articles: ['how-home-equity-works', 'should-i-refinance', 'how-much-house-can-i-afford'],
    loans: [['/refinance/debt-consolidation', 'Debt consolidation'], ['/cash-out-refinance', 'Cash-out refinance']],
  },
};

export const CALC_ORDER = ['home-affordability', 'mortgage-payment', 'refinance', 'rent-vs-buy', 'amortization', 'home-equity', 'mortgage-payoff', 'down-payment', 'va-housing-allowance', 'debt-consolidation'];
export const calcPath = (slug) => `/calculators/${slug}`;

// "Not sure which one?" Three questions, one answer. Plain data: buying or refinancing, the main goal, military yes or no.
export const HELPER_GOALS = {
  buy: [['budget', 'Know my budget'], ['payment', 'Estimate a payment'], ['cash', 'Plan my down payment'], ['rent', 'Compare with renting']],
  refinance: [['lower', 'Lower my payment'], ['equity', 'See my equity'], ['faster', 'Pay off faster'], ['debts', 'Combine debts']],
};
export function recommend(mode, goal, military) {
  if (mode === 'buy') {
    if (goal === 'budget') return military ? 'va-housing-allowance' : 'home-affordability';
    return { payment: 'mortgage-payment', cash: 'down-payment', rent: 'rent-vs-buy' }[goal] || 'mortgage-payment';
  }
  return { lower: 'refinance', equity: 'home-equity', faster: 'mortgage-payoff', debts: 'debt-consolidation' }[goal] || 'refinance';
}
