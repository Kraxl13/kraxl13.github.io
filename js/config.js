// Spielname und Firebase-Verbindung. Den Namen kannst du jederzeit hier ändern.
export const GAME_NAME = 'Kraxl';

export const firebaseConfig = {
  apiKey: 'AIzaSyBza8XV6imbvmLYt_nXylWqSJooSsPlVDc',
  authDomain: 'gipfelquiz.firebaseapp.com',
  databaseURL: 'https://gipfelquiz-default-rtdb.europe-west1.firebasedatabase.app',
  projectId: 'gipfelquiz',
  storageBucket: 'gipfelquiz.firebasestorage.app',
  messagingSenderId: '94145955647',
  appId: '1:94145955647:web:0a2279631ed2ca38bbf58a'
};

// Spielregeln
export const ROUND_QUESTIONS = 7;
export const SECONDS = 30;
export const EVEREST = 8849;
export const TIERS = [
  { name: 'Wiese', pts: 10, color: '#5E9E3A', emoji: '🌱' },
  { name: 'Hütte', pts: 30, color: '#A8692E', emoji: '🛖' },
  { name: 'Gletscher', pts: 60, color: '#3B8FC4', emoji: '🧊' },
  { name: 'Grat', pts: 85, color: '#5B6878', emoji: '🪨' },
  { name: 'Gipfelkreuz', pts: 100, color: '#D7263D', emoji: '🏔️' }
];
// Punkte -> Höhenmeter: 700 Punkte (7 x Gipfelkreuz) = Everest
export const toMeters = (pts) => Math.round(pts * EVEREST / (ROUND_QUESTIONS * 100));
export const MOUNTAINS = [
  ['Brocken', 1141], ['Feldberg', 1493], ['Zugspitze', 2962], ['Großglockner', 3798],
  ['Matterhorn', 4478], ['Mont Blanc', 4806], ['Kilimandscharo', 5895], ['Denali', 6190],
  ['Aconcagua', 6961], ['K2', 8611], ['Everest', 8849]
];
export const VERSION = '202612062251';
