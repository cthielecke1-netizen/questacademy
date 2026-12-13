// js/questions/world1.js
// WELT 1: Thermodynamik I (Längen-ausbalancierte Fassung – kein Erraten über die Textlänge möglich!)
// Teil 1 (Fragen 1 - 50)

export const QUESTIONS_W1 = [
  // --- A. TEMPERATURWAHRNEHMUNG & MESSUNG (1 - 12) ---
  {
    q: 'Warum eignet sich unser eigener Temperatursinn der Haut nicht als genaues Messgerät?',
    options: [
      'Unser Empfinden hängt stark davon ab, was die Haut zuvor berührt hat.',
      'Die menschliche Haut kann Temperaturen über 25 °C grundsätzlich nicht mehr sicher unterscheiden.',
      'Unsere Hautnerven reagieren nur auf Druck und Licht, jedoch überhaupt nicht auf Wärmeströme.',
      'Die Temperatur unserer Haut passt sich immer verzögerungsfrei an die exakte Lufttemperatur an.'
    ],
    correct: 0,
    hint: 'Denke an das Drei-Schüsseln-Experiment mit kaltem, lauwarmem und warmem Wasser!',
    explanation: 'Unsere Haut misst keine absolute Temperatur, sondern reagiert auf Wärmeströme und die Vorgeschichte der Hand.'
  },
  {
    q: 'Du hältst deine linke Hand in kaltes und deine rechte Hand in warmes Wasser. Danach tauchst du beide gleichzeitig in lauwarmes Wasser. Was empfindest du?',
    options: [
      'Links fühlt es sich warm an, rechts dagegen kühl.',
      'Beide Hände empfinden das Wasser sofort als exakt gleich warm.',
      'Links fühlt es sich eiskalt an, rechts dagegen kochend heiß.',
      'Beide Eindrücke heben sich im Gehirn gegenseitig komplett auf.'
    ],
    correct: 0,
    hint: 'Vergleiche für jede Hand einzeln: Ist das lauwarme Wasser wärmer oder kälter als das Wasser zuvor?',
    explanation: 'Die zuvor gekühlte Hand nimmt Wärme auf (Gefühl: warm), die zuvor erwärmte Hand gibt Wärme ab (Gefühl: kühl).'
  },
  {
    q: 'Auf welchem physikalischen Grundprinzip beruht ein klassisches Flüssigkeitsthermometer?',
    options: [
      'Flüssigkeiten dehnen sich beim Erwärmen aus und ziehen sich beim Abkühlen zusammen.',
      'Flüssigkeiten werden beim Erwärmen deutlich schwerer und sinken im Röhrchen nach unten.',
      'Das äußere Glas zieht sich bei Hitze stark zusammen und quetscht die Flüssigkeit nach oben.',
      'Erwärmte Umgebungsluft drückt von oben in das Glasröhrchen auf die Flüssigkeitssäule.'
    ],
    correct: 0,
    hint: 'Was macht das Volumen der Thermometerflüssigkeit, wenn die Temperatur steigt?',
    explanation: 'Durch die Volumenausdehnung beim Erwärmen steigt die Flüssigkeit im dünnen Steigrohr sichtbar nach oben.'
  },
  {
    q: 'Welche zwei Fixpunkte legte Anders Celsius für seine Temperaturskala bei Normaldruck fest?',
    options: [
      '0 °C für schmelzendes Eis und 100 °C für siedendes Wasser.',
      '0 °C für eisige Winterluft und 100 °C für menschliches Fieber.',
      '0 °C für den absoluten Nullpunkt und 100 °C für heißen Wasserdampf.',
      '0 °C für gefrierendes Salzwasser und 100 °C für die Körpertemperatur.'
    ],
    correct: 0,
    hint: 'Beide Fixpunkte lassen sich mit reinem Wasser im Labor leicht überprüfen.',
    explanation: 'Die Celsius-Skala nutzt den Schmelzpunkt (0 °C) und den Siedepunkt (100 °C) von reinem Wasser bei Normaldruck.'
  },
  {
    q: 'Warum ist das Steigrohr im Inneren eines Flüssigkeitsthermometers extrem dünn (Kapillare), während das Vorratsgefäß unten deutlich dicker ist?',
    options: [
      'Schon kleinste Volumenänderungen bewirken so eine gut sichtbare Höhenänderung.',
      'Die Flüssigkeit kann so durch Reibung gar nicht mehr von allein nach unten sinken.',
      'Dickere Glasröhrchen würden schon bei normaler Zimmertemperatur sofort zerspringen.',
      'Dadurch verbraucht man bei der industriellen Herstellung deutlich weniger Spezialglas.'
    ],
    correct: 0,
    hint: 'Stell dir vor, dieselbe kleine Flüssigkeitsmenge steigt in einem breiten Becher oder in einem dünnen Strohhalm hoch!',
    explanation: 'Je dünner die Kapillare im Verhältnis zum Vorratsgefäß ist, desto empfindlicher und genauer lässt sich das Thermometer ablesen.'
  },
  {
    q: 'Warum verwendet man in normalen Haushaltsthermometern für den Außenbereich gefärbten Alkohol statt reinem Wasser?',
    options: [
      'Wasser gefriert bei 0 °C und dehnt sich unter 4 °C unregelmäßig aus.',
      'Reines Wasser dehnt sich beim Erwärmen grundsätzlich überhaupt nicht aus.',
      'Wasser würde die innere Glaswand des Steigrohrs mit der Zeit chemisch auflösen.',
      'Reines Wasser beginnt im geschlossenen Röhrchen bereits ab 30 °C stark zu sieden.'
    ],
    correct: 0,
    hint: 'Was passiert im Winter bei Minusgraden mit einem wassergefüllten Glasröhrchen?',
    explanation: 'Alkohol gefriert erst bei etwa -114 °C und dehnt sich gleichmäßig mit der Temperatur aus – Wasser würde bei Frost das Glas sprengen.'
  },
  {
    q: 'Welche Regel musst du beim Ablesen eines Flüssigkeitsthermometers beachten, um Messfehler zu vermeiden?',
    options: [
      'Auf Augenhöhe waagerecht ablesen und das Vorratsgefäß unten nicht anfassen.',
      'Das Vorratsgefäß fest in der Hand umschließen, damit beim Ablesen nichts wackelt.',
      'Das Thermometer kurz aus der Flüssigkeit ziehen und erst an der Luft in Ruhe ablesen.',
      'Immer schräg von oben auf die Skala blicken, damit man den Meniskus besser erkennt.'
    ],
    correct: 0,
    hint: 'Was bewirkt deine Handwärme am Vorratsgefäß oder ein schräger Blickwinkel (Parallaxe)?',
    explanation: 'Körperwärme verfälscht die Messung am Vorratsgefäß, und schräges Draufschauen führt zum sogenannten Parallaxenfehler.'
  },
  {
    q: 'Welche besondere Bauform besitzt ein klassisches analoges Fieberthermometer im Vergleich zum Zimmerthermometer?',
    options: [
      'Eine Verengung über dem Gefäß verhindert das Zurückfließen vor dem Ablesen.',
      'Es ist an der Spitze offen, damit überschüssige Flüssigkeit bei Fieber entweicht.',
      'Es besitzt eine extralange Skala für einen Messbereich von -50 °C bis +250 °C.',
      'Ein eingebautes Bimetall drückt die Flüssigkeitssäule nach der Messung nach unten.'
    ],
    correct: 0,
    hint: 'Warum musste man frühere Fieberthermometer nach dem Messen kräftig „herunterschütteln“?',
    explanation: 'Durch eine kleine Verengung reißt der Flüssigkeitsfaden beim Abkühlen ab und bleibt beim Maximalwert stehen, bis man ihn zurückschüttelt.'
  },
  {
    q: 'Was ist die offizielle SI-Basiseinheit der Temperatur in der Physik?',
    options: [
      'Kelvin (K)',
      'Celsius (°C)',
      'Fahrenheit (°F)',
      'Joule (J)'
    ],
    correct: 0,
    hint: 'Diese Skala beginnt beim absoluten Nullpunkt und kommt ganz ohne das Wort „Grad“ aus.',
    explanation: 'Die internationale Basiseinheit der thermodynamischen Temperatur ist das Kelvin (Einheitenzeichen: K, ohne Gradzeichen).'
  },
  {
    q: 'Eine Metallbank und eine Holzbank stehen stundenlang nebeneinander im Schatten bei 10 °C. Warum fühlt sich das Metall beim Anfassen kälter an?',
    options: [
      'Metall leitet die Wärme viel schneller von deiner Hand weg als Holz.',
      'Metall kühlt im Schatten immer etwa acht Grad stärker ab als trockenes Holz.',
      'Holz erzeugt durch innere Zellreibung ständig eigene Wärme über der Lufttemperatur.',
      'Metalloberflächen reflektieren unsichtbare Kältestrahlen direkt in deine Handfläche.'
    ],
    correct: 0,
    hint: 'Was würde ein Thermometer anzeigen, wenn du die Temperatur beider Bänke misst?',
    explanation: 'Beide Bänke haben exakt 10 °C Umgebungstemperatur. Metall ist jedoch ein guter Wärmeleiter und entzieht deiner warmen Hand schneller Energie.'
  },
  {
    q: 'Welche normale Körperkerntemperatur hat ein gesunder Mensch ungefähr?',
    options: [
      'Etwa 37 °C',
      'Etwa 20 °C',
      'Etwa 52 °C',
      'Etwa 98 °C'
    ],
    correct: 0,
    hint: 'Ab etwa 38 °C spricht man in der Medizin von Fieber.',
    explanation: 'Die gesunde Körperkerntemperatur des Menschen liegt ziemlich konstant bei rund 36,5 °C bis 37,4 °C.'
  },
  {
    q: 'Ein digitales Thermometer enthält gar keine Messflüssigkeit mehr. Wie misst es meistens die Temperatur?',
    options: [
      'Über ein Bauteil, dessen elektrischer Widerstand sich mit der Temperatur ändert.',
      'Über eine winzige elektronische Waage, die das Gewicht der erwärmten Luft bestimmt.',
      'Über ein empfindliches Mikrofon, das die Schwingungen der Luftmoleküle aufzeichnet.',
      'Über eine feine Magnetnadel, die sich je nach Lufttemperatur zum Erdmagnetfeld dreht.'
    ],
    correct: 0,
    hint: 'Elektrischer Strom fließt je nach Temperatur unterschiedlich gut durch bestimmte Halbleiter oder Metalle.',
    explanation: 'Elektronische Thermometer nutzen temperaturabhängige Widerstände (Thermistoren), aus deren Stromfluss die Temperatur berechnet wird.'
  },

  // --- B. KELVIN-SKALA, ABSOLUTER NULLPUNKT & RECHNEN MIT TEMPERATUREN (13 - 26) ---
  {
    q: 'Bei welcher Celsius-Temperatur liegt der absolute Nullpunkt (0 K)?',
    options: [
      '-273,15 °C',
      '-100,00 °C',
      '-373,15 °C',
      '-173,15 °C'
    ],
    correct: 0,
    hint: 'Es ist die tiefstmögliche Temperatur im gesamten Universum (gerundet oft -273 °C).',
    explanation: 'Der absolute Nullpunkt 0 K entspricht exakt -273,15 °C. Tiefer kann die Temperatur physikalisch nicht sinken.'
  },
  {
    q: 'Wie rechnet man eine Temperatur von Grad Celsius (°C) in Kelvin (K) um (gerundet mit 273)?',
    options: [
      'T (in K) = ϑ (in °C) + 273',
      'T (in K) = ϑ (in °C) - 273',
      'T (in K) = ϑ (in °C) · 273',
      'T (in K) = 273 - ϑ (in °C)'
    ],
    correct: 0,
    hint: 'Teste deine Formel mit 0 °C: Dort muss +273 K herauskommen!',
    explanation: 'Da 0 °C genau 273,15 K entspricht, addiert man zum Celsius-Zahlenwert einfach 273 (genauer: 273,15).'
  },
  {
    q: 'Welcher Temperatur in Kelvin entspricht ein angenehmer Frühlingstag mit 20 °C (gerundet mit 273)?',
    options: [
      '293 K',
      '253 K',
      '220 K',
      '373 K'
    ],
    correct: 0,
    hint: 'Rechne 20 + 273!',
    explanation: '20 °C + 273 = 293 K.'
  },
  {
    q: 'Wasser siedet bei Normaldruck bei 100 °C. Wie viel Kelvin sind das (gerundet)?',
    options: [
      '373 K',
      '173 K',
      '100 K',
      '273 K'
    ],
    correct: 0,
    hint: 'Addiere 100 zu 273!',
    explanation: '100 °C + 273 = 373 K.'
  },
  {
    q: 'Flüssiger Stickstoff hat eine Temperatur von 77 K. Wie viel Grad Celsius sind das (gerundet mit 273)?',
    options: [
      '-196 °C',
      '+350 °C',
      '-177 °C',
      '-273 °C'
    ],
    correct: 0,
    hint: 'Ziehe 273 von 77 ab: 77 - 273!',
    explanation: '77 K - 273 = -196 °C. Flüssiger Stickstoff ist also extrem kalt.'
  },
  {
    q: 'Ein Topf Wasser wird von 15 °C auf 65 °C erwärmt. Wie groß ist die Temperaturänderung ΔT in Kelvin?',
    options: [
      '50 K',
      '323 K',
      '80 K',
      '338 K'
    ],
    correct: 0,
    hint: 'Achtung Fangfrage: Eine Schrittweite von 1 °C ist exakt genauso groß wie eine Schrittweite von 1 K!',
    explanation: 'Temperaturdifferenzen haben auf der Celsius- und der Kelvin-Skala exakt denselben Zahlenwert: 65 - 15 = 50 K (bzw. 338 K - 288 K = 50 K).'
  },
  {
    q: 'In einer Winternacht sinkt die Temperatur von +4 °C auf -9 °C. Um wie viel Kelvin hat sich die Luft abgekühlt?',
    options: [
      'Um 13 K',
      'Um 5 K',
      'Um 26 K',
      'Um 36 K'
    ],
    correct: 0,
    hint: 'Von +4 bis 0 sind es 4 Schritte, und von 0 bis -9 noch einmal 9 Schritte!',
    explanation: 'Der Temperaturunterschied zwischen +4 °C und -9 °C beträgt 4 + 9 = 13 °C, also genau 13 K.'
  },
  {
    q: 'Warum kann es in der Natur niemals eine Temperatur von -300 °C geben?',
    options: [
      'Bei -273,15 °C besitzen die Teilchen keine abnehmbare thermische Bewegung mehr.',
      'Unterhalb von -280 °C würde selbst die Umgebungsluft sofort zu festem Metall erstarren.',
      'Flüssigkeits- und Digitalthermometer können technisch nur Werte bis -250 °C erfassen.',
      'Die Hintergrundstrahlung der Sonne erwärmt jeden Ort im All auf mindestens -200 °C.'
    ],
    correct: 0,
    hint: 'Was bedeutet Temperatur im Teilchenmodell? Kann ein ruhendes Teilchen noch langsamer als stillstehend werden?',
    explanation: 'Temperatur ist ein Maß für die Teilchenbewegung. Bei -273,15 °C (0 K) ist das Minimum erreicht – weniger Bewegung als Stillstand gibt es nicht.'
  },
  {
    q: 'Welche dieser vier Temperaturangaben ist physikalisch UNMÖGLICH?',
    options: [
      '-15 K',
      '-150 °C',
      '0 K',
      '5500 K'
    ],
    correct: 0,
    hint: 'Wo beginnt die Kelvin-Skala?',
    explanation: 'Die Kelvin-Skala beginnt beim absoluten Nullpunkt (0 K). Negative Kelvin-Temperaturen wie -15 K existieren nicht.'
  },
  {
    q: 'Welcher der folgenden Werte beschreibt die HÖCHSTE Temperatur?',
    options: [
      '310 K',
      '25 °C',
      '273 K',
      '10 °C'
    ],
    correct: 0,
    hint: 'Rechne 310 K in Grad Celsius um (310 - 273)!',
    explanation: '310 K entsprechen etwa 37 °C und sind damit wärmer als 25 °C (298 K), 10 °C (283 K) und 273 K (0 °C).'
  },
  {
    q: 'Ein Körper hat die Temperatur 300 K. Wie viel Grad Celsius sind das (gerundet mit 273)?',
    options: [
      '27 °C',
      '573 °C',
      '-27 °C',
      '30 °C'
    ],
    correct: 0,
    hint: 'Rechne 300 - 273!',
    explanation: '300 K - 273 = 27 °C.'
  },
  {
    q: 'Im Gefrierfach herrschen -18 °C. Welcher Temperatur in Kelvin entspricht das (gerundet mit 273)?',
    options: [
      '255 K',
      '291 K',
      '265 K',
      '245 K'
    ],
    correct: 0,
    hint: 'Rechne -18 + 273 (also 273 - 18)!',
    explanation: '-18 °C + 273 = 255 K.'
  },
  {
    q: 'Ist ein Gas mit 40 °C im physikalischen Sinn „doppelt so heiß“ wie ein Gas mit 20 °C?',
    options: [
      'Nein, in Kelvin steigt der Wert nur leicht von 293 K auf 313 K.',
      'Ja, denn 40 Grad Celsius ist exakt das Doppelte von 20 Grad Celsius.',
      'Ja, denn die Teilchen fliegen bei 40 °C genau doppelt so schnell umher.',
      'Nein, durch die Wärmeausdehnung ist das Gas in Wahrheit viermal so heiß.'
    ],
    correct: 0,
    hint: 'Die 0 °C der Celsius-Skala ist willkürlich beim Eisschmelzpunkt gewählt – für echte Verhältnisse muss man in Kelvin rechnen!',
    explanation: 'Verhältnisse wie „doppelt so hohe Temperatur“ gelten nur auf der absoluten Kelvin-Skala. Doppelt so hoch wie 20 °C (293 K) wären 586 K (313 °C)!'
  },
  {
    q: 'Um wie viel Kelvin steigt die Temperatur von Eiswasser (0 °C), bis es bei Normaldruck zu sieden beginnt (100 °C)?',
    options: [
      'Um 100 K',
      'Um 373 K',
      'Um 273 K',
      'Um 173 K'
    ],
    correct: 0,
    hint: 'Gefragt ist nach dem Temperaturanstieg ΔT von 273 K auf 373 K!',
    explanation: 'Zwischen Schmelz- und Siedepunkt des Wassers liegen genau 100 °C Temperaturdifferenz, also ΔT = 100 K.'
  },

  // --- C. TEILCHENMODELL & BROWN'SCHE BEWEGUNG (27 - 38) ---
  {
    q: 'Was besagt das Teilchenmodell über den Zusammenhang zwischen Temperatur und Teilchenbewegung?',
    options: [
      'Je höher die Temperatur ist, desto schneller bewegen sich die Teilchen.',
      'Je höher die Temperatur ist, desto stärker bläht sich jedes einzelne Atom auf.',
      'Bei Erwärmung teilen sich die Teilchen und benötigen dadurch deutlich mehr Raum.',
      'Nur in Gasen bewegen sich Teilchen, in festen Stoffen stehen sie völlig still.'
    ],
    correct: 0,
    hint: 'Werden die einzelnen Bausteine selbst größer – oder ändert sich ihre Bewegung?',
    explanation: 'Die Temperatur ist ein Maß für die mittlere Bewegungsenergie der Teilchen. Die Teilchen selbst ändern ihre Größe beim Erwärmen nicht!'
  },
  {
    q: 'Wie bewegen sich die Teilchen in einem festen Körper (z. B. einem Eisenstab bei Zimmertemperatur)?',
    options: [
      'Sie sitzen auf festen Plätzen und schwingen ständig um ihre Ruhelage.',
      'Sie fliegen völlig frei und ohne Anziehungskräfte quer durch das Material.',
      'Sie stehen bei gewöhnlicher Zimmertemperatur noch vollkommen regungslos still.',
      'Sie gleiten frei aneinander vorbei und tauschen ununterbrochen ihre Plätze.'
    ],
    correct: 0,
    hint: 'Ein Festkörper behält seine Form, hat aber trotzdem eine Temperatur deutlich über 0 K!',
    explanation: 'In Festkörpern halten starke Kräfte die Teilchen an festen Gitterplätzen, um die sie jedoch ununterbrochen thermisch schwingen.'
  },
  {
    q: 'In welchem Aggregatzustand sind die Abstände zwischen den Teilchen am größten?',
    options: [
      'Im gasförmigen Zustand',
      'Im flüssigen Zustand',
      'Im festen Zustand',
      'Im gefrorenen Zustand'
    ],
    correct: 0,
    hint: 'Welcher Zustand lässt sich in einer Luftpumpe mit dem Finger leicht zusammendrücken?',
    explanation: 'In Gasen sausen die Teilchen mit großen Abständen frei durcheinander und stoßen nur kurzzeitig zusammen.'
  },
  {
    q: 'Du gibst einen Tropfen Tinte vorsichtig in ein Glas heißes und in ein Glas kaltes Wasser, ohne umzurühren. Was beobachtest du?',
    options: [
      'Im heißen Wasser verteilt sich die Tinte deutlich schneller.',
      'Im kalten Wasser verteilt sich die Tinte deutlich schneller.',
      'Ohne Umrühren sinkt die Tinte in beiden Gläsern als feste Kugel ab.',
      'In beiden Gläsern verteilt sich die Tinte exakt gleich schnell.'
    ],
    correct: 0,
    hint: 'Denke daran, wie schnell die Wassermoleküle die Farbstoffteilchen im heißen vs. kalten Wasser anstoßen!',
    explanation: 'Durch die schnellere thermische Eigenbewegung der Wassermoleküle (Diffusion) vermischt sich die Tinte im heißen Wasser viel rascher.'
  },
  {
    q: 'Wie nennt man das selbstständige Durchmischen zweier Flüssigkeiten oder Gase aufgrund der unregelmäßigen Teilchenbewegung?',
    options: [
      'Diffusion',
      'Konvektion',
      'Kondensation',
      'Reflexion'
    ],
    correct: 0,
    hint: 'So breitet sich auch der Duft eines Parfüms in einem völlig windstillen Zimmer langsam aus.',
    explanation: 'Die selbstständige Vermischung von Stoffen durch die Zufallsbewegung ihrer Teilchen heißt Diffusion.'
  },
  {
    q: 'Robert Brown beobachtete unter dem Mikroskop winzige Pollenkörner in ruhigem Wasser, die unaufhörlich im Zickzack zitterten. Was war die Ursache?',
    options: [
      'Unsichtbare Wassermoleküle stoßen die Pollen unregelmäßig von allen Seiten an.',
      'Die Pollenkörner besitzen feine Geißeln und schwimmen aktiv durch das Wasser.',
      'Die helle Lampe des Mikroskops treibt die Körnchen durch magnetische Kräfte an.',
      'Feine Erschütterungen durch die Erdrotation lassen jeden Wassertropfen kreisen.'
    ],
    correct: 0,
    hint: 'Diese „Brown’sche Bewegung“ war einer der wichtigsten Hinweise auf die Existenz bewegter Atome und Moleküle!',
    explanation: 'Die Zitterbewegung entsteht, weil ständig zahllose sich bewegende Wassermoleküle ungleichmäßig gegen das kleine Körnchen prallen.'
  },
  {
    q: 'Ein massiver Kupferwürfel wird von 20 °C auf 200 °C erhitzt und dehnt sich dabei aus. Was passiert mit seiner MASSE?',
    options: [
      'Die Masse bleibt exakt unverändert.',
      'Die Masse nimmt beim Erhitzen spürbar zu.',
      'Die Masse nimmt durch den Auftrieb leicht ab.',
      'Die Masse verdoppelt sich alle hundert Grad.'
    ],
    correct: 0,
    hint: 'Ändert sich beim Erwärmen die Anzahl oder das Gewicht der Kupferatome?',
    explanation: 'Nur die Abstände zwischen den schwingenden Teilchen (und damit das Volumen) wachsen – Anzahl und Masse der Teilchen bleiben konstant.'
  },
  {
    q: 'Wenn sich ein Körper beim Erwärmen ausdehnt (Volumen wird größer), seine Masse aber gleich bleibt – was passiert dann mit seiner DICHTE (ρ = m / V)?',
    options: [
      'Die Dichte nimmt ab.',
      'Die Dichte nimmt zu.',
      'Die Dichte bleibt gleich.',
      'Die Dichte verdoppelt sich.'
    ],
    correct: 0,
    hint: 'In der Formel ρ = m / V bleibt der Zähler m gleich, während der Nenner V größer wird!',
    explanation: 'Gleiche Masse verteilt auf ein größeres Volumen bedeutet eine geringere Dichte – genau deshalb steigt warme Luft nach oben.'
  },
  {
    q: 'Was befindet sich im Teilchenmodell zwischen den einzelnen Luftmolekülen in deinem Klassenzimmer?',
    options: [
      'Völlig leerer Raum ohne weitere Stoffteilchen.',
      'Noch kleinere Füllteilchen, die alle Lücken schließen.',
      'Ein unsichtbarer Wärmestoff, der die Luft trägt.',
      'Flüssiger Wasserdampf, der den gesamten Raum ausfüllt.'
    ],
    correct: 0,
    hint: 'Warum lässt sich ein Gas so leicht auf einen Bruchteil seines Volumens zusammendrücken?',
    explanation: 'Zwischen den Gasmolekülen selbst ist nichts – leerer Raum (Vakuum). Deshalb können die Teilchen beim Komprimieren näher zusammenrücken.'
  },
  {
    q: 'Wie ordnen sich die Teilchen in einer Flüssigkeit (z. B. flüssigem Wasser bei 20 °C) an?',
    options: [
      'Sie liegen dicht beieinander, können sich aber frei gegeneinander verschieben.',
      'Sie sitzen starr in einem festen Gitter und wechseln niemals ihre Nachbarn.',
      'Sie fliegen mit riesigen Abständen völlig unabhängig durch den gesamten Raum.',
      'Sie ruhen bewegungslos am Gefäßboden und schwingen erst ab 100 °C.'
    ],
    correct: 0,
    hint: 'Flüssigkeiten lassen sich kaum zusammendrücken (Teilchen dicht gepackt), passen sich aber jeder Gefäßform an!',
    explanation: 'In Flüssigkeiten ziehen sich die Teilchen noch stark genug an, um dicht zusammenzubleiben, sind aber gegeneinander verschiebbar.'
  },
  {
    q: 'Wovon hängt der Gasdruck ab, den eingeschlossene Luft in einem Fahrradreifen auf die Innenwand ausübt?',
    options: [
      'Von der Anzahl und Heftigkeit der Teilchenstöße gegen die Reifenwand.',
      'Ausschließlich von der äußeren Farbe und Wandstärke des Gummireifens.',
      'Davon, wie stark sich ruhende Luftmoleküle ohne Wandkontakt abstoßen.',
      'Allein von der Erdanziehungskraft, die auf das Ventil des Reifens wirkt.'
    ],
    correct: 0,
    hint: 'Was passiert mit dem Reifendruck, wenn das Fahrrad im Sommer lange in der prallen Sonne steht?',
    explanation: 'Prallen Gasteilchen bei höherer Temperatur schneller und häufiger gegen die Gefäßwand, steigt der Innendruck.'
  },
  {
    q: 'Warum darf man eine geschlossene Spraydose niemals ins Feuer werfen oder auf einer heißen Herdplatte liegen lassen?',
    options: [
      'Der Gasdruck im Inneren steigt durch die Hitze so stark, dass sie bersten kann.',
      'Das Gas zieht sich bei Hitze zusammen, sodass die Dose schlagartig implodiert.',
      'Das dünne Weißblech der Dose schmilzt bereits ab etwa 60 °C wie Kerzenwachs.',
      'Durch die Wärme entsteht im Inneren ein Vakuum, das Funken nach innen saugt.'
    ],
    correct: 0,
    hint: 'Das Volumen der Dose ist fest verschlossen – wohin führt die schnellere Teilchenbewegung beim Erhitzen?',
    explanation: 'Da sich das eingeschlossene Gas nicht ausdehnen kann, wächst der Druck mit steigender Temperatur enorm, bis die Dose explodiert.'
  },

  // --- D. THERMISCHE AUSDEHNUNG VON FESTKÖRPERN, FLÜSSIGKEITEN & GASEN (39 - 50) ---
  {
    q: 'Du erwärmst ein gleiches Volumen von Eisen, Wasser und Luft jeweils um 30 K (bei gleichem Druck). Welcher Stoff dehnt sich am STÄRKSTEN aus?',
    options: [
      'Die Luft dehnt sich am stärksten aus.',
      'Das Wasser dehnt sich am stärksten aus.',
      'Das Eisen dehnt sich am stärksten aus.',
      'Alle drei Stoffe dehnen sich gleich stark aus.'
    ],
    correct: 0,
    hint: 'In welchem Zustand halten die geringsten Anziehungskräfte die Teilchen zurück?',
    explanation: 'Faustregel der Wärmeausdehnung: Gase dehnen sich viel stärker aus als Flüssigkeiten, und Flüssigkeiten stärker als Festkörper.'
  },
  {
    q: 'Warum baut man in langen Stahlbrücken an den Enden gezackte Dehnungsfugen und bewegliche Rollenlager ein?',
    options: [
      'Damit die Brücke bei Temperaturwechseln arbeiten kann, ohne zu reißen.',
      'Damit starkes Regenwasser schneller von der gesamten Fahrbahn abfließt.',
      'Damit schwere Lastwagen beim Überfahren durch das Rattern abgebremst werden.',
      'Damit beim Bau der Brücke teurer Baustahl an den beiden Enden gespart wird.'
    ],
    correct: 0,
    hint: 'Eine 500 Meter lange Stahlbrücke ist bei +35 °C im Sommer über 30 Zentimeter länger als bei -20 °C im Winter!',
    explanation: 'Ohne Dehnungsfugen und Rollenlager würden bei Temperaturschwankungen gewaltige thermische Spannungen das Bauwerk zerstören.'
  },
  {
    q: 'Wovon hängt die Längenänderung ΔL eines Metallstabs beim Erwärmen ab?',
    options: [
      'Vom Material, der Ausgangslänge und der Temperaturänderung.',
      'Nur von der Temperaturänderung, völlig unabhängig von der Stablänge.',
      'Ausschließlich von der Querschnittsfläche und der Lackfarbe des Stabs.',
      'Allein von der Gesamtmasse des Stabs, unabhängig von der Metallart.'
    ],
    correct: 0,
    hint: 'Denke an ΔL = α · L₀ · ΔT: Welche drei Größen stecken in diesem Produkt?',
    explanation: 'Je länger das Bauteil (L₀), je größer der Temperaturanstieg (ΔT) und je größer der Materialwert α (z. B. Aluminium > Stahl), desto größer ist ΔL.'
  },
  {
    q: 'Ein 1 m langer Stahlstab dehnt sich bei Erwärmung um 50 K um genau 0,6 mm aus. Um wie viel dehnt sich ein 10 m langer Stahlträger bei derselben Erwärmung um 50 K aus?',
    options: [
      'Um 6,0 mm',
      'Um 0,6 mm',
      'Um 60,0 mm',
      'Um 0,06 mm'
    ],
    correct: 0,
    hint: 'Zehnfache Ausgangslänge bedeutet bei gleicher Temperaturänderung auch zehnfache Längenausdehnung!',
    explanation: 'Die Längenänderung ist proportional zur Ausgangslänge: 10 · 0,6 mm = 6,0 mm.'
  },
  {
    q: 'Was geschieht mit den Überlandleitungen von Strommasten an heißen Hochsommertagen im Vergleich zu frostigen Wintertagen?',
    options: [
      'Im Sommer hängen sie tiefer durch, im Winter spannen sie sich straffer.',
      'Im Sommer spannen sie sich straff, im Winter hängen sie tief nach unten.',
      'Sie behalten zu jeder Jahreszeit millimetergenau dieselbe Durchhanghöhe.',
      'Im Winter werden die Metallseile durch die Eisbildung deutlich länger.'
    ],
    correct: 0,
    hint: 'Wann ist das Metallkabel länger: bei +35 °C oder bei -15 °C?',
    explanation: 'Durch die Wärmeausdehnung werden Metallleitungen im Sommer länger und hängen stärker durch; bei Kälte ziehen sie sich zusammen.'
  },
  {
    q: 'Ein verschraubter Metalldeckel sitzt auf einem Marmeladenglas extrem fest. Mit welchem Physik-Trick lässt er sich leicht öffnen?',
    options: [
      'Man hält kurz heißes Wasser nur über den Metalldeckel.',
      'Man kühlt nur den Metalldeckel mit einem Eiswürfel stark ab.',
      'Man erhitzt nur den unteren Glasboden über einer Kerzenflamme.',
      'Man stellt das gesamte Glas samt Deckel in die Tiefkühltruhe.'
    ],
    correct: 0,
    hint: 'Metall hat einen deutlich größeren Ausdehnungskoeffizienten als Glas!',
    explanation: 'Erwärmt man den Metalldeckel, dehnt er sich stärker aus als das Glasgewinde darunter – der Deckel weitet sich und geht leicht auf.'
  },
  {
    q: 'Eine massive Metallplatte hat in der Mitte ein kreisrundes Loch. Nun wird die gesamte Platte gleichmäßig stark erhitzt. Was passiert mit dem Loch?',
    options: [
      'Der Durchmesser des Lochs wird größer.',
      'Der Durchmesser des Lochs wird kleiner.',
      'Der Durchmesser des Lochs bleibt exakt gleich.',
      'Das runde Loch verformt sich zu einem Oval.'
    ],
    correct: 0,
    hint: 'Stell dir ein Foto der Platte vor, das du am Computer gleichmäßig auf 105 % vergrößerst!',
    explanation: 'Bei gleichmäßiger Erwärmung wachsen alle Abstände im Körper proportional – auch der Innendurchmesser eines Rings oder Lochs wird größer!'
  },
  {
    q: 'Woraus besteht ein Bimetallstreifen?',
    options: [
      'Aus zwei fest verbundenen Streifen verschiedener Metalle.',
      'Aus einem Metallstreifen und einem lose aufgelegten Holzstab.',
      'Aus zwei identischen Eisenstreifen, die magnetisch aneinanderhaften.',
      'Aus einem hohlen Kupferrohr, das mit flüssigem Alkohol gefüllt ist.'
    ],
    correct: 0,
    hint: 'Die Vorsilbe „Bi-“ steht für „zwei“, z. B. Messing/Aluminium auf der einen und Eisen/Invar auf der anderen Seite!',
    explanation: 'Da beide verschweißten oder vernieteten Metalle unterschiedlich stark wachsen, muss sich der Bimetallstreifen beim Erwärmen krümmen.'
  },
  {
    q: 'Ein Bimetallstreifen besteht oben aus Aluminium (dehnt sich stark aus) und unten aus Eisen (dehnt sich schwach aus). Wohin krümmt er sich beim Erhitzen?',
    options: [
      'Er krümmt sich nach unten zur Eisenseite.',
      'Er krümmt sich nach oben zur Aluminiumseite.',
      'Er bleibt gerade und wird nur doppelt so breit.',
      'Er verdreht sich spiralförmig um seine Längsachse.'
    ],
    correct: 0,
    hint: 'Bei einer Laufbahn im Stadion ist die Außenbahn länger als die Innenbahn – das stärker wachsende Aluminium braucht also die Außenbahn!',
    explanation: 'Das sich stärker ausdehnende Metall (Aluminium) legt sich auf die längere Außenseite des Bogens; der Streifen biegt sich also zum Eisen nach unten.'
  },
  {
    q: 'Wofür werden Bimetallstreifen im Alltag häufig eingesetzt?',
    options: [
      'Als automatische Temperaturschalter in Bügeleisen oder Wasserkochern.',
      'Als besonders tragfähige Stahlträger im modernen Eisenbahnbrückenbau.',
      'Als isolierende Wärmedämmschicht in Winterjacken und Thermoskannen.',
      'Als langlebige Energiespeicher in Taschenlampen und Fernbedienungen.'
    ],
    correct: 0,
    hint: 'Wenn das Bügeleisen heiß genug ist, biegt sich der Streifen weg und unterbricht einen Kontakt!',
    explanation: 'Durch seine zuverlässige Krümmung bei einer bestimmten Temperatur kann ein Bimetall einen Stromkreis automatisch öffnen oder schließen.'
  },
  {
    q: 'Warum darf man den Autotank im Hochsommer nicht bis zum allerletzten Tropfen randvoll füllen und das Auto direkt in der prallen Sonne parken?',
    options: [
      'Der kühle Kraftstoff erwärmt sich, dehnt sich stark aus und kann überlaufen.',
      'Der Metalltank zieht sich in der Sonne zusammen und quetscht Benzin heraus.',
      'Kraftstoff gefriert bei starker Sonneneinstrahlung zu einer festen Wachsschicht.',
      'Durch die Hitze entsteht im Tank ein Unterdruck, der die Tankwände eindrückt.'
    ],
    correct: 0,
    hint: 'Benzin lagert unterirdisch kühl bei ca. 10 °C – und Flüssigkeiten dehnen sich viel stärker aus als feste Tankwände!',
    explanation: 'Flüssiger Kraftstoff hat eine recht große Volumenausdehnung. Ohne Ausdehnungsreserve im Tank würde erwärmtes Benzin über das Entlüftungsventil austreten.'
  },
  {
    q: 'Ein leerer, leicht eingedellter Tischtennisball wird in heißes Wasser gelegt und wird plötzlich wieder kugelrund. Warum?',
    options: [
      'Die eingeschlossene Luft im Ball erwärmt sich und drückt die Delle heraus.',
      'Heißes Wasser strömt durch feine Poren in den Ball und füllt ihn prall auf.',
      'Die Kunststoffhülle zieht sich bei Hitze zusammen und glättet so jede Falte.',
      'Der Wasserdruck von außen saugt die eingedrückte Stelle wie ein Magnet hoch.'
    ],
    correct: 0,
    hint: 'Was macht die eingeschlossene Luft im Inneren des Tischtennisballs beim Erwärmen?',
    explanation: 'Die erwärmte Luft im Ball möchte sich ausdehnen; der steigende Innendruck beult die weicher gewordene Kunststoffhülle wieder rund aus.'
  },
  // --- E. ANOMALIE DES WASSERS, EIS & WINTERTEICH (51 - 75) ---
  {
    q: 'Bei welcher Temperatur besitzt flüssiges Wasser bei Normaldruck seine GRÖSSTE Dichte?',
    options: [
      'Bei +4 °C',
      'Bei 0 °C',
      'Bei -4 °C',
      'Bei +10 °C'
    ],
    correct: 0,
    hint: 'Genau diese Temperatur herrscht im tiefen Winter am Grund eines zugefrorenen Sees!',
    explanation: 'Wasser hat bei +4 °C sein Dichtemaximum (ca. 1,00 g/cm³). Sowohl darüber als auch darunter ist seine Dichte geringer.'
  },
  {
    q: 'Was passiert mit dem Volumen von flüssigem Wasser, wenn man es von +4 °C weiter auf +1 °C abkühlt?',
    options: [
      'Es dehnt sich ungewöhnlicherweise wieder aus.',
      'Es zieht sich wie andere Flüssigkeiten weiter zusammen.',
      'Sein Volumen bleibt unterhalb von +4 °C völlig konstant.',
      'Es geht schlagartig in den gasförmigen Zustand über.'
    ],
    correct: 0,
    hint: 'Das Wort „Anomalie“ bedeutet Ausnahme von der normalen Regel!',
    explanation: 'Zwischen +4 °C und 0 °C verhält sich Wasser anomal: Beim Abkühlen ordnen sich die Moleküle bereits lockerer vor und das Volumen nimmt zu.'
  },
  {
    q: 'Was geschieht mit dem Volumen von Wasser, wenn es bei 0 °C vollständig zu festem Eis gefriert?',
    options: [
      'Das Volumen vergrößert sich sprunghaft um etwa neun bis zehn Prozent.',
      'Das Volumen verringert sich beim Erstarren um etwa neun bis zehn Prozent.',
      'Das Volumen bleibt beim Übergang zu festem Eis exakt unverändert.',
      'Das Volumen verdoppelt sich durch eingeschlossene Luftblasen sofort.'
    ],
    correct: 0,
    hint: 'Denke an eine randvolle Glasflasche Wasser im Gefrierfach!',
    explanation: 'Im Eiskristall bilden die Wassermoleküle ein weitmaschiges Sechseck-Gitter mit viel Hohlraum – das Volumen wächst um rund 9 %.'
  },
  {
    q: 'Warum schwimmen Eiswürfel und riesige Eisberge immer auf flüssigem Wasser, statt unterzugehen?',
    options: [
      'Eis besitzt eine geringere Dichte als flüssiges Wasser.',
      'Eis verliert beim Gefrieren einen Teil seiner Gesamtmasse.',
      'Aufsteigende Meeresströmungen drücken das Eis ständig nach oben.',
      'Unter jedem Eisstück sammelt sich eine tragende Schicht aus Luft.'
    ],
    correct: 0,
    hint: 'Ein Körper schwimmt genau dann, wenn seine Dichte kleiner ist als die Dichte der Flüssigkeit!',
    explanation: 'Da sich Wasser beim Gefrieren ausdehnt, hat Eis mit ca. 0,92 g/cm³ eine kleinere Dichte als Wasser (1,00 g/cm³) und schwimmt oben.'
  },
  {
    q: 'Welche Temperatur herrscht im tiefen Winter ganz unten am Grund eines tiefen, oben zugefrorenen Sees?',
    options: [
      'Etwa +4 °C',
      'Etwa -10 °C',
      'Etwa 0 °C',
      'Etwa +15 °C'
    ],
    correct: 0,
    hint: 'Wasser mit der größten Dichte sinkt nach ganz unten!',
    explanation: 'Da Wasser bei +4 °C am dichtesten („schwersten“ pro Liter) ist, sammelt es sich am Seegrund und schützt Fische vor dem Erfrieren.'
  },
  {
    q: 'Warum gefriert ein tiefer See im Winter immer von OBEN nach unten zu – und nicht vom Boden her?',
    options: [
      'Wasser unter +4 °C ist weniger dicht und bleibt oben an der Oberfläche.',
      'Der Erdboden heizt das Tiefenwasser im Winter aktiv auf rund +20 °C auf.',
      'Die Schwimmbewegungen der Fische halten das Wasser am Grund eisfrei.',
      'Entstehendes Eis ist zwar schwerer als Wasser, haftet aber an der Luft.'
    ],
    correct: 0,
    hint: 'Was passiert mit abgekühltem Wasser von 2 °C oder 1 °C im Vergleich zum 4 °C warmen Tiefenwasser?',
    explanation: 'Wasser unter 4 °C sowie entstehendes Eis haben eine geringere Dichte als 4 °C warmes Wasser – sie schwimmen oben und bilden eine schützende Eisdecke.'
  },
  {
    q: 'Welche lebenswichtige Folge hat die Anomalie des Wassers für Fische und Wasserpflanzen im Winter?',
    options: [
      'Tiefe Seen frieren nicht bis zum Grund durch, sodass Tiere unten überleben.',
      'Das Seewasser erwärmt sich unter der Eisdecke im Winter auf über +18 °C.',
      'Flache und tiefe Teiche trocknen bei Frost aus und füllen sich im Frühjahr.',
      'Unter dem Eis entsteht durch den hohen Druck doppelt so viel Sauerstoff.'
    ],
    correct: 0,
    hint: 'Ohne Anomalie würde Eis auf den Grund sinken, bis der ganze See ein einziger Eisblock wäre!',
    explanation: 'Die oben schwimmende Eisschicht isoliert das darunterliegende +4 °C warme Wasser gegen die eisige Winterluft.'
  },
  {
    q: 'Warum platzt eine randvoll gefüllte, verschlossene Glasflasche mit Wasser im Gefrierfach (-18 °C)?',
    options: [
      'Das Wasser dehnt sich beim Gefrieren zu Eis kräftig aus und sprengt das Glas.',
      'Das Glas dehnt sich bei starkem Frost viel schneller aus als der Flascheninhalt.',
      'Durch die Kälte zieht sich das Wasser zusammen und erzeugt ein starkes Vakuum.',
      'Die eiskalte Luft im Gefrierfach drückt die Glaswände von außen nach innen ein.'
    ],
    correct: 0,
    hint: 'Das Eis braucht rund ein Zehntel mehr Platz, als die starre Glasflasche bietet!',
    explanation: 'Der gewaltige Ausdehnungsdruck des gefrierenden Wassers (ca. +9 % Volumen) sprengt das spröde Glas mühelos.'
  },
  {
    q: 'Wie entsteht im Gebirge oder auf Asphaltstraßen im Winter die sogenannte „Frostsprengung“ (Schlaglöcher)?',
    options: [
      'Eingedrungenes Wasser gefriert in Rissen, dehnt sich aus und bricht Gestein auf.',
      'Eisiger Winterwind schleift tiefe Löcher und Spalten in den kalten Straßenbelag.',
      'Dicker Schnee drückt mit seinem enormen Gewicht tiefe Mulden in den harten Fels.',
      'Asphalt und Felsen schrumpfen bei Minusgraden auf die Hälfte ihres Volumens.'
    ],
    correct: 0,
    hint: 'Dasselbe Prinzip wie bei der geplatzten Wasserflasche im Gefrierfach – nur in Felsspalten!',
    explanation: 'Gefrierendes Wasser in Gesteinsritzen entwickelt enorme Kräfte durch seine 9-prozentige Volumenausdehnung und weitet jeden Riss.'
  },
  {
    q: 'Warum muss man vor starkem Winterfrost im Garten die Außenwasserleitung abstellen und entleeren?',
    options: [
      'Gefrierendes Restwasser würde sich ausdehnen und das Wasserrohr aufreißen.',
      'Stehendes Leitungswasser verdirbt bei tiefen Temperaturen innerhalb weniger Tage.',
      'Kupfer- und Stahlrohre werden unter 0 °C weich wie Gummi und knicken sonst ab.',
      'Durch den äußeren Luftdruck würden im Frühling Luftblasen den Wasserhahn blockieren.'
    ],
    correct: 0,
    hint: 'Selbst dickwandige Kupfer- oder Stahlrohre halten dem Druck von gefrierendem Eis nicht stand!',
    explanation: 'Gefriert eingeschlossenes Wasser in der Leitung, führt die Volumenausdehnung unweigerlich zum Rohrbruch.'
  },
  {
    q: 'Man erwärmt Eiswasser langsam von 0 °C auf +10 °C. Wie verhält sich das Volumen des flüssigen Wassers dabei?',
    options: [
      'Bis +4 °C zieht es sich erst zusammen, ab +4 °C dehnt es sich wieder aus.',
      'Es dehnt sich über den gesamten Bereich von 0 °C bis +10 °C gleichmäßig aus.',
      'Es zieht sich von 0 °C bis +10 °C durchgehend immer weiter zusammen.',
      'Bis +4 °C dehnt es sich stark aus und zieht sich oberhalb von +4 °C zusammen.'
    ],
    correct: 0,
    hint: 'Bei +4 °C hat das Wasser seine größte Dichte – also dort auch sein KLEINSTES Volumen!',
    explanation: 'Bis +4 °C schrumpft das Volumen zunächst (Auflösung lockerer Molekülgruppen), oberhalb von +4 °C überwiegt die normale Wärmeausdehnung.'
  },
  {
    q: 'Was würde im Winter mit einem See passieren, wenn Wasser KEINE Anomalie hätte (sich also wie Wachs verhalten würde)?',
    options: [
      'Eis würde zu Boden sinken und der See könnte von unten nach oben durchfrieren.',
      'Die Eisschicht würde doppelt so hoch auf der freien Wasseroberfläche schwimmen.',
      'Das Wasser am Seegrund würde sich durch den Druck auf über +25 °C erwärmen.',
      'Bei Minusgraden könnte sich an der Oberfläche überhaupt kein festes Eis bilden.'
    ],
    correct: 0,
    hint: 'Bei fast allen „normalen“ Stoffen geht der feste Stoff in seiner eigenen Schmelze unter!',
    explanation: 'Ohne Anomalie sänke jedes Eisstück sofort auf den Grund; die Oberfläche läge frei in der Frostluft, bis das gesamte Gewässer durchgefroren wäre.'
  },
  {
    q: 'Ein Messzylinder enthält genau 100 ml flüssiges Wasser bei 0 °C. Welches Volumen hat das Eis ungefähr nach vollständigem Gefrieren?',
    options: [
      'Etwa 109 ml',
      'Etwa 91 ml',
      'Etwa 100 ml',
      'Etwa 150 ml'
    ],
    correct: 0,
    hint: 'Beim Gefrieren wächst das Volumen von Wasser um rund 9 %!',
    explanation: '100 ml + 9 % von 100 ml = ca. 109 ml Eisvolumen.'
  },
  {
    q: 'Ein Eiswürfel mit der Masse 92 g schmilzt in einem Becher vollständig zu flüssigem Wasser. Welche Masse hat das Schmelzwasser?',
    options: [
      'Genau 92 g',
      'Genau 100 g',
      'Genau 84 g',
      'Genau 96 g'
    ],
    correct: 0,
    hint: 'Gehen beim Schmelzen Wassermoleküle verloren oder rücken sie nur enger zusammen?',
    explanation: 'Die Teilchenzahl und damit die Masse (92 g) bleiben beim Schmelzen unverändert; das Volumen sinkt lediglich von ca. 100 cm³ auf 92 cm³.'
  },
  {
    q: 'Ein randvolles Glas Wasser enthält einen frei schwimmenden Eiswürfel. Läuft das Glas über, wenn der Eiswürfel schmilzt?',
    options: [
      'Nein, der Wasserspiegel im Glas bleibt auf exakt derselben Höhe.',
      'Ja, das Glas läuft über, weil ein Teil des Eises oben herausragte.',
      'Nein, der Wasserspiegel sinkt beim Schmelzen sogar deutlich nach unten.',
      'Ja, weil flüssiges Wasser ein größeres Volumen einnimmt als festes Eis.'
    ],
    correct: 0,
    hint: 'Der Eiswürfel ragt um ca. 9 % heraus – aber beim Schmelzen schrumpft sein Volumen auch um genau diese 9 %!',
    explanation: 'Nach dem Archimedischen Prinzip verdrängt schwimmendes Eis exakt so viel Wasservolumen, wie es nach dem Schmelzen selbst als flüssiges Wasser einnimmt.'
  },
  {
    q: 'Welcher Anteil eines im Meer schwimmenden Eisbergs befindet sich ungefähr UNTER der Wasseroberfläche?',
    options: [
      'Etwa 90 Prozent seines Volumens',
      'Etwa 10 Prozent seines Volumens',
      'Etwa 50 Prozent seines Volumens',
      'Etwa 25 Prozent seines Volumens'
    ],
    correct: 0,
    hint: 'Vergleiche die Dichte von Eis (ca. 0,92 g/cm³) mit der von Meerwasser (ca. 1,02 g/cm³)!',
    explanation: 'Da die Dichte von Eis nur rund 10 % kleiner ist als die von Wasser, stecken fast 90 % des Eisbergs unsichtbar unter Wasser („Spitze des Eisbergs“).'
  },
  {
    q: 'In welchem Temperaturbereich dehnt sich flüssiges Wasser beim Erwärmen ganz „normal“ aus?',
    options: [
      'Zwischen +4 °C und +100 °C',
      'Zwischen 0 °C und +4 °C',
      'Zwischen -20 °C und +4 °C',
      'Nur oberhalb von +90 °C'
    ],
    correct: 0,
    hint: 'Ab welchem Punkt sinkt die Dichte mit steigender Temperatur kontinuierlich ab?',
    explanation: 'Oberhalb von +4 °C zeigt Wasser das gewohnte Verhalten: Erwärmt man es z. B. von 10 °C auf 80 °C, nimmt sein Volumen stetig zu.'
  },
  {
    q: 'Im Herbst kühlt der Wind die Oberfläche eines 15 °C warmen Sees auf 8 °C ab. Was passiert mit diesem abgekühlten Wasser?',
    options: [
      'Es ist dichter als das 15 °C warme Wasser und sinkt nach unten ab.',
      'Es ist leichter als das 15 °C warme Wasser und bleibt oben schwimmen.',
      'Es gefriert bereits bei +8 °C zu einer dünnen Eisschicht am Ufer.',
      'Es vermischt sich nicht und verdunstet sofort vollständig in die Luft.'
    ],
    correct: 0,
    hint: 'Solange beide Temperaturen noch über +4 °C liegen, ist das kältere Wasser (8 °C) dichter als das wärmere (15 °C)!',
    explanation: 'Bis der gesamte See +4 °C erreicht hat, sinkt abgekühltes Oberflächenwasser stets nach unten (Herbstzirkulation) und bringt Sauerstoff in die Tiefe.'
  },
  {
    q: 'Ab wann hört das abgekühlte Oberflächenwasser in einem See im Spätherbst auf, nach unten abzusinken?',
    options: [
      'Sobald der See +4 °C hat und die Oberfläche weiter unter +4 °C abkühlt.',
      'Bereits im Spätsommer, sobald die Oberfläche unter +20 °C gefallen ist.',
      'Erst dann, wenn der gesamte See bis zum Boden auf 0 °C abgekühlt ist.',
      'Das kalte Oberflächenwasser sinkt den gesamten Winter über zum Grund.'
    ],
    correct: 0,
    hint: 'Was passiert mit der Dichte, sobald die Temperatur an der Oberfläche unter +4 °C fällt?',
    explanation: 'Unterhalb von +4 °C nimmt die Dichte des Oberflächenwassers wieder ab – es bleibt nun als leichtere Schicht oben auf dem +4 °C-Tiefenwasser liegen.'
  },
  {
    q: 'Wie sind die Wasserschichten in einem tiefen, zugefrorenen Wintersee von OBEN (direkt unter dem Eis) nach UNTEN geschichtet?',
    options: [
      'Oben unter dem Eis 0 °C, darunter +1 °C bis +3 °C und am Grund +4 °C.',
      'Oben unter dem Eis +4 °C, darunter +2 °C und ganz unten am Grund 0 °C.',
      'Überall vom oberen Eisrand bis tief zum Seegrund gleichmäßig +2 °C.',
      'Oben unter dem Eis -4 °C, in der Mitte 0 °C und ganz unten am Grund +8 °C.'
    ],
    correct: 0,
    hint: 'Ordne die Wasserschichten nach ihrer Dichte: Die geringste Dichte schwimmt ganz oben am Eis, die größte liegt am Boden!',
    explanation: 'Im Winter schichtet sich das Wasser stabil nach seiner Dichte: 0 °C oben an der Eisunterkante bis +4 °C (maximale Dichte) am Seegrund.'
  },
  {
    q: 'Warum gibt man im Winter Frostschutzmittel ins Kühl- und Scheibenwischwasser des Autos?',
    options: [
      'Es senkt den Gefrierpunkt, damit kein Eis Leitungen oder Motor aufsprengt.',
      'Es lässt das Wasser schon bei +5 °C gefrieren und schützt so vor Überhitzung.',
      'Es verdoppelt die Dichte des Wassers für eine stärkere Reinigungsleistung.',
      'Es verhindert, dass sich das flüssige Wasser im Sommer bei Hitze ausdehnt.'
    ],
    correct: 0,
    hint: 'Ein geplatzter Motorblock durch gefrierendes Kühlwasser wäre ein Totalschaden!',
    explanation: 'Frostschutzmittel verhindert die Eisbildung und die damit verbundene zerstörerische Volumenausdehnung bei Minusgraden.'
  },
  {
    q: 'Welche mikroskopische Ursache hat die Anomalie des Wassers im Teilchenmodell?',
    options: [
      'Die Wassermoleküle bilden im Eis ein weitmaschiges Gitter mit viel Hohlraum.',
      'Jedes einzelne Wasserstoffatom bläht sich unter +4 °C auf doppelte Größe auf.',
      'Beim Abkühlen saugt das flüssige Wasser automatisch Luftbläschen von außen an.',
      'Unterhalb von +4 °C verschwinden sämtliche Anziehungskräfte zwischen Molekülen.'
    ],
    correct: 0,
    hint: 'Schau dir eine Schneeflocke an: Ihre sechseckige Symmetrie spiegelt das weiträumige Kristallgitter von Eis wider!',
    explanation: 'Durch Wasserstoffbrücken ordnen sich H₂O-Moleküle im Eis in einem weiten Sechseck-Gitter an, das mehr Platz braucht als die dichtere Packung bei 4 °C.'
  },
  {
    q: 'Du misst exakt je 1,000 Liter Wasser bei +4 °C, bei +20 °C und bei +80 °C ab. Welcher dieser drei Liter hat die GRÖSSTE Masse?',
    options: [
      'Der Liter Wasser bei +4 °C',
      'Der Liter Wasser bei +20 °C',
      'Der Liter Wasser bei +80 °C',
      'Alle drei haben dieselbe Masse'
    ],
    correct: 0,
    hint: 'Masse m = Dichte ρ · Volumen V. Das Volumen ist bei allen gleich (1 Liter) – wo ist die Dichte ρ am größten?',
    explanation: 'Bei +4 °C ist die Dichte am größten (ca. 1000 g/l); bei 80 °C passen wegen der Wärmeausdehnung nur noch etwa 972 g in denselben Liter!'
  },
  {
    q: 'Warum sind frische Erdbeeren nach dem Einfrieren und Wiederauftauen oft weich und matschig?',
    options: [
      'Gefrierendes Zellwasser dehnt sich aus und Eiskristalle zerstören die Zellwände.',
      'In der kalten Tiefkühltruhe verdunstet der gesamte Fruchtzucker aus den Beeren.',
      'Pflanzenzellen ziehen sich bei Frost extrem zusammen und verkleben miteinander.',
      'Durch die Kälte entweicht sämtlicher Sauerstoff dauerhaft aus dem Fruchtfleisch.'
    ],
    correct: 0,
    hint: 'Jede Pflanzenzelle ist wie ein winziger, prall mit Zellwasser gefüllter Beutel!',
    explanation: 'Durch die Volumenausdehnung und Kristallbildung des Zellwassers beim langsamen Einfrieren platzen die feinen Zellmembranen auf.'
  },
  {
    q: 'Dehnen sich eigentlich ALLE Flüssigkeiten beim Gefrieren (Erstarren) so aus wie Wasser?',
    options: [
      'Nein, fast alle anderen Stoffe ziehen sich beim Erstarren zusammen.',
      'Ja, ausnahmslos jede Flüssigkeit dehnt sich beim Erstarren stark aus.',
      'Ja, deshalb schwimmt auch festes Kerzenwachs immer auf flüssigem Wachs.',
      'Nein, alle anderen Flüssigkeiten behalten beim Erstarren ihr exaktes Volumen.'
    ],
    correct: 0,
    hint: 'Wenn eine dicke Kerze gegossen wird und abkühlt, bildet sich in der Mitte rund um den Docht oft eine Einsink-Mulde!',
    explanation: 'Fast alle Stoffe haben im festen Zustand eine höhere Dichte als im flüssigen (festes Wachs geht in flüssigem Wachs unter). Wasser ist die berühmte Ausnahme.'
  },

  // --- F. EXPERIMENTE, RECHNEN & PROFI-TRANSFER WELT 1 (76 - 100) ---
  {
    q: 'Im „Kugel-Ring-Versuch“ bleibt eine erhitzte Metallkugel auf dem kalten Metallring stecken. Was passiert, wenn man nun AUCH den Ring stark erhitzt?',
    options: [
      'Die Öffnung des Rings weitet sich ebenfalls und die Kugel fällt hindurch.',
      'Der Ring dehnt sich nach innen aus und klemmt die Kugel noch fester ein.',
      'Ring und Kugel verschmelzen bereits bei leichter Erwärmung fest miteinander.',
      'Der äußere Rand des Rings wächst, aber die innere Öffnung bleibt unverändert.'
    ],
    correct: 0,
    hint: 'Erinnere dich: Auch der Innendurchmesser eines Rings oder Lochs wird beim Erwärmen größer!',
    explanation: 'Erwärmt sich der Ring auf dieselbe Temperatur wie die Kugel, weitet sich sein Innendurchmesser entsprechend mit und die Kugel passt wieder hindurch.'
  },
  {
    q: 'Auf einen leeren Glaskolben wird ein schlaffer Luftballon gestülpt. Im heißen Wasserbad bläst sich der Ballon von selbst leicht auf. Warum?',
    options: [
      'Die eingeschlossene Luft im Kolben erwärmt sich, dehnt sich aus und füllt den Ballon.',
      'Heißer Wasserdampf wandert durch die feste Glaswand von außen in den Ballon hinein.',
      'Die Gummihülle des Ballons saugt bei Wärme frische Umgebungsluft durch feine Poren an.',
      'Der Glaskolben schrumpft im heißen Wasser stark zusammen und verdrängt so die Luft.'
    ],
    correct: 0,
    hint: 'Es kommt keine neue Luft von außen hinein – im Kolben war aber schon vorher Zimmerluft eingeschlossen!',
    explanation: 'Gase dehnen sich schon bei mäßiger Temperaturerhöhung kräftig aus. Die erwärmte Kolbenluft braucht mehr Volumen und wölbt den Ballon auf.'
  },
  {
    q: 'Man umschließt einen leeren Glaskolben mit Glasröhrchen und Wassertropfen kurz mit der warmen Hand. Sofort wandert der Tropfen nach außen. Was zeigt das?',
    options: [
      'Bereits die geringe Handwärme dehnt das eingeschlossene Gas deutlich sichtbar aus.',
      'Der leichte Fingerdruck verbiegt die dicke Glaswand des Kolbens stark nach innen.',
      'Die Erdanziehung zieht den farbigen Wassertropfen im Röhrchen nach außen weg.',
      'Hautfeuchtigkeit dringt durch das geschlossene Glas und schiebt den Tropfen an.'
    ],
    correct: 0,
    hint: 'Gase reagieren viel empfindlicher mit Volumenänderung auf kleine Temperaturanstiege als Flüssigkeiten!',
    explanation: 'Bereits wenige Kelvin Erwärmung durch die Hand lassen das eingeschlossene Luftvolumen deutlich wachsen und schieben den Tropfen vorwärts (Gasthermometer).'
  },
  {
    q: 'Warum müssen moderne Zahnfüllungen fast denselben Wärmeausdehnungskoeffizienten besitzen wie der natürliche Zahnschmelz?',
    options: [
      'Damit bei heißem Tee oder kaltem Eis keine Randspalten oder Spannungsrisse entstehen.',
      'Nur weil Materialien mit gleicher Ausdehnung automatisch dieselbe weiße Zahnfarbe haben.',
      'Damit sich die Füllung beim Eisessen stärker ausdehnt und im Zahn festklemmt.',
      'Weil natürlicher Zahnschmelz sich bei Temperaturänderungen überhaupt nicht verändert.'
    ],
    correct: 0,
    hint: 'Was würde passieren, wenn die Füllung bei kaltem Speiseeis viel stärker schrumpft als der Zahn drumherum?',
    explanation: 'Bei unterschiedlicher Wärmeausdehnung entstünden bei kalten Speisen feine Spalten (Bakterien!) oder bei heißen Getränken schmerzhafte Risse im Zahn.'
  },
  {
    q: 'Warum kann ein dickwandiges kaltes Trinkglas zerspringen, wenn man plötzlich kochend heißes Wasser hineingießt?',
    options: [
      'Die heiße Innenwand dehnt sich sofort aus, die noch kalte Außenwand aber nicht.',
      'Kochendes Wasser dehnt sich wie gefrierendes Eis schlagartig um zehn Prozent aus.',
      'Gewöhnliches Haushaltsglas beginnt bereits ab etwa 95 °C weich zu schmelzen.',
      'Die kalte Zimmerluft drückt das erwärmte Glas durch Überdruck von außen ein.'
    ],
    correct: 0,
    hint: 'Glas leitet Wärme schlecht: Innen ist die Wand schon heiß, außen im selben Moment noch kalt!',
    explanation: 'Ungleichmäßige Wärmeausdehnung zwischen heißer Innenwand und kalter Außenwand erzeugt starke Spannungen, die sprödes Normalglas reißen lassen.'
  },
  {
    q: 'Laborgläser (Borosilikatglas) und Auflaufformen halten schroffe Temperaturwechsel problemlos aus. Welche Eigenschaft hat dieses Spezialglas?',
    options: [
      'Es dehnt sich beim Erhitzen nur extrem wenig aus, sodass kaum Spannungen entstehen.',
      'Es dehnt sich zehnmal stärker aus als Metalle und gibt jedem Druck weich nach.',
      'Es leitet Wärme noch schneller als reines Kupfer auf die äußere Glaswand weiter.',
      'Es reflektiert die Hitze des kochenden Wassers vollständig in die Flüssigkeit zurück.'
    ],
    correct: 0,
    hint: 'Wenn sich das Glas beim Erhitzen fast gar nicht ausdehnt, entstehen auch kaum Spannungen zwischen innen und außen!',
    explanation: 'Spezialgläser wie Borosilikatglas oder Glaskeramik (Ceranfeld) haben einen winzigen Ausdehnungskoeffizienten und sind daher hitzewechselbeständig.'
  },
  {
    q: 'Warum verlegt man lange Fernwärme- oder Dampfrohre aus Stahl oft mit auffälligen U-förmigen Rohrschleifen?',
    options: [
      'Die U-Bögen federn die Längenausdehnung der heißen Stahlrohre elastisch ab.',
      'In den engen Kurven wird der heiße Dampf abgebremst, damit er schneller abkühlt.',
      'Gebogene Rohrstücke lassen sich im Werk günstiger fertigen als gerade Leitungen.',
      'In den U-Schleifen sammelt sich Kondenswasser als zusätzlicher Frostschutz.'
    ],
    correct: 0,
    hint: 'Ein 100 m langes Stahlrohr wird bei 200 °C heißem Dampf über 20 Zentimeter länger!',
    explanation: 'Die U-förmigen Dehnungsbögen können nachgeben und verhindern so, dass sich die Rohrleitung verbiegt oder aus den Verankerungen reißt.'
  },
  {
    q: 'Warum funktioniert der Baustoff „Stahlbeton“ bei Sommerhitze wie bei Winterfrost so dauerhaft, ohne von innen aufzuplatzen?',
    options: [
      'Stahl und Beton dehnen sich bei Temperaturänderungen nahezu exakt gleich stark aus.',
      'Eingegossene Stahlstäbe verlieren im Beton dauerhaft ihre thermische Ausdehnung.',
      'Beton ist weich und elastisch wie Gummi und gibt jeder Ausdehnung des Stahls nach.',
      'Im Inneren einer Betonmauer bleibt die Temperatur das ganze Jahr über exakt gleich.'
    ],
    correct: 0,
    hint: 'Würde sich das Metall im Inneren viel stärker ausdehnen als der spröde Steinmantel, würde der Beton sofort abplatzen!',
    explanation: 'Stahl und Beton besitzen fast denselben Längenausdehnungskoeffizienten (α ≈ 0,000012 pro K) und haften daher bei jeder Temperatur spannungsfrei zusammen.'
  },
  {
    q: 'Ein Heißluftballon ist unten offen! Warum steigt er trotzdem auf, wenn der Brenner die Luft im Ballon erhitzt?',
    options: [
      'Die erhitzte Luft dehnt sich aus, wird weniger dicht als die Außenluft und erzeugt Auftrieb.',
      'Die Gasflamme stößt den Ballon wie ein starkes Raketentriebwerk durch Rückstoß nach oben.',
      'Durch die Verbrennung verwandelt sich der Stickstoff in der Hülle in ultraleichtes Helium.',
      'Die Ballonhülle zieht sich in der Hitze zusammen und presst kalte Luft nach unten heraus.'
    ],
    correct: 0,
    hint: 'Gleiches Ballonvolumen, aber weniger Luftteilchen darin als in der kühlen Umgebungsluft draußen!',
    explanation: 'Durch die Ausdehnung entweicht ein Teil der Luft unten aus der Hülle. Die verbleibende heiße Innenluft hat eine geringere Dichte als die kalte Außenluft.'
  },
  {
    q: 'Auf einem ungeeichten Thermometer steht die Säule in Eiswasser (0 °C) bei 4 cm Höhe und in siedendem Wasser (100 °C) bei 24 cm Höhe. Welche Temperatur herrscht bei 14 cm Höhe?',
    options: [
      '50 °C',
      '35 °C',
      '70 °C',
      '58 °C'
    ],
    correct: 0,
    hint: 'Zwischen 4 cm (0 °C) und 24 cm (100 °C) liegen insgesamt 20 cm Steighöhe – wo genau liegt 14 cm?',
    explanation: '20 cm entsprechen 100 °C (also 2 cm pro 10 °C). Von 4 cm bis 14 cm ist die Säule um 10 cm (genau die Hälfte) gestiegen – das entspricht 50 °C!'
  },
  {
    q: 'Auf demselben Thermometer (0 °C bei 4 cm, 100 °C bei 24 cm) steht die Flüssigkeit nun bei 8 cm Höhe. Welche Temperatur zeigt es an?',
    options: [
      '20 °C',
      '40 °C',
      '16 °C',
      '25 °C'
    ],
    correct: 0,
    hint: '100 °C verteilt auf 20 cm bedeutet: Jeder Zentimeter über der 4-cm-Marke steht für 5 °C!',
    explanation: 'Die Säule steht 8 cm - 4 cm = 4 cm über dem Nullpunkt. Bei 5 °C pro Zentimeter ergibt das 4 · 5 °C = 20 °C.'
  },
  {
    q: 'Ordne die vier Temperaturen von der KÄLTESTEN zur WÄRMSTEN: (A) 0 °C, (B) 250 K, (C) -50 °C, (D) 300 K.',
    options: [
      '(C) -50 °C  <  (B) 250 K  <  (A) 0 °C  <  (D) 300 K',
      '(B) 250 K  <  (C) -50 °C  <  (A) 0 °C  <  (D) 300 K',
      '(C) -50 °C  <  (A) 0 °C  <  (B) 250 K  <  (D) 300 K',
      '(A) 0 °C  <  (C) -50 °C  <  (B) 250 K  <  (D) 300 K'
    ],
    correct: 0,
    hint: 'Rechne alle vier Werte kurz in Kelvin um: -50 °C = 223 K und 0 °C = 273 K!',
    explanation: 'In Kelvin lauten die Werte: -50 °C = 223 K, dann 250 K (-23 °C), dann 0 °C = 273 K und am wärmsten 300 K (+27 °C).'
  },
  {
    q: 'Auf der Mondoberfläche herrschen tagsüber etwa +127 °C und nachts etwa -173 °C. Wie groß ist dieser Temperaturunterschied ΔT in Kelvin?',
    options: [
      '300 K',
      '46 K',
      '573 K',
      '273 K'
    ],
    correct: 0,
    hint: 'Rechne den Abstand von -173 °C bis +127 °C: 173 + 127!',
    explanation: 'Nachts sind es -173 + 273 = 100 K, tagsüber 127 + 273 = 400 K. Der Temperaturunterschied beträgt gewaltige 300 K!'
  },
  {
    q: 'Ein Bimetall-Thermometer enthält eine eng aufgewickelte Metallspirale mit Zeiger. Warum schlägt der Zeiger schon bei kleinen Temperaturänderungen deutlich aus?',
    options: [
      'In der langen Spirale summiert sich die Krümmung über die gesamte Streifenlänge.',
      'Eine winzige Knopfzelle im Gehäuse verstärkt jede Zeigerbewegung elektronisch.',
      'Im Inneren der hohlen Metallspirale dehnt sich zusätzlich gefärbter Alkohol aus.',
      'Das Erdmagnetfeld zieht die erwärmte Eisenseite der Spirale kräftig nach Norden.'
    ],
    correct: 0,
    hint: 'Ein kurzer Bimetallstreifen biegt sich nur wenig – wickelt man aber 30 cm Streifen zur Spirale auf, dreht sich das freie Ende stark!',
    explanation: 'Durch die Spiralform bringt man einen langen Bimetallstreifen auf kleinstem Raum unter, wodurch selbst kleine Temperaturänderungen einen großen Zeigerausschlag bewirken.'
  },
  {
    q: 'In einem Brandmelder mit Bimetallstreifen soll bei Hitze ein Kontakt geschlossen werden. Auf welcher Seite des Streifens muss der Kontakt sitzen?',
    options: [
      'Auf der Seite des Metalls, das sich beim Erhitzen WENIGER stark ausdehnt.',
      'Auf der Seite des Metalls, das sich beim Erhitzen STÄRKER ausdehnt.',
      'Genau vor der geraden Spitze, da der Streifen nur geradeaus länger wird.',
      'Die Seite ist egal, weil sich das Bimetall abwechselnd hin und her biegt.'
    ],
    correct: 0,
    hint: 'Das stärker wachsende Metall bildet beim Erhitzen den Außenbogen – der Streifen biegt sich also zum schwächer wachsenden Metall hin!',
    explanation: 'Beim Erwärmen krümmt sich das Bimetall zur Seite des Metalls mit dem kleineren Ausdehnungskoeffizienten und schließt dort den Alarmkontakt.'
  },
  {
    q: 'Ein Bimetallstreifen (oben Aluminium = starke Ausdehnung, unten Eisen = schwache Ausdehnung) wird in flüssigem Stickstoff STARK ABGEKÜHLT. Wohin biegt er sich?',
    options: [
      'Er biegt sich nach oben zur Aluminiumseite.',
      'Er biegt sich nach unten zur Eisenseite.',
      'Er bleibt beim Abkühlen vollkommen gerade.',
      'Er verdreht sich seitlich wie eine Schraube.'
    ],
    correct: 0,
    hint: 'Ein Stoff, der sich beim Erwärmen stark ausdehnt, zieht sich beim Abkühlen auch genauso stark wieder zusammen!',
    explanation: 'Beim starken Abkühlen schrumpft Aluminium stärker als Eisen, wird kürzer als das Eisen und bildet nun die Innenseite der Kurve nach oben.'
  },
  {
    q: 'Eine 20 m lange Stahlschiene dehnt sich pro 1 K Erwärmung um 0,24 mm aus. Um wie viel wird sie länger, wenn ihre Temperatur von -10 °C auf +40 °C steigt?',
    options: [
      'Um 12,0 mm',
      'Um 7,2 mm',
      'Um 2,4 mm',
      'Um 24,0 mm'
    ],
    correct: 0,
    hint: 'Bestimme zuerst ΔT von -10 °C bis +40 °C (= 50 K) und multipliziere dann 50 · 0,24 mm!',
    explanation: 'Die Temperatur steigt um ΔT = 50 K. Damit beträgt die Längenausdehnung 50 · 0,24 mm = 12,0 mm.'
  },
  {
    q: 'Moderne ICE-Gleise sind heute kilometerlang lückenlos verschweißt. Warum verbiegen sie sich in der Sommersonne normalerweise trotzdem nicht?',
    options: [
      'Schwere Betonschwellen im Schotterbett halten die enormen Druckspannungen fest.',
      'Moderner Spezialstahl für Hochgeschwindigkeitszüge dehnt sich bei Hitze nicht aus.',
      'Unter den Schienen läuft an heißen Tagen eine automatische Kaltwasserkühlung.',
      'Die schweren Züge walzen die ausgedehnten Schienen beim Überfahren wieder glatt.'
    ],
    correct: 0,
    hint: 'Wenn man ein Bauteil am Ausdehnen hindert, entstehen innere Spannungen – schwere Betonschwellen im Schotter nehmen diese Kräfte auf!',
    explanation: 'Bei lückenlos verschweißten Gleisen verhindern tonnenschwere Betonschwellen und das verdichtete Schotterbett das seitliche Ausknicken trotz hoher Druckspannungen.'
  },
  {
    q: 'Wie zog ein Schmied früher einen eisernen Radreifen ohne jede Schraube bombenfest auf ein großes hölzernes Kutschenrad auf?',
    options: [
      'Er erhitzte den engen Eisenreifen, legte ihn heiß auf und kühlte ihn ab.',
      'Er kühlte den Eisenreifen im Eiswasser ab, damit er sich weit ausdehnte.',
      'Er erhitzte das trockene Holzrad im Schmiedefeuer, bis es stark schrumpfte.',
      'Er schmiedete einen Bimetallring, der sich erst bei Frost ums Rad spannte.'
    ],
    correct: 0,
    hint: 'Heiß ist der Eisenring weiter, beim Abkühlen zieht er sich mit gewaltiger Kraft ums Rad zusammen!',
    explanation: 'Dieses Verfahren heißt „Aufschrumpfen“: Beim Erhitzen weitet sich der Eisenring, beim Abkühlen zieht er sich kraftschlüssig auf dem Holzrad fest.'
  },
  {
    q: 'Ein prall aufgepumpter Fußball kommt aus dem warmen Zimmer (+22 °C) für eine halbe Stunde hinaus in den Winterfrost (-8 °C). Wie verändert er sich?',
    options: [
      'Er fühlt sich weicher an, weil der Gasdruck der abgekühlten Innenluft sinkt.',
      'Er wird steinhart, weil die Luft im Ball gefriert und sich wie Eis ausdehnt.',
      'Er behält exakt denselben Innendruck, weil die Lederhülle luftdicht schließt.',
      'Er bläht sich sichtbar auf, weil kalte Außenluft durch das Ventil nachströmt.'
    ],
    correct: 0,
    hint: 'Was passiert im Teilchenmodell mit der Geschwindigkeit und Stoßkraft der Luftmoleküle im Ball, wenn die Temperatur um 30 K sinkt?',
    explanation: 'Bei Kälte sinkt die mittlere Geschwindigkeit der eingeschlossenen Gasteilchen; der Innendruck im Ball nimmt ab und er wirkt schlaffer.'
  },
  {
    q: 'Ein Kupferstab und ein Stahlstab sind bei 20 °C exakt gleich lang (50 cm). Beide werden auf 120 °C erhitzt (Kupfer hat das größere α als Stahl). Was gilt bei 120 °C?',
    options: [
      'Der Kupferstab ist etwas länger als der Stahlstab.',
      'Der Stahlstab ist etwas länger als der Kupferstab.',
      'Beide Metallstäbe sind weiterhin exakt gleich lang.',
      'Beide Metallstäbe sind kürzer als zu Versuchsbeginn.'
    ],
    correct: 0,
    hint: 'Größerer Ausdehnungskoeffizient α bedeutet bei gleichem L₀ und gleichem ΔT auch größere Längenänderung ΔL!',
    explanation: 'Da Kupfer (α ≈ 17 · 10⁻⁶ 1/K) sich stärker ausdehnt als Stahl (α ≈ 12 · 10⁻⁶ 1/K), ist der Kupferstab bei 120 °C etwas länger.'
  },
  {
    q: 'Warum steigt gefärbtes Petroleum in einem Steigrohr-Versuch bei gleicher Erwärmung deutlich höher als gefärbtes Wasser?',
    options: [
      'Die Volumenausdehnung ist stoffabhängig und bei Petroleum größer als bei Wasser.',
      'Petroleum beginnt im Glasröhrchen bereits ab rund 35 °C sprudelnd zu sieden.',
      'Wasser haftet so stark an der Glaswand, dass es im Röhrchen kaum steigen kann.',
      'Petroleum hat eine höhere Dichte als Wasser und drückt das Glas nach außen.'
    ],
    correct: 0,
    hint: 'Haben alle Flüssigkeiten dieselbe Wärmeausdehnung oder ist das eine Stoffeigenschaft?',
    explanation: 'Genau wie bei Festkörpern ist die Volumenausdehnung von Flüssigkeiten stoffabhängig: Alkohol oder Petroleum dehnen sich deutlich stärker aus als Wasser.'
  },
  {
    q: 'Hängt die Wärmeausdehnung verschiedener GASE (z. B. Luft, Sauerstoff, Helium bei gleichem Druck) ebenfalls stark von der Gasart ab?',
    options: [
      'Nein, fast alle Gase dehnen sich bei gleicher Erwärmung nahezu gleich stark aus.',
      'Ja, leichtes Helium dehnt sich rund hundertmal stärker aus als schwerer Sauerstoff.',
      'Ja, nur brennbare Gase dehnen sich aus, während Edelgase ihr Volumen behalten.',
      'Ja, Stickstoff zieht sich bei Hitze zusammen, während Sauerstoff sich ausdehnt.'
    ],
    correct: 0,
    hint: 'In Gasen sind die Teilchen weit voneinander entfernt und fast frei von Anziehungskräften – die Stoffart spielt kaum noch eine Rolle!',
    explanation: 'Überraschender Unterschied zu Festkörpern und Flüssigkeiten: Alle idealen Gase haben bei konstantem Druck nahezu denselben Volumenausdehnungskoeffizienten (ca. 1/273 pro K)!'
  },
  {
    q: 'Du baust ein Test-Thermometer mit reinem Wasser als Füllung und erwärmst es langsam von +1 °C auf +6 °C. Was macht der Wasserstand im Steigrohr?',
    options: [
      'Er sinkt zuerst bis +4 °C ab und steigt erst oberhalb von +4 °C wieder an.',
      'Er steigt von +1 °C bis +6 °C völlig gleichmäßig Millimeter für Millimeter.',
      'Er bleibt bis +4 °C regungslos stehen und springt dann ruckartig nach oben.',
      'Er steigt erst bis +4 °C steil an und sinkt oberhalb von +4 °C wieder ab.'
    ],
    correct: 0,
    hint: 'Denke an die Anomalie des Wassers rund um +4 °C – genau deshalb wäre ein Wasser-Thermometer dort völlig unbrauchbar!',
    explanation: 'Wegen des Volumenminimums bei +4 °C ist die Anzeige eines Wasserthermometers nahe 4 °C nicht eindeutig: z. B. 2 °C und 6 °C liefern fast denselben Füllstand!'
  },
  {
    q: 'Welche Aussage beschreibt die Wärmeausdehnung eines Körpers im Teilchenmodell physikalisch exakt?',
    options: [
      'Die Teilchen bewegen sich heftiger und brauchen mehr Abstand, bleiben selbst aber gleich groß.',
      'Jedes einzelne Atom schwillt durch die aufgenommene Wärme wie ein kleiner Ballon deutlich an.',
      'Durch die Hitze entstehen neue Teilchen in den Zwischenräumen und treiben den Stoff auseinander.',
      'Die Anziehungskräfte verwandeln sich beim Erwärmen in starke magnetische Abstoßungskräfte.'
    ],
    correct: 0,
    hint: 'Merksatz der gesamten Welt 1: Teilchengröße und Teilchenzahl bleiben konstant – nur Bewegung und mittlerer Abstand wachsen!',
    explanation: 'Atome und Moleküle behalten ihre Größe und Masse; allein ihre stärkere thermische Bewegung vergrößert den mittleren Teilchenabstand (Ausdehnung).'
  }
];