# Paket 5: Natur, Essen, Alltag & Schule (Teil 2)
Q = []
def q(text, cat, answers): Q.append({"q": text, "cat": cat, "a": answers})

q("Nenne ein Land in Ozeanien.", "Erdkunde", """
Australien@0, Neuseeland@0, Fidschi@1, Papua-Neuguinea@1, Samoa@2, Tonga@2, Vanuatu@3, Salomonen@3, Kiribati@3, Tuvalu@3, Nauru@3, Palau@3, Marshallinseln@4, Mikronesien@4
!Hawaii=Hawaii ist ein Bundesstaat der USA. !Neukaledonien=Neukaledonien gehört zu Frankreich. !Tahiti|Französisch-Polynesien=Das gehört zu Frankreich. !Osterinsel=Die Osterinsel gehört zu Chile.
""")

q("Nenne eine Stadt in Österreich oder der Schweiz.", "Erdkunde", """
Wien@0, Zürich@0, Salzburg@0, Bern@1, Innsbruck@1, Graz@1, Basel@1, Genf@1, Linz@1, Luzern@1, Klagenfurt@2, Lausanne@2, Lugano@2, St. Gallen|Sankt Gallen@2, Bregenz@2, Winterthur@2, Zug@2, Davos@2, St. Moritz@2, Zermatt@2, Interlaken@2, Kitzbühel@2, Hallstatt@2, Villach@3, St. Pölten@3, Eisenstadt@3, Wels@3, Steyr@3, Dornbirn@3, Feldkirch@3, Bad Ischl@3, Leoben@3, Krems@3, Wiener Neustadt@3, Biel@3, Thun@3, Chur@3, Schaffhausen@3, Fribourg|Freiburg im Üechtland@3, Neuchâtel|Neuenburg@3, Montreux@3, Grindelwald@3, Locarno@3, Ischgl@3, Sölden@3, Mayrhofen@3, Zell am See@3, Baden@4, Mödling@4, Lienz@4, Sion|Sitten@4, Aarau@4, Solothurn@4, Olten@4, Arosa@4, Ascona@4, Lauterbrunnen@4, Bad Gastein@4, Schladming@4
""")

q("Nenne einen Fluss außerhalb von Europa.", "Erdkunde", """
Nil@0, Amazonas@0, Mississippi@0, Jangtse|Jangtsekiang@1, Ganges@1, Kongo@1, Mekong@1, Huang He|Gelber Fluss@2, Indus@2, Euphrat@2, Tigris@2, Jordan@2, Niger@2, Sambesi@2, Orinoco@3, Missouri@2, Colorado@2, Rio Grande@3, Yukon@3, Mackenzie@4, Sankt-Lorenz-Strom@3, Ob@3, Jenissei@3, Lena@3, Amur@3, Paraná@3, Río de la Plata|Rio de la Plata@3, Murray@3, Darling@4, Brahmaputra@3, Irrawaddy@4, Salween@4, Limpopo@3, Oranje@4, Senegal@4, Hudson@3, Potomac@4, Ohio@3, Columbia@4, Tennessee@4, São Francisco@4, Magdalena@4, Syrdarja@4, Amudarja@4, Kolyma@4, Perlfluss@4, Chao Phraya@4, Okavango@4, Rio Negro@4, Madeira@4, Xingu@4, Tocantins@4
!Rhein|Donau|Elbe|Themse|Seine|Wolga=Der fließt in Europa.
""")

q("Nenne ein Tier, das in Australien lebt.", "Natur", """
Känguru@0, Koala@0, Emu@1, Wombat@1, Schnabeltier@1, Dingo@1, Kookaburra|Lachender Hans@2, Tasmanischer Teufel|Beutelteufel@2, Wallaby@2, Ameisenigel|Schnabeligel@2, Kakadu@2, Wellensittich@2, Krokodil|Salzwasserkrokodil@2, Taipan@3, Trichternetzspinne@3, Rotrückenspinne@3, Kasuar@3, Quokka@3, Numbat@4, Bilby|Kaninchennasenbeutler@4, Leierschwanz@4, Dornteufel@4, Kragenechse@3, Blauzungenskink@4, Würfelqualle@3, Dugong|Seekuh@4, Weißer Hai@3, Zwergpinguin|Pinguin@3, Flughund@3, Possum@3, Beutelmarder@4, Agakröte@4, Kamel@4, Zuckergleiter|Gleitbeutler@4, Galah|Rosakakadu@4, Allfarblori|Lori@4, Laubenvogel@4, Riesenkänguru@3, Baumkänguru@4, Ameisenbeutler@4, Goanna|Waran@3, Spinne@2, Schlange@2, Hai@2
""")

