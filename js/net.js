// Verbindung zu Firebase: anonyme Anmeldung, Spielerprofile (Firestore) und Live-Räume (Realtime Database).
// Wenn Firebase nicht erreichbar ist, läuft das Spiel offline weiter (nur Solo, lokale Statistik).
import { firebaseConfig } from './config.js?v=202612072055';

const V = '12.19.0';
const CDN = `https://www.gstatic.com/firebasejs/${V}`;
let F = null; // geladene Module
let uid = null;

export const online = () => !!uid;
export const myId = () => uid;

let A = null; // Auth-Modul und -Instanz
let offlineReason = '';
export const whyOffline = () => offlineReason;

export async function connect() {
  try {
    const [appM, authM, fsM, dbM] = await Promise.all([
      import(`${CDN}/firebase-app.js`), import(`${CDN}/firebase-auth.js`),
      import(`${CDN}/firebase-firestore.js`), import(`${CDN}/firebase-database.js`)
    ]);
    const app = appM.initializeApp(firebaseConfig);
    const auth = authM.getAuth(app);
    A = { m: authM, auth };
    F = { fs: fsM, db: dbM, store: fsM.getFirestore(app), rt: dbM.getDatabase(app) };
    // Gespeicherte Anmeldung abwarten; nur wenn niemand angemeldet ist, anonym starten
    const user = await withTimeout(new Promise((res) => { const off = authM.onAuthStateChanged(auth, (u) => { off(); res(u); }); }), 15000);
    uid = user ? user.uid : (await withTimeout(authM.signInAnonymously(auth), 15000)).user.uid;
    return true;
  } catch (e) {
    offlineReason = (e && (e.code || e.message)) || 'unbekannt';
    console.warn('Offline-Modus:', offlineReason);
    uid = null;
    return false;
  }
}

// ---------- Konten (Spielername + Passwort) ----------
// Firebase braucht eine E-Mail-Adresse. Aus dem Spielernamen wird intern eine gebaut, es wird nie eine Mail verschickt.
export function nameKey(name) {
  return String(name).trim().toLowerCase()
    .replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
    .replace(/[^a-z0-9_-]/g, '');
}
const toEmail = (name) => `${nameKey(name)}@gipfelquiz.firebaseapp.com`;

export function account() {
  const u = A && A.auth.currentUser;
  if (!u) return { anon: true, name: null };
  return { anon: u.isAnonymous, name: u.isAnonymous ? null : (u.email || '').split('@')[0] };
}

function authError(e) {
  const c = (e && e.code) || '';
  if (c.includes('email-already-in-use') || c.includes('credential-already-in-use')) return 'Dieser Name ist schon vergeben.';
  if (c.includes('weak-password')) return 'Das Passwort braucht mindestens 6 Zeichen.';
  if (c.includes('invalid-credential') || c.includes('wrong-password') || c.includes('user-not-found') || c.includes('invalid-login')) return 'Name oder Passwort stimmt nicht.';
  if (c.includes('too-many-requests')) return 'Zu viele Versuche. Warte kurz und probier es nochmal.';
  if (c.includes('operation-not-allowed')) return 'Konten sind in Firebase noch nicht eingeschaltet (E-Mail/Passwort aktivieren).';
  if (c.includes('network')) return 'Keine Internetverbindung.';
  if (c.includes('invalid-email')) return 'Dieser Name geht leider nicht.';
  return 'Das hat nicht geklappt. Versuch es nochmal.';
}

// Macht aus dem aktuellen (anonymen) Spieler ein richtiges Konto. Die Spieler-ID und alle Statistiken bleiben erhalten.
export async function register(name, pw) {
  try {
    const { m, auth } = A;
    const cred = m.EmailAuthProvider.credential(toEmail(name), pw);
    const u = auth.currentUser;
    const res = u && u.isAnonymous ? await m.linkWithCredential(u, cred) : await m.createUserWithEmailAndPassword(auth, toEmail(name), pw);
    uid = res.user.uid;
    return null;
  } catch (e) { console.warn(e); return authError(e); }
}

