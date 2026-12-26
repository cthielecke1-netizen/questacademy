// js/mathe58V34.js
// QuestAcademy v3.4 – Mathe-Etappe 2: Vollständiger Aufgaben-Ausbau für Mathematik Klasse 5 bis 8
// Längen-ausbalancierte Konzept-, Geometrie-, Algebra- und Kopfrechenaufgaben für alle 16 Welten (ma_5_1..ma_8_4)

import { makeQ, pick, randInt, fmtDE, assembleHybridDeck } from './questionEngineV3.js';

function gcd(a, b) {
  let x = Math.abs(a), y = Math.abs(b);
  while (y) { const t = y; y = x % y; x = t; }
  return x || 1;
}

/* ============================================================================
   MATHEMATIK KLASSE 5 (ma_5_1 bis ma_5_4)
   ============================================================================ */

// ---------------- WELT 5.1: RECHENGESETZE & PRIMZAHLEN ----------------
const MA_5_1_STATICS = [
  makeQ('Worin unterscheiden sich Kommutativgesetz, Assoziativgesetz und Distributivgesetz beim vorteilhaften Kopfrechnen?',
    'Kommutativ: Summanden/Faktoren vertauschen (a+b = b+a) • Assoziativ: Klammern bei reinem + oder reinem · umsetzen • Distributiv: Faktor auf Klammer verteilen a·(b+c) = a·b + a·c',
    ['Das Kommutativgesetz gilt auch unverändert für Subtraktion und Division (z. B. 12 − 5 = 5 − 12)',
     'Das Distributivgesetz erlaubt es, bei a + (b · c) die Addition einfach auf beide Faktoren zu verteilen',
     'Alle drei Gesetze bedeuten nur, dass man Rechnungen immer stur von links nach rechts lösen muss'],
    'Vorsicht: Bei Minus und Geteilt gilt KEIN Vertauschungsgesetz! Vorteilhaftes Ausklammern wie 7·18 + 7·2 = 7·(18+2) = 140 nutzt das Distributivgesetz rückwärts!',
    'Die drei Rechengesetze ermöglichen geschickte Rechenvorteile (Zehner-/Hunderterergänzung und Ausmultiplizieren/Ausklammern).'),
  makeQ('Was bedeuten Basis und Exponent in der Potenz 3⁴ – und welchen Wert haben Sonderpotenzen wie 5¹ oder 10³?',
    'Basis 3 wird 4-mal als Faktor mit sich selbst multipliziert: 3·3·3·3 = 81; außerdem gilt 5¹ = 5 und 10³ = 1.000 (1 mit 3 Nullen!)',
    ['3⁴ bedeutet einfach 3 · 4 = 12, und 10³ hat den Wert 30',
     'Basis und Exponent dürfen beliebig vertauscht werden, denn 3⁴ und 4³ sind gleich groß',
     'Bei Zehnerpotenzen wie 10⁴ gibt der Exponent die Gesamtstellenzahl statt der Anzahl der Nullen an'],
    'Merke für Zehnerpotenzen: 10ⁿ ist eine 1 mit genau n Nullen dahinter (10² = 100, 10³ = 1.000, 10⁶ = 1.000.000)!',
    'Potenzen fassen gleiche Faktoren zusammen (aⁿ = a · a · ... · a); in Termen hat Potenzieren sogar noch Vorrang vor Punktrechnung!'),
  makeQ('Wie prüft man mit Quersummen- und Endstellenregeln schnell die Teilbarkeit durch 3, durch 9, durch 4 und durch 6?',
    'Durch 3 (bzw. 9): Quersumme durch 3 (bzw. 9) teilbar • durch 4: die Zahl aus den letzten ZWEI Ziffern durch 4 teilbar • durch 6: gerade UND Quersumme durch 3 teilbar!',
    ['Durch 3 und 9 sind genau alle Zahlen teilbar, die hinten auf die Ziffer 3, 6 oder 9 enden',
     'Durch 4 ist jede Zahl teilbar, deren letzte einzelne Ziffer eine 4 oder 8 ist (Gegenbeispiel: 14!)',
     'Jede Zahl, die durch 3 teilbar ist, ist automatisch auch durch 9 und durch 6 teilbar'],
    'Teste 716 auf Teilbarkeit durch 4: Da 100 immer durch 4 teilbar ist, entscheiden nur die letzten zwei Ziffern (16 : 4 = 4 ✓)!',
    'Quersummenregeln gelten für 3 und 9; Endziffernregeln (letzte 2 Ziffern) gelten für 4 und 25; Teilbarkeit durch 6 erfordert Teilbarkeit durch 2 UND 3.'),
  makeQ('Was ist eine „Primzahl“ – warum gehört die 1 NICHT dazu und welche ist die einzige gerade Primzahl?',
    'Eine natürliche Zahl mit GENAU ZWEI verschiedenen Teilern (1 und sich selbst); die 1 hat nur einen Teiler, und die 2 ist die einzige gerade Primzahl!',
    ['Die Zahl 1 ist die kleinste Primzahl, und alle ungeraden Zahlen wie 9, 15 und 21 sind Primzahlen',
     'Es gibt keine einzige gerade Primzahl, weil alle geraden Zahlen mindestens vier Teiler haben',
     'Ab der Zahl 100 hört die Reihe der Primzahlen vollständig auf'],
    'Erste Primzahlen bis 30: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29 (Achtung: 9 = 3·3, 15 = 3·5, 21 = 3·7, 27 = 3·9 sind zusammengesetzt)!',
    'Jede natürliche Zahl > 1 ist entweder selbst eine Primzahl oder lässt sich eindeutig als Produkt von Primzahlen schreiben (Primfaktorzerlegung).'),
  makeQ('Worin besteht der Unterschied zwischen dem größten gemeinsamen Teiler ggT(a; b) und dem kleinsten gemeinsamen Vielfachen kgV(a; b)?',
    'Der ggT teilt beide Zahlen ohne Rest (ggT ≤ kleinere Zahl, z. B. zum Brüchekürzen); das kgV ist durch beide teilbar (kgV ≥ größere Zahl, z. B. als Hauptnenner)!',
    ['Der ggT zweier Zahlen ist immer größer als ihr kgV',
     'Sind zwei Zahlen teilerfremd (wie 8 und 9), dann existiert weder ein ggT noch ein kgV',
     'Das kgV zweier Zahlen ist ausnahmslos immer ihr Produkt a · b (Gegenbeispiel: kgV(6; 4) = 12, nicht 24!)'],
    'Bei teilerfremden Zahlen (z. B. 8 und 9) ist ggT(8; 9) = 1 und kgV(8; 9) = 8 · 9 = 72; allgemein gilt stets ggT(a; b) · kgV(a; b) = a · b!',
    'ggT sucht den größten gemeinsamen Baustein; kgV sucht den ersten gemeinsamen Treffpunkt beider Vielfachenreihen.')
];

const MA_5_1_GENS = [
  (rng, idx) => {
    const mode = idx % 3;
    if (mode === 0) {
      const f = (idx % 7) + 3; // 3..9
      const a = ((idx * 7) % 60) + 15;
      const b = 100 - a;
      const res = f * 100;
      return makeQ(
        `Distributivgesetz vorteilhaft nutzen (${idx}): Berechne geschickt durch Ausklammern: ${f} · ${a} + ${f} · ${b} = ?`,
        `${res}`, [`${res + f * 10}`, `${f * a + b}`, `${f * f * 100}`],
        `Klammere den gemeinsamen Faktor ${f} aus: ${f} · (${a} + ${b}) = ${f} · 100!`,
        `Nach dem Distributivgesetz gilt ${f} · ${a} + ${f} · ${b} = ${f} · (${a} + ${b}) = ${f} · 100 = ${res}.`
      );
    }
    if (mode === 1) {
      const powers = [
        [2, 5, 32], [2, 6, 64], [3, 3, 27], [3, 4, 81], [4, 3, 64],
        [5, 3, 125], [6, 2, 36], [7, 2, 49], [10, 4, 10000], [2, 7, 128]
      ];
      const [base, exp, val] = powers[idx % powers.length];
      const add = (idx % 8) + 3;
      return makeQ(
        `Potenz vor Punkt vor Strich (${idx}): Welchen Wert hat der Term ${add} + ${base}^${exp}?`,
        `${ (add + val).toLocaleString('de-DE') }`,
        [`${ (add + base * exp).toLocaleString('de-DE') } (${base}·${exp} statt Potenz gerechnet!)`, `${ Math.pow(add + base, exp).toLocaleString('de-DE') }`, `${ (val - add).toLocaleString('de-DE') }`],
        `Berechne zuerst die Potenz ${base}^${exp} = ${val.toLocaleString('de-DE')} und addiere dann ${add}!`,
        `${base}^${exp} = ${val.toLocaleString('de-DE')}, somit ergibt ${add} + ${val.toLocaleString('de-DE')} = ${(add + val).toLocaleString('de-DE')}.`
      );
    }
    const pairs = [
      [12, 18], [8, 12], [15, 20], [14, 21], [16, 24], [9, 15], [10, 25], [18, 24], [12, 20], [6, 15]
    ];
    const [a, b] = pairs[idx % pairs.length];
    const g = gcd(a, b);
    const k = (a * b) / g;
    const askKgv = Math.floor(idx / 3) % 2 === 0;
    return askKgv
      ? makeQ(`Vielfache & Teiler (${idx}): Bestimme das kleinste gemeinsame Vielfache kgV(${a}; ${b})!`, `${k}`, [`${a * b}`, `${g}`, `${k * 2}`], `Gehe die Vielfachen von ${Math.max(a, b)} durch, bis eines auch durch ${Math.min(a, b)} teilbar ist!`, `kgV(${a}; ${b}) = ${k} (und ggT(${a}; ${b}) = ${g}).`)
      : makeQ(`Vielfache & Teiler (${idx}): Bestimme den größten gemeinsamen Teiler ggT(${a}; ${b})!`, `${g}`, [`${k}`, `${g * 2}`, `1`], `Welche größte Zahl steckt sowohl in ${a} als auch in ${b} als Teiler?`, `ggT(${a}; ${b}) = ${g}.`);
  },
  (rng, idx) => {
    // Primfaktorzerlegung & Teilbarkeit durch 3/9/4
    const composites = [
      { n: 24, pf: '2 · 2 · 2 · 3 (= 2³ · 3)', w1: '4 · 6 (4 und 6 sind keine Primzahlen!)', w2: '2 · 2 · 6', w3: '3 · 8' },
      { n: 36, pf: '2 · 2 · 3 · 3 (= 2² · 3²)', w1: '4 · 9 (keine Primfaktoren!)', w2: '2 · 3 · 6', w3: '2 · 2 · 9' },
      { n: 45, pf: '3 · 3 · 5 (= 3² · 5)', w1: '5 · 9 (9 ist keine Primzahl!)', w2: '3 · 15', w3: '1 · 45' },
      { n: 60, pf: '2 · 2 · 3 · 5 (= 2² · 3 · 5)', w1: '6 · 10 (keine Primzahlen!)', w2: '4 · 3 · 5', w3: '2 · 30' },
      { n: 72, pf: '2 · 2 · 2 · 3 · 3 (= 2³ · 3²)', w1: '8 · 9 (keine Primzahlen!)', w2: '2 · 4 · 9', w3: '2 · 6 · 6' },
      { n: 90, pf: '2 · 3 · 3 · 5 (= 2 · 3² · 5)', w1: '9 · 10 (keine Primzahlen!)', w2: '2 · 5 · 9', w3: '3 · 30' }
    ];
    const c = composites[idx % composites.length];
    return makeQ(
      `Primfaktorzerlegung (${idx}): Welche Zerlegung stellt die Zahl ${c.n} vollständig als Produkt aus lauter PRIMZAHLEN dar?`,
      c.pf, [c.w1, c.w2, c.w3],
      'Prüfe jeden einzelnen Faktor: Zahlen wie 4, 6, 8, 9, 10 oder 15 müssen noch weiter zerlegt werden!',
      `Vollständige Primfaktorzerlegung von ${c.n}: ${c.pf}.`
    );
  }
];

// ---------------- WELT 5.2: BRÜCHE & DEZIMALZAHLEN I ----------------
const MA_5_2_STATICS = [
  makeQ('Was ändert sich am Wert eines Bruchs (der markierten Fläche auf dem Bruchstreifen), wenn man ihn erweitert oder kürzt (z. B. 2/3 = 8/12)?',
    'Der Wert des Bruchs bleibt EXAKT GLEICH – beim Erweitern wird die Einteilung nur feiner, beim Kürzen gröber!',
    ['Beim Erweitern mit 4 wird der Wert des Bruchs viermal so groß wie vorher',
     'Beim Kürzen durch 2 halbiert sich der Wert des Bruchs auf dem Zahlenstrahl',
     'Erweitern bedeutet, im Zähler und im Nenner dieselbe Zahl zu addieren (z. B. 2/3 → 4/5 – falsch!)'],
    'Zwei Drittel einer Pizza sind exakt genauso viel Pizza wie acht Zwölftel derselben Pizza!',
    'Erweitern (Zähler UND Nenner · k) sowie Kürzen (Zähler UND Nenner : k) verändern nur die Darstellung, nicht den Punkt auf dem Zahlenstrahl.'),
  makeQ('Wie vergleicht man zwei Brüche OHNE Umrechnen sofort, wenn sie a) denselben Nenner haben (3/7 vs. 5/7) oder b) denselben Zähler haben (3/5 vs. 3/8)?',
    'a) Gleicher Nenner: größerer Zähler ist größer (5/7 > 3/7) • b) Gleicher Zähler: KLEINERER Nenner ist größer (3/5 > 3/8, weil Fünftel-Stücke größer sind als Achtel-Stücke!)',
    ['Sowohl bei gleichem Zähler als auch bei gleichem Nenner gewinnt immer die größere Zahl unten im Nenner (3/8 > 3/5)',
     'Man kann Brüche mit verschiedenem Nenner grundsätzlich niemals der Größe nach ordnen',
     '3/5 und 3/8 sind gleich groß, weil beide den Zähler 3 besitzen'],
    'Teilst du eine Torte durch 5 statt durch 8, ist jedes einzelne Stück größer – also sind 3 Fünftel mehr als 3 Achtel!',
    'Je mehr Teile man aus einem Ganzen schneidet (größerer Nenner), desto kleiner wird ein einzelnes Teilstück.'),
  makeQ('Worin besteht der Unterschied zwischen einem „echten Bruch“, einem „unechten Bruch“ und einer „gemischten Zahl“?',
    'Echter Bruch: Zähler < Nenner (< 1, z. B. 3/4) • Unechter Bruch: Zähler ≥ Nenner (≥ 1, z. B. 11/4) – er lässt sich als gemischte Zahl 2 3/4 schreiben!',
    ['Unechter Bruch bedeutet einen Rechenfehler, bei dem eine 0 im Nenner steht',
     '2 3/4 (zwei Dreiviertel) bedeutet das Produkt 2 · 3/4 = 6/4 statt der Summe 2 + 3/4 = 11/4',
     'Jeder echte Bruch ist größer als 1'],
    'In 11 Vierteln stecken 2 ganze Pizzen (= 8/4) und es bleiben noch 3/4 übrig → 11/4 = 2 3/4!',
    'Gemischte Zahlen schreiben Ganze plus echten Restbruch: a b/c = (a · c + b) / c.'),
  makeQ('Wie heißen die ersten drei Stellen rechts hinter dem Komma einer Dezimalzahl (z. B. bei 4,307) – und welche Nullen darf man bei Kommazahlen weglassen?',
    'Zehntel (z), Hundertstel (h), Tausendstel (t); Endnullen ganz rechts HINTER dem Komma ändern den Wert nicht (0,500 = 0,5), Nullen ZWISCHEN Komma und Ziffer aber schon (0,05 ≠ 0,5)!',
    ['0,7 ist kleiner als 0,68, weil 7 kleiner als 68 ist (häufigster Dezimal-Trugschluss!)',
     'Direkt rechts neben dem Komma stehen die Einer, danach die Zehntel und Hundertstel',
     'Bei 4,07 darf man die Null weglassen und 4,7 schreiben'],
    'Vergleiche Dezimalzahlen stellenweise von links nach rechts (oder fülle auf gleich viele Nachkommastellen auf: 0,70 > 0,68)!',
    '4,307 = 4 Einer + 3 Zehntel + 0 Hundertstel + 7 Tausendstel; 0,7 = 0,70 ist größer als 0,68.')
];