q("Nenne ein Nagetier.", "Natur", """
Maus@0, Ratte@0, Hamster@0, Meerschweinchen@0, Eichhörnchen@1, Biber@1, Murmeltier@1, Chinchilla@2, Degu@2, Rennmaus|Wüstenrennmaus@2, Stachelschwein@2, Wühlmaus@2, Siebenschläfer@2, Lemming@2, Bisamratte@3, Nutria|Biberratte@3, Wasserschwein|Capybara@2, Präriehund@3, Streifenhörnchen|Chipmunk@3, Gleithörnchen|Flughörnchen@3, Springmaus@3, Nacktmull@3, Agouti@4, Paka@4, Mara@4, Hausmaus@2, Feldmaus@2, Haselmaus@3, Gartenschläfer@4, Ziesel@4, Goldhamster@2, Zwerghamster@2, Schermaus@4, Bilch@4, Wanderratte@3, Hausratte@3, Pfeifhase@4, Kängururatte@4, Taschenratte@4, Mähnenratte@4, Rattenkönig@4
!Hase|Kaninchen=Hasen und Kaninchen sind Hasenartige und keine Nagetiere. !Spitzmaus=Die Spitzmaus ist ein Insektenfresser. !Maulwurf=Der Maulwurf ist ein Insektenfresser. !Fledermaus=Die Fledermaus ist ein Fledertier.
""")

q("Nenne eine Affenart.", "Natur", """
Schimpanse@0, Gorilla@0, Orang-Utan@0, Pavian@1, Bonobo@1, Gibbon@1, Makak|Rhesusaffe|Berberaffe@2, Kapuzineraffe|Kapuziner@2, Totenkopfäffchen@2, Mandrill@2, Lemur|Katta@3, Nasenaffe@2, Brüllaffe@2, Klammeraffe@2, Schneeaffe|Japanmakak@3, Meerkatze@3, Weißbüschelaffe|Marmoset|Krallenaffe@3, Löwenäffchen@3, Tamarin@4, Mantelpavian@3, Dschelada@4, Languren@4, Stumpfnasenaffe@4, Nachtaffe@4, Saki@4, Uakari@4, Seidenäffchen@3, Husarenaffe@4, Stummelaffe|Colobus@4, Drill@4, Mensch@4, Plumplori@4, Koboldmaki@4, Silberrücken@3, Berggorilla@3
""")

q("Nenne ein Tier, das auf einem Bauernhof lebt.", "Natur", """
Kuh@0, Schwein@0, Huhn@0, Pferd@0, Schaf@1, Ziege@1, Ente@1, Gans@1, Hahn@1, Katze@1, Hund@1, Esel@2, Kaninchen@2, Pute|Truthahn@2, Stier|Bulle@2, Kalb@2, Ferkel@2, Lamm@2, Küken@2, Pony@2, Taube@3, Maus@3, Ratte@3, Alpaka@3, Lama@3, Biene@3, Wachtel@3, Perlhuhn@4, Fliege@3, Schwalbe@3, Maultier@4, Ochse@3, Fasan@4, Strauß@4, Wasserbüffel@4, Yak@4, Fohlen@3, Zicklein@4, Sau@3, Eber@4, Hengst@4, Stute@4, Kater@4, Gänseküken@4, Hofhund@4
""")

q("Nenne eine Getreideart.", "Natur", """
Weizen@0, Roggen@0, Gerste@0, Hafer@0, Mais@1, Reis@1, Dinkel@1, Hirse@2, Buchweizen@2, Quinoa@3, Amaranth@3, Emmer@4, Einkorn@4, Triticale@4, Sorghum@4, Teff@4, Grünkern@3, Kamut|Khorasan-Weizen@4, Wildreis@3, Hartweizen@3
""")

