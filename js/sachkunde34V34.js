// js/sachkunde34V34.js
// QuestAcademy v3.4 – Etappe 2: Vollständiger Aufgaben-Ausbau für Sachunterricht Klasse 3 & 4
// Längen-ausbalancierte Forscher-, Transfer- und Rechenfragen zu allen 8 Welten (phy_3_1..phy_3_4 & phy_4_1..phy_4_4)

import { makeQ, pick, randInt, assembleHybridDeck } from './questionEngineV3.js';

/* ============================================================================
   SACHUNTERRICHT KLASSE 3 (phy_3_1 bis phy_3_4)
   ============================================================================ */

// ---------------- WELT 3.1: WASSERKREISLAUF & AUFTRIEB ----------------
const PHY_3_1_STATICS = [
  makeQ('💧 Worin unterscheidet sich das „Verdunsten“ einer Pfütze vom „Sieden (Kochen)“ im Wasserkocher?',
    '💨 Verdunsten geschieht langsam an der Oberfläche schon unter 100 °C; beim Sieden sprudeln bei 100 °C überall Dampfblasen',
    ['❄️ Verdunsten passiert nur unter 0 °C; beim Sieden kühlt das Wasser bis zum Gefrierpunkt ab',
     '🫧 Beim Verdunsten kocht jede Pfütze mit 100 °C; beim Sieden entsteht überhaupt kein Wasserdampf',
     '🪨 Beim Sieden verwandelt sich flüssiges Wasser in Kalkstein; beim Verdunsten bleibt alles flüssig'],
    'Beobachte nasse Wäsche auf der Leine bei 20 °C im Vergleich zum brodelnden Kochtopf!',
    'Wasser verdunstet schon bei normalen Temperaturen an der Oberfläche, siedet aber erst bei ca. 100 °C im gesamten Gefäß.'),
  makeQ('🪟 Warum beschlägt ein kühler Badezimmerspiegel beim heißen Duschen mit feinen flüssigen Wassertröpfchen?',
    '💧 Unsichtbarer warmer Wasserdampf kühlt am kalten Spiegelglas ab und kondensiert zu flüssigem Wasser',
    ['🚿 Duschwasser spritzt unsichtbar durch geschlossene Wände direkt auf die trockene Spiegelfläche',
     '🪟 Das feste Spiegelglas schwitzt bei Hitze gespeichertes Wasser aus seinem Inneren nach außen',
     '🌬️ Kalte Luft von draußen drückt Regenwasser durch den geschlossenen Fensterrahmen ins Bad'],
    'Wie heißt die Rückverwandlung von gasförmigem Wasserdampf in flüssige Tröpfchen?',
    'Trifft feuchtwarme Luft auf eine kühle Fläche, kondensiert der unsichtbare Wasserdampf zu feinen Wassertropfen.'),
  makeQ('☀️ Welche Energiequelle hält den natürlichen Wasserkreislauf der Erde Tag für Tag in Bewegung?',
    '☀️ Die Wärmestrahlung der Sonne erwärmt Meere, Flüsse und Böden und lässt Wasser verdunsten',
    ['🌙 Das helle Nachtlicht des Vollmondes zieht die Regentropfen aus den Ozeanen in die Wolken',
     '🚢 Die großen Schiffsschrauben auf den Weltmeeren wirbeln das Salzwasser bis in den Himmel',
     '🏭 Elektrische Pumpen der städtischen Wasserwerke drücken den Regen täglich hoch in die Luft'],
    'Ohne Erwärmung gäbe es kaum Verdunstung und keine Wolkenbildung!',
    'Die Sonne liefert die Wärmeenergie für die Verdunstung; aufsteigende feuchte Luft kühlt ab, bildet Wolken und regnet ab.'),
  makeQ('🪨 Wie entsteht tief im Erdboden sauberes Grundwasser – und warum läuft es nicht unendlich tief weiter nach unten?',
    '🌧️ Regenwasser versickert filternd durch Sand und Kies und staut sich über einer dichten Tonschicht',
    ['🌊 Salziges Meerwasser strömt ungefiltert durch große Tunnel direkt unter jeden einzelnen Wald',
     '🧊 Unter jeder Wiese liegt seit Millionen Jahren ein unterirdischer Gletscher, der langsam taut',
     '🚰 Städtische Klärwerke pumpen fertiges Trinkwasser als Vorrat unter alle Felder und Gärten'],
    'Sand und Kies lassen Wasser durch und filtern es – fetter Ton oder Fels stoppt das Versickern!',
    'Bodenschichten aus Sand und Kies reinigen das Sickerwasser mechanisch; über wasserundurchlässigem Ton sammelt sich Grundwasser.'),
  makeQ('🚢 Warum schwimmt ein tonnenschweres Frachtschiff aus Stahl, während eine kleine massive Stahlkugel sofort untergeht?',
    '🛶 Durch seine große, innen hohle Rumpfform verdrängt das Schiff sehr viel Wasser und erfährt starken Auftrieb',
    ['🪶 Im Schiffbau wird ein geheimer Spezialstahl verwendet, der auf der Waage leichter als Luft ist',
     '🧲 Der Meeresboden stößt große Stahlplatten magnetisch ab, zieht kleine Kugeln aber nach unten',
     '⚙️ Ein Stahlschiff bleibt nur über Wasser, solange sein Dieselmotor ununterbrochen vorwärts fährt'],
    'Entscheidend für die Auftriebskraft ist das gesamte verdrängte Wasservolumen unter der Wasserlinie!',
    'Der luftgefüllte Schiffsrumpf verdrängt so viel Wasser, dass die Auftriebskraft das gesamte Schiffsgewicht trägt.'),
  makeQ('🥚 Ein frisches Ei sinkt in Leitungswasser zu Boden. Warum steigt es auf und schwimmt, wenn man viel Salz im Wasser auflöst?',
    '🧂 Salzwasser besitzt eine höhere Dichte als Süßwasser und erzeugt dadurch eine größere Auftriebskraft',
    ['🪨 Das gelöste Kochsalz frisst die Hälfte des Eigewichts durch die geschlossene Kalkschale weg',
     '🔥 Beim Umrühren von Salz erhitzt sich das Wasser auf 95 °C und treibt das Ei mit Dampfblasen hoch',
     '🧲 Salzkristalle laden das Wasser magnetisch auf und stoßen weiße Eierschalen kräftig nach oben'],
    'Aus genau diesem Grund trägt dich auch Meerwasser beim Baden leichter als ein Binnensee!',
    'Je dichter („schwerer pro Liter“) eine Flüssigkeit ist, desto stärker ist der Auftrieb für eingetauchte Körper.'),
  makeQ('🏭 Welche Aufgabe haben ein „Wasserwerk“ und ein „Klärwerk“ im Wasserkreislauf einer Stadt?',
    '🚰 Das Wasserwerk bereitet Grund-/Uferwasser zu Trinkwasser auf; das Klärwerk reinigt schmutziges Abwasser',
    ['🔄 Das Klärwerk liefert frisches Trinkwasser; das Wasserwerk kippt Abwasser ungefiltert in den Bach',
     '🧂 Beide Werke mischen Meersalz ins Leitungswasser, damit die Rohre im Winter nicht zufrieren',
     '🔥 Beide Werke verdampfen das gesamte Stadtwasser zu künstlichen Regenwolken über dem Rathaus'],
    'Eines steht VOR deinem Wasserhahn, das andere HINTER deinem Abfluss!',
    'Frischwasser kommt kontrolliert aus dem Wasserwerk ins Haus; Abwasser läuft durch die Kanalisation zur Reinigung ins Klärwerk.'),
  makeQ('👕 Unter welchen Bedingungen trocknet nasse Wäsche auf der Leine draußen am schnellsten?',
    '☀️🌬️ Breit aufgehängt bei warmem Sonnenschein und trockenem, wehendem Wind',
    ['📦🌑 Eng zusammengeknüllt in einem kühlen, feuchten Kellerraum ohne jeden Luftzug',
     '🌫️🌧️ Draußen bei dichtem Herbstnebel und Nieselregen nahe null Grad Celsius',
     '🛍️🔒 Luftdicht eingewickelt in einer zugeknoteten Plastiktüte im Kleiderschrank'],
    'Drei Helfer beschleunigen die Verdunstung: Wärme, große Oberfläche und bewegte Luft!',
    'Wärme liefert Energie, breites Aufhängen vergrößert die Fläche und Wind trägt die feuchte Luftschicht rasch fort.'),
  makeQ('⚡ Wie wandelt ein Wasserkraftwerk an einer Staumauer die Kraft des Wassers in elektrischen Strom um?',
    '🌊 Strömendes Wasser treibt ein Turbinenrad an, das einen Generator (wie einen großen Dynamo) dreht',
    ['🔥 Das Flusswasser wird in großen Kesseln verbrannt, bis elektrische Funken in die Kabel springen',
     '☀️ Solarzellen unter Wasser fangen das blaue Leuchten der Wellen auf und speichern es in Rohren',
     '🧲 Magnete ziehen das eiskalte Flusswasser direkt als flüssigen Strom durch die Überlandleitungen'],
    'Denke an die Weiterentwicklung des alten Mühlrads am Bach!',
    'Die Bewegungsenergie des Wassers dreht die Turbine; der angeschlossene Generator erzeugt daraus elektrischen Strom.'),
  makeQ('🫧 Warum können leichte Wasserläufer-Insekten über den Teich flitzen, ohne einzusinken – und was macht ein Tropfen Spülmittel damit?',
    '🫧 Die gespannte „Wasserhaut“ (Oberflächenspannung) trägt sie; Spülmittel zerstört diese Spannung sofort',
    ['🧊 Auf jedem Teich schwimmt auch im Sommer eine dünne Eisschicht, die durch Spülmittel auftaut',
     '🪶 Wasserläufer schweben einen Zentimeter in der Luft und berühren das Wasser überhaupt nicht',
     '🧂 Spülmittel macht die Wasseroberfläche steinhart, sodass selbst Kieselsteine oben liegen bleiben'],
    'Erinnere dich an den Büroklammer-Versuch auf der Wasseroberfläche!',
    'An der Oberfläche ziehen sich Wasserteilchen zu einer tragfähigen Haut zusammen; Seife/Spülmittel setzt diese Oberflächenspannung stark herab.'),
  makeQ('🫗 Was beobachtest du an einer halb vollen Gießkanne, wenn du den Wasserspiegel im Bauch der Kanne mit dem im schmalen Ausgießrohr vergleichst?',
    '🟰 In beiden verbundenen Teilen steht das ruhende Wasser exakt auf derselben Höhe',
    ['⬆️ Im dünnen Ausgießrohr klettert das Wasser von allein bis ganz oben an die Spitze',
     '⬇️ Im schmalen Ausgießrohr bleibt gar kein Wasser, solange man die Kanne gerade abstellt',
     '🔄 Das Wasser schwappt ohne Anstoßen dauerhaft zwischen Kanne und Rohr hin und her'],
    'Man nennt dieses Prinzip in der Sachkunde und Physik „verbundene Gefäße“!',
    'In offenen, unten verbundenen Gefäßen gleicht sich der Wasserstand überall auf exakt dieselbe Höhe aus.'),
  makeQ('🚫 Warum dürfen Farbreste, Speiseöl, Medikamente oder Feuchttücher niemals in die Toilette gespült werden?',
    '⚠️ Feuchttücher verstopfen Abwasserpumpen, und Chemikalien/Öl schädigen die Reinigungsbakterien im Klärwerk',
    ['🧊 Speiseöl lässt die eisernen Kanalrohre unter der Straße im Sommer sofort zufrieren',
     '🎈 Medikamente machen das Abwasser leichter als Luft, sodass Gullydeckel nach oben schweben',
     '🔊 Farbreste färben nur die Regenwolken am Himmel bunt, schaden dem Wasser aber nicht'],
    'Im Klärwerk leisten lebende Mikroorganismen die biologische Wasserreinigung!',
    'Schadstoffe gefährden Gewässer und Klärbakterien; reißfeste Feuchttücher lösen sich anders als Toilettenpapier nicht im Wasser auf.')
];

const PHY_3_1_GENS = [
  (rng, idx) => {
    const stations = [
      { step: 'Flüssiges Meer- und Seewasser erwärmt sich in der Sonne und steigt unsichtbar in die Luft auf', name: '💨 Verdunstung', w1: '🌧️ Niederschlag', w2: '🪨 Versickerung', w3: '💧 Kondensation' },
      { step: 'Aufgestiegener Wasserdampf kühlt in großen Höhen ab und bildet feine Wolkentröpfchen', name: '💧 Kondensation (Wolkenbildung)', w1: '💨 Verdunstung', w2: '🪨 Versickerung', w3: '🌊 Grundwasserstau' },
      { step: 'Groß gewordene Tropfen oder Eiskristalle fallen als Regen, Schnee oder Hagel zur Erde', name: '🌧️ Niederschlag', w1: '💨 Verdunstung', w2: '💧 Kondensation', w3: '🚰 Trinkwasserpumpwerk' },
      { step: 'Regenwasser dringt durch Waldboden, Sand und Kies bis zur wasserundurchlässigen Tonschicht ein', name: '🪨 Versickerung zum Grundwasser', w1: '💨 Verdunstung am Meer', w2: '☁️ Wolkenbildung in der Höhe', w3: '🫧 Sieden bei 100 °C' },
      { step: 'Quellen speisen Bäche und Flüsse, die das Wasser wieder Richtung Meer transportieren', name: '🌊 Oberirdischer Rückfluss ins Meer', w1: '❄️ Reifbildung am Fenster', w2: '💧 Kondensation am Spiegel', w3: '🔥 Verdampfen im Kocher' },
      { step: 'Bäume nehmen über Wurzeln Wasser auf und geben es über ihre Blätter wieder an die Luft ab', name: '🍃 Pflanzliche Verdunstung (Transpiration)', w1: '🪨 Versickerung durch Lehm', w2: '🧊 Gefrieren von Grundwasser', w3: '🏭 Abwasserreinigung' }
    ];
    const s = stations[idx % stations.length];
    return makeQ(
      `Wasserkreislauf verstehen (${idx}): Welcher Fachbegriff beschreibt „${s.step}“?`,
      s.name, [s.w1, s.w2, s.w3],
      'Denke an den großen Kreislauf: Verdunstung → Kondensation → Niederschlag → Versickerung/Abfluss!',
      `Dieser Abschnitt im Wasserkreislauf heißt: ${s.name}.`
    );
  },
  (rng, idx) => {
    const startMl = pick(rng, [200, 250, 300, 400, 500]);
    const riseMl = pick(rng, [30, 45, 60, 75, 90, 120]);
    const endMl = startMl + riseMl;
    const askVol = idx % 2 === 0;
    return askVol
      ? makeQ(
          `Verdrängungs-Versuch (${idx}): Im Messbecher stehen ${startMl} ml Wasser. Du tauchst einen Stein ganz unter und der Pegel steigt auf ${endMl} ml. Wie viel Wasser verdrängt der Stein?`,
          `${riseMl} ml`, [`${endMl} ml`, `${startMl - riseMl} ml`, `${startMl + endMl} ml`],
          `Ziehe den Anfangsstand (${startMl} ml) vom neuen Wasserstand (${endMl} ml) ab!`,
          `${endMl} ml − ${startMl} ml = ${riseMl} ml verdrängtes Wasservolumen (genauso groß ist der Stein).`
        )
      : makeQ(
          `Verdrängungs-Versuch (${idx}): In einem Messzylinder sind ${startMl} ml Wasser. Du versenkst einen Körper, der genau ${riseMl} ml Wasser verdrängt. Bis zu welcher Marke steigt das Wasser?`,
          `Auf ${endMl} ml`, [`Auf ${startMl - riseMl} ml`, `Es bleibt bei ${startMl} ml`, `Auf ${endMl + 100} ml`],
          `Addiere das verdrängte Volumen (${riseMl} ml) zum Startvolumen (${startMl} ml)!`,
          `Das verdrängte Wasser weicht nach oben aus: ${startMl} ml + ${riseMl} ml = ${endMl} ml.`
        );
  },
  (rng, idx) => {
    const filterLayers = [
      { q: 'Welche Aufgabe hat der grobe Rechen (Gitter) gleich am Eingang eines Klärwerks?', a: '🪵 Er fängt groben Müll wie Äste, Lappen und Plastikteile mechanisch ab', w1: '🦠 Er frisst gelöste Seifenreste mit unsichtbaren Bakterien auf', w2: '🧂 Er fügt dem Wasser Mineralsalze für den Geschmack hinzu', w3: '🔥 Er erhitzt das Abwasser bis zum sprudelnden Kochen' },
      { q: 'Was erledigen die Milliarden nützlichen Mikroorganismen (Bakterien) im Belebungsbecken des Klärwerks?', a: '🦠 Sie bauen gelöste biologische Schmutzstoffe im belüfteten Wasser ab', w1: '🪨 Sie verwandeln alte Plastikflaschen in feinen weißen Strandsand', w2: '🧊 Sie kühlen das gereinigte Wasser auf minus zehn Grad herunter', w3: '🧲 Sie ziehen eiserne Fahrräder magnetisch aus dem Becken' },
      { q: 'Warum darf man trübes Teichwasser, das man selbst durch Kies und Sand klar gefiltert hat, trotzdem NICHT trinken?', a: '🔬 Winzige Krankheitserreger und gelöste Schadstoffe passen durch Sandporen hindurch', w1: '🧂 Der feine Quarzsand verwandelt Süßwasser sofort in scharfes Meerwasser', w2: '🧊 Gefiltertes Wasser gefriert im Magen augenblicklich zu Eiskristallen', w3: '🫧 Durch den Sand verliert das Wasser seine gesamte Flüssigkeit' },
      { q: 'Wie sparst du im Alltag zu Hause besonders wirksam sauberes Trinkwasser und Energie?', a: '🚿 Kurz duschen statt Vollbad nehmen und beim Einseifen/Zähneputzen Wasser abstellen', w1: '🚰 Den Wasserhahn beim Händeeinseifen und Zähneputzen voll durchlaufen lassen', w2: '🧺 Die Waschmaschine für jede einzelne Socke extra einschalten', w3: '🌱 Den Garten im Hochsommer mittags mit heißem Trinkwasser fluten' }
    ];
    const f = filterLayers[idx % filterLayers.length];
    return makeQ(`Wasserwerk & Klärwerk (${idx}): ${f.q}`, f.a, [f.w1, f.w2, f.w3], 'Denke an mechanische Siebung, biologische Reinigung und sorgsamen Trinkwasserschutz!', f.a);
  }
];

