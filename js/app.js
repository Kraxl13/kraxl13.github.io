// Kraxl: Spielablauf, Bildschirme, Seilschaft.
import { GAME_NAME, ROUND_QUESTIONS, SECONDS, TIERS, toMeters, MOUNTAINS, VERSION, ADMINS } from './config.js?v=202612090757';
import { buildIndex, match, norm } from './match.js?v=202612090757';
import { avatarSVG, avatarInner, pose, cleanAvatar, randomAvatar, OPTIONS, EDITOR_TABS, DEFAULT_AVATAR, SKINS } from './avatar.js?v=202612090757';
import { sfx, soundOn, toggleSound } from './sound.js?v=202612090757';
import { loadProfile, saveProfile, clearProfile, newProfile, applyRound, strengths, liveStreak, today, ensureCoins, COIN_PERLE, COIN_WIN } from './store.js?v=202612090757';
import * as net from './net.js?v=202612090757';

{
// ---------- Hilfen ----------
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmt = (n) => Number(n || 0).toLocaleString('de-DE');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const TMISS = { name: 'Verpasst', color: '#C5CED6', emoji: '❌', pts: 0 };
const tierOf = (t) => (Number.isInteger(t) && t >= 0 && t <= 4 ? TIERS[t] : TMISS);

let Q = [], IDX = [];
const idxOf = (i) => IDX[i] || (IDX[i] = buildIndex(Q[i])); // Suchindex erst bei Bedarf bauen
let me = null;          // eigenes Profil
let isOnline = false;
let G = null;           // laufende Runde
let timer = 0;

function show(id) {
  if (!$('#' + id).classList.contains('on')) closePeak();
  $$('.screen').forEach((s) => s.classList.toggle('on', s.id === id));
  window.scrollTo(0, 0);
  renderInvite();
}
let toastT = 0;
function toast(msg) {
  const t = $('#toast'); t.textContent = msg; t.classList.add('on');
  clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 2600);
}
async function copy(text, btn) {
  try { await navigator.clipboard.writeText(text); }
  catch (e) {
    const ta = document.createElement('textarea'); ta.value = text; document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); } catch (e2) { /* egal */ } ta.remove();
  }
  if (btn) { const o = btn.textContent; btn.textContent = 'Kopiert!'; setTimeout(() => { btn.textContent = o; }, 1500); }
}
function persist() {
  if (isOnline && net.myId()) me.uid = net.myId();
  saveProfile(me);
  if (isOnline) net.savePlayer(me).catch((e) => console.warn('Speichern fehlgeschlagen', e));
}

const ICON = {
  sound: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H2v6h4l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 5a10 10 0 0 1 0 14"/></svg>',
  mute: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H2v6h4l5 4z"/><path d="M22 9l-6 6M16 9l6 6"/></svg>',
  x: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  climb: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M3 20 10 7l4 6 3-4 4 11z"/></svg>',
  rank: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M4 20v-6h5v6M9 20V9h6v11M15 20v-8h5v8"/></svg>',
  book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z"/><path d="M9 9h6M9 13h6"/></svg>',
  friends: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.6-3.6 3.2-5.6 6.5-5.6s5.9 2 6.5 5.6"/><circle cx="17" cy="9" r="2.6"/><path d="M16.5 14.5c2.6.1 4.4 1.8 5 4.6"/></svg>',
  shop: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 8h14l-1.2 12H6.2z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/></svg>',
  dice: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="4"/><circle cx="8.5" cy="8.5" r="1.2" fill="currentColor"/><circle cx="15.5" cy="15.5" r="1.2" fill="currentColor"/><circle cx="15.5" cy="8.5" r="1.2" fill="currentColor"/><circle cx="8.5" cy="15.5" r="1.2" fill="currentColor"/></svg>'
};
const COIN = '<svg class="coin" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#E0A800"/><circle cx="12" cy="12" r="8.6" fill="#F5C400" stroke="#B8860B" stroke-width="1.2"/><path d="M8.2 16.4 L10.6 11 L12 13.4 L13.4 11.2 L15.8 16.4Z" fill="#B8860B"/><path d="M10.6 11 L11.2 9.8 L11.8 11 Z" fill="#fff"/></svg>';
const coinPill = () => `<button class="coinpill" data-act="coins" aria-label="${fmt(me.stats.coins)} Münzen">${COIN}<b>${fmt(me.stats.coins)}</b></button>`;
const coinGain = (n, why) => (n > 0 ? `<div class="coingain">${COIN}<b>+${n} ${n === 1 ? 'Münze' : 'Münzen'}</b>${why ? `<span>${why}</span>` : ''}</div>` : '');
const soundBtn = () => `<button class="icon" data-act="sound" aria-label="${soundOn() ? 'Ton aus' : 'Ton an'}">${soundOn() ? ICON.sound : ICON.mute}</button>`;
const nav = (on) => `<nav class="nav">
  <button data-go="home" class="${on === 'home' ? 'on' : ''}">${ICON.climb}Klettern</button>
  <button data-go="rank" class="${on === 'rank' ? 'on' : ''}">${ICON.rank}Rangliste</button>
  <button data-go="friends" class="${on === 'friends' ? 'on' : ''}">${ICON.friends}Freunde${badgeHTML()}</button>
  <button data-go="shop" class="${on === 'shop' ? 'on' : ''}">${ICON.shop}Shop</button>
  <button data-go="log" class="${on === 'log' ? 'on' : ''}">${ICON.book}Logbuch</button></nav>`;
const badgeHTML = () => (S.inc.length ? `<i class="badge" aria-label="${S.inc.length} neue Anfragen">${S.inc.length}</i>` : '');

// Globale Klicks: Navigation und Ton
document.addEventListener('click', (e) => {
  const go = e.target.closest('[data-go]');
  if (go) { const g = go.dataset.go; if (go.dataset.scope) rankScope = +go.dataset.scope; if (g === 'home') home(); else if (g === 'rank') rank(); else if (g === 'friends') friends(); else if (g === 'shop') shop(); else if (g === 'log') logbook(me); return; }
  const rp = e.target.closest('[data-rep]');
  if (rp) { reportClick(rp); return; }
  const fr = e.target.closest('[data-fr]');
  if (fr) { friendAction(fr.dataset.fr, fr.dataset.id, fr.dataset.nick || '', fr); return; }
  const snd = e.target.closest('[data-act="sound"]');
  if (snd) { toggleSound(); snd.innerHTML = soundOn() ? ICON.sound : ICON.mute; snd.setAttribute('aria-label', soundOn() ? 'Ton aus' : 'Ton an'); }
});

