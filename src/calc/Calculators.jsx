// The ten calculator widgets. Each one: labeled fields (example values marked, the rate always blank), then one big result, a short
// breakdown and, where it helps, a thin bar chart. Nothing is sent anywhere. Nothing animates. Blank or odd input shows a prompt, never NaN.
import { useId, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  num, rateOf, yearsOf, shareOf, affordability, mortgagePayment, refinance, rentVsBuy, amortize, homeEquity, payoff, downPayment, consolidate,
  money, monthsText,
} from './math';
import { CALC_DISCLAIMER } from '../content/calculators';
import { OFFICER, COMPANY } from '../config/site';
import { nickWorkStateCodes, stateName } from '../content/states';
import { STATE_INFO } from '../content/state-info';

const useFields = (init) => {
  const [v, setV] = useState(init);
  const set = (k) => (e) => setV((p) => ({ ...p, [k]: e.target.value }));
  return [v, set, setV];
};

function Field({ id, label, value, onChange, prefix, suffix, example, placeholder, hint }) {
  const hintId = hint ? `${id}-hint` : undefined;
  return (
    <div className="k-field">
      <label htmlFor={id}>{label}{example && <span className="k-ex">Example</span>}</label>
      <div className="k-input">
        {prefix && <span aria-hidden="true">{prefix}</span>}
        <input id={id} type="text" inputMode="decimal" autoComplete="off" value={value} onChange={onChange} placeholder={placeholder} aria-describedby={hintId} />
        {suffix && <span aria-hidden="true">{suffix}</span>}
      </div>
      {hint && <p className="k-hint" id={hintId}>{hint}</p>}
    </div>
  );
}
const Rate = ({ id, value, onChange, label = 'Interest rate (yours to test)' }) => (
  <Field id={id} label={label} value={value} onChange={onChange} suffix="%" placeholder="Enter a rate" hint="Left blank on purpose. This site does not post rates." />
);

const Fine = () => (
  <div className="k-fine">
    <p>{CALC_DISCLAIMER}</p>
    <p>{COMPANY.legalName}, NMLS #{COMPANY.nmls}. {OFFICER.name}, NMLS #{OFFICER.nmls}.</p>
  </div>
);

function Bars({ items, label }) {
  const max = Math.max(...items.map(([, n]) => (Number.isFinite(n) ? Math.abs(n) : 0)), 0);
  if (!max) return null;
  return (
    <figure className="k-bars" aria-label={label}>
      {items.map(([l, n]) => (
        <div key={l} className="k-bar">
          <span className="k-bar__l">{l}</span>
          <span className="k-bar__t" aria-hidden="true"><span style={{ width: `${Math.max(1.5, (Math.abs(n) / max) * 100)}%` }} /></span>
          <span className="k-bar__v">{money(n)}</span>
        </div>
      ))}
    </figure>
  );
}

function Result({ big, bigLabel, items = [], bars, barsLabel, prompt, note, children }) {
  return (
    <div className="k-result" aria-live="polite">
      {prompt ? <p className="k-prompt">{prompt}</p> : (
        <>
          <p className="k-big"><span className="k-big__l">{bigLabel}</span><strong>{big}</strong></p>
          {items.length > 0 && (
            <dl className="k-list">
              {items.map(([l, v]) => <div key={l}><dt>{l}</dt><dd>{v}</dd></div>)}
            </dl>
          )}
          {bars && <Bars items={bars} label={barsLabel} />}
          {note && <p className="k-note">{note}</p>}
          {children}
        </>
      )}
      <Fine />
    </div>
  );
}

const ExampleNote = () => <p className="k-exnote">Example values are filled in so you can see how it works. Replace them with your own. The rate is left blank: enter one you want to test.</p>;
const Calc = ({ children, result }) => (
  <div className="k-calc">
    <form className="k-form" onSubmit={(e) => e.preventDefault()} noValidate>
      <ExampleNote />
      {children}
    </form>
    {result}
  </div>
);
const needRate = 'Enter a rate to see your estimate.';

