/**
 * Mockup hero: kanvas Figma + plugin Brug (frame 1200 × 750).
 * Semua nilai px diambil dari node "Mockup · Figma + Brug" di Figma.
 * Diskalakan ke lebar kontainer oleh initFigmaScale().
 */
import * as ui from './panel.js';
import logo from '../../assets/icons/logo.svg';

const icons = import.meta.glob('../../assets/icons/figma/*.svg', { eager: true, import: 'default' });
const ic = (name, cls = 'fig-icon') => `<img class="${cls}" src="${icons[`../../assets/icons/figma/${name}.svg`]}" alt="" />`;

/** Frame putih di kanvas + kartu widget di dalamnya. */
const frame = ([x, y, w, h], [cx, cy, cw, ch], cls, body) => `
  <div class="fig-frame" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px">
    <div class="fig-card ${cls}" style="left:${cx}px;top:${cy}px;width:${cw}px;${ch ? `height:${ch}px` : ''}">${body}</div>
  </div>`;

const usageCard = () => `
  <div class="usage__summary">
    <div class="usage__head">
      <span class="usage__title"><img class="usage__logo" src="${logo}" alt="" />Weekly active users</span>
      <span class="usage__goal">Goal <b>40k</b></span>
    </div>
    <div class="usage__value"><span class="usage__amount">24,860</span><span class="usage__pill">+3.2%</span></div>
    <p class="usage__sub">Up <b>1,240</b> users from last week</p>
  </div>
  <div class="usage__progress">
    <span class="usage__track"></span>
    <span class="usage__hatch"></span>
    <span class="usage__fill"></span>
    ${[0, 67.5, 135, 202.5, 269.25].map((x, i) => `<span class="usage__tick" style="left:${x}px"></span><span class="usage__tick-label" style="left:${[-1, 61.13, 128.25, 195.38, 259.75][i]}px">${['0', '10k', '20k', '30k', '40k'][i]}</span>`).join('')}
    <span class="usage__marker"></span>
    <span class="usage__tooltip"><b>24.8k</b><span class="usage__tooltip-pill">62%</span></span>
  </div>
  <div class="usage__stats">
    <div class="usage__stat"><span>New users</span><b>3,120</b></div>
    <div class="usage__stat"><span>Returning</span><b>18,940</b></div>
    <div class="usage__stat"><span>Churn</span><b class="usage__churn">4.2%<i class="usage__churn-bar"></i></b></div>
  </div>`;

const statsCard = () => `
  <div class="w-row"><span class="w-label">This week</span><span class="w-badge">+18%</span></div>
  <div class="w-row">
    ${[['12.4k', 'Followers'], ['248', 'Posts'], ['38k', 'Likes']].map(([v, l]) => `<div class="w-stat"><b>${v}</b><span>${l}</span></div>`).join('')}
  </div>
  <div class="w-bars">
    ${[[13.5, 0.35], [19.5, 0.42], [15, 0.48], [25.5, 0.55], [21, 0.61], [30, 0.68], [24, 0.74], [34.5, 0.81], [28.5, 0.87]]
      .map(([h, o]) => `<span class="w-bar" style="height:${h}px;opacity:${o}"></span>`).join('')}
    <span class="w-bar w-bar--purple" style="height:39px"></span>
  </div>`;

const pricingCard = () => `
  <div class="w-row"><span class="w-tag">Pro</span><span class="w-muted">Monthly</span></div>
  <p class="w-price"><b>$12</b><span>/ month</span></p>
  <p class="w-feature">${ic('check-dot')}Unlimited projects</p>
  <p class="w-feature">${ic('check-dot')}Team libraries</p>
  <span class="w-btn w-btn--block">Upgrade</span>`;

const tasksCard = () => {
  const tasks = [
    ['Audit color tokens', 'Design', true], ['Update button states', 'UI', true], ['Write empty states', 'Copy', true],
    ['Review onboarding', 'UX'], ['Export icon set', 'Assets'], ['Handoff to dev', 'Dev'],
  ];
  return `
  <div class="w-row"><div class="w-heading"><b>Sprint tasks</b><span>Week 49</span></div><span class="w-count">3 / 6</span></div>
  <ul class="w-tasks">
    ${tasks.map(([t, tag, done]) => `<li class="w-task${done ? ' w-task--done' : ''}">${done ? ic('checkbox', 'w-task__box') : '<span class="w-task__box"></span>'}<span class="w-task__name">${t}</span><span class="w-task__tag">${tag}</span></li>`).join('')}
  </ul>
  <span class="w-meter"><span style="width:66.75px"></span></span>`;
};

