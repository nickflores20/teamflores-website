// Calculator math. Pure functions, no React, so scripts/check-calculators.mjs can test them with normal and edge inputs.
// Every function returns plain numbers or null. null means "not enough input yet": the page shows a prompt, never NaN or Infinity.
// Rates are always the visitor's own (a yearly rate in percent). Nothing here holds a default rate.

export const MAX_MONEY = 1e9; // a billion: anything larger is cut to this, so huge inputs stay finite
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

// "400,000", "$400000", " 6.5 " -> number. Blank or junk -> null.
export function num(v, { min = 0, max = MAX_MONEY } = {}) {
  if (v === null || v === undefined) return null;
  const s = String(v).replace(/[$,\s]/g, '');
  if (s === '' || s === '.' || s === '-') return null;
  const n = Number(s);
  if (!Number.isFinite(n)) return null;
  return clamp(n, min, max);
}
export const rateOf = (v) => num(v, { min: 0, max: 30 });
export const yearsOf = (v) => num(v, { min: 1, max: 40 });
export const shareOf = (v) => num(v, { min: 0, max: 100 });

const ok = (...xs) => xs.every((x) => typeof x === 'number' && Number.isFinite(x));

// Monthly principal and interest on a fixed-rate loan.
export function monthlyPI(principal, ratePct, years) {
  if (!ok(principal, ratePct, years) || years <= 0) return null;
  if (principal <= 0) return 0;
  const n = Math.round(years * 12);
  const r = ratePct / 100 / 12;
  if (r === 0) return principal / n;
  const p = (principal * r) / (1 - (1 + r) ** -n);
  return Number.isFinite(p) ? p : null;
}

// The loan a monthly principal-and-interest budget supports.
export function loanFromPayment(payment, ratePct, years) {
  if (!ok(payment, ratePct, years) || years <= 0) return null;
  if (payment <= 0) return 0;
  const n = Math.round(years * 12);
  const r = ratePct / 100 / 12;
  const L = r === 0 ? payment * n : (payment * (1 - (1 + r) ** -n)) / r;
  return Number.isFinite(L) ? L : null;
}

// 1. Home affordability (also 9, the VA / military version, with BAH as income). income is MONTHLY gross here.
export function affordability({ monthlyIncome, debts = 0, down = 0, ratePct, years, sharePct, housingCosts = 0 }) {
  if (!ok(monthlyIncome, ratePct, years, sharePct)) return null;
  const budget = (monthlyIncome * sharePct) / 100;
  const forPI = budget - (debts || 0) - (housingCosts || 0);
  if (forPI <= 0) return { budget, forPI: 0, low: down || 0, high: down || 0, loanHigh: 0, payment: 0, none: true };
  const high = loanFromPayment(forPI, ratePct, years);
  const low = loanFromPayment(forPI * 0.85, ratePct, years);
  if (high === null || low === null) return null;
  return { budget, forPI, loanHigh: high, low: low + (down || 0), high: high + (down || 0), payment: forPI + (housingCosts || 0), none: false };
}

// 2. Mortgage payment with a breakdown.
export function mortgagePayment({ price, down = 0, years, ratePct, taxYear = 0, insYear = 0, hoa = 0 }) {
  if (!ok(price, years, ratePct)) return null;
  const loan = Math.max(0, price - (down || 0));
  const pi = monthlyPI(loan, ratePct, years);
  if (pi === null) return null;
  const tax = (taxYear || 0) / 12;
  const ins = (insYear || 0) / 12;
  const h = hoa || 0;
  return { loan, pi, tax, ins, hoa: h, total: pi + tax + ins + h };
}

// 3. Refinance: the new payment and the break-even month.
export function refinance({ balance, currentPayment, years, ratePct, closing = 0 }) {
  if (!ok(balance, currentPayment, years, ratePct)) return null;
  const pi = monthlyPI(balance, ratePct, years);
  if (pi === null) return null;
  const savings = currentPayment - pi;
  const breakEven = savings > 0 ? Math.ceil((closing || 0) / savings) : null;
  return { pi, savings, breakEven, closing: closing || 0 };
}

