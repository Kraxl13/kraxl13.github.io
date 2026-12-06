// Antwortprüfung: Umlaute, Tippfehler, Mehrzahl und weibliche Formen werden toleriert.

export function norm(s) {
  return String(s).toLowerCase()
    .replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
    .normalize('NFKD').replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9+#]/g, '');
}

const SUF = ['innen', 'in', 'en', 'er', 'es', 'n', 's', 'e'];
function stems(k) {
  const out = [k];
  for (const s of SUF) if (k.endsWith(s) && k.length - s.length >= 3) out.push(k.slice(0, -s.length));
  return out;
}

function lev(a, b) {
  let p = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const c = [i];
    for (let j = 1; j <= b.length; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    p = c;
  }
  return p[b.length];
}

// Frage aus fragen.json -> Suchindex
export function buildIndex(q) {
  const exact = new Map(), loose = new Map(), list = [];
  for (const row of q.a) {
    const tier = row[row.length - 1];
    const names = row.slice(0, -1);
    const e = { name: names[0], tier };
    list.push(e);
    for (const n of names) { const k = norm(n); if (k && !exact.has(k)) exact.set(k, e); }
  }
  for (const [k, e] of exact) for (const s of stems(k)) if (!exact.has(s) && !loose.has(s)) loose.set(s, e);
  const no = new Map();
  for (const r of q.no || []) for (const k of r.k) no.set(k, r.why);
  return { exact, loose, list, no };
}

// -> { entry } | { reject: 'Begründung' } | null
export function match(idx, input) {
  const k = norm(input);
  if (!k) return null;
  if (idx.no.has(k)) return { reject: idx.no.get(k) };
  for (const s of stems(k)) {
    if (idx.exact.has(s)) return { entry: idx.exact.get(s) };
    if (idx.loose.has(s)) return { entry: idx.loose.get(s) };
  }
  const tol = k.length >= 9 ? 2 : k.length >= 5 ? 1 : 0;
  if (!tol) return null;
  let best = null, bd = 99;
  for (const [a, e] of idx.exact) {
    if (Math.abs(a.length - k.length) > tol) continue;
    const d = lev(k, a);
    if (d < bd) { bd = d; best = e; }
  }
  return bd <= tol ? { entry: best } : null;
}

// Ein paar Beispielantworten einer Stufe, ohne die eigene
export function samples(idx, tier, n, not) {
  const a = idx.list.filter((e) => e.tier === tier && e.name !== not).map((e) => e.name);
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a.slice(0, n);
}
