// Single source of truth for facts, placeholders and launch flags.
// Anything wrapped in [[VERIFY ...]] is NOT confirmed. Do not publish it until the named person confirms it.
// See COMPLIANCE-REVIEW.md.

const env = import.meta.env || {};

// ── Launch flags ────────────────────────────────────────────────────────────
// SITE_LIVE is the one switch that lets search engines in. It is false unless the build sets SITE_LIVE=true. Never set it
// from code. When it is false every page is noindex and robots.txt disallows everything (see LAUNCH-CHECKLIST.md).
export const SITE_LIVE = env.SITE_LIVE === 'true' || env.VITE_SITE_LIVE === 'true';
export const ALLOW_INDEXING = SITE_LIVE;
// Mock mode shows the site the way it will look once everything is approved: no "pending" notes, owner-confirmed states lit on the
// map. It is ON unless VITE_MOCK_APPROVED=false. A live build with mock mode on fails (scripts/prerender.mjs). See MOCKUP-MODE.md.
export const MOCK_APPROVED = env.VITE_MOCK_APPROVED !== 'false';
// Draft banner: shown in dev only (npm run dev), never in a production build (2026-11-28). VITE_DRAFT_BANNER=false hides it in dev too.
export const DRAFT_BANNER = Boolean(env.DEV) && env.VITE_DRAFT_BANNER !== 'false';
// Photo slots (dashed boxes where real photos go) are hidden unless VITE_PHOTO_SLOTS=on. Every page must look finished without them.
export const PHOTO_SLOTS = env.VITE_PHOTO_SLOTS === 'on';
// The headshot (the one real photo) shows unless VITE_HEADSHOT=off.
export const SHOW_HEADSHOT = env.VITE_HEADSHOT !== 'off';
export const DRAFT_BANNER_TEXT = MOCK_APPROVED ? 'Draft mockup, not approved.' : 'DRAFT, pending company compliance approval';

// ── Confirmed facts (FACTS.md) ──────────────────────────────────────────────
export const OFFICER = {
  name: 'Nick Flores',
  contactName: 'Nick Flores',
  title: 'Division Director',
  nmls: '422150',
  phoneDisplay: '(702) 497-6370',
  phoneHref: 'tel:+17024976370',
  phoneE164: '+17024976370',
  email: 'Nick@sunnyhillfinancial.com',
  // Draft placeholder photo. Replace with a high-resolution photo of Nick Sr.
  photo: '/brand_assets/nick.webp',
};

// FACTS.md: SunnyHill Financial, Inc. is a mortgage broker, not a direct lender. Corporate office and phone from FACTS.md.
export const COMPANY = {
  name: 'SunnyHill Financial', legalName: 'SunnyHill Financial, Inc.', nmls: '1708856', kind: 'mortgage broker',
  address: '600 California St, Suite 12-032, San Francisco, CA 94108', phoneDisplay: '(510) 288-9800', phoneHref: 'tel:+15102889800',
};

// Nick's individual licenses, from his NMLS Consumer Access record for NMLS 422150 (pulled by the owner 11/28/2026, FACTS.md).
// One list: the footer license line, the Disclosures page and src/content/states.js all read it. Utah is Temporary Authority only.
export const LEGAL_NAME = 'Nicholas Bondoc Flores'; // "Nick Flores" is an approved other name on NMLS
export const NICK_LICENSES = [
  { code: 'AZ', state: 'Arizona', label: 'Arizona: Loan Originator License LO-2013475' },
  { code: 'CA', state: 'California', label: 'California (DFPI): Mortgage Loan Originator License CA-DOC422150' },
  { code: 'FL', state: 'Florida', label: 'Florida: Mortgage Loan Originator License LO58864' },
  { code: 'NV', state: 'Nevada', label: 'Nevada: Mortgage Loan Originator License NMLO-1201568' },
  { code: 'OR', state: 'Oregon', label: 'Oregon: Mortgage Loan Originator License, NMLS 422150' },
  { code: 'TN', state: 'Tennessee', label: 'Tennessee: Mortgage Loan Originator License 422150' },
  { code: 'TX', state: 'Texas', label: 'Texas (SML): Mortgage Loan Originator, NMLS 422150' },
  { code: 'VA', state: 'Virginia', label: 'Virginia: Mortgage Loan Originator License MLO-79932VA' },
  { code: 'WA', state: 'Washington', label: 'Washington: Mortgage Loan Originator License MLO-422150' },
  // [[VERIFY: COMPLIANCE: confirm Utah Temporary Authority is still active on NMLS before launch]]
  { code: 'UT', state: 'Utah', label: 'Utah (Division of Real Estate): Temporary Authority to operate, while the license application is reviewed', temporary: true },
];

