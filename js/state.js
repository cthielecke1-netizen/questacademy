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
  return {
    rubies: raw.rubies ?? base.rubies ?? 100,
    equippedOutfit: raw.equippedOutfit || 'mage',
    equippedAura: raw.equippedAura || 'none',
    equippedTitle: raw.equippedTitle || 't_novice',
    preferredPet: raw.preferredPet ?? 'auto',
    unlockedOutfits: raw.unlockedOutfits || ['mage', 'knight', 'astro', 'royal'],
    activeWorldId: raw.activeWorldId || 1,
    worldsData: raw.worldsData || base.worldsData
  };
}

// Erkennt anhand des Plan-Namens (z. B. "Fuchs-93-01" -> 9, "Fuchs-72-01" -> 7) die Heimat-Jahrgangsstufe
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
  playerState.rubies = prof.rubies ?? 100;
  playerState.equippedOutfit = prof.equippedOutfit || 'mage';
  playerState.equippedAura = prof.equippedAura || 'none';
  playerState.equippedTitle = prof.equippedTitle || 't_novice';
  playerState.preferredPet = prof.preferredPet ?? 'auto';
  playerState.unlockedOutfits = prof.unlockedOutfits || ['mage', 'knight', 'astro', 'royal'];
  playerState.activeWorldId = prof.activeWorldId || 1;
  playerState.worldsData = prof.worldsData;
}

function snapshotCurrentPlayerStateIntoProfile() {
  const g = activeGrade;
  activeProfilesMap[g] = {
    rubies: playerState.rubies,
    equippedOutfit: playerState.equippedOutfit,
    equippedAura: playerState.equippedAura || 'none',
    equippedTitle: playerState.equippedTitle || 't_novice',
    preferredPet: playerState.preferredPet ?? 'auto',
    unlockedOutfits: playerState.unlockedOutfits,
    activeWorldId: playerState.activeWorldId,
    worldsData: playerState.worldsData
  };
}

export function getProfileProgressSummary(grade) {
  const g = Number(grade) === 9 ? 9 : 7;
  let prof = activeProfilesMap[g];
  if (isTeacherMode) {
    try {
      const saved = JSON.parse(localStorage.getItem(TEACHER_SANDBOX_KEY_PREFIX + g));
      if (saved) prof = saved;
    } catch {}
  }
  if (!prof || !prof.worldsData) return { stars: 0, pct: 0, rubies: 100 };
  let stars = 0;
  [1, 2, 3, 4].forEach(wId => {
    const sObj = prof.worldsData[wId]?.stars || {};
    Object.values(sObj).forEach(v => { stars += Number(v) || 0; });
  });
  return {
    stars,
    pct: Math.round((stars / 100) * 100),
    rubies: prof.rubies ?? 100
  };
}

export function loadStudentIntoState(studentRecord) {
  isTeacherMode = false;
  activeStudentAccount = studentRecord;
  const rawProg = studentRecord.progress || createInitialProgress();
  const defaultGrade = detectDefaultGradeFromPlanName(studentRecord.planName);

  // Migration: Hat der Spielstand schon `profiles` (Neu) oder ist es ein bestehender Klasse-7-Spielstand (Alt)?
  if (rawProg.profiles && (rawProg.profiles[7] || rawProg.profiles[9])) {
    activeProfilesMap = {
      7: buildCleanSingleProfile(rawProg.profiles[7]),
      9: buildCleanSingleProfile(rawProg.profiles[9])
    };
  } else {
    // Bestehender Spielstand bleibt zu 100 % erhalten!
    activeProfilesMap = {
      7: defaultGrade === 7 ? buildCleanSingleProfile(rawProg) : createInitialProgress(),
      9: defaultGrade === 9 ? buildCleanSingleProfile(rawProg) : createInitialProgress()
    };
  }

  const startGrade = rawProg.activeGrade || defaultGrade;
  playerState.username = studentRecord.displayName;
  playerState.planName = studentRecord.planName;
  applyProfileIntoPlayerState(startGrade);
}

export function switchGradeCampaign(targetGrade) {
  const g = Number(targetGrade) === 9 ? 9 : 7;

  if (isTeacherMode) {
    saveState(); // Aktuelle Lehrer-Sandbox sichern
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
    prog.rubies = 500;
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
  snapshotCurrentPlayerStateIntoProfile();
  const currentProf = activeProfilesMap[activeGrade];

  if (isTeacherMode) {
    localStorage.setItem(TEACHER_SANDBOX_KEY_PREFIX + activeGrade, JSON.stringify(currentProf));
    return;
  }

  if (activeStudentAccount) {
    // Abwärtskompatibel fürs Lehrer-Cockpit: Die Top-Level-Felder spiegeln immer die gerade aktive Klasse wider,
    // während `profiles` BEIDE Jahrgänge (7 & 9) dauerhaft getrennt speichert!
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
  playerState.rubies += 2000;
  [1, 2, 3, 4].forEach(wId => {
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

export function awardRubies(baseAmount, worldId = null) {
  const multiplier = worldId && hasAllMedals(worldId) ? 2 : 1;
  const finalAmount = baseAmount * multiplier;
  playerState.rubies += finalAmount;
  saveState();
  return { finalAmount, doubled: multiplier === 2 };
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