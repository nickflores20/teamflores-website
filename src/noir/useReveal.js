// Tiny "play once when it scrolls into view" helper for the Home animations (about 0.4 KB, no library).
// The page is complete without it: the HTML and the first paint show every drawing in its FINISHED state. After the page loads, anything that is
// still below the fold is "armed" (set to its start state with a class), and the class "is-in" plays it once when it comes into view.
// Reduced motion, or no IntersectionObserver: nothing is armed, so the finished state just stays. Classes are added straight to the element
// (not through React state) so nothing re-renders.
import { useEffect } from 'react';

export function useReveal(ref, { each = false, threshold = 0.35 } = {}) {
  useEffect(() => {
    const root = ref.current;
    if (!root) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return undefined;
    const targets = each ? [...root.children] : [root];
    const armed = targets.filter((el) => el.getBoundingClientRect().top > window.innerHeight * 0.9);
    armed.forEach((el, i) => { el.classList.add('is-armed'); el.style.setProperty('--i', String(i)); });
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
    }, { threshold });
    armed.forEach((el) => io.observe(el));
    return () => {
      io.disconnect();
      armed.forEach((el) => { el.classList.remove('is-armed', 'is-in'); el.style.removeProperty('--i'); });
    };
  }, [ref, each, threshold]);
}

// Home: each section's content fades up 16px once as it scrolls in. Sections already on screen at load are left alone, and under reduced
// motion nothing is armed, so the finished page is what shows. Classes only, no React state.
export function useSectionReveal() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return undefined;
    const targets = [...document.querySelectorAll('main > .n-section > .n-wrap')].filter((el) => el.getBoundingClientRect().top > window.innerHeight * 0.85);
    targets.forEach((el) => el.classList.add('n-fade', 'is-armed'));
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
    }, { threshold: 0.08 });
    targets.forEach((el) => io.observe(el));
    return () => {
      io.disconnect();
      targets.forEach((el) => el.classList.remove('n-fade', 'is-armed', 'is-in'));
    };
  }, []);
}