const MA_5_2_GENS = [
  (rng, idx) => {
    const mode = idx % 3;
    if (mode === 0) {
      const whole = (idx % 5) + 1;    // 1..5 Ganze
      const den = pick(rng, [3, 4, 5, 6, 8]);
      const rem = (idx % (den - 1)) + 1;
      const improper = whole * den + rem;
      const toImproper = Math.floor(idx / 3) % 2 === 0;
      return toImproper
        ? makeQ(
            `Gemischte Zahl → unechter Bruch (${idx}): Schreibe ${whole} ${rem}/${den} als unechten Bruch!`,
            `${improper}/${den}`,
            [`${whole + rem}/${den}`, `${whole * rem}/${den}`, `${improper}/${den * whole}`],
            `Jedes Ganze hat ${den}/${den} → rechne (${whole} · ${den} + ${rem}) / ${den}!`,
            `${whole} Ganze sind ${whole * den}/${den}, plus ${rem}/${den} ergibt ${improper}/${den}.`
          )
        : makeQ(
            `Unechter Bruch → gemischte Zahl (${idx}): Wandle ${improper}/${den} in eine gemischte Zahl um!`,
            `${whole} ${rem}/${den}`,
            [`${whole + 1} ${rem}/${den}`, `${rem} ${whole}/${den}`, `${whole} ${den - rem}/${den}`],
            `Teile mit Rest: ${improper} : ${den} = ${whole} Rest ${rem}!`,
            `In ${improper}/${den} stecken ${whole} Ganze (${whole * den}/${den}) und noch ${rem}/${den} → ${whole} ${rem}/${den}.`
          );
    }
    if (mode === 1) {
      // Vollständiges Kürzen
      const basePairs = [[2, 3], [3, 4], [2, 5], [3, 5], [4, 5], [3, 7], [5, 8], [7, 9]];
      const [z, n] = basePairs[idx % basePairs.length];
      const k = ((idx % 6) + 3); // Faktor 3..8
      return makeQ(
        `Brüche vollständig kürzen (${idx}): Kürze den Bruch ${z * k}/${n * k} so weit wie möglich!`,
        `${z}/${n}`,
        [`${z * 2}/${n * 2} (noch nicht vollständig gekürzt!)`, `${z}/${n * k}`, `${n}/${z}`],
        `Suche den größten gemeinsamen Teiler ggT(${z * k}; ${n * k}) = ${k} und teile Zähler sowie Nenner durch ${k}!`,
        `(${z * k} : ${k}) / (${n * k} : ${k}) = ${z}/${n}.`
      );
    }
    // Dezimalzahlen-Größenvergleich (Klassiker-Falle: mehr Nachkommastellen != größer!)
    const e = idx % 6;
    const zDigit = (idx % 7) + 2; // 2..8
    const bigDec = `${e},${zDigit}`;
    const smallLong = `${e},${zDigit - 1}9`;
    const smallLong2 = `${e},${zDigit - 1}85`;
    const smallerZero = `${e},0${zDigit}`;
    return makeQ(
      `Dezimalzahlen vergleichen (${idx}): Welche dieser vier Kommazahlen ist die GRÖSSTE?`,
      bigDec, [smallLong, smallLong2, smallerZero],
      `Fülle alle Zahlen gedanklich mit Endnullen auf Tausendstel auf (${bigDec}00 vs. ${smallLong}0) und vergleiche zuerst die Zehntelstelle!`,
      `${bigDec} (= ${bigDec}00) hat an der Zehntelstelle ${zDigit} und ist damit größer als ${smallLong} (= ${smallLong}0).`
    );
  },
  (rng, idx) => {
    const units = [
      { total: 60, unit: 'Minuten (1 h)', denoms: [2, 3, 4, 5, 6, 10, 12] },
      { total: 100, unit: 'cm (1 m)', denoms: [2, 4, 5, 10, 20, 25] },
      { total: 1000, unit: 'g (1 kg)', denoms: [2, 4, 5, 8, 10] }
    ];
    const u = units[idx % units.length];
    const d = u.denoms[idx % u.denoms.length];
    const z = ((idx * 3) % (d - 1)) + 1;
    const val = (u.total / d) * z;
    return makeQ(
      `Bruchteile von Größen (${idx}): Wie viel sind ${z}/${d} von ${u.total} ${u.unit}?`,
      `${val} ${u.unit.split(' ')[0]}`,
      [`${u.total / d} ${u.unit.split(' ')[0]}`, `${val + u.total / d} ${u.unit.split(' ')[0]}`, `${Math.round((u.total * d) / z)} ${u.unit.split(' ')[0]}`],
      `Durch den Nenner ${d} teilen (= ${u.total / d}) und mit dem Zähler ${z} multiplizieren!`,
      `1/${d} von ${u.total} sind ${u.total / d}; daher sind ${z}/${d} genau ${z} · ${u.total / d} = ${val} ${u.unit.split(' ')[0]}.`
    );
  }
];

// ---------------- WELT 5.3: WINKEL, KOORDINATEN & QUADER ----------------
const MA_5_3_STATICS = [
  makeQ('Wie werden Winkel nach ihrer Gradgröße α eingeteilt (spitz, recht, stumpf, gestreckt, überstumpf, Vollwinkel)?',
    'Spitz: 0° < α < 90° • Recht: α = 90° • Stumpf: 90° < α < 180° • Gestreckt: α = 180° • Überstumpf: 180° < α < 360° • Vollwinkel: α = 360°',
    ['Spitzer Winkel liegt zwischen 90° und 180°, stumpfer Winkel zwischen 0° und 90°',
     'Ein gestreckter Winkel hat 90° und ein Vollwinkel hat 180°',
     'Verlängert man die beiden Schenkel eines Winkels mit dem Lineal, verdoppelt sich seine Gradzahl'],
    'Wichtiger Merksatz: Die Größe eines Winkels hängt nur von der DREHÖFFNUNG zwischen den Schenkeln ab – NICHT von der gezeichneten Schenkellänge!',
    'Auf dem Geodreieck gibt es zwei gegenläufige Skalen (0°–180°): Prüfe vor dem Ablesen immer erst optisch „spitzer (< 90°) oder stumpfer (> 90°) als die Ecke?“!'),
  makeQ('Welche Koordinaten haben Punkte, die direkt AUF der x-Achse bzw. direkt AUF der y-Achse im Koordinatensystem liegen?',
    'Auf der x-Achse (Rechtsachse) ist die y-Koordinate immer 0: P(x | 0) • auf der y-Achse (Hochachse) ist die x-Koordinate immer 0: Q(0 | y) • Ursprung: O(0 | 0)',
    ['Auf der x-Achse gilt immer P(0 | x) und auf der y-Achse immer Q(y | 0)',
     'Punkte mit einer 0 in den Koordinaten lassen sich nicht ins Koordinatensystem einzeichnen',
     'P(3 | 5) und P(5 | 3) bezeichnen denselben Punkt im 1. Quadranten'],
    'P(x | y): Zuerst x nach rechts, dann y nach oben! Bei P(4 | 0) gehst du 4 nach rechts und 0 nach oben → liegt direkt auf der x-Achse!',
    'Die Reihenfolge im geordneten Zahlenpaar (x | y) ist fest: Erst Rechtswert (Abszisse), dann Hochwert (Ordinate).'),
  makeQ('Wie berechnet man Umfang U und Flächeninhalt A eines Rechtecks (Seiten a, b) sowie Oberfläche O und Volumen V eines Quaders (Kanten a, b, c)?',
    'Rechteck: U = 2·(a + b) und A = a · b • Quader: O = 2·(a·b + b·c + a·c) (alle 6 Rechtecksflächen außen!) und V = a · b · c',
    ['Beim Quader sind Oberfläche O und Volumen V beide gleich a · b · c',
     'Die Oberfläche eines Würfels der Kantenlänge a beträgt O = 4 · a² (nein: 6 Quadrate → O = 6 · a²!)',
     'Verdoppelt man die Kantenlänge a eines Würfels, verdoppelt sich auch sein Volumen V (nein: 2·2·2 = 8-faches Volumen!)'],
    'Spezialfall Würfel (alle Kanten = a): Oberfläche O = 6 · a² (6 gleiche Quadrate), Volumen V = a³ = a · a · a, Gesamtkantenlänge = 12 · a!',
    'Umfang = Längeneinheit (cm), Fläche/Oberfläche = Flächeneinheit (cm²), Volumen = Raumeinheit (cm³).')
];

const MA_5_3_GENS = [
  (rng, idx) => {
    const mode = idx % 3;
    if (mode === 0) {
      // Rechteck Rückwärtsaufgabe: Fläche oder Umfang gegeben, fehlende Seite gesucht!
      const a = (idx % 10) + 4; // 4..13 m
      const b = ((idx * 3) % 8) + 3; // 3..10 m
      const area = a * b;
      const u = 2 * (a + b);
      const fromArea = Math.floor(idx / 3) % 2 === 0;
      return fromArea
        ? makeQ(
            `Rechteck rückwärts (${idx}): Ein rechteckiges Grundstück hat den Flächeninhalt A = ${area} m² und ist a = ${a} m lang. Wie breit ist es – und wie groß ist sein Umfang U?`,
            `Breite b = ${b} m und Umfang U = ${u} m`,
            [`Breite b = ${area - a} m und Umfang U = ${2 * area} m`, `Breite b = ${b} m und Umfang U = ${a + b} m`, `Breite b = ${b * 2} m und Umfang U = ${u} m`],
            `Aus A = a · b folgt zuerst b = ${area} m² : ${a} m = ${b} m; danach Umfang U = 2 · (${a} + ${b}) m!`,
            `b = ${area} : ${a} = ${b} m  ⇒  U = 2 · (${a} m + ${b} m) = ${u} m.`
          )
        : makeQ(
            `Umfang rückwärts (${idx}): Ein Rechteck hat den Gesamtumfang U = ${u} cm und die Länge a = ${a} cm. Wie groß sind Breite b und Flächeninhalt A?`,
            `Breite b = ${b} cm und Fläche A = ${area} cm²`,
            [`Breite b = ${u - a} cm und Fläche A = ${(u - a) * a} cm²`, `Breite b = ${u / 2} cm und Fläche A = ${area} cm²`, `Breite b = ${b} cm und Fläche A = ${2 * area} cm²`],
            `Der HALBE Umfang ist a + b = ${u / 2} cm → ziehe a = ${a} cm davon ab, um b zu erhalten!`,
            `a + b = ${u} : 2 = ${a + b} cm ⇒ b = ${b} cm ⇒ A = ${a} cm · ${b} cm = ${area} cm².`
          );
    }
    if (mode === 1) {
      // Quader Oberfläche UND Volumen
      const a = (idx % 6) + 2;      // 2..7 cm
      const b = ((idx + 2) % 5) + 2; // 2..6 cm
      const c = ((idx + 1) % 4) + 2; // 2..5 cm
      const vol = a * b * c;
      const surf = 2 * (a * b + b * c + a * c);
      const askSurf = idx % 2 === 0;
      return askSurf
        ? makeQ(
            `Oberfläche eines Quaders (${idx}): Ein Geschenkkarton ist a = ${a} dm lang, b = ${b} dm breit und c = ${c} dm hoch. Wie groß ist seine gesamte Oberfläche O?`,
            `${surf} dm²`,
            [`${surf / 2} dm² (nur 3 statt 6 Seitenflächen gezählt!)`, `${vol} dm² (mit dem Volumen verwechselt!)`, `${4 * (a + b + c)} dm²`],
            `O = 2 · (${a}·${b} + ${b}·${c} + ${a}·${c}) = 2 · (${a * b} + ${b * c} + ${a * c})!`,
            `O = 2 · (${a * b + b * c + a * c}) dm² = ${surf} dm².`
          )
        : makeQ(
            `Würfel-Kanten & Oberfläche (${idx}): Ein Würfel hat das Volumen V = ${a * a * a} cm³ (Kantenlänge a = ${a} cm). Wie groß sind seine Oberfläche O und seine Gesamtkantenlänge K aller 12 Kanten?`,
            `O = ${6 * a * a} cm² und K = ${12 * a} cm`,
            [`O = ${4 * a * a} cm² und K = ${8 * a} cm`, `O = ${a * a} cm² und K = ${6 * a} cm`, `O = ${6 * a} cm² und K = ${12 * a * a} cm`],
            `Ein Würfel hat 6 quadratische Flächen (je ${a}² = ${a * a} cm²) und 12 gleich lange Kanten (je ${a} cm)!`,
            `O = 6 · ${a}² = ${6 * a * a} cm² und Gesamtkantenlänge K = 12 · ${a} cm = ${12 * a} cm.`
          );
    }
    // Geodreieck-Skalenfalle & Koordinaten-Rechteck
    const x1 = (idx % 4) + 1, y1 = (idx % 3) + 1;
    const dx = (idx % 5) + 3, dy = ((idx + 1) % 4) + 2;
    const x2 = x1 + dx, y2 = y1 + dy;
    return makeQ(
      `Rechteck im 1. Quadranten (${idx}): Drei Eckpunkte eines achsenparallelen Rechtecks ABCD sind A(${x1} | ${y1}), B(${x2} | ${y1}) und D(${x1} | ${y2}). Welche Koordinaten hat der vierte Eckpunkt C?`,
      `C(${x2} | ${y2})`,
      [`C(${y2} | ${x2}) (x und y vertauscht!)`, `C(${x1 + x2} | ${y1 + y2})`, `C(${x2} | ${y1})`],
      `Punkt C liegt senkrecht über B (gleicher x-Wert ${x2}) und waagerecht rechts von D (gleicher y-Wert ${y2})!`,
      `Der vierte Eckpunkt kombiniert x von B und y von D: C(${x2} | ${y2}).`
    );
  },
  (rng, idx) => {
    const angles = [
      { deg: 35, type: 'Spitzer Winkel (kleiner als 90°)', w1: 'Stumpfer Winkel', w2: 'Rechter Winkel', w3: 'Überstumpfer Winkel' },
      { deg: 89, type: 'Spitzer Winkel (knapp unter 90°!)', w1: 'Rechter Winkel (muss exakt 90° sein)', w2: 'Stumpfer Winkel', w3: 'Gestreckter Winkel' },
      { deg: 90, type: 'Rechter Winkel (exakt 90°)', w1: 'Spitzer Winkel', w2: 'Stumpfer Winkel', w3: 'Gestreckter Winkel' },
      { deg: 94, type: 'Stumpfer Winkel (zwischen 90° und 180°)', w1: 'Spitzer Winkel (Geodreieck-Skalenfehler 86°!)', w2: 'Rechter Winkel', w3: 'Überstumpfer Winkel' },
      { deg: 145, type: 'Stumpfer Winkel (zwischen 90° und 180°)', w1: 'Überstumpfer Winkel (erst über 180°!)', w2: 'Spitzer Winkel', w3: 'Gestreckter Winkel' },
      { deg: 180, type: 'Gestreckter Winkel (exakt 180°, halbe Drehung)', w1: 'Vollwinkel (360°)', w2: 'Stumpfer Winkel', w3: 'Rechter Winkel' },
      { deg: 235, type: 'Überstumpfer Winkel (zwischen 180° und 360°)', w1: 'Stumpfer Winkel', w2: 'Spitzer Winkel', w3: 'Vollwinkel' }
    ];
    const ang = angles[idx % angles.length];
    return makeQ(`Winkelarten bestimmen (${idx}): Zu welcher Winkelart gehört α = ${ang.deg}°?`, ang.type, [ang.w1, ang.w2, ang.w3], 'Grenzen merken: 90° (recht), 180° (gestreckt), 360° (Vollwinkel)!', `α = ${ang.deg}° ist ein ${ang.type}.`);
  }
];

// ---------------- WELT 5.4: GRÖSSEN & MESSWERTE ----------------
const MA_5_4_STATICS = [
  makeQ('Wie lautet die vollständige Kette der Flächeneinheiten von mm² bis km² – einschließlich der Landmaße Ar (a) und Hektar (ha)?',
    'mm² → cm² → dm² → m² → a (Ar = 100 m², z. B. 10m×10m) → ha (Hektar = 100 a = 10.000 m², ca. 1,4 Fußballfelder) → km² (= 100 ha): IMMER Faktor 100 zum Nachbarn!',
    ['Zwischen m² und km² gibt es keine Zwischeneinheiten, daher gilt 1 km² = 100 m² (nein: 1 km² = 1.000 m · 1.000 m = 1.000.000 m²!)',
     'Bei Flächeneinheiten ist die Umrechnungszahl zur Nachbareinheit immer 10 wie bei Längen',
     '1 Hektar entspricht 100 Quadratkilometern'],
    'Ohne Ar und Hektar dazwischen würde beim Sprung m² → km² der riesige Faktor 1.000.000 entstehen; MIT Ar und Hektar bleibt die Umrechnungszahl lückenlos überall 100!',
    '1 cm² = 100 mm², 1 dm² = 100 cm², 1 m² = 100 dm², 1 a = 100 m², 1 ha = 100 a = 10.000 m², 1 km² = 100 ha = 1.000.000 m².'),
  makeQ('Welche Umrechnungszahl gilt zwischen benachbarten Volumeneinheiten (mm³ ↔ cm³ ↔ dm³ ↔ m³) – und wo genau docken Liter (l) und Milliliter (ml) an?',
    'Zwischen benachbarten Raumeinheiten gilt Faktor 1.000 (1 m³ = 1.000 dm³, 1 dm³ = 1.000 cm³, 1 cm³ = 1.000 mm³); dabei ist 1 Liter = 1 dm³ und 1 ml = 1 cm³!',
    ['1 Liter entspricht 1 m³ (nein: in einen 1m×1m×1m-Würfel passen 1.000 Liter = 1 Tonne Wasser!)',
     'Zwischen cm³ und dm³ gilt die Umrechnungszahl 100',
     '1 Milliliter entspricht 1 mm³'],
    'Merke die zwei goldenen Brücken: 1 l = 1 dm³ (Milchtüte ≈ 10cm×10cm×10cm) und 1 ml = 1 cm³ (kleiner Spielwürfel)!',
    'Da sich alle 3 Kanten um Faktor 10 ändern (10·10·10 = 1.000), haben benachbarte Volumeneinheiten stets die Umrechnungszahl 1.000.'),
  makeQ('Was beschreiben „Minimum“, „Maximum“, „Spannweite“ und „Zentralwert (Median)“ einer geordneten Messwertliste?',
    'Minimum = kleinster Wert • Maximum = größter Wert • Spannweite = Maximum − Minimum • Zentralwert = der Wert genau in der Mitte der DER GRÖSSE NACH GEORDNETEN Liste!',
    ['Den Zentralwert liest man einfach in der Mitte der ungeordneten Urliste ab, ohne vorher zu sortieren',
     'Die Spannweite berechnet man durch Addition von Maximum + Minimum',
     'Ein einzelner extremer Ausreißer verändert den Zentralwert viel stärker als die Spannweite'],
    'Vor dem Bestimmen des Zentralwerts IMMER zuerst vom Minimum bis zum Maximum der Größe nach sortieren!',
    'Minimum und Maximum rahmen die Daten ein; ihre Differenz ist die Spannweite.')
];

