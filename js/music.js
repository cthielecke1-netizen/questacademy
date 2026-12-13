// js/music.js
// Prozeduraler 16-Bit-Chiptune-Soundtrack (Web Audio API) – Volle 16-Takt-Kompositionen (256 Sechzehntel pro Lied!)
// Themen: Hub (Dunkel/Mysteriös), Welt 1 (Wald), Welt 2 (Wüste/Magma), Welt 3 (Astral/Krater), Welt 4 (Uhrwerk), Innenraum & Bosskampf

const NOTE_OFFSETS = {
  C: 0, 'C#': 1, Db: 1, D: 2, 'D#': 3, Eb: 3, E: 4, F: 5,
  'F#': 6, Gb: 6, G: 7, 'G#': 8, Ab: 8, A: 9, 'A#': 10, Bb: 10, B: 11
};

function noteToFreq(note) {
  if (!note || note === '.' || note === '-') return 0;
  const m = /^([A-G](?:#|b)?)(-?\d)$/.exec(note);
  if (!m) return 0;
  const midi = (parseInt(m[2], 10) + 1) * 12 + NOTE_OFFSETS[m[1]];
  return 440 * Math.pow(2, (midi - 69) / 12);
}

// Wandelt lesbare Takt-Strings ("C5 . E5 . | G5 - . .") sauber in Noten-Arrays um
function seq(...bars) {
  return bars
    .join(' ')
    .replace(/\|/g, ' ')
    .trim()
    .split(/\s+/);
}

/* ============================================================================
   ALLE 7 HINTERGRUND-THEMEN MIT JEWEILS 16 VOLLEN TAKTEN (256 SECHZEHNTEL)
   Struktur jeweils: Takt 1-8 (A/B-Teil) + Takt 9-16 (C-Teil / Epische Brücke & Turnaround)
   ============================================================================ */
const TRACKS = {
  hub: {
    // Physik-Akademie & Titelbildschirm: Dunkles, tiefes Mysterien-Thema in E-Moll (72 BPM, 16 Takte)
    bpm: 120,
    leadWave: 'triangle', leadVol: 0.155,
    harmWave: 'sine',     harmVol: 0.085,
    bassWave: 'triangle', bassVol: 0.145,
    perc: 'none',
    lead: seq(
      // Takt 1-2: Tiefer Ruf aus dem Schatten (Em -> Cmaj7)
      'E4 - - B3 G4 - F#4 - | E4 - - B3 C4 - - .',
      // Takt 3-4: Dunkle Moll-Wendung über Am6 -> B7
      'A3 - - C4 E4 - D#4 C4 | B3 - - C4 B3 - - .',
      // Takt 5-6: Langsamer Aufstieg im alten Gewölbe
      'G4 - - A4 B4 - G4 E4 | F#4 - - E4 D#4 - B3 .',
      // Takt 7-8: Schwere Zwischenkadenz nach E-Moll
      'C4 - E4 . A4 - G4 E4 | F#4 - D#4 . E4 - - .',
      // Takt 9-10 (C-Teil: Geheime Katakomben – Cmaj7 -> D/C -> Bm7 -> Em)
      'G4 - - E4 C5 - B4 A4 | B4 - - F#4 G4 - E4 .',
      // Takt 11-12: Dunkles Phrygisches Geheimnis (Fmaj7 -> Em -> Am -> B7)
      'A4 - - F4 E4 - D4 C4 | B3 - - E4 D#4 - - .',
      // Takt 13-14: Letztes Aufbäumen der alten Magie
      'E4 - G4 . B4 - A4 G4 | F#4 - A4 . C5 - B4 A4',
      // Takt 15-16: Tiefer, schwerer Abschluss zurück in die Stille
      'G4 - E4 . C4 - A3 C4 | B3 - D#4 . E4 - - .'
    ),
    harm: seq(
      'E3 . B3 . G3 . B3 . | C3 . G3 . E3 . G3 .',
      'A2 . E3 . C3 . E3 . | B2 . F#3 . D#3 . F#3 .',
      'E3 . B3 . G3 . B3 . | A2 . E3 . B2 . F#3 .',
      'C3 . G3 . A2 . E3 . | B2 . F#3 . G3 . E3 .',
      'C3 . G3 . E3 . G3 . | B2 . F#3 . E3 . B3 .',
      'F3 . C4 . A3 . E3 . | A2 . E3 . B2 . F#3 .',
      'E3 . B3 . G3 . B3 . | D#3 . A3 . F#3 . B3 .',
      'E3 . B3 . C3 . E3 . | B2 . F#3 . G3 . B2 .'
    ),
    bass: seq(
      'E2 - - . B1 - - . | C2 - - . G1 - - .',
      'A1 - - . E1 - - . | B1 - - . F#1 - B1 .',
      'E2 - - . D2 - - . | C2 - - . B1 - - .',
      'A1 - - . C2 - A1 . | B1 - - . E1 - - .',
      'C2 - - . G1 - - . | B1 - - . E2 - - .',
      'F1 - - . C2 - - . | A1 - - . B1 - F#1 .',
      'E2 - - . G1 - - . | B1 - - . D#2 - B1 .',
      'C2 - - . A1 - - . | B1 - - . E1 - B1 .'
    )
  },

  world1: {
    // Welt 1 (Sommerwald): Klassisches 16-Bit-Abenteuer in C-Dur mit weiter Fernweh-Brücke (16 Takte)
    bpm: 114,
    leadWave: 'square',   leadVol: 0.062,
    harmWave: 'triangle', harmVol: 0.08,
    bassWave: 'triangle', bassVol: 0.13,
    perc: 'adventure',
    lead: seq(
      // Takt 1-4: Hauptthema
      'E5 . G5 E5 C5 . D5 . | E5 G5 A5 . G5 - . .',
      'A5 . G5 F5 E5 . G5 . | F5 E5 D5 C5 D5 - G4 .',
      // Takt 5-8: Erste Waldlichtung & Halbschluss
      'C5 . E5 . A5 - G5 . | F5 . E5 D5 E5 - C5 .',
      'D5 E5 F5 . E5 G5 C6 . | B5 A5 G5 F#5 G5 - - .',
      // Takt 9-12 (C-Teil: Sonniger Bergbach – F-Dur -> G-Dur -> Em -> Am)
      'A5 - C6 A5 G5 . E5 . | F5 G5 A5 B5 G5 - E5 .',
      'G5 - B5 G5 E5 . B4 . | C5 D5 E5 F5 E5 - . .',
      // Takt 13-16: Heroische Rückkehr ins Hauptmotiv
      'F5 . A5 . G5 . C6 . | B5 . A5 G5 A5 - E5 .',
      'D5 E5 F5 A5 G5 E5 C5 D5 | E5 . D5 B4 C5 - - .'
    ),
    harm: seq(
      'C4 . E4 . G4 . F4 . | C4 . F4 . E4 . D4 .',
      'F4 . C4 . C4 . E4 . | A4 . F#4 . G4 . F4 .',
      'A3 . C4 . E4 . C4 . | A3 . B3 . C4 . G3 .',
      'F4 . A4 . G4 . E4 . | D4 . C4 . B3 - D4 .',
      'F4 . A4 . E4 . C4 . | D4 . F4 . E4 . C4 .',
      'E4 . G4 . B3 . E4 . | A3 . B3 . C4 . A3 .',
      'C4 . F4 . E4 . G4 . |G4 . F4 . E4 . C4 .',
      'A3 . D4 . E4 . C4 . | G4 . F4 . E4 - G4 .'
    ),
    bass: seq(
      'C3 . G2 . C3 . B2 . | A2 . F2 . C3 . G2 .',
      'F2 . A2 . C3 . C#3 . | D3 . A2 . G2 . B2 .',
      'A2 . E3 . A2 . E2 . | F2 . G2 . C3 . E2 .',
      'D3 . A2 . C3 . E3 . | D3 . D2 . G2 . B2 .',
      'F2 . C3 . C3 . G2 . | D3 . G2 . C3 . G2 .',
      'E2 . B2 . G2 . E2 . | A2 . E2 . A2 . E3 .',
      'F2 . C3 . E2 . C3 . | G2 . B2 . A2 . C3 .',
      'D3 . F2 . G2 . A2 . | G2 . G2 . C3 . G2 .'
    )
  },

  world2: {
    // Welt 2 (Sonnen-Wüste & Magma): E-Phrygisch-Dominant mit Fata-Morgana-Oase & Vulkan-Finale (16 Takte)
    bpm: 120,
    leadWave: 'sawtooth', leadVol: 0.052,
    harmWave: 'triangle', harmVol: 0.075,
    bassWave: 'square',   bassVol: 0.058,
    perc: 'desert',
    lead: seq(
      // Takt 1-4: Karawanen-Thema
      'E4 . F4 G#4 A4 . G#4 F4 | E4 G#4 B4 . A4 G#4 F4 .',
      'G#4 . A4 B4 C5 . B4 A4 | G#4 F4 E4 D4 E4 - . .',
      // Takt 5-8: Hitzeflimmern auf A-Moll & Dm
      'A4 - C5 B4 A4 . G4 F4 | G4 - Bb4 A4 G4 . F4 E4',
      'F4 G#4 A4 B4 C5 B4 A4 G#4 | F4 E4 D4 F4 E4 - . .',
      // Takt 9-12 (C-Teil: Schatten der Oase & aufsteigende Magma-Konvektion)
      'B4 - . C5 D5 . C5 B4 | A4 - C5 . B4 - G#4 .',
      'C5 - . D5 E5 . D5 C5 | B4 A4 G#4 B4 E5 - . .',
      // Takt 13-16: Wirbelnder Wüstensturm zurück zum Grundton E
      'F5 . E5 D5 C5 . B4 A4 | G#4 A4 B4 C5 B4 - G#4 .',
      'A4 G#4 F4 E4 F4 G#4 A4 F4 | G#4 F4 D4 F4 E4 - - .'
    ),
    harm: seq(
      '. B3 . B3 . C4 . C4 | . B3 . E4 . C4 . A3',
      '. B3 . E4 . E4 . C4 | . A3 . F3 G#3 . B3 .',
      'C4 . E4 . C4 . A3 . | Bb3 . D4 . Bb3 . G3 .',
      'A3 . C4 . E4 . C4 . | A3 . F3 . G#3 - B3 .',
      'E4 . G#4 . F4 . D4 . | C4 . E4 . E4 . B3 .',
      'E4 . A4 . G4 . E4 . | F4 . D4 . G#4 . B4 .',
      'A4 . F4 . E4 . C4 . | B3 . E4 . G#4 . E4 .',
      'C4 . A3 . A3 . C4 . | B3 . A3 . G#3 - B3 .'
    ),
    bass: seq(
      'E2 . E3 . F2 . F3 F2 | E2 . E3 E2 F2 . D2 .',
      'E2 . E3 . A2 . A3 A2 | F2 . D2 . E2 . B2 .',
      'A2 . A3 . A2 . E2 . | G2 . G3 G2 C2 . C3 .',
      'F2 . F3 . D2 . D3 . | D2 . B1 . E2 . B2 .',
      'E2 . B2 . G#2 . E2 . | A2 . E3 A2 E2 . B2 .',
      'A2 . E3 . C3 . A2 . | D2 . F2 . E2 . B2 .',
      'D2 . A2 . A2 . E2 . | E2 . B2 E2 G#2 . E2 .',
      'F2 . C3 . D2 . A2 . | B1 . D2 . E2 . B1 .'
    )
  },

  world3: {
    // Welt 3 (Sternen-Krater & Gravitation): Schwerelose Kosmos-Reise in A-Dorisch / Lydisch (16 Takte)
    bpm: 102,
    leadWave: 'sine',     leadVol: 0.145,
    harmWave: 'triangle', harmVol: 0.085,
    bassWave: 'sine',     bassVol: 0.14,
    perc: 'crystal',
    lead: seq(
      // Takt 1-4: Schwerelos über dem Krater
      'E5 - . B5 A5 - G5 . | F#5 - . D5 E5 - . .',
      'E5 - . C6 B5 - G5 . | A5 - F#5 . E5 - . .',
      // Takt 5-8: Leuchtende Kristall-Resonanz (Fmaj7 -> G6)
      'C5 - E5 . A5 - G5 . | D5 - G5 . B5 - A5 .',
      'C6 - B5 G5 A5 - E5 . | F#5 - G5 . E5 - - .',
      // Takt 9-12 (C-Teil: Blick in die Galaxie – Cmaj7 -> D6 -> Bm7 -> Em9)
      'G5 - . D6 C6 - B5 G5 | A5 - . E5 F#5 - D5 .',
      'F#5 - . B5 A5 - G5 F#5 | G5 - E5 . B4 - - .',
      // Takt 13-16: Sanfter Orbit zurück ins Gravitationsfeld
      'A5 - E5 . C6 - B5 A5 | G5 - D5 . B5 - A5 G5',
      'F#5 - A5 . G5 - E5 . |B4 - F#5 . E5 - . .'
    ),
    harm: seq(
      'A4 C5 E5 G5 A4 C5 E5 G5 | D4 F#4 A4 D5 E4 G4 B4 E5',
      'A4 C5 E5 G5 G4 B4 D5 G5 | D4 F#4 A4 D5 E4 G#4 B4 E5',
      'F4 A4 C5 E5 F4 A4 C5 E5 | G4 B4 D5 G5 G4 B4 D5 G5',
      'A4 C5 E5 A5 E4 G4 B4 E5 | D4 F#4 A4 D5 E4 G4 B4 E5',
      'C4 E4 G4 B4 C4 E4 G4 B4 | D4 F#4 A4 C5 D4 F#4 A4 C5',
      'B3 D4 F#4 A4 B3 D4 F#4 A4 | E4 G4 B4 D5 E4 G4 B4 D5',
      'F4 A4 C5 E5 F4 A4 C5 E5 | G4 B4 D5 G5 G4 B4 D5 G5',
      'D4 F#4 A4 C5 E4 G4 B4 E5 | B3Eb4 F#4 B4 E4 G4 B4 .'
    ).map(n => (n === 'B3Eb4' ? 'Eb4' : n)),
    bass: seq(
      'A2 - . . E2 - . . | D2 - . . A2 - E2 .',
      'A2 - . . G2 - . . | D2 - . . E2 - . .',
      'F2 - . C3 F2 - . . | G2 - . D3 G2 - . .',
      'A2 - . . E2 - . . | D2 - B1 . E2 - . .',
      'C2 - . G2 C2 - . . | D2 - . A2 D2 - . .',
      'B1 - . F#2 B1 - . . | E2 - . B2 E2 - . .',
      'F2 - . C3 F2 - . . | G2 - . D3 G2 - . .',
      'D2 - . A2 E2 - . . | B1 - . . E2 - . .'
    )
  },

  world4: {
    // Welt 4 (Mechanik-Akademie & Uhrwerk): Zweistimmige Barock-Invention in D-Moll (16 Takte)
    bpm: 118,
    leadWave: 'square',   leadVol: 0.058,
    harmWave: 'square',   harmVol: 0.036,
    bassWave: 'triangle', bassVol: 0.13,
    perc: 'clockwork',
    lead: seq(
      // Takt 1-4: Uhrwerk-Exposition (Dm -> A -> F -> C)
      'D5 A4 F5 A4 E5 A4 G5 F5 | E5 C#5 A4 E5 F5 D5 A4 .',
      'F5 C5 A5 C5 G5 C5 Bb5 A5 | G5 E5 C5 G5 A5 - . .',
      // Takt 5-8: Quintfall-Getriebe (Gm -> Dm -> Em7b5 -> A7)
      'Bb5 G5 D5 Bb4 A5 F5 D5 A4 | G5 E5 C#5 A4 F5 D5 A4 F4',
      'G4 Bb4 D5 G5 A4 D5 F5 E5 | E5 . C#5 . A4 - . .',
      // Takt 9-12 (C-Teil: Großes Pendelwerk in B-Dur / G-Moll / C7 / F-Dur)
      'D5 Bb4 F5 D5 F5 D5 Bb5 A5 | G5 D5 Bb4 D5 G5 F5 E5 D5',
      'E5 C5 G5 E5 G5 E5 C6 Bb5 | A5 F5 C5 F5 A5 G5 F5 E5',
      // Takt 13-16: Virtuoses Zahnrad-Finale zurück nach D-Moll
      'D5 F5 A5 D6 C#6 A5 G5 E5 | F5 A5 D5 F5 E5 G5 C#5 E5',
      'D5 F5 Bb4 D5 A4 D5 C#5 E5 | D5 A4 F4 A4 D5 - - .'
    ),
    harm: seq(
      'F4 . A4 . G4 . Bb4 . | A4 . G4 . A4 . F4 .',
      'A4 . C5 . Bb4 . D5 . | C5 . Bb4 . C5 . A4 .',
      'D5 . Bb4 . C5 . A4 . | Bb4 . G4 . A4 . D4 .',
      'Bb3 . G4 . F4 . A4 G4 | A4 . G4 . E4 - C#4 .',
      'F4 . D4 . Bb4 . F4 . | Bb4 . G4 . Bb4 . G4 .',
      'G4 . E4 . C5 . G4 . | C5 . A4 . C5 . A4 .',
      'F4 . D5 . E5 . C#5 . | D5 . A4 . G4 . A4 .',
      'F4 . G4 . F4 . E4 G4 | F4 . D4 . F4 - A4 .'
    ),
    bass: seq(
      'D3 . A2 . C#3 . D3 . | A2 . E2 . D3 . F2 .',
      'F2 . C3 . E3 . F3 . | C3 . G2 . F2 . E2 .',
      'G2 . D3 . F2 . D3 . | E2 . A2 . D2 . F2 .',
      'G2 . Bb2 . A2 . D3 . | A2 . E2 . A2 . G2 .',
      'Bb2 . F2 . D3 . Bb2 . | G2 . D3 . Bb2 . G2 .',
      'C3 . G2 . E3 . C3 . | F2 . C3 . A2 . F2 .',
      'Bb2 . F2 . A2 . A2 . | D3 . F2 . G2 . A2 .',
      'Bb2 . G2 . A2 . A2 . | D3 . A2 . D2 . A2 .'
    )
  },

  interior: {
    // Haus-Innenraum (Bibliothek, Labor & Kaminhütte): Warme 16-Takt-Spieluhr mit sanftem Mittelteil
    bpm: 84,
    leadWave: 'sine',     leadVol: 0.13,
    harmWave: 'triangle', harmVol: 0.072,
    bassWave: 'triangle', bassVol: 0.10,
    perc: 'none',
    lead: seq(
      // Takt 1-4
      'G5 . E5 . C5 . D5 . | E5 - G5 . A5 - . .',
      'G5 . F5 . E5 . C5 . | D5 - - . . . G4 .',
      // Takt 5-8
      'E5 . G5 . C6 . B5 . | A5 - F5 . D5 - G5 .',
      'E5 . C5 . D5 . E5 . | D5 - - . . . . .',
      // Takt 9-12 (C-Teil: Nachdenkliches Blättern im alten Physik-Buch Am -> Em -> F -> G)
      'E5 . A5 . G5 . E5 . | D5 - E5 . C5 - . .',
      'F5 . A5 . G5 . E5 . | D5 - G5 . B5 - A5 G5',
      // Takt 13-16: Kaminfeuer-Ruhe & Abschluss
      'G5 . E5 . C6 . B5 . | A5 - F5 . D5 - G5 .',
      'E5 . C5 . D5 . B4 . | C5 - - . . . . .'
    ),
    harm: seq(
      'C4 E4 G4 E4 A3 C4 E4 C4 | F4 A4 C5 A4 F4 A4 C5 A4',
      'E4 G4 C5 G4 C4 E4 G4 E4 | G3 B3 D4 G4 B3 D4 G4 F4',
      'C4 E4 G4 E4 E4 G4 B4 G4 | F4 A4 C5 A4 D4 F4 B4 G4',
      'C4 E4 G4 E4 A3 C4 F#4 C4 | G3 B3 D4 G4 F4 D4 B3 G3',
      'A3 C4 E4 C4 E3 G3 B3 G3 | F3 A3 C4 A3 C4 E4 G4 E4',
      'F3 A3 C4 A3 C4 E4 G4 E4 | G3 B3 D4 G4 D4 G4 B4 G4',
      'C4 E4 G4 E4 E4 G4 B4 G4 | F4 A4 C5 A4 D4 F4 B4 G4',
      'C4 E4 G4 E4 F4 D4 G4 F4 | E4 G4 C5 G4 E4 . . .'
    ),
    bass: seq(
      'C3 - . . A2 - . . | F2 - . . F2 - . .',
      'C3 - . . A2 - . . | G2 - . . G2 - . .',
      'C3 - . . E2 - . . | F2 - . . G2 - . .',
      'A2 - . . D2 - . . | G2 - D2 . G2 - . .',
      'A2 - . . E2 - . . | F2 - . . C3 - . .',
      'F2 - . . C3 - . . | G2 - . . G2 - B2 .',
      'C3 - . . E2 - . . | F2 - . . G2 - . .',
      'A2 - E2 . F2 - G2 . | C3 - G2 . C3 - . .'
    )
  },

  boss: {
    // Boss-Dungeon & Wächter-Kampf: Episches 16-Takt-Finalthema in C-Moll (mit dramatischer Bridge!)
    bpm: 138,
    leadWave: 'sawtooth', leadVol: 0.062,
    harmWave: 'square',   harmVol: 0.044,
    bassWave: 'sawtooth', bassVol: 0.074,
    perc: 'boss',
    lead: seq(
      // Takt 1-4: Aggressives Boss-Riff
      'C5 . Eb5 D5 C5 . G4 . | Ab4 G4 F4 G4 Eb5 . D5 .',
      'C5 . Eb5 F5 G5 . Ab5 G5 | F#5 . G5 A5 G5 - . .',
      // Takt 5-8: Heroischer Gegenschlag (Fm -> Bb -> Eb -> Ab -> G7)
      'F5 . Ab5 G5 F5 . C5 . | D5 . F5 Eb5 D5 . Bb4 .',
      'Eb5 . G5 F5 Eb5 D5 C5 Eb5 | D5 - . . G4 - B4 .',
      // Takt 9-12 (C-Teil: Spannungs-Aufbau über Abmaj7 -> Fm7 -> Db -> G7!)
      'C5 - Eb5 . Ab5 - G5 F5 | G5 - Eb5 . C5 - Bb4 .',
      'Ab4 - C5 . F5 - Eb5 Db5 | D5 - F5 . G5 - Ab5 G5',
      // Takt 13-16: Klimax in der hohen Oktave & unerbittlicher Turnaround
      'C6 . B5 C6 G5 . Eb5 . | Ab5 . G5 F5 G5 . D5 .',
      'Eb5 F5 G5 Ab5 G5 F5 Eb5 D5 | C5 . G4 B4 C5 - - .'
    ),
    harm: seq(
      'G4 . C5 B4 G4 . Eb4 . | F4 Eb4 D4 Eb4 C5 . B4 .',
      'G4 . C5 D5 Eb5 . F5 Eb5 | D5 . D5 F#5 D5 - B4 .',
      'C5 . F5 Eb5 C5 . Ab4 . | Bb4 . D5 C5 Bb4 . F4 .',
      'C5 . Eb5 D5 C5 B4 Ab4 C5 | B4 - . . D4 - F4 .',
      'Ab4 - C5 . Eb5 - D5 C5 | Eb5 - Bb4 . G4 - Gm4 .',
      'F4 - Ab4 . Db5 - C5 Ab4 | B4 - D5 . D5 - F5 D5',
      'Eb5 . D5 Eb5 C5 . G4 . | F5 . Eb5 D5 D5 . B4 .',
      'C5 D5 Eb5 F5 Eb5 D5 C5 B4 | G4 . D4 F4 Eb4 - G4 .'
    ).map(n => (n === 'Gm4' ? 'G4' : n)),
    bass: seq(
      'C2 C3 C2 C3 C2 C3 Eb2 C3 | Ab1 Ab2 Ab1 Ab2 G1 G2 B1 G2',
      'C2 C3 C2 C3 Eb2 Eb3 C2 C3 | D2 D3 D2 D3 G1 G2 A1 B1',
      'F1 F2 F1 F2 F1 F2 Ab1 F2 | Bb1 Bb2 Bb1 Bb2 Bb1 Bb2 D2 Bb2',
      'Eb2 Eb3 D2 D3 Ab1 Ab2 F1 F2 | G1 G2 D2 G2 G1 G2 A1 B1',
      'Ab1 Ab2 Ab1 Ab2 Ab1 Ab2 C2 Ab2 | Eb2 Eb3 Eb2 Eb3 C2 C3 Bb1 C2',
      'F1 F2 F1 F2 Db2 Db3 Ab1 Db2 | G1 G2 G1 G2 G1 B1 D2 G2',
      'C2 C3 C2 C3 Eb2 Eb3 C2 C3 | F1 F2 Ab1 F2 G1 G2 B1 G2',
      'Ab1 Ab2 F1 F2 G1 G2 B1 G2 | C2 G2 Eb2 G2 C2 . G1 .'
    )
  }
};

// Einmalige mehrstimmige Jingles (kehren nach dem Ausklingen automatisch zur Hub-Musik zurück)
const JINGLES = {
  victory: {
    bpm: 132,
    leadWave: 'square',   leadVol: 0.085,
    harmWave: 'triangle', harmVol: 0.095,
    bassWave: 'triangle', bassVol: 0.14,
    lead: seq('C5 E5 G5 C6 - . G5 . | A5 - B5 - C6 - - - - - . .'),
    harm: seq('E4 G4 C5 E5 - . E5 . | F5 - G5 - E5 - - - - - . .'),
    bass: seq('C3 . . C3 - . E3 . | F3 - G3 - C3 - - - - - . .')
  },

  gameover: {
    bpm: 92,
    leadWave: 'triangle', leadVol: 0.13,
    harmWave: 'sine',     harmVol: 0.085,
    bassWave: 'triangle', bassVol: 0.12,
    lead: seq('G4 - Eb4 - D4 - C4 . | B3 - C4 - - - . .'),
    harm: seq('Eb4 - C4 - Ab3 - G3 . | F3 - Eb3 - - - . .'),
    bass: seq('C3 - Ab2 - F2 - G2 - | G1 - C2 - - - . .')
  }
};

export const MusicEngine = (() => {
  let ctx = null;
  let masterGain = null;
  let filterNode = null;
  let noiseBuffer = null;

  let enabled = localStorage.getItem('physik_music_enabled') !== 'false';
  let currentTrackKey = null;
  let ducked = false;
  let stepIndex = 0;
  let nextNoteTime = 0;
  let schedulerId = null;
  let jingleTimeout = null;

  const BASE_VOLUME = 0.42;

  function ensureContext() {
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return false;
      ctx = new AudioCtx();

      filterNode = ctx.createBiquadFilter();
      filterNode.type = 'lowpass';
      filterNode.frequency.value = 4800;

      masterGain = ctx.createGain();
      masterGain.gain.value = enabled ? BASE_VOLUME : 0.0001;

      filterNode.connect(masterGain);
      masterGain.connect(ctx.destination);

      const len = Math.floor(ctx.sampleRate * 0.06);
      noiseBuffer = ctx.createBuffer(1, len, ctx.sampleRate);
      const data = noiseBuffer.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
    }
    if (ctx.state === 'suspended') ctx.resume();
    return true;
  }

  function applyGainAndFilter() {
    if (!ctx || !masterGain || !filterNode) return;
    const now = ctx.currentTime;
    const targetVol = !enabled ? 0.0001 : (ducked ? BASE_VOLUME * 0.34 : BASE_VOLUME);
    const targetFreq = ducked ? 1250 : 4800;

    masterGain.gain.cancelScheduledValues(now);
    masterGain.gain.setTargetAtTime(targetVol, now, 0.08);

    filterNode.frequency.cancelScheduledValues(now);
    filterNode.frequency.setTargetAtTime(targetFreq, now, 0.08);
  }

  function scheduleVoice(freq, startTime, duration, wave, vol) {
    if (!freq || !ctx) return;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = wave;
    osc.frequency.setValueAtTime(freq, startTime);

    g.gain.setValueAtTime(0.0001, startTime);
    g.gain.linearRampToValueAtTime(vol, startTime + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0008, startTime + duration);

    osc.connect(g);
    g.connect(filterNode);
    osc.start(startTime);
    osc.stop(startTime + duration + 0.015);
  }

  function schedulePerc(mode, step, startTime) {
    if (!ctx || mode === 'none') return;

    if ((mode === 'boss' && step % 4 === 0) || (mode === 'desert' && (step % 8 === 0 || step % 8 === 3))) {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(115, startTime);
      osc.frequency.exponentialRampToValueAtTime(38, startTime + 0.08);
      g.gain.setValueAtTime(0.11, startTime);
      g.gain.exponentialRampToValueAtTime(0.001, startTime + 0.09);
      osc.connect(g);
      g.connect(filterNode);
      osc.start(startTime);
      osc.stop(startTime + 0.1);
    }

    if (
      (mode === 'clockwork' && step % 2 === 0) ||
      (mode === 'adventure' && step % 4 === 2) ||
      (mode === 'desert' && step % 2 === 1) ||
      (mode === 'boss' && step % 2 === 1)
    ) {
      if (!noiseBuffer) return;
      const src = ctx.createBufferSource();
      src.buffer = noiseBuffer;
      const hp = ctx.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.value = mode === 'clockwork' ? 3200 : 1800;
      const g = ctx.createGain();
      const tickVol = mode === 'clockwork' ? (step % 4 === 0 ? 0.045 : 0.024) : 0.025;
      g.gain.setValueAtTime(tickVol, startTime);
      g.gain.exponentialRampToValueAtTime(0.0008, startTime + 0.035);
      src.connect(hp);
      hp.connect(g);
      g.connect(filterNode);
      src.start(startTime);
      src.stop(startTime + 0.04);
    }

    if (mode === 'crystal' && step % 8 === 4) {
      const crystalNotes = [1318.5, 1568.0, 1760.0, 1174.7, 1975.5, 1480.0];
      scheduleVoice(crystalNotes[Math.floor(step / 8) % crystalNotes.length], startTime, 0.2, 'sine', 0.024);
    }
  }

  function countHoldSteps(arr, idx) {
    let len = 1;
    while (idx + len < arr.length && arr[idx + len] === '-') len++;
    return len;
  }

  function schedulerTick() {
    if (!ctx || !currentTrackKey || !enabled) return;
    const track = TRACKS[currentTrackKey];
    if (!track) return;

    const totalSteps = track.lead.length; // 256 Schritte = 16 volle Takte pro Song!
    const stepSec = (60 / track.bpm) / 4;

    while (nextNoteTime < ctx.currentTime + 0.14) {
      const s = stepIndex % totalSteps;

      const nLead = track.lead[s];
      if (nLead && nLead !== '.' && nLead !== '-') {
        const hold = countHoldSteps(track.lead, s);
        scheduleVoice(noteToFreq(nLead), nextNoteTime, stepSec * hold * 0.92, track.leadWave, track.leadVol);
      }

      const nHarm = track.harm[s];
      if (nHarm && nHarm !== '.' && nHarm !== '-') {
        const hold = countHoldSteps(track.harm, s);
        scheduleVoice(noteToFreq(nHarm), nextNoteTime, stepSec * hold * 0.88, track.harmWave, track.harmVol);
      }

      const nBass = track.bass[s];
      if (nBass && nBass !== '.' && nBass !== '-') {
        const hold = countHoldSteps(track.bass, s);
        scheduleVoice(noteToFreq(nBass), nextNoteTime, stepSec * hold * 0.9, track.bassWave, track.bassVol);
      }

      schedulePerc(track.perc, s, nextNoteTime);

      nextNoteTime += stepSec;
      stepIndex = (stepIndex + 1) % totalSteps;
    }
  }

  function playOneShotJingle(jingleKey, afterTrackKey = 'hub') {
    const jingle = JINGLES[jingleKey];
    if (!jingle) return;

    if (jingleTimeout) {
      clearTimeout(jingleTimeout);
      jingleTimeout = null;
    }
    currentTrackKey = null;
    ducked = false;

    if (!enabled || !ensureContext()) {
      currentTrackKey = afterTrackKey;
      return;
    }

    applyGainAndFilter();

    const stepSec = (60 / jingle.bpm) / 4;
    const baseTime = ctx.currentTime + 0.03;
    const totalSteps = jingle.lead.length;

    for (let s = 0; s < totalSteps; s++) {
      const t = baseTime + s * stepSec;

      const nLead = jingle.lead[s];
      if (nLead && nLead !== '.' && nLead !== '-') {
        const hold = countHoldSteps(jingle.lead, s);
        scheduleVoice(noteToFreq(nLead), t, stepSec * hold * 0.95, jingle.leadWave, jingle.leadVol);
      }

      const nHarm = jingle.harm[s];
      if (nHarm && nHarm !== '.' && nHarm !== '-') {
        const hold = countHoldSteps(jingle.harm, s);
        scheduleVoice(noteToFreq(nHarm), t, stepSec * hold * 0.95, jingle.harmWave, jingle.harmVol);
      }

      const nBass = jingle.bass[s];
      if (nBass && nBass !== '.' && nBass !== '-') {
        const hold = countHoldSteps(jingle.bass, s);
        scheduleVoice(noteToFreq(nBass), t, stepSec * hold * 0.95, jingle.bassWave, jingle.bassVol);
      }
    }

    const totalDurationMs = Math.ceil((totalSteps * stepSec + 0.45) * 1000);
    jingleTimeout = setTimeout(() => {
      jingleTimeout = null;
      if (!currentTrackKey && afterTrackKey) {
        MusicEngine.playTrack(afterTrackKey);
      }
    }, totalDurationMs);
  }

  function startScheduler() {
    if (schedulerId) return;
    schedulerId = setInterval(schedulerTick, 45);
  }

  function updateMusicButtonUI() {
    const btn = document.getElementById('btn-toggle-music');
    if (!btn) return;
    btn.innerHTML = enabled ? '🎵 <span class="hidden sm:inline">Musik</span>' : '🔇 <span class="hidden sm:inline">Stumm</span>';
    btn.className = `px-2.5 py-1.5 rounded-xl border text-xs font-extrabold flex items-center gap-1 transition ${
      enabled
        ? 'bg-indigo-950/80 hover:bg-indigo-900 border-indigo-400/50 text-indigo-200'
        : 'bg-slate-900/80 hover:bg-slate-800 border-slate-700 text-slate-500'
    }`;
    btn.title = enabled ? 'Hintergrundmusik ausschalten' : 'Hintergrundmusik einschalten';
  }

  function mountUIAndUnlock() {
    const unlockOnce = () => {
      if (!enabled) return;
      ensureContext();
      if (!currentTrackKey) MusicEngine.playTrack('hub');
      else if (ctx) nextNoteTime = Math.max(nextNoteTime, ctx.currentTime + 0.03);
    };
    window.addEventListener('pointerdown', unlockOnce, { once: true });
    window.addEventListener('keydown', unlockOnce, { once: true });

    const injectBtn = () => {
      if (document.getElementById('btn-toggle-music')) return;
      const rubiesEl = document.getElementById('topbar-rubies');
      const hostBar = rubiesEl?.closest('header') || rubiesEl?.parentElement?.parentElement;
      if (!hostBar) return;

      const btn = document.createElement('button');
      btn.id = 'btn-toggle-music';
      btn.type = 'button';
      btn.onclick = () => MusicEngine.toggle();

      const rightGroup = rubiesEl?.parentElement?.parentElement || hostBar;
      rightGroup.appendChild(btn);
      updateMusicButtonUI();
    };

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', injectBtn);
    } else {
      injectBtn();
    }
  }

  mountUIAndUnlock();

  return {
    playTrack(trackKey) {
      if (jingleTimeout) {
        clearTimeout(jingleTimeout);
        jingleTimeout = null;
      }
      if (!TRACKS[trackKey]) trackKey = 'world1';
      if (currentTrackKey === trackKey && schedulerId) {
        if (ctx && ctx.state === 'suspended') ctx.resume();
        applyGainAndFilter();
        return;
      }
      currentTrackKey = trackKey;
      stepIndex = 0;
      if (!ensureContext()) return;
      nextNoteTime = ctx.currentTime + 0.04;
      applyGainAndFilter();
      startScheduler();
    },

    playWorldTheme(worldId, isBossDungeon = false) {
      if (isBossDungeon) {
        this.playTrack('boss');
      } else {
        this.playTrack(`world${worldId}` in TRACKS ? `world${worldId}` : 'world1');
      }
    },

    playVictoryFanfare() {
      playOneShotJingle('victory', 'hub');
    },

    playGameOverJingle() {
      playOneShotJingle('gameover', 'hub');
    },

    setDucked(isDucked) {
      ducked = Boolean(isDucked);
      applyGainAndFilter();
    },

    stopToHub() {
      ducked = false;
      this.playTrack('hub');
    },

    toggle() {
      enabled = !enabled;
      localStorage.setItem('physik_music_enabled', String(enabled));
      if (enabled) {
        ensureContext();
        nextNoteTime = ctx.currentTime + 0.04;
        startScheduler();
        if (!currentTrackKey) currentTrackKey = 'hub';
      }
      applyGainAndFilter();
      updateMusicButtonUI();
      return enabled;
    },

    isEnabled() {
      return enabled;
    }
  };
})();