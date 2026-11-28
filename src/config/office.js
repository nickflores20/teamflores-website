// Nick's Henderson office. One place for every fact shown in the office card, the contact block, the footer and (only once confirmed) the schema.
// Anything not yet confirmed carries a [[VERIFY]] note next to it on the page (dev only, see MOCKUP-MODE.md) and is listed in OFFICE-VERIFY.md.
// The owner decided (11/28/2026) to show this office and use it in the LocalBusiness schema; the hours stay out of the schema until confirmed.
// Nick's local office: ONE value. Change it here, or set it to null to remove the address from every page, the footer and the schema.
// VERIFY BEFORE LAUNCH: confirm Henderson is a registered SunnyHill branch on NMLS.
export const OFFICE_ADDRESS = {
  street: '871 Coronado Center Drive',
  suite: 'Suite 200',
  city: 'Henderson',
  region: 'NV',
  zip: '89052',
};

export const OFFICE = {
  ...(OFFICE_ADDRESS || { city: 'Henderson', region: 'NV' }),
  hasAddress: Boolean(OFFICE_ADDRESS),
  // The old site said Office 230; the map listing shows Suite 200 only.
  officeNumber: '230',
  officeNumberVerify: 'NICK: confirm the office number (the old site said Office 230; the map listing shows Suite 200 only)',
  phoneDisplay: '(702) 497-6370',
  phoneHref: 'tel:+17024976370',
  hours: 'Monday to Friday, 9am to 6pm Pacific',
  hoursVerify: 'NICK: confirm the office hours (taken from the old site)',
  crossStreets: 'Near Coronado Center Dr and W Horizon Ridge Pkwy',
  // Empty until someone confirms it. The parking line only shows when it has text.
  parking: '',
  parkingVerify: 'NICK: where visitors park, and whether it is free',
  // The "by appointment" note only shows when this is true.
  byAppointment: false,
  byAppointmentVerify: 'NICK: is the office by appointment only?',
  confirmed: false,
  // Map point for the embedded map (OpenStreetMap), read from the address.
  lat: 36.0000832,
  lon: -115.1103773,
};

export const officeAddress = (withOffice = false) => `${OFFICE.street}, ${OFFICE.suite}${withOffice && OFFICE.officeNumber ? `, Office ${OFFICE.officeNumber}` : ''}, ${OFFICE.city}, ${OFFICE.region} ${OFFICE.zip}`;
const q = encodeURIComponent(`${OFFICE.street}, ${OFFICE.suite}, ${OFFICE.city}, ${OFFICE.region} ${OFFICE.zip}`);
export const MAP_LINKS = {
  googleDirections: `https://www.google.com/maps/dir/?api=1&destination=${q}`,
  appleDirections: `https://maps.apple.com/?daddr=${q}`,
  googleOpen: `https://www.google.com/maps/search/?api=1&query=${q}`,
};
const d = 0.006;
export const OSM_EMBED = `https://www.openstreetmap.org/export/embed.html?bbox=${OFFICE.lon - d}%2C${OFFICE.lat - d * 0.7}%2C${OFFICE.lon + d}%2C${OFFICE.lat + d * 0.7}&layer=mapnik&marker=${OFFICE.lat}%2C${OFFICE.lon}`;
