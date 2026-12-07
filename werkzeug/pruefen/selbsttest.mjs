// Prüft, dass jede richtige Antwort (und jeder Alias) vom Spiel selbst erkannt wird.
// Aufruf (im Repo-Hauptordner): node werkzeug/pruefen/selbsttest.mjs   – Exit-Code 1 bei neuen Problemen.
import fs from 'fs';
import path from 'path';
import { fileURLToPath, pathToFileURL } from 'url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const { buildIndex, match } = await import(pathToFileURL(path.join(root, 'js', 'match.js')).href);
const Q = JSON.parse(fs.readFileSync(path.join(root, 'data', 'fragen.json'), 'utf8'));
const known = new Set(JSON.parse(fs.readFileSync(path.join(root, 'werkzeug', 'pruefen', 'bekannt_selbsttest.json'), 'utf8')).map(([i, n]) => i + '|' + n));
let bad = 0;
for (const q of Q) {
  const idx = buildIndex(q);
  for (const a of q.a) for (const n of a.slice(0, -1)) {
    const r = match(idx, n);
    if ((!r || !r.entry) && !known.has(q.id + '|' + n)) {
      bad++;
      console.log(`NICHT ERKANNT Frage ${q.id} (${q.q.slice(0, 45)}): ${JSON.stringify(n)} → ${r ? 'Ablehnung: ' + r.reject : 'kein Treffer'}`);
    }
  }
}
console.log('Probleme:', bad);
process.exit(bad ? 1 : 0);
