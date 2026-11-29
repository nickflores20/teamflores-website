// The residential intake at /get-started: questions, answer options, order and branches, kept from the old quote form (INTAKE.md).
// Plain data and plain functions, no React and no imports, so api/lead.js can check every answer against these same lists.
// Rules: no rates, payments or approval promises. Option labels are the visitor's own self-assessment, never stated requirements.

const yesNo = [['yes', 'Yes'], ['no', 'No']];

export const LOAN_TYPES = [
  ['purchase', 'Home purchase'], ['refinance', 'Home refinance'], ['va', 'VA loan'], ['heloc', 'HELOC / equity'],
  ['new_build', 'New build'], ['conv_hybrid', 'Conventional hybrid'], ['reverse', 'Reverse mortgage'], ['not_sure', 'Not sure'],
];
// The refinance-style paths skip the purchase-only questions and ask for the home's value instead of a purchase price.
export const OWNER_PATHS = ['refinance', 'heloc', 'reverse'];

export const PRICE_RANGES = [
  ['under_100k', 'Under $100,000'], ['100_150k', '$100,001 to $150,000'], ['150_200k', '$150,001 to $200,000'], ['200_250k', '$200,001 to $250,000'],
  ['250_300k', '$250,001 to $300,000'], ['300_350k', '$300,001 to $350,000'], ['350_400k', '$350,001 to $400,000'], ['400_450k', '$400,001 to $450,000'],
  ['450_500k', '$450,001 to $500,000'], ['500_600k', '$500,001 to $600,000'], ['600_700k', '$600,001 to $700,000'], ['700_800k', '$700,001 to $800,000'],
  ['800k_1m', '$800,001 to $1,000,000'], ['over_1m', 'Over $1,000,000'],
];

// key: the record field the answer is sent as. owner: shown on the refinance-style paths too. buyOnly: purchase paths only.
// optional: has a Skip button. cols: tiles per row on wide screens.
export const STEPS = [
  { key: 'zip', kind: 'zip', q: 'What is your zip code?', hint: 'The zip code of the home you are buying or own.' },
  { key: 'loanType', q: 'What type of loan do you need?', options: LOAN_TYPES, cols: 4 },
  { key: 'propertyType', q: 'What type of property is it?', cols: 3, options: [
    ['single_family', 'Single family'], ['condo', 'Condo'], ['townhome', 'Townhome'], ['multi_family', 'Multi-family'], ['investment', 'Investment property'], ['vacation', 'Vacation home'],
  ] },
  { key: 'creditScore', q: 'Estimate your credit score.', hint: 'Your best guess is fine. This does not check your credit.', cols: 3, options: [
    ['excellent', 'Excellent 740+'], ['good', 'Good 700-739'], ['average', 'Average 660-699'], ['fair', 'Fair 600-659'], ['below_600', 'Below 600'],
  ] },
  { key: 'firstPurchase', q: 'Is this your first property purchase?', options: yesNo, buyOnly: true },
  { key: 'purchaseStage', q: 'Where are you in the purchase?', buyOnly: true, options: [
    ['signed_agreement', 'Signed a purchase agreement'], ['offer_pending', 'Offer pending or found a property'], ['buying_2_6_months', 'Buying in 2-6 months'], ['researching', 'Researching options'],
  ] },
  { key: 'propertyUse', q: 'How will the property be used?', cols: 3, options: [['primary', 'Primary home'], ['second_home', 'Second home'], ['rental', 'Rental property']] },
  { key: 'priceRange', q: 'What is the purchase price?', ownerQ: 'What is the home\'s estimated value?', options: PRICE_RANGES, cols: 2 },
  { key: 'downPayment', q: 'What is your estimated down payment?', buyOnly: true, cols: 4, options: [
    ['zero', '0% down'], ['3pct', '3% down'], ['3_5pct', '3.5% down'], ['5pct', '5% down'], ['10pct', '10% down'], ['15pct', '15% down'], ['20pct', '20% down'], ['20plus', 'More than 20% down'],
  ] },
  { key: 'rateType', q: 'What kind of rate do you prefer?', cols: 3, options: [['fixed', 'Fixed'], ['adjustable', 'Adjustable'], ['not_sure', 'Not sure']] },
  { key: 'householdIncome', q: 'What is your gross yearly household income?', optional: true, cols: 2, options: [
    ['under_25k', 'Under $25,000'], ['25_50k', '$25,001 to $50,000'], ['50_75k', '$50,001 to $75,000'], ['75_100k', '$75,001 to $100,000'],
    ['100_125k', '$100,001 to $125,000'], ['125_150k', '$125,001 to $150,000'], ['150_200k', '$150,001 to $200,000'], ['over_200k', 'Over $200,000'],
  ] },
  { key: 'employment', q: 'What is your employment status?', cols: 3, options: [
    ['employed', 'Employed'], ['not_employed', 'Not employed'], ['self_employed', 'Self-employed'], ['military', 'Military'], ['other', 'Other'],
  ] },
  { key: 'bankruptcy', q: 'Bankruptcy, short sale, or foreclosure in the last 3 years?', options: yesNo, optional: true },
  { key: 'proofOfIncome', q: 'Can you show proof of income?', options: yesNo, optional: true },
  { key: 'realEstateAgent', q: 'Are you working with a real estate agent?', options: yesNo, buyOnly: true, optional: true },
  { key: 'heardAbout', q: 'How did you hear about us?', optional: true, cols: 4, options: [
    ['bankrate', 'Bankrate'], ['zillow', 'Zillow'], ['other_website', 'Other website'], ['realtor_referral', 'Realtor referral'],
    ['past_client', 'SunnyHill past client referral'], ['google', 'Google'], ['social', 'Social media'], ['other', 'Other'],
  ] },
  { key: 'contact', kind: 'contact', q: 'Last step. How can Nick reach you?' },
];

