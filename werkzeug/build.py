"""Baut fragen.json: parst die Fragenlisten, verbindet die Handeinschätzung (@0-4)
mit deutschen Worthäufigkeiten (wordfreq) und schreibt das Ergebnis fürs Spiel."""
import json, re, sys, unicodedata
from wordfreq import zipf_frequency

import glob, importlib
sys.path.insert(0, '.')
ALL = []
for f in sorted(glob.glob('fragen_*.py')):
    ALL += importlib.import_module(f[:-3]).Q

def norm(s):
    s = s.lower().replace('ä', 'ae').replace('ö', 'oe').replace('ü', 'ue').replace('ß', 'ss')
    s = unicodedata.normalize('NFKD', s)
    s = ''.join(c for c in s if unicodedata.category(c) != 'Mn')
    return re.sub(r'[^a-z0-9+#]', '', s)

def wf_tier(p):
    return 0 if p < 0.07 else 1 if p < 0.22 else 2 if p < 0.5 else 3 if p < 0.82 else 4

out, report = [], []
for qi, item in enumerate(ALL):
    entries, rejects, seen, pat = [], [], set(), None
    for raw in [x.strip() for x in re.split(r'(?:[,\n]\s*|\s+(?=!))(?![^()]*\))', item['a'].strip()) if x.strip()]:
        if raw.startswith('~'):  # Muster: <Ding> + eines dieser Verben zählt auch, wenn es nicht in der Liste steht
            verbs, t = raw[1:].rsplit('@', 1)
            pat = {'v': sorted({norm(v) for v in verbs.split('|')}, key=len, reverse=True), 't': int(t)}
            continue
        if raw.startswith('!'):
            names, why = raw[1:].split('=', 1)
            assert why.strip().endswith(('.', '!', '?')), f'Begründung kaputt (Komma?): {raw}'
            rejects.append({'k': [norm(n) for n in names.split('|')], 'why': why.strip()})
            continue
        m = re.match(r'^(.*)@(\d)$', raw)
        names, manual = (m.group(1), int(m.group(2))) if m else (raw, None)
        aliases = [a.strip() for a in names.split('|') if a.strip()]
        keys = [norm(a) for a in aliases]
        if keys[0] in seen:
            continue
        seen.update(keys)
        z = max(zipf_frequency(a, 'de') for a in aliases)
        entries.append({'name': aliases[0], 'alias': aliases[1:], 'manual': manual, 'z': z, 'multi': any(' ' in x or '-' in x for x in aliases)})
    order = sorted(range(len(entries)), key=lambda i: -entries[i]['z'])
    n = len(entries)
    for rank, i in enumerate(order):
        e = entries[i]
        w = wf_tier(rank / max(1, n - 1))
        man = e['manual'] if e['manual'] is not None else w
        if e['multi']: w = man  # Wortgruppen sind in Häufigkeitslisten immer selten
        # Große Abweichung = meist ein mehrdeutiges Wort (z. B. Fluss "Aller"): dann zählt die Handeinschätzung
        e['t'] = man if abs(man - w) >= 3 else int(round(0.65 * man + 0.35 * w + 1e-9))
        if abs(man - w) >= 3:
            report.append(f"{item['q'][:28]:28} {e['name']:22} hand {man} / häufigkeit {w} -> {e['t']}")
    dist = [sum(1 for e in entries if e['t'] == t) for t in range(5)]
    out.append({'id': qi, 'q': item['q'], 'cat': item['cat'],
                'a': [[e['name']] + e['alias'] + [e['t']] for e in entries],
                'no': rejects, **({'pat': pat} if pat else {})})
    print(f"{qi:2} {item['q'][:50]:50} n={n:3} {dist}")

json.dump(out, open('../data/fragen.json', 'w'), ensure_ascii=False, separators=(',', ':'))
open('review.txt', 'w').write('\n'.join(report))
print(len(out), 'Fragen,', sum(len(o['a']) for o in out), 'Antworten,', len(report), 'große Abweichungen')
