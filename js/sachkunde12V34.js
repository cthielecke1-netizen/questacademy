// js/sachkunde12V34.js
// QuestAcademy v3.4 – Etappe 1: Vollständiger Aufgaben-Ausbau für Sachunterricht Klasse 1 & 2
// - Klasse 1: Kurze, lesefreundliche Sätze + Emoji-Lesehilfen + längen-ausbalancierte Antworten
// - Klasse 2: Leicht gesteigerte Forscherfragen + Emoji-Anker + vielfältige Alltags-Szenarien
// - Kombiniert je Welt 25 kuratierte Fragen mit reichhaltigen Szenario-Generatoren zu 100 echten Aufgaben

import { makeQ, pick, randInt, assembleHybridDeck } from './questionEngineV3.js';

/* ============================================================================
   SACHUNTERRICHT KLASSE 1 (phy_1_1 bis phy_1_4)
   ============================================================================ */

// ---------------- WELT 1.1: KÖRPER & FÜNF SINNE ----------------
const PHY_1_1_STATICS = [
  makeQ('👁️ Welches Sinnesorgan nutzt du zum Sehen?', '👁️ Meine beiden Augen', ['👂 Meine beiden Ohren', '👃 Meine kleine Nase', '👅 Meine rote Zunge'], 'Denke daran, womit du Bilder im Buch anschaust!', 'Mit den Augen sehen wir Farben, Formen, Licht und Bewegungen.'),
  makeQ('👂 Womit hörst du das Klingeln eines Fahrrads?', '👂 Mit meinen beiden Ohren', ['👁️ Mit meinen beiden Augen', '🖐️ Mit meiner linken Hand', '👃 Mit meiner Nasenspitze'], 'Welches Körperteil nimmt Töne und Geräusche auf?', 'Unsere Ohren nehmen leise und laute Geräusche aus allen Richtungen auf.'),
  makeQ('👃 Welchen Sinn nutzt du, wenn du an einer Blume schnupperst?', '👃 Den feinen Geruchssinn', ['👂 Den wachen Hörsinn', '👁️ Den scharfen Sehsinn', '🖐️ Den sanften Tastsinn'], 'Womit riechst du frischen Kuchen oder Blüten?', 'Mit der Nase riechen wir angenehme Düfte, aber auch Rauch oder verdorbenes Essen.'),
  makeQ('👅 Womit schmeckst du, ob ein Apfel süß oder sauer ist?', '👅 Mit meiner Zunge im Mund', ['👂 Mit meinen beiden Ohren', '🖐️ Mit meinen zehn Fingern', '👁️ Mit meinen Augenlidern'], 'Welches Organ im Mund prüft das Essen?', 'Auf der Zunge sitzen feine Geschmacksknospen für süß, sauer, salzig und bitter.'),
  makeQ('🖐️ Womit fühlst du, ob ein Teddybär weich und flauschig ist?', '🖐️ Mit der Haut an den Händen', ['👁️ Nur mit meinen Augenbrauen', '👂 Nur mit meinen Ohrläppchen', '🦷 Mit meinen festen Zähnen'], 'Streichele in Gedanken über ein Kissen!', 'Überall in unserer Haut sitzen Tastsensoren für weich, hart, warm und kalt.'),
  makeQ('🌑 Warum siehst du in einem völlig dunklen Zimmer nichts?', '💡 Es fehlt Licht für die Augen', ['🧱 Die Luft wird nachts hart', '🙈 Alle Dinge verschwinden nachts', '❄️ Es ist im Zimmer zu kühl'], 'Was passiert sofort, wenn du eine Taschenlampe einschaltest?', 'Unsere Augen brauchen Licht, das von den Dingen zurückgeworfen wird.'),
  makeQ('☀️ Warum solltest du niemals direkt in die helle Sonne schauen?', '🕶️ Das grelle Licht schadet den Augen', ['🥶 Die Augen werden davon eiskalt', '👂 Man hört danach viel schlechter', '👃 Man muss davon immer niesen'], 'Selbst eine Sonnenbrille reicht beim direkten Blick in die Sonne nicht!', 'Starkes Sonnenlicht kann die empfindliche Netzhaut im Auge verletzen.'),
  makeQ('🔊 Was schützt deine Ohren bei extrem lautem Baulärm?', '🎧 Ein guter Gehörschutz auf den Ohren', ['🕶️ Eine dunkle Sonnenbrille auf der Nase', '🧤 Ein Paar dicke Wollhandschuhe', '🧣 Ein langer Schal um den Hals'], 'Wie hältst du zu starken Schall vom Trommelfell fern?', 'Kapselgehörschutz oder Ohrstöpsel dämpfen gefährlichen Lärm für das Ohr.'),
  makeQ('🦷 Wie oft am Tag solltest du dir gründlich die Zähne putzen?', '🪥 Morgens und abends nach dem Essen', ['📅 Nur einmal an jedem Sonntag', ['🍬 Immer nur vor Gummibärchen'][0], '🌙 Nur wenn ein Zahn schon wackelt'], 'Zweimal täglich hält Karies fern!', 'Morgens und abends Zähneputzen schützt den Zahnschmelz vor Karies.'),
  makeQ('🧼 Wann ist Händewaschen mit Seife besonders wichtig?', '🚽 Nach der Toilette und vor dem Essen', ['📖 Immer nach dem Umblättern im Buch', '😴 Mitten in der Nacht im Schlaf', '👟 Nur bevor man Schuhe auszieht'], 'Unsichtbare Keime sitzen oft an Türklinken und Händen!', 'Gründliches Händewaschen mit Seife spült Schmutz und Krankheitserreger ab.'),
  makeQ('🍎 Welches Frühstück gibt dir lange Kraft für die Schule?', '🥨 Vollkornbrot, Apfel und ein Glas Wasser', ['🍭 Drei Lutscher und süße Limonade', '🍟 Eine große Tüte salzige Chips', '🍫 Nur Schokolade ohne jedes Getränk'], 'Was hält dich bis zur großen Pause satt und wach?', 'Vollkornbrot, frisches Obst und Wasser versorgen dein Gehirn gleichmäßig.'),
  makeQ('💧 Welches Getränk löscht den Durst in der Schule am gesündesten?', '💧 Frisches Wasser oder ungesüßter Tee', ['🥤 Zuckersüße Cola mit viel Koffein', '🍫 Dickflüssige heiße Schokosoße', '🍋 Reiner Zitronensaft ohne Wasser'], 'Unser Körper besteht zu einem großen Teil genau daraus!', 'Wasser löscht den Durst am besten und schont gleichzeitig deine Zähne.'),
  makeQ('🦴 Was gibt deinem Körper im Inneren Halt, damit du aufrecht stehst?', '🦴 Mein stabiles Knochengerüst (Skelett)', ['👕 Mein festes T-Shirt aus Stoff', '💇 Meine Haare oben auf dem Kopf', '🎒 Mein gepackter Schulranzen'], 'Fühle einmal vorsichtig an deinem Arm oder deinen Fingern!', 'Knochen bilden unser stabiles Skelett, und Muskeln bewegen es.'),
  makeQ('❤️ Was spürst du klopfen, wenn du die Hand links auf deine Brust legst?', '❤️ Mein schlagendes Herz im Brustkorb', ['🦷 Meine Zähne im Unterkiefer', '👂 Mein Trommelfell tief im Ohr', '🦶 Meine Zehen unten im Schuh'], 'Nach schnellem Rennen pocht es besonders kräftig!', 'Das Herz pumpt Tag und Nacht Blut durch deinen ganzen Körper.'),
  makeQ('🏃 Warum schlägt dein Herz beim Fangen-Spielen schneller?', '💨 Die Muskeln brauchen mehr Blut und Luft', ['🥶 Dem Herzen ist plötzlich eiskalt', '😴 Der Körper möchte sofort einschlafen', '🦴 Die Knochen wachsen beim Rennen'], 'Achte auch auf deine schnellere Atmung nach dem Sprint!', 'Bei Bewegung brauchen deine Muskeln schneller frischen Sauerstoff.'),
  makeQ('😊 Woran erkennst du oft schon im Gesicht, wie sich ein Kind fühlt?', '😊 Am Gesichtsausdruck von Mund und Augen', ['👟 An der Farbe der Schnürsenkel', '🎒 An der Größe des Schulranzens', '📏 An der Länge der Fingernägel'], 'Denke an ein Lächeln bei Freude oder Tränen bei Traurigkeit!', 'Lächeln, Stirnrunzeln oder Tränen zeigen unsere Gefühle oft deutlich.'),
  makeQ('🤝 Was hilft in der Klasse, wenn sich zwei Kinder gestritten haben?', '💬 Ruhig reden, zuhören und sich einigen', ['😠 Noch lauter schreien und schubsen', '🙈 Nie wieder ein Wort miteinander reden', '🏃 Einfach weglaufen und Sachen werfen'], 'Wie löst man einen Streit fair ohne Gewalt?', 'Freundliche Worte und gegenseitiges Zuhören helfen, Streit fair zu klären.'),
  makeQ('✋ Warum melden wir uns im Unterricht, statt alle durcheinanderzurufen?', '👂 Damit wir einander gut verstehen können', ['💪 Nur damit der Arm kräftiger wird', '⏱️ Damit die Schulstunde länger dauert', '🪟 Damit frische Luft ins Zimmer kommt'], 'Was passiert, wenn 25 Kinder gleichzeitig laut sprechen?', 'Gesprächsregeln sorgen dafür, dass jedes Kind gehört und verstanden wird.'),
  makeQ('👁️ Wozu sind unsere Wimpern und Augenbrauen eigentlich da?', '🛡️ Sie schützen das Auge vor Staub und Schweiß', ['🎨 Sie dienen nur als bunter Schmuck', '🔦 Sie leuchten nachts wie kleine Lampen', '👂 Sie helfen den Ohren beim Hören'], 'Was machen deine Augenlider sofort, wenn ein Staubkorn anfliegt?', 'Wimpern, Augenbrauen und Lider halten Schmutz und Schweiß vom Auge fern.'),
  makeQ('👃 Warum schmeckt das Essen bei starkem Schnupfen oft fade?', '🤧 Nase und Zunge arbeiten beim Geschmack zusammen', ['👅 Die Zunge schläft bei Schnupfen fest ein', '🦷 Die Zähne blockieren bei Husten das Essen', '👂 Verstopfte Ohren verändern jedes Gemüse'], 'Halte dir beim Essen eines Apfels einmal kurz die Nase zu!', 'Feine Aromen riechen wir beim Kauen über die Nase – beide Sinne helfen zusammen.'),
  makeQ('🦯 Wie hilft eine weiße Tastlinie auf dem Gehweg blinden Menschen?', '🦯 Sie ertasten den sicheren Weg mit dem Stock', ['🛹 Sie fahren darauf schneller mit Rollern', '🎨 Die Streifen sind nur Dekoration am Weg', '🌡️ Die Rillen heizen den Gehweg im Winter'], 'Achte einmal am Bahnhof oder an Ampeln auf die Rillenplatten am Boden!', 'Mit dem Langstock fühlen sehbehinderte Menschen Rillen und Noppen am Boden.'),
  makeQ('😴 Warum ist ausreichend Schlaf in der Nacht für Schulkinder so wichtig?', '🔋 Körper und Gehirn erholen sich im Schlaf', ['📉 Man vergisst im Schlaf das Lesen wieder', '🌑 Nachts darf man sich nicht bewegen', '🦷 Nur im Schlaf bleiben Zähne sauber'], 'Wie fühlst du dich nach einer viel zu kurzen Nacht?', 'Im Schlaf tankt der Körper neue Kraft und das Gehirn merkt sich Gelerntes.'),
  makeQ('🧥 Was macht unsere Haut, wenn uns im Sommer beim Toben sehr heiß wird?', '💦 Sie schwitzt, um den Körper abzukühlen', ['🧊 Sie gefriert zu einer dünnen Eisschicht', '🟣 Sie leuchtet im Schatten kräftig lila', '🔇 Sie schaltet den Tastsinn komplett ab'], 'Spüre die feinen Tropfen auf der Stirn nach dem Sport!', 'Verdunstender Schweiß auf der Haut entzieht Wärme und kühlt uns ab.'),
  makeQ('👂 Warum haben wir zwei Ohren (eines links und eines rechts) statt nur einem?', '🧭 So hören wir, aus welcher Richtung ein Ton kommt', ['🎵 Damit jedes Lied doppelt so schnell klingt', '🧢 Nur damit eine Mütze nicht herunterrutscht', '🌬️ Damit der Wind quer durchwehen kann'], 'Woher weißt du sofort, ob dich jemand von links oder rechts ruft?', 'Mit zwei Ohren erkennt das Gehirn zuverlässig die Richtung eines Geräuschs.'),
  makeQ('🩹 Was tust du in der Pause, wenn ein Mitschüler hinfällt und sich das Knie aufschürft?', '🤝 Trösten und sofort eine Lehrkraft holen', ['😂 Laut lachen und einfach weiterspielen', '🏃 Schnell wegrennen und nichts verraten', '🎒 Seinen Rucksack auf das Knie legen'], 'Wie würdest du dir selbst Hilfe wünschen?', 'Trösten, dabeibleiben und eine erwachsene Aufsicht holen ist echte Erste Hilfe.')
];

const PHY_1_1_GENS = [
  (rng, idx) => {
    const observations = [
      { item: '🌈 einen bunten Regenbogen am Himmel', sense: '👁️ Mit den Augen (Sehsinn)', w1: '👂 Mit den Ohren (Hörsinn)', w2: '👃 Mit der Nase (Geruchssinn)', w3: '👅 Mit der Zunge (Geschmackssinn)' },
      { item: '🐦 das leise Zwitschern eines Vogels', sense: '👂 Mit den Ohren (Hörsinn)', w1: '👁️ Mit den Augen (Sehsinn)', w2: '👅 Mit der Zunge (Geschmackssinn)', w3: '🖐️ Mit der Haut (Tastsinn)' },
      { item: '🍓 den süßen Geschmack einer Erdbeere', sense: '👅 Mit der Zunge (Geschmackssinn)', w1: '👂 Mit den Ohren (Hörsinn)', w2: '👁️ Mit den Augen (Sehsinn)', w3: '🖐️ Mit der Haut (Tastsinn)' },
      { item: '🌲 den frischen Duft von Tannennadeln', sense: '👃 Mit der Nase (Geruchssinn)', w1: '👂 Mit den Ohren (Hörsinn)', w2: '🖐️ Mit der Haut (Tastsinn)', w3: '👁️ Mit den Augen (Sehsinn)' },
      { item: '🧊 die glatte Kälte eines Eiswürfels', sense: '🖐️ Mit der Haut (Tastsinn)', w1: '👁️ Mit den Augen (Sehsinn)', w2: '👂 Mit den Ohren (Hörsinn)', w3: '👃 Mit der Nase (Geruchssinn)' },
      { item: '🔔 das Läuten der lauten Schulglocke', sense: '👂 Mit den Ohren (Hörsinn)', w1: '👃 Mit der Nase (Geruchssinn)', w2: '👅 Mit der Zunge (Geschmackssinn)', w3: '👁️ Mit den Augen (Sehsinn)' },
      { item: '🍋 das Saure einer gelben Zitrone', sense: '👅 Mit der Zunge (Geschmackssinn)', w1: '🖐️ Mit der Haut (Tastsinn)', w2: '👂 Mit den Ohren (Hörsinn)', w3: '👁️ Mit den Augen (Sehsinn)' },
      { item: '🌵 die spitzen Stacheln an einem Kaktus', sense: '🖐️ Mit der Haut (Tastsinn)', w1: '👅 Mit der Zunge (Geschmackssinn)', w2: '👃 Mit der Nase (Geruchssinn)', w3: '👂 Mit den Ohren (Hörsinn)' },
      { item: '🍞 den Duft von frisch gebackenem Brot', sense: '👃 Mit der Nase (Geruchssinn)', w1: '🖐️ Mit der Haut (Tastsinn)', w2: '👁️ Mit den Augen (Sehsinn)', w3: '👂 Mit den Ohren (Hörsinn)' },
      { item: '🚦 das grüne Licht der Fußgängerampel', sense: '👁️ Mit den Augen (Sehsinn)', w1: '👃 Mit der Nase (Geruchssinn)', w2: '👅 Mit der Zunge (Geschmackssinn)', w3: '🖐️ Mit der Haut (Tastsinn)' },
      { item: '🥁 den kräftigen Schlag auf einer Trommel', sense: '👂 Mit den Ohren (Hörsinn)', w1: '👅 Mit der Zunge (Geschmackssinn)', w2: '👃 Mit der Nase (Geruchssinn)', w3: '👁️ Mit den Augen (Sehsinn)' },
      { item: '🥨 die salzigen Körner auf einer Brezel', sense: '👅 Mit der Zunge (Geschmackssinn)', w1: '👂 Mit den Ohren (Hörsinn)', w2: '👃 Mit der Nase (Geruchssinn)', w3: '👁️ Mit den Augen (Sehsinn)' },
      { item: '🪨 die raue Oberfläche eines Steins', sense: '🖐️ Mit der Haut (Tastsinn)', w1: '👂 Mit den Ohren (Hörsinn)', w2: '👃 Mit der Nase (Geruchssinn)', w3: '👅 Mit der Zunge (Geschmackssinn)' },
      { item: '🔥 den beißenden Rauch eines Lagerfeuers', sense: '👃 Mit der Nase (Geruchssinn)', w1: '👅 Mit der Zunge (Geschmackssinn)', w2: '👂 Mit den Ohren (Hörsinn)', w3: '🖐️ Mit der Haut (Tastsinn)' },
      { item: '🦋 die bunten Flügel eines Schmetterlings', sense: '👁️ Mit den Augen (Sehsinn)', w1: '👅 Mit der Zunge (Geschmackssinn)', w2: '👃 Mit der Nase (Geruchssinn)', w3: '👂 Mit den Ohren (Hörsinn)' }
    ];
    const o = observations[(idx + randInt(rng, 0, observations.length - 1)) % observations.length];
    const variants = [
      `Sinnes-Check: Womit nimmst du ${o.item} wahr?`,
      `Unsere 5 Sinne: Welches Organ erkennt ${o.item}?`,
      `Entdecker-Frage: Wie bemerkst du ${o.item} am besten?`
    ];
    return makeQ(
      variants[idx % variants.length],
      o.sense, [o.w1, o.w2, o.w3],
      'Überlege: Siehst, hörst, riechst, schmeckst oder fühlst du das?',
      `${o.sense} ist genau für diese Wahrnehmung zuständig.`
    );
  },
  (rng, idx) => {
    const meals = [
      { good: '🥕 Knackige Möhrensticks und Wasser', b1: '🍬 Eine Tüte Bonbons und Cola', b2: '🍩 Drei süße Donuts mit Glasur', b3: '🍟 Frittierte Chips mit Limonade' },
      { good: '🍎 Ein frischer Apfel und Käsebrot', b1: '🍫 Zwei Riegel Vollmilchschokolade', b2: '🍭 Ein großer bunter Zuckerlutscher', b3: '🥤 Süßer Eistee ohne festes Essen' },
      { good: '🥒 Gurkenscheiben und Vollkornbrötchen', b1: '🧁 Sahnetorte mit bunten Streuseln', b2: '🍬 Saure Gummischlangen aus Zucker', b3: '🥤 Koffeinhaltiger Energy-Drink' },
      { good: '🍌 Eine Banane, Nüsse und Kräutertee', b1: '🍪 Eine ganze Packung Schokokekse', b2: '🍦 Drei Kugeln Eis am frühen Morgen', b3: '🍿 Süßes Kino-Popcorn mit Sirup' },
      { good: '🍐 Birnenspalten, Quark und Haferflocken', b1: '🍫 Schokocreme pur mit dem Löffel', b2: '🍬 Kaubonbons und süßer Fruchtsirup', b3: '🥨 Salzstangen und gezuckerte Limo' }
    ];
    const m = meals[idx % meals.length];
    const prompts = [
      `Gesunde Pause (${idx}): Welche Brotdose stärkt dich am besten für den Schultag?`,
      `Fit im Unterricht (${idx}): Welches Pausenfrühstück schont Zähne und gibt Kraft?`
    ];
    return makeQ(
      prompts[idx % prompts.length],
      m.good, [m.b1, m.b2, m.b3],
      'Achte auf Vitamine, wenig Zucker und ein gesundes Getränk!',
      `${m.good} liefert wichtige Nährstoffe ohne zu viel Zucker.`
    );
  },
  (rng, idx) => {
    const bodyTasks = [
      { task: 'einen Fußball kräftig über die Wiese schießen', part: '🦵 Meine Beine und Füße', w1: '👂 Meine beiden Ohren', w2: '👃 Meine kleine Nase', w3: '💇 Meine Kopfhaare' },
      { task: 'mit einem Buntstift sauber ein Bild ausmalen', part: '🖐️ Meine Hand und Finger', w1: '🦶 Meine beiden Fersen', w2: '👂 Meine Ohrläppchen', w3: '🦵 Meine Kniegelenke' },
      { task: 'frische Luft tief beim Sport einatmen', part: '🫁 Meine Nase, Mund und Lunge', w1: '🦴 Meine festen Fußknochen', w2: '👁️ Meine beiden Augenlider', w3: '💅 Meine zehn Fingernägel' },
      { task: 'ein knackiges Stück Apfel klein beißen', part: '🦷 Meine Zähne und Kiefer', w1: '👂 Meine beiden Ohrmuscheln', w2: '🖐️ Meine flachen Handflächen', w3: '🦶 Meine zehn Fußzehen' },
      { task: 'den Kopf beim Überqueren nach links und rechts drehen', part: '🦒 Mein beweglicher Hals und Nacken', w1: '🦶 Meine beiden Fußsohlen', w2: '🦷 Meine weißen Schneidezähne', w3: '👂 Meine kleinen Ohrläppchen' }
    ];
    const b = bodyTasks[idx % bodyTasks.length];
    return makeQ(
      `Körperwissen (${idx}): Welches Körperteil hilft dir vor allem, wenn du ${b.task} möchtest?`,
      b.part, [b.w1, b.w2, b.w3],
      'Stell dir die Bewegung genau an deinem eigenen Körper vor!',
      `${b.part} übernehmen diese Aufgabe an deinem Körper.`
    );
  }
];

