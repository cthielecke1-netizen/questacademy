// js/physik568V34.js
// QuestAcademy v3.4 – Etappe 3: Vollständiger Aufgaben-Ausbau für NaWi Klasse 5 & 6 sowie Physik Klasse 8
// Längen-ausbalancierte Konzept-, Versuchs- und Rechenaufgaben für alle 12 Welten (phy_5_1..phy_5_4, phy_6_1..phy_6_4, phy_8_1..phy_8_4)

import { makeQ, pick, randInt, fmtDE, assembleHybridDeck } from './questionEngineV3.js';

/* ============================================================================
   NAWI / PHYSIK KLASSE 5 (phy_5_1 bis phy_5_4)
   ============================================================================ */

// ---------------- WELT 5.1: STOFFE & STOFFEIGENSCHAFTEN ----------------
const PHY_5_1_STATICS = [
  makeQ('Mit welchen Messgeräten bestimmt man im Labor die MASSE und das VOLUMEN eines unregelmäßigen Kieselsteins?',
    'Die Masse mit einer Waage, das Volumen über die Wasserverdrängung (Differenzmethode) im Messzylinder',
    ['Die Masse mit einem Messzylinder und das Volumen ausschließlich mit einem geraden Holzlineal',
     'Beide Größen allein mit einem Thermometer durch Abkühlen im kalten Wasserbad',
     'Die Masse mit einem Bandmaß und das Volumen mit einer Stoppuhr beim freien Fallen'],
    'Unregelmäßige Körper lassen sich nicht einfach mit Länge · Breite · Höhe ausmessen – aber sie verdrängen exakt ihr eigenes Volumen an Wasser!',
    'Auf der Waage liest man die Masse m (in g oder kg) ab; im Messzylinder liefert ΔV = V₂ − V₁ das Volumen des eingetauchten Steins (1 ml = 1 cm³).'),
  makeQ('Zwei gleich große Würfel (je 1 cm³) aus Aluminium und aus Eisen liegen auf dem Tisch. Warum ist der Eisenwürfel fast dreimal so schwer?',
    'Eisen besitzt eine deutlich größere Dichte (ca. 7,9 g/cm³) als Aluminium (ca. 2,7 g/cm³)',
    ['Der Eisenwürfel hat trotz gleicher Kantenlänge dreimal so viel Volumen wie der Aluminiumwürfel',
     'Aluminium stößt die Erdanziehungskraft magnetisch ab und schwebt deshalb fast auf der Waage',
     'Eisen nimmt aus der Zimmerluft ständig Feuchtigkeit auf und verdreifacht dadurch sein Gewicht'],
    'Die Stoffeigenschaft „Masse pro Kubikzentimeter“ nennt man in den Naturwissenschaften Dichte!',
    'Die Dichte ρ = m / V ist eine charakteristische Stoffeigenschaft: 1 cm³ Eisen hat rund 7,9 g Masse, 1 cm³ Aluminium nur rund 2,7 g.'),
  makeQ('Wann schwimmt, schwebt oder sinkt ein Vollkörper in stillem Süßwasser (Dichte von Wasser: ca. 1,0 g/cm³)?',
    'Kleiner als 1,0 g/cm³ → er schwimmt; genau 1,0 g/cm³ → er schwebt; größer als 1,0 g/cm³ → er sinkt',
    ['Größer als 1,0 g/cm³ → er schwimmt oben; kleiner als 1,0 g/cm³ → er sinkt sofort zu Boden',
     'Es hängt niemals von der Dichte ab, sondern ausschließlich von der äußeren Farbe des Körpers',
     'Jeder Körper über 100 Gramm Masse sinkt im Wasser unter, auch ein großes Holzbrett'],
    'Ein riesiger Baumstamm (Dichte ca. 0,6 g/cm³) wiegt hunderte Kilogramm und schwimmt trotzdem, eine 2-g-Eisenschraube (7,9 g/cm³) sinkt!',
    'Nicht die Gesamtmasse allein, sondern der Vergleich der Dichte des Körpers mit der Dichte der Flüssigkeit entscheidet über Schwimmen, Schweben und Sinken.'),
  makeQ('Warum versieht man Kochtöpfe aus Edelstahl oder Kupfer oft mit Griffen aus Kunststoff oder Holz?',
    'Metalle sind sehr gute Wärmeleiter (für den Topfboden), Kunststoff und Holz sind schlechte Wärmeleiter und schützen die Finger',
    ['Kunststoff leitet die Hitze doppelt so schnell wie Kupfer, kühlt aber an der Luft sofort wieder ab',
     'Holzgriffe machen den Topfboden magnetisch, damit das Wasser schon bei 50 °C sprudelnd kocht',
     'Edelstahl lässt überhaupt keine Wärme hindurch, deshalb muss die Hitze über die Griffe in die Suppe strömen'],
    'Wärmeleitfähigkeit ist eine Stoffeigenschaft: Unten soll die Herdplattenwärme schnell ins Essen, am Griff soll sie draußen bleiben!',
    'Gute Wärmeleiter (Metalle) leiten Energie rasch ins Topfinnere; Wärmeisolatoren (Holz, Kunststoff) verhindern Verbrennungen beim Anfassen.'),
  makeQ('Was passiert, wenn du immer weiter Löffel für Löffel Kochsalz in ein Glas mit kaltem Wasser rührst?',
    'Zuerst löst sich das Salz klar auf; ist die Lösung „gesättigt“, bleibt überschüssiges Salz ungelöst am Boden liegen',
    ['Wasser kann unendlich viel Salz aufnehmen, bis das Glas ohne Bodensatz zu festem Stein erstarrt',
     'Kochsalz ist in Wasser grundsätzlich unlöslich und schwimmt vom ersten Körnchen an oben als Schaum',
     'Beim Umrühren verwandelt sich das Kochsalz chemisch in süßen Traubenzucker und verschwindet'],
    'Jede Flüssigkeit kann bei einer bestimmten Temperatur nur eine begrenzte Höchstmenge eines Salzes lösen!',
    'Ist die maximale Löslichkeit erreicht, nennt man die Lösung gesättigt – weiteres zugegebenes Salz setzt sich als Bodensatz ab.'),
  makeQ('Ein Gemisch aus Kies, feinem Sand, Eisenspänen und Kochsalz soll im Labor sauber getrennt werden. Welche Reihenfolge funktioniert?',
    '1. Magnet zieht Eisenspäne heraus → 2. Sieben trennt Kies vom Sand/Salz → 3. Wasser zugeben & Filtrieren hält Sand zurück → 4. Eindampfen liefert das Salz',
    ['1. Alles sofort kochen → 2. Mit einem Kaffeefilter das gelöste Salz vom reinen Wasser abfiltrieren → 3. Kies magnetisch anziehen',
     '1. Wasser zugeben → 2. Mit einem groben Küchensieb das aufgelöste Salz heraussieben → 3. Sand verdampfen lassen',
     'Ein Gemisch aus vier Stoffen lässt sich naturwissenschaftlich grundsätzlich nicht mehr in seine Bestandteile zerlegen'],
    'Merke: Gelöstes Salz geht durch jedes Filterpapier mit hindurch – man gewinnt es erst am Ende durch Eindampfen des Filtrats zurück!',
    'Trennverfahren nutzen unterschiedliche Stoffeigenschaften: Ferromagnetismus (Magnet), Korngröße (Sieben), Unlöslichkeit (Filtrieren) und Siedepunkt (Eindampfen).'),
  makeQ('Wie prüft man in der Mineralogie und Materialkunde, welcher von zwei festen Stoffen die größere „Härte“ besitzt?',
    'Durch den Ritzversuch: Der härtere Stoff hinterlässt eine Ritzspur im weicheren Stoff, nicht umgekehrt',
    ['Durch Fallenlassen auf den Boden: Der schwerere Stoff ist automatisch immer auch der härtere Stoff',
     'Durch Eintauchen in Wasser: Nur harte Stoffe schwimmen oben, weiche Stoffe gehen sofort unter',
     'Durch Anleuchten mit einer Taschenlampe: Harte Stoffe sind immer undurchsichtig und dunkelgrau'],
    'Diamant ist das härteste natürliche Mineral und ritzt Glas mühelos; Fingernagel oder Kreide ritzen dagegen kein Glas!',
    'Beim Ritztest nach Mohs ritzt das härtere Material das weichere (z. B. Quarz ritzt Fensterglas, Stahl ritzt Kupfer und Holz).'),
  makeQ('Worin unterscheiden sich beim Filtrieren von trübem Schlammwasser die Fachbegriffe „Filterrückstand“ und „Filtrat“?',
    'Der unlösliche Feststoff oben im Filterpapier heißt Filterrückstand; die durchgelaufene klare Flüssigkeit unten heißt Filtrat',
    ['Die klare Flüssigkeit im Becherglas heißt Filterrückstand; der nasse Sand im Trichter heißt Filtrat',
     'Filtrat nennt man das trockene Filterpapier vor dem Versuch; Rückstand ist der Glastrichter',
     'Beide Begriffe bezeichnen exakt denselben Schlamm vor Beginn der Trennung'],
    'Was im Filter „zurückbleibt“, ist der Rückstand!',
    'Ungelöste Schwebstoffe bleiben als Filterrückstand in den feinen Poren des Filterpapiers hängen; Flüssigkeit samt gelösten Stoffen bildet das Filtrat.'),
  makeQ('Warum lässt sich Öl auf einer Wasseroberfläche (z. B. bei einer Ölpest oder in der Brühe) durch „Dekantieren / Abschöpfen“ vom Wasser trennen?',
    'Weil sich Öl nicht mit Wasser mischt und wegen seiner geringeren Dichte als getrennte Schicht oben aufschwimmt',
    ['Weil Speiseöl doppelt so dicht wie Wasser ist und sofort einen festen Stein am Topfboden bildet',
     'Weil Öl bereits bei 20 °C vollständig siedet und schneller als Wasser aus dem Glas kocht',
     'Weil sich Öl mit einem Hufeisenmagneten wie Eisenspäne aus dem Wasser ziehen lässt'],
    'Zwei nicht mischbare Flüssigkeiten verschiedener Dichte bilden nach kurzem Ruhen zwei scharf getrennte Schichten!',
    'Da Öl hydrophob (wasserabweisend) ist und eine Dichte von ca. 0,9 g/cm³ hat, schwimmt es auf dem Wasser (1,0 g/cm³) und kann abgeschöpft oder im Scheidetrichter abgetrennt werden.'),
  makeQ('Welchem Volumen in Kubikzentimetern (cm³) entspricht genau 1 Milliliter (1 ml) auf der Skala eines Messzylinders?',
    '1 ml entspricht exakt 1 cm³ (und 1 Liter entspricht 1.000 cm³ = 1 dm³)',
    ['1 ml entspricht 100 cm³ (und 1 Liter entspricht 1 m³)',
     '1 ml entspricht 0,01 cm³ (und 1 Liter entspricht nur 10 cm³)',
     'Milliliter und Kubikzentimeter lassen sich nicht ineinander umrechnen'],
    'Ein kleiner Spielwürfel mit 1 cm × 1 cm × 1 cm Kantenlänge fasst genau 1 Milliliter Flüssigkeit!',
    'In der Physik und Chemie gilt exakt: 1 ml = 1 cm³ sowie 1 l = 1.000 ml = 1.000 cm³ = 1 dm³.')
];

const PHY_5_1_GENS = [
  (rng, idx) => {
    const materials = [
      { name: 'Tannenholz', rho: 0.5 },
      { name: 'Eichenholz', rho: 0.8 },
      { name: 'Wasser', rho: 1.0 },
      { name: 'Aluminium', rho: 2.7 },
      { name: 'Granitstein', rho: 2.6 },
      { name: 'Eisen', rho: 7.9 },
      { name: 'Kupfer', rho: 8.9 }
    ];
    const mat = materials[idx % materials.length];
    const vol = pick(rng, [10, 20, 40, 50, 100]);
    const mass = mat.rho * vol;
    const askRho = idx % 2 === 0;

    if (askRho) {
      return makeQ(
        `Dichte bestimmen (${idx}): Ein Probestück aus ${mat.name} hat das Volumen V = ${vol} cm³ und die Masse m = ${fmtDE(mass)} g. Wie groß ist seine Dichte ρ = m / V?`,
        `${fmtDE(mat.rho)} g/cm³`,
        [`${fmtDE(vol / mat.rho, 1)} g/cm³`, `${fmtDE(mass * vol)} g/cm³`, `${fmtDE(mat.rho * 10)} g/cm³`],
        `Teile die Masse m (${fmtDE(mass)} g) durch das Volumen V (${vol} cm³)!`,
        `ρ = m / V = ${fmtDE(mass)} g / ${vol} cm³ = ${fmtDE(mat.rho)} g/cm³.`
      );
    }
    return makeQ(
      `Masse aus Dichte (${idx}): ${mat.name} besitzt die Dichte ρ = ${fmtDE(mat.rho)} g/cm³. Welche Masse m hat ein Vollkörper aus ${mat.name} mit dem Volumen V = ${vol} cm³?`,
      `${fmtDE(mass)} g`,
      [`${fmtDE(vol / mat.rho, 1)} g`, `${fmtDE(mass / 10)} g`, `${fmtDE(mat.rho + vol)} g`],
      `Jeder einzelne cm³ wiegt ${fmtDE(mat.rho)} g – rechne m = ρ · V!`,
      `m = ${fmtDE(mat.rho)} g/cm³ · ${vol} cm³ = ${fmtDE(mass)} g.`
    );
  },
  (rng, idx) => {
    const v1 = pick(rng, [30, 40, 50, 60]);
    const dv = pick(rng, [12, 15, 18, 24, 25, 35]);
    const v2 = v1 + dv;
    return makeQ(
      `Differenzmethode im Messzylinder (${idx}): Vor dem Eintauchen steht das Wasser bei V₁ = ${v1} ml, mit untergetauchtem Metallstück bei V₂ = ${v2} ml. Welches Volumen V hat das Metallstück?`,
      `${dv} cm³ (${dv} ml)`,
      [`${v2} cm³ (${v2} ml)`, `${v1 + v2} cm³ (${v1 + v2} ml)`, `${Math.abs(v1 - dv) || 5} cm³`],
      `Ziehe V₁ vom neuen Stand V₂ ab und nutze 1 ml = 1 cm³!`,
      `ΔV = ${v2} ml − ${v1} ml = ${dv} ml = ${dv} cm³.`
    );
  },
  (rng, idx) => {
    const mixes = [
      { mix: 'grobe Kieselsteine und feiner Spielsand (trocken)', method: 'Sieben durch ein passendes Maschensieb (unterschiedliche Korngröße)', w1: 'Trennen mit einem Stabmagneten', w2: 'Eindampfen über dem Bunsenbrenner', w3: 'Dekantieren im Scheidetrichter' },
      { mix: 'feine Eisenspäne vermischt mit gelbem Schwefelpulver oder Sägespänen', method: 'Magnettrennung (nur Eisen ist ferromagnetisch)', w1: 'Auflösen beider Stoffe in Speiseöl', w2: 'Filtrieren beider trockener Pulver ohne Flüssigkeit', w3: 'Eindampfen bei 100 °C' },
      { mix: 'feiner unlöslicher Kreidestaub oder Sand in Leitungswasser', method: 'Filtrieren mit Trichter und feinem Filterpapier', w1: 'Aussortieren mit einem groben Nudelsieb', w2: 'Magnettrennung von außen am Becherglas', w3: 'Stehenlassen für drei Sekunden ohne Filter' },
      { mix: 'vollständig aufgelöstes Kochsalz in klarem Salzwasser', method: 'Eindampfen / Destillieren (unterschiedliche Siedetemperaturen)', w1: 'Filtrieren durch ein Kaffeefilterpapier', w2: 'Heraussieben mit einem Küchensieb', w3: 'Herausziehen mit einem Hufeisenmagneten' },
      { mix: 'oben schwimmendes Speiseöl auf einer Schicht aus klarem Wasser', method: 'Abgießen (Dekantieren) oder Ablassen im Scheidetrichter (unterschiedliche Dichte, nicht mischbar)', w1: 'Trennen mit einem trockenen Sandsieb', w2: 'Magnettrennung mit einem Elektromagneten', w3: 'Filtrieren durch groben Maschendraht' }
    ];
    const m = mixes[idx % mixes.length];
    return makeQ(
      `Trennverfahren wählen (${idx}): Mit welchem Verfahren trennst du das Gemisch „${m.mix}“ am sinnvollsten?`,
      m.method, [m.w1, m.w2, m.w3],
      'Frage dich immer: Durch welche Stoffeigenschaft (Korngröße, Magnetismus, Löslichkeit, Dichte, Siedepunkt) unterscheiden sich die Partner?',
      `Passendes Trennverfahren: ${m.method}.`
    );
  }
];

