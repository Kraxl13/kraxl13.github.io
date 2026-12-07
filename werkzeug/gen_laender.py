"""Erzeugt fragen_o.py: Länder-Rätsel im Krillion-Stil aus Daten.
Quellen: GeoNames (geonamescache: Fläche, Einwohner, Nachbarländer), Babel/CLDR (deutsche Ländernamen),
dazu die Schreibweisen aus den vorhandenen Länderfragen (data/fragen.json).
Falsche Länder bekommen eine automatische Begründung. Aufruf: python3 gen_laender.py"""
import json, re, unicodedata
import geonamescache
from babel import Locale

SOV = ('AF AL DZ AD AO AG AR AM AU AT AZ BS BH BD BB BY BE BZ BJ BT BO BA BW BR BN BG BF BI CV KH CM CA CF TD CL CN CO KM '
       'CG CD CR CI HR CU CY CZ DK DJ DM DO EC EG SV GQ ER EE SZ ET FJ FI FR GA GM GE DE GH GR GD GT GN GW GY HT HN HU IS IN '
       'ID IR IQ IE IL IT JM JP JO KZ KE KI KP KR KW KG LA LV LB LS LR LY LI LT LU MG MW MY MV ML MT MH MR MU MX FM MD MC MN '
       'ME MA MZ MM NA NR NP NL NZ NI NE NG MK NO OM PK PW PA PG PY PE PH PL PT QA RO RU RW KN LC VC WS SM ST SA SN RS SC SL '
       'SG SK SI SB SO ZA SS ES LK SD SR SE CH SY TJ TZ TH TL TG TO TT TN TR TM TV UG UA AE GB US UY UZ VU VE VN YE ZM ZW '
       'VA PS XK').split()

def norm(s):
    s = s.lower().replace('ä', 'ae').replace('ö', 'oe').replace('ü', 'ue').replace('ß', 'ss')
    s = unicodedata.normalize('NFKD', s)
    return re.sub(r'[^a-z0-9]', '', ''.join(c for c in s if not unicodedata.combining(c)))

de = Locale('de').territories
NAME = {c: de.get(c, 'Kosovo').replace('’', "'") for c in SOV}
NAME.update({'PS': 'Palästina', 'VA': 'Vatikanstadt', 'XK': 'Kosovo', 'CD': 'Demokratische Republik Kongo',
             'CG': 'Republik Kongo', 'CI': 'Elfenbeinküste', 'CV': 'Kap Verde', 'TL': 'Osttimor', 'MM': 'Myanmar',
             'KN': 'St. Kitts und Nevis', 'LC': 'St. Lucia', 'VC': 'St. Vincent und die Grenadinen'})
EXTRA = {'US': ['USA', 'Amerika', 'Vereinigte Staaten', 'Vereinigte Staaten von Amerika'], 'GB': ['Großbritannien', 'Vereinigtes Königreich', 'UK'],
         'CI': ["Côte d'Ivoire"], 'MM': ['Birma', 'Burma'], 'CD': ['DR Kongo', 'Kongo-Kinshasa'], 'CG': ['Kongo-Brazzaville'],
         'CV': ['Kapverden', 'Cabo Verde'], 'SZ': ['Swasiland'], 'TL': ['Timor-Leste', 'Ost-Timor'], 'BY': ['Weißrussland', 'Belarus'],
         'MK': ['Mazedonien', 'Nordmazedonien'], 'CZ': ['Tschechische Republik', 'Tschechien'], 'VA': ['Vatikan', 'Vatikanstadt'],
         'PS': ['Palästinensische Gebiete'], 'NL': ['Holland', 'Niederlande'], 'KN': ['St. Kitts', 'Saint Kitts und Nevis'],
         'LC': ['Saint Lucia'], 'VC': ['Saint Vincent und die Grenadinen'], 'BA': ['Bosnien', 'Bosnien-Herzegowina'],
         'DO': ['Dominikanische Republik'], 'AE': ['VAE', 'Emirate'], 'FM': ['Mikronesien'], 'ST': ['São Tomé', 'Sao Tome und Principe'],
         'MD': ['Moldau', 'Moldawien', 'Republik Moldau'], 'KR': ['Südkorea'], 'KP': ['Nordkorea'], 'DE': ['Deutschland', 'BRD'],
         'RU': ['Russland'], 'CN': ['China', 'Volksrepublik China'], 'NZ': ['Neuseeland'], 'AU': ['Australien'], 'CA': ['Kanada'],
         'GQ': ['Äquatorialguinea'], 'CF': ['Zentralafrikanische Republik', 'ZAR'], 'SA': ['Saudi-Arabien'], 'TR': ['Türkei', 'Türkiye']}
