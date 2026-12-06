# Paket 1: Erdkunde & Natur
Q = []
def q(text, cat, answers): Q.append({"q": text, "cat": cat, "a": answers})

q("Nenne ein Land in Asien.", "Erdkunde", """
China@0, Japan@0, Indien@0, Thailand@1, Vietnam@1, Südkorea|Korea@1, Nordkorea@1, Indonesien@1, Philippinen@1, Türkei@1, Russland@2, Pakistan@2, Afghanistan@2, Iran@1, Irak@2, Israel@2, Saudi-Arabien@2, Vereinigte Arabische Emirate|VAE|Emirate@2, Katar@2, Mongolei@2, Nepal@2, Malaysia@2, Singapur@2, Kambodscha@2, Laos@3, Myanmar|Birma|Burma@3, Bangladesch@3, Sri Lanka@2, Malediven@2, Bhutan@3, Kasachstan@3, Usbekistan@3, Kirgisistan@3, Tadschikistan@3, Turkmenistan@3, Syrien@2, Jordanien@2, Libanon@2, Jemen@3, Oman@3, Kuwait@3, Bahrain@3, Georgien@3, Armenien@3, Aserbaidschan@3, Taiwan@2, Brunei@4, Osttimor|Timor-Leste@4, Zypern@4, Palästina@3
""")

q("Nenne ein Land in Süd- oder Mittelamerika.", "Erdkunde", """
Brasilien@0, Argentinien@0, Mexiko@0, Chile@1, Peru@1, Kolumbien@1, Kuba@1, Venezuela@1, Bolivien@2, Ecuador@2, Uruguay@2, Paraguay@2, Costa Rica@2, Panama@2, Jamaika@2, Guatemala@3, Honduras@3, Nicaragua@3, El Salvador@3, Dominikanische Republik@2, Haiti@3, Belize@3, Guyana@4, Suriname@4, Trinidad und Tobago@4, Bahamas@3, Barbados@4, Grenada@4, St. Lucia|Saint Lucia@4, Antigua und Barbuda@4, Dominica@4, St. Vincent und die Grenadinen@4, St. Kitts und Nevis@4, Französisch-Guayana@4
""")

q("Nenne ein deutsches Bundesland.", "Erdkunde", """
Bayern@0, Berlin@0, Hamburg@1, Nordrhein-Westfalen|NRW@0, Baden-Württemberg@1, Niedersachsen@1, Sachsen@1, Hessen@1, Bremen@2, Brandenburg@2, Thüringen@2, Schleswig-Holstein@2, Rheinland-Pfalz@2, Sachsen-Anhalt@3, Mecklenburg-Vorpommern@3, Saarland@3
""")

q("Nenne die Hauptstadt eines deutschen Bundeslandes.", "Erdkunde", """
Berlin@0, München@0, Hamburg@1, Stuttgart@1, Dresden@1, Düsseldorf@1, Hannover@1, Bremen@2, Kiel@2, Mainz@2, Wiesbaden@2, Erfurt@2, Potsdam@2, Magdeburg@3, Schwerin@3, Saarbrücken@3
!Köln=Die Hauptstadt von NRW ist Düsseldorf., !Frankfurt=Hessens Hauptstadt ist Wiesbaden., !Leipzig=Sachsens Hauptstadt ist Dresden., !Nürnberg=Bayerns Hauptstadt ist München.
""")

q("Nenne einen Kanton der Schweiz.", "Erdkunde", """
Zürich@0, Bern@0, Genf@1, Basel|Basel-Stadt|Basel-Landschaft|Baselland@1, Luzern@1, Tessin@1, Wallis@1, Graubünden@1, Waadt@2, St. Gallen|Sankt Gallen@2, Aargau@2, Zug@2, Freiburg|Fribourg@2, Schwyz@2, Uri@2, Thurgau@3, Solothurn@3, Schaffhausen@3, Neuenburg|Neuchâtel@3, Jura@3, Glarus@3, Obwalden@3, Nidwalden@3, Appenzell Ausserrhoden|Appenzell@3, Appenzell Innerrhoden@4
""")