q("Nenne ein Gericht mit Kartoffeln.", "Essen", """
Pommes|Pommes frites@0, Kartoffelsalat@0, Bratkartoffeln@0, Kartoffelbrei|Kartoffelpüree|Püree@0, Kartoffelpuffer|Reibekuchen|Reiberdatschi@1, Ofenkartoffel|Folienkartoffel@1, Kroketten@1, Rösti@1, Pellkartoffeln@1, Salzkartoffeln@1, Kartoffelsuppe@1, Kartoffelgratin|Gratin@1, Chips|Kartoffelchips@1, Klöße|Knödel|Kartoffelknödel@1, Gnocchi@2, Schupfnudeln@2, Kartoffelecken|Wedges@2, Hash Browns@3, Rosmarinkartoffeln@2, Kartoffelauflauf@2, Herzoginkartoffeln@3, Bauernfrühstück@3, Himmel und Erde@3, Tortilla de patatas|Tortilla@3, Papas arrugadas@4, Kartoffelgulasch@3, Dampfkartoffeln@4, Kumpir@3, Fächerkartoffeln|Hasselback-Kartoffeln@4, Shepherd's Pie@4, Pierogi@4, Latkes@4, Kartoffelstampf|Stampfkartoffeln@2, Patatas bravas@3, Aloo Gobi@4, Schwenkkartoffeln@4, Kartoffelpizza@4, Gefüllte Kartoffeln@3
""")

q("Nenne einen Brotaufstrich.", "Essen", """
Butter@0, Marmelade|Konfitüre@0, Nutella|Nuss-Nougat-Creme@0, Honig@0, Frischkäse@1, Erdnussbutter@1, Leberwurst@1, Margarine@1, Quark@2, Schmalz@2, Hummus@2, Pesto@2, Teewurst@2, Kräuterbutter@2, Obatzda@3, Senf@2, Avocado|Guacamole@2, Mett@2, Gelee@3, Rübenkraut|Zuckerrübensirup|Apfelkraut@3, Schokocreme@2, Pflaumenmus|Powidl@3, Griebenschmalz@3, Ajvar@3, Tapenade@4, Baba Ganoush@4, Kräuterquark@2, Mayonnaise@3, Liptauer@4, Bärlauchbutter@4, Lemon Curd@4, Marmite|Vegemite@4, Tahini|Tahin@4, Mandelmus@4, Cashewmus@4, Zwiebelschmalz@4, Linsenaufstrich@4, Ahornsirup@4, Streichwurst@3, Eiersalat@3, Thunfischcreme@4
""")

q("Nenne eine Beere.", "Natur", """
Erdbeere@0, Himbeere@0, Heidelbeere|Blaubeere@0, Brombeere@0, Johannisbeere@1, Stachelbeere@1, Preiselbeere@1, Cranberry@2, Holunderbeere|Holunder@2, Gojibeere|Goji@2, Aronia@3, Sanddorn@3, Maulbeere@3, Moltebeere@3, Jostabeere@3, Acai|Açaí@3, Wacholderbeere@3, Hagebutte@3, Weintraube|Traube@3, Physalis@3, Vogelbeere@3, Schlehe@3, Mehlbeere@4, Felsenbirne@4, Taybeere@4, Boysenbeere@4, Loganbeere@4, Walderdbeere@3, Moosbeere@4, Krähenbeere@4, Rauschbeere@4, Berberitze@4, Banane@4, Tomate@4, Kiwi@4, Gurke@4
""")

q("Nenne eine Salatsorte.", "Essen", """
Eisbergsalat|Eisberg@0, Kopfsalat@0, Rucola@0, Feldsalat@1, Römersalat|Romana|Romanasalat@1, Lollo Rosso@1, Lollo Bionda@2, Endiviensalat|Endivie@2, Radicchio@2, Chicorée|Chicoree@2, Frisée@3, Batavia@3, Eichblattsalat|Eichblatt@3, Babyspinat|Spinat@2, Portulak@4, Pflücksalat@3, Kresse@3, Löwenzahn@3, Chinakohl@3, Little Gem@4, Mangold@4, Postelein@4, Brunnenkresse@4, Rapunzel@3, Mizuna@4, Sprossen@4, Pak Choi@4
""")