const topicsCard = () => {
  const chip = (t, on) => `<span class="w-chip${on ? ' w-chip--on' : ''}">${t}</span>`;
  return `
  <b class="w-title">Topics</b>
  <div class="w-chips">${chip('Design', 1)}${chip('UX')}${chip('Figma', 1)}</div>
  <div class="w-chips">${chip('Motion')}${chip('AI', 1)}${chip('Type')}</div>
  <span class="w-muted">3 selected</span>`;
};

const calendarCard = () => {
  const days = [[1, 7], [8, 14], [15, 21]];
  const cls = (d) => (d === 7 ? ' w-day--today' : d === 12 || d === 18 ? ' w-day--event' : '');
  return `
  <div class="w-row"><b class="w-month">December</b><span class="w-muted w-muted--lg">2026</span></div>
  <div class="w-row">${['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d) => `<span class="w-weekday">${d}</span>`).join('')}</div>
  ${days.map(([a, b]) => `<div class="w-row">${Array.from({ length: b - a + 1 }, (_, i) => a + i).map((d) => `<span class="w-day${cls(d)}">${d}</span>`).join('')}</div>`).join('')}`;
};

const playerCard = () => `
  <div class="w-track"><span class="w-art"></span><div class="w-heading"><b>Late Night Drive</b><span>Lumen · 3:42</span></div></div>
  <span class="w-meter w-meter--track"><span style="width:82.5px"></span></span>
  <div class="w-controls">${ic('player-skip', 'w-skip')}${ic('player-play', 'w-play')}${ic('player-skip', 'w-skip')}</div>`;

const revenueCard = () => {
  const bars = [[15.75, 27], [23.625, 40.5], [19.688, 33.75], [31.5, 54], [26.25, 45], [36.75, 63], [30.188, 51.75], [42, 72], [34.125, 58.5], [45.938, 78.75], [39.375, 67.5], [49.875, 85.5]];
  return `
  <div class="w-row"><div class="w-heading w-heading--rev"><span>Revenue</span><b>$48,290</b></div><span class="w-badge w-badge--lg">+24% vs last month</span></div>
  <div class="w-rev">${bars.map(([p, g]) => `<div class="w-rev__col"><span class="w-rev__bar w-rev__bar--purple" style="height:${p}px"></span><span class="w-rev__bar" style="height:${g}px"></span></div>`).join('')}</div>
  <div class="w-legend"><span>${ic('legend-purple')}Subscriptions</span><span>${ic('legend-green')}One-time</span></div>`;
};

const orderCard = () => `
  <b class="w-title">Order summary</b>
  <div class="w-line"><span>Subtotal</span><span>$96.00</span></div>
  <div class="w-line"><span>Shipping</span><span>Free</span></div>
  <div class="w-line w-line--total"><span>Total</span><span>$96.00</span></div>
  <span class="w-btn w-btn--block">Checkout</span>`;

const commandCard = () => `
  <div class="w-search"><span>Search components…</span><span class="w-kbd">⌘K</span></div>
  <span class="w-weekday w-weekday--left">Recent</span>
  ${[['green', 'Button / Primary'], ['purple', 'Card / Product'], ['sun', 'Input / Default']].map(([c, t]) => `<p class="w-recent"><span class="w-swatch w-swatch--${c}"></span>${t}</p>`).join('')}`;

const brandCard = () => `
  <div class="w-row"><b class="w-title">Brand colors</b><span class="w-muted">5 styles</span></div>
  <div class="w-swatches">${['green', 'purple', 'sun', 'ink', 'mist'].map((c) => `<span class="w-swatch w-swatch--lg w-swatch--${c}"></span>`).join('')}</div>
  <div class="w-row w-row--names">${['Lime', 'Iris', 'Sun', 'Ink', 'Mist'].map((n) => `<span>${n}</span>`).join('')}</div>`;

const conversionCard = () => `
  <span class="w-label">Conversion rate</span>
  <div class="w-kpi"><b>4.8%</b><span class="w-badge">+0.6%</span></div>
  <span class="w-spark">${ic('sparkline', 'w-spark__line')}</span>
  <span class="w-muted">vs. last 30 days</span>`;

const buttonsCard = () => `
  <b class="w-title">Buttons</b>
  <div class="w-chips"><span class="w-btn">Continue</span><span class="w-btn w-btn--ghost">Cancel</span></div>
  <div class="w-segment"><span>Day</span><span class="w-segment--on">Week</span><span>Month</span></div>`;

