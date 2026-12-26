// js/mathe14V34.js
// QuestAcademy v3.4 – Mathe-Etappe 1: Vollständiger Aufgaben-Ausbau für Mathematik Klasse 1 bis 4
// Längen-ausbalancierte Verständnis-, Geometrie-, Größen- und Kopfrechenaufgaben für alle 16 Welten (ma_1_1..ma_4_4)

import { makeQ, pick, randInt, fmtDE, assembleHybridDeck } from './questionEngineV3.js';

/* ============================================================================
   MATHEMATIK KLASSE 1 (ma_1_1 bis ma_1_4)
   ============================================================================ */

// ---------------- WELT 1.1: ZAHLENRAUM BIS 20 ----------------
const MA_1_1_STATICS = [
  makeQ('🔢 Welche Zahl liegt auf dem Zahlenstrahl genau in der Mitte zwischen 8 und 10?',
    '🔢 Die Zahl 9', ['🔢 Die Zahl 7', '🔢 Die Zahl 11', '🔢 Die Zahl 6'],
    'Zähle von der 8 genau einen Schritt weiter!', 'Zwischen 8 und 10 steht auf dem Zahlenstrahl genau die 9.'),
  makeQ('🖐️ Wie viele einzelne Einer stecken immer in einem vollen Zehnerbündel?',
    '🖐️ Genau 10 Einer', ['🖐️ Nur 5 Einer', '🖐️ Genau 12 Einer', '🖐️ Genau 20 Einer'],
    'Denke an alle Finger deiner beiden Hände zusammen!', '1 Zehner besteht immer genau aus 10 Einern.'),
  makeQ('❤️ Warum nennt man Zahlenpaare wie 7 und 3 oder 6 und 4 „verliebte Zahlen“?',
    '❤️ Weil sie zusammen immer genau 10 ergeben', ['❤️ Weil sie zusammen immer genau 20 ergeben', '❤️ Weil beide Zahlen immer gleich groß sind', '❤️ Weil man sie voneinander abziehen muss'],
    'Rechne 7 + 3 und 6 + 4 nach!', 'Alle Zahlenpaare, die zusammen 10 ergeben, heißen verliebte Zahlen.'),
  makeQ('🐊 Was bedeutet das Zeichen „>“ zwischen zwei Zahlen wie in 15 > 9?',
    '🐊 15 ist größer als 9', ['🐊 15 ist kleiner als 9', '🐊 15 ist genauso groß wie 9', '🐊 15 plus 9 ergibt 20'],
    'Merke: Das offene Krokodilmaul zeigt immer zur größeren Zahl!', '15 > 9 liest man: „15 ist größer als 9“.'),
  makeQ('🐊 Was bedeutet das Zeichen „<“ zwischen zwei Zahlen wie in 6 < 11?',
    '🐊 6 ist kleiner als 11', ['🐊 6 ist größer als 11', '🐊 6 ist genauso groß wie 11', '🐊 11 minus 6 ist 11'],
    'Die Spitze zeigt zur kleineren Zahl, das offene Maul zur 11!', '6 < 11 liest man: „6 ist kleiner als 11“.'),
  makeQ('🎲 Welche dieser Zahlen bis 20 ist eine GERADE Zahl (lässt sich gerecht auf 2 Kinder aufteilen)?',
    '🎲 Die Zahl 14 (7 + 7)', ['🎲 Die Zahl 13', '🎲 Die Zahl 15', '🎲 Die Zahl 19'],
    'Gerade Zahlen enden auf 0, 2, 4, 6 oder 8!', '14 lässt sich in zwei gleiche Hälften (7 und 7) teilen und ist gerade.'),
  makeQ('📊 Auf dem Zwanzigerfeld ist die obere 10er-Reihe ganz voll und unten liegen 4 Plättchen. Wie heißt die Zahl?',
    '📊 Die Zahl 14 (1 Zehner und 4 Einer)', ['📊 Die Zahl 41 (4 Zehner und 1 Einer)', '📊 Die Zahl 6 (10 minus 4)', '📊 Die Zahl 16 (1 Zehner und 6 Einer)'],
    'Obere volle Reihe = 10, dazu kommen unten noch 4!', '10 Plättchen oben + 4 Plättchen unten = 14.'),
  makeQ('🏅 Beim Wettlauf kommt Mia direkt HINTER dem 3. Platz ins Ziel. Welchen Platz belegt Mia?',
    '🏅 Den 4. Platz (Vierte)', ['🏅 Den 2. Platz (Zweite)', '🏅 Den 1. Platz (Erste)', '🏅 Den 5. Platz (Fünfte)'],
    'Ordnungszahlen zählen die Reihenfolge: 1., 2., 3. und danach ...?', 'Direkt hinter dem 3. Platz folgt der 4. Platz.')
];

const MA_1_1_GENS = [
  (rng, idx) => {
    const n = (idx % 19) + 1;
    const mode = idx % 3;
    if (mode === 0) {
      return makeQ(
        `🔢 Zahlenstrahl (${idx}): Wie heißt der NACHFOLGER der Zahl ${n}?`,
        `Die Zahl ${n + 1}`, [`Die Zahl ${n - 1}`, `Die Zahl ${n + 2}`, `Die Zahl ${Math.max(0, n - 2)}`],
        'Der Nachfolger steht beim Vorwärtszählen direkt dahinter (+ 1)!',
        `Direkt nach ${n} folgt ${n} + 1 = ${n + 1}.`
      );
    }
    if (mode === 1) {
      return makeQ(
        `🔢 Zahlenstrahl (${idx}): Wie heißt der VORGÄNGER der Zahl ${n}?`,
        `Die Zahl ${n - 1}`, [`Die Zahl ${n + 1}`, `Die Zahl ${n + 2}`, `Die Zahl ${n + 3}`],
        'Der Vorgänger steht beim Zählen direkt davor (− 1)!',
        `Direkt vor ${n} steht ${n} − 1 = ${n - 1}.`
      );
    }
    const left = Math.max(0, n - 1);
    const right = left + 2;
    return makeQ(
      `🔢 Nachbarzahlen (${idx}): Welche Zahl steht genau zwischen ${left} und ${right}?`,
      `Die Zahl ${left + 1}`, [`Die Zahl ${right + 1}`, `Die Zahl ${Math.max(0, left - 1)}`, `Die Zahl ${right + 2}`],
      `Zähle von ${left} einen Schritt vorwärts!`,
      `Zwischen ${left} und ${right} liegt genau die Zahl ${left + 1}.`
    );
  },
  (rng, idx) => {
    const a = (idx % 9) + 1;
    const b = 10 - a;
    const variant = Math.floor(idx / 9) % 3;
    if (variant === 0) {
      return makeQ(
        `❤️ Verliebte Zahlen (${idx}): Welche Zahl fehlt bis zur 10 in ${a} + ___ = 10?`,
        `${b}`, [`${b + 1}`, `${Math.max(1, b - 1)}`, `${10 + a}`],
        `Klappe ${a} Finger auf – wie viele von deinen 10 Fingern bleiben noch eingeklappt?`,
        `${a} + ${b} = 10, also ist ${b} die verliebte Partnerzahl zu ${a}.`
      );
    }
    const whole = (idx % 8) + 12; // 12..19
    const part1 = (idx % 5) + 5;  // 5..9
    const part2 = whole - part1;
    return makeQ(
      `🧩 Zahlzerlegung (${idx}): Du zerlegst die Zahl ${whole} in ${part1} und ___?`,
      `${part2}`, [`${part2 + 1}`, `${Math.max(1, part2 - 1)}`, `${part2 + 2}`],
      `Überlege: ${part1} plus wie viel ergibt zusammen ${whole}?`,
      `${part1} + ${part2} = ${whole}.`
    );
  },
  (rng, idx) => {
    const z = idx % 2 === 0 ? 1 : 0;
    const e = (idx % 9) + 1;
    const num = z * 10 + e;
    if (z === 1) {
      return makeQ(
        `📦 Bündeln bis 20 (${idx}): Du hast 1 volles Zehnerbündel und ${e} einzelne Perlen. Wie viele Perlen sind es zusammen?`,
        `${num} Perlen`, [`${e * 10 + 1} Perlen`, `${1 + e} Perlen`, `${20 - e} Perlen`],
        `1 Zehnerbündel sind 10 Perlen – rechne 10 + ${e}!`,
        `1 Zehner (10) und ${e} Einer ergeben zusammen ${num} Perlen.`
      );
    }
    const n1 = (idx % 14) + 4;
    const n2 = n1 + ((idx % 4) + 2);
    return makeQ(
      `🐊 Zahlen vergleichen (${idx}): Welches Zeichen gehört zwischen ${n1} ___ ${n2}?`,
      `${n1} < ${n2} (${n1} ist kleiner als ${n2})`,
      [`${n1} > ${n2} (${n1} ist größer als ${n2})`, `${n1} = ${n2} (beide sind gleich groß)`, `Man kann die Zahlen nicht vergleichen`],
      'Das Krokodilmaul öffnet sich immer zur größeren der beiden Zahlen!',
      `Da ${n1} vor ${n2} kommt, gilt ${n1} < ${n2}.`
    );
  }
];

// ---------------- WELT 1.2: PLUS & MINUS BIS 20 ----------------
const MA_1_2_STATICS = [
  makeQ('➕ Warum haben die Tauschaufgaben 3 + 12 und 12 + 3 genau dasselbe Ergebnis – und welche rechnet sich schneller?',
    '➕ Beim Plusrechnen darf man tauschen; von der größeren Zahl 12 drei weiterzuzählen geht viel schneller (15)!',
    ['➕ Beim Tauschen wird das Ergebnis um 3 größer; beide Aufgaben ergeben 18',
     '➕ Man darf Zahlen nur bei Minusaufgaben vertauschen, bei Plusaufgaben nie',
     '➕ 3 + 12 ergibt 14, aber 12 + 3 ergibt 15'],
    'Lege 3 rote und 12 blaue Plättchen auf den Tisch: Egal was du zuerst zählst, es bleiben 15!',
    'Bei der Addition gilt das Vertauschungsgesetz: Starte im Kopf geschickt bei der größeren Zahl (12 + 3 = 15).'),
  makeQ('🔄 Welche Plusaufgabe hilft dir als „Umkehraufgabe“, um 15 − 8 = 7 sofort zu überprüfen?',
    '🔄 Die Umkehraufgabe 7 + 8 = 15', ['🔄 Die Aufgabe 15 + 8 = 23', '🔄 Die Aufgabe 8 − 7 = 1', '🔄 Die Aufgabe 15 − 5 = 10'],
    'Was du weggenommen hast (− 8), legst du zur Probe wieder dazu (+ 8)!',
    'Addition und Subtraktion kehren einander um: Aus 15 − 8 = 7 folgt zur Kontrolle 7 + 8 = 15.'),
  makeQ('🪜 Wie rechnet man 8 + 6 „Schritt für Schritt über den Zehner“?',
    '🪜 Erst 8 + 2 = 10 bis zum vollen Zehner, dann noch 10 + 4 = 14',
    ['🪜 Erst 8 + 6 = 12, weil man den Zehner einfach überspringt',
     '🪜 Erst 8 − 2 = 6 und danach 6 + 6 = 12',
     '🪜 Man rechnet 10 + 8 + 6 = 24'],
    'Zerlege die 6 passend in 2 (verliebte Zahl zur 8!) und 4!',
    'Zehnerübergang in zwei leichten Schritten: 8 + 2 = 10 und 10 + 4 = 14.'),
  makeQ('🧱 Wie berechnet man in einer „Rechenmauer“ den oberen Deckstein, der auf den beiden unteren Steinen 6 und 8 liegt?',
    '🧱 Man rechnet beide unteren Nachbarsteine zusammen: 6 + 8 = 14',
    ['🧱 Man zieht den kleineren vom größeren Stein ab: 8 − 6 = 2',
     '🧱 Man verdoppelt immer nur den linken Stein: 6 + 6 = 12',
     '🧱 Man schreibt immer die Zahl 20 in den obersten Stein'],
    'In jeder Rechenmauer ist ein Stein die Summe der beiden Steine direkt darunter!',
    'Grundregel der Rechenmauer: Linker Unterstein + rechter Unterstein = Stein direkt darüber (6 + 8 = 14).'),
  makeQ('👯 Eine „Nachbaraufgabe“ nutzen: Du weißt auswendig, dass 7 + 7 = 14 (Verdoppeln!) ist. Was ergibt dann 7 + 8?',
    '👯 Genau 1 mehr, also 15', ['👯 Genau 1 weniger, also 13', '👯 Genau 2 mehr, also 16', '👯 Ebenfalls 14'],
    '8 ist um 1 größer als 7 – also wächst auch die Summe um 1!',
    'Verdopplungsaufgaben sind tolle Anker: 7 + 7 = 14, daher ist 7 + 8 = 14 + 1 = 15.'),
  makeQ('🧒🍎 Rechengeschichte: Auf dem Teller liegen 12 Apfelstücke. 0 Stücke werden gegessen. Wie viele liegen noch da?',
    '🍎 Weiterhin genau 12 Apfelstücke', ['🍎 Es liegen 0 Apfelstücke da', '🍎 Es liegen 13 Apfelstücke da', '🍎 Es liegen 10 Apfelstücke da'],
    'Plus 0 oder Minus 0 verändert die Anzahl nicht!', '12 − 0 = 12: Wenn nichts weggenommen wird, bleibt alles erhalten.'),
  makeQ('🔟 Wie hilft dir die „kleine Aufgabe“ 4 + 5 = 9 bei der „großen Zwanziger-Aufgabe“ 14 + 5?',
    '🔟 Die Einer bleiben gleich (4 + 5 = 9), es kommt nur der 1 Zehner davor: 19!',
    ['🔟 Das Ergebnis bleibt ebenfalls 9 ohne Zehner',
     '🔟 Man muss beide Ergebnisse malnehmen und erhält 20',
     '🔟 Die kleine Aufgabe hilft nur beim Minusrechnen'],
    'Decke den Zehner bei 14 kurz zu: 4 + 5 = 9, Zehner wieder aufdecken → 19!',
    'Analogieaufgaben (Zwergen- und Riesenaufgaben): 4 + 5 = 9  ⇒  14 + 5 = 19 und 19 − 5 = 14.'),
  makeQ('⚖️ Was steht auf beiden Seiten des Gleichheitszeichens in 9 + 3 = 10 + 2?',
    '⚖️ Auf beiden Seiten steht derselbe Wert 12 – das Gleichheitszeichen bedeutet „ist gleich viel wie“',
    ['⚖️ Das ist falsch, weil rechts hinter „=“ immer nur eine einzelne Zahl stehen darf',
     '⚖️ Die linke Seite ergibt 13 und die rechte Seite ergibt 12',
     '⚖️ Man muss alle vier Zahlen zusammenzählen und erhält 24'],
    'Stell dir „=“ wie eine Balkenwaage im Gleichgewicht vor: Links 12 und rechts 12!',
    '9 + 3 = 12 und 10 + 2 = 12 – beide Terme haben denselben Wert, die Gleichung stimmt.')
];

const MA_1_2_GENS = [
  (rng, idx) => {
    const pairs = [
      [6, 5], [7, 4], [7, 5], [7, 6], [8, 3], [8, 4], [8, 5], [8, 6], [8, 7],
      [9, 2], [9, 3], [9, 4], [9, 5], [9, 6], [9, 7], [9, 8], [6, 7], [5, 8]
    ];
    const [a, b] = pairs[idx % pairs.length];
    const s = a + b;
    const toTen = 10 - a;
    return makeQ(
      `➕ Zehnerübergang (${idx}): Rechne schrittweise über die 10: ${a} + ${b} = ?`,
      `${s}`, [`${s + 1}`, `${s - 1}`, `${s + 2}`],
      `Erst ${a} + ${toTen} = 10, dann noch 10 + ${b - toTen}!`,
      `${a} + ${toTen} = 10 und 10 + ${b - toTen} = ${s}.`
    );
  },
  (rng, idx) => {
    const minuends = [11, 12, 13, 14, 15, 16, 17, 18, 19, 20];
    const m = minuends[idx % minuends.length];
    const sub = ((idx * 3) % 8) + 2; // 2..9
    const safeSub = Math.min(m - 2, sub);
    const diff = m - safeSub;
    return makeQ(
      `➖ Minus bis 20 (${idx}): Berechne ${m} − ${safeSub} = ?`,
      `${diff}`, [`${diff + 1}`, `${Math.max(0, diff - 1)}`, `${diff + 2}`],
      `Kontrolliere mit der Umkehraufgabe: ___ + ${safeSub} = ${m}!`,
      `${m} − ${safeSub} = ${diff}, denn ${diff} + ${safeSub} = ${m}.`
    );
  },
  (rng, idx) => {
    const mode = idx % 3;
    if (mode === 0) {
      // Rechenmauer mit 3 Basissteinen bis Summe 20
      const x = (idx % 4) + 1;       // 1..4
      const y = ((idx + 1) % 4) + 2; // 2..5
      const z = ((idx + 2) % 4) + 1; // 1..4
      const leftMid = x + y;
      const rightMid = y + z;
      const top = leftMid + rightMid;
      return makeQ(
        `🧱 Rechenmauer (${idx}): Unten liegen nebeneinander [${x}] [${y}] [${z}]. In der Mitte stehen [${leftMid}] und [${rightMid}]. Welche Zahl gehört ganz oben in den Spitzenstein?`,
        `${top}`, [`${top - 1}`, `${top + 2}`, `${x + y + z}`],
        `Addiere die beiden mittleren Steine: ${leftMid} + ${rightMid}!`,
        `Spitzenstein = ${leftMid} + ${rightMid} = ${top}.`
      );
    }
    if (mode === 1) {
      const n = (idx % 10) + 1;
      const askDouble = Math.floor(idx / 3) % 2 === 0;
      return askDouble
        ? makeQ(`👯 Verdoppeln (${idx}): Was ist das Doppelte von ${n} (also ${n} + ${n})?`, `${2 * n}`, [`${2 * n + 1}`, `${Math.max(0, 2 * n - 2)}`, `${n + 2}`], `Rechne ${n} plus ${n}!`, `Das Doppelte von ${n} ist ${n} + ${n} = ${2 * n}.`)
        : makeQ(`✂️ Halbieren (${idx}): Was ist genau die Hälfte von ${2 * n}?`, `${n}`, [`${n + 1}`, `${Math.max(0, n - 1)}`, `${2 * n - 1}`], `Welche gleiche Zahl ergibt zweimal zusammengerechnet ${2 * n}?`, `Die Hälfte von ${2 * n} ist ${n}, denn ${n} + ${n} = ${2 * n}.`);
    }
    // Rechengeschichte im Bus / auf der Wiese
    const start = (idx % 8) + 7; // 7..14
    const getIn = (idx % 5) + 2; // 2..6
    const getOut = (idx % 4) + 1; // 1..4
    const end = start + getIn - getOut;
    return makeQ(
      `🚌 Rechengeschichte (${idx}): Im Schulbus sitzen ${start} Kinder. An der Haltestelle steigen ${getIn} Kinder ein und ${getOut} Kinder aus. Wie viele Kinder sitzen danach im Bus?`,
      `${end} Kinder`, [`${end + 2} Kinder`, `${Math.max(1, end - 1)} Kinder`, `${start + getIn + getOut} Kinder`],
      `Rechne zuerst ${start} + ${getIn} = ${start + getIn} und ziehe dann ${getOut} ab!`,
      `${start} + ${getIn} − ${getOut} = ${end} Kinder.`
    );
  }
];