const MA_5_4_GENS = [
  (rng, idx) => {
    const mode = idx % 3;
    if (mode === 0) {
      const areaTasks = [
        { val: 4, from: 'm²', to: 'dm²', mult: 100 },
        { val: 15, from: 'dm²', to: 'cm²', mult: 100 },
        { val: 3, from: 'ha', to: 'm²', mult: 10000 },
        { val: 7, from: 'a', to: 'm²', mult: 100 },
        { val: 5, from: 'km²', to: 'ha', mult: 100 },
        { val: 250, from: 'mm²', to: 'cm²', mult: 0.01 },
        { val: 350, from: 'dm²', to: 'm²', mult: 0.01 },
        { val: 2.5, from: 'm²', to: 'cm²', mult: 10000 }
      ];
      const t = areaTasks[idx % areaTasks.length];
      const extraFactor = (Math.floor(idx / areaTasks.length) % 3) + 1;
      const inVal = t.val * extraFactor;
      const outVal = inVal * t.mult;
      return makeQ(
        `Flächeneinheiten umrechnen (${idx}): Rechne ${fmtDE(inVal)} ${t.from} in ${t.to} um!`,
        `${fmtDE(outVal)} ${t.to}`,
        [`${fmtDE(outVal / 10)} ${t.to} (mit Faktor 10 statt 100 gerechnet!)`, `${fmtDE(outVal * 10)} ${t.to}`, `${fmtDE(inVal)} ${t.to}`],
        `Denke an die 100er-Treppe: mm² ↔ cm² ↔ dm² ↔ m² ↔ a ↔ ha ↔ km² (je Schritt Faktor 100)!`,
        `${fmtDE(inVal)} ${t.from} = ${fmtDE(outVal)} ${t.to}.`
      );
    }
    if (mode === 1) {
      const l = (idx % 9) + 2;
      const dm = (idx % 5) + 4, b = 3, h = 2; // Aquarium in dm -> Volumen direkt in dm³ = Liter!
      const askAquarium = idx % 2 === 0;
      if (askAquarium) {
        const volL = dm * b * h;
        return makeQ(
          `Rauminhalt in Litern (${idx}): Ein quaderförmiges Aquarium ist innen ${dm * 10} cm lang, ${b * 10} cm breit und wird ${h * 10} cm hoch mit Wasser gefüllt. Wie viele LITER Wasser sind darin?`,
          `${volL} Liter`,
          [`${volL * 1000} Liter (cm³ nicht durch 1.000 geteilt!)`, `${volL * 10} Liter`, `${(dm + b + h) * 10} Liter`],
          `Profi-Trick: Rechne die Längen sofort in Dezimeter um (${dm} dm · ${b} dm · ${h} dm), denn 1 dm³ = 1 Liter!`,
          `V = ${dm} dm · ${b} dm · ${h} dm = ${volL} dm³ = ${volL} Liter.`
        );
      }
      const m3 = fmtDE(l / 2);
      const liters = (l / 2) * 1000;
      return makeQ(
        `Volumeneinheiten (${idx}): Ein Regenwassertank fasst ${m3} m³. Wie viele Liter (dm³) Wasser passen hinein?`,
        `${liters.toLocaleString('de-DE')} Liter`,
        [`${((l / 2) * 100).toLocaleString('de-DE')} Liter (mit 100 statt 1.000 gerechnet!)`, `${((l / 2) * 10).toLocaleString('de-DE')} Liter`, `${(liters * 10).toLocaleString('de-DE')} Liter`],
        `1 m³ = 1.000 dm³ = 1.000 Liter!`,
        `${m3} m³ · 1.000 l/m³ = ${liters.toLocaleString('de-DE')} Liter.`
      );
    }
    // Datenliste: Minimum, Maximum, Spannweite & Zentralwert
    const min = (idx % 12) + 8;
    const d1 = (idx % 4) + 2;
    const d2 = d1 + (idx % 3) + 2; // Median = min + d2
    const d3 = d2 + (idx % 4) + 1;
    const d4 = d3 + (idx % 5) + 3;
    const sorted = [min, min + d1, min + d2, min + d3, min + d4];
    // Unsortiert präsentieren!
    const raw = [sorted[3], sorted[0], sorted[4], sorted[2], sorted[1]];
    const span = sorted[4] - sorted[0];
    return makeQ(
      `Messreihe auswerten (${idx}): Gegeben sind fünf Weitsprung-Werte (ungeordnet): ${raw.join(' dm; ')} dm. Bestimme Spannweite und Zentralwert (Median)!`,
      `Spannweite = ${span} dm und Zentralwert = ${sorted[2]} dm`,
      [`Spannweite = ${span} dm und Zentralwert = ${raw[2]} dm (Liste vorher nicht sortiert!)`, `Spannweite = ${sorted[4]} dm und Zentralwert = ${sorted[2]} dm`, `Spannweite = ${sorted[4] + sorted[0]} dm und Zentralwert = ${sorted[1]} dm`],
      `Erst sortieren (${sorted.join(' < ')}): Mitte = 3. Wert (${sorted[2]}), Spannweite = Maximum (${sorted[4]}) − Minimum (${sorted[0]})!`,
      `Geordnet: ${sorted.join('; ')} dm ⇒ Zentralwert = ${sorted[2]} dm, Spannweite = ${sorted[4]} − ${sorted[0]} = ${span} dm.`
    );
  }
];

/* ============================================================================
   MATHEMATIK KLASSE 6 (ma_6_1 bis ma_6_4)
   ============================================================================ */

// ---------------- WELT 6.1: RECHNEN MIT BRÜCHEN ----------------
const MA_6_1_STATICS = [
  makeQ('Welche Grundregeln gelten für die vier Grundrechenarten mit zwei Brüchen a/b und c/d?',
    'Addieren/Subtrahieren: Erst auf gemeinsamen Hauptnenner erweitern, dann NUR die Zähler +/− rechnen • Multiplizieren: Zähler·Zähler / Nenner·Nenner • Dividieren: Mit dem KEHRWERT des zweiten Bruchs multiplizieren!',
    ['Beim Addieren addiert man einfach Zähler plus Zähler und Nenner plus Nenner (z. B. 1/2 + 1/2 = 2/4 = 1/2 – offensichtlich falsch!)',
     'Beim Multiplizieren zweier Brüche muss man sie zuerst auf denselben Hauptnenner bringen und darf den Nenner nicht mitmultiplizieren',
     'Beim Dividieren bildet man den Kehrwert des ERSTEN Bruchs statt des zweiten'],
    'Warum erst „über Kreuz kürzen“ beim Multiplizieren (z. B. 3/8 · 4/9)? Weil die Zahlen dann klein bleiben und man am Ende kaum noch kürzen muss!',
    'Hauptnenner (= kgV der Nenner) wird NUR für + und − benötigt; bei · und : (Kehrwert!) kürzt man geschickt vor dem Ausmultiplizieren.'),
  makeQ('Wird eine positive Zahl beim Multiplizieren eigentlich IMMER größer und beim Dividieren IMMER kleiner?',
    'Nein! Multipliziert man mit einem echten Bruch (< 1, z. B. · 1/2), wird das Ergebnis KLEINER; dividiert man durch einen echten Bruch (< 1, z. B. 6 : 1/2 = 12), wird das Ergebnis GRÖSSER!',
    ['Ja, ausnahmslos jede Multiplikation vergrößert eine Zahl und jede Division verkleinert sie',
     '6 : 1/2 ergibt 3, weil Teilen durch ein Halbes dasselbe wie Halbieren ist (Falle: Halbieren ist 6 : 2 = 6 · 1/2 = 3!)',
     'Nur bei der Multiplikation mit 0 wird das Ergebnis kleiner'],
    'Anschauung für 6 : 1/2: „Wie viele halbe Liter-Gläser (1/2 l) lassen sich aus 6 ganzen Litern Saft füllen?“ → 12 Gläser!',
    'Multiplikation mit k < 1 verkleinert (Anteil von einem Anteil); Division durch k < 1 fragt „wie oft passt der kleine Teil hinein?“ und vergrößert.'),
  makeQ('Was bedeutet in Textaufgaben die Formulierung „2/3 VON 3/4 einer Fläche“ (Bruch als Operator)?',
    'Das Wort „von“ bei Anteilen bedeutet MULTIPLIKATION der beiden Brüche: 2/3 · 3/4 = 2/4 = 1/2 der Gesamtfläche!',
    ['Man muss die beiden Brüche voneinander abziehen: 3/4 − 2/3 = 1/12',
     'Man muss beide Brüche addieren: 2/3 + 3/4 = 17/12',
     'Man teilt 2/3 durch 3/4 und erhält 8/9'],
    'Teste mit „die Hälfte VON einem halben Kuchen“: 1/2 · 1/2 = 1/4 Kuchen!',
    'Anteile von Anteilen berechnet man durch Multiplikation der Brüche (2/3 von 3/4 = 2/3 · 3/4 = 1/2).')
];

const MA_6_1_GENS = [
  (rng, idx) => {
    const mode = idx % 3;
    const pairs = [
      [1, 2, 1, 3], [3, 4, 1, 6], [2, 3, 1, 4], [5, 6, 3, 8], [3, 5, 1, 4],
      [7, 8, 1, 6], [4, 5, 3, 10], [5, 6, 2, 9], [3, 4, 2, 5], [7, 10, 1, 4]
    ];
    const [a, b, c, d] = pairs[idx % pairs.length];

    if (mode === 0) {
      const isSub = Math.floor(idx / 3) % 2 === 1 && (a * d > c * b);
      const hn = (b * d) / gcd(b, d);
      const num = isSub ? (a * (hn / b) - c * (hn / d)) : (a * (hn / b) + c * (hn / d));
      const g = gcd(num, hn);
      const zOut = num / g, nOut = hn / g;
      return makeQ(
        `Brüche ${isSub ? 'subtrahieren' : 'addieren'} (${idx}): Berechne und kürze vollständig: ${a}/${b} ${isSub ? '−' : '+'} ${c}/${d} = ?`,
        `${zOut}/${nOut}`,
        [`${Math.abs(isSub ? a - c : a + c)}/${Math.abs(isSub ? (b - d || 2) : b + d)} (Zähler und Nenner einzeln verrechnet!)`, `${zOut + 1}/${nOut}`, `${zOut}/${nOut + 1}`],
        `Hauptnenner kgV(${b}; ${d}) = ${hn} → ${a * (hn / b)}/${hn} ${isSub ? '−' : '+'} ${c * (hn / d)}/${hn}!`,
        `${a}/${b} ${isSub ? '−' : '+'} ${c}/${d} = ${num}/${hn} = ${zOut}/${nOut}.`
      );
    }
    if (mode === 1) {
      // Division zweier Brüche
      const num = a * d, den = b * c;
      const g = gcd(num, den);
      const numWrong = a * c, denWrong = b * d;
      const gw = gcd(numWrong, denWrong);
      return makeQ(
        `Brüche dividieren (${idx}): Berechne und kürze vollständig: (${a}/${b}) : (${c}/${d}) = ?`,
        `${num / g}/${den / g}`,
        [`${numWrong / gw}/${denWrong / gw} (Kehrwert des zweiten Bruchs vergessen!)`, `${den / g}/${num / g} (ersten statt zweiten Bruch umgedreht!)`, `${(num / g) + 1}/${den / g}`],
        `Mit dem Kehrwert des zweiten Bruchs multiplizieren: (${a}/${b}) · (${d}/${c})!`,
        `(${a}/${b}) : (${c}/${d}) = (${a} · ${d}) / (${b} · ${c}) = ${num}/${den} = ${num / g}/${den / g}.`
      );
    }
    // Multiplikation mit Über-Kreuz-Kürzen
    const k1 = (idx % 4) + 2, k2 = ((idx + 1) % 4) + 3;
    const z1 = (idx % 3) + 1, n2 = ((idx + 2) % 3) + 4;
    const A = z1 * k1, B = k2 * ((idx % 2) + 2), C = k2, D = k1 * n2;
    const num = A * C, den = B * D;
    const g = gcd(num, den);
    return makeQ(
      `Brüche multiplizieren mit Kürzen (${idx}): Berechne und kürze vollständig: (${A}/${B}) · (${C}/${D}) = ?`,
      `${num / g}/${den / g}`,
      [`${A + C}/${B + D}`, `${(num / g) * 2}/${(den / g) * 3}`, `${den / g}/${num / g}`],
      `Kürze vor dem Ausmultiplizieren geschickt über Kreuz (durch ${k1} und durch ${k2})!`,
      `(${A}/${B}) · (${C}/${D}) = ${num / g}/${den / g}.`
    );
  }
];

// ---------------- WELT 6.2: DEZIMALZAHLEN & GLEICHUNGEN ----------------
const MA_6_2_STATICS = [
  makeQ('Welche Stellenregel gilt beim Multiplizieren zweier Dezimalzahlen (z. B. 0,4 · 0,03) – und welcher Trick macht das Dividieren durch eine Dezimalzahl (z. B. 3,6 : 0,04) kinderleicht?',
    'Multiplikation: Das Produkt hat genauso viele Nachkommastellen wie beide Faktoren ZUSAMMEN (1 + 2 = 3 Stellen → 0,012) • Division: Gleichsinnige Kommaverschiebung bei Dividend UND Divisor, bis der Divisor ganzzahlig ist (360 : 4 = 90)!',
    ['Bei 0,4 · 0,03 bleibt das Komma an der ersten Stelle stehen und es kommt 0,12 heraus',
     'Bei 3,6 : 0,04 verschiebt man das Komma nur beim Divisor nach rechts und rechnet 3,6 : 4 = 0,9',
     'Beim Addieren zweier Kommazahlen addiert man ebenfalls die Anzahl ihrer Nachkommastellen'],
    'Kommaverschiebung bei 3,6 : 0,04 entspricht dem Erweitern des Bruchs 3,6 / 0,04 mit 100 auf 360 / 4 = 90!',
    'Addieren/Subtrahieren: Komma unter Komma; Multiplizieren: Nachkommastellen addieren; Dividieren: Komma in beiden Zahlen gleich weit nach rechts schieben.'),
  makeQ('Wann ergibt ein vollständig gekürzter Bruch beim Umwandeln eine ABBRECHENDE Dezimalzahl und wann eine PERIODISCHE Dezimalzahl (wie 1/3 = 0,3̄)?',
    'Enthält der gekürzte Nenner nur die Primfaktoren 2 und/oder 5 (lässt sich also auf 10, 100, 1.000... erweitern), bricht die Kommazahl ab; steckt z. B. 3, 7 oder 11 im Nenner, wird sie unendlich periodisch!',
    ['Jeder Bruch mit ungeradem Nenner (auch 3/5 oder 7/25) ergibt eine unendliche periodische Dezimalzahl',
     '1/3 ist exakt gleich 0,33 ohne Punkte dahinter',
     'Brüche wie 1/6 oder 2/7 lassen sich überhaupt nicht durch schriftliche Division Zähler : Nenner in Kommazahlen verwandeln'],
    'Wichtige Auswendig-Anker: 1/2 = 0,5 • 1/4 = 0,25 • 1/5 = 0,2 • 1/8 = 0,125 • 1/3 = 0,3̄ • 2/3 = 0,6̄ • 1/9 = 0,1̄!',
    'Da unser Zehnersystem auf 10 = 2 · 5 beruht, brechen genau diejenigen gekürzten Brüche ab, deren Nenner nur aus den Primfaktoren 2 und 5 besteht.'),
  makeQ('Wofür steht eine „Variable“ x in einem Term wie 3 · x + 5 – und wann heißen zwei Terme „wertgleich (äquivalent)“?',
    'Die Variable ist ein Platzhalter für Zahlen; zwei Terme heißen äquivalent (z. B. x + x + x und 3x), wenn sie bei JEDER eingesetzten Zahl denselben Termwert liefern',
    ['Die Variable x steht in der Mathematik immer fest für die Zahl 10 (wie die römische Ziffer X)',
     'In 2 · x + 3 · y darf man beliebige Buchstaben zusammenfassen zu 5 · xy',
     'In 3x bedeutet das Fehlen eines Zeichens zwischen 3 und x eine Addition 3 + x'],
    'Konvention: Zwischen Zahl und Variable darf der Malpunkt weggelassen werden: 3x bedeutet immer 3 · x!',
    'Terme lassen sich für beliebige Einsetzungen auswerten; beim Zusammenfassen dürfen nur gleichartige Glieder (gleiche Variable) verrechnet werden.')
];