// ---------------- WELT 5.2: SONNE, WETTER & JAHRESZEITEN ----------------
const PHY_5_2_STATICS = [
  makeQ('Warum erwärmt dieselbe Sonne den Boden in Mitteleuropa im Juni viel stärker als im Dezember?',
    'Wegen der um 23,5° geneigten Erdachse treffen die Sonnenstrahlen im Juni viel steiler auf (kleinere Fläche) und der Tag ist deutlich länger',
    ['Weil die Erde auf ihrer Bahn im Juni nur halb so weit von der Sonne entfernt ist wie im Dezember',
     'Weil die Kernfusion im Inneren der Sonne jeden Winter für drei Monate schwächer brennt',
     'Weil im Sommer keine Atmosphäre mehr zwischen Sonne und Erdboden liegt'],
    'Taschenlampen-Versuch: Senkrechtes Licht bündelt alle Energie auf einen kleinen hellen Kreis; flach schräges Licht verteilt sie schwach auf ein langes Oval!',
    'Steiler Einfallswinkel (hoher Mittagssonnenstand) plus rund 16–17 Stunden Tageslänge im Juni sorgen für hohe Energieeinstrahlung im Nordsommer.'),
  makeQ('An welchen Tagen im Jahr sind Tag und Nacht überall auf der Erde nahezu gleich lang (je 12 Stunden = Tagundnachtgleiche)?',
    'Zu Frühlingsbeginn (um den 20./21. März) und zu Herbstbeginn (um den 22./23. September)',
    ['Zur Sommersonnenwende am 21. Juni und zur Wintersonnenwende am 21. Dezember',
     'Ausschließlich am 1. Januar zu Neujahr und am 1. August im Hochsommer',
     'An jedem Vollmondtag einmal pro Monat im gesamten Kalenderjahr'],
    'Am 21. Juni ist bei uns der längste Tag, am 21. Dezember der kürzeste – genau dazwischen herrscht Gleichstand!',
    'Bei den Äquinoktien im März und September sind Nord- und Südhalbkugel gleichmäßig beleuchtet (je 12 h Tag und 12 h Nacht).'),
  makeQ('Warum misst eine amtliche Wetterstation die Lufttemperatur immer in 2 Metern Höhe in einem weißen, luftdurchlässigen Schattenhäuschen?',
    'In der prallen Sonne würde sich das Thermometer selbst stark aufheizen und nicht die wahre Lufttemperatur messen',
    ['Damit kein Regenwasser das Glas berührt, weil jedes Thermometer bei Nässe sofort zerspringt',
     'Weil die Luft direkt in der Sonne überhaupt keine Temperatur besitzt',
     'Damit Vögel die Temperatur nicht verstellen können'],
    'Ein dunkles Thermometer in der Mittagssonne zeigt schnell 45 °C, obwohl die Luft selbst nur 26 °C warm ist!',
    'Weißer Anstrich reflektiert Strahlung und Lamellen lassen die Luft frei durchströmen – nur so misst man vergleichbar die echte Lufttemperatur im Schatten.'),
  makeQ('Welche Messgeräte gehören in eine klassische Wetterstation für Temperatur, Luftdruck, Luftfeuchtigkeit, Windgeschwindigkeit und Regenmenge?',
    'Thermometer (Temperatur), Barometer (Luftdruck), Hygrometer (Luftfeuchte), Anemometer (Windtempo) und Niederschlagsmesser',
    ['Thermometer (Luftdruck), Barometer (Regenmenge), Kompass (Windstärke) und Stoppuhr (Luftfeuchtigkeit)',
     'Allein ein Barometer misst gleichzeitig Temperatur, Windrichtung, Wolkenhöhe und Millimeter Regen',
     'Lineal (Windgeschwindigkeit), Balkenwaage (Temperatur) und Lupe (Luftdruck)'],
    '„Baro“ = Druck, „Hygro“ = Feuchte, „Anemo“ = Wind (Schalenkreuz)!',
    'Jede Wettergröße hat ihr eigenes Messgerät; die Niederschlagshöhe wird in Millimetern gemessen (1 mm Regen entspricht 1 Liter pro Quadratmeter!).'),
  makeQ('Was bedeutet die Angabe im Wetterbericht: „Heute fielen 15 Millimeter (15 mm) Niederschlag“?',
    'Auf jeden einzelnen Quadratmeter (1 m × 1 m) ebene Bodenfläche sind genau 15 Liter Regenwasser gefallen',
    ['Auf die gesamte Stadt sind zusammen nur 15 Milliliter Wasser aus den Wolken getropft',
     'Jeder einzelne Regentropfen hatte einen Durchmesser von genau 15 Millimetern',
     'Es hat genau 15 Minuten lang leicht genieselt'],
    '1 m² = 10 dm × 10 dm = 100 dm². Steht das Wasser darauf 1 mm (= 0,01 dm) hoch, ergibt das 100 · 0,01 dm³ = 1 dm³ = 1 Liter!',
    '1 mm Niederschlagshöhe entspricht exakt 1 Liter Wasser pro Quadratmeter Bodenfläche (1 l/m²).'),
  makeQ('Wie entsteht an einem sonnigen Sommertag am Meer ein frischer „Seewind“ (Auflandiger Wind vom Meer zum Strand)?',
    'Der Sandstrand erwärmt sich viel schneller als das Meerwasser; über dem Land steigt warme Luft auf und kühlere Meeresluft strömt am Boden nach',
    ['Das Meerwasser kocht in der Mittagssonne und bläst heißen Wasserdampf auf die Dünen',
     'Über dem kalten Meer steigt Luft steil nach oben und saugt heiße Luft aus dem Landesinneren aufs Wasser',
     'Die Meereswellen schieben die Luft wie große Schaufeln an den Strand'],
    'Land erwärmt sich schneller als Wasser (tagsüber Tief über Land → Seewind; nachts bleibt das Meer wärmer → Landwind)!',
    'Aufsteigende Warmluft über dem heißen Land erzeugt am Boden Unterdruck (lokales Tief), sodass kühle Luft vom höheren Druck über dem Meer nachströmt.'),
  makeQ('Wie bilden sich Quellwolken („Schäfchen-/Haufenwolken“, Cumulus) an einem warmen Tag am Himmel?',
    'Feuchtwarme Luftpakete steigen vom erwärmten Boden auf, kühlen in der Höhe ab und der Wasserdampf kondensiert an feinen Staubteilchen zu Tröpfchen',
    ['Flugzeuge sprühen weiße Watte in den Himmel, die sich im Wind zu großen Wolkenbergen zusammenballt',
     'Oben in fünf Kilometern Höhe ist es viel heißer als am Boden, sodass die Luft dort zu Dampf kocht',
     'Der Wind hebt fertige Wasserpfützen im Ganzen vom See ab und trägt sie in den Himmel'],
    'Mit zunehmender Höhe wird die Atmosphäre kälter – kalte Luft kann viel weniger unsichtbaren Wasserdampf halten als warme!',
    'Beim Erreichen des Taupunkts in der kühlen Höhe kondensiert der aufgestiegene Wasserdampf zu Milliarden winziger Wolkentröpfchen.'),
  makeQ('Was bedeuten die Buchstaben „H“ und „T“ auf einer Wetterkarte – und welches Wetter bringen sie typischerweise mit?',
    'H = Hochdruckgebiet (absinkende Luft löst Wolken auf → meist freundlich/trocken) • T = Tiefdruckgebiet (aufsteigende Luft bildet Wolken → oft wechselhaft/Regen)',
    ['H = Heißes Gewittergebiet mit Dauerregen • T = Trockenes Sonnenwetter ohne jede Wolke',
     'H = Hagelsturm • T = Temperatur über dreißig Grad im Schatten',
     'H und T zeigen auf der Wetterkarte nur hohe Berge und tiefe Täler der Landschaft an'],
    'Steigt Luft im Tief (T) auf, kühlt sie ab → Wolken & Regen! Sinkt Luft im Hoch (H) ab, erwärmt sie sich → Wolken lösen sich auf!',
    'Luftdruckgebiete steuern unser Wettergeschehen: Vom Hoch strömt Luft zum Tief, wo aufsteigende Luftmassen Wolken und Niederschlag bilden.')
];

const PHY_5_2_GENS = [
  (rng, idx) => {
    const mm = pick(rng, [4, 6, 8, 10, 12, 15, 20, 25]);
    const area = pick(rng, [1, 2, 5, 10, 20]);
    const liters = mm * area;
    const askTotal = idx % 2 === 0;
    return askTotal
      ? makeQ(
          `Wetterdaten auswerten (${idx}): Bei einem Sommergewitter misst der Regenmesser ${mm} mm Niederschlag (= ${mm} l/m²). Wie viele Liter Regenwasser fielen auf ein Flachdach von ${area} m² Fläche?`,
          `${liters} Liter`,
          [`${mm + area} Liter`, `${fmtDE(mm / area, 1)} Liter`, `${liters * 10} Liter`],
          `1 mm Regen liefert 1 Liter pro m² – multipliziere ${mm} l/m² mit ${area} m²!`,
          `${mm} l/m² · ${area} m² = ${liters} Liter Regenwasser.`
        )
      : makeQ(
          `Temperatur-Tagesmittel (${idx}): Eine Wetterstation misst viermal am Tag: ${mm - 4} °C, ${mm} °C, ${mm + 6} °C und ${mm - 2} °C. Wie hoch war die Durchschnittstemperatur an diesem Tag?`,
          `${mm} °C`,
          [`${mm + 6} °C`, `${mm - 2} °C`, `${4 * mm} °C`],
          'Addiere alle vier Messwerte und teile die Summe durch 4!',
          `Summe = ${(mm - 4) + mm + (mm + 6) + (mm - 2)} °C; geteilt durch 4 ergibt genau ${mm} °C Tagesmittel.`
        );
  },
  (rng, idx) => {
    const instruments = [
      { task: 'den aktuellen Luftdruck messen, um heranziehende Hochs oder Tiefs zu erkennen', dev: 'Barometer', w1: 'Hygrometer', w2: 'Anemometer', w3: 'Regenmesser' },
      { task: 'die relative Luftfeuchtigkeit im Klassenzimmer oder draußen bestimmen', dev: 'Hygrometer', w1: 'Barometer', w2: 'Anemometer', w3: 'Windfahne' },
      { task: 'die aktuelle Windgeschwindigkeit mit einem drehenden Schalenkreuz messen', dev: 'Anemometer (Windmesser)', w1: 'Barometer', w2: 'Hygrometer', w3: 'Thermometer' },
      { task: 'die Himmelsrichtung ablesen, aus der der Wind gerade weht', dev: 'Windfahne / Windsack', w1: 'Barometer', w2: 'Hygrometer', w3: 'Regenmesser' },
      { task: 'die gefallene Regenmenge in Millimetern (Litern pro Quadratmeter) erfassen', dev: 'Niederschlagsmesser (Regenmesser)', w1: 'Anemometer', w2: 'Barometer', w3: 'Windfahne' },
      { task: 'die Lufttemperatur in 2 m Höhe vor direkter Sonnenstrahlung geschützt messen', dev: 'Thermometer im weißen Wetterhäuschen', w1: 'Barometer in der prallen Sonne', w2: 'Anemometer unter der Erde', w3: 'Hygrometer im Wassereimer' }
    ];
    const ins = instruments[idx % instruments.length];
    return makeQ(
      `Wetterstation im Einsatz (${idx}): Welches Messgerät verwendest du, um ${ins.task}?`,
      ins.dev, [ins.w1, ins.w2, ins.w3],
      'Erinnere dich: Thermo = Wärme, Baro = Druck, Hygro = Feuchte, Anemo = Wind!',
      `Dafür nutzt die Meteorologie das Messgerät: ${ins.dev}.`
    );
  },
  (rng, idx) => {
    const seasons = [
      { q: 'Auf unserer Nordhalbkugel ist der 21. Dezember (Wintersonnenwende). Welche Jahreszeit herrscht am exakt selben Tag in Australien oder Südafrika auf der Südhalbkugel?', a: 'Sommeranfang! Die Südhalbkugel ist im Dezember der Sonne zugeneigt und hat ihre längsten Tage', w1: 'Ebenfalls tiefster Winter mit den kürzesten Tagen des Jahres', w2: 'Dort gibt es das ganze Jahr über überhaupt kein Sonnenlicht', w3: 'Frühlingsanfang mit exakt zwölf Stunden Tag und zwölf Stunden Nacht' },
      { q: 'Warum liegt auf hohen Alpengipfeln selbst im Juli oft noch Schnee, obwohl sie ein paar Kilometer näher an der Sonne sind als das Tal?', a: 'Die Sonne erwärmt zuerst den Erdboden; mit zunehmender Höhe wird die dünnere Luft kälter (ca. 0,6–1 °C pro 100 m)', w1: 'Weil die Wolken im Gebirge aus gefrorenem Salzwasser bestehen', w2: 'Weil auf Bergen die Sonne im Sommer nur zwei Stunden am Tag scheint', w3: 'Weil ein paar Meter Abstand zur 150 Mio. km entfernten Sonne alles entscheiden' },
      { q: 'Das Barometer fällt innerhalb weniger Stunden kräftig ab und am Westhimmel ziehen immer dichtere Schicht- und Quellwolken auf. Was kündigt sich meist an?', a: 'Ein Tiefdruckgebiet nähert sich – es ist bald mit auffrischendem Wind und Niederschlag zu rechnen', w1: 'Ein stabiles Sommerhoch baut sich auf – es bleibt wochenlang wolkenlos trocken', w2: 'Das Barometer zeigt nur an, dass die Erde langsamer rotiert', w3: 'Sinkender Luftdruck bedeutet immer sofort strengen Bodenfrost unter −15 °C' }
    ];
    const s = seasons[idx % seasons.length];
    return makeQ(`Wetter- & Klimaforscher (${idx}): ${s.q}`, s.a, [s.w1, s.w2, s.w3], 'Denke an die schräge Erdachse, die Erwärmung vom Boden her und Tiefdruckgebiete!', s.a);
  }
];

// ---------------- WELT 5.3: MAGNETISMUS & KOMPASS ----------------
const PHY_5_3_STATICS = [
  makeQ('Welche drei chemischen Elemente sind bei Zimmertemperatur ferromagnetisch (werden also von Magneten kräftig angezogen)?',
    'Eisen (Fe), Nickel (Ni) und Kobalt (Co) – sowie eisenhaltige Legierungen wie Stahl',
    ['Kupfer (Cu), Silber (Ag) und Gold (Au) – also alle edlen Münzmetalle',
     'Aluminium (Al), Zink (Zn) und Blei (Pb) – also alle leichten und weichen Metalle',
     'Ausnahmslos jedes Metall im Periodensystem wird gleich stark magnetisch angezogen'],
    'Merkformel für alle Klassenstufen: „Ei – Ni – Ko“!',
    'Nur Eisen, Nickel und Kobalt besitzen bei Raumtemperatur ferromagnetische Eigenschaften; Aluminium, Kupfer, Messing oder Gold nicht.'),
  makeQ('Wie lautet das Grundgesetz für die Kräfte zwischen zwei Magnetpolen?',
    'Gleichnamige Pole stoßen einander ab (N–N, S–S); ungleichnamige Pole ziehen einander an (N–S)',
    ['Gleichnamige Pole ziehen einander fest an; ungleichnamige Pole stoßen einander ab',
     'Nordpole ziehen alles an, während Südpole grundsätzlich jeden Gegenstand abstoßen',
     'Zwei Magnete ziehen sich unabhängig von der Polrichtung in jeder Lage immer nur an'],
    'Teste es im Kopf mit einer Kompassnadel: Ihre Nordspitze wird vom Südpol eines Stabmagneten angezogen!',
    'Nord- und Nordpol bzw. Süd- und Südpol stoßen sich ab; Nord- und Südpol ziehen sich gegenseitig an.'),
  makeQ('Was erhältst du, wenn ein rot-grün lackierter Stabmagnet in der Mitte zerbricht – und wie erklärt das Modell der „Elementarmagnete“ das?',
    'Zwei vollständige kleinere Magnete mit je einem Nord- und Südpol, weil im Inneren unzählige ausgerichtete Elementarmagnete sitzen',
    ['Einen isolierten reinen Nordpol (rot) in der linken Hand und einen reinen Südpol (grün) in der rechten Hand',
     'Zwei völlig unmagnetische Eisenstücke, weil die Magnetkraft beim Brechen in die Luft entweicht',
     'Beide Bruchstücke verwandeln sich komplett in reine Südpole'],
    'Stell dir eine Reihe kleiner Pfeile (→ → → →) vor: Teilst du die Reihe in der Mitte, hat jede Hälfte wieder Anfang UND Spitze!',
    'Magnetpole lassen sich niemals einzeln abspalten; an jeder Bruchstelle treten sofort die Gegenpole der geordneten Elementarmagnete hervor.'),
  makeQ('Wie kannst du eine unmagnetische Stricknadel aus Stahl selbst magnetisieren – und wodurch verliert ein Magnet seine Ordnung wieder?',
    'Durch wiederholtes Streichen in EINER Richtung mit einem Magnetpol (Ausrichten der Elementarmagnete); starke Hitze oder Hammerschläge zerstören die Ordnung wieder',
    ['Durch kurzes Eintauchen der Nadel in warmes Salzwasser; Abkühlen im Kühlschrank löscht jeden Magneten sofort',
     'Durch kräftiges Hin- und Herreiben mit einem Holzlineal; Anleuchten mit Licht entmagnetisiert sie',
     'Einen unmagnetischen Stahlstab kann man grundsätzlich niemals nachträglich magnetisieren'],
    'Wärmebewegung oder Erschütterung würfelt die fein geordneten Elementarmagnete wieder kreuz und quer durcheinander!',
    'Gleichsinniges Überstreichen richtet die Elementarmagnete im Stahl parallel aus; heftige Stöße oder starkes Erhitzen werfen sie wieder ungeordnet durcheinander.'),
  makeQ('Du legst eine Glasplatte über einen Stabmagneten und streust feine Eisenspäne darauf. Welches „Feldlinienbild“ zeigt sich?',
    'Geschwungene Bögen von einem Pol zum anderen, wobei sich die Späne an den beiden Polen besonders dicht drängen',
    ['Exakt gerade parallele Streifen quer zur Mitte, während beide Pol-Enden komplett frei von Spänen bleiben',
     'Ein einziger kreisrunder Ring in zehn Zentimetern Abstand ohne jede Verbindung zum Magneten',
     'Durch Glas wirkt kein Magnetfeld, deshalb bleiben die Eisenspäne völlig ungeordnet liegen'],
    'Wo die Feldlinien besonders dicht beieinanderliegen (an den Polen), ist die magnetische Kraft am stärksten!',
    'Eisenspäne richten sich entlang der magnetischen Feldlinien aus, die an den Polen dicht gebündelt ein- bzw. austreten und im Bogen zum Gegenpol verlaufen.'),
  makeQ('Durch welche Materialien wirkt ein Magnetfeld fast ungeschwächt hindurch – und welches Material schirmt ein Magnetfeld dahinter weitgehend ab?',
    'Papier, Holz, Glas, Wasser, Luft und Aluminium lassen es durch; eine Platte aus weichem EISEN lenkt die Feldlinien in sich um und schirmt dahinter ab!',
    ['Ein dünnes Blatt Papier schirmt jeden Magneten komplett ab, während dicke Eisenplatten das Feld gar nicht beeinflussen',
     'Nur Luft lässt Magnetkräfte durch; Glas und Kunststoff blockieren jedes Magnetfeld zu hundert Prozent',
     'Kupferblech und Holzplatten saugen Magnetfelder vollständig auf und schirmen dahinter alles ab'],
    'Ferromagnetisches Eisen zieht das Magnetfeld in sich hinein, sodass hinter dem Eisenblech kaum noch Kraft ankommt!',
    'Nichtmagnetische Stoffe werden vom Magnetfeld durchdrungen; ferromagnetisches Weicheisen bündelt die Feldlinien und dient als magnetische Abschirmung.'),
  makeQ('Nachdenk-Frage zum Erdmagnetfeld: Der „Nordpol“ einer Kompassnadel zeigt zum geografischen Nordpol der Erde. Welcher MAGNETISCHE Pol der Erde muss dort oben im Norden liegen?',
    'Ein magnetischer SÜDPOL! Denn ungleichnamige Pole ziehen sich an (Nordpol der Kompassnadel wird vom magnetischen Südpol im hohen Norden angezogen)',
    ['Ebenfalls ein magnetischer Nordpol, weil sich zwei Nordpole beim Erdmagnetfeld ausnahmsweise anziehen',
     'Gar kein Magnetpol – die Kompassnadel zeigt nur wegen der kalten Polarluft nach Norden',
     'Ein elektrischer Pluspol, der durch das Meereis am Nordpol aufgeladen wird'],
    'Wende streng das Polgesetz an: Welcher Pol zieht den Nordpol deiner kleinen Kompassnadel an?',
    'Physikalisch liegt nahe dem geografischen Nordpol der Erde ein magnetischer Südpol (und nahe dem geografischen Südpol ein magnetischer Nordpol)!'),
  makeQ('Eine Büroklammer aus Eisen hängt unten am Nordpol eines Magneten – und plötzlich bleibt an dieser Büroklammer noch eine ZWEITE Büroklammer hängen! Warum?',
    'Durch „magnetische Influenz“ richten sich die Elementarmagnete in der ersten Büroklammer aus, sodass sie im Magnetfeld selbst vorübergehend zum Magneten wird',
    ['Die erste Büroklammer sondert bei Berührung flüssigen Klebstoff an ihrer unteren Spitze ab',
     'Beide Büroklammern verschweißen durch elektrischen Strom aus der Luft dauerhaft miteinander',
     'Büroklammern aus der Schachtel sind schon immer starke Dauermagnete, auch ganz ohne Stabmagnet'],
    'Nimmst du den Stabmagneten oben weg, fällt die zweite Büroklammer meist sofort wieder von der ersten ab!',
    'Im Feld eines Magneten wird Weicheisen vorübergehend selbst magnetisch (magnetische Influenz) und bekommt eigene Pole.')
];