q("Nenne ein Wort, das mit „Schnee“ beginnt.", "Deutsch", """
Schneemann@0, Schneeball@0, Schneeflocke@0, Schneesturm@1, Schneeballschlacht@1, Schneeengel@1, Schneefall@1, Schneeglöckchen@1, Schneewittchen@1, Schneeketten@2, Schneepflug@2, Schneeschaufel|Schneeschippe@2, Schneebrett@3, Schneehase@2, Schneeleopard@2, Schneeeule@2, Schneemobil@2, Schneeregen@2, Schneeschmelze@2, Schneegrenze@3, Schneefräse@3, Schneekanone@2, Schneehöhe@3, Schneedecke@2, Schneeweiß@2, Schneewehe@3, Schneebesen@2, Schneehuhn@3, Schneefink@4, Schneeballsystem@3, Schneebrille@3, Schneeanzug@2, Schneehose@3, Schneekugel@2, Schneebeere@4, Schneeziege@4, Schneegestöber@3, Schneeglätte@3, Schneelawine@3, Schneebruch@4, Schneekristall@3, Schneeräumung@3, Schneechaos@3, Schneetreiben@3, Schneeschuh@2, Schneeberg@4, Schneekoppe@4, Schneeferner@4, Schneeschieber@3, Schneehütte@4, Schneemänner@1, Schneehaufen@3, Schneespaß@4, Schneefest@4, Schneesicherheit@4, Schneeräumer@3, Schneeweißchen@3
""")

q("Nenne ein unregelmäßiges englisches Verb in der Grundform.", "Englisch", """
go@0, be@0, have@0, do@0, eat@1, see@1, make@1, take@1, come@1, get@1, give@1, say@1, know@2, think@2, find@2, tell@2, become@2, leave@2, feel@2, bring@2, begin@2, keep@2, hold@3, write@1, stand@2, hear@2, let@3, mean@2, set@3, meet@2, run@1, pay@2, sit@2, speak@2, lie@3, lead@3, read@2, grow@3, lose@2, fall@2, send@2, build@2, understand@2, draw@3, break@2, spend@3, cut@2, rise@3, drive@2, buy@1, wear@3, choose@3, drink@1, sing@2, swim@1, fly@2, ride@2, sleep@2, teach@2, catch@2, throw@2, steal@3, forget@2, forgive@3, freeze@3, hide@3, hit@3, hurt@3, shut@3, shoot@3, sell@3, sink@3, ring@3, seek@4, shake@3, shine@3, bite@3, blow@3, dig@4, dream@4, feed@4, fight@3, hang@4, kneel@4, lay@4, lend@4, light@4, quit@4, slide@4, spin@4, split@4, spread@4, stick@4, sting@4, strike@4, swear@4, sweep@4, swing@4, tear@4, wake@3, weep@4, win@2, wind@4, beat@3, bend@4, bet@4, bleed@4, breed@4, burn@4, burst@4, cast@4, cling@4, creep@4, deal@4, fit@4, flee@4, forbid@4, grind@4, lean@4, leap@4, learn@3, mistake@4, overcome@4, prove@4, sew@4, show@4, shrink@4, smell@4, sow@4, spell@4, spill@4, spit@4, spoil@4, stink@4, string@4, tread@4, upset@4, weave@4, withdraw@4, put@2, cost@3, can@4, may@4
!play=„play“ ist regelmäßig (played). !walk=„walk“ ist regelmäßig (walked). !like=„like“ ist regelmäßig (liked). !want=„want“ ist regelmäßig (wanted). !work=„work“ ist regelmäßig (worked). !help=„help“ ist regelmäßig (helped). !live=„live“ ist regelmäßig (lived). !love=„love“ ist regelmäßig (loved).
""")

q("Nenne ein Organ des Menschen.", "Biologie", """
Herz@0, Lunge@0, Leber@0, Niere@0, Magen@0, Gehirn|Hirn@0, Darm|Dünndarm|Dickdarm@1, Haut@1, Milz@2, Bauchspeicheldrüse@2, Gallenblase@2, Harnblase|Blase@2, Schilddrüse@2, Speiseröhre@2, Luftröhre@3, Kehlkopf@3, Auge@2, Ohr@3, Zunge@3, Nase@3, Gebärmutter@3, Eierstock@3, Hoden@3, Prostata@3, Nebenniere@4, Thymus@4, Blinddarm@3, Mandeln@3, Lymphknoten@4, Rückenmark@4, Zwerchfell@4, Hypophyse|Hirnanhangsdrüse@4, Zirbeldrüse@4, Knochenmark@4, Muskel|Muskeln@4, Dünndarm@2, Dickdarm@2
""")

