"""Erzeugt ergaenzung_z_daten2.py: zusätzliche richtige Antworten aus offenen Datensätzen.
Quellen (vorher nach /tmp/dl laden):
  TidyTuesday (github.com/rfordatascience/tidytuesday): Formel-1-Fahrer (2021-09-07), Vulkane (Smithsonian GVP, 2020-05-12),
  Käse (cheese.com, 2024-06-04), Brettspiele (BoardGameGeek, 2022-01-25), Nobelpreisträger (2019-05-14),
  Programmiersprachen (PLDB, 2023-03-21), Anime (MyAnimeList, 2019-04-23), Hunderassen (AKC, 2022-02-01)
  Babel/CLDR: deutsche Namen von Sprachen und Währungen
Aufruf: python3 gen_daten2.py"""
import csv, re
from babel import Locale
from babel.numbers import list_currencies, get_currency_name

D = '/tmp/dl/'
def rows(f):
    return list(csv.DictReader(open(D + f, encoding='utf-8', errors='replace')))
def clean(s):
    s = s.replace('\xa0', ' ').replace('\\"', '"').replace(',', ' ').replace('!', '')
    return re.sub(r'\s+', ' ', s).strip()
def ok(s):
    return len(s) >= 2 and '@' not in s and '|' not in s and '~' not in s

blocks = []
def block(q, items):
    items = [i for i in items if i]
    blocks.append(f"ADD.append(({q!r}, \"\"\"\n" + ',\n'.join(items) + '\n"""))\n')
    print(len(items), q)

def e(names, t):
    names = [clean(n) for n in names]
    names = [n for i, n in enumerate(names) if ok(n) and n not in names[:i]]
    return '|'.join(names) + f'@{t}' if names else None

# Formel 1: alle Fahrer der Weltmeisterschaft seit 1950
block('Nenne einen Formel-1-Fahrer.', [e([f"{r['forename']} {r['surname']}", r['surname']], 4) for r in rows('drivers.csv')])

# Vulkane (Smithsonian Global Volcanism Program)
block('Nenne einen Vulkan.', [e([r['volcano_name']], 4) for r in rows('volcano.csv') if not r['volcano_name'].lower().startswith('unnamed')])

# Käsesorten (cheese.com)
block('Nenne eine Käsesorte.', [e([r['cheese']], 4) for r in rows('cheeses.csv')])

# Brett- und Kartenspiele (BoardGameGeek): die 1500 meistbewerteten
bg = sorted(rows('ratings.csv'), key=lambda r: -int(r['users_rated'] or 0))[:1500]
block('Nenne ein Brettspiel oder Kartenspiel.', [e([r['name']], 3 if i < 300 else 4) for i, r in enumerate(bg)])

# Wissenschaftler: Nobelpreisträger in Physik, Chemie und Medizin
sci = []
for r in rows('nobel_winners.csv'):
    if r['category'] in ('Physics', 'Chemistry', 'Medicine') and r['laureate_type'] == 'Individual':
        full = r['full_name']; last = full.split()[-1]
        sci.append(e([full] + ([last] if len(last) > 3 else []), 4))
block('Nenne einen berühmten Wissenschaftler oder eine Wissenschaftlerin.', sci)

# Programmiersprachen (PLDB): die 500 wichtigsten echten Programmiersprachen
pl = [r for r in rows('languages.csv') if r['type'] == 'pl' and r['language_rank'].isdigit()]
pl = sorted(pl, key=lambda r: int(r['language_rank']))[:300]
block('Nenne eine Programmiersprache.', [e([r['title']], 4) for r in pl])

# Anime (MyAnimeList): die 400 beliebtesten TV-Serien
an, seen = {}, set()
for r in csv.DictReader(open(D + 'tidy_anime.csv', encoding='utf-8', errors='replace')):
    if r['type'] == 'TV' and r['popularity'].isdigit() and r['animeID'] not in an:
        an[r['animeID']] = r
an = sorted(an.values(), key=lambda r: int(r['popularity']))[:400]
block('Nenne eine Zeichentrick- oder Animeserie.', [e([r['name'], r['title_english'] if r['title_english'] not in ('', 'NA') else ''], 4) for r in an])

# Hunderassen (AKC, englische Namen)
def breed(b):
    b = clean(b)
    m = re.match(r'^(.*?)\s*\((.*)\)$', b)
    if m: b = f"{m.group(2)} {m.group(1)}"
    w = b.split()
    if w and w[-1].endswith('s') and not w[-1].endswith('ss'): w[-1] = w[-1][:-1]
    return ' '.join(w)
block('Nenne eine Hunderasse.', [e([breed(r['Breed'])], 4) for r in rows('breed_traits.csv')])

# Sprachen (deutsche Namen aus CLDR)
de = Locale('de')
block('Nenne eine Sprache, die auf der Welt gesprochen wird.', [e([n], 4) for c, n in sorted(de.languages.items()) if len(c) <= 3 and not re.search(r'\(|^Alt|^Mittel|Unbekannt|Mehrsprachig|Keine|nicht', n)])

# Währungen (deutsche Namen aus CLDR, ohne Spezial- und Fondseinheiten)
cur = []
for c in sorted(list_currencies()):
    n = get_currency_name(c, locale='de')
    if n and n != c and not re.search(r'\(|Fonds|Einheit|Sonderziehung|Gold|Silber|Platin|Palladium|Test|Unbekannt|Rechnungs', n):
        cur.append(e([n], 4))
block('Nenne eine Währung.', cur)

open('ergaenzung_z_daten2.py', 'w').write('# Automatisch erzeugt von gen_daten2.py (offene Datensätze, siehe dort). Nicht von Hand bearbeiten.\nADD = []\n\n' + '\n'.join(blocks))