const PHY_5_3_GENS = [
  (rng, idx) => {
    const pairs = [
      { p1: 'Nordpol', p2: 'Südpol', res: 'Die beiden Enden ziehen einander kräftig an (ungleichnamige Pole)', w1: 'Die beiden Enden stoßen einander kräftig ab', w2: 'Zwischen Nord- und Südpol wirkt keinerlei Kraft', w3: 'Beide Magnete verlieren sofort ihren Magnetismus' },
      { p1: 'Nordpol', p2: 'Nordpol', res: 'Die beiden Enden stoßen einander deutlich ab (gleichnamige Pole)', w1: 'Die beiden Enden ziehen einander besonders fest an', w2: 'Nur der linke Magnet zieht, der rechte bleibt kraftlos', w3: 'Beide Enden verschmelzen ohne Widerstand' },
      { p1: 'Südpol', p2: 'Südpol', res: 'Die beiden Enden stoßen einander deutlich ab (gleichnamige Pole)', w1: 'Die beiden Enden ziehen einander kräftig an', w2: 'Zwei Südpole löschen das Erdmagnetfeld im Raum aus', w3: 'Es wirkt nur eine Kraft, wenn Wasser dazwischen ist' },
      { p1: 'Südpol', p2: 'Nordpol', res: 'Die beiden Enden ziehen einander kräftig an (ungleichnamige Pole)', w1: 'Die beiden Enden stoßen einander kräftig ab', w2: 'Der Südpol stößt ab, während der Nordpol gleichzeitig zieht', w3: 'Es passiert überhaupt nichts' },
      { p1: 'Nordpol eines Magneten', p2: 'unmagnetischer Eisennagel', res: 'Der Eisennagel wird angezogen (egal ob mit Nord- oder Südpol angenähert!)', w1: 'Der Nordpol stößt unmagnetisches Eisen immer ab', w2: 'Nur der Südpol kann einen unmagnetischen Eisennagel anziehen', w3: 'Eisen reagiert erst nach dem Erhitzen auf Magnetpole' }
    ];
    const p = pairs[idx % pairs.length];
    return makeQ(
      `Polgesetz-Check (${idx}): Du näherst „${p.p1}“ und „${p.p2}“ auf wenige Zentimeter aneinander an. Was beobachtest du?`,
      p.res, [p.w1, p.w2, p.w3],
      'Gleichnamige Pole stoßen sich ab, ungleichnamige Pole ziehen sich an – und unmagnetisches Eisen wird von BEIDEN Polen angezogen!',
      `Richtig: ${p.res}.`
    );
  },
  (rng, idx) => {
    const samples = [
      { item: 'ein Centstück mit Stahlkern (1-, 2- oder 5-Euro-Cent)', mag: 'Ja, wird angezogen! Unter der dünnen Kupferschicht steckt ein ferromagnetischer Eisen-/Stahlkern', w1: 'Nein, weil reines Kupfer jeden Magneten im Kern komplett abschirmt', w2: 'Ja, weil reines Kupfer zu den drei ferromagnetischen Metallen gehört', w3: 'Nein, Münzen dürfen gesetzlich niemals auf Magnete reagieren' },
      { item: 'eine Getränkedose aus reinem Aluminium (mit „Alu“-Symbol)', mag: 'Nein, wird nicht angezogen, weil Aluminium nicht ferromagnetisch ist', w1: 'Ja, wird stark angezogen, weil jedes glänzende Metall magnetisch ist', w2: 'Ja, aber nur vom Nordpol und niemals vom Südpol', w3: 'Sie wird vom Magneten quer über den Tisch abgestoßen' },
      { item: 'ein Schmuckring aus reinem Silber oder Gold', mag: 'Nein, wird nicht angezogen – Edelmetalle wie Gold und Silber sind nicht ferromagnetisch', w1: 'Ja, Gold wird stärker angezogen als Eisen und Nickel zusammen', w2: 'Er wird vom Südpol angezogen und vom Nordpol abgestoßen', w3: 'Ja, sobald der Ring auf Zimmertemperatur erwärmt ist' },
      { item: 'ein Fünf-Cent-großes Plättchen aus reinem Nickel oder Kobalt im Chemiesaal', mag: 'Ja, wird kräftig angezogen – neben Eisen sind auch Nickel und Kobalt ferromagnetisch!', w1: 'Nein, ausschließlich Eisen reagiert in der Natur auf Magnete', w2: 'Nein, Nickel und Kobalt sind Nichtmetalle wie Holz und Kunststoff', w3: 'Es leuchtet im Magnetfeld blau auf, bewegt sich aber nicht' },
      { item: 'eine Konservendose aus Weißblech (verzinntes Stahlblech)', mag: 'Ja, wird kräftig angezogen, weil Weißblech im Kern aus dünnem Stahl (Eisen) besteht', w1: 'Nein, Konservendosen bestehen aus Glas und Papier', w2: 'Nein, die dünne Zinnschicht blockiert jedes Magnetfeld vollständig', w3: 'Sie wird von beiden Polen eines Hufeisenmagneten abgestoßen' }
    ];
    const s = samples[idx % samples.length];
    return makeQ(`Materialtest mit dem Magneten (${idx}): Du hältst einen starken Magneten an ${s.item}. Was passiert – und warum?`, s.mag, [s.w1, s.w2, s.w3], 'Prüfe immer auf Ei – Ni – Ko (Eisen/Stahl, Nickel, Kobalt) – auch versteckt unter einer dünnen Beschichtung!', s.mag);
  }
];

// ---------------- WELT 5.4: LICHT, SCHATTEN & SEHEN ----------------
const PHY_5_4_STATICS = [
  makeQ('Welche richtige Vorstellung vom Sehvorgang hat die moderne Naturwissenschaft (im Gegensatz zur antiken „Sehstrahlen“-Idee)?',
    'Von einer Lichtquelle fällt Licht auf den Gegenstand, wird von ihm gestreut/reflektiert und gelangt von außen in unsere Augen',
    ['Unsere Augen senden im Dunkeln unsichtbare Taststrahlen aus, die Gegenstände abtasten und beleuchten',
     'Es genügt, wenn der Gegenstand beleuchtet ist – auch hinter einer Mauer ohne Lichtweg ins Auge sehen wir ihn',
     'Helle Gegenstände leuchten im völlig abgedunkelten Tresorraum stundenlang von selbst weiter'],
    'Das Auge ist ein Licht-EMPFÄNGER, kein Licht-Sender!',
    'Zum Sehen muss Licht von einer Lichtquelle entweder direkt oder nach Reflexion/Streuung an einem Körper durch die Pupille auf unsere Netzhaut treffen.'),
  makeQ('Warum steht das Bild einer bunten Kerze auf dem Transparentpapier einer Lochkamera auf dem Kopf und ist seitenverkehrt?',
    'Weil sich Licht geradlinig ausbreitet: Strahlen von oben wandern schräg abwärts durch das kleine Loch nach unten (und von links nach rechts)',
    ['Weil eine geschliffene Glaslinse im dunklen Karton das Bild zweimal magnetisch umdreht',
     'Weil das Transparentpapier hinten im Rohr wie ein verdrehter Zerrspiegel wirkt',
     'Weil Lichtstrahlen im engen Loch von der Schwerkraft nach unten gebogen werden'],
    'Zeichne zwei gerade Randstrahlen von Flamme (oben) und Kerzenfuß (unten) genau durch das Nadelöhr!',
    'Die Lochkamera benötigt keine Linse: Allein durch die geradlinige Ausbreitung kreuzen sich alle Lichtbündel im kleinen Loch.'),
  makeQ('Was passiert mit dem Bild in einer Lochkamera, wenn du das kleine Nadelloch vorn mit einem Bleistift auf 2 cm Durchmesser stark vergrößerst?',
    'Das Bild auf dem Schirm wird zwar deutlich heller, aber völlig verschwommen und unscharf!',
    ['Das Bild wird zehnmal schärfer und richtet sich plötzlich wieder aufrecht auf',
     'Auf dem Schirm wird es komplett stockdunkel, weil durch große Löcher kein Licht passt',
     'Das Bild wird kleiner und färbt sich schwarz-weiß'],
    'Durch ein großes Loch fallen von jedem Punkt der Kerze breite Lichtflecken statt feiner Punkte auf den Schirm und überlagern sich!',
    'Kleines Loch = scharfes, aber lichtschwaches Bild; zu großes Loch = helles, aber stark verschwommenes Bild.'),
  makeQ('Hinter einem Ball, der von ZWEI kleinen Lampen L₁ und L₂ beleuchtet wird, sieht man an der Wand verschiedene Zonen. Wo liegt der „Halbschatten“?',
    'Dort, wohin das Licht von GENAU EINER der beiden Lampen gelangt, während die andere Lampe vom Ball verdeckt wird',
    ['In der dunkelsten Mitte, wohin von keiner einzigen Lampe direktes Licht trifft (das ist der Kernschatten!)',
     'Ganz außen an der hellen Wand, wo beide Lampen gleichzeitig ungestört hinleuchten',
     'Direkt vor dem Ball zwischen den beiden eingeschalteten Lampen'],
    'Kein Licht = Kernschatten; 1 von 2 Lampen = Halbschatten; 2 von 2 Lampen = voller Beleuchtungsraum!',
    'Im Kernschatten sind beide Lichtquellen verdeckt; im Halbschatten empfängt die Wand noch Licht von einer der beiden Lampen.'),
  makeQ('Warum wirft eine lange, breite Leuchtstoffröhre an der Klassenzimmerdecke unter deiner Hand fast nur weiche Halbschattenränder statt eines scharfen schwarzen Schattens?',
    'Weil eine ausgedehnte Lichtquelle wie viele nebeneinanderliegende Einzellampen wirkt, die von seitlich in den Schatten hineinleuchten',
    ['Weil Licht aus Deckenlampen im Gegensatz zu Taschenlampen in Kurven um die Hand herumfliegt',
     'Weil menschliche Hände die Hälfte des Deckenlichts wie Fensterglas durchlassen',
     'Weil Leuchtstoffröhren gar keinen Schatten erzeugen können'],
    'Punktförmige Lichtquelle = gestochen scharfer Schattenrand; flächige/breite Lichtquelle = breiter, weicher Übergang (Halbschatten)!',
    'Ausgedehnte Lichtquellen erzeugen breite Halbschattensäume – genau dieses Prinzip nutzen OP-Lampen im Krankenhaus für schattenarmes Arbeiten.'),
  makeQ('Warum erleben wir NICHT bei jedem einzelnen Neumond eine Sonnenfinsternis und nicht bei jedem Vollmond eine Mondfinsternis?',
    'Die Umlaufbahn des Mondes ist um ca. 5° gegen die Erdbahnebene geneigt – meistens zieht der Mondschatten knapp über oder unter der Erde vorbei!',
    ['Weil die Sonne bei den meisten Neumonden einfach durch den Mond hindurchscheint',
     'Weil der Mond nur alle zehn Jahre überhaupt einmal zwischen Erde und Sonne vorbeikommt',
     'Weil Wolken in neun von zehn Monaten jede Finsternis im Weltraum verhindern'],
    'Nur wenn Neu- bzw. Vollmond genau nahe den Schnittpunkten („Knoten“) beider Bahnebenen steht, liegen Sonne, Erde und Mond exakt auf einer Linie!',
    'Wegen der 5°-Bahnneigung des Mondes treffen sich Sonne, Mond und Erde nur selten exakt geradlinig für eine Finsternis.'),
  makeQ('Warum sieht man bei einer totalen Sonnenfinsternis nur in einem schmalen Streifen auf der Erde die Sonne komplett verdeckt, drumherum aber nur teilweise (partiell)?',
    'Nur der schmale Kernschattenkegel des kleinen Mondes erreicht einen engen Streifen auf der Erde; im breiten Halbschatten sieht man die Sonne nur angeknabbert',
    ['Weil sich die Sonne nur über einem einzigen Land ausschaltet und für Nachbarländer weiterbrennt',
     'Weil die Erdkugel flach ist und der Mondschatten überall gleich dunkel ankommt',
     'Weil der Kernschatten des Mondes größer ist als die gesamte Erdkugel'],
    'Und ganz wichtig: Eine Sonnenfinsternis darf man NIEMALS mit bloßem Auge oder normaler Sonnenbrille anschauen, sondern nur mit zertifizierter SoFi-Schutzfolie!',
    'Im schmalen Kernschatten des Mondes herrscht für wenige Minuten totale Sonnenfinsternis, im weiten Halbschatten rundherum nur eine partielle Sonnenfinsternis.'),
  makeQ('Ein Radfahrer fährt nachts ohne eigenes Licht mit schwarzer Jacke, trägt aber einen roten Rückstrahler („Katzenauge“). Wann sieht ihn ein Fußgänger OHNE Taschenlampe?',
    'Fast gar nicht! Ein Reflektor ist keine eigene Lichtquelle – er leuchtet nur zurück, wenn er von einer Lampe oder einem Autoscheinwerfer angestrahlt wird',
    ['Schon aus 500 Metern Entfernung, weil Katzenaugen gespeichertes Tageslicht die ganze Nacht hell abstrahlen',
     'Genauso gut wie ein eingeschaltetes Batterie-Rücklicht, weil rotes Plastik im Dunkeln selbst glüht',
     'Nur dann, wenn es draußen kälter als null Grad ist'],
    'Deshalb ersetzt ein Rückstrahler am Fahrrad niemals das aktiv leuchtende Rücklicht – beides zusammen ist Pflicht!',
    'Katzenaugen sind reine Rückstrahler (Retroreflektoren): Sie werfen nur einfallendes Scheinwerferlicht zur Quelle zurück, leuchten aber nicht von selbst.')
];

const PHY_5_4_GENS = [
  (rng, idx) => {
    const holeScenarios = [
      { change: 'Du schiebst den Transparentpapier-Schirm im Rohr der Lochkamera weiter nach HINTEN (größerer Abstand zum Loch).', effect: 'Das auf dem Kopf stehende Bild auf dem Schirm wird GRÖSSER (und etwas lichtschwächer)', w1: 'Das Bild dreht sich plötzlich wieder richtig herum nach oben', w2: 'Das Bild auf dem Schirm schrumpft auf einen winzigen Punkt', w3: 'Die Farben des Bildes verschwinden komplett' },
      { change: 'Du gehst mit der Lochkamera NÄHER an den beleuchteten Baum draußen heran.', effect: 'Das Abbild des Baumes auf dem Transparentpapier wird GRÖSSER', w1: 'Das Abbild des Baumes wird immer kleiner', w2: 'Der Baum steht auf dem Schirm plötzlich aufrecht statt auf dem Kopf', w3: 'Durch Annähern fällt gar kein Licht mehr durch das Loch' },
      { change: 'Auf der linken Seite der Kerze weht die Flamme nach LINKS. Wohin zeigt die Flammenspitze auf dem Schirm der Lochkamera?', effect: 'Nach RECHTS (und nach unten), weil das Lochkamera-Bild sowohl kopfstehend als auch seitenverkehrt ist!', w1: 'Weiterhin nach links oben wie beim direkten Anschauen', w2: 'Nach oben, aber ohne jede seitliche Neigung', w3: 'Bewegungen einer Flamme sind in einer Lochkamera unsichtbar' },
      { change: 'Du stichst in die Vorderwand der Lochkamera NEBEN das erste kleine Nadelloch noch ein ZWEITES kleines Nadelloch.', effect: 'Auf dem Schirm erscheinen ZWEI leicht versetzte, auf dem Kopf stehende Bilder der Kerze nebeneinander!', w1: 'Beide Löcher löschen sich gegenseitig aus, der Schirm wird schwarz', w2: 'Das zweite Loch dreht das erste Bild wieder richtig herum aufrecht', w3: 'Es bleibt nur ein einziges Bild, das halb so groß wird' }
    ];
    const h = holeScenarios[idx % holeScenarios.length];
    return makeQ(`Lochkamera-Experiment (${idx}): ${h.change} Was beobachtest du?`, h.effect, [h.w1, h.w2, h.w3], 'Verfolge die geraden Lichtstrahlen von den Rändern des Gegenstands durch das Loch bis zum Schirm!', h.effect);
  },
  (rng, idx) => {
    const skyCases = [
      { q: 'Reihenfolge im All: Sonne — Erde — Mond (genau auf einer geraden Linie). Welche Mondphase ist gerade und welche Finsternis tritt ein?', a: 'Vollmond – der Mond taucht in den Schatten der Erde ein: Es findet eine MONDFINSTERNIS statt!', w1: 'Neumond – der Mond verdeckt die Sonne: Es findet eine Sonnenfinsternis statt', w2: 'Zunehmender Halbmond ohne jede Finsternis', w3: 'Die Erde steht im Schatten des Mars' },
      { q: 'Reihenfolge im All: Sonne — Mond — Erde (genau auf einer geraden Linie). Welche Mondphase ist gerade und was erlebt man im Kernschatten auf der Erde?', a: 'Neumond – der Mond verdeckt von der Erde aus die Sonnenscheibe: Es findet eine SONNENFINSTERNIS statt!', w1: 'Vollmond – die Erde wirft ihren Schatten auf den Mond (Mondfinsternis)', w2: 'Abnehmende Mondsichel mitten um Mitternacht', w3: 'Auf der gesamten Tagseite der Erde wird es für drei Tage Nacht' },
      { q: 'Wir blicken von der Erde genau seitlich (im 90°-Winkel zur Sonnenrichtung) auf den Mond. Wie sieht der Mond für uns am Himmel aus?', a: 'Als Halbmond (genau die der Sonne zugewandte Hälfte der für uns sichtbaren Seite ist hell, die andere dunkel)', w1: 'Als kreisrunder heller Vollmond', w2: 'Als völlig unsichtbarer Neumond direkt vor der Sonne', w3: 'Als schmaler dunkler Ring mit hellem Loch in der Mitte' },
      { q: 'Welcher Gegenstand lässt fast alles Licht ungehindert durch (transparent), welcher streut es milchig (durchscheinend) und welcher wirft vollen Schatten?', a: 'Klares Fensterglas = durchsichtig • Butterbrot-/Transparentpapier = durchscheinend • Holzbrett = lichtundurchlässig', w1: 'Holzbrett = durchsichtig • Fensterglas = lichtundurchlässig • Alufolie = durchscheinend', w2: 'Alle festen Stoffe sind grundsätzlich komplett lichtundurchlässig', w3: 'Nur Flüssigkeiten lassen Licht hindurch, Glas wirft schwarzen Kernschatten' }
    ];
    const sc = skyCases[idx % skyCases.length];
    return makeQ(`Licht, Schatten & Finsternisse (${idx}): ${sc.q}`, sc.a, [sc.w1, sc.w2, sc.w3], 'Zeichne im Kopf die gerade Verbindungslinie von der Sonne über das Hindernis bis zum Schirm!', sc.a);
  }
];

/* ============================================================================
   NAWI / PHYSIK KLASSE 6 (phy_6_1 bis phy_6_4)
   ============================================================================ */