q("Nenne ein Teil eines Autos.", "Alltag", """
Motor@0, Lenkrad@0, Reifen@0, Bremse@0, Kupplung@1, Getriebe@1, Scheinwerfer@1, Auspuff@1, Kofferraum@1, Motorhaube@1, Sitz@1, Airbag@1, Spiegel|Rückspiegel|Außenspiegel@1, Scheibenwischer@1, Batterie@1, Tank@1, Felge@2, Stoßstange@2, Kühler@2, Gaspedal|Gas@1, Hupe@2, Blinker@2, Tacho|Tachometer@2, Handbremse@2, Lichtmaschine@3, Zündkerze@3, Keilriemen@3, Katalysator@3, Achse@3, Kardanwelle@4, Stoßdämpfer@3, Radio@2, Navi@2, Gurt|Sicherheitsgurt@2, Kotflügel@3, Dach@3, Schiebedach@3, Tür@1, Fenster@2, Kennzeichen|Nummernschild@2, Rücklicht@3, Nebelscheinwerfer@3, Turbolader|Turbo@3, Zylinder@3, Kolben@3, Kurbelwelle@4, Nockenwelle@4, Ölwanne@4, Luftfilter@3, Ölfilter@3, Bremsscheibe@3, Bremsbelag@3, Servolenkung@4, ABS@3, ESP@4, Anlasser@4, Lambdasonde@4, Drosselklappe@4, Differential@4, Querlenker@4, Windschutzscheibe|Frontscheibe@2, Handschuhfach@2, Armaturenbrett@2, Schaltknüppel|Schalthebel@2, Kopfstütze@3, Rad@1, Ersatzrad|Reserverad@3, Wagenheber@4, Antenne@3, Kühlergrill@3, Zündschloss@3
""")

q("Nenne einen Begriff aus der Musiklehre.", "Musik", """
Note@0, Takt@0, Tonleiter@0, Akkord@0, Dur@1, Moll@1, Pause@1, Notenschlüssel@1, Violinschlüssel@1, Bassschlüssel@2, Viertelnote|Viertel@1, Achtelnote|Achtel@1, Halbe Note|Halbe@2, Ganze Note|Ganze@2, Sechzehntel@2, Triole@2, Synkope@3, Tempo@1, Rhythmus@1, Melodie@1, Harmonie@2, Intervall@2, Terz@2, Quinte@2, Quarte@3, Sekunde@3, Sexte@3, Septime@3, Oktave@2, Prime@3, Kadenz@3, Tonika@3, Dominante@3, Subdominante@3, Vorzeichen@2, Kreuz@2, Be@3, Auflösungszeichen@3, Crescendo@2, Decrescendo@3, Forte@2, Piano@2, Fortissimo@3, Pianissimo@3, Staccato@3, Legato@3, Fermate@3, Wiederholungszeichen@3, Auftakt@3, Dreiklang@2, Quintenzirkel@3, Kanon@2, Fuge@3, Sonate@3, Rondo@4, Arie@3, Ostinato@4, Glissando@4, Vibrato@3, Tremolo@4, Dissonanz@3, Konsonanz@4, Chromatik@4, Pentatonik@4, Modulation@4, Transposition@4, Partitur@3, Metrum@3, Taktart@3, Notenlinien@3, Hilfslinie@4, Punktierung@4, Haltebogen@4, Bindebogen@4, Dynamik@3, Ritardando@4, Accelerando@4, Polyphonie@4, Homophonie@4, Notenwert@3, Tonart@2, Halbton@3, Ganzton@3, Refrain@2, Strophe@2, Bridge@3
""")

q("Nenne eine Quadratzahl kleiner als 500.", "Mathe", """
1|eins@0, 4|vier@0, 9|neun@0, 16|sechzehn@0, 25|fünfundzwanzig@1, 100|hundert|einhundert@0, 36|sechsunddreißig@1, 49|neunundvierzig@1, 64|vierundsechzig@1, 81|einundachtzig@2, 144|hundertvierundvierzig@2, 121|hunderteinundzwanzig@3, 169@3, 196@3, 225@3, 256@3, 289@4, 324@4, 361@4, 400|vierhundert@2, 441@4, 484@4, 0|null@4
!529=529 ist 23 × 23 und damit zu groß. !2=2 ist keine Quadratzahl. !8=8 ist eine Kubikzahl und keine Quadratzahl. !27=27 ist eine Kubikzahl und keine Quadratzahl. !50=50 ist keine Quadratzahl. !1000=1000 ist zu groß.
""")