// 1. Home affordability, and 9. the VA / military version.
function Affordability({ military = false }) {
  const id = useId();
  const [v, set] = useFields(military
    ? { bah: '2,400', other: '3,500', debts: '400', down: '0', rate: '', years: '30', share: '', costs: '450' }
    : { income: '95,000', debts: '450', down: '30,000', rate: '', years: '30', share: '', costs: '450' });
  const monthlyIncome = military ? (num(v.bah) ?? 0) + (num(v.other) ?? 0) : (num(v.income) === null ? null : num(v.income) / 12);
  const rate = rateOf(v.rate);
  const share = shareOf(v.share);
  const r = affordability({ monthlyIncome: monthlyIncome || null, debts: num(v.debts) ?? 0, down: num(v.down) ?? 0, ratePct: rate, years: yearsOf(v.years), sharePct: share, housingCosts: num(v.costs) ?? 0 });
  let prompt = null;
  if (!monthlyIncome) prompt = military ? 'Enter your BAH or other income to see an estimate.' : 'Enter your yearly income to see an estimate.';
  else if (share === null) prompt = 'Enter the share of your income you want to spend on all monthly debts.';
  else if (rate === null) prompt = needRate;
  else if (!r) prompt = 'Check the numbers you entered.';
  return (
    <Calc result={(
      <Result
        prompt={prompt}
        bigLabel="Estimated price range"
        big={r && !r.none ? `${money(r.low)} to ${money(r.high)}` : money(r ? r.high : NaN)}
        items={r ? [
          ['Monthly budget for all debts', money(r.budget)],
          ['Left for principal and interest', money(r.forPI)],
          ['Estimated loan at the top of the range', money(r.loanHigh)],
        ] : []}
        note={r && r.none ? 'With these numbers, your current debts and housing costs use the whole budget you chose. Try a different share, or talk to Nick.' : (military ? 'VA has its own rules, including residual income. Nick can walk you through them.' : 'Lenders set their own limits. Nick can tell you what applies to you.')}
      />
    )}>
      {military ? (
        <>
          <Field id={`${id}-bah`} label="Monthly BAH" prefix="$" value={v.bah} onChange={set('bah')} example />
          <Field id={`${id}-other`} label="Other monthly income (before taxes)" prefix="$" value={v.other} onChange={set('other')} example />
        </>
      ) : <Field id={`${id}-income`} label="Yearly income (before taxes)" prefix="$" value={v.income} onChange={set('income')} example />}
      <Field id={`${id}-debts`} label="Monthly debt payments" prefix="$" value={v.debts} onChange={set('debts')} example hint="Car, student loan, credit card minimums and other loans." />
      <Field id={`${id}-down`} label="Down payment" prefix="$" value={v.down} onChange={set('down')} example />
      <Field id={`${id}-costs`} label="Monthly taxes, insurance and HOA" prefix="$" value={v.costs} onChange={set('costs')} example />
      <Field id={`${id}-share`} label="Share of income for all monthly debts" suffix="%" value={v.share} onChange={set('share')} placeholder="Your choice" hint="Your comfort level, not a lender limit. Lenders set their own." />
      <Rate id={`${id}-rate`} value={v.rate} onChange={set('rate')} />
      <Field id={`${id}-years`} label="Loan term (years)" value={v.years} onChange={set('years')} example />
    </Calc>
  );
}

// 2. Mortgage payment.
function Payment() {
  const id = useId();
  const [v, set] = useFields({ price: '400,000', down: '40,000', years: '30', rate: '', tax: '3,600', ins: '1,500', hoa: '0' });
  const rate = rateOf(v.rate);
  const r = mortgagePayment({ price: num(v.price), down: num(v.down) ?? 0, years: yearsOf(v.years), ratePct: rate, taxYear: num(v.tax) ?? 0, insYear: num(v.ins) ?? 0, hoa: num(v.hoa) ?? 0 });
  const prompt = num(v.price) === null ? 'Enter a home price to see an estimate.' : rate === null ? needRate : !r ? 'Check the numbers you entered.' : null;
  return (
    <Calc result={(
      <Result
        prompt={prompt}
        bigLabel="Estimated monthly payment"
        big={r ? money(r.total) : ''}
        items={r ? [['Loan amount', money(r.loan)]] : []}
        bars={r ? [['Principal and interest', r.pi], ['Property taxes', r.tax], ['Homeowners insurance', r.ins], ['HOA dues', r.hoa]] : null}
        barsLabel="How the monthly payment breaks down"
        note="Mortgage insurance and other costs are not included. Your Loan Estimate lists every cost."
      />
    )}>
      <Field id={`${id}-price`} label="Home price" prefix="$" value={v.price} onChange={set('price')} example />
      <Field id={`${id}-down`} label="Down payment" prefix="$" value={v.down} onChange={set('down')} example />
      <Field id={`${id}-years`} label="Loan term (years)" value={v.years} onChange={set('years')} example />
      <Rate id={`${id}-rate`} value={v.rate} onChange={set('rate')} />
      <Field id={`${id}-tax`} label="Property taxes per year" prefix="$" value={v.tax} onChange={set('tax')} example />
      <Field id={`${id}-ins`} label="Homeowners insurance per year" prefix="$" value={v.ins} onChange={set('ins')} example />
      <Field id={`${id}-hoa`} label="HOA dues per month" prefix="$" value={v.hoa} onChange={set('hoa')} example />
    </Calc>
  );
}

