// js/wardrobe.js
// Interaktive Helden-Garderobe: Outfits per Level-Abschluss, Live-Animations-Bühne, Auren, Titel & Begleiter-Ausrüstung!

import { WORLD_CONTENT } from './catalog.js';
import { playerState, saveState, hasAcademyUnlock, getWorldGems, getDiamonds } from './state.js';
import { CutSprites, spriteImg, getWorldGemMeta } from './sprites.js';
import { isDungeonRunning } from './dungeon.js';

export const OUTFIT_CATALOG = [
  {
    id: 'mage',
    name: 'Saphir-Tunika',
    subtitle: 'Grundgewand der Physik-Akademie',
    reqWorldCleared: 0,
    reqText: 'Von Beginn an freigeschaltet',
    accent: 'from-blue-600/30 to-indigo-900/40 border-blue-400'
  },
  {
    id: 'knight',
    name: 'Smaragd-Waldrüstung',
    subtitle: 'Geschmiedet im Thermik-Wald',
    reqWorldCleared: 1,
    reqText: 'Schließe Level 1 (inkl. Boss) ab',
    accent: 'from-emerald-600/30 to-teal-900/40 border-emerald-400'
  },
  {
    id: 'astro',
    name: 'Kosmos-Chronomantel',
    subtitle: 'Gewebt aus Sternenlicht & Gravitation',
    reqWorldCleared: 2,
    reqText: 'Schließe Level 2 (inkl. Boss) ab',
    accent: 'from-purple-600/30 to-fuchsia-900/40 border-purple-400'
  },
  {
    id: 'royal',
    name: 'Purpur-Königsharnisch',
    subtitle: 'Ehrenrüstung der Meister-Gelehrten',
    reqWorldCleared: 3,
    reqText: 'Schließe Level 3 (inkl. Boss) ab',
    accent: 'from-rose-600/30 to-amber-900/40 border-rose-400'
  }
];

export const AURA_CATALOG = [
  { id: 'none',     name: 'Keine Aura',         icon: '⚪', color: null,      reqType: 'always',  reqVal: 0,               reqText: 'Standard' },
  { id: 'emerald',  name: 'Natur-Schimmer',     icon: '🌿', color: '#4ade80', reqType: 'stars',   reqVal: 15,              reqText: '15 ⭐ sammeln' },
  { id: 'arcane',   name: 'Astral-Kreis',       icon: '🔮', color: '#c084fc', reqType: 'medals',  reqVal: 8,               reqText: '8 🏆 Trophäen' },
  { id: 'flame',    name: 'Champion-Flamme',    icon: '🔥', color: '#fb923c', reqType: 'world',   reqVal: 4,               reqText: 'Boss Level 4' },
  { id: 'gold',     name: 'Großmeister-Gold',   icon: '👑', color: '#facc15', reqType: 'stars',   reqVal: 60,              reqText: '60 ⭐ sammeln' },
  { id: 'prism',    name: 'Prisma-Regenbogen',  icon: '🌈', color: '#38bdf8', rainbow: true, reqType: 'academy', reqVal: 'aura_prism',    reqText: '🏛️ Akademie-Truhe' },
  { id: 'tesla',    name: 'Tesla-Blitzkreis',   icon: '⚡', color: '#22d3ee', reqType: 'academy', reqVal: 'aura_tesla',    reqText: '🏛️ Akademie-Truhe' },
  { id: 'stardust', name: 'Sternenstaub-Wirbel',icon: '✨', color: '#e879f9', reqType: 'academy', reqVal: 'aura_stardust', reqText: '🏛️ Akademie-Truhe' }
];

