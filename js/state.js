// js/state.js
import { WORLD_CONTENT, POTION_CATALOG, getWorldTrophies, setActiveCatalogGrade } from './catalog.js';
import { createInitialProgress, saveStudentProgress } from './db.js';
import {
  GEAR_CATALOG,
  FIFTH_PET_LUMINA,
  SPECIAL_PETS,
  computeCombinedHeroStats,
  getMaxPotionCapacity
} from './itemsV2.js';

const TEACHER_SANDBOX_KEY_PREFIX = 'qa_teacher_sandbox_grade_';

export const OUTFITS = [
  { id: 'mage', name: 'Saphir-Tunika', icon: '🧙‍♂️', tunicMain: '#2563eb', tunicDark: '#172554' },
  { id: 'knight', name: 'Smaragd-Rüstung', icon: '🥷', tunicMain: '#16a34a', tunicDark: '#14532d' },
  { id: 'astro', name: 'Kosmos-Anzug', icon: '🧑‍🚀', tunicMain: '#9333ea', tunicDark: '#581c87' },
  { id: 'royal', name: 'Purpur-Königsmantel', icon: '🤴', tunicMain: '#e11d48', tunicDark: '#881337' }
];

export const WORLDS_BY_GRADE = {
  // ================= KLASSE 7: THERMODYNAMIK & KRÄFTE =================
  7: [
    {
      id: 1,
      title: 'Level 1: Thermodynamik I',
      theme: 'Temperatur, Ausdehnung & Teilchenmodell',
      bgClass: 'from-amber-900/70 to-slate-800 border-amber-500/40',
      icon: '🌡️',
      sublevels: [
        { id: '1-1', index: 0, name: '1.1 Dorf der Skalen (Celsius & Kelvin)', rooms: 4, chests: 2, enemies: 2, isBoss: false },
        { id: '1-2', index: 1, name: '1.2 Brücke der Ausdehnung', rooms: 5, chests: 3, enemies: 3, isBoss: false },
        { id: '1-3', index: 2, name: '1.3 Bimetall-Schmiede', rooms: 6, chests: 3, enemies: 4, isBoss: false },
        { id: '1-4', index: 3, name: '1.4 See der Anomalie (4 °C)', rooms: 6, chests: 4, enemies: 4, isBoss: false },
        { id: '1-B', index: 4, name: 'Boss: Roter Thermik-Koloss', rooms: 7, chests: 4, enemies: 5, isBoss: true }
      ]
    },
    {
      id: 2,
      title: 'Level 2: Thermodynamik II',
      theme: 'Wärmeübertragung & Phasenübergänge',
      bgClass: 'from-orange-900/70 to-slate-800 border-orange-500/40',
      icon: '🔥',
      sublevels: [
        { id: '2-1', index: 0, name: '2.1 Kupferpfad der Wärmeleitung', rooms: 4, chests: 2, enemies: 2, isBoss: false },
        { id: '2-2', index: 1, name: '2.2 Schlucht der Konvektion', rooms: 5, chests: 3, enemies: 3, isBoss: false },
        { id: '2-3', index: 2, name: '2.3 Tempel der Wärmestrahlung', rooms: 6, chests: 3, enemies: 4, isBoss: false },
        { id: '2-4', index: 3, name: '2.4 Nebelgrotte der Kondensation', rooms: 6, chests: 4, enemies: 4, isBoss: false },
        { id: '2-B', index: 4, name: 'Boss: Hellebarden-Satyr der Glut', rooms: 7, chests: 4, enemies: 5, isBoss: true }
      ]
    },
    {
      id: 3,
      title: 'Level 3: Kräfte I',
      theme: 'Kraftwirkungen, Messung & Gewichtskraft',
      bgClass: 'from-cyan-900/70 to-slate-800 border-cyan-500/40',
      icon: '⚖️',
      sublevels: [
        { id: '3-1', index: 0, name: '3.1 Hain der 1-Newton-Tafel', rooms: 4, chests: 2, enemies: 2, isBoss: false },
        { id: '3-2', index: 1, name: '3.2 Halle der Verformung', rooms: 5, chests: 3, enemies: 3, isBoss: false },
        { id: '3-3', index: 2, name: '3.3 Turm der Federkraftmesser', rooms: 6, chests: 3, enemies: 4, isBoss: false },
        { id: '3-4', index: 3, name: '3.4 Krater der Gravitation', rooms: 6, chests: 4, enemies: 4, isBoss: false },
        { id: '3-B', index: 4, name: 'Boss: Panzer-Riesenkrabbe von Hooke', rooms: 7, chests: 4, enemies: 5, isBoss: true }
      ]
    },
    {
      id: 4,
      title: 'Level 4: Kräfte II',
      theme: 'Reibung, Gleichgewicht & Hebelgesetz',
      bgClass: 'from-emerald-900/70 to-slate-800 border-emerald-500/40',
      icon: '⚙️',
      sublevels: [
        { id: '4-1', index: 0, name: '4.1 Pfad der Haft- & Rollreibung', rooms: 4, chests: 2, enemies: 2, isBoss: false },
        { id: '4-2', index: 1, name: '4.2 Brücke des Kräftegleichgewichts', rooms: 5, chests: 3, enemies: 3, isBoss: false },
        { id: '4-3', index: 2, name: '4.3 Hof der Wechselwirkung', rooms: 6, chests: 3, enemies: 4, isBoss: false },
        { id: '4-4', index: 3, name: '4.4 Hebelwerk des Archimedes', rooms: 6, chests: 4, enemies: 4, isBoss: false },
        { id: '4-B', index: 4, name: 'Boss: Mechanik-Skorpionkönigin', rooms: 7, chests: 4, enemies: 5, isBoss: true }
      ]
    }
  ],

  // ================= KLASSE 9: BEWEGUNG & ELEKTROMAGNETISMUS =================
  9: [
    {
      id: 1,
      title: 'Level 1: Bewegung I',
      theme: 'Gleichförmige Bewegung, v = s/t & Diagramme',
      bgClass: 'from-amber-900/70 to-slate-800 border-amber-500/40',
      icon: '🏃',
      sublevels: [
        { id: '1-1', index: 0, name: '1.1 Pfad der Geschwindigkeit (m/s & km/h)', rooms: 4, chests: 2, enemies: 2, isBoss: false },
        { id: '1-2', index: 1, name: '1.2 Brücke des Weg-Zeit-Gesetzes', rooms: 5, chests: 3, enemies: 3, isBoss: false },
        { id: '1-3', index: 2, name: '1.3 Wald der t-s- & t-v-Diagramme', rooms: 6, chests: 3, enemies: 4, isBoss: false },
        { id: '1-4', index: 3, name: '1.4 Kreuzung der Überholmanöver', rooms: 6, chests: 4, enemies: 4, isBoss: false },
        { id: '1-B', index: 4, name: 'Boss: Chronos-Koloss der Kinematik', rooms: 7, chests: 4, enemies: 5, isBoss: true }
      ]
    },
    {
      id: 2,
      title: 'Level 2: Bewegung II',
      theme: 'Beschleunigung a, Bremsweg & Freier Fall',
      bgClass: 'from-orange-900/70 to-slate-800 border-orange-500/40',
      icon: '🚀',
      sublevels: [
        { id: '2-1', index: 0, name: '2.1 Piste der Beschleunigung (a = Δv/Δt)', rooms: 4, chests: 2, enemies: 2, isBoss: false },
        { id: '2-2', index: 1, name: '2.2 Canyon des Brems- & Anhaltewegs', rooms: 5, chests: 3, enemies: 3, isBoss: false },
        { id: '2-3', index: 2, name: '2.3 Schlucht des freien Falls (g = 9,81 m/s²)', rooms: 6, chests: 3, enemies: 4, isBoss: false },
        { id: '2-4', index: 3, name: '2.4 Arena von Trägheit & Dynamik (F = m·a)', rooms: 6, chests: 4, enemies: 4, isBoss: false },
        { id: '2-B', index: 4, name: 'Boss: Galileis Beschleunigungs-Satyr', rooms: 7, chests: 4, enemies: 5, isBoss: true }
      ]
    },
    {
      id: 3,
      title: 'Level 3: Elektromagnetismus I',
      theme: 'Magnetfelder, Spulen, Lorentzkraft & E-Motor',
      bgClass: 'from-cyan-900/70 to-slate-800 border-cyan-500/40',
      icon: '🧲',
      sublevels: [
        { id: '3-1', index: 0, name: '3.1 Feld der Kompassnadeln & Pole', rooms: 4, chests: 2, enemies: 2, isBoss: false },
        { id: '3-2', index: 1, name: '3.2 Oersteds Stromleiter & Elektromagnete', rooms: 5, chests: 3, enemies: 3, isBoss: false },
        { id: '3-3', index: 2, name: '3.3 Krater der Drei-Finger-Regel (Lorentzkraft)', rooms: 6, chests: 3, enemies: 4, isBoss: false },
        { id: '3-4', index: 3, name: '3.4 Kommutator-Halle des Elektromotors', rooms: 6, chests: 4, enemies: 4, isBoss: false },
        { id: '3-B', index: 4, name: 'Boss: Magnet-Panzerkrabbe von Lorentz', rooms: 7, chests: 4, enemies: 5, isBoss: true }
      ]
    },
    {
      id: 4,
      title: 'Level 4: Elektromagnetismus II',
      theme: 'Induktion, Lenz’sche Regel, Generator & Trafo',
      bgClass: 'from-emerald-900/70 to-slate-800 border-emerald-500/40',
      icon: '⚡',
      sublevels: [
        { id: '4-1', index: 0, name: '4.1 Hof der Induktionsspannung', rooms: 4, chests: 2, enemies: 2, isBoss: false },
        { id: '4-2', index: 1, name: '4.2 Brücke der Lenz’schen Regel', rooms: 5, chests: 3, enemies: 3, isBoss: false },
        { id: '4-3', index: 2, name: '4.3 Turbinenwerk des Wechselstrom-Generators', rooms: 6, chests: 3, enemies: 4, isBoss: false },
        { id: '4-4', index: 3, name: '4.4 Umspannwerk der Transformatoren', rooms: 6, chests: 4, enemies: 4, isBoss: false },
        { id: '4-B', index: 4, name: 'Boss: Faradays Hochspannungs-Königin', rooms: 7, chests: 4, enemies: 5, isBoss: true }
      ]
    }
  ]
};

