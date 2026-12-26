// js/mathe912V34.js
// QuestAcademy v3.4 – Mathe-Etappe 3: Vollständiger Aufgaben-Ausbau für Mathematik Klasse 9 bis 12 (MSA & Abitur Q1–Q4)
// Längen-ausbalancierte Konzept-, Geometrie-, Analysis-, Vektor- und Stochastik-Aufgaben für alle 16 Welten (ma_9_1..ma_12_4)

import { makeQ, pick, randInt, fmtDE, assembleHybridDeck } from './questionEngineV3.js';

function gcd(a, b) {
  let x = Math.abs(a), y = Math.abs(b);
  while (y) { const t = y; y = x % y; x = t; }
  return x || 1;
}

/* ============================================================================
   MATHEMATIK KLASSE 9 (ma_9_1 bis ma_9_4)
   ============================================================================ */

// ---------------- WELT 9.1: WURZELN & POTENZGESETZE ----------------
const MA_9_1_STATICS = [
  makeQ('Wie ist die Quadratwurzel √a für a ≥ 0 definiert – warum ist √9 = +3 (und NICHT ±3), während die Gleichung x² = 9 zwei Lösungen x₁,₂ = ±3 besitzt?',
    '√a ist definiert als diejenige NICHTNEGATIVE Zahl, deren Quadrat a ergibt (daher eindeutig √9 = +3); beim Lösen von x² = 9 erfüllen dagegen sowohl +√9 = +3 als auch −√9 = −3 die Gleichung!',
    ['√9 bedeutet immer gleichzeitig +3 und −3, sodass √9 + √9 auch 0 ergeben kann',
     'Für beliebige Summen gilt das Wurzelgesetz √(a + b) = √a + √b (Gegenbeispiel: √(9 + 16) = 5 ≠ 3 + 4!)',
     'In den reellen Zahlen ℝ existiert √(−16) und hat den Wert −4'],
    'Zwei der wichtigsten Wurzel-Merkregeln: 1. √(x²) = |x| (Betrag!) und 2. Für Produkte gilt √(a·b) = √a · √b, aber NIEMALS darf man aus Summen einzeln die Wurzel ziehen (√(a²+b²) ≠ a+b)!',
    'Die Wurzelfunktion liefert stets eindeutige Werte ≥ 0; zusammen mit den irrationalen Zahlen (wie √2, π) erweitern sich die rationalen Zahlen ℚ zu den reellen Zahlen ℝ.'),
  makeQ('Wie lauten die fünf Potenzgesetze für ganzzahlige Exponenten m, n ∈ ℤ (mit a, b ≠ 0) – und welchen Wert hat a⁰?',
    '1. aᵐ·aⁿ = a^(m+n) • 2. aᵐ/aⁿ = a^(m−n) • 3. (aᵐ)ⁿ = a^(m·n) • 4. aⁿ·bⁿ = (a·b)ⁿ • 5. aⁿ/bⁿ = (a/b)ⁿ – sowie a⁰ = 1 und a⁻ⁿ = 1 / aⁿ!',
    ['Für jede Zahl a ≠ 0 gilt a⁰ = 0 und a⁻² = −a²',
     'Beim Potenzieren einer Potenz (a³)⁴ addiert man die Exponenten zu a⁷',
     'Für Summen gleicher Exponenten gilt aⁿ + bⁿ = (a + b)ⁿ'],
    'Warum muss a⁰ = 1 gelten? Weil 1 = aⁿ / aⁿ = a^(n−n) = a⁰ aus dem 2. Potenzgesetz folgt!',
    'Gleiche Basis → Exponenten addieren/subtrahieren; gleicher Exponent → Basen multiplizieren/dividieren; Potenz einer Potenz → Exponenten multiplizieren.'),
  makeQ('Wie macht man bei einem Bruch wie 6 / √3 den „Nenner rational“ (wurzelfrei)?',
    'Man erweitert den Bruch (Zähler UND Nenner!) mit √3: (6 · √3) / (√3 · √3) = (6 · √3) / 3 = 2 · √3',
    ['Man quadriert einfach den gesamten Bruch aus Zähler und Nenner und erhält 36 / 3 = 12 (Quadrieren verändert den Wert!)',
     'Man streicht das Wurzelzeichen im Nenner weg und zieht dafür oben die Wurzel: √6 / 3',
     'Brüche mit irrationalem Nenner lassen sich nicht mit rationalem Nenner darstellen'],
    'Und steht im Nenner eine Summe wie 1 / (√5 − 2), erweitert man geschickt mit dem 3.-Binom-Partner (√5 + 2), sodass unten 5 − 4 = 1 steht!',
    'Erweitern mit √a nutzt √a · √a = a (für a > 0) und ändert wegen √a/√a = 1 den Wert des Bruchs nicht.')
];

const MA_9_1_GENS = [
  (rng, idx) => {
    const mode = idx % 3;
    if (mode === 0) {
      // Teilweises Wurzelziehen + Zusammenfassen gleichartiger Wurzeln!
      const rad = pick(rng, [2, 3, 5, 6, 7]);
      const k1 = (idx % 5) + 2; // 2..6
      const k2 = ((idx + 2) % 4) + 2; // 2..5
      const n1 = k1 * k1 * rad;
      const n2 = k2 * k2 * rad;
      return makeQ(
        `Wurzelterme vereinfachen (${idx}): Ziehe teilweise die Wurzel und fasse zusammen: √${n1} + √${n2} = ?`,
        `${k1 + k2}·√${rad}`,
        [`√${n1 + n2} (Radikanden bei einer Summe einfach unter eine Wurzel addiert!)`, `${k1 * k2}·√${rad}`, `${k1 + k2}·√${2 * rad}`],
        `Zerlege mit Quadratzahlen: √${n1} = √(${k1 * k1}·${rad}) = ${k1}·√${rad} und √${n2} = √(${k2 * k2}·${rad}) = ${k2}·√${rad}!`,
        `√${n1} + √${n2} = ${k1}·√${rad} + ${k2}·√${rad} = ${k1 + k2}·√${rad}.`
      );
    }
    if (mode === 1) {
      // Nenner rational machen
      const r = pick(rng, [2, 3, 5, 6, 7]);
      const mult = (idx % 6) + 2;
      const z = r * mult;
      return makeQ(
        `Nenner rational machen (${idx}): Forme den Bruch ${z} / √${r} so um, dass im Nenner keine Wurzel mehr steht, und kürze!`,
        `${mult}·√${r}`,
        [`${z}·√${r} (durch ${r} im Nenner zu kürzen vergessen!)`, `${mult * mult * r} (Bruch quadriert statt erweitert!)`, `√${mult}`],
        `Erweitere mit √${r}: (${z} · √${r}) / (√${r} · √${r}) = (${z} · √${r}) / ${r}!`,
        `${z} / √${r} = (${z}·√${r}) / ${r} = ${mult}·√${r}.`
      );
    }
    // Potenzgesetze mit negativen Exponenten
    const e1 = ((idx % 6) + 2);
    const e2 = -((idx % 5) + 3);
    const e3 = -((idx % 4) + 1);
    // (a^e1 * a^e2) / a^e3 = a^(e1 + e2 - e3)
    const expRes = e1 + e2 - e3;
    const wrongSub = e1 + e2 + e3; // Minus Minus im Nenner vergessen!
    return makeQ(
      `Potenzgesetze mit negativen Exponenten (${idx}): Vereinfache für a ≠ 0 zu einer einzigen Potenz: (a^${e1} · a^(${e2})) / a^(${e3}) = ?`,
      `a^(${expRes})`,
      [`a^(${wrongSub}) (beim Dividieren durch a^(${e3}) nicht „Minus (${e3})“ gerechnet!)`, `a^(${(e1 * e2) / e3})`, `(2a)^(${expRes})`],
      `Im Zähler addieren: ${e1} + (${e2}) = ${e1 + e2}; danach den Nenner-Exponenten SUBTRAHIEREN: (${e1 + e2}) − (${e3})!`,
      `Exponent = ${e1} + (${e2}) − (${e3}) = ${e1 + e2} + ${Math.abs(e3)} = ${expRes} ⇒ a^(${expRes}).`
    );
  }
];

// ---------------- WELT 9.2: QUADRATISCHE FUNKTIONEN & GLEICHUNGEN ----------------
const MA_9_2_STATICS = [
  makeQ('Welche geometrische Bedeutung haben die Parameter a, d und e in der Scheitelpunktform f(x) = a · (x − d)² + e einer Parabel?',
    'Scheitelpunkt S(d | e) (d verschiebt waagerecht, e senkrecht); a > 0 nach oben geöffnet (Tiefpunkt), a < 0 nach unten geöffnet (Hochpunkt); |a| > 1 schmaler gestreckt, 0 < |a| < 1 breiter gestaucht als die Normalparabel!',
    ['Für f(x) = 2·(x + 3)² − 4 liegt der Scheitelpunkt bei S(+3 | −4) und die Parabel ist breiter als die Normalparabel',
     'Jede nach oben geöffnete Parabel (a > 0) besitzt unabhängig von e immer zwei reelle Nullstellen',
     'Der Parameter e gibt immer den Schnittpunkt der Parabel mit der y-Achse an (nein: f(0) = a·d² + e!)'],
    'Doppelte Prüfungsfalle bei f(x) = 2·(x + 3)² − 4: 1. Wegen (x − (−3))² ist d = −3 → S(−3 | −4); 2. Der y-Achsenabschnitt ist NICHT −4, sondern f(0) = 2·9 − 4 = 14!',
    'Aus der Scheitelpunktform liest man S(d | e), Öffnungsrichtung (Vorzeichen von a) und Streckfaktor |a| unmittelbar ab.'),
  makeQ('Wann darf man die p-q-Formel x₁,₂ = −p/2 ± √((p/2)² − q) anwenden – und was entscheidet die Diskriminante D = (p/2)² − q über die Lösungsanzahl?',
    'ERST nachdem die quadratische Gleichung in normierter Normalform x² + px + q = 0 steht (Vorfaktor 1 vor x² und rechts = 0!); D > 0 → 2 Lösungen, D = 0 → 1 doppelte Lösung (Berührpunkt), D < 0 → keine reelle Lösung!',
    ['Man darf p und q aus 2x² + 8x − 10 = 0 sofort als p = 8 und q = −10 in die p-q-Formel einsetzen, ohne vorher durch 2 zu teilen',
     'Bei einer Gleichung ohne Absolutglied wie x² − 5x = 0 muss man durch x teilen (Vorsicht: beim Teilen durch x geht die Lösung x₁ = 0 verloren – stattdessen x ausklammern: x(x − 5) = 0!)',
     'Ist die Diskriminante D = 0, besitzt die Gleichung überhaupt keine Lösung'],
    'Spezialfälle ohne p-q-Formel viel schneller lösen: 1. Reinquadratisch x² = c (Wurzel → ±√c); 2. q = 0 wie x² − 5x = 0 → x ausklammern: x·(x − 5) = 0 ⇒ x₁ = 0, x₂ = 5 (NIEMALS durch x teilen!)!',
    'Normieren auf x² + px + q = 0 ist Pflicht vor der p-q-Formel; der Satz von Vieta liefert zur Probe x₁ + x₂ = −p und x₁ · x₂ = q.')
];

const MA_9_2_GENS = [
  (rng, idx) => {
    const mode = idx % 3;
    if (mode === 0) {
      // Quadratische Gleichung MIT Vorfaktor a != 1 vor x^2!
      const a = pick(rng, [2, 3, -2]);
      const x1 = -((idx % 5) + 1); // -1..-5
      const x2 = (idx % 6) + 2;    // 2..7
      const pNorm = -(x1 + x2);
      const qNorm = x1 * x2;
      const bCoeff = a * pNorm;
      const cCoeff = a * qNorm;
      const bStr = bCoeff === 0 ? '' : (bCoeff > 0 ? ` + ${bCoeff}x` : ` − ${Math.abs(bCoeff)}x`);
      const cStr = cCoeff >= 0 ? ` + ${cCoeff}` : ` − ${Math.abs(cCoeff)}`;
      return makeQ(
        `Quadratische Gleichung lösen (${idx}): Bestimme alle Lösungen von ${a}x²${bStr}${cStr} = 0!`,
        `x₁ = ${x1} und x₂ = ${x2}`,
        [`x₁ = ${-x1} und x₂ = ${-x2} (Vorzeichen von −p/2 vergessen!)`, `x₁ = ${a * x1} und x₂ = ${a * x2} (vor p-q-Formel nicht durch ${a} normiert!)`, `Nur x = ${x2}`],
        `Teile zuerst die GESAMTE Gleichung durch ${a}, um die Normalform x² ${pNorm >= 0 ? '+ ' + pNorm : '− ' + Math.abs(pNorm)}x ${qNorm >= 0 ? '+ ' + qNorm : '− ' + Math.abs(qNorm)} = 0 zu erhalten!`,
        `Normiert: x² ${pNorm >= 0 ? '+ ' + pNorm : '− ' + Math.abs(pNorm)}x ${qNorm >= 0 ? '+ ' + qNorm : '− ' + Math.abs(qNorm)} = 0 ⇒ mit p-q-Formel (oder Vieta) folgen x₁ = ${x1} und x₂ = ${x2}.`
      );
    }
    if (mode === 1) {
      // Quadratische Ergänzung: Normalform -> Scheitelpunkt!
      const d = ((idx % 9) - 4) || 3;
      const e = ((idx * 3) % 11) - 5;
      // f(x) = (x - d)^2 + e = x^2 - 2dx + (d^2 + e)
      const p = -2 * d;
      const q = d * d + e;
      return makeQ(
        `Scheitelpunkt aus Normalform (${idx}): Bestimme durch quadratische Ergänzung (bzw. x_S = −p/2) den Scheitelpunkt S der Parabel f(x) = x² ${p >= 0 ? '+ ' + p : '− ' + Math.abs(p)}x ${q >= 0 ? '+ ' + q : '− ' + Math.abs(q)}!`,
        `S(${d} | ${e})`,
        [`S(${-d} | ${e}) (Vorzeichen der x-Koordinate verdreht!)`, `S(${d} | ${q}) (Absolutglied q statt f(${d}) genommen!)`, `S(${d} | ${e + 2 * d * d})`],
        `Die Scheitelstelle liegt bei x_S = −p/2 = ${d}; setze x_S = ${d} in f(x) ein (oder ergänze +( ${Math.abs(d)} )² − ( ${Math.abs(d)} )²)!`,
        `f(x) = (x ${d > 0 ? '− ' + d : '+ ' + Math.abs(d)})² − ${d * d} ${q >= 0 ? '+ ' + q : '− ' + Math.abs(q)} = (x ${d > 0 ? '− ' + d : '+ ' + Math.abs(d)})² ${e >= 0 ? '+ ' + e : '− ' + Math.abs(e)} ⇒ S(${d} | ${e}).`
      );
    }
    // Modellierung Wurfparabel / Brückenbogen (Maximalhöhe + Wurfweite!)
    const wHalf = (idx % 5) + 3; // halbe Weite 3..7 m
    // Parabel f(x) = -0.5*(x - wHalf)^2 + 0.5*wHalf^2 startet bei (0|0), Hochpunkt (wHalf | 0.5*wHalf^2), landet bei (2*wHalf | 0)
    const hMax = 0.5 * wHalf * wHalf;
    return makeQ(
      `Wurfparabel modellieren (${idx}): Die Flugbahn eines Balls wird durch h(x) = −0,5·(x − ${wHalf})² + ${fmtDE(hMax)} beschrieben (x und h in Metern, Abwurf bei (0 | 0)). Welche maximale Höhe erreicht der Ball und in welcher horizontalen Entfernung landet er wieder auf dem Boden (h = 0)?`,
      `Maximale Höhe ${fmtDE(hMax)} m (bei x = ${wHalf} m) und Landung bei x = ${2 * wHalf} m`,
      [`Maximale Höhe ${wHalf} m und Landung bei x = ${fmtDE(hMax)} m`, `Maximale Höhe ${fmtDE(hMax)} m und Landung schon bei x = ${wHalf} m`, `Maximale Höhe ${fmtDE(2 * hMax)} m und Landung bei x = ${4 * wHalf} m`],
      `Hochpunkt = Scheitelpunkt S(${wHalf} | ${fmtDE(hMax)}); wegen der Achsensymmetrie der Parabel um x = ${wHalf} liegt die zweite Nullstelle zum Start (0 | 0) genau doppelt so weit bei x = ${2 * wHalf} m!`,
      `Scheitel S(${wHalf} | ${fmtDE(hMax)}) liefert die Maximalhöhe; Symmetrie zu x₁ = 0 liefert sofort die Landestelle x₂ = 2 · ${wHalf} = ${2 * wHalf} m.`
    );
  }
];

// ---------------- WELT 9.3: PYTHAGORAS, ÄHNLICHKEIT & PYRAMIDE ----------------
const MA_9_3_STATICS = [
  makeQ('Worauf muss man beim 2. Strahlensatz (Querstrecken-Verhältnis an zwei geschnittenen Parallelen g ∥ h mit Scheitel Z) UNBEDINGT achten?',
    'Die parallelen Querstrecken verhalten sich wie die zugehörigen Strahlenabschnitte IMMER VOM SCHEITEL Z AUS GEMESSEN (kurzer Strahl ab Z : GANZER langer Strahl ab Z = kurze Parallele : lange Parallele – NICHT nur das hintere Zwischenstück nehmen!)!',
    ['Beim 2. Strahlensatz teilt man die beiden parallelen Strecken durch das hintere Teilstück zwischen den Parallelen statt vom Scheitel Z aus',
     'Strahlensätze gelten auch dann unverändert, wenn die beiden schneidenden Geraden g und h gar nicht parallel sind',
     'Bei zentrischer Streckung mit Streckfaktor k = 3 verdreifacht sich auch der Flächeninhalt der Figur (Falle: Längen · k, Flächen · k² = 9, Volumen · k³ = 27!)'],
    'Zwei goldene Ähnlichkeits-Regeln: 1. Beim 2. Strahlensatz IMMER vom Zentrum Z bis zur Parallele messen! 2. Streckfaktor k vergrößert Längen mit k, Flächen mit k² und Volumina mit k³!',
    'Ähnliche Figuren stimmen in allen Winkeln und Seitenverhältnissen überein; Strahlensätze nutzen die Ähnlichkeit der vom Scheitel Z ausgehenden Dreiecke.'),
  makeQ('Wie berechnet man mit dem Satz des Pythagoras die Raumdiagonale d_R eines Quaders (Kanten a, b, c) sowie Volumen und Oberfläche von Pyramide, Kegel und Kugel?',
    'Raumdiagonale Quader: d_R = √(a² + b² + c²) • Pyramide/Kegel (Spitzkörper!): V = ⅓ · G · h (Kegel: V = ⅓·π·r²·h, Mantel M = π·r·s mit Mantellinie s = √(r²+h²)) • Kugel: V = (4/3)·π·r³ und O = 4·π·r²!',
    ['Die Oberfläche einer Kugel beträgt O = 2 · π · r² und ihr Volumen V = π · r³',
     'Bei einer quadratischen Pyramide ist die Körperhöhe h genauso lang wie die schräge Seitenkante s',
     'Das Volumen eines Kegels ist genau halb so groß wie das des umbeschriebenen Zylinders gleicher Grundfläche und Höhe (nein: ein DRITTEL!)'],
    'Drei rechtwinklige Stützdreiecke in der quadratischen Pyramide merken: Körperhöhe h, halbe Grundseite a/2 → Seitenflächenhöhe h_a = √(h² + (a/2)²)!',
    'In einen Zylinder mit Radius r und Höhe h passt das Volumen des entsprechenden Kegels exakt dreimal hinein (V_Kegel = ⅓ · V_Zylinder).')
];

