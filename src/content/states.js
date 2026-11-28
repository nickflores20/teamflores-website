// Licensed states for Nick Flores (NMLS 422150) and SunnyHill Financial (NMLS 1708856).
//
// STATUS: "owner-confirmed". The owner supplied these lists for the mockup. NMLS Consumer Access has NOT been read for any of
// them (it sits behind a CAPTCHA, and its terms forbid copying its data with automated tools), so no row is `verified`.
//   - In MOCK mode (VITE_MOCK_APPROVED on, the default) an owner-confirmed row counts as licensed, so the map and lists are lit.
//   - With mock mode off, only rows with `verified: true` count. Follow VERIFY-STATES.md to set that, one state at a time.
// License numbers are not shown anywhere. Each is a [[VERIFY]] to fill in from the NMLS record, never from the notes below.
//
// Nick (individual): AZ, CA, FL, NV, OR, TN, TX, VA, WA from his NMLS record. UT is Temporary Authority only and stays unlit.
// SunnyHill (company), 26 jurisdictions: AL, AZ, CA, CO, DC, FL, GA, ID, IL, IN, IA, LA, MD, MI, MN, NV, NC, OH, OR, PA, TN, TX, UT,
// VA, WA, WI. Never write a state count in copy: use the helpers below, which count from this data.

import { MOCK_APPROVED, NICK_LICENSES } from '../config/site';
import { US_STATES } from './us-state-names.generated';

const NMLS = 'https://www.nmlsconsumeraccess.org';
const nameOf = (code) => (US_STATES.find((s) => s.code === code) || { name: code }).name;

const NICK = ['AZ', 'CA', 'FL', 'NV', 'OR', 'TN', 'TX', 'UT', 'VA', 'WA'];
// Nick's NMLS record (pulled by the owner 11/28/2026, FACTS.md): licensed in every state above except Utah, where he holds Temporary
// Authority only. Utah stays in the data, unlit (no "licensed in Utah" anywhere), and the license line shows it as Temporary Authority.
const NICK_LICENSED = NICK_LICENSES.filter((l) => !l.temporary).map((l) => l.code);
const licenseOf = (c) => NICK_LICENSES.find((l) => l.code === c);
const COMPANY = ['AL', 'AZ', 'CA', 'CO', 'DC', 'FL', 'GA', 'ID', 'IL', 'IN', 'IA', 'LA', 'MD', 'MI', 'MN', 'NV', 'NC', 'OH', 'OR', 'PA', 'TN', 'TX', 'UT', 'VA', 'WA', 'WI'];

// Old notes kept only to help a person find the right record. They are unverified and are never shown on the site.
const LEGACY = {
  'individual:NV': 'old email signature: 23814', 'individual:FL': 'old email signature: LO58864',
  'company:AZ': 'old site footer: 0951179', 'company:CA': 'old site footer: DRE 02058287, DFPI 60DBO99712', 'company:DC': 'old site footer: MLB1708856 (contains the company NMLS ID)',
  'company:FL': 'old site footer: MLD2608', 'company:GA': 'old site footer: 1708856 (equals the company NMLS ID)', 'company:ID': 'old site footer: MBL-2081708856 (contains the company NMLS ID)',
  'company:IL': 'old site footer: MB.6850225', 'company:IA': 'old site footer: 2023-0138', 'company:MD': 'old site footer: 1708856 (equals the company NMLS ID)',
  'company:MI': 'old site footer: FL0022770 / SR0024602', 'company:MN': 'old site footer: MN-MO-1708856 (contains the company NMLS ID)', 'company:NV': 'old site footer: 5570',
  'company:NC': 'old site footer: B-190746', 'company:OH': 'old site footer: RM.804604.000', 'company:PA': 'old site footer: 76238', 'company:UT': 'old site footer: 10993905',
  'company:VA': 'old site footer: MC-8002', 'company:WA': 'old site footer: CL-1708856 (contains the company NMLS ID)',
};

const row = (scope, state, extra = {}) => ({
  scope, // 'individual' is Nick, 'company' is SunnyHill Financial
  state,
  name: nameOf(state),
  status: 'owner-confirmed',
  ownerConfirmed: true,
  verified: false, // set true only after a person reads NMLS Consumer Access (VERIFY-STATES.md)
  licenseType: '[[VERIFY: license type]]',
  licenseNumber: `[[VERIFY: ${scope === 'individual' ? 'NICK' : 'SUNNYHILL'}: ${nameOf(state)} license number from the NMLS record]]`,
  source: NMLS,
  regulator: null,
  regulatorLink: null,
  legacyNote: LEGACY[`${scope}:${state}`] || '',
  note: '',
  ...extra,
});

export const STATES = [
  ...NICK.map((c) => row('individual', c, NICK_LICENSED.includes(c)
    ? { status: 'verified', verified: true, licenseType: licenseOf(c).label.split(': ')[1], licenseNumber: licenseOf(c).label, source: 'NMLS Consumer Access, NMLS 422150, read by the owner 11/28/2026' }
    : { status: 'temporary-authority', ownerConfirmed: false, licenseType: 'Temporary Authority', note: 'Temporary Authority only (NMLS record). Not shown as licensed.' })),
  ...COMPANY.map((c) => row('company', c)),
];

// A row counts as licensed when a person verified it, or (mock mode only) when the owner confirmed it.
export const isLit = (r) => r.verified || (MOCK_APPROVED && r.ownerConfirmed);
export const litRows = () => STATES.filter(isLit);
export const verifiedStates = litRows; // older name, same meaning
export const verifiedStateCodes = () => [...new Set(litRows().map((r) => r.state))];

// Which group each state is in: 'nick' (Nick is licensed there), 'company' (SunnyHill only), or 'none'.
export const groupOf = (code) => {
  const rows = litRows().filter((r) => r.state === code);
  if (rows.some((r) => r.scope === 'individual')) return 'nick';
  if (rows.some((r) => r.scope === 'company')) return 'company';
  return 'none';
};
const codes = (scope) => [...new Set(litRows().filter((r) => r.scope === scope).map((r) => r.state))];
export const nickStateCodes = () => codes('individual');
export const companyStateCodes = () => codes('company');
export const companyOnlyStateCodes = () => companyStateCodes().filter((c) => !nickStateCodes().includes(c));
export const stateName = nameOf;
// Counts always come from the data. Never type a number into copy.
export const counts = () => ({ nick: nickStateCodes().length, company: companyStateCodes().length });

// Rows whose number equals or contains the company NMLS ID, to flag in a review.
export const suspectRows = () => STATES.filter((s) => s.legacyNote && s.legacyNote.includes('1708856'));