// Zukunftssicheres Kampagnen-Register (V2: phy_7 & phy_9 -> V3: beliebig erweiterbar auf Kl. 1–13 & Mathe!)
export const CAMPAIGNS_META = {
  phy_7: { key: 'phy_7', subject: 'physik', subjectLabel: 'Physik', grade: 7, label: 'Physik • Klasse 7' },
  phy_9: { key: 'phy_9', subject: 'physik', subjectLabel: 'Physik', grade: 9, label: 'Physik • Klasse 9' }
};

export const WORLDS = [...WORLDS_BY_GRADE[7]];

export let activeGrade = 7;
export let activeCampaignKey = 'phy_7';
export let activeStudentAccount = null;
export let isTeacherMode = false;

let activeProfilesMap = {
  7: createInitialProgress(7),
  9: createInitialProgress(9)
};

export let playerState = {
  username: 'Gast',
  planName: '',
  grade: 7,
  campaignKey: 'phy_7',
  ...createInitialProgress(7)
};

function syncWorldsAndCatalogToGrade(grade) {
  activeGrade = Number(grade) === 9 ? 9 : 7;
  activeCampaignKey = `phy_${activeGrade}`;
  setActiveCatalogGrade(activeGrade);
  WORLDS.length = 0;
  WORLDS_BY_GRADE[activeGrade].forEach(w => WORLDS.push(w));
}

// Spiegelt den zentralen V2-Trankgürtel in alle 4 worldsData[w].potions,
// damit bestehender Code aus V1 (z. B. dungeon.js vor Etappe 2) nahtlos dieselben Zahlen liest!
function mirrorCentralPotionsToWorlds(potionsObj, worldsDataObj) {
  if (!potionsObj || !worldsDataObj) return;
  [1, 2, 3, 4].forEach(w => {
    if (worldsDataObj[w]) {
      worldsDataObj[w].potions = { ...potionsObj };
    }
  });
}