const MA_6_2_GENS = [
  (rng, idx) => {
    const mode = idx % 3;
    if (mode === 0) {
      // Division durch Dezimalzahl (Kommaverschiebe-Klassiker!)
      const divisors = [0.2, 0.4, 0.5, 0.02, 0.04, 0.05, 0.8, 1.2, 1.5];
      const div = divisors[idx % divisors.length];
      const quot = pick(rng, [6, 8, 12, 15, 20, 25, 30, 40]);
      const dividend = Number((div * quot).toFixed(3));
      return makeQ(
        `Dezimalzahlen dividieren (${idx}): Berechne durch gleichsinnige Kommaverschiebung: ${fmtDE(dividend, 3)} : ${fmtDE(div, 2)} = ?`,
        `${quot}`,
        [`${fmtDE(quot / 10, 1)} (Komma um eine Stelle verrutscht!)`, `${fmtDE(quot / 100, 2)}`, `${quot * 10}`],
        `Verschiebe das Komma in BEIDEN Zahlen um gleich viele Stellen nach rechts, bis der Teiler ganzzahlig ist!`,
        `Durch Kommaverschiebung wird ${fmtDE(dividend, 3)} : ${fmtDE(div, 2)} zu einer einfachen ganzzahligen Division mit dem Ergebnis ${quot}.`
      );
    }
    if (mode === 1) {
      // Multiplikation kleiner Kommazahlen (Nachkommastellen-Zählfalle!)
      const a = (idx % 8) + 2; // 2..9 -> 0,a
      const b = ((idx * 3) % 7) + 2; // 2..8 -> 0,0b
      const prod = (a * b) / 1000;
      return makeQ(
        `Nachkommastellen bei Multiplikation (${idx}): Berechne 0,${a} · 0,0${b} = ?`,
        fmtDE(prod, 3),
        [fmtDE(prod * 10, 2) + ' (nur 2 statt 3 Nachkommastellen!)', fmtDE(prod * 100, 2), fmtDE(prod / 10, 4)],
        `Rechne ${a} · ${b} = ${a * b} und zähle die Nachkommastellen beider Faktoren zusammen (1 + 2 = 3 Stellen hinter dem Komma)!`,
        `1 Nachkommastelle + 2 Nachkommastellen = 3 Nachkommastellen: 0,${a} · 0,0${b} = ${fmtDE(prod, 3)}.`
      );
    }
    // Termwert + einfache Gleichung
    const x = (idx % 12) + 2;
    const m = (idx % 6) + 3;
    const c = (idx % 9) + 4;
    const rhs = m * x - c;
    return makeQ(
      `Gleichung lösen (${idx}): Für welche Zahl x gilt ${m}x − ${c} = ${rhs}?`,
      `x = ${x}`,
      [`x = ${fmtDE((rhs - c) / m, 1)} (− ${c} statt + ${c} gerechnet!)`, `x = ${rhs + c}`, `x = ${x + 2}`],
      `Mache zuerst „− ${c}“ rückgängig (+ ${c} auf beiden Seiten → ${m}x = ${rhs + c}) und teile dann durch ${m}!`,
      `${m}x = ${rhs} + ${c} = ${m * x}  ⇒  x = ${m * x} : ${m} = ${x}.`
    );
  },
  (rng, idx) => {
    const convs = [
      { frac: '3/4', dec: '0,75', w1: '0,34', w2: '0,43', w3: '0,80' },
      { frac: '2/5', dec: '0,4', w1: '0,25', w2: '2,5', w3: '0,04' },
      { frac: '7/20', dec: '0,35', w1: '0,72', w2: '0,14', w3: '3,5' },
      { frac: '5/8', dec: '0,625', w1: '0,58', w2: '0,375', w3: '0,85' },
      { frac: '9/25', dec: '0,36', w1: '0,925', w2: '0,18', w3: '0,45' },
      { frac: '2/3', dec: '0,666... (0,6̄)', w1: '0,23', w2: '0,6 (abbrechend)', w3: '0,75' },
      { frac: '5/9', dec: '0,555... (0,5̄)', w1: '0,59', w2: '0,5 (abbrechend)', w3: '0,45' },
      { frac: '11/50', dec: '0,22', w1: '0,11', w2: '0,55', w3: '1,15' }
    ];
    const cv = convs[idx % convs.length];
    return makeQ(`Bruch ↔ Dezimalzahl (${idx}): Welcher Dezimalzahl entspricht der Bruch ${cv.frac}?`, cv.dec, [cv.w1, cv.w2, cv.w3], 'Erweitere auf den Nenner 10, 100 oder 1.000 (bzw. nutze 1/8 = 0,125, 1/3 = 0,3̄, 1/9 = 0,1̄)!', `${cv.frac} entspricht als Dezimalzahl exakt ${cv.dec}.`);
  }
];

// ---------------- WELT 6.3: WINKELSÄTZE, DREIECKE & KONGRUENZ ----------------
const MA_6_3_STATICS = [
  makeQ('Welche vier Winkelpaare unterscheidet man an einer Geradenkreuzung bzw. an zwei geschnittenen PARALLELEN Geraden (g ∥ h)?',
    'An jeder Kreuzung: Scheitelwinkel sind gleich groß, Nebenwinkel ergeben 180° • Nur an Parallelen (g ∥ h): Stufenwinkel (F-Winkel) sind gleich groß und Wechselwinkel (Z-Winkel) sind gleich groß!',
    ['Stufenwinkel und Wechselwinkel sind an beliebigen schiefen, nicht-parallelen Geraden immer gleich groß',
     'Scheitelwinkel ergänzen sich zu 180° und Nebenwinkel sind immer gleich groß',
     'An einer Geradenkreuzung ergeben alle vier Winkel zusammen nur 180°'],
    'Kennst du an zwei geschnittenen Parallelen (g ∥ h) auch nur EINEN einzigen der 8 Winkel (z. B. 65°), kennst du sofort alle 8 Winkel (viermal 65° und viermal 115°)!',
    'Scheitelwinkel = gegenüber (gleich); Nebenwinkel = nebeneinander (Summe 180°); an Parallelen sind auch Stufen- und Wechselwinkel maßgleich.'),
  makeQ('Wie teilt man Dreiecke a) nach ihren SEITENLÄNGEN und b) nach ihrem GRÖSSTEN INNENWINKEL ein – und warum kann kein Dreieck zwei rechte oder zwei stumpfe Winkel besitzen?',
    'a) Unregelmäßig, gleichschenklig (mind. 2 Seiten & Basiswinkel gleich), gleichseitig (3 Seiten gleich, alle Winkel 60°) • b) spitzwinklig, rechtwinklig, stumpfwinklig – wegen α+β+γ = 180° würden zwei Winkel ≥ 90° schon ohne dritten Winkel ≥ 180° verbrauchen!',
    ['Ein gleichseitiges Dreieck kann je nach Größe auch einen rechten 90°-Winkel besitzen',
     'Ein stumpfwinkliges Dreieck besitzt drei stumpfe Innenwinkel über 90°',
     'Beim gleichschenkligen Dreieck sind alle drei Winkel unterschiedlich groß'],
    'Im gleichseitigen Dreieck sind alle 3 Winkel gleich groß: 180° : 3 = exakt 60° (immer spitzwinklig)!',
    'Die feste Innenwinkelsumme 180° im Dreieck erlaubt höchstens einen rechten (90°) oder höchstens einen stumpfen (> 90°) Innenwinkel.'),
  makeQ('Welche Eigenschaften haben die drei „Kongruenzabbildungen“ Achsenspiegelung, Drehung und Parallelverschiebung gemeinsam?',
    'Alle drei sind längentreu und winkeltreu: Urfigur und Bildfigur sind deckungsgleich (kongruent) – bei der Achsenspiegelung dreht sich jedoch der Umlaufsinn (A→B→C) um!',
    ['Bei einer Drehung um 90° verdoppeln sich die Seitenlängen des Dreiecks',
     'Bei einer Parallelverschiebung ändern sich die Innenwinkel der Figur',
     'Bei einer Achsenspiegelung haben alle Verbindungslinien P–P\' verschiedene Richtungen'],
    'Verbindet man bei der Achsenspiegelung Punkt P mit Bildpunkt P\', steht die Spiegelachse g immer SENKRECHT in der Mitte auf der Strecke PP\'!',
    'Kongruenzabbildungen erhalten Längen, Winkel und Flächeninhalt unverändert (deckungsgleiche Bildfigur).')
];

const MA_6_3_GENS = [
  (rng, idx) => {
    const mode = idx % 3;
    if (mode === 0) {
      // Gleichschenkliges Dreieck: Basiswinkel vs. Winkel an der Spitze!
      const basis = (idx % 38) + 42; // 42°..79°
      const spitze = 180 - 2 * basis;
      const giveBasis = idx % 2 === 0;
      return giveBasis
        ? makeQ(
            `Gleichschenkliges Dreieck (${idx}): In einem gleichschenkligen Dreieck (a = b) misst ein Basiswinkel α = ${basis}°. Wie groß sind der andere Basiswinkel β und der Winkel γ oben an der Spitze?`,
            `β = ${basis}° und γ = ${spitze}°`,
            [`β = ${(180 - basis) / 2}° und γ = ${basis}°`, `β = ${90 - basis}° und γ = 90°`, `β = ${basis}° und γ = ${180 - basis}° (nur einmal α abgezogen!)`],
            `Im gleichschenkligen Dreieck sind beide Basiswinkel gleich groß (α = β = ${basis}°), und α + β + γ = 180°!`,
            `β = α = ${basis}°  ⇒  γ = 180° − 2 · ${basis}° = ${spitze}°.`
          )
        : makeQ(
            `Gleichschenkliges Dreieck (${idx}): Der Winkel γ an der Spitze zwischen den beiden gleichen Schenkeln beträgt γ = ${spitze}°. Wie groß ist jeder der beiden gleich großen Basiswinkel α und β?`,
            `α = β = ${basis}°`,
            [`α = β = ${180 - spitze}° (Halbieren vergessen!)`, `α = β = ${spitze}°`, `α = β = ${90 - spitze / 2}°`],
            `Für α + β bleiben zusammen 180° − ${spitze}° = ${2 * basis}° übrig – halbiere diesen Rest!`,
            `α = β = (180° − ${spitze}°) : 2 = ${2 * basis}° : 2 = ${basis}°.`
          );
    }
    if (mode === 1) {
      // Geschnittene Parallelen (Stufen-, Wechsel-, Nebenwinkel)
      const w = (idx % 115) + 32; // 32°..146°
      const neb = 180 - w;
      return makeQ(
        `Winkel an geschnittenen Parallelen g ∥ h (${idx}): Eine Gerade schneidet g und h. An Kreuzung 1 ist α = ${w}°. Wie groß sind der Nebenwinkel β zu α, der Stufenwinkel α₁ und der Wechselwinkel α₂ an Kreuzung 2?`,
        `Nebenwinkel β = ${neb}°, Stufenwinkel α₁ = ${w}°, Wechselwinkel α₂ = ${w}°`,
        [`Nebenwinkel β = ${w}°, Stufenwinkel α₁ = ${neb}°, Wechselwinkel α₂ = ${neb}°`, `Alle drei gesuchten Winkel betragen ${Math.abs(90 - w)}°`, `Nebenwinkel β = ${360 - w}°, Stufenwinkel α₁ = ${w}°`],
        `Nebenwinkel ergänzen sich zu 180° (${180} − ${w}); Stufen- und Wechselwinkel an Parallelen sind gleich groß wie α!`,
        `β = 180° − ${w}° = ${neb}°, und wegen g ∥ h gilt α₁ = α₂ = α = ${w}°.`
      );
    }
    // Innenwinkelsumme im Viereck (360°)
    const w1 = 70 + (idx % 35), w2 = 85 + ((idx * 3) % 40), w3 = 65 + ((idx * 5) % 45);
    const w4 = 360 - (w1 + w2 + w3);
    return makeQ(
      `Winkelsumme im Viereck (${idx}): Jedes Viereck lässt sich durch eine Diagonale in 2 Dreiecke teilen (Innenwinkelsumme = 2 · 180° = 360°). Drei Winkel sind α = ${w1}°, β = ${w2}° und γ = ${w3}°. Wie groß ist δ?`,
      `δ = ${w4}°`,
      [`δ = ${Math.abs(180 - (w1 + w2))}° (mit 180° statt 360° gerechnet!)`, `δ = ${w4 + 20}°`, `δ = ${360 - w1 - w2}°`],
      `Ziehe die Summe (${w1}° + ${w2}° + ${w3}° = ${w1 + w2 + w3}°) von 360° ab!`,
      `Im Viereck gilt α + β + γ + δ = 360° ⇒ δ = 360° − ${w1 + w2 + w3}° = ${w4}°.`
    );
  }
];

// ---------------- WELT 6.4: DREISATZ & RELATIVE HÄUFIGKEIT ----------------
const MA_6_4_STATICS = [
  makeQ('Woran erkennt man an einer Wertetabelle eindeutig, ob eine Zuordnung x ↦ y DIREKT PROPORTIONAL ist – und welches Alltagsbeispiel ist eine berühmte FALLE (nicht proportional)?',
    'Bei direkter Proportionalität ist der Quotient y / x für alle Wertepaare konstant (doppeltes x → doppeltes y, Start bei (0|0)); FALLE: Alter und Körpergröße eines Menschen oder Mengenrabatt („3 für 2“) sind NICHT proportional!',
    ['Ein 10-jähriges Kind mit 1,40 m Größe ist mit 20 Jahren garantiert 2,80 m und mit 40 Jahren 5,60 m groß (proportional!)',
     'Bei einem Handyvertrag mit 10 € Grundgebühr plus 5 ct/min ist der Gesamtpreis direkt proportional zu den Gesprächsminuten',
     'Proportionale Zuordnungen erkennt man daran, dass die Summe x + y immer gleich bleibt'],
    'Auch Grundgebühren (Start nicht bei 0 €!) oder Bremswege beim Auto (doppeltes Tempo → vierfacher Bremsweg!) zerstören die Proportionalität!',
    'Nur wenn für alle Paare (x > 0) der Einheitswert k = y / x konstant ist (y = k · x), liegt direkte Proportionalität vor.'),
  makeQ('Worin unterscheiden sich „absolute Häufigkeit H“ und „relative Häufigkeit h“ bei einer Zufalls-Versuchsreihe – und warum braucht man zum fairen Vergleichen zweier unterschiedlich langer Reihen unbedingt die relative Häufigkeit?',
    'H zählt die bloße Trefferanzahl (z. B. 18 Treffer); h = H / n teilt durch die Gesamtversuchszahl n (Anteil als Bruch, Dezimalzahl oder %) – denn 18 Treffer bei 20 Würfen (90 %) ist viel besser als 20 Treffer bei 100 Würfen (20 %)!',
    ['Wer mehr absolute Treffer H hat, hat unabhängig von der Anzahl der Versuche immer die höhere Trefferquote',
     'Die relative Häufigkeit h = H / n ist immer eine Zahl größer als 100',
     'Addiert man die relativen Häufigkeiten aller möglichen Ausgänge einer Versuchsreihe, ergibt die Summe immer 0'],
    'Kontroll-Check: Jede relative Häufigkeit liegt zwischen 0 und 1 (0 % bis 100 %), und die Summe aller relativen Häufigkeiten eines Versuchs ergibt immer genau 1 (= 100 %)!',
    'Erst der relative Anteil h = H / n macht Versuchsreihen mit unterschiedlichem Umfang n fair vergleichbar.')
];

const MA_6_4_GENS = [
  (rng, idx) => {
    const mode = idx % 3;
    if (mode === 0) {
      // Dreisatz über gemeinsamen Teiler (nicht zwingend über 1, z.B. 6 Hefte -> 9 Hefte über 3 Hefte!)
      const stepPrice = pick(rng, [2.5, 3, 3.5, 4.5, 6]); // Preis für k Stück
      const k = pick(rng, [2, 3, 4]);
      const n1 = k * 2;
      const n2 = k * pick(rng, [3, 5, 7]);
      const p1 = n1 * (stepPrice / k);
      const p2 = n2 * (stepPrice / k);
      return makeQ(
        `Proportionaler Dreisatz (${idx}): ${n1} gleiche Fachbücher/Heftpakete kosten zusammen ${fmtDE(p1)} €. Wie viel kosten ${n2} Stück davon?`,
        `${fmtDE(p2)} €`,
        [`${fmtDE(p1 + (n2 - n1))} € (Differenz addiert statt vervielfacht!)`, `${fmtDE(p2 + stepPrice)} €`, `${fmtDE((p1 / n2) * n1, 2)} €`],
        `Rechne im Zwischenschritt auf 1 Stück (${fmtDE(stepPrice / k, 2)} €) oder geschickt auf ${k} Stück (${fmtDE(stepPrice)} €) herunter!`,
        `${k} Stück kosten ${fmtDE(stepPrice)} € ⇒ ${n2} Stück (= ${n2 / k} · ${k}) kosten ${n2 / k} · ${fmtDE(stepPrice)} € = ${fmtDE(p2)} €.`
      );
    }
    if (mode === 1) {
      // Vergleich zweier Basketball-/Tor-Serien über relative Häufigkeit!
      const setPairs = [
        { aH: 15, aN: 20, bH: 18, bN: 25 }, // 75% vs 72%
        { aH: 12, aN: 25, bH: 21, bN: 40 }, // 48% vs 52,5%
        { aH: 16, aN: 20, bH: 38, bN: 50 }, // 80% vs 76%
        { aH: 9,  aN: 15, bH: 13, bN: 20 }, // 60% vs 65%
        { aH: 14, aN: 25, bH: 30, bN: 50 }  // 56% vs 60%
      ];
      const sp = setPairs[idx % setPairs.length];
      const pA = (sp.aH / sp.aN) * 100;
      const pB = (sp.bH / sp.bN) * 100;
      const winner = pA > pB ? `Spielerin A (${fmtDE(pA)} % > ${fmtDE(pB)} %)` : `Spielerin B (${fmtDE(pB)} % > ${fmtDE(pA)} %)`;
      const loser = pA > pB ? `Spielerin B, weil ${sp.bH} Treffer mehr sind als ${sp.aH}` : `Spielerin A, weil sie weniger Fehlversuche hatte`;
      return makeQ(
        `Relative Häufigkeiten vergleichen (${idx}): Beim Freiwurf trifft Spielerin A ${sp.aH} von ${sp.aN} Würfen, Spielerin B trifft ${sp.bH} von ${sp.bN} Würfen. Wer hat die höhere relative Trefferquote?`,
        winner,
        [loser, `Beide haben exakt dieselbe Trefferquote`, `Man kann ${sp.aN} und ${sp.bN} Würfe nicht vergleichen`],
        `Bilde die beiden relativen Häufigkeiten ${sp.aH}/${sp.aN} und ${sp.bH}/${sp.bN} und erweitere beide Brüche auf Hundertstel!`,
        `A: ${sp.aH}/${sp.aN} = ${fmtDE(pA / 100, 3)} (${fmtDE(pA)} %) • B: ${sp.bH}/${sp.bN} = ${fmtDE(pB / 100, 3)} (${fmtDE(pB)} %) ⇒ ${winner}.`
      );
    }
    // Einstufiges Laplace-Experiment (Kugeln in Urne)
    const r = (idx % 5) + 3, b = ((idx + 2) % 6) + 2, gCol = (idx % 4) + 1;
    const tot = r + b + gCol;
    const d = gcd(b, tot);
    return makeQ(
      `Zufallsexperiment (${idx}): In einem Beutel liegen ${r} rote, ${b} blaue und ${gCol} grüne gleichartige Kugeln. Mit welcher Wahrscheinlichkeit zieht man blind KEINE blaue Kugel?`,
      `${(r + gCol) / gcd(r + gCol, tot)}/${tot / gcd(r + gCol, tot)} (also ${r + gCol} von ${tot})`,
      [`${b / d}/${tot / d} (das ist die Chance FÜR Blau!)`, `${b}/${r + gCol}`, `1/${tot}`],
      `Gesamtzahl = ${r} + ${b} + ${gCol} = ${tot} Kugeln; günstig für „nicht Blau“ sind alle roten + grünen Kugeln (${r + gCol})!`,
      `Günstige Kugeln (${r} + ${gCol} = ${r + gCol}) durch alle Kugeln (${tot}) ergibt ${(r + gCol) / gcd(r + gCol, tot)}/${tot / gcd(r + gCol, tot)}.`
    );
  }
];