// ---------------- WELT 1.2: TAG, NACHT & JAHRESZEITEN ----------------
const PHY_1_2_STATICS = [
  makeQ('🌅 Wann geht die Sonne an einem normalen Tag auf?', '🌅 Morgens zu Beginn des Tages', ['🌙 Mitten in der tiefsten Nacht', '🌆 Abends kurz vor dem Schlafen', '🕛 Immer erst Punkt zwölf Uhr'], 'Wann wird es draußen vor deinem Fenster langsam hell?', 'Am Morgen geht die Sonne im Osten auf und der helle Tag beginnt.'),
  makeQ('🌙 Warum wird es jeden Abend draußen dunkel?', '🌍 Unsere Erdseite dreht sich von der Sonne weg', ['🕯️ Jemand pustet die Sonne am Abend aus', '☁️ Dunkle Wolken fressen das Licht auf', '🧊 Die Sonne gefriert jede Nacht zu Eis'], 'Die Sonne leuchtet immer weiter – aber die Erde dreht sich!', 'Auf der von der Sonne abgewandten Seite der Erde herrscht Nacht.'),
  makeQ('📅 Wie viele Tage hat eine komplette Woche?', '📅 Genau 7 Tage von Montag bis Sonntag', ['📅 Nur 5 Tage ohne Wochenende', '📅 Genau 10 Tage wie zehn Finger', '📅 Genau 12 Tage wie zwölf Monate'], '5 Schultage plus Samstag und Sonntag!', 'Eine Woche besteht immer aus 7 Tagen.'),
  makeQ('🎒 Welche beiden Tage bilden zusammen das Wochenende?', '🎉 Samstag und Sonntag', ['📚 Montag und Dienstag', '✏️ Mittwoch und Donnerstag', '🔔 Donnerstag und Freitag'], 'An welchen beiden Tagen ist normalerweise schulfrei?', 'Samstag (Sonnabend) und Sonntag bilden das schulfreie Wochenende.'),
  makeQ('🗓️ Wie viele Monate hat ein ganzes Jahr?', '🗓️ Genau 12 Monate im Jahr', ['🗓️ Nur 4 Monate im Jahr', '🗓️ Genau 7 Monate im Jahr', '🗓️ Genau 24 Monate im Jahr'], 'Von Januar am Anfang bis Dezember am Ende!', 'Ein Kalenderjahr hat 12 Monate und vier Jahreszeiten.'),
  makeQ('🌷 In welcher Jahreszeit blühen Schneeglöckchen, Krokusse und Tulpen auf?', '🌷 Im milden Frühling', ['❄️ Mitten im tiefsten Winter', '🍂 Im späten Herbst bei Frost', '🌙 Nur in einer Winternacht'], 'Nach dem kalten Winter erwacht die Natur wieder!', 'Frühblüher wie Schneeglöckchen, Krokus und Tulpe zeigen den Frühling an.'),
  makeQ('☀️ In welcher Jahreszeit sind die Tage bei uns am längsten und wärmsten?', '☀️ Im sonnigen Sommer', ['❄️ Im frostigen Winter', '🍂 Im stürmischen Herbst', '🌧️ Ende November im Nebel'], 'Wann sind die großen Sommerferien und Badewetter?', 'Im Sommer steht die Sonne hoch am Himmel – die Tage sind lang und warm.'),
  makeQ('🍂 Was passiert im Herbst mit den Blättern von Eiche, Ahorn und Buche?', '🍂 Sie färben sich bunt und fallen ab', ['🌸 Sie wachsen im Herbst doppelt so grün', '❄️ Sie verwandeln sich in feste Eiszapfen', '🍓 Aus jedem Blatt wächst eine Erdbeere'], 'Denke an das raschelnde bunte Laub im Park!', 'Laubbäume färben ihre Blätter im Herbst gelb, rot und braun und werfen sie ab.'),
  makeQ('🌲 Welche Bäume behalten ihre grünen Nadeln meist auch im kalten Winter?', '🌲 Nadelbäume wie Tanne, Fichte und Kiefer', ['🌳 Laubbäume wie Apfelbaum und Birke', '🌻 Hohe Sonnenblumen im Gartenbeet', '🌷 Zarte Tulpen auf der Frühlingswiese'], 'Denke an einen grünen Weihnachtsbaum im Dezember!', 'Tanne, Fichte und Kiefer tragen feste Wachsnadeln und bleiben im Winter grün.'),
  makeQ('🦔 Wie übersteht der Igel den kalten, nahrungsarmen Winter?', '😴 Er hält Winterschlaf im warmen Laubhaufen', ['✈️ Er fliegt mit den Störchen nach Afrika', '🏊 Er taucht den Winter über im tiefen Teich', '🌰 Er klettert auf Bäume und baut Kobel'], 'Warum solltest du im Herbst einen Laubhaufen im Garten liegen lassen?', 'Der Igel frisst sich im Herbst rund und verschläft den Winter geschützt im Laubnest.'),
  makeQ('🐿️ Was macht das Eichhörnchen im Winter statt fest durchzuschlafen?', '🌰 Es hält Winterruhe und frisst versteckte Nüsse', ['🐸 Es vergräbt sich starr im Teichschlamm', '🏖️ Es fliegt über das Meer in den Süden', '🐻 Es schläft sechs Monate ohne Aufwachen'], 'Deshalb vergräbt das Eichhörnchen im Herbst so fleißig Eicheln und Nüsse!', 'Bei Winterruhe wacht das Eichhörnchen zwischendurch auf und sucht seine Vorräte.'),
  makeQ('🦢 Was machen Zugvögel wie Störche und Schwalben vor dem Winter?', '🧭 Sie ziehen in wärmere Länder im Süden', ['🕳️ Sie graben tiefe Höhlen unter den Schnee', '🏠 Sie ziehen als Haustiere ins Klassenzimmer', '❄️ Sie bauen sich kleine Iglus aus Eis'], 'Im Herbst sieht man oft große Vogelschwärme am Himmel ziehen!', 'Zugvögel fliegen im Herbst in den warmen Süden, wo sie im Winter Futter finden.'),
  makeQ('🐦 Wie nennt man Vögel wie Amsel, Meise und Spatz, die im Winter bei uns bleiben?', '🐦 Standvögel (sie bleiben das ganze Jahr hier)', ['✈️ Zugvögel (sie fliegen weit nach Süden)', '🐧 Wasservögel aus der kalten Antarktis', '🦇 Nachtaktive Fledermäuse im Keller'], 'Diese Vögel siehst du auch bei Schnee am Futterhäuschen!', 'Standvögel finden auch im Winter Körner und Beeren bei uns und ziehen nicht fort.'),
  makeQ('🐸 Wo überwintert ein Teichfrosch bei eisigem Frost?', '❄️ In Winterstarre kühl am Grund oder unter Erde', ['🌴 Hoch oben in einer verschneiten Baumkrone', '🔥 Direkt neben einem warmen Schornstein', '✈️ Er wandert zu Fuß bis ans Mittelmeer'], 'Frösche sind wechselwarm – bei Kälte werden sie ganz ruhig und starr!', 'Frösche, Kröten und Insekten überdauern den Frost bewegungslos in Winterstarre.'),
  makeQ('🕛 Wann steht die Sonne im Tageslauf am höchsten am Himmel?', '🕛 Gegen Mittag in der Tagesmitte', ['🌅 Ganz früh beim Sonnenaufgang', '🌆 Spät abends beim Sonnenuntergang', '🌙 Um Mitternacht bei Sternenhimmel'], 'Morgens steigt sie auf, abends sinkt sie wieder!', 'Um die Mittagszeit erreicht die Sonne ihren höchsten Stand am Himmel.'),
  makeQ('❄️ Mit welchem Monat beginnt jedes neue Kalenderjahr?', '🎆 Mit dem Januar', ['🎄 Mit dem Dezember', '🌻 Mit dem Juli', '🐣 Mit dem April'], 'Gleich am 1. Tag dieses Monats feiern wir Neujahr!', 'Der Januar ist der 1. Monat des Jahres, der Dezember der 12. und letzte Monat.'),
  makeQ('🍎 In welcher Jahreszeit werden Äpfel, Birnen, Kürbisse und Kastanien reif geerntet?', '🍂 Im goldenen Herbst', ['❄️ Mitten im Januar bei Eis', '🌱 Ganz früh im März', '⛄ Kurz nach einem Schneesturm'], 'Wann feiern wir das Erntedankfest und schnitzen Kürbisse?', 'Spätsommer und Herbst sind die Haupt-Erntezeit für Äpfel, Birnen und Kürbisse.'),
  makeQ('🐣 Was passiert im Frühling bei vielen Vogelarten in den Hecken und Bäumen?', '🪺 Sie bauen Nester, legen Eier und brüten', ['😴 Sie beginnen ihren langen Winterschlaf', '🍂 Sie verlieren alle Federn bis zum Herbst', '🛫 Sie fliegen weg in die kalte Arktis'], 'Warum sollte man im Frühling leise an dichten Hecken vorbeigehen?', 'Im Frühling bauen Vögel Nester und ziehen ihre geschlüpften Jungen groß.'),
  makeQ('🧥 Welche Kleidung passt am besten an einem frostigen Wintertag mit Schnee?', '🧣 Warme Winterjacke, Mütze, Schal und Stiefel', ['🩳 Kurze Badehose und offene Sandalen', '👕 Nur ein dünnes T-Shirt ohne Jacke', '🩴 Barfuß laufen mit einem Sonnenhut'], 'Wie schützt du Kopf, Hände und Füße vor Kälte?', 'Dicke Kleidung in Schichten hält die Körperwärme bei Frost gut fest.'),
  makeQ('🧴 Wovor schützt dich Sonnencreme und eine Kappe an heißen Sommertagen?', '☀️ Vor schmerzhaftem Sonnenbrand und Hitze', ['❄️ Vor kalten Eiszapfen an der Nase', '🌧️ Vor nassen Füßen in tiefen Pfützen', '🌬️ Vor starkem Herbststurm im Oktober'], 'Auch im Schatten am Wasser ist die Sonnenstrahlung im Sommer stark!', 'Sonnencreme, Kopfbedeckung und Schatten schützen Haut und Kopf im Sommer.'),
  makeQ('🕰️ Wie viele Stunden dauern ein heller Tag und eine dunkle Nacht zusammen?', '🕰️ Genau 24 Stunden (ein ganzer Tag)', ['🕰️ Nur 10 Stunden insgesamt', '🕰️ Genau 60 Stunden insgesamt', '🕰️ Genau 7 Stunden insgesamt'], 'So lange braucht die Erde für eine komplette Umdrehung!', 'Ein voller Kalendertag mit Tag und Nacht hat immer 24 Stunden.'),
  makeQ('🌱 Woher nimmt ein Schneeglöckchen schon bei kaltem Boden im Vorfrühling seine Kraft?', '🧅 Aus seiner dicken Vorratszwiebel in der Erde', ['🍬 Aus süßem Regenwasser aus den Wolken', '🪨 Es frisst kleine Steine im Gartenbeet', '🔥 Aus heißer Lava dicht unter dem Rasen'], 'Unter der Erde hat die Blume einen eigenen kleinen „Proviantrucksack“!', 'Frühblüher speichern Nährstoffe in einer Blumenzwiebel oder Knolle unter der Erde.'),
  makeQ('🎄 Welcher Monat ist der letzte (12.) Monat im Kalenderjahr?', '🎄 Der winterliche Dezember', ['🌷 Der frühlingshafte Mai', '☀️ Der heiße August', '🍂 Der windige Oktober'], 'Nach dem 31. Tag dieses Monats folgt Silvester und das neue Jahr!', 'Der Dezember beschließt als 12. Monat das Kalenderjahr.'),
  makeQ('🦉 Welches dieser Tiere ist „nachtaktiv“ und jagt erst in der Dämmerung und Nacht?', '🦉 Die leise fliegende Eule', ['🦋 Der bunte Tagpfauenauge-Schmetterling', '🐝 Die fleißige Honigbiene auf Blüten', '🐓 Der krähende Hahn auf dem Bauernhof'], 'Ihre großen Augen und ihr feines Gehör sind perfekt für die Dunkelheit!', 'Eulen, Fledermäuse und Igel sind dämmerungs- und nachtaktive Tiere.'),
  makeQ('🔄 Hören die vier Jahreszeiten irgendwann auf oder beginnen sie immer wieder von vorn?', '🔄 Sie wiederholen sich jedes Jahr im gleichen Kreis', ['🛑 Nach dem Winter enden sie für immer', '🎲 Die Reihenfolge wird jedes Jahr neu gewürfelt', '☀️ Nach zwei Jahren gibt es nur noch Sommer'], 'Deshalb sprechen wir vom „Jahreskreis“!', 'Frühling, Sommer, Herbst und Winter kehren jedes Jahr in derselben Reihenfolge wieder.')
];

const PHY_1_2_GENS = [
  (rng, idx) => {
    const days = ['Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag', 'Sonntag'];
    const i = idx % 7;
    const askNext = Math.floor(idx / 7) % 2 === 0;
    const cur = days[i];
    const next = days[(i + 1) % 7];
    const prev = days[(i + 6) % 7];
    const other1 = days[(i + 2) % 7];
    const other2 = days[(i + 4) % 7];
    return askNext
      ? makeQ(`📅 Wochentage: Welcher Tag kommt direkt NACH dem ${cur}?`, `📅 ${next}`, [`📅 ${prev}`, `📅 ${other1}`, `📅 ${other2}`], 'Sage die 7 Wochentage der Reihe nach im Kopf auf!', `Direkt auf den ${cur} folgt im Wochenkreis immer der ${next}.`)
      : makeQ(`📅 Wochentage: Welcher Tag liegt direkt VOR dem ${cur}?`, `📅 ${prev}`, [`📅 ${next}`, `📅 ${other1}`, `📅 ${other2}`], 'Welcher Tag war gestern, wenn heute dieser Tag ist?', `Direkt vor dem ${cur} liegt im Wochenkreis immer der ${prev}.`);
  },
  (rng, idx) => {
    const months = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];
    const mIdx = idx % 12;
    const cur = months[mIdx];
    const next = months[(mIdx + 1) % 12];
    const prev = months[(mIdx + 11) % 12];
    const w2 = months[(mIdx + 3) % 12];
    const askNext = idx % 2 === 0;
    return askNext
      ? makeQ(`🗓️ Jahreskreis: Welcher Monat folgt im Kalender direkt auf den ${cur}?`, `🗓️ ${next}`, [`🗓️ ${prev}`, `🗓️ ${w2}`, `🗓️ ${months[(mIdx + 6) % 12]}`], 'Gehe die 12 Monate von Januar bis Dezember durch!', `Nach dem ${cur} kommt im Kalender immer der ${next}.`)
      : makeQ(`🗓️ Jahreskreis: Welcher Monat steht im Kalender direkt vor dem ${cur}?`, `🗓️ ${prev}`, [`🗓️ ${next}`, `🗓️ ${w2}`, `🗓️ ${months[(mIdx + 5) % 12]}`], 'Überlege, welcher Monat gerade zu Ende ging!', `Unmittelbar vor dem ${cur} liegt der Monat ${prev}.`);
  },
  (rng, idx) => {
    const scenes = [
      { cue: '❄️ Schnee fällt und Teiche tragen eine Eisdecke', season: '❄️ Winter (Dezember, Januar, Februar)', w1: '☀️ Sommer (Juni, Juli, August)', w2: '🌷 Frühling (März, April, Mai)', w3: '🍂 Herbst (September, Oktober, November)' },
      { cue: '🌷 Knospen sprießen und Zugvögel kehren heim', season: '🌷 Frühling (März, April, Mai)', w1: '❄️ Winter (Dezember, Januar, Februar)', w2: '🍂 Herbst (September, Oktober, November)', w3: '☀️ Sommer (Juni, Juli, August)' },
      { cue: '☀️ Kirschen reifen und wir gehen im Freibad schwimmen', season: '☀️ Sommer (Juni, Juli, August)', w1: '❄️ Winter (Dezember, Januar, Februar)', w2: '🍂 Herbst (September, Oktober, November)', w3: '🌷 Frühling (März, April, Mai)' },
      { cue: '🍂 Kastanien fallen und wir lassen Drachen im Wind steigen', season: '🍂 Herbst (September, Oktober, November)', w1: '🌷 Frühling (März, April, Mai)', w2: '☀️ Sommer (Juni, Juli, August)', w3: '❄️ Winter (Dezember, Januar, Februar)' },
      { cue: '🦔 Der Igel rollt sich zum Winterschlaf ins Laubnest', season: '🍂 Spätherbst und ❄️ Winter', w1: '☀️ Hochsommer im Juli', w2: '🌷 Frühlingsanfang im April', w3: '🏖️ Heiße Ferienzeit im August' },
      { cue: '🐝 Bienen sammeln Nektar an den blühenden Apfelbäumen', season: '🌷 Frühling (März, April, Mai)', w1: '❄️ Tiefer Winter im Januar', w2: '⛄ Frostzeit zu Silvester', w3: '🍂 Später Novembernebel' }
    ];
    const s = scenes[idx % scenes.length];
    return makeQ(
      `Natur beobachten (${idx}): Zu welcher Jahreszeit passt „${s.cue}“?`,
      s.season, [s.w1, s.w2, s.w3],
      'Achte auf Wetter, Pflanzen und Tiere in der Beschreibung!',
      `Diese Beobachtung gehört typischerweise in die Jahreszeit: ${s.season}.`
    );
  }
];