function buildCleanSingleProfile(raw) {
  const base = createInitialProgress();
  if (!raw) return base;

  const rawWorlds = raw.worldsData || {};
  const worldsData = {};
  [1, 2, 3, 4].forEach(w => {
    const rw = rawWorlds[w] || {};
    const bw = base.worldsData[w];
    worldsData[w] = {
      ...bw,
      ...rw,
      stars: { ...bw.stars, ...(rw.stars || {}) },
      potions: { ...(rw.potions || {}) },
      weapons: Array.isArray(rw.weapons) ? [...rw.weapons] : [],
      medals: Array.isArray(rw.medals) ? [...rw.medals] : [],
      gems: typeof rw.gems === 'number' ? rw.gems : bw.gems,
      bossDiamondClaimed: Boolean(rw.bossDiamondClaimed)
    };
  });

  // 1. Währungs-Migration (V1 -> V2 Welt-Edelsteine + Diamanten)
  let diamonds = typeof raw.diamonds === 'number' ? raw.diamonds : 0;
  const alreadyMigratedCurrency = raw.currencyVersion >= 2 || [1, 2, 3, 4].some(w => typeof rawWorlds[w]?.gems === 'number');

  if (!alreadyMigratedCurrency) {
    const legacyRubies = Math.max(0, Number(raw.rubies ?? 100));
    const starsPerW = { 1: 0, 2: 0, 3: 0, 4: 0 };
    let totalStars = 0;
    let bossesCleared = 0;

    [1, 2, 3, 4].forEach(w => {
      const s = Object.values(worldsData[w].stars).reduce((a, b) => a + (Number(b) || 0), 0);
      starsPerW[w] = s;
      totalStars += s;
      if ((worldsData[w].stars[`${w}-B`] || 0) > 0 || worldsData[w].medals.includes(`t${w}_boss`)) {
        bossesCleared++;
        worldsData[w].bossDiamondClaimed = true;
      }
    });

    if (totalStars === 0) {
      worldsData[1].gems = legacyRubies;
      worldsData[2].gems = 25;
      worldsData[3].gems = 25;
      worldsData[4].gems = 25;
    } else {
      let distributed = 0;
      [1, 2, 3, 4].forEach(w => {
        if (starsPerW[w] > 0) {
          const share = Math.round(legacyRubies * (starsPerW[w] / totalStars));
          worldsData[w].gems = share;
          distributed += share;
        } else {
          worldsData[w].gems = 25;
        }
      });
      const firstPlayed = [1, 2, 3, 4].find(w => starsPerW[w] > 0) || 1;
      worldsData[firstPlayed].gems = Math.max(0, worldsData[firstPlayed].gems + (legacyRubies - distributed));
    }
    diamonds = totalStars + bossesCleared * 2;
  }

  // 2. Schema-V3-Migration (4-Slot-Inventar, Heilige Bücher, zentraler Trankgürtel & Daily-Streak)
  const ownedGearSet = new Set(['wpn_training', 'arm_novice', 'bts_leather', ...(Array.isArray(raw.ownedGear) ? raw.ownedGear : [])]);
  const sacredBooks = {
    1: Boolean(raw.sacredBooks?.[1]),
    2: Boolean(raw.sacredBooks?.[2]),
    3: Boolean(raw.sacredBooks?.[3]),
    4: Boolean(raw.sacredBooks?.[4])
  };

  const centralPotions = {
    potion_heal: 0,
    potion_mana: 0,
    potion_shield: 0,
    potion_hourglass: 0,
    potion_scroll: 0,
    ...(raw.potions || {})
  };

  const alreadySchemaV3 = Number(raw.schemaVersion || 0) >= 3;
  if (!alreadySchemaV3) {
    // Bestehende V1-Käufe (Rüstung/Ring), besiegte Bosse (-> Heiliges Buch!) & Welt-Tränke fair übernehmen
    const legacyArmorMap = { 1: 'arm_w1_bark', 2: 'arm_w2_ember', 3: 'arm_w3_astral', 4: 'arm_w4_brass' };
    const legacyRingMap  = { 1: 'trk_w1_seed', 2: 'trk_w2_emberring', 3: 'trk_w3_sapphire', 4: 'trk_w4_pocketwatch' };

    let totalExistingStars = 0;
    [1, 2, 3, 4].forEach(w => {
      const wd = worldsData[w];
      const wStars = Object.values(wd.stars || {}).reduce((a, b) => a + (Number(b) || 0), 0);
      totalExistingStars += wStars;

      // Besiegter Dungeon-Boss in V1 -> Heiliges Buch dieser Welt direkt gutschreiben!
      if ((wd.stars?.[`${w}-B`] || 0) > 0 || (wd.medals || []).includes(`t${w}_boss`)) {
        sacredBooks[w] = true;
      }

      // Gekaufte V1-Welt-Ausrüstung in V2-Gear umwandeln
      if (Array.isArray(wd.weapons) && wd.weapons.length > 0) {
        const wCatalogEq = WORLD_CONTENT[w]?.equipment || [];
        wd.weapons.forEach(eqId => {
          const foundDef = wCatalogEq.find(e => e.id === eqId);
          if (foundDef?.isHeartBonus) ownedGearSet.add(legacyArmorMap[w]);
          else ownedGearSet.add(legacyRingMap[w]);
        });
      }

      // Tränke aus allen 4 Welten einmalig in den zentralen Gürtel zusammenführen (Maximum pro Sorte, mind. bestehender Vorrat)
      POTION_CATALOG.forEach(p => {
        const countInW = Number(wd.potions?.[p.id] || 0);
        if (countInW > 0) {
          centralPotions[p.id] = Math.max(centralPotions[p.id] || 0, countInW);
        }
      });
    });

    // Wer in V1 schon Sterne erspielt hatte, muss nicht zwingend ins Anfänger-Intro gezwungen werden (bleibt aber im Vorraum abrufbar!)
    if (totalExistingStars > 0 && raw.tutorialDone === undefined) {
      raw.tutorialDone = true;
      raw.introSeen = true;
    }
  }

  const equippedGear = {
    weapon: GEAR_CATALOG[raw.equippedGear?.weapon] ? raw.equippedGear.weapon : 'wpn_training',
    armor:  GEAR_CATALOG[raw.equippedGear?.armor]  ? raw.equippedGear.armor  : 'arm_novice',
    boots:  GEAR_CATALOG[raw.equippedGear?.boots]  ? raw.equippedGear.boots  : 'bts_leather',
    trinket: (raw.equippedGear?.trinket && GEAR_CATALOG[raw.equippedGear.trinket]) ? raw.equippedGear.trinket : null
  };
  // Sicherstellen, dass ausgerüstete Teile auch im Besitz sind
  Object.entries(equippedGear).forEach(([slot, id]) => {
    if (id && !ownedGearSet.has(id)) {
      equippedGear[slot] = slot === 'weapon' ? 'wpn_training' : slot === 'armor' ? 'arm_novice' : slot === 'boots' ? 'bts_leather' : null;
    }
  });

  mirrorCentralPotionsToWorlds(centralPotions, worldsData);

  const rawDaily = raw.dailyChest || {};
  const dailyChest = {
    lastClaimDate: rawDaily.lastClaimDate || null,
    claimedDates: Array.isArray(rawDaily.claimedDates) ? [...new Set(rawDaily.claimedDates)].slice(-21) : [],
    weeklyClaimedCycles: Array.isArray(rawDaily.weeklyClaimedCycles) ? [...rawDaily.weeklyClaimedCycles].slice(-12) : []
  };

  const activeW = raw.activeWorldId || 1;
  return {
    schemaVersion: 3,
    currencyVersion: 2,
    rubies: worldsData[activeW]?.gems ?? 50,
    diamonds,
    academyPity: raw.academyPity || 0,
    academyUnlocks: Array.isArray(raw.academyUnlocks) ? [...raw.academyUnlocks] : [],
    equippedOutfit: raw.equippedOutfit || 'mage',
    equippedAura: raw.equippedAura || 'none',
    equippedTitle: raw.equippedTitle || 't_novice',
    preferredPet: raw.preferredPet ?? 'auto',
    unlockedOutfits: raw.unlockedOutfits || ['mage', 'knight', 'astro', 'royal'],
    fifthPetUnlocked: Boolean(raw.fifthPetUnlocked || raw.questlordDefeated),
    prestigeUnlocked: Boolean(raw.prestigeUnlocked || raw.secretBossDefeated),
    unlockedSpecialPets: Array.isArray(raw.unlockedSpecialPets)
      ? [...new Set(raw.unlockedSpecialPets)]
      : (raw.tutorialDone ? ['pet_penguin'] : []),

    ownedGear: Array.from(ownedGearSet),
    equippedGear,
    potions: centralPotions,

    tutorialDone: Boolean(raw.tutorialDone),
    introSeen: Boolean(raw.introSeen),
    sacredBooks,
    questlordDefeated: Boolean(raw.questlordDefeated),
    secretBossDefeated: Boolean(raw.secretBossDefeated),
    lastHubRoom: raw.lastHubRoom || 'library',
    overworldAnimPaths: { ...(raw.overworldAnimPaths || {}) },
    dailyChest,

    activeWorldId: activeW,
    worldsData
  };
}

