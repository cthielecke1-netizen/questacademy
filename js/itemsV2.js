// js/itemsV2.js
// Zentrales V2-Register:
// - Die 4 Heiligen Bücher der Naturgesetze
// - 4-Slot-Ausrüstungssystem (Waffe, Rüstung, Stiefel, Schmuck) mit individuellen 32x32-Pixel-Sprites & Waffen-Vielfalt!
// - Aktive Effekte für Auren & Titel + 100%-Prestige-Belohnungen (ohne Effekt)
// - 5. Haustier (Kodex-Drache Lumina nach Sieg über Questlord)
// - Trank-Kapazitätsberechnung (Basis-Limit: 1 pro Trank-Sorte, erweiterbar durch Gear/Titel!)

export const BASE_POTION_CAPACITY = 1;

/* ================= 1. DIE 4 HEILIGEN BÜCHER DER NATURGESETZE ================= */
export const SACRED_BOOKS = {
  1: {
    id: 'book_1',
    worldId: 1,
    name: 'Kodex der Materie & Wärme',
    short: 'Buch I',
    icon: '📗',
    spriteKey: 'book_icon_1',
    color: '#34d399',
    lore: 'Das erste heilige Buch der Questakademie. Bewahrt die Gesetze der Teilchen, Kräfte und des Gleichgewichts.'
  },
  2: {
    id: 'book_2',
    worldId: 2,
    name: 'Kodex der Glut & Energie',
    short: 'Buch II',
    icon: '📕',
    spriteKey: 'book_icon_2',
    color: '#fb7185',
    lore: 'Das zweite heilige Buch. Lehrt den Wandel der Energie, Strahlung und dynamische Bewegung.'
  },
  3: {
    id: 'book_3',
    worldId: 3,
    name: 'Kodex des Kosmos & Äthers',
    short: 'Buch III',
    icon: '📘',
    spriteKey: 'book_icon_3',
    color: '#38bdf8',
    lore: 'Das dritte heilige Buch. Enthüllt unsichtbare Felder, Gravitation und magnetische Kräfte.'
  },
  4: {
    id: 'book_4',
    worldId: 4,
    name: 'Kodex der Mechanik & Zeit',
    short: 'Buch IV',
    icon: '📙',
    spriteKey: 'book_icon_4',
    color: '#fbbf24',
    lore: 'Das vierte heilige Buch. Vereint Hebel, Zahnräder, Induktion und den Takt von Raum und Zeit.'
  }
};

/* ================= 2. DAS 5. HAUSTIER (BELOHNUNG NACH QUESTLORD-SIEG) ================= */
export const FIFTH_PET_LUMINA = {
  id: 'pet_lumina',
  name: 'Kodex-Drache Lumina',
  icon: '🐉',
  unlockSource: 'questlord',
  shortBonus: '+1 ❤️, +1 💧 & +10s Boss-Zeit',
  effect: 'Legendärer Wächter der Bibliothek (Freigeschaltet durch den Sieg über Questlord): Gewährt +1 Maximalherz, +1 Maximal-Mana und +10s Boss-Zeit!',
  stats: {
    maxHearts: 1,
    maxMana: 1,
    bossTimeSec: 10
  }
};

/* ================= 2B. ALLE SPEZIAL-HAUSTIERE (TUTORIAL, WOCHENTRUHE, QUESTLORD & 100%-FINALE) ================= */
export const SPECIAL_PETS = {
  pet_penguin: {
    id: 'pet_penguin',
    name: 'Akademie-Pinguin Pip',
    icon: '🐧',
    unlockSource: 'tutorial',
    shortBonus: 'Treuer Start-Gefährte',
    effect: 'Traditioneller Schüler-Begleiter von Questland (aus dem Tutorial): Weicht dir auf keinem Abenteuer von der Seite!',
    stats: {}
  },
  pet_snake: {
    id: 'pet_snake',
    name: 'Smaragd-Viper',
    icon: '🐍',
    unlockSource: 'weekly',
    shortBonus: '+1 ❤️, +1 🛡️ Schild & +2 💎 pro Antwort',
    effect: 'Meister-Begleiter aus der Wochen-Truhe: Gewährt +1 Maximalherz, +1 Start-Schutzschild und +2 Extra-Edelsteine bei jeder richtigen Antwort!',
    stats: { maxHearts: 1, startShield: 1, flatGemBonus: 2 }
  },
  pet_frog: {
    id: 'pet_frog',
    name: 'Runen-Kröte',
    icon: '🐸',
    unlockSource: 'weekly',
    shortBonus: '+2 💧 Mana, 35 % Gratis-Tipp & +1 🧪 Heilplatz',
    effect: 'Meister-Begleiter aus der Wochen-Truhe: Gewährt +2 Maximal-Mana, 35 % Chance auf kostenlose 50:50-Tipps und +1 Taschenplatz für Heiltränke!',
    stats: { maxMana: 2, freeHintChancePct: 35, cap_potion_heal: 1 }
  },
  pet_ferret: {
    id: 'pet_ferret',
    name: 'Schnee-Hermelin',
    icon: '🐾',
    unlockSource: 'weekly',
    shortBonus: '+20 % Tempo, +15s Boss-Zeit & 1× Serien-Schutz',
    effect: 'Meister-Begleiter aus der Wochen-Truhe: Gewährt +20 % Lauftempo, +15s mehr Boss-Prüfungszeit und schützt 1× pro Level deine Antwortserie!',
    stats: { speedPct: 20, bossTimeSec: 15, streakGuard: 1 }
  },
  pet_lumina: FIFTH_PET_LUMINA,
  pet_lumenling: {
    id: 'pet_lumenling',
    name: 'Ur-Echse Lumenling',
    icon: '🦎',
    unlockSource: 'secret_boss',
    shortBonus: '👑 100 % Ehren-Begleiter',
    effect: 'Allerletztes Prestige-Haustier von Questland (Sieg über den Hüter des 5. Bandes bei 100 % Sternen): Reines Ehren-Symbol ohne Spielvorteil!',
    stats: {},
    isPrestige: true
  },
  pet_penguin_gold: {
    id: 'pet_penguin_gold',
    name: 'Gold-Pinguin Aurel',
    icon: '🐧',
    unlockSource: 'master_chest',
    hiddenUntilOwned: true,
    shortBonus: '+1 Rubin & +1 💎 pro Rubin-Fund',
    effect: 'Meister-Begleiter (Ursprungsbibliothek): Wenn aktiv gewählt, erhältst du bei jedem Rubin-Fund +1 Extra-Rubin & +1 Akademie-Diamant!',
    stats: { masterGemBonus: 1 }
  },
  pet_penguin_ruby: {
    id: 'pet_penguin_ruby',
    name: 'Rubin-Pinguin Pyralis',
    icon: '🐧',
    unlockSource: 'master_chest',
    hiddenUntilOwned: true,
    shortBonus: '+2 Rubine & +2 💎 pro Rubin-Fund',
    effect: 'Meister-Begleiter (Ursprungsbibliothek): Wenn aktiv gewählt, erhältst du bei jedem Rubin-Fund +2 Extra-Rubine & +2 Akademie-Diamanten!',
    stats: { masterGemBonus: 2 }
  },
  pet_penguin_sapphire: {
    id: 'pet_penguin_sapphire',
    name: 'Saphir-Pinguin Frosty',
    icon: '🐧',
    unlockSource: 'master_chest',
    hiddenUntilOwned: true,
    shortBonus: '+3 Rubine & +3 💎 pro Rubin-Fund',
    effect: 'Meister-Begleiter (Ursprungsbibliothek): Wenn aktiv gewählt, erhältst du bei jedem Rubin-Fund +3 Extra-Rubine & +3 Akademie-Diamanten!',
    stats: { masterGemBonus: 3 }
  },
  pet_penguin_emerald: {
    id: 'pet_penguin_emerald',
    name: 'Smaragd-Pinguin Jade',
    icon: '🐧',
    unlockSource: 'master_chest',
    hiddenUntilOwned: true,
    shortBonus: '+4 Rubine & +4 💎 pro Rubin-Fund',
    effect: 'Meister-Begleiter (Ursprungsbibliothek): Wenn aktiv gewählt, erhältst du bei jedem Rubin-Fund +4 Extra-Rubine & +4 Akademie-Diamanten!',
    stats: { masterGemBonus: 4 }
  }
};

