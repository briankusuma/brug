import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { $, $$, prefersReducedMotion } from '../utils/dom.js';

gsap.registerPlugin(ScrollTrigger);

/** Pecah teks per kata, tetap mempertahankan <br>. */
function splitWords(el) {
  el.setAttribute('aria-label', el.textContent.replace(/\s+/g, ' ').trim());
  el.innerHTML = el.innerHTML
    .split(/<br\s*\/?>/i)
    .map((line) =>
      line
        .trim()
        .split(/\s+/)
        .filter(Boolean)
        .map((w) => `<span class="split__word" aria-hidden="true"><span class="split__inner">${w}</span></span>`)
        .join(' ')
    )
    .join('<br />');
  return $$('.split__inner', el);
}

function heroIntro() {
  const title = $('[data-anim="split"]');
  if (title) {
    gsap.from(splitWords(title), { yPercent: 110, duration: 1, ease: 'power4.out', stagger: 0.06, delay: 0.1 });
  }

  const media = $('[data-anim="hero-media"]');
  if (media) {
    gsap.from(media, { y: 80, autoAlpha: 0, duration: 1.3, ease: 'power3.out', delay: 0.4 });
    // Parallax halus saat scroll
    gsap.to($('.hero__image', media), {
      yPercent: -6,
      ease: 'none',
      scrollTrigger: { trigger: media, start: 'top 60%', end: 'bottom top', scrub: true },
    });
  }
}

function fadeUps() {
  $$('[data-anim="fade-up"]').forEach((el) => {
    gsap.from(el, {
      y: 40,
      autoAlpha: 0,
      duration: 0.9,
      ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 88%', once: true },
    });
  });
}

function privacyFlow() {
  const flow = $('[data-flow]');
  if (!flow) return;
  const tl = gsap.timeline({ scrollTrigger: { trigger: flow, start: 'top 75%', once: true } });
  tl.from(flow, { y: 40, autoAlpha: 0, duration: 0.8, ease: 'power3.out' })
    .from($$('[data-flow-item]', flow), { y: 16, autoAlpha: 0, duration: 0.5, ease: 'power2.out', stagger: 0.12 }, '-=0.4');
}

export function initAnimations() {
  if (prefersReducedMotion()) return;
  heroIntro();
  fadeUps();
  privacyFlow();
  // Hitung ulang posisi trigger setelah gambar & font termuat
  window.addEventListener('load', () => ScrollTrigger.refresh());
}
