// js/physik1012V34.js
// QuestAcademy v3.4 – Etappe 4: Vollständiger Aufgaben-Ausbau für Physik Klasse 10, 11 (Q1/Q2) und 12 (Q3/Q4)
// Längen-ausbalancierte Konzept-, Experimentier- und Rechenaufgaben für alle 12 Welten (phy_10_1..phy_12_4)

import { makeQ, pick, randInt, fmtDE, assembleHybridDeck } from './questionEngineV3.js';

/* ============================================================================
   PHYSIK KLASSE 10 (phy_10_1 bis phy_10_4)
   ============================================================================ */

// ---------------- WELT 10.1: MECHANISCHE SCHWINGUNGEN & WELLEN ----------------
const PHY_10_1_STATICS = [
  makeQ('Wie hängen Periodendauer T und Frequenz f einer harmonischen Schwingung zusammen – und was unterscheidet die Auslenkung y(t) von der Amplitude y_max?',
    'Es gilt T = 1 / f (bzw. f = 1 / T); y(t) ist der momentane Abstand aus der Ruhelage, die Amplitude y_max ist die maximale Auslenkung am Umkehrpunkt',
    ['Es gilt T = 2 · f; die Amplitude ändert sich innerhalb einer ungedämpften Periode ständig zwischen null und dem Maximalwert',
     'T und f sind beide proportional zur Masse; beim Durchgang durch die Ruhelage ist die Auslenkung y(t) maximal',
     'Frequenz f wird in Sekunden gemessen, Periodendauer T in Hertz, und die Amplitude gibt die Wellengeschwindigkeit an'],
    'Am Umkehrpunkt ist v = 0 und |y| = y_max; beim Nulldurchgang (Ruhelage) ist y = 0 und die Geschwindigkeit v maximal!',
    'Periodendauer T (in s) und Frequenz f (in Hz = 1/s) sind Kehrwerte voneinander; die Amplitude beschreibt die feste Maximalauslenkung.'),
  makeQ('Vergleiche ein Federpendel (T = 2π·√(m/D)) und ein Fadenpendel bei kleinen Winkeln (T = 2π·√(l/g)): Wie ändert sich T jeweils, wenn man die angehängte Masse m vervierfacht?',
    'Beim Federpendel verdoppelt sich T (schwingt langsamer, da √4 = 2); beim Fadenpendel bleibt T unverändert, da sich die Masse m herauskürzt!',
    ['Bei beiden Pendeln vervierfacht sich die Schwingungsdauer T, weil schwerere Massen immer träger schwingen',
     'Beim Fadenpendel verdoppelt sich T, während T beim Federpendel völlig unabhängig von der Masse m ist',
     'Bei beiden Pendeln halbiert sich T, weil die vierfache Gewichtskraft die Kugel schneller nach unten zieht'],
    'Auf dem Mond (kleineres g!) schwingt übrigens das Fadenpendel langsamer, das Federpendel aber genauso schnell wie auf der Erde!',
    'Federpendel: T ~ √m und T ~ 1/√D (unabhängig von g). Fadenpendel: T ~ √l und T ~ 1/√g (unabhängig von der Pendelmasse m).'),
  makeQ('Wann tritt bei einer erzwungenen Schwingung „Resonanz“ auf – und warum dürfen Soldaten nicht im Gleichschritt über schlanke Hängebrücken marschieren?',
    'Wenn die Erregerfrequenz f_E mit der Eigenfrequenz f₀ des Systems übereinstimmt: Die Amplitude schaukelt sich gefährlich hoch auf (Resonanzkatastrophe bei schwacher Dämpfung)!',
    ['Immer dann, wenn die Erregerfrequenz genau null ist und überhaupt keine Reibungsdämpfung im Bauwerk wirkt',
     'Wenn die Erregerfrequenz zehnmal größer als die Eigenfrequenz ist, sodass die Brücke plötzlich starr einfriert',
     'Weil beim Gleichschritt stehende Schallwellen in der Luft das Brückenseil magnetisch abstoßen'],
    'Genau wie beim Anschubsen einer Kinderschaukel im exakt richtigen Takt ihrer Eigenschwingung!',
    'Stimmt f_E ≈ f₀ überein, wird dem Schwinger in jedem Takt phasenrichtig Energie zugeführt; nur ausreichende Dämpfung begrenzt die Resonanzamplitude.'),
  makeQ('Was transportiert eine fortschreitende mechanische Welle (z. B. Wasser- oder Schallwelle) durch den Raum – und was transportiert sie NICHT dauerhaft mit?',
    'Eine Welle transportiert Energie (und Information) von Ort zu Ort, aber KEINE Materie – die einzelnen Teilchen schwingen nur um ihre jeweilige Gleichgewichtslage!',
    ['Eine Welle transportiert die schwingenden Wasser- oder Luftteilchen dauerhaft mit Wellengeschwindigkeit c vom Sender zum Empfänger',
     'Wellen transportieren ausschließlich Masse, aber keinerlei mechanische Energie',
     'Bei einer Welle stehen sämtliche Teilchen des Mediums jederzeit vollkommen still'],
    'Beobachte ein Quietscheentchen auf Wellen im Teich: Es hebt und senkt sich vor Ort, reist aber nicht mit dem Wellenberg ans andere Ufer!',
    'Gekoppelte Oszillatoren geben ihre Schwingungsenergie zeitverzögert an Nachbarteilchen weiter, ohne ihren mittleren Platz dauerhaft zu verlassen.'),
  makeQ('Was geschieht mit Frequenz f, Ausbreitungsgeschwindigkeit c und Wellenlänge λ einer Welle, wenn sie in ein anderes Medium übertritt, in dem sie sich LANGSAMER ausbreitet?',
    'Die vom Sender vorgegebene Frequenz f bleibt konstant; da c kleiner wird, verkürzt sich gemäß λ = c / f proportional auch die Wellenlänge λ!',
    ['Die Wellenlänge λ bleibt in allen Medien unverändert, dafür sinkt die Frequenz f auf die Hälfte ab',
     'Sowohl Frequenz f als auch Wellenlänge λ wachsen im langsameren Medium stark an',
     'Die Ausbreitungsgeschwindigkeit c einer Welle ist unabhängig vom Medium immer konstant'],
    'Stau-Analogie: Fahren Autos im gleichen Sekundentakt (f konstant) auf einen langsameren Abschnitt (c kleiner), rücken ihre Abstände (λ) enger zusammen!',
    'Beim Medienwechsel bleibt die Frequenz f stets erhalten; wegen c = λ · f ändert sich die Wellenlänge λ im selben Verhältnis wie die Geschwindigkeit c.'),
  makeQ('Welche zwei typischen Wellenphänomene unterscheiden Wellen eindeutig von klassischen fliegenden Kugeln, wenn sie auf einen schmalen Spalt oder aufeinandertreffen?',
    'Beugung (Ausbreitung auch in den geometrischen Schattenraum hinter Spalten/Kanten für d ≈ λ) und Interferenz (ungestörte Überlagerung mit Verstärkung und Auslöschung)',
    ['Dass zwei aufeinandertreffende Wellenberge wie Billardkugeln aneinander abprallen und sich niemals durchdringen können',
     'Dass Wellen hinter einer schmalen Öffnung immer einen messerscharfen geraden Strahl ohne jede Aufweitung bilden',
     'Dass sich zwei Wellenberge beim Treffen gegenseitig zu einer Nulllinie auslöschen'],
    'Trifft Wellenberg auf Wellenberg (Gangunterschied Δs = k·λ), entsteht konstruktive Interferenz; trifft Wellenberg auf Wellental (Δs = (k+0,5)·λ), löschen sie sich aus!',
    'Beugung an Hindernissen in Größenordnung der Wellenlänge sowie konstruktive/destruktive Interferenz nach dem Superpositionsprinzip sind die Kennzeichen jeder Welle.')
];

const PHY_10_1_GENS = [
  (rng, idx) => {
    const mode = idx % 3;
    if (mode === 0) {
      const f = pick(rng, [2, 4, 5, 8, 10, 20, 25, 50, 100]);
      const T = 1 / f;
      const askT = idx % 2 === 0;
      return askT
        ? makeQ(
            `Schwingungskenngrößen (${idx}): Ein Oszillator schwingt mit der Frequenz f = ${f} Hz. Wie groß ist seine Periodendauer T?`,
            `${fmtDE(T, 3)} s`,
            [`${f} s`, `${fmtDE(2 / f, 3)} s`, `${fmtDE(T * 10, 2)} s`],
            `Periodendauer T ist der Kehrwert der Frequenz: T = 1 / f!`,
            `T = 1 / (${f} 1/s) = ${fmtDE(T, 3)} s.`
          )
        : makeQ(
            `Frequenz aus Periodendauer (${idx}): Ein Pendel benötigt für eine vollständige Hin- und Herschwingung T = ${fmtDE(T, 3)} s. Welche Frequenz f besitzt es?`,
            `${f} Hz`,
            [`${fmtDE(T, 3)} Hz`, `${f * 2} Hz`, `${fmtDE(f / 2)} Hz`],
            `Bilde den Kehrwert f = 1 / T!`,
            `f = 1 / (${fmtDE(T, 3)} s) = ${f} Hz.`
          );
    }
    if (mode === 1) {
      const c = pick(rng, [20, 30, 340, 1500]);
      const lam = pick(rng, [0.5, 1, 2, 4, 5, 10]);
      const f = c / lam;
      return makeQ(
        `Wellengrundgleichung (${idx}): Eine Welle breitet sich mit c = ${c} m/s aus und hat die Wellenlänge λ = ${fmtDE(lam)} m. Wie groß ist ihre Frequenz f?`,
        `${fmtDE(f)} Hz`,
        [`${fmtDE(c * lam)} Hz`, `${fmtDE(lam / c, 4)} Hz`, `${fmtDE(f * 2)} Hz`],
        `Stelle c = λ · f nach f um: f = c / λ!`,
        `f = ${c} (m/s) / ${fmtDE(lam)} m = ${fmtDE(f)} 1/s = ${fmtDE(f)} Hz.`
      );
    }
    const factorL = pick(rng, [4, 9, 16]);
    const sqrtFactor = Math.sqrt(factorL);
    const t0 = pick(rng, [1.0, 1.5, 2.0]);
    return makeQ(
      `Fadenpendel-Skalierung (${idx}): Ein Fadenpendel hat die Schwingungsdauer T₀ = ${fmtDE(t0)} s. Nun verlängerst du den Faden auf das ${factorL}-Fache seiner ursprünglichen Länge. Wie groß ist die neue Schwingungsdauer T?`,
      `${fmtDE(t0 * sqrtFactor)} s`,
      [`${fmtDE(t0 * factorL)} s (Wurzel vergessen!)`, `${fmtDE(t0 / sqrtFactor, 2)} s`, `${fmtDE(t0)} s (unverändert)`],
      `Aus T = 2π · √(l / g) folgt T ~ √l: ${factorL}-fache Länge vergrößert T um den Faktor √${factorL} = ${sqrtFactor}!`,
      `T_neu = √${factorL} · ${fmtDE(t0)} s = ${sqrtFactor} · ${fmtDE(t0)} s = ${fmtDE(t0 * sqrtFactor)} s.`
    );
  },
  (rng, idx) => {
    const waveCases = [
      { q: 'Zwei gleichphasige Lautsprecher senden denselben Ton der Wellenlänge λ = 0,80 m aus. An einem Punkt P beträgt der Wegunterschied zu beiden Lautsprechern Δs = 1,20 m. Was hörst du dort?', a: 'Ein Lautstärke-Minimum (destruktive Interferenz), denn Δs = 1,20 m = 1,5 · λ (Wellenberg trifft auf Wellental!)', w1: 'Ein Lautstärke-Maximum (konstruktive Interferenz), weil Δs größer als λ ist', w2: 'Einen doppelt so hohen Ton mit halber Wellenlänge', w3: 'Gar keine Interferenz, weil sich Schallwellen nicht überlagern können' },
      { q: 'Zwei kohärente Wellenerreger im Wellenwanne-Versuch haben die Wellenlänge λ = 2,0 cm. In einem Punkt Q beträgt der Gangunterschied Δs = 6,0 cm. Was beobachtest du bei Q?', a: 'Maximale Schwingungsamplitude (konstruktive Interferenz 3. Ordnung, da Δs = 3 · λ ein ganzzahliges Vielfaches von λ ist!)', w1: 'Vollständige Auslöschung (Ruhepunkt), weil 6 durch 2 teilbar ist', w2: 'Nur halbe Amplitude, weil die dritte Welle gedämpft wird', w3: 'Totalreflexion der Wasserwelle am Beckenboden' },
      { q: 'Bei welchem Wellentyp stehen Schwingungsrichtung und Ausbreitungsrichtung senkrecht aufeinander – und welches Alltagsbeispiel gehört dazu?', a: 'Transversalwelle (Querwelle) – z. B. elektromagnetische Lichtwellen oder Seilwellen (Schall in Luft ist dagegen eine Longitudinalwelle!)', w1: 'Longitudinalwelle (Längswelle) – z. B. sichtbares Laserlicht im Vakuum', w2: 'Schallwellen in Luft sind reine Transversalwellen und lassen sich mit Brillen polarisieren', w3: 'In Festkörpern können sich grundsätzlich keinerlei Wellen ausbreiten' }
    ];
    const wc = waveCases[idx % waveCases.length];
    return makeQ(`Wellen & Interferenz (${idx}): ${wc.q}`, wc.a, [wc.w1, wc.w2, wc.w3], 'Prüfe Δs / λ: Ganzzahlig (0, 1, 2, 3...) = Verstärkung; halbzahlig (0,5; 1,5; 2,5...) = Auslöschung!', wc.a);
  }
];

// ---------------- WELT 10.2: ATOMAUFBAU & RADIOAKTIVITÄT ----------------
const PHY_10_2_STATICS = [
  makeQ('Welche zwei überraschenden Beobachtungen machte Ernest Rutherford 1911 beim Beschuss einer hauchdünnen Goldfolie mit Alpha-Teilchen – und was folgerte er daraus?',
    'Fast alle α-Teilchen flogen ungehindert geradeaus, nur extrem wenige prallten stark zurück → Das Atom ist fast leer; nahezu die gesamte Masse und positive Ladung sitzen im winzigen Atomkern!',
    ['Alle α-Teilchen blieben in der Goldfolie stecken → Atome sind massive, gleichmäßig gefüllte Vollkugeln („Rosinenkuchenmodell“)',
     'Die positiv geladenen α-Teilchen wurden von den leichten Elektronen der Atomhülle um 180° zurückgeschleudert',
     'Der Atomkern nimmt 99 % des Atomvolumens ein, ist aber völlig masselos und elektrisch neutral'],
    'Größenvergleich: Wäre das gesamte Atom so groß wie ein Fußballstadion, wäre der massive Atomkern in der Mitte kaum so groß wie ein kleiner Stecknadelkopf!',
    'Rutherfords Kern-Hülle-Modell: Ein winziger, positiv geladener Kern (Protonen + Neutronen, ca. 10⁻¹⁴ m) trägt > 99,9 % der Masse; außen liegt die fast leere Elektronenhülle (ca. 10⁻¹⁰ m).'),
  makeQ('Was versteht man unter „Isotopen“ eines chemischen Elements (z. B. Kohlenstoff-12 und Kohlenstoff-14)?',
    'Atome mit GLEICHER Ordnungszahl Z (gleiche Protonenzahl = gleiches chemisches Element), aber UNTERSCHIEDLICHER Neutronenzahl N und damit verschiedener Massenzahl A = Z + N',
    ['Atome mit gleicher Massenzahl A, aber völlig unterschiedlicher Protonenzahl Z im Kern',
     'Atome mit gleicher Kernzusammensetzung, denen lediglich äußere Elektronen entrissen wurden (das sind Ionen!)',
     'Ausschließlich instabile künstliche Kerne, die es in der Natur überhaupt nicht gibt'],
    'Nicht verwechseln: Gleiches Z, verschiedenes N = Isotope; fehlende/zusätzliche Elektronen in der Hülle = Ionen!',
    'Da Isotope dieselbe Protonen- und Elektronenzahl besitzen, verhalten sie sich chemisch nahezu identisch, unterscheiden sich aber in Kernmasse und Kernstabilität.'),
  makeQ('Wie werden Alpha-, Beta-minus- und Gammastrahlung in einem homogenen Magnetfeld (senkrecht zur Strahlrichtung) abgelenkt?',
    'α (zweifach positiv) und β⁻ (einfach negativ) werden durch die Lorentzkraft in ENTGEGENGESETZTE Richtungen abgelenkt (β⁻ wegen winziger Masse viel stärker gekrümmt!); γ (ungeladen) fliegt geradlinig weiter',
    ['γ-Strahlung wird am stärksten zur Seite gebogen, während α- und β⁻-Strahlung völlig geradlinig weiterfliegen',
     'α- und β⁻-Teilchen werden beide in exakt dieselbe Richtung und mit demselben Radius abgelenkt',
     'Schwere α-Teilchen werden viel enger gekrümmt als die 7.000-mal leichteren β⁻-Elektronen'],
    'Drei-Finger-Regel beachten: Entgegengesetztes Vorzeichen von α (+2e) und β⁻ (−e) erzwingt entgegengesetzte Ablenkrichtung!',
    'Gammastrahlung besteht aus ungeladenen Photonen (keine Lorentzkraft); geladene α- und β⁻-Teilchen werden entgegengesetzt abgelenkt.'),
  makeQ('Wie weist ein Geiger-Müller-Zählrohr ionisierende Strahlung nach – und warum misst es auch ohne jedes radioaktive Präparat im Raum eine kleine Zählrate („Nulleffekt“)?',
    'Eindringende Strahlung ionisiert Füllgasatome, Hochspannung löst eine kurze Elektronenlawine (Stromimpuls) aus; der Nulleffekt stammt aus natürlicher Umgebungs- und kosmischer Strahlung!',
    ['Ein kaputtes Zählrohr erzeugt den Nulleffekt durch Wackelkontakte – in einem intakten Labor muss die Anzeige ohne Präparat exakt 0,0 Impulse pro Minute betragen',
     'Das Zählrohr wiegt die Masse der einfallenden Gammastrahlung auf einer eingebauten Feinwaage',
     'Der Nulleffekt entsteht ausschließlich durch eingeschaltetes WLAN und Deckenlampen im Physikraum'],
    'Bei jedem Strahlungsexperiment misst man zuerst die Nullrate n₀ (z. B. 15 Impulse/min) und zieht sie von den späteren Messwerten ab (Nettozählrate n = n_mess − n₀)!',
    'Natürliche Radionuklide im Gestein/Boden (z. B. Radon, Kalium-40) sowie kosmische Höhenstrahlung erzeugen überall auf der Erde den unvermeidbaren Nulleffekt.'),
  makeQ('Was bedeutet es für ein einzelnes Atom, dass ein Radionuklid eine Halbwertszeit von T₁/₂ = 8 Tagen besitzt?',
    'Der Zerfall einzelner Kerne ist reiner Zufall: Nach 8 Tagen ist von sehr vielen Kernen im Mittel die Hälfte zerfallen (und nach 16 Tagen sind noch ¼ = 25 % übrig, NICHT 0 %!)',
    ['Nach zweimal 8 Tagen (= 16 Tagen) sind garantiert 100 % aller Atomkerne restlos verschwunden',
     'Man kann für ein einzelnes ausgewähltes Atom auf die Sekunde genau vorhersagen, wann es zerfällt',
     'Durch Erhitzen des Präparats im Bunsenbrenner halbiert sich die Halbwertszeit auf 4 Tage'],
    'Radioaktiver Zerfall ist ein statistischer Kernprozess und lässt sich weder durch Hitze, Kälte, Druck noch durch chemische Bindungen beeinflussen!',
    'In jeder Halbwertszeit T₁/₂ halbiert sich der jeweils noch vorhandene Bestand an unzerfallenen Kernen (1 → ½ → ¼ → ⅛ → 1/16 ...).')
];