q("Nenne eine Stadt in Italien.", "Erdkunde", """
Rom@0, Venedig@0, Mailand@0, Florenz@0, Neapel@1, Pisa@1, Turin@1, Verona@1, Bologna@1, Genua@1, Palermo@2, Siena@2, Bari@2, Catania@2, Rimini@2, Bozen@2, Triest@2, Parma@2, Modena@2, Padua@2, Messina@3, Cagliari@3, Lecce@3, Perugia@3, Assisi@3, Ravenna@3, Bergamo@2, Brescia@3, Como@2, Sorrent@3, Amalfi@3, Taormina@3, Syrakus@3, Ferrara@3, Lucca@3, Livorno@3, Salerno@3, Trient@3, Meran@3, Ancona@4, Pescara@4, Tarent@4, Reggio Calabria@4, Udine@4, Vicenza@4, Mantua@4, Cremona@4, Urbino@4, San Gimignano@4, Matera@4, Alberobello@4, Aosta@4, Riva del Garda@4, Sirmione@4, La Spezia@4, Positano@4, Pompeji@3, Brixen@4
""")

q("Nenne eine Stadt in Frankreich.", "Erdkunde", """
Paris@0, Marseille@0, Lyon@1, Nizza@1, Straßburg@1, Bordeaux@1, Toulouse@1, Lille@2, Nantes@2, Montpellier@2, Cannes@2, Monaco@4, Avignon@2, Reims@2, Rennes@2, Grenoble@2, Dijon@2, Le Mans@2, Versailles@2, Metz@3, Nancy@3, Brest@3, Rouen@3, Le Havre@3, Calais@3, Toulon@3, Saint-Tropez@3, Aix-en-Provence@3, Colmar@3, Mülhausen|Mulhouse@3, Annecy@3, Chamonix@3, Carcassonne@3, Arles@3, Nîmes|Nimes@3, Orléans|Orleans@3, Tours@3, Poitiers@4, Limoges@4, Clermont-Ferrand@4, Amiens@4, Caen@4, Saint-Malo@4, La Rochelle@4, Biarritz@4, Lourdes@4, Perpignan@4, Besançon@4, Chartres@4, Cherbourg@4, Ajaccio@4, Bastia@4, Saint-Étienne|Saint-Etienne@4, Angers@4
""")

q("Nenne eine Stadt in den USA.", "Erdkunde", """
New York@0, Los Angeles@0, Chicago@0, Miami@1, San Francisco@1, Las Vegas@1, Washington@1, Boston@1, Houston@1, Seattle@1, Dallas@2, Detroit@2, Philadelphia@2, Atlanta@2, New Orleans@2, Denver@2, San Diego@2, Phoenix@2, Orlando@2, Nashville@2, Austin@2, Honolulu@3, Portland@3, Minneapolis@3, Pittsburgh@3, Baltimore@3, Cleveland@3, St. Louis|Saint Louis@3, Kansas City@3, Salt Lake City@3, Sacramento@3, San Antonio@3, Memphis@3, Charlotte@3, Indianapolis@3, Milwaukee@3, Cincinnati@3, Tampa@3, Anchorage@3, Albuquerque@4, Tucson@4, Oklahoma City@4, Louisville@4, Buffalo@4, Raleigh@4, Richmond@4, Santa Fe@4, Boise@4, Omaha@4, Des Moines@4, Fargo@4, Juneau@4, Savannah@4, Charleston@4, Key West@4, Palm Springs@4, Malibu@4, Hollywood@3, Beverly Hills@3, Silicon Valley@4, Brooklyn@3
""")