export const WEEKLY_STREAK_PET_IDS = ['pet_snake', 'pet_frog', 'pet_ferret'];

/* ================= 3. 4-SLOT-AUSRÜSTUNGSKATALOG (THEMATISCH NACH WELT 1–4) ================= */
export const GEAR_CATALOG = {
  // --- START-AUSRÜSTUNG VON SCHÜLER QUESTEN ---
  wpn_training: {
    id: 'wpn_training',
    slot: 'weapon',
    worldId: 0,
    source: 'starter',
    rarity: 'common',
    name: 'Übungsschwert der Akademie',
    icon: '🗡️',
    spriteKey: 'gear_wpn_training',
    desc: 'Schlichtes Eisenschwert für Novizen der Questakademie.',
    stats: {},
    visual: { bladeMain: '#cbd5e1', bladeEdge: '#f8fafc', hilt: '#92400e', glow: null }
  },
  arm_novice: {
    id: 'arm_novice',
    slot: 'armor',
    worldId: 0,
    source: 'starter',
    rarity: 'common',
    name: 'Leichte Schüler-Weste',
    icon: '🥋',
    spriteKey: 'gear_arm_novice',
    desc: 'Bequeme Lederweste ohne Zusatzgewicht.',
    stats: {},
    visual: null
  },
  bts_leather: {
    id: 'bts_leather',
    slot: 'boots',
    worldId: 0,
    source: 'starter',
    rarity: 'common',
    name: 'Reisestiefel',
    icon: '🥾',
    spriteKey: 'gear_bts_leather',
    desc: 'Solide Stiefel für die ersten Schritte durch Questland.',
    stats: {},
    visual: { main: '#78350f', trim: '#a16207' }
  },

  // =========================================================================
  // WELT 1 (WALD / SMARAGD): VITALITÄT, HERZEN, SCHILDE & HEILTRANK-GÜRTEL
  // =========================================================================
  arm_w1_bark: {
    id: 'arm_w1_bark',
    slot: 'armor',
    worldId: 1,
    source: 'shop',
    price: 100,
    rarity: 'rare',
    name: 'Eichenrinden-Harnisch',
    icon: '🛡️',
    spriteKey: 'gear_arm_w1_bark',
    desc: '+1 Maximalherz in allen Leveln.',
    stats: { maxHearts: 1 },
    visual: { chestMain: '#15803d', chestDark: '#052e16', trim: '#86efac' }
  },
  arm_w1_emerald: {
    id: 'arm_w1_emerald',
    slot: 'armor',
    worldId: 1,
    source: 'shop',
    price: 200,
    rarity: 'epic',
    name: 'Smaragd-Hüterpanzer',
    icon: '🛡️',
    spriteKey: 'gear_arm_w1_emerald',
    desc: '+1 Maximalherz & startet jedes Level mit 1× Schutzschild.',
    stats: { maxHearts: 1, startShield: 1 },
    visual: { chestMain: '#10b981', chestDark: '#064e3b', trim: '#fde047' }
  },
  bts_w1_moss: {
    id: 'bts_w1_moss',
    slot: 'boots',
    worldId: 1,
    source: 'shop',
    price: 75,
    rarity: 'rare',
    name: 'Moos-Wanderstiefel',
    icon: '🥾',
    spriteKey: 'gear_bts_w1_moss',
    desc: '+1 Platz für Heiltränke im Rucksack.',
    stats: { cap_potion_heal: 1 },
    visual: { main: '#166534', trim: '#4ade80' }
  },
  bts_w1_root: {
    id: 'bts_w1_root',
    slot: 'boots',
    worldId: 1,
    source: 'shop',
    price: 150,
    rarity: 'epic',
    name: 'Wurzelwerk-Schienen',
    icon: '🥾',
    spriteKey: 'gear_bts_w1_root',
    desc: '+1 Platz für Heiltränke & +1 Platz für Schutz-Elixiere.',
    stats: { cap_potion_heal: 1, cap_potion_shield: 1 },
    visual: { main: '#065f46', trim: '#a7f3d0' }
  },
  wpn_w1_thorn: {
    id: 'wpn_w1_thorn',
    slot: 'weapon',
    worldId: 1,
    source: 'boss_drop',
    rarity: 'rare',
    dropTier: 1,
    name: 'Dornen-Waldaxt',
    icon: '🪓',
    spriteKey: 'gear_wpn_w1_thorn',
    desc: 'Startet jedes Unterlevel mit +1 Schutzschild.',
    stats: { startShield: 1 },
    visual: { bladeMain: '#22c55e', bladeEdge: '#bbf7d0', hilt: '#713f12', glow: '#4ade80' }
  },
  wpn_w1_vitalis: {
    id: 'wpn_w1_vitalis',
    slot: 'weapon',
    worldId: 1,
    source: 'boss_drop',
    rarity: 'epic',
    dropTier: 2,
    name: 'Smaragdschwert Vitalis',
    icon: '⚔️',
    spriteKey: 'gear_wpn_w1_vitalis',
    desc: '+1 Maximalherz & heilt nach 4 richtigen Antworten in Folge +1 Herz.',
    stats: { maxHearts: 1, healEveryStreak: 4 },
    visual: { bladeMain: '#10b981', bladeEdge: '#ecfdf5', hilt: '#facc15', glow: '#34d399' }
  },
  wpn_w1_druidstaff: {
    id: 'wpn_w1_druidstaff',
    slot: 'weapon',
    worldId: 1,
    source: 'boss_drop',
    rarity: 'legendary',
    dropTier: 3,
    name: 'Druidenstab des Urwalds',
    icon: '🪄',
    spriteKey: 'gear_wpn_w1_druidstaff',
    desc: '+1 Maximalherz, +1 Start-Schutzschild & +1 Platz für Heiltränke.',
    stats: { maxHearts: 1, startShield: 1, cap_potion_heal: 1 },
    visual: { bladeMain: '#34d399', bladeEdge: '#ecfdf5', hilt: '#78350f', glow: '#10b981' }
  },
  trk_w1_seed: {
    id: 'trk_w1_seed',
    slot: 'trinket',
    worldId: 1,
    source: 'boss_drop',
    rarity: 'rare',
    dropTier: 1,
    name: 'Lebenskeim-Ring',
    icon: '💍',
    spriteKey: 'gear_trk_w1_seed',
    desc: '+1 Platz für Schutz-Elixiere im Rucksack.',
    stats: { cap_potion_shield: 1 }
  },
  trk_w1_heartstone: {
    id: 'trk_w1_heartstone',
    slot: 'trinket',
    worldId: 1,
    source: 'boss_drop',
    rarity: 'legendary',
    dropTier: 3,
    name: 'Amulett des Waldkönigs',
    icon: '📿',
    spriteKey: 'gear_trk_w1_heartstone',
    desc: '+1 Maximalherz & +1 Start-Schutzschild.',
    stats: { maxHearts: 1, startShield: 1 }
  },

  // =========================================================================
  // WELT 2 (MAGMA / RUBIN): EDELSTEIN-BEUTE, SERIEN-MACHT & REICHTUM
  // =========================================================================
  arm_w2_ember: {
    id: 'arm_w2_ember',
    slot: 'armor',
    worldId: 2,
    source: 'shop',
    price: 100,
    rarity: 'rare',
    name: 'Glutleder-Rüstung',
    icon: '🛡️',
    spriteKey: 'gear_arm_w2_ember',
    desc: '+1 Extra-Edelstein bei jeder richtigen Antwort.',
    stats: { flatGemBonus: 1 },
    visual: { chestMain: '#c2410c', chestDark: '#431407', trim: '#fdba74' }
  },
  arm_w2_magma: {
    id: 'arm_w2_magma',
    slot: 'armor',
    worldId: 2,
    source: 'shop',
    price: 200,
    rarity: 'epic',
    name: 'Rubin-Flammenharnisch',
    icon: '🛡️',
    spriteKey: 'gear_arm_w2_magma',
    desc: '+2 Extra-Edelsteine pro richtiger Antwort & +25 % Level-Abschlussbonus.',
    stats: { flatGemBonus: 2, clearGemPct: 25 },
    visual: { chestMain: '#e11d48', chestDark: '#4c0519', trim: '#fde047' }
  },
  bts_w2_dune: {
    id: 'bts_w2_dune',
    slot: 'boots',
    worldId: 2,
    source: 'shop',
    price: 75,
    rarity: 'rare',
    name: 'Wüstenläufer-Stiefel',
    icon: '🥾',
    spriteKey: 'gear_bts_w2_dune',
    desc: 'Du startest jedes Level direkt mit Antwortserie 1×.',
    stats: { startStreak: 1 },
    visual: { main: '#b45309', trim: '#fcd34d' }
  },
  bts_w2_phoenix: {
    id: 'bts_w2_phoenix',
    slot: 'boots',
    worldId: 2,
    source: 'shop',
    price: 150,
    rarity: 'epic',
    name: 'Glutspur-Beinschienen',
    icon: '🥾',
    spriteKey: 'gear_bts_w2_phoenix',
    desc: 'Startet mit Serie 1× & schützt 1× pro Level deine Serie trotz Fehler.',
    stats: { startStreak: 1, streakGuard: 1 },
    visual: { main: '#be123c', trim: '#fb923c' }
  },
  wpn_w2_sunblade: {
    id: 'wpn_w2_sunblade',
    slot: 'weapon',
    worldId: 2,
    source: 'boss_drop',
    rarity: 'rare',
    dropTier: 1,
    name: 'Sonnenglut-Säbel',
    icon: '⚔️',
    spriteKey: 'gear_wpn_w2_sunblade',
    desc: '+1 Extra-Edelstein ab einer 2er-Antwortserie.',
    stats: { streakGemBonus: 1 },
    visual: { bladeMain: '#f97316', bladeEdge: '#fef08a', hilt: '#7f1d1d', glow: '#fb923c' }
  },
  wpn_w2_inferno: {
    id: 'wpn_w2_inferno',
    slot: 'weapon',
    worldId: 2,
    source: 'boss_drop',
    rarity: 'epic',
    dropTier: 2,
    name: 'Rubinklinge Solaria',
    icon: '⚔️',
    spriteKey: 'gear_wpn_w2_inferno',
    desc: '+2 Extra-Edelsteine ab 2er-Serie & Akademie-Diamant schon alle 4 statt 5 Serien-Treffer!',
    stats: { streakGemBonus: 2, diamondEveryStreak: 4 },
    visual: { bladeMain: '#f43f5e', bladeEdge: '#fff1f2', hilt: '#facc15', glow: '#fb7185' }
  },
  wpn_w2_firebow: {
    id: 'wpn_w2_firebow',
    slot: 'weapon',
    worldId: 2,
    source: 'boss_drop',
    rarity: 'legendary',
    dropTier: 3,
    name: 'Phönix-Feuerbogen',
    icon: '🏹',
    spriteKey: 'gear_wpn_w2_firebow',
    desc: '+2 Extra-Edelsteine pro richtiger Antwort & startet jedes Level mit Serie 1×.',
    stats: { flatGemBonus: 2, startStreak: 1 },
    visual: { bladeMain: '#ef4444', bladeEdge: '#fef08a', hilt: '#b45309', glow: '#f97316' }
  },
  trk_w2_emberring: {
    id: 'trk_w2_emberring',
    slot: 'trinket',
    worldId: 2,
    source: 'boss_drop',
    rarity: 'rare',
    dropTier: 1,
    name: 'Ring der Schatzsucher',
    icon: '💍',
    spriteKey: 'gear_trk_w2_emberring',
    desc: '+2 Extra-Edelsteine ab einer 2er-Serie.',
    stats: { streakGemBonus: 2 }
  },
  trk_w2_crownjewel: {
    id: 'trk_w2_crownjewel',
    slot: 'trinket',
    worldId: 2,
    source: 'boss_drop',
    rarity: 'legendary',
    dropTier: 3,
    name: 'Siegelring des Sonnenfürsten',
    icon: '💍',
    spriteKey: 'gear_trk_w2_crownjewel',
    desc: '+2 Extra-Edelsteine bei jeder Antwort & 1× Serien-Schutz bei Fehler.',
    stats: { flatGemBonus: 2, streakGuard: 1 }
  },

  // =========================================================================
  // WELT 3 (ASTRAL / SAPHIR): MANA, WEISHEIT, TIPPS & SCHRIFTROLLEN
  // =========================================================================
  arm_w3_astral: {
    id: 'arm_w3_astral',
    slot: 'armor',
    worldId: 3,
    source: 'shop',
    price: 100,
    rarity: 'rare',
    name: 'Sternenweber-Robe',
    icon: '🛡️',
    spriteKey: 'gear_arm_w3_astral',
    desc: '+1 Maximal-Mana für 50:50-Hinweise.',
    stats: { maxMana: 1 },
    visual: { chestMain: '#0284c7', chestDark: '#082f49', trim: '#7dd3fc' }
  },
  arm_w3_aether: {
    id: 'arm_w3_aether',
    slot: 'armor',
    worldId: 3,
    source: 'shop',
    price: 200,
    rarity: 'epic',
    name: 'Saphir-Ätherrüstung',
    icon: '🛡️',
    spriteKey: 'gear_arm_w3_aether',
    desc: '+2 Maximal-Mana in allen Leveln.',
    stats: { maxMana: 2 },
    visual: { chestMain: '#2563eb', chestDark: '#172554', trim: '#e879f9' }
  },
  bts_w3_mystic: {
    id: 'bts_w3_mystic',
    slot: 'boots',
    worldId: 3,
    source: 'shop',
    price: 75,
    rarity: 'rare',
    name: 'Äther-Schuhe',
    icon: '🥾',
    spriteKey: 'gear_bts_w3_mystic',
    desc: '+1 Platz für Manatränke im Rucksack.',
    stats: { cap_potion_mana: 1 },
    visual: { main: '#1d4ed8', trim: '#93c5fd' }
  },
  bts_w3_scholar: {
    id: 'bts_w3_scholar',
    slot: 'boots',
    worldId: 3,
    source: 'shop',
    price: 150,
    rarity: 'epic',
    name: 'Stiefel der Sternwarte',
    icon: '🥾',
    spriteKey: 'gear_bts_w3_scholar',
    desc: '+1 Platz für Manatränke & +1 Platz für Schriftrollen der Weisheit.',
    stats: { cap_potion_mana: 1, cap_potion_scroll: 1 },
    visual: { main: '#4338ca', trim: '#c4b5fd' }
  },
  wpn_w3_runeblade: {
    id: 'wpn_w3_runeblade',
    slot: 'weapon',
    worldId: 3,
    source: 'boss_drop',
    rarity: 'rare',
    dropTier: 1,
    name: 'Kristallspeer des Wissens',
    icon: '🔱',
    spriteKey: 'gear_wpn_w3_runeblade',
    desc: 'Regeneriert +1 Mana nach jeweils 3 richtigen Antworten in Folge.',
    stats: { manaEveryStreak: 3 },
    visual: { bladeMain: '#38bdf8', bladeEdge: '#f0f9ff', hilt: '#312e81', glow: '#67e8f9' }
  },
  wpn_w3_cosmos: {
    id: 'wpn_w3_cosmos',
    slot: 'weapon',
    worldId: 3,
    source: 'boss_drop',
    rarity: 'epic',
    dropTier: 2,
    name: 'Astralschwert Nova',
    icon: '⚔️',
    spriteKey: 'gear_wpn_w3_cosmos',
    desc: '+1 Maximal-Mana & 35 % Chance, dass ein 50:50-Tipp kein Mana verbraucht.',
    stats: { maxMana: 1, freeHintChancePct: 35 },
    visual: { bladeMain: '#818cf8', bladeEdge: '#ffffff', hilt: '#facc15', glow: '#c084fc' }
  },
  wpn_w3_scepter: {
    id: 'wpn_w3_scepter',
    slot: 'weapon',
    worldId: 3,
    source: 'boss_drop',
    rarity: 'legendary',
    dropTier: 3,
    name: 'Sternenszepter des Äthers',
    icon: '🪄',
    spriteKey: 'gear_wpn_w3_scepter',
    desc: '+2 Maximal-Mana & 40 % Chance auf kostenlose 50:50-Tipps.',
    stats: { maxMana: 2, freeHintChancePct: 40 },
    visual: { bladeMain: '#c084fc', bladeEdge: '#ffffff', hilt: '#eab308', glow: '#e879f9' }
  },
  trk_w3_sapphire: {
    id: 'trk_w3_sapphire',
    slot: 'trinket',
    worldId: 3,
    source: 'boss_drop',
    rarity: 'rare',
    dropTier: 1,
    name: 'Saphir-Fokusring',
    icon: '💍',
    spriteKey: 'gear_trk_w3_sapphire',
    desc: '25 % Chance auf kostenlosen 50:50-Mana-Hinweis.',
    stats: { freeHintChancePct: 25 }
  },
  trk_w3_oracle: {
    id: 'trk_w3_oracle',
    slot: 'trinket',
    worldId: 3,
    source: 'boss_drop',
    rarity: 'legendary',
    dropTier: 3,
    name: 'Auge des Kosmos',
    icon: '📿',
    spriteKey: 'gear_trk_w3_oracle',
    desc: '+1 Maximal-Mana & erlaubt bis zu 2 Schriftrollen pro Level statt 1!',
    stats: { maxMana: 1, extraScrollPerRun: 1 }
  },

  // =========================================================================
  // WELT 4 (UHRWERK / TOPAS): LAUFTEMPO, BOSS-TIMER & AUSWEICH-SCHUTZ
  // =========================================================================
  arm_w4_brass: {
    id: 'arm_w4_brass',
    slot: 'armor',
    worldId: 4,
    source: 'shop',
    price: 100,
    rarity: 'rare',
    name: 'Messing-Uhrwerkpanzer',
    icon: '🛡️',
    spriteKey: 'gear_arm_w4_brass',
    desc: '+10 Sekunden mehr Zeit bei allen Wächter- & Boss-Prüfungen.',
    stats: { bossTimeSec: 10 },
    visual: { chestMain: '#d97706', chestDark: '#451a03', trim: '#fde68a' }
  },
  arm_w4_chronos: {
    id: 'arm_w4_chronos',
    slot: 'armor',
    worldId: 4,
    source: 'shop',
    price: 200,
    rarity: 'epic',
    name: 'Topas-Meisterrüstung',
    icon: '🛡️',
    spriteKey: 'gear_arm_w4_chronos',
    desc: '+20s Boss-Prüfungszeit & verlängerte Schutz-Unverwundbarkeit nach Kontakten.',
    stats: { bossTimeSec: 20, invulnBonusPct: 50 },
    visual: { chestMain: '#eab308', chestDark: '#422006', trim: '#fef08a' }
  },
  bts_w4_gears: {
    id: 'bts_w4_gears',
    slot: 'boots',
    worldId: 4,
    source: 'shop',
    price: 75,
    rarity: 'rare',
    name: 'Federwerk-Stiefel',
    icon: '🥾',
    spriteKey: 'gear_bts_w4_gears',
    desc: '+12 % höheres Lauftempo in Akademie & Dungeons.',
    stats: { speedPct: 12 },
    visual: { main: '#ca8a04', trim: '#fef08a' }
  },
  bts_w4_wind: {
    id: 'bts_w4_wind',
    slot: 'boots',
    worldId: 4,
    source: 'shop',
    price: 150,
    rarity: 'epic',
    name: 'Chronos-Flügelstiefel',
    icon: '🥾',
    spriteKey: 'gear_bts_w4_wind',
    desc: '+20 % Lauftempo & +1 Platz für Chronos-Sanduhren im Rucksack.',
    stats: { speedPct: 20, cap_potion_hourglass: 1 },
    visual: { main: '#f59e0b', trim: '#ffffff' }
  },
  wpn_w4_pendulum: {
    id: 'wpn_w4_pendulum',
    slot: 'weapon',
    worldId: 4,
    source: 'boss_drop',
    rarity: 'rare',
    dropTier: 1,
    name: 'Pendel-Degen',
    icon: '⚔️',
    spriteKey: 'gear_wpn_w4_pendulum',
    desc: '+10s Boss-Prüfungszeit & +8 % Lauftempo.',
    stats: { bossTimeSec: 10, speedPct: 8 },
    visual: { bladeMain: '#facc15', bladeEdge: '#fefce8', hilt: '#78350f', glow: '#fde047' }
  },
  wpn_w4_archimedes: {
    id: 'wpn_w4_archimedes',
    slot: 'weapon',
    worldId: 4,
    source: 'boss_drop',
    rarity: 'epic',
    dropTier: 2,
    name: 'Goldhammer des Archimedes',
    icon: '🔨',
    spriteKey: 'gear_wpn_w4_archimedes',
    desc: '+15s Boss-Zeit & verkürzt die 5s-Gegner-Abklingzeit auf 2,5 Sekunden.',
    stats: { bossTimeSec: 15, fastEnemyCooldown: true },
    visual: { bladeMain: '#fbbf24', bladeEdge: '#ffffff', hilt: '#0f172a', glow: '#38bdf8' }
  },
  wpn_w4_wrench: {
    id: 'wpn_w4_wrench',
    slot: 'weapon',
    worldId: 4,
    source: 'boss_drop',
    rarity: 'legendary',
    dropTier: 3,
    name: 'Chronos-Meisterschlüssel',
    icon: '🔧',
    spriteKey: 'gear_wpn_w4_wrench',
    desc: '+20s Boss-Prüfungszeit & +18 % Lauftempo in allen Gebieten.',
    stats: { bossTimeSec: 20, speedPct: 18 },
    visual: { bladeMain: '#94a3b8', bladeEdge: '#f8fafc', hilt: '#eab308', glow: '#fde047' }
  },
  trk_w4_pocketwatch: {
    id: 'trk_w4_pocketwatch',
    slot: 'trinket',
    worldId: 4,
    source: 'boss_drop',
    rarity: 'rare',
    dropTier: 1,
    name: 'Taschenuhr-Talisman',
    icon: '⌚',
    spriteKey: 'gear_trk_w4_pocketwatch',
    desc: '+1 Platz für Chronos-Sanduhren & +8s Boss-Zeit.',
    stats: { cap_potion_hourglass: 1, bossTimeSec: 8 }
  },
  trk_w4_gyro: {
    id: 'trk_w4_gyro',
    slot: 'trinket',
    worldId: 4,
    source: 'boss_drop',
    rarity: 'legendary',
    dropTier: 3,
    name: 'Ewiges Gyroskop',
    icon: '🧭',
    spriteKey: 'gear_trk_w4_gyro',
    desc: '+15 % Lauftempo & +15s Boss-Prüfungszeit.',
    stats: { speedPct: 15, bossTimeSec: 15 }
  },
  // =========================================================================
  // V3.2 MEISTER-TRUHE DER URSPRUNGSBIBLIOTHEK (UNSICHTBAR BIS ZUR ABHOLUNG!)
  // =========================================================================
  wpn_origin_blade: {
    id: 'wpn_origin_blade', slot: 'weapon', worldId: 0, source: 'master_chest', hiddenUntilOwned: true, rarity: 'rare',
    name: 'Ursprungs-Klinge', icon: '⚔️', spriteKey: 'gear_wpn_origin_blade',
    desc: 'Wenn angelegt: +1 Extra-Rubin & +1 Diamant bei jedem Rubin-Fund!',
    stats: { masterGemBonus: 1 },
    visual: { bladeMain: '#f59e0b', bladeEdge: '#fef9c3', hilt: '#78350f', glow: '#fde047' }
  },
  wpn_champion_staff: {
    id: 'wpn_champion_staff', slot: 'weapon', worldId: 0, source: 'master_chest', hiddenUntilOwned: true, rarity: 'epic',
    name: 'Stab der Jahrgänge', icon: '🪄', spriteKey: 'gear_wpn_champion_staff',
    desc: 'Wenn angelegt: +2 Extra-Rubine & +2 Diamanten bei jedem Rubin-Fund!',
    stats: { masterGemBonus: 2 },
    visual: { bladeMain: '#38bdf8', bladeEdge: '#ffffff', hilt: '#ca8a04', glow: '#67e8f9' }
  },
  wpn_chronicle_saber: {
    id: 'wpn_chronicle_saber', slot: 'weapon', worldId: 0, source: 'master_chest', hiddenUntilOwned: true, rarity: 'legendary',
    name: 'Chroniken-Säbel', icon: '⚔️', spriteKey: 'gear_wpn_chronicle_saber',
    desc: 'Wenn angelegt: +3 Extra-Rubine & +3 Diamanten bei jedem Rubin-Fund!',
    stats: { masterGemBonus: 3 },
    visual: { bladeMain: '#c084fc', bladeEdge: '#ffffff', hilt: '#facc15', glow: '#e879f9' }
  },

  arm_scholar_robe: {
    id: 'arm_scholar_robe', slot: 'armor', worldId: 0, source: 'master_chest', hiddenUntilOwned: true, rarity: 'rare',
    name: 'Gelehrten-Robe des Ursprungs', icon: '👘', spriteKey: 'gear_arm_scholar_robe',
    desc: 'Wenn angelegt: +1 Extra-Rubin & +1 Diamant bei jedem Rubin-Fund!',
    stats: { masterGemBonus: 1 },
    visual: { chestMain: '#be123c', chestDark: '#4c0519', trim: '#fde047' }
  },
  arm_champion_plate: {
    id: 'arm_champion_plate', slot: 'armor', worldId: 0, source: 'master_chest', hiddenUntilOwned: true, rarity: 'epic',
    name: 'Harnisch des Meisters', icon: '🛡️', spriteKey: 'gear_arm_champion_plate',
    desc: 'Wenn angelegt: +2 Extra-Rubine & +2 Diamanten bei jedem Rubin-Fund!',
    stats: { masterGemBonus: 2 },
    visual: { chestMain: '#f59e0b', chestDark: '#78350f', trim: '#ffffff' }
  },
  arm_chronicle_mantle: {
    id: 'arm_chronicle_mantle', slot: 'armor', worldId: 0, source: 'master_chest', hiddenUntilOwned: true, rarity: 'legendary',
    name: 'Chroniken-Prachtmantel', icon: '🧥', spriteKey: 'gear_arm_chronicle_mantle',
    desc: 'Wenn angelegt: +3 Extra-Rubine & +3 Diamanten bei jedem Rubin-Fund!',
    stats: { masterGemBonus: 3 },
    visual: { chestMain: '#7e22ce', chestDark: '#3b0764', trim: '#fde047' }
  },

  bts_scholar_boots: {
    id: 'bts_scholar_boots', slot: 'boots', worldId: 0, source: 'master_chest', hiddenUntilOwned: true, rarity: 'rare',
    name: 'Schuhe des Ursprungs', icon: '👞', spriteKey: 'gear_bts_scholar_boots',
    desc: 'Wenn angelegt: +1 Extra-Rubin & +1 Diamant bei jedem Rubin-Fund!',
    stats: { masterGemBonus: 1 },
    visual: { main: '#991b1b', trim: '#fcd34d' }
  },
  bts_champion_greaves: {
    id: 'bts_champion_greaves', slot: 'boots', worldId: 0, source: 'master_chest', hiddenUntilOwned: true, rarity: 'epic',
    name: 'Meister-Beinschienen', icon: '👢', spriteKey: 'gear_bts_champion_greaves',
    desc: 'Wenn angelegt: +2 Extra-Rubine & +2 Diamanten bei jedem Rubin-Fund!',
    stats: { masterGemBonus: 2 },
    visual: { main: '#d97706', trim: '#fef08a' }
  },
  bts_chronicle_treads: {
    id: 'bts_chronicle_treads', slot: 'boots', worldId: 0, source: 'master_chest', hiddenUntilOwned: true, rarity: 'legendary',
    name: 'Chroniken-Schreiter', icon: '🥾', spriteKey: 'gear_bts_chronicle_treads',
    desc: 'Wenn angelegt: +3 Extra-Rubine & +3 Diamanten bei jedem Rubin-Fund!',
    stats: { masterGemBonus: 3 },
    visual: { main: '#6b21a8', trim: '#fde047' }
  },

  trk_origin_talisman: {
    id: 'trk_origin_talisman', slot: 'trinket', worldId: 0, source: 'master_chest', hiddenUntilOwned: true, rarity: 'rare',
    name: 'Ursprungs-Amulett', icon: '📿', spriteKey: 'gear_trk_origin_talisman',
    desc: 'Wenn angelegt: +1 Extra-Rubin & +1 Diamant bei jedem Rubin-Fund!',
    stats: { masterGemBonus: 1 }
  },
  trk_champion_seal: {
    id: 'trk_champion_seal', slot: 'trinket', worldId: 0, source: 'master_chest', hiddenUntilOwned: true, rarity: 'epic',
    name: 'Meister-Siegelring', icon: '💍', spriteKey: 'gear_trk_champion_seal',
    desc: 'Wenn angelegt: +2 Extra-Rubine & +2 Diamanten bei jedem Rubin-Fund!',
    stats: { masterGemBonus: 2 }
  },
  trk_chronicle_brooch: {
    id: 'trk_chronicle_brooch', slot: 'trinket', worldId: 0, source: 'master_chest', hiddenUntilOwned: true, rarity: 'legendary',
    name: 'Chroniken-Brosche', icon: '🏅', spriteKey: 'gear_trk_chronicle_brooch',
    desc: 'Wenn angelegt: +3 Extra-Rubine & +3 Diamanten bei jedem Rubin-Fund!',
    stats: { masterGemBonus: 3 }
  }
};