// ---------------- WELT 6.1: ELEKTRISCHE STROMKREISE ----------------
const PHY_6_1_STATICS = [
  makeQ('Welche normgerechten Schaltzeichen stehen im elektrischen Schaltplan für 1. Batterie/Spannungsquelle, 2. Glühlampe und 3. offenen Schalter?',
    '1. Langer dünner (+) und kurzer dicker (−) Querstrich • 2. Kreis mit Kreuz darin (⊗) • 3. Leitungsunterbrechung mit schräg abgeklappter Brücke',
    ['1. Kreis mit Buchstabe B • 2. Dreieck mit Flamme • 3. Durchgezogene dicke Wellenlinie',
     '1. Zwei gleich lange Kreise • 2. Rechteckiger Kasten ohne Inhalt • 3. Geschlossener Vollkreis',
     'Im Schaltplan zeichnet man Batterien und Lampen immer fotorealistisch mit Buntstiften ab'],
    'Schaltpläne werden mit Lineal, rechtwinkligen Leitungen und international einheitlichen Symbolen gezeichnet!',
    'Langer Strich = Pluspol, kurzer dicker Strich = Minuspol; Kreis mit Kreuz = Glühlampe; schräger Hebel = geöffneter Schalter.'),
  makeQ('In einem langen Hausflur kann man das Deckenlicht an der Haustür einschalten und oben an der Treppe wieder ausschalten (und umgekehrt). Welche Schaltung steckt dahinter?',
    'Eine Wechselschaltung mit zwei Wechselschaltern (je drei Kontakte und zwei Verbindungsleitungen dazwischen)',
    ['Eine einfache UND-Schaltung aus zwei Tastern in Reihe (man muss immer beide gleichzeitig gedrückt halten)',
     'Eine reine ODER-Schaltung zweier normaler Ein-Aus-Schalter (ist einer an, lässt sich das Licht am anderen nicht ausschalten!)',
     'Ein absichtlicher Kurzschluss über die Sicherung im Keller'],
    'Teste im Kopf die ODER-Schaltung: Wenn Schalter 1 dauerhaft „ein“ bleibt, kann Schalter 2 das Licht gar nicht mehr löschen – erst Wechselschalter lösen das!',
    'Zwei Wechselschalter schalten jeweils zwischen zwei Korrespondierenden-Leitungen hin und her, sodass jeder Schalter den Zustand jederzeit umschalten kann.'),
  makeQ('Zwei baugleiche Lämpchen werden einmal in REIHENSCHALTUNG und einmal in PARALLELSCHALTUNG an je eine gleiche 4,5-V-Batterie angeschlossen. Wo leuchten sie heller?',
    'In der Parallelschaltung! Dort bekommt jedes Lämpchen die volle Batteriespannung (4,5 V); in Reihe teilen sie sich die Spannung und glimmen schwächer',
    ['In der Reihenschaltung leuchten beide Lämpchen doppelt so hell wie eine einzelne Lampe an der Batterie',
     'In beiden Schaltungen leuchten die Lämpchen exakt gleich hell und die Batterie hält exakt gleich lang',
     'In der Parallelschaltung leuchtet immer nur das erste Lämpchen und das zweite bleibt dunkel'],
    'Dafür wird die Batterie in der hell leuchtenden Parallelschaltung allerdings auch doppelt so schnell leer!',
    'Parallelschaltung: volle Spannung an jedem Zweig (hell, unabhängig schaltbar). Reihenschaltung: Spannung teilt sich auf, fällt eine Lampe aus, gehen alle aus.'),
  makeQ('Welche vier wichtigen „Wirkungen des elektrischen Stroms“ nutzt man in Technik und Alltag?',
    'Wärmewirkung (Toaster/Föhn), Lichtwirkung (LED/Leuchtstoff), magnetische Wirkung (Elektromagnet/Motor) und chemische Wirkung (Akku laden/Galvanik)',
    ['Nur Wärmewirkung – Strom kann weder Magnetfelder erzeugen noch chemische Stoffe zerlegen',
     'Schwerkraftwirkung (Kabel werden schwerer), Kältewirkung (Drähte gefrieren) und Duftwirkung',
     'Elektrischer Strom hat ausschließlich im Blitz am Himmel eine sichtbare Wirkung'],
    'Denke an Bügeleisen (Wärme), LED (Licht), Türklingel/Schrottkran (Magnetismus) und das Aufladen deines Handy-Akkus (Chemie)!',
    'Da wir elektrischen Strom selbst nicht sehen, erkennen und nutzen wir ihn über seine Wärme-, Licht-, Magnet- und chemische Wirkung.'),
  makeQ('Wie baut man aus einem Eisennagel, isoliertem Kupferdraht und einer Batterie einen schaltbaren „Elektromagneten“ – und was ist sein Vorteil gegenüber einem Dauermagneten?',
    'Man wickelt den Draht als Spule eng um den Eisennagel; Vorteil: Der Magnetismus lässt sich mit dem Strom ein-/ausschalten und umpolen!',
    ['Man klebt ein kurzes gerades Drahtstück an die Nagelspitze; er bleibt danach ohne Batterie für immer magnetisch',
     'Man wickelt blanken Draht ohne Isolierung um einen Bleistift aus Holz; er zieht dann auch Plastik und Glas an',
     'Elektromagnete sind grundsätzlich viel schwächer als kleine Kühlschrankmagnete und nicht abschaltbar'],
    'Denke an den großen Elektromagneten am Kran auf dem Schrottplatz: Einschalten = Stahlschrott anheben, Ausschalten = fallen lassen!',
    'Jeder stromdurchflossene Leiter erzeugt ein Magnetfeld; eine Spule mit Eisenkern bündelt es zu einem starken, schaltbaren Elektromagneten.'),
  makeQ('Warum schmilzt der extrem dünne Draht in einer Schmelzsicherung (bzw. löst der Sicherungsautomat magnetisch/thermisch aus), wenn zu viele Heizgeräte an einer Steckdosenleiste laufen?',
    'In der Parallelschaltung der Steckdosenleiste addieren sich die Ströme – wird der Gesamtstrom im Zuleitungskabel zu groß, schützt die Sicherung vor Kabelbrand!',
    ['Durch mehrere eingesteckte Geräte sinkt die Stromstärke in der Wandleitung auf null ab',
     'Die Sicherung schaltet nur dann ab, wenn ein einziges kleines LED-Nachtlicht zu wenig Strom verbraucht',
     'Mehrfachsteckdosen vermehren die Energie, sodass gar kein Strom mehr aus der Wand kommt'],
    'Wasserkocher + Heizlüfter + Waffeleisen an EINER Leiste überlasten die Zuleitung durch Wärmewirkung des hohen Gesamtstroms!',
    'Parallele Verbraucher erhöhen den Gesamtstrom; die Sicherung ist die gezielte Schutzeinrichtung, die den Kreis vor Überhitzung der Wandkabel trennt.')
];

const PHY_6_1_GENS = [
  (rng, idx) => {
    const logicCases = [
      { desc: 'Kühlschranklicht? Nein – Sicherheitspresse in der Fabrik: Der Motor darf NUR anlaufen, wenn linker Taster S₁ UND rechter Taster S₂ gleichzeitig gedrückt sind.', circuit: 'UND-Schaltung (beide Taster S₁ und S₂ hintereinander in Reihe geschaltet)', w1: 'ODER-Schaltung (beide Taster parallel nebeneinander geschaltet)', w2: 'Einzelner Dauer-Ein-Schalter direkt an der Steckdose', w3: 'Reine Parallelschaltung zweier Lampen ohne jeden Schalter' },
      { desc: 'Hausklingel mit zwei Eingängen: Die Glocke soll läuten, wenn jemand am Gartentor (Taster S₁) ODER direkt an der Wohnungstür (Taster S₂) klingelt.', circuit: 'ODER-Schaltung (beide Klingeltaster S₁ und S₂ parallel zueinander geschaltet)', w1: 'UND-Schaltung (beide Taster in Reihe – zwei Besucher müssten gleichzeitig drücken!)', w2: 'Reihenschaltung von drei Glühlampen ohne Taster', w3: 'Offener Stromkreis mit durchgebrannter Schmelzsicherung' },
      { desc: 'Innenbeleuchtung im Auto mit zwei Vordertüren: Die Deckenlampe soll angehen, sobald die Fahrertür ODER die Beifahrertür geöffnet wird.', circuit: 'ODER-Schaltung der beiden Türkontaktschalter (parallel geschaltet)', w1: 'UND-Schaltung in Reihe (Licht ginge nur an, wenn beide Türen gleichzeitig offen stehen!)', w2: 'Kurzschlussschaltung direkt über der Autobatterie', w3: 'Ein Stromkreis komplett ohne Spannungsquelle' },
      { desc: 'Waschmaschinen-Start: Die Trommel darf sich nur drehen, wenn der Startknopf gedrückt ist UND der Türverschlusskontakt geschlossen meldet.', circuit: 'UND-Schaltung (Startschalter und Türsicherungskontakt liegen in Reihe)', w1: 'ODER-Schaltung (die Trommel liefe schon allein durch Schließen der Tür ohne Startknopf!)', w2: 'Parallelschaltung ohne Sicherungskontakt', w3: 'Unterbrochener Stromkreis mit Plastikisolator' },
      { desc: 'Lichterkette aus 10 altmodischen Glühlämpchen in EINEM unverzweigten Ring: Lämpchen Nr. 4 brennt durch. Was passiert mit den anderen 9 Lämpchen?', circuit: 'Reihenschaltung: Der einzige Stromweg ist unterbrochen – alle 10 Lämpchen erlöschen!', w1: 'Parallelschaltung: Die anderen 9 Lämpchen leuchten doppelt so hell weiter', w2: 'Nur die Lämpchen Nr. 5 bis 10 gehen aus, Nr. 1 bis 3 leuchten weiter', w3: 'Die Batterie schließt die Lücke durch Funkenflug von selbst' },
      { desc: 'Beleuchtung im Wohnzimmer: Stehlampe, Deckenlicht und Fernseher hängen am 230-V-Hausnetz. Du schaltest die Stehlampe aus. Was machen Deckenlicht und Fernseher?', circuit: 'Parallelschaltung im Hausnetz: Deckenlicht und Fernseher laufen völlig ungestört weiter!', w1: 'Reihenschaltung: Das gesamte Haus wird beim Ausschalten der Stehlampe sofort dunkel', w2: 'Der Fernseher bekommt plötzlich 460 Volt und brennt durch', w3: 'Die Sicherung im Keller springt bei jedem normalen Ausschalten heraus' }
    ];
    const lc = logicCases[idx % logicCases.length];
    return makeQ(`Schaltungs-Analyse (${idx}): ${lc.desc}`, lc.circuit, [lc.w1, lc.w2, lc.w3], 'Prüfe: Müssen BEIDE Bedingungen zugleich erfüllt sein (Reihe = UND) oder reicht EINE von beiden (Parallel = ODER)?', lc.circuit);
  },
  (rng, idx) => {
    const effects = [
      { dev: 'ein elektrisches Bügeleisen oder ein Haartrockner (Heizspirale)', eff: 'Wärmewirkung des elektrischen Stroms', w1: 'Rein chemische Wirkung wie beim Vergolden', w2: 'Ausschließliche Lichtwirkung ohne jede Erwärmung', w3: 'Reine Gravitationswirkung' },
      { dev: 'der Hubmagnet eines Schrottplatzkrans oder das Relais in einer Klingel', eff: 'Magnetische Wirkung des elektrischen Stroms', w1: 'Chemische Elektrolyse-Wirkung', w2: 'Reine Lichtwirkung in Edelgasen', w3: 'Ausschließliche Kühlwirkung' },
      { dev: 'das Wiederaufladen eines Smartphone-Akkus oder das Verchromen von Metallteilen im Bad', eff: 'Chemische Wirkung des elektrischen Stroms', w1: 'Reine Lichtwirkung einer Glühwendel', w2: 'Mechanische Hebelwirkung ohne Elektronen', w3: 'Akustische Echo-Wirkung' },
      { dev: 'eine moderne weiße LED-Leuchte oder Leuchtröhre', eff: 'Lichtwirkung des elektrischen Stroms (mit minimaler Abwärme)', w1: 'Gewollte Heizwirkung zum Wasserkochen', w2: 'Chemische Zersetzung von Kupferkabeln', w3: 'Magnetische Anziehung von Holz' }
    ];
    const ef = effects[idx % effects.length];
    return makeQ(`Stromwirkungen zuordnen (${idx}): Welche Hauptwirkung des elektrischen Stroms nutzt „${ef.dev}“ gezielt aus?`, ef.eff, [ef.w1, ef.w2, ef.w3], 'Unterscheide zwischen Wärme-, Licht-, magnetischer und chemischer Stromwirkung!', `Genutzte Hauptwirkung: ${ef.eff}.`);
  }
];

// ---------------- WELT 6.2: AKUSTIK – SCHALL & HÖREN ----------------
const PHY_6_2_STATICS = [
  makeQ('Welche physikalische Größe gibt an, wie viele vollständige Schwingungen eine Schallquelle in EINER Sekunde ausführt – und wie heißt ihre Einheit?',
    'Die Frequenz f in der Einheit Hertz (1 Hz = 1 Schwingung pro Sekunde)',
    ['Die Amplitude A in der Einheit Dezibel (dB = Abstand pro Minute)',
     'Die Schallgeschwindigkeit c in der Einheit Kilogramm (kg)',
     'Die Wellenhöhe h in der Einheit Grad Celsius (°C)'],
    'Der Kammerton a\' einer Stimmgabel hat z. B. f = 440 Hz – ihre Zinken schwingen also 440-mal pro Sekunde hin und her!',
    'Frequenz f = Anzahl der Schwingungen pro Sekunde, gemessen in Hertz (Hz), benannt nach Heinrich Hertz.'),
  makeQ('In welchem Frequenzbereich (Hörbereich) kann ein junges, gesundes menschliches Ohr Töne wahrnehmen – und wie heißen Töne darunter bzw. darüber?',
    'Hörschall: ca. 16 Hz bis 20.000 Hz (20 kHz) • darunter: Infraschall (z. B. Elefanten) • darüber: Ultraschall (z. B. Fledermäuse, Hunde, Delfine)',
    ['Hörschall: 0 Hz bis 100 Hz • darüber heißt jeder Ton ab 101 Hz bereits Ultraschall',
     'Menschen hören alle Frequenzen bis 10 Millionen Hertz besser als Fledermäuse und Hunde',
     'Infraschall nennt man besonders laute Töne, Ultraschall besonders leise Flüstertöne'],
    'Deshalb hört dein Hund eine Hochfrequenz-Hundepfeife (z. B. 25.000 Hz), während sie für Menschen fast lautlos klingt!',
    'Unter 16 Hz liegt Infraschall, zwischen ca. 16 Hz und 20.000 Hz unser Hörbereich, oberhalb von 20.000 Hz Ultraschall.'),
  makeQ('Vergleiche die Schallgeschwindigkeit in trockener Luft (~340 m/s), in Wasser (~1.480 m/s) und in einer Stahlschiene (~5.100 m/s). Warum ist Schall in Stahl am schnellsten?',
    'Im Festkörper sitzen die Teilchen viel dichter und fester gekoppelt beieinander und geben den Anstoß blitzschnell an den Nachbarn weiter',
    ['Weil Luft viel schwerer und dichter ist als massiver Stahl und die Schallwellen einfriert',
     'In Wahrheit ist Schall in Luft am schnellsten und im Vakuum des Weltraums sogar unendlich schnell',
     'Weil Stahlschienen immer unter elektrischem Strom stehen, der den Ton als Lichtblitz transportiert'],
    'Stell dir eine eng stehende Domino-Reihe (Festkörper) im Vergleich zu weit auseinanderlaufenden Boten (Gas) vor!',
    'Je enger und elastisch steifer die Teilchen gekoppelt sind, desto schneller wandert die mechanische Druckwelle: Festkörper > Flüssigkeit > Gas (Vakuum = 0!).'),
  makeQ('Auf dem Bildschirm eines Oszilloskops (oder einer Mikrofon-App) siehst du zwei Tonkurven: Kurve B hat engere Wellenberge (mehr Wellen pro Kästchen) und höhere Ausschläge als Kurve A. Wie klingt Ton B?',
    'Ton B klingt HÖHER (größere Frequenz) und gleichzeitig LAUTER (größere Amplitude) als Ton A',
    ['Ton B klingt TIEFER und LEISER als Ton A',
     'Ton B klingt TIEFER, aber LAUTER als Ton A',
     'Ton B klingt exakt genauso hoch wie Ton A, wandert aber langsamer durch das Zimmer'],
    'Engere Wellen auf der Zeitachse = öfter pro Sekunde = höhere Frequenz; höherer Berg nach oben/unten = größere Amplitude = lauter!',
    'Frequenz (Dichte der Schwingungen pro Zeit) bestimmt die Tonhöhe; Amplitude (Höhe der Auslenkung) bestimmt die Lautstärke.'),
  makeQ('Wie orientieren sich Fledermäuse im stockdunklen Wald und wie misst ein Forschungsschiff die Meerestiefe unterm Kiel („Echolot“)?',
    'Sie senden kurze Ultraschall-Rufe aus, messen die Laufzeit bis zum zurückgeworfenen Echo und berechnen daraus Entfernung und Lage',
    ['Sie leuchten die Umgebung mit unsichtbaren Röntgenstrahlen aus ihren Augen ab',
     'Forschungsschiffe lassen immer ein fünf Kilometer langes Holzlineal bis auf den Meeresboden hinab',
     'Sie horchen nur passiv auf das Rauschen der Wolken, ohne selbst Schallwellen auszusenden'],
    'Achtung beim Rechnen mit dem Echolot: Der Schall muss zum Hindernis HIN und wieder ZURÜCK laufen (doppelter Weg)!',
    'Echoortung (Sonar) nutzt die bekannte Schallgeschwindigkeit: Aus der halben Echo-Laufzeit mal Schallgeschwindigkeit folgt exakt der Abstand.'),
  makeQ('In welcher Einheit gibt man den Schalldruckpegel (Geräuschbelastung) an – und ab welchem Bereich drohen bei Dauerbelastung Gehörschäden?',
    'In Dezibel dB(A) – ab ca. 85 dB Dauerlärm ist Gehörschutz nötig, ab ca. 120–130 dB liegt die akute Schmerz- und Schädigungsschwelle!',
    ['In Hertz (Hz) – alles über 50 Hz zerstört das Trommelfell innerhalb einer Sekunde',
     'In Grad Kelvin (K) – erst ab 500 dB wird ein Geräusch für Menschen überhaupt hörbar',
     'In Wattstunden – leises Blätterrauschen hat 200 dB und ein Düsenjet nur 10 dB'],
    ' Richtwerte: Flüstern ~30 dB, Gespräch ~60 dB, starker Straßenverkehr/Rasenmäher ~85–90 dB, Presslufthammer/Konzertbox nah ~110–120 dB!',
    'Dauerlärm ab 85 dB(A) sowie kurze extreme Knalle schädigen die feinen Haarsinneszellen der Hörschnecke unwiderruflich.'),
  makeQ('Welche baulichen Maßnahmen schützen Anwohner an Autobahnen oder Schüler in einer lauten Mensa wirksam vor Lärm (Schalldämmung & Schalldämpfung)?',
    'Lärmschutzwände/Mehrfachfenster reflektieren bzw. sperren Schall außen aus; weiche poröse Akustikdecken und Vorhänge schlucken den Nachhall im Raum',
    ['Glatte gekachelte Wände ohne Vorhänge in der Mensa machen jeden Raum flüsterleise',
     'Offene Metallgitterzäune an der Autobahn halten sämtliche Schallwellen zu hundert Prozent auf',
     'Wenn man Wände weiß statt grau streicht, halbiert sich die Lautstärke im Klassenzimmer'],
    'Harte glatte Kacheln werfen Schall vielfach hin und her (starker Hall) – weiche, offenporige Stoffe wandeln Schallschwingungen in winzige Wärme um!',
    'Massiver Lärmschutz reflektiert/dämmt Schall von außen; poröse Schallabsorber (Schaumstoff, Teppich, Akustikplatten, Bäume/Wälle) schlucken Hall.'),
  makeQ('Wie verändert man an einer Gitarrensaite die Tonhöhe nach OBEN (höherer Ton)?',
    'Saite stärker spannen, durch Greifen auf dem Griffbrett verkürzen oder eine dünnere, leichtere Saite anschlagen',
    ['Saite lockerer drehen, länger machen und eine möglichst dicke, schwere Basssaite wählen',
     'Genau dieselbe offene Saite einfach nur viel kräftiger mit dem Daumen anreißen (macht sie lauter, nicht höher!)',
     'Den hohlen Holzkörper der Gitarre zukleben, damit die Saite langsamer schwingt'],
    'Denke an die sechs Saiten der Gitarre: kurz, dünn und straff gespannt schwingt viel schneller!',
    'Je kürzer, dünner und straffer gespannt eine Saite ist, desto höher ist ihre Schwingungsfrequenz und damit der erzeugte Ton.')
];

