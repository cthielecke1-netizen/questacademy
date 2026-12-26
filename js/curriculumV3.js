// js/curriculumV3.js
// Zentrales Curriculum-Register für QuestAcademy v3.1:
// - 24 Kampagnen: Links 12x Mathematik (ma_1 .. ma_12), Rechts 12x Sachunterricht/NaWi/Physik (phy_1 .. phy_12)
// - Jede Kampagne besitzt 4 Welten (Hauptthemen) mit je 5 Unterleveln (.1 bis .B = Unterthemen)
// - Orientiert an den Rahmenlehrplänen Berlin/Brandenburg (Teil C Mathematik 1-10, Sachunterricht 1-4, GOSt Mathematik & Physik)

const WORLD_BG_CLASSES = {
  1: 'from-amber-900/70 to-slate-800 border-amber-500/40',
  2: 'from-orange-900/70 to-slate-800 border-orange-500/40',
  3: 'from-cyan-900/70 to-slate-800 border-cyan-500/40',
  4: 'from-emerald-900/70 to-slate-800 border-emerald-500/40'
};

const SUB_TEMPLATES = [
  { suffix: '1', index: 0, rooms: 4, chests: 2, enemies: 2, isBoss: false },
  { suffix: '2', index: 1, rooms: 5, chests: 3, enemies: 3, isBoss: false },
  { suffix: '3', index: 2, rooms: 6, chests: 3, enemies: 4, isBoss: false },
  { suffix: '4', index: 3, rooms: 6, chests: 4, enemies: 4, isBoss: false },
  { suffix: 'B', index: 4, rooms: 7, chests: 4, enemies: 5, isBoss: true }
];

function buildCampaignWorlds(worldsSpec) {
  return worldsSpec.map((w, wIdx) => {
    const wid = wIdx + 1;
    return {
      id: wid,
      title: `Level ${wid}: ${w.title}`,
      shortTitle: w.title,
      theme: w.theme,
      bgClass: WORLD_BG_CLASSES[wid],
      icon: w.icon || '📘',
      subtopics: w.subs,
      sublevels: SUB_TEMPLATES.map((tpl, sIdx) => ({
        id: `${wid}-${tpl.suffix}`,
        index: tpl.index,
        name: tpl.isBoss ? `Boss: ${w.subs[sIdx]}` : `${wid}.${sIdx + 1} ${w.subs[sIdx]}`,
        topicLabel: w.subs[sIdx],
        rooms: tpl.rooms,
        chests: tpl.chests,
        enemies: tpl.enemies,
        isBoss: tpl.isBoss
      }))
    };
  });
}

/* ============================================================================
   LINKE BIBLIOTHEKSSEITE: MATHEMATIK KLASSE 1 BIS 12 (ma_1 .. ma_12)
   ============================================================================ */