const PHY_10_2_GENS = [
  (rng, idx) => {
    const mode = idx % 3;
    if (mode === 0) {
      const k = randInt(rng, 2, 5);
      const tHalf = pick(rng, [4, 6, 8, 10, 12, 30]);
      const n0 = Math.pow(2, k) * pick(rng, [100, 150, 200, 250, 300]);
      const rem = n0 / Math.pow(2, k);
      return makeQ(
        `Halbwertszeit-Rechnung (${idx}): Eine Probe enthält anfangs N₀ = ${n0.toLocaleString('de-DE')} radioaktive Kerne (Halbwertszeit T₁/₂ = ${tHalf} Tage). Wie viele dieser Kerne sind nach t = ${k * tHalf} Tagen im Mittel noch NICHT zerfallen?`,
        `${rem.toLocaleString('de-DE')} Kerne`,
        [`${(n0 / k).toLocaleString('de-DE')} Kerne (durch ${k} geteilt statt ${k}-mal halbiert!)`, `0 Kerne`, `${(n0 - rem).toLocaleString('de-DE')} Kerne (das ist die Zahl der bereits zerfallenen Kerne!)`],
        `Anzahl der vergangenen Halbwertszeiten: k = ${k * tHalf} / ${tHalf} = ${k} → rechne N₀ / 2^${k}!`,
        `Nach k = ${k} Halbwertszeiten verbleiben N = ${n0.toLocaleString('de-DE')} / ${Math.pow(2, k)} = ${rem.toLocaleString('de-DE')} unzerfallene Kerne.`
      );
    }
    if (mode === 1) {
      const nullRate = pick(rng, [12, 15, 18, 20, 24]);
      const netStart = pick(rng, [400, 600, 800, 1200]);
      const k = pick(rng, [2, 3]);
      const measuredLater = (netStart / Math.pow(2, k)) + nullRate;
      return makeQ(
        `Zählrohr mit Nulleffekt (${idx}): Der Nulleffekt im Labor beträgt ${nullRate} Imp./min. Zu Beginn misst du mit Präparat ${netStart + nullRate} Imp./min. Welche Brutto-Zählrate zeigt das Zählrohr nach genau ${k} Halbwertszeiten an?`,
        `${measuredLater} Imp./min`,
        [`${(netStart + nullRate) / Math.pow(2, k)} Imp./min (Nulleffekt fälschlich mit halbiert!)`, `${netStart / Math.pow(2, k)} Imp./min (Nulleffekt am Ende vergessen!)`, `${nullRate} Imp./min`],
        `Ziehe zuerst den Nulleffekt (${nullRate}) ab → Netto = ${netStart} Imp./min. Halbiere NUR die Nettorate ${k}-mal und addiere den Nulleffekt wieder!`,
        `Netto nach ${k}·T₁/₂: ${netStart} / ${Math.pow(2, k)} = ${netStart / Math.pow(2, k)} Imp./min; inklusive konstantem Nulleffekt zeigt das Gerät ${measuredLater} Imp./min.`
      );
    }
    const z = randInt(rng, 82, 92);
    const a = z * 2 + randInt(rng, 42, 54);
    const isAlpha = idx % 2 === 0;
    return isAlpha
      ? makeQ(
          `Kernzerfallsgleichung (${idx}): Ein Mutterkern mit Ordnungszahl Z = ${z} und Massenzahl A = ${a} sendet ein Alpha-Teilchen (₂⁴He) aus. Welche Werte Z' und A' hat der entstehende Tochterkern?`,
          `Z' = ${z - 2} und A' = ${a - 4}`,
          [`Z' = ${z + 1} und A' = ${a} (das wäre Beta-minus!)`, `Z' = ${z - 4} und A' = ${a - 2}`, `Z' = ${z - 2} und A' = ${a - 2}`],
          'Erhaltung von Ladungszahl und Nukleonenzahl: Z = Z\' + 2 und A = A\' + 4!',
          `Beim α-Zerfall verliert der Kern 2 Protonen und 2 Neutronen → Z' = ${z - 2}, A' = ${a - 4}.`
        )
      : makeQ(
          `Kernzerfallsgleichung (${idx}): Ein Nuklid mit Z = ${z} und A = ${a} durchläuft einen Beta-minus-Zerfall (β⁻: n → p + e⁻ + ν̄_e). Welche Kernzahlen besitzt der Tochterkern?`,
          `Z' = ${z + 1} und A' = ${a}`,
          [`Z' = ${z - 1} und A' = ${a}`, `Z' = ${z - 2} und A' = ${a - 4}`, `Z' = ${z + 1} und A' = ${a - 1}`],
          'Ein Neutron im Kern wandelt sich in ein Proton um: Gesamtnukleonenzahl A bleibt konstant, Protonenzahl Z wächst um 1!',
          `Beim β⁻-Zerfall steigt die Ordnungszahl um 1 auf Z' = ${z + 1}, die Massenzahl A' = ${a} bleibt unverändert.`
        );
  },
  (rng, idx) => {
    const radShields = [
      { desc: 'Vor das Präparat wird ein einfaches Blatt Schreibpapier gehalten – die Nettozählrate fällt sofort fast auf null ab.', type: 'Reiner Alpha-Strahler (α-Teilchen haben in Luft nur wenige cm Reichweite und werden durch Papier gestoppt)', w1: 'Reiner Gamma-Strahler (γ durchdringt selbst dicke Bleiwände kaum)', w2: 'Hochenergetischer Beta-Strahler', w3: 'Sichtbares Licht einer Glühlampe' },
      { desc: 'Ein Blatt Papier schwächt die Strahlung kaum, aber ein 3 mm dickes Aluminiumblech schirmt die Zählrate fast vollständig bis auf den Nulleffekt ab.', type: 'Beta-Strahler (schnelle Elektronen durchdringen Papier, werden aber in wenigen Millimetern Aluminium gestoppt)', w1: 'Alpha-Strahler', w2: 'Harte Gammastrahlung', w3: 'Neutronenstrahlung' },
      { desc: 'Weder Papier noch 5 mm Aluminium stoppen die Strahlung wesentlich; erst dicke Bleiklötze schwächen die Zählrate deutlich ab.', type: 'Gamma-Strahler (kurzwellige elektromagnetische Kernstrahlung mit sehr hohem Durchdringungsvermögen)', w1: 'Reiner Alpha-Strahler', w2: 'Langsame Beta-Strahlung', w3: 'Ultraschallwelle' }
    ];
    const rs = radShields[idx % radShields.length];
    return makeQ(`Abschirmungs-Diagnose (${idx}): ${rs.desc} Um welche Strahlungsart handelt es sich hauptsächlich?`, rs.type, [rs.w1, rs.w2, rs.w3], 'Faustregel der Abschirmung: Papier stoppt α, wenige mm Aluminium stoppen β, dickes Blei schwächt γ!', rs.type);
  }
];

// ---------------- WELT 10.3: KERNENERGIE & STRAHLENSCHUTZ ----------------
const PHY_10_3_STATICS = [
  makeQ('Was geschieht bei der induzierten Kernspaltung von Uran-235 im Reaktor – und wie kommt es dabei zu einer kontrollierten Kettenreaktion?',
    'Ein langsames Neutron trifft ²³⁵U, der Kern spaltet sich in zwei mittelschwere Trümmerkerne + Energie + 2 bis 3 neue Neutronen; Steuerstäbe und Moderator regeln, dass im Schnitt genau 1 Neutron weiterspaltet!',
    ['Zwei leichte Wasserstoffkerne verschmelzen bei Zimmertemperatur zu Uran und verschlucken dabei Wärmeenergie',
     'Ein schnelles Elektron spaltet die Elektronenhülle des Urans, ohne dass Neutronen beteiligt sind',
     'Im Kernkraftwerk sollen in jeder Generation alle drei Neutronen ungebremst weiterspalten (exponentielle Explosion)'],
    'Multiplikationsfaktor k = 1 bedeutet konstante Reaktorleistung; Moderator (z. B. Wasser) bremst Neutronen ab, Steuerstäbe (Bor/Cadmium) absorbieren Überschüsse!',
    'Durch die frei werdenden 2–3 Spaltneutronen kann die Reaktion sich selbst erhalten; im Kraftwerk wird sie streng auf k = 1 gesteuert.'),
  makeQ('Worin unterscheidet sich die „Kernfusion“ im Inneren unserer Sonne grundlegend von der „Kernspaltung“ in einem Uran-Kernkraftwerk?',
    'Bei der Kernfusion verschmelzen sehr leichte Kerne (Wasserstoff-Isotope zu Helium) unter extremem Druck und ~15 Mio. K Temperatur, weil sie erst die elektrische Coulomb-Abstoßung überwinden müssen!',
    ['Bei der Kernfusion werden schwere Plutoniumkerne mit kalten Neutronen bei Zimmertemperatur halbiert',
     'Kernfusion setzt pro Kilogramm Brennstoff viel weniger Energie frei als das Verbrennen von Steinkohle',
     'In unserer Sonne findet ausschließlich chemische Verbrennung von Wasserstoff mit Luftsauerstoff statt'],
    'Zwei positiv geladene Protonen/Deuteriumkerne stoßen sich elektrisch enorm ab – erst bei Millionen Kelvin kommen sie nah genug für die anziehende starke Kernkraft!',
    'Beide Prozesse setzen gemäß ΔE = Δm · c² Bindungsenergie aus dem Massendefekt frei: Fusion bei leichten Kernen, Spaltung bei sehr schweren Kernen.'),
  makeQ('Worin unterscheiden sich die Strahlungsmessgrößen „Aktivität A“ (in Becquerel, Bq) und „Äquivalentdosis H“ (in Sievert, Sv bzw. mSv)?',
    'Aktivität A (1 Bq = 1 Zerfall/s) beschreibt nur die Quelle; die Äquivalentdosis H = q · D (in Sv = J/kg) bewertet die aufgenommene Energie pro kg Körpergewebe GEWICHTET mit der biologischen Schadwirkung!',
    ['Becquerel misst den biologischen Schaden im Menschen, während Sievert nur die Temperatur des Atomkerns angibt',
     '1 Gray Energiedosis von Alpha-Strahlung in der Lunge hat denselben niedrigen Sievert-Wert wie 1 Gray Gammastrahlung (q = 1)',
     'Aktivität A nimmt mit wachsendem Abstand von der Quelle auf null ab'],
    'Achtung beim Strahlungsgewichtungsfaktor q: Für β und γ ist q = 1, für stark dicht ionisierende α-Strahlung im Körperinneren dagegen q = 20!',
    'A gibt Zerfälle pro Sekunde im Präparat an; Energiedosis D = E/m (in Gray) mal Qualitätsfaktor q ergibt die biologisch relevante Äquivalentdosis H (in Sievert).'),
  makeQ('Warum ist ein reiner Alpha-Strahler außerhalb des Körpers relativ leicht abschirmbar, bei Aufnahme in den Körper („Inkorporation“ über Atemluft/Nahrung, z. B. Radon) aber extrem gefährlich?',
    'Von außen stoppt schon Luft oder die oberste abgestorbene Hornschicht der Haut α-Teilchen; im Körperinneren geben sie ihre gesamte Energie auf kürzester Strecke direkt an lebende Zellen/DNA ab (q = 20)!',
    ['Weil Alpha-Strahlung im Magen plötzlich zu durchdringender Gammastrahlung mit Lichtgeschwindigkeit wird',
     'Weil die Halbwertszeit jedes Alpha-Strahlers im menschlichen Körper auf eine Sekunde schrumpft',
     'Alpha-Strahlung ist im Körperinneren völlig harmlos, gefährlich ist dort nur sichtbares Licht'],
    'Deshalb ist im Labor Essen, Trinken und offenes Hantieren mit Stäuben streng verboten (Vermeidung von Kontamination & Inkorporation)!',
    'Hohes Ionisationsvermögen auf wenigen Mikrometern Gewebeweg macht inkorporierte α-Strahler biologisch zwanzigfach wirksamer als gleiche Energiedosen von β/γ.'),
  makeQ('Wie funktioniert die „Radiokarbonmethode“ (C-14-Methode) zur Altersbestimmung alter Holzfunde oder Mumien in der Archäologie?',
    'Lebende Organismen halten durch Stoffwechsel ein festes ¹⁴C/¹²C-Verhältnis; nach dem Tod endet die Aufnahme und der ¹⁴C-Anteil halbiert sich alle T₁/₂ ≈ 5.730 Jahre!',
    ['Nach dem Tod eines Baumes verdoppelt sich die Menge an radioaktivem Kohlenstoff-14 alle tausend Jahre durch Erdwärme',
     'Mit der C-14-Methode bestimmt man das Alter von 4 Milliarden Jahre alten eisenhaltigen Meteoriten ohne Kohlenstoff',
     'Kohlenstoff-12 zerfällt mit einer Halbwertszeit von 10 Minuten zu reinem Sauerstoff'],
    'Aus dem gemessenen Restanteil an ¹⁴C (z. B. ¼ des Ausgangswerts → 2 Halbwertszeiten ≈ 11.460 Jahre) liest man das Alter seit dem Absterben ab!',
    'Die C-14-Uhr startet mit dem Ende des Kohlenstoffaustauschs beim Tod und eignet sich für organische Funde bis ca. 50.000 Jahre Alter.')
];

