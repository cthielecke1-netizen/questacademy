// js/wardrobe.js
// Ankleidezimmer der Questakademie (inkl. V3.2 Meister-Truhen-Auren, Farb-Pinguinen & Titeln – komplett unsichtbar bis zur Abholung!)

import { POTION_CATALOG } from './catalog.js';
import {
  playerState,
  saveState,
  hasAcademyUnlock,
  getOwnedPetsList,
  getPotionCount,
  getPotionLimit
} from './state.js';
import { CutSprites, spriteImg } from './sprites.js';
import { isDungeonRunning } from './dungeon.js?v=351';
import {
  AURA_EFFECTS,
  TITLE_EFFECTS,
  FIFTH_PET_LUMINA,
  SPECIAL_PETS,
  computeCombinedHeroStats
} from './itemsV2.js';
import { drawPaperDollHero, drawHeroFootAura, drawProceduralLuminaPet } from './paperDoll.js';

export const OUTFIT_CATALOG = [
  {
    id: 'mage',
    name: 'Saphir-Tunika',
    subtitle: 'Grundgewand der Questakademie',
    reqWorldCleared: 0,
    reqText: 'Von Beginn an freigeschaltet',
    accent: 'from-blue-600/30 to-indigo-900/40 border-blue-400'
  },
  {
    id: 'knight',
    name: 'Smaragd-Waldgewand',
    subtitle: 'Gewebt im Hain der ersten Welt',
    reqWorldCleared: 1,
    reqText: 'Schließe Welt 1 (inkl. Dungeon-Boss) ab',
    accent: 'from-emerald-600/30 to-teal-900/40 border-emerald-400'
  },
  {
    id: 'astro',
    name: 'Kosmos-Chronomantel',
    subtitle: 'Bestickt mit Sternenlicht & Ätherfäden',
    reqWorldCleared: 2,
    reqText: 'Schließe Welt 2 (inkl. Dungeon-Boss) ab',
    accent: 'from-purple-600/30 to-fuchsia-900/40 border-purple-400'
  },
  {
    id: 'royal',
    name: 'Purpur-Meistermantel',
    subtitle: 'Festgewand der hohen Gelehrten',
    reqWorldCleared: 3,
    reqText: 'Schließe Welt 3 (inkl. Dungeon-Boss) ab',
    accent: 'from-rose-600/30 to-amber-900/40 border-rose-400'
  }
];

export const AURA_CATALOG = [
  { id: 'none',        name: 'Keine Aura',          icon: '⚪', color: null,      reqType: 'always',   reqVal: 0,               reqText: 'Standard' },
  { id: 'emerald',     name: 'Natur-Schimmer',      icon: '🌿', color: '#4ade80', reqType: 'stars',    reqVal: 15,              reqText: '15 ⭐ sammeln' },
  { id: 'arcane',      name: 'Astral-Kreis',        icon: '🔮', color: '#c084fc', reqType: 'medals',   reqVal: 8,               reqText: '8 🏆 Trophäen' },
  { id: 'flame',       name: 'Champion-Flamme',     icon: '🔥', color: '#fb923c', reqType: 'world',    reqVal: 4,               reqText: 'Boss Welt 4' },
  { id: 'gold',        name: 'Großmeister-Gold',    icon: '👑', color: '#facc15', reqType: 'stars',    reqVal: 60,              reqText: '60 ⭐ sammeln' },
  { id: 'prism',       name: 'Prisma-Regenbogen',   icon: '🌈', color: '#38bdf8', rainbow: true, reqType: 'academy', reqVal: 'aura_prism',    reqText: '🏛️ Akademie-Truhe' },
  { id: 'tesla',       name: 'Tesla-Blitzkreis',    icon: '⚡', color: '#22d3ee', reqType: 'academy',  reqVal: 'aura_tesla',    reqText: '🏛️ Akademie-Truhe' },
  { id: 'stardust',    name: 'Sternenstaub-Wirbel', icon: '✨', color: '#e879f9', reqType: 'academy',  reqVal: 'aura_stardust', reqText: '🏛️ Akademie-Truhe' },
  { id: 'singularity', name: 'Kodex-Singularität',  icon: '🌟', color: '#fde047', reqType: 'prestige', reqVal: 'paradox',       reqText: '100 % & Secret Boss' },
  // V3.2 Meister-Truhen-Auren (hiddenUntilOwned -> komplett unsichtbar vor Abholung!)
  { id: 'aura_origin_spark',   name: 'Ursprungs-Funken',          icon: '✨', color: '#fef08a', reqType: 'master_chest', reqVal: 'aura_origin_spark',   hiddenUntilOwned: true, reqText: '🏆 Meister-Truhe' },
  { id: 'aura_champion_glow',  name: 'Meister-Aura',              icon: '💫', color: '#fbbf24', reqType: 'master_chest', reqVal: 'aura_champion_glow',  hiddenUntilOwned: true, reqText: '🏆 Meister-Truhe' },
  { id: 'aura_chronicle_echo', name: 'Chroniken-Wirbel',          icon: '🌀', color: '#a855f7', reqType: 'master_chest', reqVal: 'aura_chronicle_echo', hiddenUntilOwned: true, reqText: '🏆 Meister-Truhe' },
  { id: 'aura_cosmic_nebula',  name: 'Kosmischer Gelehrten-Nebel',icon: '🌌', color: '#38bdf8', reqType: 'master_chest', reqVal: 'aura_cosmic_nebula',  hiddenUntilOwned: true, reqText: '🏆 Meister-Truhe' }
];