// ---------------- WELT 1.3: FORMEN & LAGE ----------------
const MA_1_3_STATICS = [
  makeQ('🔺 Welche ebene Grundform hat genau 3 Ecken und 3 gerade Seiten?',
    '🔺 Das Dreieck', ['⭕ Der Kreis', '🟥 Das Quadrat', '🟦 Das Rechteck'],
    'Der Name verrät dir sofort die Anzahl der Ecken!', 'Ein Dreieck wird von 3 geraden Seiten begrenzt und hat 3 Ecken.'),
  makeQ('🟥 Worin unterscheidet sich ein Quadrat von einem allgemeinen langen Rechteck?',
    '🟥 Beim Quadrat sind alle 4 Seiten exakt gleich lang',
    ['🟥 Ein Quadrat hat 5 Ecken, ein Rechteck hat nur 4 Ecken',
     '🟥 Ein Quadrat ist rund wie eine Münze ohne jede Ecke',
     '🟥 Ein Rechteck ist ein dicker Körper wie ein Fußball'],
    'Vergleiche ein quadratisches Faltblatt mit einem länglichen Zeichenblock!',
    'Sowohl Quadrat als auch Rechteck haben 4 rechte Ecken; beim Quadrat sind zusätzlich alle 4 Seiten gleich lang.'),
  makeQ('⭕ Welche flache Grundform hat gar keine Ecken und wird von einer einzigen runden Linie begrenzt?',
    '⭕ Der Kreis', ['🔺 Das Dreieck', '🟥 Das Quadrat', '🟦 Das Rechteck'],
    'Denke an den Umriss einer Münze oder eines Tellers von oben!', 'Ein Kreis ist eine flache, runde Figur ohne Ecken.'),
  makeQ('⚽ Worin besteht der Unterschied zwischen einem „Kreis“ und einer „Kugel“?',
    '⚽ Der Kreis ist flach (wie ein Blatt), die Kugel ist ein räumlicher Körper (wie ein Ball)',
    ['⚽ Kreis und Kugel sind exakt dasselbe Wort für ein Viereck',
     '⚽ Die Kugel ist flach auf dem Papier und der Kreis rollt über den Hof',
     '⚽ Eine Kugel hat 6 flache Seiten wie ein Spielwürfel'],
    'Einen Kreis malst du flach aufs Blatt – eine Kugel kannst du rundherum mit beiden Händen greifen!',
    'Kreis, Dreieck, Quadrat und Rechteck sind flache Formen; Kugel, Würfel und Quader sind räumliche Körper.'),
  makeQ('🎲 Wie viele gleich große quadratische Flächen besitzt ein normaler Spielwürfel?',
    '🎲 Genau 6 quadratische Flächen', ['🎲 Nur 4 quadratische Flächen', '🎲 Genau 8 quadratische Flächen', '🎲 Genau 10 quadratische Flächen'],
    'Denke an die Augenzahlen auf einem Spielwürfel: Von 1 bis ...?', 'Ein Würfel wird von genau 6 gleich großen Quadraten begrenzt.'),
  makeQ('📦 Welche Form haben die Seitenflächen eines Quaders (z. B. eines Schuhkartons oder Ziegelsteins)?',
    '📦 Es sind 6 Rechtecke (gegenüberliegende Flächen sind jeweils gleich groß)',
    ['📦 Es sind lauter runde Kreise ohne Kanten',
     '📦 Es sind nur 3 Dreiecke wie bei einem Zelt',
     '📦 Ein Quader hat überhaupt keine flachen Seiten'],
    'Schau dir eine Müslischachtel oder ein dickes Buch von allen Seiten an!', 'Ein Quader hat 6 rechteckige Begrenzungsflächen, 8 Ecken und 12 Kanten.'),
  makeQ('🪞 Du hältst einen kleinen Spiegel an die Faltlinie eines halben gemalten Herzens. Was siehst du mit dem Spiegelbild zusammen?',
    '🪞 Ein ganzes, symmetrisches Herz (linke und rechte Hälfte passen zusammen)',
    ['🪞 Einen eckigen Würfel mit acht spitzen Kanten',
     '🪞 Das halbe Herz verschwindet durch den Spiegel komplett',
     '🪞 Drei kleine Dreiecke hintereinander'],
    'Spiegelbilder ergänzen eine halbe symmetrische Figur zur ganzen Figur!', 'Spiegelt man ein halbes Herz oder einen halben Schmetterling an der Mittellinie, entsteht die vollständige symmetrische Form.'),
  makeQ('🧭 Auf deinem Tisch liegt das Matheheft in der Mitte. Links daneben liegt der Stift, rechts daneben der Radiergummi. Wo liegt das Heft?',
    '🧭 Genau ZWISCHEN dem Stift und dem Radiergummi',
    ['🧭 UNTER dem Fußboden des Klassenzimmers',
     '🧭 Rechts neben dem Radiergummi ganz außen',
     '🧭 Links neben dem Stift ganz am Rand'],
    'Links = Stift, Mitte = Heft, Rechts = Radiergummi!', 'Lagebegriffe wie links, rechts, oben, unten und zwischen beschreiben den genauen Platz im Raum.')
];

const MA_1_3_GENS = [
  (rng, idx) => {
    const patterns = [
      { seq: '🔺 🔵 🔺 🔵 🔺', next: '🔵', w1: '🔺', w2: '🟩', w3: '⭐' },
      { seq: '🟥 🟥 🟡 🟥 🟥', next: '🟡', w1: '🟥', w2: '🔵', w3: '🔺' },
      { seq: '🔵 🟢 🟡 🔵 🟢', next: '🟡', w1: '🔵', w2: '🟢', w3: '🟥' },
      { seq: '⭐ 🌙 🌙 ⭐ 🌙', next: '🌙', w1: '⭐', w2: '☀️', w3: '🔺' },
      { seq: '🔺 🟥 🟥 🔺 🟥', next: '🟥', w1: '🔺', w2: '🔵', w3: '🟡' },
      { seq: '🟢 🔵 🔵 🟢 🔵', next: '🔵', w1: '🟢', w2: '🟥', w3: '⭐' },
      { seq: '🟡 🔺 🟦 🟡 🔺', next: '🟦', w1: '🟡', w2: '🔺', w3: '🟢' }
    ];
    const p = patterns[idx % patterns.length];
    return makeQ(
      `🎨 Muster fortsetzen (${idx}): Welches Zeichen kommt in der Reihe „${p.seq} ___“ als Nächstes?`,
      p.next, [p.w1, p.w2, p.w3],
      'Sprich die Formen der Reihe nach leise mit und höre auf den Rhythmus!',
      `Im regelmäßigen Muster folgt an der nächsten Stelle ${p.next}.`
    );
  },
  (rng, idx) => {
    const objects = [
      { item: '📦 ein geschlossener Schuhkarton oder ein dickes Buch', body: '📦 Quader', w1: '⚽ Kugel', w2: '🎲 Würfel mit 6 Quadraten', w3: '⭕ Flacher Kreis' },
      { item: '⚽ ein Fußball oder eine glatte Glasmurmel', body: '⚽ Kugel', w1: '📦 Quader', w2: '🎲 Würfel', w3: '🔺 Flaches Dreieck' },
      { item: '🎲 ein klassischer Spielwürfel mit den Augen 1 bis 6', body: '🎲 Würfel', w1: '⚽ Kugel', w2: '🥫 Dose (Zylinder)', w3: '⭕ Flacher Kreis' },
      { item: '🧱 ein länglicher roter Ziegelstein auf der Baustelle', body: '📦 Quader', w1: '⚽ Kugel', w2: '🎲 Würfel', w3: '🔺 Dreieck' },
      { item: '🍊 eine kugelrunde Apfelsine oder ein Tischtennisball', body: '⚽ Kugel', w1: '📦 Quader', w2: '🎲 Würfel', w3: '🟥 Flaches Quadrat' },
      { item: '🥫 eine geschlossene Konservendose (oben und unten ein Kreis, rollt zur Seite)', body: '🥫 Walze / Zylinder', w1: '🎲 Würfel', w2: '📦 Quader mit 8 Ecken', w3: '🔺 Dreieck' }
    ];
    const o = objects[idx % objects.length];
    return makeQ(
      `🔍 Körper im Alltag (${idx}): Zu welcher Körperform passt „${o.item}“?`,
      o.body, [o.w1, o.w2, o.w3],
      'Prüfe, ob der Gegenstand Ecken und Kanten hat oder rund rollt!',
      `Dieser Alltagsgegenstand hat die Form: ${o.body}.`
    );
  },
  (rng, idx) => {
    const shelf = [
      { q: 'Im Regal steht OBEN der Teddy, IN DER MITTE das Buch und UNTEN der Ball. Was steht direkt ÜBER dem Buch?', a: '🧸 Der Teddy oben im Regal', w1: '⚽ Der Ball ganz unten', w2: '📚 Ein zweites Buch unter dem Ball', w3: '🚫 Über dem Buch ist nichts' },
      { q: 'Drei Kinder stehen nebeneinander (von dir aus gesehen): LINKS steht Leo, IN DER MITTE steht Mia, RECHTS steht Tim. Wer steht RECHTS neben Mia?', a: '👦 Tim steht rechts neben Mia', w1: '👦 Leo steht rechts neben Mia', w2: '👧 Mia steht rechts neben sich selbst', w3: '🚫 Rechts neben Mia steht niemand' },
      { q: 'Du legst aus Zündhölzern ein einzelnes Dreieck und daneben getrennt ein einzelnes Quadrat. Wie viele Hölzchen brauchst du zusammen?', a: '🪵 7 Hölzchen (3 fürs Dreieck + 4 fürs Quadrat)', w1: '🪵 6 Hölzchen (3 + 3)', w2: '🪵 8 Hölzchen (4 + 4)', w3: '🪵 5 Hölzchen (2 + 3)' },
      { q: 'Aus wie vielen kleinen Dreiecken kannst du ein Quadrat zusammenlegen, wenn du das Quadrat einmal schräg von Ecke zu Ecke durchschneidest?', a: '🔺 Aus 2 gleich großen Dreiecken', w1: '🔺 Aus 5 verschiedenen Kreisen', w2: '🔺 Aus 1 einzelnen Dreieck ohne Schnitt', w3: '🔺 Ein Quadrat lässt sich nie teilen' }
    ];
    const s = shelf[idx % shelf.length];
    return makeQ(`🧭 Raum & Formen (${idx}): ${s.q}`, s.a, [s.w1, s.w2, s.w3], 'Stell dir das Bild genau vor: oben/unten, links/rechts und die Anzahl der Ecken!', s.a);
  }
];

// ---------------- WELT 1.4: GELD, ZEIT & WÜRFELGLÜCK ----------------
const MA_1_4_STATICS = [
  makeQ('🪙 Welche Euro-Münzen und Euro-Scheine bis 20 € gibt es in echt?',
    '💶 Münzen: 1 € und 2 € • Scheine: 5 €, 10 € und 20 €',
    ['💶 Es gibt eine 3-€-Münze, eine 4-€-Münze und einen 15-€-Schein',
     '💶 Es gibt nur 1-€-Scheine und 10-€-Münzen im Portemonnaie',
     '💶 Es gibt eine 7-€-Münze und einen 12-€-Schein'],
    'Überlege, mit welchen echten Münzen und Scheinen du beim Bäcker bezahlen kannst!',
    'Im Euro-Bargeld gibt es 1-€- und 2-€-Münzen sowie bis 20 € die Geldscheine 5 €, 10 € und 20 €.'),
  makeQ('🪙 Wie viele Cent (ct) sind zusammen genau 1 ganzer Euro (1 €)?',
    '🪙 100 Cent = 1 Euro (z. B. zwei 50-Cent-Münzen)',
    ['🪙 Nur 10 Cent = 1 Euro', '🪙 Nur 20 Cent = 1 Euro', '🪙 50 Cent = 1 Euro'],
    'Zwei 50-Cent-Stücke ergeben zusammen 100 Cent!', '1 Euro hat genau 100 Cent (2 · 50 ct = 100 ct = 1 €).'),
  makeQ('🕰️ Wo stehen die beiden Zeiger einer Uhr immer bei einer VOLLEN Stunde (z. B. genau um 9 Uhr)?',
    '🕰️ Der lange Minutenzeiger zeigt ganz nach oben auf die 12, der kurze Stundenzeiger auf die 9',
    ['🕰️ Beide Zeiger liegen bei 9 Uhr genau übereinander auf der 9',
     '🕰️ Der kurze Zeiger zeigt auf die 12 und der lange Zeiger auf die 9',
     '🕰️ Der lange Zeiger zeigt bei vollen Stunden immer nach unten auf die 6'],
    'Merke: Langer Zeiger oben auf der 12 = volle Stunde; der kurze Zeiger verrät, wie viel Uhr es ist!',
    'Bei jeder vollen Stunde steht der lange Minutenzeiger auf der 12 und der kurze Stundenzeiger auf der Stundenzahl.'),
  makeQ('📊 Warum macht man bei einer Strichliste jeden 5. Strich quer durch die 4 vorherigen Striche?',
    '📊 Damit immer übersichtliche 5er-Päckchen entstehen, die man schnell zählen kann',
    ['📊 Weil man nach vier Strichen nicht mehr weiterzählen darf',
     '📊 Weil der fünfte Strich sonst doppelt so viel zählt wie die anderen',
     '📊 Damit man die vier Striche wieder durchstreicht und auf 0 setzt'],
    'In 5er-Schritten (5, 10, 15, 20) zählt man viel schneller als zwanzig einzelne Striche!',
    'Vier senkrechte Striche plus ein Querstrich bilden ein Fünferbündel.'),
  makeQ('🎲 Du würfelst mit einem normalen Spielwürfel (Augen 1 bis 6). Welche Augenzahl ist UNMÖGLICH?',
    '🎲 Die Zahl 0 oder die Zahl 7 (es gibt nur 1, 2, 3, 4, 5 und 6)',
    ['🎲 Die Zahl 6 ist mit einem Würfel unmöglich zu würfeln',
     '🎲 Die Zahl 1 fällt bei einem normalen Würfel niemals',
     '🎲 Ungerade Zahlen wie 3 und 5 gibt es auf dem Würfel nicht'],
    'Schau auf alle 6 Seiten eines Spielwürfels: Kleinste Zahl ist 1, größte Zahl ist 6!',
    'Mit einem einzelnen Standardwürfel sind nur die Augenzahlen 1 bis 6 möglich; 0 oder 7 sind unmöglich.'),
  makeQ('🎲🎲 Du würfelst mit ZWEI normalen Spielwürfeln gleichzeitig und zählst die Augen zusammen. Was ist die kleinste und was die größte mögliche Summe?',
    '🎲 Kleinste Summe: 2 (1 + 1) • Größte Summe: 12 (6 + 6)',
    ['🎲 Kleinste Summe: 0 (0 + 0) • Größte Summe: 20 (10 + 10)',
     '🎲 Kleinste Summe: 1 • Größte Summe: 6 wie bei einem Würfel',
     '🎲 Kleinste Summe: 3 • Größte Summe: 10'],
    'Selbst beim kleinsten Wurf zeigt jeder der beiden Würfel mindestens 1 Auge!',
    'Mit zwei Spielwürfeln liegt die Augensumme immer zwischen 1 + 1 = 2 und 6 + 6 = 12.')
];

const MA_1_4_GENS = [
  (rng, idx) => {
    const bills = [5, 10, 20];
    const paid = bills[idx % bills.length];
    const price = paid === 5 ? ((idx % 4) + 1) : (paid === 10 ? ((idx % 8) + 2) : ((idx % 12) + 6));
    const change = paid - price;
    return makeQ(
      `💶 Einkaufen & Rückgeld (${idx}): Ein Spielzeug kostet ${price} €. Du bezahlst mit einem ${paid}-€-Schein. Wie viel Rückgeld bekommst du?`,
      `${change} €`, [`${change + 1} €`, `${Math.max(0, change - 1)} €`, `${change + 2} €`],
      `Rechne ${paid} € − ${price} € (oder ergänze von ${price} € bis ${paid} €)!`,
      `${paid} € − ${price} € = ${change} € Rückgeld.`
    );
  },
  (rng, idx) => {
    const mode = idx % 2;
    if (mode === 0) {
      const n2 = (idx % 5) + 1; // 1..5 Zwei-Euro-Stücke
      const n1 = ((idx + 1) % 4) + 1; // 1..4 Ein-Euro-Stücke
      const b5 = idx % 3 === 0 ? 1 : 0;
      const sum = b5 * 5 + n2 * 2 + n1;
      const text5 = b5 ? '1 Fünf-Euro-Schein, ' : '';
      return makeQ(
        `🪙 Geldbörse zählen (${idx}): Du hast ${text5}${n2} Zwei-Euro-Münze(n) und ${n1} Ein-Euro-Münze(n). Wie viel Euro sind das zusammen?`,
        `${sum} €`, [`${b5 + n2 + n1} € (nur Stückzahl gezählt!)`, `${sum + 2} €`, `${Math.max(1, sum - 1)} €`],
        `Jede 2-€-Münze ist 2 € wert (${n2} · 2 € = ${n2 * 2} €)!`,
        `${b5 ? '5 € + ' : ''}${n2 * 2} € + ${n1} € = ${sum} €.`
      );
    }
    // Strichliste auswerten
    const packs = (idx % 3) + 1; // 1..3 Fünferpäckchen
    const singles = (idx % 4) + 1; // 1..4 Einzelstriche
    const total = packs * 5 + singles;
    return makeQ(
      `📊 Strichliste lesen (${idx}): Bei der Abstimmung über das Lieblingsobst stehen ${packs} volle Fünferpäckchen und noch ${singles} einzelne Striche. Wie viele Stimmen sind das?`,
      `${total} Stimmen`, [`${packs + singles} Stimmen`, `${total + 5} Stimmen`, `${total - 1} Stimmen`],
      `Jedes Fünferpäckchen zählt 5 Stimmen (${packs} Päckchen = ${packs * 5})!`,
      `${packs * 5} + ${singles} = ${total} Stimmen.`
    );
  },
  (rng, idx) => {
    const startH = (idx % 8) + 7; // 7..14 Uhr
    const dur = (idx % 4) + 1;    // 1..4 Stunden
    const endH = startH + dur;
    return makeQ(
      `🕰️ Volle Stunden (${idx}): Ein Ausflug beginnt um ${startH} Uhr und dauert genau ${dur} Stunde(n). Um wie viel Uhr ist er zu Ende?`,
      `Um ${endH} Uhr`, [`Um ${endH + 1} Uhr`, `Um ${Math.max(1, startH - dur)} Uhr`, `Um ${endH - 1} Uhr`],
      `Zähle auf der Uhr von ${startH} Uhr genau ${dur} Stunde(n) weiter!`,
      `${startH} Uhr + ${dur} Stunde(n) = ${endH} Uhr.`
    );
  }
];

