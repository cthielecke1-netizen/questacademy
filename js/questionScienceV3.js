// js/questionScienceV3.js
// QuestAcademy v3.3 – Hybrid-Fragen-Engine (Teil 2: Sachunterricht 1–4, NaWi 5–6, Physik 8/10–12 + Generator-Boost für Physik 7 & 9)

import { makeQ, pick, randInt, fmtDE, assembleHybridDeck } from './questionEngineV3.js';
import { getSachkunde12QuestionsV34 } from './sachkunde12V34.js';
import { getSachkunde34QuestionsV34 } from './sachkunde34V34.js';
import { getPhysik568QuestionsV34 } from './physik568V34.js';
import { getPhysik1012QuestionsV34 } from './physik1012V34.js';

const SCIENCE_BANKS = {
  // ================ SACHUNTERRICHT KLASSE 1 ================
  phy_1_1: [
    makeQ('Welche sind die fünf klassischen Sinne des Menschen?', 'Sehen, Hören, Riechen, Schmecken und Tasten (Fühlen)', ['Sehen, Laufen, Sprechen, Denken und Schlafen', 'Hören, Schwimmen, Pfeifen, Lesen und Rechnen', 'Sehen, Hören, Hunger, Durst und Müdigkeit'], 'Überlege: Augen, Ohren, Nase, Zunge und Haut!', 'Mit Augen (Sehen), Ohren (Hören), Nase (Riechen), Zunge (Schmecken) und Haut (Tasten) nehmen wir unsere Umwelt wahr.'),
    makeQ('Welches Sinnesorgan warnt dich im Dunkeln, wenn ein Fahrrad von hinten klingelt?', 'Die Ohren (Hörsinn)', ['Die Augen (Sehsinn)', 'Die Zunge (Geschmackssinn)', 'Die Nase (Geruchssinn)'], 'Was kannst du auch mit geschlossenen Augen wahrnehmen?', 'Unsere Ohren nehmen Schall und Warnsignale aus allen Richtungen auf – auch im Dunkeln.'),
    makeQ('Warum können wir in einem komplett stockdunklen Raum ohne jede Lichtquelle nichts sehen?', 'Weil unsere Augen Licht brauchen, das von den Gegenständen in unser Auge fällt.', ['Weil die Gegenstände im Dunkeln ihre Form verlieren.', 'Weil unsere Augenlider im Dunkeln automatisch zufallen.', 'Weil dunkle Luft wie eine feste Mauer wirkt.'], 'Senden unsere Augen eigene Strahlen aus – oder empfangen sie Licht?', 'Ohne Lichtquelle wird kein Licht ins Auge zurückgeworfen, daher bleibt alles unsichtbar.'),
    makeQ('Was gehört zu einem gesunden, kräftigenden Schulfrühstück?', 'Vollkornbrot, Obst oder Gemüse und Wasser oder ungesüßter Tee', ['Nur Gummibärchen und süße Limonade', 'Gar nichts essen und nichts trinken bis zum Abend', 'Drei Tafeln Schokolade und Chips'], 'Was gibt deinem Gehirn lange Energie ohne Zuckercrash?', 'Vollkornprodukte, Vitamine aus Obst/Gemüse und Wasser versorgen Körper und Gehirn gleichmäßig.')
  ],
  phy_1_2: [
    makeQ('In welcher Reihenfolge folgen die vier Jahreszeiten im Jahreskreis aufeinander?', 'Frühling → Sommer → Herbst → Winter', ['Frühling → Herbst → Sommer → Winter', 'Sommer → Frühling → Winter → Herbst', 'Winter → Herbst → Sommer → Frühling'], 'Wann sprießen die Knospen, wann ist Badewetter, wann fallen die Blätter?', 'Auf den Frühling folgt der warme Sommer, dann der bunte Herbst und schließlich der kalte Winter.'),
    makeQ('Wie viele Monate hat ein ganzes Kalenderjahr?', '12 Monate (von Januar bis Dezember)', ['7 Monate', '10 Monate', '24 Monate'], 'Zähle von Januar bis Dezember durch!', 'Ein Jahr besteht aus genau 12 Monaten.'),
    makeQ('Wie überstehen Igel den kalten Winter, wenn sie kaum noch Insekten als Nahrung finden?', 'Sie halten Winterschlaf in einem warmen Laubnest.', ['Sie fliegen wie Zugvögel über das Meer nach Afrika.', ['Sie sammeln Nüsse auf hohen Baumkronen.'][0], 'Sie wechseln ihr Stachelkleid gegen Schuppen.'], 'Im Herbst frisst sich der Igel ein dickes Fettpolster an und rollt sich im Laubhaufen ein!', 'Igel senken Körpertemperatur und Herzschlag stark ab und überdauern den Winter im Winterschlaf.'),
    makeQ('Warum ist es auf unserer Erdseite nachts dunkel und tagsüber hell?', 'Weil sich die Erde dreht und unsere Seite nachts von der Sonne abgewandt ist.', ['Weil die Sonne jeden Abend erlischt und morgens neu brennt.', 'Weil sich jeden Abend dicke Wolken vor die Sonne schieben.', 'Weil der Mond nachts das Sonnenlicht verschluckt.'], 'Die Sonne scheint immer – aber die Erde dreht sich wie ein Kreisel!', 'Durch die Eigendrehung der Erde wandert unser Wohnort abwechselnd auf die Tag- und die Nachtseite.')
  ],
  phy_1_3: [
    makeQ('Was passiert mit flüssigem Wasser, wenn es im Winter kälter als 0 °C wird?', 'Es gefriert zu festem Eis.', ['Es kocht und wird zu heißem Dampf.', 'Es verwandelt sich in Sand.', 'Es verschwindet spurlos.'], 'Denke an Pfützen im Winter oder Eiswürfel im Gefrierfach!', 'Unter 0 °C erstarrt flüssiges Wasser zu festem Eis; beim Erwärmen schmilzt das Eis wieder.'),
    makeQ('Welcher dieser Gegenstände schwimmt auf der Wasseroberfläche in einer Schüssel?', 'Ein trockenes Stück Holz oder ein Korken', ['Ein massiver Kieselstein', 'Eine eiserne Schraube', 'Eine schwere Glasmurmel'], 'Denke an ein kleines Holzboot im Bach!', 'Holz und Kork sind leichter als dieselbe Menge Wasser und schwimmen oben; Stein, Eisen und Glas sinken.'),
    makeQ('Woran erkennst du reines, sauberes Trinkwasser?', 'Es ist durchsichtig (farblos), geruchlos und geschmacksneutral.', ['Es ist leuchtend blau und schmeckt stark nach Zucker.', 'Es riecht kräftig nach Zitrone und schäumt.', 'Es ist immer milchig weiß.'], 'Schau in ein frisches Glas Leitungswasser!', 'Reines Wasser hat keine eigene Farbe, keinen Geruch und keinen süßen oder salzigen Geschmack.')
  ],
  phy_1_4: [
    makeQ('Warum tragen Schulranzen und Winterjacken leuchtende Reflektoren („Katzenaugen“)?', 'Sie werfen das Scheinwerferlicht von Autos zurück, damit man im Dunkeln früh gesehen wird.', ['Sie wärmen die Jacke bei Frost von innen auf.', 'Sie machen den Schulranzen halb so schwer.', 'Sie leuchten nur am helllichten Mittag in der Sonne.'], 'Was passiert im Dunkeln, wenn eine Taschenlampe auf einen Reflektor trifft?', 'Reflektoren strahlen auftreffendes Scheinwerferlicht hell zum Autofahrer zurück und schützen dich im Straßenverkehr.'),
    makeQ('Wie überquerst du eine Straße am Zebrastreifen sicher?', 'Am Bordstein anhalten, links–rechts–links schauen und erst gehen, wenn die Autos stehen.', ['Ohne zu schauen schnell über die Fahrbahn rennen.', 'Mit geschlossenen Augen rückwärts hinübergehen.', 'Auf das Smartphone schauen und einfach loslaufen.'], 'Blickkontakt mit den Fahrenden aufnehmen!', 'Erst anhalten, in beide Richtungen prüfen und warten, bis die Fahrzeuge wirklich anhalten.'),
    makeQ('Welche Form muss ein Rad haben, damit ein Roller oder Fahrrad gleichmäßig und ruckelfrei rollt?', 'Kreisrund mit der Achse genau in der Mitte', ['Quadratisch mit vier spitzen Ecken', 'Dreieckig wie ein Verkehrsschild', 'Flach wie ein Lineal'], 'Bei welcher Form bleibt der Abstand von der Mitte zum Boden immer gleich?', 'Nur beim Kreis mit zentrierter Achse bleibt die Achshöhe beim Rollen völlig gleichmäßig.')
  ],

  // ================ SACHUNTERRICHT KLASSE 2 ================
  phy_2_1: [
    makeQ('Woran erkennt man Säugetiere wie Hund, Katze, Eichhörnchen oder Wal?', 'Sie bringen meist lebende Junge zur Welt und säugen sie mit Muttermilch.', ['Sie haben alle Federn und legen hartschalige Eier.', 'Sie atmen unter Wasser ausschließlich durch Kiemen.', 'Sie besitzen immer genau sechs Beine und Fühler.'], 'Der Name „Säuge-Tier“ gibt dir den entscheidenden Hinweis!', 'Säugetiere säugen ihren Nachwuchs mit Milch, atmen mit Lungen und haben meist ein Fell oder Haare.'),
    makeQ('Wie viele Beine hat jedes Insekt (z. B. Biene, Marienkäfer oder Ameise)?', 'Genau 6 Beine (3 Beinpaare)', ['Genau 8 Beine wie eine Spinne', 'Genau 4 Beine', 'Immer mehr als 20 Beine'], 'Achtung: Spinnen haben 8 Beine und sind deshalb keine Insekten!', 'Alle Insekten besitzen einen dreigeteilten Körper (Kopf, Brust, Hinterleib) und genau 6 Beine.')
  ],
  phy_2_2: [
    makeQ('Was braucht ein Pflanzensamen in der Erde unbedingt, um zu keimen und zu wachsen?', 'Wasser, passende Wärme, Luft und später Licht', ['Nur trockenen Sand im dunklen Kühlschrank', 'Zuckerwasser und Eiswürfel', 'Überhaupt kein Wasser, sondern nur laute Musik'], 'Denke an das Kresse-Experiment auf feuchter Watte am Fensterbrett!', 'Zum Keimen benötigen Samen Feuchtigkeit, Wärme und Luft; die grüne Pflanze braucht danach Licht zum Wachsen.'),
    makeQ('Welchen Teil der Pflanze essen wir bei einer Karotte (Möhre)?', 'Die Speicherwurzel aus der Erde', ['Die Blüte oben an der Spitze', 'Die reife Baumfrucht', 'Die grünen Nadeln'], 'Wo wächst die orangefarbene Möhre im Gartenbeet?', 'Karotten und Radieschen sind verdickte Wurzeln, in denen die Pflanze Nährstoffe speichert.')
  ],
  phy_2_3: [
    makeQ('Warum mauert man Ziegelsteine in einer Wand immer „im Verband“ (versetzt, sodass Fuge auf Steinmitte liegt)?', 'Damit die Mauer stabil zusammenhält und unter Last nicht entlang einer durchgehenden Fuge auseinanderbricht.', ['Nur weil man dadurch halb so viele Ziegelsteine braucht.', 'Damit der Wind leichter durch die Mauer pfeifen kann.', 'Weil Steine sonst nicht aufeinander liegen bleiben.'], 'Vergleiche zwei Türme aus Klemmbausteinen: einmal Fuge auf Fuge gestapelt, einmal versetzt überlappend!', 'Durch versetzte Fugen verteilt sich das Gewicht jedes Steins auf zwei Steine darunter – die Mauer wird fest und tragfähig.'),
    makeQ('Welche Eigenschaft macht Fensterglas als Baustoff so nützlich – und worauf muss man trotzdem achten?', 'Es ist lichtdurchlässig und wetterfest, aber spröde und zerbrechlich bei harten Schlägen.', ['Es ist biegsam wie Gummi und brennt wie trockenes Holz.', 'Es lässt gar kein Licht durch, schwimmt aber auf Wasser.', 'Es wird von Magneten genauso stark angezogen wie Eisen.'], 'Warum baut man Fenster aus Glas statt aus Holzbrettern?', 'Glas schützt vor Wind und Regen, lässt Tageslicht herein, ist aber schlagempfindlich.')
  ],
  phy_2_4: [
    makeQ('Welche dieser Gegenstände werden von einem Magneten kräftig angezogen?', 'Eine Büroklammer aus Eisen/Stahl', ['Ein Holzbleistift', 'Ein Radiergummi aus Kunststoff', 'Ein Trinkglas oder ein Blatt Papier'], 'Zieht ein Magnet wirklich ALLE Metalle und Stoffe an – oder vor allem Eisen?', 'Magnete ziehen eisenhaltige Gegenstände (wie Stahl-Büroklammern oder Eisennägel) an, nicht aber Holz, Glas, Plastik oder Papier.'),
    makeQ('Warum funktioniert eine Sonnenuhr nachts oder bei dichtem Nebel nicht?', 'Weil der Schattenstab nur bei direktem Sonnenlicht einen ablesbaren Schatten wirft.', ['Weil der Zeiger bei Dunkelheit festfriert.', 'Weil die Batterie der Sonnenuhr nachts leer wird.', 'Weil der Sand in der Sonnenuhr nachts nicht rieselt.'], 'Was erzeugt den Zeiger auf dem Zifferblatt einer Sonnenuhr?', 'Eine Sonnenuhr nutzt den wandernden Schatten eines Stabs – ohne Sonnenschein entsteht kein klarer Schatten.')
  ],

  // ================ SACHUNTERRICHT KLASSE 3 ================
  phy_3_1: [
    makeQ('Wie heißt der Vorgang, bei dem unsichtbarer Wasserdampf in kühler Höhe wieder zu feinen flüssigen Wolkentröpfchen wird?', 'Kondensieren', ['Verdunsten', 'Gefrieren', 'Schmelzen'], 'Dasselbe passiert, wenn dein warmer Atem im Winter auf einer kalten Fensterscheibe beschlägt!', 'Beim Abkühlen kondensiert gasförmiger Wasserdampf zu winzigen flüssigen Wassertröpfchen (Wolken, Nebel, Tau).'),
    makeQ('Warum schwimmt ein schweres Frachtschiff aus Stahl, während ein kleiner massiver Stahlklotz sofort untergeht?', 'Durch seine hohle Rumpfform verdrängt das Schiff sehr viel Wasser und erfährt starken Auftrieb.', ['Schiffbauer verwenden speziellen Stahl, der leichter als Luft ist.', 'Nur der laufende Schiffsmotor hält das Schiff über Wasser.', 'Salzwasser lässt grundsätzlich jedes Stück Metall oben schwimmen.'], 'Forme aus Knete erst eine Kugel (sinkt) und dann ein hohles Schälchen (schwimmt)!', 'Der große, luftgefüllte Schiffsrumpf verdrängt so viel Wasser, dass die Auftriebskraft das gesamte Schiffsgewicht trägt.')
  ],
  phy_3_2: [
    makeQ('Welche drei Bedingungen bilden das „Verbrennungsdreieck“ – fehlt eine davon, erlischt das Feuer sofort?', 'Brennbarer Stoff, Sauerstoff (Luft) und ausreichende Zündtemperatur', ['Brennbarer Stoff, Wasser und starker Wind', 'Holz, Kohlenstoffdioxid und Kälte', 'Licht, Rauch und ein Metalltopf'], 'Warum geht eine Kerze unter einem übergestülpten Glas nach kurzer Zeit aus?', 'Feuer benötigt gleichzeitig Brennstoff, Sauerstoff und Zündwärme. Nimmt man eine Ecke weg (z. B. Ersticken oder Kühlen), geht es aus.'),
    makeQ('Welche europaweite Notrufnummer wählst du kostenlos bei einem Brand oder medizinischen Notfall – und warum darf man brennendes Fett NIE mit Wasser löschen?', 'Notruf 112 – Wasser verdampft im heißen Fett schlagartig und reißt brennendes Öl als Fettexplosion hoch!', ['Notruf 11880 – Wasser macht das Fett nur zu kalt.', 'Notruf 999 – Wasser gefriert im heißen Topf zu Eis.', 'Notruf 110 – brennendes Fett löscht man durch kräftiges Hineinpusten.'], '1 Tropfen Wasser wird zu fast 1.700 Tropfen Wasserdampf – brennendes Fett erstickt man mit einem Deckel!', 'Unter 112 erreicht man Feuerwehr & Rettungsdienst. Brennendes Öl erstickt man mit einem Topfdeckel oder einer Löschdecke.')
  ],
  phy_3_3: [
    makeQ('Wann leuchtet ein Lämpchen an einer Flachbatterie auf?', 'Nur wenn ein geschlossener Stromkreis von einem Batteriepol durch das Lämpchen zum anderen Pol besteht.', ['Schon wenn ein einzelnes Kabel nur einen Pol der Batterie berührt.', 'Wenn beide Kabel denselben Pol der Batterie berühren.', 'Wenn zwischen den Kabeln eine Lücke aus trockener Luft bleibt.'], 'Das Wort „Strom-KREIS“ verrät es: Der Weg muss geschlossen sein!', 'Elektrischer Strom fließt nur in einem durchgehend geschlossenen Leiterkreis zwischen Plus- und Minuspol.'),
    makeQ('Welcher Stoff ist ein elektrischer LEITER und welcher ein NICHTLEITER (Isolator)?', 'Kupfermetall leitet den Strom; Kunststoff und Gummi isolieren.', ['Holz leitet den Strom; Kupfer und Eisen isolieren.', 'Glas leitet den Strom; Metalldrähte isolieren.', 'Gummi leitet besonders gut; deshalb sind Kabel außen aus Kupfer.'], 'Denke an ein Stromkabel: Woraus besteht die Ader innen und woraus die Schutzhülle außen?', 'Metalle (Kupfer, Aluminium, Eisen) sind gute elektrische Leiter; Kunststoff, Gummi, Glas und trockenes Holz sind Isolatoren.')
  ],
  phy_3_4: [
    makeQ('In welche Himmelsrichtung zeigt die markierte Spitze einer frei drehbaren Kompassnadel (fern von Eisen und Magneten)?', 'Nach Norden (im Uhrzeigersinn folgen Osten, Süden, Westen)', ['Immer direkt zur Sonne, also mittags nach Süden', 'Nach Westen, wo die Sonne untergeht', 'Immer dorthin, wohin man gerade läuft'], 'Eselsbrücke im Uhrzeigersinn: „Nie Ohne Seife Waschen“ (N – O – S – W)!', 'Das Erdmagnetfeld richtet die Kompassnadel in Nord-Süd-Richtung aus. Rechts von Norden liegt Osten, unten Süden, links Westen.'),
    makeQ('Welches Bundesland umschließt die Bundeshauptstadt Berlin vollständig?', 'Brandenburg (mit der Landeshauptstadt Potsdam)', ['Sachsen (mit Dresden)', 'Mecklenburg-Vorpommern (mit Schwerin)', 'Bayern (mit München)'], 'Schau auf die Deutschlandkarte rund um Berlin!', 'Berlin liegt mitten im Bundesland Brandenburg; Potsdams Landesgrenze schließt direkt an den Südwesten Berlins an.')
  ],

  // ================ SACHUNTERRICHT KLASSE 4 ================
  phy_4_1: [
    makeQ('Wie lange braucht die Erde für eine volle Drehung um ihre eigene Achse – und wie lange für einen Umlauf um die Sonne?', 'Eigendrehung: 1 Tag (24 Stunden); Umlauf um die Sonne: 1 Jahr (ca. 365 Tage)', ['Eigendrehung: 1 Jahr; Umlauf um die Sonne: 24 Stunden', 'Beides dauert genau einen Monat (30 Tage)', 'Die Erde steht still und die Sonne umkreist sie in 24 Stunden'], 'Drehung der Erde = Wechsel von Tag und Nacht; Wanderung um die Sonne = Jahreslauf!', 'In 24 h rotiert die Erde einmal um ihre Achse; in rund 365,25 Tagen umrundet sie einmal die Sonne.'),
    makeQ('Wie heißen die ersten vier Planeten unseres Sonnensystems von der Sonne aus nach außen geordnet?', 'Merkur, Venus, Erde, Mars (danach Jupiter, Saturn, Uranus, Neptun)', ['Erde, Mond, Sonne, Jupiter', 'Mars, Erde, Saturn, Merkur', 'Pluto, Neptun, Erde, Venus'], 'Merksatz: „Mein Vater Erklärt Mir Jeden Sonntag Unsere Nachbarplaneten“!', 'Die acht Planeten heißen von innen nach außen: Merkur, Venus, Erde, Mars, Jupiter, Saturn, Uranus und Neptun.')
  ],
  phy_4_2: [
    makeQ('Was gehört zwingend zu einem verkehrssicheren Fahrrad im Straßenverkehr?', 'Zwei unabhängige Bremsen, Klingel, Frontscheinwerfer, rotes Rücklicht und Speichen-/Pedalreflektoren', ['Nur ein bequemer Sattel und eine Getränkeflasche', 'Mindestens 21 Gänge und ein Tacho am Lenker', 'Nur eine Rücktrittbremse ohne Vorderbremse und ohne Licht'], 'Sehen, gesehen werden, warnen können und doppelt abgesichert bremsen!', 'Zwei voneinander unabhängige Bremsen, helltönende Klingel sowie vollständige Beleuchtung und Reflektoren sind Pflicht.'),
    makeQ('Was passiert beim Fahrradfahren, wenn vorne an den Pedalen ein großes Kettenblatt ein kleines Ritzel am Hinterrad antreibt?', 'Das Hinterrad dreht sich bei einer Pedalumdrehung mehrmals (hoher Gang für schnelles Fahren in der Ebene).', ['Man tritt sehr leicht, kommt aber kaum vorwärts (Berggang).', 'Das Hinterrad dreht sich rückwärts.', 'Die Kette bremst das Fahrrad sofort ab.'], 'Zähle die Zähne: Hat das vordere Zahnrad doppelt so viele Zähne wie das hintere, dreht sich das Hinterrad doppelt so oft!', 'Großes Zahnrad vorne + kleines hinten übersetzt ins Schnelle (schwerer zu treten, aber große Strecke pro Tritt).')
  ],
  phy_4_3: [
    makeQ('Warum entsteht hinter einem lichtundurchlässigen Körper, der von einer Lampe angestrahlt wird, ein scharfer Schatten?', 'Weil sich Licht geradlinig ausbreitet und nicht einfach im Bogen um das Hindernis herumfliegt.', ['Weil die Lampe dunkle Schattenstrahlen durch den Körper schickt.', 'Weil das Licht vom Hindernis komplett eingefroren wird.', 'Weil sich Licht immer in engen Spiralen bewegt.'], 'Spanne einen geraden Faden von der Lampe am Rand der Figur vorbei zur Wand!', 'Licht breitet sich geradlinig aus. Wo das Hindernis den geraden Lichtweg blockiert, bleibt dahinter der Schattenraum dunkel.'),
    makeQ('Wie entsteht Schall (z. B. bei einer Gitarrensaite, Stimmgabel oder deinen Stimmbändern)?', 'Durch schnelle Schwingungen eines Körpers, die die Luft in Wellen versetzen.', ['Durch magnetische Strahlen, die auch im luftleeren Weltraum tönen.', 'Dadurch, dass Metall beim Anschlagen heller leuchtet.', 'Nur wenn ein Gegenstand völlig regungslos stillsteht.'], 'Fasse vorsichtig an deinen Kehlkopf, während du laut „Summmm“ sagst!', 'Schallquellen sind schwingende Körper; ihre Schwingungen breiten sich als Druckwellen durch die Luft bis zu unserem Trommelfell aus.')
  ],
  phy_4_4: [
    makeQ('Welche Energiequellen zählen zu den erneuerbaren (regenerativen) Energien?', 'Sonnenenergie (Photovoltaik), Windkraft und Wasserkraft', ['Steinkohle, Braunkohle und Erdöl', 'Erdgas und Benzin', 'Einweg-Batterien aus dem Supermarkt'], 'Welche Quellen stehen uns in der Natur immer wieder neu zur Verfügung, ohne verbrannt zu werden?', 'Sonne, Wind, Wasserkraft, Biomasse und Erdwärme sind erneuerbare Energien – fossile Brennstoffe wie Kohle, Öl und Gas sind endlich.')
  ],

  // ================ NAWI KLASSE 5 ================
  phy_5_1: [
    makeQ('Mit welchem Trennverfahren gewinnt man gelöstes Kochsalz aus klarem Salzwasser zurück, nachdem Sand bereits abfiltriert wurde?', 'Durch Eindampfen des Wassers (Wasser verdampft, Salzkristalle bleiben zurück)', ['Durch feines Papierfiltrieren (Salz bleibt im Kaffeefilter hängen)', 'Durch Aussortieren mit einem starken Magneten', 'Durch einfaches Stehenlassen für zwei Minuten'], 'Gelöstes Salz geht mit durch jedes Filterpapier – aber verdampft Salz bei 100 °C mit?', 'Beim Eindampfen entweicht das Wasser bei 100 °C als Dampf, während das gelöste Salz (Siedepunkt über 1.400 °C) kristallin zurückbleibt.'),
    makeQ('Warum schwimmt Speiseöl oben auf Wasser, während ein Stein im selben Glas zu Boden sinkt?', 'Öl hat eine kleinere Dichte als Wasser, der Stein eine größere Dichte als Wasser.', ['Öl ist immer wärmer als Wasser und steigt deshalb auf.', 'Wasser stößt alle Flüssigkeiten magnetisch nach oben ab.', 'Es kommt nur auf die Gesamtmasse an, nicht auf das Volumen.'], '1 cm³ Öl wiegt ca. 0,9 g, 1 cm³ Wasser 1,0 g und 1 cm³ Stein rund 2,6 g!', 'Über Schwimmen, Schweben und Sinken entscheidet die Dichte (Masse pro Volumen): geringere Dichte schwimmt oben.')
  ],
  phy_5_2: [
    makeQ('Warum ist es bei uns im Sommer deutlich wärmer als im Winter?', 'Durch die geneigte Erdachse steht die Sonne im Sommer steiler am Himmel und scheint länger.', ['Weil die Erde im Nordsommer zehnmal näher an der Sonne vorbeifliegt.', 'Weil die Sonne im Sommer stärker brennt als im Winter.', 'Weil im Winter auf der gesamten Erde gleichzeitig Winter herrscht.'], 'Leuchte mit einer Taschenlampe einmal senkrecht und einmal flach schräg auf ein Blatt: Wo verteilt sich das Licht auf mehr Fläche?', 'Steilerer Einfallswinkel konzentriert die Sonnenstrahlung auf kleinere Bodenfläche, dazu kommen die viel längeren Sommertage.'),
    makeQ('Wie entsteht Wind in der Erdatmosphäre?', 'Erwärmte Luft dehnt sich aus, steigt auf (Tiefdruck) und kühlere Luft strömt vom Hochdruckgebiet nach.', ['Durch die schnelle Drehung der Baumkronen in großen Wäldern.', 'Weil kalte Luft nach oben steigt und warme Luft zu Boden drückt.', 'Durch die Gezeitenströmung der Flüsse.'], 'Wo warme Luft aufsteigt, entsteht am Boden Platz für nachströmende Luft!', 'Temperatur- und Luftdruckunterschiede treiben Ausgleichsströmungen an: Luft strömt bodennah vom Hoch zum Tief.')
  ],
  phy_5_3: [
    makeQ('Welche drei bekannten Metalle sind bei Zimmertemperatur ferromagnetisch (werden also stark von Magneten angezogen)?', 'Eisen, Nickel und Kobalt', ['Kupfer, Gold und Silber', 'Aluminium, Blei und Zink', 'Messing, Bronze und Zinn'], 'Merkwort der Physik: „Ei – Ni – Ko“!', 'Nur die ferromagnetischen Metalle Eisen (auch Stahl), Nickel und Kobalt werden kräftig magnetisch angezogen.'),
    makeQ('Was passiert, wenn du einen Stabmagneten genau in der Mitte durchsägst?', 'Es entstehen zwei vollständige Magnete, die beide wieder je einen Nord- und einen Südpol besitzen.', ['Man erhält einen einzelnen reinen Nordpol und einen einzelnen reinen Südpol.', 'Beide Hälften verlieren sofort jede magnetische Wirkung.', 'Beide Hälften werden zu reinen Nordpolen.'], 'Elementarmagnete im Inneren zeigen alle in dieselbe Richtung – an jeder Schnittkante entsteht sofort der Gegenpol!', 'Magnetpole treten niemals einzeln auf: Jedes Teilstück eines Magneten hat wieder einen Nord- und einen Südpol.')
  ],
  phy_5_4: [
    makeQ('Wie erscheint das Bild einer Kerzenflamme auf dem Transparentpapier einer Lochkamera?', 'Auf dem Kopf stehend und seitenverkehrt', ['Aufrecht und in Originalrichtung', 'Immer genau zehnmal vergrößert und blau gefärbt', 'Gar nicht, weil durch ein kleines Loch kein Licht passt'], 'Zeichne einen geraden Strahl von der oberen Flammenspitze durch das Loch: Er trifft unten auf den Schirm!', 'Wegen der geradlinigen Lichtausbreitung kreuzen sich die Strahlen in der Lochblende – das Bild steht Kopf und ist seitenverkehrt.'),
    makeQ('Welche Stellung von Sonne, Erde und Mond führt zu einer SONNENFINSTERNIS?', 'Der Neumond schiebt sich zwischen Sonne und Erde und wirft seinen Schatten auf die Erde.', ['Die Erde steht zwischen Sonne und Vollmond (Mondfinsternis).', 'Die Sonne schiebt sich zwischen Erde und Mond.', 'Der Mond verschwindet hinter dem Planeten Mars.'], 'Was wird bei einer Sonnenfinsternis von der Erde aus gesehen verdeckt?', 'Sonne – Mond (Neumond) – Erde in einer Linie: Im Mondschatten auf der Erde wird die Sonne verdeckt.')
  ],

  // ================ NAWI KLASSE 6 ================
  phy_6_1: [
    makeQ('Zwei Glühlampen sind in PARALLELSCHALTUNG an eine Batterie angeschlossen. Eine Lampe wird herausgeschraubt. Was passiert mit der zweiten?', 'Sie leuchtet unverändert hell weiter, weil ihr eigener Stromzweig geschlossen bleibt.', ['Sie erlischt sofort mit, weil der gesamte Stromkreis unterbrochen ist.', 'Sie brennt sofort durch, weil die Spannung sich verzehnfacht.', 'Sie blinkt abwechselnd an und aus.'], 'In deinem Zuhause sind alle Deckenlampen und Steckdosen genau deshalb parallel geschaltet!', 'In der Parallelschaltung hat jede Lampe einen eigenen Strompfad zur Quelle; in der Reihenschaltung würden dagegen alle ausgehen.'),
    makeQ('Welche Schalterstellung beschreibt eine UND-Schaltung (Sicherheitsschaltung z. B. an einer Papierschneidemaschine)?', 'Zwei Schalter in Reihe: Das Gerät läuft nur, wenn Schalter 1 UND Schalter 2 gleichzeitig gedrückt sind.', ['Zwei Schalter parallel: Es reicht, wenn irgendein Schalter gedrückt wird.', 'Ein einziger Schalter direkt parallel zur Batterie (Kurzschluss).', 'Ein Schalter ohne Verbindung zur Stromquelle.'], 'Beide Hände müssen je einen Taster drücken, damit keine Hand unter das Messer gerät!', 'Zwei Taster in Reihe schließen den Stromkreis erst, wenn Taster A UND Taster B gleichzeitig betätigt werden.')
  ],
  phy_6_2: [
    makeQ('Wie hängen Tonhöhe und Lautstärke eines Klangs mit den Eigenschaften der Schallschwingung zusammen?', 'Hohe Frequenz = hoher Ton; große Amplitude (Auslenkung) = lauter Ton.', ['Hohe Frequenz = lauter Ton; große Amplitude = hoher Ton.', 'Beides hängt ausschließlich von der Lufttemperatur ab.', 'Hohe Töne breiten sich in Luft doppelt so schnell aus wie tiefe Töne.'], 'Schlägst du dieselbe Saite kräftiger an, schwingt sie weiter aus (lauter), aber genauso oft pro Sekunde (gleicher Ton)!', 'Die Frequenz f (Schwingungen pro Sekunde in Hz) bestimmt die Tonhöhe, die Amplitude die Lautstärke.'),
    makeQ('Mit welcher Geschwindigkeit breitet sich Schall in Luft ungefähr aus – und warum kommt es im Vakuum (Weltraum) zu völliger Stille?', 'In Luft ca. 340 m/s; im Vakuum fehlen Teilchen, die die Druckschwingung weitergeben könnten.', ['In Luft 300.000 km/s wie das Licht; im Weltraum ist es nur zu kalt.', 'In Luft nur 3 m/s; in Wasser und Stahl breitet sich gar kein Schall aus.', 'In Luft 3.400 m/s; im Vakuum ist Schall sogar doppelt so schnell.'], 'Gewitter-Regel: 3 Sekunden zwischen Blitz und Donner entsprechen rund 1 Kilometer Entfernung (3 · 340 m ≈ 1.020 m)!', 'Schall braucht ein materielles Medium (Luft ~340 m/s, Wasser ~1.480 m/s, Stahl ~5.100 m/s); im Vakuum breitet sich kein Schall aus.')
  ],
  phy_6_3: [
    makeQ('Warum haben schnelle Fische, Delfine, U-Boote und Hochgeschwindigkeitszüge eine „Stromlinienform“?', 'Sie verringert Wirbelbildung und damit den Strömungswiderstand in Wasser bzw. Luft erheblich.', ['Sie erhöht die Reibung, damit man schneller bremsen kann.', 'Sie macht die Fahrzeuge doppelt so schwer für bessere Bodenhaftung.', 'Sie verhindert jegliche Erdanziehungskraft.'], 'Vergleiche eine flache Schrankwand im Gegenwind mit einem spitz zulaufenden Tropfenprofil!', 'Vorne abgerundet und hinten spitz auslaufend gleitet das Medium wirbelarm vorbei – der Energieverbrauch sinkt stark.')
  ],
  phy_6_4: [
    makeQ('Warum hält ein dickes aufgeplustertes Federkleid bei Vögeln (oder eine Daunenjacke) im Winter so gut warm?', 'Die zwischen den Federn eingeschlossene ruhende Luft ist ein hervorragender Wärmeisolator.', ['Federn erzeugen von selbst Heizwärme wie ein kleiner Ofen.', 'Ruhende Luft leitet Wärme noch besser als Kupfermetall.', 'Die Federn saugen Sonnenwärme aus dem Schnee nach oben.'], 'Nicht die Feder selbst heizt – sondern die vielen winzigen Luftpolster verhindern den Wärmeverlust des Körpers!', 'Stehende Luft leitet Wärme extrem schlecht. Daunen, Fell, Wolle und Styropor dämmen durch eingeschlossene Luftpolster.')
  ],

  // ================ PHYSIK KLASSE 8 ================
  phy_8_1: {
    statics: [
      makeQ('Wie lautet das Reflexionsgesetz der Optik am ebenen Spiegel?', 'Einfallswinkel α und Reflexionswinkel α\' (jeweils zum Einfallslot gemessen!) sind gleich groß und liegen in einer Ebene.', ['Der Strahl wird immer im 90°-Winkel zur Spiegeloberfläche zurückgeworfen.', 'Der Einfallswinkel zur Spiegelfläche ist doppelt so groß wie der Ausfallswinkel.', 'Ein Spiegel bricht das Licht immer zum Lot hin.'], 'Wichtig: Winkel in der Optik misst man immer zum Einfallslot (Senkrechte auf dem Spiegel)!', 'Am Spiegel gilt α = α\' (gemessen zum Lot).'),
      makeQ('Wie wird ein Lichtstrahl gebrochen, wenn er schräg aus Luft (optisch dünner) in Wasser oder Glas (optisch dichter) übertritt?', 'Er wird zum Einfallslot hin gebrochen (der Brechungswinkel β ist kleiner als der Einfallswinkel α).', ['Er wird vom Einfallslot weg gebrochen (β > α).', 'Er läuft ohne Richtungsänderung geradeaus weiter.', 'Er tritt bei jedem Winkel Totalreflexion an der Oberfläche auf.'], 'Übergang dünn → dicht = zum Lot hin; Übergang dicht → dünn = vom Lot weg (ab Grenzwinkel Totalreflexion)!', 'In Glas/Wasser ist die Lichtgeschwindigkeit kleiner als in Luft; der Strahl knickt beim Eintritt zum Lot hin ab.')
    ],
    gens: [
      (rng) => {
        const angleToMirror = randInt(rng, 15, 75);
        const alpha = 90 - angleToMirror;
        return makeQ(
          `Ein Lichtstrahl trifft unter einem Winkel von ${angleToMirror}° zur Spiegeloberfläche auf einen ebenen Spiegel. Wie groß ist der Reflexionswinkel α' (gemessen zum Einfallslot)?`,
          `${alpha}°`, [`${angleToMirror}°`, `${2 * alpha}°`, `${180 - angleToMirror}°`],
          `Achtung Falle: Das Einfallslot steht senkrecht (90°) auf dem Spiegel → α = 90° − ${angleToMirror}°!`,
          `Zum Lot gemessen beträgt der Einfallswinkel α = 90° − ${angleToMirror}° = ${alpha}°, also ist auch α' = ${alpha}°.`
        );
      }
    ]
  },
  phy_8_2: {
    statics: [
      makeQ('Warum sinkt man mit breiten Schneeschuhen oder Skiern viel weniger tief im lockeren Schnee ein als mit normalen Straßenschuhen?', 'Die gleiche Gewichtskraft verteilt sich auf eine viel größere Auflagefläche A, sodass der Druck p = F / A deutlich kleiner wird.', ['Durch die Skier halbiert sich die Gesamtmasse des Körpers.', 'Schnee wird unter breiten Flächen sofort zu hartem Eis.', 'Große Fläche vergrößert den Druck p = F · A.'], 'Druck p = Kraft F geteilt durch Fläche A!', 'Bei gleicher Gewichtskraft F sorgt eine größere Fläche A im Nenner für einen viel geringeren Auflagedruck p.'),
      makeQ('Was besagt das Archimedische Prinzip über die Auftriebskraft F_A eines eingetauchten Körpers?', 'Die Auftriebskraft ist genauso groß wie die Gewichtskraft der vom Körper verdrängten Flüssigkeit.', ['Die Auftriebskraft hängt nur von der Masse des eingetauchten Körpers selbst ab.', 'Die Auftriebskraft wird mit zunehmender Wassertiefe zehnmal größer.', 'In Luft gibt es grundsätzlich keinerlei Auftriebskraft.'], 'Ein massiver Eisenwürfel und ein gleich großer Aluminiumwürfel verdrängen unter Wasser dasselbe Wasservolumen!', 'F_A = ρ_Flüssigkeit · V_verdrängt · g entspricht exakt dem Gewicht des verdrängten Flüssigkeitsvolumens.')
    ],
    gens: [
      (rng) => {
        const area = pick(rng, [2, 4, 5, 8, 10, 20, 25]);
        const p = randInt(rng, 3, 25) * 10;
        const F = p * area;
        return makeQ(
          `Eine Kiste wirkt mit der Gewichtskraft F = ${F} N senkrecht auf eine Bodenfläche von A = ${area} m². Wie groß ist der Auflagedruck p?`,
          `${p} Pa (N/m²)`, [`${F * area} Pa (N/m²)`, `${F + area} Pa (N/m²)`, `${p * 10} Pa (N/m²)`],
          'Formel für den Druck: p = F / A (1 Pascal = 1 N/m²)!',
          `p = ${F} N / ${area} m² = ${p} N/m² = ${p} Pa.`
        );
      }
    ]
  },
  phy_8_3: {
    statics: [
      makeQ('Wie verhalten sich Stromstärke I und Spannung U in einer unverzweigten REIHENSCHALTUNG zweier Widerstände R₁ und R₂?', 'Die Stromstärke I ist überall gleich; die Teilspannungen addieren sich zur Gesamtspannung (U_ges = U₁ + U₂).', ['Die Spannung ist an beiden Widerständen gleich und die Ströme addieren sich.', 'Nach dem ersten Widerstand ist die Hälfte der Elektronen verbraucht.', 'Der Gesamtwiderstand ist kleiner als jeder Einzelwiderstand.'], 'Elektronen werden nicht verbraucht – in einer einzelnen Leitung muss durch jeden Querschnitt derselbe Strom I fließen!', 'Reihenschaltung: I überall gleich, U_ges = U₁ + U₂, R_ges = R₁ + R₂. (Parallelschaltung genau umgekehrt: U gleich, I_ges = I₁ + I₂).')
    ],
    gens: [
      (rng) => {
        const I = pick(rng, [0.5, 1, 1.5, 2, 2.5, 3, 4]);
        const R = pick(rng, [4, 6, 8, 10, 12, 15, 20, 30]);
        const U = I * R;
        const mode = randInt(rng, 1, 3);
        if (mode === 1) {
          return makeQ(`Ohm’sches Gesetz: Durch einen Widerstand R = ${R} Ω fließt der Strom I = ${fmtDE(I)} A. Welche Spannung U liegt an?`, `${fmtDE(U)} V`, [`${fmtDE(R / I)} V`, `${fmtDE(I + R)} V`, `${fmtDE(U * 2)} V`], 'Nutze U = R · I!', `U = ${R} Ω · ${fmtDE(I)} A = ${fmtDE(U)} V.`);
        }
        if (mode === 2) {
          return makeQ(`An einer Lampe liegt die Spannung U = ${fmtDE(U)} V an, es fließt I = ${fmtDE(I)} A. Wie groß ist ihr elektrischer Widerstand R?`, `${R} Ω`, [`${fmtDE(U * I)} Ω`, `${fmtDE(I / U, 3)} Ω`, `${R + 5} Ω`], 'Nutze R = U / I!', `R = ${fmtDE(U)} V / ${fmtDE(I)} A = ${R} Ω.`);
        }
        return makeQ(`Welche Stromstärke I fließt durch einen Widerstand R = ${R} Ω bei einer Spannung von U = ${fmtDE(U)} V?`, `${fmtDE(I)} A`, [`${fmtDE(U * R)} A`, `${fmtDE(R / U, 2)} A`, `${fmtDE(I + 1)} A`], 'Nutze I = U / R!', `I = ${fmtDE(U)} V / ${R} Ω = ${fmtDE(I)} A.`);
      }
    ]
  },
  phy_8_4: {
    statics: [
      makeQ('Was besagt die „Goldene Regel der Mechanik“ bei kraftsparenden Maschinen wie Flaschenzug oder schiefer Ebene (ohne Reibung)?', 'Was man an Kraft spart, muss man an Weg zusetzen – die mechanische Arbeit W = F · s bleibt gleich!', ['Mit einem Flaschenzug spart man gleichzeitig die Hälfte der Kraft UND die Hälfte der Arbeit.', 'Je länger die Rampe ist, desto größer wird die benötigte Zugkraft.', 'Der Wirkungsgrad η einer Maschine ist durch Rollen größer als 100 %.'], 'Keine Maschine schenkt dir Energie: Halbe Zugkraft erfordert doppelten Seilweg!', 'W = F₁ · s₁ = F₂ · s₂: Kraftwandler verringern die nötige Kraft, vergrößern dafür aber proportional den Weg.')
    ],
    gens: [
      (rng) => {
        const F = pick(rng, [50, 80, 100, 150, 200, 250, 400, 500]);
        const s = randInt(rng, 2, 12);
        const W = F * s;
        return makeQ(
          `Hubarbeit: Ein Kran hebt eine Last mit der Gewichtskraft F = ${F} N gleichmäßig um h = ${s} m an. Welche Arbeit W verrichtet er?`,
          `${W} J`, [`${fmtDE(F / s)} J`, `${F + s} J`, `${W * 2} J`],
          'Mechanische Arbeit in Kraftrichtung: W = F · s (1 N·m = 1 Joule)!',
          `W = ${F} N · ${s} m = ${W} J.`
        );
      },
      (rng) => {
        const P = pick(rng, [100, 150, 200, 250, 400, 500, 800]);
        const t = pick(rng, [4, 5, 8, 10, 20]);
        const W = P * t;
        return makeQ(
          `Ein Motor verrichtet in t = ${t} s die mechanische Arbeit W = ${W} J. Wie groß ist seine mechanische Leistung P?`,
          `${P} W`, [`${W * t} W`, `${P / 2} W`, `${W - t} W`],
          'Leistung = Arbeit pro Zeit: P = W / t (1 J/s = 1 Watt)!',
          `P = ${W} J / ${t} s = ${P} W.`
        );
      }
    ]
  },

  // ================ PHYSIK KLASSE 10 ================
  phy_10_1: {
    statics: [
      makeQ('Wovon hängt die Schwingungsdauer T eines Fadenpendels bei kleinen Auslenkungen ab – und wovon überraschenderweise NICHT?', 'T hängt von der Fadenlänge l (und g) ab, aber NICHT von der Masse m des Pendelkörpers!', ['Schwerere Pendelkugeln schwingen doppelt so schnell wie leichte.', 'T hängt nur von der Masse m ab und gar nicht von der Fadenlänge l.', 'Je größer die Fadenlänge l ist, desto kleiner wird T.'], 'T = 2π · √(l / g) – die Masse m kürzt sich komplett heraus!', 'Bei vierfacher Fadenlänge verdoppelt sich die Periodendauer T; die Pendelmasse spielt keine Rolle.'),
      makeQ('Worin unterscheiden sich Transversalwellen (Querwellen, z. B. Licht/Seilwelle) und Longitudinalwellen (Längswellen, z. B. Schall in Luft)?', 'Bei Querwellen schwingen die Teilchen senkrecht zur Ausbreitungsrichtung, bei Längswellen parallel dazu.', ['Querwellen transportieren Materie, Längswellen transportieren nur Energie.', 'Nur Längswellen lassen sich polarisieren.', 'Querwellen haben keine Wellenlänge λ.'], 'Denke an eine La-Ola-Welle im Stadion (Querwelle) vs. Verdichtungen in einer Spiralfeder (Längswelle)!', 'Transversal: Schwingung ⊥ Ausbreitung; Longitudinal: Schwingung ∥ Ausbreitung.')
    ],
    gens: [
      (rng) => {
        const f = pick(rng, [2, 4, 5, 10, 20, 50, 100, 170, 340]);
        const lam = pick(rng, [0.5, 1, 2, 3, 4, 5]);
        const c = f * lam;
        return makeQ(
          `Eine Welle hat die Frequenz f = ${f} Hz und die Wellenlänge λ = ${fmtDE(lam)} m. Wie groß ist ihre Ausbreitungsgeschwindigkeit c?`,
          `${fmtDE(c)} m/s`, [`${fmtDE(f / lam)} m/s`, `${fmtDE(f + lam)} m/s`, `${fmtDE(c * 2)} m/s`],
          'Wellengrundgleichung: c = λ · f!',
          `c = ${fmtDE(lam)} m · ${f} 1/s = ${fmtDE(c)} m/s.`
        );
      }
    ]
  },
  phy_10_2: {
    statics: [
      makeQ('Woraus bestehen Alpha-, Beta-minus- und Gammastrahlung und wie lassen sie sich abschirmen?', 'α = Heliumkerne (Blatt Papier reicht), β⁻ = schnelle Elektronen (wenige mm Aluminium), γ = energiereiche elektromagnetische Wellen (dickes Blei/Beton).', ['α = Elektronen (nur Blei hilft), γ = schwere Heliumkerne (Papier reicht).', 'Alle drei bestehen aus freien Neutronen gleicher Reichweite.', 'γ-Strahlung wird im Magnetfeld am stärksten abgelenkt.'], 'Je größer und schwerer das Teilchen (α), desto stärker ionisiert es auf kürzester Strecke – ein Blatt Papier stoppt es!', 'α (₂⁴He-Kerne): stark ionisierend, Papier schirmt ab; β⁻ (Elektronen): mm Alu; γ (Photonen, ungeladen): wird durch Blei nur geschwächt.')
    ],
    gens: [
      (rng) => {
        const start = pick(rng, [800, 1600, 2400, 3200, 4000, 6400]);
        const th = pick(rng, [2, 3, 5, 8, 10]);
        const k = randInt(rng, 2, 4);
        const rem = start / Math.pow(2, k);
        return makeQ(
          `Ein radioaktives Präparat hat zu Beginn die Aktivität A₀ = ${start} Bq und eine Halbwertszeit von T₁/₂ = ${th} Minuten. Welche Aktivität hat es nach ${k * th} Minuten?`,
          `${rem} Bq`, [`${start / k} Bq`, `0 Bq`, `${rem * 2} Bq`],
          `In ${k * th} Minuten vergehen genau ${k} Halbwertszeiten – halbiere den Startwert ${k}-mal!`,
          `Nach ${k} Halbwertszeiten verbleiben ${start} Bq / 2^${k} = ${rem} Bq.`
        );
      }
    ]
  },
  phy_10_3: {
    statics: [
      makeQ('Welche Funktion erfüllen Steuerstäbe (z. B. aus Bor/Cadmium) und der Moderator (z. B. Wasser) in einem Kernspaltungsreaktor?', 'Der Moderator bremst schnelle Neutronen ab; die Steuerstäbe fangen Neutronen ein, um die Kettenreaktion zu regeln.', ['Die Steuerstäbe beschleunigen die Neutronen für eine Explosion.', 'Der Moderator schirmt ausschließlich Gammastrahlung nach außen ab.', 'Beide erzeugen durch Verbrennung von Kohle zusätzlichen Dampf.'], 'Langsame („thermische“) Neutronen spalten Uran-235 viel besser; zu viele Neutronen fängt man mit Bor/Cadmium ab!', 'Moderator = Abbremsen der Spaltneutronen; Steuerstäbe = Neutronenabsorption für konstante Kritikalität (k = 1).'),
      makeQ('Wie lauten die drei wichtigsten Grundregeln („3-A-Regel“) im praktischen Strahlenschutz?', 'Abstand halten, Aufenthaltsdauer minimieren, Abschirmung nutzen (plus Aufnahme in den Körper verhindern!).', ['Anfassen, Aufwärmen, Abwarten.', 'Nur im Sommer messen, Fenster schließen, Magnetfeld einschalten.', 'Strahlenquelle kräftig kühlen, damit die Halbwertszeit sinkt.'], 'Doppelter Abstand viertelt bereits die Strahlungsintensität einer Punktquelle!', 'Abstand vergrößern (1/r²-Gesetz), Aufenthaltszeit kurz halten, passende Abschirmung verwenden und Kontamination/Inkorporation vermeiden.')
    ],
    gens: [
      (rng) => {
        const z = randInt(rng, 84, 94), a = randInt(rng, 210, 240);
        const alpha = rng() < 0.5;
        return alpha
          ? makeQ(`Ein Kern mit Ordnungszahl Z = ${z} und Massenzahl A = ${a} erleidet einen Alpha-Zerfall (α = ₂⁴He). Welche Kernzahlen hat der Tochterkern?`, `Z' = ${z - 2} und A' = ${a - 4}`, [`Z' = ${z + 1} und A' = ${a}`, `Z' = ${z - 4} und A' = ${a - 2}`, `Z' = ${z - 2} und A' = ${a}`], 'Ein α-Teilchen nimmt 2 Protonen und 2 Neutronen (zusammen 4 Nukleonen) mit!', `Beim α-Zerfall sinkt Z um 2 auf ${z - 2} und A um 4 auf ${a - 4}.`)
          : makeQ(`Ein Kern mit Ordnungszahl Z = ${z} und Massenzahl A = ${a} erleidet einen Beta-minus-Zerfall (β⁻). Welche Kernzahlen hat der Tochterkern?`, `Z' = ${z + 1} und A' = ${a}`, [`Z' = ${z - 1} und A' = ${a - 1}`, `Z' = ${z - 2} und A' = ${a - 4}`, `Z' = ${z} und A' = ${a + 1}`], 'Im Kern wandelt sich ein Neutron in ein Proton (+ Elektron + Antineutrino) um: Nukleonenzahl A bleibt gleich, Protonenzahl Z steigt um 1!', `Beim β⁻-Zerfall gilt Z' = ${z + 1} bei unveränderter Massenzahl A' = ${a}.`);
      }
    ]
  },
  phy_10_4: {
    statics: [
      makeQ('Warum transformiert man elektrische Energie für Überlandleitungen auf sehr hohe Spannungen (z. B. 380 kV) hoch?', 'Hohe Spannung erlaubt bei gleicher Leistung P = U · I eine kleine Stromstärke I, wodurch die Wärmeverluste P_V = I² · R im Kabel stark sinken.', ['Weil Strom bei 230 V in langen Kabeln rückwärts fließen würde.', 'Damit sich die Elektronen mit Überlichtgeschwindigkeit bewegen.', 'Weil Transformatoren die elektrische Gesamtenergie verzehnfachen.'], 'Doppelte Spannung → halber Strom I → nur noch ein VIERTEL Leitungsverlust (wegen I²·R)!', 'Da die Verlustleistung im Leitungsnetz proportional zu I² wächst, minimiert Hochspannung (kleines I) die Übertragungsverluste.')
    ],
    gens: [
      (rng) => {
        const U = 230;
        const I = pick(rng, [2, 4, 5, 6, 8, 10]);
        const P = U * I;
        return makeQ(
          `Ein Haushaltsgerät ist an U = 230 V angeschlossen und nimmt die Stromstärke I = ${I} A auf. Welche elektrische Leistung P hat es?`,
          `${P} W (${fmtDE(P / 1000)} kW)`, [`${fmtDE(U / I)} W`, `${U + I} W`, `${P * 2} W`],
          'Elektrische Leistung: P = U · I (1 V · 1 A = 1 W)!',
          `P = 230 V · ${I} A = ${P} W = ${fmtDE(P / 1000)} kW.`
        );
      },
      (rng) => {
        const kw = pick(rng, [0.5, 1, 1.5, 2, 2.5, 3]);
        const h = pick(rng, [2, 4, 5, 6, 10]);
        const kwh = kw * h;
        return makeQ(
          `Ein Heizlüfter mit der Leistung P = ${fmtDE(kw)} kW läuft t = ${h} Stunden lang. Wie viel elektrische Energie E in Kilowattstunden (kWh) verbraucht er?`,
          `${fmtDE(kwh)} kWh`, [`${fmtDE(kw / h)} kWh`, `${fmtDE(kwh * 60)} kWh`, `${fmtDE(kw + h)} kWh`],
          'Energie = Leistung mal Zeit: E = P (in kW) · t (in h)!',
          `E = ${fmtDE(kw)} kW · ${h} h = ${fmtDE(kwh)} kWh.`
        );
      }
    ]
  },

  // ================ PHYSIK KLASSE 11 (Q1 / Q2) ================
  phy_11_1: {
    statics: [
      makeQ('Was passiert mit der Spannung U und der Feldstärke E eines geladenen Plattenkondensators, wenn er VON DER QUELLE GETRENNT ist und man den Plattenabstand d verdoppelt?', 'Die Ladung Q bleibt konstant; C halbiert sich, daher verdoppelt sich U = Q/C, während E = U/d konstant bleibt!', ['Die Spannung U bleibt konstant und die Feldstärke E halbiert sich.', 'Sowohl U als auch E fallen sofort auf null ab.', 'Die Ladung Q auf den Platten verdoppelt sich von selbst.'], 'Ohne angeschlossene Spannungsquelle kann die Ladung Q nicht abfließen!', 'Bei festem Q gilt C ~ 1/d → halbes C → doppeltes U; in E = U/d kürzt sich der Faktor 2 heraus, E bleibt also konstant.')
    ],
    gens: [
      (rng) => {
        const U = pick(rng, [100, 200, 300, 400, 500, 600, 1000]);
        const dCm = pick(rng, [1, 2, 4, 5, 10]);
        const dM = dCm / 100;
        const E = U / dM;
        return makeQ(
          `An einem Plattenkondensator mit Plattenabstand d = ${dCm} cm (= ${fmtDE(dM)} m) liegt die Spannung U = ${U} V an. Berechne die homogene elektrische Feldstärke E!`,
          `${E.toLocaleString('de-DE')} V/m`, [`${fmtDE(U / dCm)} V/m`, `${fmtDE(U * dM)} V/m`, `${(E / 10).toLocaleString('de-DE')} V/m`],
          'Homogenes Feld: E = U / d (Abstand d unbedingt zuerst in Meter umrechnen)!',
          `E = ${U} V / ${fmtDE(dM)} m = ${E.toLocaleString('de-DE')} V/m.`
        );
      }
    ]
  },
  phy_11_2: {
    statics: [
      makeQ('Warum verrichtet ein zeitlich konstantes Magnetfeld B an einem frei fliegenden Elektron KEINE Beschleunigungsarbeit (ändert also den Geschwindigkeitsbetrag v nicht)?', 'Weil die Lorentzkraft F_L stets senkrecht zur Bewegungsrichtung v⃗ wirkt (Zentripetalkraft → reine Richtungsänderung auf Kreisbahn).', ['Weil Elektronen elektrisch neutral sind und keine Lorentzkraft spüren.', 'Weil das Magnetfeld immer exakt parallel zu v⃗ gerichtet ist.', 'Weil die Masse des Elektrons im Magnetfeld verschwindet.'], 'Eine Kraft senkrecht zum Weg (cos 90° = 0) ändert nur die Bahnrichtung, nicht die kinetische Energie!', 'F_L ⊥ v⃗ wirkt als Zentripetalkraft (q·v·B = m·v²/r) und zwingt das Teilchen bei konstantem Tempo v auf eine Kreisbahn.'),
      makeQ('Welche Geschwindigkeit v lässt ein Wien’scher Geschwindigkeitsfilter (gekreuztes E- und B-Feld) exakt geradlinig ohne Ablenkung passieren?', 'v = E / B (Kräftegleichgewicht q · E = q · v · B, unabhängig von Ladung q und Masse m!)', ['v = E · B', 'v = B / E', 'v = √(2 · E / B)'], 'Setze elektrische Kraft F_el = q·E und Lorentzkraft F_L = q·v·B gleich!', 'Aus q·E = q·v·B folgt nach Kürzen von q sofort die Durchlassgeschwindigkeit v = E / B.')
    ],
    gens: [
      (rng) => {
        const E = pick(rng, [2000, 4000, 6000, 8000, 10000]);
        const B = pick(rng, [0.01, 0.02, 0.04, 0.05]);
        const v = E / B;
        return makeQ(
          `Wien-Filter: Im gekreuzten Feld herrschen E = ${E.toLocaleString('de-DE')} V/m und B = ${fmtDE(B)} T. Welche Teilchengeschwindigkeit v fliegt unabgelenkt hindurch?`,
          `${v.toLocaleString('de-DE')} m/s`, [`${(E * B).toLocaleString('de-DE')} m/s`, `${(v / 10).toLocaleString('de-DE')} m/s`, `${(v * 2).toLocaleString('de-DE')} m/s`],
          'Kräftegleichgewicht im Wien-Filter: v = E / B!',
          `v = ${E} (V/m) / ${fmtDE(B)} T = ${v.toLocaleString('de-DE')} m/s.`
        );
      }
    ]
  },
  phy_11_3: {
    statics: [
      makeQ('Wie ändert sich die Eigenfrequenz f eines elektromagnetischen LC-Schwingkreises (Thomson-Formel f = 1 / (2π · √(L · C))), wenn man die Kapazität C vervierfacht?', 'Die Frequenz f halbiert sich (die Schwingungsdauer T verdoppelt sich).', ['Die Frequenz f vervierfacht sich.', 'Die Frequenz f verdoppelt sich.', 'Die Frequenz f sinkt auf ein Viertel.'], 'C steht unter der Quadratwurzel im Nenner: √4 = 2 im Nenner halbiert f!', 'Aus f ~ 1 / √C folgt bei 4·C genau die halbe Eigenfrequenz f/2.')
    ],
    gens: [
      (rng) => {
        const N = pick(rng, [100, 200, 500, 1000]);
        const dPhi = pick(rng, [0.02, 0.04, 0.05, 0.1]);
        const dt = pick(rng, [0.1, 0.2, 0.5]);
        const Uind = N * (dPhi / dt);
        return makeQ(
          `Induktionsgesetz: In einer Spule mit N = ${N} Windungen ändert sich der magnetische Fluss in Δt = ${fmtDE(dt)} s gleichmäßig um ΔΦ = ${fmtDE(dPhi)} Wb. Wie groß ist der Betrag der Induktionsspannung |U_ind|?`,
          `${fmtDE(Uind)} V`, [`${fmtDE(dPhi / dt)} V`, `${fmtDE(N * dPhi * dt)} V`, `${fmtDE(Uind / 10)} V`],
          'Faraday’sches Induktionsgesetz: |U_ind| = N · ΔΦ / Δt!',
          `|U_ind| = ${N} · (${fmtDE(dPhi)} Wb / ${fmtDE(dt)} s) = ${fmtDE(Uind)} V.`
        );
      }
    ]
  },
  phy_11_4: {
    statics: [
      makeQ('Welche Bedingung für den Gangunterschied Δs zweier kohärenter Wellen führt am Doppelspalt oder Gitter zu konstruktiver Interferenz (Maximum k-ter Ordnung)?', 'Δs = k · λ (ganzzahliges Vielfaches der Wellenlänge, k = 0, 1, 2, ...)', ['Δs = (k + 0,5) · λ (ungeradzahliges Vielfaches von λ/2)', 'Δs = λ / 4 für alle Maxima', 'Δs muss immer exakt null sein'], 'Wellenberg trifft genau dann auf Wellenberg, wenn eine Welle um k ganze Wellenlängen voraus ist!', 'Konstruktive Interferenz: Δs = g · sin(α_k) = k · λ; destruktive Interferenz (Minimum): Δs = (k − 0,5) · λ.'),
      makeQ('Was beweist das Phänomen der Polarisation von Licht eindeutig über die Natur elektromagnetischer Wellen?', 'Dass Licht eine Transversalwelle (Querwelle) ist, da sich Longitudinalwellen nicht polarisieren lassen.', ['Dass Licht eine Longitudinalwelle wie Schall in Luft ist.', 'Dass Licht ausschließlich aus ruhenden Masseteilchen besteht.', 'Dass Licht ein materielles Trägermedium („Äther“) braucht.'], 'Nur eine Schwingung quer zur Ausbreitungsrichtung hat eine auswählbare Schwingungsebene!', 'Polarisationsfilter lassen nur eine Schwingungsrichtung senkrecht zum Strahl durch – ein Beweis für die Transversalwellennatur des Lichts.')
    ],
    gens: [
      (rng) => {
        const lamNm = pick(rng, [400, 500, 600, 650]);
        const k = randInt(rng, 1, 3);
        return makeQ(
          `Monochromatisches Laserlicht der Wellenlänge λ = ${lamNm} nm beleuchtet einen Doppelspalt. Wie groß ist der Gangunterschied Δs im Maximum ${k}. Ordnung?`,
          `${k * lamNm} nm`, [`${(k + 0.5) * lamNm} nm`, `${fmtDE(lamNm / k)} nm`, `0 nm`],
          `Im Maximum k-ter Ordnung gilt Δs = k · λ!`,
          `Δs = ${k} · ${lamNm} nm = ${k * lamNm} nm.`
        );
      }
    ]
  },

  // ================ PHYSIK KLASSE 12 (Q3 / Q4) ================
  phy_12_1: {
    statics: [
      makeQ('Welche Beobachtung beim äußeren Photoeffekt widerspricht der klassischen Wellentheorie und führte zu Einsteins Lichtquantenhypothese (E_Ph = h · f)?', 'Die maximale kinetische Energie der herausgelösten Elektronen hängt nur von der Lichtfrequenz f ab, nicht von der Lichtintensität!', ['Auch beliebig langwelliges Infrarotlicht löst Elektronen aus, wenn man nur stundenlang wartet.', 'Helleres Licht gleicher Farbe erhöht die Einzelenergie E_kin,max jedes Elektrons.', 'Elektronen treten erst mit mehreren Minuten Verzögerung aus dem Metall aus.'], 'Einzel-Wechselwirkung: Ein Photon gibt seine Energie h·f auf einen Schlag an ein Elektron ab (E_kin,max = h·f − W_A)!', 'Unterhalb der Grenzfrequenz f_G tritt trotz höchster Intensität kein Elektron aus; höhere Intensität erhöht oberhalb f_G nur die Anzahl, nicht E_kin,max.'),
      makeQ('Welches Experiment wies erstmals direkt nach, dass auch massebehaftete Elektronen Welleneigenschaften (de-Broglie-Wellenlänge λ = h / p) besitzen?', 'Die Elektronenbeugung an Kristallgittern (z. B. Graphit-Beugungsringe auf dem Leuchtschirm).', ['Der Millikan-Öltröpfchenversuch zur Elementarladung e.', 'Der Oersted-Versuch mit Stromleiter und Magnetnadel.', 'Das Fadenpendel im Schwerefeld der Erde.'], 'Konzentrische Interferenzringe auf dem Schirm entstehen nur durch Beugung einer Welle am Atomgitter!', 'Beugungsringe von Elektronenstrahlen an polykristallinem Graphit bestätigen quantitativ λ = h / (m · v).')
    ],
    gens: [
      (rng) => {
        const hf = pick(rng, [3.2, 3.8, 4.5, 5.0, 5.5, 6.2]);
        const wa = pick(rng, [1.8, 2.0, 2.2, 2.5]);
        const ekin = hf - wa;
        return makeQ(
          `Photoeffekt: Photonen der Energie E_Ph = ${fmtDE(hf)} eV treffen auf eine Metallkathode mit der Austrittsarbeit W_A = ${fmtDE(wa)} eV. Wie groß ist E_kin,max der Photoelektronen?`,
          `${fmtDE(ekin)} eV`, [`${fmtDE(hf + wa)} eV`, `${fmtDE(hf / wa)} eV`, `${fmtDE(wa)} eV`],
          'Einstein-Gleichung: E_kin,max = h · f − W_A!',
          `E_kin,max = ${fmtDE(hf)} eV − ${fmtDE(wa)} eV = ${fmtDE(ekin)} eV.`
        );
      }
    ]
  },
  phy_12_2: {
    statics: [
      makeQ('Warum zeigt die Strom-Spannungs-Kennlinie im Franck-Hertz-Versuch mit Quecksilberdampf äquidistante Einbrüche im Abstand von ca. 4,9 V?', 'Weil Atome nur diskrete (gequantelte) Energiebeträge aufnehmen können: Ab 4,9 eV geben Elektronen ihre Energie durch unelastische Stöße an Hg-Atome ab.', ['Weil die Glühkathode alle 4,9 V kurzzeitig abkühlt.', 'Weil Atome jede beliebige kontinuierliche Energiemenge verschlucken.', 'Weil bei 4,9 V alle Quecksilberatome vollständig ionisiert zerfallen.'], 'Ein einzelner experimenteller Meilenstein für diskrete Energieniveaus in der Atomhülle!', 'Solange E_kin < 4,9 eV ist, stoßen Elektronen nur elastisch; ab 4,9 eV regen sie Hg-Atome unelastisch an und erreichen die Anode nicht mehr.'),
      makeQ('Welche drei Eigenschaften unterscheiden Laserlicht (durch stimulierte Emission bei Besetzungsinversion) vom Licht einer Glühlampe?', 'Laserlicht ist nahezu monochromatisch (einfarbig), stark gebündelt und zeitlich/räumlich kohärent (phasengleich).', ['Laserlicht besteht aus allen Regenbogenfarben gleichzeitig und streut kugelförmig.', 'Laserlicht bewegt sich im Vakuum doppelt so schnell wie Sonnenlicht.', 'Laserlicht besteht aus schnellen Elektronen statt aus Photonen.'], 'Bei stimulierter Emission hat das ausgelöste Photon exakt dieselbe Frequenz, Richtung und Phase wie das auslösende Photon!', 'Kohärenz, Monochromasie und geringe Divergenz machen den Laser zum idealen Werkzeug für Interferenzversuche.')
    ],
    gens: [
      (rng) => {
        const eLow = pick(rng, [-13.6, -5.4, -3.4]);
        const eHigh = pick(rng, [-1.5, -0.85]);
        const dE = eHigh - eLow;
        return makeQ(
          `Ein Elektron im Atom springt vom angeregten Niveau E₂ = ${fmtDE(eHigh)} eV auf das tiefere Niveau E₁ = ${fmtDE(eLow)} eV zurück. Welche Energie besitzt das emittierte Photon?`,
          `${fmtDE(dE)} eV`, [`${fmtDE(Math.abs(eLow + eHigh))} eV`, `${fmtDE(-eLow)} eV`, `${fmtDE(dE / 2)} eV`],
          'Bohr’sche Frequenzbedingung: E_Photon = ΔE = E_oben − E_unten!',
          `ΔE = (${fmtDE(eHigh)} eV) − (${fmtDE(eLow)} eV) = ${fmtDE(dE)} eV.`
        );
      }
    ]
  },
  phy_12_3: {
    statics: [
      makeQ('Was versteht man in der Kernphysik unter dem „Massendefekt“ Δm eines Atomkerns?', 'Ein gebundener Atomkern ist stets etwas leichter als die Summe seiner einzelnen freien Protonen und Neutronen (ΔE = Δm · c² ist die Bindungsenergie).', ['Ein Atomkern ist stets schwerer als die Summe seiner einzelnen Nukleonen.', 'Beim Erwärmen eines Metalls geht ein Teil der Kernmasse verloren.', 'Elektronen in der Hülle haben dieselbe Masse wie Neutronen im Kern.'], 'Um den Kern wieder in einzelne Nukleonen zu zerlegen, müsste man die Bindungsenergie ΔE = Δm · c² von außen zuführen!', 'Bei der Kernbildung wird Bindungsenergie abgegeben; gemäß E = m·c² besitzt der gebundene Kern daher die kleinere Masse (Massendefekt).'),
      makeQ('Wie erklärt die Quantenphysik, dass ein Alpha-Teilchen beim α-Zerfall den Kern verlassen kann, obwohl seine Energie kleiner ist als die Höhe des Kern-Potenzialwalls?', 'Durch den quantenmechanischen Tunneleffekt: Die Wellenfunktion klingt im Wall exponentiell ab, verschwindet außen aber nicht ganz.', ['Das Alpha-Teilchen wartet, bis der Kern von außen erhitzt wird.', 'Die Coulomb-Abstoßung zieht das Alpha-Teilchen durch den Wall.', 'Der Potenzialwall bricht periodisch alle zwei Sekunden auf null zusammen.'], 'Klassisch unmöglich – für ein Quantenobjekt mit ausgedehnter Aufenthaltswahrscheinlichkeit aber mit kleiner Tunnelwahrscheinlichkeit möglich!', 'Der Tunneleffekt erklärt sowohl den α-Zerfall als auch die extremen Unterschiede der Halbwertszeiten verschiedener α-Strahler.')
    ],
    gens: [
      (rng) => {
        const z = randInt(rng, 6, 92), n = randInt(rng, z, Math.round(z * 1.5));
        const a = z + n;
        return makeQ(
          `Ein Nuklid besitzt die Ordnungszahl Z = ${z} und die Massenzahl A = ${a}. Wie viele Protonen und wie viele Neutronen enthält sein Atomkern?`,
          `${z} Protonen und ${n} Neutronen`, [`${a} Protonen und ${z} Neutronen`, `${n} Protonen und ${z} Neutronen`, `${z} Protonen und ${a} Neutronen`],
          'Z ist die Protonenzahl, A = Z + N die Gesamtzahl der Nukleonen → N = A − Z!',
          `Protonen Z = ${z}, Neutronen N = ${a} − ${z} = ${n}.`
        );
      }
    ]
  },
  phy_12_4: {
    statics: [
      makeQ('Wie lauten die beiden Postulate von Einsteins Spezieller Relativitätstheorie (1905)?', '1. Relativitätsprinzip in allen Inertialsystemen; 2. Die Vakuumlichtgeschwindigkeit c ist in jedem Inertialsystem konstant (unabhängig von Quelle/Beobachter).', ['1. Zeit vergeht überall im Universum exakt gleich schnell; 2. Geschwindigkeiten addieren sich immer klassisch v₁ + v₂.', '1. Nur im ruhenden Weltäther gilt c = 300.000 km/s; 2. Masse lässt sich auf 2c beschleunigen.', '1. Bewegte Uhren gehen schneller; 2. Bewegte Maßstäbe erscheinen verlängert.'], 'Merksatz aus diesen beiden Postulaten: „Bewegte Uhren gehen langsamer (Zeitdilatation) und bewegte Maßstäbe sind in Bewegungsrichtung verkürzt (Längenkontraktion)!“', 'Konstanz von c in allen Inertialsystemen erzwingt Zeitdilatation, Längenkontraktion und E = m·c².')
    ],
    gens: [
      (rng) => {
        const pairs = [
          { beta: '0,6', gamma: '1,25', gNum: 1.25 },
          { beta: '0,8', gamma: '1,67 (5/3)', gNum: 5 / 3 },
          { beta: '0,96', gamma: '3,57 (25/7)', gNum: 25 / 7 }
        ];
        const p = pick(rng, pairs);
        const t0 = pick(rng, [12, 24, 30, 60]);
        const tMoved = Math.round(t0 * p.gNum * 10) / 10;
        return makeQ(
          `Zeitdilatation: Im Ruhesystem eines Raumschiffs (v = ${p.beta}·c) vergeht die Eigenzeit Δt₀ = ${t0} s. Wie viel Zeit Δt vergeht währenddessen im Ruhesystem der Erde?`,
          `${fmtDE(tMoved, 1)} s`, [`${fmtDE(t0 / p.gNum, 1)} s`, `${t0} s`, `${fmtDE(t0 * 2)} s`],
          `Lorentz-Faktor γ = 1 / √(1 − ${p.beta}²) ≈ ${p.gamma}; bewegte Uhren gehen langsamer, also Δt = γ · Δt₀ > Δt₀!`,
          `Mit γ = 1 / √(1 − ${p.beta}²) ergibt sich Δt = γ · ${t0} s ≈ ${fmtDE(tMoved, 1)} s.`
        );
      }
    ]
  }
};