const PHY_10_3_GENS = [
  (rng, idx) => {
    const mode = idx % 3;
    if (mode === 0) {
      const k = randInt(rng, 1, 4);
      const age = k * 5730;
      const frac = `1/${Math.pow(2, k)} (${fmtDE(100 / Math.pow(2, k), 2)} %)`;
      return makeQ(
        `C-14-Altersbestimmung (${idx}): In einem prähistorischen Holzspeer findet man nur noch ${frac} des ursprünglichen ¹⁴C-Anteils lebender Bäume (T₁/₂ = 5.730 Jahre). Wie alt ist der Holzfund ungefähr?`,
        `Etwa ${age.toLocaleString('de-DE')} Jahre`,
        [`Etwa ${(5730 / Math.pow(2, k)).toLocaleString('de-DE')} Jahre`, `Etwa ${(age * 2).toLocaleString('de-DE')} Jahre`, `Etwa ${(5730 + k * 1000).toLocaleString('de-DE')} Jahre`],
        `Restanteil 1/${Math.pow(2, k)} bedeutet k = ${k} vergangene Halbwertszeiten zu je 5.730 Jahren!`,
        `Alter t = ${k} · 5.730 Jahre = ${age.toLocaleString('de-DE')} Jahre.`
      );
    }
    if (mode === 1) {
      const factorR = pick(rng, [2, 3, 4, 5, 10]);
      const sq = factorR * factorR;
      const rateNear = sq * pick(rng, [10, 15, 20, 25]);
      const rateFar = rateNear / sq;
      return makeQ(
        `Abstandsgesetz im Strahlenschutz (${idx}): In 1 m Abstand von einer punktförmigen Gamma-Quelle beträgt die Dosisleistung ${rateNear} µSv/h. Auf welchen Wert sinkt sie in ${factorR} m Abstand (Abstandsquadratgesetz ~ 1/r²)?`,
        `Auf ${rateFar} µSv/h (1/${sq} des Werts)`,
        [`Auf ${rateNear / factorR} µSv/h (nur durch ${factorR} statt durch ${factorR}² geteilt!)`, `Sie bleibt überall bei ${rateNear} µSv/h`, `Auf 0 µSv/h`],
        `Die Strahlung verteilt sich auf eine Kugeloberfläche 4πr²: ${factorR}-facher Abstand senkt die Intensität auf 1/${factorR}² = 1/${sq}!`,
        `Nach dem 1/r²-Gesetz sinkt die Dosisleistung auf ${rateNear} / ${sq} = ${rateFar} µSv/h – Abstand ist der wirksamste Sofortschutz!`
      );
    }
    const doseMgy = pick(rng, [0.2, 0.5, 1.0, 1.5, 2.0]);
    const isAlpha = idx % 2 === 0;
    const qFactor = isAlpha ? 20 : 1;
    const mSv = doseMgy * qFactor;
    return makeQ(
      `Äquivalentdosis H = q · D (${idx}): Körpergewebe nimmt eine Energiedosis von D = ${fmtDE(doseMgy)} mGy durch ${isAlpha ? 'inkorporierte Alpha-Strahlung (Qualitätsfaktor q = 20)' : 'Gammastrahlung (Qualitätsfaktor q = 1)'} auf. Wie groß ist die Äquivalentdosis H in Millisievert (mSv)?`,
      `${fmtDE(mSv)} mSv`,
      [`${fmtDE(isAlpha ? doseMgy : doseMgy * 20)} mSv`, `${fmtDE(doseMgy / 20, 3)} mSv`, `${fmtDE(mSv * 10)} mSv`],
      `Multipliziere die Energiedosis D (${fmtDE(doseMgy)} mGy) mit dem Strahlungsgewichtungsfaktor q = ${qFactor}!`,
      `H = q · D = ${qFactor} · ${fmtDE(doseMgy)} mSv = ${fmtDE(mSv)} mSv.`
    );
  },
  (rng, idx) => {
    const medTech = [
      { q: 'Welches Radionuklid sollte ein Arzt für eine kurzzeitige Schilddrüsen-Diagnose („Szintigrafie“ mit Gammakamera von außen) wählen?', a: 'Einen reinen Gamma-Strahler mit KURZER Halbwertszeit (Stunden), damit die Strahlung den Körper zur Kamera verlässt und die Belastung rasch abklingt!', w1: 'Einen reinen Alpha-Strahler mit 10.000 Jahren Halbwertszeit (bleibt im Organ stecken und ist von außen unsichtbar!)', w2: 'Ein stabiles Isotop komplett ohne jede Strahlung für die Gammakamera', w3: 'Uran-235 zur Einleitung einer Kettenreaktion im Gewebe' },
      { q: 'Wie werden Einwegspritzen, Verbandsmaterial oder Gewürze in der Technik mit Gammastrahlung keimfrei gemacht („Sterilisation“), ohne dass die Spritzen danach selbst radioaktiv strahlen?', a: 'Bestrahlung von außen tötet Bakterien/Keime ab, macht das bestrahlte Material selbst aber NICHT radioaktiv (Unterschied Bestrahlung vs. Kontamination!)', w1: 'Man mischt radioaktives Pulver direkt unter den Kunststoff der Spritzen', w2: 'Jeder mit Licht oder Gamma bestrahlte Apfel verwandelt sich selbst in einen Uranstrahler', w3: 'Gammastrahlung fördert das Wachstum von Bakterien auf Verbandsstoffen' },
      { q: 'Warum zählt die Entsorgung abgebrannter Brennelemente aus Kernspaltungsreaktoren zu den größten ungelösten Langzeitaufgaben der Kerntechnik?', a: 'Hochradioaktive Spaltprodukte und Transurane entwickeln Nachzerfallswärme und müssen für hunderttausende Jahre sicher von Biosphäre und Grundwasser isoliert werden', w1: 'Weil abgebrannte Brennstäbe schon nach drei Tagen im Wasserbecken komplett strahlungsfrei sind', w2: 'Weil man sie problemlos in der normalen Müllverbrennungsanlage neutralisieren kann', w3: 'Weil sie ausschließlich harmloses Heliumgas abgeben' }
    ];
    const mt = medTech[idx % medTech.length];
    return makeQ(`Kerntechnik & Medizin (${idx}): ${mt.q}`, mt.a, [mt.w1, mt.w2, mt.w3], 'Achte auf Reichweite nach außen, kurze effektive Halbwertszeit und den Unterschied zwischen Bestrahlung und Kontamination!', mt.a);
  }
];

// ---------------- WELT 10.4: ELEKTRISCHE LEISTUNG, KRAFTWERKE & HALBLEITER ----------------
const PHY_10_4_STATICS = [
  makeQ('Warum überträgt man elektrische Energie im Überland-Verbundnetz mit Höchstspannung (z. B. 380.000 V) statt direkt mit 230 V Haushaltsspannung?',
    'Bei gleicher übertragener Leistung P = U · I halbiert doppelte Spannung den Strom I – und die Leitungsverluste P_Verlust = I² · R_Kabel sinken sogar mit dem QUADRAT der Stromstärke!',
    ['Weil bei 380 kV die Stromstärke I im Kabel tausendmal größer wird, sodass die Drähte im Winter eisfrei glühen',
     'Weil Transformatoren im Umspannwerk die elektrische Leistung verzehnfachen und Energie aus dem Nichts erzeugen',
     'Weil Wechselstrom bei 230 V nur fünfzig Meter weit durch Kupfer fließen kann'],
    'Wird U um den Faktor 1.000 hochtransformiert, sinkt I auf 1/1.000 – und der Wärmeverlust I²·R im Fernkabel sinkt auf ein MILLIONSTEL!',
    'Kraftwerksgeneratoren → Hochtransformieren auf 220/380 kV (kleines I, minimale Verluste I²·R) → vor Ort wieder Heruntertransformieren auf 230/400 V.'),
  makeQ('Welches charakteristische Verhalten zeigt ein „Halbleiter“ (z. B. reines Silizium, ein Heißleiter/NTC) bei Erwärmung oder Beleuchtung im Vergleich zu einem Metalldraht?',
    'Im Halbleiter werden durch Wärme/Licht zusätzliche Elektronen freigesetzt → die Leitfähigkeit STEIGT stark an (der Widerstand R sinkt!), genau umgekehrt zum Metall!',
    ['Halbleiter leiten bei absolutem Nullpunkt am besten und werden bei Erwärmung zu perfekten Isolatoren',
     'Halbleiter leiten unabhängig von Temperatur, Licht und Dotierung immer exakt halb so gut wie Kupfer',
     'In Halbleitern gibt es überhaupt keine Elektronen, sondern nur bewegliche Atomkerne'],
    'Metalle = Kaltleiter (heißer → mehr Gitterschwingung → R steigt); reine Halbleiter = Heißleiter/NTC (wärmer/heller → viel mehr freie Ladungsträger → R sinkt)!',
    'Durch gezieltes Einbauen weniger Fremdatome („Dotieren“ mit 5-wertigem Phosphor = n-leitend, 3-wertigem Bor = p-leitend mit „Löchern“) steuert man Halbleiter präzise.'),
  makeQ('Wie wirkt eine Halbleiterdiode (p-n-Übergang) in einem Stromkreis – und was macht eine LED bzw. eine Photovoltaik-Solarzelle daraus?',
    'Die Diode wirkt wie ein elektrisches Rückschlagventil (Durchlassrichtung leitet ab Schleusenspannung, Sperrrichtung blockiert); LED wandelt Strom am p-n-Übergang in Licht, die Solarzelle Licht direkt in Gleichstrom!',
    ['Eine Diode verstärkt Wechselspannung auf den doppelten Wert und lässt Strom in beide Richtungen völlig gleich durch',
     'Eine Solarzelle liefert direkt 230 V Wechselspannung für das Stromnetz, auch ohne Wechselrichter',
     'In Sperrrichtung einer Diode verschwindet die Grenzschicht und es fließt maximaler Kurzschlussstrom'],
    'Plus an p und Minus an n baut die Raumladungszone ab (Durchlass); umgepolt verbreitert sich die ladungsträgerfreie Sperrschicht!',
    'Der p-n-Übergang ermöglicht Gleichrichter-Dioden, hocheffiziente Leuchtdioden (Rekombination sendet Photonen) und Solarzellen (innerer Photoeffekt trennt Ladungen).'),
  makeQ('Wie funktioniert die Strahlungsbilanz der Erde beim „Treibhauseffekt“ physikalisch genau (Wellenlängen-Unterschied!)?',
    'Kurzwelliges sichtbares Sonnenlicht durchdringt die Atmosphäre fast ungehindert und erwärmt den Boden; die vom warmen Boden abgestrahlte LANGWELLIGE Infrarot-Wärmestrahlung wird von Treibhausgasen (CO₂, CH₄, H₂O) absorbiert und teilweise zurückgestrahlt!',
    ['Kohlenstoffdioxid lässt Infrarotwärme ungehindert ins Weltall entweichen, spiegelt aber sichtbares Sonnenlicht von unten auf die Erde',
     'Stickstoff (N₂) und Sauerstoff (O₂) sind die stärksten Treibhausgase und verursachen den gesamten Klimawandel',
     'Der Treibhauseffekt beruht auf der Reibungswärme der Erdrotation an den Wolken'],
    'Was passiert außerdem durch schmelzendes helles Meereis („Eis-Albedo-Rückkopplung“)? Dunkles Wasser absorbiert noch mehr Sonnenlicht statt es zu reflektieren – selbstverstärkende Erwärmung!',
    'Atmosphärische Spurengase (H₂O, CO₂, Methan, N₂O) wirken wellenlängenselektiv wie ein Wärmeschutz; die Verbrennung fossiler Energieträger verstärkt diesen Effekt anthropogen.')
];

const PHY_10_4_GENS = [
  (rng, idx) => {
    const mode = idx % 3;
    if (mode === 0) {
      const P = pick(rng, [460, 690, 920, 1150, 1380, 1840, 2300]);
      const I = P / 230;
      return makeQ(
        `Haushaltsstrom (${idx}): Ein Elektrogerät am 230-V-Netz hat die Nennleistung P = ${P.toLocaleString('de-DE')} W. Welche Stromstärke I fließt im Betrieb (und hält eine 16-A-Haushaltssicherung das allein aus)?`,
        `I = ${fmtDE(I)} A (ja, liegt sicher unter 16 A)`,
        [`I = ${fmtDE(P * 230)} A`, `I = ${fmtDE(230 / P, 3)} A`, `I = ${fmtDE(I * 10)} A (Sicherung löst sofort aus)`],
        `Stelle P = U · I nach der Stromstärke um: I = P / U = ${P} W / 230 V!`,
        `I = ${P} W / 230 V = ${fmtDE(I)} A (< 16 A).`
      );
    }
    if (mode === 1) {
      const pKw = pick(rng, [0.5, 1.0, 1.5, 2.0, 2.5]);
      const hours = pick(rng, [2, 4, 6, 8, 10]);
      const priceCent = pick(rng, [30, 35, 40]);
      const kwh = pKw * hours;
      const euro = (kwh * priceCent) / 100;
      return makeQ(
        `Stromkosten berechnen (${idx}): Ein Gerät mit P = ${fmtDE(pKw)} kW Leistung läuft insgesamt t = ${hours} Stunden (Strompreis: ${priceCent} Cent pro kWh). Wie hoch sind Energieverbrauch E und Stromkosten?`,
        `E = ${fmtDE(kwh)} kWh • Kosten: ${fmtDE(euro, 2)} €`,
        [`E = ${fmtDE(kwh * 1000)} kWh • Kosten: ${fmtDE(euro * 10, 2)} €`, `E = ${fmtDE(pKw / hours, 2)} kWh • Kosten: ${priceCent} Cent`, `E = ${fmtDE(kwh)} kWh • Kosten: ${fmtDE(euro * 100)} €`],
        `Rechne E = ${fmtDE(pKw)} kW · ${hours} h = ${fmtDE(kwh)} kWh und multipliziere mit ${fmtDE(priceCent / 100, 2)} €/kWh!`,
        `Verbrauch E = ${fmtDE(kwh)} kWh; bei ${priceCent} ct/kWh kostet der Betrieb ${fmtDE(euro, 2)} €.`
      );
    }
    const I = pick(rng, [10, 20, 50, 100]);
    const R = pick(rng, [2, 4, 5, 10]);
    const pLoss = I * I * R;
    return makeQ(
      `Leitungsverlust im Stromnetz (${idx}): Durch eine Fernleitung mit dem Gesamtwiderstand R_Kabel = ${R} Ω fließt der Strom I = ${I} A. Wie groß ist die thermische Verlustleistung P_V = I² · R im Kabel?`,
      `${pLoss.toLocaleString('de-DE')} W (${fmtDE(pLoss / 1000)} kW)`,
      [`${(I * R).toLocaleString('de-DE')} W (I nicht quadriert – das ist der Spannungsabfall in Volt!)`, `${fmtDE(I / R)} W`, `${(I * R * R).toLocaleString('de-DE')} W`],
      `Mit P_V = U_Kabel · I und U_Kabel = R · I gilt P_V = I² · R = ${I}² · ${R} W!`,
      `P_V = (${I} A)² · ${R} Ω = ${I * I} · ${R} W = ${pLoss.toLocaleString('de-DE')} W. (Bei zehnfacher Spannung und 1/10 Strom wären es nur noch ${pLoss / 100} W!)`
    );
  },
  (rng, idx) => {
    const semiCases = [
      { q: 'Eine Leuchtdiode (LED) mit Vorwiderstand leuchtet an einer Gleichspannungsquelle hell. Nun polst du die beiden Kabel an der Batterie um. Was passiert?', a: 'Die LED liegt nun in Sperrrichtung und bleibt dunkel, weil die verbreiterte Sperrschicht am p-n-Übergang keinen Stromfluss zulässt!', w1: 'Die LED leuchtet genauso hell weiter, wechselt aber ihre Lichtfarbe von Rot auf Blau', w2: 'Eine LED hat keine Polung und leuchtet in beiden Richtungen identisch', w3: 'Die LED kühlt das Zimmer durch Rückwärtsstrom ab' },
      { q: 'Warum muss man vor eine einzelne LED (Schleusenspannung ca. 2 V) an einer 9-V-Batterie zwingend einen passenden „Vorwiderstand“ in Reihe schalten?', a: 'Oberhalb der Schleusenspannung sinkt der Diodenwiderstand steil ab – der Vorwiderstand nimmt die restlichen 7 V auf und begrenzt den Strom gegen Durchbrennen!', w1: 'Der Vorwiderstand erhöht die Spannung an der LED von 9 V auf 230 V', w2: 'Man schaltet den Vorwiderstand immer parallel zur Batterie, um mehr Wärme zu erzeugen', w3: 'LEDs besitzen einen konstanten Widerstand von 100.000 Ω und brauchen nie Strombegrenzung' },
      { q: 'Welchen Vorteil bietet „Kraft-Wärme-Kopplung“ (Blockheizkraftwerk) gegenüber einem reinen Kondensations-Kohlekraftwerk (η_el ≈ 40 %)?', a: 'Neben dem erzeugten Strom wird auch die unvermeidbare Abwärme als Nah-/Fernwärme zum Heizen genutzt – der Gesamtnutzungsgrad des Brennstoffs steigt auf über 80 %!', w1: 'Durch Kraft-Wärme-Kopplung entsteht gar kein Kohlenstoffdioxid mehr bei der Erdgasverbrennung', w2: 'Die gesamte Abwärme lässt sich zu 100 % verlustfrei in elektrischen Strom zurückverwandeln', w3: 'Ein Blockheizkraftwerk benötigt überhaupt keinen Brennstoff' }
    ];
    const sc = semiCases[idx % semiCases.length];
    return makeQ(`Halbleiter & Energietechnik (${idx}): ${sc.q}`, sc.a, [sc.w1, sc.w2, sc.w3], 'Denke an Durchlass-/Sperrrichtung der Diode, steile Kennlinie (Vorwiderstand nötig!) und Abwärmenutzung!', sc.a);
  }
];

/* ============================================================================
   PHYSIK KLASSE 11 – OBERSTUFE Q1 & Q2 (phy_11_1 bis phy_11_4)
   ============================================================================ */

// ---------------- WELT 11.1: DAS ELEKTRISCHE FELD (Q1) ----------------
const PHY_11_1_STATICS = [
  makeQ('Wie ist der Vektor der elektrischen Feldstärke E⃗ definiert – und worin unterscheidet sich ein „homogenes“ Feld (Plattenkondensator) von einem „inhomogenen“ Radialfeld (Punktladung)?',
    'E⃗ = F⃗_el / q (Richtung = Kraftrichtung auf positive Probeladung +q); im homogenen Feld ist E⃗ überall gleich stark und parallel (E = U/d), im Radialfeld nimmt E ~ 1/r² nach außen ab!',
    ['E⃗ = F⃗_el · q; im Plattenkondensator ist die Feldstärke direkt vor der Plusplatte zehnmal größer als vor der Minusplatte',
     'Elektrische Feldlinien sind stets geschlossene Kreise ohne Anfang und Ende und zeigen von Minus nach Plus',
     'Im homogenen Feld hängt die Kraft F = q · E vom Ort zwischen den Platten ab'],
    'Elektrische Feldlinien beginnen auf positiven Ladungen (+) und enden auf negativen Ladungen (−); im Inneren des Plattenkondensators verlaufen sie parallel und äquidistant!',
    'Mit E = F/q (Einheit N/C = V/m) gilt im homogenen Kondensatorfeld ortsunabhängig E = U / d; das Coulomb-Feld einer Punktladung fällt gemäß E(r) ~ Q / r² ab.'),
  makeQ('Wie ist die Kapazität C eines Plattenkondensators definiert, wovon hängt sie geometrisch ab (C = ε₀·ε_r·A/d) – und was bewirkt das Einschieben einer Isolatorplatte (Dielektrikum mit ε_r > 1)?',
    'C = Q / U in Farad (1 F = 1 C/V); C wächst mit Plattenfläche A, sinkt mit Abstand d und VERGRÖSSERT sich durch Polarisation im Dielektrikum um den Faktor ε_r!',
    ['Ein isolierendes Dielektrikum (z. B. Glas mit ε_r = 5) senkt die Kapazität C auf ein Fünftel ab',
     'Verdoppelt man die angelegte Spannung U am selben Kondensator, verdoppelt sich auch seine Kapazität C',
     'Je größer der Plattenabstand d gewählt wird, desto größer wird die Kapazität C'],
    'Polarisationsladungen im Dielektrikum schwächen das innere Feld ab → bei festem Q sinkt U → C = Q/U steigt auf das ε_r-Fache!',
    'C = ε₀ · ε_r · A / d ist eine reine Bauteilkonstante (unabhängig von U oder Q); die gespeicherte Feldenergie beträgt E_el = ½ · C · U² = ½ · Q · U.'),
  makeQ('Vergleiche zwei Experimente beim Auseinanderziehen der Platten (Abstand d → 2d): Fall A: Kondensator BLEIBT an konstanter Spannungsquelle U₀; Fall B: Kondensator wurde VORHER von der Quelle getrennt!',
    'Bei beiden halbiert sich C! Fall A (U = U₀ fest): Q halbiert sich und E = U₀/d halbiert sich • Fall B (Q = Q₀ fest!): U = Q₀/C verdoppelt sich und E = U/d bleibt KONSTANT!',
    ['In beiden Fällen bleiben sowohl Ladung Q als auch Spannung U und Feldstärke E unverändert',
     'Fall B (getrennt): Die Ladung Q fließt in die Luft ab, sodass U konstant bleibt und E sich verdoppelt',
     'Fall A (angeschlossen): Die Spannung verdoppelt sich trotz fester Quelle U₀'],
    'Prüfe immer zuerst die Erhaltungsgröße: Angeschlossen an Quelle → U = konstant! Abgetrennt isoliert → Q = konstant (und weil man gegen die Plattenanziehung Arbeit verrichtet, verdoppelt sich in Fall B die Feldenergie ½·Q₀·U)!',
    'Klassische Abitur-Falle: Bei festem U sinkt E = U/d mit 1/d; bei festem Q bleibt die Flächenladungsdichte Q/A und damit E = Q/(ε₀·A) beim Ziehen konstant!'),
  makeQ('Welchen zeitlichen Verlauf zeigen Kondensatorspannung U_C(t) und Entladestrom I(t) beim Entladen eines Kondensators C über einen Ohm’schen Widerstand R?',
    'Beide Größen klingen exponentiell gegen null ab: U_C(t) = U₀ · e^(−t / (R·C)) – nach einer Zeitkonstante τ = R · C sind jeweils noch ca. 36,8 % (1/e) des Startwerts vorhanden!',
    ['Die Spannung U_C(t) fällt linear als gerade Linie ab und erreicht exakt zur Zeit t = R · C den Wert null',
     'Beim Entladen bleibt die Stromstärke I konstant, bis der Kondensator schlagartig leer ist',
     'Beim AUFLADEN über R wächst sowohl U_C(t) als auch der Ladestrom I(t) exponentiell gegen unendlich'],
    'Beim AUFLADEN steigt U_C(t) = U₀·(1 − e^(−t/RC)) gegen U₀, während der Ladestrom I(t) ebenfalls exponentiell von U₀/R gegen null fällt!',
    'Wegen I(t) = U_C(t)/R ist die Änderungsrate der Ladung stets proportional zum aktuellen Restbestand – das führt auf den exponentiellen Abfall mit τ = R · C (und T₁/₂ = ln(2)·R·C ≈ 0,693·R·C).')
];

