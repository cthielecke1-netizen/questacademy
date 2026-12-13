// js/questions9/world4.js
// KLASSE 9 - WELT 4: ELEKTROMAGNETISMUS II (Induktion, Lenz'sche Regel, Generator & Transformator)
// Linear gestaffelt: 1-20 Induktions-Grundlagen | 21-40 Lenz & Wirbelströme | 41-60 Generator & Wechselstrom | 61-80 Transformator | 81-100 Meister-Transfer

export const QUESTIONS_9_W4 = [
  // =========================================================================
  // STUFE 1 (Fragen 1 - 20): GRUNDLAGEN DER INDUKTION (Unterlevel 4.1)
  // =========================================================================
  {
    q: 'Welcher Physiker entdeckte im Jahr 1831 die elektromagnetische Induktion als Umkehrung von Oersteds Versuch?',
    options: [
      'Michael Faraday',
      'Isaac Newton',
      'Galileo Galilei',
      'Archimedes von Syrakus'
    ],
    correct: 0,
    hint: 'Oersted zeigte 1820 „Strom erzeugt Magnetismus“ – elf Jahre später gelang diesem britischen Forscher die Umkehrung!',
    explanation: 'Michael Faraday entdeckte 1831, dass ein sich änderndes Magnetfeld in einer Spule eine elektrische Spannung erzeugt (induziert).'
  },
  {
    q: 'Unter welcher grundlegenden Bedingung wird in einer Spule überhaupt eine elektrische Spannung induziert?',
    options: [
      'Wenn sich das von der Spule umschlossene Magnetfeld zeitlich ändert',
      'Solange ein möglichst starker Dauermagnet völlig ruhig in der Spule liegt',
      'Nur dann, wenn die Spule vorher an eine geladene Batterie angeschlossen wird',
      'Sobald man die Spule aus Kunststoff statt aus leitfähigem Kupferdraht wickelt'
    ],
    correct: 0,
    hint: 'Ruhe erzeugt keine Induktion – entscheidend ist immer eine Veränderung mit der Zeit!',
    explanation: 'Eine Induktionsspannung entsteht genau dann und nur solange, wie sich das Magnetfeld (der magnetische Fluss) in der Spule ändert.'
  },
  {
    q: 'Ein starker Stabmagnet wird in eine Spule geschoben, bleibt dort 5 Sekunden ruhig liegen und wird wieder herausgezogen. Wann zeigt das angeschlossene Voltmeter einen Ausschlag?',
    options: [
      'Nur während des Hineinschiebens und während des Herausziehens, dazwischen zeigt es null Volt',
      'Ausschließlich während der 5 Sekunden, in denen der Magnet ruhig mitten in der Spule liegt',
      'Dauerhaft mit konstantem Wert vom ersten Hineinschieben bis lange nach dem Herausziehen',
      'Nur beim Hineinschieben des Magneten, beim Herausziehen bleibt die Spannung exakt null'
    ],
    correct: 0,
    hint: 'In welchen Phasen ändert sich das Magnetfeld im Inneren der Spule – und wann ändert sich gar nichts?',
    explanation: 'Nur während der Bewegung ändert sich das Magnetfeld in der Spule; in der Ruhepause ist die Feldänderung null und U_ind = 0 V.'
  },
  {
    q: 'Beim Hineinschieben des Nordpols in eine Spule schlägt das Voltmeter nach RECHTS (+2 V) aus. Was zeigt es an, wenn man denselben Nordpol genauso schnell wieder HERAUSZIEHT?',
    options: [
      'Es schlägt in die entgegengesetzte Richtung nach LINKS (−2 V) aus',
      'Es schlägt wieder genau wie vorher nach RECHTS (+2 V) aus',
      'Es zeigt beim Herausziehen grundsätzlich immer null Volt an',
      'Es schlägt doppelt so stark nach RECHTS (+4 V) aus'
    ],
    correct: 0,
    hint: 'Umkehrung der Bewegungsrichtung kehrt auch die Polung der induzierten Spannung um!',
    explanation: 'Wird das Feld in der Spule schwächer statt stärker, kehrt sich das Vorzeichen (die Polung) der Induktionsspannung um.'
  },
  {
    q: 'Was beobachtet man am Voltmeter, wenn man statt des Nordpols nun den SÜDPOL desselben Stabmagneten von derselben Seite in die Spule hineinschiebt?',
    options: [
      'Die Polung der Induktionsspannung kehrt sich gegenüber dem Nordpol-Versuch um',
      'Es wird überhaupt keine Spannung mehr induziert, da nur Nordpole wirksam sind',
      'Der Zeiger schlägt in exakt dieselbe Richtung aus wie zuvor beim Nordpol',
      'Die induzierte Spannung ist beim Südpol immer nur halb so groß wie beim Nordpol'
    ],
    correct: 0,
    hint: 'Die Magnetfeldlinien zeigen beim Südpol in die entgegengesetzte Richtung!',
    explanation: 'Das Vorzeichen der Induktionsspannung hängt sowohl von der Bewegungsrichtung als auch von der Polrichtung des Magneten ab.'
  },
  {
    q: 'Was passiert mit dem Betrag der Induktionsspannung, wenn man denselben Stabmagneten DOPPELT SO SCHNELL in dieselbe Spule hineinschiebt?',
    options: [
      'Die maximale Induktionsspannung wird doppelt so groß',
      'Die maximale Induktionsspannung halbiert sich',
      'Die maximale Induktionsspannung bleibt exakt gleich groß',
      'Die Induktionsspannung sinkt auf null, weil das Feld zu schnell wandert'
    ],
    correct: 0,
    hint: 'Schnellere Bewegung = dieselbe Magnetfeldänderung passiert in der HALBEN Zeit Δt!',
    explanation: 'Je schneller sich das Magnetfeld ändert (kleineres Δt), desto größer ist die induzierte Spannung U_ind.'
  },
  {
    q: 'Man wiederholt denselben Induktionsversuch (gleicher Magnet, gleiches Tempo) mit einer Spule, die DREIMAL so viele Windungen hat (N = 600 statt N = 200). Was ändert sich?',
    options: [
      'Die induzierte Spannung ist dreimal so groß, weil sich die Teilspannungen aller Windungen addieren',
      'Die induzierte Spannung sinkt auf ein Drittel, weil der längere Draht mehr bremst',
      'Die induzierte Spannung bleibt unverändert, da nur der Magnet für die Spannung zählt',
      'Es entsteht gar keine Spannung mehr, weil sich die Windungen gegenseitig aufheben'
    ],
    correct: 0,
    hint: 'Jede einzelne Drahtwindung wirkt wie eine kleine hintereinander (in Reihe) geschaltete Spannungsquelle!',
    explanation: 'Die Induktionsspannung ist direkt proportional zur Windungszahl N der Induktionsspule (U_ind ~ N).'
  },
  {
    q: 'Wird auch dann eine Spannung induziert, wenn der Dauermagnet völlig fest auf dem Tisch liegt und man stattdessen die SPULE über den Magneten schiebt?',
    options: [
      'Ja – es kommt physikalisch nur auf die Relativbewegung zwischen Magnet und Spule an',
      'Nein – eine Spannung entsteht nur, wenn sich der Magnet bewegt und die Spule ruht',
      'Nein – bewegte Kupferdrähte können grundsätzlich keine Spannung an ein Messgerät abgeben',
      'Ja, aber die Spannung ist dann zehnmal größer als bei bewegtem Magneten'
    ],
    correct: 0,
    hint: 'Erinnere dich an Bewegung I (Relativität der Bewegung): Für die Feldänderung in der Spule zählt nur die Abstandsänderung!',
    explanation: 'Entscheidend ist allein die Relativbewegung zwischen Magnetfeld und Spule – egal welcher der beiden Partner bewegt wird.'
  },
  {
    q: 'Ein Stabmagnet liegt IN einer Spule, und Magnet samt Spule werden gemeinsam mit gleicher Geschwindigkeit starr nebeneinander über den Tisch geschoben. Wie groß ist die Induktionsspannung?',
    options: [
      'Null Volt, weil sich Magnet und Spule relativ zueinander nicht bewegen und das Feld in der Spule konstant bleibt',
      'Maximal groß, weil sich jetzt sogar beide Bauteile gleichzeitig durch das Zimmer bewegen',
      'Doppelt so groß, als wenn man nur den Magneten allein bewegen würde',
      'Es entsteht eine hohe Wechselspannung, solange man schnell genug über den Tisch schiebt'
    ],
    correct: 0,
    hint: 'Ändert sich das Magnetfeld IM INNEREN der Spule, wenn der Magnet fest in ihr steckt und mitfährt?',
    explanation: 'Ohne Relativbewegung zwischen Magnet und Spule ändert sich das umschlossene Magnetfeld nicht -> U_ind = 0 V.'
  },
  {
    q: 'Wann fließt aufgrund einer induzierten Spannung tatsächlich auch ein elektrischer INDUKTIONSSTROM?',
    options: [
      'Nur dann, wenn die Enden der Spule zu einem geschlossenen Stromkreis verbunden sind',
      'Immer automatisch, selbst wenn die beiden Anschlüsse der Spule offen in der Luft hängen',
      'Nur dann, wenn man zusätzlich eine geladene Batterie in den Spulenkreis einbaut',
      'Niemals, denn durch Induktion kann grundsätzlich nur Spannung, aber kein Strom entstehen'
    ],
    correct: 0,
    hint: 'Eine Batterie hat auch an offenen Polen Spannung – aber wann fließt erst ein Strom?',
    explanation: 'Induziert wird primär immer eine elektrische Spannung U_ind; ein Induktionsstrom I_ind fließt erst bei geschlossenem Stromkreis!'
  },
  {
    q: 'Zwei Spulen stehen dicht nebeneinander auf einem gemeinsamen Eisenkern (beide liegen völlig ruhig!). In Spule 1 wird der Gleichstrom per Schalter EIN-geschaltet. Was zeigt ein Voltmeter an Spule 2?',
    options: [
      'Im Einschaltmoment zuckt das Voltmeter kurz aus und fällt sofort wieder auf null zurück, sobald der Strom konstant fließt',
      'Das Voltmeter zeigt dauerhaft eine konstante Spannung an, solange Spule 1 eingeschaltet bleibt',
      'Das Voltmeter zeigt überhaupt nichts an, weil sich keine der beiden Spulen mechanisch bewegt hat',
      'Das Voltmeter schlägt erst nach mehreren Minuten Wartezeit langsam nach rechts aus'
    ],
    correct: 0,
    hint: 'Ruheinduktion: Beim Einschalten baut sich das Magnetfeld in Spule 1 erst AUF (Feldänderung!) – danach ist der Gleichstrom konstant!',
    explanation: 'Auch ohne Bewegung induziert das anwachsende Magnetfeld beim Einschalten kurzzeitig eine Spannung in Spule 2 (und beim Ausschalten umgekehrt!).'
  },
  {
    q: 'Welche vier Möglichkeiten gibt es insgesamt, um in einer Spule eine höhere Induktionsspannung zu erzielen?',
    options: [
      'Stärkerer Magnet (größeres B), schnellere Feldänderung, mehr Windungen N und größere Querschnittsfläche A',
      'Schwächerer Magnet, langsamere Bewegung, dünnerer Kunststoffkern und kleinere Spulenfläche',
      'Längere Ruhepause des Magneten in der Spule und dickerer Lack auf dem Kupferdraht',
      'Niedrigere Raumtemperatur, kleinere Windungszahl N und offener Schalter'
    ],
    correct: 0,
    hint: 'Mehr Windungen N, größere Fläche A und eine schnellere Änderung eines stärkeren Magnetfelds B wirken alle verstärkend!',
    explanation: 'U_ind wächst mit der Windungszahl N, der Spulenfläche A sowie der Änderungsgeschwindigkeit des Magnetfelds B (plus Weicheisenkern!).'
  },
  {
    q: 'Wie erklärt man die „Bewegungsinduktion“ (ein gerader Leiterstab wird quer durch ein Magnetfeld bewegt) direkt mithilfe der Lorentzkraft aus Welt 3?',
    options: [
      'Mit dem Stab bewegen sich auch seine freien Leitungselektronen durchs Magnetfeld; die Lorentzkraft schiebt sie an ein Stabende (Ladungstrennung = Spannung!)',
      'Die Protonen im Atomkern schmelzen durch die Bewegung und verwandeln sich in freien elektrischen Strom',
      'Die Luftreibung am bewegten Metallstab lädt das Kupfer elektrostatisch wie einen Luftballon auf',
      'Das Magnetfeld vernichtet die Elektronen an einem Ende und erzeugt am anderen Ende neue'
    ],
    correct: 0,
    hint: 'Bewegter Draht = bewegte Elektronen im Magnetfeld! Welche Kraft aus Welt 3 drückt bewegte Elektronen längs durch den Draht?',
    explanation: 'Die Lorentzkraft treibt die mitbewegten Leitungselektronen zu einem Leiterende: Ein Ende wird negativ, das andere positiv -> Induktionsspannung!'
  },
  {
    q: 'Ein geschlossener Drahtring wird in einem großen, völlig HOMOGENEN Magnetfeld geradlinig verschoben, ohne sich zu drehen und ohne den Feldbereich zu verlassen. Wird eine Spannung induziert?',
    options: [
      'Nein (0 V), weil genauso viele Feldlinien in der Ringfläche bleiben wie vorher – der magnetische Fluss durch den Ring ändert sich nicht!',
      'Ja, eine sehr hohe Spannung, weil jede Bewegung im Magnetfeld immer einen Ringstrom antreibt',
      'Ja, aber nur dann, wenn der Ring aus ferromagnetischem Eisen statt aus Kupfer besteht',
      'Ja, und zwar proportional zum Quadrat der Verschiebegeschwindigkeit'
    ],
    correct: 0,
    hint: 'Im homogenen Feld ist B überall gleich dicht: Durch den verschobenen Ring gehen zu jedem Zeitpunkt exakt gleich viele Feldlinien!',
    explanation: 'Da weder Feldstärke B noch durchsetzte Fläche A noch der Winkel sich ändern, bleibt der magnetische Fluss konstant -> U_ind = 0 V.'
  },
  {
    q: 'Was passiert dagegen, wenn man denselben Drahtring im homogenen Magnetfeld um eine Achse quer zu den Feldlinien DREHT?',
    options: [
      'Jetzt wird eine Wechselspannung induziert, weil sich die vom Magnetfeld senkrecht durchsetzte wirksame Fläche ständig ändert!',
      'Auch beim Drehen bleibt die Spannung immer null, solange das Magnetfeld homogen ist',
      'Es entsteht eine konstante Gleichspannung, die niemals ihr Vorzeichen wechselt',
      'Der Ring hört sofort auf, elektrischen Strom leiten zu können'
    ],
    correct: 0,
    hint: 'Steht der Ring quer zum Feld, gehen maximal viele Feldlinien hindurch; steht er flach längs zum Feld, geht KEINE einzige Linie hindurch!',
    explanation: 'Durch die Drehung schwankt die wirksame Querschnittsfläche periodisch zwischen +A, 0 und −A – das ist das Grundprinzip jedes Generators!'
  },
  {
    q: 'Wie wandelt ein dynamisches Mikrofon auf der Konzertbühne deine Stimme in elektrische Signale um (genau umgekehrt zum Lautsprecher!)?',
    options: [
      'Schallwellen versetzen eine Membran samt kleiner Spule vor einem Dauermagneten in Schwingung, wodurch im Takt der Stimme eine Wechselspannung induziert wird',
      'Ein starker Elektromotor im Mikrofon saugt die Schallwellen an und verstärkt die Luftbewegung',
      'Die Wärme der Atemluft erwärmt ein Bimetall im Mikrofonkopf und schaltet einen Batteriestrom',
      'Ein kleiner Lautsprecher im Griff sendet Ultraschall aus und misst die Echolaufzeit zum Mund'
    ],
    correct: 0,
    hint: 'Lautsprecher (Welt 3): Strom rein -> Lorentzkraft -> Membran schwingt. Dynamisches Mikrofon (Welt 4): Membran schwingt im Magnetfeld -> ?',
    explanation: 'Beim dynamischen Mikrofon bewegt der Schall die Schwingspule im Magnetfeld und induziert eine tonfrequente Wechselspannung.'
  },
  {
    q: 'Wie nimmt der magnetische Tonabnehmer (Pickup) einer elektrischen Gitarre die Schwingung der Stahlsaiten ab, ganz ohne Mikrofon für den Luftschall?',
    options: [
      'Unter jeder Stahlsaite sitzt ein kleiner Magnet mit Spule; die schwingende ferromagnetische Saite verändert das Magnetfeld in der Spule und induziert das Tonsignal',
      'Durch die Gitarrensaiten wird Starkstrom aus der Steckdose geleitet, der beim Greifen Funken schlägt',
      'Ein kleiner Laserstrahl tastet die Dicke der Gitarrensaite ab und misst ihre Temperatur',
      'Funktionieren würde das genauso gut mit Nylonsaiten, da das Material der Saite egal ist'
    ],
    correct: 0,
    hint: 'Deshalb braucht eine E-Gitarre zwingend Stahl-/Nickelsaiten (ferromagnetisch!) und funktioniert nicht mit Nylonsaiten!',
    explanation: 'Die magnetisierte Stahlsaite schwingt über der Tonabnehmerspule, ändert periodisch deren Magnetfeld und induziert die Ton-Wechselspannung.'
  },
  {
    q: 'Wie „merkt“ eine moderne Bedarfsampel an einer Straßenkreuzung, dass ein Auto oder Fahrrad auf der Haltelinie wartet?',
    options: [
      'Im Asphalt liegt eine Induktionsschleife; die Metallmasse des Fahrzeugs verändert deren Magnetfeld/Induktivität, was die Elektronik sofort registriert',
      'Unter jeder Kreuzung sitzt eine mechanische Personenwaage mit Federn über die gesamte Straßenbreite',
      'Ein Mikrofon im Ampelmast erkennt ausschließlich das Motorengeräusch laufender Verbrennungsmotoren',
      'Das Fahrzeug muss mit den Reifen zwei blanke Stromkabel auf der Fahrbahn kurzschließen'
    ],
    correct: 0,
    hint: 'Man sieht vor vielen Ampeln ein eingeschnittenes schwarzes Rechteck aus Vergussmasse im Asphalt!',
    explanation: 'Metallteile über der im Boden verlegten Drahtschleife verändern deren Wechselstrom-Magnetfeld (Wirbelströme/Influenz) und lösen das Grün-Signal aus.'
  },
  {
    q: 'Wie funktioniert eine „Schüttel-Taschenlampe“, die ganz ohne Batteriewechsel nach 30 Sekunden Schütteln leuchtet?',
    options: [
      'Ein kräftiger Neodym-Magnet gleitet beim Schütteln hin und her durch eine Spule und induziert Strom, der einen Kondensator/Akku für die LED lädt',
      'Durch die Reibungswärme der Hand beim Schütteln beginnt ein Glühdraht thermisch zu glühen',
      'Im Inneren schlagen Feuersteine gegeneinander und beleuchten einen Hohlspiegel',
      'Die geschüttelte Luft im Gehäuse lädt die LED direkt durch Schalldruck auf'
    ],
    correct: 0,
    hint: 'Man sieht im durchsichtigen Griff oft direkt den silbernen Magnetzylinder durch die kupferne Spulenwicklung sausen!',
    explanation: 'Bewegungsenergie der Hand -> hin- und hergleitender Magnet in der Spule -> Induktionsstrom -> Gleichrichter + Speicher -> LED leuchtet.'
  },
  {
    q: 'Was geschieht in dem Moment, in dem man den Strom in einer zuvor eingeschalteten Sendespule (Spule 1) auf einem gemeinsamen Eisenkern plötzlich AUSSCHALTET?',
    options: [
      'Das zusammenbrechende Magnetfeld induziert in der Nachbarspule (Spule 2) einen kurzen Spannungsstoß mit umgekehrter Polung wie beim Einschalten',
      'Beim Ausschalten kann grundsätzlich keine Spannung mehr induziert werden, weil ja kein Strom mehr fließt',
      'In Spule 2 bleibt die induzierte Spannung nach dem Ausschalten für mehrere Minuten stehen',
      'Der Spannungsstoß beim Ausschalten hat exakt dieselbe Polung wie beim Einschalten'
    ],
    correct: 0,
    hint: 'Auch der Abbau des Magnetfelds von B auf 0 ist eine rasche FeldÄNDERUNG – nur mit umgekehrtem Vorzeichen!',
    explanation: 'Das rasche Zusammenbrechen des Magnetfelds beim Öffnen des Schalters bewirkt eine besonders schnelle Feldänderung und einen kräftigen Gegen-Spannungspuls!'
  },

  // =========================================================================
  // STUFE 2 (Fragen 21 - 40): LENZ'SCHE REGEL & WIRBELSTRÖME (Unterlevel 4.2)
  // =========================================================================
  {
    q: 'Wie lautet die berühmte Lenz’sche Regel (1833) über die Richtung des Induktionsstroms?',
    options: [
      'Der Induktionsstrom ist stets so gerichtet, dass sein eigenes Magnetfeld der Ursache seiner Entstehung entgegenwirkt',
      'Der Induktionsstrom verstärkt die Bewegung des Magneten immer weiter, bis die Spule glüht',
      'Der Induktionsstrom fließt in jeder Spule unabhängig von der Bewegung immer im Uhrzeigersinn',
      'Der Induktionsstrom wirkt der Ursache nur beim Hineinschieben entgegen, beim Herausziehen hilft er mit'
    ],
    correct: 0,
    hint: 'Merksatz: „Induktionsströme sind kleine Rebellen – sie bremsen immer genau die Veränderung ab, die sie erzeugt!“',
    explanation: 'Heinrich Friedrich Emil Lenz erkannte: Der Induktionsstrom hemmt durch sein eigenes Magnetfeld stets die Bewegung bzw. Feldänderung, durch die er entsteht.'
  },
  {
    q: 'Auf welchen fundamentalen Erhaltungssatz der gesamten Physik lässt sich die Lenz’sche Regel direkt zurückführen?',
    options: [
      'Auf den Energieerhaltungssatz (denn würde der Induktionsstrom die Bewegung noch antreiben, entstünde elektrische UND Bewegungsenergie aus dem Nichts!)',
      'Auf das Archimedische Prinzip des statischen Auftriebs in Flüssigkeiten',
      'Auf das Gesetz der konstanten Lichtgeschwindigkeit im luftleeren Vakuum',
      'Auf die Dichteanomalie des Wassers bei einer Temperatur von vier Grad Celsius'
    ],
    correct: 0,
    hint: 'Um elektrische Energie im Stromkreis zu gewinnen, MUSS man beim Bewegen des Magneten mechanische Arbeit gegen eine Bremskraft verrichten!',
    explanation: 'Wäre der Induktionsstrom fördernd statt hemmend, würde sich der Magnet von selbst immer schneller beschleunigen (Perpetuum mobile – unmöglich!).'
  },
  {
    q: 'Du schiebst den NORDPOL eines Stabmagneten von links auf eine kurzgeschlossene (geschlossene) Spule zu. Welcher Magnetpol bildet sich durch den Induktionsstrom am linken Ende der Spule?',
    options: [
      'Ebenfalls ein Nordpol, damit die Spule den herannahenden Nordpol abstößt und seine Bewegung hemmt',
      'Ein Südpol, damit die Spule den Magneten freundlich in sich hineinzieht',
      'Gar kein Magnetpol, da Induktionsströme niemals ein eigenes Magnetfeld besitzen',
      'Zuerst ein Südpol und erst nach dem Stillstand des Magneten ein Nordpol'
    ],
    correct: 0,
    hint: 'Ursache = Annäherung eines Nordpols. Wie wehrt sich die Spule gegen diese Annäherung? Durch Abstoßung (Nord gegen Nord)!',
    explanation: 'Nach Lenz hemmt die Spule das Hineinschieben des Nordpols, indem sie ihm einen gleichnamigen Nordpol entgegenstellt (Abstoßung).'
  },
  {
    q: 'Jetzt ZIEHST du denselben NORDPOL wieder nach links aus der geschlossenen Spule HERAUS. Welcher Magnetpol bildet sich nun am linken Spulenende?',
    options: [
      'Ein Südpol, der den davoneilenden Nordpol anzieht und so das Herausziehen abbremst!',
      'Wieder ein Nordpol, der den Magneten zusätzlich mit Schwung hinausschießt',
      'Gar kein Pol, weil beim Herausziehen die Lenz’sche Regel nicht mehr gilt',
      'Auf beiden Seiten der Spule gleichzeitig zwei magnetische Nordpole'
    ],
    correct: 0,
    hint: 'Ursache jetzt = Wegziehen des Nordpols! Wie hemmt die Spule das Wegziehen? Indem sie ihn festhalten will (Anziehung durch Südpol)!',
    explanation: 'Beim Annähern stößt die geschlossene Spule ab (N gegen N), beim Entfernen zieht sie zurück (S hält N) – man spürt in BEIDE Richtungen Widerstand!'
  },
  {
    q: 'Ein leichter, geschlossener Aluminiumring hängt frei wie eine Schaukel an Fäden (Thomson-Ring / Waltenhofen). Man stößt den Nordpol eines Stabmagneten rasch auf den Ring zu, ohne ihn zu berühren. Was macht der Aluminiumring?',
    options: [
      'Der unmagnetische Aluminiumring weicht vor dem herannahenden Magneten zurück (und folgt ihm beim raschen Herausziehen hinterher!)',
      'Es passiert gar nichts, weil Aluminium nicht ferromagnetisch ist und nie auf Magnete reagiert',
      'Der Aluminiumring springt schon beim Annähern sofort an den Nordpol und bleibt daran kleben',
      'Der Aluminiumring dreht sich nur um 90° auf die Seite und bleibt am selben Ort hängen'
    ],
    correct: 0,
    hint: 'Aluminium ist zwar nicht ferromagnetisch, aber ein super Stromleiter! Im geschlossenen Ring fließt sofort ein kräftiger Induktionsstrom!',
    explanation: 'Der im Aluminiumring induzierte Ringstrom baut ein Gegenmagnetfeld auf -> nach Lenz weicht der Ring dem nahenden Pol aus!'
  },
  {
    q: 'Man wiederholt exakt denselben Versuch mit einem Aluminiumring, der an einer Stelle DURCHGESÄGT ist (kleiner Luftspalt im Ring). Was beobachtet man jetzt beim Annähern des Magneten?',
    options: [
      'Der geschlitzte Ring bewegt sich fast gar nicht mehr, weil durch den Schlitz kein geschlossener Induktionsstrom im Ring fließen kann!',
      'Der geschlitzte Ring weicht genauso stark zurück wie der geschlossene Ring',
      'Der geschlitzte Ring wird jetzt doppelt so stark vom Magneten abgestoßen',
      'Im Luftspalt entsteht bei Handbewegung ein meterlanger Blitz'
    ],
    correct: 0,
    hint: 'Es wird zwar noch eine kleine Spannung zwischen den Schlitzenden induziert – aber ohne Stromfluss entsteht kein bremsendes Gegenmagnetfeld!',
    explanation: 'Der Schlitz unterbricht den Stromkreis: Ohne Induktionsstrom I_ind gibt es kein Gegenmagnetfeld und keine Abstoßung nach Lenz!'
  },
  {
    q: 'Was versteht man unter „Wirbelströmen“ (Foucaultschen Strömen)?',
    options: [
      'Kreisförmig geschlossene Induktionsströme in ausgedehnten Metallplatten oder -blöcken, wenn sich dort das Magnetfeld ändert',
      'Luftwirbel, die durch den Kühlventilator eines großen Elektromotors entstehen',
      'Elektrische Ströme, die ausschließlich in spiralförmig gewickelten Spulendrähten fließen',
      'Wasserwirbel in den Rohrleitungen eines Wasserkraftwerks vor der Turbine'
    ],
    correct: 0,
    hint: 'In einem massiven Kupfer- oder Aluminiumblech gibt es keine vorgegebenen Drahtbahnen – der Induktionsstrom kreist dort wie ein Strudel im Blech!',
    explanation: 'Bewegt sich ein flächiger elektrischer Leiter durch ein inhomogenes (oder zeitlich wechselndes) Magnetfeld, fließen in ihm kreisende Wirbelströme.'
  },
  {
    q: 'Ein massives Kupferpendel schwingt zwischen die Pole eines starken Elektromagneten. Solange der Magnet AUS ist, schwingt es frei hin und her. Was passiert sofort beim EINSCHALTEN des Magneten?',
    options: [
      'Das Kupferpendel wird beim Eintauchen ins Magnetfeld wie in zähem Honig schlagartig abgebremst (Wirbelstrombremse!)',
      'Das Kupferpendel schwingt immer höher und schneller aus dem Magneten hinaus',
      'Das Kupferpendel schlägt hart gegen den Nordpol und bleibt dort magnetisch haften',
      'Das Kupferpendel schwingt völlig ungestört weiter, da Kupfer unmagnetisch ist'
    ],
    correct: 0,
    hint: 'Waltenhofensches Pendel: Im massiven Kupferblech entstehen starke Wirbelströme, die nach Lenz jede Bewegung bremsen!',
    explanation: 'Die induzierten Wirbelströme erzeugen nach der Lenz’schen Regel eine starke Bremskraft und wandeln die Bewegungsenergie in Wärme im Kupferblech um.'
  },
  {
    q: 'Was passiert dagegen beim selben Pendelversuch, wenn man das massive Kupferblech gegen ein kammartig GESCHLITZTES Kupferblech austauscht?',
    options: [
      'Das geschlitzte Pendel schwingt fast ungebremst weiter, weil die Schlitze die großen Wirbelstrombahnen unterbrechen!',
      'Das geschlitzte Pendel bremst noch viel stärker als das massive Kupferblech',
      'Das geschlitzte Pendel wird vom Magneten seitlich aus der Halterung gerissen',
      'In den Schlitzen gefriert die Luft durch magnetische Abkühlung'
    ],
    correct: 0,
    hint: 'Die Schlitze zwingen den Wirbelströmen enge Umwege mit hohem Widerstand auf – kaum Wirbelstrom = kaum Bremswirkung!',
    explanation: 'Schlitze unterbinden großflächige Wirbelströme drastisch – ein eindrucksvoller Beweis, dass wirklich die Induktionsströme die Bremse waren!'
  },
  {
    q: 'Wo werden solche berührungslosen Wirbelstrombremsen in der modernen Technik gezielt eingesetzt, und was ist ihr größter Vorteil?',
    options: [
      'In Hochgeschwindigkeitszügen (ICE), LKW-Retardern, Achterbahnen und Heimtrainern – sie arbeiten völlig verschleißfrei ohne Abrieb!',
      'Als Feststell-Handbremse am geparkten Auto am steilen Berg, weil sie auch im völligen Stillstand maximal fest hält',
      'In Kunststoff-Fahrradbremsen auf Gummireifen, weil Gummi besonders starke Wirbelströme leitet',
      'Als Hauptantrieb in Flugzeugtriebwerken, um die Turbinen auf Überschall zu beschleunigen'
    ],
    correct: 0,
    hint: 'Kein Bremsklotz schleift auf Metall -> kein Verschleiß! (Und aufgepasst: Im Stillstand v = 0 ist die Bremskraft null, also KEINE Parkbremse!)',
    explanation: 'Wirbelstrombremsen bremsen berührungslos, ruckfrei und ohne mechanischen Verschleiß – je höher das Tempo v, desto stärker die Bremskraft!'
  },
  {
    q: 'Warum kann eine reine Wirbelstrombremse einen Zug am steilen Gefälle zwar sanft auf Schrittgeschwindigkeit abbremsen, ihn aber NIEMALS im völligen Stillstand als Parkbremse festhalten?',
    options: [
      'Weil im Stillstand (Geschwindigkeit v = 0) keine Magnetfeldänderung mehr auftritt und somit keine Wirbelströme und keine Bremskraft mehr induziert werden!',
      'Weil der Elektromagnet im Stillstand sofort seine gesamte magnetische Wirkung verliert',
      'Weil die Schienen aus Stahl im Stillstand zu heiß für das Magnetfeld werden',
      'Weil die Bremskraft einer Wirbelstrombremse bei v = 0 sogar in eine Beschleunigung umschlägt'
    ],
    correct: 0,
    hint: 'Ohne Bewegung keine Bewegungsinduktion! Sinkt v gegen null, sinken auch U_ind, I_Wirbel und die Bremskraft auf null!',
    explanation: 'Die Bremskraft einer Wirbelstrombremse ist proportional zur Geschwindigkeit v – für den letzten Halt bis zum Parken braucht man immer eine mechanische Bremse.'
  },
  {
    q: 'Warum baut man die Eisenkerne von Transformatoren und Wechselstrommotoren NIEMALS aus einem massiven Eisenklotz, sondern schichtet sie aus vielen dünnen, gegeneinander isolierten Eisenblechen?',
    options: [
      'Um unerwünschte Wirbelströme im Eisenkern zu unterdrücken, die den Kern sonst stark aufheizen und viel Energie verschwenden würden',
      'Weil sich dünne Bleche viel schwerer magnetisieren lassen als ein massiver Eisenblock',
      'Damit Luft zwischen den Blechen hindurchpfeifen und einen Warnton erzeugen kann',
      'Weil massives Eisen elektrischen Wechselstrom überhaupt nicht leiten könnte'
    ],
    correct: 0,
    hint: 'Beim Trafo sind Wirbelströme im Eisenkern KEINE gewünschte Bremse, sondern reiner Wärmeverlust – wie beim geschlitzten Kupferpendel helfen Isolierschichten!',
    explanation: 'Geblechte (lamellierte) Eisenkerne mit dünnen Lack-Isolierschichten sperren große Wirbelstrombahnen quer zu den Feldlinien und minimieren Wärmeverluste.'
  },
  {
    q: 'Bei einem modernen Induktionsherd bleibt die Glaskeramikplatte selbst relativ kühl, während der Topfboden blitzschnell heiß wird. Wie funktioniert das?',
    options: [
      'Eine Spule unter dem Glas erzeugt ein schnelles magnetisches Wechselfeld, das direkt im metallischen Topfboden starke Wirbelströme (und Ummagnetisierungswärme) induziert',
      'Unter der Glasplatte brennt eine unsichtbare Gasflamme, deren Infrarotstrahlung nur Metall erwärmt',
      'Der Herd leitet den 230-Volt-Netzstrom über zwei offene Kontakte direkt durch das Kochwasser',
      'Ein starker Dauermagnet dreht die Wassermoleküle im Topf direkt wie in einer Mikrowelle'
    ],
    correct: 0,
    hint: 'Hier sind die Wirbelströme im ferromagnetischen Topfboden ausdrücklich ERWÜNSCHT: Die Wärme entsteht direkt im Topfboden selbst!',
    explanation: 'Hochfrequenter Wechselstrom (ca. 20–50 kHz) in der Herdspule induziert kräftige Wirbelströme im Topfboden, dessen elektrischer Widerstand sie sofort in Kochwärme umwandelt.'
  },
  {
    q: 'Warum funktioniert ein normaler Glas-, Keramik- oder reiner Aluminiumtopf auf einem Standard-Induktionskochfeld NICHT (bzw. warum prüft man Kochtöpfe mit einem kleinen Küchenmagneten)?',
    options: [
      'Glas und Keramik leiten gar keinen Strom (keine Wirbelströme!), und für hohe Heizleistung benötigt das Feld einen ferromagnetischen Topfboden (z. B. Gusseisen oder Magnet-Edelstahl)',
      'Weil Glas und Aluminium auf einem Induktionsherd innerhalb einer Sekunde schmelzen würden',
      'Weil Aluminiumtöpfe vom Magnetfeld des Herdes bis an die Küchendecke abgestoßen werden',
      'Weil der Induktionsherd nur mit Töpfen funktioniert, deren Boden komplett aus Kunststoff besteht'
    ],
    correct: 0,
    hint: 'Haftet ein Magnet am Topfboden, bündelt der Boden das Wechselfeld stark und hat genau den richtigen Widerstand für kräftige Heiz-Wirbelströme!',
    explanation: 'Isolatoren wie Glas lassen überhaupt keine Wirbelströme zu; ein ferromagnetischer Stahlboden bündelt das Feld und setzt die Wirbelströme optimal in Wärme um.'
  },
  {
    q: 'Schau-Experiment: Man lässt einen kleinen, extrem starken Neodym-Magneten senkrecht durch ein dickwandiges KUPFERROHR fallen. Was beobachtet man beim Blick von oben ins Rohr?',
    options: [
      'Obwohl Kupfer unmagnetisch ist, schwebt der Magnet wie in Zeitlupe gleichförmig langsam durch das Rohr nach unten!',
      'Der Magnet fällt im unmagnetischen Kupferrohr exakt im freien Fall mit g = 9,81 m/s² hinunter',
      'Der Magnet klebt sofort oben an der ersten Kupferwand fest und fällt gar nicht hinunter',
      'Der Magnet wird nach der halben Rohrlänge wieder oben aus dem Kupferrohr herausgeschossen'
    ],
    correct: 0,
    hint: 'Unter dem fallenden Magneten entstehen im Kupferrohr Ringströme, die ihn abstoßen, und über ihm Ringströme, die ihn zurückhalten (Lenz)!',
    explanation: 'Kräftige Wirbelströme in der Kupferwand bremsen den Fall nach Lenz so stark ab, dass der Magnet mit kleiner, konstanter Sinkgeschwindigkeit hinabgleitet!'
  },
  {
    q: 'Zwei kleine Glühlämpchen liegen parallel an derselben Gleichspannungsquelle: Vor Lampe 1 sitzt nur ein Vorwiderstand, vor Lampe 2 eine große Spule mit Eisenkern (gleicher Gleichstromwiderstand). Man legt den Schalter um. Was passiert?',
    options: [
      'Lampe 1 leuchtet sofort hell auf, während Lampe 2 wegen der „Selbstinduktion“ der Spule merklich verzögert erst nach einem kurzen Moment aufleuchtet!',
      'Beide Lampen leuchten auf die tausendstel Sekunde exakt gleichzeitig auf',
      'Lampe 2 hinter der Spule leuchtet viel früher auf als Lampe 1 hinter dem Widerstand',
      'Lampe 2 bleibt dauerhaft dunkel, weil eine Spule Gleichstrom grundsätzlich komplett sperrt'
    ],
    correct: 0,
    hint: 'Wenn in Spule 2 der Strom ansteigen will, wächst ihr EIGENES Magnetfeld -> sie induziert in sich selbst eine Gegenspannung nach Lenz, die den Stromanstieg bremst!',
    explanation: 'Selbstinduktion: Das sich aufbauende eigene Magnetfeld der Spule induziert nach Lenz eine Gegenspannung, die das Anwachsen des Stroms verzögert.'
  },
  {
    q: 'Warum kann beim abrupten AUSSCHALTEN einer großen, stromdurchflossenen Spule mit Eisenkern am Schalter ein kräftiger Schaltfunke überspringen?',
    options: [
      'Weil das extrem rasch zusammenbrechende Magnetfeld durch Selbstinduktion eine sehr hohe Spannungsspitze erzeugt, die den Stromfluss nach Lenz aufrechterhalten will!',
      'Weil sich im Schalter beim Öffnen Reibungselektrizität wie an einem Wollpullover bildet',
      'Weil der Eisenkern beim Ausschalten seine gespeicherte Wärme als Feuerfunken abgibt',
      'Weil die Batterie beim Öffnen des Schalters kurzzeitig ihre Spannung verzehnfacht'
    ],
    correct: 0,
    hint: 'Ursache = plötzlicher Stromabbruch (Δt winzig klein!). Nach Lenz stemmt sich die Selbstinduktionsspannung mit hunderten Volt gegen das Abschalten (Zündspulen-Prinzip im Auto)!',
    explanation: 'Da ΔI / Δt beim Abreißen des Kontakts riesig ist, entsteht eine hohe Selbstinduktionsspannung, die die Luftstrecke im sich öffnenden Schalter als Funken durchschlägt.'
  },
  {
    q: 'Ein Handkurbel-Generator im Physikraum wird zuerst im Leerlauf (ohne angeschlossene Lampe) gedreht und danach mit angeschlossener, hell leuchtender Glühlampe. Was spürt man deutlich in der Hand?',
    options: [
      'Sobald die Lampe angeschlossen wird und Strom fließt, lässt sich die Kurbel spürbar SCHWERER drehen!',
      'Mit angeschlossener Lampe dreht sich die Kurbel viel LEICHTER, weil der Strom anschiebt',
      'Man spürt überhaupt keinen Unterschied – Leerlauf und Vollbetrieb erfordern exakt dieselbe Kraft',
      'Die Kurbel dreht sich nach dem Anschließen der Lampe ganz von allein weiter'
    ],
    correct: 0,
    hint: 'Erst mit geschlossener Lampe fließt ein InduktionsSTROM – und dessen Lorentzkraft wirkt nach Lenz deiner Kurbeldrehung entgegen!',
    explanation: 'Fließt der Laststrom, erzeugt er im Generator ein bremsendes Gegenmoment (Lenz): Du musst genau die mechanische Arbeit hineinstecken, die als Licht abgestrahlt wird!'
  },
  {
    q: 'Was versteht man bei modernen Elektroautos, Zügen und manchen E-Bikes unter „Rekuperation“ (Nutzbremsung)?',
    options: [
      'Beim Bremsen oder Bergabfahren arbeitet der Elektromotor als Generator, bremst das Fahrzeug nach Lenz ab und speist die gewonnene elektrische Energie zurück in den Akku',
      'Die heißen Bremsscheiben erwärmen Wasser, das über eine kleine Dampfturbine den Innenraum heizt',
      'Der Akku wird während der Fahrt durch den Fahrtwind elektrostatisch von außen aufgeladen',
      'Beim Bremsen wird der Motor kurzzeitig rückwärts gepolt und verbraucht doppelt so viel Akkustrom'
    ],
    correct: 0,
    hint: 'Ein Elektromotor und ein Generator sind im Prinzip dasselbe Bauteil – dreht das rollende Rad den Motor an, wird er zum Stromerzeuger!',
    explanation: 'Bei der Rekuperation wandelt der als Generator geschaltete Fahrmotor kinetische Energie in elektrische Energie für den Akku um und bremst dabei verschleißarm.'
  },
  {
    q: 'Carolin schaltet abends an ihrem Trekkingrad das Licht über den Nabendynamo im Vorderrad ein. Warum spürt sie gemäß der Lenz’schen Regel erst ab dem Einschalten des Scheinwerfers einen winzigen zusätzlichen Tretwiderstand?',
    options: [
      'Weil erst bei geschlossenem Lichtstromkreis ein Induktionsstrom durch die Dynamospule fließt, dessen Magnetfeld der Raddrehung nach Lenz entgegenwirkt',
      'Weil beim Einschalten zwei Gummiklötze in der Radnabe kräftig an die Felge gepresst werden',
      'Weil das nach vorne abgestrahlte Scheinwerferlicht das Fahrrad durch Rückstoß nach hinten drückt',
      'Das stimmt nicht – ein Dynamo bremst im ausgeschalteten Leerlauf exakt genauso stark wie unter Volllast'
    ],
    correct: 0,
    hint: 'Ohne Licht (offener Schalter) wird zwar Leerlaufspannung induziert, aber ohne Strom I = 0 entsteht kaum Gegenkraft (abgesehen von winzigen Eisenverlusten)!',
    explanation: 'Für die 3 Watt Lichtleistung muss nach dem Energieerhaltungssatz mechanische Tretleistung aufgebracht werden – vermittelt über das bremsende Magnetfeld des Induktionsstroms!'
  },

  // =========================================================================
  // STUFE 3 (Fragen 41 - 60): GENERATOR & WECHSELSTROM (Unterlevel 4.3)
  // =========================================================================
  {
    q: 'Worin liegt der grundlegende Unterschied zwischen einem Gleichstrommotor (Welt 3) und einem Wechselstromgenerator (Welt 4)?',
    options: [
      'Der Motor wandelt elektrische in mechanische Energie um; der Generator wandelt umgekehrt per Induktion mechanische Drehbewegung in elektrische Energie um',
      'Der Motor besitzt Spulen und Magnete, während ein Generator komplett ohne Magnetfelder auskommt',
      'Ein Motor kann sich nur rechts herum drehen, ein Generator grundsätzlich nur links herum',
      'Der Motor erzeugt Wechselstrom für das Hausnetz, der Generator verbraucht ihn'
    ],
    correct: 0,
    hint: 'Beide bestehen aus Rotor und Stator – nur Ursache und Wirkung (Energieflussrichtung) sind vertauscht!',
    explanation: 'Generator und Elektromotor sind energetische Gegenstücke: Bewegung + Magnetfeld -> Induktionsstrom (Generator) vs. Strom + Magnetfeld -> Bewegung (Motor).'
  },
  {
    q: 'Wie greift ein klassischer Außenpol-Wechselstromgenerator die induzierte Spannung von der rotierenden Leiterschleife ab (im Gegensatz zum geschlitzten Kommutator beim Gleichstrommotor)?',
    options: [
      'Über zwei getrennte, ununterbrochene (geschlossene) Schleifringe mit je einer Schleifbürste',
      'Über einen zweigeteilten Halbring-Kommutator, der jede halbe Drehung die Anschlüsse vertauscht',
      'Über zwei feste angelötete Kabel, die sich beim Drehen einfach immer weiter aufwickeln',
      'Komplett ohne elektrische Leitungen ausschließlich über Schallwellen durch die Luft'
    ],
    correct: 0,
    hint: 'Jedes Ende der Drehspule bleibt dauerhaft mit seinem EIGENEN geschlossenen Metallring verbunden – so bleibt der natürliche Richtungswechsel (Wechselspannung) erhalten!',
    explanation: 'Zwei geschlossene Schleifringe übertragen die in der rotierenden Spule natürlich entstehende sinusförmige Wechselspannung unverändert nach außen.'
  },
  {
    q: 'Welche Kurvenform zeigt ein Oszilloskop für den zeitlichen Verlauf der Spannung U(t), wenn sich eine Spule gleichmäßig in einem homogenen Magnetfeld dreht?',
    options: [
      'Eine glatte, periodisch zwischen Plus und Minus schwingende Sinuskurve',
      'Eine waagerechte, völlig konstante Gerade oberhalb der Zeitachse',
      'Eine streng monoton ansteigende Parabel, die immer größer wird',
      'Eine unregelmäßige Zickzack-Kurve ohne wiederkehrenden Rhythmus'
    ],
    correct: 0,
    hint: 'Die wirksame Fläche ändert sich beim gleichmäßigen Drehen im Kreis nach einer Kreisfunktion (Sinus / Kosinus)!',
    explanation: 'Gleichförmige Rotation einer Spule im homogenen Magnetfeld induziert eine sinusförmige Wechselspannung.'
  },
  {
    q: 'In welcher Stellung der rotierenden Leiterschleife im homogenen Magnetfeld erreicht die induzierte Wechselspannung im jeweiligen Augenblick den Wert NULL (Nulldurchgang)?',
    options: [
      'Wenn die Spulenebene genau SENKRECHT zu den Feldlinien steht (Umkehrpunkt des Flusses: maximal viele Feldlinien gehen hindurch, aber für einen Moment ändert sich ihre Zahl kaum!)',
      'Wenn die Spulenebene genau PARALLEL zu den Feldlinien liegt und die Drähte die Feldlinien im 90°-Winkel schneiden',
      'Die Spannung eines laufenden Wechselstromgenerators hat niemals Nulldurchgänge',
      'Nur dann, wenn die Drehachse des Generators kurzzeitig komplett stillsteht'
    ],
    correct: 0,
    hint: 'Aufgepasst, beliebte Verwechslung: Nicht fragen, wann der Fluss Φ am größten ist, sondern wann seine ÄNDERUNG am kleinsten (null) ist – oder wann die Drähte kurz PARALLEL zu B gleiten!',
    explanation: 'Steht die Spulenfläche senkrecht zu B, ist der Fluss zwar maximal, bewegt sich dort aber im Scheitelpunkt flach (Drähte bewegen sich kurz parallel zu B -> F_L = 0 -> U_ind = 0 V)!'
  },
  {
    q: 'In welcher Stellung der rotierenden Leiterschleife ist der Betrag der induzierten Spannung dagegen MAXIMAL (Scheitelwert)?',
    options: [
      'Wenn die Spulenebene gerade PARALLEL zu den Feldlinien durchläuft (dort schneiden die Längsdrähte die Feldlinien senkrecht mit maximaler Flussänderung!)',
      'Wenn die Spulenebene exakt SENKRECHT zu den Feldlinien steht',
      'Nur in der ersten Sekunde nach dem Einschalten der Antriebsturbine',
      'Immer dann, wenn die Drehgeschwindigkeit der Spule am kleinsten ist'
    ],
    correct: 0,
    hint: 'Geht die Spulenfläche parallel durchs Feld, ist der Fluss selbst zwar gerade 0, aber er wechselt dort am ALLERSTEILSTEN von Plus nach Minus!',
    explanation: 'Parallel zu den Feldlinien bewegen sich die Leiterseiten im 90°-Winkel quer durch B -> maximale Lorentzkraft und maximale Änderungsrate -> Spannungsmaximum!'
  },
  {
    q: 'Wie oft wechselt die Spannung bei einer vollen 360°-Umdrehung einer einfachen Leiterschleife im zweipoligen Generator ihr Vorzeichen (Richtungswechsel)?',
    options: [
      'Zweimal pro voller Umdrehung (eine positive Halbwelle und eine negative Halbwelle)',
      'Nur ein einziges Mal nach jeweils zwei vollen Umdrehungen',
      'Viermal pro halber Umdrehung (achtmal pro voller Umdrehung)',
      'Überhaupt nicht – das Vorzeichen wechselt erst, wenn man die Drehrichtung umkehrt'
    ],
    correct: 0,
    hint: 'Eine Periode der Sinuskurve (360°) hat einen Berg (+) und ein Tal (−) – also zwei Nulldurchgänge mit Richtungswechsel!',
    explanation: 'Pro Umdrehung durchläuft jede Spulenseite einmal den Nordpol- und einmal den Südpolbereich -> 1 Periode mit 2 Richtungswechseln.'
  },
  {
    q: 'Welche Frequenz f und welchen Effektivwert der Spannung U hat das öffentliche Haushalts-Stromnetz (Steckdose) in Deutschland und ganz Europa?',
    options: [
      'Frequenz f = 50 Hz und Effektivspannung U = 230 V',
      'Frequenz f = 100 Hz und Gleichspannung U = 12 V',
      'Frequenz f = 60 Hz und Effektivspannung U = 110 V',
      'Frequenz f = 500 Hz und Effektivspannung U = 400.000 V'
    ],
    correct: 0,
    hint: 'Auf fast jedem Netzteil oder Wasserkocher steht auf dem Typenschild „230 V ~ 50 Hz“!',
    explanation: 'In Europa arbeitet das Haushaltsnetz mit sinusförmiger Wechselspannung von U_eff = 230 V und f = 50 Hz (in den USA z. B. 120 V / 60 Hz).'
  },
  {
    q: 'Was bedeutet die Netzfrequenz f = 50 Hz für die Periodendauer T einer vollen Schwingung und für die Anzahl der Stromrichtungswechsel pro Sekunde?',
    options: [
      'Eine Periode dauert T = 0,02 s (20 Millisekunden), und der Strom wechselt 100-mal pro Sekunde seine Richtung!',
      'Eine Periode dauert T = 50 s, und der Strom wechselt einmal pro Minute seine Richtung',
      'Eine Periode dauert T = 0,02 s, und der Strom wechselt nur 25-mal pro Sekunde seine Richtung',
      'Eine Periode dauert T = 0,5 s, und der Strom fließt immer nur von Plus nach Minus'
    ],
    correct: 0,
    hint: 'T = 1 / f = 1 / 50 s = 0,02 s. Und aufgepasst: Jede der 50 Perioden hat ZWEI Richtungswechsel (Hin und Zurück)!',
    explanation: 'Bei 50 vollen Schwingungen pro Sekunde (T = 20 ms) kehrt der Wechselstrom 2 · 50 = 100-mal pro Sekunde seine Fließrichtung um!'
  },
  {
    q: 'Warum baut man große Kraftwerksgeneratoren und Fahrraddynamos fast immer als „Innenpolmaschinen“ (der Magnet dreht sich innen, die Induktionsspulen stehen außen im Gehäuse fest)?',
    options: [
      'Weil man den starken erzeugten Strom dann direkt an festen Kabeln der Außenspulen abnehmen kann – ohne funkenschlagende, verschleißende Schleifringe!',
      'Weil in einer feststehenden Spule grundsätzlich eine zehnmal höhere Spannung entsteht als in einer drehenden',
      'Weil sich Kupferdraht physikalisch nicht drehen lässt, ohne seinen Widerstand zu verzehnfachen',
      'Weil ein rotierender Magnet im Gegensatz zu einer rotierenden Spule nach Lenz gar nicht abgebremst wird'
    ],
    correct: 0,
    hint: 'Im Kraftwerk fließen tausende Ampere bei tausenden Volt – über bewegliche Kohlebürsten auf Schleifringen wäre das ein riesiges Verschleiß- und Funkenproblem!',
    explanation: 'Steht die Statorspule fest und rotiert innen der Magnet (Polrad), kann der Hochleistungsstrom verschleißfrei über fest verschraubte Leitungen abgeführt werden.'
  },
  {
    q: 'Verdoppelt man bei einem Fahrraddynamo oder Modellgenerator die Drehzahl (er dreht sich doppelt so schnell), welche ZWEI Eigenschaften der induzierten Wechselspannung verdoppeln sich gleichzeitig?',
    options: [
      'Sowohl die Höhe der Spannung (Amplitude U_max) als auch die Frequenz f verdoppeln sich!',
      'Nur die Frequenz f verdoppelt sich, die Spannungshöhe bleibt exakt gleich',
      'Nur die Spannungshöhe verdoppelt sich, die Frequenz bleibt fest bei 50 Hz',
      'Die Spannung verdoppelt sich, während sich die Frequenz halbiert'
    ],
    correct: 0,
    hint: 'Doppelt so schnelle Drehung = doppelt so viele Umdrehungen pro Sekunde (f verdoppelt!) UND halbierte Zeit für jede Feldänderung (U_ind verdoppelt!)!',
    explanation: 'Schnellere Rotation bewirkt sowohl häufigere Perioden pro Sekunde (2·f) als auch eine doppelt so steile Flussänderung (2·U_max).'
  },
  {
    q: 'Was versteht man unter dem „Effektivwert“ U_eff = 230 V einer Wechselspannung (und wie hoch ist dabei eigentlich der maximale Scheitelwert U_max an der Steckdose)?',
    options: [
      '230 V Effektivwert liefern an einem Heizwiderstand dieselbe mittlere Leistung wie 230 V Gleichspannung; die Spannungsspitze liegt mit U_max = √2 · 230 V ≈ 325 V deutlich höher!',
      '230 V ist die allerhöchste Spitze der Sinuskurve, im Durchschnitt beträgt die Spannung genau 0 Volt',
      '230 V Effektivwert bedeutet, dass die Spannung konstant ohne Schwankung bei 230 V stehen bleibt',
      'Die Spannungsspitze liegt nur bei 115 V, wird aber wegen der zwei Leitungen doppelt gezählt'
    ],
    correct: 0,
    hint: 'Da die Sinuskurve zwischendurch immer wieder auf 0 V fällt, muss ihr Gipfel höher als 230 V sein (√2 · 230 V ≈ 1,414 · 230 V ≈ 325 V), um im Schnitt wie 230 V Gleichstrom zu heizen!',
    explanation: 'Der Effektivwert U_eff = U_max / √2 entspricht der wirkungsgleichen Gleichspannung; unsere 230-V-Steckdose erreicht 100-mal pro Sekunde Spitzen von ±325 V!'
  },
  {
    q: 'Wie viele Umdrehungen pro Sekunde (bzw. pro Minute) muss der Rotor eines einfachen ZWEIPOLIGEN Turbogenerators im Dampfkraftwerk exakt einhalten, um die Netzfrequenz von 50 Hz zu erzeugen?',
    options: [
      '50 Umdrehungen pro Sekunde (das sind 3.000 Umdrehungen pro Minute)',
      '100 Umdrehungen pro Sekunde (das sind 6.000 Umdrehungen pro Minute)',
      '1 Umdrehung pro Sekunde (das sind 60 Umdrehungen pro Minute)',
      '25 Umdrehungen pro Sekunde (das sind 1.500 Umdrehungen pro Minute)'
    ],
    correct: 0,
    hint: 'Bei 1 Polpaar (N und S) liefert jede volle Umdrehung genau 1 Sinus-Periode. Für 50 Perioden pro Sekunde (50 Hz) braucht man 50 U/s · 60 s/min!',
    explanation: '50 U/s · 60 s/min = 3.000 U/min. (Langsam laufende Wasserkraft-Turbinen nutzen stattdessen Polräder mit vielen Polpaaren, z. B. 20 Polpaare bei 150 U/min!)'
  },
  {
    q: 'Langsam drehende Wasserkraft- oder Windkraft-Generatoren schaffen keine 3.000 Umdrehungen pro Minute. Mit welchem konstruktiven Trick kann ein Wasserkraft-Generator schon bei 5 Umdrehungen pro Sekunde (300 U/min) direkt 50 Hz erzeugen?',
    options: [
      'Sein Polrad besitzt 10 Polpaare (also 20 abwechselnde Nord- und Südpole auf dem Umfang), sodass jede Umdrehung gleich 10 Sinus-Perioden erzeugt!',
      'Man wickelt die Kupferspulen zehnmal dicker, wodurch sich die Frequenz von 5 Hz auf 50 Hz erhöht',
      'Ein Transformator dahinter verzehnfacht die Frequenz von 5 Hz automatisch auf 50 Hz',
      'Das ist unmöglich – Wasserkraftwerke liefern deshalb immer nur 5 Hz ins Stromnetz'
    ],
    correct: 0,
    hint: 'Ein Transformator kann die Frequenz NIEMALS ändern! Aber wenn pro Umdrehung 10 Nord-Süd-Paare an der Spule vorbeiziehen: 5 U/s · 10 = 50 Hz!',
    explanation: 'Für die Generatorfrequenz gilt f = p · n (Polpaarzahl p mal Drehzahl n in 1/s): Mit p = 10 Polpaaren reichen schon n = 5 U/s für exakt 50 Hz!'
  },
  {
    q: 'Welche gemeinsame physikalische Endstufe zur Stromerzeugung besitzen Kohlekraftwerk, Gaskraftwerk, Kernkraftwerk, Wasserkraftwerk und Windkraftanlage alle gleichermaßen – und welches verbreitete System bildet die große Ausnahme ohne Generator?',
    options: [
      'Alle genannten Kraftwerke treiben über Turbinen/Rotoren einen Induktions-Generator an; die große Ausnahme ist die Photovoltaik-Solarzelle (direkter Photoeffekt ohne bewegte Teile!)',
      'Alle Kraftwerke inklusive Photovoltaik-Solarzellen arbeiten mit kleinen rotierenden Dampfgeneratoren',
      'Nur Windräder nutzen Induktionsgeneratoren, während Kohle- und Kernkraftwerke Wärme direkt ohne Magnete in Strom wandeln',
      'Wasserkraftwerke arbeiten elektrostatisch durch Wasserreibung, alle anderen mit Batterien'
    ],
    correct: 0,
    hint: 'Fast 90 % aller Kraftwerkstypen drehen am Ende einen Magneten an Spulen vorbei – nur ein flaches Solarpanel auf dem Dach hat keinerlei rotierende Teile!',
    explanation: 'Ob Wasserdampf, Flusswasser oder Wind: Überall treibt eine Turbine einen elektromagnetischen Generator an. Nur Solarzellen wandeln Licht im Halbleiter direkt in Gleichstrom.'
  },
  {
    q: 'Wie lässt sich ein Generator im Modellversuch so umbauen, dass er an seinen Anschlüssen statt Wechselspannung eine pulsierende GLEICHSPANNUNG (immer gleiches Vorzeichen) abgibt?',
    options: [
      'Man ersetzt die zwei getrennten Schleifringe durch einen zweigeteilten Kommutator (oder schaltet einen Dioden-Brückengleichrichter dahinter)',
      'Man dreht die Kurbel doppelt so schnell und verwendet einen doppelt so starken Magneten',
      'Man entfernt den Südpol des Magneten und lässt nur den Nordpol um die Spule kreisen',
      'Man tauscht den Kupferdraht der Spule gegen einen Eisendraht mit doppelter Windungszahl'
    ],
    correct: 0,
    hint: 'Genau das Bauteil, das beim Gleichstrommotor jede halbe Drehung umpolt, klappt beim Generator die negative Halbwelle nach oben ins Positive um!',
    explanation: 'Ein Kommutator polt die Anschlüsse im Nulldurchgang um (bzw. Halbleiterdioden richten den Wechselstrom gleich), sodass der Strom nur noch in eine Richtung pulsiert.'
  },
  {
    q: 'Was ist „Drehstrom“ (Dreiphasenwechselstrom), wie ihn große Kraftwerksgeneratoren für unser Stromnetz erzeugen?',
    options: [
      'Drei um jeweils 120° versetzt angeordnete Statorspulen erzeugen gleichzeitig drei zeitlich um ein Drittel einer Periode verschobene Wechselspannungen',
      'Ein gewöhnlicher Gleichstrom, der sich im runden Kupferkabel spiralförmig wie ein Korkenzieher dreht',
      'Ein Wechselstrom mit dreifacher Netzfrequenz von 150 Hz für normale Haushaltssteckdosen',
      'Ein Strom, der nur dann fließt, wenn man den Stecker in der Steckdose dreimal herumdreht'
    ],
    correct: 0,
    hint: 'Drei Spulen im Kreis im Abstand von 360° / 3 = 120° nutzen den Platz im Stator optimal aus und liefern z. B. den 400-V-Starkstrom für Elektroherd und Industriemotoren!',
    explanation: 'Beim Dreiphasen-Generator induziert das rotierende Polrad in drei um 120° versetzten Spulensystemen drei phasenverschobene Sinusspannungen (Drehstrom).'
  },
  {
    q: 'Warum flackert eine alte Glühlampe an 50-Hz-Wechselstrom für unser Auge nicht sichtbar, obwohl der Strom doch 100-mal pro Sekunde kurz durch null geht?',
    options: [
      'Sowohl weil der heiße Wolfram-Glühdraht in 10 Millisekunden kaum abkühlt (thermische Trägheit), als auch weil das menschliche Auge 100 Helligkeitsschwankungen pro Sekunde nicht mehr auflösen kann',
      'Weil der elektrische Strom in einer Glühlampe automatisch in konstanten Gleichstrom verwandelt wird',
      'Weil eine Glühlampe immer genau im Nulldurchgang des Stroms am allerhellsten aufleuchtet',
      'Weil die Netzfrequenz in Lampenfassungen auf 1 Hertz heruntergeregelt wird'
    ],
    correct: 0,
    hint: '100 Leistungsmaxima pro Sekunde (alle 0,01 s!) sind sowohl für das Abkühlen des glühenden Drahts als auch für unser Auge (Verschmelzungsgrenze ca. 50–60 Hz) viel zu schnell!',
    explanation: 'Die thermische Trägheit der Glühwendel glättet die Abkühlung, und unser Sehsinn verschmilzt 100 Lichtpulse pro Sekunde zu einem ruhigen Dauerlicht.'
  },
  {
    q: 'Ein Wasserkraftwerk nutzt einen Höhenunterschied von h = 50 m; pro Sekunde strömen m = 20.000 kg (20 m³) Wasser durch die Turbine (g ≈ 10 m/s²). Turbine und Generator haben zusammen 85 % Wirkungsgrad. Welche elektrische Leistung liefert das Kraftwerk?',
    options: [
      '8,5 Megawatt (8.500.000 W)',
      '10,0 Megawatt (10.000.000 W)',
      '850 Kilowatt (850.000 W)',
      '1,7 Megawatt (1.700.000 W)'
    ],
    correct: 0,
    hint: 'Potenzielle Wasserenergie pro Sekunde: P_Wasser = m · g · h / 1 s = 20.000 · 10 · 50 = 10.000.000 W (10 MW). Davon 85 %!',
    explanation: 'Zugeführte Wasserleistung = 10 MW; bei η = 0,85 gibt der Generator P_el = 0,85 · 10 MW = 8,5 MW ins Stromnetz ab.'
  },
  {
    q: 'Welche Aussage über die elektrische Ladung (die freien Elektronen) in der Kupferleitung stimmt, wenn zu Hause Wechselstrom mit 50 Hz durch ein Lampenkabel fließt?',
    options: [
      'Die Elektronen wandern nicht vom Kraftwerk bis in deine Wohnung, sondern schwingen im Draht nur um winzige Bruchteile eines Millimeters im 50-Hz-Takt hin und her!',
      'Jedes einzelne Elektron rast in einer fünfzigstel Sekunde vom Kraftwerk bis in deine Lampe und zurück',
      'Die Elektronen werden in der Glühlampe verbraucht und müssen vom Kraftwerk ständig neu nachgeliefert werden',
      'Bei Wechselstrom bewegen sich überhaupt keine Elektronen mehr im Kupferdraht'
    ],
    correct: 0,
    hint: 'Elektronen driften extrem langsam – und nach 0,01 s kehren sie schon wieder um! Nicht die Elektronen werden verbraucht, sondern das elektromagnetische Feld überträgt die Energie!',
    explanation: 'Bei Wechselstrom pendeln die Leitungselektronen praktisch an Ort und Stelle hin und her, übertragen dabei aber fast lichtschnell elektrische Energie durch den Leiter.'
  },
  {
    q: 'In einer Notfallsituation fällt in einem großen Kraftwerk plötzlich die Abnahme aus dem Stromnetz weg (Hauptschalter öffnet -> Strom I fällt schlagartig auf null!), während der volle Dampfdruck noch auf die Turbine bläst. Was würde ohne Schnellschlussventil sofort passieren?',
    options: [
      'Da das bremsende Lenz-Gegenmoment des Induktionsstroms wegfällt, würde die Turbine gefährlich hochdrehen („durchgehen“)!',
      'Die Turbine würde ohne angeschlossenes Stromnetz sofort von allein bis zum Stillstand abbremsen',
      'Die Drehzahl bliebe exakt bei 3.000 U/min, weil der elektrische Strom keinen Einfluss auf die Turbine hat',
      'Der Generator würde sich rückwärts drehen und den Wasserdampf zurück in den Kessel pumpen'
    ],
    correct: 0,
    hint: 'Erinnere dich an die Handkurbel: Im Lastbetrieb bremst der Induktionsstrom gewaltig dagegen – reißt die Last plötzlich ab, dreht man fast ins Leere!',
    explanation: 'Ohne Laststrom verschwindet das bremsende elektromagnetische Drehmoment (Lenz), sodass die volle Dampfkraft den Rotor sofort stark beschleunigen würde.'
  },

  // =========================================================================
  // STUFE 4 (Fragen 61 - 80): DER TRANSFORMATOR (Unterlevel 4.4)
  // =========================================================================
  {
    q: 'Aus welchen drei Hauptbestandteilen besteht ein technischer Transformator?',
    options: [
      'Aus einer Primärspule, einer Sekundärspule und einem gemeinsamen geschlossenen (geblechten) Eisenkern',
      'Aus einem drehbaren Rotor, einem Kommutator mit Kohlebürsten und einem Lüfterrad',
      'Aus einer Batterie, einem Bimetallstreifen und einem permanenten Stabmagneten',
      'Aus zwei Kondensatorplatten und einer dazwischenliegenden luftleeren Vakuumröhre'
    ],
    correct: 0,
    hint: 'Ein Trafo hat keinerlei bewegliche Teile: Eingangsseite = Primärspule, Ausgangsseite = Sekundärspule, verbunden über einen Eisenrahmen!',
    explanation: 'Primärspule (N₁, Eingang) und Sekundärspule (N₂, Ausgang) sitzen elektrisch isoliert voneinander auf einem geschlossenen, geblechten Weicheisenkern.'
  },
  {
    q: 'Wozu dient ein Transformator in der Elektrotechnik?',
    options: [
      'Er wandelt eine gegebene Wechselspannung in eine höhere oder niedrigere Wechselspannung derselben Frequenz um',
      'Er wandelt Gleichspannung aus einer Batterie direkt in Wechselspannung von 50 Hz um',
      'Er erhöht die elektrische Leistung (Watt), sodass am Ausgang mehr Energie herauskommt als hineingeht',
      'Er speichert große Mengen elektrischer Energie über viele Tage wie ein Akkumulator'
    ],
    correct: 0,
    hint: 'Handyladegerät: 230 V herunter auf z. B. 5 V; Kraftwerks-Umspannwerk: 20.000 V hoch auf 380.000 V – immer bei Wechselspannung!',
    explanation: 'Transformatoren setzen Wechselspannungen (und gegenläufig Wechselströme) nahezu verlustfrei herauf oder herab.'
  },
  {
    q: 'Warum funktioniert ein Transformator im Dauerbetrieb NUR mit Wechselspannung und NICHT mit einer konstanten Gleichspannung (z. B. einer 9-V-Blockbatterie)?',
    options: [
      'Weil konstanter Gleichstrom ein zeitlich UNVERÄNDERLICHES Magnetfeld erzeugt – ohne Magnetfeldänderung gibt es in der Sekundärspule keine Induktion!',
      'Weil Gleichstrom überhaupt kein Magnetfeld in einer Spule erzeugen kann',
      'Weil ein geblechter Eisenkern nur bei Wechselstrom magnetisch leitfähig ist',
      'Weil die Kupferdrähte der Primärspule für Gleichstrom einen unendlich großen Widerstand haben'
    ],
    correct: 0,
    hint: 'Nur im kurzen Moment des An- und Abklemmens der Batterie zuckt U₂ kurz – dazwischen ist B konstant, also ΔB/Δt = 0!',
    explanation: 'Nur Wechselstrom erzeugt im Eisenkern ein sich ständig änderndes Magnetfeld, das in der Sekundärspule fortlaufend eine Wechselspannung induziert.'
  },
  {
    q: 'Welche Aufgabe übernimmt der geschlossene Rahmen aus Weicheisenblechen im Transformator?',
    options: [
      'Er verstärkt das Magnetfeld der Primärspule stark und führt fast den gesamten magnetischen Fluss verlustarm durch die Sekundärspule',
      'Er leitet den elektrischen Strom von der Primärspule direkt elektrisch in den Draht der Sekundärspule über',
      'Er wandelt die 50-Hz-Wechselspannung im Inneren zuerst in Wärme und dann in Gleichstrom um',
      'Er schirmt die Sekundärspule magnetisch ab, damit gar kein Magnetfeld mehr bei ihr ankommt'
    ],
    correct: 0,
    hint: 'Die Drähte sind lackisoliert (kein direkter Stromübergang = galvanische Trennung!) – der Eisenkern leitet nicht den Strom, sondern die MAGNETFELDLINIEN!',
    explanation: 'Der geschlossene Weicheisenkern bündelt die Feldlinien, sodass nahezu derselbe magnetische Wechselfluss beide Spulen durchsetzt.'
  },
  {
    q: 'Wie lautet das Spannungs-Übersetzungsgesetz für einen idealen (unbelasteten) Transformator mit den Windungszahlen N₁ (primär) und N₂ (sekundär)?',
    options: [
      'U₁ / U₂ = N₁ / N₂   (die Spannungen verhalten sich direkt wie die Windungszahlen)',
      'U₁ / U₂ = N₂ / N₁   (die Spannungen verhalten sich umgekehrt zu den Windungszahlen)',
      'U₁ · U₂ = N₁ · N₂   (das Produkt der Spannungen gleicht dem Produkt der Windungen)',
      'U₁ / U₂ = (N₁ / N₂)² (die Spannungen verhalten sich wie das Quadrat der Windungszahlen)'
    ],
    correct: 0,
    hint: 'Mehr Windungen auf der Sekundärseite = höhere Ausgangsspannung! Also stehen U₂ und N₂ auf derselben Bruchhöhe!',
    explanation: 'Da jede Windung vom selben magnetischen Wechselfluss durchsetzt wird, wird in jeder Windung dieselbe Teilspannung induziert: U₁ / U₂ = N₁ / N₂.'
  },
  {
    q: 'Ein Klingeltransformator an der 230-V-Netzspannung (U₁ = 230 V) besitzt auf der Primärseite N₁ = 1.150 Windungen und auf der Sekundärseite N₂ = 40 Windungen. Welche Sekundärspannung U₂ liefert er?',
    options: [
      '8 V',
      '12 V',
      '23 V',
      '6.612 V'
    ],
    correct: 0,
    hint: 'Stelle um nach U₂ = U₁ · (N₂ / N₁) = 230 V · (40 / 1150). Tipp: 1150 / 230 = 5, und 40 / 5 = ?',
    explanation: 'Pro 5 Windungen fällt 1 Volt an (1150 / 230 = 5). Bei N₂ = 40 Windungen beträgt die Ausgangsspannung U₂ = 40 / 5 V = 8 V.'
  },
  {
    q: 'Eine Modelleisenbahn benötigt U₂ = 16 V Wechselspannung aus dem 230-V-Haushaltsnetz. Die Sekundärspule hat N₂ = 80 Windungen. Wie viele Windungen N₁ muss die Primärspule haben?',
    options: [
      '1.150 Windungen',
      '160 Windungen',
      '2.300 Windungen',
      '575 Windungen'
    ],
    correct: 0,
    hint: 'Auf der Sekundärseite kommen 80 / 16 = 5 Windungen auf jedes Volt. Also brauchst du primär für 230 V genau 230 · 5 Windungen!',
    explanation: 'N₁ = N₂ · (U₁ / U₂) = 80 · (230 / 16) = 5 · 230 = 1.150 Windungen.'
  },
  {
    q: 'Im Umspannwerk neben einem Kraftwerk soll eine Generatorspannung von U₁ = 20.000 V (20 kV) auf U₂ = 400.000 V (400 kV) für die Fernleitung hochtransformiert werden. Welches Windungsverhältnis N₂ : N₁ ist dafür nötig?',
    options: [
      'N₂ : N₁ = 20 : 1 (die Sekundärspule hat 20-mal so viele Windungen wie die Primärspule)',
      'N₂ : N₁ = 1 : 20 (die Sekundärspule hat nur ein Zwanzigstel der Primärwindungen)',
      'N₂ : N₁ = 400 : 1 (immer genau der Zahlenwert der Kilovolt)',
      'N₂ : N₁ = 1 : 1 (beide Spulen müssen gleich viele Windungen haben)'
    ],
    correct: 0,
    hint: '400.000 V geteilt durch 20.000 V = Faktor 20 nach oben (Hochtransformieren)!',
    explanation: 'Für die 20-fache Spannung auf der Sekundärseite benötigt die Sekundärspule die 20-fache Windungszahl: N₂ / N₁ = 20 / 1.'
  },
  {
    q: 'Ein Transformator transformiert die Spannung um das 10-Fache nach OBEN (U₂ = 10 · U₁). Warum widerspricht das NICHT dem Energieerhaltungssatz – was passiert gleichzeitig mit der maximal entnehmbaren Stromstärke I₂?',
    options: [
      'Die elektrische Leistung P = U · I kann nicht wachsen: Bei 10-facher Spannung U₂ sinkt die Stromstärke I₂ im idealen Fall auf ein Zehntel von I₁!',
      'Sowohl Spannung als auch Stromstärke verzehnfachen sich, weil der Eisenkern zusätzliche Energie liefert',
      'Die Stromstärke I₂ bleibt genauso groß wie I₁, aber die Frequenz sinkt dafür von 50 Hz auf 5 Hz',
      'Ein Transformator kann Spannungen grundsätzlich nur verkleinern und niemals vergrößern'
    ],
    correct: 0,
    hint: 'Idealer Trafo: Eingangsleistung P₁ = Ausgangsleistung P₂, also U₁ · I₁ = U₂ · I₂! Wenn U zehnmal größer wird, muss I zehnmal kleiner werden!',
    explanation: 'Energieerhaltung am idealen Trafo (U₁ · I₁ = U₂ · I₂): Hochtransformieren der Spannung reduziert im selben Maß die Stromstärke!'
  },
  {
    q: 'Wie lautet demnach das Strom-Übersetzungsgesetz für einen voll belasteten, idealen Transformator (ohne Verluste)?',
    options: [
      'I₁ / I₂ = N₂ / N₁   (die Stromstärken verhalten sich UMGEKEHRT zu den Windungszahlen!)',
      'I₁ / I₂ = N₁ / N₂   (die Stromstärken verhalten sich genauso wie die Windungszahlen)',
      'I₁ + I₂ = N₁ + N₂   (die Summe der Ströme gleicht der Summe der Windungen)',
      'I₁ = I₂             (in beiden Spulen fließt immer exakt dieselbe Stromstärke)'
    ],
    correct: 0,
    hint: 'Aus U₁ · I₁ = U₂ · I₂ folgt I₁ / I₂ = U₂ / U₁ – und U₂ / U₁ ist gleich N₂ / N₁!',
    explanation: 'Bei der Stromstärke stehen die Indizes über Kreuz zu den Windungszahlen: I₁ / I₂ = N₂ / N₁. Wenige Windungen = kleine Spannung, aber großer Strom!'
  },
  {
    q: 'Beim berühmten Schulversuch „Nagelschmelzen“ (oder beim Punktschweißgerät) schmilzt ein dicker Eisennagel in Sekunden rotglühend durch. Wie sind Primär- und Sekundärspule dieses Hochstrom-Trafos aufgebaut?',
    options: [
      'Primärspule mit vielen Windungen (z. B. N₁ = 500 an 230 V), Sekundärspule mit extrem wenigen Windungen (z. B. N₂ = 5 aus fingerdickem Kupferrohr!)',
      'Primärspule mit nur 5 dünnen Windungen, Sekundärspule mit 10.000 haarfeinen Windungen',
      'Beide Spulen haben je 500 Windungen aus ganz dünnem Draht ohne Eisenkern',
      'Die Sekundärspule besteht aus einem Kunststoffring, damit kein Strom fließen kann'
    ],
    correct: 0,
    hint: 'Zum Schmelzen braucht man hunderte Ampere Stromstärke I₂ bei kleiner, ungefährlicher Spannung U₂ (ca. 2,3 V) – und für hunderte Ampere muss der Sekundärdraht richtig dick sein!',
    explanation: 'N₁ = 500 auf N₂ = 5 (100:1) senkt U₂ auf ungefährliche ~2,3 V, vervielfacht aber den Sekundärstrom auf das bis zu 100-Fache (z. B. 200–400 A -> gewaltige Stromwärme im Nagel!).'
  },
  {
    q: 'An welcher der beiden Spulen eines Netztransformators (z. B. 230 V auf 12 V) muss der Kupferdraht den GRÖSSEREN Querschnitt (dickeren Draht) besitzen, und warum?',
    options: [
      'An der 12-V-Sekundärspule (wenige Windungen), weil auf der Niederspannungsseite die viel größere Stromstärke fließt!',
      'An der 230-V-Primärspule (viele Windungen), weil hohe Spannung immer den dicksten Draht erfordert',
      'Beide Spulen müssen zwingend immer aus exakt gleich dünnem Draht gewickelt sein',
      'An der Spule mit mehr Windungen, damit sie schwerer wird als der Eisenkern'
    ],
    correct: 0,
    hint: 'Hohe Spannung braucht gute Isolierung – hohe STROMSTÄRKE braucht dicken Drahtquerschnitt, damit der Draht nicht heiß wird!',
    explanation: 'Auf der 12-V-Seite ist der Strom bei gleicher Leistung knapp 20-mal größer als auf der 230-V-Seite; deshalb hat die Sekundärwicklung den deutlich dickeren Draht.'
  },
  {
    q: 'Ein idealer Transformator übersetzt U₁ = 230 V auf U₂ = 23 V (Verhältnis 10 : 1). Auf der Sekundärseite wird eine Halogenlampe angeschlossen, durch die I₂ = 4,0 A fließen. Wie groß ist der Primärstrom I₁ aus der Steckdose?',
    options: [
      '0,40 A',
      '40,0 A',
      '4,0 A',
      '2,3 A'
    ],
    correct: 0,
    hint: 'Spannung ist auf der 230-V-Seite 10-mal höher -> Stromstärke ist dort 10-mal KLEINER (Probe: 230 V · 0,4 A = 92 W = 23 V · 4,0 A)!',
    explanation: 'I₁ = I₂ · (U₂ / U₁) = 4,0 A · (23 / 230) = 0,40 A.'
  },
  {
    q: 'Welche Frequenz hat die Ausgangsspannung U₂ hinter einem Transformator, wenn man an die Primärspule unsere Haushalts-Wechselspannung mit f₁ = 50 Hz anlegt?',
    options: [
      'Unverändert exakt 50 Hz (ein Transformator ändert Spannung und Strom, aber NIEMALS die Frequenz!)',
      'Bei halber Windungszahl halbiert sich auch die Frequenz auf 25 Hz',
      'Bei zehnfacher Windungszahl steigt die Frequenz auf 500 Hz',
      'Hinter jedem Transformator kommt automatisch Gleichspannung mit 0 Hz heraus'
    ],
    correct: 0,
    hint: 'Das Magnetfeld im Eisenkern schwingt im exakten 50-Hz-Takt des Primärstroms – also wird auch sekundär exakt im 50-Hz-Takt induziert!',
    explanation: 'Ein Transformator überträgt den zeitlichen Rhythmus des Wechselfelds 1:1: f₂ ist immer gleich f₁.'
  },
  {
    q: 'Ein Smartphone-Akku benötigt zum Laden etwa 5 V GLEICHSPANNUNG, aus der Steckdose kommen aber 230 V WECHSELSPANNUNG. Was steckt deshalb im Ladegerät hinter dem Transformator?',
    options: [
      'Ein Gleichrichter (aus Halbleiterdioden) und ein Glättungskondensator, die aus der kleinen Wechselspannung eine glatte Gleichspannung machen',
      'Ein kleiner mechanischer Kommutator mit Elektromotor, der sich im Netzteil dreht',
      'Nichts weiter, denn jeder Transformator gibt auf der Sekundärseite ohnehin Gleichstrom aus',
      'Ein Heizdraht, der die negative Halbwelle durch Verbrennen vernichtet'
    ],
    correct: 0,
    hint: 'Der Trafo senkt erst die Wechselspannung herunter; danach sorgen Dioden (Ventile für Strom!) + Kondensator für Gleichspannung!',
    explanation: 'Im Netzteil transformiert ein (heute meist hochfrequenter Schaltnetzteil-)Trafo die Spannung herab, anschließend richten Dioden sie gleich und Kondensatoren glätten sie.'
  },
  {
    q: 'Was bedeutet der Sicherheitsbegriff „galvanische Trennung“ bei einem Trenntransformator (z. B. für Rasiersteckdosen im Badezimmer oder im Elektroniklabor)?',
    options: [
      'Zwischen Primär- und Sekundärstromkreis besteht KEINE leitende Drahtverbindung – die Energie wird ausschließlich berührungslos über das Magnetfeld übertragen',
      'Der Transformator trennt positive und negative Ionen in einer galvanischen Salzlösung',
      'Das Gehäuse besteht aus reinem Gold, damit es im feuchten Badezimmer nicht rostet',
      'Der Transformator schaltet sich nach genau einer Minute Rasierzeit automatisch ab'
    ],
    correct: 0,
    hint: 'Sekundärseitig hat keiner der beiden Pole mehr Verbindung zur Erde – berührt man versehentlich nur EINEN Sekundärdraht, fließt kein Fehlerstrom über den Körper zur Erde!',
    explanation: 'Da die Kopplung rein magnetisch über den Kern erfolgt, ist der Sekundärkreis vom geerdeten 230-V-Netz elektrisch isoliert (erhöhter Schutz gegen Stromschlag).'
  },
  {
    q: 'Welche drei Verlustursachen erklären, warum ein realer Transformator zwar oft 95–99 %, aber niemals exakt 100 % Wirkungsgrad erreicht?',
    options: [
      'Stromwärmeverluste in den Kupferwicklungen, Wirbelstrom- & Ummagnetisierungsverluste im Eisenkern sowie magnetische Streuverluste',
      'Luftreibung des rotierenden Ankers, Bürstenfeuer am Kommutator und Kugellagerreibung',
      'Verdunstung von Elektronen in die Raumluft und Schallabstrahlung über 20 Kilohertz',
      'Abkühlung des Kerns unter den Gefrierpunkt und Verlust von Windungen im Betrieb'
    ],
    correct: 0,
    hint: 'Vorsicht bei Antwort 2: Ein Trafo hat gar keine rotierenden Teile! Alle Verluste stecken in Kupferdraht, Eisenkern und entweichenden Feldlinien!',
    explanation: 'Kupferverluste (I²·R im Draht), Eisenverluste (Rest-Wirbelströme + Hysterese beim ständigen Umpolen der Elementarmagnete) und Streufelder erwärmen den Trafo leicht.'
  },
  {
    q: 'Ein Transformator nimmt auf der Primärseite P₁ = 200 W elektrische Leistung auf und gibt an das angeschlossene Gerät auf der Sekundärseite P₂ = 190 W ab. Wie groß ist sein Wirkungsgrad η?',
    options: [
      '95 % (η = 0,95)',
      '90 % (η = 0,90)',
      '105 % (η = 1,05)',
      '85 % (η = 0,85)'
    ],
    correct: 0,
    hint: 'Rechne η = P₂ / P₁ = 190 W / 200 W (erweitere den Bruch mit 5 auf Hundertstel)!',
    explanation: 'η = 190 W / 200 W = 95 / 100 = 0,95 = 95 % (10 W werden als sanfte Abwärme am Netzteil spürbar).'
  },
  {
    q: 'Warum zieht ein klassischer Transformator im LEERLAUF (Stecker steckt in der 230-V-Steckdose, aber sekundär ist gar kein Verbraucher angeschlossen, I₂ = 0!) nur einen winzig kleinen Primärstrom statt eines Kurzschlussstroms?',
    options: [
      'Weil die Primärspule mit geschlossenem Eisenkern durch starke Selbstinduktion eine Gegenspannung von fast 230 V aufbaut, die den Primärstrom fast auf null drosselt!',
      'Weil der Kupferdraht der Primärspule einen Widerstand von mehreren Millionen Ohm besitzt',
      'Weil ein Schalter im Inneren des Eisenkerns den Primärkreis im Leerlauf mechanisch auftrennt',
      'Das stimmt nicht – im Leerlauf fließt der allergrößte Strom und die Sicherung löst aus'
    ],
    correct: 0,
    hint: 'Der ohmsche Widerstand der Kupferwicklung wäre allein viel zu klein – im Wechselstromkreis wirkt die Spule auf dem Eisenkern als starke Induktions-Drossel (Lenz)!',
    explanation: 'Im Leerlauf induziert der Wechselfluss in der Primärspule selbst eine Gegenspannung ≈ U₁; erst wenn sekundär Strom I₂ gezogen wird, schwächt dessen Gegenfeld diese Sperre und I₁ steigt passend mit!'
  },
  {
    q: 'Im Schulversuch baut man denselben Transformator einmal OHNE das obere Verbindungsjoch des Eisenkerns (offenes U-Eisen) und einmal MIT fest aufgelegtem Joch (geschlossener Eisenring) auf. Was beobachtet man an der Sekundärspannung U₂?',
    options: [
      'Ohne Joch fällt U₂ deutlich kleiner aus als nach der Formel N₂/N₁ · U₁, weil viele Feldlinien durch die Luft entweichen (Streuverlust) und die Sekundärspule verfehlen!',
      'Ohne Joch ist U₂ doppelt so groß, weil die Luft das Magnetfeld besser leitet als Weicheisen',
      'Das Joch ändert an U₂ überhaupt nichts und dient nur als Tragegriff für den Transformator',
      'Mit aufgelegtem Joch sinkt U₂ auf null Volt, weil das Magnetfeld im Kreis eingeschlossen bleibt'
    ],
    correct: 0,
    hint: 'Die Formel U₁/U₂ = N₁/N₂ gilt nur, wenn wirklich DERSELBE magnetische Fluss zu fast 100 % durch beide Spulen geht!',
    explanation: 'Erst der komplett geschlossene Eisenkern verhindert große Streufelder in die Luft und koppelt beide Spulen nahezu ideal.'
  },

  // =========================================================================
  // STUFE 5 (Fragen 81 - 100): MEISTER-TRANSFER (Boss-Dungeon 4-B)
  // =========================================================================
  {
    q: 'Formel der Bewegungsinduktion: Ein gerader Metallstab der wirksamen Länge l wird mit der Geschwindigkeit v im rechten Winkel quer durch ein homogenes Magnetfeld B gezogen. Welche Spannung U_ind entsteht zwischen seinen Stabenden?',
    options: [
      'U_ind = B · l · v',
      'U_ind = B / (l · v)',
      'U_ind = (l · v) / B',
      'U_ind = ½ · B · l · v²'
    ],
    correct: 0,
    hint: 'Kräftegleichgewicht der Elektronen im Stab: Elektrische Kraft q · E = q · (U_ind / l) gleicht der Lorentzkraft q · v · B! Kürze q und multipliziere mit l!',
    explanation: 'Aus q · (U_ind / l) = q · v · B folgt direkt die elegante Grundgleichung der Bewegungsinduktion: U_ind = B · l · v!'
  },
  {
    q: 'Ein Verkehrsflugzeug (Spannweite von Flügelspitze zu Flügelspitze l = 60 m) fliegt mit v = 250 m/s (900 km/h) über Nordeuropa, wo die senkrechte Komponente des Erdmagnetfelds B = 4,0 · 10⁻⁵ T beträgt. Welche Spannung wird zwischen den beiden Flügelspitzen induziert?',
    options: [
      '0,60 V',
      '60,0 V',
      '0,006 V',
      '6,0 V'
    ],
    correct: 0,
    hint: 'Rechne U_ind = B · l · v: Erst l · v = 60 m · 250 m/s = 15.000 m²/s. Dann 15.000 · 4,0 · 10⁻⁵ = 60.000 · 10⁻⁵!',
    explanation: 'U_ind = 4,0 · 10⁻⁵ T · 60 m · 250 m/s = 0,60 V – tatsächlich messbar, aber man kann damit im Flugzeug keine Lampe betreiben (warum, verrät die nächste Frage!).'
  },
  {
    q: 'Geniale Fangfrage zum Flugzeug aus der vorigen Aufgabe: Warum könnte der Pilot NICHT einfach ein Kupferkabel im Inneren der Tragflächen von der linken zur rechten Flügelspitze ziehen, um mit den 0,60 V ein Lämpchen im Cockpit dauerhaft leuchten zu lassen?',
    options: [
      'Weil dieses Rückleitungskabel im Flugzeug mit exakt derselben Geschwindigkeit v durch dasselbe Erdmagnetfeld mitfliegt – in ihm werden ebenfalls 0,60 V in Gegenrichtung induziert, sodass sich beide Spannungen im geschlossenen Kreis zu 0 V aufheben!',
      'Weil Aluminium-Tragflächen elektrischen Strom erst ab einer Mindestspannung von 230 Volt leiten können',
      'Weil die eiskalte Höhenluft in 10 km Höhe den Widerstand des Kupferkabels unendlich groß macht',
      'Weil das Flugzeug durch das kleine Lämpchen innerhalb einer Sekunde zum Absturz abgebremst würde'
    ],
    correct: 0,
    hint: 'Betrachte die geschlossene Schleife aus Tragfläche + Kabel: Sie bewegt sich als Ganzes durch ein HOMOGENES Erdmagnetfeld – ändert sich der magnetische Fluss durch diese Fläche?',
    explanation: 'Tragfläche und mitfliegendes Kabel bilden eine starre Leiterschleife im homogenen Feld: ΔΦ = 0 (bzw. gleiche Gegenspannung B·l·v im Kabel) -> kein Ringstrom möglich!'
  },
  {
    q: 'Faradays allgemeines Induktionsgesetz lautet |U_ind| = N · Δ(B · A) / Δt. Eine flache Spule mit N = 200 Windungen und der Querschnittsfläche A = 0,01 m² (100 cm²) steht senkrecht in einem Magnetfeld, das in Δt = 0,05 s gleichmäßig von B = 0,40 T auf 0 T abgeschaltet wird. Wie groß ist |U_ind|?',
    options: [
      '16 V',
      '1,6 V',
      '80 V',
      '0,8 V'
    ],
    correct: 0,
    hint: 'Flussänderung einer Windung Δ(B·A) = 0,40 T · 0,01 m² = 0,004 T·m². Teile durch Δt = 0,05 s (= 0,08 V pro Windung) und multipliziere mit N = 200!',
    explanation: '|U_ind| = 200 · (0,40 T · 0,01 m²) / 0,05 s = 200 · 0,08 V = 16 V.'
  },
  {
    q: 'WARUM überträgt man elektrische Energie über hunderte Kilometer lange Überlandleitungen mit extrem hoher Hochspannung (z. B. 380.000 V statt direkt mit 230 V)?',
    options: [
      'Um bei gleicher übertragener Leistung P = U · I die Stromstärke I drastisch zu verkleinern, da die Wärmeverluste im langen Leitungskabel mit dem QUADRAT der Stromstärke (P_Verlust = I² · R) wachsen!',
      'Weil elektrischer Strom bei 230 V viel zu langsam fließt und Tage bis zur nächsten Stadt bräuchte',
      'Weil Transformatoren physikalisch nur Spannungen oberhalb von 100.000 Volt verarbeiten können',
      'Damit Vögel auf den Hochspannungsleitungen gewärmt werden und kein Eis an den Masten entsteht'
    ],
    correct: 0,
    hint: 'Nicht U_Netz fällt komplett am Kabel ab, sondern nur ΔU_Kabel = I · R_Kabel! Damit ist der Wärmeverlust im Kabel P_V = ΔU_Kabel · I = I² · R_Kabel!',
    explanation: 'Bei P = U · I erlaubt hohe Spannung U einen kleinen Leitungsstrom I – und wegen P_Verlust = I² · R_Leitung spart kleiner Strom enorm viel Leitungsverlust!'
  },
  {
    q: 'Rechenbeweis zum Hochspannungsnetz: Ein Umspannwerk transformiert die Übertragungsspannung bei GLEICHER übertragener Gesamtleistung P um den Faktor 10 nach oben (z. B. von 38 kV auf 380 kV). Auf welchen Bruchteil sinken dadurch die Wärmeverluste P_Verlust = I² · R in derselben Fernleitung?',
    options: [
      'Auf ein HUNDERTSTEL (1 % der vorherigen Verluste!)',
      'Auf ein ZEHNTEL (10 % der vorherigen Verluste)',
      'Auf die HÄLFTE (50 % der vorherigen Verluste)',
      'Die Verluste verzehnfachen sich sogar wegen der höheren Spannung'
    ],
    correct: 0,
    hint: '10-fache Spannung bei gleicher Leistung P = U · I bedeutet 1/10 der Stromstärke I. Setze (1/10 · I)² in P_V = I² · R ein!',
    explanation: '(1/10)² = 1/100! Zehnfache Übertragungsspannung senkt die Stromstärke auf ein Zehntel und die ohmschen Leitungsverluste auf ein Hundertstel!'
  },
  {
    q: 'Konkrete Kraftwerksrechnung: Ein kleines Kraftwerk will P = 1.000.000 W (1 MW) über eine Fernleitung mit R_Leitung = 4 Ω schicken. Wie groß ist der Leistungsverlust P_V = I² · R_Leitung auf dem Kabel bei U = 10.000 V im Vergleich zu U = 100.000 V?',
    options: [
      'Bei 10 kV gehen 40.000 W verloren (bei I = 100 A); bei 100 kV gehen nur noch 400 W verloren (bei I = 10 A)!',
      'Bei 10 kV gehen 400 W verloren; bei 100 kV gehen 40.000 W verloren',
      'In beiden Fällen gehen exakt 2.500 W verloren, da der Kabelwiderstand 4 Ω gleich bleibt',
      'Bei 10 kV gehen die vollen 1.000.000 W verloren und hinten kommt gar nichts mehr an'
    ],
    correct: 0,
    hint: '1. Fall (10.000 V): I = 1.000.000 W / 10.000 V = 100 A -> P_V = 100² · 4 Ω = 40.000 W.  2. Fall (100.000 V): I = 10 A -> P_V = 10² · 4 Ω = 400 W!',
    explanation: 'Bei 10 kV verpuffen 4 % (40 kW) auf der Leitung; bei 100 kV sind es nur noch 0,04 % (0,4 kW) – ein Faktor 100 Unterschied!'
  },
  {
    q: 'Realer Transformator mit Wirkungsgrad η < 100 %: Ein Trafo hat N₁ = 1.000 und N₂ = 100 Windungen (U₁ = 200 V -> U₂ = 20 V), arbeitet aber unter Last nur mit η = 80 % Wirkungsgrad. Sekundär fließen I₂ = 5,0 A (also P₂ = 100 W). Welcher Primärstrom I₁ fließt dann REAL aus dem Netz?',
    options: [
      '0,625 A (denn für 100 W Ausgang muss er bei 80 % Wirkungsgrad P₁ = 125 W aufnehmen: 125 W / 200 V = 0,625 A!)',
      '0,500 A (wie beim idealen verlustfreien Trafo mit 100 W Eingangsleistung)',
      '0,400 A (80 % von 0,500 A, weil Verluste den Eingangsstrom verkleinern)',
      '5,000 A (weil bei realen Trafos die Stromstärke auf beiden Seiten gleich ist)'
    ],
    correct: 0,
    hint: 'Achtung Meisterfalle: Ein realer Trafo mit Verlusten muss aus der Steckdose MEHR Leistung P₁ ziehen als P₂ = 100 W! Rechne P₁ = P₂ / 0,80 = 125 W!',
    explanation: 'P₂ = 20 V · 5 A = 100 W. Wegen η = P₂ / P₁ = 0,80 ist P₁ = 100 W / 0,80 = 125 W. Daraus folgt I₁ = P₁ / U₁ = 125 W / 200 V = 0,625 A!'
  },
  {
    q: 'Schienen-Generator mit Lenz-Bremse: Ein Metallstab (l = 0,50 m) gleitet mit v = 4,0 m/s quer über zwei leitende Schienen durch ein senkrechtes Magnetfeld B = 0,50 T. Die Schienen sind über einen Widerstand R = 0,25 Ω verbunden. Welche bremsende Lorentzkraft F_Brems muss man überwinden, um v konstant zu halten?',
    options: [
      '1,0 N',
      '4,0 N',
      '0,25 N',
      '2,0 N'
    ],
    correct: 0,
    hint: 'Dreischritt der Physik: 1. U_ind = B·l·v = 0,5·0,5·4 = 1,0 V.  2. Strom I = U_ind / R = 1,0 V / 0,25 Ω = 4,0 A.  3. Bremskraft F_L = B·I·l = 0,5·4,0·0,5!',
    explanation: 'U_ind = 1,0 V -> I = 4,0 A -> F_L = 0,50 T · 4,0 A · 0,50 m = 1,0 N. (Probe Energieerhaltung: P_mech = F·v = 4 W = P_el = U·I = 4 W!)'
  },
  {
    q: 'Warum erreicht der Neodym-Magnet beim Fallen durch das lange, senkrechte Kupferrohr schon nach wenigen Zentimetern eine völlig KONSTANTE Sinkgeschwindigkeit (Grenzgeschwindigkeit, a = 0)?',
    options: [
      'Mit wachsendem Tempo v steigt die Wirbelstrom-Bremskraft proportional zu v an, bis F_Wirbel nach oben exakt so groß ist wie die Gewichtskraft F_G nach unten (Kräftegleichgewicht!)',
      'Weil im Inneren eines Kupferrohrs die Erdanziehungskraft g durch Abschirmung auf ein Zehntel sinkt',
      'Weil die Luft im Rohr unter dem Magneten komprimiert wird und wie ein Luftkissen wirkt',
      'Weil das Kupferrohr durch den fallenden Magneten dauerhaft zum Dauermagneten wird'
    ],
    correct: 0,
    hint: 'Verknüpfe Welt 2 & Welt 4: Schnellerer Fall -> größeres U_ind -> stärkere Wirbelströme -> größere Bremskraft F_B ~ v, bis F_B = m · g!',
    explanation: 'Sobald die geschwindigkeitsabhängige Wirbelstrom-Bremskraft die Gewichtskraft m·g exakt ausgleicht, ist F_res = 0 und der Magnet sinkt gleichförmig!'
  },
  {
    q: 'Was würde passieren, wenn man das Kupferrohr vorher in flüssigem Stickstoff (-196 °C) stark ABKÜHLT (wodurch der elektrische Widerstand von Kupfer auf einen Bruchteil sinkt!) und denselben Magneten noch einmal hindurchfallen lässt?',
    options: [
      'Der Magnet fällt noch viel LANGSAMER durch das eiskalte Rohr, weil bei kleinerem Widerstand des Kupfers schon bei winzigem Tempo viel stärkere bremsende Wirbelströme fließen!',
      'Der Magnet fällt viel SCHNELLER hindurch, weil Kälte jedes Magnetfeld schwächt',
      'Es ändert sich überhaupt nichts, da die Fallzeit nur von der Masse des Magneten abhängt',
      'Der Magnet bleibt außerhalb des Rohres in der Luft hängen und kann gar nicht mehr eintauchen'
    ],
    correct: 0,
    hint: 'Kleinerer elektrischer Widerstand R der Rohrwand -> bei gleicher Induktionsspannung fließt nach I = U / R ein viel GRÖSSERER Wirbelstrom!',
    explanation: 'Sinkt R durch Tiefkühlung, fließen bereits bei viel kleinerer Sinkgeschwindigkeit v die für F_Brems = F_G nötigen Wirbelströme -> Zeitlupen-Effekt extrem!'
  },
  {
    q: 'Wie funktioniert das kabellose „induktive Laden“ einer elektrischen Zahnbürste (komplett geschlossenes Plastikgehäuse ohne Metallkontakte im nassen Bad!) oder eines Smartphones auf einer Qi-Ladematte?',
    options: [
      'Im Ladeständer sitzt die Primärspule und im Gerät die Sekundärspule eines geteilten Transformators – das magnetische Wechselfeld durchdringt das wasserdichte Kunststoffgehäuse berührungslos!',
      'Unsichtbare Funken springen durch den Kunststoffboden von der Ladestation in den Akku über',
      'Die Ladematte erwärmt den Geräteboden, und ein Thermoelement wandelt die Wärme in Akkustrom um',
      'Ein kräftiger Dauermagnet dreht im Inneren des Smartphones einen winzigen Dynamo an'
    ],
    correct: 0,
    hint: 'Ein Transformator, dessen beide Hälften in zwei getrennten Kunststoffgehäusen stecken (Kunststoff lässt Magnetfelder ungestört durch, sperrt aber Wasser perfekt aus)!',
    explanation: 'Sendespule (Ladeschale) und Empfangsspule (Gerät) bilden einen losen gekoppelten Hochfrequenz-Transformator mit perfekter galvanischer Trennung gegen Nässe.'
  },
  {
    q: 'Ein geschlossener, rechteckiger Drahtrahmen wird von links mit konstanter Geschwindigkeit v zuerst IN ein begrenztes homogenes Magnetfeld (⊗ in die Ebene hinein) hineingezogen, durchquert es ganz und wird rechts wieder HERAUSGEZOGEN. Wann und wie fließt ein Induktionsstrom?',
    options: [
      'Beim Eintauchen fließt Strom gegen den Uhrzeigersinn, solange der Rahmen ganz IM Feld ist fließt gar kein Strom (0 A), und beim Austauchen fließt Strom im Uhrzeigersinn!',
      'Während der gesamten Bewegung fließt ununterbrochen derselbe konstante Gleichstrom im Uhrzeigersinn',
      'Nur solange der Rahmen vollständig mitten im homogenen Magnetfeld ist, fließt maximaler Strom',
      'Beim Eintauchen und beim Austauchen fließt der Strom in exakt derselben Umlaufrichtung'
    ],
    correct: 0,
    hint: 'Beim Eintauchen wächst das ⊗-Feld im Rahmen -> nach Lenz erzeugt der Rahmen ein ⊙-Gegenfeld (Rechte Faust: Daumen zu dir -> Finger GEGEN den Uhrzeigersinn!). Ganz drinnen: ΔΦ = 0!',
    explanation: 'Eintritt: Fluss ⊗ wächst -> Gegenfeld ⊙ -> techn. Strom gegen den Uhrzeigersinn. Komplett im Feld: ΔΦ = 0 -> I = 0. Austritt: Fluss ⊗ sinkt -> Stützfeld ⊗ -> im Uhrzeigersinn!'
  },
  {
    q: 'Und in welche Richtung wirkt im vorigen Experiment (Drahtrahmen wird nach RECHTS durch das Magnetfeld gezogen) die magnetische Kraft auf den Rahmen sowohl beim Hineinziehen als auch beim Herausziehen?',
    options: [
      'Sowohl beim Hineinziehen als auch beim Herausziehen wirkt die Kraft nach LINKS (also jedes Mal bremsend entgegen der Zugbewegung nach rechts!)',
      'Beim Hineinziehen bremst sie nach links, beim Herausziehen schiebt sie hilfreich nach rechts mit an',
      'Beim Hineinziehen zieht das Magnetfeld den Rahmen nach rechts hinein, beim Herausziehen nach links zurück',
      'Die resultierende Kraft auf den Rahmen ist in allen drei Phasen exakt null Newton'
    ],
    correct: 0,
    hint: 'Lenz’sche Regel ohne jede Rechnung: Egal ob du hinein- oder herausziehst – der Induktionsstrom MUSS deine Bewegung nach rechts immer abbremsen (also nach links ziehen)!',
    explanation: 'Nach Lenz wirkt die resultierende Lorentzkraft sowohl beim Eintritt als auch beim Austritt der Bewegungsrichtung entgegen (nach links); nur komplett im homogenen Feld ist F = 0.'
  },
  {
    q: 'Ein Stabmagnet fällt aus der Ruhe frei durch eine senkrecht aufgestellte kurze Spule hindurch; ein Oszilloskop zeichnet U_ind(t) beim Durchfallen auf. Man sieht zuerst einen positiven Spannungspuls (Eintauchen) und direkt danach einen negativen Puls (Austauchen). Warum ist der ZWEITE Puls höher und schmaler als der erste?',
    options: [
      'Weil der Magnet durch die Erdbeschleunigung g während des Fallens schneller geworden ist: Beim Austritt hat er eine höhere Geschwindigkeit v (kürzeres Δt -> höhere Spannungsspitze)!',
      'Weil der Südpol eines Stabmagneten immer ein stärkeres Magnetfeld besitzt als der Nordpol',
      'Weil sich die Windungszahl der Spule beim Durchfallen des Magneten automatisch erhöht hat',
      'Weil das Oszilloskop negative Spannungen grundsätzlich doppelt so groß darstellt wie positive'
    ],
    correct: 0,
    hint: 'Kombiniere Freien Fall (Welt 2) mit Induktion (Welt 4): Gleiche Flussänderung ΔΦ beim Ein- und Austritt, aber unten fällt der Magnet SCHNELLER!',
    explanation: 'Durch die Fallbeschleunigung ist v_Austritt > v_Eintritt: Dieselbe Flussänderung passiert beim Austritt in kürzerer Zeit Δt -> höhere und schmalere Amplitude (bei gleicher Pulsfläche!).'
  },
  {
    q: 'Im Diagramm ist der magnetische Fluss Φ(t) durch eine Spule als Dreieckskurve dargestellt: Von t = 0 bis t = 2 s steigt Φ geradlinig von 0 auf 0,4 Wb (T·m²) an, von t = 2 s bis t = 3 s fällt Φ geradlinig wieder von 0,4 Wb auf 0 zurück. Wie sieht der Verlauf der Induktionsspannung U_ind(t) aus (bei N = 10)?',
    options: [
      'Zwei konstante Rechteckstufen: Von 0–2 s konstant −2 V und von 2–3 s konstant +4 V (doppelt so steil in Gegenrichtung!)',
      'Ebenfalls ein Dreieck, das bei t = 2 s seine höchste Spitze hat und bei t = 0 und t = 3 s null ist',
      'Über alle 3 Sekunden hinweg eine einzige konstante Gleichspannung von +2 V',
      'Bei t = 2 s unendlich hoch und in den Bereichen 0–2 s sowie 2–3 s überall exakt null Volt'
    ],
    correct: 0,
    hint: 'U_ind = −N · (Steigung von Φ(t))! Eine Gerade hat KONSTANTE Steigung: Erst Steigung +0,4 / 2 s = +0,2 V/Windung (mal −10 = −2 V), dann −0,4 / 1 s = −0,4 V/Windung (mal −10 = +4 V)!',
    explanation: 'Da U_ind der negativen Änderungsrate (Steigung) von Φ(t) entspricht, wird aus linearen Rampen von Φ(t) eine stufenförmige Rechteckspannung (−2 V für 2 s, dann +4 V für 1 s).'
  },
  {
    q: 'Wie wird beim modernen Freifallturm im Freizeitpark garantiert, dass die Gondel unten auch bei einem totalen Stromausfall im gesamten Park zu 100 % sicher und sanft abgebremst wird?',
    options: [
      'Am unteren Turmende sind Reihen starker DAUERMAGNETE fest montiert, in die massive Kupfer-/Aluschwerter unter der Gondel eintauchen – diese Wirbelstrombremse braucht keinerlei Stromversorgung!',
      'Große Elektromagnete werden im Notfall über das öffentliche Telefonnetz mit Strom versorgt',
      'Unten stehen Federn, die die Gondel wieder bis ganz nach oben zur Turmspitze zurückkatapultieren',
      'Ohne Strom aus dem Netz funktioniert eine Wirbelstrombremse grundsätzlich überhaupt nicht'
    ],
    correct: 0,
    hint: 'Dauermagnete + Kupferflossen + Naturgesetz von Faraday & Lenz – kann ein Naturgesetz jemals „ausfallen“?',
    explanation: 'Kombiniert man starke Neodym-Dauermagnete mit ungeschlitzten Kupfer-/Aluflossen, bremst die Wirbelstrombremse rein passiv und ausfallsicher allein durch die Naturgesetze!'
  },
  {
    q: 'Bei einem Spartransformator oder Mehrwicklungs-Netzteil besitzt eine Primärspule N₁ = 1.000 Windungen an U₁ = 230 V. Auf demselben Eisenkern sitzen ZWEI getrennte Sekundärspulen: Spule A mit N_A = 100 Windungen und Spule B mit N_B = 50 Windungen. Welche Spannung erhält man, wenn man A und B gleichsinnig in REIHE schaltet?',
    options: [
      '34,5 V (denn 100 + 50 = 150 gleichsinnige Windungen liefern 23 V + 11,5 V = 34,5 V!)',
      '11,5 V (denn bei Reihenschaltung zählt immer nur die kleinere der beiden Spulen)',
      '264,5 V (weil sich immer die Primärspannung 230 V mit dazuaddiert)',
      '2,0 V (das Verhältnis 100 geteilt durch 50 Windungen)'
    ],
    correct: 0,
    hint: 'Spule A liefert 230 V · (100/1000) = 23,0 V; Spule B liefert 230 V · (50/1000) = 11,5 V. Gleichsinnig in Reihe wirken sie wie eine Spule mit 150 Windungen!',
    explanation: 'Gleichsinnig hintereinandergeschaltet addieren sich die synchronen Wechselspannungen zu 23,0 V + 11,5 V = 34,5 V (gegensinnig geschaltet würden sie sich zu 11,5 V subtrahieren!).'
  },
  {
    q: 'Im Induktionsschmelzofen der Metallindustrie liegt ein Metallblock berührungslos im Vakuum in einer wassergekühlten Hochfrequenz-Spule und schmilzt innerhalb kurzer Zeit zu flüssigem Metall. Warum bleibt die Kupferspule außen kalt, während der Block innen glüht?',
    options: [
      'Das starke magnetische Wechselfeld induziert gewaltige Wirbelströme im Metallblock (I²·R-Heizung), während das Kühlwasser durch das hohle Kupferrohr der Spule deren Eigenwärme sofort abführt',
      'Weil magnetische Felder Wärmeenergie direkt aus dem kalten Kühlwasser in den heißen Block pumpen',
      'Weil Kupfer oberhalb von 20 °C überhaupt keinen elektrischen Widerstand mehr besitzt',
      'Weil im Vakuum jedes Metall auch ohne Energiezufuhr von allein flüssig wird'
    ],
    correct: 0,
    hint: 'Wie beim Induktionsherd im Großformat: Hochfrequentes Wechselfeld -> riesige Wirbelströme direkt im Schmelzgut -> berührungsloses, hochreines Schmelzen sogar im Vakuum!',
    explanation: 'Die induzierten Wirbelströme heizen das Werkstück von innen heraus bis über den Schmelzpunkt auf, während die aus Kupferrohr gefertigte Primärspule mit Wasser gekühlt wird.'
  },
  {
    q: 'Carolin rollt mit ihrem E-Bike eine lange Passstraße hinab und aktiviert die Rekuperationsbremse, sodass sie mit völlig KONSTANTEN v = 10 m/s (36 km/h) talwärts gleitet. Dabei muss eine Hangabtriebskraft von F_H = 45 N weggebremst werden. Der Generator/Lade-Wirkungsgrad beträgt 80 %. Mit welcher elektrischen Leistung wird ihr Akku dabei geladen?',
    options: [
      '360 W (denn P_mech = F_H · v = 45 N · 10 m/s = 450 W Bremsleistung, davon 80 % in den Akku!)',
      '450 W (die gesamte mechanische Bremsleistung ohne jeden Wärmeverlust)',
      '45 W (ein Watt pro Newton Hangabtriebskraft unabhängig vom Tempo)',
      '562,5 W (450 W geteilt durch 0,80)'
    ],
    correct: 0,
    hint: 'Großes Finale über alle 4 Welten! Mechanische Bremsleistung bei konstantem Tempo: P_mech = Arbeit / Zeit = (F_H · s) / t = F_H · v = 45 N · 10 m/s = 450 W. Davon landen 80 % im Akku!',
    explanation: 'Um v = 10 m/s gegen F_H = 45 N konstant zu halten, nimmt der Generator P_mech = 45 N · 10 m/s = 450 W auf und speist bei η = 80 % stolze 360 W zurück in Carolins E-Bike-Akku!'
  }
];