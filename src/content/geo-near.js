// "Popular near you": the city name the host reports, matched to the nearest city page. Nevada pages are in cities.js; the other states'
// pages are in city-pages.js. Unincorporated places and small towns next to a city page go to that page.
import { CITY_PAGES, cityPath } from './city-pages';

const PAGES = {
  henderson: ['/states/nevada/henderson', 'Henderson'],
  'las-vegas': ['/states/nevada/las-vegas', 'Las Vegas'],
  summerlin: ['/states/nevada/summerlin', 'Summerlin'],
  'north-las-vegas': ['/states/nevada/north-las-vegas', 'North Las Vegas'],
  reno: ['/states/nevada/reno', 'Reno'],
  'boulder-city': ['/states/nevada/boulder-city', 'Boulder City'],
};
for (const [key, c] of Object.entries(CITY_PAGES)) PAGES[key] = [cityPath(key), c.name];

const NEAR = {
  NV: {
    henderson: 'henderson', whitney: 'henderson', enterprise: 'henderson', 'green valley': 'henderson',
    'las vegas': 'las-vegas', paradise: 'las-vegas', 'spring valley': 'las-vegas', winchester: 'las-vegas', 'sunrise manor': 'las-vegas',
    summerlin: 'summerlin', 'summerlin south': 'summerlin',
    'north las vegas': 'north-las-vegas', 'nellis afb': 'north-las-vegas',
    reno: 'reno', sparks: 'reno', 'sun valley': 'reno',
    'boulder city': 'boulder-city',
  },
  AZ: {
    phoenix: 'az-phoenix', glendale: 'az-phoenix', peoria: 'az-phoenix', avondale: 'az-phoenix', laveen: 'az-phoenix', 'sun city': 'az-phoenix',
    scottsdale: 'az-scottsdale', 'paradise valley': 'az-scottsdale', 'fountain hills': 'az-scottsdale', 'cave creek': 'az-scottsdale',
    mesa: 'az-mesa', tempe: 'az-mesa', 'apache junction': 'az-mesa',
    tucson: 'az-tucson', 'oro valley': 'az-tucson', marana: 'az-tucson', 'south tucson': 'az-tucson', vail: 'az-tucson', sahuarita: 'az-tucson', 'catalina foothills': 'az-tucson',
    chandler: 'az-chandler', 'sun lakes': 'az-chandler',
    gilbert: 'az-gilbert', 'queen creek': 'az-gilbert', 'san tan valley': 'az-gilbert',
  },
  CA: {
    'los angeles': 'ca-los-angeles', glendale: 'ca-los-angeles', burbank: 'ca-los-angeles', pasadena: 'ca-los-angeles', 'santa monica': 'ca-los-angeles', 'culver city': 'ca-los-angeles', inglewood: 'ca-los-angeles', 'beverly hills': 'ca-los-angeles', 'sherman oaks': 'ca-los-angeles', 'van nuys': 'ca-los-angeles', 'north hollywood': 'ca-los-angeles',
    'san diego': 'ca-san-diego', 'chula vista': 'ca-san-diego', 'la mesa': 'ca-san-diego', 'el cajon': 'ca-san-diego', 'national city': 'ca-san-diego', 'la jolla': 'ca-san-diego', coronado: 'ca-san-diego',
    'san francisco': 'ca-san-francisco', 'daly city': 'ca-san-francisco', 'south san francisco': 'ca-san-francisco', brisbane: 'ca-san-francisco',
    'san jose': 'ca-san-jose', 'santa clara': 'ca-san-jose', sunnyvale: 'ca-san-jose', campbell: 'ca-san-jose', milpitas: 'ca-san-jose', cupertino: 'ca-san-jose', 'los gatos': 'ca-san-jose',
    sacramento: 'ca-sacramento', 'west sacramento': 'ca-sacramento', 'elk grove': 'ca-sacramento', 'rancho cordova': 'ca-sacramento', 'citrus heights': 'ca-sacramento', carmichael: 'ca-sacramento',
    irvine: 'ca-irvine', tustin: 'ca-irvine', 'costa mesa': 'ca-irvine', 'newport beach': 'ca-irvine', 'lake forest': 'ca-irvine', 'santa ana': 'ca-irvine', 'laguna hills': 'ca-irvine',
  },
  FL: {
    miami: 'fl-miami', 'miami beach': 'fl-miami', 'coral gables': 'fl-miami', hialeah: 'fl-miami', kendall: 'fl-miami', doral: 'fl-miami', 'north miami': 'fl-miami',
    orlando: 'fl-orlando', 'winter park': 'fl-orlando', kissimmee: 'fl-orlando', 'winter garden': 'fl-orlando', apopka: 'fl-orlando', sanford: 'fl-orlando',
    tampa: 'fl-tampa', brandon: 'fl-tampa', 'st. petersburg': 'fl-tampa', 'saint petersburg': 'fl-tampa', clearwater: 'fl-tampa', riverview: 'fl-tampa', westchase: 'fl-tampa',
    jacksonville: 'fl-jacksonville', 'jacksonville beach': 'fl-jacksonville', 'orange park': 'fl-jacksonville', 'ponte vedra beach': 'fl-jacksonville', 'atlantic beach': 'fl-jacksonville',
    'fort lauderdale': 'fl-fort-lauderdale', hollywood: 'fl-fort-lauderdale', 'pompano beach': 'fl-fort-lauderdale', plantation: 'fl-fort-lauderdale', 'wilton manors': 'fl-fort-lauderdale', sunrise: 'fl-fort-lauderdale', davie: 'fl-fort-lauderdale',
  },
  TX: {
    houston: 'tx-houston', pasadena: 'tx-houston', 'sugar land': 'tx-houston', katy: 'tx-houston', pearland: 'tx-houston', 'the woodlands': 'tx-houston', humble: 'tx-houston', spring: 'tx-houston',
    dallas: 'tx-dallas', irving: 'tx-dallas', garland: 'tx-dallas', mesquite: 'tx-dallas', 'university park': 'tx-dallas', 'highland park': 'tx-dallas', 'grand prairie': 'tx-dallas',
    austin: 'tx-austin', 'round rock': 'tx-austin', 'cedar park': 'tx-austin', pflugerville: 'tx-austin', georgetown: 'tx-austin', 'west lake hills': 'tx-austin',
    'san antonio': 'tx-san-antonio', 'alamo heights': 'tx-san-antonio', 'new braunfels': 'tx-san-antonio', converse: 'tx-san-antonio', 'live oak': 'tx-san-antonio', helotes: 'tx-san-antonio',
    'fort worth': 'tx-fort-worth', arlington: 'tx-fort-worth', 'north richland hills': 'tx-fort-worth', keller: 'tx-fort-worth', benbrook: 'tx-fort-worth', 'haltom city': 'tx-fort-worth',
    plano: 'tx-plano', frisco: 'tx-plano', allen: 'tx-plano', richardson: 'tx-plano', mckinney: 'tx-plano', 'the colony': 'tx-plano', carrollton: 'tx-plano',
  },
  WA: {
    seattle: 'wa-seattle', shoreline: 'wa-seattle', burien: 'wa-seattle', 'white center': 'wa-seattle', tukwila: 'wa-seattle', 'lake forest park': 'wa-seattle',
    bellevue: 'wa-bellevue', redmond: 'wa-bellevue', kirkland: 'wa-bellevue', 'mercer island': 'wa-bellevue', issaquah: 'wa-bellevue', sammamish: 'wa-bellevue', newcastle: 'wa-bellevue',
    tacoma: 'wa-tacoma', lakewood: 'wa-tacoma', 'university place': 'wa-tacoma', ruston: 'wa-tacoma', fife: 'wa-tacoma', puyallup: 'wa-tacoma', 'gig harbor': 'wa-tacoma',
    spokane: 'wa-spokane', 'spokane valley': 'wa-spokane', 'liberty lake': 'wa-spokane', 'airway heights': 'wa-spokane', cheney: 'wa-spokane', mead: 'wa-spokane',
    vancouver: 'wa-vancouver', camas: 'wa-vancouver', washougal: 'wa-vancouver', 'battle ground': 'wa-vancouver', 'salmon creek': 'wa-vancouver', 'hazel dell': 'wa-vancouver', orchards: 'wa-vancouver', ridgefield: 'wa-vancouver',
  },
  OR: {
    portland: 'or-portland', gresham: 'or-portland', beaverton: 'or-portland', 'lake oswego': 'or-portland', milwaukie: 'or-portland', tigard: 'or-portland', 'happy valley': 'or-portland', hillsboro: 'or-portland',
    bend: 'or-bend', redmond: 'or-bend', sisters: 'or-bend', sunriver: 'or-bend', tumalo: 'or-bend', 'la pine': 'or-bend',
    salem: 'or-salem', keizer: 'or-salem', 'west salem': 'or-salem', monmouth: 'or-salem', independence: 'or-salem', turner: 'or-salem',
    eugene: 'or-eugene', springfield: 'or-eugene', 'junction city': 'or-eugene', creswell: 'or-eugene',
  },
  TN: {
    nashville: 'tn-nashville', antioch: 'tn-nashville', hermitage: 'tn-nashville', madison: 'tn-nashville', goodlettsville: 'tn-nashville', brentwood: 'tn-nashville', franklin: 'tn-nashville', 'mount juliet': 'tn-nashville', 'old hickory': 'tn-nashville',
    memphis: 'tn-memphis', germantown: 'tn-memphis', collierville: 'tn-memphis', bartlett: 'tn-memphis', cordova: 'tn-memphis', millington: 'tn-memphis', arlington: 'tn-memphis',
    knoxville: 'tn-knoxville', farragut: 'tn-knoxville', powell: 'tn-knoxville', maryville: 'tn-knoxville', 'oak ridge': 'tn-knoxville', alcoa: 'tn-knoxville',
    chattanooga: 'tn-chattanooga', 'east ridge': 'tn-chattanooga', 'red bank': 'tn-chattanooga', 'signal mountain': 'tn-chattanooga', hixson: 'tn-chattanooga', ooltewah: 'tn-chattanooga', 'lookout mountain': 'tn-chattanooga',
  },
  VA: {
    richmond: 'va-richmond', henrico: 'va-richmond', 'glen allen': 'va-richmond', midlothian: 'va-richmond', chesterfield: 'va-richmond', mechanicsville: 'va-richmond', 'short pump': 'va-richmond',
    'virginia beach': 'va-virginia-beach', chesapeake: 'va-virginia-beach',
    arlington: 'va-arlington', 'falls church': 'va-arlington', mclean: 'va-arlington',
    alexandria: 'va-alexandria', springfield: 'va-alexandria', annandale: 'va-alexandria', franconia: 'va-alexandria',
    norfolk: 'va-norfolk', portsmouth: 'va-norfolk',
  },
};
export function nearPage(state, city) {
  const key = NEAR[state] && NEAR[state][String(city || '').trim().toLowerCase()];
  return key ? PAGES[key] : null;
}
