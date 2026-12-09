/**
 * Template HTML untuk panel plugin Brug (dipakai di semua mockup).
 * Semua ukuran di CSS memakai `em`, jadi skala panel cukup diatur lewat font-size.
 */
import statusDot from '../../assets/icons/panel-status-dot.svg';
import bgIcon from '../../assets/icons/panel-background.svg';
import dotGreen from '../../assets/icons/panel-dot-green.svg';
import dotGrey from '../../assets/icons/panel-dot-grey.svg';
import eyedropper from '../../assets/icons/panel-eyedropper.svg';
import historyIcon from '../../assets/icons/panel-history.svg';
import chevron from '../../assets/icons/panel-chevron.svg';
import footerIcon from '../../assets/icons/panel-footer.svg';
import searchIcon from '../../assets/icons/panel-search.svg';

const img = (src, cls) => `<img class="${cls}" src="${src}" alt="" />`;

export const header = () => `
  <div class="panel__header">
    <div class="panel__status">
      ${img(statusDot, 'panel__status-dot')}
      <span class="panel__status-text">Connected</span>
      <span class="panel__spacer"></span>
      <span class="panel__meta">brug · up 12m</span>
      <span class="panel__icon-btn">${img(bgIcon, 'panel__icon')}</span>
    </div>
    <div class="panel__tabs">
      <span class="panel__tab panel__tab--active">Chat</span>
      <span class="panel__tab">Skills</span>
      <span class="panel__tab">Activity</span>
      <span class="panel__tab">Context</span>
    </div>
  </div>`;

export const userMessage = (ref, text, { fixed = true } = {}) => `
  <div class="msg-user">
    <span class="msg-user__ref">◇ ${ref}</span>
    <p class="msg-user__bubble${fixed ? '' : ' msg-user__bubble--auto'}">${text}</p>
  </div>`;

export const tool = (name, args, { pending = false } = {}) => `
  <div class="tool">
    ${img(pending ? dotGrey : dotGreen, 'tool__dot')}
    <span class="tool__name">${name}</span>
    <span class="tool__args">${args}</span>
  </div>`;

export const assistantProfileCard = () => `
  <div class="msg-assistant">
    <p>The profile card is ready inside <strong>Frame 12</strong>:</p>
    <ul class="msg-assistant__list">
      <li><strong>Photo:</strong> 72×72 circle with a gray placeholder.</li>
      <li><strong>Name &amp; title:</strong> text 16/600 and 12/400.</li>
      <li><strong>Follow button:</strong> auto layout, radius 999, this file's brand color.</li>
    </ul>
    <p>Want me to add stats (followers, posts) under the name?</p>
  </div>`;

export const time = (t) => `<p class="panel__time">${t}</p>`;

export const approve = ({ standalone = false } = {}) => `
  <div class="approve${standalone ? ' approve--card' : ''}">
    <p class="approve__title">Allow <span class="approve__tool">set fills</span>?</p>
    <pre class="approve__code">{
  "nodeIds": ["12:48"],
  "fills": [{ "type": "SOLID", "color": "#677B2A" }]
}</pre>
    <div class="approve__actions">
      <span class="approve__btn approve__btn--primary">Yes</span>
      <span class="approve__btn">Yes to all in this message</span>
      <span class="approve__btn">Always allow this tool</span>
      <span class="approve__btn approve__btn--danger">No</span>
    </div>
  </div>`;

export const composer = ({ chip = 'Frame 12', historyActive = false, standalone = false } = {}) => `
  <div class="composer${standalone ? ' composer--card' : ''}">
    <div class="composer__links">
      <span class="composer__chip">${img(eyedropper, 'composer__chip-icon')}${chip}</span>
      <span class="panel__spacer"></span>
      <span class="composer__link">Debug</span>
      <span class="composer__link">Account</span>
    </div>
    <div class="composer__input">Ask Claude… (Enter to send, Shift+Enter for newline)</div>
    <div class="composer__controls">
      <span class="composer__control${historyActive ? ' composer__control--active' : ''}">${img(historyIcon, 'composer__control-icon')}History chat${img(chevron, 'composer__control-icon')}</span>
      <span class="composer__control">Ask before edits${img(chevron, 'composer__control-icon')}</span>
      <span class="composer__control">Default${img(chevron, 'composer__control-icon')}</span>
      <span class="panel__spacer"></span>
      <span class="composer__send">Send</span>
    </div>
  </div>`;

export const footer = (calls = 14) => `
  <div class="panel__footer">
    <span>${calls} calls</span><span>·</span>${img(dotGreen, 'tool__dot')}<span>Claude Pro</span>
    <span class="panel__spacer"></span>
    <span>v1.0.0</span>${img(footerIcon, 'panel__footer-icon')}
  </div>`;

export const historyMenu = () => `
  <div class="history">
    <span class="history__new">+ New chat</span>
    <span class="history__divider"></span>
    <span class="history__search">${img(searchIcon, 'history__search-icon')}Search chats…</span>
    <div class="history__scope">
      <span class="history__seg history__seg--active">This file</span>
      <span class="history__seg">All files</span>
    </div>
    <div class="history__rows">
      <div class="history__row history__row--active"><span class="history__title">Create a 360×200 profile card with a round photo, name, and a Follow button</span><span class="history__time">04:19 PM</span><span>×</span></div>
      <div class="history__row"><span class="history__title">Check the comments in this file and fix them</span><span class="history__time">03:19 PM</span><span class="history__x">×</span></div>
      <div class="history__row"><span class="history__title">SaaS landing page: hero, features, pricing, and footer</span><span class="history__time">Nov 30</span><span class="history__x">×</span></div>
    </div>
  </div>`;

/** Percakapan standar: membuat profile card */
export const conversation = () =>
  userMessage('Frame 12', 'Create a 360×200 profile card with a round photo, name, and a Follow button') +
  tool('get selection', '{}') +
  tool('batch', '{"ops":7}') +
  assistantProfileCard() +
  time('18.4s');

/** Panel lengkap (header, pesan, composer, footer) */
export const panel = ({ messages = conversation(), chip, calls, historyActive, extra = '' } = {}) => `
  <div class="panel">
    ${header()}
    <div class="panel__messages">${messages}</div>
    ${composer({ chip, historyActive })}
    ${footer(calls)}
    ${extra}
  </div>`;