export const TITLE_CATALOG = [
  { id: 't_novice',   label: 'Akademie-Novize',            reqType: 'always',   reqVal: 0,            reqText: 'Start-Titel' },
  { id: 't_thermo',   label: 'Hüter der Wärme',            reqType: 'world',    reqVal: 1,            reqText: 'Welt 1 geschafft' },
  { id: 't_desert',   label: 'Strahlungs-Pionier',         reqType: 'world',    reqVal: 2,            reqText: 'Welt 2 geschafft' },
  { id: 't_force',    label: 'Bezwinger der Kräfte',       reqType: 'world',    reqVal: 3,            reqText: 'Welt 3 geschafft' },
  { id: 't_archim',   label: 'Erbe des Archimedes',        reqType: 'world',    reqVal: 4,            reqText: 'Welt 4 geschafft' },
  { id: 't_legend',   label: 'Großmeister der Natur',      reqType: 'stars',    reqVal: 80,           reqText: '80 ⭐ gesammelt' },
  { id: 't_prism',    label: 'Hüter des Prismas',          reqType: 'academy',  reqVal: 't_prism',    reqText: '🏛️ Akademie-Truhe' },
  { id: 't_polymath', label: 'Universal-Gelehrter',        reqType: 'academy',  reqVal: 't_polymath', reqText: '🏛️ Akademie-Truhe' },
  { id: 't_champion', label: 'Akademie-Champion',          reqType: 'academy',  reqVal: 't_champion', reqText: '🏛️ Akademie-Truhe' },
  { id: 't_paradox',  label: 'Meister über das Paradoxon', reqType: 'prestige', reqVal: 'paradox',    reqText: '100 % & Secret Boss' },
  // V3.2 Meister-Truhen-Titel (hiddenUntilOwned -> komplett unsichtbar vor Abholung!)
  { id: 't_origin_initiate', label: 'Ursprungs-Bezwinger',          reqType: 'master_chest', reqVal: 't_origin_initiate', hiddenUntilOwned: true, reqText: '🏆 Meister-Truhe' },
  { id: 't_champion_master', label: 'Meister-Absolvent',            reqType: 'master_chest', reqVal: 't_champion_master', hiddenUntilOwned: true, reqText: '🏆 Meister-Truhe' },
  { id: 't_chronicle_lord',  label: 'Bewahrer der Bände',           reqType: 'master_chest', reqVal: 't_chronicle_lord',  hiddenUntilOwned: true, reqText: '🏆 Meister-Truhe' },
  { id: 't_grand_archon',    label: 'Groß-Archon der Wissenschaft', reqType: 'master_chest', reqVal: 't_grand_archon',    hiddenUntilOwned: true, reqText: '🏆 Meister-Truhe' },
  { id: 't_ultimate_legend', label: '👑 Legende der 24 Jahrgänge',  reqType: 'master_chest', reqVal: 't_ultimate_legend', hiddenUntilOwned: true, reqText: '🏆 Alle 24 Klassen' }
];

