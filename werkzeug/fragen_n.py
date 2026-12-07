# Paket 8 (Dezember 2026): Fragen im Krillion-Stil, Teil 1 – Länder, Erdkunde, Natur, Essen
Q = []
def q(text, cat, answers): Q.append({"q": text, "cat": cat, "a": answers})

q("Nenne ein Land mit mehr als 100 Millionen Einwohnern.", "Erdkunde", """
China|Volksrepublik China@0, Indien@0, USA|Vereinigte Staaten|Amerika@0, Russland@1, Brasilien@1, Japan@1, Indonesien@2, Mexiko@2, Nigeria@2, Pakistan@2, Bangladesch@3, Ägypten@3, Äthiopien@3, Philippinen@3, Vietnam@3, Demokratische Republik Kongo|DR Kongo|Kongo-Kinshasa@4
!Deutschland=Deutschland hat etwa 83 Millionen Einwohner. !Frankreich|Großbritannien|Italien|Spanien=Dieses Land hat deutlich weniger als 100 Millionen Einwohner. !Türkei=Die Türkei hat etwa 86 Millionen Einwohner. !Iran=Der Iran hat etwa 90 Millionen Einwohner. !Thailand|Südkorea|Kanada|Australien|Südafrika|Kolumbien|Argentinien=Dieses Land hat weniger als 100 Millionen Einwohner.
""")

q("Nenne ein Land ohne Zugang zum Meer (Binnenland).", "Erdkunde", """
Schweiz@0, Österreich@0, Tschechien|Tschechische Republik@1, Ungarn@1, Luxemburg@1, Liechtenstein@2, Slowakei@2, Mongolei@1, Nepal@2, Afghanistan@2, Bolivien@2, Paraguay@2, Kasachstan@2, Serbien@2, Belarus|Weißrussland@3, Nordmazedonien|Mazedonien@3, Kosovo@3, Moldau|Moldawien|Republik Moldau@3, Andorra@3, San Marino@3, Vatikanstadt|Vatikan@3, Armenien@3, Aserbaidschan@4, Usbekistan@3, Turkmenistan@4, Kirgisistan|Kirgistan@4, Tadschikistan@4, Laos@3, Bhutan@3, Äthiopien@3, Uganda@3, Ruanda@3, Burundi@4, Südsudan@3, Tschad@3, Niger@3, Mali@3, Burkina Faso@3, Zentralafrikanische Republik@4, Sambia@3, Simbabwe@3, Malawi@3, Botswana@3, Lesotho@4, Eswatini|Swasiland@4
!Deutschland|Frankreich|Polen|Italien|Spanien=Dieses Land liegt am Meer. !Slowenien=Slowenien hat einen kurzen Küstenstreifen an der Adria. !Bosnien und Herzegowina|Bosnien=Bosnien hat bei Neum einen schmalen Zugang zur Adria. !Belgien|Niederlande|Dänemark=Dieses Land liegt an der Nordsee. !Demokratische Republik Kongo|DR Kongo=Der Kongo hat einen kurzen Küstenstreifen am Atlantik. !Jordanien=Jordanien hat bei Akaba Zugang zum Roten Meer. !Irak=Der Irak grenzt am Persischen Golf ans Meer.
""")

q("Nenne ein Land, dessen Hauptstadt mit demselben Buchstaben beginnt wie das Land selbst (auf Deutsch).", "Erdkunde", """
Luxemburg@1, Mexiko@1, Monaco@1, Singapur@1, Panama@1, Brasilien@2, Belgien@2, Schweden@2, Algerien@2, Guatemala@2, Kuwait@2, San Marino@2, Südkorea@2, Tunesien@2, Vatikanstadt|Vatikan@2, Andorra@3, Mosambik@3, Taiwan@3, Malediven@3, Niger@3, Belize@3, Barbados@3, Brunei@3, Äthiopien@3, Sri Lanka@3, Dschibuti@3, Guyana@4, Marshallinseln@4, São Tomé und Príncipe|Sao Tome und Principe@4, Papua-Neuguinea@4
!Deutschland=Die Hauptstadt ist Berlin. !Frankreich=Die Hauptstadt ist Paris. !Österreich=Die Hauptstadt ist Wien. !Spanien=Die Hauptstadt ist Madrid. !Italien=Die Hauptstadt ist Rom. !Polen=Die Hauptstadt ist Warschau. !Schweiz=Die Hauptstadt ist Bern. !Kanada=Die Hauptstadt ist Ottawa. !USA|Vereinigte Staaten=Die Hauptstadt ist Washington. !Kenia=Die Hauptstadt ist Nairobi. !Kuba=Die Hauptstadt ist Havanna. !Peru=Die Hauptstadt ist Lima. !Portugal=Die Hauptstadt ist Lissabon. !Ungarn=Die Hauptstadt ist Budapest. !Bulgarien=Die Hauptstadt ist Sofia. !Slowakei=Die Hauptstadt ist Bratislava. !Kolumbien=Die Hauptstadt ist Bogotá.
""")

q("Nenne ein Land, in dem Spanisch Amtssprache ist.", "Erdkunde", """
Spanien@0, Mexiko@0, Argentinien@1, Kolumbien@1, Chile@1, Peru@1, Kuba@1, Venezuela@2, Bolivien@2, Ecuador@2, Uruguay@2, Paraguay@2, Costa Rica@2, Panama@2, Guatemala@3, Honduras@3, Nicaragua@3, El Salvador@3, Dominikanische Republik@3, Äquatorialguinea@4
!Brasilien=In Brasilien spricht man Portugiesisch. !Portugal=In Portugal spricht man Portugiesisch. !Puerto Rico=Puerto Rico ist kein eigener Staat. !USA|Vereinigte Staaten=Die USA haben auf Bundesebene keine Amtssprache. !Philippinen=Spanisch ist dort heute keine Amtssprache mehr. !Belize=In Belize ist Englisch Amtssprache.
""")

q("Nenne ein Land, in dem Französisch Amtssprache ist.", "Erdkunde", """
Frankreich@0, Belgien@1, Schweiz@1, Kanada@1, Luxemburg@1, Monaco@2, Senegal@2, Elfenbeinküste|Côte d'Ivoire@2, Kamerun@2, Haiti@2, Madagaskar@2, Demokratische Republik Kongo|DR Kongo@2, Republik Kongo@3, Benin@3, Togo@3, Guinea@3, Tschad@3, Gabun@3, Zentralafrikanische Republik@4, Burundi@3, Ruanda@3, Dschibuti@4, Komoren@4, Seychellen@4, Vanuatu@4, Äquatorialguinea@4
!Marokko|Algerien|Tunesien=Französisch ist dort verbreitet aber keine Amtssprache. !Libanon=Französisch ist im Libanon verbreitet aber keine Amtssprache. !Mauritius=Auf Mauritius ist Französisch verbreitet aber keine Amtssprache. !Vietnam=In Vietnam ist Französisch keine Amtssprache.
!Mali|Burkina Faso|Niger=Französisch hat dort seit einer Verfassungsänderung nur noch den Status einer Arbeitssprache.
""")