const PHY_6_2_GENS = [
  (rng, idx) => {
    const mode = idx % 3;
    if (mode === 0) {
      const swings = pick(rng, [200, 300, 440, 500, 600, 800, 1000, 1200]);
      const sec = pick(rng, [2, 4, 5, 10]);
      const total = swings * sec;
      return makeQ(
        `Frequenz berechnen (${idx}): Eine Stimmgabel führt in t = ${sec} Sekunden insgesamt ${total.toLocaleString('de-DE')} vollständige Schwingungen aus. Wie groß ist ihre Frequenz f?`,
        `${swings} Hz`,
        [`${total.toLocaleString('de-DE')} Hz`, `${swings * sec * 2} Hz`, `${fmtDE(swings / 10)} Hz`],
        `Frequenz = Schwingungen pro 1 Sekunde → teile ${total.toLocaleString('de-DE')} durch ${sec} s!`,
        `f = ${total.toLocaleString('de-DE')} / ${sec} s = ${swings} 1/s = ${swings} Hz.`
      );
    }
    if (mode === 1) {
      const dist = pick(rng, [170, 340, 510, 680, 850, 1020]);
      const echoTime = (2 * dist) / 340;
      return makeQ(
        `Echo vor einer Felswand (${idx}): Du stehst ${dist} m vor einer steilen Bergwand und rufst laut (Schall in Luft: c = 340 m/s). Nach welcher Zeit t hörst du dein Echo?`,
        `Nach ${fmtDE(echoTime)} s`,
        [`Nach ${fmtDE(echoTime / 2)} s (nur Hinweg gerechnet!)`, `Nach ${fmtDE(echoTime * 2)} s`, `Sofort nach 0,001 s`],
        `Achtung Echo-Falle: Der Ruf muss ${dist} m zur Wand HIN und ${dist} m wieder ZURÜCK (Gesamtweg = ${2 * dist} m)!`,
        `Gesamtweg s = 2 · ${dist} m = ${2 * dist} m → Laufzeit t = ${2 * dist} m / 340 m/s = ${fmtDE(echoTime)} s.`
      );
    }
    const waterTime = pick(rng, [0.4, 0.6, 1.0, 1.2, 2.0]);
    const depth = Math.round((1500 * waterTime) / 2);
    return makeQ(
      `Echolot auf See (${idx}): Ein Schiff sendet ein Ultraschallsignal senkrecht nach unten (Schall im Meerwasser: ca. 1.500 m/s). Das Echo vom Meeresboden trifft nach ${fmtDE(waterTime)} s wieder ein. Wie tief ist das Meer dort?`,
      `${depth} m tief`,
      [`${depth * 2} m tief (Hin- und Rückweg nicht halbiert!)`, `${Math.round(depth / 2)} m tief`, `${Math.round(340 * waterTime / 2)} m tief`],
      `In ${fmtDE(waterTime)} s legt der Schall im Wasser ${1500 * waterTime} m für Hin- UND Rückweg zurück – die Tiefe ist die Hälfte davon!`,
      `Gesamtstrecke = 1.500 m/s · ${fmtDE(waterTime)} s = ${1500 * waterTime} m → Meerestiefe = ${1500 * waterTime} m : 2 = ${depth} m.`
    );
  },
  (rng, idx) => {
    const hearing = [
      { f: '8 Hz (tiefe Gebäudeschwingung)', cat: 'Infraschall – für Menschen unhörbar tief (unter 16 Hz)', w1: 'Hörschall im mittleren Sprachbereich', w2: 'Ultraschall oberhalb der Hörgrenze', w3: 'Sichtbares rotes Laserlicht' },
      { f: '440 Hz (Kammerton einer Geige oder Stimmgabel)', cat: 'Hörschall – klar hörbarer Musikton für das menschliche Ohr', w1: 'Infraschall unterhalb der Hörschwelle', w2: 'Ultraschall nur für Fledermäuse', w3: 'Gefährliche Röntgenstrahlung' },
      { f: '2.500 Hz (heller Pfeifton)', cat: 'Hörschall – hoher, für Menschen sehr gut hörbarer Ton', w1: 'Infraschall für Elefanten über viele Kilometer', w2: 'Ultraschall oberhalb von 20.000 Hz', w3: 'Völlige Stille ohne Luftschwingung' },
      { f: '45.000 Hz = 45 kHz (Echoortungsruf einer Fledermaus)', cat: 'Ultraschall – für Menschen unhörbar hoch (über 20.000 Hz)', w1: 'Infraschall unterhalb von 16 Hz', w2: 'Tiefer Bass-Ton im Hörbereich', w3: 'Elektromagnetische Radiowelle' }
    ];
    const h = hearing[idx % hearing.length];
    return makeQ(`Frequenzbereiche einordnen (${idx}): Eine Schwingung hat die Frequenz f = ${h.f}. Wie ordnest du sie ein?`, h.cat, [h.w1, h.w2, h.w3], 'Menschlicher Hörbereich: ca. 16 Hz bis 20.000 Hz (darunter Infraschall, darüber Ultraschall)!', h.cat);
  }
];

// ---------------- WELT 6.3: BEWEGUNG ZU WASSER, LAND & LUFT ----------------
const PHY_6_3_STATICS = [
  makeQ('Welche zwei Größen musst du beim Sportfest messen, um die Durchschnittsgeschwindigkeit v einer Läuferin zu berechnen?',
    'Die zurückgelegte Wegstrecke s (z. B. in Metern) und die dafür benötigte Zeit t (z. B. in Sekunden): v = s / t',
    ['Nur ihre Körpermasse m auf der Waage und ihre Schuhgröße in Zentimetern',
     'Ausschließlich die Pulsschläge pro Minute ohne Messung der Laufstrecke',
     'Nur die Lufttemperatur und die Windrichtung auf dem Sportplatz'],
    'Die Einheit „Meter pro Sekunde (m/s)“ oder „Kilometer pro Stunde (km/h)“ verrät schon die Rechnung: Weg geteilt durch Zeit!',
    'Die Geschwindigkeit gibt an, welchen Weg ein Körper pro Zeiteinheit zurücklegt: v = s / t.'),
  makeQ('Wie schnell ist ein Läufer mit v = 10 m/s in Kilometern pro Stunde (km/h) ausgedrückt – und mit welcher Zahl rechnet man um?',
    '36 km/h (von m/s nach km/h multipliziert man mit 3,6, denn 1 Stunde hat 3.600 Sekunden und 1 km hat 1.000 Meter!)',
    ['100 km/h (man hängt beim Umrechnen einfach immer eine Null an)',
     '60 km/h (man multipliziert mit 60 Minuten)',
     '2,8 km/h (Meter pro Sekunde ist immer größer als der Zahlenwert in km/h)'],
    '10 Meter in 1 Sekunde → 36.000 Meter (= 36 km) in 3.600 Sekunden (= 1 Stunde)!',
    'Umrechnungsfaktor 3,6: v (in km/h) = v (in m/s) · 3,6; umgekehrt von km/h nach m/s teilt man durch 3,6.'),
  makeQ('Welche Körperform verbindet einen Wanderfalken im Sturzflug, einen Hai, einen Pinguin unter Wasser und einen ICE-Hochgeschwindigkeitszug?',
    'Die „Stromlinienform“ (vorne abgerundet, hinten lang spitz zulaufend), die bremsende Wirbel und den Strömungswiderstand minimiert',
    ['Eine breite, flache Kastenform, die möglichst viel Luft und Wasser vor sich herschiebt',
     'Eine raue, gezackte Würfelform, damit hinter dem Körper kräftige Bremswirbel entstehen',
     'Alle vier bewegen sich im luft- und wasserleeren Vakuum ohne jeden Widerstand'],
    'Vorbild aus der Natur („Bionik“): Tropfen- und Fischformen lassen Luft und Wasser fast wirbelfrei abgleiten!',
    'Die Stromlinienform verhindert große Sogwirbel hinter dem Körper und spart bei hoher Geschwindigkeit enorm viel Antriebsenergie.'),
  makeQ('Warum steigt ein Heißluftballon in den Himmel auf, obwohl seine Hülle unten eine große Öffnung für den Gasbrenner hat?',
    'Die erhitzte Luft im Ballon dehnt sich aus, ein Teil strömt unten hinaus – die restliche warme Innenluft hat eine kleinere Dichte als die kühlere Außenluft (Auftrieb!)',
    ['Die Brennerflamme stößt den Ballon wie eine Feuerwerksrakete durch heißen Abgasstrahl vom Boden hoch',
     'Der Brenner verwandelt Luft chemisch in leichtes Heliumgas und verschließt den Ballon luftdicht',
     'Warme Luft wird schwerer als kalte Luft und drückt die Erdoberfläche unter dem Korb nach unten'],
    'Genau wie Holz im dichteren Wasser aufsteigt, steigt ein Ballon voll „dünnerer“ warmer Luft im dichteren kalten Luftmeer auf!',
    'Auftrieb gibt es nicht nur im Wasser, sondern auch in der Lufthülle: Geringere Dichte im Ballon als draußen lässt ihn steigen.'),
  makeQ('Wie reguliert ein Knochenfisch (z. B. Karpfen oder Barsch) seine Schwebehöhe im Wasser, ohne ununterbrochen mit den Flossen paddeln zu müssen?',
    'Mit seiner gasgefüllten „Schwimmblase“ im Körper verändert er sein Volumen und passt seine mittlere Dichte exakt ans Wasser an – ähnlich wie Tauchzellen im U-Boot!',
    ['Er verschluckt zum Auftauchen Kieselsteine vom Grund und spuckt sie zum Absinken wieder aus',
     'Er erhitzt seinen Körper auf 80 °C, um wie ein kleiner Heißluftballon im Teich zu steigen',
     'Fische können im Wasser überhaupt nicht schweben und sinken sofort zu Boden, wenn sie anhalten'],
    'Ein U-Boot flutet seine Ballasttanks mit Wasser zum Abtauchen (schwerer) und bläst sie mit Druckluft aus zum Auftauchen!',
    'Schwimmblase beim Fisch und Tauchzellen beim U-Boot steuern die mittlere Dichte für gezieltes Steigen, Schweben und Sinken.'),
  makeQ('Auf welchem physikalischen Prinzip beruht der Antrieb eines Tintenfischs (Kalmar), eines losgelassenen Luftballons und eines Düsentriebwerks/Raketenantriebs?',
    'Auf dem „Rückstoßprinzip“: Wasser bzw. Gas wird kräftig nach hinten ausgestoßen – als Gegenkraft wird der Körper nach vorn beschleunigt!',
    ['Alle drei ziehen sich mit unsichtbaren Magnetfeldern am Nordpol nach vorn',
     'Ein Raketentriebwerk funktioniert nur, wenn es sich hinten gegen feste Wolken oder Luft abdrücken kann',
     'Der losgelassene Luftballon fliegt in die exakt selbe Richtung, in die die Luft aus seiner Öffnung strömt'],
    'Weil eine Rakete ihren eigenen Treibstoff nach hinten ausstößt, funktioniert das Rückstoßprinzip sogar im luftleeren Weltraum!',
    'Nach dem Wechselwirkungsprinzip (Rückstoß) erzeugt das schnelle Ausstoßen von Masse nach hinten einen Vorwärtsschub in die Gegenrichtung.'),
  makeQ('Warum sind die Flügel eines Vogels und die Tragflächen eines Flugzeugs im Querschnitt oben stärker gewölbt und leicht schräg angestellt?',
    'Beim schnellen Umströmen wird die Luft nach unten abgelenkt und oben entsteht Unterdruck – zusammen ergibt das dynamischen Auftrieb nach oben!',
    ['Flugzeuge fliegen nur, weil ihre Aluminiumflügel leichter sind als die umgebende Luft',
     'Die Tragflächen saugen sich magnetisch an der Ozonschicht in zehn Kilometern Höhe fest',
     'Ein Flugzeug kann auch völlig ohne Vorwärtsbewegung der Luft um die Tragflächen in der Luft stehen bleiben'],
    'Halte bei einem Spaziergang im Wind die flache Hand leicht schräg gegen den Wind: Du spürst sofort, wie die anströmende Luft sie nach oben drückt!',
    'Im Gegensatz zum statischen Auftrieb des Ballons entsteht beim Vogel und Flugzeug „dynamischer Auftrieb“ erst durch die schnelle Luftumströmung der Tragflächen.')
];

const PHY_6_3_GENS = [
  (rng, idx) => {
    const vMs = pick(rng, [2, 4, 5, 6, 8, 10, 12, 15, 20, 25]);
    const tSec = pick(rng, [5, 10, 12, 15, 20, 30, 40]);
    const sM = vMs * tSec;
    const mode = idx % 3;

    if (mode === 0) {
      return makeQ(
        `Geschwindigkeit berechnen (${idx}): Ein Radfahrer legt auf gerader Strecke s = ${sM} m in t = ${tSec} s gleichmäßig zurück. Wie groß ist seine Geschwindigkeit v in m/s?`,
        `${vMs} m/s`,
        [`${sM * tSec} m/s`, `${fmtDE(tSec / sM, 2)} m/s`, `${vMs * 3} m/s`],
        `Teile den zurückgelegten Weg s (${sM} m) durch die benötigte Zeit t (${tSec} s)!`,
        `v = s / t = ${sM} m / ${tSec} s = ${vMs} m/s (das entspricht ${fmtDE(vMs * 3.6)} km/h).`
      );
    }
    if (mode === 1) {
      return makeQ(
        `Wegstrecke bestimmen (${idx}): Ein Zug rollt konstant mit v = ${vMs} m/s. Welchen Weg s legt er in t = ${tSec} Sekunden zurück?`,
        `${sM} m`,
        [`${fmtDE(vMs / tSec, 2)} m`, `${vMs + tSec} m`, `${sM * 2} m`],
        `Pro Sekunde schafft er ${vMs} Meter – rechne s = v · t!`,
        `s = ${vMs} m/s · ${tSec} s = ${sM} m.`
      );
    }
    return makeQ(
      `Fahrzeit berechnen (${idx}): Eine Ruderin fährt gleichmäßig mit v = ${vMs} m/s über eine Strecke von s = ${sM} m. Wie viele Sekunden benötigt sie dafür?`,
      `${tSec} s`,
      [`${sM * vMs} s`, `${tSec * 2} s`, `${Math.max(1, sM - vMs)} s`],
      `Wie oft passen ${vMs} Meter in ${sM} Meter? Rechne t = s / v!`,
      `t = s / v = ${sM} m / ${vMs} m/s = ${tSec} s.`
    );
  },
  (rng, idx) => {
    const bioTech = [
      { ex: 'Ein Fallschirmspringer öffnet seinen großen gewölbten Schirm beim Sinkflug.', effect: 'Die riesige Querschnittsfläche vergrößert den Luftwiderstand stark und bremst den Fall auf sichere Landegeschwindigkeit ab', w1: 'Der Fallschirm verringert den Luftwiderstand auf null, damit man schneller landet', w2: 'Unter dem Schirm entsteht ein Vakuum, das den Springer zurück ins Flugzeug zieht', w3: 'Der Fallschirm wirkt durch das Rückstoßprinzip wie ein Düsentriebwerk' },
      { ex: 'Ein Rennradfahrer beugt den Oberkörper tief über den Lenker und trägt eng anliegende Kleidung.', effect: 'Er verkleinert seine Stirnfläche und Wirbelbildung, sodass der bremsende Luftwiderstand deutlich sinkt', w1: 'Er vergrößert absichtlich seinen Luftwiderstand, um langsamer bergab zu rollen', w2: 'Dadurch halbiert sich die Gesamtmasse von Fahrer und Fahrrad auf der Waage', w3: 'Der Luftwiderstand hängt niemals von der Körperhaltung ab' },
      { ex: 'Ein Tintenfisch presst ruckartig einen kräftigen Wasserstrahl durch seinen Trichter nach vorn aus.', effect: 'Durch das Rückstoßprinzip schießt der Tintenfisch blitzschnell in die entgegengesetzte Richtung (nach hinten) davon!', w1: 'Er schwimmt exakt in dieselbe Richtung, in die er den Wasserstrahl spritzt', w2: 'Er sinkt dadurch schwer wie ein Stein senkrecht auf den Meeresboden', w3: 'Das ausgestoßene Wasser bewegt nur seine Schwimmblase' },
      { ex: 'Ein U-Boot bläst unter Wasser mit Druckluft das Meerwasser aus seinen großen Tauchzellen hinaus.', effect: 'Die Gesamtmasse des U-Boots nimmt bei gleichem Außenvolumen ab (kleinere mittlere Dichte) – der Auftrieb lässt es auftauchen!', w1: 'Das U-Boot wird durch die Druckluft schwerer und sinkt tiefer auf den Meeresgrund', w2: 'Das U-Boot verliert seinen gesamten Auftrieb im Salzwasser', w3: 'Druckluft dient beim U-Boot nur zum Kühlen des Periskops' }
    ];
    const b = bioTech[idx % bioTech.length];
    return makeQ(`Bewegung in Natur & Technik (${idx}): ${b.ex} Was bewirkt das physikalisch?`, b.effect, [b.w1, b.w2, b.w3], 'Achte auf Luft-/Wasserwiderstand (Stirnfläche & Form), mittlere Dichte (Auftrieb) und Rückstoß!', b.effect);
  }
];