export const PET_ABILITY_FALLBACKS = {
  pet_penguin:          { shortBonus: SPECIAL_PETS.pet_penguin.shortBonus,          effect: SPECIAL_PETS.pet_penguin.effect },
  pet_salamander:       { shortBonus: '+1 ❤️ Max-Herz',                             effect: 'Natur-Vitalität: Du startest jedes Level mit +1 Extra-Maximalherz!' },
  pet_phoenix:          { shortBonus: '1× 🛡️ Start-Schild',                         effect: 'Wasserschild: Du startest jedes Level automatisch mit 1× aktivem Schutz-Schild!' },
  pet_owl:              { shortBonus: '+1 💧 Max-Mana',                             effect: 'Kosmisches Wissen: Du startest jedes Level mit +1 Extra-Mana für Physik-Tipps!' },
  pet_griffin:          { shortBonus: '+15s Boss & +1 💎',                          effect: 'Uhrwerk-Tüftler: +15s Extra-Zeit bei allen Boss-/Wächter-Fragen & +1 Extra-Edelstein pro richtiger Antwort!' },
  pet_snake:            { shortBonus: SPECIAL_PETS.pet_snake.shortBonus,            effect: SPECIAL_PETS.pet_snake.effect },
  pet_frog:             { shortBonus: SPECIAL_PETS.pet_frog.shortBonus,             effect: SPECIAL_PETS.pet_frog.effect },
  pet_ferret:           { shortBonus: SPECIAL_PETS.pet_ferret.shortBonus,           effect: SPECIAL_PETS.pet_ferret.effect },
  pet_lumina:           { shortBonus: FIFTH_PET_LUMINA.shortBonus,                  effect: FIFTH_PET_LUMINA.effect },
  pet_lumenling:        { shortBonus: SPECIAL_PETS.pet_lumenling.shortBonus,        effect: SPECIAL_PETS.pet_lumenling.effect },
  pet_penguin_gold:     { shortBonus: SPECIAL_PETS.pet_penguin_gold.shortBonus,     effect: SPECIAL_PETS.pet_penguin_gold.effect },
  pet_penguin_ruby:     { shortBonus: SPECIAL_PETS.pet_penguin_ruby.shortBonus,     effect: SPECIAL_PETS.pet_penguin_ruby.effect },
  pet_penguin_sapphire: { shortBonus: SPECIAL_PETS.pet_penguin_sapphire.shortBonus, effect: SPECIAL_PETS.pet_penguin_sapphire.effect },
  pet_penguin_emerald:  { shortBonus: SPECIAL_PETS.pet_penguin_emerald.shortBonus,  effect: SPECIAL_PETS.pet_penguin_emerald.effect }
};

export function isWorldCompleted(worldId) {
  if (worldId <= 0) return true;
  const wData = playerState.worldsData?.[worldId];
  if (!wData) return false;
  if ((wData.medals || []).includes(`t${worldId}_boss`)) return true;

  const stars = wData.sublevelStars || wData.stars || {};
  if (Array.isArray(stars)) return (stars[4] || 0) > 0;
  return Object.entries(stars).some(([k, v]) => {
    const key = k.toLowerCase();
    return v > 0 && (key.includes('boss') || key.includes('b') || key.endsWith('5') || key === '4');
  });
}

export function getGlobalProgressStats() {
  let totalStars = 0;
  let totalMedals = 0;

  [1, 2, 3, 4].forEach(wid => {
    const wd = playerState.worldsData?.[wid];
    if (!wd) return;
    const st = wd.sublevelStars || wd.stars || {};
    const vals = Array.isArray(st) ? st : Object.values(st);
    vals.forEach(v => { totalStars += Number(v) || 0; });
    totalMedals += (wd.medals || []).length;
  });

  const unlockedPets = getOwnedPetsList().map(p => {
    const fb = PET_ABILITY_FALLBACKS[p.id] || {};
    return {
      ...p,
      shortBonus: p.shortBonus || fb.shortBonus || '',
      effect: fb.effect || p.effect || ''
    };
  });

  return { totalStars, totalMedals, unlockedPets };
}

function isUnlockMet(reqType, reqVal) {
  if (reqType === 'always') return true;
  if (reqType === 'master_chest') return (playerState.unlockedItems || []).includes(reqVal);
  if (reqType === 'academy') return hasAcademyUnlock(reqVal);
  if (reqType === 'world') return isWorldCompleted(reqVal);
  if (reqType === 'prestige') return Boolean(playerState.prestigeUnlocked || (playerState.secretBossDefeated && getGlobalProgressStats().totalStars >= 100));
  const stats = getGlobalProgressStats();
  if (reqType === 'stars') return stats.totalStars >= reqVal;
  if (reqType === 'medals') return stats.totalMedals >= reqVal;
  return false;
}

export function enforceValidOutfit() {
  const cur = OUTFIT_CATALOG.find(o => o.id === playerState.equippedOutfit);
  if (!cur || !isWorldCompleted(cur.reqWorldCleared)) {
    playerState.equippedOutfit = 'mage';
  }
  if (!playerState.equippedAura || !AURA_CATALOG.some(a => a.id === playerState.equippedAura && isUnlockMet(a.reqType, a.reqVal))) {
    playerState.equippedAura = 'none';
  }
  if (!playerState.equippedTitle || !TITLE_CATALOG.some(t => t.id === playerState.equippedTitle && isUnlockMet(t.reqType, t.reqVal))) {
    playerState.equippedTitle = 't_novice';
  }
  if (playerState.preferredPet === undefined) playerState.preferredPet = 'auto';
}

let previewAnimId = null;
let previewPose = 'idle';
let previewFacing = 'right';
let previewTick = 0;

export function stopWardrobePreview() {
  if (previewAnimId) {
    cancelAnimationFrame(previewAnimId);
    previewAnimId = null;
  }
}

