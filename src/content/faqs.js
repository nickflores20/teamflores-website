// Short, sourced answers for the loan, state and city pages. Each one is shown on the page (under "Common questions") and the same text goes
// into the FAQPage schema, so nothing is in the schema that a visitor cannot read.
// Rules: every answer links its source. No [[VERIFY]] tags here: an answer that needs one does not belong in this list. No rates, APRs, payments,
// loan limits, fee percentages, credit cutoffs or DTI numbers, and nothing that says a visitor qualifies or is approved.
import { STATE_INFO } from './state-info';
import { stateName } from './states';

const COUNSELOR = { q: 'Who can look at my numbers for free?', a: 'A housing counselor. HUD keeps a list of approved counseling agencies, and many offer free or low-cost help. [Find a HUD-approved counselor](hudCounselors).' };
const ESTIMATE = { q: 'How do I compare offers from different lenders?', a: 'Ask each lender for a Loan Estimate and compare them line by line: the interest rate, the monthly payment, the cash needed at closing and the costs. [The CFPB explains each part of the form](cfpbEstimate).' };
const RESCIND = { q: 'Can I cancel a refinance after I sign?', a: 'For many refinances on the home you live in, federal law gives you a short time after closing to cancel, called the right of rescission. [The CFPB explains when it applies](cfpbRescind).' };

// Nevada answers shared by the Nevada pages.
const NV_MLD = { q: 'Who licenses mortgage loan officers in Nevada?', a: 'The Nevada Division of Mortgage Lending. You can check a loan officer there, and on NMLS Consumer Access, before you share any documents. [Visit the Division of Mortgage Lending](mldNv).' };
const NV_NMLS = { q: "How can I check Nick Flores's license?", a: 'Search NMLS Consumer Access for his NMLS ID, 422150. It lists the states where he holds a license and the company he works for. [Open NMLS Consumer Access](nmlsCa).' };
const NV_HIP = { q: 'Is there down payment help in Nevada?', a: 'The Nevada Housing Division runs Home Is Possible. Its site lists programs for first-time buyers, for buyers who are not first-time, for teachers and for veterans. You apply through a participating lender. [Read about Home Is Possible](nhd).' };
const NV_LIMITS = { q: 'Where can I look up the FHA limit for a Nevada county?', a: "HUD sets an FHA limit for each county, and it changes. Henderson and Las Vegas are in Clark County. Look up the current limit on [HUD's lookup tool](hudLimits)." };
const NV_VETS = { q: 'Where can Nevada veterans get help with their benefits?', a: 'The Nevada Department of Veterans Services helps veterans with VA claims and lists housing resources. [Visit Nevada Veterans Services](ndvs).' };