export const CONTACT_FIELDS = [
  { key: 'firstName', label: 'First name', type: 'text', autoComplete: 'given-name' },
  { key: 'lastName', label: 'Last name', type: 'text', autoComplete: 'family-name' },
  { key: 'email', label: 'Email', type: 'email', autoComplete: 'email' },
  { key: 'phone', label: 'Phone', type: 'tel', autoComplete: 'tel' },
];

// The steps on the path a loan type takes.
export const stepsFor = (loanType) => STEPS.filter((s) => !(s.buyOnly && OWNER_PATHS.includes(loanType)));

// The goal the lead endpoint files the lead under (its five goals), from the loan type.
export const goalFor = (loanType) => ({ purchase: 'Buy a home', new_build: 'Buy a home', va: 'Buy a home', conv_hybrid: 'Buy a home', refinance: 'Refinance my home', heloc: 'Access my equity' }[loanType] || 'Not sure yet');

// Every answer key and the option ids it may take (for the endpoint's checks).
export const ANSWER_OPTIONS = Object.fromEntries(STEPS.filter((s) => s.options).map((s) => [s.key, s.options.map(([id]) => id)]));
export const labelOf = (key, id) => {
  const s = STEPS.find((x) => x.key === key);
  const o = s && s.options && s.options.find(([v]) => v === id);
  return o ? o[1] : '';
};

// Zip code to state, by the first three digits (USPS prefix ranges). Only the states Nick can help in are listed; everything else is outside.
const RANGES = [
  ['AZ', 850, 865], ['CA', 900, 961], ['FL', 320, 339], ['FL', 341, 349], ['NV', 889, 898], ['OR', 970, 979], ['TN', 370, 385],
  ['TX', 733, 733], ['TX', 750, 799], ['TX', 885, 885], ['UT', 840, 847], ['VA', 201, 201], ['VA', 220, 246], ['WA', 980, 994],
];
export const validZip = (z) => /^\d{5}$/.test(String(z || '').trim());
export function stateOfZip(zip) {
  if (!validZip(zip)) return null;
  const p = Number(String(zip).trim().slice(0, 3));
  const hit = RANGES.find(([, lo, hi]) => p >= lo && p <= hi);
  return hit ? hit[0] : 'OTHER';
}