function detectDefaultGradeFromPlanName(planName = '') {
  const m = /-(\d)/.exec(String(planName));
  if (m && m[1] === '9') return 9;
  return 7;
}

function applyProfileIntoPlayerState(grade) {
  const g = Number(grade) === 9 ? 9 : 7;
  syncWorldsAndCatalogToGrade(g);
  const prof = activeProfilesMap[g] || buildCleanSingleProfile(createInitialProgress(g));

  playerState.unlockedSpecialPets = prof.unlockedSpecialPets || [];
  playerState.grade = g;
  playerState.campaignKey = `phy_${g}`;
  playerState.schemaVersion = 3;
  playerState.currencyVersion = 2;
  playerState.diamonds = prof.diamonds ?? 0;
  playerState.academyPity = prof.academyPity || 0;
  playerState.academyUnlocks = prof.academyUnlocks || [];
  playerState.equippedOutfit = prof.equippedOutfit || 'mage';
  playerState.equippedAura = prof.equippedAura || 'none';
  playerState.equippedTitle = prof.equippedTitle || 't_novice';
  playerState.preferredPet = prof.preferredPet ?? 'auto';
  playerState.unlockedOutfits = prof.unlockedOutfits || ['mage', 'knight', 'astro', 'royal'];
  playerState.fifthPetUnlocked = Boolean(prof.fifthPetUnlocked);
  playerState.prestigeUnlocked = Boolean(prof.prestigeUnlocked);

  playerState.ownedGear = prof.ownedGear || ['wpn_training', 'arm_novice', 'bts_leather'];
  playerState.equippedGear = prof.equippedGear || { weapon: 'wpn_training', armor: 'arm_novice', boots: 'bts_leather', trinket: null };
  playerState.potions = prof.potions || { potion_heal: 0, potion_mana: 0, potion_shield: 0, potion_hourglass: 0, potion_scroll: 0 };

  playerState.tutorialDone = Boolean(prof.tutorialDone);
  playerState.introSeen = Boolean(prof.introSeen);
  playerState.sacredBooks = prof.sacredBooks || { 1: false, 2: false, 3: false, 4: false };
  playerState.questlordDefeated = Boolean(prof.questlordDefeated);
  playerState.secretBossDefeated = Boolean(prof.secretBossDefeated);
  playerState.lastHubRoom = prof.lastHubRoom || 'library';
  playerState.overworldAnimPaths = prof.overworldAnimPaths || {};
  playerState.dailyChest = prof.dailyChest || { lastClaimDate: null, claimedDates: [], weeklyClaimedCycles: [] };

  playerState.activeWorldId = prof.activeWorldId || 1;
  playerState.worldsData = prof.worldsData;
  mirrorCentralPotionsToWorlds(playerState.potions, playerState.worldsData);
  playerState.rubies = prof.worldsData?.[playerState.activeWorldId]?.gems ?? 50;
}