export function renderWardrobeScreen(onStateChange, { preserveScroll = false } = {}) {
  enforceValidOutfit();
  stopWardrobePreview();

  const screen = document.getElementById('screen-character');
  if (!screen) return;

  const prevWinX = preserveScroll ? window.scrollX : 0;
  const prevWinY = preserveScroll ? window.scrollY : 0;
  const scrolledAncestors = [];
  if (preserveScroll) {
    let el = screen;
    while (el && el !== document.documentElement) {
      if (el.scrollTop > 0) scrolledAncestors.push({ el, top: el.scrollTop });
      el = el.parentElement;
    }
  }

  let mount = document.getElementById('wardrobe-dynamic-mount');
  if (!mount) {
    const oldGrid = screen.querySelector('.grid');
    mount = document.createElement('div');
    mount.id = 'wardrobe-dynamic-mount';
    if (oldGrid) oldGrid.replaceWith(mount);
    else screen.appendChild(mount);
  }

  const stats = getGlobalProgressStats();
  const petLockedInRun = isDungeonRunning();
  const activeOutfit = OUTFIT_CATALOG.find(o => o.id === playerState.equippedOutfit) || OUTFIT_CATALOG[0];
  const activeTitleObj = TITLE_CATALOG.find(t => t.id === playerState.equippedTitle) || TITLE_CATALOG[0];

  let selectedPetObj = null;
  if (playerState.preferredPet === 'auto') {
    const curW = playerState.activeWorldId || 1;
    selectedPetObj = stats.unlockedPets.find(p => p.id === 'pet_lumina')
      || stats.unlockedPets.find(p => p.worldId === curW)
      || stats.unlockedPets.find(p => !p.hiddenUntilOwned)
      || null;
  } else if (playerState.preferredPet !== 'none') {
    selectedPetObj = stats.unlockedPets.find(p => p.id === playerState.preferredPet) || null;
  }

  const heroStats = { ...computeCombinedHeroStats(playerState) };
  const pid = selectedPetObj?.id || null;
  if (pid === 'pet_salamander') heroStats.maxHearts += 1;
  else if (pid === 'pet_phoenix') heroStats.startShield += 1;
  else if (pid === 'pet_owl') heroStats.maxMana += 1;
  else if (pid === 'pet_griffin') { heroStats.bossTimeSec += 15; heroStats.flatGemBonus += 1; }
  else if (pid === 'pet_lumina') { heroStats.maxHearts += 1; heroStats.maxMana += 1; heroStats.bossTimeSec += 10; }
  else if (playerState.preferredPet === 'auto' && pid && SPECIAL_PETS[pid]?.unlockSource === 'weekly') {
    Object.entries(SPECIAL_PETS[pid].stats || {}).forEach(([k, v]) => {
      heroStats[k] = (heroStats[k] || 0) + (Number(v) || 0);
    });
  }

  const activeBonusBadges = [
    heroStats.masterGemBonus ? `+${heroStats.masterGemBonus} 🔴 & +${heroStats.masterGemBonus} 💎 pro Rubin-Fund` : '',
    heroStats.maxHearts ? `+${heroStats.maxHearts} ❤️ Max-Herz` : '',
    heroStats.maxMana ? `+${heroStats.maxMana} 💧 Max-Mana` : '',
    heroStats.startShield ? `+${heroStats.startShield} 🛡️ Start-Schild` : '',
    heroStats.bossTimeSec ? `+${heroStats.bossTimeSec}s ⏱️ Boss-Zeit` : '',
    heroStats.speedPct ? `+${heroStats.speedPct}% 🥾 Tempo` : '',
    heroStats.flatGemBonus ? `+${heroStats.flatGemBonus} 💎 pro Antwort` : '',
    heroStats.streakGemBonus ? `+${heroStats.streakGemBonus} 💎 Serien-Bonus` : '',
    heroStats.clearGemPct ? `+${heroStats.clearGemPct}% 🏆 Abschluss-Beute` : '',
    heroStats.freeHintChancePct ? `${heroStats.freeHintChancePct}% 🔮 Gratis-Tipp` : '',
    heroStats.streakGuard ? `${heroStats.streakGuard}× 🛡️ Serien-Schutz` : ''
  ].filter(Boolean);

  const POTION_SPRITES = {
    potion_heal: 'icon_potion_heal',
    potion_mana: 'icon_potion_mana',
    potion_shield: 'icon_potion_shield',
    potion_hourglass: 'icon_hourglass',
    potion_scroll: 'icon_scroll'
  };
  const potionCapsHtml = POTION_CATALOG.map(p => {
    const cur = getPotionCount(p.id);
    const max = getPotionLimit(p.id);
    return `
      <div title="${p.name}: ${cur} / ${max} Tragetaschen-Plätze" class="px-2 py-1 rounded-lg bg-slate-950 border border-slate-800 flex items-center gap-1 text-[11px] font-bold">
        ${spriteImg(POTION_SPRITES[p.id], p.icon, 'w-4 h-4')}
        <span class="${cur > 0 ? 'text-amber-300' : 'text-slate-500'}">${cur}/${max}</span>
      </div>
    `;
  }).join('');

  // 1. HEMDEN / GRUNDGEWÄNDER
  const outfitsHtml = OUTFIT_CATALOG.map((o, idx) => {
    const unlocked = isWorldCompleted(o.reqWorldCleared);
    const equipped = playerState.equippedOutfit === o.id;
    const portraitKey = `portrait_${o.id}`;

    return `
      <button data-select-outfit="${o.id}" ${unlocked ? '' : 'disabled'}
        class="relative text-left p-3 rounded-2xl border-2 transition-all flex items-center gap-3 ${
          equipped
            ? `bg-gradient-to-br ${o.accent} !border-amber-400 ring-2 ring-amber-400/80 shadow`
            : unlocked
            ? 'bg-slate-900/85 hover:bg-slate-800/90 border-slate-700 cursor-pointer'
            : 'bg-slate-950/75 border-slate-800/80 opacity-65 cursor-not-allowed'
        }">
        <div class="w-12 h-12 rounded-xl bg-slate-950/90 border ${equipped ? 'border-amber-300' : 'border-slate-700'} flex items-center justify-center shrink-0 relative overflow-hidden">
          <div class="${unlocked ? '' : 'brightness-0 opacity-45'}">
            ${spriteImg(portraitKey, '🧙', 'w-11 h-11')}
          </div>
          ${!unlocked ? `<span class="absolute inset-0 flex items-center justify-center text-base">🔒</span>` : ''}
        </div>
        <div class="min-w-0 flex-1">
          <div class="flex items-center justify-between gap-2">
            <span class="font-extrabold text-xs sm:text-sm ${equipped ? 'text-amber-200' : (unlocked ? 'text-white' : 'text-slate-400')}">${idx + 1}. ${o.name}</span>
            ${equipped ? `<span class="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-amber-400 text-slate-950">✓</span>` : ''}
          </div>
          <div class="text-[11px] text-slate-300 mt-0.5">${unlocked ? o.subtitle : `🔒 ${o.reqText}`}</div>
        </div>
      </button>
    `;
  }).join('');

  // 2. AUREN (hiddenUntilOwned vor Abholung komplett unsichtbar!)
  const visibleAuras = AURA_CATALOG.filter(a => !a.hiddenUntilOwned || isUnlockMet(a.reqType, a.reqVal));
  const aurasHtml = visibleAuras.map(a => {
    const unlocked = isUnlockMet(a.reqType, a.reqVal);
    const equipped = playerState.equippedAura === a.id;
    const effDesc = AURA_EFFECTS[a.id]?.desc || '';
    return `
      <button data-select-aura="${a.id}" ${unlocked ? '' : 'disabled'}
        class="p-2.5 rounded-xl border text-left transition ${
          equipped
            ? 'bg-indigo-600/35 border-amber-400 text-amber-200 shadow cursor-pointer'
            : unlocked
            ? 'bg-slate-900/80 hover:bg-slate-800 border-slate-700 text-slate-200 cursor-pointer'
            : 'bg-slate-950/60 border-slate-800/70 text-slate-500 cursor-not-allowed'
        }">
        <div class="flex items-center justify-between gap-2 text-xs font-bold">
          <span class="truncate">${unlocked ? a.icon : '🔒'} ${a.name}</span>
          <span class="text-[10px] text-slate-400 shrink-0">${equipped ? (a.id !== 'none' ? '✓ Aktiv (Ablegen)' : '✓ Aktiv') : (unlocked ? '' : a.reqText)}</span>
        </div>
        <div class="text-[10px] mt-0.5 ${unlocked ? 'text-emerald-300/90' : 'text-slate-600'} truncate">${effDesc}</div>
      </button>
    `;
  }).join('');

  // 3. HAUSTIERE (Meister-Pinguine tauchen erst nach Abholung auf, Gesamtzähler verrät sie vorher nicht!)
  const lockClass = petLockedInRun ? 'opacity-55 cursor-not-allowed' : '';
  const lockAttr = petLockedInRun ? 'disabled' : '';
  const baseTotalPets = 10 + stats.unlockedPets.filter(p => p.hiddenUntilOwned).length;

  const petOptionsHtml = [
    `<button data-select-pet="auto" ${lockAttr} class="px-3 py-2 rounded-xl border text-xs font-bold transition ${lockClass} ${
      playerState.preferredPet === 'auto' ? 'bg-amber-500/25 border-amber-400 text-amber-200' : 'bg-slate-900/80 border-slate-700 text-slate-300 hover:bg-slate-800'
    }">🌍 Automatisch</button>`,
    `<button data-select-pet="none" ${lockAttr} class="px-3 py-2 rounded-xl border text-xs font-bold transition ${lockClass} ${
      playerState.preferredPet === 'none' ? 'bg-amber-500/25 border-amber-400 text-amber-200' : 'bg-slate-900/80 border-slate-700 text-slate-300 hover:bg-slate-800'
    }">🚫 Ohne Begleiter</button>`,
    ...stats.unlockedPets.map(pet => {
      const isPetActive = playerState.preferredPet === pet.id;
      return `
        <button data-select-pet="${pet.id}" ${lockAttr} class="px-3 py-2 rounded-xl border text-left text-xs font-bold flex items-center gap-2.5 transition ${lockClass} ${
          isPetActive ? 'bg-amber-500/25 border-amber-400 text-amber-200 shadow' : 'bg-slate-900/80 border-slate-700 text-slate-200 hover:bg-slate-800'
        }">
          ${CutSprites[pet.id] ? spriteImg(pet.id, pet.icon, 'w-8 h-8 shrink-0') : `<span class="text-2xl">${pet.icon}</span>`}
          <div>
            <div class="leading-tight">${pet.name} ${isPetActive ? '<span class="text-[10px] text-amber-300">(✓ Aktiv)</span>' : ''}</div>
            <div class="text-[10px] ${pet.isPrestige ? 'text-amber-300' : 'text-emerald-300'} font-semibold">${pet.shortBonus}</div>
          </div>
        </button>
      `;
    })
  ].join('');

  // 4. EHREN-TITEL (hiddenUntilOwned vor Abholung komplett unsichtbar!)
  const visibleTitles = TITLE_CATALOG.filter(t => !t.hiddenUntilOwned || isUnlockMet(t.reqType, t.reqVal));
  const titlesHtml = visibleTitles.map(t => {
    const unlocked = isUnlockMet(t.reqType, t.reqVal);
    const selected = playerState.equippedTitle === t.id;
    const eff = TITLE_EFFECTS[t.id]?.desc || '';
    return `
      <button data-select-title="${t.id}" ${unlocked ? '' : 'disabled'}
        title="${eff}"
        class="px-2.5 py-1.5 rounded-xl border text-left transition ${
          selected
            ? 'bg-amber-500 text-slate-950 border-amber-300 cursor-pointer'
            : unlocked
            ? 'bg-slate-900/80 hover:bg-slate-800 border-slate-700 text-slate-200 cursor-pointer'
            : 'bg-slate-950/50 border-slate-800 text-slate-600 cursor-not-allowed'
        }">
        <div class="flex items-center justify-between gap-2 text-xs font-extrabold">
          <span class="truncate">${unlocked ? `🎖️ ${t.label}` : `🔒 ${t.label} (${t.reqText})`}</span>
          ${selected && t.id !== 't_novice' ? `<span class="text-[10px] shrink-0">Ablegen ✕</span>` : ''}
        </div>
        <div class="text-[10px] ${selected ? 'text-slate-900 font-semibold' : (unlocked ? 'text-emerald-300/90' : 'text-slate-600')}">${eff}</div>
      </button>
    `;
  }).join('');

  mount.innerHTML = `
    <div class="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div class="lg:col-span-5 bg-slate-900/85 backdrop-blur-md border border-slate-700/90 rounded-3xl p-5 text-center shadow-2xl space-y-3.5">
        <div class="relative mx-auto w-56 h-56 rounded-2xl bg-gradient-to-b from-indigo-950/90 via-slate-900 to-slate-950 border-2 border-indigo-500/40 shadow-inner flex items-center justify-center overflow-hidden">
          <canvas id="wardrobePreviewCanvas" width="176" height="176" class="w-44 h-44" style="image-rendering:pixelated;"></canvas>
          <button id="btn-flip-preview" title="Blickrichtung drehen" class="absolute top-2.5 right-2.5 bg-slate-800/90 hover:bg-slate-700 border border-slate-600 text-xs px-2 py-1 rounded-lg">
            ↔️
          </button>
        </div>

        <div class="flex justify-center gap-2">
          <button data-pose="idle" class="pose-btn px-3 py-1.5 rounded-xl text-xs font-extrabold border ${previewPose === 'idle' ? 'bg-indigo-600 border-indigo-400 text-white' : 'bg-slate-800 border-slate-700 text-slate-300'}">🧍 Stand</button>
          <button data-pose="run" class="pose-btn px-3 py-1.5 rounded-xl text-xs font-extrabold border ${previewPose === 'run' ? 'bg-indigo-600 border-indigo-400 text-white' : 'bg-slate-800 border-slate-700 text-slate-300'}">🏃 Lauf</button>
          <button data-pose="attack" class="pose-btn px-3 py-1.5 rounded-xl text-xs font-extrabold border ${previewPose === 'attack' ? 'bg-indigo-600 border-indigo-400 text-white' : 'bg-slate-800 border-slate-700 text-slate-300'}">⚔️ Angriff</button>
        </div>

        <div class="space-y-2.5">
          <div>
            <div class="text-xl font-extrabold text-white">${playerState.username || 'Questen'}</div>
            <div class="mt-1 inline-block px-3 py-0.5 rounded-full bg-amber-500/20 border border-amber-400/50 text-amber-300 text-xs font-extrabold">
              🎖️ ${activeTitleObj.label}
            </div>
          </div>

          <div class="bg-slate-950/80 border border-slate-800 rounded-2xl p-2.5 space-y-2">
            <div class="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
              ⚡ Aktive Gesamt-Boni (Ausrüstung • Aura • Titel • Pet)
            </div>
            <div class="flex flex-wrap justify-center gap-1">
              ${activeBonusBadges.length
                ? activeBonusBadges.map(b => `<span class="text-[10px] font-bold px-2 py-0.5 rounded-md bg-emerald-950/80 border border-emerald-500/40 text-emerald-300">${b}</span>`).join('')
                : `<span class="text-[10px] text-slate-400">Basis-Werte aktiv</span>`}
            </div>
            <div class="pt-1 border-t border-slate-800/80 flex flex-wrap justify-center gap-1" title="Aktuelle Trank-Tragekapazität im Gürtel">
              ${potionCapsHtml}
            </div>
          </div>

          <div class="text-[11px] text-slate-400">
            Gewand: <b class="text-slate-200">${activeOutfit.name}</b>${selectedPetObj ? ` • Begleiter: <b class="text-emerald-300">${selectedPetObj.name}</b>` : ''}
          </div>
        </div>
      </div>

      <div class="lg:col-span-7 space-y-5">
        <div class="bg-slate-900/85 backdrop-blur-md border border-slate-700/90 rounded-3xl p-5 shadow-xl">
          <h3 class="font-extrabold text-xs uppercase tracking-wider text-amber-300 mb-3">👕 Hemden & Grundgewänder (Sichtbar unter deiner Rüstung)</h3>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">${outfitsHtml}</div>
        </div>

        <div class="bg-slate-900/85 backdrop-blur-md border border-slate-700/90 rounded-3xl p-5 shadow-xl space-y-4">
          <div>
            <h3 class="font-extrabold text-xs uppercase tracking-wider text-indigo-300 mb-2">✨ Magische Fuß-Auren & Effekte</h3>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">${aurasHtml}</div>
          </div>

          <div class="pt-3 border-t border-slate-800">
            <div class="flex items-center justify-between gap-2 mb-2">
              <h3 class="font-extrabold text-xs uppercase tracking-wider text-emerald-300">🐾 Deine Begleiter (${stats.unlockedPets.length} / ${baseTotalPets} entdeckt)</h3>
              <span class="text-[10px] text-slate-400">${petLockedInRun ? '🔒 Im laufenden Level gesperrt' : 'Erneut antippen = Ablegen'}</span>
            </div>
            <div class="flex flex-wrap gap-2">${petOptionsHtml}</div>
          </div>

          <div class="pt-3 border-t border-slate-800">
            <h3 class="font-extrabold text-xs uppercase tracking-wider text-amber-300 mb-2">🎖️ Ehren-Titel & Effekte</h3>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">${titlesHtml}</div>
          </div>
        </div>
      </div>
    </div>
  `;

  const applyChangeAndRefresh = () => {
    saveState();
    renderWardrobeScreen(onStateChange, { preserveScroll: true });
    try { onStateChange?.(); } catch {}
  };

  mount.querySelectorAll('[data-select-outfit]').forEach(btn => {
    btn.onclick = () => {
      const oid = btn.dataset.selectOutfit;
      const def = OUTFIT_CATALOG.find(o => o.id === oid);
      if (!def || !isWorldCompleted(def.reqWorldCleared)) return;
      playerState.equippedOutfit = oid;
      applyChangeAndRefresh();
    };
  });

  mount.querySelectorAll('[data-select-aura]').forEach(btn => {
    btn.onclick = () => {
      const aid = btn.dataset.selectAura;
      const def = AURA_CATALOG.find(a => a.id === aid);
      if (!def || !isUnlockMet(def.reqType, def.reqVal)) return;
      // Erneuter Klick auf aktive Aura legt sie wieder ab ('none')
      playerState.equippedAura = (playerState.equippedAura === aid && aid !== 'none') ? 'none' : aid;
      applyChangeAndRefresh();
    };
  });

  mount.querySelectorAll('[data-select-pet]').forEach(btn => {
    btn.onclick = () => {
      if (isDungeonRunning()) return;
      const pidSel = btn.dataset.selectPet;
      // Erneuter Klick auf ein konkretes aktives Tier legt es wieder ab ('none')
      if (pidSel !== 'auto' && pidSel !== 'none' && playerState.preferredPet === pidSel) {
        playerState.preferredPet = 'none';
      } else {
        playerState.preferredPet = pidSel;
      }
      applyChangeAndRefresh();
    };
  });

  mount.querySelectorAll('[data-select-title]').forEach(btn => {
    btn.onclick = () => {
      const tid = btn.dataset.selectTitle;
      const def = TITLE_CATALOG.find(t => t.id === tid);
      if (!def || !isUnlockMet(def.reqType, def.reqVal)) return;
      // Erneuter Klick auf aktiven Titel setzt auf 't_novice' zurück
      playerState.equippedTitle = (playerState.equippedTitle === tid && tid !== 't_novice') ? 't_novice' : tid;
      applyChangeAndRefresh();
    };
  });

  mount.querySelectorAll('.pose-btn').forEach(btn => {
    btn.onclick = () => {
      previewPose = btn.dataset.pose;
      renderWardrobeScreen(onStateChange, { preserveScroll: true });
    };
  });

  const flipBtn = document.getElementById('btn-flip-preview');
  if (flipBtn) flipBtn.onclick = () => { previewFacing = previewFacing === 'right' ? 'left' : 'right'; };

  startWardrobePreviewLoop(selectedPetObj?.id || null);

  if (preserveScroll) {
    scrolledAncestors.forEach(({ el, top }) => { el.scrollTop = top; });
    if (prevWinY > 0 || prevWinX > 0) {
      window.scrollTo(prevWinX, prevWinY);
    }
  }
}

