#!/bin/sh
# Baut fragen.json und führt alle Prüfungen aus. Aufruf im Repo-Hauptordner: sh werkzeug/pruefen/alles.sh
set -e
cd "$(dirname "$0")/.."
python3 build.py | tail -3
cd ..
python3 werkzeug/pruefen/kollision.py
node werkzeug/pruefen/selbsttest.mjs
echo "ALLE PRÜFUNGEN BESTANDEN"