const MATH_RAW = {
  1: {
    subtitle: 'Zahlen bis 20, Formen, Geld & erste Muster (Niveau A)',
    worlds: [
      { title: 'Zahlenraum bis 20', theme: 'Zählen, Mengen erfassen & Zahlzerlegung', icon: '🔢',
        subs: ['Zahlen & Mengen bis 10', 'Vorgänger, Nachfolger & Zahlenstrahl', 'Verliebte Zahlen (Zerlegung bis 10)', 'Zahlen bis 20 & Bündeln', 'Wächter der Zwanziger-Tafel'] },
      { title: 'Plus & Minus bis 20', theme: 'Addieren, Subtrahieren & Rechengeschichten', icon: '➕',
        subs: ['Plusaufgaben im Raum bis 10', 'Minusaufgaben & Umkehraufgaben', 'Verdoppeln & Halbieren', 'Zehnerübergang Schritt für Schritt', 'Koloss der Rechenmauern'] },
      { title: 'Formen & Lage', theme: 'Grundformen, Körper & Musterfolgen', icon: '🔺',
        subs: ['Kreis, Dreieck, Quadrat & Rechteck', 'Lage im Raum (oben, unten, links, rechts)', 'Würfel, Quader & Kugel im Alltag', 'Geometrische Muster fortsetzen', 'Sphinx der Spiegelbilder'] },
      { title: 'Geld, Zeit & Würfelglück', theme: 'Münzen, Scheine, Tageszeiten & Strichlisten', icon: '🪙',
        subs: ['Cent-Münzen & Euro-Scheine', 'Einkaufen & Rückgeld bis 20 €', 'Tagesablauf, Wochentage & volle Stunden', 'Strichlisten & Würfelspiele', 'Schatzmeister der Münzen'] }
    ]
  },
  2: {
    subtitle: 'Zahlen bis 100, kleines Einmaleins, Längen & Uhrzeit (Niveau B)',
    worlds: [
      { title: 'Zahlenraum bis 100', theme: 'Zehner & Einer, Hundertertafel & Rechnen bis 100', icon: '💯',
        subs: ['Stellenwerte: Zehner & Einer', 'Orientierung auf der Hundertertafel', 'Plus & Minus ohne Zehnerübergang', 'Plus & Minus mit Zehnerübergang', 'Hüter des Hunderterfelds'] },
      { title: 'Das kleine Einmaleins', theme: 'Multiplikation, Kernaufgaben & Aufteilen', icon: '✖️',
        subs: ['Vom Plus zum Mal (Punktefelder)', 'Kernaufgaben (1er, 2er, 5er, 10er)', 'Schwierige Reihen & Tauschaufgaben', 'Teilen & Aufteilen als Umkehrung', 'Meister des Einmaleins'] },
      { title: 'Raum, Körper & Spiegel', theme: 'Würfelbauten, Symmetrie & rechte Winkel', icon: '🪞',
        subs: ['Ecken, Kanten & Flächen an Körpern', 'Würfelbauten & Baupläne', 'Faltwinkel & rechte Winkel entdecken', 'Achsensymmetrie & Spiegelachsen', 'Golem der Würfelburgen'] },
      { title: 'Längen, Uhr & Daten', theme: 'Meter & Zentimeter, Uhrzeiten & Säulendiagramme', icon: '📏',
        subs: ['Messen mit Meter (m) & Zentimeter (cm)', 'Uhrzeiten (halbe & viertel Stunden)', 'Zeitspannen & Kalender', 'Säulendiagramme & Zufallswürfel', 'Chronos der Sanduhren'] }
    ]
  },
  3: {
    subtitle: 'Zahlen bis 1.000, schriftliches Rechnen, Größen & Netze (Niveau B/C)',
    worlds: [
      { title: 'Zahlenraum bis 1.000', theme: 'Stellenwerttafel, Runden & Kopfrechnen', icon: '🏛️',
        subs: ['Hunderter, Zehner, Einer bis 1.000', 'Zahlenstrahl & Nachbarhunderter', 'Runden & Überschlagen', 'Halbschriftliches Plus & Minus', 'Wächter der Tausendertafel'] },
      { title: 'Schriftlich + / − & 1×1-Vertiefung', theme: 'Schriftliche Addition/Subtraktion & Punkt-vor-Strich', icon: '✍️',
        subs: ['Schriftliche Addition mit Übertrag', 'Schriftliche Subtraktion', 'Zehner-Einmaleins & Halbschriftlich Mal', 'Teilen mit Rest & Punkt-vor-Strich', 'Archon der Rechenregeln'] },
      { title: 'Körpernetze & Vierecke', theme: 'Würfelnetze, Senkrechte, Parallele & Umfang', icon: '📦',
        subs: ['Senkrechte & parallele Geraden', 'Haus der Vierecke (Rechteck, Quadrat)', 'Würfel- & Quadernetze erkennen', 'Umfang ebener Figuren auszählen', 'Baumeister der Netze'] },
      { title: 'Gewichte, Kilometer & Zufall', theme: 'Gramm/Kilogramm, km/mm & Wahrscheinlichkeit', icon: '⚖️',
        subs: ['Kilometer (km), Meter & Millimeter (mm)', 'Gramm (g), Kilogramm (kg) & Tonne (t)', 'Sekunden & Zeitspannen berechnen', 'Sicher, möglich, unmöglich & Kombis', 'Orakel der Glücksräder'] }
    ]
  },
  4: {
    subtitle: 'Zahlen bis 1 Million, schriftlich × / ÷, Hohlmaße & Diagramme (Niveau C)',
    worlds: [
      { title: 'Zahlen bis 1 Million', theme: 'Große Zahlen, Teilbarkeit & Quadratzahlen', icon: '🌟',
        subs: ['Stellenwerttafel bis 1.000.000', 'Ordnen, Nachbartausender & Runden', 'Teilbarkeitsregeln (2, 5, 10, 100)', 'Vielfache, Teiler & Quadratzahlen', 'Titan der Millionen'] },
      { title: 'Schriftlich Mal & Geteilt', theme: 'Schriftliche Multiplikation, Division & Klammern', icon: '🧮',
        subs: ['Schriftliche Multiplikation (einstellig)', 'Schriftliche Multiplikation (mehrstellig)', 'Schriftliche Division', 'Klammerregeln & Gleichungsrätsel', 'Koloss der Algorithmen'] },
      { title: 'Zirkel, Fläche & Maßstab', theme: 'Kreise, Symmetrie, Flächenauslegen & Pläne', icon: '🧭',
        subs: ['Kreise: Mittelpunkt, Radius & Durchmesser', 'Dreh- & Verschiebesymmetrie', 'Flächeninhalt & Einheitswürfel', 'Stadtpläne & Vergrößern/Verkleinern', 'Hüter des Zirkels'] },
      { title: 'Hohlmaße & Datenanalyse', theme: 'Liter & Milliliter, Sachaufgaben & Baumdiagramme', icon: '🧪',
        subs: ['Liter (l) & Milliliter (ml) umrechnen', 'Alltagsbrüche (1/2, 1/4, 3/4) bei Größen', 'Balkendiagramme & Tabellen vergleichen', 'Baumdiagramme & Gewinnchancen', 'Meister der Messbecher'] }
    ]
  },
  5: {
    subtitle: 'Natürliche Zahlen, Brüche-Einstieg, Winkel & Flächeninhalt (Niveau C/D)',
    worlds: [
      { title: 'Rechengesetze & Primzahlen', theme: 'Vorteilhaft rechnen, Potenzen & Teilbarkeit', icon: '🔢',
        subs: ['Kommutativ-, Assoziativ- & Distributivgesetz', 'Klammern & Potenzschreibweise', 'Teilbarkeitsregeln (3, 4, 6, 9, 25)', 'Primzahlen, ggT & kgV', 'Wächter der Primzahlen'] },
      { title: 'Brüche & Dezimalzahlen I', theme: 'Anteile verstehen, Erweitern, Kürzen & Ordnen', icon: '🍕',
        subs: ['Anteile vom Ganzen & gemischte Zahlen', 'Erweitern & Kürzen von Brüchen', 'Brüche am Zahlenstrahl ordnen', 'Dezimalzahlen in der Stellenwerttafel', 'Fürst der Bruchstreifen'] },
      { title: 'Winkel, Koordinaten & Quader', theme: 'Geodreieck, 1. Quadrant, Rechtecksfläche & Quader', icon: '📐',
        subs: ['Koordinatensystem (1. Quadrant)', 'Spitze, rechte & stumpfe Winkel messen', 'Umfang & Flächeninhalt von Rechtecken', 'Oberfläche & Volumen von Quadern', 'Golem der Quader'] },
      { title: 'Größen & Messwerte', theme: 'Flächen-/Raumeinheiten, Minimum, Maximum & Spannweite', icon: '📊',
        subs: ['Flächeneinheiten (mm² bis m²) umrechnen', 'Volumeneinheiten (cm³, dm³, m³, Liter)', 'Messwerte erheben & Diagramme', 'Minimum, Maximum & Spannweite', 'Chronist der Daten'] }
    ]
  },
  6: {
    subtitle: 'Bruch- & Dezimalrechnung, Winkelbeziehungen & Proportionalität (Niveau D)',
    worlds: [
      { title: 'Rechnen mit Brüchen', theme: 'Addition, Subtraktion, Multiplikation & Division', icon: '➗',
        subs: ['Gleichnamige & ungleichnamige Brüche +/−', 'Brüche vervielfachen & multiplizieren', 'Brüche dividieren (Kehrwert)', 'Brüche als Operatoren im Alltag', 'Erzmagier der Brüche'] },
      { title: 'Dezimalzahlen & Gleichungen', theme: 'Rechnen mit Kommazahlen, Runden & Terme', icon: '🎯',
        subs: ['Dezimalzahlen addieren & subtrahieren', 'Dezimalzahlen multiplizieren & dividieren', 'Brüche in Dezimalzahlen umwandeln', 'Terme mit Variablen & einfache Gleichungen', 'Wächter des Kommas'] },
      { title: 'Winkelsätze, Dreiecke & Kongruenz', theme: 'Scheitel-/Stufenwinkel, Dreiecksarten & Spiegelung', icon: '📏',
        subs: ['Scheitel-, Neben-, Stufen- & Wechselwinkel', 'Innenwinkelsumme & Dreiecksarten', 'Spiegelung, Drehung & Verschiebung', 'Schrägbilder & Netze von Prismen', 'Herrscher der Winkel'] },
      { title: 'Dreisatz & Relative Häufigkeit', theme: 'Direkte Proportionalität & Zufallsversuche', icon: '🎲',
        subs: ['Zuordnungen in Tabellen & Graphen', 'Direkte Proportionalität & Dreisatz', 'Relative Häufigkeit als Bruch & Kommazahl', 'Einstufige Zufallsexperimente vergleichen', 'Meister des Zufalls'] }
    ]
  },
  7: {
    subtitle: 'Rationale Zahlen, Prozentrechnung, Terme/Gleichungen & Dreiecke (Niveau E)',
    worlds: [
      { title: 'Rationale Zahlen', theme: 'Negative Zahlen, Betrag & alle 4 Grundrechenarten', icon: '🌡️',
        subs: ['Negative Zahlen, Betrag & Zahlengerade', 'Addieren & Subtrahieren rationaler Zahlen', 'Multiplizieren & Dividieren mit Vorzeichen', 'Koordinatensystem in allen 4 Quadranten', 'Frostkoloss der Zahlengeraden'] },
      { title: 'Proportionalität & Prozentrechnung', theme: 'Antiproportionalität, Prozentsatz, Grundwert & Zinsen', icon: '％',
        subs: ['Direkt vs. indirekt proportional (Dreisatz)', 'Brüche, Dezimalzahlen & Prozente', 'Prozentwert, Grundwert & Prozentsatz', 'Rabatt, Mehrwertsteuer & Jahreszinsen', 'Schatzmeister der Prozente'] },
      { title: 'Terme & Lineare Gleichungen', theme: 'Termumformungen & Äquivalenzumformungen', icon: '⚖️',
        subs: ['Terme aufstellen & Werte berechnen', 'Terme zusammenfassen & Klammern', 'Äquivalenzumformungen linearer Gleichungen', 'Verhältnisgleichungen & Sachprobleme', 'Alchemist der Gleichungen'] },
      { title: 'Dreieckskonstruktion & Statistik', theme: 'Kongruenzsätze, Satz des Thales, Mittelwerte & Laplace', icon: '📐',
        subs: ['Kongruenzsätze (SSS, SWS, WSW, SSWg)', 'Besondere Linien im Dreieck & Satz des Thales', 'Arithmetisches Mittel, Median & Kreisdiagramm', 'Laplace-Wahrscheinlichkeit & Baumdiagramme', 'Architekt der Dreiecke'] }
    ]
  },
  8: {
    subtitle: 'Lineare Funktionen, LGS, Binomische Formeln, Flächen & Prismen (Niveau F)',
    worlds: [
      { title: 'Terme, Klammern & Binome', theme: 'Ausmultiplizieren, Faktorisieren & Zehnerpotenzen', icon: '🧩',
        subs: ['Klammern ausmultiplizieren & ausklammern', 'Die drei binomischen Formeln', 'Zehnerpotenzen & Einheitenvorsätze', 'Gleichungen mit Klammern & Formeln umstellen', 'Meister der Binome'] },
      { title: 'Lineare Funktionen & LGS', theme: 'Steigung m, y-Achsenabschnitt & Gleichungssysteme', icon: '📈',
        subs: ['Lineare Funktionen y = m·x + b & Steigung', 'Nullstellen & Funktionsgleichung aus 2 Punkten', 'Lineare Gleichungssysteme grafisch lösen', 'LGS rechnerisch (Gleichsetzungs-/Einsetzungsverfahren)', 'Wächter der Geraden'] },
      { title: 'Flächen, Kreis & Zylinder', theme: 'Vielecke, Kreiszahl π, Prismen & Kreiszylinder', icon: '⭕',
        subs: ['Flächeninhalt von Dreieck, Parallelogramm & Trapez', 'Kreisumfang & Kreisfläche mit π', 'Volumen & Oberfläche gerader Prismen', 'Volumen & Oberfläche des Kreiszylinders', 'Hüter der Kreiszahl Pi'] },
      { title: 'Boxplots & Zweistufiger Zufall', theme: 'Klassierte Daten, Quartile & Pfadregeln', icon: '🎲',
        subs: ['Boxplots, Median & Quartile lesen', 'Manipulationen in Diagrammen entlarven', 'Zweistufige Zufallsexperimente & Pfadregeln', 'Gegenereignis & Simulationen', 'Orakel der Pfade'] }
    ]
  },
  9: {
    subtitle: 'Reelle Zahlen, Quadratische Funktionen, Pythagoras & Körper (Niveau G)',
    worlds: [
      { title: 'Wurzeln & Potenzgesetze', theme: 'Irrationale Zahlen, Quadratwurzeln & ganze Exponenten', icon: '√',
        subs: ['Quadratwurzeln & reelle Zahlen ℝ', 'Rechnen mit Wurzeln & Wurzelgesetze', 'Potenzen mit negativen Exponenten (a⁻ⁿ)', 'Potenzgesetze & wissenschaftliche Schreibweise', 'Wächter der Wurzeln'] },
      { title: 'Quadratische Funktionen & Gleichungen', theme: 'Scheitelpunktform, Normalform & p-q-Formel', icon: '🏹',
        subs: ['Normalparabel, Streckung & Verschiebung', 'Scheitelpunktform & allgemeine Form', 'Quadratische Gleichungen & p-q-Formel', 'Schnittpunkte & Wurfparabel-Modellierung', 'Fürst der Parabeln'] },
      { title: 'Pythagoras, Ähnlichkeit & Pyramide', theme: 'Strahlensätze, Satz des Pythagoras, Kegel & Kugel', icon: '🔺',
        subs: ['Maßstab, Ähnlichkeit & Strahlensätze', 'Satz des Pythagoras in Ebene & Raum', 'Volumen & Oberfläche von Pyramide & Kegel', 'Volumen & Oberfläche der Kugel', 'Titan des Pythagoras'] },
      { title: 'Vierfeldertafel & Bedingte Wahrscheinlichkeit', theme: 'Kombinatorik, Urnenmodell & Vierfeldertafeln', icon: '🎯',
        subs: ['Zählprinzip, Fakultät & mit/ohne Zurücklegen', 'Vierfeldertafeln & relative Häufigkeiten', 'Bedingte Wahrscheinlichkeit im Baumdiagramm', 'Statistische Studien kritisch bewerten', 'Meister der Vierfeldertafel'] }
    ]
  },
  10: {
    subtitle: 'Trigonometrie, Exponentialfunktionen, Logarithmus & Änderungsraten (Niveau H)',
    worlds: [
      { title: 'Potenzfunktionen & Exponentialwachstum', theme: 'Rationale Exponenten, Zinseszins & Logarithmus', icon: '🚀',
        subs: ['Potenzfunktionen & n-te Wurzeln (a^(c/d))', 'Exponentialfunktionen y = a·bˣ (Wachstum/Zerfall)', 'Logarithmus & Exponentialgleichungen lösen', 'Umkehrfunktionen zu Potenz & Exponential', 'Herrscher des Wachstums'] },
      { title: 'Trigonometrie & Sinusfunktionen', theme: 'Sinus/Kosinus/Tangens, Sinussatz & Bogenmaß', icon: '🌊',
        subs: ['Sinus, Kosinus & Tangens am rechtwinkligen Dreieck', 'Sinussatz & Kosinussatz in beliebigen Dreiecken', 'Einheitskreis & Umrechnung Grad- / Bogenmaß', 'Periodische Funktionen y = a·sin(b·x + c) + d', 'Wächter der Wellen'] },
      { title: 'Schiefe Körper & Änderungsraten', theme: 'Prinzip von Cavalieri, Sekanten- & Tangentensteigung', icon: '🏔️',
        subs: ['Prinzip von Cavalieri & schiefe Körper', 'Zusammengesetzte Körper & Differenzkörper', 'Mittlere Änderungsrate (Differenzenquotient)', 'Lokale Änderungsrate & grafisches Ableiten', 'Pionier der Tangenten'] },
      { title: 'Kombinatorik & Simulation', theme: 'Binomialkoeffizient, Gesetz der großen Zahlen & LGS (3×3)', icon: '🧬',
        subs: ['Lineare Gleichungssysteme mit 3 Variablen', 'Binomialkoeffizient & Lottomodelle', 'Gesetz der großen Zahlen & Simulationen', 'Streuung & Prognosen aus Wahrscheinlichkeiten', 'Großmeister des MSA & Übergangs'] }
    ]
  },
  11: {
    subtitle: 'Oberstufe I (Q1 & Q2): Differentialrechnung, Integralrechnung & Wahrscheinlichkeit',
    worlds: [
      { title: 'Differentialrechnung Grundlagen (Q1)', theme: 'Grenzwert, Ableitungsregeln & Tangenten', icon: '📉',
        subs: ['Mittlere & lokale Änderungsrate (Ableitungsbegriff)', 'Potenz-, Faktor- & Summenregel', 'Ableitung der natürlichen Exponentialfunktion eˣ', 'Produkt- & Kettenregel', 'Tangenten- & Normalengleichungen (Boss)'] },
      { title: 'Kurvendiskussion & Extremwerte (Q1)', theme: 'Monotonie, Extrema, Wendepunkte & Rekonstruktion', icon: '⛰️',
        subs: ['Monotonie & notwendige/hinreichende Extremwertbedingung', 'Krümmungsverhalten & Wendepunkte', 'Zusammenhang von f, f\' und f\'\' am Graphen', 'Steckbriefaufgaben (Rekonstruktion) & Extremalprobleme', 'Archon der Analysis'] },
      { title: 'Integralrechnung (Q2)', theme: 'Bestandsrekonstruktion, Stammfunktionen & Hauptsatz', icon: '∫',
        subs: ['Orientierter Flächeninhalt & Bestandsrekonstruktion', 'Stammfunktionen & Integrationsregeln', 'Hauptsatz der Differential- und Integralrechnung', 'Flächen zwischen zwei Funktionsgraphen', 'Hüter des Integrals'] },
      { title: 'Wahrscheinlichkeitsrechnung (Q2)', theme: 'Unabhängigkeit, Zufallsgrößen & Erwartungswert', icon: '🎲',
        subs: ['Bedingte Wahrscheinlichkeit & stochastische Unabhängigkeit', 'Urnenmodelle & Kombinatorik in der Stochastik', 'Zufallsgrößen, Erwartungswert μ & Standardabweichung σ', 'Bernoulli-Ketten & Formel von Bernoulli', 'Orakel der Verteilungen'] }
    ]
  },
  12: {
    subtitle: 'Oberstufe II (Q3 & Q4): Analytische Geometrie, Binomialverteilung & Abitur-Synthese',
    worlds: [
      { title: 'Vektoren & Geraden im Raum (Q3)', theme: '3D-Koordinaten, Kollinearität & Skalarprodukt', icon: '🧭',
        subs: ['Punkte, Ortsvektoren & Vektoraddition im ℝ³', 'Betrag eines Vektors, Mittelpunkte & Kollinearität', 'Geradengleichungen in Parameterform & Spurpunkte', 'Lagebeziehungen zweier Geraden & Skalarprodukt (Winkel)', 'Wächter des Vektorraums'] },
      { title: 'Ebenen, Lage & Abstände (Q3)', theme: 'Parameter-/Koordinatenform, Schnitt & Abstandsmessung', icon: '💠',
        subs: ['Ebenen in Parameter-, Normalen- & Koordinatenform', 'Lagebeziehung Gerade–Ebene & Durchstoßpunkte', 'Lagebeziehung Ebene–Ebene & Schnittgeraden', 'Abstände (Punkt–Ebene, Punkt–Gerade) & LGS-Gauß', 'Titan der Raumgeometrie'] },
      { title: 'Beurteilende Statistik (Q4)', theme: 'Binomialverteilung, Sigma-Regeln & Hypothesentests', icon: '📊',
        subs: ['Kumulierte Binomialverteilung, μ & σ', 'k-σ-Intervalle & Prognoseintervalle', 'Signifikanztest & Einseitiger Hypothesentest', 'Fehler 1. und 2. Art sowie Glockenkurve (Normalverteilung)', 'Richter der Signifikanz'] },
      { title: 'Abitur-Synthese (Q4)', theme: 'Funktionenscharen, Wachstumsmodelle & Vernetzung', icon: '👑',
        subs: ['Funktionenscharen & Ortskurven markanter Punkte', 'Zusammengesetzte e-Funktionen & Asymptoten', 'Uneigentliche Integrale & Rotationskörper', 'Vernetzte Abitur-Modellierung (Analysis, Vektoren, Stochastik)', 'Großmeister des Abiturs'] }
    ]
  }
};

