// js/state.js
import { WORLD_CONTENT, POTION_CATALOG, getWorldTrophies, setActiveCatalogGrade } from './catalog.js';
import { createInitialProgress, saveStudentProgress } from './db.js';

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

// WORLDS bleibt dasselbe Array-Objekt für alle Importe, wird aber bei Klassenwechsel in-place befüllt!
export const WORLDS = [...WORLDS_BY_GRADE[7]];

export let activeGrade = 7;
export let activeStudentAccount = null;
export let isTeacherMode = false;

// Speichert beide Profile (7 & 9) des aktuell eingeloggten Schülers im Speicher
let activeProfilesMap = {
  7: createInitialProgress(),
  9: createInitialProgress()
};

export let playerState = {
  username: 'Gast',
  planName: '',
  grade: 7,
  ...createInitialProgress()
};

function syncWorldsAndCatalogToGrade(grade) {
  activeGrade = Number(grade) === 9 ? 9 : 7;
  setActiveCatalogGrade(activeGrade);
  WORLDS.length = 0;
  WORLDS_BY_GRADE[activeGrade].forEach(w => WORLDS.push(w));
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

  let diamonds = typeof raw.diamonds === 'number' ? raw.diamonds : 0;
  const alreadyMigrated = raw.currencyVersion >= 2 || [1, 2, 3, 4].some(w => typeof rawWorlds[w]?.gems === 'number');

  // Einmalige faire Migration bestehender Schüler-Konten von globalen Rubinen auf die 4 Welt-Edelsteine + Diamanten!
  if (!alreadyMigrated) {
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
      // Rundungsdifferenz in Welt 1 ausgleichen
      const firstPlayed = [1, 2, 3, 4].find(w => starsPerW[w] > 0) || 1;
      worldsData[firstPlayed].gems = Math.max(0, worldsData[firstPlayed].gems + (legacyRubies - distributed));
    }

    // Rückwirkende Akademie-Diamanten für bereits erreichte Sterne & besiegte Bosse gutschreiben!
    diamonds = totalStars + bossesCleared * 2;
  }

  const activeW = raw.activeWorldId || 1;
  return {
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
  const prof = activeProfilesMap[g] || createInitialProgress();

  playerState.grade = g;
  playerState.currencyVersion = 2;
  playerState.diamonds = prof.diamonds ?? 0;
  playerState.academyPity = prof.academyPity || 0;
  playerState.academyUnlocks = prof.academyUnlocks || [];
  playerState.equippedOutfit = prof.equippedOutfit || 'mage';
  playerState.equippedAura = prof.equippedAura || 'none';
  playerState.equippedTitle = prof.equippedTitle || 't_novice';
  playerState.preferredPet = prof.preferredPet ?? 'auto';
  playerState.unlockedOutfits = prof.unlockedOutfits || ['mage', 'knight', 'astro', 'royal'];
  playerState.activeWorldId = prof.activeWorldId || 1;
  playerState.worldsData = prof.worldsData;
  playerState.rubies = prof.worldsData?.[playerState.activeWorldId]?.gems ?? 50;
}

function snapshotCurrentPlayerStateIntoProfile() {
  const g = activeGrade;
  const activeW = playerState.activeWorldId || 1;
  activeProfilesMap[g] = {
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
    activeWorldId: activeW,
    worldsData: playerState.worldsData
  };
}

// === NEUE WÄHRUNGS-HELFER (4 WELT-EDELSTEINE + GLOBALE AKADEMIE-DIAMANTEN) ===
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

// Abwärtskompatibler Alias, bis dungeon.js in Etappe 2 umgestellt ist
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
    return { stars: 0, pct: 0, diamonds: 0, gemsByWorld: { 1: 50, 2: 25, 3: 25, 4: 25 }, totalGems: 125, rubies: 50 };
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
  return {
    stars,
    pct: Math.round((stars / 100) * 100),
    diamonds: prof.diamonds ?? 0,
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

  if (rawProg.profiles && (rawProg.profiles[7] || rawProg.profiles[9])) {
    activeProfilesMap = {
      7: buildCleanSingleProfile(rawProg.profiles[7]),
      9: buildCleanSingleProfile(rawProg.profiles[9])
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
  saveState(); // Speichert die einmalige Migration direkt sauber weg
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
      profiles: activeProfilesMap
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
  POTION_CATALOG.forEach(p => { wData.potions[p.id] = 5; });
  saveState();
}

export function teacherUnlockEverything100() {
  if (!isTeacherMode) return;
  playerState.diamonds = (playerState.diamonds || 0) + 50;
  playerState.academyUnlocks = ['aura_prism', 'aura_tesla', 'aura_stardust', 't_prism', 't_polymath', 't_champion'];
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

export function addPotion(worldId, potionId, amount = 1) {
  const wData = playerState.worldsData[worldId];
  wData.potions[potionId] = (wData.potions[potionId] || 0) + amount;
  saveState();
}

export function consumePotion(worldId, potionId) {
  const wData = playerState.worldsData[worldId];
  if ((wData.potions[potionId] || 0) <= 0) return false;
  wData.potions[potionId] -= 1;
  saveState();
  return true;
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

export function isWorldUnlocked(worldId) {
  const prevBossStars = worldId > 1 ? (playerState.worldsData[worldId - 1].stars[`${worldId - 1}-B`] || 0) : 5;
  const normallyUnlocked = worldId === 1 || prevBossStars >= 2;

  if (isTeacherMode) {
    return {
      unlocked: true,
      teacherBypass: !normallyUnlocked,
      reason: normallyUnlocked ? '' : '🛠️ Für Schüler noch gesperrt (im Lehrer-Modus offen)'
    };
  }
  if (normallyUnlocked) return { unlocked: true, reason: '' };
  return { unlocked: false, reason: `Besiege zuerst den Boss aus Level ${worldId - 1} mit mindestens 2 Sternen!` };
}

export function isSublevelUnlocked(worldId, sublevel) {
  const wData = playerState.worldsData[worldId];
  const world = WORLDS.find(w => w.id === worldId);

  let normallyUnlocked = false;
  let lockMsg = '';

  if (sublevel.isBoss) {
    const totalStars = getWorldStarsCount(worldId);
    normallyUnlocked = totalStars >= 12;
    lockMsg = `Benötigt 12 Sterne (aktuell: ${totalStars}/12 ⭐)`;
  } else if (sublevel.index === 0) {
    normallyUnlocked = true;
  } else {
    const prevSub = world.sublevels[sublevel.index - 1];
    const prevStars = wData.stars[prevSub.id] || 0;
    normallyUnlocked = prevStars >= 2;
    lockMsg = `Mind. 2 Sterne im vorigen Unterlevel nötig (aktuell: ${prevStars}/2 ⭐)`;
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
  if (total >= 100) return `👑 Großmeister${suffix}`;
  if (total >= 75) return `Rang 4 • Hüter${suffix}`;
  if (total >= 40) return `Rang 3 • Forscher${suffix}`;
  if (total >= 15) return `Rang 2 • Entdecker${suffix}`;
  return `Rang 1 • Neuling${suffix}`;
}