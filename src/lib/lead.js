// One way to send every form to /api/lead (home loan form, Get started, the commercial form, the footer signup).
// Never lose a lead silently: if the lead outputs are not set up (mock mode, or live with nothing configured), or the server or network fails,
// the visitor is told to call or email Nick instead of being told the message was sent. Only a real delivery counts as "sent".
export const LEAD_FALLBACK = 'Thanks. Please call Nick at 702-497-6370 or email Nick@sunnyhillfinancial.com.';

export async function postLead(body) {
  try {
    const res = await fetch('/api/lead', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    const json = await res.json().catch(() => ({}));
    if (res.ok && !json.mock && !json.demo) return { kind: 'sent' };
    // 200 in mock mode, 503 when live with no output, 502 when every output failed, 404 when the function is missing: not delivered.
    if (res.ok || res.status >= 500 || res.status === 404) return { kind: 'fallback' };
    return { kind: 'error', message: json.error || 'Something went wrong.' };
  } catch {
    return { kind: 'fallback' };
  }
}