/* ============================================================================
   RECHTE BIBLIOTHEKSSEITE: SACHUNTERRICHT (1–4), NAWI (5–6) & PHYSIK (7–12)
   ============================================================================ */
const PHYSICS_RAW = {
  1: {
    subjectDisplay: 'Sachunterricht',
    subtitle: 'Sinne, Jahreszeiten, Wasser im Alltag & Verkehr (Niveau A)',
    worlds: [
      { title: 'Körper & fünf Sinne (Kind)', theme: 'Sehen, Hören, Fühlen, Gesundheit & Miteinander', icon: '👁️',
        subs: ['Unsere fünf Sinne entdecken', 'Sehen mit Licht & Hören von Geräuschen', 'Körperteile, Bewegung & gesundes Frühstück', 'Gefühle, Freundschaft & Klassenregeln', 'Hüter der Sinne'] },
      { title: 'Tag, Nacht & Jahreszeiten (Zeit)', theme: 'Tageslauf, Wochentage, Monate & Natur im Jahreskreis', icon: '四季',
        subs: ['Tag und Nacht im Wechsel', 'Wochentage, Monate & Jahreskreis', 'Frühling & Sommer: Pflanzen wachsen', 'Herbst & Winter: Tiere bereiten sich vor', 'Wächter der Jahresuhr'] },
      { title: 'Wasser & Wetter entdecken (Wasser)', theme: 'Regen, Eis, Schwimmen & Sinken', icon: '💧',
        subs: ['Wasser mit allen Sinnen erforschen', 'Fest, flüssig: Eis schmilzt & Wasser gefriert', 'Was schwimmt, was sinkt im Wasser?', 'Wetter beobachten: Sonne, Wolken, Wind & Regen', 'Geist der Quelle'] },
      { title: 'Unterwegs & Dinge rollen (Rad)', theme: 'Schulweg, Rollen, Gleichgewicht & Reflektoren', icon: '🚲',
        subs: ['Sicher auf dem Schulweg & Verkehrszeichen', 'Was rollt, was rutscht? Räder im Alltag', 'Gleichgewicht halten & Wippen', 'Sehen und gesehen werden: Helle Kleidung & Reflektoren', 'Meister der Räder'] }
    ]
  },
  2: {
    subjectDisplay: 'Sachunterricht',
    subtitle: 'Tiere & Pflanzen, Wohnen/Bauen, Markt & Zeitmessung (Niveau B)',
    worlds: [
      { title: 'Tiere & Lebensräume (Tier)', theme: 'Haustiere, Wildtiere, Körperbau & Dinosaurier', icon: '🐾',
        subs: ['Säugetiere, Vögel, Fische & Insekten', 'Tiere in Wald, Wiese & Teich', 'Haustiere vs. Nutztiere & artgerechte Haltung', 'Spuren der Vergangenheit: Dinosaurier', 'Hüter der Tierwelt'] },
      { title: 'Pflanzen, Markt & Ernährung (Markt)', theme: 'Keimung, Obst/Gemüse, Waagen & Einkauf', icon: '🍎',
        subs: ['Vom Samen zur Pflanze (Keimbedingungen)', 'Obst, Gemüse & Saisonkalender', 'Wochenmarkt, Supermarkt & Wiegen mit der Waage', 'Ernährungspyramide & Abfall vermeiden', 'Wächter der Ernte'] },
      { title: 'Häuser, Baustoffe & Stabilität (Wohnen)', theme: 'Materialien, Brücken/Türme & Wohnen früher/heute', icon: '🏠',
        subs: ['Wohnen früher (Steinzeit, Mittelalter) & heute', 'Baustoffe prüfen: Holz, Stein, Metall, Glas', 'Stabil bauen: Mauern, Türme & Brücken', 'Woher kommen Wasser & Wärme im Haus?', 'Baumeister der Brücken'] },
      { title: 'Uhren, Kalender & Magnet-Spiele (Zeit/Rad)', theme: 'Sanduhr, Sonnenuhr, Magnetkraft & Erfindungen', icon: '🧭',
        subs: ['Zeit messen: Sanduhr, Sonnenuhr & Räderuhr', 'Magnete im Alltag: Was wird angezogen?', 'Einfache Werkzeuge & Hebel nutzen', 'Berühmte Erfindungen der Menschheit', 'Chronist der Erfinder'] }
    ]
  },
  3: {
    subjectDisplay: 'Sachunterricht',
    subtitle: 'Wasserkreislauf, Feuer, Stromkreis & Kartenkunde (Niveau B/C)',
    worlds: [
      { title: 'Wasserkreislauf & Auftrieb (Wasser)', theme: 'Verdunsten, Kondensieren, Trinkwasser & Wasserkraft', icon: '🌊',
        subs: ['Verdunsten, Verdampfen & Kondensieren', 'Der natürliche Wasserkreislauf & Grundwasser', 'Auftrieb, Verdrängung & warum Schiffe schwimmen', 'Vom Wasserrad über das Wasserwerk zum Wasserhahn', 'Titan der Gezeiten'] },
      { title: 'Feuer, Wärme & Thermometer (Wohnen/Erde)', theme: 'Verbrennungsdreieck, Brandschutz & Temperaturmessung', icon: '🔥',
        subs: ['Nutzen & Gefahren des Feuers', 'Was braucht Feuer? (Brennstoff, Sauerstoff, Zündwärme)', 'Feuerwehr, Notruf 112 & sicheres Löschen', 'Temperaturen mit dem Thermometer messen', 'Wächter der Flamme'] },
      { title: 'Stromkreis & Fahrradlampe (Rad)', theme: 'Batterie, Schalter, Leiter & Nichtleiter', icon: '💡',
        subs: ['Geschlossener Stromkreis mit Batterie & Lämpchen', 'Schalter bauen & Stromwege verstehen', 'Elektrische Leiter & Isolatoren testen', 'Dynamo, Akku & Sicherheit im Umgang mit Strom', 'Meister der Funken'] },
      { title: 'Karten, Kompass & Heimatregion (Erde)', theme: 'Himmelsrichtungen, Maßstab & Berlin/Brandenburg', icon: '🗺️',
        subs: ['Vom Luftbild zur Karte & Legenden lesen', 'Himmelsrichtungen & Orientierung mit dem Kompass', 'Unser Bundesland: Berlin & Brandenburg entdecken', 'Landschaftsformen, Naturschutz & Ökologie', 'Kartograph des Nordsterns'] }
    ]
  },
  4: {
    subjectDisplay: 'Sachunterricht',
    subtitle: 'Sonnensystem, Fahrradtechnik, Schall/Licht & Energie (Niveau C)',
    worlds: [
      { title: 'Erde, Mond & Sonnensystem (Erde)', theme: 'Erdrotation, Planeten, Atmosphäre & Klima', icon: '🌍',
        subs: ['Erdrotation (Tag/Nacht) & Erdumlaufdauer (Jahr)', 'Mondphasen, Sonne & die 8 Planeten', 'Aufbau der Erde, Luft & Atmosphäre', 'Klima, Treibhauseffekt & Klimaschutz', 'Astronom des Kosmos'] },
      { title: 'Fahrradtechnik & Mobilität (Rad)', theme: 'Kettenantrieb, Bremsen, Reibung & Radfahrprüfung', icon: '⚙️',
        subs: ['Das verkehrssichere Fahrrad im Check', 'Kraftübertragung: Pedale, Zahnräder & Kette', 'Bremsen, Reifenprofil & Reibung', 'Vorfahrtsregeln & nachhaltige Verkehrsmittel', 'Konstrukteur der Zahnräder'] },
      { title: 'Licht, Schatten & Schall (Erkennen)', theme: 'Schattenwurf, Spiegelung, Schallwellen & Ohr', icon: '🔦',
        subs: ['Lichtquellen & geradlinige Ausbreitung', 'Wie entstehen Schatten & Halbschatten?', 'Reflexion am Spiegel & Linsenlupe', 'Schall durch Schwingungen & Schutz des Gehörs', 'Hüter des Prismas'] },
      { title: 'Energie, Ressourcen & Weltmarkt (Markt/Wohnen)', theme: 'Erneuerbare Energien, Recycling & globale Wege', icon: '🌱',
        subs: ['Energieformen im Haus: Strom, Wärme, Bewegung', 'Sonne, Wind & Wasser als erneuerbare Energien', 'Mülltrennung, Recycling & Rohstoffkreislauf', 'Globale Transportwege, fairer Handel & Kinderrechte', 'Wächter der Einen Welt'] }
    ]
  },
  5: {
    subjectDisplay: 'NaWi / Physik',
    subtitle: 'Naturwissenschaften 5: Stoffe, Sonne/Wetter, Magnete & Licht',
    worlds: [
      { title: 'Stoffe & Stoffeigenschaften', theme: 'Masse, Volumen, Dichte, Löslichkeit & Trennverfahren', icon: '🧪',
        subs: ['Messen von Länge, Masse & Volumen', 'Stoffeigenschaften: Härte, Wärmeleitung & Löslichkeit', 'Schwimmen, Schweben, Sinken (Dichte-Idee)', 'Gemische trennen: Filtrieren, Sieben & Eindampfen', 'Alchemist der Materie'] },
      { title: 'Sonne, Wetter & Jahreszeiten', theme: 'Sonnenstand, Temperaturkurven, Wind & Wolken', icon: '☀️',
        subs: ['Sonnenstand & Einfallswinkel im Jahreslauf', 'Temperaturmessung & Auswertung von Wetterdaten', 'Wie entsteht Wind? (Warme & kalte Luft)', 'Niederschlag, Wolkenbildung & Wetterkarte', 'Wächter der Atmosphäre'] },
      { title: 'Magnetismus & Kompass', theme: 'Magnetpole, ferromagnetische Stoffe & Erdmagnetfeld', icon: '🧲',
        subs: ['Ferromagnetische Stoffe (Eisen, Nickel, Kobalt)', 'Nord- & Südpol: Anziehung und Abstoßung', 'Magnetische Wirkung durch Stoffe & Feldlinienbild', 'Das Erdmagnetfeld & Navigation mit dem Kompass', 'Golem der Magnetpole'] },
      { title: 'Licht, Schatten & Sehen', theme: 'Lichtstrahlen, Finsternisse & Lochkamera', icon: '🌘',
        subs: ['Selbstleuchtende & beleuchtete Körper', 'Lochkamera & geradliniger Lichtweg', 'Kernschatten & Halbschatten bei zwei Lampen', 'Mondphasen sowie Sonnen- & Mondfinsternis', 'Meister der Finsternis'] }
    ]
  },
  6: {
    subjectDisplay: 'NaWi / Physik',
    subtitle: 'Naturwissenschaften 6: Stromkreise, Schall, Bewegung & Technik',
    worlds: [
      { title: 'Elektrische Stromkreise', theme: 'Reihen-/Parallelschaltung, Stromwirkungen & Sicherheit', icon: '🔋',
        subs: ['Schaltsymbole & einfache Schaltpläne zeichnen', 'UND-, ODER- & Wechselschaltung', 'Reihenschaltung vs. Parallelschaltung von Lampen', 'Wärme-, Licht- & magnetische Wirkung des Stroms', 'Wächter der Schaltpläne'] },
      { title: 'Akustik: Schall & Hören', theme: 'Schwingungen, Tonhöhe, Lautstärke & Schallgeschwindigkeit', icon: '🔊',
        subs: ['Schallentstehung durch mechanische Schwingungen', 'Tonhöhe (Frequenz) & Lautstärke (Amplitude)', 'Schallausbreitung in Luft, Wasser & Festkörpern', 'Schallgeschwindigkeit, Echo & Lärmschutz', 'meister der Schallwellen'] },
      { title: 'Bewegung zu Wasser, Land & Luft', theme: 'Geschwindigkeit, Stromlinienform & Auftrieb', icon: '🦅',
        subs: ['Schneller oder langsamer? Weg & Zeit messen', 'Reibung & Luft-/Wasserwiderstand (Stromlinienform)', 'Auftrieb im Wasser & im Luftmeer (Heißluftballon)', 'Antriebsprinzipien in Natur & Technik (Rückstoß)', 'Pionier der Lüfte'] },
      { title: 'Energie & einfache Maschinen', theme: 'Energiewandler, Hebel, Rollen & Wärmedämmung', icon: '⚙️',
        subs: ['Energieformen & Energieumwandlungsketten', 'Kräfte sparen mit Rollen & schiefer Ebene', 'Wärmedämmung bei Tieren (Fell/Federn) & Häusern', 'Nachhaltige Energieversorgung der Zukunft', 'Hüter der Energieketten'] }
    ]
  },
  // KLASSE 7: EXAKT DEINE BESTEHENDEN 4 WELTEN & 20 UNTERLEVEL AUS state.js!
  7: {
    subjectDisplay: 'Physik',
    subtitle: 'Thermodynamik I & II • Kräfte, Hooke & Hebelgesetz',
    worlds: [
      { title: 'Thermodynamik I', theme: 'Temperatur, Ausdehnung & Teilchenmodell', icon: '🌡️',
        subs: ['Dorf der Skalen (Celsius & Kelvin)', 'Brücke der Ausdehnung', 'Bimetall-Schmiede', 'See der Anomalie (4 °C)', 'Roter Thermik-Koloss'] },
      { title: 'Thermodynamik II', theme: 'Wärmeübertragung & Phasenübergänge', icon: '🔥',
        subs: ['Kupferpfad der Wärmeleitung', 'Schlucht der Konvektion', 'Tempel der Wärmestrahlung', 'Nebelgrotte der Kondensation', 'Hellebarden-Satyr der Glut'] },
      { title: 'Kräfte I', theme: 'Kraftwirkungen, Messung & Gewichtskraft', icon: '⚖️',
        subs: ['Hain der 1-Newton-Tafel', 'Halle der Verformung', 'Turm der Federkraftmesser', 'Krater der Gravitation', 'Panzer-Riesenkrabbe von Hooke'] },
      { title: 'Kräfte II', theme: 'Reibung, Gleichgewicht & Hebelgesetz', icon: '⚙️',
        subs: ['Pfad der Haft- & Rollreibung', 'Brücke des Kräftegleichgewichts', 'Hof der Wechselwirkung', 'Hebelwerk des Archimedes', 'Mechanik-Skorpionkönigin'] }
    ]
  },
  8: {
    subjectDisplay: 'Physik',
    subtitle: 'Optik & Brechung • Druck & Auftrieb • Strom, Spannung, Widerstand • Arbeit & Leistung',
    worlds: [
      { title: 'Optik: Spiegelung, Brechung & Linsen', theme: 'Reflexionsgesetz, Totalreflexion, Linsen & Auge', icon: '🔍',
        subs: ['Reflexionsgesetz & Spiegelbilder', 'Lichtbrechung beim Übergang Luft–Wasser/Glas', 'Totalreflexion & Glasfaserleiter', 'Sammellinsen, Brennpunkt & das menschliche Auge', 'Wächter der Linsen'] },
      { title: 'Druck in Flüssigkeiten & Gasen', theme: 'Auflagedruck p = F/A, Schweredruck & Archimedes-Auftrieb', icon: '🤿',
        subs: ['Auflagedruck p = F / A im Alltag', 'Kolbendruck & hydraulische Anlagen', 'Schweredruck in der Tiefe & Luftdruck', 'Archimedisches Prinzip: Auftriebskraft & Dichte', 'Koloss der Tiefsee'] },
      { title: 'Elektrische Grundgrößen (I, U, R)', theme: 'Ladung, Stromstärke, Spannung & Ohm’sches Gesetz', icon: '⚡',
        subs: ['Elektrische Ladung & Stromstärke I (Ampere)', 'Elektrische Spannung U (Volt) als Antrieb', 'Elektrischer Widerstand R & Ohm’sches Gesetz', 'Knoten- & Maschenregel in Reihen-/Parallelschaltung', 'Archon des Widerstandes'] },
      { title: 'Mechanische Arbeit, Energie & Leistung', theme: 'W = F·s, Lage-/Bewegungsenergie, Leistung P & Wirkungsgrad', icon: '🏗️',
        subs: ['Mechanische Arbeit W = F · s (Hub-, Spann-, Reibungsarbeit)', 'Potenzielle & kinetische Energie + Energieerhaltung', 'Mechanische Leistung P = W / t (Watt)', 'Goldene Regel der Mechanik & Wirkungsgrad η', 'Titan der Maschinen'] }
    ]
  },
  // KLASSE 9: EXAKT DEINE BESTEHENDEN 4 WELTEN & 20 UNTERLEVEL AUS state.js!
  9: {
    subjectDisplay: 'Physik',
    subtitle: 'Kinematik & Dynamik • Elektromagnetismus, Motor & Induktion',
    worlds: [
      { title: 'Bewegung I', theme: 'Gleichförmige Bewegung, v = s/t & Diagramme', icon: '🏃',
        subs: ['Pfad der Geschwindigkeit (m/s & km/h)', 'Brücke des Weg-Zeit-Gesetzes', 'Wald der t-s- & t-v-Diagramme', 'Kreuzung der Überholmanöver', 'Chronos-Koloss der Kinematik'] },
      { title: 'Bewegung II', theme: 'Beschleunigung a, Bremsweg & Freier Fall', icon: '🚀',
        subs: ['Piste der Beschleunigung (a = Δv/Δt)', 'Canyon des Brems- & Anhaltewegs', 'Schlucht des freien Falls (g = 9,81 m/s²)', 'Arena von Trägheit & Dynamik (F = m·a)', 'Galileis Beschleunigungs-Satyr'] },
      { title: 'Elektromagnetismus I', theme: 'Magnetfelder, Spulen, Lorentzkraft & E-Motor', icon: '🧲',
        subs: ['Feld der Kompassnadeln & Pole', 'Oersteds Stromleiter & Elektromagnete', 'Krater der Drei-Finger-Regel (Lorentzkraft)', 'Kommutator-Halle des Elektromotors', 'Magnet-Panzerkrabbe von Lorentz'] },
      { title: 'Elektromagnetismus II', theme: 'Induktion, Lenz’sche Regel, Generator & Trafo', icon: '⚡',
        subs: ['Hof der Induktionsspannung', 'Brücke der Lenz’schen Regel', 'Turbinenwerk des Wechselstrom-Generators', 'Umspannwerk der Transformatoren', 'Faradays Hochspannungs-Königin'] }
    ]
  },
  10: {
    subjectDisplay: 'Physik',
    subtitle: 'Schwingungen & Wellen • Radioaktivität & Kernphysik • Elektrische Energie & Halbleiter',
    worlds: [
      { title: 'Mechanische Schwingungen & Wellen', theme: 'Fadenpendel, Resonanz, Wellenlänge λ & c = λ·f', icon: '〰️',
        subs: ['Kenngrößen einer Schwingung (T, f, Amplitude)', 'Feder- & Fadenpendel, Dämpfung & Resonanz', 'Transversal- & Longitudinalwellen (c = λ · f)', 'Reflexion, Brechung, Beugung & Interferenz', 'Herrscher der Resonanz'] },
      { title: 'Atomaufbau & Radioaktivität', theme: 'Kern-Hülle-Modell, α-/β-/γ-Strahlung & Halbwertszeit', icon: '☢️',
        subs: ['Rutherfords Streuversuch, Isotope & Nuklidkarte', 'Alpha-, Beta- & Gammastrahlung im Vergleich', 'Zählrohr, Abschirmung & Ionisationswirkung', 'Zerfallsgesetz & Halbwertszeit T₁/₂', 'Wächter der Isotope'] },
      { title: 'Kernenergie & Strahlenschutz', theme: 'Kernspaltung, Kernfusion, Äquivalentdosis & Medizin', icon: '⚛️',
        subs: ['Kernspaltung, Kettenreaktion & Kernkraftwerk', 'Kernfusion in der Sonne & Massendefekt (E = m·c²)', 'Aktivität (Bq), Äquivalentdosis (Sv) & Strahlenschutz', 'Strahlung in Medizin, Technik & C14-Methode', 'Koloss der Kernkräfte'] },
      { title: 'Elektrische Leistung, Kraftwerke & Halbleiter', theme: 'P = U·I, Verbundnetz, Diode, Solarzelle & Klimaphysik', icon: '☀️',
        subs: ['Elektrische Leistung P = U · I & Energie (kWh)', 'Kraftwerkstypen, Hochspannungsnetz & Wirkungsgrad', 'Halbleiter, Diode, LED & Photovoltaik-Solarzelle', 'Strahlungshaushalt der Erde & Treibhauseffekt', 'Meister der Energiewende'] }
    ]
  },
  11: {
    subjectDisplay: 'Physik',
    subtitle: 'Oberstufe I (Q1 & Q2): Elektrisches & Magnetisches Feld • Ladungsträger • Schwingkreis & Wellen',
    worlds: [
      { title: 'Das Elektrische Feld (Q1)', theme: 'Feldstärke E, Plattenkondensator, Kapazität C & Feldenergie', icon: '⚡',
        subs: ['Coulomb-Gesetz & elektrische Feldstärke E = F / q', 'Homogenes Feld im Plattenkondensator (E = U / d)', 'Kapazität C = Q / U, Dielektrikum & Feldenergie', 'Auf- und Entladekurven eines Kondensators over R', 'Archon der Elektrostatik'] },
      { title: 'Geladene Teilchen in E- & B-Feldern (Q1)', theme: 'Elektronenstrahl, Flussdichte B, Kreisbahn & Wien-Filter', icon: '🌀',
        subs: ['Beschleunigung & Querablenkung im E-Feld', 'Magnetische Flussdichte B & Lorentzkraft F_L = q·v·B', 'Kreisbahn im B-Feld & spezifische Ladung e / m', 'Geschwindigkeitsfilter (Wien) & Hall-Effekt', 'Titan des Zyklotrons'] },
      { title: 'Induktion & Elektromagnetischer Schwingkreis (Q2)', theme: 'Induktionsgesetz, Selbstinduktion, Thomson-Gleichung & Dipol', icon: '📡',
        subs: ['Magnetischer Fluss Φ & allgemeines Induktionsgesetz', 'Wechselstrom, Selbstinduktion & Induktivität L', 'Elektromagnetischer Schwingkreis & Thomson-Formel', 'Hertz’scher Dipol & elektromagnetische Wellen', 'Wächter der Frequenzen'] },
      { title: 'Wellenoptik & Spektren (Q2)', theme: 'Huygens, Doppelspalt, optisches Gitter & Polarisation', icon: '🌈',
        subs: ['Huygens’sches Prinzip & Interferenzbedingung', 'Doppelspalt-Experiment & Wellenlängenbestimmung', 'Beugung am optischen Gitter & Einzeltspalt', 'Polarisation, Dispersion & elektromagnetisches Spektrum', 'Hüter der Interferenz'] }
    ]
  },
  12: {
    subjectDisplay: 'Physik',
    subtitle: 'Oberstufe II (Q3 & Q4): Quantenphysik • Atomhülle & Röntgen • Kernphysik & Relativität',
    worlds: [
      { title: 'Quantenobjekt Photon & Elektron (Q3)', theme: 'Photoeffekt, Planck’sches Wirkungsquantum h & de-Broglie', icon: '✨',
        subs: ['Äußerer lichtelektrischer Effekt & Gegenfeldmethode', 'Einstein-Gleichung, Planck-Konstante h & Austrittsarbeit', 'Photonenmasse, Impuls & Compton-Effekt', 'De-Broglie-Wellenlänge, Elektronenbeugung & Unschärfe', 'Orakel der Quanten'] },
      { title: 'Atomhülle, Spektrallinien & Laser (Q3)', theme: 'Franck-Hertz, Energieniveaus, Wasserstoffspektrum & Röntgen', icon: '🔬',
        subs: ['Linienspektren, Balmer-Serie & Bohr’sche Postulate', 'Energieniveauschema & Franck-Hertz-Versuch', 'Potenzialtopf-Modell & Funktionsprinzip des Lasers', 'Röntgenbremsspektrum, charakteristische Linien & Bragg', 'Meister der Spektren'] },
      { title: 'Kern- & Elementarteilchenphysik (Q4)', theme: 'Bindungsenergie, Zerfallsreihen, Tunneleffekt & Standardmodell', icon: '⚛️',
        subs: ['Kernradius, Massendefekt & Bindungsenergie pro Nukleon', 'Potenzialwall, Tunneleffekt & α-/β-/γ-Übergänge', 'Mathematisches Zerfallsgesetz N(t) = N₀ · e^(−λ·t)', 'Quarks, Leptonen & Wechselwirkungen im Standardmodell', 'Wächter des Atomkerns'] },
      { title: 'Spezielle Relativität & Astrophysik (Q4)', theme: 'Zeitdilatation, Längenkontraktion, E = m·c² & Kosmologie', icon: '🌌',
        subs: ['Michelson-Morley & Konstanz der Lichtgeschwindigkeit c', 'Zeitdilatation & Myonenzerfall in der Atmosphäre', 'Längenkontraktion & relativistische Massenzunahme', 'Energie-Masse-Äquivalenz E = m·c² & Sternentwicklung', 'Großmeister der Raumzeit'] }
    ]
  }
};

