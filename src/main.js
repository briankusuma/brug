import './styles/main.css';

import { initSmoothScroll } from './js/modules/smooth-scroll.js';
import { initHeader } from './js/modules/header.js';
import { initAnimations } from './js/modules/animations.js';
import { initSliders } from './js/modules/slider.js';
import { $$ } from './js/utils/dom.js';

document.addEventListener('DOMContentLoaded', () => {
  const lenis = initSmoothScroll();
  initHeader(lenis);
  initAnimations();
  initSliders();

  $$('[data-year]').forEach((el) => (el.textContent = new Date().getFullYear()));
});