/* ============================================================================
   MATHEMATIK KLASSE 2 (ma_2_1 bis ma_2_4)
   ============================================================================ */

// ---------------- WELT 2.1: ZAHLENRAUM BIS 100 ----------------
const MA_2_1_STATICS = [
  makeQ('💯 Wie verändert sich eine Zahl auf der Hundertertafel (1 bis 100 in 10er-Reihen), wenn du 1 Feld nach UNTEN und 1 Feld nach RECHTS gehst?',
    '💯 Nach unten wird sie um 10 größer, nach rechts noch um 1 größer – zusammen also + 11!',
    ['💯 Nach unten wird sie um 1 größer und nach rechts um 10 größer',
     '💯 Nach unten wird sie um 10 kleiner und nach rechts um 1 kleiner',
     '💯 Auf der Hundertertafel stehen die Zahlen völlig ungeordnet durcheinander'],
    'Jede Zeile der Hundertertafel hat genau 10 Plätze: Unten = + 10, Oben = − 10, Rechts = + 1, Links = − 1!',
    'Ein Schritt nach unten addiert einen Zehner (+ 10), ein Schritt nach rechts einen Einer (+ 1) → zusammen + 11.'),
  makeQ('🔟 Aus wie vielen Zehnerstangen besteht das volle Hunderterfeld – und wie viele Einerwürfel sind das?',
    '🔟 Aus 10 Zehnerstangen (= 100 einzelne Einerwürfel)',
    ['🔟 Aus 100 Zehnerstangen (= 1.000 Einerwürfel)',
     '🔟 Aus 5 Zehnerstangen (= 50 Einerwürfel)',
     '🔟 Aus 20 Zehnerstangen (= 100 Einerwürfel)'],
    'Zähle die Reihen des Hunderterfelds in Zehnerschritten: 10, 20, 30, ..., 100!',
    '1 Hunderter = 10 Zehner = 100 Einer.'),
  makeQ('⚠️ Achtung Zahlendreher beim Sprechen: Wir sagen auf Deutsch „drei-und-siebzig“. Welche Ziffer steht beim Schreiben LINKS (Zehner) und welche RECHTS (Einer)?',
    '✍️ Links die 7 (7 Zehner = 70) und rechts die 3 (3 Einer) → 73',
    ['✍️ Links die 3 und rechts die 7 → 37 (das wäre siebenunddreißig!)',
     '✍️ Man schreibt 703 mit einer Null in der Mitte',
     '✍️ Man zählt 3 + 7 zusammen und schreibt 10'],
    'Im Deutschen spricht man die Einer zuerst („drei-und-siebzig“), schreibt aber immer zuerst die Zehner links!',
    '7 Zehner und 3 Einer schreibt man 73 (siebzig + drei); 37 wäre dagegen siebenunddreißig.'),
  makeQ('🪜 Wie rechnest du 47 + 28 geschickt im Kopf in zwei Schritten?',
    '🪜 Erst die Zehner dazu (47 + 20 = 67), dann die Einer über den Zehner (67 + 8 = 75)',
    ['🪜 Man addiert alle vier Ziffern einzeln: 4 + 7 + 2 + 8 = 21',
     '🪜 Erst 47 + 20 = 67 und danach die 8 abziehen = 59',
     '🪜 Man lässt den Übertrag weg: 40 + 20 = 60 und 7 + 8 = 5, also 65'],
    'Auch der Nachbar-Trick klappt toll: 47 + 30 = 77 und dann 2 wieder abziehen = 75!',
    'Schrittweise addieren: 47 + 20 = 67, dann 67 + 3 = 70 und 70 + 5 = 75.'),
  makeQ('➖ Wie löst du 63 − 25 fehlerfrei mit Zehnerübergang im Kopf?',
    '➖ Erst 20 abziehen (63 − 20 = 43), dann noch 5 abziehen (43 − 3 = 40, 40 − 2 = 38)',
    ['➖ Man dreht unten einfach die Einer um (5 − 3 = 2) und rechnet 60 − 20 + 2 = 42 (häufigster Fehler!)',
     '➖ Man rechnet 63 − 20 = 43 und addiert die 5 wieder dazu = 48',
     '➖ Man zieht nur die Zehner ab und erhält 43'],
    'Vorsicht Klassiker-Falle: Bei 63 − 25 darf man NICHT 5 − 3 rechnen, sondern muss von 43 noch 5 rückwärts über die 40 gehen!',
    '63 − 20 = 43 und 43 − 5 = 38 (Probe mit Umkehraufgabe: 38 + 25 = 63 ✓).'),
  makeQ('🎯 Welche beiden „Nachbarzehner“ rahmen die Zahl 64 auf dem Zahlenstrahl bis 100 direkt ein?',
    '🎯 Links die 60 und rechts die 70',
    ['🎯 Links die 63 und rechts die 65 (das sind die direkten Nachbarzahlen, keine vollen Zehner!)',
     '🎯 Links die 50 und rechts die 80',
     '🎯 Links die 0 und rechts die 100'],
    'Nachbarzehner sind immer glatte Zehnerzahlen mit einer 0 am Ende (10, 20, 30, ..., 90, 100)!',
    'Die Zahl 64 liegt zwischen den beiden vollen Nachbarzehnern 60 und 70.')
];

const MA_2_1_GENS = [
  (rng, idx) => {
    const a = ((idx * 7) % 45) + 18; // 18..62
    const b = ((idx * 5) % 27) + 14; // 14..40
    const isAdd = idx % 2 === 0;
    if (isAdd) {
      const sum = a + b;
      return makeQ(
        `➕ Rechnen bis 100 (${idx}): Berechne ${a} + ${b} = ?`,
        `${sum}`, [`${sum - 10} (Zehnerübergang vergessen!)`, `${sum + 10}`, `${sum + 1}`],
        `Rechne erst ${a} + ${Math.floor(b / 10) * 10} = ${a + Math.floor(b / 10) * 10} und addiere dann noch ${b % 10}!`,
        `${a} + ${b} = ${sum}.`
      );
    }
    const big = Math.max(a, b) + 25; // sicher > sub und <= 100
    const safeBig = Math.min(98, big);
    const sub = Math.min(safeBig - 12, b);
    const diff = safeBig - sub;
    const trapFlip = Math.floor(safeBig / 10 - Math.floor(sub / 10)) * 10 + Math.abs((safeBig % 10) - (sub % 10));
    return makeQ(
      `➖ Minus bis 100 (${idx}): Berechne ${safeBig} − ${sub} = ?`,
      `${diff}`, [`${trapFlip === diff ? diff + 2 : trapFlip}`, `${diff + 10}`, `${diff - 1}`],
      `Ziehe erst ${Math.floor(sub / 10) * 10} ab (= ${safeBig - Math.floor(sub / 10) * 10}) und gehe dann noch ${sub % 10} Schritte zurück!`,
      `${safeBig} − ${sub} = ${diff} (Probe: ${diff} + ${sub} = ${safeBig}).`
    );
  },
  (rng, idx) => {
    const center = ((idx * 9) % 68) + 16; // 16..83, nicht am Rand (wenn Einer != 1 und != 0)
    const safeCenter = (center % 10 === 0) ? center - 2 : (center % 10 === 1 ? center + 2 : center);
    const mode = idx % 3;
    if (mode === 0) {
      return makeQ(
        `💯 Hundertertafel-Ausschnitt (${idx}): Du stehst auf dem Feld ${safeCenter} und gehst 2 Felder nach UNTEN und 1 Feld nach LINKS. Auf welcher Zahl landest du?`,
        `${safeCenter + 19}`, [`${safeCenter + 21}`, `${safeCenter - 19}`, `${safeCenter + 12}`],
        `2 Felder nach unten = + 20 (${safeCenter + 20}), danach 1 Feld nach links = − 1!`,
        `${safeCenter} + 20 − 1 = ${safeCenter + 19}.`
      );
    }
    if (mode === 1) {
      const lowZ = Math.floor(safeCenter / 10) * 10;
      const highZ = lowZ + 10;
      return makeQ(
        `🔟 Ergänzen zum nächsten Zehner (${idx}): Wie viel fehlt von ${safeCenter} bis zum nächsten vollen Zehner (${highZ})?`,
        `${highZ - safeCenter}`, [`${safeCenter - lowZ}`, `${100 - safeCenter}`, `${highZ - safeCenter + 10}`],
        `Schau auf die Einerstelle (${safeCenter % 10}) und ihre verliebte Zahl bis 10!`,
        `${safeCenter} + ${highZ - safeCenter} = ${highZ}.`
      );
    }
    return makeQ(
      `💯 Ergänzen auf 100 (${idx}): Welche Zahl fehlt in ${safeCenter} + ___ = 100?`,
      `${100 - safeCenter}`, [`${110 - safeCenter} (häufiger Zehnerfehler!)`, `${90 - safeCenter}`, `${100 - safeCenter + 1}`],
      `Ergänze erst bis zum nächsten vollen Zehner (${Math.ceil(safeCenter / 10) * 10}) und zähle dann die restlichen Zehner bis 100 dazu!`,
      `100 − ${safeCenter} = ${100 - safeCenter} (denn ${safeCenter} + ${100 - safeCenter} = 100).`
    );
  }
];

// ---------------- WELT 2.2: DAS KLEINE EINMALEINS ----------------
const MA_2_2_STATICS = [
  makeQ('✖️ Welche Plusaufgabe steckt hinter der Malaufgabe 4 · 6 an einem Punktefeld (4 Reihen mit je 6 Punkten)?',
    '✖️ Viermal die 6 addieren: 6 + 6 + 6 + 6 = 24',
    ['✖️ Einfach nur 4 + 6 = 10 zusammenzählen',
     '✖️ Viermal die 4 addieren: 4 + 4 + 4 + 4 = 16',
     '✖️ Von 6 die 4 abziehen: 6 − 4 = 2'],
    'Malrechnen ist die clevere Kurzschreibweise für eine Plusaufgabe mit lauter gleichen Summanden!',
    '4 · 6 bedeutet 6 + 6 + 6 + 6 = 24 (oder als Tauschaufgabe 6 Reihen à 4 Punkte: 6 · 4 = 24).'),
  makeQ('👑 Wie leitest du die schwere Einmaleins-Aufgabe 9 · 7 blitzschnell aus einer leichten „Königsaufgabe“ (10er-Reihe) ab?',
    '👑 Erst 10 · 7 = 70 rechnen und dann einmal die 7 wieder abziehen: 70 − 7 = 63!',
    ['👑 Erst 10 · 7 = 70 rechnen und dann nur 1 abziehen: 70 − 1 = 69',
     '👑 Erst 5 · 7 = 35 rechnen und dann 4 dazuaddieren = 39',
     '👑 Einfach 9 + 7 = 16 rechnen'],
    '9 Siebener sind genau EIN Siebener weniger als 10 Siebener!',
    'Nachbaraufgabe zur Königsaufgabe: 9 · 7 = 10 · 7 − 1 · 7 = 70 − 7 = 63.'),
  makeQ('👑 Wie setzt du 7 · 6 aus zwei leichten Königsaufgaben (5er- und 2er-Aufgabe) zusammen?',
    '👑 5 · 6 = 30 und 2 · 6 = 12, zusammen 30 + 12 = 42',
    ['👑 5 · 6 = 30 und 2 + 6 = 8, zusammen 38',
     '👑 10 · 6 = 60 und 60 − 3 = 57',
     '👑 7 + 6 = 13 und das verdoppeln = 26'],
    'Zerlege 7 Sechser in 5 Sechser plus 2 Sechser!',
    'Mit den Kernaufgaben 5× und 2× klappt jede 7er-Aufgabe sicher: 5 · 6 + 2 · 6 = 30 + 12 = 42.'),
  makeQ('0️⃣1️⃣ Vergleiche die beiden Sonderfälle 8 · 1 und 8 · 0 – was kommt jeweils heraus?',
    '0️⃣1️⃣ 8 · 1 = 8 (bleibt die Zahl selbst) und 8 · 0 = 0 (nullmal etwas ist immer 0!)',
    ['0️⃣1️⃣ Beide Aufgaben ergeben 8, weil die 0 beim Malnehmen nichts ändert',
     '0️⃣1️⃣ 8 · 1 = 9 und 8 · 0 = 8',
     '0️⃣1️⃣ 8 · 1 = 1 und 8 · 0 = 80'],
    'Acht Teller mit je 1 Keks = 8 Kekse; acht komplett leere Teller mit je 0 Keksen = 0 Kekse!',
    'Mal 1 verändert eine Zahl nicht (a · 1 = a); Mal 0 ergibt für jede Zahl immer 0 (a · 0 = 0).'),
  makeQ('➗ Warum gehören 7 · 8 = 56, 8 · 7 = 56, 56 : 8 = 7 und 56 : 7 = 8 als eine „Aufgabenfamilie“ zusammen?',
    '➗ Weil das Teilen (Division) genau die Umkehrung des Malnehmens (Multiplikation) mit denselben drei Zahlen ist',
    ['➗ Weil bei allen vier Aufgaben die Zahl 56 als Ergebnis rechts hinter dem Gleichheitszeichen steht',
     '➗ Weil man beim Teilen ebenfalls 56 : 8 = 8 : 56 beliebig vertauschen darf',
     '➗ Weil 7 + 8 ebenfalls 56 ergibt'],
    'Vorsicht: Bei Mal darf man tauschen (7 · 8 = 8 · 7), bei Geteilt aber NICHT (56 : 8 = 7, nicht 8 : 56)!',
    'Jedes Punktefeld liefert zwei Malaufgaben (Tauschaufgaben) und zwei passende Geteiltaufgaben (Umkehraufgaben).'),
  makeQ('🟦 Warum heißen Zahlen wie 16 (= 4 · 4), 25 (= 5 · 5) oder 36 (= 6 · 6) „Quadratzahlen“?',
    '🟦 Weil ihr Punktefeld genauso viele Reihen wie Punkte pro Reihe hat und dadurch ein exaktes Quadrat bildet!',
    ['🟦 Weil sie alle genau vier Ziffern haben',
     '🟦 Weil man sie nur durch die Zahl 4 ohne Rest teilen kann',
     '🟦 Weil ihr Ergebnis auf der Hundertertafel immer ganz rechts steht'],
    'Lege 5 Reihen mit je 5 Plättchen: Länge und Breite sind gleich groß – ein perfektes Quadrat!',
    'Multipliziert man eine Zahl mit sich selbst (1·1, 2·2, ..., 10·10), entsteht auf dem Hunderterfeld ein Quadrat.')
];

const MA_2_2_GENS = [
  (rng, idx) => {
    const a = (idx % 8) + 2;          // 2..9
    const b = ((idx * 3) % 8) + 2;    // 2..9
    const p = a * b;
    return makeQ(
      `✖️ Einmaleins-Training (${idx}): Berechne ${a} · ${b} = ?`,
      `${p}`, [`${p + a}`, `${p - b}`, `${a + b}`],
      `Nutze die Tauschaufgabe ${b} · ${a} oder leite aus 5 · ${b} = ${5 * b} bzw. 10 · ${b} = ${10 * b} ab!`,
      `${a} · ${b} = ${p}.`
    );
  },
  (rng, idx) => {
    const divisor = (idx % 8) + 2;       // 2..9
    const quotient = ((idx * 5) % 8) + 2; // 2..9
    const dividend = divisor * quotient;
    const isStory = idx % 2 === 0;
    if (isStory) {
      return makeQ(
        `🍪 Gerecht verteilen (${idx}): ${dividend} Murmeln werden gleichmäßig an ${divisor} Kinder verteilt. Wie viele Murmeln erhält jedes Kind (${dividend} : ${divisor})?`,
        `${quotient} Murmeln`, [`${quotient + 1} Murmeln`, `${Math.max(1, quotient - 1)} Murmeln`, `${dividend - divisor} Murmeln`],
        `Denke an die Umkehraufgabe aus der ${divisor}er-Reihe: ___ · ${divisor} = ${dividend}!`,
        `${dividend} : ${divisor} = ${quotient}, denn ${quotient} · ${divisor} = ${dividend}.`
      );
    }
    return makeQ(
      `📦 Aufteilen in Tüten (${idx}): Ein Bäcker packt ${dividend} Brötchen immer zu je ${divisor} Stück in eine Tüte. Wie viele Tüten kann er füllen?`,
      `${quotient} Tüten`, [`${quotient + 2} Tüten`, `${Math.max(1, quotient - 1)} Tüten`, `${divisor + quotient} Tüten`],
      `Wie oft passt die ${divisor} in die ${dividend}? (${dividend} : ${divisor})`,
      `Da ${quotient} · ${divisor} = ${dividend} ist, werden genau ${quotient} Tüten voll.`
    );
  },
  (rng, idx) => {
    const a = (idx % 7) + 3;
    const b = ((idx + 2) % 7) + 3;
    const p = a * b;
    return makeQ(
      `🔍 Platzhalter im 1×1 (${idx}): Welche Zahl versteckt sich hinter dem Platzhalter in ${a} · ___ = ${p}?`,
      `${b}`, [`${b + 1}`, `${Math.max(1, b - 1)}`, `${p - a}`],
      `Teile ${p} durch ${a}!`,
      `${a} · ${b} = ${p}, denn ${p} : ${a} = ${b}.`
    );
  }
];

