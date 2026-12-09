import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { $, $$, prefersReducedMotion } from '../utils/dom.js';

const OPEN = 'accordion__item--open';

export function initAccordion() {
  $$('[data-accordion]').forEach((accordion, a) => {
    const items = $$('.accordion__item', accordion);

    const setItem = (item, open) => {
      item.classList.toggle(OPEN, open);
      $('.accordion__trigger', item).setAttribute('aria-expanded', String(open));
      gsap.to($('.accordion__panel', item), {
        height: open ? 'auto' : 0,
        duration: prefersReducedMotion() ? 0 : 0.5,
        ease: 'power3.inOut',
        onComplete: () => ScrollTrigger.refresh(),
      });
    };

    items.forEach((item, i) => {
      const panel = $('.accordion__panel', item);
      const trigger = $('.accordion__trigger', item);
      panel.id ||= `accordion-${a}-panel-${i}`;
      trigger.setAttribute('aria-controls', panel.id);
      gsap.set(panel, { height: item.classList.contains(OPEN) ? 'auto' : 0 });

      // Hanya satu item terbuka dalam satu waktu
      trigger.addEventListener('click', () => {
        const willOpen = !item.classList.contains(OPEN);
        items.forEach((other) => other !== item && other.classList.contains(OPEN) && setItem(other, false));
        setItem(item, willOpen);
      });
    });
  });
}