// ---------------- WELT 3.2: FEUER, WÄRME & THERMOMETER ----------------
const PHY_3_2_STATICS = [
  makeQ('🔺 Welche drei Bedingungen bilden das „Verbrennungsdreieck“ – fehlt auch nur eine, geht jedes Feuer aus?',
    '🔺 Brennbarer Stoff + Sauerstoff (Luft) + ausreichende Zündtemperatur',
    ['🔺 Brennbarer Stoff + flüssiges Wasser + kräftiger kalter Gegenwind',
     '🔺 Fester Stein + Kohlenstoffdioxid + helles Licht einer Taschenlampe',
     '🔺 Trockenes Holz + feiner Quarzsand + Temperatur unter null Grad'],
    'Überlege, wie Ersticken (Decke) und Kühlen (Wasser) ein Feuer löschen!',
    'Feuer braucht gleichzeitig Brennstoff, Sauerstoff und Zündwärme. Entzieht man eine Ecke, erlischt die Verbrennung.'),
  makeQ('🕯️ Was brennt an einer leuchtenden Wachskerze eigentlich wirklich mit gelber Flamme?',
    '💨 Der am heißen Docht aufsteigende, gasförmige Wachsdampf verbrennt mit Luftsauerstoff',
    ['🧊 Das feste, kalte Wachs ganz unten am Boden des Teelichts brennt zuerst',
     '🪢 Ausschließlich der trockene Baumwollfaden brennt, das Wachs kühlt ihn nur ab',
     '💧 Flüssiges Wasser im Wachs verwandelt sich in gelbes elektrisches Licht'],
    'Deshalb lässt sich der weiße Rauchfaden einer frisch ausgepusteten Kerze mit einem Streichholz aus kurzem Abstand wieder entzünden!',
    'Wachs schmilzt, steigt flüssig im Docht hoch, verdampft in der Hitze – und dieser Wachsdampf brennt.'),
  makeQ('🫙 Warum erlischt ein brennendes Teelicht nach wenigen Sekunden, wenn du ein feuerfestes Glas luftdicht darüberstülpst?',
    '💨 Der eingeschlossene Sauerstoff ist verbraucht und es entsteht erstickendes Kohlenstoffdioxid',
    ['❄️ Unter dem Glas kühlt die Luft schlagartig unter den Gefrierpunkt ab',
     '🕯️ Das gesamte Wachs im Metallschälchen ist nach drei Sekunden restlos leer',
     '💨 Der Luftzug unter dem geschlossenen Glas bläst die Flamme kräftig aus'],
    'Welche Ecke des Verbrennungsdreiecks geht unter dem geschlossenen Glas zur Neige?',
    'Ohne Nachschub an frischem Luftsauerstoff erstickt die Kerzenflamme von selbst.'),
  makeQ('📞 Welche Notrufnummer erreichst du in ganz Europa kostenlos bei Feuer oder Unfall – und welche 5 W-Infos nennst du?',
    '🚒 112 – WO ist es? WAS ist passiert? WIE VIELE Verletzte? WER ruft an? WARTEN auf Rückfragen!',
    ['🚓 11880 – WANN habe ich Schule? WIE heißt mein Lehrer? WELCHES Wetter ist draußen?',
     '🚑 999 – Nur laut „Hilfe, es brennt!“ ins Telefon rufen und sofort wieder auflegen',
     '🚒 110 – Zuerst alle Spielsachen aufzählen und erst am Ende die Stadt verraten'],
    'Besonders wichtig: Erst die genaue Adresse (WO?) nennen und am Ende NICHT sofort auflegen!',
    'Notruf 112 verbindet direkt mit der Feuerwehr-/Rettungsleitstelle; die W-Fragen sichern schnelle, gezielte Hilfe.'),
  makeQ('🍳 Warum darf brennendes Öl oder Fett in einer Pfanne NIEMALS mit Wasser gelöscht werden?',
    '💥 Wasser verdampft im ~300 °C heißen Fett schlagartig und reißt brennendes Öl als riesige Fettexplosion hoch!',
    ['🧊 Kaltes Wasser lässt das heiße Bratfett zu einem unlösbaren Steinblock am Herd festfrieren',
     '🧽 Wasser wäscht nur die Beschichtung der Pfanne ab, löscht die Flamme aber ganz sanft',
     '💨 Aus Wasser und Speiseöl entsteht harmlose Seifenlauge ohne jede Rauchentwicklung'],
    'Aus 1 Liter Wasser entstehen schlagartig rund 1.700 Liter Wasserdampf! Wie erstickt man die Pfanne stattdessen?',
    'Einen Fettbrand erstickt man durch vorsichtiges Auflegen eines passenden Topfdeckels oder einer Löschdecke (Herd ausschalten!).'),
  makeQ('🚪 Wie verhältst du dich richtig, wenn in der Schule der Feueralarm schrillt?',
    '🚶 Ruhig Sachen liegen lassen, Fenster schließen und geschlossen mit der Lehrkraft über die Treppe zum Sammelplatz gehen',
    ['🛗 Schnell den Aufzug nehmen und vorher noch alle Bücher und Jacken ordentlich einpacken',
     '🙈 Im Klassenschrank verstecken, damit der Rauch einen im Zimmer nicht finden kann',
     '🏃 Allein ohne Abmeldung nach Hause rennen, statt mit zum Sammelplatz zu kommen'],
    'Warum muss die Klasse am Sammelplatz unbedingt vollzählig durchgezählt werden?',
    'Geordnetes Verlassen ohne Gepäck und ohne Aufzug rettet Leben; am Sammelplatz wird sofort geprüft, ob niemand fehlt.'),
  makeQ('🌫️ Warum ist der Rauch bei einem Zimmerbrand meist noch gefährlicher als die Flammen selbst – und wie bewegt man sich hinaus?',
    '⬇️ Brandrauch enthält giftige Gase und steigt nach oben; man hält sich tief am Boden, wo noch klarere Luft ist',
    ['⬆️ Brandrauch sinkt wie Blei auf den Fußboden; man muss auf Stühle klettern, um oben zu atmen',
     '🌸 Brandrauch kitzelt nur leicht in der Nase, ist aber zum Einatmen völlig ungefährlich',
     '🔦 Mit einer starken Taschenlampe löst sich dichter schwarzer Rauch sofort in frische Luft auf'],
    'Heiße Gase dehnen sich aus und sammeln sich immer zuerst unter der Zimmerdecke!',
    'Schon wenige Atemzüge Brandrauch sind hochgiftig. Gebückt oder kriechend am Boden entkommt man unter der Rauchschicht.'),
  makeQ('🚨 Warum sind Rauchwarnmelder an der Schlafzimmer- und Flurdecke gesetzlich vorgeschrieben und lebensrettend?',
    '😴 Im Schlaf funktioniert unser Geruchssinn nicht – der laute Alarmton weckt uns rechtzeitig vor Rauchvergiftung',
    ['🚿 Der kleine Melder an der Decke löscht jeden Hausbrand automatisch mit einem eingebauten Wasserschlauch',
     '🌡️ Er schaltet im Winter die Heizung ein, sobald es im Kinderzimmer unter zwanzig Grad kühl wird',
     '🌬️ Ein kleiner Ventilator im Melder saugt sämtlichen Rauch auf und bläst ihn zum Fenster hinaus'],
    'Schlafende Menschen wachen von Brandgeruch allein nicht auf, wohl aber von einem 85 Dezibel lauten Warnton!',
    'Rauchwarnmelder schlagen schon bei ersten Rauchschwaden Alarm und verschaffen wertvolle Zeit zur Flucht.'),
  makeQ('🌡️ Auf welchem Prinzip beruht ein Flüssigkeitsthermometer – und wie liest man es fehlerfrei ab?',
    '👁️ Die Flüssigkeit dehnt sich bei Wärme aus; man liest waagerecht auf Augenhöhe ab, ohne unten die Kugel zu wärmen',
    ['✊ Man umschließt die untere Glaskugel fest mit der warmen Faust und blickt schräg von oben darauf',
     '🧲 Ein Magnet im oberen Glasende zieht die rote Säule bei Sonnenschein nach oben',
     '💨 Man pustet kräftig von oben auf das Glas, damit die Skala genauer anzeigt'],
    'Deine Hand hat ca. 37 °C und würde die Messung an der Vorratskugel sofort verfälschen!',
    'Volumenausdehnung lässt die Säule steigen; waagerechtes Ablesen ohne Berühren des Vorratsgefäßes verhindert Messfehler.'),
  makeQ('🧊🔥 Welche zwei Fixpunkte von reinem Wasser legte Anders Celsius auf seiner Temperaturskala fest?',
    '🌡️ 0 °C für schmelzendes Eis / gefrierendes Wasser und 100 °C für siedendes (kochendes) Wasser',
    ['🌡️ 0 °C für den kältesten Wintertag und 100 °C für die normale menschliche Körpertemperatur',
     '🌡️ −100 °C für Eiswürfel aus dem Tiefkühlfach und +50 °C für kochendes Teewasser',
     '🌡️ 0 °C für Zimmertemperatur und 100 °C für die Flamme einer Wachskerze'],
    'Gesunde Körpertemperatur liegt übrigens bei ca. 37 °C, angenehme Zimmertemperatur bei ca. 20 °C!',
    'Zwischen dem Gefrier-/Schmelzpunkt (0 °C) und dem Siedepunkt (100 °C) von Wasser teilte Celsius die Skala in 100 gleiche Grade.'),
  makeQ('🔥 Warum zündet man ein Lagerfeuer mit feinen Holzspänen statt direkt mit einem dicken Baumstamm und einem einzigen Streichholz an?',
    '🪵 Dünne Späne erreichen viel schneller ihre Zündtemperatur und bieten dem Luftsauerstoff viel Oberfläche',
    ['🌳 Dickes Eichenholz ist grundsätzlich unbrennbar wie Stein und fängt niemals Feuer',
     '💧 In dünnen trockenen Holzspänen steckt flüssiges Benzin, in dicken Ästen dagegen nur Eis',
     '🌬️ Ein dicker Stamm verbraucht überhaupt keinen Sauerstoff, braucht aber blaues Licht'],
    'Die Wärme eines einzelnen Streichholzes verteilt sich im dicken Stamm sofort, erhitzt einen dünnen Span aber über die Zündtemperatur!',
    'Kleine Späne erhitzen sich rasch bis zur Zündtemperatur und liefern danach genug Wärme, um dickere Holzscheite zu entzünden.'),
  makeQ('⚡ Ein defekter Toaster sprüht Funken und schmort! Was muss ein Erwachsener ZUERST tun, bevor gelöscht wird?',
    '🔌 Sofort den Netzstecker ziehen oder die Sicherung ausschalten (niemals Wasser in unter Strom stehende Geräte!)',
    ['🪣 Sofort mit einem Metalleimer Leitungswasser mitten in den eingesteckten Toaster schütten',
     '🌬️ Den Toaster am heißen Metallgehäuse festhalten und kräftig von oben hineinpusten',
     '🧥 Ein trockenes Geschirrtuch aus Baumwolle direkt auf die glühenden Heizdrähte legen'],
    'Leitungswasser leitet elektrischen Strom – Lebensgefahr durch Stromschlag!',
    'Bei Elektrobränden zuerst stromlos machen (Stecker/Sicherung), niemals mit Wasser in spannungsführende Geräte löschen.')
];

const PHY_3_2_GENS = [
  (rng, idx) => {
    const actions = [
      { act: '🚒 Die Feuerwehr kühlt brennendes Holz mit einem kräftigen Wasserstrahl stark herunter', corner: '🌡️ Zündtemperatur unterschreiten (Kühlen)', w1: '🪵 Brennbaren Stoff vorab wegräumen', w2: '💨 Luftsauerstoff mit einem Deckel aussperren', w3: '⚡ Neue Zündfunken hinzufügen' },
      { act: '🛡️ Eine Löschdecke wird dicht über einen brennenden Papierkorb oder Fettbrand gelegt', corner: '💨 Sauerstoffzufuhr abschneiden (Ersticken)', w1: '🌡️ Mit eiskaltem Wasser herunterkühlen', w2: '🪵 Eine breite Schneise im Wald schlagen', w3: '🌬️ Frischen Sauerstoff zufächeln' },
      { act: '🌲 Waldarbeiter räumen bei einem Waldbrand einen breiten Streifen von Holz und Gestrüpp frei', corner: '🪵 Brennbaren Stoff entfernen (Nahrung entziehen)', w1: '💨 Den gesamten Wald luftdicht zudecken', w2: '🧊 Den Himmel auf minus zehn Grad kühlen', w3: '🔥 Zusätzliches Reisig aufschichten' },
      { act: '🕯️ Du setzt die Metallkappe eines Kerzenlöschers dicht über die kleine Kerzenflamme', corner: '💨 Sauerstoffzufuhr unterbrechen (Ersticken)', w1: '🪣 Den Tisch mit zehn Litern Wasser fluten', w2: '🪵 Das Wachs vorher aus dem Zimmer tragen', w3: '☀️ Die Zündtemperatur verdoppeln' },
      { act: '🧯 Ein CO₂-Feuerlöscher verdrängt mit unbrennbarem Kohlenstoffdioxidgas die Luft um die Flamme', corner: '💨 Sauerstoff verdrängen (Ersticken)', w1: '🪵 Das Metallgehäuse brennbar machen', w2: '🔥 Die Temperatur der Flamme erhöhen', w3: '💧 Salzwasser in die Steckdose sprühen' }
    ];
    const a = actions[idx % actions.length];
    return makeQ(
      `Verbrennungsdreieck im Einsatz (${idx}): „${a.act}.“ Welche Ecke des Verbrennungsdreiecks wird hier ausgeschaltet?`,
      a.corner, [a.w1, a.w2, a.w3],
      'Überlege: Wird hier gekühlt (Temperatur), erstickt (Sauerstoff) oder der Brennstoff weggenommen?',
      `Löschprinzip: ${a.corner}.`
    );
  },
  (rng, idx) => {
    const mode = idx % 3;
    if (mode === 0) {
      const morning = -randInt(rng, 2, 9);
      const noon = randInt(rng, 3, 14);
      const diff = noon - morning;
      return makeQ(
        `Thermometer ablesen (${idx}): Morgens zeigt das Außenthermometer ${morning} °C (Frost), mittags in der Sonne +${noon} °C. Um wie viel Grad ist es wärmer geworden?`,
        `Um ${diff} °C`, [`Um ${noon + morning} °C`, `Um ${Math.abs(noon - Math.abs(morning)) || 1} °C`, `Um ${diff + 5} °C`],
        `Zähle erst von ${morning} °C bis 0 °C (${Math.abs(morning)} Schritte) und dann weiter bis +${noon} °C!`,
        `Von ${morning} °C über 0 °C bis +${noon} °C steigt die Temperatur um ${Math.abs(morning)} + ${noon} = ${diff} °C.`
      );
    }
    if (mode === 1) {
      const start = randInt(rng, 14, 26);
      const drop = randInt(rng, 5, 12);
      const res = start - drop;
      return makeQ(
        `Temperaturverlauf (${idx}): Am Nachmittag herrschen +${start} °C. Abends kühlt die Luft um ${drop} °C ab. Welche Temperatur zeigt das Thermometer jetzt?`,
        `+${res} °C`, [`+${start + drop} °C`, `−${res} °C`, `+${res + 3} °C`],
        `Abkühlen bedeutet sinkende Säule: Rechne ${start} − ${drop}!`,
        `${start} °C − ${drop} °C = +${res} °C.`
      );
    }
    const dayT = randInt(rng, 1, 6);
    const dropNight = dayT + randInt(rng, 2, 8);
    const nightT = dayT - dropNight;
    return makeQ(
      `Frostnacht (${idx}): Tagsüber sind es +${dayT} °C. Nachts fällt die Temperatur um ${dropNight} °C unter den Tageswert. Wie kalt wird es nachts?`,
      `${nightT} °C`, [`+${dropNight - dayT} °C`, `+${dayT + dropNight} °C`, `${nightT - 4} °C`],
      `Nach ${dayT} °C Abkühlung bist du bei 0 °C – die restlichen ${dropNight - dayT} °C gehen in den Minusbereich!`,
      `+${dayT} °C − ${dropNight} °C = ${nightT} °C (unter dem Gefrierpunkt!).`
    );
  }
];