// 5. Amortization: the monthly rows and the yearly totals.
export function amortize(principal, ratePct, years, extra = 0) {
  if (!ok(principal, ratePct, years) || principal <= 0) return null;
  const pay = monthlyPI(principal, ratePct, years);
  if (pay === null) return null;
  const r = ratePct / 100 / 12;
  const rows = [];
  let bal = principal;
  const limit = Math.round(years * 12) + 1;
  for (let m = 1; m <= limit && bal > 0.005; m += 1) {
    const interest = bal * r;
    const principalPart = Math.min(bal, pay + (extra || 0) - interest);
    if (principalPart <= 0) return { payment: pay, rows: [], neverPaid: true, totalInterest: null };
    bal -= principalPart;
    rows.push({ m, interest, principal: principalPart, balance: Math.max(0, bal) });
  }
  const years_ = [];
  rows.forEach((row) => {
    const y = Math.ceil(row.m / 12);
    if (!years_[y - 1]) years_[y - 1] = { y, interest: 0, principal: 0, balance: 0 };
    years_[y - 1].interest += row.interest;
    years_[y - 1].principal += row.principal;
    years_[y - 1].balance = row.balance;
  });
  const totalInterest = rows.reduce((t, x) => t + x.interest, 0);
  return { payment: pay, rows, years: years_, totalInterest, months: rows.length };
}

// 4. Rent vs. buy over a number of years.
export function rentVsBuy({ rent, price, years, appreciationPct = 0, down = 0, ratePct, term = 30, monthlyCosts = 0 }) {
  if (!ok(rent, price, years, ratePct)) return null;
  const months = Math.round(years * 12);
  const rentTotal = rent * months;
  const loan = Math.max(0, price - (down || 0));
  const pi = monthlyPI(loan, ratePct, term);
  if (pi === null) return null;
  const sched = loan > 0 ? amortize(loan, ratePct, term) : { rows: [] };
  const paidMonths = Math.min(months, Math.round(term * 12));
  const balance = loan > 0 ? (paidMonths >= (sched.rows || []).length ? 0 : sched.rows[paidMonths - 1]?.balance ?? loan) : 0;
  const value = price * (1 + (appreciationPct || 0) / 100) ** years;
  const ownPaid = (down || 0) + pi * paidMonths + (monthlyCosts || 0) * months;
  const equity = value - balance;
  const ownNet = ownPaid - equity;
  if (!ok(value, ownPaid, equity, ownNet)) return null;
  return { rentTotal, ownPaid, equity, ownNet, value, balance, pi, months };
}

// 6. Home equity.
export function homeEquity({ value, balance = 0, other = 0 }) {
  if (!ok(value)) return null;
  const owed = (balance || 0) + (other || 0);
  const equity = value - owed;
  const share = value > 0 ? (equity / value) * 100 : null;
  return { equity, owed, share };
}

// 7. Payoff with an extra monthly amount.
function runLoan(balance, ratePct, payment, extra) {
  const r = ratePct / 100 / 12;
  let bal = balance;
  let months = 0;
  let interest = 0;
  while (bal > 0.005 && months < 1200) {
    const i = bal * r;
    const p = payment + extra - i;
    if (p <= 0) return null;
    interest += i;
    bal -= Math.min(bal, p);
    months += 1;
  }
  return months >= 1200 ? null : { months, interest };
}
export function payoff({ balance, ratePct, payment, extra = 0 }) {
  if (!ok(balance, ratePct, payment) || balance <= 0 || payment <= 0) return null;
  const base = runLoan(balance, ratePct, payment, 0);
  if (!base) return { neverPaid: true };
  const faster = runLoan(balance, ratePct, payment, extra || 0);
  if (!faster) return { neverPaid: true };
  return { base, faster, monthsSaved: base.months - faster.months, interestSaved: base.interest - faster.interest };
}

// 8. Down payment.
export function downPayment({ price, sharePct, closing = 0 }) {
  if (!ok(price, sharePct)) return null;
  const down = (price * sharePct) / 100;
  return { down, loan: Math.max(0, price - down), closing: closing || 0, cash: down + (closing || 0) };
}

// 10. Debt consolidation: the debts now, and one combined loan.
export function consolidate({ debts, ratePct, years }) {
  const list = (debts || []).filter((d) => ok(d.balance) || ok(d.payment));
  if (!list.length || !ok(ratePct, years)) return null;
  const balance = list.reduce((t, d) => t + (d.balance || 0), 0);
  const now = list.reduce((t, d) => t + (d.payment || 0), 0);
  const after = monthlyPI(balance, ratePct, years);
  if (after === null) return null;
  const totalInterest = after * Math.round(years * 12) - balance;
  return { balance, now, after, difference: now - after, totalInterest: Math.max(0, totalInterest) };
}

// Display helpers. Never show NaN: anything that is not a finite number shows as a dash.
export const money = (n, cents = false) => (Number.isFinite(n)
  ? new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: cents ? 2 : 0, minimumFractionDigits: cents ? 2 : 0 }).format(n)
  : '—');
export const monthsText = (m) => {
  if (!Number.isFinite(m)) return '—';
  const y = Math.floor(m / 12);
  const r = m % 12;
  return [y ? `${y} year${y === 1 ? '' : 's'}` : '', r ? `${r} month${r === 1 ? '' : 's'}` : ''].filter(Boolean).join(' ') || '0 months';
};
