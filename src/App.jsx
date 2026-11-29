import { useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { Home, ArticlePage, About, Contact, Reviews, WhereWeLend, StatePage, Legal, Disclosures, Terms, Accessibility, CalculatorPage, NotFound } from './noir/pages';
import GetStarted from './noir/GetStarted';
import { LearnPage } from './noir/Learn';
import { DocumentChecklistPage, WhichLoanPage, ToolsIndex } from './noir/Tools';
import { LoansIndex } from './noir/pages';
import Commercial from './noir/Commercial';
import { CalculatorsHub, CalcPage } from './noir/CalcPages';
import { LearnArticle } from './noir/Learn';
import { ROUTES, REDIRECTS, findRoute } from './config/routes';
import { buildSchema, canonicalFor, robotsContent } from './lib/seo';

// Keeps <head> correct on client-side navigation. The prerender script writes the same tags into the static HTML.
function RouteMeta() {
  const { pathname } = useLocation();
  useEffect(() => {
    const route = findRoute(pathname);
    document.title = route.title;
    const get = (selector, create) => {
      let el = document.head.querySelector(selector);
      if (!el) { el = create(); document.head.appendChild(el); }
      return el;
    };
    get('meta[name="description"]', () => Object.assign(document.createElement('meta'), { name: 'description' })).content = route.description;
    get('meta[name="robots"]', () => Object.assign(document.createElement('meta'), { name: 'robots' })).content = robotsContent(route);
    get('link[rel="canonical"]', () => Object.assign(document.createElement('link'), { rel: 'canonical' })).href = canonicalFor(route.path);
    get('script#ld-json', () => Object.assign(document.createElement('script'), { type: 'application/ld+json', id: 'ld-json' })).textContent = JSON.stringify(buildSchema(route));
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

const elementFor = (r) => {
  switch (r.kind) {
    case 'home': return <Home />;
    case 'article': return <ArticlePage slug={r.slug} />;
    case 'draft': return <ArticlePage slug={r.slug} draft />;
    case 'reviews': return <Reviews />;
    case 'where': return <WhereWeLend />;
    case 'state': return <StatePage code={r.code} />;
    case 'calculator': return <CalculatorPage />;
    case 'about': return <About />;
    case 'contact': return <Contact />;
    case 'getstarted': return <GetStarted />;
    case 'learn': return <LearnPage />;
    case 'learn-article': return <LearnArticle slug={r.learn} />;
    case 'calculators': return <CalculatorsHub />;
    case 'calc': return <CalcPage slug={r.calc} />;
    case 'loans-index': return <LoansIndex />;
    case 'tools-index': return <ToolsIndex />;
    case 'commercial': return <Commercial />;
    case 'tool-documents': return <DocumentChecklistPage />;
    case 'tool-which-loan': return <WhichLoanPage />;
    case 'legal': return <Legal />;
    case 'disclosures': return <Disclosures />;
    case 'terms': return <Terms />;
    case 'accessibility': return <Accessibility />;
    default: return <NotFound />;
  }
};

export default function App() {
  return (
    <>
      <RouteMeta />
      <Routes>
        {ROUTES.map((r) => <Route key={r.path} path={r.path} element={elementFor(r)} />)}
        {REDIRECTS.map((r) => <Route key={r.from} path={r.from} element={<Navigate to={r.to} replace />} />)}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}