// ---------------- WELT 2.3: RAUM, KÖRPER & SPIEGEL ----------------
const MA_2_3_STATICS = [
  makeQ('📦 Wie viele Flächen, Ecken und Kanten hat jeder Würfel und jeder Quader?',
    '📦 6 Flächen, 8 Ecken und 12 Kanten',
    ['📦 4 Flächen, 4 Ecken und 8 Kanten',
     '📦 6 Flächen, 6 Ecken und 6 Kanten',
     '📦 8 Flächen, 12 Ecken und 6 Kanten'],
    'Zähle am Schuhkarton: Oben 4 Kanten, unten 4 Kanten und 4 stehende Kanten an den Seiten = 12 Kanten!',
    'Würfel und Quader stimmen in der Anzahl überein: 6 Flächen, 8 Ecken und 12 Kanten.'),
  makeQ('🍦 Welche Flächen und Ecken besitzt ein „Zylinder“ (z. B. Konservendose) und welche ein „Kegel“ (z. B. spitzer Partyhut)?',
    '🍦 Zylinder: 2 flache Kreisflächen, 2 gebogene Kanten, 0 Ecken • Kegel: 1 Kreisfläche, 1 Spitze, 1 gebogene Kante',
    ['🍦 Zylinder und Kegel haben genau wie der Würfel jeweils 8 Ecken und 12 gerade Kanten',
     '🍦 Ein Zylinder hat überhaupt keine flachen Flächen und rollt wie eine Kugel in alle Richtungen',
     '🍦 Ein Kegel hat unten ein Quadrat als Grundfläche und 5 Ecken (das wäre eine Pyramide!)'],
    'Unterschied Kegel vs. Pyramide: Der Kegel steht auf einem runden Kreis, die Pyramide auf einem Vieleck (z. B. Quadrat)!',
    'Zylinder werden oben und unten von zwei Kreisen begrenzt; der Kegel hat einen Kreis als Boden und läuft oben in einer Spitze zusammen.'),
  makeQ('🗺️ Was zeigt ein „Bauplan“ eines Würfelgebäudes mit Zahlen in den Feldern (z. B. [3][1] oben und [2][1] unten) an?',
    '🗺️ Man schaut senkrecht von oben aufs Gebäude; jede Zahl verrät, wie viele Würfel auf diesem Feld übereinanderstehen!',
    ['🗺️ Die Zahlen geben nur die Farbe der Würfel an, alle Türme sind gleich hoch',
     '🗺️ Man schaut von unten unter den Tisch und zählt nur die Ecken eines einzelnen Würfels',
     '🗺️ Die Zahlen müssen miteinander malgenommen werden'],
    'Willst du wissen, aus wie vielen Würfeln das ganze Bauwerk besteht, zählst du einfach alle Zahlen im Bauplan zusammen!',
    'Ein Würfel-Bauplan ist der Grundriss von oben mit den Turmhöhen; im Beispiel 3 + 1 + 2 + 1 = 7 Würfel insgesamt.'),
  makeQ('📐 Wie stellst du dir ohne Geodreieck schnell einen „rechten Winkel“ als Mess-Schablone her – und wo findest du rechte Winkel im Klassenzimmer?',
    '📐 Ein Blatt Papier zweimal sauber Kante auf Kante falten (Faltwinkel) – genau so sehen die 4 Ecken von Tafel, Tür, Heft und Buch aus!',
    ['📐 Ein Blatt Papier zu einer runden Kugel zusammenknüllen – rechte Winkel gibt es nur am Kreis',
     '📐 Nur die rechte obere Ecke eines Blattes ist ein rechter Winkel, die linken Ecken heißen „linke Winkel“ (Achtung Wortfalle!)',
     '📐 Ein rechter Winkel ist immer spitzer als ein Nadelstich'],
    'Wort-Aufpasser: „Rechter Winkel“ hat nichts mit rechts/links zu tun – an einem Rechteck sind ALLE 4 Ecken (auch die beiden linken!) rechte Winkel!',
    'Faltet man eine gerade Faltkante genau auf sich selbst, entsteht ein exakter rechter Winkel (wie jede Ecke eines Rechtecks oder Quadrats).'),
  makeQ('🪞 Wie viele verschiedene Spiegelachsen (Symmetrieachsen) hat ein QUADRAT – und wie viele hat ein längliches RECHTECK (kein Quadrat)?',
    '🪞 Quadrat: 4 Spiegelachsen (2 mittig + 2 schräg über die Ecken) • längliches Rechteck: nur 2 Spiegelachsen (nicht schräg faltbar!)',
    ['🪞 Beide Figuren haben immer genau 4 Spiegelachsen, auch ein langes schmales Rechteck',
     '🪞 Ein Quadrat hat nur 1 einzige Spiegelachse in der Mitte',
     '🪞 Ein Kreis hat gar keine Spiegelachse (in Wahrheit unendlich viele durch den Mittelpunkt!)'],
    'Falte ein normales DIN-A4-Blatt einmal schräg von Ecke zu Ecke: Die Ecken stehen über, es passt NICHT deckungsgleich aufeinander!',
    'Beim Quadrat klappen auch beide Diagonalen deckungsgleich aufeinander (4 Achsen), beim länglichen Rechteck nur die beiden Mittellinien (2 Achsen).'),
  makeQ('🔤 Welcher große Druckbuchstabe ist ACHSENSYMMETRISCH (lässt sich durch eine gerade Spiegelachse in zwei deckungsgleiche Hälften teilen)?',
    '🔤 Der Buchstabe A (oder M, T, H, O)',
    ['🔤 Der Buchstabe F', '🔤 Der Buchstabe P', '🔤 Der Buchstabe R'],
    'Ziehe gedanklich beim Buchstaben A einen senkrechten Spiegelstrich genau durch die obere Spitze nach unten!',
    'A, M, T, U, V, W, Y haben eine senkrechte Spiegelachse (H, I, O, X sogar zwei); F, G, L, P, R sind nicht achsensymmetrisch.')
];

const MA_2_3_GENS = [
  (rng, idx) => {
    const a = (idx % 3) + 1;
    const b = ((idx + 1) % 4) + 1;
    const c = ((idx + 2) % 3) + 2;
    const d = (idx % 4) + 1;
    const total = a + b + c + d;
    return makeQ(
      `🧱 Würfelbauplan lesen (${idx}): Ein Bauplan auf einem 2×2-Feld zeigt die Turmhöhen [${a}][${b}] hinten und [${c}][${d}] vorne. Wie viele Holzwürfel brauchst du insgesamt zum Nachbauen?`,
      `${total} Würfel`,
      [`${total + 2} Würfel`, `${Math.max(4, total - 2)} Würfel`, `4 Würfel (nur die Grundfelder gezählt)`],
      `Zähle alle vier Stockwerk-Zahlen des Bauplans zusammen: ${a} + ${b} + ${c} + ${d}!`,
      `Gesamtzahl der Würfel = ${a} + ${b} + ${c} + ${d} = ${total} Würfel.`
    );
  },
  (rng, idx) => {
    // Wie viele fehlen zum vollen 2x2x2 (8) oder 3x3x2 (18) oder 3x2x2 (12) Quader?
    const targets = [
      { name: '2×2×2-Würfel (insgesamt 8 kleine Würfel)', full: 8 },
      { name: '3×2×2-Quader (insgesamt 12 kleine Würfel)', full: 12 },
      { name: '3×3×2-Quader (insgesamt 18 kleine Würfel)', full: 18 },
      { name: '3×3×3-Würfel (insgesamt 27 kleine Würfel)', full: 27 }
    ];
    const t = targets[idx % targets.length];
    const built = t.full - ((idx % 5) + 2);
    const missing = t.full - built;
    return makeQ(
      `🧊 Bauwerk ergänzen (${idx}): Du hast schon ${built} kleine Würfel verbaut und möchtest daraus einen vollen ${t.name} fertigstellen. Wie viele kleine Würfel fehlen noch?`,
      `Noch ${missing} kleine Würfel`,
      [`Noch ${missing + 2} kleine Würfel`, `Noch ${Math.max(1, missing - 1)} kleine Würfel`, `Noch ${t.full} kleine Würfel`],
      `Rechne ${t.full} − ${built}!`,
      `Bis zum vollständigen Körper (${t.full} Würfel) fehlen ${t.full} − ${built} = ${missing} kleine Würfel.`
    );
  },
  (rng, idx) => {
    const riddles = [
      { clue: 'Ich habe 5 Flächen: Unten stehe ich auf einem Quadrat, meine 4 Seitenflächen sind Dreiecke und treffen sich oben in einer Spitze (insgesamt 5 Ecken, 8 Kanten). Wer bin ich?', ans: '🏜️ Eine quadratische Pyramide', w1: '🍦 Ein runder Kegel', w2: '📦 Ein rechteckiger Quader', w3: '🥫 Ein runder Zylinder' },
      { clue: 'Ich habe gar keine Ecken und gar keine Kanten. Egal wie du mich auf den Tisch legst, ich rolle in jede Richtung davon. Wer bin ich?', ans: '⚽ Eine Kugel', w1: '🥫 Ein Zylinder (Dose)', w2: '🎲 Ein Würfel', w3: '🍦 Ein Kegel' },
      { clue: 'Ich habe 8 Ecken, 12 gleich lange Kanten und alle meine 6 Seitenflächen sind gleich große Quadrate. Wer bin ich?', ans: '🎲 Ein Würfel', w1: '🏜️ Eine Pyramide', w2: '🥫 Ein Zylinder', w3: '⚽ Eine Kugel' },
      { clue: 'Du klappst ein gefaltetes Blatt auf: Links von der Faltlinie hast du 4 blaue Punkte gemalt und mit feuchter Farbe zusammengefaltet abgedrückt. Wie viele Punkte siehst du auf dem ganzen offenen Blatt?', ans: '🪞 8 Punkte insgesamt (4 links und 4 spiegelbildlich rechts)', w1: '🪞 Weiterhin nur 4 Punkte auf dem ganzen Blatt', w2: '🪞 6 Punkte insgesamt', w3: '🪞 12 Punkte insgesamt' }
    ];
    const r = riddles[idx % riddles.length];
    return makeQ(`🔍 Körper- & Spiegelrätsel (${idx}): ${r.clue}`, r.ans, [r.w1, r.w2, r.w3], 'Zähle Flächenform, Ecken und Kanten im Kopf nach!', r.ans);
  }
];

// ---------------- WELT 2.4: LÄNGEN, UHR & DATEN ----------------
const MA_2_4_STATICS = [
  makeQ('📏 Worauf musst du beim genauen Messen eines Streifens mit dem Zentimeter-Lineal unbedingt achten?',
    '📏 Den Anfang des Streifens exakt an den NULL-Strich („0“) des Lineals anlegen – nicht ganz vorne an die Plastikkante!',
    ['📏 Immer bei der Zahl 1 anfangen zu messen und das Ergebnis so stehen lassen',
     '📏 Den Streifen ganz an die linke Plastikkante vor der Null schieben',
     '📏 Das Lineal schräg quer über den Streifen halten'],
    'Vor dem Nullstrich hat fast jedes Lineal ein kleines freies Stück Schutzrand!',
    'Längen misst man immer exakt ab der 0-Markierung; beginnt man ausnahmsweise bei 1, wäre die abgelesene Zahl um 1 cm zu groß.'),
  makeQ('📏 Welche realistische Länge im Alltag passt zu etwa 1 Zentimeter (1 cm) und welche zu etwa 1 Meter (1 m)?',
    '📏 1 cm ≈ Breite eines Kinderfingers • 1 m (= 100 cm) ≈ ein großer Schritt bzw. Höhe einer Türklinke',
    ['📏 1 cm ≈ Höhe der Klassenzimmertür • 1 m ≈ Breite einer kleinen Ameise',
     '📏 1 cm und 1 m sind fast gleich lang (1 m = 2 cm)',
     '📏 1 m ist so lang wie ein ganzes Fußballfeld'],
    'Ein Schultisch ist oft ca. 70 cm hoch, eine Zimmertür etwa 2 m hoch!',
    'Körpermaße helfen beim Schätzen: Daumen-/Fingerbreite ≈ 1–1,5 cm, weit ausgebreitete Armspanne oder Türklinkenhöhe ≈ 1 m (= 100 cm).'),
  makeQ('🕞 Wo stehen die Zeiger einer analogen Uhr um „halb vier“ (3:30 Uhr / 15:30 Uhr)?',
    '🕞 Der lange Minutenzeiger steht unten auf der 6 (30 min), der kurze Stundenzeiger genau ZWISCHEN 3 und 4!',
    ['🕞 Der lange Zeiger steht auf der 6 und der kurze Zeiger steht schon hinter der 4 zwischen 4 und 5 (das wäre halb fünf!)',
     '🕞 Der lange Zeiger steht auf der 3 und der kurze Zeiger auf der 6',
     '🕞 Der lange Zeiger steht oben auf der 12 und der kurze auf der 4'],
    '„Halb vier“ bedeutet: Die vierte Stunde ist zur HÄLFTE herum – es ist also 30 Minuten NACH 3 Uhr (3:30 Uhr)!',
    'Um halb vier (3:30 / 15:30 Uhr) zeigt der Minutenzeiger auf die 6 und der Stundenzeiger steht auf halbem Weg von der 3 zur 4.'),
  makeQ('🕒 Was bedeuten „Viertel nach 2“ (2:15 Uhr) und „Viertel vor 3“ (2:45 Uhr) auf dem Zifferblatt?',
    '🕒 Viertel nach 2: Minutenzeiger rechts auf der 3 (15 min) • Viertel vor 3: Minutenzeiger links auf der 9 (45 min, noch 15 min bis 3 Uhr)',
    ['🕒 Viertel nach 2 bedeutet 2:25 Uhr und Viertel vor 3 bedeutet 2:75 Uhr',
     '🕒 Bei Viertel nach 2 steht der lange Minutenzeiger auf der 4 (das wären 20 Minuten!)',
     '🕒 Eine Viertelstunde dauert genau 25 Minuten'],
    'Eine Stunde hat 60 Minuten (keine 100!): 60 : 4 = 15 Minuten pro Viertelstunde (Ziffer 3 = 15 min, 6 = 30 min, 9 = 45 min)!',
    '1 Viertelstunde = 15 min, 1 halbe Stunde = 30 min, 1 Dreiviertelstunde = 45 min, 1 volle Stunde = 60 min.'),
  makeQ('🌆 Warum gehören „14:00 Uhr“ und „2:00 Uhr nachts“ zur selben Zeigerstellung auf der Wanduhr?',
    '🌆 Der Tag hat 24 Stunden, das Zifferblatt zeigt aber nur 12: Der Stundenzeiger läuft zweimal herum (nach 12 Uhr mittags zählt man 13, 14, ..., 24 Uhr)!',
    ['🌆 Weil eine Stunde am Nachmittag doppelt so viele Minuten hat wie am Vormittag',
     '🌆 14:00 Uhr entspricht 4:00 Uhr nachmittags (Achtung: 14 − 12 = 2 Uhr nachmittags, 16 Uhr ist 4 Uhr!)',
     '🌆 Digitaluhren gehen am Nachmittag immer zwei Stunden falsch'],
    'Umrechentrick für Nachmittagszeiten: Ziehe einfach 12 ab (14 − 12 = 2 → 14:00 Uhr ist 2 Uhr nachmittags; 17 − 12 = 5 → 17:00 Uhr ist 5 Uhr nachmittags)!',
    '1. Runde (0 bis 12 Uhr): Nacht & Vormittag; 2. Runde (12 bis 24 Uhr): Nachmittag & Abend (z. B. 15:00 Uhr = 3 Uhr nachmittags).'),
  makeQ('📊 In einem Säulendiagramm zur Umfrage „Lieblingstier“ reicht die Säule „Hund“ bis zur 9, „Katze“ bis zur 7 und „Pferd“ bis zur 4. Wie viele Kinder wurden insgesamt befragt (jedes Kind 1 Stimme)?',
    '📊 Insgesamt 20 Kinder (9 + 7 + 4 = 20)',
    ['📊 Insgesamt nur 9 Kinder (nur die höchste Säule gezählt)',
     ['📊 Insgesamt 3 Kinder (weil es drei Säulen sind)'][0],
     '📊 Insgesamt 16 Kinder (das Pferd vergessen)'],
    'Jedes befragte Kind steckt in genau einer Säule – addiere die Höhen aller drei Säulen!',
    'Die Gesamtzahl aller abgegebenen Stimmen ist die Summe aller Säulenhöhen: 9 + 7 + 4 = 20 Kinder.')
];

const MA_2_4_GENS = [
  (rng, idx) => {
    const m = (idx % 6) + 1;
    const cm = ((idx * 13) % 85) + 10; // 10..94 cm
    const totalCm = m * 100 + cm;
    const askToCm = idx % 2 === 0;
    if (askToCm) {
      return makeQ(
        `📏 Längen umwandeln (${idx}): Ein Sprungseil ist ${m} m und ${cm} cm lang. Wie viele Zentimeter sind das insgesamt?`,
        `${totalCm} cm`, [`${m * 10 + cm} cm (1 m hat 100 cm, nicht 10 cm!)`, `${totalCm + 10} cm`, `${m + cm} cm`],
        `Rechne ${m} · 100 cm + ${cm} cm!`,
        `Da 1 m = 100 cm ist, sind ${m} m ${cm} cm zusammen ${totalCm} cm.`
      );
    }
    return makeQ(
      `📏 Bis zum vollen Meter (${idx}): Eine Holzleiste ist ${cm} cm lang. Wie viele Zentimeter fehlen noch bis zu 1 vollen Meter (100 cm)?`,
      `${100 - cm} cm`, [`${110 - cm} cm`, `${90 - cm} cm`, `${cm} cm`],
      `Ergänze ${cm} cm bis 100 cm!`,
      `1 m = 100 cm, und 100 cm − ${cm} cm = ${100 - cm} cm.`
    );
  },
  (rng, idx) => {
    const h = (idx % 7) + 8; // 8..14 Uhr
    const startMin = pick(rng, [0, 15, 30]);
    const durMin = pick(rng, [15, 30, 45]);
    const rawMin = startMin + durMin;
    const endH = h + Math.floor(rawMin / 60);
    const endM = rawMin % 60;
    const fmtTime = (hh, mm) => `${hh}:${String(mm).padStart(2, '0')} Uhr`;
    return makeQ(
      `🕰️ Zeitspanne berechnen (${idx}): Das Training beginnt um ${fmtTime(h, startMin)} und dauert ${durMin} Minuten. Wann ist es zu Ende?`,
      fmtTime(endH, endM),
      [fmtTime(endH, (endM + 15) % 60), fmtTime(h + 1, startMin + 10), fmtTime(endH - 1, endM)],
      `Denke daran: Nach 60 Minuten springt die Uhr auf die nächste volle Stunde (${h + 1}:00 Uhr)!`,
      `${durMin} Minuten nach ${fmtTime(h, startMin)} zeigt die Uhr ${fmtTime(endH, endM)}.`
    );
  },
  (rng, idx) => {
    const c1 = (idx % 6) + 5;
    const c2 = ((idx + 3) % 7) + 4;
    const c3 = ((idx + 1) % 5) + 3;
    const tot = c1 + c2 + c3;
    const maxVal = Math.max(c1, c2, c3);
    const minVal = Math.min(c1, c2, c3);
    const askDiff = idx % 2 === 0;
    return askDiff
      ? makeQ(
          `📊 Säulendiagramm vergleichen (${idx}): In der Klassenbücherei wurden ${c1} Tierbücher, ${c2} Comics und ${c3} Märchen ausgeliehen. Wie viele Bücher liegen zwischen der höchsten und der niedrigsten Säule?`,
          `${maxVal - minVal} Bücher Unterschied`,
          [`${tot} Bücher Unterschied`, `${maxVal + minVal} Bücher Unterschied`, `${maxVal} Bücher Unterschied`],
          `Ziehe die kleinste Anzahl (${minVal}) von der größten Anzahl (${maxVal}) ab!`,
          `Unterschied zwischen Maximum (${maxVal}) und Minimum (${minVal}): ${maxVal} − ${minVal} = ${maxVal - minVal} Bücher.`
        )
      : makeQ(
          `📊 Daten zusammenzählen (${idx}): Im Diagramm stehen die Säulen Rot = ${c1}, Blau = ${c2} und Grün = ${c3}. Wie viele Kinder haben insgesamt abgestimmt?`,
          `${tot} Kinder`, [`${tot + 2} Kinder`, `${maxVal} Kinder`, `${tot - 3} Kinder`],
          `Addiere alle drei Säulenwerte: ${c1} + ${c2} + ${c3}!`,
          `Gesamtzahl = ${c1} + ${c2} + ${c3} = ${tot} Kinder.`
        );
  }
];

