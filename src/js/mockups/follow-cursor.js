/**
 * Inside Brug: saat mouse berada di atas visual, kursor mockup (+ label)
 * mengikuti posisi mouse; saat keluar, kembali ke posisi aslinya.
 */
import { gsap } from 'gsap';
import { $, $$, prefersReducedMotion } from '../utils/dom.js';

/* Ujung panah di cursor.svg (viewBox 41.333): titik (10, 5) */
const TIP_X = 10 / 41.333;
const TIP_Y = 5 / 41.333;

function follow(visual) {
  const cursor = $('.mock__cursor', visual);
  const callout = $('.mock__callout', visual);
  if (!cursor) return;
  const targets = [cursor, callout].filter(Boolean);
  const reduce = prefersReducedMotion();
  const toX = targets.map((t) => gsap.quickTo(t, 'x', { duration: 0.45, ease: 'power3.out' }));
  const toY = targets.map((t) => gsap.quickTo(t, 'y', { duration: 0.45, ease: 'power3.out' }));
  const move = (x, y) => {
    if (reduce) return gsap.set(targets, { x, y });
    toX.forEach((fn) => fn(x));
    toY.forEach((fn) => fn(y));
  };

  visual.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    // Posisi ujung panah saat diam (tanpa translate GSAP)
    const rect = cursor.getBoundingClientRect();
    const restX = rect.left - gsap.getProperty(cursor, 'x') + rect.width * TIP_X;
    const restY = rect.top - gsap.getProperty(cursor, 'y') + rect.width * TIP_Y;
    move(e.clientX - restX, e.clientY - restY);
  });
  visual.addEventListener('pointerleave', () => move(0, 0));
}

export function initFollowCursor() {
  $$('.mock--inside').forEach(follow);
}
