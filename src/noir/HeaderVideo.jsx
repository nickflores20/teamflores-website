// A looping neighborhood video for a page header. The poster (an AVIF with a JPG fallback, a clean frame from the video) is what loads first and is the
// largest image on the page. The video is added only after the browser is idle, only on screens 768px or wider, never under prefers-reduced-motion,
// never when the visitor has Data Saver on, and never while "Pause motion" is on. It is muted, plays inline, loops, has preload="none", and is paused
// whenever it is off screen, the tab is hidden, or the ambient manager has given its moving slots to something else (src/lib/ambient.js).
import { useEffect, useRef, useState } from 'react';
import manifest from '../content/video.json';
import { registerAmbient, useMotionPaused } from '../lib/ambient';
import { oversize } from './stock';

const POSTER_W = [640, 960, 1280];
const SIZES = oversize('(min-width: 1024px) 560px, 100vw');

const allowed = () => {
  if (typeof window === 'undefined') return false;
  if (!window.matchMedia('(min-width: 768px)').matches) return false;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  const c = navigator.connection;
  return !(c && c.saveData);
};

export default function HeaderVideo({ slot, className = '' }) {
  const m = manifest[slot];
  const box = useRef(null);
  const vid = useRef(null);
  const [mount, setMount] = useState(false);
  const [shown, setShown] = useState(false);
  const paused = useMotionPaused();

  // After idle, and only if allowed, put the video element in the page.
  useEffect(() => {
    if (!m || paused || mount || !allowed()) return undefined;
    const go = () => { if (allowed()) setMount(true); };
    const ric = window.requestIdleCallback;
    const id = ric ? ric(go, { timeout: 4000 }) : setTimeout(go, 1500);
    return () => { if (ric) window.cancelIdleCallback(id); else clearTimeout(id); };
  }, [m, paused, mount]);

  // Play only while the manager says this element may move.
  useEffect(() => {
    const el = box.current;
    if (!el || !m) return undefined;
    return registerAmbient(el, {
      id: 'header-video',
      priority: 6,
      cb: (on) => {
        const v = vid.current;
        if (!v) return;
        if (on) { const p = v.play(); if (p && p.catch) p.catch(() => {}); } else v.pause();
      },
    });
  }, [m]);

  // If the video was added while the element is already live, start it.
  useEffect(() => {
    const v = vid.current;
    if (mount && v && box.current && box.current.hasAttribute('data-live')) { const p = v.play(); if (p && p.catch) p.catch(() => {}); }
  }, [mount]);

  if (!m) return null;
  return (
    <div className={`n-vid${className ? ` ${className}` : ''}${shown ? ' is-playing' : ''}`} ref={box}>
      <picture>
        <source type="image/avif" srcSet={POSTER_W.map((w) => `/video/${slot}-poster-${w}.avif ${w}w`).join(', ')} sizes={SIZES} />
        <img src={`/video/${slot}-poster.jpg`} srcSet={POSTER_W.map((w) => `/video/${slot}-poster-${w}.jpg ${w}w`).join(', ')} sizes={SIZES} alt={m.alt} width={m.w} height={m.h} loading="eager" {...{ fetchpriority: 'high' }} />
      </picture>
      {mount && !paused && (
        <video ref={vid} muted playsInline loop preload="none" disablePictureInPicture aria-hidden="true" tabIndex={-1} poster={`/video/${slot}-poster.jpg`} onPlaying={() => setShown(true)}>
          <source src={`/video/${slot}.webm`} type="video/webm" />
          <source src={`/video/${slot}.mp4`} type="video/mp4" />
        </video>
      )}
    </div>
  );
}