// ---------------- WELT 1.3: WASSER & WETTER ENTDECKEN ----------------
const PHY_1_3_STATICS = [
  makeQ('💧 Welche Farbe und welchen Geruch hat ganz sauberes Trinkwasser?', '💧 Es ist durchsichtig und riecht nach nichts', ['🔵 Es ist dunkelblau und riecht nach Seife', '⚪ Es ist milchig weiß und schmeckt süß', '🟢 Es ist hellgrün und riecht nach Wald'], 'Schau dir frisches Leitungswasser in einem klaren Glas an!', 'Reines Wasser ist farblos (durchsichtig), geruchlos und geschmacksneutral.'),
  makeQ('🧊 Was wird aus flüssigem Wasser im eiskalten Gefrierfach?', '🧊 Es gefriert zu festem, hartem Eis', ['💨 Es kocht sofort zu heißem Dampf', '🪨 Es verwandelt sich in grauen Stein', '🧂 Es trocknet zu weißem Kochsalz'], 'Unter 0 °C ändert Wasser seinen Zustand!', 'Bei Frost unter 0 °C erstarrt flüssiges Wasser zu festem Eis.'),
  makeQ('☀️ Was passiert mit einem Eiswürfel auf einem Teller im warmen Klassenzimmer?', '💧 Er schmilzt langsam zu flüssigem Wasser', ['🧊 Er wächst zu einem großen Schneeball', '🔥 Er fängt auf dem Teller an zu brennen', '🪨 Er bleibt für immer hart wie ein Kiesel'], 'Wärme lässt Eis seine feste Form verlieren!', 'In warmer Umgebung schmilzt festes Eis wieder zu flüssigem Wasser.'),
  makeQ('💨 Wohin „verschwindet“ eine flache Regenpfütze auf dem Schulhof im Sonnenschein?', '☀️ Das Wasser verdunstet langsam in die Luft', ['🐜 Kleine Ameisen trinken die ganze Pfütze', '🪨 Der Asphalt verwandelt Wasser in Stein', '🌙 Der Mond saugt das Wasser am Mittag hoch'], 'Auch nasse Wäsche auf der Leine wird so trocken!', 'Durch die Sonnenwärme verdunstet flüssiges Wasser unsichtbar in die Luft.'),
  makeQ('🪵 Du legst ein trockenes Stück Holz und einen Kieselstein ins Wasser. Was passiert?', '🪵 Das Holz schwimmt oben, der Stein sinkt', ['🪨 Der Stein schwimmt oben, das Holz sinkt', '⬆️ Holz und Stein schwimmen beide oben', '⬇️ Holz und Stein gehen beide sofort unter'], 'Denke an Äste und Steine in einem kleinen Bach!', 'Holz ist leichter als gleich viel Wasser und schwimmt; der schwere Stein sinkt.'),
  makeQ('🛶 Warum geht eine kleine massive Knetkugel unter, aber ein geformtes Knetschiffchen schwimmt?', '🛶 Die hohle Bootsform verdrängt viel mehr Wasser', ['🎨 Die Knete wechselt im Wasser ihre Farbe', '🧊 Das Wasser unter dem Boot gefriert sofort', '🪶 Das Boot wiegt auf der Waage plötzlich nichts'], 'Beide Stücke bestehen aus genau derselben Portion Knete!', 'Durch die hohle Schalenform verdrängt das Boot viel Wasser und wird nach oben getragen.'),
  makeQ('☁️ Woraus bestehen die weißen und grauen Wolken hoch am Himmel?', '💧 Aus unzähligen winzigen Wassertröpfchen oder Eiskristallen', ['🐑 Aus weicher weißer Schafwolle und Watte', '💨 Aus grauem Rauch von großen Fabriken', '🧁 Aus luftigem weißem Zuckerschaum'], 'Was fällt aus dichten Regenwolken wieder auf die Erde herab?', 'Wolken bestehen aus feinsten schwebenden Wassertröpfchen und hoch oben aus Eiskristallen.'),
  makeQ('🌈 Wann kannst du am Himmel manchmal einen bunten Regenbogen entdecken?', '🌦️ Wenn die Sonne scheint und es gleichzeitig regnet', ['🌑 Mitten in einer wolkenlosen dunklen Nacht', '☀️ Bei Hitze ganz ohne Wolken und ohne Wasser', '🌫️ In einem geschlossenen Keller ohne Fenster'], 'Du hast dabei die Sonne im Rücken und die Regenwand vor dir!', 'Trifft Sonnenlicht auf fallende Regentropfen, zerlegt sich das Licht in die Regenbogenfarben.'),
  makeQ('🌬️ Was ist „Wind“ beim Wetter eigentlich?', '🌬️ Bewegte Luft, die draußen umherströmt', ['☁️ Eine Wolke, die auf den Boden fällt', '🌊 Unsichtbares Wasser aus dem Ozean', '⚡ Ein leiser Blitz ganz ohne Donner'], 'Halte dein Gesicht in eine Brise oder puste gegen deine Hand!', 'Wind ist nichts anderes als strömende, bewegte Luft.'),
  makeQ('❄️ Wann fällt Niederschlag aus den Wolken als weicher Schnee statt als Regen?', '🥶 Wenn die Luft von der Wolke bis zum Boden kalt genug ist', ['🥵 Wenn es draußen über zwanzig Grad warm ist', '☀️ Nur an heißen Tagen mitten im Juli', '🌬️ Immer sobald gar kein Wind mehr weht'], 'Was passiert mit Schneeflocken, wenn sie durch zu warme Luft fallen?', 'Bleibt die Temperatur um 0 °C oder darunter, fallen die feinen Eiskristalle als Schneeflocken.'),
  makeQ('☔ Welche Kleidung hält dich auf dem Schulweg bei starkem Regen trocken?', '🧥 Wasserdichte Regenjacke, Schirm oder Gummistiefel', ['🧶 Ein luftiger Pullover aus dünner Wolle', '🩴 Offene Stoffhausschuhe aus dem Zimmer', '📄 Ein gefalteter Hut aus Zeitungspapier'], 'Welches Material lässt Wassertropfen einfach abperlen?', 'Regenkleidung und Gummistiefel sind wasserabweisend und lassen keine Nässe durch.'),
  makeQ('🌱 Warum ist Regenwetter für Gärten, Wälder und Felder lebenswichtig?', '🌿 Pflanzen und Tiere brauchen Wasser zum Leben', ['🪨 Steine wachsen nur bei starkem Regenwetter', '🚲 Fahrräder fahren nur auf nassen Straßen', '🏠 Häuser würden ohne Regen sofort schrumpfen'], 'Was passiert mit einer Topfpflanze, die niemand mehr gießt?', 'Ohne Regenwasser würden Pflanzen vertrocknen und Bäche sowie Flüsse austrocknen.'),
  makeQ('🧼 Was löst sich beim Umrühren im Wasserglas fast unsichtbar auf?', '🧂 Ein Löffel Salz oder weißer Zucker', ['🪨 Ein harter Kieselstein vom Spielplatz', '🪙 Eine glänzende Münze aus Metall', '🪵 Ein kleiner Holzbaustein aus Buche'], 'Schmeckt das klare Wasser danach salzig oder süß?', 'Salz und Zucker lösen sich im Wasser vollständig auf; Sand und Steine lösen sich nicht.'),
  makeQ('🌡️ Womit messen wir genau, wie warm oder kalt die Luft draußen ist?', '🌡️ Mit einem Thermometer vor dem Fenster', ['📏 Mit einem geraden Lineal aus Plastik', '⚖️ Mit einer Küchenwaage auf dem Tisch', '⏱️ Mit einer Stoppuhr aus der Sporthalle'], 'Es zeigt uns die Gradzahl an!', 'Ein Thermometer misst zuverlässig die Temperatur von Luft oder Wasser.'),
  makeQ('⛈️ Wie verhältst du dich richtig, wenn draußen ein starkes Gewitter mit Blitzen aufzieht?', '🏠 Schutz in einem festen Haus oder Auto suchen', ['🌳 Dicht unter einen einzelnen hohen Baum stellen', '🏊 Schnell noch eine Runde im offenen See schwimmen', '🪁 Auf einem freien Hügel einen Drachen steigen lassen'], 'Blitze schlagen oft in hohe einzelne Punkte oder offene Wasserflächen ein!', 'Im Haus oder im geschlossenen Auto bist du bei Gewitter sicher; Wasser und Einzelbäume meiden.'),
  makeQ('🚿 Wie kannst du im Alltag zu Hause ganz einfach kostbares Trinkwasser sparen?', '🪥 Beim Zähneputzen den Wasserhahn zudrehen', ['🚰 Den Wasserhahn beim Spielen laufen lassen', '🛁 Jeden Tag dreimal die volle Badewanne füllen', '💧 Sauberes Trinkwasser einfach in den Ausguss kippen'], 'Muss das Wasser rauschen, während du zwei Minuten lang bürstest?', 'Zahnputzbecher nutzen und den Hahn zwischendurch abstellen spart jeden Tag viele Liter Trinkwasser.'),
  makeQ('🫧 Warum schwimmt ein aufgeblasener Wasserball so leicht oben auf dem Schwimmbecken?', '💨 Er ist innen mit leichter Luft gefüllt', ['🪨 Er ist innen voll mit nassem Sand', '🧲 Das Wasser stößt Plastik magnetisch ab', '🔥 Die Luft im Ball brennt wie eine Kerze'], 'Was passiert, wenn du den Ball unter Wasser drückst und loslässt?', 'Luft ist viel leichter als Wasser – deshalb drückt der Auftrieb den Ball sofort nach oben.'),
  makeQ('🧊 Wo schwimmt ein Eiswürfel in einem Glas mit kaltem Trinkwasser?', '⬆️ Er schwimmt oben an der Wasseroberfläche', ['⬇️ Er liegt schwer wie Blei ganz am Boden', '↔️ Er klebt trocken außen an der Glaswand', '💨 Er schwebt in der Luft über dem Glas'], 'Beobachte im Sommer einmal Eiswürfel in deiner Saftschorle!', 'Festes Eis ist etwas leichter als flüssiges Wasser und schwimmt daher immer oben.'),
  makeQ('🌫️ Was ist dichter Nebel am frühen Herbstmorgen eigentlich?', '☁️ Eine tiefe Wolke direkt über dem Erdboden', ['🔥 Rauch aus tausend kleinen Lagerfeuern', '❄️ Gefrorener Schnee, der nach oben fliegt', '🕸️ Ein riesiges Spinnennetz über der Wiese'], 'Wenn du durch Nebel läufst, spürst du winzige feuchte Tröpfchen im Gesicht!', 'Nebel besteht genau wie eine Wolke am Himmel aus feinsten schwebenden Wassertröpfchen.'),
  makeQ('🌬️ Woran kannst du draußen erkennen, wie stark der Wind gerade weht, obwohl Luft unsichtbar ist?', '🍃 An wehenden Fahnen, Blättern und Zweigen', ['🪨 Daran, wie bunt die Pflastersteine sind', '🏠 Daran, wie viele Fenster ein Haus hat', '🛣️ An den weißen Streifen auf der Straße'], 'Schau bei Wind aus dem Klassenfenster in die Baumkronen!', 'Wir sehen die Luft selbst nicht, aber ihre Wirkung an Blättern, Wolken, Haaren und Windrädern.'),
  makeQ('🧊 Was passiert mit einer randvollen, fest zugeschraubten Glasflasche Wasser im Gefrierfach?', '💥 Das Eis dehnt sich aus und die Flasche platzt', ['🤏 Das Glas schrumpft auf die halbe Größe', '🎈 Die Glasflasche wird weich wie ein Ballon', '✨ Das Wasser bleibt trotz Frost flüssig'], 'Wasser braucht als Eis etwas mehr Platz als vorher!', 'Beim Gefrieren dehnt sich Wasser kräftig aus und kann starres Glas sprengen.'),
  makeQ('🌊 Welches Wasser ist salzig und deshalb NICHT als Trinkwasser geeignet?', '🌊 Das Meerwasser in den großen Ozeanen', ['🚰 Das geprüfte Leitungswasser aus dem Hahn', '🌧️ Frischer Regen aus einer grauen Wolke', '🏔️ Klares Quellwasser aus einem Bergbach'], 'Wer im Meer beim Baden schon einmal Wasser geschluckt hat, kennt den Geschmack!', 'Meerwasser enthält viel gelöstes Salz; unser Trinkwasser ist dagegen Süßwasser.'),
  makeQ('🧽 Was macht ein trockener Schwamm oder ein Papiertaschentuch, wenn es Wasser berührt?', '🧽 Es saugt das Wasser in seine feinen Poren auf', ['🛡️ Es lässt keinen einzigen Tropfen hinein', '🪨 Es wird sofort hart wie ein Ziegelstein', '🔥 Es erwärmt das Wasser bis zum Kochen'], 'Womit wischt man verschüttetes Wasser auf dem Tisch schnell weg?', 'Saugfähige Stoffe wie Schwamm, Stoff und Küchenpapier nehmen Wasser in kleine Zwischenräume auf.'),
  makeQ('🦆 Warum wird das Gefieder einer Ente beim Schwimmen auf dem Teich nicht bis auf die Haut nass?', '🪶 Eine feine Fettschicht lässt das Wasser abperlen', ['🧥 Die Ente trägt Federn aus festem Gummi', '🔥 Die Ente trocknet das Wasser durch Hitze', '💨 Die Ente berührt das Wasser gar nicht'], 'Enten fetten ihre Federn regelmäßig mit dem Schnabel ein!', 'Gefettete Federn weisen Wasser ab und halten ein wärmendes Luftpolster am Körper.'),
  makeQ('🌨️ Wie nennt man kleine harte Eiskörner, die manchmal bei kräftigen Gewitterwolken vom Himmel prasseln?', '🌨️ Hagelkörner', ['🌫️ Morgentau', '🌈 Sonnenschein', '💨 Abendbrise'], 'Sie hüpfen beim Aufprallen kurz auf dem Boden!', 'Gefrieren Regentropfen in stürmischen Gewitterwolken mehrfach zu Eiskugeln, fällt Hagel.')
];

const PHY_1_3_GENS = [
  (rng, idx) => {
    const floaters = [
      '🪵 Ein trockener Holzast', '🍾 Ein leichter Flaschenkorken', '🛶 Ein kleines Rindenboot',
      '🏓 Ein luftgefüllter Tischtennisball', '🪶 Eine trockene Vogelfeder', '🕯️ Ein flaches Stück Kerzenwachs',
      '🍎 Ein ganzer frischer Apfel', '🍂 Ein trockenes Eichenblatt', '🎈 Ein aufgeblasener Luftballon',
      '🧊 Ein kleiner Eiswürfel'
    ];
    const sinkers = [
      '🪨 Ein fester Kieselstein', '🔩 Eine eiserne Metallschraube', '🪙 Eine schwere Zwei-Euro-Münze',
      '🔑 Ein Hausschlüssel aus Stahl', '🔮 Eine volle Glasmurmel', '🥄 Ein schwerer Esslöffel aus Metall',
      '🧱 Ein Stück roter Ziegelstein', '📎 Eine Büroklammer aus Metall', '🪨 Ein Klumpen feuchter Ton',
      '⚙️ Ein kleines Zahnrad aus Eisen'
    ];
    const askFloat = idx % 2 === 0;
    const f = floaters[idx % floaters.length];
    const s1 = sinkers[idx % sinkers.length];
    const s2 = sinkers[(idx + 3) % sinkers.length];
    const s3 = sinkers[(idx + 6) % sinkers.length];
    const f2 = floaters[(idx + 2) % floaters.length];
    const f3 = floaters[(idx + 5) % floaters.length];

    if (askFloat) {
      return makeQ(
        `Wasser-Versuch (${idx}): Welcher Gegenstand SCHWIMMT oben auf dem Wasser?`,
        f, [s1, s2, s3],
        'Überlege: Ist das Material leicht wie Holz/Luft oder schwer wie Stein/Metall?',
        `${f} ist leichter als gleich viel Wasser und schwimmt an der Oberfläche.`
      );
    }
    return makeQ(
      `Wasser-Versuch (${idx}): Welcher Gegenstand SINKT im Wassereimer auf den Boden?`,
      s1, [f, f2, f3],
      'Massive Teile aus Stein, Glas oder Metall gehen im Wasser unter!',
      `${s1} ist dichter und schwerer als gleich viel Wasser und sinkt nach unten.`
    );
  },
  (rng, idx) => {
    const weathers = [
      { sym: '☀️ Sonnig und 28 °C warm', gear: '🧢 Sonnenhut, Sonnencreme und T-Shirt', w1: '🧣 Dicke Daunenjacke und Wollmütze', w2: '🎿 Gefütterter Schneeanzug und Handschuhe', w3: '⛸️ Schlittschuhe und dicker Winterschal' },
      { sym: '🌧️ Dauerregen und nasse Pfützen', gear: '🧥 Regenjacke, Kapuze und Gummistiefel', w1: '🩴 Offene Stoffsandalen ohne Socken', w2: '🩳 Kurze Badehose und Sonnenbrille', w3: '📄 Ein dünnes T-Shirt ohne jede Jacke' },
      { sym: '❄️ Schneefall und −4 °C Frost', gear: '🧤 Winterjacke, Mütze, Handschuhe und Stiefel', w1: '🩳 Kurze Sporthose und Flip-Flops', w2: '👕 Ärmelloses Sommerhemd ohne Schal', w3: '🩱 Badeanzug und offene Sommerschuhe' },
      { sym: '💨 Frischer, windiger Herbsttag (10 °C)', gear: '🧥 Windfeste Jacke und feste Schuhe', w1: '🩳 Nur Badehose wie im Freibad', w2: '🩴 Barfuß laufen ohne Pullover', w3: '🏖️ Luftiges Strandkleid ohne Jacke' }
    ];
    const w = weathers[idx % weathers.length];
    return makeQ(
      `Wetter-Check (${idx}): Draußen ist es „${w.sym}“. Was ziehst du passend an?`,
      w.gear, [w.w1, w.w2, w.w3],
      'Schau genau auf Temperatur und Niederschlag!',
      `Bei „${w.sym}“ schützt dich ${w.gear} am besten.`
    );
  }
];

