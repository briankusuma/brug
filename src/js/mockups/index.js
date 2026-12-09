/**
 * Render mockup UI (pengganti gambar PNG) ke elemen [data-mock="nama"].
 * Posisi diambil dari Figma dalam px frame desain; CSS mengubahnya jadi skala responsif.
 */
import * as ui from './panel.js';
import cursorIcon from '../../assets/icons/cursor.svg';
import { $$ } from '../utils/dom.js';
import { figmaMockup } from './figma.js';
import { initFollowCursor } from './follow-cursor.js';

/** Kursor + label hitam. x/y = posisi kotak kursor 32px di frame Figma. */
const pointer = (x, y, label, lx, ly) => `
  <img class="mock__cursor" src="${cursorIcon}" alt="" style="--x:${x};--y:${y}" />
  <span class="mock__callout" style="--x:${lx};--y:${ly}">${label}</span>`;

/** Panel Brug yang dipotong (crop) di dalam kartu Inside Brug. */
const crop = (top, height, panelTop, panelOpts) => `
  <div class="mock__crop" style="--y:${top};--h:${height}">
    <div class="mock__crop-panel" style="--panel-top:${panelTop}">${ui.panel(panelOpts)}</div>
  </div>`;

const permissionMessages = () =>
  ui.userMessage('Follow', 'Change the Follow button color to the brand green', { fixed: false }) +
  ui.tool('get selection', '{}') +
  ui.tool('set fills', '{"nodeIds":["12:48"],"fills":[…]}', { pending: true }) +
  ui.approve();

const MOCKS = {
  // ---- How it works (frame 358 × 260) ----
  'how-select': () => `<div class="mock__place" style="--x:15.5;--y:68.38">${ui.composer({ standalone: true })}</div>`,
  'how-build': () => `<div class="mock__place mock__messages-card" style="--x:8;--y:24">${ui.conversation()}</div>`,
  'how-control': () => `<div class="mock__place" style="--x:19;--y:51.5">${ui.approve({ standalone: true })}</div>`,

  // ---- Inside Brug (frame 600 × 440) ----
  'inside-selection': () =>
    crop(126, 185.9, -43, {}) + pointer(146.33, 148.51, 'Your selection', 168, 167.8),
  'inside-live-steps': () =>
    crop(49, 340.6, -7.1, {}) + pointer(164.93, 165.81, 'Live tool calls', 188.6, 187.1),
  'inside-ask': () =>
    crop(89, 260, -12.6, { messages: permissionMessages(), chip: 'Follow', calls: 15 }) +
    pointer(173.93, 188.11, 'You decide', 196.6, 209.4),
  'inside-history': () =>
    crop(75, 288.6, -35.1, { historyActive: true, extra: ui.historyMenu() }) +
    pointer(138.93, 106.71, 'Past chats', 162.6, 125),
  hero: () => `<div class="fig-stage">${figmaMockup()}</div>`,
};

/** Mockup hero dibangun 1200px; skala mengikuti lebar wadah. */
function scaleHero(el) {
  const fig = el.querySelector('.fig');
  if (!fig) return;
  const ro = new ResizeObserver(([entry]) => {
    fig.style.setProperty('--k', entry.contentRect.width / 1200);
  });
  ro.observe(el);
}

export function initMockups() {
  $$('[data-mock]').forEach((el) => {
    const render = MOCKS[el.dataset.mock];
    if (!render) return;
    el.innerHTML = render();
    if (el.dataset.mock === 'hero') scaleHero(el);
  });
  initFollowCursor();
}