/* ============================================================================
   MATHEMATIK KLASSE 7 (ma_7_1 bis ma_7_4)
   ============================================================================ */

// ---------------- WELT 7.1: RATIONALE ZAHLEN ----------------
const MA_7_1_STATICS = [
  makeQ('Welche Zahl ist auf der Zahlengeraden GRÖSSER: −3,2 oder −5,8 – und wie hängt das mit ihrem Betrag zusammen?',
    '−3,2 ist GRÖSSER als −5,8 (−3,2 > −5,8), weil −3,2 auf der Zahlengeraden weiter RECHTS (näher an 0) liegt, obwohl ihr Betrag |−3,2| = 3,2 kleiner ist als |−5,8| = 5,8!',
    ['−5,8 ist größer als −3,2, weil 5,8 mehr ist als 3,2',
     'Beide Zahlen sind negativ und deshalb gleich klein',
     'Der Betrag |−5,8| hat den negativen Wert −5,8'],
    'Thermometer-Anschauung: −3,2 °C ist wärmer (höher) als −5,8 °C! Auf der Zahlengeraden gilt ausnahmslos: Weiter rechts = größer!',
    'Bei zwei negativen Zahlen ist diejenige mit dem kleineren Betrag die größere Zahl.'),
  makeQ('Wie vereinfacht man das Aufeinandertreffen von Rechenzeichen und Vorzeichen beim Addieren/Subtrahieren und beim Multiplizieren/Dividieren rationaler Zahlen?',
    'Gleiche Zeichen hintereinander (+(+) und −(−)) werden zu PLUS, verschiedene (+(−) und −(+)) zu MINUS • Gleiche Vorzeichen bei · und : ergeben PLUS (− · − = +), verschiedene ergeben MINUS!',
    ['„Minus mal Minus ergibt Plus“ bedeutet auch, dass (−4) + (−5) = +9 ergibt (Falle: Schulden plus Schulden bleiben −9!)',
     '(−3)² ohne Klammer −3² und (−3)² mit Klammer liefern beide +9 (Vorsicht: (−3)² = +9, aber −3² = −(3·3) = −9!)',
     'Man darf durch die rationale Zahl 0 dividieren und erhält dabei −0'],
    'Zwei berühmte Fallen merken: 1. (−4) + (−5) = −9 (keine Multiplikation!) und 2. (−3)² = +9, aber ohne Klammer −3² = −9!',
    'Subtraktion einer negativen Zahl ist Addition ihrer positiven Gegenzahl: a − (−b) = a + b.'),
  makeQ('Welche Vorzeichen haben x- und y-Koordinate in den vier Quadranten I, II, III und IV des vollständigen Koordinatensystems?',
    'Gegen den Uhrzeigersinn: I. Quadrant (+ | +) rechts oben • II. Quadrant (− | +) links oben • III. Quadrant (− | −) links unten • IV. Quadrant (+ | −) rechts unten',
    ['Die Quadranten werden im Uhrzeigersinn von links oben nach links unten durchnummeriert',
     'Im III. Quadranten ist x positiv und y negativ',
     'Spiegelt man P(3 | −4) an der x-Achse, landet man bei P\'(−3 | −4) (nein: an der x-Achse wechselt das Vorzeichen von y → P\'(3 | +4)!)'],
    'Spiegelung an der x-Achse klappt oben ↔ unten (y wird zu −y); Spiegelung an der y-Achse klappt rechts ↔ links (x wird zu −x)!',
    'I: (+|+), II: (−|+), III: (−|−), IV: (+|−).')
];

const MA_7_1_GENS = [
  (rng, idx) => {
    const mode = idx % 3;
    if (mode === 0) {
      const a = -((idx % 16) + 4);
      const b = -(((idx * 3) % 14) + 3);
      const c = ((idx * 5) % 12) + 2;
      const res = a - b + c; // (-a) - (-b) + c = a + |b| + c
      return makeQ(
        `Rationale Zahlen addieren & subtrahieren (${idx}): Berechne (${a}) − (${b}) − (+${c}) = ?`,
        `${a - b - c}`,
        [`${a + b - c} („Minus Minus“ nicht zu Plus aufgelöst!)`, `${-(a - b - c)}`, `${a - b + c}`],
        `Löse zuerst die Klammern auf: (${a}) − (${b}) − (+${c}) = ${a} + ${Math.abs(b)} − ${c}!`,
        `${a} + ${Math.abs(b)} − ${c} = ${a - b} − ${c} = ${a - b - c}.`
      );
    }
    if (mode === 1) {
      const f1 = -((idx % 8) + 2);
      const f2 = -(((idx * 3) % 7) + 2);
      const sub = ((idx * 5) % 15) + 4;
      const res = f1 * f2 - sub;
      return makeQ(
        `Punkt-vor-Strich mit Vorzeichen (${idx}): Welchen Wert hat (${f1}) · (${f2}) − ${sub}?`,
        `${res}`,
        [`${-(f1 * f2) - sub} (− · − fälschlich negativ gelassen!)`, `${f1 * (f2 - sub)}`, `${res + 2 * sub}`],
        `Zuerst (${f1}) · (${f2}) = +${f1 * f2} (Minus mal Minus = Plus!), danach − ${sub}!`,
        `(${f1}) · (${f2}) − ${sub} = ${f1 * f2} − ${sub} = ${res}.`
      );
    }
    // Spiegelung / Verschiebung in 4 Quadranten
    const px = ((idx % 7) + 2) * (idx % 2 === 0 ? -1 : 1);
    const py = (((idx * 3) % 6) + 2) * (idx % 3 === 0 ? 1 : -1);
    const mirrorX = Math.floor(idx / 3) % 2 === 0;
    return mirrorX
      ? makeQ(
          `4-Quadranten-Koordinatensystem (${idx}): Der Punkt P(${px} | ${py}) wird an der x-ACHSE gespiegelt. Welche Koordinaten hat der Bildpunkt P'?`,
          `P'(${px} | ${-py})`,
          [`P'(${-px} | ${py}) (das wäre Spiegelung an der y-Achse!)`, `P'(${-px} | ${-py}) (Punktspiegelung am Ursprung!)`, `P'(${py} | ${px})`],
          'Beim Spiegeln an der waagerechten x-Achse bleibt der Rechtswert x gleich und der Hochwert y wechselt sein Vorzeichen!',
          `Spiegelung an der x-Achse: P(${px} | ${py}) ↦ P'(${px} | ${-py}).`
        )
      : makeQ(
          `Kontostand & Temperatursprung (${idx}): Ein Konto steht bei ${-Math.abs(px * 15)} € (Soll). Es werden ${Math.abs(py * 10)} € abgebucht und danach ${Math.abs(px * 20)} € eingezahlt. Wie lautet der neue Kontostand?`,
          `${-Math.abs(px * 15) - Math.abs(py * 10) + Math.abs(px * 20)} €`,
          [`${-Math.abs(px * 15) + Math.abs(py * 10) + Math.abs(px * 20)} €`, `${Math.abs(px * 15) + Math.abs(py * 10) - Math.abs(px * 20)} €`, `0 €`],
          `Rechne Schritt für Schritt: −${Math.abs(px * 15)} − ${Math.abs(py * 10)} + ${Math.abs(px * 20)}!`,
          `Neuer Stand: −${Math.abs(px * 15) + Math.abs(py * 10)} € + ${Math.abs(px * 20)} € = ${-Math.abs(px * 15) - Math.abs(py * 10) + Math.abs(px * 20)} €.`
        );
  }
];

// ---------------- WELT 7.2: PROPORTIONALITÄT & PROZENTRECHNUNG ----------------
const MA_7_2_STATICS = [
  makeQ('Wie unterscheiden sich die drei Grundbegriffe „Grundwert G“, „Prozentwert W“ und „Prozentsatz p%“ – und welche Grundgleichung verbindet sie?',
    'G = das Ganze (entspricht 100 %), W = der zahlenmäßige Teil/Anteil, p% = der Anteil in Hundertsteln (p/100); es gilt W = G · (p/100), G = W / (p/100) und p/100 = W / G!',
    ['Der Grundwert G ist immer die kleinste der drei Zahlen und entspricht dem Rabattbetrag in Euro',
     'Zieht man von 100 € erst 20 % Rabatt ab und schlägt danach wieder 20 % auf, landet man wieder exakt bei 100 € (Falle: 80 € + 20 % von 80 € = 96 €!)',
     'Prozentsatz p% berechnet man durch G / W · 100'],
    'Berühmteste Prozentfalle im Alltag: Nach −20 % ist der NEUE Grundwert nur noch 80 € – +20 % beziehen sich nun auf 80 € (+16 € → 96 €, nicht 100 €)!',
    'Auf Veränderung des Grundwerts achten! Wachstumsfaktor: +19 % MwSt. entspricht · 1,19; −15 % Rabatt entspricht · 0,85.'),
  makeQ('Wie berechnet man bei der einfachen Zinsrechnung die Zinsen Z für t Tage bzw. m Monate (deutsches Bankjahr = 360 Zinstage, 1 Monat = 30 Tage)?',
    'Jahreszinsen: Z = K · (p/100) • Monatszinsen: Z = K · (p/100) · (m / 12) • Tageszinsen: Z = K · (p/100) · (t / 360)',
    ['Für 9 Monate multipliziert man die Jahreszinsen mit 12 / 9 statt mit 9 / 12',
     'Im deutschen Bankwesen rechnet man bei der Tageszinsformel standardmäßig mit 400 Tagen pro Jahr',
     'Kapital K entspricht in der Prozentrechnung dem Prozentwert W (nein: Kapital K = Grundwert G, Zinsen Z = Prozentwert W!)'],
    'Zuordnung Prozent ↔ Zins: Kapital K ≙ Grundwert G • Zinssatz p% ≙ Prozentsatz p% • Jahreszinsen Z ≙ Prozentwert W (+ Zeitfaktor t/360 bzw. m/12)!',
    'Für Teile eines Jahres werden die vollen Jahreszinsen K · p/100 anteilig mit m/12 bzw. t/360 multipliziert.')
];

const MA_7_2_GENS = [
  (rng, idx) => {
    const mode = idx % 4;
    if (mode === 0) {
      // Grundwert G gesucht (besonders oft Prüfungsaufgabe: z.B. nach Rabatt kostet Jacke noch X €!)
      const G = pick(rng, [60, 80, 120, 150, 200, 250, 300, 400]);
      const discPct = pick(rng, [10, 15, 20, 25, 30]);
      const newPrice = (G * (100 - discPct)) / 100;
      return makeQ(
        `Grundwert rückwärts nach Rabatt (${idx}): Nach einem Preisnachlass von ${discPct} % kostet ein Fahrradhelm/Rucksack jetzt noch ${fmtDE(newPrice)} €. Wie hoch war der ursprüngliche Originalpreis G (100 %)?`,
        `${G} €`,
        [`${fmtDE(newPrice * (1 + discPct / 100), 2)} € (einfach ${discPct} % vom reduzierten Preis draufgerechnet!)`, `${fmtDE(newPrice + discPct)} €`, `${G + 20} €`],
        `${fmtDE(newPrice)} € entsprechen NICHT 100 %, sondern ${100 - discPct} % des Originalpreises → G = ${fmtDE(newPrice)} € : 0,${100 - discPct}!`,
        `${100 - discPct} % ≙ ${fmtDE(newPrice)} €  ⇒  1 % ≙ ${fmtDE(G / 100, 2)} €  ⇒  100 % (Originalpreis G) = ${G} €.`
      );
    }
    if (mode === 1) {
      // Prozentsatz p% gesucht
      const G = pick(rng, [25, 40, 50, 80, 125, 200, 250, 500]);
      const p = pick(rng, [8, 12, 16, 24, 32, 36, 44, 64, 72].filter(v => (G * v) % 100 === 0));
      const safeP = p || 20;
      const W = (G * safeP) / 100;
      return makeQ(
        `Prozentsatz bestimmen (${idx}): Von ${G} Schülerinnen und Schülern fahren ${W} mit dem Fahrrad zur Schule. Welchem Prozentsatz p% entspricht das?`,
        `${safeP} %`,
        [`${W} %`, `${100 - safeP} %`, `${fmtDE((G / W) * 10, 1)} %`],
        `Teile den Teil W (${W}) durch das Ganze G (${G}) und multipliziere mit 100 % (bzw. erweitere ${W}/${G} auf Hundertstel)!`,
        `p% = (${W} / ${G}) · 100 % = ${safeP} %.`
      );
    }
    if (mode === 2) {
      // Unterjährige Zinsen (Monate!)
      const K = pick(rng, [1200, 1800, 2400, 3000, 3600, 4800]);
      const p = pick(rng, [3, 4, 5]);
      const months = pick(rng, [3, 4, 6, 8, 9]);
      const Z = (K * p * months) / (100 * 12);
      return makeQ(
        `Monatszinsen berechnen (${idx}): Ein Kapital K = ${K.toLocaleString('de-DE')} € wird für ${months} Monate zu einem Jahreszinssatz von p = ${p} % angelegt. Wie viel Zinsen Z bringt es in diesen ${months} Monaten?`,
        `${fmtDE(Z)} €`,
        [`${fmtDE((K * p) / 100)} € (volle Jahreszinsen für 12 Monate statt ${months} Monate!)`, `${fmtDE(Z * 2)} €`, `${fmtDE((K * p * 12) / (100 * months), 1)} €`],
        `Jahreszinsen = ${K} · ${p}/100 = ${(K * p) / 100} €; multipliziere das mit dem Zeitanteil ${months}/12!`,
        `Z = ${K} € · (${p}/100) · (${months}/12) = ${fmtDE(Z)} €.`
      );
    }
    // Antiproportionaler Dreisatz (Pumpen / Vorrat)
    const pumps1 = pick(rng, [3, 4, 5, 6]);
    const hours1 = pick(rng, [6, 8, 10, 12]);
    const total = pumps1 * hours1;
    const pumps2 = pick(rng, [2, 3, 4, 5, 6, 8, 9, 10, 12, 15].filter(x => x !== pumps1 && total % x === 0));
    const hours2 = total / pumps2;
    return makeQ(
      `Direkt oder indirekt proportional? (${idx}): ${pumps1} gleich starke Wasserpumpen leeren ein Becken in ${hours1} Stunden. Wie lange benötigen ${pumps2} solcher Pumpen für dasselbe Becken?`,
      `${hours2} Stunden (antiproportional / produktgleich)`,
      [`${fmtDE((hours1 / pumps1) * pumps2, 1)} Stunden (fälschlich direkt proportional gerechnet!)`, `${hours2 + 2} Stunden`, `${Math.abs(hours1 - (pumps2 - pumps1)) || 1} Stunden`],
      `Mehr Pumpen brauchen WENIGER Zeit (produktgleich): 1 Pumpe allein bräuchte ${pumps1} · ${hours1} = ${total} Pumpenstunden!`,
      `Gesamtarbeit = ${total} Pumpenstunden ⇒ bei ${pumps2} Pumpen dauert es ${total} : ${pumps2} = ${hours2} Stunden.`
    );
  }
];

