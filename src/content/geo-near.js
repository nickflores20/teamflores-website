// "Popular near you": the city name the host reports, matched to the nearest city page (src/content/cities.js, all in Nevada).
// Unincorporated parts of the Las Vegas Valley (Paradise, Spring Valley, Enterprise and so on) go to the nearest page.
const PAGES = {
  henderson: ['/states/nevada/henderson', 'Henderson'],
  'las-vegas': ['/states/nevada/las-vegas', 'Las Vegas'],
  summerlin: ['/states/nevada/summerlin', 'Summerlin'],
  'north-las-vegas': ['/states/nevada/north-las-vegas', 'North Las Vegas'],
  reno: ['/states/nevada/reno', 'Reno'],
  'boulder-city': ['/states/nevada/boulder-city', 'Boulder City'],
};
const NEAR = {
  NV: {
    henderson: 'henderson', whitney: 'henderson', enterprise: 'henderson', 'green valley': 'henderson',
    'las vegas': 'las-vegas', paradise: 'las-vegas', 'spring valley': 'las-vegas', winchester: 'las-vegas', 'sunrise manor': 'las-vegas',
    summerlin: 'summerlin', 'summerlin south': 'summerlin',
    'north las vegas': 'north-las-vegas', 'nellis afb': 'north-las-vegas',
    reno: 'reno', sparks: 'reno', 'sun valley': 'reno',
    'boulder city': 'boulder-city',
  },
};
export function nearPage(state, city) {
  const key = NEAR[state] && NEAR[state][String(city || '').trim().toLowerCase()];
  return key ? PAGES[key] : null;
}