# Schreibweisen aus den vorhandenen Länderfragen übernehmen
Q = json.load(open('../data/fragen.json'))
byKey = {}
for q in Q:
    if q['q'] in ('Nenne ein Land in Europa.', 'Nenne ein Land in Afrika.', 'Nenne ein Land in Asien.',
                  'Nenne ein Land in Süd- oder Mittelamerika.', 'Nenne ein Mitgliedsland der Europäischen Union.'):
        for a in q['a']:
            for n in a[:-1]:
                byKey.setdefault(norm(n), set()).add(tuple(a[:-1]))
ALIAS = {}
for c in SOV:
    names = [NAME[c]] + EXTRA.get(c, [])
    for n in list(names):
        for group in byKey.get(norm(n), ()):
            names += list(group)
    out = []
    for n in names:
        if n not in out and norm(n) not in [norm(x) for x in out]: out.append(n)
    ALIAS[c] = out
# Mehrdeutige Kurzformen (z. B. „Kongo“, „Korea“) weglassen
cnt = {}
for c in SOV:
    for n in ALIAS[c]: cnt.setdefault(norm(n), set()).add(c)
for c in SOV:
    ALIAS[c] = [n for n in ALIAS[c] if len(cnt[norm(n)]) == 1 or n == NAME[c]]
# Landesteile und unklare Kurzformen nicht als eigene Staaten werten
for c in SOV:
    ALIAS[c] = [n for n in ALIAS[c] if n not in ('England', 'Schottland', 'Wales', 'Nordirland', 'Korea')]

gc = geonamescache.GeonamesCache()
G = gc.get_countries()
G['XK'] = {'areakm2': 10908, 'population': 1800000, 'neighbours': 'RS,AL,MK,ME'}
G['PS'] = {'areakm2': 6020, 'population': 5000000, 'neighbours': 'IL,JO,EG'}
def nb(c): return [n for n in (G[c].get('neighbours') or '').split(',') if n in SOV and n != c]
# Kleine Korrekturen gegenüber älteren GeoNames-Daten
NB_FIX = {'SS': ['SD', 'ET', 'KE', 'UG', 'CD', 'CF'], 'SD': ['EG', 'LY', 'TD', 'CF', 'SS', 'ET', 'ER'],
          'AL': ['ME', 'XK', 'MK', 'GR'], 'CU': []}
def neighbours(c): return NB_FIX.get(c, nb(c))
POP_FIX = {'CY': 1260000, 'DJ': 1150000, 'EE': 1370000, 'TL': 1340000, 'SZ': 1230000}
def pop(c): return POP_FIX.get(c, G[c]['population'])

def fmt(n): return f"{n:,}".replace(',', '.')
blocks = []
def question(text, cat, ok, why, pick=None):
    """ok: Menge der Ländercodes. why(c): Begründung für ein falsches Land. pick(name): welche Schreibweisen passen."""
    acc, rej, used = [], [], set()
    for c in sorted(ok, key=lambda c: NAME[c]):
        names = [n for n in ALIAS[c] if (pick is None or pick(n))]
        if names:
            acc.append('|'.join(names)); used |= {norm(n) for n in names}
    for c in sorted(set(SOV) - set(ok), key=lambda c: NAME[c]):
        names = [n for n in ALIAS[c] if norm(n) not in used and len(n) > 2]
        if names: rej.append('!' + '|'.join(names) + '=' + why(c))
    blocks.append(f"q({text!r}, {cat!r}, \"\"\"\n" + ', '.join(acc) + '\n' + ' '.join(rej) + '\n""")\n')
    print(len(acc), text)