// Texas consumer complaint notice, 7 TAC §80.200(b) (the regulation's wording). SunnyHill publishes its approved copy at TEXAS_NOTICE_URL.
export const TEXAS_NOTICE_URL = 'https://www.sunnyhillfinancial.com/texas-notice';
// SunnyHill Financial's main site: where a visitor outside Nick's states can find another SunnyHill loan officer.
export const SUNNYHILL_SITE = 'https://www.sunnyhillfinancial.com/';
// Nick's approved wording (2026-11-29). [[VERIFY: SUNNYHILL: confirm the rate wording]]
export const APPROACH = 'Our approach is simple: pursue the most competitive rates and fees available for each qualified scenario, provide transparent options, and execute reliably from application to closing.';
export const TEXAS_NOTICE = 'Consumers wishing to file a complaint against a company or a residential mortgage loan originator should complete and send a complaint form to the Texas Department of Savings and Mortgage Lending, 2601 North Lamar, Suite 201, Austin, Texas 78705. Complaint forms and instructions may be obtained from the department\'s website at www.sml.texas.gov. A toll-free consumer hotline is available at 1-877-276-5550. The department maintains a recovery fund to make payments of certain actual out of pocket damages sustained by borrowers caused by acts of licensed residential mortgage loan originators. A written application for reimbursement from the recovery fund must be filed with and investigated by the department prior to the payment of a claim. For more information about the recovery fund, please consult the department\'s website at www.sml.texas.gov.';
export const BRAND_NAME = 'SunnyHill Financial - Nick Flores';

// The office lives in src/config/office.js.

export const NMLS_CONSUMER_ACCESS = 'https://www.nmlsconsumeraccess.org';
export const ZILLOW_PROFILE = 'https://www.zillow.com/lender-profile/floresnick/';

export const FOOTER_DISCLOSURE = 'Not a commitment to lend. Subject to underwriting approval.';
export const EHO_STATEMENT = 'Equal Housing Opportunity';


// ── Domain ──────────────────────────────────────────────────────────────────
export const PLACEHOLDER_SITE_URL = 'https://PLACEHOLDER-DOMAIN.example';
// The site's address: https://www.teamfloreslending.com. www is the main version; Vercel's domain settings send the bare domain to it,
// so the code has no host redirect of its own (that would loop). VITE_SITE_URL overrides it.
export const PRODUCTION_SITE_URL = 'https://www.teamfloreslending.com';
export const SITE_URL = (env.VITE_SITE_URL || PRODUCTION_SITE_URL).replace(/\/$/, '');

// ── SunnyHill tools (FACTS.md). Env vars override them. ─────────────────────
export const SONAR_URLS = {
  startApplication: env.VITE_SONAR_START_APPLICATION_URL || 'https://sunnyhillfinancial.secure-clix.com/',
  // The SunnyHill price tool (FACTS.md). The site never shows rates; this button opens SunnyHill's own tool.
  checkPricing: env.VITE_SONAR_CHECK_PRICING_URL || 'https://sunnyhillfinancial.pos.yoursonar.com/rates?originator=nick%40sunnyhillfinancial.com',
};

// The consent text, the same on every form, and its version. Each lead record stores both, so what the visitor agreed to is on file.
// Change the text, change the version. Wording is a [[VERIFY]] for compliance. The checkbox is never checked by default.
export const CONSENT_VERSION = '2026-11-08-v1';
export const CONSENT_TEXT =
  `I agree that ${OFFICER.name} of ${COMPANY.name} may contact me by phone, text, or email about my inquiry, ` +
  'including with automated technology. Consent is not a condition of any purchase or loan. Message and data rates may apply.';
// Booking link. Empty until Nick gives a real one: set VITE_CALENDLY_URL. [[VERIFY]] is shown next to it in the pages that use it.
export const CALENDLY_URL = env.VITE_CALENDLY_URL || '';

// Public profiles used as schema sameAs. LinkedIn is added only when a real URL is given (VITE_LINKEDIN_URL).
export const LINKEDIN_URL = env.VITE_LINKEDIN_URL || '';
export const NMLS_PERSON_URL = 'https://www.nmlsconsumeraccess.org/EntityDetails.aspx/INDIVIDUAL/422150';
export const NMLS_COMPANY_URL = 'https://www.nmlsconsumeraccess.org/EntityDetails.aspx/COMPANY/1708856';

export const UTM = { source: 'website', medium: 'cta', campaign: 'nv-lead-gen' };

// The "Apply now" link, unchanged: SunnyHill's secure application page, with the campaign tag above added by src/lib/cta.js.
// [[VERIFY: SUNNYHILL: which application link and campaign tag to use for all states. The tag "nv-lead-gen" reads Nevada-only, and Zillow lists a
// different link (sunnyhillfinancial.pos.yoursonar.com). See OFFICE-VERIFY.md]]
export const APPLY_URL = SONAR_URLS.startApplication;

export const CTAS = {
  startApplication: { key: 'startApplication', label: 'Start Application', utmContent: 'start-application' },
  // The owner asked to keep this label exactly (2026-11-28).
  checkPricing: { key: 'checkPricing', label: 'Check Pricing', utmContent: 'check-pricing' },
};
