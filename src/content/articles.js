// Page copy for the loan pages and local pages. Plain words, short sentences.
// Markup: [text](/path) inside link, [text](sourceKey or https://...) outside link, [[VERIFY: WHO: what]] pending note.
// WHO is one of NICK, SUNNYHILL, COMPLIANCE, HUD, VA, NHD, CFPB so the review list can group them.
// Rules: no rates, APRs, payments, loan limits, fee percentages, credit cutoffs or DTI numbers. No rankings or
// superlatives. No years of experience. No local facts that are not in FACTS.md: use a [[VERIFY]] tag.

import { CITY_ARTICLES } from './cities';
import { nickStateCodes, stateName } from './states';
import { STATE_INFO } from './state-info';

const DOCS = [
  'A photo ID.',
  'Proof of income, such as pay stubs, W-2s, or tax returns.',
  'Bank and other account statements.',
  'Information about your debts.',
  'Business records, if you are self-employed.',
];
const NO_SENSITIVE = 'Please do not send documents or sensitive numbers through this website\'s form. Nick will tell you how to share them safely.';

export const ARTICLES = {
  // ───────────────────────────── LOAN PAGES ─────────────────────────────
  'fha-loans': {
    h1: 'FHA home loans',
    disclaimer: 'Not affiliated with HUD or the Federal Housing Administration.',
    lead: 'An FHA loan is a mortgage insured by the Federal Housing Administration. Here is how it works, what to ask, and what to gather before you apply.',
    crumbs: [{ label: 'Home', to: '/' }, { label: 'Loans', to: '/loans' }, { label: 'FHA loans' }],
    reviews: { chip: 'FHA LOAN', name: 'FHA loans' },
    related: [
      { to: '/va-loans', title: 'VA loans', text: 'For eligible veterans, service members, and certain surviving spouses.' },
      { to: '/down-payment-help', title: 'Down payment help', text: 'What state housing agencies offer, and where to read the rules.' },
      { to: '/first-time-buyer', title: 'First-time buyers', text: 'The steps, the paperwork, and the questions worth asking early.' },
      { to: '/states/nevada/fha-loans', title: 'FHA loans in Nevada', text: 'County limits, the state program and who licenses loan officers.' },
    ],
    sections: [
      { h: 'What is an FHA loan?', blocks: [
        'An FHA loan is a mortgage that is insured by the Federal Housing Administration, which is part of the U.S. Department of Housing and Urban Development (HUD). The government does not lend you the money. A bank or mortgage company does. The insurance protects that lender if a loan goes bad.',
        'HUD says FHA loans have been helping people become homeowners since 1934. First-time buyers use FHA loans. So do people who have owned before. You can read HUD\'s own overview on [hud.gov](hudFha).',
        'SunnyHill Financial offers FHA loans. FHA and VA loans are the two programs Nick helps with most.',
      ] },
      { h: 'Who is an FHA loan a good fit for?', blocks: [
        'An FHA loan can fit a buyer who wants to compare a smaller down payment, or who is still building a credit history. It is not the right fit for everyone.',
        'The honest answer depends on your numbers. A conventional loan costs less over time for some buyers. An FHA loan costs less for others. Nick will show you both side by side if you want to see them.',
        'An FHA loan is for a home you will live in. It is not meant for investment properties. [HUD defines an owner occupant](hudOwnerOcc).',
      ] },
      { h: 'How much do I need for a down payment?', blocks: [
        'HUD sets the minimum down payment for an FHA loan, and it can be lower than many buyers expect. This site does not quote the figure; read the current rule on [HUD\'s site](hudFha) before you plan around it.',
        'Most buyers need cash for more than the down payment. Closing costs, prepaid items, and moving costs add up. Ask Nick for an estimate early, so the total does not surprise you.',
      ] },
      { h: 'Do FHA loans require mortgage insurance?', blocks: [
        'Yes. Every FHA loan has mortgage insurance. You pay part of it up front, and you pay part of it each month as part of your payment. [HUD explains how the premiums are calculated](hudMip).',
        'This page does not quote amounts. They change, and they depend on your loan. You will see the exact figures on your Loan Estimate. The [CFPB explains each line of that form](cfpbEstimate).',
        'One question matters a lot: how long does the monthly insurance last, and can you ever remove it? Ask Nick. [[VERIFY: HUD: current rules for how long it lasts and when it can end]]',
      ] },
      { h: 'What are the FHA loan limits?', blocks: [
        'HUD sets a maximum FHA loan amount for each county, and the limits change. This page does not list a number here. Look up your county on [HUD\'s limit lookup](hudLimits).',
        'If the loan you need is above the limit, a different loan type may fit better. A [jumbo loan](/jumbo-loans) is one example.',
      ] },
      { h: 'Does the home have to meet FHA standards?', blocks: [
        'Yes. An FHA appraisal checks the value of the home, and it also checks that the home meets HUD\'s minimum property standards.',
        'If the appraiser finds a problem, such as a safety issue, the lender may ask for repairs before closing. This matters most on older homes and homes that need work. Tell your agent early that you plan to use an FHA loan. They can help you choose homes that are more likely to pass.',
      ] },
      { h: 'Can I get help with the down payment?', blocks: [
        'Maybe. Many states have a housing finance agency that runs homebuyer programs, and some include down payment help. The [down payment help page](/down-payment-help) explains what is known, and what is not. This page does not state amounts or terms, because they change.',
        'Start with your state\'s agency, linked on its page under [where we lend](/where-we-lend). Then ask Nick how a program fits with the loan you are considering.',
      ] },
      { h: 'What documents should I gather?', blocks: [
        'Nick will give you the exact list for your situation. Most lenders ask for the same kinds of things:',
        { list: DOCS },
        '[[VERIFY: SUNNYHILL: standard document checklist]]',
        NO_SENSITIVE,
      ] },
      { h: 'What happens between pre-approval and closing?', blocks: [
        'A pre-approval is a lender\'s review of your information. It is not a commitment to lend, and it can change. Final approval comes from underwriting.',
        'After pre-approval you shop with your agent and make an offer. When an offer is accepted, the lender orders an appraisal and underwriting reviews your file. Then you close. Nick keeps you updated at each step, and he tells you what he needs from you before he needs it. [[VERIFY: NICK: confirm this describes how you work]]',
      ] },
      { h: 'How do I compare an FHA loan with another loan?', blocks: [
        'Ask for the same numbers on each loan: the Loan Estimate, the monthly payment, the cash you need at closing, and the total cost over the time you expect to keep the loan.',
        'The [CFPB\'s home buying guide](cfpbBuying) is a good place to learn what to look for. This site does not post rates. A housing counselor from [HUD\'s network](hudCounselors) can look at your numbers too.',
      ] },
      { h: 'What are the current FHA numbers and rules?', blocks: [
        'These change, so they are not stated here until they are confirmed against the official source.',
        { list: ['[[VERIFY: HUD: FHA loan limits for each county in the states Nick serves]]', '[[VERIFY: HUD: minimum down payment and credit score guidelines]]', '[[VERIFY: HUD: mortgage insurance amounts and how long they last]]', '[[VERIFY: SUNNYHILL: any lender rules on top of HUD\'s]]'] },
      ] },
    ],
  },

  'va-loans': {
    h1: 'VA home loans',
    disclaimer: 'Sunnyhill Financial is not endorsed or sponsored by the Department of Veterans Affairs or any government agency.',
    lead: 'A VA loan is a home loan backed by the U.S. Department of Veterans Affairs. Here is who it is for, what to ask, and how to get ready.',
    crumbs: [{ label: 'Home', to: '/' }, { label: 'Loans', to: '/loans' }, { label: 'VA loans' }],
    reviews: { chip: 'VA LOAN', name: 'VA loans' },
    related: [
      { to: '/fha-loans', title: 'FHA loans', text: 'Another program to compare.' },
      { to: '/first-time-buyer', title: 'First-time buyers', text: 'The steps, the paperwork, and the questions worth asking early.' },
      { to: '/cash-out-refinance', title: 'Cash-out refinance', text: 'What it is and what to weigh before you borrow against your home.' },
      { to: '/states/nevada/va-loans', title: 'VA loans in Nevada', text: 'Nevada help for veterans and where to check a license.' },
    ],
    sections: [
      { h: 'What is a VA loan?', blocks: [
        'A VA loan is a home loan backed by the U.S. Department of Veterans Affairs. With the VA-backed kind, a bank or mortgage company makes the loan, and VA backs it. It is a benefit you earned through your service.',
        'You can read VA\'s own explanation on [va.gov](vaLoans). SunnyHill Financial offers VA loans, and VA loans are one of Nick\'s specialties. Thank you for your service.',
      ] },
      { h: 'Who is eligible for a VA loan?', blocks: [
        'VA loans are for eligible veterans, active-duty service members, and certain surviving spouses. VA decides who qualifies, based on your service history.',
        'Service history alone does not mean a loan is approved. You still need to meet the lender\'s rules on income, credit, and the property. [VA lists who is eligible](vaEligibility).',
      ] },
      { h: 'What is a Certificate of Eligibility?', blocks: [
        'A Certificate of Eligibility, or COE, is the document that shows a lender you are eligible for the VA home loan benefit. You can request one from VA, and a lender can often help you get it.',
        'You do not need a COE to start a conversation with Nick. Nick can walk you through how to request it. VA explains the steps on [its COE page](vaCoe). [[VERIFY: VA: which documents VA asks for]]',
      ] },
      { h: 'What is entitlement?', blocks: [
        'Entitlement is the part of a loan that VA backs. Your COE shows what you have. It affects how much a lender can lend you under the program. [VA explains entitlement](vaLimits).',
        'If you have used your benefit before, tell Nick. Some people can use it more than once. How that works depends on your history, and VA has the final word. [[VERIFY: VA: current entitlement rules]]',
      ] },
      { h: 'What does a VA loan cost?', blocks: [
        'VA loans have their own cost rules. There can be a one-time VA funding fee. Some borrowers do not pay it, and VA explains who. There are also closing costs, like with any home loan.',
        'This page does not list percentages. VA sets them, and they depend on things like the type of service, the size of your down payment, and whether you have used the benefit before. VA lays it out on its [funding fee page](vaFee). [[VERIFY: VA: current funding fee rules and exemptions]]',
        'On your Loan Estimate, you will see the exact numbers for your loan. The [CFPB explains how to read it](cfpbEstimate).',
      ] },
      { h: 'Does the home have to meet VA standards?', blocks: [
        'Yes. VA has its own property requirements and its own appraisal process. The home also has to be a place you plan to live in. [VA explains the eligibility and property rules](vaEligibility).',
        'If the appraisal finds a problem, repairs may be needed before closing. Tell your agent early that you plan to use a VA loan. They can help you choose homes that are more likely to pass.',
      ] },
      { h: 'Can I use a VA loan to refinance?', blocks: [
        'Yes, VA has refinance options for eligible borrowers. Which one fits depends on your current loan and your goals. [VA lists its refinance options](vaLoans).',
        'A refinance has costs, and a lower payment is not guaranteed. See the [refinance page](/refinance) and the [cash-out refinance page](/cash-out-refinance) for the questions to ask first.',
      ] },
      { h: 'What documents should I gather?', blocks: [
        'Nick will give you the exact list. For a VA loan, expect the usual items, plus proof of your service:',
        { list: ['Your Certificate of Eligibility, or the service records VA asks for to get one.', 'A photo ID.', 'Proof of income, such as pay stubs, a leave and earnings statement, W-2s, or tax returns.', 'Bank and other account statements.', 'Information about your debts.'] },
        '[[VERIFY: SUNNYHILL: standard VA document checklist]]',
        NO_SENSITIVE,
      ] },
      { h: 'How do I compare a VA loan with an FHA loan?', blocks: [
        'If you qualify for both, compare them on the same numbers: the Loan Estimate, the monthly payment, the cash you need at closing, and the total cost over the time you expect to keep the loan.',
        'The [FHA page](/fha-loans) explains the other program. This site does not post rates.',
      ] },
      { h: 'What are the current VA numbers and rules?', blocks: [
        'These change, so they are not stated here until they are confirmed against the official source.',
        { list: ['[[VERIFY: VA: loan limits and entitlement rules by county]]', '[[VERIFY: VA: funding fee amounts and exemptions]]', '[[VERIFY: SUNNYHILL: credit and income rules used for VA loans]]'] },
      ] },
    ],
  },

  'first-time-buyer': {
    h1: 'Buying your first home',
    lead: 'Buying a first home has a lot of steps you have never done. Here they are in order, with the questions worth asking early.',
    crumbs: [{ label: 'Home', to: '/' }, { label: 'Loans', to: '/loans' }, { label: 'First-time buyers' }],
    reviews: { chip: 'FIRST-TIME HOME BUYER', name: 'first-time buyers' },
    related: [
      { to: '/fha-loans', title: 'FHA loans', text: 'A program many first-time buyers compare.' },
      { to: '/down-payment-help', title: 'Down payment help', text: 'What state housing agencies offer, and where to read the rules.' },
      { to: '/mortgage-calculator', title: 'Mortgage calculator', text: 'An educational estimate you run with your own numbers.' },
    ],
    sections: [
      { h: 'What are the steps to buying my first home?', blocks: [
        'Most first-time buyers go through the same six steps:',
        { list: ['Talk with a loan officer about your goals and your budget.', 'Get pre-approved.', 'Shop for a home with a real estate agent.', 'Make an offer.', 'Go through the appraisal and underwriting.', 'Close.'] },
        'Each step has its own paperwork. Nick walks you through them in order, so you only have to think about one at a time.',
      ] },
      { h: 'What is the difference between pre-qualified and pre-approved?', blocks: [
        'The words mean different things at different lenders, so ask what a lender means. In general, a pre-approval involves a closer look at your documents than a quick estimate does.',
        'Neither one is a commitment to lend. Final approval comes from underwriting, and it depends on the home too. A pre-approval helps you know your budget and shows sellers you are serious.',
      ] },
      { h: 'Which loans can a first-time buyer use?', blocks: [
        'First-time buyers use many kinds of loans. SunnyHill Financial offers FHA loans, VA loans, fixed-rate loans, adjustable-rate loans, and jumbo loans. [[VERIFY: SUNNYHILL: current list of loan products]]',
        'Many first-time buyers compare an [FHA loan](/fha-loans) with a [conventional loan](/conventional-loans). If you or your spouse served, look at a [VA loan](/va-loans) too. Nick will show them side by side with your numbers.',
      ] },
      { h: 'How much money do I need to buy a home?', blocks: [
        'You need more than the down payment. How much depends on the loan, the price of the home, and the closing costs. This page does not list numbers, because they are different for every buyer.',
        'Ask Nick for an estimate early. Your Loan Estimate will show the cash needed to close. The [CFPB explains how to read it](cfpbEstimate).',
      ] },
      { h: 'Is there help with the down payment?', blocks: [
        'Maybe. State housing agencies run programs for some buyers. Read the [down payment help page](/down-payment-help) first, then check your state\'s agency, linked on its page under [where we lend](/where-we-lend). This site does not state amounts or terms, because they change.',
      ] },
      { h: 'What documents should I gather?', blocks: [
        'Nick will give you the exact list. Most lenders ask for the same kinds of things:',
        { list: DOCS },
        '[[VERIFY: SUNNYHILL: standard document checklist]]',
        NO_SENSITIVE,
      ] },
      { h: 'What should I avoid before I close?', blocks: [
        'Do not make big changes to your money until after you close. New debt, a new job, or large deposits you cannot explain can change what a lender can approve. Tell Nick before you do any of them. [[VERIFY: SUNNYHILL: confirm this advice matches your guidelines]]',
        'If you are not sure, ask first. A short call can save a lot of trouble.',
      ] },
      { h: 'What other costs come with buying a home?', blocks: [
        'There are costs beyond the loan. Closing costs, prepaid taxes and insurance, an appraisal, and an inspection are common ones. If the home is in a homeowners association, there are dues too.',
        'Your Loan Estimate lists the lender\'s side. Your agent can explain the rest, including any homeowners association dues.',
      ] },
      { h: 'Where can I learn more?', blocks: [
        'The [CFPB home buying guide](cfpbBuying) has an explainer for the Loan Estimate, and it warns about mortgage closing scams. A housing counselor from [HUD\'s network](hudCounselors) can look at your budget with you.',
      ] },
    ],
  },

  'down-payment-help': {
    h1: 'Down payment help',
    lead: 'Some buyers can get help with the cash for a down payment or closing costs. Here is where it comes from, what Nick can tell you, and where to read the official rules.',
    crumbs: [{ label: 'Home', to: '/' }, { label: 'Buy' }, { label: 'Down payment help' }],
    reviews: null,
    thin: 'Thin on purpose. Program details are not in FACTS.md and sources disagree, so no amounts or terms are stated.',
    related: [
      { to: '/first-time-buyer', title: 'First-time buyers', text: 'The steps from first call to closing.' },
      { to: '/fha-loans', title: 'FHA loans', text: 'A program many buyers compare.' },
      { to: '/va-loans', title: 'VA loans', text: 'For eligible veterans, service members, and certain surviving spouses.' },
      { to: '/states/nevada/down-payment-help', title: 'Down payment help in Nevada', text: 'How Home Is Possible works and how to apply.' },
    ],
    sections: [
      { h: 'What is down payment help?', blocks: [
        'Down payment help is money or a program that covers part of the cash a buyer needs for a down payment or closing costs. It comes with its own rules.',
        'It can come from a state housing finance agency, a local government, an employer, or a nonprofit. Programs differ by state and they change. [[VERIFY: SUNNYHILL: confirm this description of where help can come from]]',
      ] },
      { h: 'Where do I start?', blocks: [
        'Start with your own state\'s housing finance agency. Each state page under [where we lend](/where-we-lend) links to that state\'s agency.',
        'A housing counselor from [HUD\'s network](hudCounselors) can go over your budget with you. The [CFPB home buying page](cfpbBuying) explains the steps and warns about mortgage closing scams.',
      ] },
      { h: 'Who are these programs for?', blocks: [
        'They are for eligible home buyers. Each program sets its own rules for who qualifies, what kind of home you can buy, and which lenders can take part. This page does not list those rules, because they change.',
      ] },
      { h: 'How does the help work?', blocks: [
        'It depends on the program. Whether the help must be repaid, and what happens if you sell or refinance, is set by each program. Do not assume. Read the rules for the program you are looking at.',
        'This page does not state any amounts or percentages. Sources do not always agree, and it is better to say so than to guess.',
      ] },
      { h: 'Can I use it with an FHA or VA loan?', blocks: [
        'That depends on the program and the lender. Ask Nick before you apply, so you do not pick a program that does not fit your loan. [[VERIFY: SUNNYHILL: which programs work with which loans, state by state]]',
      ] },
      { h: 'Does SunnyHill Financial take part in these programs?', blocks: [
        '[[VERIFY: SUNNYHILL: confirm in which states SunnyHill is an approved lender for state housing agency programs]] If Nick cannot help with a program, he will tell you.',
      ] },
      { h: 'What documents should I gather?', blocks: [
        { list: DOCS },
        NO_SENSITIVE,
      ] },
    ],
  },

  'buy-a-home': {
    h1: 'Buying a home',
    lead: 'The steps from the first call to closing, in plain words, and where to go for each one.',
    crumbs: [{ label: 'Home', to: '/' }, { label: 'Buy' }, { label: 'Buying a home' }],
    reviews: { loanType: 'Purchase', name: 'buying a home' },
    thin: 'Short on purpose. It points to the pages that hold the detail.',
    related: [
      { to: '/first-time-buyer', title: 'First-time buyers', text: 'The steps, the paperwork, and the questions worth asking early.' },
      { to: '/down-payment-help', title: 'Down payment help', text: 'Where help with the cash to buy may come from.' },
      { to: '/fha-loans', title: 'FHA loans', text: 'A program many buyers compare.' },
      { to: '/va-loans', title: 'VA loans', text: 'For eligible veterans, service members, and certain surviving spouses.' },
    ],
    sections: [
      { h: 'What are the steps to buying a home?', blocks: [
        'Most buyers go through the same steps: talk with a loan officer, get pre-approved, shop with a real estate agent, make an offer, and go through underwriting and closing. Nick tells you what he needs before he needs it.',
        { list: ['Talk with a loan officer about your goals and your budget.', 'Get pre-approved. A pre-approval is a lender\'s review of your information. It is not a commitment to lend.', 'Shop for a home with a real estate agent and make an offer.', 'Go through the appraisal and underwriting.', 'Close.'] },
      ] },
      { h: 'Which loan should I look at?', blocks: [
        'Compare an [FHA loan](/fha-loans) with a [conventional loan](/conventional-loans). If you or your spouse served, look at a [VA loan](/va-loans). If the loan is large, see [jumbo loans](/jumbo-loans). Nick will show them side by side.',
      ] },
      { h: 'Is this your first home?', blocks: [
        'Then start with the [first-time buyer page](/first-time-buyer). It covers the paperwork and the questions worth asking early.',
      ] },
      { h: 'Can I get help with the down payment?', blocks: [
        'Maybe. See [down payment help](/down-payment-help). Programs differ by state, and This site does not state amounts or terms because they change.',
      ] },
      { h: 'What documents should I gather?', blocks: [
        { list: DOCS },
        NO_SENSITIVE,
      ] },
    ],
  },

  refinance: {
    h1: 'Refinancing a home loan',
    lead: 'A refinance replaces your current mortgage with a new one. Whether it makes sense depends on your numbers and your plans.',
    crumbs: [{ label: 'Home', to: '/' }, { label: 'Loans', to: '/loans' }, { label: 'Refinance' }],
    reviews: { loanType: 'Refinance', name: 'refinancing' },
    related: [
      { to: '/cash-out-refinance', title: 'Cash-out refinance', text: 'Borrowing against your home\'s value, and the risks.' },
      { to: '/fha-loans', title: 'FHA loans', text: 'How the program works.' },
      { to: '/mortgage-calculator', title: 'Mortgage calculator', text: 'An educational estimate you run with your own numbers.' },
    ],
    sections: [
      { h: 'What is a refinance?', blocks: [
        'A refinance is a new loan that pays off your current mortgage. You end up with a new loan, new terms, and new closing costs.',
        'SunnyHill Financial offers refinance loans. [[VERIFY: SUNNYHILL: which refinance programs are offered today]]',
      ] },
      { h: 'Why do people refinance?', blocks: [
        'People refinance to change the interest rate, the term, or the type of loan. Some move from an adjustable loan to a fixed one. Some take cash out, covered on a [separate page](/cash-out-refinance). Some remove a person from the loan.',
        'A refinance does not always lower your payment. Nick will not promise that it will.',
      ] },
      { h: 'How do I know if a refinance makes sense?', blocks: [
        'Start with the break-even point. Add up the closing costs. Then work out how much you would save each month. Divide the costs by the monthly savings. That is how many months it takes to get your costs back.',
        'If you plan to sell or move before then, a refinance may not pay off. Also check the term. A new 30-year loan restarts the clock, and you can pay more interest over time even if the monthly payment drops. Nick will walk through it with your numbers. You can also try the [calculator](/mortgage-calculator), which is an educational estimate only.',
      ] },
      { h: 'What does a refinance cost?', blocks: [
        'A refinance has closing costs, like any mortgage. The amounts depend on the loan and the lender. This page does not list numbers.',
        'Your Loan Estimate shows them line by line. The [CFPB explains how to read it](cfpbEstimate). Ask what you would pay out of pocket, and what could be rolled into the loan, and what that does to your balance.',
      ] },
      { h: 'Can I refinance an FHA or VA loan?', blocks: [
        'Yes, FHA and VA each have refinance options for eligible borrowers. Start with the [HUD overview](hudFha) or the [VA home loan page](vaLoans).',
      ] },
      { h: 'What happens during a refinance?', blocks: [
        'You apply, the lender reviews your information, and an appraisal may be ordered. Underwriting reviews your file. Then you sign and close.',
        'For many refinances on the home you live in, the law gives you a short time after closing to cancel. The [CFPB explains the right to cancel](cfpbRescind).',
      ] },
      { h: 'What documents should I gather?', blocks: [
        'Nick will give you the exact list. Most lenders ask for the same kinds of things:',
        { list: ['A photo ID.', 'Proof of income, such as pay stubs, W-2s, or tax returns.', 'Bank and other account statements.', 'Your current mortgage statement.', 'Your homeowners insurance information.'] },
        '[[VERIFY: SUNNYHILL: standard refinance checklist]]',
        NO_SENSITIVE,
      ] },
      { h: 'How do I compare refinance offers?', blocks: [
        'Ask each lender for the same numbers: the Loan Estimate, the monthly payment, the cash needed at closing, and the total cost over the years you expect to keep the loan.',
        ' This site does not post rates.',
      ] },
    ],
  },

  'cash-out-refinance': {
    h1: 'Cash-out refinance',
    lead: 'A cash-out refinance replaces your mortgage with a bigger one and gives you the difference in cash. It is a big decision, so here are the questions to ask first.',
    crumbs: [{ label: 'Home', to: '/' }, { label: 'Loans', to: '/loans' }, { label: 'Cash-out refinance' }],
    reviews: null,
    thin: 'Thin on purpose. Nick has not given limits or product details, so none are stated.',
    related: [
      { to: '/refinance', title: 'Refinance', text: 'How a regular refinance works.' },
      { to: '/va-loans', title: 'VA loans', text: 'Including how VA refinance options work.' },
      { to: '/mortgage-calculator', title: 'Mortgage calculator', text: 'An educational estimate you run with your own numbers.' },
    ],
    sections: [
      { h: 'What is a cash-out refinance?', blocks: [
        'A cash-out refinance is a new, larger loan that pays off your current mortgage. You keep the difference in cash. Your balance goes up by that amount.',
        'Cash-out refinance is one of the loan types listed in Nick\'s bio. [[VERIFY: SUNNYHILL: which programs offer cash-out today]]',
      ] },
      { h: 'Why do people do it?', blocks: [
        'People use the cash for home repairs, to pay off other debt, or for another large cost. The reason matters, because your home secures the loan.',
      ] },
      { h: 'What are the risks?', blocks: [
        'Your balance grows, so you owe more. Your home is the collateral, so if you cannot pay, you could lose it. There are closing costs. A new term can restart the clock, so you may pay interest for longer.',
        'If you use the cash to pay off other debt, you turn debt that is not secured by your home into debt that is. Think hard about that before you do it.',
      ] },
      { h: 'How much can I borrow?', blocks: [
        'Lenders limit how much of your home\'s value you can borrow against. The limit depends on the loan type and the lender. This page does not list a number. [[VERIFY: SUNNYHILL: current limits for each program]]',
      ] },
      { h: 'Does VA or FHA have a cash-out refinance?', blocks: [
        'Yes, both programs have cash-out options for eligible borrowers. See the [VA home loan page](vaLoans) and the [HUD overview](hudFha).',
      ] },
      { h: 'What does it cost?', blocks: [
        'A cash-out refinance has closing costs, like any mortgage. Your Loan Estimate shows them. The [CFPB explains how to read it](cfpbEstimate). This page does not list amounts.',
      ] },
      { h: 'What are the other choices?', blocks: [
        'Other ways to borrow against a home exist, such as a home equity loan or a line of credit. Ask whether they fit your goal. [[VERIFY: SUNNYHILL: whether you offer these]]',
        'Compare the total cost of each choice, not only the monthly payment.',
      ] },
      { h: 'What documents should I gather?', blocks: [
        { list: ['A photo ID.', 'Proof of income, such as pay stubs, W-2s, or tax returns.', 'Bank and other account statements.', 'Your current mortgage statement.', 'Your homeowners insurance information.'] },
        NO_SENSITIVE,
      ] },
    ],
  },

  'conventional-loans': {
    h1: 'Conventional loans',
    lead: 'A conventional loan is a mortgage that is not insured or guaranteed by a government agency. Here is how the choices work.',
    crumbs: [{ label: 'Home', to: '/' }, { label: 'Loans', to: '/loans' }, { label: 'Conventional loans' }],
    reviews: { chip: 'CONVENTIONAL LOAN', name: 'conventional loans' },
    related: [
      { to: '/jumbo-loans', title: 'Jumbo loans', text: 'When the loan amount is above the usual limit.' },
      { to: '/fha-loans', title: 'FHA loans', text: 'A program to compare.' },
      { to: '/first-time-buyer', title: 'First-time buyers', text: 'The steps from first call to closing.' },
    ],
    sections: [
      { h: 'What is a conventional loan?', blocks: [
        'A conventional loan is a mortgage made by a private lender without a government guarantee or insurance. Many follow the rules set by Fannie Mae and Freddie Mac. [[VERIFY: SUNNYHILL: confirm Fannie Mae and Freddie Mac wording and add their official links]]',
      ] },
      { h: 'Should I choose a fixed or an adjustable rate?', id: 'fixed-or-adjustable', blocks: [
        'The CFPB puts it simply: with a fixed-rate mortgage, the interest rate is set when you take out the loan and does not change. With an adjustable-rate mortgage (ARM), the rate can go up or down. [Read the CFPB explanation](cfpbArm).',
        'An ARM usually starts with an introductory period, which can last months or years. After that, the rate changes at regular intervals. It is tied to an index, plus a set amount called the margin, within any caps written into the contract. The CFPB also warns not to assume you will be able to sell or refinance before the rate changes.',
        'A fixed-rate loan keeps the same interest rate for the whole loan. An adjustable-rate loan, or ARM, starts with a fixed period, and then it can change.',
        'SunnyHill Financial offers fixed-rate loans in several terms and adjustable-rate loans. An ARM named 7/6 means the rate is fixed for the first 7 years, then can adjust every 6 months. [[VERIFY: SUNNYHILL: current terms and ARM types offered]]',
        'An ARM can cost more or less over time. Ask Nick to explain how the adjustments work, and what limits apply, before you choose one.',
      ] },
      { h: 'Do conventional loans require mortgage insurance?', blocks: [
        'Often, if you put down a smaller amount. It is called private mortgage insurance, or PMI. With a larger down payment, it may not apply. [[VERIFY: SUNNYHILL: current PMI rules and when it can be removed]]',
        'This page does not list amounts. Your Loan Estimate shows them, and Nick can explain how different down payments change them.',
      ] },
      { h: 'Who is a conventional loan a good fit for?', blocks: [
        'It can fit a buyer with steady income and a credit history they are comfortable with, who can plan for the down payment and costs. It is not the right fit for everyone.',
        'Compare it with an [FHA loan](/fha-loans), and with a [VA loan](/va-loans) if you are eligible. Nick will show them side by side.',
      ] },
      { h: 'Can I use a conventional loan for a second home or an investment property?', blocks: [
        'The rules can differ for each kind of home. [[VERIFY: SUNNYHILL: which occupancy types you offer for conventional loans]]',
      ] },
      { h: 'What is the loan limit?', blocks: [
        'A federal agency sets a limit each year for the loans Fannie Mae and Freddie Mac can buy, and it varies by county. This page does not list a number. [[VERIFY: SUNNYHILL: current county limits and the official source]]',
        'If your loan is above the limit, see the [jumbo loan page](/jumbo-loans).',
      ] },
      { h: 'What documents should I gather?', blocks: [
        { list: DOCS },
        '[[VERIFY: SUNNYHILL: standard document checklist]]',
        NO_SENSITIVE,
      ] },
    ],
  },

  'jumbo-loans': {
    h1: 'Jumbo loans',
    lead: 'A jumbo loan is a mortgage for an amount above the usual loan limit. Here is how it differs and how to get ready.',
    crumbs: [{ label: 'Home', to: '/' }, { label: 'Loans', to: '/loans' }, { label: 'Jumbo loans' }],
    reviews: null,
    thin: 'Thin on purpose. Limits and product details are not stated until SunnyHill confirms them.',
    related: [
      { to: '/conventional-loans', title: 'Conventional loans', text: 'The loans that fit under the usual limit.' },
      { to: '/fha-loans', title: 'FHA loans', text: 'A program with its own limits.' },
      { to: '/down-payment-help', title: 'Down payment help', text: 'Where help with the cash to buy may come from.' },
    ],
    sections: [
      { h: 'What is a jumbo loan?', blocks: [
        'A jumbo loan is a mortgage that is larger than the limit Fannie Mae and Freddie Mac can buy. Because of that, each lender sets more of its own rules. [[VERIFY: SUNNYHILL: confirm this description]]',
        'SunnyHill Financial offers jumbo loans, fixed and adjustable. [[VERIFY: SUNNYHILL: current jumbo products]]',
      ] },
      { h: 'How do I know if I need a jumbo loan?', blocks: [
        'Compare your loan amount with the limit for the county where the home is. If your loan is above it, you may need a jumbo loan. This page does not list the limit. [[VERIFY: SUNNYHILL: current county limits and the official source]]',
        'FHA and VA have their own limits, which are separate. See the [FHA page](/fha-loans).',
      ] },
      { h: 'Are jumbo loans harder to get?', blocks: [
        'They can ask for more. Lenders often look more closely at income and savings. Each lender sets its own rules. Ask Nick early what SunnyHill needs. [[VERIFY: SUNNYHILL: what documents and reserves are required]]',
      ] },
      { h: 'How should I prepare for a jumbo loan?', blocks: [
        { list: ['Gather your income documents and account statements early.', 'Tell Nick about any other properties you own.', 'Ask for a Loan Estimate and read it line by line. The [CFPB explains how](cfpbEstimate).'] },
        NO_SENSITIVE,
      ] },
      { h: 'Can I use a jumbo loan for a second home?', blocks: [
        'It depends on the lender and the property. [[VERIFY: SUNNYHILL: which occupancy types you offer for jumbo loans]]',
      ] },
    ],
  },

  // ───────────────────────────── LOCAL PAGES ─────────────────────────────
  // Henderson, Las Vegas, Summerlin and the other Nevada city pages live in src/content/cities.js (added below).
  'southern-highlands-mortgage-loan-officer': {
    h1: 'Southern Highlands mortgage loan officer',
    lead: 'Nick Flores helps buyers and homeowners in and near Southern Highlands understand their loan options in plain words.',
    crumbs: [{ label: 'Home', to: '/' }, { label: 'Where we lend', to: '/where-we-lend' }, { label: 'Nevada', to: '/states/nevada' }, { label: 'Southern Highlands' }],
    reviews: null,
    thin: 'Draft. FACTS.md has nothing about Southern Highlands, so this page is noindex, unlinked and out of the sitemap until Nick writes local notes.',
    noindex: true,
    related: [
      { to: '/states/nevada/las-vegas', title: 'Las Vegas home loans', text: 'How Nick works with buyers across the valley.' },
      { to: '/jumbo-loans', title: 'Jumbo loans', text: 'When the loan amount is above the usual limit.' },
      { to: '/fha-loans', title: 'FHA loans', text: 'A program many buyers compare.' },
    ],
    sections: [
      { h: 'Who is Nick Flores?', blocks: [
        'Nick Flores is a Division Director at SunnyHill Financial, NMLS #422150. His office is in Henderson. [[VERIFY: NICK: confirm the office]]',
      ] },
      { h: 'What home loans can I ask about?', blocks: [
        'You can ask about FHA loans, VA loans, fixed-rate loans, adjustable-rate loans, and jumbo loans. [[VERIFY: SUNNYHILL: current loan products]] See the [FHA page](/fha-loans), the [jumbo page](/jumbo-loans), and the [first-time buyer page](/first-time-buyer).',
      ] },
      { h: 'What should I know about buying in Southern Highlands?', blocks: [
        'There are no confirmed local details for Southern Highlands yet, and this page will not make them up. [[VERIFY: NICK: what he knows about Southern Highlands, such as the kinds of homes, HOA habits, and how often he works there]]',
      ] },
      { h: 'How do I get started?', blocks: [
        'Call or send the form on this page. Tell Nick what you want. Nick listens first, then you look at your numbers together.',
      ] },
    ],
  },
  // ───────────────────────────── NEVADA LOAN PAGES ─────────────────────────────
  // Built from HUD, VA and Nevada Housing Division pages only. Nothing here says Nick or SunnyHill takes part in a state program.
  'nevada-fha-loans': {
    h1: 'FHA loans in Nevada',
    disclaimer: 'Not affiliated with HUD or the Federal Housing Administration.',
    lead: 'An FHA loan works the same way in Nevada as in every state: HUD insures it and a lender makes it. What is local is the county loan limit, the state\'s down payment program, and the office that licenses your loan officer.',
    crumbs: [{ label: 'Home', to: '/' }, { label: 'Where we lend', to: '/where-we-lend' }, { label: 'Nevada', to: '/states/nevada' }, { label: 'FHA loans' }],
    start: '/get-started?state=NV&goal=buy',
    reviews: { chip: 'FHA LOAN', name: 'FHA loans' },
    related: [
      { to: '/fha-loans', title: 'FHA loans, the full guide', text: 'How the program works in every state, what to ask and what to gather.' },
      { to: '/states/nevada/down-payment-help', title: 'Nevada down payment help', text: 'How Home Is Possible works and where to read its rules.' },
      { to: '/states/nevada/va-loans', title: 'Nevada VA loans', text: 'For eligible veterans, service members and certain surviving spouses.' },
    ],
    sections: [
      { h: 'How does an FHA loan work in Nevada?', blocks: [
        'An FHA loan is a mortgage insured by the Federal Housing Administration, which is part of HUD. A bank or mortgage company makes the loan, and the insurance protects that lender. The program is federal, so the same HUD rules apply in Henderson, Las Vegas or anywhere else in the state. [Read HUD\'s overview](hudFha).',
        'An FHA loan is for a home you will live in. [HUD defines an owner occupant](hudOwnerOcc). Every FHA loan has mortgage insurance, paid partly up front and partly each month. [HUD explains how it is calculated](hudMip). The [full FHA guide](/fha-loans) covers the rest.',
      ] },
      { h: 'What is the FHA limit in my Nevada county?', blocks: [
        'HUD sets a maximum FHA loan amount for each county, and it changes. Henderson and Las Vegas are in Clark County, and other Nevada counties can have a different limit. This page does not list a number. Look up your county on [HUD\'s lookup tool](hudLimits).',
        'If the loan you need is above the limit, a [conventional](/conventional-loans) or [jumbo loan](/jumbo-loans) may be the one to compare.',
      ] },
      { h: 'Can I pair an FHA loan with Nevada down payment help?', blocks: [
        'The Nevada Housing Division runs Home Is Possible, which has programs for first-time buyers, repeat buyers, teachers and veterans. Each program sets which loans it works with and who qualifies, and you apply through one of its participating lenders. [[VERIFY: NHD: which loan types each Home Is Possible program works with]]',
        'Read the [Nevada down payment help page](/states/nevada/down-payment-help) for how the program works, then check the [program\'s own site](nhd).',
      ] },
      { h: 'What documents should I gather?', blocks: [
        'Nick will give you the exact list for your situation. Most lenders ask for the same kinds of things:',
        { list: DOCS },
        NO_SENSITIVE,
      ] },
    ],
  },

  'nevada-va-loans': {
    h1: 'VA loans in Nevada',
    disclaimer: 'Sunnyhill Financial is not endorsed or sponsored by the Department of Veterans Affairs or any government agency.',
    lead: 'A VA loan works the same way in Nevada as in every state: VA backs it and a private lender makes it. Nevada adds a state veterans office and a Home Is Possible page for veterans.',
    crumbs: [{ label: 'Home', to: '/' }, { label: 'Where we lend', to: '/where-we-lend' }, { label: 'Nevada', to: '/states/nevada' }, { label: 'VA loans' }],
    start: '/get-started?state=NV&goal=buy',
    reviews: { chip: 'VA LOAN', name: 'VA loans' },
    related: [
      { to: '/va-loans', title: 'VA loans, the full guide', text: 'Eligibility, the COE, entitlement and the funding fee.' },
      { to: '/va-refinance', title: 'VA refinance', text: 'The two refinance loans VA lists.' },
      { to: '/states/nevada/down-payment-help', title: 'Nevada down payment help', text: 'How Home Is Possible works and where to read its rules.' },
    ],
    sections: [
      { h: 'How does a VA loan work in Nevada?', blocks: [
        'A VA loan is a home loan backed by the U.S. Department of Veterans Affairs. A bank or mortgage company makes the loan, and VA guarantees part of it. VA sets the rules in every state, so a VA loan in Nevada works like one anywhere else. [Read VA\'s home loan page](vaLoans).',
        'It is a benefit for eligible veterans, service members and certain surviving spouses, and VA decides who is eligible. Eligibility does not mean a loan is approved: the lender still reviews income, credit and the home. [See who is eligible](vaEligibility). The [full VA guide](/va-loans) covers the details.',
      ] },
      { h: 'What do I need to get started?', blocks: [
        'A Certificate of Eligibility, or COE, shows a lender you are eligible for the benefit. You can request one from VA, and a lender can often request it for you. [See how to request a COE](vaCoe). You do not need it before your first call with Nick.',
        'There can be a one-time VA funding fee, and some borrowers do not pay it. This page does not list amounts. [VA explains the fee and the exemptions](vaFee).',
      ] },
      { h: 'Is there Nevada help for veterans who are buying?', blocks: [
        'Home Is Possible, the Nevada Housing Division\'s homebuyer program, has a page for veterans. It says that if you are a veteran or eligible for a VA loan, you may also qualify for its down payment help, and it asks you to talk to a participating lender. [Read the veterans page](nhdVets). The [Nevada down payment help page](/states/nevada/down-payment-help) explains how the program works.',
        'The [Nevada Department of Veterans Services](ndvs) helps veterans with VA claims and lists housing resources.',
      ] },
      { h: 'What documents should I gather?', blocks: [
        'Nick will give you the exact list. For a VA loan, expect the usual items, plus proof of your service:',
        { list: ['Your Certificate of Eligibility, or the service records VA asks for to get one.', 'A photo ID.', 'Proof of income, such as pay stubs, a leave and earnings statement, W-2s, or tax returns.', 'Bank and other account statements.', 'Information about your debts.'] },
        NO_SENSITIVE,
      ] },
    ],
  },

  'nevada-down-payment-help': {
    h1: 'Down payment help in Nevada',
    lead: 'Nevada\'s main down payment program is Home Is Possible, run by the Nevada Housing Division. You apply through one of its participating lenders and take a homebuyer education course. The program sets the amounts, the limits and who qualifies. This page does not say that Nick or SunnyHill Financial is a participating lender.',
    crumbs: [{ label: 'Home', to: '/' }, { label: 'Where we lend', to: '/where-we-lend' }, { label: 'Nevada', to: '/states/nevada' }, { label: 'Down payment help' }],
    start: '/get-started?state=NV&goal=buy',
    reviews: null,
    related: [
      { to: '/down-payment-help', title: 'Down payment help, the full guide', text: 'Where help can come from in any state.' },
      { to: '/states/nevada/fha-loans', title: 'Nevada FHA loans', text: 'County limits and how the program works in Nevada.' },
      { to: '/states/nevada/va-loans', title: 'Nevada VA loans', text: 'For eligible veterans, service members and certain surviving spouses.' },
    ],
    sections: [
      { h: 'What is Home Is Possible?', blocks: [
        'Home Is Possible is the homebuyer program of the [Nevada Housing Division](nhdAgency), a state agency. Its site lists four programs: one for first-time buyers, one for buyers who are not first-time, one for teachers and one for veterans. The help goes toward the down payment or closing costs. [Visit homeispossiblenv.org](nhd).',
      ] },
      { h: 'Who is it for?', blocks: [
        'Each program sets its own rules. The page for repeat buyers says there is [no first-time homebuyer requirement](nhdRepeat). The [first-time buyer page](nhdFirst) lists income and purchase price limits by county and a minimum credit score. This site does not repeat those numbers, because they change. Read them on the program\'s own pages.',
      ] },
      { h: 'How does it work?', blocks: [
        { list: ['Find a participating lender. The program keeps [its own list](nhdLenders).', 'Take the homebuyer education course the program requires. [See the education page](nhdEducation).', 'The lender checks the program\'s rules against your income, the home and the loan.', 'If the help is part of your loan, it shows on your Loan Estimate and your closing papers.'] },
        'Whether the help must be paid back, and what happens if you sell or refinance, is set by each program. Read the terms on the program page before you count on it. [[VERIFY: NHD: confirm repayment terms for each program before any of them is described here]]',
      ] },
      { h: 'Does Nick Flores or SunnyHill Financial take part?', blocks: [
        'This page does not say that Nick or SunnyHill Financial is a participating lender. Check the [program\'s list of lenders](nhdLenders). [[VERIFY: SUNNYHILL: is SunnyHill a participating Home Is Possible lender? Until confirmed, nothing on the site may imply it]]',
        'Nick can still talk through your budget and the loans you are comparing, and he will tell you plainly if he cannot help with a program.',
      ] },
      { h: 'Who else can help?', blocks: [
        'A HUD-approved [housing counselor](hudCounselors) can go over your budget and the programs near you. The [CFPB home buying guide](cfpbBuying) explains each step and warns about closing scams.',
      ] },
    ],
  },

  'rate-and-term-refinance': {
    h1: 'Rate-and-term refinance',
    lead: 'A rate-and-term refinance replaces your mortgage to change the interest rate, the length of the loan, or the type of loan, without taking cash out.',
    crumbs: [{ label: 'Home', to: '/' }, { label: 'Refinance', to: '/refinance' }, { label: 'Rate-and-term refinance' }],
    reviews: { loanType: 'Refinance', name: 'refinancing' },
    related: [
      { to: '/refinance', title: 'Refinance', text: 'How a refinance works in general.' },
      { to: '/va-refinance', title: 'VA refinance', text: 'For eligible veterans, service members, and certain surviving spouses.' },
      { to: '/cash-out-refinance', title: 'Cash-out refinance', text: 'Borrowing against your home, and the risks.' },
    ],
    sections: [
      { h: 'What is a rate-and-term refinance?', blocks: [
        'It is a new loan that pays off your current mortgage and nothing more. You change the interest rate, the term, or the loan type. You do not take cash out. HUD calls this a "no cash out" or "rate and term" refinance. [HUD describes the types of FHA refinance](hudFha).',
        'SunnyHill Financial offers refinance loans. [[VERIFY: SUNNYHILL: confirm a rate-and-term refinance is offered and which loan types it covers]]',
      ] },
      { h: 'Is this right for you?', blocks: [
        'It can fit a homeowner who wants a different loan structure, such as moving from an adjustable loan to a fixed one, or changing how long the loan lasts. It is not the right fit if you need cash. See [cash-out refinance](/cash-out-refinance) for that.',
        'A rate-and-term refinance does not always lower your payment. Nick will not promise that it will.',
      ] },
      { h: 'How do I know if it pays off?', blocks: [
        'Add up the closing costs. Work out how much you would save each month. Divide the costs by the monthly savings. That is how many months it takes to get your costs back. If you plan to sell or move before then, it may not pay off.',
        'Also look at the term. A new, longer loan restarts the clock, and you can pay more interest over time even when the monthly payment drops. The [calculator](/mortgage-calculator) is an educational estimate you run with your own numbers.',
      ] },
      { h: 'What does it cost?', blocks: [
        'A refinance has closing costs, like any mortgage. This page does not list amounts. Your Loan Estimate shows each line, and the [CFPB explains how to read it](cfpbEstimate).',
        'Ask what you would pay out of pocket, what could be rolled into the loan, and what that does to your balance.',
      ] },
      { h: 'Can I do this with an FHA or VA loan?', blocks: [
        'FHA and VA each have refinance options for eligible borrowers. See [FHA loans](/fha-loans) and [VA refinance](/va-refinance).',
      ] },
      { h: 'What documents should I gather?', blocks: [
        'Nick will give you the exact list. Most lenders ask for the same kinds of things:',
        { list: ['A photo ID.', 'Proof of income, such as pay stubs, W-2s, or tax returns.', 'Bank and other account statements.', 'Your current mortgage statement.', 'Your homeowners insurance information.'] },
        NO_SENSITIVE,
      ] },
      { h: 'What happens after I apply?', blocks: [
        'The lender reviews your information and may order an appraisal. Underwriting reviews your file. Then you sign and close. For many refinances on the home you live in, the law gives you a short time after closing to cancel. The [CFPB explains the right to cancel](cfpbRescind).',
      ] },
    ],
  },
  'va-refinance': {
    h1: 'VA refinance',
    disclaimer: 'Sunnyhill Financial is not endorsed or sponsored by the Department of Veterans Affairs or any government agency.',
    lead: 'If you have a VA-backed home loan or want one, VA has refinance options. Here is who they are for and what to ask first.',
    crumbs: [{ label: 'Home', to: '/' }, { label: 'Refinance', to: '/refinance' }, { label: 'VA refinance' }],
    reviews: { chip: 'VA LOAN', name: 'VA loans' },
    related: [
      { to: '/va-loans', title: 'VA loans', text: 'Who is eligible and how the benefit works.' },
      { to: '/rate-and-term-refinance', title: 'Rate-and-term refinance', text: 'Changing the rate, the term, or the loan type.' },
      { to: '/cash-out-refinance', title: 'Cash-out refinance', text: 'Borrowing against your home, and the risks.' },
    ],
    sections: [
      { h: 'What is a VA refinance?', blocks: [
        'VA lists two refinance loans: an interest rate reduction refinance loan and a cash-out refinance loan. A bank or mortgage company makes the loan, and VA backs it. [VA lists its refinance options](vaLoans).',
        'SunnyHill Financial offers VA loans. [[VERIFY: SUNNYHILL: which VA refinance loans are offered today]]',
      ] },
      { h: 'Is this right for you?', blocks: [
        'VA refinance options are for eligible veterans, active-duty service members, and certain surviving spouses. VA decides who qualifies, based on your service history. A Certificate of Eligibility shows a lender you qualify. [VA lists who is eligible](vaEligibility).',
        'Eligibility alone does not mean approval. You still need to meet the lender\'s rules on income, credit, and the property.',
      ] },
      { h: 'What does it cost?', blocks: [
        'There can be a one-time VA funding fee. Some borrowers do not pay it. There are also closing costs, like any home loan. This page does not list amounts. VA explains the fee on its [funding fee page](vaFee).',
        'Your Loan Estimate shows the exact numbers for your loan. The [CFPB explains how to read it](cfpbEstimate).',
      ] },
      { h: 'Will it lower my payment?', blocks: [
        'Not always, and Nick will not promise that it will. Add up the costs, work out the monthly savings, and see how many months it takes to get your costs back. If you plan to move before then, it may not pay off.',
      ] },
      { h: 'What documents should I gather?', blocks: [
        { list: ['A photo ID.', 'Your Certificate of Eligibility, if you have it. Nick can help you request one.', 'Proof of income, such as pay stubs, W-2s, or tax returns.', 'Bank and other account statements.', 'Your current mortgage statement.'] },
        NO_SENSITIVE,
      ] },
    ],
  },
  ...CITY_ARTICLES,
};