q("Nenne ein Land, das heute einen König, eine Königin, einen Fürsten oder einen Sultan als Staatsoberhaupt hat.", "Erdkunde", """
Vereinigtes Königreich|Großbritannien|England@0, Spanien@1, Schweden@1, Norwegen@1, Dänemark@1, Niederlande|Holland@1, Belgien@1, Monaco@1, Liechtenstein@2, Luxemburg@2, Japan@2, Thailand@2, Saudi-Arabien@2, Marokko@2, Jordanien@2, Kanada@2, Australien@2, Neuseeland@2, Andorra@3, Vatikanstadt|Vatikan@3, Kambodscha@3, Malaysia@3, Brunei@3, Bhutan@3, Oman@3, Katar@3, Kuwait@3, Bahrain@3, Vereinigte Arabische Emirate|VAE@3, Eswatini|Swasiland@4, Lesotho@4, Tonga@4, Jamaika@3, Bahamas@3, Belize@4, Papua-Neuguinea@4, Salomonen@4, Tuvalu@4, Grenada@4, St. Lucia@4, St. Kitts und Nevis@4, St. Vincent und die Grenadinen@4, Antigua und Barbuda@4
!Deutschland=Deutschland ist seit 1918 keine Monarchie mehr. !Frankreich=Frankreich ist eine Republik. !Österreich=Österreich ist seit 1918 eine Republik. !Russland=Russland ist seit 1917 keine Monarchie mehr. !Iran=Der Iran ist seit 1979 keine Monarchie mehr. !Barbados=Barbados ist seit 2021 eine Republik. !Italien|Griechenland|Portugal=Dieses Land ist heute eine Republik.
""")

q("Nenne ein Land, durch das die Donau fließt oder an das sie grenzt.", "Erdkunde", """
Deutschland@0, Österreich@0, Ungarn@1, Slowakei@2, Serbien@2, Rumänien@2, Bulgarien@2, Kroatien@3, Moldau|Moldawien|Republik Moldau@4, Ukraine@3
!Schweiz=Die Donau fließt nicht durch die Schweiz. !Tschechien=Durch Tschechien fließt die Moldau und nicht die Donau. !Polen|Slowenien|Italien|Frankreich=Die Donau fließt nicht durch dieses Land.
""")

q("Nenne ein Land, das am Mittelmeer liegt.", "Erdkunde", """
Italien@0, Spanien@0, Griechenland@0, Frankreich@0, Türkei@1, Kroatien@1, Ägypten@1, Malta@1, Zypern@1, Monaco@2, Tunesien@2, Marokko@2, Israel@2, Libanon@2, Libyen@2, Algerien@2, Syrien@3, Albanien@3, Montenegro@3, Slowenien@3, Bosnien und Herzegowina|Bosnien@4, Palästina@4
!Portugal=Portugal liegt am Atlantik. !Jordanien=Jordanien grenzt nur ans Rote Meer und ans Tote Meer. !Bulgarien|Rumänien=Dieses Land liegt am Schwarzen Meer. !Serbien|Mazedonien|Nordmazedonien=Dieses Land hat keine Küste. !Saudi-Arabien=Saudi-Arabien liegt am Roten Meer und am Persischen Golf.
""")

q("Nenne ein Land, in dem man mit dem Euro bezahlt.", "Erdkunde", """
Deutschland@0, Frankreich@0, Italien@0, Spanien@0, Österreich@0, Niederlande|Holland@1, Belgien@1, Portugal@1, Griechenland@1, Irland@1, Finnland@1, Luxemburg@2, Kroatien@2, Slowakei@2, Slowenien@2, Estland@2, Lettland@2, Litauen@2, Malta@2, Zypern@2, Bulgarien@3, Monaco@3, San Marino@3, Vatikanstadt|Vatikan@3, Andorra@3, Montenegro@4, Kosovo@4
!Schweiz|Liechtenstein=Dort bezahlt man mit dem Schweizer Franken. !Polen=In Polen bezahlt man mit dem Złoty. !Tschechien=In Tschechien bezahlt man mit der Krone. !Dänemark=In Dänemark bezahlt man mit der Krone. !Schweden=In Schweden bezahlt man mit der Krone. !Ungarn=In Ungarn bezahlt man mit dem Forint. !Rumänien=In Rumänien bezahlt man mit dem Leu. !Großbritannien|England|Vereinigtes Königreich=Dort bezahlt man mit dem Pfund. !Türkei=In der Türkei bezahlt man mit der Lira.
""")

q("Nenne einen Inselstaat (ein Land, das nur aus Inseln besteht).", "Erdkunde", """
Japan@0, Island@0, Malta@1, Zypern@1, Madagaskar@1, Neuseeland@1, Philippinen@1, Indonesien@1, Kuba@1, Jamaika@1, Malediven@1, Sri Lanka@2, Singapur@2, Fidschi@2, Mauritius@2, Seychellen@2, Bahamas@2, Taiwan@2, Australien@2, Vereinigtes Königreich|Großbritannien@2, Irland@2, Bahrain@3, Barbados@3, Kap Verde|Kapverden@3, Komoren@3, Samoa@3, Tonga@3, Vanuatu@3, Salomonen@3, Kiribati@4, Tuvalu@4, Nauru@4, Palau@4, Marshallinseln@4, Mikronesien@4, Trinidad und Tobago@3, Grenada@4, St. Lucia@4, St. Vincent und die Grenadinen@4, Antigua und Barbuda@4, St. Kitts und Nevis@4, Dominica@4, São Tomé und Príncipe@4, Haiti@3, Dominikanische Republik@3, Osttimor|Timor-Leste@4, Papua-Neuguinea@3, Brunei@4
!Grönland=Grönland gehört zu Dänemark und ist kein eigener Staat. !Mallorca|Sizilien|Kreta|Hawaii|Bali=Das ist eine Insel aber kein eigener Staat. !Dänemark=Dänemark liegt zum Teil auf dem Festland.
""")

q("Nenne ein Land, in dem Deutsch Amtssprache ist.", "Erdkunde", """
Deutschland@0, Österreich@0, Schweiz@1, Liechtenstein@2, Luxemburg@2, Belgien@3, Italien|Südtirol@4
!Niederlande|Holland=In den Niederlanden spricht man Niederländisch. !Dänemark=In Dänemark spricht man Dänisch. !Namibia=Deutsch ist in Namibia eine anerkannte Minderheitensprache aber keine Amtssprache. !Polen|Tschechien|Frankreich=Deutsch ist dort keine Amtssprache.
""")

q("Nenne ein Land, das schon einmal die Fußball-Weltmeisterschaft der Männer gewonnen hat.", "Sport", """
Deutschland|BRD@0, Brasilien@0, Argentinien@1, Frankreich@1, Italien@1, Spanien@2, England@2, Uruguay@3
!Niederlande|Holland=Die Niederlande standen dreimal im Finale haben aber nie gewonnen. !Kroatien=Kroatien wurde 2018 Zweiter. !Portugal|Belgien|Schweden|Ungarn|Tschechoslowakei=Dieses Land hat die WM nie gewonnen. !USA=Die USA haben die WM der Frauen gewonnen aber nicht die der Männer.
""")

q("Nenne eine Hauptstadt, die nicht die größte Stadt ihres Landes ist.", "Erdkunde", """
Bern@1, Washington|Washington D.C.@0, Canberra@1, Ottawa@1, Brasília|Brasilia@1, Ankara@1, Peking|Beijing@2, Neu-Delhi|New Delhi@2, Wellington@2, Pretoria@2, Abuja@3, Rabat@3, Islamabad@3, Hanoi@3, Abu Dhabi@3, Astana@3, Manila@3, Vaduz@3, Valletta@3, Kapstadt@3, Bloemfontein@4, La Paz@4, Sucre@4, Yamoussoukro@4, Dodoma@4, Naypyidaw@4, Porto-Novo@4, Belmopan@4, Sri Jayawardenepura Kotte|Kotte@4, Gitega@4, Malabo@4, Banjul@4, Palikir@4, Ngerulmud@4
!Berlin|Paris|London|Madrid|Wien|Rom|Moskau=Das ist auch die größte Stadt des Landes. !Amsterdam|Tokio|Athen|Lissabon|Stockholm|Kairo|Buenos Aires=Das ist auch die größte Stadt des Landes. !Zürich|Sydney|Toronto|New York|Istanbul=Das ist keine Hauptstadt.
""")

