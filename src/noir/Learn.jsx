// /learn: a plain video hub. Each video is a poster drawn in code with a Play button; no player, no thumbnail and no request to YouTube happens
// until the visitor presses play, and then it is the privacy-enhanced domain (youtube-nocookie.com).
import { useEffect, useRef, useState } from 'react';
import Page, { Pending, PageHero, Band } from './Noir';
import { VIDEOS, VIDEO_SOURCE_PAGE, embedUrl, watchUrl } from '../content/videos';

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
  return (
    <Page>
      <PageHero
        crumbs={[{ label: 'Home', to: '/' }, { label: 'About', to: '/about' }, { label: 'Learn' }]}
        h1="Learn about home loans"
        lead="Short videos from SunnyHill Financial, with a plain summary of each. Watch one before you talk with Nick, or skip them and just ask."
        slug="learn"
      />
      <section className="n-section n-bg-white" aria-labelledby="h-videos">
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
      <Band slug="learn" heading="Questions about what you watched?" text="Send a short message. Nick will answer in plain words." />
    </Page>
  );
}
