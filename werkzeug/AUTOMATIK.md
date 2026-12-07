# Kraxl – Anleitung für die automatischen Fragen-Läufe

Kraxl ist ein deutsches Quiz im Stil von Krillion mit Bergsteiger-Thema. Live: https://kraxl13.github.io
Repo: `Kraxl13/kraxl13.github.io` (Branch `main`, GitHub Pages veröffentlicht automatisch).
Es gibt zwei tägliche Läufe:

- **Lauf A (morgens, ca. 8 Uhr):** 20 neue Fragen als neues Tagespaket.
- **Lauf B (ca. 10 Uhr):** Das neue Tagespaket prüfen, Fehler korrigieren und weitere richtige Antworten ergänzen.

---

## 1. Vorbereitung in einer frischen Sitzung

1. Repo holen: `add_repo` mit owner `Kraxl13`, repo `kraxl13.github.io`, access `push`, dann wie angegeben klonen
   und `register_repo_root` aufrufen. Ist das Repo schon da: `git pull`.
2. Abhängigkeiten: `pip install wordfreq --break-system-packages` (für `build.py`). Node muss vorhanden sein.
3. Einmal alles prüfen: `sh werkzeug/pruefen/alles.sh` muss mit „ALLE PRÜFUNGEN BESTANDEN“ enden.

## 2. Dateien und die wichtigste Regel (Fragen-IDs)

- Fragen stehen in `werkzeug/fragen_*.py`. `build.py` lädt sie **alphabetisch sortiert**, die Fragen-ID ergibt sich aus
  dieser Reihenfolge. Statistiken, Meldungen und Gipfelbücher hängen an diesen IDs.
- Deshalb gilt:
  - Tagespakete heißen **`werkzeug/fragen_z_JJJJMMTT.py`** (z. B. `fragen_z_20261208.py`). Sie sortieren immer hinter alle
    bisherigen Dateien.
  - Gibt es an einem Tag schon ein Paket, heißt das nächste `fragen_z_JJJJMMTT_b.py`.
  - **Nie** eine bestehende Frage löschen, verschieben oder umsortieren und **nie** eine Datei anlegen, die vor bestehende sortiert.
  - Ist eine Frage unrettbar falsch: an **derselben Stelle** durch eine neue Frage ersetzen (Text und Antworten), nicht löschen.
- `data/fragen.json` wird von `build.py` erzeugt und muss mit committet werden.
- Andere Dateien (`js/`, `css/`, `firebase/`, `index.html`) nicht anfassen. Ausnahme: `python3 werkzeug/version.py`
  ändert die Versionsnummern, das ist gewollt.

### Vorlage für ein Tagespaket

```python
# Tagespaket 2026-12-08 (automatisch erstellt)
# Geprüft: nein
Q = []
def q(text, cat, answers): Q.append({"q": text, "cat": cat, "a": answers})

q("Nenne einen deutschsprachigen YouTuber.", "Popkultur", """
Name|Alias|Alias@0, Name@1, Name@2, Name@3, Name@4
!Falsch|Alias=Kurze Begründung ohne Komma.
""")
```

## 3. Antwortformat (build.py bricht sonst ab)

- Einträge: `Name|Alias@Stufe`, getrennt durch Komma oder Zeilenumbruch. Jeder Eintrag bekommt eine Stufe:
  `@0` Wiese (sagt fast jeder) · `@1` Hütte · `@2` Gletscher · `@3` Grat · `@4` Gipfelkreuz (selten, Kennerwissen).
- **Kein Komma in Namen** (nur innerhalb von Klammern erlaubt, besser ganz vermeiden). Keine Klammer-Notizen wie „(nein)“.
- **Kein „ !“ (Leerzeichen + Ausrufezeichen) in Namen**, weil das eine Ablehnung startet. „Yu-Gi-Oh!“ ist ok.
- Ablehnungen auf eigenen Zeilen, die mit `!` beginnen: `!Name|Alias=Begründung.` – die Begründung hat **kein Komma**
  und endet auf `.`, `!` oder `?`. Mehrere Ablehnungen in einer Zeile mit Leerzeichen trennen: `!A=Grund. !B=Grund.`
- Eine Ablehnung darf nie gleichzeitig richtige Antwort sein (auch nicht als Tippfehler-Variante: Das Spiel toleriert
  ab 5 Buchstaben 1 Tippfehler, ab 9 Buchstaben 2). Das prüft `kollision.py`.
- Ziel pro Frage: mindestens 25, gern 40–150 richtige Antworten, gemischt über alle Stufen. Typische falsche Antworten
  als Ablehnungen mit kurzer Erklärung aufnehmen (das macht das Spiel fair und lehrreich).

### Erlaubte Kategorien (nur diese!)
Erdkunde, Natur, Biologie, Essen, Alltag, Schule, Geschichte, Popkultur, Musik, Sport, Deutsch, Mathe, Chemie, Physik,
Informatik, Politik, Wirtschaft, Kunst, Philosophie

## 4. Inhalt: Was für Fragen?

