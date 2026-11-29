// /learn: the Learn center. Article cards by category (src/content/learn.js), then the SunnyHill videos. Each video is a poster drawn in code
// with a Play button; no player, no thumbnail and no request to YouTube happens until the visitor presses play, and then it is the
// privacy-enhanced domain (youtube-nocookie.com). /learn/<slug> is one article, with Article schema (src/lib/seo.js).
import { Fragment, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Page, { Pending, PageHero, Band, rich } from './Noir';
import { VIDEOS, VIDEO_SOURCE_PAGE, embedUrl, watchUrl } from '../content/videos';
import { LEARN, LEARN_ORDER, LEARN_CATEGORIES, learnPath, readMinutes } from '../content/learn';
import { CALCS, calcPath } from '../content/calculators';
import { OFFICER } from '../config/site';

const catName = (k) => (LEARN_CATEGORIES.find(([c]) => c === k) || [k, k])[1];

// Three article cards: title, one line, read time. Used under every loan page and calculator page, and on the hub.
export function ArticleCards({ slugs, headingLevel = 'h3' }) {
  const H = headingLevel;
  return (
    <ul className="r-acards">
      {slugs.filter((x) => LEARN[x]).map((x) => (
        <li key={x}>
          <Link className="r-acard" to={learnPath(x)}>
            <span className="r-acard__cat">{catName(LEARN[x].category)}</span>
            <H className="r-acard__t">{LEARN[x].title}</H>
            <span className="r-acard__line">{LEARN[x].line}</span>
            <span className="r-acard__time">{readMinutes(x)}-minute read</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function RelatedArticles({ slugs }) {
  if (!slugs || !slugs.length) return null;
  return (
    <section className="n-section r-sec r-sec--gray" aria-labelledby="h-related">
      <div className="n-wrap">
        <h2 id="h-related">Related articles</h2>
        <ArticleCards slugs={slugs.slice(0, 3)} />
      </div>
    </section>
  );
}

export function VideoFacade({ video }) {
  const [on, setOn] = useState(false);
  const frame = useRef(null);
  useEffect(() => { if (on && frame.current) frame.current.focus(); }, [on]);
  if (on) {
    return (
      <div className="n-video">
        <iframe ref={frame} src={embedUrl(video)} title={`${video.shown}, a SunnyHill Financial video on YouTube`} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />
      </div>
    );
  }
  return (
    <button type="button" className="n-video n-video--poster" onClick={() => setOn(true)} >
      <svg className="n-video__art" viewBox="0 0 320 180" aria-hidden="true" focusable="false" preserveAspectRatio="xMidYMid slice">
        <circle cx="268" cy="44" r="16" fill="#FAC03B" />
        <path d="M0 138 C 80 116, 210 114, 320 132 L 320 180 L 0 180 Z" fill="#1E771E" />
      </svg>
      <span className="n-video__play" aria-hidden="true"><svg viewBox="0 0 24 24" focusable="false"><path d="M8 5.5v13l11-6.5z" /></svg></span>
      {/* The button's name is its visible text, with the action and where it goes added for screen readers. */}
      <span className="n-video__t"><span className="n-sr">Play video: </span>{video.shown}<small>Posted {video.uploaded.slice(0, 4)}. {video.length}</small><span className="n-sr"> Opens a YouTube player.</span></span>
    </button>
  );
}

export function VideoCard({ video, level = 'h2' }) {
  const H = level;
  return (
    <article className="n-vcard">
      <VideoFacade video={video} />
      <p className="n-vcard__topic">{video.topic}</p>
      <H className="n-vcard__h">{video.shown}</H>
      <p>{video.summary}</p>
      <p className="n-note">
        Posted by SunnyHill Financial on YouTube, {video.postedLabel}. {video.length}.{' '}
        <a className="n-link" href={watchUrl(video)} target="_blank" rel="noopener noreferrer">Watch on YouTube</a>
      </p>
    </article>
  );
}

export function LearnPage() {
  const [cat, setCat] = useState('all');
  const shown = LEARN_ORDER.filter((x) => cat === 'all' || LEARN[x].category === cat);
  return (
    <Page>
      <PageHero
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Learn' }]}
        h1="Learn about home loans"
        lead="Plain-language guides to buying, refinancing and home equity, plus short videos from SunnyHill Financial. Read one before you talk with Nick, or skip them and just ask."
      />
      <section className="n-section r-sec" aria-labelledby="h-articles">
        <div className="n-wrap">
          <h2 id="h-articles">Guides</h2>
          <div className="r-tabs" role="group" aria-label="Filter guides by topic">
            <button type="button" aria-pressed={cat === 'all'} onClick={() => setCat('all')}>All</button>
            {LEARN_CATEGORIES.map(([k, l]) => <button key={k} type="button" aria-pressed={cat === k} onClick={() => setCat(k)}>{l}</button>)}
          </div>
          {shown.length ? <ArticleCards slugs={shown} /> : <p className="n-note r-empty">More guides on this topic are on the way. Until then, <Link className="n-link" to="/contact">ask Nick</Link>.</p>}
        </div>
      </section>
      <section className="n-section r-sec r-sec--gray" aria-labelledby="h-videos">
        <div className="n-wrap">
          <h2 id="h-videos">Videos from SunnyHill Financial</h2>
          <p className="n-note" style={{ marginTop: 12, maxWidth: '36em' }}>
            These are from the company&apos;s own YouTube channel, which is where its{' '}
            <a className="n-link" href={VIDEO_SOURCE_PAGE} target="_blank" rel="noopener noreferrer">learning center</a> keeps them. They were posted in 2018, so they may not
            match today&apos;s programs. Nothing in a video is a rate, an offer or a commitment to lend.{' '}
            <Pending>COMPLIANCE: VIDEOS: have compliance watch all five videos, confirm each can be shown, and say if any should come down because the program is not offered or the wording is out of date (the Doc Less and High Balance videos in particular)</Pending>
          </p>
          <div className="n-vgrid">
            {VIDEOS.map((v) => <VideoCard key={v.id} video={v} />)}
          </div>
          <p className="n-note" style={{ marginTop: 28 }}>
            Pressing play loads a YouTube player in its privacy-enhanced mode. Nothing from YouTube loads before that.{' '}
            <Pending>COMPLIANCE: VIDEOS: confirm the line about YouTube loading only on play, and add it to the privacy page if wanted</Pending>
          </p>
        </div>
      </section>
      <Band slug="learn" heading="Questions about what you read or watched?" text="Send a short message. Nick will answer in plain words." />
    </Page>
  );
}

const Blocks = ({ blocks }) => blocks.map((b, i) => {
  if (typeof b === 'string') return <p key={i}>{rich(b)}</p>;
  if (b.list) return <ul key={i} className="n-list">{b.list.map((x, j) => <li key={j}>{rich(x)}</li>)}</ul>;
  return null;
});

export function LearnArticle({ slug }) {
  const a = LEARN[slug];
  const calc = CALCS[a.calc];
  // The article's own calculator list first (calculators.js), then the rest in order.
  const related = [...calc.articles, ...LEARN_ORDER].filter((x, i, all) => x !== slug && all.indexOf(x) === i).slice(0, 3);
  return (
    <Page>
      <PageHero
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Learn', to: '/learn' }, { label: a.title }]}
        h1={a.title}
        lead={a.line}
      />
      <section className="n-section r-sec r-sec--article">
        <div className="n-wrap r-article">
          <article>
            <p className="n-byline">By {OFFICER.name}, {OFFICER.title}, NMLS {OFFICER.nmls}. {catName(a.category)}. {readMinutes(slug)}-minute read.</p>
            {a.sections.map((s) => (
              <Fragment key={s.h}>
                <h2>{s.h}</h2>
                <Blocks blocks={s.blocks} />
              </Fragment>
            ))}
            <p className="n-note n-disclaimer">General education, not advice for your situation. Not an offer or a commitment to lend. Programs and rules change.</p>
          </article>
          <aside className="r-aside" aria-label="Next steps">
            <h2 className="r-aside__h">Try the numbers</h2>
            <p><Link className="n-link" to={calcPath(a.calc)}>{calc.name}</Link>: {calc.line}</p>
            <h2 className="r-aside__h">Read the loan page</h2>
            <p><Link className="n-link" to={a.loan[0]}>{a.loan[1]}</Link></p>
            <p><Link className="r-btn r-btn--primary" to="/contact">Talk to Nick</Link></p>
          </aside>
        </div>
      </section>
      <RelatedArticles slugs={related} />
      <Band slug={`learn-${slug}`} />
    </Page>
  );
}