function snapshotCurrentPlayerStateIntoProfile() {
  const g = activeGrade;
  const activeW = playerState.activeWorldId || 1;
  mirrorCentralPotionsToWorlds(playerState.potions, playerState.worldsData);

  activeProfilesMap[g] = {
    unlockedSpecialPets: playerState.unlockedSpecialPets || [],
    schemaVersion: 3,
    currencyVersion: 2,
    rubies: playerState.worldsData?.[activeW]?.gems ?? 0,
    diamonds: playerState.diamonds ?? 0,
    academyPity: playerState.academyPity || 0,
    academyUnlocks: playerState.academyUnlocks || [],
    equippedOutfit: playerState.equippedOutfit,
    equippedAura: playerState.equippedAura || 'none',
    equippedTitle: playerState.equippedTitle || 't_novice',
    preferredPet: playerState.preferredPet ?? 'auto',
    unlockedOutfits: playerState.unlockedOutfits,
    fifthPetUnlocked: Boolean(playerState.fifthPetUnlocked),
    prestigeUnlocked: Boolean(playerState.prestigeUnlocked),

    ownedGear: playerState.ownedGear || ['wpn_training', 'arm_novice', 'bts_leather'],
    equippedGear: playerState.equippedGear || { weapon: 'wpn_training', armor: 'arm_novice', boots: 'bts_leather', trinket: null },
    potions: playerState.potions || {},

    tutorialDone: Boolean(playerState.tutorialDone),
    introSeen: Boolean(playerState.introSeen),
    sacredBooks: playerState.sacredBooks || { 1: false, 2: false, 3: false, 4: false },
    questlordDefeated: Boolean(playerState.questlordDefeated),
    secretBossDefeated: Boolean(playerState.secretBossDefeated),
    lastHubRoom: playerState.lastHubRoom || 'library',
    overworldAnimPaths: playerState.overworldAnimPaths || {},
    dailyChest: playerState.dailyChest || { lastClaimDate: null, claimedDates: [], weeklyClaimedCycles: [] },

    activeWorldId: activeW,
    worldsData: playerState.worldsData
  };
}

// === WÄHRUNGS-HELFER (4 WELT-EDELSTEINE + GLOBALE AKADEMIE-DIAMANTEN) ===
export function getWorldGems(worldId = playerState.activeWorldId || 1) {
  return Math.max(0, Number(playerState.worldsData?.[worldId]?.gems ?? 0));
}

export function addWorldGems(worldId, delta) {
  const wData = playerState.worldsData?.[worldId];
  if (!wData) return 0;
  wData.gems = Math.max(0, (Number(wData.gems) || 0) + Number(delta));
  if (worldId === playerState.activeWorldId) {
    playerState.rubies = wData.gems;
  }
  saveState();
  return wData.gems;
}

export function spendWorldGems(worldId, cost) {
  const cur = getWorldGems(worldId);
  if (cur < cost) return false;
  addWorldGems(worldId, -cost);
  return true;
}

export function awardWorldGems(baseAmount, worldId = playerState.activeWorldId || 1) {
  const wId = worldId || playerState.activeWorldId || 1;
  const multiplier = hasAllMedals(wId) ? 2 : 1;
  const finalAmount = baseAmount * multiplier;
  addWorldGems(wId, finalAmount);
  return { finalAmount, doubled: multiplier === 2 };
}

export function awardRubies(baseAmount, worldId = null) {
  return awardWorldGems(baseAmount, worldId || playerState.activeWorldId || 1);
}

export function getDiamonds() {
  return Math.max(0, Number(playerState.diamonds ?? 0));
}

export function awardDiamonds(amount = 1) {
  if (amount <= 0) return getDiamonds();
  playerState.diamonds = getDiamonds() + Number(amount);
  saveState();
  return playerState.diamonds;
}

export function spendDiamonds(cost) {
  if (getDiamonds() < cost) return false;
  playerState.diamonds = getDiamonds() - Number(cost);
  saveState();
  return true;
}

export function hasAcademyUnlock(unlockId) {
  return (playerState.academyUnlocks || []).includes(unlockId);
}

export function grantAcademyUnlock(unlockId) {
  if (!Array.isArray(playerState.academyUnlocks)) playerState.academyUnlocks = [];
  if (!playerState.academyUnlocks.includes(unlockId)) {
    playerState.academyUnlocks.push(unlockId);
    saveState();
    return true;
  }
  return false;
}

// === V2: 4-SLOT-AUSRÜSTUNG, HEILIGE BÜCHER, TRANK-LIMIT & DAILY-STREAK ===
export function getActiveHeroStats() {
  return computeCombinedHeroStats(playerState);
}

export function hasGear(gearId) {
  return (playerState.ownedGear || []).includes(gearId);
}

export function unlockGear(gearId, autoEquipIfEmpty = false) {
  const def = GEAR_CATALOG[gearId];
  if (!def) return false;
  if (!Array.isArray(playerState.ownedGear)) {
    playerState.ownedGear = ['wpn_training', 'arm_novice', 'bts_leather'];
  }
  const isNew = !playerState.ownedGear.includes(gearId);
  if (isNew) playerState.ownedGear.push(gearId);

  if (autoEquipIfEmpty && playerState.equippedGear && !playerState.equippedGear[def.slot]) {
    playerState.equippedGear[def.slot] = gearId;
  }
  saveState();
  return isNew;
}

export function equipGearItem(gearId) {
  const def = GEAR_CATALOG[gearId];
  if (!def || !hasGear(gearId)) return false;
  if (!playerState.equippedGear) {
    playerState.equippedGear = { weapon: 'wpn_training', armor: 'arm_novice', boots: 'bts_leather', trinket: null };
  }
  playerState.equippedGear[def.slot] = gearId;
  saveState();
  return true;
}

export function unequipTrinket() {
  if (playerState.equippedGear) {
    playerState.equippedGear.trinket = null;
    saveState();
  }
}

export function getSacredBooksCount() {
  const sb = playerState.sacredBooks || {};
  return [1, 2, 3, 4].filter(w => Boolean(sb[w])).length;
}

export function hasAllSacredBooks() {
  return getSacredBooksCount() === 4;
}

export function collectSacredBook(worldId) {
  if (!playerState.sacredBooks) playerState.sacredBooks = { 1: false, 2: false, 3: false, 4: false };
  if (playerState.sacredBooks[worldId]) return false;
  playerState.sacredBooks[worldId] = true;
  saveState();
  return true;
}

export function markQuestlordDefeated() {
  playerState.questlordDefeated = true;
  playerState.fifthPetUnlocked = true; // Schaltet 5. Haustier Kodex-Drache Lumina frei!
  saveState();
}

export function isSecretBossUnlocked() {
  return Boolean(playerState.questlordDefeated && getTotalStarsEarned() >= 100);
}

export function unlockSpecialPet(petId, equipImmediately = false) {
  if (!SPECIAL_PETS[petId]) return false;
  if (!Array.isArray(playerState.unlockedSpecialPets)) playerState.unlockedSpecialPets = [];
  const isNew = !playerState.unlockedSpecialPets.includes(petId);
  if (isNew) playerState.unlockedSpecialPets.push(petId);
  if (equipImmediately) playerState.preferredPet = petId;
  saveState();
  return isNew;
}