// ---------------- WELT 3.3: STROMKREIS & FAHRRADLAMPE ----------------
const PHY_3_3_STATICS = [
  makeQ('💡 Unter welcher Bedingung leuchtet ein kleines Glühlämpchen an einer 4,5-Volt-Flachbatterie auf?',
    '🔌 Ein durchgehend geschlossener Leiterkreis muss Pluspol, Lämpchen (beide Kontakte!) und Minuspol verbinden',
    ['🔋 Es genügt ein einziges Kabel vom Pluspol der Batterie unten an das Lämpchen',
     '🔗 Beide Kabel müssen vom Lämpchen an denselben einzelnen Pol der Batterie klemmen',
     '🪟 Zwischen Kabel und Lämpchen muss ein Zentimeter Luftspalt als Funkenstrecke bleiben'],
    'Ein Glühlämpchen hat ZWEI Kontaktstellen: das Metallgewinde seitlich und den Fußkontakt ganz unten!',
    'Strom fließt nur im geschlossenen Stromkreis vom einen Batteriepol durch den Glühdraht des Lämpchens zurück zum anderen Pol.'),
  makeQ('🔘 Welche Aufgabe erfüllt ein „Schalter“ in einem einfachen Stromkreis mit Batterie und Lampe?',
    '🔘 Er unterbricht den metallischen Leiterweg gezielt (Lampe aus) oder schließt die Lücke wieder (Lampe an)',
    ['🔋 Er lädt die leere Batterie durch bloßes Hin- und Herkippen mit neuem Strom auf',
     '🧊 Er kühlt die Kupferkabel herunter, damit der Strom langsamer im Kreis fließt',
     '🧲 Er verwandelt Kunststoffkabel auf Knopfdruck in magnetische Eisenstangen'],
    'Schau dir eine Musterklammer-Schalterwippe auf dem Bastelbrett an: Kontakt berührt = Kreis geschlossen!',
    'Offener Schalter = Luftlücke (Isolator, kein Stromfluss); geschlossener Schalter = durchgehender Leiterweg (Lampe leuchtet).'),
  makeQ('⚠️ Was passiert bei einem gefährlichen „Kurzschluss“, wenn du Plus- und Minuspol einer Batterie direkt mit einem blanken Draht ohne Lampe verbindest?',
    '🔥 Der Strom fließt ungebremst direkt von Pol zu Pol: Draht und Batterie werden heiß, die Batterie ist rasch leer!',
    ['💡 Alle Lampen im gesamten Klassenzimmer leuchten dadurch doppelt so hell auf',
     '❄️ Die Batterie kühlt sich ab und speichert danach doppelt so viel Energie wie vorher',
     '💤 Es fließt überhaupt kein Strom, weil ein Kabel ohne Lampe keinen Strom leitet'],
    'Der Strom nimmt den „kurzen Weg“ am Lämpchen vorbei – NIEMALS im Experiment nachmachen!',
    'Ohne Verbraucher (Widerstand) wird der Strom extrem groß: Kabel und Batterie überhitzen und die Lampe geht aus.'),
  makeQ('🧵 Woraus besteht ein sicheres Haushalts-Stromkabel innen und außen – und warum?',
    '⚡ Innen aus Kupferdraht (guter Leiter für den Strom), außen aus Kunststoff/Gummi (Isolator zum Schutz vor Berührung)',
    ['🪵 Innen aus trockenen Holzfasern zum Leiten und außen aus blankem Aluminium zum Anfassen',
     '🪟 Innen aus durchsichtigem Glasfaden und außen aus leitfähigem Eisenblech',
     '🧶 Komplett aus geflochtener Baumwolle, weil Stoff elektrischen Strom am besten leitet'],
    'Der Strom soll drinnen fließen, darf aber außen an deiner Hand auf keinen Fall spürbar sein!',
    'Kupfer leitet den Strom hervorragend; die isolierende Kunststoffhülle verhindert Kurzschlüsse und gefährliche Stromschläge.'),
  makeQ('✏️ Überraschung im Prüflampen-Experiment: Leuchtet das Testlämpchen, wenn du eine schwarze Bleistiftmine (Graphit) zwischen die Prüfspitzen hältst?',
    '✨ Ja! Obwohl Graphit kein Metall ist, leitet die Kohlenstoff-Bleistiftmine elektrischen Strom',
    ['🚫 Nein, eine Bleistiftmine besteht aus Gummi und lässt überhaupt keinen Strom durch',
     '💥 Die Bleistiftmine schmilzt bei einer kleinen Taschenlampenbatterie sofort zu Wasser',
     '🪵 Nur das lackierte Holz außen am Bleistift leitet Strom, die dunkle Mine innen aber nicht'],
    'Bleistiftminen bestehen nicht aus Blei, sondern aus Graphit (Kohlenstoff) – einer spannenden Ausnahme unter den Nichtmetallen!',
    'Trockenes Holz außen isoliert, aber die Graphitmine im Inneren des Bleistifts ist ein elektrischer Leiter.'),
  makeQ('🚲 Wie erzeugt ein klassischer Fahrraddynamo (oder moderner Nabendynamo) beim Treten Strom für Scheinwerfer und Rücklicht?',
    '🧲 Durch das rollende Rad dreht sich im Dynamo ein Magnet an einer Drahtspule vorbei und erzeugt Strom',
    ['🔋 Im Dynamo stecken zehn kleine Einwegbatterien, die man jede Woche austauschen muss',
     '☀️ Der Dynamo speichert tagsüber Sonnenlicht im Reifen und gibt es nachts an die Lampe ab',
     '🌬️ Der Fahrtwind bläst durch das Kabel und bringt das Lämpchen durch Luftdruck zum Glühen'],
    'Warum geht ein normaler Dynamo ohne Standlichtfunktion aus, sobald das Fahrrad stehen bleibt?',
    'Ein Dynamo ist ein kleiner Generator: Er wandelt deine Bewegungsenergie über einen rotierenden Magneten und eine Spule in Strom um.'),
  makeQ('🚲 Viele Fahrräder leiten den Strom vom Dynamo über EIN einzelnes Kabel zur Lampe. Wo verläuft der notwendige Rückweg zum geschlossenen Stromkreis?',
    '🔩 Über den metallischen Fahrradrahmen zurück zum Gehäuse des Dynamos!',
    ['💨 Unsichtbar quer durch die freie Außenluft zurück zum Hinterreifen',
     '🛞 Durch den schwarzen Gummireifen über den trockenen Straßenbelag',
     '🚫 Ein Fahrradscheinwerfer braucht als einzige Lampe der Welt keinen geschlossenen Kreis'],
    'Aus welchem Material besteht der Fahrradrahmen – und leitet Metall Strom?',
    'Der Metallrahmen dient als zweiter Leiter („Masse“); deshalb müssen Kontaktstellen frei von dickem Rost oder isolierendem Lack sein.'),
  makeQ('🔋 Worin besteht der entscheidende Unterschied zwischen einer Einweg-Batterie und einem „Akku“ (Akkumulator)?',
    '🔄 Ein Akku lässt sich mit einem Ladegerät hunderte Male wieder aufladen; Einwegbatterien nicht',
    ['🗑️ Einen Akku wirft man nach einmaliger Benutzung in die Biotonne; Batterien halten ewig',
     '⚡ Ein Akku funktioniert nur unter Wasser, eine normale Batterie nur bei Sonnenschein',
     '🧲 Ein Akku zieht Holz an, während eine Batterie überhaupt keine Pole besitzt'],
    'Denke an den Akku in Smartphones, Akkuschraubern oder wiederaufladbaren Fahrradlampen!',
    'Akkus speichern elektrische Energie wiederholt chemisch ein und vermeiden so Berge von Einweg-Batteriemüll.'),
  makeQ('🚨 Warum darf man im Sachkundeunterricht NUR mit kleinen 4,5-Volt-Batterien experimentieren – und NIEMALS an der 230-Volt-Haushaltssteckdose?',
    '⚡ Die 230-Volt-Netzspannung aus der Steckdose ist für den menschlichen Körper absolut lebensgefährlich!',
    ['💰 Nur weil der Strom aus der Wandsteckdose fünfzigmal teurer als eine Flachbatterie ist',
     '💡 Weil ein kleines Experimentierlämpchen an der Steckdose überhaupt nicht leuchten würde',
     '🧊 Weil die Steckdose nur im Winter eingeschaltet ist und im Sommer keinen Strom liefert'],
    '4,5 Volt der Batterie sind völlig ungefährlich – 230 Volt aus der Steckdose gefährden Herz und Leben!',
    'An Steckdosen, beschädigten Kabeln und offenen Elektrogeräten gilt strenges Experimentierverbot; Nässe + Netzstrom ist lebensgefährlich.'),
  makeQ('🛁 Warum darf man elektrische Netzgeräte (wie Föhn oder Ladekabel an der Steckdose) niemals in der Badewanne oder mit nassen Händen benutzen?',
    '💧 Normales Leitungswasser leitet elektrischen Strom und kann zu einem tödlichen Stromschlag führen',
    ['🫧 Der Föhn würde durch Seifenblasen nur etwas langsamer warme Luft pusten',
     '🧊 Das warme Badewasser würde durch elektrischen Strom sofort zu Eis erstarren',
     '🔇 Elektrische Geräte funktionieren im Badezimmer wegen der Fliesen gar nicht'],
    'Reinstes destilliertes Wasser leitet kaum, aber Leitungswasser und Badewasser enthalten gelöste Salze und leiten Strom!',
    'Wasser überbrückt Isolierungen; fällt ein eingestecktes Elektrogerät ins Badewasser, besteht höchste Lebensgefahr.'),
  makeQ('💡 Warum rüstet man Fahrradlampen, Taschenlampen und Zimmerlampen heute fast überall auf LEDs statt alter Glühlämpchen um?',
    '✨ LEDs wandeln fast den ganzen Strom in helles Licht statt in Hitze um, sparen viel Energie und halten sehr lange',
    ['🔥 LEDs werden beim Leuchten über tausend Grad heiß und wärmen im Winter den Fahrradlenker',
     '🔋 LEDs leuchten ganz ohne geschlossenen Stromkreis und brauchen weder Batterie noch Dynamo',
     '🌑 LEDs strahlen nur unsichtbares Licht aus und brennen schon nach zwei Stunden durch'],
    'Fasse (vorsichtig!) gedanklich den Unterschied: Alte Glühbirnen wurden glühend heiß, LEDs bleiben fast kühl!',
    'Alte Glühlampen verschwendeten rund 95 % des Stroms als Wärme; LEDs sind stoßfest, langlebig und extrem stromsparend.'),
  makeQ('🛡️ Wozu sitzt im Sicherungskasten jeder Wohnung ein Schutzschalter („Sicherung“ / FI-Schalter)?',
    '🛡️ Bei Kurzschluss, Überlastung oder Fehlerstrom schaltet er den Strom blitzschnell ab und verhindert Brände/Unfälle',
    ['📈 Er verdoppelt die Spannung auf 500 Volt, wenn abends der Fernseher eingeschaltet wird',
     '🔋 Er speichert wie ein riesiger Akku den Strom für drei Wochen Stromausfall',
     '🎵 Er zählt nur, wie oft am Tag jemand im Haus das Licht ein- und ausschaltet'],
    'Wenn zu viele starke Geräte gleichzeitig an einer Leitung hängen oder ein Defekt vorliegt, „springt die Sicherung heraus“!',
    'Sicherungen und FI-Schutzschalter überwachen den Stromfluss und trennen den Stromkreis bei Gefahr in Sekundenbruchteilen.')
];

const PHY_3_3_GENS = [
  (rng, idx) => {
    const conductors = [
      '🔩 Ein eiserner Zimmermannsnagel',
      '🪙 Ein Schlüssel aus Messing oder Stahl',
      '🥄 Ein kleiner Teelöffel aus Edelstahl',
      '📎 Eine blanke Büroklammer aus Metall',
      '🥫 Ein glatter Streifen Haushalts-Alufolie (Aluminium)',
      '⚡ Ein abisolierter Kupferdraht',
      '✏️ Eine schwarze Bleistiftmine aus Graphit',
      '✂️ Die blanke Metallklinge einer Schere'
    ];
    const insulators = [
      '📏 Ein trockenes Lineal aus Kunststoff',
      '🪵 Ein trockener Eisstiel aus Buchenholz',
      '🧽 Ein weicher Radiergummi aus Gummi',
      '🪟 Eine durchsichtige Glasmurmel',
      '🧶 Ein trockener Faden aus Schafwolle',
      '📄 Ein gefalteter Streifen Schreibpapier',
      '🥤 Ein trockener Trinkhalm aus Plastik',
      '🏺 Ein Scherbenstück aus gebranntem Porzellan',
      '🍾 Ein trockener Flaschenkorken'
    ];
    const askCond = idx % 2 === 0;
    const c1 = conductors[idx % conductors.length];
    const c2 = conductors[(idx + 2) % conductors.length];
    const c3 = conductors[(idx + 5) % conductors.length];
    const i1 = insulators[idx % insulators.length];
    const i2 = insulators[(idx + 3) % insulators.length];
    const i3 = insulators[(idx + 6) % insulators.length];

    if (askCond) {
      return makeQ(
        `Prüflampen-Test (${idx}): Welcher Gegenstand ist ein elektrischer LEITER, sodass das Testlämpchen aufleuchtet?`,
        c1, [i1, i2, i3],
        'Alle Metalle (Kupfer, Eisen, Aluminium, Stahl, Messing) sowie Graphit leiten den elektrischen Strom!',
        `${c1} leitet den Strom – der Prüfstromkreis schließt sich und das Lämpchen leuchtet.`
      );
    }
    return makeQ(
      `Prüflampen-Test (${idx}): Welcher Gegenstand ist ein NICHTLEITER (Isolator), sodass das Lämpchen dunkel bleibt?`,
      i1, [c1, c2, c3],
      'Kunststoff, Gummi, Glas, Porzellan, Kork, Papier und trockenes Holz lassen keinen Strom hindurch!',
      `${i1} ist ein elektrischer Isolator – der Stromkreis bleibt unterbrochen.`
    );
  },
  (rng, idx) => {
    const cases = [
      { bug: 'Ein Kabel hängt am Pluspol der Batterie, führt durch das Lämpchen, endet dahinter aber frei auf dem Holztisch.', fix: '🔌 Das zweite Kabelende fest mit dem Minuspol der Batterie verbinden', w1: '🔋 Ein zweites freies Kabel daneben auf das Holz legen', w2: '🌬️ Kräftig gegen die Glaskugel des Lämpchens pusten', w3: '🧲 Einen Hufeisenmagneten neben den Holztisch legen' },
      { bug: 'Beide Kabel berühren zwar das Metallgewinde des Lämpchens seitlich, aber keines berührt den unteren Fußkontakt.', fix: '💡 Ein Kabel am seitlichen Gewinde und das andere unten am Fußkontakt anlegen', w1: '🔗 Beide Kabel zusammen an den unteren Fußkontakt kleben', w2: '✂️ Eines der beiden Kabel komplett aus dem Kreis entfernen', w3: '🧊 Das Lämpchen vorher im Kühlschrank abkühlen' },
      { bug: 'Zwischen Batterie und Lämpchen ist ein Schalter eingebaut, dessen Metallwippe hochgeklappt in der Luft steht.', fix: '🔘 Die Schalterwippe herunterdrücken, damit sich die Metallkontakte berühren', w1: '📏 Einen Plastikstreifen zwischen die Schalterkontakte klemmen', w2: '🔋 Beide Batteriepole direkt ohne Lämpchen kurzschließen', w3: '📄 Ein Blatt Papier um den Kontakt wickeln' },
      { bug: 'Alle Kabel sitzen richtig am geschlossenen Schalter und Lämpchen, doch der feine Glühdraht im Lämpchen ist durchgebrannt.', fix: '💡 Das defekte Lämpchen gegen ein intaktes Lämpchen austauschen', w1: '🔌 Das Lämpchen an die gefährliche 230-Volt-Steckdose halten', w2: '💧 Das offene Batteriefach in einen Eimer Wasser tauchen', w3: '🧶 Die Kupferkabel durch trockene Wollfäden ersetzen' },
      { bug: 'Ein zusätzlicher Draht verbindet versehentlich Plus- und Minuspol der Batterie direkt vor dem Lämpchen (Kurzschluss!).', fix: '⚠️ Das Kurzschluss-Kabel sofort abklemmen, damit der Strom durch das Lämpchen fließt', w1: '🔥 Noch drei weitere Kurzschlussdrähte über die Pole spannen', w2: '🧤 Die heiße Batterie in eine Wolldecke wickeln und warten', w3: '✂️ Beide Anschlüsse am Lämpchen komplett durchschneiden' }
    ];
    const c = cases[idx % cases.length];
    return makeQ(
      `Fehlersuche im Stromkreis (${idx}): ${c.bug} Wie bringst du das Lämpchen sicher zum Leuchten?`,
      c.fix, [c.w1, c.w2, c.w3],
      'Verfolge den Stromweg lückenlos: Pluspol → Kontakt 1 am Lämpchen → Glühdraht → Kontakt 2 → Minuspol!',
      `Richtige Lösung: ${c.fix}.`
    );
  }
];