// ---------------- WELT 7.3: TERME & LINEARE GLEICHUNGEN ----------------
const MA_7_3_STATICS = [
  makeQ('Welche Umformungen sind „Äquivalenzumformungen“ einer Gleichung (verändern die Lösungsmenge L also NICHT) – und welche Operation ist streng VERBOTEN?',
    'Auf BEIDEN Seiten dieselbe Zahl / denselben Term addieren oder subtrahieren sowie beide Seiten mit derselben Zahl ≠ 0 multiplizieren oder durch sie dividieren; Multiplizieren mit 0 (macht 0 = 0!) und Dividieren durch 0 sind VERBOTEN!',
    ['Man darf auf der linken Seite +5 rechnen und die rechte Seite unverändert lassen',
     'Multipliziert man beide Seiten einer Gleichung mit 0, findet man sofort die eindeutige Lösung x',
     'Eine lineare Gleichung hat in den rationalen Zahlen ℚ ausnahmslos immer genau eine Lösung'],
    'Wann hat eine lineare Gleichung KEINE Lösung bzw. UNENDLICH VIELE Lösungen? 2x + 3 = 2x + 7 ⇒ 3 = 7 (falsch → L = ∅); 2(x + 3) = 2x + 6 ⇒ 6 = 6 (allgemeingültig → L = ℚ)!',
    'Waage-Prinzip: Jede Äquivalenzumformung muss links und rechts vom Gleichheitszeichen exakt symmetrisch ausgeführt werden.'),
  makeQ('Worauf muss man beim Zusammenfassen von Termen und Auflösen von Klammern wie 5x − 2 · (3x − 4) besonders achten?',
    'Der Faktor −2 vor der Klammer muss mit JEDEM Glied in der Klammer unter Beachtung der Vorzeichen multipliziert werden: 5x − 6x + 8 = −x + 8!',
    ['Man multipliziert −2 nur mit 3x und lässt −4 unverändert stehen: 5x − 6x − 4 = −x − 4 (häufigster Vorzeichen-/Verteilungsfehler!)',
     'Man rechnet zuerst 5x − 2 = 3x und multipliziert danach mit (3x − 4)',
     '−x + 8 lässt sich weiter zu 7x zusammenfassen'],
    'Doppelte Gefahrenstelle bei −2 · (3x − 4): 1. Punkt-vor-Strich (NICHT 5x − 2 rechnen!) und 2. (−2) · (−4) = +8!',
    'Ausmultiplizieren mit negativem Vorfaktor kehrt alle Vorzeichen in der Klammer um: a − k(bx − c) = a − kbx + kc.')
];

const MA_7_3_GENS = [
  (rng, idx) => {
    const mode = idx % 3;
    if (mode === 0) {
      // Gleichung mit Minusklammer!
      const x = (idx % 13) - 5; // -5..7
      const a = (idx % 5) + 5;  // 5..9
      const k = (idx % 3) + 2;  // 2..4 (sodass a - k >= 1)
      const c = (idx % 7) + 2;
      // a*x - k*(x - c) = (a - k)*x + k*c
      const rhs = (a - k) * x + k * c;
      const wrongSignX = fmtDE((rhs + k * c) / (a - k), 1);
      return makeQ(
        `Gleichung mit Minusklammer (${idx}): Löse nach x auf: ${a}x − ${k}·(x − ${c}) = ${rhs}`,
        `x = ${x}`,
        [`x = ${wrongSignX === String(x) ? x + 2 : wrongSignX} (−${k}·(−${c}) als −${k * c} statt +${k * c} gerechnet!)`, `x = ${x + 3}`, `x = ${-x === x ? x - 1 : -x}`],
        `Klammer auflösen: ${a}x − ${k}x + ${k * c} = ${rhs}  ⇒  ${a - k}x + ${k * c} = ${rhs}!`,
        `${a - k}x + ${k * c} = ${rhs}  | − ${k * c}  ⇒  ${a - k}x = ${rhs - k * c}  ⇒  x = ${x}.`
      );
    }
    if (mode === 1) {
      // Textgleichung aufstellen & lösen (Dreiecksumfang oder Altersrätsel)
      const x = (idx % 9) + 6; // 6..14
      const diff = (idx % 5) + 3;
      const sum = x + (x + diff) + 2 * x; // 4x + diff
      return makeQ(
        `Sachproblem mit Gleichung (${idx}): Ein Dreieck hat den Umfang ${sum} cm. Seite b ist um ${diff} cm länger als Seite a, und Seite c ist doppelt so lang wie Seite a. Wie lang ist Seite a?`,
        `a = ${x} cm (b = ${x + diff} cm, c = ${2 * x} cm)`,
        [`a = ${fmtDE(sum / 4, 1)} cm (+ ${diff} vergessen!)`, `a = ${x + 2} cm`, `a = ${fmtDE((sum + diff) / 4, 1)} cm`],
        `Stelle den Umfangsterm mit a = x auf: x + (x + ${diff}) + 2x = ${sum}  ⇒  4x + ${diff} = ${sum}!`,
        `4x + ${diff} = ${sum}  ⇒  4x = ${sum - diff}  ⇒  a = x = ${x} cm.`
      );
    }
    // Termwert für negative Einsetzung berechnen!
    const xVal = -((idx % 4) + 2); // -2..-5
    const a = (idx % 3) + 2;
    const b = (idx % 5) + 3;
    // T(x) = a*x^2 - b*x
    const val = a * (xVal * xVal) - b * xVal;
    const wrongSq = -a * (xVal * xVal) - b * xVal;
    const wrongMid = a * (xVal * xVal) + b * xVal;
    return makeQ(
      `Negative Zahl in Term einsetzen (${idx}): Berechne den Wert des Terms T(x) = ${a}x² − ${b}x für x = ${xVal}!`,
      `${val}`,
      [`${wrongMid} (−${b} · (${xVal}) als negativ statt positiv gerechnet!)`, `${wrongSq} ((${xVal})² negativ gelassen!)`, `${val - 10}`],
      `Setze mit Klammern ein: ${a}·(${xVal})² − ${b}·(${xVal}) = ${a}·${xVal * xVal} + ${b * Math.abs(xVal)}!`,
      `T(${xVal}) = ${a} · ${xVal * xVal} − ${b} · (${xVal}) = ${a * xVal * xVal} + ${b * Math.abs(xVal)} = ${val}.`
    );
  }
];

// ---------------- WELT 7.4: DREIECKSKONSTRUKTION & STATISTIK ----------------
const MA_7_4_STATICS = [
  makeQ('Welche Bedingung müssen drei Streckenlängen a, b, c erfüllen, damit sich aus ihnen überhaupt ein Dreieck konstruieren lässt („Dreiecksungleichung“) – und wie lauten die vier Kongruenzsätze?',
    'Dreiecksungleichung: Die Summe je zweier Seiten muss strikt GRÖSSER sein als die dritte Seite (z. B. a + b > c); Kongruenzsätze: SSS, SWS (eingeschlossener Winkel!), WSW (bzw. SWW) und SSWg (Winkel gegenüber der GRÖSSEREN Seite!)',
    ['Aus beliebigen drei Längen wie a = 3 cm, b = 4 cm und c = 9 cm lässt sich immer ein geschlossenes Dreieck konstruieren',
     'Zwei Seiten und der Winkel gegenüber der KÜRZEREN Seite (SSWk) legen ein Dreieck immer eindeutig fest',
     'Drei gegebene Innenwinkel (WWW) legen die Größe eines Dreiecks eindeutig kongruent fest'],
    'Warum scheitert a = 3 cm, b = 4 cm, c = 9 cm? Weil die beiden kurzen Arme 3 + 4 = 7 cm selbst flach ausgestreckt die 9 cm lange Grundseite gar nicht überbrücken können!',
    'Dreiecksungleichung prüft Konstruierbarkeit; SSS, SWS, WSW und SSWg garantieren Eindeutigkeit bis auf Kongruenz.'),
  makeQ('Welche Bedeutung haben die Schnittpunkte der besonderen Linien im Dreieck: 1. Mittelsenkrechten, 2. Winkelhalbierenden, 3. Seitenhalbierenden (Schwerelinien)?',
    '1. Mittelsenkrechten → Umkreismittelpunkt U (gleicher Abstand zu allen 3 Ecken) • 2. Winkelhalbierenden → Inkreismittelpunkt I (gleicher Abstand zu allen 3 Seiten) • 3. Seitenhalbierenden → Schwerpunkt S!',
    ['Die Mittelsenkrechten liefern den Inkreismittelpunkt und die Winkelhalbierenden immer den Umkreismittelpunkt',
     'Der Umkreismittelpunkt U muss bei jedem stumpfwinkligen Dreieck im Inneren des Dreiecks liegen (nein: bei stumpfwinkligen außen, bei rechtwinkligen genau auf der Hypotenusenmitte!)',
     'Die drei Höhen eines Dreiecks schneiden sich nie in einem gemeinsamen Punkt'],
    'Und beim rechtwinkligen Dreieck (Satz des Thales!): Der Umkreismittelpunkt U liegt exakt im Mittelpunkt der Hypotenuse!',
    'Punkte auf der Mittelsenkrechten von AB sind gleich weit von den ECKEN A und B entfernt (→ Umkreis); Punkte auf der Winkelhalbierenden sind gleich weit von beiden SCHENKELN/SEITEN entfernt (→ Inkreis).'),
  makeQ('Wann unterscheidet sich das „arithmetische Mittel x̄“ (Durchschnitt) stark vom „Median (Zentralwert)“ – und wie rechnet man einen relativen Anteil h in den Mittelpunktswinkel α eines Kreisdiagramms um?',
    'Ein einzelner extremer Ausreißer (z. B. ein Milliardär im Café) zieht das arithmetische Mittel stark nach oben, lässt den Median in der Mitte aber fast unberührt; im Kreisdiagramm gilt α = h · 360° (1 % ≙ 3,6°)!',
    ['Der Median reagiert extrem empfindlich auf einzelne Ausreißer am oberen Rand, während der Durchschnitt unverändert bleibt',
     'In einem Kreisdiagramm entspricht ein Anteil von 25 % einem Winkel von 25° (nein: 0,25 · 360° = 90°!)',
     'Bei einer geraden Anzahl von 6 geordneten Werten gibt es keinen Median (doch: der Mittelwert der beiden mittleren Plätze 3 und 4!)'],
    'Kreisdiagramm-Anker: 100 % ≙ 360° • 50 % ≙ 180° • 25 % ≙ 90° • 10 % ≙ 36° • 1 % ≙ 3,6°!',
    'Der Median ist robust gegenüber Ausreißern; für Kreisdiagramme multipliziert man die relative Häufigkeit h mit dem Vollwinkel 360°.')
];

const MA_7_4_GENS = [
  (rng, idx) => {
    const mode = idx % 3;
    if (mode === 0) {
      // Satz des Thales + gleichschenklige Teildreiecke mit dem Radius!
      const alpha = (idx % 55) + 20; // 20°..74°
      const beta = 90 - alpha;
      return makeQ(
        `Satz des Thales (${idx}): Punkt C liegt auf dem Halbkreis (Thaleskreis) über dem Durchmesser AB. Der Winkel bei A beträgt α = ${alpha}°. Wie groß sind der Winkel γ bei C und der Winkel β bei B?`,
        `γ = 90° (Satz des Thales) und β = ${beta}°`,
        [`γ = ${180 - 2 * alpha}° und β = ${alpha}°`, `γ = 90° und β = ${180 - alpha}° (Winkelsumme wäre 270°!)`, `γ = 60° und β = ${120 - alpha}°`],
        `Nach dem Satz des Thales hat jedes Dreieck auf dem Halbkreis über AB bei C einen rechten Winkel (γ = 90°); damit bleibt β = 90° − α!`,
        `γ = 90° (Thales)  ⇒  β = 180° − 90° − ${alpha}° = ${beta}°.`
      );
    }
    if (mode === 1) {
      // Kreisdiagramm-Winkel
      const pcts = [5, 10, 15, 20, 25, 30, 35, 40, 45, 60, 75];
      const p = pcts[idx % pcts.length];
      const deg = (p * 360) / 100;
      return makeQ(
        `Kreisdiagramm zeichnen (${idx}): Bei einer Umfrage stimmten ${p} % für ein Projekt. Welchen Mittelpunktswinkel α muss dieser Sektor im Kreisdiagramm erhalten?`,
        `${fmtDE(deg)}°`,
        [`${p}° (Prozentzahl einfach als Gradzahl übernommen!)`, `${fmtDE(p * 1.8)}° (mit 180° statt 360° gerechnet!)`, `${fmtDE(360 - deg)}°`],
        `1 % vom Vollkreis (360°) sind 3,6° → rechne ${p} · 3,6° (bzw. ${fmtDE(p / 100)} · 360°)!`,
        `α = (${p} / 100) · 360° = ${fmtDE(deg)}°.`
      );
    }
    // Dreiecksungleichung prüfen!
    const validTriples = [
      { ok: 'a = 5 cm, b = 7 cm, c = 10 cm (denn 5 + 7 = 12 > 10)', b1: 'a = 3 cm, b = 4 cm, c = 8 cm (3 + 4 < 8!)', b2: 'a = 4 cm, b = 5 cm, c = 9 cm (4 + 5 = 9 ergibt nur eine flache Strecke!)', b3: 'a = 2 cm, b = 11 cm, c = 6 cm (2 + 6 < 11!)' },
      { ok: 'a = 6 cm, b = 6 cm, c = 11 cm (denn 6 + 6 = 12 > 11)', b1: 'a = 5 cm, b = 5 cm, c = 10 cm (5 + 5 = 10, kein Dreieck!)', b2: 'a = 2 cm, b = 3 cm, c = 7 cm (2 + 3 < 7!)', b3: 'a = 12 cm, b = 4 cm, c = 6 cm (4 + 6 < 12!)' },
      { ok: 'a = 8 cm, b = 9 cm, c = 14 cm (denn 8 + 9 = 17 > 14)', b1: 'a = 4 cm, b = 6 cm, c = 11 cm (4 + 6 < 11!)', b2: 'a = 3 cm, b = 9 cm, c = 12 cm (3 + 9 = 12!)', b3: 'a = 15 cm, b = 5 cm, c = 8 cm (5 + 8 < 15!)' }
    ];
    const vt = validTriples[idx % validTriples.length];
    return makeQ(
      `Dreiecksungleichung (${idx}): Nur aus EINER dieser vier Seitenlängen-Angaben lässt sich wirklich ein Dreieck konstruieren. Aus welcher?`,
      vt.ok.split(' (')[0],
      [vt.b1.split(' (')[0], vt.b2.split(' (')[0], vt.b3.split(' (')[0]],
      'Prüfe bei jedem Trio: Sind die beiden KÜRZEREN Seiten zusammen echt länger als die längste Seite?',
      `Nur bei ${vt.ok} ist die Dreiecksungleichung erfüllt; bei den anderen drei reichen die beiden kurzen Seiten nicht über die längste Seite.`
    );
  }
];

/* ============================================================================
   MATHEMATIK KLASSE 8 (ma_8_1 bis ma_8_4)
   ============================================================================ */

// ---------------- WELT 8.1: TERME, KLAMMERN & BINOME ----------------
const MA_8_1_STATICS = [
  makeQ('Wie multipliziert man das Produkt zweier Summen (a + b) · (c + d) aus – und wie ergeben sich daraus als Spezialfälle die drei binomischen Formeln?',
    'Jedes Glied der ersten Klammer mit jedem Glied der zweiten Klammer multiplizieren (ac + ad + bc + bd); daraus folgen 1. (a+b)² = a² + 2ab + b², 2. (a−b)² = a² − 2ab + b² und 3. (a+b)(a−b) = a² − b²!',
    ['Es gilt einfach (a + b)² = a² + b² und (a − b)² = a² − b² ohne mittleres Glied (berühmtester Algebra-Fehler!)',
     'Bei der 2. binomischen Formel (a − b)² steht hinten vor b² ein Minuszeichen: a² − 2ab − b²',
     'Auch a² + b² mit Plus dazwischen lässt sich mit der 3. binomischen Formel in (a + b)(a + b) zerlegen'],
    'Quadratflächen-Beweis für (a + b)²: Neben den beiden Quadraten a² und b² liegen im großen Quadrat noch ZWEI Rechtecke der Fläche a·b (+ 2ab) – und (−b)·(−b) ergibt hinten immer +b²!',
    'In der 1. und 2. binomischen Formel ist das quadratische Endglied +b² stets positiv und das Mischglied ±2ab unverzichtbar; in der 3. Formel heben sich +ab und −ab zu a² − b² auf.'),
  makeQ('Wie schreibt man sehr große und sehr kleine Zahlen in „wissenschaftlicher Schreibweise (Gleitkommadarstellung)“ mit Zehnerpotenzen – und wofür stehen Milli, Mikro, Nano, Kilo, Mega, Giga?',
    'Als a · 10ⁿ mit 1 ≤ |a| < 10 (genau EINE Ziffer ≠ 0 vor dem Komma!): Kilo = 10³, Mega = 10⁶, Giga = 10⁹ • Milli = 10⁻³, Mikro (µ) = 10⁻⁶, Nano (n) = 10⁻⁹',
    ['0,00045 schreibt man wissenschaftlich als 45 · 10⁻⁵ oder 0,45 · 10⁻³ statt 4,5 · 10⁻⁴',
     'Ein negativer Exponent wie 4,5 · 10⁻⁴ bedeutet eine negative Zahl −45.000',
     'Mega steht für 10⁹ (Milliarde) und Nano für 10⁻³ (Tausendstel)'],
    'Zähl-Trick für 0,00045 = 4,5 · 10⁻⁴: Um wie viele Stellen rutscht das Komma nach rechts hinter die 4? Um 4 Stellen (bzw. 4 Nullen inklusive der führenden 0)!',
    'Wissenschaftliche Normdarstellung nutzt eine Mantisse 1 ≤ |a| < 10 mal Zehnerpotenz 10ⁿ (n ∈ ℤ).')
];