const MA_9_3_GENS = [
  (rng, idx) => {
    const mode = idx % 3;
    if (mode === 0) {
      // 2. Strahlensatz MIT der berühmten Zwischenstück-Falle!
      const zA = (idx % 5) + 3;      // kurzer Abschnitt ab Z: 3..7
      const ab = (idx % 4) + 2;      // Zwischenstück: 2..5 -> ganzer Strahl zB = zA + ab!
      const zB = zA + ab;
      const mult = (idx % 4) + 2;
      const pShort = zA * mult;
      const pLong = zB * mult;       // da pShort / pLong = zA / zB
      return makeQ(
        `2. Strahlensatz mit Falle (${idx}): Vom Scheitel Z gehen zwei Strahlen aus und werden von zwei Parallelen geschnitten. Auf einem Strahl ist der vordere Abschnitt ZA = ${zA} cm und das dahinterliegende ZWISCHENSTÜCK AB = ${ab} cm lang. Die vordere Parallele ist ${pShort} cm lang. Wie lang ist die hintere Parallele?`,
        `${pLong} cm`,
        [`${fmtDE((pShort * ab) / zA, 1)} cm (nur mit dem Zwischenstück AB = ${ab} cm statt mit ZB = ${zB} cm gerechnet!)`, `${pShort + ab} cm`, `${pLong + mult} cm`],
        `Gesamte Strahllänge vom Scheitel Z bis zur zweiten Parallele: ZB = ZA + AB = ${zA} + ${ab} = ${zB} cm → x / ${pShort} = ${zB} / ${zA}!`,
        `Mit ZB = ${zA} + ${ab} = ${zB} cm liefert der 2. Strahlensatz x = ${pShort} · (${zB} / ${zA}) = ${pLong} cm.`
      );
    }
    if (mode === 1) {
      // Raumdiagonale im Quader ODER Kegel-Mantellinie & Oberfläche
      const useQuader = idx % 2 === 0;
      if (useQuader) {
        const quadSets = [
          [3, 4, 12, 13], [2, 3, 6, 7], [1, 4, 8, 9], [4, 4, 7, 9], [6, 8, 24, 26], [2, 6, 9, 11]
        ];
        const [a, b, c, dr] = quadSets[idx % quadSets.length];
        return makeQ(
          `Pythagoras im Raum (${idx}): Ein Quader hat die Kantenlängen a = ${a} cm, b = ${b} cm und c = ${c} cm. Wie lang ist seine Raumdiagonale d_R von unten vorne links nach oben hinten rechts?`,
          `d_R = ${dr} cm`,
          [`d_R = ${fmtDE(Math.sqrt(a * a + b * b), 1)} cm (nur Bodendiagonale berechnet!)`, `d_R = ${a + b + c} cm`, `d_R = ${dr * dr} cm (Wurzel am Ende vergessen!)`],
          `Zweimal Pythagoras hintereinander: d_Boden² = a² + b², dann d_R = √(a² + b² + c²) = √(${a * a} + ${b * b} + ${c * c})!`,
          `d_R = √(${a}² + ${b}² + ${c}²) = √${dr * dr} = ${dr} cm.`
        );
      }
      const coneTriples = [[3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 15, 17]];
      const [r, h, s] = coneTriples[idx % coneTriples.length];
      const vPi = (r * r * h) / 3;
      const oPi = r * r + r * s;
      return makeQ(
        `Kreiskegel mit Pythagoras (${idx}): Ein gerader Kegel hat den Grundkreisradius r = ${r} cm und die Körperhöhe h = ${h} cm. Bestimme die Mantellinie s sowie seine gesamte Oberfläche O (als Vielfaches von π)!`,
        `Mantellinie s = ${s} cm und Oberfläche O = ${oPi}π cm²`,
        [`Mantellinie s = ${s} cm und Oberfläche O = ${r * r + r * h}π cm² (Körperhöhe h statt Mantellinie s in π·r·s eingesetzt!)`, `s = ${r + h} cm und O = ${2 * oPi}π cm²`, `s = ${s} cm und O = ${r * s}π cm² (Grundkreis π·r² vergessen!)`],
        `Zuerst Mantellinie s = √(r² + h²) = √(${r * r} + ${h * h}) = ${s} cm; danach O = Grundfläche + Mantel = π·r² + π·r·s!`,
        `s = ${s} cm ⇒ O = π·${r}² + π·${r}·${s} = (${r * r} + ${r * s})π = ${oPi}π cm².`
      );
    }
    // Kugel Volumen & Oberfläche als Vielfaches von π
    const r = ((idx % 4) + 1) * 3; // 3, 6, 9, 12 -> r^3 ist glatt durch 3 teilbar!
    const vPi = (4 * r * r * r) / 3;
    const oPi = 4 * r * r;
    return makeQ(
      `Kugel berechnen (${idx}): Eine Kugel hat den Radius r = ${r} cm. Gib ihr Volumen V und ihre Oberfläche O exakt als Vielfaches von π an!`,
      `V = ${vPi.toLocaleString('de-DE')}π cm³ und O = ${oPi}π cm²`,
      [`V = ${(r * r * r).toLocaleString('de-DE')}π cm³ (Faktor 4/3 vergessen!) und O = ${r * r}π cm²`, `V = ${oPi}π cm³ und O = ${vPi.toLocaleString('de-DE')}π cm²`, `V = ${((4 * r * r) / 3).toLocaleString('de-DE')}π cm³ (r² statt r³!)`],
      `Kugelformeln: V = (4/3) · π · r³ = (4/3) · ${r * r * r} · π und O = 4 · π · r² = 4 · ${r * r} · π!`,
      `Mit r = ${r} cm ergibt sich V = (4/3)·${r}³π = ${vPi.toLocaleString('de-DE')}π cm³ und O = 4·${r}²π = ${oPi}π cm².`
    );
  }
];

// ---------------- WELT 9.4: VIERFELDERTAFEL & BEDINGTE WAHRSCHEINLICHKEIT ----------------
const MA_9_4_STATICS = [
  makeQ('Worin liegt der entscheidende sprachliche und mathematische Unterschied zwischen der Schnittwahrscheinlichkeit P(A ∩ B) und der bedingten Wahrscheinlichkeit P_A(B)?',
    'P(A ∩ B) bezieht sich auf ALLE Befragten („Person hat Merkmal A UND B gleichzeitig“); P_A(B) = P(A ∩ B) / P(A) bezieht sich NUR auf die Teilgruppe A („VON DEN Personen mit A: Wie groß ist darunter der Anteil mit B?“) – und P_A(B) ≠ P_B(A)!',
    ['P(A ∩ B) und P_A(B) sind in jeder Vierfeldertafel exakt derselbe Zahlenwert',
     'Es gilt immer P_A(B) = P_B(A) (z. B. ist der Anteil der Schwimmer unter allen Rettungsschwimmern genauso groß wie der Anteil der Rettungsschwimmer unter allen Schwimmern – offensichtlich falsch!)',
     'In einer Vierfeldertafel steht unten rechts in der Ecke immer 50 %'],
    'Signalwörter im Aufgabentext erkennen: „unter den ...“, „von denjenigen, die ...“, „wenn bekannt ist, dass ...“ → BEDINGTE Wahrscheinlichkeit (Nenner = Randhäufigkeit der Bedingung)!',
    'In der Vierfeldertafel teilt P(A ∩ B) ein Innenfeld durch die Gesamtzahl N unten rechts; P_A(B) teilt dasselbe Innenfeld durch die Randsumme von A.'),
  makeQ('Warum überschätzen viele Menschen bei seltenen Krankheiten die Treffsicherheit eines medizinischen Schnelltests („Basisraten-Trugschluss“ im umgekehrten Baumdiagramm)?',
    'Ist eine Krankheit sehr selten (z. B. 1 von 1.000 Personen), erzeugen selbst 2 % falsch-positive Tests bei den 999 Gesunden (~20 Fehlalarme!) viel mehr positive Testanzeigen als der 1 tatsächlich Erkrankte → P_positiv(wirklich krank) ist dann überraschend niedrig!',
    ['Hat ein Test 98 % Empfindlichkeit bei Kranken, ist jede positiv getestete Person unabhängig von der Seltenheit der Krankheit zu 98 % krank (Verwechslung von P_krank(pos) mit P_pos(krank)!)',
     'Ein Baumdiagramm lässt sich grundsätzlich nur in einer einzigen Reihenfolge der beiden Merkmale zeichnen',
     'Absolute Zahlen in einer Vierfeldertafel für 10.000 Personen liefern andere Wahrscheinlichkeiten als Prozentwerte'],
    'Tipp aus der Risikokommunikation (Gerd Gigerenzer): Mit natürlichen Häufigkeiten (z. B. Vierfeldertafel für 10.000 Personen) löst sich das Paradoxon sofort glasklar auf!',
    'Die Umkehrung der Bedingung (Satz von Bayes / invertiertes Baumdiagramm) hängt entscheidend von der Grundhäufigkeit (Prävalenz) des Merkmals ab.')
];

const MA_9_4_GENS = [
  (rng, idx) => {
    const mode = idx % 3;
    if (mode === 0) {
      // Vollständige Vierfeldertafel ergänzen & bedingte Wahrscheinlichkeit berechnen!
      const N = 200;
      const sumA = pick(rng, [80, 100, 120, 160]);
      const sumNotA = N - sumA;
      const ab = pick(rng, [20, 30, 40, 60].filter(v => v < sumA));
      const aNotB = sumA - ab;
      const notAB = pick(rng, [10, 20, 30].filter(v => v < sumNotA));
      const sumB = ab + notAB;
      const pCondPct = (ab / sumA) * 100;
      const pJointPct = (ab / N) * 100;
      return makeQ(
        `Vierfeldertafel & Bedingung (${idx}): Von N = ${N} Schülern besuchen ${sumA} eine Sport-AG (A). ${ab} Schüler sind in der Sport-AG UND im Chor (A ∩ B); unter den Nicht-Sportlern sind ${notAB} im Chor (Ā ∩ B). Wie groß ist die bedingte Wahrscheinlichkeit P_A(B) („im Chor, WENN bekannt ist: in der Sport-AG“)?`,
        `P_A(B) = ${ab}/${sumA} = ${fmtDE(pCondPct)} %`,
        [`${ab}/${N} = ${fmtDE(pJointPct)} % (das ist P(A ∩ B) bezogen auf alle ${N} Schüler!)`, `${ab}/${sumB} = ${fmtDE((ab / sumB) * 100, 1)} % (das ist umgekehrt P_B(A)!)`, `${aNotB}/${sumA} = ${fmtDE((aNotB / sumA) * 100)} %`],
        `Bedingung A (Sport-AG) steht unten als neue Bezugsgröße: Teile |A ∩ B| = ${ab} durch |A| = ${sumA}!`,
        `P_A(B) = |A ∩ B| / |A| = ${ab} / ${sumA} = ${fmtDE(pCondPct)} % (zum Vergleich: P_B(A) wäre ${ab}/${sumB}).`
      );
    }
    if (mode === 1) {
      // Kombinatorik: Variationen MIT vs. OHNE Wiederholung (Zahlenschloss vs. Podiumsplätze!)
      const n = (idx % 5) + 6; // 6..10 Teilnehmer
      const podium = n * (n - 1) * (n - 2);
      const askPin = idx % 2 === 0;
      if (askPin) {
        const digits = pick(rng, [4, 5]); // aus z.B. 4 oder 5 erlaubten Ziffern einen 3-stelligen Code
        const len = 3;
        const withRep = Math.pow(digits, len);
        const noRep = digits * (digits - 1) * (digits - 2);
        return makeQ(
          `Zählprinzip mit vs. ohne Wiederholung (${idx}): Ein 3-stelliger Tresorcode wird nur aus ${digits} verschiedenen Zifferntasten gebildet. Wie viele Codes gibt es a) MIT Wiederholung von Ziffern und b) wenn jede Ziffer höchstens einmal vorkommen darf?`,
          `a) ${withRep} Codes (${digits}³) und b) ${noRep} Codes (${digits}·${digits - 1}·${digits - 2})`,
          [`a) ${digits * len} Codes und b) ${noRep} Codes`, `a) ${noRep} Codes und b) ${withRep} Codes`, `In beiden Fällen ${withRep} Codes`],
          `Mit Wiederholung hat jede der 3 Stellen ${digits} Möglichkeiten (${digits}·${digits}·${digits}); ohne Wiederholung sinkt die Auswahl von Stelle zu Stelle (${digits}·${digits - 1}·${digits - 2})!`,
          `Mit Wiederholung: ${digits}³ = ${withRep}; ohne Wiederholung: ${digits} · ${digits - 1} · ${digits - 2} = ${noRep}.`
        );
      }
      return makeQ(
        `Siegerpodest (${idx}): Bei einem Endlauf starten ${n} Läuferinnen. Wie viele verschiedene Möglichkeiten gibt es für die Besetzung von Gold (1.), Silber (2.) und Bronze (3.)?`,
        `${podium} Möglichkeiten`,
        [`${n * 3} Möglichkeiten`, `${podium / 6} Möglichkeiten (Reihenfolge von Gold/Silber/Bronze ignoriert!)`, `${n * n * n} Möglichkeiten (selbe Person dreimal auf dem Podium!)`],
        `Für Gold kommen ${n} in Frage, für Silber noch ${n - 1} und für Bronze noch ${n - 2} → ${n} · ${n - 1} · ${n - 2}!`,
        `${n} · ${n - 1} · ${n - 2} = ${podium} Möglichkeiten.`
      );
    }
    // Medizinischer Test in natürlichen Häufigkeiten (1.000 Personen)
    const sick = pick(rng, [10, 20, 50]);
    const healthy = 1000 - sick;
    const truePos = Math.round(sick * 0.9);       // 90% Sensitivität
    const falsePos = Math.round(healthy * 0.1);   // 10% Fehlalarm bei Gesunden
    const allPos = truePos + falsePos;
    const g = gcd(truePos, allPos);
    return makeQ(
      `Test-Bewertung mit Vierfeldertafel (${idx}): Von 1.000 Bauteilen haben ${sick} einen Haarriss (${healthy} sind intakt). Ein Prüfgerät meldet bei ${truePos} der defekten Teile Alarm (richtig-positiv), schlägt aber auch bei ${falsePos} intakten Teilen fälschlich Alarm (falsch-positiv). Wie groß ist die Wahrscheinlichkeit, dass ein Teil BEI ALARM wirklich defekt ist?`,
      `${truePos / g}/${allPos / g} (${truePos} von ${allPos} ≈ ${fmtDE((truePos / allPos) * 100, 1)} %)`,
      [`${truePos}/${sick} = 90 % (das ist umgekehrt P_defekt(Alarm)!)`, `${truePos}/1.000`, `${falsePos}/${allPos}`],
      `Gesamtzahl aller Alarme = ${truePos} (echt defekt) + ${falsePos} (Fehlalarm) = ${allPos} Alarme; nur ${truePos} davon sind wirklich defekt!`,
      `Unter allen ${allPos} Alarmmeldungen sind genau ${truePos} tatsächlich defekt → P_Alarm(defekt) = ${truePos}/${allPos} ≈ ${fmtDE((truePos / allPos) * 100, 1)} %.`
    );
  }
];

/* ============================================================================
   MATHEMATIK KLASSE 10 (ma_10_1 bis ma_10_4)
   ============================================================================ */

// ---------------- WELT 10.1: POTENZFUNKTIONEN & EXPONENTIALWACHSTUM ----------------
const MA_10_1_STATICS = [
  makeQ('Welche Symmetrie und gemeinsamen Punkte zeigen die Graphen von Potenzfunktionen f(x) = xⁿ für a) gerade natürliche Exponenten (x², x⁴) und b) ungerade natürliche Exponenten (x³, x⁵)?',
    'a) Gerade n: achsensymmetrisch zur y-Achse (f(−x) = f(x)), verlaufen durch (−1|1), (0|0), (1|1) • b) Ungerade n: punktsymmetrisch zum Ursprung (f(−x) = −f(x)), verlaufen durch (−1|−1), (0|0), (1|1)!',
    ['Alle Potenzfunktionen f(x) = xⁿ verlaufen unabhängig von n nur im I. und II. Quadranten oberhalb der x-Achse',
     'Für x ∈ (0 ; 1) liegt der Graph von x⁴ OBERHALB des Graphen von x² (Falle: 0,5⁴ = 0,0625 < 0,5² = 0,25 – zwischen 0 und 1 verläuft x⁴ flacher unterhalb von x²!)',
     'Hyperbeln f(x) = x⁻ⁿ = 1/xⁿ schneiden die y-Achse im Punkt (0 | 1)'],
    'Schöner Graph-Check: Im Intervall (0 ; 1) liegt x⁴ UNTER x², bei x = 1 schneiden sich alle in (1 | 1), und erst für x > 1 schießt x⁴ steiler über x² hinaus!',
    'Die Parität des Exponenten n entscheidet über Achsensymmetrie zur y-Achse (n gerade) bzw. Punktsymmetrie zum Ursprung (n ungerade); negative Exponenten liefern Hyperbeln mit Polstelle bei x = 0.'),
  makeQ('Worin besteht der fundamentale Unterschied zwischen „linearem Wachstum“ und „exponentiellem Wachstum“ f(t) = a · bᵗ – und wie bestimmt man den Wachstumsfaktor b aus einer prozentualen Änderung p%?',
    'Linear: In gleichen Zeitspannen kommt immer derselbe ABSOLUTE Betrag +m dazu • Exponentiell: In gleichen Zeitspannen vervielfacht sich der Bestand mit demselben FAKTOR b (Zunahme um +p% ⇒ b = 1 + p/100; Abnahme um −p% ⇒ b = 1 − p/100)!',
    ['Abnahme um 15 % pro Jahr wird durch den negativen Wachstumsfaktor b = −0,15 beschrieben (Falle: b muss positiv sein, 1 − 0,15 = 0,85!)',
     'Alle Exponentialfunktionen f(t) = a · bᵗ (mit a > 0) gehen durch den Ursprung (0 | 0) (nein: wegen b⁰ = 1 starten sie bei (0 | a) und haben die x-Achse als Asymptote!)',
     'Lineares Wachstum holt exponentielles Wachstum (b > 1) für große Zeiten t immer wieder ein'],
    'Merke: Bei −15 % pro Schritt sind nach einem Schritt noch 85 % ÜBRIG → Faktor b = 0,85 (NICHT 0,15 und niemals negativ)!',
    'Exponentielles Wachstum ist quotientengleich von Schritt zu Schritt (f(t+1)/f(t) = b) und wird mit dem Logarithmus t = log_b(y/a) = ln(y/a)/ln(b) nach der Zeit aufgelöst.'),
  makeQ('Wie hängen eine umkehrbare Funktion f und ihre „Umkehrfunktion f⁻¹“ rechnerisch und geometrisch zusammen (z. B. f(x) = 2ˣ und f⁻¹(x) = log₂(x))?',
    'Man vertauscht x und y und löst nach y auf (Definitions- und Wertebereich tauschen die Rollen); der Graph von f⁻¹ entsteht durch SPIEGELUNG des Graphen von f an der 1. Winkelhalbierenden y = x!',
    ['f⁻¹(x) bedeutet immer den Kehrwertbruch 1 / f(x)',
     'Die Normalparabel f(x) = x² auf ganz ℝ ist ohne Einschränkung des Definitionsbereichs eindeutig umkehrbar',
     'Der Graph der Umkehrfunktion entsteht durch Spiegelung an der x-Achse'],
    'Beispiel Punkte-Tausch: Liegt P(3 | 8) auf dem Graphen von f(x) = 2ˣ, so liegt automatisch P\'(8 | 3) auf dem Graphen von f⁻¹(x) = log₂(x)!',
    'Potenzieren mit festem Exponenten wird durch Wurzelziehen umgekehrt (xⁿ ↔ x^(1/n) auf ℝ≥0); Exponentialfunktionen bˣ werden durch den Logarithmus log_b(x) auf ℝ>0 umgekehrt.')
];

