// js/questions/world2.js
// WELT 2: Thermodynamik II (Längen-ausbalancierte Fassung – kein Erraten über die Textlänge möglich!)
// Teil 1 (Fragen 1 - 50)

export const QUESTIONS_W2 = [
  // --- A. GRUNDPRINZIP WÄRMEENERGIE & WÄRMELEITUNG (1 - 18) ---
  {
    q: 'In welche Richtung fließt thermische Energie (Wärme) von ganz allein, wenn sich zwei unterschiedlich warme Körper berühren?',
    options: [
      'Stets vom wärmeren Körper zum kälteren Körper.',
      'Stets vom kälteren Körper zum wärmeren Körper.',
      'Immer vom schwereren Körper zum leichteren Körper.',
      'Gleichmäßig in beide Richtungen ohne Temperaturausgleich.'
    ],
    correct: 0,
    hint: 'Es gibt in der Physik keinen „Kältestrom“ – nur Wärmeenergie wandert!',
    explanation: 'Wärme fließt von selbst stets vom Ort höherer Temperatur zum Ort niedrigerer Temperatur, bis das thermische Gleichgewicht erreicht ist.'
  },
  {
    q: 'Wann endet der Wärmeaustausch zwischen einer heißen Tasse Tee und der kühleren Zimmerluft?',
    options: [
      'Sobald Tee und Zimmerluft dieselbe Temperatur erreicht haben.',
      'Erst dann, wenn der Tee bis auf genau 0 °C abgekühlt ist.',
      'Immer nach exakt fünfzehn Minuten, unabhängig vom Raum.',
      'Erst wenn der Tee deutlich kälter als die Zimmerluft ist.'
    ],
    correct: 0,
    hint: 'Ohne Temperaturunterschied gibt es keinen Netto-Wärmestrom mehr!',
    explanation: 'Im thermischen Gleichgewicht haben Tee und Raumluft dieselbe Temperatur (z. B. 20 °C); danach kühlt der Tee von allein nicht weiter ab.'
  },
  {
    q: 'Welche offizielle SI-Einheit hat die Wärmeenergie Q in der Physik?',
    options: [
      'Joule (J)',
      'Kelvin (K)',
      'Newton (N)',
      'Celsius (°C)'
    ],
    correct: 0,
    hint: 'Temperatur misst man in K oder °C – aber Wärme ist eine Energie!',
    explanation: 'Thermische Energie (Wärme Q) wird wie jede Energie in Joule (J) bzw. Kilojoule (1 kJ = 1000 J) angegeben.'
  },
  {
    q: 'Wie funktioniert „Wärmeleitung“ auf der Ebene der kleinsten Teilchen?',
    options: [
      'Schwingende Teilchen stoßen Nachbarteilchen an, bleiben aber an ihrem Platz.',
      'Heiße Atome wandern einmal komplett vom heißen zum kalten Ende des Stabs.',
      'Unsichtbare Lichtwellen leuchten geradlinig mitten durch das feste Metall.',
      'Die Teilchen geben ihre Masse ab und schicken stattdessen Schallwellen los.'
    ],
    correct: 0,
    hint: 'Stell dir eine Reihe dicht stehender Schüler vor, die sich anrempeln, aber auf ihrem Platz stehen bleiben!',
    explanation: 'Bei der Wärmeleitung wird Bewegungsenergie von Teilchen zu Teilchen durch Stöße (und in Metallen zusätzlich durch freie Elektronen) übertragen, ohne dass Stoff transportiert wird.'
  },
  {
    q: 'Welcher der folgenden Stoffe ist der BESTE Wärmeleiter?',
    options: [
      'Kupfer',
      'Buchenholz',
      'Styropor',
      'Ruhende Luft'
    ],
    correct: 0,
    hint: 'Aus welchem Material bestehen oft die Böden hochwertiger Kochtöpfe oder Kühlkörper im Computer?',
    explanation: 'Metalle – insbesondere Silber, Kupfer und Aluminium – leiten Wärme hervorragend, weil ihre frei beweglichen Elektronen Energie extrem schnell weitergeben.'
  },
  {
    q: 'Warum haben Kochtöpfe aus Metall fast immer Griffe aus Kunststoff oder Holz?',
    options: [
      'Kunststoff und Holz leiten Wärme schlecht und schützen vor Verbrennungen.',
      'Kunststoff ist deutlich schwerer als Stahl und gibt dem Topf festen Halt.',
      'Massive Metallgriffe würden schon auf einer normalen Herdplatte schmelzen.',
      'Holz und Kunststoff geben die Hitze schneller an die kühle Zimmerluft ab.'
    ],
    correct: 0,
    hint: 'Soll die Hitze vom kochenden Topfboden schnell in deine Finger geleitet werden?',
    explanation: 'Schlechte Wärmeleiter (Wärmeisolatoren) wie Kunststoff oder Holz bremsen den Wärmestrom vom heißen Topf zu den Händen zuverlässig ab.'
  },
  {
    q: 'Ein Metalllöffel, ein Holzlöffel und ein Plastiklöffel stehen gleichzeitig in einer heißen Suppe (80 °C). Welcher Griff wird oben zuerst heiß?',
    options: [
      'Der Griff des Metalllöffels',
      'Der Griff des Holzlöffels',
      'Der Griff des Plastiklöffels',
      'Alle drei Griffe gleichzeitig'
    ],
    correct: 0,
    hint: 'Welches der drei Materialien besitzt frei bewegliche Elektronen zur raschen Wärmeleitung?',
    explanation: 'Metall ist ein sehr guter Wärmeleiter und transportiert die Wärmeenergie aus der Suppe rasch den Stiel hinauf.'
  },
  {
    q: 'Warum halten ein dicker Wollpullover, eine Daunenjacke oder Styropor im Winter so warm?',
    options: [
      'Eingeschlossene ruhende Luft in den Poren leitet Wärme extrem schlecht.',
      'Wollfasern und Daunenfedern erzeugen durch Reibung aktiv eigene Heizwärme.',
      'Die feinen Federn wandeln kalte Außenluft chemisch in warme Innenluft um.',
      'Luftpolster in der Kleidung saugen Sonnenwärme wie ein starker Magnet an.'
    ],
    correct: 0,
    hint: 'Wenn du denselben Pullover im Sommer über einen Eisblock legst, schmilzt das Eis übrigens langsamer!',
    explanation: 'Kleidung erzeugt selbst keine Wärme! Die eingeschlossenen Luftpolster isolieren lediglich hervorragend und verhindern, dass deine Körperwärme nach außen abfließt.'
  },
  {
    q: 'Ein Eisblock wird dick in eine Winter-Daunenjacke eingewickelt, ein zweiter gleicher Eisblock liegt unverpackt daneben im warmen Zimmer. Welcher schmilzt schneller?',
    options: [
      'Der unverpackte Eisblock schmilzt deutlich schneller.',
      'Der eingepackte Eisblock in der warmen Jacke schmilzt schneller.',
      'Beide Eisblöcke schmelzen im selben Zimmer exakt gleich schnell.',
      'Der unverpackte Eisblock kühlt sich an der Luft sogar weiter ab.'
    ],
    correct: 0,
    hint: 'Eine Isolierung bremst JEDEN Wärmestrom – diesmal will die Wärme aus der warmen Zimmerluft zum kalten Eis!',
    explanation: 'Daunenjacken sind Wärmedämmstoffe: Sie erzeugen keine Hitze, sondern bremsen den Wärmefluss von der warmen Raumluft zum kalten Eis.'
  },
  {
    q: 'Warum plustern Vögel im kalten Winter ihr Gefieder kugelig auf?',
    options: [
      'Sie schließen so eine dickere Schicht ruhender Luft als Wärmedämmung ein.',
      'Durch das größere Volumen wirkt die kalte Winterluft weniger dicht auf sie.',
      'Aufgestellte Federn lassen kalten Wind schneller bis direkt an die Haut.',
      'Vogelfedern dehnen sich bei Minusgraden genau wie ein Bimetallstreifen aus.'
    ],
    correct: 0,
    hint: 'Welcher unsichtbare „Isolierstoff“ steckt zwischen den aufgeplusterten Federn?',
    explanation: 'Je dicker das eingeschlossene Polster aus ruhender Luft im Gefieder ist, desto weniger Körperwärme verliert der Vogel durch Wärmeleitung.'
  },
  {
    q: 'Wie gut leitet ruhendes flüssiges Wasser die Wärme (wenn keine Durchmischung stattfindet)?',
    options: [
      'Ruhendes Wasser ist ein schlechter Wärmeleiter.',
      'Ruhendes Wasser leitet Wärme besser als Silber.',
      'Ruhendes Wasser leitet genauso gut wie Aluminium.',
      'Ruhendes Wasser lässt keinerlei Wärmeleitung zu.'
    ],
    correct: 0,
    hint: 'Denke an das Experiment: Oben im schrägen Reagenzglas kocht das Wasser bereits, während unten ein beschwerter Eiswürfel kaum schmilzt!',
    explanation: 'Ruhendes Wasser leitet Wärme erstaunlich schlecht. Im Alltag wird Wasser im Topf nur deshalb schnell überall warm, weil man es VON UNTEN erhitzt und Strömung einsetzt!'
  },
  {
    q: 'Im schrägen Reagenzglas liegt unten ein beschwerter Eiswürfel in kaltem Wasser. Nun erhitzt man mit dem Brenner NUR das Wasser ganz oben am Rand. Was passiert?',
    options: [
      'Oben kocht das Wasser, während das Eis unten lange kaum schmilzt.',
      'Das Eis unten schmilzt sofort, bevor das Wasser oben überhaupt warm wird.',
      'Das gesamte Wasser im Glas gefriert durch den Eiswürfel schlagartig durch.',
      'Das heiße Wasser sinkt sofort nach unten und löst den Eiswürfel rasch auf.'
    ],
    correct: 0,
    hint: 'Das heiße, leichtere Wasser oben kann nicht nach unten sinken (keine Konvektion) – es bleibt nur Wärmeleitung!',
    explanation: 'Dieses Schlüsselexperiment beweist: Ohne Durchmischung (Konvektion) leitet Wasser die Wärme von oben nach unten extrem schlecht.'
  },
  {
    q: 'Warum fühlt sich im 20 °C warmen Badezimmer der Fliesenboden an nackten Füßen kalt an, der Badeteppich daneben aber warm?',
    options: [
      'Die Fliese leitet die Wärme deiner Fußsohlen viel schneller ab als der Teppich.',
      'Keramikfliesen sind immer rund zehn Grad kälter als die Luft im selben Zimmer.',
      'Der weiche Teppich erzeugt durch den Druck deiner Füße aktiv eigene Heizwärme.',
      'Glatte Steinoberflächen strahlen kontinuierlich Kälte nach oben an die Haut ab.'
    ],
    correct: 0,
    hint: 'Miss im Geiste mit einem Thermometer: Nach Stunden im selben Raum haben Fliese und Matte exakt dieselbe Temperatur (20 °C)!',
    explanation: 'Gute Wärmeleiter (Fliese, Metall) entziehen der warmen Haut rasch Wärmeenergie – unsere Temperatursensoren melden diesen schnellen Wärmeverlust als „kalt“.'
  },
  {
    q: 'Welche Umgebung verhindert Wärmeleitung sogar VOLLSTÄNDIG?',
    options: [
      'Ein luftleeres Vakuum',
      'Ein massiver Silberblock',
      'Kaltes Meerwasser',
      'Feuchtes Mauerwerk'
    ],
    correct: 0,
    hint: 'Wärmeleitung braucht Teilchen, die ihre Nachbarn anstoßen. Was ist, wenn gar keine Teilchen da sind?',
    explanation: 'Ohne Materieteilchen gibt es keine Teilchenstöße – im Vakuum ist Wärmeleitung (ebenso wie Konvektion) physikalisch unmöglich.'
  },
  {
    q: 'Warum kühlt man in einem völlig durchnässten Pullover viel schneller aus als in einem trockenen Pullover?',
    options: [
      'Wasser verdrängt die isolierende Luft und leitet Wärme viel schneller nach außen.',
      'Regenwasser hat unabhängig vom Wetter immer eine Temperatur knapp über 0 °C.',
      'Nasse Woll- und Baumwollfasern ziehen sich zusammen und erzeugen Kältestrahlung.',
      'Trockene Luft leitet Körperwärme deutlich schneller ab als flüssiges Regenwasser.'
    ],
    correct: 0,
    hint: 'Was steckte vorher in den Poren des Pullovers (Luft) und was steckt jetzt darin (Wasser)?',
    explanation: 'Wasser leitet Wärme rund 25-mal besser als ruhende Luft (zudem entzieht Verdunstung Wärme) – nasse Kleidung verliert daher fast ihre gesamte Dämmwirkung.'
  },
  {
    q: 'An vier gleich langen Stäben aus Kupfer, Aluminium, Eisen und Glas klebt am Ende mit Wachs je eine Kugel. Die anderen Enden werden gleichzeitig erhitzt. Wo fällt die Kugel ZUERST ab?',
    options: [
      'Am Stab aus Kupfer',
      'Am Stab aus Glas',
      'Am Stab aus Eisen',
      'An allen vier Stäben zugleich'
    ],
    correct: 0,
    hint: 'Rangfolge der Wärmeleitfähigkeit hier: Kupfer > Aluminium > Eisen >> Glas!',
    explanation: 'Kupfer besitzt von diesen vier Stoffen die höchste Wärmeleitfähigkeit und transportiert die Hitze am schnellsten zum Wachstropfen.'
  },
  {
    q: 'Warum besitzen moderne Energiesparfenster zwei oder drei Glasscheiben mit einer ruhenden Gasschicht (z. B. Argon oder Luft) dazwischen?',
    options: [
      'Die eingeschlossene ruhende Gasschicht leitet Wärme extrem schlecht nach außen.',
      'Mehrere dicke Scheiben erhöhen das Gewicht, damit kalter Wind nicht eindringt.',
      'Eine einzelne Glasscheibe würde im Winter kein sichtbares Sonnenlicht durchlassen.',
      'Das Edelgas zwischen den Scheiben erzeugt bei Frost aktiv eigene Heizenergie.'
    ],
    correct: 0,
    hint: 'Edelgase wie Argon leiten Wärme sogar noch schlechter als trockene Luft!',
    explanation: 'Glas allein dämmt nur mäßig; erst die eingeschlossenen, dünnen Schichten aus ruhendem Gas machen Isolierglasfenster zu hervorragenden Wärmedämmern.'
  },
  {
    q: 'Wickelt man ein Blatt Papier ganz straff und faltenfrei um einen massiven Kupferstab und hält es kurz in eine Kerzenflamme, brennt das Papier nicht sofort an. Warum?',
    options: [
      'Das Kupfer leitet die Hitze sofort vom Papier weg, sodass die Zündtemperatur nicht erreicht wird.',
      'Kupfer erzeugt in der Flamme ein magnetisches Schutzfeld, das offenes Feuer sofort erstickt.',
      'Gewöhnliches Schreibpapier entzündet sich grundsätzlich erst bei Temperaturen über 1.500 °C.',
      'Eng gewickeltes Papier reflektiert die gesamte Wärme der Kerzenflamme wie ein Silberspiegel.'
    ],
    correct: 0,
    hint: 'Wohin verschwindet die Hitze der Flamme, wenn direkt hinter dem dünnen Papier ein exzellenter Wärmeleiter anliegt?',
    explanation: 'Solange der massive Kupferstab die Wärme sofort ableitet, bleibt das eng anliegende Papier unter seiner Entzündungstemperatur (ca. 230 °C).'
  },

  // --- B. WÄRMESTRÖMUNG / KONVEKTION (19 - 34) ---
  {
    q: 'Was versteht man in der Physik unter „Wärmeströmung“ (Konvektion)?',
    options: [
      'Den Transport von Wärmeenergie gemeinsam mit strömenden Flüssigkeiten oder Gasen.',
      'Die Weitergabe von Schwingungsenergie durch ein festes Metallgitter ohne Strömung.',
      'Die geradlinige Ausbreitung unsichtbarer Infrarotwellen durch das leere Weltall.',
      'Das langsame Erstarren einer geschmolzenen Flüssigkeit bei konstanter Temperatur.'
    ],
    correct: 0,
    hint: 'Hier bleiben die Teilchen NICHT auf ihrem Platz, sondern nehmen ihre Wärme wie im Bus auf die Reise mit!',
    explanation: 'Bei der Konvektion strömt erwärmtes Gas oder erwärmte Flüssigkeit selbst von einem Ort zum anderen und transportiert dabei die thermische Energie.'
  },
  {
    q: 'In welchen Medien kann Wärmeströmung (Konvektion) überhaupt stattfinden?',
    options: [
      'Nur in Flüssigkeiten und Gasen',
      'Nur in festen Metallen und Glas',
      'Nur im luftleeren Vakuum des Alls',
      'In allen Festkörpern wie Gestein'
    ],
    correct: 0,
    hint: 'Können die Teilchen in einem festen Ziegelstein als Strömung im Kreis herumschwimmen?',
    explanation: 'Da für Konvektion Teilchen über weite Strecken strömen müssen, tritt sie nur in beweglichen Medien – also Flüssigkeiten und Gasen – auf.'
  },
  {
    q: 'Warum steigt erwärmte Luft über einem Heizkörper oder einer Kerzenflamme von selbst nach oben?',
    options: [
      'Sie dehnt sich aus, hat eine kleinere Dichte als kalte Luft und erfährt Auftrieb.',
      'Warme Luftmoleküle werden vom Magnetfeld der Erde grundsätzlich nach oben abgestoßen.',
      'In jedem Heizkörper bläst ein kleiner Lüfter die erwärmte Luft senkrecht zur Decke.',
      'Erwärmte Luft zieht sich zusammen, bekommt eine höhere Dichte und drückt nach oben.'
    ],
    correct: 0,
    hint: 'Erinnere dich an Welt 1: Größeres Volumen bei gleicher Masse bedeutet kleinere Dichte!',
    explanation: 'Erwärmte Luft hat eine geringere Dichte als die kühlere Zimmerluft ringsum; die schwerere Kaltluft schiebt sich darunter und drückt die Warmluft nach oben.'
  },
  {
    q: 'Warum montiert man Heizkörper in Wohnräumen fast immer UNTEN in Bodennähe statt knapp unter der Zimmerdecke?',
    options: [
      'Aufsteigende Warmluft setzt von unten eine Umwälzung im gesamten Zimmer in Gang.',
      'Oben unter der Zimmerdecke würde das Heizungswasser in den Rohren sofort einfrieren.',
      'Warme Luft ist schwerer als kalte Luft und würde von der Decke hart herabfallen.',
      'Unten an der Wand verbraucht derselbe Heizkörper nur halb so viel warmes Wasser.'
    ],
    correct: 0,
    hint: 'Was würde passieren, wenn der Heizkörper ganz oben unter der Decke hinge? Wohin will warme Luft?',
    explanation: 'Hinge die Heizung an der Decke, bliebe das leichte Warmluftpolster oben kleben und der Boden bliebe kalt! Unten montiert treibt sie einen Konvektionskreislauf durchs ganze Zimmer an.'
  },
  {
    q: 'Wo sollte man in einem Kühlschrank das Kühlelement anbringen, wenn der gesamte Innenraum allein durch natürliche Konvektion gekühlt werden soll?',
    options: [
      'Möglichst weit oben, weil abgekühlte Luft dichter wird und nach unten sinkt.',
      'Ganz unten am Boden, weil abgekühlte Luft leichter wird und nach oben steigt.',
      'Außen unter dem Fußboden des Geräts, damit die Kälte durch Konvektion aufsteigt.',
      'Die Einbauhöhe spielt keine Rolle, weil kalte Luft sich nicht von selbst bewegt.'
    ],
    correct: 0,
    hint: 'Drehe das Heizungs-Prinzip um: Wohin bewegt sich kalte, dichtere Luft?',
    explanation: 'Kalte Luft zieht sich zusammen, hat eine höhere Dichte und sinkt nach unten ab, während wärmere Luft von unten nach oben zum Kühlelement nachströmt.'
  },
  {
    q: 'Warum tauen Tiefkühlwaren in flachen, oben offenen Supermarkt-Kühltruhen nicht sofort auf, obwohl gar kein Deckel darauf liegt?',
    options: [
      'Die kalte Luft hat eine hohe Dichte und bleibt stabil unten in der Truhe liegen.',
      'Tiefgefrorene Verpackungen geben ein Schutzgas ab, das jede Raumwärme reflektiert.',
      'Warme Supermarktluft ist schwerer als Kaltluft, wird aber magnetisch ferngehalten.',
      'Offene Kühltruhen erzeugen ein Vakuum über der Ware, das Wärmeleitung verhindert.'
    ],
    correct: 0,
    hint: 'Solange niemand kräftig Luft hineinwedelt, bleibt dichtere Kaltluft wie ein kleiner See am Boden einer Wanne liegen!',
    explanation: 'Wegen ihrer höheren Dichte kann die kalte Luft nicht nach oben aus der Truhe steigen – geschlossene Glastüren sparen durch weniger Luftwirbel aber trotzdem deutlich Strom.'
  },
  {
    q: 'An einem sonnigen Sommertag weht am Strand tagsüber oft ein frischer „Seewind“ VOM MEER ZUM LAND. Wie entsteht er?',
    options: [
      'Über dem schnell erhitzten Land steigt Luft auf und kühle Meeresluft strömt am Boden nach.',
      'Die anrollenden Meereswellen schieben die Luftmassen wie große Schaufeln auf den Strand.',
      'Über dem kalten Meerwasser steigt heiße Luft auf und drückt den Wind in Richtung Küste.',
      'Durch die Erddrehung weht Wind an allen Küsten der Welt tagsüber immer landeinwärts.'
    ],
    correct: 0,
    hint: 'Sand am Strand wird mittags glühend heiß, das Meerwasser bleibt kühl – wo steigt also die Luft auf?',
    explanation: 'Über dem heißen Erdboden steigt Warmluft auf (Tiefdruck am Boden); vom kühleren Meer strömt dichtere Luft bodennah nach – ein riesiger natürlicher Konvektionskreislauf!'
  },
  {
    q: 'In welche Richtung dreht sich der Küstenwind am Meer oft in einer klaren NACHT („Landwind“)?',
    options: [
      'Vom schnell abgekühlten Land hinaus auf das nachts noch wärmere Meer.',
      'Weiterhin vom Meer zum Land, weil Wasser nachts schneller auskühlt als Sand.',
      'Senkrecht vom Boden in die Wolken, sodass am Strand völlige Windstille herrscht.',
      'Immer parallel zur Strandlinie von Norden nach Süden ohne Luftaustausch.'
    ],
    correct: 0,
    hint: 'Wasser speichert Wärme lange – nachts ist das Meer plötzlich wärmer als der ausgekühlte Strand!',
    explanation: 'Nachts kehrt sich der Konvektionskreislauf um: Über dem milderen Meer steigt Luft auf, und vom rasch abgekühlten Land weht der Landwind aufs Wasser hinaus.'
  },
  {
    q: 'Wie nutzen Segelflugzeuge und Greifvögel die Konvektion, um ohne Motor oder Flügelschlag hoch in den Himmel zu steigen?',
    options: [
      'Sie kreisen in aufsteigenden Warmluftsäulen über sonnenbeschienenen Bodenflächen.',
      'Sie lassen sich direkt vom Strahlungsdruck des Sonnenlichts nach oben schieben.',
      'Sie fliegen gezielt über kalte Seen, weil dort abgekühlte Luft steil aufsteigt.',
      'Sie nutzen die Wärmeleitung der Luftschichten unterhalb geschlossener Wolken.'
    ],
    correct: 0,
    hint: 'Dunkle Äcker oder Felswände heizen die Luft darüber stark auf – was macht diese Warmluftblase?',
    explanation: 'Aufsteigende Warmluftblasen und -säulen heißen in der Fliegerei „Thermik“ und tragen Vögel sowie Segelflugzeuge hunderte Meter in die Höhe.'
  },
  {
    q: 'Warum erhitzt eine Herdplatte das Wasser im Kochtopf immer VON UNTEN statt über einen beheizten Deckel von oben?',
    options: [
      'Unten erwärmtes Wasser steigt durch Konvektion auf und durchmischt den ganzen Topf.',
      'Metalle wie Edelstahl können Wärme grundsätzlich nur von unten nach oben leiten.',
      'Bei Erwärmung von oben würde das Wasser bereits bei 40 °C vollständig verdampfen.',
      'Kaltes Wasser am Boden würde eine Heizplatte oben auf dem Deckel sofort abkühlen.'
    ],
    correct: 0,
    hint: 'Denke an den Reagenzglas-Versuch mit dem Eiswürfel unten: Von oben erhitzt gäbe es keine Konvektion!',
    explanation: 'Da Wasser ein schlechter Wärmeleiter ist, sorgt erst die Konvektionsströmung bei Erwärmung von unten für ein schnelles, gleichmäßiges Aufheizen.'
  },
  {
    q: 'Worin besteht der Unterschied zwischen „freier Konvektion“ und „erzwungener Konvektion“?',
    options: [
      'Freie Konvektion entsteht durch Dichteunterschiede, erzwungene durch Pumpen oder Lüfter.',
      'Freie Konvektion tritt nur in Gasen auf, erzwungene ausschließlich in festen Metallen.',
      'Freie Konvektion funktioniert auch im Vakuum, erzwungene benötigt dagegen Luftteilchen.',
      'Freie Konvektion überträgt Kälte nach unten, erzwungene überträgt nur Strahlungswärme.'
    ],
    correct: 0,
    hint: 'Vergleiche die aufsteigende Luft über einer Kerze mit einem Haartrockner (Föhn) oder der Umwälzpumpe einer Zentralheizung!',
    explanation: 'Sobald ein Gebläse (Föhn, PC-Lüfter, Umluftofen) oder eine Pumpe (Zentralheizung) den Wärmestrom aktiv antreibt, spricht man von erzwungener Konvektion.'
  },
  {
    q: 'Wie gelangt in einer klassischen Haus-Zentralheizung die Wärme vom Heizkessel im Keller bis in die Heizkörper im Dachgeschoss?',
    options: [
      'Eine Pumpe befördert erhitztes Wasser durch Rohrleitungen im Kreislauf zu den Heizkörpern.',
      'Massive Kupferstangen leiten die Wärme ohne Flüssigkeit allein durch Wärmeleitung hinauf.',
      'Heiße Abgase des Brenners strömen offen durch das Treppenhaus in die oberen Wohnräume.',
      'Infrarotspiegel in leeren Kunststoffrohren lenken Wärmestrahlung um die Ecken nach oben.'
    ],
    correct: 0,
    hint: 'In den Heizungsrohren zirkuliert warmes Wasser im Kreislauf (Vorlauf und Rücklauf)!',
    explanation: 'Eine Umwälzpumpe transportiert das heiße Wasser (erzwungene Konvektion) zu den Heizkörpern; dort erwärmt es über Luftkonvektion und Strahlung die Zimmer.'
  },
  {
    q: 'Warum gart eine Pizza im Backofen bei „Umluft“ schon mit 180 °C genauso schnell wie bei „Ober-/Unterhitze“ mit 200 °C?',
    options: [
      'Der Ventilator bewegt die Heißluft ständig ums Backgut und beschleunigt die Wärmeabgabe.',
      'Das rotierende Lüfterrad erzeugt durch Luftreibung zusätzliche 40 °C im gesamten Backofen.',
      'Bei eingeschalteter Umluft sendet die Ofenwand doppelt so viel Infrarotstrahlung nach innen.',
      'Der Luftstrom erhöht den Gasdruck im Backofen wie in einem geschlossenen Schnellkochtopf.'
    ],
    correct: 0,
    hint: 'Bewegte Luft reißt die kühlere Grenzschicht direkt über der kalten Pizza weg und führt ständig frische Heißluft nach!',
    explanation: 'Erzwungene Konvektion durch den Umluftventilator beschleunigt den Wärmeübergang auf das Gargut deutlich.'
  },
  {
    q: 'Warum darf der Gaszwischenraum zwischen den Scheiben eines Isolierglasfensters NICHT zu breit sein (optimal sind ca. 14 mm statt 15 cm)?',
    options: [
      'In einem zu breiten Spalt setzt Konvektion ein und schaufelt Wärme zur kalten Außenscheibe.',
      'Ab fünf Zentimetern Schichtdicke lässt Luft kaum noch sichtbares Tageslicht ins Wohnzimmer.',
      'Dicke Luftschichten ziehen sich im Winter so stark zusammen, dass beide Scheiben zerspringen.',
      'Breite Luftpolster leiten Wärme durch Teilchenstöße genauso schnell weiter wie massives Metall.'
    ],
    correct: 0,
    hint: 'Luft isoliert nur dann extrem gut, wenn sie RUHT und nicht im Kreis strömen kann!',
    explanation: 'In schmalen Zwischenräumen bremst die Reibung die Luftbewegung aus; in zu breiten Spalten bildet sich eine Konvektionswalze und verschlechtert die Dämmung.'
  },
  {
    q: 'Du öffnest im Winter kurz die Tür vom warmen Wohnzimmer zum kalten Flur und hältst eine Kerze einmal unten an die Schwelle und einmal oben an den Türrahmen. Wohin zeigen die Flammen?',
    options: [
      'Unten flackert sie ins warme Zimmer hinein, oben hinaus in den kalten Flur.',
      'Unten flackert sie hinaus in den kalten Flur, oben hinein ins warme Zimmer.',
      'Sowohl unten am Boden als auch oben am Rahmen flackert sie in den kalten Flur.',
      'Sowohl unten am Boden als auch oben am Rahmen bleibt die Flamme kerzengerade.'
    ],
    correct: 0,
    hint: 'Kalte Luft ist dichter und fließt am Boden entlang; warme Luft ist leichter und entweicht unter der Decke!',
    explanation: 'In der offenen Tür entsteht sofort eine Konvektionswalze: Unten strömt schwere Kaltluft ins Zimmer, oben entweicht leichte Warmluft in den Flur.'
  },
  {
    q: 'Warum brennt eine Kerzenflamme in der Schwerelosigkeit einer Raumstation nur als winzige, schwach bläuliche Kugel und erstickt fast von selbst?',
    options: [
      'Ohne Schwerkraft fehlt der Auftrieb: Heiße Abgase steigen nicht ab und Frischluft strömt kaum nach.',
      'In der Kabine einer Raumstation befindet sich deutlich weniger Sauerstoff als auf der Erdoberfläche.',
      'Flüssiges Kerzenwachs gefriert in Schwerelosigkeit sofort und kann nicht mehr in den Docht steigen.',
      'Ohne Erdanziehung breitet sich Wärmestrahlung nicht mehr geradlinig von der heißen Flamme weg aus.'
    ],
    correct: 0,
    hint: 'Warum hat eine Kerzenflamme auf der Erde überhaupt ihre längliche Tropfenform nach oben?',
    explanation: 'Die typische längliche Kerzenflamme entsteht erst durch aufsteigende Konvektion im Schwerefeld! In Schwerelosigkeit fehlt dieser Dichte-Auftrieb komplett.'
  },

  // --- C. WÄRMESTRAHLUNG / INFRAROTSTRAHLUNG (35 - 50) ---
  {
    q: 'Zwischen Sonne und Erde liegen rund 150 Millionen Kilometer luftleeres Vakuum. Auf welchem Weg erreicht uns die Sonnenwärme?',
    options: [
      'Ausschließlich durch Wärmestrahlung',
      'Ausschließlich durch Wärmeleitung',
      'Ausschließlich durch Wärmeströmung',
      'Zu gleichen Teilen auf allen drei Wegen'
    ],
    correct: 0,
    hint: 'Wärmeleitung und Konvektion brauchen Materieteilchen – welche dritte Übertragungsart kommt ganz ohne Teilchen aus?',
    explanation: 'Nur Wärmestrahlung (elektromagnetische Wellen) benötigt kein Trägermedium und durchquert das Vakuum des Weltalls mit Lichtgeschwindigkeit.'
  },
  {
    q: 'Du sitzt im Winter seitlich neben einem Lagerfeuer. Obwohl Rauch und Heißluft senkrecht nach oben steigen, wird dein Gesicht sofort warm – und hinter einem vorgehaltenen Brett sofort wieder kühl. Warum?',
    options: [
      'Die Wärme erreicht dich seitlich geradlinig als abschattbare Wärmestrahlung.',
      'Heiße Luft strömt vom Feuer waagerecht gegen den Wind direkt in dein Gesicht.',
      'Kalte Winterluft leitet Wärme zur Seite hin genauso schnell wie ein Kupferstab.',
      'Das vorgehaltene Holzbrett sendet aktive Kältestrahlen auf deine Gesichtshaut.'
    ],
    correct: 0,
    hint: 'Wärmestrahlung breitet sich geradlinig mit Lichtgeschwindigkeit aus und wirft hinter Hindernissen sofort „Wärmeschatten“!',
    explanation: 'Konvektion geht beim Feuer nach oben und Luft leitet schlecht – die sofort spürbare und abschattbare Wärme zur Seite hin ist reine Wärmestrahlung.'
  },
  {
    q: 'Welche Körper senden überhaupt Wärmestrahlung (Infrarotstrahlung) aus?',
    options: [
      'Jeder Körper mit einer Temperatur oberhalb des absoluten Nullpunkts (0 K).',
      'Nur sehr heiße Körper, die bereits sichtbar rot oder gelb zu glühen beginnen.',
      'Ausschließlich selbstleuchtende Himmelskörper wie die Sonne und offene Flammen.',
      'Nur Körper, deren Oberflächentemperatur über dem Siedepunkt von 100 °C liegt.'
    ],
    correct: 0,
    hint: 'Warum erkennt eine Wärmebildkamera im stockdunklen Wald selbst einen Menschen (37 °C) oder sogar einen Fuchs im Schnee?',
    explanation: 'Jeder Körper über 0 K (-273,15 °C) sendet Wärmestrahlung aus – je höher seine Temperatur ist, desto intensiver und kurzwelliger strahlt er.'
  },
  {
    q: 'Wie unterscheiden sich eine MATTSCHWARZE und eine WEISSE bzw. SPIEGELNDE Oberfläche, wenn Sonnenstrahlung auf sie trifft?',
    options: [
      'Schwarz absorbiert fast alle Strahlung und wird heiß; Weiß und Spiegel reflektieren den Großteil.',
      'Spiegelnde Flächen verschlucken die gesamte Strahlung und heizen sich dadurch am stärksten auf.',
      'Farbe und Glanz ändern nur das Aussehen, haben aber keinen Einfluss auf die Erwärmung in der Sonne.',
      'Schwarze Flächen reflektieren das gesamte Infrarotlicht und bleiben in der Sonne besonders kühl.'
    ],
    correct: 0,
    hint: 'Fass im Hochsommer auf dem Parkplatz einmal kurz auf ein schwarzes und auf ein weißes Autodach!',
    explanation: 'Dunkle, matte Oberflächen haben ein hohes Absorptionsvermögen und wandeln fast die gesamte auftreffende Strahlung in innere Wärmeenergie um.'
  },
  {
    q: 'Man füllt kochendes Wasser (100 °C) in eine außen MATTSCHWARZE Metalldose und in eine außen HOCHGLÄNZEND POLIERTE Metalldose (im Schatten). Welche gibt mehr Wärmestrahlung ab und kühlt schneller aus?',
    options: [
      'Die mattschwarze Dose strahlt stärker ab und kühlt schneller aus.',
      'Die blank polierte Dose strahlt stärker ab und kühlt schneller aus.',
      'Beide Dosen strahlen im Schatten exakt gleich viel Wärmeenergie ab.',
      'Schwarze Oberflächen nehmen Strahlung nur auf, geben aber keine ab.'
    ],
    correct: 0,
    hint: 'Kirchhoff’sches Strahlungsgesetz (Leslie-Würfel): Gute Absorber (Schlucker) sind immer auch gute Emitter (Abstrahler)!',
    explanation: 'Oberflächen, die Wärmestrahlung gut absorbieren (mattschwarz), geben im heißen Zustand auch selbst besonders viel Wärmestrahlung ab; blankes Metall strahlt kaum ab!'
  },
  {
    q: 'Warum sind thermische Solarkollektoren auf Hausdächern (zur Erwärmung von Dusch- und Heizwasser) im Inneren tiefschwarz beschichtet?',
    options: [
      'Um möglichst viel Sonnenstrahlung zu absorbieren und in Nutzwärme umzuwandeln.',
      'Damit tief fliegende Flugzeuge nicht durch Spiegelungen vom Hausdach geblendet werden.',
      'Weil schwarzer Farblack die Wärme zehnmal schneller leitet als blankes Kupferrohr.',
      'Damit im Winter keine Konvektionsströmung über der kalten Dachfläche entstehen kann.'
    ],
    correct: 0,
    hint: 'Eine spiegelnde Fläche würde die wertvolle Sonnenenergie ungenutzt in den Himmel zurückwerfen!',
    explanation: 'Die schwarze Absorberbeschichtung sorgt dafür, dass über 90 % der einfallenden Sonnenstrahlung eingefangen und als Wärme an das Wasser abgegeben werden.'
  },
  {
    q: 'Warum sind Häuser auf sonnigen Mittelmeerinseln oft strahlend weiß gestrichen und Tankwagen für Flüssiggas silbern glänzend lackiert?',
    options: [
      'Helle und glänzende Flächen reflektieren Sonnenstrahlung und verhindern starkes Aufheizen.',
      'Weiße Kalkfarbe schließt besonders viel Luft ein und stoppt jede Wärmeleitung der Mauer.',
      'Silber- und Weißlack geben nachts weniger Kältestrahlung an die Innenräume des Hauses ab.',
      'Helle Fassaden heizen die Außenluft stärker auf und erzeugen so kühlenden Aufwind am Dach.'
    ],
    correct: 0,
    hint: 'Reflektierte Strahlung wird gar nicht erst in der Hauswand in Wärme umgewandelt!',
    explanation: 'Hohe Reflexion (Rückwurf der Strahlung) schützt Gebäude, Tanks und Flugzeugrümpfe vor Überhitzung durch starke Sonneneinstrahlung.'
  },
  {
    q: 'Wie schützt die hauchdünne, silbern-golden verspiegelte Rettungsdecke aus dem Erste-Hilfe-Kasten einen Unfallverletzten vor Unterkühlung?',
    options: [
      'Sie reflektiert die Körper-Wärmestrahlung zurück und hält kalten Wind sowie Verdunstung ab.',
      'Die dünne Kunststofffolie enthält dicke Luftkammern, die genauso dämmen wie eine Daunenjacke.',
      'Beim Ausfalten reagiert die Metallschicht mit Sauerstoff und erzeugt eigene chemische Wärme.',
      'Die goldene Außenseite saugt selbst bei Nacht unsichtbare Wärmeleitung aus der kalten Luft.'
    ],
    correct: 0,
    hint: 'Die Folie ist Bruchteile eines Millimeters dünn (kaum Dämmung gegen Wärmeleitung!) – aber sie spiegelt wie Chrom!',
    explanation: 'Die verspiegelte Oberfläche wirft bis zu 90 % der vom Körper abgestrahlten Infrarotstrahlung zurück und stoppt gleichzeitig Auskühlung durch Wind.'
  },
  {
    q: 'Welche drei Vorgänge können grundsätzlich stattfinden, wenn Wärmestrahlung auf einen Körper trifft?',
    options: [
      'Reflexion, Absorption und Transmission (Durchgang)',
      'Konvektion, Diffusion und Kondensation',
      'Sublimation, Verdunstung und Wärmeleitung',
      'Beugung, Gefrieren und thermische Vernichtung'
    ],
    correct: 0,
    hint: 'Ein Spiegel wirft sie zurück, Ruß nimmt sie auf, bestimmte Stoffe lassen sie hindurch!',
    explanation: 'Auftreffende Strahlung teilt sich je nach Material in Reflexion (Rückwurf), Absorption (Aufnahme/Erwärmung) und Transmission (Hindurchgehen) auf.'
  },
  {
    q: 'Wie entsteht die starke Erwärmung in einem gläsernen Gartengewächshaus an sonnigen Tagen (Treibhauseffekt)?',
    options: [
      'Sonnenlicht dringt durchs Glas ein, aber langwellige Wärmestrahlung und Warmluft entweichen kaum.',
      'Die ebenen Glasscheiben bündeln das Sonnenlicht überall wie eine zehnfach vergrößernde Lupe.',
      'Grüne Pflanzenblätter erzeugen bei Lichteinfall durch Fotosynthese große Mengen Heizwärme.',
      'Fensterglas leitet Wärmeenergie aus der kalten Außenluft aktiv von außen nach innen weiter.'
    ],
    correct: 0,
    hint: 'Kurzwelliges sichtbares Licht kommt rein, wird am dunklen Boden zu Wärme + langwelligem Infrarot – und Glas sowie geschlossene Scheiben halten die Energie drinnen!',
    explanation: 'Gewächshausglas lässt sichtbares Sonnenlicht passieren, blockiert aber die langwellige Infrarot-Abstrahlung des Bodens und verhindert das Abziehen der warmen Innenluft.'
  },
  {
    q: 'Wie funktioniert eine Wärmebildkamera (Thermografiekamera) bei Feuerwehr oder Gebäude-Energieberatung?',
    options: [
      'Sie misst die unsichtbare Infrarotstrahlung von Oberflächen und stellt sie als Farbbild dar.',
      'Sie durchleuchtet Hauswände aktiv mit starken Röntgenstrahlen wie in einer Arztpraxis.',
      'Sie misst über einen langen Luftschlauch durch Konvektion die Temperatur vor dem Objektiv.',
      'Sie sendet Ultraschallwellen aus, die von warmen und kalten Wänden verschieden zurückprallen.'
    ],
    correct: 0,
    hint: 'Die Kamera sendet selbst gar nichts aus – sie funktioniert auch bei völliger Dunkelheit rein passiv!',
    explanation: 'Wärmebildkameras registrieren die Eigen-Infrarotstrahlung von Körpern und machen heiße Stellen oder Wärmeverluste an Hausfassaden sofort sichtbar.'
  },
  {
    q: 'Mit welcher Geschwindigkeit breitet sich Wärmestrahlung (Infrarotstrahlung) im Vakuum aus?',
    options: [
      'Mit Lichtgeschwindigkeit (ca. 300.000 km/s)',
      'Mit Schallgeschwindigkeit (ca. 340 m/s)',
      'Mit Orkanwindstärke (ca. 150 km/h)',
      'Mit Düsenjet-Tempo (ca. 2.500 km/h)'
    ],
    correct: 0,
    hint: 'Infrarotstrahlung gehört wie sichtbares Licht, UV-Licht und Radiowellen zu den elektromagnetischen Wellen!',
    explanation: 'Als elektromagnetische Welle legt Wärmestrahlung die 150 Mio. km von der Sonne zur Erde genau wie das sichtbare Licht in rund 8 Minuten und 20 Sekunden zurück.'
  },
  {
    q: 'Warum vereisen Autoscheiben und Wiesen in einer STERNENKLAREN Herbstnacht viel häufiger als in einer dicht BEWÖLKTEN Nacht bei gleicher Abendtemperatur?',
    options: [
      'Ohne Wolken strahlt der Boden viel Wärme ins All ab; Wolken strahlen Wärme wie eine Decke zurück.',
      'Sterne und Mond senden in klaren Nächten eine kühlende Strahlung direkt auf die Erdoberfläche.',
      'Dichte Regenwolken erzeugen durch Reibung der Wassertropfen nachts kräftige eigene Heizwärme.',
      'Bei sternenklarem Himmel strömt kalte Luft aus dem Weltall durch Konvektion auf die Erde herab.'
    ],
    correct: 0,
    hint: 'Wolken wirken nachts für die Infrarotstrahlung des Erdbodens wie eine schützende Bettdecke!',
    explanation: 'Bei klarem Himmel verliert die Erdoberfläche ungehindert Energie durch Infrarot-Abstrahlung ins kalte Weltall; Wolken fangen diese Strahlung auf und strahlen zurück.'
  },
  {
    q: 'Warum sind Metall-Kühlkörper in Computern oder hinter Kühlschränken oft gerippt UND zusätzlich dunkel/schwarz beschichtet?',
    options: [
      'Rippen vergrößern die Fläche für Konvektion, und Schwarz gibt zusätzlich mehr Wärmestrahlung ab.',
      'Schwarze Farbe isoliert das Metall, damit die Hitze im Bauteil sicher eingeschlossen bleibt.',
      'Dunkler Lack verwandelt die Abwärme des Prozessors direkt wieder in nutzbaren Batteriestrom.',
      'Blankes Silber würde durch die warme Zimmerluft sofort schmelzen oder sich stark verbiegen.'
    ],
    correct: 0,
    hint: 'Denke wieder an den Leslie-Würfel: Welche Oberfläche strahlt Wärme besser ab – blankes Silber oder Schwarz?',
    explanation: 'Kühlrippen bieten der vorbeiströmenden Luft viel Kontaktfläche, während die schwarze Oberfläche die Wärmeabgabe per Infrarotstrahlung maximiert.'
  },
  {
    q: 'Du hältst deine Hand 10 cm UNTER eine eingeschaltete heiße Glühlampe (ohne Berührung!) und spürst sofort Wärme. Welche Übertragungsart spürst du dort fast ausschließlich?',
    options: [
      'Wärmestrahlung',
      'Wärmeleitung',
      'Wärmeströmung',
      'Verdunstungswärme'
    ],
    correct: 0,
    hint: 'Warme Luft steigt nach OBEN weg (keine Konvektion nach unten!) und ruhende Luft ist ein extrem schlechter Wärmeleiter!',
    explanation: 'Unterhalb einer Wärmequelle zieht die Konvektion nach oben davon und Luft leitet kaum Wärme – die sofort spürbare Wärme an der Hand ist Wärmestrahlung.'
  },
  {
    q: 'Welche Kurzbeschreibung der drei Wärmeübertragungsarten ist physikalisch komplett RICHTIG?',
    options: [
      'Leitung: Stöße am Platz • Konvektion: strömende Materie • Strahlung: Wellen auch im Vakuum.',
      'Leitung: nur im Vakuum • Konvektion: nur in Festkörpern • Strahlung: nur in Flüssigkeiten.',
      'Leitung: strömende Gase • Konvektion: Infrarotwellen • Strahlung: Teilchenstöße im Metall.',
      'Alle drei Wärmeübertragungsarten benötigen zwingend bewegliche Luft- oder Wasserteilchen.'
    ],
    correct: 0,
    hint: 'Prüfe bei jeder Art: Wandern Teilchen mit (Konvektion), schwingen sie am Platz (Leitung) oder braucht es gar keine Teilchen (Strahlung)?',
    explanation: 'Das Fundament der Wärmelehre: Leitung (Teilchenstöße ohne Stofftransport), Konvektion (Mitnahme durch strömendes Gas/Flüssigkeit) und Strahlung (elektromagnetische Wellen).'
  },
  // --- D. THERMOSKANNE & GEBÄUDEDÄMMUNG (51 - 65) ---
  {
    q: 'Eine Thermoskanne bekämpft alle drei Wärmeübertragungsarten gleichzeitig. Wozu dient das Vakuum zwischen den beiden Gefäßwänden?',
    options: [
      'Es unterbindet Wärmeleitung und Konvektion durch die Seitenwand fast komplett.',
      'Es reflektiert die gesamte Wärmestrahlung wie ein hochglänzender Metallspiegel.',
      'Es erzeugt einen Unterdruck, der den heißen Tee aktiv auf Temperatur nachheizt.',
      'Es verringert ausschließlich das Gesamtgewicht der Kanne für den Transport.'
    ],
    correct: 0,
    hint: 'Welche beiden Wärmeübertragungsarten brauchen unbedingt Materieteilchen?',
    explanation: 'Im luftleeren Zwischenraum (Vakuum) der Doppelwand gibt es keine Gasteilchen – damit sind Wärmeleitung und Konvektion zwischen Innen- und Außenwand ausgeschaltet.'
  },
  {
    q: 'Warum sind die Innenwände des Doppelmantels einer klassischen Thermoskanne zusätzlich silbern verspiegelt?',
    options: [
      'Die Spiegelschicht wirft Wärmestrahlung zurück, die sonst das Vakuum durchquert.',
      'Die glatte Silberschicht verhindert ausschließlich Kalkablagerungen im Teewasser.',
      'Metallische Spiegeloberflächen blockieren die Wärmeleitung mitten durch das Vakuum.',
      'Die Beschichtung dient nur der Optik, damit man das dunkle Vakuum nicht sieht.'
    ],
    correct: 0,
    hint: 'Das Vakuum stoppt Leitung und Konvektion – aber welche dritte Wärmeübertragungsart kommt mühelos durch jedes Vakuum?',
    explanation: 'Wärmestrahlung durchquert auch ein Vakuum problemlos. Die Verspiegelung reflektiert über 90 % dieser Infrarotstrahlung zurück zum heißen Getränk.'
  },
  {
    q: 'Welche thermische Aufgabe hat der dicht schließende Kunststoff- oder Korkdeckel oben auf einer Thermoskanne?',
    options: [
      'Er stoppt aufsteigende Warmluft sowie Verdunstung und leitet selbst kaum Wärme.',
      'Er verhindert nur das Auslaufen beim Kippen, hat aber keinen Einfluss auf Wärme.',
      'Er zieht durch feine Poren warme Umgebungsluft zum Nachheizen in die Flasche.',
      'Er bündelt das sichtbare Tageslicht wie eine Linse zur Erwärmung des Getränks.'
    ],
    correct: 0,
    hint: 'Was passiert mit einer offenen Tasse Tee: Wohin steigt der heiße Dampf sofort auf?',
    explanation: 'Ohne isolierenden Deckel würde die Kanne durch aufsteigende Warmluft (Konvektion) und entweichenden Dampf in kürzester Zeit auskühlen.'
  },
  {
    q: 'Kann man in derselben Thermoskanne im Hochsommer auch eiskalte Limonade (4 °C) stundenlang KALT halten?',
    options: [
      'Ja, denn die Isolierung bremst den Wärmestrom genauso gut von außen nach innen.',
      'Nein, denn die Verspiegelung reflektiert Wärmestrahlung nur von innen nach außen.',
      'Nein, denn das Vakuum im Doppelmantel funktioniert physikalisch nur über 50 °C.',
      'Ja, allerdings nur dann, wenn man die Kanne im Schatten kopfüber auf den Deckel stellt.'
    ],
    correct: 0,
    hint: 'Denke an den Eisblock in der Daunenjacke: Weiß eine Isolierschicht, ob es drinnen oder draußen wärmer ist?',
    explanation: 'Eine Thermoskanne isoliert in beide Richtungen: Im Sommer hindert sie die Außenwärme daran, durch Leitung, Konvektion oder Strahlung zum kalten Getränk vorzudringen.'
  },
  {
    q: 'Wo hat selbst eine intakte Vakuum-Thermoskanne ihre unvermeidliche kleine Schwachstelle (Wärmebrücke)?',
    options: [
      'Oben am Flaschenhals, wo Innen- und Außenwand verbunden sind, sowie am Deckel.',
      'Mitten im luftleeren Vakuum, weil ein Vakuum bei Dunkelheit langsam Wärme leitet.',
      'Genau im Zentrum des Bodens, weil die Erdanziehung die Wärme nach unten zieht.',
      'An der inneren Silberschicht, weil Spiegel nach einer Stunde Wärme absorbieren.'
    ],
    correct: 0,
    hint: 'Die innere Flasche kann ja nicht frei in der Luft schweben – irgendwo muss sie mit der Außenhülle verbunden sein!',
    explanation: 'Am dünnen Flaschenhals berühren sich Innen- und Außenwand; dort kriecht langsam ein kleiner Restwärmestrom durch Wärmeleitung hindurch.'
  },
  {
    q: 'Eine Edelstahl-Thermosflasche bekommt beim Herunterfallen eine Delle. Plötzlich wird beim Einfüllen von heißem Tee die AUSSENWAND sofort heiß! Warum?',
    options: [
      'Luft ist durch einen Riss in den Mantel gelangt und das Vakuum ist zerstört.',
      'Durch die Erschütterung beim Aufprall hat sich die Temperatur des Tees verdoppelt.',
      'Verformter Edelstahl leitet Wärmestrahlung zehnmal stärker durch das Vakuum.',
      'Der Kunststoffdeckel oben schließt durch den Sturz jetzt viel zu luftdicht ab.'
    ],
    correct: 0,
    hint: 'Wenn eine intakte Thermoskanne heißes Wasser enthält, bleibt sie außen kühl. Warum erreicht die Hitze plötzlich die Außenwand?',
    explanation: 'Ist der Vakuummantel undicht, füllt Luft den Zwischenraum und überträgt durch Wärmeleitung und Konvektion rasch Wärme an die Außenhülle.'
  },
  {
    q: 'Wie nennt man ungedämmte Bauteile an einem Haus (z. B. durchgehende Betonbalkone), über die im Winter besonders viel Heizwärme nach außen verloren geht?',
    options: [
      'Wärmebrücken',
      'Thermiktunnel',
      'Strahlungsfallen',
      'Dämmungsinseln'
    ],
    correct: 0,
    hint: 'Auf dem Bild einer Wärmebildkamera leuchten diese Stellen von außen im Winter hellrot-gelb auf!',
    explanation: 'Bauteile mit deutlich höherer Wärmeleitfähigkeit als die umgebende Dämmwand heißen Wärmebrücken (umgangssprachlich oft „Kältebrücken“).'
  },
  {
    q: 'Welchen Zweck erfüllt eine dünne, mit Aluminium kaschierte Schaumstoffmatte an der Außenwand direkt hinter einem Heizkörper?',
    options: [
      'Alu reflektiert Wärmestrahlung in den Raum, Schaumstoff bremst die Leitung in die Mauer.',
      'Die Metallfolie zieht den Heizkörper magnetisch an die Wand und verhindert Vibrationen.',
      'Das Aluminium leitet kühle Außenluft durch das Mauerwerk zur Kühlung an den Heizkörper.',
      'Die glatte Oberfläche unterbindet jede aufsteigende Luftkonvektion über dem Heizkörper.'
    ],
    correct: 0,
    hint: 'Hier werden wieder zwei Schutzprinzipien kombiniert: Spiegelung gegen Strahlung + Luftschaum gegen Leitung!',
    explanation: 'Ohne Dämmung hinter dem Heizkörper heizt dieser die kalte Außenmauer stark auf; Schaumstoff und Reflexionsschicht senken diesen Verlust.'
  },
  {
    q: 'Warum bestehen Fassaden-Dämmplatten (wie Styropor, Mineralwolle oder Holzfaser) zu über 95 % ihres Volumens aus winzigen Poren?',
    options: [
      'In den kleinen Poren ruht eingeschlossene Luft ohne Konvektion und leitet kaum Wärme.',
      'Man spart in der Herstellung teures Material; massiver Stein würde deutlich besser dämmen.',
      'Durch die offenen Poren bläst der Winterwind frei durch die Mauer und trocknet die Zimmer.',
      'Die feinen Hohlräume bündeln das schwache Wintersonnenlicht wie Millionen kleiner Lupen.'
    ],
    correct: 0,
    hint: 'Große Hohlräume würden Konvektionswalzen erlauben – was verhindern Millionen winziger Poren?',
    explanation: 'Das eigentliche Dämmmittel ist die eingeschlossene Luft, die in den mikroskopisch kleinen Kammern nicht zirkulieren kann.'
  },
  {
    q: 'Warum spart kräftiges „Stoßlüften“ für 5 Minuten im Winter viel Heizenergie gegenüber einem stundenlang gekippten Fenster?',
    options: [
      'Nur die Raumluft tauscht sich rasch aus, während Wände und Möbel ihre Wärme behalten.',
      'Durch ein gekipptes Fenster gelangt im Winter grundsätzlich kein frischer Sauerstoff herein.',
      'Beim weiten Öffnen des Fensters dringt kalte Außenluft wegen des Luftdrucks gar nicht ein.',
      'Ein dauerhaft gekipptes Fenster heizt das Mauerwerk rund um den Rahmen zu stark auf.'
    ],
    correct: 0,
    hint: 'In den massiven Wänden und Tischen steckt viel mehr gespeicherte Wärmeenergie als in den paar Kilogramm Zimmerluft!',
    explanation: 'Dauerhaft gekippte Fenster kühlen das Mauerwerk stark aus (hoher Energieverlust); kurzes Stoßlüften wechselt nur die Luft bei warm bleibenden Wänden.'
  },
  {
    q: 'Warum schützt ein Iglu aus gepressten Schneeblöcken in der Arktis erstaunlich gut vor -40 °C kalter Außenluft?',
    options: [
      'Schnee schließt sehr viel ruhende Luft in feinen Poren ein und dämmt daher hervorragend.',
      'Gefrorener Schnee gibt im Winter kontinuierlich eigene chemische Schmelzwärme nach innen ab.',
      'Eis und Schnee leiten Wärme besser als Metall und fördern so Erdwärme in die Kuppel.',
      'Unter einer runden Schneekuppel entsteht automatisch ein wärmedämmendes Luftvakuum.'
    ],
    correct: 0,
    hint: 'Pulverschnee und gepresster Firnschnee enthalten bis zu 80–90 % ruhende Luft!',
    explanation: 'Wegen der vielen eingeschlossenen Luftporen dämmt Schnee sehr gut und hält außerdem den eisigen Polarwind (erzwungene Konvektion) ab.'
  },
  {
    q: 'Warum decken Gärtner empfindliche Pflanzenwurzeln im Spätherbst oft dick mit Stroh, Laub oder Reisig ab?',
    options: [
      'Die luftreiche Schicht dämmt den Boden, sodass die Erdwärme langsamer entweicht.',
      'Trockenes Stroh und Herbstlaub erzeugen bei Minusgraden aktiv 25 °C Reibungswärme.',
      'Die Abdeckung verhindert, dass kalte Froststrahlung aus dem Erdkern nach oben steigt.',
      'Laub leitet die schwache Wintersonne zehnmal schneller als Kupfer zu den Wurzeln.'
    ],
    correct: 0,
    hint: 'Genau wie eine Schneedecke über der Wintersaat: Luftpolster bremsen das Auskühlen des Bodens!',
    explanation: 'Stroh und Laub schließen ruhende Luft ein und schützen den Boden vor raschem Wärmeverlust durch Leitung, Wind und nächtliche Abstrahlung.'
  },
  {
    q: 'Welchen Zweck hat die hauchdünne, durchsichtige Edelmetall-Beschichtung auf modernen Dreifach-Wärmeschutzfenstern im Winter?',
    options: [
      'Sie lässt Sonnenlicht herein, spiegelt aber langwellige Wärmestrahlung ins Zimmer zurück.',
      'Sie heizt die Fensterscheibe mithilfe von Raumluft ganz ohne Strom auf rund 30 °C auf.',
      'Sie macht das Fensterglas elastisch wie Gummi und schützt vor starkem Hagelschlag.',
      'Sie saugt überschüssige Luftfeuchtigkeit aus dem Wohnraum durch das Glas nach draußen.'
    ],
    correct: 0,
    hint: 'Genau dasselbe Prinzip wie die Verspiegelung der Thermoskanne – nur durchsichtig für sichtbares Tageslicht!',
    explanation: 'Wärmeschutzbeschichtungen wirken als selektiver Infrarot-Spiegel und senken den Strahlungsverlust durch große Fensterflächen erheblich.'
  },
  {
    q: 'Warum haben Elefanten in Afrika riesige, dünne Ohren, während Polarfüchse in der Arktis ganz kleine, pelzige Ohren besitzen?',
    options: [
      'Große Ohren geben über viel Fläche Körperwärme ab; kleine Ohren minimieren Wärmeverluste.',
      'In heißer Savannenluft breitet sich Schall schlechter aus und erfordert viel größere Ohren.',
      'Kleine pelzige Ohren leiten überschüssige Körperwärme schneller an die kalte Polarluft ab.',
      'Große Ohren schließen dicke Luftpolster ein, um den Elefanten vor Auskühlung zu schützen.'
    ],
    correct: 0,
    hint: 'Vergleiche die Ohren des Elefanten mit den breiten Kühlrippen eines Motors oder Heizkörpers!',
    explanation: 'Je größer die Oberfläche im Verhältnis zum Körpervolumen ist, desto schneller wird Wärme an die Umgebung abgegeben.'
  },
  {
    q: 'Mit welchen Maßnahmen kühlt ein heißer Kakao auf dem Tisch am ALLERSCHNELLSTEN ab?',
    options: [
      'In eine breite dunkle Metallschale gießen, kräftig umrühren und darüberpusten.',
      'In einen hohen schmalen Styroporbecher füllen und einen Korkdeckel auflegen.',
      'In ein glänzend versilbertes Glas gießen und auf einen dicken Holzuntersetzer stellen.',
      'Den Becher ohne Umrühren in ein trockenes Wolltuch wickeln und luftdicht abdecken.'
    ],
    correct: 0,
    hint: 'Drehe alle Regeln der Thermoskanne einfach ins genaue Gegenteil um!',
    explanation: 'Guter Wärmeleiter (Metall), bewegte Luft und Flüssigkeit (erzwungene Konvektion + Verdunstung) sowie eine große dunkle Abstrahlfläche maximieren die Wärmeabgabe.'
  },

  // --- E. AGGREGATZUSTANDSÄNDERUNGEN & UMWANDLUNGSWÄRME (66 - 88) ---
  {
    q: 'Wie nennt man in der Physik den Übergang eines Stoffes vom FESTEN in den FLÜSSIGEN Aggregatzustand?',
    options: [
      'Schmelzen',
      'Erstarren',
      'Verdampfen',
      'Kondensieren'
    ],
    correct: 0,
    hint: 'Was macht ein Eiswürfel oder ein Stück Butter in der warmen Pfanne?',
    explanation: 'Der Übergang fest → flüssig heißt Schmelzen; der umgekehrte Vorgang flüssig → fest heißt Erstarren (bei Wasser auch Gefrieren).'
  },
  {
    q: 'Wie nennt man den Übergang vom GASFÖRMIGEN zurück in den FLÜSSIGEN Zustand (z. B. Wasserdampf am kalten Badspiegel)?',
    options: [
      'Kondensieren',
      'Sublimieren',
      'Verdunsten',
      'Schmelzen'
    ],
    correct: 0,
    hint: 'So entstehen auch Wassertropfen außen an einer eiskalten Getränkedose im Sommer oder Wolken am Himmel!',
    explanation: 'Kühlt ein Gas oder Dampf ab und wird flüssig, nennt man diesen Phasenübergang Kondensation (gasförmig → flüssig).'
  },
  {
    q: 'Trockeneis (festes CO₂) geht bei Erwärmung direkt vom FESTEN in den GASFÖRMIGEN Zustand über, ohne flüssig zu werden. Wie heißt dieser Vorgang?',
    options: [
      'Sublimieren',
      'Kondensieren',
      'Schmelzen',
      'Erstarren'
    ],
    correct: 0,
    hint: 'Der flüssige Zwischenzustand wird dabei einfach komplett übersprungen!',
    explanation: 'Der direkte Übergang fest → gasförmig heißt Sublimation; die Umkehrung gasförmig → fest (z. B. Raureif an Zweigen) heißt Resublimation.'
  },
  {
    q: 'Zerstoßenes Eis wird im Topf unter Rühren gleichmäßig erhitzt und beginnt bei 0 °C zu schmelzen. Was zeigt das Thermometer, solange noch Eis im Schmelzwasser schwimmt?',
    options: [
      'Die Temperatur bleibt konstant bei 0 °C stehen, bis alles Eis geschmolzen ist.',
      'Die Temperatur steigt während des Schmelzens gleichmäßig weiter auf +25 °C an.',
      'Die Temperatur sinkt durch die Schmelzkälte vorübergehend wieder auf -5 °C ab.',
      'Die Temperatur springt an der Wasseroberfläche sofort auf knapp +100 °C hoch.'
    ],
    correct: 0,
    hint: 'Wofür wird die gesamte zugeführte Heizenergie während des Schmelzens verbraucht?',
    explanation: 'Während des Phasenübergangs steckt die gesamte zugeführte Energie („Schmelzwärme“) im Aufbrechen des festen Kristallgitters – die Temperatur steigt erst danach weiter!'
  },
  {
    q: 'Wasser kocht sprudelnd bei Normaldruck (100 °C) im offenen Topf. Nun drehst du den Herd von Stufe 6 auf maximale Stufe 9 hoch. Wie verhält sich die Wassertemperatur?',
    options: [
      'Sie bleibt bei 100 °C, das Wasser verdampft lediglich schneller.',
      'Sie steigt im offenen Topf rasch weiter auf etwa 130 °C bis 140 °C.',
      'Sie steigt durch die höhere Heizstufe langsam bis auf genau 200 °C.',
      'Sie sinkt durch die stärkere Blasenbildung leicht auf etwa 90 °C ab.'
    ],
    correct: 0,
    hint: 'Genau deshalb garen Kartoffeln auf Stufe 9 nicht bei höherer Temperatur – man verkocht nur unnötig viel Wasser und Strom!',
    explanation: 'Beim Sieden bleibt die Temperatur konstant auf der Siedetemperatur (100 °C bei Normaldruck); mehr Heizleistung liefert nur schneller die Verdampfungswärme.'
  },
  {
    q: 'Worin liegt der physikalische Unterschied zwischen „Sieden (Verdampfen)“ und „Verdunsten“?',
    options: [
      'Sieden erfolgt am Siedepunkt im ganzen Volumen, Verdunsten darunter nur an der Oberfläche.',
      'Verdunsten tritt erst oberhalb von 100 °C auf, Sieden dagegen schon bei Zimmertemperatur.',
      'Beim Sieden kühlt sich die Flüssigkeit stark ab, beim Verdunsten heizt sie sich kräftig auf.',
      'Beide Begriffe beschreiben denselben Vorgang; Verdunsten gilt nur für Salzwasser im Meer.'
    ],
    correct: 0,
    hint: 'Eine Regenpfütze auf der Straße oder nasse Wäsche auf der Leine trocknet auch bei 20 °C ohne zu kochen!',
    explanation: 'Beim Verdunsten entwischen nur die allerschnellsten Teilchen direkt an der Flüssigkeitsoberfläche in die Luft – bei jeder Temperatur unterhalb des Siedepunkts.'
  },
  {
    q: 'Warum friert man sofort, wenn man an einem warmen Sommertag mit nasser Haut aus dem Schwimmbecken in den Wind tritt?',
    options: [
      'Das verdunstende Wasser entzieht der Haut die benötigte Verdunstungswärme.',
      'Chlorwasser aus dem Schwimmbecken kühlt an frischer Luft sofort auf 0 °C ab.',
      'Sommerwind über Wasserflächen hat grundsätzlich eine Temperatur unter +10 °C.',
      'Die feinen Wassertropfen reflektieren deine innere Körperwärme nach außen weg.'
    ],
    correct: 0,
    hint: 'Nur die energiereichsten (schnellsten) Wassermoleküle schaffen den Sprung in die Luft – welche bleiben auf deiner Haut zurück?',
    explanation: 'Entkommen die schnellsten Teilchen beim Verdunsten, sinkt die mittlere Bewegungsenergie (Temperatur) der verbleibenden Flüssigkeit („Verdunstungskälte“).'
  },
  {
    q: 'Welche lebenswichtige thermische Funktion erfüllt das Schwitzen der Haut bei Sport oder großer Sommerhitze?',
    options: [
      'Verdunstender Schweiß entzieht dem Körper viel Wärme und schützt vor Überhitzung.',
      'Die glänzende Schweißschicht spiegelt das gesamte Sonnenlicht wie eine Rettungsdecke.',
      'Durch den raschen Flüssigkeitsverlust sinkt die Körpermasse und man verbraucht weniger Kraft.',
      'Flüssiger Schweiß bildet eine isolierende Wärmedämmschicht wie ein trockener Wollpullover.'
    ],
    correct: 0,
    hint: 'Ein einziger Liter verdunstender Schweiß führt rund 2.400 Kilojoule Wärmeenergie vom Körper ab!',
    explanation: 'Schwitzen ist die natürliche Klimaanlage des Menschen: Die Verdunstung auf der Hautoberfläche sorgt für hochwirksame Kühlung.'
  },
  {
    q: 'Unter welchen Bedingungen trocknet nasse Wäsche auf der Leine durch Verdunstung am SCHNELLSTEN?',
    options: [
      'Warme Temperatur, trockene Luft, frischer Wind und weit ausgebreitete Wäsche.',
      'Kühle Temperatur, hohe Luftfeuchtigkeit, Windstille und gefaltete Wäschestücke.',
      'Warme Temperatur, neblig-feuchte Gewitterluft und völlig windstiller Innenraum.',
      'Frostige Luft ohne Wind, wenn die Wäsche dicht zusammengerollt im Korb liegt.'
    ],
    correct: 0,
    hint: 'Was hilft den Wassermolekülen, zahlreich von der Faseroberfläche in die Luft zu entkommen und weggetragen zu werden?',
    explanation: 'Wärme liefert schnelle Teilchen, große Oberfläche bietet Platz zum Entweichen, trockene Luft nimmt Dampf auf und Wind trägt feuchte Luftschichten sofort fort.'
  },
  {
    q: 'Auf dem Gipfel des Mount Everest (8.848 m) beträgt der Luftdruck nur rund ein Drittel des Normaldrucks. Was gilt dort beim Wasserkochen im offenen Topf?',
    options: [
      'Das Wasser siedet dort wegen des geringen Luftdrucks bereits bei rund 70 °C.',
      'Das Wasser siedet auf hohen Bergen erst bei rund 135 °C und gart Speisen schneller.',
      'Flüssiges Wasser kann bei so niedrigem Luftdruck grundsätzlich nicht mehr sieden.',
      'Der Siedepunkt von reinem Wasser liegt unabhängig vom Luftdruck immer bei 100 °C.'
    ],
    correct: 0,
    hint: 'Luftdruck drückt von oben auf die Wasseroberfläche – weniger Gegendruck bedeutet leichteres Entweichen in den Dampfzustand!',
    explanation: 'Die Siedetemperatur hängt stark vom Druck ab: Sinkt der äußere Luftdruck mit der Höhe, sinkt auch der Siedepunkt deutlich ab.'
  },
  {
    q: 'Warum garen Kartoffeln oder Eintöpfe in einem fest verriegelten Schnellkochtopf in deutlich kürzerer Zeit als im normalen Kochtopf?',
    options: [
      'Unter erhöhtem Dampfdruck siedet das Wasser erst bei rund 120 °C statt bei 100 °C.',
      'Ein eingebautes Ventil erzeugt ein Vakuum, sodass das Wasser schon bei 60 °C kocht.',
      'Der dicke Deckel spiegelt Mikrowellenstrahlung direkt in das Innere der Kartoffeln.',
      'Im geschlossenen Topf leitet Wasserdampf die Hitze schneller als massives Silber.'
    ],
    correct: 0,
    hint: 'Auf dem Berg: kleinerer Druck → niedrigerer Siedepunkt. Im Dampfdrucktopf: höherer Druck → ...?',
    explanation: 'Unter erhöhtem Druck (ca. 2 bar) steigt die Siedetemperatur des Wassers auf etwa 115–120 °C, wodurch die Garprozesse im Essen wesentlich schneller ablaufen.'
  },
  {
    q: 'Warum verursacht 100 °C heißer WASSERDAMPF auf der Haut noch deutlich schwerere Verbrühungen als die gleiche Masse 100 °C heißes FLÜSSIGES Wasser?',
    options: [
      'Beim Kondensieren auf der Haut setzt der Dampf zusätzlich seine enorme Kondensationswärme frei.',
      'Gasförmiger Wasserdampf von 100 °C hat in Wirklichkeit eine doppelt so hohe Temperatur wie Wasser.',
      'Flüssiges Wasser von 100 °C perlt sofort ab, ohne irgendeine Wärmeenergie an die Haut abzugeben.',
      'Beim Verdampfen bilden sich im Wasser scharfe Säureteilchen, die erst beim Abkühlen verschwinden.'
    ],
    correct: 0,
    hint: 'Die große Energiemenge, die man beim Verdampfen hineinstecken musste, wird beim Kondensieren auf einen Schlag wieder frei!',
    explanation: '1 Gramm Dampf von 100 °C gibt beim Kondensieren zu 1 Gramm Wasser von 100 °C über fünfmal so viel Energie ab wie beim anschließenden Abkühlen auf 37 °C!'
  },
  {
    q: 'Was geschieht energetisch, wenn flüssiges Wasser bei 0 °C zu festem Eis ERSTARRT (gefriert)?',
    options: [
      'Das Wasser gibt beim Gefrieren Erstarrungswärme an seine Umgebung ab.',
      'Das Wasser nimmt beim Gefrieren große Mengen Wärme aus der Umgebung auf.',
      'Beim Übergang von Wasser zu Eis wird keinerlei Wärmeenergie ausgetauscht.',
      'Nur beim Schmelzen fließt Energie, beim umgekehrten Gefrieren jedoch nicht.'
    ],
    correct: 0,
    hint: 'Obstbauern besprühen Apfelblüten bei Frühlingsfrost mit Wassernebel – solange das Wasser auf der Blüte gefriert, schützt die freiwerdende Erstarrungswärme die Blüte bei 0 °C!',
    explanation: 'Phasenübergänge in Richtung „geordneter“ (Kondensieren, Erstarren) setzen exakt diejenige Umwandlungswärme wieder frei, die man zum Schmelzen/Verdampfen zuführen müsste.'
  },
  {
    q: 'Wie erwärmt sich ein wiederverwendbarer „Knick-Taschenwärmer“ (Gelkissen mit Metallplättchen) nach dem Knicken ganz ohne Batterie auf rund 50 °C?',
    options: [
      'Die unterkühlte Salzlösung kristallisiert fest aus und gibt dabei Erstarrungswärme frei.',
      'Das kleine Metallplättchen erzeugt beim Biegen dauerhaft elektrischen Heizstrom im Gel.',
      'Durch den Knick strömt Sauerstoff ins Kissen und verbrennt das flüssige Gel langsam.',
      'Die einmalige Bewegung deiner Finger erzeugt für eine ganze Stunde starke Reibungshitze.'
    ],
    correct: 0,
    hint: 'Später legt man das harte Kissen in kochendes Wasser, um die Kristalle wieder zu schmelzen (Aufladen mit Schmelzwärme)!',
    explanation: 'Beim Schmelzen im heißen Wasserbad speichert das Salz Schmelzwärme ein; beim Auslösen der Kristallisation gibt es diese Erstarrungswärme wieder frei.'
  },
  {
    q: 'Warum bringt Streusalz im Winter eine Eisschicht auf dem Gehweg bei z. B. -4 °C Außentemperatur zum Schmelzen?',
    options: [
      'Salz senkt den Gefrierpunkt von Wasser deutlich unter -4 °C, sodass das Eis flüssig wird.',
      'Streusalz reagiert mit Schnee chemisch exotherm und heizt den Gehweg auf rund +30 °C auf.',
      'Die weißen Salzkristalle absorbieren das schwache Winterlicht genauso stark wie schwarzer Ruß.',
      'Salzkörner schließen Luftpolster ein und dämmen den Asphalt wie eine dicke Styroporplatte.'
    ],
    correct: 0,
    hint: 'Gefrierpunktserniedrigung: Die gelösten Salzteilchen stören die Wassermoleküle beim Aufbau eines festen Eiskristallgitters!',
    explanation: 'Salzwasser gefriert erst bei deutlich tieferen Minusgraden (bis ca. -21 °C). Bei -4 °C liegt die Temperatur über dem neuen Schmelzpunkt und das Eis taut.'
  },
  {
    q: 'Woraus besteht die weiße „Dampfwolke“, die man über einem kochenden Wasserkessel oder beim Ausatmen an kalten Wintertagen mit den Augen SIEHT?',
    options: [
      'Aus winzigen bereits kondensierten flüssigen Wassertröpfchen, denn echter Wasserdampf ist unsichtbar.',
      'Aus reinem gasförmigem Wasserdampf, der oberhalb von 100 °C immer eine milchig weiße Farbe annimmt.',
      'Aus feinem hellem Rauch, der durch verbrannte Staubteilchen an der heißen Herdplatte entsteht.',
      'Aus abgekühltem Stickstoffgas der Zimmerluft, das durch die aufsteigende Hitze kurz sichtbar wird.'
    ],
    correct: 0,
    hint: 'Schau genau auf die Tülle eines kochenden Wasserkessels: Direkt am Ausgang (1 cm) sieht man GAR NICHTS, erst kurz dahinter wird der weiße Nebel sichtbar!',
    explanation: 'Echter gasförmiger Wasserdampf ist vollkommen durchsichtig und unsichtbar! Sichtbar wird erst der Nebel aus Millionen winziger flüssiger Tröpfchen nach dem Kondensieren.'
  },
  {
    q: 'An einem warmen Sommertag stellst du eine eiskalte Getränkedose (5 °C) auf den Gartentisch. Kurz darauf ist sie außen voller Wassertropfen. Woher stammen diese Tropfen?',
    options: [
      'Unsichtbarer Wasserdampf aus der warmen Außenluft kühlt an der kalten Dose ab und kondensiert.',
      'Durch den hohen Innendruck schwitzt Flüssigkeit aus dem Doseninneren durch feine Alu-Poren.',
      'Eine dünne, unsichtbare Eisschicht aus dem Kühlschrank schmilzt erst draußen im Sonnenlicht.',
      'Kaltes Aluminium reagiert an der Oberfläche mit Luftsauerstoff chemisch zu reinem Wasser.'
    ],
    correct: 0,
    hint: 'Wäre die Flüssigkeit auf der Außenseite süß und kohlensäurehaltig wie Limonade – oder klares Wasser?',
    explanation: 'Kalte Luft kann weniger Wasserdampf speichern als warme. Kühlt die Sommerluft direkt an der 5 °C kalten Dosenwand ab, kondensiert ihre Luftfeuchtigkeit zu Tropfen.'
  },
  {
    q: 'Bei welchen drei Phasenübergängen muss einem Stoff von außen Wärmeenergie ZUGEFÜHRT werden?',
    options: [
      'Beim Schmelzen, Verdampfen und Sublimieren',
      'Beim Erstarren, Kondensieren und Resublimieren',
      'Beim Gefrieren, Kondensieren und Schmelzen',
      'Beim Erstarren, Verdampfen und Kondensieren'
    ],
    correct: 0,
    hint: 'Immer wenn Bindungen zwischen den Teilchen gelockert oder aufgebrochen werden (Richtung flüssig / gasförmig), braucht es Energie!',
    explanation: 'Um Teilchen aus dem Festkörpergitter (Schmelzen) oder ganz in den Gaszustand (Verdampfen, Sublimieren) zu lösen, muss Umwandlungswärme zugeführt werden.'
  },

  // --- F. WÄRMEKAPAZITÄT, MISCHUNGSTEMPERATUR & PROFI-TRANSFER WELT 2 (89 - 100) ---
  {
    q: 'Am sonnigen Sommertag am Badesee wird der trockene Sandstrand glühend heiß (45 °C), während das Seewasser trotz gleicher Sonne angenehm kühl (21 °C) bleibt. Was ist der Hauptgrund?',
    options: [
      'Wasser besitzt eine viel höhere spezifische Wärmekapazität als Sand und braucht mehr Energie pro Kelvin.',
      'Die helle Wasseroberfläche verschluckt mehr Strahlung, leitet die Wärme aber sofort ins Grundwasser ab.',
      'Trockener Quarzsand erzeugt bei Sonnenschein durch chemische Reaktionen zusätzliche eigene Hitze.',
      'Über der Wasserfläche erreicht grundsätzlich nur halb so viel Sonnenstrahlung die Erde wie am Strand.'
    ],
    correct: 0,
    hint: 'Um 1 kg Wasser um 1 K zu erwärmen, braucht man rund 4,2 kJ – für 1 kg trockenen Sand nur rund 0,8 kJ (nur ein Fünftel)!',
    explanation: 'Wasser hat eine außergewöhnlich hohe spezifische Wärmekapazität (c ≈ 4,19 kJ/(kg·K)) und erwärmt sich – ebenso wie es abkühlt – viel langsamer als Sand oder Stein.'
  },
  {
    q: 'Warum haben Küstenregionen und Inseln am Meer deutlich mildere Winter und weniger extreme Sommerhitze als Regionen tief im Kontinent?',
    options: [
      'Das Meer speichert dank der hohen Wärmekapazität des Wassers im Sommer viel Wärme und gibt sie im Winter langsam ab.',
      'Die ständige Reibung der Meereswellen an der Küste heizt die Luft im Winter wie ein riesiger Heizlüfter auf.',
      'Meersalz in der Küstenluft verhindert physikalisch, dass die Lufttemperatur unter 0 °C oder über 25 °C steigt.',
      'Über großen Ozeanen hält eine dauerhafte Ozonschicht die Hälfte der sommerlichen Wärmestrahlung zurück.'
    ],
    correct: 0,
    hint: 'Wasser ist der beste natürliche Wärmepuffer unseres Planeten (und genau deshalb auch die Füllung jeder Wärmflasche)!',
    explanation: 'Durch seine riesige Wärmekapazität wirkt der Ozean als gigantischer Wärmespeicher und dämpft Temperaturschwankungen zwischen den Jahreszeiten stark ab.'
  },
  {
    q: 'Du mischst im gut isolierten Gefäß 1 Liter Wasser von 20 °C mit 1 Liter Wasser von 60 °C. Welche Mischungstemperatur stellt sich ein?',
    options: [
      'Etwa 40 °C',
      'Etwa 80 °C',
      'Etwa 30 °C',
      'Etwa 50 °C'
    ],
    correct: 0,
    hint: 'Das heiße Wasser gibt genau so viel Wärmeenergie ab, wie die gleich große Menge kaltes Wasser aufnimmt!',
    explanation: 'Bei gleichen Massen desselben Stoffes liegt die Mischungstemperatur genau in der Mitte: (20 °C + 60 °C) / 2 = 40 °C.'
  },
  {
    q: 'Nun mischst du im isolierten Gefäß 3 Liter kaltes Wasser von 20 °C mit 1 Liter heißem Wasser von 60 °C. Welche Mischungstemperatur stellt sich jetzt ein?',
    options: [
      'Etwa 30 °C',
      'Etwa 40 °C',
      'Etwa 50 °C',
      'Etwa 25 °C'
    ],
    correct: 0,
    hint: 'Rechne das gewichtete Mittel: (3 · 20 + 1 · 60) geteilt durch 4 Liter insgesamt!',
    explanation: '(3 · 20 °C + 1 · 60 °C) / 4 = 120 / 4 = 30 °C. Da dreimal so viel kaltes Wasser vorhanden ist, liegt die Mischungstemperatur näher bei 20 °C.'
  },
  {
    q: 'Um 1 kg Wasser um 1 K zu erwärmen, benötigt man 4,2 kJ Wärmeenergie. Wie viel Energie ist nötig, um 2 kg Wasser von 20 °C auf 30 °C zu erwärmen?',
    options: [
      '84,0 kJ',
      '42,0 kJ',
      '16,8 kJ',
      '8,4 kJ'
    ],
    correct: 0,
    hint: 'Nutze die Grundgleichung der Wärmelehre: Q = c · m · ΔT = 4,2 · 2 · 10!',
    explanation: 'Q = 4,2 kJ/(kg·K) · 2 kg · 10 K = 84,0 kJ.'
  },
  {
    q: 'Du legst einen 100 g schweren, 80 °C heißen Eisenwürfel in 100 g kaltes Wasser von 20 °C. Wo liegt die gemeinsame Endtemperatur nach dem Temperaturausgleich?',
    options: [
      'Nur knapp über 20 °C (ca. 26 °C), weil Eisen viel weniger Wärme pro Kelvin speichert als Wasser.',
      'Exakt in der Mitte bei 50 °C, weil Eisenwürfel und Wasser genau dieselbe Masse von 100 g besitzen.',
      'Weit oben bei rund 74 °C, weil dichtes Metall viel mehr Wärmeenergie mitbringt als leichtes Wasser.',
      'Genau bei 100 °C, weil der heiße Eisenwürfel das kalte Wasser sofort zum Sieden bringt.'
    ],
    correct: 0,
    hint: '100 g Wasser speichern pro Kelvin rund neunmal mehr Wärmeenergie als 100 g Eisen!',
    explanation: 'Obwohl beide Massen gleich sind (100 g), ist die spezifische Wärmekapazität von Wasser fast zehnmal größer als die von Eisen – das Wasser erwärmt sich daher nur wenig.'
  },
  {
    q: 'Warum füllt man Wärmflaschen fürs Bett mit heißem WASSER statt mit gleich heißem Speiseöl oder Sand derselben Masse?',
    options: [
      'Wasser speichert wegen seiner sehr hohen spezifischen Wärmekapazität am meisten Wärmeenergie pro Kilogramm.',
      'Wasser leitet Wärme besser als jedes Metall und gibt seine gesamte Hitze in einer Minute ans Bett ab.',
      'Heißes Speiseöl oder heißer Sand würden bereits bei 50 °C schlagartig zu Gas verdampfen.',
      'Wasser hat von allen Flüssigkeiten die kleinste Wärmekapazität und bleibt deshalb im Gummi flüssig.'
    ],
    correct: 0,
    hint: 'Ein guter Wärmespeicher soll pro Kilogramm möglichst viele Kilojoule Wärme ins Bett mitnehmen!',
    explanation: 'Dank c ≈ 4,19 kJ/(kg·K) speichert 1 kg warmes Wasser mehr als doppelt bis fünfmal so viel Wärmeenergie wie 1 kg Öl, Sand oder Metall.'
  },
  {
    q: 'Pfadfinder wickeln im Sommer ein NASSES Tuch um ihre Trinkflasche und stellen sie in den windigen Schatten. Warum kühlt das Getränk sogar UNTER die Lufttemperatur ab?',
    options: [
      'Das verdunstende Wasser im Tuch entzieht der Flasche im Inneren laufend Verdunstungswärme.',
      'Feuchter Baumwollstoff reflektiert im Schatten sämtliche Wärmestrahlung wie ein Silberspiegel.',
      'Bewegter Wind drückt kalte Luftmoleküle durch die Flaschenwand direkt in das Getränk.',
      'Ein völlig trockenes Wolltuch würde die Flasche im Wind noch stärker unter die Lufttemperatur kühlen.'
    ],
    correct: 0,
    hint: 'Genau dasselbe Prinzip wie beim Frieren mit nasser Badehose im Wind!',
    explanation: 'Solange Wasser aus dem feuchten Tuch verdunstet, entzieht die Verdunstungskälte der Flasche aktiv Wärmeenergie.'
  },
  {
    q: 'In einer 90 °C heißen Sauna kann man problemlos auf der trockenen HOLZBANK sitzen, würde sich aber an einem Nagelkopf aus METALL in derselben Bank sofort verbrennen! Warum?',
    options: [
      'Beide haben 90 °C, aber Metall leitet seine Wärme blitzschnell in die Haut, Holz dagegen nur sehr langsam.',
      'Der Metallnagel heizt sich in der Sauna auf rund 180 °C auf, während das Holz unter 40 °C kühl bleibt.',
      'Holz reflektiert in trockener Saunaluft jede Wärmeenergie und nimmt die Raumtemperatur gar nicht an.',
      'Der Eisennagel bündelt die Konvektionsströmung des Saunaofens magnetisch auf einen einzigen Punkt.'
    ],
    correct: 0,
    hint: 'Derselbe Grund wie bei der kalten Parkbank im Winter – nur diesmal mit Wärmestrom von 90 °C in deine 37 °C warme Haut!',
    explanation: 'Trockenes Holz (und Saunaluft) leiten Wärme so langsam nach, dass der Schweiß die Haut kühlen kann – gut leitendes Metall hingegen übergibt seine Hitze schlagartig!'
  },
  {
    q: 'Warum wächst an den Kühlwänden eines Gefrierfachs mit der Zeit eine dicke weiße Reif- und Eisschicht, obwohl niemand Wasser darin verschüttet hat?',
    options: [
      'Beim Türöffnen strömt feuchte Raumluft ein, deren Wasserdampf an den kalten Wänden direkt zu Eis wird.',
      'Das Aluminium der Kühlrippen löst sich unterhalb von -15 °C an der Oberfläche zu weißem Pulver auf.',
      'Trockener Luftstickstoff verwandelt sich bei Dauerfrost im geschlossenen Schrank langsam in Wassereis.',
      'Flüssiges Wasser diffundiert aus fest verschlossenen Glasbehältern mitten durch die Glaswand nach außen.'
    ],
    correct: 0,
    hint: 'Woher stammt der unsichtbare Wasserdampf jedes Mal, wenn die Gefrierschranktür kurz aufgeht?',
    explanation: 'Warme Küchenluft bringt Luftfeuchtigkeit mit ins Gefrierfach, die an den -18 °C kalten Kühlflächen sofort kondensiert bzw. direkt zu Reif resublimiert.'
  },
  {
    q: 'Warum beschlägt eine kalte Brille sofort, wenn man im Winter von draußen (-5 °C) in eine warme Bäckerei (+22 °C) kommt?',
    options: [
      'Warmer Wasserdampf der Raumluft kühlt an den kalten Gläsern ab und kondensiert zu feinen Tröpfchen.',
      'Unsichtbarer Frost auf den Gläsern beginnt in der warmen Stube sofort zu weißem Dampf zu sieden.',
      'Das kalte Brillenglas dehnt sich durch den Temperatursprung rasch aus und wird kurzzeitig milchig.',
      'Trockene Kaltluft bleibt vor dem Gesicht hängen und reflektiert das Lampenlicht der Bäckerei.'
    ],
    correct: 0,
    hint: 'Und sobald sich die Brillengläser nach einer Minute erwärmt haben, verdunsten die Tröpfchen wieder!',
    explanation: 'An der eiskalten Glasoberfläche kühlt die feucht-warme Innenluft unter den Taupunkt ab, sodass Luftfeuchtigkeit als feiner Tröpfchenbeschlag kondensiert.'
  },
  {
    q: 'Welche Aussage zu Wärmeenergie und Phasenübergängen aus Welt 2 ist rundum RICHTIG?',
    options: [
      'Wärme (in J) fließt von warm nach kalt; während des Schmelzens oder Siedens bleibt die Temperatur konstant.',
      'Kälte (in K) fließt von kalt nach warm; kochendes Wasser im offenen Topf erreicht auf Stufe 9 rund 160 °C.',
      'Wärmeleitung durchquert problemlos jedes Vakuum, während Wärmestrahlung bewegte Luftteilchen benötigt.',
      'Wolle und Styropor erzeugen aktiv eigene Wärmeenergie, während Spiegel jede Strahlung absorbieren.'
    ],
    correct: 0,
    hint: 'Prüfe Einheit (Joule), Richtung (warm → kalt) und das Verhalten des Thermometers während eines Phasenübergangs!',
    explanation: 'Thermische Energie (in Joule) strömt über Leitung, Konvektion oder Strahlung stets von warm nach kalt; bei Phasenübergängen bleibt die Temperatur bis zum Abschluss konstant.'
  }
];