export function markSecretBossDefeated() {
  playerState.secretBossDefeated = true;
  unlockSpecialPet('pet_lumenling', false);
  if (getTotalStarsEarned() >= 100) {
    playerState.prestigeUnlocked = true; // Schaltet 100%-Prestige-Aura & -Titel frei!
  }
  saveState();
}

export function getOwnedPetsList() {
  const list = [];
  const spec = new Set(playerState.unlockedSpecialPets || []);

  if (spec.has('pet_penguin')) {
    list.push({ worldId: 0, ...SPECIAL_PETS.pet_penguin });
  }
  [1, 2, 3, 4].forEach(wid => {
    if (playerState.worldsData?.[wid]?.pet && WORLD_CONTENT[wid]?.pet) {
      list.push({ worldId: wid, ...WORLD_CONTENT[wid].pet });
    }
  });
  ['pet_snake', 'pet_frog', 'pet_ferret'].forEach(pid => {
    if (spec.has(pid)) list.push({ worldId: 8, ...SPECIAL_PETS[pid] });
  });
  if (playerState.fifthPetUnlocked) {
    list.push({ worldId: 5, ...FIFTH_PET_LUMINA });
  }
  if (playerState.secretBossDefeated || spec.has('pet_lumenling')) {
    list.push({ worldId: 6, ...SPECIAL_PETS.pet_lumenling });
  }
  return list;
}

// === ZENTRALER TRANK-GÜRTEL MIT KAPAZITÄTS-PRÜFUNG (BASIS = 1 PRO SORTE) ===
export function clampPotionsToCapacity() {
  if (!playerState.potions) return;
  POTION_CATALOG.forEach(p => {
    const cap = getMaxPotionCapacity(playerState, p.id);
    const cur = Math.max(0, Number(playerState.potions[p.id] || 0));
    if (cur > cap) playerState.potions[p.id] = cap;
  });
  mirrorCentralPotionsToWorlds(playerState.potions, playerState.worldsData);
}

export function getPotionCount(potionId) {
  const cap = getMaxPotionCapacity(playerState, potionId);
  return Math.min(cap, Math.max(0, Number(playerState.potions?.[potionId] || 0)));
}

export function getPotionLimit(potionId) {
  return getMaxPotionCapacity(playerState, potionId);
}

export function canCarryMorePotion(potionId, addCount = 1) {
  return getPotionCount(potionId) + addCount <= getPotionLimit(potionId);
}

// Abwärtskompatibel: Aufrufbar als addPotion('potion_heal', 1) ODER wie bisher addPotion(worldId, 'potion_heal', 1)
export function addPotion(worldIdOrPotionId, maybePotionId = 1, maybeAmount = 1, { respectCap = true } = {}) {
  let potionId, amount;
  if (typeof worldIdOrPotionId === 'string' && worldIdOrPotionId.startsWith('potion_')) {
    potionId = worldIdOrPotionId;
    amount = typeof maybePotionId === 'number' ? maybePotionId : 1;
  } else {
    potionId = maybePotionId;
    amount = maybeAmount;
  }
  if (!playerState.potions) playerState.potions = {};
  const cap = getPotionLimit(potionId);
  const cur = Math.min(cap, Math.max(0, Number(playerState.potions[potionId] || 0)));
  if (respectCap && cur >= cap) {
    playerState.potions[potionId] = cap;
    mirrorCentralPotionsToWorlds(playerState.potions, playerState.worldsData);
    return false;
  }

  const nextVal = respectCap ? Math.min(cap, cur + amount) : (cur + amount);
  playerState.potions[potionId] = nextVal;
  mirrorCentralPotionsToWorlds(playerState.potions, playerState.worldsData);
  saveState();
  return true;
}

// Abwärtskompatibel: Aufrufbar als consumePotion('potion_heal') ODER wie bisher consumePotion(worldId, 'potion_heal')
export function consumePotion(worldIdOrPotionId, maybePotionId = null) {
  const potionId = (typeof worldIdOrPotionId === 'string' && worldIdOrPotionId.startsWith('potion_'))
    ? worldIdOrPotionId
    : maybePotionId;

  if (!playerState.potions || getPotionCount(potionId) <= 0) return false;
  playerState.potions[potionId] -= 1;
  mirrorCentralPotionsToWorlds(playerState.potions, playerState.worldsData);
  saveState();
  return true;
}

