"""Listet alle Fragen (ID, Kategorie, Text), um Dubletten zu vermeiden.
Aufruf: python3 werkzeug/pruefen/fragenliste.py [Suchwort]"""
import json, sys, pathlib
root = pathlib.Path(__file__).resolve().parents[2]
Q = json.load(open(root / 'data' / 'fragen.json', encoding='utf-8'))
w = sys.argv[1].lower() if len(sys.argv) > 1 else ''
for q in Q:
    if w in q['q'].lower(): print(q['id'], f"[{q['cat']}]", q['q'], f"({len(q['a'])} Antworten)")