/* ============================================================================
   MATHEMATIK KLASSE 3 (ma_3_1 bis ma_3_4)
   ============================================================================ */

// ---------------- WELT 3.1: ZAHLENRAUM BIS 1.000 ----------------
const MA_3_1_STATICS = [
  makeQ('🏛️ Welche Zahl steht in der Stellenwerttafel für 4 Hunderter (H), 0 Zehner (Z) und 7 Einer (E) – und warum darf man die 0 bei den Zehnern nicht weglassen?',
    '🏛️ 407 – ohne die Null als Platzhalter der leeren Zehnerstelle stünde dort nur die Zahl 47!',
    ['🏛️ 47 – leere Stellen in der Stellenwerttafel lässt man beim Schreiben einfach weg',
     '🏛️ 470 – die Null gehört immer ganz nach rechts ans Ende der Zahl',
     '🏛️ 704 – man liest die Stellenwerttafel von rechts nach links'],
    'Die Ziffer 0 hält den wichtigen Zehnerplatz frei, damit die 4 wirklich auf dem Hunderterplatz bleibt!',
    '4 H + 0 Z + 7 E = 400 + 0 + 7 = 407.'),
  makeQ('🔄 Was passiert in der Stellenwerttafel, wenn du zu 3 Hundertern, 9 Zehnern und 14 Einern die Plättchen richtig bündelst?',
    '🔄 10 Einer bündeln zu +1 Zehner (jetzt 10 Z, 4 E), und 10 Zehner bündeln zu +1 Hunderter → es entsteht die Zahl 404!',
    ['🔄 Man schreibt alle Zahlen einfach hintereinander und erhält 3.914',
     '🔄 Überschüssige Plättchen über 9 werden gestrichen, es bleibt 394',
     '🔄 Es entsteht die Zahl 314'],
    'Immer wenn auf einem Platz 10 Plättchen voll sind, tauscht man sie in 1 Plättchen der nächsthöheren Stelle links daneben!',
    '300 + 90 + 14 = 300 + 104 = 404 (4 H, 0 Z, 4 E).'),
  makeQ('🎯 Wie rundet man eine Zahl wie 649 auf volle HUNDERTER – und warum wäre es falsch, erst auf Zehner (650) und danach auf Hunderter (700) zu runden?',
    '🎯 Man schaut DIREKT auf die Zehnerstelle (hier eine 4 → abrunden auf 600!); schrittweises Doppel-Runden verfälscht das Ergebnis!',
    ['🎯 Man muss immer erst die Einer auf Zehner (650) und danach die 650 auf 700 aufrunden',
     '🎯 Man schaut beim Runden auf Hunderter immer nur auf die letzte Einerziffer (9 → 700)',
     '🎯 649 liegt näher an 700 als an 600'],
    'Prüfe den echten Abstand auf dem Zahlenstrahl: Von 649 bis 600 sind es 49 Schritte, bis 700 aber 51 Schritte – 600 liegt näher!',
    'Goldene Rundungsregel: Immer nur EINE Stelle rechts neben der Rundungsstelle anschauen (bei 649 entscheidet allein die 4 an der Zehnerstelle → 600).'),
  makeQ('📏 Ein Zahlenstrahl reicht von 0 bis 1.000 und ist in 10 gleich lange große Abschnitte unterteilt. Für welchen Schritt steht jeder große Teilstrich – und wofür genau die Mitte zwischen zwei solchen Strichen?',
    '📏 Jeder große Teilstrich steht für einen 100er-Schritt (100, 200, ...); genau in der Mitte dazwischen liegen die 50er-Zahlen (50, 150, 250, ...)',
    ['📏 Jeder große Teilstrich steht für 10 und die Mitte dazwischen für 5',
     '📏 Jeder große Teilstrich steht für 200 und es passen nur fünf Striche bis 1.000',
     '📏 Auf einem Zahlenstrahl bis 1.000 kann man die Zahl 350 nicht eintragen'],
    '1.000 geteilt durch 10 gleiche Abschnitte = 100 pro Abschnitt; die Hälfte von 100 ist 50!',
    'Auf dem Tausenderstrahl mit 10er-Teilung liegen die Hunderter auf den Hauptstrichen und Zahlen wie 350 mittig zwischen 300 und 400.'),
  makeQ('🧮 Wie funktioniert ein „Überschlag“ vor der genauen Rechnung 398 + 204?',
    '🧮 Man rundet auf bequeme Nachbarhunderter: 400 + 200 ≈ 600 – so merkt man sofort, dass das echte Ergebnis (602) nahe bei 600 liegen muss!',
    ['🧮 Ein Überschlag muss immer auf die letzte Ziffer exakt dasselbe liefern wie die genaue Rechnung',
     '🧮 Beim Überschlag streicht man die vorderen Hunderter weg und rechnet nur 8 + 4 = 12',
     '🧮 Man rundet immer beide Zahlen nach oben auf 1.000 + 1.000 = 2.000'],
    'Der Überschlag ist dein schneller „Fehler-Detektor“ gegen Verrutschen in der Spalte!',
    '398 ≈ 400 und 204 ≈ 200 ⇒ Überschlag 400 + 200 = 600 (exakt: 602).')
];

const MA_3_1_GENS = [
  (rng, idx) => {
    const h = (idx % 8) + 1;           // 1..8
    const z = (idx * 3) % 10;          // 0..9
    const e = ((idx * 7) % 9) + 1;     // 1..9
    const num = h * 100 + z * 10 + e;
    const mode = idx % 3;

    if (mode === 0) {
      const roundH = Math.round(num / 100) * 100;
      const otherH = roundH === h * 100 ? (h + 1) * 100 : h * 100;
      return makeQ(
        `🎯 Runden auf Hunderter (${idx}): Runde die Zahl ${num} auf volle Hunderter!`,
        `${roundH}`, [`${otherH}`, `${Math.round(num / 10) * 10} (auf Zehner statt Hunderter gerundet!)`, `${h * 100 + 50}`],
        `Schau allein auf die Zehnerziffer (${z}): Bei 0, 1, 2, 3, 4 abrunden – ab 5 aufrunden!`,
        `An der Zehnerstelle steht ${z}, daher gilt ${num} ≈ ${roundH}.`
      );
    }
    if (mode === 1) {
      const remTo1000 = 1000 - num;
      return makeQ(
        `🏛️ Ergänzen bis 1.000 (${idx}): Wie viel fehlt von ${num} bis zum vollen Tausender (1.000)?`,
        `${remTo1000}`, [`${remTo1000 + 100} (Hunderterübergang vergessen!)`, `${remTo1000 + 10} (Zehnerübergang vergessen!)`, `${remTo1000 - 10}`],
        `Ergänze in Stufen: Erst + ${10 - e} auf ${num + (10 - e)}, dann auf den nächsten Hunderter und weiter bis 1.000!`,
        `1.000 − ${num} = ${remTo1000} (Probe: ${num} + ${remTo1000} = 1.000).`
      );
    }
    // Stellenwert-Rätsel mit vertauschter Reihenfolge im Text!
    return makeQ(
      `🧩 Stellenwert-Rätsel (${idx}): Meine Zahl hat ${e} Einer, ${h} Hunderter und ${z} Zehner (Achtung auf die Reihenfolge!). Wie heißt sie?`,
      `${num}`, [`${e * 100 + h * 10 + z} (Reihenfolge im Text nicht sortiert!)`, `${h * 100 + e * 10 + z}`, `${h + z + e}`],
      `Sortiere zuerst nach H – Z – E: ${h} Hunderter, ${z} Zehner, ${e} Einer!`,
      `${h} H + ${z} Z + ${e} E = ${num}.`
    );
  },
  (rng, idx) => {
    const a = ((idx * 17) % 450) + 180;
    const b = ((idx * 13) % 280) + 140;
    const isAdd = idx % 2 === 0;
    if (isAdd) {
      const s = a + b;
      return makeQ(
        `➕ Halbschriftlich Plus (${idx}): Berechne ${a} + ${b} = ?`,
        `${s}`, [`${s - 10}`, `${s + 100}`, `${s + 10}`],
        `Zerlege ${b} in Hunderter (${Math.floor(b / 100) * 100}), Zehner (${Math.floor((b % 100) / 10) * 10}) und Einer (${b % 10})!`,
        `${a} + ${b} = ${s}.`
      );
    }
    const big = Math.max(a, b) + 220;
    const safeBig = Math.min(960, big);
    const sub = Math.min(safeBig - 135, b);
    const d = safeBig - sub;
    return makeQ(
      `➖ Halbschriftlich Minus (${idx}): Berechne ${safeBig} − ${sub} = ?`,
      `${d}`, [`${d + 10}`, `${d - 100}`, `${d + 20}`],
      `Ziehe von ${safeBig} schrittweise erst die Hunderter, dann die Zehner und zuletzt die Einer von ${sub} ab!`,
      `${safeBig} − ${sub} = ${d}.`
    );
  }
];

// ---------------- WELT 3.2: SCHRIFTLICH + / − & 1×1-VERTIEFUNG ----------------
const MA_3_2_STATICS = [
  makeQ('✍️ Wo beginnt man bei der schriftlichen Addition und Subtraktion untereinander IMMER mit dem Rechnen – und warum?',
    '✍️ Rechts hinten bei den EINERN, weil Überträge von den Einern zu den Zehnern und von den Zehnern zu den Hundertern wandern!',
    ['✍️ Links vorne bei den Hundertern, genauso wie man ein Wort beim Lesen beginnt',
     '✍️ Genau in der Mitte bei den Zehnern',
     '✍️ Die Reihenfolge ist egal, weil es beim schriftlichen Rechnen keine Überträge gibt'],
    'Ergibt die Einerspalte z. B. 14, notierst du 4 Einer und nimmst 1 Zehner als kleinen Übertrag mit in die Zehnerspalte!',
    'Stellenwertgerecht Einer unter Einer, Zehner unter Zehner, Hunderter unter Hunderter schreiben und von rechts nach links rechnen.'),
  makeQ('🔟 Wie nutzt man das kleine Einmaleins (z. B. 6 · 7 = 42) sofort für das „Zehner-Einmaleins“ bei 6 · 70 oder 60 · 7?',
    '🔟 Man rechnet die kleine Grundaufgabe 6 · 7 = 42 und multipliziert mit 10 (hängt eine Null für die Zehner an) → 420!',
    ['🔟 Man hängt bei 6 · 70 immer zwei Nullen an und erhält 4.200',
     '🔟 Man addiert 6 + 70 = 76',
     '🔟 Das kleine Einmaleins gilt für Zehnerzahlen nicht mehr'],
    '6 · 7 Zehner sind 42 Zehner – und 42 Zehner sind genau 420!',
    'Verwandte Aufgaben im Zehner-Einmaleins: 6 · 7 = 42  ⇒  6 · 70 = 420, 60 · 7 = 420 und 420 : 7 = 60.'),
  makeQ('🧩 Wie berechnet man eine zweistellige Malaufgabe wie 14 · 6 halbschriftlich im Kopf (Zerlegungs-Trick)?',
    '🧩 Man zerlegt 14 in 10 + 4: Erst 10 · 6 = 60, dann 4 · 6 = 24, und beides addieren: 60 + 24 = 84!',
    ['🧩 Man rechnet 1 · 6 = 6 und 4 · 6 = 24 und zählt 6 + 24 = 30 zusammen (die 1 steht für 10, nicht für 1!)',
     '🧩 Man rechnet 14 + 6 = 20 und verdoppelt auf 40',
     '🧩 Man rechnet 10 · 4 · 6 = 240'],
    'Achte darauf: In der Zahl 14 steckt vorne ein ganzer ZEHNER (10), keine bloße 1!',
    'Halbschriftliches Multiplizieren nutzt das Verteilungsgesetz: 14 · 6 = 10 · 6 + 4 · 6 = 60 + 24 = 84.'),
  makeQ('➗ Worauf musst du beim „Teilen mit Rest“ (z. B. durch 6) beim übrig bleibenden Rest IMMER als Kontrolle achten?',
    '➗ Der Rest muss IMMER kleiner sein als der Teiler (bei „geteilt durch 6“ also höchstens Rest 5)!',
    ['➗ Der Rest darf beliebig groß sein, z. B. 26 : 6 = 3 Rest 8',
     '➗ Beim Teilen durch 6 kommt immer der Rest 6 heraus',
     '➗ Wenn ein Rest übrig bleibt, ist die Aufgabe unlösbar'],
    'Bliebe beim Verteilen an 6 Kinder ein Rest von 8 Bonbons übrig, könnte ja jedes Kind noch ein weiteres Bonbon bekommen (4 Rest 2)!',
    'Wichtige Kontrollregel der Division mit Rest: 0 ≤ Rest < Teiler (z. B. 26 : 6 = 4 Rest 2, denn 4 · 6 + 2 = 26).'),
  makeQ('🚦 Welche Vorfahrtsregel der Mathematik entscheidet über das richtige Ergebnis von 30 − 4 · 6?',
    '🚦 „Punkt-vor-Strich“: Zuerst die Punktrechnung 4 · 6 = 24, danach 30 − 24 = 6!',
    ['🚦 Immer von links nach rechts rechnen: 30 − 4 = 26 und dann 26 · 6 = 156',
     '🚦 Minus hat immer Vorfahrt vor Mal',
     '🚦 Beides ist gleich richtig, je nachdem, womit man anfängt'],
    'Mal (·) und Geteilt (:) sind Punktrechnungen und werden vor Plus (+) und Minus (−) ausgeführt!',
    '30 − 4 · 6 = 30 − 24 = 6.')
];

const MA_3_2_GENS = [
  (rng, idx) => {
    const mode = idx % 3;
    if (mode === 0) {
      const a = ((idx * 29) % 480) + 245;
      const b = ((idx * 19) % 240) + 138;
      const add = Math.floor(idx / 3) % 2 === 0;
      const res = add ? a + b : a - b;
      return makeQ(
        `✍️ Schriftlich ${add ? 'Addieren' : 'Subtrahieren'} (${idx}): Berechne ${a} ${add ? '+' : '−'} ${b} = ?`,
        `${res}`, [`${res + 10} (Übertrag vergessen!)`, `${res - 10}`, `${res + (add ? -100 : 100)}`],
        `Schreibe im Kopf Einer unter Einer, Zehner unter Zehner und achte auf die Überträge!`,
        `Schriftlich berechnet ergibt ${a} ${add ? '+' : '−'} ${b} genau ${res}.`
      );
    }
    if (mode === 1) {
      // Halbschriftlich zweistellig * einstellig oder Zehner-1x1
      const z = ((idx % 4) + 1) * 10; // 10..40
      const e = (idx % 7) + 2;        // 2..8
      const factor = ((idx * 3) % 7) + 3; // 3..9
      const num = z + e;
      const prod = num * factor;
      return makeQ(
        `🧩 Halbschriftlich Malnehmen (${idx}): Berechne ${num} · ${factor} = ?`,
        `${prod}`, [`${(z / 10) * factor + e * factor} (Zehner als Einer gerechnet!)`, `${prod + factor}`, `${prod - 10}`],
        `Zerlege ${num} in ${z} + ${e}: Rechne ${z} · ${factor} = ${z * factor} plus ${e} · ${factor} = ${e * factor}!`,
        `${num} · ${factor} = ${z * factor} + ${e * factor} = ${prod}.`
      );
    }
    // Teilen mit Rest
    const div = (idx % 7) + 3;        // 3..9
    const q = ((idx * 3) % 8) + 3;    // 3..10
    const r = (idx % (div - 1)) + 1;  // 1..(div-1)
    const n = div * q + r;
    return makeQ(
      `➗ Teilen mit Rest (${idx}): Was ergibt ${n} : ${div}?`,
      `${q} Rest ${r}`,
      [`${q - 1} Rest ${r + div} (Rest wäre größer als der Teiler ${div}!)`, `${q + 1} Rest ${r}`, `${q} Rest ${(r % (div - 1)) + 1 === r ? r - 1 || 1 : (r % (div - 1)) + 1}`],
      `Suche das größte Vielfache von ${div} unter ${n}: ${q} · ${div} = ${div * q}!`,
      `${n} : ${div} = ${q} Rest ${r}, denn ${q} · ${div} + ${r} = ${n} (und ${r} < ${div}).`
    );
  },
  (rng, idx) => {
    const a = (idx % 8) + 12;
    const b = (idx % 6) + 3;
    const c = ((idx + 2) % 6) + 2;
    const isMinus = idx % 2 === 1 && a > 8;
    if (!isMinus) {
      const res = a + b * c;
      return makeQ(
        `🚦 Punkt-vor-Strich (${idx}): Berechne ${a} + ${b} · ${c} = ?`,
        `${res}`, [`${(a + b) * c} (von links nach rechts ohne Punkt-vor-Strich gerechnet!)`, `${res + b}`, `${a * b + c}`],
        `Zuerst die Punktrechnung ${b} · ${c} = ${b * c}, danach ${a} + ${b * c}!`,
        `${a} + ${b} · ${c} = ${a} + ${b * c} = ${res}.`
      );
    }
    const big = b * c + a;
    return makeQ(
      `🚦 Punkt-vor-Strich (${idx}): Berechne ${big} − ${b} · ${c} = ?`,
      `${a}`, [`${(big - b) * c}`, `${a + c}`, `${b * c}`],
      `Rechne zuerst ${b} · ${c} = ${b * c} und ziehe dieses Produkt von ${big} ab!`,
      `${big} − (${b} · ${c}) = ${big} − ${b * c} = ${a}.`
    );
  }
];