export const TITLE_CATALOG = [
  { id: 't_novice',   label: 'Akademie-Novize',        reqType: 'always',  reqVal: 0,            reqText: 'Start-Titel' },
  { id: 't_thermo',   label: 'Hüter der Wärme',        reqType: 'world',   reqVal: 1,            reqText: 'Level 1 geschafft' },
  { id: 't_desert',   label: 'Strahlungs-Pionier',     reqType: 'world',   reqVal: 2,            reqText: 'Level 2 geschafft' },
  { id: 't_force',    label: 'Bezwinger der Kräfte',   reqType: 'world',   reqVal: 3,            reqText: 'Level 3 geschafft' },
  { id: 't_archim',   label: 'Erbe des Archimedes',    reqType: 'world',   reqVal: 4,            reqText: 'Level 4 geschafft' },
  { id: 't_legend',   label: 'Großmeister der Physik', reqType: 'stars',   reqVal: 80,           reqText: '80 ⭐ gesammelt' },
  { id: 't_prism',    label: 'Hüter des Prismas',      reqType: 'academy', reqVal: 't_prism',    reqText: '🏛️ Akademie-Truhe' },
  { id: 't_polymath', label: 'Universal-Gelehrter',    reqType: 'academy', reqVal: 't_polymath', reqText: '🏛️ Akademie-Truhe' },
  { id: 't_champion', label: 'Akademie-Champion',      reqType: 'academy', reqVal: 't_champion', reqText: '🏛️ Akademie-Truhe' }
];

export const PET_ABILITY_FALLBACKS = {
  pet_salamander: { shortBonus: '+1 ❤️ Max-Herz',       effect: 'Natur-Vitalität: Du startest jedes Level mit +1 Extra-Maximalherz!' },
  pet_phoenix:    { shortBonus: '1× 🛡️ Start-Schild',   effect: 'Wasserschild: Du startest jedes Level automatisch mit 1× aktivem Schutz-Schild!' },
  pet_owl:        { shortBonus: '+1 💧 Max-Mana',       effect: 'Kosmisches Wissen: Du startest jedes Level mit +1 Extra-Mana für Physik-Tipps!' },
  pet_griffin:    { shortBonus: '+15s Boss & +1 💎',    effect: 'Uhrwerk-Tüftler: +15s Extra-Zeit bei allen Boss-/Wächter-Fragen & +1 Extra-Rubin pro richtiger Antwort!' }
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
  const unlockedPets = [];

  [1, 2, 3, 4].forEach(wid => {
    const wd = playerState.worldsData?.[wid];
    if (!wd) return;
    const st = wd.sublevelStars || wd.stars || {};
    const vals = Array.isArray(st) ? st : Object.values(st);
    vals.forEach(v => { totalStars += Number(v) || 0; });
    totalMedals += (wd.medals || []).length;
    if (wd.pet && WORLD_CONTENT[wid]?.pet) {
      const p = WORLD_CONTENT[wid].pet;
      const fb = PET_ABILITY_FALLBACKS[p.id] || {};
      unlockedPets.push({
        worldId: wid,
        ...p,
        shortBonus: p.shortBonus || fb.shortBonus || '',
        effect: fb.effect || p.effect
      });
    }
  });

  return { totalStars, totalMedals, unlockedPets };
}