Wunsch des Spielers: **mehr neuzeitige Fragen** – aktuelle Themen, Memes, bekannte Content Creator, Trends.
Pro Tagespaket etwa **12–14 moderne Fragen** und **6–8 klassische Krillion-Fragen mit Bedingung**.

**Moderne Themen (Beispiele):** deutschsprachige YouTuber, Streamer, TikToker · Internet-Memes und Meme-Sprüche ·
Jugendwörter · virale Trends und Challenges · Apps, Plattformen, KI-Tools · aktuelle Videospiele, Spiele-Updates, E-Sport ·
Netflix-/Streaming-Serien · Songs und Künstler aus den aktuellen Charts · aktuelle Sportereignisse und Vereine ·
Smartphones und Technik · Fast-Food- und Snack-Trends.

**Krillion-Stil mit Bedingung (Beispiele):** „Nenne etwas, das …“ mit einer Eigenschaft (Farbe, Form, Material,
Buchstaben, Anzahl), „Nenne ein Land, das …“, Wortspiele (Reime, Anfangsbuchstaben, Wortlänge).

**Fakten prüfen:** Aktuelles immer mit der Websuche nachprüfen (Stand: heutiges Datum). Lieber stabile Bedingungen wählen
(„Nenne einen deutschsprachigen Twitch-Streamer“) als schnell veraltende Zahlen („… mit über 2 Mio. Followern“).

**Nicht erlaubt:**
- aktuelle Politiker, Parteien, Wahlen; Kriege, Anschläge, Katastrophen, Verbrechen, Todesfälle
- Alkohol, Drogen, Rauchen, Erotik, Glücksspiel – weder als Thema noch als Antwort
- Skandale, Gerüchte oder Privatleben echter Personen; Creator, die vor allem für Erwachsenen- oder Glücksspielinhalte
  bekannt sind; minderjährige Personen als Antworten
- beleidigende, rassistische oder sexistische Memes und Begriffe
- Liedtexte oder Zitate aus Songs (Songtitel und Künstlernamen sind ok)
- Dubletten: vorher mit `python3 werkzeug/pruefen/fragenliste.py <Suchwort>` nachsehen, ob es die Frage (oder fast dieselbe)
  schon gibt.

## 5. Ablauf Lauf A – 20 neue Fragen (morgens)

1. Vorbereitung (Abschnitt 1). Prüfen, ob es `werkzeug/fragen_z_<heute>.py` schon gibt (dann `_b` verwenden).
2. Themen recherchieren (Websuche), Dubletten ausschließen, 20 Fragen schreiben (Abschnitte 3 und 4).
3. Datei anlegen mit Kopfzeile `# Geprüft: nein`.
4. `sh werkzeug/pruefen/alles.sh` – alle Fehler beheben, bis alles bestanden ist.
5. `python3 werkzeug/version.py`
6. Committen (Nachricht auf Deutsch, z. B. „Tagespaket 2026-12-08: 20 neue Fragen“, Attributionszeilen wie von der
   Sitzung vorgegeben) und `git push origin main`.
7. Kurzer Bericht: Liste der 20 Fragen (Text, Kategorie, Antwortanzahl).

## 6. Ablauf Lauf B – Selbstprüfung (ca. 2 Stunden später)

1. Vorbereitung (Abschnitt 1).
2. Zu prüfende Datei finden: das heutige Tagespaket; falls es fehlt, die neueste `fragen_z_*.py` mit `# Geprüft: nein`.
   Gibt es keine ungeprüfte Datei: nichts ändern, kurz berichten.
3. Jede Frage kritisch prüfen, als hätte sie jemand anderes geschrieben:
   - Stimmt jede Antwort wirklich? Zweifelhafte Einträge mit der Websuche nachprüfen. Falsches entfernen.
   - Stimmen die Ablehnungen und ihre Begründungen?
   - Ist die Frage eindeutig formuliert? Sonst Text präzisieren (die Frage bleibt an derselben Stelle).
   - Verstößt etwas gegen Abschnitt 4? Dann entfernen bzw. die Frage ersetzen.
   - Passen die Stufen (@0 nur für wirklich naheliegende Antworten)?
4. **Weitere richtige Antworten ergänzen** – möglichst viele, besonders seltene (@3/@4), dazu Schreibvarianten als Aliase
   (z. B. Kanalname und echter Name, mit und ohne Bindestrich).
5. Kopfzeile ändern in `# Geprüft: ja (JJJJ-MM-TT)`.
6. `sh werkzeug/pruefen/alles.sh` bis alles bestanden ist, dann `python3 werkzeug/version.py`, committen
   („Tagespaket 2026-12-08 geprüft: … korrigiert, … Antworten ergänzt“), pushen.
7. Kurzer Bericht: was korrigiert wurde, wie viele Antworten dazukamen.

## 7. Wenn etwas schiefgeht

- Push abgelehnt (jemand hat inzwischen gepusht): `git pull --rebase`, Prüfungen erneut, dann pushen.
- Prüfungen lassen sich nicht reparieren: nichts pushen, im Bericht genau beschreiben, was fehlschlägt.
- Niemals Prüfungen abschalten oder die Listen bekannter Ausnahmen erweitern, um Fehler zu verstecken.
