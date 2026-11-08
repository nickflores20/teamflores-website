// Client-only motion, loaded as its own chunk after the page is already readable.
// Budget (see DESIGN.md): hero line reveal then ridge draw (once, about 1.1s), house outline drawn by scroll, gentle Lenis scroll.
// Everything here moves transform, opacity or a stroke offset. Nothing moves a rate, a payment or a number.
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger, SplitText);

const html = document.documentElement;
let lenis;

function startLenis() {
  if (lenis || window.matchMedia('(pointer: coarse)').matches) return; // touch scrolling is already smooth
  lenis = new Lenis({ lerp: 0.12, wheelMultiplier: 0.9, anchors: true });
  html.classList.add('lenis');
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  lenis.on('scroll', ScrollTrigger.update);
}

function playHero(hero) {
  const h1 = hero.querySelector('h1');
  const fades = hero.querySelectorAll('[data-hero-fade]');
  const strokes = hero.querySelectorAll('.n-gsap-draw');
  // If the text already showed (slow connection, the CSS fallback fired), leave the finished state alone.
  if (!h1 || parseFloat(getComputedStyle(h1).opacity) > 0.99) {
    gsap.set([h1, ...fades].filter(Boolean), { opacity: 1 });
    gsap.set(strokes, { strokeDashoffset: 0 });
    return;
  }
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
  gsap.to(fades, { opacity: 1, duration: 0.4, ease: 'power2.out', delay: 0.45, stagger: 0.05 });
  gsap.fromTo(strokes, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.6, ease: 'power2.out', delay: 0.5, stagger: 0.2 });
}

function houseOnScroll(el) {
  const strokes = el.querySelectorAll('.n-gsap-draw');
  gsap.timeline({ scrollTrigger: { trigger: el.closest('section') || el, start: 'top 65%', end: 'bottom 70%', scrub: 0.6 } })
    .fromTo(strokes, { strokeDashoffset: 1 }, { strokeDashoffset: 0, ease: 'none', duration: 1, stagger: 0.18 });
}

// Called by <Page> after every route change. Returns a cleanup.
export function run(root) {
  startLenis();
  const mm = gsap.matchMedia();
  mm.add('(prefers-reduced-motion: no-preference)', () => {
    const hero = root.querySelector('[data-hero]');
    if (hero) playHero(hero);
    root.querySelectorAll('[data-house]').forEach(houseOnScroll);
  });
  html.classList.add('anim-gsap'); // the CSS fallback for the hidden start states is no longer needed
  document.fonts.ready.then(() => ScrollTrigger.refresh());
  return () => mm.revert();
}