q("Nenne ein Haustier.", "Natur", """
Hund@0, Katze@0, Hamster@0, Meerschweinchen@0, Kaninchen@0, Wellensittich@1, Goldfisch@1, Maus@1, Ratte@1, Pferd@1, Pony@2, Schildkröte@1, Papagei@2, Kanarienvogel@2, Fisch|Fische@1, Schlange@2, Bartagame@3, Gecko@3, Chinchilla@2, Degu@2, Frettchen@2, Rennmaus@2, Huhn|Hühner@2, Ente@3, Vogelspinne|Spinne@3, Axolotl@3, Stabheuschrecke@3, Achatschnecke|Schnecke@3, Nymphensittich@3, Unzertrennliche|Agaporniden@4, Kakadu@3, Ara@3, Ameisen@4, Frosch@3, Leguan@3, Chamäleon@3, Minischwein|Schwein@3, Ziege@3, Schaf@3, Esel@3, Alpaka@3, Garnelen@4, Koi@3, Guppy@3, Skorpion@4, Taube@3, Zebrafink@4, Igel@4, Kornnatter@4, Königspython@4, Lama@4
""")

q("Nenne ein Weihnachtsgebäck.", "Essen", """
Plätzchen|Kekse@0, Lebkuchen@0, Stollen|Christstollen@0, Spekulatius@0, Vanillekipferl@0, Zimtsterne@1, Spritzgebäck@1, Butterplätzchen@1, Makronen|Kokosmakronen@1, Dominosteine@1, Printen|Aachener Printen@2, Pfeffernüsse@2, Springerle@2, Spitzbuben@2, Bethmännchen@3, Elisenlebkuchen|Nürnberger Lebkuchen@2, Engelsaugen@2, Husarenkrapfen@3, Linzer Plätzchen|Linzer Augen@2, Lebkuchenhaus|Hexenhaus|Knusperhaus@2, Früchtebrot|Hutzelbrot|Kletzenbrot@3, Panettone@3, Christmas Pudding@4, Florentiner@2, Baumkuchen@3, Magenbrot@3, Läckerli|Basler Läckerli@3, Schwarz-Weiß-Gebäck@3, Terrassenplätzchen@3, Heidesand@3, Nussecken@3, Mandelhörnchen@3, Rumkugeln@3, Marzipankartoffeln@3, Mohnstollen@4, Quarkstollen@3, Pfefferkuchen@2, Honigkuchen@3, Brunsli@4, Mailänderli@4, Zimtschnecken@4, Lussekatter@4, Pepparkakor@4, Gingerbread Man|Gingerbread@3, Shortbread@4, Bratapfel@3, Ausstecherle|Ausstechplätzchen@2, Kokosflocken-Makronen@4, Haselnussmakronen@3, Butterspritzgebäck@4
""")

q("Nenne ein Milchprodukt.", "Essen", """
Käse@0, Joghurt@0, Butter@0, Quark@0, Sahne@0, Milch@1, Buttermilch@1, Kefir@2, Schmand@2, Crème fraîche|Creme fraiche@2, Frischkäse@1, Hüttenkäse@2, Ayran@3, Molke@3, Skyr@3, Mascarpone@3, Ricotta@3, Kondensmilch@3, Milchpulver@3, Ghee|Butterschmalz@3, Dickmilch@3, Sauermilch@4, Lassi@3, Kakao@2, Pudding@2, Eis|Speiseeis@2, Milchreis@2, Saure Sahne@2, Schlagsahne@1, Kaffeesahne@3, Labneh@4, Ziegenmilch@3, Mozzarella@2, Feta@3, Kondensmilch@3, Milchshake@3, Grießbrei@4, Trinkjoghurt@3, Smetana@4, Crème double@4
""")

q("Nenne ein Elektrogerät im Haushalt.", "Alltag", """
Kühlschrank@0, Waschmaschine@0, Fernseher@0, Staubsauger@0, Föhn|Haartrockner@1, Toaster@1, Wasserkocher@1, Mikrowelle@1, Herd@1, Backofen@1, Spülmaschine|Geschirrspüler@1, Trockner|Wäschetrockner@2, Bügeleisen@2, Kaffeemaschine@1, Mixer@2, Lampe@2, Radio@2, Computer@2, Laptop@2, Handy@2, Drucker@2, Ventilator@2, Klimaanlage@3, Heizlüfter@3, Elektrische Zahnbürste@3, Rasierer@2, Glätteisen@3, Lockenstab@3, Saugroboter@2, Router@3, Spielkonsole@3, Wecker@3, Lautsprecher@3, Gefriertruhe|Gefrierschrank@2, Dunstabzugshaube@3, Waffeleisen@3, Raclette@3, Eierkocher@3, Airfryer|Heißluftfritteuse@2, Thermomix|Küchenmaschine@2, Nähmaschine@3, Bohrmaschine@3, Rasenmäher@3, Wäscheschleuder@4, Luftbefeuchter@4, Luftreiniger@4, Heizdecke@4, Smart Speaker|Alexa@3, Tablet@3, Beamer@4, Fritteuse@3, Entsafter@4, Sandwichmaker@3, Milchaufschäumer@4, Brotbackautomat@4
""")