// ---------- Der Berg ----------
const START = [30, 416];
const STATIONS = [[66, 398], [152, 338], [118, 268], [198, 190], [216, 104]];
function scene(opts = {}) {
  const lbl = (x, y, w, t, fill = '#fff') => `<rect x="${x}" y="${y}" width="${w}" height="20" rx="3" fill="${fill}"/><text x="${x + 6}" y="${y + 14}" font-family="Barlow, sans-serif" font-weight="700" font-size="13" fill="#13263B">${t}</text>`;
  return `<svg class="scene" viewBox="0 0 390 430" style="max-height:${opts.mh || 430}px" role="img" aria-label="Berg mit fünf Stationen von der Wiese bis zum Gipfelkreuz">
  <rect width="390" height="430" fill="#D9EEFB"/>
  <circle cx="330" cy="70" r="24" fill="#fff" opacity=".8"/>
  <path d="M0 250 L60 200 L110 230 L160 180 L200 210 L300 160 L390 220 V430 H0Z" fill="#B9D3E6"/>
  <path d="M-20 430 L232 96 L420 430Z" fill="#6B7888"/>
  <path d="M232 96 L420 430 L290 430 L246 240Z" fill="#4B5767"/>
  <path d="M232 96 L96 300 L130 282 L160 300 L194 276 L226 296 L262 272 L298 290Z" fill="#fff"/>
  <path d="M0 386 Q120 362 210 376 T390 364 V430 H0Z" fill="#7DB861"/>
  <path d="M${START} Q50 405 66 398 L152 338 L118 268 L198 190 L216 104" fill="none" stroke="#F5C400" stroke-width="3" stroke-dasharray="3 7" stroke-linecap="round"/>
  <g transform="translate(166 318)"><path d="M0 14 L14 2 L28 14Z" fill="#A8692E"/><rect x="3" y="14" width="22" height="14" fill="#D9A066"/><rect x="11" y="19" width="6" height="9" fill="#7A4A1E"/></g>
  <path d="M232 100 V62" stroke="#13263B" stroke-width="5" stroke-linecap="round"/><path d="M219 74 H245" stroke="#13263B" stroke-width="5" stroke-linecap="round"/>
  ${opts.labels === false ? '' : lbl(80, 400, 62, 'Wiese 10') + lbl(202, 340, 64, 'Hütte 30') + lbl(14, 274, 90, 'Gletscher 60') + lbl(216, 194, 58, 'Grat 85') + lbl(254, 62, 116, 'Gipfelkreuz 100', '#F5C400')}
  <g class="actors"></g></svg>`;
}
function addActor(svg, cfg, label, x, y, isMe) {
  const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
  g.setAttribute('transform', `translate(${x} ${y})`);
  const w = Math.max(24, label.length * 6.6 + 10);
  const sk = SKINS[cleanAvatar(cfg).skin], ride = sk && sk.ride;
  // Figuren mit Fahrzeug (z. B. Laudi) fahren statt zu laufen
  const body = ride ? `<g class="ride"><svg x="-24" y="-30" width="48" height="30" viewBox="0 0 160 100" overflow="visible">${ride()}</svg></g>`
    : `<g class="body"><svg x="-15" y="-60" width="30" height="60" viewBox="0 0 120 240" overflow="visible">${avatarInner(cfg)}</svg></g>`;
  const ly = ride ? -50 : -80;
  g.innerHTML = `${body}
    <rect x="${-w / 2}" y="${ly}" width="${w}" height="16" rx="4" fill="${isMe ? '#D7263D' : '#fff'}"/>
    <text x="0" y="${ly + 12}" text-anchor="middle" class="tag" fill="${isMe ? '#fff' : '#13263B'}">${esc(label)}</text>`;
  $('.actors', svg).appendChild(g);
  return { g, x, y, ride: !!ride, rideSound: (sk && sk.rideSound) || 'motor', speed: !!(sk && sk.speed), flip: !!(sk && sk.flip) };
}
// Effekte für den Sprint: Windstreifen, Nachbilder, Staubwolke
function fxLayer(actor) { return actor.g.parentNode; }
function fxAdd(actor, html, ms) {
  const layer = fxLayer(actor); if (!layer) return;
  const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
  g.innerHTML = html; layer.insertBefore(g, actor.g);
  setTimeout(() => g.remove(), ms);
  return g;
}
function windFx(actor, dx, dy) {
  const len = Math.hypot(dx, dy) || 1, ux = dx / len, uy = dy / len;
  // Streifen zeigen nach hinten (gegen die Laufrichtung)
  const lines = [-46, -30, -14].map((oy, k) => {
    const sx = actor.x - ux * (10 + k * 4), sy = actor.y + oy + (Math.random() * 6 - 3);
    const l = 22 + Math.random() * 18;
    const d = `M${sx.toFixed(1)} ${sy.toFixed(1)} l${(-ux * l).toFixed(1)} ${(-uy * l).toFixed(1)}`, w = 2.6 - k * 0.5;
    return `<path class="wind" d="${d}" stroke="#7F9BB3" stroke-width="${(w + 1.6).toFixed(1)}" stroke-linecap="round" opacity=".35"/><path class="wind" d="${d}" stroke="#fff" stroke-width="${w.toFixed(1)}" stroke-linecap="round"/>`;
  }).join('');
  fxAdd(actor, lines, 600);
  if (Math.random() < 0.55) {
    const ghost = $('.body', actor.g).cloneNode(true);
    const g = fxAdd(actor, '', 350);
    if (g) { g.setAttribute('class', 'ghost'); g.setAttribute('transform', `translate(${actor.x.toFixed(1)} ${actor.y.toFixed(1)})`); g.appendChild(ghost); }
  }
}
function dust(actor, x, y) {
  const puffs = Array.from({ length: 6 }, (_, k) => `<circle class="dust" cx="${(x + (k - 2.5) * 5).toFixed(1)}" cy="${(y - 2).toFixed(1)}" r="${3 + Math.random() * 3}" fill="#E8E2D4" style="--dx:${(k - 2.5) * 6}px"/>`).join('');
  fxAdd(actor, puffs, 700);
}
function routeTo(t) {
  if (t < 0) return [START];
  return [START, ...STATIONS.slice(0, t + 1)];
}
// Lässt einen Avatar zur Station seiner Stufe laufen
function walk(actor, t, dx = 0, withSound = true) {
  return new Promise((done) => {
    const pts = routeTo(t).map(([x, y]) => [x + dx, y]);
    const segs = []; let total = 0;
    for (let i = 1; i < pts.length; i++) { const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); segs.push(l); total += l; }
    const place = (x, y) => { actor.g.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)})`); actor.x = x; actor.y = y; };
    const end = () => {
      const [x, y] = pts[pts.length - 1]; place(x, y);
      if (actor.ride) $('.ride', actor.g).removeAttribute('transform');
      if ((actor.speed || actor.flip) && !reduced) { $('.body', actor.g).removeAttribute('transform'); dust(actor, x, y); }
      if (t === 4) { pose(actor.g, 0, 150, -150); if (withSound) sfx.summit(); }
      else if (t < 0) { pose(actor.g, 0, 40, -40); actor.g.querySelector('.mouth')?.setAttribute('d', 'M55 61 Q60 57 65 61'); if (withSound) sfx.timeout(); }
      else { pose(actor.g, 0, 25, -25); if (withSound) sfx.ok(t); }
      done();
    };
    place(...pts[0]);
    if (reduced || total < 1) return end();
    // Eyouel („Speed“): sprintet viermal so schnell und hinterlässt Wind
    const fast = actor.speed, speed = fast ? 640 : 165, dur = total / speed * 1000, t0 = performance.now();
    let lastStep = 0, lastFx = -999;
    if (fast) { dust(actor, ...pts[0]); if (withSound) sfx.whoosh(); }
    const frame = (now) => {
      const el = now - t0; const k = Math.min(1, el / dur); let d = k * total, i = 0;
      while (i < segs.length - 1 && d > segs[i]) { d -= segs[i]; i++; }
      const f = segs[i] ? d / segs[i] : 1;
      place(pts[i][0] + (pts[i + 1][0] - pts[i][0]) * f, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f);
      const a = Math.sin(el / 1000 * (fast ? 34 : 13)) * (fast ? 40 : 26);
      pose(actor.g, a, -a * 0.8, -a * 0.8);
      // Zaziki: ein paar Schritte, dann ein Purzelbaum in Laufrichtung (Arme nach oben, kleiner Hüpfer)
      if (actor.flip) {
        const P = 1150, ROLL = 700, c = el % P, cyc = Math.floor(el / P);
        const dir = pts[i + 1][0] - pts[i][0] < 0 ? -1 : 1, body = $('.body', actor.g);
        if (c > P - ROLL) {
          const q = (c - (P - ROLL)) / ROLL, e = q < 0.5 ? 2 * q * q : 1 - 2 * (1 - q) * (1 - q);
          pose(actor.g, 0, 165, -165);
          body.setAttribute('transform', `translate(0 ${(-9 * Math.sin(Math.PI * q)).toFixed(1)}) rotate(${(360 * e * dir).toFixed(1)} 0 -30)`);
          if (actor.flipCyc !== cyc) { actor.flipCyc = cyc; if (withSound) sfx.flip(); }
        } else if (body.hasAttribute('transform')) { body.removeAttribute('transform'); dust(actor, actor.x, actor.y); }
      }
      if (fast) {
        const dx = pts[i + 1][0] - pts[i][0], dy = pts[i + 1][1] - pts[i][1];
        $('.body', actor.g).setAttribute('transform', `rotate(${dx < 0 ? -16 : 16} 0 -20)`);
        if (el - lastFx > 45) { lastFx = el; windFx(actor, dx, dy); }
      }
      if (actor.ride) {
        const dx = pts[i + 1][0] - pts[i][0], dy = pts[i + 1][1] - pts[i][1];
        const ang = Math.atan2(dy, Math.abs(dx)) * 180 / Math.PI;
        $('.ride', actor.g).setAttribute('transform', `${dx < 0 ? 'scale(-1 1) ' : ''}rotate(${ang.toFixed(1)})`);
      }
      if (withSound && !fast && el - lastStep > (actor.ride ? 140 : 300)) { lastStep = el; if (actor.ride) (sfx[actor.rideSound] || sfx.motor)(); else sfx.step(); }
      if (k < 1) requestAnimationFrame(frame); else end();
    };
    requestAnimationFrame(frame);
  });
}

// ---------- Gipfel-Moment: ein Berg wurde überholt ----------
let peakT = 0, peakDone = null;
function closePeak() {
  const el = $('#peak'); if (!el || !el.classList.contains('on')) return;
  clearTimeout(peakT); el.classList.remove('on'); el.classList.add('off');
  setTimeout(() => { el.classList.remove('off'); el.innerHTML = ''; }, 350);
  if (peakDone) { const d = peakDone; peakDone = null; d(); }
}
function celebrate(mountain, meters) {
  const [name, height, fact] = mountain;
  const top = name === 'Everest';
  let el = $('#peak');
  if (!el) {
    el = document.createElement('div'); el.id = 'peak'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true');
    document.body.appendChild(el);
    el.onclick = () => closePeak();
  }
  // Schneehöhe wächst mit der Berghöhe
  const snow = Math.min(0.62, 0.18 + height / 8849 * 0.44);
  const sy = (y) => 150 + (430 - 150) * y;
  const snowY = sy(snow);
  const colors = ['#F5C400', '#D7263D', '#3B8FC4', '#7DB861', '#fff', '#F39C12'];
  const confetti = reduced ? '' : Array.from({ length: 70 }, (_, i) => {
    const x = Math.random() * 100, d = 1.6 + Math.random() * 1.6, del = 1.3 + Math.random() * 0.9, r = Math.random() * 720 - 360, w = 6 + Math.random() * 6;
    return `<i style="left:${x}%;width:${w}px;height:${w * 0.45}px;background:${colors[i % colors.length]};animation-duration:${d}s;animation-delay:${del}s;--r:${r}deg"></i>`;
  }).join('');
  el.className = top ? 'gold' : '';
  el.innerHTML = `
  <div class="pk-in">
    <svg class="pk-scene" viewBox="0 0 390 430" aria-hidden="true">
      <defs>
        <radialGradient id="pkSun" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="${top ? '#FFF2B0' : '#FFE9A8'}"/><stop offset="1" stop-color="${top ? '#F5C400' : '#FFB347'}" stop-opacity="0"/></radialGradient>
        <linearGradient id="pkRock" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#6B7888"/><stop offset="1" stop-color="#2E3A48"/></linearGradient>
      </defs>
      <g class="pk-rays" style="transform-origin:195px 150px">${Array.from({ length: 16 }, (_, i) => `<path d="M195 150 L${195 + Math.cos(i / 16 * 6.283 - 0.08) * 420} ${150 + Math.sin(i / 16 * 6.283 - 0.08) * 420} L${195 + Math.cos(i / 16 * 6.283 + 0.08) * 420} ${150 + Math.sin(i / 16 * 6.283 + 0.08) * 420}Z" fill="#fff" opacity=".07"/>`).join('')}</g>
      <circle cx="195" cy="150" r="140" fill="url(#pkSun)" class="pk-sun"/>
      <g class="pk-mtn">
        <path d="M-10 430 L90 300 L130 330 L195 150 L262 290 L300 260 L400 430Z" fill="url(#pkRock)"/>
        <path d="M195 150 L262 290 L300 260 L400 430 L250 430 L215 260Z" fill="#000" opacity=".22"/>
        <path d="M195 150 L${195 - (snowY - 150) * 0.36} ${snowY} L${195 - (snowY - 150) * 0.2} ${snowY - 14} L${195 - (snowY - 150) * 0.05} ${snowY + 4} L${195 + (snowY - 150) * 0.12} ${snowY - 12} L${195 + (snowY - 150) * 0.24} ${snowY + 2} L${195 + (snowY - 150) * 0.37} ${snowY - 6}Z" fill="#fff"/>
      </g>
      <g class="pk-flag"><path d="M209 146 V84" stroke="#13263B" stroke-width="3" stroke-linecap="round"/><path class="pk-cloth" d="M210 86 Q232 80 254 88 Q240 96 254 106 Q232 98 210 104Z" fill="${top ? '#F5C400' : '#D7263D'}"/></g>
      <g class="pk-av"><svg x="168" y="86" width="32" height="64" viewBox="0 0 120 240" overflow="visible">${avatarInner(me.avatar)}</svg></g>
    </svg>
    <div class="pk-text">
      <div class="pk-badge">${top ? 'Gipfel der Welt!' : 'Gipfel überholt!'}</div>
      <div class="pk-name">${esc(name)}</div>
      <div class="pk-m">${fmt(height)} m</div>
      <p class="pk-fact">${esc(fact || '')}<br><span>Du bist jetzt auf <b>${fmt(meters)} m</b></span></p>
      <button class="btn pk-btn" type="button">Weiter klettern</button>
    </div>
    <div class="pk-stamp">bezwungen</div>
    <div class="pk-confetti">${confetti}</div>
  </div>`;
  pose($('.pk-av', el), 0, 155, -155);
  el.classList.remove('off'); void el.offsetWidth; el.classList.add('on');
  sfx.fanfare(top);
  if (navigator.vibrate) try { navigator.vibrate(top ? [80, 60, 80, 60, 200] : [60, 40, 120]); } catch (e) { /* egal */ }
  clearTimeout(peakT); peakT = setTimeout(closePeak, top ? 9000 : 7000);
  setTimeout(() => { const b = $('.pk-btn', el); if (b) b.focus({ preventScroll: true }); }, 50);
  return new Promise((res) => { peakDone = res; });
}

// ---------- Start ----------
async function boot() {
  document.title = GAME_NAME; $('#loadName').textContent = GAME_NAME;
  try {
    const res = await fetch('data/fragen.json', { cache: 'no-cache' });
    Q = await res.json();
    IDX = [];
  } catch (e) {
    $('#s-load p').textContent = 'Die Fragen konnten nicht geladen werden. Bitte Seite neu laden.';
    return;
  }
  me = loadProfile();
  isOnline = await net.connect();
  if (isOnline) {
    try {
      const acc = net.account(), uid = net.myId();
      if (me && me.uid && me.uid !== uid) me = null; // lokales Profil gehört zu einem anderen Konto
      const remote = await net.loadMe();
      if (remote && remote.nick) {
        const rN = (remote.stats?.answers || 0), lN = (me?.stats?.answers || 0);
        if (!me || rN >= lN) { me = fromRemote(remote); if (typeof (remote.stats || {}).coins !== 'number') persist(); }
        else persist();
        saveProfile(me);
      } else if (me) persist();
      else if (!acc.anon) { me = newProfile(acc.name, randomAvatar()); persist(); }
    } catch (e) { console.warn(e); }
  }
  const m = location.hash.match(/^#raum-(\d{4})$/);
  const code = m && m[1];
  if (code) history.replaceState(null, '', location.pathname);
  if (me && ensureCoins(me.stats)) persist();
  if (!me) { if (isOnline) welcome(code); else offlineScreen(code); }
  else if (code && isOnline) joinGroup(code);
  else if (isOnline && savedRoom()) joinGroup(savedRoom(), true);
  else home();
}
const fromRemote = (r) => { const st = { ...r.stats }; ensureCoins(st); return { nick: r.nick, avatar: cleanAvatar(r.avatar), created: r.created || today(), stats: st, uid: net.myId() }; };
const NAME_RE = /^[A-Za-zÄÖÜäöüß0-9_-]{3,16}$/;
const nameHint = 'Erlaubt: Buchstaben, Zahlen, _ und -, 3 bis 16 Zeichen.';
const after = (code) => { if (code && isOnline) joinGroup(code); else home(); };

// ---------- Keine Verbindung ----------
const OFFLINE_HELP = `<ul style="margin:6px 0 0;padding-left:20px">
  <li>Prüf, ob du Internet hast (WLAN oder mobile Daten).</li>
  <li>Öffne Kraxl direkt in Chrome oder Safari, nicht im Browser von WhatsApp, Instagram oder TikTok.</li>
  <li>Schalte Werbeblocker oder Datenschutz-Schutzschilde für diese Seite aus.</li>
  <li>Im Schul- oder Firmen-WLAN kann Firebase gesperrt sein. Probier es mit mobilen Daten.</li></ul>`;
function offlineScreen(code) {
  const el = $('#s-welcome');
  el.innerHTML = `
  <div class="sky"><div class="topbar"><div class="sign">${esc(GAME_NAME)}</div></div><div style="margin-top:-30px">${scene({ labels: false, mh: 260 })}</div></div>
  <div class="pad" style="display:flex;flex-direction:column;gap:14px;flex:1">
    <h1 style="font-size:32px">Keine Verbindung zum Server</h1>
    <p style="margin:0">Ohne Verbindung kannst du kein Konto erstellen und dich nicht anmelden. Deine Freunde finden dich dann nicht.</p>
    <div class="empty" style="color:var(--ink)"><b>Das hilft meistens:</b>${OFFLINE_HELP}</div>
    <button class="btn" data-act="retry">Nochmal verbinden</button>
    <button class="btn2" data-act="offline">Trotzdem offline spielen (ohne Konto)</button>
    <small class="mute">Fehler: ${esc(net.whyOffline() || 'unbekannt')}</small>
  </div>`;
  el.onclick = (e) => {
    const b = e.target.closest('[data-act]'); if (!b) return;
    if (b.dataset.act === 'retry') location.reload();
    if (b.dataset.act === 'offline') setup(true, code);
  };
  show('s-welcome');
}

// ---------- Willkommen, Anmelden, Konto sichern ----------
function welcome(code) {
  const el = $('#s-welcome');
  el.innerHTML = `
  <div class="sky"><div class="topbar"><div class="sign">${esc(GAME_NAME)}</div></div><div style="margin-top:-30px">${scene({ labels: false, mh: 340 })}</div></div>
  <div class="pad" style="display:flex;flex-direction:column;gap:14px;flex:1">
    <h1 style="font-size:34px">Das Quiz, bei dem seltene Antworten dich auf den Gipfel bringen.</h1>
    <p class="mute" style="margin:0">Mit deinem Spielernamen und Passwort kommst du auf jedem Gerät in dein Konto.</p>
    <button class="btn" data-act="new">Neu hier? Konto erstellen</button>
    <button class="btn2" data-act="login">Ich habe schon ein Konto</button>
  </div>`;
  el.onclick = (e) => {
    const b = e.target.closest('[data-act]'); if (!b) return;
    if (b.dataset.act === 'new') setup(true, code);
    if (b.dataset.act === 'login') loginScreen(code);
  };
  show('s-welcome');
}

function loginScreen(code) {
  const el = $('#s-login');
  el.innerHTML = `
  <div class="sky pad"><button class="icon" data-act="back" aria-label="Zurück">←</button><h1 style="font-size:34px;margin-top:12px">Anmelden</h1></div>
  <form class="pad" id="loginF" style="display:flex;flex-direction:column;gap:12px">
    <label for="lName" style="font-weight:700;font-size:14px">Spielername</label>
    <input id="lName" class="field" autocomplete="username" autocapitalize="off" spellcheck="false">
    <label for="lPw" style="font-weight:700;font-size:14px">Passwort</label>
    <input id="lPw" class="field" type="password" autocomplete="current-password">
    <p class="err" id="lErr"></p>
    <button class="btn" id="lBtn">Anmelden</button>
    <button type="button" class="btn2" data-act="new">Noch kein Konto? Konto erstellen</button>
    <p class="mute" style="font-size:14px;margin:0">Passwort vergessen? Dann frag den Admin des Spiels. Er kann das Konto in Firebase zurücksetzen.</p>
  </form>`;
  el.onclick = (e) => {
    const b = e.target.closest('[data-act]'); if (!b) return;
    if (b.dataset.act === 'back') { if (me) home(); else welcome(code); }
    if (b.dataset.act === 'new') { if (me) secureScreen(); else setup(true, code); }
  };
  $('#loginF', el).onsubmit = async (e) => {
    e.preventDefault();
    const name = $('#lName', el).value.trim(), pw = $('#lPw', el).value;
    if (!name || !pw) { $('#lErr', el).textContent = 'Bitte Name und Passwort eingeben.'; return; }
    const btn = $('#lBtn', el); btn.disabled = true; btn.textContent = 'Melde an …';
    if (isOnline) { stopSocial(); await net.stopPresence(); }
    const err = await net.login(name, pw);
    if (err) { $('#lErr', el).textContent = err; btn.disabled = false; btn.textContent = 'Anmelden'; return; }
    let remote = null;
    try { remote = await net.loadMe(); } catch (e2) { console.warn(e2); }
    me = remote && remote.nick ? fromRemote(remote) : newProfile(net.account().name || name, randomAvatar());
    persist();
    toast(`Willkommen zurück, ${me.nick}!`);
    after(code);
  };
  show('s-login'); setTimeout(() => $('#lName', el).focus(), 50);
}

function secureScreen() {
  const el = $('#s-secure');
  const suggestion = NAME_RE.test(me.nick) ? me.nick : '';
  el.innerHTML = `
  <div class="sky pad"><button class="icon" data-act="back" aria-label="Zurück">←</button><h1 style="font-size:34px;margin-top:12px">Konto erstellen</h1>
    <p style="margin:6px 0 0">Dein bisheriger Fortschritt bleibt erhalten. Danach kommst du mit Name und Passwort auf jedem Gerät in dein Konto.</p></div>
  <form class="pad" id="secF" style="display:flex;flex-direction:column;gap:12px">
    <label for="sName" style="font-weight:700;font-size:14px">Spielername</label>
    <input id="sName" class="field" maxlength="16" value="${esc(suggestion)}" autocomplete="username" autocapitalize="off" spellcheck="false">
    <small class="mute">${nameHint} Der Name kann später nicht mehr geändert werden.</small>
    <label for="sPw" style="font-weight:700;font-size:14px">Passwort</label>
    <input id="sPw" class="field" type="password" autocomplete="new-password">
    <label for="sPw2" style="font-weight:700;font-size:14px">Passwort wiederholen</label>
    <input id="sPw2" class="field" type="password" autocomplete="new-password">
    <p class="err" id="sErr"></p>
    <button class="btn" id="sBtn">Konto erstellen</button>
    <button type="button" class="btn2" data-act="back">Später</button>
  </form>`;
  el.onclick = (e) => { if (e.target.closest('[data-act="back"]')) home(); };
  $('#secF', el).onsubmit = async (e) => {
    e.preventDefault();
    const name = $('#sName', el).value.trim(), pw = $('#sPw', el).value, pw2 = $('#sPw2', el).value;
    const bad = checkAccount(name, pw, pw2); if (bad) { $('#sErr', el).textContent = bad; return; }
    const btn = $('#sBtn', el); btn.disabled = true; btn.textContent = 'Erstelle Konto …';
    const err = await net.register(name, pw);
    if (err) { $('#sErr', el).textContent = err; btn.disabled = false; btn.textContent = 'Konto erstellen'; return; }
    me.nick = name; persist();
    toast('Konto erstellt! Jetzt kannst du dich überall anmelden.');
    home();
  };
  show('s-secure');
}

function checkAccount(name, pw, pw2) {
  if (!NAME_RE.test(name)) return 'Dieser Name geht nicht. ' + nameHint;
  if (pw.length < 6) return 'Das Passwort braucht mindestens 6 Zeichen.';
  if (pw !== pw2) return 'Die beiden Passwörter sind nicht gleich.';
  return null;
}

// ---------- Avatar-Editor und Spitzname ----------
function setup(first, pendingCode) {
  const draft = { nick: me?.nick || '', pw: '', pw2: '', avatar: cleanAvatar(me?.avatar || randomAvatar()) };
  const needAcc = first && isOnline;                          // neues Konto anlegen
  const locked = !first && isOnline && !net.account().anon;   // Kontoname ist fest
  let tab = 0;
  const el = $('#s-setup');
  const render = () => {
    const opts = EDITOR_TABS[tab][1].map((k) => {
      const [label, type, list] = OPTIONS[k];
      if (type === 'col') {
        const v = draft.avatar[k];
        const rgb = `R ${parseInt(v.slice(1, 3), 16)} · G ${parseInt(v.slice(3, 5), 16)} · B ${parseInt(v.slice(5, 7), 16)}`;
        return `<div><b style="font-size:14px">${label}</b><div class="colrow" style="margin-top:8px"><input type="color" data-col="${k}" value="${v}" aria-label="${label} wählen"><div><b>${rgb}</b><div class="mute" style="font-size:13px">Antippen und jede Farbe wählen</div></div></div></div>`;
      }
      const btns = list.map(([id, txt]) => {
        const on = type === 'multi' ? !!draft.avatar.extras[id] : draft.avatar[k] === id;
        return `<button class="opt ${on ? 'on' : ''}" data-k="${k}" data-v="${id}" aria-pressed="${on}">${txt}</button>`;
      }).join('');
      return `<div><b style="font-size:14px">${label}</b><div class="row" style="flex-wrap:wrap;margin-top:8px">${btns}</div></div>`;
    }).join('');
    el.innerHTML = `
    <div class="sky" style="height:290px;overflow:hidden;flex:none">
      <svg viewBox="0 0 390 290" preserveAspectRatio="xMidYMax slice" style="position:absolute;inset:0;width:100%;height:100%" aria-hidden="true">
        <path d="M0 200 L70 140 L130 180 L200 110 L270 170 L330 130 L390 180 V290 H0Z" fill="#B9D3E6"/>
        <path d="M90 290 Q110 258 195 256 Q280 258 300 290Z" fill="#5B6878"/><path d="M118 268 Q195 252 272 268 Q195 262 118 268Z" fill="#7DB861"/></svg>
      <h1 style="position:absolute;left:18px;top:16px;font-size:30px">${first ? 'Erstelle deinen Kletterer' : 'Dein Kletterer'}</h1>
      <button class="pill" data-act="rnd" style="position:absolute;right:14px;top:58px">${ICON.dice} Zufällig</button>
      <div id="prev" style="position:absolute;left:50%;bottom:20px;width:120px;height:240px;margin-left:-60px">${avatarSVG(draft.avatar)}</div>
    </div>
    <div class="pad" style="padding-bottom:6px;display:flex;flex-direction:column;gap:6px">
      <label for="nick" style="font-weight:700;font-size:14px">${needAcc || locked ? 'Spielername' : 'Spitzname'}</label>
      <input id="nick" class="field" maxlength="16" placeholder="z. B. Bergziege" value="${esc(draft.nick)}" autocomplete="${needAcc ? 'username' : 'off'}" autocapitalize="off" spellcheck="false" ${locked ? 'disabled' : ''}>
      ${needAcc ? `<small class="mute">${nameHint} Damit meldest du dich auf jedem Gerät an.</small>
      <label for="pw" style="font-weight:700;font-size:14px;margin-top:6px">Passwort</label>
      <input id="pw" class="field" type="password" autocomplete="new-password" value="${esc(draft.pw)}">
      <label for="pw2" style="font-weight:700;font-size:14px">Passwort wiederholen</label>
      <input id="pw2" class="field" type="password" autocomplete="new-password" value="${esc(draft.pw2)}">` : ''}
      ${locked ? '<small class="mute">Der Spielername gehört zu deinem Konto und bleibt gleich.</small>' : ''}
      ${first && !isOnline ? '<small class="err" style="min-height:0">Offline: Es wird kein Konto erstellt. Das kannst du später nachholen, dein Fortschritt bleibt.</small>' : ''}
      <p class="err" id="nickErr"></p>
    </div>
    ${draft.avatar.skin ? `<div class="pad" style="padding-top:0"><div class="empty offline" style="display:flex;gap:10px;align-items:center;flex-wrap:wrap"><span style="flex:1">Du trägst gerade <b>${esc(SKINS[draft.avatar.skin].name)}</b> aus dem Shop. Deine Einstellungen unten gelten wieder, wenn du ihn ablegst.</span><button class="btn2" data-act="skinoff" style="width:auto">Ablegen</button></div></div>` : ''}
    <div class="utabs">${EDITOR_TABS.map((t, i) => `<button data-tab="${i}" class="${i === tab ? 'on' : ''}">${t[0]}</button>`).join('')}</div>
    <div class="pad" style="display:flex;flex-direction:column;gap:16px;flex:1">${opts}</div>
    <div class="pad" style="position:sticky;bottom:0;background:#fff;border-top:1px solid var(--line)">
      <button class="btn" data-act="done">${first ? 'Los, ab ins Basislager' : 'Speichern'}</button>
      ${first ? '' : '<button class="btn2" data-act="cancel" style="margin-top:10px">Abbrechen</button>'}
    </div>`;
    $('.avatar', el).style.cssText = 'width:100%;height:100%';
  };
  render();
  const refreshPrev = () => { $('#prev', el).innerHTML = avatarSVG(draft.avatar); $('#prev .avatar', el).style.cssText = 'width:100%;height:100%'; };
  el.oninput = (e) => {
    if (e.target.id === 'nick') { draft.nick = e.target.value; $('#nickErr', el).textContent = ''; }
    if (e.target.id === 'pw' || e.target.id === 'pw2') { draft[e.target.id] = e.target.value; $('#nickErr', el).textContent = ''; }
    if (e.target.dataset.col) {
      const k = e.target.dataset.col; draft.avatar[k] = e.target.value; refreshPrev();
      const v = e.target.value; e.target.nextElementSibling.querySelector('b').textContent = `R ${parseInt(v.slice(1, 3), 16)} · G ${parseInt(v.slice(3, 5), 16)} · B ${parseInt(v.slice(5, 7), 16)}`;
    }
  };
  el.onclick = async (e) => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.tab) { tab = +b.dataset.tab; render(); return; }
    if (b.dataset.k) {
      const k = b.dataset.k, v = b.dataset.v;
      if (k === 'extras') draft.avatar.extras[v] = !draft.avatar.extras[v]; else draft.avatar[k] = v;
      render(); return;
    }
    if (b.dataset.act === 'rnd') { draft.avatar = { ...cleanAvatar(randomAvatar()), skin: draft.avatar.skin }; render(); return; }
    if (b.dataset.act === 'skinoff') { draft.avatar.skin = ''; render(); return; }
    if (b.dataset.act === 'cancel') { logbook(me); return; }
    if (b.dataset.act === 'done') {
      const nick = locked ? me.nick : draft.nick.trim().replace(/\s+/g, ' ');
      const errEl = $('#nickErr', el);
      if (needAcc) {
        const bad = checkAccount(nick, draft.pw, draft.pw2);
        if (bad) { errEl.textContent = bad; errEl.scrollIntoView({ block: 'center' }); return; }
        b.disabled = true; b.textContent = 'Erstelle Konto …';
        const err = await net.register(nick, draft.pw);
        if (err) { errEl.textContent = err; errEl.scrollIntoView({ block: 'center' }); b.disabled = false; b.textContent = 'Los, ab ins Basislager'; return; }
      } else if (nick.length < 2) { errEl.textContent = 'Der Spitzname braucht mindestens 2 Zeichen.'; $('#nick', el).focus(); return; }
      if (!me || needAcc) me = newProfile(nick, draft.avatar);
      else { me.nick = nick; me.avatar = cleanAvatar(draft.avatar); }
      persist();
      if (first) after(pendingCode); else logbook(me);
    }
  };
  show('s-setup');
}

// ---------- Basislager ----------
function home() {
  stopTimer(); G = null;
  ensureSocial();
  const s = me.stats, td = s.today && s.today.date === today() ? s.today.pts : 0;
  const el = $('#s-home');
  el.innerHTML = `
  <div class="sky">
    <div class="topbar"><div class="sign">${esc(GAME_NAME)}</div><div class="row" style="gap:8px">${coinPill()}${soundBtn()}</div></div>
    <div style="margin-top:-30px">${scene({ labels: false, mh: 300 })}</div>
  </div>
  <div class="pad" style="display:flex;flex-direction:column;gap:14px;flex:1">
    <div><p class="mute" style="margin:0">Servus, ${esc(me.nick)}</p><h1 style="font-size:32px">Wie hoch kommst du heute?</h1></div>
    <div class="stats">
      <div class="stat"><small>Heute beste</small><b>${fmt(toMeters(td))} m</b></div>
      <div class="stat"><small>Gipfelkreuze</small><b>${fmt(s.perlen)}</b></div>
      <div class="stat"><small>Serie</small><b>${liveStreak(s)} ${liveStreak(s) === 1 ? 'Tag' : 'Tage'}</b></div>
    </div>
    <button class="btn" data-act="solo">Solo losklettern</button>
    <div class="row">
      <button class="btn2" data-act="create" style="flex:1.1">Seilschaft gründen</button>
      <form class="row" id="joinF" style="flex:1;gap:6px">
        <label for="code" style="position:absolute;left:-9999px">Raumcode</label>
        <input id="code" class="field" inputmode="numeric" maxlength="4" placeholder="Code" autocomplete="off" style="min-height:48px;letter-spacing:.12em;text-align:center">
        <button class="icon" style="background:var(--ink);color:#fff;border-radius:12px;width:48px;height:48px" aria-label="Raum beitreten">→</button>
      </form>
    </div>
    ${isOnline ? '' : `<div class="empty offline"><b>⚠️ Du bist offline und hast kein Konto.</b><br>Solo geht trotzdem. Für Konto, Freunde, Rangliste und Seilschaft brauchst du eine Verbindung. Dein Fortschritt bleibt erhalten.${OFFLINE_HELP}<button class="btn" data-act="retry" style="margin-top:10px">Nochmal verbinden</button></div>`}
    ${isOnline && net.account().anon ? '<div class="empty" style="display:flex;flex-direction:column;gap:10px"><span>Erstelle ein Konto mit Spielername und Passwort, dann kannst du auf jedem Gerät weiterspielen.</span><div class="row"><button class="btn2" data-act="secure">Konto erstellen</button><button class="btn2" data-act="login">Anmelden</button></div></div>' : ''}
  </div>${nav('home')}`;
  const sv = $('svg.scene', el);
  const t = td >= 600 ? 4 : td >= 450 ? 3 : td >= 300 ? 2 : td >= 150 ? 1 : 0;
  const a = addActor(sv, me.avatar, me.nick, ...(td ? STATIONS[t] : START), true);
  pose(a.g, 0, 20, -20);
  el.onclick = (e) => {
    const b = e.target.closest('[data-act]'); if (!b) return;
    if (b.dataset.act === 'solo') startSolo();
    if (b.dataset.act === 'retry') location.reload();
    if (b.dataset.act === 'coins') shop();
    if (b.dataset.act === 'create') createGroup();
    if (b.dataset.act === 'secure') secureScreen();
    if (b.dataset.act === 'login') loginScreen();
  };
  $('#joinF', el).onsubmit = (e) => {
    e.preventDefault(); const c = $('#code', el).value.trim();
    if (!/^\d{4}$/.test(c)) { toast('Der Raumcode hat 4 Ziffern.'); return; }
    joinGroup(c);
  };
  show('s-home');
}

// ---------- Fragen auswählen ----------
function pickQuestions(n) {
  let recent = [];
  try { recent = JSON.parse(localStorage.getItem('gq-recent')) || []; } catch (e) { /* egal */ }
  let pool = Q.map((q) => q.id).filter((id) => !recent.includes(id));
  if (pool.length < n) pool = Q.map((q) => q.id);
  for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
  const pick = pool.slice(0, n);
  try { localStorage.setItem('gq-recent', JSON.stringify([...pick, ...recent].slice(0, 28))); } catch (e) { /* egal */ }
  return pick;
}

// ---------- Eine Frage ----------
function startSolo() {
  G = { mode: 'solo', qs: pickQuestions(ROUND_QUESTIONS), i: 0, items: [], stats: {} };
  if (isOnline) net.loadQStats(G.qs).then((st) => { if (G) G.stats = st; });
  ask();
}

// ---------- Mitlernen ----------
// Die feste Stufe aus der Fragendatei wird mit euren echten Antworten verrechnet.
// Je mehr Antworten es zu einer Frage gibt, desto stärker zählen sie (höchstens zu 75 %).
function crowdInfo(qid, entry) {
  const st = G && G.stats && G.stats[qid];
  const key = norm(entry.name);
  const n = st && +st.n > 0 ? +st.n : 0;
  const c = n && st.c ? +st.c[key] || 0 : 0;
  let t = entry.tier;
  if (n >= 10 && c > 0) {
    const share = c / n;
    const crowd = share >= 0.2 ? 0 : share >= 0.08 ? 1 : share >= 0.03 ? 2 : share >= 0.015 ? 3 : 4;
    const w = Math.min(0.75, n / 80);
    t = Math.max(0, Math.min(4, Math.round(w * crowd + (1 - w) * entry.tier)));
  }
  return { t, c, n, key };
}
function countOnce(qid, key) {
  if (!isOnline) return;
  let done = [];
  try { done = JSON.parse(localStorage.getItem('gq-counted')) || []; } catch (e) { /* egal */ }
  const id = `${qid}:${key}`;
  if (done.includes(id)) return; // jede Antwort zählt pro Gerät nur einmal
  done.push(id);
  try { localStorage.setItem('gq-counted', JSON.stringify(done.slice(-3000))); } catch (e) { /* egal */ }
  net.countAnswer(qid, key);
}
function stopTimer() { cancelAnimationFrame(timer); timer = 0; }

function altiSVG(meters) {
  const top = 20, bot = 660, y = (m) => bot - Math.min(m, 8849) / 8849 * (bot - top);
  const marks = MOUNTAINS.filter(([n]) => ['Brocken', 'Zugspitze', 'Matterhorn', 'Kilimandscharo', 'Everest'].includes(n));
  return `<svg viewBox="0 0 84 680" preserveAspectRatio="xMidYMin meet" aria-label="Höhenmesser: ${fmt(meters)} Meter">
    <path d="M42 ${top} V${bot}" stroke="#B9D3E6" stroke-width="8" stroke-linecap="round"/>
    <path d="M42 ${y(meters)} V${bot}" stroke="#5B6878" stroke-width="8" stroke-linecap="round"/>
    ${marks.map(([n, m]) => `<path d="M33 ${y(m)} h18" stroke="#13263B" stroke-width="2"/><text x="42" y="${y(m) - 16}" text-anchor="middle" font-family="Barlow, sans-serif" font-size="11" font-weight="700" fill="#13263B">${n === 'Kilimandscharo' ? 'Kilimand.' : n}</text><text x="42" y="${y(m) - 4}" text-anchor="middle" font-family="Barlow, sans-serif" font-size="11" fill="#4A5A6B">${fmt(m)}</text>`).join('')}
    <circle cx="42" cy="${y(meters)}" r="11" fill="#F5C400" stroke="#13263B" stroke-width="3"/></svg>`;
}

function ask() {
  const qid = G.qs[G.i], q = Q[qid], idx = idxOf(qid);
  const pts = G.items.reduce((a, b) => a + b.p, 0);
  const el = $('#s-q');
  el.innerHTML = `
  <div class="qtop">
    <button class="icon" data-act="quit" aria-label="Runde abbrechen">${ICON.x}</button>
    <div class="dots" aria-label="Frage ${G.i + 1} von ${G.qs.length}">${G.qs.map((_, k) => `<i class="${k === G.i ? 'now' : ''}" style="${G.items[k] ? `background:${tierOf(G.items[k].t).color}` : ''}"></i>`).join('')}</div>
    ${soundBtn()}
  </div>
  <div class="qbody">
    <div class="alti">${altiSVG(toMeters(pts))}</div>
    <div class="qmain">
      <div class="row" style="justify-content:space-between">
        <div class="disp" style="font-size:26px">${fmt(toMeters(pts))} m</div>
        <div class="ring" id="ring"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="42" fill="none" stroke="#DCE5EC" stroke-width="10"/><circle id="arc" cx="50" cy="50" r="42" fill="none" stroke="#13263B" stroke-width="10" stroke-linecap="round" stroke-dasharray="263.9"/></svg><b id="secs">${SECONDS}</b></div>
      </div>
      <div><p class="mute" style="margin:0 0 6px;font-weight:600;font-size:14px">Frage ${G.i + 1} von ${G.qs.length} · ${esc(q.cat)}${G.mode === 'group' ? ' · Seilschaft' : ''}</p><h2 id="qText">${esc(q.q)}</h2></div>
      <form id="ansF" style="display:flex;flex-direction:column;gap:10px">
        <label for="ans" class="mute" style="font-weight:600;font-size:14px">Deine Antwort</label>
        <input id="ans" class="field" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="send" style="border-color:var(--ink)">
        <button class="btn">Antworten</button>
      </form>
      <p class="err" id="why"></p>
      <div class="chips" id="tried"></div>
      <p class="mute" style="margin:auto 0 0;font-size:14px">Je seltener deine Antwort, desto höher geht es. Die erste anerkannte Antwort zählt.</p>
    </div>
  </div>`;
  const input = $('#ans', el), tried = [];
  G.tried = tried;
  show('s-q'); setTimeout(() => input.focus(), 50);
  el.onclick = (e) => { if (e.target.closest('[data-act="quit"]')) quitRound(); };
  $('#ansF', el).onsubmit = (e) => {
    e.preventDefault();
    const v = input.value.trim(); if (!v) return;
    const r = match(idx, v);
    if (r && r.entry) { answered(r.entry); return; }
    sfx.wrong();
    input.classList.remove('shake'); void input.offsetWidth; input.classList.add('shake');
    $('#why', el).textContent = r && r.reject ? r.reject : 'Nicht anerkannt. Weiter raten!';
    tried.push(v); $('#tried', el).innerHTML = tried.slice(-8).map((t) => `<span>${esc(t)}</span>`).join('');
    input.value = '';
  };
  const deadline = performance.now() + SECONDS * 1000;
  let lastSec = SECONDS;
  const tick = () => {
    const left = Math.max(0, deadline - performance.now()), sec = Math.ceil(left / 1000);
    $('#secs', el).textContent = sec;
    $('#arc', el).style.strokeDashoffset = 263.9 * (1 - left / (SECONDS * 1000));
    $('#ring', el).classList.toggle('low', left < 6000);
    $('#arc', el).style.stroke = left < 6000 ? '#D7263D' : '#13263B';
    if (sec !== lastSec) { lastSec = sec; if (sec <= 5 && sec > 0) sfx.tick(); }
    if (left <= 0) { answered(null); return; }
    timer = requestAnimationFrame(tick);
  };
  stopTimer(); timer = requestAnimationFrame(tick);
}

function quitRound() {
  if (G && G.mode === 'group') { leaveGroup(); return; }
  stopTimer(); home();
}

function answered(entry) {
  stopTimer();
  const qid = G.qs[G.i], q = Q[qid];
  lastTries = { qid, list: [...new Set(G.tried || [])] };
  const ci = entry ? crowdInfo(qid, entry) : null;
  const t = ci ? ci.t : -1;
  const item = { q: q.q, cat: q.cat, a: entry ? entry.name : null, t, p: t >= 0 ? TIERS[t].pts : 0 };
  if (ci) { G.crowd = { c: ci.c, n: ci.n, moved: ci.t - entry.tier }; countOnce(qid, ci.key); } else G.crowd = null;
  G.items[G.i] = item;
  if (G.mode === 'group') return groupAnswered(item);
  reveal(item);
}

// ---------- Auflösung (Solo) ----------
// Höhenleiter: zeigt nur, auf welcher Stufe man gelandet ist (ohne Beispielantworten, damit nichts verraten wird)
function tierLadder(mineTier) {
  return [4, 3, 2, 1, 0].map((t) => `<div class="tierrow ${mineTier === t ? 'me' : ''}" style="${mineTier === t ? '' : 'opacity:.55'}"><span class="tdot" style="background:${TIERS[t].color}"></span><span style="flex:1"><b>${TIERS[t].name}</b></span><b>${TIERS[t].pts} P</b>${mineTier === t ? '<b style="margin-left:8px">← du</b>' : ''}</div>`).join('');
}

function reveal(item) {
  const qid = G.qs[G.i], pts = G.items.reduce((a, b) => a + b.p, 0);
  const before = toMeters(pts - item.p), now = toMeters(pts);
  const passed = MOUNTAINS.filter(([, m]) => m > before && m <= now).pop();
  const ti = tierOf(item.t);
  const el = $('#s-rev');
  el.innerHTML = `
  <div class="sky" style="position:relative">${scene({ mh: 320 })}<div class="pill" style="position:absolute;left:12px;top:12px;font-size:14px">Frage ${G.i + 1} · ${esc(Q[qid].cat)}</div></div>
  <div class="pad" style="display:flex;flex-direction:column;gap:12px;flex:1">
    <div class="row" style="justify-content:space-between;align-items:flex-end">
      <div><h1 class="big confetti" style="color:${item.t === 4 ? '#B51F34' : item.t < 0 ? 'var(--mute)' : 'var(--ink)'}">${item.t < 0 ? 'Zeit abgelaufen' : ti.name + '!'}</h1>
      <p style="margin:6px 0 0;font-size:17px">${item.a ? `Deine Antwort: <b>${esc(item.a)}</b>` : 'Diesmal kein Schritt nach oben.'}</p></div>
      <div style="text-align:right"><div class="disp" style="font-size:34px">+${item.p}</div><div class="mute" style="white-space:nowrap">+${fmt(toMeters(item.p))} m</div></div>
    </div>
    ${passed ? `<div class="note">Jetzt auf ${fmt(now)} m: ${esc(passed[0])} überholt!</div>` : ''}
    ${item.t === 4 ? coinGain(COIN_PERLE, 'für dein Gipfelkreuz') : ''}
    ${reportBox(qid)}
    ${G.crowd && G.crowd.n >= 10 ? `<p class="mute" style="margin:0;font-size:15px">${G.crowd.c === 0 ? 'Diese Antwort hat bei Kraxl noch nie jemand gegeben. Stark! 🎉' : `Diese Antwort kam schon ${G.crowd.c}× bei ${fmt(G.crowd.n)} Antworten auf diese Frage.`}${G.crowd.moved < 0 ? ' Weil sie bei euch so beliebt ist, bringt sie etwas weniger.' : G.crowd.moved > 0 ? ' Weil sie bei euch so selten ist, bringt sie mehr.' : ''}</p>` : ''}
    <div><p class="mute" style="margin:0 0 4px;font-weight:600;font-size:14px">${item.t === 4 ? 'Höher geht es nicht!' : item.t < 0 ? 'Beim nächsten Mal klappt es!' : 'Hier bist du gelandet:'}</p>${tierLadder(item.t)}</div>
    <button class="btn" id="next" style="margin-top:auto">${G.i + 1 < G.qs.length ? 'Weiter' : 'Zum Ergebnis'}</button>
  </div>`;
  show('s-rev');
  const actor = addActor($('svg.scene', el), me.avatar, me.nick, ...START, true);
  walk(actor, item.t).then(() => { if (passed && $('#s-rev.on') && G && G.mode === 'solo') setTimeout(() => celebrate(passed, now), 250); });
  $('#next', el).onclick = () => { G.i++; if (G.i < G.qs.length) ask(); else endSolo(); };
  $('#next', el).focus({ preventScroll: true });
}

// ---------- Rundenende (Solo) ----------
function shareText(items, title) {
  const pts = items.reduce((a, b) => a + b.p, 0);
  return `${GAME_NAME} ${title} ⛰️ ${pts} Punkte · ${fmt(toMeters(pts))} m\n${items.map((i) => tierOf(i.t).emoji).join('')}`;
}
function endSolo() {
  const items = G.items, pts = items.reduce((a, b) => a + b.p, 0), m = toMeters(pts);
  const news = applyRound(me.stats, items, { mode: 'solo' });
  persist();
  const passed = MOUNTAINS.filter(([, h]) => h <= m).pop();
  const el = $('#s-end');
  el.innerHTML = `
  <div class="sky pad" style="text-align:center;padding-top:22px">
    ${news.record ? '<div class="sign confetti" style="font-size:24px">Neuer Rekord!</div>' : ''}
    <h1 style="font-size:34px;margin-top:10px">${pts >= 500 ? 'Fast am Gipfel der Welt!' : pts >= 300 ? 'Starker Aufstieg!' : 'Gut geklettert!'}</h1>
    <div class="big" style="font-size:64px;margin-top:6px">${fmt(m)} m</div>
    <p style="margin:4px 0 0;font-size:18px"><b>${pts} Punkte</b>${passed ? ` · höher als ${esc(passed[0])} (${fmt(passed[1])} m)` : ''}</p>
    ${coinGain(news.coins, `${news.perlen} ${news.perlen === 1 ? 'Gipfelkreuz' : 'Gipfelkreuze'} · jetzt ${fmt(me.stats.coins)} insgesamt`)}
    <div style="width:110px;height:220px;margin:10px auto 0" id="endAv">${avatarSVG(me.avatar)}</div>
  </div>
  <div class="pad" style="display:flex;flex-direction:column;gap:14px">
    <div class="list">${items.map((i, k) => `<div><span class="tdot" style="background:${tierOf(i.t).color}"></span><span style="flex:1;min-width:0"><span class="mute" style="font-size:14px">${esc(Q[G.qs[k]].q)}</span><br><b>${i.a ? esc(i.a) : '–'}</b></span><span style="text-align:right"><b style="font-size:13px;color:${tierOf(i.t).color === '#C5CED6' ? 'var(--mute)' : tierOf(i.t).color}">${tierOf(i.t).name}</b><br><b>+${i.p}</b></span></div>`).join('')}</div>
    <pre id="share" style="white-space:pre-wrap;background:var(--soft);border-radius:10px;padding:12px;margin:0;font:15px/1.5 ui-monospace,monospace">${esc(shareText(items, 'Solo'))}</pre>
    <button class="btn2" id="cp">Ergebnis kopieren</button>
    <button class="btn" id="again">Nochmal klettern</button>
    <button class="btn2" data-go="home">Zurück ins Basislager</button>
  </div>`;
  $('#endAv svg', el).style.cssText = 'width:100%;height:100%';
  pose($('#endAv', el), 0, pts >= 300 ? 150 : 20, pts >= 300 ? -150 : -20);
  if (news.record || pts >= 300) sfx.summit();
  $('#cp', el).onclick = (e) => copy(shareText(items, 'Solo'), e.currentTarget);
  $('#again', el).onclick = startSolo;
  show('s-end');
}


// ---------- „Meine Antwort war richtig!“ ----------
let lastTries = { qid: -1, list: [] };
const repKey = (qid, a) => `${qid}:${norm(a)}`;
function reported() { try { return new Set(JSON.parse(localStorage.getItem('gq-reported')) || []); } catch (e) { return new Set(); } }
// Kasten auf der Auflösung: zeigt die abgelehnten Versuche dieser Frage zum Antippen
function reportBox(qid) {
  if (lastTries.qid !== qid || !lastTries.list.length) return '';
  const done = reported();
  return `<div class="report"><b>Meine Antwort war richtig!</b>
    <small class="mute">Wurde etwas zu Unrecht abgelehnt? Antippen und melden, dann wird es nachgetragen.</small>
    <div class="row" style="flex-wrap:wrap;gap:6px">${lastTries.list.slice(-8).map((a) => {
      const on = done.has(repKey(qid, a));
      return `<button class="rchip ${on ? 'on' : ''}" data-rep="${esc(a)}" data-qid="${qid}" ${on ? 'disabled' : ''}>${esc(a)}${on ? ' ✓ gemeldet' : ''}</button>`;
    }).join('')}</div></div>`;
}
async function reportClick(btn) {
  const qid = +btn.dataset.qid, a = btn.dataset.rep, q = Q[qid];
  if (!q || !a) return;
  if (!isOnline) { toast('Zum Melden brauchst du Internet.'); return; }
  btn.disabled = true;
  try {
    await net.reportAnswer(qid, q.q, a, norm(a), me.nick);
    const done = reported(); done.add(repKey(qid, a));
    try { localStorage.setItem('gq-reported', JSON.stringify([...done].slice(-500))); } catch (e) { /* egal */ }
    btn.classList.add('on'); btn.textContent = `${a} ✓ gemeldet`;
    toast('Danke! Die Antwort wird geprüft.');
  } catch (e) { console.warn(e); btn.disabled = false; toast('Melden hat nicht geklappt. Versuch es nochmal.'); }
}

// Übersicht aller Meldungen. Was inzwischen anerkannt wird, verschwindet von selbst.
async function reportsScreen() {
  const el = $('#s-reports');
  el.innerHTML = `
  <div class="sky pad"><div class="row"><button class="icon" data-act="back" aria-label="Zurück">←</button><h1 style="font-size:32px">Gemeldete Antworten</h1></div>
    <p class="mute" style="margin:8px 0 0">Antworten, die ihr als richtig gemeldet habt. Schick die Liste an den, der die Fragen pflegt. Sobald eine Antwort nachgetragen ist, verschwindet sie hier.</p></div>
  <div class="pad grow" id="rpList"><p class="mute"><span class="spin"></span>&nbsp; Lade …</p></div>${nav('log')}`;
  el.onclick = (e) => {
    if (e.target.closest('[data-act="back"]')) logbook(me);
    const c = e.target.closest('#rpCopy'); if (c) copy(c.dataset.text || '', c);
  };
  show('s-reports');
  let list;
  try { list = await net.loadReports(); } catch (e) { $('#rpList', el).innerHTML = '<p class="empty">Die Meldungen konnten nicht geladen werden.</p>'; return; }
  const byQ = new Map();
  for (const r of list) {
    const qid = +r.qid; if (!Q[qid] || typeof r.a !== 'string') continue;
    const m = match(idxOf(qid), r.a); if (m && (m.entry || m.reject)) continue; // inzwischen anerkannt oder mit Begründung abgelehnt = entschieden
    const k = norm(r.a); if (!k) continue;
    if (!byQ.has(qid)) byQ.set(qid, new Map());
    const g = byQ.get(qid);
    if (!g.has(k)) g.set(k, { a: r.a, who: new Set(), why: m && m.reject ? m.reject : '' });
    g.get(k).who.add(r.nick || '?');
  }
  if (!byQ.size) { $('#rpList', el).innerHTML = '<p class="empty">Gerade ist nichts offen. Wenn eine Antwort zu Unrecht abgelehnt wird, kannst du sie nach der Frage antippen und melden.</p>'; return; }
  const qs = [...byQ.entries()].sort((a, b) => a[0] - b[0]);
  let total = 0;
  const lines = [`Kraxl: gemeldete Antworten (${new Date().toLocaleDateString('de-DE')})`, ''];
  const html = qs.map(([qid, g]) => {
    const rows = [...g.values()].sort((a, b) => b.who.size - a.who.size);
    total += rows.length;
    lines.push(`${Q[qid].q} (#${qid})`);
    rows.forEach((r) => lines.push(`- ${r.a}${r.who.size > 1 ? ` (${r.who.size}×)` : ''}${r.why ? ' [abgelehnt mit Begründung]' : ''}`));
    lines.push('');
    return `<section><p class="mute" style="margin:0 0 4px;font-weight:600;font-size:14px">${esc(Q[qid].cat)}</p><h3 style="font-size:20px">${esc(Q[qid].q)}</h3>
      <div class="list">${rows.map((r) => `<div><span class="nm">${esc(r.a)}${r.why ? `<br><small class="mute" style="font-weight:500">Bisher abgelehnt: ${esc(r.why)}</small>` : ''}</span><span class="mute" style="font-size:14px;text-align:right">${esc([...r.who].slice(0, 3).join(', '))}${r.who.size > 3 ? ' …' : ''}</span></div>`).join('')}</div></section>`;
  }).join('');
  const text = lines.join('\n').trim();
  $('#rpList', el).innerHTML = `<div style="display:flex;flex-direction:column;gap:20px">
    <p style="margin:0"><b>${total}</b> ${total === 1 ? 'Antwort' : 'Antworten'} bei <b>${qs.length}</b> ${qs.length === 1 ? 'Frage' : 'Fragen'}</p>
    <button class="btn" id="rpCopy">Liste kopieren</button>${html}</div>`;
  $('#rpCopy', el).dataset.text = text;
}