// ---------------- WELT 3.4: KARTEN, KOMPASS & HEIMATREGION (BERLIN/BRANDENBURG) ----------------
const PHY_3_4_STATICS = [
  makeQ('🗺️ Worin unterscheidet sich eine gezeichnete Landkarte von einem Senkrecht-Luftbild (Foto aus dem Flugzeug)?',
    '🗺️ Die Karte vereinfacht die Wirklichkeit übersichtlich mit Farben, Linien, Namen und Symbolen (Kartenzeichen)',
    ['📸 Auf einem Luftbild stehen bereits alle Straßennamen und Landesgrenzen groß gedruckt auf den Dächern',
     '🌳 Eine Landkarte bildet jeden einzelnen Grashalm, jedes parkende Auto und jede Wolke fotogenau ab',
     '🧭 Auf einem Luftbild liegt Norden automatisch immer unten links in der Ecke'],
    'Auf einem Foto verdecken Baumkronen oft Waldwege – eine Karte zeigt Wege und wichtige Orte klar mit Zeichen!',
    'Karten wählen Wichtiges aus und stellen es verkleinert von oben mit einheitlichen Kartenzeichen und Beschriftungen dar.'),
  makeQ('📖 Wozu dient die „Legende“ am Rand jedes Stadtplans und jeder Landkarte?',
    '🔑 Sie erklärt die Bedeutung aller verwendeten Farben, Linien und Kartensymbole (z. B. Schule, Bahnhof, Wald)',
    ['📜 Sie erzählt spannende Rittermärchen und Sagen aus dem Mittelalter über die Region',
     '📏 Sie gibt an, wie schwer das gefaltete Kartenblatt auf einer Briefwaage in Gramm ist',
     '🌦️ Sie sagt das genaue Regenwetter für die nächsten vierzehn Ferientage voraus'],
    'Ohne Zeichenerklärung wüsste niemand sicher, ob ein blaues Dreieck ein Zeltplatz, Berg oder Brunnen ist!',
    'Die Kartenlegende ist der „Schlüssel“ zum Kartenlesen und entschlüsselt jedes Symbol und jede Höhenfarbe.'),
  makeQ('🧭 Wie folgen die vier Haupthimmelsrichtungen auf der Windrose im Uhrzeigersinn (oben beginnend) aufeinander?',
    '🧭 Norden (oben) → Osten (rechts) → Süden (unten) → Westen (links)',
    ['🧭 Norden (oben) → Westen (rechts) → Süden (unten) → Osten (links)',
     ['🧭 Süden (oben) → Norden (rechts) → Osten (unten) → Westen (links)'][0],
     '🧭 Osten (oben) → Süden (rechts) → Norden (unten) → Westen (links)'],
    'Merksatz im Uhrzeigersinn: „Nie Ohne Seife Waschen“ (N – O – S – W)!',
    'Auf genordeten Karten liegt oben Norden, rechts Osten, unten Süden und links Westen (dazwischen NO, SO, SW, NW).'),
  makeQ('🧲 Wie benutzt man einen Wanderkompass mit drehbarer Gehäuseskala richtig, um eine Landkarte „einzunorden“?',
    '🧭 Karte flach hinlegen (fern von Eisen!) und so drehen, bis der obere Kartenrand genau mit der Nordspitze der Nadel übereinstimmt',
    ['🧲 Einen starken Hufeisenmagneten direkt auf das Kompassglas legen, damit die Nadel ruhig stehen bleibt',
     '☀️ Den Kompass senkrecht gegen die Sonne halten, weil die rote Nadelspitze immer zur Sonne zeigt',
     '🔋 Erst den Einschaltknopf am Kompass drücken, weil die Magnetnadel nur mit Batteriestrom funktioniert'],
    'Vorsicht: Eisenschnallen, Smartphones oder Magnete neben dem Kompass lenken die Nadel falsch ab!',
    'Das Erdmagnetfeld richtet die Kompassnadel nach Norden aus; dreht man den oberen Kartenrand ebenfalls nach Norden, stimmen Karte und Gelände überein.'),
  makeQ('⛰️ Welche Farben nutzt eine physische Landkarte meist für Tiefland, Gebirge und Gewässer – und was verraten enge Höhenlinien?',
    '🗺️ Blau = Gewässer, Grün = Tiefland, Braun = Gebirge; eng beieinanderliegende Höhenlinien bedeuten einen steilen Hang!',
    ['🗺️ Grün = tiefe Seen, Blau = hohe Berge, Braun = Wiesen; enge Höhenlinien bedeuten völlig flaches Land',
     '🗺️ Grün bedeutet nur Nadelwald und Braun bedeutet verbrannte Erde ohne jeden Höhenunterschied',
     '🗺️ Je weiter zwei Höhenlinien auseinanderliegen, desto senkrechter fällt eine Felswand ab'],
    'Überwindet man auf ganz kurzer Kartenstrecke viele Höhenlinien, geht es im Gelände steil bergauf!',
    'Höhenschichtenfarben zeigen die Meereshöhe (Grün = flach, Braun = hoch); dicht gedrängte Höhenlinien kennzeichnen steiles Gelände.'),
  makeQ('🐻🦅 Welche Wappentiere tragen unsere beiden Nachbar-Bundesländer Berlin und Brandenburg – und wie heißt Brandenburgs Landeshauptstadt?',
    '🐻 Berlin: schwarzer Bär • 🦅 Brandenburg: roter Adler mit Landeshauptstadt Potsdam',
    ['🦁 Berlin: goldener Löwe • 🐎 Brandenburg: weißes Pferd mit Landeshauptstadt Cottbus',
     '🦅 Berlin: roter Adler • 🐻 Brandenburg: brauner Bär mit Landeshauptstadt Frankfurt (Oder)',
     '🐺 Berlin: grauer Wolf • 🦌 Brandenburg: grüner Hirsch mit Landeshauptstadt Brandenburg an der Havel'],
    'Berlin ist gleichzeitig Bundeshauptstadt und eigenes Bundesland – mitten umgeben von Brandenburg!',
    'Berlin führt den Berliner Bären im Wappen; Brandenburg führt den roten märkischen Adler und hat Potsdam als Landeshauptstadt.'),
  makeQ('🌊 Welche zwei bekannten Flüsse prägen das Stadtbild von Berlin und fließen in Berlin-Spandau zusammen?',
    '🌊 Die Spree fließt in Spandau in die Havel (die später in die Elbe mündet)',
    ['🌊 Der Rhein und die Donau treffen sich direkt vor dem Brandenburger Tor',
     '🌊 Die Oder und die Neiße kreuzen sich mitten im Berliner Tiergarten',
     '🌊 Die Weser und der Main bilden zusammen den großen Müggelsee'],
    'Durch Berlins Mitte (Regierungsviertel, Museumsinsel) schlängelt sich die Spree Richtung Westen nach Spandau!',
    'Die Spree durchfließt Berlin von Südosten nach Westen und mündet in Spandau in die seenreiche Havel.'),
  makeQ('🏞️ Welche besondere Kultur- und Naturlandschaft im Südosten Brandenburgs ist berühmt für hunderte kleine Wasserarme („Fließe“) und Kähne?',
    '🛶 Das UNESCO-Biosphärenreservat Spreewald',
    ['🏔️ Das hochalpine Zugspitz-Massiv mit Gletschern',
     '🌊 Das norddeutsche Wattenmeer mit Ebbe und Flut',
     '🌋 Die Vulkaneifel mit tiefen runden Kraterseen'],
    'Dort bringt im Sommer mancherorts sogar der Postbote die Briefe mit dem Stak-Kahn übers Wasser!',
    'Im Spreewald verzweigt sich die Spree in ein einzigartiges Netz feiner Wasserläufe – ein geschützter Lebensraum für Storch, Otter und Eisvogel.'),
  makeQ('🧊 Wie sind vor über 10.000 Jahren die vielen Seen (z. B. Müggelsee, Wannsee, Scharmützelsee), Hügel und Findlinge in Berlin/Brandenburg entstanden?',
    '🧊 Riesige Gletscher der Eiszeit schoben Sand, Geröll und Felsblöcke heran und hinterließen beim Schmelzen Seenrinnen',
    ['🌋 Ausbrechende Vulkane sprengten hunderte Krater in den märkischen Boden, die sich mit Regen füllten',
     '👷 Bauarbeiter gruben im Mittelalter sämtliche Brandenburger Seen mit Schaufeln für die Fischzucht aus',
     '☄️ Ein Schauer aus tausend großen Meteoriten schlug vor zweihundert Jahren die Seen ins Tiefland'],
    'Große runde Granitblöcke im Wald heißen „Findlinge“, weil das Gletschereis sie aus Skandinavien hierher transportiert hat!',
    'Berlin und Brandenburg liegen in einer eiszeitlich geprägten Jungmoränenlandschaft mit Urstromtälern, Sandböden und über 3.000 Seen.'),
  makeQ('🌲 Warum wächst in großen Teilen Brandenburgs traditionell so viel Waldkiefer – und weshalb wird heute vermehrt zu Mischwald umgebaut?',
    '🌲 Kiefern kommen mit trockenem märkischem Sandboden klar; laubreiche Mischwälder speichern aber mehr Wasser und bremsen Waldbrände!',
    ['🌴 Reine Kiefernforste sind völlig unbrennbar, während Buchen und Eichen schon bei Regen Feuer fangen',
     '🪨 In Brandenburg besteht der Boden überall aus nacktem Marmor, auf dem nur Tannen wachsen können',
     '❄️ Laubbäume überleben im Brandenburger Klima keinen einzigen Winter unter fünf Grad'],
    'Reine trockene Kiefern-Monokulturen sind bei Dürre extrem waldbrand- und schädlingsanfällig!',
    'Auf eiszeitlichen Sandböden pflanzte man früher Kiefern-Reinbestände; naturnahe Mischwälder mit Eichen/Buchen sind artenreicher und klimastabiler.'),
  makeQ('🌍 An welches Nachbarland grenzt Brandenburg im Osten – und welche beiden Grenzflüsse fließen dort entlang?',
    '🇵🇱 An Polen – entlang der Grenzflüsse Oder und Lausitzer Neiße',
    ['🇨🇿 An Tschechien – entlang von Rhein und Mosel',
     '🇩🇰 An Dänemark – entlang von Donau und Inn',
     '🇳🇱 An die Niederlande – entlang von Elbe und Weser'],
    'Städte wie Frankfurt (Oder) oder Guben liegen direkt an dieser europäischen Nachbargrenze!',
    'Im Osten bilden Lausitzer Neiße und Oder (mit dem Nationalpark Unteres Odertal) die Grenze zwischen Brandenburg und Polen.'),
  makeQ('🌿 Welche wichtige Verhaltensregel gilt für uns alle in einem „Naturschutzgebiet“ (erkennbar am grünen Schild, oft mit Seeadler/Eule)?',
    '🦌 Auf den ausgewiesenen Wegen bleiben, keinen Müll hinterlassen, Pflanzen nicht pflücken und Hunde anleinen',
    ['🔥 Man darf dort überall querfeldein zelten, Lagerfeuer anzünden und seltene Blumen ausgraben',
     '🚲 Man darf nur mit lauter Musik abseits der Wege durch das Schilfufer der Brutvögel fahren',
     '🚫 Naturschutzgebiete dürfen von Menschen nicht einmal auf Wanderwegen betreten werden'],
    'Seltene bodenbrütende Vögel, Orchideen, Moore und Amphibien brauchen ungestörte Rückzugsräume!',
    'In Naturschutzgebieten hat die Natur Vorrang: Wegegebot, Leinenpflicht und Ruhe schützen empfindliche Tier- und Pflanzenarten.')
];

const PHY_3_4_GENS = [
  (rng, idx) => {
    const dirs = ['Norden', 'Nordosten', 'Osten', 'Südosten', 'Süden', 'Südwesten', 'Westen', 'Nordwesten'];
    const baseIdx = idx % 8;
    const mode = idx % 3;
    const cur = dirs[baseIdx];
    const opp = dirs[(baseIdx + 4) % 8];
    const right90 = dirs[(baseIdx + 2) % 8];
    const left90 = dirs[(baseIdx + 6) % 8];

    if (mode === 0) {
      return makeQ(
        `Kompass-Training (${idx}): Du blickst genau nach ${cur}. Welche Himmelsrichtung liegt direkt HINTER dir (Gegenrichtung)?`,
        `🧭 ${opp}`, [`🧭 ${right90}`, `🧭 ${left90}`, `🧭 ${dirs[(baseIdx + 1) % 8]}`],
        'Stell dir die 8-teilige Windrose vor: Gegenüber heißt eine halbe Drehung (180°)!',
        `Genau gegenüber von ${cur} liegt auf der Windrose ${opp}.`
      );
    }
    if (mode === 1) {
      return makeQ(
        `Orientierung (${idx}): Du schaust nach ${cur} und drehst dich um eine Vierteldrehung (90°) nach RECHTS. Wohin schaust du jetzt?`,
        `🧭 ${right90}`, [`🧭 ${left90}`, `🧭 ${opp}`, `🧭 ${cur}`],
        'Im Uhrzeigersinn auf der Windrose: N → O → S → W (bzw. NO → SO → SW → NW)!',
        `Eine Vierteldrehung nach rechts (im Uhrzeigersinn) führt von ${cur} nach ${right90}.`
      );
    }
    return makeQ(
      `Orientierung (${idx}): Ein kräftiger „${cur}-Wind“ weht dir ins Gesicht. Aus welcher Richtung kommt er – und wohin weht er Blätter?`,
      `🌬️ Er kommt AUS ${cur} und weht die Blätter Richtung ${opp}`,
      [`🌬️ Er kommt AUS ${opp} und weht die Blätter Richtung ${cur}`,
       `🌬️ Er kreist nur nach ${right90} ohne feste Herkunft`,
       `🌬️ Er kommt senkrecht aus dem Boden Richtung ${left90}`],
      'Merke: Winde werden immer danach benannt, WOHER sie kommen (Nordwind kommt aus Norden)!',
      `Ein ${cur}-Wind strömt aus ${cur} heran und treibt Wolken sowie Blätter in die Gegenrichtung nach ${opp}.`
    );
  },
  (rng, idx) => {
    const scales = [
      { sText: '1 : 10.000', mPerCm: 100 },
      { sText: '1 : 25.000', mPerCm: 250 },
      { sText: '1 : 50.000', mPerCm: 500 },
      { sText: '1 : 100.000', mPerCm: 1000 }
    ];
    const sc = scales[idx % scales.length];
    const cm = pick(rng, [2, 3, 4, 5, 6, 8]);
    const totalM = cm * sc.mPerCm;
    const ans = totalM >= 1000 && totalM % 1000 === 0
      ? `${totalM / 1000} km (${totalM.toLocaleString('de-DE')} m)`
      : `${totalM.toLocaleString('de-DE')} m`;
    const w1 = `${(totalM / 10).toLocaleString('de-DE')} m`;
    const w2 = `${(totalM * 10).toLocaleString('de-DE')} m`;
    const w3 = `${cm * 10} m`;

    return makeQ(
      `Kartenmaßstab (${idx}): Auf einer Wanderkarte im Maßstab ${sc.sText} misst ein gerader Waldweg ${cm} cm. Wie lang ist er in Wirklichkeit?`,
      ans, [w1, w2, w3],
      `Bei ${sc.sText} entspricht 1 cm auf der Karte genau ${sc.mPerCm * 100} cm = ${sc.mPerCm} m in echt!`,
      `${cm} cm · ${sc.mPerCm} m/cm = ${ans}.`
    );
  },
  (rng, idx) => {
    const regionFacts = [
      { q: 'Auf einem Stadtplan suchst du deine Route vom Bahnhof (Planquadrat B3) zur Schule zwei Felder weiter rechts und ein Feld tiefer.', a: '🗺️ Die Schule liegt im Planquadrat D4 (Spalten A→B→C→D, Zeilen 1→2→3→4)', w1: '🗺️ Die Schule liegt im Planquadrat A1 ganz oben links', w2: '🗺️ Die Schule liegt außerhalb jeder Karte im Quadrat Z9', w3: '🗺️ Planquadrate darf man nur von unten nach oben zählen' },
      { q: 'In welche Himmelsrichtung fährst du ungefähr, wenn du vom Berliner Zentrum ins Nachbarland Polen nach Frankfurt (Oder) reist?', a: '🧭 Richtung Osten (bzw. leicht Südosten)', w1: '🧭 Direkt nach Westen Richtung Nordsee', w2: '🧭 Steil nach Norden bis an die Ostseeküste', w3: '🧭 Geradewegs nach Südwesten Richtung Alpen' },
      { q: 'In welche Himmelsrichtung fährst du vom Berliner Stadtzentrum (Mitte) aus, um in Brandenburgs Landeshauptstadt Potsdam zu gelangen?', a: '🧭 Richtung Südwesten über Havel und Glienicker Brücke', w1: '🧭 Richtung Nordosten bis an die polnische Oder', w2: '🧭 Richtung Südosten bis tief in die Niederlausitz', w3: '🧭 Richtung Norden in die Uckermark' },
      { q: 'Welche Bedeutung hat ein blaues Schild mit einem weißen „H“ im grünen/gelben Kreis oder ein „S“-Symbol auf dem Berliner Stadtplan?', a: '🚉 Haltestelle von Bus/Straßenbahn bzw. Bahnhof der S-Bahn (ÖPNV)', w1: '🏥 Hubschrauberlandeplatz eines Krankenhauses auf jedem Gehweg', w2: '🏨 Kostenloses Hotel für Wanderer im Stadtpark', w3: '🚧 Gesperrte Baustelle für sämtliche Fußgänger' }
    ];
    const r = regionFacts[idx % regionFacts.length];
    return makeQ(`Kartenprofi Berlin & Brandenburg (${idx}): ${r.q}`, r.a, [r.w1, r.w2, r.w3], 'Nutze Gitternetz (Buchstabe + Zahl) und die Lage von Berlin mitten in Brandenburg!', r.a);
  }
];

/* ============================================================================
   SACHUNTERRICHT KLASSE 4 (phy_4_1 bis phy_4_4)
   ============================================================================ */