// ---------------- WELT 1.4: UNTERWEGS & DINGE ROLLEN ----------------
const PHY_1_4_STATICS = [
  makeQ('🚦 Wann darfst du an einer Fußgängerampel die Straße überqueren?', '🟢 Bei Grün – nachdem ich links und rechts geschaut habe', ['🔴 Schon bei Rot, wenn ich sehr schnell renne', '📱 Bei Grün mit Blick aufs Handy ohne Aufzuschauen', '🟡 Sobald irgendein Auto laut auf die Hupe drückt'], 'Auch bei Grün immer kurz prüfen, ob alle Autos wirklich halten!', 'Bei Grün gehen – und trotzdem vor dem Betreten der Fahrbahn nach beiden Seiten sichern.'),
  makeQ('🦓 Wie verhältst du dich richtig an einem Zebrastreifen (Fußgängerüberweg)?', '👀 Am Rand stehen bleiben, schauen und Handzeichen geben', ['🏃 Ohne Anhalten überraschend auf die Straße sprinten', '🙈 Rückwärts mit geschlossenen Augen hinübergehen', '⚽ Den Fußball vorweg über die Fahrbahn schießen'], 'Autofahrer brauchen einen kurzen Bremsweg, bis das Auto steht!', 'Am Bordstein stoppen, Blickkontakt aufnehmen und erst gehen, wenn die Fahrzeuge stehen.'),
  makeQ('🚗 Warum ist es gefährlich, zwischen zwei geparkten Autos auf die Straße zu treten?', '🙈 Autofahrer sehen kleine Kinder hinter Autos zu spät', ['🧲 Geparkte Autos ziehen Schulranzen magnetisch an', '🧊 Zwischen Autos ist die Straße immer vereist', '🚪 Man darf Gehwege neben Autos nie benutzen'], 'Ein Erstklässler ist oft kleiner als das Dach eines geparkten Autos!', 'Zwischen Autos bist du verdeckt – suche eine freie, übersichtliche Stelle oder einen Überweg.'),
  makeQ('✨ Warum sind helle Kleidung und Reflektoren im dunklen Winterhalbjahr so wichtig?', '🔦 Autofahrer erkennen mich im Scheinwerferlicht viel früher', ['🔥 Reflektoren heizen die Winterjacke auf dreißig Grad', '🏃 Man kann mit Reflektoren doppelt so schnell rennen', '🌧️ Helle Jacken stoßen Regenwolken am Himmel weg'], 'Mit dunkler Kleidung sieht man dich erst spät, mit Reflektoren schon aus über 100 Metern!', 'Reflektoren werfen das Autolicht direkt zurück und machen dich in Dämmerung und Dunkelheit sichtbar.'),
  makeQ('🪖 Was schützt deinen Kopf beim Roller- und Fahrradfahren vor schweren Verletzungen?', '🪖 Ein passend eingestellter Fahrradhelm', ['🧢 Eine weiche Schirmmütze aus dünnem Stoff', '🎧 Große Musik-Kopfhörer über beiden Ohren', '🧣 Ein lockerer Wollschal um die Stirn'], 'Der Kinnriemen muss geschlossen sein und darf nicht wackeln!', 'Ein gut sitzender Helm dämpft bei einem Sturz den Aufprall und schützt Kopf und Gehirn.'),
  makeQ('🚶 Wo gehst du als Fußgänger sicher entlang einer Straße?', '🚶 Auf dem Gehweg auf der sicheren Innenseite', ['🛣️ Mitten auf der Fahrbahn zwischen den Autos', '🚲 Genau in der Mitte des schnellen Radwegs', '🚧 Direkt auf der schmalen Bordsteinkante balancieren'], 'Halte Abstand zur Bordsteinkante, an der Autos dicht vorbeifahren!', 'Fußgänger nutzen den Gehweg – am sichersten auf der den Häusern zugewandten Innenseite.'),
  makeQ('🔵 Welche Körperform rollt auf einer schrägen Rampe leicht und gleichmäßig hinab?', '🔵 Eine runde Kugel oder eine Walze (Rolle)', ['🧱 Ein flacher Ziegelstein mit rauen Kanten', '📦 Ein eckiger Schuhkarton aus Pappe', '🔺 Eine flache dreieckige Holzplatte'], 'Welche Form hat keine bremsenden Ecken?', 'Kugeln, Räder und Walzen sind rund und rollen mit wenig Reibung ab.'),
  makeQ('📦 Wie bewegt sich ein flacher Holzklotz auf einer steilen glatten Rutsche nach unten?', '🛝 Er rutscht (gleitet), ohne sich wie ein Rad zu drehen', ['🛞 Er rollt rundherum wie ein glatter Fußball', '🎈 Er schwebt nach oben unter die Zimmerdecke', '🧲 Er klebt von allein fest an der Rutsche'], 'Unterscheide genau zwischen „Rollen“ und „Rutschen“!', 'Flache Körper mit ebenem Boden gleiten (rutschen), runde Räder und Kugeln rollen.'),
  makeQ('🛷 Wie haben Menschen früher riesige, schwere Steine bewegt, bevor es Motoren gab?', '🪵 Sie legten runde Baumstämme als Rollen darunter', ['🎈 Sie banden kleine Luftballons an die Felsen', '💨 Sie pusteten gemeinsam kräftig gegen den Stein', '🧊 Sie warteten im Sommer auf glattes Eis'], 'Probiere es mit einem dicken Buch auf drei runden Buntstiften aus!', 'Auf runden Rollen lässt sich eine schwere Last viel leichter bewegen als durch Schleifen am Boden.'),
  makeQ('⚖️ Zwei gleich schwere Kinder sitzen links und rechts außen auf einer Wippe. Was passiert?', '⚖️ Die Wippe kann im Gleichgewicht schweben', ['⬇️ Beide Seiten liegen gleichzeitig ganz am Boden', '🚀 Beide Seiten fliegen gleichzeitig steil nach oben', '🔄 Die Wippe dreht sich im Kreis wie ein Rad'], 'Beide Seiten drücken gleich stark nach unten!', 'Gleiches Gewicht im gleichen Abstand zur Mitte hält die Wippe im Gleichgewicht.'),
  makeQ('⚖️ Auf der Wippe sitzt links ein schwerer Erwachsener und rechts außen ein leichtes Kind. Wohin muss der Erwachsene rutschen, damit Wippen klappt?', '➡️ Näher zur Mitte (zum Drehpunkt) der Wippe', ['⬅️ Noch weiter nach ganz außen an das Ende', '🧍 Er muss sich hinter die Wippe auf den Rasen stellen', '🎒 Er muss noch einen schweren Rucksack aufsetzen'], 'Je näher man an der Mitte sitzt, desto weniger drückt man seine Seite hinunter!', 'Rutscht die schwerere Person näher zur Drehachse in der Mitte, kommen beide Seiten ins Gleichgewicht.'),
  makeQ('🤸 Was hilft dir beim Balancieren über einen schmalen Baumstamm, das Gleichgewicht zu halten?', '🙌 Beide Arme seitlich ausbreiten und ruhig schauen', ['🙈 Beide Augen fest zukneifen und schnell hüpfen', '🎒 Beide Hände tief in die Hosentaschen stecken', '📱 Beim Balancieren auf ein Buch hinunterschauen'], 'Seiltänzer im Zirkus nutzen dafür sogar eine lange Balancierstange!', 'Ausgebreitete Arme helfen dem Körper sofort, kleine Schwankungen nach links oder rechts auszugleichen.'),
  makeQ('🛑 Welche Form und Farbe hat ein „Stoppschild“ im Straßenverkehr?', '🛑 Achteckig und rot mit weißer Schrift „STOP“', ['🔵 Kreisrund und blau mit einem weißen Pfeil', '🟩 Quadratisch und grün ohne jede Schrift', '🟡 Dreieckig und gelb mit einer schwarzen Blume'], 'Es ist das einzige achteckige Schild an Kreuzungen!', 'Das rote, achteckige STOP-Schild schreibt Fahrzeugen zwingend das Anhalten vor.'),
  makeQ('🔵 Was bedeutet ein rundes BLAUES Schild mit einem weißen Fußgänger (oder Erwachsener mit Kind)?', '🚶 Hier ist ein Gehweg für Fußgänger', ['🚗 Hier dürfen nur schnelle Autos parken', '🚫 Hier ist das Gehen für alle verboten', '🏊 Hier beginnt sofort ein Schwimmbecken'], 'Runde blaue Schilder zeigen an, für wen dieser Weg gedacht ist!', 'Das blaue Gebotszeichen kennzeichnet einen reinen Gehweg für Fußgänger.'),
  makeQ('🔺 Was bedeutet meist ein weißes DREIECKIGES Schild mit dickem ROTEM Rand (Spitze oben)?', '⚠️ Achtung, Gefahrenstelle – besonders aufpassen!', ['🍦 Hier gibt es gleich eine Eisdiele', '🅿️ Hier ist ein kostenloser Parkplatz', '🏁 Hier endet jede Verkehrsregel'], 'Denke z. B. an „Achtung Kinder“ oder „Achtung Baustelle“!', 'Dreieckige Schilder mit rotem Rand und Spitze nach oben sind Warn- und Gefahrzeichen.'),
  makeQ('🚌 Wie verhältst du dich an der Bushaltestelle, wenn der Schulbus heranfährt?', '🧍 Mit Abstand hinter der Bordsteinkante warten, bis er steht', ['🏃 Dicht an die Kante drängeln, solange er noch rollt', '⚽ Schnell noch vor dem rollenden Bus vorbeilaufen', '🚪 Von außen gegen die geschlossene Bustür drücken'], 'Auch nach dem Aussteigen NIE direkt vor oder hinter dem stehenden Bus über die Straße rennen!', 'Abstand halten, erst einsteigen wenn der Bus steht – und erst queren, wenn der Bus abgefahren und die Sicht frei ist.'),
  makeQ('🚗 Was musst du im Auto auf jedem noch so kurzen Weg immer benutzen?', '💺 Kindersitz (Sitzerhöhung) und angelegten Sicherheitsgurt', ['🎈 Ein weiches Sofakissen ohne jeden Gurt', '🧍 Im Fußraum stehen, um nach vorn zu schauen', '🐕 Zusammen mit dem Hund im Kofferraum sitzen'], 'Was hält dich fest, wenn das Auto plötzlich scharf bremsen muss?', 'Passender Kindersitz und straff sitzender Sicherheitsgurt schützen bei jedem Bremsmanöver.'),
  makeQ('🛞 Wo sitzt die Achse bei einem Rad, damit der Wagen nicht holpert und auf- und abspringt?', '🎯 Genau im Mittelpunkt des runden Rades', ['📐 Ganz außen am Rand des Reifens', '🔺 An einer spitzen Ecke außerhalb des Rades', '🪢 Lose ohne Befestigung neben dem Wagen'], 'Stell dir ein Ei-Rad oder ein Rad mit schiefem Loch vor!', 'Sitzt die Achse exakt in der Kreismitte, bleibt der Abstand zum Boden beim Drehen immer gleich.'),
  makeQ('🛴 Auf welchem Untergrund rollt ein Tretroller am leichtesten und weitesten?', '🛣️ Auf glattem, festem Asphalt oder Gehwegplatten', ['🏖️ Im tiefen, weichen Spielplatzsand', '🌿 Im hohen, dichten Wiesengras', '🪨 Im groben Schotter aus dicken Steinen'], 'Wo bremst der Boden die kleinen Rollen am wenigsten ab?', 'Auf glattem, hartem Boden ist der Rollwiderstand klein; tiefer Sand oder hohes Gras bremsen stark.'),
  makeQ('🚒 Welches Fahrzeug hat Blaulicht und Martinshorn – und was machst du, wenn du es hörst?', '🚒 Feuerwehr/Rettungswagen – sofort am Gehweg warten und Platz lassen', ['🍦 Eiswagen – schnell auf die Straße winken gehen', '📦 Paketauto – mitten auf dem Zebrastreifen stehen bleiben', '🚜 Rasenmäher – die Ohren zuhalten und losrennen'], 'Einsatzfahrzeuge sind im Notfall unterwegs und haben freie Fahrt!', 'Hörst du das Martinshorn, bleibst du sicher auf dem Gehweg stehen und überquerst die Straße noch nicht.'),
  makeQ('🚲 Auf welcher Seite des Gehwegs dürfen kleine Kinder bis 8 Jahre mit dem Fahrrad fahren?', '🚶 Auf dem Gehweg – rücksichtsvoll und mit Schrittgeschwindigkeit bei Fußgängern', ['🛣️ Nur mitten auf der schnellen Bundesstraße', '🏎️ Auf der Autobahn neben den Lastwagen', '🚫 Kinder unter acht Jahren dürfen nirgends Rad fahren'], 'Kinder unter 8 Jahren müssen den Gehweg (oder baulich getrennten Radweg) nutzen und auf Fußgänger achten!', 'Bis zum 8. Geburtstag fahren Kinder auf dem Gehweg, nehmen Rücksicht und steigen an Fahrbahnquerungen ab.'),
  makeQ('🌧️ Wie verändert sich der Bremsweg von Rollern, Fahrrädern und Autos bei Nässe, Laub oder Glatteis?', '📏 Der Bremsweg wird deutlich länger als bei Trockenheit', ['🤏 Der Bremsweg wird bei Eis viel kürzer', '⚡ Jedes Fahrzeug steht auf Eis sofort still', '🟰 Nässe und Eis ändern das Bremsen überhaupt nicht'], 'Auf glattem Boden rutschen Reifen leichter weiter!', 'Bei Nässe, nassem Herbstlaub, Schnee oder Eis greifen Reifen schlechter – alle Fahrzeuge brauchen mehr Weg zum Anhalten.'),
  makeQ('⚽ Dein Ball rollt vom Spielplatz auf die Straße. Was ist die einzig richtige Reaktion?', '🛑 Am Gehwegrand stoppen, umschauen oder Erwachsene bitten', ['🏃 Sofort mit Blick nur auf den Ball hinterherrennen', '🙈 Augen zu und schnell den Ball zurückholen', '😠 Einen zweiten Ball hinterherwerfen'], 'Einen neuen Ball kann man kaufen – deine Sicherheit geht immer vor!', 'Niemals blind einem Ball auf die Fahrbahn nachlaufen: Erst am Bordstein anhalten und den Verkehr prüfen.'),
  makeQ('🛒 Warum hat ein Einkaufswagen vier drehbare Rollen statt vier flacher Holzklötze unten dran?', '🛒 Weil Rollen die Reibung verringern und sich leicht schieben lassen', ['🎵 Weil der Wagen nur so laut klappern kann', '🧊 Weil Holzklötze im Supermarkt schmelzen würden', '🧲 Weil Rollen magnetisch am Boden festkleben'], 'Denke an einen vollen Wasserkasten mit und ohne Rollwagen!', 'Räder verwandeln schweres Schleifen in leichtes Rollen – so bewegt man auch schwere Einkäufe mühelos.'),
  makeQ('🔦 Wo an deiner Kleidung oder deinem Ranzen wirken Reflektoren besonders gut?', '👟 Rundherum (vorne, hinten, seitlich) und an bewegten Armen/Beinen', ['🎒 Versteckt innen im geschlossenen Schulranzen', '🧥 Unter dem dicken Winterpullover versteckt', '🧢 Nur oben auf der Mütze Richtung Himmel'], 'Scheinwerfer von Autos strahlen von vorne, hinten und von der Seite relativ tief!', 'Sichtbare Reflektoren an allen Seiten – besonders an Hosenbeinen, Schuhen, Ärmeln und Ranzen – fallen sofort auf.')
];

const PHY_1_4_GENS = [
  (rng, idx) => {
    const rolling = [
      '⚽ Ein runder Fußball', '🥫 Eine liegende Konservendose', '🔮 Eine glatte Glasmurmel',
      '🛞 Ein aufgepumptes Fahrrad-Rad', '✏️ Ein runder Bleistift ohne Kanten', '🧻 Eine runde Papprolle',
      '🍊 Eine kugelrunde Orange', '🏀 Ein praller Basketball'
    ];
    const sliding = [
      '📗 Ein flaches Schulbuch', '🧱 Ein eckiger Holzbaustein', '📦 Ein geschlossener Pappkarton',
      '🧽 Ein flacher Tafelschwamm', '📏 Ein flaches Plastiklineal', '🎲 Ein kleiner Spielwürfel auf glatter Bahn',
      '🍱 Eine flache rechteckige Brotdose', '🪵 Ein flaches Holzbrettchen'
    ];
    const askRoll = idx % 2 === 0;
    const r1 = rolling[idx % rolling.length];
    const r2 = rolling[(idx + 2) % rolling.length];
    const r3 = rolling[(idx + 5) % rolling.length];
    const s1 = sliding[idx % sliding.length];
    const s2 = sliding[(idx + 3) % sliding.length];
    const s3 = sliding[(idx + 6) % sliding.length];

    return askRoll
      ? makeQ(`Rollen oder Rutschen (${idx}): Welcher Gegenstand ROLLT leicht eine Rampe hinunter?`, r1, [s1, s2, s3], 'Achte auf eine runde Form wie Kugel, Rad oder Walze!', `${r1} ist rund geformt und rollt über die Rampe ab.`)
      : makeQ(`Rollen oder Rutschen (${idx}): Welcher Gegenstand RUTSCHT flach über ein glattes Brett, statt zu rollen?`, s1, [r1, r2, r3], 'Flache Seiten ohne Rundung gleiten (rutschen) über die Fläche!', `${s1} liegt flach auf und rutscht, anstatt zu rollen.`);
  },
  (rng, idx) => {
    const situations = [
      { q: 'Du stehst an einer roten Fußgängerampel und weit und breit ist kein Auto zu sehen.', ok: '🔴 Ich warte geduldig an der Kante, bis es Grün wird', w1: '🏃 Ich renne schnell bei Rot hinüber', w2: '⚽ Ich spiele auf der Fahrbahn mit dem Ball', w3: '🚲 Ich klettere über das Ampelgeländer' },
      { q: 'Es ist ein nebliger Novembermorgen und du gehst zur ersten Stunde in die Schule.', ok: '🦺 Ich trage meine helle Jacke oder Warnweste mit Reflektoren', w1: '🌑 Ich ziehe extra komplett schwarze Sachen ohne Reflektor an', w2: '🕶️ Ich setze eine dunkle Sonnenbrille auf die Nase', w3: '🔦 Ich verstecke alle Katzenaugen unter dem Mantel' },
      { q: 'Du möchtest auf dem Schulweg zwischen zwei großen Lieferwagen die Straße überqueren.', ok: '🦓 Ich gehe weiter bis zum Zebrastreifen oder einer freien Stelle', w1: '🏃 Ich springe schnell zwischen den Wagen auf die Straße', w2: '🧎 Ich krabbele unter dem Lieferwagen hindurch', w3: '🙈 Ich gehe los, ohne links und rechts zu schauen' },
      { q: 'Du fährst am Nachmittag mit deinem Tretroller auf dem Gehweg an Fußgängern vorbei.', ok: '🪖 Ich trage meinen Helm und fahre langsam und rücksichtsvoll', w1: '🏎️ Ich rase dicht ohne Helm zwischen den Leuten durch', w2: '🙈 Ich fahre freihändig mit geschlossenen Augen', w3: '🎧 Ich setze laute Kopfhörer auf und schaue nicht nach vorn' },
      { q: 'Die Fußgängerampel springt vor dir gerade von Rot auf Grün um.', ok: '👀 Ich schaue trotzdem erst links und rechts nach abbiegenden Autos', w1: '📱 Ich schaue aufs Display und laufe blind los', w2: '🏃 Ich renne rückwärts auf die grüne Kreuzung', w3: '🛑 Ich warte, bis die Ampel wieder auf Rot schaltet' }
    ];
    const s = situations[idx % situations.length];
    return makeQ(
      `Sicher unterwegs (${idx}): ${s.q} Wie entscheidest du dich richtig?`,
      s.ok, [s.w1, s.w2, s.w3],
      'Sicherheit und gute Sicht gehen im Straßenverkehr immer vor Eile!',
      `Richtig: ${s.ok}.`
    );
  }
];

/* ============================================================================
   SACHUNTERRICHT KLASSE 2 (phy_2_1 bis phy_2_4)
   ============================================================================ */

