// Client-only motion, loaded as its own chunk after the page is already readable.
// Budget (see DESIGN.md): hero line reveal then ridge draw (once, about 1.1s), house outline drawn by scroll, gentle Lenis scroll.
// Everything here moves transform, opacity or a stroke offset. Nothing moves a rate, a payment or a number.
// Only GSAP core is in this chunk. SplitText (home hero), ScrollTrigger (scroll-drawn house) and Lenis (mouse devices) load
// on demand, so a page that does not use them does not pay for them.
import gsap from 'gsap';

const html = document.documentElement;
let lenisStarted = false;
let ScrollTriggerRef = null;

async function loadScrollTrigger() {
  if (!ScrollTriggerRef) {
    const m = await import('gsap/ScrollTrigger');
    ScrollTriggerRef = m.ScrollTrigger;
    gsap.registerPlugin(ScrollTriggerRef);
  }
  return ScrollTriggerRef;
}

async function startLenis() {
  if (lenisStarted || window.matchMedia('(pointer: coarse)').matches) return; // touch scrolling is already smooth
  lenisStarted = true;
  const [{ default: Lenis }, ST] = await Promise.all([import('lenis'), loadScrollTrigger()]);
  const lenis = new Lenis({ lerp: 0.12, wheelMultiplier: 0.9, anchors: true });
  html.classList.add('lenis');
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  lenis.on('scroll', ST.update);
}

async function playHero(hero, alreadyShown) {
  const h1 = hero.querySelector('h1');
  const strokes = hero.querySelectorAll('.n-gsap-draw');
  // If the headline already showed (slow connection, the CSS fallback fired), leave the finished state alone.
  if (!h1 || alreadyShown) {
    if (h1) gsap.set(h1, { opacity: 1 });
    gsap.set(strokes, { strokeDashoffset: 0 });
    return;
  }
  let SplitText;
  try {
    ({ SplitText } = await import('gsap/SplitText'));
  } catch {
    gsap.set(h1, { opacity: 1 });
    gsap.set(strokes, { strokeDashoffset: 0 });
    return;
  }
  gsap.registerPlugin(SplitText);
  SplitText.create(h1, {
    type: 'lines',
    mask: 'lines',
    linesClass: 'n-line',
    autoSplit: true,
    onSplit(self) {
      gsap.set(h1, { opacity: 1 });
      return gsap.from(self.lines, { yPercent: 105, duration: 0.7, ease: 'power3.out', stagger: 0.12 });
    },
  });
  gsap.fromTo(strokes, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.6, ease: 'power2.out', delay: 0.5, stagger: 0.2 });
}

async function houseOnScroll(el) {
  const strokes = el.querySelectorAll('.n-gsap-draw');
  let ST;
  try { ST = await loadScrollTrigger(); } catch { gsap.set(strokes, { strokeDashoffset: 0 }); return; }
  gsap.timeline({ scrollTrigger: { trigger: el.closest('section') || el, start: 'top 65%', end: 'bottom 70%', scrub: 0.6 } })
    .fromTo(strokes, { strokeDashoffset: 1 }, { strokeDashoffset: 0, ease: 'none', duration: 1, stagger: 0.18 });
  ST.refresh();
}

// Called by <Page> after every route change. Returns a cleanup.
export function run(root) {
  let gone = false;
  const observers = [];
  const mm = gsap.matchMedia();
  const hero = root.querySelector('[data-hero]');
  const houses = root.querySelectorAll('[data-house]');
  // Read this before the fallback class goes away: has the fallback already shown the headline?
  const heroH1 = hero && hero.querySelector('h1');
  const alreadyShown = !!heroH1 && parseFloat(getComputedStyle(heroH1).opacity) > 0.99;
  html.classList.add('anim-gsap'); // the CSS fallback for the hidden start states is no longer needed
  mm.add('(prefers-reduced-motion: no-preference)', () => {
    // Hero first, with nothing else in the way.
    if (hero) playHero(hero, alreadyShown);
    // Nothing below loads until it is needed: smooth scroll on the first wheel turn, the house when it is about to be seen.
    window.addEventListener('wheel', startLenis, { once: true, passive: true });
    if ('IntersectionObserver' in window) {
      houses.forEach((el) => {
        const io = new IntersectionObserver((entries) => {
          if (entries.some((e) => e.isIntersecting)) { io.disconnect(); if (!gone) houseOnScroll(el); }
        }, { rootMargin: '800px 0px' });
        io.observe(el);
        observers.push(io);
      });
    } else houses.forEach(houseOnScroll);
  });
  return () => { gone = true; observers.forEach((o) => o.disconnect()); window.removeEventListener('wheel', startLenis); mm.revert(); if (ScrollTriggerRef) ScrollTriggerRef.getAll().forEach((t) => t.kill()); };
}
