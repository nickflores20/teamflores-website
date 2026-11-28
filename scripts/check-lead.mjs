// Checks api/lead.js without sending anything: mock is the default, the record has the right shape, consent is required,
// sensitive text is rejected, and live mode with no output configured refuses to run. Usage: node scripts/check-lead.mjs
import handler, { validate, buildRecord } from '../api/lead.js';

let fails = 0;
const ok = (name, cond, extra = '') => { if (!cond) fails++; console.log(cond ? 'ok  ' : 'FAIL', name, cond ? '' : extra); };

let counter = 1;
const call = async (body, env = {}) => {
  const saved = { ...process.env };
  for (const [k, v] of Object.entries(env)) {
    if (v === undefined) delete process.env[k]; else process.env[k] = v;
  }
  let status = 0;
  let out = null;
  const res = {
    setHeader() {},
    set statusCode(v) { status = v; },
    get statusCode() { return status; },
    end(t) { out = JSON.parse(t); },
  };
  counter += 1;
  await handler({ method: 'POST', headers: { 'x-forwarded-for': `10.1.${counter % 250}.${Math.floor(counter / 250)}` }, socket: {}, body }, res);
  for (const k of Object.keys(process.env)) if (!(k in saved)) delete process.env[k];
  Object.assign(process.env, saved);
  return { status, out };
};

const good = {
  name: 'Test Person', phone: '702-555-0100', email: 'test@example.com', goal: 'Access my equity', state: 'Nevada',
  timeline: 'In the next few months', preferredContactTime: 'Evening', consent: true, page: 'get-started',
  utm: { utm_source: 'website' }, consentVersion: 'v-test', consentText: 'consent words',
};

delete process.env.LEADS_MODE;
let r = await call(good);
ok('default mode is mock and sends nothing', r.status === 200 && r.out.mock === true);
const rec = r.out.record || {};
ok('record has every field', ['name', 'phone', 'email', 'goal', 'state', 'timeline', 'preferredContactTime', 'source', 'page', 'utm_source', 'timestamp', 'consent', 'consentVersion', 'consentText'].every((k) => k in rec), JSON.stringify(Object.keys(rec)));
ok('source is "Website Sunnyhill"', rec.source === 'Website Sunnyhill');
ok('timestamp is an ISO date', !Number.isNaN(Date.parse(rec.timestamp)));
ok('consent choice and text are stored', rec.consent === true && rec.consentVersion === 'v-test' && rec.consentText === 'consent words');
ok('the Access my equity goal is accepted', rec.goal === 'Access my equity');
r = await call({ ...good, consent: false });
ok('no consent, no lead', r.status === 400 && /Consent/.test(r.out.error));
r = await call({ ...good, note: 'my social security number is 123-45-6789' });
ok('an SSN-like note is rejected', r.status === 400);
r = await call({ ...good, name: 'Test 123-45-6789' });
ok('an SSN-like name is rejected', r.status === 400);
r = await call({ ...good, email: 'nope' });
ok('a bad email is rejected', r.status === 400);
r = await call(good, { LEADS_MODE: 'live', LEADS_SHEET_WEBHOOK_URL: undefined, FUB_API_KEY: undefined, RESEND_API_KEY: undefined, LEAD_NOTIFY_TO: undefined, LEAD_EMAIL_FROM: undefined });
ok('live mode with no output configured answers 503', r.status === 503, JSON.stringify(r));
ok('validate() keeps the state', validate(good).value.state === 'Nevada');
ok('the record never includes a sensitive field', !Object.keys(buildRecord(validate(good).value, good)).some((k) => /ssn|birth|income|credit|account/i.test(k)));
ok('a home loan lead is stored as lead_type residential', buildRecord(validate(good).value, good).lead_type === 'residential');
const commercial = { ...good, lead_type: 'commercial', goal: 'Not sure yet', note: 'COMMERCIAL INQUIRY (LeyLine Lending)' };
ok('a commercial inquiry is stored as lead_type commercial, as its own field', buildRecord(validate(commercial).value, commercial).lead_type === 'commercial');
ok('any other lead_type value is stored as residential', buildRecord(validate({ ...good, lead_type: 'other' }).value, good).lead_type === 'residential');
console.log(fails ? `${fails} checks failed` : 'all lead checks passed');
process.exit(fails ? 1 : 0);