// ---------- Shop ----------
// Noch nichts zu kaufen: Kontostand, wie man Münzen verdient, und eine Vorschau.
const SHOP_SOON = [
  ['🎩', 'Avatar-Extras', 'Hüte, Helme, Brillen und Ausrüstung für deinen Kletterer'],
  ['🚩', 'Gipfelfahnen', 'Deine eigene Fahne für den Gipfel-Moment'],
  ['✨', 'Effekte', 'Besonderes Konfetti und Spuren am Berg'],
  ['🃏', 'Joker', 'Hilfen für schwierige Fragen']
];
const owned = (id) => Array.isArray(me.stats.owned) && me.stats.owned.includes(id);
function buySkin(id) {
  const k = SKINS[id], s = me.stats; if (!k || owned(id)) return;
  if (s.coins < k.price) { toast(`Dir fehlen noch ${k.price - s.coins} Münzen.`); return; }
  s.coins -= k.price;
  s.owned = [...(Array.isArray(s.owned) ? s.owned : []), id];
  me.avatar = { ...cleanAvatar(me.avatar), skin: id };
  persist(); sfx.summit();
  toast(`${k.name} gehört jetzt dir und ist angezogen!`);
}
function shop() {
  const s = me.stats;
  if (!Array.isArray(s.owned)) s.owned = [];
  const el = $('#s-shop');
  const cur = cleanAvatar(me.avatar).skin;
  const cards = Object.entries(SKINS).map(([id, k]) => {
    const has = owned(id), worn = cur === id, can = s.coins >= k.price;
    return `<div class="skincard ${worn ? 'worn' : ''}">
      <div class="skinprev">${avatarSVG({ skin: id })}</div>
      <div class="skininfo"><b>${esc(k.name)}</b><small>${esc(k.desc)}</small>
        ${k.ride ? `<div class="carprev"><svg viewBox="0 0 160 100">${k.ride()}</svg></div>` : ''}
        ${has ? (worn ? '<button class="btn2" data-skin-off="1">Ablegen</button>' : `<button class="btn" data-skin-on="${id}">Anziehen</button>`)
          : `<button class="btn ${can ? '' : 'poor'}" data-skin-buy="${id}">${COIN} ${k.price} · Kaufen</button>${can ? '' : `<small class="mute">Noch ${k.price - s.coins} Münzen</small>`}`}
        ${worn ? '<span class="tag ok">Angezogen ✓</span>' : has ? '<span class="tag">Gehört dir</span>' : ''}
      </div></div>`;
  }).join('');
  el.innerHTML = `
  <div class="sky pad" style="text-align:center">
    <h1 style="font-size:36px;text-align:left">Shop</h1>
    <div class="shopbal">${COIN}<b>${fmt(s.coins)}</b></div>
    <p class="mute" style="margin:0">${s.coins === 1 ? 'Münze' : 'Münzen'} auf deinem Konto · insgesamt verdient: ${fmt(s.coinsEarned)}</p>
  </div>
  <div class="pad" style="display:flex;flex-direction:column;gap:18px;flex:1">
    <section><h2 style="font-size:24px;margin-bottom:8px">So verdienst du Münzen</h2>
      <div class="list">
        <div><span style="font-size:24px">🏔️</span><span class="nm">Jedes Gipfelkreuz</span><span class="coinmini" style="font-size:18px">${COIN}+${COIN_PERLE}</span></div>
        <div><span style="font-size:24px">🏆</span><span class="nm">Seilschaft gewonnen</span><span class="coinmini" style="font-size:18px">${COIN}+${COIN_WIN}</span></div>
      </div></section>
    <section><h2 style="font-size:24px;margin-bottom:8px">Figuren</h2>${cards}</section>
    <section><h2 style="font-size:24px;margin-bottom:8px">Bald im Shop</h2>
      <div class="shopgrid">${SHOP_SOON.map(([e, t, d]) => `<div class="shopitem"><span class="shopico">${e}</span><b>${t}</b><small>${d}</small><span class="soon">Bald</span></div>`).join('')}</div>
    </section>
  </div>${nav('shop')}`;
  $$('.skinprev svg', el).forEach((v) => { v.style.cssText = 'width:100%;height:100%'; });
  el.onclick = (e) => {
    const buy = e.target.closest('[data-skin-buy]');
    if (buy) {
      const id = buy.dataset.skinBuy, k = SKINS[id];
      if (me.stats.coins < k.price) { toast(`Dir fehlen noch ${k.price - me.stats.coins} Münzen.`); return; }
      if (buy.dataset.sure !== '1') { buy.dataset.sure = '1'; buy.innerHTML = `Wirklich für ${k.price} Münzen kaufen?`; return; }
      buySkin(id); shop(); return;
    }
    const on = e.target.closest('[data-skin-on]');
    if (on) { me.avatar = { ...cleanAvatar(me.avatar), skin: on.dataset.skinOn }; persist(); toast('Angezogen!'); shop(); return; }
    if (e.target.closest('[data-skin-off]')) { me.avatar = { ...cleanAvatar(me.avatar), skin: '' }; persist(); toast('Du kletterst wieder mit deinem eigenen Kletterer.'); shop(); }
  };
  show('s-shop');
}

