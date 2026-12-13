// js/questions/world3.js
// WELT 3: Kräfte I (Längen-ausbalancierte Fassung – kein Erraten über die Textlänge möglich!)
// Teil 1 (Fragen 1 - 50)

export const QUESTIONS_W3 = [
  // --- A. KRAFTBEGRIFF, EINHEIT & KRAFTWIRKUNGEN (1 - 16) ---
  {
    q: 'Kann man eine physikalische Kraft selbst direkt mit den Augen sehen?',
    options: [
      'Nein, Kräfte erkennt man immer nur an ihren Wirkungen auf Körper.',
      'Ja, starke Kräfte leuchten bei Tageslicht schwach um den Körper herum.',
      'Ja, man erkennt Kräfte als feine Fäden zwischen Magneten und Metallen.',
      'Nein, denn Kräfte sind reine Rechengrößen ohne Wirkung in der Natur.'
    ],
    correct: 0,
    hint: 'Siehst du die Erdanziehungskraft selbst – oder siehst du, wie der Apfel vom Baum fällt?',
    explanation: 'Eine Kraft selbst ist unsichtbar; wir beobachten und messen sie ausschließlich über ihre Wirkungen (Bewegungsänderung oder Verformung).'
  },
  {
    q: 'Welche zwei grundlegenden Wirkungen kann eine Kraft auf einen Körper ausüben?',
    options: [
      'Sie kann seinen Bewegungszustand ändern oder den Körper verformen.',
      'Sie kann ausschließlich seine Masse und seine Temperatur vergrößern.',
      'Sie kann sein Volumen verkleinern oder seine Stoffart dauerhaft ändern.',
      'Sie kann bewegte Körper nur abbremsen, aber niemals neu beschleunigen.'
    ],
    correct: 0,
    hint: 'Denke an einen Fußball beim Schuss (Tempo/Richtung) und an einen Schwamm beim Zusammendrücken!',
    explanation: 'Kräfte erkennt man an Bewegungsänderungen (Tempo- oder Richtungsänderung) sowie an elastischen oder plastischen Verformungen.'
  },
  {
    q: 'Welches Formelzeichen und welche offizielle SI-Einheit hat die physikalische Größe „Kraft“?',
    options: [
      'Formelzeichen F und Einheit Newton (N)',
      'Formelzeichen m und Einheit Kilogramm (kg)',
      'Formelzeichen W und Einheit Joule (J)',
      'Formelzeichen p und Einheit Pascal (Pa)'
    ],
    correct: 0,
    hint: 'Das Formelzeichen stammt vom englischen Wort „Force“, die Einheit ehrt Sir Isaac ...!',
    explanation: 'Die Kraft trägt das Formelzeichen F und wird zu Ehren von Isaac Newton in der Einheit Newton (N) gemessen.'
  },
  {
    q: 'Wie viele Newton (N) sind ein Kilonewton (1 kN)?',
    options: [
      '1.000 N',
      '100 N',
      '10.000 N',
      '0,001 N'
    ],
    correct: 0,
    hint: 'Die Vorsilbe „Kilo-“ bedeutet immer dasselbe wie bei Kilogramm oder Kilometer!',
    explanation: '„Kilo“ steht für Tausend: 1 kN = 1.000 N (ungefähr die Gewichtskraft einer Masse von 100 kg auf der Erde).'
  },
  {
    q: 'Ein Tennisspieler schlägt einen anfliegenden Ball mit dem Schläger zurück. Welche Kraftwirkungen treten beim Aufprall auf?',
    options: [
      'Ball und Saiten verformen sich kurz, zudem ändert der Ball Tempo und Richtung.',
      'Es ändert sich nur die Flugrichtung, denn Tennisbälle verformen sich beim Schlag nicht.',
      'Die Masse des Balls verdoppelt sich kurzzeitig durch den Schwung des Schlägers.',
      'Die Bespannung verformt sich bleibend, während das Tempo des Balls konstant bleibt.'
    ],
    correct: 0,
    hint: 'Auf Zeitlupenaufnahmen sieht man deutlich, wie platt der Ball am Netz des Schlägers gedrückt wird!',
    explanation: 'Beim Schlag treten beide Kraftwirkungen zugleich auf: elastische Verformung (Ball & Saiten) sowie Änderung von Betrag und Richtung der Geschwindigkeit.'
  },
  {
    q: 'Ein Auto fährt mit konstant 50 km/h auf dem Tacho durch eine Linkskurve. Wirkt dabei eine Kraft auf das Auto?',
    options: [
      'Ja, denn jede Änderung der Bewegungsrichtung erfordert eine Kraft.',
      'Nein, solange das Tempo bei 50 km/h bleibt, wirkt keinerlei Gesamtkraft.',
      'Nein, Kräfte wirken nur beim Anfahren oder Bremsen auf gerader Strecke.',
      'Ja, allerdings wirkt die Kraft nur beim Hineinlenken am Kurvenanfang.'
    ],
    correct: 0,
    hint: 'Ohne Seitenführungskraft der Reifen (z. B. auf spiegelglattem Eis!) würde das Auto einfach geradeaus aus der Kurve rutschen!',
    explanation: 'Zum Bewegungszustand gehören Tempo UND Richtung. Jede Richtungsänderung (Kurvenfahrt, Kreisbahn) braucht eine seitlich wirkende Kraft!'
  },
  {
    q: 'Welche drei Bestimmungsstücke legen eine Kraft (und ihren Kraftpfeil) eindeutig fest?',
    options: [
      'Betrag, Richtung und Angriffspunkt der Kraft',
      'Masse, Volumen und Geschwindigkeit des Körpers',
      'Länge, Temperatur und Dichte des Kraftpfeils',
      'Dauer, Reibungswert und Oberfläche der Unterlage'
    ],
    correct: 0,
    hint: 'Es macht einen großen Unterschied, WO du an einer Tür drückst, WIE STARK du drückst und IN WELCHE RICHTUNG!',
    explanation: 'Die Kraft ist eine gerichtete Größe (Vektor): Sie ist erst durch Angriffspunkt, Richtung und Betrag (Stärke) vollständig beschrieben.'
  },
  {
    q: 'Warum nennt man die Kraft eine „vektorielle Größe“ (Vektor), Masse oder Temperatur dagegen eine „skalare Größe“?',
    options: [
      'Weil eine Kraft neben ihrem Zahlenwert mit Einheit auch eine Richtung besitzt.',
      'Weil man Kräfte grundsätzlich nur zeichnen, aber niemals berechnen kann.',
      'Weil Masse und Temperatur im Gegensatz zur Kraft keine feste Einheit haben.',
      'Weil Kräfte immer nur paarweise im luftleeren Vakuum auftreten können.'
    ],
    correct: 0,
    hint: '„Ich habe 37 °C Fieber nach Nordwesten“ ergibt keinen Sinn – „Ich ziehe mit 20 N nach rechts“ schon!',
    explanation: 'Skalare (Masse, Zeit, Temperatur, Energie) sind durch Zahlenwert und Einheit bestimmt; Vektoren (Kraft, Geschwindigkeit) haben zusätzlich eine Richtung.'
  },
  {
    q: 'Du zeichnest Kraftpfeile im Maßstab „1 cm entspricht 5 N“. Wie lang musst du den Pfeil für F = 35 N zeichnen?',
    options: [
      '7,0 cm lang',
      '3,5 cm lang',
      '5,0 cm lang',
      '8,5 cm lang'
    ],
    correct: 0,
    hint: 'Teile die Gesamtkraft 35 N durch den Maßstab 5 N pro Zentimeter!',
    explanation: '35 N / (5 N/cm) = 7,0 cm Pfeillänge.'
  },
  {
    q: 'In einer Skizze gilt der Maßstab „1 cm entspricht 20 N“. Ein Kraftpfeil ist 4,5 cm lang. Wie groß ist die dargestellte Kraft?',
    options: [
      '90 N',
      '45 N',
      '25 N',
      '80 N'
    ],
    correct: 0,
    hint: 'Multipliziere 4,5 cm mit 20 N pro Zentimeter!',
    explanation: '4,5 cm · 20 N/cm = 90 N.'
  },
  {
    q: 'Wo beginnt ein korrekt gezeichneter Kraftpfeil in einer physikalischen Skizze?',
    options: [
      'Mit seinem Anfangspunkt genau dort, wo die Kraft am Körper angreift.',
      'Immer mit der Pfeilspitze direkt auf dem Angriffspunkt der Zugkraft.',
      'Stets in einem freien Kästchen neben dem Körper ohne direkte Berührung.',
      'Ausnahmslos am untersten Rand des Körpers direkt auf der Standfläche.'
    ],
    correct: 0,
    hint: 'Ziehst du mit einem Seil an einem Schlitten, startet der Pfeil genau dort am Schlitten, wo das Seil befestigt ist!',
    explanation: 'Der Fußpunkt (Anfang) des Kraftpfeils markiert den Angriffspunkt, die Pfeilspitze zeigt in die Wirkungsrichtung und die Länge gibt den Betrag an.'
  },
  {
    q: 'Welcher Alltagsgegenstand erfährt auf der Erde eine Gewichtskraft von ungefähr 1 Newton (1 N)?',
    options: [
      'Eine Tafel Schokolade (100 g)',
      'Ein gefüllter Wassereimer (10 kg)',
      'Eine einzelne Briefmarke (0,1 g)',
      'Ein ausgewachsener Kleinwagen (1 t)'
    ],
    correct: 0,
    hint: '1 kg hat auf der Erde eine Gewichtskraft von rund 10 N – teile das durch 10!',
    explanation: '100 g (= 0,1 kg) erfahren auf der Erde eine Gewichtskraft von rund 0,98 N ≈ 1 N. Eine 100-g-Tafel Schokolade ist die ideale Merkhilfe für 1 Newton!'
  },
  {
    q: 'Warum lässt sich eine Zimmertür außen an der Klinke ganz leicht zudrücken, dicht neben den Scharnieren aber nur sehr schwer?',
    options: [
      'Weil die Wirkung einer Kraft entscheidend von ihrem Angriffspunkt abhängt.',
      'Weil das Türblatt direkt neben den Metallscharnieren eine höhere Masse hat.',
      'Weil die Luftreibung außen an der Türklinke deutlich geringer ausfällt.',
      'Weil sich die Richtung der Erdanziehung nahe der Türzarge stark verändert.'
    ],
    correct: 0,
    hint: 'Gleicher Betrag und gleiche Richtung deiner Handkraft – welches dritte Bestimmungsstück hast du verändert?',
    explanation: 'Dieses Alltagsbeispiel zeigt sofort, warum der Angriffspunkt zu den drei unverzichtbaren Bestimmungsstücken einer Kraft gehört.'
  },
  {
    q: 'Welches Beispiel zeigt eine berührungslose Kraftwirkung über den Raum hinweg (durch ein Kraftfeld)?',
    options: [
      'Ein Magnet lenkt eine vorbeirollende Stahlkugel zur Seite ab.',
      'Ein Fußballschuh schießt einen ruhenden Lederball vom Elfmeterpunkt.',
      'Ein gespanntes Abschleppseil zieht ein liegengebliebenes Fahrzeug an.',
      'Ein Torwart fängt einen scharf geschossenen Handball mit beiden Händen.'
    ],
    correct: 0,
    hint: 'Müssen sich Magnet und Stahlkugel berühren, damit die Bahn der Kugel gekrümmt wird?',
    explanation: 'Magnetische, elektrische und Gravitationskräfte wirken auch berührungslos über ein Kraftfeld im Raum.'
  },
  {
    q: 'Welche dieser vier Angaben besitzt KEINE gültige Einheit für eine physikalische Kraft?',
    options: [
      '50 Kilogramm (50 kg)',
      '50 Newton (50 N)',
      '50 Kilonewton (50 kN)',
      '50 Millinewton (50 mN)'
    ],
    correct: 0,
    hint: 'Im Alltag sagt man oft ungenau „Zugkraft 50 Kilo“ – physikalisch ist Kilogramm aber die Einheit einer anderen Größe!',
    explanation: 'Kilogramm (kg) ist ausschließlich die Einheit der Masse m! Kräfte werden immer in Newton (mN, N, kN, MN) angegeben.'
  },
  {
    q: 'Wie viel sind 250 Millinewton (250 mN) umgerechnet in Newton (N)?',
    options: [
      '0,25 N',
      '2,50 N',
      '25,0 N',
      '0,025 N'
    ],
    correct: 0,
    hint: '„Milli-“ bedeutet Tausendstel (wie 250 mm = 0,25 m)!',
    explanation: '1.000 mN = 1 N, also sind 250 mN = 250 / 1.000 N = 0,25 N.'
  },

  // --- B. VERFORMUNG, HOOKE'SCHES GESETZ & FEDERKRAFTMESSER (17 - 34) ---
  {
    q: 'Worin liegt der Unterschied zwischen einer „elastischen“ und einer „plastischen“ Verformung?',
    options: [
      'Elastische Körper federn in ihre Ausgangsform zurück, plastische bleiben verformt.',
      'Elastische Verformung tritt nur bei Kunststoffen auf, plastische nur bei Metallen.',
      'Plastische Körper federn sofort zurück, elastische behalten die neue Form dauerhaft.',
      'Beide Begriffe bedeuten dasselbe und unterscheiden nur Zugkräfte von Druckkräften.'
    ],
    correct: 0,
    hint: 'Vergleiche eine Stahlfeder oder ein Trampolin mit einem Klumpen weicher Modellierknete!',
    explanation: 'Elastisch verformte Körper (Schraubenfeder, Bogen) nehmen nach Ende der Kraft ihre Ursprungsform wieder an; plastisch verformte (Knete, Teig) bleiben verformt.'
  },
  {
    q: 'Welches dieser Beispiele zeigt eine überwiegend PLASTISCHE Verformung?',
    options: [
      'Du drückst mit dem Daumen eine tiefe Mulde in weiche Modellierknete.',
      'Du spannst die Sehne eines Sportbogens kurz vor dem Abschuss des Pfeils.',
      'Du springst auf dem Sprungtuch eines Gartentrampolins kräftig nach oben.',
      'Du drückst die kleine Stahlfeder in einem Kugelschreiber kurz zusammen.'
    ],
    correct: 0,
    hint: 'Geht die Mulde in der Knete von allein wieder weg, sobald du den Daumen wegnimmst?',
    explanation: 'Modellierknete verformt sich bleibend (plastisch) und kehrt nach Wegfall der Kraft nicht von selbst in ihre Ausgangsform zurück.'
  },
  {
    q: 'Warum baut man in Kraftmesser eine elastische Schraubenfeder aus Stahl ein statt eines Drahts aus weichem Blei?',
    options: [
      'Die Stahlfeder dehnt sich proportional zur Kraft und federt exakt auf null zurück.',
      'Stahlfedern verformen sich unter Zugkraft überhaupt nicht und bleiben gleich lang.',
      'Weiches Blei wird von der Erdanziehungskraft grundsätzlich nicht nach unten gezogen.',
      'Stahlfedern dehnen sich nur beim ersten Mal aus und rasten beim Messwert fest ein.'
    ],
    correct: 0,
    hint: 'Ein Messgerät muss bei derselben Kraft auch beim zehnten Mal denselben Ausschlag liefern und unbelastet wieder bei 0 N stehen!',
    explanation: 'Nur im elastischen Bereich kehrt die Feder zuverlässig in die Ruhelage zurück und liefert reproduzierbare, gleichmäßige Skalenabstände.'
  },
  {
    q: 'Was besagt das „Hooke’sche Gesetz“ für eine elastische Schraubenfeder?',
    options: [
      'Die Verlängerung Δs der Feder ist direkt proportional zur angreifenden Kraft F.',
      'Die Gesamtlänge der Feder wächst immer mit dem Quadrat der angreifenden Kraft F.',
      'Bei doppelter Zugkraft F verkürzt sich der Federweg Δs genau auf die Hälfte.',
      'Jede Schraubenfeder dehnt sich unabhängig von der Kraft F immer um denselben Wert.'
    ],
    correct: 0,
    hint: 'Doppelte Kraft → doppelte Verlängerung; dreifache Kraft → dreifache Verlängerung (F = D · Δs)!',
    explanation: 'Robert Hooke erkannte: Solange die Feder nicht überdehnt wird, wächst die Verlängerung Δs im gleichen Verhältnis wie die Zugkraft F.'
  },
  {
    q: 'Wie verläuft die Linie im Kraft-Verlängerungs-Diagramm (F-Δs-Diagramm), solange das Hooke’sche Gesetz gilt?',
    options: [
      'Als gerade Linie durch den Nullpunkt (Ursprungsgerade).',
      'Als waagerechte Linie parallel zur Verlängerungsachse.',
      'Als steil nach unten abfallende Kurve zum Endwert null.',
      'Als treppenförmige Stufenlinie mit konstanten Abschnitten.'
    ],
    correct: 0,
    hint: 'Bei Kraft 0 N ist die Verlängerung 0 cm – und für jedes zusätzliche Newton kommt derselbe feste Zentimeter-Betrag hinzu!',
    explanation: 'Direkte Proportionalität (F = D · Δs) ergibt im Diagramm stets eine Gerade durch den Koordinatenursprung (0 | 0).'
  },
  {
    q: 'Eine unbelastete Schraubenfeder ist 10 cm lang. Mit einem angehängten Gewicht von F = 2 N misst sie insgesamt 16 cm. Wie groß ist ihre VERLÄNGERUNG Δs?',
    options: [
      'Δs = 6 cm',
      'Δs = 16 cm',
      'Δs = 26 cm',
      'Δs = 10 cm'
    ],
    correct: 0,
    hint: 'Achtung Klassiker-Falle: Im Hooke’schen Gesetz steht nur die LängenÄNDERUNG Δs = L_neu - L_start!',
    explanation: 'Die Verlängerung ist die Differenz zwischen gedehnter Länge und unbelasteter Ruhelänge: Δs = 16 cm - 10 cm = 6 cm.'
  },
  {
    q: 'Dieselbe Feder (Ruhelänge 10 cm; bei 2 N auf 16 cm gedehnt) wird nun mit F = 6 N belastet. Welche GESAMTLÄNGE hat die Feder jetzt?',
    options: [
      '28 cm',
      '48 cm',
      '18 cm',
      '22 cm'
    ],
    correct: 0,
    hint: 'Dreifache Kraft (6 N statt 2 N) verdreifacht nur die VERLÄNGERUNG (3 · 6 cm = 18 cm) – addiere danach die 10 cm Ruhelänge!',
    explanation: 'Verlängerung bei 6 N: Δs = 3 · 6 cm = 18 cm. Gesamtlänge der Feder = 10 cm + 18 cm = 28 cm.'
  },
  {
    q: 'Was beschreibt die „Federkonstante“ (Federhärte) D = F / Δs einer Schraubenfeder, und welche Einheit hat sie?',
    options: [
      'Wie viel Kraft pro Längeneinheit Dehnung nötig ist – Einheit z. B. N/cm oder N/m.',
      'Die maximale Gesamtmasse der unbelasteten Stahlfeder – Einheit Kilogramm (kg).',
      'Die Temperaturbeständigkeit des Federstahls bei Belastung – Einheit Joule pro Kelvin.',
      'Das Produkt aus Federlänge und angreifender Gewichtskraft – Einheit Newtonmeter (Nm).'
    ],
    correct: 0,
    hint: 'Schau auf den Bruch D = F / Δs: Oben steht Kraft (N), unten steht Strecke (cm oder m)!',
    explanation: 'Je härter (steifer) eine Feder ist, desto größer ist ihre Federkonstante D (in N/m oder N/cm).'
  },
  {
    q: 'Eine Schraubenfeder verlängert sich bei einer Zugkraft von F = 12 N um genau Δs = 4 cm. Wie groß ist ihre Federkonstante D?',
    options: [
      'D = 3 N/cm',
      'D = 48 N/cm',
      'D = 8 N/cm',
      'D = 16 N/cm'
    ],
    correct: 0,
    hint: 'Teile die Kraft F durch die Verlängerung Δs: 12 N / 4 cm!',
    explanation: 'D = F / Δs = 12 N / 4 cm = 3 N/cm. Für jeden Zentimeter Dehnung sind also 3 Newton Kraft erforderlich.'
  },
  {
    q: 'Feder A hat D = 2 N/cm, Feder B hat D = 20 N/cm. Welche Feder eignet sich besser als genauer Kraftmesser für sehr KLEINE Kräfte um 0,5 N?',
    options: [
      'Die weichere Feder A, weil sie bei kleinen Kräften einen deutlicheren Ausschlag zeigt.',
      'Die härtere Feder B, weil sich der Zeiger bei kleinen Kräften fast gar nicht bewegt.',
      'Beide Federn sind gleich gut, da sie sich bei 0,5 N um exakt dieselbe Strecke dehnen.',
      'Keine von beiden, weil Stahlfedern erst ab einer Mindestkraft von 5 N reagieren.'
    ],
    correct: 0,
    hint: 'Für kleine Kräfte braucht man eine empfindliche, weiche Feder (großer Weg pro Newton)!',
    explanation: 'Eine weiche Feder (kleines D) liefert schon bei 0,5 N mehrere Millimeter Zeigerweg und lässt sich dadurch viel genauer ablesen.'
  },
  {
    q: 'Was passiert mit einer Feder im Federkraftmesser, wenn man ein viel zu schweres Gewicht anhängt und ihre „Elastizitätsgrenze“ überschreitet?',
    options: [
      'Sie verformt sich bleibend plastisch und kehrt nicht mehr auf 0 N zurück.',
      'Sie zieht sich zum Selbstschutz ruckartig auf die halbe Ruhelänge zusammen.',
      'Sie verdoppelt ihre Federhärte und misst danach doppelt so genau wie zuvor.',
      'Sie dehnt sich weiterhin streng nach dem Hooke’schen Gesetz ohne Schaden.'
    ],
    correct: 0,
    hint: 'Deshalb darf man an einen empfindlichen 2-N-Federkraftmesser im Unterricht niemals einen schweren Schulrucksack hängen!',
    explanation: 'Oberhalb der Elastizitätsgrenze wird die Feder dauerhaft überdehnt (plastisch verformt) – der Kraftmesser ist danach unbrauchbar.'
  },
  {
    q: 'Warum haben die Skalenstriche (0 N, 1 N, 2 N, 3 N ...) auf einem Federkraftmesser alle exakt denselben Abstand voneinander?',
    options: [
      'Weil nach dem Hooke’schen Gesetz jedes zusätzliche Newton dieselbe Verlängerung bewirkt.',
      'Weil sich eine Stahlfeder bei kleinen wie großen Kräften immer gleich langsam bewegt.',
      'Nur zur leichteren Beschriftung, obwohl die Messung im unteren Bereich ungenau wird.',
      'Weil die Schwerkraft der Erde mit wachsender Dehnung der Feder gleichmäßig abnimmt.'
    ],
    correct: 0,
    hint: 'Proportionalität F ~ Δs bedeutet: +1 N → immer +x Millimeter!',
    explanation: 'Die gleichmäßige (lineare) Skala eines Federkraftmessers beruht direkt auf der Proportionalität des Hooke’schen Gesetzes.'
  },
  {
    q: 'Eine Feder besitzt die Federkonstante D = 50 N/m. Welche Kraft F ist nötig, um sie um Δs = 0,2 m (20 cm) zu verlängern?',
    options: [
      '10 N',
      '250 N',
      '50 N',
      '25 N'
    ],
    correct: 0,
    hint: 'Rechne F = D · Δs = 50 N/m · 0,2 m!',
    explanation: 'F = 50 N/m · 0,2 m = 10 N.'
  },
  {
    q: 'Worauf muss man VOR einer Messung mit dem Federkraftmesser (besonders beim Wechsel von senkrecht auf waagerecht!) achten?',
    options: [
      'Man prüft den Nullpunkt in der jeweiligen Messlage und stellt die Skala auf 0 N ein.',
      'Man überdehnt die Feder einmal kräftig bis über den Anschlag, um sie aufzuwärmen.',
      'Man reibt das innere Federrohr mit Sand ein, damit der Zeiger beim Ablesen klemmt.',
      'Man rechnet vor jeder waagerechten Messung den aktuellen Luftdruck im Raum heraus.'
    ],
    correct: 0,
    hint: 'Senkrecht zieht das Eigengewicht von Haken und Feder schon ein kleines bisschen nach unten, waagerecht dagegen nicht!',
    explanation: 'Durch das Eigengewicht von Haken und Feder verschiebt sich der Nullpunkt zwischen senkrechter und waagerechter Lage leicht und wird vorab auf 0 N justiert.'
  },
  {
    q: 'Du hältst einen waagerechten Federkraftmesser links mit 8 N fest und ziehst rechts mit 8 N in die Gegenrichtung (er ruht in der Mitte). Was zeigt seine Skala an?',
    options: [
      '8 N',
      '16 N',
      '0 N',
      '4 N'
    ],
    correct: 0,
    hint: 'Stell dir vor, deine linke Hand wäre einfach ein fester Haken in der Wand – auch die Wand müsste mit 8 N gegenhalten, wenn du rechts mit 8 N ziehst!',
    explanation: 'Die linke Hand liefert lediglich die nötige Halte-Gegenkraft (8 N), während die rechte Hand die Feder mit 8 N spannt – die Skala zeigt exakt 8 N!'
  },
  {
    q: 'Auf einem Federkraftmesser ist der Abschnitt zwischen 0 N und 1 N in 10 gleich große Teilstriche eingeteilt. Welcher Kraft entspricht ein Teilstrich?',
    options: [
      '0,1 N',
      '1,0 N',
      '0,5 N',
      '0,2 N'
    ],
    correct: 0,
    hint: 'Teile 1 N in 10 gleiche Schritte auf!',
    explanation: '1 N / 10 = 0,1 N pro Teilstrich.'
  },
  {
    q: 'Gilt das lineare Hooke’sche Gesetz eigentlich auch für ein weit gedehntes Haushalts-Gummiband?',
    options: [
      'Nein, Gummi ist zwar elastisch, seine Kraft-Dehnungskurve verläuft aber gekrümmt.',
      'Ja, jedes elastische Material der Natur befolgt exakt eine gerade Ursprungslinie.',
      'Nein, denn ein Gummiband verformt sich wie Knete schon beim kleinsten Zug plastisch.',
      'Ja, Gummibänder liefern in Kraftmessern sogar genauere lineare Skalen als Stahl.'
    ],
    correct: 0,
    hint: 'Elastisch heißt nur „geht zurück in die Ausgangsform“ – proportional (Hooke) ist eine strengere Zusatz-Eigenschaft!',
    explanation: 'Gummi kehrt zwar elastisch zurück, wird bei großer Dehnung aber zunehmend steifer (krumme Kurve) und eignet sich daher nicht für gleichmäßige Skalen.'
  },
  {
    q: 'Im F-Δs-Diagramm (Kraft nach oben, Verlängerung nach rechts) steigt die Gerade von Feder 1 deutlich STEILER an als die von Feder 2. Was bedeutet das?',
    options: [
      'Feder 1 ist härter und besitzt die größere Federkonstante D.',
      'Feder 1 ist weicher und besitzt die kleinere Federkonstante D.',
      'Feder 1 ist im unbelasteten Zustand länger als Feder 2.',
      'Feder 2 wurde bereits über ihre Elastizitätsgrenze überdehnt.'
    ],
    correct: 0,
    hint: 'Steile Gerade bedeutet: Man braucht viel Kraft F für wenig Verlängerung Δs!',
    explanation: 'Die Steigung im F-Δs-Diagramm entspricht genau der Federkonstante D = F / Δs. Eine steilere Gerade gehört also zur härteren Feder.'
  },

  // --- C. MASSE m VS. GEWICHTSKRAFT F_G – GRUNDLAGEN & RECHNEN AUF DER ERDE (35 - 50) ---
  {
    q: 'Im Alltag sagt man oft: „Der Rucksack hat ein Gewicht von 6 Kilogramm.“ Wie lautet der Sachverhalt physikalisch korrekt?',
    options: [
      'Seine Masse beträgt 6 kg; seine Gewichtskraft auf der Erde beträgt rund 60 N.',
      'Seine Gewichtskraft beträgt 6 kg; seine Masse auf der Erde beträgt rund 60 N.',
      'Sowohl seine Masse als auch seine Gewichtskraft betragen überall genau 6 kg.',
      'Seine Masse beträgt 60 kg; seine Gewichtskraft auf der Erde beträgt rund 6 N.'
    ],
    correct: 0,
    hint: 'Unterscheide sauber: Masse m in kg (wie viel Materie?) vs. Gewichtskraft F_G in N (wie stark zieht die Erde daran?)!',
    explanation: 'Die Masse m = 6 kg ist eine ortsunabhängige Körpereigenschaft; auf der Erde erfährt sie eine Gewichtskraft von F_G = 6 kg · 9,81 N/kg ≈ 59 N (rund 60 N).'
  },
  {
    q: 'Mit welchem Gerät misst man ortsunabhängig die MASSE m durch Massenvergleich, und womit direkt die GEWICHTSKRAFT F_G?',
    options: [
      'Die Masse mit einer Balkenwaage, die Gewichtskraft mit einem Federkraftmesser.',
      'Die Masse mit einem Federkraftmesser, die Gewichtskraft mit einer Balkenwaage.',
      'Die Masse mit einem Messzylinder, die Gewichtskraft mit einem Aräometer.',
      'Sowohl Masse als auch Gewichtskraft misst man direkt mit dem Thermometer.'
    ],
    correct: 0,
    hint: 'Eine Balkenwaage bleibt samt Vergleichsstücken auch auf dem Mond im Gleichgewicht – ein Federkraftmesser zeigt dort nur 1/6 an!',
    explanation: 'Die Balkenwaage vergleicht die unbekannte Masse mit bekannten Wägestücken; der Federkraftmesser misst direkt die am jeweiligen Ort wirkende Zugkraft F_G.'
  },
  {
    q: 'Mit welcher Grundformel berechnet man die Gewichtskraft F_G aus der Masse m und dem Ortsfaktor g?',
    options: [
      'F_G = m · g',
      'F_G = m / g',
      'F_G = g / m',
      'F_G = m + g'
    ],
    correct: 0,
    hint: 'Doppelte Masse bedeutet am selben Ort auch doppelte Gewichtskraft!',
    explanation: 'Die Gewichtskraft ist das Produkt aus Masse m (in kg) und Ortsfaktor g (in N/kg): F_G = m · g.'
  },
  {
    q: 'Welchen Wert hat der mittlere Ortsfaktor g auf der Erdoberfläche in Mitteleuropa?',
    options: [
      'g = 9,81 N/kg',
      'g = 1,62 N/kg',
      'g = 3,71 N/kg',
      'g = 24,8 N/kg'
    ],
    correct: 0,
    hint: 'Fürs Überschlagen im Kopf rundet man diesen Wert oft auf etwa 10 N/kg!',
    explanation: 'Auf der Erde beträgt der Ortsfaktor im Mittel g = 9,81 N/kg (gerundet ca. 10 N/kg).'
  },
  {
    q: 'In welche Richtung wirkt die Gewichtskraft F_G eines Körpers auf der Erde ausnahmslos immer?',
    options: [
      'Lotrecht nach unten in Richtung des Erdmittelpunkts.',
      'Auf einer schrägen Straße parallel zum Gefälle bergab.',
      'Waagerecht entlang der Erdoberfläche zum magnetischen Nordpol.',
      'Immer genau entgegengesetzt zur aktuellen Fahrtrichtung.'
    ],
    correct: 0,
    hint: 'Wohin zeigt die Schnur eines frei hängenden Senklots (Maurerlots), selbst wenn du an einem steilen Berghang stehst?',
    explanation: 'Die Gewichtskraft zeigt stets vertikal (lotrecht) zum Zentrum des anziehenden Himmelskörpers – auch auf einer schiefen Ebene!'
  },
  {
    q: 'In welchem Punkt fasst man beim Zeichnen von Kraftpfeilen die Gewichtskraft F_G eines ausgedehnten Körpers zusammen?',
    options: [
      'Im Schwerpunkt S des Körpers',
      'Am tiefsten Berührpunkt mit dem Boden',
      'Am höchsten Randpunkt der Oberfläche',
      'Stets an der vordersten Außenkante'
    ],
    correct: 0,
    hint: 'Wenn man den Körper genau unter diesem Punkt unterstützt, balanciert er im Gleichgewicht!',
    explanation: 'Obwohl die Schwerkraft an allen Teilchen des Körpers zieht, lässt sich ihre Gesamtwirkung im Schwerpunkt S als einziger Angriffspunkt zusammenfassen.'
  },
  {
    q: 'Ein voller Wassereimer besitzt die Masse m = 8 kg. Wie groß ist seine Gewichtskraft F_G auf der Erde (gerundet mit g = 10 N/kg)?',
    options: [
      'Etwa 80 N',
      'Etwa 8 N',
      'Etwa 800 N',
      'Etwa 0,8 N'
    ],
    correct: 0,
    hint: 'Rechne F_G = m · g ≈ 8 kg · 10 N/kg!',
    explanation: 'Mit g ≈ 10 N/kg gilt F_G ≈ 80 N (exakt mit 9,81 N/kg: 78,48 N).'
  },
  {
    q: 'Ein Apfel hat eine Masse von m = 150 g. Wie groß ist seine Gewichtskraft F_G auf der Erde ungefähr (mit g ≈ 10 N/kg)?',
    options: [
      'Etwa 1,5 N',
      'Etwa 15,0 N',
      'Etwa 150,0 N',
      'Etwa 0,15 N'
    ],
    correct: 0,
    hint: 'Wandle Gramm zuerst in Kilogramm um (150 g = 0,15 kg), bevor du mit 10 N/kg multiplizierst!',
    explanation: 'm = 150 g = 0,15 kg. Damit gilt F_G ≈ 0,15 kg · 10 N/kg = 1,5 N.'
  },
  {
    q: 'Ein Stein hängt auf der Erde an einem Federkraftmesser, der F_G = 49,05 N (rund 50 N) anzeigt. Welche Masse m hat der Stein?',
    options: [
      'm = 5,0 kg',
      'm = 50,0 kg',
      'm = 0,5 kg',
      'm = 490,0 kg'
    ],
    correct: 0,
    hint: 'Stelle F_G = m · g nach m um: m = F_G / g = 49,05 N / (9,81 N/kg)!',
    explanation: 'm = F_G / g = 49,05 N / (9,81 N/kg) = 5,0 kg.'
  },
  {
    q: 'Eine Schülerin hat eine Masse von m = 45 kg. Mit welcher Gewichtskraft F_G steht sie auf der Erde auf dem Boden (gerundet mit g = 10 N/kg)?',
    options: [
      'Mit rund 450 N',
      'Mit rund 45 N',
      'Mit rund 4.500 N',
      'Mit rund 4,5 N'
    ],
    correct: 0,
    hint: 'Multipliziere 45 kg mit 10 N/kg!',
    explanation: 'F_G ≈ 45 kg · 10 N/kg = 450 N (exakt: 441,45 N).'
  },
  {
    q: 'Ein Kranseil hält maximal F_max = 20 kN (20.000 N) Zugkraft aus. Welche maximale Masse m darf der Kran auf der Erde anheben (mit g = 10 N/kg)?',
    options: [
      'Maximal 2.000 kg',
      'Maximal 200 kg',
      'Maximal 20.000 kg',
      'Maximal 20 kg'
    ],
    correct: 0,
    hint: 'Rechne m = F / g = 20.000 N / (10 N/kg)!',
    explanation: 'm = 20.000 N / (10 N/kg) = 2.000 kg (also 2 Tonnen).'
  },
  {
    q: 'Worin unterscheiden sich Masse m und Gewichtskraft F_G eines Körpers grundsätzlich?',
    options: [
      'Die Masse ist ortsunabhängig (in kg); die Gewichtskraft hängt vom Ort ab (in N).',
      'Die Masse ändert sich auf jedem Planeten; die Gewichtskraft bleibt überall gleich.',
      'Die Masse besitzt eine Richtung zum Erdkern; die Gewichtskraft ist ungerichtet.',
      'Die Masse verschwindet im Vakuum komplett; die Gewichtskraft bleibt dort erhalten.'
    ],
    correct: 0,
    hint: 'Besteht dein Körper auf dem Mond plötzlich aus weniger Atomen als auf der Erde?',
    explanation: 'Masse m (Skalar in kg) ist eine unveränderliche Eigenschaft des Körpers; Gewichtskraft F_G (Vektor in N) entsteht durch die Gravitation des jeweiligen Himmelskörpers.'
  },
  {
    q: 'Hat der Ortsfaktor g sogar auf der Erdoberfläche selbst an allen Orten exakt denselben Zahlenwert?',
    options: [
      'Nein, an den Polen ist g minimal größer als am Äquator oder auf hohen Bergen.',
      'Ja, an jedem Punkt der Erde und in jeder Berghöhe gilt exakt 9,8100 N/kg.',
      'Nein, am Äquator ist g wegen der Sonnenhitze fast doppelt so groß wie am Pol.',
      'Nein, auf dem offenen Meer sinkt g auf die Hälfte des Wertes an Land herab.'
    ],
    correct: 0,
    hint: 'Die Erde ist an den Polen leicht abgeplattet (näher am Erdzentrum!) und am Äquator wirkt zudem die Fliehkraft der Erddrehung leicht entgegen!',
    explanation: 'Durch Erdabplattung, Erdrotation und Meereshöhe schwankt g auf der Erde leicht zwischen ca. 9,78 N/kg (Äquator) und 9,83 N/kg (Pole).'
  },
  {
    q: 'Wo liegt der Schwerpunkt S bei einem gleichmäßig dichten, symmetrischen Körper wie einer Vollkugel oder einem geraden Lineal?',
    options: [
      'Genau in seinem geometrischen Mittelpunkt.',
      'Stets an der untersten Außenkante des Körpers.',
      'Ein kleines Stück oberhalb des Körpers in der Luft.',
      'Symmetrische Körper besitzen gar keinen Schwerpunkt.'
    ],
    correct: 0,
    hint: 'Wo musst du deinen Finger unter ein 30-cm-Lineal legen, damit es perfekt waagerecht balanciert? Bei 15 cm!',
    explanation: 'Bei homogenen, symmetrischen Körpern fällt der Schwerpunkt S exakt mit dem Symmetriezentrum zusammen.'
  },
  {
    q: 'Kann der Schwerpunkt S eines festen Körpers auch AUSSERHALB seines Materials im freien Luftraum liegen?',
    options: [
      'Ja, etwa bei einem Metallring, einem Hufeisen oder einem Bumerang.',
      'Nein, der Schwerpunkt muss immer fest im Inneren des Materials liegen.',
      'Nein, Körper mit einem Loch in der Mitte haben keine Gewichtskraft.',
      'Ja, bei jedem massiven Eisenwürfel liegt der Schwerpunkt über dem Würfel.'
    ],
    correct: 0,
    hint: 'Wo liegt der geometrische Mittelpunkt eines Fahrradreifens oder Donuts?',
    explanation: 'Bei ringförmigen oder stark gebogenen Körpern liegt das Zentrum der Massenverteilung mitten im freien Innenraum!'
  },
  {
    q: 'Wie findet man experimentell ganz einfach den Schwerpunkt S einer unregelmäßig ausgeschnittenen Pappscheibe?',
    options: [
      'An zwei Randpunkten nacheinander mit einem Lotfaden aufhängen und die Lotlinien kreuzen.',
      'Die Pappe auf eine Briefwaage legen und die gemessene Masse in Gramm durch zwei teilen.',
      'Die Scheibe flach ins Wasser legen und abwarten, welche Ecke zuerst nach unten sinkt.',
      'Den gesamten Umfang mit einem Faden abmessen und durch die Kreiszahl Pi dividieren.'
    ],
    correct: 0,
    hint: 'Ein frei drehbar aufgehängter Körper pendelt sich immer so ein, dass sein Schwerpunkt senkrecht UNTER dem Aufhängepunkt ruht!',
    explanation: 'Zeichnet man von zwei verschiedenen Aufhängepunkten jeweils die senkrechte Lotlinie auf die Pappe, schneiden sich beide Linien exakt im Schwerpunkt S.'
  },
  // --- D. ORTSFAKTOREN AUF MOND, PLANETEN & IM WELTALL (51 - 68) ---
  {
    q: 'Auf dem Mond beträgt der Ortsfaktor nur etwa g = 1,62 N/kg. Was passiert mit der MASSE m = 60 kg einer Astronautin nach der Landung auf dem Mond?',
    options: [
      'Ihre Masse beträgt auch auf dem Mond exakt 60 kg.',
      'Ihre Masse sinkt auf dem Mond auf nur noch 10 kg.',
      'Ihre Masse steigt auf dem Mond auf stolze 360 kg.',
      'Ihre Masse verschwindet im Vakuum auf genau 0 kg.'
    ],
    correct: 0,
    hint: 'Besteht die Astronautin auf dem Mond aus weniger Körperzellen und Atomen als auf der Erde?',
    explanation: 'Die Masse (60 kg) ist völlig ortsunabhängig! Nur ihre Gewichtskraft sinkt auf F_G = 60 kg · 1,62 N/kg = 97,2 N (statt ca. 589 N auf der Erde).'
  },
  {
    q: 'Ein Mondfahrzeug (Rover) hat eine Masse von m = 200 kg. Wie groß ist seine Gewichtskraft auf dem Mond (mit g_Mond = 1,6 N/kg)?',
    options: [
      '320 N',
      '2.000 N',
      '125 N',
      '32 N'
    ],
    correct: 0,
    hint: 'Rechne F_G = m · g_Mond = 200 kg · 1,6 N/kg!',
    explanation: 'F_G = 200 kg · 1,6 N/kg = 320 N. Auf der Erde hätte derselbe Rover eine Gewichtskraft von fast 2.000 N!'
  },
  {
    q: 'Auf dem Riesenplaneten Jupiter beträgt der Ortsfaktor etwa g_Jupiter = 25 N/kg. Welche Gewichtskraft hätte ein 10-kg-Rucksack dort?',
    options: [
      '250 N',
      '100 N',
      '25 N',
      '400 N'
    ],
    correct: 0,
    hint: 'Multipliziere die unveränderte Masse 10 kg mit 25 N/kg!',
    explanation: 'F_G = 10 kg · 25 N/kg = 250 N. Wegen der riesigen Masse Jupiters zieht er jeden Körper etwa 2,5-mal stärker an als die Erde.'
  },
  {
    q: 'Auf dem Planeten Mars beträgt der Ortsfaktor g_Mars = 3,7 N/kg. Ein Mars-Roboter erfährt dort eine Gewichtskraft von F_G = 370 N. Welche Masse m hat er?',
    options: [
      '100 kg',
      '37 kg',
      '1.369 kg',
      '10 kg'
    ],
    correct: 0,
    hint: 'Teile die gemessene Gewichtskraft durch den Ortsfaktor des Mars: m = 370 N / (3,7 N/kg)!',
    explanation: 'm = F_G / g_Mars = 370 N / (3,7 N/kg) = 100 kg.'
  },
  {
    q: 'Du nimmst eine gewöhnliche Badezimmer-Federwaage (auf die Erde geeichte kg-Skala!) mit auf den Mond und stellst ein 60-kg-Gewicht darauf. Was zeigt die Skala an?',
    options: [
      'Etwa „10 kg“, weil die Feder nur mit einem Sechstel der Erdkraft gestaucht wird.',
      'Exakt „60 kg“, weil jede Personenwaage immer ortsunabhängig die wahre Masse misst.',
      'Etwa „360 kg“, weil der fehlende Luftdruck die Stahlfeder im Inneren sechsmal weicher macht.',
      'Genau „0 kg“, weil es ohne Atmosphäre auf dem Mond überhaupt keine Schwerkraft gibt.'
    ],
    correct: 0,
    hint: 'Eine Badezimmerwaage ist ein getarnter Kraftmesser – ihre aufgedruckte kg-Skala stimmt NUR bei g = 9,81 N/kg auf der Erde!',
    explanation: 'Da auf dem Mond nur rund 1/6 der Gewichtskraft drückt, wird die Feder in der Personenwaage auch nur 1/6 so weit zusammengedrückt und täuscht „10 kg“ vor.'
  },
  {
    q: 'Was passiert auf dem Mond, wenn du stattdessen eine BALKENWAAGE benutzt, links einen 60-kg-Körper aufstellst und rechts sechs 10-kg-Eisenstücke auflegst?',
    options: [
      'Sie bleibt perfekt im Gleichgewicht, weil die Mondgravitation beide Seiten gleich schwächt.',
      'Die linke Waagschale sinkt nach unten, weil Menschen im Vakuum schwerer sind als Eisen.',
      'Die rechte Waagschale sinkt nach unten, weil kompaktes Metall auf dem Mond stärker zieht.',
      'Beide Waagschalen schweben nach oben weg, weil Balkenwaagen Luftdruck zum Wiegen brauchen.'
    ],
    correct: 0,
    hint: 'Auf beiden Waagschalen wirkt F_links = 60 kg · g_Mond und F_rechts = 60 kg · g_Mond!',
    explanation: 'Eine Balkenwaage vergleicht Massen über ein Kräftegleichgewicht am selben Ort – sie zeigt auf Erde, Mond und Mars stets die wahre Masse von 60 kg!'
  },
  {
    q: 'Herrscht auf dem Mond eigentlich „Schwerelosigkeit“, weil es dort keine Lufthülle (also Vakuum) gibt?',
    options: [
      'Nein, Gravitation braucht keine Luft – der Mond zieht Massen mit 1,62 N/kg an.',
      'Ja, ohne umgebenden Luftdruck schweben sämtliche Gegenstände frei ins Weltall.',
      'Ja, deshalb mussten die Astronauten magnetische Stiefel auf dem Mondboden tragen.',
      'Nein, die Anziehung auf dem Mond entsteht ausschließlich durch sein Magnetfeld.'
    ],
    correct: 0,
    hint: 'Warum kreisen Erde um Sonne und Mond um Erde mitten durchs Vakuum? Wegen der Massenanziehung (Gravitation)!',
    explanation: 'Gravitation wirkt auch im perfekten Vakuum zwischen allen Massen. Ohne die eigene Schwerkraft des Mondes wären die Astronauten nach einem Sprung nie wieder gelandet!'
  },
  {
    q: 'Warum schweben Astronauten auf der Raumstation ISS (in nur ca. 400 km Höhe über der Erde!) schwerelos durch die Kabine?',
    options: [
      'Weil die ISS samt Besatzung mit hohem Tempo im ständigen freien Fall um die Erde kreist.',
      'Weil die Erdanziehungskraft oberhalb von 100 km Höhe schlagartig auf genau null absinkt.',
      'Weil aus den Modulen der Raumstation vor dem Start ein Großteil der Luft abgepumpt wird.',
      'Weil starke Elektromagnete in der Stationswand die Schwerkraft der Erde neutralisieren.'
    ],
    correct: 0,
    hint: 'In 400 km Höhe beträgt g noch rund 8,7 N/kg! Aber Raumstation und Astronaut fallen mit 28.000 km/h exakt gleich schnell um die Erdkrümmung herum!',
    explanation: 'Schwerelosigkeit im Erdorbit bedeutet nicht „keine Gravitation“, sondern einen permanenten freien Fall um die Erde herum, bei dem kein Boden mehr gegen die Füße drückt.'
  },
  {
    q: 'Auf einem fremden Himmelskörper misst eine Sonde an einem 4-kg-Massestück eine Gewichtskraft von F_G = 12 N. Wie groß ist der Ortsfaktor g dort?',
    options: [
      'g = 3,0 N/kg',
      'g = 48,0 N/kg',
      'g = 0,3 N/kg',
      'g = 8,0 N/kg'
    ],
    correct: 0,
    hint: 'Stelle F_G = m · g nach g um: g = F_G / m = 12 N / 4 kg!',
    explanation: 'g = F_G / m = 12 N / 4 kg = 3,0 N/kg.'
  },
  {
    q: 'Wovon hängt es ab, wie groß der Ortsfaktor g an der Oberfläche eines Planeten oder Mondes ist?',
    options: [
      'Von der Gesamtmasse und dem Radius des Himmelskörpers.',
      'Ausschließlich von der Oberflächentemperatur des Planeten.',
      'Allein von der Dichte der Lufthülle um den Himmelskörper.',
      'Nur von der Bahngeschwindigkeit des Planeten um die Sonne.'
    ],
    correct: 0,
    hint: 'Je massereicher ein Himmelskörper ist (und je kompakter sein Radius), desto stärker zieht seine Gravitation!',
    explanation: 'Nach Newtons Gravitationsgesetz bestimmen Masse und Radius eines Himmelskörpers die Stärke seines Schwerefelds an der Oberfläche.'
  },
  {
    q: 'Zwischen welchen Körpern im Universum wirkt die Massenanziehungskraft (Gravitation) grundsätzlich?',
    options: [
      'Zwischen allen Körpern, die eine Masse besitzen.',
      'Nur zwischen Himmelskörpern mit flüssigem Eisenkern.',
      'Ausschließlich zwischen elektrisch geladenen Körpern.',
      'Immer nur einseitig von großen auf kleine Körper.'
    ],
    correct: 0,
    hint: 'Sogar zwei nebeneinanderliegende Schulbücher ziehen sich gegenseitig an – die Kraft ist nur winzig klein!',
    explanation: 'Gravitation ist eine universelle Eigenschaft jeder Masse: Alle Massen im Kosmos ziehen einander gegenseitig an (spürbar groß wird sie erst bei riesigen Massen wie Planeten).'
  },
  {
    q: 'Wie verändert sich die Anziehungskraft der Erde auf eine Raumsonde, die sich Millionen Kilometer weit von der Erde entfernt?',
    options: [
      'Sie wird mit wachsendem Abstand vom Erdmittelpunkt immer schwächer.',
      'Sie bleibt im gesamten Sonnensystem unverändert bei 9,81 N/kg.',
      'Sie nimmt im kalten Weltall mit wachsender Entfernung langsam zu.',
      'Sie fällt exakt an der Grenze der Erdatmosphäre schlagartig auf null.'
    ],
    correct: 0,
    hint: 'Verdoppelt man den Abstand vom Erdmittelpunkt, sinkt die Gravitationskraft bereits auf ein Viertel!',
    explanation: 'Mit zunehmender Entfernung vom Zentrum eines Himmelskörpers nimmt dessen Gravitationskraft rasch ab (Abstandsgesetz der Gravitation).'
  },
  {
    q: 'Auf welchem Himmelskörper könntest du mit derselben Beinkraft am HÖCHSTEN springen: Erde (9,81 N/kg), Mars (3,7 N/kg), Mond (1,62 N/kg) oder Jupiter (25 N/kg)?',
    options: [
      'Auf dem Mond',
      'Auf dem Mars',
      'Auf der Erde',
      'Auf dem Jupiter'
    ],
    correct: 0,
    hint: 'Je kleiner der Ortsfaktor ist, der dich beim Sprung nach unten zurückzieht, desto höher kommst du!',
    explanation: 'Das schwache Schwerefeld des Mondes (1,62 N/kg) bremst deinen Absprung viel langsamer ab als auf Mars, Erde oder Jupiter.'
  },
  {
    q: 'Kann man auf der Raumstation ISS im schwerelosen freien Fall die Masse eines Werkzeugkoffers einfach durch Anhängen an einen Federkraftmesser messen?',
    options: [
      'Nein, im Schweben zeigt die Feder 0 N; man misst die Masse über Trägheitsschwingungen.',
      'Ja, der Federkraftmesser zeigt auch im freien Schweben die gewohnte Gewichtskraft an.',
      'Nein, weil jeder Werkzeugkoffer in der Umlaufbahn vorübergehend seine Masse verliert.',
      'Ja, ebenso funktioniert eine gewöhnliche Balkenwaage in völliger Schwerelosigkeit normal.'
    ],
    correct: 0,
    hint: 'Im schwerelosen Schweben fallen Federkraftmesser und Koffer gemeinsam – keiner zieht am anderen! Aber träge ist der Koffer trotzdem!',
    explanation: 'Auf der ISS bestimmt man Massen mit einem Feder-Schwingstuhl: Je größer die Masse m ist, desto träger (langsamer) schwingt sie hin und her!'
  },
  {
    q: 'Ein Goldbarren hat die Masse 12,5 kg. Ein Händler behauptet: „Am Äquator hat er weniger Masse als am Nordpol, weil g dort etwas kleiner ist!“ Stimmt das?',
    options: [
      'Falsch: Die Masse bleibt überall 12,5 kg, nur die Gewichtskraft ist minimal kleiner.',
      'Richtig: Sowohl die Masse als auch die Gewichtskraft sinken am Äquator um ein Prozent.',
      'Richtig: Durch die höhere Temperatur am Äquator verdunstet ein kleiner Teil der Masse.',
      'Falsch: Am Äquator sind sowohl Masse als auch Gewichtskraft durch die Drehung größer.'
    ],
    correct: 0,
    hint: 'Lass dich nie aufs Glatteis führen: Masse m ändert sich durch einen Ortswechsel NIEMALS!',
    explanation: 'Die Goldmenge (Masse m = 12,5 kg) bleibt überall identisch; lediglich eine unkompensierte Federwaage misst am Äquator minimal weniger Gewichtskraft.'
  },
  {
    q: 'Ein Schüler rechnet für ein Paket mit m = 2.500 g und g = 10 N/kg: „F_G = 2.500 · 10 = 25.000 N.“ Welcher Fehler steckt in der Rechnung?',
    options: [
      'Er hat Gramm nicht zuvor in Kilogramm umgerechnet (richtig sind 2,5 kg · 10 N/kg = 25 N).',
      'Er hätte die Masse durch den Ortsfaktor teilen müssen statt beide Werte zu multiplizieren.',
      'Er hat für die Erde den falschen Ortsfaktor gewählt, da auf Meereshöhe g = 100 N/kg gilt.',
      'In der Rechnung steckt gar kein Fehler; ein 2,5-kg-Paket hat tatsächlich 25.000 N Gewichtskraft.'
    ],
    correct: 0,
    hint: 'Schau auf die Einheit von g = 10 N/kg: Das „kg“ im Nenner kürzt sich nur gegen Kilogramm weg, nicht gegen Gramm!',
    explanation: 'In F_G = m · g muss die Masse m immer in der Basiseinheit Kilogramm eingesetzt werden: 2,5 kg · 10 N/kg = 25 N.'
  },
  {
    q: 'Ordne die vier Objekte auf der Erde von der KLEINSTEN zur GRÖSSTEN Gewichtskraft: (A) Schokolade 100 g, (B) Fahrrad 15 kg, (C) Handy 200 g, (D) Wasserkasten 18 kg.',
    options: [
      '(A)  <  (C)  <  (B)  <  (D)',
      '(C)  <  (A)  <  (B)  <  (D)',
      '(A)  <  (B)  <  (C)  <  (D)',
      '(D)  <  (B)  <  (C)  <  (A)'
    ],
    correct: 0,
    hint: 'Am selben Ort (Erde) hat die größere Masse auch immer die größere Gewichtskraft!',
    explanation: 'Auf der Erde gilt näherungsweise: (A) 100 g ≈ 1 N, (C) 200 g ≈ 2 N, (B) 15 kg ≈ 150 N und (D) 18 kg ≈ 180 N.'
  },
  {
    q: 'Ein Astronaut hat samt schwerem Raumanzug eine Gesamtmasse von 150 kg. Mit welcher Gewichtskraft drückt er auf dem Mond (g = 1,6 N/kg) nur auf seine Stiefelsohlen?',
    options: [
      'Mit 240 N (so leicht wie 24 kg auf der Erde)',
      'Mit 1.500 N (genauso schwer wie auf der Erde)',
      'Mit 93,8 N (so leicht wie 9 kg auf der Erde)',
      'Mit 480 N (so leicht wie 48 kg auf der Erde)'
    ],
    correct: 0,
    hint: 'Rechne F_Mond = 150 kg · 1,6 N/kg!',
    explanation: 'Obwohl Astronaut und Anzug weiterhin 150 kg Masse (und volle Trägheit!) besitzen, drücken sie auf dem Mond nur mit 240 N nach unten.'
  },

  // --- E. TRÄGHEITSSATZ (1. NEWTON) & WECHSELWIRKUNG (3. NEWTON) (69 - 88) ---
  {
    q: 'Was besagt das 1. Newton’sche Gesetz – das sogenannte „Trägheitsgesetz“?',
    options: [
      'Ohne resultierende Kraft bleibt ein Körper in Ruhe oder bewegt sich geradlinig gleichförmig weiter.',
      'Jeder bewegte Körper kommt ohne dauerhaften Antrieb auch im leeren Weltall rasch zum Stillstand.',
      'Ein Körper bewegt sich immer nur exakt so lange vorwärts, wie eine Kraft in Fahrtrichtung schiebt.',
      'Schwere Körper behalten ihre Geschwindigkeit länger bei und fallen im Vakuum schneller als leichte.'
    ],
    correct: 0,
    hint: 'Im Alltag bremsen nur Reibung und Luftwiderstand einen rollenden Ball ab – was passiert ganz ohne jede bremsende Kraft?',
    explanation: 'Ohne äußere Gesamtkraft (F_res = 0 N) behält jeder Körper sein aktuelles Tempo und seine Richtung unbegrenzt bei – Ruhe ist dabei nur der Spezialfall v = 0!'
  },
  {
    q: 'Eine Raumsonde fliegt fernab von Planeten und Reibung mit 60.000 km/h durch das Weltall. Ihre Triebwerke sind komplett ABGESCHALTET. Wie bewegt sie sich weiter?',
    options: [
      'Sie fliegt mit konstant 60.000 km/h geradlinig immer weiter.',
      'Sie wird ohne Antrieb rasch langsamer und bleibt im All stehen.',
      'Sie geht ohne Triebwerksschub automatisch in eine Kreisbahn über.',
      'Sie wird im widerstandslosen Vakuum von selbst immer schneller.'
    ],
    correct: 0,
    hint: 'Braucht man eine Kraft, um eine Bewegung BEIZUBEHALTEN – oder nur, um sie zu ÄNDERN?',
    explanation: 'Nach dem Trägheitsgesetz ist keinerlei Kraft nötig, um eine gleichförmig geradlinige Bewegung im reibungsfreien Raum aufrechtzuerhalten!'
  },
  {
    q: 'Du stehst frei im fahrenden Stadtbus, als der Fahrer plötzlich scharf BREMSEN muss. Wohin kippt dein Oberkörper – und warum?',
    options: [
      'Nach vorn, weil der Bus deine Füße bremst, dein träger Oberkörper aber sein Tempo beibehält.',
      'Nach hinten, weil der plötzliche Bremsdruck die Luft im Bus von vorn nach hinten schiebt.',
      'Nach vorn, weil beim Treten des Bremspedals eine zusätzliche Beschleunigungskraft nach vorn wirkt.',
      'Zur Seite, weil die Trägheit eines Körpers beim Abbremsen immer rechtwinklig zur Fahrbahn wirkt.'
    ],
    correct: 0,
    hint: 'Nicht dein Körper wird nach vorn geschubst, sondern der Busboden unter dir wird plötzlich langsamer als du!',
    explanation: 'Dein Körper bewegte sich mit dem Bus vorwärts. Wegen seiner Trägheit behält der Oberkörper diese Vorwärtsbewegung kurz bei, während der Bus unter dir verzögert.'
  },
  {
    q: 'Und wohin kippt dein Oberkörper relativ zum Bus, wenn der stehende Bus an der Ampel plötzlich ruckartig ANFÄHRT?',
    options: [
      'Nach hinten, weil deine Füße mitbeschleunigen, dein träger Oberkörper aber noch ruhen will.',
      'Nach vorn, weil der Motor des Busses alle Fahrgäste beim Anfahren in Fahrtrichtung zieht.',
      'Senkrecht nach oben, weil sich die Gewichtskraft beim schnellen Anfahren kurzzeitig halbiert.',
      'Überhaupt nicht, denn das Trägheitsgesetz wirkt physikalisch nur beim Abbremsen aus voller Fahrt.'
    ],
    correct: 0,
    hint: 'Vorher warst du in Ruhe – deine Masse sträubt sich durch ihre Trägheit gegen die plötzliche Beschleunigung nach vorn!',
    explanation: 'Der ruhende Oberkörper verharrt aufgrund seiner Trägheit einen Moment an seinem Ort, während der Busboden die Füße bereits nach vorn zieht.'
  },
  {
    q: 'Welche physikalische Hauptaufgabe hat der Sicherheitsgurt im Auto bei einem plötzlichen Auffahrunfall?',
    options: [
      'Er bremst den trägen Körper mit dem Auto ab, der sonst mit vollem Fahrtempo nach vorn weiterflöge.',
      'Er erhöht die Körpermasse der Insassen, damit der Autositz beim Aufprall nicht nach oben federt.',
      'Er hebt bei einer Vollbremsung die Wechselwirkungskraft zwischen Fahrzeug und Fahrbahn komplett auf.',
      'Er drückt die Insassen beim Frontaufprall nach vorn, damit sie die Kopfstütze hinten nicht treffen.'
    ],
    correct: 0,
    hint: 'Das Auto steht beim Aufprall nach Sekundenbruchteilen – ohne Gurt rast der ungebremste Körper mit 50 km/h weiter!',
    explanation: 'Ohne Rückhaltekraft des Gurtes würde der Mensch gemäß dem Trägheitsgesetz ungebremst gegen Lenkrad oder Windschutzscheibe prallen.'
  },
  {
    q: 'In Schwerelosigkeit schweben zwei gleich große, geschlossene Kisten vor dir: eine ist leer (2 kg), eine voll Blei (80 kg). Beide haben dort 0 N Gewichtskraft. Kannst du sie durch Anstoßen unterscheiden?',
    options: [
      'Ja, die 80-kg-Kiste ist vierzigmal träger und lässt sich viel schwerer anstoßen und stoppen.',
      'Nein, ohne Gewichtskraft lässt sich die 80-kg-Bleikiste genauso leicht antippen wie ein Federball.',
      'Nein, denn in völliger Schwerelosigkeit verschwindet neben dem Gewicht auch jede Trägheit.',
      'Ja, die schwere 80-kg-Kiste fliegt beim gleichen leichten Anstoßen vierzigmal schneller davon.'
    ],
    correct: 0,
    hint: 'Schwerelos bedeutet NICHT masselos! Masse und Trägheit bleiben überall im Universum voll erhalten!',
    explanation: 'Die Masse m ist das Maß für die Trägheit eines Körpers – auch in Schwerelosigkeit sträubt sich eine 80-kg-Bleikiste stark gegen jedes Beschleunigen oder Abbremsen.'
  },
  {
    q: 'Beim „Tischtuch-Trick“ zieht man eine glatte Decke mit einem blitzschnellen Ruck waagerecht unter einem schweren Teller hervor, und der Teller bleibt stehen! Warum?',
    options: [
      'In der extrem kurzen Ruckzeit reicht die kleine Reibung nicht aus, den trägen Teller zu beschleunigen.',
      'Beim schnellen Ziehen entsteht unter dem Porzellanteller ein starkes magnetisches Haltefeld zum Tisch.',
      'Ein ganz leichter Pappteller würde wegen seiner kleineren Masse noch viel ruhiger stehen bleiben.',
      'Durch die Reibungswärme verschmilzt der Tellerboden für eine Sekunde fest mit der Holztischplatte.'
    ],
    correct: 0,
    hint: 'Je größer die Masse des Tellers und je kürzer die Einwirkzeit beim Ruck ist, desto stärker hilft seine Trägheit!',
    explanation: 'Der ruhende, schwere Teller verharrt wegen seiner Trägheit nahezu am Ort, weil die Gleitreibung beim schnellen Ruck nur den Bruchteil einer Sekunde einwirkt.'
  },
  {
    q: 'Um einen lockeren eisernen Hammerkopf wieder fest auf den Holzstiel zu treiben, stößt man das UNTERE Stielende kräftig senkrecht auf eine feste Werkbank. Warum sitzt der Kopf danach fest?',
    options: [
      'Der Stiel stoppt abrupt, während der schwere, träge Eisenkopf weiter abwärts auf den Stiel rutscht.',
      'Der Aufprall erzeugt eine Schallwelle, die das Holz im Hammerkopf dauerhaft auf doppelte Dicke dehnt.',
      'Die Werkbank drückt den leichten Holzstiel durch Rückstoß schneller nach oben als den schweren Kopf.',
      'Im Moment des Schlags zieht die Werkbank den eisernen Hammerkopf kurzzeitig magnetisch nach unten.'
    ],
    correct: 0,
    hint: 'Stiel und Kopf bewegen sich gemeinsam schnell nach unten – dann bremst die Werkbank plötzlich nur den Stiel!',
    explanation: 'Der Holzstiel wird beim Aufschlag schlagartig gestoppt; der massereiche Eisenkopf behält seine Abwärtsbewegung wegen der Trägheit noch ein Stück bei und keilt sich fest.'
  },
  {
    q: 'Was besagt das 3. Newton’sche Gesetz – das „Wechselwirkungsgesetz“ („Actio = Reactio“)?',
    options: [
      'Übt Körper A eine Kraft auf B aus, wirkt gleichzeitig eine gleich große Gegenkraft von B auf A.',
      'Auf jede Kraft folgt mit einer Sekunde Verzögerung eine halb so große Gegenkraft am selben Körper.',
      'Beim Zusammenstoß zweier Körper übt immer der schwerere Körper die größere Kraft auf den leichteren aus.',
      'Zwei Wechselwirkungskräfte greifen stets am selben Körper an und heben sich dort zu null auf.'
    ],
    correct: 0,
    hint: 'Kräfte treten in der Natur NIEMALS einzeln auf, sondern immer gleichzeitig als Paar an zwei Partnern!',
    explanation: 'Kräfte existieren nur paarweise: F_(A auf B) und F_(B auf A) sind exakt gleich groß, entgegengesetzt gerichtet und greifen an ZWEI VERSCHIEDENEN Körpern an!'
  },
  {
    q: 'Zwei Schüler stehen sich auf leichtgängigen Rollbrettern gegenüber. Nur Schüler A drückt sich kräftig mit den Händen an Schüler B ab (B hält nur steif dagegen). Was passiert?',
    options: [
      'Beide Schüler rollen gleichzeitig in entgegengesetzte Richtungen auseinander.',
      'Nur Schüler B rollt rückwärts weg, während Schüler A exakt am Platz stehen bleibt.',
      'Nur Schüler A rollt nach hinten weg, weil Schüler B seine Arme nicht bewegt hat.',
      'Keiner von beiden bewegt sich, weil sich Kraft und Gegenkraft komplett aufheben.'
    ],
    correct: 0,
    hint: 'Drückt A mit 100 N nach rechts gegen B, drückt B automatisch im selben Moment mit 100 N nach links gegen A!',
    explanation: 'Nach dem Wechselwirkungsgesetz wirkt auf beide Schüler eine gleich große Kraft in Gegenrichtung – daher setzen sich beide in Bewegung.'
  },
  {
    q: 'Beim Rollbrett-Versuch wiegt Schüler A samt Brett 80 kg, Schüler B nur 40 kg. A stößt B mit 80 N weg. Wie groß ist die Gegenkraft auf A – und wer rollt schneller?',
    options: [
      'Auf beide wirken exakt 80 N, aber der halb so schwere Schüler B rollt doppelt so schnell weg.',
      'Auf den leichten Schüler B wirken 160 N, auf den doppelt so schweren Schüler A dagegen nur 80 N.',
      'Auf den schweren Schüler A wirken 160 N, deshalb rollen am Ende beide exakt gleich schnell weg.',
      'Nur auf Schüler B wirken 80 N; Schüler A erfährt wegen seiner großen Masse überhaupt keine Kraft.'
    ],
    correct: 0,
    hint: 'Trenne sauber: Die WECHSELWIRKUNGSKRÄFTE sind exakt gleich groß (80 N = 80 N) – die Beschleunigung hängt danach von der jeweiligen Masse ab!',
    explanation: 'Beide erfahren dem Betrag nach exakt 80 N Kraft. Wegen seiner halben Masse (geringeren Trägheit) wird Schüler B jedoch doppelt so stark beschleunigt!'
  },
  {
    q: 'Eine kleine Mücke prallt gegen die Frontscheibe eines fahrenden 40-Tonnen-Lkw. Welcher der beiden Körper erfährt beim Aufprall den GRÖSSEREN Kraftbetrag?',
    options: [
      'Beide erfahren exakt gleich große Kräfte, nur ist die Wirkung auf die leichte Mücke viel dramatischer.',
      'Die Mücke erfährt eine tausendfach größere Kraft, weil der schwere Lastwagen viel mehr Masse besitzt.',
      'Der Lastwagen erfährt überhaupt keine Gegenkraft (0 N), weil die Mücke viel zu leicht dafür ist.',
      'Die Frontscheibe erfährt die größere Kraft, weil die Mücke mit hoher Eigengeschwindigkeit dagegenfliegt.'
    ],
    correct: 0,
    hint: 'Actio = Reactio gilt ausnahmslos für jedes Paar – egal wie unterschiedlich die Massen der beiden Partner sind!',
    explanation: 'Die Kraft des Lkw auf die Mücke ist exakt gleich groß wie die Gegenkraft der Mücke auf den Lkw! Nur die Beschleunigung/Verformung unterscheidet sich wegen der Massen extrem.'
  },
  {
    q: 'Die Erde zieht einen Apfel am Baum mit F_G = 1 N nach unten an. Zieht der kleine Apfel umgekehrt auch den gesamten Planeten Erde nach oben an?',
    options: [
      'Ja, ebenfalls mit exakt 1 N nach oben (wegen ihrer riesigen Masse merkt man der Erde nur nichts an).',
      'Nein, Körper unter einer Tonne Masse üben physikalisch keinerlei Anziehungskraft auf Planeten aus.',
      'Ja, allerdings wegen der kleinen Apfelmasse nur mit einem winzigen Bruchteil von rund 0,00001 N.',
      'Nein, die Gravitation wirkt immer nur in eine einzige Richtung vom größeren zum kleineren Körper.'
    ],
    correct: 0,
    hint: 'Partner A = Erde, Partner B = Apfel. Wenn F_(Erde auf Apfel) = 1 N ist, wie groß muss F_(Apfel auf Erde) sein?',
    explanation: 'Gravitation ist immer eine beidseitige Wechselwirkung: Erde und Apfel ziehen einander mit exakt gleich großen, entgegengesetzten Kräften von je 1 N an!'
  },
  {
    q: 'Wie kann ein Raketentriebwerk mitten im luftleeren Vakuum des Weltalls Schub erzeugen, obwohl dort gar keine Außenluft zum „Abdrücken“ vorhanden ist?',
    options: [
      'Die Rakete stößt Stützgase nach hinten aus und erfährt von diesen Gasen die Gegenkraft nach vorn.',
      'Die heißen Triebwerksflammen drücken sich direkt am Magnetfeld der Sonne und der Planeten ab.',
      'Eine Rakete kann nur innerhalb der Lufthülle beschleunigen und rollt im All nur noch antriebslos aus.',
      'Das intensive Licht der Verbrennung erzeugt ein Vakuum vor der Raketenspitze und saugt sie vorwärts.'
    ],
    correct: 0,
    hint: 'Denke an einen aufgeblasenen Luftballon, den du loslässt: Luft schießt nach hinten raus, Ballon schießt nach vorn!',
    explanation: 'Rückstoßprinzip (3. Newton’sches Gesetz): Die Rakete drückt ihren eigenen Treibstoffstrahl mit großer Kraft nach hinten (Actio) und wird vom Gasstrahl nach vorn gedrückt (Reactio).'
  },
  {
    q: 'Warum heben sich „Actio“ und „Reactio“ beim Wechselwirkungsgesetz NICHT gegenseitig zu null auf, obwohl sie gleich groß und entgegengesetzt sind?',
    options: [
      'Weil sie an zwei verschiedenen Körpern angreifen; aufheben können sich nur Kräfte am selben Körper.',
      'Weil die Reaktionskraft immer erst einen kurzen Moment nach dem Ende der Aktionskraft einsetzt.',
      'Weil die Aktionskraft des aktiven Partners in Wahrheit immer ein kleines bisschen stärker überwiegt.',
      'Weil Wechselwirkungskräfte niemals auf derselben Wirkungslinie liegen, sondern im rechten Winkel.'
    ],
    correct: 0,
    hint: 'Wichtigste Unterscheidung der Mechanik: Wechselwirkung = 2 verschiedene Körper! Kräftegleichgewicht = 1 gemeinsamer Körper!',
    explanation: 'Für die Bewegung von Körper A zählt nur, welche Kräfte AN KÖRPER A angreifen – die Gegenkraft greift aber am anderen Körper B an!'
  },
  {
    q: 'Auf welchem Kräftepaar beruht der Vortrieb beim Schwimmen im Wasser oder beim Abstoßen mit dem Schuh auf dem Asphalt?',
    options: [
      'Hand bzw. Schuh drückt Wasser/Boden nach hinten und erfährt von dort die Gegenkraft nach vorn.',
      'Hand bzw. Schuh drückt nach vorn in Bewegungsrichtung, damit der Körper ebenfalls nach vorn gleitet.',
      'Der Körper überwindet seine eigene Masse allein durch innere Muskelspannung ohne äußere Gegenkraft.',
      'Durch die schnelle Bewegung entsteht hinter dem Schwimmer ein Überdruck aus erwärmter Konvektion.'
    ],
    correct: 0,
    hint: 'In welche Richtung schiebt deine Hand das Wasser beim Brustschwimmen – und wohin drückt das Wasser dich?',
    explanation: 'Jeder eigene Vortrieb nutzt Actio = Reactio: Man übt eine Kraft nach hinten auf die Umgebung (Wasser, Asphalt, Luft) aus und erhält den Schub nach vorn.'
  },
  {
    q: 'Ein Buch ruht auf dem Tisch: Die Erde zieht das Buch mit 15 N nach unten, die Tischplatte stützt DASSELBE Buch mit 15 N nach oben. Was liegt bei diesen zwei Kräften vor?',
    options: [
      'Ein Kräftegleichgewicht, weil beide Kräfte am selben Körper (dem Buch) angreifen.',
      'Ein Wechselwirkungspaar nach dem 3. Newton’schen Gesetz zwischen Erde und Tischplatte.',
      'Eine plastische Verformung ohne jede Gewichtskraft, solange das Buch sich nicht bewegt.',
      'Ein labiles Gleichgewicht, bei dem sich Gewichtskraft und Masse gegenseitig auslöschen.'
    ],
    correct: 0,
    hint: 'Prüfe die Angriffspunkte: Beide 15-N-Kräfte greifen an ein und demselben Körper (dem Buch) an!',
    explanation: 'Greifen zwei gleich große, entgegengesetzte Kräfte am selben Körper an, herrscht Kräftegleichgewicht (F_res = 0 N).'
  },
  {
    q: 'Warum müssen Feuerwehrleute ein voll aufgedrehtes Strahlrohr mit großer Kraft nach vorn festhalten, damit es sie nicht nach hinten drückt?',
    options: [
      'Das nach vorn beschleunigte Löschwasser übt eine gleich große Rückstoßkraft nach hinten aufs Rohr aus.',
      'Das eiskalte Wasser lässt den Gummischlauch schrumpfen und zieht das Strahlrohr zum Löschfahrzeug.',
      'Der äußere Luftdruck vor der engen Metalldüse bläst mit hoher Kraft rückwärts in den Schlauch hinein.',
      'Durch die Reibung des Wassers an der Rohrwand kehrt sich die Richtung der Schwerkraft am Griff um.'
    ],
    correct: 0,
    hint: 'Aus genau demselben Grund dreht sich ein drehbarer Garten-Rasensprenger ganz ohne Elektromotor von allein!',
    explanation: 'Das Strahlrohr drückt pro Sekunde viel Wasser mit hoher Kraft nach vorn hinaus (Actio) und erfährt vom Wasserstrahl den kräftigen Rückstoß nach hinten (Reactio).'
  },
  {
    q: 'Warum kommt man auf spiegelglattem Eis beim normalen Gehen kaum vom Fleck und rutscht mit den Schuhen nur auf der Stelle weg?',
    options: [
      'Ohne Haftreibung kann der Schuh keine Kraft nach hinten aufs Eis ausüben und erhält keinen Schub nach vorn.',
      'Auf kaltem Eis verdoppelt sich die Trägheit des menschlichen Körpers durch die niedrige Temperatur.',
      'Auf glatten Oberflächen gilt das 3. Newton’sche Wechselwirkungsgesetz grundsätzlich nicht mehr.',
      'Das glatte Eis reflektiert die gesamte Gewichtskraft des Körpers senkrecht nach oben in die Beine.'
    ],
    correct: 0,
    hint: 'Keine Actio nach hinten aufs Eis → auch keine Reactio nach vorn auf deinen Fuß!',
    explanation: 'Zum Beschleunigen beim Gehen ist Haftreibung nötig, um eine Kraft nach hinten auf den Boden zu übertragen und die vortreibende Gegenkraft zu erfahren.'
  },
  {
    q: 'Zwei Federkraftmesser A und B werden Haken in Haken eingehängt. Links wird A nur festgehalten, rechts ziehst du an B, bis B genau 6,5 N anzeigt. Was zeigt A im selben Moment?',
    options: [
      'Genau 6,5 N',
      'Genau 0,0 N',
      'Genau 13,0 N',
      'Genau 3,25 N'
    ],
    correct: 0,
    hint: 'Egal wer aktiv zieht und wer passiv festhält: Wie verhalten sich Kraft und Gegenkraft an den beiden Haken?',
    explanation: 'Nach dem Wechselwirkungsgesetz ziehen beide Haken mit exakt gleich großer, entgegengesetzter Kraft aneinander – beide Skalen zeigen stets 6,5 N!'
  },

  // --- F. STANDFESTIGKEIT, GLEICHGEWICHTSARTEN & PROFI-TRANSFER WELT 3 (89 - 100) ---
  {
    q: 'Unter welcher Bedingung bleibt ein schräg stehender Körper (z. B. der Schiefe Turm von Pisa) sicher stehen, OHNE umzukippen?',
    options: [
      'Solange das senkrechte Lot durch seinen Schwerpunkt noch innerhalb seiner Standfläche auftrifft.',
      'Solange die obere Spitze des Bauwerks leichter gebaut ist als die umgebende Luftschicht.',
      'Solange sein Schwerpunkt möglichst weit oben knapp unterhalb der höchsten Dachspitze liegt.',
      'Ein fester Körper kippt erst dann um, wenn sein Neigungswinkel genau 45 Grad überschreitet.'
    ],
    correct: 0,
    hint: 'Fällt die Lotlinie aus dem Schwerpunkt über die äußerste Kippkante der Standfläche hinaus, kippt der Körper!',
    explanation: 'Trifft die senkrechte Wirkungslinie der Gewichtskraft (das Schwerpunktslot) noch in die Unterstützungsfläche, steht der Körper kippsicher.'
  },
  {
    q: 'Durch welche ZWEI Bauprinzipien erreicht man bei Fahrzeugen, Kränen oder Kinderstühlen eine besonders hohe Standfestigkeit (Kippsicherheit)?',
    options: [
      'Durch eine möglichst große Standfläche und einen möglichst tief liegenden Schwerpunkt.',
      'Durch eine möglichst schmale Standfläche und einen möglichst hoch liegenden Schwerpunkt.',
      'Durch möglichst geringes Gesamtgewicht im Boden und schwere Aufbauten auf dem Dach.',
      'Durch harte Federung an der Vorderachse und glatte Reifen mit geringer Haftreibung.'
    ],
    correct: 0,
    hint: 'Denke an einen flachen, breiten Formel-1-Rennwagen oder eine Stehlampe mit schwerem Metallfuß unten!',
    explanation: 'Tiefer Schwerpunkt + breite Standfläche sorgen dafür, dass der Körper erst bei sehr großem Neigungswinkel mit dem Schwerpunktslot über die Kippkante gerät.'
  },
  {
    q: 'Warum trägt ein Hochseilartist oft eine lange, an den Enden nach unten gebogene schwere Balancierstange?',
    options: [
      'Sie senkt den gemeinsamen Schwerpunkt tief ab und verlangsamt Kippbewegungen durch ihre Trägheit.',
      'Sie halbiert durch ihre Biegung die gesamte Gewichtskraft des Seiltänzers auf dem dünnen Stahlseil.',
      'Sie erzeugt wie die Tragfläche eines Segelflugzeugs kräftigen dynamischen Auftrieb in der Hallenluft.',
      'Sie spannt das Drahtseil durch magnetische Abstoßung straffer zwischen den beiden Haltemasten.'
    ],
    correct: 0,
    hint: 'Wandert der Gesamtschwerpunkt durch die tief hängenden Stangenenden sogar UNTER das Seil, hängt der Artist stabil wie eine Seilbahngondel!',
    explanation: 'Die nach unten gebogene Stange senkt den Gesamtschwerpunkt drastisch ab und gibt durch ihre Rotations-Trägheit viel Zeit für sanfte Ausgleichsbewegungen.'
  },
  {
    q: 'Eine Murmel liegt ruhig ganz unten in einer runden Suppenschüssel. Stößt man sie leicht an, rollt sie von selbst wieder in die tiefste Mitte zurück. Welche Gleichgewichtsart ist das?',
    options: [
      'Stabiles Gleichgewicht',
      'Labiles Gleichgewicht',
      'Indifferentes Gleichgewicht',
      'Plastisches Gleichgewicht'
    ],
    correct: 0,
    hint: 'Bei jeder Auslenkung muss der Schwerpunkt angehoben werden – beim Loslassen kehrt der Körper von allein in die Ruhelage zurück!',
    explanation: 'Kehrt ein Körper nach einer kleinen Auslenkung selbstständig in seine Ausgangslage zurück (Schwerpunkt im tiefsten Punkt), liegt stabiles Gleichgewicht vor.'
  },
  {
    q: 'Legt man dieselbe Murmel ganz oben auf den Scheitel einer umgedrehten Schüssel, rollt sie beim kleinsten Luftzug komplett herunter. Wie heißt diese Gleichgewichtsart?',
    options: [
      'Labiles Gleichgewicht',
      'Stabiles Gleichgewicht',
      'Indifferentes Gleichgewicht',
      'Elastisches Gleichgewicht'
    ],
    correct: 0,
    hint: 'Genauso wie ein Bleistift, den man mühsam auf seiner Spitze balanciert: Die kleinste Störung lässt ihn kippen!',
    explanation: 'Im labilen Gleichgewicht liegt der Schwerpunkt am höchsten Punkt; schon die geringste Störung senkt ihn ab und entfernt den Körper dauerhaft aus der Lage.'
  },
  {
    q: 'Und in welchem Gleichgewicht befindet sich die Murmel auf einer völlig ebenen, waagerechten Tischplatte, wo sie nach leichtem Verschieben an jedem neuen Ort genauso ruhig liegen bleibt?',
    options: [
      'Indifferentes Gleichgewicht',
      'Labiles Gleichgewicht',
      'Stabiles Gleichgewicht',
      'Dynamisches Gleichgewicht'
    ],
    correct: 0,
    hint: '„Indifferent“ bedeutet „gleichgültig“: Die Höhe des Schwerpunkts ändert sich beim Rollen auf dem ebenen Tisch überhaupt nicht!',
    explanation: 'Bleibt die Höhe des Schwerpunkts bei einer Lageänderung konstant und der Körper in jeder neuen Position in Ruhe, heißt das Gleichgewicht indifferent.'
  },
  {
    q: 'Zwei identische Schraubenfedern (je D = 4 N/cm) hängen NEBENEINANDER („parallel“) an einem Balken und tragen gemeinsam ein Gewicht von F = 16 N. Um wie viel dehnen sie sich?',
    options: [
      'Um 2,0 cm',
      'Um 4,0 cm',
      'Um 8,0 cm',
      'Um 1,0 cm'
    ],
    correct: 0,
    hint: 'Zwei gleiche Federn nebeneinander teilen sich die Last von 16 N gerecht auf (jede trägt nur 8 N)!',
    explanation: 'Bei Parallelschaltung trägt jede Feder die halbe Kraft (8 N) und dehnt sich daher nur um Δs = 8 N / (4 N/cm) = 2,0 cm.'
  },
  {
    q: 'Nun hängt man dieselben zwei Federn (je D = 4 N/cm) UNTEREINANDER zu einer langen Kette („in Reihe“) zusammen und hängt unten F = 8 N an. Um wie viel verlängert sich die gesamte Kette?',
    options: [
      'Um 4,0 cm',
      'Um 2,0 cm',
      'Um 1,0 cm',
      'Um 8,0 cm'
    ],
    correct: 0,
    hint: 'In einer Kette wirkt durch BEIDE Federn die volle Zugkraft 8 N – jede einzelne dehnt sich also um 8 / 4 = 2 cm!',
    explanation: 'Bei Reihenschaltung spürt jede der beiden Federn die vollen 8 N und dehnt sich um je 2,0 cm; zusammen verlängert sich die Federkette um 2,0 cm + 2,0 cm = 4,0 cm.'
  },
  {
    q: 'Warum richtet sich ein „Stehaufmännchen“ mit halbkugelförmigem Fuß immer wieder von selbst kerzengerade auf, selbst wenn man es flach auf die Seite drückt?',
    options: [
      'Ein schweres Gewicht ganz unten im runden Fuß legt den Schwerpunkt extrem tief, sodass er beim Kippen steigt.',
      'Im oberen Kopfteil der Figur zieht eine luftdichte Kammer mit leichtem Heliumgas den Kopf senkrecht nach oben.',
      'Eine aufgezogene Uhrwerksfeder im Bauch drückt die Figur bei Bodenkontakt mechanisch wieder in den Stand.',
      'Der runde Kunststoffboden haftet an einer Seite magnetisch am Tisch und zieht die Figur in die Mitte zurück.'
    ],
    correct: 0,
    hint: 'Stabiles Gleichgewicht: Liegt der Schwerpunkt tiefer als der Kugelmittelpunkt des runden Bodens, muss er beim Umlegen nach OBEN wandern!',
    explanation: 'Durch den Bleikern im Boden hebt jedes Neigen den Schwerpunkt an; lässt man los, zieht die Gewichtskraft das Stehaufmännchen in seine tiefste Schwerpunktlage zurück.'
  },
  {
    q: 'Warum steht man in einer ruckelnden Straßenbahn mit schulterbreit geöffneten Füßen und leicht gebeugten Knien viel sicherer als mit geschlossenen Füßen und gestreckten Beinen?',
    options: [
      'Breite Fußstellung vergrößert die Standfläche und gebeugte Knie senken den Körperschwerpunkt ab.',
      'Gebeugte Knie halbieren die Körpermasse und verringern dadurch die Trägheit beim Bremsen der Bahn.',
      'Geschlossene Füße verdoppeln den Ortsfaktor g und ziehen den Oberkörper stärker zur Seite hinab.',
      'Durch breitbeiniges Stehen hebt sich die Haftreibung zwischen Schuhsohlen und Fahrzeugboden auf.'
    ],
    correct: 0,
    hint: 'Beide Grundregeln für hohe Standfestigkeit direkt am eigenen Körper angewendet!',
    explanation: 'Schulterbreiter Stand vergrößert die Unterstützungsfläche, während leicht gebeugte Knie den Schwerpunkt nach unten verlagern.'
  },
  {
    q: 'Ein leerer Einkaufswagen lässt sich mühelos um die Ecke lenken; voll beladen mit sechs Wasserkisten schiebt er vor der Kurve kräftig geradeaus weiter. Woran liegt das?',
    options: [
      'Durch die viel größere Masse wächst seine Trägheit und erfordert viel mehr Seitenkraft für die Kurve.',
      'Auf ebenem Supermarktboden zieht die Hangabtriebskraft volle Wagen grundsätzlich geradeaus nach vorn.',
      'Die vier kleinen Gummiräder blockieren ab 50 kg Beladung automatisch jede Drehbewegung der Achsen.',
      'In geschlossenen Gebäuden steigt der Ortsfaktor g mit zunehmender Einkaufsmasse im Korb stark an.'
    ],
    correct: 0,
    hint: 'Große Masse = große Trägheit = großer Widerstand gegen jede Tempo- UND jede Richtungsänderung!',
    explanation: 'Nach dem Trägheitsgesetz will der massereiche Einkaufswagen geradlinig weiterrollen; um seine Bewegungsrichtung zu ändern, braucht man eine große Seitenkraft.'
  },
  {
    q: 'Welche Zusammenfassung der Gesetze aus Welt 3 (Kräfte I) ist in allen Teilen physikalisch KORREKT?',
    options: [
      'Für elastische Federn gilt F = D · Δs; Masse m (kg) ist ortsunabhängig, Gewichtskraft F_G = m · g (N) hängt vom Ort ab.',
      'Masse m (N) sinkt auf dem Mond auf ein Sechstel, während die Gewichtskraft F_G (kg) im gesamten Weltall gleich bleibt.',
      'Nach dem Trägheitsgesetz braucht jede geradlinige Bewegung im Vakuum einen Dauerantrieb; Wechselwirkung wirkt an einem Körper.',
      'Je höher der Schwerpunkt und je kleiner die Standfläche eines Fahrzeugs ist, desto kippsicherer fährt es durch Kurven.'
    ],
    correct: 0,
    hint: 'Prüfe Hooke’sches Gesetz, Einheiten von Masse (kg) vs. Gewichtskraft (N) sowie Ortsabhängigkeit von F_G!',
    explanation: 'Alle Kernsätze aus Kräfte I stimmen überein: Hooke’sche Proportionalität F = D · Δs, unveränderliche Masse m in kg und ortsabhängige Gewichtskraft F_G = m · g in Newton.'
  }
];