export const AURA_EFFECTS = {
  none:        { desc: 'Kein Zusatz-Effekt', stats: {} },
  emerald:     { desc: '+1 Platz für Heiltränke', stats: { cap_potion_heal: 1 } },
  arcane:      { desc: '+15 % Chance auf gratis 50:50-Tipp', stats: { freeHintChancePct: 15 } },
  flame:       { desc: '+1 Extra-Edelstein ab 2er-Serie', stats: { streakGemBonus: 1 } },
  gold:        { desc: '+1 Extra-Edelstein bei jeder Antwort', stats: { flatGemBonus: 1 } },
  prism:       { desc: '+1 Extra-Edelstein & +5s Boss-Zeit', stats: { flatGemBonus: 1, bossTimeSec: 5 } },
  tesla:       { desc: '+10 % Lauftempo', stats: { speedPct: 10 } },
  stardust:    { desc: '+1 Maximal-Mana', stats: { maxMana: 1 } },
  singularity: { desc: '✨ Reines Prestige-Symbol (100 % & Sieg über Paradoxon)', stats: {}, isPrestige: true },
  aura_origin_spark:   { desc: '+1 Extra-Rubin & +1 Diamant pro Rubin-Fund', stats: { masterGemBonus: 1 } },
  aura_champion_glow:  { desc: '+2 Extra-Rubine & +2 Diamanten pro Rubin-Fund', stats: { masterGemBonus: 2 } },
  aura_chronicle_echo: { desc: '+3 Extra-Rubine & +3 Diamanten pro Rubin-Fund', stats: { masterGemBonus: 3 } },
  aura_cosmic_nebula:  { desc: '+4 Extra-Rubine & +4 Diamanten pro Rubin-Fund', stats: { masterGemBonus: 4 } }
};

