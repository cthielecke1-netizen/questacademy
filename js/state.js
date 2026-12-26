// js/state.js
// Zentrales State-Management für QuestAcademy v3.2:
// - 24 getrennte Klassen-Spielstände (ma_1..ma_12, phy_1..phy_12)
// - Globale Meister-Truhen-Schätze (claimedMasterRewards & unlockedItems) über alle 24 Klassen hinweg
// - Aktiver +Rubin/+Diamant-Bonus (masterGemBonus) zählt exakt für aktuell angelegte Meister-Objekte

import { WORLD_CONTENT, POTION_CATALOG, getWorldTrophies, setActiveCatalogCampaign } from './catalog.js';
import { CAMPAIGNS_V3, getCampaignMeta } from './curriculumV3.js';
import { createInitialProgress, saveStudentProgress } from './db.js';
import {
  GEAR_CATALOG,
  FIFTH_PET_LUMINA,
  SPECIAL_PETS,
  computeCombinedHeroStats,
  getMaxPotionCapacity
} from './itemsV2.js';

const TEACHER_SANDBOX_KEY_PREFIX = 'qa_teacher_sandbox_v3_';
const LEGACY_TEACHER_SANDBOX_PREFIX = 'qa_teacher_sandbox_grade_';
const TEACHER_MASTER_KEY = 'qa_teacher_master_v32';

export const OUTFITS = [
  { id: 'mage', name: 'Saphir-Tunika', icon: '🧙‍♂️', tunicMain: '#2563eb', tunicDark: '#172554' },
  { id: 'knight', name: 'Smaragd-Rüstung', icon: '🥷', tunicMain: '#16a34a', tunicDark: '#14532d' },
  { id: 'astro', name: 'Kosmos-Anzug', icon: '🧑‍🚀', tunicMain: '#9333ea', tunicDark: '#581c87' },
  { id: 'royal', name: 'Purpur-Königsmantel', icon: '🤴', tunicMain: '#e11d48', tunicDark: '#881337' }
];

export const CAMPAIGNS_META = CAMPAIGNS_V3;

export const WORLDS_BY_GRADE = {};
for (let g = 1; g <= 12; g++) {
  WORLDS_BY_GRADE[g] = CAMPAIGNS_V3[`phy_${g}`].worlds;
}

export const WORLDS = [...CAMPAIGNS_V3.phy_7.worlds];

export let activeGrade = 7;
export let activeSubject = 'physik';
export let activeCampaignKey = 'phy_7';
export let activeStudentAccount = null;
export let isTeacherMode = false;

let activeProfilesMap = {
  phy_7: createInitialProgress(7)
};

// Account-weite Freischaltungen (über alle 24 Klassen hinweg gültig!)
let activeGlobalMetaUnlocks = [];
let activeClaimedMasterRewards = [];
let activeGlobalUnlockedItems = [];

export let playerState = {
  username: 'Gast',
  planName: '',
  grade: 7,
  subject: 'physik',
  campaignKey: 'phy_7',
  globalMetaUnlocks: [],
  claimedMasterRewards: [],
  unlockedItems: [],
  campaigns: {},
  ...createInitialProgress(7)
};

export function resolveCampaignKey(gradeOrKey) {
  if (typeof gradeOrKey === 'string' && CAMPAIGNS_V3[gradeOrKey]) {
    return gradeOrKey;
  }
  const num = Number(gradeOrKey);
  if (!isNaN(num) && num >= 1 && num <= 12) {
    const prefix = activeSubject === 'mathe' ? 'ma' : 'phy';
    const candidate = `${prefix}_${num}`;
    if (CAMPAIGNS_V3[candidate]) return candidate;
    return `phy_${num}`;
  }
  return activeCampaignKey || 'phy_7';
}

