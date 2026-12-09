import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { $, $$, prefersReducedMotion } from '../utils/dom.js';

gsap.registerPlugin(ScrollTrigger);

const navOffset = () => -($('[data-nav]')?.offsetHeight ?? 0);

export function initSmoothScroll() {
  const lenis = prefersReducedMotion() ? null : new Lenis({ duration: 1.2, smoothWheel: true });

  if (lenis) {
    // Sinkronkan Lenis dengan GSAP ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
  }

  // Link anchor: scroll halus dengan offset setinggi nav
  $$('[data-scroll-to]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const hash = link.getAttribute('href');
      if (!hash?.startsWith('#')) return;
      const target = hash === '#top' ? 0 : $(hash);
      if (target === null) return;
      e.preventDefault();
      if (lenis) lenis.scrollTo(target, { offset: target === 0 ? 0 : navOffset() });
      else window.scrollTo({ top: target === 0 ? 0 : target.offsetTop + navOffset() });
    });
  });

  return lenis;
}
