import { Link } from 'react-router-dom';
import NoirArticlePage, { Ext, SOURCES } from './NoirArticle';
import { Pending } from './Noir';

// Thin on purpose: local facts are not in FACTS.md, so they are left as [[VERIFY]] instead of being invented.
export default function HendersonPage() {
  return (
    <NoirArticlePage
      slug="henderson-mortgage-loan-officer"
      h1={<>Henderson, NV mortgage <em>loan officer</em></>}
      lead="Nick Flores Sr. helps Henderson buyers and homeowners understand their loan options in plain words, from the first call to closing."
      crumbs={[{ label: 'Home', to: '/' }, { label: 'Nevada' }, { label: 'Henderson' }]}
      related={[
        { to: '/fha-loans', title: 'FHA loans', text: 'A common program to compare for Henderson buyers.' },
        { to: '/va-loans', title: 'VA loans', text: 'For eligible veterans, service members, and certain surviving spouses.' },
        { to: '/las-vegas-mortgage-loan-officer', title: 'Las Vegas home loans', text: 'How I work with buyers across the valley.' },
      ]}
    >
      <h2>Who is Nick Flores Sr.?</h2>
      <p>
        Nick Flores Sr. is a Division Director at SunnyHill Financial, and his NMLS ID is 422150. His office is in Henderson.{' '}
        <Pending>confirm that the Henderson office is current before this is published</Pending>
      </p>
      <p>
        Nick&apos;s goal is to create lasting relationships with each of his clients so that he may continue providing excellent
        service for many years to come. You can read more on his <Link className="n-link" to="/about">About page</Link>.
      </p>

      <h2>What home loans can I ask about in Henderson?</h2>
      <p>
        You can ask about FHA loans, VA loans, fixed-rate loans, adjustable-rate loans, and jumbo loans. These are the loan types
        SunnyHill Financial offers.
      </p>
      <p>
        FHA and VA loans are the two I help with most. If you are buying your first home, start with the{' '}
        <Link className="n-link" to="/first-time-buyer">first-time buyer page</Link>. If you are not sure which program fits, ask me. I
        will walk through your options with you.
      </p>
      <ul className="n-list">
        <li><Link className="n-link" to="/fha-loans">How FHA loans work</Link></li>
        <li><Link className="n-link" to="/va-loans">How VA loans work</Link></li>
        <li><Link className="n-link" to="/jumbo-loans">When a jumbo loan applies</Link></li>
        <li><Link className="n-link" to="/refinance">Questions to ask before a refinance</Link></li>
      </ul>

      <h2>Which Henderson areas do buyers ask about?</h2>
      <p>
        Buyers ask about areas like Green Valley, Anthem, Seven Hills, Inspirada, Lake Las Vegas, and Downtown Henderson.{' '}
        <Pending>confirm the areas Nick lends in</Pending>
      </p>
      <p>
        I am not describing each area here. Local details should come from Nick, not from a template, and he has not confirmed any yet.
        <Pending>local notes for each area, from Nick</Pending>
      </p>

      <h2>Do HOAs affect a Henderson home loan?</h2>
      <p>
        They can. If a home is in a community with a homeowners association, the monthly dues count toward your housing costs when
        a lender reviews your loan.{' '}
        <Pending>WITH SUNNYHILL: how HOA dues are treated</Pending>
      </p>
      <p>
        Ask your agent for the HOA details early. Some associations have rules that matter to a lender.{' '}
        <Pending>Henderson-specific HOA and property tax notes</Pending>
      </p>

      <h2>Is down payment help available?</h2>
      <p>
        Maybe. The Nevada Housing Division runs programs for some buyers. I am not stating amounts or terms here, because they
        change and sources do not agree. <Pending>WITH NHD: who the programs are for and how they work today</Pending>
      </p>
      <p>
        Start with the official <Ext href={SOURCES.nhd}>Nevada Housing Division site</Ext>. Then ask me how a program fits with the
        loan you are considering.
      </p>

      <h2>How do I work with my real estate agent and you?</h2>
      <p>
        If you already have an agent, I will work with them so everyone is using the same timeline.{' '}
        <Pending>WITH NICK: how he works with agents and what he can offer</Pending>
      </p>
      <p>
        Agents who want to know how I work can see the realtor page when it is ready.
      </p>

      <h2>How do I get started?</h2>
      <p>
        Start with a short call or message. Tell me what you want. I listen first, then we look at your numbers together.
      </p>
      <ol className="n-list" style={{ listStyle: 'none' }}>
        <li>Talk with me, or send the form on this page.</li>
        <li>Use Check Pricing to see your options. I do not post rates on this site.</li>
        <li>Get pre-approved. A pre-approval is not a commitment to lend.</li>
        <li>Shop with your agent, make an offer, and go through underwriting to closing.</li>
      </ol>

      <h2>Do you help outside Henderson?</h2>
      <p>
        Yes. I also help buyers across the Las Vegas valley. See my <Link className="n-link" to="/las-vegas-mortgage-loan-officer">Las Vegas page</Link>.
        <Pending>pages for Summerlin and Southern Highlands, once Nick confirms the details</Pending>
      </p>
    </NoirArticlePage>
  );
}