// 3. Refinance.
function Refinance() {
  const id = useId();
  const [v, set] = useFields({ balance: '300,000', current: '2,100', years: '30', rate: '', closing: '6,000' });
  const rate = rateOf(v.rate);
  const r = refinance({ balance: num(v.balance), currentPayment: num(v.current), years: yearsOf(v.years), ratePct: rate, closing: num(v.closing) ?? 0 });
  const prompt = num(v.balance) === null || num(v.current) === null ? 'Enter your balance and current payment to see an estimate.' : rate === null ? needRate : !r ? 'Check the numbers you entered.' : null;
  const lower = r && r.savings > 0;
  return (
    <Calc result={(
      <Result
        prompt={prompt}
        bigLabel="Estimated new principal and interest"
        big={r ? money(r.pi) : ''}
        items={r ? [
          ['Current principal and interest', money(num(v.current))],
          [lower ? 'Estimated monthly savings' : 'Estimated monthly increase', money(Math.abs(r.savings))],
          ['Break-even point', lower ? (r.closing ? monthsText(r.breakEven) : 'Right away (no closing costs entered)') : 'None: the new payment is not lower'],
        ] : []}
        bars={r ? [['Payment now', num(v.current)], ['Estimated new payment', r.pi]] : null}
        barsLabel="Current and new payment"
        note="A new term can restart the clock, so you may pay interest for longer. Ask Nick to compare the total cost."
      />
    )}>
      <Field id={`${id}-balance`} label="Current loan balance" prefix="$" value={v.balance} onChange={set('balance')} example />
      <Field id={`${id}-current`} label="Current monthly principal and interest" prefix="$" value={v.current} onChange={set('current')} example hint="Leave out taxes and insurance." />
      <Field id={`${id}-years`} label="New loan term (years)" value={v.years} onChange={set('years')} example />
      <Rate id={`${id}-rate`} value={v.rate} onChange={set('rate')} label="New interest rate (yours to test)" />
      <Field id={`${id}-closing`} label="Estimated closing costs" prefix="$" value={v.closing} onChange={set('closing')} example />
    </Calc>
  );
}

// 4. Rent vs. buy.
function RentVsBuy() {
  const id = useId();
  const [v, set] = useFields({ rent: '2,200', price: '400,000', years: '7', appr: '', down: '40,000', rate: '', costs: '425' });
  const rate = rateOf(v.rate);
  const r = rentVsBuy({ rent: num(v.rent), price: num(v.price), years: yearsOf(v.years), appreciationPct: num(v.appr, { min: -20, max: 20 }) ?? 0, down: num(v.down) ?? 0, ratePct: rate, monthlyCosts: num(v.costs) ?? 0 });
  const prompt = num(v.rent) === null || num(v.price) === null ? 'Enter your rent and a home price to see a comparison.' : rate === null ? needRate : !r ? 'Check the numbers you entered.' : null;
  const cheaper = r && (r.ownNet < r.rentTotal ? 'Buying' : 'Renting');
  return (
    <Calc result={(
      <Result
        prompt={prompt}
        bigLabel={`Over ${yearsOf(v.years) || 0} years, the lower cost is`}
        big={r ? `${cheaper}, by ${money(Math.abs(r.rentTotal - r.ownNet))}` : ''}
        items={r ? [
          ['Total rent paid', money(r.rentTotal)],
          ['Total paid to own (down payment, loan, monthly costs)', money(r.ownPaid)],
          ['Estimated equity at the end', money(r.equity)],
          ['Cost of owning after equity', money(r.ownNet)],
        ] : []}
        bars={r ? [['Renting', r.rentTotal], ['Owning, after equity', Math.max(0, r.ownNet)]] : null}
        barsLabel="Cost of renting and of owning"
        note="Rent increases, selling costs, repairs and taxes are not included. Home values can go down as well as up."
      />
    )}>
      <Field id={`${id}-rent`} label="Monthly rent" prefix="$" value={v.rent} onChange={set('rent')} example />
      <Field id={`${id}-price`} label="Home price" prefix="$" value={v.price} onChange={set('price')} example />
      <Field id={`${id}-years`} label="Years you plan to stay" value={v.years} onChange={set('years')} example />
      <Field id={`${id}-appr`} label="Yearly home value change (your guess)" suffix="%" value={v.appr} onChange={set('appr')} placeholder="Your guess, can be 0" />
      <Field id={`${id}-down`} label="Down payment" prefix="$" value={v.down} onChange={set('down')} example />
      <Field id={`${id}-costs`} label="Monthly taxes, insurance and HOA" prefix="$" value={v.costs} onChange={set('costs')} example />
      <Rate id={`${id}-rate`} value={v.rate} onChange={set('rate')} />
    </Calc>
  );
}

