import { $, $$ } from '../utils/dom.js';

export function initNav(lenis) {
  const nav = $('[data-nav]');
  if (!nav) return;
  const toggle = $('[data-nav-toggle]', nav);

  // Garis bawah tipis setelah di-scroll; sembunyi saat scroll turun, muncul saat scroll naik
  let lastY = window.scrollY;
  const onScroll = (y) => {
    nav.classList.toggle('nav--scrolled', y > 8);
    const delta = y - lastY;
    if (Math.abs(delta) < 4) return;
    const keepVisible = y < nav.offsetHeight || nav.classList.contains('nav--open') || nav.contains(document.activeElement);
    nav.classList.toggle('nav--hidden', delta > 0 && !keepVisible);
    lastY = y;
  };
  if (lenis) lenis.on('scroll', ({ scroll }) => onScroll(scroll));
  else window.addEventListener('scroll', () => onScroll(window.scrollY), { passive: true });
  onScroll(window.scrollY);

  // Fokus keyboard di nav → tampilkan lagi
  nav.addEventListener('focusin', () => nav.classList.remove('nav--hidden'));

  // Menu mobile
  const setOpen = (open) => {
    nav.classList.toggle('nav--open', open);
    toggle?.setAttribute('aria-expanded', String(open));
    toggle?.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };
  toggle?.addEventListener('click', () => setOpen(!nav.classList.contains('nav--open')));
  $$('.nav__link', nav).forEach((link) => link.addEventListener('click', () => setOpen(false)));
  document.addEventListener('keydown', (e) => e.key === 'Escape' && setOpen(false));
}