const PHY_11_1_GENS = [
  (rng, idx) => {
    const mode = idx % 3;
    if (mode === 0) {
      const cMicro = pick(rng, [2, 4, 10, 20, 50, 100]);
      const U = pick(rng, [10, 20, 50, 100, 200]);
      const qMilli = (cMicro * U) / 1000; // µF * V = µC -> /1000 = mC
      const eMilliJ = 0.5 * cMicro * U * U / 1000; // 0.5 * µF * V² = µJ -> /1000 = mJ
      const askEnergy = idx % 2 === 0;
      return askEnergy
        ? makeQ(
            `Feldenergie im Kondensator (${idx}): Ein Kondensator der Kapazität C = ${cMicro} µF (${cMicro}·10⁻⁶ F) wird auf U = ${U} V aufgeladen. Wie groß ist die gespeicherte elektrische Energie E_el = ½ · C · U² in Millijoule (1 mJ = 10⁻³ J)?`,
            `${fmtDE(eMilliJ, 2)} mJ`,
            [`${fmtDE(eMilliJ * 2, 2)} mJ (Faktor ½ vergessen!)`, `${fmtDE(qMilli, 2)} mJ (U nicht quadriert!)`, `${fmtDE(eMilliJ * 1000)} J (Einheitenvorsatz µ = 10⁻⁶ vergessen!)`],
            `Rechne E_el = 0,5 · ${cMicro}·10⁻⁶ F · (${U} V)² = ${0.5 * cMicro * U * U} · 10⁻⁶ J und teile für mJ durch 1.000!`,
            `E_el = 0,5 · ${cMicro} µF · ${U * U} V² = ${0.5 * cMicro * U * U} µJ = ${fmtDE(eMilliJ, 2)} mJ.`
          )
        : makeQ(
            `Kondensatorladung (${idx}): Welche Ladung Q speichert ein Kondensator mit C = ${cMicro} µF bei einer Ladespannung von U = ${U} V (in Millicoulomb, 1 mC = 1.000 µC)?`,
            `${fmtDE(qMilli, 3)} mC (${cMicro * U} µC)`,
            [`${fmtDE(U / cMicro, 2)} mC`, `${fmtDE(qMilli * 1000)} C`, `${fmtDE(eMilliJ, 2)} mC`],
            `Q = C · U: ${cMicro} µF · ${U} V = ${cMicro * U} µC = ${fmtDE(qMilli, 3)} mC!`,
            `Q = C · U = ${cMicro}·10⁻⁶ F · ${U} V = ${cMicro * U} µC = ${fmtDE(qMilli, 3)} mC.`
          );
    }
    if (mode === 1) {
      const rKilo = pick(rng, [10, 20, 50, 100, 200]); // kΩ = 10³ Ω
      const cMicro = pick(rng, [10, 20, 50, 100]);     // µF = 10⁻⁶ F
      const tauSec = (rKilo * cMicro) / 1000;          // 10³ * 10⁻⁶ = 10⁻³ s
      return makeQ(
        `RC-Entladekurve (${idx}): Ein Kondensator mit C = ${cMicro} µF entlädt sich über einen Widerstand R = ${rKilo} kΩ (${(rKilo * 1000).toLocaleString('de-DE')} Ω). Wie groß ist die Zeitkonstante τ = R · C (Zeit bis zum Abfall auf 1/e ≈ 36,8 %)?`,
        `τ = ${fmtDE(tauSec, 2)} s`,
        [`τ = ${fmtDE(tauSec * 1000)} s (10³ · 10⁻⁶ falsch verrechnet!)`, `τ = ${fmtDE(rKilo / cMicro, 2)} s`, `τ = ${fmtDE(tauSec * 0.693, 3)} s (das ist die Halbwertszeit ln(2)·τ!)`],
        `kΩ (10³) mal µF (10⁻⁶) ergibt Millisekunden (10⁻³ s): τ = ${rKilo} · ${cMicro} ms!`,
        `τ = R · C = ${rKilo}·10³ Ω · ${cMicro}·10⁻⁶ F = ${rKilo * cMicro}·10⁻³ s = ${fmtDE(tauSec, 2)} s.`
      );
    }
    const E = pick(rng, [5000, 10000, 20000, 50000]);
    const qNano = pick(rng, [2, 4, 5, 8, 10]); // nC = 10⁻⁹ C
    const fMicroN = (E * qNano) / 1000;        // V/m * 10⁻⁹ C = 10⁻⁹ N -> /1000 = 10⁻⁶ N (µN)
    return makeQ(
      `Kraft im E-Feld (${idx}): Auf ein geladenes Öltröpfchen mit q = ${qNano} nC (${qNano}·10⁻⁹ C) wirkt ein homogenes elektrisches Feld der Stärke E = ${E.toLocaleString('de-DE')} V/m. Wie groß ist die elektrische Kraft F_el = q · E in Mikronewton (1 µN = 10⁻⁶ N)?`,
      `${fmtDE(fMicroN, 2)} µN`,
      [`${fmtDE(E / qNano)} µN`, `${fmtDE(fMicroN * 1000)} mN`, `${fmtDE(fMicroN / 1000, 4)} µN`],
      `F_el = q · E = ${qNano}·10⁻⁹ C · ${E} N/C = ${qNano * E}·10⁻⁹ N = ${fmtDE(fMicroN, 2)}·10⁻⁶ N!`,
      `Mit 1 V/m = 1 N/C ergibt sich F_el = ${fmtDE(fMicroN, 2)} µN.`
    );
  },
  (rng, idx) => {
    const millikan = [
      { q: 'Im Millikan-Versuch schwebt ein negativ geladenes Öltröpfchen der Masse m kräftefrei zwischen zwei waagerechten Kondensatorplatten (Abstand d, Spannung U). Welche Gleichung gilt im Schwebezustand?', a: 'Elektrische Kraft nach oben = Gewichtskraft nach unten: q · (U / d) = m · g  ⇒  q = m · g · d / U (alle Ladungen sind ganzzahlige Vielfache von e ≈ 1,60·10⁻¹⁹ C!)', w1: 'q · U · d = m / g, und man findet beliebig kleine Bruchteile der Elementarladung wie 0,3·e', w2: 'Im Schwebezustand muss die obere Kondensatorplatte negativ geladen sein, um das negative Tröpfchen anzuziehen', w3: 'Ein Öltröpfchen schwebt im E-Feld auch dann, wenn es völlig ungeladen (q = 0) ist' },
      { q: 'Wie verläuft die Bahn eines Elektrons, das mit hoher Anfangsgeschwindigkeit v₀ waagerecht (senkrecht zu den Feldlinien) in das homogene Querfeld eines Plattenkondensators einschießt?', a: 'Auf einer Wurfparabel Richtung Plusplatte (konstante Geschwindigkeit v₀ in x-Richtung, konstante Beschleunigung a_y = e·E/m in y-Richtung – analog zum waagerechten Wurf!)', w1: 'Auf einer exakten Kreisbahn mit konstantem Radius innerhalb des Plattenkondensators (das gilt im homogenen B-Feld!)', w2: 'Es knickt sofort beim Eintritt scharf im rechten Winkel zur Plusplatte ab', w3: 'Es wird zur Minusplatte hin abgelenkt' },
      { q: 'Warum ist man im Inneren einer geschlossenen Autokarosserie oder eines Metallkäfigs bei einem Blitzeinschlag vor dem elektrischen Feld geschützt?', a: 'Faraday’scher Käfig: Influenzladungen verschieben sich auf der metallischen Außenhülle so, dass der Innenraum nahezu feldfrei bleibt!', w1: 'Weil die vier dünnen Gummireifen einen kilometerlangen Blitzfunken zuverlässig isolieren', w2: 'Weil Metall Blitze magnetisch abstößt, sodass ein Auto niemals getroffen werden kann', w3: 'Weil die Glasscheiben des Autos als perfekte Blitzableiter in den Boden wirken' }
    ];
    const mk = millikan[idx % millikan.length];
    return makeQ(`Elektrostatik-Konzepte Q1 (${idx}): ${mk.q}`, mk.a, [mk.w1, mk.w2, mk.w3], 'Denke an Kräftegleichgewicht F_el = F_G (Quantisierung von q = n·e), Parabelbahn im E-Feld und den Faraday-Käfig!', mk.a);
  }
];

// ---------------- WELT 11.2: GELADENE TEILCHEN IN E- & B-FELDERN (Q1) ----------------
const PHY_11_2_STATICS = [
  makeQ('Welche Endgeschwindigkeit v erreicht ein Elektron (Ladung e, Masse m_e) aus der Ruhe nach Durchlaufen der Beschleunigungsspannung U_B in einer Elektronenkanone?',
    'Aus e · U_B = ½ · m_e · v² folgt v = √(2 · e · U_B / m_e) – um v zu VERDOPPELN, muss man die Beschleunigungsspannung U_B also VERVIERFACHEN!',
    ['v ist direkt proportional zu U_B: Doppelte Beschleunigungsspannung liefert doppelte Elektronengeschwindigkeit',
     'Schwere Protonen erreichen bei derselben Beschleunigungsspannung U_B dieselbe Geschwindigkeit v wie leichte Elektronen (gleiches E_kin, aber viel kleineres v!)',
     'Durch den glühenden Heizdraht allein (Glühemission) erhalten die Elektronen bereits 90 % der Lichtgeschwindigkeit ohne Anodenspannung'],
    'Heizspannung U_H löst Elektronen nur aus der Kathode (Glühemission); erst U_B zwischen Kathode (−) und Loch-Anode (+) verrichtet die Arbeit W = e · U_B!',
    'Energieansatz in der Elektronenkanone: Elektrische Beschleunigungsarbeit e · U_B wird zu kinetischer Energie ½ · m_e · v² ⇒ v ~ √U_B.'),
  makeQ('Wie wirkt die Lorentzkraft F_L auf ein Teilchen der Ladung q, das mit v⃗ ins Magnetfeld B⃗ eintritt – und wann ist F_L gleich null?',
    'F_L = |q| · v · B · sin(α) steht senkrecht auf v⃗ UND B⃗ (Linke-Hand-Regel für Elektronen, Rechte-Hand-Regel für +q); für ruhende Ladungen (v = 0) oder Flug PARALLEL zu den Feldlinien (v⃗ ∥ B⃗) ist F_L = 0!',
    ['Auf ein ruhendes Elektron (v = 0) im starken Homogenmagnetfeld wirkt die maximale Lorentzkraft in Richtung des Nordpols',
     'Schießt ein Elektron parallel zu den magnetischen Feldlinien ein, wird es auf eine enge Kreisbahn gezwungen',
     'Die Lorentzkraft beschleunigt das Elektron in Flugrichtung auf immer größere kinetische Energie'],
    'Und was passiert beim schrägen Einschuss (z. B. 30° zu B⃗)? v_∥ bleibt konstant, v_⊥ führt auf eine Kreisbahn → insgesamt entsteht eine SCHRAUBENBAHN um die Feldlinien!',
    'Nur die Geschwindigkeitskomponente senkrecht zu B⃗ erfährt Lorentzkraft; da F_L ⊥ v⃗ gilt, bleibt der Geschwindigkeitsbetrag |v⃗| und E_kin im statischen B-Feld stets konstant.'),
  makeQ('Im Fadenstrahlrohr zwingt ein homogenes Magnetfeld B (aus Helmholtz-Spulen) mit U_B beschleunigte Elektronen auf eine leuchtende Kreisbahn vom Radius r. Wie bestimmt man daraus die spezifische Elektronenladung e / m_e?',
    'Kräftegleichgewicht Lorentzkraft = Zentripetalkraft (e·v·B = m_e·v²/r ⇒ r = m_e·v/(e·B)) zusammen mit v = √(2·e·U_B/m_e) liefert: e / m_e = 2 · U_B / (B² · r²)!',
    ['Aus e / m_e = B · r / U_B; wenn man die Magnetfeldstärke B verdoppelt, wird der Kreisbahnradius r ebenfalls doppelt so groß',
     'Der Kreisbahnradius r hängt im Fadenstrahlrohr gar nicht von der Beschleunigungsspannung U_B ab',
     'Im Fadenstrahlrohr herrscht absolutes Hochvakuum ohne jedes Edelgas, weil Elektronen von selbst grün leuchten'],
    'Kontrolle der Abhängigkeiten in r = √(2·m_e·U_B / e) / B: Größeres B krümmt STÄRKER → kleinerer Radius r! Größeres U_B (schneller) → größerer Radius r!',
    'Spuren feinen Restgases (z. B. Wasserstoff/Helium) werden durch Stoßanregung zum Leuchten gebracht und machen r messbar → e/m_e ≈ 1,76 · 10¹¹ C/kg.'),
  makeQ('Wie entsteht an einem stromdurchflossenen Leiterplättchen im senkrechten Magnetfeld B die „Hall-Spannung“ U_H – und wozu setzt man Hall-Sonden ein?',
    'Die Lorentzkraft drängt bewegte Ladungsträger an eine Seitenkante, bis das aufgebaute elektrische Querfeld E_H die Lorentzkraft exakt kompensiert (e·E_H = e·v_D·B ⇒ U_H = b·v_D·B ~ B) – ideal zur Magnetfeldmessung!',
    ['Die Hall-Spannung wächst unbegrenzt weiter an, solange der Strom durch das Plättchen fließt',
     'Aus dem Vorzeichen der Hall-Spannung kann man grundsätzlich NICHT erkennen, ob negative Elektronen oder positive Löcher leiten',
     'Die Hall-Spannung ist umso größer, je dicker (d) das verwendete massive Kupferblock-Stück in Feldrichtung ist'],
    'Mit U_H = (1 / (n · e)) · (I · B / d): Je DÜNNER das Halbleiterplättchen d und je kleiner die Ladungsträgerdichte n (Halbleiter statt Metall!), desto größer und besser messbar wird U_H!',
    'Im Gleichgewicht gilt U_H / b = v_D · B; Hall-Sensoren messen direkt die magnetische Flussdichte B und weisen das Vorzeichen der Ladungsträger nach.')
];

