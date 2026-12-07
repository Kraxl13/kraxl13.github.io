"""Erzeugt ergaenzung_z_neu.py: Orte aus GeoNames (über geonamescache) und Wörter aus wordfreq
für die neuen Fragen von Dezember 2026. Aufruf: python3 gen_neu.py"""
import re
import geonamescache
from wordfreq import iter_wordlist, zipf_frequency

gc = geonamescache.GeonamesCache(min_city_population=500)
CITIES = list(gc.get_cities().values())
LATIN = re.compile(r"^[A-Za-zÀ-ÖØ-öø-ÿĀ-žḀ-ỿ' .\-]+$")

def clean(n):
    return n.replace(',', ' ').strip()

def aliases(c, limit):
    out = []
    for a in c.get('alternatenames') or []:
        a = clean(a)
        if 2 < len(a) <= 25 and LATIN.match(a) and not a.isupper() and a[0].isupper() and a != c['name'] and a not in out:
            out.append(a)
        if len(out) >= limit:
            break
    return out

def entry(c, tier, limit=0):
    names = [clean(c['name'])] + (aliases(c, limit) if limit else [])
    return '|'.join(names) + f'@{tier}'

blocks = []
def block(q, items):
    blocks.append(f"ADD.append(({q!r}, \"\"\"\n" + ',\n'.join(items) + '\n"""))\n')

# Orte in drei Bundesländern (GeoNames admin1: 02 Bayern, 07 NRW, 01 Baden-Württemberg)
for code, q in [('02', 'Nenne eine Stadt oder einen Ort in Bayern.'),
                ('07', 'Nenne eine Stadt oder einen Ort in Nordrhein-Westfalen.'),
                ('01', 'Nenne eine Stadt oder einen Ort in Baden-Württemberg.')]:
    cs = sorted((c for c in CITIES if c['countrycode'] == 'DE' and c['admin1code'] == code), key=lambda c: -c['population'])
    block(q, [entry(c, 3 if c['population'] >= 50000 else 4) for c in cs])

# Griechenland: Orte ab 2000 Einwohnern
cs = sorted((c for c in CITIES if c['countrycode'] == 'GR' and c['population'] >= 2000), key=lambda c: -c['population'])
block('Nenne eine Stadt in Griechenland.', [entry(c, 3 if c['population'] >= 50000 else 4, 3) for c in cs])

# Asien: Städte ab 200.000 Einwohnern (Russland nur östlich des Urals, Türkei nur der asiatische Teil)
ASIA = set('AF AM AZ BH BD BT BN KH CN CY GE IN ID IR IQ IL JP JO KZ KW KG LA LB MY MV MN MM NP KP OM PK PS PH QA SA SG KR LK SY TW TJ TH TL TM AE UZ VN YE HK MO'.split())
def asian(c):
    if c['countrycode'] in ASIA: return True
    if c['countrycode'] == 'RU': return c['longitude'] > 60
    if c['countrycode'] == 'TR': return c['longitude'] > 29.1
    return False
cs = sorted((c for c in CITIES if asian(c) and c['population'] >= 200000), key=lambda c: -c['population'])
block('Nenne eine Stadt in Asien.', [entry(c, 3 if c['population'] >= 1000000 else 4, 4) for c in cs])

# Wörter mit bestimmtem Anfang aus dem deutschen Wortschatz
def words(prefix, minlen):
    out = []
    for w in iter_wordlist('de'):
        if w.startswith(prefix) and len(w) >= minlen and w.isalpha() and zipf_frequency(w, 'de') >= 1.3:
            out.append(w[0].upper() + w[1:])
        if len(out) >= 600:
            break
    return out
# Paket 8: Orte mit „Bad“, „-burg“, „Sankt/San/Santa/Saint“ und „Groß/Grand/Great“
DACH = {'DE', 'AT', 'CH'}
cs = sorted((c for c in CITIES if c['countrycode'] in DACH and c['name'].startswith('Bad ')), key=lambda c: -c['population'])
block('Nenne eine Stadt oder einen Ort, der mit „Bad“ beginnt.', [entry(c, 3 if c['population'] >= 20000 else 4) for c in cs])

cs = sorted((c for c in CITIES if c['name'].endswith('burg') and ' ' not in c['name'] and (c['countrycode'] in DACH | {'LU', 'BE', 'NL', 'FR', 'ZA', 'RU', 'US'})), key=lambda c: -c['population'])
block('Nenne eine Stadt, deren Name auf „-burg“ endet.', [entry(c, 3 if c['population'] >= 50000 else 4) for c in cs])

SAINT = re.compile(r"^(Sankt|St\.|Saint|Sainte|San|Santa|Santo|São|Sant'|Sint|Santiago)[ \-]")
cs = sorted((c for c in CITIES if SAINT.match(c['name']) and c['population'] >= 5000), key=lambda c: -c['population'])
block('Nenne einen Ort, der mit „Sankt“, „Saint“, „San“, „Santa“ oder „São“ beginnt.', [entry(c, 3 if c['population'] >= 200000 else 4) for c in cs])

GROSS = re.compile(r"(^|[ \-])(Groß|Gross|Grand|Grande|Great)([ \-]|$)|^Groß")
cs = sorted((c for c in CITIES if GROSS.search(c['name']) and (c['countrycode'] in DACH or c['population'] >= 10000)), key=lambda c: -c['population'])
block('Nenne einen Ort oder eine Sehenswürdigkeit mit „Groß“, „Grand“ oder „Great“ im Namen.', [entry(c, 3 if c['population'] >= 100000 else 4) for c in cs])

block('Nenne ein Wort, das mit „Haus“ beginnt.', words('haus', 7))
block('Nenne ein Wort, das mit „Sonne“ beginnt.', words('sonne', 8))

open('ergaenzung_z_neu.py', 'w').write('# Automatisch erzeugt von gen_neu.py (GeoNames, wordfreq). Nicht von Hand bearbeiten.\nADD = []\n\n' + '\n'.join(blocks))
print('ok', sum(b.count('\n') for b in blocks), 'Zeilen')