export const TITLE_EFFECTS = {
  t_novice:   { desc: 'Standard-Titel ohne Effekt', stats: {} },
  t_thermo:   { desc: '+1 Platz für Heiltränke', stats: { cap_potion_heal: 1 } },
  t_desert:   { desc: '+10 % Level-Abschlussbonus auf Edelsteine', stats: { clearGemPct: 10 } },
  t_force:    { desc: '+1 Platz für Schutz-Elixiere', stats: { cap_potion_shield: 1 } },
  t_archim:   { desc: '+6s mehr Zeit bei Boss-Prüfungen', stats: { bossTimeSec: 6 } },
  t_legend:   { desc: '+1 Maximalherz', stats: { maxHearts: 1 } },
  t_prism:    { desc: '+1 Platz für Manatränke', stats: { cap_potion_mana: 1 } },
  t_polymath: { desc: '+1 Platz für Chronos-Sanduhren', stats: { cap_potion_hourglass: 1 } },
  t_champion: { desc: '+1 Platz für Schriftrollen der Weisheit', stats: { cap_potion_scroll: 1 } },
  t_paradox:  { desc: '👑 Reiner Ehren-Titel (100 % & Bezwinger von Paradoxon)', stats: {}, isPrestige: true },
  t_origin_initiate: { desc: '+1 Extra-Rubin & +1 Diamant pro Rubin-Fund', stats: { masterGemBonus: 1 } },
  t_champion_master: { desc: '+2 Extra-Rubine & +2 Diamanten pro Rubin-Fund', stats: { masterGemBonus: 2 } },
  t_chronicle_lord:  { desc: '+3 Extra-Rubine & +3 Diamanten pro Rubin-Fund', stats: { masterGemBonus: 3 } },
  t_grand_archon:    { desc: '+4 Extra-Rubine & +4 Diamanten pro Rubin-Fund', stats: { masterGemBonus: 4 } },
  t_ultimate_legend: { desc: '👑 Ultimativer Ehren-Titel aller 24 Jahrgänge (ohne Effekt)', stats: {}, isPrestige: true }
};