/* ---------- Panel kiri: Layers ---------- */
const layer = (name, { caret = 'caret-right', icon = 'frame', indent = 4.5, selected = false } = {}) =>
  `<div class="fig-layer${selected ? ' fig-layer--selected' : ''}" style="padding-left:${indent}px">${ic(caret, 'fig-layer__caret')}${ic(icon, 'fig-layer__icon')}<span>${name}</span></div>`;

const layersPanel = () => `
  <aside class="fig-panel fig-panel--layers">
    <div class="fig-panel__section">
      <div class="fig-file">${`<span class="fig-file__menu">${ic('menu')}</span>`}<div class="fig-file__name"><b>Speedtest</b><span>Drafts</span></div></div>
      <div class="fig-tabs"><b>File</b><span>Assets</span></div>
    </div>
    <div class="fig-panel__section">
      <div class="fig-panel__head"><b>Pages</b><span class="fig-plus">+</span></div>
      <span class="fig-page fig-page--active">Showcase</span><span class="fig-page">Components</span><span class="fig-page">Archive</span>
    </div>
    <div class="fig-panel__section fig-panel__section--last">
      <div class="fig-panel__head fig-panel__head--layers"><b>Layers</b></div>
      ${[24, 23, 22, 21, 20, 19, 18, 17, 16, 15, 14, 13].map((n) => layer(`Frame ${n}`)).join('')}
      ${layer('Frame 12', { caret: 'caret-down' })}
      ${layer('Usage card', { caret: 'caret-down', icon: 'component', indent: 15, selected: true })}
      ${layer('Summary', { caret: 'caret-down', icon: 'autolayout', indent: 25.5 })}
      ${layer('Icon', { caret: 'effect', icon: 'effect-shadow', indent: 36 })}
      ${layer('Value', { caret: 'caret-down', icon: 'autolayout', indent: 36 })}
      ${layer('Amount', { caret: 'effect', icon: 'text', indent: 46.5 })}
      ${layer('Change pill', { caret: 'effect', icon: 'text', indent: 46.5 })}
      ${layer('Progress', { icon: 'autolayout', indent: 25.5 })}
      ${layer('Hero mockup')}${layer('Pricing')}${layer('Footer')}${layer('app-plugin')}
    </div>
  </aside>`;

/* ---------- Panel kanan: Design ---------- */
const field = (k, v) => `<span class="fig-field"><i>${k}</i>${v}</span>`;
const section = (title, body, { plus = true, last = false } = {}) => `
  <div class="fig-panel__section fig-panel__section--props${last ? ' fig-panel__section--last' : ''}">
    <div class="fig-panel__head"><b>${title}</b>${plus ? '<span class="fig-plus">+</span>' : ''}</div>${body}
  </div>`;

const designPanel = () => `
  <aside class="fig-panel fig-panel--design">
    <div class="fig-panel__section fig-panel__section--props">
      <div class="fig-topbar">
        <span class="fig-avatars"><span class="fig-avatar fig-avatar--a">A</span><span class="fig-avatar fig-avatar--c">C</span></span>
        <span class="fig-spacer"></span><span class="fig-present">${ic('present')}</span><span class="fig-share">Share</span>
      </div>
      <div class="fig-tabs"><b>Design</b><span>Prototype</span><span class="fig-spacer"></span><span>100%</span></div>
    </div>
    <div class="fig-panel__section fig-panel__section--props">
      <div class="fig-panel__head fig-panel__head--tight"><b>Frame</b>${ic('chevron')}</div>
      <span class="fig-sub">Position</span><div class="fig-fields">${field('X', 60)}${field('Y', 35)}</div>
      <span class="fig-sub">Dimensions</span><div class="fig-fields">${field('W', 400)}${field('H', 290)}</div>
    </div>
    ${section('Auto layout', `<div class="fig-fields">${field('↓', 'Vertical')}${field('⇕', 14)}</div><div class="fig-fields">${field('↔', 28)}${field('↕', 28)}</div>`)}
    ${section('Appearance', `<div class="fig-fields">${field('◐', '100%')}${field('◜', 20)}</div>`)}
    ${section('Fill', `<span class="fig-paint"><i class="fig-paint__swatch"></i>FFFFFF<span class="fig-spacer"></span><em>100 %</em></span>`)}
    ${section('Stroke', `<span class="fig-paint"><i class="fig-paint__swatch fig-paint__swatch--line"></i>E6E6E6<span class="fig-spacer"></span><em>1</em></span>`)}
    ${section('Effects', `<span class="fig-effect">${ic('effect-shadow')}Drop shadow<span class="fig-spacer"></span>${ic('eye')}</span>`)}
    ${section('Export', '', { last: true })}
  </aside>`;