// Draft pages kept from the earlier site. noindex, not linked, not in the sitemap, pending SunnyHill confirmation.
export const DRAFT_PAGES = {
  'non-qm-loans': { h1: 'Non-QM loans in Nevada', lead: 'Draft. SunnyHill Financial has not confirmed that it offers non-QM loans. Not published.', sections: [{ h: 'Is this page published?', blocks: ['No. [[VERIFY: SUNNYHILL: do you offer non-QM loans? Keep this page as a draft until the answer is yes.]]'] }] },
  'dscr-investor-loans': { h1: 'DSCR loans in Nevada', lead: 'Draft. SunnyHill Financial has not confirmed that it offers DSCR loans. Not published.', sections: [{ h: 'Is this page published?', blocks: ['No. [[VERIFY: SUNNYHILL: do you offer DSCR or investor loans? Keep this page as a draft until the answer is yes.]]'] }] },
  'reno-mortgage-loan-officer': { h1: 'Reno, NV mortgage loan officer', lead: 'This older address is kept as an unlinked draft. The Reno page is at /states/nevada/reno.', sections: [{ h: 'Where is the Reno page?', blocks: ['See [Reno home loans](/states/nevada/reno).'] }] },
  'sparks-mortgage-loan-officer': { h1: 'Sparks, NV mortgage loan officer', lead: 'Draft. Nick\'s office is in Henderson. Not published.', sections: [{ h: 'Is this page published?', blocks: ['No. [[VERIFY: NICK: do you want a Sparks page? FACTS.md says to keep Reno and Sparks out of the site.]]'] }] },
};

