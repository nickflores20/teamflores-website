// Ambient motion manager. Every loop on the site (hero scene, headline cycle, how-it-works, reviews marquee, map ripple, header video) registers its
// element here. The manager decides which ones are allowed to move, then sets `data-live` on those elements. CSS only plays an ambient animation
// while its element has data-live; JS-driven loops (the headline, the steps) read the same flag through their callback.
//
// Rules it enforces, in one place:
//  - nothing moves under prefers-reduced-motion, while the visitor has pressed "Pause motion", or while the tab is hidden;
//  - an element only moves while it is on screen (IntersectionObserver);
//  - at most 2 things move at once: the visible ones are ranked by priority (lower number first) and only the first two are live;
//  - on phones only the items registered with `mobile: true` can move (the headline cycle, the reviews marquee, how it works).
// The Pause choice is remembered for the session. Nothing here touches numbers, rates or compliance text.
import { useSyncExternalStore } from 'react';

const KEY = 'n-motion-paused';
export const MAX_LIVE = 2;

let ready = false;
let paused = false;
let reduced = false;
let hidden = false;
let phone = false;
const items = new Map();
const subs = new Set();

const read = () => { try { return sessionStorage.getItem(KEY) === '1'; } catch { return false; } };
const write = (v) => { try { sessionStorage.setItem(KEY, v ? '1' : '0'); } catch { /* storage blocked: the choice just lasts until the page changes */ } };

function recompute() {
  if (typeof document === 'undefined') return;
  document.documentElement.dataset.motion = reduced ? 'reduced' : paused ? 'off' : 'on';
  const allowed = !paused && !reduced && !hidden;
  const visible = [...items.values()].filter((i) => i.visible && (!phone || i.mobile)).sort((a, b) => a.priority - b.priority);
  const live = new Set(allowed ? visible.slice(0, MAX_LIVE) : []);
  items.forEach((i) => {
    const on = live.has(i);
    if (i.live === on) return;
    i.live = on;
    i.el.toggleAttribute('data-live', on);
    if (i.cb) i.cb(on);
  });
  subs.forEach((f) => f());
}

function init() {
  if (ready || typeof window === 'undefined') return;
  ready = true;
  paused = read();
  const mqR = window.matchMedia('(prefers-reduced-motion: reduce)');
  const mqP = window.matchMedia('(max-width: 767px)');
  reduced = mqR.matches;
  phone = mqP.matches;
  hidden = document.hidden;
  mqR.addEventListener('change', (e) => { reduced = e.matches; recompute(); });
  mqP.addEventListener('change', (e) => { phone = e.matches; recompute(); });
  document.addEventListener('visibilitychange', () => { hidden = document.hidden; recompute(); });
  recompute();
}

// Registers one element. Returns the function that unregisters it. `cb(live)` is optional (for loops driven by script).
export function registerAmbient(el, { id, priority, mobile = false, cb }) {
  init();
  const item = { el, id, priority, mobile, cb, visible: false, live: false };
  items.set(el, item);
  el.setAttribute('data-ambient', id);
  let io;
  if ('IntersectionObserver' in window) {
    io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { item.visible = e.isIntersecting && e.intersectionRatio >= 0.2; });
      recompute();
    }, { threshold: [0, 0.2, 0.5, 1] });
    io.observe(el);
  }
  return () => {
    if (io) io.disconnect();
    items.delete(el);
    el.removeAttribute('data-live');
    el.removeAttribute('data-ambient');
    if (item.live && cb) cb(false);
    recompute();
  };
}

export function setMotionPaused(v) { init(); paused = Boolean(v); write(paused); recompute(); }
export const isMotionPaused = () => { init(); return paused; };
export const isReducedMotion = () => { init(); return reduced; };

const subscribe = (f) => { subs.add(f); return () => subs.delete(f); };
export function useMotionPaused() {
  return useSyncExternalStore(subscribe, () => { init(); return paused; }, () => false);
}
export function useReducedMotionFlag() {
  return useSyncExternalStore(subscribe, () => { init(); return reduced; }, () => false);
}
