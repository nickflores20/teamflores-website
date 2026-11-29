// POST /api/lead: validates a short lead form, builds ONE structured record, and sends it to the outputs that are configured.
// Runs as a Vercel serverless function (and through the Vite dev/preview plugin). See LEADS.md.
//
// LEADS_MODE=mock|live   default mock.
//   mock: the lead is validated and the record is built, but NOTHING is sent anywhere. The record is returned to the browser so a
//         tester can see exactly what would be sent. No personal data is logged.
//   live: the record goes to every output below that is configured. At least one must be, or the endpoint returns 503, so leads are never
//         silently dropped.
//
// Outputs (all behind environment variables, nothing hardcoded; never commit values):
//   Google Sheet     LEADS_SHEET_WEBHOOK_URL  the Apps Script web app URL (apps-script/Code.gs). The record is posted as form field "data".
//   Follow Up Boss   FUB_API_KEY  (+ FUB_SYSTEM, FUB_SYSTEM_KEY, FUB_SOURCE default "Website")
//   Emails (Resend)  RESEND_API_KEY, LEAD_EMAIL_FROM, LEAD_NOTIFY_TO (Nick@sunnyhillfinancial.com), optional LEAD_REPLY_TO
//                    one notification email to LEAD_NOTIFY_TO, one confirmation email to the lead.
//   ALLOWED_ORIGIN   optional. Requests with a different Origin are rejected.
// No texts are sent. The form never asks for a Social Security number, date of birth, income, credit or account numbers, and the
// handler rejects anything that looks like one. It never tells anyone they are approved or qualified.

import { ANSWER_OPTIONS, labelOf, validZip } from '../src/content/intake.js';

export const GOALS = ['Buy a home', 'Refinance my home', 'Access my equity', 'Buy an investment property', 'Not sure yet'];
const SSN_LIKE = /\b\d{3}[- ]?\d{2}[- ]?\d{4}\b/;
const SENSITIVE_WORDS = /\b(ssn|social security|date of birth|card number|routing number|account number)\b/i;
const FUB_URL = 'https://api.followupboss.com/v1/events';
const RESEND_URL = 'https://api.resend.com/emails';
export const SOURCE_LABEL = 'Website Sunnyhill';

const esc = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
// eslint-disable-next-line no-control-regex -- control characters are stripped on purpose
const clean = (v, max) => String(v ?? '').replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, max);

