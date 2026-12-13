// js/questions9/world2.js
// KLASSE 9 - WELT 2: BEWEGUNG II (Beschleunigung, Brems- & Anhalteweg, Freier Fall & F = m * a)
// Linear gestaffelt: 1-20 Grundlagen a | 21-40 s=1/2*a*t² & Bremsweg | 41-60 Freier Fall | 61-80 Dynamik F=m*a | 81-100 Meister-Transfer

export const QUESTIONS_9_W2 = [
  // =========================================================================
  // STUFE 1 (Fragen 1 - 20): EINSTIEG & GRUNDLAGEN BESCHLEUNIGUNG (2.1)
  // =========================================================================
  {
    q: 'Was beschreibt die physikalische Größe „Beschleunigung“?',
    options: [
      'Wie schnell sich die Geschwindigkeit eines Körpers pro Zeiteinheit ändert',
      'Wie viele Kilometer ein Körper bei konstantem Tempo insgesamt zurücklegt',
      'Wie stark die Masse eines Körpers beim schnellen Fahren zunimmt',
      'Wie lange ein Fahrzeug für eine gleichförmige Autobahnfahrt benötigt'
    ],
    correct: 0,
    hint: 'Beschleunigen heißt im Alltag schneller (oder langsamer!) werden – also Geschwindigkeitsänderung pro Zeit.',
    explanation: 'Die Beschleunigung gibt die Geschwindigkeitsänderung Δv pro Zeitspanne Δt an.'
  },
  {
    q: 'Welches Formelzeichen steht in der Physik international für die Beschleunigung?',
    options: [
      'Das kleine a (vom lateinischen Wort acceleratio)',
      'Das kleine b (vom deutschen Wort Beschleunigung)',
      'Das kleine v (vom lateinischen Wort velocitas)',
      'Das große F (vom englischen Wort Force)'
    ],
    correct: 0,
    hint: 'Denke an das englische „acceleration“ oder an Newtons berühmte Formel F = m · a!',
    explanation: 'Die Beschleunigung trägt das Formelzeichen a.'
  },
  {
    q: 'Welche offizielle Grundeinheit (SI-Einheit) besitzt die Beschleunigung a?',
    options: [
      'Meter durch Sekunde zum Quadrat (m/s²)',
      'Meter pro Sekunde (m/s)',
      'Kilometer pro Stunde (km/h)',
      'Meter mal Sekunde zum Quadrat (m·s²)'
    ],
    correct: 0,
    hint: 'Geschwindigkeitsänderung (in m/s) geteilt durch Zeit (in s) ergibt (m/s) / s!',
    explanation: 'Da man m/s nochmals durch s teilt, lautet die SI-Einheit der Beschleunigung m/s².'
  },
  {
    q: 'Was bedeutet die Angabe „Ein Zug beschleunigt konstant mit a = 2 m/s²“ ganz konkret?',
    options: [
      'Seine Geschwindigkeit nimmt in jeder Sekunde um 2 m/s zu',
      'Er legt in jeder einzelnen Sekunde exakt 2 Meter Weg zurück',
      'Er fährt dauerhaft mit einer konstanten Geschwindigkeit von 2 m/s',
      'Seine Geschwindigkeit verdoppelt sich in jeder einzelnen Sekunde'
    ],
    correct: 0,
    hint: 'Lies m/s² als „(Meter pro Sekunde) pro Sekunde“!',
    explanation: 'a = 2 m/s² heißt: Pro Sekunde wächst die Geschwindigkeit um jeweils +2 m/s an.'
  },
  {
    q: 'Mit welcher Definitionsgleichung berechnet man eine gleichmäßige Beschleunigung a?',
    options: [
      'a = Δv / Δt (Geschwindigkeitsänderung geteilt durch Zeitspanne)',
      'a = Δv · Δt (Geschwindigkeitsänderung mal Zeitspanne)',
      'a = Δs / Δt (zurückgelegter Weg geteilt durch Zeitspanne)',
      'a = Δt / Δv (Zeitspanne geteilt durch Geschwindigkeitsänderung)'
    ],
    correct: 0,
    hint: 'Schau auf die Einheit m/s²: Oben steht m/s (also Δv), unten steht s (also Δt).',
    explanation: 'Die mittlere bzw. konstante Beschleunigung berechnet sich über a = Δv / Δt.'
  },
  {
    q: 'Ein Sprinter beschleunigt aus dem Stand in 4 Sekunden gleichmäßig auf 12 m/s. Wie groß ist seine Beschleunigung?',
    options: [
      '3 m/s²',
      '48 m/s²',
      '8 m/s²',
      '0,33 m/s²'
    ],
    correct: 0,
    hint: 'Rechne a = Δv / Δt mit Δv = 12 m/s und Δt = 4 s.',
    explanation: 'a = 12 m/s / 4 s = 3 m/s².'
  },
  {
    q: 'Wie nennt man eine Bewegung mit negativer Beschleunigung (a < 0 in Bewegungsrichtung) in der Physik?',
    options: [
      'Verzögerte Bewegung (Bremsvorgang)',
      'Gleichförmige Bewegung ohne Krafteinwirkung',
      'Schwerelose Bewegung im luftleeren Raum',
      'Unbeschleunigte Ruhebewegung am Startort'
    ],
    correct: 0,
    hint: 'Wenn Δv negativ ist, wird die Geschwindigkeit kleiner – das Fahrzeug bremst!',
    explanation: 'Nimmt der Betrag der Geschwindigkeit ab (a < 0), spricht man von Verzögerung oder Bremsbeschleunigung.'
  },
  {
    q: 'Wie groß ist die Beschleunigung a eines Zuges, der mit völlig konstanten 180 km/h geradeaus fährt?',
    options: [
      'a = 0 m/s²',
      'a = 50 m/s²',
      'a = 180 m/s²',
      'a = 9,81 m/s²'
    ],
    correct: 0,
    hint: 'Ändert sich die Geschwindigkeit, wenn Betrag und Richtung konstant bleiben?',
    explanation: 'Ohne Geschwindigkeitsänderung ist Δv = 0, also gilt bei jeder gleichförmigen Bewegung a = 0 m/s²!'
  },
  {
    q: 'Welche Geschwindigkeit v erreicht ein Körper aus dem Stand (v₀ = 0) nach der Zeit t bei konstanter Beschleunigung a?',
    options: [
      'v = a · t',
      'v = a / t',
      'v = ½ · a · t',
      'v = a + t'
    ],
    correct: 0,
    hint: 'Stelle a = v / t (bei Start aus der Ruhe) nach v um!',
    explanation: 'Aus dem Stand wächst die Geschwindigkeit proportional zur Zeit: v(t) = a · t.'
  },
  {
    q: 'Eine Achterbahn startet aus der Ruhe mit konstant a = 5 m/s². Wie schnell ist sie nach 3 Sekunden?',
    options: [
      '15 m/s (das sind 54 km/h)',
      '8 m/s (das sind 28,8 km/h)',
      '22,5 m/s (das sind 81 km/h)',
      '1,67 m/s (das sind 6 km/h)'
    ],
    correct: 0,
    hint: 'Nutze v = a · t = 5 m/s² · 3 s.',
    explanation: 'v = 5 m/s² · 3 s = 15 m/s (multipliziert mit 3,6 ergibt das 54 km/h).'
  },
  {
    q: 'Ein Elektroauto beschleunigt in 5 Sekunden von 0 auf 72 km/h. Wie groß ist seine Beschleunigung in m/s²?',
    options: [
      '4 m/s²',
      '14,4 m/s²',
      '20 m/s²',
      '2 m/s²'
    ],
    correct: 0,
    hint: 'Wichtig: Rechne zuerst 72 km/h durch 3,6 in m/s um (= 20 m/s) und teile dann durch 5 s!',
    explanation: '72 km/h = 20 m/s. Damit gilt a = 20 m/s / 5 s = 4 m/s².'
  },
  {
    q: 'Ein Radfahrer fährt mit 10 m/s und bremst in 5 Sekunden gleichmäßig bis zum völligen Stillstand ab. Wie lautet seine Beschleunigung a?',
    options: [
      '-2 m/s²',
      '+2 m/s²',
      '-50 m/s²',
      '-0,5 m/s²'
    ],
    correct: 0,
    hint: 'Δv = v_Ende - v_Anfang = 0 m/s - 10 m/s = -10 m/s. Teile durch 5 s!',
    explanation: 'a = (0 m/s - 10 m/s) / 5 s = -2 m/s². Das Minuszeichen zeigt die Verzögerung an.'
  },
  {
    q: 'Ein Motorrad fährt bereits mit 12 m/s und beschleunigt dann 4 Sekunden lang mit a = 3 m/s². Wie schnell fährt es danach?',
    options: [
      '24 m/s',
      '12 m/s',
      '15 m/s',
      '36 m/s'
    ],
    correct: 0,
    hint: 'Zum Anfangstempo 12 m/s kommt der Zuwachs Δv = a · t = 3 m/s² · 4 s = 12 m/s hinzu!',
    explanation: 'v = v₀ + a · t = 12 m/s + 12 m/s = 24 m/s.'
  },
  {
    q: 'Wie lange braucht ein Flugzeug beim Start (aus dem Stand, konstant a = 2,5 m/s²), um die Abhebegeschwindigkeit von 75 m/s zu erreichen?',
    options: [
      '30 Sekunden',
      '187,5 Sekunden',
      '15 Sekunden',
      '3 Sekunden'
    ],
    correct: 0,
    hint: 'Stelle v = a · t nach der Zeit um: t = v / a = 75 / 2,5.',
    explanation: 't = v / a = (75 m/s) / (2,5 m/s²) = 30 s.'
  },
  {
    q: 'Warum beschleunigt ein Karussell-Fahrgast auch dann, wenn sich das Karussell mit völlig konstantem Tempo im Kreis dreht?',
    options: [
      'Weil sich auf einer Kreisbahn ständig die Richtung des Geschwindigkeitsvektors ändert',
      'Weil jedes Karussell pro Runde automatisch schneller werden muss',
      'Weil auf einer Kreisbahn überhaupt keine Reibung mehr vorhanden ist',
      'Das stimmt nicht – bei konstantem Tempo im Kreis ist die Beschleunigung null'
    ],
    correct: 0,
    hint: 'Geschwindigkeit ist ein Vektor (Betrag UND Richtung). Jede Richtungsänderung ist eine Geschwindigkeitsänderung!',
    explanation: 'Da sich die Bewegungsrichtung fortlaufend ändert, wirkt ständig eine zum Zentrum gerichtete Radialbeschleunigung.'
  },
  {
    q: 'Wodurch erkennt man auf einer Stroboskop-Aufnahme (Blitze in gleichen Zeitabständen), dass eine Kugel gleichmäßig beschleunigt?',
    options: [
      'Die Abstände zwischen benachbarten Kugelbildern werden von Blitz zu Blitz größer',
      'Alle Kugelbilder haben über die gesamte Bahn exakt denselben Abstand',
      'Alle Kugelbilder liegen auf einem einzigen Punkt übereinander',
      'Die Abstände wechseln zufällig zwischen sehr groß und sehr klein'
    ],
    correct: 0,
    hint: 'Wenn die Kugel schneller wird, schafft sie im nächsten gleichen Zeitintervall Δt mehr Strecke!',
    explanation: 'Wachsende Geschwindigkeit bedeutet zunehmende Wegstücke pro gleichem Blitzintervall.'
  },
  {
    q: 'Ein ICE erhöht sein Tempo auf freier Strecke in 20 Sekunden von 30 m/s auf 50 m/s. Wie groß ist seine mittlere Beschleunigung?',
    options: [
      '1,0 m/s²',
      '2,5 m/s²',
      '4,0 m/s²',
      '0,5 m/s²'
    ],
    correct: 0,
    hint: 'Berechne zuerst nur den Zuwachs Δv = 50 m/s - 30 m/s = 20 m/s!',
    explanation: 'a = Δv / Δt = (50 m/s - 30 m/s) / 20 s = 20 m/s / 20 s = 1,0 m/s².'
  },
  {
    q: 'Wie sieht der Graph einer gleichmäßig beschleunigten Bewegung (Start aus dem Stand) im Zeit-Geschwindigkeits-Diagramm (t-v-Diagramm) aus?',
    options: [
      'Eine vom Ursprung aus geradlinig ansteigende Gerade',
      'Eine waagerechte Parallele zur Zeitachse',
      'Eine steil nach unten fallende Hyperbel',
      'Ein geschlossener Vollkreis um den Ursprung'
    ],
    correct: 0,
    hint: 'v = a · t bedeutet: v ist direkt proportional zu t!',
    explanation: 'Da v proportional zur Zeit wächst, ergibt sich im t-v-Diagramm eine Ursprungsgerade mit der Steigung a.'
  },
  {
    q: 'Was gibt die Steigung einer Geraden im Zeit-Geschwindigkeits-Diagramm (t-v-Diagramm) physikalisch an?',
    options: [
      'Die Beschleunigung a des Körpers',
      'Den zurückgelegten Weg s des Körpers',
      'Die Masse m des bewegten Fahrzeugs',
      'Die verstrichene Pausenzeit am Startort'
    ],
    correct: 0,
    hint: 'Steigung im t-v-Diagramm = Hochachsen-Änderung Δv geteilt durch Rechtsachsen-Änderung Δt!',
    explanation: 'Die Steigung Δv / Δt einer Kurve im t-v-Diagramm ist genau die Beschleunigung a.'
  },
  {
    q: 'Carolin fährt auf ihrem E-Bike aus dem Stand an und erreicht nach 4 Sekunden geschmeidig 6 m/s (21,6 km/h). Mit welchem Wert hat sie beschleunigt?',
    options: [
      '1,5 m/s²',
      '2,4 m/s²',
      '24 m/s²',
      '0,67 m/s²'
    ],
    correct: 0,
    hint: 'Teile Δv = 6 m/s durch Δt = 4 s.',
    explanation: 'a = 6 m/s / 4 s = 1,5 m/s² – ein angenehmer, sportlicher Ampelstart!'
  },

  // =========================================================================
  // STUFE 2 (Fragen 21 - 40): WEG-ZEIT-GESETZ, DIAGRAMME & BREMSWEG (2.2)
  // =========================================================================
  {
    q: 'Mit welcher Formel berechnet man den zurückgelegten Weg s bei einer gleichmäßig beschleunigten Bewegung aus dem Stand (v₀ = 0)?',
    options: [
      's = ½ · a · t²',
      's = a · t',
      's = a · t²',
      's = 2 · a · t'
    ],
    correct: 0,
    hint: 'Im t-v-Diagramm ist die Fläche unter der Ursprungsgeraden ein Dreieck: ½ · Grundseite t · Höhe (a·t)!',
    explanation: 'Die Dreiecksfläche ½ · t · v mit v = a · t liefert das Weg-Zeit-Gesetz s = ½ · a · t².'
  },
  {
    q: 'Warum steht im Weg-Zeit-Gesetz s = ½ · a · t² der Faktor ½ vor a · t² (und nicht einfach s = v_Ende · t)?',
    options: [
      'Weil der Körper bei 0 startet und seine Durchschnittsgeschwindigkeit genau ½ · v_Ende beträgt',
      'Weil die Hälfte der Energie immer sofort durch Luftreibung verloren geht',
      'Weil jede Sekunde bei beschleunigten Bewegungen nur halb so lang dauert',
      'Weil man den Hin- und Rückweg immer durch zwei teilen muss'
    ],
    correct: 0,
    hint: 'Zwischen 0 m/s am Anfang und v_Ende am Schluss liegt im Mittel genau die halbe Endgeschwindigkeit!',
    explanation: 'Bei gleichmäßigem Anstieg von 0 auf v = a·t ist v_mittel = ½ · v = ½ · a · t, also s = v_mittel · t = ½ · a · t².'
  },
  {
    q: 'Ein Bobschlitten startet aus der Ruhe mit konstant a = 2 m/s². Welchen Weg hat er nach t = 5 Sekunden zurückgelegt?',
    options: [
      '25 Meter',
      '10 Meter',
      '50 Meter',
      '5 Meter'
    ],
    correct: 0,
    hint: 'Setze in s = ½ · a · t² ein: ½ · 2 · 5² = 1 · 25.',
    explanation: 's = 0,5 · 2 m/s² · (5 s)² = 1 · 25 m = 25 m.'
  },
  {
    q: 'Ein Körper beschleunigt gleichmäßig aus dem Stand. In der 1. Sekunde legt er 3 m zurück. Wie weit ist er nach insgesamt 2 Sekunden vom Start entfernt?',
    options: [
      '12 Meter (vierfacher Weg bei doppelter Zeit)',
      '6 Meter (doppelter Weg bei doppelter Zeit)',
      '9 Meter (dreifacher Weg bei doppelter Zeit)',
      '3 Meter (der Weg pro Sekunde bleibt gleich)'
    ],
    correct: 0,
    hint: 'Wegen s ~ t² bedeutet doppelte Zeit (2² = 4) den VIERFACHEN Gesamtweg!',
    explanation: 'Aus s ~ t² folgt: Nach 2 s hat der Körper 2² = 4-mal so viel Strecke geschafft, also 4 · 3 m = 12 m.'
  },
  {
    q: 'Welche Kurvenform entsteht im Zeit-Weg-Diagramm (t-s-Diagramm) bei einer gleichmäßig beschleunigten Bewegung aus dem Stand?',
    options: [
      'Ein nach oben geöffneter Parabelbogen (halbe Parabel)',
      'Eine schräg ansteigende Ursprungsgerade',
      'Eine waagerechte Parallele zur Zeitachse',
      'Eine nach unten fallende Hyperbel'
    ],
    correct: 0,
    hint: 's(t) = ½ · a · t² ist mathematisch eine quadratische Funktion (wie y = c · x²)!',
    explanation: 'Quadratische Abhängigkeit s ~ t² erzeugt im t-s-Diagramm eine immer steiler werdende Parabel.'
  },
  {
    q: 'Woran erkennt man an der Parabel im t-s-Diagramm anschaulich, dass die Momentangeschwindigkeit immer größer wird?',
    options: [
      'Die Kurve (bzw. ihre Tangente) wird mit wachsender Zeit immer steiler',
      'Die Kurve nähert sich immer flacher einer waagerechten Grenzlinie an',
      'Die Kurve knickt alle zwei Sekunden im rechten Winkel nach unten ab',
      'Die Fläche über der Kurve bleibt zu jedem Zeitpunkt konstant'
    ],
    correct: 0,
    hint: 'Steigung im t-s-Diagramm = Geschwindigkeit! Was macht die Steigung einer Parabel nach rechts?',
    explanation: 'Die Tangentensteigung im t-s-Diagramm gibt die Momentangeschwindigkeit an – wird die Kurve steiler, wächst v.'
  },
  {
    q: 'Ein Sportwagen beschleunigt mit a = 6 m/s² aus dem Stand. Nach welcher Zeit t hat er die Marke s = 75 m erreicht?',
    options: [
      'Nach 5 Sekunden',
      'Nach 12,5 Sekunden',
      'Nach 25 Sekunden',
      'Nach 3,5 Sekunden'
    ],
    correct: 0,
    hint: 'Stelle s = ½ · a · t² nach t um: t = √(2·s / a) = √(150 / 6)!',
    explanation: 't² = (2 · 75 m) / (6 m/s²) = 150 / 6 = 25 s² -> Wurzel ziehen liefert t = 5 s.'
  },
  {
    q: 'Woraus setzt sich im Straßenverkehr der gesamte Anhalteweg eines Fahrzeugs bei einer Gefahrbremsung zusammen?',
    options: [
      'Anhalteweg = Reaktionsweg + Bremsweg',
      'Anhalteweg = Bremsweg minus Reaktionsweg',
      'Anhalteweg = Reaktionsweg mal Fahrzeugmasse',
      'Anhalteweg = halber Bremsweg zum Quadrat'
    ],
    correct: 0,
    hint: 'Erst erkennt der Fahrer die Gefahr und setzt den Fuß aufs Pedal, DANN erst greifen die Bremsen!',
    explanation: 'Während der Reaktionszeit rollt das Auto ungebremst weiter (Reaktionsweg), danach folgt der Bremsweg.'
  },
  {
    q: 'Welche Bewegungsart führt das Auto während der Reaktionszeit (z. B. 1 Sekunde Schrecksekunde, noch vor dem Treten der Bremse) aus?',
    options: [
      'Eine gleichförmige Bewegung mit der bisherigen Fahrgeschwindigkeit (s_R = v · t_R)',
      'Eine bereits stark verzögerte Bewegung mit halber Bremskraft',
      'Einen freien Fall mit der Erdbeschleunigung g = 9,81 m/s²',
      'Gar keine Bewegung, weil das Auto im Schreckmoment kurz stillsteht'
    ],
    correct: 0,
    hint: 'Solange der Fuß noch auf dem Weg zum Bremspedal ist, bremst das Auto noch nicht!',
    explanation: 'In der Reaktionszeit t_R fährt das Fahrzeug konstant mit v weiter: s_Reaktion = v · t_R.'
  },
  {
    q: 'Ein Autofahrer fährt mit 54 km/h (15 m/s) durch die Stadt. Seine Reaktionszeit bis zum Bremsbeginn beträgt 0,8 Sekunden. Wie lang ist allein sein Reaktionsweg?',
    options: [
      '12 Meter',
      '15 Meter',
      '43,2 Meter',
      '6 Meter'
    ],
    correct: 0,
    hint: 'Rechne s_R = v · t_R = 15 m/s · 0,8 s.',
    explanation: 'Allein bis die Bremse überhaupt anspricht, rollt das Auto schon 15 m/s · 0,8 s = 12 m weit!'
  },
  {
    q: 'Wie verändert sich der Reaktionsweg (bei gleicher Reaktionszeit), wenn ein Fahrer doppelt so schnell fährt (z. B. 60 km/h statt 30 km/h)?',
    options: [
      'Der Reaktionsweg verdoppelt sich',
      'Der Reaktionsweg vervierfacht sich',
      'Der Reaktionsweg bleibt exakt gleich lang',
      'Der Reaktionsweg verachtfacht sich'
    ],
    correct: 0,
    hint: 'In s_R = v · t_R steht v nur einfach (linear), nicht im Quadrat!',
    explanation: 'Da s_R proportional zu v ist, verdoppelt sich bei doppeltem Tempo der Reaktionsweg.'
  },
  {
    q: 'Wie verändert sich dagegen der reine BREMSWEG (bei gleicher Bremsverzögerung), wenn ein Fahrer doppelt so schnell fährt (60 km/h statt 30 km/h)?',
    options: [
      'Der Bremsweg vervierfacht sich',
      'Der Bremsweg verdoppelt sich nur',
      'Der Bremsweg verdreifacht sich',
      'Der Bremsweg bleibt unverändert'
    ],
    correct: 0,
    hint: 'Doppeltes Tempo braucht doppelte Bremszeit BEI doppelter Durchschnittsgeschwindigkeit: 2 · 2 = 4!',
    explanation: 'Wegen s_Brems = v² / (2·a) wächst der Bremsweg quadratisch mit der Geschwindigkeit: 2² = 4-facher Bremsweg!'
  },
  {
    q: 'Bei Tempo 50 km/h hat ein PKW auf trockener Straße etwa 15 m reinen Bremsweg. Wie lang ist der reine Bremsweg desselben PKW bei 100 km/h?',
    options: [
      'ca. 60 Meter (viermal so lang)',
      'ca. 30 Meter (doppelt so lang)',
      'ca. 45 Meter (dreimal so lang)',
      'ca. 150 Meter (zehnmal so lang)'
    ],
    correct: 0,
    hint: 'Von 50 km/h auf 100 km/h verdoppelt sich die Geschwindigkeit -> Bremsweg mal 4!',
    explanation: 'Doppelte Geschwindigkeit bedeutet vierfachen Bremsweg: 4 · 15 m = 60 m.'
  },
  {
    q: 'Wie stark verlängert sich der reine Bremsweg sogar, wenn man mit 90 km/h statt mit 30 km/h (dreifache Geschwindigkeit!) fährt?',
    options: [
      'Auf das 9-Fache',
      'Auf das 3-Fache',
      'Auf das 6-Fache',
      'Auf das 12-Fache'
    ],
    correct: 0,
    hint: 'Dreifache Geschwindigkeit ins Quadrat setzen: 3² = ?',
    explanation: 'Wegen s_Brems ~ v² führt 3-faches Tempo zu 3² = 9-fachem Bremsweg!'
  },
  {
    q: 'Ein Zug fährt mit 20 m/s und bremst mit konstanter Verzögerung von 1 m/s² bis zum Stillstand. Wie lange dauert der Bremsvorgang und wie lang ist der Bremsweg?',
    options: [
      '20 Sekunden Bremszeit und 200 Meter Bremsweg',
      '20 Sekunden Bremszeit und 400 Meter Bremsweg',
      '10 Sekunden Bremszeit und 100 Meter Bremsweg',
      '20 Sekunden Bremszeit und 20 Meter Bremsweg'
    ],
    correct: 0,
    hint: 'Bremszeit t = 20 / 1 = 20 s. Bremsweg s = ½ · a · t² = 0,5 · 1 · 20²!',
    explanation: 't = 20 s und s = 0,5 · 1 m/s² · 400 s² = 200 m (oder über v_mittel = 10 m/s · 20 s = 200 m).'
  },
  {
    q: 'Welcher Einfluss verlängert im Alltag den BREMSWEG (nicht den Reaktionsweg!)?',
    options: [
      'Glatte, nasse oder vereiste Fahrbahn sowie abgefahrene Reifen',
      'Müdigkeit oder Ablenkung durch einen Blick aufs Smartphone',
      'Laute Musik im Fahrzeuginnenraum vor dem Erkennen der Gefahr',
      'Eine längere Schrecksekunde durch schlechte Sicht bei Nebel'
    ],
    correct: 0,
    hint: 'Ablenkung/Müdigkeit verlängern die Reaktionszeit – Straßenglätte verringert dagegen die Bremsverzögerung a!',
    explanation: 'Nässe, Laub, Schnee oder Eis verringern die Reibung und damit die Verzögerung a – der Bremsweg wächst stark an.'
  },
  {
    q: 'Welcher Einfluss verlängert dagegen den REAKTIONSWEG eines Fahrers?',
    options: [
      'Ablenkung (z. B. Handy), Übermüdung oder Alkoholeinfluss',
      'Eine regennasse Straße bei ansonsten voller Aufmerksamkeit',
      'Ein etwas geringerer Reifendruck an der Hinterachse',
      'Abgenutzte Bremsbeläge an den Vorderrädern'
    ],
    correct: 0,
    hint: 'Was vergrößert die Zeitspanne t_R zwischen Gefahr-Sehen und Bremse-Treten?',
    explanation: 'Müdigkeit und Ablenkung erhöhen die Reaktionszeit t_R und verlängern damit direkt den Reaktionsweg v · t_R.'
  },
  {
    q: 'Im t-v-Diagramm steigt die Geschwindigkeit von t = 0 s bis t = 6 s geradlinig von 0 m/s auf 18 m/s an. Wie groß ist der zurückgelegte Weg (Fläche unter dem Graphen)?',
    options: [
      '54 Meter',
      '108 Meter',
      '18 Meter',
      '36 Meter'
    ],
    correct: 0,
    hint: 'Die Fläche unter der Geraden ist ein rechtwinkliges Dreieck: A = ½ · 6 s · 18 m/s.',
    explanation: 's = ½ · 6 s · 18 m/s = 54 m.'
  },
  {
    q: 'Ein PKW fährt mit 20 m/s (72 km/h). Nach 1,0 s Reaktionszeit macht er eine Vollbremsung mit a = 8 m/s² Verzögerung. Wie lang ist der gesamte Anhalteweg?',
    options: [
      '45 Meter (20 m Reaktionsweg + 25 m Bremsweg)',
      '25 Meter (0 m Reaktionsweg + 25 m Bremsweg)',
      '70 Meter (20 m Reaktionsweg + 50 m Bremsweg)',
      '36 Meter (16 m Reaktionsweg + 20 m Bremsweg)'
    ],
    correct: 0,
    hint: 's_R = 20 m/s · 1 s = 20 m. Bremszeit t_B = 20 / 8 = 2,5 s -> s_B = ½ · 8 · 2,5² = 25 m (oder v²/(2a) = 400/16 = 25 m)!',
    explanation: 'Reaktionsweg 20 m + Bremsweg 25 m = 45 m gesamter Anhalteweg.'
  },
  {
    q: 'Wie sieht der Graph eines gleichmäßigen Bremsvorgangs bis zum Stillstand im Zeit-Weg-Diagramm (t-s-Diagramm) aus?',
    options: [
      'Eine anfangs steile Kurve, die immer flacher wird und schließlich waagerecht ausläuft',
      'Eine vom höchsten Punkt geradlinig bis auf s = 0 zurückfallende Gerade',
      'Eine nach oben geöffnete Parabel, die am Ende senkrecht nach oben zeigt',
      'Eine waagerechte Linie auf der Höhe s = 0 über die gesamte Bremszeit'
    ],
    correct: 0,
    hint: 'Beim Bremsen bewegt man sich immer noch VORWÄRTS (s nimmt noch zu!), aber die Steigung sinkt auf null!',
    explanation: 'Der Ort s wächst weiter bis zum Haltepunkt, während die Kurvensteigung (Geschwindigkeit v) sanft auf 0 abnimmt.'
  },

  // =========================================================================
  // STUFE 3 (Fragen 41 - 60): FREIER FALL & GRAVITATION (Unterlevel 2.3)
  // =========================================================================
  {
    q: 'Wann spricht man in der Physik von einem „freien Fall“ im strengen Sinn?',
    options: [
      'Wenn ein Körper ausschließlich unter dem Einfluss der Schwerkraft fällt (ohne Luftwiderstand)',
      'Wenn ein Fallschirmspringer seinen Schirm geöffnet hat und gleichförmig schwebt',
      'Wenn ein Körper an einer Feder aufgehängt auf und ab schwingt',
      'Nur dann, wenn ein Gegenstand aus einem Flugzeug in Wolkenhöhe abgeworfen wird'
    ],
    correct: 0,
    hint: '„Frei“ bedeutet hier: frei von bremsenden Einflüssen wie Luftreibung oder Halteseilen!',
    explanation: 'Beim idealen freien Fall wirkt allein die Gravitationskraft (Gewichtskraft), Luftwiderstand wird vernachlässigt.'
  },
  {
    q: 'Welchen Zahlenwert hat die Fallbeschleunigung (Ortsfaktor) g nahe der Erdoberfläche?',
    options: [
      'g ≈ 9,81 m/s² (für Überschlagsrechnungen oft 10 m/s²)',
      'g ≈ 3,60 m/s² (Umrechnungsfaktor der Kinematik)',
      'g ≈ 1,62 m/s² (Ortsfaktor auf der Erdoberfläche)',
      'g ≈ 98,1 m/s² (Zehnfache Erdbeschleunigung)'
    ],
    correct: 0,
    hint: 'Es ist derselbe Zahlenwert wie der Ortsfaktor 9,81 N/kg aus der Kräftelehre!',
    explanation: 'Auf der Erde beträgt die Fallbeschleunigung g ≈ 9,81 m/s² (rund 10 m/s²).'
  },
  {
    q: 'In einer luftleeren Vakuum-Fallröhre werden gleichzeitig eine schwere Bleikugel und eine leichte Vogelfeder losgelassen. Was beobachtet man?',
    options: [
      'Bleikugel und Vogelfeder fallen exakt gleich schnell und kommen gleichzeitig unten an',
      'Die Bleikugel kommt zehnmal schneller unten an, weil sie eine größere Masse hat',
      'Die Vogelfeder schwebt im Vakuum schwerelos oben an der Röhrendecke',
      'Beide fallen im Vakuum überhaupt nicht mehr, weil ohne Luft keine Schwerkraft wirkt'
    ],
    correct: 0,
    hint: 'Berühmter Versuch von Galileo Galilei (und von Apollo-15-Astronauten auf dem Mond nachgestellt)!',
    explanation: 'Ohne Luftwiderstand ist die Fallbeschleunigung g für ALLE Körper unabhängig von ihrer Masse exakt gleich groß!'
  },
  {
    q: 'Warum fällt ein glattes Blatt Papier im Klassenzimmer langsamer zu Boden als dasselbe Blatt, wenn man es vorher zu einer festen Kugel zusammenknüllt?',
    options: [
      'Weil das glatte Blatt eine viel größere Angriffsfläche und damit größeren Luftwiderstand hat',
      'Weil das Blatt durch das Zusammenknüllen eine doppelt so große Masse bekommt',
      'Weil auf flache Gegenstände grundsätzlich eine kleinere Erdanziehungskraft wirkt',
      'Weil sich zwischen den Papierfalten ein magnetisches Feld Richtung Boden aufbaut'
    ],
    correct: 0,
    hint: 'Die Masse des Papiers ändert sich beim Knüllen nicht – was ändert sich aber drastisch?',
    explanation: 'Gleiche Masse, aber viel kleinere Querschnittsfläche: Der bremsende Luftwiderstand sinkt stark!'
  },
  {
    q: 'Ein Stein fällt frei ohne Anfangsgeschwindigkeit von einer Klippe (rechne mit g ≈ 10 m/s²). Welche Geschwindigkeit hat er nach 3 Sekunden Fallzeit?',
    options: [
      'ca. 30 m/s (108 km/h)',
      'ca. 15 m/s (54 km/h)',
      'ca. 45 m/s (162 km/h)',
      'ca. 90 m/s (324 km/h)'
    ],
    correct: 0,
    hint: 'Nutze v = g · t ≈ 10 m/s² · 3 s.',
    explanation: 'Nach 3 s freiem Fall beträgt die Geschwindigkeit v = g · t ≈ 30 m/s (genau: 29,43 m/s).'
  },
  {
    q: 'Welche Fallstrecke s legt derselbe Stein im freien Fall (g ≈ 10 m/s²) in diesen ersten 3 Sekunden zurück?',
    options: [
      'ca. 45 Meter',
      'ca. 30 Meter',
      'ca. 90 Meter',
      'ca. 15 Meter'
    ],
    correct: 0,
    hint: 'Nutze das Fallgesetz s = ½ · g · t² ≈ ½ · 10 · 3²!',
    explanation: 's = 0,5 · 10 m/s² · 9 s² = 45 m (mit 9,81 m/s² sind es 44,15 m).'
  },
  {
    q: 'Wie tief fällt ein Körper im freien Fall auf der Erde (g = 9,81 m/s²) allein in der allerersten Sekunde (t = 1 s)?',
    options: [
      'ca. 4,9 Meter (knapp 5 m)',
      'ca. 9,81 Meter (knapp 10 m)',
      'ca. 1,0 Meter',
      'ca. 19,6 Meter (knapp 20 m)'
    ],
    correct: 0,
    hint: 'Vorsicht, häufige Falle: Nicht 9,81 m! Vergiss den Faktor ½ in s = ½ · g · 1² nicht!',
    explanation: 'In der 1. Sekunde erreicht er zwar v = 9,81 m/s, fällt aber s = ½ · 9,81 m/s² · 1 s² ≈ 4,91 m tief.'
  },
  {
    q: 'Eine Turmspringerin springt vom 5-Meter-Turm ohne Absprung nach unten ins Wasser (rechne mit g ≈ 10 m/s²). Wie lange dauert ihr Fall bis zur Wasseroberfläche?',
    options: [
      'ca. 1,0 Sekunde',
      'ca. 0,5 Sekunden',
      'ca. 2,0 Sekunden',
      'ca. 5,0 Sekunden'
    ],
    correct: 0,
    hint: 'Setze s = 5 m in s = ½ · 10 · t² = 5 · t² ein!',
    explanation: 'Aus 5 m = 5 m/s² · t² folgt t² = 1 s², also t ≈ 1,0 s (Aufprallgeschwindigkeit ca. 10 m/s = 36 km/h).'
  },
  {
    q: 'Wie lange dauert der freie Fall vom 20-Meter-Klippenfelsen (vierfache Höhe gegenüber dem 5-m-Turm, g ≈ 10 m/s²)?',
    options: [
      'ca. 2,0 Sekunden (doppelte Fallzeit bei vierfacher Höhe)',
      'ca. 4,0 Sekunden (vierfache Fallzeit bei vierfacher Höhe)',
      'ca. 1,5 Sekunden',
      'ca. 8,0 Sekunden'
    ],
    correct: 0,
    hint: 't = √(2·h / g) = √(40 / 10) = √4! Vierfache Höhe bedeutet nur doppelte Fallzeit.',
    explanation: 't = √(2 · 20 m / 10 m/s²) = √4 s² = 2,0 s.'
  },
  {
    q: 'Mit welcher Formel berechnet man allgemein die Fallzeit t aus einer bekannten Fallhöhe h im freien Fall?',
    options: [
      't = √(2 · h / g)',
      't = 2 · h / g',
      't = h / g',
      't = √(h / (2 · g))'
    ],
    correct: 0,
    hint: 'Stelle h = ½ · g · t² schrittweise um: Erst mal 2, dann durch g, zuletzt die Quadratwurzel ziehen!',
    explanation: 'Aus h = ½ · g · t² folgt t² = 2h / g und damit t = √(2h / g).'
  },
  {
    q: 'Auf dem Mond beträgt die Fallbeschleunigung nur etwa g_Mond ≈ 1,6 m/s² (rund ein Sechstel der Erde). Was gilt dort für einen aus 5 m Höhe fallenden Hammer?',
    options: [
      'Er fällt deutlich langsamer als auf der Erde und braucht etwa 2,5 Sekunden bis zum Boden',
      'Er fällt genauso schnell wie auf der Erde und braucht ebenfalls 1,0 Sekunde',
      'Er fällt gar nicht nach unten, weil es auf dem Mond keine Gravitation gibt',
      'Er fällt sechsmal schneller als auf der Erde, weil auf dem Mond die Luft fehlt'
    ],
    correct: 0,
    hint: 'Rechne t = √(2 · 5 m / 1,6 m/s²) = √(10 / 1,6) = √6,25!',
    explanation: 'Wegen des kleineren g_Mond dauert der Fall t = √6,25 s = 2,5 s (auf der Erde nur ~1,0 s).'
  },
  {
    q: 'Warum wird ein Fallschirmspringer (auch noch VOR dem Öffnen des Schirms) bei einem langen Sprung aus 4000 m Höhe nach einigen Sekunden nicht mehr weiter schneller?',
    options: [
      'Weil der mit dem Tempo wachsende Luftwiderstand irgendwann genauso groß ist wie seine Gewichtskraft',
      'Weil die Erdanziehungskraft unterhalb von 3000 m Höhe plötzlich stark abnimmt',
      'Weil kein Körper auf der Erde schneller als die Schallgeschwindigkeit 50 m/s sein kann',
      'Weil die kalte Höhenluft den Springer magnetisch in der Schwebe hält'
    ],
    correct: 0,
    hint: 'Wenn Luftwiderstand nach oben = Gewichtskraft nach unten ist, herrscht Kräftegleichgewicht (a = 0)!',
    explanation: 'Bei ca. 200 km/h gleichen sich Gewichtskraft und Luftwiderstand aus -> konstante Grenzgeschwindigkeit!'
  },
  {
    q: 'Warum fallen trotz gleicher Fallbeschleunigung g in beiden Versuchen (ohne Vakuum!) eine schwere Eisenkugel und eine gleich große Styroporkugel unterschiedlich schnell durch Luft?',
    options: [
      'Bei gleicher Form ist der Luftwiderstand bei beiden ähnlich, bremst die leichte Styroporkugel aber relativ zu ihrer kleinen Gewichtskraft viel früher aus',
      'Auf die Eisenkugel wirkt im freien Fall eine größere Fallbeschleunigung g als auf Styropor',
      'Styropor wird von der Erdatmosphäre elektrisch abgestoßen',
      'Eisen zieht die Luftmoleküle vor sich ein und erzeugt ein Vakuum'
    ],
    correct: 0,
    hint: 'Die Styroporkugel hat eine winzige Gewichtskraft – diese wird vom Luftwiderstand schon bei kleinem Tempo ausgeglichen!',
    explanation: 'Die leichte Kugel erreicht das Kräftegleichgewicht (F_Luft = F_G) schon bei viel geringerer Geschwindigkeit.'
  },
  {
    q: 'Galileo Galilei untersuchte um 1600 die Fallgesetze nicht an senkrecht fallenden Kugeln, sondern an Kugeln auf einer flachen „Fallrinne“ (schiefen Ebene). Warum?',
    options: [
      'Um die Beschleunigung „zu verdünnen“ (verkleinern), damit er die Zeiten mit damaligen Uhren genau messen konnte',
      'Weil es im Jahr 1600 in Italien keine hohen Türme für Fallversuche gab',
      'Weil Kugeln beim senkrechten Fall ihre quadratische Zeitabhängigkeit verlieren',
      'Weil Kugeln auf einer schiefen Ebene völlig ohne Beschleunigung gleichförmig rollen'
    ],
    correct: 0,
    hint: 'Ohne elektronische Stoppuhr ist 1 Sekunde freier Fall kaum messbar – auf der flachen Rinne gilt weiter s ~ t², nur langsamer!',
    explanation: 'Auf der schiefen Ebene wirkt nur ein Bruchteil von g: Die Bewegung läuft zeitlupenartig ab, gehorcht aber exakt s ~ t².'
  },
  {
    q: 'Ein Wassertropfen fällt von einem 80 m hohen Staudamm frei nach unten (g ≈ 10 m/s², Luftreibung vernachlässigt). Mit welcher Geschwindigkeit trifft er unten auf?',
    options: [
      '40 m/s (144 km/h)',
      '80 m/s (288 km/h)',
      '20 m/s (72 km/h)',
      '16 m/s (57,6 km/h)'
    ],
    correct: 0,
    hint: 'Berechne zuerst die Fallzeit aus 80 = ½ · 10 · t² -> t² = 16 -> t = 4 s. Dann v = 10 · 4!',
    explanation: 'Fallzeit t = 4 s; Aufprallgeschwindigkeit v = g · t = 10 m/s² · 4 s = 40 m/s.'
  },
  {
    q: 'In welchem Verhältnis stehen die EINZELWEGE, die ein frei fallender Körper in der 1. Sekunde, in der 2. Sekunde und in der 3. Sekunde jeweils neu zurücklegt?',
    options: [
      'Im Verhältnis der ungeraden Zahlen 1 : 3 : 5 (z. B. 5 m, dann 15 m, dann 25 m)',
      'Im Verhältnis 1 : 2 : 3 (z. B. 5 m, dann 10 m, dann 15 m)',
      'Im Verhältnis 1 : 1 : 1 (in jeder Sekunde exakt gleich viele Meter)',
      'Im Verhältnis 1 : 4 : 9 (das sind die Gesamtwege ab Start, nicht die Einzelwege!)'
    ],
    correct: 0,
    hint: 'Gesamtwege nach 1 s, 2 s, 3 s sind 5 m, 20 m, 45 m. Bilde die Differenzen: 5, (20-5)=15, (45-20)=25!',
    explanation: 'Galileis Gesetz der ungeraden Zahlen: Die Teilwege aufeinanderfolgender Sekunden verhalten sich wie 1 : 3 : 5 : 7 …'
  },
  {
    q: 'Ein Schüler lässt ein vertikales Lineal los, und sein Mitschüler fängt es mit Daumen und Zeigefinger nach 20 cm (= 0,20 m) Fallstrecke auf (g ≈ 10 m/s²). Wie groß war die Reaktionszeit?',
    options: [
      'ca. 0,20 Sekunden',
      'ca. 0,04 Sekunden',
      'ca. 0,40 Sekunden',
      'ca. 1,00 Sekunde'
    ],
    correct: 0,
    hint: 'Rechne t = √(2 · s / g) = √(2 · 0,20 / 10) = √0,04!',
    explanation: 't = √(0,40 / 10) = √0,04 s² = 0,20 s – ein beliebtes Physik-Experiment zum Messen der Reaktionszeit!'
  },
  {
    q: 'Ein Ball wird senkrecht nach oben geworfen. Welche Aussage über die Erdbeschleunigung g am ALLERHÖCHSTEN Punkt (Umkehrpunkt, wo v kurzzeitig 0 ist) stimmt?',
    options: [
      'Auch im höchsten Punkt wirkt unverändert g = 9,81 m/s² senkrecht nach unten',
      'Im höchsten Punkt wird die Fallbeschleunigung g für einen Moment exakt null',
      'Im höchsten Punkt zeigt die Beschleunigung g kurzzeitig senkrecht nach oben',
      'Im höchsten Punkt ist die Beschleunigung doppelt so groß wie beim Abwurf'
    ],
    correct: 0,
    hint: 'Wäre g oben plötzlich 0, bliebe der Ball für immer in der Luft schweben! Nur v ist kurz 0, nicht a!',
    explanation: 'Die Gravitation schaltet nie ab: Während des gesamten Wurfs (aufwärts, am Scheitel und abwärts) wirkt konstant g = 9,81 m/s² nach unten.'
  },
  {
    q: 'Ein Stein wird mit v₀ = 20 m/s senkrecht nach oben geworfen (g ≈ 10 m/s², ohne Luftwiderstand). Nach welcher Zeit erreicht er seinen höchsten Punkt?',
    options: [
      'Nach 2,0 Sekunden',
      'Nach 4,0 Sekunden',
      'Nach 1,0 Sekunde',
      'Nach 20 Sekunden'
    ],
    correct: 0,
    hint: 'Jede Sekunde zieht g ihm 10 m/s von seiner Aufwärtsgeschwindigkeit ab – wann ist er von 20 m/s auf 0 m/s?',
    explanation: 'Aus v(t) = v₀ - g · t = 0 folgt t_steig = v₀ / g = 20 / 10 = 2,0 s.'
  },
  {
    q: 'Welche maximale Höhe erreicht der mit v₀ = 20 m/s senkrecht nach oben geworfene Stein aus der vorigen Aufgabe (g ≈ 10 m/s²)?',
    options: [
      '20 Meter',
      '40 Meter',
      '10 Meter',
      '200 Meter'
    ],
    correct: 0,
    hint: 'Er steigt 2,0 s lang mit einer mittleren Geschwindigkeit von ½ · 20 m/s = 10 m/s (oder Rückwärts-Fall: ½ · 10 · 2²)!',
    explanation: 'Steighöhe = Fallweg für 2 s: h = ½ · 10 m/s² · (2 s)² = 20 m.'
  },

  // =========================================================================
  // STUFE 4 (Fragen 61 - 80): TRÄGHEIT & NEWTONS DYNAMIK F = m·a (2.4)
  // =========================================================================
  {
    q: 'Was besagt das 1. Newtonsche Gesetz (Trägheitssatz)?',
    options: [
      'Ein Körper verharrt im Zustand der Ruhe oder der geradlinig gleichförmigen Bewegung, solange die Gesamtkraft auf ihn null ist',
      'Jeder Körper kommt von ganz allein zur Ruhe, sobald keine Antriebskraft mehr wirkt',
      'Ein schwerer Körper fällt im Vakuum immer schneller als ein leichter Körper',
      'Kraft und Geschwindigkeit zeigen bei jeder Bewegung immer in dieselbe Richtung'
    ],
    correct: 0,
    hint: 'Ohne resultierende Kraft gibt es keine Geschwindigkeitsänderung (a = 0) – also Ruhe ODER konstantes Weiterfliegen!',
    explanation: 'F_res = 0 bedeutet a = 0: Ein ruhender Körper bleibt in Ruhe, ein bewegter gleitet geradlinig gleichförmig weiter.'
  },
  {
    q: 'Warum kippen stehende Fahrgäste in einem Bus scheinbar nach vorne, wenn der Busfahrer plötzlich scharf bremst?',
    options: [
      'Aufgrund ihrer Trägheit behalten ihre Körper zunächst die bisherige Fahrgeschwindigkeit bei, während der Bus unter ihren Füßen langsamer wird',
      'Weil beim Bremsen des Motors eine nach vorne gerichtete magnetische Stoßkraft entsteht',
      'Weil die Luft im hinteren Teil des Busses die Fahrgäste nach vorne drückt',
      'Weil sich die Erdanziehungskraft beim Bremsen schräg nach vorne neigt'
    ],
    correct: 0,
    hint: 'Die Füße werden vom Boden abgebremst – der Oberkörper will gemäß Trägheitssatz einfach mit dem alten Tempo weiter!',
    explanation: 'Trägheit: Der Oberkörper setzt seine Vorwärtsbewegung fort, während der Busboden bereits verzögert.'
  },
  {
    q: 'Wie lautet das 2. Newtonsche Gesetz (Grundgleichung der Mechanik), das Kraft F, Masse m und Beschleunigung a verknüpft?',
    options: [
      'F = m · a',
      'F = m / a',
      'F = a / m',
      'F = ½ · m · a²'
    ],
    correct: 0,
    hint: 'Je größer die Masse m und je größer die gewünschte Beschleunigung a, desto mehr Kraft F braucht man!',
    explanation: 'Die resultierende Kraft ist das Produkt aus Masse und Beschleunigung: F = m · a (1 N = 1 kg · m/s²).'
  },
  {
    q: 'Welche resultierende Kraft F ist nötig, um einen Einkaufswagen der Gesamtmasse m = 40 kg mit a = 1,5 m/s² zu beschleunigen?',
    options: [
      '60 N',
      '26,7 N',
      '41,5 N',
      '90 N'
    ],
    correct: 0,
    hint: 'Rechne F = m · a = 40 kg · 1,5 m/s².',
    explanation: 'F = 40 kg · 1,5 m/s² = 60 kg·m/s² = 60 N.'
  },
  {
    q: 'Auf ein Spielzeugauto der Masse m = 0,5 kg wirkt eine resultierende Antriebskraft von F = 2 N. Mit welcher Beschleunigung a startet es?',
    options: [
      '4 m/s²',
      '1 m/s²',
      '0,25 m/s²',
      '2,5 m/s²'
    ],
    correct: 0,
    hint: 'Stelle F = m · a nach a um: a = F / m = 2 N / 0,5 kg!',
    explanation: 'a = F / m = 2 N / 0,5 kg = 4 m/s².'
  },
  {
    q: 'Dieselbe konstante Schubkraft F wirkt einmal auf einen leeren Güterwagen und einmal auf einen dreimal so schweren, voll beladenen Güterwagen. Wie verhalten sich ihre Beschleunigungen?',
    options: [
      'Der dreimal so schwere Wagen erfährt nur ein Drittel der Beschleunigung',
      'Der dreimal so schwere Wagen erfährt die dreifache Beschleunigung',
      'Beide Wagen beschleunigen exakt gleich schnell, weil die Kraft gleich ist',
      'Der schwere Wagen erfährt nur ein Neuntel der Beschleunigung'
    ],
    correct: 0,
    hint: 'Aus a = F / m folgt: Bei gleichem F ist die Beschleunigung a umgekehrt proportional zur Masse m!',
    explanation: 'Dreifache träge Masse setzt der Geschwindigkeitsänderung dreifachen Widerstand entgegen: a wird gedrittelt.'
  },
  {
    q: 'Ein PKW (m = 1.200 kg) fährt mit 100 km/h konstant geradeaus. Seine Reifen erzeugen 700 N Vortriebskraft. Wie groß ist die Summe aller Fahrwiderstände (Luft- und Rollreibung)?',
    options: [
      'Genau 700 N (denn bei konstanter Geschwindigkeit ist a = 0 und somit F_res = 0)',
      'Deutlich kleiner als 700 N, weil das Auto sonst sofort rückwärts fahren würde',
      'Genau 0 N, weil bei schneller Fahrt der Luftwiderstand verschwindet',
      'Genau 1.200 N, weil der Widerstand immer gleich der Masse in Kilogramm ist'
    ],
    correct: 0,
    hint: 'Konstante Geschwindigkeit -> a = 0 -> resultierende Gesamtkraft F_res = m · 0 = 0 N!',
    explanation: 'Damit v konstant bleibt, müssen sich Antriebskraft (700 N) und Reibungskräfte (700 N) exakt aufheben!'
  },
  {
    q: 'Warum zeigt F = m · a sofort logisch, dass im freien Fall ein schwerer Stein (10 kg) und ein leichter Stein (1 kg) dieselbe Fallbeschleunigung g haben?',
    options: [
      'Weil auf den 10-mal schwereren Stein zwar die 10-fache Gewichtskraft wirkt, er aber auch die 10-fache träge Masse besitzt – die Masse kürzt sich in a = F_G / m heraus!',
      'Weil auf beide Steine exakt dieselbe Gewichtskraft von 9,81 Newton wirkt',
      'Weil die Masse eines Körpers beim Loslassen im freien Fall verschwindet',
      'Weil schwere Körper mehr Luft verdrängen und dadurch Auftrieb gewinnen'
    ],
    correct: 0,
    hint: 'Setze F_G = m · g in a = F_G / m ein: Was kürzt sich im Bruch (m · g) / m weg?',
    explanation: 'Schwere Masse (in F_G = m·g) und träge Masse (in F = m·a) sind gleich: a = (m·g)/m = g für jede Masse!'
  },
  {
    q: 'Ein Auto der Masse 1.500 kg soll mit einer Verzögerung von 6 m/s² abgebremst werden. Welche gesamte Bremskraft müssen Reifen und Fahrbahn aufbringen?',
    options: [
      '9.000 N (9 kN)',
      '250 N (0,25 kN)',
      '4.500 N (4,5 kN)',
      '15.000 N (15 kN)'
    ],
    correct: 0,
    hint: 'Nutze F = m · a = 1.500 kg · 6 m/s².',
    explanation: 'F_Brems = 1.500 kg · 6 m/s² = 9.000 N = 9 kN.'
  },
  {
    q: 'Eine Raumsonde (m = 500 kg) fliegt im fernen Weltall fernab aller Planeten mit 12.000 m/s. Plötzlich schaltet sie ihre Triebwerke komplett ab. Was passiert?',
    options: [
      'Sie fliegt ungebremst mit konstant 12.000 m/s geradlinig immer weiter',
      'Sie wird langsam immer langsamer und bleibt nach einigen Kilometern stehen',
      'Sie bleibt im Moment des Abschaltens sofort ruckartig im All stehen',
      'Sie dreht automatisch um und fällt auf einer Kreisbahn zum Startpunkt zurück'
    ],
    correct: 0,
    hint: 'Im Vakuum des Weltalls gibt es keine Luftreibung -> F_res = 0 N (1. Newtonsches Gesetz)!',
    explanation: 'Nach dem Trägheitssatz braucht eine konstante Bewegung KEINE Kraft – nur eine Geschwindigkeitsänderung braucht Kraft!'
  },
  {
    q: 'Auf einen Schlitten (m = 20 kg) zieht ein Kind nach vorne mit 50 N, während die Gleitreibung im Schnee mit 14 N nach hinten bremst. Wie groß ist die Beschleunigung des Schlittens?',
    options: [
      '1,8 m/s²',
      '2,5 m/s²',
      '3,2 m/s²',
      '0,7 m/s²'
    ],
    correct: 0,
    hint: 'Berechne zuerst die resultierende Kraft F_res = 50 N - 14 N = 36 N und teile dann durch 20 kg!',
    explanation: 'F_res = 36 N. Daraus folgt a = F_res / m = 36 N / 20 kg = 1,8 m/s².'
  },
  {
    q: 'Welche Funktion erfüllt der Sicherheitsgurt zusammen mit dem Airbag bei einem Auffahrunfall physikalisch?',
    options: [
      'Er verlängert Bremszeit Δt und Bremsweg des Insassen kontrolliert, sodass a = Δv/Δt und die Kraft F = m·a auf den Körper viel kleiner bleiben',
      'Er sorgt dafür, dass der Insasse in Δt = 0 Sekunden ohne jeden Bremsweg sofort stillsteht',
      'Er verringert im Moment des Aufpralls die Körpermasse m des Fahrers auf die Hälfte',
      'Er hebt das Trägheitsgesetz auf, sodass überhaupt keine Kraft mehr auf den Körper wirkt'
    ],
    correct: 0,
    hint: 'Δv steht fest (von Fahrttempo auf 0). Wenn Δt durch Knautschzone, Gurtdehnung & Airbag GRÖSSER wird, was passiert mit F = m · Δv / Δt?',
    explanation: 'Größere Abbremszeit Δt und längerer Verzögerungsweg senken die Beschleunigung a und damit die lebensgefährliche Kraftspitze F!'
  },
  {
    q: 'Ein Zug der Masse 200 Tonnen (200.000 kg) fährt aus dem Bahnhof an und erreicht nach 50 s eine Geschwindigkeit von 25 m/s. Wie groß war die mittlere Antriebskraft (ohne Reibung)?',
    options: [
      '100.000 N (100 kN)',
      '50.000 N (50 kN)',
      '200.000 N (200 kN)',
      '5.000 N (5 kN)'
    ],
    correct: 0,
    hint: 'Erst a = 25 m/s / 50 s = 0,5 m/s². Dann F = 200.000 kg · 0,5 m/s²!',
    explanation: 'a = 0,5 m/s² und F = 200.000 kg · 0,5 m/s² = 100.000 N = 100 kN.'
  },
  {
    q: 'Wie lautet das vollständige Weg-Zeit-Gesetz s(t), wenn ein Körper am Ort s = 0 bereits eine Anfangsgeschwindigkeit v₀ besitzt und ab t = 0 konstant mit a beschleunigt?',
    options: [
      's(t) = v₀ · t + ½ · a · t²',
      's(t) = (v₀ + a) · t²',
      's(t) = ½ · (v₀ + a) · t',
      's(t) = v₀ · a · t'
    ],
    correct: 0,
    hint: 'Im t-v-Diagramm besteht die Trapezfläche aus dem unteren Rechteck (v₀ · t) PLUS dem oberen Dreieck (½ · a · t²)!',
    explanation: 'Überlagerung aus gleichförmigem Anteil v₀·t und Beschleunigungsanteil ½·a·t² ergibt s(t) = v₀·t + ½·a·t².'
  },
  {
    q: 'Ein Radfahrer fährt mit v₀ = 5 m/s in ein Gefälle ein und beschleunigt dort 4 s lang gleichmäßig mit a = 1,5 m/s². Welchen Weg legt er in diesen 4 Sekunden zurück?',
    options: [
      '32 Meter',
      '20 Meter',
      '12 Meter',
      '44 Meter'
    ],
    correct: 0,
    hint: 'Nutze s = v₀ · t + ½ · a · t² = 5 · 4 + ½ · 1,5 · 4²!',
    explanation: 's = 20 m + 0,5 · 1,5 m/s² · 16 s² = 20 m + 12 m = 32 m.'
  },
  {
    q: 'Zwei Astronauten (Astronautin A: 60 kg, Astronaut B: 90 kg) schweben ruhend im All und stoßen sich gegenseitig voneinander ab. Was gilt für ihre Beschleunigungen während des Abstoßens?',
    options: [
      'Auf beide wirkt gleich große Kraft (Wechselwirkung), daher beschleunigt die leichtere Astronautin A 1,5-mal so stark wie B',
      'Der schwerere Astronaut B übt mehr Kraft aus und bleibt deshalb komplett in Ruhe',
      'Beide erhalten exakt dieselbe Beschleunigung und fliegen gleich schnell auseinander',
      'Nur derjenige, der aktiv mit den Armen drückt, bewegt sich rückwärts'
    ],
    correct: 0,
    hint: '3. Newtonsches Gesetz: F_A = F_B. Und mit a = F / m gilt a_A / a_B = 90 kg / 60 kg = 1,5!',
    explanation: 'Gleiche Wechselwirkungskraft F bei kleinerer Masse 60 kg bewirkt die 1,5-fache Beschleunigung für Astronautin A.'
  },
  {
    q: 'Ein Körper der Masse m gleitet reibungsfrei eine schiefe Ebene mit dem Neigungswinkel α hinab (z. B. sin(30°) = 0,5 bei 30° Steigung). Wie groß ist seine Hangabtriebsbeschleunigung bei α = 30°?',
    options: [
      'Genau ½ · g ≈ 4,9 m/s²',
      'Genau g ≈ 9,81 m/s²',
      'Genau 2 · g ≈ 19,6 m/s²',
      'Genau 0 m/s²'
    ],
    correct: 0,
    hint: 'Die Hangabtriebskraft ist F_H = m · g · sin(α). Teile durch m -> a = g · sin(30°) = g · 0,5!',
    explanation: 'Auf einer 30° geneigten reibungsfreien Ebene beschleunigt jeder Körper unabhängig von seiner Masse mit a = g · sin(30°) = 0,5 · g.'
  },
  {
    q: 'Welches Phänomen nutzt man beim Festschlagen eines lockeren Hammerkopfes, wenn man das untere Stielende kräftig vertikal auf eine Werkbank stößt?',
    options: [
      'Die Trägheit des schweren Eisenkopfes: Der Holzstiel stoppt abrupt, während der schwere Kopf weiter nach unten strebt und sich festkeilt',
      'Die magnetische Anziehung zwischen der Werkbank und dem eisernen Hammerkopf',
      'Die Wärmeausdehnung des Holzstiels durch den kurzen Schlag auf die Tischplatte',
      'Den Luftdruck über dem Hammerkopf, der ihn von oben auf den Stiel presst'
    ],
    correct: 0,
    hint: 'Der schwere Eisenkopf hat eine große träge Masse und will seine Abwärtsbewegung fortsetzen!',
    explanation: 'Klassische Anwendung des Trägheitssatzes: Der Stiel bremst schlagartig, der träge Hammerkopf rutscht fest auf den Konus.'
  },
  {
    q: 'Im t-v-Diagramm steigt die Kurve von 0–4 s von 0 auf 10 m/s, bleibt von 4–10 s konstant auf 10 m/s und fällt von 10–12 s auf 0 m/s. Wie groß ist der Gesamtweg über alle 12 s?',
    options: [
      '90 Meter (20 m + 60 m + 10 m)',
      '120 Meter (Rechteck 12 s · 10 m/s)',
      '60 Meter (nur der Mittelteil)',
      '80 Meter (20 m + 60 m)'
    ],
    correct: 0,
    hint: 'Zerlege die Trapezfläche: Dreieck links (½·4·10 = 20) + Rechteck Mitte (6·10 = 60) + Dreieck rechts (½·2·10 = 10)!',
    explanation: 's_ges = 20 m + 60 m + 10 m = 90 m.'
  },
  {
    q: 'Carolin (Gesamtmasse samt E-Bike: 75 kg) bremst vor einer Ampel sanft und gleichmäßig von 6 m/s in 3 Sekunden bis in den Stand ab. Wie groß war die resultierende Bremskraft?',
    options: [
      '150 N',
      '225 N',
      '75 N',
      '450 N'
    ],
    correct: 0,
    hint: 'Erst den Betrag der Verzögerung a = 6 m/s / 3 s = 2 m/s² berechnen, dann F = m · a = 75 kg · 2 m/s²!',
    explanation: 'a = 2 m/s² und F = 75 kg · 2 m/s² = 150 N.'
  },

  // =========================================================================
  // STUFE 5 (Fragen 81 - 100): MEISTER-TRANSFER (Boss-Dungeon 2-B)
  // =========================================================================
  {
    q: 'Wie lautet die extrem nützliche „zeitfreie Gleichung“ der gleichmäßig beschleunigten Bewegung (aus dem Stand), wenn Weg s und Beschleunigung a bekannt sind, aber die Zeit t fehlt?',
    options: [
      'v² = 2 · a · s   (bzw. s = v² / (2·a))',
      'v² = ½ · a · s   (bzw. s = 2 · v² / a)',
      'v = 2 · a · s    (ohne Quadrat bei v)',
      'v² = a · s²      (Weg im Quadrat)'
    ],
    correct: 0,
    hint: 'Setze t = v / a in s = ½ · a · t² ein: s = ½ · a · (v² / a²) = v² / (2·a)!',
    explanation: 'Durch Einsetzen von t = v/a in s = ½·a·t² eliminiert man die Zeit und erhält v² = 2 · a · s.'
  },
  {
    q: 'Eine Gewehrkugel wird in einem s = 0,80 m langen Lauf aus der Ruhe gleichmäßig auf v = 400 m/s beschleunigt. Wie groß ist ihre mittlere Beschleunigung im Lauf?',
    options: [
      '100.000 m/s² (etwa das 10.000-Fache von g!)',
      '500 m/s²',
      '200.000 m/s²',
      '320 m/s²'
    ],
    correct: 0,
    hint: 'Nutze die zeitfreie Formel a = v² / (2·s) = 400² / (2 · 0,80) = 160.000 / 1,6!',
    explanation: 'a = (400 m/s)² / (1,6 m) = 160.000 / 1,6 m/s² = 100.000 m/s²!'
  },
  {
    q: 'Auf Tischhöhe (1,25 m über dem Boden) wird Kugel A waagerecht nach vorne geschossen, während Kugel B im exakt selben Moment einfach senkrecht fallen gelassen wird (ohne Luftwiderstand). Welche Kugel erreicht den ebenen Fußboden zuerst?',
    options: [
      'Beide Kugeln schlagen im exakt selben Augenblick auf dem Boden auf',
      'Kugel B kommt früher an, weil sie den kürzeren senkrechten Weg hat',
      'Kugel A kommt früher an, weil sie durch den Schuss schneller unterwegs ist',
      'Kugel A bleibt doppelt so lange in der Luft wie Kugel B'
    ],
    correct: 0,
    hint: 'Unabhängigkeitsprinzip (Superposition): Die waagerechte Bewegung ändert überhaupt nichts am senkrechten freien Fall!',
    explanation: 'Horizontale gleichförmige Bewegung und vertikaler freier Fall überlagern sich ungestört: Für beide gilt vertikal h = ½·g·t²!'
  },
  {
    q: 'Ein Ball rollt mit v_x = 6 m/s waagerecht über eine 20 m hohe Klippe (g ≈ 10 m/s², ohne Luftwiderstand). In welcher horizontalen Entfernung x vom Fuß der Klippe trifft er unten auf?',
    options: [
      '12 Meter vor der Klippe',
      '24 Meter vor der Klippe',
      '6 Meter vor der Klippe',
      '20 Meter vor der Klippe'
    ],
    correct: 0,
    hint: '1. Fallzeit aus der Höhe 20 m: 20 = ½ · 10 · t² -> t = 2 s.  2. Waagerechte Wurfweite: x = v_x · t = 6 m/s · 2 s!',
    explanation: 'Vertikal dauert der Fall t = √(2·20/10) = 2 s. Horizontal fliegt der Ball in dieser Zeit konstant x = 6 m/s · 2 s = 12 m weit.'
  },
  {
    q: 'Mit welcher Gesamtgeschwindigkeit v_ges trifft der Ball aus der vorigen Aufgabe (waagerecht v_x = 6 m/s, Fallzeit 2 s bei g ≈ 10 m/s²) schräg unten auf?',
    options: [
      'ca. 20,9 m/s (√(6² + 20²) nach Pythagoras)',
      'genau 26,0 m/s (Summe 6 m/s + 20 m/s)',
      'genau 20,0 m/s (nur die Fallgeschwindigkeit)',
      'genau 14,0 m/s (Differenz 20 m/s - 6 m/s)'
    ],
    correct: 0,
    hint: 'Beim Aufprall hat er v_x = 6 m/s waagerecht UND v_y = g·t = 20 m/s senkrecht -> beide stehen im 90°-Winkel zueinander!',
    explanation: 'v_ges = √(v_x² + v_y²) = √(36 + 400) = √436 ≈ 20,88 m/s.'
  },
  {
    q: 'Du stehst (m = 60 kg) in einem Aufzug auf einer Personenwaage (die die Normalkraft misst, g ≈ 10 m/s²). Der Aufzug fährt nach OBEN an und beschleunigt dabei mit a = 2 m/s². Welches „Scheingewicht“ zeigt die Waage während dieser Anfahrphase an?',
    options: [
      'ca. 72 kg (entspricht 720 N statt 600 N)',
      'ca. 48 kg (entspricht 480 N statt 600 N)',
      'unverändert 60 kg (entspricht 600 N)',
      'ca. 120 kg (entspricht 1.200 N)'
    ],
    correct: 0,
    hint: 'Die Waage muss deine Gewichtskraft m·g (600 N) halten UND dich zusätzlich mit m·a (60·2 = 120 N) nach oben beschleunigen!',
    explanation: 'F_N = m · (g + a) = 60 kg · (10 + 2) m/s² = 720 N -> eine auf g geeichte Waage zeigt 72 kg an!'
  },
  {
    q: 'Was zeigt dieselbe Waage unter der 60-kg-Person an, sobald der Aufzug nach dem Anfahren mit KONSTANTEN 4 m/s weiter nach oben fährt?',
    options: [
      'Exakt 60 kg (denn bei konstanter Geschwindigkeit ist a = 0!)',
      'Weiterhin 72 kg, solange sich der Aufzug nach oben bewegt',
      '84 kg, weil 4 m/s doppelt so groß ist wie 2 m/s²',
      '0 kg (Schwerelosigkeit bei konstanter Fahrt)'
    ],
    correct: 0,
    hint: 'Fangfrage zum Trägheitssatz: Konstantes Tempo heißt a = 0 m/s²!',
    explanation: 'Bei gleichförmiger Fahrt ist a = 0 und F_res = 0: Die Waage trägt exakt wieder nur F_G = m·g -> Anzeige 60 kg!'
  },
  {
    q: 'An einer Ampel wartet ein Motorrad. In dem Moment, in dem ein PKW mit konstanten 15 m/s vorbeifährt, startet das Motorrad aus dem Stand mit a = 3 m/s² hinterher. Nach welcher Zeit t holt das Motorrad den PKW ein?',
    options: [
      'Nach 10 Sekunden (in 150 m Entfernung von der Ampel)',
      'Nach 5 Sekunden (in 75 m Entfernung von der Ampel)',
      'Nach 7,5 Sekunden (in 112,5 m Entfernung)',
      'Nach 15 Sekunden (in 225 m Entfernung)'
    ],
    correct: 0,
    hint: 'Vorsicht: Nach 5 s hat das Motorrad erst dieselbe Geschwindigkeit (15 m/s), noch NICHT denselben Weg! Setze 15·t = ½ · 3 · t²!',
    explanation: 'Gleichsetzen der Wege: 15 · t = 1,5 · t² -> t = 15 / 1,5 = 10 s (Weg beider Fahrzeuge dann 150 m).'
  },
  {
    q: 'Welche Geschwindigkeit hat das einholende Motorrad (a = 3 m/s² aus dem Stand) in genau dem Augenblick (t = 10 s), in dem es den konstant mit 15 m/s fahrenden PKW einholt?',
    options: [
      '30 m/s (exakt doppelt so schnell wie der PKW!)',
      '15 m/s (genauso schnell wie der PKW)',
      '22,5 m/s (anderthalbmal so schnell)',
      '45 m/s (dreimal so schnell wie der PKW)'
    ],
    correct: 0,
    hint: 'Damit ihre Durchschnittsgeschwindigkeiten ab t = 0 gleich (15 m/s) sind, muss das aus 0 startende Motorrad am Ende doppelt so schnell sein!',
    explanation: 'v_Motorrad = a · t = 3 m/s² · 10 s = 30 m/s (seine mittlere Geschwindigkeit ½ · 30 = 15 m/s gleicht dann der des PKW).'
  },
  {
    q: 'Auf einem Labortisch liegt ein Wagen (m₁ = 3 kg), der über eine leichte Umlenkrolle per Faden von einem herabhängenden Gewichtsstück (m₂ = 1 kg) gezogen wird (Reibung vernachlässigt, g ≈ 10 m/s²). Mit welcher Beschleunigung a setzt sich das System in Bewegung?',
    options: [
      '2,5 m/s²',
      '3,33 m/s²',
      '10,0 m/s²',
      '7,5 m/s²'
    ],
    correct: 0,
    hint: 'Meisterfalle! Die ziehende Gewichtskraft F_G2 = 1 kg · 10 = 10 N muss BEIDE Massen zusammen (m₁ + m₂ = 4 kg) beschleunigen!',
    explanation: 'a = F_Antrieb / m_gesamt = (m₂ · g) / (m₁ + m₂) = 10 N / (3 kg + 1 kg) = 2,5 m/s²!'
  },
  {
    q: 'Bei einer Atwoodschen Fallmaschine hängen an einer reibungsfreien Umlenkrolle links m₁ = 3 kg und rechts m₂ = 2 kg (g ≈ 10 m/s²). Mit welcher Beschleunigung a bewegt sich die schwerere Masse nach unten?',
    options: [
      '2,0 m/s²',
      '10,0 m/s²',
      '5,0 m/s²',
      '3,3 m/s²'
    ],
    correct: 0,
    hint: 'Antreibende Kraft ist die Differenz der Gewichtskräfte (30 N - 20 N = 10 N); beschleunigte Gesamtmasse ist 3 kg + 2 kg = 5 kg!',
    explanation: 'a = (m₁ - m₂) · g / (m₁ + m₂) = 10 N / 5 kg = 2,0 m/s².'
  },
 {
    q: 'Ein Stein wird in einen 45 m tiefen Schacht fallen gelassen (g ≈ 10 m/s²). Der Aufschlagknall ist nach insgesamt 3,125 Sekunden oben zu hören. Wie schnell lief der Schall im Schacht nach oben?',
    options: [
      '360 m/s (denn 3,0 s entfielen auf den freien Fall und 0,125 s auf den Schallweg)',
      '14,4 m/s (45 m einfach durch die Gesamtzeit 3,125 s geteilt)',
      '180 m/s (3,0 s Schallweg nach oben und 0,125 s Fallzeit)',
      '340 m/s (unabhängig von der gemessenen Zeitspanne)'
    ],
    correct: 0,
    hint: 'Für 45 m freien Fall gilt 45 = ½ · 10 · t_Fall² -> t_Fall = 3,0 s. Für den Schall bleiben also 3,125 s - 3,0 s = 0,125 s (= 1/8 s)!',
    explanation: 't_Fall = √(90/10) = 3,0 s -> t_Schall = 0,125 s -> v_Schall = 45 m / 0,125 s = 360 m/s.'
  },
  {
    q: 'Ein Zug bremst gleichmäßig von 30 m/s auf 10 m/s ab und legt während dieses Abbremsens genau 400 m zurück. Wie lange dauerte dieser Bremsvorgang?',
    options: [
      '20 Sekunden',
      '10 Sekunden',
      '40 Sekunden',
      '13,3 Sekunden'
    ],
    correct: 0,
    hint: 'Eleganter Trick: Bei gleichmäßiger Beschleunigung ist v_mittel = (v_Anfang + v_Ende) / 2 = (30 + 10) / 2 = 20 m/s!',
    explanation: 'Mit v_mittel = 20 m/s und s = 400 m folgt sofort t = s / v_mittel = 400 m / (20 m/s) = 20 s (und a = -1 m/s²).'
  },
  {
    q: 'Ein Stein fällt aus großer Höhe frei herab (g ≈ 10 m/s²). Welchen Weg legt er ALLEIN in der 4. Fallsekunde (also zwischen t = 3 s und t = 4 s) zurück?',
    options: [
      '35 Meter',
      '80 Meter',
      '40 Meter',
      '20 Meter'
    ],
    correct: 0,
    hint: 'Rechne s(4 s) - s(3 s) = (½ · 10 · 16) - (½ · 10 · 9) = 80 m - 45 m!',
    explanation: 'Nach 4 s ist er 80 m gefallen, nach 3 s erst 45 m. In der 4. Sekunde allein fällt er 80 m - 45 m = 35 m.'
  },
  {
    q: 'Zwei Autos fahren hintereinander mit je 30 m/s (108 km/h) bei nur 20 m Abstand. Das vordere Auto bremst plötzlich mit 6 m/s². Der hintere Fahrer reagiert nach 1,0 s und kann ebenfalls maximal mit 6 m/s² bremsen. Reicht der Abstand?',
    options: [
      'Nein – es fehlen 10 m (durch die 1 s Reaktionszeit fährt das hintere Auto insgesamt 30 m weiter als das vordere!)',
      'Ja, es reicht locker, weil beide exakt denselben reinen Bremsweg haben',
      'Ja, beide kommen auf den Zentimeter genau Stoßstange an Stoßstange zum Stehen',
      'Nein – es fehlen volle 75 m, weil der hintere Bremsweg doppelt so lang ist'
    ],
    correct: 0,
    hint: 'Beide haben denselben reinen Bremsweg (75 m), ABER der Hintermann legt zusätzlich seinen Reaktionsweg s_R = 30 m/s · 1 s = 30 m zurück!',
    explanation: 'Gleicher Bremsweg für beide, doch der Hintermann braucht 30 m Reaktionsweg – bei nur 20 m Abstand kracht es (Halber-Tacho-Regel: mind. 54 m!).'
  },
  {
    q: 'Eine Rakete (Startmasse 50.000 kg) steht senkrecht auf der Startrampe (g ≈ 10 m/s²). Ihre Triebwerke zünden mit einer Schubkraft von 800.000 N senkrecht nach oben. Mit welcher Anfangsbeschleunigung a hebt sie ab?',
    options: [
      '6 m/s²',
      '16 m/s²',
      '10 m/s²',
      '26 m/s²'
    ],
    correct: 0,
    hint: 'Ziehe zuerst die nach unten wirkende Gewichtskraft F_G = 50.000 kg · 10 m/s² = 500.000 N vom Schub ab!',
    explanation: 'F_res = F_Schub - F_G = 800.000 N - 500.000 N = 300.000 N. Damit gilt a = 300.000 N / 50.000 kg = 6 m/s².'
  },
  {
    q: 'Warum nimmt die Beschleunigung derselben Rakete bei gleichbleibendem Triebwerksschub in den ersten Flugminuten sogar immer weiter ZU?',
    options: [
      'Weil die Rakete riesige Mengen Treibstoff verbrennt und ausstößt, wodurch ihre Gesamtmasse m stark sinkt',
      'Weil die Triebwerke im kalten Weltraum doppelt so heiß brennen wie am Boden',
      'Weil der Luftwiderstand mit zunehmender Geschwindigkeit immer kleiner wird',
      'Weil die Trägheit im Vakuum nach dem 1. Newtonschen Gesetz verschwindet'
    ],
    correct: 0,
    hint: 'Schau auf a = F_res / m: Was passiert mit dem Bruch, wenn der Nenner m durch Treibstoffverbrauch schrumpft?',
    explanation: 'Sinkt die Masse m durch den ausgestoßenen Treibstoff bei konstantem Schub F, wächst a = F_res / m stark an!'
  },
  {
    q: 'Ein Ball wird mit v₀ = 15 m/s senkrecht nach oben geworfen (g ≈ 10 m/s², ohne Luftwiderstand). Nach welcher Gesamtflugzeit landet er wieder genau in der abwerfenden Hand, und mit welchem Tempo?',
    options: [
      'Nach 3,0 Sekunden mit exakt 15 m/s',
      'Nach 1,5 Sekunden mit exakt 15 m/s',
      'Nach 3,0 Sekunden mit 30 m/s',
      'Nach 2,25 Sekunden mit 0 m/s'
    ],
    correct: 0,
    hint: 'Symmetrie des Wurfs ohne Reibung: Steigzeit (1,5 s) = Fallzeit (1,5 s), und Landegeschwindigkeit = Abwurfgeschwindigkeit!',
    explanation: 't_steig = 15/10 = 1,5 s; t_fall = 1,5 s -> t_ges = 3,0 s. Aus Energieerhaltung/Symmetrie trifft er wieder mit 15 m/s ein.'
  },
  {
    q: 'Ein Zug beschleunigt aus dem Stand gleichmäßig. Der 1. Waggon direkt hinter der Lok braucht 4,0 Sekunden, um komplett an einem Bahnsteigschild vorbeizufahren. Wie lange braucht der gleich lange 2. Waggon direkt dahinter für die Vorbeifahrt am selben Schild?',
    options: [
      'Nur ca. 1,66 Sekunden (denn beide Waggons zusammen brauchen √2 · 4 s ≈ 5,66 s!)',
      'Ebenfalls 4,0 Sekunden, weil beide Waggons exakt gleich lang sind',
      'Genau 2,0 Sekunden (immer halb so lang wie der vordere Waggon)',
      'Genau 1,0 Sekunde (ein Viertel der Zeit wegen des Quadrats)'
    ],
    correct: 0,
    hint: 'Für 1 Waggonlänge L gilt t₁ = 4 s. Für 2 Waggonlängen (2L) gilt wegen s ~ t²: t₂ = √2 · 4 s ≈ 5,66 s. Bilde t₂ - t₁!',
    explanation: 'Zwei Waggonlängen dauern √2 · 4 s ≈ 5,66 s. Für den 2. Waggon allein bleiben 5,66 s - 4,00 s ≈ 1,66 s!'
  },
  {
    q: 'Carolin rollt mit ihrem E-Bike bei ausgeschaltetem Motor mit v₀ = 8 m/s auf eine Steigung zu, die sie gleichmäßig mit a = -1,6 m/s² abbremst. Wie weit rollt sie den Hang noch hinauf, bevor sie kurz zum Stehen kommt?',
    options: [
      '20 Meter',
      '10 Meter',
      '40 Meter',
      '5 Meter'
    ],
    correct: 0,
    hint: 'Nutze die zeitfreie Formel s = v₀² / (2 · |a|) = 8² / (2 · 1,6) = 64 / 3,2 (oder erst t = 8 / 1,6 = 5 s und v_mittel = 4 m/s)!',
    explanation: 'Rollzeit t = 8 / 1,6 = 5 s; mit v_mittel = 4 m/s rollt sie s = 4 m/s · 5 s = 20 m weit hinauf.'
  }
];