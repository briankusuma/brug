import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { $$, prefersReducedMotion } from '../utils/dom.js';

gsap.registerPlugin(ScrollTrigger);

function splitWords(el) {
  el.innerHTML = el.textContent
    .trim()
    .split(/\s+/)
    .map((w) => `<span class="split__word"><span class="split__inner">${w}</span></span>`)
    .join(' ');
  return $$('.split__inner', el);
}

export function initAnimations() {
  if (prefersReducedMotion()) return;

  $$('[data-anim="split"]').forEach((el) => {
    gsap.from(splitWords(el), {
      yPercent: 110,
      duration: 1,
      ease: 'power4.out',
      stagger: 0.06,
    });
  });

  $$('[data-anim="fade-up"]').forEach((el) => {
    gsap.from(el, {
      y: 40,
      autoAlpha: 0,
      duration: 0.9,
      ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 85%' },
    });
  });
}
