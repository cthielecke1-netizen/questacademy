// js/questions/world4.js
// WELT 4: Kräfte II (Längen-ausbalancierte Fassung – kein Erraten über die Textlänge möglich!)
// Teil 1 (Fragen 1 - 50)

export const QUESTIONS_W4 = [
  // --- A. KRÄFTEADDITION AUF EINER WIRKUNGSLINIE & KRÄFTEGLEICHGEWICHT (1 - 16) ---
  {
    q: 'Wie nennt man die einzelne Ersatzkraft, die auf einen Körper dieselbe Gesamtwirkung hat wie mehrere gleichzeitig angreifende Einzelkräfte?',
    options: [
      'Resultierende Kraft (F_res)',
      'Reibungskraft (F_R)',
      'Normalkraft (F_N)',
      'Gewichtskraft (F_G)'
    ],
    correct: 0,
    hint: 'Das Wort leitet sich von „Resultat“ (Gesamtergebnis der Kräfte) ab!',
    explanation: 'Mehrere Einzelkräfte an einem Körper lassen sich rechnerisch oder zeichnerisch zu einer einzigen resultierenden Gesamtkraft F_res zusammenfassen.'
  },
  {
    q: 'Zwei Hunde ziehen gemeinsam in EXAKT DIESELBE Richtung nach vorn an einem Schlitten: Hund A mit 120 N und Hund B mit 150 N. Wie groß ist F_res?',
    options: [
      '270 N nach vorn',
      '30 N nach vorn',
      '135 N nach vorn',
      '180 N nach vorn'
    ],
    correct: 0,
    hint: 'Wirken Kräfte auf derselben Wirkungslinie in die gleiche Richtung, unterstützen sie sich voll!',
    explanation: 'Gleichgerichtete Kräfte auf einer Wirkungslinie addieren sich direkt: F_res = F₁ + F₂ = 120 N + 150 N = 270 N.'
  },
  {
    q: 'Beim Tauziehen zieht Team Blau mit 850 N nach links und Team Rot mit 700 N nach rechts am Seil. Wie groß ist die resultierende Kraft F_res?',
    options: [
      '150 N nach links',
      '1.550 N nach links',
      '150 N nach rechts',
      '775 N nach rechts'
    ],
    correct: 0,
    hint: 'Entgegengesetzte Kräfte arbeiten gegeneinander – bilde die Differenz in Richtung der stärkeren Kraft!',
    explanation: 'Bei entgegengesetzten Kräften auf einer Wirkungslinie gilt F_res = F_links - F_rechts = 850 N - 700 N = 150 N nach links.'
  },
  {
    q: 'Wann herrscht an einem Körper „Kräftegleichgewicht“?',
    options: [
      'Wenn sich alle angreifenden Kräfte zu einer Gesamtkraft von 0 N aufheben.',
      'Nur dann, wenn im gesamten Universum keine einzige Kraft am Körper angreift.',
      'Sobald zwei gleich große Kräfte in exakt dieselbe Richtung am Körper ziehen.',
      'Immer dann, wenn der Körper gleichmäßig schneller werdend nach oben steigt.'
    ],
    correct: 0,
    hint: 'Es dürfen durchaus starke Kräfte am Körper ziehen – entscheidend ist, was unter dem Strich als Summe übrig bleibt!',
    explanation: 'Kräftegleichgewicht bedeutet, dass die Vektorsumme aller am selben Körper angreifenden Kräfte null ergibt (F_res = 0 N).'
  },
  {
    q: 'Eine Lampe mit der Gewichtskraft F_G = 45 N hängt völlig ruhig an einem Kabel von der Decke. Mit welcher Haltekraft zieht das Kabel nach oben?',
    options: [
      'Mit genau 45 N nach oben',
      'Mit genau 90 N nach oben',
      'Mit genau 0 N nach oben',
      'Mit genau 22,5 N nach oben'
    ],
    correct: 0,
    hint: 'Die Lampe ruht (Kräftegleichgewicht!). Würde das Kabel mit 90 N nach oben ziehen, würde die Lampe zur Decke beschleunigen!',
    explanation: 'Damit die Lampe in Ruhe hängt (F_res = 0 N), muss die nach oben gerichtete Seilkraft die Gewichtskraft von 45 N exakt ausgleichen.'
  },
  {
    q: 'Ein Fallschirmspringer (Gewichtskraft 800 N) sinkt am offenen Schirm mit KONSTANTEM Tempo von 5 m/s senkrecht nach unten. Wie groß ist der Luftwiderstand?',
    options: [
      'Genau 800 N nach oben',
      'Etwa 600 N nach oben',
      'Etwa 1.000 N nach oben',
      'Genau 400 N nach oben'
    ],
    correct: 0,
    hint: 'Konstante Geschwindigkeit (keine Beschleunigung!) bedeutet nach dem 1. Newton’schen Gesetz IMMER Kräftegleichgewicht F_res = 0 N!',
    explanation: 'Wäre die Gewichtskraft größer als der Luftwiderstand, würde der Springer immer schneller! Bei konstantem Sinktempo halten sich 800 N abwärts und 800 N aufwärts die Waage.'
  },
  {
    q: 'Ein Auto fährt auf ebener Autobahn konstant 120 km/h. Luft- und Rollwiderstand betragen zusammen 900 N nach hinten. Wie groß ist die Antriebskraft nach vorn?',
    options: [
      'Genau 900 N nach vorn',
      'Etwa 1.800 N nach vorn',
      'Genau 0 N nach vorn',
      'Etwa 450 N nach vorn'
    ],
    correct: 0,
    hint: 'Nur zum Schnellerwerden braucht man Antriebskraft > Widerstand. Um ein Tempo konstant zu halten, reicht der genaue Ausgleich!',
    explanation: 'Bei gleichförmig geradliniger Fahrt (konstant 120 km/h) herrscht Kräftegleichgewicht: 900 N Antriebskraft gleichen die 900 N Fahrwiderstand exakt aus.'
  },
  {
    q: 'Was passiert mit diesem Auto (aktueller Fahrwiderstand 900 N), wenn der Fahrer Gas gibt und die Antriebskraft nach vorn auf 1.500 N erhöht?',
    options: [
      'Ein Kraftüberschuss von 600 N nach vorn beschleunigt das Fahrzeug.',
      'Das Auto rollt ohne Beschleunigungsphase sofort mit neuem Dauertempo.',
      'Durch die höhere Motorkraft bremst das Fahrzeug auf der Geraden ab.',
      'Die Fahrzeugmasse steigt während des Gasgebens dauerhaft um 600 kg an.'
    ],
    correct: 0,
    hint: 'Rechne F_res = F_Antrieb - F_Widerstand = 1.500 N - 900 N!',
    explanation: 'Sobald F_res > 0 N in Fahrtrichtung zeigt, wird das Auto beschleunigt, bis bei höherem Tempo der Luftwiderstand ebenfalls auf 1.500 N angewachsen ist.'
  },
  {
    q: 'An einer Kiste ziehen waagerecht drei Kräfte zugleich: F₁ = 40 N nach rechts, F₂ = 25 N nach rechts und F₃ = 50 N nach links. Wie groß ist F_res?',
    options: [
      '15 N nach rechts',
      '115 N nach rechts',
      '15 N nach links',
      '35 N nach links'
    ],
    correct: 0,
    hint: 'Zähle erst alle Kräfte nach rechts zusammen (40 + 25 = 65 N) und ziehe die Gegenkraft nach links (50 N) ab!',
    explanation: 'Nach rechts wirken insgesamt 65 N, nach links 50 N. Es resultiert F_res = 65 N - 50 N = 15 N nach rechts.'
  },
  {
    q: 'An einem Schlitten ziehen bereits F₁ = 70 N nach Osten und F₂ = 30 N nach Westen. Welche dritte Kraft F₃ stellt das Kräftegleichgewicht her?',
    options: [
      'F₃ = 40 N nach Westen',
      'F₃ = 40 N nach Osten',
      'F₃ = 100 N nach Westen',
      'F₃ = 100 N nach Osten'
    ],
    correct: 0,
    hint: 'Aktuell überwiegt Osten um 40 N – in welche Richtung musst du diese 40 N ausgleichen, damit F_res = 0 N wird?',
    explanation: 'Damit nach Osten und Westen jeweils gleich viel Kraft wirkt (70 N = 30 N + 40 N), muss F₃ mit 40 N nach Westen ziehen.'
  },
  {
    q: 'Ein Turner (Gewichtskraft 600 N) hängt ruhig mit beiden Armen senkrecht und symmetrisch an einer Reckstange. Welche Zugkraft wirkt in JEDEM Arm?',
    options: [
      'Je 300 N pro Arm',
      'Je 600 N pro Arm',
      'Je 1.200 N pro Arm',
      'Je 150 N pro Arm'
    ],
    correct: 0,
    hint: 'Zwei senkrechte Arme teilen sich die nach unten wirkende Gewichtskraft von 600 N gleichmäßig auf!',
    explanation: 'Da beide Arme senkrecht parallel nach oben halten, trägt jeder Arm die Hälfte der Gewichtskraft: 600 N / 2 = 300 N.'
  },
  {
    q: 'Ein Aufzug fährt zwischen dem 2. und 12. Stock mit völlig KONSTANTEM Tempo von 3 m/s nach oben. Du (50 kg) stehst darin auf einer Waage. Was zeigt sie währenddessen an?',
    options: [
      'Ganz normal 50 kg, weil bei konstantem Tempo Kräftegleichgewicht herrscht.',
      'Dauerhaft rund 65 kg, weil der Aufzug sich ununterbrochen nach oben bewegt.',
      'Dauerhaft rund 35 kg, weil das Zugseil der Kabine dein Körpergewicht halbiert.',
      'Genau 0 kg, weil im geschlossenen Aufzugsschacht Schwerelosigkeit entsteht.'
    ],
    correct: 0,
    hint: 'Nur beim Anfahren unten zeigt die Waage kurz mehr und beim Abbremsen oben kurz weniger – dazwischen gilt v = konstant!',
    explanation: 'Bei konstanter Fahrgeschwindigkeit wirkt keine zusätzliche Beschleunigungskraft (F_res = 0 N): Die Waage zeigt exakt den normalen Wert von 50 kg.'
  },
  {
    q: 'Zwei Einzelkräfte F₁ = 30 N und F₂ = 50 N greifen unter beliebig wählbarem Winkel am selben Punkt an. Welchen Betrag kann F_res NIEMALS annehmen?',
    options: [
      '95 N',
      '80 N',
      '20 N',
      '60 N'
    ],
    correct: 0,
    hint: 'Wie groß ist F_res maximal (gleiche Richtung: 30 + 50) und wie klein minimal (Gegenrichtung: 50 - 30)?',
    explanation: 'Die Resultierende zweier Kräfte liegt immer zwischen ihrer Differenz (50 - 30 = 20 N) und ihrer Summe (50 + 30 = 80 N). 95 N ist unmöglich!'
  },
  {
    q: 'Woran erkennt man an der Bewegung eines Körpers sofort, dass KEIN Kräftegleichgewicht vorliegt (also F_res ≠ 0 N ist)?',
    options: [
      'Sein Tempo ändert sich oder seine Bewegungsrichtung ändert sich.',
      'Er bewegt sich mit gleichbleibendem Tempo auf einer geraden Bahn.',
      'Er ruht seit längerer Zeit regungslos am selben Ort auf dem Boden.',
      'Es greifen mindestens zwei entgegengesetzte Einzelkräfte an ihm an.'
    ],
    correct: 0,
    hint: 'Ruhe und geradlinig konstantes Tempo gehören beide zu F_res = 0 N – jede Beschleunigung, Bremsung oder Kurve verrät F_res ≠ 0 N!',
    explanation: 'Immer wenn sich der Betrag oder die Richtung der Geschwindigkeit ändert, wirkt eine von null verschiedene resultierende Gesamtkraft.'
  },
  {
    q: 'Ein Eishockey-Puck gleitet frei übers Eis (längst getrennt vom Schläger!) und wird allmählich langsamer. Welche waagerechte Kraft wirkt beim Gleiten auf ihn?',
    options: [
      'Allein die bremsende Reibungskraft entgegen seiner Bewegungsrichtung.',
      'Eine nachlassende Schlagkraft des Schlägers nach vorn plus kleine Reibung.',
      'Überhaupt keine waagerechte Kraft, solange die Eisfläche völlig eben ist.',
      'Eine konstante Trägheitskraft nach vorn, die größer als die Eisreibung ist.'
    ],
    correct: 0,
    hint: 'Kräfte sind kein „Vorrat“ im Körper: Sobald der Schläger den Puck nicht mehr berührt, wirkt auch keine Schlägerkraft mehr!',
    explanation: 'Der Puck gleitet nur aufgrund seiner Trägheit weiter! Waagerecht wirkt allein die Gleitreibung nach hinten, die ihn langsam abbremst.'
  },
  {
    q: 'Ein Magnet (Gewichtskraft 20 N) haftet ruhig an einer senkrechten Stahltafel. Du ziehst zusätzlich mit 5 N senkrecht nach unten, ohne dass er rutscht. Wie groß ist die Haftreibungskraft?',
    options: [
      '25 N nach oben',
      '20 N nach oben',
      '15 N nach oben',
      '5 N nach oben'
    ],
    correct: 0,
    hint: 'Nach unten ziehen insgesamt 20 N (Gewichtskraft) + 5 N (deine Hand) = 25 N – und der Magnet bleibt in Ruhe!',
    explanation: 'Für das Kräftegleichgewicht muss die nach oben gerichtete Haftreibung die gesamte nach unten ziehende Kraft (20 N + 5 N = 25 N) exakt ausgleichen.'
  },

  // --- B. KRÄFTEPARALLELOGRAMM, SEILWINKEL & SCHIEFE EBENE (17 - 32) ---
  {
    q: 'Zwei Kräfte F₁ und F₂ greifen unter einem Winkel am selben Punkt an. Wie findet man zeichnerisch die resultierende Gesamtkraft F_res?',
    options: [
      'Als Diagonale des Kräfteparallelogramms vom gemeinsamen Angriffspunkt aus.',
      'Als direkte Verbindungsstrecke zwischen den beiden äußeren Pfeilspitzen.',
      'Durch einfaches Aneinanderlegen beider Pfeillängen auf einer geraden Linie.',
      'Als Kreisbogen, der durch beide Pfeilspitzen und den Angriffspunkt verläuft.'
    ],
    correct: 0,
    hint: 'Beide Kraftpfeile bilden die zwei Nachbarseiten eines Parallelogramms!',
    explanation: 'Im Kräfteparallelogramm liefert die vom gemeinsamen Angriffspunkt ausgehende Diagonale sowohl die Richtung als auch über ihre Länge den Betrag von F_res.'
  },
  {
    q: 'Zwei Schlepper ziehen ein Schiff jeweils mit 40 kN, ihre Seile schließen jedoch einen Winkel von 60° ein. Was gilt für die gemeinsame Zugkraft F_res nach vorn?',
    options: [
      'Sie liegt zwischen 40 kN und 80 kN (rund 69 kN).',
      'Sie beträgt trotz des Winkels exakt volle 80 kN.',
      'Sie halbiert sich durch den Winkel auf genau 20 kN.',
      'Sie hebt sich durch den schrägen Zug auf 0 kN auf.'
    ],
    correct: 0,
    hint: 'Ein Teil der schrägen Seilkräfte zieht seitlich gegeneinander – die Diagonale im Parallelogramm ist kürzer als 40 + 40!',
    explanation: 'Sobald zwei Kräfte einen Winkel > 0° einschließen, ist der Betrag der Resultierenden kleiner als die einfache Summe der Einzelbeträge (hier ca. 69,3 kN).'
  },
  {
    q: 'Zwei Kräfte F₁ = 30 N (nach Osten) und F₂ = 40 N (nach Norden) stehen im rechten Winkel (90°) aufeinander. Wie groß ist der Betrag von F_res?',
    options: [
      '50 N',
      '70 N',
      '10 N',
      '35 N'
    ],
    correct: 0,
    hint: 'Ein Parallelogramm mit 90°-Winkel ist ein Rechteck! Für die Diagonale gilt der Satz des Pythagoras: 30² + 40² = 2.500!',
    explanation: 'Bei 90° bildet die Diagonale die Hypotenuse eines rechtwinkligen Dreiecks: F_res = √(30² + 40²) N = √2500 N = 50 N.'
  },
  {
    q: 'Wie ändert sich die Gesamtkraft F_res zweier gleich großer Kräfte (je 50 N), wenn der Winkel zwischen ihnen von 0° immer weiter bis auf 180° wächst?',
    options: [
      'F_res sinkt stetig von 100 N (bei 0°) bis auf 0 N (bei 180°).',
      'F_res steigt stetig von 0 N (bei 0°) bis auf 100 N (bei 180°).',
      'F_res bleibt unabhängig vom eingeschlossenen Winkel bei 100 N.',
      'F_res erreicht ihren größten Wert von 100 N genau bei 90° Winkel.'
    ],
    correct: 0,
    hint: 'Bei 0° ziehen beide vereint in dieselbe Richtung, bei 180° ziehen sie genau entgegengesetzt gegeneinander!',
    explanation: 'Je stumpfer der Winkel zwischen zwei Einzelkräften wird, desto stärker arbeiten ihre Seitenkomponenten gegeneinander und desto kürzer wird die Diagonale F_res.'
  },
  {
    q: 'Zwei Kinder tragen gemeinsam einen schweren Wassereimer (100 N) an je einem Griff. Wann müssen ihre Arme die KLEINSTE Kraft aufbringen?',
    options: [
      'Wenn sie dicht nebeneinander gehen und die Arme fast senkrecht nach oben halten.',
      'Wenn sie weit auseinandergehen und die Arme fast waagerecht zur Seite strecken.',
      'Wenn ihre Arme am Eimergriff exakt einen rechten Winkel von 90 Grad bilden.',
      'Der Abstand der Kinder ändert den Kraftbetrag in den einzelnen Armen nicht.'
    ],
    correct: 0,
    hint: 'Weit gespreizte Arme ziehen hauptsächlich seitlich gegeneinander statt den Eimer nach oben zu tragen!',
    explanation: 'Je kleiner der Winkel zwischen den beiden haltenden Armen ist, desto geringer ist die nötige Haltekraft (im Idealfall parallel senkrecht: je 50 N).'
  },
  {
    q: 'Eine schwere Ampel hängt in der Mitte eines quer über die Kreuzung gespannten Stahlseils. Warum darf dieses Tragseil NIEMALS völlig kerzengerade waagerecht gespannt werden?',
    options: [
      'Bei fast 180° Winkel entstehen enorme Seilkräfte, die Seil oder Maueranker zerreißen.',
      'An einem völlig waagerechten Stahlseil rutscht die Ampel schon bei leichtem Wind weg.',
      'Bei flachem Seilwinkel sinkt die Zugspannung im Drahtseil plötzlich auf null Newton ab.',
      'Ein straff waagerechtes Seil leitet im Winter Blitzströme direkt in die Hausfassade ein.'
    ],
    correct: 0,
    hint: 'Zeichne im Kopf ein extrem flaches Kräfteparallelogramm mit einer 200-N-Diagonale: Die beiden schrägen Seiten werden riesig lang!',
    explanation: 'Um mit fast waagerechten Seilen eine senkrechte Gewichtskraft abzufangen, müssen die Seilkräfte ein Vielfaches der Last betragen (gilt ebenso für Hängematten und Slacklines!).'
  },
  {
    q: 'Bei welchem Spreizwinkel zwischen zwei symmetrischen Tragseilen ist die Zugkraft in jedem Seil exakt GENAU SO GROSS wie die gesamte angehängte Last (z. B. 100 N Last → je 100 N pro Seil)?',
    options: [
      'Bei genau 120° Winkel',
      'Bei genau 90° Winkel',
      'Bei genau 60° Winkel',
      'Bei genau 45° Winkel'
    ],
    correct: 0,
    hint: 'Bei 120° teilt die Diagonale das Parallelogramm (eine Raute!) in zwei gleichseitige Dreiecke!',
    explanation: 'Schließen zwei symmetrische Tragseile 120° ein, trägt jedes Seil bereits 100 % der Last – bei noch stumpferem Winkel sogar deutlich mehr als die Gesamtlast!'
  },
  {
    q: 'Warum rollt man ein schweres Fass lieber über eine schräge Rampe („schiefe Ebene“) auf einen Lkw, statt es senkrecht hochzuheben?',
    options: [
      'Man muss nur die kleinere Hangabtriebskraft überwinden, legt dafür aber mehr Weg zurück.',
      'Auf einer schrägen Holzrampe verringert sich vorübergehend die Masse des schweren Fasses.',
      'Man spart auf der schrägen Rampe gleichzeitig die halbe Kraft und den halben Hubweg ein.',
      'Auf geneigten Flächen wirkt die Erdanziehungskraft nicht mehr senkrecht zum Erdmittelpunkt.'
    ],
    correct: 0,
    hint: 'Die Gewichtskraft F_G zerlegt sich an der Rampe in zwei Teilkräfte: eine drückt aufs Brett, nur die andere zieht bergab!',
    explanation: 'Die schiefe Ebene ist eine kraftumformende Einrichtung: Je flacher die Rampe, desto kleiner ist die nötige Kraft F_H entlang der Rampe (bei längerem Weg).'
  },
  {
    q: 'In welche zwei Teilkräfte zerlegt sich die Gewichtskraft F_G eines Wagens auf einer schiefen Ebene?',
    options: [
      'In Hangabtriebskraft F_H (parallel zum Hang) und Normalkraft F_N (senkrecht auf den Hang).',
      'In Zugkraft F_Z (senkrecht nach oben) und Reibungskraft F_R (waagerecht nach Norden).',
      'In zwei gleich große Teilkräfte, die jeweils im 45-Grad-Winkel zur Erdoberfläche zeigen.',
      'In eine beschleunigende Trägheitskraft bergauf und eine bremsende Luftkraft bergab.'
    ],
    correct: 0,
    hint: '„Normal“ bedeutet in der Geometrie „senkrecht auf einer Fläche stehend“!',
    explanation: 'Durch Kräftezerlegung wird F_G (als Diagonale eines Rechtecks) aufgeteilt in F_H parallel zur Fahrbahn und F_N senkrecht auf die Fahrbahn.'
  },
  {
    q: 'Wie ändern sich Hangabtriebskraft F_H und Normalkraft F_N eines Wagens auf einer Rampe, wenn man die Rampe immer STEILER anstellt?',
    options: [
      'Die Hangabtriebskraft F_H wird größer und die Normalkraft F_N wird kleiner.',
      'Die Hangabtriebskraft F_H wird kleiner und die Normalkraft F_N wird größer.',
      'Sowohl Hangabtriebskraft F_H als auch Normalkraft F_N werden immer größer.',
      'Beide Teilkräfte bleiben unabhängig vom Neigungswinkel der Rampe konstant.'
    ],
    correct: 0,
    hint: 'Prüfe die Extremfälle: Flacher Tisch (0° → F_H = 0, F_N = F_G) vs. senkrechte Wand (90° → F_H = F_G, F_N = 0)!',
    explanation: 'Mit wachsendem Neigungswinkel nimmt der Hangabtrieb F_H bis auf F_G zu, während der senkrechte Anpressdruck F_N auf die Unterlage bis auf 0 N abnimmt.'
  },
  {
    q: 'Warum kommen Autos im Winter auf steilen, glatten Bergstraßen besonders leicht ins Rutschen?',
    options: [
      'Es zieht stark der Hangabtrieb F_H, und wegen kleinerer Normalkraft F_N sinkt zudem die Haftreibung.',
      'An steilen Berghängen wächst die Fahrzeugmasse und verdoppelt die Trägheit beim Bremsen.',
      'Auf geneigtem Asphalt verwandelt sich Haftreibung physikalisch immer sofort in Rollreibung.',
      'Am Berg drückt eine größere Normalkraft F_N die Reifen so fest an, dass das Profil schmilzt.'
    ],
    correct: 0,
    hint: 'Haftreibung braucht Anpressdruck (F_N) – und genau dieser Anpressdruck sinkt am steilen Hang, während F_H am Auto zerrt!',
    explanation: 'Großer Hangabtrieb F_H bei gleichzeitig verringerter Anpresskraft F_N (und damit kleinerer maximaler Haftreibung) macht steile Winterstraßen doppelt kritisch.'
  },
  {
    q: 'Auf einer reibungsfreien Rampe mit 30° Steigung ist die Hangabtriebskraft genau halb so groß wie die Gewichtskraft. Welche Kraft parallel zum Hang hält dort einen 100-N-Wagen?',
    options: [
      '50 N bergauf',
      '100 N bergauf',
      '200 N bergauf',
      '30 N bergauf'
    ],
    correct: 0,
    hint: 'Halbe Gewichtskraft von 100 N zieht als F_H bergab (sin 30° = 0,5)!',
    explanation: 'Bei 30° Steigung gilt F_H = 0,5 · F_G = 50 N. Um den Wagen im Gleichgewicht zu halten, genügen also 50 N Haltekraft parallel zur Rampe.'
  },
  {
    q: 'Warum werden Passstraßen im Hochgebirge in vielen langen Zickzack-Kehren („Serpentinen“) angelegt statt steil geradeaus zum Gipfel?',
    options: [
      'Der längere Weg macht die Steigung flacher und hält die Hangabtriebskraft F_H klein.',
      'Durch die vielen Kurven müssen Fahrzeuge insgesamt weniger Höhenmeter zum Pass steigen.',
      'In engen Kehren nimmt der Ortsfaktor g ab und verringert die gesamte Hubarbeit zum Gipfel.',
      'Kurvenreiche Strecken erhöhen den Luftwiderstand und schieben Fahrzeuge leichter bergauf.'
    ],
    correct: 0,
    hint: 'Die Höhenmeter bleiben gleich – aber durch die lange Strecke wird der Berg zu einer angenehm flachen schiefen Ebene!',
    explanation: 'Serpentinen strecken den Fahrweg, senken dadurch den Steigungswinkel und verringern die nötige Antriebs- bzw. Bremskraft erheblich.'
  },
  {
    q: 'Ein Verkehrsschild warnt vor „10 % Steigung“. Was bedeutet diese Angabe geometrisch und physikalisch?',
    options: [
      'Auf 100 m waagerechter Strecke steigt die Straße um 10 m an (F_H beträgt rund ein Zehntel von F_G).',
      'Der Neigungswinkel der Straße beträgt genau zehn Prozent eines Vollkreises, also stolze 36 Grad.',
      'Auf 10 m Fahrstrecke gewinnt die Straße 100 m an Höhe, sodass F_H zehnmal größer als F_G wird.',
      'Die maximale Haftreibung der Autoreifen sinkt auf diesem Abschnitt auf zehn Prozent des Normalwerts.'
    ],
    correct: 0,
    hint: '10 % = 10 / 100 = 1 Meter Höhenunterschied auf 10 Meter Horizontalstrecke!',
    explanation: '10 % Steigung heißt 10 m Höhengewinn pro 100 m Horizontaldistanz; dort wirkt bereits rund 1/10 der Gewichtskraft als Hangabtrieb F_H rückwärts.'
  },
  {
    q: 'An der schiefen Ebene bilden F_H, F_N und F_G ein rechtwinkliges Kräftedreieck. Welche der drei Kräfte bildet darin IMMER die längste Seite (Hypotenuse)?',
    options: [
      'Die Gewichtskraft F_G',
      'Die Hangabtriebskraft F_H',
      'Die Normalkraft F_N',
      'Je nach Winkel F_H oder F_N'
    ],
    correct: 0,
    hint: 'F_H liegt parallel zum Hang und F_N senkrecht zum Hang – der 90°-Winkel liegt also immer zwischen F_H und F_N!',
    explanation: 'Da F_H und F_N senkrecht aufeinander stehen, ist F_G stets die Diagonale (Hypotenuse): Sowohl F_H als auch F_N sind auf der Schräge immer kleiner als F_G!'
  },
  {
    q: 'Auf einer schiefen Ebene beträgt die Gewichtskraft eines Klotzes F_G = 50 N und seine Hangabtriebskraft F_H = 30 N. Wie groß ist die senkrechte Normalkraft F_N?',
    options: [
      'F_N = 40 N',
      'F_N = 20 N',
      'F_N = 80 N',
      'F_N = 50 N'
    ],
    correct: 0,
    hint: 'Rechtwinkliges Dreieck (Satz des Pythagoras): 30² + F_N² = 50² → 900 + 1600 = 2500 (NICHT einfach 50 - 30 rechnen)!',
    explanation: 'Aus F_H² + F_N² = F_G² folgt F_N = √(50² - 30²) N = √1600 N = 40 N.'
  },

  // --- C. REIBUNGSKRÄFTE: HAFT-, GLEIT- & ROLLREIBUNG (33 - 50) ---
  {
    q: 'Was ist die Hauptursache für trockene Reibung zwischen zwei festen Oberflächen, selbst wenn sie glatt geschliffen wirken?',
    options: [
      'Mikroskopisch kleine Unebenheiten verhaken sich ineinander, unterstützt von Anziehungskräften der Atome.',
      'Der äußere Luftdruck presst sämtliche Gegenstände wie ein Vakuum-Saugnapf unverrückbar zusammen.',
      'Auf jeder festen Oberfläche befindet sich bei Raumtemperatur eine klebrige Schicht aus Wasserdampf.',
      'Durch die Erdrotation entstehen zwischen allen sich berührenden Stoffen kleine magnetische Wirbel.'
    ],
    correct: 0,
    hint: 'Unter starker Vergrößerung sieht selbst eine polierte Metallklinge aus wie ein zackiges Gebirge!',
    explanation: 'Feine Oberflächenrauigkeiten verzahnen sich ineinander; bei extrem glatten Flächen kommen molekulare Anziehungskräfte (Adhäsion) an den Kontaktpunkten hinzu.'
  },
  {
    q: 'In welche Richtung wirkt die Gleitreibungskraft F_R auf einen rutschenden Körper ausnahmslos immer?',
    options: [
      'Parallel zur Unterlage und genau entgegen der aktuellen Bewegungsrichtung.',
      'Senkrecht nach unten zum Erdmittelpunkt gemeinsam mit der Gewichtskraft.',
      'Parallel zur Unterlage in Fahrtrichtung, sodass sie die Bewegung antreibt.',
      'Senkrecht von der Unterlage nach oben genau entgegen der Normalkraft.'
    ],
    correct: 0,
    hint: 'Gleitreibung bremst jede Rutschbewegung ab!',
    explanation: 'Die Gleitreibungskraft wirkt stets längs der Berührungsfläche und genau entgegengesetzt zur Gleitgeschwindigkeit des Körpers.'
  },
  {
    q: 'Welche Größenreihenfolge gilt bei gleichem Körper und gleicher Unterlage immer für die drei Reibungsarten?',
    options: [
      'Maximale Haftreibung  >  Gleitreibung  >  Rollreibung',
      'Rollreibung  >  Gleitreibung  >  Maximale Haftreibung',
      'Gleitreibung  >  Maximale Haftreibung  >  Rollreibung',
      'Maximale Haftreibung  >  Rollreibung  >  Gleitreibung'
    ],
    correct: 0,
    hint: 'Einen schweren Schrank erst loszubrechen ist am schwersten; rutscht er einmal, geht es leichter; auf Rollen geht es kinderleicht!',
    explanation: 'Aus der Ruhe sind die Unebenheiten tief verzahnt (höchste Haftreibung); beim Rutschen gleiten sie drüber (Gleitreibung); beim Rollen (Rollreibung) verhakt sich kaum noch etwas.'
  },
  {
    q: 'Ein schwerer Schrank hat eine maximale Haftreibung von 300 N auf dem Boden. Du drückst waagerecht mit 80 N dagegen (er bleibt ruhig stehen). Wie groß ist die Haftreibungskraft gerade?',
    options: [
      'Genau 80 N entgegen deiner Druckkraft',
      'Volle 300 N entgegen deiner Druckkraft',
      'Genau 220 N entgegen deiner Druckkraft',
      'Genau 0 N, solange sich nichts bewegt'
    ],
    correct: 0,
    hint: 'Würde der Boden mit 300 N zurückdrücken, während du nur mit 80 N schiebst, müsste der Schrank rückwärts auf dich zufliegen!',
    explanation: 'Solange der Körper haftet (Kräftegleichgewicht!), ist die Haftreibung stets exakt genauso groß wie die angreifende Schiebekraft – erst ab > 300 N bricht er los.'
  },
  {
    q: 'Von welchen ZWEI Größen hängt die Gleitreibungskraft F_R = μ · F_N eines festen Körpers im Wesentlichen ab?',
    options: [
      'Von der senkrechten Anpresskraft (Normalkraft F_N) und der Beschaffenheit beider Oberflächen (μ).',
      'Von der Größe der Berührungsfläche A in Quadratzentimetern und der äußeren Farbe des Körpers.',
      'Ausschließlich von der Gleitgeschwindigkeit des Körpers und dem herrschenden Luftdruck im Raum.',
      'Nur vom Gesamtvolumen des gezogenen Körpers, völlig unabhängig von seinem Gewicht und Material.'
    ],
    correct: 0,
    hint: 'Schau in die Formel F_R = μ · F_N: Steht der Flächeninhalt A überhaupt darin?',
    explanation: 'Nach dem Coulomb’schen Reibungsgesetz F_R = μ · F_N bestimmen allein die Normalkraft F_N und die Materialpaarung/Rauigkeit (Reibungszahl μ) die Gleitreibung!'
  },
  {
    q: 'Du ziehst denselben glatten Quaderstein gleichmäßig mit dem Federkraftmesser über den Tisch: erst flach auf seiner GROSSEN Breitseite, dann hochkant auf seiner SCHMALEN Kante. Was misst du?',
    options: [
      'In beiden Lagen dieselbe Gleitreibungskraft, weil die Auflagefläche herausfällt.',
      'Auf der großen Breitseite eine rund viermal so große Kraft wie auf der Kante.',
      'Auf der schmalen Kante eine rund viermal so große Kraft wie auf der Breitseite.',
      'Hochkant auf der schmalen Kante sinkt die Gleitreibungskraft nahezu auf null.'
    ],
    correct: 0,
    hint: 'Hochkant berühren zwar weniger Spitzen den Tisch, aber dafür drückt auf jede Spitze ein entsprechend höherer Druck – beides gleicht sich aus!',
    explanation: 'Überraschend, aber experimentell leicht prüfbar: Die trockene Gleitreibung F_R = μ · F_N ist weitgehend unabhängig von der Größe der Auflagefläche!'
  },
  {
    q: 'Ein leerer Holzschlitten hat beim Ziehen auf ebenem Schnee 15 N Gleitreibung. Nun setzt sich ein Kind darauf, sodass sich die Gesamt-Gewichtskraft VERDREIFACHT. Wie groß ist die Gleitreibung jetzt?',
    options: [
      '45 N',
      '15 N',
      '30 N',
      '5 N'
    ],
    correct: 0,
    hint: 'Auf ebenem Boden gilt F_N = F_G. Verdreifacht sich F_N in F_R = μ · F_N, verdreifacht sich auch F_R!',
    explanation: 'Da F_R direkt proportional zur Normalkraft F_N ist, steigt die Gleitreibungskraft auf 3 · 15 N = 45 N.'
  },
  {
    q: 'Ein Steinblock mit F_G = 200 N wird waagerecht über ebenen Beton gezogen (F_N = 200 N). Die Gleitreibungszahl beträgt μ = 0,6. Welche Zugkraft hält ihn in gleichmäßigem Gleiten?',
    options: [
      '120 N',
      '200 N',
      '333 N',
      '60 N'
    ],
    correct: 0,
    hint: 'Rechne F_R = μ · F_N = 0,6 · 200 N!',
    explanation: 'F_R = 0,6 · 200 N = 120 N. Für konstantes Ziehtempo muss deine Zugkraft genau diese 120 N ausgleichen.'
  },
  {
    q: 'Welche Einheit besitzt die Reibungszahl μ in der Gleichung F_R = μ · F_N?',
    options: [
      'Gar keine Einheit (reine Verhältniszahl)',
      'Newton pro Meter (N/m)',
      'Newton pro Kilogramm (N/kg)',
      'Newtonmeter (Nm)'
    ],
    correct: 0,
    hint: 'Stelle um zu μ = F_R / F_N und setze oben und unten die Einheit Newton ein!',
    explanation: 'In μ = F_R / F_N kürzt sich Newton durch Newton vollständig weg – μ ist eine einheitenlose Zahl (z. B. 0,02 für Stahl auf Eis oder 0,8 für Gummi auf trockenem Asphalt).'
  },
  {
    q: 'Welchen physikalischen Zweck erfüllen Kugellager in Fahrradachsen, Skateboards und Elektromotoren?',
    options: [
      'Sie ersetzen die starke Gleitreibung in der Achse durch viel kleinere Rollreibung.',
      'Sie erhöhen die Haftreibung im Lager, damit das Rad schneller zum Stehen kommt.',
      'Sie wandeln die Reibungswärme der Achse direkt in zusätzliche Antriebskraft um.',
      'Sie vergrößern die Masse der Radnabe, um die Erdanziehung am Rad zu verringern.'
    ],
    correct: 0,
    hint: 'Statt dass Metall schleifend auf Metall schabt, rollen glatte Stahlkugeln zwischen Innen- und Außenring ab!',
    explanation: 'Kugellager und Walzenlager wandeln Gleitreibung in geringfügige Rollreibung um und senken Kraftverlust sowie Materialverschleiß drastisch.'
  },
  {
    q: 'Wie senkt ein Schmierölfilm auf der Fahrradkette oder im Automotor die Reibung zwischen Metallteilen?',
    options: [
      'Der Flüssigkeitsfilm trennt die rauen Metalloberflächen, sodass sie nicht direkt verhaken.',
      'Das Öl kühlt die Metallzähne dauerhaft unter 0 °C ab und lässt sie stark schrumpfen.',
      'Schmieröl löst die oberste Stahlschicht chemisch auf und macht das Metall biegsam.',
      'Das dickflüssige Öl vergrößert die Normalkraft F_N zwischen den einzelnen Kettengliedern.'
    ],
    correct: 0,
    hint: 'Aus trockener Festkörper-Reibung (Metall auf Metall) wird ein leichtes Schwimmen auf einer dünnen Flüssigkeitsschicht!',
    explanation: 'Schmierstoffe füllen die mikroskopischen Täler auf und trennen die Reibpartner durch einen tragenden Flüssigkeitsfilm.'
  },
  {
    q: 'In welcher dieser Alltagssituationen ist eine MÖGLICHST GROSSE Reibung dringend erwünscht?',
    options: [
      'Zwischen Bremsbelag und Felge sowie zwischen Schuhsohle und glattem Wintergehweg.',
      'Zwischen den Stahlkugeln und Laufringen im Inneren eines schnellen Rennradlagers.',
      'Zwischen der gewachsten Unterseite von Abfahrtsskiern und der verschneiten Piste.',
      'Zwischen den beweglichen Metallkolben und den Zylinderwänden eines Automotors.'
    ],
    correct: 0,
    hint: 'Überlege, was beim Bremsen vor einer roten Ampel oder beim Laufen ohne Reibung passieren würde!',
    explanation: 'Ohne hohe Reibung könnten wir weder gehen noch bremsen, anfahren, Kurven fahren, Gegenstände festhalten oder Schnürsenkel zuknoten!'
  },
  {
    q: 'Warum verhindert das Antiblockiersystem (ABS) bei einer Vollbremsung im Auto, dass die Räder komplett blockieren und rutschen?',
    options: [
      'Abrollende Räder nutzen die höhere Haftreibung für kürzeren Bremsweg und bleiben lenkbar.',
      'Blockierte Räder hätten eine zu hohe Haftreibung und würden den Asphalt aufreißen.',
      'Durch das Stottern der Bremse entsteht Rollreibung, die stärker bremst als Haftreibung.',
      'Das System schont nur das Reifenprofil, verlängert dabei aber immer den gesamten Bremsweg.'
    ],
    correct: 0,
    hint: 'Haftreibung ist größer als Gleitreibung – und ein rutschender Reifen kann keine Seitenführung mehr für ein Ausweichmanöver aufbauen!',
    explanation: 'Ein gerade noch abrollendes Rad überträgt an der Straße Haftreibung (stärkere Bremskraft als die Gleitreibung blockierter Räder) und hält das Auto steuerbar!'
  },
  {
    q: 'In welche Energieform wandelt sich mechanische Bewegungsenergie hauptsächlich um, wenn ein Fahrzeug durch Reibung abgebremst wird?',
    options: [
      'In thermische Energie (Wärme in Bremsen, Reifen und Umgebung).',
      'Sie verschwindet beim Bremsvorgang spurlos aus dem Universum.',
      'In zusätzliche Gravitationsenergie im Schwerpunkt des Autos.',
      'In chemische Bindungsenergie innerhalb der metallischen Felge.'
    ],
    correct: 0,
    hint: 'Reibe deine kalten Hände zehn Sekunden schnell aneinander – was spürst du sofort?',
    explanation: 'Durch Reibungsarbeit geraten die Teilchen an den Reibflächen in heftigere Schwingung: Bewegungsenergie wird in innere Wärmeenergie umgewandelt.'
  },
  {
    q: 'Warum gleiten die schmalen Stahlkufen von Schlittschuhen so extrem reibungsarm über eine feste Eisfläche?',
    options: [
      'Ein hauchdünner, flüssiger Wasserfilm zwischen Kufe und Eis wirkt als natürliches Schmiermittel.',
      'Gefrorenes Wassereis besitzt unterhalb von 0 °C überhaupt keine mikroskopischen Unebenheiten.',
      'Kalte Stahlkufen stoßen sich vom Erdmagnetfeld unter der Eisbahn minimal nach oben hin ab.',
      'Zwischen Kufe und Eis bildet sich ein isolierendes Luftkissen wie auf einem Air-Hockey-Tisch.'
    ],
    correct: 0,
    hint: 'Flüssiges Wasser zwischen Kufe und festem Eis trennt die Oberflächen genau wie Öl im Motor!',
    explanation: 'Ein mikroskopisch dünner Wasserfilm (verstärkt durch Druck und Reibungswärme unter der Kufe) sorgt für extrem geringe Flüssigkeitsreibung.'
  },
  {
    q: 'Wie verändert sich die Luftwiderstandskraft auf ein Fahrrad oder Auto, wenn sich die Fahrgeschwindigkeit VERDOPPELT (z. B. von 50 km/h auf 100 km/h)?',
    options: [
      'Der Luftwiderstand vervierfacht sich ungefähr.',
      'Der Luftwiderstand verdoppelt sich ungefähr.',
      'Der Luftwiderstand bleibt nahezu unverändert.',
      'Der Luftwiderstand wächst auf das Achtfache.'
    ],
    correct: 0,
    hint: 'Der Strömungswiderstand wächst mit dem Quadrat der Geschwindigkeit (F_Luft ~ v²): 2² = 4!',
    explanation: 'Bei doppeltem Tempo trifft das Fahrzeug pro Sekunde auf doppelt so viel Luft mit jeweils doppelter Aufprallwucht: Der Luftwiderstand steigt auf das Vierfache!'
  },
  {
    q: 'Mit welchen drei Maßnahmen verringert ein Rennradfahrer gezielt seinen Luftwiderstand?',
    options: [
      'Flach über den Lenker beugen (kleine Stirnfläche), windschnittige Kleidung/Helm und geringeres Tempo.',
      'Aufrecht im Sattel sitzen, eine weite flatternde Jacke tragen und schwere Trinkflaschen mitnehmen.',
      'Den Reifendruck stark ablassen, breite Stollenreifen aufziehen und im kleinsten Berggang treten.',
      'Die Masse des Fahrrads durch Zusatzgewichte erhöhen, damit die Trägheit die Luft beiseiteschiebt.'
    ],
    correct: 0,
    hint: 'In der Formel für den Luftwiderstand stecken Stirnfläche A, Formbeiwert c_w, Luftdichte und v²!',
    explanation: 'Kleine Querschnittsfläche A und stromlinienförmige Gestalt (kleiner c_w-Wert) senken den Luftwiderstand bei gegebenem Tempo am wirksamsten.'
  },
  {
    q: 'Warum gleitet der Puck auf einer Luftkissenbahn im Physikraum (oder beim Air-Hockey) fast völlig ungebremst über den Tisch?',
    options: [
      'Ein dünnes Luftpolster hebt den Puck minimal an und verhindert direkten Festkörperkontakt.',
      'Die kalte Gebläseluft aus den Düsen kühlt den Puck ab und hebt seine Trägheit komplett auf.',
      'Schräg gebohrte Luftdüsen blasen den Puck aktiv in jede eingeschlagene Fahrtrichtung an.',
      'Durch den aufsteigenden Luftstrom verliert der Kunststoffpuck vorübergehend seine Masse.'
    ],
    correct: 0,
    hint: 'Berührt der schwebende Puck die feste Tischplatte überhaupt noch?',
    explanation: 'Das tragende Luftkissen ersetzt die kräftige Festkörper-Gleitreibung durch verschwindend geringe Gasreibung.'
  },
  // --- D. HEBEL, DREHMOMENT & HEBELGESETZ (51 - 70) ---
  {
    q: 'Was versteht man in der Physik unter einem „Hebel“?',
    options: [
      'Einen starren Körper, der um eine feste Drehachse schwenkbar gelagert ist.',
      'Ein elastisches Zugseil, das über mehrere Umlenkrollen gespannt wird.',
      'Jede geneigte Rampe mit konstanter Steigung zwischen zwei Ebenen.',
      'Eine Stahlfeder, die sich nach dem Hooke’schen Gesetz verlängert.'
    ],
    correct: 0,
    hint: 'Wippe, Brechstange, Türklinke oder Schubkarre – was haben sie alle gemeinsam?',
    explanation: 'Ein Hebel ist ein starrer, um eine Drehachse schwenkbarer Körper, mit dem sich Kräfte nach Betrag, Richtung und Angriffspunkt umformen lassen.'
  },
  {
    q: 'Worin liegt der Unterschied zwischen einem „zweiseitigen Hebel“ und einem „einseitigen Hebel“?',
    options: [
      'Last und Kraft liegen auf verschiedenen Seiten oder auf derselben Seite der Achse.',
      'Einseitige Hebel funktionieren nur mit Muskelkraft, zweiseitige nur mit Motoren.',
      'Zweiseitige Hebel können sich nur nach rechts drehen, einseitige nur nach links.',
      'Bei einseitigen Hebeln gilt das Hebelgesetz grundsätzlich nicht.'
    ],
    correct: 0,
    hint: 'Vergleiche eine Spielplatz-Wippe (Drehpunkt in der Mitte) mit einer Schubkarre (Drehpunkt ganz vorn am Rad)!',
    explanation: 'Die Einteilung richtet sich allein nach der Lage der Kraftangriffspunkte relativ zur Drehachse: links und rechts davon (zweiseitig) oder auf derselben Seite (einseitig).'
  },
  {
    q: 'Welches dieser Alltagsgeräte arbeitet als klassischer ZWEISEITIGER Hebel?',
    options: [
      'Eine Spielplatz-Wippe',
      'Eine Schubkarre',
      'Ein Nussknacker mit Gelenk vorn',
      'Eine lose Rolle'
    ],
    correct: 0,
    hint: 'Wo liegt bei einer Wippe der Drehpunkt im Vergleich zu den beiden Sitzplätzen?',
    explanation: 'Bei Wippe, Schere, Kneifzange und Balkenwaage liegt der Drehpunkt zwischen Kraftarm und Lastarm – es sind zweiseitige Hebel.'
  },
  {
    q: 'Welches dieser Werkzeuge arbeitet als EINSEITIGER Hebel?',
    options: [
      'Eine Schubkarre',
      'Eine Spielplatz-Wippe',
      'Eine Balkenwaage',
      'Eine Haushaltsschere'
    ],
    correct: 0,
    hint: 'Bei der Schubkarre ist die Radachse ganz vorn der Drehpunkt; sowohl die Last in der Mulde als auch deine Hände an den Griffen liegen dahinter auf derselben Seite!',
    explanation: 'Bei der Schubkarre greifen Last (Mulde nach unten) und Muskelkraft (Griffe nach oben) auf derselben Seite hinter der Radachse an.'
  },
  {
    q: 'Wie ist der wirksame „Hebelarm“ a einer Kraft exakt definiert?',
    options: [
      'Als senkrechter Abstand zwischen der Drehachse und der Wirkungslinie der Kraft.',
      'Stets als die gesamte Balkenlänge von einem Ende zum anderen Ende.',
      'Als die Länge des Armes der Person, die am Hebel zieht oder drückt.',
      'Als die Dicke und Höhe des Hebelbalkens an der Drehachse.'
    ],
    correct: 0,
    hint: 'Nur wenn die Kraft im rechten Winkel (90°) am Balken zieht, stimmt der Hebelarm genau mit der Balkenlänge bis zum Griffpunkt überein!',
    explanation: 'Entscheidend für die Drehwirkung ist immer das Lot (der kürzeste, senkrechte Abstand) von der Drehachse auf die Wirkungslinie der Kraft.'
  },
  {
    q: 'Wie lautet das „Hebelgesetz“, wenn sich ein Hebel im Gleichgewicht befindet?',
    options: [
      'F₁ · a₁ = F₂ · a₂',
      'F₁ + a₁ = F₂ + a₂',
      'F₁ / a₁ = F₂ / a₂',
      'F₁ - a₁ = F₂ - a₂'
    ],
    correct: 0,
    hint: 'Doppelter Hebelarm erfordert für das Gleichgewicht nur die halbe Kraft!',
    explanation: 'Ein Hebel ist im Gleichgewicht, wenn das linksdrehende Drehmoment gleich dem rechtsdrehenden Drehmoment ist: F₁ · a₁ = F₂ · a₂.'
  },
  {
    q: 'Auf einer Wippe sitzt links ein Kind mit F₁ = 300 N im Abstand a₁ = 2,0 m vom Drehpunkt. Wo rechts muss ein Kind mit F₂ = 400 N sitzen, damit Gleichgewicht herrscht?',
    options: [
      'In 1,5 m Abstand',
      'In 2,0 m Abstand',
      'In 2,7 m Abstand',
      'In 1,0 m Abstand'
    ],
    correct: 0,
    hint: 'Links wirkt F₁ · a₁ = 300 N · 2,0 m = 600 Nm. Teile 600 Nm durch 400 N!',
    explanation: 'Aus F₁ · a₁ = F₂ · a₂ folgt a₂ = (300 N · 2,0 m) / 400 N = 600 Nm / 400 N = 1,5 m. Das schwerere Kind muss näher zur Mitte rutschen!'
  },
  {
    q: 'Mit einer Brechstange wird ein Felsblock (F₂ = 1.200 N) gehoben. Der Lastarm beträgt a₂ = 0,2 m, der Kraftarm a₁ = 1,2 m. Welche Kraft F₁ genügt im Gleichgewicht?',
    options: [
      '200 N',
      '1.200 N',
      '600 N',
      '7.200 N'
    ],
    correct: 0,
    hint: 'Dein Kraftarm (1,2 m) ist genau SECHSMAL so lang wie der Lastarm (0,2 m)!',
    explanation: 'F₁ = (F₂ · a₂) / a₁ = (1.200 N · 0,2 m) / 1,2 m = 200 N. Durch das Hebelverhältnis 6 : 1 genügt ein Sechstel der Kraft!'
  },
  {
    q: 'Warum hat eine Blechschere lange Griffe und kurze Schneiden, eine Papierschere aber kurze Griffe und lange Klingen?',
    options: [
      'Blech braucht hohe Schneidkraft (langer Kraftarm), Papier langen Schnittweg (lange Klinge).',
      'Papier ist zäher als dünnes Blech und erfordert deshalb schmalere Klingenwinkel.',
      'Lange Klingen verdoppeln beim Blechschneiden die Kraft in den Fingergelenken.',
      'Der Unterschied besteht allein aus optischen Gründen ohne physikalische Wirkung.'
    ],
    correct: 0,
    hint: 'Langer Kraftarm / kurzer Lastarm = viel Kraft! Kurzer Kraftarm / langer Lastarm = weiter Schnittweg pro Griffbewegung!',
    explanation: 'Werkzeuge passen die Hebelarme dem Zweck an: Hohe Kraftübersetzung für hartes Metallblech, große Wegübersetzung für zügiges Papierschneiden.'
  },
  {
    q: 'Du fährst einen schweren Sack Erde in einer Schubkarre. Wohin in der Mulde legst du ihn, um an den Griffen möglichst WENIG Kraft zum Anheben zu brauchen?',
    options: [
      'Möglichst weit nach vorn nah an die Radachse.',
      'Möglichst weit nach hinten nah an die Handgriffe.',
      'Möglichst hoch auf den vorderen Rand der Mulde.',
      'Die Lage in der Mulde ändert die Hubkraft nicht.'
    ],
    correct: 0,
    hint: 'Die Radachse ist der Drehpunkt! Je kleiner der Lastarm a_Last zwischen Rad und Sack ist, desto kleiner ist F_Hand!',
    explanation: 'Liegt der Schwerpunkt der Last nah am Rad (kleiner Lastarm) und greifst du weit hinten an den Griffen (langer Kraftarm), sparst du am meisten Hebekraft.'
  },
  {
    q: 'Wie heißt das Produkt M = F · a aus Kraft und senkrechtem Hebelarm, das die Drehwirkung beschreibt, und welche Einheit hat es?',
    options: [
      'Drehmoment M in Newtonmeter (Nm)',
      'Mechanische Arbeit W in Joule (J)',
      'Federkonstante D in Newton/Meter',
      'Druck p in Pascal (Pa)'
    ],
    correct: 0,
    hint: 'Beim Reifenwechsel am Auto stellt man am „...-schlüssel“ z. B. 120 Nm ein, damit die Radschrauben genau richtig festgezogen werden!',
    explanation: 'Das Drehmoment M = F · a (in Newtonmeter, Nm) gibt an, wie stark eine Kraft einen Körper in Drehung versetzen will.'
  },
  {
    q: 'Eine festsitzende Radmutter lässt sich mit einem 45 cm langen Schraubenschlüssel deutlich leichter lösen als mit einem 15 cm langen Schlüssel. Warum?',
    options: [
      'Der dreifache Hebelarm erzeugt bei gleicher Handkraft das dreifache Drehmoment.',
      'Der längere Metallschlüssel leitet Handwärme schneller an die feste Schraube.',
      'An einem längeren Schlüssel halbiert sich die Reibung im Gewinde der Mutter.',
      'Der längere Hebel vergrößert die Masse der Hand auf das Dreifache.'
    ],
    correct: 0,
    hint: 'Gleiche Kraft F, aber dreifacher Hebelarm a (45 cm statt 15 cm) → M_neu = 3 · M_alt!',
    explanation: 'Durch Verdreifachung des Hebelarms wächst das lösende Drehmoment M = F · a an der Schraube auf das Dreifache an.'
  },
  {
    q: 'Du ziehst an einem 50 cm langen Hebelarm nicht senkrecht (90°), sondern schräg flach zur Seite. Was geschieht mit dem wirksamen Hebelarm und der Drehwirkung?',
    options: [
      'Der wirksame senkrechte Hebelarm wird kürzer und die Drehwirkung sinkt.',
      'Der wirksame senkrechte Hebelarm wird länger und die Drehwirkung steigt.',
      'Der Zugwinkel spielt keine Rolle, es zählt immer die volle Stablänge.',
      'Der Hebel dreht sich bei schrägem Zug in die entgegengesetzte Richtung.'
    ],
    correct: 0,
    hint: 'Ziehst du sogar bei 0° genau längs in Richtung der Stange auf die Achse zu, dreht sich gar nichts mehr (wirksamer Hebelarm = 0 cm)!',
    explanation: 'Nur der senkrechte Abstand der Wirkungslinie zur Drehachse zählt! Schräges Ziehen verkürzt den wirksamen Hebelarm und schwächt das Drehmoment.'
  },
  {
    q: 'Warum sitzt die Türklinke an fast jeder Tür möglichst weit außen gegenüber den Scharnieren und nicht dicht daneben?',
    options: [
      'Ein großer Hebelarm erzeugt schon mit kleiner Handkraft ein großes Drehmoment.',
      'Dicht neben den Scharnieren wäre das Türblatt doppelt so schwer anzuheben.',
      'Außen an der Türklinke legt die Hand beim Öffnen einen kürzeren Weg zurück.',
      'In der Mitte der Tür hebt sich die Drehwirkung der Scharniere gegenseitig auf.'
    ],
    correct: 0,
    hint: 'Versuche einmal, eine schwere Brandschutztür 5 cm neben dem Scharnier mit einem Finger aufzudrücken!',
    explanation: 'Großer Abstand zur Scharnierachse bedeutet großer Hebelarm a – dadurch lässt sich selbst eine schwere Tür mit geringer Kraft bewegen.'
  },
  {
    q: 'Dein Unterarm beim Halten einer 50-N-Hantel wirkt als einseitiger Hebel (Ellbogen = Drehpunkt): Der Bizeps setzt 4 cm davor an, die Hantel liegt 32 cm entfernt. Wie groß ist die Bizepskraft?',
    options: [
      'Etwa 400 N',
      'Etwa 6,25 N',
      'Etwa 50,0 N',
      'Etwa 160,0 N'
    ],
    correct: 0,
    hint: 'Achtung: Hier ist der KRAFTARM des Bizeps winzig kurz (4 cm) und der LASTARM der Hand achtmal so lang (32 cm)!',
    explanation: 'F_Bizeps = (50 N · 32 cm) / 4 cm = 400 N! Unser Körper opfert hier Kraft, gewinnt dafür aber schnellen und weiten Bewegungsradius der Hand.'
  },
  {
    q: 'Eine Schubkarre trägt Steine (F_Last = 600 N) im Abstand a_Last = 0,4 m hinter der Radachse; deine Hände greifen in a_Kraft = 1,2 m Abstand. Welche Gesamtkraft hebt beide Griffe?',
    options: [
      '200 N',
      '600 N',
      '300 N',
      '1.800 N'
    ],
    correct: 0,
    hint: 'Einseitiger Hebel: F_Kraft · 1,2 m = 600 N · 0,4 m!',
    explanation: 'F_Kraft = (600 N · 0,4 m) / 1,2 m = 240 Nm / 1,2 m = 200 N (also nur 100 N pro Hand statt insgesamt 600 N!).'
  },
  {
    q: 'Du willst mit einem Seitenschneider einen dicken Draht durchtrennen. Wo zwischen den Schneiden legst du den Draht ein, damit es am leichtesten geht?',
    options: [
      'Möglichst dicht am Zangengelenk',
      'Ganz vorn an der Schneidenspitze',
      'Genau in der Mitte der Klinge',
      'Die Lage an der Klinge ist egal'
    ],
    correct: 0,
    hint: 'Großes Verhältnis a_Hand / a_Draht erzeugt die maximale Knipskraft am Draht!',
    explanation: 'Nahe am Zangengelenk ist der Lastarm minimal; kombiniert mit dem langen Griffende entsteht eine Vervielfachung der Handkraft.'
  },
  {
    q: 'An einem zweiseitigen Hebel hängen LINKS 20 N bei 30 cm und 10 N bei 20 cm. Welche einzelne Kraft F_rechts stellt RECHTS bei 40 cm Abstand das Gleichgewicht her?',
    options: [
      '20 N',
      '30 N',
      '10 N',
      '40 N'
    ],
    correct: 0,
    hint: 'Addiere links beide Drehmomente: M_links = (20 N · 30 cm) + (10 N · 20 cm) = 600 + 200 = 800 N·cm! Teile das durch 40 cm!',
    explanation: 'Links wirken insgesamt 600 N·cm + 200 N·cm = 800 N·cm. Rechts muss F_rechts · 40 cm = 800 N·cm sein → F_rechts = 20 N.'
  },
  {
    q: 'Auf einer Balkenwaage wäre der rechte Arm (für die Obstschale) etwas LÄNGER als der linke Arm (für das 1-kg-Wägestück). Bekommt der Kunde für 1 kg links mehr oder weniger als 1 kg Obst?',
    options: [
      'WENIGER als 1 kg Obst, weil am längeren Arm weniger Kraft fürs Gleichgewicht reicht.',
      'MEHR als 1 kg Obst, weil der längere Balken mehr Waagschalenfläche trägt.',
      'Exakt 1,000 kg Obst, weil ungleiche Hebelarme bei Waagen keinen Einfluss haben.',
      'Bei ungleich langen Armen lässt sich die Balkenwaage gar nicht austarieren.'
    ],
    correct: 0,
    hint: 'Nach dem Hebelgesetz braucht die Seite mit dem LÄNGEREN Arm die KLEINERE Kraft (also weniger Obstmasse) fürs Gleichgewicht!',
    explanation: 'Eine echte Balkenwaage misst nur dann gleiche Massen, wenn beide Hebelarme exakt gleich lang sind (a₁ = a₂ → F₁ = F₂ → m₁ = m₂).'
  },
  {
    q: 'Bei einem Nussknacker (Gelenk vorn) liegt die Nuss 3 cm vom Gelenk entfernt; du drückst 15 cm vom Gelenk entfernt mit zusammen 40 N. Mit welcher Kraft wird die Nuss gedrückt?',
    options: [
      'Mit 200 N',
      'Mit 40 N',
      'Mit 8 N',
      'Mit 600 N'
    ],
    correct: 0,
    hint: 'Der Kraftarm (15 cm) ist fünfmal so lang wie der Lastarm (3 cm): 5 · 40 N!',
    explanation: 'F_Nuss = (F_Hand · a_Hand) / a_Nuss = (40 N · 15 cm) / 3 cm = 200 N.'
  },

  // --- E. FESTE ROLLE, LOSE ROLLE & FLASCHENZUG (71 - 86) ---
  {
    q: 'Was bewirkt eine einzelne, oben fest montierte FESTE Rolle (ohne Reibung)?',
    options: [
      'Sie lenkt nur die Kraftrichtung um und spart keine Kraft ein.',
      'Sie halbiert die Zugkraft bei doppeltem einzuholendem Seilweg.',
      'Sie viertelt die nötige Zugkraft bei vierfachem Seilweg.',
      'Sie halbiert sowohl die Zugkraft als auch den Seilweg.'
    ],
    correct: 0,
    hint: 'Eine feste Rolle wirkt im Inneren wie ein gleicharmiger zweiseitiger Hebel (Radius links = Radius rechts)!',
    explanation: 'An einer einzelnen festen Rolle bleibt der Betrag der Zugkraft unverändert gleich der Last (ohne Reibung); sie ändert lediglich bequem die Zugrichtung.'
  },
  {
    q: 'Über eine FESTE Rolle zieht ein Dachdecker einen Eimer Ziegel (F_Last = 240 N) gleichmäßig hoch (ohne Reibung). Mit welcher Kraft F_Zug zieht er am Seil?',
    options: [
      'Mit 240 N',
      'Mit 120 N',
      'Mit 480 N',
      'Mit 60 N'
    ],
    correct: 0,
    hint: 'Spart eine einzelne feste Rolle Kraft?',
    explanation: 'An der festen Rolle gilt F_Zug = F_Last = 240 N (und für 5 Meter Hubhöhe muss er auch genau 5 Meter Seil durchziehen).'
  },
  {
    q: 'Warum nutzt man eine einzelne feste Rolle auf Baustellen oder an Segelbooten trotzdem gern, obwohl sie keine Kraft spart?',
    options: [
      'Man kann bequem nach unten ziehen und dabei das eigene Körpergewicht nutzen.',
      'Das Seil wickelt sich nach dem Anziehen ohne weiteren Kraftaufwand selbst auf.',
      'Man muss nur halb so viel Seil durchziehen wie ohne Umlenkrolle.',
      'Die Last verliert durch die Umlenkung an der Rolle einen Teil ihrer Masse.'
    ],
    correct: 0,
    hint: 'Überlege ergonomisch: Ist es angenehmer, gebeugt auf einer Leiter einen Eimer hochzuzerren, oder vom Boden aus am Seil nach unten zu ziehen?',
    explanation: 'Die Umlenkung der Kraftrichtung ermöglicht eine ergonomisch viel günstigere Körperhaltung und den Einsatz des eigenen Körpergewichts beim Ziehen nach unten.'
  },
  {
    q: 'An der Decke hängt eine leichte feste Rolle. Links hängt 100 N Last, rechts ziehst du senkrecht nach UNTEN mit 100 N. Mit welcher Kraft wird der DECKENHAKEN nach unten gezogen?',
    options: [
      'Mit 200 N',
      'Mit 100 N',
      'Mit 0 N',
      'Mit 50 N'
    ],
    correct: 0,
    hint: 'Sowohl der Sandsack links zieht mit 100 N nach unten ALS AUCH deine Hände rechts ziehen mit 100 N nach unten!',
    explanation: 'Der Deckenhaken muss beide nach unten ziehenden Seilkräfte abfangen: 100 N (Last) + 100 N (Zugkraft nach unten) = 200 N Belastung am Dübel!'
  },
  {
    q: 'Was bewirkt eine einzelne leichte LOSE Rolle (ein Seilende fest, Rolle hängt in der Seilschlaufe an der Last, Zug nach oben)?',
    options: [
      'Sie halbiert die Zugkraft auf Kosten des doppelten Seilwegs.',
      'Sie ändert nur die Zugrichtung und spart keinerlei Kraft ein.',
      'Sie halbiert sowohl die nötige Zugkraft als auch den Seilweg.',
      'Sie verdoppelt die Zugkraft und verkürzt den Seilweg auf die Hälfte.'
    ],
    correct: 0,
    hint: 'Die Rolle bewegt sich beim Heben „lose“ samt der Last mit nach oben und hängt in einer Seilschlaufe aus ZWEI tragenden Seilstücken!',
    explanation: 'Bei der losen Rolle verteilt sich die Last auf zwei tragende Seilstränge: halbe Kraft, aber doppelter Zugweg!'
  },
  {
    q: 'Warum muss man bei einer einzelnen losen Rolle 2 Meter Seil ziehen, um die Last um 1 Meter anzuheben?',
    options: [
      'Beide tragenden Seilabschnitte der Schlaufe müssen um je 1 Meter kürzer werden.',
      'Das Seil dehnt sich unter der Zugkraft auf exakt das Doppelte seiner Länge.',
      'Die Hälfte der eingezogenen Seillänge verschwindet im Inneren der Rolle.',
      'In Wahrheit genügen bereits 0,5 Meter Seilweg für 1 Meter Hubhöhe.'
    ],
    correct: 0,
    hint: 'Stell dir die U-förmige Seilschlaufe vor: Soll das untere Ende des „U“ 1 m höher hängen, müssen beide Schenkel um je 1 m kürzer werden!',
    explanation: 'Um beide tragenden Seilabschnitte um jeweils Δh = 1 m zu verkürzen, müssen am freien Ende s_Zug = 2 · 1 m = 2 m Seil eingeholt werden.'
  },
  {
    q: 'An einer leichten, reibungsfreien losen Rolle hängt F_Last = 500 N. Wie groß sind Zugkraft F_Zug und Seilweg s_Zug für 1,5 m Hubhöhe?',
    options: [
      'F_Zug = 250 N und s_Zug = 3,0 m',
      'F_Zug = 500 N und s_Zug = 1,5 m',
      'F_Zug = 250 N und s_Zug = 0,8 m',
      'F_Zug = 1.000 N und s_Zug = 3,0 m'
    ],
    correct: 0,
    hint: 'Halbe Kraft (500 N / 2) und doppelter Weg (1,5 m · 2)!',
    explanation: 'F_Zug = 500 N / 2 = 250 N; der einzuholende Seilweg beträgt s_Zug = 2 · 1,5 m = 3,0 m.'
  },
  {
    q: 'Eine massive lose Stahlrolle hat selbst eine Gewichtskraft von F_Rolle = 20 N. Wie geht ihr Eigengewicht beim Heben einer Last ein?',
    options: [
      'Es zählt zur Last dazu, weil die Rolle mitgehoben wird.',
      'Es wird von der Last abgezogen, weil die Rolle an der Decke hängt.',
      'Das Eigengewicht einer losen Rolle spielt gar keine Rolle.',
      'Es verdoppelt sich bei jeder Hubbewegung nach oben.'
    ],
    correct: 0,
    hint: 'Wer hebt die lose Stahlrolle mit an, wenn die Kiste steigt? Die beiden tragenden Seilstücke!',
    explanation: 'Da die lose Rolle gemeinsam mit der Last angehoben wird, tragen die Seilstränge die Summe aus Last und loser Rolle.'
  },
  {
    q: 'An einer losen Stahlrolle mit F_Rolle = 20 N hängt eine Last von F_Last = 180 N. Mit welcher Kraft F_Zug wird senkrecht nach oben gezogen (ohne Reibung)?',
    options: [
      '100 N',
      '90 N',
      '200 N',
      '80 N'
    ],
    correct: 0,
    hint: 'Addiere erst Gesamtlast = 180 N + 20 N = 200 N und teile dann auf die 2 tragenden Seile auf!',
    explanation: 'F_Zug = (180 N + 20 N) / 2 = 200 N / 2 = 100 N.'
  },
  {
    q: 'Woraus besteht ein klassischer „Flaschenzug“ in Werkstatt oder Kranbau?',
    options: [
      'Aus festen Rollen oben und losen Rollen unten mit durchgehendem Seil.',
      'Aus mehreren Glasflaschen, die als verstellbare Gegengewichte dienen.',
      'Ausschließlich aus zehn nebeneinander befestigten festen Deckenrollen.',
      'Aus einer Schraubenfeder und einem gekrümmten Bimetallstreifen.'
    ],
    correct: 0,
    hint: 'Die losen Rollen vervielfachen den Kraftvorteil, die festen Rollen lenken das Seil immer wieder um!',
    explanation: 'Ein Flaschenzug kombiniert den Kraftvorteil mehrerer tragender Seilstränge an losen Rollen mit der Richtungsumlenkung fester Rollen.'
  },
  {
    q: 'Wie berechnet man bei einem Flaschenzug schnell Zugkraft F_Zug und Seilweg s_Zug aus der Anzahl n der TRAGENDEN Seilstücke an der losen Flasche?',
    options: [
      'F_Zug = F_Last / n  und  s_Zug = n · s_Hub',
      'F_Zug = n · F_Last  und  s_Zug = s_Hub / n',
      'F_Zug = F_Last - n  und  s_Zug = s_Hub + n',
      'F_Zug = F_Last / 2  und  s_Zug = 2 · s_Hub'
    ],
    correct: 0,
    hint: 'Jedes Seilstück, das direkt vom unteren losen Rollenblock nach oben führt, trägt genau denselben Anteil 1/n der Gesamtlast!',
    explanation: 'Hängt die lose Flasche samt Last an n tragenden Seilsträngen, sinkt die Zugkraft auf ein n-tel (F_Zug = F_Last / n), während der Seilweg auf das n-Fache steigt.'
  },
  {
    q: 'Ein Flaschenzug besitzt n = 4 tragende Seilstücke. Damit soll ein Motorblock (F_Last = 1.600 N) gehoben werden (ohne Reibung). Welche Zugkraft F_Zug genügt?',
    options: [
      '400 N',
      '800 N',
      '1.600 N',
      '200 N'
    ],
    correct: 0,
    hint: 'Teile die Last 1.600 N durch n = 4 tragende Seilstücke!',
    explanation: 'F_Zug = F_Last / n = 1.600 N / 4 = 400 N.'
  },
  {
    q: 'Wie viele Meter Seil muss man an diesem Flaschenzug (n = 4 tragende Seilstücke) durchziehen, um den Motorblock um h = 0,5 m anzuheben?',
    options: [
      '2,0 m',
      '0,5 m',
      '0,1 m',
      '8,0 m'
    ],
    correct: 0,
    hint: 'Ein Viertel der Kraft kostet den VIERFACHEN Weg: s_Zug = 4 · 0,5 m!',
    explanation: 'Alle 4 tragenden Seilstücke müssen um je 0,5 m verkürzt werden: s_Zug = 4 · 0,5 m = 2,0 m.'
  },
  {
    q: 'An einem Flaschenzug mit n = 6 tragenden Seilen ziehst du mit F_Zug = 150 N. Welche Gesamtlast kannst du damit im Gleichgewicht halten (ohne Reibung)?',
    options: [
      '900 N',
      '150 N',
      '25 N',
      '450 N'
    ],
    correct: 0,
    hint: 'In jedem der 6 tragenden Seilstränge herrscht dieselbe Seilspannung von 150 N: 6 · 150 N!',
    explanation: 'F_Last = n · F_Zug = 6 · 150 N = 900 N.'
  },
  {
    q: 'Das freie Zugseil läuft zuletzt über eine OBERE FESTE Rolle schräg nach UNTEN zu deinen Händen. Zählt dieses letzte Zugseil zu den tragenden Seilstücken n der Last?',
    options: [
      'Nein, es lenkt nur die Richtung um und trägt die untere Flasche nicht direkt.',
      'Ja, jedes sichtbare Seilstück am Flaschenzug zählt ausnahmslos voll mit.',
      'Ja, wenn man im Stehen zieht, zählt dieses letzte Seilstück sogar doppelt.',
      'Nur dann, wenn die untere Rolle aus Kunststoff statt aus Stahl besteht.'
    ],
    correct: 0,
    hint: 'Schneide in Gedanken einen Kreis rund um die UNTERE lose Rollenflasche: Nur die Seile, die diesen Kreis nach oben durchstoßen, tragen die Last!',
    explanation: 'Ein Seilende, das von einer oberen festen Rolle nach unten abgeht, dient nur der Richtungsumlenkung.'
  },
  {
    q: 'Warum schaltet man am Fahrrad vor einer steilen Steigung in einen kleinen Gang (vorne kleines Kettenblatt, hinten großes Ritzel)?',
    options: [
      'Man braucht weniger Pedalkraft, muss aber für dieselbe Strecke öfter kurbeln.',
      'Man spart im kleinen Gang gleichzeitig Pedalkraft und Kurbelumdrehungen ein.',
      'Im kleinen Gang sinkt der Luftwiderstand des Fahrrads auf die Hälfte ab.',
      'Ein kleines Kettenblatt verringert die Gewichtskraft des Fahrrads am Berg.'
    ],
    correct: 0,
    hint: 'Auch die Gangschaltung gehorcht streng dem Tauschgeschäft „weniger Kraft gegen mehr Weg“!',
    explanation: 'Die Gangschaltung ist ein Kraft-/Drehmomentwandler: Kleine Übersetzung am Berg spart Pedalkraft auf Kosten von mehr Kurbelumdrehungen pro Meter.'
  },

  // --- F. GOLDENE REGEL DER MECHANIK, ARBEIT W & PROFI-TRANSFER (87 - 100) ---
  {
    q: 'Wie lautet die „Goldene Regel der Mechanik“ für alle kraftumformenden Einrichtungen?',
    options: [
      'Was man an Kraft spart, muss man an Weg zusetzen.',
      'Man spart an ihnen sowohl Kraft als auch Weg gleichzeitig ein.',
      'Die nötige Arbeit sinkt bei jeder zusätzlichen Rolle um die Hälfte.',
      'Kraft mal Geschwindigkeit bleibt bei jeder Maschine konstant null.'
    ],
    correct: 0,
    hint: 'Prüfe Rampe, Hebel, lose Rolle und Flaschenzug: Überall gilt F₁ · s₁ = F₂ · s₂!',
    explanation: 'Bei jeder reibungsfreien kraftumformenden Einrichtung bleibt das Produkt aus Kraft und Weg in Kraftrichtung konstant: Krafteinsparung erkauft man immer durch längeren Weg!'
  },
  {
    q: 'Warum nennt man Hebel, schiefe Ebene, lose Rolle und Flaschenzug „kraftumformende Einrichtungen“ und nicht „arbeitssparende Einrichtungen“?',
    options: [
      'Sie sparen keine mechanische Arbeit W = F · s, sondern wandeln Kraft und Weg um.',
      'Weil beim Heben mit Rollen überhaupt keine mechanische Arbeit verrichtet wird.',
      'Weil ein guter Flaschenzug bis zu achtzig Prozent der Arbeit vernichtet.',
      'Weil der Begriff Arbeit nur für elektrische Geräte verwendet werden darf.'
    ],
    correct: 0,
    hint: 'Halbe Kraft mal doppelter Weg = (½ F) · (2 s) = F · s → genau dieselbe Arbeit W!',
    explanation: 'Aufgrund des Energieerhaltungssatzes bleibt die mechanische Arbeit W = F · s im Idealfall exakt gleich (mit Reibung sogar etwas größer) – gespart wird nur an der Kraft!'
  },
  {
    q: 'Wann wird im physikalischen Sinn „mechanische Arbeit W“ verrichtet, und wie lauten Formel und Einheit (Kraft in Wegrichtung)?',
    options: [
      'Wenn eine Kraft F längs eines Weges s bewegt: W = F · s, Einheit Joule (J).',
      'Sobald man sich stark anstrengt, auch ohne Weg: W = F / s, Einheit Newton (N).',
      'Immer dann, wenn ein Körper ohne Kraft im Vakuum gleitet: W = m · g, Einheit Watt.',
      'Nur beim Erwärmen von Wasser ohne Bewegung: W = c · ΔT, Einheit Kelvin (K).'
    ],
    correct: 0,
    hint: 'Für mechanische Arbeit müssen ZWEI Dinge zusammenkommen: eine Kraft F in Bewegungsrichtung UND ein zurückgelegter Weg s!',
    explanation: 'Mechanische Arbeit ist definiert als Kraft mal Weg in Kraftrichtung: W = F · s. Ihre Einheit ist 1 Newtonmeter = 1 Joule (1 Nm = 1 J).'
  },
  {
    q: 'Du hebst eine Getränkekiste (F_G = 120 N) senkrecht um h = 2,0 m hoch auf ein Regal. Wie groß ist deine verrichtete Hubarbeit W?',
    options: [
      '240 J',
      '60 J',
      '122 J',
      '2.400 J'
    ],
    correct: 0,
    hint: 'Rechne W = F · s = 120 N · 2,0 m!',
    explanation: 'W_Hub = F_G · h = 120 N · 2,0 m = 240 Nm = 240 J.'
  },
  {
    q: 'Statt dieselbe Kiste (F_G = 120 N) senkrecht 2,0 m hochzuheben, schiebst du sie reibungsfrei über eine 6,0 m lange Rampe auf 2,0 m Höhe. Wie groß sind Kraft F und Arbeit W?',
    options: [
      'F = 40 N und W = 240 J',
      'F = 40 N und W = 80 J',
      'F = 120 N und W = 720 J',
      'F = 20 N und W = 120 J'
    ],
    correct: 0,
    hint: 'Dreifacher Weg (6 m statt 2 m) → nach der Goldenen Regel ein Drittel der Kraft (120 N / 3 = 40 N). Und was ergibt 40 N · 6,0 m?',
    explanation: 'Auf der dreimal so langen Rampe sinkt die nötige Kraft auf 40 N, aber die Arbeit W = 40 N · 6,0 m = 240 J bleibt exakt gleich der Hubarbeit!'
  },
  {
    q: 'Mit echter REIBUNG in der Praxis: Ist die aufzuwendende Gesamtarbeit an einem Flaschenzug oder auf einer Rampe kleiner, gleich oder größer als beim reibungsfreien Hub?',
    options: [
      'Etwas größer, weil zusätzlich Reibungsarbeit überwunden werden muss.',
      'Etwas kleiner, weil Reibung die Hubarbeit an der Rolle unterstützt.',
      'Exakt gleich groß, weil Reibung keinerlei Energie verbraucht.',
      'Genau halb so groß wie beim direkten senkrechten Anheben.'
    ],
    correct: 0,
    hint: 'Wohin geht die Energie, wenn Rollenlager quietschen oder die Kiste auf dem Holzbrett schabt? In Reibungswärme – und die musst du mitbezahlen!',
    explanation: 'In der Praxis gilt stets W_aufgewendet = W_Nutz + W_Reibung. Man nimmt dieses Extra an Arbeit gern in Kauf, weil man die Last sonst wegen zu großer Kraft nicht bewegen könnte.'
  },
  {
    q: 'Ein Gewichtheber hält eine schwere Hantel (1.500 N) 5 Sekunden lang völlig regungslos über dem Kopf (Weg s = 0 m). Verrichtet er physikalisch mechanische Arbeit an der Hantel?',
    options: [
      'Nein, W = 0 J, weil die Hantel keinen Weg zurücklegt.',
      'Ja, 7.500 J, weil seine Muskeln fünf Sekunden lang spannen.',
      'Ja, 1.500 J, weil die volle Gewichtskraft nach unten zieht.',
      'Nein, weil über dem Kopf keine Erdanziehung mehr wirkt.'
    ],
    correct: 0,
    hint: 'Ein stabiler Eisentisch könnte dieselbe Hantel jahrelang ohne jeden Energieverbrauch auf 2 m Höhe halten!',
    explanation: 'Mechanische Arbeit W = F · s erfordert zwingend einen Weg s in Kraftrichtung. Hubarbeit wurde nur vorher beim Hochstemmen verrichtet!'
  },
  {
    q: 'Auf welchem Prinzip einfacher Maschinen beruhen ein Spaltkeil, eine Axtklinge oder ein scharfes Messer?',
    options: [
      'Auf dem Prinzip der schiefen Ebene mit Kraftverstärkung auf kurzem Spaltweg.',
      'Auf dem Prinzip der losen Rolle mit doppeltem Seilweg.',
      'Auf dem Prinzip des gleicharmigen zweiseitigen Hebels ohne Kraftwandlung.',
      'Auf thermischer Ausdehnung an der scharfen Metallkante.'
    ],
    correct: 0,
    hint: 'Je spitzer und schlanker eine Klinge geschliffen ist („scharfes Messer“), desto flacher ist ihre schiefe Ebene und desto größer die Trennkraft!',
    explanation: 'Auch der Keil folgt der Goldenen Regel: Schlägt man ihn tief hinein (großer Weg s₁), drückt er die Flanken um ein kurzes Stück s₂ mit vervielfachter Kraft auseinander.'
  },
  {
    q: 'Welches Maschinenelement entsteht, wenn man eine schiefe Ebene (ein rechtwinkliges Dreieck) gedanklich um einen Zylinder wickelt?',
    options: [
      'Ein Schraubengewinde',
      'Ein Kugellager',
      'Ein Flaschenzug',
      'Ein Bimetallstreifen'
    ],
    correct: 0,
    hint: 'Viele leichte Umdrehungen mit dem Schraubendreher (langer Kreisweg!) ziehen die Schraube einen kurzen Millimeterweg mit riesiger Anpresskraft ins Holz!',
    explanation: 'Das Gewinde einer Schraube (und Spindel-Wagenheber) wirkt wie eine aufgewickelte flache schiefe Ebene mit hoher Kraftverstärkung.'
  },
  {
    q: 'Was ist ein „Wellrad“ (z. B. Handkurbel an Brunnenwelle, Lenkrad oder Schraubendreher mit dickem Griff)?',
    options: [
      'Zwei fest verbundene Räder/Zylinder verschiedenen Radius auf einer Achse.',
      'Eine lose Umlenkrolle ohne feste Achse in einem beweglichen Gehäuse.',
      'Ein glattes Rad, das auf einem Luftpolster ohne Reibung gleitet.',
      'Eine Kombination aus Thermometer und Federkraftmesser.'
    ],
    correct: 0,
    hint: 'Der große Kurbelradius R ist der lange Kraftarm, der kleine Wellenradius r der kurze Lastarm!',
    explanation: 'Am Wellrad gilt das Drehmomentgleichgewicht F₁ · R = F₂ · r. Deshalb dreht ein dicker Schraubendrehergriff eine Schraube leichter als ein dünner Griff.'
  },
  {
    q: 'An einem Ziehbrunnen hat die Kurbel den Radius R = 40 cm und die Seilwelle r = 10 cm. Unten hängt ein Eimer mit F_Last = 200 N. Welche Kraft F_Kurbel genügt (ohne Reibung)?',
    options: [
      '50 N',
      '200 N',
      '800 N',
      '20 N'
    ],
    correct: 0,
    hint: 'Der Kurbelradius (40 cm) ist viermal so groß wie der Wellenradius (10 cm): F_Kurbel · 40 cm = 200 N · 10 cm!',
    explanation: 'F_Kurbel = (200 N · 10 cm) / 40 cm = 50 N. Dafür legt deine Hand am großen Kurbelkreis auch den vierfachen Weg zurück!'
  },
  {
    q: 'Warum nutzt man bei einer Angelrute oder einem Katapult bewusst einen kurzen Kraftarm und einen langen Lastarm, obwohl man am Griff mehr Kraft aufwenden muss?',
    options: [
      'Um an der Spitze einen großen Weg und hohe Geschwindigkeit zu gewinnen.',
      'Um an der Spitze gleichzeitig weniger Kraft und weniger Weg zu brauchen.',
      'Weil ein langer Lastarm die Gewichtskraft des Ziels auf ein Zehntel senkt.',
      'Weil das Hebelgesetz bei langen Wurfarmen umgekehrt verläuft.'
    ],
    correct: 0,
    hint: 'Die Goldene Regel gilt in BEIDE Richtungen: Wer mehr Kraft hineinsteckt (kurzer Kraftarm, langer Lastarm), gewinnt einen weiten, schnellen Weg am Ende!',
    explanation: 'Angelrute, Katapult, Schlagbaum und unser Unterarm nutzen die Wegübersetzung: Kurze Bewegung mit viel Kraft erzeugt weite, schnelle Bewegung am Ende.'
  },
  {
    q: 'Jemand behauptet, mit einer Getriebe-/Rollenmaschine aus 10 N · 0,1 m (= 1 J Arbeit) links ein 100-N-Gewicht um volle 1,0 m (= 100 J Arbeit) rechts anzuheben. Warum ist das unmöglich?',
    options: [
      'Es widerspricht Energieerhaltung und Goldener Regel: Aus 1 J werden nie 100 J.',
      'Es klappt nur dann, wenn die Seile aus dünnem Nylon statt aus Stahl bestehen.',
      'Es funktioniert nur auf der Erde, aber nicht in einem Raumschiff.',
      'Man muss dafür zuerst den Luftdruck im Raum auf das Doppelte erhöhen.'
    ],
    correct: 0,
    hint: 'Energie kann weder aus dem Nichts erzeugt noch vernichtet werden – höchstens umgewandelt!',
    explanation: 'Keine Kombination aus Hebeln, Rollen oder Getrieben kann die hineingesteckte Arbeit W vergrößern. Mehr Kraft bedeutet zwingend kürzeren Hubweg.'
  },
  {
    q: 'Welche Zusammenfassung der Kernideen von Welt 4 (Kräfte II) ist durchweg KORREKT?',
    options: [
      'Kräftegleichgewicht heißt F_res = 0 N; Reibung folgt F_R = μ · F_N; einfache Maschinen wandeln Kraft und Weg bei gleicher Arbeit W = F · s um.',
      'Bei konstantem Tempo gilt F_res > 0 N; Gleitreibung wächst proportional mit der Fläche; feste Rollen halbieren die Zugkraft.',
      'Im Kräfteparallelogramm ist F_res bei 60° größer als die Summe beider Kräfte; lose Rollen sparen mechanische Arbeit ein.',
      'Die mechanische Arbeit W = F · s beträgt auch beim regungslosen Festhalten eines Gewichts ohne Bewegung ein Vielfaches von Joule.'
    ],
    correct: 0,
    hint: 'Prüfe Kräftegleichgewicht, Reibungsgesetz und Goldene Regel / Arbeit!',
    explanation: 'Geschafft – alle 400 Fragen across aller 4 Welten sind vollständig und längen-ausbalanciert!'
  }
];