// ---------------- WELT 4.1: ERDE, MOND & SONNENSYSTEM ----------------
const PHY_4_1_STATICS = [
  makeQ('🌍 Welche Bewegung der Erde erzeugt den Wechsel von Tag und Nacht – und welche den Ablauf eines Jahres mit den Jahreszeiten?',
    '🔄 Eigendrehung (Rotation) in 24 h = Tag/Nacht • Umlauf um die Sonne mit schräger Erdachse in ~365,25 Tagen = Jahr/Jahreszeiten',
    ['🔄 Eigendrehung in 365 Tagen = Jahr • Umlauf der Sonne rund um die stillstehende Erde in 24 Stunden = Tag/Nacht',
     '🌙 Der Mond schiebt sich jede Nacht vor die Sonne = Nacht • im Winter schaltet die Sonne ihre halbe Kraft ab',
     '🔄 Die Erde steht völlig still im All; nur Wolken und Winde sorgen für Tag, Nacht und Jahreszeiten'],
    'Ohne die um ca. 23,5° geneigte Erdachse gäbe es bei uns gar keine vier Jahreszeiten!',
    'In 24 Stunden rotiert die Erde einmal um sich selbst; in einem Jahr umrundet sie mit geneigter Achse einmal die Sonne.'),
  makeQ('☀️ Warum scheint die Sonne am Tag scheinbar von Osten über Süden nach Westen über den Himmel zu wandern?',
    '🌍 Weil sich unsere Erde von Westen nach Osten um ihre eigene Achse dreht',
    ['☀️ Weil die kleine Sonne jeden Tag einmal schnell rund um die riesige Erde rast',
     '🌬️ Weil der Höhenwind die Sonne morgens hochhebt und abends ins Meer drückt',
     '🧲 Weil der Nordpol die Sonne mittags abstößt und nach Süden verschiebt'],
    'Genau wie Bäume am Zugfenster scheinbar nach hinten flitzen, obwohl in Wahrheit dein Zug vorwärts fährt!',
    'Die Erde rotiert von West nach Ost – dadurch geht die Sonne für uns im Osten auf, steht mittags im Süden und sinkt im Westen.'),
  makeQ('🌕 Warum leuchtet der Mond nachts am Himmel, obwohl er aus kaltem, dunklem Gestein besteht?',
    '☀️ Er ist kein Stern, sondern wirft das auf ihn treffende Sonnenlicht wie ein heller Felsball zu uns zurück',
    ['🔥 Auf dem Mond brennen riesige Lavavulkane, die jede Nacht hellgelb glühen',
     '⚡ Im Inneren des Mondes erzeugen Gewitterblitze ununterbrochen eigenes Sternenlicht',
     '🪞 Der Mond spiegelt nur die eingeschalteten Straßenlaternen der großen Städte wider'],
    'Sterne wie unsere Sonne leuchten selbst – Planeten und Monde werden nur angestrahlt!',
    'Der Mond besitzt kein eigenes Licht; wir sehen immer nur den Teil seiner Kugel, der gerade von der Sonne beleuchtet wird.'),
  makeQ('🌓 Wie entstehen die „Mondphasen“ (Neumond → zunehmende Sichel → Vollmond → abnehmende Sichel) in rund 29,5 Tagen?',
    '🌍 Der Mond umkreist die Erde, sodass wir von der Erde aus unterschiedlich große Teile seiner sonnenbeschienenen Hälfte sehen',
    ['🌑 Der Erdschatten verdeckt den Mond jeden Monat drei Wochen lang (das wäre eine seltene Mondfinsternis!)',
     '☁️ Feste schwarze Weltraumwolken ziehen jeden Monat gleichmäßig vor dem Vollmond vorbei',
     '🪨 Der Mond bröckelt nach Vollmond auseinander und wächst bis zum nächsten Monat neu zusammen'],
    'Achtung häufiger Irrtum: Mondphasen sind KEIN Erdschatten, sondern unser wechselnder Blickwinkel auf die Tagseite des Mondes!',
    'Bei Neumond blicken wir auf die dunkle Nachtseite des Mondes; bei Vollmond steht die Erde zwischen Sonne und Mond und wir sehen seine volle Tagseite.'),
  makeQ('🪐 Wie heißen die 8 Planeten unseres Sonnensystems in der richtigen Reihenfolge von der Sonne nach außen?',
    '🪐 Merkur – Venus – Erde – Mars – Jupiter – Saturn – Uranus – Neptun',
    ['🪐 Erde – Mond – Venus – Mars – Saturn – Jupiter – Neptun – Pluto',
     '🪐 Mars – Merkur – Erde – Sonne – Jupiter – Uranus – Saturn – Neptun',
     '🪐 Venus – Erde – Merkur – Jupiter – Mars – Neptun – Uranus – Saturn'],
    'Merksatz mit den Anfangsbuchstaben: „Mein Vater Erklärt Mir Jeden Sonntag Unsere Nachbarplaneten“!',
    'Innen kreisen die 4 festen Gesteinsplaneten (Merkur, Venus, Erde, Mars), außen die 4 großen Gas-/Eisriesen (Jupiter, Saturn, Uranus, Neptun).'),
  makeQ('🌟 Worin besteht der grundlegende Unterschied zwischen einem „Stern“ (wie unserer Sonne) und einem „Planeten“ (wie Erde oder Jupiter)?',
    '☀️ Ein Stern ist eine riesige glühende Gaskugel, die selbst Licht und Wärme erzeugt; Planeten umkreisen einen Stern und leuchten nicht selbst',
    ['🪐 Planeten sind viel heißer und größer als ihre Sonne und erzeugen eigenes Sternenlicht',
     '✨ Sterne sind kleine kalte Gesteinsbrocken, die jede Nacht nah durch unsere Wolken fallen',
     '🟰 Stern und Planet bedeuten in der Astronomie exakt dasselbe Himmelsobjekt'],
    'Unsere Sonne ist uns nur viel näher als alle anderen Sterne am Nachthimmel!',
    'Sterne strahlen durch Kernprozesse im Inneren eigenes Licht aus; Planeten sind kühle Himmelskörper auf Umlaufbahnen um einen Stern.'),
  makeQ('🌋 Aus welchen Hauptschichten ist der Erdkörper von außen nach ganz innen aufgebaut?',
    '🌍 Dünne feste Erdkruste (außen) → zäh-heißer Erdmantel → flüssiger äußerer & fester innerer Erdkern (aus Eisen/Nickel)',
    ['🌍 Dicke Eisschale (außen) → hohler Luftraum → kalter Wasserkern im Mittelpunkt der Erde',
     '🌍 Durchgehend vom Rasen bis zum Erdmittelpunkt exakt derselbe kalte graue Granitfels',
     '🌍 Weicher Sandkern (innen) → kalte Wasserschicht → glühende Lavakruste ganz außen'],
    'Verglichen mit einem Apfel ist unsere feste Erdkruste kaum dicker als die dünne Apfelschale!',
    'Unter der dünnen Erdkruste folgen der mächtige heiße Erdmantel und im Zentrum der bis zu ~6.000 °C heiße Eisen-Nickel-Erdkern.'),
  makeQ('🌬️ Woraus besteht die Lufthülle (Atmosphäre) unserer Erde hauptsächlich – und warum ist sie lebensnotwendig?',
    '🛡️ Aus rund 78 % Stickstoff, 21 % Sauerstoff und ca. 1 % Edelgasen/CO₂; sie liefert Atemluft, schützt vor UV-Strahlung und hält Wärme',
    ['💨 Zu 100 % aus reinem Sauerstoff; ohne Wolken würde die Erde sofort doppelt so schwer werden',
     '🔥 Größtenteils aus brennbarem Wasserstoffgas und Rauch aus Schornsteinen',
     '🫧 Nur aus Wasserdampf, der wenige Meter über den Hausdächern schlagartig endet'],
    'Ohne Lufthülle wäre es auf der Erde tagsüber glühend heiß und nachts eisig kalt wie auf dem luftlosen Mond!',
    'Die Atmosphäre spendet Sauerstoff zum Atmen, bremst kleine Meteoriten (Sternschnuppen), filtert UV-Licht und regelt das Erdklima.'),
  makeQ('🌡️ Worin unterscheidet sich „Wetter“ vom Begriff „Klima“?',
    '🌦️ Wetter ist der aktuelle Zustand an einem Ort (Stunden/Tage); Klima beschreibt den mittleren Verlauf über lange Zeiträume (mind. 30 Jahre)',
    ['❄️ Ein einziger kalter Regentag im Mai beweist bereits, dass sich das gesamte Weltklima abgekühlt hat',
     '☀️ Klima nennt man den Wetterbericht für morgen Nachmittag; Wetter gilt immer für tausend Jahre',
     '🟰 Wetter und Klima bedeuten in der Wissenschaft ohne Unterschied genau dasselbe'],
    'Merksatz: „Wetter ist, was du heute vor dem Fenster siehst – Klima ist, welche Kleidung du grundsätzlich im Schrank brauchst!“',
    'Wetter schwankt kurzfristig von Tag zu Tag; Klima fasst langfristige Durchschnittswerte und Trends über Jahrzehnte zusammen.'),
  makeQ('🌍 Was bewirkt der natürliche Treibhauseffekt – und warum führt der menschengemachte Anstieg von CO₂ zur globalen Erderwärmung?',
    '🔥 Natürliche Treibhausgase machen die Erde lebensfreundlich warm (~+15 °C statt −18 °C); zusätzliches CO₂ aus Kohle/Öl/Gas staut jedoch immer mehr Wärme zurück',
    ['🧊 Treibhausgase wie Kohlenstoffdioxid kühlen die Erdatmosphäre ab und lösen eine neue Eiszeit aus',
     '🪟 Der Treibhauseffekt entsteht nur durch echte gläserne Gewächshäuser in Gärtnereien',
     '☀️ Durch Abgase rückt die Erde jedes Jahr ein großes Stück näher an die heiße Sonne heran'],
    'Beim Verbrennen fossiler Brennstoffe (Kohle, Erdöl, Erdgas) und Abholzen von Wäldern steigt der CO₂-Gehalt der Luft stark an!',
    'Zusätzliche Treibhausgase lassen Sonnenlicht zwar herein, halten aber mehr abgestrahlte Wärmestrahlung in der Atmosphäre zurück (Klimawandel).'),
  makeQ('🌱 Welche Maßnahmen im Alltag helfen wirksam beim Klimaschutz, weil sie den Ausstoß von Treibhausgasen senken?',
    '🚲 Wege zu Fuß, mit Rad oder Bahn zurücklegen, Ökostrom/Heizenergie sparen, regional essen und Dinge lange nutzen',
    ['🚗 Jeden kurzen Weg einzeln im großen Auto fahren und im Winter bei offenem Fenster voll heizen',
     '🗑️ Funktionierende Geräte jährlich wegwerfen und Lebensmittel täglich aus Übersee einfliegen lassen',
     '💡 Alle Lampen und Bildschirme Tag und Nacht eingeschaltet lassen'],
    'Wo weniger Kohle, Öl, Benzin und Erdgas verbrannt werden müssen, gelangt deutlich weniger CO₂ in die Atmosphäre!',
    'Klimaschutz gelingt durch erneuerbare Energien, Energieeffizienz, klimafreundliche Mobilität, Waldschutz und bewussten Konsum.'),
  makeQ('🌑 Wodurch unterscheiden sich eine „Sonnenfinsternis“ und eine „Mondfinsternis“?',
    '🌑 Sonnenfinsternis: Neumond steht zwischen Sonne und Erde (Mondschatten) • Mondfinsternis: Erde steht zwischen Sonne und Vollmond (Erdschatten)',
    ['🌕 Sonnenfinsternis passiert nur mitten in der Nacht • Mondfinsternis passiert nur mittags bei Neumond',
     '🪐 Bei einer Sonnenfinsternis schiebt sich der große Planet Jupiter zwischen Erde und Mond',
     '☁️ Eine Sonnenfinsternis entsteht immer dann, wenn dicke Gewitterwolken die Sonne verdecken'],
    'Frag dich immer: Welcher Himmelskörper wird verdunkelt – und wer wirft den Schatten auf ihn?',
    'Sonnenfinsternis (am Tag, nur mit Spezialschutzbrille!): Mond verdeckt die Sonne. Mondfinsternis (nachts): Vollmond taucht in den Erdschatten.')
];

const PHY_4_1_GENS = [
  (rng, idx) => {
    const planets = [
      { pos: '1. Planet (der Sonne am nächsten, klein, felsig, extreme Hitze/Kälte)', p: '🪐 Merkur', w1: '🪐 Mars', w2: '🪐 Neptun', w3: '🪐 Saturn' },
      { pos: '2. Planet (unser heller innerer Nachbarplanet mit dichter, extrem heißer Wolkendecke)', p: '🪐 Venus („Abend-/Morgenstern“)', w1: '🪐 Jupiter', w2: '🪐 Uranus', w3: '🪐 Merkur' },
      { pos: '3. Planet („Blauer Planet“ mit flüssigen Ozeanen, Sauerstoff-Atmosphäre und Leben)', p: '🌍 Erde', w1: '🪐 Mars', w2: '🪐 Venus', w3: '🪐 Saturn' },
      { pos: '4. Planet („Roter Planet“ mit eisenoxidhaltigem Staub und Forschungsrovern)', p: '🪐 Mars', w1: '🪐 Merkur', w2: '🪐 Neptun', w3: '🪐 Uranus' },
      { pos: '5. Planet (der mit Abstand GRÖSSTE Planet unseres Sonnensystems, ein Gasriese)', p: '🪐 Jupiter', w1: '🪐 Merkur', w2: '🪐 Mars', w3: '🪐 Venus' },
      { pos: '6. Planet (Gasriese, weltberühmt für sein mächtiges, leuchtendes Ringsystem aus Eis und Staub)', p: '🪐 Saturn', w1: '🪐 Mars', w2: '🪐 Merkur', w3: '🌍 Erde' },
      { pos: '7. Planet (blassblauer Eisriese weit außen, dessen Drehachse fast auf der Seite liegt)', p: '🪐 Uranus', w1: '🪐 Venus', w2: '🪐 Merkur', w3: '🪐 Mars' },
      { pos: '8. Planet (äußerster Planet unseres Sonnensystems, tiefblauer Eisriese mit heftigen Stürmen)', p: '🪐 Neptun', w1: '🪐 Merkur', w2: '🪐 Venus', w3: '🌍 Erde' }
    ];
    const pl = planets[idx % planets.length];
    return makeQ(
      `Sonnensystem-Check (${idx}): Welcher Planet wird hier beschrieben – „${pl.pos}“?`,
      pl.p, [pl.w1, pl.w2, pl.w3],
      'Nutze den Merksatz: Mein (1) Vater (2) Erklärt (3) Mir (4) Jeden (5) Sonntag (6) Unsere (7) Nachbarplaneten (8)!',
      `Richtig zugeordnet: ${pl.p}.`
    );
  },
  (rng, idx) => {
    const astroChecks = [
      { q: 'Auf unserer Nordhalbkugel ist gerade Juni: Unser Teil der geneigten Erdachse neigt sich zur Sonne hin. Was folgt daraus?', a: '☀️ Die Sonne steht mittags hoch, die Tage sind lang – bei uns ist Sommer (auf der Südhalbkugel Winter!)', w1: '❄️ Auf der gesamten Erde herrscht gleichzeitig tiefer Winter', w2: '🌑 Es bleibt vierundzwanzig Stunden lang stockdunkel', w3: '🌍 Die Erde dreht sich im Juni doppelt so schnell um sich selbst' },
      { q: 'Am Abendhimmel bildet die beleuchtete Mondsichel einen Bogen auf der RECHTEN Seite (man kann wie bei einer Schreibschrift ein „z“ oder eine Klammer „)“ hineinschreiben). Welche Phase ist das?', a: '🌒 Zunehmender Mond (er wächst in den nächsten Tagen Richtung Vollmond)', w1: '🌘 Abnehmender Mond kurz nach Vollmond', w2: '🌑 Komplette Mondfinsternis im Kernschatten', w3: '☀️ Eine partielle Sonnenfinsternis am Tag' },
      { q: 'Die beleuchtete Mondsichel ist auf der LINKEN Seite gebogen wie der Bauch eines geschriebenen kleinen „a“. Was bedeutet diese Eselsbrücke?', a: '🌘 Abnehmender Mond (das sichtbare Licht nimmt Richtung Neumond ab)', w1: '🌒 Zunehmender Mond direkt nach Neumond', w2: '🌕 Voller Vollmond mitten am Mittag', w3: '🪐 Das ist nicht der Mond, sondern der Saturnring' },
      { q: 'Ein Astronaut hüpft auf dem Mond viel höher als auf der Erde und hört keinen Ton, wenn neben ihm ein Werkzeug auf den Boden fällt. Warum?', a: '🌕 Der Mond hat geringere Anziehungskraft (ca. 1/6 der Erde) und keine Lufthülle zur Schallleitung', w1: '🌕 Auf dem Mond weht ständiger Aufwind, der jedes Geräusch wegpustet', w2: '🌕 Der Mond besteht aus weichem Gummi und verschluckt alle Töne', w3: '🌕 Im Raumanzug funktionieren die menschlichen Ohren nicht mehr' },
      { q: 'Warum war Pluto früher als 9. Planet gelistet und wird seit 2006 offiziell als „Zwergplanet“ eingestuft?', a: '🔭 Er ist sehr klein (kleiner als unser Erdmond) und hat seine Umlaufbahn im Kuipergürtel nicht freigeräumt', w1: '💥 Pluto ist im Jahr 2006 explodiert und verschwunden', w2: '☀️ Pluto ist in die Sonne gestürzt', w3: '🌍 Pluto kreist inzwischen als zweiter Mond um die Erde' }
    ];
    const c = astroChecks[idx % astroChecks.length];
    return makeQ(`Astronomie-Transfer (${idx}): ${c.q}`, c.a, [c.w1, c.w2, c.w3], 'Denke an Erdachsenneigung, „a/z“-Mondregel und Eigenschaften des luftlosen Mondes!', c.a);
  }
];

