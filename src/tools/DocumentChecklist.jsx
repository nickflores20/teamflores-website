// Document checklist: four plain answers, one list of documents that are commonly requested. It never decides anything. Each item is either
// the same line already on the FHA page, a link to an official source, or carries a [[VERIFY]] tag. Loaded only on its own page.
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Pending, Ext } from '../noir/Noir';

const GOALS = [['buy', 'Buy a home'], ['refinance', 'Refinance my home'], ['equity', 'Borrow against my home’s equity']];
const WORK = [['employee', 'I am paid by an employer'], ['self', 'I am self-employed'], ['retired', 'I am retired'], ['other', 'Something else']];
const VET = [['yes', 'Yes'], ['no', 'No']];
const LOAN = [['fha', 'FHA'], ['va', 'VA'], ['conv', 'Conventional'], ['jumbo', 'Jumbo'], ['unsure', 'Not sure yet']];

// src: { page } = the same line is already on that page of this site; { ext } = an official source (a SOURCES key); { verify } = a tag.
const PAGE = { page: '/fha-loans' };
const ITEMS = {
  everyone: [
    { t: 'A government-issued photo ID', src: PAGE },
    { t: 'Recent bank and other account statements', src: PAGE },
    { t: 'Information about your debts', src: PAGE },
  ],
  employee: [
    { t: 'Your W-2 forms', src: PAGE },
    { t: 'Recent pay stubs', src: PAGE },
  ],
  self: [
    { t: 'Your tax returns', src: PAGE },
    { t: 'Business records', src: PAGE },
    { t: 'A profit and loss statement, if your lender asks for one', src: { verify: 'SUNNYHILL: confirm a profit and loss statement is on the usual self-employed list' } },
  ],
  retired: [
    { t: 'Award letters or statements for retirement income, such as Social Security or a pension', src: { verify: 'SUNNYHILL: confirm the retirement income documents Nick usually asks for' } },
  ],
  other: [
    { t: 'Papers that show any other income you want counted', src: { verify: 'SUNNYHILL: confirm what to say about other income and which papers Nick asks for' } },
  ],
  buy: [
    { t: 'Your signed purchase contract, once you have one', src: { verify: 'SUNNYHILL: confirm the purchase contract is on the usual list' } },
    { t: 'A note of where your down payment is coming from', src: { verify: 'SUNNYHILL: confirm how Nick asks buyers to show the source of funds' } },
    { t: 'A gift letter, if someone is giving you money toward the purchase', src: { verify: 'SUNNYHILL: confirm the gift letter wording and when it is needed' } },
  ],
  home: [
    { t: 'Your latest mortgage statement', src: { verify: 'SUNNYHILL: confirm the refinance documents Nick usually asks for' } },
    { t: 'The declarations page of your homeowners insurance policy', src: { verify: 'SUNNYHILL: confirm the insurance document Nick asks for' } },
    { t: 'Your latest property tax bill', src: { verify: 'SUNNYHILL: confirm the property tax document Nick asks for' } },
  ],
  vet: [
    { t: 'Your VA Certificate of Eligibility, if you have one. You can ask VA for it', src: { ext: 'vaCoe', label: 'VA: how to request a Certificate of Eligibility' } },
    { t: 'The service papers VA asks for when you request that certificate', src: { ext: 'vaCoe', label: 'VA: what to provide' } },
  ],
  jumbo: [
    { t: 'Often, more account statements to show your savings', src: { verify: 'SUNNYHILL: confirm the extra documents Nick usually asks for on a jumbo loan' } },
  ],
};

function Choice({ name, options, value, onChange, legend }) {
  return (
    <fieldset className="n-tool__q">
      <legend>{legend}</legend>
      <div className="n-tool__opts">
        {options.map(([v, label]) => (
          <label key={v} className="n-tool__opt">
            <input type="radio" name={name} value={v} checked={value === v} onChange={() => onChange(v)} />
            <span>{label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

const Source = ({ src }) => {
  if (src.page) return <span className="n-tool__src">The same list as on the <Link className="n-link" to={src.page}>FHA page</Link>.</span>;
  if (src.ext) return <span className="n-tool__src"><Ext href={src.ext}>{src.label}</Ext></span>;
  return <span className="n-tool__src"><Pending>{src.verify}</Pending></span>;
};

export default function DocumentChecklist() {
  const [a, setA] = useState({ goal: '', work: '', vet: '', loan: '' });
  const set = (k) => (v) => setA((p) => ({ ...p, [k]: v }));
  const list = [];
  const add = (group, title) => { if (group && ITEMS[group]) list.push({ title, items: ITEMS[group] }); };
  const chosen = a.goal || a.work || a.vet || a.loan;
  if (chosen) {
    add('everyone', 'For almost everyone');
    add(a.work, 'About your income');
    add(a.goal === 'buy' ? 'buy' : a.goal ? 'home' : '', a.goal === 'buy' ? 'If you are buying' : 'About your current home');
    if (a.vet === 'yes' || a.loan === 'va') add('vet', 'If you are looking at a VA loan');
    if (a.loan === 'jumbo') add('jumbo', 'If you are looking at a jumbo loan');
  }
  return (
    <div className="n-tool">
      <div className="n-tool__qs">
        <Choice legend="What do you want to do?" name="goal" options={GOALS} value={a.goal} onChange={set('goal')} />
        <Choice legend="How do you earn most of your income?" name="work" options={WORK} value={a.work} onChange={set('work')} />
        <Choice legend="Have you, or has your spouse, served in the U.S. military?" name="vet" options={VET} value={a.vet} onChange={set('vet')} />
        <Choice legend="Which loan are you reading about?" name="loan" options={LOAN} value={a.loan} onChange={set('loan')} />
      </div>
      <div className="n-tool__out" aria-live="polite">
        <p className="n-tool__top">This is a general list. Your loan may need more or less. This is not a loan decision.</p>
        {!chosen && <p className="n-note">Answer any of the questions and your list shows up here.</p>}
        {list.map((g) => (
          <section key={g.title}>
            <h3>{g.title}</h3>
            <ul className="n-checklist">
              {g.items.map((it) => (
                <li key={it.t}><span className="n-checklist__box" aria-hidden="true" /><span><span className="n-checklist__t">{it.t}</span> <Source src={it.src} /></span></li>
              ))}
            </ul>
          </section>
        ))}
        {chosen && (
          <p className="n-tool__actions">
            <button type="button" className="n-btn n-btn--outline" onClick={() => window.print()}>Print this list</button>
          </p>
        )}
      </div>
    </div>
  );
}