// ---------- Geschenke einlösen ----------
function applyGifts(list) {
  let done = [];
  try { done = JSON.parse(localStorage.getItem('gq-gifts')) || []; } catch (e) { /* egal */ }
  const s = me && me.stats; if (!s || !list.length) return;
  const msg = [];
  // Konto vom Admin gelöscht: alles Lokale weg, abmelden
  const wipe = list.find((g) => g.wipe);
  if (wipe) {
    (async () => {
      await net.deleteGift(wipe.id); await net.deleteMe();
      stopSocial(); forgetRoom(); clearProfile(); me = null; R = null; G = null; playersCache = { at: 0, list: [] };
      try { await net.logout(); } catch (e) { console.warn(e); }
      welcome(); toast('Dein Kraxl-Konto wurde vom Admin gelöscht.');
    })();
    return;
  }
  for (const g of list) {
    if (done.includes(g.id)) { net.deleteGift(g.id); continue; }
    const c = Math.round(+g.coins || 0);
    if (c) { s.coins = Math.max(0, s.coins + c); msg.push(`${c > 0 ? '+' : ''}${c} Münzen`); }
    if (!Array.isArray(s.owned)) s.owned = [];
    for (const id of g.add || []) if (SKINS[id] && !s.owned.includes(id)) { s.owned.push(id); msg.push(`${SKINS[id].name} geschenkt`); }
    for (const id of g.remove || []) if (s.owned.includes(id)) {
      s.owned = s.owned.filter((x) => x !== id);
      if (cleanAvatar(me.avatar).skin === id) me.avatar = { ...cleanAvatar(me.avatar), skin: '' };
      msg.push(`${SKINS[id] ? SKINS[id].name : id} entfernt`);
    }
    done.push(g.id); net.deleteGift(g.id);
  }
  try { localStorage.setItem('gq-gifts', JSON.stringify(done.slice(-200))); } catch (e) { /* egal */ }
  if (!msg.length) return;
  persist();
  toast('Vom Admin: ' + msg.join(', '));
  if ($('#s-home.on')) home(); else if ($('#s-shop.on')) shop();
}