q("Nenne einen See in Deutschland.", "Erdkunde", """
Bodensee@0, Chiemsee@0, Starnberger See@1, Ammersee@1, Müritz@1, Tegernsee@1, Königssee@1, Steinhuder Meer@2, Schweriner See@2, Plöner See|Großer Plöner See@2, Titisee@2, Schluchsee@2, Edersee@2, Möhnesee@2, Wannsee@2, Müggelsee@2, Walchensee@2, Kochelsee@2, Schliersee@2, Staffelsee@3, Eibsee@3, Alpsee@3, Forggensee@3, Brombachsee@3, Altmühlsee@3, Dümmer|Dümmer See@3, Zwischenahner Meer@3, Laacher See@3, Maschsee@3, Alster|Außenalster@2, Scharmützelsee@3, Kummerower See@4, Plauer See@4, Kölpinsee@4, Werbellinsee@4, Stechlinsee@4, Seddiner See@4, Tollensesee@4, Ratzeburger See@4, Arendsee@4, Senftenberger See@4, Geiseltalsee@4, Cospudener See@4, Bigge|Biggesee@3, Rursee@3, Sorpesee@4, Diemelsee@4, Hopfensee@4, Riegsee@4, Simssee@4, Waginger See@4, Hintersee@4, Obersee@4, Feldsee@4, Mummelsee@4
""")

q("Nenne ein Gebirge.", "Erdkunde", """
Alpen@0, Himalaya@0, Anden@1, Rocky Mountains|Rockies@1, Harz@1, Pyrenäen@1, Schwarzwald@1, Ural@2, Karpaten@2, Erzgebirge@2, Apenninen@2, Atlas@2, Kaukasus@2, Dolomiten@2, Taunus@2, Eifel@2, Bayerischer Wald@2, Fichtelgebirge@3, Thüringer Wald@3, Rhön@3, Odenwald@3, Spessart@3, Hunsrück@3, Sauerland@3, Schwäbische Alb@3, Vogesen@3, Jura@3, Riesengebirge@3, Tatra|Hohe Tatra@3, Balkan|Balkangebirge@3, Appalachen@3, Sierra Nevada@3, Karakorum@3, Hindukusch@3, Pamir@3, Tian Shan@4, Altai@4, Großer Kaukasus@4, Skanden@4, Dinariden|Dinarisches Gebirge@4, Rhodopen@4, Elbsandsteingebirge@3, Zittauer Gebirge@4, Westerwald@4, Vogelsberg@4, Teutoburger Wald@3, Weserbergland@4, Allgäuer Alpen@3, Wettersteingebirge@3, Karwendel@3, Drakensberge@4, Great Dividing Range@4, Brooks Range@4, Kordilleren@4, Zagros@4
""")

q("Nenne einen Vulkan.", "Erdkunde", """
Vesuv@0, Ätna|Etna@0, Stromboli@1, Fuji|Fujiyama|Fudschijama@1, Kilimandscharo@1, Krakatau@1, Mauna Loa@2, Kilauea@2, Mount St. Helens@2, Eyjafjallajökull@2, Hekla@2, Popocatépetl|Popocatepetl@2, Pinatubo@2, Tambora@3, Vulcano@3, Santorin@3, Teide@2, Mauna Kea@3, Cotopaxi@3, Chimborazo@3, Ojos del Salado@4, Erebus@4, Merapi@3, Laacher See@3, Vogelsberg@4, Kaiserstuhl@4, Grimsvötn@4, Katla@4, Bárðarbunga|Bardarbunga@4, Fagradalsfjall@4, Nyiragongo@4, Ol Doinyo Lengai@4, Mount Rainier@3, Yellowstone@3, Mount Shasta@4, Paricutín@4, Sakurajima@4, Aso@4, Taal@4, Mayon@4, Ruapehu@4, Tongariro@4, Hunga Tonga@4, Pico@4, Cumbre Vieja@3, Soufrière Hills@4, Mont Pelée@4, Klyutschewskaja Sopka@4, Elbrus@4, Ararat@3, Damavand@4
""")