const MA_10_1_GENS = [
  (rng, idx) => {
    const mode = idx % 3;
    if (mode === 0) {
      // Exponentialgleichung & Logarithmengesetze ohne Taschenrechner!
      const logTasks = [
        { q: 'Löse die Exponentialgleichung 3 · 2ˣ = 96 nach x auf!', ans: 'x = 5', w1: 'x = 16', w2: 'x = 6', w3: 'x = 4', hint: 'Erst durch den Vorfaktor 3 teilen: 2ˣ = 32, und 2⁵ = 32!', exp: '2ˣ = 96 : 3 = 32  ⇒  x = log₂(32) = 5.' },
        { q: 'Welchen exakten Wert hat log₃(1/27)?', ans: '−3', w1: '+3', w2: '1/3', w3: '−9', hint: '1/27 = 1 / 3³ = 3⁻³ → 3 hoch wie viel ergibt 1/27?', exp: 'Da 3⁻³ = 1/27 gilt, ist log₃(1/27) = −3.' },
        { q: 'Welchen exakten Wert hat log₁₀(0,001)?', ans: '−3', w1: '−4', w2: '+3', w3: '0,01', hint: '0,001 = 1/1.000 = 10⁻³!', exp: '10⁻³ = 0,001 ⇒ log₁₀(0,001) = −3.' },
        { q: 'Fasse mithilfe der Logarithmengesetze zusammen und berechne: log₆(4) + log₆(9) = ?', ans: '2 (denn log₆(4 · 9) = log₆(36) = 2)', w1: 'log₆(13)', w2: '6', w3: '36', hint: 'Logarithmengesetz: log_b(u) + log_b(v) = log_b(u · v)!', exp: 'log₆(4) + log₆(9) = log₆(4 · 9) = log₆(36) = 2, da 6² = 36.' },
        { q: 'Berechne ohne Taschenrechner die Potenz mit rationalem Exponenten: 27^(2/3) = ?', ans: '9', w1: '18 (27 · 2/3 gerechnet!)', w2: '3', w3: '81', hint: '27^(2/3) = (³√27)²: Ziehe zuerst die 3. Wurzel aus 27 (= 3) und quadriere danach!', exp: '27^(2/3) = (³√27)² = 3² = 9.' },
        { q: 'Berechne ohne Taschenrechner: 16^(−3/4) = ?', ans: '1/8 (0,125)', w1: '−12', w2: '8', w3: '−8', hint: '⁴√16 = 2 → 2³ = 8 → wegen des Minuszeichens im Exponenten der Kehrwert 1/8!', exp: '16^(−3/4) = 1 / (⁴√16)³ = 1 / 2³ = 1/8.' }
      ];
      const lt = logTasks[idx % logTasks.length];
      return makeQ(`Exponential- & Logarithmus-Training (${idx}): ${lt.q}`, lt.ans, [lt.w1, lt.w2, lt.w3], lt.hint, lt.exp);
    }
    if (mode === 1) {
      // Funktionsgleichung für prozentuales Wachstum / Zerfall aufstellen!
      const a0 = pick(rng, [500, 800, 1200, 2000, 5000]);
      const p = pick(rng, [4, 5, 8, 12, 15, 20]);
      const isDecay = idx % 2 === 1;
      const b = isDecay ? (100 - p) / 100 : (100 + p) / 100;
      const wrongB = isDecay ? p / 100 : 1 + p;
      return makeQ(
        `Wachstumsmodell aufstellen (${idx}): Ein Anfangsbestand von ${a0.toLocaleString('de-DE')} ${isDecay ? 'nimmt jedes Jahr um ' + p + ' % ab' : 'wächst jedes Jahr um ' + p + ' %'}. Welche Funktionsgleichung f(t) beschreibt den Bestand nach t Jahren?`,
        `f(t) = ${a0} · ${fmtDE(b, 2)}^t`,
        [`f(t) = ${a0} · ${fmtDE(wrongB, 2)}^t`, `f(t) = ${a0} ${isDecay ? '−' : '+'} ${fmtDE((a0 * p) / 100)} · t (das wäre lineares Wachstum ohne Zinseszins!)`, `f(t) = (${a0} · ${fmtDE(b, 2)})^t`],
        isDecay ? `Bei ${p} % Abnahme bleiben pro Jahr ${100 - p} % übrig → Wachstumsfaktor b = ${fmtDE(b, 2)}!` : `Bei ${p} % Zunahme kommen zu 100 % jeweils ${p} % dazu → b = 1 + ${p}/100 = ${fmtDE(b, 2)}!`,
        `Exponentielles Modell f(t) = a · bᵗ mit Startwert a = ${a0} und Faktor b = ${fmtDE(b, 2)}.`
      );
    }
    // Zinseszins über 2 Jahre exakt im Kopf
    const K0 = pick(rng, [1000, 2000, 4000, 10000]);
    const p = pick(rng, [5, 10]);
    const K2 = K0 * Math.pow(1 + p / 100, 2);
    const linearWrong = K0 + 2 * ((K0 * p) / 100);
    return makeQ(
      `Zinseszinseffekt (${idx}): Ein Kapital K₀ = ${K0.toLocaleString('de-DE')} € wird für 2 Jahre zu p = ${p} % p.a. angelegt (Zinsen werden mitverzinst!). Auf welchen Betrag K₂ wächst das Guthaben an?`,
      `${fmtDE(K2, 2)} €`,
      [`${fmtDE(linearWrong, 2)} € (Zinseszins im 2. Jahr vergessen!)`, `${fmtDE(K0 * (1 + p / 100), 2)} €`, `${fmtDE(K2 + K0 * 0.1, 2)} €`],
      `K₂ = ${K0} € · (1,${p < 10 ? '0' + p : p})²: Im 2. Jahr bringen auch die ${(K0 * p) / 100} € Zinsen aus dem 1. Jahr selbst noch ${p} % Zinsen!`,
      `K₂ = ${K0} € · ${fmtDE(1 + p / 100, 2)}² = ${fmtDE(K2, 2)} € (um ${fmtDE(K2 - linearWrong, 2)} € mehr als ohne Zinseszins).`
    );
  }
];

// ---------------- WELT 10.2: TRIGONOMETRIE & SINUSFUNKTIONEN ----------------
const MA_10_2_STATICS = [
  makeQ('Wann nutzt man in einem allgemeinen (NICHT rechtwinkligen!) Dreieck den „Sinussatz“ und wann den „Kosinussatz“ – und wie lauten beide?',
    'Sinussatz: a / sin(α) = b / sin(β) = c / sin(γ) (wenn ein Pärchen aus Seite & Gegenwinkel bekannt ist, z. B. WSW/SWW/SSWg) • Kosinussatz: c² = a² + b² − 2·a·b·cos(γ) (bei SWS mit eingeschlossenem Winkel oder SSS aus 3 Seiten)!',
    ['sin(α) = Gegenkathete / Hypotenuse darf unverändert in jedem stumpfwinkligen Dreieck ohne rechten Winkel angewendet werden',
     'Im Kosinussatz steht immer ein Plus vor dem Mischglied: c² = a² + b² + 2ab·cos(γ)',
     'Für γ = 90° widerspricht der Kosinussatz dem Satz des Pythagoras (nein: wegen cos(90°) = 0 wird der Kosinussatz exakt zu c² = a² + b²!)'],
    'Kontroll-Brücke: Für γ = 90° ist cos(90°) = 0 → das Korrekturglied −2ab·cos(γ) fällt weg und der Kosinussatz geht nahtlos in den Satz des Pythagoras über!',
    'SOH-CAH-TOA gilt nur im rechtwinkligen Dreieck; Sinus- und Kosinussatz lösen beliebige Dreiecke (Achtung: Für stumpfe Winkel γ > 90° ist cos(γ) < 0, wodurch −2ab·cos(γ) positiv wird!).'),
  makeQ('Wie sind sin(α) und cos(α) für beliebige Winkel am Einheitskreis (Radius r = 1) definiert – und welche Parameter steuern die allgemeine Sinusfunktion f(x) = a · sin(b · (x − c)) + d?',
    'Am Einheitskreis P(cos α | sin α) gilt für jeden Winkel sin²(α) + cos²(α) = 1 (trigonometrischer Pythagoras); an f(x): |a| = Amplitude (a < 0 spiegelt an Mittellinie), Periode p = 2π / b, c = Phasenverschiebung in x-Richtung, y = d = Mittellinie!',
    ['Am Einheitskreis ist die x-Koordinate der Sinus und die y-Koordinate der Kosinus',
     'In f(x) = 3 · sin(2x) + 1 hat die Funktion die Periode p = 4π und den Wertebereich [−3 ; +3]',
     'Die Kosinusfunktion cos(x) ist punktsymmetrisch zum Ursprung und startet bei (0 | 0) (nein: cos(0) = 1, achsensymmetrisch zur y-Achse!)'],
    'Wichtige exakte Werte im Bogenmaß: sin(0) = 0, cos(0) = 1 • sin(π/6 = 30°) = 0,5 • sin(π/2 = 90°) = 1, cos(π/2) = 0 • sin(π = 180°) = 0, cos(π) = −1!',
    'Bei f(x) = a·sin(b(x−c)) + d schwanken die Funktionswerte im Intervall [d − |a| ; d + |a|] mit der Periodenlänge p = 2π / |b|.')
];

const MA_10_2_GENS = [
  (rng, idx) => {
    const mode = idx % 3;
    if (mode === 0) {
      // Umrechnung Gradmaß <-> Bogenmaß (exakte Vielfache von π!)
      const radPairs = [
        { deg: 30,  rad: 'π/6' },
        { deg: 45,  rad: 'π/4' },
        { deg: 60,  rad: 'π/3' },
        { deg: 90,  rad: 'π/2' },
        { deg: 120, rad: '2π/3' },
        { deg: 135, rad: '3π/4' },
        { deg: 150, rad: '5π/6' },
        { deg: 270, rad: '3π/2' },
        { deg: 300, rad: '5π/3' }
      ];
      const rp = radPairs[idx % radPairs.length];
      const toRad = idx % 2 === 0;
      return toRad
        ? makeQ(
            `Gradmaß → Bogenmaß (${idx}): Rechne den Winkel α = ${rp.deg}° exakt als Vielfaches von π ins Bogenmaß (rad) um!`,
            rp.rad,
            [`${fmtDE(180 / rp.deg, 1)}π`, `${rp.deg}π`, `2 · ${rp.rad}`],
            `Nutze 180° ≙ π → x = (${rp.deg} / 180) · π und kürze den Bruch vollständig!`,
            `(${rp.deg}° / 180°) · π = ${rp.rad}.`
          )
        : makeQ(
            `Bogenmaß → Gradmaß (${idx}): Welchem Winkel α im Gradmaß entspricht das Bogenmaß x = ${rp.rad}?`,
            `${rp.deg}°`,
            [`${rp.deg * 2}°`, `${Math.abs(180 - rp.deg) || 60}°`, `${Math.round(rp.deg / 2)}°`],
            `Ersetze π im Bogenmaß einfach durch 180° und rechne aus!`,
            `Setzt man π ≙ 180° in ${rp.rad} ein, erhält man exakt ${rp.deg}°.`
          );
    }
    if (mode === 1) {
      // Kosinussatz mit glattem Winkel 60° (cos 60° = 0,5) oder 120° (cos 120° = -0,5)!
      const cases = [
        { a: 3, b: 8, deg: 60,  c: 7,  info: 'cos(60°) = +0,5' },  // 9 + 64 - 24 = 49 -> 7
        { a: 5, b: 8, deg: 60,  c: 7,  info: 'cos(60°) = +0,5' },  // 25 + 64 - 40 = 49 -> 7
        { a: 3, b: 5, deg: 120, c: 7,  info: 'cos(120°) = −0,5' }, // 9 + 25 - (-15) = 49 -> 7
        { a: 7, b: 8, deg: 120, c: 13, info: 'cos(120°) = −0,5' }, // 49 + 64 + 56 = 169 -> 13
        { a: 7, b: 15, deg: 60, c: 13, info: 'cos(60°) = +0,5' }   // 49 + 225 - 105 = 169 -> 13
      ];
      const cs = cases[idx % cases.length];
      const wrongSignC2 = cs.a * cs.a + cs.b * cs.b + (cs.deg === 60 ? cs.a * cs.b : -cs.a * cs.b);
      return makeQ(
        `Kosinussatz ohne Taschenrechner (${idx}): In einem Dreieck sind a = ${cs.a} cm, b = ${cs.b} cm und der eingeschlossene Winkel γ = ${cs.deg}° gegeben (${cs.info}). Wie lang ist die Gegenseite c?`,
        `c = ${cs.c} cm`,
        [`c = √${wrongSignC2} ≈ ${fmtDE(Math.sqrt(wrongSignC2), 1)} cm (Vorzeichen im Kosinussatz verdreht!)`, `c = √${cs.a * cs.a + cs.b * cs.b} cm (wie Pythagoras ohne −2ab·cos γ gerechnet!)`, `c = ${cs.c * cs.c} cm (Wurzel vergessen!)`],
        `c² = a² + b² − 2·a·b·cos(${cs.deg}°) = ${cs.a * cs.a} + ${cs.b * cs.b} − 2·${cs.a}·${cs.b}·(${cs.deg === 60 ? '0,5' : '−0,5'}) = ${cs.c * cs.c}!`,
        `c² = ${cs.c * cs.c}  ⇒  c = √${cs.c * cs.c} = ${cs.c} cm.`
      );
    }
    // Wertebereich & Periode von f(x) = a * sin(b*x) + d (z.B. Gezeiten / Riesenrad)
    const a = (idx % 5) + 2; // 2..6
    const d = (idx % 7) + 3; // 3..9
    const pHours = pick(rng, [6, 12, 24]); // b = 2π / pHours -> z.B. pi/6 für p=12
    const bLabel = pHours === 12 ? 'π/6' : (pHours === 6 ? 'π/3' : 'π/12');
    return makeQ(
      `Periodische Modellierung (${idx}): Die Gondelhöhe h(t) eines Riesenrads / Wasserstands wird durch h(t) = ${a} · sin((${bLabel}) · t) + ${d} beschrieben (t in Minuten/Stunden, h in Metern). Bestimme den minimalen und maximalen Wert von h sowie die Periodendauer p!`,
      `h_min = ${d - a} m, h_max = ${d + a} m und Periode p = ${pHours}`,
      [`h_min = −${a} m, h_max = +${a} m (Verschiebung +${d} vergessen!) und p = ${pHours}`, `h_min = ${d - a} m, h_max = ${d + a} m und p = ${pHours / 2}`, `h_min = ${d} m, h_max = ${d + 2 * a} m und p = 2π`],
      `Da sin(...) zwischen −1 und +1 pendelt, schwankt h(t) zwischen ${d} − ${a} und ${d} + ${a}; die Periode ist p = 2π / (${bLabel}) = ${pHours}!`,
      `Wertebereich [${d - a} m ; ${d + a} m] um die Mittellinie y = ${d} m; Periodendauer p = 2π : (${bLabel}) = ${pHours}.`
    );
  }
];

// ---------------- WELT 10.3: SCHIEFE KÖRPER & ÄNDERUNGSRATEN ----------------
const MA_10_3_STATICS = [
  makeQ('Ein gerader Zylinder und ein schräg verschobener („schiefer“) Zylinder haben denselben Grundkreisradius r und dieselbe senkrechte Höhe h. Was gilt nach Cavalieri für ihre Volumina V und für ihre Oberflächen O?',
    'Ihre Volumina V = π · r² · h sind nach Cavalieri EXAKT GLEICH (gleiche Querschnittsfläche πr² in jeder Schnitthöhe), aber die Mantelfläche (und damit die Oberfläche O) des schiefen Zylinders ist GRÖSSER!',
    ['Sowohl das Volumen V als auch die Oberfläche O sind beim geraden und beim schiefen Zylinder exakt identisch',
     'Beim schiefen Zylinder muss man in V = π · r² · s die längere schräge Seitenlinie s statt der senkrechten Höhe h einsetzen',
     'Das Prinzip von Cavalieri gilt nur für Prismen, aber niemals für Zylinder, Pyramiden oder Kegel'],
    'Münzstapel-Versuch: Schiebst du einen Turm aus 20 Zwei-Euro-Münzen schräg zur Seite, bleibt das Metallvolumen exakt gleich, die schräge Außenwand streckt sich aber!',
    'Cavalieri sichert V = G · h (für Prismen/Zylinder) und V = ⅓ · G · h (für Pyramiden/Kegel) mit der SENKRECHTEN Körperhöhe h auch für schiefe Körper.'),
  makeQ('Wie hängt der Verlauf des Ausgangsgraphen f mit dem Vorzeichen und den Nullstellen seiner Ableitungsfunktion f\' beim „grafischen Ableiten (NEW-Regel)“ zusammen?',
    'Wo f streng monoton STEIGT, verläuft f\' OBERHALB der x-Achse (f\' > 0); wo f FÄLLT, verläuft f\' UNTERHALB der x-Achse (f\' < 0); wo f einen Hoch-/Tiefpunkt (waagerechte Tangente!) hat, besitzt f\' eine NULLSTELLE mit Vorzeichenwechsel!',
    ['Wo der Graph von f oberhalb der x-Achse liegt (f(x) > 0), muss auch f\'(x) immer positiv sein (Verwechslung von Funktionswert und Steigung!)',
     'An jedem Hochpunkt von f hat auch der Graph der Ableitung f\' einen Hochpunkt',
     'Eine konstante Funktion f(x) = 5 hat die Ableitung f\'(x) = 5'],
    'Klassische Merkhilfe „NEW“: Oben f → darunter f\': Ein E(xtrempunkt) von f wird zur N(ullstelle) von f\'; ein W(endepunkt = steilste Stelle) von f wird zum E(xtrempunkt) von f\'!',
    'Die Ableitung f\'(x₀) gibt in jedem Punkt die lokale Änderungsrate (= Tangentensteigung) des Graphen von f an.')
];

