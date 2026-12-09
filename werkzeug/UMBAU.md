# Umbau: offene Fragen auf geschlossene Listen einschränken

Ziel: Fragen, bei denen es viel mehr richtige Antworten gibt, als das Spiel kennen kann, so umformulieren,
dass es eine **feste, nachprüfbare Liste** gibt. Dann kennt das Spiel alle richtigen Antworten.

Regeln für den Umbau:
- Die Frage bleibt in **derselben Datei an derselben Stelle** (Fragen-ID bleibt gleich). Nur Text und Antworten ändern sich.
- Neue Antwortliste vollständig nach der Quelle aufbauen; alles, was nicht mehr passt, raus. Ergänzungen in
  `ergaenzung_*.py` zu dieser Frage auf den neuen Fragetext umstellen oder löschen (sonst bricht `build.py` ab).
- Typische Antworten, die jetzt nicht mehr zählen, als Ablehnung mit kurzer Begründung aufnehmen
  (z. B. „Leipzig gehört nicht zu den 20 größten Städten Italiens“ – sinngemäß).
- Nur Quellen nehmen, die eindeutig sind (amtliche Listen, Wikipedia-Listen mit Stand, offizielle Verbände).
  Keine Ranglisten, die sich ständig ändern (Follower, Charts).
- Danach `sh werkzeug/pruefen/alles.sh`, `python3 werkzeug/version.py`, committen, pushen.
- Arbeit in Paketen von 10–15 Fragen, Haken in der Spalte „Erledigt“ setzen.

## Gruppe 1: Umbauen (45 Fragen)

| ID | Bisher | Vorschlag | Quelle | Erledigt |
|---|---|---|---|---|
| 0 | Fluss in Europa (536) | einer der 50 längsten Flüsse Europas | Wikipedia „Liste der längsten Flüsse Europas“ | |
| 5 | Berg in den Alpen (363) | ein Viertausender der Alpen | UIAA-Liste (82 Gipfel) | |
| 6 | Insel im Mittelmeer (176) | eine der 30 größten Mittelmeerinseln | Wikipedia „Liste der Inseln im Mittelmeer“ (Fläche) | |
| 10 | Vogel (418) | ein Vogel, der in Deutschland brütet | Rote Liste / NABU-Brutvogelliste | |
| 12 | Baumart (218) | ein in Deutschland heimischer Baum | Liste heimischer Baumarten | |
| 15 | Dinosaurier (227) | ein Dinosaurier aus den Jurassic-Park-/Jurassic-World-Filmen | Film-Wiki | |
| 19 | Käsesorte (1315) | ein Käse mit EU-Schutzsiegel (g. U.) aus Deutschland, Frankreich, Italien oder der Schweiz (AOP) | EU-Register eAmbrosia | |
| 21 | Automarke (222) | eine Automarke aus Deutschland, Italien oder Frankreich, die heute noch Autos baut | Herstellerlisten | |
| 25 | physikalische Einheit (159) | eine SI-Basiseinheit oder abgeleitete SI-Einheit mit eigenem Namen | SI-Broschüre (29 Einheiten) | |
| 32 | Musikinstrument (181) | ein Instrument aus einem Sinfonieorchester | Orchesterbesetzung | |
| 34 | deutschspr. Schriftsteller (272) | ein Literaturnobelpreisträger oder eine -preisträgerin | Nobelpreis-Liste | |
| 36 | Beruf (375) | ein anerkannter Ausbildungsberuf in Deutschland | BIBB-Verzeichnis | |
| 38 | Sportart (227) | eine olympische Sportart (Sommer oder Winter) | IOC-Programm 2024/2026/2028 | |
| 39 | Brett-/Kartenspiel (1601) | ein Spiel, das „Spiel des Jahres“ oder „Kinderspiel des Jahres“ wurde (inkl. Kennerspiel) | spiel-des-jahres.de | |
| 55 | Stadt in Italien (1910) | eine der 30 größten Städte Italiens | Einwohnerliste ISTAT/GeoNames | |
| 56 | Stadt in Frankreich (1855) | eine der 30 größten Städte Frankreichs | INSEE/GeoNames | |
| 57 | Stadt in den USA (2714) | eine der 50 größten Städte der USA | US Census | |
| 58 | See in Deutschland (198) | einer der 30 größten Seen Deutschlands | Wikipedia „Liste der größten Seen in Deutschland“ | |
| 60 | Vulkan (1024) | ein Vulkan in Europa (inkl. Island, Kanaren, Azoren) | Global Volcanism Program | |
| 68 | Fisch (208) | ein Süßwasserfisch, der in Deutschland heimisch ist | Liste der Süßwasserfische Deutschlands | |
| 89 | Fast-Food-Kette (156) | eine Fast-Food-Kette mit Filialen in Deutschland | Branchenlisten | |
| 90 | Supermarkt/Discounter (153) | eine Supermarkt- oder Discounterkette in Deutschland | Branchenlisten | |
| 105 | Wissenschaftler (761) | jemand, nach dem eine Einheit oder ein chemisches Element benannt ist | SI-Einheiten + Elemente | |
| 115 | Stern (190) | einer der 30 hellsten Sterne am Nachthimmel | Liste der hellsten Sterne | |
| 127 | Superheld/-schurke (268) | ein Mitglied der Avengers oder der Justice League | Marvel-/DC-Wikis | |
| 142 | Fluggesellschaft (205) | ein Mitglied von Star Alliance, oneworld oder SkyTeam | Allianz-Webseiten | |
| 150 | Stadt in Österreich/Schweiz (2357) | eine der 20 größten Städte Österreichs oder der Schweiz | Statistik Austria / BFS | |
| 151 | Fluss außerhalb Europas (181) | einer der 50 längsten Flüsse der Welt (außerhalb Europas) | Liste der längsten Flüsse | |
| 174 | Stadt in Spanien (1224) | eine der 30 größten Städte Spaniens | INE/GeoNames | |
| 175 | Stadt in Großbritannien (1740) | eine der 30 größten Städte Großbritanniens | ONS/GeoNames | |
| 187 | Oper (191) | eine Oper von Mozart, Verdi, Wagner oder Puccini | Werkverzeichnisse | |
| 200 | Ort in Bayern (1931) | eine Stadt in Bayern mit über 20.000 Einwohnern | Bayerisches Landesamt für Statistik | |
| 201 | Ort in NRW (566) | eine Stadt in NRW mit über 50.000 Einwohnern | IT.NRW | |
| 202 | Ort in Baden-Württemberg (1089) | eine Stadt in Baden-Württemberg mit über 20.000 Einwohnern | Statistisches Landesamt BW | |
| 203 | Stadt in Griechenland (599) | eine der 20 größten Städte Griechenlands oder eine bewohnte griechische Insel über 100 km² | ELSTAT | |
| 204 | Stadt in Asien (1598) | eine Stadt in Asien mit über 5 Millionen Einwohnern | UN World Urbanization Prospects | |
| 205 | Nationalpark (95) | ein Nationalpark in Deutschland, Österreich oder der Schweiz | offizielle Listen (16 + 6 + 1) | |
| 219 | Säugetier (218) | ein Säugetier, das wild in Deutschland lebt | Liste der Säugetiere Deutschlands | |
| 266 | Hollywood-Schauspieler (224) | jemand, der einen Oscar als beste Hauptrolle oder Nebenrolle gewonnen hat | Oscar-Datenbank | |
| 274 | Fußballspieler (298) | ein Weltmeister mit Deutschland (Männer 1954/74/90/2014 oder Frauen 2003/07) | DFB | |
| 275 | ausländischer Fußballverein (141) | ein Verein aus der Premier League, LaLiga oder Serie A der Saison 2025/26 | Ligen | |
| 280 | Tennisspieler (123) | jemand, der seit 1990 ein Grand-Slam-Turnier im Einzel gewonnen hat | ATP/WTA | |
| 296 | deutsches Unternehmen (191) | ein Unternehmen aus dem DAX oder MDAX (Stand Dezember 2026) | Deutsche Börse | |
| 315 | Ort mit Sankt/San/… (1578) | eine Stadt mit Sankt/Saint/San/Santa/São und über 100.000 Einwohnern | GeoNames | |
| 318 | Stadt auf „-burg“ (488) | eine Stadt in Deutschland, Österreich oder der Schweiz auf „-burg“ mit über 10.000 Einwohnern | Statistikämter / GeoNames | |