// ---------- Admin-Bereich ----------
const isAdmin = () => isOnline && ADMINS.includes(net.nameKey(net.account().name || ''));
let adminOpen = null;
async function admin() {
  if (!isAdmin()) return;
  const el = $('#s-admin');
  el.innerHTML = `<div class="sky pad"><div class="row"><button class="icon" data-go="log" aria-label="Zurück">←</button><h1 style="font-size:32px">Admin</h1></div>
    <p class="mute" style="margin:6px 0 0">Spieler antippen, dann Münzen oder Figuren geben. Es kommt sofort an, oder wenn der Spieler Kraxl das nächste Mal öffnet.</p></div>
    <div class="pad grow" id="adList"><p class="mute"><span class="spin"></span>&nbsp; Lade …</p></div>${nav('log')}`;
  show('s-admin');
  let list = [];
  try { list = await getPlayers(true); } catch (e) { $('#adList', el).innerHTML = '<p class="empty">Spieler konnten nicht geladen werden.</p>'; return; }
  const render = () => {
    const rows = list.filter((p) => p.nick).sort((a, b) => a.nick.localeCompare(b.nick, 'de'));
    $('#adList', el).innerHTML = `<div class="list">${rows.map((p) => {
      const st = p.stats || {}, owned = Array.isArray(st.owned) ? st.owned : [], coins = typeof st.coins === 'number' ? st.coins : '?';
      const open = adminOpen === p.id;
      return `<div style="flex-direction:column;align-items:stretch">
        <button class="rowbtn" data-adp="${esc(p.id)}"><span class="av">${avatarSVG(p.avatar)}</span><span class="nm">${esc(p.nick)}${p.id === net.myId() ? ' (du)' : ''}<br><small class="mute" style="font-weight:500">${owned.length ? owned.map((o) => (SKINS[o] ? SKINS[o].name : o)).join(', ') : 'keine Figuren'}</small></span><span class="coinmini" style="font-size:18px">${COIN}${coins}</span></button>
        ${open ? `<div class="adbox">
          <b>Münzen</b>
          <div class="row" style="flex-wrap:wrap;gap:6px">${[-10, -5, 5, 10, 20, 50].map((n) => `<button class="mini ${n > 0 ? 'dark' : ''}" data-coins="${n}" data-to="${esc(p.id)}">${n > 0 ? '+' : ''}${n}</button>`).join('')}</div>
          <b>Figuren</b>
          <div class="row" style="flex-wrap:wrap;gap:6px">${Object.entries(SKINS).map(([id, k]) => owned.includes(id)
            ? `<button class="mini warn" data-take="${id}" data-to="${esc(p.id)}">${esc(k.name)} wegnehmen</button>`
            : `<button class="mini dark" data-give="${id}" data-to="${esc(p.id)}">${esc(k.name)} schenken</button>`).join('')}</div>
          <button class="mini warn" data-del="${esc(p.id)}" data-to="${esc(p.id)}" style="align-self:flex-start;margin-top:6px" ${p.id === net.myId() ? 'disabled' : ''}>🗑️ Konto löschen</button>
          ${owned.length ? `<small class="mute">„Wegnehmen“ gibt keine Münzen zurück. Für eine Rückerstattung danach noch Münzen geben (Preis: ${owned.map((o) => SKINS[o] ? `${SKINS[o].name} ${SKINS[o].price}` : '').join(', ')}).</small>` : ''}
        </div>` : ''}</div>`;
    }).join('')}</div>`;
    $$('.av svg', el).forEach((v) => { v.style.cssText = 'width:100%;height:100%'; });
  };
  render();
  el.onclick = async (e) => {
    const pr = e.target.closest('[data-adp]'); if (pr) { adminOpen = adminOpen === pr.dataset.adp ? null : pr.dataset.adp; render(); return; }
    const b = e.target.closest('[data-to]'); if (!b) return;
    const to = b.dataset.to, p = list.find((x) => x.id === to); if (!p) return;
    const st = p.stats || (p.stats = {});
    if (b.dataset.del) {
      if (to === net.myId()) return;
      if (b.dataset.sure !== '1') { b.dataset.sure = '1'; b.textContent = `Wirklich ${p.nick} löschen? Nochmal tippen`; return; }
      b.disabled = true;
      try {
        await net.deletePlayer(to);
        list = list.filter((x) => x.id !== to); playersCache = { at: 0, list: [] }; adminOpen = null;
        toast(`${p.nick} wurde gelöscht.`);
      } catch (err) { console.warn(err); toast('Löschen hat nicht geklappt. Sind die neuen Firestore-Regeln drin?'); }
      render(); return;
    }
    let gift = null, note = '';
    if (b.dataset.coins) { const n = +b.dataset.coins; gift = { coins: n }; st.coins = Math.max(0, (+st.coins || 0) + n); note = `${n > 0 ? '+' : ''}${n} Münzen an ${p.nick}`; }
    if (b.dataset.give) { gift = { add: [b.dataset.give] }; st.owned = [...(st.owned || []), b.dataset.give]; note = `${SKINS[b.dataset.give].name} an ${p.nick} geschenkt`; }
    if (b.dataset.take) { gift = { remove: [b.dataset.take] }; st.owned = (st.owned || []).filter((x) => x !== b.dataset.take); note = `${SKINS[b.dataset.take].name} von ${p.nick} entfernt`; }
    if (!gift) return;
    b.disabled = true;
    try { await net.sendGift(to, gift); toast(note); } catch (err) { console.warn(err); toast('Hat nicht geklappt. Sind die neuen Firestore-Regeln drin?'); }
    render();
  };
}

// ---------- Rangliste ----------
let playersCache = { at: 0, list: [] };
async function getPlayers(force) {
  if (!isOnline) return [];
  if (!force && Date.now() - playersCache.at < 20000) return playersCache.list;
  const list = (await net.loadPlayers()).filter((p) => p && typeof p.nick === 'string');
  playersCache = { at: Date.now(), list };
  return list;
}
let rankTab = 0, rankScope = 0;
async function rank() {
  ensureSocial();
  const el = $('#s-rank');
  const head = `<div class="sky pad"><div class="row" style="justify-content:space-between"><h1 style="font-size:36px">Rangliste</h1>
    <div class="seg" role="group" aria-label="Wer wird angezeigt">${['Alle', 'Freunde'].map((t, i) => `<button data-sc="${i}" class="${i === rankScope ? 'on' : ''}" aria-pressed="${i === rankScope}">${t}</button>`).join('')}</div></div>
    <p class="mute" style="margin:2px 0 12px" id="rkSub">Alle Kletterer</p>
    <div class="tabs" style="grid-template-columns:repeat(3,minmax(0,1fr))">${['Heute', 'Gipfelkreuze', 'Siege'].map((t, i) => `<button data-t="${i}" class="${i === rankTab ? 'on' : ''}">${t}</button>`).join('')}</div></div>`;
  el.innerHTML = `${head}<div class="pad grow" id="rkList"><p class="mute"><span class="spin"></span>&nbsp; Lade …</p></div>${nav('rank')}`;
  show('s-rank');
  el.onclick = (e) => {
    const t = e.target.closest('[data-t]'); if (t) { rankTab = +t.dataset.t; rank(); return; }
    const sc = e.target.closest('[data-sc]'); if (sc) { rankScope = +sc.dataset.sc; rank(); return; }
    const p = e.target.closest('[data-pid]'); if (p) { const pl = playersCache.list.find((x) => x.id === p.dataset.pid); if (pl) { if (pl.id === net.myId()) logbook(me); else logbook(pl, 'rank'); } }
  };
  if (!isOnline) { $('#rkList', el).innerHTML = '<p class="empty">Die Rangliste braucht eine Internetverbindung.</p>'; return; }
  let list;
  try { list = await getPlayers(); } catch (e) { $('#rkList', el).innerHTML = '<p class="empty">Die Rangliste konnte nicht geladen werden. Versuch es gleich nochmal.</p>'; return; }
  const d = today();
  if (rankScope === 1) {
    const keep = new Set([net.myId(), ...S.friends]);
    list = list.filter((p) => keep.has(p.id));
    if (!S.friends.length) { $('#rkSub', el).textContent = 'Du und deine Freunde'; $('#rkList', el).innerHTML = '<div class="empty" style="display:flex;flex-direction:column;gap:10px"><span>Du hast noch keine Freunde in Kraxl. Füge sie hinzu, dann siehst du hier eure eigene Rangliste.</span><button class="btn2" data-go="friends">Freunde finden</button></div>'; return; }
  }
  const rows = list.map((p) => {
    const s = p.stats || {};
    const v = rankTab === 0 ? (s.today && s.today.date === d ? +s.today.pts || 0 : -1) : rankTab === 1 ? +s.perlen || 0 : +s.wins || 0;
    return { p, v };
  }).filter((r) => r.v >= 0).sort((a, b) => b.v - a.v);
  $('#rkSub', el).textContent = (rankTab === 0 ? 'Beste Solo-Runde von heute' : rankTab === 1 ? 'Gefundene Gipfelkreuze insgesamt' : 'Gewonnene Seilschaft-Spiele') + (rankScope === 1 ? ' · du und deine Freunde' : '');
  $('#rkList', el).innerHTML = rows.length ? `<div class="list">${rows.map((r, i) => `
    <div class="${r.p.id === net.myId() ? 'me' : ''}"><button class="rowbtn" data-pid="${esc(r.p.id)}">
      <span class="rk">${i + 1}</span><span class="av">${avatarSVG(r.p.avatar)}</span>
      <span class="nm">${esc(r.p.nick)}${r.p.id === net.myId() ? ' (du)' : S.friends.includes(r.p.id) ? ' <span class="fr" title="Freund">★</span>' : ''}</span>
      <span class="vl">${rankTab === 0 ? fmt(toMeters(r.v)) + ' m' : fmt(r.v)}</span></button></div>`).join('')}</div>`
    : `<p class="empty">${rankTab === 0 ? 'Heute ist noch niemand geklettert. Sei die oder der Erste!' : 'Noch keine Einträge.'}</p>`;
  $$('.list .av svg', el).forEach((s) => { s.style.cssText = 'width:100%;height:100%'; });
}