const MA_10_3_GENS = [
  (rng, idx) => {
    const mode = idx % 3;
    if (mode === 0) {
      // Mittlere Änderungsrate (Differenzenquotient) bei quadratischen oder kubischen Funktionen (auch mit negativen Grenzen!)
      const x1 = -((idx % 3) + 1); // -1..-3
      const x2 = (idx % 4) + 2;    // 2..5
      const a = pick(rng, [1, 2, -1]);
      const c = (idx % 5) - 2;
      // f(x) = a*x^2 + c -> (a*x2^2 - a*x1^2)/(x2 - x1) = a*(x2 + x1) !
      const y1 = a * x1 * x1 + c;
      const y2 = a * x2 * x2 + c;
      const mSek = (y2 - y1) / (x2 - x1);
      return makeQ(
        `Mittlere Änderungsrate / Sekantensteigung (${idx}): Berechne den Differenzenquotienten von f(x) = ${a === 1 ? '' : (a === -1 ? '−' : a)}x² ${c === 0 ? '' : (c > 0 ? '+ ' + c : '− ' + Math.abs(c))} im Intervall [${x1} ; ${x2}]!`,
        `${mSek}`,
        [`${fmtDE((y2 + y1) / (x2 - x1), 1)} (f(${x1}) addiert statt subtrahiert!)`, `${fmtDE((y2 - y1) / (x2 + x1 || 1), 1)} (Nenner ${x2} − (${x1}) falsch berechnet!)`, `${2 * a * x2}`],
        `Differenzenquotient: (f(${x2}) − f(${x1})) / (${x2} − (${x1})) mit f(${x2}) = ${y2}, f(${x1}) = ${y1} und Intervallbreite ${x2 - x1}!`,
        `(f(${x2}) − f(${x1})) / (${x2} − (${x1})) = (${y2} − (${y1})) / ${x2 - x1} = ${y2 - y1} / ${x2 - x1} = ${mSek}.`
      );
    }
    if (mode === 1) {
      // Zusammengesetzter Körper / Differenzkörper (z.B. Zylinder mit ausgebohrtem Kegel oder Zylinder + Halbkugel!)
      const r = 3;
      const hCyl = (idx % 6) + 4; // 4..9
      const isHollowCone = idx % 2 === 0;
      if (isHollowCone) {
        // Aus Zylinder V = π*r^2*h wird ein Kegel gleicher Grundfläche und gleicher Höhe ausgefräst -> es bleiben exakt 2/3 übrig!
        const vFullPi = r * r * hCyl;
        const vConePi = (r * r * hCyl) / 3;
        const vRemPi = vFullPi - vConePi;
        return makeQ(
          `Differenzkörper (${idx}): Aus einem Vollzylinder (Radius r = ${r} cm, Höhe h = ${hCyl} cm) wird oben ein Kegel mit demselben Radius r = ${r} cm und derselben Höhe h = ${hCyl} cm herausgefräst. Welches Restvolumen V_Rest bleibt übrig (als Vielfaches von π)?`,
          `V_Rest = ${vRemPi}π cm³ (exakt 2/3 des Zylindervolumens)`,
          [`V_Rest = ${vConePi}π cm³ (das ist das ausgefräste Kegelvolumen 1/3!)`, `V_Rest = ${fmtDE(vFullPi / 2, 1)}π cm³ (Hälfte statt 2/3 gerechnet!)`, `V_Rest = ${vFullPi + vConePi}π cm³`],
          `V_Zylinder = ${vFullPi}π cm³ und V_Kegel = ⅓ · V_Zylinder = ${vConePi}π cm³ → Rest = V_Zylinder − V_Kegel = ⅔ · V_Zylinder!`,
          `V_Rest = ${vFullPi}π − ${vConePi}π = ${vRemPi}π cm³.`
        );
      }
      // Silo aus Zylinder (r=3, h=hCyl) + aufgesetzter Halbkugel (r=3 -> V_Halbkugel = 2/3 * pi * 27 = 18*pi)
      const vCylPi = 9 * hCyl;
      const vHalfSpherePi = 18;
      return makeQ(
        `Zusammengesetzter Körper (${idx}): Ein Turmsilo besteht aus einem Zylinder (r = 3 m, Höhe h = ${hCyl} m) und einer passgenau oben aufgesetzten HALBKUGEL (r = 3 m). Wie groß ist das Gesamtvolumen V_ges (als Vielfaches von π)?`,
        `V_ges = ${vCylPi + vHalfSpherePi}π m³`,
        [`V_ges = ${vCylPi + 36}π m³ (ganze Kugel 4/3·πr³ statt Halbkugel 2/3·πr³ addiert!)`, `V_ges = ${vCylPi + 9}π m³`, `V_ges = ${vCylPi}π m³`],
        `V_Zylinder = π · 3² · ${hCyl} = ${vCylPi}π m³; V_Halbkugel = ½ · (4/3)·π·3³ = (2/3)·27π = 18π m³!`,
        `V_ges = V_Zylinder + V_Halbkugel = ${vCylPi}π + 18π = ${vCylPi + vHalfSpherePi}π m³.`
      );
    }
    // Grafisches Ableiten an Parabel / Polynom
    const xs = (idx % 7) - 3;
    return makeQ(
      `Grafisches Ableiten (${idx}): Der Graph einer Funktion f fällt für x < ${xs}, besitzt im Punkt T(${xs} | −2) einen lokalen Tiefpunkt mit waagerechter Tangente und steigt für x > ${xs}. Was gilt für den Graphen der Ableitungsfunktion f' an der Stelle x = ${xs}?`,
      `f' hat bei x = ${xs} eine Nullstelle (f'(${xs}) = 0) mit Vorzeichenwechsel von Minus (f' < 0) nach Plus (f' > 0)!`,
      [`f' hat bei x = ${xs} ebenfalls einen Tiefpunkt mit Funktionswert −2`,
       `f' hat bei x = ${xs} eine Nullstelle mit Vorzeichenwechsel von Plus nach Minus`,
       `f' schneidet die x-Achse erst bei x = −2`],
      'Links vom Tiefpunkt fällt f (Steigung negativ → f\' < 0), im Tiefpunkt ist die Tangente waagerecht (f\' = 0), rechts steigt f (f\' > 0)!',
      `Ein lokales Minimum von f bei x = ${xs} entspricht einer Nullstelle von f' bei x = ${xs} mit VZW von − nach +.`
    );
  }
];

// ---------------- WELT 10.4: KOMBINATORIK & SIMULATION ----------------
const MA_10_4_STATICS = [
  makeQ('Was berechnet der Binomialkoeffizient („n über k“) = n! / (k! · (n − k)!) – und warum gilt die Symmetrie (n über k) = (n über n − k) sowie (n über 0) = 1?',
    'Die Anzahl der Möglichkeiten, aus n verschiedenen Objekten eine ungeordnete Teilmenge von k Objekten OHNE Zurücklegen und OHNE Berücksichtigung der Reihenfolge auszuwählen (z. B. Lotto „6 aus 49“); k Objekte auszuwählen ist gleichbedeutend damit, die (n − k) Objekte auszuwählen, die liegen bleiben!',
    ['Der Binomialkoeffizient berücksichtigt die genaue Ziehungsreihenfolge (1. Platz, 2. Platz, 3. Platz)',
     '(n über 0) hat immer den Wert 0, weil man null Elemente nicht auswählen kann (nein: 0! = 1 ⇒ genau 1 Möglichkeit, nämlich die leere Auswahl!)',
     'Beim Ziehen MIT Zurücklegen und MIT Reihenfolge rechnet man ebenfalls mit (n über k) statt mit nᵏ'],
    'Kombinatorik-Kompass: Reihenfolge WICHTIG + mit Wiederholung → nᵏ • Reihenfolge WICHTIG + ohne Wiederholung → n·(n−1)·... • Reihenfolge EGAL + ohne Wiederholung → (n über k)!',
    'Für k = 0 und k = n gilt (n über 0) = (n über n) = 1, und für k = 1 gilt (n über 1) = n.'),
  makeQ('Wie löst man ein lineares Gleichungssystem mit 3 Gleichungen und 3 Variablen (x, y, z) systematisch mit dem „Gauß-Verfahren“?',
    'Durch Äquivalenzumformungen (Gleichungen vervielfachen & addieren) bringt man das System auf Stufen-/Dreiecksform (unten steht nur noch z), löst von unten nach oben durch Rückwärtseinsetzen auf!',
    ['Ein 3×3-LGS lässt sich nur grafisch durch Zeichnen zweier Geraden im 2D-Heft lösen',
     'Man darf in Zeile (II) die Variable y eliminieren und in Zeile (III) stattdessen z eliminieren – dann hat man sofort die Dreiecksform (Falle: in BEIDEN Schritten muss DIESELBE erste Variable eliminiert werden!)',
     'Jedes 3×3-LGS besitzt garantiert genau eine eindeutige Lösung'],
    'Goldene Gauß-Disziplin: Entscheidest du dich im 1. Schritt für „x rauswerfen“, musst du x sowohl aus (I)&(II) als auch aus (I)&(III) eliminieren, damit ein reines 2×2-System in y und z übrig bleibt!',
    'Dreiecksform → aus Zeile 3 folgt z, eingesetzt in Zeile 2 folgt y, beides eingesetzt in Zeile 1 folgt x.')
];

const MA_10_4_GENS = [
  (rng, idx) => {
    const mode = idx % 3;
    if (mode === 0) {
      // 3x3-LGS in Stufenform durch Rückwärtseinsetzen lösen!
      const z = (idx % 7) - 2; // -2..4
      const y = ((idx * 3) % 7) - 1; // -1..5
      const x = ((idx * 5) % 7) - 2; // -2..4
      const r3 = 2 * z;
      const r2 = y - 2 * z;
      const r1 = x + y + z;
      return makeQ(
        `3×3-LGS in Stufenform (${idx}): Bestimme die Lösung (x ; y ; z) des Systems: (I) x + y + z = ${r1} • (II) y − 2z = ${r2} • (III) 2z = ${r3}!`,
        `(${x} ; ${y} ; ${z})`,
        [`(${z} ; ${y} ; ${x}) (Reihenfolge z, y, x statt x, y, z!)`, `(${x - 2 * z} ; ${y - 4 * z} ; ${z}) (−2z in (II) subtrahiert statt addiert!)`, `(${x + 1} ; ${y - 1} ; ${z})`],
        `Von unten nach oben: Aus (III) folgt z = ${z}; eingesetzt in (II) folgt y = ${r2} + 2·(${z}) = ${y}; beides in (I) liefert x!`,
        `z = ${z} ⇒ y = ${r2} + ${2 * z} = ${y} ⇒ x = ${r1} − (${y}) − (${z}) = ${x}.`
      );
    }
    if (mode === 1) {
      // Hypergeometrisches Lotto-/Ausschuss-Modell mit Binomialkoeffizienten!
      const tasks = [
        { q: 'Aus einer Gruppe von 8 Schülern soll ein 3-köpfiges Planungsteam (alle gleichberechtigt, ohne Ämter!) gewählt werden. Wie viele Teams sind möglich?', ans: '(8 über 3) = 56 Teams', w1: '8 · 7 · 6 = 336 Teams (Reihenfolge fälschlich mitgezählt!)', w2: '8 · 3 = 24 Teams', w3: '8³ = 512 Teams' },
        { q: 'Beim einem Turnier („Jeder gegen Jeden“, genau 1 Spiel pro Paarung) treten 9 Mannschaften an. Wie viele Spiele finden insgesamt statt?', ans: '(9 über 2) = (9 · 8) / 2 = 36 Spiele', w1: '9 · 8 = 72 Spiele (Hin- und Rückspiel doppelt gezählt!)', w2: '9 · 2 = 18 Spiele', w3: '9² = 81 Spiele' },
        { q: 'In einer Packung mit 6 Sicherungen sind 2 defekt und 4 intakt. Du greifst blind 2 Sicherungen gleichzeitig heraus. Mit welcher Wahrscheinlichkeit sind BEIDE intakt?', ans: '(4 über 2) / (6 über 2) = 6 / 15 = 2/5 (40 %)', w1: '(4/6)² = 16/36 = 4/9 (wie mit Zurücklegen gerechnet!)', w2: '4 / 6 = 2/3', w3: '1 / 15' },
        { q: 'Auf einer Party stoßen alle 10 Gäste genau einmal paarweise miteinander mit den Gläsern an. Wie oft klingen die Gläser?', ans: '(10 über 2) = (10 · 9) / 2 = 45-mal', w1: '10 · 9 = 90-mal (jedes Paar doppelt gezählt!)', w2: '10 · 2 = 20-mal', w3: '100-mal' },
        { q: 'Aus 5 Mädchen und 4 Jungen wird eine Abordnung aus genau 2 Mädchen UND 1 Jungen gelost. Wie viele verschiedene Abordnungen gibt es?', ans: '(5 über 2) · (4 über 1) = 10 · 4 = 40 Abordnungen', w1: '(5 über 2) + (4 über 1) = 14 Abordnungen (addiert statt multipliziert!)', w2: '(9 über 3) = 84 Abordnungen (Geschlechteraufteilung ignoriert!)', w3: '5 · 4 = 20 Abordnungen' }
      ];
      const tk = tasks[idx % tasks.length];
      return makeQ(`Binomialkoeffizient & Lottomodell (${idx}): ${tk.q}`, tk.ans, [tk.w1, tk.w2, tk.w3], 'Reihenfolge innerhalb der Auswahl ist egal → nutze (n über k) = n! / (k! · (n − k)!)!', tk.ans);
    }
    // Simulation & Gesetz der großen Zahlen / Zufallszahlen-Zuordnung
    const pct = pick(rng, [20, 25, 30, 40, 60, 70, 75, 80]);
    const digits100 = pct;
    return makeQ(
      `Monte-Carlo-Simulation (${idx}): Ein Ereignis mit Trefferwahrscheinlichkeit p = ${pct} % soll mithilfe gleichverteilter zweistelliger Zufallszahlen von 00 bis 99 (insgesamt 100 Zahlen) am Computer simuliert werden. Welche Zuordnung modelliert einen Treffer exakt?`,
      `Die Zufallszahlen 00 bis ${String(digits100 - 1).padStart(2, '0')} (genau ${digits100} von 100 Zahlen) zählen als Treffer, ${digits100} bis 99 als Niete`,
      [`Die Zufallszahlen 00 bis ${digits100} zählen als Treffer (Achtung Zaunpfahlfehler: mit der 00 wären das ${digits100 + 1} von 100 Zahlen!)`,
       `Nur die einzelne Zahl ${digits100} zählt als Treffer (das wäre nur 1 %!)`,
       `Nach 10 Simulationsläufen muss die Trefferquote wegen des Gesetzes der großen Zahlen garantiert exakt ${pct},0 % betragen`],
      `Vorsicht Zaunpfahlfehler bei „00“: Von 00 bis ${String(digits100 - 1).padStart(2, '0')} sind es exakt ${digits100} Zahlen (entspricht ${pct}/100 = ${pct} %)!`,
      `Von 00 bis 99 gibt es 100 gleichwahrscheinliche Zahlen; der Bereich 00 bis ${String(digits100 - 1).padStart(2, '0')} umfasst exakt ${digits100} Zahlen (${pct} %).`
    );
  }
];

/* ============================================================================
   MATHEMATIK KLASSE 11 – OBERSTUFE Q1 & Q2 (ma_11_1 bis ma_11_4)
   ============================================================================ */

// ---------------- WELT 11.1: DIFFERENTIALRECHNUNG GRUNDLAGEN (Q1) ----------------
const MA_11_1_STATICS = [
  makeQ('Wie ist die Ableitung f\'(x₀) als Grenzwert definiert – und wie stellt man die Gleichung der TANGENTE t(x) sowie der NORMALE n(x) an den Graphen von f im Punkt P(x₀ | f(x₀)) auf?',
    'f\'(x₀) = lim (h → 0) [f(x₀ + h) − f(x₀)] / h; Tangente (Steigung m_T = f\'(x₀)): t(x) = f\'(x₀)·(x − x₀) + f(x₀) • Normale (steht senkrecht auf t ⇒ m_N = −1 / f\'(x₀) für f\'(x₀) ≠ 0): n(x) = (−1 / f\'(x₀))·(x − x₀) + f(x₀)!',
    ['Für zwei senkrecht aufeinanderstehende Geraden gilt m_T · m_N = +1 statt m_T · m_N = −1',
     'In der Tangentengleichung y = m · x + b ist der y-Achsenabschnitt b immer direkt der Funktionswert f(x₀)',
     'Jede stetige Funktion (auch die Betragsfunktion f(x) = |x| im Knick bei x₀ = 0) ist überall differenzierbar'],
    'Zwei Orthogonalitäts-Klassiker: Zwei Geraden stehen genau dann senkrecht aufeinander, wenn m₁ · m₂ = −1 gilt (negativer Kehrwert m_N = −1/m_T)! Und ein „Knick“ wie bei |x| in x = 0 ist NICHT differenzierbar!',
    'Punkt-Steigungs-Form t(x) = f\'(x₀)·(x − x₀) + f(x₀) liefert sofort fehlerfrei die Tangente; negativer Kehrwert der Steigung liefert die Normale.'),
  makeQ('Wie klammert man beim Ableiten zusammengesetzter e-Funktionen wie f(x) = (2x − 1) · e^(3x) mithilfe von Produkt- UND Kettenregel sofort sauber aus, um danach Nullstellen von f\' zu bestimmen?',
    'u = 2x−1 (u\' = 2), v = e^(3x) (Kettenregel: v\' = 3·e^(3x)) ⇒ f\'(x) = 2·e^(3x) + (2x−1)·3·e^(3x) = (6x − 1) · e^(3x) – und da e^(3x) > 0 für ALLE x ∈ ℝ NIEMALS null wird, entscheidet allein die Klammer 6x − 1 = 0!',
    ['Nach der Produktregel lautet die Ableitung einfach u\' · v\' = 2 · 3 · e^(3x) = 6 · e^(3x)',
     'Die Gleichung (6x − 1) · e^(3x) = 0 besitzt zwei Lösungen, nämlich x₁ = 1/6 und x₂ = 0 wegen e⁰ = 0 (Falle: e⁰ = 1 ≠ 0!)',
     'Beim Ableiten von e^(3x) verringert sich der Exponent wie bei der Potenzregel zu 3x · e^(3x − 1)'],
    'Wichtigster Satz für jede e-Funktions-Aufgabe im Abitur: e^(g(x)) > 0 gilt für ALLE x ∈ ℝ (ein Produkt mit e^(...) wird genau dann 0, wenn der Vorfaktor-Term = 0 wird = Satz vom Nullprodukt)!',
    'Produktregel + Kettenregel + sofortiges Ausklammern von e^(...) macht jede weitere Ableitung und Nullstellensuche zum Kinderspiel.')
];

