/**
 * Install: langkah 1–4 aktif bergantian mengikuti scroll.
 * Desktop → section di-pin saat timeline di tengah layar; progress scroll dipetakan ke langkah.
 * Mobile  → tiap kartu aktif saat melewati tengah layar.
 */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { $, $$, prefersReducedMotion } from '../utils/dom.js';

gsap.registerPlugin(ScrollTrigger);

export function initInstallSteps() {
  const timeline = $('[data-timeline]');
  if (!timeline) return;
  const section = timeline.closest('section');
  const tiles = $$('[data-timeline-tile]', timeline);
  const steps = $$('[data-timeline-step]', timeline);
  const progress = $('[data-timeline-progress]', timeline);
  const last = steps.length - 1;
  const reduce = prefersReducedMotion();
  let current = -1;

  const setStep = (index) => {
    if (index === current) return;
    current = index;
    tiles.forEach((tile, i) => {
      tile.classList.toggle('is-done', i < index);
      tile.classList.toggle('is-active', i === index);
    });
    steps.forEach((step, i) => {
      step.classList.toggle('is-active', i === index);
      if (i === index) step.setAttribute('aria-current', 'step');
      else step.removeAttribute('aria-current');
    });
    gsap.to(progress, { '--progress': index / last, duration: reduce ? 0 : 0.6, ease: 'power2.out' });
  };
  setStep(0);

  const mm = gsap.matchMedia();
  mm.add('(min-width: 961px)', () => {
    ScrollTrigger.create({
      trigger: timeline,
      start: 'center 55%',
      end: () => `+=${window.innerHeight * 0.6 * steps.length}`,
      pin: section,
      invalidateOnRefresh: true,
      onUpdate: (self) => setStep(Math.min(last, Math.floor(self.progress * steps.length))),
    });
  });
  mm.add('(max-width: 960px)', () => {
    steps.forEach((step, i) => {
      ScrollTrigger.create({
        trigger: step,
        start: 'top 55%',
        end: 'bottom 55%',
        onToggle: (self) => self.isActive && setStep(i),
      });
    });
  });
}
