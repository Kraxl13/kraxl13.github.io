# Kraxl ⛰️

👉 **Spielen: https://kraxl13.github.io**

Ein deutsches Quizspiel für Freunde: Jede Frage hat viele richtige Antworten, und je seltener deine Antwort ist, desto höher klettert dein Avatar. 7 Fragen mit 7 Gipfelkreuzen bringen dich bis auf den Everest.

## So funktioniert es

| Teil | Wo |
|---|---|
| Spiel (HTML, CSS, JavaScript) | `index.html`, `css/`, `js/` |
| Spielname und Regeln | `js/config.js` |
| Fragen und Antworten | `data/fragen.json` (wird aus `werkzeug/` erzeugt) |
| Rangliste und Statistik | Firebase Firestore, Sammlung `players` |
| Seilschaft (Live-Räume) | Firebase Realtime Database, Pfad `rooms` |
| Freunde und Anfragen | Firestore, Sammlungen `friendReq` und `friends` |
| Gemeldete Antworten | Firestore, Sammlung `reports` (im Spiel: Logbuch → Gemeldete Antworten) |
| Online-Status, Einladungen | Firebase Realtime Database, Pfade `presence` und `invites` |
| Sicherheitsregeln | `firebase/firestore.rules`, `firebase/database.rules.json` |

## Seltenheitsstufen

| Stufe | Punkte |
|---|---|
| 🌱 Wiese | 10 |
| 🛖 Hütte | 30 |
| 🧊 Gletscher | 60 |
| 🪨 Grat | 85 |
| 🏔️ Gipfelkreuz | 100 |

Die Stufen entstehen aus einer Einschätzung von Hand, verbunden mit deutschen Worthäufigkeiten (Python-Paket `wordfreq`).

## Fragen ändern oder ergänzen

1. In `werkzeug/fragen_a.py` oder `fragen_b.py` eine Frage mit `q("Text", "Thema", """Antwort@Stufe, ...""")` anlegen.
   - Mehrere Schreibweisen mit `|` trennen: `Karotte|Möhre@0`
   - Falsche, aber naheliegende Antworten mit Erklärung: `!Bodensee=Das ist ein See.`
   - Muster für zusammengesetzte Wörter: `~meise|specht@3` (dann zählt z. B. auch „Kohlmeise“, wenn sie nicht in der Liste steht)
   - Weitere Antworten zu einer bestehenden Frage gehören in `werkzeug/ergaenzung_*.py`. Ohne `@` bekommen sie eine Stufe nach ihrer Häufigkeit (mindestens Gletscher).
   - `ergaenzung_z_daten.py` (Pokémon, Städte) und `ergaenzung_z_woerter.py` (Berg-/Schnee-Wörter) sind automatisch erzeugt.
2. Im Ordner `werkzeug` ausführen: `pip install wordfreq` und dann `python build.py`
3. Die neue `data/fragen.json` hochladen.

Vor jedem Hochladen von Code-Änderungen `python werkzeug/version.py` ausführen. Das setzt eine neue Versionsnummer, damit Browser keine alten Dateien verwenden.