// ---------- Logbuch ----------
const COIN_CROSS = '<svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true"><path d="M10.5 2h3v6h6v3h-6v11h-3V11h-6V8h6z" fill="#1F2B3A"/></svg>';
function logbook(p, other = false) {
  const s = { ...(p.stats || {}) }, mine = !other;
  if (other) ensureSocial();
  const tiers = Array.isArray(s.tiers) ? s.tiers : [0, 0, 0, 0, 0, 0];
  const totalA = tiers.reduce((a, b) => a + b, 0);
  const avg = s.rounds ? Math.round(s.sumPts / s.rounds) : 0;
  const st = strengths({ cat: s.cat || {} });
  const best = s.best;
  const buch = Array.isArray(s.buch) ? s.buch : [];
  // Nur zählen, welcher Bereich: die Antworten selbst werden nicht angezeigt
  const catOf = {}; (Q || []).forEach((q) => { catOf[q.q] = q.cat; });
  const byCat = {}; buch.forEach((b) => { const c = catOf[b.q] || 'Sonstiges'; byCat[c] = (byCat[c] || 0) + 1; });
  const areas = Object.entries(byCat).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], 'de'));
  const perlen = Math.max(+s.perlen || 0, buch.length);
  const dstr = (d) => { try { return new Date(d + 'T12:00').toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }); } catch (e) { return d; } };
  const el = $('#s-log');
  el.innerHTML = `
  <div class="sky pad row" style="gap:14px">
    ${other ? `<button class="icon" data-go="${other === 'friends' ? 'friends' : 'rank'}" aria-label="Zurück">←</button>` : ''}
    <div style="width:44px;height:88px;flex:none" id="lgAv">${avatarSVG(p.avatar)}</div>
    <div class="grow"><h1 style="font-size:32px">${esc(p.nick)}</h1><p class="mute" style="margin:2px 0 0">Dabei seit ${esc(p.created ? new Date(p.created + 'T12:00').toLocaleDateString('de-DE', { day: 'numeric', month: 'long', year: 'numeric' }) : '?')}</p></div>
    ${mine ? '<button class="pill" data-act="edit" style="font-size:14px">Avatar bearbeiten</button>' : ''}
  </div>
  <div class="pad" style="display:flex;flex-direction:column;gap:22px;flex:1">
    ${other && isOnline && p.id && p.id !== net.myId() ? `<div id="frBox" data-for="${esc(p.id)}" data-nick="${esc(p.nick)}">${friendBox(p.id, p.nick)}</div>` : ''}
    ${best ? `<section class="card"><div class="hd"><small>${mine ? 'Deine' : 'Die'} beste Runde aller Zeiten</small>
      <div class="row" style="align-items:baseline;gap:12px"><span class="disp" style="font-size:38px">${best.pts} Punkte</span><span style="font-weight:600;font-size:18px;white-space:nowrap">${fmt(toMeters(best.pts))} m</span></div>
      <div style="font-size:14px;color:#D9EEFB">${esc(dstr(best.date))} · ${best.mode === 'group' ? 'Seilschaft' : 'Solo'}</div></div>
      <div class="rec">${(best.items || []).map((i, k) => `<div><span class="mute" style="font-weight:700;font-size:14px">${k + 1}</span><span><span class="mute" style="font-size:14px">${esc(i.q)}</span><br><b>${i.a ? esc(i.a) : '–'}</b></span><span style="text-align:right"><b style="font-size:13px">${esc(tierOf(i.t).name)}</b><br><b>+${+i.p || 0}</b></span></div>`).join('')}</div></section>`
      : `<p class="empty">${mine ? 'Spiel deine erste Solo-Runde, dann steht hier deine Rekordrunde.' : 'Noch keine Solo-Runde gespielt.'}</p>`}
    <section><h2 style="font-size:26px;margin-bottom:10px">Statistik</h2>
      <div class="stats" style="grid-template-columns:repeat(2,minmax(0,1fr))">
        <div class="stat"><small>Solo-Runden</small><b>${fmt(s.rounds)}</b></div>
        <div class="stat"><small>Durchschnitt</small><b>${fmt(avg)} P</b></div>
        <div class="stat"><small>Gipfelkreuze</small><b>${fmt(s.perlen)}</b></div>
        <div class="stat"><small>Serie (Rekord ${fmt(s.bestStreak)})</small><b>${liveStreak(s)} ${liveStreak(s) === 1 ? 'Tag' : 'Tage'}</b></div>
        <div class="stat"><small>Seilschaft-Spiele</small><b>${fmt(s.groupGames)}</b></div>
        <div class="stat"><small>Seilschaft-Siege</small><b>${fmt(s.wins)}</b></div>
        <div class="stat"><small>Münzen</small><b class="row" style="gap:6px">${COIN}${fmt(s.coins)}</b></div>
        <div class="stat"><small>Münzen insgesamt verdient</small><b>${fmt(s.coinsEarned)}</b></div>
      </div></section>
    <section><h2 style="font-size:26px;margin-bottom:10px">Wo ${mine ? 'deine' : 'die'} Antworten landen</h2>
      ${totalA ? `<div class="bars">${[4, 3, 2, 1, 0, -1].map((t) => { const n = tiers[t < 0 ? 5 : t] || 0, pc = Math.round(n / totalA * 100); return `<div><b style="font-size:15px">${tierOf(t).name}</b><span class="tr"><i style="width:${pc}%;background:${tierOf(t).color}"></i></span><b style="text-align:right">${pc}%</b></div>`; }).join('')}</div>` : '<p class="empty">Noch keine Antworten.</p>'}
      ${st ? `<p style="margin:10px 0 0">Stärkstes Thema: <b>${esc(st.best)}</b> · Schwächstes: <b>${esc(st.worst)}</b></p>` : ''}</section>
    <section><h2 style="font-size:26px">Gipfelbuch</h2><p class="mute" style="margin:2px 0 10px">Wie viele Gipfelkreuze ${mine ? 'du' : esc(p.nick)} in welchem Bereich geholt ${mine ? 'hast' : 'hat'}. Die Antworten bleiben geheim.</p>
      ${perlen ? `<div class="buchsum">${COIN_CROSS}<b>${fmt(perlen)}</b><span>${perlen === 1 ? 'Gipfelkreuz' : 'Gipfelkreuze'}</span></div>
      ${areas.length ? `<div class="buch">${areas.map(([c, n]) => `<div><b>${n}×</b><small>${esc(c)}</small></div>`).join('')}</div>` : ''}` : '<p class="empty">Noch kein Gipfelkreuz. Such nach den ganz seltenen Antworten!</p>'}</section>
    ${mine && isOnline ? '<button class="btn2" data-act="reports">Gemeldete Antworten ansehen</button>' : ''}
    ${mine && !isOnline ? '<section class="empty offline" style="display:flex;flex-direction:column;gap:10px"><span><b>⚠️ Offline:</b> Du spielst ohne Konto. Sobald du verbunden bist, kannst du ein Konto erstellen, dein Fortschritt bleibt.</span><button class="btn2" data-act="retry">Nochmal verbinden</button></section>' : ''}
    ${mine && isOnline ? `<section id="accBox" class="empty" style="display:flex;flex-direction:column;gap:10px">${net.account().anon
      ? '<span>Du spielst auf diesem Gerät noch ohne Konto.</span><button class="btn2" data-act="secure">Neues Konto erstellen (Fortschritt bleibt)</button><button class="btn2" data-act="login">Mit bestehendem Konto anmelden</button><button class="btn2" data-act="logout">Abmelden</button>'
      : `<span>Angemeldet als <b>${esc(me.nick)}</b></span>${isAdmin() ? '<button class="btn" data-act="admin">🔧 Admin-Bereich</button>' : ''}<button class="btn2" data-act="logout">Abmelden</button>`}</section>` : ''}
    ${mine ? `<p class="mute" style="font-size:12px;text-align:center;margin:0">Kraxl-Version ${VERSION}</p>` : ''}
  </div>${nav(mine ? 'log' : other === 'friends' ? 'friends' : 'rank')}`;
  $('#lgAv svg', el).style.cssText = 'width:100%;height:100%';
  el.onclick = async (e) => {
    if (e.target.closest('[data-act="edit"]')) setup(false);
    if (e.target.closest('[data-act="reports"]')) reportsScreen();
    if (e.target.closest('[data-act="admin"]')) admin();
    if (e.target.closest('[data-act="retry"]')) location.reload();
    if (e.target.closest('[data-act="secure"]')) secureScreen();
    if (e.target.closest('[data-act="login"]')) loginScreen();
    if (e.target.closest('[data-act="logout"]')) {
      $('#accBox', el).innerHTML = (net.account().anon ? '<span>Wirklich abmelden? Ohne Konto geht der Fortschritt auf diesem Gerät dabei verloren.</span>' : '<span>Wirklich abmelden? Dein Fortschritt bleibt in deinem Konto gespeichert.</span>') + '<button class="btn" data-act="logoutYes">Ja, abmelden</button><button class="btn2" data-act="logoutNo">Abbrechen</button>';
    }
    if (e.target.closest('[data-act="logoutNo"]')) logbook(me);
    if (e.target.closest('[data-act="logoutYes"]')) {
      stopSocial();
      try { await net.logout(); } catch (e2) { console.warn(e2); }
      clearProfile(); me = null; playersCache = { at: 0, list: [] };
      welcome();
    }
  };
  show('s-log');
}

// ---------- Freunde ----------
// S hält alles Soziale: Anfragen, Freundesliste, wer online ist, Einladungen.
let S = { uid: null, inc: [], out: [], friends: [], off: null, invOff: null, pres: {}, presOff: {}, inv: {}, seenInv: new Set(), loaded: false };
function ensureSocial() {
  if (!isOnline || !me || !net.myId() || S.uid === net.myId()) return;
  stopSocial();
  S.uid = net.myId();
  try {
    net.startPresence();
    S.off = net.watchSocial((d) => {
      S.inc = d.inc; S.out = d.out; S.friends = d.friends; S.loaded = true;
      if (S.friends.some((id) => !playersCache.list.find((p) => p.id === id)) || S.inc.some((r) => !playersCache.list.find((p) => p.id === r.id))) {
        getPlayers(true).then(socialChanged).catch(() => {});
      }
      syncPresence(); socialChanged();
    });
    S.giftOff = net.watchGifts(applyGifts);
    S.invOff = net.watchInvites((inv) => {
      const fresh = Object.keys(inv).filter((k) => !S.seenInv.has(k + ':' + (inv[k] && inv[k].at)));
      fresh.forEach((k) => S.seenInv.add(k + ':' + (inv[k] && inv[k].at)));
      S.inv = inv;
      if (fresh.length && !busy() && openInvites().length) sfx.ok(3);
      socialChanged();
    });
  } catch (e) { console.warn('Freunde:', e); }
}
function stopSocial() {
  try { S.off && S.off(); S.invOff && S.invOff(); S.giftOff && S.giftOff(); Object.values(S.presOff).forEach((f) => f && f()); } catch (e) { /* egal */ }
  S = { uid: null, inc: [], out: [], friends: [], off: null, invOff: null, pres: {}, presOff: {}, inv: {}, seenInv: new Set(), loaded: false };
  renderInvite();
}
function syncPresence() {
  for (const id of S.friends) if (!S.presOff[id]) S.presOff[id] = net.watchPresence(id, (v) => { S.pres[id] = v; socialChanged(); });
  for (const id of Object.keys(S.presOff)) if (!S.friends.includes(id)) { S.presOff[id](); delete S.presOff[id]; delete S.pres[id]; }
}
const isOn = (id) => !!(S.pres[id] && S.pres[id].on);
const inRoom = (id) => (S.pres[id] && S.pres[id].room) || null;
const playerById = (id) => playersCache.list.find((p) => p.id === id);
const relation = (id) => (S.friends.includes(id) ? 'friend' : S.inc.some((r) => r.id === id) ? 'inc' : S.out.some((r) => r.id === id) ? 'out' : 'none');

// Wird bei jeder Änderung aufgerufen und aktualisiert, was gerade sichtbar ist
function socialChanged() {
  $$('.nav [data-go="friends"]').forEach((b) => { const old = b.querySelector('.badge'); if (old) old.remove(); b.insertAdjacentHTML('beforeend', badgeHTML()); });
  if ($('#s-friends.on')) { renderFriendLists(); renderSearch(); }
  if ($('#s-lobby.on') && R) renderLobbyFriends();
  const box = $('#s-log.on #frBox'); if (box) box.innerHTML = friendBox(box.dataset.for, box.dataset.nick);
  renderInvite();
}

// Kästchen im Profil eines anderen Spielers
function friendBox(id, nick) {
  const a = (act, txt, cls = 'btn2') => `<button class="${cls}" data-fr="${act}" data-id="${esc(id)}" data-nick="${esc(nick)}">${txt}</button>`;
  const rel = relation(id);
  if (rel === 'friend') return `<div class="frbox"><span><span class="dot ${isOn(id) ? 'on' : ''}"></span><b>Ihr seid Freunde</b>${isOn(id) ? ' · gerade online' : ''}</span>
    <div class="row">${a('invite', 'Zur Seilschaft einladen', 'btn2')}${a('remove', 'Entfernen', 'mini')}</div></div>`;
  if (rel === 'inc') return `<div class="frbox"><span><b>${esc(nick)}</b> möchte dein Freund sein.</span><div class="row">${a('accept', 'Annehmen', 'btn2 ok')}${a('decline', 'Ablehnen', 'btn2')}</div></div>`;
  if (rel === 'out') return `<div class="frbox"><span>Anfrage gesendet. Sobald ${esc(nick)} annimmt, seid ihr Freunde.</span>${a('cancel', 'Anfrage zurückziehen', 'mini')}</div>`;
  return a('add', '+ Als Freund hinzufügen', 'btn2');
}

async function friendAction(act, id, nick, btn) {
  if (!isOnline) { toast('Dafür brauchst du Internet.'); return; }
  if (!id || id === net.myId()) return;
  try {
    if (act === 'add') {
      if (relation(id) === 'inc') return friendAction('accept', id, nick, btn);
      if (relation(id) !== 'none') return;
      if (btn) btn.disabled = true;
      await net.sendFriendReq(id, me.nick, nick);
      toast(`Anfrage an ${nick} geschickt`);
    } else if (act === 'accept') {
      if (btn) btn.disabled = true;
      await net.acceptFriend(id, S.out.some((r) => r.id === id));
      sfx.ok(2); toast(`${nick} ist jetzt dein Freund!`);
    } else if (act === 'decline') {
      await net.declineFriend(id);
    } else if (act === 'cancel') {
      await net.cancelFriendReq(id);
    } else if (act === 'remove') {
      if (btn && btn.dataset.sure !== '1') { btn.dataset.sure = '1'; btn.textContent = 'Wirklich entfernen?'; btn.classList.add('warn'); return; }
      await net.removeFriend(id);
      toast(`${nick} ist nicht mehr in deiner Freundesliste.`);
    } else if (act === 'invite') {
      await inviteFriend(id, nick);
      return;
    }
  } catch (e) {
    console.warn(e);
    toast('Das hat nicht geklappt. Versuch es nochmal.');
    if (btn) btn.disabled = false;
  }
  socialChanged();
}