// Zusätzliche parametrisierte Rechen-Generatoren für deine bestehenden Physik-7- und Physik-9-Welten!
const PHY_7_9_EXTRA_GENS = {
  phy_7_1: [
    (rng) => {
      const c = randInt(rng, -40, 120);
      return makeQ(
        `Temperatur-Training: Rechne ϑ = ${c} °C in Kelvin um (gerundet mit 273)!`,
        `${c + 273} K`, [`${c - 273} K`, `${273 - c} K`, `${c + 100} K`],
        'Formel: T (in K) = ϑ (in °C) + 273!',
        `${c} + 273 = ${c + 273} K.`
      );
    }
  ],
  phy_7_2: [
    (rng) => {
      const mKg = pick(rng, [0.5, 1, 1.5, 2, 3]);
      const dT = pick(rng, [10, 20, 30, 40, 50]);
      const QkJ = fmtDE(4.2 * mKg * dT, 1);
      return makeQ(
        `Wärmemenge: Wie viel thermische Energie Q benötigt man (c_Wasser ≈ 4,2 kJ/(kg·K)), um ${fmtDE(mKg)} kg Wasser um ΔT = ${dT} K zu erwärmen?`,
        `${QkJ} kJ`, [`${fmtDE(mKg * dT)} kJ`, `${fmtDE(4.2 * dT)} kJ`, `${fmtDE(4.2 * mKg * dT * 2, 1)} kJ`],
        'Grundgleichung der Wärmelehre: Q = c · m · ΔT!',
        `Q = 4,2 kJ/(kg·K) · ${fmtDE(mKg)} kg · ${dT} K = ${QkJ} kJ.`
      );
    }
  ],
  phy_7_3: [
    (rng) => {
      const m = pick(rng, [2, 3, 4, 5, 8, 12, 15, 25, 40, 60]);
      return makeQ(
        `Gewichtskraft auf der Erde (Ortsfaktor g ≈ 10 N/kg): Wie groß ist die Gewichtskraft F_G eines Körpers der Masse m = ${m} kg?`,
        `${m * 10} N`, [`${fmtDE(m / 10)} N`, `${m} N`, `${m * 100} N`],
        'Nutze F_G = m · g mit g ≈ 10 N/kg!',
        `F_G = ${m} kg · 10 N/kg = ${m * 10} N.`
      );
    },
    (rng) => {
      const D = pick(rng, [20, 25, 40, 50, 80, 100]);
      const sCm = pick(rng, [2, 4, 5, 8, 10, 15]);
      const F = D * (sCm / 100);
      return makeQ(
        `Hooke’sches Gesetz: Eine Schraubenfeder mit Federkonstante D = ${D} N/m wird um s = ${sCm} cm (= ${fmtDE(sCm / 100)} m) gedehnt. Wie groß ist die Spannkraft F?`,
        `${fmtDE(F)} N`, [`${D * sCm} N`, `${fmtDE(D / sCm)} N`, `${fmtDE(F * 2)} N`],
        'F = D · s (Auslenkung s zuerst von cm in m umrechnen)!',
        `F = ${D} N/m · ${fmtDE(sCm / 100)} m = ${fmtDE(F)} N.`
      );
    }
  ],
  phy_7_4: [
    (rng) => {
      const f1 = pick(rng, [20, 30, 40, 60, 80, 100, 120]);
      const l1 = pick(rng, [2, 3, 4, 6]);
      const prod = f1 * l1;
      const l2 = pick(rng, [1, 2, 3, 4, 5, 6, 8].filter(x => x !== l1 && prod % x === 0));
      const f2 = prod / l2;
      return makeQ(
        `Hebelgesetz im Gleichgewicht: Links wirkt F₁ = ${f1} N im Abstand l₁ = ${l1} dm vom Drehpunkt. Welche Kraft F₂ hält rechts im Abstand l₂ = ${l2} dm das Gleichgewicht?`,
        `${f2} N`, [`${Math.round((f1 * l2) / l1)} N`, `${f1 + l1 - l2} N`, `${f2 * 2} N`],
        'Hebelgesetz: Kraft · Kraftarm = Last · Lastarm (F₁ · l₁ = F₂ · l₂)!',
        `F₂ = (${f1} N · ${l1} dm) / ${l2} dm = ${prod} / ${l2} N = ${f2} N.`
      );
    }
  ],
  phy_9_1: [
    (rng) => {
      const ms = pick(rng, [5, 10, 15, 20, 25, 30, 35, 40]);
      const toKmh = rng() < 0.5;
      return toKmh
        ? makeQ(`Rechne die Geschwindigkeit v = ${ms} m/s in km/h um!`, `${fmtDE(ms * 3.6)} km/h`, [`${fmtDE(ms / 3.6, 1)} km/h`, `${ms * 10} km/h`, `${ms * 60} km/h`], 'Von m/s nach km/h multipliziert man mit 3,6!', `${ms} · 3,6 = ${fmtDE(ms * 3.6)} km/h.`)
        : makeQ(`Ein Fahrzeug fährt konstant mit v = ${fmtDE(ms * 3.6)} km/h. Wie viele Meter legt es pro Sekunde zurück (in m/s)?`, `${ms} m/s`, [`${fmtDE(ms * 3.6 * 3.6)} m/s`, `${ms * 2} m/s`, `${fmtDE(ms / 2)} m/s`], 'Von km/h nach m/s teilt man durch 3,6!', `${fmtDE(ms * 3.6)} : 3,6 = ${ms} m/s.`);
    }
  ],
  phy_9_2: [
    (rng) => {
      const a = pick(rng, [1.5, 2, 2.5, 3, 4, 5]);
      const t = randInt(rng, 3, 10);
      const v = a * t;
      return makeQ(
        `Ein Zug startet aus der Ruhe und beschleunigt t = ${t} s lang gleichmäßig mit a = ${fmtDE(a)} m/s². Welche Geschwindigkeit v erreicht er?`,
        `${fmtDE(v)} m/s`, [`${fmtDE(0.5 * a * t * t)} m/s`, `${fmtDE(v / t)} m/s`, `${fmtDE(a + t)} m/s`],
        'Geschwindigkeit aus der Ruhe: v = a · t!',
        `v = ${fmtDE(a)} m/s² · ${t} s = ${fmtDE(v)} m/s.`
      );
    },
    (rng) => {
      const m = pick(rng, [500, 800, 1000, 1200, 1500]);
      const a = pick(rng, [1.5, 2, 2.5, 3, 4]);
      return makeQ(
        `Grundgesetz der Mechanik: Welche resultierende Kraft F ist nötig, um ein Auto der Masse m = ${m} kg mit a = ${fmtDE(a)} m/s² zu beschleunigen?`,
        `${(m * a).toLocaleString('de-DE')} N`, [`${fmtDE(m / a)} N`, `${(m + a).toLocaleString('de-DE')} N`, `${(m * a * 2).toLocaleString('de-DE')} N`],
        'Newton’sche Grundgleichung: F = m · a!',
        `F = ${m} kg · ${fmtDE(a)} m/s² = ${(m * a).toLocaleString('de-DE')} N.`
      );
    }
  ],
  phy_9_3: [
    (rng) => {
      const B = pick(rng, [0.2, 0.4, 0.5, 0.8, 1.0]);
      const I = pick(rng, [2, 4, 5, 8, 10]);
      const l = pick(rng, [0.1, 0.2, 0.5]);
      const FL = B * I * l;
      return makeQ(
        `Ein Leiterstück der Länge l = ${fmtDE(l)} m steht senkrecht im Magnetfeld B = ${fmtDE(B)} T und führt den Strom I = ${I} A. Wie groß ist die Lorentzkraft F_L?`,
        `${fmtDE(FL)} N`, [`${fmtDE((B * I) / l)} N`, `${fmtDE(B + I + l)} N`, `${fmtDE(FL * 10)} N`],
        'Kraft auf stromdurchflossenen Leiter: F_L = B · I · l!',
        `F_L = ${fmtDE(B)} T · ${I} A · ${fmtDE(l)} m = ${fmtDE(FL)} N.`
      );
    }
  ],
  phy_9_4: [
    (rng) => {
      const u1 = 230;
      const n1 = pick(rng, [460, 920, 1150, 2300]);
      const ratio = pick(rng, [5, 10, 20, 23]);
      const n2 = n1 / ratio;
      const u2 = u1 / ratio;
      return makeQ(
        `Transformator im Leerlauf: Primärspule N₁ = ${n1} Windungen an U₁ = ${u1} V, Sekundärspule N₂ = ${n2} Windungen. Wie groß ist die Sekundärspannung U₂?`,
        `${fmtDE(u2)} V`, [`${u1 * ratio} V`, `${fmtDE(u2 * 2)} V`, `${u1} V`],
        'Spannungsübersetzung am idealen Trafo: U₂ / U₁ = N₂ / N₁!',
        `U₂ = ${u1} V · (${n2} / ${n1}) = ${fmtDE(u2)} V.`
      );
    }
  ]
};