export const FAQS = {
  'fha-loans': [
    { q: 'Who insures an FHA loan?', a: 'The Federal Housing Administration, part of HUD. A bank or mortgage company makes the loan, and FHA insurance protects that lender. [Read HUD\'s overview](hudFha).' },
    { q: 'Are FHA loans only for first-time buyers?', a: 'No. HUD describes FHA loans as a way for first-time buyers and people who have owned before to buy a home. [Read HUD\'s overview](hudFha).' },
    { q: 'Can I use an FHA loan for a rental property?', a: 'FHA loans are for a home you will live in, not an investment property. [See how HUD defines an owner occupant](hudOwnerOcc).' },
    { q: 'Does an FHA loan have mortgage insurance?', a: 'Yes. There is an upfront premium and an annual premium paid with each monthly payment. [HUD explains how the premiums are calculated](hudMip).' },
    { q: 'Where can I look up the FHA limit for my county?', a: "HUD sets a limit for each county and updates it. Look it up on [HUD's lookup tool](hudLimits)." },
    COUNSELOR,
  ],
  'va-loans': [
    { q: 'Who backs a VA home loan?', a: 'The U.S. Department of Veterans Affairs. A bank or mortgage company makes the loan, and VA guarantees part of it. [Read VA\'s home loan page](vaLoans).' },
    { q: 'Who is eligible for a VA home loan?', a: 'Eligible veterans, service members and certain surviving spouses. VA decides eligibility from your service history. [See who is eligible](vaEligibility).' },
    { q: 'What is a Certificate of Eligibility?', a: 'It is the document that shows a lender you are eligible for the VA home loan benefit. You can request it from VA, and a lender can often request it for you. [See how to request a COE](vaCoe).' },
    { q: 'Is there a VA funding fee?', a: 'There can be a one-time funding fee, and some borrowers do not pay it. VA explains who pays and who is exempt. [Read about the funding fee](vaFee).' },
    { q: 'What is VA entitlement?', a: 'Entitlement is the amount VA will guarantee if you do not repay the loan. Your COE shows it. [VA explains entitlement and limits](vaLimits).' },
  ],
  'conventional-loans': [
    { q: 'What is the difference between a fixed and an adjustable rate?', a: 'With a fixed-rate mortgage, the interest rate is set when you take out the loan and does not change. With an adjustable-rate mortgage, the rate can go up or down. [Read the CFPB explanation](cfpbArm).' },
    { q: 'How does an adjustable rate change?', a: 'After an introductory period, the rate changes at set intervals. It follows an index, plus an amount called the margin, within any caps in the contract. [Read the CFPB explanation](cfpbArm).' },
    { q: 'Can I plan to refinance before an adjustable rate changes?', a: 'The CFPB warns not to count on being able to sell or refinance before the rate changes. [Read the CFPB explanation](cfpbArm).' },
    { q: 'Is there a limit on conventional loans?', a: 'Fannie Mae and Freddie Mac can only buy loans below a set amount, called the conforming loan limit. It is set each year and varies by county. [See the FHFA conforming loan limits](fhfaLimits).' },
    ESTIMATE,
  ],
  'jumbo-loans': [
    { q: 'What makes a loan a jumbo loan?', a: 'Fannie Mae and Freddie Mac can only buy loans below the conforming loan limit. A loan above that limit is often called a jumbo loan. [See the FHFA conforming loan limits](fhfaLimits).' },
    { q: 'Where do I find the limit for my county?', a: 'The Federal Housing Finance Agency publishes the conforming loan limits each year, county by county. [See the FHFA conforming loan limits](fhfaLimits).' },
    ESTIMATE,
    COUNSELOR,
  ],
  refinance: [
    { q: 'What is a refinance?', a: 'A new loan that pays off your current mortgage. You get new terms and new closing costs. [The CFPB home loan guide explains the costs](cfpbBuying).' },
    { q: 'Can I refinance an FHA loan?', a: 'Yes. HUD lists several kinds of FHA refinance, with and without cash out. [Read HUD\'s overview](hudFha).' },
    { q: 'Can I refinance with a VA loan?', a: 'VA lists two refinance loans for eligible borrowers: an interest rate reduction refinance loan and a cash-out refinance loan. [See VA\'s home loan page](vaLoans).' },
    RESCIND,
    ESTIMATE,
  ],
  'rate-and-term-refinance': [
    { q: 'What is a rate-and-term refinance?', a: 'A refinance that changes the interest rate, the term or the loan type without taking cash out. HUD calls this a no cash-out refinance. [Read HUD\'s overview](hudFha).' },
    RESCIND,
    ESTIMATE,
    COUNSELOR,
  ],
  'va-refinance': [
    { q: 'What VA refinance loans are there?', a: 'VA lists an interest rate reduction refinance loan and a cash-out refinance loan. [See VA\'s home loan page](vaLoans).' },
    { q: 'Who is eligible for a VA refinance?', a: 'Eligible veterans, service members and certain surviving spouses. VA decides eligibility. [See who is eligible](vaEligibility).' },
    { q: 'Is there a funding fee on a VA refinance?', a: 'There can be. Some borrowers are exempt. [VA explains the funding fee](vaFee).' },
    RESCIND,
  ],
  'cash-out-refinance': [
    { q: 'What is a cash-out refinance?', a: 'A new, larger loan that pays off your mortgage and gives you the difference in cash. Your home secures the larger balance. [The CFPB home loan guide explains the costs](cfpbBuying).' },
    { q: 'Do FHA and VA have cash-out refinances?', a: 'Both list a cash-out option for eligible borrowers. [Read HUD\'s overview](hudFha), or [see VA\'s home loan page](vaLoans).' },
    RESCIND,
    ESTIMATE,
  ],
  'first-time-buyer': [
    { q: 'Where can I learn the steps to buying a home?', a: 'The CFPB has a free guide that walks through each step, from your budget to closing. [Read the CFPB guide](cfpbBuying).' },
    { q: 'Do I have to use an FHA loan for my first home?', a: 'No. FHA loans are one choice, used by first-time buyers and repeat buyers alike. [Read HUD\'s overview](hudFha).' },
    { q: 'What is a Loan Estimate?', a: 'A three-page form a lender gives you after you apply. It shows the loan terms, the projected payments and the closing costs. [The CFPB explains each part](cfpbEstimate).' },
    COUNSELOR,
  ],
  'down-payment-help': [
    { q: 'Who runs down payment programs?', a: 'Many are run by state housing finance agencies. Nevada\'s is the Nevada Housing Division, which runs Home Is Possible. [Read about Home Is Possible](nhd).' },
    { q: 'Where can I get free help with a budget?', a: 'A HUD-approved housing counselor can go over your budget and the programs near you. [Find a HUD-approved counselor](hudCounselors).' },
    { q: 'What should I watch out for?', a: 'The CFPB warns about closing scams, such as emails asking you to wire money. Call your lender or agent at a number you know before you send money. [Read the CFPB guide](cfpbBuying).' },
    ESTIMATE,
  ],
  'buy-a-home': [
    { q: 'Where can I learn the steps to buying a home?', a: 'The CFPB has a free guide that walks through each step, from your budget to closing. [Read the CFPB guide](cfpbBuying).' },
    { q: 'What is a Loan Estimate?', a: 'A three-page form a lender gives you after you apply. It shows the loan terms, the projected payments and the closing costs. [The CFPB explains each part](cfpbEstimate).' },
    { q: 'Which government-backed loans are there?', a: 'FHA loans are insured by HUD\'s Federal Housing Administration, and VA loans are backed by the Department of Veterans Affairs. [Read HUD\'s overview](hudFha), or [see VA\'s home loan page](vaLoans).' },
    COUNSELOR,
  ],
  'henderson-mortgage-loan-officer': [NV_MLD, NV_NMLS, NV_HIP, NV_LIMITS, NV_VETS, COUNSELOR],
  'las-vegas-mortgage-loan-officer': [NV_MLD, NV_NMLS, NV_HIP, NV_LIMITS, NV_VETS, COUNSELOR],
  'nevada-fha-loans': [
    { q: 'Do FHA loans work differently in Nevada?', a: 'The program is federal, so the rules come from HUD in every state. What differs is the loan limit, which HUD sets county by county. [Read HUD\'s overview](hudFha).' },
    NV_LIMITS,
    { q: 'Does an FHA loan have mortgage insurance?', a: 'Yes. There is an upfront premium and an annual premium paid with each monthly payment. [HUD explains how the premiums are calculated](hudMip).' },
    { q: 'Can I use an FHA loan for a Nevada rental?', a: 'FHA loans are for a home you will live in, not an investment property. [See how HUD defines an owner occupant](hudOwnerOcc).' },
    NV_MLD,
    COUNSELOR,
  ],
  'nevada-va-loans': [
    { q: 'Do VA loans work differently in Nevada?', a: 'No. VA sets the rules for the benefit in every state, and a private lender makes the loan. [Read VA\'s home loan page](vaLoans).' },
    { q: 'Who is eligible for a VA home loan?', a: 'Eligible veterans, service members and certain surviving spouses. VA decides eligibility from your service history. [See who is eligible](vaEligibility).' },
    { q: 'Is there Nevada down payment help for veterans?', a: 'Home Is Possible has a page for veterans. It says that if you are a veteran or eligible for a VA loan, you may also qualify for its down payment help, through a participating lender. [Read the veterans page](nhdVets).' },
    NV_VETS,
    { q: 'Is there a VA funding fee?', a: 'There can be a one-time funding fee, and some borrowers do not pay it. [VA explains who pays and who is exempt](vaFee).' },
    NV_MLD,
  ],
  'nevada-down-payment-help': [
    { q: 'Who runs Home Is Possible?', a: 'The Nevada Housing Division, a state agency. [Visit the Nevada Housing Division](nhdAgency).' },
    { q: 'Do I have to be a first-time buyer?', a: 'Not for every program. The Home Is Possible page for repeat buyers says there is no first-time homebuyer requirement. [Read that program page](nhdRepeat).' },
    { q: 'Is there a homebuyer class?', a: 'Yes. The program pages say a homebuyer education course is required. [See the education page](nhdEducation).' },
    { q: 'How do I apply?', a: 'Through a participating lender. The program keeps its own list. [See the list of lenders](nhdLenders).' },
    { q: 'Is there a program for veterans or teachers?', a: 'Home Is Possible lists a page for teachers and a page for veterans. [Read the teachers page](nhdTeachers), or [the veterans page](nhdVets).' },
    COUNSELOR,
  ],
};

