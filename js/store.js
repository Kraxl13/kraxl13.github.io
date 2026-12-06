// Spielerprofil und Statistik. Wird lokal gespeichert und (wenn online) mit Firebase abgeglichen.
import { cleanAvatar } from './avatar.js?v=202612070017';

const KEY = 'gq-profile-v1';

export function today(d = new Date()) {
  const p = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}
function yesterday() { const d = new Date(); d.setDate(d.getDate() - 1); return today(d); }

export function emptyStats() {
  return {
    rounds: 0, groupGames: 0, wins: 0, sumPts: 0, answers: 0,
    tiers: [0, 0, 0, 0, 0, 0], perlen: 0,
    best: null, bestGroup: null, today: null,
    streak: 0, bestStreak: 0, lastDay: null,
    cat: {}, buch: [],
    coins: 0, coinsEarned: 0, owned: []
  };
}

// Münzen: 2 pro Gipfelkreuz, 1 pro Seilschaft-Sieg
export const COIN_PERLE = 2, COIN_WIN = 1;
// Ältere Profile bekommen ihre bisherigen Erfolge einmalig als Startguthaben
export function ensureCoins(s) {
  // Seilschaft-Runden zählen auch für den Allzeit-Rekord (rückwirkend)
  let rec = false;
  if (s.bestGroup && +s.bestGroup.pts > 0 && (!s.best || +s.bestGroup.pts > +s.best.pts)) { s.best = { ...s.bestGroup, mode: 'group' }; rec = true; }
  return migrateCoins(s) || rec;
}
function migrateCoins(s) {
  if (typeof s.coins !== 'number' || !isFinite(s.coins)) {
    s.coins = (+s.perlen || 0) * COIN_PERLE + (+s.wins || 0) * COIN_WIN;
    s.coinsEarned = s.coins;
    return true;
  }
  if (typeof s.coinsEarned !== 'number') s.coinsEarned = s.coins;
  return false;
}

export function loadProfile() {
  try {
    const p = JSON.parse(localStorage.getItem(KEY));
    if (p && p.nick) { const st = { ...emptyStats(), coins: undefined, ...p.stats }; ensureCoins(st); return { ...p, stats: st }; }
  } catch (e) { /* kein Speicher */ }
  return null;
}
export function saveProfile(p) {
  try { localStorage.setItem(KEY, JSON.stringify(p)); } catch (e) { /* kein Speicher */ }
}
export function clearProfile() {
  try { localStorage.removeItem(KEY); } catch (e) { /* egal */ }
}
export function newProfile(nick, avatar) {
  return { nick, avatar: cleanAvatar(avatar), created: today(), stats: emptyStats() };
}

// items: [{ q, cat, a, t (-1 = verpasst), p }]
// Gibt zurück, was neu ist (Rekord usw.), damit der Endbildschirm jubeln kann.
export function applyRound(s, items, { mode = 'solo', won = false } = {}) {
  const d = today();
  const pts = items.reduce((x, i) => x + i.p, 0);
  ensureCoins(s);
  const news = { record: false, todayBest: false, perlen: 0, coins: 0 };
  for (const i of items) {
    s.answers++;
    s.tiers[i.t < 0 ? 5 : i.t]++;
    if (i.t === 4) {
      s.perlen++; news.perlen++;
      s.buch.unshift({ a: i.a, q: i.q, d });
    }
    const c = s.cat[i.cat] || (s.cat[i.cat] = { n: 0, sum: 0 });
    c.n++; c.sum += i.p;
  }
  s.buch = s.buch.slice(0, 100);
  const entry = { pts, date: d, mode, items: items.map((i) => ({ q: i.q, a: i.a, t: i.t, p: i.p })) };
  // Allzeit-Rekord: Solo und Seilschaft zählen gleich
  if (!s.best || pts > s.best.pts) { news.record = !!s.best; s.best = entry; }
  if (mode === 'solo') {
    s.rounds++; s.sumPts += pts;
    if (!s.today || s.today.date !== d || pts > s.today.pts) { news.todayBest = true; s.today = { date: d, pts }; }
  } else {
    s.groupGames++;
    if (won) { s.wins++; news.coins += COIN_WIN; }
    if (!s.bestGroup || pts > s.bestGroup.pts) s.bestGroup = entry;
  }
  news.coins += news.perlen * COIN_PERLE;
  s.coins += news.coins; s.coinsEarned += news.coins;
  if (s.lastDay !== d) {
    s.streak = s.lastDay === yesterday() ? s.streak + 1 : 1;
    s.lastDay = d;
    s.bestStreak = Math.max(s.bestStreak, s.streak);
  }
  return news;
}

// Stärkstes / schwächstes Thema (mindestens 3 Antworten)
export function strengths(s) {
  const list = Object.entries(s.cat).filter(([, v]) => v.n >= 3).map(([k, v]) => [k, v.sum / v.n]).sort((a, b) => b[1] - a[1]);
  return list.length >= 2 ? { best: list[0][0], worst: list[list.length - 1][0] } : null;
}

// Aktuelle Serie gilt nur, wenn heute oder gestern gespielt wurde
export function liveStreak(s) {
  return s.lastDay === today() || s.lastDay === yesterday() ? s.streak : 0;
}