q("Nenne eine Wüste.", "Erdkunde", """
Sahara@0, Gobi@0, Atacama@1, Kalahari@1, Namib@1, Mojave@2, Sonora@2, Arabische Wüste|Rub al-Chali|Rub al Khali@2, Death Valley@2, Antarktis@2, Thar@3, Taklamakan@3, Negev@3, Sinai@3, Great Victoria Desert|Große Victoria-Wüste@3, Simpson-Wüste@4, Gibson-Wüste@4, Große Sandwüste@4, Karakum@3, Kysylkum@4, Dascht-e Kawir|Kawir@4, Dascht-e Lut|Lut@4, Libysche Wüste@3, Nubische Wüste@3, Danakil@4, Chihuahua@3, Great Basin@4, Patagonische Wüste@4, Ténéré|Tenere@4, Arktis@3, Wadi Rum@3, Ordos@4, Syrische Wüste@4, Tabernas@4, Bardenas Reales@4, Lieberoser Wüste@4
""")

q("Nenne eine deutsche Insel.", "Erdkunde", """
Rügen@0, Sylt@0, Usedom@1, Helgoland@1, Fehmarn@1, Norderney@1, Borkum@1, Föhr@2, Amrum@2, Juist@2, Langeoog@2, Spiekeroog@2, Wangerooge@2, Baltrum@3, Pellworm@3, Hiddensee@2, Poel@3, Reichenau@2, Mainau@2, Lindau@2, Herreninsel|Herrenchiemsee@3, Fraueninsel|Frauenchiemsee@3, Neuwerk@3, Nordstrand@3, Memmert@4, Scharhörn@4, Trischen@4, Mellum@4, Minsener Oog@4, Hooge@3, Langeneß@3, Gröde@4, Ummanz@4, Vilm@4, Greifswalder Oie@4, Riems@4, Ruden@4, Liebesinsel@4, Pfaueninsel@3, Wörth@4, Werder@4, Museumsinsel@3, Elbinsel Wilhelmsburg|Wilhelmsburg@4, Krautsand@4
""")

q("Nenne eine Sehenswürdigkeit in Berlin.", "Erdkunde", """
Brandenburger Tor@0, Fernsehturm@0, Reichstag|Reichstagsgebäude|Bundestag@0, Berliner Mauer|Mauer|East Side Gallery@1, Checkpoint Charlie@1, Alexanderplatz@1, Museumsinsel@1, Berliner Dom@1, Siegessäule@1, Potsdamer Platz@1, Kurfürstendamm|Ku'damm@2, Holocaust-Mahnmal|Denkmal für die ermordeten Juden Europas@2, Gedächtniskirche|Kaiser-Wilhelm-Gedächtniskirche@2, Schloss Charlottenburg@2, Tiergarten@2, Unter den Linden@2, Gendarmenmarkt@2, Rotes Rathaus@2, Pergamonmuseum@2, Zoo|Zoologischer Garten@2, Tempelhofer Feld@2, Hauptbahnhof@3, Olympiastadion@2, KaDeWe@2, Humboldt Forum@3, Bundeskanzleramt@3, Schloss Bellevue@3, Oberbaumbrücke@3, Hackesche Höfe@3, Nikolaiviertel@3, Weltzeituhr@3, Neue Synagoge@3, Jüdisches Museum@3, Sony Center@3, Topographie des Terrors@3, Mauerpark@3, Gleisdreieck@4, Teufelsberg@3, Funkturm@3, Spandauer Zitadelle|Zitadelle Spandau@4, Pfaueninsel@4, Müggelturm@4, Treptower Park@4, Sowjetisches Ehrenmal@4, Bebelplatz@4, Molecule Man@4, Gärten der Welt@4, Britzer Garten@4, Berlinale-Palast@4, Admiralspalast@4, Friedrichstadt-Palast@4, Mall of Berlin@4, Spreepark@4
""")