q("Nenne eine Insel, die sich zwei oder mehr Länder teilen.", "Erdkunde", """
Irland@1, Hispaniola@2, Borneo@1, Neuguinea@2, Timor@2, Usedom@1, Feuerland|Isla Grande de Feuerland@3, St. Martin|Saint-Martin|Sint Maarten@3, Zypern@3, Sebatik@4, Märket@4, Hans-Insel|Hans Island@4, Fasaneninsel@4, Bolschoi Ussurijski@4, Kataja@4
!Sizilien|Mallorca|Kreta|Rügen|Sylt=Diese Insel gehört nur zu einem Land. !Grönland=Grönland gehört zu Dänemark. !Australien=Australien ist ein Kontinent und ein einziges Land.
""")

q("Nenne einen Fluss, der durch mindestens drei Länder fließt.", "Erdkunde", """
Donau@0, Rhein@0, Nil@1, Amazonas@2, Mekong@2, Niger@3, Kongo@3, Sambesi@3, Oder@2, Maas@3, Mosel@2, Inn@3, Save@4, Mur@4, Drau@4, Theiß@4, Dnepr|Dnipro@3, Düna|Daugava@4, Memel|Neman@4, Indus@3, Brahmaputra@3, Euphrat@3, Tigris@3, Irtysch@4, Syr-Darja@4, Amu-Darja@4, Paraná@4, Paraguay@4, Senegal@4, Limpopo@4, Oranje@4, Okavango@4, Schelde@4, Neiße@4, Pruth@4, Jordan@4, Salween@4, Kagera@4
!Elbe=Die Elbe fließt nur durch Tschechien und Deutschland. !Themse|Loire|Seine|Po|Wolga|Tiber|Weser|Main|Spree|Isar=Dieser Fluss fließt nur durch ein Land. !Mississippi|Jangtse=Dieser Fluss fließt nur durch ein Land.
""")

q("Nenne einen Ort, der mit „Sankt“, „Saint“, „San“, „Santa“ oder „São“ beginnt.", "Erdkunde", """
San Francisco@0, St. Moritz|Sankt Moritz@1, Sankt Petersburg|St. Petersburg@1, San Diego@1, Santa Monica@2, São Paulo@1, San Marino@1, Saint-Tropez|St. Tropez@2, Santiago|Santiago de Chile@2, San José@2, San Sebastián@2, Santo Domingo@2, San Salvador@2, Santa Cruz@2, St. Gallen|Sankt Gallen@2, St. Pauli|Sankt Pauli@2, St. Anton|Sankt Anton@2, St. Pölten|Sankt Pölten@2, Santa Barbara@2, Saint-Malo@3, St. Louis|Saint Louis@3, Santa Fe@3, San Antonio@2, Sankt Wolfgang|St. Wolfgang@3, St. Goar@3, St. Ingbert@3, St. Wendel@3, St. Johann@3, St. Blasien@3, St. Peter-Ording@2, St. Andrews@3, St. Ives@3, Saint-Denis@3, Saint-Étienne@3, San Remo|Sanremo@2, Santa Margherita@4, Santiago de Compostela@3, San Juan@3, Santa Clara@3, San Bernardino@3, Santorini@3, St. Helena|Sankt Helena@3, St. Lucia|Saint Lucia@3, St. Kitts@4, São Tomé@4, San Gimignano@4, Saint-Germain@4, Saint-Gervais@4, Sankt Florian@4, St. Lambrecht@4, Sankt Augustin@3, St. Georgen@3, Sankt Märgen@4, St. Ulrich@4, St. Valentin@4, St. Veit@4
!Saarbrücken|Salzburg|Stuttgart|Sydney=Dieser Ort beginnt nicht mit einem dieser Wörter.
""")

q("Nenne einen Ort oder eine Sehenswürdigkeit mit „Groß“, „Grand“ oder „Great“ im Namen.", "Erdkunde", """
Grand Canyon@0, Großglockner@1, Großbritannien@1, Great Barrier Reef|Großes Barriereriff@1, Grand Central|Grand Central Terminal@2, Großer Arber@2, Großer Feldberg@3, Großvenediger@2, Großer Wannsee@3, Großer Plöner See@3, Großer Salzsee|Great Salt Lake@2, Große Seen|Great Lakes@2, Große Mauer|Große Chinesische Mauer|Great Wall@2, Große Pyramide@2, Grand Place|Grote Markt@3, Grand Palais@3, Grand Teton@3, Grand Bahama@3, Grand Cayman@3, Great Smoky Mountains@4, Great Plains|Große Ebenen@3, Great Dividing Range@4, Great Ocean Road@3, Great Basin@4, Großer Bärensee@4, Großer Sklavensee@4, Großer Garten@3, Großer Stern@3, Großmünster@3, Großer Belt@3, Großer Priel@4, Großer Ararat@4, Großer Sankt Bernhard|Großer St. Bernhard@3, Großes Moos@4, Grande Arche@3, Grand Combin@4, Grandes Jorasses@4, Grande Dixence@4, Rio Grande@2, Grand Rapids@4, Great Yarmouth@4, Große Sandwüste@4, Großer Erg@4, Großenhain@4, Groß-Gerau@3, Großbeeren@4, Großkrotzenburg@4, Großostheim@4, Großglienicke@4, Großer Inselsberg@3, Großer Müggelsee@3, Großer Brombachsee@3, Großer Alpsee@3, Großes Walsertal@4, Großarl@4, Großarltal@4, Großraming@4, Grand Canal|Canal Grande@2
!Klein Machnow|Kleinwalsertal=Hier steckt „Klein“ statt „Groß“ im Namen.
""")

q("Nenne eine Stadt oder einen Ort, der mit „Bad“ beginnt.", "Erdkunde", """
Bad Tölz@1, Bad Reichenhall@1, Bad Homburg@1, Bad Kissingen@1, Bad Godesberg@2, Bad Ischl@2, Bad Gastein@2, Bad Hersfeld@2, Bad Oeynhausen@2, Bad Nauheim@2, Bad Kreuznach@2, Bad Dürkheim@2, Bad Ems@2, Bad Neuenahr|Bad Neuenahr-Ahrweiler@2, Bad Segeberg@2, Bad Oldesloe@3, Bad Salzuflen@2, Bad Wörishofen@2, Bad Füssing@2, Bad Griesbach@3, Bad Aibling@3, Bad Wiessee@3, Bad Kötzting@3, Bad Mergentheim@3, Bad Wildbad@3, Bad Säckingen@3, Bad Krozingen@3, Bad Waldsee@3, Bad Urach@3, Bad Cannstatt@2, Bad Doberan@3, Bad Saarow@3, Bad Schandau@3, Bad Elster@3, Bad Kösen@3, Bad Harzburg@3, Bad Pyrmont@3, Bad Driburg@3, Bad Lippspringe@3, Bad Berleburg@3, Bad Sassendorf@4, Bad Zwischenahn@3, Bad Bentheim@3, Bad Iburg@4, Bad Essen@4, Bad Arolsen@3, Bad Wildungen@3, Bad Soden@3, Bad Vilbel@3, Bad Schwalbach@4, Bad Camberg@4, Bad Dürrenberg@4, Bad Langensalza@3, Bad Frankenhausen@4, Bad Salzungen@4, Bad Liebenstein@4, Bad Muskau@4, Bad Belzig@4, Bad Freienwalde@4, Bad Wilsnack@4, Bad Sülze@4, Bad Kleinen@4, Bad Schwartau@3, Bad Malente@4, Bad Bramstedt@4, Bad Brückenau@4, Bad Staffelstein@3, Bad Windsheim@3, Bad Rodach@4, Bad Alexandersbad@4, Bad Berneck@4, Bad Steben@4, Bad Abbach@4, Bad Feilnbach@4, Bad Endorf@4, Bad Heilbrunn@4, Bad Kohlgrub@4, Bad Hindelang@3, Bad Wurzach@4, Bad Buchau@4, Bad Schussenried@4, Bad Saulgau@4, Bad Dürrheim@4, Bad Rappenau@4, Bad Wimpfen@3, Bad Friedrichshall@4, Bad Liebenzell@4, Bad Herrenalb@4, Bad Teinach@4, Bad Peterstal@4, Bad Bellingen@4, Bad Ragaz@3, Bad Zurzach@4, Bad Aussee@3, Bad Hofgastein@3, Bad Kleinkirchheim@3, Bad Vöslau@4, Bad Hall@4, Bad Goisern@4, Bad Radkersburg@4, Bad Waltersdorf@4, Bad Tatzmannsdorf@4, Bad Leonfelden@4
!Baden-Baden|Baden=Baden-Baden beginnt mit „Baden“ und nicht mit „Bad“.
""")