def letters(n): return re.sub(r'[^A-Za-zÄÖÜäöüßÀ-ÿ]', '', n)

question('Nenne ein Land, in dessen deutschem Namen ein „Ä“, „Ö“ oder „Ü“ vorkommt.', 'Erdkunde',
         {c for c in SOV if any(re.search('[äöüÄÖÜ]', n) for n in ALIAS[c])},
         lambda c: 'In diesem Ländernamen kommt kein Umlaut vor.', pick=lambda n: re.search('[äöüÄÖÜ]', n))
question('Nenne ein Land, dessen deutscher Name aus mehreren Wörtern besteht (z. B. Sri Lanka).', 'Erdkunde',
         {c for c in SOV if any(re.search(r'[ \-]', n) and not n.isupper() for n in ALIAS[c])},
         lambda c: 'Dieser Ländername besteht nur aus einem Wort.', pick=lambda n: re.search(r'[ \-]', n))
question('Nenne ein Land, dessen deutscher Name höchstens fünf Buchstaben hat.', 'Erdkunde',
         {c for c in SOV if any(len(letters(n)) <= 5 and not n.isupper() for n in ALIAS[c])},
         lambda c: f'„{NAME[c]}“ hat mehr als fünf Buchstaben.', pick=lambda n: len(letters(n)) <= 5 and not n.isupper())
question('Nenne ein Land, dessen deutscher Name auf „-land“ endet.', 'Erdkunde',
         {c for c in SOV if any(n.lower().endswith('land') for n in ALIAS[c])},
         lambda c: 'Dieser Ländername endet nicht auf „-land“.', pick=lambda n: n.lower().endswith('land'))
DE, FR = G['DE']['areakm2'], G['FR']['areakm2']
question('Nenne ein Land, das größer ist als Deutschland, aber kleiner als Frankreich (Fläche ohne Überseegebiete).', 'Erdkunde',
         {c for c in SOV if DE < G[c]['areakm2'] < FR},
         lambda c: f"Mit rund {fmt(round(G[c]['areakm2'], -3) or G[c]['areakm2'])} km² ist es zu {'klein' if G[c]['areakm2'] <= DE else 'groß'}.")
question('Nenne ein Land mit weniger als einer Million Einwohnern.', 'Erdkunde',
         {c for c in SOV if pop(c) < 1_000_000},
         lambda c: f'Dort leben mehr als eine Million Menschen.')
question('Nenne ein Land, das an mindestens fünf andere Länder grenzt.', 'Erdkunde',
         {c for c in SOV if len(neighbours(c)) >= 5},
         lambda c: f'Dieses Land hat nur {len(neighbours(c))} Nachbarländer.' if len(neighbours(c)) != 1 else 'Dieses Land hat nur ein Nachbarland.')
question('Nenne ein Land, das an genau ein anderes Land grenzt.', 'Erdkunde',
         {c for c in SOV if len(neighbours(c)) == 1},
         lambda c: 'Dieses Land ist eine Insel ohne Landgrenze.' if not neighbours(c) else f'Dieses Land hat {len(neighbours(c))} Nachbarländer.')

open('fragen_o.py', 'w').write('# Automatisch erzeugt von gen_laender.py (GeoNames, CLDR). Nicht von Hand bearbeiten.\nQ = []\n'
    'def q(text, cat, answers): Q.append({"q": text, "cat": cat, "a": answers})\n\n' + '\n'.join(blocks))
