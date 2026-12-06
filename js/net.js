// Verbindung zu Firebase: anonyme Anmeldung, Spielerprofile (Firestore) und Live-Räume (Realtime Database).
// Wenn Firebase nicht erreichbar ist, läuft das Spiel offline weiter (nur Solo, lokale Statistik).
import { firebaseConfig } from './config.js';

const V = '12.19.0';
const CDN = `https://www.gstatic.com/firebasejs/${V}`;
let F = null; // geladene Module
let uid = null;

export const online = () => !!uid;
export const myId = () => uid;

export async function connect() {
  try {
    const [appM, authM, fsM, dbM] = await Promise.all([
      import(`${CDN}/firebase-app.js`), import(`${CDN}/firebase-auth.js`),
      import(`${CDN}/firebase-firestore.js`), import(`${CDN}/firebase-database.js`)
    ]);
    const app = appM.initializeApp(firebaseConfig);
    const auth = authM.getAuth(app);
    F = { fs: fsM, db: dbM, store: fsM.getFirestore(app), rt: dbM.getDatabase(app) };
    const cred = await withTimeout(authM.signInAnonymously(auth), 8000);
    uid = cred.user.uid;
    return true;
  } catch (e) {
    console.warn('Offline-Modus:', e && e.message);
    uid = null;
    return false;
  }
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

export async function joinRoom(code, me) {
  const { db } = F;
  const snap = await db.get(r(`rooms/${code}`));
  if (!snap.exists()) return 'Diesen Raum gibt es nicht.';
  const room = snap.val();
  if (room.state !== 'lobby' && !(room.players && room.players[uid])) return 'Das Spiel in diesem Raum läuft schon.';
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