// ---------------- WELT 2.1: TIERE & LEBENSRÄUME ----------------
const PHY_2_1_STATICS = [
  makeQ('🐕 Warum gehören Hund, Katze, Reh, Eichhörnchen und sogar der Wal zu den „Säugetieren“?', '🍼 Ihre Jungen trinken nach der Geburt Muttermilch', ['🪶 Sie haben alle Federn und einen Schnabel', '🐟 Sie atmen unter Wasser immer durch Kiemen', '🐜 Sie besitzen alle genau sechs dünne Beine'], 'Das Wort „säugen“ steckt direkt im Namen dieser Tiergruppe!', 'Säugetiere säugen ihren Nachwuchs mit Milch, atmen mit Lungen und haben meist Fell oder Haare.'),
  makeQ('🦅 Welche zwei Merkmale haben alle Vögel gemeinsam (auch Pinguin und Strauß, die nicht fliegen)?', '🪶 Sie tragen ein Federkleid, haben zwei Flügel und legen Eier', ['🦇 Sie haben alle ledrige Flughäute und scharfe Zähne', '🍼 Sie bringen lebende Junge zur Welt und säugen sie', '🐾 Sie haben alle vier Pfoten mit langem Fell'], 'Kein anderes heutiges Tier außer den Vögeln trägt echte Federn!', 'Alle Vögel besitzen Federn, einen zahnlosen Schnabel, zwei Flügel und schlüpfen aus Eiern.'),
  makeQ('🐟 Womit atmen Fische wie Karpfen, Hecht oder Forelle den gelösten Sauerstoff unter Wasser?', '🐟 Mit ihren durchbluteten Kiemen am Kopf', ['👃 Mit einem langen Rüssel über der Wasseroberfläche', '🫁 Mit einer großen Vogellunge im Schwanz', '🌿 Gar nicht – Fische brauchen niemals Sauerstoff'], 'Hinter den Kiemendeckeln strömt ständig Wasser vorbei!', 'Fische nehmen im Wasser gelösten Sauerstoff über ihre feinen Kiemen auf.'),
  makeQ('🐞 Woran erkennst du eindeutig, ob ein kleines Krabbeltier ein INSEKT ist (z. B. Marienkäfer, Biene, Ameise)?', '🐞 Es hat genau 6 Beine und einen dreigeteilten Körper', ['🕷️ Es hat genau 8 Beine und baut immer Spinnennetze', '🪱 Es hat überhaupt keine Beine wie ein Regenwurm', '🐌 Es trägt ein rundes Kalkhäuschen auf dem Rücken'], 'Zähle die Beine: 3 links und 3 rechts = 6 Beine!', 'Insekten haben Kopf, Brust, Hinterleib, zwei Fühler und genau 6 Beine. Spinnen haben 8 Beine.'),
  makeQ('🕷️ Warum ist eine Kreuzspinne KEIN Insekt, obwohl sie klein ist und krabbelt?', '🕷️ Spinnen haben 8 Beine und gehören zu den Spinnentieren', ['🦋 Spinnen haben bunte Schmetterlingsflügel aus Schuppen', '🐟 Spinnen leben nur tief unten im Meerwasser', '🦴 Spinnen haben ein schweres Knochenskelett wie Hunde'], 'Vergleiche 8 Spinnenbeine mit den 6 Beinen einer Ameise!', 'Spinnentiere besitzen 8 Beine und zwei Körperabschnitte – Insekten haben immer 6 Beine.'),
  makeQ('🦇 Zu welcher Tierklasse gehört die Fledermaus, die nachts mit Ultraschall Insekten jagt?', '🦇 Zu den Säugetieren (sie hat Fell und säugt ihr Junges)', ['🦅 Zu den Vögeln, weil sie Federn am Schwanz trägt', '🐝 Zu den Insekten, weil sie sechs Flügel besitzt', '🐸 Zu den Amphibien, weil sie aus Laich schlüpft'], 'Fledermäuse legen keine Eier und haben weiches Fell statt Federn!', 'Die Fledermaus ist das einzige aktiv fliegende Säugetier bei uns.'),
  makeQ('🐸 Wie entwickelt sich ein Grasfrosch im Teich vom Frühling bis zum Sommer?', '🥚 Vom Froschlaich über die Kaulquappe zum Frosch mit vier Beinen', ['🪺 Aus einem hartschaligen Vogelei hoch im Baum', '🍼 Er kommt sofort als fertiger kleiner Frosch lebend zur Welt', '🦋 Er spinnt sich als Raupe in einen trockenen Kokon ein'], 'Erst schwimmt die Kaulquappe mit Ruderschwanz und Kiemen wie ein kleiner Fisch!', 'Amphibien (Lurche) machen eine Verwandlung durch: Laich → Kaulquappe im Wasser → Frosch an Land.'),
  makeQ('🪱 Warum ist der Regenwurm im Gartenboden ein so wertvoller Helfer für alle Pflanzen?', '🌱 Er lockert die Erde mit Gängen und erzeugt fruchtbaren Humus', ['🍎 Er klettert auf Bäume und bestäubt die Apfelblüten', '🪨 Er frisst dicke Kieselsteine aus dem Gemüsebeet weg', '🔥 Er heizt den Boden im Winter auf zwanzig Grad auf'], 'Durch seine Röhren kommen Luft und Regenwasser tief an die Pflanzenwurzeln!', 'Regenwürmer durchlüften den Boden und wandeln welke Blätter in nährstoffreiche Erde um.'),
  makeQ('🌲 Welches dieser Wildtiere lebt typischerweise in unseren heimischen Wäldern?', '🦌 Das scheue Reh, das Wildschwein und der Fuchs', ['🦁 Der wilde Löwe und die langhalsige Giraffe', '🐧 Der Kaiserpinguin und der weiße Eisbär', '🦘 Das springende Känguru und der Koalabär'], 'Welche Tierspuren kannst du bei einem Waldspaziergang in Brandenburg oder Berlin entdecken?', 'Reh, Wildschwein, Rotfuchs, Dachs, Specht und Eichhörnchen sind typische Bewohner unserer Wälder.'),
  makeQ('🦆 Wozu hat eine Stockente am Teich Schwimmhäute zwischen ihren Zehen?', '🏊 Sie wirken im Wasser wie breite Paddel beim Schwimmen', ['🌳 Damit sie sich an glatten Baumstämmen festkrallen kann', '🕳️ Damit sie tiefe Erdhöhlen wie ein Maulwurf gräbt', '❄️ Damit ihre Füße im Sommer nicht zu warm werden'], 'Vergleiche den Entenfuß mit Schwimmflossen im Schwimmbad!', 'Durch die ausgespannten Schwimmhäute drückt der Entenfuß viel Wasser nach hinten weg.'),
  makeQ('🐄 Was unterscheidet „Nutztiere“ auf dem Bauernhof (z. B. Kuh, Schaf, Huhn) von „Wildtieren“ im Wald?', '🏡 Menschen versorgen sie und nutzen z. B. Milch, Wolle oder Eier', ['🌲 Nutztiere leben völlig frei ohne Menschen tief im Urwald', '🦖 Nutztiere sind bereits vor Millionen Jahren ausgestorben', '🐟 Nutztiere leben ausschließlich auf dem Grund der Tiefsee'], 'Woher kommen Schafwolle, Hühnereier und Kuhmilch?', 'Haus- und Nutztiere wurden vom Menschen gezähmt und müssen artgerecht gefüttert, gepflegt und geschützt werden.'),
  makeQ('🐇 Was gehört zu einer artgerechten Haltung von Kaninchen oder Meerschweinchen?', '🥕 Viel Platz zum Hoppeln, Artgenossen, frisches Futter und Wasser', ['📦 Ein winziger dunkler Schuhkarton ganz allein ohne Auslauf', '🍫 Jeden Tag Schokolade, Chips und laute Musik am Käfig', '🧸 Sie brauchen kein Futter, weil sie wie Stofftiere sind'], 'Kaninchen und Meerschweinchen sind gesellige Tiere – Einzelhaltung macht sie traurig!', 'Haustiere brauchen Gesellschaft, saubere Gehege mit viel Auslauf, Rückzugsorte und tägliche Pflege.'),
  makeQ('🦖 Woher wissen Forscher heute überhaupt, wie Dinosaurier vor über 65 Millionen Jahren aussahen?', '🦴 Durch versteinerte Knochen, Zähne und Fußspuren (Fossilien)', ['📸 Weil Steinzeitmenschen Fotos von Dinosauriern gemacht haben', '🏞️ Weil heute noch echte Tyrannosaurier im tiefen Wald leben', '📖 Weil Ritter im Mittelalter auf Dinosauriern geritten sind'], 'Als die ersten Menschen lebten, waren die großen Dinosaurier längst ausgestorben!', 'Paläontologen graben Fossilien (Versteinerungen) aus Gesteinsschichten aus und untersuchen sie.'),
  makeQ('🦕 Woran erkennen Forscher am Gebiss eines Dinosauriers, ob er Pflanzenfresser oder Fleischfresser war?', '🦷 Scharfe Dolchzähne = Fleischfresser; flache Mahl- oder Stiftzähne = Pflanzenfresser', ['🦴 Alle Dinosaurier hatten überhaupt keine Zähne im Maul', '🎨 Pflanzenfresser hatten grüne Knochen, Fleischfresser rote', '👣 Man erkennt das Essen nur an der Länge der Schwanzspitze'], 'Vergleiche die Reißzähne einer Katze mit den breiten Mahlzähnen einer Kuh!', 'Form und Abnutzung fossiler Zähne verraten genau, ob ein Dinosaurier Blätter zermahlte oder Beute riss.'),
  makeQ('🐝 Warum sind Wildbienen, Hummeln und Honigbienen für uns Menschen und die Natur unersetzlich?', '🌸 Sie bestäuben Blüten, damit daraus Früchte wie Äpfel und Beeren wachsen', ['🪵 Sie sägen im Herbst alte Äste von den Bäumen ab', '🌧️ Sie sorgen mit ihrem Summen für Regenwolken am Himmel', '🪨 Sie reinigen das Wasser in tiefen Bergseen'], 'Ohne Blütenbestäubung blieben Obstbäume, Erdbeerpflanzen und Tomaten fast ohne Früchte!', 'Beim Sammeln von Nektar und Pollen übertragen Bienen Blütenstaub – erst dadurch reifen Früchte und Samen.'),
  makeQ('🦋 Welche vier Stationen durchläuft ein Schmetterling bei seiner vollständigen Verwandlung?', '🥚 Ei → 🐛 gefräßige Raupe → 🫘 Puppe → 🦋 Schmetterling', ['🥚 Ei → 🐸 Kaulquappe → 🐟 kleiner Fisch → 🦋 Schmetterling', '🍼 Baby-Schmetterling mit Fell → 🦋 großer Schmetterling', '🌱 Pflanzensamen → 🌸 bunte Blüte → 🦋 Schmetterling'], 'Erst frisst die Raupe viele Blätter, dann verpuppt sie sich!', 'Aus dem Ei schlüpft die Raupe; in der Puppenhülle verwandelt sie sich zum fertigen Falter.'),
  makeQ('🔨 Warum meißelt der Buntspecht mit seinem kräftigen Schnabel gegen Baumrinde?', '🪲 Er sucht Insektenlarven im Holz und baut Nisthöhlen', ['🎵 Er möchte nur die Wanderer im Wald erschrecken', '🪓 Er fällt gesunde Bäume, um Dämme im Bach zu bauen', '🍯 Er zapft süßen Honig aus jedem Tannenzapfen'], 'Seine extralange klebrige Zunge holt Käferlarven tief aus den Gängen!', 'Der Specht findet unter morscher Rinde Larven und zimmert Höhlen, die später auch Meisen oder Fledermäuse nutzen.'),
  makeQ('🐗 Wie heißen die gestreiften Jungtiere des Wildschweins im Frühling?', '🐗 Frischlinge (ihre Mutter heißt Bache)', ['🦌 Rehkitze', '🐴 Fohlen', '🐑 Lämmer'], 'Ihr längsgestreiftes Fell tarnt sie perfekt im sonnengefleckten Waldboden!', 'Junge Wildschweine heißen Frischlinge. Vorsicht im Frühling: Eine Bache verteidigt ihre Frischlinge mutig!'),
  makeQ('🦊 Warum heißt ein Tier wie Fuchs oder Wildschwein „Allesfresser“?', '🍽️ Es frisst sowohl pflanzliche Nahrung (Beeren, Eicheln) als auch tierische Beute', ['🪨 Es frisst buchstäblich Steine, Metall und Plastikflaschen', '🌿 Es frisst ausschließlich grünes Gras wie ein Schaf', '🦅 Es frisst nur fliegende Vögel hoch in der Luft'], 'Im Sommer stehen Mäuse, Würmer, aber auch süße Waldbeeren und Fallobst auf dem Speiseplan!', 'Pflanzenfresser fressen Pflanzen, Fleischfresser Beute – Allesfresser nutzen beide Nahrungsquellen.'),
  makeQ('🐌 Wie schützt sich eine Weinbergschnecke vor Austrocknung im heißen Sommer oder vor Frost im Winter?', '🐚 Sie zieht sich ins Schneckenhaus zurück und verschließt es mit einem Deckel', ['🏃 Sie rennt blitzschnell in den nächsten Badesee', '🪶 Sie lässt sich dichtes Winterfell über dem Haus wachsen', '✈️ Sie fliegt im Herbst mit den Schwalben nach Süden'], 'Ihr Kalkhaus trägt die Schnecke immer auf dem Rücken mit!', 'Im Schneckenhaus ist sie vor Fressfeinden, trockener Hitze und Winterkälte geschützt.'),
  makeQ('🦉 Welcher Trick macht den Flug einer Eule in der Nacht fast völlig lautlos?', '🪶 Samtweiche, am Rand gezähnte Spezialfedern schlucken das Fluggeräusch', ['🔇 Die Eule schaltet beim Fliegen den Wind komplett ab', '🎈 Sie schwebt ohne Flügelschlag wie ein Heliumballon', '🦇 Sie hat glatte Gummiflügel ohne jede Feder'], 'So hört die Maus am Boden die heranfliegende Eule nicht – und die Eule hört jedes Rascheln!', 'Kammartig ausgefranste, weiche Federn verhindern Luftwirbel und machen den Eulenflug nahezu unhörbar.'),
  makeQ('🐾 Was solltest du tun, wenn du im Frühling ein scheinbar allein im hohen Gras liegendes Rehkitz siehst?', '🤫 Abstand halten, NICHT anfassen und ruhig weitergehen', ['🤗 Sofort streicheln und auf dem Arm nach Hause tragen', '🐕 Den Hund hinlaufen lassen, damit sie miteinander spielen', '🍼 Ihm Kuhmilch und Schokolade aus dem Rucksack füttern'], 'Die Rehmutter ist meist ganz in der Nähe – Menschengeruch am Kitz ist gefährlich!', 'Rehkitze drücken sich reglos zur Tarnung ins Gras. Niemals berühren, sonst verstößt die Ricke ihr Junges unter Umständen.'),
  makeQ('🦆 Welche Tiere leben gemeinsam im und am Lebensraum „Teich“?', '🐸 Frosch, Libelle, Stockente, Wasserläufer und Teichfisch', ['🐪 Kamel, Wüstenfuchs und Skorpion', '🐧 Pinguin, Walross und Eisbär', '🐐 Steinbock, Murmeltier und Steinadler'], 'Denke an Tiere, die Schilfufer und Süßwasser lieben!', 'Am Teich bilden Wasserpflanzen, Libellenlarven, Frösche, Fische und Wasservögel eine Lebensgemeinschaft.'),
  makeQ('🦖 Waren eigentlich ALLE Dinosaurier riesengroß wie ein Hochhaus?', '🦎 Nein, manche Dinosaurier waren nur etwa so klein wie ein Huhn', ['🏢 Ja, jeder einzelne Dinosaurier war mindestens zwanzig Meter lang', '🐋 Ja, alle Dinosaurier waren größer als ein heutiger Blauwal', '🐜 Nein, alle Dinosaurier waren winzig wie kleine Ameisen'], 'Compsognathus oder Microraptor waren zum Beispiel kaum größer als ein Huhn oder eine Krähe!', 'Es gab riesige Langhals-Dinosaurier (Sauropoden), aber auch viele kleine, flinke Arten – und aus kleinen Raubsauriern entwickelten sich unsere Vögel!'),
  makeQ('🐕 Welche besondere Sinnesleistung macht den Haushund zum tollen Helfer bei Rettungseinsätzen?', '👃 Sein extrem feiner Geruchssinn (millionenfach empfindlicher als unserer)', ['👓 Dass er Bücher und Straßenschilder vorlesen kann', '🔦 Dass seine Augen im Dunkeln wie Taschenlampen leuchten', '🐟 Dass er stundenlang unter Wasser durch Kiemen atmet'], 'Warum schnüffelt ein Hund beim Spaziergang fast ununterbrochen am Boden?', 'Hunde riechen feinste Duftspuren und finden als Such- und Rettungshunde sogar vermisste Menschen.')
];

const PHY_2_1_GENS = [
  (rng, idx) => {
    const animals = [
      { name: '🐕 Der Haushund', group: '🐾 Säugetier (Fell, säugt Junge)', w1: '🪶 Vogel (Federn, legt Eier)', w2: '🐞 Insekt (6 Beine, Fühler)', w3: '🐟 Fisch (Schuppen, Kiemen)' },
      { name: '🐿️ Das Eichhörnchen', group: '🐾 Säugetier (Fell, säugt Junge)', w1: '🪶 Vogel (Federn, legt Eier)', w2: '🐸 Amphibie (Laich im Teich)', w3: '🐞 Insekt (6 Beine, Fühler)' },
      { name: '🦇 Die Fledermaus', group: '🐾 Säugetier (Fell, säugt Junge)', w1: '🪶 Vogel (Federn, Schnabel)', w2: '🐞 Insekt (6 Beine, Fühler)', w3: '🐟 Fisch (Schuppen, Kiemen)' },
      { name: '🐋 Der große Blauwal', group: '🐾 Säugetier (atmet Luft, säugt Kalb)', w1: '🐟 Fisch (atmet durch Kiemen)', w2: '🐸 Amphibie (lebt am Waldrand)', w3: '🐞 Insekt (6 Beine, Fühler)' },
      { name: '🐦 Die singende Amsel', group: '🪶 Vogel (Federn, Schnabel, Eier)', w1: '🐾 Säugetier (Fell, Muttermilch)', w2: '🐞 Insekt (6 Beine, Fühler)', w3: '🐟 Fisch (Schuppen, Kiemen)' },
      { name: '🐧 Der schwimmende Pinguin', group: '🪶 Vogel (dichtes Federkleid, Eier)', w1: '🐟 Fisch (atmet durch Kiemen)', w2: '🐾 Säugetier (Fell, Muttermilch)', w3: '🐸 Amphibie (Froschlaich)' },
      { name: '🦉 Die nachtaktive Waldohreule', group: '🪶 Vogel (Federn, Schnabel, Eier)', w1: '🐾 Säugetier (Fell, Muttermilch)', w2: '🐞 Insekt (6 Beine, Fühler)', w3: '🕷️ Spinnentier (8 Beine)' },
      { name: '🐟 Der schuppige Karpfen', group: '🐟 Fisch (Kiemen, Flossen, Schuppen)', w1: '🐾 Säugetier (Lunge, Fell)', w2: '🪶 Vogel (Federn, Flügel)', w3: '🐞 Insekt (6 Beine, Fühler)' },
      { name: '🐞 Der gepunktete Marienkäfer', group: '🐞 Insekt (6 Beine, dreigeteilt)', w1: '🕷️ Spinnentier (8 Beine)', w2: '🐾 Säugetier (Fell, Milch)', w3: '🪶 Vogel (Federn, Schnabel)' },
      { name: '🐝 Die summende Honigbiene', group: '🐞 Insekt (6 Beine, zwei Fühler)', w1: '🪶 Vogel (Federn, Schnabel)', w2: '🕷️ Spinnentier (8 Beine)', w3: '🐾 Säugetier (Fell, Milch)' },
      { name: '🐜 Die kräftige Waldameise', group: '🐞 Insekt (6 Beine, dreigeteilt)', w1: '🕷️ Spinnentier (8 Beine)', w2: '🐸 Amphibie (Kaulquappe)', w3: '🐟 Fisch (Flossen, Kiemen)' },
      { name: '🦋 Der bunte Zitronenfalter', group: '🐞 Insekt (6 Beine, vier Flügel)', w1: '🪶 Vogel (Federn, Schnabel)', w2: '🐾 Säugetier (Fell, Milch)', w3: '🕷️ Spinnentier (8 Beine)' }
    ];
    const a = animals[idx % animals.length];
    return makeQ(
      `Tier-Forscher (${idx}): Zu welcher Tiergruppe gehört „${a.name}“?`,
      a.group, [a.w1, a.w2, a.w3],
      'Achte auf Körperbedeckung (Fell, Federn, Schuppen), Beinanzahl und Nachwuchs!',
      `${a.name} wird wegen seiner Merkmale eindeutig eingeordnet als: ${a.group}.`
    );
  },
  (rng, idx) => {
    const habitats = [
      { animal: '🦌 Reh und 🐗 Wildschwein', home: '🌲 Heimischer Mischwald', w1: '🏜️ Heiße trockene Sandwüste', w2: '🌊 Offenes salziges Polarmeer', w3: '🏠 Kleines Aquarium im Zimmer' },
      { animal: '🐸 Teichfrosch und 🦆 Stockente', home: '🏞️ Teich und schilfiges Seeufer', w1: '🏜️ Wasserlose Felswüste', w2: '🏔️ Verschneiter Viertausender-Gipfel', w3: '🌑 Tiefster trockener Dachboden' },
      { animal: '🐝 Wildbiene und 🦋 Schmetterling', home: '🌼 Blühende Sommerwiese und Garten', w1: '🌊 Dunkler Meeresboden der Tiefsee', w2: '🧊 Ewiges Packeis am Südpol', w3: '🕳️ Lichtlose Tropfsteinhöhle' },
      { animal: '🪱 Regenwurm und 🐾 Maulwurf', home: '🌱 Lockere Erde unter Wiese und Garten', w1: '🌲 Höchste Baumwipfel der Tannen', w2: '🌊 Offenes salziges Hochseewasser', w3: '🪨 Glatte Hausdächer in der Stadt' },
      { animal: '🐄 Milchkuh und 🐑 Wollschaf', home: '🏡 Bauernhof mit Weide und Stall', w1: '🌊 Tiefer Korallenriff-Ozean', w2: '🧊 Treibende Eisscholle am Nordpol', w3: '🌲 Unberührter tropischer Regenwald' }
    ];
    const h = habitats[idx % habitats.length];
    return makeQ(
      `Lebensräume (${idx}): Wo finden ${h.animal} ihr passendes Zuhause und Futter?`,
      h.home, [h.w1, h.w2, h.w3],
      'Überlege, welche Nahrung und Umgebung diese Tiere täglich brauchen!',
      `${h.animal} sind optimal an den Lebensraum „${h.home}“ angepasst.`
    );
  }
];