// ---------------- WELT 4.2: FAHRRADTECHNIK & MOBILITÄT ----------------
const PHY_4_2_STATICS = [
  makeQ('🚲 Welche Bauteile gehören laut Straßenverkehrs-Zulassungs-Ordnung zwingend an jedes verkehrssichere Fahrrad?',
    '✅ Zwei unabhängige Bremsen, helltönende Klingel, weißer Scheinwerfer + Frontreflektor, rotes Rücklicht + Rückstrahler, gelbe Pedal- & Speichenreflektoren',
    ['❌ Nur eine Hinterradbremse, ein Getränkehalter, eine laute Musikbox am Lenker und ein Tachometer',
     '❌ Mindestens 18 Gänge, ein Gepäckkorb vorne und ein blinkendes blaues Licht auf dem Schutzblech',
     '❌ Nur zwei aufgepumpte Reifen – Licht und Reflektoren braucht man auch nachts überhaupt nicht'],
    'Prüfe die 4 Sicherheitsbereiche: Bremsen (2×), Warnen (Klingel), aktives Licht (vorne weiß/hinten rot) und Reflektoren (vorne/hinten/Pedale/Räder)!',
    'Erst mit zwei unabhängigen Bremsen, Klingel, funktionierender Lichtanlage und allen vorgeschriebenen Reflektoren ist das Rad verkehrssicher.'),
  makeQ('⚙️ Wie wird deine Tretkraft beim Fahrrad von den Pedalen auf das Fahrrad-Antriebsrad übertragen?',
    '⛓️ Von den Pedalen über das vordere Kettenblatt durch die Fahrradkette auf das hintere Zahnrad (Ritzel) am Hinterrad',
    ['⛓️ Von den Pedalen über einen Gummiriemen direkt auf die Gabel des Vorderrads',
     '🧲 Ausschließlich durch Magnetwellen ohne jede mechanische Verbindung zum Hinterrad',
     '💨 Durch Luftschläuche im Rahmen, die das Vorderrad mit Druckluft vorwärtsschieben'],
    'Welches der beiden Räder wird beim Treten beim normalen Fahrrad angetrieben?',
    'Der Kettenantrieb überträgt die Kraft formschlüssig vom vorderen Kettenblatt über die Kette auf das hintere Ritzel des Hinterrads.'),
  makeQ('⛰️ Du fährst mit Kettenschaltung einen steilen Berg hinauf. Welche Zahnrad-Kombination wählst du für einen leichten „Berggang“?',
    '⚙️ Vorne ein KLEINES Kettenblatt und hinten ein GROSSES Ritzel (leichtes Treten, aber weniger Strecke pro Pedalrunde)',
    ['⚙️ Vorne das GRÖSSTE Kettenblatt und hinten das KLEINSTE Ritzel (schwerster Schnellgang für Bergabfahrt)',
     '⚙️ Kette komplett abnehmen, weil ein Fahrrad bergauf ohne Kette leichter rollt',
     '⚙️ Die Größe der Zahnräder ändert die benötigte Tretkraft am Berg überhaupt nicht'],
    'Kleines Zahnrad treibt großes Zahnrad an = Kraft sparen (dafür öfter treten)!',
    'Im kleinen Gang (vorne klein, hinten groß) dreht sich das Hinterrad pro Tritt weniger weit, dafür benötigst du deutlich weniger Pedalkraft.'),
  makeQ('🛑 Wie funktioniert eine Felgenbremse am Fahrrad physikalisch – und in welche Energieform wird deine Bewegungsenergie dabei umgewandelt?',
    '🔥 Zwei Bremsbeläge pressen kräftig gegen die Metallfelge; durch starke Gleitreibung wird Bewegung in Wärme umgewandelt',
    ['❄️ Die Bremsklötze kühlen den Gummireifen ab, sodass die Bewegungsenergie spurlos verschwindet',
     '🧲 Die Bremsklötze stoßen die Speichen berührungslos ab und laden damit die Fahrradklingel auf',
     '🪝 Ein kleiner Metallhaken rastet zwischen den Speichen ein und blockiert das Rad schlagartig'],
    'Fühlt man nach einer langen Bremsung vorsichtig an Felge oder Bremsscheibe, spürt man deutlich, wohin die Energie ging!',
    'Reibung zwischen Bremsbelag und Felge (bzw. Bremsscheibe) bremst die Drehung ab und wandelt Bewegungsenergie in Wärmeenergie um.'),
  makeQ('🌧️ Warum brauchen Fahrradreifen ein griffiges Profil – und warum solltest du bei Nässe in Kurven besonders vorsichtig bremsen?',
    '🛞 Das Profil verdrängt Wasser für gute Haftreibung; bei Nässe, Laub oder Sand rutscht ein scharf gebremstes Vorderrad leicht weg!',
    ['🛞 Ganz glatt abgefahrene Reifen haften auf nassem Herbstlaub doppelt so sicher wie Profilreifen',
     '🛑 In nassen Kurven sollte man ausschließlich die Vorderradbremse ruckartig voll durchziehen',
     '💧 Regenwasser wirkt auf Asphalt wie Klebstoff und halbiert den Bremsweg jedes Fahrrads'],
    'Bremse vorausschauend mit BEIDEN Bremsen gefühlvoll vor der Kurve statt ruckartig mitten in Schräglage!',
    'Nässe, Rollsplitt und Laub verringern die Haftreibung zwischen Reifen und Fahrbahn stark – der Bremsweg verlängert sich und Rutschgefahr steigt.'),
  makeQ('➕ An einer gleichberechtigten Kreuzung OHNE Ampeln und OHNE Vorfahrtsschilder treffen sich zwei Radfahrer. Welche Grundregel gilt?',
    '➡️ „Rechts vor links“: Wer von rechts kommt, hat Vorfahrt!',
    ['⬅️ „Links vor rechts“: Wer von links kommt, darf immer zuerst durchfahren',
     '🏎️ Immer derjenige, der schneller fährt und lauter klingelt, hat automatisch Vorfahrt',
     '🛑 Beide müssen absteigen und ihre Fahrräder zu Fuß nach Hause schieben'],
    'Schau an unbeschilderten Kreuzungen in Wohngebieten immer besonders aufmerksam nach RECHTS!',
    'Ohne Verkehrszeichen oder Ampel gilt im Straßenverkehr die Grundregel „Rechts vor links“.'),
  makeQ('🔶🔺 Welche Bedeutung haben das gelb-weiße Rautenschild („Spiegelei“) und das auf der Spitze stehende Dreieck mit rotem Rand?',
    '🔶 Gelbe Raute = Vorfahrtsstraße (du hast Vorfahrt) • 🔻 Umgedrehtes Dreieck = „Vorfahrt gewähren!“ (Querverkehr vorlassen)',
    ['🔶 Gelbe Raute = Parkverbot für Fahrräder • 🔻 Umgedrehtes Dreieck = Spielstraße ohne Autos',
     '🔶 Gelbe Raute = Sackgasse • 🔻 Umgedrehtes Dreieck = Du hast an dieser Kreuzung Vorfahrt',
     '🔶 Beide Schilder gelten ausschließlich für Lastwagen und niemals für Radfahrende'],
    'Das auf der Spitze stehende Dreieck („Vorfahrt gewähren“) und das achteckige STOP-Schild erkennt man sogar von hinten an ihrer besonderen Form!',
    'Auf der Vorfahrtsstraße hast du Vorrang; bei „Vorfahrt gewähren“ musst du verlangsamen und Vorfahrtsberechtigte durchlassen (bei STOP zwingend anhalten!).'),
  makeQ('↩️ Welche geordnete Schrittfolge („8 Punkte des Linksabbiegens“) macht das Linksabbiegen mit dem Fahrrad sicher?',
    '👀 1. Schulterblick zurück → 2. Deutliches Handzeichen links → 3. Einordnen zur Mitte → 4. Vorfahrt/Gegenverkehr prüfen → 5. Nochmals Schulterblick → 6. Im weiten Bogen abbiegen',
    ['🙈 Ohne Umschauen und ohne Handzeichen schräg über die linke Gegenfahrbahn abkürzen',
     '🤚 Erst mitten in der engen Kurve mit beiden Händen loslassen und winken, ohne vorher zurückzuschauen',
     '🛑 Auf der rechten Spur voll bremsen, die Augen schließen und rückwärts über die Kreuzung rollen'],
    'Warum kommt der 1. Schulterblick IMMER noch VOR dem Handzeichen und dem Einordnen?',
    'Der erste Schulterblick prüft, ob von hinten gerade jemand überholt; Handzeichen kündigt deine Absicht an; Gegenverkehr hat Vorrang!'),
  makeQ('🚗🚪 Warum hält man beim Radfahren mindestens 1 bis 1,5 Meter Seitenabstand zu am rechten Rand geparkten Autos?',
    '🚪 Plötzlich aufschwingende Autotüren („Dooring“-Unfall) oder ausparkende Fahrzeuge lassen sonst keinen Ausweichraum!',
    ['🧲 Weil der Autolack das Metall des Fahrrads sonst magnetisch an die Beifahrertür zieht',
     '🌬️ Weil dicht neben parkenden Autos ein starker Aufwind das Hinterrad hochhebt',
     '📏 Weil der Asphalt fünfzig Zentimeter neben dem Bordstein aus weichem Gummi besteht'],
    'Eine unachtsam geöffnete Fahrertür ragt plötzlich über einen Meter weit in den Fahrweg hinein!',
    'Ausreichender Sicherheitsabstand zu parkenden Autos schützt vor sich öffnenden Fahrzeugtüren und Personen, die zwischen Autos hervortreten.'),
  makeQ('🚛 Was ist der gefährliche „tote Winkel“ neben rechts abbiegenden Lkw und Bussen – und wie schützt du dich als Radfahrer an der Kreuzung?',
    '⚠️ Ein Bereich seitlich/vor dem Lkw, den der Fahrer trotz Spiegeln kaum einsieht – deshalb HINTER dem Lkw warten statt rechts daneben vorfahren!',
    ['🪞 Ein besonders heller Spiegel, in dem der Lkw-Fahrer Radfahrer dreifach vergrößert sieht',
     '🏁 Eine Einladung, an der roten Ampel schnell noch rechts zwischen Lkw und Bordstein nach vorn zu schlüpfen',
     '🔊 Ein Bereich hinter dem Auspuff, in dem man die Fahrradklingel besonders laut hört'],
    'Merksatz für die Radfahrprüfung: Niemals rechts neben einen blinkenden Lkw oder Bus stellen – dahinter bleiben rettet Leben!',
    'Rechtsabbiegende Großfahrzeuge schwenken weit ein; im toten Winkel neben dem Führerhaus werden Radfahrende leicht übersehen.'),
  makeQ('🌱 Warum gelten Zufußgehen, Fahrradfahren sowie Bus und Bahn („Umweltverbund“) als besonders nachhaltige Mobilität?',
    '🌍 Sie benötigen pro Person viel weniger Platz, Energie und stoßen kein oder deutlich weniger klimaschädliches CO₂ und Lärm aus als Einzelautos',
    ['🚌 Ein voll besetzter Linienbus verbraucht pro Fahrgast zehnmal mehr Treibstoff als fünfzig einzelne Autos',
     '🚲 Fahrradfahren verschmutzt die Stadtluft stärker als Dieselmotoren und verursacht lange Staus',
     '🛣️ Sechsspurige Autobahnen verbrauchen weniger Bodenfläche als ein schmaler Fuß- und Radweg'],
    'Ein einziger Linienbus oder Straßenbahnwagen ersetzt im Stadtverkehr oft 40 bis 60 einzelne Pkw!',
    'Fußwege, Radverkehr und öffentlicher Nahverkehr halten Städte lebenswert, leise, sicher und schützen Luft sowie Klima.'),
  makeQ('🪖 Wie prüfst du vor dem Losfahren mit der „2-Finger-Regel“, ob dein Fahrradhelm richtig auf dem Kopf sitzt?',
    '🪖 Waagerecht aufsetzen (ca. 2 Finger breit über den Augenbrauen), Seitenriemen als Y ums Ohr, unter das Kinn passen noch max. 1–2 Finger',
    ['🧢 Weit in den Nacken schieben, sodass die ganze Stirn frei liegt, und den Kinnriemen offen baumeln lassen',
     '🎩 Schräg über eine dicke Bommelmütze klemmen, sodass er bei jedem Kopfnicken vor die Augen rutscht',
     '🪢 Den Kinnriemen so locker einstellen, dass man eine ganze Faust bequem darunter durchschieben kann'],
    'Ein Helm im Nacken oder mit offenem Riemen rutscht beim Sturz weg und schützt die empfindliche Stirn nicht!',
    'Nur ein waagerecht sitzender, fest angeschnallter Helm bleibt beim Aufprall an Ort und Stelle und schützt Stirn und Schläfen.')
];

const PHY_4_2_GENS = [
  (rng, idx) => {
    const pairs = [
      { front: 36, back: 18, turns: '2 volle Umdrehungen', w1: '1 halbe Umdrehung', w2: '4 volle Umdrehungen', w3: '18 Umdrehungen' },
      { front: 42, back: 14, turns: '3 volle Umdrehungen', w1: '1 Drittel Umdrehung', w2: '2 volle Umdrehungen', w3: '6 volle Umdrehungen' },
      { front: 48, back: 12, turns: '4 volle Umdrehungen', w1: '2 volle Umdrehungen', w2: '1 Viertel Umdrehung', w3: '12 Umdrehungen' },
      { front: 30, back: 15, turns: '2 volle Umdrehungen', w1: '3 volle Umdrehungen', w2: '15 Umdrehungen', w3: '1 einzelne Umdrehung' },
      { front: 24, back: 24, turns: 'genau 1 volle Umdrehung', w1: '2 volle Umdrehungen', w2: '24 Umdrehungen', w3: 'gar keine Umdrehung' },
      { front: 45, back: 15, turns: '3 volle Umdrehungen', w1: '2 volle Umdrehungen', w2: '5 volle Umdrehungen', w3: '1 halbe Umdrehung' }
    ];
    const p = pairs[idx % pairs.length];
    return makeQ(
      `Zahnrad-Übersetzung am Fahrrad (${idx}): Das vordere Kettenblatt hat ${p.front} Zähne, das hintere Ritzel ${p.back} Zähne. Wie oft dreht sich das Hinterrad bei 1 vollen Pedalumdrehung?`,
      `⚙️ ${p.turns}`, [`⚙️ ${p.w1}`, `⚙️ ${p.w2}`, `⚙️ ${p.w3}`],
      `Teile die Zähnezahl vorne (${p.front}) durch die Zähnezahl hinten (${p.back})!`,
      `Bei einer Pedalrunde zieht das Kettenblatt ${p.front} Kettenglieder weiter; für das ${p.back}er-Ritzel ergibt das ${p.front} : ${p.back} = ${p.turns}.`
    );
  },
  (rng, idx) => {
    const trafficCases = [
      { q: 'Du kommst mit dem Rad an eine Kreuzung ohne Schilder und ohne Ampel. Von RECHTS nähert sich ein anderer Radfahrer, der geradeaus will. Was gilt?', a: '➡️ Rechts vor links: Du hältst an und lässt den von rechts kommenden Radfahrer zuerst passieren', w1: '⬅️ Du klingelst laut und fährst ohne Bremsen vor ihm durch', w2: '🏎️ Wer das größere Fahrrad hat, darf immer zuerst fahren', w3: '🚫 An Kreuzungen ohne Schilder darf überhaupt niemand weiterfahren' },
      { q: 'Du fährst auf einer Straße mit dem gelb-weißen Vorfahrtsstraßen-Schild („Spiegelei“) geradeaus. Von rechts steht ein Auto hinter „Vorfahrt gewähren“. Wer fährt zuerst?', a: '🔶 Du hast Vorfahrt auf der Vorfahrtsstraße (beobachtest das Auto aber aufmerksam!)', w1: '🚗 Das Auto von rechts hat trotz „Vorfahrt gewähren“ immer Vorrang', w2: '🛑 Du musst absteigen und das Fahrrad über die Kreuzung tragen', w3: '↩️ Du musst zwingend nach rechts in die Seitenstraße abbiegen' },
      { q: 'Vor dir steht ein blaues rundes Schild mit weißem Fahrrad. Darfst du statt des Radwegs einfach mitten auf der Autostraße daneben fahren?', a: '🚲 Nein, das blaue Gebotsschild schreibt die Benutzung dieses Radwegs verbindlich vor', w1: '🛣️ Ja, blaue Schilder sind nur unverbindliche Dekoration am Straßenrand', w2: '🚫 Das Schild bedeutet „Radfahren streng verboten“ – du musst schieben', w3: '🏎️ Das Schild gilt nur für Motorräder und schnelle Autos' },
      { q: 'Du möchtest nach links in eine Seitenstraße abbiegen. Aus der Gegenrichtung kommt ein Auto geradeaus auf dich zu. Wer darf zuerst fahren?', a: '🚗 Der geradeaus fahrende Gegenverkehr hat Vorrang – du wartest sicher in der Fahrbahnmitte, bis frei ist', w1: '🚲 Linksabbieger dürfen dem Gegenverkehr immer knapp vor die Stoßstange fahren', w2: '🤚 Wer den linken Arm ausstreckt, zwingt alle entgegenkommenden Autos zur Vollbremsung', w3: '🚶 Du fährst auf dem linken Gehweg im Slalom um Fußgänger herum' },
      { q: 'Du überprüfst vor der Radtour dein Fahrrad: Die Kette ist rostig-trocken und im Reifen ist kaum Luft. Was bewirkt das beim Fahren?', a: '🔧 Hohe Reibung! Kette ölen und Reifen kräftig aufpumpen macht das Treten viel leichter und sicherer', w1: '⚡ Ein platter Reifen und eine rostige Kette machen das Fahrrad doppelt so schnell', w2: '🛑 Man sollte die Bremsscheiben kräftig mit Öl einschmieren, damit es leiser bremst (Lebensgefahr!)', w3: '🟰 Luftdruck und Kettenschmierung haben keinerlei Einfluss auf das Radfahren' }
    ];
    const t = trafficCases[idx % trafficCases.length];
    return makeQ(`Radfahrprüfung Praxis (${idx}): ${t.q}`, t.a, [t.w1, t.w2, t.w3], 'Denke an Vorfahrtszeichen, Rechts-vor-links, Vorrang des Gegenverkehrs und Technik-Check (niemals Öl auf Bremsen)!', t.a);
  }
];