/* ================= 5. HILFSFUNKTIONEN: STATS SUMMIEREN, TRANK-LIMIT & BOSS-LOOT ================= */
export function getShopGearForWorld(worldId) {
  return Object.values(GEAR_CATALOG).filter(g => g.source === 'shop' && g.worldId === Number(worldId));
}

export function getBossDropPoolForWorld(worldId) {
  return Object.values(GEAR_CATALOG).filter(g => g.source === 'boss_drop' && g.worldId === Number(worldId));
}

export function getOwnedGearBySlot(ownedGearIds = [], slot, globalUnlockedIds = []) {
  const set = new Set([
    'wpn_training', 'arm_novice', 'bts_leather',
    ...(ownedGearIds || []),
    ...(globalUnlockedIds || [])
  ]);
  return Object.values(GEAR_CATALOG).filter(g => g.slot === slot && set.has(g.id));
}

export function computeCombinedHeroStats(playerState) {
  const eq = playerState?.equippedGear || {};
  const activeGearIds = [eq.weapon, eq.armor, eq.boots, eq.trinket].filter(Boolean);

  const total = {
    maxHearts: 0,
    maxMana: 0,
    startShield: 0,
    speedPct: 0,
    bossTimeSec: 0,
    flatGemBonus: 0,
    streakGemBonus: 0,
    clearGemPct: 0,
    masterGemBonus: 0, // NEU V3.2: +X Rubine & +X Diamanten pro Rubin-Fund (nur von aktiv angelegten Meister-Items!)
    startStreak: 0,
    streakGuard: 0,
    freeHintChancePct: 0,
    extraScrollPerRun: 0,
    invulnBonusPct: 0,
    healEveryStreak: 0,
    manaEveryStreak: 0,
    diamondEveryStreak: 5,
    fastEnemyCooldown: false,
    cap_potion_heal: 0,
    cap_potion_mana: 0,
    cap_potion_shield: 0,
    cap_potion_hourglass: 0,
    cap_potion_scroll: 0
  };

  const applyStatsObj = (st) => {
    if (!st) return;
    Object.entries(st).forEach(([k, v]) => {
      if (k === 'diamondEveryStreak') {
        total.diamondEveryStreak = Math.min(total.diamondEveryStreak, Number(v) || 5);
      } else if (typeof v === 'boolean') {
        total[k] = total[k] || v;
      } else if (k === 'healEveryStreak' || k === 'manaEveryStreak') {
        total[k] = total[k] === 0 ? v : Math.min(total[k], v);
      } else {
        total[k] = (total[k] || 0) + (Number(v) || 0);
      }
    });
  };

  activeGearIds.forEach(id => applyStatsObj(GEAR_CATALOG[id]?.stats));
  applyStatsObj(AURA_EFFECTS[playerState?.equippedAura || 'none']?.stats);
  applyStatsObj(TITLE_EFFECTS[playerState?.equippedTitle || 't_novice']?.stats);

  const prefPet = playerState?.preferredPet;
  if (prefPet && SPECIAL_PETS[prefPet]?.unlockSource === 'weekly') {
    const unlockedList = playerState?.unlockedSpecialPets || [];
    if (unlockedList.includes(prefPet)) {
      applyStatsObj(SPECIAL_PETS[prefPet].stats);
    }
  }
  // NEU V3.2: Farbige Meister-Pinguine zählen NUR, wenn der Spieler sie im Ankleidezimmer aktiv ausgewählt hat (nicht bei 'auto' oder 'none')!
  if (prefPet && SPECIAL_PETS[prefPet]?.unlockSource === 'master_chest') {
    const globalUnlocks = playerState?.unlockedItems || [];
    if (globalUnlocks.includes(prefPet)) {
      applyStatsObj(SPECIAL_PETS[prefPet].stats);
    }
  }

  return total;
}

