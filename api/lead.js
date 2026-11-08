// POST /api/lead: validates a short lead form and forwards it to Follow Up Boss.
// Runs as a Vercel serverless function (and through the Vite dev/preview plugin).
//
// Environment variables (never commit values):
//   FUB_API_KEY      required. Follow Up Boss API key.
//   FUB_SYSTEM       optional. X-System header (default "SunnyHill-NV-Website").
//   FUB_SYSTEM_KEY   optional. X-System-Key header, if FUB issued one.
//   FUB_SOURCE       optional. Lead source label (default "Website - Nick Flores Sr.").
//   ALLOWED_ORIGIN   optional. If set, requests with a different Origin are rejected.
//   RESEND_API_KEY   optional but recommended. Sends the two emails below through Resend (https://resend.com).
//   LEAD_NOTIFY_TO   where each new lead is emailed (Nick's inbox). Comma-separate for more than one.
//   LEAD_EMAIL_FROM  verified sender, e.g. "Nick Flores Sr. <leads@yourdomain.com>".
//   LEAD_REPLY_TO    optional reply-to for the confirmation email (defaults to LEAD_NOTIFY_TO).
//   Each lead is (1) sent to Follow Up Boss and (2) emailed to LEAD_NOTIFY_TO, then (3) the lead gets a
//   confirmation email. The request succeeds if at least one of (1) or (2) was delivered. If neither
//   is configured the endpoint returns 503, so leads are never silently dropped.
//   DEMO_MODE        set to "1" for demos: input is still validated (SSN-like text is still
//                    rejected) but nothing is sent to Follow Up Boss and success is returned.
//                    Without DEMO_MODE and without FUB_API_KEY the endpoint returns 503, so
//                    leads are never silently dropped.

const GOALS = ['Buy a home', 'Refinance my home', 'Access my equity', 'Buy an investment property', 'Not sure yet'];
const SSN_LIKE = /\b\d{3}[- ]?\d{2}[- ]?\d{4}\b/;
const SENSITIVE_WORDS = /\b(ssn|social security|card number|routing number|account number)\b/i;
const FUB_URL = 'https://api.followupboss.com/v1/events';
const RESEND_URL = 'https://api.resend.com/emails';

const esc = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