function syncWorldsAndCatalogToCampaign(campaignKey) {
  const cMeta = getCampaignMeta(campaignKey);
  activeCampaignKey = cMeta.key;
  activeGrade = cMeta.grade;
  activeSubject = cMeta.subject;
  setActiveCatalogCampaign(cMeta.key);
  WORLDS.length = 0;
  cMeta.worlds.forEach(w => WORLDS.push(w));
}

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

  // 2. Schema-V3-Migration + Einbezug global abgeholter Meister-Items
  const ownedGearSet = new Set([
    'wpn_training',
    'arm_novice',
    'bts_leather',
    ...(Array.isArray(raw.ownedGear) ? raw.ownedGear : []),
    ...(Array.isArray(activeGlobalUnlockedItems) ? activeGlobalUnlockedItems.filter(id => Boolean(GEAR_CATALOG[id])) : [])
  ]);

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
    const legacyArmorMap = { 1: 'arm_w1_bark', 2: 'arm_w2_ember', 3: 'arm_w3_astral', 4: 'arm_w4_brass' };
    const legacyRingMap  = { 1: 'trk_w1_seed', 2: 'trk_w2_emberring', 3: 'trk_w3_sapphire', 4: 'trk_w4_pocketwatch' };

    let totalExistingStars = 0;
    [1, 2, 3, 4].forEach(w => {
      const wd = worldsData[w];
      const wStars = Object.values(wd.stars || {}).reduce((a, b) => a + (Number(b) || 0), 0);
      totalExistingStars += wStars;

      if ((wd.stars?.[`${w}-B`] || 0) > 0 || (wd.medals || []).includes(`t${w}_boss`)) {
        sacredBooks[w] = true;
      }

      if (Array.isArray(wd.weapons) && wd.weapons.length > 0) {
        const wCatalogEq = WORLD_CONTENT[w]?.equipment || [];
        wd.weapons.forEach(eqId => {
          const foundDef = wCatalogEq.find(e => e.id === eqId);
          if (foundDef?.isHeartBonus) ownedGearSet.add(legacyArmorMap[w]);
          else ownedGearSet.add(legacyRingMap[w]);
        });
      }

      POTION_CATALOG.forEach(p => {
        const countInW = Number(wd.potions?.[p.id] || 0);
        if (countInW > 0) {
          centralPotions[p.id] = Math.max(centralPotions[p.id] || 0, countInW);
        }
      });
    });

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

function detectDefaultCampaignFromPlanName(planName = '') {
  const str = String(planName);
  const isMathHint = /\b(ma|mathe)\b/i.test(str);
  const prefix = isMathHint ? 'ma' : 'phy';

  const m2 = /-(1[0-2])(?:\D|$)/.exec(str);
  if (m2) return `${prefix}_${Number(m2[1])}`;

  const m1 = /-([1-9])/.exec(str);
  if (m1) return `${prefix}_${Number(m1[1])}`;

  return 'phy_7';
}