function isUnlockMet(reqType, reqVal) {
  if (reqType === 'always') return true;
  if (reqType === 'academy') return hasAcademyUnlock(reqVal);
  if (reqType === 'world') return isWorldCompleted(reqVal);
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
  if (!playerState.equippedAura) playerState.equippedAura = 'none';
  if (!playerState.equippedTitle) playerState.equippedTitle = 't_novice';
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

export function renderWardrobeScreen(onStateChange) {
  enforceValidOutfit();
  stopWardrobePreview();

  const screen = document.getElementById('screen-character');
  if (!screen) return;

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

  // Aktuell aktives Pet für die Effekt-Erklärung bestimmen
  let selectedPetObj = null;
  if (playerState.preferredPet === 'auto') {
    const curW = playerState.activeWorldId || 1;
    selectedPetObj = stats.unlockedPets.find(p => p.worldId === curW) || stats.unlockedPets[0] || null;
  } else if (playerState.preferredPet !== 'none') {
    selectedPetObj = stats.unlockedPets.find(p => p.id === playerState.preferredPet) || null;
  }

  // 1. OUTFIT-KARTEN
  const outfitsHtml = OUTFIT_CATALOG.map((o, idx) => {
    const unlocked = isWorldCompleted(o.reqWorldCleared);
    const equipped = playerState.equippedOutfit === o.id;
    const portraitKey = `portrait_${o.id}`;

    return `
      <button data-select-outfit="${o.id}" ${unlocked ? '' : 'disabled'}
        class="relative text-left p-3.5 rounded-2xl border-2 transition-all flex items-center gap-3.5 ${
          equipped
            ? `bg-gradient-to-br ${o.accent} !border-amber-400 ring-2 ring-amber-400/80 shadow-[0_0_16px_rgba(251,191,36,0.3)] scale-[1.01]`
            : unlocked
            ? 'bg-slate-900/85 hover:bg-slate-800/90 border-slate-700 hover:border-slate-500 cursor-pointer'
            : 'bg-slate-950/75 border-slate-800/80 opacity-70 cursor-not-allowed'
        }">
        <div class="w-14 h-14 rounded-xl bg-slate-950/90 border ${equipped ? 'border-amber-300' : 'border-slate-700'} flex items-center justify-center shrink-0 relative overflow-hidden">
          <div class="${unlocked ? '' : 'brightness-0 opacity-45'}">
            ${spriteImg(portraitKey, '🧙', 'w-12 h-12')}
          </div>
          ${!unlocked ? `<span class="absolute inset-0 flex items-center justify-center text-lg">🔒</span>` : ''}
        </div>

        <div class="min-w-0 flex-1">
          <div class="flex items-center justify-between gap-2">
            <span class="font-extrabold text-sm ${equipped ? 'text-amber-200' : (unlocked ? 'text-white' : 'text-slate-400')}">${idx + 1}. ${o.name}</span>
            ${
              equipped
                ? `<span class="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-amber-400 text-slate-950">✓ Aktiv</span>`
                : unlocked
                ? `<span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">Frei</span>`
                : `<span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-800 text-amber-300/90">Level ${o.reqWorldCleared}</span>`
            }
          </div>
          <div class="text-xs text-slate-300 mt-0.5">${unlocked ? o.subtitle : `🔒 ${o.reqText}`}</div>
        </div>
      </button>
    `;
  }).join('');

  // 2. AUREN
  const aurasHtml = AURA_CATALOG.map(a => {
    const unlocked = isUnlockMet(a.reqType, a.reqVal);
    const equipped = playerState.equippedAura === a.id;
    return `
      <button data-select-aura="${a.id}" ${unlocked ? '' : 'disabled'}
        title="${unlocked ? a.name : `Gesperrt: ${a.reqText}`}"
        class="p-2.5 rounded-xl border text-xs font-bold flex items-center justify-between gap-2 transition ${
          equipped
            ? 'bg-indigo-600/35 border-amber-400 text-amber-200 shadow'
            : unlocked
            ? 'bg-slate-900/80 hover:bg-slate-800 border-slate-700 text-slate-200'
            : 'bg-slate-950/60 border-slate-800/70 text-slate-500 cursor-not-allowed'
        }">
        <span class="flex items-center gap-2 truncate">
          <span>${unlocked ? a.icon : '🔒'}</span>
          <span class="truncate">${a.name}</span>
        </span>
        <span class="text-[10px] text-slate-400 shrink-0">${equipped ? '✓' : (unlocked ? '' : a.reqText)}</span>
      </button>
    `;
  }).join('');

  // 3. HAUSTIER-AUSWAHL MIT EIGENEN FÄHIGKEITEN (Gesperrt während eines laufenden Levels!)
  const lockClass = petLockedInRun ? 'opacity-55 cursor-not-allowed' : '';
  const lockAttr = petLockedInRun ? 'disabled' : '';

  const petOptionsHtml = [
    `<button data-select-pet="auto" ${lockAttr} class="px-3 py-2 rounded-xl border text-xs font-bold transition ${lockClass} ${
      playerState.preferredPet === 'auto' ? 'bg-amber-500/25 border-amber-400 text-amber-200' : 'bg-slate-900/80 border-slate-700 text-slate-300 hover:bg-slate-800'
    }">🌍 Automatisch (Welt-Pet)</button>`,
    `<button data-select-pet="none" ${lockAttr} class="px-3 py-2 rounded-xl border text-xs font-bold transition ${lockClass} ${
      playerState.preferredPet === 'none' ? 'bg-amber-500/25 border-amber-400 text-amber-200' : 'bg-slate-900/80 border-slate-700 text-slate-300 hover:bg-slate-800'
    }">🚫 Ohne Begleiter</button>`,
    ...stats.unlockedPets.map(pet => `
      <button data-select-pet="${pet.id}" ${lockAttr} class="px-3 py-2 rounded-xl border text-left text-xs font-bold flex items-center gap-2.5 transition ${lockClass} ${
        playerState.preferredPet === pet.id ? 'bg-amber-500/25 border-amber-400 text-amber-200 shadow' : 'bg-slate-900/80 border-slate-700 text-slate-200 hover:bg-slate-800'
      }">
        ${spriteImg(pet.id, pet.icon, 'w-8 h-8 shrink-0')}
        <div>
          <div class="leading-tight">${pet.name}</div>
          <div class="text-[10px] text-emerald-300 font-semibold">${pet.shortBonus}</div>
        </div>
      </button>
    `)
  ].join('');

  const activePetBannerHtml = selectedPetObj
    ? `<div class="mt-2.5 bg-emerald-950/45 border border-emerald-500/40 rounded-xl p-2.5 flex items-center gap-3 text-xs">
         ${spriteImg(selectedPetObj.id, selectedPetObj.icon, 'w-9 h-9 shrink-0')}
         <div>
           <div class="font-extrabold text-emerald-300">Aktiver Begleiter-Effekt: ${selectedPetObj.name}</div>
           <div class="text-slate-200 text-[11px] leading-snug">${selectedPetObj.effect}</div>
         </div>
       </div>`
    : `<div class="mt-2 text-[11px] text-slate-400">
         ${stats.unlockedPets.length === 0
           ? '💡 Ziehe Haustiere aus der Goldenen Wissens-Truhe im Shop – jedes Tier verleiht dir beim Ausrüsten eine eigene Spezialfähigkeit!'
           : 'Kein Begleiter ausgerüstet – wähle oben ein Haustier für seinen Spezial-Bonus.'}
       </div>`;

  // 4. EHREN-TITEL
  const titlesHtml = TITLE_CATALOG.map(t => {
    const unlocked = isUnlockMet(t.reqType, t.reqVal);
    const selected = playerState.equippedTitle === t.id;
    return `
      <button data-select-title="${t.id}" ${unlocked ? '' : 'disabled'}
        class="px-2.5 py-1.5 rounded-lg border text-xs font-bold transition ${
          selected
            ? 'bg-amber-500 text-slate-950 border-amber-300'
            : unlocked
            ? 'bg-slate-900/80 hover:bg-slate-800 border-slate-700 text-slate-200'
            : 'bg-slate-950/50 border-slate-800 text-slate-600 cursor-not-allowed'
        }">
        ${unlocked ? `🎖️ ${t.label}` : `🔒 ${t.label} (${t.reqText})`}
      </button>
    `;
  }).join('');

  mount.innerHTML = `
    <div class="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div class="lg:col-span-5 bg-slate-900/85 backdrop-blur-md border border-slate-700/90 rounded-3xl p-5 text-center shadow-2xl space-y-4">
        <div class="flex items-center justify-between text-xs text-slate-300 font-bold px-1">
          <span>⭐ ${stats.totalStars}</span>
          <span class="inline-flex items-center gap-1 text-rose-400 font-extrabold">${spriteImg('icon_ruby', '💎', 'w-4 h-4 inline-block')} ${playerState.rubies}</span>
          <span>🏆 ${stats.totalMedals}</span>
        </div>

        <div class="relative mx-auto w-56 h-56 rounded-2xl bg-gradient-to-b from-indigo-950/90 via-slate-900 to-slate-950 border-2 border-indigo-500/40 shadow-inner flex items-center justify-center overflow-hidden">
          <canvas id="wardrobePreviewCanvas" width="176" height="176" class="w-44 h-44" style="image-rendering:pixelated;"></canvas>
          <button id="btn-flip-preview" title="Blickrichtung drehen" class="absolute top-2.5 right-2.5 bg-slate-800/90 hover:bg-slate-700 border border-slate-600 text-xs px-2 py-1 rounded-lg">
            ↔️
          </button>
        </div>

        <div class="flex justify-center gap-2">
          <button data-pose="idle" class="pose-btn px-3 py-1.5 rounded-xl text-xs font-extrabold border ${previewPose === 'idle' ? 'bg-indigo-600 border-indigo-400 text-white' : 'bg-slate-800 border-slate-700 text-slate-300'}">🧍 Stand</button>
          <button data-pose="run" class="pose-btn px-3 py-1.5 rounded-xl text-xs font-extrabold border ${previewPose === 'run' ? 'bg-indigo-600 border-indigo-400 text-white' : 'bg-slate-800 border-slate-700 text-slate-300'}">🏃 Lauf</button>
          <button data-pose="attack" class="pose-btn px-3 py-1.5 rounded-xl text-xs font-extrabold border ${previewPose === 'attack' ? 'bg-indigo-600 border-indigo-400 text-white' : 'bg-slate-800 border-slate-700 text-slate-300'}">⚔️ Angriff & Magie</button>
        </div>

        <div>
          <div class="text-xl font-extrabold text-white">${playerState.username || 'Held'}</div>
          <div class="inline-block mt-1 px-3 py-0.5 rounded-full bg-amber-500/20 border border-amber-400/50 text-amber-300 text-xs font-extrabold">
            🎖️ ${activeTitleObj.label}
          </div>
          <div class="text-xs text-slate-400 mt-2">Aktuelles Gewand: <b class="text-indigo-300">${activeOutfit.name}</b></div>
        </div>
      </div>

      <div class="lg:col-span-7 space-y-5">
        <div class="bg-slate-900/85 backdrop-blur-md border border-slate-700/90 rounded-3xl p-5 shadow-xl">
          <div class="flex items-center justify-between mb-3">
            <h3 class="font-extrabold text-sm uppercase tracking-wider text-amber-300">🛡️ Helden-Rüstungen (Freischaltung durch Level-Bosse)</h3>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            ${outfitsHtml}
          </div>
        </div>

        <div class="bg-slate-900/85 backdrop-blur-md border border-slate-700/90 rounded-3xl p-5 shadow-xl space-y-4">
          <div>
            <h3 class="font-extrabold text-xs uppercase tracking-wider text-indigo-300 mb-2">✨ Magische Fuß-Aura (Auch im Level sichtbar!)</h3>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
              ${aurasHtml}
            </div>
          </div>

          <div class="pt-2 border-t border-slate-800">
            <div class="flex items-center justify-between gap-2 mb-2">
              <h3 class="font-extrabold text-xs uppercase tracking-wider text-emerald-300">🐾 Aktiver Begleiter & Spezial-Effekt</h3>
              <span class="text-[10px] text-slate-400">${petLockedInRun ? '🔒 Im laufenden Level gesperrt' : 'Vor Levelstart wählbar'}</span>
            </div>
            ${petLockedInRun ? `
              <div class="mb-2.5 bg-amber-950/70 border border-amber-500/50 text-amber-200 rounded-xl px-3 py-2 text-xs font-semibold">
                🔒 Dein Begleiter und sein Spezial-Effekt sind für das laufende Level fest ausgerüstet. Nach Abschluss oder Verlassen des Levels kannst du ihn wieder wechseln!
              </div>
            ` : ''}
            <div class="flex flex-wrap gap-2">
              ${petOptionsHtml}
            </div>
            ${activePetBannerHtml}
          </div>

          <div class="pt-2 border-t border-slate-800">
            <h3 class="font-extrabold text-xs uppercase tracking-wider text-amber-300 mb-2">🎖️ Ehren-Titel wählen</h3>
            <div class="flex flex-wrap gap-1.5">
              ${titlesHtml}
            </div>
          </div>
        </div>
      </div>
    </div>
  `;

  const applyChangeAndRefresh = () => {
    saveState();
    renderWardrobeScreen(onStateChange);
    try { onStateChange?.(); } catch (err) { console.warn('[Wardrobe]', err); }
  };

  mount.querySelectorAll('[data-select-outfit]').forEach(btn => {
    btn.onclick = () => {
      const oid = btn.dataset.selectOutfit;
      const def = OUTFIT_CATALOG.find(o => o.id === oid);
      if (!def || !isWorldCompleted(def.reqWorldCleared)) return;
      playerState.equippedOutfit = oid;
      previewPose = 'attack';
      applyChangeAndRefresh();
    };
  });

  mount.querySelectorAll('[data-select-aura]').forEach(btn => {
    btn.onclick = () => {
      const aid = btn.dataset.selectAura;
      const def = AURA_CATALOG.find(a => a.id === aid);
      if (!def || !isUnlockMet(def.reqType, def.reqVal)) return;
      playerState.equippedAura = aid;
      applyChangeAndRefresh();
    };
  });

  mount.querySelectorAll('[data-select-pet]').forEach(btn => {
    btn.onclick = () => {
      if (isDungeonRunning()) return; // Sicherheits-Sperre während eines laufenden Levels!
      playerState.preferredPet = btn.dataset.selectPet;
      applyChangeAndRefresh();
    };
  });

  mount.querySelectorAll('[data-select-title]').forEach(btn => {
    btn.onclick = () => {
      const tid = btn.dataset.selectTitle;
      const def = TITLE_CATALOG.find(t => t.id === tid);
      if (!def || !isUnlockMet(def.reqType, def.reqVal)) return;
      playerState.equippedTitle = tid;
      applyChangeAndRefresh();
    };
  });

  mount.querySelectorAll('.pose-btn').forEach(btn => {
    btn.onclick = () => {
      previewPose = btn.dataset.pose;
      renderWardrobeScreen(onStateChange);
    };
  });

  const flipBtn = document.getElementById('btn-flip-preview');
  if (flipBtn) {
    flipBtn.onclick = () => {
      previewFacing = previewFacing === 'right' ? 'left' : 'right';
    };
  }

  startWardrobePreviewLoop(selectedPetObj?.id || null);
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

    const aura = AURA_CATALOG.find(a => a.id === playerState.equippedAura);
    if (aura && (aura.color || aura.rainbow)) {
      const dynCol = aura.rainbow ? `hsl(${(previewTick * 4) % 360}, 90%, 62%)` : aura.color;
      const pulse = 1 + Math.sin(previewTick * 0.1) * 0.1;
      ctx.save();
      ctx.strokeStyle = dynCol;
      ctx.globalAlpha = 0.8;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.ellipse(cx, cy + 12, 26 * pulse, 9 * pulse, 0, 0, Math.PI * 2);
      ctx.stroke();

      for (let i = 0; i < 4; i++) {
        const ang = (previewTick * 0.05) + (i * Math.PI / 2);
        const fx = cx + Math.cos(ang) * 24;
        const fy = cy + 6 - ((previewTick + i * 15) % 36) * 0.8;
        ctx.fillStyle = dynCol;
        ctx.fillRect(Math.round(fx), Math.round(fy), 3, 3);
      }
      ctx.restore();
    }

    // Neues Haustier neben dem Helden (spielt passend Stand-, Lauf- oder Spezial-Magie-Reihe ab!)
    if (previewPetId) {
      const pSet = previewPose === 'attack'
        ? CutSprites[`${previewPetId}_special`]
        : previewPose === 'run'
        ? CutSprites[`${previewPetId}_walk`]
        : CutSprites[`${previewPetId}_idle`];
      const pFrames = pSet || CutSprites[`${previewPetId}_frames`];
      if (pFrames && pFrames.length) {
        const pSpeed = previewPose === 'run' ? 0.28 : (previewPose === 'attack' ? 0.24 : 0.15);
        const pIdx = Math.floor(previewTick * pSpeed) % pFrames.length;
        const bob = previewPetId === 'pet_owl' ? Math.sin(previewTick * 0.12) * 3 - 4 : 0;
        const px = 48;

        ctx.fillStyle = 'rgba(0,0,0,0.3)';
        ctx.beginPath();
        ctx.ellipse(px, cy + 13, 12, 4, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.save();
        ctx.translate(px, cy + 13 + bob);
        if (previewFacing === 'left') ctx.scale(-1, 1);
        ctx.drawImage(pFrames[pIdx], -24, -46, 48, 48);
        ctx.restore();
      }
    }

    const outfit = playerState.equippedOutfit || 'mage';
    const animKey = `hero_${outfit}_${previewPose}`;
    const frames = CutSprites[animKey] || CutSprites[`hero_${outfit}_idle`];

    if (frames && frames.length) {
      const speed = previewPose === 'attack' ? 0.22 : (previewPose === 'run' ? 0.24 : 0.12);
      const fIdx = Math.floor(previewTick * speed) % frames.length;

      ctx.fillStyle = 'rgba(0,0,0,0.35)';
      ctx.beginPath();
      ctx.ellipse(cx, cy + 12, 18, 6, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.save();
      ctx.translate(cx, cy);
      if (previewFacing === 'left') ctx.scale(-1, 1);
      ctx.drawImage(frames[fIdx], -48, -84, 96, 96);
      ctx.restore();
    }

    previewAnimId = requestAnimationFrame(frame);
  }

  frame();
}