// ---------------- WELT 2.2: PFLANZEN, MARKT & ERNÄHRUNG ----------------
const PHY_2_2_STATICS = [
  makeQ('🌱 Welche Aufgabe haben die WURZELN einer Pflanze unter der Erde?', '⚓ Sie geben Halt im Boden und saugen Wasser mit Nährstoffen auf', ['🌸 Sie locken mit bunten Farben Bienen zur Bestäubung an', '☀️ Sie fangen unter der Erde helles Sonnenlicht ein', '🍎 Sie reifen im Herbst zu süßen Äpfeln heran'], 'Warum kippt ein großer Baum im Sturm meist nicht um und vertrocknet nicht?', 'Wurzeln verankern die Pflanze fest im Erdreich und nehmen Wasser sowie Mineralstoffe auf.'),
  makeQ('🌿 Wozu braucht eine grüne Pflanze ihren Stängel (bzw. ein Baum seinen Stamm)?', '🚰 Er trägt Blätter und Blüten zum Licht und leitet Wasser nach oben', ['😴 Darin schläft die Pflanze nachts und zieht die Blätter ein', '🪨 Er dient nur dazu, kleine Kieselsteine zu zerkleinern', '❄️ Er kühlt das Regenwasser im Sommer zu Eiswürfeln'], 'Stelle eine weiße Blume in gefärbtes Wasser – das Wasser steigt im Stängel bis in die Blüte!', 'Stängel und Stamm stützen die Pflanze und transportieren Wasser von den Wurzeln in alle Blätter.'),
  makeQ('🍃 Welche lebenswichtige Aufgabe erledigen die grünen BLÄTTER mithilfe von Sonnenlicht?', '☀️ Sie bilden mit Licht, Luft und Wasser Nahrung für die Pflanze (und Sauerstoff!)', ['🌧️ Sie gießen die Wurzeln, indem sie Wasser erzeugen', '🪲 Sie fangen bei jeder Gartenblume Fliegen als Futter', '🎨 Sie sind nur grün, damit Raupen sie besser finden'], 'Ohne grüne Blätter und Licht kann eine Pflanze nicht wachsen – und wir atmen ihren Sauerstoff!', 'In den grünen Blättern nutzt die Pflanze Sonnenlicht, Wasser und Luft zum Wachsen und gibt Sauerstoff ab.'),
  makeQ('🧪 Du legst Bohnensamen auf trockene Watte ins warme Zimmer (ohne einen Tropfen Wasser). Keimen sie?', '🚫 Nein, ohne Feuchtigkeit bleibt der trockene Samen in Ruhe', ['🌱 Ja, trockene Samen wachsen sogar doppelt so schnell', '🌸 Ja, schon nach einer Stunde blüht die Bohne bunt', '🧊 Nein, Bohnen keimen nur im eiskalten Gefrierschrank'], 'Denke an die trockenen Bohnen oder Kressesamen in der Samentüte im Laden!', 'Erst wenn Wasser den Samen aufquellen lässt (und es warm genug ist), beginnt die Keimung.'),
  makeQ('🍓 Wann haben Erdbeeren aus unserer eigenen Region (Freiland in Brandenburg/Deutschland) Saison?', '☀️ Im Frühsommer und Sommer (etwa Ende Mai bis Juli)', ['❄️ Mitten im verschneiten Januar und Februar', '🎄 Kurz vor Weihnachten Anfang Dezember', '🍂 Erst nach dem ersten Frost im späten November'], 'Warum schmecken heimische Erdbeeren im Juni so frisch und haben kurze Transportwege?', 'Heimische Freiland-Erdbeeren reifen bei uns im Frühsommer; im Winter müssten sie von weit her eingeflogen oder gefahren werden.'),
  makeQ('🛒 Warum ist es gut für die Umwelt, auf dem Markt „regionales und saisonales“ Obst und Gemüse zu kaufen?', '🚛 Es wächst in der Nähe zur passenden Jahreszeit und spart lange Transportwege', ['✈️ Es wurde einmal mit dem Flugzeug um die ganze Erde geflogen', '📦 Es ist immer dreifach in dicke Plastikfolie eingeschweißt', '🍬 Es enthält doppelt so viel künstlichen Zucker wie Süßigkeiten'], 'Ein Apfel aus Brandenburg im Herbst hat einen viel kürzeren Weg nach Berlin als ein Apfel aus Übersee!', 'Regionale Saisonware wird reif geerntet, schmeckt frisch und spart weite Lkw-, Schiffs- oder Flugtransporte.'),
  makeQ('⚖️ Eine Balkenwaage auf dem Wochenmarkt ist genau waagerecht im Gleichgewicht. Links liegt ein 500-g-Gewichtstein, rechts liegen Tomaten. Wie schwer sind die Tomaten?', '⚖️ Genau 500 Gramm', ['⚖️ Genau 1.000 Gramm (doppelt so schwer)', '⚖️ Nur 100 Gramm (viel leichter)', '⚖️ Das kann man an der Waage nicht erkennen'], 'Waagerechter Balken bedeutet: Links und rechts zieht exakt das gleiche Gewicht!', 'Steht die Balkenwaage im Gleichgewicht, haben die Tomaten dieselbe Masse wie das Wägestück: 500 g.'),
  makeQ('⚖️ Auf einer Balkenwaage sinkt die linke Schale mit der Melone tief nach unten, die rechte Schale mit dem Apfel steigt nach oben. Was ist schwerer?', '🍈 Die Melone auf der linken, abgesunkenen Seite ist schwerer', ['🍎 Der Apfel auf der rechten, oberen Seite ist schwerer', '🟰 Melone und Apfel sind auf das Gramm genau gleich schwer', '🎈 Die Melone ist innen hohl und leichter als Luft'], 'Genau wie auf der Spielplatz-Wippe: Welche Seite geht nach unten?', 'Die schwerere Last zieht ihre Waagschale nach unten; die leichtere Seite steigt nach oben.'),
  makeQ('🔺 Was zeigt uns die „Ernährungspyramide“ auf einen Blick?', '💧 Unten breit = reichlich (Wasser, Gemüse/Obst); oben schmal = sparsam (Süßes/Fettiges)', ['🍫 Oben in der Spitze steht, wovon man am allermeisten essen soll', '🚫 Dass man niemals Brot, Nudeln oder Kartoffeln essen darf', '🥤 Dass man am Tag nur einen einzigen Schluck Wasser trinken soll'], 'Das breite Fundament trägt den Alltag, die kleine Spitze oben ist für kleine Extras!', 'Getränke (Wasser), Gemüse, Obst und Vollkorn bilden die breite Basis; Süßigkeiten und Knabbereien stehen klein ganz oben.'),
  makeQ('🛍️ Wie vermeidest du beim Einkaufen im Supermarkt oder auf dem Wochenmarkt unnötigen Plastikmüll?', '🧺 Einen eigenen Stoffbeutel oder Korb und eine Mehrwegdose mitnehmen', ['🛍️ Für jeden einzelnen Apfel eine neue dünne Plastiktüte abreißen', ['🥤 Nur kleine Einweg-Trinkpäckchen mit Plastikstrohhalm kaufen'][0], '📦 Nur einzeln in Folie verpackte Gurken und geschälte Bananen wählen'], 'Mehrweg statt Einweg!', 'Stofftasche, Korb, unverpacktes Obst/Gemüse und Mehrwegflaschen sparen jede Woche viel Verpackungsmüll.'),
  makeQ('🍌 Wohin gehören Apfelgriebsch, Bananenschale und welke Salatblätter bei der Mülltrennung?', '🟤 In den Biomüll oder auf den Komposthaufen im Garten', ['🔵 In die blaue Papiertonne zu den Zeitungen', '🟢 In den Glascontainer für leere Flaschen', '🔋 In die Sammelbox für alte Batterien'], 'Auf dem Kompost verwandeln Regenwürmer und Kleinstlebewesen Pflanzenreste wieder in gute Gartenerde!', 'Pflanzliche Küchen- und Gartenabfälle gehören in die Biotonne oder auf den Kompost.'),
  makeQ('🥔 Wo wächst die essbare Kartoffelknolle an der Kartoffelpflanze (Vorsicht: die grünen Beeren oben sind giftig!)?', '🥔 Unter der Erde als Speicherknolle', ['🌳 Hoch oben wie Kirschen an einem dicken Baum', '🌻 Mitten in der Blüte über den Blättern', '🌊 Schwimmend auf der Oberfläche eines Teichs'], 'Deshalb werden Kartoffeln bei der Ernte aus der Ackererde ausgegraben!', 'Wir essen die unterirdischen Kartoffelknollen; grüne Pflanzenteile und Beeren der Kartoffel sind ungenießbar.'),
  makeQ('🌾 Aus welchem Pflanzenprodukt wird das Mehl für unser tägliches Brot und unsere Brötchen gemahlen?', '🌾 Aus den reifen Körnern von Getreide (z. B. Weizen, Roggen, Dinkel)', ['🥔 Aus den grünen Blättern der Kartoffelpflanze', '🍎 Aus den getrockneten Schalen von roten Äpfeln', '🌲 Aus der braunen Rinde von Tannen und Kiefern'], 'Auf gelben Sommerfeldern wachsen die Ähren voller Körner!', 'In der Mühle werden Getreidekörner wie Weizen, Roggen oder Dinkel zu feinem oder grobem Mehl vermahlen.'),
  makeQ('🌻 Wie verbreitet der Löwenzahn („Pusteblume“) seine Samen, damit an neuen Orten Blumen wachsen?', '🌬️ Mit kleinen weißen Flugschirmen schweben die Samen im Wind davon', ['🐟 Fische tragen die Samen durch Flüsse auf die Wiese', '🪨 Die Samen rollen als schwere Steine den Berg hinab', '🔥 Die Samen springen nur bei Waldbrand aus der Blüte'], 'Denke daran, was passiert, wenn du kräftig gegen eine Pusteblume bläst!', 'Jeder Löwenzahnsamen hängt an einem federleichten Schirmchen und wird vom Wind weit fortgetragen.'),
  makeQ('🍒 Welchen schlauen „Tauschhandel“ macht ein Kirschbaum mit Vögeln, die seine süßen Kirschen fressen?', '🐦 Der Vogel bekommt Fruchtfleisch und verteilt den harten Kirschkern an neuen Orten', ['🪺 Der Vogel muss dafür die Blätter des Baumes grün anmalen', '🐛 Der Baum fängt den Vogel mit klebrigen Ästen ein', '🚫 Gar keinen – aus gefressenen Kirschen wächst nie wieder ein Baum'], 'Der harte Stein (Samen) im Inneren wird vom Vogel nicht verdaut oder fallengelassen!', 'Viele fleischige Früchte locken Tiere an, die die unverdaulichen Samen weit entfernt wieder ausscheiden.'),
  makeQ('🥛 Welches Lebensmittel im Supermarkt stammt ursprünglich von einer Tierhaltung und NICHT von einer Pflanze?', '🧀 Käse, Joghurt und Butter (aus Milch)', ['🍓 Erdbeermarmelade aus Gartenfrüchten', '🥖 Haferflocken aus Getreidekörnern', '🌻 Sonnenblumenöl aus gepressten Kernen'], 'Überlege, woraus Butter, Quark und Käse in der Molkerei hergestellt werden!', 'Milch, Butter, Joghurt und Käse sind tierische Milchprodukte; Hafer, Sonnenblumenöl und Obst sind pflanzlich.'),
  makeQ('❄️ Wie bleiben frischer Joghurt, Milch oder Erdbeeren zu Hause länger haltbar, ohne schnell zu schimmeln?', '🧊 Gut verschlossen kühl im Kühlschrank lagern', ['☀️ Offen auf der warmen Fensterbank in der Sonne stehen lassen', '🔥 Direkt auf die eingeschaltete Heizung im Bad stellen', '🎒 Drei Wochen lang warm unten in der Sporttasche aufbewahren'], 'Kälte bremst das Wachstum von Schimmelpilzen und Bakterien stark ab!', 'Empfindliche frische Lebensmittel bleiben im kühlen Kühlschrank deutlich länger frisch und genießbar.'),
  makeQ('🧴 Woran erkennst du auf einer Getränkeflasche, dass sie nach dem Austrinken gereinigt und neu befüllt oder recycelt wird?', '♻️ Am Pfandzeichen auf dem Etikett (Rückgabe im Leergutautomaten)', ['🎨 Nur daran, dass der Deckel leuchtend blau gefärbt ist', '📏 Daran, dass die Flasche kleiner als zehn Zentimeter ist', '🧊 Daran, dass die Flasche aus echtem Eis besteht'], 'Beim Zurückbringen im Supermarkt bekommst du das Pfandgeld wieder!', 'Pfandflaschen (besonders Mehrwegflaschen) werden gesammelt, wiederbefüllt oder zu neuem Material verwertet.'),
  makeQ('🍅 Zu welchem Zeitpunkt braucht eine junge Kresse- oder Bohnenpflanze neben Wasser unbedingt auch LICHT?', '🌿 Sobald der grüne Spross mit Blättern aus der Erde schaut', ['🌑 Überhaupt nie – grüne Pflanzen wachsen im dunklen Schrank besser', '❄️ Nur mitten in der Nacht bei Vollmond', '📦 Nur solange der trockene Samen noch in der Tüte liegt'], 'Im dunklen Schrank werden Keimlinge blassgelb, dünn und kraftlos!', 'Nach dem Keimen braucht die junge Pflanze dringend Tageslicht, um kräftige grüne Blätter zu bilden.'),
  makeQ('🥕 Was solltest du mit frischem Obst und Gemüse vom Markt tun, bevor du hineinbeißt?', '🚰 Unter fließendem Wasser gründlich abwaschen', ['🧼 Zwanzig Minuten in heißer Waschmaschinenlauge kochen', '🎨 Mit Filzstiften bunt anmalen', '❄️ Immer erst drei Tage hart einfrieren'], 'Auf der Schale können noch Erde, Staub oder Spuren vom Transport sitzen!', 'Gründliches Waschen mit klarem Wasser entfernt Staub und Schmutz von Obst und Rohkost.'),
  makeQ('🌰 Wie heißen die Früchte der Eiche und der Rosskastanie, die wir im Herbst sammeln – und wozu braucht der Baum sie?', '🌱 Eicheln und Kastanien – es sind die Samen für neue junge Bäume', ['🪨 Holzsteine – der Baum wirft damit nach lauten Vögeln', '🍬 Zuckerperlen – sie lösen sich im Herbstregen zu Saft auf', '🍂 Trockene Rindenstücke ohne jede Aufgabe für den Baum'], 'Vergisst ein Eichhörnchen eine vergrabene Eichel, wächst dort im Frühling oft eine kleine Eiche!', 'Eicheln, Bucheckern und Kastanien enthalten den Samen samt Nährstoffvorrat für einen neuen Baum.'),
  makeQ('📰 In welche Tonne gehören alte Zeitungen, Pappkartons und vollgeschriebene Schulhefte (ohne Plastikfolie)?', '🔵 In die Altpapiertonne (daraus wird Recyclingpapier gemacht)', ['🟤 In die Biotonne zu den Bananenschalen', '🟢 In den Altglascontainer an der Straßenecke', '🚽 Hinuntergespült in die Schultoilette'], 'Altpapier spart beim Herstellen neuer Hefte viele Bäume, Wasser und Energie!', 'Sauberes Papier und flach gefaltete Kartons werden über die Papiertonne zu neuem Recyclingpapier verarbeitet.'),
  makeQ('🐝 Was passiert mit einer Apfelblüte am Baum, nachdem eine Biene sie im Frühling bestäubt hat?', '🍎 Die Blütenblätter fallen ab und aus dem Fruchtknoten wächst langsam ein Apfel', ['🌷 Die Apfelblüte verwandelt sich sofort in eine rote Tulpe', '❄️ Die Blüte bleibt das ganze Jahr unverändert bis zum Schnee', '🥔 Der Apfel wächst danach unterirdisch an den Wurzeln'], 'Am unteren Ende jedes Apfels siehst du noch die kleinen vertrockneten Reste der ehemaligen Blüte!', 'Nach der Bestäubung schwillt der Fruchtknoten der Blüte an und reift bis zum Herbst zum Apfel mit Kernen im Inneren.'),
  makeQ('🥣 Welches Getreide steckt in deinem Müsli, wenn du „Haferflocken“ isst?', '🌾 Gepresste Körner der Haferpflanze', ['🌽 Getrocknete Blätter der Tomatenpflanze', '🍓 Kleingehackte Kerne von roten Erdbeeren', '🌲 Geraspelte Zapfen einer hohen Kiefer'], 'Die Körner werden gedämpft und zwischen Walzen flach zu Flocken gequetscht!', 'Hafer ist ein heimisches Getreide mit langen Rispen – aus seinen Körnern werden nahrhafte Haferflocken gewalzt.'),
  makeQ('⚖️ Wie viele 100-Gramm-Gewichtsteine musst du auf die rechte Schale der Balkenwaage stellen, um 1 halbes Kilogramm (500 g) Äpfel links auszugleichen?', '⚖️ Genau 5 Gewichtsteine zu je 100 g', ['⚖️ Nur 1 Gewichtstein zu 100 g', '⚖️ Genau 10 Gewichtsteine zu je 100 g', '⚖️ Genau 50 Gewichtsteine zu je 100 g'], 'Zähle in Hunderterschritten bis 500: 100, 200, 300, 400, 500!', '5 · 100 g = 500 g (= ein halbes Kilogramm).')
];

const PHY_2_2_GENS = [
  (rng, idx) => {
    const parts = [
      { food: '🥕 Möhre (Karotte)', part: '🌱 Die dicke Wurzel aus der Erde', w1: '🌸 Die offene Blüte oben', w2: '🍃 Die grünen Laubblätter', w3: '🌳 Die Rinde eines Baumes' },
      { food: '🔴 Radieschen', part: '🌱 Die runde Speicherknolle/Wurzel aus der Erde', w1: '🌳 Eine Frucht hoch am Baum', w2: '🌸 Nur die weißen Blütenblätter', w3: '🌾 Ein trockenes Getreidekorn' },
      { food: '🥬 Kopfsalat und Spinat', part: '🍃 Die zarten grünen Blätter der Pflanze', w1: '🌱 Die tiefen holzigen Wurzeln', w2: '🌰 Den harten Kern einer Baumfrucht', w3: '🥔 Eine unterirdische Kartoffelknolle' },
      { food: '🍎 Apfel und 🍐 Birne', part: '🍎 Die reife Frucht mit den Samen (Kernen) darin', w1: '🌱 Die unterirdische Pfahlwurzel', w2: '🪵 Die braune Baumrinde vom Stamm', w3: '🍃 Die grünen Laubblätter der Krone' },
      { food: '🌻 Sonnenblumenkerne und 🫛 Erbsen', part: '🌰 Die nahrhaften Samen der Pflanze', w1: '🌱 Die feinen Faserwurzeln im Boden', w2: '🪵 Den hohlen Stängel der Pflanze', w3: '🍃 Nur die äußeren grünen Kelchblätter' },
      { food: '🥦 Brokkoli und Blumenkohl', part: '🌸 Die noch geschlossenen Blütenstände (Knospen)', w1: '🌱 Die langen Wurzeln tief im Acker', w2: '🍎 Eine süße Beere vom Strauch', w3: '🥔 Eine braune Knolle unter der Erde' },
      { food: '🍅 Rote Tomate und 🥒 Gurke', part: '🍅 Die saftige Frucht der Pflanze (mit Samen innen)', w1: '🌱 Die verzweigte Wurzel unter der Erde', w2: '🪵 Den holzigen Stamm eines Waldbaums', w3: '🌾 Die trockene Ähre vom Weizenfeld' },
      { food: '🥔 Kartoffel', part: '🥔 Die unterirdische Speicherknolle der Pflanze', w1: '🍏 Die grüne Beere oben am Kraut (giftig!)', w2: '🍃 Die grünen Blätter über dem Boden', w3: '🌸 Die violett-weißen Blütenblätter' }
    ];
    const p = parts[idx % parts.length];
    return makeQ(
      `Pflanzen auf dem Teller (${idx}): Welchen Teil der Pflanze essen wir bei „${p.food}“?`,
      p.part, [p.w1, p.w2, p.w3],
      'Überlege, wo genau dieser Teil an der Pflanze wächst (unter der Erde, am Stängel, als Blatt, Blüte oder Frucht)!',
      `Bei ${p.food} nutzen wir als Lebensmittel: ${p.part}.`
    );
  },
  (rng, idx) => {
    const wastes = [
      { item: '🍌 Bananenschale und 🍎 Apfelrest', bin: '🟤 Biotonne / Kompost', w1: '🔵 Blaue Altpapiertonne', w2: '🟢 Altglascontainer', w3: '🔋 Batterie-Sammelbox' },
      { item: '📦 Pappkarton und 📰 alte Zeitung', bin: '🔵 Blaue Altpapiertonne', w1: '🟤 Biotonne / Kompost', w2: '🟢 Altglascontainer', w3: '🪨 Bauschutt-Mulde' },
      { item: '🫙 Leeres Marmeladenglas (ohne Deckel)', bin: '🟢 Altglascontainer (nach Farbe sortiert)', w1: '🔵 Blaue Altpapiertonne', w2: '🟤 Biotonne / Kompost', w3: '🚽 Abfluss im Badezimmer' },
      { item: '🥛 Leerer Joghurtbecher aus Kunststoff', bin: '🟡 Gelbe Tonne / Wertstofftonne', w1: '🟤 Biotonne / Kompost', w2: '🔵 Blaue Altpapiertonne', w3: '🟢 Altglascontainer' },
      { item: '🔋 Leere Batterie aus der Taschenlampe', bin: '🔋 Batterie-Sammelbox im Laden / Wertstoffhof', w1: '🟤 Biotonne / Kompost', w2: '🔵 Blaue Altpapiertonne', w3: '🌳 Einfach im Park ins Gebüsch' }
    ];
    const w = wastes[idx % wastes.length];
    return makeQ(
      `Abfall richtig trennen (${idx}): Wohin gehört „${w.item}“, damit Rohstoffe geschont werden?`,
      w.bin, [w.w1, w.w2, w.w3],
      'Saubere Mülltrennung macht echtes Recycling möglich!',
      `${w.item} entsorgst du richtig über: ${w.bin}.`
    );
  }
];