const MA_11_1_GENS = [
  (rng, idx) => {
    const mode = idx % 3;
    if (mode === 0) {
      // Produkt- + Kettenregel bei f(x) = (a*x + b) * e^(-x) oder e^(k*x)
      const a = (idx % 4) + 1; // 1..4
      const b = ((idx * 3) % 7) - 3; // -3..3
      const k = pick(rng, [-1, -2, 2, 3]);
      // f'(x) = a*e^(kx) + (ax + b)*k*e^(kx) = (a*k*x + (a + b*k)) * e^(kx)
      const mLin = a * k;
      const cLin = a + b * k;
      const bStr = b === 0 ? `${a === 1 ? '' : a}x` : `(${a === 1 ? '' : a}x ${b > 0 ? '+ ' + b : '− ' + Math.abs(b)})`;
      const kStr = k === -1 ? '−x' : `${k}x`;
      const cOutStr = cLin === 0 ? '' : (cLin > 0 ? ` + ${cLin}` : ` − ${Math.abs(cLin)}`);
      return makeQ(
        `Produkt- & Kettenregel kombiniert (${idx}): Bilde die erste Ableitung f'(x) von f(x) = ${bStr} · e^(${kStr}) und klammere e^(${kStr}) aus!`,
        `f'(x) = (${mLin === 1 ? '' : (mLin === -1 ? '−' : mLin)}x${cOutStr}) · e^(${kStr})`,
        [`f'(x) = ${a * k} · e^(${kStr}) (u' · v' statt u'v + uv' gerechnet!)`, `f'(x) = (${a}x ${b + a >= 0 ? '+ ' + (b + a) : '− ' + Math.abs(b + a)}) · e^(${kStr}) (innere Ableitung ${k} vergessen!)`, `f'(x) = (${mLin}x ${cLin >= 0 ? '− ' + (cLin + 2) : '+ ' + Math.abs(cLin - 2)}) · e^(${kStr})`],
        `u(x) = ${a}x ${b >= 0 ? '+ ' + b : '− ' + Math.abs(b)} (u' = ${a}), v(x) = e^(${kStr}) (v' = ${k}·e^(${kStr})) → f'(x) = [${a} + ${k}·(${a}x ${b >= 0 ? '+ ' + b : '− ' + Math.abs(b)})] · e^(${kStr})!`,
        `f'(x) = (${a} + ${a * k}x ${b * k >= 0 ? '+ ' + b * k : '− ' + Math.abs(b * k)}) · e^(${kStr}) = (${mLin === -1 ? '−' : mLin}x${cOutStr}) · e^(${kStr}).`
      );
    }
    if (mode === 1) {
      // Tangentengleichung an Polynom / Wurzel / Hyperbel in x0 aufstellen!
      const x0 = (idx % 4) + 1; // 1..4
      const c = (idx % 5) - 2;
      // f(x) = x^2 + c -> f(x0) = x0^2 + c, f'(x0) = 2*x0
      // t(x) = 2*x0*(x - x0) + x0^2 + c = 2*x0*x - x0^2 + c
      const mT = 2 * x0;
      const bT = -(x0 * x0) + c;
      const bTStr = bT === 0 ? '' : (bT > 0 ? ` + ${bT}` : ` − ${Math.abs(bT)}`);
      return makeQ(
        `Tangentengleichung bestimmen (${idx}): Wie lautet die Gleichung der Tangente t(x) an den Graphen von f(x) = x² ${c === 0 ? '' : (c > 0 ? '+ ' + c : '− ' + Math.abs(c))} an der Stelle x₀ = ${x0}?`,
        `t(x) = ${mT}x${bTStr}`,
        [`t(x) = ${mT}x ${x0 * x0 + c >= 0 ? '+ ' + (x0 * x0 + c) : '− ' + Math.abs(x0 * x0 + c)} (f(x₀) einfach als b genommen statt in y = m·x + b einzusetzen!)`, `t(x) = 2x · x + ${bT}`, `t(x) = −(1/${mT})x${bTStr} (Steigung der Normale genommen!)`],
        `Berührpunkt P(${x0} | ${x0 * x0 + c}), Steigung m = f'(${x0}) = 2·${x0} = ${mT} → t(x) = ${mT}·(x − ${x0}) + ${x0 * x0 + c}!`,
        `t(x) = ${mT}(x − ${x0}) + ${x0 * x0 + c} = ${mT}x − ${mT * x0} + ${x0 * x0 + c} = ${mT}x${bTStr}.`
      );
    }
    // Ableitung von Wurzel- und Bruchfunktionen über Potenzschreibweise (1/x^n und sqrt(x)) + Verkettung (ax + b)^n!
    const innerA = (idx % 4) + 2; // 2..5
    const innerB = (idx % 5) + 1;
    const expN = (idx % 3) + 3;   // 3..5
    return makeQ(
      `Kettenregel bei Klammerpotenz (${idx}): Leite die verkettete Funktion f(x) = (${innerA}x − ${innerB})^${expN} ab!`,
      `f'(x) = ${expN * innerA} · (${innerA}x − ${innerB})^${expN - 1}`,
      [`f'(x) = ${expN} · (${innerA}x − ${innerB})^${expN - 1} (Nachdifferenzieren der inneren Ableitung ${innerA} vergessen!)`, `f'(x) = ${expN} · (${innerA})^${expN - 1}`, `f'(x) = ${innerA} · (${innerA}x − ${innerB})^${expN}`],
      `Äußere Ableitung ${expN}·(...)^${expN - 1} MAL innere Ableitung (${innerA}x − ${innerB})' = ${innerA}!`,
      `Mit der Kettenregel folgt f'(x) = ${expN} · (${innerA}x − ${innerB})^${expN - 1} · ${innerA} = ${expN * innerA} · (${innerA}x − ${innerB})^${expN - 1}.`
    );
  }
];

// ---------------- WELT 11.2: KURVENDISKUSSION & EXTREMWERTE (Q1) ----------------
const MA_11_2_STATICS = [
  makeQ('Warum reicht die notwendige Bedingung f\'(x₀) = 0 allein NICHT zum Nachweis eines lokalen Extrempunkts aus (Gegenbeispiel f(x) = x³ bei x₀ = 0!) – und was passiert, wenn auch f\'\'(x₀) = 0 ist?',
    'Bei f(x) = x³ ist zwar f\'(0) = 0, aber f\'(x) = 3x² ≥ 0 hat KEINEN Vorzeichenwechsel → dort liegt ein Sattelpunkt (Terrassenpunkt = Wendepunkt mit waagerechter Tangente)! Ist f\'(x₀) = 0 und f\'\'(x₀) = 0, entscheidet das VZW-Kriterium von f\' (z. B. hat f(x) = x⁴ trotz f\'\'(0) = 0 bei x = 0 einen Tiefpunkt!)!',
    ['Aus f\'(x₀) = 0 und f\'\'(x₀) = 0 folgt ausnahmslos immer ein Sattelpunkt ohne Extremum (Gegenbeispiel: f(x) = x⁴!)',
     'Jede Stelle mit waagerechter Tangente f\'(x₀) = 0 ist automatisch ein Hoch- oder Tiefpunkt',
     'Für einen Wendepunkt genügt allein f\'\'(x_W) = 0 ohne Prüfung von f\'\'\'(x_W) ≠ 0 bzw. Vorzeichenwechsel von f\'\''],
    'Zwei Lieblingsfallen in Q1-Klausuren: 1. x³ bei 0: f\'(0)=0, aber kein Extremum (Sattelpunkt)! 2. x⁴ bei 0: f\'(0)=0 UND f\'\'(0)=0, aber VZW von f\'(x)=4x³ von − nach + beweist trotzdem den Tiefpunkt T(0|0)!',
    'Das Vorzeichenwechsel-Kriterium (VZW von f\' für Extrema, VZW von f\'\' für Wendepunkte) ist allgemeiner als das Kriterium über die nächsthöhere Ableitung.'),
  makeQ('Wie übersetzt man Textinformationen bei „Steckbriefaufgaben (Rekonstruktion ganzrationaler Funktionen)“ in Gleichungen – und wie viele Bedingungen spart Symmetrie?',
    '„Geht durch P(2|5)“ ⇒ f(2)=5 • „Extrempunkt E(1|3)“ ⇒ ZWEI Gleichungen: f(1)=3 UND f\'(1)=0! • „Wendepunkt W(0|2) mit Wendetangentensteigung −3“ ⇒ DREI Gleichungen: f(0)=2, f\'\'(0)=0, f\'(0)=−3! Achsensymmetrie zur y-Achse lässt nur gerade Exponenten zu, Punktsymmetrie zum Ursprung nur ungerade!',
    ['Die Angabe „Hochpunkt bei H(2 | 4)“ liefert nur eine einzige Gleichung f\'(2) = 4',
     'Eine ganzrationale Funktion 3. Grades f(x) = ax³ + bx² + cx + d hat nur 3 Unbekannte und braucht daher nur 3 Bedingungen (nein: a, b, c, d sind 4 Parameter!)',
     'Eine zum Ursprung punktsymmetrische Funktion 3. Grades hat den Ansatz f(x) = ax³ + cx + d mit beliebigem d ≠ 0 (nein: f(0) = 0 erzwingt d = 0!)'],
    'Parameter-Zählung: Grad n hat allgemein (n + 1) Parameter! Punktsymmetrisch zum Ursprung bei Grad 3 streicht b = 0 UND d = 0 → Ansatz f(x) = ax³ + cx braucht nur noch ZWEI Bedingungen!',
    'Jeder gegebene besondere Punkt mit Steigungs-/Krümmungseigenschaft liefert mehrere lineare Gleichungen für die Koeffizienten.')
];

const MA_11_2_GENS = [
  (rng, idx) => {
    const mode = idx % 3;
    if (mode === 0) {
      // Extrema einer kubischen Funktion f(x) = x^3 - 3*a^2*x + d -> f'(x) = 3x^2 - 3a^2 = 0 -> x = ±a !
      const a = (idx % 4) + 1; // 1..4
      const d = (idx % 7) - 3;
      // f(-a) = -a^3 + 3a^3 + d = 2a^3 + d (HP, da f''(-a) = -6a < 0)
      // f(+a) = a^3 - 3a^3 + d = -2a^3 + d (TP, da f''(+a) = +6a > 0)
      const c1 = 3 * a * a;
      const yHP = 2 * a * a * a + d;
      const yTP = -2 * a * a * a + d;
      const dStr = d === 0 ? '' : (d > 0 ? ` + ${d}` : ` − ${Math.abs(d)}`);
      return makeQ(
        `Extrempunkte bestimmen (${idx}): Bestimme Hochpunkt H und Tiefpunkt T der Funktion f(x) = x³ − ${c1}x${dStr}!`,
        `H(−${a} | ${yHP}) und T(${a} | ${yTP})`,
        [`H(${a} | ${yTP}) und T(−${a} | ${yHP}) (Hoch- und Tiefpunkt bei f'' vertauscht!)`, `Nur ein Extrempunkt bei x = ${a}`, `H(−${a} | ${-6 * a}) und T(${a} | ${6 * a}) (in f'' statt in f eingesetzt!)`],
        `f'(x) = 3x² − ${c1} = 0 ⇒ x² = ${a * a} ⇒ x₁ = −${a}, x₂ = +${a}; f''(x) = 6x liefert f''(−${a}) < 0 (HP) und f''(+${a}) > 0 (TP) – y-Werte mit f(x) berechnen!`,
        `f'(x) = 3(x² − ${a * a}) = 0 ⇒ H(−${a} | ${yHP}) wegen f''(−${a}) = −${6 * a} < 0 und T(${a} | ${yTP}) wegen f''(${a}) = +${6 * a} > 0.`
      );
    }
    if (mode === 1) {
      // Extremwertproblem (Optimierung mit Nebenbedingung: Zaun an Hauswand!)
      const L = ((idx % 6) + 3) * 8; // Zaunlänge 24, 32, 40, 48, 56, 64 m (durch 4 teilbar!)
      // Rechteck an langer Hauswand (nur 3 Seiten Zaun: 2*x + y = L -> y = L - 2x)
      // A(x) = x*(L - 2x) = -2x^2 + L*x -> A'(x) = -4x + L = 0 -> x = L/4, y = L/2, A_max = L^2 / 8!
      const xOpt = L / 4;
      const yOpt = L / 2;
      const aMax = xOpt * yOpt;
      return makeQ(
        `Extremalproblem (${idx}): Mit insgesamt ${L} m Zaun soll an einer langen geraden Hauswand (die Wand ersetzt eine Längsseite!) ein rechteckiges Gehege maximalen Flächeninhalts abgesteckt werden (Zaun für 2 Seiten a = x und 1 Parallelseite b). Welche Maße liefern die maximale Fläche A_max?`,
        `x = ${xOpt} m, Parallelseite b = ${yOpt} m ⇒ A_max = ${aMax} m²`,
        [`Quadrat mit x = ${L / 4} m und b = ${L / 4} m ⇒ A = ${(L / 4) * (L / 4)} m² (Hauswand-Vorteil verschenkt, wie bei 4 Zaunseiten gerechnet!)`, `x = ${fmtDE(L / 3, 1)} m und b = ${fmtDE(L / 3, 1)} m`, `x = ${L / 2} m und b = 0 m`],
        `Nebenbedingung (nur 3 Seiten Zaun!): 2x + b = ${L} ⇒ b = ${L} − 2x; Zielfunktion A(x) = x·(${L} − 2x) = −2x² + ${L}x ableiten und A'(x) = −4x + ${L} = 0 setzen!`,
        `Aus A'(x) = −4x + ${L} = 0 folgt x = ${xOpt} m (mit A''(x) = −4 < 0 Maximum), b = ${L} − 2·${xOpt} = ${yOpt} m und A_max = ${aMax} m².`
      );
    }
    // Steckbriefaufgabe punktsymmetrisch Grad 3
    const a = pick(rng, [1, -1, 2]);
    const xE = (idx % 3) + 1; // Extremstelle bei xE -> f(x) = a*x^3 - 3*a*xE^2 * x -> f'(x) = 3ax^2 - 3a*xE^2 = 0 bei x = xE!
    const c = -3 * a * xE * xE;
    const yE = a * Math.pow(xE, 3) + c * xE; // = -2*a*xE^3
    return makeQ(
      `Steckbrief-Rekonstruktion (${idx}): Gesucht ist eine zum Ursprung PUNKTSYMMETRISCHE ganzrationale Funktion 3. Grades, deren Graph bei E(${xE} | ${yE}) einen lokalen Extrempunkt besitzt. Wie lautet f(x)?`,
      `f(x) = ${a === 1 ? '' : (a === -1 ? '−' : a)}x³ ${c >= 0 ? '+ ' + c : '− ' + Math.abs(c)}x`,
      [`f(x) = ${a === 1 ? '' : (a === -1 ? '−' : a)}x³ ${c >= 0 ? '− ' + c : '+ ' + Math.abs(c)}x`, `f(x) = x³ + ${yE}x²`, `f(x) = ${2 * a}x³ ${c >= 0 ? '+ ' + c : '− ' + Math.abs(c)}x + 1`],
      `Ansatz wegen Punktsymmetrie: f(x) = ax³ + cx und f'(x) = 3ax² + c; nutze (I) f'(${xE}) = ${3 * xE * xE}a + c = 0 und (II) f(${xE}) = ${Math.pow(xE, 3)}a + ${xE}c = ${yE}!`,
      `Aus c = −${3 * xE * xE}a eingesetzt in (II) folgt −${2 * Math.pow(xE, 3)}a = ${yE} ⇒ a = ${a} und c = ${c}.`
    );
  }
];

// ---------------- WELT 11.3: INTEGRALRECHNUNG (Q2) ----------------
const MA_11_3_STATICS = [
  makeQ('Was bedeutet das bestimmte Integral ∫_a^b f(t) dt im Sachzusammenhang einer Änderungsrate f(t) (z. B. Zu-/Abflussrate in l/min oder Geschwindigkeit v(t) in m/s)?',
    'Es rekonstruiert die orientierte GESAMTÄNDERUNG des Bestands im Zeitintervall [a ; b] (z. B. Netto-Wasseränderung in Litern bzw. Ortsänderung in Metern); für den neuen Gesamtbestand gilt B(b) = B(a) + ∫_a^b f(t) dt!',
    ['Das Integral über die Zuflussrate liefert wieder eine Änderungsrate in Litern pro Minute²',
     'Den Anfangsbestand B(a) muss man beim Berechnen von B(b) nicht addieren, weil er schon im bestimmten Integral steckt',
     'Eine Funktion f besitzt nur eine einzige Stammfunktion F (nein: unendlich viele F(x) + C, wobei sich die Konstante C im bestimmten Integral F(b) − F(a) heraushebt!)'],
    'Einheiten-Probe fürs Integral: Einheit der y-Achse MAL Einheit der x-Achse → (Liter / min) · min = Liter! (Und Anfangsbestand B(0) nicht vergessen!)',
    'Nach dem Hauptsatz gilt ∫_a^b f(x) dx = [F(x)]_a^b = F(b) − F(a) für jede Stammfunktion F mit F\'(x) = f(x).'),
  makeQ('Wie berechnet man den geometrischen Flächeninhalt A, den die Graphen zweier Funktionen f und g miteinander einschließen?',
    '1. Schnittstellen durch f(x) = g(x) (⇔ f(x) − g(x) = 0) bestimmen • 2. Von Schnittstelle zu Schnittstelle einzeln über die Differenzfunktion d(x) = f(x) − g(x) integrieren und Beträge addieren: A = |∫_{x₁}^{x₂} (f(x) − g(x)) dx|! (Vorteil: Ob Teile unter der x-Achse liegen, stört bei f − g überhaupt nicht!)',
    ['Liegt ein Teil der Fläche zwischen f und g unterhalb der x-Achse, muss man zusätzlich noch die Nullstellen von f und g einzeln als Integrationsgrenzen einbauen',
     'Man integriert einfach von der kleinsten bis zur größten Schnittstelle durch, auch wenn sich f und g zwischendurch schneiden und die Plätze (oben/unten) tauschen',
     'Die Stammfunktion von f(x) = e^(−2x) lautet F(x) = −2 · e^(−2x) (Falle: beim Integrieren wird durch die innere Ableitung GETEILT → F(x) = −½ · e^(−2x)!)'],
    'Zwei goldene Integral-Vorteile: 1. Bei der Fläche ZWISCHEN f und g zählen nur deren SCHNITTSTELLEN (Lage zur x-Achse ist egal)! 2. Lineare Substitution: ∫ e^(kx+b) dx = (1/k) · e^(kx+b) + C!',
    'Differenzfunktion d(x) = f(x) − g(x) misst überall den vertikalen Abstand beider Graphen; an Schnittstellen mit Platztausch muss das Integral aufgeteilt werden.')
];