export function getMaxPotionCapacity(playerState, potionId) {
  const stats = computeCombinedHeroStats(playerState);
  const bonus = Number(stats[`cap_${potionId}`] || 0);
  return BASE_POTION_CAPACITY + Math.max(0, bonus);
}

export function rollBossChestLoot(worldId, subIndex = 0, ownedGearIds = []) {
  const pool = getBossDropPoolForWorld(worldId);
  if (!pool.length) return null;

  const tierWeightsBySub = [
    { 1: 78, 2: 19, 3: 3 },
    { 1: 64, 2: 28, 3: 8 },
    { 1: 50, 2: 36, 3: 14 },
    { 1: 35, 2: 43, 3: 22 },
    { 1: 20, 2: 45, 3: 35 }
  ];
  const weights = tierWeightsBySub[Math.max(0, Math.min(4, Number(subIndex) || 0))];

  const weighted = [];
  pool.forEach(item => {
    const baseW = weights[item.dropTier || 1] || 20;
    const notOwnedBoost = (ownedGearIds || []).includes(item.id) ? 1 : 1.6;
    weighted.push({ item, w: baseW * notOwnedBoost });
  });

  const totalW = weighted.reduce((s, x) => s + x.w, 0);
  let r = Math.random() * totalW;
  let picked = weighted[0].item;
  for (const entry of weighted) {
    r -= entry.w;
    if (r <= 0) {
      picked = entry.item;
      break;
    }
  }

  const isDuplicate = (ownedGearIds || []).includes(picked.id);
  const duplicateGems = picked.rarity === 'legendary' ? 45 : (picked.rarity === 'epic' ? 30 : 18);

  return {
    item: picked,
    isDuplicate,
    duplicateGems
  };
}