// ---------------- WELT 6.4: ENERGIE & EINFACHE MASCHINEN ----------------
const PHY_6_4_STATICS = [
  makeQ('Welche wichtigen Energieformen begegnen uns im Alltag – und was besagt der Energieerhaltungssatz?',
    'Lage-, Bewegungs-, Spann-, Wärme-, Licht-, elektrische und chemische Energie: Energie kann nur umgewandelt und übertragen, aber weder erzeugt noch vernichtet werden!',
    ['Energie wird in jedem Motor aus dem Nichts neu erschaffen und verschwindet beim Bremsen spurlos aus dem Universum',
     'Es gibt in der Natur ausschließlich elektrische Energie – Wärme und Bewegung sind keine Energieformen',
     'In einem geschlossenen System verdoppelt sich die Gesamtenergie bei jeder Umwandlung'],
    'Wenn wir im Alltag sagen „Energie geht verloren“, meinen wir physikalisch: Sie wandelt sich in ungewollte Abwärme an die Umgebung um!',
    'Die Gesamtenergie bleibt bei allen Vorgängen konstant; Energiewandler überführen eine Energieform in eine oder mehrere andere.'),
  makeQ('Worin unterscheidet sich eine „feste Rolle“ oben an der Decke von einer „losen Rolle“, an der die Last hängt?',
    'Die feste Rolle lenkt nur die Zugrichtung bequem nach unten um (keine Kraftersparnis); die lose Rolle verteilt die Last auf 2 Seilstücke → halbe Zugkraft (bei doppeltem Seilweg)!',
    ['Schon eine einzelne feste Rolle an der Decke spart drei Viertel der Kraft UND verkürzt den Seilweg',
     'Eine lose Rolle verdoppelt die benötigte Zugkraft und spart dafür die Hälfte der Arbeit',
     'Mit einem Flaschenzug aus fester und loser Rolle spart man gleichzeitig Kraft UND mechanische Arbeit'],
    'Zähle beim Flaschenzug die tragenden Seilstücke an der losen Rolle: 2 Seile = halbe Kraft + doppelter Weg; 4 Seile = viertel Kraft + vierfacher Weg!',
    'Feste Rolle = reine Richtungsumlenkung; Kombination aus festen und losen Rollen (Flaschenzug) spart Zugkraft auf Kosten eines entsprechend längeren Seilwegs.'),
  makeQ('Warum schiebt man ein schweres Fass oder einen Rollstuhl über eine lange flache Rampe („schiefe Ebene“) ins Haus statt senkrecht die Stufen hochzuheben?',
    'Auf dem längeren Rampenweg benötigt man deutlich weniger Kraft, um dieselbe Höhe zu erreichen (Kraft mal Weg bleibt ohne Reibung gleich)',
    ['Weil das Fass auf einer schrägen Rampe plötzlich nur noch halb so viel Masse in Kilogramm besitzt',
     'Weil eine möglichst kurze, fast senkrechte Rampe die allergrößte Kraftersparnis bringt',
     'Weil man auf einer Rampe überhaupt keine Energie zum Anheben aufwenden muss'],
    'Aus demselben Grund führen Bergstraßen und Wanderwege in langen Serpentinen-Kurven statt steil geradeaus auf den Gipfel!',
    'Die schiefe Ebene ist ein klassischer Kraftwandler: Je flacher und länger die Rampe bei gleicher Höhe ist, desto kleiner ist die nötige Hangaufwärtskraft.'),
  makeQ('Auf welchen drei Wegen kann Wärme von einem warmen Haus oder Körper nach außen entweichen – und wie bremst eine Thermoskanne alle drei?',
    'Wärmeleitung, Wärmeströmung (Konvektion) und Wärmestrahlung – die Thermoskanne nutzt Vakuum im Doppelwandglas (stoppt Leitung & Strömung), Verspiegelung (reflektiert Strahlung) und Deckel!',
    ['Nur durch Lichtleitung – deshalb besteht eine Thermoskanne innen aus massivem, vollgegossenem Kupfermetall',
     'Eine Thermoskanne hat eine eingebaute kleine Heizbatterie und hält deshalb nur heißen Tee warm, aber niemals kalten Saft kühl',
     'Das Vakuum zwischen den Wänden saugt Kältestrahlen aus der Küche in den Tee hinein'],
    'Ein guter Wärmeschutz funktioniert immer in BEIDE Richtungen: Heißer Tee bleibt heiß – und kalter Eistee bleibt im Sommer stundenlang kalt!',
    'Vakuum verhindert Wärmeleitung und Luftströmung, die silberne Spiegelbeschichtung wirft Wärmestrahlung zurück und der Schraubdeckel stoppt aufsteigende Warmluft.'),
  makeQ('Wie überstehen Eisbären und Pinguine extreme Polarkälte – und wie überträgt man dieses Prinzip auf energieeffiziente Wohnhäuser?',
    'Dichtes Fell/Gefieder schließt ein ruhendes Luftpolster ein, darunter dämmt eine Fettschicht; am Haus übernehmen Dämmstoffe mit Millionen kleiner Luftporen und Dreifachfenster denselben Wärmeschutz',
    ['Eisbären haben eiskaltes Blut von −20 °C, damit sie keine Wärme an den Schnee abgeben können',
     'Massiver nackter Beton ohne Luftporen dämmt ein Haus im Winter zehnmal besser als poröse Dämmwolle',
     'Schwarze Hauswände ohne Dämmung verhindern im Winter jede Wärmeabgabe an die kalte Nachtluft'],
    'Ruhende, am Strömen gehinderte Luft in winzigen Poren (Daunen, Wolle, Schaumglas, Holzfaser, Styropor) ist einer der besten Wärmedämmstoffe überhaupt!',
    'Gute Wärmedämmung hält den Wärmestrom von warm nach kalt klein – beim Tierkörper für konstante Körpertemperatur, beim Passiv-/Niedrigenergiehaus zum Heizsparen.'),
  makeQ('Warum treten bei jeder realen Maschine (z. B. Auto, Mixer, Glühlampe, Kraftwerk) neben der gewünschten Nutzenergie auch „Verluste“ auf?',
    'Durch Reibung und elektrischen Widerstand wandelt sich stets ein Teil der zugeführten Energie in unerwünschte Abwärme an die Umgebung um',
    ['Weil Energie in Zahnrädern spurlos verschwindet und gegen den Energieerhaltungssatz verstößt',
     'Moderne Maschinen haben immer mehr Nutzenergie am Ausgang als zugeführte Energie am Eingang (über 100 %)',
     'Abwärme entsteht nur bei kaputten Geräten; ein normaler Benzinmotor bleibt im Betrieb völlig kalt'],
    'Ein Benzinmotor nutzt oft kaum ein Drittel der Kraftstoffenergie für den Vortrieb – über zwei Drittel verpuffen als heiße Abgase und Motorwärme!',
    'Je höher der Anteil der gewünschten Nutzenergie an der zugeführten Energie ist (Wirkungsgrad), desto sparsamer und klimafreundlicher arbeitet ein Energiewandler.')
];

const PHY_6_4_GENS = [
  (rng, idx) => {
    const ropes = pick(rng, [2, 4, 6]);
    const loadN = ropes * pick(rng, [60, 80, 100, 120, 150, 200]);
    const pullN = loadN / ropes;
    const liftM = pick(rng, [1, 2, 3]);
    const ropeM = liftM * ropes;
    const askForce = idx % 2 === 0;

    if (askForce) {
      return makeQ(
        `Flaschenzug berechnen (${idx}): Eine Kiste mit der Gewichtskraft F_Last = ${loadN} N hängt an einem Flaschenzug mit n = ${ropes} tragenden Seilstücken (Reibung vernachlässigt). Mit welcher Zugkraft F_Zug hältst du sie?`,
        `${pullN} N`,
        [`${loadN} N`, `${loadN * ropes} N`, `${Math.round(pullN / 2)} N`],
        `Die Last verteilt sich gleichmäßig auf alle ${ropes} tragenden Seilstücke: F_Zug = F_Last : ${ropes}!`,
        `F_Zug = ${loadN} N : ${ropes} = ${pullN} N (dafür musst du zum Heben die ${ropes}-fache Seillänge ziehen).`
      );
    }
    return makeQ(
      `Seilweg am Flaschenzug (${idx}): Mit einem Flaschenzug aus n = ${ropes} tragenden Seilstücken sparst du Kraft (nur 1/${ropes} der Lastkraft). Wie viele Meter Seil musst du herausziehen, um die Last um ${liftM} m anzuheben?`,
      `${ropeM} m Seilweg`,
      [`Nur ${liftM} m Seilweg`, `Nur ${fmtDE(liftM / ropes, 2)} m Seilweg`, `${ropeM * 2} m Seilweg`],
      `Was man an Kraft spart (Faktor ${ropes}), muss man an Seilweg zusetzen: ${ropes} · ${liftM} m!`,
      `Alle ${ropes} tragenden Seilabschnitte müssen sich um je ${liftM} m verkürzen → Seilweg s = ${ropes} · ${liftM} m = ${ropeM} m.`
    );
  },
  (rng, idx) => {
    const chains = [
      { proc: 'Ein Kind spannt einen Bogen und schießt den Pfeil waagerecht los.', chain: 'Chemische Energie (Muskeln) → Spannenergie (gebogener Bogen) → Bewegungsenergie (fliegender Pfeil)', w1: 'Lichtenergie → Elektrische Energie → Lageenergie im Köcher', w2: 'Schallenergie → Kernenergie → Spannenergie im Ziel', w3: 'Wärmeenergie der Luft → Chemische Energie im Holzpfeil' },
      { proc: 'Wasser stürzt aus einem hochgelegenen Stausee durch Fallrohre auf Turbine und Generator eines Wasserkraftwerks.', chain: 'Lageenergie (Stausee oben) → Bewegungsenergie (strömendes Wasser & Turbine) → Elektrische Energie (Generator)', w1: 'Elektrische Energie → Chemische Energie → Lageenergie im Tal', w2: 'Lichtenergie → Spannenergie der Staumauer → Schallenergie', w3: 'Wärmeenergie des kalten Wassers → Magnetische Ruheenergie' },
      { proc: 'Eine Murmel rollt vom höchsten Punkt einer Achterbahn-Schiene hinab ins Tal und bremst unten im Sandbett bis zum Stillstand.', chain: 'Lageenergie (oben) → Bewegungsenergie (im Tal) → Wärmeenergie durch Reibung im Sand', w1: 'Wärmeenergie im Sand → Bewegungsenergie → doppelte Lageenergie', w2: 'Elektrische Energie → Lichtenergie → verschwundene Energie (0)', w3: 'Spannenergie der Glasmurmel → Chemische Energie der Luft' },
      { proc: 'Ein Aufzieh-Spielzeugauto mit Spiralfeder wird aufgezogen und fährt danach über den Teppich.', chain: 'Muskelarbeit → Spannenergie der aufgewickelten Feder → Bewegungsenergie des Autos → Reibungswärme', w1: 'Batteriestrom → Laserlicht → Lageenergie auf dem flachen Teppich', w2: 'Schallenergie beim Klicken → elektrische Hochspannung', w3: 'Wärme des Teppichs → Spannenergie in der Feder' }
    ];
    const c = chains[idx % chains.length];
    return makeQ(`Energieumwandlungskette (${idx}): ${c.proc} Welche Kette beschreibt den Vorgang richtig?`, c.chain, [c.w1, c.w2, c.w3], 'Verfolge Schritt für Schritt: Start-Energieform → Zwischenform → Endform (+ Reibungswärme)!', c.chain);
  }
];

/* ============================================================================
   PHYSIK KLASSE 8 (phy_8_1 bis phy_8_4)
   ============================================================================ */

// ---------------- WELT 8.1: OPTIK – SPIEGELUNG, BRECHUNG & LINSEN ----------------
const PHY_8_1_STATICS = [
  makeQ('Welche Eigenschaften besitzt das Spiegelbild einer Kerze, die 40 cm vor einem ebenen Wandspiegel steht?',
    'Es ist ein virtuelles (scheinbares) Bild: gleich groß, aufrecht, seitenvertauscht (vorn/hinten gespiegelt) und scheint ebenfalls 40 cm HINTER der Spiegelebene zu stehen',
    ['Es ist ein reelles Bild, das man direkt auf einem Blatt Papier hinter der Wand auffangen kann, und steht auf dem Kopf',
     'Es erscheint genau auf der Glasoberfläche im Abstand 0 cm und ist halb so groß wie die echte Kerze',
     'Je weiter man vom ebenen Spiegel zurücktritt, desto weiter rückt das Bild nach vorn aus dem Spiegel heraus'],
    'Unser Gehirn verlängert die ins Auge reflektierten Strahlen geradlinig hinter den Spiegel zurück!',
    'Am ebenen Spiegel gilt Symmetrie: Bildgröße = Gegenstandsgröße und Bildabstand hinter dem Spiegel = Gegenstandsabstand davor.'),
  makeQ('Wie verhält sich ein Lichtstrahl beim schrägen Übergang von Luft in Glas/Wasser – und wie beim umgekehrten Übergang von Glas/Wasser zurück in Luft?',
    'Luft → Glas/Wasser (optisch dichter): Brechung ZUM Einfallslot hin (β < α) • Glas/Wasser → Luft (optisch dünner): Brechung VOM Einfallslot weg (β > α)',
    ['Luft → Glas: Brechung vom Lot weg • Glas → Luft: Brechung immer zum Lot hin',
     'Bei senkrechtem Einfall (α = 0° entlang des Lots) wird der Strahl um 90° zur Seite abgeknickt',
     'In optisch dichteren Stoffen ist die Lichtgeschwindigkeit größer als im Vakuum'],
    'Trifft ein Strahl exakt senkrecht entlang des Einfallslots (α = 0°) auf die Grenzfläche, geht er ungebrochen (β = 0°) hindurch!',
    'Ursache der Brechung ist die geringere Lichtgeschwindigkeit im optisch dichteren Medium: Übergang dünn → dicht bricht zum Lot, dicht → dünn vom Lot weg.'),
  makeQ('Unter welchen zwei Bedingungen tritt „Totalreflexion“ auf – und welches moderne Technikbauteil nutzt sie zur blitzschnellen Datenübertragung?',
    '1. Übergang vom optisch dichteren zum optisch dünneren Medium (z. B. Glas → Luft) UND 2. Einfallswinkel größer als der Grenzwinkel α_G – genutzt im Glasfaserkabel (Lichtwellenleiter)!',
    ['Beim Übergang von Luft in Wasser schon ab einem winzigen Einfallswinkel von 5° zum Lot',
     'Nur an schwarzen rauen Oberflächen, die sämtliches Licht verschlucken',
     'In normalen Kupfer-Stromkabeln, durch die rotes Laserlicht geleitet wird'],
    'Ab dem Grenzwinkel (Glas → Luft ca. 42°) kann der gebrochene Strahl nicht mehr über 90° weiter vom Lot wegknicken – 100 % des Lichts werden reflektiert!',
    'In einer Glasfaser wird das Lichtsignal durch fortlaufende Totalreflexion an der Kern-Mantel-Grenze fast verlustfrei über viele Kilometer geführt.'),
  makeQ('Warum erscheint eine Münze auf dem Grund eines mit klarem Wasser gefüllten Beckens von schräg oben betrachtet HÖHER zu liegen, als das Becken wirklich tief ist?',
    'Die von der Münze kommenden Lichtstrahlen werden beim Austritt aus dem Wasser in die Luft vom Lot weg gebrochen; das Auge verlängert sie geradlinig zu einem höheren scheinbaren Ort',
    ['Das Wasser wirkt durch seinen Druck wie ein Spiegel und hebt die Münze tatsächlich zehn Zentimeter vom Boden an',
     'Die Strahlen werden beim Übergang Wasser → Luft zum Lot hin gebrochen, sodass das Becken doppelt so tief wirkt',
     'Es handelt sich nur um eine Spiegelung der Wolken an der Oberfläche'],
    'Hebungseffekt im Schwimmbad: Nicht kopfüber in unbekanntes klares Wasser springen – es ist oft flacher oder anders tief als geschätzt!',
    'Durch die Brechung vom Lot weg (Wasser → Luft) schneiden sich die rückwärtigen Verlängerungen der Sehstrahlen oberhalb der wahren Münzposition.'),
  makeQ('Welche drei ausgezeichneten Konstruktionsstrahlen nutzt man an einer dünnen Sammellinse (Konvexlinse), um das Bild eines Gegenstands zu zeichnen?',
    '1. Parallelstrahl → wird zum Brennpunktstrahl durch F\' • 2. Mittelpunktstrahl → geht ungebrochen gerade durch O • 3. Brennpunktstrahl durch F → wird nach der Linse zum Parallelstrahl',
    ['Alle drei Strahlen werden an der Vorderseite der Glaslinse wie an einem Wandspiegel zurückgeworfen',
     'Parallelstrahlen laufen hinter der Sammellinse auseinander, als kämen sie vom vorderen Brennpunkt (das gilt für die Zerstreuungslinse!)',
     'Jeder Strahl knickt unabhängig von seiner Höhe immer im 45°-Winkel nach unten ab'],
    'Schon zwei dieser drei Strahlen reichen aus: Wo sie sich hinter der Sammellinse schneiden, entsteht der scharfe Bildpunkt!',
    'Sammellinsen (in der Mitte dicker als am Rand) bündeln achsenparallele Lichtstrahlen im Brennpunkt F\'; Zerstreuungslinsen (Mitte dünner) streuen sie.'),
  makeQ('Welches Bild erzeugt eine Sammellinse (Brennweite f), wenn der Gegenstand weit außerhalb der doppelten Brennweite steht (g > 2f, wie beim Fotoapparat oder Auge) – und welches innerhalb der einfachen Brennweite (g < f, Lupe)?',
    'Für g > 2f: reelles, verkleinertes, umgekehrtes Bild (auf Schirm/Netzhaut auffangbar) • für g < f (Lupe!): virtuelles, vergrößertes, aufrechtes Bild',
    ['Für g > 2f entsteht ein aufrechtes Riesenbild; als Lupe (g < f) steht das Bild immer verkleinert auf dem Kopf',
     'Eine Sammellinse erzeugt in jedem Abstand immer exakt gleich große Bilder auf einem Schirm',
     'Innerhalb der einfachen Brennweite (g < f) brennt das Papier sofort ohne Sonnenlicht'],
    'Auf unserer Netzhaut im Auge steht das scharfe Bild der Außenwelt tatsächlich verkleinert auf dem Kopf – unser Gehirn verrechnet es aufrecht!',
    'Steht das Objekt weit weg (g > 2f), entsteht ein reelles, verkleinertes, kopfstehendes Bild; nahe vor der Linse (g < f) wirkt sie als vergrößernde Lupe.'),
  makeQ('Wie stellt sich ein gesundes menschliches Auge abwechselnd auf ein nahes Buch und einen fernen Berg scharf („Akkommodation“)?',
    'Der Ziliarmuskel verändert die Krümmung (und damit die Brechkraft/Brennweite) der elastischen Augenlinse: Nahblick = stark gewölbt, Fernblick = flach gespannt',
    ['Der Augapfel schiebt die Netzhaut wie ein Fernrohr zehn Zentimeter vor und zurück',
     'Die Pupille übernimmt das Scharfstellen allein durch Verfärbung der farbigen Regenbogenhaut (Iris)',
     'Die starre Glaslinse im Auge hat für nah und fern unveränderlich dieselbe Brennweite'],
    'Nicht verwechseln: Die Iris/Pupille regelt die LICHTMENGE (hell = eng, dunkel = weit), die elastische Linse regelt die SCHÄRFE (Akkommodation)!',
    'Durch Anspannen des Ringmuskels wölbt sich die Augenlinse stärker (kürzere Brennweite für nahe Dinge); beim Entspannen flacht sie für die Ferne ab.'),
  makeQ('Worin besteht der Augenfehler bei „Kurzsichtigkeit“ bzw. bei „Weitsichtigkeit“ – und mit welcher Brillenglas-Art wird er jeweils korrigiert?',
    'Kurzsichtig (Augapfel zu lang / Brechkraft zu stark, Ferne unscharf) → Zerstreuungslinse (− dpt) • Weitsichtig (Augapfel zu kurz / Brechkraft zu schwach, Nähe unscharf) → Sammellinse (+ dpt)',
    ['Kurzsichtigkeit korrigiert man mit einer starken Sammellinse (+), Weitsichtigkeit mit einer Zerstreuungslinse (−)',
     'Kurzsichtige sehen nahe Bücher verschwommen und ferne Berge gestochen scharf',
     'Beide Sehfehler lassen sich nur mit völlig flachen Fenstergläsern ohne Krümmung korrigieren'],
    'Kurzsichtig = Brennpunkt ferner Strahlen liegt zu KURZ (vor der Netzhaut) → Zerstreuungslinse weitet vor! Weitsichtig = Brennpunkt läge hinter der Netzhaut → Sammellinse bündelt stärker!',
    'Zerstreuungslinsen (konkav, negative Dioptrienzahl) korrigieren Kurzsichtigkeit; Sammellinsen (konvex, positive Dioptrienzahl) korrigieren Weitsichtigkeit.')
];

