// Licensed states. Built only from NMLS Consumer Access for Nick Flores Sr., NMLS 422150.
//
// STATUS: NMLS Consumer Access could not be read automatically. It sits behind a CAPTCHA, and its terms forbid
// copying its data with automated tools. So NOTHING here is verified. Every row is `verified: false`.
// A person must look up NMLS 422150 on https://www.nmlsconsumeraccess.org and fill in each row by hand.
//
// A state page is built ONLY for a row with `verified: true`. Unverified states stay hidden and are listed in
// COMPLIANCE-REVIEW.md. Do not invent license numbers. Do not turn `verified` on without reading the NMLS record.
//
// Fields: scope (individual = Nick, company = SunnyHill Financial NMLS 1708856), state (code), name, licenseType,
// licenseNumber, status, source (official link), regulator, regulatorLink, verified, note.
// Numbers below are copied from old notes and from sunnyhillfinancial.com. Treat all of them as unverified.

const NMLS = 'https://www.nmlsconsumeraccess.org';
const row = (o) => ({ scope: 'company', licenseType: '[[VERIFY: license type]]', status: '[[VERIFY: status]]', source: NMLS, regulator: null, regulatorLink: null, verified: false, note: '', ...o });

export const STATES = [
  // ── Nick, individual (NMLS 422150) ──
  row({ scope: 'individual', state: 'NV', name: 'Nevada', licenseNumber: '23814', note: 'From Nick\'s old email signature. Unverified.' }),
  row({ scope: 'individual', state: 'FL', name: 'Florida', licenseNumber: 'LO58864', note: 'From Nick\'s old email signature. Unverified.' }),
  row({ scope: 'individual', state: 'AZ', name: 'Arizona', licenseNumber: null, note: 'Number unknown.' }),
  row({ scope: 'individual', state: 'CA', name: 'California', licenseNumber: null, note: 'The old note "CA-DBO 422150" is only Nick\'s NMLS ID. It is NOT a California license number. Do not show it as one.' }),

  // ── Company (SunnyHill Financial, NMLS 1708856), from the old site footer ──
  row({ state: 'AZ', name: 'Arizona', licenseNumber: '0951179' }),
  row({ state: 'CA', name: 'California (DRE)', licenseNumber: '02058287' }),
  row({ state: 'CA', name: 'California (DFPI)', licenseNumber: '60DBO99712' }),
  row({ state: 'DC', name: 'District of Columbia', licenseNumber: 'MLB1708856', note: 'Contains the company NMLS ID. May be real or a placeholder.' }),
  row({ state: 'FL', name: 'Florida', licenseNumber: 'MLD2608' }),
  row({ state: 'GA', name: 'Georgia', licenseNumber: '1708856', note: 'Equals the company NMLS ID. May be real or a placeholder. Old notes also say 71319.' }),
  row({ state: 'ID', name: 'Idaho', licenseNumber: 'MBL-2081708856', note: 'Contains the company NMLS ID. May be real or a placeholder.' }),
  row({ state: 'IL', name: 'Illinois', licenseNumber: 'MB.6850225' }),
  row({ state: 'IA', name: 'Iowa', licenseNumber: '2023-0138' }),
  row({ state: 'MD', name: 'Maryland', licenseNumber: '1708856', note: 'Equals the company NMLS ID. May be real or a placeholder.' }),
  row({ state: 'MI', name: 'Michigan', licenseNumber: 'FL0022770 / SR0024602' }),
  row({ state: 'MN', name: 'Minnesota', licenseNumber: 'MN-MO-1708856', note: 'Contains the company NMLS ID. May be real or a placeholder.' }),
  row({ state: 'NV', name: 'Nevada', licenseNumber: '5570' }),
  row({ state: 'NC', name: 'North Carolina', licenseNumber: 'B-190746' }),
  row({ state: 'OH', name: 'Ohio', licenseNumber: 'RM.804604.000' }),
  row({ state: 'PA', name: 'Pennsylvania', licenseNumber: '76238' }),
  row({ state: 'UT', name: 'Utah', licenseNumber: '10993905' }),
  row({ state: 'VA', name: 'Virginia', licenseNumber: 'MC-8002' }),
  row({ state: 'WA', name: 'Washington', licenseNumber: 'CL-1708856', note: 'Contains the company NMLS ID. May be real or a placeholder.' }),
  // Listed on SunnyHill's site as service areas with no license number on file:
  row({ state: 'AL', name: 'Alabama', licenseNumber: null, note: 'No number on file.' }),
  row({ state: 'CO', name: 'Colorado', licenseNumber: null, note: 'No number on file.' }),
  row({ state: 'OR', name: 'Oregon', licenseNumber: null, note: 'No number on file.' }),
  row({ state: 'TN', name: 'Tennessee', licenseNumber: null, note: 'No number on file.' }),
  row({ state: 'TX', name: 'Texas', licenseNumber: null, note: 'No number on file. Texas needs the complaint notice (7 TAC 80.200(b)).' }),
  row({ state: 'WI', name: 'Wisconsin', licenseNumber: null, note: 'No number on file.' }),
];

// Only verified rows may appear on the site. Today this is empty.
export const verifiedStates = () => STATES.filter((s) => s.verified);
export const verifiedStateCodes = () => [...new Set(verifiedStates().map((s) => s.state))];
// Rows whose number equals or contains the company NMLS ID (to flag in the review list).
export const suspectRows = () => STATES.filter((s) => s.licenseNumber && String(s.licenseNumber).includes('1708856'));