async function inviteFriend(id, nick) {
  if (!R) {
    const ok = await createGroup();
    if (!ok || !R) return;
  }
  await net.sendInvite(id, R.code, me.nick);
  R.invited.add(id);
  toast(`Einladung an ${nick} geschickt`);
  renderLobbyFriends();
}

// ----- Bildschirm „Freunde“ -----
let frQuery = '';
async function friends() {
  ensureSocial();
  const el = $('#s-friends');
  el.innerHTML = `
  <div class="sky pad">
    <h1 style="font-size:36px">Freunde</h1>
    <p class="mute" style="margin:2px 0 12px">Klettert zusammen, vergleicht euch und ladet euch in eure Seilschaft ein.</p>
    ${isOnline ? `<form id="frF" class="row" style="gap:6px" role="search">
      <label for="frName" class="sr">Spielername suchen</label>
      <input id="frName" class="field" placeholder="Spielername suchen" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="search" value="${esc(frQuery)}">
      <button class="icon" style="background:var(--ink);color:#fff;border-radius:12px;width:52px;height:52px" aria-label="Suchen">→</button>
    </form>
    <div id="frRes"></div>` : ''}
  </div>
  <div class="pad grow" id="frLists" style="display:flex;flex-direction:column;gap:22px"></div>${nav('friends')}`;
  show('s-friends');
  if (!isOnline) { $('#frLists', el).innerHTML = '<p class="empty">Freunde brauchen eine Internetverbindung.</p>'; return; }
  $('#frF', el).onsubmit = (e) => { e.preventDefault(); frQuery = $('#frName', el).value.trim(); renderSearch(true); $('#frName', el).blur(); };
  $('#frName', el).oninput = (e) => { frQuery = e.target.value.trim(); if (frQuery.length >= 2) renderSearch(); else $('#frRes', el).innerHTML = ''; };
  el.onclick = (e) => {
    const p = e.target.closest('[data-pid]');
    if (p) { const pl = playerById(p.dataset.pid); if (pl) logbook(pl, 'friends'); }
  };
  $('#frLists', el).innerHTML = '<p class="mute"><span class="spin"></span>&nbsp; Lade …</p>';
  try { await getPlayers(true); } catch (e) { /* dann eben mit dem, was da ist */ }
  if (!$('#s-friends.on')) return;
  renderFriendLists(); renderSearch();
}

const avHTML = (pl) => `<span class="av">${avatarSVG(pl ? pl.avatar : DEFAULT_AVATAR)}</span>`;
const fixAv = (root) => $$('.av svg', root).forEach((s) => { s.style.cssText = 'width:100%;height:100%'; });

function renderSearch(submitted) {
  const box = $('#frRes'); if (!box) return;
  const q = net.nameKey(frQuery);
  if (q.length < 2) { box.innerHTML = submitted ? '<p class="err" style="margin-top:8px">Gib mindestens 2 Buchstaben ein.</p>' : ''; return; }
  const hits = playersCache.list.filter((p) => p.id !== net.myId() && net.nameKey(p.nick).includes(q))
    .sort((a, b) => (net.nameKey(a.nick) === q ? -1 : 0) - (net.nameKey(b.nick) === q ? -1 : 0) || (b.stats?.answers || 0) - (a.stats?.answers || 0))
    .slice(0, 8);
  box.innerHTML = `<div class="list" style="background:#fff;border-radius:12px;margin-top:10px;padding:2px 4px">${hits.length ? hits.map((p) => {
    const rel = relation(p.id);
    const btn = rel === 'friend' ? '<span class="tag ok">Freund ✓</span>' : rel === 'out' ? '<span class="tag">Angefragt</span>'
      : `<button class="mini dark" data-fr="${rel === 'inc' ? 'accept' : 'add'}" data-id="${esc(p.id)}" data-nick="${esc(p.nick)}">${rel === 'inc' ? 'Annehmen' : '+ Hinzufügen'}</button>`;
    return `<div><button class="rowbtn" data-pid="${esc(p.id)}">${avHTML(p)}<span class="nm">${esc(p.nick)}</span></button>${btn}</div>`;
  }).join('') : `<div><span class="mute">Niemand mit „${esc(frQuery)}“ gefunden. Der Name muss so geschrieben sein wie im Spiel.</span></div>`}</div>`;
  fixAv(box);
}

function friendStatus(id, pl) {
  const s = (pl && pl.stats) || {};
  const td = s.today && s.today.date === today() ? +s.today.pts || 0 : 0;
  const where = inRoom(id) ? 'in einer Seilschaft' : isOn(id) ? 'gerade online' : 'offline';
  return `${where} · ${td ? `heute ${fmt(toMeters(td))} m` : 'heute noch nicht geklettert'}`;
}

function renderFriendLists() {
  const box = $('#frLists'); if (!box) return;
  if (!S.loaded) { box.innerHTML = '<p class="mute"><span class="spin"></span>&nbsp; Lade …</p>'; return; }
  const name = (id, fb) => { const p = playerById(id); return p ? p.nick : fb || '?'; };
  const inc = S.inc.map((r) => `<div>${avHTML(playerById(r.id))}<span class="nm">${esc(name(r.id, r.nick))}</span>
      <button class="mini dark" data-fr="accept" data-id="${esc(r.id)}" data-nick="${esc(name(r.id, r.nick))}">Annehmen</button>
      <button class="mini" data-fr="decline" data-id="${esc(r.id)}" data-nick="${esc(name(r.id, r.nick))}" aria-label="Ablehnen">✕</button></div>`).join('');
  const fl = S.friends.map((id) => ({ id, p: playerById(id) })).sort((a, b) => (isOn(b.id) - isOn(a.id)) || name(a.id).localeCompare(name(b.id), 'de'));
  const onlineN = fl.filter((f) => isOn(f.id)).length;
  const fr = fl.map(({ id, p }) => `<div><button class="rowbtn" data-pid="${esc(id)}"><span class="av" style="position:relative">${avatarSVG(p ? p.avatar : DEFAULT_AVATAR)}<span class="dot ${isOn(id) ? 'on' : ''}" style="position:absolute;right:-4px;bottom:4px"></span></span>
      <span class="nm">${esc(name(id))}<br><small class="mute" style="font-weight:500">${friendStatus(id, p)}</small></span></button>
      <button class="mini dark" data-fr="invite" data-id="${esc(id)}" data-nick="${esc(name(id))}">Einladen</button></div>`).join('');
  const out = S.out.map((r) => `<div>${avHTML(playerById(r.id))}<span class="nm">${esc(name(r.id, r.nick))}<br><small class="mute" style="font-weight:500">wartet auf Antwort</small></span>
      <button class="mini" data-fr="cancel" data-id="${esc(r.id)}" data-nick="${esc(name(r.id, r.nick))}">Zurückziehen</button></div>`).join('');
  box.innerHTML = `
    ${inc ? `<section><h2 style="font-size:24px;margin-bottom:6px">Anfragen <span class="badge" style="position:static;vertical-align:middle">${S.inc.length}</span></h2><div class="list">${inc}</div></section>` : ''}
    <section><h2 style="font-size:24px;margin-bottom:2px">Deine Freunde${fl.length ? ` (${fl.length})` : ''}</h2>
      ${fl.length ? `<p class="mute" style="margin:0 0 6px">${onlineN ? `${onlineN} gerade online` : 'Gerade ist niemand online'}</p><div class="list">${fr}</div>
        <button class="btn" data-go="rank" data-scope="1" style="margin-top:14px">Freundes-Rangliste ansehen</button>`
      : '<p class="empty" style="margin-top:8px">Noch keine Freunde. Such oben nach dem Spielernamen. Du kannst auch in der Rangliste jemanden antippen und dort „Als Freund hinzufügen“ wählen.</p>'}
    </section>
    ${out ? `<section><h2 style="font-size:22px;margin-bottom:6px">Gesendete Anfragen</h2><div class="list">${out}</div></section>` : ''}`;
  fixAv(box);
}

// ----- Freunde in der Lobby einladen -----
function renderLobbyFriends() {
  const box = $('#lbFr'); if (!box || !R) return;
  const inRoomIds = new Set(Object.keys((R.room && R.room.players) || {}));
  const fl = S.friends.filter((id) => !inRoomIds.has(id)).map((id) => ({ id, p: playerById(id) }))
    .sort((a, b) => isOn(b.id) - isOn(a.id));
  if (!S.friends.length) { box.innerHTML = ''; return; }
  box.innerHTML = `<h3 style="font-size:20px;margin-bottom:4px">Freunde einladen</h3>${fl.length ? `<div class="list">${fl.map(({ id, p }) => {
    const nick = p ? p.nick : '?', sent = R.invited.has(id);
    return `<div><span class="av" style="position:relative">${avatarSVG(p ? p.avatar : DEFAULT_AVATAR)}<span class="dot ${isOn(id) ? 'on' : ''}" style="position:absolute;right:-4px;bottom:4px"></span></span>
      <span class="nm">${esc(nick)}<br><small class="mute" style="font-weight:500">${isOn(id) ? 'gerade online' : 'offline'}</small></span>
      ${sent ? '<span class="tag ok">Eingeladen ✓</span>' : `<button class="mini dark" data-fr="invite" data-id="${esc(id)}" data-nick="${esc(nick)}">Einladen</button>`}</div>`;
  }).join('')}</div>` : '<p class="mute" style="margin:0">Alle deine Freunde sind schon da.</p>'}`;
  fixAv(box);
}

// ----- Einladung bekommen -----
// Während einer laufenden Frage oder Seilschaft stört die Einladung nicht, sie erscheint danach.
const busy = () => !!R || !!$('#s-q.on, #s-rev.on');
function openInvites() {
  const now = Date.now();
  return Object.entries(S.inv || {}).filter(([from, v]) => v && /^\d{4}$/.test(String(v.code)) && now - (+v.at || 0) < 15 * 60e3 && S.friends.includes(from));
}
function renderInvite() {
  let box = $('#invite');
  if (!box) {
    box = document.createElement('div'); box.id = 'invite'; box.className = 'invite'; box.setAttribute('role', 'alertdialog'); box.setAttribute('aria-live', 'assertive');
    document.body.appendChild(box);
    box.onclick = (e) => {
      const b = e.target.closest('[data-inv]'); if (!b) return;
      const from = b.dataset.from, code = b.dataset.code;
      net.clearInvite(from); delete S.inv[from];
      box.classList.remove('on');
      if (b.dataset.inv === 'yes') joinGroup(code);
    };
  }
  const list = me && !busy() ? openInvites() : [];
  if (!list.length) { box.classList.remove('on'); box.innerHTML = ''; return; }
  const [from, v] = list[0], p = playerById(from);
  box.innerHTML = `<div class="row" style="gap:12px;align-items:center">
      <span style="width:30px;height:60px;flex:none">${avatarSVG(p ? p.avatar : DEFAULT_AVATAR)}</span>
      <span style="flex:1"><b>${esc(p ? p.nick : v.nick)}</b> lädt dich in die Seilschaft ein!<br><small style="opacity:.8">Raum ${esc(v.code)}</small></span></div>
    <div class="row" style="margin-top:10px"><button class="btn" data-inv="yes" data-from="${esc(from)}" data-code="${esc(v.code)}" style="min-height:48px;font-size:20px">Mitklettern</button>
      <button class="btn2" data-inv="no" data-from="${esc(from)}" data-code="${esc(v.code)}" style="width:auto">Nein</button></div>`;
  $$('svg.avatar', box).forEach((s) => { s.style.cssText = 'width:100%;height:100%'; });
  box.classList.add('on');
}

// ---------- Seilschaft ----------
let R = null; // { code, host, room, unsub, key, items, hostT, applied }
const safeNick = (p) => (p && typeof p.nick === 'string' ? p.nick.slice(0, 16) : '?');

async function createGroup() {
  if (!isOnline) { toast('Für die Seilschaft brauchst du Internet.'); return; }
  for (let i = 0; i < 5; i++) {
    const code = String(Math.floor(1000 + Math.random() * 9000));
    try { if (await net.createRoom(code, me)) { enterRoom(code); return true; } }
    catch (e) { console.warn(e); toast('Der Raum konnte nicht erstellt werden.'); return false; }
  }
  toast('Kein freier Raumcode gefunden. Versuch es nochmal.');
  return false;
}
async function joinGroup(code, rejoin = false) {
  if (!isOnline) { toast('Für die Seilschaft brauchst du Internet.'); home(); return; }
  try {
    const err = await net.joinRoom(code, me, rejoin);
    if (err) { if (rejoin) forgetRoom(); toast(err); home(); return; }
    enterRoom(code);
    if (rejoin) toast('Du bist zurück in deiner Seilschaft!');
  } catch (e) { console.warn(e); if (rejoin) forgetRoom(); toast('Beitreten hat nicht geklappt.'); home(); }
}
// Der aktuelle Raum wird auf dem Gerät gemerkt, damit man nach dem Neuladen zurückkommt
const ROOM_KEY = 'gq-room';
function rememberRoom(code) { try { localStorage.setItem(ROOM_KEY, JSON.stringify({ code, at: Date.now() })); } catch (e) { /* egal */ } }
function forgetRoom() { try { localStorage.removeItem(ROOM_KEY); } catch (e) { /* egal */ } }
function savedRoom() {
  try { const v = JSON.parse(localStorage.getItem(ROOM_KEY)); if (v && /^\d{4}$/.test(v.code) && Date.now() - v.at < 3 * 3600e3) return v.code; } catch (e) { /* egal */ }
  return null;
}
// Nach dem Zurückkommen: eigene Antworten aus dem Raum wiederherstellen (für Punkte und Statistik)
function restoreItems(room, qIds) {
  const ans = room.answers || {};
  qIds.forEach((qid, i) => {
    const a = ans[i] && ans[i][net.myId()];
    if (a && !R.items[i] && Q[qid]) {
      const t = Number.isInteger(a.t) && a.t >= -1 && a.t <= 4 ? a.t : -1;
      R.items[i] = { q: Q[qid].q, cat: Q[qid].cat, a: typeof a.a === 'string' ? a.a : null, t, p: t >= 0 ? TIERS[t].pts : 0 };
    }
  });
}
function enterRoom(code) {
  R = { code, room: null, key: '', items: [], applied: false, invited: new Set() };
  rememberRoom(code);
  G = null;
  ensureSocial();
  net.setPresenceRoom(code);
  for (const [from, v] of Object.entries(S.inv)) if (v && v.code === code) net.clearInvite(from);
  R.unsub = net.watchRoom(code, onRoom);
}
function leaveGroup() {
  stopTimer();
  if (R) {
    if (R.unsub) R.unsub();
    clearTimeout(R.hostT);
    const wasHost = R.room && R.room.host === net.myId();
    if (wasHost && R.room.state !== 'end') net.deleteRoom(R.code).catch(() => {}); else net.leaveRoom(R.code).catch(() => {});
  }
  R = null; G = null;
  forgetRoom();
  if (isOnline) net.setPresenceRoom(null);
  home();
}
// Gesamtpunkte werden aus den Antworten berechnet (eine Quelle, kann nicht durcheinanderkommen)
function totalsFrom(room, upto) {
  const t = {}, ans = room.answers || {};
  for (let i = 0; i <= upto; i++) for (const [id, a] of Object.entries(ans[i] || {})) t[id] = (t[id] || 0) + Math.min(100, Math.max(0, +(a && a.p) || 0));
  return t;
}
const playersOf = (room, upto = 99) => { const t = totalsFrom(room, upto); return Object.entries(room.players || {}).map(([id, p]) => ({ id, nick: safeNick(p), avatar: p.avatar, total: t[id] || 0 })); };