const MA_11_3_GENS = [
  (rng, idx) => {
    const mode = idx % 3;
    if (mode === 0) {
      // Stammfunktion mit linearer Substitution (e^(kx) + 1/x^2 etc.)
      const k = pick(rng, [-3, -2, 2, 4, 5]);
      const a = k * ((idx % 4) + 1); // glatt durch k teilbar!
      const linM = ((idx % 5) + 1) * 2;
      const coeffOut = a / k;
      return makeQ(
        `Stammfunktion bestimmen (${idx}): Welche Funktion F(x) ist eine Stammfunktion (F'(x) = f(x)) von f(x) = ${a} · e^(${k}x) + ${linM}x?`,
        `F(x) = ${coeffOut === 1 ? '' : (coeffOut === -1 ? '−' : coeffOut + '·')}e^(${k}x) + ${linM / 2 === 1 ? '' : linM / 2}x²`,
        [`F(x) = ${a * k}·e^(${k}x) + ${linM}`, `F(x) = ${a}·e^(${k}x) + ${linM / 2}x² (durch innere Ableitung ${k} zu teilen vergessen!)`, `F(x) = ${coeffOut}·e^(${k + 1}x) + ${linM / 2}x²`],
        `Probe durch Ableiten rückwärts: Beim Integrieren von e^(${k}x) muss durch die innere Ableitung ${k} dividiert werden (${a} / (${k}) = ${coeffOut})!`,
        `Leitet man F(x) = ${coeffOut}·e^(${k}x) + ${linM / 2}x² zur Kontrolle ab, erhält man exakt ${coeffOut}·${k}·e^(${k}x) + ${linM}x = f(x).`
      );
    }
    if (mode === 1) {
      // Eingeschlossene Fläche zwischen Parabel und Gerade / Parabel und x-Achse!
      // f(x) = -x^2 + a^2 schließt mit der x-Achse von -a bis +a die Fläche 2 * (a^3 - a^3/3) = (4/3)*a^3 ein!
      // Für a = 3: (4/3)*27 = 36 (glatt!); für a = 6? Machen wir f(x) = -3x^2 + 3*a^2 -> ∫_{-a}^a (-3x^2 + 3a^2) dx = 2 * [-x^3 + 3a^2*x]_0^a = 4*a^3 (immer ganzzahlig!)
      const a = (idx % 3) + 1; // 1, 2, 3
      const mFactor = pick(rng, [1, 3]);
      // mit mFactor = 3: f(x) = -3x^2 + (3a^2 + k) und Gerade g(x) = k -> Differenz d(x) = -3x^2 + 3a^2, Schnittstellen ±a, Fläche = 4*a^3!
      const kLine = (idx % 5) - 2;
      const topC = 3 * a * a + kLine;
      const area = 4 * Math.pow(a, 3);
      return makeQ(
        `Fläche zwischen zwei Graphen (${idx}): Welchen Flächeninhalt A schließen die Parabel f(x) = −3x² ${topC >= 0 ? '+ ' + topC : '− ' + Math.abs(topC)} und die Gerade g(x) = ${kLine} miteinander ein?`,
        `A = ${area} FE`,
        [`A = 0 FE (Symmetrie falsch gedeutet!)`, `A = ${area / 2} FE (nur von 0 bis ${a} statt von −${a} bis +${a} integriert!)`, `A = ${6 * a * a} FE`],
        `Differenzfunktion d(x) = f(x) − g(x) = −3x² + ${3 * a * a} = 0 liefert die Schnittstellen x₁ = −${a} und x₂ = +${a}; wegen Achsensymmetrie: A = 2 · ∫₀^${a} (−3x² + ${3 * a * a}) dx!`,
        `Stammfunktion D(x) = −x³ + ${3 * a * a}x ⇒ A = 2 · (−${a * a * a} + ${3 * a * a * a}) = 2 · ${2 * a * a * a} = ${area} FE.`
      );
    }
    // Bestandsrekonstruktion mit Anfangsbestand!
    const b0 = pick(rng, [100, 150, 200, 250]);
    const tEnd = pick(rng, [2, 4, 6]);
    const mRate = pick(rng, [4, 6, 10]); // f(t) = mRate*t - 8 (Zu- und Abfluss!)
    // ∫_0^tEnd (mRate*t - 8) dt = [0.5*mRate*t^2 - 8t]_0^tEnd
    const deltaB = 0.5 * mRate * tEnd * tEnd - 8 * tEnd;
    const bEnd = b0 + deltaB;
    return makeQ(
      `Bestandsrekonstruktion (${idx}): Zu Beginn (t = 0) befinden sich B(0) = ${b0} Liter Wasser in einem Tank. Die momentane Änderungsrate (in l/min) lautet f(t) = ${mRate}t − 8. Wie viele Liter B(${tEnd}) sind zum Zeitpunkt t = ${tEnd} min im Tank?`,
      `${bEnd} Liter`,
      [`${deltaB} Liter (Anfangsbestand B(0) = ${b0} l vergessen!)`, `${b0 + mRate * tEnd - 8} Liter (f(${tEnd}) eingesetzt statt integriert!)`, `${b0 + Math.abs(deltaB) + 16} Liter`],
      `B(${tEnd}) = B(0) + ∫₀^${tEnd} (${mRate}t − 8) dt = ${b0} + [${mRate / 2}t² − 8t]₀^${tEnd}!`,
      `Nettoänderung ∫₀^${tEnd} f(t) dt = ${0.5 * mRate * tEnd * tEnd} − ${8 * tEnd} = ${deltaB} l  ⇒  Gesamtbestand B(${tEnd}) = ${b0} + (${deltaB}) = ${bEnd} Liter.`
    );
  }
];

// ---------------- WELT 11.4: WAHRSCHEINLICHKEITSRECHNUNG (Q2) ----------------
const MA_11_4_STATICS = [
  makeQ('Worin unterscheiden sich „stochastisch unabhängige Ereignisse“ (P(A ∩ B) = P(A)·P(B)) und „unvereinbare (disjunkte) Ereignisse“ (P(A ∩ B) = 0) – ein häufiger Verwechslungspunkt?',
    'Unabhängig heißt: Das Eintreten von A verändert die Chance für B NICHT (P_A(B) = P(B), z. B. 1. Wurf 6 und 2. Wurf 6); unvereinbar heißt: A und B schließen einander komplett aus (für P(A), P(B) > 0 sind unvereinbare Ereignisse sogar maximal ABHÄNGIG, denn tritt A ein, ist P_A(B) = 0 ≠ P(B)!)!',
    ['Zwei Ereignisse mit P(A) > 0 und P(B) > 0, die nicht gleichzeitig eintreten können (P(A ∩ B) = 0), sind immer stochastisch unabhängig',
     'Für beliebige Ereignisse gilt immer der Additionssatz P(A ∪ B) = P(A) + P(B) ohne Abzug von P(A ∩ B)',
     'Beim Ziehen ohne Zurücklegen aus einer kleinen Urne sind erster und zweiter Zug stochastisch unabhängig'],
    'Allgemeiner Additionssatz: P(A ∪ B) = P(A) + P(B) − P(A ∩ B); Multiplikationssatz für UNABHÄNGIGE Ereignisse: P(A ∩ B) = P(A) · P(B)!',
    'Stochastische Unabhängigkeit prüft man in der Vierfeldertafel über den Produkt-Test: Stimmt das Innenfeld P(A ∩ B) exakt mit dem Produkt der beiden Randsummen P(A) · P(B) überein?'),
  makeQ('Was versteht man unter einem „fairen Glücksspiel“ für eine diskrete Zufallsgröße X (Reingewinn = Auszahlung − Einsatz) – und welche Voraussetzungen braucht eine „Bernoulli-Kette“?',
    'Ein Spiel heißt fair, wenn der Erwartungswert des Reingewinns E(X) = ∑ x_i · P(X = x_i) = 0 € beträgt (bzw. Erwartungswert der Auszahlung = Einsatz); eine Bernoulli-Kette der Länge n hat nur 2 Ausgänge (Treffer/Niete) und in allen n unabhängigen Stufen KONSTANTE Trefferwahrscheinlichkeit p!',
    ['Ein Spiel ist genau dann fair, wenn Gewinn und Verlust gleich wahrscheinlich (je 50 %) sind, egal wie hoch die ausgezahlten Beträge sind',
     'In der Formel von Bernoulli P(X = k) = (n über k) · pᵏ · (1 − p)^(n−k) darf man den Vorfaktor (n über k) weglassen, weil es immer nur einen Pfad gibt',
     'Ziehen von 5 Losen OHNE Zurücklegen aus einer Schachtel mit nur 10 Losen ist eine exakte Bernoulli-Kette'],
    'Woher stammt jedes einzelne Stück der Bernoulli-Formel P(X = k) = (n über k) · pᵏ · (1−p)^(n−k)? Ein einzelner Pfad mit k Treffern und (n−k) Nieten hat die Wahrscheinlichkeit pᵏ·(1−p)^(n−k), und es gibt genau (n über k) solche Pfade!',
    'Bernoulli-Experimente mit festem p liefern die Binomialverteilung B(n; p) mit μ = n · p und σ = √(n · p · (1 − p)).')
];

const MA_11_4_GENS = [
  (rng, idx) => {
    const mode = idx % 3;
    if (mode === 0) {
      // Fairer Einsatz eines Glücksspiels über E(X) = 0 berechnen!
      const p1Num = 1, p2Num = 2, den = pick(rng, [5, 8, 10]); // Rest ist Niete (0 € Auszahlung)
      const pay1 = den * ((idx % 4) + 2); // durch den glatt teilbar!
      const pay2 = (den / gcd(2, den)) * 2;
      const fairStake = (p1Num * pay1 + p2Num * pay2) / den;
      return makeQ(
        `Faires Spiel & Erwartungswert (${idx}): Bei einem Glücksrad gewinnt man mit Wahrscheinlichkeit 1/${den} genau ${pay1} € Auszahlung, mit Wahrscheinlichkeit 2/${den} genau ${pay2} € Auszahlung und sonst 0 €. Welcher Einsatz E pro Spiel macht das Spiel langfristig FAIR?`,
        `Einsatz = ${fmtDE(fairStake, 2)} €`,
        [`Einsatz = ${fmtDE((pay1 + pay2 + 0) / 3, 2)} € (einfacher Durchschnitt der Beträge ohne Wahrscheinlichkeiten!)`, `Einsatz = ${fmtDE(fairStake * 2, 2)} €`, `Einsatz = ${pay2} €`],
        `Erwartete Auszahlung μ = ${pay1} € · (1/${den}) + ${pay2} € · (2/${den}) + 0 € · (${den - 3}/${den}) – für ein faires Spiel muss Einsatz = erwartete Auszahlung gelten!`,
        `E(Auszahlung) = (${pay1} + ${2 * pay2}) / ${den} € = ${fmtDE(fairStake, 2)} € ⇒ bei ${fmtDE(fairStake, 2)} € Einsatz ist der erwartete Reingewinn exakt 0 €.`
      );
    }
    if (mode === 1) {
      // Unabhängigkeitstest in einer Vierfeldertafel!
      const pA = pick(rng, [0.4, 0.5, 0.6]);
      const pB = pick(rng, [0.25, 0.3, 0.5]);
      const indepVal = Number((pA * pB).toFixed(3));
      return makeQ(
        `Stochastische Unabhängigkeit prüfen (${idx}): Für zwei Ereignisse A und B gilt P(A) = ${fmtDE(pA)} und P(B) = ${fmtDE(pB)}. Welchen Wert muss P(A ∩ B) annehmen, damit A und B stochastisch UNABHÄNGIG sind?`,
        `P(A ∩ B) = ${fmtDE(indepVal, 3)}`,
        [`P(A ∩ B) = 0 (das bedeutet unvereinbar, nicht unabhängig!)`, `P(A ∩ B) = ${fmtDE(Math.min(1, pA + pB), 2)}`, `P(A ∩ B) = ${fmtDE(pA / (pA + pB), 2)}`],
        `Kriterium für stochastische Unabhängigkeit: P(A ∩ B) = P(A) · P(B)!`,
        `Genau für P(A ∩ B) = ${fmtDE(pA)} · ${fmtDE(pB)} = ${fmtDE(indepVal, 3)} sind A und B stochastisch unabhängig.`
      );
    }
    // Exakte Bernoulli-Formel für kleine n im Kopf (z.B. n=4, k=2, p=0,5 oder n=3, k=2, p=1/3)
    const bernCases = [
      { n: 4, k: 2, pStr: '1/2', ans: '6/16 = 3/8 (37,5 %)', w1: '1/16 (Faktor (4 über 2) = 6 vergessen!)', w2: '1/2 (50 %)', w3: '4/16 = 1/4' },
      { n: 3, k: 2, pStr: '1/3', ans: '3 · (1/3)² · (2/3) = 6/27 = 2/9', w1: '(1/3)² · (2/3) = 2/27 (3 Pfade vergessen!)', w2: '1/9', w3: '2/3' },
      { n: 4, k: 1, pStr: '1/4', ans: '4 · (1/4)¹ · (3/4)³ = 108/256 = 27/64', w1: '27/256 (Vorfaktor (4 über 1) = 4 vergessen!)', w2: '1/4 (25 %)', w3: '1/64' },
      { n: 5, k: 0, pStr: '1/2', ans: '1 · (1/2)⁰ · (1/2)⁵ = 1/32', w1: '0 (weil k = 0 Treffer ist!)', w2: '5/32', w3: '1/10' },
      { n: 3, k: 1, pStr: '0,2 (1/5)', ans: '3 · 0,2 · 0,8² = 0,384 (38,4 %)', w1: '0,2 · 0,8² = 0,128 (Vorfaktor 3 vergessen!)', w2: '0,600 (60 %)', w3: '0,096' }
    ];
    const bc = bernCases[idx % bernCases.length];
    return makeQ(
      `Formel von Bernoulli (${idx}): In einer Bernoulli-Kette der Länge n = ${bc.n} mit Trefferwahrscheinlichkeit p = ${bc.pStr} sei X die Trefferanzahl. Wie groß ist P(X = ${bc.k})?`,
      bc.ans, [bc.w1, bc.w2, bc.w3],
      `Nutze P(X = ${bc.k}) = (${bc.n} über ${bc.k}) · p^${bc.k} · (1 − p)^${bc.n - bc.k}!`,
      `Mit (${bc.n} über ${bc.k}) Pfaden ergibt die Formel von Bernoulli P(X = ${bc.k}) = ${bc.ans}.`
    );
  }
];

/* ============================================================================
   MATHEMATIK KLASSE 12 – OBERSTUFE Q3 & Q4 (ma_12_1 bis ma_12_4)
   ============================================================================ */

// ---------------- WELT 12.1: VEKTOREN & GERADEN IM RAUM (Q3) ----------------
const MA_12_1_STATICS = [
  makeQ('Wie berechnet man im ℝ³ aus zwei Punkten A und B den Verbindungsvektor AB⃗ sowie den Mittelpunkt M_AB – und welche vier gegenseitigen Lagen können zwei Geraden g und h im Raum einnehmen?',
    'AB⃗ = b⃗ − a⃗ („Spitze minus Fuß“!) und Mittelpunkt m⃗ = ½ · (a⃗ + b⃗); Lage zweier Geraden im Raum: 1. Richtungsvektoren kollinear (u⃗ = k·v⃗) → echt PARALLEL oder IDENTISCH (Punktprobe!) • 2. Nicht kollinear → SCHNEIDEND (LGS hat Lösung) oder WINDSCHIEF (kein Schnittpunkt & nicht parallel, gibt es erst im 3D-Raum!)!',
    ['Der Verbindungsvektor von A nach B berechnet sich als „Fuß minus Spitze“ a⃗ − b⃗ und der Mittelpunkt als ½ · (b⃗ − a⃗)',
     'Zwei Geraden im dreidimensionalen Raum, die nicht parallel sind, müssen sich immer in einem Punkt schneiden (windschiefe Geraden vergessen!)',
     'Verwendet man in beiden Geradengleichungen g: x⃗ = p⃗ + r·u⃗ und h: x⃗ = q⃗ + r·v⃗ beim Gleichsetzen denselben Parameterbuchstaben r, findet man immer alle Schnittpunkte'],
    'Tödlichster Rechenfehler beim Geradenschnitt: NIEMALS denselben Parameterbuchstaben auf beiden Seiten gleichsetzen – immer zwei verschiedene Parameter r und s verwenden (p⃗ + r·u⃗ = q⃗ + s·v⃗)!',
    'Im ℝ³ kommt neben identisch, echt parallel und schneidend die Lage „windschief“ hinzu; beim Schnittwinkel zweier Geraden (0° ≤ φ ≤ 90°) setzt man Betragsstriche ums Skalarprodukt: cos(φ) = |u⃗ · v⃗| / (|u⃗| · |v⃗|).'),
  makeQ('Woran erkennt man die „Spurpunkte“ (Durchstoßpunkte mit den drei Koordinatenebenen) einer Geraden im ℝ³?',
    'Schnittpunkt mit der x₁x₂-Ebene (Boden): x₃ = 0 setzen • Schnittpunkt mit der x₁x₃-Ebene: x₂ = 0 setzen • Schnittpunkt mit der x₂x₃-Ebene: x₁ = 0 setzen (Parameter r ausrechnen und in g einsetzen)!',
    ['Beim Spurpunkt in der x₁x₂-Ebene müssen x₁ = 0 und x₂ = 0 gleichzeitig null sein (nein: das ist die x₃-Achse, nicht die x₁x₂-Ebene!)',
     'Jede Gerade im Raum schneidet garantiert alle drei Koordinatenebenen (Gegenbeispiel: Parallele zu einer Koordinatenebene!)',
     'Der Stützvektor einer Geraden ist automatisch immer ihr Spurpunkt'],
    'Eselsbrücke: Genau die Koordinate, die im Namen der Koordinatenebene FEHLT, ist dort überall gleich 0 (in der x-y-Ebene ist die Höhe z = 0)!',
    'Nullsetzen der jeweils fehlenden Koordinate liefert den Parameterwert r des entsprechenden Spurpunkts.')
];

