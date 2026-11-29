// The calculators' names and one-line summaries: all the route table needs. The full page text is in calculators.js, which loads only
// with the calculator pages (and in the prerender).
export const CALC_META = {
  'home-affordability': { name: 'Home affordability calculator', short: 'Home affordability', line: 'Your income, debts and down payment, turned into an estimated price range.' },
  'mortgage-payment': { name: 'Mortgage payment calculator', short: 'Mortgage payment', line: 'A monthly payment estimate with principal, interest, taxes, insurance and HOA.' },
  refinance: { name: 'Refinance calculator', short: 'Refinance', line: 'A new payment estimate and how many months it takes to cover the closing costs.' },
  'rent-vs-buy': { name: 'Rent vs. buy calculator', short: 'Rent vs. buy', line: 'A simple side-by-side of renting and buying over the years you choose.' },
  amortization: { name: 'Amortization calculator', short: 'Amortization', line: 'A year-by-year and month-by-month schedule of principal, interest and balance.' },
  'home-equity': { name: 'Home equity calculator', short: 'Home equity', line: 'Your estimated equity: what the home is worth minus what you owe.' },
  'mortgage-payoff': { name: 'Mortgage payoff calculator', short: 'Mortgage payoff', line: 'How much time and interest an extra monthly payment could save.' },
  'down-payment': { name: 'Down payment calculator', short: 'Down payment', line: 'The cash you need for the down payment and closing costs, plus where to look for help.' },
  'va-housing-allowance': { name: 'VA and military housing allowance calculator', short: 'VA / military housing allowance', line: 'Your BAH, other income and debts, turned into an estimated price range.' },
  'debt-consolidation': { name: 'Debt consolidation calculator', short: 'Debt consolidation', line: 'Your total monthly debt payments now, compared with one combined payment.' },
};
export const CALC_ORDER = Object.keys(CALC_META);
export const calcPath = (slug) => `/calculators/${slug}`;