// === TÄGLICHE TRUHE & 5-AUS-7-TAGEN-WOCHENSTREAK (LOKALES KALENDERDATUM) ===
export function getLocalIsoDate(dateObj = new Date()) {
  const y = dateObj.getFullYear();
  const m = String(dateObj.getMonth() + 1).padStart(2, '0');
  const d = String(dateObj.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getDailyStreakStatus(now = new Date()) {
  const todayStr = getLocalIsoDate(now);
  const dc = playerState.dailyChest || { lastClaimDate: null, claimedDates: [], weeklyClaimedCycles: [] };
  const last7Set = new Set();
  for (let i = 0; i < 7; i++) {
    const dt = new Date(now);
    dt.setDate(dt.getDate() - i);
    last7Set.add(getLocalIsoDate(dt));
  }
  const activeDaysInWindow = (dc.claimedDates || []).filter(d => last7Set.has(d));
  // Wochen-Zyklus-Schlüssel: erlaubt 1 Wochen-Truhe, sobald 5 Tage im 7-Tage-Fenster voll sind,
  // und sperrt erst die bereits genutzten 5 Tage, damit man danach direkt neu sammeln kann!
  const sortedWindowDays = [...activeDaysInWindow].sort();
  const cycleKey = sortedWindowDays.length >= 5 ? sortedWindowDays.slice(-5).join('|') : null;
  const weeklyAlreadyClaimed = cycleKey ? (dc.weeklyClaimedCycles || []).includes(cycleKey) : false;

  return {
    todayStr,
    canClaimDaily: dc.lastClaimDate !== todayStr,
    daysInLast7: activeDaysInWindow.length,
    targetDays: 5,
    canClaimWeekly: activeDaysInWindow.length >= 5 && !weeklyAlreadyClaimed,
    activeCycleKey: cycleKey
  };
}

export function recordDailyChestClaimed(now = new Date()) {
  const todayStr = getLocalIsoDate(now);
  if (!playerState.dailyChest) {
    playerState.dailyChest = { lastClaimDate: null, claimedDates: [], weeklyClaimedCycles: [] };
  }
  playerState.dailyChest.lastClaimDate = todayStr;
  if (!playerState.dailyChest.claimedDates.includes(todayStr)) {
    playerState.dailyChest.claimedDates.push(todayStr);
  }
  playerState.dailyChest.claimedDates = playerState.dailyChest.claimedDates.slice(-21);
  saveState();
}

export function recordWeeklyStreakChestClaimed(now = new Date()) {
  const st = getDailyStreakStatus(now);
  if (!st.canClaimWeekly || !st.activeCycleKey) return false;
  if (!Array.isArray(playerState.dailyChest.weeklyClaimedCycles)) {
    playerState.dailyChest.weeklyClaimedCycles = [];
  }
  playerState.dailyChest.weeklyClaimedCycles.push(st.activeCycleKey);
  // Die eingelösten 5 Tage aus dem aktiven Zählfenster herausnehmen, damit direkt die nächste 5-aus-7-Serie startet!
  const usedSet = new Set(st.activeCycleKey.split('|'));
  playerState.dailyChest.claimedDates = (playerState.dailyChest.claimedDates || []).filter(d => !usedSet.has(d));
  saveState();
  return true;
}

// === BESTEHENDE PROFIL-, CLOUD- & FORTSCHRITTS-FUNKTIONEN ===
export function getProfileProgressSummary(grade) {
  const g = Number(grade) === 9 ? 9 : 7;
  let prof = activeProfilesMap[g];
  if (isTeacherMode) {
    try {
      const saved = JSON.parse(localStorage.getItem(TEACHER_SANDBOX_KEY_PREFIX + g));
      if (saved) prof = buildCleanSingleProfile(saved);
    } catch {}
  }
  if (!prof || !prof.worldsData) {
    return { stars: 0, pct: 0, diamonds: 0, books: 0, gemsByWorld: { 1: 50, 2: 25, 3: 25, 4: 25 }, totalGems: 125, rubies: 50 };
  }
  let stars = 0;
  const gemsByWorld = {};
  let totalGems = 0;
  [1, 2, 3, 4].forEach(wId => {
    const sObj = prof.worldsData[wId]?.stars || {};
    Object.values(sObj).forEach(v => { stars += Number(v) || 0; });
    const gVal = Number(prof.worldsData[wId]?.gems ?? 0);
    gemsByWorld[wId] = gVal;
    totalGems += gVal;
  });
  const books = [1, 2, 3, 4].filter(w => Boolean(prof.sacredBooks?.[w])).length;
  return {
    stars,
    pct: Math.round((stars / 100) * 100),
    diamonds: prof.diamonds ?? 0,
    books,
    gemsByWorld,
    totalGems,
    rubies: totalGems
  };
}

export function loadStudentIntoState(studentRecord) {
  isTeacherMode = false;
  activeStudentAccount = studentRecord;
  const rawProg = studentRecord.progress || createInitialProgress();
  const defaultGrade = detectDefaultGradeFromPlanName(studentRecord.planName);

  const rawP7 = rawProg.campaigns?.phy_7 || rawProg.profiles?.[7];
  const rawP9 = rawProg.campaigns?.phy_9 || rawProg.profiles?.[9];

  if (rawP7 || rawP9) {
    activeProfilesMap = {
      7: buildCleanSingleProfile(rawP7 || createInitialProgress(7)),
      9: buildCleanSingleProfile(rawP9 || createInitialProgress(9))
    };
  } else {
    activeProfilesMap = {
      7: defaultGrade === 7 ? buildCleanSingleProfile(rawProg) : buildCleanSingleProfile(createInitialProgress(7)),
      9: defaultGrade === 9 ? buildCleanSingleProfile(rawProg) : buildCleanSingleProfile(createInitialProgress(9))
    };
  }

  const startGrade = rawProg.activeGrade || defaultGrade;
  playerState.username = studentRecord.displayName;
  playerState.planName = studentRecord.planName;
  applyProfileIntoPlayerState(startGrade);
  saveState();
}

export function switchGradeCampaign(targetGrade) {
  const g = Number(targetGrade) === 9 ? 9 : 7;
  if (isTeacherMode) {
    saveState();
    enterTeacherSandbox(g);
    return;
  }
  snapshotCurrentPlayerStateIntoProfile();
  applyProfileIntoPlayerState(g);
  saveState();
}

export function enterTeacherSandbox(grade = activeGrade || 7) {
  isTeacherMode = true;
  activeStudentAccount = null;
  const g = Number(grade) === 9 ? 9 : 7;

  let saved = null;
  try { saved = JSON.parse(localStorage.getItem(TEACHER_SANDBOX_KEY_PREFIX + g)); } catch {}
  const prog = buildCleanSingleProfile(saved);
  if (!saved) {
    [1, 2, 3, 4].forEach(w => { prog.worldsData[w].gems = 300; });
    prog.diamonds = 25;
    prog.equippedOutfit = 'royal';
    prog.tutorialDone = true;
    prog.introSeen = true;
  }

  activeProfilesMap[g] = prog;
  playerState.username = `👨‍🏫 Lehrer (Kl. ${g})`;
  playerState.planName = 'LEHRER-SANDBOX';
  applyProfileIntoPlayerState(g);
  saveState();
}

export function clearActiveStudent() {
  activeStudentAccount = null;
  isTeacherMode = false;
}

export function saveState() {
  clampPotionsToCapacity();
  const activeW = playerState.activeWorldId || 1;
  if (playerState.worldsData?.[activeW]) {
    playerState.rubies = playerState.worldsData[activeW].gems ?? 0;
  }
  snapshotCurrentPlayerStateIntoProfile();
  const currentProf = activeProfilesMap[activeGrade];

  if (isTeacherMode) {
    localStorage.setItem(TEACHER_SANDBOX_KEY_PREFIX + activeGrade, JSON.stringify(currentProf));
    return;
  }

  if (activeStudentAccount) {
    const payload = {
      ...currentProf,
      activeGrade,
      activeCampaignKey: `phy_${activeGrade}`,
      profiles: activeProfilesMap,
      campaigns: {
        phy_7: activeProfilesMap[7],
        phy_9: activeProfilesMap[9]
      }
    };
    activeStudentAccount.progress = payload;
    saveStudentProgress(activeStudentAccount.id, payload);
  }
}

export function teacherUnlockWorldItems(worldId) {
  if (!isTeacherMode) return;
  const wData = playerState.worldsData[worldId];
  const content = WORLD_CONTENT[worldId];

  wData.pet = content.pet.id;
  wData.weapons = content.equipment.map(eq => eq.id);
  wData.medals = getWorldTrophies(worldId).map(t => t.id);

  // Alle V2-Gegenstände dieser Welt + Heiliges Buch freischalten
  Object.values(GEAR_CATALOG)
    .filter(g => g.worldId === Number(worldId))
    .forEach(g => {
      if (!playerState.ownedGear.includes(g.id)) playerState.ownedGear.push(g.id);
    });
  if (!playerState.sacredBooks) playerState.sacredBooks = {};
  playerState.sacredBooks[worldId] = true;

  POTION_CATALOG.forEach(p => {
    playerState.potions[p.id] = Math.max(playerState.potions[p.id] || 0, getPotionLimit(p.id));
  });
  mirrorCentralPotionsToWorlds(playerState.potions, playerState.worldsData);
  saveState();
}

export function teacherUnlockEverything100() {
  if (!isTeacherMode) return;
  playerState.unlockedSpecialPets = ['pet_penguin', 'pet_snake', 'pet_frog', 'pet_ferret', 'pet_lumenling'];
  playerState.diamonds = (playerState.diamonds || 0) + 50;
  playerState.academyUnlocks = ['aura_prism', 'aura_tesla', 'aura_stardust', 't_prism', 't_polymath', 't_champion'];
  playerState.ownedGear = Object.keys(GEAR_CATALOG);
  playerState.questlordDefeated = true;
  playerState.fifthPetUnlocked = true;
  playerState.secretBossDefeated = true;
  playerState.prestigeUnlocked = true;
  playerState.tutorialDone = true;
  playerState.introSeen = true;

  [1, 2, 3, 4].forEach(wId => {
    playerState.worldsData[wId].gems = (playerState.worldsData[wId].gems || 0) + 1000;
    teacherUnlockWorldItems(wId);
    const starsObj = playerState.worldsData[wId].stars;
    Object.keys(starsObj).forEach(subId => { starsObj[subId] = 5; });
  });
  saveState();
}

export function teacherResetSandbox() {
  if (!isTeacherMode) return;
  localStorage.removeItem(TEACHER_SANDBOX_KEY_PREFIX + activeGrade);
  enterTeacherSandbox(activeGrade);
}

export function unlockTrophy(worldId, code) {
  const wData = playerState.worldsData[worldId];
  const validIds = getWorldTrophies(worldId).map(t => t.id);
  wData.medals = (wData.medals || []).filter(id => validIds.includes(id));

  const newlyUnlocked = [];
  const targetId = `t${worldId}_${code}`;
  const allDefs = getWorldTrophies(worldId);

  if (!wData.medals.includes(targetId)) {
    const def = allDefs.find(t => t.id === targetId);
    if (def) {
      wData.medals.push(targetId);
      newlyUnlocked.push(def);
    }
  }

  const petTrophyId = `t${worldId}_pet`;
  if (wData.pet && !wData.medals.includes(petTrophyId)) {
    wData.medals.push(petTrophyId);
    newlyUnlocked.push(allDefs.find(t => t.id === petTrophyId));
  }

  const masterId = `t${worldId}_master`;
  const firstNineIds = allDefs.slice(0, 9).map(t => t.id);
  const hasFirstNine = firstNineIds.every(id => wData.medals.includes(id));

  if (hasFirstNine && !wData.medals.includes(masterId)) {
    wData.medals.push(masterId);
    newlyUnlocked.push(allDefs.find(t => t.id === masterId));
  }

  if (newlyUnlocked.length > 0) saveState();
  return newlyUnlocked;
}

export function hasAllMedals(worldId) {
  const masterId = `t${worldId}_master`;
  return (playerState.worldsData[worldId].medals || []).includes(masterId);
}

export function getWorldStarsCount(worldId) {
  const starsObj = playerState.worldsData[worldId].stars;
  return Object.values(starsObj).reduce((sum, val) => sum + val, 0);
}

export function getTotalStarsEarned() {
  return [1, 2, 3, 4].reduce((sum, wid) => sum + getWorldStarsCount(wid), 0);
}

// V2 SNES-OBERWELT: Alle 4 Hauptwelten sind von Anfang an offen und frei begehbar!
export function isWorldUnlocked(worldId) {
  return { unlocked: true, reason: '' };
}

export function isSublevelUnlocked(worldId, sublevel) {
  const wData = playerState.worldsData[worldId];
  const world = WORLDS.find(w => w.id === worldId);

  let normallyUnlocked = false;
  let lockMsg = '';

  if (sublevel.isBoss) {
    const totalStars = getWorldStarsCount(worldId);
    normallyUnlocked = totalStars >= 12;
    lockMsg = `Benötigt 12 Sterne in Welt ${worldId} (aktuell: ${totalStars}/12 ⭐)`;
  } else if (sublevel.index === 0) {
    normallyUnlocked = true;
  } else {
    const prevSub = world.sublevels[sublevel.index - 1];
    const prevStars = wData.stars[prevSub.id] || 0;
    normallyUnlocked = prevStars >= 2;
    lockMsg = `Mind. 2 Sterne in ${prevSub.id.replace('-', '.')} nötig (aktuell: ${prevStars}/2 ⭐)`;
  }

  if (isTeacherMode) {
    return {
      unlocked: true,
      teacherBypass: !normallyUnlocked,
      reason: normallyUnlocked ? '' : `🛠️ Schüler-Schloss (${lockMsg}) – für dich offen`
    };
  }

  return { unlocked: normallyUnlocked, reason: normallyUnlocked ? '' : `🔒 ${lockMsg}` };
}

export function getWorldProgress(worldId) {
  return Math.round((getWorldStarsCount(worldId) / 25) * 100);
}

export function getTotalProgress() {
  const sum = [1, 2, 3, 4].reduce((acc, id) => acc + getWorldProgress(id), 0);
  return Math.round(sum / 4);
}

export function getRankAndTitle() {
  const total = getTotalProgress();
  const suffix = ` (Kl. ${activeGrade})`;
  if (playerState.prestigeUnlocked) return `✨ Kodex-Hüter${suffix}`;
  if (total >= 100) return `👑 Großmeister${suffix}`;
  if (total >= 75) return `Rang 4 • Hüter${suffix}`;
  if (total >= 40) return `Rang 3 • Forscher${suffix}`;
  if (total >= 15) return `Rang 2 • Entdecker${suffix}`;
  return `Rang 1 • Neuling${suffix}`;
}