// SunnyHill Financial's own videos, from https://www.sunnyhillfinancial.com/learning-center/videos (VIDEOS.md has the full record).
// All five are on the SunnyHill Financial YouTube channel. Titles, dates and lengths are YouTube's own. The two titles that end in "tmp" are
// shown without it (the real title is kept for the schema). Nothing here quotes a rate or a claim from a video: each summary is written from
// the title and description only. Every video carries a COMPLIANCE VIDEOS tag until compliance has watched it.
export const VIDEO_SOURCE_PAGE = 'https://www.sunnyhillfinancial.com/learning-center/videos';

export const VIDEOS = [
  {
    id: 'WzrtUa_Qlwc',
    title: 'Mortgage Broker vs Banks - SunnyHill Financial',
    shown: 'Mortgage broker vs banks',
    topic: 'Who lends',
    summary: 'SunnyHill Financial explains how it sees a mortgage broker compared with a bank.',
    uploaded: '2018-09-18',
    postedLabel: 'September 2018',
    iso: 'PT1M45S',
    length: '1:45',
  },
  {
    id: 'oNcClDcA4UA',
    title: 'SunnyHill Financial E Close Home Loan tmp',
    shown: 'E-closing a home loan',
    topic: 'Closing',
    summary: 'A short video about closing a home loan electronically with SunnyHill Financial.',
    uploaded: '2018-04-18',
    postedLabel: 'April 2018',
    iso: 'PT0M45S',
    length: '0:45',
  },
  {
    id: 'I-InqGsu_sQ',
    title: 'SunnyHill Financial Mortgage Home Loan tmp',
    shown: 'A SunnyHill Financial home loan',
    topic: 'Mortgage basics',
    summary: 'A one-minute introduction to a home loan with SunnyHill Financial.',
    uploaded: '2018-04-18',
    postedLabel: 'April 2018',
    iso: 'PT1M7S',
    length: '1:07',
  },
  {
    id: 'xR_jwYitxnw',
    title: 'SunnyHill Financial Doc Less Mortgage Home Loan tmp',
    shown: 'The "Doc Less" mortgage',
    topic: 'Loan types',
    summary: 'A short video about the "Doc Less" home loan SunnyHill Financial describes.',
    uploaded: '2018-04-18',
    postedLabel: 'April 2018',
    iso: 'PT0M32S',
    length: '0:32',
  },
  {
    id: 'z0aiyzKAZMs',
    title: 'SunnyHill Financial Mortgage High Balance Conforming Home Loan tmp',
    shown: 'High balance conforming home loans',
    topic: 'Loan types',
    summary: 'A short video about high balance conforming home loans from SunnyHill Financial.',
    uploaded: '2018-04-18',
    postedLabel: 'April 2018',
    iso: 'PT0M30S',
    length: '0:30',
  },
];

export const watchUrl = (v) => `https://www.youtube.com/watch?v=${v.id}`;
// youtube-nocookie.com is YouTube's privacy-enhanced domain. Nothing from it loads until a visitor presses play.
export const embedUrl = (v) => `https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0`;

// The three shown on Home. The two with product wording in them stay on /learn only.
export const HOME_VIDEO_IDS = ['WzrtUa_Qlwc', 'oNcClDcA4UA', 'I-InqGsu_sQ'];