q("Nenne eine Stadt, deren Name auf „-burg“ endet.", "Erdkunde", """
Hamburg@0, Augsburg@1, Salzburg@1, Magdeburg@1, Würzburg@1, Regensburg@1, Duisburg@1, Freiburg@1, Luxemburg@1, Straßburg@2, Wolfsburg@1, Oldenburg@2, Marburg@2, Coburg@2, Brandenburg|Brandenburg an der Havel@2, Johannesburg@2, Sankt Petersburg|St. Petersburg@2, Flensburg@2, Ludwigsburg@2, Naumburg@3, Quedlinburg@3, Merseburg@3, Lüneburg@2, Harburg@3, Rendsburg@3, Ratzeburg@3, Schaumburg@4, Rotenburg@3, Rothenburg@3, Neuburg@3, Weißenburg@3, Wittenburg@4, Ahrensburg@3, Limburg@3, Siegburg@3, Homburg@3, Marburg an der Drau@4, Neuburg an der Donau@3, Laufenburg@4, Weilburg@4, Lauenburg@3, Oranienburg@3, Klosterneuburg@3, Korneuburg@4, Hainburg@4, Aschaffenburg@2, Bückeburg@3, Marienburg@4, Petersburg@3, Moosburg@4, Moritzburg@3, Augustusburg@4, Naumburg an der Saale@4, Bernburg@3, Blankenburg@4
!Nürnberg|Heidelberg|Bamberg|Königsberg|Tübingen|Bielefeld=Diese Stadt endet auf „-berg“ oder anders und nicht auf „-burg“.
!Edinburgh|Pittsburgh=Dieser Name endet auf „-burgh“.
""")

q("Nenne ein Tier, das stechen kann.", "Natur", """
Biene|Honigbiene@0, Wespe@0, Mücke|Stechmücke@0, Hornisse@0, Skorpion@1, Hummel@1, Qualle@1, Bremse@1, Stachelrochen@2, Feuerqualle@2, Ameise|Feuerameise@2, Petermännchen@2, Steinfisch@3, Rotfeuerfisch|Feuerfisch@3, Seeigel@3, Kegelschnecke@3, Würfelqualle|Seewespe@3, Portugiesische Galeere@3, Wanze|Raubwanze@3, Gnitze@3, Sandmücke@3, Tsetsefliege@3, Kriebelmücke@3, Stechfliege|Wadenstecher@3, Grabwespe@4, Schlupfwespe@4, Wegwespe@4, Tarantulafalke@4, Drachenkopf|Skorpionfisch@3, Rinderbremse@4, Asiatische Hornisse@3, Mörderhornisse|Asiatische Riesenhornisse@3, Wildbiene@3, Sandbiene@4, Mauerbiene@4, Zecke@3, Floh@3, Wasserskorpion@4, Rückenschwimmer@4, Seeanemone@3, Feuerkoralle@4
!Spinne|Schlange|Hund|Hai=Dieses Tier beißt und sticht nicht. !Brennnessel=Die Brennnessel ist eine Pflanze und kein Tier.
""")

q("Nenne einen lebenden Vogel, der größer ist als ein Huhn.", "Natur", """
Strauß@0, Adler|Steinadler@0, Schwan|Höckerschwan@0, Storch|Weißstorch@0, Pinguin|Kaiserpinguin|Königspinguin@0, Emu@1, Pfau@1, Truthahn|Pute@1, Gans|Graugans@1, Flamingo@1, Kranich@1, Pelikan@1, Geier|Gänsegeier@1, Kondor|Andenkondor@1, Albatros@1, Reiher|Graureiher@1, Uhu@1, Kasuar@2, Nandu@2, Seeadler@2, Weißkopfseeadler@2, Bartgeier@2, Schwarzstorch@3, Marabu@2, Schuhschnabel@2, Trappe|Großtrappe@3, Auerhahn|Auerhuhn@2, Kormoran@2, Fischadler@3, Kaiseradler@3, Harpyie@3, Riesenseeadler@3, Mönchsgeier@3, Singschwan@3, Trauerschwan@3, Kanadagans@3, Nilgans@3, Silberreiher@3, Kronenkranich@3, Ibis@3, Löffler@3, Tölpel|Basstölpel@3, Fregattvogel@3, Sekretär@3, Ara|Hyazinth-Ara@3, Nashornvogel@3, Rabengeier@4, Truthahngeier@4, Wildtruthahn@4, Seidenreiher@4, Purpurreiher@4, Rohrdommel@4, Jabiru@4, Saruskranich@4
!Spatz|Amsel|Taube|Meise|Rotkehlchen|Kolibri|Wellensittich|Elster=Dieser Vogel ist kleiner als ein Huhn. !Dodo|Moa|Elefantenvogel=Dieser Vogel ist ausgestorben.
""")

q("Nenne etwas, das von Natur aus blau ist.", "Natur", """
Himmel@0, Meer|Ozean@0, Blaubeere|Heidelbeere@0, Wasser@1, Kornblume@1, Vergissmeinnicht@1, Blauwal@1, Blaumeise@1, Enzian@1, Saphir@1, Eisvogel@1, Pfau@2, Gletscher|Gletschereis@2, Lapislazuli@2, Neptun@2, Uranus@2, Erde|Blauer Planet@2, Augen|Blaue Augen@1, Venen|Adern@2, Pfeilgiftfrosch|Blauer Pfeilgiftfrosch@2, Morphofalter|Blauer Morphofalter@2, Hyazinth-Ara|Ara@2, Blauhäher@3, Blaukrabbe@3, Blauer Hummer@3, Blauzungenskink@3, Türkis@2, Azurit@3, Aquamarin@2, Topas@4, Lavendel@3, Hortensie@3, Glockenblume@2, Iris|Schwertlilie@3, Hyazinthe@3, Traubenhyazinthe@3, Leberblümchen@3, Wegwarte@3, Natternkopf@4, Borretsch@4, Blaustern|Szilla@3, Lobelie@4, Blauregen@3, Blaukehlchen@3, Bläuling@3, Blauracke@3, Blaue Libelle|Blaugrüne Mosaikjungfer@4, Blauflügel-Prachtlibelle@4, Blauer Doktorfisch|Paletten-Doktorfisch@3, Blaupunktrochen@4, Blaugeringelter Krake@3, Portugiesische Galeere@4, Pfauenfeder@3, Eis|Gletscherspalte@3, Blaue Grotte@4, Fjord@4, Lagune@3, Kobalt@3, Indigo@3, Blaualge@3, Blaue Trauben|Blaue Weintrauben@2, Pflaume@3, Schlehe@3, Wacholderbeere@3, Holunderbeere@3, Aronia@4, Blaukraut|Rotkohl@3, Blauschimmel|Blauschimmelkäse@4, Gletschersee@3, Bergsee@3
!Jeans|Schlumpf|Polizeiauto|Blaulicht=Das ist nicht von Natur aus blau.
""")

