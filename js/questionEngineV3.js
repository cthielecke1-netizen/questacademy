// js/questionEngineV3.js
// QuestAcademy v3.3 – Hybrid-Fragen-Engine (Teil 1: Kern-Utilities & Mathematik Klasse 1–12)
// Erzeugt für jede Welt ein reproduzierbares 100-Fragen-Deck aus kuratierten Verständnisfragen + glatten Rechen-Templates.

import { getMathe14QuestionsV34 } from './mathe14V34.js';
import { getMathe58QuestionsV34 } from './mathe58V34.js';
import { getMathe912QuestionsV34 } from './mathe912V34.js';

export function createSeededRng(seedStr) {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < seedStr.length; i++) {
    h ^= seedStr.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return function rng() {
    h += 0x6D2B79F5;
    let t = Math.imul(h ^ (h >>> 15), 1 | h);
    t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function fmtDE(num, maxDec = 2) {
  const rounded = Number(Number(num).toFixed(maxDec));
  return String(rounded).replace('.', ',');
}

// Entfernt vorangestellte Themen-Labels wie "Unsere 5 Sinne: ", "Gesunde Pause (12): " oder "Prüfungsfrage: ",
// lässt aber echte Mathe-/Aufgaben-Doppelpunkte (z. B. "1 : 100", "E: 2x + y = 4" oder ganze Sätze vor dem ":") unberührt!
export function stripTopicPrefix(rawQuestion) {
  let s = String(rawQuestion ?? '').trim();

  // 1. Falls vorne ein Label mit Nummer steht wie "💧 Wasser-Versuch (14): Welcher..." -> immer sauber abtrennen!
  const numberedLabel = /^[^?:.!]{2,55}\(\d+\)\s*:\s+(.+)$/u.exec(s);
  if (numberedLabel) {
    return numberedLabel[1].trim();
  }

  // 2. Falls vorne ein kurzes Themen-Stichwort ohne Nummer steht wie "Unsere 5 Sinne: Welches Organ..."
  const colonIdx = s.indexOf(': ');
  if (colonIdx > 1 && colonIdx <= 42) {
    const prefix = s.slice(0, colonIdx).trim();
    const rest = s.slice(colonIdx + 2).trim();

    // Nicht abschneiden bei einbuchstabigen Namen ("E: 2x..."), Maßstab ("1 : 100") oder wenn vor dem ":" schon ein Verb/Gleichung steckt
    const looksLikeMathOrSentence =
      prefix.length <= 2 ||
      /[=<>+\-·*/]/.test(prefix) ||
      /\b(sind|ist|gilt|lautet|berechne|löse|bestimme|gegeben|folge|reihe|muster|ergänze|runde|ordne|vereinfache|multipliziere|dividiere|addiere|subtrahiere|faktorisiere|leite)\b/i.test(prefix);

    // Abschneiden, wenn danach direkt die eigentliche Frage / Aufgabe mit Großbuchstabe, Emoji oder Anführungszeichen beginnt
    if (!looksLikeMathOrSentence && rest.length >= 12) {
      return rest;
    }
  }

  return s;
}

// Stellt sicher, dass immer exakt 4 verschiedene Antworttexte vorliegen (Index 0 = richtige Antwort)
export function makeQ(q, correctAns, wrongList, hint, explanation) {
  const rawQ = String(q ?? '').trim();
  const cleanQ = stripTopicPrefix(rawQ);
  const corr = String(correctAns).trim();
  const seen = new Set([corr]);
  const distractors = [];

  for (const w of wrongList) {
    const s = String(w ?? '').trim();
    if (s && !seen.has(s)) {
      seen.add(s);
      distractors.push(s);
    }
    if (distractors.length === 3) break;
  }

  let fallbackStep = 1;
  while (distractors.length < 3) {
    const numMatch = /^([+-]?\d+(?:,\d+)?)(.*)$/.exec(corr);
    let cand = '';
    if (numMatch) {
      const baseVal = parseFloat(numMatch[1].replace(',', '.'));
      const unit = numMatch[2] || '';
      const delta = fallbackStep % 2 === 0 ? fallbackStep : -fallbackStep;
      cand = `${fmtDE(baseVal + (delta || 2))}${unit}`;
    } else {
      cand = `Alternative Aussage (${fallbackStep})`;
    }
    fallbackStep++;
    if (!seen.has(cand)) {
      seen.add(cand);
      distractors.push(cand);
    }
  }

  return {
    q: cleanQ,
    _dedupeKey: `${cleanQ}||${corr}`, // Erlaubt gleiche Fragestellung mit anderen Zufallswerten/Antworten, verhindert aber echte Dubletten!
    options: [corr, distractors[0], distractors[1], distractors[2]],
    correct: 0,
    hint,
    explanation
  };
}

export function pick(rng, arr) {
  return arr[Math.floor(rng() * arr.length)];
}

export function randInt(rng, min, max) {
  return Math.floor(rng() * (max - min + 1)) + min;
}

export function assembleHybridDeck(seedKey, staticQuestions = [], generators = [], targetCount = 100) {
  const rng = createSeededRng(seedKey);
  const deck = [];
  const seenKeys = new Set();

  for (const sq of staticQuestions) {
    if (!sq || !sq.q) continue;
    const cleaned = stripTopicPrefix(sq.q);
    const key = sq._dedupeKey || `${cleaned}||${sq.options?.[0] ?? ''}`;
    if (!seenKeys.has(key)) {
      seenKeys.add(key);
      deck.push({ ...sq, q: cleaned });
    }
  }

  if (generators.length > 0) {
    let guard = 0;
    let genIdx = 0;
    while (deck.length < targetCount && guard < targetCount * 24) {
      guard++;
      const fn = generators[genIdx % generators.length];
      genIdx++;
      const item = fn(rng, guard);
      if (!item || !item.q) continue;
      const cleaned = stripTopicPrefix(item.q);
      const key = item._dedupeKey || `${cleaned}||${item.options?.[0] ?? ''}`;
      if (!seenKeys.has(key)) {
        seenKeys.add(key);
        deck.push({ ...item, q: cleaned });
      }
    }
  }

  return deck;
}

/* ============================================================================
   MATHEMATIK KLASSE 1 BIS 12 – KURATIERTE KONZEPTE & GENERATOREN PRO WELT
   ============================================================================ */
const MATH_BANKS = {
  // ---------------- KLASSE 1 ----------------
  ma_1_1: {
    statics: [
      makeQ('Welche Zahl liegt auf dem Zahlenstrahl genau zwischen 8 und 10?', '9', ['7', '11', '6'], 'Zähle von 8 einen Schritt weiter!', 'Zwischen 8 und 10 steht genau die 9.'),
      makeQ('Wie viele Einer stecken in einem vollen Zehnerbündel?', '10 Einer', ['5 Einer', '12 Einer', '20 Einer'], 'Denke an deine zehn Finger an beiden Händen!', '1 Zehner besteht immer genau aus 10 Einern.'),
      makeQ('Welches Zahlenpaar nennt man „verliebte Zahlen“, weil es zusammen 10 ergibt?', '7 und 3', ['7 und 4', '6 und 3', '8 und 3'], 'Prüfe, welches Paar zusammen genau 10 ergibt!', '7 + 3 = 10 – deshalb gehören 7 und 3 zu den verliebten Zahlen.'),
      makeQ('Was bedeutet das Zeichen „>“ zwischen zwei Zahlen wie in 14 > 9?', 'ist größer als', ['ist kleiner als', 'ist gleich groß wie', 'ergibt zusammen'], 'Das Krokodilmaul öffnet sich immer zur größeren Zahl!', '14 > 9 liest man: „14 ist größer als 9“.'),
      makeQ('Welche Zahl hat 1 Zehner und 6 Einer?', '16', ['61', '7', '15'], 'Erst die Zehnerstelle, dann die Einerstelle!', '1 Zehner (10) und 6 Einer ergeben zusammen 16.')
    ],
    gens: [
      (rng) => {
        const n = randInt(rng, 2, 19);
        const askSucc = rng() < 0.5;
        const ans = askSucc ? n + 1 : n - 1;
        return makeQ(
          askSucc ? `Wie heißt der Nachfolger der Zahl ${n}?` : `Wie heißt der Vorgänger der Zahl ${n}?`,
          `${ans}`, [`${askSucc ? n - 1 : n + 1}`, `${n + 2}`, `${Math.max(0, n - 2)}`],
          askSucc ? 'Der Nachfolger kommt beim Zählen direkt danach (+1).' : 'Der Vorgänger kommt beim Zählen direkt davor (−1).',
          askSucc ? `Direkt nach ${n} folgt ${n} + 1 = ${ans}.` : `Direkt vor ${n} steht ${n} − 1 = ${ans}.`
        );
      },
      (rng) => {
        const a = randInt(rng, 1, 9);
        const b = 10 - a;
        return makeQ(
          `Verliebte Zahlen bis 10: Welche Zahl fehlt in ${a} + ___ = 10?`,
          `${b}`, [`${b + 1}`, `${Math.max(1, b - 1)}`, `${10 + a}`],
          `Wie viele Finger fehlen von ${a} bis zu allen 10 Fingern?`,
          `${a} + ${b} = 10, also fehlt die Zahl ${b}.`
        );
      },
      (rng) => {
        const e = randInt(rng, 1, 9);
        return makeQ(
          `Du bündelst 1 Zehner und ${e} einzelne Einer. Welche Zahl erhältst du?`,
          `${10 + e}`, [`${e * 10 + 1}`, `${1 + e}`, `${20 - e}`],
          'Rechne 10 plus die einzelnen Einer!',
          `1 Zehner (= 10) plus ${e} Einer ergibt ${10 + e}.`
        );
      }
    ]
  },
  ma_1_2: {
    statics: [
      makeQ('Was passiert mit dem Ergebnis einer Plusaufgabe, wenn du beide Zahlen vertauschst (z. B. 4 + 9 und 9 + 4)?', 'Das Ergebnis bleibt genau gleich.', ['Das Ergebnis wird doppelt so groß.', 'Das Ergebnis wird um 1 kleiner.', 'Man darf bei Plus niemals tauschen.'], 'Probiere es mit 2 + 5 und 5 + 2 aus!', 'Bei der Addition gilt die Tauschaufgabe: 4 + 9 = 13 und 9 + 4 = 13.'),
      makeQ('Welche Aufgabe ist die passende Umkehraufgabe zu 13 − 5 = 8?', '8 + 5 = 13', ['13 + 5 = 18', '8 − 5 = 3', '5 + 5 = 10'], 'Mache das Wegnehmen (− 5) durch Dazutun (+ 5) wieder rückgängig!', '8 + 5 = 13 prüft genau, ob 13 − 5 = 8 stimmt.')
    ],
    gens: [
      (rng) => {
        const a = randInt(rng, 3, 9), b = randInt(rng, 3, 9);
        const s = a + b;
        return makeQ(
          `Rechne geschickt über den Zehner: ${a} + ${b} = ?`,
          `${s}`, [`${s + 1}`, `${s - 1}`, `${s + 2}`],
          `Ergänze ${a} zuerst bis zur 10 (+ ${10 - a}) und addiere den Rest!`,
          `${a} + ${10 - a} = 10 und 10 + ${b - (10 - a)} = ${s}.`
        );
      },
      (rng) => {
        const s = randInt(rng, 11, 19), b = randInt(rng, 2, 9);
        const d = s - b;
        return makeQ(
          `Löse die Minusaufgabe: ${s} − ${b} = ?`,
          `${d}`, [`${d + 1}`, `${Math.max(0, d - 1)}`, `${d + 2}`],
          `Prüfe mit der Umkehraufgabe: ___ + ${b} = ${s}!`,
          `${s} − ${b} = ${d}, denn ${d} + ${b} = ${s}.`
        );
      },
      (rng) => {
        const n = randInt(rng, 2, 10);
        const dbl = rng() < 0.5;
        return dbl
          ? makeQ(`Was ist das Doppelte von ${n}?`, `${2 * n}`, [`${2 * n + 1}`, `${2 * n - 2}`, `${n + 2}`], `Rechne ${n} + ${n}!`, `Das Doppelte von ${n} ist ${n} + ${n} = ${2 * n}.`)
          : makeQ(`Was ist die Hälfte von ${2 * n}?`, `${n}`, [`${n + 1}`, `${Math.max(1, n - 1)}`, `${2 * n - 2}`], `Welche Zahl ergibt plus sich selbst ${2 * n}?`, `Die Hälfte von ${2 * n} ist ${n}, denn ${n} + ${n} = ${2 * n}.`);
      }
    ]
  },
  ma_1_3: {
    statics: [
      makeQ('Welche flache Grundform hat genau 3 Ecken und 3 gerade Seiten?', 'Das Dreieck', ['Der Kreis', 'Das Quadrat', 'Das Rechteck'], 'Der Name verrät schon die Anzahl der Ecken!', 'Ein Dreieck besitzt 3 Ecken und 3 Seiten.'),
      makeQ('Worin unterscheiden sich ein Quadrat und ein allgemeines Rechteck?', 'Beim Quadrat sind alle 4 Seiten gleich lang.', ['Ein Quadrat hat 5 Ecken, ein Rechteck nur 4.', 'Ein Rechteck hat runde Ecken wie ein Kreis.', 'Ein Quadrat ist ein Körper wie eine Kugel.'], 'Schau dir die Seitenlängen eines Quadrats genau an!', 'Jedes Quadrat hat 4 gleich lange Seiten; beim Rechteck müssen nur gegenüberliegende Seiten gleich lang sein.'),
      makeQ('Welcher geometrische Körper rollt in jede Richtung, weil er keine Ecken und keine Kanten hat?', 'Die Kugel', ['Der Würfel', 'Der Quader', 'Die Pyramide'], 'Denke an einen Fußball oder eine Murmel!', 'Eine Kugel besitzt weder Ecken noch Kanten und rollt in alle Richtungen.'),
      makeQ('Wie viele gleich große quadratische Flächen hat ein normaler Spielwürfel?', '6 Flächen', ['4 Flächen', '8 Flächen', '12 Flächen'], 'Welche ist die höchste Augenzahl auf einem Spielwürfel?', 'Ein Würfel hat genau 6 quadratische Seitenflächen (Augen 1 bis 6).')
    ],
    gens: [
      (rng) => {
        const shapes = ['🔴', '🔵', '🔺', '🟩'];
        const a = shapes[randInt(rng, 0, 3)];
        const b = shapes[(shapes.indexOf(a) + randInt(rng, 1, 3)) % 4];
        const c = shapes[(shapes.indexOf(b) + 1) % 4];
        const patternType = randInt(rng, 1, 3);
        if (patternType === 1) {
          return makeQ(`Setze das Muster fort: ${a} ${b} ${a} ${b} ${a} ___`, b, [a, c, `${a} ${a}`], 'Hier wechseln sich immer zwei Zeichen ab!', `Nach ${a} folgt im Wechselmuster immer ${b}.`);
        }
        if (patternType === 2) {
          return makeQ(`Setze das Muster fort: ${a} ${a} ${b} ${a} ${a} ___`, b, [a, c, `${b} ${b}`], 'Zähle mit: zweimal das erste Zeichen, einmal das zweite!', `Auf zwei ${a} folgt im Muster immer ein ${b}.`);
        }
        return makeQ(`Zahlenmuster fortsetzen: ${ patternType }, ${ patternType + 2 }, ${ patternType + 4 }, ${ patternType + 6 }, ___`, `${patternType + 8}`, [`${patternType + 7}`, `${patternType + 9}`, `${patternType + 10}`], 'Wie viel kommt von Zahl zu Zahl immer dazu?', 'Es wird immer +2 gerechnet.');
      },
      (rng) => {
        const start = randInt(rng, 1, 8);
        const step = randInt(rng, 2, 3);
        return makeQ(
          `Welche Zahl kommt im Muster als Nächstes: ${start}, ${start + step}, ${start + 2 * step}, ${start + 3 * step}, ___?`,
          `${start + 4 * step}`, [`${start + 4 * step + 1}`, `${start + 4 * step - 1}`, `${start + 5 * step}`],
          `Von Zahl zu Zahl kommen immer +${step} dazu!`,
          `${start + 3 * step} + ${step} = ${start + 4 * step}.`
        );
      }
    ]
  },
  ma_1_4: {
    statics: [
      makeQ('Welche dieser Euro-Münzen gibt es in echt NICHT?', 'Eine 3-Euro-Münze', ['Eine 1-Euro-Münze', 'Eine 2-Euro-Münze', 'Eine 50-Cent-Münze'], 'Überlege, welche Münzen im Portemonnaie liegen!', 'Es gibt 1-€- und 2-€-Münzen sowie 5-€-Scheine, aber keine 3-€-Münze.'),
      makeQ('Wie viele Tage hat eine ganze Woche von Montag bis Sonntag?', '7 Tage', ['5 Tage', '6 Tage', '10 Tage'], '5 Schultage plus Samstag und Sonntag!', 'Eine Woche hat genau 7 Tage.'),
      makeQ('Welcher Tag kommt im Wochenkreis direkt nach dem Mittwoch?', 'Donnerstag', ['Dienstag', 'Freitag', 'Samstag'], 'Montag, Dienstag, Mittwoch, ...', 'Auf den Mittwoch folgt immer der Donnerstag.'),
      makeQ('Bei einer Strichliste macht man den fünften Strich quer durch die vier vorherigen Striche. Warum?', 'Damit man Fünferbündel schnell auf einen Blick zählen kann.', ['Weil man nicht mehr als vier gerade Striche zeichnen darf.', 'Damit das Heft schöner bunt aussieht.', 'Weil der fünfte Strich sonst doppelt zählt.'], 'Zähle mal 5, 10, 15, 20 – das geht blitzschnell!', ' Ein Fünferpäckchen (4 Striche + 1 Querstrich) lässt sich sofort in 5er-Schritten abzählen.')
    ],
    gens: [
      (rng) => {
        const paid = pick(rng, [5, 10, 20]);
        const price = randInt(rng, 2, paid - 1);
        const back = paid - price;
        return makeQ(
          `Ein Heft kostet ${price} €. Du bezahlst mit einem ${paid}-€-Schein. Wie viel Rückgeld bekommst du?`,
          `${back} €`, [`${back + 1} €`, `${Math.max(1, back - 1)} €`, `${back + 2} €`],
          `Rechne ${paid} € − ${price} € oder ergänze von ${price} € bis ${paid} €!`,
          `${paid} € − ${price} € = ${back} € Rückgeld.`
        );
      },
      (rng) => {
        const c2 = randInt(rng, 1, 5);
        const c1 = randInt(rng, 1, 4);
        const sum = c2 * 2 + c1;
        return makeQ(
          `In deiner Spardose liegen ${c2} Zwei-Euro-Münzen und ${c1} Ein-Euro-Münzen. Wie viel Geld ist das zusammen?`,
          `${sum} €`, [`${c2 + c1} €`, `${sum + 2} €`, `${Math.max(1, sum - 1)} €`],
          `Jede 2-€-Münze zählt doppelt (${c2} · 2 € = ${c2 * 2} €)!`,
          `${c2 * 2} € + ${c1} € = ${sum} €.`
        );
      }
    ]
  },

  // ---------------- KLASSE 2 ----------------
  ma_2_1: {
    statics: [
      makeQ('Um wie viel ändert sich die Zahl auf der Hundertertafel, wenn du genau ein Feld nach UNTEN gehst?', 'Sie wird um 10 größer.', ['Sie wird um 1 größer.', 'Sie wird um 10 kleiner.', 'Sie wird um 5 größer.'], 'In jeder Zeile der Hundertertafel stehen genau 10 Zahlen!', 'Ein Schritt nach unten auf der Hundertertafel bedeutet immer +10 (ein Zehner mehr).'),
      makeQ('Aus wie vielen Zehnern besteht die Zahl 100?', 'Aus 10 Zehnern', ['Aus 100 Zehnern', 'Aus 1 Zehner', 'Aus 20 Zehnern'], 'Zähle in Zehnerschritten: 10, 20, 30, ... bis 100!', '10 Zehnerstangen ergeben zusammen das Hunderterfeld (10 · 10 = 100).')
    ],
    gens: [
      (rng) => {
        const a = randInt(rng, 14, 68), b = randInt(rng, 13, 29);
        const add = rng() < 0.55;
        const res = add ? a + b : a - b;
        return makeQ(
          `Kopfrechnen bis 100: ${a} ${add ? '+' : '−'} ${b} = ?`,
          `${res}`, [`${res + 10}`, `${res - 1}`, `${res + 1}`],
          `Rechne erst die Zehner (${Math.floor(b / 10) * 10}) und dann die Einer (${b % 10})!`,
          `${a} ${add ? '+' : '−'} ${b} = ${res}.`
        );
      },
      (rng) => {
        const z = randInt(rng, 2, 9), e = randInt(rng, 1, 9);
        return makeQ(
          `Stellenwerte: Welche Zahl besteht aus ${z} Zehnern und ${e} Einern?`,
          `${z * 10 + e}`, [`${e * 10 + z}`, `${z + e}`, `${z * 10}`],
          'Achte auf die Reihenfolge: Zehner links, Einer rechts!',
          `${z} Zehner (${z * 10}) + ${e} Einer = ${z * 10 + e}.`
        );
      }
    ]
  },
  ma_2_2: {
    statics: [
      makeQ('Welche Aufgaben nennt man beim kleinen Einmaleins die „Königs- oder Kernaufgaben“?', 'Die 1er-, 2er-, 5er- und 10er-Aufgaben', ['Nur die Aufgaben mit der Zahl 7', 'Alle Minusaufgaben unter 20', 'Nur Aufgaben mit dem Ergebnis 100'], 'Aus diesen leichten Aufgaben kannst du alle schweren Nachbaraufgaben ableiten!', 'Mit 1×, 2×, 5× und 10× lassen sich alle anderen Einmaleins-Aufgaben geschickt zusammensetzen.'),
      makeQ('Was ergibt jede beliebige Zahl multipliziert mit 0 (zum Beispiel 8 · 0)?', 'Immer 0', ['Immer 8', 'Immer 1', 'Immer 80'], 'Wenn du achtmal eine leere Schale (0 Äpfel) hast – wie viele Äpfel sind es?', 'Nullmal etwas oder etwas mal null ergibt immer 0.')
    ],
    gens: [
      (rng) => {
        const a = randInt(rng, 2, 9), b = randInt(rng, 2, 9);
        const p = a * b;
        return makeQ(
          `Kleines Einmaleins: Was ergibt ${a} · ${b}?`,
          `${p}`, [`${p + a}`, `${p - b}`, `${a + b}`],
          `Denke an die ${b}er-Reihe oder nutze die Tauschaufgabe ${b} · ${a}!`,
          `${a} · ${b} = ${p}.`
        );
      },
      (rng) => {
        const a = randInt(rng, 2, 9), b = randInt(rng, 2, 9);
        const p = a * b;
        return makeQ(
          `Aufteilen: ${p} Kekse werden gerecht auf ${a} Kinder verteilt. Wie viele Kekse bekommt jedes Kind? (${p} : ${a})`,
          `${b}`, [`${b + 1}`, `${Math.max(1, b - 1)}`, `${p - a}`],
          `Umkehraufgabe: Wie oft passt die ${a} in die ${p} (___ · ${a} = ${p})?`,
          `${p} : ${a} = ${b}, denn ${b} · ${a} = ${p}.`
        );
      }
    ]
  },
  ma_2_3: {
    statics: [
      makeQ('Wie viele Ecken und wie viele Kanten besitzt ein Würfel oder ein Quader?', '8 Ecken und 12 Kanten', ['6 Ecken und 8 Kanten', '4 Ecken und 4 Kanten', '12 Ecken und 6 Kanten'], 'Zähle oben 4 Ecken und unten 4 Ecken!', 'Jeder Würfel und jeder Quader hat 6 Flächen, 8 Ecken und 12 Kanten.'),
      makeQ('Woran erkennst du eine achsensymmetrische Figur mit dem Taschenspiegel?', 'Beide Hälften passen beim Falten an der Spiegelachse genau aufeinander.', ['Die Figur hat überhaupt keine Ecken.', 'Die Figur muss immer dreieckig sein.', 'Eine Hälfte ist doppelt so groß wie die andere.'], 'Stell dir einen Schmetterling entlang seiner Mittellinie gefaltet vor!', 'An der Symmetrieachse sind Originalhälfte und Spiegelbild deckungsgleich.'),
      makeQ('Wie prüft man in der 2. Klasse ohne Geodreieck, ob eine Ecke ein „rechter Winkel“ ist?', 'Mit einem zweimal gerade gefalteten Papierblatt (Faltwinkel).', ['Mit einem runden Trinkglas.', 'Indem man die Farbe der Fläche anschaut.', 'Mit einer Waage aus der Küche.'], 'Auch jede Ecke deines Mathehefts ist ein solcher Winkel!', 'Faltet man ein Blatt Papier zweimal sauber Kante auf Kante, entsteht ein exakter rechter Winkel.')
    ],
    gens: [
      (rng) => {
        const layers = randInt(rng, 2, 4), perLayer = randInt(rng, 3, 6);
        const extra = randInt(rng, 1, 3);
        const tot = layers * perLayer + extra;
        return makeQ(
          `Würfelbauwerk: Ein Turm hat ${layers} volle Schichten mit je ${perLayer} Würfeln und ganz oben noch ${extra} einzelne Würfel. Wie viele Würfel sind es insgesamt?`,
          `${tot} Würfel`, [`${layers + perLayer + extra} Würfel`, `${tot - perLayer} Würfel`, `${tot + 2} Würfel`],
          `Rechne zuerst ${layers} · ${perLayer} und addiere dann die ${extra} oberen Würfel!`,
          `${layers} · ${perLayer} = ${layers * perLayer}, plus ${extra} ergibt ${tot} Würfel.`
        );
      }
    ]
  },
  ma_2_4: {
    statics: [
      makeQ('Wie viele Zentimeter (cm) passen genau in 1 Meter (m)?', '100 cm', ['10 cm', '60 cm', '1.000 cm'], 'Schau auf das große Tafellineal im Klassenraum!', '1 Meter ist genau 100 Zentimeter lang (1 m = 100 cm).'),
      makeQ('Wie viele Minuten hat eine volle Stunde – und wie viele Minuten eine Viertelstunde?', '60 Minuten und 15 Minuten', ['100 Minuten und 25 Minuten', '60 Minuten und 20 Minuten', '24 Minuten und 6 Minuten'], 'Teile das Zifferblatt der Uhr (60 Minuten) in 4 gleiche Viertel!', '1 Stunde = 60 Minuten, eine halbe Stunde = 30 Minuten, eine Viertelstunde = 15 Minuten.')
    ],
    gens: [
      (rng) => {
        const m = randInt(rng, 1, 6), cm = randInt(rng, 5, 95);
        const tot = m * 100 + cm;
        return makeQ(
          `Längen umrechnen: Wie viele Zentimeter sind ${m} m und ${cm} cm zusammen?`,
          `${tot} cm`, [`${m * 10 + cm} cm`, `${tot + 10} cm`, `${m + cm} cm`],
          `Jeder Meter hat 100 cm (${m} m = ${m * 100} cm)!`,
          `${m * 100} cm + ${cm} cm = ${tot} cm.`
        );
      },
      (rng) => {
        const h = randInt(rng, 8, 16);
        const dur = pick(rng, [15, 30, 45]);
        return makeQ(
          `Der Unterricht beginnt um ${h}:00 Uhr. Eine Arbeitsphase dauert ${dur} Minuten. Wie spät ist es danach?`,
          `${h}:${dur} Uhr`, [`${h + 1}:00 Uhr`, `${h}:${dur === 30 ? '15' : '30'} Uhr`, `${h - 1}:${dur} Uhr`],
          `Zähle von ${h}:00 Uhr genau ${dur} Minuten weiter!`,
          `${dur} Minuten nach ${h}:00 Uhr ist es ${h}:${dur} Uhr.`
        );
      }
    ]
  },

  // ---------------- KLASSE 3 ----------------
  ma_3_1: {
    statics: [
      makeQ('Auf welche Ziffer musst du schauen, wenn du eine dreistellige Zahl auf volle HUNDERTER runden willst?', 'Auf die Zehnerziffer', ['Auf die Hunderterziffer', 'Immer nur auf die Einerziffer', 'Auf die Quersumme aller Ziffern'], 'Immer die Stelle rechts neben der Rundungsstelle entscheidet (ab 5 aufrunden)!', 'Beim Runden auf Hunderter entscheidet die Zehnerstelle: Bei 0–4 wird abgerundet, ab 5 aufgerundet.')
    ],
    gens: [
      (rng) => {
        const h = randInt(rng, 1, 9), z = randInt(rng, 0, 9), e = randInt(rng, 1, 9);
        const num = h * 100 + z * 10 + e;
        const rounded = Math.round(num / 100) * 100;
        const otherH = rounded === h * 100 ? (h + 1) * 100 : h * 100;
        return makeQ(
          `Runde die Zahl ${num} auf volle Hunderter!`,
          `${rounded}`, [`${otherH}`, `${Math.round(num / 10) * 10}`, `${h * 100 + 50}`],
          `Schau auf die Zehnerstelle (${z}): Bei 0 bis 4 abrunden, ab 5 aufrunden!`,
          `Da an der Zehnerstelle eine ${z} steht, wird ${num} auf ${rounded} gerundet.`
        );
      },
      (rng) => {
        const a = randInt(rng, 12, 65) * 10, b = randInt(rng, 11, 29) * 10;
        const add = rng() < 0.5;
        const res = add ? a + b : a - b;
        return makeQ(
          `Kopfrechnen im Tausenderraum: ${a} ${add ? '+' : '−'} ${b} = ?`,
          `${res}`, [`${res + 100}`, `${res - 10}`, `${res + 10}`],
          `Denke an die kleine Aufgabe ${a / 10} ${add ? '+' : '−'} ${b / 10} mit Zehnern!`,
          `${a} ${add ? '+' : '−'} ${b} = ${res}.`
        );
      }
    ]
  },
  ma_3_2: {
    statics: [
      makeQ('Welche Rechenregel gilt bei Aufgaben wie 6 + 4 · 5 ohne Klammern?', 'Punkt-vor-Strich: Zuerst 4 · 5 = 20, dann 6 + 20 = 26.', ['Immer stur von links nach rechts: 6 + 4 = 10, dann 10 · 5 = 50.', 'Zuerst alle Plusaufgaben, ganz am Ende Mal.', 'Man darf sich die Reihenfolge frei aussuchen.'], 'Mal (·) und Geteilt (:) sind Punktrechnungen und haben Vorfahrt!', 'Nach der Regel „Punktrechnung vor Strichrechnung“ rechnet man 6 + (4 · 5) = 6 + 20 = 26.')
    ],
    gens: [
      (rng) => {
        const a = randInt(rng, 235, 689), b = randInt(rng, 124, 298);
        const add = rng() < 0.5;
        const res = add ? a + b : a - b;
        return makeQ(
          `Schriftliches Rechnen: Was ergibt ${a} ${add ? '+' : '−'} ${b}?`,
          `${res}`, [`${res + 10}`, `${res - 10}`, `${res + (add ? -100 : 100)}`],
          'Achte auf den Übertrag von den Einern zu den Zehnern und Hundertern!',
          `Stellenweise berechnet ergibt ${a} ${add ? '+' : '−'} ${b} genau ${res}.`
        );
      },
      (rng) => {
        const a = randInt(rng, 4, 15), b = randInt(rng, 2, 9), c = randInt(rng, 2, 8);
        const res = a + b * c;
        return makeQ(
          `Beachte Punkt-vor-Strich: ${a} + ${b} · ${c} = ?`,
          `${res}`, [`${(a + b) * c}`, `${res + b}`, `${a * b + c}`],
          `Rechne zuerst das Produkt ${b} · ${c}!`,
          `${b} · ${c} = ${b * c}, und ${a} + ${b * c} = ${res}.`
        );
      },
      (rng) => {
        const d = randInt(rng, 3, 9), q = randInt(rng, 3, 9), r = randInt(rng, 1, d - 1);
        const n = d * q + r;
        return makeQ(
          `Teilen mit Rest: Was ergibt ${n} : ${d}?`,
          `${q} Rest ${r}`, [`${q + 1} Rest ${r}`, `${q} Rest ${d - r || 1}`, `${q - 1} Rest ${r + 1}`],
          `Welche größte Zahl aus der ${d}er-Reihe passt noch in ${n}? (${d} · ${q} = ${d * q})`,
          `${d} · ${q} = ${d * q}, und bis ${n} bleibt der Rest ${r}.`
        );
      }
    ]
  },
  ma_3_3: {
    statics: [
      makeQ('Wie nennt man zwei Geraden, die überall exakt denselben Abstand zueinander haben und sich niemals schneiden?', 'Parallele Geraden', ['Senkrechte Geraden', 'Schiefe Strecken', 'Diagonalen'], 'Denke an die beiden Schienen eines geraden Eisenbahngleises!', 'Parallele Geraden halten überall denselben Abstand ein und haben keinen Schnittpunkt.'),
      makeQ('Aus wie vielen Quadraten besteht jedes vollständige Würfelnetz?', 'Aus genau 6 Quadraten', ['Aus 4 Quadraten', 'Aus 8 Quadraten', 'Aus 5 Quadraten'], 'Für jede Seitenfläche des Würfels braucht das Netz ein Quadrat!', 'Da ein Würfel 6 Seitenflächen hat, besteht jedes gültige Würfelnetz aus 6 zusammenhängenden Quadraten.')
    ],
    gens: [
      (rng) => {
        const a = randInt(rng, 3, 14), b = randInt(rng, 2, 11);
        const u = 2 * (a + b);
        return makeQ(
          `Ein rechteckiges Beet ist ${a} m lang und ${b} m breit. Wie lang ist der Zaun einmal komplett außen herum (Umfang)?`,
          `${u} m`, [`${a + b} m`, `${a * b} m`, `${2 * a + b} m`],
          'Beim Rechteck kommen Länge und Breite jeweils zweimal vor!',
          `Umfang U = ${a} m + ${b} m + ${a} m + ${b} m = ${u} m.`
        );
      }
    ]
  },
  ma_3_4: {
    statics: [
      makeQ('Wie viele Gramm (g) sind 1 Kilogramm (kg) – und wie viele Meter (m) sind 1 Kilometer (km)?', 'Jeweils 1.000 (1 kg = 1.000 g und 1 km = 1.000 m)', ['Jeweils 100', '1 kg = 100 g und 1 km = 1.000 m', 'Jeweils 10.000'], 'Die Vorsilbe „Kilo“ bedeutet tausend!', '„Kilo“ steht für 1.000: 1 kg = 1.000 g, 1 km = 1.000 m und 1 t = 1.000 kg.'),
      makeQ('Du wirfst einen normalen Spielwürfel (Augen 1 bis 6). Wie wahrscheinlich ist das Ereignis „Du würfelst eine 7“?', 'Unmöglich', ['Sicher', 'Möglich, aber selten', 'Genauso wahrscheinlich wie eine 6'], 'Welche Zahlen stehen überhaupt auf dem Würfel?', 'Da ein normaler Spielwürfel nur die Zahlen 1 bis 6 trägt, ist das Würfeln einer 7 unmöglich.')
    ],
    gens: [
      (rng) => {
        const g = pick(rng, [150, 200, 250, 300, 350, 400, 450, 600, 750]);
        return makeQ(
          `Wie viele Gramm fehlen von ${g} g noch bis zu einem vollen Kilogramm (1 kg)?`,
          `${1000 - g} g`, [`${100 - Math.min(90, g / 10)} g`, `${1100 - g} g`, `${900 - g} g`],
          `Ergänze ${g} g bis 1.000 g!`,
          `1 kg = 1.000 g, und 1.000 g − ${g} g = ${1000 - g} g.`
        );
      },
      (rng) => {
        const m = randInt(rng, 1, 5), s = randInt(rng, 5, 55);
        const tot = m * 60 + s;
        return makeQ(
          `Zeitspannen: Ein Läufer braucht ${m} Minuten und ${s} Sekunden. Wie viele Sekunden sind das insgesamt?`,
          `${tot} s`, [`${m * 100 + s} s`, `${tot + 60} s`, `${m + s} s`],
          `Jede Minute hat 60 Sekunden (${m} · 60 s = ${m * 60} s)!`,
          `${m * 60} s + ${s} s = ${tot} s.`
        );
      }
    ]
  },

  // ---------------- KLASSE 4 ----------------
  ma_4_1: {
    statics: [
      makeQ('Woran erkennt man sofort an der letzten Ziffer, dass eine große Zahl ohne Rest durch 5 teilbar ist?', 'Ihre letzte Ziffer (Einerstelle) ist eine 0 oder eine 5.', ['Ihre letzte Ziffer ist gerade (2, 4, 6, 8).', 'Ihre erste Ziffer vorne ist eine 5.', 'Sie besteht aus genau fünf Ziffern.'], 'Sage die 5er-Reihe auf: 5, 10, 15, 20, 25, ...', 'Alle Vielfachen von 5 enden auf 0 oder 5.')
    ],
    gens: [
      (rng) => {
        const ht = randInt(rng, 1, 9), zt = randInt(rng, 0, 9), t = randInt(rng, 1, 9);
        const num = ht * 100000 + zt * 10000 + t * 1000;
        const missing = 1000000 - num;
        return makeQ(
          `Ergänze bis zur vollen Million: ${num.toLocaleString('de-DE')} + ___ = 1.000.000`,
          `${missing.toLocaleString('de-DE')}`,
          [`${(missing + 10000).toLocaleString('de-DE')}`, `${(missing - 1000).toLocaleString('de-DE')}`, `${(1000000 - ht * 100000).toLocaleString('de-DE')}`],
          `Rechne in Tausendern: ${num / 1000} Tausender bis 1.000 Tausender!`,
          `1.000.000 − ${num.toLocaleString('de-DE')} = ${missing.toLocaleString('de-DE')}.`
        );
      },
      (rng) => {
        const n = randInt(rng, 6, 15);
        return makeQ(
          `Quadratzahlen: Was ergibt ${n} · ${n}?`,
          `${n * n}`, [`${n * n + n}`, `${2 * n}`, `${n * n - 2}`],
          `Multipliziere die Zahl ${n} mit sich selbst!`,
          `Die Quadratzahl von ${n} ist ${n} · ${n} = ${n * n}.`
        );
      }
    ]
  },
  ma_4_2: {
    statics: [
      makeQ('In welcher Reihenfolge rechnest du den Term (18 − 6) : 3 + 5 aus?', 'Zuerst die Klammer (12), dann geteilt durch 3 (= 4), zuletzt + 5 (= 9).', ['Von links nach rechts ohne Rücksicht auf Klammern.', 'Zuerst 6 : 3 = 2, dann 18 − 2 + 5 = 21.', 'Zuerst 3 + 5 = 8 und dann die Klammer.'], 'Merksatz: Klammer zuerst, danach Punkt vor Strich!', '(18 − 6) : 3 + 5 = 12 : 3 + 5 = 4 + 5 = 9.')
    ],
    gens: [
      (rng) => {
        const a = randInt(rng, 120, 450), b = randInt(rng, 3, 9);
        const p = a * b;
        return makeQ(
          `Schriftliche Multiplikation: Berechne ${a} · ${b}!`,
          `${p}`, [`${p + b * 10}`, `${p - a}`, `${p + 10}`],
          `Zerlege im Kopf zur Probe: ${Math.floor(a / 100) * 100}·${b} + ${a % 100}·${b}!`,
          `${a} · ${b} = ${p}.`
        );
      },
      (rng) => {
        const q = randInt(rng, 24, 135), d = randInt(rng, 3, 8);
        const n = q * d;
        return makeQ(
          `Schriftliche Division: Was ergibt ${n} : ${d}?`,
          `${q}`, [`${q + 10}`, `${q - 1}`, `${q + 2}`],
          `Prüfe die Hunderter/Zehner zuerst und kontrolliere die Endziffer mit ${q % 10} · ${d}!`,
          `${n} : ${d} = ${q}, denn ${q} · ${d} = ${n}.`
        );
      }
    ]
  },
  ma_4_3: {
    statics: [
      makeQ('Welcher Zusammenhang gilt in jedem Kreis zwischen dem Radius r und dem Durchmesser d?', 'Der Durchmesser ist genau doppelt so lang wie der Radius (d = 2 · r).', ['Der Radius ist doppelt so lang wie der Durchmesser.', 'Radius und Durchmesser sind immer gleich lang.', 'Der Durchmesser ist viermal so lang wie der Radius.'], 'Der Radius geht vom Mittelpunkt zum Rand, der Durchmesser einmal komplett durch den Mittelpunkt von Rand zu Rand!', 'Es gilt immer d = 2 · r bzw. r = d : 2.')
    ],
    gens: [
      (rng) => {
        const r = randInt(rng, 3, 24);
        const askD = rng() < 0.5;
        return askD
          ? makeQ(`Du stellst deinen Zirkel auf den Radius r = ${r} cm ein. Welchen Durchmesser d hat der gezeichnete Kreis?`, `${2 * r} cm`, [`${r} cm`, `${r + 2} cm`, `${4 * r} cm`], 'Der Durchmesser ist doppelt so groß wie der Radius!', `d = 2 · ${r} cm = ${2 * r} cm.`)
          : makeQ(`Ein Kreis hat den Durchmesser d = ${2 * r} cm. Auf welchen Radius r musst du den Zirkel einstellen?`, `${r} cm`, [`${4 * r} cm`, `${2 * r - 2} cm`, `${2 * r} cm`], 'Halbiere den Durchmesser!', `r = ${2 * r} cm : 2 = ${r} cm.`);
      },
      (rng) => {
        const mapCm = randInt(rng, 2, 9);
        const scale = pick(rng, [100, 1000, 10000]);
        const realM = (mapCm * scale) / 100;
        return makeQ(
          `Maßstab 1 : ${scale.toLocaleString('de-DE')}: Auf dem Plan ist ein Weg ${mapCm} cm lang. Wie viele Meter ist er in Wirklichkeit lang?`,
          `${realM} m`, [`${realM * 10} m`, `${Math.max(1, realM / 10)} m`, `${mapCm * scale} m`],
          `1 cm auf der Karte entspricht ${scale} cm = ${scale / 100} m in echt!`,
          `${mapCm} · ${scale / 100} m = ${realM} m.`
        );
      }
    ]
  },
  ma_4_4: {
    statics: [
      makeQ('Wie viele Milliliter (ml) entsprechen einem dreiviertel Liter (3/4 l)?', '750 ml', ['340 ml', '500 ml', '250 ml'], '1 Liter = 1.000 ml, also ist 1/4 Liter = 250 ml!', '3 · 250 ml = 750 ml.')
    ],
    gens: [
      (rng) => {
        const l = randInt(rng, 1, 5);
        const frac = pick(rng, [{ t: '1/2', ml: 500 }, { t: '1/4', ml: 250 }, { t: '3/4', ml: 750 }]);
        const tot = l * 1000 + frac.ml;
        return makeQ(
          `Hohlmaße: Wie viele Milliliter sind ${l} Ganze und ${frac.t} Liter zusammen?`,
          `${tot} ml`, [`${l * 100 + frac.ml} ml`, `${tot - 250} ml`, `${tot + 250} ml`],
          `1 l = 1.000 ml und ${frac.t} l = ${frac.ml} ml!`,
          `${l * 1000} ml + ${frac.ml} ml = ${tot} ml.`
        );
      },
      (rng) => {
        const shirts = randInt(rng, 2, 5), pants = randInt(rng, 2, 5);
        return makeQ(
          `Baumdiagramm: Leo hat ${shirts} verschiedene T-Shirts und ${pants} verschiedene Hosen. Wie viele unterschiedliche Outfits kann er kombinieren?`,
          `${shirts * pants} Möglichkeiten`, [`${shirts + pants} Möglichkeiten`, `${shirts * pants + 2} Möglichkeiten`, `${2 * (shirts + pants)} Möglichkeiten`],
          'Zu jedem T-Shirt passen alle Hosen – multipliziere die Anzahlen!',
          `Nach der Produktregel im Baumdiagramm gibt es ${shirts} · ${pants} = ${shirts * pants} Kombinationen.`
        );
      }
    ]
  },

  // ---------------- KLASSE 5 ----------------
  ma_5_1: {
    statics: [
      makeQ('Welches Rechengesetz erlaubt es, 7 · 98 geschickt als 7 · (100 − 2) = 700 − 14 = 686 zu berechnen?', 'Das Distributivgesetz (Verteilungsgesetz)', ['Das Kommutativgesetz (Vertauschungsgesetz)', 'Das Assoziativgesetz (Verbindungsgesetz)', 'Die Quersummenregel'], 'Ein Faktor wird auf eine Summe oder Differenz in der Klammer „verteilt“!', 'a · (b − c) = a · b − a · c ist das Distributivgesetz.'),
      makeQ('Warum ist die Zahl 1 per Definition KEINE Primzahl?', 'Weil eine Primzahl genau zwei verschiedene Teiler haben muss (1 und sich selbst), die 1 hat aber nur einen Teiler.', ['Weil alle Primzahlen gerade Zahlen sein müssen.', 'Weil 1 durch jede andere Zahl ohne Rest teilbar ist.', 'Weil Primzahlen erst ab 10 beginnen.'], 'Wie viele verschiedene Teiler hat die 2 (1 und 2) im Vergleich zur 1?', 'Primzahlen besitzen genau zwei Teiler. Damit die Primfaktorzerlegung eindeutig bleibt, gehört die 1 nicht dazu.'),
      makeQ('Woran erkennt man sofort, ob eine natürliche Zahl ohne Rest durch 3 teilbar ist?', 'Ihre Quersumme (Summe aller Ziffern) ist durch 3 teilbar.', ['Ihre letzte Ziffer ist eine 3, 6 oder 9.', 'Sie ist eine ungerade Zahl größer als 10.', 'Ihre letzten beiden Ziffern sind gleich.'], 'Teste die 51: Letzte Ziffer ist 1, aber 5 + 1 = 6, und 51 : 3 = 17!', 'Eine Zahl ist genau dann durch 3 (bzw. 9) teilbar, wenn ihre Quersumme durch 3 (bzw. 9) teilbar ist.')
    ],
    gens: [
      (rng) => {
        const base = randInt(rng, 2, 6), exp = randInt(rng, 2, base <= 3 ? 4 : 3);
        const val = Math.pow(base, exp);
        return makeQ(
          `Potenzschreibweise: Welchen Wert hat die Potenz ${base}^${exp}?`,
          `${val}`, [`${base * exp}`, `${Math.pow(exp, base)}`, `${val + base}`],
          `${base}^${exp} bedeutet, dass die Basis ${base} genau ${exp}-mal als Faktor mit sich selbst multipliziert wird!`,
          `${base}^${exp} = ${Array(exp).fill(base).join(' · ')} = ${val}.`
        );
      },
      (rng) => {
        const pairs = [[6, 8, 24], [4, 6, 12], [8, 12, 24], [6, 9, 18], [10, 15, 30], [9, 12, 36], [12, 18, 36]];
        const [a, b, kgv] = pick(rng, pairs);
        const ggt = (a * b) / kgv;
        const askKgv = rng() < 0.5;
        return askKgv
          ? makeQ(`Bestimme das kleinste gemeinsame Vielfache kgV(${a}; ${b})!`, `${kgv}`, [`${a * b}`, `${ggt}`, `${kgv * 2}`], `Gehe die Vielfachen der größeren Zahl (${Math.max(a, b)}) durch!`, `Das kleinste gemeinsame Vielfache von ${a} und ${b} ist ${kgv}.`)
          : makeQ(`Bestimme den größten gemeinsamen Teiler ggT(${a}; ${b})!`, `${ggt}`, [`${kgv}`, `${ggt * 2}`, `1`], `Welche größte Zahl teilt sowohl ${a} als auch ${b} ohne Rest?`, `Der größte gemeinsame Teiler von ${a} und ${b} ist ${ggt}.`);
      }
    ]
  },
  ma_5_2: {
    statics: [
      makeQ('Was gibt der NENNER (unten) und was der ZÄHLER (oben) eines Bruchs an?', 'Der Nenner gibt an, in wie viele gleiche Teile das Ganze geteilt wird; der Zähler zählt die ausgewählten Teile.', ['Der Zähler steht unten und der Nenner oben über dem Bruchstrich.', 'Beide Zahlen werden einfach miteinander addiert.', 'Der Nenner gibt die Ganzen vor dem Komma an.'], 'Merke: Unten NENNT der Nenner die Art der Stücke (z. B. Achtel), oben ZÄHLT der Zähler sie!', 'Bei 3/8 wurde das Ganze in 8 gleiche Teile geteilt (Nenner) und 3 davon genommen (Zähler).')
    ],
    gens: [
      (rng) => {
        const z = randInt(rng, 1, 5), n = randInt(rng, z + 1, 8), k = randInt(rng, 2, 6);
        return makeQ(
          `Erweitere den Bruch ${z}/${n} mit der Zahl ${k}!`,
          `${z * k}/${n * k}`, [`${z * k}/${n}`, `${z + k}/${n + k}`, `${z}/${n * k}`],
          'Beim Erweitern werden Zähler UND Nenner mit derselben Zahl multipliziert!',
          `(${z} · ${k}) / (${n} · ${k}) = ${z * k}/${n * k}.`
        );
      },
      (rng) => {
        const whole = pick(rng, [24, 30, 36, 40, 48, 60, 100]);
        const d = pick(rng, [2, 3, 4, 5, 6].filter(x => whole % x === 0));
        const z = randInt(rng, 1, d - 1);
        const res = (whole / d) * z;
        return makeQ(
          `Berechne den Anteil: Wie viel sind ${z}/${d} von ${whole} Schülern?`,
          `${res} Schüler`, [`${whole / d} Schüler`, `${res + whole / d} Schüler`, `${Math.round(whole / z)} Schüler`],
          `Teile ${whole} zuerst durch den Nenner ${d} und multipliziere dann mit dem Zähler ${z}!`,
          `1/${d} von ${whole} sind ${whole / d}, also sind ${z}/${d} genau ${z} · ${whole / d} = ${res} Schüler.`
        );
      }
    ]
  },
  ma_5_3: {
    statics: [
      makeQ('Ein Winkel misst 125°. Um welche Winkelart handelt es sich?', 'Um einen stumpfen Winkel (zwischen 90° und 180°)', ['Um einen spitzen Winkel (kleiner als 90°)', 'Um einen rechten Winkel (genau 90°)', 'Um einen überstumpfen Winkel (zwischen 180° und 360°)'], 'Vergleiche 125° mit einem rechten Winkel (90°) und einem gestreckten Winkel (180°)!', 'Winkel zwischen 90° und 180° heißen stumpfe Winkel.'),
      makeQ('Was gibt die erste und was die zweite Zahl bei den Koordinaten P(4 | 7) im Koordinatensystem an?', '4 Schritte nach rechts auf der x-Achse, dann 7 Schritte nach oben auf der y-Achse.', ['4 Schritte nach oben, dann 7 Schritte nach rechts.', 'Beide Schritte werden auf derselben Achse addiert.', '4 cm Abstand vom Rand des Heftes.'], 'Eselsbrücke: Erst zur Haustür laufen (rechts = x), dann die Treppe hochsteigen (oben = y)!', 'In P(x | y) ist die erste Zahl die Rechtsachse (x) und die zweite Zahl die Hochachse (y).')
    ],
    gens: [
      (rng) => {
        const a = randInt(rng, 3, 12), b = randInt(rng, 2, 10);
        const area = a * b, u = 2 * (a + b);
        return makeQ(
          `Ein Rechteck hat die Seitenlängen a = ${a} cm und b = ${b} cm. Wie groß ist sein Flächeninhalt A?`,
          `${area} cm²`, [`${u} cm²`, `${a + b} cm²`, `${area * 2} cm²`],
          'Flächeninhalt vom Rechteck: Länge mal Breite (A = a · b), nicht mit dem Umfang verwechseln!',
          `A = ${a} cm · ${b} cm = ${area} cm².`
        );
      },
      (rng) => {
        const a = randInt(rng, 2, 8), b = randInt(rng, 2, 6), c = randInt(rng, 2, 5);
        const v = a * b * c;
        return makeQ(
          `Ein Quader ist ${a} cm lang, ${b} cm breit und ${c} cm hoch. Welches Volumen V besitzt er?`,
          `${v} cm³`, [`${2 * (a * b + b * c + a * c)} cm³`, `${a + b + c} cm³`, `${a * b + c} cm³`],
          'Volumen des Quaders: V = a · b · c!',
          `V = ${a} cm · ${b} cm · ${c} cm = ${v} cm³.`
        );
      }
    ]
  },
  ma_5_4: {
    statics: [
      makeQ('Welcher Umrechnungsfaktor gilt zwischen benachbarten FLÄCHENeinheiten (z. B. von m² zu dm² oder von dm² zu cm²)?', 'Faktor 100 (z. B. 1 m² = 100 dm²)', ['Faktor 10 (wie bei Längeneinheiten)', 'Faktor 1.000 (wie bei Volumeneinheiten)', 'Faktor 60 (wie bei Zeiteinheiten)'], 'Ein Quadrat mit 10 dm × 10 dm Kantenlänge enthält 10 · 10 = 100 Quadratdezimeter!', 'Bei Flächeneinheiten ist die Umrechnungszahl zur Nachbareinheit immer 100, bei Volumeneinheiten 1.000.'),
      makeQ('Welchem Rauminhalt in Kubikdezimetern bzw. Kubikzentimetern entspricht genau 1 Liter Milch?', '1 dm³ (= 1.000 cm³)', ['1 m³ (= 1.000 dm³)', '1 cm³ (= 1.000 mm³)', '100 dm³'], 'Ein Würfel mit 10 cm (= 1 dm) Kantenlänge fasst exakt 1 Liter!', '1 Liter entspricht genau 1 dm³ bzw. 1.000 cm³ (1 ml = 1 cm³).')
    ],
    gens: [
      (rng) => {
        const min = randInt(rng, 3, 19), span = randInt(rng, 7, 25);
        const max = min + span;
        const mid1 = min + randInt(rng, 1, span - 1), mid2 = min + randInt(rng, 1, span - 1);
        return makeQ(
          `Bestimme die Spannweite der Messreihe: ${mid1} °C, ${max} °C, ${min} °C, ${mid2} °C!`,
          `${span} °C`, [`${max} °C`, `${max + min} °C`, `${Math.abs(mid1 - mid2) || 2} °C`],
          'Spannweite = Maximum (größter Wert) minus Minimum (kleinster Wert)!',
          `Maximum = ${max} °C, Minimum = ${min} °C → Spannweite = ${max} − ${min} = ${span} °C.`
        );
      }
    ]
  },

  // ---------------- KLASSE 6 ----------------
  ma_6_1: {
    statics: [
      makeQ('Wie dividiert man einen Bruch durch einen zweiten Bruch (z. B. 3/4 : 2/5)?', 'Man multipliziert den ersten Bruch mit dem Kehrwert des zweiten Bruchs (3/4 · 5/2).', ['Man teilt Zähler durch Zähler und macht beide gleichnamig.', 'Man dreht den ersten Bruch um und addiert den zweiten.', 'Man zieht den zweiten Zähler vom ersten Zähler ab.'], 'Merksatz: Durch einen Bruch wird dividiert, indem man mit seinem Kehrwert multipliziert!', '3/4 : 2/5 = 3/4 · 5/2 = 15/8.')
    ],
    gens: [
      (rng) => {
        const pairs = [[1, 2, 1, 3], [1, 4, 1, 3], [2, 3, 1, 6], [3, 4, 1, 8], [2, 5, 3, 10], [1, 2, 2, 5]];
        const [a, b, c, d] = pick(rng, pairs);
        const hn = (b * d) / ((function gcd(x, y) { return y ? gcd(y, x % y) : x; })(b, d));
        const num = a * (hn / b) + c * (hn / d);
        const g = (function gcd(x, y) { return y ? gcd(y, x % y) : x; })(num, hn);
        return makeQ(
          `Addiere die Brüche und kürze vollständig: ${a}/${b} + ${c}/${d} = ?`,
          `${num / g}/${hn / g}`, [`${a + c}/${b + d}`, `${num / g + 1}/${hn / g}`, `${a * c}/${hn}`],
          `Bringe beide Brüche zuerst auf den gemeinsamen Hauptnenner ${hn} (niemals Nenner + Nenner rechnen)!`,
          `${a * (hn / b)}/${hn} + ${c * (hn / d)}/${hn} = ${num}/${hn} = ${num / g}/${hn / g}.`
        );
      },
      (rng) => {
        const a = randInt(rng, 1, 5), b = randInt(rng, 2, 7), c = randInt(rng, 1, 5), d = randInt(rng, 2, 7);
        const num = a * c, den = b * d;
        const g = (function gcd(x, y) { return y ? gcd(y, x % y) : x; })(num, den);
        return makeQ(
          `Multipliziere und kürze vollständig: ${a}/${b} · ${c}/${d} = ?`,
          `${num / g}/${den / g}`, [`${a + c}/${b + d}`, `${(a * d) / ((function gcd(x, y) { return y ? gcd(y, x % y) : x; })(a * d, b * c))}/${(b * c) / ((function gcd(x, y) { return y ? gcd(y, x % y) : x; })(a * d, b * c))}`, `${(num / g) + 1}/${den / g}`],
          'Zähler mal Zähler, Nenner mal Nenner – und anschließend kürzen!',
          `(${a} · ${c}) / (${b} · ${d}) = ${num}/${den} = ${num / g}/${den / g}.`
        );
      }
    ]
  },
  ma_6_2: {
    statics: [
      makeQ('Welcher Dezimalzahl entspricht der Bruch 3/8?', '0,375', ['0,38', '0,625', '0,325'], '1/8 ist die Hälfte von 1/4 (= 0,25), also 0,125!', '1/8 = 0,125, daher sind 3/8 = 3 · 0,125 = 0,375.')
    ],
    gens: [
      (rng) => {
        const aTenths = randInt(rng, 2, 15), bTenths = randInt(rng, 2, 9);
        const prod = (aTenths * bTenths) / 100;
        return makeQ(
          `Dezimalzahlen multiplizieren: ${fmtDE(aTenths / 10)} · ${fmtDE(bTenths / 10)} = ?`,
          fmtDE(prod, 2), [fmtDE(prod * 10, 2), fmtDE(prod / 10, 3), fmtDE((aTenths + bTenths) / 10, 2)],
          `Rechne ${aTenths} · ${bTenths} = ${aTenths * bTenths} und setze insgesamt 2 Nachkommastellen!`,
          `Beide Faktoren haben je eine Nachkommastelle → das Ergebnis hat zwei Nachkommastellen: ${fmtDE(prod, 2)}.`
        );
      },
      (rng) => {
        const x = randInt(rng, 2, 14), m = randInt(rng, 2, 7), b = randInt(rng, 1, 15);
        const rhs = m * x + b;
        return makeQ(
          `Löse die Gleichung nach x auf: ${m} · x + ${b} = ${rhs}`,
          `x = ${x}`, [`x = ${x + 2}`, `x = ${rhs - b}`, `x = ${Math.max(1, x - 1)}`],
          `Ziehe zuerst ${b} auf beiden Seiten ab und teile dann durch ${m}!`,
          `${m}·x = ${rhs - b}  ⇒  x = ${rhs - b} : ${m} = ${x}.`
        );
      }
    ]
  },
  ma_6_3: {
    statics: [
      makeQ('Wie groß ist die Summe der drei Innenwinkel α + β + γ in JEDEM ebenen Dreieck?', 'Immer 180°', ['Immer 360°', 'Immer 90°', 'Je nach Größe des Dreiecks unterschiedlich'], 'Legt man die drei abgerissenen Ecken eines Papierdreiecks aneinander, bilden sie einen gestreckten Winkel!', 'Der Innenwinkelsummensatz besagt: In jedem Dreieck gilt α + β + γ = 180°.'),
      makeQ('Was gilt für Scheitelwinkel und was für Nebenwinkel an zwei sich schneidenden Geraden?', 'Scheitelwinkel sind gleich groß; Nebenwinkel ergänzen sich zu 180°.', ['Scheitelwinkel ergänzen sich zu 90°; Nebenwinkel sind gleich groß.', 'Beide Winkelarten sind immer genau 90° groß.', 'Nebenwinkel ergänzen sich immer zu 360°.'], 'Nebenwinkel bilden zusammen eine gerade Linie (gestreckter Winkel = 180°)!', 'Gegenüberliegende Scheitelwinkel sind gleich groß, nebeneinanderliegende Nebenwinkel ergeben zusammen 180°.')
    ],
    gens: [
      (rng) => {
        const a = randInt(rng, 25, 85), b = randInt(rng, 30, 80);
        const c = 180 - a - b;
        return makeQ(
          `In einem Dreieck sind α = ${a}° und β = ${b}° bekannt. Wie groß ist der dritte Innenwinkel γ?`,
          `${c}°`, [`${180 - a}°`, `${360 - a - b}°`, `${c + 10}°`],
          'Nutze die Innenwinkelsumme 180° im Dreieck!',
          `γ = 180° − ${a}° − ${b}° = ${c}°.`
        );
      }
    ]
  },
  ma_6_4: {
    statics: [
      makeQ('Woran erkennt man im Koordinatensystem den Graphen einer direkt proportionalen Zuordnung?', 'Es ist eine Halbgerade (Ursprungsgerade), die durch den Nullpunkt (0 | 0) verläuft.', ['Es ist eine Kurve, die die Achsen niemals berührt.', 'Es ist eine waagerechte Linie parallel zur x-Achse.', 'Der Graph fällt von links oben nach rechts unten.'], 'Bei Menge 0 ist auch der Preis 0 – und doppelte Menge kostet doppelt so viel!', 'Proportionale Zuordnungen sind quotientengleich (y/x = konstant) und bilden eine Ursprungsgerade.')
    ],
    gens: [
      (rng) => {
        const unitPrice = pick(rng, [1.5, 2, 2.5, 3, 4]);
        const n1 = randInt(rng, 3, 6), n2 = randInt(rng, 7, 12);
        return makeQ(
          `Dreisatz: ${n1} kg Äpfel kosten ${fmtDE(n1 * unitPrice)} €. Wie viel kosten ${n2} kg derselben Sorte?`,
          `${fmtDE(n2 * unitPrice)} €`, [`${fmtDE((n2 + 1) * unitPrice)} €`, `${fmtDE(n2 * unitPrice - 1)} €`, `${fmtDE(n1 * unitPrice + n2)} €`],
          `Berechne erst den Preis für 1 kg (${fmtDE(n1 * unitPrice)} : ${n1} = ${fmtDE(unitPrice)} €)!`,
          `1 kg kostet ${fmtDE(unitPrice)} €, also kosten ${n2} kg genau ${n2} · ${fmtDE(unitPrice)} € = ${fmtDE(n2 * unitPrice)} €.`
        );
      },
      (rng) => {
        const tot = pick(rng, [20, 25, 40, 50, 100]);
        const hits = randInt(rng, 3, tot - 3);
        const dec = hits / tot;
        return makeQ(
          `Bei ${tot} Würfen fällt ${hits}-mal „Kopf“. Wie groß ist die relative Häufigkeit als Dezimalzahl?`,
          fmtDE(dec, 2), [fmtDE(1 - dec, 2), fmtDE(dec / 10, 3), `${hits},0`],
          `Relative Häufigkeit = absolute Häufigkeit (${hits}) geteilt durch Gesamtzahl (${tot})!`,
          `${hits} / ${tot} = ${hits * (100 / tot)} / 100 = ${fmtDE(dec, 2)}.`
        );
      }
    ]
  },

  // ---------------- KLASSE 7 ----------------
  ma_7_1: {
    statics: [
      makeQ('Was versteht man unter dem Betrag |a| einer rationalen Zahl (z. B. |−7,5|)?', 'Ihren Abstand zur Zahl 0 auf der Zahlengeraden (er ist niemals negativ, also 7,5).', ['Immer ihre Gegenzahl mit negativem Vorzeichen.', 'Das Quadrat der Zahl.', 'Den Kehrwert der Zahl.'], 'Ein Abstand auf der Zahlengeraden kann nicht negativ sein!', 'Sowohl |−7,5| als auch |+7,5| haben den Abstand 7,5 zur Null.'),
      makeQ('In welchem Quadranten des Koordinatensystems liegt der Punkt P(−4 | +3)?', 'Im II. Quadranten (links oben)', ['Im I. Quadranten (rechts oben)', 'Im III. Quadranten (links unten)', 'Im IV. Quadranten (rechts unten)'], 'Die Quadranten werden gegen den Uhrzeigersinn ab rechts oben (I) nummeriert!', 'x negativ (links) und y positiv (oben) ist der II. Quadrant.')
    ],
    gens: [
      (rng) => {
        const a = -randInt(rng, 3, 18), b = -randInt(rng, 2, 15);
        const sub = rng() < 0.5;
        const res = sub ? a - b : a + b;
        return makeQ(
          `Rationale Zahlen: Berechne (${a}) ${sub ? '−' : '+'} (${b})!`,
          `${res}`, [`${-res}`, `${sub ? a + b : a - b}`, `${res - 2}`],
          sub ? `Minus eine negative Zahl bedeutet Plus die Gegenzahl: ${a} + ${-b}!` : 'Zwei negative Summanden addieren: Beträge addieren, Minuszeichen behalten!',
          `(${a}) ${sub ? '−' : '+'} (${b}) = ${res}.`
        );
      },
      (rng) => {
        const a = pick(rng, [-9, -8, -7, -6, -5, -4, -3, 3, 4, 5, 6, 7, 8]);
        const b = pick(rng, [-8, -6, -5, -4, -3, -2]);
        const prod = a * b;
        return makeQ(
          `Vorzeichenregel bei der Multiplikation: Was ergibt (${a}) · (${b})?`,
          `${prod}`, [`${-prod}`, `${a + b}`, `${prod + a}`],
          'Gleiche Vorzeichen ergeben Plus (− · − = +), verschiedene Vorzeichen ergeben Minus!',
          `(${a}) · (${b}) = ${prod}.`
        );
      }
    ]
  },
  ma_7_2: {
    statics: [
      makeQ('Welche Eigenschaft kennzeichnet eine antiproportionale (indirekt proportionale) Zuordnung?', 'Sie ist produktgleich (x · y = konstant): Verdoppelt man x, halbiert sich y.', ['Sie ist quotientengleich (y : x = konstant) und bildet eine Ursprungsgerade.', 'Verdoppelt man x, verdoppelt sich auch y.', 'Bei x = 0 hat y immer den Wert 0.'], 'Denke an Bauarbeiter und Bauzeit: Doppelte Arbeiterzahl → halbe Zeit!', 'Bei Antiproportionalität bleibt das Produkt aus beiden Größen konstant; der Graph ist eine Hyperbel.')
    ],
    gens: [
      (rng) => {
        const G = pick(rng, [80, 120, 150, 200, 250, 300, 400, 500]);
        const p = pick(rng, [5, 10, 15, 20, 25, 30, 40]);
        const W = (G * p) / 100;
        return makeQ(
          `Prozentrechnung: Wie viel sind ${p} % von ${G} €?`,
          `${fmtDE(W)} €`, [`${fmtDE(G - W)} €`, `${fmtDE(W * 2)} €`, `${fmtDE(W + 10)} €`],
          `Rechne über 10 % (${fmtDE(G / 10)} €) oder mit W = G · p / 100!`,
          `${p} % von ${G} € = ${G} · ${p} / 100 = ${fmtDE(W)} €.`
        );
      },
      (rng) => {
        const workers1 = pick(rng, [3, 4, 6]), days1 = pick(rng, [6, 8, 12]);
        const totalWork = workers1 * days1;
        const workers2 = pick(rng, [2, 3, 4, 6, 8, 9, 12].filter(w => w !== workers1 && totalWork % w === 0));
        const days2 = totalWork / workers2;
        return makeQ(
          `Antiproportionaler Dreisatz: ${workers1} Bagger benötigen für eine Baugrube ${days1} Tage. Wie lange brauchen ${workers2} gleiche Bagger?`,
          `${days2} Tage`, [`${fmtDE((days1 / workers1) * workers2)} Tage`, `${days2 + 2} Tage`, `${Math.max(1, days2 - 1)} Tage`],
          `Gesamtarbeit = ${workers1} · ${days1} = ${totalWork} Baggertage (produktgleich)!`,
          `${totalWork} Baggertage : ${workers2} Bagger = ${days2} Tage.`
        );
      },
      (rng) => {
        const K = pick(rng, [400, 600, 800, 1000, 1500, 2000]);
        const p = pick(rng, [2, 3, 4, 5]);
        const Z = (K * p) / 100;
        return makeQ(
          `Jahreszinsen: Ein Guthaben von ${K} € wird ein Jahr lang mit ${p} % verzinst. Wie hoch sind die Zinsen Z?`,
          `${Z} €`, [`${Z * 10} €`, `${K + Z} €`, `${Z / 2} €`],
          'Jahreszinsen Z = Kapital K · Zinssatz p / 100!',
          `Z = ${K} € · ${p} / 100 = ${Z} €.`
        );
      }
    ]
  },
  ma_7_3: {
    statics: [
      makeQ('Was passiert beim Auflösen einer Minusklammer wie in a − (3x − 5)?', 'Alle Vor- und Rechenzeichen in der Klammer drehen sich um: a − 3x + 5.', ['Die Klammer fällt ohne Zeichenänderung einfach weg: a − 3x − 5.', 'Man multipliziert beide Glieder miteinander: a − 15x.', 'Nur das erste Zeichen ändert sich, das − 5 bleibt gleich.'], 'Ein Minus vor der Klammer wirkt wie der Faktor (−1) vor jedem Glied in der Klammer!', 'a − (3x − 5) = a + (−1)·3x + (−1)·(−5) = a − 3x + 5.')
    ],
    gens: [
      (rng) => {
        const x = randInt(rng, -6, 9);
        const a = randInt(rng, 4, 9), c = randInt(rng, 1, a - 1);
        const b = randInt(rng, -12, 12);
        const d = (a - c) * x + b;
        return makeQ(
          `Löse die lineare Gleichung: ${a}x ${b >= 0 ? '+ ' + b : '− ' + Math.abs(b)} = ${c}x ${d >= 0 ? '+ ' + d : '− ' + Math.abs(d)}`,
          `x = ${x}`, [`x = ${-x || 2}`, `x = ${x + 2}`, `x = ${x - 1}`],
          `Subtrahiere zuerst ${c}x auf beiden Seiten, sodass ${(a - c)}x allein auf einer Seite steht!`,
          `${a - c}x = ${d - b}  ⇒  x = ${d - b} : ${a - c} = ${x}.`
        );
      },
      (rng) => {
        const a = randInt(rng, 2, 7), b = randInt(rng, 1, 8), c = randInt(rng, 1, 5);
        return makeQ(
          `Fasse den Term vollständig zusammen: ${a}x + ${b} − ${c}x + 4`,
          `${a - c}x + ${b + 4}`, [`${a + c}x + ${b + 4}`, `${a - c + b + 4}x`, `${a - c}x + ${b - 4}`],
          'Fasse gleichartige Glieder getrennt zusammen: x-Glieder mit x-Gliedern, Zahlen mit Zahlen!',
          `(${a}x − ${c}x) + (${b} + 4) = ${a - c}x + ${b + 4}.`
        );
      }
    ]
  },
  ma_7_4: {
    statics: [
      makeQ('Was besagt der Satz des Thales?', 'Liegt Punkt C auf dem Halbkreis über der Strecke AB, so hat das Dreieck ABC bei C einen rechten Winkel (90°).', ['In jedem Dreieck schneiden sich die Seitenhalbierenden im rechten Winkel.', 'Zwei Dreiecke mit drei gleichen Winkeln sind immer kongruent (WWW).', 'Der Umkreismittelpunkt liegt immer außerhalb des Dreiecks.'], 'Die Strecke AB ist dabei der Durchmesser des Thaleskreises!', 'Jeder Peripheriewinkel über dem Halbkreisdurchmesser AB beträgt exakt 90°.'),
      makeQ('Warum gibt es KEINEN Kongruenzsatz „WWW“ (drei gleiche Winkel)?', 'Weil man ein Dreieck maßstäblich vergrößern kann, ohne seine Winkel zu verändern (nur ähnlich, nicht kongruent).', ['Weil die Winkelsumme dann größer als 180° wäre.', 'Weil man höchstens zwei Winkel in einem Dreieck messen kann.', 'Weil solche Dreiecke überhaupt nicht konstruierbar sind.'], 'Vergleiche dein kleines Geodreieck im Etui mit dem riesigen Geodreieck an der Tafel!', 'Gleiche Winkel garantieren nur Ähnlichkeit; für Kongruenz muss mindestens eine Seitenlänge festliegen (SSS, SWS, WSW, SSWg).')
    ],
    gens: [
      (rng) => {
        const m = randInt(rng, 4, 15);
        const vals = [m - 3, m - 1, m, m + 1, m + 3];
        return makeQ(
          `Berechne das arithmetische Mittel (Durchschnitt) der fünf Werte: ${vals[2]}, ${vals[0]}, ${vals[4]}, ${vals[1]}, ${vals[3]}!`,
          `${m}`, [`${m + 1}`, `${vals[4] - vals[0]}`, `${m * 5}`],
          'Addiere alle fünf Werte und teile die Summe durch 5!',
          `Die Summe ist ${vals.reduce((s, v) => s + v, 0)}, geteilt durch 5 ergibt den Mittelwert ${m}.`
        );
      }
    ]
  },

  // ---------------- KLASSE 8 ----------------
  ma_8_1: {
    statics: [
      makeQ('Wie lautet die 3. binomische Formel für (a + b) · (a − b)?', 'a² − b²', ['a² + 2ab + b²', 'a² − 2ab + b²', 'a² + b²'], 'Beim Ausmultiplizieren heben sich −ab und +ab gegenseitig auf!', '(a + b)(a − b) = a² − ab + ab − b² = a² − b².')
    ],
    gens: [
      (rng) => {
        const k = randInt(rng, 2, 9);
        const second = rng() < 0.5;
        return makeQ(
          `Wende die ${second ? '2.' : '1.'} binomische Formel an: (x ${second ? '−' : '+'} ${k})² = ?`,
          `x² ${second ? '−' : '+'} ${2 * k}x + ${k * k}`,
          [`x² ${second ? '−' : '+'} ${k * k}`, `x² ${second ? '−' : '+'} ${k}x + ${k * k}`, `x² ${second ? '+' : '−'} ${2 * k}x − ${k * k}`],
          'Vergiss das gemischte Doppelglied 2·a·b in der Mitte nicht!',
          `(x ${second ? '−' : '+'} ${k})² = x² ${second ? '−' : '+'} 2·x·${k} + ${k}² = x² ${second ? '−' : '+'} ${2 * k}x + ${k * k}.`
        );
      },
      (rng) => {
        const k = randInt(rng, 2, 12);
        return makeQ(
          `Faktorisiere mithilfe der 3. binomischen Formel: x² − ${k * k} = ?`,
          `(x + ${k})(x − ${k})`, [`(x − ${k})²`, `(x + ${k})²`, `x(x − ${k * k})`],
          `Erkenne die Differenz zweier Quadrate: ${k * k} = ${k}²!`,
          `x² − ${k}² = (x + ${k})(x − ${k}).`
        );
      }
    ]
  },
  ma_8_2: {
    statics: [
      makeQ('Was geben m und b in der linearen Funktionsgleichung f(x) = m · x + b geometrisch an?', 'm ist die Steigung der Geraden, b ist der y-Achsenabschnitt (Schnittpunkt mit der y-Achse bei (0 | b)).', ['m ist die Nullstelle auf der x-Achse und b ist die Steigung.', 'Beide Werte geben die Koordinaten des Ursprungs an.', 'b gibt an, um wie viel die Gerade pro Schritt nach rechts steigt.'], 'Setze x = 0 ein: Dann bleibt f(0) = b übrig!', 'b ist der Startwert auf der y-Achse und m gibt die Änderung Δy pro Schritt Δx = 1 nach rechts an.')
    ],
    gens: [
      (rng) => {
        const m = pick(rng, [-4, -3, -2, -1, 1, 2, 3, 4]);
        const nst = randInt(rng, -6, 6);
        const b = -m * nst;
        return makeQ(
          `Berechne die Nullstelle der linearen Funktion f(x) = ${m}x ${b >= 0 ? '+ ' + b : '− ' + Math.abs(b)}!`,
          `x = ${nst}`, [`x = ${b}`, `x = ${-nst || 1}`, `x = ${nst + 2}`],
          'Nullstelle bedeutet f(x) = 0 setzen und nach x auflösen!',
          `${m}x ${b >= 0 ? '+ ' + b : '− ' + Math.abs(b)} = 0  ⇒  ${m}x = ${-b}  ⇒  x = ${nst}.`
        );
      },
      (rng) => {
        const x = randInt(rng, 1, 7), y = randInt(rng, 1, 7);
        const sum = x + y, diff = x - y;
        return makeQ(
          `Löse das LGS: (I) x + y = ${sum}  und  (II) x − y = ${diff}`,
          `x = ${x} und y = ${y}`, [`x = ${y} und y = ${x + 1}`, `x = ${x + 1} und y = ${y - 1}`, `x = ${sum} und y = ${diff}`],
          'Addiere beide Gleichungen (Additionsverfahren): +y und −y fallen sofort weg!',
          `(I)+(II) liefert 2x = ${sum + diff} ⇒ x = ${x}, und damit y = ${sum} − ${x} = ${y}.`
        );
      }
    ]
  },
  ma_8_3: {
    statics: [
      makeQ('Wie lautet die Formel für den Umfang U und den Flächeninhalt A eines Kreises mit Radius r?', 'U = 2 · π · r  und  A = π · r²', ['U = π · r²  und  A = 2 · π · r', 'U = π · r  und  A = 2 · π · r²', 'U = 4 · r  und  A = r²'], 'Achte auf die Einheit: Für die Fläche (cm²) muss der Radius quadriert werden (r²)!', 'Kreisumfang U = 2·π·r (= π·d) und Kreisfläche A = π·r².')
    ],
    gens: [
      (rng) => {
        const g = randInt(rng, 4, 14), h = randInt(rng, 2, 10);
        const area = (g * h) / 2;
        return makeQ(
          `Ein Dreieck hat die Grundseite g = ${g} cm und die zugehörige Höhe h = ${h} cm. Wie groß ist sein Flächeninhalt A?`,
          `${fmtDE(area)} cm²`, [`${g * h} cm²`, `${g + h} cm²`, `${fmtDE(area / 2)} cm²`],
          'Ein Dreieck ist genau halb so groß wie das umschließende Rechteck/Parallelogramm: A = (g · h) / 2!',
          `A = (${g} cm · ${h} cm) / 2 = ${fmtDE(area)} cm².`
        );
      },
      (rng) => {
        const a = randInt(rng, 4, 12), c = randInt(rng, 2, 8), h = randInt(rng, 2, 8);
        const area = ((a + c) / 2) * h;
        return makeQ(
          `Ein Trapez hat die parallelen Seiten a = ${a} cm, c = ${c} cm und die Höhe h = ${h} cm. Berechne den Flächeninhalt A!`,
          `${fmtDE(area)} cm²`, [`${(a + c) * h} cm²`, `${a * c * h} cm²`, `${fmtDE(area + h)} cm²`],
          'Trapezformel: Mittlere Breite mal Höhe, also A = ((a + c) / 2) · h!',
          `A = ((${a} + ${c}) / 2) · ${h} = ${fmtDE((a + c) / 2)} · ${h} = ${fmtDE(area)} cm².`
        );
      }
    ]
  },
  ma_8_4: {
    statics: [
      makeQ('Welcher Anteil aller Datenwerte liegt bei einem Boxplot innerhalb der Box (zwischen unterem Quartil q₁ und oberem Quartil q₃)?', 'Etwa die mittleren 50 % der Daten', ['Genau alle 100 % der Daten', 'Nur der einzelne Mittelwert', 'Etwa 10 % der Daten'], 'Unterhalb von q₁ liegen 25 % und oberhalb von q₃ ebenfalls 25 % der Werte!', 'Die Box reicht vom 25-%-Quartil bis zum 75-%-Quartil und umfasst somit die mittleren 50 % der Stichprobe.'),
      makeQ('Wie lauten die beiden Pfadregeln für mehrstufige Zufallsexperimente im Baumdiagramm?', '1. Entlang eines Pfades werden Wahrscheinlichkeiten multipliziert; 2. mehrere günstige Pfade werden addiert.', ['Entlang eines Pfades wird addiert und verschiedene Pfade werden multipliziert.', 'Man zählt immer nur die Äste am Ende unabhängig von den Wahrscheinlichkeiten.', 'Alle Pfade werden voneinander subtrahiert.'], 'Produktregel längs des Pfades, Summenregel quer über die passenden Endpunkte!', 'Pfadmultiplikationsregel (entlang des Pfades ·) und Pfadadditionsregel (passende Pfade +).')
    ],
    gens: [
      (rng) => {
        const d = pick(rng, [4, 5, 10]);
        const r = randInt(rng, 1, d - 1);
        return makeQ(
          `Zweistufiges Ziehen MIT Zurücklegen: In einer Urne sind ${r} rote von insgesamt ${d} Kugeln. Wie groß ist die Wahrscheinlichkeit für „zweimal hintereinander Rot“?`,
          `${r * r}/${d * d}`, [`${2 * r}/${2 * d}`, `${2 * r}/${d}`, `${r * (r - 1)}/${d * (d - 1) || 1}`],
          `Mit Zurücklegen bleibt die Chance in beiden Zügen ${r}/${d} – nutze die Pfadmultiplikationsregel!`,
          `P(R, R) = (${r}/${d}) · (${r}/${d}) = ${r * r}/${d * d}.`
        );
      }
    ]
  },

  // ---------------- KLASSE 9 ----------------
  ma_9_1: {
    statics: [
      makeQ('Was bedeutet ein negativer Exponent wie a⁻ⁿ (für a ≠ 0)?', 'Den Kehrwert der positiven Potenz: a⁻ⁿ = 1 / aⁿ', ['Dass das Ergebnis automatisch negativ ist: −aⁿ', 'Dass die Basis mit (−n) multipliziert wird', 'Dass man die n-te Wurzel aus a zieht'], 'Denke an 10⁻² = 1/100 = 0,01!', 'Negative Exponenten stehen für den Kehrwert: a⁻ⁿ = 1 / aⁿ (das Ergebnis bleibt für a > 0 positiv!).'),
      makeQ('Warum ist √2 eine irrationale Zahl?', 'Weil sie sich nicht als Bruch ganzer Zahlen schreiben lässt (unendliche, nicht-periodische Dezimalzahl).', ['Weil es überhaupt keine Strecke der Länge √2 gibt.', 'Weil √2 eine negative Zahl ist.', 'Weil ihr Quadrat nicht genau 2 ergibt.'], 'Die Diagonale im Einheitsquadrat hat exakt die Länge √2 ≈ 1,4142135...', 'Irrationale Zahlen gehören zu den reellen Zahlen ℝ, lassen sich aber nicht als Bruch p/q darstellen.')
    ],
    gens: [
      (rng) => {
        const k = randInt(rng, 2, 7), rad = pick(rng, [2, 3, 5]);
        const inside = k * k * rad;
        return makeQ(
          `Teilweises Wurzelziehen: Vereinfache √${inside} so weit wie möglich!`,
          `${k}·√${rad}`, [`${k * k}·√${rad}`, `${rad}·√${k}`, `${k + rad}`],
          `Zerlege ${inside} mithilfe der Quadratzahl ${k * k}: √(${k * k} · ${rad})!`,
          `√${inside} = √${k * k} · √${rad} = ${k}·√${rad}.`
        );
      },
      (rng) => {
        const e1 = randInt(rng, -4, 6), e2 = randInt(rng, -3, 5);
        return makeQ(
          `Fasse mithilfe der Potenzgesetze zusammen: x^(${e1}) · x^(${e2}) = ?`,
          `x^(${e1 + e2})`, [`x^(${e1 * e2})`, `(2x)^(${e1 + e2})`, `x^(${e1 - e2})`],
          'Potenzen mit gleicher Basis multiplizieren: Basis behalten, Exponenten addieren!',
          `x^(${e1}) · x^(${e2}) = x^(${e1} + (${e2})) = x^(${e1 + e2}).`
        );
      }
    ]
  },
  ma_9_2: {
    statics: [
      makeQ('Welche Koordinaten hat der Scheitelpunkt S der Parabel f(x) = a · (x − d)² + e?', 'S(d | e)', ['S(−d | e)', 'S(d | −e)', 'S(a | e)'], 'Achte auf das umgekehrte Vorzeichen in der Klammer: Bei (x − 3)² + 5 liegt der Scheitel bei x = +3!', 'Aus der Scheitelpunktform f(x) = a(x − d)² + e liest man direkt S(d | e) ab.')
    ],
    gens: [
      (rng) => {
        const x1 = randInt(rng, -6, 2), x2 = randInt(rng, x1 + 1, 7);
        const p = -(x1 + x2), q = x1 * x2;
        return makeQ(
          `Bestimme die Lösungen der quadratischen Gleichung x² ${p >= 0 ? '+ ' + p : '− ' + Math.abs(p)}x ${q >= 0 ? '+ ' + q : '− ' + Math.abs(q)} = 0!`,
          `x₁ = ${x1} und x₂ = ${x2}`,
          [`x₁ = ${-x1} und x₂ = ${-x2}`, `x₁ = ${x1 - 1} und x₂ = ${x2 + 1}`, `Nur x = ${x2}`],
          'Nutze die p-q-Formel x₁,₂ = −p/2 ± √((p/2)² − q) oder den Satz von Vieta!',
          `Mit (x − (${x1}))·(x − (${x2})) = 0 ergeben sich die beiden Lösungen x₁ = ${x1} und x₂ = ${x2}.`
        );
      },
      (rng) => {
        const d = pick(rng, [-5, -4, -3, -2, 2, 3, 4, 5]), e = randInt(rng, -6, 6);
        return makeQ(
          `Gib den Scheitelpunkt S der Parabel f(x) = (x ${d > 0 ? '− ' + d : '+ ' + Math.abs(d)})² ${e >= 0 ? '+ ' + e : '− ' + Math.abs(e)} an!`,
          `S(${d} | ${e})`, [`S(${-d} | ${e})`, `S(${d} | ${-e})`, `S(${e} | ${d})`],
          'Welcher x-Wert macht das Innere der Klammer genau zu 0?',
          `Für x = ${d} wird die Klammer 0, der Funktionswert ist dann ${e} → S(${d} | ${e}).`
        );
      }
    ]
  },
  ma_9_3: {
    statics: [
      makeQ('Für welche Dreiecke gilt der Satz des Pythagoras a² + b² = c²?', 'Ausschließlich für rechtwinklige Dreiecke (wobei c die dem rechten Winkel gegenüberliegende Hypotenuse ist).', ['Für jedes beliebige Dreieck.', 'Nur für gleichseitige Dreiecke mit drei 60°-Winkeln.', 'Nur wenn c die kürzeste Seite des Dreiecks ist.'], 'Die längste Seite gegenüber dem 90°-Winkel heißt Hypotenuse!', 'Genau dann, wenn γ = 90° ist, gilt Kathete² + Kathete² = Hypotenuse².')
    ],
    gens: [
      (rng) => {
        const triples = [[3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 15, 17], [9, 12, 15], [12, 16, 20]];
        const [a, b, c] = pick(rng, triples);
        const askHyp = rng() < 0.6;
        return askHyp
          ? makeQ(`Rechtwinkliges Dreieck (γ = 90°): Die Katheten sind a = ${a} cm und b = ${b} cm. Wie lang ist die Hypotenuse c?`, `${c} cm`, [`${a + b} cm`, `${c + 2} cm`, `${Math.abs(b - a)} cm`], `Rechne c = √(${a}² + ${b}²) = √(${a * a} + ${b * b})!`, `c = √(${a * a + b * b}) = ${c} cm.`)
          : makeQ(`Rechtwinkliges Dreieck (γ = 90°): Gegeben sind Kathete a = ${a} cm und Hypotenuse c = ${c} cm. Berechne die Kathete b!`, `${b} cm`, [`${c - a} cm`, `${Math.round(Math.sqrt(a * a + c * c))} cm`, `${b + 2} cm`], `Stelle um: b = √(c² − a²) = √(${c}² − ${a}²)!`, `b = √(${c * c} − ${a * a}) = √${b * b} = ${b} cm.`);
      },
      (rng) => {
        const a = randInt(rng, 3, 9), h = pick(rng, [3, 6, 9, 12]);
        const v = (a * a * h) / 3;
        return makeQ(
          `Eine quadratische Pyramide hat die Grundkante a = ${a} cm und die Körperhöhe h = ${h} cm. Wie groß ist ihr Volumen V?`,
          `${v} cm³`, [`${a * a * h} cm³`, `${(a * a * h) / 2} cm³`, `${a * h} cm³`],
          'Spitzkörper-Formel: V = (1/3) · Grundfläche G · Höhe h!',
          `V = (1/3) · ${a}² · ${h} = (1/3) · ${a * a} · ${h} = ${v} cm³.`
        );
      }
    ]
  },
  ma_9_4: {
    statics: [
      makeQ('Was versteht man unter der bedingten Wahrscheinlichkeit P_A(B)?', 'Die Wahrscheinlichkeit für Ereignis B unter der Voraussetzung, dass A bereits eingetreten ist: P(A ∩ B) / P(A).', ['Immer einfach das Produkt P(A) · P(B) für beliebige Ereignisse.', 'Die Summe P(A) + P(B) in der Vierfeldertafel.', 'Die Wahrscheinlichkeit, dass weder A noch B eintritt.'], 'Die Grundmenge schränkt sich auf alle Fälle ein, in denen Bedingung A erfüllt ist!', 'Nach Definition gilt P_A(B) = P(A ∩ B) / P(A) (für P(A) > 0).')
    ],
    gens: [
      (rng) => {
        const n = randInt(rng, 3, 6);
        const fact = [1, 1, 2, 6, 24, 120, 720][n];
        return makeQ(
          `Kombinatorik: Auf wie viele verschiedene Reihenfolgen können sich ${n} Personen nebeneinander auf ${n} Stühle setzen (${n}!)?`,
          `${fact}`, [`${n * n}`, `${n * 2}`, `${fact / 2}`],
          `Für den 1. Stuhl gibt es ${n} Möglichkeiten, für den 2. noch ${n - 1}, ..., bis 1 (${n}-Fakultät)!`,
          `${n}! = ${Array.from({ length: n }, (_, i) => n - i).join(' · ')} = ${fact}.`
        );
      },
      (rng) => {
        const aTotal = pick(rng, [40, 50, 80, 100]);
        const ab = pick(rng, [10, 15, 20, 30].filter(v => v < aTotal));
        const pct = (ab / aTotal) * 100;
        return makeQ(
          `Vierfeldertafel: Von 200 Befragten erfüllen ${aTotal} das Merkmal A, und ${ab} Personen erfüllen A UND B gleichzeitig. Wie groß ist die bedingte Wahrscheinlichkeit P_A(B)?`,
          `${fmtDE(pct)} % (${ab}/${aTotal})`, [`${fmtDE((ab / 200) * 100)} % (${ab}/200)`, `${fmtDE((aTotal / 200) * 100)} %`, `${fmtDE(((aTotal - ab) / aTotal) * 100)} %`],
          `Teile P(A ∩ B) durch die Zeilensumme von A (${aTotal}), NICHT durch alle 200!`,
          `Unter der Bedingung A gilt P_A(B) = ${ab} / ${aTotal} = ${fmtDE(pct)} %.`
        );
      }
    ]
  },

  // ---------------- KLASSE 10 ----------------
  ma_10_1: {
    statics: [
      makeQ('Welcher Potenz mit rationalem Exponenten entspricht die n-te Wurzel ⁿ√(aᵐ) (für a > 0)?', 'a^(m/n)', ['a^(n/m)', 'a^(m − n)', '(m/n) · a'], 'Der Wurzelexponent n wandert immer in den NENNER des Exponenten!', 'Allgemein gilt ⁿ√(aᵐ) = a^(m/n), insbesondere √a = a^(1/2).'),
      makeQ('Woran erkennt man an der Basis b der Exponentialfunktion f(x) = a · bˣ (mit a > 0), ob exponentielles Wachstum oder Zerfall vorliegt?', 'Für b > 1 liegt Wachstum vor, für 0 < b < 1 exponentieller Zerfall.', ['Für b > 0 immer Wachstum, für b < 0 Zerfall.', 'Allein der Startwert a entscheidet über Wachstum oder Zerfall.', 'Für b > 2 Wachstum, zwischen 1 und 2 Zerfall.'], 'Was passiert beim wiederholten Multiplizieren mit 1,05 vs. mit 0,85?', 'b ist der Wachstumsfaktor: b > 1 vergrößert den Bestand in jedem Schritt, 0 < b < 1 verkleinert ihn.')
    ],
    gens: [
      (rng) => {
        const base = pick(rng, [2, 3, 4, 5, 10]), exp = randInt(rng, 2, base <= 3 ? 4 : 3);
        const val = Math.pow(base, exp);
        return makeQ(
          `Logarithmus bestimmen: Welchen Wert hat log_${base}(${val})?`,
          `${exp}`, [`${val / base}`, `${exp + 1}`, `${base * exp}`],
          `Frage dich: „${base} hoch WIE VIEL ergibt ${val}?“`,
          `Da ${base}^${exp} = ${val} gilt, ist log_${base}(${val}) = ${exp}.`
        );
      },
      (rng) => {
        const start = pick(rng, [100, 200, 500, 1000]);
        const steps = randInt(rng, 2, 4);
        const end = start * Math.pow(2, steps);
        return makeQ(
          `Eine Bakterienkultur startet mit ${start} Zellen und verdoppelt sich jede Stunde (f(t) = ${start} · 2ᵗ). Wie viele Zellen sind es nach ${steps} Stunden?`,
          `${end}`, [`${start + start * 2 * steps}`, `${start * 2 * steps}`, `${end / 2}`],
          `Rechne ${start} · 2^${steps} (also ${steps}-mal nacheinander verdoppeln)!`,
          `f(${steps}) = ${start} · 2^${steps} = ${start} · ${Math.pow(2, steps)} = ${end}.`
        );
      }
    ]
  },
  ma_10_2: {
    statics: [
      makeQ('Wie sind Sinus, Kosinus und Tangens eines spitzen Winkels α im rechtwinkligen Dreieck definiert?', 'sin(α) = Gegenkathete/Hypotenuse, cos(α) = Ankathete/Hypotenuse, tan(α) = Gegenkathete/Ankathete', ['sin(α) = Ankathete/Hypotenuse, cos(α) = Gegenkathete/Hypotenuse', 'sin(α) = Hypotenuse/Gegenkathete, tan(α) = Ankathete/Gegenkathete', 'Alle drei teilen eine Kathete durch den Umfang'], 'Eselsbrücke „GAGA – HühnerHof AG“ (G/H, A/H, G/A)!', 'Im rechtwinkligen Dreieck gilt sin = G/H, cos = A/H und tan = G/A.'),
      makeQ('Welchem Winkel im Bogenmaß (Radiant) entspricht ein Vollwinkel von 360° bzw. ein gestreckter Winkel von 180°?', '360° = 2π  und  180° = π', ['360° = π  und  180° = π/2', '360° = 4π  und  180° = 2π', '360° = 1  und  180° = 0,5'], 'Der Umfang des Einheitskreises (r = 1) beträgt 2 · π · 1 = 2π!', 'Am Einheitskreis gilt 180° ≙ π, 90° ≙ π/2 und 360° ≙ 2π.')
    ],
    gens: [
      (rng) => {
        const amp = randInt(rng, 2, 6);
        const b = pick(rng, [1, 2, 4]);
        const d = randInt(rng, -3, 4);
        const per = b === 1 ? '2π' : (b === 2 ? 'π' : 'π/2');
        return makeQ(
          `Welche Amplitude A und welche Periodenlänge p besitzt die Sinusfunktion f(x) = ${amp} · sin(${b === 1 ? 'x' : b + 'x'}) ${d >= 0 ? '+ ' + d : '− ' + Math.abs(d)}?`,
          `Amplitude A = ${amp}, Periode p = ${per}`,
          [`Amplitude A = ${Math.abs(d) || 1}, Periode p = ${2 * b}π`, `Amplitude A = ${amp}, Periode p = ${2 * b}π`, `Amplitude A = ${2 * amp}, Periode p = ${per}`],
          'Für f(x) = a·sin(b·x) + d gilt: Amplitude = |a| und Periode p = 2π / b!',
          `Der Vorfaktor liefert A = ${amp} und p = 2π / ${b} = ${per}.`
        );
      }
    ]
  },
  ma_10_3: {
    statics: [
      makeQ('Was besagt das Prinzip von Cavalieri für zwei Körper gleicher Höhe?', 'Haben sie in jeder Höhe denselben Querschnittsflächeninhalt, so besitzen sie auch dasselbe Volumen.', ['Sie haben dann automatisch auch exakt dieselbe Oberfläche.', 'Ein schiefer Körper hat immer ein größeres Volumen als ein gerader.', 'Das Prinzip gilt nur für Kugeln und Würfel.'], 'Stell dir einen geraden Stapel Spielkarten vor, den du seitlich schräg verschiebst!', 'Durch seitliches Verschieben der Schichten (Scherung) ändert sich das Volumen nicht – daher gilt V = G · h auch für schiefe Prismen und Zylinder.'),
      makeQ('Welcher geometrische Begriff entspricht der mittleren Änderungsrate und welcher der lokalen Änderungsrate f\'(x₀)?', 'Mittlere Änderungsrate = Sekantensteigung; lokale Änderungsrate = Tangentensteigung in x₀.', ['Mittlere Änderungsrate = Tangentensteigung; lokale = Flächeninhalt.', 'Beide beschreiben den y-Achsenabschnitt des Graphen.', 'Lokale Änderungsrate = Sekantensteigung über ein großes Intervall.'], 'Rückt der zweite Sekantenpunkt unendlich nah an x₀ heran, wird die Sekante zur Tangente!', 'Der Differenzenquotient gibt die Sekantensteigung an, sein Grenzwert (Ableitung) die Tangentensteigung.')
    ],
    gens: [
      (rng) => {
        const a = randInt(rng, 1, 3), x1 = randInt(rng, 1, 4), x2 = x1 + randInt(rng, 1, 4);
        const y1 = a * x1 * x1, y2 = a * x2 * x2;
        const m = (y2 - y1) / (x2 - x1);
        return makeQ(
          `Berechne die mittlere Änderungsrate von f(x) = ${a === 1 ? '' : a}x² im Intervall [${x1}; ${x2}]!`,
          `${m}`, [`${y2 - y1}`, `${m / 2}`, `${2 * a * x1}`],
          `Differenzenquotient: (f(${x2}) − f(${x1})) / (${x2} − ${x1}) mit f(${x1}) = ${y1} und f(${x2}) = ${y2}!`,
          `(${y2} − ${y1}) / (${x2} − ${x1}) = ${y2 - y1} / ${x2 - x1} = ${m}.`
        );
      }
    ]
  },
  ma_10_4: {
    statics: [
      makeQ('Was beschreibt das „Gesetz der großen Zahlen“ bei Zufallsexperimenten?', 'Bei sehr vielen Durchführungen stabilisiert sich die relative Häufigkeit in der Nähe der theoretischen Wahrscheinlichkeit.', ['Nach fünfmal „Zahl“ beim Münzwurf muss beim sechsten Wurf garantiert „Kopf“ kommen.', 'Bei großen Versuchsreihen werden alle Ergebnisse gleich wahrscheinlich.', 'Die absolute Differenz zwischen Kopf und Zahl geht gegen null.'], 'Eine Münze hat kein Gedächtnis – aber bei 10.000 Würfen pendelt sich der Anteil um 0,5 ein!', 'Mit wachsender Versuchsanzahl n schwankt die relative Häufigkeit h_n(E) immer weniger um P(E).')
    ],
    gens: [
      (rng) => {
        const pairs = [[5, 2, 10], [6, 2, 15], [6, 3, 20], [7, 2, 21], [8, 2, 28], [5, 3, 10], [4, 2, 6]];
        const [n, k, res] = pick(rng, pairs);
        return makeQ(
          `Binomialkoeffizient („${n} über ${k}“): Wie viele Möglichkeiten gibt es, aus ${n} Elementen genau ${k} ohne Reihenfolge auszuwählen?`,
          `${res}`, [`${n * k}`, `${Math.pow(n, k)}`, `${res * 2}`],
          `Rechne (${n} over ${k}) = (${Array.from({ length: k }, (_, i) => n - i).join(' · ')}) / (${Array.from({ length: k }, (_, i) => i + 1).join(' · ')})!`,
          `Der Binomialkoeffizient (${n} über ${k}) ergibt genau ${res}.`
        );
      }
    ]
  },

  // ---------------- KLASSE 11 (Q1 / Q2) ----------------
  ma_11_1: {
    statics: [
      makeQ('Wie lautet die Produktregel zum Ableiten eines Produkts f(x) = u(x) · v(x)?', 'f\'(x) = u\'(x) · v(x) + u(x) · v\'(x)', ['f\'(x) = u\'(x) · v\'(x)', 'f\'(x) = u\'(x) · v(x) − u(x) · v\'(x)', 'f\'(x) = u(x) + v\'(x)'], 'Abwechselnd einen Faktor ableiten, den anderen stehen lassen und addieren!', 'Die Produktregel lautet (u · v)\' = u\' · v + u · v\'.'),
      makeQ('Welche besondere Eigenschaft besitzt die natürliche Exponentialfunktion f(x) = eˣ beim Ableiten?', 'Sie stimmt mit ihrer eigenen Ableitung überein: f\'(x) = eˣ.', ['Ihre Ableitung lautet f\'(x) = x · e^(x−1).', 'Ihre Ableitung ist konstant f\'(x) = e.', 'Ihre Ableitung lautet f\'(x) = 1 / x.'], 'In jedem Punkt des Graphen von eˣ ist die Steigung genauso groß wie der Funktionswert!', 'Für f(x) = eˣ gilt f\'(x) = eˣ; mit Kettenregel folgt für g(x) = e^(k·x) die Ableitung g\'(x) = k · e^(k·x).')
    ],
    gens: [
      (rng) => {
        const a = randInt(rng, 2, 5), n = randInt(rng, 2, 4), b = randInt(rng, 2, 8);
        return makeQ(
          `Bilde die erste Ableitung f'(x) von f(x) = ${a}x^${n} − ${b}x + 7!`,
          `f'(x) = ${a * n}x^${n - 1 === 1 ? '' : n - 1} − ${b}`.replace('x^ ', 'x '),
          [`f'(x) = ${a}x^${n - 1} − ${b}x`, `f'(x) = ${a * n}x^${n} − ${b} + 7`, `f'(x) = ${a + n}x^${n - 1} − ${b}`],
          'Potenz- und Faktorregel: Exponent nach vorn ziehen, Exponent um 1 verringern; Konstanten fallen weg!',
          `(${a}x^${n})' = ${a * n}x^${n - 1 === 1 ? '' : n - 1}, (−${b}x)' = −${b} und (7)' = 0.`.replace('x^,', 'x,')
        );
      },
      (rng) => {
        const k = pick(rng, [-3, -2, 2, 3, 4, 5]), a = randInt(rng, 1, 4);
        return makeQ(
          `Leite mithilfe der Kettenregel ab: f(x) = ${a === 1 ? '' : a + '·'}e^(${k}x)`,
          `f'(x) = ${a * k}·e^(${k}x)`,
          [`f'(x) = ${a}·e^(${k - 1}x)`, `f'(x) = ${a * k}x·e^(${k}x)`, `f'(x) = ${(a / k).toFixed(1)}·e^(${k}x)`],
          `Äußere Ableitung (e^(...)) mal innere Ableitung von (${k}x), also Faktor ${k}!`,
          `Mit der Kettenregel gilt f'(x) = ${a} · ${k} · e^(${k}x) = ${a * k}·e^(${k}x).`
        );
      }
    ]
  },
  ma_11_2: {
    statics: [
      makeQ('Welches hinreichende Kriterium weist an einer Stelle x₀ einen lokalen HOCHPUNKT von f nach?', 'f\'(x₀) = 0  und  f\'\'(x₀) < 0 (Rechtskrümmung)', ['f\'(x₀) = 0  und  f\'\'(x₀) > 0 (Linkskrümmung)', 'f\'\'(x₀) = 0  und  f\'\'\'(x₀) ≠ 0', 'f(x₀) = 0  und  f\'(x₀) < 0'], 'Ein Berg (Hochpunkt) ist wie ein trauriger Mund nach rechts gekrümmt (f\'\' < 0)!', 'f\'(x₀) = 0 liefert die waagerechte Tangente; f\'\'(x₀) < 0 bestätigt das lokale Maximum.'),
      makeQ('Was gilt am Graphen der Ableitungsfunktion f\' genau an der Stelle x_W eines Wendepunkts von f?', 'Der Graph von f\' besitzt an der Stelle x_W einen lokalen Hoch- oder Tiefpunkt (extremale Steigung von f).', ['Der Graph von f\' schneidet dort immer die x-Achse.', 'f\' hat dort selbst immer einen Wendepunkt.', 'f\' ist an dieser Stelle nicht definiert.'], 'Am Wendepunkt ist das Gefälle oder der Anstieg von f am stärksten – die Steigung f\' ist dort also extremal!', 'Ein Wendepunkt von f (f\'\'(x_W) = 0 mit VZW) entspricht einer Extremstelle der ersten Ableitung f\'.')
    ],
    gens: [
      (rng) => {
        const w = randInt(rng, -4, 5);
        const b = -3 * w;
        return makeQ(
          `An welcher Stelle x_W liegt der Wendepunkt der ganzrationalen Funktion f(x) = x³ ${b >= 0 ? '+ ' + b : '− ' + Math.abs(b)}x² + 2x?`,
          `x_W = ${w}`, [`x_W = ${-w || 1}`, `x_W = ${2 * w || 2}`, `x_W = ${3 * w || -1}`],
          `Bilde f'(x) = 3x² ${2 * b >= 0 ? '+ ' + 2 * b : '− ' + Math.abs(2 * b)}x + 2 und setze f''(x) = 6x ${2 * b >= 0 ? '+ ' + 2 * b : '− ' + Math.abs(2 * b)} = 0!`,
          `Aus f''(x) = 6x ${2 * b >= 0 ? '+ ' + 2 * b : '− ' + Math.abs(2 * b)} = 0 folgt sofort x_W = ${w} (mit f'''(x) = 6 ≠ 0).`
        );
      }
    ]
  },
  ma_11_3: {
    statics: [
      makeQ('Warum darf man zur Berechnung des geometrischen Flächeninhalts zwischen Graph und x-Achse nicht einfach von a bis b durchintegrieren, wenn f im Intervall eine Nullstelle mit Vorzeichenwechsel hat?', 'Weil Flächenanteile unterhalb der x-Achse im Integral negativ gezählt werden und sich mit positiven Teilen teilweise aufheben.', ['Weil das Integral über eine Nullstelle hinweg mathematisch nicht existiert.', 'Weil die Stammfunktion an jeder Nullstelle von f eine Lücke hat.', 'Weil man bei Flächen immer die erste Ableitung statt der Stammfunktion braucht.'], 'Das bestimmte Integral liefert die orientierte Flächenbilanz, nicht automatisch die Flächensumme!', 'Man muss an den Nullstellen im Intervall aufteilen und die Beträge der Teilintegrale addieren.')
    ],
    gens: [
      (rng) => {
        const b = randInt(rng, 1, 4), k = randInt(rng, 1, 3);
        const val = k * Math.pow(b, 3);
        return makeQ(
          `Berechne das bestimmte Integral ∫₀^${b} (${3 * k}x²) dx mithilfe des Hauptsatzes!`,
          `${val}`, [`${3 * k * b * b}`, `${val / 3}`, `${6 * k * b}`],
          `Eine Stammfunktion von ${3 * k}x² ist F(x) = ${k === 1 ? '' : k}x³. Rechne F(${b}) − F(0)!`,
          `[${k === 1 ? '' : k}x³]₀^${b} = ${k} · ${b}³ − 0 = ${val}.`
        );
      }
    ]
  },
  ma_11_4: {
    statics: [
      makeQ('Wann heißen zwei Ereignisse A und B stochastisch unabhängig?', 'Genau dann, wenn P(A ∩ B) = P(A) · P(B) gilt.', ['Genau dann, wenn A und B nicht gleichzeitig eintreten können (P(A ∩ B) = 0).', 'Genau dann, wenn P(A) + P(B) = 1 gilt.', 'Genau dann, wenn P(A) = P(B) ist.'], 'Unabhängigkeit bedeutet: Das Eintreten von A ändert die Wahrscheinlichkeit von B nicht (P_A(B) = P(B))!', 'Multiplikationssatz für unabhängige Ereignisse: P(A ∩ B) = P(A) · P(B) (nicht mit „unvereinbar“ verwechseln!).')
    ],
    gens: [
      (rng) => {
        const pairs = [[100, 0.2], [100, 0.5], [36, 0.5], [25, 0.2], [64, 0.5], [400, 0.2]];
        const [n, p] = pick(rng, pairs);
        const mu = n * p;
        const sigma = Math.sqrt(n * p * (1 - p));
        return makeQ(
          `Eine Zufallsgröße X ist binomialverteilt mit n = ${n} und p = ${fmtDE(p)}. Bestimme Erwartungswert μ und Standardabweichung σ!`,
          `μ = ${fmtDE(mu)} und σ = ${fmtDE(sigma)}`,
          [`μ = ${fmtDE(mu)} und σ = ${fmtDE(sigma * sigma)}`, `μ = ${fmtDE(n * (1 - p))} und σ = ${fmtDE(sigma)}`, `μ = ${fmtDE(mu / 2)} und σ = ${fmtDE(sigma * 2)}`],
          'Formeln der Binomialverteilung: μ = n · p und σ = √(n · p · (1 − p))!',
          `μ = ${n} · ${fmtDE(p)} = ${fmtDE(mu)} und σ = √(${fmtDE(mu)} · ${fmtDE(1 - p)}) = √${fmtDE(sigma * sigma)} = ${fmtDE(sigma)}.`
        );
      }
    ]
  },

  // ---------------- KLASSE 12 (Q3 / Q4) ----------------
  ma_12_1: {
    statics: [
      makeQ('Woran erkennt man mithilfe des Skalarprodukts sofort, dass zwei Vektoren u⃗ und v⃗ (≠ 0⃗) senkrecht (orthogonal) zueinander stehen?', 'Ihr Skalarprodukt ist gleich null: u⃗ · v⃗ = 0.', ['Ihr Skalarprodukt ist gleich 1.', 'Ein Vektor ist ein Vielfaches des anderen (u⃗ = r · v⃗).', 'Beide Vektoren haben denselben Betrag.'], 'Wegen cos(90°) = 0 verschwindet u⃗ · v⃗ = |u⃗| · |v⃗| · cos(φ) genau bei einem rechten Winkel!', 'Zwei vom Nullvektor verschiedene Vektoren sind genau dann orthogonal, wenn u₁v₁ + u₂v₂ + u₃v₃ = 0 gilt.')
    ],
    gens: [
      (rng) => {
        const triples = [[1, 2, 2, 3], [2, 3, 6, 7], [1, 4, 8, 9], [3, 4, 0, 5], [0, 6, 8, 10], [2, 6, 9, 11]];
        const [x, y, z, len] = pick(rng, triples);
        const sx = rng() < 0.5 ? -x : x;
        return makeQ(
          `Berechne den Betrag (die Länge) des Vektors v⃗ = (${sx} | ${y} | ${z}) im ℝ³!`,
          `|v⃗| = ${len}`, [`|v⃗| = ${len * len}`, `|v⃗| = ${Math.abs(sx) + y + z}`, `|v⃗| = ${len + 2}`],
          'Räumlicher Pythagoras: |v⃗| = √(v₁² + v₂² + v₃²)!',
          `|v⃗| = √((${sx})² + ${y}² + ${z}²) = √(${sx * sx + y * y + z * z}) = ${len}.`
        );
      },
      (rng) => {
        const u1 = randInt(rng, -4, 4) || 2, u2 = randInt(rng, 1, 5), v1 = randInt(rng, 1, 4);
        const u3 = 1;
        const v2 = randInt(rng, -3, 3);
        const v3 = -(u1 * v1 + u2 * v2);
        return makeQ(
          `Für welchen Wert von k stehen die Vektoren u⃗ = (${u1} | ${u2} | 1) und v⃗ = (${v1} | ${v2} | k) orthogonal aufeinander?`,
          `k = ${v3}`, [`k = ${-v3 || 1}`, `k = ${v3 + 2}`, `k = 0`],
          'Setze das Skalarprodukt u₁v₁ + u₂v₂ + 1·k = 0!',
          `${u1}·${v1} + ${u2}·(${v2}) + k = 0  ⇒  ${u1 * v1 + u2 * v2} + k = 0  ⇒  k = ${v3}.`
        );
      }
    ]
  },
  ma_12_2: {
    statics: [
      makeQ('Welchen Vektor kann man aus der Ebenengleichung E: 3x − 2y + 5z = 12 in Koordinatenform sofort ohne Rechnung ablesen?', 'Einen Normalenvektor n⃗ = (3 | −2 | 5), der senkrecht auf der Ebene E steht.', ['Einen Stützvektor p⃗ = (3 | −2 | 5), der in der Ebene liegt.', 'Einen Richtungsvektor, der parallel zur Ebene verläuft.', 'Den Schnittpunkt der Ebene mit allen drei Achsen zugleich.'], 'Die Vorfaktoren vor x, y und z bilden direkt die Koordinaten des Normalenvektors!', 'Aus a·x + b·y + c·z = d liest man unmittelbar den Normalenvektor n⃗ = (a | b | c) ⊥ E ab.')
    ],
    gens: [
      (rng) => {
        const a = pick(rng, [2, 3, 4, 6]), b = pick(rng, [2, 3, 4, 6]), c = pick(rng, [2, 3, 5]);
        const d = a * b * c;
        return makeQ(
          `Bestimme den Spurpunkt S_x (Schnittpunkt mit der x-Achse) der Ebene E: ${b * c}x + ${a * c}y + ${a * b}z = ${d}!`,
          `S_x(${a} | 0 | 0)`, [`S_x(0 | ${b} | 0)`, `S_x(${b * c} | 0 | 0)`, `S_x(${d} | 0 | 0)`],
          'Auf der x-Achse gilt y = 0 und z = 0 – setze beides in die Ebenengleichung ein!',
          `Für y = z = 0 bleibt ${b * c}x = ${d}, also x = ${a} → S_x(${a} | 0 | 0).`
        );
      }
    ]
  },
  ma_12_3: {
    statics: [
      makeQ('Welcher Anteil der Werte einer binomialverteilten Zufallsgröße (mit σ > 3) liegt nach den Sigma-Regeln ungefähr im Intervall [μ − 1,96σ ; μ + 1,96σ]?', 'Etwa 95 % aller Werte', ['Etwa 68,3 % aller Werte', 'Etwa 99,7 % aller Werte', 'Exakt 50 % aller Werte'], '1σ ≈ 68,3 %, 1,96σ ≈ 95 % und 2,58σ ≈ 99 %!', 'Die 95-%-Umgebung um den Erwartungswert μ wird durch μ ± 1,96·σ begrenzt.'),
      makeQ('Worin besteht beim Hypothesentest der „Fehler 1. Art“ (α-Fehler)?', 'Die Nullhypothese H₀ wird irrtümlich verworfen, obwohl sie in Wirklichkeit wahr ist.', ['Eine falsche Nullhypothese H₀ wird fälschlicherweise beibehalten.', 'Der Stichprobenumfang n wurde zu groß gewählt.', 'Die Summe der Wahrscheinlichkeiten ergibt nicht 1.'], 'Das Signifikanzniveau α begrenzt genau dieses Risiko, H₀ zu Unrecht abzulehnen!', 'Fehler 1. Art: H₀ ablehnen, obwohl H₀ stimmt (Maximalrisiko α). Fehler 2. Art: H₀ beibehalten, obwohl H₁ stimmt.')
    ],
    gens: [
      (rng) => {
        const mu = randInt(rng, 40, 120), sig = randInt(rng, 4, 10);
        return makeQ(
          `Eine Zufallsgröße hat μ = ${mu} und σ = ${sig} (Laplace-Bedingung erfüllt). Gib das symmetrische 1σ-Intervall (ca. 68,3 % Wahrscheinlichkeit) an!`,
          `[${mu - sig} ; ${mu + sig}]`, [`[${mu - 2 * sig} ; ${mu + 2 * sig}]`, `[0 ; ${mu + sig}]`, `[${mu - sig * sig} ; ${mu + sig * sig}]`],
          'Das 1σ-Intervall reicht von μ − σ bis μ + σ!',
          `[${mu} − ${sig} ; ${mu} + ${sig}] = [${mu - sig} ; ${mu + sig}].`
        );
      }
    ]
  },
  ma_12_4: {
    statics: [
      makeQ('Wie bestimmt man rechnerisch die Gleichung der Ortskurve aller Extrempunkte einer Funktionenschar f_a(x) mit Scharparameter a?', 'x-Koordinate des Extrempunkts nach a umstellen und dieses a in die y-Koordinate einsetzen.', ['Den Parameter a in f_a(x) einfach gleich 0 setzen.', 'f_a(x) nach dem Parameter a ableiten und nullsetzen.', 'Zwei beliebige Scharfunktionen miteinander gleichsetzen.'], 'Auf der Ortskurve darf der Parameter a nicht mehr vorkommen – nur noch x und y!', 'Aus x_E(a) folgt a(x); eingesetzt in y_E(a) erhält man die parameterfreie Ortskurve y = g(x).'),
      makeQ('Was gilt für das Grenzverhalten von f(x) = x² · e^(−x) für x → +∞?', 'lim (x → +∞) f(x) = 0, da die e-Funktion schneller gegen 0 fällt, als jede Potenz xⁿ wächst.', ['f(x) wächst gegen +∞, weil x² überwiegt.', 'f(x) nähert sich dem Grenzwert 1 an.', 'f(x) schwankt periodisch zwischen −1 und +1.'], 'Merksatz im Abitur: „Die e-Funktion dominiert jede Potenzfunktion!“', 'Da e^(−x) = 1/eˣ im Nenner exponentiell wächst, strebt x² · e^(−x) für x → +∞ gegen die waagerechte Asymptote y = 0.')
    ],
    gens: [
      (rng) => {
        const k = randInt(rng, 1, 5);
        return makeQ(
          `Die Tiefpunkte einer Funktionenschar f_a liegen bei T_a(a | ${k}a² − 1) (für alle a ∈ ℝ). Wie lautet die Ortskurve aller Tiefpunkte?`,
          `y = ${k === 1 ? '' : k}x² − 1`, [`y = ${2 * k}x − 1`, `y = −1`, `y = ${k}x² + 1`],
          'Aus x = a folgt sofort a = x – setze das direkt in die y-Koordinate ein!',
          `Mit x = a ergibt sich unmittelbar die Ortskurve y = ${k === 1 ? '' : k}x² − 1.`
        );
      }
    ]
  }
};

export function getMathWorldQuestionsV33(campaignKey, worldId, targetCount = 100) {
  const m14Deck = getMathe14QuestionsV34(campaignKey, worldId, targetCount);
  if (m14Deck && m14Deck.length > 0) return m14Deck;

  const m58Deck = getMathe58QuestionsV34(campaignKey, worldId, targetCount);
  if (m58Deck && m58Deck.length > 0) return m58Deck;
  
  const m912Deck = getMathe912QuestionsV34(campaignKey, worldId, targetCount);
  if (m912Deck && m912Deck.length > 0) return m912Deck;

  const bankKey = `${campaignKey}_${worldId}`;
  const entry = MATH_BANKS[bankKey];
  if (!entry) return [];
  return assembleHybridDeck(`v33_${bankKey}`, entry.statics, entry.gens, targetCount);
}