// ---------------- WELT 3.3: KÖRPERNETZE & VIERECKE ----------------
const MA_3_3_STATICS = [
  makeQ('📐 Woran erkennst du mit dem Geodreieck zwei zueinander SENKRECHTE Geraden (g ⊥ h) und woran zwei PARALLELE Geraden (g ∥ h)?',
    '📐 Senkrecht: Sie schneiden sich im rechten Winkel (Mittellinie des Geodreiecks!) • Parallel: Sie haben überall exakt denselben Abstand und schneiden sich nie',
    ['📐 Senkrecht bedeutet nur „von oben nach unten am Heftrand“ und parallel bedeutet „schief kreuzend“',
     '📐 Parallele Geraden schneiden sich immer in einem rechten Winkel',
     '📐 Zwei senkrechte Geraden berühren sich niemals'],
    'Auf deinem Geodreieck hilft die Mittellinie („90°-Linie“) für Senkrechte und die Schar paralleler Hilfslinien für Parallelen!',
    'g ⊥ h = Schnitt im rechten Winkel (90°); g ∥ h = überall gleicher Abstand ohne Schnittpunkt.'),
  makeQ('🏠 Warum wohnt das „Quadrat“ im Haus der Vierecke als besonderes Mitglied AUCH in der Familie der Rechtecke?',
    '🏠 Weil ein Rechteck 4 rechte Winkel braucht – und das hat jedes Quadrat auch (plus zusätzlich 4 gleich lange Seiten)!',
    ['🏠 Das stimmt nicht: Ein Quadrat hat keine rechten Winkel und ist deshalb kein Rechteck',
     '🏠 Umgekehrt ist jedes lange schmale Rechteck automatisch auch ein Quadrat',
     '🏠 Im Haus der Vierecke haben Figuren immer nur drei Ecken'],
    'Jedes Quadrat erfüllt alle Bedingungen eines Rechtecks (4 rechte Winkel, gegenüberliegende Seiten gleich lang & parallel) – aber nicht jedes Rechteck hat 4 gleich lange Seiten!',
    'Jedes Quadrat ist ein spezielles Rechteck mit vier gleich langen Seiten.'),
  makeQ('📦 Es gibt genau 11 verschiedene Würfelnetze aus je 6 Quadraten. Warum lässt sich ein gerader Streifen aus 6 Quadraten hintereinander (oder ein 2×3-Block) NICHT zu einem Würfel falten?',
    '📦 Beim Zusammenfalten würden zwei Quadrate doppelt übereinanderliegen und auf der gegenüberliegenden Seite bliebe ein Loch offen!',
    ['📦 Weil ein echter Würfel aus 8 Quadraten statt aus 6 Quadraten besteht',
     '📦 Ausnahmslos jede Figur aus 6 zusammenhängenden Quadraten ergibt beim Falten einen geschlossenen Würfel',
     '📦 Ein Würfelnetz darf niemals vier Quadrate in einer Reihe enthalten (doch, mit je 1 Deckel links und rechts!)'],
    'Guter Würfelnetz-Test im Kopf: Wähle ein Boden-Quadrat, klappe die 4 Wände hoch und prüfe, ob das 6. Quadrat genau oben als Deckel landet!',
    'Nicht jedes Sechsling-Muster ist ein Würfelnetz: Überlappen sich zwei Flächen beim Hochklappen, fehlt am Ende der Deckel.'),
  makeQ('📦 Welche Flächen gehören in ein vollständiges „Quadernetz“ eines Schuhkartons (der kein Würfel ist)?',
    '📦 Genau 6 Rechtecke, von denen immer jeweils 2 gegenüberliegende Rechtecke exakt gleich groß sind (3 Paare)',
    ['📦 6 unterschiedlich große Dreiecke, die in einer Spitze zusammenlaufen',
     '📦 Immer nur 4 lange Rechtecke ohne Boden und ohne Deckel',
     '📦 2 Kreise und 1 aufgerolltes Rechteck (Achtung: das ist das Netz eines Zylinders!)'],
    'Boden = Deckel, Vorderwand = Rückwand, linke Seitenwand = rechte Seitenwand!',
    'Ein Quadernetz besteht aus 3 Paaren deckungsgleicher Rechtecke; 2 Kreise + 1 Rechteck bilden dagegen das Netz eines Zylinders.'),
  makeQ('📏 Was versteht man unter dem „Umfang“ einer ebenen Figur (z. B. eines Rechtecks oder einer zusammengesetzten L-Fläche)?',
    '📏 Die Gesamtlänge der Randlinie einmal komplett außen um die Figur herum (wie ein Zaun um eine Wiese)',
    ['📏 Die Anzahl der Kästchen im Inneren der Fläche (das ist der Flächeninhalt, nicht der Umfang!)',
     '📏 Immer nur eine lange Seite plus eine kurze Seite des Rechtecks',
     '📏 Das Gewicht der ausgeschnittenen Papierfigur auf einer Waage'],
    'Stell dir einen kleinen Käfer vor, der genau auf der Außenlinie vom Startpunkt einmal rundherum bis zurück zum Start krabbelt!',
    'Der Umfang U ist die Summe aller äußeren Seitenlängen; beim Rechteck gilt U = a + b + a + b = 2 · a + 2 · b.')
];

const MA_3_3_GENS = [
  (rng, idx) => {
    const mode = idx % 3;
    if (mode === 0) {
      const a = (idx % 12) + 5;       // 5..16 cm
      const b = ((idx * 3) % 9) + 3;  // 3..11 cm
      const u = 2 * a + 2 * b;
      return makeQ(
        `📏 Umfang eines Rechtecks (${idx}): Ein rechteckiges Bild ist ${a} cm lang und ${b} cm breit. Wie lang ist eine Holzleiste für den Rahmen einmal rundherum (Umfang U)?`,
        `${u} cm`, [`${a + b} cm (nur halber Weg um zwei Seiten!)`, `${a * b} cm`, `${2 * a + b} cm`],
        `Rechne 2 · ${a} cm + 2 · ${b} cm (oder (${a} + ${b}) · 2)!`,
        `U = ${a} cm + ${b} cm + ${a} cm + ${b} cm = ${u} cm.`
      );
    }
    if (mode === 1) {
      const s = (idx % 15) + 4; // 4..18 m
      const u = 4 * s;
      const askSide = idx % 2 === 0;
      return askSide
        ? makeQ(
            `🟥 Quadrat-Umfang rückwärts (${idx}): Ein quadratischer Sandkasten hat rundherum einen Gesamtumfang von U = ${u} m. Wie lang ist EINE Seite des Quadrats?`,
            `${s} m`, [`${u / 2} m`, `${u * 4} m`, `${s + 2} m`],
            `Beim Quadrat sind alle 4 Seiten gleich lang → teile den Umfang ${u} m durch 4!`,
            `Seitenlänge a = ${u} m : 4 = ${s} m.`
          )
        : makeQ(
            `🟥 Umfang eines Quadrats (${idx}): Ein quadratisches Tuch hat die Seitenlänge a = ${s} cm. Wie lang ist das Saumband einmal komplett außen herum?`,
            `${u} cm`, [`${2 * s} cm`, `${s * s} cm`, `${u + s} cm`],
            `Vier gleich lange Seiten: U = 4 · ${s} cm!`,
            `U = 4 · ${s} cm = ${u} cm.`
          );
    }
    // Gegenüberliegende Seiten auf dem Spielwürfelnetz (Summe = 7)
    const eye = (idx % 6) + 1;
    const opp = 7 - eye;
    return makeQ(
      `🎲 Würfelnetz-Profifrage (${idx}): Bei jedem echten Spielwürfel ergeben zwei gegenüberliegende Seiten zusammen immer 7 Augen. Welche Augenzahl muss im Würfelnetz gegenüber der [${eye}] liegen?`,
      `Die Augenzahl ${opp}`,
      [`Die Augenzahl ${eye}`, `Die Augenzahl ${(opp % 6) + 1}`, `Die Augenzahl ${Math.min(6, eye + 2) === opp ? 1 : Math.min(6, eye + 2)}`],
      `Ergänze ${eye} bis 7 (7 − ${eye})!`,
      `Auf dem Standardwürfel liegen sich 1–6, 2–5 und 3–4 gegenüber → gegenüber der ${eye} liegt die ${opp}.`
    );
  },
  (rng, idx) => {
    const netQuestions = [
      { q: 'Ein Körpernetz besteht aus 1 Quadrat in der Mitte und 4 gleichschenkligen Dreiecken an den vier Quadratseiten. Welcher Körper entsteht beim Hochklappen?', a: '🏜️ Eine quadratische Pyramide (5 Flächen, 5 Ecken, 8 Kanten)', w1: '🎲 Ein Würfel (braucht 6 Quadrate)', w2: '🥫 Ein Zylinder (braucht 2 Kreise und 1 Rechteck)', w3: '🔺 Ein dreieckiges Prisma' },
      { q: 'Ein Körpernetz besteht aus einem aufgerollten Rechteck (Mantel) sowie einem Kreis oben und einem gleich großen Kreis unten. Welcher Körper entsteht?', a: '🥫 Ein Zylinder (z. B. eine Konservendose)', w1: '🍦 Ein Kegel (hätte nur 1 Kreis und einen Kreisausschnitt)', w2: '⚽ Eine Kugel (lässt sich gar nicht aus flachem Papier ohne Falten abwickeln!)', w3: '📦 Ein Quader' },
      { q: 'In einem Kreuz-Würfelnetz liegen in der waagerechten Viererreihe [Rot][Blau][Gelb][Grün]. Du hältst [Blau] als Boden fest und faltest hoch. Welche Farbe liegt rechts/links bzw. als Deckel gegenüber von [Blau]?', a: '📦 [Grün] klappt um zwei Kanten herum oben als Deckel genau gegenüber dem Boden [Blau]!', w1: '📦 [Rot] liegt als Deckel oben gegenüber von [Blau] (nein, Rot steht als linke Seitenwand!)', w2: '📦 [Gelb] liegt gegenüber von [Blau] (nein, Gelb steht als rechte Seitenwand!)', w3: '📦 Das Kreuz-Netz lässt sich nicht zu einem Würfel falten' },
      { q: 'Gerade g steht senkrecht auf Gerade k (g ⊥ k), und auch Gerade h steht in derselben Ebene senkrecht auf derselben Gerade k (h ⊥ k). Wie liegen g und h zueinander?', a: '∥ Die Geraden g und h sind zueinander PARALLEL (g ∥ h, wie zwei Sprossen einer geraden Leiter)!', w1: '⊥ Die Geraden g und h schneiden sich ebenfalls im rechten Winkel', w2: '✕ Die Geraden g und h kreuzen sich schief', w3: '⭕ Sie bilden zusammen ein Dreieck' }
    ];
    const nq = netQuestions[idx % netQuestions.length];
    return makeQ(`📐 Geometrie-Denksport (${idx}): ${nq.q}`, nq.a, [nq.w1, nq.w2, nq.w3], 'Klappe das Netz im Kopf Schritt für Schritt an den Kanten um 90° hoch!', nq.a);
  }
];

// ---------------- WELT 3.4: GEWICHTE, KILOMETER & ZUFALL ----------------
const MA_3_4_STATICS = [
  makeQ('📏 Welche Umrechnungszahlen gelten bei den Längeneinheiten zwischen Kilometer (km), Meter (m), Zentimeter (cm) und Millimeter (mm)?',
    '📏 1 km = 1.000 m • 1 m = 100 cm • 1 cm = 10 mm (also 1 m = 1.000 mm)',
    ['📏 Überall gilt Faktor 100: 1 km = 100 m, 1 m = 100 cm und 1 cm = 100 mm',
     '📏 1 km = 10 m und 1 cm = 100 mm',
     '📏 1 mm ist größer als 1 cm'],
    'Schau auf dein Lineal: Zwischen der 0 und der 1 cm liegen genau 10 feine Millimeter-Striche!',
    '1 cm = 10 mm, 1 dm = 10 cm, 1 m = 100 cm = 1.000 mm und 1 km = 1.000 m.'),
  makeQ('⚖️ Welche Umrechnungszahlen gelten bei den Gewichten (Massen) zwischen Gramm (g), Kilogramm (kg) und Tonne (t)?',
    '⚖️ 1 kg = 1.000 g  und  1 t = 1.000 kg (immer Faktor 1.000!)',
    ['⚖️ 1 kg = 100 g  und  1 t = 100 kg',
     '⚖️ 1 kg = 60 g  und  1 t = 1.000 g',
     '⚖️ 1 g ist schwerer als 1 kg'],
    'Beispiele zum Schätzen: 1 Tafel Schokolade = 100 g, 1 Packung Mehl/Milch ≈ 1 kg, 1 Kleinwagen ≈ 1 t (= 1.000 kg)!',
    'Bei Gramm → Kilogramm → Tonne ist die Umrechnungszahl jeweils 1.000.'),
  makeQ('⚖️ Fangfrage aus dem Alltag: Was ist schwerer auf der Waage – 1 Kilogramm eiserne Nägel oder 1 Kilogramm weiche Vogelfedern?',
    '⚖️ Beide sind EXAKT GLEICH SCHWER (nämlich genau 1 Kilogramm = 1.000 g – der Federnsack ist nur viel größer!)',
    ['⚖️ 1 Kilogramm Eisennägel ist mindestens zehnmal schwerer als 1 Kilogramm Federn',
     '⚖️ 1 Kilogramm Federn wiegt gar nichts und schwebt nach oben weg',
     '⚖️ Das hängt davon ab, auf welche Waagschale man die Nägel legt'],
    'Lies die Massenangabe genau: Bei beiden steht „1 Kilogramm“!',
    '1 kg Nägel und 1 kg Federn haben dieselbe Masse von 1.000 g; die Federn benötigen nur ein viel größeres Volumen.'),
  makeQ('🎡 Ein Glücksrad hat 8 gleich große Felder: 5 Felder sind Blau, 2 Felder sind Gelb und 1 Feld ist Rot. Welche Gewinnchance hat welche Farbe beim Drehen?',
    '🎡 Blau ist am wahrscheinlichsten (5 von 8), Rot ist möglich, aber am unwahrscheinlichsten (1 von 8), und Grün ist unmöglich (0 von 8)!',
    ['🎡 Alle drei Farben Blau, Gelb und Rot kommen gleich oft dran, weil jede Farbe auf dem Rad vorkommt',
     '🎡 Rot gewinnt am häufigsten, weil Einzelfelder beim Drehen magisch bremsen',
     '🎡 Es ist zu 100 % sicher, dass bei jedem einzelnen Dreh Blau gewinnt'],
    'Auch mit 5 von 8 Feldern ist Blau sehr wahrscheinlich, aber noch NICHT „sicher“ (sicher wäre erst 8 von 8 Feldern Blau)!',
    'Je mehr gleich große Sektoren eine Farbe einnimmt, desto größer ist ihre Gewinnchance: Blau (5/8) > Gelb (2/8) > Rot (1/8); fehlende Farben sind unmöglich.')
];

const MA_3_4_GENS = [
  (rng, idx) => {
    const mode = idx % 3;
    if (mode === 0) {
      const kg = (idx % 4) + 1;
      const g = pick(rng, [125, 200, 250, 350, 450, 500, 750, 800]);
      const totG = kg * 1000 + g;
      return makeQ(
        `⚖️ Gewichte umrechnen (${idx}): Ein Einkaufskorb enthält ${kg} kg und ${g} g. Wie viele Gramm sind das zusammen?`,
        `${totG.toLocaleString('de-DE')} g`,
        [`${(kg * 100 + g).toLocaleString('de-DE')} g (mit 100 statt 1.000 gerechnet!)`, `${(totG + 100).toLocaleString('de-DE')} g`, `${kg + g} g`],
        `Jedes Kilogramm hat 1.000 g: ${kg} · 1.000 g + ${g} g!`,
        `${kg} kg + ${g} g = ${kg * 1000} g + ${g} g = ${totG.toLocaleString('de-DE')} g.`
      );
    }
    if (mode === 1) {
      const walkedM = pick(rng, [150, 250, 320, 400, 550, 650, 750, 850]);
      const remM = 1000 - walkedM;
      return makeQ(
        `📏 Kilometer & Meter (${idx}): Eine Laufrunde ist 1 km (= 1.000 m) lang. Du bist bereits ${walkedM} m gelaufen. Wie viele Meter fehlen noch bis zum Ziel?`,
        `${remM} m`, [`${remM + 100} m`, `${Math.abs(100 - walkedM / 10)} m`, `${remM - 50} m`],
        `Ergänze ${walkedM} m bis 1.000 m!`,
        `1 km = 1.000 m  ⇒  1.000 m − ${walkedM} m = ${remM} m.`
      );
    }
    // Kombi-Aufgabe (Eissorten & Streusel / Menü)
    const scoops = (idx % 4) + 2;   // 2..5
    const toppings = ((idx + 1) % 3) + 2; // 2..4
    return makeQ(
      `🍦 Kombinatorik (${idx}): In der Eisdiele wählst du 1 Kugel aus ${scoops} Eissorten und dazu 1 Garnitur aus ${toppings} Soßen/Streuseln. Wie viele verschiedene Eisbecher-Kombinationen sind möglich?`,
      `${scoops * toppings} Kombinationen`,
      [`${scoops + toppings} Kombinationen (nur addiert statt kombiniert!)`, `${scoops * toppings + 2} Kombinationen`, `${2 * scoops} Kombinationen`],
      `Zu jeder der ${scoops} Eissorten passen alle ${toppings} Garnituren → rechne ${scoops} · ${toppings}!`,
      `${scoops} Sorten · ${toppings} Garnituren = ${scoops * toppings} mögliche Kombinationen.`
    );
  },
  (rng, idx) => {
    // Zeitspannen über die volle Stunde hinweg!
    const startH = (idx % 8) + 8; // 8..15
    const startM = pick(rng, [35, 40, 45, 50]);
    const durM = pick(rng, [25, 35, 40, 45, 50]);
    const toHour = 60 - startM;
    const afterHour = durM - toHour;
    const endH = startH + 1;
    const fmt = (hh, mm) => `${hh}:${String(mm).padStart(2, '0')} Uhr`;
    return makeQ(
      `⏱️ Fahrplan & Zeitspanne (${idx}): Der Regionalzug fährt um ${fmt(startH, startM)} ab und die Fahrt dauert ${durM} Minuten. Um wie viel Uhr kommt er an?`,
      fmt(endH, afterHour),
      [fmt(endH, afterHour + 10), fmt(startH, Math.min(59, startM + 10)), fmt(endH + 1, afterHour)],
      `Rechne über die volle Stunde ${endH}:00 Uhr: Von ${fmt(startH, startM)} bis ${endH}:00 Uhr sind es ${toHour} min, danach bleiben noch ${durM} − ${toHour} = ${afterHour} min!`,
      `${fmt(startH, startM)} + ${toHour} min = ${endH}:00 Uhr, und + ${afterHour} min ergibt Ankunft um ${fmt(endH, afterHour)}.`
    );
  }
];