const MA_12_1_GENS = [
  (rng, idx) => {
    const mode = idx % 3;
    if (mode === 0) {
      // Mittelpunkt M_AB + Vektor AB ("Spitze minus Fuß")
      const ax = (idx % 5) * 2, ay = -((idx % 4) * 2), az = 2;
      const bx = ax + ((idx % 4) + 1) * 2;
      const by = ay + (((idx + 1) % 5) + 1) * 2;
      const bz = az - ((idx % 3) + 1) * 2;
      const mx = (ax + bx) / 2, my = (ay + by) / 2, mz = (az + bz) / 2;
      const vx = bx - ax, vy = by - ay, vz = bz - az;
      return makeQ(
        `Verbindungsvektor & Mittelpunkt im ℝ³ (${idx}): Gegeben sind A(${ax} | ${ay} | ${az}) und B(${bx} | ${by} | ${bz}). Bestimme den Vektor AB⃗ und den Streckenmittelpunkt M!`,
        `AB⃗ = (${vx} | ${vy} | ${vz}) und M(${mx} | ${my} | ${mz})`,
        [`AB⃗ = (${-vx} | ${-vy} | ${-vz}) (Fuß minus Spitze gerechnet!) und M(${mx} | ${my} | ${mz})`, `AB⃗ = (${vx} | ${vy} | ${vz}) und M(${vx / 2} | ${vy / 2} | ${vz / 2}) (halben Richtungsvektor statt ½(a⃗+b⃗) als M genommen!)`, `AB⃗ = (${ax + bx} | ${ay + by} | ${az + bz}) und M(${vx} | ${vy} | ${vz})`],
        `AB⃗ = b⃗ − a⃗ (Spitze minus Fuß) und Mittelpunkt M = ((a₁+b₁)/2 | (a₂+b₂)/2 | (a₃+b₃)/2)!`,
        `AB⃗ = (${bx}−${ax} | ${by}−(${ay}) | ${bz}−${az}) = (${vx} | ${vy} | ${vz}) und M(${mx} | ${my} | ${mz}).`
      );
    }
    if (mode === 1) {
      // Spurpunkt einer Geraden mit der x-y-Ebene (z = 0)
      const rHit = ((idx % 5) + 1) * (idx % 2 === 0 ? 1 : -1);
      const uz = pick(rng, [1, 2, -2, 3]);
      const pz = -rHit * uz; // sodass pz + rHit * uz = 0!
      const px = (idx % 6) + 1, py = (idx % 5) - 2;
      const ux = 2, uy = -1;
      const sx = px + rHit * ux, sy = py + rHit * uy;
      return makeQ(
        `Spurpunkt mit der xy-Ebene (${idx}): Wo durchstößt die Gerade g: x⃗ = (${px} | ${py} | ${pz}) + r · (${ux} | ${uy} | ${uz}) die x-y-Koordinatenebene (Bodenebene z = 0)?`,
        `S_xy(${sx} | ${sy} | 0) (für r = ${rHit})`,
        [`S_xy(0 | 0 | ${pz}) (x = y = 0 statt z = 0 gesetzt!)`, `S_xy(${px - rHit * ux} | ${py - rHit * uy} | 0) (Vorzeichen von r verdreht!)`, `S_xy(${px} | ${py} | 0)`],
        `In der xy-Ebene gilt z = 0 → löse die 3. Zeile ${pz} + r · (${uz}) = 0 ⇒ r = ${rHit} und setze r = ${rHit} in x und y ein!`,
        `z = ${pz} + r·(${uz}) = 0 liefert r = ${rHit} ⇒ S_xy(${px} + (${rHit})·${ux} | ${py} + (${rHit})·(${uy}) | 0) = S_xy(${sx} | ${sy} | 0).`
      );
    }
    // Lagebeziehung zweier Geraden bestimmen!
    const cases = [
      { q: 'g: x⃗ = (1|2|3) + r·(2|−1|4) und h: x⃗ = (5|0|11) + s·(−4|2|−8). Welche Lage haben g und h zueinander?', ans: 'Identisch! (−4|2|−8) = −2·(2|−1|4) ist kollinear UND der Punkt (5|0|11) liegt für r = 2 auf g!', w1: 'Echt parallel ohne gemeinsame Punkte (Punktprobe vergessen!)', w2: 'Schneidend in genau einem Punkt', w3: 'Windschief zueinander' },
      { q: 'g: x⃗ = (1|0|2) + r·(1|2|−1) und h: x⃗ = (2|2|5) + s·(2|4|−2). Welche Lage haben g und h zueinander?', ans: 'Echt parallel! Richtungsvektoren sind kollinear (·2), aber (2|2|5) liegt NICHT auf g (r = 1 liefert (2|2|1) ≠ (2|2|5))!', w1: 'Identisch, weil die Richtungsvektoren Vielfache sind', w2: 'Windschief zueinander', w3: 'Orthogonal schneidend' },
      { q: 'g: x⃗ = (0|0|0) + r·(1|0|0) (x-Achse) und h: x⃗ = (0|0|3) + s·(0|1|0) (Parallele zur y-Achse in Höhe z = 3). Welche Lage haben g und h?', ans: 'Windschief! Nicht kollinear ((1|0|0) ∦ (0|1|0)), aber wegen z = 0 ≠ 3 existiert kein Schnittpunkt (stehen trotzdem im Winkel 90° richtungsorientiert)!', w1: 'Schneidend im Punkt (0 | 0 | 3)', w2: 'Echt parallel zueinander', w3: 'Identisch' },
      { q: 'Welchen Schnittwinkel φ schließen die beiden Geraden mit den Richtungsvektoren u⃗ = (1 | 1 | 0) und v⃗ = (1 | 0 | 1) ein?', ans: 'φ = 60° (denn cos φ = |1+0+0| / (√2 · √2) = 1/2 = 0,5!)', w1: 'φ = 90° (Skalarprodukt ist 1 ≠ 0!)', w2: 'φ = 45°', w3: 'φ = 30°' }
    ];
    const lc = cases[idx % cases.length];
    return makeQ(`Lagebeziehung & Winkel im Raum (${idx}): ${lc.q}`, lc.ans, [lc.w1, lc.w2, lc.w3], 'Schema: 1. Richtungsvektoren auf Kollinearität prüfen! Falls ja → Punktprobe (identisch vs. echt parallel). Falls nein → Gleichsetzen (schneidend vs. windschief)!', lc.ans);
  }
];

// ---------------- WELT 12.2: EBENEN, LAGE & ABSTÄNDE (Q3) ----------------
const MA_12_2_STATICS = [
  makeQ('Wie gelangt man von einer Ebene in Parameterform E: x⃗ = p⃗ + r·u⃗ + s·v⃗ zu ihrer Koordinatenform E: n₁x + n₂y + n₃z = d – und woran erkennt man, wie eine Gerade g: x⃗ = q⃗ + t·w⃗ relativ zu E liegt?',
    'Man bestimmt einen Normalenvektor n⃗ ⊥ u⃗ und n⃗ ⊥ v⃗ (per Kreuzprodukt n⃗ = u⃗ × v⃗ oder Skalarprodukt-LGS) und berechnet d = n⃗ · p⃗; setzt man g in E ein, liefert genau 1 Lösung t einen DURCHSTOSSPUNKT, 0·t = 5 (Widerspruch) g ∥ E echt parallel, und 0·t = 0 (wahre Aussage) g liegt komplett IN E!',
    ['Zwei Vektoren u⃗ und v⃗ spannen auch dann eine eindeutige Ebene auf, wenn u⃗ = 3 · v⃗ kollinear ist (nein: dann entsteht nur eine Gerade!)',
     'Ist eine Gerade g parallel zu einer Ebene E, steht ihr Richtungsvektor w⃗ parallel zum Normalenvektor n⃗ (Falle: g ∥ E bedeutet w⃗ ⊥ n⃗, also w⃗ · n⃗ = 0! Und g ⊥ E bedeutet w⃗ ∥ n⃗!)',
     'Zwei nicht-parallele Ebenen im ℝ³ schneiden sich genau in einem einzelnen Punkt (nein: in einer ganzen SCHNITTGERADEN!)'],
    'Wichtigste Vorstellungs-Umkehr bei Ebenen (weil n⃗ SENKRECHT auf E steht!): Gerade PARALLEL zu E ⇔ w⃗ ⊥ n⃗ (w⃗·n⃗ = 0)! Gerade SENKRECHT auf E ⇔ w⃗ kollinear zu n⃗! Zwei Ebenen SENKRECHT ⇔ n⃗₁ · n⃗₂ = 0!',
    'Die Koordinatenform macht Punktproben, Durchstoßpunkte und Abstände (Lotgerade l: x⃗ = q⃗ + t·n⃗ bzw. Hesse’sche Normalenform d(Q,E) = |n₁q₁+n₂q₂+n₃q₃ − d| / |n⃗|) extrem schnell.'),
  makeQ('Was zeichnet besondere Lagen einer Ebene E: ax + by + cz = d im Koordinatensystem aus, wenn ein Koeffizient (z. B. c = 0) oder die rechte Seite (d = 0) gleich null ist?',
    'Ist d = 0, geht die Ebene durch den Koordinatenursprung O(0|0|0); fehlt eine Variable (z. B. 2x + 3y = 6, also 0·z), hat sie KEINEN z-Achsen-Spurpunkt und verläuft PARALLEL zur fehlenden Achse (hier parallel zur z-Achse)!',
    ['Die Gleichung z = 4 im ℝ³ beschreibt nur einen einzelnen Punkt auf der z-Achse statt einer horizontalen Ebene in Höhe 4 parallel zur xy-Ebene',
     'Fehlt die Variable z in der Ebenengleichung, liegt die Ebene vollständig in der xy-Ebene',
     'Jede Ebene im Raum besitzt immer genau drei Spurpunkte mit den Koordinatenachsen'],
    'Merke: Welche Variable in ax + by + cz = d fehlt (Koeffizient 0), zu genau dieser Koordinatenachse verläuft die Ebene parallel (bzw. enthält sie für d = 0)!',
    'x = 0 ist die yz-Ebene, y = 0 die xz-Ebene und z = 0 die xy-Ebene.')
];

const MA_12_2_GENS = [
  (rng, idx) => {
    const mode = idx % 3;
    if (mode === 0) {
      // Abstand Punkt - Ebene (per Lotgerade / Hesse-Formel mit ganzzahligem |n| = 3, 5, 7 oder 9!)
      const normals = [
        [2, 1, 2, 3],   // |n| = 3
        [2, -2, 1, 3],  // |n| = 3
        [3, 4, 0, 5],   // |n| = 5
        [2, 3, 6, 7],   // |n| = 7
        [1, 4, 8, 9]    // |n| = 9
      ];
      const [n1, n2, n3, lenN] = normals[idx % normals.length];
      // Punkt auf E: P(1 | 2 | 1) -> dE = n1 + 2*n2 + n3
      const dE = n1 * 1 + n2 * 2 + n3 * 1;
      // Gesuchter Punkt Q liegt um tSteps * n von P entfernt -> Abstand ist exakt |tSteps| * lenN!
      const tSteps = ((idx % 3) + 1) * (idx % 2 === 0 ? 1 : -1);
      const qx = 1 + tSteps * n1, qy = 2 + tSteps * n2, qz = 1 + tSteps * n3;
      const dist = Math.abs(tSteps) * lenN;
      const n2Str = n2 >= 0 ? `+ ${n2 === 1 ? '' : n2}y` : `− ${Math.abs(n2) === 1 ? '' : Math.abs(n2)}y`;
      const n3Str = n3 === 0 ? '' : ` + ${n3 === 1 ? '' : n3}z`;
      return makeQ(
        `Abstand Punkt–Ebene (${idx}): Berechne den senkrechten Abstand d(Q ; E) des Punktes Q(${qx} | ${qy} | ${qz}) von der Ebene E: ${n1}x ${n2Str}${n3Str} = ${dE}!`,
        `d(Q ; E) = ${dist} LE`,
        [`d(Q ; E) = ${dist * lenN} LE (durch |n⃗| = ${lenN} zu teilen vergessen!)`, `d(Q ; E) = ${fmtDE(dist / lenN, 2)} LE (das ist nur der Lotgeraden-Parameter |t|, noch nicht |t|·|n⃗|!)`, `d(Q ; E) = 0 LE`],
        `Hesse-Formel (oder Lotgerade l: x⃗ = q⃗ + t·n⃗ in E einsetzen): d = |${n1}·(${qx}) + (${n2})·(${qy}) + ${n3}·(${qz}) − (${dE})| / √(${n1}² + (${n2})² + ${n3}²) mit |n⃗| = ${lenN}!`,
        `Zählerbetrag = |${tSteps * lenN * lenN}| = ${Math.abs(tSteps) * lenN * lenN}, geteilt durch |n⃗| = ${lenN} liefert exakt d(Q ; E) = ${dist} LE.`
      );
    }
    if (mode === 1) {
      // Durchstoßpunkt Gerade - Ebene!
      const tHit = (idx % 5) - 2; // -2..2
      // Ebene E: 2x + y - z = d
      const px = 1, py = 2, pz = 0;
      const wx = 2, wy = 1, wz = -1; // 2*2 + 1*1 - (-1) = 6 != 0 (schneidet garantiert!)
      const sx = px + tHit * wx, sy = py + tHit * wy, sz = pz + tHit * wz;
      const dVal = 2 * sx + sy - sz;
      return makeQ(
        `Durchstoßpunkt Gerade–Ebene (${idx}): Bestimme den Schnittpunkt S der Geraden g: x⃗ = (${px} | ${py} | ${pz}) + t · (${wx} | ${wy} | ${wz}) mit der Ebene E: 2x + y − z = ${dVal}!`,
        `S(${sx} | ${sy} | ${sz})`,
        [`S(${wx} | ${wy} | ${wz})`, `S(${px - tHit * wx} | ${py - tHit * wy} | ${pz - tHit * wz})`, `g verläuft echt parallel zu E ohne Schnittpunkt`],
        `Setze x = ${px}+2t, y = ${py}+t, z = ${wz}t in E ein: 2(${px}+2t) + (${py}+t) − (${wz}t) = ${dVal} ⇒ 4 + 6t = ${dVal} ⇒ t = ${tHit}!`,
        `Einsetzen liefert 4 + 6t = ${dVal} ⇒ t = ${tHit}; in g eingesetzt ergibt sich der Durchstoßpunkt S(${sx} | ${sy} | ${sz}).`
      );
    }
    // Vektorprodukt (Kreuzprodukt) n = u x v für Normalenvektor
    const ux = 1, uy = (idx % 4) + 1, uz = 0;
    const vx = 0, vy = 2, vz = (idx % 3) + 1;
    // u x v = (uy*vz - 0 | 0 - 1*vz | 1*2 - uy*0) = (uy*vz | -vz | 2)
    const nx = uy * vz, ny = -vz, nz = 2;
    return makeQ(
      `Normalenvektor per Kreuzprodukt (${idx}): Eine Ebene hat die beiden Spannvektoren u⃗ = (${ux} | ${uy} | ${uz}) und v⃗ = (${vx} | ${vy} | ${vz}). Welcher Vektor n⃗ steht auf BEIDEN Spannvektoren senkrecht (n⃗ = u⃗ × v⃗)?`,
      `n⃗ = (${nx} | ${ny} | ${nz})`,
      [`n⃗ = (${nx} | ${-ny} | ${nz}) (Vorzeichen der mittleren Koordinate verdreht!)`, `n⃗ = (${ux + vx} | ${uy + vy} | ${uz + vz})`, `n⃗ = (0 | ${2 * uy} | 0)`],
      `Schnellster Test im Multiple-Choice: Prüfe mit dem Skalarprodukt n⃗ · u⃗ = 0 UND n⃗ · v⃗ = 0 nach!`,
      `u⃗ × v⃗ = (${uy}·${vz} − 0 | 0 − 1·${vz} | 1·2 − ${uy}·0) = (${nx} | ${ny} | ${nz}); Probe: ${nx} + ${uy}·(${ny}) = 0 ✓ und 2·(${ny}) + ${vz}·2 = 0 ✓.`
    );
  }
];

// ---------------- WELT 12.3: BEURTEILENDE STATISTIK (Q4) ----------------
const MA_12_3_STATICS = [
  makeQ('Wie übersetzt man Intervall-Wahrscheinlichkeiten einer diskreten Binomialverteilung X ~ B(n; p) fehlerfrei in die kumulierte Verteilungsfunktion F(k) = P(X ≤ k) (Taschenrechner/Tabelle)?',
    '1. P(X < k) = P(X ≤ k − 1) • 2. P(X ≥ k) = 1 − P(X ≤ k − 1) (NICHT 1 − P(X ≤ k)!) • 3. P(X > k) = 1 − P(X ≤ k) • 4. P(a ≤ X ≤ b) = P(X ≤ b) − P(X ≤ a − 1)!',
    ['Für „mindestens k Treffer“ gilt P(X ≥ k) = 1 − P(X ≤ k) (damit würde man P(X = k) versehentlich mit abziehen!)',
     'Bei einer stetigen Normalverteilung (Gauß-Glockenkurve) hat ein einzelner exakter Punktwert P(X = μ) eine Wahrscheinlichkeit von 50 % (nein: bei stetigen Verteilungen ist die Fläche über einem Einzelpunkt 0!)',
     'Die Laplace-Bedingung σ > 3 für die Anwendbarkeit der Sigma-Regeln ist für n = 10 und p = 0,1 erfüllt'],
    'Aufpassen an den Rändern einer diskreten Zufallsgröße: Willst du ab k aufwärts behalten (X ≥ k), darfst du nur alles BIS EINSCHLIESSLICH (k − 1) abziehen → 1 − P(X ≤ k − 1)!',
    'Exakte Beachtung von ≤ vs. < entscheidet bei kumulierter Binomialverteilung und bei der Bestimmung des Ablehnungsbereichs im Hypothesentest über richtige Grenzen.'),
  makeQ('Wie ist ein einseitiger „Signifikanztest (Hypothesentest)“ zum Signifikanzniveau α (z. B. α = 5 %) aufgebaut – und wie hängen Fehler 1. Art und Fehler 2. Art zusammen?',
    'Man stellt Nullhypothese H₀ (mit p₀) und Gegenhypothese H₁ auf; der Ablehnungsbereich K liegt auf der Seite von H₁ und wird so bestimmt, dass unter H₀ gilt: P_{p₀}(X ∈ K) ≤ α (maximales Risiko für Fehler 1. Art = H₀ irrtümlich verwerfen); verkleinert man α (engerer Ablehnungsbereich), WÄCHST bei festem n das Risiko β für den Fehler 2. Art (falsches H₀ nicht erkennen)!',
    ['Wenn das Stichprobenergebnis im Annahmebereich von H₀ landet, ist mathematisch zu 100 % bewiesen, dass H₀ wahr ist',
     'Verkleinert man bei festem Stichprobenumfang n das Signifikanzniveau von 5 % auf 1 %, sinken gleichzeitig Fehler 1. Art UND Fehler 2. Art',
     'Bei einem linksseitigen Test (H₁: p < p₀) lautet der Ablehnungsbereich K = {g ; g+1 ; ... ; n} am oberen rechten Rand'],
    'Wohin zeigt das Ungleichheitszeichen der Gegenhypothese H₁? H₁: p > p₀ → RECHTSSEITIGER Test (K = {g, ..., n} oben); H₁: p < p₀ → LINKSSEITIGER Test (K = {0, ..., g} unten)! Nur größerer Stichprobenumfang n senkt beide Fehler zugleich!',
    'Ein Hypothesentest schützt H₀ durch die Schranke α vor vorschneller Ablehnung; den Fehler 2. Art β berechnet man stets mit einem konkreten wahren Alternativwert p₁ aus H₁ für den ANNAHMEBEREICH Ā.')
];