const MA_8_1_GENS = [
  (rng, idx) => {
    const mode = idx % 3;
    if (mode === 0) {
      // Binomische Formeln MIT Vorfaktoren, z.B. (2x - 3y)^2 oder (3x + 5)(3x - 5)
      const a = (idx % 4) + 2; // 2..5
      const b = ((idx * 3) % 6) + 2; // 2..7
      const type = Math.floor(idx / 3) % 3;
      if (type === 0 || type === 1) {
        const minus = type === 1;
        return makeQ(
          `Binomische Formel mit Vorfaktor (${idx}): Multipliziere vollständig aus: (${a}x ${minus ? '−' : '+'} ${b})² = ?`,
          `${a * a}x² ${minus ? '−' : '+'} ${2 * a * b}x + ${b * b}`,
          [`${a * a}x² ${minus ? '−' : '+'} ${b * b} (Mittelglied 2ab vergessen!)`, `${a}x² ${minus ? '−' : '+'} ${2 * a * b}x + ${b * b} (Vorfaktor ${a} nicht mitquadriert!)`, `${a * a}x² ${minus ? '−' : '+'} ${a * b}x ${minus ? '−' : '+'} ${b * b}`],
          `Beachte (${a}x)² = ${a * a}x², Mittelglied 2 · ${a}x · ${b} = ${2 * a * b}x und hinten IMMER + ${b}² = + ${b * b}!`,
          `(${a}x ${minus ? '−' : '+'} ${b})² = (${a}x)² ${minus ? '−' : '+'} 2·${a}x·${b} + ${b}² = ${a * a}x² ${minus ? '−' : '+'} ${2 * a * b}x + ${b * b}.`
        );
      }
      return makeQ(
        `3. binomische Formel rückwärts faktorisiert (${idx}): Zerlege ${a * a}x² − ${b * b} in ein Produkt!`,
        `(${a}x + ${b}) · (${a}x − ${b})`,
        [`(${a}x − ${b})²`, `(${a * a}x + ${b}) · (x − ${b})`, `${a}x · (${a}x − ${b * b})`],
        `Differenz zweier Quadrate erkennen: ${a * a}x² = (${a}x)² und ${b * b} = ${b}²!`,
        `(${a}x)² − ${b}² = (${a}x + ${b})(${a}x − ${b}).`
      );
    }
    if (mode === 1) {
      // Formel umstellen (Physik/Geometrie-Formeln!)
      const formulas = [
        { q: 'Stelle die Trapezflächenformel A = ((a + c) / 2) · h nach der Seite a um!', ans: 'a = (2 · A) / h − c', w1: 'a = (2 · A − c) / h', w2: 'a = A / (2 · h) − c', w3: 'a = (2 · A) / (h · c)' },
        { q: 'Stelle die Umfangsformel des Rechtecks U = 2 · a + 2 · b nach der Breite b um!', ans: 'b = (U − 2 · a) / 2  (bzw. U/2 − a)', w1: 'b = U / 2 − 2 · a', w2: 'b = U − 2 · a − 2', w3: 'b = (U + 2 · a) / 2' },
        { q: 'Stelle die Zylinder-Volumenformel V = π · r² · h nach der Höhe h um!', ans: 'h = V / (π · r²)', w1: 'h = V · π · r²', w2: 'h = (V / π) · r²', w3: 'h = √(V / (π · r))' },
        { q: 'Stelle die Dreiecksflächenformel A = (g · h) / 2 nach der Grundseite g um!', ans: 'g = (2 · A) / h', w1: 'g = A / (2 · h)', w2: 'g = 2 · A · h', w3: 'g = A − 2 · h' },
        { q: 'Stelle die lineare Funktionsgleichung y = m · x + b nach x um (für m ≠ 0)!', ans: 'x = (y − b) / m', w1: 'x = y / m − b (erst −b auf die ganze Seite, dann ALLES durch m!)', w2: 'x = (y + b) / m', w3: 'x = m · (y − b)' }
      ];
      const fm = formulas[idx % formulas.length];
      return makeQ(`Formeln umstellen (${idx}): ${fm.q}`, fm.ans, [fm.w1, fm.w2, fm.w3], 'Isoliere die gesuchte Größe Schritt für Schritt von außen nach innen mit Äquivalenzumformungen!', `Korrekt umgestellt: ${fm.ans}.`);
    }
    // Wissenschaftliche Schreibweise
    const coeff = fmtDE(((idx % 85) + 12) / 10, 1); // 1,2 .. 9,6
    const exp = idx % 2 === 0 ? ((idx % 5) + 4) : -((idx % 4) + 3);
    if (exp > 0) {
      const numVal = Math.round(parseFloat(coeff.replace(',', '.')) * Math.pow(10, exp));
      return makeQ(
        `Wissenschaftliche Zehnerpotenz (${idx}): Schreibe ${numVal.toLocaleString('de-DE')} in normierter wissenschaftlicher Schreibweise a · 10ⁿ (1 ≤ a < 10)!`,
        `${coeff} · 10^${exp}`,
        [`${fmtDE(parseFloat(coeff.replace(',', '.')) * 10, 0)} · 10^${exp} (Exponent nicht angepasst!)`, `${coeff} · 10^${exp - 1}`, `${coeff} · 10^(−${exp})`],
        `Setze das Komma direkt hinter die allererste Ziffer und zähle, um wie viele Stellen das Komma nach links gewandert ist!`,
        `${numVal.toLocaleString('de-DE')} = ${coeff} · 10^${exp}.`
      );
    }
    const zeros = '0,'.padEnd(2 + Math.abs(exp) - 1, '0');
    const decStr = `${zeros}${coeff.replace(',', '')}`;
    return makeQ(
      `Kleine Zahlen mit Zehnerpotenz (${idx}): Schreibe ${decStr} in normierter wissenschaftlicher Schreibweise!`,
      `${coeff} · 10^(${exp})`,
      [`${coeff} · 10^(${exp + 1})`, `${coeff} · 10^(${Math.abs(exp)}) (positives statt negatives Vorzeichen!)`, `0,${coeff.replace(',', '')} · 10^(${exp})`],
      `Zähle, um wie viele Stellen das Komma nach RECHTS hinter die erste Nicht-Null-Ziffer rückt (= negativer Exponent ${exp})!`,
      `${decStr} = ${coeff} · 10^(${exp}).`
    );
  }
];

// ---------------- WELT 8.2: LINEARE FUNKTIONEN & LGS ----------------
const MA_8_2_STATICS = [
  makeQ('Wie berechnet man die Steigung m einer Geraden f(x) = m · x + b aus zwei gegebenen Punkten P(x₁ | y₁) und Q(x₂ | y₂) – und woran erkennt man parallele Geraden?',
    'Differenzenquotient (Steigungsdreieck): m = (y₂ − y₁) / (x₂ − x₁) = Δy / Δx; zwei Geraden sind genau dann parallel, wenn sie DIESELBE Steigung m₁ = m₂ (bei verschiedenem b₁ ≠ b₂) besitzen!',
    ['m = (x₂ − x₁) / (y₂ − y₁) (Δx durch Δy verwechselt!)',
     'Zwei Geraden sind parallel, wenn sie denselben y-Achsenabschnitt b haben und sich ihre Steigungen unterscheiden',
     'Eine waagerechte Gerade parallel zur x-Achse (z. B. y = 4) hat gar keine Steigung statt m = 0 (Vorsicht: waagerecht hat m = 0; eine SENKRECHTE Gerade x = 4 ist kein Funktionsgraph!)'],
    'Wichtiger Funktionsbegriff: Eine Funktion ordnet jedem x GENAU EIN y zu! Eine senkrechte Gerade x = 4 ordnet der 4 unendlich viele y-Werte zu und ist deshalb keine Funktion!',
    'm = (y₂ − y₁) / (x₂ − x₁): m > 0 steigend, m = 0 waagerecht konstant, m < 0 fallend; gleiche Steigung bedeutet Parallelität.'),
  makeQ('Welche drei Lösungsfälle können bei einem linearen Gleichungssystem (LGS) aus zwei Gleichungen mit zwei Variablen x und y geometrisch auftreten?',
    '1. Genau EINE Lösung (Schnittpunkt S(x|y) bei verschiedenen Steigungen m₁ ≠ m₂) • 2. KEINE Lösung (echt parallele Geraden: m₁ = m₂, b₁ ≠ b₂ → Widerspruch wie 0 = 5) • 3. UNENDLICH VIELE Lösungen (identische Geraden: m₁ = m₂ und b₁ = b₂ → 0 = 0)!',
    ['Zwei Geraden in der Ebene schneiden sich immer in genau zwei verschiedenen Punkten',
     'Erhält man beim Einsetzungsverfahren am Ende die wahre Aussage 4 = 4, hat das LGS überhaupt keine Lösung',
     'Das Gleichsetzungs-, Einsetzungs- und Additionsverfahren liefern für dasselbe LGS unterschiedliche Lösungszahlen'],
    'Alle drei Lösungsverfahren (Gleichsetzen, Einsetzen, Addieren) führen auf exakt dasselbe Lösungspaar (x | y) – wähle einfach das bequemste für die gegebene Form!',
    'Geometrisch entspricht jede Lösung des LGS einem gemeinsamen Punkt beider Geraden.')
];

const MA_8_2_GENS = [
  (rng, idx) => {
    const mode = idx % 3;
    if (mode === 0) {
      // Geradengleichung aus 2 Punkten aufstellen!
      const m = pick(rng, [-3, -2, -1, 1, 2, 3, 4]);
      const b = ((idx % 9) - 4);
      const x1 = (idx % 3) + 1;
      const x2 = x1 + ((idx % 3) + 2);
      const y1 = m * x1 + b, y2 = m * x2 + b;
      const bStr = b === 0 ? '' : (b > 0 ? ` + ${b}` : ` − ${Math.abs(b)}`);
      return makeQ(
        `Gerade aus zwei Punkten (${idx}): Bestimme die Funktionsgleichung f(x) = m·x + b der Geraden durch P(${x1} | ${y1}) und Q(${x2} | ${y2})!`,
        `f(x) = ${m === 1 ? '' : (m === -1 ? '−' : m)}x${bStr}`,
        [`f(x) = ${fmtDE(1 / m, 2)}x${bStr} (Δx/Δy statt Δy/Δx gerechnet!)`, `f(x) = ${-m}x${bStr}`, `f(x) = ${m}x ${b >= 0 ? '− ' + (b + 2) : '+ ' + Math.abs(b - 2)}`],
        `Zuerst m = (${y2} − (${y1})) / (${x2} − ${x1}) = ${y2 - y1} / ${x2 - x1} = ${m}; dann P(${x1}|${y1}) in ${y1} = ${m}·${x1} + b einsetzen!`,
        `m = ${m} und b = ${y1} − (${m} · ${x1}) = ${b}  ⇒  f(x) = ${m === 1 ? '' : (m === -1 ? '−' : m)}x${bStr}.`
      );
    }
    if (mode === 1) {
      // LGS mit zwei allgemeinen Koeffizienten lösen
      const x = (idx % 9) - 3; // -3..5
      const y = ((idx * 3) % 9) - 2; // -2..6
      const a1 = 2, b1 = 3, c1 = a1 * x + b1 * y;
      const a2 = 4, b2 = -3, c2 = a2 * x + b2 * y; // +3y und -3y laden direkt zum Additionsverfahren ein!
      return makeQ(
        `LGS rechnerisch lösen (${idx}): Bestimme die Lösung (x | y) von (I) 2x + 3y = ${c1}  und  (II) 4x − 3y = ${c2}!`,
        `(${x} | ${y})`,
        [`(${y} | ${x}) (x und y vertauscht!)`, `(${-x} | ${y})`, `(${x + 1} | ${y - 1})`],
        `Additionsverfahren (I) + (II): +3y und −3y heben sich sofort weg → 6x = ${c1 + c2}!`,
        `(I)+(II) liefert 6x = ${c1 + c2} ⇒ x = ${x}; eingesetzt in (I): 2·(${x}) + 3y = ${c1} ⇒ 3y = ${3 * y} ⇒ y = ${y}.`
      );
    }
    // Punktprobe + Schnittpunkt zweier Geraden (Tarifvergleich!)
    const fixA = 18, perUnitA = 2;
    const fixB = 6, perUnitB = 4; // Schnitt bei x = 6, y = 30 -> variieren!
    const xCut = (idx % 8) + 4; // 4..11 Stunden
    const dm = (idx % 3) + 2;   // Preisdifferenz pro Stunde
    const mA = 3, mB = 3 + dm;
    const bB = (idx % 5) + 4;
    const bA = bB + dm * xCut;
    const yCut = mA * xCut + bA;
    return makeQ(
      `Tarifvergleich / Geradenschnittpunkt (${idx}): Bootsverleih A verlangt ${bA} € Grundgebühr plus ${mA} € pro Stunde (y = ${mA}x + ${bA}); Verleih B verlangt ${bB} € Grundgebühr plus ${mB} € pro Stunde (y = ${mB}x + ${bB}). Ab welcher Stundenzahl x sind beide exakt gleich teuer?`,
      `Bei x = ${xCut} Stunden (jeweils ${yCut} €)`,
      [`Bei x = ${xCut + 2} Stunden`, `Bei x = ${Math.round((bA + bB) / dm)} Stunden`, `Beide Tarife sind niemals gleich teuer`],
      `Gleichsetzen der beiden Funktionsgleichungen: ${mA}x + ${bA} = ${mB}x + ${bB}  ⇒  ${dm}x = ${bA - bB}!`,
      `${mA}x + ${bA} = ${mB}x + ${bB}  ⇒  ${dm}x = ${bA - bB}  ⇒  x = ${xCut} Stunden (Kosten y = ${yCut} €).`
    );
  }
];

// ---------------- WELT 8.3: FLÄCHEN, KREIS & ZYLINDER ----------------
const MA_8_3_STATICS = [
  makeQ('Welche Flächenformeln gelten für Parallelogramm, Dreieck und Trapez – und warum reicht bei einem schiefen Parallelogramm NICHT „Seite a mal schräge Nachbarseite b“?',
    'Parallelogramm: A = g · h_g • Dreieck: A = ½ · g · h_g • Trapez (a ∥ c): A = ½ · (a + c) · h – dabei muss die Höhe h IMMER SENKRECHT (90°) auf der Grundseite stehen!',
    ['Beim Parallelogramm gilt genau wie beim Rechteck A = a · b mit der schrägen Seitenkante b',
     'Beim Trapez multipliziert man die beiden parallelen Seiten: A = a · c · h',
     'Klappt man ein Gelenk-Rechteck schief zu einem flachen Parallelogramm zusammen, bleibt sein Flächeninhalt unverändert'],
    'Drückt man einen Gelenkrahmen aus vier Stäben ganz flach zusammen, bleiben die Seitenlängen a und b gleich, aber die senkrechte Höhe h (und damit die Fläche A = a·h) schrumpft fast auf null!',
    'Durch Abschneiden und Ansetzen eines rechtwinkligen Teildreiecks verwandelt sich jedes Parallelogramm in ein flächengleiches Rechteck mit A = g · h.'),
  makeQ('Wie berechnet man Kreisumfang U, Kreisfläche A sowie Volumen V und Oberfläche O eines geraden Prismas bzw. eines Kreiszylinders (Radius r, Höhe h)?',
    'Kreis: U = 2·π·r = π·d und A = π·r² • Prisma allgemein: V = G · h und O = 2·G + U_G·h • Kreiszylinder: V = π · r² · h und O = 2·π·r² + 2·π·r·h!',
    ['Verdoppelt man den Radius r eines Kreises, verdoppeln sich sowohl Umfang U als auch Flächeninhalt A (Falle: Umfang verdoppelt sich, aber Fläche A = π·(2r)² VERVIERFACHT sich!)',
     'Die abgewickelte Mantelfläche M eines Zylinders ist ein Trapez mit der Fläche π · r² · h',
     'Bei gegebenem Durchmesser d = 10 cm setzt man in A = π · r² direkt r = 10 cm ein (Durchmesser-Radius-Falle!)'],
    'Zwei Prüfungs-Lebensretter am Kreis/Zylinder: 1. Immer prüfen, ob d oder r gegeben ist (r = d/2)! 2. Doppelter Radius (z. B. 40-cm-Pizza statt 20-cm-Pizza) hat VIERFACHE Fläche!',
    'Rollt man den Zylindermantel ab, entsteht ein Rechteck mit der Breite U = 2·π·r und der Höhe h → Mantelfläche M = 2·π·r·h.')
];