/* ============================================================================
   MATHEMATIK KLASSE 4 (ma_4_1 bis ma_4_4)
   ============================================================================ */

// ---------------- WELT 4.1: ZAHLEN BIS 1 MILLION ----------------
const MA_4_1_STATICS = [
  makeQ('🌟 Wie heißen die sieben Stellenwerte von rechts nach links bis zur Million in der großen Stellenwerttafel?',
    '🌟 Einer (E), Zehner (Z), Hunderter (H) – Tausender (T), Zehntausender (ZT), Hunderttausender (HT) – Million (M)',
    ['🌟 Einer, Zehner, Hunderter, Tausender und direkt danach die Million (ZT und HT vergessen!)',
     '🌟 Million, Hunderter, Zehner, Tausender, Einer',
     '🌟 Eine Million hat nur vier Nullen (10.000)'],
    'Eine Million wird als 1 mit SECHS Nullen geschrieben: 1.000.000 (= 1.000 Tausender = 10 Hunderttausender)!',
    'Jeweils drei Stellen bilden eine Dreiergruppe (E-Z-H, dann T-ZT-HT, dann M): 1.000.000 hat 7 Stellen (1 und sechs Nullen).'),
  makeQ('🔍 Wie prüfst du blitzschnell an den Endziffern, ob eine sechsstellige Zahl ohne Rest durch 2, durch 5, durch 10 oder durch 100 teilbar ist?',
    '🔍 Durch 2: letzte Ziffer gerade (0,2,4,6,8) • durch 5: endet auf 0 oder 5 • durch 10: endet auf 0 • durch 100: endet auf 00',
    ['🔍 Eine Zahl ist nur dann durch 2 teilbar, wenn ihre erste Ziffer ganz links gerade ist',
     '🔍 Durch 5 teilbar sind nur Zahlen, deren Quersumme durch 5 teilbar ist',
     '🔍 Durch 100 teilbar ist jede Zahl, die größer als 100 ist'],
    'Endstellenregeln: Bei 2, 5 und 10 genügt ein einziger Blick auf die allerletzte Einerziffer!',
    'Beispiele: 348.750 ist durch 2, 5 und 10 teilbar (endet auf 0), aber nicht durch 100 (endet auf 50 statt 00).'),
  makeQ('🧩 Was unterscheidet die „Teiler“ einer Zahl (z. B. von 12) von den „Vielfachen“ der Zahl 12?',
    '🧩 Teiler teilen die 12 ohne Rest (1, 2, 3, 4, 6, 12); Vielfache entstehen durch Malnehmen von 12 (12, 24, 36, 48, ... – unendlich viele!)',
    ['🧩 Teiler sind immer größer als 12 und Vielfache sind immer kleiner als 12',
     '🧩 Es gibt nur drei Vielfache von 12, aber unendlich viele Teiler von 12',
     '🧩 Teiler und Vielfache einer Zahl sind exakt dieselbe Zahlenmenge'],
    'Die Teilermenge einer Zahl ist endlich (größter Teiler von 12 ist 12 selbst), die Vielfachenmenge geht immer weiter!',
    'Teiler von 12: {1, 2, 3, 4, 6, 12}; Vielfache von 12: 12, 24, 36, 48, 60, ...'),
  makeQ('🎯 Welche Zahl ist die KLEINSTE sechsstellige Zahl, die beim Runden auf volle Zehntausender auf 350.000 gerundet wird?',
    '🎯 Die Zahl 345.000 (an der Tausenderstelle steht eine 5 → es wird auf 350.000 aufgerundet!)',
    ['🎯 Die Zahl 350.001 (345.000 bis 349.999 werden ebenfalls schon auf 350.000 gerundet!)',
     '🎯 Die Zahl 340.000 (die wird auf 340.000 abgerundet)',
     '🎯 Die Zahl 354.999 (das ist die GRÖSSTE Zahl, die auf 350.000 gerundet wird!)'],
    'Alle Zahlen von 345.000 bis 354.999 ergeben auf Zehntausender gerundet 350.000!',
    'Beim Runden auf Zehntausender entscheidet die Tausenderstelle: Ab 345.000 wird aufgerundet, bis 354.999 wird abgerundet.')
];

const MA_4_1_GENS = [
  (rng, idx) => {
    const mode = idx % 3;
    if (mode === 0) {
      const ht = (idx % 8) + 1;
      const zt = (idx * 3) % 10;
      const t = ((idx * 5) % 9) + 1;
      const num = ht * 100000 + zt * 10000 + t * 1000;
      const rem = 1000000 - num;
      return makeQ(
        `🌟 Ergänzen bis 1.000.000 (${idx}): Wie viel fehlt von ${num.toLocaleString('de-DE')} bis zur vollen Million (1.000.000)?`,
        `${rem.toLocaleString('de-DE')}`,
        [`${(rem + 10000).toLocaleString('de-DE')}`, `${(rem + 100000).toLocaleString('de-DE')}`, `${(rem - 1000).toLocaleString('de-DE')}`],
        `Denke in Tausendern: ${num / 1000} Tausender + ___ Tausender = 1.000 Tausender!`,
        `1.000.000 − ${num.toLocaleString('de-DE')} = ${rem.toLocaleString('de-DE')}.`
      );
    }
    if (mode === 1) {
      const num = ((idx * 37421) % 850000) + 123450;
      const roundZT = Math.round(num / 10000) * 10000;
      const tDigit = Math.floor((num % 10000) / 1000);
      const wrongZT = tDigit >= 5 ? roundZT - 10000 : roundZT + 10000;
      return makeQ(
        `🎯 Große Zahlen runden (${idx}): Runde die Einwohnerzahl ${num.toLocaleString('de-DE')} auf volle ZEHNTAUSENDER!`,
        `${roundZT.toLocaleString('de-DE')}`,
        [`${wrongZT.toLocaleString('de-DE')}`, `${(Math.round(num / 1000) * 1000).toLocaleString('de-DE')} (auf Tausender gerundet!)`, `${(Math.round(num / 100000) * 100000).toLocaleString('de-DE')}`],
        `Schau auf die Tausenderziffer (${tDigit}): 0–4 abrunden, 5–9 aufrunden!`,
        `Wegen der ${tDigit} an der Tausenderstelle wird ${num.toLocaleString('de-DE')} auf ${roundZT.toLocaleString('de-DE')} gerundet.`
      );
    }
    const n = (idx % 10) + 11; // Quadratzahlen 11^2 bis 20^2!
    return makeQ(
      `🟦 Große Quadratzahlen (${idx}): Welchen Wert hat die Quadratzahl ${n} · ${n}?`,
      `${n * n}`, [`${n * n + 10}`, `${n * n - n}`, `${2 * n * 10}`],
      `Zerlege geschickt: ${n} · 10 + ${n} · ${n - 10}!`,
      `${n} · ${n} = ${n * n}.`
    );
  },
  (rng, idx) => {
    const ht = (idx % 9) + 1;
    const zt = idx % 2 === 0 ? 0 : ((idx * 3) % 9) + 1;
    const t = idx % 3 === 0 ? 0 : ((idx * 7) % 9) + 1;
    const h = ((idx + 4) % 9) + 1;
    const e = ((idx + 2) % 9) + 1;
    const num = ht * 100000 + zt * 10000 + t * 1000 + h * 100 + e; // Z = 0 als Null-Falle!
    return makeQ(
      `🏛️ Stellenwerttafel bis 1 Mio. (${idx}): Wie schreibt man die Zahl aus ${ht} HT + ${zt} ZT + ${t} T + ${h} H + 0 Z + ${e} E mit Ziffern?`,
      `${num.toLocaleString('de-DE')}`,
      [`${(ht * 10000 + zt * 1000 + t * 100 + h * 10 + e).toLocaleString('de-DE')} (Null-Platzhalter weggelassen!)`, `${(num + 10).toLocaleString('de-DE')}`, `${(num + 90).toLocaleString('de-DE')}`],
      `Alle unbesetzten Stellen (wie 0 Z${zt === 0 ? ' oder 0 ZT' : ''}${t === 0 ? ' oder 0 T' : ''}) müssen unbedingt mit der Ziffer 0 besetzt werden!`,
      `Stellengerecht mit allen Null-Platzhaltern ergibt sich ${num.toLocaleString('de-DE')}.`
    );
  }
];

// ---------------- WELT 4.2: SCHRIFTLICH MAL & GETEILT ----------------
const MA_4_2_STATICS = [
  makeQ('🧮 Warum rückt bei der schriftlichen Multiplikation mit einer zweistelligen Zahl (z. B. 324 · 26) die Teilzeile für „· 2“ um eine Stelle nach links (bzw. bekommt hinten eine Null)?',
    '🧮 Weil die Ziffer 2 in „26“ für 2 ZEHNER (= 20) steht – man rechnet in dieser Zeile also eigentlich 324 · 20!',
    ['🧮 Nur damit die beiden Teilzeilen treppenförmig hübscher untereinander aussehen',
     '🧮 Man muss die Zeile für die Einer (· 6) nach links rücken und die Zehnerzeile rechtsbündig schreiben',
     '🧮 Das Einrücken verändert das Ergebnis überhaupt nicht'],
    '324 · 26 = 324 · 20 + 324 · 6: Die Null am Ende der Zehnerzeile stammt vom Faktor 20!',
    'Stellenwertgerechtes Einrücken bei mehrstelliger Multiplikation berücksichtigt, ob mit Zehnern (·10), Hundertern (·100) oder Einern multipliziert wird.'),
  makeQ('➗ Wo beginnt man – anders als bei Plus, Minus und Mal! – bei der SCHRIFTLICHEN DIVISION (z. B. 1.836 : 6) mit dem Rechnen, und wann muss im Ergebnis eine 0 stehen?',
    '➗ Man beginnt LINKS bei der höchsten Stelle! Passt der Teiler in eine heruntergeholte Stelle NICHT hinein (z. B. bei 618 : 6 in die 1), MUSS im Ergebnis zwingend eine 0 notiert werden (103, nicht 13)!',
    ['➗ Man beginnt wie bei Plus ganz rechts hinten bei den Einern',
     '➗ Wenn eine heruntergeholte Ziffer kleiner als der Teiler ist, überspringt man sie einfach ohne Null im Ergebnis (618 : 6 = 13 – klassischer Fehler!)',
     '➗ Eine schriftliche Division hat keine Umkehraufgabe zur Probe'],
    'Überschlags-Probe entlarvt den Null-Fehler sofort: 13 · 6 wäre nur 78, aber 103 · 6 = 618 ✓!',
    'Schriftliche Division arbeitet von links nach rechts; jede heruntergeholte Ziffer erzeugt genau eine Ergebnisziffer (notfalls 0!).'),
  makeQ('🚦 Welche vollständige Vorrang-Reihenfolge gilt in einem Term mit Klammern, Mal/Geteilt und Plus/Minus wie 50 − (12 + 8) : 4?',
    '🚦 1. Klammern zuerst (12 + 8 = 20) → 2. Punkt-vor-Strich (20 : 4 = 5) → 3. Strichrechnung (50 − 5 = 45)',
    ['🚦 Zuerst 8 : 4 = 2 trotz Klammer, dann 50 − 12 + 2 = 40',
     '🚦 Von links nach rechts: 50 − 12 = 38, + 8 = 46 und dann : 4',
     '🚦 Erst 50 − 12 = 38 und die Klammer ganz am Schluss'],
    'Goldene Rangordnung: Klammern haben allerhöchste Vorfahrt, danach Punkt-vor-Strich, danach von links nach rechts!',
    '50 − (12 + 8) : 4 = 50 − 20 : 4 = 50 − 5 = 45.'),
  makeQ('🕵️ Zahlenrätsel rückwärts lösen: „Ich denke mir eine Zahl, multipliziere sie mit 4, addiere 15 und erhalte 55.“ Wie findest du die gedachte Zahl systematisch?',
    '🕵️ Vom Endergebnis rückwärts mit den Umkehraufgaben in umgekehrter Reihenfolge: Erst 55 − 15 = 40, dann 40 : 4 = 10!',
    ['🕵️ Erst 55 : 4 rechnen und am Ende 15 abziehen',
     '🕵️ Genau dieselben Rechenzeichen auf 55 anwenden: 55 · 4 + 15 = 235',
     '🕵️ Solche Zahlenrätsel kann man nur durch stundenlanges Raten lösen'],
    'Wie beim Ausziehen von Schuhen und Socken: Was zuletzt dazukam (+ 15), wird zuerst rückgängig gemacht (− 15)!',
    'Rückwärtsrechnen mit Umkehroperationen: (55 − 15) : 4 = 40 : 4 = 10 (Probe vorwärts: 10 · 4 + 15 = 55 ✓).')
];

const MA_4_2_GENS = [
  (rng, idx) => {
    const mode = idx % 3;
    if (mode === 0) {
      const a = ((idx * 37) % 320) + 125; // 125..444
      const b = ((idx * 3) % 7) + 3;      // 3..9 (oder zweistellig)
      const twoDigit = idx % 2 === 0 ? b + 10 : b;
      const prod = a * twoDigit;
      return makeQ(
        `🧮 Schriftliche Multiplikation (${idx}): Berechne ${a} · ${twoDigit} = ?`,
        `${prod.toLocaleString('de-DE')}`,
        [`${(prod - a * (twoDigit >= 10 ? 9 : 1)).toLocaleString('de-DE')}`, `${(prod + 100).toLocaleString('de-DE')}`, `${(prod - 10).toLocaleString('de-DE')}`],
        `Kontrolliere die letzte Ziffer (${(a * twoDigit) % 10}) und mache einen kurzen Überschlag (${Math.round(a / 100) * 100} · ${twoDigit})!`,
        `${a} · ${twoDigit} = ${prod.toLocaleString('de-DE')}.`
      );
    }
    if (mode === 1) {
      // Gezielt auch Quotienten MIT mittlerer Null (z.B. 104, 205, 307) einbauen!
      const div = ((idx % 7) + 3); // 3..9
      const q = idx % 2 === 0 ? ((idx % 6) + 1) * 100 + ((idx % 8) + 2) : ((idx * 17) % 230) + 115;
      const dividend = div * q;
      const trapNoZero = Number(String(q).replace('0', ''));
      return makeQ(
        `➗ Schriftliche Division (${idx}): Berechne ${dividend.toLocaleString('de-DE')} : ${div} = ?`,
        `${q}`,
        [`${trapNoZero !== q ? trapNoZero : q - 10}`, `${q + 10}`, `${q - 1}`],
        `Achte beim Überschlag auf die Größenordnung (${dividend} : ${div} muss nahe bei ${Math.round(q / 100) * 100} liegen – mittlere Null nicht vergessen!)`,
        `${dividend.toLocaleString('de-DE')} : ${div} = ${q} (Probe: ${q} · ${div} = ${dividend.toLocaleString('de-DE')}).`
      );
    }
    // Zahlenrätsel rückwärts
    const x = (idx % 14) + 4;      // 4..17
    const mult = (idx % 5) + 3;    // 3..7
    const add = ((idx * 3) % 15) + 5;
    const end = x * mult + add;
    return makeQ(
      `🕵️ Gleichungsrätsel (${idx}): „Ich denke mir eine Zahl, nehme sie mal ${mult}, zähle ${add} dazu und erhalte ${end}.“ Wie heißt meine Zahl?`,
      `${x}`, [`${x + 2}`, `${end - add}`, `${Math.max(1, x - 1)}`],
      `Rechne vom Ergebnis ${end} rückwärts: Erst − ${add} (= ${end - add}), dann geteilt durch ${mult}!`,
      `(${end} − ${add}) : ${mult} = ${end - add} : ${mult} = ${x}.`
    );
  },
  (rng, idx) => {
    const k1 = (idx % 8) + 6;
    const k2 = (idx % 6) + 4;
    const mult = (idx % 5) + 3;
    const sub = (idx % 7) + 5;
    const res = (k1 + k2) * mult - sub;
    return makeQ(
      `🚦 Klammerregel (${idx}): Berechne (${k1} + ${k2}) · ${mult} − ${sub} = ?`,
      `${res}`,
      [`${k1 + k2 * mult - sub} (Klammer ignoriert!)`, `${(k1 + k2) * (mult - 1)}`, `${res + sub}`],
      `Klammer zuerst: (${k1} + ${k2}) = ${k1 + k2}, danach · ${mult} = ${(k1 + k2) * mult}, zuletzt − ${sub}!`,
      `(${k1} + ${k2}) · ${mult} − ${sub} = ${k1 + k2} · ${mult} − ${sub} = ${(k1 + k2) * mult} − ${sub} = ${res}.`
    );
  }
];