export async function login(name, pw) {
  try {
    const res = await A.m.signInWithEmailAndPassword(A.auth, toEmail(name), pw);
    uid = res.user.uid;
    return null;
  } catch (e) { console.warn(e); return authError(e); }
}

export async function logout() {
  await stopPresence();
  await A.m.signOut(A.auth);
  uid = (await A.m.signInAnonymously(A.auth)).user.uid;
}

function withTimeout(p, ms) {
  return Promise.race([p, new Promise((_, rej) => setTimeout(() => rej(new Error('Zeitüberschreitung')), ms))]);
}

// ---------- Spielerprofile ----------
export async function savePlayer(profile) {
  if (!uid) return;
  const { fs, store } = F;
  await fs.setDoc(fs.doc(store, 'players', uid), {
    nick: profile.nick, avatar: profile.avatar, created: profile.created,
    stats: profile.stats, updated: fs.serverTimestamp()
  });
}

export async function loadMe() {
  if (!uid) return null;
  const { fs, store } = F;
  const snap = await fs.getDoc(fs.doc(store, 'players', uid));
  return snap.exists() ? snap.data() : null;
}

export async function loadPlayers() {
  if (!uid) return [];
  const { fs, store } = F;
  const snap = await withTimeout(fs.getDocs(fs.collection(store, 'players')), 10000);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

// ---------- Seilschaft (Live-Räume) ----------
const r = (path) => F.db.ref(F.rt, path);

export async function createRoom(code, me) {
  const { db } = F;
  const exists = await db.get(r(`rooms/${code}`));
  if (exists.exists() && Date.now() - (exists.val().created || 0) < 6 * 3600e3) return false;
  await db.set(r(`rooms/${code}`), {
    host: uid, state: 'lobby', qIndex: -1, qIds: [], created: Date.now(),
    players: { [uid]: { nick: me.nick, avatar: me.avatar, total: 0, at: Date.now() } }
  });
  db.onDisconnect(r(`rooms/${code}/players/${uid}`)).remove();
  return true;
}

// rejoin: Man war schon in diesem Raum (z. B. nach Neuladen) und darf auch in ein laufendes Spiel zurück.
export async function joinRoom(code, me, rejoin = false) {
  const { db } = F;
  const snap = await db.get(r(`rooms/${code}`));
  if (!snap.exists()) return rejoin ? 'Deine Seilschaft gibt es nicht mehr.' : 'Diesen Raum gibt es nicht.';
  const room = snap.val();
  if (rejoin && room.state === 'end') return 'Deine Seilschaft ist schon zu Ende.';
  if (room.state !== 'lobby' && !rejoin && !(room.players && room.players[uid])) return 'Das Spiel in diesem Raum läuft schon.';
  await db.set(r(`rooms/${code}/players/${uid}`), { nick: me.nick, avatar: me.avatar, total: 0, at: Date.now() });
  db.onDisconnect(r(`rooms/${code}/players/${uid}`)).remove();
  return null;
}

export function watchRoom(code, cb) {
  return F.db.onValue(r(`rooms/${code}`), (s) => cb(s.val()));
}

export const hostUpdate = (code, patch) => F.db.update(r(`rooms/${code}`), patch);
export const sendAnswer = (code, qi, data) => F.db.set(r(`rooms/${code}/answers/${qi}/${uid}`), data);
export const setMyTotal = (code, total) => F.db.update(r(`rooms/${code}/players/${uid}`), { total });
export const leaveRoom = (code) => F.db.remove(r(`rooms/${code}/players/${uid}`));
export const deleteRoom = (code) => F.db.remove(r(`rooms/${code}`));

// ---------- Mitlernen: wie oft wurde welche Antwort gegeben? ----------
// Eine Zählerdatei pro Frage: stats/<frage-id> = { n: alle Antworten, c: { antwort: anzahl } }
export async function loadQStats(ids) {
  if (!uid) return {};
  const { fs, store } = F;
  const out = {};
  await Promise.all([...new Set(ids)].map(async (id) => {
    try {
      const s = await fs.getDoc(fs.doc(store, 'stats', String(id)));
      if (s.exists()) out[id] = s.data();
    } catch (e) { /* ohne Zahlen geht es auch */ }
  }));
  return out;
}

export function countAnswer(qid, key) {
  if (!uid) return;
  const { fs, store } = F;
  fs.setDoc(fs.doc(store, 'stats', String(qid)), { n: fs.increment(1), c: { [key]: fs.increment(1) } }, { merge: true })
    .catch((e) => console.warn('Zählen fehlgeschlagen', e));
}

// ---------- Freunde ----------
// friendReq/<von>_<an> = offene Anfrage. friends/<a>_<b> (a < b) = Freundschaft, beide Seiten sehen sie.
const pairId = (x, y) => (x < y ? [x, y] : [y, x]);

// Meldet sich bei jeder Änderung: { inc: eingehende Anfragen, out: gesendete, friends: [ids] }
export function watchSocial(cb) {
  if (!uid) return () => {};
  const { fs, store } = F, me = uid;
  const st = { inc: [], out: [], fa: [], fb: [] };
  const emit = () => cb({ inc: st.inc, out: st.out, friends: [...new Set([...st.fa, ...st.fb])] });
  const on = (q, k, map) => fs.onSnapshot(q, (s) => { st[k] = s.docs.map((d) => map(d.data())); emit(); },
    (e) => console.warn('Freunde:', e && e.code));
  const col = (n) => fs.collection(store, n);
  const offs = [
    on(fs.query(col('friendReq'), fs.where('to', '==', me)), 'inc', (d) => ({ id: d.from, nick: d.nick, at: d.at })),
    on(fs.query(col('friendReq'), fs.where('from', '==', me)), 'out', (d) => ({ id: d.to, nick: d.toNick, at: d.at })),
    on(fs.query(col('friends'), fs.where('a', '==', me)), 'fa', (d) => d.b),
    on(fs.query(col('friends'), fs.where('b', '==', me)), 'fb', (d) => d.a)
  ];
  return () => offs.forEach((f) => f());
}

export function sendFriendReq(to, myNick, toNick) {
  const { fs, store } = F;
  return fs.setDoc(fs.doc(store, 'friendReq', `${uid}_${to}`), { from: uid, to, nick: String(myNick).slice(0, 16), toNick: String(toNick).slice(0, 16), at: Date.now() });
}
export async function acceptFriend(from, alsoMine) {
  const { fs, store } = F;
  const [a, b] = pairId(uid, from);
  await fs.setDoc(fs.doc(store, 'friends', `${a}_${b}`), { a, b, at: Date.now() });
  await fs.deleteDoc(fs.doc(store, 'friendReq', `${from}_${uid}`)).catch(() => {});
  if (alsoMine) await fs.deleteDoc(fs.doc(store, 'friendReq', `${uid}_${from}`)).catch(() => {});
}
export const declineFriend = (from) => F.fs.deleteDoc(F.fs.doc(F.store, 'friendReq', `${from}_${uid}`));
export const cancelFriendReq = (to) => F.fs.deleteDoc(F.fs.doc(F.store, 'friendReq', `${uid}_${to}`));
export function removeFriend(id) {
  const [a, b] = pairId(uid, id);
  return F.fs.deleteDoc(F.fs.doc(F.store, 'friends', `${a}_${b}`));
}

// ---------- Online-Status ----------
// presence/<uid> = { on, at, room }. Verschwindet automatisch, wenn die Verbindung abreißt.
let presRoom = null, presWatch = false;
function writePresence() {
  if (!uid || !F) return;
  const { db } = F, ref = r(`presence/${uid}`);
  db.onDisconnect(ref).remove()
    .then(() => db.set(ref, { on: true, at: db.serverTimestamp(), ...(presRoom ? { room: presRoom } : {}) }))
    .catch(() => {});
}
export function startPresence() {
  if (!uid || !F) return;
  if (!presWatch) { presWatch = true; F.db.onValue(r('.info/connected'), (s) => { if (s.val() === true) writePresence(); }); }
  writePresence();
}
export function setPresenceRoom(code) { presRoom = code || null; writePresence(); }
export function stopPresence() {
  if (!uid || !F) return Promise.resolve();
  return F.db.remove(r(`presence/${uid}`)).catch(() => {});
}
export function watchPresence(id, cb) {
  return F.db.onValue(r(`presence/${id}`), (s) => cb(s.val()), () => cb(null));
}

// ---------- Einladungen zur Seilschaft ----------
// invites/<an>/<von> = { code, nick, at }
export const sendInvite = (to, code, nick) => F.db.set(r(`invites/${to}/${uid}`), { code: String(code), nick: String(nick).slice(0, 16), at: Date.now() });
export function watchInvites(cb) {
  if (!uid) return () => {};
  return F.db.onValue(r(`invites/${uid}`), (s) => cb(s.val() || {}), () => cb({}));
}
export const clearInvite = (from) => F.db.remove(r(`invites/${uid}/${from}`)).catch(() => {});

// ---------- Gemeldete Antworten ----------
// reports/<frage>_<antwort>_<uid>: „Meine Antwort war richtig!“. Pro Spieler zählt jede Antwort nur einmal.
export function reportAnswer(qid, q, a, key, nick) {
  const { fs, store } = F;
  return fs.setDoc(fs.doc(store, 'reports', `${qid}_${key}_${uid}`.slice(0, 300)), {
    qid: Number(qid), q: String(q).slice(0, 200), a: String(a).slice(0, 60), nick: String(nick).slice(0, 16), uid, at: Date.now()
  });
}
export async function loadReports() {
  const { fs, store } = F;
  const snap = await withTimeout(fs.getDocs(fs.collection(store, 'reports')), 10000);
  return snap.docs.map((d) => d.data());
}

// ---------- Admin: Geschenke (Münzen, Figuren) ----------
// gifts/<id> = { to, coins, add: [figuren], remove: [figuren], at }. Nur Admins dürfen sie anlegen.
export function sendGift(to, gift) {
  const { fs, store } = F;
  return fs.addDoc(fs.collection(store, 'gifts'), { to, coins: gift.coins || 0, add: gift.add || [], remove: gift.remove || [], at: Date.now(), ...(gift.wipe ? { wipe: true } : {}) });
}
export function watchGifts(cb) {
  if (!uid) return () => {};
  const { fs, store } = F;
  return fs.onSnapshot(fs.query(fs.collection(store, 'gifts'), fs.where('to', '==', uid)),
    (s) => cb(s.docs.map((d) => ({ id: d.id, ...d.data() }))), (e) => console.warn('Geschenke:', e && e.code));
}
export const deleteGift = (id) => F.fs.deleteDoc(F.fs.doc(F.store, 'gifts', id)).catch(() => {});

// Admin: Spielerdaten löschen (Profil, Freundschaften) und den Spieler beim nächsten Öffnen abmelden
export async function deletePlayer(id) {
  const { fs, store } = F;
  await sendGift(id, { wipe: true });
  await fs.deleteDoc(fs.doc(store, 'players', id));
  for (const k of ['a', 'b']) {
    const s = await fs.getDocs(fs.query(fs.collection(store, 'friends'), fs.where(k, '==', id)));
    await Promise.all(s.docs.map((d) => fs.deleteDoc(d.ref).catch(() => {})));
  }
}
export const deleteMe = () => (uid ? F.fs.deleteDoc(F.fs.doc(F.store, 'players', uid)).catch(() => {}) : Promise.resolve());
