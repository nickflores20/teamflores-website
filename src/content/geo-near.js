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
};
export function nearPage(state, city) {
  const key = NEAR[state] && NEAR[state][String(city || '').trim().toLowerCase()];
  return key ? PAGES[key] : null;
}
