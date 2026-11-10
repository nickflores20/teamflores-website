// The two tool pages. The page text is static (so it reads without script); the tool itself is its own chunk, loaded only here and only in the browser.
import { lazy, Suspense } from 'react';
import { Link } from 'react-router-dom';
import Page, { useMounted, PageHero, Band } from './Noir';
import { Icon } from './icons';

const DocumentChecklist = lazy(() => import('../tools/DocumentChecklist'));
const WhichLoan = lazy(() => import('../tools/WhichLoan'));

function ClientOnly({ children, fallback }) {
  const ready = useMounted();
  return ready ? <Suspense fallback={fallback}>{children}</Suspense> : fallback;
}
const Loading = ({ what }) => <p className="n-note" style={{ minHeight: 320 }}>Loading the {what}. It needs JavaScript to run.</p>;

export function DocumentChecklistPage() {
  return (
    <Page>
      <PageHero
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Tools', to: '/tools' }, { label: 'Document checklist' }]}
        h1="Document checklist"
        lead="Answer a few questions and get a plain list of documents that are commonly requested. Print it and start gathering."
        slug="tool-documents"
      />
      <section className="n-section n-bg-white" aria-labelledby="h-checklist">
        <div className="n-wrap">
          <h2 id="h-checklist">Your list</h2>
          <p className="n-note" style={{ margin: '12px 0 32px', maxWidth: '36em' }}>
            Nothing you choose here is sent anywhere. The list is a general guide to what lenders commonly ask for. Your own loan may need more or less, and Nick will tell you what he needs before he needs it.
          </p>
          <ClientOnly fallback={<Loading what="checklist" />}>
            <DocumentChecklist />
          </ClientOnly>
        </div>
      </section>
      <Band slug="tool-documents" heading="Not sure what applies to you?" text="Send a short message. Nick will go through the list with you." />
    </Page>
  );
}

export function WhichLoanPage() {
  return (
    <Page>
      <PageHero
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Tools', to: '/tools' }, { label: 'Which loan to read about' }]}
        h1="Which loan should I read about first?"
        lead="Four plain questions. You get the pages worth reading first. It is education only: it does not say what you can get."
        slug="tool-which-loan"
      />
      <section className="n-section n-bg-white" aria-labelledby="h-which">
        <div className="n-wrap">
          <h2 id="h-which">Four questions</h2>
          <p className="n-note" style={{ margin: '12px 0 32px', maxWidth: '36em' }}>
            Nothing you choose here is sent anywhere, and no numbers are asked for. Only a lender can look at your real situation.
          </p>
          <ClientOnly fallback={<Loading what="questions" />}>
            <WhichLoan />
          </ClientOnly>
        </div>
      </section>
      <Band slug="tool-which-loan" heading="Want to talk it through?" text="Send a short message. Nick will answer in plain words." />
    </Page>
  );
}

// /tools: the three tools in one list (the "Tools" breadcrumb goes here).
const TOOLS = [
  { to: '/mortgage-calculator', icon: 'calculator', title: 'Mortgage calculator', text: 'An educational estimate you run with your own numbers. Not a rate quote or an offer.' },
  { to: '/tools/document-checklist', icon: 'list', title: 'Document checklist', text: 'Four answers, one plain list of documents that are commonly requested. Print it.' },
  { to: '/tools/which-loan', icon: 'target', title: 'Which loan guide', text: 'Four plain questions that point to the loan pages worth reading first.' },
];

export function ToolsIndex() {
  return (
    <Page>
      <PageHero crumbs={[{ label: 'Home', to: '/' }, { label: 'Tools' }]} h1="Mortgage tools" lead="Three free tools. Nothing you enter is sent anywhere, and none of them is a loan decision." slug="tools" />
      <section className="n-section n-bg-white" aria-labelledby="h-tools">
        <div className="n-wrap">
          <h2 id="h-tools" className="n-sr">The tools</h2>
          <ul className="n-links2">
            {TOOLS.map((t) => (
              <li key={t.to}>
                <Link to={t.to}>
                  <span className="t"><Icon name={t.icon} size="md" className="n-i--accent" />{t.title}</span>
                  <span className="d">{t.text}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <Band slug="tools" />
    </Page>
  );
}