// ---------------- WELT 2.3: HÄUSER, BAUSTOFFE & STABILITÄT ----------------
const PHY_2_3_STATICS = [
  makeQ('⛺ Wie wohnten die Jäger und Sammler der Altsteinzeit, als sie den Tierherden hinterherzogen?', '⛺ In Höhlen oder schnell abbaubaren Zelten aus Stangen und Fellen', ['🏢 In hohen Beton-Hochhäusern mit Aufzug und Glasfenstern', '🏰 In gemauerten Ritterburgen mit tiefer Zugbrücke', '🧱 In Reihenhäusern mit Ziegeldach und Zentralheizung'], 'Wer ständig weiterwandert, braucht eine Behausung, die sich schnell auf- und abbauen lässt!', 'Als Nomaden nutzten die Menschen der Altsteinzeit schützende Felshöhlen oder tragbare Fellzelte.'),
  makeQ('🏰 Warum baute man Ritterburgen im Mittelalter oft auf steilen Hügeln oder mit einem Wassergraben drumherum?', '🛡️ Zum Schutz vor Angreifern und für weite Sicht ins Land', ['🏖️ Nur damit die Ritter im Sommer einen Badestrand hatten', '🛒 Damit der Weg zum Supermarkt im Tal besonders lang war', '❄️ Weil es auf Bergspitzen im Winter viel wärmer ist'], 'Dicke Steinmauern, Zugbrücke und hoher Bergfried dienten der Verteidigung!', 'Burgen waren Wehrbauten: Höhenlage, dicke Mauern und Burggraben schützten die Bewohner.'),
  makeQ('🏘️ Woraus besteht das dunkle Balkengerüst mit hell ausgefüllten Feldern bei einem traditionellen „Fachwerkhaus“?', '🪵 Aus einem tragenden Holzbalken-Gerüst, ausgefüllt mit Lehm oder Ziegeln', ['🧊 Aus gepressten Eisblöcken und durchsichtiger Plastikfolie', '🔩 Komplett aus reinem Kupferblech ohne jedes Holz', '📄 Aus gestapelten Kartons mit bunter Wandfarbe'], 'In vielen historischen Altstädten sieht man heute noch die kunstvollen Holzbalken in der Hauswand!', 'Beim Fachwerkbau trägt ein verzimmertes Skelett aus Holzbalken das Haus; die Gefache wurden mit Lehmgeflecht oder Ziegeln gefüllt.'),
  makeQ('🧱 Warum setzt man beim Mauern einer Ziegelwand die Steine in jeder Reihe um einen halben Stein versetzt („Mauerverband“)?', '🧱 Damit keine durchgehende Senkrechtfuge entsteht und die Wand fest zusammenhält', ['🎨 Nur weil ein Schachbrettmuster bunter aussieht', '⏱️ Weil man so überhaupt keinen Mörtel zwischen den Steinen braucht', '🪶 Weil die Ziegelsteine dadurch halb so schwer werden'], 'Teste es mit Klemmbausteinen: Türmchen Fuge-auf-Fuge kippen sofort auseinander!', 'Im Mauerverband überbrückt jeder Stein die Fuge darunter – das Gewicht verteilt sich stabil nach unten.'),
  makeQ('🔺 Welche geometrische Form macht Fachwerkbrücken, Kräne und Dachstühle besonders verwindungssteif und stabil?', '🔺 Das Dreieck (es lässt sich an den Ecken nicht einfach schief drücken)', ['⬜ Ein loses Viereck ohne Querstrebe (es klappt leicht zur Seite)', '⭕ Ein weicher Gummiring ohne feste Streben', '〰️ Eine gewellte Schnur ohne gerade Balken'], 'Drücke vier verbundene Streifen zu einem Quadrat: Es verschiebt sich – eine Querstrebe teilt es in zwei feste Dreiecke!', 'Dreiecke aus festen Streben können ihre Winkel nicht verändern und machen Brücken, Kräne und Dächer extrem stabil.'),
  makeQ('📄 Ein flaches Blatt Papier zwischen zwei Büchern biegt sich unter einer Münze sofort durch. Mit welchem Falt-Trick trägt dasselbe Blatt plötzlich ein ganzes Mäppchen?', '〰️ Wenn man das Papier im Zickzack wie eine Ziehharmonika faltet', ['✂️ Wenn man das Blatt in zwanzig kleine Schnipsel schneidet', '💧 Wenn man das Papier vorher komplett in Wasser einweicht', '🎈 Wenn man das Blatt ganz flach lässt und bunt anmalt'], 'Genauso funktioniert auch die gewellte Schicht im Inneren von stabiler Wellpappe!', 'Durch Zickzack-Falten (Profilbildung) wird dünnes Papier viel biegesteifer und trägt erstaunliche Lasten.'),
  makeQ('🌉 Warum konnten schon die alten Römer Steinbrücken ganz ohne Stahlträger bauen, die bis heute stehen?', '🏛️ Keilförmige Steine im Rundbogen klemmen sich unter Druck gegenseitig fest', ['🧲 Die Römer benutzten ausschließlich magnetische Zaubersteine', '🪵 Die Steine waren leichter als Wasser und schwebten von selbst', '🧴 Sie klebten die Brücken mit Baumharz an den Wolken fest'], 'Ganz oben in der Mitte sitzt der „Schlussstein“ und presst alle Bogensteine fest aneinander!', 'Eine Bogenbrücke leitet jede Last von oben als Druckkraft seitlich über die Keilsteine in die Widerlager am Ufer.'),
  makeQ('🗼 Worauf kommt es beim Bau eines hohen Turms besonders an, damit er sicher steht und nicht leicht umkippt?', '📐 Ein breites, festes Fundament unten und möglichst gerade nach oben bauen', ['🙃 Unten ganz schmal und dünn beginnen und oben immer breiter und schwerer bauen', ['🏖️ Den Turm schief auf losen, rollenden Murmeln errichten'][0], '🪶 Die leichtesten Teile nach ganz unten und schwere Steine schief an eine Seite hängen'], 'Schau dir den Berliner Fernsehturm oder einen Leuchtturm an: Unten breit verankert!', 'Ein breiter Fuß (tief liegender Schwerpunkt) und senkrechte Lastabtragung geben hohen Türmen Standfestigkeit.'),
  makeQ('🪵 Welche typischen Eigenschaften hat trockenes Bauholz im Vergleich zu Stein oder Stahl?', '🪵 Leicht zu sägen und wärmedämmend, aber brennbar und vor Dauerfeuchte zu schützen', ['🪨 Völlig unbrennbar im Feuer und durchsichtig wie Fensterglas', '🧲 Stark magnetisch wie Eisen und doppelt so schwer wie Stein', '💧 Löst sich im ersten Regenschauer wie Würfelzucker auf'], 'Warum streicht oder überdacht man Gartenhäuschen aus Holz?', 'Holz ist ein nachwachsender, gut formbarer Baustoff, muss aber vor Feuer und Fäulnis durch Dauernässe geschützt werden.'),
  makeQ('🪨 Woraus wird „Beton“ angerührt, bevor er auf der Baustelle steinhart trocknet und abbindet?', '🪨 Aus Zement, Sand/Kies und Wasser (oft verstärkt mit Stahlstäben)', ['🌾 Aus Weizenmehl, Milch und grauer Lebensmittelfarbe', '🪵 Aus Sägespänen, Baumblättern und kaltem Tee', '🧊 Aus zerstoßenem Eis und grauem Straßensalz'], 'Erst lässt er sich flüssig in jede Schalungsform gießen, danach härtet er zu künstlichem Stein aus!', 'Zement, Kies/Sand und Wasser härten chemisch zu druckfestem Beton aus; mit Stahlgittern wird daraus zugfester Stahlbeton.'),
  makeQ('🪟 Warum bestehen moderne Hausfenster meist aus ZWEI oder DREI Glasscheiben mit einer Zwischenschicht statt nur aus einer dünnen Scheibe?', '🌡️ Die eingeschlossene Schicht dazwischen dämmt hervorragend gegen Kälte und Straßenlärm', ['🪨 Weil eine einzelne Scheibe gar kein Tageslicht ins Zimmer lässt', '🧲 Weil erst drei Glasscheiben zusammen magnetisch werden', '🌧️ Weil Regenwasser eine einzelne Glasscheibe sofort auflöst'], 'Erinnere dich: Eingeschlossene Luft oder Edelgas zwischen Scheiben lässt kaum Wärme entweichen!', 'Mehrfach-Isolierverglasung hält im Winter die Heizwärme im Haus und sperrt Lärm von draußen aus.'),
  makeQ('🚰 Woher kommt das frische Trinkwasser, wenn du zu Hause in Küche oder Bad den Wasserhahn aufdrehst?', '🏭 Aus dem Wasserwerk über unterirdische Trinkwasser-Rohrleitungen ins Haus', ['☁️ Direkt ungefiltert aus der Dachrinne vom Hausdach', '🌊 Direkt salzig durch einen Schlauch aus der Nordsee', '🧊 Aus einem geheimen Eisblock unter jedem Waschbecken'], 'Tief im frostfreien Boden unter den Straßen liegen große Frischwasserrohre!', 'Wasserwerke fördern und reinigen Grund- oder Uferfiltratwasser und pumpen es durch das Rohrnetz in jedes Haus.'),
  makeQ('🚽 Wohin fließt das schmutzige Abwasser aus Waschbecken, Dusche und Toilette, nachdem es im Abfluss verschwindet?', '♻️ Durch Kanalrohre ins Klärwerk, wo es gründlich gereinigt wird', ['🏞️ Ungereinigt direkt auf den nächsten Kinderspielplatz', '🚰 Sofort wieder direkt zurück in den Trinkwasserhahn der Küche', '☁️ Es verdampft schon im Abflussrohr vollständig zu Luft'], 'Deshalb gehören weder Müll noch Farben oder Feuchttücher in die Toilette!', 'Über die Kanalisation gelangt das Abwasser ins Klärwerk und wird dort in mehreren Stufen gesäubert.'),
  makeQ('🔥 Wie sparen wir zu Hause im Winter Heizenergie, wenn wir trotzdem frische Luft im Klassenzimmer oder Kinderzimmer brauchen?', '🪟 Kurz 5 Minuten „Stoßlüften“ (Fenster weit auf, Heizung runter) statt stundenlang Kipplüften', ['🪟 Das Fenster den ganzen Winter gekippt lassen und die Heizung voll aufdrehen', ['🧊 Gar nicht mehr lüften vom November bis zum April'][0], '🚪 Die Haustür offen lassen und den Kühlschrank öffnen'], 'Beim kurzen Stoßlüften tauscht sich die verbrauchte Luft schnell aus, ohne dass die Wände auskühlen!', 'Kurzes kräftiges Stoßlüften bei abgedrehtem Heizkörper bringt frischen Sauerstoff und spart viel Heizwärme.'),
  makeQ('🏠 Warum haben Häuser in regen- und schneereichen Gegenden meist ein schräges Sattel- oder Ziegeldach?', '🌧️ Damit Regenwasser und schmelzender Schnee schnell in die Dachrinne abfließen', ['🛹 Damit Katzen auf dem Dach besser Schlitten fahren können', '🎈 Damit der Wind das Haus leichter hochheben kann', '☀️ Weil schräge Dächer im Winter gar keinen Schatten werfen'], 'Was würde passieren, wenn tonnenschwerer nasser Schnee monatelang flach liegen bliebe?', 'Von geneigten Dachflächen laufen Regen und Schmelzwasser zuverlässig über Dachrinne und Fallrohr ab.'),
  makeQ('🧱 Woraus werden klassische rote Mauerziegel und Dachziegel schon seit Jahrtausenden hergestellt?', '🔥 Aus geformtem Lehm/Ton, der im Brennofen bei großer Hitze hart gebrannt wird', ['🪵 Aus rot lackiertem Tannenholz aus dem Sägewerk', '🍬 Aus geschmolzenem rotem Zucker und trockenem Sand', '🪨 Sie wachsen fertig rechteckig an Sträuchern im Gebirge'], 'Ungebrannter Ton weicht im Wasser wieder auf – erst das Brennen macht ihn wasserfest und steinhart!', 'Geformter Ton wird getrocknet und bei rund 1.000 °C zu wetterfesten, druckstabilen Ziegeln gebrannt.'),
  makeQ('🔩 Welcher Baustoff eignet sich besonders gut für dünne, aber extrem zugfeste Seile an Hängebrücken oder Kränen?', '🔩 Stahl (eine feste Metalllegierung mit Eisen)', ['🪟 Durchsichtiges Fensterglas', '🧱 Gebrannter roter Lehmziegel', '🪨 Trockener Mörtel aus Sand'], 'Glas und Stein brechen, wenn man stark daran zieht – welches Material hält enorme Zugkräfte aus?', 'Stahlseile sind biegsam und zugleich enorm zugfest – ideal für Hängebrücken, Aufzüge und Baukräne.'),
  makeQ('🏠 Welches Zimmer gab es in einfachen Häusern vor 150 Jahren meistens noch NICHT so wie heute?', '🚿 Ein gekacheltes Badezimmer mit fließend warmem Wasser und Spültoilette', ['🛏️ Einen Schlafplatz mit Decken für die Nacht', '🍳 Eine Feuerstelle oder Küche zum Kochen', '🚪 Eine Eingangstür aus festem Holz'], 'Wasser musste man früher oft erst mit Eimern vom Hofbrunnen holen!', 'Fließendes Warmwasser, eigene Badezimmer und Zentralheizung in jeder Wohnung sind geschichtlich noch recht jung.'),
  makeQ('🧥 Was macht eine Dämmschicht (z. B. Mineralwolle oder Holzfaserplatten) außen an der Hauswand und unter dem Dach?', '🌡️ Sie wirkt wie ein warmer Wintermantel fürs Haus und hält Wärme im Winter drinnen', ['🔊 Sie sorgt dafür, dass das Haus doppelt so schwer auf den Boden drückt', '💧 Sie saugt Regenwasser von außen ins Wohnzimmer hinein', '⚡ Sie erzeugt von allein elektrischen Strom für den Fernseher'], 'Im Sommer hält gute Wärmedämmung übrigens auch die große Hitze länger draußen!', 'Wärmedämmung verlangsamt den Wärmeaustausch durch Wände und Dach und spart enorm viel Heizenergie.'),
  makeQ('🪜 Warum stehen eine Bockleiter (Stehleiter) oder ein Fotostativ so wackelfrei auf dem Boden?', '🔺 Aufgeklappt bilden die Beine mit dem Boden ein stabiles Dreieck bzw. Dreibein', ['🧲 Unten an jeder Leiter kleben starke Elektromagnete', '🪶 Leitern schweben ein Stück über dem Fußboden', '⭕ Die Leiterbeine bestehen aus weichem Gummi'], 'Ein Stuhl mit drei Beinen kippelt selbst auf unebenem Boden nicht!', 'Die aufgeklappte A-Form bildet ein festes Dreieck, das nicht seitlich zusammenklappen kann.'),
  makeQ('🧱 Wozu streicht der Maurer „Mörtel“ in die Fugen zwischen die einzelnen Ziegelsteine?', '🤝 Der Mörtel gleicht Unebenheiten aus und verbindet die Steine nach dem Erhärten fest', ['🧼 Damit man die Steine jeden Abend wieder leicht herausziehen kann', '🎨 Nur als weiße Verzierung ohne jede Haltekraft', '🧊 Damit die Mauer im Sommer von innen eiskalt bleibt'], 'Ohne Mörtel würden trockene Steine bei seitlichem Druck viel leichter verrutschen!', 'Frischer Mörtel bettet die Ziegel gleichmäßig ein und härtet zu einem festen Mauerverbund aus.'),
  makeQ('🏗️ Wie heißt der Plan, den Architekten vor dem Hausbau genau von oben zeichnen, um Zimmer, Türen und Wände einzuteilen?', '📐 Der Grundriss des Hauses', ['🗺️ Die Weltkarte der Kontinente', '📜 Die Speisekarte der Baustelle', '🎵 Das Notenblatt des Maurers'], 'Man schaut dabei senkrecht von oben ins Haus, als wäre das Dach abgenommen!', 'Ein Grundriss zeigt maßstabsgetreu die Anordnung von Wänden, Zimmern, Fenstern und Türen von oben.'),
  makeQ('⚡ Warum darf man beim Aufhängen eines Bildes nicht einfach blind überall tief in die Zimmerwand bohren?', '⚠️ Unter dem Putz verlaufen unsichtbare Stromkabel und Wasserleitungen', ['🎈 Die ganze Hauswand platzt sonst wie ein Luftballon', '🐜 Hinter jeder Tapete wohnen tausend wilde Bienen', '🪟 Aus jedem Bohrloch wächst sofort ein neues Fenster'], 'Senkrecht und waagerecht zu Steckdosen, Lichtschaltern und Wasserhähnen liegen oft Leitungen in der Wand!', 'Ein angebohrtes Stromkabel ist lebensgefährlich, ein angebohrtes Wasserrohr verursacht Wasserschäden.'),
  makeQ('🌉 Eine Spielzeugbrücke aus zwei dünnen Holzleisten biegt sich in der Mitte stark durch. Wie kannst du sie ohne längere Leisten verstärken?', '🏛️ Einen stützenden Pfeiler darunterstellen oder ein Geländer-Fachwerk seitlich anbauen', ['💧 Die dünnen Holzleisten eine Stunde in heißem Wasser weichkochen', '🪨 Noch fünf schwere Steine genau auf die durchhängende Mitte legen', '✂️ Beide Holzleisten in der Mitte halb durchsägen'], 'Entweder die freie Spannweite durch einen Pfeiler verkürzen – oder die Seiten durch Dreiecke versteifen!', 'Stützpfeiler von unten, Bögen oder seitliche Fachwerk-Dreiecke erhöhen die Tragkraft einer Brücke sofort.'),
  makeQ('♻️ Warum baut man heute immer häufiger auch mehrstöckige moderne Schulgebäude wieder mit viel Holz?', '🌲 Holz wächst im Wald nach, speichert Kohlenstoff und schafft ein gutes Raumklima', ['🪨 Weil es auf der Erde überhaupt keine Steine und keinen Sand mehr gibt', '🔥 Weil Holz überhaupt niemals brennen oder warm werden kann', '🪟 Weil dicke Holzbalken genauso durchsichtig sind wie Fensterglas'], 'Moderne dicke Brettsperrholz-Wände sind erstaunlich tragfähig und nachhaltig!', 'Nachhaltig bewirtschaftetes Bauholz schont Klima und Ressourcen im Vergleich zu energieintensivem Zement.')
];

const PHY_2_3_GENS = [
  (rng, idx) => {
    const materials = [
      { use: '🪟 eine Fensterscheibe, die Tageslicht ins Zimmer lässt und Regen abhält', mat: '🪟 Klares Fensterglas (lichtdurchlässig und wasserfest)', w1: '🧱 Gebrannter Ziegelstein (undurchsichtig)', w2: '📄 Dünnes Schreibpapier (weicht bei Regen auf)', w3: '🧶 Gestrickte Schafwolle (undurchsichtig und nass)' },
      { use: '🏠 tragende, wetterfeste Außenmauern eines Steinhauses', mat: '🧱 Mauerziegel oder Betonsteine mit Mörtel', w1: '📄 Gefaltetes Seidenpapier aus dem Bastelheft', w2: '🧊 Gepresste Eiswürfel aus dem Kühlschrank', w3: '🧽 Weicher gelber Küchenschwamm' },
      { use: '🪚 kräftige Dachbalken für den Dachstuhl eines Wohnhauses', mat: '🪵 Stabiles, trockenes Bauholz (z. B. Fichte oder Eiche)', w1: '🪟 Dünnes, sprödes Trinkglas', w2: '🏺 Ungebrannter, weicher feuchter Ton', w3: '🧶 Lose Baumwollfäden' },
      { use: '🌉 dicke Tragseile für eine lange Hängebrücke über einen Fluss', mat: '🔩 Zugfeste Seile aus geflochtenem Stahl', w1: '🧱 Aneinandergereihte spröde Lehmziegel', w2: '🪟 Stangen aus zerbrechlichem Fensterglas', w3: '🕯️ Gegossene Stangen aus Kerzenwachs' },
      { use: '🧥 eine wärmende Dämmschicht unter dem Hausdach gegen Winterkälte', mat: '🐑 Dämmplatten mit vielen kleinen Luftpolstern (z. B. Holzfaser/Mineralwolle)', w1: '🔩 Massive kalte Eisenplatten, die Wärme schnell wegleiten', w2: '🧊 Gefrorene Wasserblöcke unter den Dachziegeln', w3: '🪨 Nasse Kieselsteine ohne Zwischenraum' },
      { use: '🚰 dichte Trinkwasserrohre in der Badezimmerwand', mat: '🔩 Rostfreies Metallrohr (z. B. Kupfer/Edelstahl) oder fester Kunststoff', w1: '📦 Gerollte Pappe aus alten Schuhkartons', w2: '🥖 Ausgehöhlte trockene Brotstangen', w3: '🧶 Gewebter Stoffschlauch aus Baumwolle' }
    ];
    const m = materials[idx % materials.length];
    return makeQ(
      `Baustoff-Prüfung (${idx}): Welches Material eignet sich am besten für ${m.use}?`,
      m.mat, [m.w1, m.w2, m.w3],
      'Prüfe Festigkeit, Wasserfestigkeit, Gewicht und Lichtdurchlässigkeit des Baustoffs!',
      `Für diesen Zweck passt am besten: ${m.mat}.`
    );
  },
  (rng, idx) => {
    const checks = [
      { q: 'Du stapelst Bausteine genau Kante über Kante ohne Überlappung zu einer schmalen Wand.', res: '⚠️ Instabil: Entlang der durchgehenden Fuge kippt die Wand leicht um', w1: '🏆 Besonders stabil: Durchgehende Fugen halten wie Klebstoff', w2: '🧲 Die Steine werden dadurch automatisch magnetisch', w3: '🪶 Die Wand schwebt dadurch leichter auf dem Tisch' },
      { q: 'Du mauerst Bausteine versetzt im Verband, sodass jeder Stein zwei Steine darunter verbindet.', res: '🧱 Stabil: Die Kräfte verteilen sich und die Mauer hält fest zusammen', w1: '💥 Instabil: Versetzte Steine fallen sofort von allein um', w2: '💧 Die Mauer löst sich dadurch bei Luftzug auf', w3: '🚫 Auf diese Weise kann man gar keine zweite Reihe bauen' },
      { q: 'Du baust in ein wackeliges Viereck-Gerüst aus Holzstreben eine schräge Querstrebe (Diagonale) ein.', res: '🔺 Stabil: Es entstehen zwei feste Dreiecke, nichts klappt mehr schief', w1: '📉 Instabil: Die Querstrebe macht das Gerüst doppelt so wackelig', w2: '⭕ Aus dem Viereck wird dadurch eine rollende Kugel', w3: '✂️ Die Ecken lösen sich durch die Strebe von selbst' },
      { q: 'Du faltest einen dünnen Papierstreifen im Zickzack und legst ihn als Brücke über zwei Bücher.', res: '🌉 Stabil: Das gefaltete Profil trägt viel mehr Gewicht als ein flaches Blatt', w1: '📄 Schwächer: Gefaltetes Papier trägt weniger als vorher', w2: '🪨 Das Papier wird dadurch schwer wie ein Ziegelstein', w3: '🔥 Das Papier erwärmt sich beim Falten auf hundert Grad' }
    ];
    const c = checks[idx % checks.length];
    return makeQ(
      `Baumeister-Experiment (${idx}): ${c.q} Was beobachtest du?`,
      c.res, [c.w1, c.w2, c.w3],
      'Denke an Mauerverband, Dreiecks-Streben und Faltprofile!',
      `Beobachtung beim Bauen: ${c.res}.`
    );
  }
];