// ---------------- WELT 4.3: ZIRKEL, FLÄCHE & MASSSTAB ----------------
const MA_4_3_STATICS = [
  makeQ('🧭 Wie heißen die drei wichtigen Begriffe am Kreis – und welche Beziehung gilt zwischen Radius r und Durchmesser d?',
    '🧭 Mittelpunkt M (Einstichstelle des Zirkels), Radius r (Abstand M bis Kreislinie) und Durchmesser d = 2 · r (Strecke von Rand zu Rand DURCH M!)',
    ['🧭 Jede beliebige Strecke quer durch den Kreis, auch am Mittelpunkt vorbei, ist der Durchmesser d',
     '🧭 Der Radius r ist immer doppelt so lang wie der Durchmesser d',
     '🧭 Um einen Kreis mit Durchmesser d = 10 cm zu zeichnen, spannt man den Zirkel auf 10 cm ein (dann wäre d = 20 cm!)'],
    'Achtung Zirkel-Falle: Am Zirkel stellt man immer den RADIUS r ein! Für Durchmesser d = 10 cm muss der Zirkel also auf r = 5 cm eingestellt werden!',
    'Alle Punkte der Kreislinie haben vom Mittelpunkt M denselben Abstand r; für den Durchmesser durch M gilt d = 2 · r.'),
  makeQ('🔄 Was versteht man unter „Drehsymmetrie“ (z. B. bei einem dreiblättrigen Windrad oder Spielkarten wie Karo-König)?',
    '🔄 Dreht man die Figur um ihren Drehpunkt um weniger als eine volle Umdrehung (z. B. 120° oder 180°), deckt sie sich schon vorher exakt mit sich selbst!',
    ['🔄 Jede drehsymmetrische Figur (wie ein schräges Windrad oder der Buchstabe S) ist automatisch auch achsensymmetrisch zum Falten',
     '🔄 Drehsymmetrie bedeutet nur, dass jede Figur nach einer vollen 360°-Drehung wieder gleich aussieht (das tut jede Figur!)',
     '🔄 Drehsymmetrie gibt es nur bei Kreisen'],
    'Schau dir den Buchstaben „S“ oder ein 4-flügeliges Windrad an: Beim Falten passt es NICHT aufeinander, aber nach einer halben Drehung (180°) sieht es exakt gleich aus (punktsymmetrisch)!',
    'Drehsymmetrische Figuren kommen schon nach einem Bruchteil einer vollen Umdrehung (z. B. 90°, 120°, 180°) mit sich selbst zur Deckung.'),
  makeQ('🟩 Zwei verschiedene Rechtecke haben beide denselben Flächeninhalt von 12 Einheitsquadraten (z. B. 3×4 und 2×6). Haben sie dann automatisch auch denselben UMFANG?',
    '🟩 Nein! Das 3×4-Rechteck hat Umfang 14, das schmalere 2×6-Rechteck Umfang 16 (und 1×12 sogar Umfang 26) – gleicher Flächeninhalt bedeutet NICHT gleicher Umfang!',
    ['🟩 Ja, Figuren aus gleich vielen Einheitsquadraten haben immer exakt denselben Umfang',
     '🟩 Umfang und Flächeninhalt liefern bei jedem Rechteck immer dieselbe Zahl',
     '🟩 Das kompakte 3×4-Rechteck hat den größten Umfang von allen'],
    'Lege 4 kleine Quadrate einmal als 2×2-Quadrat (Umfang 8) und einmal als 1×4-Streifen (Umfang 10): Gleiche Fläche (4), verschiedener Rand!',
    'Flächeninhalt zählt die Einheitsquadrate im Inneren; Umfang misst die Außenkante – langgezogene Formen haben bei gleicher Fläche mehr Umfang.'),
  makeQ('🗺️ Was bedeuten ein verkleinernder Maßstab „1 : 100“ (Hausgrundriss) und ein vergrößernder Maßstab „5 : 1“ (Insektenzeichnung im Sachbuch)?',
    '🗺️ 1 : 100 heißt Verkleinerung (1 cm auf dem Plan = 100 cm = 1 m in echt) • 5 : 1 heißt Vergrößerung (5 cm im Bild = 1 cm am echten Insekt!)',
    ['🗺️ Bei beiden Maßstäben ist das Bild auf dem Papier fünfmal bzw. hundertmal größer als in Wirklichkeit',
     '🗺️ 5 : 1 bedeutet, dass die Ameise in Wirklichkeit fünfmal größer ist als auf dem Foto',
     '🗺️ Beim Vergrößern einer Figur im Maßstab 2 : 1 verdoppeln sich auch alle Eckwinkel (z. B. wird ein 90°-Rechteck zu 180°)'],
    'Erste Zahl = Bild, zweite Zahl = Wirklichkeit! (Und Winkel bleiben beim maßstäblichen Vergrößern/Verkleinern unverändert!)',
    '1 : n verkleinert die Wirklichkeit um den Faktor n; n : 1 stellt kleine Objekte n-fach vergrößert dar.')
];

const MA_4_3_GENS = [
  (rng, idx) => {
    const mode = idx % 3;
    if (mode === 0) {
      const rMm = ((idx % 12) + 3) * 5; // 15..70 mm
      const dMm = 2 * rMm;
      const askZirkel = idx % 2 === 0;
      return askZirkel
        ? makeQ(
            `🧭 Zirkel einstellen (${idx}): Du sollst einen Kreis mit dem DURCHMESSER d = ${fmtDE(dMm / 10)} cm (= ${dMm} mm) zeichnen. Auf welchen Abstand (Radius r) stellst du Zirkelspitze und Mine ein?`,
            `Auf r = ${fmtDE(rMm / 10)} cm (${rMm} mm)`,
            [`Auf ${fmtDE(dMm / 10)} cm (dann wird der Kreis doppelt so groß!)`, `Auf ${fmtDE((dMm * 2) / 10)} cm`, `Auf ${fmtDE((rMm + 10) / 10)} cm`],
            `Am Zirkel stellt man den Radius ein: Halbiere den Durchmesser d (${dMm} mm : 2)!`,
            `r = d : 2 = ${fmtDE(dMm / 10)} cm : 2 = ${fmtDE(rMm / 10)} cm.`
          )
        : makeQ(
            `🧭 Kreis-Muster (${idx}): Zwei gleich große Kreise mit je Radius r = ${rMm} mm berühren sich außen genau in einem Punkt. Wie weit sind ihre beiden Mittelpunkte M₁ und M₂ voneinander entfernt?`,
            `${dMm} mm (${fmtDE(dMm / 10)} cm)`,
            [`${rMm} mm`, `${4 * rMm} mm`, `${Math.round(rMm / 2)} mm`],
            `Von M₁ bis zum Berührpunkt ist es r, und vom Berührpunkt weiter bis M₂ noch einmal r!`,
            `Abstand M₁M₂ = r + r = ${rMm} mm + ${rMm} mm = ${dMm} mm.`
          );
    }
    if (mode === 1) {
      const a = (idx % 8) + 3;
      const b = ((idx * 3) % 7) + 2;
      const squares = a * b;
      const u = 2 * (a + b);
      return makeQ(
        `🟩 Flächenauslegen (${idx}): Eine Terrasse wird mit quadratischen Steinplatten ausgelegt: ${a} Reihen mit je ${b} Platten nebeneinander. Wie viele Platten bedecken die Fläche?`,
        `${squares} Platten`, [`${u} Platten (das ist der Umfang!)`, `${a + b} Platten`, `${squares * 2} Platten`],
        `Rechne Reihen mal Platten pro Reihe: ${a} · ${b}!`,
        `Flächeninhalt in Einheitsquadraten: ${a} · ${b} = ${squares} Platten.`
      );
    }
    const scales = [
      { s: 100, unit: 'm', factorToUnit: 1 },        // 1 cm = 100 cm = 1 m
      { s: 200, unit: 'm', factorToUnit: 2 },        // 1 cm = 2 m
      { s: 1000, unit: 'm', factorToUnit: 10 },      // 1 cm = 10 m
      { s: 10000, unit: 'm', factorToUnit: 100 },    // 1 cm = 100 m
      { s: 100000, unit: 'km', factorToUnit: 1 }     // 1 cm = 1 km
    ];
    const sc = scales[idx % scales.length];
    const cm = (idx % 8) + 3;
    const realVal = cm * sc.factorToUnit;
    return makeQ(
      `🗺️ Maßstab 1 : ${sc.s.toLocaleString('de-DE')} (${idx}): Auf dem Plan ist eine Strecke ${cm} cm lang. Wie lang ist sie in Wirklichkeit?`,
      `${realVal} ${sc.unit}`,
      [`${realVal * 10} ${sc.unit}`, `${fmtDE(realVal / 10, 1)} ${sc.unit}`, `${cm} ${sc.unit}`],
      `Bei 1 : ${sc.s.toLocaleString('de-DE')} entspricht 1 cm im Plan genau ${sc.s.toLocaleString('de-DE')} cm = ${sc.factorToUnit} ${sc.unit} in echt!`,
      `${cm} · ${sc.factorToUnit} ${sc.unit} = ${realVal} ${sc.unit}.`
    );
  }
];

// ---------------- WELT 4.4: HOHLMASSE & DATENANALYSE ----------------
const MA_4_4_STATICS = [
  makeQ('🧪 Welche Umrechnung gilt zwischen Liter (l) und Milliliter (ml) – und wie viel Milliliter sind 1/2 l, 1/4 l, 3/4 l und 1/8 l?',
    '🧪 1 l = 1.000 ml  ⇒  1/2 l = 500 ml • 1/4 l = 250 ml • 3/4 l = 750 ml • 1/8 l = 125 ml',
    ['🧪 1 l = 100 ml  ⇒  1/2 l = 50 ml und 1/4 l = 25 ml',
     '🧪 1/4 l = 400 ml und 3/4 l = 340 ml (Bruchstrich ist kein Komma!)',
     '🧪 1/8 l ist doppelt so viel wie 1/4 l'],
    'Häufiger Denkfehler: 1/4 Liter sind NICHT 400 ml, sondern 1.000 ml : 4 = 250 ml (und die Hälfte davon ist 1/8 l = 125 ml)!',
    'Die Vorsilbe „Milli“ bedeutet Tausendstel: 1 l = 1.000 ml.'),
  makeQ('📊 Woran muss man beim Vergleichen zweier Balken- oder Säulendiagramme zuerst auf den Achsen genau hinschauen?',
    '📊 Auf die Achsenskalierung (Einteilung): Steht ein Kästchen im einen Diagramm für 1 Stimme und im anderen für 10 Stimmen, täuscht ein bloßer Blick auf die Balkenlänge!',
    ['📊 Immer nur darauf, welcher Balken bunter ausgemalt ist – die Zahlen an der Achse sind unwichtig',
     '📊 Ein doppelt so hoher Balken in zwei verschiedenen Zeitungen bedeutet ohne Blick auf die Achse garantiert dieselbe Anzahl',
     '📊 Balkendiagramme (waagerecht) zeigen andere Zahlen als Säulendiagramme (senkrecht)'],
    'Auch eine Achse, die nicht bei 0, sondern erst bei 90 beginnt, lässt kleine Unterschiede riesig aussehen!',
    'Diagramme immer über die Achsenbeschriftung und Schrittweite ablesen, statt nur optisch Balkenlängen zu schätzen.'),
  makeQ('🌳 Wozu zeichnet man bei mehrstufigen Zufalls- oder Auswahlaufgaben (z. B. zweimal Ziehen oder Menüwahl) ein „Baumdiagramm“?',
    '🌳 Es stellt alle möglichen Abläufe Stufe für Stufe übersichtlich dar, sodass keine Kombination vergessen oder doppelt gezählt wird',
    ['🌳 Ein Baumdiagramm eignet sich nur zum Messen der Höhe echter Waldbäume im Sachunterricht',
     '🌳 Am Ende eines Baumdiagramms gibt es immer genau vier Äste, egal worum es geht',
     '🌳 Ein Baumdiagramm verrät im Voraus sicher, welche Lottozahl morgen gezogen wird'],
    'Anzahl der Endspitzen (Blätter) ganz rechts im Baumdiagramm = Gesamtzahl aller möglichen Ausgänge!',
    'Jede Verzweigungsstufe steht für eine Entscheidung oder Ziehung; jeder Pfad von der Wurzel bis zur Spitze beschreibt genau einen Ausgang.'),
  makeQ('🎲 In Säckchen A liegen 2 rote von 4 Murmeln (2/4), in Säckchen B liegen 3 rote von 10 Murmeln (3/10). Wo hast du blind gezogen die BESSERE Chance auf eine rote Murmel?',
    '🎲 In Säckchen A! Dort ist genau die Hälfte rot (2 von 4 = 50 %), in Säckchen B dagegen weniger als die Hälfte (nur 3 von 10 = 30 %)!',
    ['🎲 In Säckchen B, weil dort 3 rote Murmeln drinliegen und 3 mehr ist als 2 (Gesamtzahl der Nieten vergessen!)',
     '🎲 In beiden Säckchen ist die Gewinnchance exakt gleich groß',
     '🎲 Man kann Gewinnchancen zweier Säckchen grundsätzlich nicht vergleichen'],
    'Nicht nur die Anzahl der Gewinne zählen – immer das Verhältnis „günstige rote Murmeln ZU allen Murmeln im Säckchen“ vergleichen!',
    'In A ist jede zweite Murmel rot (Hälfte), in B stehen 3 roten Murmeln 7 andersfarbige Nieten gegenüber.')
];

const MA_4_4_GENS = [
  (rng, idx) => {
    const mode = idx % 3;
    if (mode === 0) {
      const glassMl = pick(rng, [125, 200, 250]);
      const liters = pick(rng, [1, 2, 3]);
      const totalMl = liters * 1000;
      const count = totalMl / glassMl;
      return makeQ(
        `🧃 Hohlmaße im Alltag (${idx}): Aus einem Getränkespender mit ${liters} l (= ${totalMl.toLocaleString('de-DE')} ml) Apfelschorle werden Becher zu je ${glassMl} ml randvoll eingeschenkt. Wie viele volle Becher ergibt das?`,
        `${count} Becher`,
        [`${count / 2} Becher`, `${count * 2} Becher`, `${Math.round(count + 4)} Becher`],
        `Überlege erst, wie viele ${glassMl}-ml-Becher in 1 Liter (1.000 ml) passen (${1000 / glassMl} Stück), und nimm das mal ${liters}!`,
        `${totalMl} ml : ${glassMl} ml = ${count} volle Becher.`
      );
    }
    if (mode === 1) {
      const fracs = [
        { label: '1/4 l', ml: 250 },
        { label: '1/2 l', ml: 500 },
        { label: '3/4 l', ml: 750 },
        { label: '1/8 l', ml: 125 },
        { label: '1 1/4 l', ml: 1250 },
        { label: '1 3/4 l', ml: 1750 }
      ];
      const f = fracs[idx % fracs.length];
      const addMl = pick(rng, [150, 200, 250, 300, 350]);
      const sum = f.ml + addMl;
      return makeQ(
        `🧪 Messbecher mischen (${idx}): Für einen Fruchtpunsch mischst du ${f.label} Orangensaft und ${addMl} ml Traubensaft zusammen. Wie viele Milliliter Punsch sind im Krug?`,
        `${sum.toLocaleString('de-DE')} ml`,
        [`${(sum - 100).toLocaleString('de-DE')} ml`, `${(addMl + 400).toLocaleString('de-DE')} ml`, `${(sum + 250).toLocaleString('de-DE')} ml`],
        `Wandle ${f.label} zuerst in Milliliter um (${f.ml} ml) und addiere ${addMl} ml!`,
        `${f.label} = ${f.ml} ml  ⇒  ${f.ml} ml + ${addMl} ml = ${sum.toLocaleString('de-DE')} ml.`
      );
    }
    // Mehrstufige Sachaufgabe mit Preis / Eintritt / Tabelle
    const kids = (idx % 5) + 3;    // 3..7 Kinder
    const kidPrice = (idx % 4) + 4; // 4..7 €
    const adults = 2;
    const adultPrice = kidPrice + 4;
    const totalEuro = kids * kidPrice + adults * adultPrice;
    return makeQ(
      `🎟️ Tabellen-Sachaufgabe (${idx}): Im Naturkundemuseum kostet der Eintritt ${kidPrice} € pro Kind und ${adultPrice} € pro Erwachsenen. Wie viel bezahlen ${adults} Erwachsene und ${kids} Kinder zusammen?`,
      `${totalEuro} €`,
      [`${(kids + adults) * kidPrice} € (Erwachsenenpreis nicht beachtet!)`, `${totalEuro + kidPrice} €`, `${kidPrice + adultPrice} €`],
      `Rechne getrennt: Kinder (${kids} · ${kidPrice} € = ${kids * kidPrice} €) plus Erwachsene (${adults} · ${adultPrice} € = ${adults * adultPrice} €)!`,
      `${kids * kidPrice} € + ${adults * adultPrice} € = ${totalEuro} €.`
    );
  },
  (rng, idx) => {
    const soup = (idx % 3) + 2;    // 2..4 Vorspeisen
    const main = ((idx + 1) % 4) + 2; // 2..5 Hauptgerichte
    const dessert = (idx % 2) + 2; // 2..3 Desserts
    const paths = soup * main * dessert;
    return makeQ(
      `🌳 Dreistufiges Baumdiagramm (${idx}): In der Mensa wählt man aus ${soup} Vorspeisen, ${main} Hauptgerichten und ${dessert} Nachtischen je eines aus. Wie viele verschiedene 3-Gänge-Menüs (Pfade im Baumdiagramm) gibt es?`,
      `${paths} Menüs`,
      [`${soup + main + dessert} Menüs (Stufen addiert statt multipliziert!)`, `${soup * main + dessert} Menüs`, `${paths * 2} Menüs`],
      `Zähle die Verzweigungen über alle 3 Stufen mit mal: ${soup} · ${main} · ${dessert}!`,
      `Nach der Produktregel im Baumdiagramm gibt es ${soup} · ${main} · ${dessert} = ${paths} mögliche Pfade.`
    );
  }
];

const MATHE_14_BANKS = {
  ma_1_1: { statics: MA_1_1_STATICS, gens: MA_1_1_GENS },
  ma_1_2: { statics: MA_1_2_STATICS, gens: MA_1_2_GENS },
  ma_1_3: { statics: MA_1_3_STATICS, gens: MA_1_3_GENS },
  ma_1_4: { statics: MA_1_4_STATICS, gens: MA_1_4_GENS },
  ma_2_1: { statics: MA_2_1_STATICS, gens: MA_2_1_GENS },
  ma_2_2: { statics: MA_2_2_STATICS, gens: MA_2_2_GENS },
  ma_2_3: { statics: MA_2_3_STATICS, gens: MA_2_3_GENS },
  ma_2_4: { statics: MA_2_4_STATICS, gens: MA_2_4_GENS },
  ma_3_1: { statics: MA_3_1_STATICS, gens: MA_3_1_GENS },
  ma_3_2: { statics: MA_3_2_STATICS, gens: MA_3_2_GENS },
  ma_3_3: { statics: MA_3_3_STATICS, gens: MA_3_3_GENS },
  ma_3_4: { statics: MA_3_4_STATICS, gens: MA_3_4_GENS },
  ma_4_1: { statics: MA_4_1_STATICS, gens: MA_4_1_GENS },
  ma_4_2: { statics: MA_4_2_STATICS, gens: MA_4_2_GENS },
  ma_4_3: { statics: MA_4_3_STATICS, gens: MA_4_3_GENS },
  ma_4_4: { statics: MA_4_4_STATICS, gens: MA_4_4_GENS }
};

export function getMathe14QuestionsV34(campaignKey, worldId, targetCount = 100) {
  const bankKey = `${campaignKey}_${worldId}`;
  const entry = MATHE_14_BANKS[bankKey];
  if (!entry) return null;
  return assembleHybridDeck(`v34_m14_${bankKey}`, entry.statics, entry.gens, targetCount);
}