async function sendMail({ from, to, subject, text, html, replyTo }) {
  const r = await fetch(RESEND_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${process.env.RESEND_API_KEY}` },
    body: JSON.stringify({
      from, to: Array.isArray(to) ? to : [to], subject, text, html,
      ...(replyTo ? { reply_to: replyTo } : {}),
    }),
  });
  if (!r.ok) throw new Error(`Resend responded ${r.status}`);
}

// Confirmation copy needs compliance review (see COMPLIANCE-REVIEW.md).
function confirmationEmail(firstName) {
  const text = [
    `Hi ${firstName},`,
    '',
    'Thanks for reaching out. Nick Flores Sr., Division Director at SunnyHill Financial (NMLS #422150), received your message and will follow up.',
    '',
    'This message is not a loan application and is not a commitment to lend. Please do not reply with your Social Security number, bank account numbers, or other sensitive details.',
    '',
    'Questions? Call 702-497-6370.',
    '',
    'Nick Flores Sr., Division Director, NMLS #422150',
    'SunnyHill Financial, NMLS #1708856',
    'Equal Housing Opportunity',
  ].join('\n');
  const html = `<div style="font-family:Arial,sans-serif;font-size:16px;line-height:1.6;color:#17110E">` +
    `<p>Hi ${esc(firstName)},</p>` +
    `<p>Thanks for reaching out. Nick Flores Sr., Division Director at SunnyHill Financial (NMLS #422150), received your message and will follow up.</p>` +
    `<p>This message is not a loan application and is not a commitment to lend. Please do not reply with your Social Security number, bank account numbers, or other sensitive details.</p>` +
    `<p>Questions? Call <a href="tel:+17024976370">702-497-6370</a>.</p>` +
    `<p style="font-size:14px;color:#5E534B">Nick Flores Sr., Division Director, NMLS #422150<br>SunnyHill Financial, NMLS #1708856<br>Equal Housing Opportunity</p></div>`;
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

// eslint-disable-next-line no-control-regex -- control characters are stripped on purpose
const clean = (v, max) => String(v ?? '').replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, max);

export function validate(input) {
  const name = clean(input.name, 100);
  const email = clean(input.email, 150);
  const phone = clean(input.phone, 30);
  const location = clean(input.location, 80);
  const goal = clean(input.goal, 60);
  const note = String(input.note ?? '').replace(/\r/g, '').trim().slice(0, 1000);

  if (name.length < 2) return { error: 'Please enter your name.' };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { error: 'Please enter a valid email address.' };
  const digits = phone.replace(/\D/g, '');
  if (digits.length < 10 || digits.length > 15) return { error: 'Please enter a valid phone number.' };
  if (location.length < 2) return { error: 'Please enter a ZIP code or city.' };
  if (!GOALS.includes(goal)) return { error: 'Please choose a goal.' };
  if (input.consent !== true) return { error: 'Consent is required.' };

  // Never accept SSNs or similar sensitive data.
  if ([name, location, note].some((t) => SSN_LIKE.test(t) || SENSITIVE_WORDS.test(t))) {
    return { error: 'Please do not include Social Security numbers or financial account details.' };
  }
  return { value: { name, email, phone, digits, location, goal, note } };
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return send(res, 405, { error: 'Method not allowed.' });
  }

  const allowed = process.env.ALLOWED_ORIGIN;
  if (allowed && req.headers.origin && req.headers.origin !== allowed) {
    return send(res, 403, { error: 'Forbidden.' });
  }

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

  if (process.env.DEMO_MODE === '1') return send(res, 200, { ok: true, demo: true });

  const apiKey = process.env.FUB_API_KEY;
  const mailReady = Boolean(process.env.RESEND_API_KEY && process.env.LEAD_NOTIFY_TO && process.env.LEAD_EMAIL_FROM);
  if (!apiKey && !mailReady) {
    console.error('lead: neither Follow Up Boss nor email is configured');
    return send(res, 503, { error: 'Lead capture is not configured yet.' });
  }

  const [firstName, ...rest] = value.name.split(/\s+/);
  const utm = input.utm && typeof input.utm === 'object' ? input.utm : {};
  const source = process.env.FUB_SOURCE || 'Website - Nick Flores Sr.';
  const message = [
    `Goal: ${value.goal}`,
    `ZIP or city: ${value.location}`,
    value.note ? `Note: ${value.note}` : null,
    'Consent to be contacted: yes',
    `Submitted from: ${clean(input.page, 80) || 'unknown'}`,
  ].filter(Boolean).join('\n');

  const sendToFub = async () => {
    const payload = {
      source,
      system: process.env.FUB_SYSTEM || 'SunnyHill-NV-Website',
      type: 'Registration',
      message,
      pageUrl: clean(input.pageUrl, 300),
      person: {
        firstName,
        lastName: rest.join(' ') || undefined,
        emails: [{ value: value.email }],
        phones: [{ value: value.phone }],
        tags: ['Website Lead', value.goal],
      },
      campaign: {
        source: clean(utm.utm_source, 100) || undefined,
        medium: clean(utm.utm_medium, 100) || undefined,
        campaign: clean(utm.utm_campaign, 100) || undefined,
        term: clean(utm.utm_term, 100) || undefined,
        content: clean(utm.utm_content, 100) || undefined,
      },
    };
    const headers = {
      'Content-Type': 'application/json',
      Authorization: `Basic ${Buffer.from(`${apiKey}:`).toString('base64')}`,
      'X-System': payload.system,
    };
    if (process.env.FUB_SYSTEM_KEY) headers['X-System-Key'] = process.env.FUB_SYSTEM_KEY;
    const r = await fetch(FUB_URL, { method: 'POST', headers, body: JSON.stringify(payload) });
    if (!r.ok) throw new Error(`Follow Up Boss responded ${r.status}`);
  };

  const notifyNick = async () => {
    const to = process.env.LEAD_NOTIFY_TO.split(',').map((x) => x.trim()).filter(Boolean);
    await sendMail({
      from: process.env.LEAD_EMAIL_FROM,
      to,
      replyTo: value.email,
      subject: `New website lead: ${value.name} (${value.goal})`,
      text: [`Name: ${value.name}`, `Phone: ${value.phone}`, `Email: ${value.email}`, message].join('\n'),
    });
  };

  // Never log the lead itself or any key. Log which channel failed.
  const [fub, notify] = await Promise.allSettled([
    apiKey ? sendToFub() : Promise.reject(new Error('skipped')),
    mailReady ? notifyNick() : Promise.reject(new Error('skipped')),
  ]);
  if (apiKey && fub.status === 'rejected') console.error(`lead: ${fub.reason.message}`);
  if (mailReady && notify.status === 'rejected') console.error(`lead: notification email failed (${notify.reason.message})`);

  if (fub.status !== 'fulfilled' && notify.status !== 'fulfilled') {
    return send(res, 502, { error: 'We could not send your message right now.' });
  }

  // Confirmation to the lead: best effort, never blocks success.
  if (mailReady) {
    try {
      const c = confirmationEmail(firstName);
      await sendMail({
        from: process.env.LEAD_EMAIL_FROM,
        to: value.email,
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