q("Nenne etwas, das von Natur aus rot ist.", "Natur", """
Erdbeere@0, Tomate@0, Blut@0, Kirsche@0, Rose@0, Himbeere@1, Marienkäfer@1, Fliegenpilz@1, Mohn|Klatschmohn@1, Feuer@1, Rote Bete@1, Paprika@1, Chili@1, Johannisbeere@1, Granatapfel@1, Apfel@1, Rubin@1, Koralle@2, Hummer@2, Krabbe@2, Lava@2, Mars@2, Abendrot|Sonnenuntergang@2, Morgenrot@3, Rotkehlchen@2, Rotfuchs|Fuchs@2, Eichhörnchen@3, Flamingo@2, Kardinal|Roter Kardinal@3, Feuerwanze@2, Rote Waldameise@3, Herbstlaub@2, Ahornblatt@2, Hagebutte@2, Vogelbeere@3, Preiselbeere@2, Cranberry@3, Lippen@2, Zunge@2, Wassermelone@2, Radieschen@2, Rhabarber@3, Rotbarsch@3, Rotfeder@3, Rotauge@3, Pfeilgiftfrosch|Erdbeerfröschchen@3, Tomatenfrosch@3, Rotkappe@3, Blutorange@2, Grapefruit@3, Litschi@3, Kidneybohne@3, Rote Linsen@3, Rotkohl@3, Radicchio@3, Feuerkäfer@4, Rotmilan@3, Scharlachsichler@4, Scharlachroter Ara|Ara@3, Rote Weintraube@3, Granat@3, Jaspis@4, Zinnober@3, Rost@3, Rote Blutkörperchen@3, Wangen@3, Hahnenkamm@3, Mandrill@4, Rote Riesen|Roter Riese@4, Antares@4, Beteigeuze@4, Uluru@3, Rotalge@4, Mohnblume@2, Tulpe@2, Weihnachtsstern@3, Geranie@3, Dahlie@3, Hibiskus@3, Amaryllis@3, Feuerdorn@4, Ilexbeere@4, Eibenbeere@4, Pfaffenhütchen@4
!Feuerwehrauto|Ampel|Stoppschild|Coca-Cola=Das ist nicht von Natur aus rot.
""")

q("Nenne ein Tier, das schwarz-weiß ist.", "Natur", """
Zebra@0, Panda|Pandabär|Großer Panda@0, Pinguin@0, Orca|Schwertwal@1, Kuh|Holstein-Rind|Schwarzbunte@1, Dalmatiner@1, Stinktier@1, Dachs@1, Elster@1, Storch|Weißstorch@2, Schabrackentapir|Tapir@2, Vari|Schwarzweißer Vari@3, Colobus|Guereza|Mantelaffe@3, Austernfischer@3, Kiebitz@3, Papageitaucher@2, Border Collie@2, Husky@3, Katze|Schwarz-weiße Katze@3, Kaninchen|Holländerkaninchen@4, Schaf|Jakobschaf@4, Schwein|Sattelschwein@4, Ziege@4, Pferd|Schecke|Pinto@3, Säbelschnäbler@3, Trottellumme@4, Tordalk@4, Basstölpel@3, Eiderente@4, Schellente@4, Reiherente@4, Buntspecht@3, Trauerschnäpper@4, Bachstelze@3, Kaiserpinguin@2, Brillenpinguin@3, Wimpelfisch@4, Indri@4, Sifaka@4, Commerson-Delfin@3, Dall-Hafenschweinswal@4, Belted Galloway@4, Zebraspringspinne@4, Schachbrettfalter@3, Kalifornische Kettennatter@4
!Rabe|Krähe|Amsel=Dieser Vogel ist ganz schwarz. !Eisbär|Schneehase=Dieses Tier ist weiß.
""")

q("Nenne ein Tier, das Eier legt, aber kein Vogel ist.", "Natur", """
Schildkröte@0, Krokodil@0, Schlange@0, Frosch@0, Fisch@0, Schnabeltier@1, Eidechse@1, Ameisenigel@1, Spinne@1, Biene@2, Ameise@2, Schmetterling@1, Marienkäfer@2, Fliege@2, Mücke@2, Schnecke@1, Hai|Katzenhai@2, Rochen@3, Tintenfisch|Krake|Oktopus@2, Lachs@2, Forelle@2, Karpfen@3, Hering@3, Kröte@2, Molch@3, Salamander@2, Alligator@2, Leguan@2, Gecko@2, Chamäleon@2, Komodowaran@3, Python@2, Kobra@3, Dinosaurier@1, Seeigel@3, Seestern@3, Qualle@3, Krabbe@3, Hummer@3, Garnele@3, Wespe@3, Libelle@3, Käfer@2, Heuschrecke@3, Kakerlake@3, Laus@3, Floh@3, Zecke@3, Regenwurm@3, Wurm@3, Muschel@3, Auster@3, Seepferdchen@3, Axolotl@3, Wasserfrosch@4, Meeresschildkröte@2, Lederschildkröte@3, Termite@3, Stabheuschrecke@3, Gottesanbeterin@3, Hummel@3
!Huhn|Ente|Gans|Strauß|Pinguin|Taube=Das ist ein Vogel. !Hund|Katze|Kuh|Delfin|Wal|Känguru=Dieses Säugetier bringt lebende Junge zur Welt.
""")

q("Nenne ein Tier mit Panzer, Schale oder Gehäuse.", "Natur", """
Schildkröte@0, Schnecke|Weinbergschnecke@0, Muschel@0, Gürteltier@1, Krabbe@1, Hummer@1, Krebs@1, Languste@2, Garnele@2, Einsiedlerkrebs@1, Auster@2, Miesmuschel@2, Jakobsmuschel@2, Schuppentier@2, Käfer@2, Nashornkäfer@3, Hirschkäfer@3, Marienkäfer@3, Seeigel@2, Nautilus@3, Kofferfisch@3, Pfeilschwanzkrebs@3, Seepocke@3, Assel@3, Krokodil|Panzerechse@3, Panzerwels@3, Schildlaus@4, Kugelassel@3, Wasserschildkröte@2, Landschildkröte@2, Meeresschildkröte@2, Riesenschildkröte@2, Schnappschildkröte@3, Gürtelechse@4, Glyptodon@4, Ankylosaurus@3, Trilobit@3, Ammonit@3, Kaurischnecke@4, Wellhornschnecke@3, Napfschnecke@3, Strandschnecke@4, Herzmuschel@3, Riesenmuschel@3, Flusskrebs@3, Taschenkrebs@3, Königskrabbe@3, Kokosnusskrebs|Palmendieb@3, Kellerassel@3, Rüsselkäfer@3
!Igel|Stachelschwein=Das sind Stacheln und kein Panzer. !Nacktschnecke=Die Nacktschnecke hat kein Gehäuse.
""")