export function getBossChestOddsForSublevel(worldId, subIndex = 0, ownedGearIds = []) {
  const pool = getBossDropPoolForWorld(worldId);
  if (!pool.length) return [];

  const tierWeightsBySub = [
    { 1: 78, 2: 19, 3: 3 },
    { 1: 64, 2: 28, 3: 8 },
    { 1: 50, 2: 36, 3: 14 },
    { 1: 35, 2: 43, 3: 22 },
    { 1: 20, 2: 45, 3: 35 }
  ];
  const weights = tierWeightsBySub[Math.max(0, Math.min(4, Number(subIndex) || 0))];
  const ownedSet = new Set(ownedGearIds || []);

  const entries = pool.map(item => {
    const isOwned = ownedSet.has(item.id);
    const baseW = weights[item.dropTier || 1] || 20;
    const w = baseW * (isOwned ? 1 : 1.6);
    return { item, isOwned, w };
  });

  const totalW = entries.reduce((sum, e) => sum + e.w, 0) || 1;

  // Sortierung: Zuerst Waffen, dann Schmuck – innerhalb nach Seltenheit (Selten -> Episch -> Legendär)
  const slotOrder = { weapon: 0, trinket: 1 };
  entries.sort((a, b) => {
    const sDiff = (slotOrder[a.item.slot] ?? 9) - (slotOrder[b.item.slot] ?? 9);
    if (sDiff !== 0) return sDiff;
    return (a.item.dropTier || 1) - (b.item.dropTier || 1);
  });

  return entries.map(e => {
    const rawPct = (e.w / totalW) * 100;
    const chancePct = rawPct >= 10 ? Math.round(rawPct) : Number(rawPct.toFixed(1));
    return {
      item: e.item,
      isOwned: e.isOwned,
      chancePct
    };
  });
}