const MA_8_3_GENS = [
  (rng, idx) => {
    const mode = idx % 3;
    if (mode === 0) {
      // Kreis & Zylinder exakt als Vielfaches von π (und gerundet mit π ≈ 3,14) -> trainiert r vs. d!
      const r = (idx % 7) + 3; // 3..9 cm
      const d = 2 * r;
      const h = (idx % 6) + 4; // 4..9 cm
      const askCyl = idx % 2 === 0;
      if (askCyl) {
        const vPi = r * r * h;
        const mPi = 2 * r * h;
        return makeQ(
          `Kreiszylinder mit Durchmesser-Angabe (${idx}): Eine zylindrische Dose hat den DURCHMESSER d = ${d} cm und die Höhe h = ${h} cm. Gib Volumen V und Mantelfläche M exakt als Vielfaches von π an!`,
          `V = ${vPi}π cm³ (≈ ${fmtDE(vPi * 3.14, 1)} cm³) und M = ${mPi}π cm²`,
          [`V = ${d * d * h}π cm³ (Durchmesser d = ${d} statt Radius r = ${r} quadriert!)`, `V = ${2 * r * h}π cm³ und M = ${vPi}π cm²`, `V = ${fmtDE(vPi / 3, 1)}π cm³`],
          `Zuerst Durchmesser halbieren: r = ${d} cm : 2 = ${r} cm! Danach V = π · ${r}² · ${h} und Mantel M = 2 · π · ${r} · ${h}!`,
          `Mit r = ${r} cm gilt V = π · ${r * r} · ${h} = ${vPi}π cm³ und Mantelfläche M = 2 · π · ${r} · ${h} = ${mPi}π cm².`
        );
      }
      // Kreisring oder Pizza-Fläche
      const rBig = r + 2;
      const ringPi = rBig * rBig - r * r;
      return makeQ(
        `Kreisring-Fläche (${idx}): Ein kreisrunder Teich hat den Radius r₁ = ${r} m; darum führt ein 2 m breiter Weg (Außenradius r₂ = ${rBig} m). Wie groß ist die Fläche A_Weg des Kreisrings (als Vielfaches von π)?`,
        `A_Weg = ${ringPi}π m² (≈ ${fmtDE(ringPi * 3.14, 1)} m²)`,
        [`A_Weg = ${(rBig - r) * (rBig - r)}π m² = 4π m² ((r₂ − r₁)² statt r₂² − r₁² gerechnet!)`, `A_Weg = ${rBig * rBig}π m²`, `A_Weg = ${2 * (rBig - r)}π m²`],
        `Kreisring = Außenkreis minus Innenkreis: A = π · r₂² − π · r₁² = π · (${rBig}² − ${r}²)!`,
        `A_Weg = π · (${rBig * rBig} − ${r * r}) m² = ${ringPi}π m².`
      );
    }
    if (mode === 1) {
      // Dreiecksprisma Volumen & Oberfläche
      const triples = [[3, 4, 5], [6, 8, 10], [5, 12, 13]];
      const [a, b, c] = triples[idx % triples.length]; // rechtwinkliges Dreieck als Grundfläche: G = a*b/2, U_G = a+b+c
      const h = (idx % 6) + 5;
      const G = (a * b) / 2;
      const V = G * h;
      const O = 2 * G + (a + b + c) * h;
      return makeQ(
        `Dreiecksprisma (${idx}): Ein gerades Prisma der Höhe h = ${h} cm hat als Grundfläche ein rechtwinkliges Dreieck mit den Katheten a = ${a} cm, b = ${b} cm und der Hypotenuse c = ${c} cm. Berechne Volumen V und Oberfläche O!`,
        `V = ${V} cm³ und O = ${O} cm²`,
        [`V = ${a * b * h} cm³ (Faktor ½ beim Dreieck vergessen!) und O = ${O} cm²`, `V = ${V} cm³ und O = ${G + (a + b + c) * h} cm² (Deckfläche vergessen!)`, `V = ${(a + b + c) * h} cm³ und O = ${2 * V} cm²`],
        `Grundfläche G = (${a} · ${b}) / 2 = ${G} cm² → V = G · ${h} und O = 2·G + (${a} + ${b} + ${c}) · ${h}!`,
        `G = ${G} cm² ⇒ V = ${G} · ${h} = ${V} cm³ und O = 2·${G} + ${a + b + c}·${h} = ${2 * G} + ${(a + b + c) * h} = ${O} cm².`
      );
    }
    // Trapez rückwärts (fehlende parallele Seite c gesucht!)
    const a = (idx % 7) + 8;
    const c = (idx % 5) + 4;
    const h = ((idx % 4) + 2) * 2; // gerade Höhe für glatte Zahlen
    const A = ((a + c) / 2) * h;
    return makeQ(
      `Trapez rückwärts (${idx}): Ein Trapez (a ∥ c) hat den Flächeninhalt A = ${A} cm², die Höhe h = ${h} cm und die Grundseite a = ${a} cm. Wie lang ist die parallele Gegenseite c?`,
      `c = ${c} cm`,
      [`c = ${fmtDE(A / h, 1)} cm (das ist die Mittellinie (a + c)/2!)`, `c = ${(2 * A) / h} cm (a nicht abgezogen!)`, `c = ${c + 4} cm`],
      `Aus A = ((a + c) / 2) · h folgt a + c = (2 · ${A}) / ${h} = ${(2 * A) / h} cm – ziehe davon a = ${a} cm ab!`,
      `a + c = (2 · ${A}) / ${h} = ${a + c} cm  ⇒  c = ${a + c} − ${a} = ${c} cm.`
    );
  }
];

// ---------------- WELT 8.4: BOXPLOTS & ZWEISTUFIGER ZUFALL ----------------
const MA_8_4_STATICS = [
  makeQ('Welche fünf Kennwerte („Fünf-Punkte-Zusammenfassung“) stellt ein Boxplot dar – und woran erkennt man an einer schmalen vs. breiten Box die Streuung der mittleren 50 %?',
    'Minimum (linker Antennenrand), unteres Quartil q₁ (25 %), Median q₂ (Strich in der Box, 50 %), oberes Quartil q₃ (75 %) und Maximum (rechter Antennenrand); der Interquartilsabstand IQR = q₃ − q₁ gibt die Breite der Box (Streuung der mittleren 50 %) an!',
    ['Der Strich in der Box liegt immer exakt in der geometrischen Mitte der Box und zeigt das arithmetische Mittel an',
     'Liegt der rechte Teil der Box breiter als der linke, bedeutet das, dass dort doppelt so viele Personen liegen (nein: in jedem Viertel liegen ca. 25 %, sie verteilen sich dort nur über einen breiteren Wertebereich!)',
     'Aus einem fertigen Boxplot kann man immer die exakte Teilnehmerzahl n der Stichprobe ablesen'],
    'Klassische Boxplot-Falle: Ein breiteres Viertel im Boxplot enthält NICHT mehr Datenwerte (jeder der 4 Abschnitte enthält ~25 %), sondern dort liegen die 25 % weiter auseinander gestreut!',
    'Ein Boxplot gliedert die geordneten Daten in vier Viertel zu je ca. 25 % und macht Lage, Schiefe und Streuung (Spannweite & Boxbreite q₃ − q₁) sofort sichtbar.'),
  makeQ('Mit welchen typischen Tricks manipulieren irreführende Werbe- oder Zeitungsdiagramme den optischen Eindruck, obwohl die eingetragenen Zahlen stimmen?',
    '1. Abgeschnittene Hochachse (Start z. B. bei 95 statt bei 0 → 2 % Zuwachs wirkt wie Verdreifachung!), 2. gestauchte/ungleichmäßige Zeitachse oder 3. 3D-/Flächensymbole, bei denen doppelte Höhe vierfache Fläche bzw. achtfaches Volumen vortäuscht!',
    ['Jedes Säulendiagramm, dessen Hochachse bei 0 beginnt, ist eine unzulässige Manipulation',
     'Wenn man ein Piktogramm (z. B. ein Fass) in Höhe UND Breite verdoppelt, sieht es für den Betrachter auch genau doppelt so groß aus (nein: viermal so große Fläche!)',
     'Manipulationen in Diagrammen erkennt man nur an Rechtschreibfehlern in der Überschrift'],
    'Immer zuerst prüfen: Startet die y-Achse bei 0? Sind die Abstände auf der x-Achse gleichmäßig? Werden 2D-/3D-Bilder statt sauberer Säulenbreiten verzerrt?',
    'Seriöse Diagramme starten Mengenachsen bei 0, nutzen konstante Achseneinteilungen und verändern bei Säulen nur die Höhe, nicht gleichzeitig Breite und Tiefe.'),
  makeQ('Worin unterscheidet sich zweistufiges Ziehen „MIT Zurücklegen“ von Ziehen „OHNE Zurücklegen“ – und wann spart das „Gegenereignis Ē“ mit P(E) = 1 − P(Ē) enorm viel Rechenarbeit?',
    'Mit Zurücklegen bleiben die Bruch-Wahrscheinlichkeiten auf der 2. Stufe unverändert; OHNE Zurücklegen sinkt der Gesamtnenner im 2. Zug um 1 (und bei gleicher Farbe auch der Zähler um 1!); bei „MINDESTENS ein Treffer“ rechnet man blitzschnell 1 − P(gar kein Treffer)!',
    ['Ohne Zurücklegen bleiben alle Wahrscheinlichkeiten im 2. Zug exakt gleich wie im 1. Zug',
     'Das Gegenereignis zu „mindestens ein Treffer“ lautet „genau ein Treffer“ (nein: das Gegenereignis zu „mindestens einer“ ist „KEIN EINZIGER / null Treffer“!)',
     'Entlang eines Pfades werden die Zweigwahrscheinlichkeiten addiert'],
    'Merksatz für alle „Mindestens-eins“-Aufgaben: Statt 3 oder 7 einzelne Pfade zu addieren, gibt es für das Gegenereignis „kein einziger Treffer“ meist nur EINEN einzigen Pfad → P(mind. 1) = 1 − P(0)!',
    '1. Pfadregel (Produkt längs eines Pfades), 2. Pfadregel (Summe günstiger Pfade) und Gegenereignis P(E) = 1 − P(Ē) lösen jedes mehrstufige Baumdiagramm.')
];

const MA_8_4_GENS = [
  (rng, idx) => {
    const mode = idx % 3;
    if (mode === 0) {
      // Ziehen OHNE Zurücklegen!
      const urns = [
        { r: 3, b: 2 }, // N=5 -> N*(N-1)=20
        { r: 4, b: 2 }, // N=6 -> 30
        { r: 3, b: 3 }, // N=6 -> 30
        { r: 5, b: 3 }, // N=8 -> 56
        { r: 4, b: 6 }, // N=10 -> 90
        { r: 6, b: 4 }  // N=10 -> 90
      ];
      const u = urns[idx % urns.length];
      const N = u.r + u.b;
      const askSame = Math.floor(idx / 3) % 2 === 0;
      if (askSame) {
        const num = u.r * (u.r - 1);
        const den = N * (N - 1);
        const g = gcd(num, den);
        const wrongWithRepNum = u.r * u.r, wrongWithRepDen = N * N;
        const gw = gcd(wrongWithRepNum, wrongWithRepDen);
        return makeQ(
          `Ziehen OHNE Zurücklegen (${idx}): In einer Urne liegen ${u.r} rote und ${u.b} blaue Kugeln (insgesamt ${N}). Es werden nacheinander 2 Kugeln OHNE Zurücklegen gezogen. Wie groß ist die Wahrscheinlichkeit für „beide Kugeln rot“?`,
          `${num / g}/${den / g}`,
          [`${wrongWithRepNum / gw}/${wrongWithRepDen / gw} (wie MIT Zurücklegen gerechnet!)`, `${(2 * u.r) / gcd(2 * u.r, 2 * N)}/${(2 * N) / gcd(2 * u.r, 2 * N)}`, `${(u.r * u.b) / gcd(u.r * u.b, den)}/${den / gcd(u.r * u.b, den)}`],
          `1. Zug: ${u.r}/${N}; da die gezogene rote Kugel draußen bleibt, sind im 2. Zug nur noch ${u.r - 1} rote von ${N - 1} Kugeln übrig → (${u.r}/${N}) · (${u.r - 1}/${N - 1})!`,
          `P(R, R) = (${u.r}/${N}) · (${u.r - 1}/${N - 1}) = ${num}/${den} = ${num / g}/${den / g}.`
        );
      }
      // Verschiedenfarbig ohne Zurücklegen: P(R,B) + P(B,R) = 2 * r * b / (N*(N-1))!
      const numDiff = 2 * u.r * u.b;
      const den = N * (N - 1);
      const g = gcd(numDiff, den);
      const halfNum = u.r * u.b;
      const gh = gcd(halfNum, den);
      return makeQ(
        `Zwei Pfade im Baumdiagramm (${idx}): Aus ${u.r} roten und ${u.b} blauen Kugeln werden 2 Kugeln OHNE Zurücklegen gezogen. Wie groß ist die Wahrscheinlichkeit für „eine rote und eine blaue Kugel (Reihenfolge egal)“?`,
        `${numDiff / g}/${den / g}`,
        [`${halfNum / gh}/${den / gh} (nur Pfad Rot→Blau gezählt, Blau→Rot vergessen!)`, `${(2 * u.r * u.b) / gcd(2 * u.r * u.b, N * N)}/${(N * N) / gcd(2 * u.r * u.b, N * N)}`, `1/2`],
        `Es gehören ZWEI Pfade dazu: Pfad 1 (Rot, dann Blau: ${u.r}/${N} · ${u.b}/${N - 1}) PLUS Pfad 2 (Blau, dann Rot: ${u.b}/${N} · ${u.r}/${N - 1})!`,
        `P(verschiedenfarbig) = (${u.r}·${u.b})/${den} + (${u.b}·${u.r})/${den} = ${numDiff}/${den} = ${numDiff / g}/${den / g}.`
      );
    }
    if (mode === 1) {
      // Gegenereignis „mindestens einmal Treffer“ bei 2 oder 3 Versuchen mit Zurücklegen
      const pFailList = [
        { event: 'zweimal Würfeln mindestens eine 6', pNo: '25/36', pHit: '11/36', w1: '2/6 = 12/36 (Pfade einfach addiert!)', w2: '1/36 (das ist zweimal 6!)', w3: '10/36' },
        { event: 'dreimaligem Münzwurf mindestens einmal „Kopf“', pNo: '1/8', pHit: '7/8', w1: '3/8', w2: '3/2', w3: '1/2' },
        { event: 'zweimaligem Drehen eines Glücksrads (Gewinnchance 1/5) mindestens einen Gewinn', pNo: '16/25', pHit: '9/25', w1: '2/5 = 10/25', w2: '1/25', w3: '8/25' },
        { event: 'zweimaligem Drehen eines Glücksrads (Gewinnchance 3/10) mindestens einen Gewinn', pNo: '49/100 (49 %)', pHit: '51/100 (51 %)', w1: '60/100 (60 %)', w2: '9/100 (9 %)', w3: '42/100 (42 %)' }
      ];
      const pf = pFailList[idx % pFailList.length];
      return makeQ(
        `Trick mit dem Gegenereignis (${idx}): Wie groß ist die Wahrscheinlichkeit, bei ${pf.event} zu erzielen?`,
        pf.pHit, [pf.w1, pf.w2, pf.w3],
        `Berechne das Gegenereignis „GAR KEIN Treffer“ (P(0) = ${pf.pNo}) und ziehe es von 1 ab: P(mind. 1) = 1 − P(0)!`,
        `Gegenereignis P(kein Treffer) = ${pf.pNo}  ⇒  P(mindestens ein Treffer) = 1 − ${pf.pNo} = ${pf.pHit}.`
      );
    }
    // Boxplot-Kennwerte aus 8 oder 9 geordneten Daten bestimmen
    const base = (idx % 10) + 10;
    // 7 geordnete Werte: [base, base+2, base+5, base+8, base+11, base+14, base+20] -> q1 = 2. Wert (base+2), med = 4. Wert (base+8), q3 = 6. Wert (base+14)
    const d = [base, base + 2, base + 4, base + 7, base + 9, base + 13, base + 18];
    const q1 = d[1], med = d[3], q3 = d[5];
    const iqr = q3 - q1;
    return makeQ(
      `Boxplot-Kennwerte bestimmen (${idx}): Für eine geordnete Stichprobe aus 7 Werten gilt: [${d.join(' ; ')}]. Bestimme unteres Quartil q₁, Median, oberes Quartil q₃ und die Boxbreite (Interquartilsabstand IQR = q₃ − q₁)!`,
      `q₁ = ${q1}, Median = ${med}, q₃ = ${q3} und Boxbreite IQR = ${iqr}`,
      [`q₁ = ${d[0]}, Median = ${med}, q₃ = ${d[6]} und Boxbreite = ${d[6] - d[0]} (mit Minimum/Maximum und Spannweite verwechselt!)`, `q₁ = ${d[2]}, Median = ${med}, q₃ = ${d[4]} und IQR = ${d[4] - d[2]}`, `q₁ = ${q1}, Median = ${d[4]}, q₃ = ${q3} und IQR = ${q3 + q1}`],
      `Mitte der 7 Werte ist Platz 4 (${med}); die untere Hälfte [${d[0]}; ${d[1]}; ${d[2]}] hat Mitte q₁ = ${q1}, die obere Hälfte [${d[4]}; ${d[5]}; ${d[6]}] hat Mitte q₃ = ${q3}!`,
      `Median = ${med}, q₁ = ${q1}, q₃ = ${q3}  ⇒  Interquartilsabstand (Boxbreite) IQR = ${q3} − ${q1} = ${iqr}.`
    );
  }
];

const MATHE_58_BANKS = {
  ma_5_1: { statics: MA_5_1_STATICS, gens: MA_5_1_GENS },
  ma_5_2: { statics: MA_5_2_STATICS, gens: MA_5_2_GENS },
  ma_5_3: { statics: MA_5_3_STATICS, gens: MA_5_3_GENS },
  ma_5_4: { statics: MA_5_4_STATICS, gens: MA_5_4_GENS },
  ma_6_1: { statics: MA_6_1_STATICS, gens: MA_6_1_GENS },
  ma_6_2: { statics: MA_6_2_STATICS, gens: MA_6_2_GENS },
  ma_6_3: { statics: MA_6_3_STATICS, gens: MA_6_3_GENS },
  ma_6_4: { statics: MA_6_4_STATICS, gens: MA_6_4_GENS },
  ma_7_1: { statics: MA_7_1_STATICS, gens: MA_7_1_GENS },
  ma_7_2: { statics: MA_7_2_STATICS, gens: MA_7_2_GENS },
  ma_7_3: { statics: MA_7_3_STATICS, gens: MA_7_3_GENS },
  ma_7_4: { statics: MA_7_4_STATICS, gens: MA_7_4_GENS },
  ma_8_1: { statics: MA_8_1_STATICS, gens: MA_8_1_GENS },
  ma_8_2: { statics: MA_8_2_STATICS, gens: MA_8_2_GENS },
  ma_8_3: { statics: MA_8_3_STATICS, gens: MA_8_3_GENS },
  ma_8_4: { statics: MA_8_4_STATICS, gens: MA_8_4_GENS }
};

export function getMathe58QuestionsV34(campaignKey, worldId, targetCount = 100) {
  const bankKey = `${campaignKey}_${worldId}`;
  const entry = MATHE_58_BANKS[bankKey];
  if (!entry) return null;
  return assembleHybridDeck(`v34_m58_${bankKey}`, entry.statics, entry.gens, targetCount);
}