export const CAMPAIGN_ORDER_MATH = Array.from({ length: 12 }, (_, i) => `ma_${i + 1}`);
export const CAMPAIGN_ORDER_PHYSICS = Array.from({ length: 12 }, (_, i) => `phy_${i + 1}`);
export const ALL_CAMPAIGN_KEYS = [...CAMPAIGN_ORDER_MATH, ...CAMPAIGN_ORDER_PHYSICS];

export const CAMPAIGNS_V3 = {};

for (let grade = 1; grade <= 12; grade++) {
  const mKey = `ma_${grade}`;
  const mRaw = MATH_RAW[grade];
  CAMPAIGNS_V3[mKey] = {
    hasFullQuestions: true,
    key: mKey,
    subject: 'mathe',
    subjectLabel: 'Mathematik',
    shortSubject: 'Mathe',
    side: 'left',
    grade,
    badge: grade >= 11 ? `Oberstufe Q${grade === 11 ? '1/Q2' : '3/Q4'}` : `Klasse ${grade}`,
    label: `Mathematik • Klasse ${grade}`,
    bookTitle: `Mathe Kl. ${grade}`,
    subtitle: mRaw.subtitle,
    hasFullQuestions: false, // Wird auf true gesetzt, sobald echte 100er-Fragensets hinterlegt sind
    accentHex: '#38bdf8',
    worlds: buildCampaignWorlds(mRaw.worlds)
  };

  const pKey = `phy_${grade}`;
  const pRaw = PHYSICS_RAW[grade];
  const subjLabel = pRaw.subjectDisplay || 'Physik';
  CAMPAIGNS_V3[pKey] = {
    hasFullQuestions: true,
    key: pKey,
    subject: 'physik',
    subjectLabel: subjLabel,
    shortSubject: grade <= 4 ? 'Sachk.' : (grade <= 6 ? 'NaWi' : 'Physik'),
    side: 'right',
    grade,
    badge: grade <= 4 ? `Sachkunde Kl. ${grade}` : (grade <= 6 ? `NaWi Kl. ${grade}` : (grade >= 11 ? `Oberstufe Q${grade === 11 ? '1/Q2' : '3/Q4'}` : `Klasse ${grade}`)),
    label: `${subjLabel} • Klasse ${grade}`,
    bookTitle: `${grade <= 4 ? 'Sachkunde' : (grade <= 6 ? 'NaWi' : 'Physik')} Kl. ${grade}`,
    subtitle: pRaw.subtitle,
    hasFullQuestions: grade === 7 || grade === 9,
    accentHex: grade <= 4 ? '#34d399' : '#c084fc',
    worlds: buildCampaignWorlds(pRaw.worlds)
  };
}

export function getCampaignMeta(campaignKey = 'phy_7') {
  return CAMPAIGNS_V3[campaignKey] || CAMPAIGNS_V3.phy_7;
}