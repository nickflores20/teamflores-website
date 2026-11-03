import { Link } from 'react-router-dom';
import NoirArticlePage, { Ext, SOURCES } from './NoirArticle';
import { Pending } from './Noir';

export default function VaPage() {
  return (
    <NoirArticlePage
      slug="va-loans"
      h1={<>VA home loans in <em>Nevada</em></>}
      lead="A VA loan is a home loan backed by the U.S. Department of Veterans Affairs. Here is who it is for, what to ask, and how to get ready."
      crumbs={[{ label: 'Home', to: '/' }, { label: 'Loan programs' }, { label: 'VA loans' }]}
      related={[
        { to: '/fha-loans', title: 'FHA loans', text: 'Another program to compare, for buyers who do not use VA.' },
        { to: '/first-time-buyer', title: 'First-time buyers', text: 'The steps, the paperwork, and the questions worth asking early.' },
        { to: '/henderson-mortgage-loan-officer', title: 'Henderson home loans', text: 'How I work with buyers in Henderson.' },
      ]}
    >
      <h2>What is a VA loan?</h2>
      <p>
        A VA loan is a mortgage that the U.S. Department of Veterans Affairs backs with a guarantee. VA does not lend you the money.
        A bank or mortgage company does. The guarantee protects that lender, and it is a benefit you earned through your service.
      </p>
      <p>
        You can read VA&apos;s own explanation on <Ext href={SOURCES.vaLoans}>va.gov</Ext>. SunnyHill Financial offers VA loans, and VA
        loans are one of my specialties. Thank you for your service.
      </p>

      <h2>Who is eligible for a VA loan?</h2>
      <p>
        VA loans are for eligible veterans, active-duty service members, and certain surviving spouses. VA decides who qualifies,
        based on your service history.
      </p>
      <p>
        Service history alone does not mean a loan is approved. You still need to meet the lender&apos;s rules on income, credit, and
        the property. <Pending>WITH VA: current service requirements</Pending>
      </p>

      <h2>What is a Certificate of Eligibility?</h2>
      <p>
        A Certificate of Eligibility, or COE, is the document that shows a lender you are eligible for the VA home loan benefit.
        You can request one from VA, and a lender can often help you get it.
      </p>
      <p>
        You do not need a COE to start a conversation with me. I can walk you through how to request it. VA explains the steps
        on <Ext href={SOURCES.vaCoe}>its COE page</Ext>. <Pending>WITH VA: which documents VA asks for</Pending>
      </p>

      <h2>What is entitlement?</h2>
      <p>
        Entitlement is the amount VA guarantees on your loan. Your COE shows what you have. It affects how much a lender can
        lend you under the program, and whether it matters for your plans.
      </p>
      <p>
        If you have used your benefit before, tell me. Some people can use it more than once. How that works depends on your
        history, and VA has the final word. <Pending>WITH VA: current entitlement rules</Pending>
      </p>

      <h2>What does a VA loan cost?</h2>
      <p>
        VA loans have their own cost rules. Most borrowers pay a one-time VA funding fee, and some borrowers are exempt. There are
        also closing costs, like with any home loan.
      </p>
      <p>
        I am not listing percentages here. VA sets them, and they depend on things like the type of service, the size of your
        down payment, and whether you have used the benefit before. VA lays it all out on its{' '}
        <Ext href={SOURCES.vaFee}>funding fee page</Ext>. <Pending>WITH VA: current funding fee rules and exemptions</Pending>
      </p>
      <p>
        On your Loan Estimate, you will see the exact numbers for your loan. The{' '}
        <Ext href={SOURCES.cfpbEstimate}>CFPB explains how to read it</Ext>.
      </p>

      <h2>Does the home have to meet VA standards?</h2>
      <p>
        Yes. VA has its own property requirements and its own appraisal process. The home also has to be a place you plan to live in.{' '}
        <Pending>WITH VA: current occupancy and minimum property requirements</Pending>
      </p>
      <p>
        If the appraisal finds a problem, repairs may be needed before closing. Tell your agent early that you plan to use a VA
        loan. They can help you choose homes that are more likely to pass.
      </p>

      <h2>Can I use a VA loan to refinance?</h2>
      <p>
        Yes, VA has refinance options for eligible borrowers. Which one fits depends on your current loan and your goals.{' '}
        <Pending>WITH VA: which refinance options exist today and how they work</Pending>
      </p>
      <p>
        A refinance has costs, and a lower payment is not guaranteed. If you are thinking about it, see my{' '}
        <Link className="n-link" to="/refinance">refinance page</Link> for the questions to ask first.
      </p>

      <h2>What should families near Nellis Air Force Base know?</h2>
      <p>
        If you are moving because of orders, tell me early. Your orders set your timeline, and the home search can be tight.{' '}
        <Pending>confirm the local details about Nellis Air Force Base with Nick</Pending>
      </p>
      <p>
        Your agent and I can plan backward from your report date. Know your move-in date, your budget, and who will help you with the
        paperwork if you are away. Plan for the possibility that dates move.
      </p>

      <h2>What documents should I gather?</h2>
      <p>I will give you the exact list. For a VA loan, expect the usual items, plus proof of your service:</p>
      <ul className="n-list">
        <li>Your Certificate of Eligibility, or the service records VA asks for to get one.</li>
        <li>A photo ID.</li>
        <li>Proof of income, such as pay stubs, a leave and earnings statement, W-2s, or tax returns.</li>
        <li>Bank and other account statements.</li>
        <li>Information about your debts.</li>
      </ul>
      <p>
        <Pending>WITH SUNNYHILL: standard VA document checklist</Pending>
      </p>
      <p>Please do not send documents or sensitive numbers through this website&apos;s form. I will tell you how to share them safely.</p>

      <h2>How do I compare a VA loan with an FHA loan?</h2>
      <p>
        If you qualify for both, compare them on the same numbers: the Loan Estimate, the monthly payment, the cash you need at
        closing, and the total cost over the time you expect to keep the loan.
      </p>
      <p>
        My <Link className="n-link" to="/fha-loans">FHA page</Link> explains the other program. Use the Check Pricing tool to see
        your options. I do not post rates on this site.
      </p>

      <h2>What are the current VA numbers and rules?</h2>
      <p>These change, so they are not stated here until they are confirmed against the official source.</p>
      <ul className="n-list">
        <li><Pending>WITH VA: loan limits and entitlement rules for Clark County</Pending></li>
        <li><Pending>WITH VA: funding fee amounts and exemptions</Pending></li>
        <li><Pending>WITH SUNNYHILL: credit and income rules used for VA loans</Pending></li>
      </ul>
    </NoirArticlePage>
  );
}