function applyProfileIntoPlayerState(campaignKey) {
  const cKey = resolveCampaignKey(campaignKey);
  const cMeta = getCampaignMeta(cKey);
  syncWorldsAndCatalogToCampaign(cKey);

  if (!activeProfilesMap[cKey]) {
    activeProfilesMap[cKey] = buildCleanSingleProfile(createInitialProgress(cMeta.grade));
  }
  const prof = activeProfilesMap[cKey];

  playerState.unlockedSpecialPets = prof.unlockedSpecialPets || [];
  playerState.grade = cMeta.grade;
  playerState.subject = cMeta.subject;
  playerState.campaignKey = cMeta.key;
  playerState.globalMetaUnlocks = [...activeGlobalMetaUnlocks];
  playerState.claimedMasterRewards = [...activeClaimedMasterRewards];
  playerState.unlockedItems = [...activeGlobalUnlockedItems];
  playerState.campaigns = activeProfilesMap;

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
  const cKey = activeCampaignKey || 'phy_7';
  const activeW = playerState.activeWorldId || 1;
  mirrorCentralPotionsToWorlds(playerState.potions, playerState.worldsData);

  activeProfilesMap[cKey] = {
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

// === V3.2: KLASSENÜBERGREIFENDE ERFOLGS-FREISCHALTUNGEN ===
export function hasGlobalMetaUnlock(metaId) {
  return activeGlobalMetaUnlocks.includes(metaId);
}

export function grantGlobalMetaUnlock(metaId) {
  if (!metaId || activeGlobalMetaUnlocks.includes(metaId)) return false;
  activeGlobalMetaUnlocks.push(metaId);
  playerState.globalMetaUnlocks = [...activeGlobalMetaUnlocks];
  saveState();
  return true;
}

export function getMasterChestPassiveBonus() {
  const stats = computeCombinedHeroStats(playerState);
  const activeBonus = Math.max(0, Number(stats.masterGemBonus || 0));
  return { rubies: activeBonus, diamonds: activeBonus };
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
  const passive = baseAmount > 0 ? getMasterChestPassiveBonus() : { rubies: 0, diamonds: 0 };
  const finalAmount = baseAmount * multiplier + passive.rubies;

  addWorldGems(wId, finalAmount);
  if (passive.diamonds > 0) {
    awardDiamonds(passive.diamonds);
  }
  return {
    finalAmount,
    doubled: multiplier === 2,
    masterBonusGems: passive.rubies,
    masterBonusDiamonds: passive.diamonds
  };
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

// === V2/V3.2: 4-SLOT-AUSRÜSTUNG (INKL. GEHEIMER MEISTER-ITEMS & ABLEGEN) ===
export function getActiveHeroStats() {
  return computeCombinedHeroStats(playerState);
}

export function hasGear(gearId) {
  return (playerState.ownedGear || []).includes(gearId)
    || (playerState.unlockedItems || []).includes(gearId);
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

export function unequipGearSlot(slot) {
  if (!playerState.equippedGear) return false;
  const fallback = slot === 'weapon' ? 'wpn_training'
    : slot === 'armor' ? 'arm_novice'
    : slot === 'boots' ? 'bts_leather'
    : null;
  playerState.equippedGear[slot] = fallback;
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
  playerState.fifthPetUnlocked = true;
  grantGlobalMetaUnlock(`questlord_cleared_${activeCampaignKey}`);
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
  grantGlobalMetaUnlock(`paradox_cleared_${activeCampaignKey}`);
  if (getTotalStarsEarned() >= 100) {
    playerState.prestigeUnlocked = true;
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
  // V3.2 Meister-Truhen-Pinguine (tauchen erst auf, sobald sie abgeholt wurden!)
  const masterItems = new Set(playerState.unlockedItems || []);
  ['pet_penguin_gold', 'pet_penguin_ruby', 'pet_penguin_sapphire', 'pet_penguin_emerald'].forEach(pid => {
    if (masterItems.has(pid) && SPECIAL_PETS[pid]) {
      list.push({ worldId: 9, ...SPECIAL_PETS[pid] });
    }
  });
  if (playerState.fifthPetUnlocked) {
    list.push({ worldId: 5, ...FIFTH_PET_LUMINA });
  }
  if (playerState.secretBossDefeated || spec.has('pet_lumenling')) {
    list.push({ worldId: 6, ...SPECIAL_PETS.pet_lumenling });
  }
  return list;
}

// === ZENTRALER TRANK-GÜRTEL MIT KAPAZITÄTS-PRÜFUNG ===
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

// === TÄGLICHE TRUHE & 5-AUS-7-TAGEN-WOCHENSTREAK ===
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
  const usedSet = new Set(st.activeCycleKey.split('|'));
  playerState.dailyChest.claimedDates = (playerState.dailyChest.claimedDates || []).filter(d => !usedSet.has(d));
  saveState();
  return true;
}

// === PROFIL-, CLOUD- & FORTSCHRITTS-FUNKTIONEN FÜR ALLE 24 KAMPAGNEN ===
export function getProfileProgressSummary(gradeOrCampaignKey) {
  const cKey = resolveCampaignKey(gradeOrCampaignKey);
  let prof = activeProfilesMap[cKey];

  if (isTeacherMode) {
    try {
      const rawStr = localStorage.getItem(TEACHER_SANDBOX_KEY_PREFIX + cKey)
        || (cKey === 'phy_7' ? localStorage.getItem(LEGACY_TEACHER_SANDBOX_PREFIX + '7') : null)
        || (cKey === 'phy_9' ? localStorage.getItem(LEGACY_TEACHER_SANDBOX_PREFIX + '9') : null);
      if (rawStr) prof = buildCleanSingleProfile(JSON.parse(rawStr));
    } catch {}
  }

  if (!prof || !prof.worldsData) {
    return {
      started: false,
      stars: 0,
      pct: 0,
      diamonds: 0,
      books: 0,
      questlordDefeated: false,
      secretBossDefeated: false,
      gemsByWorld: { 1: 50, 2: 25, 3: 25, 4: 25 },
      totalGems: 125,
      rubies: 50
    };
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
    started: true,
    stars,
    pct: Math.round((stars / 100) * 100),
    diamonds: prof.diamonds ?? 0,
    books,
    questlordDefeated: Boolean(prof.questlordDefeated),
    secretBossDefeated: Boolean(prof.secretBossDefeated),
    gemsByWorld,
    totalGems,
    rubies: totalGems
  };
}

export function loadStudentIntoState(studentRecord) {
  isTeacherMode = false;
  activeStudentAccount = studentRecord;
  const rawProg = studentRecord.progress || createInitialProgress();
  const defaultCampaignKey = detectDefaultCampaignFromPlanName(studentRecord.planName);

  activeGlobalMetaUnlocks = Array.isArray(rawProg.globalMetaUnlocks)
    ? [...new Set(rawProg.globalMetaUnlocks)]
    : [];
  activeClaimedMasterRewards = Array.isArray(rawProg.claimedMasterRewards)
    ? [...new Set(rawProg.claimedMasterRewards)]
    : [];
  activeGlobalUnlockedItems = Array.isArray(rawProg.unlockedItems)
    ? [...new Set(rawProg.unlockedItems)]
    : [];

  activeProfilesMap = {};

  if (rawProg.campaigns && typeof rawProg.campaigns === 'object') {
    Object.entries(rawProg.campaigns).forEach(([k, val]) => {
      if (CAMPAIGNS_V3[k] && val) {
        activeProfilesMap[k] = buildCleanSingleProfile(val);
      }
    });
  }

  if (!activeProfilesMap.phy_7 && rawProg.profiles?.[7]) {
    activeProfilesMap.phy_7 = buildCleanSingleProfile(rawProg.profiles[7]);
  }
  if (!activeProfilesMap.phy_9 && rawProg.profiles?.[9]) {
    activeProfilesMap.phy_9 = buildCleanSingleProfile(rawProg.profiles[9]);
  }
  if (Object.keys(activeProfilesMap).length === 0) {
    activeProfilesMap[defaultCampaignKey] = buildCleanSingleProfile(rawProg);
  }

  const startKey = (rawProg.activeCampaignKey && CAMPAIGNS_V3[rawProg.activeCampaignKey])
    ? rawProg.activeCampaignKey
    : (rawProg.activeGrade ? `phy_${Number(rawProg.activeGrade) === 9 ? 9 : 7}` : defaultCampaignKey);

  playerState.username = studentRecord.displayName;
  playerState.planName = studentRecord.planName;
  applyProfileIntoPlayerState(startKey);
  saveState();
}

export function switchCampaign(targetKeyOrGrade) {
  const cKey = resolveCampaignKey(targetKeyOrGrade);
  if (isTeacherMode) {
    saveState();
    enterTeacherSandbox(cKey);
    return;
  }
  snapshotCurrentPlayerStateIntoProfile();
  applyProfileIntoPlayerState(cKey);
  saveState();
}

export function switchGradeCampaign(targetKeyOrGrade) {
  switchCampaign(targetKeyOrGrade);
}

export function enterTeacherSandbox(gradeOrKey = activeCampaignKey || 'phy_7') {
  isTeacherMode = true;
  activeStudentAccount = null;
  const cKey = resolveCampaignKey(gradeOrKey);
  const cMeta = getCampaignMeta(cKey);

  // Globale Meister-Truhen-Schätze im Lehrer-Modus klassenübergreifend auslesen
  try {
    const masterRaw = localStorage.getItem(TEACHER_MASTER_KEY);
    if (masterRaw) {
      const parsed = JSON.parse(masterRaw);
      activeClaimedMasterRewards = Array.isArray(parsed.claimed) ? [...new Set(parsed.claimed)] : [];
      activeGlobalUnlockedItems = Array.isArray(parsed.items) ? [...new Set(parsed.items)] : [];
    }
  } catch {}

  // Alle schon gespeicherten Lehrer-Klassen in activeProfilesMap bereitstellen (für die Meister-Truhen-Übersicht!)
  Object.keys(CAMPAIGNS_V3).forEach(k => {
    if (!activeProfilesMap[k]) {
      try {
        const s = localStorage.getItem(TEACHER_SANDBOX_KEY_PREFIX + k);
        if (s) activeProfilesMap[k] = buildCleanSingleProfile(JSON.parse(s));
      } catch {}
    }
  });

  let saved = null;
  try {
    const rawStr = localStorage.getItem(TEACHER_SANDBOX_KEY_PREFIX + cKey)
      || (cKey === 'phy_7' ? localStorage.getItem(LEGACY_TEACHER_SANDBOX_PREFIX + '7') : null)
      || (cKey === 'phy_9' ? localStorage.getItem(LEGACY_TEACHER_SANDBOX_PREFIX + '9') : null);
    if (rawStr) saved = JSON.parse(rawStr);
  } catch {}

  const prog = buildCleanSingleProfile(saved);
  if (!saved) {
    [1, 2, 3, 4].forEach(w => { prog.worldsData[w].gems = 300; });
    prog.diamonds = 25;
    prog.equippedOutfit = 'royal';
    prog.tutorialDone = false;
    prog.introSeen = false;
  }

  activeProfilesMap[cKey] = prog;
  playerState.username = `👨‍🏫 Lehrer (${cMeta.shortSubject} ${cMeta.grade})`;
  playerState.planName = 'LEHRER-SANDBOX';
  applyProfileIntoPlayerState(cKey);
  saveState();
}

export function clearActiveStudent() {
  activeStudentAccount = null;
  isTeacherMode = false;
}

export function saveState() {
  if (Array.isArray(playerState.claimedMasterRewards)) {
    activeClaimedMasterRewards = [...new Set(playerState.claimedMasterRewards)];
  }
  if (Array.isArray(playerState.unlockedItems)) {
    activeGlobalUnlockedItems = [...new Set(playerState.unlockedItems)];
  }

  clampPotionsToCapacity();
  const activeW = playerState.activeWorldId || 1;
  if (playerState.worldsData?.[activeW]) {
    playerState.rubies = playerState.worldsData[activeW].gems ?? 0;
  }
  snapshotCurrentPlayerStateIntoProfile();
  const currentProf = activeProfilesMap[activeCampaignKey];

  if (isTeacherMode) {
    localStorage.setItem(TEACHER_SANDBOX_KEY_PREFIX + activeCampaignKey, JSON.stringify(currentProf));
    localStorage.setItem(TEACHER_MASTER_KEY, JSON.stringify({
      claimed: activeClaimedMasterRewards,
      items: activeGlobalUnlockedItems
    }));
    return;
  }

  if (activeStudentAccount) {
    const payload = {
      ...currentProf,
      originLibraryChosen: true,
      activeGrade,
      activeSubject,
      activeCampaignKey,
      globalMetaUnlocks: [...activeGlobalMetaUnlocks],
      claimedMasterRewards: [...activeClaimedMasterRewards],
      unlockedItems: [...activeGlobalUnlockedItems],
      profiles: {
        7: activeProfilesMap.phy_7 || createInitialProgress(7),
        9: activeProfilesMap.phy_9 || createInitialProgress(9)
      },
      campaigns: { ...activeProfilesMap }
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
  // Schaltet im Lehrer-100%-Cheat nur die reguläre Klassen-Ausrüstung frei (Meister-Truhen-Items bleiben ehrlich an der Meister-Truhe abholbar!)
  playerState.ownedGear = Object.values(GEAR_CATALOG)
    .filter(g => !g.hiddenUntilOwned)
    .map(g => g.id);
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
  localStorage.removeItem(TEACHER_SANDBOX_KEY_PREFIX + activeCampaignKey);
  if (activeCampaignKey === 'phy_7') localStorage.removeItem(LEGACY_TEACHER_SANDBOX_PREFIX + '7');
  if (activeCampaignKey === 'phy_9') localStorage.removeItem(LEGACY_TEACHER_SANDBOX_PREFIX + '9');
  delete activeProfilesMap[activeCampaignKey];
  enterTeacherSandbox(activeCampaignKey);
}

// NEU V3.2: Schaltet im Lehrer-Modus ALLE 24 Klassen auf 100 % UND alle 24+1 Meister-Truhen-Schätze sofort frei!
export function teacherUnlockAll24AndMasterRewards() {
  if (!isTeacherMode) return;

  const allMasterClaimKeys = [
    ...Object.keys(CAMPAIGNS_V3),
    'ultimate'
  ];
  const allMasterItemIds = [
    // Tier 1
    't_origin_initiate', 'bts_scholar_boots', 'wpn_origin_blade', 'arm_scholar_robe',
    'trk_origin_talisman', 'aura_origin_spark', 'pet_penguin_gold',
    // Tier 2
    't_champion_master', 'bts_champion_greaves', 'wpn_champion_staff', 'arm_champion_plate',
    'trk_champion_seal', 'aura_champion_glow', 'pet_penguin_ruby',
    // Tier 3
    't_chronicle_lord', 'bts_chronicle_treads', 'wpn_chronicle_saber', 'arm_chronicle_mantle',
    'trk_chronicle_brooch', 'aura_chronicle_echo', 'pet_penguin_sapphire',
    // Tier 4 + Ultimate
    't_grand_archon', 'aura_cosmic_nebula', 'pet_penguin_emerald', 't_ultimate_legend'
  ];

  activeClaimedMasterRewards = [...allMasterClaimKeys];
  activeGlobalUnlockedItems = [...allMasterItemIds];
  activeGlobalMetaUnlocks = [];

  const allGearIds = Object.keys(GEAR_CATALOG);
  const keepCurrentKey = activeCampaignKey || 'phy_7';

  Object.keys(CAMPAIGNS_V3).forEach((cKey) => {
    const cMeta = getCampaignMeta(cKey);
    syncWorldsAndCatalogToCampaign(cKey);

    const prof = buildCleanSingleProfile(createInitialProgress(cMeta.grade));
    prof.tutorialDone = true;
    prof.introSeen = true;
    prof.questlordDefeated = true;
    prof.fifthPetUnlocked = true;
    prof.secretBossDefeated = true;
    prof.prestigeUnlocked = true;
    prof.diamonds = 250;
    prof.sacredBooks = { 1: true, 2: true, 3: true, 4: true };
    prof.unlockedSpecialPets = ['pet_penguin', 'pet_snake', 'pet_frog', 'pet_ferret', 'pet_lumenling'];
    prof.academyUnlocks = ['aura_prism', 'aura_tesla', 'aura_stardust', 't_prism', 't_polymath', 't_champion'];
    prof.ownedGear = [...allGearIds];

    [1, 2, 3, 4].forEach((wId) => {
      const wd = prof.worldsData[wId];
      const content = WORLD_CONTENT[wId];
      wd.gems = 1500;
      wd.bossDiamondClaimed = true;
      if (content?.pet?.id) wd.pet = content.pet.id;
      if (Array.isArray(content?.equipment)) wd.weapons = content.equipment.map(eq => eq.id);
      wd.medals = getWorldTrophies(wId).map(t => t.id);

      const subList = cMeta.worlds.find(w => w.id === wId)?.sublevels || [];
      subList.forEach(sub => { wd.stars[sub.id] = 5; });
      Object.keys(wd.stars).forEach(subId => { wd.stars[subId] = 5; });
    });

    POTION_CATALOG.forEach(p => { prof.potions[p.id] = 2; });
    mirrorCentralPotionsToWorlds(prof.potions, prof.worldsData);

    activeProfilesMap[cKey] = prof;
    activeGlobalMetaUnlocks.push(`questlord_cleared_${cKey}`, `paradox_cleared_${cKey}`);
    localStorage.setItem(TEACHER_SANDBOX_KEY_PREFIX + cKey, JSON.stringify(prof));
  });

  localStorage.setItem(TEACHER_MASTER_KEY, JSON.stringify({
    claimed: activeClaimedMasterRewards,
    items: activeGlobalUnlockedItems
  }));

  applyProfileIntoPlayerState(keepCurrentKey);
  saveState();
}

// NEU V3.2: Löscht im Lehrer-Modus ALLE 24 Klassen-Spielstände UND alle Meister-Truhen-Schätze komplett auf Null!
export function teacherResetAll24AndMasterRewards() {
  if (!isTeacherMode) return;

  Object.keys(CAMPAIGNS_V3).forEach((cKey) => {
    localStorage.removeItem(TEACHER_SANDBOX_KEY_PREFIX + cKey);
  });
  localStorage.removeItem(LEGACY_TEACHER_SANDBOX_PREFIX + '7');
  localStorage.removeItem(LEGACY_TEACHER_SANDBOX_PREFIX + '9');
  localStorage.removeItem(TEACHER_MASTER_KEY);

  activeProfilesMap = {};
  activeGlobalMetaUnlocks = [];
  activeClaimedMasterRewards = [];
  activeGlobalUnlockedItems = [];
  playerState.claimedMasterRewards = [];
  playerState.unlockedItems = [];
  playerState.globalMetaUnlocks = [];

  enterTeacherSandbox(activeCampaignKey || 'phy_7');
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
  const cMeta = getCampaignMeta(activeCampaignKey);
  const suffix = ` (${cMeta.shortSubject} ${cMeta.grade})`;
  if (playerState.prestigeUnlocked) return `✨ Kodex-Hüter${suffix}`;
  if (total >= 100) return `👑 Großmeister${suffix}`;
  if (total >= 75) return `Rang 4 • Hüter${suffix}`;
  if (total >= 40) return `Rang 3 • Forscher${suffix}`;
  if (total >= 15) return `Rang 2 • Entdecker${suffix}`;
  return `Rang 1 • Neuling${suffix}`;
}