q("Nenne ein Tier, das in Afrika lebt.", "Natur", """
Löwe@0, Elefant@0, Giraffe@0, Zebra@0, Nashorn@1, Nilpferd|Flusspferd@1, Gepard@1, Leopard@1, Affe@1, Gorilla@1, Schimpanse@1, Krokodil|Nilkrokodil@1, Hyäne@1, Antilope@1, Strauß@2, Gnu@2, Gazelle@2, Büffel|Kaffernbüffel@2, Pavian@2, Erdmännchen@2, Warzenschwein@2, Flamingo@2, Kamel|Dromedar@2, Lemur|Katta@2, Okapi@3, Bonobo@3, Mandrill@3, Geier@3, Schakal@3, Afrikanischer Wildhund|Wildhund@3, Impala@3, Springbock@3, Kudu@3, Oryx|Spießbock@3, Erdferkel@3, Schuppentier@3, Stachelschwein@3, Mungo@3, Serval@3, Karakal@3, Fennek|Wüstenfuchs@3, Chamäleon@3, Gottesanbeterin@4, Schuhschnabel@4, Sekretär@4, Marabu@3, Ibis@4, Webervogel@4, Tsetsefliege@4, Termite@4, Mamba|Schwarze Mamba@3, Puffotter@4, Python|Felsenpython@3, Pinguin|Brillenpinguin@4, Klippschliefer@4, Galago|Buschbaby@4, Dikdik@4, Bongo@4, Topi@4, Elenantilope@4, Wasserbock@4, Rappenantilope@4, Säbelantilope@4, Nacktmull@4, Fingertier|Aye-Aye@4, Fossa@4, Honigdachs@3
""")

q("Nenne ein Tier, das im deutschen Wald lebt.", "Natur", """
Reh@0, Hirsch|Rothirsch@0, Wildschwein@0, Fuchs@0, Hase@1, Eichhörnchen@1, Igel@1, Dachs@1, Wolf@1, Luchs@2, Specht@1, Eule@1, Uhu@2, Waldkauz@2, Ameise@2, Marder|Baummarder|Steinmarder@2, Iltis@3, Hermelin@3, Wiesel@3, Maus|Waldmaus|Rötelmaus@2, Siebenschläfer@3, Haselmaus@3, Fledermaus@2, Wildkatze@2, Waschbär@2, Damhirsch|Damwild@3, Mufflon@3, Elch@3, Biber@2, Kreuzotter@3, Ringelnatter@3, Blindschleiche@3, Feuersalamander@3, Erdkröte@3, Grasfrosch@3, Zecke@3, Hirschkäfer@3, Borkenkäfer@3, Waldameise|Rote Waldameise@3, Eichelhäher@3, Kuckuck@3, Habicht@3, Mäusebussard|Bussard@2, Schwarzspecht@4, Buntspecht@3, Kleiber@4, Rotkehlchen@3, Zaunkönig@4, Auerhahn|Auerhuhn@4, Haselhuhn@4, Waldschnepfe@4, Schwarzstorch@4, Wisent@4, Spitzmaus@4, Maulwurf@3, Nacktschnecke|Schnecke@3, Weinbergschnecke@4, Regenwurm@3
""")

q("Nenne eine Katzenrasse.", "Natur", """
Perser|Perserkatze@0, Siam|Siamkatze@0, Maine Coon@0, Britisch Kurzhaar|British Shorthair@1, Bengal|Bengalkatze@1, Sphynx|Nacktkatze@1, Ragdoll@1, Hauskatze|Europäisch Kurzhaar@1, Norwegische Waldkatze@1, Heilige Birma|Birma@2, Russisch Blau@2, Scottish Fold@2, Kartäuser@2, Savannah@2, Abessinier@2, Türkisch Angora|Angora@2, Türkisch Van@3, Burma@3, Orientalisch Kurzhaar@3, Devon Rex@3, Cornish Rex@3, Exotic Shorthair|Exotisch Kurzhaar@3, Sibirische Katze@3, Neva Masquerade@3, Ägyptische Mau@3, Manx@3, Somali@3, Ocicat@4, Chartreux@4, Balinese@4, Tonkanese@4, Bombay@4, Havana@4, Selkirk Rex@4, LaPerm@4, American Curl@4, Munchkin@4, Peterbald@4, Don Sphynx@4, Korat@4, Singapura@4, Snowshoe@4, Toyger@4, Chausie@4, Khao Manee@4, Lykoi@4, Japanese Bobtail@4, Kurilian Bobtail@4
""")