// ---------------- WELT 4.3: LICHT, SCHATTEN & SCHALL ----------------
const PHY_4_3_STATICS = [
  makeQ('💡 Worin besteht der Unterschied zwischen „selbstleuchtenden Körpern“ (Lichtquellen) und „beleuchteten Körpern“?',
    '☀️ Lichtquellen (Sonne, Flamme, LED, Glühwürmchen) senden eigenes Licht aus; beleuchtete Körper (Mond, Buch, Katzenauge) werfen fremdes Licht nur zurück',
    ['🪞 Ein Spiegel, der Mond und ein weißes T-Shirt erzeugen auch in einer komplett lichtlosen Kammer eigenes Licht',
     '🕯️ Nur elektrische Lampen sind Lichtquellen; Sonne, Sterne und Kerzenflammen sind bloß beleuchtete Körper',
     '🌑 Schwarze Gegenstände senden unsichtbare Dunkelstrahlen aus, die das Zimmer abends verdunkeln'],
    'Testfrage: Leuchtet ein Fahrrad-Reflektor in einer völlig lichtdichten Kiste von allein?',
    'Ohne Lichtquelle bleibt jeder beleuchtete Körper (auch Mond, Spiegel und Reflektor) dunkel; erst auftreffendes Licht wird von ihm reflektiert.'),
  makeQ('📏 Wie breitet sich Licht in gleichmäßiger Luft aus – und wie entsteht dadurch hinter einer Figur ein scharfer Schatten?',
    '🔦 Licht breitet sich geradlinig nach allen Seiten aus; hinter einem undurchsichtigen Hindernis entsteht ein lichtloser Schattenraum',
    ['〰️ Licht schlängelt sich in engen Kurven um jede Ecke herum, wird aber hinter Holz müde',
     '🌑 Die Taschenlampe schickt neben hellem Licht auch schwarze Schattenstrahlen durch die Figur hindurch',
     '🧲 Der Fußboden zieht die dunkle Farbe der Figur magnetisch als flachen Fleck auf die Erde'],
    'Durch drei hintereinander aufgestellte Pappen mit kleinem Loch fällt Licht nur dann, wenn alle drei Löcher auf einer exakt geraden Linie liegen!',
    'Weil Lichtstrahlen geradlinig verlaufen, gelangen sie nicht hinter undurchsichtige Körper – dort entsteht der Schatten.'),
  makeQ('🧸🔦 Wie verändert sich der Schatten einer Spielfigur an der Wand, wenn du die Figur NÄHER an die Taschenlampe heranrückst?',
    '📈 Der Schatten an der Wand wird deutlich GRÖSSER',
    ['📉 Der Schatten an der Wand wird immer winziger, bis er ganz verschwindet',
     '🟰 Die Größe des Schattens bleibt bei jedem Abstand millimetergenau gleich',
     '🙃 Der Schatten dreht sich plötzlich auf den Kopf und wechselt seine Farbe'],
    'Je näher das Hindernis vor der kleinen Lampe steht, desto breiter fächert der blockierte Strahlenkegel dahinter auseinander!',
    'Nahe an der Lichtquelle fängt die Figur einen weiten Lichtwinkel ab – ihr Schatten auf der entfernten Wand wächst stark an.'),
  makeQ('☀️🌳 Wie verändert sich der Schatten eines Baumes auf dem Schulhof an einem sonnigen Tag von morgens über mittags bis abends?',
    '🕰️ Morgens lang (nach Westen), mittags bei hochstehender Sonne am KÜRZESTEN (nach Norden), abends wieder lang (nach Osten)',
    ['🕰️ Mittags um zwölf Uhr ist der Schatten am allerlängsten, morgens und abends verschwindet er ganz',
     '🕰️ Der Schatten zeigt den ganzen Tag unverändert in dieselbe Richtung und behält dieselbe Länge',
     '🕰️ Der Schatten fällt immer direkt auf die Sonne zu statt von der Sonne weg'],
    'Der Schatten fällt immer auf die der Sonne GEGENÜBERLIEGENDE Seite – und flaches Licht macht lange Schatten!',
    'Steht die Sonne morgens/abends tief, wirft der Baum lange Schatten; steht sie mittags hoch im Süden, fällt ein kurzer Schatten nach Norden.'),
  makeQ('💡💡 Was beobachtest du hinter einem Hindernis, wenn es gleichzeitig von ZWEI nebeneinanderstehenden Lampen beleuchtet wird?',
    '🌗 In der Mitte entsteht ein dunkler Kernschatten (gar kein Licht) und an den Rändern hellere Halbschatten (Licht von je einer Lampe)',
    ['☀️ Die beiden Schatten löschen sich gegenseitig komplett aus, sodass die ganze Wand taghell ist',
     '🌑 Es entsteht nur ein einziger pechschwarzer Fleck ohne jeden Übergang wie bei einer einzelnen Lampe',
     '🌈 Hinter jedem Holzklotz entsteht durch zwei weiße Lampen automatisch ein siebenfarbiger Regenbogen'],
    'Genauso sieht man beim Flutlicht im Fußballstadion (4 Lichtmasten) unter jedem Spieler mehrere helle Teilschatten!',
    'Wo keine der beiden Lampen hinleuchtet, liegt dunkler Kernschatten; wo genau eine Lampe hinscheint, die andere aber verdeckt ist, liegt Halbschatten.'),
  makeQ('🪞🔍 Worin unterscheidet sich die Wirkung eines ebenen Spiegels von der einer gewölbten Sammellinse (Lupe)?',
    '🪞 Ein Spiegel wirft Lichtstrahlen zurück (Reflexion); eine Lupe lässt Licht hindurch, bricht es und bündelt es (vergrößert)',
    ['🔍 Eine Glaslupe lässt überhaupt kein Licht hindurch, während ein Wandspiegel Licht durch die Wand leitet',
     '🪞 Ein ebener Badezimmerspiegel stellt dein Gesicht immer auf dem Kopf stehend und zehnfach verkleinert dar',
     '🔥 Mit einem flachen Taschenspiegel im Schatten entzündet man Papier, weil Glas von selbst Hitze erzeugt'],
    'Vorsicht mit Lupen in der Sonne: Sie bündeln Sonnenstrahlen in einem heißen Brennpunkt (Brandgefahr & Gefahr für die Augen)!',
    'Spiegel reflektieren Licht nach dem Prinzip „Einfallswinkel = Ausfallswinkel“; gewölbte Lupenlinsen brechen durchgehendes Licht und vergrößern kleine Dinge.'),
  makeQ('🎸 Wie entsteht jeder Ton oder jedes Geräusch (Schall) – und wie gelangt er bis in unser Ohr?',
    '〰️ Ein Körper schwingt schnell hin und her und überträgt diese Schwingungen als unsichtbare Schallwellen durch die Luft zum Trommelfell',
    ['⚡ Schall besteht aus kleinen Lichtfunken, die auch durch den völlig luftleeren Weltraum fliegen',
     '🧲 Unsere Ohren saugen Töne magnetisch an, selbst wenn sich an der Gitarrensaite nichts bewegt',
     '🌬️ Nur starker Sturmwind erzeugt Töne; in einem windstillen Zimmer kann man niemals sprechen'],
    'Hältst du eine angeschlagene Stimmgabel oder Gitarrensaite mit den Fingern fest, stoppt die Schwingung – und der Ton verstummt sofort!',
    'Schall entsteht durch mechanische Schwingungen und breitet sich als Druckwelle in Luft, Wasser oder festen Stoffen aus.'),
  makeQ('🎵 Was verändert sich an der Schwingung eines Lineals über der Tischkante, wenn ein Ton HÖHER bzw. wenn ein Ton LAUTER wird?',
    '🎶 Schnelleres Schwingen (mehr Schwingungen pro Sekunde) = höherer Ton • weiteres Ausschwingen = lauterer Ton',
    ['🎶 Langsameres Schwingen = höherer Ton • ganz schwaches Antippen = viel lauterer Ton',
     '🎶 Hohe Töne entstehen ganz ohne Schwingung, nur tiefe Töne lassen das Lineal vibrieren',
     '🎶 Je länger das Lineal über die Kante ragt und langsam wackelt, desto höher piepst der Ton'],
    'Schiebe das Lineal kürzer auf den Tisch: Es schwingt viel schneller und der Ton klingt sofort höher!',
    'Die Schwingungsgeschwindigkeit (Frequenz) bestimmt die Tonhöhe; die Stärke des Ausschlags (Amplitude) bestimmt die Lautstärke.'),
  makeQ('🥫🧵 Warum hört man beim selbstgebauten „Bechertelefon“ das Flüstern am anderen Ende nur dann deutlich, wenn die Schnur STRAFF gespannt ist?',
    '🧵 Nur eine straff gespannte Schnur leitet die feinen Schwingungen des Becherbodens direkt bis zum zweiten Becher weiter',
    ['✂️ Wenn die Schnur schlaff auf dem Fußboden liegt, verwandelt sich die Stimme in lauten Donner',
     '🔋 Durch das Straffziehen fließt elektrischer Batteriestrom durch den Baumwollfaden',
     '🌬️ Die gespannte Schnur ist innen hohl wie ein Gartenschlauch, durch den Luft geblasen wird'],
    'Hält jemand in der Mitte zwei Finger fest an die gespannte Schnur, bremst er die Schwingung und das Flüstern kommt nicht mehr an!',
    'Feste Stoffe und straff gespannte Schnüre leiten mechanische Schallschwingungen erstaunlich gut weiter; eine schlaffe Schnur dämpft sie weg.'),
  makeQ('🐋⚡ Breitet sich Schall eigentlich nur in Luft aus – und was ist viel schneller unterwegs: Licht oder Schall?',
    '⚡ Schall wandert in Wasser und festen Stoffen sogar schneller als in Luft (~340 m/s), aber LICHT (~300.000 km/s) ist fast eine Million Mal schneller!',
    ['🐢 Schall und Licht sind exakt gleich schnell – deshalb hört man Donner immer zeitgleich mit weit entferntem Blitz',
     '🌊 Unter Wasser herrscht völlige Stille, weil Wasser überhaupt keine Schallwellen weiterleitet',
     '🔊 Der Donner ist viel schneller als das Blitzlicht, man sieht den Blitz erst Minuten später'],
    'Deshalb siehst du beim Gewitter zuerst den Blitz aufleuchten und hörst den Donner erst Sekunden später grollen!',
    'Licht erreicht uns praktisch ohne Verzögerung; Schall legt in Luft rund 340 Meter pro Sekunde zurück (ca. 3 Sekunden pro Kilometer).'),
  makeQ('⛰️ Wie entsteht in den Bergen oder in einer großen leeren Sporthalle ein „Echo“?',
    '🔊 Schallwellen treffen auf eine harte Felswand oder Mauer und werden wie ein Ball zu unseren Ohren zurückgeworfen',
    ['👻 Ein versteckter Lautsprecher im Gebirge nimmt unsere Stimme auf und spielt sie verzögert ab',
     '🌲 Weiche Moospolster und Vorhänge werfen den Schall viel stärker zurück als glatte Felswände',
     '🌬️ Der Wind trägt unsere Wörter einmal rund um die ganze Erde, bis sie von hinten wiederkommen'],
    'Weiche Vorhänge, Teppiche und Möbel im Wohnzimmer schlucken den Schall – deshalb hallt ein frisch ausgeräumtes leeres Zimmer so stark!',
    'Glatte, harte Flächen reflektieren Schallwellen (Nachhall und Echo); weiche, poröse Stoffe schlucken Schall.'),
  makeQ('👂🛡️ Wie ist unser Ohr im Inneren empfindlich aufgebaut – und warum schadet dauerhafter starker Lärm (z. B. zu laute Kopfhörer) dem Gehör?',
    '🎧 Das Trommelfell gibt Schwingungen über winzige Gehörknöchelchen an feine Sinneshärchen der Hörschnecke weiter, die bei Überlastung dauerhaft abknicken können',
    ['🦴 Im Ohr sitzt ein massiver Stahlamboss, der durch laute Knallgeräusche immer kräftiger und gesünder trainiert wird',
     '🌱 Beschädigte Hörsinneszellen im Innenohr wachsen wie Fingernägel jede Woche vollständig neu nach',
     '🔇 Lärm über Kopfhörer ist völlig ungefährlich, weil der Schall dabei nicht durch das Zimmer fliegt'],
    'Einmal zerstörte feine Haarsinneszellen in der Hörschnecke wachsen beim Menschen nicht wieder nach!',
    'Ruhepausen für die Ohren, gemäßigte Kopfhörerlautstärke, Abstand zu Knallkörpern/Boxen und Gehörschutz bei Baulärm schützen dein Gehör lebenslang.')
];

const PHY_4_3_GENS = [
  (rng, idx) => {
    const sec = pick(rng, [3, 6, 9, 12, 15]);
    const km = sec / 3;
    const askDist = idx % 2 === 0;
    return askDist
      ? makeQ(
          `Gewitter-Faustregel (${idx}): Du siehst einen Blitz und zählst genau ${sec} Sekunden, bis der Donner zu hören ist (Schall legt in 3 s rund 1 km zurück). Wie weit ist das Gewitter etwa entfernt?`,
          `⛈️ Etwa ${km} Kilometer (${(km * 1000).toLocaleString('de-DE')} m)`,
          [`⛈️ Etwa ${sec * 3} Kilometer`, `⛈️ Direkt über deinem Dach (0 Meter)`, `⛈️ Etwa ${sec * 10} Kilometer`],
          `Teile die gezählten Sekunden (${sec}) durch 3!`,
          `Da Schall in Luft ca. 340 m/s schafft (≈ 1 km in 3 Sekunden), entsprechen ${sec} Sekunden rund ${sec} : 3 = ${km} km Entfernung.`
        )
      : makeQ(
          `Echo- & Donnerzeit (${idx}): Ein Blitz schlägt in ${km} km Entfernung ein. Nach wie vielen Sekunden hörst du ungefähr den Donner rollen (Faustregel: 3 Sekunden pro Kilometer)?`,
          `⏱️ Nach etwa ${sec} Sekunden`,
          [`⏱️ Nach etwa ${km} Stunden`, `⏱️ Noch VOR dem sichtbaren Lichtblitz`, `⏱️ Nach etwa ${sec * 4} Sekunden`],
          `Rechne 3 Sekunden mal ${km} Kilometer!`,
          `Das Blitzlicht siehst du sofort; der Schall benötigt für ${km} km etwa ${km} · 3 s = ${sec} Sekunden.`
        );
  },
  (rng, idx) => {
    const lightSources = [
      '☀️ Die leuchtende Sonne am Himmel',
      '🕯️ Die brennende Flamme einer Wachskerze',
      '🔦 Eine eingeschaltete LED-Taschenlampe',
      '🌟 Ein ferner Fixstern am klaren Nachthimmel',
      '🪲 Ein blinkendes Glühwürmchen in einer Sommernacht',
      '🔥 Ein glühendes Holzscheit im Lagerfeuer'
    ];
    const reflectors = [
      '🌕 Der helle Vollmond am Nachthimmel',
      '🪞 Ein glatter Wandspiegel im Flur',
      '🦺 Die silbernen Reflektorstreifen einer Warnweste',
      '📖 Eine aufgeschlagene weiße Buchseite',
      '🚲 Ein gelbes Katzenauge an den Fahrradpedalen',
      '🪙 Eine blank polierte Goldmünze'
    ];
    const askSource = idx % 2 === 0;
    const s1 = lightSources[idx % lightSources.length];
    const s2 = lightSources[(idx + 2) % lightSources.length];
    const s3 = lightSources[(idx + 4) % lightSources.length];
    const r1 = reflectors[idx % reflectors.length];
    const r2 = reflectors[(idx + 2) % reflectors.length];
    const r3 = reflectors[(idx + 4) % reflectors.length];

    return askSource
      ? makeQ(`Lichtforscher (${idx}): Welches Objekt ist eine echte SELBSTLEUCHTENDE Lichtquelle?`, s1, [r1, r2, r3], 'Was leuchtet auch in einem stockdunklen Raum ganz von allein ohne fremdes Anstrahlen?', `${s1} erzeugt eigenes Licht; die anderen drei werfen nur auftreffendes Licht zurück.`)
      : makeQ(`Lichtforscher (${idx}): Welches Objekt leuchtet NICHT selbst, sondern wirft nur fremdes Licht zurück (beleuchteter Körper)?`, r1, [s1, s2, s3], 'Achtung Klassiker: Auch Mond, Spiegel und Katzenaugen bleiben ohne fremde Lichtquelle völlig dunkel!', `${r1} ist keine eigene Lichtquelle, sondern reflektiert auftreffendes Licht.`);
  },
  (rng, idx) => {
    const exp = [
      { q: 'Du rückst eine Holzfigur von der nahen Taschenlampe weiter weg, näher an die weiße Zimmerwand heran. Was macht ihr Schatten an der Wand?', a: '📉 Der Schatten wird KLEINER und am Rand schärfer', w1: '📈 Der Schatten wächst auf das Zehnfache an', w2: '🌈 Der Schatten verwandelt sich in weißes Licht', w3: '🙃 Der Schatten springt an die gegenüberliegende Decke' },
      { q: 'Du bläst über zwei Glasflaschen: Flasche A ist fast voll mit Wasser (kurze Luftsäule), Flasche B ist fast leer (lange Luftsäule). Welche klingt höher?', a: '🎵 Flasche A mit der kurzen Luftsäule schwingt schneller und klingt HÖHER', w1: '🎵 Flasche B mit der großen Luftsäule klingt viel höher', w2: '🔇 Aus Glasflaschen lässt sich durch Anblasen kein Ton erzeugen', w3: '🟰 Beide Flaschen erzeugen exakt denselben Ton' },
      { q: 'Ein Wecker klingelt unter einer luftdichten Glasglocke, aus der eine Pumpe die gesamte Luft heraussaugt (Vakuum). Was beobachtest du?', a: '👀🔇 Man sieht den Klöppel noch schlagen, hört aber keinen Ton mehr (Schall braucht ein Medium, Licht nicht!)', w1: '👂🌑 Man hört das Klingeln doppelt so laut, sieht den Wecker aber nicht mehr', w2: '💥 Die Schallwellen sprengen ohne Luft sofort die dicke Glasglocke', w3: '🟰 Sowohl Licht als auch Ton verschwinden im Vakuum vollständig' },
      { q: 'Du schaust in einen normalen flachen Löffel: einmal in die vertiefte Innenseite (Hohlspiegel) und einmal auf die gewölbte Rückseite. Was fällt auf?', a: '🥄 Auf der gewölbten Rückseite stehst du aufrecht verkleinert; in der tiefen Höhlung steht dein Spiegelbild aus etwas Abstand auf dem Kopf!', w1: '🥄 Beide Seiten zeigen exakt dasselbe unveränderte Bild wie ein ebener Badspiegel', w2: '🥄 Metalllöffel können überhaupt kein Licht spiegeln', w3: '🥄 Auf beiden Seiten sieht man nur die Rückseite des eigenen Kopfes' }
    ];
    const e = exp[idx % exp.length];
    return makeQ(`Licht- & Schall-Labor (${idx}): ${e.q}`, e.a, [e.w1, e.w2, e.w3], 'Überlege mit Strahlenverlauf bzw. Schwingungsgeschwindigkeit und Schallträger!', e.a);
  }
];