## Gruppe 2: Bleibt wie es ist (schon geschlossen oder durch die Bedingung eingegrenzt)

Länder- und Hauptstadtfragen (1, 2, 3, 8, 50–54, 100–102, 146, 147, 149, 185, 206, 207, 213, 255, 260, 279, 300–314, 340–347, 436),
abgeschlossene Welten (125 Pokémon, 126 Disney/Pixar, 128 Harry Potter, 181 Star Wars, 265 Marvel-Filme, 267 Simpsons,
268 Mario, 269 Herr der Ringe, 271/272 Minecraft, 405 Brawl Stars, 406 Stranger Things, 407 Taylor Swift, 422 One Piece,
426 Billie Eilish, 428 Fortnite, 429 LoL, 430 ESC), feste Listen (4, 11, 22, 23, 26, 30, 47, 48, 52, 62, 66, 67, 72, 116,
124, 162, 166, 172, 173, 176, 212, 232, 281, 291, 297, 387–389) und alle Fragen mit Bedingung (319–439, außer 315/318).

## Gruppe 3: Offen lassen und aus dem Spiel lernen

Fragen, bei denen eine feste Liste den Spaß kaputtmachen würde oder es keine gute Quelle gibt
(z. B. 9 Meerestier, 13 Blume, 14 Insekt, 16 Gemüse, 17 Obst, 33 Musikgenre, 46 App, 97 Hobby, 99 Gefühl, 106 Erfindung,
131 Videospiel, 143 Zeichentrick/Anime, 180 Fernsehserie, 262 Band, 263 Rapper, 264 Sänger, 400 YouTuber, 402 Memes,
Wortfragen wie 161/193/284/285 und die Essens-Kategorien 75–91).
Für diese Fragen: neue Funktion „unbekannte Antworten mitschreiben“ – nicht erkannte Antworten werden gesammelt,
der Admin gibt sie mit einem Klick frei. (Braucht eine kleine Erweiterung der Firestore-Regeln.)