q("Nenne eine Pferderasse.", "Natur", """
Haflinger@0, Araber@0, Pony|Shetlandpony|Shetty@0, Friese@1, Mustang@1, Trakehner@1, Hannoveraner@1, Lipizzaner@1, Quarter Horse@1, Isländer|Islandpferd@1, Andalusier@2, Appaloosa@2, Vollblut|Englisches Vollblut@2, Tinker@2, Kaltblut@2, Warmblut@2, Holsteiner@2, Oldenburger@2, Fjordpferd|Norweger@2, Welsh Pony|Welsh@2, Paint Horse@2, Shire Horse@2, Connemara@3, Pinto@3, Knabstrupper@3, Lusitano@3, Achal-Tekkiner@3, Criollo@3, Clydesdale@3, Percheron@3, Noriker@3, Freiberger@3, Camargue|Camarguepferd@3, Przewalski-Pferd@3, Dülmener@3, Bayerisches Warmblut@3, Westfale@3, Mecklenburger@4, Württemberger@4, Schwarzwälder Fuchs@4, Rheinisches Kaltblut@4, Kladruber@4, Konik@4, Exmoor-Pony@4, Dartmoor-Pony@4, New Forest Pony@4, Falabella@4, Paso Fino@4, Tennessee Walker@4, Morgan@4, Marwari@4, Shagya-Araber@4, Pura Raza Española|PRE@4, Cob@4, Highland Pony@4, Fell Pony@4, Akhal-Teke@4
""")

q("Nenne einen Fisch.", "Natur", """
Lachs@0, Forelle@0, Hai@0, Thunfisch@0, Karpfen@1, Hering@1, Goldfisch@1, Clownfisch@1, Aal@1, Kabeljau|Dorsch@1, Hecht@1, Barsch@2, Zander@2, Makrele@2, Sardine@2, Wels|Waller@2, Schwertfisch@2, Rochen@2, Kugelfisch@2, Piranha@2, Guppy@2, Neonsalmler|Neonfisch@2, Scholle@2, Seelachs@2, Sprotte@3, Sardelle|Anchovis@3, Schleie@3, Brasse|Brachse@3, Rotauge|Plötze@3, Döbel@3, Barbe@3, Äsche@3, Saibling@3, Stör@3, Flunder@3, Seezunge@3, Steinbutt@3, Heilbutt@3, Rotbarsch@3, Dorade|Goldbrasse@3, Wolfsbarsch|Loup de Mer@3, Mondfisch@3, Muräne@3, Seepferdchen@3, Barrakuda@3, Marlin@3, Zackenbarsch@4, Kampffisch@3, Skalar@3, Diskus|Diskusfisch@3, Molly@3, Platy@4, Schwertträger@4, Koi@2, Wels@2, Stint@4, Maräne|Renke@4, Felchen@4, Quappe|Rutte@4, Groppe@4, Bitterling@4, Moderlieschen@4, Rotfeder@4, Nase@4, Huchen@4, Anglerfisch@3, Fliegender Fisch@4, Petersfisch@4, Knurrhahn@4, Steinfisch@4, Lippfisch@4, Doktorfisch@4, Kaiserfisch@4, Feuerfisch|Rotfeuerfisch@4, Schützenfisch@4, Quastenflosser@4, Lungenfisch@4, Hornhecht@4, Seeteufel@4
""")

q("Nenne ein Reptil.", "Natur", """
Schlange@0, Krokodil@0, Schildkröte@0, Eidechse@0, Chamäleon@1, Leguan@1, Gecko@1, Alligator@1, Python@1, Kobra@1, Klapperschlange@1, Waran|Komodowaran@1, Boa|Boa constrictor|Abgottschlange@2, Anakonda@2, Mamba|Schwarze Mamba@2, Viper@2, Kreuzotter@2, Ringelnatter@2, Blindschleiche@2, Zauneidechse@2, Bartagame@2, Agame@3, Kaiman@3, Gavial@3, Meeresschildkröte@2, Landschildkröte@2, Riesenschildkröte@3, Galapagos-Riesenschildkröte@3, Lederschildkröte@3, Schnappschildkröte@3, Tuatara|Brückenechse@4, Basilisk@3, Dornteufel@4, Krustenechse|Gila-Krustenechse@4, Skink@3, Blauzungenskink@4, Kragenechse@4, Flugdrache@4, Taipan@4, Puffotter@4, Grubenotter@4, Lanzenotter@4, Korallenotter@4, Kornnatter@3, Königspython@3, Netzpython@4, Äskulapnatter@4, Smaragdeidechse@4, Mauereidechse@4, Wasseragame@4, Seeschlange@4, Klapperschlange@1
""")