// ───────────────────────────── RESOURCE PAGES (round 6) ─────────────────────────────
// /buy/first-time-homebuyer, /buy/va-military, /refinance/debt-consolidation, /buy/relocation. Same rules as every page above.
const nickStateList = () => nickStateCodes().filter((c) => STATE_INFO[c]).map((c) => `[${stateName(c)}](/states/${STATE_INFO[c].slug})`);

Object.assign(ARTICLES, {
  'buy-first-time-homebuyer': {
    h1: 'First-time homebuyer resources',
    lead: 'Everything a first-time buyer needs in one place: the steps, the calculators, where down payment help comes from, and free counseling.',
    crumbs: [{ label: 'Home', to: '/' }, { label: 'Buy', to: '/buy-a-home' }, { label: 'First-time homebuyer' }],
    related: [
      { to: '/first-time-buyer', title: 'First-time buyer guide', text: 'The steps, the paperwork, and the questions worth asking early.' },
      { to: '/down-payment-help', title: 'Down payment help', text: 'What state housing agencies offer, and where to read the rules.' },
      { to: '/fha-loans', title: 'FHA loans', text: 'A loan many first-time buyers compare.' },
      { to: '/calculators', title: 'Mortgage calculators', text: 'Ten calculators that use only the numbers you enter.' },
    ],
    sections: [
      { h: 'Where do I start as a first-time buyer?', blocks: [
        'Start with your own numbers: your monthly income, the debts you already pay, and the cash you have saved. They decide the price range that will feel comfortable, before any lender looks at your file.',
        'Then read the steps in order. [First-time homebuyer steps](/learn/first-time-homebuyer-steps) walks from your budget to the keys, and the [first-time buyer guide](/first-time-buyer) explains each step in more detail.',
        'You do not need to know everything before you call. Nick explains each step as you reach it, and he tells you what he needs before he needs it.',
      ] },
      { h: 'Which calculators help first-time buyers?', blocks: [
        'Four calculators answer the questions first-time buyers ask most. Each uses only the numbers you type in.',
        { list: [
          '[Home affordability](/calculators/home-affordability): your income, debts and down payment, turned into a price range.',
          '[Mortgage payment](/calculators/mortgage-payment): a monthly estimate with taxes, insurance and HOA.',
          '[Down payment](/calculators/down-payment): the cash a down payment and closing costs would take.',
          '[Rent vs. buy](/calculators/rent-vs-buy): a simple comparison over the years you plan to stay.',
        ] },
      ] },
      { h: 'Where can down payment help come from?', blocks: [
        'Many states have a housing finance agency that runs homebuyer programs, and some include help with the down payment or closing costs. Local governments, employers and nonprofits sometimes offer help too.',
        'Who qualifies, whether the help must be repaid, and which loans it works with are set by each program. This page does not state amounts or terms. Start with your state\'s agency, linked on each state page under [where we lend](/where-we-lend), and read [down payment help](/down-payment-help).',
      ] },
      { h: 'Who is a first-time buyer?', blocks: [
        'Many programs count you as a first-time buyer if you have not owned a home in the past few years, not only if you have never owned one. Each program sets its own definition, so check the rules of the one you are looking at.',
      ] },
      { h: 'What documents should I gather?', blocks: [
        'Nick will give you the exact list for your situation. Most lenders ask for the same kinds of things:',
        { list: DOCS },
        NO_SENSITIVE,
      ] },
      { h: 'Where can I get free help?', blocks: [
        'A HUD-approved housing counselor can review your budget and credit with you, often for free or at low cost. [Find a counselor](hudCounselors). Some down payment programs require a homebuyer class, and a counselor can tell you where to take one.',
        'The [CFPB\'s home buying guide](cfpbBuying) has plain explanations and worksheets for every step.',
      ] },
    ],
  },
  'buy-va-military': {
    h1: 'VA and military homebuyers',
    lead: 'For veterans, service members and surviving spouses: how VA loans work, how a housing allowance can count, and what to do before a move.',
    crumbs: [{ label: 'Home', to: '/' }, { label: 'Buy', to: '/buy-a-home' }, { label: 'VA and military' }],
    disclaimer: 'Not affiliated with or endorsed by the U.S. Department of Veterans Affairs.',
    reviews: { chip: 'VA LOAN', name: 'VA loans' },
    related: [
      { to: '/va-loans', title: 'VA loans', text: 'Who they are for, what to ask, and how to get ready.' },
      { to: '/va-refinance', title: 'VA refinance', text: 'VA refinance options and what to ask.' },
      { to: '/calculators/va-housing-allowance', title: 'VA and military housing allowance calculator', text: 'Your BAH, other income and debts, turned into a price range.' },
      { to: '/learn/va-loan-basics', title: 'VA loan basics', text: 'Eligibility, the COE, the funding fee and the steps.' },
    ],
    sections: [
      { h: 'What can a VA loan do for a military buyer?', blocks: [
        'A VA loan is a home loan backed by the U.S. Department of Veterans Affairs and made by a private lender. It is a benefit earned through service. Eligible borrowers may not need a down payment, and there is no monthly mortgage insurance.',
        'There can be a one-time VA funding fee, and some borrowers, such as many with a service-connected disability, do not pay it. [VA explains the funding fee](vaFee). There are also closing costs, as with any home loan.',
      ] },
      { h: 'Who is eligible?', blocks: [
        'Many veterans, active-duty service members, National Guard and Reserve members, and certain surviving spouses may be eligible. The rules depend on when and how long you served. [VA explains eligibility](vaEligibility). VA decides eligibility, not the lender.',
        'The Certificate of Eligibility (COE) shows a lender you may be eligible. A lender can often request it for you, or you can [request it from VA](vaCoe).',
      ] },
      { h: 'Can my housing allowance count as income?', blocks: [
        'If you receive a Basic Allowance for Housing (BAH), lenders often count it as income, but how it is treated depends on your situation and the loan. Nick can tell you how yours would be counted.',
        'The [VA and military housing allowance calculator](/calculators/va-housing-allowance) turns your BAH, other income and debts into an estimated price range. VA also looks at residual income, the money left each month after major expenses.',
      ] },
      { h: 'What if I am about to move (PCS)?', blocks: [
        'If you have orders to a new duty station, tell Nick early. Timing matters: when you can close, whether you will live in the home, and what documents your orders provide. A VA loan is for a home you will live in as your primary residence. [[VERIFY: VA: occupancy rules when buying ahead of a PCS move]]',
        'Nick can help only in the states where he is licensed. See [where we lend](/where-we-lend) and [moving to a new state](/buy/relocation).',
      ] },
      { h: 'What documents should I gather?', blocks: [
        'Nick will give you the exact list. Most VA buyers gather the COE (or the details to request it), a photo ID, proof of income such as Leave and Earnings Statements or pay stubs, bank statements and, for veterans, a DD-214.',
        NO_SENSITIVE,
      ] },
      { h: 'Where else can I get help?', blocks: [
        'VA\'s own [home loan pages](vaLoans) are the official source. Many states also have a veterans office with housing resources. A [HUD-approved housing counselor](hudCounselors) can review your budget for free or at low cost.',
      ] },
    ],
  },
  'refinance-debt-consolidation': {
    h1: 'Debt consolidation with a refinance',
    lead: 'How a cash-out refinance can combine other debts into your mortgage, what it costs, and why your home is on the line.',
    crumbs: [{ label: 'Home', to: '/' }, { label: 'Refinance', to: '/refinance' }, { label: 'Debt consolidation' }],
    start: '/get-started?goal=equity',
    related: [
      { to: '/cash-out-refinance', title: 'Cash-out refinance', text: 'The risks, and what to ask before you borrow against your home.' },
      { to: '/calculators/debt-consolidation', title: 'Debt consolidation calculator', text: 'Your monthly payments now, compared with one combined payment.' },
      { to: '/calculators/home-equity', title: 'Home equity calculator', text: 'What your home is worth minus what you owe.' },
      { to: '/learn/how-home-equity-works', title: 'How home equity works', text: 'What equity is and what borrowing against it means.' },
    ],
    sections: [
      { h: 'What is debt consolidation with a refinance?', blocks: [
        'A cash-out refinance replaces your mortgage with a larger one. The extra cash can pay off other debts, such as credit cards, personal loans or a car loan. You then have one housing payment instead of several.',
        'It can simplify your bills. It does not make the debt go away: it moves the debt into your mortgage.',
      ] },
      { h: 'Who is it a good fit for?', blocks: [
        'It can fit a homeowner with enough equity, steady income, and a plan not to run the paid-off balances back up. It is not the right fit for everyone, and Nick will tell you if it does not fit you.',
        'If the debts are short-term, or close to being paid off, rolling them into a long mortgage can cost more in total than paying them off as they are.',
      ] },
      { h: 'Why does the risk matter?', blocks: [
        'Credit card debt is usually unsecured. Once it is part of your mortgage, your home secures it. If you cannot make the payments, you could lose your home. That is a real change in risk, and it comes first in this decision.',
        'A lower monthly payment can still mean more interest in total, because the debt is spread over a longer term. Nick will not promise a lower payment or savings. He will show you the full cost both ways.',
      ] },
      { h: 'What does it cost?', blocks: [
        'A cash-out refinance has closing costs, like any mortgage. Your new balance is larger, and a new term can restart the clock. Your Loan Estimate lists every cost. The [CFPB explains the form](cfpbEstimate).',
        'The [debt consolidation calculator](/calculators/debt-consolidation) compares your current payments with one combined payment, using the numbers you enter.',
      ] },
      { h: 'Can I change my mind after signing?', blocks: [
        'For many refinances of a primary home, federal law gives you a short window to cancel after signing, called the right of rescission. The [CFPB explains it](cfpbRescind). [[VERIFY: COMPLIANCE: confirm the rescission wording for refinances]]',
      ] },
      { h: 'What are the alternatives?', blocks: [
        'Other options include a payment plan with your creditors, a personal debt consolidation loan, or credit counseling. A nonprofit credit counselor or a [HUD-approved housing counselor](hudCounselors) can go through them with you.',
      ] },
    ],
  },
  'buy-relocation': {
    h1: 'Moving to a new state',
    lead: 'Buying a home in another state? Here is how licensing works, where Nick can help, and what to plan for when you are not there yet.',
    crumbs: [{ label: 'Home', to: '/' }, { label: 'Buy', to: '/buy-a-home' }, { label: 'Relocation' }],
    related: [
      { to: '/where-we-lend', title: 'Where we lend', text: 'The map of the states where Nick and SunnyHill are licensed.' },
      { to: '/buy-a-home', title: 'Buying a home', text: 'The steps to buying, from the first call to closing.' },
      { to: '/calculators/home-affordability', title: 'Home affordability calculator', text: 'A price range from your own numbers.' },
      { to: '/buy/va-military', title: 'VA and military buyers', text: 'For a move with military orders.' },
    ],
    sections: [
      { h: 'Can Nick help me buy in another state?', blocks: [
        'A loan officer can only help with a home in a state where they are licensed. Nick Flores is licensed in these states, each with its own page:',
        { list: nickStateList() },
        'You can check every license yourself on [NMLS Consumer Access](nmls) by searching NMLS ID 422150. If you are moving somewhere not on this list, Nick can tell you, and SunnyHill may be licensed there through another loan officer. See [where we lend](/where-we-lend).',
      ] },
      { h: 'Does it matter where I live now?', blocks: [
        'What matters for licensing is where the home is, not where you live today. You can work with Nick by phone, email and video while you are still in your current state.',
      ] },
      { h: 'What should I plan for when moving?', blocks: [
        { list: [
          'Your job: lenders look at your income history. If you are changing jobs with the move, tell Nick early, and have an offer letter ready if you have one.',
          'Timing: line up the sale or lease end of your current home with the closing on the new one. Ask Nick how selling and buying at the same time would work.',
          'Costs: property taxes, insurance and HOA dues can be very different in a new state. Use the [mortgage payment calculator](/calculators/mortgage-payment) with local numbers.',
          'Local help: each state page links the state\'s housing finance agency and the office that licenses loan officers.',
        ] },
      ] },
      { h: 'Can I buy before I see the home in person?', blocks: [
        'Some buyers do, with video tours and a trusted local agent. It is a bigger risk. A home inspection matters even more when you cannot walk through the home yourself.',
      ] },
      { h: 'What documents should I gather?', blocks: [
        'Nick will give you the exact list. Most lenders ask for the same kinds of things:',
        { list: DOCS },
        NO_SENSITIVE,
      ] },
    ],
  },
});