export function getScienceWorldQuestionsV33(campaignKey, worldId, baseCustomQuestions = null, targetCount = 100) {
  // V3.4 Etappe 1 & 2: Voll ausgebaute 100er-Decks für Sachunterricht Klasse 1 bis 4!
  const sk12Deck = getSachkunde12QuestionsV34(campaignKey, worldId, targetCount);
  if (sk12Deck && sk12Deck.length > 0) return sk12Deck;

  const sk34Deck = getSachkunde34QuestionsV34(campaignKey, worldId, targetCount);
  if (sk34Deck && sk34Deck.length > 0) return sk34Deck;

  const p568Deck = getPhysik568QuestionsV34(campaignKey, worldId, targetCount);
  if (p568Deck && p568Deck.length > 0) return p568Deck;

  const p1012Deck = getPhysik1012QuestionsV34(campaignKey, worldId, targetCount);
  if (p1012Deck && p1012Deck.length > 0) return p1012Deck;

  const bankKey = `${campaignKey}_${worldId}`;

  // Physik 7 & Physik 9: Behält alle 100 handgeschriebenen Fragen + 40 frische Rechenvarianten = 140 Fragen pro Welt!
  if (Array.isArray(baseCustomQuestions) && baseCustomQuestions.length > 0) {
    const extraGens = PHY_7_9_EXTRA_GENS[bankKey] || [];
    return assembleHybridDeck(`v33_boost_${bankKey}`, baseCustomQuestions, extraGens, baseCustomQuestions.length + 40);
  }

  const entry = SCIENCE_BANKS[bankKey];
  if (!entry) return [];

  if (Array.isArray(entry)) {
    return assembleHybridDeck(`v33_${bankKey}`, entry, [], targetCount);
  }
  return assembleHybridDeck(`v33_${bankKey}`, entry.statics || [], entry.gens || [], targetCount);
}