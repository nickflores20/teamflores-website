// /calculators (the hub: filter tabs, a three-question helper, one card per calculator) and /calculators/<slug> (one calculator: a plain intro,
// the calculator, how it works, three questions, the disclaimer, Talk to Nick, related articles). The helper runs in the browser only and
// sends nothing anywhere. The intro, how-it-works text and questions are plain HTML in the prerendered page, so they read without script.
import { useState } from 'react';
import { Link } from 'react-router-dom';
import Page, { PageHero, Band, rich } from './Noir';
import { QuickAnswers } from './pages';
import { RelatedArticles } from './Related';
import { Icon } from './icons';
import { WIDGETS } from '../calc/Calculators';
import { CALCS, CALC_ORDER, CALC_DISCLAIMER, HELPER_GOALS, calcPath, recommend } from '../content/calculators';
import { OFFICER, COMPANY } from '../config/site';

const TABS = [['all', 'All'], ['buy', 'Buy a home'], ['refinance', 'Refinance']];

function CalcCards({ slugs }) {
  return (
    <ul className="r-loans r-calcs">
      {slugs.map((x) => (
        <li key={x}>
          <Link to={calcPath(x)} className="r-loan">
            <Icon name={CALCS[x].icon} size="md" className="r-loan__ic" />
            <strong>{CALCS[x].short}</strong>
            <span>{CALCS[x].line}</span>
            <span className="r-arrow" aria-hidden="true"><Icon name="arrow-right" size="sm" /></span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

function Choice({ name, legend, options, value, onChange }) {
  return (
    <fieldset className="r-q">
      <legend>{legend}</legend>
      <div className="r-q__opts">
        {options.map(([v, l]) => (
          <label key={v}>
            <input type="radio" name={name} value={v} checked={value === v} onChange={() => onChange(v)} />
            <span>{l}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

// "Not sure which one?" Three questions, then one recommendation. Nothing leaves the browser.
function Helper() {
  const [mode, setMode] = useState('');
  const [goal, setGoal] = useState('');
  const [mil, setMil] = useState('');
  const pick = mode && goal && mil ? recommend(mode, goal, mil === 'yes') : null;
  return (
    <section className="r-helper" aria-labelledby="h-helper">
      <h2 id="h-helper">Not sure which one?</h2>
      <p className="n-note">Answer three quick questions. Your answers stay on this page.</p>
      <form onSubmit={(e) => e.preventDefault()}>
        <Choice name="h-mode" legend="1. Are you buying or refinancing?" options={[['buy', 'Buying'], ['refinance', 'Refinancing']]} value={mode} onChange={(v) => { setMode(v); setGoal(''); }} />
        {mode && <Choice name="h-goal" legend="2. What is your main goal?" options={HELPER_GOALS[mode]} value={goal} onChange={setGoal} />}
        {goal && <Choice name="h-mil" legend="3. Are you a veteran or in the military?" options={[['yes', 'Yes'], ['no', 'No']]} value={mil} onChange={setMil} />}
      </form>
      <div aria-live="polite">
        {pick && (
          <p className="r-helper__pick">
            Try the <Link className="n-link" to={calcPath(pick)}>{CALCS[pick].name}</Link>. {CALCS[pick].line}
            {mil === 'yes' && pick !== 'va-housing-allowance' && <> Also see <Link className="n-link" to="/buy/va-military">VA and military buyers</Link>.</>}
          </p>
        )}
      </div>
    </section>
  );
}

export function CalculatorsHub() {
  const [tab, setTab] = useState('all');
  const shown = CALC_ORDER.filter((x) => tab === 'all' || CALCS[x].tabs.includes(tab));
  return (
    <Page>
      <PageHero crumbs={[{ label: 'Home', to: '/' }, { label: 'Calculators' }]} h1="Mortgage calculators" lead="Ten calculators that use only the numbers you enter. No rates are filled in, and nothing you type is sent anywhere." />
      <section className="n-section r-sec" aria-labelledby="h-calcs">
        <div className="n-wrap">
          <h2 id="h-calcs" className="n-sr">All calculators</h2>
          <div className="r-tabs" role="group" aria-label="Filter calculators">
            {TABS.map(([k, l]) => <button key={k} type="button" aria-pressed={tab === k} onClick={() => setTab(k)}>{l}</button>)}
          </div>
          <CalcCards slugs={shown} />
        </div>
      </section>
      <section className="n-section r-sec r-sec--gray">
        <div className="n-wrap"><Helper /></div>
      </section>
      <section className="n-section r-sec" aria-label="About these calculators">
        <div className="n-wrap">
          <p className="k-fine k-fine--page">{CALC_DISCLAIMER} {COMPANY.legalName}, NMLS #{COMPANY.nmls}. {OFFICER.name}, NMLS #{OFFICER.nmls}.</p>
        </div>
      </section>
      <Band slug="calculators" heading="Want real numbers?" text="Send a short message and Nick will run your numbers with you." />
    </Page>
  );
}

export function CalcPage({ slug }) {
  const c = CALCS[slug];
  const Widget = WIDGETS[slug];
  return (
    <Page>
      <PageHero crumbs={[{ label: 'Home', to: '/' }, { label: 'Calculators', to: '/calculators' }, { label: c.short }]} h1={c.name} lead={c.intro} />
      <section className="n-section r-sec r-sec--calc" aria-label={c.name}>
        <div className="n-wrap"><Widget /></div>
      </section>
      <section className="n-section r-sec r-sec--gray" aria-labelledby="h-how">
        <div className="n-wrap r-calcinfo">
          <div>
            <h2 id="h-how">How this works</h2>
            {c.how.map((t) => <p key={t}>{rich(t)}</p>)}
            <p className="n-note n-disclaimer">{CALC_DISCLAIMER}</p>
            <p className="r-calcinfo__cta">
              <Link className="r-btn r-btn--primary" to="/get-started">Talk to Nick</Link>
              <a className="n-link" href={OFFICER.phoneHref}>{OFFICER.phoneDisplay}</a>
            </p>
            <p className="n-note">Read more: {c.loans.map(([to, l], i) => <span key={to}>{i > 0 && ', '}<Link className="n-link" to={to}>{l}</Link></span>)}, or see <Link className="n-link" to="/calculators">all calculators</Link>.</p>
          </div>
          <QuickAnswers items={c.faqs} />
        </div>
      </section>
      <RelatedArticles slugs={c.articles} />
      <Band slug={`calc-${slug}`} />
    </Page>
  );
}
