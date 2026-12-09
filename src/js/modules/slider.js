import Swiper from 'swiper';
import { Navigation, Pagination, A11y } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { $, $$ } from '../utils/dom.js';

export function initSliders() {
  return $$('[data-slider]').map(
    (el) =>
      new Swiper(el, {
        modules: [Navigation, Pagination, A11y],
        slidesPerView: 1.15,
        spaceBetween: 16,
        grabCursor: true,
        navigation: {
          prevEl: $('.slider__button--prev', el),
          nextEl: $('.slider__button--next', el),
        },
        pagination: { el: $('.slider__pagination', el), clickable: true },
        breakpoints: {
          768: { slidesPerView: 2, spaceBetween: 24 },
          1024: { slidesPerView: 3, spaceBetween: 32 },
        },
      })
  );
}