// LeyLine Lending, the commercial page. Internal links only: there is no official source for a lender's own process.
FAQS['commercial-financing'] = [
  { q: 'What is LeyLine Lending?', a: 'LeyLine Lending is the commercial finance division of SunnyHill Financial. It handles financing for business and investment properties and projects, not loans on the home you live in. For a home loan, see [home loan options](/loans).' },
  { q: 'Is there a minimum deal size?', a: 'Each program sets its own minimum and maximum, and they change. Send a short summary with the [commercial inquiry form](#commercial-form) and the team will say whether the project fits.' },
  { q: 'Is sending an inquiry the same as applying?', a: 'No. An inquiry is a short summary so the team can see whether the project fits. It is not an application, an offer or a commitment to lend. Any terms come in writing after a full review.' },
  { q: 'What should I include in my inquiry?', a: 'The project type, the location, an estimated deal size, your timeline and a few sentences about the property or project. Do not send financial statements, account numbers or Social Security numbers through the form. [Contact the team](/contact) if you have questions first.' },
  { q: 'Can LeyLine Lending help with a home loan?', a: 'No. Home loans for the place you live, a second home or a refinance go through Nick Flores at SunnyHill Financial. Start with [FHA loans](/fha-loans), [VA loans](/va-loans) or [conventional loans](/conventional-loans).' },
];