q("Nenne ein Tier, das sowohl im Wasser als auch an Land lebt.", "Natur", """
Frosch@0, Krokodil@0, Nilpferd|Flusspferd@0, Schildkröte@0, Pinguin@0, Robbe|Seehund@0, Biber@1, Otter|Fischotter@1, Alligator@1, Ente@1, Seelöwe@1, Walross@1, Eisbär@2, Kröte@1, Molch@2, Salamander@2, Kaiman@2, Wasserschildkröte@2, Meeresschildkröte@2, Leguan|Meerechse@2, Wasserschwein|Capybara@2, Schnabeltier@2, Bisamratte@2, Nutria@2, Gans@2, Schwan@2, Kormoran@3, Seeotter@2, Seeelefant@2, Anakonda@2, Ringelnatter@3, Wassernatter@3, Wasserbüffel@3, Tapir@3, Elch@3, Krabbe@2, Einsiedlerkrebs@3, Schlammspringer@3, Wasserspitzmaus@4, Wasserratte|Schermaus@3, Nerz@3, Graureiher@3, Wasseramsel@4, Haubentaucher@3, Blässhuhn@3, Teichhuhn@3, Erdkröte@3, Bergmolch@3, Teichmolch@3, Kammmolch@3, Unke@3, Wasserfrosch@3, Ochsenfrosch@3, Gelbrandkäfer@4, Kegelrobbe@3, Pelzrobbe@3, Seebär@4, Gavial@3
!Fisch|Hai|Wal|Delfin|Qualle=Dieses Tier lebt nur im Wasser. !Löwe|Pferd|Hund|Giraffe=Dieses Tier lebt an Land.
""")

q("Nenne etwas Essbares, das unter der Erde wächst.", "Natur", """
Kartoffel@0, Karotte|Möhre|Mohrrübe@0, Zwiebel@0, Radieschen@0, Knoblauch@1, Rote Bete|Rote Rübe@1, Rettich@1, Ingwer@1, Erdnuss@1, Pastinake@2, Sellerie|Knollensellerie@1, Süßkartoffel|Batate@1, Topinambur@2, Meerrettich@2, Schwarzwurzel@2, Petersilienwurzel@2, Steckrübe@2, Kohlrübe@3, Mairübe@3, Teltower Rübchen@3, Schalotte@2, Maniok|Cassava|Yuca@2, Yamswurzel|Yams@3, Taro@3, Kurkuma@2, Galgant@3, Trüffel@1, Erdmandel@3, Zuckerrübe@3, Lotuswurzel@3, Yacon@4, Oca@4, Haferwurzel@4, Kerbelrübe@4, Erdbirne@4, Wasabi@3, Rübe@2, Daikon@3, Rote Zwiebel@2, Gemüsezwiebel@3, Lakritzwurzel|Süßholz@3, Spargel@2, Bambussprossen@3
!Tomate|Gurke|Apfel|Brokkoli|Salat|Kohlrabi=Das wächst über der Erde.
""")

q("Nenne eine Blume, die gelb blüht.", "Natur", """
Sonnenblume@0, Löwenzahn|Pusteblume@0, Narzisse|Osterglocke@0, Tulpe@1, Rose|Gelbe Rose@1, Raps@1, Hahnenfuß|Butterblume@1, Sumpfdotterblume@2, Schlüsselblume|Primel@1, Forsythie@1, Ginster@2, Goldregen@2, Krokus@2, Ringelblume@2, Studentenblume|Tagetes@2, Sonnenhut|Rudbeckie@2, Goldrute@2, Johanniskraut@2, Winterling@3, Scharbockskraut@3, Königskerze@2, Rainfarn@3, Nachtkerze@3, Trollblume@3, Gämswurz@4, Arnika@2, Mimose@2, Dahlie@2, Chrysantheme@2, Gerbera@2, Freesie@2, Lilie|Taglilie@2, Iris|Sumpfschwertlilie@3, Stiefmütterchen@2, Hornveilchen@3, Mädchenauge@3, Gelbe Lupine@3, Gelber Fingerhut@4, Kapuzinerkresse@3, Löwenmäulchen@3, Zinnie@3, Begonie@3, Fette Henne@4, Mauerpfeffer@4, Gelbes Windröschen@4, Wiesenbocksbart@4, Gänsefingerkraut@4, Färberkamille@4, Sonnenröschen@4, Goldmohn|Kalifornischer Mohn@3, Gelber Enzian@4, Kürbisblüte@3, Zucchiniblüte@3, Gelbe Seerose|Teichrose@3
!Kornblume|Vergissmeinnicht|Mohn|Lavendel|Veilchen=Diese Blume blüht nicht gelb.
""")

q("Nenne ein Tier mit Streifen.", "Natur", """
Zebra@0, Tiger@0, Biene@1, Wespe@1, Streifenhörnchen@1, Waschbär@1, Dachs@2, Okapi@2, Clownfisch@1, Streifenhyäne@2, Bongo@3, Kudu@3, Numbat@3, Beutelwolf|Tasmanischer Tiger@3, Frischling@2, Stinktier@2, Hummel@2, Kartoffelkäfer@2, Tigerhai@2, Zebrafisch|Zebrabärbling@3, Zebramanguste@3, Korallenschlange@3, Tigerkatze|Getigerte Katze@2, Wespenspinne@3, Zebraspringspinne@4, Tigermücke@3, Seeschlange|Gebänderte Seeschlange@4, Kaiserfisch@3, Doktorfisch@3, Rotfeuerfisch@3, Zebrahai@4, Tigerbarbe|Sumatrabarbe@4, Toyger@4, Tigerschnegel@4, Zebramuräne@4, Lemur|Katta@3, Tiger-Salamander|Tigersalamander@4, Streifenbackenhörnchen@3, Hornisse@3, Schwebfliege@3, Wespenbock@4
!Leopard|Gepard|Jaguar|Dalmatiner|Giraffe|Marienkäfer=Dieses Tier hat Flecken und keine Streifen.
""")

q("Nenne ein Essen mit einer Füllung.", "Essen", """
Ravioli@0, Tortellini@0, Maultaschen@0, Berliner|Krapfen@0, Dumplings|Teigtaschen@1, Empanadas|Empanada@1, Samosa@1, Pierogi@2, Börek@1, Burrito@1, Calzone@1, Croissant|Schokocroissant@1, Windbeutel@2, Gefüllte Paprika@1, Rouladen|Rinderroulade@1, Cannelloni@2, Frühlingsrolle@1, Taco@2, Strudel|Apfelstrudel@2, Germknödel@2, Donut@2, Praline@2, Wan Tan|Wonton@2, Gyoza@2, Manti@3, Pelmeni@2, Cordon bleu@2, Gefüllte Zucchini@3, Gefüllte Tomaten@3, Pastete@3, Pie@3, Arancini@3, Kibbeh@4, Dolma|Gefüllte Weinblätter@3, Onigiri@3, Sushi|Maki@3, Quesadilla@3, Kohlroulade@3, Krautwickel@3, Zwetschgenknödel@3, Marillenknödel@3, Topfenknödel@4, Cannoli@3, Eclair@3, Profiteroles@3, Lava Cake|Schokoküchlein@3, Bao|Baozi@3, Xiaolongbao@4, Momos@3, Khinkali@4, Wareniki@4, Chimichanga@4, Enchilada@3, Pita|Gefüllte Pita@3, Wrap@3, Sandwich@3, Panini@3, Gözleme@3, Spanakopita@4, Kinder Bueno@3, Oreo@3, Kinder Pingui@4, Hanuta@3, Mozartkugel@3, Gefüllte Ente|Gefüllte Gans@3, Gefüllte Champignons@3, Gefüllte Eier|Russische Eier@3, Gefüllte Kartoffel@3, Apfeltasche@2, Plunder|Puddingteilchen@3, Quarktasche@3, Kirschtasche@3, Teigtasche@2, Schlutzkrapfen@4, Crêpe@3, Palatschinken@3, Burek@3
!Pizza|Spaghetti|Schnitzel|Pommes|Salat=Das hat keine Füllung.
""")

