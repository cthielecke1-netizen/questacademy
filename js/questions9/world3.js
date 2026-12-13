// js/questions9/world3.js
// KLASSE 9 - WELT 3: ELEKTROMAGNETISMUS I (Magnetfelder, Spulen, Lorentzkraft & Elektromotor)
// Linear gestaffelt: 1-20 Dauermagnete & Felder | 21-40 Oersted & Spule | 41-60 Lorentzkraft | 61-80 E-Motor & Technik | 81-100 Meister-Transfer

export const QUESTIONS_9_W3 = [
  // =========================================================================
  // STUFE 1 (Fragen 1 - 20): DAUERMAGNETE & MAGNETFELDER (Unterlevel 3.1)
  // =========================================================================
  {
    q: 'Welche drei chemischen Elemente sind bei Raumtemperatur ferromagnetisch (werden also kräftig von einem Magneten angezogen)?',
    options: [
      'Eisen, Kobalt und Nickel (Fe, Co, Ni)',
      'Kupfer, Silber und Gold (Cu, Ag, Au)',
      'Aluminium, Zink und Blei (Al, Zn, Pb)',
      'Magnesium, Natrium und Kalium (Mg, Na, K)'
    ],
    correct: 0,
    hint: 'Es sind genau drei klassische Metalle – Kupfer- und Aluminiummünzen gehören NICHT dazu!',
    explanation: 'Nur die drei ferromagnetischen Metalle Eisen, Kobalt und Nickel (sowie deren Legierungen) werden stark magnetisch angezogen.'
  },
  {
    q: 'Was beobachtet man, wenn man einen kräftigen Stabmagneten an einen streifenförmigen Streifen aus reinem Kupfer oder Aluminium hält?',
    options: [
      'Es tritt keine spürbare magnetische Anziehung auf, da beide nicht ferromagnetisch sind',
      'Kupfer wird vom Nordpol angezogen und vom Südpol kräftig abgestoßen',
      'Aluminium wird dauerhaft zu einem starken Permanentmagneten magnetisiert',
      'Beide Metalle haften genauso fest am Magneten wie ein eiserner Nagel'
    ],
    correct: 0,
    hint: 'Nicht jedes glänzende Metall ist magnetisch – prüfe die Liste Eisen, Kobalt, Nickel!',
    explanation: 'Kupfer und Aluminium sind nicht ferromagnetisch und haften daher nicht an einem Dauermagneten.'
  },
  {
    q: 'An welchen Stellen eines Stabmagneten ist seine magnetische Kraftwirkung auf Eisenstücke am stärksten?',
    options: [
      'An den beiden Enden des Stabmagneten, den sogenannten Magnetpolen',
      'Exakt in der geometrischen Mitte zwischen der roten und grünen Hälfte',
      'Überall entlang der gesamten Oberfläche vollkommen gleichmäßig stark',
      'Ausschließlich im tiefsten Inneren des Metalls, außen jedoch gar nicht'
    ],
    correct: 0,
    hint: 'Wenn man einen Stabmagneten in Büroklammern legt, wo hängen hinterher die dicken Büschel?',
    explanation: 'Die Bereiche stärkster Kraftwirkung heißen Pole (Nordpol und Südpol) und sitzen an den Enden des Stabmagneten.'
  },
  {
    q: 'Was besagt das grundlegende Polgesetz des Magnetismus?',
    options: [
      'Gleichnamige Pole stoßen sich ab, ungleichnamige Pole ziehen sich an',
      'Gleichnamige Pole ziehen sich an, ungleichnamige Pole stoßen sich ab',
      'Nordpole ziehen grundsätzlich an, während Südpole grundsätzlich abstoßen',
      'Zwei Magnetpole ziehen sich in jeder beliebigen Ausrichtung immer nur an'
    ],
    correct: 0,
    hint: 'Nord und Nord (oder Süd und Süd) wollen auseinander – Nord und Süd wollen zusammen!',
    explanation: 'Gleichnamige Pole (N–N, S–S) stoßen einander ab; ungleichnamige Pole (N–S) ziehen einander an.'
  },
  {
    q: 'Was entsteht, wenn ein Stabmagnet genau in der Mitte in zwei gleich große Hälften zerbricht?',
    options: [
      'Zwei kleinere vollständige Magnete, die jeweils wieder einen Nord- und einen Südpol besitzen',
      'Ein isolierter reiner Nordpol auf der einen und ein reiner Südpol auf der anderen Seite',
      'Zwei völlig unmagnetische Metallstücke, da das Magnetfeld beim Bruch entweicht',
      'Zwei Magnete, die beide ausschließlich aus Nordpolen an beiden Enden bestehen'
    ],
    correct: 0,
    hint: 'Magnetische Einzelpole (Monopole) wurden in der Natur noch nie beobachtet!',
    explanation: 'An der Bruchstelle bilden sich sofort neue Gegenpole: Jedes Bruchstück ist wieder ein vollständiger Dipol mit Nord- und Südpol.'
  },
  {
    q: 'Wie erklärt das Modell der Elementarmagnete den Unterschied zwischen einem unmagnetisierten Eisennagel und einem Dauermagneten?',
    options: [
      'Im unmagnetisierten Nagel liegen die Elementarmagnete ungeordnet durcheinander, im Magneten sind sie parallel ausgerichtet',
      'Im unmagnetisierten Nagel fehlen die Elementarmagnete noch und fließen erst später hinein',
      'Im Dauermagneten drehen sich alle Elementarmagnete mit Schallgeschwindigkeit im Kreis',
      'Im unmagnetisierten Nagel zeigen alle Elementarmagnete nach Norden, im Magneten nach Osten'
    ],
    correct: 0,
    hint: 'Die winzigen magnetischen Bezirke sind im Eisen immer schon da – entscheidend ist ihre Ordnung!',
    explanation: 'Im unmagnetisierten Eisen heben sich die regellos orientierten Elementarmagnete nach außen auf; durch Ausrichten entsteht ein Magnet.'
  },
  {
    q: 'Durch welche Behandlung verliert ein Dauermagnet seine Magnetisierung dauerhaft?',
    options: [
      'Durch starkes Erhitzen über die Curie-Temperatur oder kräftige Schläge und Erschütterungen',
      'Durch vorsichtiges Abkühlen im Gefrierschrank auf minus zwanzig Grad Celsius',
      'Durch kurzes Eintauchen in destilliertes Wasser oder Speiseöl',
      'Durch Einwickeln in ein dunkles Tuch ohne Sonnenlicht für mehrere Tage'
    ],
    correct: 0,
    hint: 'Starke Teilchenbewegung (Hitze!) bringt die geordneten Elementarmagnete wieder völlig durcheinander.',
    explanation: 'Hitze (oberhalb der Curie-Temperatur, bei Eisen 768 °C) und harte Stöße zerstören die Ausrichtung der Elementarmagnete.'
  },
  {
    q: 'Ein unmagnetischer Eisennagel haftet am Nordpol eines Magneten und zieht mit seiner unteren Spitze selbst eine weitere Büroklammer an. Wie heißt dieses Phänomen?',
    options: [
      'Magnetische Influenz (Ausrichtung der Elementarmagnete im äußeren Magnetfeld)',
      'Elektromagnetische Induktion (Erzeugung von Wechselstrom durch Bewegung)',
      'Thermische Konvektion (Wärmemitführung durch strömende Teilchen)',
      'Elektrische Polarisation eines Kunststoffisolators im Vakuum'
    ],
    correct: 0,
    hint: 'Das äußere Feld „beeinflusst“ (influenziert) die Elementarmagnete im Weicheisennagel!',
    explanation: 'Durch magnetische Influenz richten sich die Elementarmagnete im Nagel aus, sodass er im Feld selbst zum Magneten wird.'
  },
  {
    q: 'In welche Richtung zeigen magnetische Feldlinien AUSSERHALB eines Magneten per physikalischer Festlegung?',
    options: [
      'Vom Nordpol des Magneten zum Südpol des Magneten',
      'Vom Südpol des Magneten zum Nordpol des Magneten',
      'Von beiden Polen gleichzeitig senkrecht ins Weltall hinaus',
      'Immer im Uhrzeigersinn rund um die Längsachse des Stabes'
    ],
    correct: 0,
    hint: 'Sie zeigen in genau die Richtung, in die sich der Nordpol einer kleinen Test-Kompassnadel dreht!',
    explanation: 'Per Definition verlaufen magnetische Feldlinien außerhalb eines Magneten stets vom Nordpol zum Südpol.'
  },
  {
    q: 'Welche grundlegende Eigenschaft gilt für ALLE magnetischen Feldlinien ohne Ausnahme?',
    options: [
      'Sie sind stets in sich geschlossene Linien ohne Anfang und ohne Ende und schneiden sich nie',
      'Sie beginnen auf dem Nordpol und enden abrupt auf der Oberfläche des Südpols',
      'Sie kreuzen sich genau in der Mitte zwischen zwei ungleichnamigen Polen im rechten Winkel',
      'Sie existieren nur in Luft und verschwinden im luftleeren Vakuum sofort'
    ],
    correct: 0,
    hint: 'Im Inneren des Magneten laufen die Linien vom Südpol zurück zum Nordpol – und an jedem Ort kann die Feldrichtung nur eindeutig sein!',
    explanation: 'Magnetische Feldlinien sind quellenfreie, geschlossene Kurven (innen von S nach N, außen von N nach S) und kreuzen sich nie.'
  },
  {
    q: 'Woran erkennt man in einem gezeichneten Feldlinienbild auf einen Blick, wo das Magnetfeld besonders stark ist?',
    options: [
      'An der Dichte der Feldlinien: Je enger die Feldlinien beieinander liegen, desto stärker ist das Feld',
      'An der Länge der einzelnen Pfeilspitzen, die man auf die Linien malt',
      'Dort, wo besonders große leere Abstände zwischen benachbarten Linien klaffen',
      'Ausschließlich an der Farbe, in der die Feldlinien gedruckt wurden'
    ],
    correct: 0,
    hint: 'Vergleiche den Bereich direkt an den Polen mit dem Raum weit weg vom Magneten!',
    explanation: 'Die Liniendichte ist ein direktes Maß für die Feldstärke (Flussdichte B): Eng beieinander = starkes Feld.'
  },
  {
    q: 'Wann nennt man ein Magnetfeld „homogen“ (z. B. zwischen den parallelen Schenkeln eines Hufeisenmagneten)?',
    options: [
      'Wenn Stärke und Richtung überall gleich sind – die Feldlinien verlaufen dann parallel und in gleichem Abstand',
      'Wenn alle Feldlinien sternförmig von einem einzigen Punkt in alle Richtungen auseinanderlaufen',
      'Wenn sich die Richtung des Magnetfelds im Sekundentakt automatisch umkehrt',
      'Wenn das Magnetfeld nur auf Kupfer und nicht auf Eisenstücke einwirkt'
    ],
    correct: 0,
    hint: '„Homogen“ bedeutet gleichartig: Überall dieselbe Richtung (parallel) und dieselbe Stärke (gleicher Abstand)!',
    explanation: 'Im homogenen Magnetfeld sind Betrag und Richtung an jedem Punkt identisch – erkennbar an parallelen, äquidistanten Feldlinien.'
  },
  {
    q: 'Womit macht man den Verlauf magnetischer Feldlinien im Physikunterricht klassischerweise auf einer Glas- oder Acrylplatte sichtbar?',
    options: [
      'Mit feinen Eisenfeilspänen oder einem Raster aus vielen kleinen Kompassnadeln',
      'Mit feinem Kreidestaub oder trockenen Sägespänen aus Buchenholz',
      'Mit bunter Lebensmittelfarbe in einer flachen Schale voll Leitungswasser',
      'Mit kleinen Kügelchen aus Styropor, Glas oder Aluminiumfolie'
    ],
    correct: 0,
    hint: 'Die kleinen Teilchen müssen durch Influenz selbst zu winzigen Magnetnadeln werden können!',
    explanation: 'Eisenfeilspäne werden durch Influenz zu Mini-Magneten und ketten sich entlang der Feldlinien aneinander.'
  },
  {
    q: 'Warum zieht ein Stabmagnet ein unmagnetisiertes Eisenstück sowohl mit seinem Nordpol als auch nach dem Umdrehen mit seinem Südpol IMMER an?',
    options: [
      'Weil durch Influenz auf der dem Magneten zugewandten Seite des Eisens stets der passende ungleichnamige Gegenpol entsteht',
      'Weil unmagnetisiertes Eisen im Inneren ausschließlich aus magnetischen Südpolen besteht',
      'Weil das Polgesetz erst ab einer Entfernung von mehr als einem Meter gilt',
      'Weil sich das Eisenstück beim Umdrehen des Magneten blitzschnell mechanisch mitdreht'
    ],
    correct: 0,
    hint: 'Nähert sich ein Nordpol, dreht er die Südpol-Enden der Elementarmagnete im Eisen zu sich hin – nähert sich ein Südpol, die Nordpol-Enden!',
    explanation: 'Influenz erzeugt an der nahen Seite des Weicheisens immer den ungleichnamigen Pol -> es resultiert stets Anziehung.'
  },
  {
    q: 'Berühmte Fangfrage zum Erdmagnetfeld: Welcher MAGNETISCHE Pol der Erde befindet sich in der Nähe des geographischen Nordpols in der Arktis?',
    options: [
      'Ein magnetischer Südpol (denn er zieht den magnetischen Nordpol unserer Kompassnadel an!)',
      'Ein magnetischer Nordpol (denn gleichnamige Pole ziehen sich auf der Erde an)',
      'Überhaupt kein magnetischer Pol, da das Erdmagnetfeld nur am Äquator existiert',
      'Abwechselnd vormittags ein Nordpol und nachmittags ein magnetischer Südpol'
    ],
    correct: 0,
    hint: 'Der nach Norden zeigende Pol der Kompassnadel IST per Definition ein magnetischer Nordpol – und ungleichnamige Pole ziehen sich an!',
    explanation: 'Da der Nordpol der Kompassnadel nach geographisch Nord gezogen wird, liegt dort physikalisch der magnetische Südpol der Erde!'
  },
  {
    q: 'Mit welchem Material lässt sich ein empfindliches Messgerät wirksam gegen ein äußeres statisches Magnetfeld abschirmen?',
    options: [
      'Mit einem geschlossenen Gehäuse aus Weicheisen (oder speziellem Mu-Metall), das die Feldlinien um den Innenraum herumleitet',
      'Mit einer dicken Platte aus Fensterglas oder durchsichtigem Acrylglas',
      'Mit mehreren Lagen trockenem Karton, Styropor oder Buchenholz',
      'Mit einem dünnen Mantel aus reinem Gummi oder Kunststofffolie'
    ],
    correct: 0,
    hint: 'Glas, Papier, Holz und Plastik durchdringt ein Magnetfeld fast ungeschwächt – man braucht einen ferromagnetischen „Feldleiter“!',
    explanation: 'Weicheisen bündelt die magnetischen Feldlinien in seiner Gehäusewand und hält so das Innere nahezu feldfrei.'
  },
  {
    q: 'Worin unterscheidet sich „magnetisch weiches“ Reineisen von „magnetisch hartem“ Spezialstahl?',
    options: [
      'Weicheisen lässt sich leicht magnetisieren, verliert den Magnetismus ohne äußeres Feld aber sofort wieder; harter Stahl behält ihn dauerhaft',
      'Weicheisen ist biegsam wie Knetmasse, während harter Stahl überhaupt nicht magnetisierbar ist',
      'Weicheisen besitzt nur magnetische Nordpole, während harter Stahl nur Südpole ausbildet',
      'Harter Stahl schirmt Magnetfelder gar nicht ab und leitet auch keinen elektrischen Strom'
    ],
    correct: 0,
    hint: 'In Weicheisen klappen die Elementarmagnete leicht hin und her; in „hartem“ Magnetstahl bleiben sie fest eingerastet!',
    explanation: 'Magnetisch harte Werkstoffe dienen als Dauermagnete, magnetisch weiches Eisen als schaltbarer Kern in Elektromagneten.'
  },
  {
    q: 'Eine frei drehbare Kompassnadel wird neben die Längsseite (Mitte) eines waagerecht liegenden Stabmagneten gestellt (links Nordpol, rechts Südpol). Wie stellt sie sich ein?',
    options: [
      'Parallel zum Stabmagneten, wobei ihre Nordpol-Spitze nach rechts (Richtung Südpol des Stabmagneten) zeigt',
      'Parallel zum Stabmagneten, wobei ihre Nordpol-Spitze nach links (Richtung Nordpol des Stabmagneten) zeigt',
      'Exakt im rechten Winkel senkrecht auf die Mitte des Stabmagneten zeigend',
      'Sie rotiert dauerhaft im Kreis, solange der Stabmagnet auf dem Tisch liegt'
    ],
    correct: 0,
    hint: 'Außen laufen die Feldlinien im Bogen vom linken Nordpol nach rechts zum Südpol – die Nadel folgt den Feldlinien!',
    explanation: 'Neben der Stabmitte verlaufen die Feldlinien von links (N) nach rechts (S), daher zeigt die Kompass-Nordspitze nach rechts.'
  },
  {
    q: 'Zwischen zwei gegenüberliegenden Magnetpolen wölben sich alle Feldlinien in der Mitte auseinander und meiden den Zwischenraum (es entsteht ein feldfreier Sattelpunkt). Welche Pole liegen sich gegenüber?',
    options: [
      'Zwei gleichnamige Pole (also Nordpol gegenüber Nordpol oder Südpol gegenüber Südpol)',
      'Zwei ungleichnamige Pole (also ein Nordpol direkt gegenüber einem Südpol)',
      'Ein starker Magnetpol gegenüber einem unmagnetisierten Weicheisenblock',
      'Ein Magnetpol gegenüber einem hölzernen Maßstab auf dem Experimentiertisch'
    ],
    correct: 0,
    hint: 'Bei ungleichnamigen Polen verbinden die Linien beide Pole direkt – bei Abstoßung weichen sich die Feldlinien gegenseitig aus!',
    explanation: 'Treffen gleichnamige Pole aufeinander, drängen sich ihre Feldlinien seitlich weg; das Bild veranschaulicht die Abstoßung.'
  },
  {
    q: 'Wie nennt man den mittleren Bereich eines Stabmagneten zwischen Nord- und Südpol, an dem fast keine Eisenfeilspäne haften bleiben?',
    options: [
      'Indifferente (neutrale) Zone',
      'Maximale Polzone',
      'Curie-Brennzone',
      'Supraleitende Kernzone'
    ],
    correct: 0,
    hint: 'Im Inneren laufen die Feldlinien dort geschlossen durchs Metall, treten aber an der Seitenwand kaum aus!',
    explanation: 'In der Mitte des Stabmagneten (indifferente Zone) heben sich Nord- und Südpolwirkung nach außen auf.'
  },

  // =========================================================================
  // STUFE 2 (Fragen 21 - 40): OERSTED, STROMLEITER & SPULE (Unterlevel 3.2)
  // =========================================================================
  {
    q: 'Welche bahnbrechende Entdeckung machte Hans Christian Oersted im Jahr 1820 während einer Vorlesung?',
    options: [
      'Ein stromdurchflossener Draht lenkt eine Kompassnadel ab – elektrischer Strom erzeugt also ein Magnetfeld',
      'Ein ruhender Hufeisenmagnet bringt eine angeschlossene Glühlampe dauerhaft zum Leuchten',
      'Elektrische Ladungen lassen sich durch bloßes Erwärmen eines Kupferdrahts vernichten',
      'Eine Kompassnadel zeigt in der Nähe einer Batterie immer exakt senkrecht nach oben'
    ],
    correct: 0,
    hint: 'Vor 1820 hielt man Elektrizität und Magnetismus für zwei völlig getrennte Naturerscheinungen!',
    explanation: 'Oersted bewies erstmals den Elektromagnetismus: Jeder elektrische Strom (bewegte Ladung) ist von einem Magnetfeld umgeben.'
  },
  {
    q: 'Welche geometrische Form haben die magnetischen Feldlinien rund um einen langen, geraden, stromdurchflossenen Leiter?',
    options: [
      'Konzentrische Kreise in Ebenen senkrecht um den Draht herum',
      'Gerade Strahlen, die sternförmig vom Draht nach außen wegzeigen',
      'Parallele Geraden, die exakt längs neben dem Draht entlanglaufen',
      'Rechteckige Schleifen mit scharfen Ecken rund um die Batterie'
    ],
    correct: 0,
    hint: 'Ein runder Draht hat keine bevorzugte Seite – das Magnetfeld umringt ihn kreisförmig!',
    explanation: 'Einen geraden Stromleiter umgeben konzentrische, geschlossene Feldlinienkreise, die nach außen hin weiter auseinanderliegen.'
  },
  {
    q: 'Was passiert mit dem Magnetfeld um einen geraden Gleichstromleiter, wenn man Plus- und Minuspol der Spannungsquelle vertauscht?',
    options: [
      'Der Umlaufsinn der kreisförmigen magnetischen Feldlinien kehrt sich genau um',
      'Das Magnetfeld verschwindet vollständig, da Strom nur in eine Richtung magnetisch wirkt',
      'Die kreisförmigen Feldlinien verwandeln sich in gerade Linien längs zum Draht',
      'Die Richtung der Feldlinien bleibt identisch, aber das Feld wird viermal stärker'
    ],
    correct: 0,
    hint: 'Dreht sich die Stromrichtung um, schlägt auch die Kompassnadel im Oersted-Versuch zur anderen Seite aus!',
    explanation: 'Die Richtung des Magnetfelds hängt direkt von der Stromrichtung ab: Umpolen kehrt den Umlaufsinn der Feldlinien um.'
  },
  {
    q: 'Worin unterscheiden sich „technische Stromrichtung“ und „physikalische Elektronenstromrichtung“ in einem metallischen Draht?',
    options: [
      'Die technische Stromrichtung verläuft von Plus nach Minus, die Elektronen bewegen sich tatsächlich von Minus nach Plus',
      'Beide verlaufen in Metallen immer identisch vom Pluspol zum Minuspol der Quelle',
      'Die Elektronen fliegen von Plus nach Minus, die technische Stromrichtung zeigt von Minus nach Plus',
      'Technische Stromrichtung gilt nur bei Wechselstrom, Elektronenbewegung nur bei Batterien'
    ],
    correct: 0,
    hint: 'Negativ geladene Elektronen werden vom Minuspol abgestoßen und vom Pluspol angezogen!',
    explanation: 'Historisch legte man die technische Stromrichtung von + nach − fest; die freien Elektronen driften real von − nach +.'
  },
  {
    q: 'Wie wendet man die „Linke-Faust-Regel“ (Umfassungsregel für die Elektronenbewegung von Minus nach Plus) an einem geraden Draht an?',
    options: [
      'Der abgespreizte linke Daumen zeigt in Bewegungsrichtung der Elektronen, die gekrümmten Finger zeigen den Umlaufsinn der Feldlinien',
      'Der linke Daumen zeigt zum magnetischen Nordpol der Erde, die Finger zeigen zum Pluspol',
      'Die gekrümmten Finger zeigen längs am Draht entlang, der Daumen zeigt im Kreis herum',
      'Man nutzt die linke Faust ausschließlich für die technische Stromrichtung von Plus nach Minus'
    ],
    correct: 0,
    hint: 'Merksatz: Links = Elektronen (− nach +), Rechts = Technische Stromrichtung (+ nach −). Daumen = Draht, Finger = Feldlinienkreise!',
    explanation: 'Umfasst man den Leiter in Gedanken mit links (Daumen = Elektronenfluss), geben die gekrümmten Finger die Magnetfeldrichtung an.'
  },
  {
    q: 'Ein senkrechter Draht führt technischen Strom (von Plus nach Minus) geradewegs nach OBEN zur Zimmerdecke. Wie verlaufen die magnetischen Feldlinien, wenn man von oben auf den Draht blickt?',
    options: [
      'Gegen den Uhrzeigersinn um den Draht herum (Rechte-Faust-Regel: rechter Daumen nach oben)',
      'Im Uhrzeigersinn um den Draht herum (Linker Daumen zeigt nach oben)',
      'Geradlinig von Norden nach Süden quer durch den Draht hindurch',
      'Spiralig von der Decke senkrecht nach unten zum Fußboden'
    ],
    correct: 0,
    hint: 'Technische Stromrichtung -> RECHTE Hand! Strecke den rechten Daumen nach oben und schau von oben auf deine gekrümmten Finger!',
    explanation: 'Rechter Daumen nach oben (technischer Strom): Von oben betrachtet krümmen sich die Finger der rechten Hand gegen den Uhrzeigersinn.'
  },
  {
    q: 'Warum erzeugt eine eng gewickelte Spule bei gleicher Stromstärke ein viel stärkeres Magnetfeld als ein einzelner gerader Draht?',
    options: [
      'Weil sich die Magnetfelder aller einzelnen Drahtwindungen im Inneren gleichsinnig überlagern und addieren',
      'Weil der elektrische Strom in einer Kurve automatisch zehnmal schneller fließt als geradeaus',
      'Weil die Kunststoffisolierung des Spulendrahts selbst ferromagnetisch wird',
      'Weil in einer Spule der elektrische Widerstand des Kupfers vollständig auf null fällt'
    ],
    correct: 0,
    hint: 'Jede einzelne Windung liefert ihr eigenes Magnetfeld in dieselbe Achsenrichtung!',
    explanation: 'Durch das Aufwickeln addieren sich die Teilfelder der N Windungen zu einem kräftigen Gesamtfeld.'
  },
  {
    q: 'Mit welchem bekannten Magnetfeld stimmt das äußere Feldlinienbild einer langen, stromdurchflossenen Zylinderspule nahezu perfekt überein?',
    options: [
      'Mit dem Magnetfeld eines geraden Stabmagneten (mit einem Nordpol an einem und einem Südpol am anderen Ende)',
      'Mit dem homogenen Feld zwischen zwei entgegengesetzt geladenen Kondensatorplatten',
      'Mit einem völlig feldfreien Raum, weil eine Spule außen gar kein Feld besitzt',
      'Mit einem Magneten, der an beiden Enden gleichzeitig einen magnetischen Nordpol hat'
    ],
    correct: 0,
    hint: 'Auch die Spule hat an einer Stirnseite austretende Feldlinien (Nordpol) und an der anderen eintretende (Südpol)!',
    explanation: 'Außen gleicht das Feld einer stromdurchflossenen Spule dem eines Stabmagneten; im Spuleninneren ist es nahezu homogen!'
  },
  {
    q: 'Wie verläuft das Magnetfeld im INNEREN einer langen, dicht gewickelten, stromdurchflossenen Spule?',
    options: [
      'Nahezu homogen: Die Feldlinien verlaufen parallel zur Spulenachse vom Südpol-Ende zum Nordpol-Ende',
      'Es ist im gesamten Innenraum exakt null, weil die Spulenwand das Feld abschirmt',
      'Die Feldlinien stehen im Inneren senkrecht zur Spulenachse und zeigen nach außen durch die Drähte',
      'Die Feldlinien laufen im Inneren vom Nordpol-Ende zum Südpol-Ende und hören dort auf'
    ],
    correct: 0,
    hint: 'Denke daran: Geschlossene Feldlinien treten am Nordpol AUS und müssen innen vom Südpol zurück zum Nordpol laufen!',
    explanation: 'Im Inneren einer schlanken Spule herrscht ein starkes, homogenes Magnetfeld parallel zur Achse (innen von S nach N gerichtet).'
  },
  {
    q: 'Durch welche drei Maßnahmen lässt sich das Magnetfeld einer Elektromagnet-Spule gezielt verstärken?',
    options: [
      'Stromstärke I erhöhen, Windungszahl N vergrößern (bei gleicher Länge) und einen Weicheisenkern einschieben',
      'Stromstärke I verringern, Spule lang auseinanderziehen und einen Holzkern einschieben',
      'Einen dicken Kern aus Kupfer oder Glas einschieben und die Spannung halbieren',
      'Weniger Windungen wickeln und die Spule über die Curie-Temperatur erhitzen'
    ],
    correct: 0,
    hint: 'Es gilt B ~ I · (N / l) – und ein ferromagnetischer Kern vervielfacht das Feld durch Influenz!',
    explanation: 'Mehr Strom I, mehr Windungen pro Länge (N/l) und ein Weicheisenkern steigern die magnetische Flussdichte enorm.'
  },
  {
    q: 'Warum verwendet man für den Kern eines Lasthebemagneten auf dem Schrottplatz unbedingt WEICHEISEN und keinen magnetisch harten Stahl?',
    options: [
      'Damit der Kern beim Abschalten des Stroms sofort seine Magnetisierung verliert und der Eisenschrott wieder abfällt',
      'Weil harter Stahl im Magnetfeld der Spule überhaupt nicht magnetisiert werden kann',
      'Weil Weicheisen viel leichter als Aluminium ist und der Kran dadurch Energie spart',
      'Weil harter Stahl schon bei kleinen Strömen flüssig wird und aus der Spule tropft'
    ],
    correct: 0,
    hint: 'Stell dir vor, der Kranfahrer schaltet oben über dem LKW den Strom aus – und ein Stahlkern bliebe dauerhaft ein Dauermagnet!',
    explanation: 'Nur Weicheisen verliert nach dem Ausschalten des Spulenstroms sofort seine Ausrichtung und gibt die Last frei.'
  },
  {
    q: 'Welche drei entscheidenden Vorteile hat ein Elektromagnet gegenüber einem gewöhnlichen Dauermagneten?',
    options: [
      'Er ist ein- und ausschaltbar, seine Stärke ist über den Strom regelbar und seine Pole lassen sich umpolen',
      'Er benötigt keinerlei elektrische Energiequelle, wird niemals warm und hat nur einen einzigen Pol',
      'Er zieht neben Eisen auch Holz, Glas, Kunststoff und Aluminium kräftig an',
      'Sein Magnetfeld breitet sich schneller als das Licht aus und lässt sich nicht abschirmen'
    ],
    correct: 0,
    hint: 'Was kannst du am Netzgerät der Spule alles verstellen (Schalter, Drehregler, Stecker tauschen)?',
    explanation: 'Schaltbarkeit, stufenlose Regelbarkeit über I und Polwechsel durch Stromumkehr machen Elektromagnete technisch unverzichtbar.'
  },
  {
    q: 'Wie bestimmt man mit der Faustregel für Spulen (Rechte Hand für technische Stromrichtung + nach −), an welchem Spulenende der Nordpol liegt?',
    options: [
      'Krümme die Finger der rechten Hand in technischer Stromrichtung um die Windungen – der abgespreizte Daumen zeigt dann zum Nordpol der Spule',
      'Zeige mit dem rechten Daumen in Drahtrichtung – die Fingerspitzen zeigen dann auf den Südpol der Spule',
      'Der Nordpol liegt bei jeder Spule unabhängig von der Wickelrichtung immer auf der linken Seite',
      'Der Nordpol liegt immer an dem Drahtende, das mit dem Minuspol der Batterie verbunden ist'
    ],
    correct: 0,
    hint: 'Bei der Spule rollen sich die Finger mit den runden Windungen mit – und der gerade Daumen zeigt längs der Achse zum Nordpol!',
    explanation: 'Folgen die Finger der rechten Hand dem technischen Strom durch die Windungen (bzw. linke Hand den Elektronen), weist der Daumen zum Nordpol.'
  },
  {
    q: 'Welchen Zweck erfüllt ein elektromagnetisches Relais z. B. im Kraftfahrzeug oder in einer Industrieanlage?',
    options: [
      'Mit einem kleinen, ungefährlichen Steuerstromkreis schaltet ein Elektromagnet mechanisch Kontakte für einen großen Arbeitsstromkreis',
      'Es wandelt Gleichspannung direkt in eine zehnmal höhere Wechselspannung um',
      'Es speichert elektrische Energie über mehrere Wochen wie ein Akkumulator',
      'Es kühlt heiße Kupferleitungen durch ein rotierendes Magnetfeld ab'
    ],
    correct: 0,
    hint: 'Der dünne Taster am Armaturenbrett muss nicht selbst 100 Ampere Anlasserstrom aushalten!',
    explanation: 'Im Relais zieht eine Steuerspule bei kleinem Strom einen Eisenanker an und schließt (galvanisch getrennt) einen Starkstromschalter.'
  },
  {
    q: 'Wie schützt der Elektromagnet im Sicherungsautomaten (Leitungsschutzschalter) im heimischen Sicherungskasten vor einem gefährlichen Kurzschluss?',
    options: [
      'Beim plötzlichen extrem hohen Kurzschlussstrom reißt der Elektromagnet blitzschnell einen Anker an und trennt den Stromkreis in Millisekunden',
      'Der Elektromagnet saugt die überschüssigen Elektronen dauerhaft in seinen Eisenkern auf',
      'Bei zu wenig Strom schmilzt der Elektromagnet durch und muss neu gekauft werden',
      'Er polt die Netzspannung um, sodass der Kurzschlussstrom rückwärts ins Kraftwerk fließt'
    ],
    correct: 0,
    hint: 'Moderne Sicherungsautomaten haben zwei Auslöser: Bimetall (langsam bei Überlast) und Elektromagnet (sofort bei Kurzschluss)!',
    explanation: 'Steigt I bei einem Kurzschluss schlagartig stark an, überschreitet die Magnetkraft der Spule die Auslöseschwelle und schaltet sofort ab.'
  },
  {
    q: 'Welches Formelzeichen und welche SI-Einheit hat die „magnetische Flussdichte“ (Stärke eines Magnetfelds)?',
    options: [
      'Formelzeichen B und Einheit Tesla (1 T)',
      'Formelzeichen M und Einheit Weber (1 Wb)',
      'Formelzeichen F und Einheit Newton (1 N)',
      'Formelzeichen U und Einheit Volt (1 V)'
    ],
    correct: 0,
    hint: 'Die Einheit ist nach dem berühmten Erfinder und Elektro-Pionier Nikola Tesla benannt!',
    explanation: 'Die magnetische Flussdichte trägt das Symbol B und wird in Tesla (T) gemessen.'
  },
  {
    q: 'Welche Größenordnung in Tesla haben das Erdmagnetfeld in Deutschland und ein moderner MRT-Kernspintomograph im Krankenhaus?',
    options: [
      'Erdmagnetfeld rund 0,00005 T (50 Mikrotesla), MRT-Röhre rund 1,5 bis 3 T',
      'Erdmagnetfeld rund 50 T, MRT-Röhre rund 0,001 T',
      'Beide sind etwa gleich stark und liegen bei genau 100 Tesla',
      'Erdmagnetfeld rund 1 T, MRT-Röhre rund 1.000.000 T'
    ],
    correct: 0,
    hint: '1 Tesla ist bereits ein sehr starkes technisches Magnetfeld – das Erdmagnetfeld ist dagegen winzig schwach!',
    explanation: 'Das Erdmagnetfeld beträgt in Mitteleuropa knapp 50 µT (5 · 10⁻⁵ T); ein MRT erzeugt das 30.000- bis 60.000-Fache davon!'
  },
  {
    q: 'Durch ein normales zweiadriges Haushalts-Stromkabel fließen 10 A zum Wasserkocher hin und im Nachbardraht direkt daneben 10 A wieder zurück. Warum schlägt ein Kompass neben dem Kabel kaum aus?',
    options: [
      'Weil Hin- und Rückleiter entgegengesetzt gerichtete Magnetfelder erzeugen, die sich nach außen gegenseitig fast vollständig aufheben',
      'Weil die dünne PVC-Ummantelung des Kabels jedes Magnetfeld zu 100 % magnetisch abschirmt',
      'Weil nur Batteriestrom ein Magnetfeld erzeugt, Netzstrom aus der Steckdose jedoch grundsätzlich keines',
      'Weil 10 Ampere viel zu wenig Strom für ein messbares Magnetfeld um einen einzelnen Draht sind'
    ],
    correct: 0,
    hint: 'Zwei Drähte direkt nebeneinander, gleicher Strombetrag, aber genau entgegengesetzte Richtung!',
    explanation: 'Entgegengesetzte Ströme in eng benachbarten Leitern erzeugen entgegengesetzte Magnetfelder, die sich außerhalb kompensieren.'
  },
  {
    q: 'Man zieht eine elastische Drahtspule (mit fester Windungszahl N = 100 und konstantem Strom I = 2 A) auf die doppelte Baulänge auseinander. Was geschieht mit dem Magnetfeld im Spuleninneren?',
    options: [
      'Die Flussdichte B im Inneren halbiert sich etwa, weil nun halb so viele Windungen pro Zentimeter Länge zusammenwirken',
      'Die Flussdichte B verdoppelt sich, weil die Spule jetzt doppelt so viel Raum einnimmt',
      'Die Flussdichte B bleibt exakt unverändert, da N und I gleich geblieben sind',
      'Nord- und Südpol der Spule vertauschen durch das Auseinanderziehen ihre Seiten'
    ],
    correct: 0,
    hint: 'Für lange Spulen kommt es auf die Windungsdichte N / l an – doppelte Länge l halbiert N / l!',
    explanation: 'Wegen B ~ I · (N / l) sinkt die magnetische Flussdichte bei doppelter Spulenlänge l auf die Hälfte.'
  },
  {
    q: 'Wie funktioniert eine klassische elektromagnetische Türklingel (Wagnerscher Hammer) mit Gleichstrom?',
    options: [
      'Der Elektromagnet zieht den Klöppel gegen die Glocke und öffnet dabei selbst seinen Kontakt, worauf eine Feder ihn zurückzieht und das Spiel von vorn beginnt',
      'Ein Dauermagnet schmilzt beim Drücken des Klingelknopfes und tropft auf die Metallglocke',
      'Der Klöppel wird abwechselnd vom Pluspol elektrisch geladen und von der Glocke abgestoßen',
      'Die Spule dreht sich wie ein Propeller mit 3.000 Umdrehungen pro Minute um die Glocke'
    ],
    correct: 0,
    hint: 'Selbstunterbrecher-Prinzip: Anziehen -> Schlag auf Glocke + Stromkreis unterbrechen -> Loslassen durch Feder -> Stromkreis schließt wieder!',
    explanation: 'Durch den Selbstunterbrecher-Kontakt schaltet sich der Elektromagnet im schnellen Takt selbst aus und ein, sodass der Klöppel rasselt.'
  },

  // =========================================================================
  // STUFE 3 (Fragen 41 - 60): LORENTZKRAFT & DREI-FINGER-REGEL (3.3)
  // =========================================================================
  {
    q: 'Was beobachtet man beim klassischen Leiterschaukel-Versuch, sobald man den Strom durch das frei hängende Leiterstück zwischen den Schenkeln eines Hufeisenmagneten einschaltet?',
    options: [
      'Das Leiterstück wird kräftig seitlich aus dem Hufeisenmagneten heraus- bzw. in ihn hineingedrückt',
      'Das Leiterstück bleibt völlig ruhig hängen und kühlt sich um mehrere Grad ab',
      'Das Leiterstück wird immer direkt an den Nordpol des Hufeisenmagneten gezogen und klebt dort fest',
      'Der Hufeisenmagnet verliert durch den Strom im Kupferbügel sofort seinen Magnetismus'
    ],
    correct: 0,
    hint: 'Kupfer ist unmagnetisch – erst wenn Strom fließt, greift das äußere Magnetfeld seitlich am Stromleiter an!',
    explanation: 'Im Magnetfeld wirkt auf den stromdurchflossenen Leiter eine Kraft senkrecht zum Feld und senkrecht zum Draht (Leiterschaukel-Ausschlag).'
  },
  {
    q: 'Wie heißt die Kraft, die ein Magnetfeld auf bewegte elektrische Ladungen bzw. auf stromdurchflossene Leiter ausübt?',
    options: [
      'Lorentzkraft',
      'Coulombkraft',
      'Zentrifugalkraft',
      'Adhäsionskraft'
    ],
    correct: 0,
    hint: 'Benannt nach dem niederländischen Physik-Nobelpreisträger Hendrik Antoon Lorentz!',
    explanation: 'Die magnetische Kraft auf bewegte Ladungsträger heißt Lorentzkraft F_L.'
  },
  {
    q: 'Unter welcher Ausrichtung eines stromdurchflossenen geraden Drahtes im homogenen Magnetfeld ist die Lorentzkraft exakt NULL?',
    options: [
      'Wenn der Draht exakt parallel (oder antiparallel) zu den magnetischen Feldlinien verläuft',
      'Wenn der Draht exakt im rechten Winkel (90°) zu den magnetischen Feldlinien steht',
      'Wenn der Draht waagerecht liegt und die Feldlinien senkrecht von oben nach unten verlaufen',
      'Niemals – auf jeden stromdurchflossenen Draht im Magnetfeld wirkt immer dieselbe Kraft'
    ],
    correct: 0,
    hint: 'Fliegen Ladungen genau IN Richtung (oder genau entgegen) der Feldlinien, spüren sie keinerlei magnetische Ablenkung!',
    explanation: 'Verläuft die Bewegungsrichtung der Ladungen parallel zu den Feldlinien (Winkel 0° oder 180°), ist die Lorentzkraft null.'
  },
  {
    q: 'Unter welchem Winkel zwischen Stromrichtung und Magnetfeldlinien erreicht die Lorentzkraft ihren maximalen Wert?',
    options: [
      'Bei einem rechten Winkel von 90° (Stromrichtung senkrecht zu den Feldlinien)',
      'Bei einem Winkel von 0° (Stromrichtung genau entlang der Feldlinien)',
      'Bei einem Winkel von 180° (Stromrichtung genau entgegen den Feldlinien)',
      'Bei einem spitzen Winkel von genau 30° zu den Magnetpolen'
    ],
    correct: 0,
    hint: 'In der Drei-Finger-Regel spreizt man Daumen und Zeigefinger genau senkrecht zueinander ab!',
    explanation: 'Die Lorentzkraft ist maximal, wenn Ladungsbewegung und Magnetfeldlinien senkrecht (90°) aufeinander stehen.'
  },
  {
    q: 'Bei der Leiterschaukel schlägt der Bügel beim Einschalten nach vorne aus dem Hufeisenmagneten heraus. Was passiert, wenn man GLEICHZEITIG die Batterie umpolt UND den Hufeisenmagneten auf den Kopf dreht (N und S tauscht)?',
    options: [
      'Der Bügel schlägt wieder genau wie vorher nach vorne aus (zwei Umkehrungen heben sich gegenseitig auf!)',
      'Der Bügel schlägt jetzt in die entgegengesetzte Richtung nach hinten in den Magneten hinein aus',
      'Der Bügel bewegt sich überhaupt nicht mehr, weil sich Strom und Feld gegenseitig auslöschen',
      'Der Bügel springt jetzt senkrecht nach oben gegen den oberen Magnetschenkel'
    ],
    correct: 0,
    hint: 'Strom umpolen dreht die Kraft einmal um – Magnet umdrehen dreht sie ein zweites Mal zurück!',
    explanation: 'Kehrt man sowohl die Stromrichtung als auch die Magnetfeldrichtung um, bleibt die Richtung der Lorentzkraft unverändert!'
  },
  {
    q: 'Welche Hand muss man bei der Drei-Finger-Regel (UVW-Regel: Ursache, Vermittlung, Wirkung) jeweils benutzen?',
    options: [
      'Die LINKE Hand für die Elektronenbewegung (Minus nach Plus), die RECHTE Hand für die technische Stromrichtung (Plus nach Minus)',
      'Die RECHTE Hand für negativ geladene Elektronen, die LINKE Hand für positiv geladene Protonen',
      'Für beide Stromrichtungen darf man beliebig entweder die linke oder die rechte Hand wählen',
      'Man benutzt immer beide Hände gleichzeitig, eine für den Nordpol und eine für den Südpol'
    ],
    correct: 0,
    hint: 'Merkhilfe: „Links = eLektronen (− nach +)“, „Rechts = technische StromRichtung (+ nach −) / positive Ladungen“!',
    explanation: 'Negative Ladungen (Elektronenfluss): Linke-Hand-Regel. Positive Ladungen bzw. technische Stromrichtung: Rechte-Hand-Regel.'
  },
  {
    q: 'Wofür stehen Daumen, Zeigefinger und Mittelfinger in der UVW-Drei-Finger-Regel der Reihe nach?',
    options: [
      'Daumen = Ursache (Ladungs-/Stromrichtung), Zeigefinger = Vermittlung (Magnetfeld N → S), Mittelfinger = Wirkung (Lorentzkraft F_L)',
      'Daumen = Magnetfeld (N → S), Zeigefinger = Lorentzkraft F_L, Mittelfinger = Stromrichtung',
      'Daumen = Lorentzkraft F_L, Zeigefinger = Spannung U, Mittelfinger = elektrischer Widerstand R',
      'Daumen = Nordpol, Zeigefinger = Südpol, Mittelfinger = Erdmittelpunkt'
    ],
    correct: 0,
    hint: 'Zähle an der Hand von oben durch: 1. Finger (Daumen) = U(rsache), 2. Finger (Zeigefinger) = V(ermittlung/Feld), 3. Finger (Mittelfinger) = W(irkung/Kraft)!',
    explanation: 'U-V-W: Daumen in Bewegungs-/Stromrichtung, Zeigefinger in Feldlinienrichtung (N nach S) -> Mittelfinger zeigt die Lorentzkraft F_L.'
  },
  {
    q: 'Was bedeuten in physikalischen Elektromagnetismus-Skizzen die Pfeilsymbole „Kreis mit Punkt“ (⊙) und „Kreis mit Kreuz“ (⊗)?',
    options: [
      '⊙ zeigt aus der Zeichenebene heraus auf den Betrachter zu (Pfeilspitze), ⊗ zeigt senkrecht in die Zeichenebene hinein (Pfeilfedern)',
      '⊙ steht für einen magnetischen Nordpol, ⊗ steht für einen magnetischen Südpol',
      '⊙ bedeutet eine eingeschaltete Glühlampe, ⊗ bedeutet eine durchgebrannte Sicherung',
      '⊙ zeigt nach links zum Minuspol, ⊗ zeigt nach rechts zum Pluspol der Batterie'
    ],
    correct: 0,
    hint: 'Stell dir einen Bogenschützen-Pfeil vor: Fliegt er auf dich zu, siehst du vorne den spitzen Punkt (⊙); fliegt er von dir weg, hinten das Federkreuz (⊗)!',
    explanation: '⊙ = Vektor zeigt senkrecht aus der Bildebene heraus; ⊗ = Vektor zeigt senkrecht in die Bildebene hinein.'
  },
  {
    q: 'Ein gerader Draht zeigt aus dem Bildschirm direkt auf dich zu (technische Stromrichtung ⊙ auf dich zu). Das Magnetfeld verläuft senkrecht von oben nach unten (N oben, S unten). Wohin wirkt die Lorentzkraft?',
    options: [
      'Waagerecht nach RECHTS',
      'Waagerecht nach LINKS',
      'Senkrecht nach OBEN',
      'Senkrecht nach UNTEN'
    ],
    correct: 0,
    hint: 'Technische Stromrichtung -> RECHTE Hand! Rechter Daumen zeigt zu deiner Nase, rechter Zeigefinger nach unten zum Boden -> wohin zeigt der Mittelfinger?',
    explanation: 'Rechte-Hand-Regel: Daumen zum Betrachter, Zeigefinger nach unten -> der abgespreizte Mittelfinger weist nach rechts!'
  },
  {
    q: 'Ein Elektronenstrahl fliegt im Vakuum waagerecht von links nach rechts. Ein homogenes Magnetfeld zeigt senkrecht IN den Bildschirm hinein (⊗). In welche Richtung werden die Elektronen abgelenkt?',
    options: [
      'Senkrecht nach UNTEN',
      'Senkrecht nach OBEN',
      'Auf den Betrachter ZU (aus dem Bildschirm heraus)',
      'Überhaupt nicht, sie fliegen ungekrümmt geradeaus'
    ],
    correct: 0,
    hint: 'Elektronen -> LINKE Hand! Linker Daumen nach rechts, linker Zeigefinger nach vorn in den Bildschirm hinein -> drehe die Handfläche so, dass der Mittelfinger frei absteht!',
    explanation: 'Linke-Hand-Regel für Elektronen: Daumen nach rechts, Zeigefinger in die Bildebene hinein -> Mittelfinger zeigt senkrecht nach unten!'
  },
  {
    q: 'Mit welcher Formel berechnet man den Betrag der Lorentzkraft F_L auf einen geraden Leiter der Länge l, der senkrecht (90°) zu einem Magnetfeld B vom Strom I durchflossen wird?',
    options: [
      'F_L = B · I · l',
      'F_L = B / (I · l)',
      'F_L = (I · l) / B',
      'F_L = ½ · B · I² · l'
    ],
    correct: 0,
    hint: 'Die Kraft wächst proportional mit dem Magnetfeld B, mit der Stromstärke I und mit der Leiterlänge l im Feld!',
    explanation: 'Steht der Leiter senkrecht zum homogenen Magnetfeld, gilt F_L = B · I · l (daher auch 1 Tesla = 1 N / (A · m)).'
  },
  {
    q: 'Ein 10 cm (= 0,10 m) langes Leiterstück hängt senkrecht in einem Magnetfeld von B = 0,20 T und wird von I = 5,0 A durchflossen. Wie groß ist die Lorentzkraft auf das Leiterstück?',
    options: [
      '0,10 N',
      '10,0 N',
      '1,00 N',
      '0,04 N'
    ],
    correct: 0,
    hint: 'Setze in F_L = B · I · l ein (achte auf Meter: 10 cm = 0,10 m): 0,20 · 5,0 · 0,10!',
    explanation: 'F_L = 0,20 T · 5,0 A · 0,10 m = 1,0 · 0,10 N = 0,10 N.'
  },
  {
    q: 'Ein einzelnes Elektron liegt völlig RUHEND (Geschwindigkeit v = 0) mitten zwischen den Polen eines extrem starken Hufeisenmagneten. Welche Lorentzkraft wirkt auf dieses ruhende Elektron?',
    options: [
      'Exakt null Newton (denn ein Magnetfeld übt nur auf BEWEGTE Ladungen eine Lorentzkraft aus!)',
      'Es wird mit maximaler Kraft direkt in den Nordpol des Hufeisenmagneten gezogen',
      'Es wird wegen seiner negativen Ladung sofort an den Südpol geschleudert',
      'Es beginnt von selbst auf einer immer schnelleren Kreisbahn zu rotieren'
    ],
    correct: 0,
    hint: 'Ohne Bewegung kein Strom! Was passiert an der Leiterschaukel, solange der Schalter offen ist (v = 0)?',
    explanation: 'Für v = 0 ist F_L = q · v · B = 0: Ruhende elektrische Ladungen erfahren im statischen Magnetfeld keinerlei Kraft!'
  },
  {
    q: 'Ein schneller Strahl aus elektrisch neutralen Neutronen (Ladung q = 0) schießt senkrecht durch ein starkes Magnetfeld. Wie verläuft seine Bahn?',
    options: [
      'Er fliegt völlig unabgelenkt geradlinig hindurch, da ungeladene Teilchen keine Lorentzkraft erfahren',
      'Er wird auf eine enge Kreisbahn gezwungen, weil Neutronen eine große Masse besitzen',
      'Er wird genau entgegengesetzt zu einem Elektronenstrahl nach oben abgelenkt',
      'Er wird vom Magnetfeld bis zum völligen Stillstand abgebremst'
    ],
    correct: 0,
    hint: 'Die Lorentzkraft greift nur an elektrischen Ladungen an – ein Neutron ist elektrisch neutral (q = 0)!',
    explanation: 'Ohne elektrische Ladung (q = 0) wirkt keine Lorentzkraft; die Neutronen durchqueren das Magnetfeld geradlinig.'
  },
  {
    q: 'Warum bewegen sich Elektronen im Fadenstrahlrohr auf einer geschlossenen KREISBAHN, wenn sie senkrecht in ein homogenes Magnetfeld eingeschossen werden?',
    options: [
      'Weil die Lorentzkraft in jedem Bahnpunkt stets senkrecht zur momentanen Geschwindigkeit wirkt und so als konstante Zentripetalkraft zum Kreismittelpunkt zeigt',
      'Weil die runde Glaskugel des Fadenstrahlrohrs die Elektronen mechanisch an der Glaswand entlangführt',
      'Weil die magnetischen Feldlinien im Fadenstrahlrohr selbst kreisförmig gebogen sind',
      'Weil die Elektronen im Magnetfeld immer schneller werden und sich dadurch einrollen'
    ],
    correct: 0,
    hint: 'Überlege mit der Drei-Finger-Regel: Dreht sich der Daumen (v) ein Stückchen, dreht sich der Mittelfinger (F_L) immer im 90°-Winkel mit nach innen!',
    explanation: 'Da F_L stets senkrecht auf v steht, wirkt sie als reine Zentripetalkraft und krümmt die Bahn bei konstantem Tempo zu einem Kreis.'
  },
  {
    q: 'Ändert ein reines, zeitlich konstantes Magnetfeld den GeschwindigkeitsBETRAG (und damit die kinetische Energie) eines frei durchfliegenden Elektrons?',
    options: [
      'Nein – das Magnetfeld ändert ausschließlich die Flugrichtung, der Geschwindigkeitsbetrag bleibt konstant',
      'Ja – das Elektron wird auf jeder Runde im Magnetfeld doppelt so schnell wie zuvor',
      'Ja – das Magnetfeld bremst das Elektron auch im perfekten Vakuum rasch auf null ab',
      'Das hängt davon ab, ob man den Nordpol links oder rechts vom Elektronenstrahl aufstellt'
    ],
    correct: 0,
    hint: 'Eine Kraft, die immer exakt im 90°-Winkel quer zur Bewegung zieht, schiebt weder von hinten an noch bremst sie von vorn!',
    explanation: 'Da F_L stets senkrecht auf v steht, verrichtet das Magnetfeld keine Arbeit am Teilchen: Die Bewegungsenergie bleibt konstant.'
  },
  {
    q: 'Zwei lange, flexible Kupferdrähte hängen dicht parallel nebeneinander. Schickt man durch BEIDE Drähte einen kräftigen Strom in GLEICHER Richtung (z. B. beide nach unten), was beobachtet man?',
    options: [
      'Die beiden Drähte ziehen sich gegenseitig an',
      'Die beiden Drähte stoßen sich kräftig voneinander ab',
      'Beide Drähte wickeln sich sofort im rechten Winkel umeinander',
      'Es passiert gar nichts, da Kupferdrähte niemals Kräfte aufeinander ausüben'
    ],
    correct: 0,
    hint: 'Draht 1 erzeugt am Ort von Draht 2 ein Magnetfeld – prüft man mit Faust- und Drei-Finger-Regel die Lorentzkraft auf Draht 2, zeigt sie genau zu Draht 1!',
    explanation: 'Parallele Leiter mit gleichgerichteten Strömen ziehen einander an; bei entgegengesetzten Strömen stoßen sie einander ab!'
  },
  {
    q: 'Wie entstehen die Polarlichter (Aurora borealis) hoch oben in der Erdatmosphäre?',
    options: [
      'Das Erdmagnetfeld lenkt schnelle geladene Teilchen des Sonnenwinds per Lorentzkraft zu den Polarregionen ab, wo sie Luftteilchen zum Leuchten anregen',
      'Das Sonnenlicht wird am weißen Polareis gespiegelt und färbt sich dabei grün und violett',
      'Im Erdinneren brennen unter den Polen elektrische Blitze durch die Eisschicht hindurch',
      'Die Ozonschicht reflektiert die Radiowellen der großen Städte zurück zum Nordpol'
    ],
    correct: 0,
    hint: 'Sonnenwind besteht aus schnellen Protonen und Elektronen – das Erdmagnetfeld wirkt als Schutzschild und Trichter zu den Polen!',
    explanation: 'Die Lorentzkraft schützt die Erde vor dem direkten Sonnenwind und leitet geladene Teilchen entlang der Feldlinien in die polare Hochatmosphäre.'
  },
  {
    q: 'In älteren Fernsehern und Oszilloskopen arbeitete eine Braunsche Röhre mit einem Elektronenstrahl. Wie ließ sich der Leuchtpunkt dort blitzschnell über den gesamten Bildschirm steuern?',
    options: [
      'Durch magnetische Ablenkspulen (Lorentzkraft) oder elektrische Ablenkplatten rund um den Röhrenhals',
      'Durch winzige Motoren, die die Elektronenkanone tausendmal pro Sekunde mechanisch schwenkten',
      'Durch bewegliche Glasspiegel und Prismen im Inneren der Vakuumröhre',
      'Durch Erwärmen und Abkühlen verschiedener Stellen der vorderen Mattscheibe'
    ],
    correct: 0,
    hint: 'Elektronen haben eine winzige Masse und reagieren praktisch trägheitslos auf Magnet- und Elektrofelder!',
    explanation: 'Äußere Ablenkspulen erzeugten steuerbare Magnetfelder, deren Lorentzkraft den Elektronenstrahl Zeile für Zeile über den Schirm lenkte.'
  },
  {
    q: 'Carolin bringt die Drei-Finger-Regel auf den Punkt: Warum liefern Linke-Hand-Regel (mit Elektronenfluss) und Rechte-Hand-Regel (mit technischer Stromrichtung) am selben Draht garantiert dieselbe Kraftrichtung?',
    options: [
      'Weil die rechte Hand das Spiegelbild der linken Hand ist und gleichzeitig die technische Stromrichtung genau umgekehrt zum Elektronenfluss definiert ist',
      'Weil die Lorentzkraft unabhängig von der Ladungsart immer in dieselbe Himmelsrichtung zeigt',
      'Weil man bei der rechten Hand Zeigefinger und Mittelfinger heimlich miteinander vertauscht',
      'Weil Elektronen und Protonen in einem Kupferdraht immer gleich schnell gemeinsam fließen'
    ],
    correct: 0,
    hint: 'Einmal spiegeln (Linke -> Rechte Hand) UND den Daumen umdrehen (− nach + wird zu + nach −) ergibt wieder denselben Mittelfinger!',
    explanation: 'Handwechsel und Umkehr der Daumenrichtung kompensieren sich geometrisch exakt – beide Regeln führen stets zur identischen Lorentzkraft!'
  },

  // =========================================================================
  // STUFE 4 (Fragen 61 - 80): ELEKTROMOTOR, LAUTSPRECHER & TECHNIK (3.4)
  // =========================================================================
  {
    q: 'Welche grundlegende Energieumwandlung vollzieht ein Elektromotor im Betrieb?',
    options: [
      'Er wandelt elektrische Energie in mechanische Rotationsenergie (und etwas Abwärme) um',
      'Er wandelt mechanische Bewegungsenergie in elektrische Energie für das Stromnetz um',
      'Er wandelt thermische Wärmeenergie aus der Umgebung direkt in Gleichstrom um',
      'Er wandelt chemische Energie ohne elektrischen Strom direkt in Magnetismus um'
    ],
    correct: 0,
    hint: 'Stecker rein / Akku dran -> Rad oder Bohrfutter dreht sich!',
    explanation: 'Ein Elektromotor nutzt die magnetische Kraftwirkung des Stroms, um elektrische Energie in mechanische Arbeit umzuwandeln.'
  },
  {
    q: 'Wie nennt man beim Elektromotor den feststehenden äußeren Magneten und wie den drehbar gelagerten Innenteil?',
    options: [
      'Der feststehende Teil heißt Stator, der drehbare Innenteil heißt Rotor (oder Anker)',
      'Der feststehende Teil heißt Rotor, der drehbare Innenteil heißt Transformator',
      'Der feststehende Teil heißt Kommutator, der drehbare Teil heißt Kohlebürste',
      'Beide Teile heißen Induktor, da sich beim Elektromotor gar nichts bewegt'
    ],
    correct: 0,
    hint: 'Lateinisch „stare“ = stehen (Stator) und „rotare“ = drehen (Rotor)!',
    explanation: 'Der Stator erzeugt das feste äußere Magnetfeld; darin dreht sich der stromdurchflossene Rotor (Anker).'
  },
  {
    q: 'Was versteht man bei einem einfachen zweipoligen Gleichstrommotor unter dem „Totpunkt“?',
    options: [
      'Die Stellung, in der sich ungleichnamige Pole von Anker und Stator direkt gegenüberstehen, sodass ohne Umpolung kein Drehmoment mehr wirkt',
      'Den Moment, in dem der Akku komplett leer ist und erst wieder aufgeladen werden muss',
      'Die maximale Höchstdrehzahl, ab der sich der Motor nicht mehr schneller drehen kann',
      'Einen Kurzschluss in der Zuleitung, bei dem die Haussicherung sofort auslöst'
    ],
    correct: 0,
    hint: 'Wenn der Anker-Nordpol direkt vorm Stator-Südpol angekommen ist, ziehen sie sich nur noch geradeaus an – nichts dreht mehr weiter!',
    explanation: 'Nach maximal einer halben Drehung stehen die Ankerpole vor den Gegenpolen des Stators (Totpunkt) und würden dort ohne Umpolung einrasten.'
  },
  {
    q: 'Welche entscheidende Aufgabe übernimmt der Kommutator (Stromwender) mit den Schleifkontakten im Gleichstrommotor?',
    options: [
      'Er polt den Strom in der Ankerspule genau im Totpunkt jede halbe Umdrehung um, damit aus Anziehung sofort Abstoßung wird',
      'Er wandelt die Batteriespannung vor dem Motor von 12 Volt auf 230 Volt hoch',
      'Er bremst den Rotor bei zu hoher Geschwindigkeit durch Reibung automatisch ab',
      'Er kühlt die Kupferwicklungen des Ankers durch einen eingebauten Lüfterstrom'
    ],
    correct: 0,
    hint: '„Kommutieren“ heißt vertauschen/wenden: Jede halbe Drehung (180°) wechseln die beiden Halbringe die Schleifbürsten!',
    explanation: 'Durch Umpolen im Totpunkt wechseln Nord- und Südpol des Ankers im richtigen Moment, sodass der Rotor fortlaufend in dieselbe Richtung gedreht wird.'
  },
  {
    q: 'Im Totpunkt unterbricht der Spalt zwischen den beiden Halbringen des Kommutators für einen winzigen Augenblick den Stromfluss. Warum bleibt ein laufender zweipoliger Motor dort trotzdem nicht stehen?',
    options: [
      'Aufgrund seiner Trägheit (seines Schwungs) dreht sich der Rotor ein kleines Stück über den stromlosen Totpunkt hinaus',
      'Weil die Luft im Zimmer den Rotor im Totpunkt automatisch weiterbläst',
      'Weil das Erdmagnetfeld genau im Totpunkt kurzzeitig einspringt und anschiebt',
      'Weil in diesem Spalt ein elektrischer Lichtbogen dauerhaft volle Leistung überträgt'
    ],
    correct: 0,
    hint: 'Erinnere dich an Welt 2 (1. Newtonsches Gesetz): Ein rotierender Körper behält seine Drehbewegung aus Trägheit bei!',
    explanation: 'Die Rotations-Trägheit trägt den Anker über den schmalen Unterbrechungsspalt hinweg, bis die umgepolte Halbschale wieder Kontakt hat.'
  },
  {
    q: 'Warum verwendet man in praxistauglichen Gleichstrommotoren statt eines einfachen Zweipol-Ankers meist einen Trommelanker mit drei oder mehr versetzten Spulen?',
    options: [
      'Damit der Motor keinen Totpunkt mehr hat, aus jeder Ruhestellung von selbst anläuft und viel gleichmäßiger dreht',
      'Weil ein Motor mit nur einer einzigen Spule sich grundsätzlich nur rückwärts drehen kann',
      'Weil drei Spulen zusammen nur ein Drittel so viel elektrischen Strom verbrauchen wie eine',
      'Damit man auf den äußeren Stator-Magneten komplett verzichten kann'
    ],
    correct: 0,
    hint: 'Steht ein zweipoliger Motor beim Einschalten zufällig exakt im Totpunkt, läuft er ohne Anschubsen gar nicht erst an!',
    explanation: 'Bei drei (um 120° versetzten) oder mehr Ankerspulen erzeugt immer mindestens eine Spule ein kräftiges Drehmoment – selbständiger Anlauf ist garantiert!'
  },
  {
    q: 'Ein Spielzeug-Gleichstrommotor besitzt außen einen DAUERMAGNETEN als Stator. Was passiert, wenn man die Anschlusskabel an der Batterie vertauscht?',
    options: [
      'Der Motor dreht sich nun in die entgegengesetzte Richtung',
      'Der Motor dreht sich unverändert in dieselbe Richtung weiter',
      'Der Motor dreht sich doppelt so schnell wie vorher',
      'Der Motor blockiert sofort und kann sich gar nicht mehr drehen'
    ],
    correct: 0,
    hint: 'Das äußere Dauermagnetfeld bleibt gleich, aber der Ankerstrom fließt andersherum -> Lorentzkraft kehrt sich um!',
    explanation: 'Bei festem Dauermagnet-Stator kehrt ein Umpolen der Betriebsspannung die Ankerpole bzw. Lorentzkraft und damit die Drehrichtung um.'
  },
  {
    q: 'Transfer-Klassiker: Bei einer großen Handbohrmaschine („Universalmotor“) ist auch der Stator KEIN Dauermagnet, sondern ein Elektromagnet, der mit dem Anker in Reihe geschaltet ist. Was passiert hier beim Umpolen der Gleichspannung?',
    options: [
      'Der Motor dreht sich in DIESELBE Richtung weiter, weil sich Stator-Magnetfeld UND Ankerstrom gleichzeitig umpolen!',
      'Der Motor dreht sich rückwärts, genau wie beim Spielzeugmotor mit Dauermagnet',
      'Der Motor bleibt sofort stehen, weil zwei Elektromagnete sich niemals abstoßen können',
      'Der Motor funktioniert ausschließlich mit Batterien und niemals an Wechselstrom'
    ],
    correct: 0,
    hint: 'Erinnere dich an die Leiterschaukel: Was passiert, wenn man Strom UND äußeres Magnetfeld gleichzeitig umdreht?',
    explanation: 'Da Stator und Rotor gleichzeitig ihre Pole wechseln, bleibt die Kraftrichtung gleich – deshalb läuft dieser Motor sogar mit Wechselstrom!'
  },
  {
    q: 'In Carolins E-Bike steckt ein moderner „bürstenloser Gleichstrommotor“ (BLDC-Motor). Wie kommt dieser ohne verschleißende Kohlebürsten und mechanischen Kommutator aus?',
    options: [
      'Die Dauermagnete sitzen auf dem Rotor, während eine Elektronik die feststehenden Statorspulen passend zur Rotorposition umpolt',
      'Er benötigt überhaupt keine Umpolung mehr und arbeitet mit einem einzigen konstanten Gleichstromfeld',
      'Der Fahrer muss während der Fahrt mit einem Kippschalter am Lenker im Takt von Hand umpolen',
      'Im Inneren dreht sich eine Batterie mit, die nach jeder halben Umdrehung ihre Pole chemisch tauscht'
    ],
    correct: 0,
    hint: 'Wenn die Spulen außen feststehen (Stator) und die Dauermagnete sich drehen, braucht man keine Schleifkontakte mehr – Sensoren + Elektronik schalten das Drehfeld!',
    explanation: 'Beim BLDC-Motor schaltet eine Steuerelektronik die feststehenden Statorspulen verschleiß- und funkenfrei weiter – leise, langlebig und hocheffizient!'
  },
  {
    q: 'Wie versetzt ein dynamischer Lautsprecher die Luft in Schallschwingungen, wenn ein Musik-Wechselstrom angeschlossen wird?',
    options: [
      'Eine an der Membran befestigte Spule sitzt im Feld eines Ringmagneten und wird durch die im Takt wechselnde Lorentzkraft vor- und zurückbewegt',
      'Ein kleiner Elektromotor bläst mit einem Ventilator im Rhythmus der Musik Luft durch das Gehäuse',
      'Die Papiermembran wird durch den Strom erhitzt und dehnt sich im Takt der Töne thermisch aus',
      'Zwei Dauermagnete schlagen im Inneren wie Kastagnetten gegeneinander und erzeugen den Ton'
    ],
    correct: 0,
    hint: 'Schwingspule im Topf-/Ringmagneten = Leiterschaukel in Kreisform! Wechselstrom -> wechselnde Kraftrichtung!',
    explanation: 'Fließt der Ton-Wechselstrom durch die Schwingspule im radialen Dauermagnetfeld, drückt die Lorentzkraft Spule und Membran im Takt der Musik hin und her.'
  },
  {
    q: 'Ein Tongenerator schickt einen sinusförmigen Wechselstrom der Frequenz 250 Hz durch einen Lautsprecher. Wie oft bewegt sich die Lautsprechermembran pro Sekunde nach vorne und wieder zurück?',
    options: [
      '250-mal pro Sekunde (es erklingt ein Ton von 250 Hz)',
      '50-mal pro Sekunde (immer fest im Takt der Steckdose)',
      '500-mal pro Sekunde (immer doppelt so oft wie die Frequenz)',
      '125-mal pro Sekunde (immer halb so oft wie die Frequenz)'
    ],
    correct: 0,
    hint: '1 Hertz (Hz) bedeutet eine vollständige Periode (einmal vor und einmal zurück) pro Sekunde!',
    explanation: 'In jeder Stromperiode wirkt die Lorentzkraft einmal nach vorn und einmal nach hinten – die Membran schwingt exakt mit 250 Hz.'
  },
  {
    q: 'Wie funktioniert ein analoges Drehspul-Amperemeter mit Zeiger und Skala?',
    options: [
      'Der Messstrom fließt durch eine drehbare Spule im Dauermagnetfeld; das Lorentz-Drehmoment dreht den Zeiger gegen eine Spiralfeder bis zum Gleichgewicht',
      'Ein Bimetallstreifen erwärmt sich durch den Strom und verbiegt den Zeiger nach rechts',
      'Der Zeiger besteht aus Kupfer und wird direkt vom Pluspol elektrisch angezogen',
      'Ein kleiner Lautsprecher pustet den Zeiger je nach Lautstärke nach oben'
    ],
    correct: 0,
    hint: 'Es ist wie ein Elektromotor ohne Kommutator, der durch eine Rückstellfeder festgehalten wird: Mehr Strom I -> größere Lorentzkraft -> weiterer Ausschlag!',
    explanation: 'Im Drehspulmesswerk ist das Lorentz-Drehmoment proportional zur Stromstärke I; die Spiralfeder sorgt für einen proportionalen Zeigerausschlag.'
  },
  {
    q: 'Ein 25 cm (= 0,25 m) langer gerader Leiter verläuft senkrecht durch ein Magnetfeld der Flussdichte B = 0,40 T. Ein Kraftmesser misst an ihm eine Lorentzkraft von F_L = 0,50 N. Welche Stromstärke I fließt?',
    options: [
      '5,0 A',
      '0,05 A',
      '2,0 A',
      '8,0 A'
    ],
    correct: 0,
    hint: 'Stelle F_L = B · I · l nach I um: I = F_L / (B · l) = 0,50 / (0,40 · 0,25)!',
    explanation: 'B · l = 0,40 T · 0,25 m = 0,10 T·m. Damit folgt I = 0,50 N / (0,10 N/A) = 5,0 A.'
  },
  {
    q: 'Eine rechteckige Motorspule mit N = 50 Windungen liegt im Magnetfeld B = 0,30 T. Eine aktive Längsseite (l = 0,04 m) steht senkrecht zum Feld und führt I = 2,0 A. Welche Gesamtkraft wirkt auf dieses Drahtbündel?',
    options: [
      '1,2 N',
      '0,024 N',
      '120 N',
      '0,60 N'
    ],
    correct: 0,
    hint: 'Bei N parallelen Drähten addieren sich die Kräfte: F_ges = N · B · I · l = 50 · 0,30 · 2,0 · 0,04!',
    explanation: 'Auf einen Draht wirken 0,30 · 2,0 · 0,04 = 0,024 N; auf alle 50 Windungen zusammen 50 · 0,024 N = 1,2 N.'
  },
  {
    q: 'Im Fadenstrahlrohr beschreiben Elektronen eine leuchtende Kreisbahn. Was beobachtet man, wenn man den Strom durch die äußeren Helmholtz-Spulen erhöht (also das Magnetfeld B verstärkt)?',
    options: [
      'Der Kreisbahn-Radius wird KLEINER, weil die stärkere Lorentzkraft die Elektronen enger um die Kurve zwingt',
      'Der Kreisbahn-Radius wird GRÖSSER, weil das stärkere Magnetfeld die Elektronen nach außen drückt',
      'Der Kreisbahn-Radius ändert sich überhaupt nicht, nur das Leuchten wird heller',
      'Die Kreisbahn verwandelt sich bei starkem Magnetfeld in eine gerade Linie'
    ],
    correct: 0,
    hint: 'Größeres B -> größere Zentripetalkraft F_L bei gleichem Elektronentempo -> engere Kurve!',
    explanation: 'Ein stärkeres Magnetfeld B krümmt die Elektronenbahn stärker, sodass der Radius r der Kreisbahn abnimmt (r ~ 1/B).'
  },
  {
    q: 'Was beobachtet man im selben Fadenstrahlrohr, wenn das Magnetfeld B konstant bleibt, man aber die Beschleunigungsspannung der Elektronenkanone erhöht (die Elektronen also SCHNELLER einschießt)?',
    options: [
      'Der Kreisbahn-Radius wird GRÖSSER, weil schnellere Elektronen schwerer auf eine enge Kurve zu zwingen sind',
      'Der Kreisbahn-Radius wird KLEINER, weil schnelle Elektronen sofort in der Mitte abgebremst werden',
      'Die Elektronen bleiben im Magnetfeld sofort stehen',
      'Die Kreisbahn klappt um 180° auf die gegenüberliegende Seite um'
    ],
    correct: 0,
    hint: 'Schnelleres Auto in der Kurve (v² im Zähler der Zentripetalkraft m·v²/r, während F_L nur einfach mit v wächst) -> größerer Kurvenradius!',
    explanation: 'Aus e·v·B = m·v²/r folgt r = (m·v)/(e·B): Höhere Geschwindigkeit v führt zu einem größeren Bahnradius r.'
  },
  {
    q: 'Ein Elektromotor nimmt aus dem Stromnetz eine elektrische Leistung von P_el = 400 W auf und gibt an seiner Welle P_mech = 340 W mechanische Leistung ab. Wie groß ist sein Wirkungsgrad η?',
    options: [
      '85 % (η = 0,85)',
      '60 % (η = 0,60)',
      '118 % (η = 1,18)',
      '74 % (η = 0,74)'
    ],
    correct: 0,
    hint: 'Wirkungsgrad η = Nutzleistung / zugeführte Leistung = 340 W / 400 W!',
    explanation: 'η = P_ab / P_zu = 340 W / 400 W = 0,85 = 85 %.'
  },
  {
    q: 'Wo verbleiben beim Elektromotor aus der vorigen Aufgabe (400 W Aufnahme, 340 W mechanische Abgabe) die fehlenden 60 Watt Leistung?',
    options: [
      'Sie werden durch den elektrischen Widerstand der Spulendrähte sowie Lager- und Luftreibung in Wärme umgewandelt',
      'Sie gehen spurlos verloren, da Energie in Elektromotoren teilweise verschwindet',
      'Sie werden vollständig in sichtbares Licht im Inneren des Eisenkerns verwandelt',
      'Sie fließen als zusätzliche Spannung in die Steckdose zurück und laden das Netz auf'
    ],
    correct: 0,
    hint: 'Energieerhaltungssatz: Energie geht nie verloren – fass nach längerem Betrieb mal vorsichtig an ein Motorgehäuse!',
    explanation: 'Ohmsche Stromwärme in den Kupferwicklungen, Ummagnetisierungsverluste im Eisen und Lagerreibung erwärmen den Motor.'
  },
  {
    q: 'Wie erreicht eine Magnetschwebebahn (Maglev) ihr berührungsloses Schweben UND ihren Vortrieb ganz ohne rotierende Antriebsräder?',
    options: [
      'Geregelte Elektromagnete halten den Zug in der Schwebe, und ein elektronisch wanderndes Magnetfeld im Fahrweg („Langstator-Linearmotor“) zieht ihn vorwärts',
      'Starke Ventilatoren unter dem Zug blasen Luft nach unten, während ein Düsentriebwerk hinten schiebt',
      'Die Schienen bestehen aus Kupfer, das den Zug durch elektrostatische Aufladung abstößt',
      'Dauermagnete im Boden werden vor dem Zug erhitzt und hinter dem Zug mit Wasser abgekühlt'
    ],
    correct: 0,
    hint: 'Stell dir einen aufgeschnittenen und flach auf die Strecke ausgerollten bürstenlosen Elektromotor (Linearmotor) vor!',
    explanation: 'Tragmagnete kompensieren die Gewichtskraft ohne Rollreibung; ein mitlaufendes elektromagnetisches Wanderfeld im Fahrweg sorgt für den Vortrieb.'
  },
  {
    q: 'In welcher Stellung einer flachen Rechteckspule im homogenen Magnetfeld eines Elektromotors ist das antreibende Drehmoment am ALLERGRÖSSTEN?',
    options: [
      'Wenn die Spulenebene PARALLEL zu den Feldlinien liegt (voller Hebelarm der beiden Lorentzkräfte an den Außenseiten!)',
      'Wenn die Spulenebene SENKRECHT zu den Feldlinien steht (also genau im Totpunkt des Motors)',
      'Das Drehmoment ist in jeder Winkelstellung einer einfachen Rechteckspule exakt gleich groß',
      'Wenn gar kein Strom durch die Rechteckspule fließt'
    ],
    correct: 0,
    hint: 'Im Totpunkt (Spulenfläche senkrecht zu B) ziehen die Kräfte die Spule nur auseinander (Hebelarm = 0). Liegt die Fläche parallel zu B, drücken eine Seite hoch und die andere runter!',
    explanation: 'Liegt die Spulenebene parallel zum Magnetfeld, greifen beide Lorentzkräfte im rechten Winkel zum maximalen Hebelarm an -> maximales Drehmoment!'
  },

  // =========================================================================
  // STUFE 5 (Fragen 81 - 100): MEISTER-TRANSFER (Boss-Dungeon 3-B)
  // =========================================================================
  {
    q: 'Berühmtes Physik-Rätsel: Vor dir liegen zwei äußerlich völlig identische Metallstäbe A und B – einer ist ein Stabmagnet, der andere unmagnetisches Weicheisen. Ohne jedes weitere Hilfsmittel: Wie erkennst du sicher, welcher der Magnet ist?',
    options: [
      'Man setzt ein Ende von Stab A senkrecht auf die MITTE von Stab B (T-Form): Zieht es kräftig an, ist A der Magnet; spürt man kaum Kraft, ist B der Magnet!',
      'Man hält beide Stäbe mit ihren Enden aneinander: Nur wenn A der Magnet ist, ziehen sich die Enden an',
      'Es ist physikalisch unmöglich, die beiden Stäbe ohne Kompass oder dritten Magneten zu unterscheiden',
      'Man lässt beide Stäbe gleichzeitig fallen: Der magnetische Stab fällt deutlich schneller zu Boden'
    ],
    correct: 0,
    hint: 'Hält man Ende an Ende, ziehen sie sich IMMER an. Aber erinnere dich an die „indifferente Zone“ genau in der Mitte eines Stabmagneten!',
    explanation: 'Ein Stabmagnet hat an seinem Ende einen starken Pol, in seiner Mitte aber fast keine Außenwirkung: Haftet die Spitze von A an der Mitte von B, muss A der Magnet sein!'
  },
  {
    q: 'Auf ein einzelnes Teilchen mit der Ladung q, das mit der Geschwindigkeit v senkrecht durch ein Magnetfeld B fliegt, wirkt F_L = q · v · B. Ein Proton (q = 1,6 · 10⁻¹⁹ C) durchquert B = 0,5 T mit v = 2,0 · 10⁶ m/s. Wie groß ist F_L?',
    options: [
      '1,6 · 10⁻¹³ N',
      '1,6 · 10⁻¹⁹ N',
      '3,2 · 10⁻¹³ N',
      '6,4 · 10⁻²⁵ N'
    ],
    correct: 0,
    hint: 'Rechne zuerst 2,0 · 10⁶ · 0,5 = 1,0 · 10⁶ und multipliziere dann mit 1,6 · 10⁻¹⁹ (Exponenten: -19 + 6 = -13)!',
    explanation: 'F_L = 1,6 · 10⁻¹⁹ C · 2,0 · 10⁶ m/s · 0,5 T = 1,6 · 10⁻¹³ N (für die winzige Protonenmasse von 1,67 · 10⁻²⁷ kg ergibt das enorme ~10¹⁴ m/s²!).'
  },
  {
    q: 'Ein Elektron (negativ, sehr leicht) und ein Proton (positiv, rund 1836-mal schwerer) schießen nebeneinander mit DERSELBEN Geschwindigkeit v senkrecht in dasselbe homogene Magnetfeld ein. Wie unterscheiden sich ihre Bahnen?',
    options: [
      'Sie krümmen sich in entgegengesetzte Richtungen, und das viel leichtere Elektron beschreibt einen rund 1836-mal kleineren Kreisradius als das schwere Proton',
      'Beide fliegen auf exakt deckungsgleichen Kreisbahnen, nur in entgegengesetztem Umlaufsinn',
      'Das schwere Proton wird wegen seiner großen Masse viel enger gekrümmt als das leichte Elektron',
      'Nur das Elektron wird abgelenkt, während das Proton geradlinig weiterfliegt'
    ],
    correct: 0,
    hint: 'Auf beide wirkt derselbe Kraftbetrag |e|·v·B! Aber nach F = m·a (Welt 2!) lässt sich das 1836-mal trägere Proton viel weniger stark krümmen!',
    explanation: 'Umgekehrtes Ladungsvorzeichen -> entgegengesetzte Ablenkung; wegen r = (m·v)/(|q|·B) hat das Proton bei gleicher Geschwindigkeit den 1836-fachen Bahnradius!'
  },
  {
    q: 'Setzt man auf der Kreisbahn im homogenen Magnetfeld die Lorentzkraft F_L = q · v · B mit der Zentripetalkraft F_Z = m · v² / r gleich, welche Formel folgt daraus für den Kreisbahn-Radius r?',
    options: [
      'r = (m · v) / (q · B)',
      'r = (q · B) / (m · v)',
      'r = (m · v²) / (q · B)',
      'r = (q · v · B) / m'
    ],
    correct: 0,
    hint: 'Kürze auf beiden Seiten von q · v · B = m · v² / r einmal v weg, multipliziere mit r und teile durch (q · B)!',
    explanation: 'Aus q · B = m · v / r folgt durch Umstellen die berühmte Radiusformel r = (m · v) / (q · B).'
  },
  {
    q: 'Geschwindigkeitsfilter (Wien-Filter): In einer Kammer drückt ein elektrisches Feld E geladene Teilchen mit F_el = q · E nach oben, während ein gekreuztes Magnetfeld B sie mit F_L = q · v · B nach unten drückt. Welche Teilchen fliegen exakt GERADLINIG durch eine Blende am Ausgang?',
    options: [
      'Genau diejenigen Teilchen mit der Geschwindigkeit v = E / B (unabhängig von ihrer Masse und Ladungsgröße!)',
      'Alle Teilchen, unabhängig davon, wie schnell oder langsam sie in den Filter fliegen',
      'Ausschließlich ganz langsame Teilchen mit v ≈ 0 m/s',
      'Nur schwere Ionen, während leichte Elektronen immer nach oben abgelenkt werden'
    ],
    correct: 0,
    hint: 'Geradlinig heißt Kräftegleichgewicht F_el = F_L: Setze q · E = q · v · B und kürze q heraus!',
    explanation: 'Aus q · E = q · v · B folgt v = E / B: Zu schnelle Teilchen überwiegt F_L (unten), zu langsame überwiegt F_el (oben) – nur v = E/B passiert geradeaus!'
  },
  {
    q: 'Schwebender Stab: Ein waagerechter Aluminiumstab (Masse m = 20 g = 0,02 kg, Länge l = 0,20 m) befindet sich in einem waagerechten Magnetfeld B = 0,50 T (g ≈ 10 m/s²). Welche Stromstärke I muss fließen, damit die nach oben gerichtete Lorentzkraft den Stab frei in der Luft schweben lässt?',
    options: [
      '2,0 A',
      '0,2 A',
      '20,0 A',
      '4,0 A'
    ],
    correct: 0,
    hint: 'Schwebezustand: Lorentzkraft F_L = B · I · l muss gleich der Gewichtskraft F_G = m · g = 0,02 kg · 10 m/s² = 0,20 N sein!',
    explanation: 'F_G = 0,20 N. Aus 0,50 T · I · 0,20 m = 0,10 · I = 0,20 N folgt I = 2,0 A.'
  },
  {
    q: 'Welche Bahnkurve beschreibt ein Elektron im Vakuum, wenn es NICHT im 90°-Winkel, sondern SCHRÄG (z. B. unter 45°) in ein ausgedehntes homogenes Magnetfeld eingeschossen wird?',
    options: [
      'Eine korkenzieherartige Schraubenlinie (Helix), die sich um die magnetischen Feldlinien herumwindet',
      'Eine ganz normale flache Parabel wie beim schrägen Wurf im Schwerefeld der Erde',
      'Eine streng gerade Linie, sobald der Einschusswinkel kleiner als 90° ist',
      'Eine immer enger werdende ebene Spirale bis zum völligen Stillstand im Zentrum'
    ],
    correct: 0,
    hint: 'Zerlege v in zwei Teile: Der Anteil parallel zu B spürt gar keine Kraft (fliegt konstant vorwärts), der Anteil senkrecht zu B führt auf eine Kreisbahn!',
    explanation: 'Gleichförmiger Vorschub längs der Feldlinien + Kreisbewegung quer dazu überlagern sich zu einer dreidimensionalen Schraubenbahn (so wandern auch Polarlicht-Elektronen!).'
  },
  {
    q: 'Wie funktioniert ein Hall-Sensor (z. B. im Smartphone-Kompass oder am E-Bike-Rad zur Magnet-Drehzahlmessung)?',
    options: [
      'Fließt Strom durch ein dünnes Halbleiterplättchen im Magnetfeld, drängt die Lorentzkraft die Ladungsträger an eine Seitenkante – es entsteht eine messbare Querspannung (Hall-Spannung)',
      'Der Sensor misst den Schall („Hall“), den ein Magnet beim Vorbeifliegen in der Luft erzeugt',
      'Ein kleiner Eisendraht im Chip dehnt sich im Magnetfeld um mehrere Zentimeter aus',
      'Das Magnetfeld erwärmt das Silizium über die Curie-Temperatur und schaltet den Strom ab'
    ],
    correct: 0,
    hint: 'Benannt nach Edwin Hall (1879): Elektronen im breiten Band werden durch F_L an einen Rand gedrückt -> eine Kante wird negativ, die gegenüberliegende positiv!',
    explanation: 'Die Lorentzkraft bewirkt quer zur Stromrichtung eine Ladungstrennung im Plättchen; die resultierende Hall-Spannung ist direkt proportional zum Magnetfeld B!'
  },
  {
    q: 'In einem Massenspektrometer werden einfach positiv geladene Kohlenstoff-Atome der Isotope ¹²C⁺ (leichter) und ¹⁴C⁺ (schwerer) mit exakt derselben Geschwindigkeit v senkrecht in ein Magnetfeld B geschossen. Welches Isotop trifft weiter außen (mit größerem Halbkreis-Radius) auf den Detektor?',
    options: [
      'Das schwerere ¹⁴C⁺-Ion (denn bei gleicher Lorentzkraft hat es die größere träge Masse: r ~ m)',
      'Das leichtere ¹²C⁺-Ion (denn leichtere Teilchen fliegen immer auf dem größeren Bogen)',
      'Beide treffen exakt denselben Punkt, da ein Magnetfeld Massen nicht unterscheiden kann',
      'Keines von beiden, da positiv geladene Atomkerne von Magnetfeldern nicht abgelenkt werden'
    ],
    correct: 0,
    hint: 'Schau auf r = (m · v) / (q · B): Ladung q, Tempo v und Feld B sind für beide gleich – nur die Masse m ist bei ¹⁴C⁺ größer!',
    explanation: 'Größere Masse m bedeutet größere Trägheit gegen die Bahnkrümmung -> größerer Radius r. So „wiegt“ man in der Physik einzelne Atome (z. B. für die Radiokarbonmethode)!'
  },
  {
    q: 'Schau-Experiment „Tanzende Spirale“ (Rogowski-/Pettenkofer-Feder): Eine weiche Metall-Schraubenfeder hängt senkrecht herab, ihre unterste Spitze taucht gerade eben in ein leitendes Kontaktbad ein. Man legt Gleichspannung von oben nach unten an. Was passiert?',
    options: [
      'Der Strom fließt in allen Windungen parallel -> die Windungen ziehen sich magnetisch zusammen, heben die Spitze aus dem Bad (Strom aus!), sie fällt zurück und hüpft rhythmisch auf und ab!',
      'Die Windungen stoßen sich gegenseitig ab, sodass die Feder immer tiefer in das Bad gepresst wird',
      'Die Feder beginnt sich wie ein Elektromotor mit hoher Drehzahl um ihre Längsachse zu drehen',
      'Das Kontaktbad gefriert durch den magnetischen Kühleffekt sofort zu Eis'
    ],
    correct: 0,
    hint: 'In benachbarten Windungen fließt der Strom in GLEICHER Richtung nebeneinander her -> Anziehung! Was passiert dann unten am Kontakt?',
    explanation: 'Gleichsinnige Parallelströme in den Windungen ziehen sich an -> Feder verkürzt sich -> Kontakt reißt ab -> Feder dehnt sich wieder -> ein selbstschwingender Oszillator!'
  },
  {
    q: 'Am Erdäquator verlaufen die Linien des Erdmagnetfelds waagerecht von geographisch SÜD nach geographisch NORD. Durch eine waagerechte Freileitung fließt starker technischer Gleichstrom von OST nach WEST. In welche Richtung drückt die Lorentzkraft das Kabel?',
    options: [
      'Senkrecht nach UNTEN zum Erdboden',
      'Senkrecht nach OBEN in den Himmel',
      'Waagerecht nach NORDEN',
      'Waagerecht nach SÜDEN'
    ],
    correct: 0,
    hint: 'Stell dich mit Blick nach Norden auf: Technischer Strom -> RECHTE Hand! Rechter Daumen nach links (Westen), rechter Zeigefinger nach vorn (Norden) -> wohin zeigt dein Mittelfinger?',
    explanation: 'Rechte-Hand-Regel: Daumen nach Westen, Zeigefinger nach Norden -> der Mittelfinger zeigt senkrecht nach unten zum Erdboden!'
  },
  {
    q: 'Kombination aus Welt 2 & Welt 3 (Elektromagnetischer Schienenbeschleuniger): Ein leichter Rollstab (m = 0,05 kg) liegt quer auf zwei glatten Schienen (Abstand l = 0,10 m) im senkrechten Magnetfeld B = 0,80 T. Es fließen I = 25 A durch den Stab. Mit welcher Beschleunigung a schießt er los?',
    options: [
      '40 m/s²',
      '2,0 m/s²',
      '10 m/s²',
      '100 m/s²'
    ],
    correct: 0,
    hint: '1. Schritt: F_L = B · I · l = 0,80 · 25 · 0,10 = 2,0 N.  2. Schritt (Newtons Gesetz aus Welt 2!): a = F_L / m = 2,0 N / 0,05 kg!',
    explanation: 'F_L = 0,80 T · 25 A · 0,10 m = 2,0 N. Mit a = F / m = 2,0 N / 0,05 kg ergibt sich a = 40 m/s² (vierfache Erdbeschleunigung!).'
  },
  {
    q: 'Welche Endgeschwindigkeit v erreicht dieser Rollstab (konstant a = 40 m/s² aus dem Stand, Reibung vernachlässigt) am Ende einer s = 0,80 m langen Schienenstrecke?',
    options: [
      '8,0 m/s (knapp 29 km/h)',
      '32,0 m/s (rund 115 km/h)',
      '64,0 m/s (rund 230 km/h)',
      '4,0 m/s (rund 14,4 km/h)'
    ],
    correct: 0,
    hint: 'Nutze die zeitfreie Formel aus Welt 2: v = √(2 · a · s) = √(2 · 40 · 0,80) = √64!',
    explanation: 'v = √(2 · 40 m/s² · 0,80 m) = √(64 m²/s²) = 8,0 m/s.'
  },
  {
    q: 'Kniffliger Spulen-Transfer: Zwei gleich lange Luftspulen sind aus demselben dünnen Kupferdraht gewickelt, aber Spule 2 hat DOPPELT so viele Windungen (N₂ = 2 · N₁) und deshalb auch doppelte Drahtlänge und doppelten Widerstand (R₂ = 2 · R₁). Man schließt beide einzeln an DIESELBE feste Gleichspannung U an. Wie verhalten sich ihre Magnetfelder?',
    options: [
      'Beide Magnetfelder sind gleich stark (doppelte Windungszahl N₂, aber wegen doppeltem Widerstand fließt bei gleichem U nur der halbe Strom I₂ = ½ · I₁!)',
      'Spule 2 erzeugt ein doppelt so starkes Magnetfeld, weil sie doppelt so viele Windungen besitzt',
      'Spule 2 erzeugt ein viermal so starkes Magnetfeld, weil Windungszahl und Widerstand wachsen',
      'Spule 1 erzeugt ein doppelt so starkes Magnetfeld, weil kürzerer Draht magnetischer ist'
    ],
    correct: 0,
    hint: 'Für die Spule gilt B ~ N · I. Nach dem Ohmschen Gesetz I = U / R halbiert sich bei doppeltem Widerstand R₂ der Strom I₂!',
    explanation: 'N₂ · I₂ = (2 · N₁) · (½ · I₁) = N₁ · I₁: Doppelte Windungszahl und halber Strom heben sich bei konstanter Spannung U exakt auf!'
  },
  {
    q: 'Was gilt dagegen für genau dieselben beiden Spulen (gleiche Baulänge, N₂ = 2 · N₁, R₂ = 2 · R₁), wenn man sie HINTEREINANDER (in Reihe) in denselben Stromkreis schaltet?',
    options: [
      'Jetzt ist das Magnetfeld in Spule 2 exakt DOPPELT so stark wie in Spule 1, weil in Reihenschaltung durch beide derselbe Strom I fließt!',
      'Beide Magnetfelder bleiben auch in Reihenschaltung wieder exakt gleich stark',
      'In Spule 2 entsteht gar kein Magnetfeld mehr, weil Spule 1 den gesamten Strom verbraucht',
      'In Spule 1 ist das Feld jetzt doppelt so stark, weil sie näher am Pluspol liegt'
    ],
    correct: 0,
    hint: 'In einer Reihenschaltung ist die Stromstärke I überall gleich groß – dann zählt für B ~ N · I direkt die doppelte Windungszahl!',
    explanation: 'Bei identischem Strom I bewirkt die doppelte Windungszahl N₂ = 2 · N₁ in Spule 2 die doppelte magnetische Flussdichte B₂ = 2 · B₁.'
  },
  {
    q: 'Auf dem Foto einer Blasenkammer (homogenes Magnetfeld senkrecht zur Bildebene) sieht man die Spur eines schnellen geladenen Teilchens als SPIRALE, die durch Abbremsen in der Flüssigkeit von einer Seite zur anderen immer ENGER wird. Woran erkennt man die Flugrichtung?',
    options: [
      'Das Teilchen flog von AUSSEN nach INNEN (denn durch das Abbremsen sinkt v, und wegen r = m·v/(q·B) wird der Bahnradius immer kleiner!)',
      'Das Teilchen flog von INNEN nach AUSSEN (denn langsamere Teilchen haben immer den größeren Radius)',
      'Aus einer Spirale lässt sich die Flugrichtung grundsätzlich nicht bestimmen',
      'Das Teilchen stand im Mittelpunkt still und sendete Wellen nach außen aus'
    ],
    correct: 0,
    hint: 'Stöße mit Flüssigkeitsteilchen kosten Energie -> v nimmt ab -> was macht der Radius r ~ v, wenn v kleiner wird?',
    explanation: 'Mit sinkender Geschwindigkeit v nimmt der Krümmungsradius r proportional ab – die Spur rollt sich also in Flugrichtung nach innen ein!'
  },
  {
    q: 'Magnetohydrodynamischer Schiffsantrieb (MHD-Antrieb ganz ohne Propeller): Im Strömungsrohr unter dem Schiff steht leitfähiges Meerwasser (enthält bewegliche Na⁺- UND Cl⁻-Ionen!) im senkrechten Magnetfeld, während quer dazu Gleichstrom durchs Wasser geschickt wird. Wohin drückt die Lorentzkraft die beiden Ionensorten?',
    options: [
      'Sowohl die positiven Na⁺-Ionen als auch die negativen Cl⁻-Ionen werden in DIESELBE Richtung nach hinten aus der Düse gedrückt!',
      'Die Na⁺-Ionen werden nach hinten, die Cl⁻-Ionen nach vorne gedrückt, sodass das Wasser stillsteht',
      'Nur die Elektronen bewegen sich, auf Ionen in Flüssigkeiten wirkt grundsätzlich keine Lorentzkraft',
      'Beide Ionensorten kreisen nur auf der Stelle und erwärmen das Meerwasser zum Sieden'
    ],
    correct: 0,
    hint: 'Na⁺ wandert im elektrischen Querfeld zum Minuspol (rechte Hand!), Cl⁻ wandert genau ENTGEGENGESETZT zum Pluspol (linke Hand!) – prüfe beide Mittelfinger!',
    explanation: 'Umgekehrte Ladung UND umgekehrte Driftbewegung ergeben zweimaligen Vorzeichenwechsel: Auf beide Ionenarten wirkt F_L in dieselbe Strahlrichtung!'
  },
  {
    q: 'Ein kleiner Elektromotor wird an U = 25 V betrieben, nimmt dabei I = 3,0 A auf und hebt in t = 10 s ein Massestück von m = 30 kg gleichförmig um h = 2,0 m nach oben (g ≈ 10 m/s²). Wie groß ist der Gesamtwirkungsgrad dieser Seilwinde?',
    options: [
      '80 % (600 J Hubarbeit aus 750 J elektrischer Energie)',
      '50 % (375 J Hubarbeit aus 750 J elektrischer Energie)',
      '95 % (712,5 J Hubarbeit aus 750 J elektrischer Energie)',
      '40 % (300 J Hubarbeit aus 750 J elektrischer Energie)'
    ],
    correct: 0,
    hint: 'Zugeführte elektrische Energie E_el = U · I · t = 25 · 3 · 10 = 750 J. Mechanische Hubarbeit E_Hub = m · g · h = 30 · 10 · 2 = 600 J!',
    explanation: 'η = E_Hub / E_el = 600 J / 750 J = 4 / 5 = 0,80 = 80 %.'
  },
  {
    q: 'Zwei parallele Hochstromschienen in einem Umspannwerk liegen im Abstand r nebeneinander und führen bei einem Kurzschluss gewaltige Ströme in ENTGEGENGESETZTER Richtung (Hin- und Rückleiter). Welche enorme mechanische Belastung wirkt auf die Halterungen?',
    options: [
      'Die beiden Schienen stoßen einander mit gewaltiger Kraft ab und versuchen sich auseinanderzubiegen',
      'Die beiden Schienen ziehen einander stark an und schlagen in der Mitte zusammen',
      'Auf starre Stromschienen wirken überhaupt keine magnetischen Kräfte',
      'Die Schienen werden nur in Längsrichtung nach Norden verschoben'
    ],
    correct: 0,
    hint: 'Gleichgerichtete Parallelströme ziehen sich an – entgegengesetzt gerichtete Ströme (Hin- und Rückleiter) tun das genaue Gegenteil!',
    explanation: 'Antiparallele Ströme stoßen sich magnetisch ab; da I sowohl das Feld B als auch die Kraft B·I·l bestimmt, wächst diese Kraft sogar mit I²!'
  },
  {
    q: 'Carolin fährt mit ihrem E-Bike (Akkuspannung U = 36 V) zügig einen Berg hinauf. Ihr bürstenloser Nabenmotor arbeitet mit η = 80 % Wirkungsgrad und gibt am Hinterrad genau P_mech = 288 W mechanische Antriebsleistung ab. Welche elektrische Stromstärke I fließt dabei aus dem Akku?',
    options: [
      '10 A',
      '8 A',
      '6,4 A',
      '12,5 A'
    ],
    correct: 0,
    hint: '1. Elektrische Aufnahmeleistung P_el = P_mech / η = 288 W / 0,80 = 360 W.  2. Aus P_el = U · I folgt I = 360 W / 36 V!',
    explanation: 'Für 288 W am Rad benötigt der Motor bei 80 % Wirkungsgrad P_el = 360 W. Bei U = 36 V fließt also ein Strom von I = 360 W / 36 V = 10 A.'
  }
];