const PHY_11_2_GENS = [
  (rng, idx) => {
    const mode = idx % 3;
    if (mode === 0) {
      const factorU = pick(rng, [4, 9, 16, 25]);
      const multV = Math.sqrt(factorU);
      const v0Mio = pick(rng, [2, 3, 4, 5]);
      return makeQ(
        `Elektronenkanone (${idx}): Bei einer Beschleunigungsspannung U₀ erreichen Elektronen die Geschwindigkeit v₀ = ${v0Mio}·10⁶ m/s (nichtrelativistisch). Welche Geschwindigkeit v erreichen sie, wenn du die Beschleunigungsspannung auf ${factorU}·U₀ erhöhst?`,
        `${v0Mio * multV}·10⁶ m/s (${multV}-fache Geschwindigkeit)`,
        [`${v0Mio * factorU}·10⁶ m/s (${factorU}-fache Geschwindigkeit – Wurzel vergessen!)`, `${fmtDE(v0Mio / multV, 2)}·10⁶ m/s`, `${v0Mio}·10⁶ m/s`],
        `Wegen v = √(2·e·U_B / m) gilt v ~ √U_B → ${factorU}-fache Spannung bewirkt √${factorU} = ${multV}-fache Geschwindigkeit!`,
        `v_neu = √${factorU} · v₀ = ${multV} · ${v0Mio}·10⁶ m/s = ${v0Mio * multV}·10⁶ m/s.`
      );
    }
    if (mode === 1) {
      const E = pick(rng, [3000, 4500, 6000, 9000, 12000, 15000]);
      const B = pick(rng, [0.01, 0.015, 0.02, 0.03, 0.05]);
      const v = Math.round(E / B);
      return makeQ(
        `Wien’scher Geschwindigkeitsfilter (${idx}): Ein Ionenstrahl durchfliegt gekreuzte Felder mit E = ${E.toLocaleString('de-DE')} V/m und B = ${fmtDE(B, 3)} T. Welche Geschwindigkeit v müssen die Ionen haben, damit sie geradlinig unabgelenkt passieren?`,
        `${v.toLocaleString('de-DE')} m/s`,
        [`${fmtDE(E * B)} m/s`, `${fmtDE(B / E, 6)} m/s`, `${(v * 2).toLocaleString('de-DE')} m/s`],
        `Kräftegleichgewicht F_el = F_L ⇒ q·E = q·v·B ⇒ v = E / B (unabhängig von Masse und Ladung der Ionen)!`,
        `v = ${E} (V/m) / ${fmtDE(B, 3)} T = ${v.toLocaleString('de-DE')} m/s.`
      );
    }
    const r0Cm = pick(rng, [4, 6, 8, 10]);
    const doubleB = idx % 2 === 0;
    return doubleB
      ? makeQ(
          `Kreisbahn im Fadenstrahlrohr (${idx}): Elektronen kreisen bei konstanter Spannung U_B im Magnetfeld B₀ auf dem Radius r₀ = ${r0Cm} cm. Auf welchen Wert ändert sich der Radius r, wenn der Spulenstrom und damit B₀ VERDOPPELT wird?`,
          `r = ${r0Cm / 2} cm (Radius halbiert sich)`,
          [`r = ${r0Cm * 2} cm (Radius verdoppelt sich)`, `r = ${r0Cm / 4} cm (Radius viertelt sich)`, `r bleibt bei ${r0Cm} cm`],
          `Aus r = m·v / (e·B) folgt bei festem v: r ~ 1/B → doppelte Flussdichte B krümmt doppelt so stark (halber Radius)!`,
          `Doppeltes Magnetfeld B liefert doppelte Lorentzkraft und zwingt die Elektronen auf den halben Bahnradius r = ${r0Cm / 2} cm.`
        )
      : makeQ(
          `Massenspektrometer (${idx}): Einfach positiv geladene Neon-Isotope ²⁰Ne⁺ und ²²Ne⁺ treten mit GLEICHER Geschwindigkeit v senkrecht in dasselbe Magnetfeld B ein (r = m·v / (q·B)). Welches Isotop beschreibt den größeren Halbkreisradius?`,
          `Das schwerere Isotop ²²Ne⁺ beschreibt den um den Faktor 22/20 = 1,10 größeren Radius r`,
          ['Das leichtere Isotop ²⁰Ne⁺ beschreibt den größeren Radius, weil es schneller abgelenkt wird',
           'Beide Isotope treffen exakt denselben Punkt auf dem Detektor, weil ihre Ladung +e gleich ist',
           'Neutrale Atome ohne Ladung werden im Magnetfeld noch stärker auf Kreisbahnen getrennt'],
          'Bei gleichem v, gleichem q und gleichem B ist der Bahnradius r = m·v/(q·B) direkt proportional zur Ionenmasse m!',
          'Schwerere Isotope sind träger und lassen sich auf die weniger stark gekrümmte Bahn (größeres r) ablenken – so trennt das Massenspektrometer Isotope.'
        );
  }
];

// ---------------- WELT 11.3: INDUKTION & ELEKTROMAGNETISCHER SCHWINGKREIS (Q2) ----------------
const PHY_11_3_STATICS = [
  makeQ('Wie lautet das allgemeine Faraday’sche Induktionsgesetz U_ind = −N · dΦ/dt mit dem magnetischen Fluss Φ = B · A · cos(φ) – auf welche DREI Arten kann man also eine Spannung induzieren?',
    '1. Zeitliche Änderung der Flussdichte B(t), 2. Änderung der vom Feld durchsetzten Fläche A(t) (Leiterschaukel) oder 3. Drehung der Spule im Feld φ(t) (Wechselstromgenerator: U(t) = N·B·A·ω·sin(ωt))!',
    ['Eine konstante, noch so starke Flussdichte B in einer ruhenden Spule fester Fläche A induziert dauerhaft eine hohe Gleichspannung',
     'Das Minuszeichen im Induktionsgesetz bedeutet, dass Induktionsspannungen niemals positive Werte annehmen können',
     'Für φ = 90° (Feldlinien streifen parallel an der Spulenfläche vorbei) ist der magnetische Fluss Φ = B · A maximal'],
    'Achtung Winkel φ: Gemessen zwischen Feldvektor B⃗ und Flächennormalenvektor n⃗ (senkrecht auf der Spulenfläche → φ = 0° ⇒ cos(0°) = 1 ⇒ maximaler Fluss Φ = B·A)!',
    'Nicht die Stärke des Flusses Φ selbst, sondern ausschließlich seine ZEITLICHE ÄNDERUNGSRATE ΔΦ/Δt (bzw. Φ̇) induziert Spannung; das Minuszeichen drückt die Lenz’sche Regel aus.'),
  makeQ('Was versteht man unter „Selbstinduktion“ beim Ein- und Ausschalten einer großen Spule mit Eisenkern (Induktivität L in Henry) – und warum blitzt am Schalter beim AUSSCHALTEN oft ein kräftiger Funke?',
    'Die eigene Stromänderung dI/dt induziert in der Spule selbst eine Gegenspannung U_L = −L · dI/dt (verzögert den Stromanstieg beim Einschalten; beim abrupten Ausschalten ist |dI/dt| extrem groß → riesige Spannungsspitze schlägt als Funke über)!',
    ['Beim Einschalten leuchtet eine Lampe hinter einer großen Spule schneller auf als hinter einem gleich großen Ohm’schen Widerstand',
     'Die Selbstinduktionsspannung unterstützt nach der Lenz’schen Regel jede Stromänderung und verdoppelt den Einschaltstrom sofort',
     'Im stationären Dauerbetrieb bei konstantem Gleichstrom I = konst. erzeugt die Induktivität L dauerhaft eine hohe Gegenspannung'],
    'Ist der Gleichstrom erst konstant (dI/dt = 0), verschwindet U_L = −L · 0 = 0 sofort – beim plötzlichen Unterbrechen fällt I aber in Millisekunden ab (riesiges |dI/dt|)!',
    'Nach Lenz wirkt Selbstinduktion jeder Änderung des eigenen Spulenstroms entgegen; im Magnetfeld der Spule steckt die Energie E_mag = ½ · L · I².'),
  makeQ('Wie pendelt die Energie in einem ungedämpften elektromagnetischen LC-Schwingkreis – und wie lauten die Phasenbeziehungen zwischen Kondensatorspannung U_C(t) und Spulenstrom I(t)?',
    'Zwischen elektrischer Feldenergie im Kondensator (½·C·U²) und magnetischer Feldenergie in der Spule (½·L·I²): Wenn U_C maximal ist (Kondensator voll), ist I = 0; wenn U_C = 0 ist, erreicht die Stromstärke |I| ihr Maximum (90° = T/4 phasenverschoben)!',
    ['Spannung U_C und Stromstärke I erreichen im Schwingkreis immer exakt zum selben Zeitpunkt gemeinsam ihr Maximum und gleichzeitig null',
     'Nach einer Viertelperiode T/4 ist die Gesamtenergie im idealen LC-Kreis kurzzeitig komplett null',
     'Die Eigenfrequenz f = 2π · √(L · C) wächst, je größer man Spule L und Kondensator C wählt'],
    'Mechanische Analogie zum Federpendel: Kondensator voll (U_max, I = 0) ≙ Umkehrpunkt (E_spann,max, v = 0); Kondensator entladen (U = 0, I_max) ≙ Nulldurchgang (v_max)!',
    'Mit der Thomson’schen Schwingungsgleichung T = 2π·√(L·C) bzw. f = 1/(2π·√(L·C)) wechseln sich elektrisches und magnetisches Feld im Viertelperiodentakt ab.'),
  makeQ('Wie entsteht aus einem geschlossenen LC-Schwingkreis ein „Hertz’scher Dipol“, der elektromagnetische Wellen abstrahlt – und welche Länge l hat ein solcher Stabdipol für Grundschwingungs-Resonanz?',
    'Man biegt Kondensatorplatten und Windungen zu einem geraden Stab auseinander (offener Schwingkreis); für Grundresonanz gilt Stabgesamtlänge l = λ / 2 (stehende Welle mit Strombauch in der Mitte und Spannungsbäuchen an den Enden)!',
    ['Ein Dipol muss für optimale Abstrahlung die Gesamtlänge l = 4 · λ haben und an beiden Enden einen maximalen Strombauch aufweisen',
     'Elektromagnetische Wellen benötigen zur Ausbreitung zwingend Luft und stehen aus longitudinalen Druckwellen',
     'Im Fernfeld einer elektromagnetischen Welle stehen E⃗-Feld und B⃗-Feld parallel zur Ausbreitungsrichtung c⃗'],
    'An den freien Stabenden kann kein Strom weiterfließen → dort müssen Stromknoten (I = 0) und Ladungs-/Spannungsbäuche sitzen → Abstand Ende zu Ende = halbe Wellenlänge λ/2!',
    'Sich zeitlich ändernde E- und B-Felder erzeugen sich gegenseitig im Raum, lösen sich vom λ/2-Dipol ab und breiten sich als Transversalwelle (E⃗ ⊥ B⃗ ⊥ c⃗) mit Lichtgeschwindigkeit c ≈ 3·10⁸ m/s aus.')
];

const PHY_11_3_GENS = [
  (rng, idx) => {
    const mode = idx % 3;
    if (mode === 0) {
      const pairs = [
        { fMHz: 100, lam: 3.0 },   // UKW-Radio 100 MHz -> λ = 3 m -> Dipol 1,5 m
        { fMHz: 50,  lam: 6.0 },
        { fMHz: 150, lam: 2.0 },
        { fMHz: 300, lam: 1.0 },
        { fMHz: 600, lam: 0.5 },
        { fMHz: 75,  lam: 4.0 }
      ];
      const p = pairs[idx % pairs.length];
      const dipolLen = p.lam / 2;
      return makeQ(
        `Hertz’scher λ/2-Dipol (${idx}): Ein Sender strahlt elektromagnetische Wellen mit f = ${p.fMHz} MHz (${p.fMHz}·10⁶ Hz, c = 3,0·10⁸ m/s) ab. Wie groß sind Wellenlänge λ und optimale Gesamtlänge l einer λ/2-Dipolantenne?`,
        `λ = ${fmtDE(p.lam)} m und Dipollänge l = ${fmtDE(dipolLen)} m`,
        [`λ = ${fmtDE(p.lam)} m und Dipollänge l = ${fmtDE(p.lam * 2)} m`, `λ = ${fmtDE(dipolLen)} m und Dipollänge l = ${fmtDE(p.lam)} m`, `λ = ${fmtDE(p.lam * 10)} m und l = ${fmtDE(dipolLen * 10)} m`],
        `Zuerst λ = c / f = 300·10⁶ (m/s) / (${p.fMHz}·10⁶ 1/s) = ${fmtDE(p.lam)} m, danach Antennenlänge l = λ / 2!`,
        `Mit λ = c / f = ${fmtDE(p.lam)} m benötigt der Halbwellendipol die Gesamtlänge l = λ / 2 = ${fmtDE(dipolLen)} m.`
      );
    }
    if (mode === 1) {
      const lFactor = pick(rng, [4, 9]);
      const cFactor = pick(rng, [1, 4]);
      const prodSqrt = Math.sqrt(lFactor * cFactor);
      const f0kHz = prodSqrt * pick(rng, [10, 20, 30, 50]);
      return makeQ(
        `Thomson-Schwingungsgleichung (${idx}): Ein LC-Schwingkreis hat die Eigenfrequenz f₀ = ${f0kHz} kHz. Auf welche Frequenz f sinkt er, wenn du die Induktivität L auf das ${lFactor}-Fache${cFactor > 1 ? ` und die Kapazität C auf das ${cFactor}-Fache` : ''} vergrößerst?`,
        `${f0kHz / prodSqrt} kHz (1/${prodSqrt} von f₀)`,
        [`${f0kHz * prodSqrt} kHz`, `${fmtDE(f0kHz / (lFactor * cFactor), 1)} kHz (Wurzel vergessen!)`, `${f0kHz} kHz`],
        `f = 1 / (2π · √(L · C)) → L·C wächst um den Faktor ${lFactor * cFactor}, der Nenner wächst um √${lFactor * cFactor} = ${prodSqrt}!`,
        `Größeres L und C machen den Schwingkreis „träger“: f_neu = ${f0kHz} kHz / ${prodSqrt} = ${f0kHz / prodSqrt} kHz.`
      );
    }
    const L = pick(rng, [0.2, 0.5, 0.8, 1.2, 2.0]);
    const dI = pick(rng, [2, 4, 5, 6, 10]);
    const dt = pick(rng, [0.05, 0.1, 0.2]);
    const uSelf = L * (dI / dt);
    return makeQ(
      `Selbstinduktionsspannung (${idx}): In einer Spule der Induktivität L = ${fmtDE(L)} H fällt die Stromstärke beim Abschalten in Δt = ${fmtDE(dt)} s gleichmäßig um ΔI = ${dI} A ab. Wie groß ist der Betrag der induzierten Selbstinduktionsspannung |U_L|?`,
      `${fmtDE(uSelf)} V`,
      [`${fmtDE(L * dI * dt)} V`, `${fmtDE(dI / (L * dt))} V`, `${fmtDE(L * dI)} V`],
      `Nutze |U_L| = L · |ΔI / Δt| = ${fmtDE(L)} H · (${dI} A / ${fmtDE(dt)} s)!`,
      `|U_L| = ${fmtDE(L)} · ${fmtDE(dI / dt)} V = ${fmtDE(uSelf)} V.`
    );
  }
];

// ---------------- WELT 11.4: WELLENOPTIK & SPEKTREN (Q2) ----------------
const PHY_11_4_STATICS = [
  makeQ('Was besagt das „Huygens’sche Prinzip“ – und warum brauchen wir für ein zeitlich stabiles Interferenzmuster mit Licht zwingend „kohärentes“ Licht (z. B. Laser oder ein Doppelspalt vor EINER Quelle)?',
    'Jeder Punkt einer Wellenfront ist Ausgangspunkt kugelförmiger Elementarwellen, deren Einhüllende die neue Wellenfront bildet; nur bei fester Phasenbeziehung (gleiche Frequenz & konstanter Phasenunterschied = Kohärenz) bleibt das Interferenzmuster ortsfest sichtbar!',
    ['Zwei völlig getrennte Taschenlampen erzeugen an der Wand ein gestochen scharfes Streifenmuster aus hellen und dunklen Interferenzstreifen',
     'Huygens bewies, dass Licht ausschließlich aus schweren Kugeln besteht und sich an Kanten niemals beugt',
     'Kohärentes Licht bedeutet ein Gemisch aller Wellenlängen von Infrarot bis Ultraviolett mit ständig springender Phase'],
    'Zwei unabhängige Glühlampen senden alle ~10⁻⁸ s unkorrelierte Wellenzüge aus – Maxima und Minima verwischen fürs Auge sofort zu gleichmäßiger Helligkeit!',
    'Kohärenz (feste Phasenkopplung und gleiche Wellenlänge) ist die Grundvoraussetzung für beobachtbare stationäre Interferenzmuster.'),
  makeQ('Worin unterscheidet sich das Interferenzbild eines „optischen Gitters“ (z. B. 500 Spalte pro mm) auf dem Schirm von dem eines einfachen Doppelspalts gleicher Gitterkonstante g – und warum werden Farben im Gitter anders sortiert als im Glasprisma?',
    'Am Gitter sind die Hauptmaxima (sin α_k = k·λ/g) extrem SCHARF, hell und durch breite dunkle Zonen getrennt; für weißes Licht wird ROT (großes λ!) am Gitter STÄRKER gebeugt als Violett – genau umgekehrt zur Brechung im Glasprisma!',
    ['Am Gitter wird kurzwelliges violettes Licht am weitesten nach außen gebeugt und rotes Licht am wenigsten',
     'Das Maximum 0. Ordnung in der Mitte spaltet weißes Licht bereits in alle Regenbogenfarben auf',
     'Ein optisches Gitter erzeugt breitere, verwaschenere Streifen als ein Doppelspalt'],
    'Blick in die Formel sin(α_k) = k · λ / g: Für k = 0 ist α₀ = 0° für ALLE Farben (weißes Zentralmaximum!); für k ≥ 1 liefert größeres λ (Rot ~650 nm vs. Violett ~400 nm) den größeren Winkel α_k!',
    'Vielstrahlinterferenz am Gitter liefert messerscharfe Spektrallinien; Beugungsspektren lenken langwelliges Rot am stärksten ab, Dispersionsprismen dagegen kurzwelliges Violett.'),
  makeQ('Auf welche Bedingung muss man beim „Einzelspalt“ der Spaltbreite b besonders achten (Achtung Verwechslungsgefahr mit dem Doppelspalt!)?',
    'Am Einzelspalt liefert b · sin(α_k) = k · λ (mit k = 1, 2, 3...) die MINIMA (Dunkelstellen!), während in der Mitte bei α = 0° ein doppelt so breites helles Hauptmaximum liegt – und je SCHMALER der Spalt b, desto BREITER fächert die Beugungsfigur auf!',
    ['Am Einzelspalt liefert b · sin(α_k) = k · λ wie beim Gitter die hellen Hauptmaxima, und bei α = 0° herrscht Dunkelheit',
     'Macht man den Einzelspalt halb so schmal, schrumpft auch das helle Hauptmaximum auf dem Schirm auf die halbe Breite',
     'Ein Einzelspalt erzeugt überhaupt keine Interferenz, weil dort keine zweite Öffnung vorhanden ist'],
    'Teile das Strahlenbündel im Einzelspalt bei b·sin(α) = 1·λ gedanklich in zwei Hälften (je b/2): Zu jedem Strahl der oberen Hälfte gibt es genau einen im Abstand b/2 mit Gangunterschied λ/2 → paarweise Auslöschung (1. Minimum)!',
    'Einzelspalt: Minima bei sin(α_k) = k·λ/b; schmalerer Spalt b im Nenner bewirkt stärkere Beugungsaufweitung (größere Winkel α_k).'),
  makeQ('Ordne die Bereiche des elektromagnetischen Spektrums nach STEIGENDER Frequenz f (also SINKENDER Wellenlänge λ und steigender Photonenenergie)!',
    'Radiowellen → Mikrowellen → Infrarot (IR) → Sichtbares Licht (Rot → Violett, ~780 nm bis 380 nm) → Ultraviolett (UV) → Röntgenstrahlung → Gammastrahlung',
    ['Gammastrahlung → Röntgenstrahlung → UV → Sichtbares Licht (Violett → Rot) → Infrarot → Radiowellen',
     'Ultraschall → Radiowellen → Sichtbares Licht → Infrarot → Röntgenstrahlung',
     'Rotes Licht hat eine höhere Frequenz und kürzere Wellenlänge als blaues Licht und UV-Strahlung'],
    'Merke fürs sichtbare Fenster: Rot ≈ 650–750 nm (langwelliger, grenzt an Infrarot), Grün ≈ 530 nm, Blau/Violett ≈ 400–450 nm (kurzwelliger, grenzt an UV); und Ultraschall ist KEINE elektromagnetische Welle!',
    'Alle elektromagnetischen Wellen breiten sich im Vakuum mit c ≈ 3·10⁸ m/s aus; von Radiowellen bis Gammastrahlung sinkt λ = c/f um viele Zehnerpotenzen.')
];

