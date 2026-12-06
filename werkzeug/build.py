"""Baut fragen.json: parst die Fragenlisten, verbindet die Handeinschätzung (@0-4)
mit deutschen Worthäufigkeiten (wordfreq) und schreibt das Ergebnis fürs Spiel."""
import json, re, sys, unicodedata
from wordfreq import zipf_frequency

import glob, importlib
sys.path.insert(0, '.')
ALL = []
for f in sorted(glob.glob('fragen_*.py')):
    ALL += importlib.import_module(f[:-3]).Q
# Ergänzungen: zusätzliche Antworten zu bestehenden Fragen (Standard-Stufe 4 = Gipfelkreuz)
EXTRA = {}
for f in sorted(glob.glob('ergaenzung_*.py')):
    for qtext, txt in importlib.import_module(f[:-3]).ADD:
        EXTRA.setdefault(qtext, []).append(txt)
unknown = set(EXTRA) - {i['q'] for i in ALL}
assert not unknown, f'Ergänzung zu unbekannter Frage: {unknown}'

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
    parts = [(x, False) for x in re.split(r'(?:[,\n]\s*|\s+(?=!))(?![^()]*\))', item['a'].strip())]
    for txt in EXTRA.get(item['q'], []):
        parts += [(x, True) for x in re.split(r'(?:[,\n]\s*|\s+(?=!))(?![^()]*\))', txt.strip())]
    for raw, extra in [(x.strip(), e) for x, e in parts if x.strip()]:
        if raw.startswith('~'):  # Muster: <Ding> + eines dieser Verben zählt auch, wenn es nicht in der Liste steht
            verbs, t = raw[1:].rsplit('@', 1)
            vs = {norm(v) for v in verbs.split('|')} | set(pat['v'] if pat else [])
            pat = {'v': sorted(vs, key=lambda v: (-len(v), v)), 't': int(t)}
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
            # Ergänzung zu einer vorhandenen Antwort: weitere Schreibweisen anhängen
            if extra:
                tgt = next(e for e in entries if keys[0] in e['keys'])
                for a, k in zip(aliases, keys):
                    if k not in seen: tgt['alias'].append(a); tgt['keys'].add(k); seen.add(k)
            continue
        seen.update(keys)
        z = max(zipf_frequency(a, 'de') for a in aliases)
        entries.append({'keys': set(keys), 'name': aliases[0], 'alias': aliases[1:], 'manual': manual, 'z': z, 'extra': extra, 'multi': any(' ' in x or '-' in x for x in aliases)})
    base = [e for e in entries if not e['extra']]
    order = sorted(range(len(base)), key=lambda i: -base[i]['z'])
    n = len(base)
    zs = sorted((e['z'] for e in base), reverse=True)
    rankOf = {id(base[i]): r for r, i in enumerate(order)}
    for e in entries:
        # Ergänzungen werden an der Häufigkeitsverteilung der ursprünglichen Liste gemessen, damit sich alte Stufen nicht verschieben
        rank = rankOf[id(e)] if not e['extra'] else sum(1 for z in zs if z > e['z'])
        w = wf_tier(rank / max(1, n - 1))
        man = e['manual'] if e['manual'] is not None else w
        if e['extra'] and e['manual'] is None:
            # Ergänzung ohne Handeinschätzung: Wortgruppen 3, sonst nach Häufigkeit, aber mindestens Gletscher
            e['t'] = 3 if e['multi'] else max(2, w)
            continue
        if e['multi']: w = man  # Wortgruppen sind in Häufigkeitslisten immer selten
        # Große Abweichung = meist ein mehrdeutiges Wort (z. B. Fluss "Aller"): dann zählt die Handeinschätzung
        e['t'] = man if abs(man - w) >= 3 else int(round(0.65 * man + 0.35 * w + 1e-9))
        if abs(man - w) >= 3:
            report.append(f"{item['q'][:28]:28} {e['name']:22} hand {man} / häufigkeit {w} -> {e['t']}")
    entries.sort(key=lambda e: e['extra'])
    dist = [sum(1 for e in entries if e['t'] == t) for t in range(5)]
    out.append({'id': qi, 'q': item['q'], 'cat': item['cat'],
                'a': [[e['name']] + e['alias'] + [e['t']] for e in entries],
                'no': rejects, **({'pat': pat} if pat else {})})
    print(f"{qi:2} {item['q'][:50]:50} n={n:3} {dist}")

json.dump(out, open('../data/fragen.json', 'w'), ensure_ascii=False, separators=(',', ':'))
open('review.txt', 'w').write('\n'.join(report))
print(len(out), 'Fragen,', sum(len(o['a']) for o in out), 'Antworten,', len(report), 'große Abweichungen')