function startWardrobePreviewLoop(previewPetId) {
  const canvas = document.getElementById('wardrobePreviewCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  function frame() {
    if (!document.getElementById('wardrobePreviewCanvas')) {
      previewAnimId = null;
      return;
    }
    previewTick++;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.imageSmoothingEnabled = false;

    const cx = 96, cy = 118;

    ctx.fillStyle = 'rgba(30, 41, 59, 0.9)';
    ctx.beginPath();
    ctx.ellipse(88, cy + 16, 62, 16, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.45)';
    ctx.lineWidth = 2;
    ctx.stroke();

    drawHeroFootAura(ctx, cx, cy + 12, playerState.equippedAura, previewTick, 26, 9);

    if (previewPetId) {
      const px = 46;
      ctx.fillStyle = 'rgba(0,0,0,0.3)';
      ctx.beginPath();
      ctx.ellipse(px, cy + 13, 12, 4, 0, 0, Math.PI * 2);
      ctx.fill();

      const pSet = previewPose === 'attack'
        ? CutSprites[`${previewPetId}_special`]
        : previewPose === 'run'
        ? CutSprites[`${previewPetId}_walk`]
        : CutSprites[`${previewPetId}_idle`];
      const pFrames = pSet || CutSprites[`${previewPetId}_frames`];

      if (pFrames && pFrames.length) {
        const pSpeed = previewPose === 'run' ? 0.24 : (previewPose === 'attack' ? 0.22 : 0.13);
        const pIdx = Math.floor(previewTick * pSpeed) % pFrames.length;
        const bob = (previewPetId === 'pet_owl' || previewPetId === 'pet_lumina')
          ? Math.sin(previewTick * 0.12) * 2.5 - 3
          : 0;
        ctx.save();
        ctx.translate(px, cy + 13 + bob);
        if (previewFacing === 'left') ctx.scale(-1, 1);
        ctx.drawImage(pFrames[pIdx], -24, -46, 48, 48);
        ctx.restore();
      } else if (previewPetId === 'pet_lumina') {
        drawProceduralLuminaPet(ctx, px, cy + 12, previewTick, 1.35);
      }
    }

    ctx.fillStyle = 'rgba(0,0,0,0.35)';
    ctx.beginPath();
    ctx.ellipse(cx, cy + 12, 18, 6, 0, 0, Math.PI * 2);
    ctx.fill();

    const speed = previewPose === 'attack' ? 0.22 : (previewPose === 'run' ? 0.24 : 0.12);
    ctx.save();
    ctx.translate(cx, cy);
    if (previewFacing === 'left') ctx.scale(-1, 1);
    drawPaperDollHero(ctx, {
      outfitId: playerState.equippedOutfit || 'mage',
      pose: previewPose,
      animPos: previewTick * speed,
      dx: -48,
      dy: -84,
      w: 96,
      h: 96,
      equippedGear: playerState.equippedGear,
      isAttacking: previewPose === 'attack',
      tick: previewTick
    });
    ctx.restore();

    previewAnimId = requestAnimationFrame(frame);
  }

  frame();
}