const PHY_8_1_GENS = [
  (rng, idx) => {
    const mode = idx % 3;
    if (mode === 0) {
      const alpha = randInt(rng, 12, 78);
      const askBetweenRays = idx % 2 === 0;
      return askBetweenRays
        ? makeQ(
            `Reflexionsgesetz (${idx}): Ein Laserstrahl trifft unter dem Einfallswinkel α = ${alpha}° (zum Einfallslot gemessen) auf einen ebenen Spiegel. Wie groß ist der Gesamtwinkel zwischen einfallendem und reflektiertem Strahl?`,
            `${2 * alpha}°`,
            [`${alpha}°`, `${90 - alpha}°`, `${180 - alpha}°`],
            `Links vom Lot liegen α = ${alpha}°, rechts vom Lot α' = ${alpha}° – zusammen also α + α'!`,
            `Wegen α' = α = ${alpha}° schließen einfallender und reflektierter Strahl den Winkel ${alpha}° + ${alpha}° = ${2 * alpha}° ein.`
          )
        : makeQ(
            `Winkel zur Spiegelfläche (${idx}): Ein Lichtstrahl schließt mit der SPIEGELOBERFLÄCHE (nicht mit dem Lot!) einen flachen Winkel von ${alpha}° ein. Wie groß ist der Reflexionswinkel α' gemessen zum Einfallslot?`,
            `${90 - alpha}°`,
            [`${alpha}°`, `${180 - alpha}°`, `${2 * alpha}°`],
            `Das Einfallslot steht im 90°-Winkel auf dem Spiegel → α = 90° − ${alpha}°!`,
            `Einfallswinkel zum Lot: α = 90° − ${alpha}° = ${90 - alpha}°, daher beträgt auch der Reflexionswinkel α' = ${90 - alpha}°.`
          );
    }
    if (mode === 1) {
      const fCm = pick(rng, [5, 10, 20, 25, 40, 50]);
      const dpt = 100 / fCm;
      return makeQ(
        `Brechkraft einer Linse (${idx}): Eine dünne Sammellinse hat die Brennweite f = ${fCm} cm (= ${fmtDE(fCm / 100)} m). Wie groß ist ihre Brechkraft D = 1 / f in Dioptrien (dpt = 1/m)?`,
        `+${fmtDE(dpt)} dpt`,
        [`+${fmtDE(1 / fCm, 2)} dpt (Zentimeter nicht in Meter umgerechnet!)`, `+${fCm} dpt`, `−${fmtDE(dpt)} dpt`],
        `Rechne f zuerst in Meter um (${fmtDE(fCm / 100)} m) und bilde den Kehrwert D = 1 / f!`,
        `D = 1 / (${fmtDE(fCm / 100)} m) = +${fmtDE(dpt)} 1/m = +${fmtDE(dpt)} dpt.`
      );
    }
    const distCm = randInt(rng, 25, 180);
    return makeQ(
      `Spiegelbild-Abstand (${idx}): Du stehst ${distCm} cm vor einem ebenen Garderobenspiegel. Wie weit ist dein virtuelles Spiegelbild von DIR selbst (nicht vom Spiegel!) insgesamt entfernt?`,
      `${2 * distCm} cm`,
      [`${distCm} cm`, `${distCm / 2} cm`, `0 cm (es klebt direkt auf dem Glas)`],
      `${distCm} cm von dir bis zum Spiegel PLUS ${distCm} cm scheinbar hinter dem Spiegel!`,
      `Da das Spiegelbild ${distCm} cm hinter der Spiegelebene liegt, beträgt der Abstand zwischen dir und deinem Spiegelbild ${distCm} + ${distCm} = ${2 * distCm} cm.`
    );
  },
  (rng, idx) => {
    const opticsTransfer = [
      { q: 'Weißes Sonnenlicht fällt schräg durch ein dreieckiges Glasprisma und fächert sich auf dem Schirm in ein buntes Farbspektrum (Rot bis Violett) auf. Wie heißt dieser Effekt und warum passiert er?', a: 'Dispersion: Weißes Licht ist ein Gemisch aller Spektralfarben; kurzwelliges violettes Licht wird im Glas stärker gebrochen als langwelliges rotes Licht!', w1: 'Totalreflexion: Das Glasprisma färbt farbloses Licht durch eingebaute Farbstoffe künstlich ein', w2: 'Rotes Licht wird im Prisma am allerstärksten gebrochen und violettes Licht gar nicht', w3: 'Ein zweites Prisma dahinter kann Spektralfarben niemals wieder zu weißem Licht vereinen' },
      { q: 'Ein Gegenstand steht exakt im doppelten Brennpunktabstand (g = 2f) vor einer Sammellinse. Welche Größe und Lage hat das scharfe Bild auf dem Schirm?', a: 'Es entsteht genau bei b = 2f hinter der Linse, steht auf dem Kopf und ist exakt GLEICH GROSS wie der Gegenstand!', w1: 'Es entsteht im einfachen Brennpunkt F\' und ist unendlich klein', w2: 'Es entsteht überhaupt kein scharfes Bild auf dem Schirm', w3: 'Es steht aufrecht vor der Linse wie bei einer Lupe' },
      { q: 'Ein Taucher blickt unter Wasser schräg nach oben zur ruhigen Wasseroberfläche (Grenzwinkel Wasser → Luft ca. 49°). Was sieht er bei einem flachen Blickwinkel von 65° zum Lot?', a: 'Totalreflexion! Die Wasseroberfläche wirkt von unten wie ein silberner Spiegel und spiegelt den Beckenboden wider', w1: 'Er blickt ungebrochen senkrecht in den blauen Himmel hinaus', w2: 'Oberhalb von 49° verschluckt das Wasser alles Licht komplett schwarz', w3: 'Totalreflexion gibt es nur beim Blick von der Luft ins Wasser' }
    ];
    const ot = opticsTransfer[idx % opticsTransfer.length];
    return makeQ(`Optik-Transfer (${idx}): ${ot.q}`, ot.a, [ot.w1, ot.w2, ot.w3], 'Denke an Farbzerlegung (Violett bricht stärker als Rot), Linsenabbildung bei 2f und den Grenzwinkel der Totalreflexion!', ot.a);
  }
];

// ---------------- WELT 8.2: DRUCK IN FLÜSSIGKEITEN & GASEN ----------------
const PHY_8_2_STATICS = [
  makeQ('Wie ist der mechanische Druck p definiert, wie lautet seine SI-Einheit – und warum schneidet ein scharfes Messer viel leichter als ein stumpfes?',
    'p = F / A in Pascal (1 Pa = 1 N/m²; 1 bar = 100.000 Pa): Die extrem kleine Schneidenfläche A erzeugt schon bei kleiner Handkraft F einen enorm hohen Druck p!',
    ['p = F · A: Je breiter und stumpfer die Klinge ist, desto größer wird der Schneiddruck',
     'Druck und Kraft sind exakt dieselbe physikalische Größe mit der Einheit Newton',
     'Ein scharfes Messer hat auf der Waage die zehnfache Gewichtskraft eines stumpfen Messers'],
    'Kleine Fläche A im Nenner = riesiger Druck (Reißzweckenspitze, Nadel, Messer); große Fläche A = kleiner Druck (Schneeschuhe, Raupenbagger)!',
    'Druck beschreibt, wie stark sich eine senkrecht wirkende Kraft auf eine Fläche konzentriert: p = F / A.'),
  makeQ('Wie breitet sich ein von außen ausgeübter Druck (Kolbendruck) in einer eingeschlossenen Flüssigkeit aus – und wie nutzt eine hydraulische Hebebühne das aus?',
    'Allseitig und gleichmäßig (p₁ = p₂ → F₁/A₁ = F₂/A₂): Mit kleiner Kraft F₁ auf kleinem Pumpenkolben A₁ erzeugt man auf dem großen Hubkolben A₂ eine vielfach größere Kraft F₂!',
    ['Der Druck wirkt in Flüssigkeiten ausschließlich senkrecht nach unten wie bei einem festen Holzklotz',
     'Auf dem kleineren Kolben entsteht die größere Kraft und auf dem großen Kolben die kleinere Kraft',
     'Mit einer hydraulischen Presse spart man sowohl Kraft als auch die mechanische Arbeit W = F · s'],
    'Ist die Fläche A₂ am Hubkolben 50-mal größer als A₁, hebt man mit 100 N Handkraft ein 5.000 N schweres Bauteil (muss dafür aber 50-mal mehr Pumpenweg drücken)!',
    'Flüssigkeiten sind nahezu inkomprimierbar und geben Druck nach allen Seiten gleich groß weiter (Pascal’sches Gesetz: F₂ = F₁ · A₂ / A₁).'),
  makeQ('Wovon hängt der „Schweredruck“ (hydrostatische Druck p = ρ · g · h) am Boden eines mit Wasser gefüllten Gefäßes ab („Hydrostatisches Paradoxon“)?',
    'Nur von der Dichte ρ der Flüssigkeit und der senkrechten Eintauchtiefe h (und g) – NICHT von der Gefäßform oder der gesamten Wassermenge darüber!',
    ['Ein sehr breiter, aber nur 1 m flacher Badesee hat am Boden einen hundertmal größeren Wasserdruck als ein schmales 10 m tiefes Tauchrohr',
     'Der Schweredruck im Wasser nimmt mit zunehmender Tiefe h immer weiter ab',
     'In 10 Metern Meerestiefe herrscht derselbe Druck wie direkt an der Wasseroberfläche'],
    'Faustregel für Taucher: Pro 10 Meter Wassertiefe steigt der Schweredruck um rund 1 bar (= 100.000 Pa)!',
    'Da p = ρ · g · h nur von Flüssigkeitdichte und Tiefe abhängt, müssen Staumauern unten am Fuß besonders dick gebaut werden, egal wie lang der Stausee nach hinten reicht.'),
  makeQ('Was zeigte Otto von Guericke 1654 mit seinem berühmten Versuch der „Magdeburger Halbkugeln“ und sechzehn Pferden?',
    'Die enorme Stärke des äußeren atmosphärischen Luftdrucks (~1.013 hPa ≈ 1 bar ≈ 10 N pro cm²!), der zwei luftleer gepumpte Metallhalbkugeln fest zusammenpresst',
    ['Dass ein Vakuum im Inneren eine starke magnetische Anziehungskraft auf Bronze und Pferdegeschirre ausübt',
     'Dass Luft überhaupt kein Gewicht hat und keinerlei Druck auf uns Menschen ausübt',
     'Dass der Luftdruck auf hohen Berggipfeln dreimal größer ist als unten auf Meereshöhe'],
    'Nicht das Vakuum „saugt“ aktiv von innen – sondern die äußere Lufthülle drückt mit rund 100.000 N pro m² von außen auf die Kugelhälften, während innen der Gegendruck fehlt!',
    'Der Schweredruck der kilometerhohen Erdatmosphäre beträgt auf Meereshöhe rund 1.013 hPa (≈ 1 bar) und nimmt mit steigender Höhe (z. B. im Gebirge) ab.'),
  makeQ('Ein Stein wiegt an einem Federkraftmesser in Luft F_G = 8 N. Taucht man ihn vollständig in Wasser ein, zeigt der Kraftmesser nur noch 5 N an. Wie groß ist die Auftriebskraft F_A?',
    'F_A = 3 N – und exakt 3 N beträgt nach Archimedes auch die Gewichtskraft des vom Stein verdrängten Wasservolumens!',
    ['F_A = 13 N, weil sich Gewichtskraft und scheinbares Gewicht im Wasser addieren',
     'F_A = 5 N, und das verdrängte Wasser wiegt 8 N',
     'Der Stein hat unter Wasser 300 Gramm seiner Masse verloren'],
    'Scheinbare Gewichtskraft im Wasser = F_G − F_A → die Differenz (8 N − 5 N = 3 N) trägt das Wasser als Auftrieb!',
    'Die Masse des Steins bleibt gleich, aber das verdrängte Wasser drückt ihn mit der Auftriebskraft F_A = F_G,verdrängt = 3 N nach oben.'),
  makeQ('Ein Frachtschiff fährt voll beladen aus der Nordsee (dichteres Salzwasser) die Elbe hinauf in den Hamburger Hafen (weniger dichtes Süßwasser). Was ändert sich an seiner Eintauchtiefe?',
    'Im weniger dichten Süßwasser taucht das Schiff etwas TIEFER ein, um für dieselbe benötigte Auftriebskraft (= Schiffsgewicht) ein größeres Wasservolumen zu verdrängen!',
    ['Im Süßwasser steigt das Schiff höher aus dem Wasser heraus als im salzigen Meer',
     'Die Eintauchtiefe eines Schiffs ist in Süßwasser, Salzwasser und Öl auf den Millimeter identisch',
     'Beim Einfahren in Süßwasser halbiert sich die Auftriebskraft und jedes Seeschiff sinkt sofort'],
    'Für Schwimmen gilt F_A = F_G,Schiff. Ist ρ_Wasser im Fluss kleiner, muss V_verdrängt entsprechend etwas größer werden!',
    'Deshalb besitzen Seeschiffe außen getrennte Freibord-/Lademarken für Salzwasser und für Süßwasser.')
];

const PHY_8_2_GENS = [
  (rng, idx) => {
    const mode = idx % 3;
    if (mode === 0) {
      const a1 = pick(rng, [2, 4, 5, 10]);
      const factor = pick(rng, [10, 20, 25, 40, 50]);
      const a2 = a1 * factor;
      const f1 = pick(rng, [30, 50, 80, 100, 120]);
      const f2 = f1 * factor;
      return makeQ(
        `Hydraulische Anlage (${idx}): Der kleine Pumpenkolben hat die Fläche A₁ = ${a1} cm², der große Hubkolben A₂ = ${a2} cm². Welche Hubkraft F₂ entsteht am großen Kolben, wenn du am kleinen mit F₁ = ${f1} N drückst?`,
        `${f2.toLocaleString('de-DE')} N`,
        [`${fmtDE(f1 / factor, 1)} N`, `${(f1 + a2).toLocaleString('de-DE')} N`, `${(f2 * 2).toLocaleString('de-DE')} N`],
        `Flächenverhältnis A₂ / A₁ = ${a2} / ${a1} = ${factor} → die Kraft vergrößert sich um genau denselben Faktor ${factor}!`,
        `Wegen p₁ = p₂ gilt F₂ = F₁ · (A₂ / A₁) = ${f1} N · ${factor} = ${f2.toLocaleString('de-DE')} N.`
      );
    }
    if (mode === 1) {
      const fg = pick(rng, [12, 15, 18, 24, 30, 45, 60]);
      const fa = pick(rng, [4, 5, 6, 8, 10].filter(v => v < fg));
      const fApp = fg - fa;
      return makeQ(
        `Archimedischer Auftrieb (${idx}): Ein Metallkörper hat in Luft die Gewichtskraft F_G = ${fg} N. Vollständig in Wasser getaucht verdrängt er Wasser mit der Gewichtskraft ${fa} N. Welchen Wert zeigt der Federkraftmesser unter Wasser an?`,
        `${fApp} N`,
        [`${fg + fa} N`, `${fa} N`, `0 N (er schwimmt an der Oberfläche)`],
        `Auftriebskraft F_A = Gewicht des verdrängten Wassers = ${fa} N → Federkraftmesser zeigt F_G − F_A!`,
        `Scheinbares Gewicht unter Wasser: F = F_G − F_A = ${fg} N − ${fa} N = ${fApp} N.`
      );
    }
    const depthM = pick(rng, [5, 10, 20, 30, 40, 50]);
    const pKpa = depthM * 10; // mit ρ=1000 kg/m³ und g≈10 N/kg -> 10 kPa pro Meter (= 1 bar pro 10 m)
    return makeQ(
      `Schweredruck unter Wasser (${idx}): Berechne den zusätzlichen Wasserdruck (Schweredruck p = ρ · g · h) in h = ${depthM} m Tiefe eines Süßwassersees (ρ = 1.000 kg/m³, g ≈ 10 N/kg) in Kilopascal (1 kPa = 1.000 Pa)!`,
      `${pKpa} kPa (≈ ${fmtDE(pKpa / 100)} bar)`,
      [`${depthM} kPa`, `${pKpa * 10} kPa`, `${fmtDE(pKpa / 10)} kPa`],
      `p = 1.000 kg/m³ · 10 N/kg · ${depthM} m = ${(pKpa * 1000).toLocaleString('de-DE')} Pa = ${pKpa} kPa (pro 10 m ca. 100 kPa = 1 bar)!`,
      `In ${depthM} m Tiefe beträgt der hydrostatische Wasserdruck p = ${pKpa} kPa (hinzu käme noch ca. 100 kPa äußerer Luftdruck).`
    );
  },
  (rng, idx) => {
    const F = pick(rng, [200, 400, 500, 600, 800, 1200]);
    const A = pick(rng, [0.02, 0.04, 0.05, 0.1, 0.2, 0.5]);
    const pKpa = (F / A) / 1000;
    return makeQ(
      `Auflagedruck berechnen (${idx}): Eine Kraft F = ${F} N wirkt senkrecht auf eine Auflagefläche A = ${fmtDE(A)} m². Wie groß ist der Druck p in Kilopascal (1 kPa = 1.000 Pa)?`,
      `${fmtDE(pKpa)} kPa (${(F / A).toLocaleString('de-DE')} Pa)`,
      [`${fmtDE(F * A)} Pa`, `${fmtDE(pKpa * 10)} kPa`, `${fmtDE(A / F, 4)} Pa`],
      `Rechne p = F / A = ${F} N / ${fmtDE(A)} m² in Pascal und teile für kPa durch 1.000!`,
      `p = ${F} / ${fmtDE(A)} Pa = ${(F / A).toLocaleString('de-DE')} Pa = ${fmtDE(pKpa)} kPa.`
    );
  }
];

// ---------------- WELT 8.3: ELEKTRISCHE GRUNDGRÖSSEN (I, U, R) ----------------
const PHY_8_3_STATICS = [
  makeQ('Was bedeuten die drei elektrischen Grundgrößen Ladung Q, Stromstärke I und Spannung U anschaulich im Elektronenmodell – und welche SI-Einheiten tragen sie?',
    'Q in Coulomb (C = A·s): Menge bewegter Ladung • I = Q/t in Ampere (A): Ladungsstrom pro Sekunde • U in Volt (V): „Antriebsstärke“ (Energie pro Ladung)',
    ['Q in Volt: Antrieb • I in Ohm: Widerstand der Leitung • U in Ampere: Anzahl der Elektronen pro Sekunde',
     'Stromstärke und Spannung sind exakt dasselbe und werden beide in Watt gemessen',
     'In Metallen bewegen sich positiv geladene Atomkerne frei durch das Kabel, während Elektronen stillstehen'],
    'Wassermodell: Ladung Q = Wassermenge (Liter), Stromstärke I = Durchflussrate (Liter/s), Spannung U = Höhenunterschied/Pumpendruck!',
    'In metallischen Leitern bilden frei bewegliche, negativ geladene Elektronen den elektrischen Strom (I = Q / t; technische Stromrichtung + nach −, Elektronenbewegung − nach +).'),
  makeQ('Wie müssen ein Amperemeter (Strommessgerät) und ein Voltmeter (Spannungsmessgerät) in eine Schaltung eingebaut werden – und warum?',
    'Amperemeter IMMER IN REIHE zum Bauteil (sehr kleiner Innenwiderstand); Voltmeter IMMER PARALLEL zum Bauteil (sehr großer Innenwiderstand)',
    ['Amperemeter immer direkt parallel zur Spannungsquelle (Achtung: das erzeugt einen gefährlichen Kurzschluss!) und Voltmeter in Reihe',
     'Beide Messgeräte werden immer hintereinander in Reihe in die Hauptleitung geschaltet',
     'Es ist völlig egal, wie man Amperemeter und Voltmeter anschließt'],
    'Willst du zählen, wie viel Strom DURCH die Lampe fließt, muss er auch durchs Amperemeter (Reihe)! Ein Amperemeter parallel zur Quelle erzeugt sofort einen Kurzschluss!',
    'Amperemeter (R_i ≈ 0) misst in Reihe den Durchfluss; Voltmeter (R_i sehr groß) greift parallel vor und hinter dem Bauteil die Spannung ab.'),
  makeQ('Was besagt das „Ohm’sche Gesetz“ – und warum erfüllt ein alter Wolframdraht einer Glühlampe es bei steigender Spannung NICHT exakt?',
    'Bei KONSTANTER Temperatur sind Spannung U und Stromstärke I proportional (R = U / I = konstant); der Glühlampendraht wird bei mehr Strom jedoch glühend heiß und sein Widerstand R steigt!',
    ['Der Widerstand jedes Bauteils bleibt auch bei 2.500 °C Weißglut immer exakt konstant',
     'In Metallen sinkt der elektrische Widerstand beim starken Erhitzen auf null ab (Kaltleiterverhalten umgedreht)',
     'Das Ohm’sche Gesetz lautet U = R / I und gilt nur für Kunststoffe'],
    'Heißeres Metall = heftiger schwingende Gitterionen = häufigere Zusammenstöße für die Elektronen = größerer Widerstand R (Metalle sind Kaltleiter/PTC)!',
    'Ein Konstantandraht bei konstanter Temperatur liefert eine Ursprungsgerade im U-I-Diagramm; beim erhitzten Glühdraht flacht die I(U)-Kennlinie wegen steigendem R ab.'),
  makeQ('Wie hängt der elektrische Widerstand R eines Metalldrahts von seiner Länge l, seiner Querschnittsfläche A und dem Material ab?',
    'Je LÄNGER der Draht (l), desto GRÖSSER ist R; je DICKER der Draht (Querschnitt A), desto KLEINER ist R (R = ρ · l / A, Kupfer leitet besser als Eisen)',
    ['Ein langer, haarfeiner Draht hat einen viel kleineren Widerstand als ein kurzes, dickes Kupferkabel',
     'Länge und Dicke eines Drahts haben keinerlei Einfluss auf seinen elektrischen Widerstand',
     'Ein doppelt so dicker Draht hat bei gleicher Länge den vierfachen elektrischen Widerstand'],
    'Autobahn-Vergleich: Doppelte Baustellenlänge = doppelter Widerstand; doppelt so viele Fahrspuren nebeneinander (Fläche A) = halber Widerstand!',
    'Es gilt R ~ l und R ~ 1/A sowie die Materialabhängigkeit über den spezifischen Widerstand (Silber & Kupfer haben sehr kleinen Widerstand).'),
  makeQ('Vergleiche Reihen- und Parallelschaltung zweier Widerstände R₁ und R₂ bezüglich Strom, Spannung und Gesamtwiderstand R_ges!',
    'Reihe: I überall gleich, U_ges = U₁ + U₂, R_ges = R₁ + R₂ (größer!) • Parallel: U überall gleich, I_ges = I₁ + I₂ (Knotenregel), 1/R_ges = 1/R₁ + 1/R₂ (R_ges ist KLEINER als der kleinste Einzelwiderstand!)',
    ['In der Parallelschaltung addieren sich die Einzelwiderstände zu R_ges = R₁ + R₂ und der Gesamtstrom halbiert sich',
     'In der Reihenschaltung ist die Spannung an allen unterschiedlichen Widerständen gleich groß und die Ströme addieren sich',
     'Sowohl in Reihe als auch parallel gilt immer R_ges = R₁ · R₂'],
    'Öffnet im Supermarkt eine ZWEITE Kasse parallel zur ersten, wird der Gesamtwiderstand für die Kunden KLEINER und der Gesamtstrom größer!',
    'Jeder zusätzliche parallele Zweig bietet dem Strom einen weiteren Weg, erhöht I_ges und senkt daher den Gesamtwiderstand R_ges unter jeden Einzelwiderstand.')
];