// 5. Amortization, with a yearly and a monthly table.
function Amortization() {
  const id = useId();
  const [v, set] = useFields({ amount: '300,000', rate: '', years: '30' });
  const [view, setView] = useState('year');
  const rate = rateOf(v.rate);
  const r = num(v.amount) && rate !== null ? amortize(num(v.amount), rate, yearsOf(v.years)) : null;
  const prompt = !num(v.amount) ? 'Enter a loan amount to see a schedule.' : rate === null ? needRate : !r ? 'Check the numbers you entered.' : null;
  const rows = r ? (view === 'year' ? r.years : r.rows) : [];
  return (
    <Calc result={(
      <Result
        prompt={prompt}
        bigLabel="Estimated monthly principal and interest"
        big={r ? money(r.payment) : ''}
        items={r ? [['Total interest over the loan', money(r.totalInterest)], ['Number of payments', String(r.months)]] : []}
        bars={r ? [['Principal', num(v.amount)], ['Interest', r.totalInterest]] : null}
        barsLabel="Principal and total interest"
      >
        {r && (
          <div className="k-sched">
            <div className="k-toggle" role="group" aria-label="Schedule view">
              <button type="button" aria-pressed={view === 'year'} onClick={() => setView('year')}>By year</button>
              <button type="button" aria-pressed={view === 'month'} onClick={() => setView('month')}>By month</button>
            </div>
            {/* eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- a scrolling table must be reachable by keyboard */}
            <div className="k-tablewrap" role="region" aria-label="Amortization schedule" tabIndex={0}>
              <table className="k-table">
                <caption className="n-sr">Amortization schedule, {view === 'year' ? 'by year' : 'by month'}</caption>
                <thead><tr><th scope="col">{view === 'year' ? 'Year' : 'Month'}</th><th scope="col">Principal</th><th scope="col">Interest</th><th scope="col">Balance</th></tr></thead>
                <tbody>
                  {rows.map((x) => (
                    <tr key={x.y || x.m}><th scope="row">{x.y || x.m}</th><td>{money(x.principal)}</td><td>{money(x.interest)}</td><td>{money(x.balance)}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </Result>
    )}>
      <Field id={`${id}-amount`} label="Loan amount" prefix="$" value={v.amount} onChange={set('amount')} example />
      <Rate id={`${id}-rate`} value={v.rate} onChange={set('rate')} />
      <Field id={`${id}-years`} label="Loan term (years)" value={v.years} onChange={set('years')} example />
    </Calc>
  );
}

// 6. Home equity.
function Equity() {
  const id = useId();
  const [v, set] = useFields({ value: '450,000', balance: '280,000', other: '0' });
  const r = homeEquity({ value: num(v.value), balance: num(v.balance) ?? 0, other: num(v.other) ?? 0 });
  const prompt = num(v.value) === null ? 'Enter your home value to see an estimate.' : null;
  return (
    <Calc result={(
      <Result
        prompt={prompt}
        bigLabel="Estimated equity"
        big={r ? money(r.equity) : ''}
        items={r ? [['Total owed on the home', money(r.owed)], ['Share of the home you own', Number.isFinite(r.share) ? `${Math.round(r.share)} percent` : '—']] : []}
        bars={r ? [['Home value', num(v.value)], ['Owed', r.owed], ['Equity', Math.max(0, r.equity)]] : null}
        barsLabel="Home value, what is owed, and equity"
        note="Having equity does not mean you can borrow all of it. Lenders set their own limits, and borrowing against your home puts it at risk."
      />
    )}>
      <Field id={`${id}-value`} label="Estimated home value" prefix="$" value={v.value} onChange={set('value')} example />
      <Field id={`${id}-balance`} label="Mortgage balance" prefix="$" value={v.balance} onChange={set('balance')} example />
      <Field id={`${id}-other`} label="Other loans on the home (such as a HELOC)" prefix="$" value={v.other} onChange={set('other')} example />
    </Calc>
  );
}

// 7. Mortgage payoff.
function Payoff() {
  const id = useId();
  const [v, set] = useFields({ balance: '250,000', rate: '', payment: '1,800', extra: '200' });
  const rate = rateOf(v.rate);
  const r = payoff({ balance: num(v.balance), ratePct: rate, payment: num(v.payment), extra: num(v.extra) ?? 0 });
  let prompt = null;
  if (!num(v.balance) || !num(v.payment)) prompt = 'Enter your balance and monthly payment to see an estimate.';
  else if (rate === null) prompt = needRate;
  else if (!r) prompt = 'Check the numbers you entered.';
  else if (r.neverPaid) prompt = 'With these numbers the payment does not cover the interest, so the loan would never be paid off. Check the rate and the payment.';
  return (
    <Calc result={(
      <Result
        prompt={prompt}
        bigLabel="Estimated interest saved"
        big={r && !r.neverPaid ? money(r.interestSaved) : ''}
        items={r && !r.neverPaid ? [
          ['Time saved', monthsText(r.monthsSaved)],
          ['Paid off in, as is', monthsText(r.base.months)],
          ['Paid off in, with the extra amount', monthsText(r.faster.months)],
        ] : []}
        bars={r && !r.neverPaid ? [['Interest as is', r.base.interest], ['Interest with the extra amount', r.faster.interest]] : null}
        barsLabel="Total interest, as is and with the extra amount"
      />
    )}>
      <Field id={`${id}-balance`} label="Current loan balance" prefix="$" value={v.balance} onChange={set('balance')} example />
      <Rate id={`${id}-rate`} value={v.rate} onChange={set('rate')} label="Your interest rate (from your statement)" />
      <Field id={`${id}-payment`} label="Monthly principal and interest" prefix="$" value={v.payment} onChange={set('payment')} example />
      <Field id={`${id}-extra`} label="Extra each month" prefix="$" value={v.extra} onChange={set('extra')} example />
    </Calc>
  );
}

// 8. Down payment, with each state's housing agency.
function DownPayment() {
  const id = useId();
  const [v, set] = useFields({ price: '400,000', share: '', closing: '' });
  const [st, setSt] = useState('');
  const r = downPayment({ price: num(v.price), sharePct: shareOf(v.share), closing: num(v.closing) ?? 0 });
  const prompt = num(v.price) === null ? 'Enter a home price to see an estimate.' : shareOf(v.share) === null ? 'Enter the share of the price you plan to put down.' : null;
  const info = st && STATE_INFO[st];
  return (
    <Calc result={(
      <Result
        prompt={prompt}
        bigLabel="Estimated cash needed"
        big={r ? money(r.cash) : ''}
        items={r ? [['Down payment', money(r.down)], ['Closing costs (your estimate)', money(r.closing)], ['Loan amount', money(r.loan)]] : []}
        bars={r ? [['Down payment', r.down], ['Closing costs', r.closing]] : null}
        barsLabel="Cash needed at closing"
      >
        <div className="k-state">
          <label htmlFor={`${id}-st`}>Down payment help in your state</label>
          <select id={`${id}-st`} className="n-field" value={st} onChange={(e) => setSt(e.target.value)}>
            <option value="">Choose a state</option>
            {nickWorkStateCodes().map((c) => <option key={c} value={c}>{stateName(c)}</option>)}
          </select>
          {info && info.agency ? (
            <p>
              {stateName(st)}&apos;s housing finance agency is the{' '}
              <a className="n-link" href={info.agency.url} target="_blank" rel="noopener noreferrer">{info.agency.name}</a>. Its homebuyer programs, and who
              qualifies, are set by the agency. See also the <Link className="n-link" to={`/states/${info.slug}`}>{stateName(st)} page</Link> and{' '}
              <Link className="n-link" to="/down-payment-help">down payment help</Link>.
            </p>
          ) : <p>Pick a state to see its housing finance agency. Programs, and who qualifies, are set by each agency.</p>}
        </div>
      </Result>
    )}>
      <Field id={`${id}-price`} label="Home price" prefix="$" value={v.price} onChange={set('price')} example />
      <Field id={`${id}-share`} label="Down payment" suffix="%" value={v.share} onChange={set('share')} placeholder="Share of the price" hint="Each loan program sets its own minimum. Nick can tell you the current rules." />
      <Field id={`${id}-closing`} label="Closing costs (your estimate)" prefix="$" value={v.closing} onChange={set('closing')} placeholder="Optional" />
    </Calc>
  );
}

// 10. Debt consolidation.
function Consolidation() {
  const id = useId();
  const [debts, setDebts] = useState([{ name: 'Credit card', balance: '8,000', payment: '240' }, { name: 'Car loan', balance: '14,000', payment: '410' }]);
  const [v, set] = useFields({ rate: '', years: '5' });
  const setDebt = (i, k) => (e) => setDebts((d) => d.map((x, j) => (j === i ? { ...x, [k]: e.target.value } : x)));
  const rate = rateOf(v.rate);
  const parsed = debts.map((d) => ({ balance: num(d.balance), payment: num(d.payment) }));
  const r = consolidate({ debts: parsed, ratePct: rate, years: yearsOf(v.years) });
  const prompt = !parsed.some((d) => d.balance) ? 'Enter at least one debt to compare.' : rate === null ? needRate : !r ? 'Check the numbers you entered.' : null;
  return (
    <Calc result={(
      <Result
        prompt={prompt}
        bigLabel="Estimated combined monthly payment"
        big={r ? money(r.after) : ''}
        items={r ? [
          ['Total monthly payments now', money(r.now)],
          [r.difference >= 0 ? 'Estimated monthly difference (lower)' : 'Estimated monthly difference (higher)', money(Math.abs(r.difference))],
          ['Total balance combined', money(r.balance)],
          ['Estimated interest on the combined loan', money(r.totalInterest)],
        ] : []}
        bars={r ? [['Payments now', r.now], ['Combined payment', r.after]] : null}
        barsLabel="Monthly payments now and combined"
        note="A lower payment can still cost more in total over a longer term. If your home secures the new loan, missing payments puts it at risk."
      />
    )}>
      <fieldset className="k-debts">
        <legend>Your debts</legend>
        {debts.map((d, i) => (
          <div className="k-debt" key={i}>
            <p className="k-debt__n">{d.name || `Debt ${i + 1}`}{i < 2 && <span className="k-ex">Example</span>}</p>
            <Field id={`${id}-b${i}`} label="Balance" prefix="$" value={d.balance} onChange={setDebt(i, 'balance')} />
            <Field id={`${id}-p${i}`} label="Monthly payment" prefix="$" value={d.payment} onChange={setDebt(i, 'payment')} />
            {debts.length > 1 && <button type="button" className="k-linkbtn" onClick={() => setDebts((x) => x.filter((_, j) => j !== i))}>Remove<span className="n-sr"> {d.name || `debt ${i + 1}`}</span></button>}
          </div>
        ))}
        {debts.length < 8 && <button type="button" className="k-linkbtn" onClick={() => setDebts((x) => [...x, { name: '', balance: '', payment: '' }])}>Add a debt</button>}
      </fieldset>
      <Rate id={`${id}-rate`} value={v.rate} onChange={set('rate')} label="Rate for the combined loan (yours to test)" />
      <Field id={`${id}-years`} label="Term for the combined loan (years)" value={v.years} onChange={set('years')} example />
    </Calc>
  );
}

export const WIDGETS = {
  'home-affordability': () => <Affordability />,
  'mortgage-payment': Payment,
  refinance: Refinance,
  'rent-vs-buy': RentVsBuy,
  amortization: Amortization,
  'home-equity': Equity,
  'mortgage-payoff': Payoff,
  'down-payment': DownPayment,
  'va-housing-allowance': () => <Affordability military />,
  'debt-consolidation': Consolidation,
};