const PHY_11_4_GENS = [
  (rng, idx) => {
    const mode = idx % 3;
    if (mode === 0) {
      // Kleinwinkelnäherung am Doppelspalt: λ ≈ g * d_1 / e
      const lamNm = pick(rng, [450, 500, 550, 600, 630, 650]);
      const gMm = pick(rng, [0.1, 0.2, 0.25, 0.5]); // mm = 10⁻³ m
      const eM = pick(rng, [2, 4, 5]);              // Schirmabstand in m
      // d1 in mm: (lam * 10^-9 * e / (g * 10^-3)) * 10^3 = lam * e / (g * 1000)
      const d1Mm = (lamNm * eM) / (gMm * 1000);
      return makeQ(
        `Doppelspalt-Auswertung (${idx}): Ein Laser beleuchtet einen Doppelspalt mit Spaltabstand g = ${fmtDE(gMm)} mm. Auf einem e = ${eM} m entfernten Schirm liegt das Maximum 1. Ordnung im Abstand y₁ = ${fmtDE(d1Mm, 2)} mm vom Hauptmaximum (Kleinwinkelnäherung sin α ≈ tan α = y₁ / e). Welche Wellenlänge λ hat der Laser?`,
        `${lamNm} nm`,
        [`${lamNm * 2} nm`, `${fmtDE(lamNm / 10)} nm`, `${Math.round((gMm * eM * 1000) / d1Mm)} nm`],
        `Aus λ / g ≈ y₁ / e folgt λ ≈ (g · y₁) / e = (${fmtDE(gMm)}·10⁻³ m · ${fmtDE(d1Mm, 2)}·10⁻³ m) / ${eM} m!`,
        `λ = (${fmtDE(gMm)} · ${fmtDE(d1Mm, 2)} · 10⁻⁶ m²) / ${eM} m = ${lamNm}·10⁻⁹ m = ${lamNm} nm.`
      );
    }
    if (mode === 1) {
      // Optisches Gitter: Höchste beobachtbare Ordnung k_max = floor(g / λ) wegen sin(α) ≤ 1 (bzw. < 1)
      const linesPerMm = pick(rng, [400, 500, 600, 1000]);
      const gNm = Math.round(1000000 / linesPerMm); // 1 mm = 10^6 nm
      const lamNm = pick(rng, [400, 500, 600]);
      const maxK = Math.floor((gNm - 1) / lamNm); // strikt < 90° auf weitem Schirm / Halbraum: sin(alpha) <= 1 -> floor(g/lam)
      const exactSin1 = gNm % lamNm === 0;
      const kStrict = Math.floor(gNm / lamNm);
      return makeQ(
        `Optisches Gitter & Maximalordnung (${idx}): Ein Gitter hat ${linesPerMm} Striche pro Millimeter (Gitterkonstante g = 1 mm / ${linesPerMm} = ${gNm.toLocaleString('de-DE')} nm) und wird mit Licht der Wellenlänge λ = ${lamNm} nm bestrahlt. Welche höchste Beugungsordnung k_max ist wegen sin(α_k) ≤ 1 theoretisch maximal möglich${exactSin1 ? ' (inkl. streifendem Austritt α = 90°)' : ''}?`,
        `k_max = ${kStrict} (insgesamt ${2 * kStrict + 1} Maxima inkl. 0. Ordnung)`,
        [`k_max = ${kStrict * 2}`, `k_max = ${kStrict + 2} (würde sin α > 1 erfordern!)`, `Unendlich viele Ordnungen auf dem Schirm`],
        `Aus sin(α_k) = k · λ / g ≤ 1 folgt k ≤ g / λ = ${gNm} nm / ${lamNm} nm = ${fmtDE(gNm / lamNm, 2)} → abrunden auf ganze Zahl!`,
        `Da sin(α) niemals größer als 1 sein kann, gilt k_max = ⌊${gNm} / ${lamNm}⌋ = ${kStrict}.`
      );
    }
    const polCases = [
      { q: 'Linear polarisiertes Licht passiert einen zweiten Polarisationsfilter (Analysator), dessen Durchlassrichtung um 90° gekreuzt zum ersten Filter steht. Was sieht man dahinter – und was passiert, wenn man einen DRITTEN Polfilter unter 45° ZWISCHEN die beiden schiebt?', a: 'Bei 90° gekreuzten Filtern ist es komplett dunkel; schiebt man einen 45°-Filter dazwischen, wird die Schwingungsebene in zwei Schritten gedreht und hinten kommt überraschend wieder Licht (25 % von I_nach1) hindurch!', w1: 'Ein dritter Filter zwischen zwei dunklen Filtern macht es immer noch schwärzer, es kommt niemals Licht durch', w2: 'Zwei um 90° gekreuzte Polfilter lassen 50 % des Lichts ungehindert passieren', w3: 'Auch Schallwellen aus einem Lautsprecher werden durch zwei gekreuzte optische Polfilter ausgelöscht' },
      { q: 'Ein Gitter mit 500 Linien/mm wird durch ein feineres Gitter mit 1.000 Linien/mm ersetzt (g halbiert sich!). Wie verändert sich das Beugungsbild desselben Lasers auf dem Schirm?', a: 'Die Beugungsmaxima rücken doppelt so weit auseinander (größere Beugungswinkel α_k, da g im Nenner von sin α_k = k·λ/g kleiner wurde)!', w1: 'Die Maxima rücken enger zur Mitte zusammen', w2: 'Das Interferenzmuster bleibt völlig unverändert', w3: 'Nur das Maximum 0. Ordnung verschiebt sich um zehn Zentimeter nach rechts' }
    ];
    const pc = polCases[idx % polCases.length];
    return makeQ(`Polarisation & Gitter-Transfer (${idx}): ${pc.q}`, pc.a, [pc.w1, pc.w2, pc.w3], 'Denke an Komponentenzerlegung bei Polfiltern (I = I₀·cos²φ) und g im Nenner der Gittergleichung!', pc.a);
  }
];

/* ============================================================================
   PHYSIK KLASSE 12 – OBERSTUFE Q3 & Q4 (phy_12_1 bis phy_12_4)
   ============================================================================ */

// ---------------- WELT 12.1: QUANTENOBJEKT PHOTON & ELEKTRON (Q3) ----------------
const PHY_12_1_STATICS = [
  makeQ('Wie trägt man bei der Gegenfeldmethode zum Photoeffekt E_kin,max = e · U_G über der Lichtfrequenz f auf – und was liest man im E_kin,max(f)-Diagramm direkt an Steigung, x-Achsenabschnitt und y-Achsenabschnitt ab?',
    'Für alle Kathodenmetalle ergeben sich parallele Geraden mit derselben universellen Steigung h (Planck’sches Wirkungsquantum ≈ 6,626·10⁻³⁴ J·s); der Schnittpunkt mit der f-Achse ist die Grenzfrequenz f_G, der verlängerte Schnittpunkt mit der y-Achse liefert −W_A (Austrittsarbeit)!',
    ['Jedes Metall hat eine andere Geradensteigung im E_kin(f)-Diagramm, aber alle Geraden beginnen im Koordinatenursprung (0 | 0)',
     'Erhöht man bei fester Frequenz f > f_G die Lampenhelligkeit (Intensität), verdoppelt sich die Gegenspannung U_G (nein: nur der Photostrom I steigt, U_G bleibt konstant!)',
     'Unterhalb der Grenzfrequenz f_G lösen sich Elektronen ebenfalls aus, wenn man die Lampe nur 10 Minuten eingeschaltet lässt'],
    'Vergleiche E_kin,max = h · f − W_A direkt mit der Geradengleichung y = m · x + b: m = h (konstant!), b = −W_A, Nullstelle f_G = W_A / h!',
    'Einsteins Gleichung erklärt alle Beobachtungen quantitativ; höhere Lichtintensität bedeutet mehr Photonen pro Sekunde (größerer Photostrom), ändert aber nicht die Einzelphotonenenergie h·f.'),
  makeQ('Besitzt ein Photon (Ruhemasse m₀ = 0!) eigentlich einen mechanischen Impuls p – und welches berühmte Streuexperiment an Elektronen bestätigte p = h / λ?',
    'Ja, Photonen besitzen den Impuls p = E / c = h / λ; im Compton-Effekt stößt ein Röntgenphoton wie ein Teilchen elastisch mit einem Elektron, gibt Energie/Impuls ab und hat nach der Streuung eine GRÖSSERE Wellenlänge λ\' > λ!',
    ['Da Photonen keine Ruhemasse haben, ist ihr Impuls p exakt null und sie können niemals Rückstoß übertragen',
     'Beim Compton-Effekt wird das gestreute Röntgenphoton kurzwelliger (λ\' < λ) und gewinnt Energie vom ruhenden Elektron',
     'Der Compton-Effekt lässt sich vollständig ohne Photonen allein mit klassischen Wasserwellen erklären'],
    'Verliert das Photon beim Stoß Energie (E\' < E), sinkt seine Frequenz f\' und seine Wellenlänge λ\' = c / f\' wird um Δλ = λ_C · (1 − cos φ) LÄNGER!',
    'Der Compton-Effekt beweist direkt den Teilchencharakter (Energie- und Impulserhaltung beim Stoß Photon–Elektron) mit p_Photon = h / λ.'),
  makeQ('Wie hängt die de-Broglie-Wellenlänge λ = h / p = h / (m · v) von Elektronen in einer Elektronenbeugungsröhre von der Beschleunigungsspannung U_B ab?',
    'Erhöht man die Beschleunigungsspannung U_B, werden die Elektronen schneller (Impuls p = √(2·m·e·U_B) wächst) → ihre de-Broglie-Wellenlänge λ = h/p wird KÜRZER → die Beugungsringe auf dem Leuchtschirm ziehen sich ZUSAMMEN (kleinerer Radius)!',
    ['Bei höherer Beschleunigungsspannung U_B wird die de-Broglie-Wellenlänge größer und die Beugungsringe weiten sich nach außen auf',
     'Die de-Broglie-Wellenlänge eines Elektrons ist unabhängig von seiner Geschwindigkeit immer konstant gleich der Compton-Wellenlänge',
     'Auch ein fliegender Fußball zeigt im Alltag breite Beugungsringe am Türrahmen, weil h extrem groß ist'],
    'Prüfe die Kette: U_B ↑  ⇒  v und p ↑  ⇒  λ = h/p ↓  ⇒  Beugungswinkel sin(α) ~ λ ↓  ⇒  Ringdurchmesser auf dem Schirm wird KLEINER!',
    'Materiewellen gehorchen λ = h / √(2·m·e·U_B); für makroskopische Körper (großes m) ist λ wegen h ≈ 6,63·10⁻³⁴ J·s unmessbar winzig (~10⁻³⁴ m).'),
  makeQ('Was sagt die Heisenberg’sche Unschärferelation Δx · Δp_x ≥ h / (4π) über Quantenobjekte am Einzelspalt aus?',
    'Es ist prinzipiell (nicht bloß wegen ungenauer Messgeräte!) unmöglich, Ort x und Impuls p_x eines Quantenobjekts gleichzeitig beliebig scharf festzulegen: Engt ein immer schmalerer Spalt den Ort Δx stark ein, wächst die Querimpuls-Streuung Δp_x → das Beugungsbild fächert breiter auf!',
    ['Die Unschärferelation liegt nur an verwackelten Mikroskopen und wird durch bessere Kameras bald auf Δx = 0 und Δp = 0 verbessert',
     'Je enger man den Ort Δx eines Elektrons im Spalt einschränkt, desto genauer und schärfer wird gleichzeitig sein Querimpuls Δp_x',
     'Quantenobjekte bewegen sich wie klassische Planeten jederzeit auf exakt definierten Bahnen mit festem Ort und Impuls'],
    'Quantenobjekte zeigen Komplementarität („Welcher-Weg“-Information am Doppelspalt zerstört das Interferenzmuster!) und gehorchen statistischen Wahrscheinlichkeitsaussagen (|ψ|²)!',
    'Ort und Impuls sind keine gleichzeitig scharf existierenden klassischen Eigenschaften eines Quantenobjekts; Ortslokalisierung erzwingt Impulsstreuung (Beugungsaufweitung).')
];

const PHY_12_1_GENS = [
  (rng, idx) => {
    const mode = idx % 3;
    if (mode === 0) {
      // E_Ph (in eV) ≈ 1240 eV*nm / λ(nm)
      const pairs = [
        { lam: 200, ePh: 6.2 },
        { lam: 248, ePh: 5.0 },
        { lam: 310, ePh: 4.0 },
        { lam: 400, ePh: 3.1 },
        { lam: 620, ePh: 2.0 }
      ];
      const p = pairs[idx % pairs.length];
      const wA = pick(rng, [1.9, 2.2, 2.5].filter(w => w < p.ePh));
      const eKin = Number((p.ePh - wA).toFixed(1));
      return makeQ(
        `Photoeffekt & Gegenspannung (${idx}): Licht der Wellenlänge λ = ${p.lam} nm (Photonenenergie E_Ph = h·c/λ ≈ 1.240 eV·nm / ${p.lam} nm = ${fmtDE(p.ePh)} eV) trifft auf Cäsium/Kalium mit Austrittsarbeit W_A = ${fmtDE(wA)} eV. Welche Gegenspannung U_G stoppt gerade alle Photoelektronen?`,
        `U_G = ${fmtDE(eKin)} V (da E_kin,max = ${fmtDE(eKin)} eV)`,
        [`U_G = ${fmtDE(p.ePh + wA)} V`, `U_G = ${fmtDE(p.ePh)} V (Austrittsarbeit vergessen!)`, `U_G = 0 V (kein Photoeffekt möglich)`],
        `E_kin,max = E_Ph − W_A = ${fmtDE(p.ePh)} eV − ${fmtDE(wA)} eV = ${fmtDE(eKin)} eV → wegen e·U_G = E_kin,max entspricht die Zahl in eV direkt der Gegenspannung in Volt!`,
        `Mit E_kin,max = ${fmtDE(eKin)} eV beträgt die nötige Stopp-/Gegenspannung exakt U_G = ${fmtDE(eKin)} V.`
      );
    }
    if (mode === 1) {
      // Umrechnung eV <-> Joule
      const ev = pick(rng, [1, 2, 5, 10, 50, 100]);
      const jouleCoeff = fmtDE(ev * 1.6, 1);
      return makeQ(
        `Energieeinheit Elektronenvolt (${idx}): Ein Quantenobjekt besitzt die Energie E = ${ev} eV (Elementarladung e ≈ 1,60 · 10⁻¹⁹ C). Welcher Energie in der SI-Einheit Joule entspricht das?`,
        `${jouleCoeff} · 10⁻¹⁹ J`,
        [`${fmtDE(ev / 1.6, 2)} · 10⁺¹⁹ J (durch e geteilt statt multipliziert!)`, `${ev} J`, `${jouleCoeff} · 10⁻³⁴ J (mit h verwechselt!)`],
        `1 eV ist die Energie, die eine Elementarladung e bei 1 V Spannung gewinnt: 1 eV = 1,60 · 10⁻¹⁹ C · 1 V = 1,60 · 10⁻¹⁹ J!`,
        `E = ${ev} · 1,60 · 10⁻¹⁹ J = ${jouleCoeff} · 10⁻¹⁹ J.`
      );
    }
    // Skalierung de-Broglie bei U_B-Änderung
    const multU = pick(rng, [4, 9, 16]);
    const divLam = Math.sqrt(multU);
    const lam0Pm = divLam * pick(rng, [10, 12, 15, 20, 25]);
    return makeQ(
      `De-Broglie-Wellenlänge (${idx}): Bei der Beschleunigungsspannung U₀ haben Elektronen die de-Broglie-Wellenlänge λ₀ = ${lam0Pm} pm. Auf welchen Wert ändert sich λ, wenn du die Beschleunigungsspannung auf ${multU}·U₀ erhöhst?`,
      `λ = ${lam0Pm / divLam} pm (sinkt auf 1/${divLam})`,
      [`λ = ${lam0Pm * divLam} pm`, `λ = ${fmtDE(lam0Pm / multU, 1)} pm (Wurzel vergessen!)`, `λ bleibt bei ${lam0Pm} pm`],
      `Wegen λ = h / √(2·m·e·U_B) gilt λ ~ 1 / √U_B → ${multU}-fache Spannung teilt λ durch √${multU} = ${divLam}!`,
      `Höhere Spannung erzeugt größeren Impuls und kürzere Wellenlänge: λ = ${lam0Pm} pm / ${divLam} = ${lam0Pm / divLam} pm.`
    );
  }
];