// Schaltet die Seilschaft weiter. Schlägt das fehl, sieht man den Grund (statt still hängen zu bleiben).
let lastAdvErr = 0;
function advance(patch) {
  if (!R) return Promise.resolve();
  return net.hostUpdate(R.code, patch).catch((e) => {
    console.warn('Weiterschalten fehlgeschlagen', e);
    if (Date.now() - lastAdvErr > 4000) {
      lastAdvErr = Date.now();
      const c = String((e && (e.code || e.message)) || e);
      toast(/permission/i.test(c) ? 'Firebase blockiert das Weiterschalten (Regeln prüfen!)' : 'Weiterschalten hat nicht geklappt: ' + c);
    }
  });
}
// Wer schaltet weiter? Der Gründer, oder wenn er nicht mehr im Raum ist, der nächste Spieler.
function hostOf(room) {
  const ps = room.players || {};
  if (ps[room.host]) return room.host;
  return Object.keys(ps).sort()[0] || room.host;
}
function onRoom(room) {
  if (!R) return;
  if (!room) { if (R.room) toast('Der Raum wurde geschlossen.'); R.unsub && R.unsub(); R = null; forgetRoom(); net.setPresenceRoom(null); home(); return; }
  R.room = room;
  const isHost = hostOf(room) === net.myId();
  console.info('[Seilschaft]', `Raum ${R.code}`, `Status ${room.state}`, `Frage ${+room.qIndex + 1}`, `Gründer ${room.host}`, `schaltet weiter: ${hostOf(room)}`, `ich: ${net.myId()}`,
    `Antworten: ${Object.keys((room.answers && room.answers[+room.qIndex]) || {}).length}/${Object.keys(room.players || {}).length}`);
  const key = `${room.state}:${room.qIndex}`;
  const fresh = key !== R.key; R.key = key;
  if (room.state === 'lobby') return lobby(room, isHost);
  const qi = +room.qIndex;
  const qIds = Array.isArray(room.qIds) ? room.qIds.map(Number).filter((n) => Q[n]) : [];
  restoreItems(room, qIds);
  if (room.state === 'q') {
    const mine = room.answers && room.answers[qi] && room.answers[qi][net.myId()];
    if (fresh && !mine) {
      if (!R.stats) { R.stats = {}; net.loadQStats(qIds).then((st) => { if (R) { R.stats = st; if (G) G.stats = st; } }); }
      G = { mode: 'group', qs: qIds, i: qi, items: R.items, stats: R.stats };
      ask();
    } else if (mine) waitScreen(room, qi);
    if (isHost) hostCheck(room, qi); else backupCheck(room, qi);
    return;
  }
  if (room.state === 'r') { stopTimer(); if (fresh || !$('#s-rev.on')) groupReveal(room, qi, isHost, qIds); else updateRevealButtons(room, isHost); return; }
  if (room.state === 'end' && fresh) groupEnd(room);
}

function lobby(room, isHost) {
  const el = $('#s-lobby'), ps = playersOf(room);
  const link = `${location.origin}${location.pathname}#raum-${R.code}`;
  el.innerHTML = `
  <div class="sky pad" style="text-align:center">
    <div class="row" style="justify-content:space-between"><button class="icon" data-act="leave" aria-label="Raum verlassen">${ICON.x}</button><b>Seilschaft</b>${soundBtn()}</div>
    <p class="mute" style="margin:14px 0 0">Raumcode</p><div class="code">${esc(R.code)}</div>
    <button class="pill" id="cpLink" style="margin-top:6px">Einladungslink kopieren</button>
  </div>
  <div class="pad" style="display:flex;flex-direction:column;gap:12px;flex:1">
    <h2 style="font-size:24px">${ps.length} ${ps.length === 1 ? 'Kletterer' : 'Kletterer'} im Basislager</h2>
    <div class="list">${ps.map((p) => `<div class="${p.id === net.myId() ? 'me' : ''}"><span class="av">${avatarSVG(p.avatar)}</span><span class="nm">${esc(p.nick)}${p.id === room.host ? ' · Gründer' : ''}</span></div>`).join('')}</div>
    <p class="mute" style="margin:0">7 Fragen, 30 Sekunden pro Frage. Alle bekommen die gleichen Fragen. Wer am Ende am höchsten ist, gewinnt.</p>
    <section id="lbFr"></section>
    <div style="margin-top:auto">${isHost ? `<button class="btn" data-act="go">Aufstieg starten (${ps.length})</button>` : '<p class="empty" style="text-align:center"><span class="spin"></span>&nbsp; Warte, bis der Gründer startet …</p>'}</div>
  </div>`;
  $$('.list .av svg', el).forEach((s) => { s.style.cssText = 'width:100%;height:100%'; });
  renderLobbyFriends();
  el.onclick = (e) => {
    if (e.target.closest('[data-act="leave"]')) leaveGroup();
    if (e.target.closest('#cpLink')) copy(link, e.target.closest('#cpLink'));
    if (e.target.closest('[data-act="go"]')) {
      const qIds = pickQuestions(ROUND_QUESTIONS);
      advance({ state: 'q', qIndex: 0, qIds, answers: null });
    }
  };
  if ($('#s-lobby').classList.contains('on') === false) show('s-lobby');
}

function groupAnswered(item) {
  R.items[G.i] = item;
  const total = R.items.reduce((a, b) => a + (b ? b.p : 0), 0);
  net.sendAnswer(R.code, G.i, { a: item.a, t: item.t, p: item.p });
  net.setMyTotal(R.code, total).catch(() => {});
  if (item.t >= 0) sfx.ok(item.t); else sfx.timeout();
  // Firebase meldet die eigene Antwort sofort zurück. Ist die Runde dadurch schon in der Auflösung,
  // darf der Warte-Bildschirm sie nicht wieder überdecken.
  if (R && R.room && R.room.state === 'q' && +R.room.qIndex === G.i && $('#s-q.on')) waitScreen(R.room, G.i);
}

function waitScreen(room, qi) {
  if (room.state !== 'q') return;
  const ps = playersOf(room), ans = (room.answers && room.answers[qi]) || {};
  const done = ps.filter((p) => ans[p.id]).length;
  const el = $('#s-wait');
  el.innerHTML = `<div class="sky pad grow" style="display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:14px">
    <h1 style="font-size:34px">Antwort ist raus!</h1>
    <p style="margin:0;font-size:18px">${done} von ${ps.length} haben geantwortet</p>
    <div class="row" style="flex-wrap:wrap;justify-content:center;gap:14px">${ps.map((p) => `<div style="text-align:center;opacity:${ans[p.id] ? 1 : .45}"><div style="width:40px;height:80px;margin:auto">${avatarSVG(p.avatar)}</div><small style="font-weight:700">${esc(p.nick)}</small></div>`).join('')}</div>
    <p class="mute"><span class="spin"></span>&nbsp; Gleich geht es los …</p>
    ${done >= ps.length && ps.length ? '<button class="btn" data-act="force" style="max-width:240px">Zur Auflösung</button>' : ''}
    <button class="btn2" data-act="leave" style="max-width:240px">Raum verlassen</button>
    <small class="mute" style="opacity:.7">Version ${VERSION} · Raum ${esc(R ? R.code : '')} · Frage ${qi + 1} · Status ${esc(room.state)} · ${hostOf(room) === net.myId() ? 'du schaltest weiter' : 'Gründer: ' + esc(safeNick((room.players || {})[hostOf(room)]))}</small></div>`;
  $$('#s-wait svg.avatar').forEach((s) => { s.style.cssText = 'width:100%;height:100%'; });
  el.onclick = (e) => {
    if (e.target.closest('[data-act="leave"]')) leaveGroup();
    if (e.target.closest('[data-act="force"]') && R && R.room) { if (R.room.state === 'q') advance({ state: 'r' }); else onRoom(R.room); }
  };
  if (!$('#s-wait').classList.contains('on')) { stopTimer(); show('s-wait'); }
}

function hostCheck(room, qi) {
  const ps = playersOf(room), ans = (room.answers && room.answers[qi]) || {};
  if (ps.length && ps.every((p) => ans[p.id])) { clearTimeout(R.hostT); advance({ state: 'r' }); return; }
  if (R.hostFor !== qi) {
    R.hostFor = qi; clearTimeout(R.hostT);
    R.hostT = setTimeout(() => { if (R && R.room && R.room.state === 'q' && +R.room.qIndex === qi) advance({ state: 'r' }); }, (SECONDS + 4) * 1000);
  }
}

// Ersatz, falls das Handy des Gründers schläft: Nach kurzer Wartezeit schaltet jeder Mitspieler selbst weiter.
function backupCheck(room, qi) {
  const ps = playersOf(room), ans = (room.answers && room.answers[qi]) || {};
  const still = () => R && R.room && R.room.state === 'q' && +R.room.qIndex === qi;
  if (ps.length && ps.every((p) => ans[p.id])) {
    clearTimeout(R.backupAll);
    R.backupAll = setTimeout(() => { if (still()) advance({ state: 'r' }); }, 3000);
  }
  if (R.backupFor !== qi) {
    R.backupFor = qi; clearTimeout(R.backupT);
    R.backupT = setTimeout(() => { if (still()) advance({ state: 'r' }); }, (SECONDS + 10) * 1000);
  }
}

function groupReveal(room, qi, isHost, qIds) {
  const ps = playersOf(room, qi), ans = (room.answers && room.answers[qi]) || {};
  const q = Q[qIds[qi]];
  const rows = ps.map((p) => { const a = ans[p.id] || {}; const t = Number.isInteger(a.t) && a.t >= -1 && a.t <= 4 ? a.t : -1; return { ...p, a: typeof a.a === 'string' ? a.a : null, t, pts: t >= 0 ? TIERS[t].pts : 0 }; })
    .sort((a, b) => b.t - a.t);
  const el = $('#s-rev');
  el.innerHTML = `
  <div class="sky">${scene({ mh: 330 })}</div>
  <div class="pad" style="display:flex;flex-direction:column;gap:8px;flex:1">
    <p class="mute" style="margin:0;font-weight:600;font-size:14px">Seilschaft · Raum ${esc(R.code)} · Frage ${qi + 1} von ${qIds.length}</p>
    <h2 style="font-size:28px">${esc(q ? q.q : '')}</h2>
    <div class="list">${rows.map((r) => `<div class="${r.id === net.myId() ? 'me' : ''}"><span class="tdot" style="background:${tierOf(r.t).color}"></span><span style="flex:1;min-width:0"><b>${esc(r.nick)}</b><br><span class="mute">${r.a ? esc(r.a) : 'keine Antwort'}</span></span><span style="text-align:right"><b style="font-size:14px">${esc(tierOf(r.t).name)} +${r.pts}</b>${r.t === 4 ? `<span class="coinmini">${COIN}+${COIN_PERLE}</span>` : ''}<br><span class="mute" style="font-size:13px;white-space:nowrap">${fmt(toMeters(r.total))} m gesamt</span></span></div>`).join('')}</div>
    ${reportBox(qIds[qi])}
    <div id="revBtn" style="margin-top:auto;padding-top:8px"></div>
  </div>`;
  show('s-rev');
  const sv = $('svg.scene', el);
  const offs = [0, -12, 12, -22, 22, -6, 6, -16, 16];
  const byTier = {};
  rows.forEach((r) => {
    const n = byTier[r.t] = (byTier[r.t] || 0) + 1;
    const dx = offs[(n - 1) % offs.length];
    const a = addActor(sv, r.avatar, r.nick, START[0] + dx, START[1], r.id === net.myId());
    const w = walk(a, r.t, dx, r.id === net.myId());
    if (r.id === net.myId()) {
      const before = toMeters(r.total - r.pts), now = toMeters(r.total);
      const passed = MOUNTAINS.filter(([, m]) => m > before && m <= now).pop();
      if (passed) w.then(() => { if ($('#s-rev.on') && R && R.room && R.room.state === 'r' && +R.room.qIndex === qi) setTimeout(() => celebrate(passed, now), 250); });
    }
  });
  updateRevealButtons(room, isHost);
  // Reagiert der Gründer nicht, darf nach 25 Sekunden jeder weiterschalten
  clearTimeout(R.revT);
  if (!isHost) R.revT = setTimeout(() => { if (R && R.room && R.room.state === 'r' && +R.room.qIndex === qi) { R.canSkip = qi; updateRevealButtons(R.room, false); } }, 25000);
}
function updateRevealButtons(room, isHost) {
  const box = $('#revBtn'); if (!box) return;
  const qi = +room.qIndex, last = qi + 1 >= (room.qIds || []).length;
  const label = last ? 'Zum Endergebnis' : `Weiter zu Frage ${qi + 2}`;
  box.innerHTML = isHost ? `<button class="btn" id="hostNext">${label}</button>`
    : R.canSkip === qi ? `<p class="mute" style="margin:0 0 8px;text-align:center">Der Gründer reagiert gerade nicht.</p><button class="btn2" id="hostNext">${label}</button>`
    : '<p class="empty" style="text-align:center;margin:0"><span class="spin"></span>&nbsp; Der Gründer macht gleich weiter …</p>';
  const b = $('#hostNext');
  if (b) b.onclick = () => { b.disabled = true; advance(last ? { state: 'end' } : { state: 'q', qIndex: qi + 1 }); };
}

function groupEnd(room) {
  stopTimer();
  const ps = playersOf(room).sort((a, b) => b.total - a.total);
  const top = ps.length ? ps[0].total : 0;
  const meP = ps.find((p) => p.id === net.myId());
  const won = !!meP && meP.total === top && top > 0;
  if (!R.applied) {
    R.applied = true;
    const items = R.items.filter(Boolean);
    R.news = items.length ? applyRound(me.stats, items, { mode: 'group', won }) : { coins: 0, perlen: 0, record: false };
    if (items.length) persist();
  }
  const cn = R.news || { coins: 0, perlen: 0 };
  const why = [cn.perlen ? `${cn.perlen} ${cn.perlen === 1 ? 'Gipfelkreuz' : 'Gipfelkreuze'}` : '', won ? 'Sieg' : ''].filter(Boolean).join(' + ');
  if (won || cn.record) sfx.summit();
  const el = $('#s-gend');
  el.innerHTML = `
  <div class="sky pad" style="text-align:center">
    ${cn.record ? '<div class="sign confetti" style="font-size:24px">Neuer Rekord!</div>' : ''}
    <h1 style="font-size:36px">${won ? 'Ihr steht oben, und du ganz vorne!' : 'Aufstieg geschafft!'}</h1>
    ${coinGain(cn.coins, why ? `${why} · jetzt ${fmt(me.stats.coins)} insgesamt` : '')}
    <div class="row" style="justify-content:center;align-items:flex-end;gap:10px;margin-top:14px">${ps.slice(0, 3).map((p, i) => `<div style="text-align:center;order:${[1, 0, 2][i]}"><div style="width:${i ? 40 : 54}px;height:${i ? 80 : 108}px;margin:auto">${avatarSVG(p.avatar)}</div><b>${esc(p.nick)}</b><div class="disp" style="background:${['#D7263D', '#5B6878', '#8FA6BA'][i]};color:#fff;width:${i ? 84 : 100}px;height:${[70, 48, 34][i]}px;display:grid;place-items:center;font-size:26px;border-radius:8px 8px 0 0;margin-top:4px">${i + 1}</div></div>`).join('')}</div>
  </div>
  <div class="pad" style="display:flex;flex-direction:column;gap:12px">
    <div class="list">${ps.map((p, i) => `<div class="${p.id === net.myId() ? 'me' : ''}"><span class="rk">${i + 1}</span><span class="nm">${esc(p.nick)}</span><span class="vl">${fmt(toMeters(p.total))} m · ${p.total} P</span></div>`).join('')}</div>
    <pre style="white-space:pre-wrap;background:var(--soft);border-radius:10px;padding:12px;margin:0;font:15px/1.5 ui-monospace,monospace">${esc(shareText(R.items.filter(Boolean), 'Seilschaft'))}</pre>
    <button class="btn2" id="cpG">Ergebnis kopieren</button>
    <button class="btn" data-act="leave">Zurück ins Basislager</button>
  </div>`;
  $$('#s-gend svg.avatar').forEach((s) => { s.style.cssText = 'width:100%;height:100%'; });
  $$('#s-gend svg.avatar').forEach((s, i) => { if (i === 0) pose(s, 0, 150, -150); });
  el.onclick = (e) => {
    if (e.target.closest('#cpG')) copy(shareText(R.items.filter(Boolean), 'Seilschaft'), e.target.closest('#cpG'));
    if (e.target.closest('[data-act="leave"]')) leaveGroup();
  };
  show('s-gend');
}

boot();
}
