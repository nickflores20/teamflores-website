// Which loan pages to read first: four plain questions that point to the matching education pages. It never says anyone qualifies, is eligible
// or is approved, and it asks for no numbers. Loaded only on its own page.
import { useState } from 'react';
import { Link } from 'react-router-dom';

const Q = [
  { k: 'goal', legend: 'What do you want to do?', opts: [['buy', 'Buy a home'], ['refi', 'Refinance my home'], ['equity', 'Borrow against my home’s equity'], ['unsure', 'I am not sure yet']] },
  { k: 'service', legend: 'Have you, or has your spouse, served in the U.S. military?', opts: [['yes', 'Yes'], ['no', 'No'], ['unsure', 'I am not sure']] },
  { k: 'owned', legend: 'Which sounds closer to you?', opts: [['first', 'I have not bought a home before'], ['again', 'I have owned a home before'], ['unsure', 'I am not sure']] },
  { k: 'size', legend: 'How large a loan do you think you need?', opts: [['typical', 'A fairly typical loan for my area'], ['large', 'A larger loan than most in my area'], ['unsure', 'I do not know yet']] },
];

const PAGES = {
  '/buy-a-home': ['Buying a home', 'The steps from the first call to closing.'],
  '/first-time-buyer': ['First-time buyers', 'The steps, the paperwork and the questions worth asking early.'],
  '/down-payment-help': ['Down payment help', 'Where help can come from and where to read the rules.'],
  '/fha-loans': ['FHA loans', 'How FHA loans work and what to read before you decide.'],
  '/conventional-loans': ['Conventional loans', 'How conventional loans work, fixed and adjustable.'],
  '/va-loans': ['VA loans', 'How VA loans work, with VA’s own pages to read.'],
  '/jumbo-loans': ['Jumbo loans', 'What a jumbo loan is and how to prepare.'],
  '/refinance': ['Refinancing', 'When a refinance makes sense and when it does not.'],
  '/rate-and-term-refinance': ['Rate-and-term refinance', 'How to tell if a refinance pays for itself.'],
  '/va-refinance': ['VA refinance', 'VA refinance options and what to ask.'],
  '/cash-out-refinance': ['Cash-out refinance', 'The risks come first. What to weigh before you borrow against your home.'],
};

function pick(a) {
  const out = [];
  const add = (to, why) => { if (!out.some((o) => o.to === to)) out.push({ to, why }); };
  if (!a.goal) return out;
  if (a.goal === 'buy') {
    add('/buy-a-home', 'You said you want to buy a home.');
    if (a.owned === 'first' || a.owned === 'unsure') { add('/first-time-buyer', a.owned === 'first' ? 'You said you have not bought a home before.' : 'You were not sure if this is a first purchase.'); add('/down-payment-help', 'Many buyers want to know where down payment help can come from.'); }
    if (a.service === 'yes') add('/va-loans', 'You said you or your spouse served in the military.');
    if (a.size === 'large') add('/jumbo-loans', 'You said you may need a larger loan than most in your area.');
    add('/fha-loans', 'A common loan to read about and compare.');
    add('/conventional-loans', 'Another common loan to read about and compare.');
  } else if (a.goal === 'refi') {
    add('/refinance', 'You said you want to refinance.');
    add('/rate-and-term-refinance', 'A way to look at a refinance that replaces your current loan.');
    if (a.service === 'yes') add('/va-refinance', 'You said you or your spouse served in the military.');
    if (a.size === 'large') add('/jumbo-loans', 'You said you may need a larger loan than most in your area.');
  } else if (a.goal === 'equity') {
    add('/cash-out-refinance', 'You said you want to borrow against your home’s equity.');
    add('/refinance', 'It helps to know how a refinance works first.');
    if (a.service === 'yes') add('/va-refinance', 'You said you or your spouse served in the military.');
  } else {
    add('/buy-a-home', 'If you might buy a home.');
    add('/refinance', 'If you own a home and might replace your loan.');
    add('/cash-out-refinance', 'If you are thinking about borrowing against your home.');
  }
  return out;
}

export default function WhichLoan() {
  const [a, setA] = useState({});
  const list = pick(a);
  return (
    <div className="n-tool">
      <div className="n-tool__qs">
        {Q.map((q) => (
          <fieldset className="n-tool__q" key={q.k}>
            <legend>{q.legend}</legend>
            <div className="n-tool__opts">
              {q.opts.map(([v, label]) => (
                <label key={v} className="n-tool__opt">
                  <input type="radio" name={q.k} value={v} checked={a[q.k] === v} onChange={() => setA((p) => ({ ...p, [q.k]: v }))} />
                  <span>{label}</span>
                </label>
              ))}
            </div>
          </fieldset>
        ))}
      </div>
      <div className="n-tool__out" aria-live="polite">
        <p className="n-tool__top">General education. Not a loan decision or a commitment to lend.</p>
        {!list.length && <p className="n-note">Answer the first question and the pages worth reading first show up here.</p>}
        {list.length > 0 && (
          <>
            <h3>Pages worth reading first</h3>
            <ul className="n-links2">
              {list.map((o) => (
                <li key={o.to}>
                  <Link to={o.to}>
                    <span className="t">{PAGES[o.to][0]}</span>
                    <span className="d">{o.why} {PAGES[o.to][1]}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <p className="n-note">These pages explain; they do not say what you can get. Only a lender can look at your real situation.</p>
            <p><Link className="n-btn n-btn--primary" to="/get-started">Talk with Nick</Link></p>
          </>
        )}
      </div>
    </div>
  );
}