// ---------------- WELT 2.4: UHREN, KALENDER & MAGNET-SPIELE ----------------
const PHY_2_4_STATICS = [
  makeQ('⏳ Wie misst eine klassische Sanduhr (z. B. beim Zähneputzen) eine feste Zeitspanne?', '⏳ Feiner Sand rieselt durch eine enge Stelle gleichmäßig von oben nach unten', ['☀️ Ein Schatten wandert über das Glasgehäuse im Sonnenlicht', '🔋 Ein kleiner Elektromotor dreht den Sand im Kreis herum', '🧲 Ein Magnet zieht den Sand alle drei Minuten nach oben'], 'Ist der obere Teil leer, sind z. B. genau 3 Minuten vergangen – dann dreht man sie um!', 'Bei gleichbleibender Sandmenge und Engstelle dauert das Durchrieseln jedes Mal gleich lang.'),
  makeQ('☀️ Warum zeigt eine Sonnenuhr im Schulgarten die Uhrzeit an – und wann versagt sie?', '☀️ Der Schatten des Stabs wandert mit der Sonne; nachts und bei Wolken fehlt der Schatten', ['🌧️ Sie funktioniert nur bei dichtem Regen und mitten in der Nacht', '🔋 Sie läuft mit einer Batterie weiter, auch wenn es stockdunkel ist', '❄️ Der Schattenstab dreht sich durch einen kleinen Motor im Stein'], 'Ohne direkten Sonnenschein wirft der Zeigerstab keinen scharfen Schatten auf die Stundenskala!', 'Durch den scheinbaren Lauf der Sonne wandert der Schatten über das Zifferblatt – aber nur bei Sonnenschein am Tag.'),
  makeQ('🕰️ Welche Aufgabe haben der KURZE und der LANGE Zeiger auf einer analogen Wand- oder Armbanduhr?', '🕰️ Der kurze Zeiger zeigt die Stunden, der lange Zeiger die Minuten', ['🕰️ Der lange Zeiger zeigt die Stunden, der kurze die Sekunden', '🕰️ Beide Zeiger zeigen immer nur die Wochentage von Montag bis Sonntag', '🕰️ Der kurze Zeiger zeigt das Wetter, der lange die Temperatur'], 'Eselsbrücke: Kurz = Stunde, Lang = Minute!', 'Auf dem Zifferblatt wandert der kurze Stundenzeiger langsam von Zahl zu Zahl, der lange Minutenzeiger einmal pro Stunde rundherum.'),
  makeQ('📅 Warum gab es schon vor Jahrtausenden Wasseruhren, Kerzenuhren und Sanduhren neben der Sonnenuhr?', '🌙 Damit man Zeitspannen auch nachts, im Haus und bei bewölktem Himmel messen konnte', ['☀️ Weil die Sonne früher nur einmal im Monat am Himmel schien', '🧊 Weil Sonnenuhren im Sommer in der Hitze geschmolzen sind', '🎵 Weil Kerzenuhren jede volle Stunde laut Musik spielten'], 'Wie sollte eine Nachtwache sonst wissen, wann ihre Schicht im Dunkeln vorbei war?', 'Gleichmäßig abbrennende Kerzen mit Marken, auslaufendes Wasser oder rieselnder Sand funktionierten unabhängig vom Sonnenlicht.'),
  makeQ('🧲 Zieht ein Magnet eigentlich JEDES glänzende Metallstück an (z. B. auch eine Alu-Dose oder einen Kupfercent)?', '🚫 Nein, kräftig angezogen werden vor allem Gegenstände mit Eisen (z. B. Stahl)', ['✅ Ja, ausnahmslos jedes Metall von Gold über Silber bis Aluminium', '🪵 Ja, ein starker Magnet zieht sogar trockenes Holz und Glas an', '🪙 Er zieht nur Goldmünzen an, aber niemals eiserne Nägel'], 'Halte einmal einen Magneten an Alufolie und danach an eine Büroklammer aus Stahl!', 'Aluminium, Kupfer, Messing, Gold und Silber sind nicht ferromagnetisch; eisenhaltiger Stahl wird dagegen stark angezogen.'),
  makeQ('🧲 Wie heißen die beiden Enden eines Stab- oder Hufeisenmagneten, die oft rot und grün (oder blau) lackiert sind?', '🧭 Nordpol und Südpol', ['🧭 Ostpol und Westpol', '➕ Pluspol und Minuspol wie an einer Batterie', '🔥 Heißpol und Kaltpol'], 'Genau nach den beiden Haupthimmelsrichtungen eines Kompasses benannt!', 'Jeder Magnet besitzt zwei Pole, an denen die Magnetkraft am stärksten ist: Nordpol und Südpol.'),
  makeQ('🧲 Was spürst du, wenn du die beiden GLEICHEN Pole zweier Stabmagnete (z. B. Nordpol an Nordpol) einander annäherst?', '↔️ Sie stoßen einander kräftig ab', ['🤝 Sie ziehen einander besonders fest an', '💤 Man spürt überhaupt keine Kraft mehr', '🔥 Beide Magnete werden sofort heiß'], 'Merksatz: „Gleichnamige Pole stoßen sich ab, ungleichnamige Pole ziehen sich an!“', 'Nordpol und Nordpol (sowie Südpol und Südpol) stoßen sich ab; Nordpol und Südpol ziehen sich an.'),
  makeQ('📄 Wirkt ein Magnet unter einer dünnen Tischplatte aus Holz oder Pappe noch auf eine Büroklammer oben darauf?', '✨ Ja, die Magnetkraft wirkt durch Holz, Papier, Glas und Kunststoff hindurch', ['🚫 Nein, schon ein dünnes Blatt Papier blockiert jede Magnetkraft komplett', '🔥 Nur wenn man das Papier vorher nass macht', '🪵 Nein, stattdessen klebt dann das Papier am Magneten fest'], 'Genau so funktionieren lustige Magnet-Figurenspiele auf einem Papp-Spielfeld!', 'Magnetfelder durchdringen nichtmagnetische Stoffe wie Papier, Pappe, Glas, Wasser, Plastik und dünnes Holz problemlos.'),
  makeQ('🧲 Wo ist die Anziehungskraft an einem geraden Stabmagneten auf Eisenspäne oder Büroklammern am stärksten?', '🧲 Außen an den beiden Enden (den Magnetpolen), in der Mitte kaum', ['🎯 Genau in der Mitte zwischen den beiden Farben', '🟰 Überall auf den Millimeter genau gleich stark', '💨 Nur zehn Zentimeter weit entfernt in der Luft'], 'Taucht man einen Stabmagneten in Büroklammern, hängen dicke Büschel an beiden Enden, die Mitte bleibt fast frei!', 'An den Polen (Nord- und Südpol) treten die magnetischen Kräfte gebündelt aus und sind dort am stärksten.'),
  makeQ('🚪 Wo begegnen dir unsichtbar eingebaute Magnete fast jeden Tag zu Hause?', '🧊 In der Gummidichtung der Kühlschranktür, an Schrankverschlüssen und Pinnwänden', ['🍞 Im Inneren jedes Vollkornbrotes beim Bäcker', '🪴 In den Wurzeln jeder grünen Zimmerpflanze', '🧦 In jedem Paar gestrickter Wollsocken'], 'Warum zieht sich die Kühlschranktür auf den letzten Zentimetern fast wie von selbst dicht zu?', 'Ein umlaufendes Magnetband in der Türdichtung hält den Kühlschrank luftdicht geschlossen.'),
  makeQ('🥄 Mit welchem einfachen Werkzeug hebelst du einen fest eingedrückten Deckel einer Kakaodose viel leichter auf als mit den bloßen Fingern?', '🥄 Mit einem stabilen Löffelstiel als Hebel über den Dosenrand', ['🪶 Mit einer weichen Vogelfeder durch Streicheln', '🧶 Indem du einen Wollfaden auf den Deckel legst', '🔦 Indem du mit einer Taschenlampe auf die Dose leuchtest'], 'Ein langer starrer Stiel über einer Kante vergrößert deine Kraft enorm!', 'Der Löffel wirkt als einfacher Hebel: Langer Weg am Griff erzeugt große Kraft an der kurzen Spitze unter dem Deckel.'),
  makeQ('🪨 Mit welchem Werkzeug kann ein einzelner Mensch einen schweren Stein im Garten anheben, den er mit den Händen nicht hochbekommt?', '🪵 Mit einer langen, stabilen Eisen- oder Holzstange und einem kleinen Unterlegstein (Hebel)', ['📏 Mit einem kurzen weichen Radiergummi aus dem Etui', '🧹 Indem er mit einem Besen über den Stein fegt', '🎈 Indem er zwei Luftballons an den Stein knotet'], 'Der kleine Stein liegt dicht am großen Felsen als Drehpunkt, du drückst am langen Ende nach unten!', 'Schon in der Antike nutzten Menschen lange Hebelstangen, um tonnenschwere Quader anzuheben.'),
  makeQ('🛞 Welche uralte Erfindung vor über 5.000 Jahren veränderte den Transport von schweren Lasten auf dem Land für immer?', '🛞 Die Erfindung von Rad und Achse für Karren und Wagen', ['📱 Die Erfindung des Smartphones mit Touchscreen', '✈️ Die Erfindung des Düsenflugzeugs aus Aluminium', '🚂 Die Erfindung der elektrischen Straßenbahn'], 'Vorher musste man alles tragen, auf Tragetiere packen oder mühsam auf Schleifen ziehen!', 'Rad und drehbare Achse zählen zu den wichtigsten technischen Erfindungen der Menschheitsgeschichte.'),
  makeQ('📖 Welche berühmte Erfindung von Johannes Gutenberg vor rund 575 Jahren machte Bücher für viele Menschen bezahlbar?', '🖨️ Der Buchdruck mit beweglichen Metall-Buchstaben (Lettern)', ['📺 Der Farbfernseher für jedes Wohnzimmer', '💡 Die elektrische Glühlampe mit Schalter', '🚲 Das Mountainbike mit Gangschaltung'], 'Vor Gutenberg musste jedes einzelne Buch monatelang von Hand mit Feder und Tinte abgeschrieben werden!', 'Durch Gutenbergs Druckerpresse und wiederverwendbare Bleilettern konnten Bücher schnell und in großer Zahl gedruckt werden.'),
  makeQ('💡 Wofür wurden Thomas Alva Edison und andere Erfinder vor rund 145 Jahren weltberühmt?', '💡 Für die alltagstaugliche elektrische Glühlampe und Stromnetze', ['🔥 Dafür, dass sie als Erste überhaupt das Feuer entdeckten', '🛞 Dafür, dass sie das allererste Holzrad schnitzten', '🧭 Dafür, dass sie die Himmelsrichtungen abschafften'], 'Vorher beleuchtete man Straßen und Zimmer abends mit Kerzen, Öllampen oder Gaslaternen!', 'Die elektrische Beleuchtung ersetzte rußende, feuergefährliche Kerzen und Gaslampen in Häusern und Städten.'),
  makeQ('🧭 Was ist im Inneren eines klassischen Wander-Kompasses eigentlich verbaut?', '🧲 Eine frei drehbare, leichte Magnetnadel, die sich nach dem Erdmagnetfeld ausrichtet', ['🔋 Ein kleiner Computerchip mit Internetverbindung', '⏳ Eine winzige Sanduhr mit buntem Quarzsand', '🌻 Ein getrocknetes Blatt, das sich zur Sonne dreht'], 'Deshalb darf man beim Ablesen keinen anderen Magneten direkt neben den Kompass halten!', 'Die Erde wirkt selbst wie ein riesiger schwacher Magnet und dreht die magnetische Kompassnadel in Nord-Süd-Richtung.'),
  makeQ('💳 Warum sollte man starke Magnete nicht direkt auf Magnetstreifen-Karten oder empfindliche alte Datenträger drücken?', '⚠️ Das starke Magnetfeld kann gespeicherte Magnetdaten löschen', ['🔥 Die Plastikkarte fängt durch den Magneten sofort Feuer', '🧊 Die Karte gefriert dadurch zu einem festen Eisklumpen', '🎈 Die Karte wird dadurch zehnmal schwerer im Portemonnaie'], 'Auf einem Magnetstreifen sind Infos als winzige magnetische Muster gespeichert!', 'Ein kräftiger Dauermagnet bringt die feine magnetische Ordnung auf Magnetstreifen durcheinander.'),
  makeQ('✂️ Welches Alltagsgerät besteht eigentlich aus ZWEI über eine Schraube verbundenen Hebeln mit scharfen Schneiden?', '✂️ Eine Bastelschere (oder eine Zange)', ['📏 Ein gerades Holzlineal ohne Gelenk', '✏️ Ein gespitzter Buntstift aus Zedernholz', '🧽 Ein weicher Schwamm zum Tafelwischen'], 'Schau auf die kleine Schraube in der Mitte der Schere – dort sitzt der gemeinsame Drehpunkt!', 'Schere, Zange und Nussknacker nutzen das Doppelhebel-Prinzip rund um ihr Drehgelenk.'),
  makeQ('📅 Wann hat das Kalenderjahr einen zusätzlichen 366. Tag (den 29. Februar) – und wie nennt man so ein Jahr?', '📅 Alle vier Jahre in einem „Schaltjahr“', ['📅 Jedes einzelne Jahr ohne Ausnahme', '📅 Nur alle hundert Jahre im Monat August', '📅 Immer dann, wenn im Januar viel Schnee liegt'], 'Die Erde braucht für eine Sonnenrunde ca. 365 Tage und 6 Stunden – viermal 6 Stunden ergeben 1 ganzen Zusatztag!', 'Alle vier Jahre gleicht der 29. Februar im Schaltjahr die fehlenden Vierteltage der Erdumlaufbahn aus.'),
  makeQ('🗓️ Mit welchem Körper-Trick kannst du ohne Kalender prüfen, ob ein Monat 30 oder 31 Tage hat?', '👊 Mit den Fingerknöcheln (Berg = 31 Tage) und Zwischenräumen (Tal = 30 bzw. 28/29 Tage) der Faust', ['👂 Indem man an beiden Ohrläppchen zählt', '🦶 Indem man die Länge des großen Zehs misst', '👁️ Indem man dreimal schnell hintereinander blinzelt'], 'Januar = 1. Knöchel (31), Februar = 1. Tal (28/29), März = 2. Knöchel (31) ...', 'Der Knöchel-Trick zeigt zuverlässig alle langen Monate mit 31 Tagen (Knöchel) und die kürzeren Monate dazwischen.'),
  makeQ('🔩 Auf den Boden ist eine Schale voller Büroklammern aus Stahl in trockenen Spielsand gefallen. Wie trennst du beides blitzschnell?', '🧲 Mit einem Magneten darüberfahren – er zieht nur die Stahlklammern aus dem Sand', ['💧 Einen Eimer Wasser darüberkippen, damit die Klammern oben schwimmen', '🌬️ Kräftig pusten, damit die schweren Stahlklammern wegfliegen', '🔦 Mit einer Lampe leuchten, bis die Klammern von selbst heraushüpfen'], 'Sand ist nicht magnetisch, die Büroklammern aus Stahl dagegen schon!', 'Magnete trennen eisenhaltige Teile sauber aus nichtmagnetischen Gemischen – genau so sortieren auch Recyclinganlagen Weißblechdosen aus.'),
  makeQ('🕰️ Wie viele Sekunden dauert genau 1 volle Minute, wenn der dünne Sekundenzeiger einmal rund um das Zifferblatt läuft?', '⏱️ Genau 60 Sekunden', ['⏱️ Genau 100 Sekunden', '⏱️ Nur 24 Sekunden', '⏱️ Genau 12 Sekunden'], '1 Minute = 60 Sekunden, und 1 Stunde = 60 Minuten!', 'Eine volle Runde des Sekundenzeigers dauert immer genau 60 Sekunden.'),
  makeQ('🌰 Warum lässt sich eine harte Walnuss mit einem Nussknacker leicht knacken, mit zwei bloßen Fingern aber fast gar nicht?', '💪 Die langen Griffe des Nussknackers verstärken unsere Handkraft als Hebel am Drehgelenk', ['🔥 Der Nussknacker erhitzt die Nussschale, bis sie weich wird', '🧲 Ein Magnet im Nussknacker sprengt die harte Schale von innen', '💧 Der Nussknacker weicht die Schale mit Wasser auf'], 'Legst du die Nuss dicht ans Gelenk und drückst außen an den langen Griffen, ist die Hebelkraft am größten!', 'Der Nussknacker ist ein einseitiger Doppelhebel und vervielfacht deine Druckkraft auf die Nussschale.'),
  makeQ('🐟 Bei einem Angelspiel im Kindergarten hängen kleine Holz-Fische an einer Schnur mit Magnet. Warum klappt das, obwohl Holz nicht magnetisch ist?', '🔩 Vorne an der Nase jedes Holzfisches steckt eine kleine Eisenschraube oder Metallkappe', ['🪵 Bunt angemaltes Holz wird durch Farbe plötzlich magnetisch', '💧 Die Fische wurden vorher in Salzwasser eingelegt', '🧶 Die Schnur klebt mit Honig am Holz fest'], 'Schau dir die Schnauze der Spielfische genau an – dort blitzt ein kleines Stück Eisenmetall!', 'Ein kleines Eisenteil am Holzspielzeug reicht aus, damit der Magnet an der Angelschnur sicher andockt.'),
  makeQ('🚲 Welche Erfindung steckt hinter dem Namen „Draisine“ (Karl Drais, 1817), dem Ur-Großvater unseres heutigen Fahrrads?', '🚲 Ein hölzernes Laufrad mit zwei Rädern hintereinander und Lenker, noch ganz ohne Pedale', ['🚗 Das erste moderne Elektroauto mit vier Gummireifen', '🚂 Eine schwere Dampflokomotive auf Eisenschienen', '🚁 Ein kleiner Hubschrauber zum Treten in der Luft'], 'Man stieß sich genau wie heute kleine Kinder auf dem Laufrad abwechselnd mit den Füßen vom Boden ab!', 'Karl Drais erfand 1817 die zweirädrige Laufmaschine – erst später kamen Tretkurbeln, Kette und Luftreifen hinzu.')
];

const PHY_2_4_GENS = [
  (rng, idx) => {
    const magneticItems = [
      '📎 Eine Büroklammer aus blankem Stahl',
      '🔩 Ein eiserner Zimmermannsnagel',
      '🔧 Ein Schraubenschlüssel aus Werkzeugstahl',
      '🥫 Eine Konservendose aus Weißblech (Stahlblech)',
      '🪡 Eine feine Nähnadel aus gehärtetem Stahl',
      '🔩 Eine eiserne Schraubenmutter aus der Werkstatt',
      '✂️ Die Stahlklinge einer Bastelschere',
      '🧲 Die Eisenspitze eines kleinen Schraubendrehers'
    ];
    const nonMagneticItems = [
      '✏️ Ein Holzbleistift aus dem Mäppchen',
      '🧽 Ein weicher Radiergummi aus Kautschuk',
      '🪟 Eine kleine Glasmurmel aus dem Beutel',
      '📏 Ein biegsames Lineal aus Kunststoff',
      '📄 Ein gefaltetes Blatt Schreibpapier',
      '🥫 Ein Stück dünne Haushalts-Alufolie (Aluminium!)',
      '🧶 Ein buntes Knäuel aus Schafwolle',
      '🪵 Ein trockener Tannenzapfen aus dem Wald',
      '🪨 Ein grauer Kieselstein vom Wegesrand',
      '🪙 Ein kupferummanteltes 1-Cent-Stück? Achtung: Nein – ein reines Stück Kupferdraht!'
    ];
    const pureNonMag = nonMagneticItems.slice(0, 9); // 100 % eindeutig nichtmagnetisch!
    const askMag = idx % 2 === 0;
    const m1 = magneticItems[idx % magneticItems.length];
    const m2 = magneticItems[(idx + 2) % magneticItems.length];
    const m3 = magneticItems[(idx + 5) % magneticItems.length];
    const n1 = pureNonMag[idx % pureNonMag.length];
    const n2 = pureNonMag[(idx + 3) % pureNonMag.length];
    const n3 = pureNonMag[(idx + 6) % pureNonMag.length];

    if (askMag) {
      return makeQ(
        `Magnet-Labor (${idx}): Welcher dieser vier Gegenstände wird vom Hufeisenmagneten ANGEZOGEN?`,
        m1, [n1, n2, n3],
        'Suche nach einem Gegenstand, in dem Eisen bzw. Stahl steckt!',
        `${m1} enthält Eisen/Stahl und wird daher kräftig vom Magneten angezogen.`
      );
    }
    return makeQ(
      `Magnet-Labor (${idx}): Welcher Gegenstand wird vom Magneten NICHT angezogen?`,
      n1, [m1, m2, m3],
      'Holz, Glas, Plastik, Papier, Stein und Aluminium werden nicht vom Magneten angezogen!',
      `${n1} enthält kein Eisen und reagiert deshalb nicht auf den Magneten.`
    );
  },
  (rng, idx) => {
    const tools = [
      { task: 'genau 3 Minuten Zähneputz-Zeit ohne Strom abmessen', tool: '⏳ Eine kleine Drei-Minuten-Sanduhr', w1: '🧲 Ein rot-grüner Stabmagnet', w2: '⚖️ Eine Balkenwaage mit Gewichten', w3: '📏 Ein dreißig Zentimeter langes Lineal' },
      { task: 'eine harte Haselnuss oder Walnuss ohne Hammer öffnen', tool: '🌰 Ein Nussknacker (Doppelhebel)', w1: '☀️ Eine steinerne Sonnenuhr', w2: '🌡️ Ein Zimmerthermometer aus Glas', w3: '🧭 Ein kleiner Wanderkompass' },
      { task: 'im dichten Wald bei Wolken herausfinden, wo Norden liegt', tool: '🧭 Ein Magnet-Kompass in der Hand', w1: '☀️ Eine Sonnenuhr ohne Sonnenlicht', w2: '⏳ Eine kleine Sanduhr aus Plastik', w3: '🌰 Ein metallener Nussknacker' },
      { task: 'einen schweren Blumenkübel zum Putzen über die Terrasse rollen', tool: '🛞 Ein Rollbrett mit drehbaren Rädern', w1: '⏳ Eine umgedrehte Glocken-Sanduhr', w2: '🌡️ Ein Fieberthermometer', w3: '🧭 Ein kleiner Taschenkompass' },
      { task: 'eine heruntergefallene Nähnadel aus Stahl unter dem Schrank hervorholen', tool: '🧲 Ein Stabmagnet an einem Stiel', w1: '⏳ Eine gefüllte Küchen-Sanduhr', w2: '🪵 Ein trockener Kochlöffel aus Holz', w3: '📏 Ein kurzes Plastik-Geodreieck' }
    ];
    const t = tools[idx % tools.length];
    return makeQ(
      `Clevere Werkzeuge & Erfindungen (${idx}): Was nutzt du am besten, wenn du ${t.task} willst?`,
      t.tool, [t.w1, t.w2, t.w3],
      'Überlege, welches physikalische Prinzip (Zeitmessung, Hebel, Rolle oder Magnetkraft) hier hilft!',
      `${t.tool} löst diese Alltagsaufgabe zuverlässig.`
    );
  }
];

const SACHKUNDE_12_BANKS = {
  phy_1_1: { statics: PHY_1_1_STATICS, gens: PHY_1_1_GENS },
  phy_1_2: { statics: PHY_1_2_STATICS, gens: PHY_1_2_GENS },
  phy_1_3: { statics: PHY_1_3_STATICS, gens: PHY_1_3_GENS },
  phy_1_4: { statics: PHY_1_4_STATICS, gens: PHY_1_4_GENS },
  phy_2_1: { statics: PHY_2_1_STATICS, gens: PHY_2_1_GENS },
  phy_2_2: { statics: PHY_2_2_STATICS, gens: PHY_2_2_GENS },
  phy_2_3: { statics: PHY_2_3_STATICS, gens: PHY_2_3_GENS },
  phy_2_4: { statics: PHY_2_4_STATICS, gens: PHY_2_4_GENS }
};

export function getSachkunde12QuestionsV34(campaignKey, worldId, targetCount = 100) {
  const bankKey = `${campaignKey}_${worldId}`;
  const entry = SACHKUNDE_12_BANKS[bankKey];
  if (!entry) return null;
  return assembleHybridDeck(`v34_sk12_${bankKey}`, entry.statics, entry.gens, targetCount);
}