async function sendMail({ from, to, subject, text, html, replyTo }) {
  const r = await fetch(RESEND_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${process.env.RESEND_API_KEY}` },
    body: JSON.stringify({ from, to: Array.isArray(to) ? to : [to], subject, text, html, ...(replyTo ? { reply_to: replyTo } : {}) }),
  });
  if (!r.ok) throw new Error(`Resend responded ${r.status}`);
}

// Confirmation copy needs compliance review. It promises no response time.
function confirmationEmail(firstName) {
  const text = [
    `Hi ${firstName},`,
    '',
    'Thanks for reaching out. Nick Flores, Division Director at SunnyHill Financial (NMLS #422150), or someone on his team, received your message and will contact you.',
    '',
    'This message is not a loan application and is not a commitment to lend. Please do not reply with your Social Security number, bank account numbers, or other sensitive details.',
    '',
    'Questions? Call 702-497-6370.',
    '',
    'Nick Flores, Division Director, NMLS #422150',
    'SunnyHill Financial, NMLS #1708856',
    'Equal Housing Opportunity',
  ].join('\n');
  const html = '<div style="font-family:Arial,sans-serif;font-size:16px;line-height:1.6;color:#2E2E2E">' +
    `<p>Hi ${esc(firstName)},</p>` +
    '<p>Thanks for reaching out. Nick Flores, Division Director at SunnyHill Financial (NMLS #422150), or someone on his team, received your message and will contact you.</p>' +
    '<p>This message is not a loan application and is not a commitment to lend. Please do not reply with your Social Security number, bank account numbers, or other sensitive details.</p>' +
    '<p>Questions? Call <a href="tel:+17024976370">702-497-6370</a>.</p>' +
    '<p style="font-size:14px;color:#5F5F5F">Nick Flores, Division Director, NMLS #422150<br>SunnyHill Financial, NMLS #1708856<br>Equal Housing Opportunity</p></div>';
  return { text, html };
}

// Best-effort per-instance rate limit (serverless instances are not shared).
const hits = new Map();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_HITS = 5;
function rateLimited(ip) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 1000) hits.clear();
  return recent.length > MAX_HITS;
}

const send = (res, status, body) => {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(body));
};

async function readBody(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  if (typeof req.body === 'string') return JSON.parse(req.body);
  const chunks = [];
  let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    if (size > 20_000) throw new Error('too large');
    chunks.push(chunk);
  }
  return JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}');
}

export function validate(input) {
  // "Get updates" signup in the footer: an email address only, lead_type "updates". No name, phone or goal is asked for.
  if (input.lead_type === 'updates') {
    const email = clean(input.email, 150);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { error: 'Please enter a valid email address.' };
    if (input.consent !== true) return { error: 'Consent is required.' };
    return { value: { name: '', email, phone: '', state: '', goal: 'Updates', timeline: '', preferredContactTime: '', note: '', leadType: 'updates' } };
  }
  const name = clean(input.name, 100);
  const email = clean(input.email, 150);
  const phone = clean(input.phone, 30);
  const state = clean(input.state || input.location, 80);
  const goal = clean(input.goal, 60);
  const timeline = clean(input.timeline, 80);
  const preferredContactTime = clean(input.preferredContactTime, 60);
  const note = String(input.note ?? '').replace(/\r/g, '').trim().slice(0, 1000);

  if (name.length < 2) return { error: 'Please enter your name.' };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { error: 'Please enter a valid email address.' };
  const digits = phone.replace(/\D/g, '');
  if (digits.length < 10 || digits.length > 15) return { error: 'Please enter a valid phone number.' };
  if (state.length < 2) return { error: 'Please tell us the state, ZIP code or city.' };
  if (!GOALS.includes(goal)) return { error: 'Please choose a goal.' };
  // Consent must be a real, unchecked-by-default choice that the visitor made.
  if (input.consent !== true) return { error: 'Consent is required.' };

  // Never accept SSNs or similar sensitive data.
  if ([name, state, timeline, preferredContactTime, note].some((t) => SSN_LIKE.test(t) || SENSITIVE_WORDS.test(t))) {
    return { error: 'Please do not include Social Security numbers, dates of birth or financial account details.' };
  }
  // Home loan form or the commercial (LeyLine Lending) form (the updates signup is handled above). Anything else counts as residential.
  const leadType = input.lead_type === 'commercial' ? 'commercial' : 'residential';
  // The residential intake (/get-started): each answer is checked against its own option list and kept as its own field, by its label.
  const answers = {};
  if (leadType === 'residential' && input.answers && typeof input.answers === 'object') {
    for (const [key, ids] of Object.entries(ANSWER_OPTIONS)) {
      const v = input.answers[key];
      if (v === undefined || v === null || v === '') continue;
      if (!ids.includes(v)) return { error: 'Please choose one of the listed answers.' };
      answers[key] = labelOf(key, v);
    }
    if (input.answers.zip !== undefined && input.answers.zip !== '') {
      if (!validZip(input.answers.zip)) return { error: 'Please enter a 5-digit zip code.' };
      answers.zip = String(input.answers.zip).trim();
    }
    const firstName = clean(input.answers.firstName, 60);
    const lastName = clean(input.answers.lastName, 60);
    if (firstName) answers.firstName = firstName;
    if (lastName) answers.lastName = lastName;
    if ([firstName, lastName].some((t) => SSN_LIKE.test(t) || SENSITIVE_WORDS.test(t))) {
      return { error: 'Please do not include Social Security numbers, dates of birth or financial account details.' };
    }
  }
  return { value: { name, email, phone, state, goal, timeline, preferredContactTime, note, leadType, answers } };
}

// One structured record per lead. This is what every output receives.
export function buildRecord(value, input, now = new Date()) {
  const utm = input.utm && typeof input.utm === 'object' ? input.utm : {};
  return {
    lead_type: value.leadType,
    // The intake's answers, each as its own field (empty for the other forms).
    ...(value.answers || {}),
    name: value.name,
    phone: value.phone,
    email: value.email,
    goal: value.goal,
    state: value.state,
    timeline: value.timeline,
    preferredContactTime: value.preferredContactTime,
    note: value.note,
    source: SOURCE_LABEL,
    page: clean(input.page, 80) || 'unknown',
    pageUrl: clean(input.pageUrl, 300),
    utm_source: clean(utm.utm_source, 100),
    utm_medium: clean(utm.utm_medium, 100),
    utm_campaign: clean(utm.utm_campaign, 100),
    utm_term: clean(utm.utm_term, 100),
    utm_content: clean(utm.utm_content, 100),
    timestamp: now.toISOString(),
    consent: true,
    consentVersion: clean(input.consentVersion, 40) || 'unknown',
    consentText: clean(input.consentText, 600),
  };
}

// How each intake answer is named in the notification and the CRM note.
const INTAKE_LABELS = {
  zip: 'Zip code', loanType: 'Loan type', propertyType: 'Property type', creditScore: 'Credit score (self-estimate)', firstPurchase: 'First purchase',
  purchaseStage: 'Purchase stage', propertyUse: 'Property use', priceRange: 'Price range', downPayment: 'Down payment', rateType: 'Rate type',
  householdIncome: 'Household income', employment: 'Employment', bankruptcy: 'Bankruptcy, short sale or foreclosure (3 years)',
  proofOfIncome: 'Can show proof of income', realEstateAgent: 'Working with an agent', heardAbout: 'Heard about us', firstName: 'First name', lastName: 'Last name',
};

const modeOf = () => (process.env.LEADS_MODE === 'live' ? 'live' : 'mock');

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return send(res, 405, { error: 'Method not allowed.' });
  }

  const allowed = process.env.ALLOWED_ORIGIN;
  if (allowed && req.headers.origin && req.headers.origin !== allowed) return send(res, 403, { error: 'Forbidden.' });

  const ip = String(req.headers['x-forwarded-for'] || req.socket?.remoteAddress || 'unknown').split(',')[0].trim();
  if (rateLimited(ip)) return send(res, 429, { error: 'Too many requests. Please try again later.' });

  let input;
  try {
    input = await readBody(req);
  } catch {
    return send(res, 400, { error: 'Invalid request.' });
  }

  // Honeypot: pretend success so bots learn nothing.
  if (input.website) return send(res, 200, { ok: true });

  const { value, error } = validate(input);
  if (error) return send(res, 400, { error });
  const record = buildRecord(value, input);

  // Mock mode (the default): nothing leaves the server. DEMO_MODE=1 is the older name for the same thing.
  if (modeOf() === 'mock' || process.env.DEMO_MODE === '1') return send(res, 200, { ok: true, mock: true, record });

  const sheetUrl = process.env.LEADS_SHEET_WEBHOOK_URL;
  const fubKey = process.env.FUB_API_KEY;
  const mailReady = Boolean(process.env.RESEND_API_KEY && process.env.LEAD_NOTIFY_TO && process.env.LEAD_EMAIL_FROM);
  if (!sheetUrl && !fubKey && !mailReady) {
    console.error('lead: LEADS_MODE=live but no output is configured');
    return send(res, 503, { error: 'Lead capture is not configured yet.' });
  }

  const [firstName, ...rest] = (record.name || 'Website subscriber').split(/\s+/);
  const message = [
    `Goal: ${record.goal}`,
    `State: ${record.state}`,
    record.timeline ? `Timeline: ${record.timeline}` : null,
    record.preferredContactTime ? `Best time to call: ${record.preferredContactTime}` : null,
    record.note ? `Note: ${record.note}` : null,
    ...Object.entries(value.answers || {}).map(([k, v]) => `${INTAKE_LABELS[k] || k}: ${v}`),
    `Consent to be contacted: yes (${record.consentVersion})`,
    `Submitted from: ${record.page}`,
  ].filter(Boolean).join('\n');

  const toSheet = async () => {
    // Same shape the old Apps Script endpoint took: one form field named "data" holding the JSON.
    const r = await fetch(sheetUrl, { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams({ data: JSON.stringify(record) }).toString() });
    if (!r.ok) throw new Error(`Sheet webhook responded ${r.status}`);
  };

  const toFub = async () => {
    const payload = {
      source: process.env.FUB_SOURCE || 'Website',
      system: process.env.FUB_SYSTEM || 'SunnyHill-NV-Website',
      type: 'Registration',
      message,
      pageUrl: record.pageUrl,
      person: {
        firstName,
        lastName: rest.join(' ') || undefined,
        emails: [{ value: record.email }],
        phones: record.phone ? [{ value: record.phone }] : undefined,
        tags: record.lead_type === 'updates' ? ['Website Updates Signup'] : ['Website Lead', record.goal],
      },
      campaign: {
        source: record.utm_source || undefined,
        medium: record.utm_medium || undefined,
        campaign: record.utm_campaign || undefined,
        term: record.utm_term || undefined,
        content: record.utm_content || undefined,
      },
    };
    const headers = { 'Content-Type': 'application/json', Authorization: `Basic ${Buffer.from(`${fubKey}:`).toString('base64')}`, 'X-System': payload.system };
    if (process.env.FUB_SYSTEM_KEY) headers['X-System-Key'] = process.env.FUB_SYSTEM_KEY;
    const r = await fetch(FUB_URL, { method: 'POST', headers, body: JSON.stringify(payload) });
    if (!r.ok) throw new Error(`Follow Up Boss responded ${r.status}`);
  };

  const notifyNick = async () => {
    const to = process.env.LEAD_NOTIFY_TO.split(',').map((x) => x.trim()).filter(Boolean);
    await sendMail({
      from: process.env.LEAD_EMAIL_FROM,
      to,
      replyTo: record.email,
      subject: record.lead_type === 'commercial'
        ? `New commercial inquiry: ${record.name} (${record.state})`
        : record.lead_type === 'updates' ? `New updates signup: ${record.email}` : `New website lead: ${record.name} (${record.goal}, ${record.state})`,
      text: [`Lead type: ${record.lead_type}`, `Name: ${record.name}`, `Phone: ${record.phone}`, `Email: ${record.email}`, message].join('\n'),
    });
  };

  // Never log the lead itself or any key. Log which output failed.
  const outputs = [
    ['sheet', sheetUrl, toSheet],
    ['follow up boss', fubKey, toFub],
    ['notification email', mailReady, notifyNick],
  ];
  const results = await Promise.allSettled(outputs.map(([, on, fn]) => (on ? fn() : Promise.reject(new Error('skipped')))));
  let delivered = 0;
  results.forEach((r, i) => {
    if (r.status === 'fulfilled') delivered++;
    else if (outputs[i][1]) console.error(`lead: ${outputs[i][0]} failed (${r.reason.message})`);
  });
  if (!delivered) return send(res, 502, { error: 'We could not send your message right now.' });

  // Confirmation to the lead: best effort, never blocks success. Updates signups get no confirmation email here.
  if (mailReady && record.lead_type !== 'updates') {
    try {
      const c = confirmationEmail(firstName);
      await sendMail({
        from: process.env.LEAD_EMAIL_FROM,
        to: record.email,
        replyTo: process.env.LEAD_REPLY_TO || process.env.LEAD_NOTIFY_TO.split(',')[0].trim(),
        subject: 'We received your message',
        text: c.text,
        html: c.html,
      });
    } catch (e) {
      console.error(`lead: confirmation email failed (${e.message})`);
    }
  }

  return send(res, 200, { ok: true });
}