// ---------------- WELT 4.4: ENERGIE, RESSOURCEN & WELTMARKT ----------------
const PHY_4_4_STATICS = [
  makeQ('⚡ Was gilt für „Energie“ in Natur und Haushalt grundsätzlich (z. B. beim Wasserkocher, Fahrradfahren oder einer Solarlampe)?',
    '🔄 Energie geht nicht aus dem Nichts hervor und verschwindet nicht, sondern wird von einer Form in andere Formen umgewandelt',
    ['✨ Ein Elektromotor erschafft Energie völlig aus dem Nichts ohne jede Stromquelle oder Nahrung',
     '🗑️ Beim Einschalten einer Lampe löst sich die elektrische Energie spurlos ohne Licht und Wärme auf',
     '🧊 Nur elektrischer Strom ist Energie; Wärme, Licht, Bewegung und Nahrung enthalten keine Energie'],
    'Verfolge die Kette: Nahrung → Muskelbewegung → Dynamo → elektrischer Strom → Licht + Wärme!',
    'Wir wandeln Energieformen ineinander um (z. B. elektrische Energie im Wasserkocher in Wärmeenergie, in der LED in Lichtenergie).'),
  makeQ('🌱 Welche Energiequellen zählen zu den „erneuerbaren (regenerativen) Energien“ – und welche zu den endlichen „fossilen Brennstoffen“?',
    '☀️🌬️🌊 Erneuerbar: Sonne, Wind, Wasserkraft, Biomasse, Erdwärme • 🪨🛢️ Fossil (endlich & CO₂-intensiv): Kohle, Erdöl, Erdgas',
    ['🛢️🪨 Erneuerbar: Benzin, Diesel, Steinkohle und Braunkohle • ☀️ Fossil: Sonnenlicht und Windkraft',
     '🔋 Einweg-Batterien aus dem Supermarkt wachsen auf Feldern nach und zählen zur Wasserkraft',
     '💨 Erdgas und Erdöl bilden sich in jedem Keller über Nacht vollständig klimaneutral neu'],
    'Fossile Brennstoffe entstanden über Jahrmillionen aus urzeitlichen Pflanzen/Kleinstlebewesen und setzen beim Verbrennen gespeichertes CO₂ frei!',
    'Erneuerbare Energien stehen dauerhaft zur Verfügung und verursachen im Betrieb kaum Treibhausgase.'),
  makeQ('☀️⚡ Worin unterscheiden sich auf einem Hausdach eine „Photovoltaik-Anlage (Solarzellen)“ und eine „Solarthermie-Anlage (Sonnenkollektor)“?',
    '⚡ Photovoltaik wandelt Sonnenlicht direkt in elektrischen STROM um; Solarthermie erwärmt Flüssigkeit für WARMWASSER/Heizung',
    ['🔥 Photovoltaik verbrennt Holz auf dem Dach; Solarthermie kühlt das Dach im Winter mit Eis',
     '💨 Beide Anlagen drehen sich im Wind wie kleine Propeller und fangen nur Regenwasser auf',
     '🌙 Photovoltaik erzeugt ausschließlich bei Neumond in dunklen Winternächten elektrischen Strom'],
    'Wort-Tipp: „Photo + Volt“ = Licht zu Spannung/Strom; „Thermie“ (wie Thermometer) = Wärme!',
    'Solarzellen (Photovoltaik) liefern sauberen Solarstrom; Sonnenkollektoren (Solarthermie) nutzen die Sonnenwärme für Dusch- und Heizwasser.'),
  makeQ('🔋🏠 Warum kombiniert man Windräder und Solaranlagen heute zunehmend mit großen Batteriespeichern, Pumpspeichern und intelligenten Netzen?',
    '🌤️ Weil Sonne und Wind je nach Tageszeit und Wetter schwanken – Speicher heben Überschüsse für windstille Nachtstunden auf!',
    ['🛑 Weil Solarstrom sonst zu schwer für normale Kupferkabel wäre und die Masten umbiegt',
     '❄️ Weil Windräder nur im Hochsommer drehen dürfen und im Herbst komplett abgebaut werden',
     '🔌 Weil Strom aus Sonne und Wind eine ganz andere Farbe hat als Strom aus Kraftwerken'],
    'Mittags im Sommer liefern Solardächer oft viel mehr Strom als gerade gebraucht wird – abends braucht man ihn dann!',
    'Stromspeicher (Akkus, Pumpspeicherwerke, grüner Wasserstoff) gleichen Schwankungen von Wind und Sonne zuverlässig aus.'),
  makeQ('♻️ Was versteht man unter „Kreislaufwirtschaft & Recycling“ – und warum steht „Vermeiden & Wiederverwenden“ sogar noch VOR dem Recyceln?',
    '♻️ Recycling gewinnt aus getrenntem Müll Rohstoffe zurück (spart Energie/Natur); noch besser ist es, Müll gar nicht erst entstehen zu lassen!',
    ['🗑️ Alles ungetrennt in eine einzige Tonne werfen und im Wald vergraben schont Rohstoffe am besten',
     '🏭 Aus neuem Bauxit-Erz Aluminium zu schmelzen braucht viel weniger Energie als Alu-Recycling',
     '📦 Einwegbecher, die man nach fünf Minuten wegwirft, sparen mehr Rohstoffe als eine Mehrwegflasche'],
    'Beispiel Aluminium oder Glas: Einschmelzen von Altmetall/Altglas spart bis zu 95 % Energie bzw. wertvollen Quarzsand und Bauxit!',
    'Reihenfolge für Ressourcenschutz: 1. Müll vermeiden, 2. Dinge lange nutzen/reparieren (Mehrweg), 3. sauber trennen und recyceln.'),
  makeQ('📱 Welche wertvollen Schätze schlummern in alten, kaputten Smartphones und Elektrogeräten in der Schublade – und wohin gehören sie?',
    '🥇 Metalle wie Kupfer, Gold, Silber, Kobalt und Lithium – sie gehören kostenlos zum Wertstoffhof/Handel ins Elektro-Recycling (nie in den Hausmüll!)',
    ['🪨 Nur gewöhnlicher Gartensand und Sägespäne – deshalb wirft man alte Handys einfach in die Biotonne',
     '💧 Flüssiges Trinkwasser – man spült alte Elektronik am besten über das Waschbecken hinunter',
     '🌲 Nachwachsende Baumrinde, die auf dem Komposthaufen in zwei Wochen zu Blumenerde verrottet'],
    'Außerdem können beschädigte Lithium-Akkus im normalen Hausmüllwagen gefährliche Brände auslösen!',
    'Elektroschrott ist eine wertvolle Rohstoffmine: Fachgerechte Rückgabe ermöglicht Metall-Recycling und verhindert Schadstoffaustritt.'),
  makeQ('🍌🚢 Welchen weiten Weg legt eine Banane oder Kakaobohne meist zurück, bis sie bei uns im Laden liegt?',
    '🌍 Anbau in tropischen Ländern → Ernte → Kühl-Containerschiff über den Ozean → Reiferei/Verarbeitung in Europa → Lkw zum Supermarkt',
    ['🚜 Sie wächst im Winter auf offenen Brandenburger Äckern direkt neben Kartoffeln und Grünkohl',
     '🚲 Ein Fahrradkurier fährt jede einzelne Kiste Bananen über eine Brücke aus Südamerika nach Berlin',
     '🏭 Bananen und Kakao werden künstlich aus Kalkstein und Wasser im Wasserwerk zusammengerührt'],
    'Bananenstauden und Kakaobäume brauchen ganzjährig feuchtwarmes, frostfreies Tropenklima rund um den Äquator!',
    'Tropische Produkte reisen tausende Kilometer über Weltmeere und Handelsketten – deshalb sollte kein Lebensmittel verschwendet werden.'),
  makeQ('🤝 Wofür setzt sich der „Faire Handel“ (erkennbar z. B. am Fairtrade-Siegel auf Bananen, Kakao oder Kaffee) in den Anbauländern ein?',
    '⚖️ Gerechtere Mindestpreise für Bauernfamilien, Verbot ausbeuterischer Kinderarbeit, Arbeitsschutz und Prämien für Schulen/Brunnen',
    ['💰 Dass die Zwischenhändler alles Geld behalten und die Kleinbauern weniger als die Erntekosten bekommen',
     '✈️ Dass jede einzelne Frucht extra dreimal mit dem Flugzeug um die Welt geflogen werden muss',
     '🍬 Dass Schokolade aus fairem Handel überhaupt keinen echten Kakao mehr enthalten darf'],
    'Beim billigen Weltmarktpreis bleibt bei den Kakaobauern oft kaum genug zum Leben und für den Schulbesuch der Kinder übrig!',
    'Fairer Handel stärkt Kleinbauern und Plantagenarbeiter durch verlässliche Bezahlung, soziale Standards und umweltschonenderen Anbau.'),
  makeQ('👕 Dein Baumwoll-T-Shirt hat im Etikett „Made in Bangladesh“ stehen. Welche Stationen gehören zur globalen „ textilen Lieferkette“?',
    '🧵 Baumwollfeld (Ernte/Wasser) → Spinnerei & Weberei → Färberei → Näherei → Containerschiff → Geschäft → Nutzung & Weitergabe/Recycling',
    ['🐑 T-Shirts aus Baumwolle werden direkt als fertige Hemden von heimischen Schafen auf der Wiese geschoren',
     '🖨️ Jeder Supermarkt druckt seine Baumwollkleidung morgens im Keller aus altem Zeitungspapier aus',
     '🌲 Baumwolle sind dünne Holzspäne von Kiefern, die ohne Wasser und ohne Nähen zusammenhalten'],
    'Viele Menschen in verschiedenen Ländern arbeiten an einem einzigen Kleidungsstück – „Fast Fashion“ zum Wegwerfen verschwendet ihre Arbeit und Natur!',
    'Kleidung lange tragen, tauschen (Secondhand) oder flicken schont Wasser, Klima und respektiert die Arbeit entlang der Lieferkette.'),
  makeQ('📜 Was besagt die UN-Kinderrechtskonvention, der fast alle Staaten der Erde (auch Deutschland) zugestimmt haben?',
    '🧒 Jedes Kind weltweit hat eigene Rechte – z. B. auf Bildung, Gesundheit, Schutz vor Gewalt/Ausbeutung, Spiel/Freizeit und Mitbestimmung!',
    ['🚫 Kinder haben erst ab ihrem achtzehnten Geburtstag Rechte und dürfen vorher nirgends ihre Meinung sagen',
     '🏭 Kinder ab sieben Jahren müssen weltweit zehn Stunden täglich in Bergwerken und Fabriken arbeiten',
     '📚 Nur Kinder mit sehr guten Mathenoten haben ein Recht auf sauberes Wasser, Medizin und Pausen'],
    'Schutzrechte, Förderrechte (Schule/Gesundheit) und Beteiligungsrechte (Mitreden bei Dingen, die Kinder betreffen) gelten für ALLE Kinder!',
    'Die UN-Kinderrechte schützen Kinder vor ausbeuterischer Kinderarbeit und Gewalt und sichern ihr Recht auf Bildung, Fürsorge und Beteiligung.'),
  makeQ('🔌 Was versteht man im Haushalt unter heimlichem „Stand-by-Verbrauch“ – und wie vermeidet man ihn leicht?',
    '🔴 Manche Geräte verbrauchen im Bereitschaftsmodus rund um die Uhr Strom – eine abschaltbare Steckerleiste trennt sie komplett vom Netz',
    ['💡 Wenn man eine Deckenlampe ausschaltet, verbraucht sie ausgeschaltet zehnmal mehr Strom als beim Leuchten',
     '🔋 Ein ausgestecktes Ladekabel auf dem Holztisch saugt drahtlos Strom durch die Luft aus der Steckdose',
     '🧊 Der Kühlschrank sollte jede Nacht komplett ausgesteckt werden, damit die Milch schneller warm wird'],
    'Achte auf kleine dauerhaft leuchtende rote Lämpchen oder warm bleibende Netzteile an Fernseher, Konsole und Monitoren!',
    'Richtiges Ausschalten (z. B. per Kippschalter-Steckdosenleiste) spart übers Jahr viele Kilowattstunden Strom, ohne auf Komfort zu verzichten.'),
  makeQ('🥖 Warum ist das Vermeiden von Lebensmittelverschwendung (z. B. Brot richtig lagern, Reste verwerten, bedarfsgerecht einkaufen) aktiver Klima- und Ressourcenschutz?',
    '🌾 In jedem weggeworfenen Essen stecken Ackerfläche, Wasser, Dünger, Erntearbeit, Kühlung und Transportenergie, die umsonst verbraucht wurden',
    ['🗑️ Weggeworfenes frisches Brot verwandelt sich in der Müllverbrennung automatisch wieder in Weizenkörner',
     '🛒 Supermärkte bekommen vom Regen kostenlose Lebensmittel ohne jeden Energie- und Wasseraufwand geliefert',
     '❄️ Abgelaufenes Mindesthaltbarkeitsdatum bedeutet immer, dass ein Joghurt Punkt Mitternacht giftig explodiert'],
    'Tipp zum Mindesthaltbarkeitsdatum (MHD): „Mindestens haltbar bis“ heißt NICHT „sofort wegwerfen ab“ – erst schauen, riechen, probieren!',
    'Wer mit seinen Sinnen prüft, richtig kühlt und Vorräte aufbraucht, schont Geldbeutel, Klima, Wasser und weltweite Ackerflächen.')
];

const PHY_4_4_GENS = [
  (rng, idx) => {
    const chains = [
      { dev: '💡 eine eingeschaltete LED-Schreibtischlampe', trans: '⚡ Elektrische Energie → 💡 Lichtenergie (und sehr wenig Wärme)', w1: '💨 Windenergie → 🪨 Lageenergie von Steinen', w2: '🔊 Schallenergie → 🔋 Batterie-Chemie', w3: '🧊 Kälteenergie → 🌊 Wasserkraft' },
      { dev: '🫖 ein elektrischer Wasserkocher in der Küche', trans: '⚡ Elektrische Energie → 🔥 Wärmeenergie des heißen Wassers', w1: '🔥 Wärmeenergie → ⚡ Elektrischer Strom fürs Netz', w2: '☀️ Lichtenergie → 🧲 Magnetismus im Glas', w3: '🔊 Schallenergie → ❄️ Eisbildung' },
      { dev: '🌬️ ein großes Windrad (Windkraftanlage) auf dem Feld', trans: '💨 Bewegungsenergie des Windes → 🔄 Drehung → ⚡ Elektrische Energie', w1: '⚡ Elektrischer Strom → 💨 Es bläst als riesiger Ventilator Wind übers Land', w2: '🔥 Verbrennung von Kohle im Turm → 💡 Laserlicht', w3: '🧂 Salzwasser → 🔋 Benzin im Rotor' },
      { dev: '☀️ eine Photovoltaik-Solarzelle auf dem Schuldach', trans: '☀️ Strahlungsenergie (Sonnenlicht) → ⚡ Elektrische Energie', w1: '⚡ Elektrische Energie → ☀️ Sie beleuchtet nachts die Wolken', w2: '💨 Windkraft → 🔊 Laute Musik auf dem Dach', w3: '🪨 Schwerkraft der Dachziegel → 🔥 Erdgas' },
      { dev: '🚲 dein Körper und der Nabendynamo beim abendlichen Radfahren', trans: '🍎 Chemische Energie (Nahrung) → 🦵 Muskelbewegung → ⚡ Strom → 💡 Licht', w1: '💡 Scheinwerferlicht → ⚡ Strom → 🍎 Es entsteht ein Apfel im Korb', w2: '🧲 Erdmagnetfeld → 🔥 Benzin im Fahrradrahmen', w3: '❄️ Kalte Nachtluft → 🔋 Aufladung der Reifenluft' },
      { dev: '🔊 ein Lautsprecher beim Abspielen eines Liedes', trans: '⚡ Elektrische Energie → 〰️ Mechanische Membranschwingung (Schallenergie)', w1: '🔊 Schallenergie → 🛢️ Flüssiges Erdöl im Kabel', w2: '☀️ Sonnenlicht → 🧊 Gefrierendes Wasser', w3: '🪨 Lageenergie → 🧲 Magnetische Stille' }
    ];
    const c = chains[idx % chains.length];
    return makeQ(
      `Energiewandler im Alltag (${idx}): Welche Energieumwandlung findet statt, wenn ${c.dev} arbeitet?`,
      c.trans, [c.w1, c.w2, c.w3],
      'Frage dich immer: Welche Energieform geht HINEIN – und welche nutzbare Energieform kommt HERAUS?',
      `Richtige Energiekette: ${c.trans}.`
    );
  },
  (rng, idx) => {
    const cycles = [
      { raw: '🔵 Altpapier und flach gefaltete Pappkartons aus der blauen Tonne', prod: '📓 Recycling-Schulhefte, Zeitungen, Toilettenpapier und neue Kartons (schont Wälder, Wasser & Energie!)', w1: '🪟 Durchsichtige Fensterscheiben für Hochhäuser', w2: '🔩 Eiserne Eisenbahnschienen für den ICE', w3: '🛢️ Flüssiges Benzin für Lastwagen' },
      { raw: '🟢 Leere Einweg-Glasflaschen und Konservengläser aus dem Altglascontainer', prod: '🫙 Eingeschmolzen entstehen ohne Qualitätsverlust immer wieder neue Glasflaschen und Gläser', w1: '👕 Weiche Baumwoll-Pullover zum Anziehen', w2: '🪵 Massive Holzbalken für Dachstühle', w3: '🌱 Frischer Blumendünger für den Kompost' },
      { raw: '🟤 Pflanzliche Küchenreste, Laub und Grünschnitt aus der Biotonne', prod: '🌱 Nährstoffreiche Komposterde (Humus) und in Biogasanlagen sogar klimafreundliches Biogas!', w1: '📱 Neue Touchscreens für Smartphones', w2: '🥫 Glänzende Getränkedosen aus Aluminium', w3: '🪟 Isolierglas für Hausfenster' },
      { raw: '♻️ Abgegebene PET-Pfandflaschen aus dem Leergutautomaten im Supermarkt', prod: '🧴 Mehrwegflaschen werden gewaschen & bis zu 50× neu befüllt; Einweg-PET wird zu neuem Kunststoffgranulat/Fasern recycelt', w1: '🪨 Sie werden alle zu Pflastersteinen aus Granit gepresst', w2: '🌊 Sie werden gesammelt im nächsten Badesee versenkt', w3: '🌲 Daraus wachsen auf dem Acker neue Holzbäume' },
      { raw: '🔋 Alte Batterien, Akkus und ausrangierte Kleingeräte aus der Wertstoffsammlung', prod: '🔩 Rückgewinnung wichtiger Metalle (z. B. Zink, Eisen, Kupfer, Kobalt, Nickel) und sicherer Einschluss von Schadstoffen', w1: '🥖 Mehl für die nächste Bäckerei in der Nachbarschaft', w2: '🌧️ Sauberes Regenwasser für den Schulgarten', w3: '📄 Weißes Schreibpapier für den Kunstunterricht' }
    ];
    const cy = cycles[idx % cycles.length];
    return makeQ(
      `Rohstoff-Kreislauf (${idx}): Was wird beim Recycling aus „${cy.raw}“ gewonnen?`,
      cy.prod, [cy.w1, cy.w2, cy.w3],
      'Aus getrennt gesammelten Wertstoffen entstehen passende neue Produkte aus derselben Stoffgruppe!',
      `Wertstoff-Kreislauf: ${cy.prod}.`
    );
  },
  (rng, idx) => {
    const oneWorld = [
      { q: 'Im Februar liegen Erdbeeren aus Nordafrika/Übersee neben gelagerten Äpfeln aus Brandenburg im Laden. Welche Wahl hat die bessere Klimabilanz?', a: '🍎 Die regionalen Äpfel – sie wurden im Herbst hier geerntet und sparten tausende Kilometer Kühltransport', w1: '🍓 Einfliegen von frischen Beeren im Winter spart am meisten Treibstoff', w2: '🟰 Ein Flugtransport über 3.000 km verbraucht genauso wenig Energie wie 30 km aus dem Nachbarkreis', w3: '❄️ Im Winter darf man überhaupt kein Obst oder Gemüse essen' },
      { q: 'Auf einer Tafel Schokolade siehst du das Fairtrade-Siegel. Was bedeutet das für die Kakaobauernfamilien in Westafrika oder Südamerika?', a: '🤝 Fester Mindestpreis + Fairtrade-Prämie für Gemeinschaftsprojekte und Verbot ausbeuterischer Kinderarbeit', w1: '🍫 Dass die Schokolade komplett ohne Kakaobohnen aus der Region stammt', w2: '📦 Dass die Verpackung dreimal schwerer als die Schokolade sein muss', w3: '🚫 Dass Kinder diese Schokolade in Europa nicht kaufen dürfen' },
      { q: 'Deine Klassenvertretung berät mit der Schulleitung über die Neugestaltung der Pausenhof-Spielekiste. Welches UN-Kinderrecht lebt ihr dabei?', a: '🗳️ Das Recht auf Beteiligung, freie Meinungsäußerung und Mitbestimmung bei Themen, die Kinder betreffen', w1: '🚫 Gar keines – Kinder dürfen laut Gesetz niemals Vorschläge in der Schule machen', w2: '🏥 Ausschließlich das Recht auf ärztliche Notfallversorgung im Krankenhaus', w3: '🛂 Das Recht, den Stundenplan komplett abzuschaffen' },
      { q: 'Dein Fahrrad hat einen platten Schlauch und eine kleine Naht am Rucksack ist offen. Was entspricht nachhaltigem Handeln am besten?', a: '🔧 Schlauch flicken und Naht nähen – Reparieren verlängert die Lebensdauer und spart Rohstoffe sowie Geld!', w1: '🗑️ Fahrrad und Rucksack sofort auf den Sperrmüll werfen und beides neu bestellen', w2: '🔥 Den alten Gummischlauch hinter dem Haus im Garten verbrennen', w3: '🛍️ Jeden Monat vorsorglich drei Ersatzrucksäcke auf Vorrat kaufen' }
    ];
    const o = oneWorld[idx % oneWorld.length];
    return makeQ(`Eine Welt & Nachhaltigkeit (${idx}): ${o.q}`, o.a, [o.w1, o.w2, o.w3], 'Denke an Transportwege, Ressourcenschonung durch Reparieren, fairen Handel und Kinderrechte!', o.a);
  }
];

const SACHKUNDE_34_BANKS = {
  phy_3_1: { statics: PHY_3_1_STATICS, gens: PHY_3_1_GENS },
  phy_3_2: { statics: PHY_3_2_STATICS, gens: PHY_3_2_GENS },
  phy_3_3: { statics: PHY_3_3_STATICS, gens: PHY_3_3_GENS },
  phy_3_4: { statics: PHY_3_4_STATICS, gens: PHY_3_4_GENS },
  phy_4_1: { statics: PHY_4_1_STATICS, gens: PHY_4_1_GENS },
  phy_4_2: { statics: PHY_4_2_STATICS, gens: PHY_4_2_GENS },
  phy_4_3: { statics: PHY_4_3_STATICS, gens: PHY_4_3_GENS },
  phy_4_4: { statics: PHY_4_4_STATICS, gens: PHY_4_4_GENS }
};

export function getSachkunde34QuestionsV34(campaignKey, worldId, targetCount = 100) {
  const bankKey = `${campaignKey}_${worldId}`;
  const entry = SACHKUNDE_34_BANKS[bankKey];
  if (!entry) return null;
  return assembleHybridDeck(`v34_sk34_${bankKey}`, entry.statics, entry.gens, targetCount);
}