const toolbar = () => `
  <div class="fig-toolbar">
    ${['tool-move', 'tool-frame', 'tool-shape', 'tool-pen', 'tool-text', 'tool-comment'].map((t, i) => `<span class="fig-tool${i === 0 ? ' fig-tool--active' : ''}">${ic(t)}</span>`).join('')}
    <span class="fig-toolbar__divider"></span>
    <span class="fig-toolbar__plugin"><i></i>Brug</span>
  </div>`;

const pluginMessages = () =>
  ui.userMessage('Frame 12', 'Create a 400×290 weekly active users card with a goal progress bar and three stats') +
  ui.tool('get selection', '{}') +
  ui.tool('batch', '{"ops":7}') +
  `<div class="msg-assistant">
    <p>The usage card is ready inside <strong>Frame 12</strong>:</p>
    <ul class="msg-assistant__list">
      <li><strong>Summary:</strong> 36/700 total with a +3.2% change pill.</li>
      <li><strong>Progress:</strong> 62% of the 40k goal, purple brand gradient.</li>
      <li><strong>Stats:</strong> New users, Returning and Churn.</li>
    </ul>
    <p>Want me to add a sparkline for the last 7 days?</p>
  </div>` +
  ui.time('18.4s');

const plugin = () => `
  <div class="fig-plugin">
    <div class="fig-plugin__bar">
      <img class="fig-plugin__logo" src="${logo}" alt="" /><b>Brug</b><span class="fig-spacer"></span>
      <span class="fig-plugin__btn">${ic('win-min')}</span><span class="fig-plugin__btn">${ic('win-close')}</span>
    </div>
    <div class="fig-plugin__body">${ui.panel({ messages: pluginMessages() })}</div>
  </div>`;

const selection = () => `
  <span class="fig-sel__label">Frame 12</span>
  <span class="fig-sel"></span>
  ${[[332, 266.75], [632, 266.75], [332, 484.25], [632, 484.25]].map(([x, y]) => `<span class="fig-sel__handle" style="left:${x}px;top:${y}px"></span>`).join('')}
  <span class="fig-sel__size">400 × 290</span>
  <span class="fig-cursor">${ic('pointer', 'fig-cursor__pointer')}<span class="fig-cursor__tag">Claude</span></span>`;

export const figmaMockup = () => `
  <div class="fig">
    ${frame([290, 243.5, 390, 270], [45, 26.25, 300, 217.5], 'fig-card--usage', usageCard())}
    ${frame([290, 26, 187.5, 202.5], [13.5, 38.25, 160.5, 126], 'fig-card--stats', statsCard())}
    ${frame([492.5, 26, 187.5, 202.5], [13.5, 38.25, 160.5], 'fig-card--pricing', pricingCard())}
    ${frame([87.5, 243.5, 187.5, 270], [13.5, 36, 160.5], 'fig-card--tasks', tasksCard())}
    ${frame([87.5, 528.5, 187.5, 129], [13.5, 12, 160.5, 105], 'fig-card--topics', topicsCard())}
    ${frame([695, 26, 187.5, 202.5], [13.5, 38.25, 160.5, 126], 'fig-card--calendar', calendarCard())}
    ${frame([897.5, 26, 187.5, 202.5], [13.5, 38.25, 160.5, 126], 'fig-card--player', playerCard())}
    ${frame([695, 243.5, 390, 270], [15, 15, 360, 240], 'fig-card--revenue', revenueCard())}
    ${frame([695, 528.5, 187.5, 129], [13.5, 12, 160.5, 105], 'fig-card--order', orderCard())}
    ${frame([87.5, 26, 187.5, 202.5], [13.5, 38.25, 160.5], 'fig-card--command', commandCard())}
    ${frame([290, 528.5, 187.5, 103.5], [13.5, 12, 160.5], 'fig-card--brand', brandCard())}
    ${frame([492.5, 528.5, 187.5, 123], [13.5, 12, 160.5], 'fig-card--conversion', conversionCard())}
    ${frame([897.5, 528.5, 187.5, 111], [13.5, 12, 160.5], 'fig-card--buttons', buttonsCard())}
    ${selection()}
    ${layersPanel()}
    ${designPanel()}
    ${toolbar()}
    ${plugin()}
  </div>`;