q("Nenne einen Pilz.", "Natur", """
Fliegenpilz@0, Champignon@0, Pfifferling@0, Steinpilz@0, Shiitake@1, Austernpilz|Austernseitling@1, Knollenblätterpilz@1, Morchel@1, Trüffel@1, Hefe@2, Schimmelpilz|Schimmel@2, Maronenröhrling|Marone@2, Parasol|Riesenschirmling@2, Kräuterseitling@2, Enoki@2, Stockschwamm@3, Hallimasch@3, Birkenpilz@3, Rotkappe@3, Butterpilz@3, Bovist@3, Stinkmorchel@3, Täubling@3, Reizker@3, Krause Glucke@3, Semmelstoppelpilz@4, Schopftintling@3, Schwefelporling@4, Zunderschwamm@3, Judasohr|Mu-Err@3, Satansröhrling@3, Pantherpilz@3, Grüner Knollenblätterpilz@3, Kahler Krempling@4, Hexenröhrling@4, Lachsreizker@4, Totentrompete@4, Herbsttrompete@4, Mönchskopf@4, Violetter Rötelritterling@4, Riesenbovist@4, Erdstern@4, Ziegenbart@4, Schwefelkopf@4, Hexenei@4, Penicillium@4, Reishi@4, Chaga@4, Lingzhi@4, Igelstachelbart@4
""")

q("Nenne ein Wetterphänomen.", "Natur", """
Regen@0, Schnee@0, Gewitter@0, Sturm@0, Nebel@1, Hagel@1, Blitz@1, Donner@1, Wind@1, Sonnenschein|Sonne@1, Regenbogen@1, Tornado@1, Hurrikan@1, Wolken|Wolke@2, Glatteis@2, Frost@2, Tau@2, Raureif@2, Taifun@2, Orkan@2, Schneesturm|Blizzard@2, Hitzewelle@2, Dürre@2, Monsun@2, Graupel@2, Nieselregen@2, Schneeregen@2, Wirbelsturm@2, Zyklon@3, Föhn@3, Polarlicht|Nordlicht@2, Wetterleuchten@3, Kugelblitz@3, Sandsturm@3, Inversion|Inversionswetterlage@4, Halo@3, Nebensonne@4, Morgenrot@3, Abendrot@3, Eisregen@3, Starkregen@3, Wolkenbruch@3, Böe@3, Windhose@3, Wasserhose@3, Hitzegewitter@3, Altweibersommer@4, Schafskälte@4, Eisheilige@4, Hundstage@4, El Niño|El Nino@3, La Niña|La Nina@4, Smog@3, Luftspiegelung|Fata Morgana@3, Elmsfeuer@4, Haboob@4, Mistral@4, Bora@4, Schirokko@4, Passat@4, Jetstream@4
""")

