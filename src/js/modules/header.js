import { $ } from '../utils/dom.js';

export function initHeader(lenis) {
  const header = $('[data-header]');
  if (!header) return;

  const update = (scrollY) => header.classList.toggle('header--scrolled', scrollY > 20);

  if (lenis) lenis.on('scroll', ({ scroll }) => update(scroll));
  else window.addEventListener('scroll', () => update(window.scrollY), { passive: true });

  update(window.scrollY);
}