const MA_12_3_GENS = [
  (rng, idx) => {
    const mode = idx % 3;
    if (mode === 0) {
      // Übersetzung in kumulierte Binomialverteilung F(k) = P(X <= k)
      const n = pick(rng, [50, 80, 100]);
      const a = (idx % 12) + 15;
      const b = a + (idx % 8) + 5;
      const variant = Math.floor(idx / 3) % 3;
      if (variant === 0) {
        return makeQ(
          `Kumulierte Binomialverteilung (${idx}): Für X ~ B(${n}; p) soll die Wahrscheinlichkeit für „mindestens ${a} Treffer“ P(X ≥ ${a}) mithilfe der kumulierten Verteilungsfunktion F(k) = P(X ≤ k) ausgedrückt werden. Welcher Term ist exakt?`,
          `1 − F(${a - 1})  (= 1 − P(X ≤ ${a - 1}))`,
          [`1 − F(${a})  (zieht den Trefferfall X = ${a} fälschlich mit ab!)`, `F(${n}) − F(${a})`, `1 − F(${a + 1})`],
          `Gegenereignis zu „X ≥ ${a}“ ist „höchstens ${a - 1} Treffer“ (X ≤ ${a - 1})!`,
          `P(X ≥ ${a}) = 1 − P(X ≤ ${a - 1}) = 1 − F(${a - 1}).`
        );
      }
      if (variant === 1) {
        return makeQ(
          `Intervall bei Binomialverteilung (${idx}): Welcher Ausdruck mit F(k) = P(X ≤ k) berechnet für X ~ B(${n}; p) exakt P(${a} ≤ X ≤ ${b}) („von mindestens ${a} bis höchstens ${b} Treffer“)?`,
          `F(${b}) − F(${a - 1})`,
          [`F(${b}) − F(${a}) (Trefferzahl X = ${a} fälschlich mit abgezogen!)`, `F(${b - 1}) − F(${a - 1})`, `1 − F(${b}) + F(${a})`],
          `Von allen Fällen bis ${b} (F(${b})) müssen nur diejenigen UNTERHALB von ${a} (also bis ${a - 1}!) abgezogen werden!`,
          `P(${a} ≤ X ≤ ${b}) = P(X ≤ ${b}) − P(X ≤ ${a - 1}) = F(${b}) − F(${a - 1}).`
        );
      }
      return makeQ(
        `Strikte Ungleichung (${idx}): Wie schreibt man „weniger als ${a} und mehr als ${b}“? Nein – wie schreibt man P(X > ${a}) („echt mehr als ${a} Treffer“) mit F(k) = P(X ≤ k)?`,
        `1 − F(${a})`,
        [`1 − F(${a - 1}) (das wäre X ≥ ${a}!)`, `1 − F(${a + 1})`, `F(${a})`],
        `„Echt mehr als ${a}“ beginnt erst bei ${a + 1} → Gegenereignis ist X ≤ ${a}!`,
        `P(X > ${a}) = P(X ≥ ${a + 1}) = 1 − P(X ≤ ${a}) = 1 − F(${a}).`
      );
    }
    if (mode === 1) {
      // 2-Sigma- / 95%-Prognoseintervall (gerundet mit 1,96*sigma bzw. 2*sigma)
      const sets = [
        { n: 100, p: 0.5,  mu: 50,  sig: 5 },    // 50 ± 1,96*5 = [40,2 ; 59,8] -> ganzzahlig [41 ; 59] (oder 2σ: [40 ; 60])
        { n: 400, p: 0.5,  mu: 200, sig: 10 },   // 200 ± 19,6 -> [180,4 ; 219,6]
        { n: 100, p: 0.2,  mu: 20,  sig: 4 },    // 20 ± 7,84 -> [12,16 ; 27,84]
        { n: 225, p: 0.2,  mu: 45,  sig: 6 },    // 45 ± 11,76 -> [33,24 ; 56,76]
        { n: 900, p: 0.1,  mu: 90,  sig: 9 },    // 90 ± 17,64 -> [72,36 ; 107,64]
        { n: 625, p: 0.2,  mu: 125, sig: 10 }    // 125 ± 19,6
      ];
      const s = sets[idx % sets.length];
      const low95 = fmtDE(s.mu - 1.96 * s.sig, 2);
      const high95 = fmtDE(s.mu + 1.96 * s.sig, 2);
      return makeQ(
        `95-%-Umgebung & Sigma-Regeln (${idx}): Für X ~ B(${s.n}; ${fmtDE(s.p)}) gilt σ = ${s.sig} > 3 (Laplace-Bedingung erfüllt!). Gib Erwartungswert μ sowie die Grenzen des theoretischen 95-%-Intervalls [μ − 1,96σ ; μ + 1,96σ] an!`,
        `μ = ${s.mu} und Intervall [${low95} ; ${high95}]`,
        [`μ = ${s.mu} und Intervall [${s.mu - s.sig} ; ${s.mu + s.sig}] (das ist nur das 68,3-%-Intervall μ ± 1σ!)`, `μ = ${s.mu} und Intervall [${fmtDE(s.mu - 1.96 * s.sig * s.sig)} ; ${fmtDE(s.mu + 1.96 * s.sig * s.sig)}] (Varianz σ² statt σ eingesetzt!)`, `μ = ${s.n * (1 - s.p)} und [${low95} ; ${high95}]`],
        `μ = ${s.n} · ${fmtDE(s.p)} = ${s.mu}, σ = √(${s.mu} · ${fmtDE(1 - s.p)}) = ${s.sig} → rechne ${s.mu} ± 1,96 · ${s.sig}!`,
        `95-%-Sigma-Regel: [${s.mu} − ${fmtDE(1.96 * s.sig, 2)} ; ${s.mu} + ${fmtDE(1.96 * s.sig, 2)}] = [${low95} ; ${high95}].`
      );
    }
    // Hypothesentest-Entscheidung & Fehlerarten im Kontext
    const testCases = [
      { q: 'Ein Hersteller behauptet, höchstens 10 % seiner Chips seien defekt (H₀: p ≤ 0,10). Die Qualitätskontrolle vermutet MEHR Ausschuss und testet H₁: p > 0,10 bei n = 100 auf α = 5 %. Aus der Tabelle liest man P(X ≤ 15) = 0,9601 und P(X ≤ 14) = 0,9274 ab. Wie lautet der Ablehnungsbereich K?', ans: 'Rechtsseitiger Test: K = {16 ; 17 ; ... ; 100} (denn P(X ≥ 16) = 1 − P(X ≤ 15) = 3,99 % ≤ 5 %, während P(X ≥ 15) = 7,26 % > 5 % wäre!)', w1: 'K = {15 ; 16 ; ... ; 100} (damit wäre α = 7,26 % > 5 % überschritten!)', w2: 'Linksseitiger Test: K = {0 ; 1 ; ... ; 5}', w3: 'K = {0 ; 1 ; ... ; 15}' },
      { q: 'Ein Saatguthersteller garantiert mindestens 80 % Keimfähigkeit (H₀: p ≥ 0,80). Ein Gärtner argwöhnt eine SCHLECHTERE Keimquote (H₁: p < 0,80) und prüft n = 50 Samen (α = 5 %). Es gilt P(X ≤ 34) = 0,0308 und P(X ≤ 35) = 0,0607. Wie lautet der Ablehnungsbereich K?', ans: 'Linksseitiger Test: K = {0 ; 1 ; ... ; 34} (denn P(X ≤ 34) = 3,08 % ≤ 5 %, aber P(X ≤ 35) = 6,07 % > 5 %!)', w1: 'K = {0 ; 1 ; ... ; 35} (überschreitet die 5-%-Schranke!)', w2: 'Rechtsseitiger Test: K = {35 ; ... ; 50}', w3: 'K = {34}' },
      { q: 'Beim obigen Saatgut-Test (H₀: p = 0,80, Annahmebereich Ā = {35 ; ... ; 50}, Ablehnungsbereich K = {0 ; ... ; 34}) hat eine gelieferte Charge in Wahrheit nur p₁ = 0,65 Keimkraft. Wie berechnet man das Risiko β für den Fehler 2. Art?', ans: 'β = P_{p = 0,65}(X ≥ 35) = 1 − P_{p = 0,65}(X ≤ 34) (Wahrscheinlichkeit, mit wahrem p₁ = 0,65 trotzdem im ANNAHMEBEREICH von H₀ zu landen!)', w1: 'β = P_{p = 0,80}(X ≤ 34) (das ist der Fehler 1. Art α!)', w2: 'β = 1 − α = 95 %', w3: 'β = P_{p = 0,65}(X ≤ 34) (das ist die Teststärke 1 − β, den Mangel zu entdecken!)' }
    ];
    const tc = testCases[idx % testCases.length];
    return makeQ(`Signifikanztest & Fehlerarten (${idx}): ${tc.q}`, tc.ans, [tc.w1, tc.w2, tc.w3], 'Prüfe zuerst die Richtung von H₁ (rechts vs. links), halte P_{p₀}(X ∈ K) strikt ≤ α ein und beachte: Fehler 2. Art = mit neuem p₁ im ANNAHMEBEREICH Ā landen!', tc.ans);
  }
];

// ---------------- WELT 12.4: ABITUR-SYNTHESE (Q4) ----------------
const MA_12_4_STATICS = [
  makeQ('Welche zwei grundverschiedenen Fragen bei einer Funktionenschar f_a(x) darf man im Abitur nicht verwechseln: 1. „Gemeinsame Punkte aller Scharkurven“ vs. 2. „Ortskurve der Extrempunkte“?',
    '1. Gemeinsame Punkte aller Kurven: Zwei verschiedene Parameterwerte gleichsetzen f_a(x) = f_b(x) mit a ≠ b! • 2. Ortskurve der Extrema E_a(x_E(a) | y_E(a)): x = x_E(a) nach dem Parameter a auflösen und a(x) in y = y_E(a) einsetzen!',
    ['Für die Ortskurve der Extrempunkte setzt man einfach f_a(x) = f_b(x) gleich',
     'Beim Ableiten von f_a(x) = x² − a·x + a³ nach x wird a³ zu 3a² abgeleitet (Falle: Scharparameter a wird beim Ableiten nach x wie eine KONSTANTE Zahl behandelt, (a³)\' = 0!)',
     'Jede Funktionenschar besitzt mindestens einen gemeinsamen Punkt, durch den alle Graphen verlaufen'],
    'Klassiker-Warnung beim Ableiten von Scharen nach x: Alles, was KEIN x enthält (wie +a² oder +ln(a) oder +eᵃ), ist bezüglich x eine reine Konstante und fällt beim Ableiten zu 0 weg!',
    'Scharparameter a verhält sich gegenüber x wie eine feste Zahl; Ortskurven eliminieren a zwischen x_E(a) und y_E(a).'),
  makeQ('Wie berechnet man 1. ein „uneigentliches Integral“ ∫_0^∞ f(x) dx (unbegrenzte Fläche!) und 2. das Volumen V eines „Rotationskörpers“, wenn der Graph von f über [a ; b] um die x-Achse rotiert?',
    '1. Obere Grenze erst durch Variable b ersetzen, ∫_0^b f(x) dx = F(b) − F(0) berechnen und dann den Grenzwert lim (b → ∞) bilden (existiert ein endlicher Wert, hat die unendlich lange Fläche endlichen Inhalt!) • 2. Rotationsvolumen um die x-Achse: V = π · ∫_a^b (f(x))² dx!',
    ['In der Rotationsvolumen-Formel um die x-Achse integriert man einfach π · ∫_a^b f(x) dx ohne das Quadrieren von f(x)',
     'Jede nach rechts ins Unendliche reichende Fläche (auch unter f(x) = e^(−x) für x ≥ 0) hat automatisch den Flächeninhalt unendlich',
     'Beim Rotieren von f(x) = √x um die x-Achse bleibt unter dem Integral eine Wurzel stehen (nein: (√x)² = x macht das Integral sogar besonders einfach!)'],
    'Woher kommt V = π · ∫ (f(x))² dx? Jede dünne Scheibe der Dicke dx senkrecht zur x-Achse ist ein kleiner Kreiszylinder mit Radius r = f(x) und Kreisfläche π · r² = π · (f(x))²!',
    'Beispiel uneigentliches Integral: ∫_0^∞ e^(−x) dx = lim (b→∞) [−e^(−x)]_0^b = lim (b→∞) (−e^(−b) + 1) = 0 + 1 = exakt 1 FE trotz unendlicher Ausdehnung!')
];

const MA_12_4_GENS = [
  (rng, idx) => {
    const mode = idx % 3;
    if (mode === 0) {
      // Ortskurve von Extrempunkten einer Schar f_a(x) (Polynom- oder e-Funktionsschar!)
      const useExp = idx % 2 === 0;
      if (useExp) {
        // f_a(x) = (x - a) * e^x -> f_a'(x) = (x - a + 1)*e^x = 0 -> x_E = a - 1 => a = x + 1, y_E = -1 * e^(a-1) = -e^x !
        const kShift = (idx % 4) + 1;
        // f_a(x) = (x - kShift*a) * e^x -> f' = (x - kShift*a + 1)*e^x = 0 -> x = kShift*a - 1 -> y = (kShift*a - 1 - kShift*a)*e^x = -e^x (unabhängig von kShift!)
        // Variieren wir Vorfaktor m: f_a(x) = m*(x - a)*e^x -> T_a(a - 1 | -m * e^(a - 1)) -> Ortskurve y = -m * e^x!
        const m = (idx % 4) + 1;
        return makeQ(
          `Ortskurve einer e-Funktionsschar (${idx}): Die Extrempunkte der Schar f_a(x) = ${m === 1 ? '' : m}(x − a) · eˣ (a ∈ ℝ) haben die Koordinaten E_a(a − 1 | −${m === 1 ? '' : m}e^(a−1)). Auf welcher Ortskurve liegen alle Extrempunkte?`,
          `y = −${m === 1 ? '' : m}eˣ`,
          [`y = −${m === 1 ? '' : m}e^(x+1) (x = a−1 falsch eingesetzt, obwohl a−1 im Exponenten direkt x ist!)`, `y = ${m === 1 ? '' : m}x · eˣ`, `y = −${m}`],
          `Aus x = a − 1 siehst du sofort: Der gesamte Exponent (a − 1) in y = −${m === 1 ? '' : m}e^(a−1) ist bereits direkt gleich x!`,
          `Ersetzt man a − 1 durch x in y = −${m === 1 ? '' : m}e^(a−1), erhält man unmittelbar die Ortskurve y = −${m === 1 ? '' : m}eˣ.`
        );
      }
      // Parabelschar E_a(2a | -4a^2 + k) -> a = x/2 -> y = -4*(x/2)^2 + k = -x^2 + k!
      const k = (idx % 7) - 3;
      const kStr = k === 0 ? '' : (k > 0 ? ` + ${k}` : ` − ${Math.abs(k)}`);
      return makeQ(
        `Ortskurve einer Parabelschar (${idx}): Die Scheitelpunkte einer Schar f_a (a ∈ ℝ) liegen bei S_a(2a | −4a²${kStr}). Bestimme die Gleichung der Ortskurve aller Scheitelpunkte!`,
        `y = −x²${kStr}`,
        [`y = −4x²${kStr} (x = 2a nicht zu a = x/2 umgestellt!)`, `y = −2x²${kStr}`, `y = x²${kStr}`],
        `Aus x = 2a folgt a = x / 2; setze das mit Klammern in y ein: y = −4 · (x / 2)²${kStr} = −4 · (x² / 4)${kStr}!`,
        `Mit a = x/2 kürzt sich die 4 gegen 2² = 4 heraus: y = −4·(x²/4)${kStr} = −x²${kStr}.`
      );
    }
    if (mode === 1) {
      // Rotationskörper-Volumen V = pi * int_0^b (f(x))^2 dx für f(x) = sqrt(k*x) -> ergibt Kegel/Paraboloid V = pi * [0.5*k*x^2]_0^b!
      const k = ((idx % 4) + 1) * 2; // 2, 4, 6, 8
      const b = (idx % 4) + 2;       // 2..5
      const volPi = 0.5 * k * b * b;
      return makeQ(
        `Rotationskörper um die x-Achse (${idx}): Der Graph von f(x) = √(${k}x) rotiert im Intervall [0 ; ${b}] um die x-Achse und bildet ein Drehparaboloid (Scheinwerferreflektor). Berechne das Volumen V als Vielfaches von π!`,
        `V = ${volPi}π VE`,
        [`V = ${volPi} VE (Faktor π vor dem Integral vergessen!)`, `V = ${fmtDE((2 / 3) * Math.sqrt(k) * Math.pow(b, 1.5), 1)}π VE (f(x) vor dem Integrieren nicht quadriert!)`, `V = ${k * b * b}π VE`],
        `V = π · ∫₀^${b} (√(${k}x))² dx = π · ∫₀^${b} (${k}x) dx = π · [${k / 2}x²]₀^${b}!`,
        `Durch (√(${k}x))² = ${k}x wird der Integrand linear: V = π · ${k / 2} · ${b}² = ${volPi}π VE.`
      );
    }
    // Uneigentliches Integral + Asymptote von e-Funktionen!
    const a = ((idx % 5) + 1) * 2; // 2, 4, 6, 8, 10
    const k = pick(rng, [1, 2]);
    // ∫_0^∞ a * e^(-k*x) dx = lim_{b->∞} [-(a/k)*e^(-kx)]_0^b = 0 - (-(a/k)*1) = a/k !
    const areaLim = a / k;
    return makeQ(
      `Uneigentliches Integral & Grenzverhalten (${idx}): Der Graph von f(x) = ${a} · e^(−${k === 1 ? '' : k}x) nähert sich für x → +∞ asymptotisch der x-Achse an. Welchen exakten Grenzwert besitzt der ins Unendliche reichende Flächeninhalt A = ∫₀^∞ ${a} · e^(−${k === 1 ? '' : k}x) dx?`,
      `A = ${areaLim} FE (endlich!)`,
      [`Der Flächeninhalt wächst über alle Grenzen gegen +∞`, `A = ${a * k} FE (mit ${k} multipliziert statt durch −${k} geteilt!)`, `A = 0 FE, weil lim (x→∞) e^(−${k === 1 ? '' : k}x) = 0 ist`],
      `Stammfunktion F(x) = −${areaLim}·e^(−${k === 1 ? '' : k}x) ⇒ F(b) − F(0) = −${areaLim}·e^(−${k === 1 ? '' : k}b) − (−${areaLim}·e⁰); für b → ∞ strebt e^(−${k === 1 ? '' : k}b) → 0, während e⁰ = 1 stehen bleibt!`,
      `lim (b → ∞) [−${areaLim}·e^(−${k === 1 ? '' : k}b) + ${areaLim}] = 0 + ${areaLim} = ${areaLim} FE.`
    );
  }
];

const MATHE_912_BANKS = {
  ma_9_1:  { statics: MA_9_1_STATICS,  gens: MA_9_1_GENS },
  ma_9_2:  { statics: MA_9_2_STATICS,  gens: MA_9_2_GENS },
  ma_9_3:  { statics: MA_9_3_STATICS,  gens: MA_9_3_GENS },
  ma_9_4:  { statics: MA_9_4_STATICS,  gens: MA_9_4_GENS },
  ma_10_1: { statics: MA_10_1_STATICS, gens: MA_10_1_GENS },
  ma_10_2: { statics: MA_10_2_STATICS, gens: MA_10_2_GENS },
  ma_10_3: { statics: MA_10_3_STATICS, gens: MA_10_3_GENS },
  ma_10_4: { statics: MA_10_4_STATICS, gens: MA_10_4_GENS },
  ma_11_1: { statics: MA_11_1_STATICS, gens: MA_11_1_GENS },
  ma_11_2: { statics: MA_11_2_STATICS, gens: MA_11_2_GENS },
  ma_11_3: { statics: MA_11_3_STATICS, gens: MA_11_3_GENS },
  ma_11_4: { statics: MA_11_4_STATICS, gens: MA_11_4_GENS },
  ma_12_1: { statics: MA_12_1_STATICS, gens: MA_12_1_GENS },
  ma_12_2: { statics: MA_12_2_STATICS, gens: MA_12_2_GENS },
  ma_12_3: { statics: MA_12_3_STATICS, gens: MA_12_3_GENS },
  ma_12_4: { statics: MA_12_4_STATICS, gens: MA_12_4_GENS }
};

export function getMathe912QuestionsV34(campaignKey, worldId, targetCount = 100) {
  const bankKey = `${campaignKey}_${worldId}`;
  const entry = MATHE_912_BANKS[bankKey];
  if (!entry) return null;
  return assembleHybridDeck(`v34_m912_${bankKey}`, entry.statics, entry.gens, targetCount);
}