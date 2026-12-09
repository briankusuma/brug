import '@fontsource/plus-jakarta-sans/400.css';
import '@fontsource/plus-jakarta-sans/500.css';
import '@fontsource/plus-jakarta-sans/600.css';
import '@fontsource/plus-jakarta-sans/700.css';
import '@fontsource/plus-jakarta-sans/800.css';
import '@fontsource/jetbrains-mono/400.css';
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/inter/700.css';
import './styles/main.css';

import { initSmoothScroll } from './js/modules/smooth-scroll.js';
import { initNav } from './js/modules/nav.js';
import { initInstallSteps } from './js/modules/install-steps.js';
import { initAccordion } from './js/modules/accordion.js';
import { initAnimations } from './js/modules/animations.js';
import { initMockups } from './js/mockups/index.js';
import { $$ } from './js/utils/dom.js';

document.addEventListener('DOMContentLoaded', () => {
  initMockups();
  const lenis = initSmoothScroll();
  initNav(lenis);
  initAccordion();
  initInstallSteps();
  initAnimations();

  $$('[data-year]').forEach((el) => (el.textContent = new Date().getFullYear()));
});