// ---------------- WELT 12.2: ATOMHÜLLE, SPEKTRALLINIEN & LASER (Q3) ----------------
const PHY_12_2_STATICS = [
  makeQ('Wie entstehen scharfe „Emissions-Linienspektren“ (leuchtendes Gas) und „Absorptions-Linienspektren“ (Fraunhofer-Linien im Sonnenlicht) aus dem Energieniveauschema der Atomhülle?',
    'Elektronen in der Atomhülle dürfen nur diskrete Energieniveaus E_n besetzen: Beim Sprung von oben nach unten wird ein Photon mit h·f = E_m − E_n emittiert; aus weißem Licht werden exakt dieselben Photonenenergien h·f = E_m − E_n beim Sprung nach oben herausabsorbiert (dunkle Linien am selben Ort)!',
    ['Jedes erhitzte Gas sendet ein lückenloses kontinuierliches Regenbogenspektrum ohne einzelne Linien aus',
     'Ein Atom kann Photonen beliebiger Energie teilweise absorbieren und den Rest als Wärme behalten (nein: bei Photonen gilt für gebundene Anregung „alles oder nichts“, anders als bei Elektronenstößen im Franck-Hertz-Versuch!)',
     'Absorptionslinien eines Elements liegen bei völlig anderen Wellenlängen als seine Emissionslinien'],
    'Wichtiger Abitur-Unterschied: Ein stoßendes ELEKTRON (Franck-Hertz) darf ≥ ΔE haben und behält den Rest; ein PHOTON muss für Anregung (unterhalb der Ionisation) EXAKT E_Ph = ΔE treffen!',
    'Linienspektren sind der unverwechselbare „Fingerabdruck“ jedes Elements und belegen diskrete, gequantelte Energiezustände der Atomhülle.'),
  makeQ('Wie erklärt das quantenmechanische Modell des „eindimensionalen Potenzialtopfs“ der Breite L, warum gebundene Elektronen nur diskrete Energien E_n ~ n² / L² annehmen können?',
    'Das Elektron bildet im Kasten eine stehende Materiewelle mit Knoten an den Wänden → es passen nur ganze Vielfache halber Wellenlängen hinein (L = n · λ_n / 2) → E_n = h² · n² / (8 · m · L²) mit Nullpunktsenergie E₁ > 0!',
    ['Im Grundzustand n = 1 ruht das Elektron mit exakt E₀ = 0 eV in der Mitte des Topfes (würde die Unschärferelation verletzen!)',
     'Je schmaler der Potenzialtopf L wird (z. B. kürzeres Farbstoffmolekül), desto dichter rücken die Energieniveaus zusammen und desto langwelliger absorbiert es',
     'Im Potenzialtopf werden die Abstände zwischen benachbarten Energieniveaus nach oben hin immer kleiner (das gilt im 1/r-Coulombpotenzial des H-Atoms: E_n = −13,6 eV / n²!)'],
    'Vergleiche genau: Im Kastenpotenzial wachsen die Abstände nach oben (E_n ~ n²); im Wasserstoffatom rücken sie gegen die Ionisationsgrenze 0 eV immer enger zusammen (E_n = −13,6 eV / n²)!',
    'Randbedingung stehender de-Broglie-Wellen L = n·λ/2 erzwingt Energiequantisierung und eine nichtverschwindende Nullpunktsenergie E₁ > 0.'),
  makeQ('Welche Voraussetzungen benötigt ein „LASER“ (Light Amplification by Stimulated Emission of Radiation), damit Licht verstärkt statt geschwächt wird?',
    'Ein mindestens 3-/4-Niveau-Medium mit „Besetzungsinversion“ (durch Pumpen sind mehr Atome im metastabilen oberen Niveau als im unteren), „stimulierte Emission“ (ein Photon löst ein identisches zweites Photon gleicher Frequenz, Phase & Richtung aus) und einen optischen Resonator aus zwei Spiegeln!',
    ['Im thermischen Gleichgewicht ohne Pumpen reicht spontane Emission zwischen zwei Niveaus für einen gebündelten Laserstrahl völlig aus',
     'Bei stimulierter Emission fliegen die ausgelösten Photonen alle in zufällige Richtungen mit unterschiedlichen Wellenlängen auseinander',
     'Beide Spiegel des Laserresonators sind zu 100,0 % komplett lichtundurchlässig verspiegelt'],
    'Einer der beiden Resonatorspiegel ist teildurchlässig (z. B. 98–99 % Reflexion), damit ein Teil des hin- und herlaufenden kohärenten Laserlichts als Nutzstrahl austritt!',
    'Pumpen erzeugt Besetzungsinversion im metastabilen Niveau; im Spiegelresonator vervielfacht stimulierte Emission phasengleiche Photonen entlang der Achse.'),
  makeQ('Woraus setzt sich das Spektrum einer Röntgenröhre zusammen – und wovon hängen die kurzwellige Grenze λ_min der „Bremsstrahlung“ und die scharfen Spitzen der „charakteristischen Röntgenstrahlung“ jeweils ab?',
    'Kontinuierliches Bremsspektrum mit scharfer Grenzwellenlänge λ_min = h·c / (e·U_B) (hängt NUR von der Beschleunigungsspannung U_B ab!) + scharfe charakteristische Linien (hängen NUR vom Anodenmaterial ab, wenn Elektronen aus inneren K-/L-Schalen herausgeschlagen werden)!',
    ['Die minimale Wellenlänge λ_min hängt ausschließlich vom Anodenmetall (Kupfer vs. Molybdän) ab und ändert sich bei Verdopplung von U_B nicht',
     'Erhöht man die Röhrenspannung U_B, verschieben sich die charakteristischen K_α-Linien desselben Anodenmetalls zu immer kürzeren Wellenlängen',
     'Röntgenbremsstrahlung entsteht durch Kernspaltung in der Glühkathode'],
    'Duane-Hunt-Gesetz: Gibt ein schnelles Elektron seine GESAMTE Energie e·U_B in einem einzigen Bremsakt als ein Röntgenphoton ab, gilt h·c / λ_min = e·U_B!',
    'Bremsstrahlung (kontinuierlich ab λ_min ~ 1/U_B) entsteht durch Abbremsen im Coulombfeld der Kerne; charakteristische Linien entstehen durch Hüllenübergänge in innere Schalen des Anodenmetalls.')
];

const PHY_12_2_GENS = [
  (rng, idx) => {
    const mode = idx % 3;
    if (mode === 0) {
      // Wasserstoff E_n = -13,6 eV / n^2
      const transitions = [
        { n2: 2, n1: 1, dE: '10,20 eV (Lyman-α im UV)', w1: '3,40 eV', w2: '13,60 eV', w3: '1,89 eV' },
        { n2: 3, n1: 2, dE: '1,89 eV (rote Balmer-Linie H_α ≈ 656 nm)', w1: '12,09 eV', w2: '1,51 eV', w3: '3,40 eV' },
        { n2: 4, n1: 2, dE: '2,55 eV (türkisblaue Balmer-Linie H_β ≈ 486 nm)', w1: '0,85 eV', w2: '3,40 eV', w3: '10,20 eV' },
        { n2: 999, n1: 1, dE: '13,60 eV (Ionisationsenergie des H-Atoms aus dem Grundzustand n = 1)', w1: '6,80 eV', w2: '3,40 eV', w3: '27,20 eV' }
      ];
      const tr = transitions[idx % transitions.length];
      const label2 = tr.n2 === 999 ? 'n → ∞ (Ionisationsgrenze 0 eV)' : `n = ${tr.n2} (E_${tr.n2} = ${fmtDE(-13.6 / (tr.n2 * tr.n2), 2)} eV)`;
      return makeQ(
        `Wasserstoff-Energieniveaus E_n = −13,6 eV / n² (${idx}): Welche Energie ΔE gehört zum Übergang zwischen n = ${tr.n1} (E₁ = ${fmtDE(-13.6 / (tr.n1 * tr.n1), 2)} eV) und ${label2}?`,
        tr.dE, [tr.w1, tr.w2, tr.w3],
        `Berechne die Differenz ΔE = E_oben − E_unten!`,
        `Mit E_n = −13,6 eV / n² ergibt sich exakt ΔE = ${tr.dE}.`
      );
    }
    if (mode === 1) {
      // Röntgen Grenzwellenlänge λ_min (in pm) ≈ 1240 pm*kV / U(kV)
      const uKv = pick(rng, [20, 25, 31, 40, 50, 62, 100]);
      const lamPm = 1240 / uKv;
      return makeQ(
        `Röntgen-Grenzwellenlänge (${idx}): Eine Röntgenröhre wird mit der Anodenspannung U_B = ${uKv} kV betrieben (h·c / e ≈ 1.240 V·nm = 1.240 kV·pm). Wie groß ist die kurzwellige Grenze λ_min des Röntgenbremsspektrums in Pikometern (1 pm = 10⁻¹² m)?`,
        `λ_min ≈ ${fmtDE(lamPm, 1)} pm`,
        [`λ_min ≈ ${fmtDE(lamPm * 10, 1)} pm`, `λ_min ≈ ${fmtDE(uKv / 1.24, 1)} pm`, `λ_min ≈ ${fmtDE(lamPm / 2, 1)} pm`],
        `Duane-Hunt: λ_min = h·c / (e·U_B) ≈ 1.240 (kV·pm) / ${uKv} kV!`,
        `Bei U_B = ${uKv} kV beträgt die minimale Wellenlänge der Bremsstrahlung λ_min ≈ ${fmtDE(lamPm, 1)} pm.`
      );
    }
    // Potenzialtopf E_n = n^2 * E_1
    const e1 = pick(rng, [0.4, 0.5, 0.8, 1.2, 1.5]);
    const n = pick(rng, [2, 3, 4]);
    const en = Number((n * n * e1).toFixed(2));
    return makeQ(
      `1D-Potenzialtopf (${idx}): Im eindimensionalen Potenzialkasten fester Breite L hat der Grundzustand (n = 1) die Nullpunktsenergie E₁ = ${fmtDE(e1)} eV. Welche Energie E_${n} besitzt der Zustand mit Quantenzahl n = ${n}?`,
      `E_${n} = ${fmtDE(en)} eV (${n * n}·E₁)`,
      [`E_${n} = ${fmtDE(n * e1)} eV (nur n·E₁ statt n²·E₁ gerechnet!)`, `E_${n} = ${fmtDE(e1 / (n * n), 3)} eV (mit H-Atom verwechselt!)`, `E_${n} = 0 eV`],
      `Im Kastenpotenzial gilt E_n = n² · E₁ → für n = ${n} also ${n}² · ${fmtDE(e1)} eV = ${n * n} · ${fmtDE(e1)} eV!`,
      `Wegen L = n·λ/2 und E ~ p² ~ 1/λ² wächst die Energie im Kasten quadratisch mit n: E_${n} = ${n * n} · ${fmtDE(e1)} eV = ${fmtDE(en)} eV.`
    );
  }
];

// ---------------- WELT 12.3: KERN- & ELEMENTARTEILCHENPHYSIK (Q4) ----------------
const PHY_12_3_STATICS = [
  makeQ('Wie verläuft die Kurve der „mittleren Bindungsenergie pro Nukleon“ E_B / A über der Massenzahl A – und warum erklärt genau diese eine Kurve, weshalb SOWOHL Fusion leichter Kerne ALS AUCH Spaltung schwerer Kerne Energie freisetzt?',
    'Sie steigt von leichten Kernen steil an (auffällige Spitze bei ⁴He), erreicht bei Eisen/Nickel (A ≈ 56–62, ca. 8,8 MeV/Nukleon) ihr MAXIMUM und fällt zu Uran (ca. 7,6 MeV/Nukleon) wieder ab → sowohl Verschmelzen links vom Maximum als auch Spalten rechts vom Maximum führt zu stärker gebundenen Kernen und setzt die Differenzenergie frei!',
    ['Die Bindungsenergie pro Nukleon steigt von Wasserstoff bis Uran streng monoton an, deshalb liefert nur Kernfusion Energie',
     'Eisen-56 hat die allerkleinste Bindungsenergie pro Nukleon und zerfällt deshalb spontan unter Energieabgabe',
     'Stärker gebundene Atomkerne besitzen eine GRÖSSERE Masse pro Nukleon als freie Protonen und Neutronen'],
    'Merke: „Aufwärts in Richtung des Eisen-56-Gipfels der Bindungsenergiekurve wird immer Energie frei“ (größerer Massendefekt = tiefere potenzielle Mulde)!',
    'Da Eisen-56 die höchste Bindungsenergie pro Nukleon (~8,8 MeV) besitzt, gewinnen sowohl Fusionsprozesse (A < 56 → höheres E_B/A) als auch Spaltungsprozesse (A ≈ 235 → A ≈ 90–140 mit höherem E_B/A) Energie.'),
  makeQ('Wie erklärt Gamows Modell aus Potenzialtopf + Coulombwall und „quantenmechanischem Tunneleffekt“, warum die Halbwertszeiten verschiedener Alpha-Strahler zwischen Mikrosekunden und Milliarden Jahren schwanken?',
    'Im Kern hält die starke Kernkraft das α-Teilchen im Topf, außen bildet die elektrische Abstoßung einen Coulombwall, der HÖHER als die α-Energie ist; die Tunnelwahrscheinlichkeit hängt EXPONENTIELL empfindlich von Wallbreite und -höhe ab → schon etwas höhere α-Energie liefert viel dünneren Restwall und extrem viel kürzere Halbwertszeit (Geiger-Nuttall-Regel)!',
    ['Je höher die kinetische Energie der ausgesandten Alpha-Teilchen ist, desto länger ist die Halbwertszeit des Nuklids',
     'Das Alpha-Teilchen überwindet den Coulombwall nur klassisch, weil seine Energie immer doppelt so groß wie das Wallmaximum ist',
     'Gammastrahlung entsteht durch das Heraustunneln schwerer Protonen aus der Elektronenhülle'],
    'Hohe α-Energie = schmaler oberer Teil des 1/r-Coulombwalls = hohe Tunnelwahrscheinlichkeit = große Zerfallskonstante λ = sehr KURZE Halbwertszeit T₁/₂!',
    'Der Tunneleffekt der Materiewelle durch die klassisch verbotene Potenzialbarriere erklärt den α-Zerfall und die enorme Spannweite der Halbwertszeiten über > 20 Größenordnungen.'),
  makeQ('Wie lautet das kontinuierliche mathematische Zerfallsgesetz N(t) = N₀ · e^(−λ·t) – und wie hängen Zerfallskonstante λ, Halbwertszeit T₁/₂ und Aktivität A(t) = −dN/dt zusammen?',
    'Aus N(T₁/₂) = ½·N₀ folgt λ = ln(2) / T₁/₂ ≈ 0,693 / T₁/₂; und für die Aktivität (Zerfallsrate) gilt direkt A(t) = |Ṅ(t)| = λ · N(t) = A₀ · e^(−λ·t)!',
    ['Es gilt λ = 1 / T₁/₂ ohne den natürlichen Logarithmus ln(2), und die Aktivität A ist unabhängig von der Teilchenzahl N',
     'Bei sehr kleiner Halbwertszeit T₁/₂ hat dieselbe Stoffmenge N eines Radionuklids eine besonders kleine Anfangsaktivität A₀',
     'Die Zerfallskonstante λ wird in Metern gemessen und bezeichnet die Wellenlänge der Gammastrahlung'],
    'Beachte A = λ · N = (ln(2) / T₁/₂) · N: Bei gleicher Kernanzahl N hat ein kurzlebiges Nuklid (kleines T₁/₂ im Nenner!) eine enorm HOHE Aktivität A!',
    'Ableiten von N(t) = N₀·e^(−λt) liefert Ṅ(t) = −λ·N(t); damit zerfallen sowohl Teilchenzahl N(t) als auch Aktivität A(t) = λ·N(t) mit derselben Halbwertszeit T₁/₂ = ln(2)/λ.'),
  makeQ('Welche fundamentalen Materiebausteine und Wechselwirkungen umfasst das „Standardmodell der Elementarteilchenphysik“ – und aus welchen Quarks bestehen Proton und Neutron?',
    '6 Quarks, 6 Leptonen (z. B. Elektron, Neutrino) + Austauschteilchen (Photon für EM, Gluonen für starke, W/Z für schwache WW) + Higgs-Boson; Proton = (u u d) mit (+⅔ +⅔ −⅓)e = +1e, Neutron = (u d d) mit (+⅔ −⅓ −⅓)e = 0!',
    ['Protonen und Elektronen bestehen beide aus je drei Down-Quarks und werden durch Photonen im Kern zusammengehalten',
     'Quarks kommen im Labor überall als einzelne freie Teilchen mit drittelzahligen Ladungen vor (nein: Confinement!)',
     'Neutronen sind fundamentale punktförmige Leptonen ohne jede innere Quarkstruktur'],
    'Prüfe die drittelzahligen Quarkladungen: Up-Quark u = +⅔ e, Down-Quark d = −⅓ e → uud = +1e (Proton), udd = 0 (Neutron); beim β⁻-Zerfall wandelt sich im Neutron ein d-Quark per W⁻-Boson in ein u-Quark um!',
    'Alle Hadronen bestehen aus Quarks (Baryonen wie p, n aus 3 Quarks; Mesonen aus Quark-Antiquark), zusammengehalten durch Gluonen der starken Wechselwirkung; Elektronen und Neutrinos sind fundamentale Leptonen.')
];

