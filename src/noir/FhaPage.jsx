import { Link } from 'react-router-dom';
import NoirArticlePage, { Ext, SOURCES } from './NoirArticle';
import { Pending } from './Noir';

export default function FhaPage() {
  return (
    <NoirArticlePage
      slug="fha-loans"
      h1={<>FHA home loans in <em>Nevada</em></>}
      lead="An FHA loan is a mortgage insured by the Federal Housing Administration. Here is how it works, what to ask, and what to gather before you apply."
      crumbs={[{ label: 'Home', to: '/' }, { label: 'Loan programs' }, { label: 'FHA loans' }]}
      related={[
        { to: '/va-loans', title: 'VA loans', text: 'For eligible veterans, service members, and certain surviving spouses.' },
        { to: '/first-time-buyer', title: 'First-time buyers', text: 'The steps, the paperwork, and the questions worth asking early.' },
        { to: '/henderson-mortgage-loan-officer', title: 'Henderson home loans', text: 'How I work with buyers in Henderson.' },
      ]}
    >
      <h2>What is an FHA loan?</h2>
      <p>
        An FHA loan is a mortgage that is insured by the Federal Housing Administration, which is part of the U.S. Department of
        Housing and Urban Development (HUD). The government does not lend you the money. A bank or mortgage company does. The
        insurance protects that lender if a loan goes bad.
      </p>
      <p>
        HUD set up the program to help more people buy homes. First-time buyers use FHA loans. So do people who have owned before.
        You can read HUD&apos;s own overview on <Ext href={SOURCES.hudFha}>hud.gov</Ext>.
      </p>
      <p>
        SunnyHill Financial offers FHA loans. FHA and VA loans are the two programs I help with most.
      </p>

      <h2>Who is an FHA loan a good fit for?</h2>
      <p>
        An FHA loan can fit a buyer who wants to compare a smaller down payment, or who is still building a credit history.
        It is not the right fit for everyone.
      </p>
      <p>
        The honest answer depends on your numbers. A conventional loan costs less over time for some buyers. An FHA loan
        costs less for others. I will show you both side by side if you want to see them.
      </p>
      <p>
        An FHA loan is for a home you will live in. It is not meant for investment properties.{' '}
        <Pending>WITH HUD: current occupancy rules</Pending>
      </p>

      <h2>How much do I need for a down payment?</h2>
      <p>
        HUD lists a minimum down payment of 3.5 percent of the purchase price for FHA loans, with conditions.{' '}
        <Pending>WITH HUD: current minimum and any credit score conditions, see hud.gov</Pending>{' '}
        Check the rule on <Ext href={SOURCES.hudFha}>HUD&apos;s site</Ext> before you plan around it.
      </p>
      <p>
        Most buyers need cash for more than the down payment. Closing costs, prepaid items, and moving costs add up. Ask me for
        an estimate early, so the total does not surprise you.
      </p>

      <h2>Do FHA loans require mortgage insurance?</h2>
      <p>
        Yes. Every FHA loan has mortgage insurance. You pay part of it up front, and you pay part of it each month as part of
        your payment. <Pending>WITH HUD: how the upfront and monthly premiums work today</Pending>
      </p>
      <p>
        I am not quoting amounts on this page. They change, and they depend on your loan. You will see the exact figures on your
        Loan Estimate. The <Ext href={SOURCES.cfpbEstimate}>CFPB explains each line of that form</Ext>.
      </p>
      <p>
        One question matters a lot: how long does the monthly insurance last, and can you ever remove it? Ask me.{' '}
        <Pending>WITH HUD: current rules for how long it lasts and when it can end</Pending>
      </p>

      <h2>What are the FHA loan limits?</h2>
      <p>
        HUD sets a maximum FHA loan amount for each county, and the limits change. I am not listing a number here. You can look
        up Clark County on <Ext href={SOURCES.hudLimits}>HUD&apos;s limit lookup</Ext>.
      </p>
      <p>
        If the loan you need is above the limit, a different loan type may fit better. A{' '}
        <Link className="n-link" to="/jumbo-loans">jumbo loan</Link> is one example.
      </p>

      <h2>Does the home have to meet FHA standards?</h2>
      <p>
        Yes. An FHA appraisal checks the value of the home, and it also checks that the home meets HUD&apos;s minimum property
        standards.
      </p>
      <p>
        If the appraiser finds a problem, such as a safety issue, the lender may ask for repairs before closing. This matters most
        on older homes and homes that need work. Tell your agent early that you plan to use an FHA loan. They can help you
        choose homes that are more likely to pass.
      </p>

      <h2>Can I get help with the down payment?</h2>
      <p>
        Maybe. The Nevada Housing Division runs programs that help some buyers with a down payment. I am not stating amounts or
        terms here, because they change and sources do not agree.{' '}
        <Pending>WITH NHD: who the programs are for and how they work today</Pending>
      </p>
      <p>
        These programs are meant for eligible home buyers, and each one has its own rules. Start with the official{' '}
        <Ext href={SOURCES.nhd}>Nevada Housing Division site</Ext>. Then ask me how a program fits with the loan you are considering.
      </p>

      <h2>What documents should I gather?</h2>
      <p>
        I will give you the exact list for your situation. Most lenders ask for the same kinds of things:
      </p>
      <ul className="n-list">
        <li>A photo ID.</li>
        <li>Proof of income, such as pay stubs, W-2s, or tax returns.</li>
        <li>Bank and other account statements.</li>
        <li>Information about your debts.</li>
        <li>Business records, if you are self-employed.</li>
      </ul>
      <p>
        <Pending>WITH SUNNYHILL: standard document checklist</Pending>
      </p>
      <p>
        Please do not send documents or sensitive numbers through this website&apos;s form. I will tell you how to share them safely.
      </p>

      <h2>What happens between pre-approval and closing?</h2>
      <p>
        A pre-approval is a lender&apos;s review of your information. It is not a commitment to lend, and it can change.
        Final approval comes from underwriting.
      </p>
      <p>
        After pre-approval you shop with your agent and make an offer. When an offer is accepted, the lender orders an appraisal and
        underwriting reviews your file. Then you close. I keep you updated at each step, and I tell you what I need from you before
        I need it.
      </p>

      <h2>How do I compare an FHA loan with another loan?</h2>
      <p>
        Ask for the same numbers on each loan: the Loan Estimate, the monthly payment, the cash you need at closing, and the total
        cost over the time you expect to keep the loan.
      </p>
      <p>
        The <Ext href={SOURCES.cfpbBuying}>CFPB&apos;s home buying guide</Ext> is a good place to learn what to look for. You can also
        use the Check Pricing tool to see options. I do not post rates on this site. If you are speaking with a{' '}
        <Ext href={SOURCES.hudCounselors}>HUD-approved housing counselor</Ext>, share the numbers with them too.
      </p>

      <h2>What are the current FHA numbers and rules?</h2>
      <p>These change, so they are not stated here until they are confirmed against the official source.</p>
      <ul className="n-list">
        <li><Pending>WITH HUD: FHA loan limits for Clark County</Pending></li>
        <li><Pending>WITH HUD: minimum down payment and credit score guidelines</Pending></li>
        <li><Pending>WITH HUD: mortgage insurance amounts and how long they last</Pending></li>
        <li><Pending>WITH SUNNYHILL: any lender rules on top of HUD&apos;s</Pending></li>
      </ul>
    </NoirArticlePage>
  );
}
