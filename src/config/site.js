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
// Draft banner is ON unless VITE_DRAFT_BANNER=false at build time.
export const DRAFT_BANNER = env.VITE_DRAFT_BANNER !== 'false';
// Photo slots (dashed boxes where real photos go) are hidden unless VITE_PHOTO_SLOTS=on. Every page must look finished without them.
export const PHOTO_SLOTS = env.VITE_PHOTO_SLOTS === 'on';
// The headshot (the one real photo) shows unless VITE_HEADSHOT=off.
export const SHOW_HEADSHOT = env.VITE_HEADSHOT !== 'off';
export const DRAFT_BANNER_TEXT = MOCK_APPROVED ? 'Draft mockup, not approved.' : 'DRAFT, pending company compliance approval';

// ── Confirmed facts (FACTS.md) ──────────────────────────────────────────────
export const OFFICER = {
  name: 'Nick Flores Sr.',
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

export const COMPANY = { name: 'SunnyHill Financial', legalName: 'SunnyHill Financial, Inc.', nmls: '1708856' };
export const BRAND_NAME = 'SunnyHill Financial - Nick Flores Sr.';

// Office, as given by Nick's team. Address and hours still need Nick's confirmation.
export const OFFICE = {
  line1: '871 Coronado Center Drive, Suite 200, Office 230',
  city: 'Henderson NV',
  verify: 'NICK: confirm the office address, suite and office number, and hours',
};

export const NMLS_CONSUMER_ACCESS = 'https://www.nmlsconsumeraccess.org';
export const ZILLOW_PROFILE = 'https://www.zillow.com/lender-profile/floresnick/';

// Cities used in schema while only these two are confirmed.
export const SERVICE_CITIES = [
  { name: 'Las Vegas', slug: 'las-vegas', county: 'Clark County' },
  { name: 'Henderson', slug: 'henderson', county: 'Clark County' },
];

export const FOOTER_DISCLOSURE = 'Not a commitment to lend. Subject to underwriting approval.';
export const EHO_STATEMENT = 'Equal Housing Opportunity';

export const isVerified = (value) => !String(value || '').includes('[[VERIFY');

// ── Domain ──────────────────────────────────────────────────────────────────
export const PLACEHOLDER_SITE_URL = 'https://PLACEHOLDER-DOMAIN.example';
export const SITE_URL = (env.VITE_SITE_URL || PLACEHOLDER_SITE_URL).replace(/\/$/, '');

// ── SunnyHill tools (FACTS.md). Env vars override them. ─────────────────────
export const SONAR_URLS = {
  checkPricing: env.VITE_SONAR_CHECK_PRICING_URL || 'https://sunnyhillfinancial.pos.yoursonar.com/rates?originator=nick%40sunnyhillfinancial.com',
  startApplication: env.VITE_SONAR_START_APPLICATION_URL || 'https://sunnyhillfinancial.secure-clix.com/',
  getPreApproved: env.VITE_SONAR_PRE_APPROVAL_URL || 'https://sunnyhillfinancial.secure-clix.com/',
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

export const CTAS = {
  checkPricing: { key: 'checkPricing', label: 'Check Pricing', utmContent: 'check-pricing' },
  startApplication: { key: 'startApplication', label: 'Start Application', utmContent: 'start-application' },
  getPreApproved: { key: 'getPreApproved', label: 'Get Pre-Approved', utmContent: 'get-pre-approved' },
};