q("Nenne eine rote Soße, einen roten Dip oder ein rotes Würzmittel.", "Essen", """
Ketchup|Tomatenketchup@0, Tomatensoße@0, Sriracha@1, Chilisoße|Chilisauce@1, Ajvar@1, Harissa@2, Arrabbiata@2, Salsa@1, BBQ-Soße|Barbecuesoße@2, Paprikasoße@2, Sweet Chili|Sweet-Chili-Soße@2, Tabasco@2, Gochujang@3, Romesco@4, Pizzasoße@2, Marinara@3, Bolognese@2, Preiselbeeren|Preiselbeersoße@2, Cranberrysoße@3, Curryketchup@2, Pesto Rosso|Rotes Pesto@2, Muhammara@4, Sambal Oelek|Sambal@2, Piri-Piri@3, Zigeunersoße@3, Paprikamark@4, Tomatenmark@2, Chili@3, Paprikapulver@2, Cayennepfeffer@3, Erdbeersoße@3, Himbeersoße@3, Salsa Roja@3, Pico de Gallo@3, Enchiladasoße@4, Peri-Peri@3, Rote Currypaste|Rotes Curry@3, Tikka-Masala-Soße@3, Shakshuka-Soße@4, Hot Sauce@3, Buffalo-Soße@3, Chiliöl@3, Sumach@4, Rote Bete Dip@4, Paprikacreme@3, Tomatensalsa@3, Pomodoro|Sugo@2, Ragù@3, Puttanesca@3, Amatriciana@3, Schaschliksoße@3, Samurai-Soße@3, Andalouse@4, Chakalaka@4, Ezme@3, Acılı Ezme@4
!Mayonnaise|Senf|Tzatziki|Guacamole|Hollandaise|Pesto=Diese Soße ist nicht rot.
""")

q("Nenne ein Getränk auf Milchbasis.", "Essen", """
Kakao|Heiße Schokolade@0, Milchshake@0, Latte Macchiato@0, Cappuccino@0, Milchkaffee|Café au Lait@1, Lassi|Mango Lassi@1, Ayran@1, Kefir@1, Chai Latte@1, Bubble Tea|Milk Tea@2, Frappé@2, Buttermilch@1, Bananenmilch@1, Erdbeermilch@1, Schokomilch|Kakaomilch@1, Matcha Latte@2, Goldene Milch|Kurkuma-Latte@3, Flat White@2, Cortado@3, Eiskaffee@1, Iced Latte@2, Thai Tea|Thai-Eistee@3, Teh Tarik@4, Masala Chai@3, Milch@1, Vanillemilch@2, Milchtee@3, Ostfriesentee mit Sahne@4, Wiener Melange|Melange@3, Macchiato@2, Caffè Latte@2, Breve@4, Cafe con Leche@3, Galão@4, Proteinshake@3, Trinkjoghurt@2, Yakult@3, Actimel@3, Dickmilch@4, Molke@3, Doogh@4, Malzmilch|Ovomaltine@3, Nesquik@3
!Cola|Orangensaft|Limonade|Espresso|Tee=Das ist kein Milchgetränk.
""")

q("Nenne eine Süßspeise aus Teig.", "Essen", """
Donut@0, Berliner|Krapfen@0, Croissant@0, Apfelstrudel|Strudel@0, Kekse|Plätzchen@0, Kuchen@0, Zimtschnecke@0, Churros@1, Waffel@1, Pfannkuchen|Eierkuchen@1, Crêpe@1, Windbeutel@1, Eclair@2, Baklava@1, Muffin@1, Hefezopf@1, Dampfnudel@2, Germknödel@1, Kaiserschmarrn@1, Apfeltasche@1, Puddingbrezel|Puddingteilchen@2, Franzbrötchen@2, Quarkbällchen@2, Mutzen@3, Spritzgebäck@2, Pancakes@1, Cookie@1, Buchteln@2, Rohrnudeln@3, Schmalzkuchen@3, Ausgezogene|Auszogne@4, Kniekiachl@4, Schneeballen@3, Spekulatius@2, Lebkuchen@2, Stollen@2, Bienenstich@2, Streuselschnecke@2, Nussschnecke@2, Plunder@2, Blätterteigtasche@2, Schillerlocke@3, Schweineohr|Palmier@2, Cannoli@3, Sfogliatella@3, Profiteroles@3, Pastéis de Nata@3, Beignets@3, Loukoumades@4, Gulab Jamun@4, Jalebi@4, Kanelbulle@3, Cinnamon Roll@2, Brioche@2, Panettone@3, Pandoro@3, Torte@2, Tarte@2, Biskuitrolle@2, Muffins@2, Scones@3, Schokocroissant|Pain au Chocolat@2, Rosinenschnecke@2, Mohnschnecke@3, Mohnstrudel@3, Topfenstrudel@3, Marillenknödel@3, Zwetschgendatschi@3, Quarkstollen@3, Bananenbrot@3, Brownie@2
!Eis|Pudding|Obstsalat|Gummibärchen|Schokolade|Wackelpudding=Das ist nicht aus Teig.
""")

q("Nenne ein gelbes Lebensmittel.", "Essen", """
Banane@0, Zitrone@0, Mais@0, Käse@0, Butter@1, Eigelb|Ei@1, Senf@1, Ananas@1, Gelbe Paprika|Paprika@1, Kurkuma@2, Honig@1, Pommes@1, Vanillepudding@1, Mango@2, Grapefruit@2, Quitte@2, Mirabelle@2, Polenta@2, Nudeln@2, Curry|Currypulver@2, Safran@3, Safranreis@3, Gelbe Zucchini@3, Honigmelone@2, Kartoffel@2, Gelbe Linsen@3, Kichererbsen@3, Gelbe Bete@4, Physalis@3, Sternfrucht|Karambole@3, Pomelo@3, Popcorn@2, Chips@2, Cornflakes@2, Rührei@1, Omelett@2, Pfannkuchen@2, Zitronenkuchen@3, Lemon Curd@3, Couscous@3, Hirse@3, Ingwer@3, Birne@2, Golden Delicious|Gelber Apfel@2, Melone@2, Passionsfrucht@3, Durian@4, Jackfrucht@3, Bananenchips@3, Zitronenlimonade@3, Vanilleeis@2, Gouda@2, Emmentaler@2, Rapsöl|Öl@3, Olivenöl@3, Weizen@3, Hafer@4, Grieß@3, Sauerkraut@4, Spaghetti@2
!Tomate|Gurke|Erdbeere|Brokkoli|Kiwi|Schokolade=Das ist nicht gelb.
""")

q("Nenne ein Gericht, das man kalt isst.", "Essen", """
Salat@0, Eis@0, Gazpacho@1, Sushi@0, Kaltschale@2, Wurstsalat@2, Carpaccio@2, Tiramisu@1, Joghurt@1, Müsli@1, Kartoffelsalat@0, Nudelsalat@0, Vitello tonnato@2, Ceviche@2, Sülze@3, Rote Grütze@2, Pudding@1, Panna Cotta@2, Aufschnitt|Wurstbrot@2, Brotzeit@2, Smoothie Bowl@3, Overnight Oats@3, Tatar@3, Sashimi@2, Caprese@2, Tzatziki@2, Obstsalat@1, Griechischer Salat@1, Caesar Salad@2, Tomate-Mozzarella@2, Eiersalat@2, Thunfischsalat@2, Fleischsalat@2, Heringssalat@2, Matjes@2, Rollmops@2, Räucherlachs@2, Krabbencocktail@3, Shrimpscocktail@3, Gurkensalat@2, Krautsalat|Coleslaw@2, Taboulé@3, Hummus@2, Guacamole@2, Sandwich@1, Wrap@2, Bowl|Poke Bowl@2, Sommerrollen@3, Vichyssoise@4, Ajo Blanco@4, Salmorejo@4, Okroschka@4, Naengmyeon@4, Kalte Gurkensuppe@3, Melonensuppe@4, Wassermelone@2, Götterspeise|Wackelpudding@2, Mousse au Chocolat@2, Cheesecake@2, Frozen Yogurt@2, Sorbet@2, Parfait@3, Semifreddo@3, Roastbeef@4, Antipasti@2, Bruschetta@3, Mezze@3, Quarkspeise@2, Reissalat@2, Linsensalat@3, Bohnensalat@3, Couscoussalat@3, Fischbrötchen@2
!Pizza|Suppe|Schnitzel|Lasagne|Pommes|Döner=Das isst man normalerweise warm.
""")