q("Nenne etwas, das man im Badezimmer findet.", "Alltag", """
Zahnbürste@0, Toilette|Klo|WC@0, Dusche@0, Waschbecken@0, Spiegel@0, Handtuch@0, Badewanne@1, Seife@1, Zahnpasta@1, Shampoo@1, Klopapier|Toilettenpapier@1, Duschgel@1, Föhn@2, Kamm@2, Bürste|Haarbürste@2, Badematte@2, Rasierer@2, Waage@2, Wäschekorb@2, Duschvorhang@2, Deo@2, Creme@2, Wasserhahn@2, Bidet@3, Nagelschere@3, Pinzette@3, Wattestäbchen@3, Abfluss@3, Fliesen@3, Badeente|Quietscheente@3, Klobürste@2, Mundwasser@3, Zahnseide@3, Haargel@3, Parfüm@3, Make-up|Schminke@3, Lippenstift@4, Mascara@4, Bademantel@3, Handtuchheizkörper@4, Lüfter@4, Haarspray@3, Badesalz@4, Rasierschaum@3, Seifenspender@3, Zahnputzbecher@3, Duschkopf@3, Badeschaum@3, Spiegelschrank@3, Spülkasten@4, Wattepads@4, Tampons|Binden@4, Pflaster@4, Medikamente|Medizinschrank@4, Duschhaube@4, Fußmatte@4
""")

q("Nenne eine Raubkatze.", "Natur", """
Löwe@0, Tiger@0, Leopard@0, Gepard@0, Jaguar@1, Puma@1, Luchs@1, Schneeleopard@1, Panther|Schwarzer Panther@1, Ozelot@2, Serval@2, Karakal@2, Nebelparder@3, Wildkatze@2, Manul@3, Sandkatze@3, Fischkatze@4, Goldkatze@4, Marmorkatze@4, Bengalkatze@4, Rostkatze@4, Schwarzfußkatze@4, Jaguarundi@4, Margay|Baumozelot@4, Oncilla|Tigerkatze@4, Kodkod@4, Andenkatze@4, Pampaskatze@4, Rotluchs@3, Kanadaluchs@4, Pardelluchs|Iberischer Luchs@4, Säbelzahntiger@4, Liger@4, Sibirischer Tiger|Amurtiger@3, Bengalischer Tiger@3, Berglöwe@3
!Hauskatze|Katze=Die Hauskatze zählt nicht als Raubkatze.
""")

q("Nenne einen Wal oder Delfin.", "Natur", """
Blauwal@0, Delfin|Delphin|Großer Tümmler@0, Orca|Schwertwal|Killerwal@0, Pottwal@1, Buckelwal@1, Narwal@1, Beluga|Weißwal@1, Grönlandwal@2, Finnwal@2, Grauwal@2, Zwergwal@2, Grindwal|Pilotwal@2, Schweinswal@2, Glattwal|Nordkaper@3, Seiwal@3, Brydewal@4, Zwergpottwal@4, Schnabelwal@3, Cuvier-Schnabelwal@4, Amazonasdelfin|Flussdelfin@3, Gangesdelfin@4, Weißschnabeldelfin@4, Rundkopfdelfin@4, Schwarzdelfin@4, Spinner-Delfin@4, Gemeiner Delfin@3, Fleckendelfin@4, Commerson-Delfin@4, Hector-Delfin@4, Irawadi-Delfin@4, Kleiner Schwertwal@4, Zwergglattwal@4, Weißseitendelfin@4, Vaquita|Kalifornischer Schweinswal@4, Baiji@4, Tümmler@2
!Walhai=Der Walhai ist ein Hai und damit ein Fisch. !Walross=Das Walross ist eine Robbe. !Seekuh=Die Seekuh ist kein Wal.
""")
