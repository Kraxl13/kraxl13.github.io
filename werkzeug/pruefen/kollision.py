"""Meldet neue Kollisionen: eine richtige Antwort, die gleichzeitig auf einer Ablehnung steht.
Aufruf (im Repo-Hauptordner): python3 werkzeug/pruefen/kollision.py   – Exit-Code 1 bei Problemen."""
import json, re, sys, unicodedata, pathlib
root = pathlib.Path(__file__).resolve().parents[2]
Q = json.load(open(root / 'data' / 'fragen.json', encoding='utf-8'))

def norm(s):
    s = s.lower().replace('ä', 'ae').replace('ö', 'oe').replace('ü', 'ue').replace('ß', 'ss')
    s = unicodedata.normalize('NFKD', s); s = ''.join(c for c in s if unicodedata.category(c) != 'Mn')
    return re.sub(r'[^a-z0-9+#]', '', s)

# Alte, gewollte Fälle (bewusste Ablehnung, obwohl der Name auch als Alias vorkommt)
OLD = {(51, 'Französisch-Guayana'), (108, 'Ymir'), (108, 'Fenrir'), (108, 'Jörmungandr'), (108, 'Sleipnir'), (108, 'Walküren'),
       (115, 'Abendstern'), (135, 'Badminton'), (146, 'Brisbane'), (151, 'Wolga'), (153, 'Maus'), (153, 'Kaninchen'), (153, 'Hase'),
       (175, 'Wales'), (194, 'Narwal'), (200, 'Chiemsee'), (204, 'Mashhad'), (204, 'Bāli')}
bad = 0
for q in Q:
    no = {k: r['why'] for r in q['no'] for k in r['k']}
    for a in q['a']:
        hit = [x for x in a[:-1] if norm(x) in no]
        if hit and (q['id'], a[0]) not in OLD:
            bad += 1
            print(f"KOLLISION Frage {q['id']} ({q['q'][:45]}): Antwort {a[0]!r} steht auch als Ablehnung: {no[norm(hit[0])]}")
print('Kollisionen:', bad)
sys.exit(1 if bad else 0)