const PHY_8_3_GENS = [
  (rng, idx) => {
    const mode = idx % 3;
    if (mode === 0) {
      const r1 = pick(rng, [10, 15, 20, 30, 40, 50]);
      const r2 = pick(rng, [10, 20, 30, 40, 60]);
      const rGes = r1 + r2;
      const I = pick(rng, [0.2, 0.5, 1, 1.5, 2]);
      const U = rGes * I;
      return makeQ(
        `Reihenschaltung (${idx}): Zwei Widerstände R₁ = ${r1} Ω und R₂ = ${r2} Ω liegen in Reihe an U_ges = ${fmtDE(U)} V. Wie groß sind Gesamtwiderstand R_ges und Stromstärke I?`,
        `R_ges = ${rGes} Ω und I = ${fmtDE(I)} A`,
        [`R_ges = ${fmtDE((r1 * r2) / (r1 + r2), 1)} Ω und I = ${fmtDE(I * 2)} A`, `R_ges = ${rGes} Ω und I = ${fmtDE(U * rGes)} A`, `R_ges = ${Math.abs(r1 - r2) || 5} Ω und I = ${fmtDE(I)} A`],
        `In Reihe gilt R_ges = R₁ + R₂ = ${rGes} Ω und anschließend I = U_ges / R_ges!`,
        `R_ges = ${r1} Ω + ${r2} Ω = ${rGes} Ω; damit fließt überall der Strom I = ${fmtDE(U)} V / ${rGes} Ω = ${fmtDE(I)} A.`
      );
    }
    if (mode === 1) {
      const pairs = [[6, 3, 2], [12, 4, 3], [12, 6, 4], [20, 5, 4], [30, 15, 10], [10, 10, 5], [20, 20, 10], [60, 30, 20]];
      const [r1, r2, rPar] = pairs[idx % pairs.length];
      return makeQ(
        `Parallelschaltung (${idx}): Zwei Widerstände R₁ = ${r1} Ω und R₂ = ${r2} Ω sind PARALLEL geschaltet. Wie groß ist ihr Ersatz-/Gesamtwiderstand R_ges?`,
        `${rPar} Ω`,
        [`${r1 + r2} Ω (wie bei Reihenschaltung addiert!)`, `${r1 * r2} Ω`, `${fmtDE(1 / rPar, 2)} Ω (Kehrwert am Ende vergessen!)`],
        `Rechne 1/R_ges = 1/${r1} + 1/${r2} (oder R_ges = (R₁ · R₂) / (R₁ + R₂)) – R_ges muss kleiner als ${Math.min(r1, r2)} Ω sein!`,
        `1/R_ges = 1/${r1} + 1/${r2} = ${r1 + r2}/${r1 * r2} = 1/${rPar} ⇒ R_ges = ${rPar} Ω.`
      );
    }
    const I = pick(rng, [0.5, 1.5, 2, 2.5, 3, 4, 5]);
    const tSec = pick(rng, [10, 20, 30, 40, 60, 100]);
    const Q = I * tSec;
    return makeQ(
      `Elektrische Ladung (${idx}): Durch eine Lampe fließt t = ${tSec} s lang konstant der Strom I = ${fmtDE(I)} A. Welche elektrische Ladung Q in Coulomb (1 C = 1 A·s) strömt dabei durch den Querschnitt?`,
      `${fmtDE(Q)} C`,
      [`${fmtDE(I / tSec, 3)} C`, `${fmtDE(tSec / I, 1)} C`, `${fmtDE(Q * 60)} C`],
      `Aus I = Q / t folgt durch Umstellen Q = I · t!`,
      `Q = ${fmtDE(I)} A · ${tSec} s = ${fmtDE(Q)} A·s = ${fmtDE(Q)} C.`
    );
  },
  (rng, idx) => {
    const U = pick(rng, [6, 9, 12, 24]);
    const r1 = pick(rng, [2, 3, 4, 6]);
    const r2 = pick(rng, [3, 4, 6, 8, 12]);
    const i1 = U / r1, i2 = U / r2;
    return makeQ(
      `Knotenregel in der Parallelschaltung (${idx}): An U = ${U} V liegen parallel Zweig 1 (I₁ = ${fmtDE(i1)} A) und Zweig 2 (I₂ = ${fmtDE(i2)} A). Welche Gesamtstromstärke I_ges liefert die Quelle?`,
      `${fmtDE(i1 + i2)} A`,
      [`${fmtDE(Math.abs(i1 - i2) || 0.5)} A`, `${fmtDE(i1)} A (Strom bleibt nicht gleich!)`, `${fmtDE(i1 * i2)} A`],
      'Knotenregel: Die Summe der zufließenden Ströme ist gleich der Summe der abfließenden Teilströme (I_ges = I₁ + I₂)!',
      `I_ges = I₁ + I₂ = ${fmtDE(i1)} A + ${fmtDE(i2)} A = ${fmtDE(i1 + i2)} A.`
    );
  }
];

// ---------------- WELT 8.4: MECHANISCHE ARBEIT, ENERGIE & LEISTUNG ----------------
const PHY_8_4_STATICS = [
  makeQ('Wann wird im strengen physikalischen Sinn „mechanische Arbeit“ W = F · s verrichtet – und warum verrichtet ein Gewichtheber beim bloßen ruhigen HALTEN der Hantel über dem Kopf physikalisch W = 0 J Hubarbeit?',
    'Physikalische Arbeit erfordert, dass eine Kraft F einen Körper entlang eines Weges s IN Kraftrichtung bewegt; beim ruhenden Halten ist der Weg s = 0 m, also W = 0 J!',
    ['Je länger man bewegungslos gegen eine feste Steinmauer drückt, desto mehr mechanische Arbeit W = F · t verrichtet man an der Mauer',
     'Auch wenn ein Kellner ein Tablett waagerecht trägt, verrichtet er gegen die senkrechte Schwerkraft riesige Hubarbeit',
     'Physikalische Arbeit ist identisch mit körperlicher Muskelermüdung'],
    'Auch eine Stützsäule aus Stein trägt die Hantel stundenlang ohne jede Energiezufuhr (unsere Muskeln ermüden nur biologisch im Inneren)!',
    'Mechanische Arbeit W = F · s (in Joule, 1 J = 1 N·m) wird nur verrichtet, solange ein Weg s in Richtung der wirkenden Kraft zurückgelegt wird.'),
  makeQ('Welche drei wichtigen Arten mechanischer Arbeit unterscheidet man je nach Zielvorgang?',
    'Hubarbeit (W_Hub = F_G · h = m · g · h gegen die Schwerkraft), Beschleunigungsarbeit (erhöht Tempo v), Verformungs-/Spannarbeit (spannt Feder) und Reibungsarbeit (gegen Reibung → Wärme)',
    ['Nur Hubarbeit – beim Spannen einer Feder oder Überwinden von Reibung wird niemals Arbeit verrichtet',
     'Ruhearbeit (im Schlaf), Lichtarbeit (im Spiegel) und Magnetarbeit an einem Holzklotz',
     'Reibungsarbeit vergrößert immer die Lageenergie eines Körpers in der Ebene'],
    'Verrichtete Arbeit ändert die Energie des Systems: Hubarbeit → potenzielle Energie E_pot; Beschleunigungsarbeit → kinetische Energie E_kin; Spannarbeit → E_Spann!',
    'Arbeit ist Prozessgröße (Übertragung von Energie), Energie ist Zustandsgröße („gespeicherter Arbeitsvorrat“ in Joule).'),
  makeQ('Ein Ball der Masse m fällt ohne Luftwiderstand aus der Höhe h zu Boden. Wie wandeln sich potenzielle Energie E_pot = m·g·h und kinetische Energie E_kin = ½·m·v² beim Fallen um?',
    'Oben ist E_pot maximal und E_kin = 0; beim Fallen nimmt E_pot ab und E_kin im exakt gleichen Maß zu – die Summe E_ges = E_pot + E_kin bleibt in jeder Höhe konstant!',
    ['Auf halber Fallhöhe sind sowohl E_pot als auch E_kin gleichzeitig auf null abgesunken',
     'Die potenzielle Energie bleibt bis zum Boden gleich groß, während E_kin zusätzlich aus dem Nichts entsteht',
     'Ein doppelt so schneller Ball hat genau dieselbe kinetische Energie wie ein langsamer Ball'],
    'Und Vorsicht bei E_kin = ½ · m · v²: Verdoppelt sich die Geschwindigkeit v, VERVIERFACHT sich die Bewegungsenergie (und damit auch der Bremsweg)!',
    'Nach dem mechanischen Energieerhaltungssatz gilt im reibungsfreien Fall E_pot,oben = E_kin,unten (auf halber Höhe: 50 % E_pot und 50 % E_kin).'),
  makeQ('Zwei gleich schwere Schüler laufen dieselbe Schultreppe in den 3. Stock hinauf: Leo braucht 10 Sekunden, Mia braucht 20 Sekunden. Wer verrichtet mehr Hubarbeit W – und wer erbringt die größere Leistung P?',
    'Beide verrichten exakt DIESELBE Hubarbeit W = m · g · h, aber Leo erbringt in der halben Zeit die DOPPELTE mechanische Leistung P = W / t!',
    ['Leo verrichtet doppelt so viel Hubarbeit W wie Mia, beide haben aber genau dieselbe Leistung P',
     'Mia erbringt die doppelte Leistung P, weil sie doppelt so lange auf der Treppe unterwegs war',
     'Auf einer Treppe hängt die Hubarbeit nur von der Anzahl der Stufen und nicht von der Höhe h ab'],
    'Arbeit fragt nur „Wie schwer und wie hoch?“, Leistung P = W / t (in Watt, 1 W = 1 J/s) fragt zusätzlich „In wie kurzer Zeit?“!',
    'Gleiche Masse m und gleiche Höhenänderung h ergeben gleiche Hubarbeit W; halbe Zeit t im Nenner von P = W / t bedeutet doppelte Leistung P.'),
  makeQ('Wie ist der Wirkungsgrad η (Eta) einer Maschine definiert – und warum gilt für jeden realen Energiewandler zwingend η < 1 (bzw. unter 100 %)?',
    'η = E_nutz / E_zu (bzw. P_nutz / P_zu): Wegen unvermeidbarer Reibungs- und Wärmeverluste ist die nutzbare Energie stets kleiner als die zugeführte Energie (ein Perpetuum mobile ist unmöglich!)',
    ['η = E_zu / E_nutz: Gute Maschinen haben einen Wirkungsgrad von 150 % bis 300 %',
     'Durch zwei hintereinandergeschaltete Getriebe mit je 80 % Wirkungsgrad steigt der Gesamtwirkungsgrad auf 160 %',
     'Der Wirkungsgrad hat die Einheit Joule pro Sekunde'],
    'Hintereinandergeschaltete Wirkungsgrade werden multipliziert (z. B. 0,8 · 0,8 = 0,64 = 64 %) – der Gesamtwirkungsgrad wird also noch kleiner!',
    'Der Wirkungsgrad η = E_nutz / E_zu ist eine einheitenlose Zahl zwischen 0 und 1 (bzw. 0 % bis < 100 %) und gibt an, welcher Anteil der eingesetzten Energie nutzbar wird.')
];

const PHY_8_4_GENS = [
  (rng, idx) => {
    const mode = idx % 4;
    if (mode === 0) {
      const m = pick(rng, [15, 20, 30, 40, 50, 60, 80]);
      const h = pick(rng, [2, 3, 4, 5, 8, 10, 12]);
      const W = m * 10 * h;
      return makeQ(
        `Hubarbeit & Lageenergie (${idx}): Ein Rucksack bzw. Paket der Masse m = ${m} kg wird um h = ${h} m senkrecht angehoben (g ≈ 10 N/kg). Wie viel Hubarbeit W (= Zuwachs an E_pot) wird verrichtet?`,
        `${W.toLocaleString('de-DE')} J (${fmtDE(W / 1000)} kJ)`,
        [`${(m * h).toLocaleString('de-DE')} J (Ortsfaktor g = 10 N/kg vergessen!)`, `${fmtDE((m * 10) / h)} J`, `${(W * 2).toLocaleString('de-DE')} J`],
        `Zuerst F_G = m · g = ${m * 10} N, dann W = F_G · h = ${m * 10} N · ${h} m!`,
        `W_Hub = m · g · h = ${m} kg · 10 N/kg · ${h} m = ${W.toLocaleString('de-DE')} J.`
      );
    }
    if (mode === 1) {
      const W = pick(rng, [600, 1200, 1500, 2000, 3000, 4500, 6000]);
      const t = pick(rng, [3, 5, 6, 10, 12, 15, 20].filter(v => W % v === 0));
      const P = W / t;
      return makeQ(
        `Mechanische Leistung (${idx}): Ein Elektromotor verrichtet in t = ${t} Sekunden gleichmäßig die Hubarbeit W = ${W.toLocaleString('de-DE')} J. Welche mechanische Leistung P gibt er ab?`,
        `${P} W`,
        [`${(W * t).toLocaleString('de-DE')} W`, `${P * 10} W`, `${fmtDE(t / W, 4)} W`],
        `Leistung = Arbeit durch Zeit: P = W / t (1 J/s = 1 W)!`,
        `P = ${W} J / ${t} s = ${P} W.`
      );
    }
    if (mode === 2) {
      const pZu = pick(rng, [200, 400, 500, 800, 1000, 2000]);
      const etaPct = pick(rng, [25, 40, 60, 75, 80, 90]);
      const pNutz = (pZu * etaPct) / 100;
      return makeQ(
        `Wirkungsgrad berechnen (${idx}): Ein Motor nimmt P_zu = ${pZu} W elektrische Leistung auf und gibt P_nutz = ${pNutz} W mechanische Hub-Leistung ab. Wie groß ist sein Wirkungsgrad η?`,
        `${etaPct} % (η = ${fmtDE(etaPct / 100)})`,
        [`${100 - etaPct} % (das ist der Abwärme-Verlustanteil!)`, `${fmtDE((pZu / pNutz) * 100, 0)} % (über 100 % unmöglich!)`, `${fmtDE(etaPct / 2)} %`],
        `η = P_nutz / P_zu = ${pNutz} W / ${pZu} W – multipliziere das Ergebnis mit 100 %!`,
        `η = ${pNutz} / ${pZu} = ${fmtDE(etaPct / 100)} = ${etaPct} % (die restlichen ${pZu - pNutz} W werden zu Abwärme).`
      );
    }
    const m = pick(rng, [2, 4, 6, 10, 20, 50]);
    const v = pick(rng, [2, 3, 4, 5, 6, 10]);
    const ekin = 0.5 * m * v * v;
    return makeQ(
      `Bewegungsenergie (${idx}): Ein Körper der Masse m = ${m} kg bewegt sich mit der Geschwindigkeit v = ${v} m/s. Wie groß ist seine kinetische Energie E_kin = ½ · m · v²?`,
      `${ekin} J`,
      [`${m * v} J (weder ½ gerechnet noch v quadriert!)`, `${m * v * v} J (Faktor ½ vergessen!)`, `${fmtDE(0.5 * m * v)} J (v nicht quadriert!)`],
      `Quadriere zuerst v (${v}² = ${v * v}) und rechne dann 0,5 · ${m} · ${v * v}!`,
      `E_kin = 0,5 · ${m} kg · (${v} m/s)² = 0,5 · ${m} · ${v * v} J = ${ekin} J.`
    );
  }
];

const PHYSIK_568_BANKS = {
  phy_5_1: { statics: PHY_5_1_STATICS, gens: PHY_5_1_GENS },
  phy_5_2: { statics: PHY_5_2_STATICS, gens: PHY_5_2_GENS },
  phy_5_3: { statics: PHY_5_3_STATICS, gens: PHY_5_3_GENS },
  phy_5_4: { statics: PHY_5_4_STATICS, gens: PHY_5_4_GENS },
  phy_6_1: { statics: PHY_6_1_STATICS, gens: PHY_6_1_GENS },
  phy_6_2: { statics: PHY_6_2_STATICS, gens: PHY_6_2_GENS },
  phy_6_3: { statics: PHY_6_3_STATICS, gens: PHY_6_3_GENS },
  phy_6_4: { statics: PHY_6_4_STATICS, gens: PHY_6_4_GENS },
  phy_8_1: { statics: PHY_8_1_STATICS, gens: PHY_8_1_GENS },
  phy_8_2: { statics: PHY_8_2_STATICS, gens: PHY_8_2_GENS },
  phy_8_3: { statics: PHY_8_3_STATICS, gens: PHY_8_3_GENS },
  phy_8_4: { statics: PHY_8_4_STATICS, gens: PHY_8_4_GENS }
};

export function getPhysik568QuestionsV34(campaignKey, worldId, targetCount = 100) {
  const bankKey = `${campaignKey}_${worldId}`;
  const entry = PHYSIK_568_BANKS[bankKey];
  if (!entry) return null;
  return assembleHybridDeck(`v34_p568_${bankKey}`, entry.statics, entry.gens, targetCount);
}