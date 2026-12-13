// js/questions9/world1.js
// KLASSE 9 - WELT 1: BEWEGUNG I (Gleichförmige Bewegung, Einheiten, Diagramme & Relativbewegung)
// Linear gestaffelt: 1-20 Grundlagen | 21-40 Alltag & s=v*t | 41-60 Diagramme | 61-80 Relativ & Rechnen | 81-100 Meister-Transfer

export const QUESTIONS_9_W1 = [
  // =========================================================================
  // STUFE 1 (Fragen 1 - 20): EINSTIEG & GRUNDLAGEN (Unterlevel 1.1)
  // =========================================================================
  {
    q: 'Wann befindet sich ein Körper im physikalischen Sinn in Bewegung?',
    options: [
      'Wenn er seine Position gegenüber einem gewählten Bezugskörper ändert',
      'Wenn auf ihn überhaupt keine Gewichtskraft der Erde mehr einwirkt',
      'Nur dann, wenn er von einem eigenen Motor dauerhaft angetrieben wird',
      'Sobald seine Temperatur über dem Gefrierpunkt von Wasser liegt'
    ],
    correct: 0,
    hint: 'Bewegung ist immer relativ: Du brauchst einen Vergleichspunkt (Bezugskörper)!',
    explanation: 'Bewegung bedeutet Ortsänderung relativ zu einem festgelegten Bezugssystem.'
  },
  {
    q: 'Du sitzt ruhig in einem fahrenden ICE. Bezüglich welches Bezugskörpers bist du in Ruhe?',
    options: [
      'Bezüglich des Sitzplatzes und des Tisches direkt vor dir im Abteil',
      'Bezüglich des Bahnhofsgebäudes, an dem der Zug gerade vorbeifährt',
      'Bezüglich der Bäume und Strommasten neben der Bahnstrecke',
      'Bezüglich eines entgegenkommenden Güterzuges auf dem Nachbargleis'
    ],
    correct: 0,
    hint: 'Zu welchem Gegenstand ändert sich dein Abstand während der Fahrt nicht?',
    explanation: 'Zum Abteiltisch ändert sich dein Ort nicht – relativ zum Zug ruhst du also.'
  },
  {
    q: 'Welches Formelzeichen steht in der Physik standardmäßig für den zurückgelegten Weg?',
    options: [
      'Das kleine s (vom lateinischen Wort spatium)',
      'Das kleine w (vom deutschen Wort Wegstrecke)',
      'Das kleine v (vom lateinischen Wort velocitas)',
      'Das kleine t (vom lateinischen Wort tempus)'
    ],
    correct: 0,
    hint: 'Denke an die Grundformel v = s / t!',
    explanation: 'Der Weg trägt das Formelzeichen s, die Zeit t und die Geschwindigkeit v.'
  },
  {
    q: 'Was ist die offizielle physikalische Grundeinheit (SI-Einheit) der Geschwindigkeit?',
    options: [
      'Meter pro Sekunde (m/s)',
      'Kilometer pro Stunde (km/h)',
      'Meter mal Sekunde (m·s)',
      'Kilometer mal Stunde (km·h)'
    ],
    correct: 0,
    hint: 'Die SI-Basiseinheit der Länge ist Meter (m), die der Zeit ist Sekunde (s).',
    explanation: 'Im internationalen Einheitensystem (SI) wird Geschwindigkeit in m/s angegeben.'
  },
  {
    q: 'Welche Formel beschreibt die Geschwindigkeit v einer gleichförmigen Bewegung?',
    options: [
      'v = s / t (Weg geteilt durch Zeit)',
      'v = s · t (Weg mal benötigte Zeit)',
      'v = t / s (Zeit geteilt durch Weg)',
      'v = s + t (Weg plus benötigte Zeit)'
    ],
    correct: 0,
    hint: 'Schau auf die Einheit m/s: Meter (Weg s) steht oben, Sekunde (Zeit t) unten!',
    explanation: 'Geschwindigkeit ist der Quotient aus zurückgelegtem Weg s und benötigter Zeit t: v = s / t.'
  },
  {
    q: 'Wodurch zeichnet sich eine geradlinig gleichförmige Bewegung aus?',
    options: [
      'Betrag der Geschwindigkeit und Bewegungsrichtung bleiben konstant',
      'Die Geschwindigkeit nimmt in jeder Sekunde um denselben Wert zu',
      'Der Körper bewegt sich auf einer Kreisbahn mit wechselndem Tempo',
      'Der Körper legt in jeder folgenden Sekunde doppelt so viel Weg zurück'
    ],
    correct: 0,
    hint: '„Geradlinig“ beschreibt die Bahn, „gleichförmig“ das gleichbleibende Tempo.',
    explanation: 'Bei einer geradlinig gleichförmigen Bewegung ändern sich weder Tempo noch Richtung.'
  },
  {
    q: 'Mit welcher Rechnung wandelt man eine Geschwindigkeit von m/s in km/h um?',
    options: [
      'Man multipliziert den Zahlenwert mit 3,6',
      'Man teilt den Zahlenwert durch den Faktor 3,6',
      'Man multipliziert den Zahlenwert mit 60',
      'Man teilt den Zahlenwert durch den Faktor 100'
    ],
    correct: 0,
    hint: 'In einer Stunde (3600 s) schafft man 3600-mal mehr Meter – geteilt durch 1000 für km ergibt 3,6!',
    explanation: '1 m/s = 3600 m/h = 3,6 km/h. Von m/s zu km/h rechnet man also mal 3,6.'
  },
  {
    q: 'Mit welcher Rechnung wandelt man eine Geschwindigkeit von km/h in m/s um?',
    options: [
      'Man teilt den Zahlenwert durch 3,6',
      'Man multipliziert den Zahlenwert mit 3,6',
      'Man teilt den Zahlenwert durch 60',
      'Man multipliziert den Zahlenwert mit 1000'
    ],
    correct: 0,
    hint: '36 km/h entsprechen 10 m/s – welche Rechenoperation führt von 36 auf 10?',
    explanation: 'Von km/h in die kleinere Zahlenangabe m/s dividiert man durch 3,6.'
  },
  {
    q: 'Welcher Geschwindigkeit in km/h entspricht ein Sprinttempo von 10 m/s?',
    options: [
      '36 km/h',
      '100 km/h',
      '2,78 km/h',
      '60 km/h'
    ],
    correct: 0,
    hint: 'Multipliziere die 10 m/s mit dem Umrechnungsfaktor 3,6.',
    explanation: '10 m/s · 3,6 = 36 km/h – das ist ungefähr das Spitzentempo schneller Sprinter.'
  },
  {
    q: 'Ein Auto fährt innerorts mit genau 54 km/h. Wie viele Meter legt es pro Sekunde zurück?',
    options: [
      '15 m/s',
      '18 m/s',
      '194,4 m/s',
      '9 m/s'
    ],
    correct: 0,
    hint: 'Teile 54 durch 3,6 (Tipp: 36 : 3,6 = 10 und 18 : 3,6 = 5).',
    explanation: '54 km/h : 3,6 = 15 m/s. Das Auto fährt also jede Sekunde 15 Meter weit.'
  },
  {
    q: 'Eine Läuferin legt 100 Meter gleichförmig in 20 Sekunden zurück. Wie groß ist ihre Geschwindigkeit?',
    options: [
      '5 m/s',
      '20 m/s',
      '0,2 m/s',
      '80 m/s'
    ],
    correct: 0,
    hint: 'Setze s = 100 m und t = 20 s in v = s / t ein.',
    explanation: 'v = 100 m / 20 s = 5 m/s (das sind 18 km/h).'
  },
  {
    q: 'Welche zwei Messgeräte reichen im Schülerexperiment aus, um eine mittlere Geschwindigkeit zu bestimmen?',
    options: [
      'Maßband (für den Weg) und Stoppuhr (für die Zeit)',
      'Federkraftmesser (für die Kraft) und Thermometer',
      'Balkenwaage (für die Masse) und Messzylinder',
      'Kompass (für die Richtung) und Barometer'
    ],
    correct: 0,
    hint: 'Welche beiden Größen stehen in der Definitionsgleichung v = s / t?',
    explanation: 'Da v = s / t gilt, misst man die Strecke s mit dem Maßband und die Zeit t mit der Stoppuhr.'
  },
  {
    q: 'Ein Fußgänger geht gemütlich spazieren. Welcher Wert ist dafür im Alltag am realistischsten?',
    options: [
      'ca. 1,4 m/s (rund 5 km/h)',
      'ca. 14 m/s (rund 50 km/h)',
      'ca. 0,05 m/s (rund 0,2 km/h)',
      'ca. 40 m/s (rund 144 km/h)'
    ],
    correct: 0,
    hint: 'Man macht etwa ein bis zwei Schritte (je knapp 1 Meter) pro Sekunde.',
    explanation: 'Normales Gehtempo liegt bei etwa 4 bis 5,5 km/h, also rund 1,4 m/s.'
  },
  {
    q: 'Wie nennt man die Linie im Raum, entlang derer sich ein Körper bewegt?',
    options: [
      'Bahnkurve (Trajektorie)',
      'Magnetische Feldlinie',
      'Isobare Temperaturlinie',
      'Optische Hauptachse'
    ],
    correct: 0,
    hint: 'Spuren im Schnee zeigen genau diese geometrische Kurve hinter einem Schlitten!',
    explanation: 'Die Gesamtheit aller Orte, die ein Körper nacheinander durchläuft, heißt Bahnkurve.'
  },
  {
    q: 'Auf einer Landstraße gilt Tempo 108 km/h. Welcher Geschwindigkeit in m/s entspricht das?',
    options: [
      '30 m/s',
      '25 m/s',
      '36 m/s',
      '20 m/s'
    ],
    correct: 0,
    hint: '3 · 36 = 108! Teile also 108 durch 3,6.',
    explanation: '108 km/h : 3,6 = 30 m/s.'
  },
  {
    q: 'Eine Schnecke kriecht mit konstant 2 mm/s. Wie weit kommt sie in 10 Sekunden?',
    options: [
      '20 mm (also 2 cm)',
      '200 mm (also 20 cm)',
      '5 mm (also 0,5 cm)',
      '0,2 mm (also 0,02 cm)'
    ],
    correct: 0,
    hint: 'Jede Sekunde schafft sie 2 mm – und das 10 Sekunden lang.',
    explanation: 's = v · t = 2 mm/s · 10 s = 20 mm = 2 cm.'
  },
  {
    q: 'Was zeigt der Tachometer im Auto während der Fahrt direkt an?',
    options: [
      'Den Betrag der aktuellen Momentangeschwindigkeit',
      'Nur die Durchschnittsgeschwindigkeit der gesamten Reise',
      'Die insgesamt seit dem Kauf gefahrene Wegstrecke',
      'Die benötigte Fahrzeit bis zum eingestellten Zielort'
    ],
    correct: 0,
    hint: 'Wenn du bremst, fällt der Zeiger sofort nach unten.',
    explanation: 'Ein Tachometer zeigt die Momentangeschwindigkeit zum jeweiligen Zeitpunkt an.'
  },
  {
    q: 'Welcher der folgenden vier Geschwindigkeitswerte ist der größte?',
    options: [
      '20 m/s',
      '60 km/h',
      '15 m/s',
      '50 km/h'
    ],
    correct: 0,
    hint: 'Rechne 20 m/s mit dem Faktor 3,6 in km/h um und vergleiche!',
    explanation: '20 m/s · 3,6 = 72 km/h – das ist deutlich schneller als 60 km/h, 54 km/h (15 m/s) und 50 km/h.'
  },
  {
    q: 'Warum nennt man die Geschwindigkeit in der Physik eine gerichtete Größe (Vektorgröße)?',
    options: [
      'Weil zu ihrer vollständigen Beschreibung neben dem Betrag auch die Richtung gehört',
      'Weil sie niemals den Zahlenwert null oder Kommawerte annehmen darf',
      'Weil man sie ausschließlich mit digitalen Laser-Messgeräten bestimmen kann',
      'Weil sie immer senkrecht nach unten zum Erdmittelpunkt gerichtet ist'
    ],
    correct: 0,
    hint: 'Es macht einen Unterschied, ob ein Zug mit 100 km/h nach Berlin oder nach München fährt!',
    explanation: 'Geschwindigkeit ist ein Vektor: Sie besitzt einen Betrag (Tempo) und eine Richtung.'
  },
  {
    q: 'Carolin rollt auf ihrem E-Bike entspannt und völlig gleichmäßig mit 5 m/s dahin. Wie schnell ist das in km/h?',
    options: [
      '18 km/h',
      '15 km/h',
      '25 km/h',
      '1,4 km/h'
    ],
    correct: 0,
    hint: 'Multipliziere die 5 m/s mit 3,6 (5 · 3 = 15 und 5 · 0,6 = 3).',
    explanation: '5 m/s · 3,6 = 18 km/h – ein souveränes und entspanntes Reisetempo!'
  },

  // =========================================================================
  // STUFE 2 (Fragen 21 - 40): ALLTAG & WEG-ZEIT-GESETZ (Unterlevel 1.2)
  // =========================================================================
  {
    q: 'Wie stellt man die Grundgleichung v = s / t korrekt nach dem zurückgelegten Weg s um?',
    options: [
      's = v · t',
      's = v / t',
      's = t / v',
      's = v + t'
    ],
    correct: 0,
    hint: 'Multipliziere beide Seiten der Gleichung v = s / t mit der Zeit t.',
    explanation: 'Aus v = s / t folgt durch Multiplikation mit t das Weg-Zeit-Gesetz s = v · t.'
  },
  {
    q: 'Wie stellt man die Grundgleichung v = s / t korrekt nach der benötigten Zeit t um?',
    options: [
      't = s / v',
      't = v / s',
      't = s · v',
      't = s - v'
    ],
    correct: 0,
    hint: 'Wenn du 100 km weit mit 50 km/h fährst, brauchst du 2 Stunden – wie hast du gerechnet?',
    explanation: 'Man teilt den Weg s durch die Geschwindigkeit v: t = s / v.'
  },
  {
    q: 'Ein Fernbus fährt 3 Stunden lang konstant mit 90 km/h über die Autobahn. Wie weit kommt er?',
    options: [
      '270 km',
      '30 km',
      '93 km',
      '180 km'
    ],
    correct: 0,
    hint: 'Nutze s = v · t mit v = 90 km/h und t = 3 h.',
    explanation: 's = 90 km/h · 3 h = 270 km.'
  },
  {
    q: 'Eine Wanderin möchte eine 12 km lange Etappe mit durchschnittlich 4 km/h zurücklegen. Wie lange braucht sie?',
    options: [
      '3 Stunden',
      '48 Stunden',
      '8 Stunden',
      '0,33 Stunden'
    ],
    correct: 0,
    hint: 'Nutze t = s / v mit s = 12 km und v = 4 km/h.',
    explanation: 't = 12 km / (4 km/h) = 3 h.'
  },
  {
    q: 'Ein ICE fährt konstant mit 252 km/h. Welchen Weg legt er in genau 10 Sekunden zurück?',
    options: [
      '700 m',
      '2520 m',
      '70 m',
      '907 m'
    ],
    correct: 0,
    hint: 'Achtung Einheiten! Rechne zuerst 252 km/h durch 3,6 in m/s um (7 · 36 = 252).',
    explanation: '252 km/h : 3,6 = 70 m/s. In 10 Sekunden fährt der Zug s = 70 m/s · 10 s = 700 m.'
  },
  {
    q: 'Der Schall breitet sich in Luft mit rund 340 m/s aus. Du hörst den Donner 6 Sekunden nach dem Blitz. Wie weit ist das Gewitter entfernt?',
    options: [
      'ca. 2040 m (rund 2 km)',
      'ca. 340 m (rund 0,3 km)',
      'ca. 57 m (knapp 0,06 km)',
      'ca. 6000 m (genau 6 km)'
    ],
    correct: 0,
    hint: 'Das Licht des Blitzes ist sofort da. Rechne für den Schall s = 340 m/s · 6 s!',
    explanation: 's = 340 m/s · 6 s = 2040 m ≈ 2 km (Faustregel: Sekunden durch 3 ergibt etwa die Kilometer).'
  },
  {
    q: 'Mit welcher Geschwindigkeit breitet sich Licht im Vakuum (und näherungsweise in Luft) aus?',
    options: [
      'rund 300.000 km/s',
      'rund 340 m/s',
      'rund 3.600 km/h',
      'rund 30.000 m/s'
    ],
    correct: 0,
    hint: 'Licht schafft in einer einzigen Sekunde etwa 7,5 Erdumrundungen!',
    explanation: 'Die Vakuumlichtgeschwindigkeit beträgt c ≈ 300.000 km/s (3 · 10⁸ m/s).'
  },
  {
    q: 'Das Sonnenlicht benötigt für die 150 Millionen Kilometer bis zur Erde ungefähr wie lange?',
    options: [
      'etwa 8 Minuten und 20 Sekunden',
      'weniger als eine tausendstel Sekunde',
      'genau 24 Stunden (einen ganzen Tag)',
      'ungefähr ein volles Kalenderjahr'
    ],
    correct: 0,
    hint: 'Teile 150.000.000 km durch 300.000 km/s – das ergibt die Zeit in Sekunden!',
    explanation: 't = 150.000.000 km / 300.000 km/s = 500 s = 8 Minuten und 20 Sekunden.'
  },
  {
    q: 'Worin liegt der Unterschied zwischen Durchschnittsgeschwindigkeit und Momentangeschwindigkeit?',
    options: [
      'Der Durchschnitt mittelt über Gesamtweg durch Gesamtzeit, die Momentangeschwindigkeit gilt in einem Augenblick',
      'Die Momentangeschwindigkeit ist bei jeder Autofahrt exakt doppelt so groß wie der Durchschnitt',
      'Durchschnittsgeschwindigkeit misst man in km/h, Momentangeschwindigkeit darf nur in m/s stehen',
      'Es gibt physikalisch keinen Unterschied – beide Begriffe bedeuten immer exakt dasselbe'
    ],
    correct: 0,
    hint: 'Denke an eine Autofahrt mit Ampelstopp: Am Stopp ist v_momentan = 0, aber v_durchschnitt > 0!',
    explanation: 'v_mittel = s_gesamt / t_gesamt betrachtet das ganze Intervall, v_momentan nur einen Zeitpunkt.'
  },
  {
    q: 'Familie Weber fährt 180 km in den Urlaub: 2 Stunden Fahrt, 1 Stunde Rast auf dem Parkplatz. Wie groß ist die Durchschnittsgeschwindigkeit inklusive Pause?',
    options: [
      '60 km/h',
      '90 km/h',
      '180 km/h',
      '45 km/h'
    ],
    correct: 0,
    hint: 'Für die Durchschnittsgeschwindigkeit inkl. Pause zählt die gesamte Reisezeit t_ges = 2 h + 1 h = 3 h!',
    explanation: 'v_mittel = s_ges / t_ges = 180 km / 3 h = 60 km/h.'
  },
  {
    q: 'Ein Forschungsschiff sendet ein Echolot-Signal zum Meeresboden (Schall im Wasser: 1500 m/s). Nach 2 s kehrt das Echo zurück. Wie tief ist das Meer dort?',
    options: [
      '1500 m',
      '3000 m',
      '750 m',
      '6000 m'
    ],
    correct: 0,
    hint: 'Aufgepasst: Das Signal muss in den 2 Sekunden hinunter UND wieder hinauf laufen!',
    explanation: 'Gesamtweg des Schalls = 1500 m/s · 2 s = 3000 m. Die einfache Wassertiefe ist die Hälfte: 1500 m.'
  },
  {
    q: 'Eine Radfahrerin fährt 20 Minuten lang konstant mit 24 km/h. Welche Strecke legt sie dabei zurück?',
    options: [
      '8 km',
      '480 km',
      '12 km',
      '4,8 km'
    ],
    correct: 0,
    hint: '20 Minuten sind genau ein Drittel einer Stunde (1/3 h)!',
    explanation: 't = 20 min = 1/3 h. Damit gilt s = 24 km/h · (1/3 h) = 8 km.'
  },
  {
    q: 'Wie lange benötigt ein Sprinter mit konstanten 8 m/s für eine Strecke von 200 Metern?',
    options: [
      '25 Sekunden',
      '16 Sekunden',
      '2,5 Sekunden',
      '1600 Sekunden'
    ],
    correct: 0,
    hint: 'Rechne t = s / v = 200 m / (8 m/s).',
    explanation: 't = 200 m / (8 m/s) = 25 s.'
  },
  {
    q: 'Eine Drohne fliegt 1,8 km weit in genau 3 Minuten. Wie groß ist ihre Durchschnittsgeschwindigkeit in m/s?',
    options: [
      '10 m/s',
      '6 m/s',
      '36 m/s',
      '0,6 m/s'
    ],
    correct: 0,
    hint: 'Wandle zuerst in Meter und Sekunden um: 1,8 km = 1800 m und 3 min = 180 s.',
    explanation: 'v = 1800 m / 180 s = 10 m/s (das sind 36 km/h).'
  },
  {
    q: 'Wie funktioniert eine Abschnittskontrolle („Section Control“) zur Geschwindigkeitsmessung auf Schnellstraßen?',
    options: [
      'Sie misst die Fahrzeit zwischen zwei Kamerabrücken und berechnet v = s / t',
      'Sie misst über Drucksensoren im Asphalt das genaue Gewicht jedes Fahrzeugs',
      'Sie wertet die Motortemperatur des Fahrzeugs über eine Wärmebildkamera aus',
      'Sie misst nur an einem einzigen Punkt für eine Millisekunde per Blitzlicht'
    ],
    correct: 0,
    hint: 'Der Name „Abschnitt“ verrät es: Es wird über einen mehreren Kilometer langen Streckenabschnitt gemittelt.',
    explanation: 'Aus dem festen Abstand s zweier Messstellen und der Durchfahrtszeit t ermittelt das System die Durchschnittsgeschwindigkeit.'
  },
  {
    q: 'Zwei Läufer starten gleichzeitig über 400 m. Läufer A braucht 50 s, Läufer B braucht 80 s. Um wie viel ist A im Schnitt schneller?',
    options: [
      'Um 3 m/s (A läuft 8 m/s, B läuft 5 m/s)',
      'Um 30 m/s (Differenz der beiden Zeiten)',
      'Um 13 m/s (Summe beider Geschwindigkeiten)',
      'Um 0,3 m/s (beide sind fast gleich schnell)'
    ],
    correct: 0,
    hint: 'Berechne erst einzeln v_A = 400 / 50 und v_B = 400 / 80 und bilde die Differenz!',
    explanation: 'v_A = 8 m/s und v_B = 5 m/s. Läufer A ist also um 3 m/s schneller.'
  },
  {
    q: 'Ein Förderband im Bergwerk läuft mit 2,5 m/s. Wie viele Meter Gestein transportiert es in einer vollen Minute?',
    options: [
      '150 m',
      '25 m',
      '9 m',
      '250 m'
    ],
    correct: 0,
    hint: 'Eine Minute hat 60 Sekunden: s = 2,5 m/s · 60 s.',
    explanation: 's = 2,5 m/s · 60 s = 150 m.'
  },
  {
    q: 'Welche Aussage gilt, wenn ein Zug doppelt so lange mit exakt derselben konstanten Geschwindigkeit fährt?',
    options: [
      'Der zurückgelegte Weg s verdoppelt sich ebenfalls (Proportionalität s ~ t)',
      'Der zurückgelegte Weg s vervierfacht sich (quadratischer Zusammenhang)',
      'Der zurückgelegte Weg s bleibt unverändert gleich groß',
      'Der zurückgelegte Weg s halbiert sich durch die längere Fahrzeit'
    ],
    correct: 0,
    hint: 'Bei konstantem v gilt s = v · t: Weg und Zeit wachsen im selben Verhältnis.',
    explanation: 'Bei gleichförmiger Bewegung ist der Weg direkt proportional zur Zeit (s ~ t).'
  },
  {
    q: 'Ein Segelflugzeug gleitet in 15 Minuten 27 Kilometer weit. Wie groß ist seine Geschwindigkeit in km/h?',
    options: [
      '108 km/h',
      '54 km/h',
      '81 km/h',
      '1,8 km/h'
    ],
    correct: 0,
    hint: '15 Minuten sind eine Viertelstunde (0,25 h). In einer ganzen Stunde schafft es viermal so viel!',
    explanation: 'v = 27 km / 0,25 h = 108 km/h (bzw. 30 m/s).'
  },
  {
    q: 'Carolin erklärt einer Mitschülerin den Merksatz zur Einheitenkontrolle bei s = v · t. Welche Einheitenrechnung kürzt sich korrekt zu Metern (m)?',
    options: [
      '(m / s) · s = m',
      '(m · s) · s = m',
      '(s / m) · s = m',
      '(m / s) / s = m'
    ],
    correct: 0,
    hint: 'Die Sekunde s steht einmal im Nenner von m/s und einmal als Faktor dahinter!',
    explanation: 'Beim Multiplizieren von m/s mit s kürzt sich die Zeiteinheit s heraus und es bleibt m übrig.'
  },

  // =========================================================================
  // STUFE 3 (Fragen 41 - 60): DIAGRAMME & FUNKTIONEN (Unterlevel 1.3)
  // =========================================================================
  {
    q: 'Welche Größe wird in einem Zeit-Weg-Diagramm (t-s-Diagramm) üblicherweise auf der waagerechten Achse (x-Achse) aufgetragen?',
    options: [
      'Die Zeit t',
      'Der zurückgelegte Weg s',
      'Die Geschwindigkeit v',
      'Die Masse m des Körpers'
    ],
    correct: 0,
    hint: 'Bei physikalischen Zeitverläufen läuft die Zeit fast immer von links nach rechts!',
    explanation: 'Die unabhängige Größe Zeit t steht auf der Rechtsachse (Abszisse), der Weg s auf der Hochachse (Ordinate).'
  },
  {
    q: 'Welche Form hat der Graph einer gleichförmigen Bewegung (ab s = 0) im t-s-Diagramm?',
    options: [
      'Eine Ursprungsgerade mit konstanter positiver Steigung',
      'Eine nach oben geöffnete Parabel durch den Ursprung',
      'Eine streng monoton fallende Hyperbelkurve',
      'Eine treppenförmig springende Stufenfunktion'
    ],
    correct: 0,
    hint: 's = v · t hat mathematisch genau die Form einer proportionalen Funktion y = m · x!',
    explanation: 'Da s proportional zu t wächst, ergibt sich im t-s-Diagramm eine Gerade durch (0 | 0).'
  },
  {
    q: 'Was verrät die Steigung einer Geraden im Zeit-Weg-Diagramm (t-s-Diagramm)?',
    options: [
      'Je steiler die Gerade ansteigt, desto größer ist die Geschwindigkeit v',
      'Je steiler die Gerade ansteigt, desto länger macht der Körper Pause',
      'Je flacher die Gerade verläuft, desto schneller bewegt sich der Körper',
      'Die Steigung gibt ausschließlich die Masse des bewegten Fahrzeugs an'
    ],
    correct: 0,
    hint: 'Steil bedeutet: viel Weg Δs in kurzer Zeit Δt!',
    explanation: 'Die Steigung Δs / Δt im t-s-Diagramm entspricht exakt der Geschwindigkeit v.'
  },
  {
    q: 'Im t-s-Diagramm verläuft ein Abschnitt parallel zur waagerechten Zeitachse (waagerechte Linie bei s = 50 m). Was passiert dort?',
    options: [
      'Der Körper steht still (Pause bei s = 50 m, Geschwindigkeit v = 0)',
      'Der Körper fährt mit konstant 50 m/s geradeaus weiter',
      'Der Körper kehrt um und fährt zum Ausgangspunkt zurück',
      'Der Körper wird gleichmäßig immer schneller'
    ],
    correct: 0,
    hint: 'Die Zeit vergeht weiter nach rechts, aber der Ort s bleibt konstant bei 50 m!',
    explanation: 'Keine Ortsänderung (Δs = 0) bedeutet Stillstand: v = 0.'
  },
  {
    q: 'Im t-s-Diagramm verläuft eine Gerade von (t = 2 s | s = 10 m) zu (t = 6 s | s = 38 m). Wie groß ist v in diesem Abschnitt?',
    options: [
      '7 m/s',
      '6,33 m/s',
      '4,75 m/s',
      '28 m/s'
    ],
    correct: 0,
    hint: 'Nutze das Steigungsdreieck: v = Δs / Δt = (38 m - 10 m) / (6 s - 2 s).',
    explanation: 'Δs = 28 m und Δt = 4 s. Daraus folgt v = 28 m / 4 s = 7 m/s.'
  },
  {
    q: 'Wie sieht der Graph einer gleichförmigen Bewegung mit v = 12 m/s im Zeit-Geschwindigkeits-Diagramm (t-v-Diagramm) aus?',
    options: [
      'Eine waagerechte Gerade auf der konstanten Höhe v = 12 m/s',
      'Eine schräg nach oben ansteigende Gerade durch den Ursprung',
      'Eine Parabel, die bei v = 12 m/s ihren Scheitelpunkt hat',
      'Eine senkrechte Linie parallel zur Geschwindigkeitsachse'
    ],
    correct: 0,
    hint: 'Achtung, jetzt ist v auf der Hochachse! Und v bleibt zu jedem Zeitpunkt 12 m/s.',
    explanation: 'Da v konstant bleibt, verläuft der Graph im t-v-Diagramm waagerecht parallel zur Zeitachse.'
  },
  {
    q: 'Welche physikalische Größe entspricht dem Flächeninhalt unter dem Graphen im t-v-Diagramm?',
    options: [
      'Dem in diesem Zeitintervall zurückgelegten Weg s',
      'Der durchschnittlichen Masse des bewegten Körpers',
      'Der Steigung der Bahnkurve im Geländeprofil',
      'Dem Luftwiderstand während der gesamten Bewegung'
    ],
    correct: 0,
    hint: 'Rechteckfläche = Breite (Zeit t) mal Höhe (Geschwindigkeit v) – was ergibt v · t?',
    explanation: 'Wegen s = v · t gibt die Rechteckfläche zwischen Graph und t-Achse im t-v-Diagramm den Weg s an.'
  },
  {
    q: 'Was bedeutet es in einem eindimensionalen t-s-Diagramm, wenn die Gerade nach einer Pause wieder geradlinig nach unten bis auf s = 0 fällt?',
    options: [
      'Der Körper bewegt sich gleichförmig in Gegenrichtung zurück zum Startpunkt',
      'Der Körper rollt einen steilen Berg im Gelände hinunter und wird schneller',
      'Die Uhr läuft rückwärts und die Messung wurde abgebrochen',
      'Der Körper steht still, während der Gegenwind stärker wird'
    ],
    correct: 0,
    hint: 's gibt den Abstand vom Startpunkt an – wenn s wieder kleiner wird, nähert man sich dem Start!',
    explanation: 'Eine negative Steigung im t-s-Diagramm bedeutet Rückwärtsbewegung (Bewegung zurück Richtung Ursprung).'
  },
  {
    q: 'Wie lautet das allgemeine Weg-Zeit-Gesetz einer gleichförmigen Bewegung, wenn der Körper schon mit einem Startvorsprung s₀ bei t = 0 beginnt?',
    options: [
      's(t) = v · t + s₀',
      's(t) = (v + s₀) · t',
      's(t) = v · s₀ · t',
      's(t) = s₀ / (v · t)'
    ],
    correct: 0,
    hint: 'Denke an die lineare Funktion y = m · x + n mit dem Achsenabschnitt n = s₀!',
    explanation: 'Zum Anfangsort s₀ kommt der gefahrene Weg v · t hinzu: s(t) = v · t + s₀.'
  },
  {
    q: 'Ein Radfahrer startet beim Kilometerstein s₀ = 15 km und fährt mit 20 km/h weiter. Bei welchem Kilometerstein ist er nach 2,5 Stunden?',
    options: [
      'Bei Kilometerstein 65 km',
      'Bei Kilometerstein 50 km',
      'Bei Kilometerstein 87,5 km',
      'Bei Kilometerstein 35 km'
    ],
    correct: 0,
    hint: 'Rechne s = 20 km/h · 2,5 h + 15 km.',
    explanation: 'Er fährt 50 km weit; zusammen mit s₀ = 15 km erreicht er Kilometerstein 65 km.'
  },
  {
    q: 'Zwei Geraden schneiden sich in einem t-s-Diagramm im Punkt (t = 10 s | s = 40 m). Was passiert physikalisch an diesem Schnittpunkt?',
    options: [
      'Beide Körper befinden sich zum Zeitpunkt t = 10 s am selben Ort (Treff-/Überholpunkt)',
      'Beide Körper haben in diesem Moment zwingend exakt dieselbe Geschwindigkeit',
      'Beide Körper bleiben bei t = 10 s ruckartig stehen und beenden die Fahrt',
      'Die Summe der Wege beider Körper beträgt dort genau 40 Meter'
    ],
    correct: 0,
    hint: 'Gleiche t-Koordinate = gleiche Uhrzeit; gleiche s-Koordinate = gleicher Ort!',
    explanation: 'Ein Schnittpunkt im t-s-Diagramm bedeutet: gleicher Ort zur gleichen Zeit (Überholen oder Begegnung).'
  },
  {
    q: 'Warum kann ein reales Zeit-Weg-Diagramm niemals eine exakt senkrechte Linie (parallel zur s-Achse) enthalten?',
    options: [
      'Weil der Körper sonst in der Zeit Δt = 0 eine Strecke zurücklegen müsste (unendliche Geschwindigkeit)',
      'Weil kein Körper auf der Erde länger als wenige Sekunden stillstehen kann',
      'Weil negative Geschwindigkeiten in der Physik grundsätzlich nicht existieren',
      'Weil ein Maßband maximal Strecken bis 100 Meter erfassen kann'
    ],
    correct: 0,
    hint: 'Senkrecht hieße: Zum exakt selben Zeitpunkt t befindet sich der Körper an vielen Orten gleichzeitig!',
    explanation: 'Für Δt = 0 und Δs > 0 wäre v = Δs / 0 unendlich groß (Teleportation) – physikalisch unmöglich.'
  },
  {
    q: 'Im t-v-Diagramm liegt ein Rechteck von t = 3 s bis t = 9 s auf der konstanten Höhe v = 8 m/s. Welcher Weg wurde in diesem Intervall zurückgelegt?',
    options: [
      '48 m',
      '72 m',
      '24 m',
      '96 m'
    ],
    correct: 0,
    hint: 'Die Dauer des Intervalls beträgt Δt = 9 s - 3 s = 6 s!',
    explanation: 'Fläche = Δt · v = (9 s - 3 s) · 8 m/s = 6 s · 8 m/s = 48 m.'
  },
  {
    q: 'Im t-s-Diagramm hat Gerade A die Steigung 4 m/s und Gerade B die Steigung 12 km/h. Welcher Körper bewegt sich schneller?',
    options: [
      'Körper A (denn 4 m/s sind 14,4 km/h und damit mehr als 12 km/h)',
      'Körper B (denn der Zahlenwert 12 ist dreimal so groß wie 4)',
      'Beide Körper bewegen sich mit exakt derselben Geschwindigkeit',
      'Das lässt sich ohne Kenntnis der Körpermassen nicht entscheiden'
    ],
    correct: 0,
    hint: 'Vergleiche nie Zahlenwerte mit verschiedenen Einheiten – rechne 4 m/s erst mal 3,6!',
    explanation: '4 m/s · 3,6 = 14,4 km/h > 12 km/h. Körper A ist also schneller.'
  },
  {
    q: 'Ein Läufer läuft 10 s lang mit 6 m/s hin, macht 5 s Pause und läuft in 15 s die 60 m wieder zurück. Wie groß ist sein insgesamt zurückgelegter Weg?',
    options: [
      '120 m',
      '0 m',
      '60 m',
      '90 m'
    ],
    correct: 0,
    hint: 'Die zurückgelegte Wegstrecke zählt jeden gelaufenen Meter positiv (Hinweg + Rückweg)!',
    explanation: 'Hinweg 60 m + Pause 0 m + Rückweg 60 m = 120 m gesamte Laufstrecke (nur die Ortsverschiebung wäre 0 m).'
  },
  {
    q: 'Wie groß ist im vorigen Beispiel (60 m hin in 10 s, 5 s Pause, 60 m zurück in 15 s) der mittlere Geschwindigkeitsbetrag über die vollen 30 s?',
    options: [
      '4 m/s',
      '5 m/s',
      '2 m/s',
      '6 m/s'
    ],
    correct: 0,
    hint: 'Teile die gesamte gelaufene Wegstrecke (120 m) durch die Gesamtzeit (10 s + 5 s + 15 s = 30 s).',
    explanation: 'v_mittel = 120 m / 30 s = 4 m/s.'
  },
  {
    q: 'Im t-s-Diagramm siehst du einen Knick: Von 0–4 s steigt die Gerade flach an, ab 4 s steigt sie plötzlich viel steiler an. Was ist bei t = 4 s passiert?',
    options: [
      'Der Körper hat sein Tempo erhöht und bewegt sich ab t = 4 s schneller vorwärts',
      'Der Körper hat abgebremst und bewegt sich ab t = 4 s langsamer',
      'Der Körper hat bei t = 4 s die Richtung umgekehrt und läuft zurück',
      'Der Körper ist bei t = 4 s an einer steilen Bergwand angekommen'
    ],
    correct: 0,
    hint: 'Größere Steigung im t-s-Diagramm = größere Geschwindigkeit!',
    explanation: 'Steilere Gerade ab t = 4 s bedeutet eine höhere konstante Geschwindigkeit im zweiten Abschnitt.'
  },
  {
    q: 'Bei einer Videoanalyse blitzt ein Stroboskop alle 0,2 Sekunden auf. Die Leuchtpunkte einer rollenden Kugel haben immer 14 cm Abstand. Wie schnell rollt sie?',
    options: [
      '0,7 m/s (70 cm/s)',
      '2,8 m/s (280 cm/s)',
      '0,14 m/s (14 cm/s)',
      '7,0 m/s (700 cm/s)'
    ],
    correct: 0,
    hint: 'Gleiche Punktabstände = gleichförmige Bewegung! Rechne v = 0,14 m / 0,2 s.',
    explanation: 'v = 14 cm / 0,2 s = 70 cm/s = 0,7 m/s.'
  },
  {
    q: 'Aus der Geradengleichung s(t) = 15 m/s · t + 40 m soll abgelesen werden, wann der Körper die Marke s = 130 m erreicht.',
    options: [
      'Nach t = 6 s',
      'Nach t = 8,67 s',
      'Nach t = 11,3 s',
      'Nach t = 90 s'
    ],
    correct: 0,
    hint: 'Setze 130 = 15 · t + 40: Ziehe zuerst 40 ab und teile dann durch 15!',
    explanation: '130 m - 40 m = 90 m zu fahrender Weg. t = 90 m / (15 m/s) = 6 s.'
  },
  {
    q: 'Zwei parallele Geraden im t-s-Diagramm starten bei s₀ = 0 m und s₀ = 25 m. Welche Aussage über beide Körper stimmt?',
    options: [
      'Beide bewegen sich gleich schnell in dieselbe Richtung und halten stets 25 m Abstand',
      'Der hintere Körper holt den vorderen nach exakt 25 Sekunden ein',
      'Der obere Körper fährt schneller, weil seine Linie weiter oben liegt',
      'Beide Körper stehen still und haben 25 Meter Abstand voneinander'
    ],
    correct: 0,
    hint: 'Parallele Geraden haben exakt dieselbe Steigung – also dieselbe Geschwindigkeit v!',
    explanation: 'Gleiche Steigung bedeutet gleiche Geschwindigkeit: Der Vorsprung von 25 m bleibt dauerhaft konstant.'
  },

  // =========================================================================
  // STUFE 4 (Fragen 61 - 80): RECHNEN & RELATIVBEWEGUNG (Unterlevel 1.4)
  // =========================================================================
  {
    q: 'Zwei Radfahrer fahren auf einem geraden Radweg aufeinander zu: A mit 6 m/s, B mit 4 m/s. Wie groß ist ihre Annäherungsgeschwindigkeit (Relativgeschwindigkeit)?',
    options: [
      '10 m/s',
      '2 m/s',
      '5 m/s',
      '24 m/s'
    ],
    correct: 0,
    hint: 'Bei Gegenverkehr schrumpft der Abstand von beiden Seiten gleichzeitig!',
    explanation: 'Bei entgegengesetzter Fahrtrichtung addieren sich die Beträge: v_rel = 6 m/s + 4 m/s = 10 m/s.'
  },
  {
    q: 'Die beiden Radfahrer aus der vorigen Frage (6 m/s und 4 m/s aufeinander zu) sind anfangs 250 m voneinander entfernt. Nach welcher Zeit begegnen sie sich?',
    options: [
      'Nach 25 Sekunden',
      'Nach 125 Sekunden',
      'Nach 41,7 Sekunden',
      'Nach 62,5 Sekunden'
    ],
    correct: 0,
    hint: 'Teile den Anfangsabstand 250 m durch die gemeinsame Annäherungsgeschwindigkeit 10 m/s.',
    explanation: 't = s / (v_A + v_B) = 250 m / (10 m/s) = 25 s.'
  },
  {
    q: 'Auf der Autobahn überholt ein PKW (130 km/h) einen LKW (94 km/h), der in dieselbe Richtung fährt. Wie groß ist die Relativgeschwindigkeit des PKW zum LKW?',
    options: [
      '36 km/h (also 10 m/s)',
      '224 km/h (also 62,2 m/s)',
      '112 km/h (also 31,1 m/s)',
      '18 km/h (also 5 m/s)'
    ],
    correct: 0,
    hint: 'Bei gleicher Fahrtrichtung zählt nur der Geschwindigkeitsüberschuss (die Differenz)!',
    explanation: 'v_rel = 130 km/h - 94 km/h = 36 km/h = 10 m/s.'
  },
  {
    q: 'Ein Motorboot schafft im stehenden Wasser 5 m/s. Es fährt auf einem Fluss, der mit 2 m/s strömt, flussabwärts. Wie schnell ist das Boot relativ zum Ufer?',
    options: [
      '7 m/s',
      '3 m/s',
      '5 m/s',
      '10 m/s'
    ],
    correct: 0,
    hint: 'Flussabwärts schiebt die Strömung das Boot zusätzlich in Fahrtrichtung an.',
    explanation: 'Mit der Strömung addieren sich Eigengeschwindigkeit und Strömung: 5 m/s + 2 m/s = 7 m/s.'
  },
  {
    q: 'Dasselbe Boot (5 m/s Eigengeschwindigkeit) fährt nun auf demselben Fluss (2 m/s Strömung) flussaufwärts. Wie lange braucht es für 600 m Uferstrecke?',
    options: [
      '200 Sekunden',
      '120 Sekunden',
      '85,7 Sekunden',
      '300 Sekunden'
    ],
    correct: 0,
    hint: 'Gegen die Strömung bleibt über Grund nur v = 5 m/s - 2 m/s = 3 m/s übrig!',
    explanation: 'v_ufer = 5 m/s - 2 m/s = 3 m/s. Für 600 m braucht das Boot t = 600 m / (3 m/s) = 200 s.'
  },
  {
    q: 'Am Flughafen fährt ein Laufband mit 0,8 m/s. Ein Reisender geht darauf zusätzlich mit 1,2 m/s in Bandrichtung. Wie lange braucht er für das 60 m lange Band?',
    options: [
      '30 Sekunden',
      '50 Sekunden',
      '75 Sekunden',
      '150 Sekunden'
    ],
    correct: 0,
    hint: 'Gesamtgeschwindigkeit gegenüber der Halle: 0,8 m/s + 1,2 m/s = 2,0 m/s.',
    explanation: 'v_ges = 2,0 m/s. Damit dauert die Überquerung der 60 m genau t = 60 m / (2,0 m/s) = 30 s.'
  },
  {
    q: 'Ein Wanderer startet um 9:00 Uhr mit 4 km/h. Um 10:00 Uhr folgt ihm vom selben Startpunkt ein Radfahrer mit 12 km/h. Wann holt der Radfahrer den Wanderer ein?',
    options: [
      'Um 10:30 Uhr (nach 30 Minuten Radfahrt)',
      'Um 11:00 Uhr (nach 60 Minuten Radfahrt)',
      'Um 10:15 Uhr (nach 15 Minuten Radfahrt)',
      'Um 12:00 Uhr (nach 120 Minuten Radfahrt)'
    ],
    correct: 0,
    hint: 'Um 10:00 Uhr hat der Wanderer 4 km Vorsprung. Der Radfahrer holt pro Stunde (12 - 4) = 8 km auf!',
    explanation: 'Vorsprung 4 km geteilt durch Aufholtempo 8 km/h = 0,5 h = 30 min -> Einholung um 10:30 Uhr.'
  },
  {
    q: 'In welcher Entfernung vom Startpunkt findet das Einholen aus der vorigen Aufgabe (Wanderer 4 km/h ab 9 Uhr, Radfahrer 12 km/h ab 10 Uhr) statt?',
    options: [
      '6 km vom Startpunkt entfernt',
      '4 km vom Startpunkt entfernt',
      '12 km vom Startpunkt entfernt',
      '8 km vom Startpunkt entfernt'
    ],
    correct: 0,
    hint: 'Der Radfahrer fährt von 10:00 bis 10:30 Uhr (0,5 h) mit 12 km/h!',
    explanation: 's = 12 km/h · 0,5 h = 6 km (Probe Wanderer: 1,5 h · 4 km/h = 6 km).'
  },
  {
    q: 'Ein Auto fährt zuerst 30 Minuten mit 80 km/h und direkt danach 30 Minuten mit 120 km/h. Wie groß ist die Durchschnittsgeschwindigkeit über die volle Stunde?',
    options: [
      '100 km/h',
      '96 km/h',
      '110 km/h',
      '90 km/h'
    ],
    correct: 0,
    hint: 'Bei GLEICHEN Zeitabschnitten (je 0,5 h) darf man tatsächlich den Mittelwert bilden (oder s_ges / 1 h rechnen)!',
    explanation: 's₁ = 40 km, s₂ = 60 km -> s_ges = 100 km in t_ges = 1 h, also v_mittel = 100 km/h.'
  },
  {
    q: 'Die internationale Raumstation ISS umkreist die Erde auf einer Bahn von rund 42.600 km Umfang in etwa 90 Minuten. Wie schnell ist sie ungefähr?',
    options: [
      'rund 28.400 km/h (knapp 7,9 km/s)',
      'rund 2.840 km/h (knapp 0,8 km/s)',
      'rund 473 km/h (knapp 131 m/s)',
      'rund 300.000 km/h (Lichtgeschwindigkeit)'
    ],
    correct: 0,
    hint: '90 Minuten sind 1,5 Stunden. Teile 42.600 km durch 1,5 h!',
    explanation: 'v = 42.600 km / 1,5 h = 28.400 km/h ≈ 7,89 km/s.'
  },
  {
    q: 'Ein Marathonläufer läuft 42 km mit konstant 14 km/h. Um welche Uhrzeit erreicht er das Ziel, wenn der Startschuss um 09:15 Uhr fällt?',
    options: [
      'Um 12:15 Uhr',
      'Um 11:45 Uhr',
      'Um 12:45 Uhr',
      'Um 13:15 Uhr'
    ],
    correct: 0,
    hint: 'Berechne erst die Laufzeit t = 42 km / (14 km/h).',
    explanation: 't = 42 / 14 = 3 Stunden. 09:15 Uhr + 3 Stunden = 12:15 Uhr.'
  },
  {
    q: 'Ein Laser-Entfernungsmesser auf der Erde schickt einen Lichtpuls zum Mond (Abstand 384.000 km). Nach welcher Zeit trifft das reflektierte Echo wieder auf der Erde ein?',
    options: [
      'Nach ca. 2,56 Sekunden',
      'Nach ca. 1,28 Sekunden',
      'Nach ca. 0,64 Sekunden',
      'Nach ca. 12,8 Sekunden'
    ],
    correct: 0,
    hint: 'Lichtgeschwindigkeit c = 300.000 km/s – und vergiss nicht den Hin- UND Rückweg (768.000 km)!',
    explanation: 'Gesamtstrecke 2 · 384.000 km = 768.000 km. t = 768.000 km / 300.000 km/s = 2,56 s.'
  },
  {
    q: 'Ein 15 m langer LKW fährt mit 20 m/s. Ein dahinter fahrender PKW fährt mit 30 m/s. Der Überholweg relativ zum LKW (inkl. Sicherheitsabständen vorher & nachher) beträgt 70 m. Wie lange dauert der Überholvorgang?',
    options: [
      '7 Sekunden',
      '2,3 Sekunden',
      '3,5 Sekunden',
      '1,4 Sekunden'
    ],
    correct: 0,
    hint: 'Relativ zum LKW nähert sich und überholt der PKW mit Δv = 30 m/s - 20 m/s = 10 m/s.',
    explanation: 't = s_rel / Δv = 70 m / (10 m/s) = 7 s (der PKW legt dabei auf der Straße 7 s · 30 m/s = 210 m zurück!).'
  },
  {
    q: 'Welche Strecke auf der Straße legt der überholende PKW (30 m/s) während dieser 7 Sekunden Überholdauer insgesamt zurück?',
    options: [
      '210 Meter',
      '70 Meter',
      '140 Meter',
      '350 Meter'
    ],
    correct: 0,
    hint: 'Multipliziere die Überholzeit 7 s mit der tatsächlichen Eigengeschwindigkeit des PKW (30 m/s)!',
    explanation: 's_PKW = 30 m/s · 7 s = 210 m – deshalb braucht man beim Überholen so viel freie Sicht!'
  },
  {
    q: 'Die Kontinentalplatte Europas driftet mit etwa 2,5 cm pro Jahr von Nordamerika weg. Wie weit driften beide Kontinente in 1 Million Jahren auseinander?',
    options: [
      '25 Kilometer',
      '2,5 Kilometer',
      '250 Kilometer',
      '250 Meter'
    ],
    correct: 0,
    hint: '2,5 cm · 1.000.000 = 2.500.000 cm. Teile durch 100 für Meter und durch 1000 für Kilometer!',
    explanation: '2.500.000 cm = 25.000 m = 25 km.'
  },
  {
    q: 'Zwei Züge fahren auf parallelen Gleisen mit exakt je 90 km/h in dieselbe Richtung nebeneinander her. Wie erscheint der Nachbarzug einem Fahrgast beim Blick aus dem Fenster?',
    options: [
      'Der Nachbarzug scheint gegenüber dem eigenen Fenster stillzustehen (v_rel = 0)',
      'Der Nachbarzug scheint mit 180 km/h nach vorne vorbeizurasen',
      'Der Nachbarzug scheint mit 90 km/h rückwärts zu rollen',
      'Der Nachbarzug scheint doppelt so lang zu sein wie im Bahnhof'
    ],
    correct: 0,
    hint: 'Gleiche Richtung und gleiches Tempo ergibt v_rel = 90 km/h - 90 km/h = 0!',
    explanation: 'Da die Relativgeschwindigkeit null ist, ruht der Nachbarzug im Bezugssystem des eigenen Zuges.'
  },
  {
    q: 'Ein Gepard kann für kurze Zeit mit 108 km/h jagen, eine Antilope flieht mit 90 km/h. Der Gepard startet 60 m hinter ihr. Wie lange bräuchte er bei konstantem Tempo zum Einholen?',
    options: [
      '12 Sekunden',
      '3,3 Sekunden',
      '2 Sekunden',
      '30 Sekunden'
    ],
    correct: 0,
    hint: 'Rechne beide in m/s um: 108 km/h = 30 m/s und 90 km/h = 25 m/s -> Δv = 5 m/s!',
    explanation: 'Aufholgeschwindigkeit Δv = 30 m/s - 25 m/s = 5 m/s. Für 60 m Abstand braucht er t = 60 m / (5 m/s) = 12 s.'
  },
  {
    q: 'Ein Radfahrer legt die ersten 6 km in 15 Minuten und die nächsten 9 km in 30 Minuten zurück. Wie groß ist seine Durchschnittsgeschwindigkeit über die gesamte Fahrt?',
    options: [
      '20 km/h',
      '21 km/h',
      '18 km/h',
      '15 km/h'
    ],
    correct: 0,
    hint: 'Gesamtweg s_ges = 6 + 9 = 15 km. Gesamtzeit t_ges = 15 + 30 = 45 min = 0,75 h!',
    explanation: 'v_mittel = 15 km / 0,75 h = 20 km/h.'
  },
  {
    q: 'Ein Haar wächst gleichmäßig etwa 0,35 mm pro Tag. Wie viele Millimeter wächst es in 40 Tagen?',
    options: [
      '14 mm (1,4 cm)',
      '1,4 mm (0,14 cm)',
      '140 mm (14 cm)',
      '7 mm (0,7 cm)'
    ],
    correct: 0,
    hint: 'Rechne s = 0,35 mm/Tag · 40 Tage (0,35 · 10 = 3,5; mal 4 = 14).',
    explanation: 's = 0,35 mm/d · 40 d = 14 mm = 1,4 cm.'
  },
  {
    q: 'Ein 100-m-Sprint-Zeitnehmer am Ziel startet seine Handstoppuhr nicht beim Rauch der Startpistole, sondern erst, als er den Knall (v_Schall = 340 m/s) hört. Welcher Messfehler entsteht?',
    options: [
      'Die gestoppte Laufzeit fällt um ca. 0,29 Sekunden ZU KURZ (zu gut) aus',
      'Die gestoppte Laufzeit fällt um ca. 0,29 Sekunden ZU LANG (zu schlecht) aus',
      'Es entsteht gar kein Fehler, weil Schall 100 m ohne Zeitverlust überbrückt',
      'Die gestoppte Laufzeit fällt um volle 3,4 Sekunden zu kurz aus'
    ],
    correct: 0,
    hint: 'Der Läufer läuft schon los, während der Schall für die 100 m noch t = 100 / 340 ≈ 0,29 s unterwegs ist!',
    explanation: 'Die Uhr wird 0,29 s zu spät gestartet – dadurch fehlt diese Zeitspanne auf der Stoppuhr!'
  },

  // =========================================================================
  // STUFE 5 (Fragen 81 - 100): MEISTER-TRANSFER (Boss-Dungeon 1.B)
  // =========================================================================
  {
    q: 'Ein 120 m langer Güterzug fährt mit konstant 15 m/s über eine 330 m lange Brücke. Wie lange dauert es vom Auffahren der Lok bis der letzte Waggon die Brücke verlässt?',
    options: [
      '30 Sekunden',
      '22 Sekunden',
      '8 Sekunden',
      '14 Sekunden'
    ],
    correct: 0,
    hint: 'Klassische Transferfalle: Die Lok muss die Brückenlänge (330 m) PLUS die eigene Zuglänge (120 m) zurücklegen!',
    explanation: 'Gesamtweg s = 330 m + 120 m = 450 m. Bei 15 m/s dauert das t = 450 m / (15 m/s) = 30 s.'
  },
  {
    q: 'Klassiker der Physik: Jemand fährt eine Bergstrecke mit 30 km/h hinauf und exakt dieselbe Strecke mit 60 km/h wieder hinunter. Wie groß ist die Durchschnittsgeschwindigkeit für Hin- und Rückfahrt?',
    options: [
      '40 km/h',
      '45 km/h',
      '50 km/h',
      '36 km/h'
    ],
    correct: 0,
    hint: 'Vorsicht, NICHT 45 km/h! Nimm zum Testen z. B. 60 km Bergstrecke an: Hin 2 h, Zurück 1 h -> 120 km in 3 h!',
    explanation: 'Man verbringt doppelt so viel Zeit beim langsamen Bergauffahren: 120 km / (2 h + 1 h) = 40 km/h!'
  },
  {
    q: 'Ein ICE (200 m lang, 50 m/s) fährt komplett durch einen Tunnel. Vom Eintauchen der Zugspitze bis zum Austritt des Zugendes vergehen 34 s. Wie lang ist der Tunnel?',
    options: [
      '1.500 Meter',
      '1.700 Meter',
      '1.900 Meter',
      '850 Meter'
    ],
    correct: 0,
    hint: 'In 34 s fährt die Zugspitze s_ges = 50 m/s · 34 s = 1700 m. Ziehe davon die Zuglänge (200 m) ab!',
    explanation: 's_ges = s_Tunnel + L_Zug = 1700 m -> s_Tunnel = 1700 m - 200 m = 1500 m.'
  },
  {
    q: 'Zwei Züge (Länge 100 m mit 25 m/s und Länge 140 m mit 35 m/s) fahren auf Nachbargleisen in ENTGEGENGESETZTER Richtung aneinander vorbei. Wie lange dauert die Vorbeifahrt beider Züge?',
    options: [
      '4 Sekunden',
      '24 Sekunden',
      '6,86 Sekunden',
      '9,6 Sekunden'
    ],
    correct: 0,
    hint: 'Gesamtlänge 100 m + 140 m = 240 m; Relativgeschwindigkeit bei Gegenverkehr 25 m/s + 35 m/s = 60 m/s!',
    explanation: 't = (L₁ + L₂) / (v₁ + v₂) = 240 m / (60 m/s) = 4 s.'
  },
  {
    q: 'Wie lange dauert die Vorbeifahrt derselben beiden Züge (100 m mit 25 m/s und 140 m mit 35 m/s), wenn der schnellere den langsameren in GLEICHER Richtung überholt?',
    options: [
      '24 Sekunden',
      '4 Sekunden',
      '14 Sekunden',
      '10 Sekunden'
    ],
    correct: 0,
    hint: 'Der Relativweg bleibt 240 m, aber die Relativgeschwindigkeit beträgt jetzt nur 35 m/s - 25 m/s = 10 m/s!',
    explanation: 't = (100 m + 140 m) / (35 m/s - 25 m/s) = 240 m / (10 m/s) = 24 s.'
  },
  {
    q: 'Ein Schwimmer schwimmt mit 1,5 m/s Eigengeschwindigkeit genau senkrecht zum Ufer los, während der Fluss mit 2,0 m/s seitlich strömt. Wie groß ist seine tatsächliche Geschwindigkeit über dem Flussgrund?',
    options: [
      '2,5 m/s (Satz des Pythagoras aus 1,5 und 2,0)',
      '3,5 m/s (einfache Summe aus 1,5 und 2,0)',
      '0,5 m/s (Differenz aus 2,0 und 1,5)',
      '1,75 m/s (Mittelwert beider Geschwindigkeiten)'
    ],
    correct: 0,
    hint: 'Die beiden Geschwindigkeitsvektoren stehen im rechten Winkel (90°) zueinander: v² = 1,5² + 2,0²!',
    explanation: 'Nach Pythagoras gilt v = √(1,5² + 2,0²) = √(2,25 + 4,0) = √6,25 = 2,5 m/s.'
  },
  {
    q: 'Im selben Fluss (Breite 60 m, Strömung 2,0 m/s) schwimmt der Schwimmer weiterhin mit 1,5 m/s senkrecht Richtung Gegenüber. Um wie viele Meter wird er bis zur Ankunft flussabwärts abgetrieben?',
    options: [
      'Um 80 Meter',
      'Um 60 Meter',
      'Um 40 Meter',
      'Um 120 Meter'
    ],
    correct: 0,
    hint: 'Die Überquerungszeit hängt NUR von der Quergeschwindigkeit ab: t = 60 m / (1,5 m/s) = 40 s!',
    explanation: 'Überquerungszeit t = 40 s. In diesen 40 s treibt ihn die Strömung s_drift = 2,0 m/s · 40 s = 80 m ab.'
  },
  {
    q: 'Zwei Städte A und B liegen 210 km auseinander. Um 08:00 Uhr startet Zug 1 in A Richtung B (80 km/h). Um 08:30 Uhr startet Zug 2 in B Richtung A (90 km/h). Wann begegnen sie sich?',
    options: [
      'Um 09:30 Uhr',
      'Um 09:15 Uhr',
      'Um 10:00 Uhr',
      'Um 09:45 Uhr'
    ],
    correct: 0,
    hint: 'Bis 08:30 Uhr ist Zug 1 schon 40 km gefahren -> Restabstand um 08:30 Uhr: 170 km bei v_rel = 80 + 90 = 170 km/h!',
    explanation: 'Um 08:30 Uhr trennen beide noch 170 km. Mit 170 km/h Annäherung dauert es noch genau 1 Stunde -> 09:30 Uhr.'
  },
  {
    q: 'Eine Radarfalle am Weltraumbahnhof sendet einen Funkpuls (c = 300.000 km/s) zu einem Satelliten. Das Echo kehrt nach exakt 0,004 Sekunden (4 ms) zurück. Wie hoch fliegt der Satellit?',
    options: [
      '600 km',
      '1.200 km',
      '300 km',
      '2.400 km'
    ],
    correct: 0,
    hint: 'Gesamtweg = 300.000 km/s · 0,004 s = 1.200 km – teile durch 2 für die einfache Entfernung!',
    explanation: 'Für den einfachen Weg braucht der Puls 0,002 s: d = 300.000 km/s · 0,002 s = 600 km.'
  },
  {
    q: 'Auf einer 400-m-Rundbahn im Stadion starten zwei Läufer am selben Punkt in GLEICHER Richtung: A läuft 5 m/s, B läuft 3 m/s. Nach welcher Zeit überrundet A den Läufer B zum ersten Mal?',
    options: [
      'Nach 200 Sekunden',
      'Nach 50 Sekunden',
      'Nach 80 Sekunden',
      'Nach 133 Sekunden'
    ],
    correct: 0,
    hint: 'Für eine Überrundung muss A genau eine volle Stadionrunde (400 m) MEHR gelaufen sein als B!',
    explanation: 'Δv = 5 m/s - 3 m/s = 2 m/s. Für 400 m Vorsprung braucht A genau t = 400 m / (2 m/s) = 200 s.'
  },
  {
    q: 'Nach welcher Zeit begegnen sich dieselben beiden Läufer (5 m/s und 3 m/s auf der 400-m-Rundbahn) zum ersten Mal, wenn sie am Startpunkt in ENTGEGENGESETZTER Richtung loslaufen?',
    options: [
      'Nach 50 Sekunden',
      'Nach 200 Sekunden',
      'Nach 80 Sekunden',
      'Nach 100 Sekunden'
    ],
    correct: 0,
    hint: 'Zusammen müssen beide Wege genau eine Runde (400 m) ergeben: (5 + 3) m/s = 8 m/s!',
    explanation: 't = 400 m / (5 m/s + 3 m/s) = 400 m / (8 m/s) = 50 s.'
  },
  {
    q: 'Ein Stein fällt in einen tiefen Brunnen. Wenn man die Fallzeit vernachlässigt, würde der Schall allein für 170 m Tiefe wie lange nach oben brauchen (v_Schall = 340 m/s)?',
    options: [
      '0,5 Sekunden',
      '2,0 Sekunden',
      '1,0 Sekunde',
      '0,25 Sekunden'
    ],
    correct: 0,
    hint: 'Teile den Schallweg 170 m durch die Schallgeschwindigkeit 340 m/s.',
    explanation: 't_Schall = 170 m / (340 m/s) = 0,5 s.'
  },
  {
    q: 'Ein Flugzeug schafft gegenüber der Luft 240 km/h. Es fliegt zu einem 360 km entfernten Ziel gegen starken Gegenwind (60 km/h) hin und mit demselben Rückenwind (60 km/h) zurück. Wie lange dauert der gesamte Hin- und Rückflug?',
    options: [
      '3 Stunden und 12 Minuten (3,2 h)',
      'Genau 3 Stunden und 0 Minuten (3,0 h)',
      '4 Stunden und 0 Minuten (4,0 h)',
      '2 Stunden und 30 Minuten (2,5 h)'
    ],
    correct: 0,
    hint: 'Hin mit 180 km/h -> 2,0 h. Zurück mit 300 km/h -> 360/300 = 1,2 h! Wind kostet unterm Strich immer Zeit!',
    explanation: 't_hin = 360 / 180 = 2,0 h; t_rück = 360 / 300 = 1,2 h (= 1 h 12 min). Summe: 3 h 12 min!'
  },
  {
    q: 'Eine Rolltreppe befördert eine ruhig stehende Person in 60 s nach oben. Geht die Person auf der STEHENDEN Rolltreppe selbst, braucht sie 30 s. Wie lange braucht sie, wenn sie auf der FAHRENDEN Rolltreppe mitgeht?',
    options: [
      '20 Sekunden',
      '15 Sekunden',
      '45 Sekunden',
      '30 Sekunden'
    ],
    correct: 0,
    hint: 'Pro Sekunde schafft die Treppe 1/60 der Länge und die Person 1/30 (= 2/60) der Länge -> zusammen 3/60 = 1/20 pro Sekunde!',
    explanation: 'v_ges = L/60 + L/30 = 3L/60 = L/20. Also dauert es gemeinsam genau 20 Sekunden!'
  },
  {
    q: 'Für eine Bewegung gilt s₁(t) = 12 · t + 30 und für eine zweite Bewegung auf derselben Geraden s₂(t) = -8 · t + 230 (s in m, t in s). Wann treffen sich beide Körper?',
    options: [
      'Bei t = 10 s (am Ort s = 150 m)',
      'Bei t = 50 s (am Ort s = 630 m)',
      'Bei t = 20 s (am Ort s = 270 m)',
      'Bei t = 13 s (am Ort s = 186 m)'
    ],
    correct: 0,
    hint: 'Setze beide Ortsfunktionen gleich: 12t + 30 = -8t + 230 -> bringe -8t mit +8t nach links!',
    explanation: '20t = 200 -> t = 10 s. Eingesetzt ergibt sich der Treffpunkt s = 12 · 10 + 30 = 150 m.'
  },
  {
    q: 'Ein Radfahrer plant eine 60-km-Tour mit einem Gesamtschnitt von 20 km/h (also in 3 h). Nach den ersten 30 km hat er wegen Gegenwind nur 15 km/h geschafft. Wie schnell muss er auf den zweiten 30 km fahren, um den 20-km/h-Schnitt noch zu retten?',
    options: [
      '30 km/h',
      '25 km/h',
      '20 km/h',
      '45 km/h'
    ],
    correct: 0,
    hint: 'Für die ersten 30 km mit 15 km/h hat er schon 2 der 3 geplanten Stunden verbraucht! Es bleibt nur noch 1 Stunde für 30 km!',
    explanation: 'Gesamtzeitbudget = 60 km / (20 km/h) = 3 h. Nach t₁ = 2 h bleibt t₂ = 1 h für 30 km -> v₂ = 30 km/h.'
  },
  {
    q: 'Warum wäre es im vorigen Beispiel (60-km-Tour, Ziel-Schnitt 20 km/h) UNMÖGLICH, den Schnitt noch zu retten, wenn der Radfahrer für die ersten 30 km nur 10 km/h geschafft hätte?',
    options: [
      'Weil er für die ersten 30 km bereits die vollen 3 Stunden Gesamtzeit verbraucht hätte',
      'Weil ein Fahrrad physikalisch niemals schneller als 25 km/h rollen kann',
      'Weil der Mittelwert aus 10 km/h und jeder anderen Zahl immer kleiner als 15 bleibt',
      'Weil der Gegenwind auf der zweiten Streckenhälfte immer doppelt so stark wird'
    ],
    correct: 0,
    hint: 'Wie lange dauern 30 km bei 10 km/h – und wie viel Zeit war für die gesamten 60 km eingeplant?',
    explanation: '30 km / (10 km/h) = 3 h. Für die zweiten 30 km blieben 0 Sekunden übrig!'
  },
  {
    q: 'Ein Erdbeben löst schnelle P-Wellen (6 km/s) und langsamere S-Wellen (4 km/s) gleichzeitig aus. An einer Messstation treffen die S-Wellen 15 Sekunden NACH den P-Wellen ein. Wie weit ist das Epizentrum entfernt?',
    options: [
      '180 km',
      '150 km',
      '90 km',
      '300 km'
    ],
    correct: 0,
    hint: 'Zeitdifferenz Δt = s/4 - s/6 = 15 s. Hauptnenner von 4 und 6 ist 12: (3s - 2s)/12 = s/12 = 15!',
    explanation: 'Aus s/4 - s/6 = s/12 = 15 s folgt s = 12 · 15 km = 180 km (Probe: P braucht 30 s, S braucht 45 s).'
  },
  {
    q: 'Auf dem Minutenzeiger und dem Stundenzeiger einer großen Turmuhr sitzt jeweils an der Spitze ein Käfer. Der Minutenzeiger ist genauso lang wie der Stundenzeiger. Um welchen Faktor bewegt sich der Käfer auf dem Minutenzeiger schneller?',
    options: [
      '12-mal so schnell',
      '60-mal so schnell',
      '24-mal so schnell',
      'Genau gleich schnell'
    ],
    correct: 0,
    hint: 'Der Minutenzeiger schafft eine volle Runde in 1 Stunde, der Stundenzeiger eine volle Runde in 12 Stunden!',
    explanation: 'Bei gleichem Bahnradius legt der Minutenzeiger denselben Kreisumfang in 1/12 der Zeit zurück -> 12-fache Geschwindigkeit.'
  },
  {
    q: 'Carolin fährt mit ihrem E-Bike konstant 25 km/h. 600 m hinter ihr startet ein sportlicher Rennradfahrer mit 34 km/h. Nach welcher Zeit hat er zu Carolin aufgeschlossen?',
    options: [
      'Nach 240 Sekunden (4 Minuten)',
      'Nach 60 Sekunden (1 Minute)',
      'Nach 120 Sekunden (2 Minuten)',
      'Nach 400 Sekunden (6,7 Minuten)'
    ],
    correct: 0,
    hint: 'Geschwindigkeitsdifferenz Δv = 34 km/h - 25 km/h = 9 km/h. Rechne 9 km/h durch 3,6 in m/s um (= 2,5 m/s)!',
    explanation: 'Δv = 9 km/h = 2,5 m/s. Für die 600 m Rückstand braucht er t = 600 m / (2,5 m/s) = 240 s = 4 Minuten.'
  }
];