q("Nenne einen Knochen im menschlichen Körper.", "Biologie", """
Schädel@0, Rippe@0, Wirbelsäule|Wirbel@0, Oberschenkelknochen|Femur@1, Becken@1, Schlüsselbein@1, Kniescheibe@1, Schienbein@1, Kiefer|Unterkiefer|Oberkiefer@1, Elle@2, Speiche@2, Oberarmknochen|Humerus@2, Wadenbein@2, Brustbein@2, Schulterblatt@2, Steißbein@2, Kreuzbein@2, Fersenbein@3, Sprungbein@3, Mittelhandknochen@3, Mittelfußknochen@3, Fingerknochen|Phalanx@3, Zehenknochen@3, Handwurzelknochen@3, Fußwurzelknochen@3, Hammer@3, Amboss@3, Steigbügel@3, Jochbein@3, Nasenbein@3, Stirnbein@3, Scheitelbein@3, Schläfenbein@3, Hinterhauptbein@3, Keilbein@4, Siebbein@4, Tränenbein@4, Gaumenbein@4, Pflugscharbein@4, Zungenbein@4, Kahnbein@4, Mondbein@4, Dreiecksbein@4, Erbsenbein@4, Hakenbein@4, Kopfbein@4, Würfelbein@4, Atlas@4, Axis@4, Darmbein@4, Sitzbein@4, Schambein@4, Os sacrum@4, Ulna@3, Radius@3, Tibia@3, Fibula@3, Patella@3, Sternum@3, Clavicula@3, Scapula@3, Mandibula@4
""")

q("Nenne eine Zimmerpflanze.", "Natur", """
Kaktus@0, Orchidee@0, Ficus|Birkenfeige|Gummibaum@0, Monstera|Fensterblatt@1, Aloe vera|Aloe@1, Grünlilie@1, Efeutute@1, Bogenhanf|Sansevieria@1, Yucca|Yuccapalme@1, Einblatt@2, Geldbaum|Pfennigbaum@2, Glücksfeder|Zamioculcas@2, Drachenbaum|Dracaena@2, Elefantenfuß@2, Usambaraveilchen@2, Weihnachtsstern@2, Bonsai@2, Basilikum@2, Kentia|Kentiapalme@3, Areca|Goldfruchtpalme@3, Zimmerpalme@2, Bubikopf@3, Efeu@2, Philodendron@2, Calathea|Korbmarante@3, Alocasia@3, Pilea|Ufopflanze@3, Tillandsie|Luftpflanze@3, Venusfliegenfalle@2, Sukkulente@2, Echeveria@3, Geigenfeige@3, Anthurie|Flamingoblume@3, Bromelie@3, Weihnachtskaktus@3, Hibiskus@3, Zyperngras@3, Glücksbambus@3, Dieffenbachia@3, Kalanchoe@3, Amaryllis@3, Bleistiftkaktus@4, Christusdorn@4, Schusterpalme@4, Klivie@4, Zimmeraralie@4, Fittonia@4, Peperomia@4, Kannenpflanze@4, Sonnentau@4, Lebende Steine@4, Hoya|Wachsblume@4, Strelitzie@4, Zitronenbaum@4, Olivenbaum@4
""")

q("Nenne ein ausgestorbenes Tier.", "Natur", """
Dinosaurier|T-Rex|Tyrannosaurus@0, Mammut@0, Dodo@0, Säbelzahntiger|Säbelzahnkatze@1, Wollnashorn@1, Riesenfaultier@2, Beutelwolf|Tasmanischer Tiger@2, Wandertaube@2, Auerochse|Ur@2, Riesenalk@3, Moa@3, Megalodon@2, Höhlenbär@2, Höhlenlöwe@3, Quagga@3, Stellersche Seekuh@3, Elefantenvogel@3, Archaeopteryx@3, Trilobit@3, Ammonit@3, Pterosaurier|Flugsaurier@3, Plesiosaurus@3, Ichthyosaurus@3, Mosasaurus@3, Glyptodon@4, Megatherium@4, Irischer Riesenhirsch|Riesenhirsch@3, Tarpan@4, Atlasbär@4, Kaplöwe@4, Javatiger@4, Balitiger@4, Kaspischer Tiger@4, Baiji|Chinesischer Flussdelfin@4, Goldkröte@4, Westliches Spitzmaulnashorn@4, Pyrenäensteinbock@4, Carolinasittich@4, Haastadler@4, Terrorvogel@4, Dimetrodon@4, Paraceratherium@4, Smilodon@3, Thylacoleo|Beutellöwe@4, Diprotodon@4, Deinotherium@4, Meganeura@4, Arthropleura@4, Anomalocaris@4, Dunkleosteus@4, Neandertaler@3
""")