// Every state page gets the same five sourced answers, filled in from state-info.js. Links are the state's own offices.
export function stateFaqs(code) {
  const info = STATE_INFO[code];
  if (!info) return [];
  const name = stateName(code);
  return [
    { q: `Who licenses mortgage loan officers in ${name}?`, a: `The ${info.regulator.name}. You can check a loan officer's license there before you share any documents. [Visit the ${info.regulator.name}](${info.regulator.url}).` },
    { q: "How can I check Nick Flores's license?", a: 'Search NMLS Consumer Access for his NMLS ID, 422150. It lists the states where he holds a license and the company he works for. [Open NMLS Consumer Access](nmlsCa).' },
    { q: `Does ${name} have a state housing agency?`, a: `Yes. ${name}'s housing finance agency is the ${info.agency.name}. It lists the homebuyer programs it runs. [Visit the ${info.agency.name}](${info.agency.url}).` },
    { q: `Where can I look up the FHA limit for a ${name} county?`, a: "HUD sets an FHA limit for each county, and it changes. Look up the current limit on [HUD's lookup tool](hudLimits)." },
    COUNSELOR,
  ];
}

export const faqsFor = (route) => (route.kind === 'state' ? stateFaqs(route.code) : (['article', 'commercial'].includes(route.kind) && FAQS[route.slug]) || []);

// The schema gets plain text: link markup becomes its words.
export const faqPlain = (s) => String(s).replace(/\[\[[^\]]*\]\]/g, '').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\s+/g, ' ').trim();