q("Nenne ein Gericht oder Lebensmittel mit „Käse“ im Namen.", "Essen", """
Käsekuchen@0, Käsespätzle|Kässpätzle@0, Käsefondue@1, Käsebrötchen@1, Käse-Lauch-Suppe@1, Käsestangen@2, Käsekrainer@2, Käsesahnetorte@2, Käsesoße@1, Käsespieße@2, Käsewürfel@2, Käseplatte@2, Käsetoast@2, Schafskäse@2, Leberkäse|Fleischkäse@1, Hüttenkäse@2, Frischkäse@1, Ziegenkäse@2, Schmelzkäse@2, Reibekäse|Geriebener Käse@2, Bergkäse@2, Weichkäse@3, Hartkäse@3, Kräuterkäse@3, Räucherkäse@3, Blauschimmelkäse@3, Handkäse@2, Harzer Käse@3, Mainzer Käse@4, Kochkäse@3, Käseknacker@3, Käsewurst@3, Käsebrot@2, Käsespätzlepfanne@4, Käseomelett@3, Käsenudeln@3, Käseknödel|Kasnocken@3, Kaspressknödel@4, Kasnudeln@3, Käsesuppe@2, Käsesalat@3, Käsestulle@3, Käseigel@3, Käsetorte@3, Käseschnitte@3, Käsesemmel@3, Käseschnitzel@3, Käsestrudel@4, Käsekracker@3, Käsechips@3, Käsebällchen@3, Käsewaffeln@3, Cheddar-Käse@3, Philadelphia-Käse@4, Kässuppe@4, Quarkkäsekuchen@4, Käse-Sahne-Torte@3, Käsespätzleauflauf@4
!Pizza|Lasagne|Raclette|Fondue|Mozzarella=Hier steckt kein „Käse“ im Namen.
!Cheeseburger|Cheesecake|Mac and Cheese|Grilled Cheese=Hier steckt das englische „Cheese“ und nicht „Käse“ im Namen.
""")

q("Nenne ein Lebensmittel, das mit „P“ beginnt.", "Essen", """
Pizza@0, Pommes@0, Paprika@0, Pfirsich@0, Pflaume@1, Petersilie@1, Pilz@1, Pasta@1, Pudding@1, Pfeffer@1, Pistazie@1, Popcorn@1, Pfannkuchen@1, Pancakes@2, Pommes frites@2, Praline@2, Pastinake@2, Porree@2, Papaya@2, Passionsfrucht@2, Physalis@2, Pinienkerne@2, Pellkartoffeln@2, Penne@2, Parmesan@2, Pesto@2, Pumpernickel@2, Panna Cotta@2, Paella@2, Pita@2, Pfifferling@2, Preiselbeere@2, Pekannuss@3, Pampelmuse@3, Pomelo@3, Portulak@3, Pute@2, Putenbrust@2, Pastrami@3, Prosciutto@3, Pancetta@3, Pastete@3, Paniermehl@3, Puderzucker@2, Pflanzenöl@3, Pinkel@4, Polenta@2, Pumpkin|Pumpkin Spice@4, Palatschinken@3, Panettone@3, Pide@3, Pfefferkuchen@3, Pfeffernüsse@3, Printen@3, Pistazieneis@3, Ponzu@4, Pak Choi@3, Pfirsichkompott@4, Pizzabrötchen@3, Pizzateig@3, Pfälzer Saumagen@4, Pökelfleisch@4, Pfannengemüse@3, Pumpkin Pie@4, Pecorino@3, Provolone@4, Profiteroles@3, Paprikachips@3, Pringles@3, Prinzenrolle@3, Paranuss@3, Patisson@4, Pastasoße@3, Pökelsalz@4, Plätzchen@2, Pfirsichsaft@3, Pomeranze@4
!Brot|Apfel|Banane|Käse|Nudeln|Wurst=Das beginnt nicht mit „P“.
""")

q("Nenne ein Lebensmittel, das sauer schmeckt.", "Essen", """
Zitrone@0, Limette@0, Essig@0, Gewürzgurke|Saure Gurke|Essiggurke@0, Sauerkraut@1, Joghurt@1, Grapefruit@1, Rhabarber@1, Johannisbeere@1, Sauerkirsche@1, Stachelbeere@2, Saure Zungen|Saure Gummis@1, Sauerteigbrot@2, Kefir@2, Buttermilch@2, Kimchi@2, Kapern@3, Preiselbeere@2, Cranberry@2, Tamarinde@3, Granny Smith|Saurer Apfel@1, Zitronensaft@1, Sauerampfer@3, Sumach@4, Mixed Pickles@3, Sauerrahm|Saure Sahne@2, Dickmilch@3, Kombucha@3, Sauerbraten@3, Brause|Brausepulver@2, Kiwi@2, Ananas@3, Orange@3, Mandarine@3, Holunderbeeren@3, Schlehe@3, Hagebutte@3, Berberitze@4, Sanddorn@3, Aronia@3, Quitte@3, Zitronensäure@3, Saure Drops@3, Center Shock@3, Warheads@3, Sauerkrautsaft@4, Eingelegte Zwiebeln|Silberzwiebeln@3, Ayran@3, Quark@3, Bitter Lemon@3, Weinessig|Balsamico@2, Apfelessig@2, Rhabarberschorle@3, Zitronenlimonade@3, Lemon Curd@3
!Zucker|Honig|Schokolade|Banane|Gummibärchen|Marmelade=Das schmeckt süß und nicht sauer.
""")

q("Nenne ein grünes Obst oder Gemüse.", "Essen", """
Gurke@0, Brokkoli@0, Salat|Kopfsalat@0, Erbsen@0, Spinat@0, Kiwi@0, Apfel|Grüner Apfel|Granny Smith@0, Zucchini@1, Grüne Bohnen|Bohnen@1, Avocado@1, Limette@1, Paprika|Grüne Paprika@1, Rosenkohl@1, Lauch|Porree@1, Kohlrabi@2, Grünkohl@1, Wirsing@2, Spargel|Grüner Spargel@1, Stangensellerie|Staudensellerie@2, Weintraube|Grüne Weintraube@1, Birne@2, Stachelbeere@2, Edamame@3, Okra@3, Artischocke@2, Erbsenschoten|Zuckerschoten@2, Fenchel@3, Mangold@2, Pak Choi@3, Rucola@2, Feldsalat@2, Chinakohl@3, Weißkohl@3, Spitzkohl@3, Frühlingszwiebel@2, Schnittlauch@2, Petersilie@2, Basilikum@2, Kresse@3, Oliven|Grüne Oliven@2, Peperoni@3, Jalapeño@3, Chili|Grüne Chili@3, Pistazie@3, Galiamelone@3, Wassermelone@3, Reneklode@3, Kaktusfeige@4, Guave@3, Cherimoya@4, Kochbanane@4, Romanesco@3, Brokkolini@4, Bok Choy@4, Endivie@3, Eisbergsalat@2, Römersalat@2, Bärlauch@3, Wasabi@4, Grüne Tomate@4, Kaffirlimette@4, Pomelo@4, Kiwano@4
!Tomate|Karotte|Banane|Erdbeere|Aubergine=Das ist nicht grün.
""")