const PHY_12_3_GENS = [
  (rng, idx) => {
    const mode = idx % 3;
    if (mode === 0) {
      // Massendefekt -> MeV (1 u ≈ 931,5 MeV/c²)
      const dmMilliU = pick(rng, [4, 10, 20, 30, 40, 100, 200]); // in Tausendstel u -> 0,004 u bis 0,200 u
      const dmU = dmMilliU / 1000;
      const eMev = Number((dmU * 931.5).toFixed(2));
      return makeQ(
        `Massendefekt & Bindungsenergie (${idx}): Bei einer Kernreaktion beträgt der Massendefekt Δm = ${fmtDE(dmU, 3)} u (atomare Masseneinheit: 1 u · c² ≈ 931,5 MeV). Welche Energie ΔE wird dabei freigesetzt?`,
        `${fmtDE(eMev, 2)} MeV`,
        [`${fmtDE(931.5 / dmU, 0)} MeV`, `${fmtDE(dmU * 300, 2)} MeV`, `${fmtDE(eMev / 1000, 4)} MeV`],
        `Multipliziere den Massendefekt in u direkt mit dem Energieäquivalent 931,5 MeV/u!`,
        `ΔE = Δm · c² = ${fmtDE(dmU, 3)} u · 931,5 MeV/u = ${fmtDE(eMev, 2)} MeV.`
      );
    }
    if (mode === 1) {
      // A = λ * N mit T_1/2
      const tHalfSec = pick(rng, [10, 20, 69.3, 100, 693]);
      const lam = Number((0.693 / tHalfSec).toFixed(4));
      const nMio = pick(rng, [10, 20, 50, 100]); // Millionen Kerne = 10^6
      const actBq = Math.round(lam * nMio * 1000000);
      return makeQ(
        `Aktivität & Zerfallskonstante (${idx}): Ein kurzlebiges Präparat hat die Halbwertszeit T₁/₂ = ${fmtDE(tHalfSec, 1)} s (nutze ln 2 ≈ 0,693) und enthält momentan N = ${nMio}·10⁶ unzerfallene Kerne. Wie groß ist seine momentane Aktivität A = λ · N?`,
        `A ≈ ${actBq.toLocaleString('de-DE')} Bq (mit λ ≈ ${fmtDE(lam, 4)} 1/s)`,
        [`A ≈ ${((nMio * 1000000) / tHalfSec).toLocaleString('de-DE')} Bq (Faktor ln 2 ≈ 0,693 vergessen!)`, `A ≈ ${(nMio * 1000000 * tHalfSec).toLocaleString('de-DE')} Bq`, `A ≈ ${nMio} Bq`],
        `Zuerst λ = ln(2) / T₁/₂ ≈ 0,693 / ${fmtDE(tHalfSec, 1)} s = ${fmtDE(lam, 4)} 1/s, dann A = λ · N!`,
        `Mit λ = 0,693 / ${fmtDE(tHalfSec, 1)} 1/s und N = ${nMio}·10⁶ ergibt sich A = λ · N ≈ ${actBq.toLocaleString('de-DE')} Bq.`
      );
    }
    // Kernradius R = r_0 * A^(1/3) mit r_0 ≈ 1,2 fm
    const cubes = [
      { A: 8,   cbrt: 2 },
      { A: 27,  cbrt: 3 },
      { A: 64,  cbrt: 4 },
      { A: 125, cbrt: 5 },
      { A: 216, cbrt: 6 }
    ];
    const cb = cubes[idx % cubes.length];
    const rFm = Number((1.2 * cb.cbrt).toFixed(1));
    return makeQ(
      `Kernradius & konstante Kerndichte (${idx}): Atomkerne haben nahezu konstante Dichte, daher wächst ihr Volumen proportional zu A und ihr Radius gemäß R = r₀ · ³√A (mit r₀ ≈ 1,2 fm = 1,2·10⁻¹⁵ m). Wie groß ist der Kernradius für ein Nuklid der Massenzahl A = ${cb.A}?`,
      `R ≈ ${fmtDE(rFm)} fm`,
      [`R ≈ ${fmtDE(1.2 * cb.A)} fm (keine dritte Wurzel gezogen!)`, `R ≈ ${fmtDE(1.2 * Math.sqrt(cb.A), 1)} fm (Quadratwurzel statt Kubikwurzel!)`, `R ≈ 1,2 fm (für alle Kerne gleich)`],
      `Ziehe die dritte Wurzel aus A = ${cb.A}: ³√${cb.A} = ${cb.cbrt} (denn ${cb.cbrt}³ = ${cb.A}) und multipliziere mit 1,2 fm!`,
      `R = 1,2 fm · ³√${cb.A} = 1,2 fm · ${cb.cbrt} = ${fmtDE(rFm)} fm.`
    );
  }
];

// ---------------- WELT 12.4: SPEZIELLE RELATIVITÄT & ASTROPHYSIK (Q4) ----------------
const PHY_12_4_STATICS = [
  makeQ('Welches unerwartete Ergebnis lieferte das Michelson-Morley-Interferometer-Experiment (1887) – und welche Konsequenz zog Albert Einstein 1905 daraus?',
    'Es gab keinerlei „Ätherwind“: Die Lichtgeschwindigkeit c erwies sich in allen Richtungen (mit und quer zur Erdbewegung) als exakt gleich → Einstein verwarf den Weltäther und erhob die Konstanz von c in allen Inertialsystemen zum Postulat, woraus Relativität der Gleichzeitigkeit, Zeitdilatation und Längenkontraktion folgen!',
    ['Michelson maß in Richtung der Erdbahn die Geschwindigkeit c + v_Erde und bewies damit die Existenz eines ruhenden Weltäthers',
     'Licht breitet sich nur relativ zur aussendenden Lampe mit c aus, sodass Scheinwerferlicht eines schnellen Raumschiffs mit 1,8·c fliegt',
     'Zwei an verschiedenen Orten stattfindende Blitze, die für einen Beobachter am Bahndamm gleichzeitig sind, sind auch für jeden schnell vorbeifahrenden Zugreisenden gleichzeitig'],
    'Wenn c für JEDEN Beobachter exakt 299.792.458 m/s beträgt, können Raum- und Zeitintervalle nicht mehr absolut sein (Lichtuhr-Gedankenexperiment)!',
    'Aus Relativitätsprinzip + Konstanz der Vakuumlichtgeschwindigkeit c folgt über den Pythagoras in der bewegten Lichtuhr unmittelbar der Lorentzfaktor γ = 1 / √(1 − v²/c²) ≥ 1.'),
  makeQ('Warum erreichen extrem schnelle kosmische „Myonen“ (mittlere Lebensdauer in Ruhe τ₀ ≈ 2,2 µs, Geschwindigkeit v ≈ 0,998·c → γ ≈ 15,8) aus 10 km Atmosphärenhöhe in großer Zahl den Erdboden, obwohl sie klassisch nach c·τ₀ ≈ 660 m längst zerfallen sein müssten?',
    'Aus Erdsicht läuft die innere Uhr des schnell bewegten Myons um γ ≈ 15,8 langsamer (Zeitdilatation Δt = γ·τ₀ → Flugstrecke ~10,4 km); aus Ruhesicht des Myons lebt es zwar nur 2,2 µs, sieht dafür aber die entgegenkommende Atmosphäre um 1/γ auf ~630 m verkürzt (Längenkontraktion L = L₀/γ)!',
    ['Myonen fliegen in der Erdatmosphäre mit 15-facher Überlichtgeschwindigkeit v = 15·c zum Boden',
     'Sowohl aus Erdsicht als auch aus Myonensicht verlängert sich die Atmosphäre von 10 km auf 158 km',
     'Die Erdschwerkraft friert den radioaktiven Zerfall von Elementarteilchen komplett ein'],
    'Beide Inertialsysteme (Erde = Zeitdilatation des Myons; Myon = Längenkontraktion der Erdatmosphäre) sind völlig gleichberechtigt und kommen zum selben messbaren Ergebnis am Detektor!',
    'Der Nachweis atmosphärischer Myonen auf Meereshöhe ist eine der eindrucksvollsten experimentellen Bestätigungen von Zeitdilatation (Δt = γ·Δt₀) und Längenkontraktion (L = L₀/γ).'),
  makeQ('Warum lässt sich kein massebehaftetes Teilchen (m₀ > 0, z. B. ein Elektron oder Proton im Teilchenbeschleuniger CERN) auf exakte Lichtgeschwindigkeit v = c oder darüber hinaus beschleunigen?',
    'Für v → c wächst der Lorentzfaktor γ = 1/√(1 − v²/c²) und damit die Gesamtenergie E = γ · m₀ · c² gegen UNENDLICH – weiterer Energieeintrag erhöht fast nur noch Energie/Impuls, während v asymptotisch knapp unter c bleibt!',
    ['Ab 90 % der Lichtgeschwindigkeit kehrt sich die elektrische Ladung des Protons im Beschleuniger um und bremst es wieder auf null ab',
     'Nach E_kin = ½ · m₀ · v² genügt die vierfache Energie von 0,5·c, um jedes Proton exakt auf v = 1,0·c zu bringen',
     'Bei v = c verschwindet die Gesamtenergie E des Teilchens auf null'],
    'Relativistische kinetische Energie: E_kin = E_ges − E₀ = (γ − 1) · m₀ · c² (mit der Ruheenergie E₀ = m₀ · c²)!',
    'Die Vakuumlichtgeschwindigkeit c ist die universelle Grenzgeschwindigkeit für Masse und Informationsübertragung; masselose Teilchen (Photonen) bewegen sich stets exakt mit c.'),
  makeQ('Wie gewinnen Sterne wie unsere Sonne im „Hertzsprung-Russell-Diagramm (HRD)“ auf der Hauptreihe über Milliarden Jahre ihre Strahlungsenergie – und wie endet ein sonnenähnlicher Stern im Vergleich zu einem sehr massereichen Riesenstern?',
    'Auf der Hauptreihe fusionieren Sterne im Kern Wasserstoff zu Helium (Strahlungsdruck hält der Gravitation die Waage); sonnenähnliche Sterne blähen sich später zum Roten Riesen auf und enden als Weißer Zwerg, sehr massereiche Sterne (> 8 Sonnenmassen) explodieren als Supernova zu einem Neutronenstern oder Schwarzen Loch!',
    ['Unsere Sonne wird am Ende ihres Lebens als Typ-II-Supernova explodieren und sich in ein Schwarzes Loch verwandeln',
     'Auf der Hauptreihe im HRD stehen links oben kühle, lichtschwache Rote Zwerge und rechts unten heiße Blaue Überriesen',
     'Sterne kühlen von Geburt an ohne jede Kernreaktion nur wie eine heiße Eisenkugel im Weltraum aus'],
    'Orientierung im HRD: Abszisse = Oberflächentemperatur nach LINKS steigend (Blau heiß links, Rot kühl rechts), Ordinate = Leuchtkraft nach OBEN steigend – und unsere Sonne gibt pro Sekunde rund 4 Mio. Tonnen Masse gemäß ΔE = Δm·c² als Strahlung ab!',
    'Die Anfangsmasse eines Sterns bestimmt seine Lebensdauer (massereiche Sterne brennen viel heißer und kürzer!) sowie sein Endstadium (Weißer Zwerg vs. Neutronenstern/Schwarzes Loch).')
];

const PHY_12_4_GENS = [
  (rng, idx) => {
    const mode = idx % 3;
    // Exakte pythagoreische Lorentzfaktoren für glattes Kopfrechnen!
    const relSets = [
      { beta: '0,60', gNum: 1.25, gText: '1,25 (5/4)' },
      { beta: '0,80', gNum: 5 / 3, gText: '1,67 (5/3)' },
      { beta: '0,96', gNum: 25 / 7, gText: '3,57 (25/7)' },
      { beta: '0,995', gNum: 10, gText: '10,0' }
    ];
    const rs = relSets[idx % relSets.length];

    if (mode === 0) {
      // Längenkontraktion L = L0 / gamma
      const l0 = rs.beta === '0,80' ? 150 : (rs.beta === '0,96' ? 100 : 200);
      const lContr = Number((l0 / rs.gNum).toFixed(1));
      const lWrongDil = Number((l0 * rs.gNum).toFixed(1));
      return makeQ(
        `Längenkontraktion (${idx}): Ein Raumschiff hat in seinem eigenen Ruhesystem die Eigenlänge L₀ = ${l0} m und fliegt mit v = ${rs.beta}·c (Lorentzfaktor γ ≈ ${rs.gText}) an einer Raumstation vorbei. Welche Schiffslänge L misst die Raumstation in Flugrichtung (und was passiert mit der Schiffsbreite quer zur Flugrichtung)?`,
        `L ≈ ${fmtDE(lContr, 1)} m in Flugrichtung (Breite quer dazu bleibt unverändert!)`,
        [`L ≈ ${fmtDE(lWrongDil, 1)} m (mit γ multipliziert statt durch γ geteilt!)`, `L = ${l0} m in alle Richtungen unverändert`, `Sowohl Länge als auch Breite schrumpfen auf ${fmtDE(lContr, 1)} m`],
        `Bewegte Maßstäbe sind NUR in Bewegungsrichtung verkürzt: L = L₀ / γ < L₀!`,
        `L = ${l0} m / ${fmtDE(rs.gNum, 2)} ≈ ${fmtDE(lContr, 1)} m; Abmessungen senkrecht zu v⃗ erfahren keine Längenkontraktion.`
      );
    }
    if (mode === 1) {
      // Relativistische kinetische Energie E_kin = (gamma - 1) * E_0
      const gammas = [1.5, 2, 3, 5, 10];
      const g = gammas[idx % gammas.length];
      // Ruheenergie Elektron ~ 0,511 MeV, Proton ~ 938 MeV -> wir nutzen Elektron (0,51 MeV) oder allgemeines Vielfaches von E_0
      const useElectron = idx % 2 === 0;
      if (useElectron) {
        const eGes = Number((g * 0.511).toFixed(3));
        const eKin = Number(((g - 1) * 0.511).toFixed(3));
        return makeQ(
          `Relativistische Elektronenenergie (${idx}): Ein Elektron (Ruheenergie E₀ = m₀·c² ≈ 0,511 MeV) wird im Beschleuniger auf eine Geschwindigkeit gebracht, bei der der Lorentzfaktor γ = ${fmtDE(g)} beträgt. Wie groß sind seine Gesamtenergie E_ges und seine kinetische Energie E_kin?`,
          `E_ges ≈ ${fmtDE(eGes, 3)} MeV und E_kin = (γ − 1)·E₀ ≈ ${fmtDE(eKin, 3)} MeV`,
          [`E_ges ≈ ${fmtDE(eGes, 3)} MeV und E_kin ≈ ${fmtDE(eGes, 3)} MeV (Ruheenergie nicht abgezogen!)`, `E_kin = ½ · 0,511 MeV ≈ 0,256 MeV`, `E_ges = 0,511 MeV / ${fmtDE(g)}`],
          `E_ges = γ · E₀ und E_kin = E_ges − E₀ = (γ − 1) · E₀!`,
          `Bei γ = ${fmtDE(g)} beträgt E_ges = ${fmtDE(g)} · 0,511 MeV ≈ ${fmtDE(eGes, 3)} MeV und E_kin = ${fmtDE(g - 1)} · 0,511 MeV ≈ ${fmtDE(eKin, 3)} MeV.`
        );
      }
      const eKinMult = g - 1;
      return makeQ(
        `Lorentzfaktor aus kinetischer Energie (${idx}): Ein Proton (Ruheenergie E₀ = m₀·c²) wird so stark beschleunigt, dass seine kinetische Energie genau E_kin = ${eKinMult} · E₀ beträgt. Welchen Wert hat sein Lorentzfaktor γ?`,
        `γ = ${g} (da E_ges = E₀ + E_kin = ${g}·E₀ = γ·E₀)`,
        [`γ = ${eKinMult} (Ruheenergie E₀ zu E_kin vergessen!)`, `γ = ${g * g}`, `γ = 1,0`],
        `Aus E_kin = (γ − 1) · E₀ = ${eKinMult} · E₀ folgt sofort γ − 1 = ${eKinMult}  ⇒  γ = ${g}!`,
        `Gesamtenergie E_ges = E₀ + ${eKinMult}·E₀ = ${g}·E₀, somit ist der Lorentzfaktor γ = ${g}.`
      );
    }
    // E = m * c^2 in Joule
    const dmGram = pick(rng, [1, 2, 5, 10]); // g = 10^-3 kg
    // E = (dmGram * 10^-3) * 9 * 10^16 J = dmGram * 9 * 10^13 J = dmGram * 90 TJ
    const teraJ = dmGram * 90;
    return makeQ(
      `Energie-Masse-Äquivalenz E = m · c² (${idx}): Welcher gewaltigen Energiemenge E entspricht eine vollständig in Strahlung umgewandelte Masse von m = ${dmGram} g (= ${dmGram}·10⁻³ kg, mit c = 3,0·10⁸ m/s; 1 TJ = 10¹² J)?`,
      `${teraJ} TJ (${dmGram * 9},0 · 10¹³ J)`,
      [`${dmGram * 3},0 · 10⁵ J (c nicht quadriert!)`, `${dmGram * 9},0 · 10¹⁶ J (Gramm nicht in Kilogramm umgerechnet!)`, `${dmGram * 4.5} · 10¹³ J (Faktor ½ wie bei klassischem E_kin eingebaut!)`],
      `SI-Einheiten nutzen: E = ${dmGram}·10⁻³ kg · (3·10⁸ m/s)² = ${dmGram}·10⁻³ · 9·10¹⁶ J = ${dmGram * 9}·10¹³ J!`,
      `Bereits ${dmGram} Gramm Masse entsprechen gemäß E = m·c² einer Energie von ${dmGram * 9}·10¹³ J = ${teraJ} Terajoule.`
    );
  }
];

const PHYSIK_1012_BANKS = {
  phy_10_1: { statics: PHY_10_1_STATICS, gens: PHY_10_1_GENS },
  phy_10_2: { statics: PHY_10_2_STATICS, gens: PHY_10_2_GENS },
  phy_10_3: { statics: PHY_10_3_STATICS, gens: PHY_10_3_GENS },
  phy_10_4: { statics: PHY_10_4_STATICS, gens: PHY_10_4_GENS },
  phy_11_1: { statics: PHY_11_1_STATICS, gens: PHY_11_1_GENS },
  phy_11_2: { statics: PHY_11_2_STATICS, gens: PHY_11_2_GENS },
  phy_11_3: { statics: PHY_11_3_STATICS, gens: PHY_11_3_GENS },
  phy_11_4: { statics: PHY_11_4_STATICS, gens: PHY_11_4_GENS },
  phy_12_1: { statics: PHY_12_1_STATICS, gens: PHY_12_1_GENS },
  phy_12_2: { statics: PHY_12_2_STATICS, gens: PHY_12_2_GENS },
  phy_12_3: { statics: PHY_12_3_STATICS, gens: PHY_12_3_GENS },
  phy_12_4: { statics: PHY_12_4_STATICS, gens: PHY_12_4_GENS }
};

export function getPhysik1012QuestionsV34(campaignKey, worldId, targetCount = 100) {
  const bankKey = `${campaignKey}_${worldId}`;
  const entry = PHYSIK_1012_BANKS[bankKey];
  if (!entry) return null;
  return assembleHybridDeck(`v34_p1012_${bankKey}`, entry.statics, entry.gens, targetCount);
}