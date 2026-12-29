// js/academyHub.js
// Frei begehbare Questakademie mit hochauflösenden 16-Bit-Raumbildern & neuen Pixel-Icons

import { WORLD_CONTENT, POTION_CATALOG } from './catalog.js';
import {
  playerState,
  saveState,
  getWorldGems,
  getDiamonds,
  spendWorldGems,
  addWorldGems,
  hasGear,
  unlockGear,
  equipGearItem,
  getPotionCount,
  getPotionLimit,
  canCarryMorePotion,
  addPotion,
  getSacredBooksCount,
  hasAllSacredBooks,
  isSecretBossUnlocked,
  getTotalStarsEarned,
  getOwnedPetsList,
  getActiveHeroStats,
  getDailyStreakStatus,
  unlockTrophy,
  hasAllMedals,
  isTeacherMode
} from './state.js';
import {
  SACRED_BOOKS,
  getShopGearForWorld
} from './itemsV2.js';
import { preloadAllAssets, CutSprites, spriteImg, gearIconHtml, getWorldGemMeta } from './sprites.js';
import { preloadChestGifs, playChestOpeningAnimation, drawCrystalSparkles } from './chestAnim.js';
import { drawPaperDollHero, drawHeroFootAura, drawProceduralLuminaPet } from './paperDoll.js';
import { SoundFX } from './dungeon.js?v=351';
import { MusicEngine } from './music.js';
import { openDailyAndWeeklyChestModal, isAnyDailyOrWeeklyReady } from './dailyChestV2.js';
import {
  startStoryAndTutorialFlow,
  QuestlordSprites,
  preloadQuestlordAndStoryAssets,
  playEndingChronicle
} from './storyTutorialV2.js';
import { startFinalBossEncounter } from './finalBossesV2.js';
import { withLoadingScreen } from './loadingScreen.js';
import { hasUnclaimedMasterRewards } from './originLibraryV3.js';

const TILE = 32;
const GRID = 13; // 416 x 416 px

/* ================= BILD-LOADER FÜR DIE AKADEMIE-RÄUME ================= */
const HubRoomImages = {
  loaded: false,
  byRoom: {}
};

function tryLoadHubImage(urls) {
  return new Promise((resolve) => {
    let i = 0;
    const next = () => {
      if (i >= urls.length) return resolve(null);
      const url = urls[i++];
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = next;
      img.src = encodeURI(url);
    };
    next();
  });
}

async function preloadHubRoomImages() {
  if (HubRoomImages.loaded) return;
  const entries = [
    ['library',    ['./assets/hub_library.jpg', './assets/hub_library.jpeg', './assets/hub_library.png']],
    ['foyer',      ['./assets/hub_foyer.jpg', './assets/hub_foyer.jpeg', './assets/hub_foyer.png']],
    ['wardrobe',   ['./assets/hub_wardrobe.jpg', './assets/hub_wardrobe.jpeg', './assets/hub_wardrobe.png']],
    ['market',     ['./assets/hub_market.jpg', './assets/hub_market.jpeg', './assets/hub_market.png']],
    ['shop_room',  ['./assets/hub_shop.jpg', './assets/hub_shop.jpeg', './assets/hub_shop.png']],
    ['chest_room', ['./assets/hub_chests.jpg', './assets/hub_chests.jpeg', './assets/hub_chests.png']]
  ];
  const results = await Promise.all(entries.map(([, urls]) => tryLoadHubImage(urls)));
  entries.forEach(([roomId], idx) => {
    if (results[idx]) HubRoomImages.byRoom[roomId] = results[idx];
  });
  HubRoomImages.loaded = true;
}

/* ================= GRUNDRISS & PIXELGENAUE OBJEKT-KOORDINATEN DER RÄUME ================= */
/* ================= GRUNDRISS & PIXELGENAUE OBJEKT-KOORDINATEN DER RÄUME ================= */
const HUB_ROOMS = {
  library: {
    id: 'library',
    title: '1. Große Bibliothek',
    badge: 'AKADEMIE • HERZ',
    style: 'library',
    bounds: { minX: 52, maxX: 364, minY: 96, maxY: 344 },
    doors: {
      S: { to: 'foyer', spawnTx: 6, spawnTy: 2.3, label: '▼ Vorraum' }
    },
    solidRects: [
      { x1: 108, y1: 128, x2: 148, y2: 170 },
      { x1: 162, y1: 128, x2: 200, y2: 170 },
      { x1: 216, y1: 128, x2: 254, y2: 170 },
      { x1: 268, y1: 128, x2: 308, y2: 170 }
    ],
    objects: [
      { id: 'npc_master', kind: 'npc', sprite: 'npc_cartographer', px: 208, py: 104, interactY: 136, radius: 66, prompt: 'Aurelia', color: '#fde047', solid: true },
      { id: 'pedestal_1', kind: 'book_pedestal', bookWorld: 1, px: 128, py: 146, radius: 42, prompt: 'Buch I',   color: '#34d399' },
      { id: 'pedestal_2', kind: 'book_pedestal', bookWorld: 2, px: 181, py: 146, radius: 42, prompt: 'Buch II',  color: '#fb7185' },
      { id: 'pedestal_3', kind: 'book_pedestal', bookWorld: 3, px: 235, py: 146, radius: 42, prompt: 'Buch III', color: '#38bdf8' },
      { id: 'pedestal_4', kind: 'book_pedestal', bookWorld: 4, px: 288, py: 146, radius: 42, prompt: 'Buch IV',  color: '#fbbf24' },
      { id: 'portal_questlord', kind: 'portal_end',    px: 106, py: 262, radius: 52, prompt: 'Siegel', color: '#c084fc' },
      { id: 'portal_paradox',   kind: 'portal_secret', px: 310, py: 262, radius: 52, prompt: 'Portal', color: '#f43f5e' }
    ]
  },

  foyer: {
    id: 'foyer',
    title: '2. Vorraum der Akademie',
    badge: 'GROSSE HALLE',
    style: 'hall',
    bounds: { minX: 58, maxX: 356, minY: 108, maxY: 344 },
    doors: {
      N: { to: 'library',  spawnTx: 6,   spawnTy: 9.8, label: '▲ Bibliothek' },
      E: { to: 'wardrobe', spawnTx: 2.1, spawnTy: 5.5, label: 'Ankleide ▶' },
      S: { to: 'market',   spawnTx: 6,   spawnTy: 2.5, label: '▼ Markt' }
    },
    solidRects: [
      { x1: 64,  y1: 86, x2: 112, y2: 142 },
      { x1: 274, y1: 86, x2: 356, y2: 124 } // Rechter Tisch bleibt als solides Deko-Möbel ohne Schild!
    ],
    objects: [
   { id: 'desk_campaign', kind: 'campaign_desk', px: 90, py: 112, interactY: 138, radius: 54, prompt: '📖 Chronik', color: '#38bdf8', hideBox: true, alwaysLabel: true }
    ]
  },

  wardrobe: {
    id: 'wardrobe',
    title: '3. Königliches Ankleidezimmer',
    badge: 'GARDEROBE & PETS',
    style: 'wardrobe',
    bounds: { minX: 54, maxX: 346, minY: 116, maxY: 352 },
    westDoorY: [148, 224],
    doors: {
      W: { to: 'foyer', spawnTx: 10.2, spawnTy: 6.0, label: '◀ Vorraum' }
    },
    solidRects: [
      { x1: 32,  y1: 80,  x2: 112, y2: 156 },
      { x1: 312, y1: 110, x2: 384, y2: 345 }
    ],
    objects: [
      { id: 'mirror_wardrobe', kind: 'wardrobe_station', px: 196, py: 106, interactY: 128, radius: 64, prompt: 'Garderobe', color: '#e879f9', hideBox: true, alwaysLabel: true }
    ]
  },

  market: {
    id: 'market',
    title: '4. Marktplatz der Akademie',
    badge: 'ZENTRALER PLATZ',
    style: 'outdoor_market',
    bounds: { minX: 52, maxX: 364, minY: 98, maxY: 332 },
    doors: {
      N: { to: 'foyer',      spawnTx: 6,    spawnTy: 10.1, label: '▲ Vorraum' },
      W: { to: 'shop_room',  spawnTx: 10.2, spawnTy: 6.3,  label: '◀ Shop' },
      E: { to: 'chest_room', spawnTx: 2.2,  spawnTy: 6.3,  label: 'Truhen ▶' },
      S: { to: 'OVERWORLD',  spawnTx: 6,    spawnTy: 6,    label: '▼ Welten' }
    },
    solidCircles: [
      { cx: 208, cy: 204, r: 34 }
    ],
    solidRects: [
      { x1: 36,  y1: 70,  x2: 152, y2: 142 },
      { x1: 266, y1: 70,  x2: 378, y2: 162 },
      { x1: 36,  y1: 266, x2: 146, y2: 340 },
      { x1: 272, y1: 266, x2: 378, y2: 340 }
    ],
    objects: [
      { id: 'market_sign', kind: 'signpost', px: 208, py: 196, interactY: 204, radius: 58, prompt: 'Wegweiser', color: '#7dd3fc', hideBox: true }
    ]
  },

  shop_room: {
    id: 'shop_room',
    title: '5. Rüstkammer & Alchemie-Shop',
    badge: 'MARKTPLATZ-SHOP',
    style: 'shop',
    // Oberkante bei 166 blockiert die beiden Holz-Tresen, Händler stehen DAHINTER bei py: 132!
    bounds: { minX: 58, maxX: 354, minY: 166, maxY: 318 },
    eastDoorY: [176, 252],
    doors: {
      E: { to: 'market', spawnTx: 2.2, spawnTy: 6.0, label: 'Markt ▶' }
    },
    objects: [
      // Lyra & Gorin stehen sauber HINTER ihren Tresen (py: 132), ansprechbar von vor der Theke (interactY: 174), nur mit Namen!
      { id: 'npc_alchemist', kind: 'shop_potions', sprite: 'npc_alchemist',  px: 108, py: 132, interactY: 174, radius: 56, prompt: 'Lyra',  color: '#34d399' },
      { id: 'npc_armorer',   kind: 'shop_gear',    sprite: 'npc_blacksmith', px: 304, py: 132, interactY: 174, radius: 56, prompt: 'Gorin', color: '#38bdf8' }
    ]
  },

  chest_room: {
    id: 'chest_room',
    title: '6. Schatz- & Prüfungsgewölbe',
    badge: 'TRUHENHALLE',
    style: 'vault',
    bounds: { minX: 54, maxX: 356, minY: 148, maxY: 344 },
    westDoorY: [178, 256],
    doors: {
      W: { to: 'market', spawnTx: 10.2, spawnTy: 6.0, label: '◀ Markt' }
    },
    solidRects: [
      { x1: 66,  y1: 98, x2: 128, y2: 162 },
      { x1: 168, y1: 82, x2: 248, y2: 154 },
      { x1: 288, y1: 98, x2: 350, y2: 162 }
    ],
    objects: [
      { id: 'vault_lotto',   kind: 'chest_lotto',   px: 97,  py: 120, interactY: 168, radius: 54, prompt: 'Lotto-Truhe', color: '#fbbf24' },
      { id: 'vault_academy', kind: 'chest_academy', px: 208, py: 102, interactY: 158, radius: 56, prompt: '10 💎 Truhe', color: '#22d3ee' },
      { id: 'vault_daily',   kind: 'chest_daily',   px: 319, py: 120, interactY: 168, radius: 54, prompt: 'Tages-Truhe', color: '#4ade80' }
    ]
  }
};

/* ================= LAUFZEIT-ZUSTAND DES AKADEMIE-HUBS ================= */
let hubCallbacks = {
  onEnterOverworld: null,
  onOpenWardrobe: null,
  onOpenAcademyChest: null,
  onOpenCampaignModal: null,
  onOpenGalleryModal: null,
  onOpenSettings: null,
  openModal: null,
  updateUI: null,
  onOpenInventory: null
};

let HS = {
  active: false,
  paused: false,
  roomId: 'library',
  tick: 0,
  player: {
    x: 208,
    y: 236,
    facing: 'right',
    isMoving: false,
    animPos: 0,
    gateCd: 0,
    stepCd: 0
  },
  pet: null
};

let hubLoopStarted = false;
let controlsBound = false;
const hubKeys = {};
const hubJoy = { active: false, id: null, sx: 0, sy: 0, cx: 0, cy: 0, ix: 0, iy: 0, maxTravel: 0, downAt: 0, vx: 0, vy: 0 };

function buildHubMountIfNeeded() {
  const sec = document.getElementById('screen-academy-hub');
  if (!sec || document.getElementById('hubCanvas')) return;

  // Erzwingt volle Seitenbreite & horizontale Zentrierung unabhängig vom Eltern-Container in index.html
  sec.style.width = '100%';
  sec.style.maxWidth = '100%';
  sec.style.marginLeft = 'auto';
  sec.style.marginRight = 'auto';

  sec.innerHTML = `
    <div class="w-full flex flex-col items-center justify-center mx-auto">
      <div class="w-full max-w-[540px] retro-box px-3 py-2 mb-1.5 space-y-2">
        <div class="flex items-center justify-between gap-2 min-w-0">
          <div class="flex items-center gap-2 min-w-0">
            <span id="hub-room-badge" class="px-2 py-0.5 rounded bg-amber-500/20 border border-amber-400/50 text-amber-300 font-pixel text-[9px] shrink-0">AKADEMIE</span>
            <span id="hub-room-title" class="font-pixel text-[11px] sm:text-xs text-white truncate">1. Große Bibliothek</span>
          </div>
        </div>

        <div class="pt-1.5 border-t border-slate-800/90 flex items-center justify-between gap-1.5 sm:gap-2">
          <button id="btn-hub-origin-lib" type="button" title="Zur Großen Ursprungsbibliothek (Mathe & Physik Kl. 1–12)"
            class="py-1.5 px-2.5 sm:px-3 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-400/75 text-amber-200 font-extrabold text-xs sm:text-sm flex items-center justify-center gap-1.5 shadow shrink-0 transition">
            <span>🏛️</span><span>Große-Bibliothek</span>
          </button>
          <button id="btn-hub-quick-map" type="button"
            class="flex-1 min-w-0 py-1.5 px-2.5 sm:px-3 rounded-xl bg-gradient-to-r from-emerald-600/35 to-teal-700/35 hover:from-emerald-500/45 hover:to-teal-600/45 border-2 border-emerald-400/75 text-emerald-100 font-extrabold text-xs sm:text-sm flex items-center justify-center gap-1.5 shadow-[0_0_14px_rgba(16,185,129,0.22)] transition">
            <span>🌍</span><span class="truncate">Welten & Gebiete</span>
          </button>
          <button id="btn-hub-open-inv" type="button"
            class="py-1.5 px-2.5 sm:px-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 border border-indigo-400/70 text-white font-extrabold text-xs sm:text-sm shadow shrink-0 transition">
            🎒 Inventar
          </button>
        </div>
      </div>

      <div class="relative w-full max-w-[540px] aspect-square retro-box p-1 sm:p-1.5 bg-[#11151c] overflow-hidden select-none" style="touch-action: none;">
        <canvas id="hubCanvas" width="416" height="416" class="w-full h-full rounded cursor-pointer" style="touch-action: none;"></canvas>
      </div>

      <div class="w-full max-w-[540px] mt-2 retro-box p-2.5 bg-[#151926] space-y-2">
        <div class="flex items-center justify-between gap-2">
          <div id="hub-currency-bar" class="flex flex-wrap items-center gap-1.5 min-w-0"></div>
          <button id="btnHubAction" type="button" class="px-4 py-1.5 rounded-xl bg-gradient-to-b from-amber-400 to-amber-600 border-2 border-amber-200 shadow-[0_3px_0_#78350f] active:translate-y-0.5 text-slate-950 font-extrabold text-xs shrink-0">
            ✨ AKTION
          </button>
        </div>

        <div class="pt-1.5 border-t border-slate-800 flex flex-wrap items-center justify-between gap-1 text-[10px]">
          <button data-hub-jump="library"    class="hub-jump-btn px-2 py-1 rounded-lg border border-slate-700 bg-slate-900/90 text-slate-300 font-bold">📚 Bibliothek</button>
          <button data-hub-jump="foyer"      class="hub-jump-btn px-2 py-1 rounded-lg border border-slate-700 bg-slate-900/90 text-slate-300 font-bold">🏛️ Vorraum</button>
          <button data-hub-jump="wardrobe"   class="hub-jump-btn px-2 py-1 rounded-lg border border-slate-700 bg-slate-900/90 text-slate-300 font-bold">👕 Ankleide</button>
          <button data-hub-jump="market"     class="hub-jump-btn px-2 py-1 rounded-lg border border-slate-700 bg-slate-900/90 text-slate-300 font-bold">⛲ Marktplatz</button>
          <button data-hub-jump="shop_room"  class="hub-jump-btn px-2 py-1 rounded-lg border border-slate-700 bg-slate-900/90 text-slate-300 font-bold">🧪 Shop</button>
          <button data-hub-jump="chest_room" class="hub-jump-btn px-2 py-1 rounded-lg border border-slate-700 bg-slate-900/90 text-slate-300 font-bold">🎁 Truhen</button>
        </div>
      </div>
    </div>
  `;

  document.getElementById('btn-hub-origin-lib').onclick = () => hubCallbacks.onOpenCampaignModal?.();
  document.getElementById('btn-hub-open-inv').onclick = () => {
    if (hubCallbacks.onOpenInventory) hubCallbacks.onOpenInventory();
    else window.dispatchEvent(new CustomEvent('qa:open-inventory'));
  };
  document.getElementById('btnHubAction').onclick = (e) => { e.preventDefault(); interactInHub(); };
  document.getElementById('btn-hub-quick-map').onclick = () => hubCallbacks.onEnterOverworld?.();
  sec.querySelectorAll('[data-hub-jump]').forEach(btn => {
    btn.onclick = () => teleportToHubRoom(btn.dataset.hubJump);
  });
}

function resolveHubCompanion() {
  if (playerState.preferredPet === 'none') return null;
  const list = getOwnedPetsList();
  if (!list.length) return null;
  if (playerState.preferredPet && playerState.preferredPet !== 'auto') {
    const found = list.find(p => p.id === playerState.preferredPet);
    if (found) return found;
  }
  return list.find(p => p.id === 'pet_lumina') || list[0];
}

export function syncHubCompanionAndStats() {
  const petObj = resolveHubCompanion();
  if (!petObj) {
    HS.pet = null;
  } else if (!HS.pet || HS.pet.id !== petObj.id) {
    HS.pet = { id: petObj.id, x: HS.player.x - 24, y: HS.player.y + 6, facing: 'right', animPos: 0 };
  }
}

export async function startAcademyHub(roomId = null, callbacks = {}) {
  hubCallbacks = { ...hubCallbacks, ...callbacks };
  buildHubMountIfNeeded();
  await withLoadingScreen(
    () => Promise.all([
      preloadAllAssets(),
      preloadChestGifs(),
      preloadHubRoomImages(),
      preloadQuestlordAndStoryAssets()
    ]),
    {
      title: 'TOR DER AKADEMIE ÖFFNET SICH …',
      subtitle: 'Hallen, Bibliothek & Marktplatz werden geladen …',
      icon: '🏛️',
      delayMs: 140
    }
  );

  // Falls ein alter Spielstand noch 'boss_end' oder 'boss_secret' gespeichert hatte -> direkt in die Bibliothek setzen!
  const candidate = roomId || playerState.lastHubRoom;
  const targetRoom = HUB_ROOMS[candidate] ? candidate : 'library';

  HS.active = true;
  HS.paused = false;
  teleportToHubRoom(targetRoom, false);
  syncHubCompanionAndStats();
  MusicEngine.setDucked(false);
  MusicEngine.stopToHub();

  if (!controlsBound) {
    controlsBound = true;
    bindHubControls();
  }
  if (!hubLoopStarted) {
    hubLoopStarted = true;
    requestAnimationFrame(hubLoop);
  }
}

export function stopAcademyHub() {
  HS.active = false;
  Object.keys(hubKeys).forEach(k => { hubKeys[k] = false; });
  hubJoy.active = false;
}

export function pauseAcademyHub(flag) {
  HS.paused = Boolean(flag);
  if (flag) {
    Object.keys(hubKeys).forEach(k => { hubKeys[k] = false; });
    hubJoy.active = false;
  }
}

export function teleportToHubRoom(roomId, playSfx = true) {
  if (!HUB_ROOMS[roomId]) roomId = 'library';
  HS.roomId = roomId;
  playerState.lastHubRoom = roomId;
  saveState();

  // Im Marktplatz etwas unterhalb des Brunnens starten, sonst auf dem Teppich in der Raummitte
  HS.player.x = 208;
  HS.player.y = roomId === 'market' ? 262 : 236;
  HS.player.gateCd = 20;
  if (HS.pet) {
    HS.pet.x = HS.player.x - 22;
    HS.pet.y = HS.player.y + 6;
  }
  if (playSfx) SoundFX.door();
  refreshHubHeaderUI();
}

function refreshHubHeaderUI() {
  const room = HUB_ROOMS[HS.roomId] || HUB_ROOMS.library;
  const bEl = document.getElementById('hub-room-badge');
  const tEl = document.getElementById('hub-room-title');
  if (bEl) bEl.textContent = room.badge;
  if (tEl) tEl.textContent = room.title;

  document.querySelectorAll('.hub-jump-btn').forEach(btn => {
    const isCur = btn.dataset.hubJump === HS.roomId;
    btn.className = `hub-jump-btn px-2 py-1 rounded-lg border font-bold transition ${
      isCur ? 'bg-amber-500/25 border-amber-400 text-amber-200' : 'border-slate-700 bg-slate-900/90 text-slate-300 hover:bg-slate-800'
    }`;
  });
  const chestJumpBtn = document.querySelector('[data-hub-jump="chest_room"]');
  const originLibBtn = document.getElementById('btn-hub-origin-lib');
  if (originLibBtn) {
    const masterReady = hasUnclaimedMasterRewards();
    originLibBtn.innerHTML = masterReady
      ? '<span>🏛️</span><span>Große-Bibliothek</span><span class="px-1.5 py-0.2 rounded-full bg-rose-600 text-white text-[10px] font-black animate-bounce">!</span>'
      : '<span>🏛️</span><span>Große-Bibliothek</span>';
  }
  if (chestJumpBtn) {
    const ready = isAnyDailyOrWeeklyReady();
    chestJumpBtn.innerHTML = ready ? '🎁 Truhen <span class="text-emerald-300">●</span>' : '🎁 Truhen';
  }
  refreshHubCurrencyBar();
}

function refreshHubCurrencyBar() {
  const bar = document.getElementById('hub-currency-bar');
  if (!bar) return;

  const gemsHtml = [1, 2, 3, 4].map(w => {
    const gm = getWorldGemMeta(w);
    return `
      <span title="Welt ${w}: ${gm.name}" class="px-2 py-1 rounded-lg bg-slate-900/95 border ${gm.borderClass} ${gm.textClass} text-xs font-extrabold inline-flex items-center gap-1 tabular-nums">
        ${spriteImg(gm.key, gm.emoji, 'w-3.5 h-3.5 shrink-0')}
        <span>${getWorldGems(w)}</span>
      </span>
    `;
  }).join('');

  const diamondsHtml = `
    <span title="Akademie-Diamanten" class="px-2 py-1 rounded-lg bg-slate-900/95 border border-cyan-400/50 text-cyan-300 text-xs font-extrabold inline-flex items-center gap-1 tabular-nums">
      ${spriteImg('icon_diamond', '💎', 'w-3.5 h-3.5 shrink-0')}
      <span>${getDiamonds()}</span>
    </span>
  `;

  bar.innerHTML = gemsHtml + diamondsHtml;
}

/* ================= PIXELGENAUE KOLLISION & TÜR-ÜBERGÄNGE ================= */
function getObjCoords(obj) {
  return {
    ox: obj.px !== undefined ? obj.px : (obj.tx * TILE + 16),
    oy: obj.py !== undefined ? obj.py : (obj.ty * TILE + 16),
    iy: obj.interactY !== undefined ? obj.interactY : (obj.py !== undefined ? obj.py : (obj.ty * TILE + 16))
  };
}

function canWalkHub(room, px, py) {
  const b = room.bounds || { minX: 48, maxX: 368, minY: 96, maxY: 348 };
  const inNorthSouthDoorX = px >= 178 && px <= 238;
  const [wMinY, wMaxY] = room.westDoorY || [172, 244];
  const [eMinY, eMaxY] = room.eastDoorY || [172, 244];
  const inWestDoorY = py >= wMinY && py <= wMaxY;
  const inEastDoorY = py >= eMinY && py <= eMaxY;

  if (py < b.minY && !(room.doors.N && inNorthSouthDoorX)) return false;
  if (py > b.maxY && !(room.doors.S && inNorthSouthDoorX)) return false;
  if (px < b.minX && !(room.doors.W && inWestDoorY)) return false;
  if (px > b.maxX && !(room.doors.E && inEastDoorY)) return false;

  if (room.solidCircles) {
    for (const c of room.solidCircles) {
      if (Math.hypot(px - c.cx, py - c.cy) < c.r) return false;
    }
  }
  if (room.solidRects) {
    for (const r of room.solidRects) {
      if (px >= r.x1 && px <= r.x2 && py >= r.y1 && py <= r.y2) return false;
    }
  }
  for (const obj of room.objects) {
    if (!obj.solid) continue;
    const { ox, oy } = getObjCoords(obj);
    if (Math.hypot(px - ox, (py + 4) - oy) < 20) return false;
  }
  return true;
}

function checkHubDoorTransitions() {
  const p = HS.player;
  if (p.gateCd > 0) return;
  const room = HUB_ROOMS[HS.roomId];
  const b = room.bounds || { minX: 48, maxX: 368, minY: 96, maxY: 348 };

  let triggered = null;
  if (room.doors.N && p.y < b.minY - 14) triggered = room.doors.N;
  else if (room.doors.S && p.y > b.maxY + 18) triggered = room.doors.S;
  else if (room.doors.W && p.x < b.minX - 16) triggered = room.doors.W;
  else if (room.doors.E && p.x > b.maxX + 16) triggered = room.doors.E;

  if (!triggered) return;

  if (triggered.to === 'OVERWORLD') {
    SoundFX.door();
    p.y = b.maxY - 14;
    p.gateCd = 25;
    hubCallbacks.onEnterOverworld?.();
    return;
  }

  SoundFX.door();
  HS.roomId = triggered.to;
  playerState.lastHubRoom = triggered.to;
  saveState();
  p.x = triggered.spawnTx * TILE + 16;
  p.y = triggered.spawnTy * TILE + 16;
  p.gateCd = 22;
  if (HS.pet) {
    HS.pet.x = p.x - 20;
    HS.pet.y = p.y + 6;
  }
  refreshHubHeaderUI();
}

function findNearestHubObject(room) {
  const p = HS.player;
  let best = null;
  let bestDist = Infinity;
  for (const obj of room.objects) {
    const { ox, iy } = getObjCoords(obj);
    const d = Math.hypot(p.x - ox, p.y - iy);
    if (d <= (obj.radius || 52) && d < bestDist) {
      best = obj;
      bestDist = d;
    }
  }
  return best;
}

export function openAureliaReminderModal() {
  const books = getSacredBooksCount();
  const missingWorlds = [1, 2, 3, 4].filter(w => !playerState.sacredBooks?.[w]);
  const missingCount = missingWorlds.length;
  const secretReady = isSecretBossUnlocked();

  let reminderHeadline = '';
  let reminderDetail = '';

  if (missingCount === 4) {
    reminderHeadline = '📚 Noch alle 4 Heiligen Bücher müssen geborgen werden!';
    reminderDetail = 'Reise über den <b>Marktplatz im Süden</b> (oder oben über <b>🌍 Welten & Gebiete</b>) in die <b>4 Welten</b> und besiege ihre Dungeon-Bosse, um die vier Bände zurückzuerobern!';
  } else if (missingCount > 1) {
    reminderHeadline = `📚 Stark! ${books} geborgen – es fehlen noch ${missingCount} Heilige Bücher!`;
    reminderDetail = `Dir fehlen nur noch die Bände aus <b>Welt ${missingWorlds.join(', Welt ')}</b>. Sobald alle vier auf ihren Sockeln ruhen, öffnet sich links das violette Portal zu Questlord!`;
  } else if (missingCount === 1) {
    reminderHeadline = `📚 Fast geschafft! Nur noch 1 einziges Heiliges Buch fehlt!`;
    reminderDetail = `Erobere jetzt noch den letzten fehlenden Band aus <b>Welt ${missingWorlds[0]}</b>, um das violette Runenportal zu Questlord zu entriegeln!`;
  } else if (!playerState.questlordDefeated) {
    reminderHeadline = '⚡ Alle 4 Heiligen Bücher sind vereint!';
    reminderDetail = 'Die vier Sockel strahlen wieder in voller Kraft! Tritt hier links in den <b>violetten Runenkreis</b> und stelle dich <b>Questlord</b>!';
  } else {
    reminderHeadline = '👑 Questlord ist bezwungen & alle 4 Bücher sind sicher!';
    reminderDetail = secretReady
      ? 'Du hast außerdem alle 100 Sterne vereint – rechts lodert das <b>rote Portal</b> zum allerletzten Gegner!'
      : `Sammle noch alle 100 Sterne (${getTotalStarsEarned()} / 100 ⭐), um rechts auch den dunkelroten Steinring zu erwecken!`;
  }

  hubCallbacks.openModal?.(
    '🧙‍♀️ Oberbibliothekarin Aurelia',
    `<div class="space-y-3 text-xs leading-relaxed text-slate-200">
      <p>„Willkommen zurück in der Bibliothek, <b>${playerState.username || 'Questen'}</b>!“</p>
      <div class="bg-slate-900 border border-amber-400/60 rounded-xl p-3 space-y-1.5 shadow">
        <div class="font-extrabold text-amber-300">${reminderHeadline}</div>
        <div class="text-slate-300">${reminderDetail}</div>
        <div class="pt-1 flex items-center gap-2 text-[11px] font-bold">
          ${[1, 2, 3, 4].map(w => {
            const ok = Boolean(playerState.sacredBooks?.[w]);
            return `<span class="px-2 py-0.5 rounded-lg border ${ok ? 'bg-emerald-950/80 border-emerald-400 text-emerald-300' : 'bg-slate-950 border-slate-700 text-slate-500'}">${ok ? '✓' : '🔒'} Buch ${w}</span>`;
          }).join('')}
        </div>
      </div>
      <p class="text-[11px] text-slate-400">
        ${secretReady
          ? '🔥 <b>Das rote Steinportal rechts ist erwacht!</b> Der Weg zum allerletzten Gegner steht offen!'
          : '🪨 <i>Der dunkelrote Steinring rechts im Boden erwacht erst, wenn Questlord besiegt ist und alle 100 Sterne dieser Klasse vereint sind …</i>'}
      </p>
    </div>`
  );
}

/* ================= INTERAKTIONEN IN DEN AKADEMIE-RÄUMEN ================= */
function interactInHub() {
  if (!HS.active || HS.paused) return;
  const room = HUB_ROOMS[HS.roomId];
  const near = findNearestHubObject(room);
  if (!near) return;

  SoundFX.interact();

  if (near.kind === 'npc') {
    openAureliaReminderModal();
    return;
  }

  if (near.kind === 'book_pedestal') {
    const b = SACRED_BOOKS[near.bookWorld];
    const found = Boolean(playerState.sacredBooks?.[near.bookWorld]);
    hubCallbacks.openModal?.(
      `${b.icon} ${b.name}`,
      `<div class="space-y-2.5 text-xs">
        <div class="p-3 rounded-xl border ${found ? 'bg-emerald-950/60 border-emerald-400 text-emerald-200' : 'bg-slate-900 border-slate-700 text-slate-400'} font-bold">
          ${found ? '✨ Dieses heilige Buch schwebt wieder leuchtend über seinem Steinsockel!' : `🔒 Leer! Wird noch vom Dungeon-Boss in Welt ${near.bookWorld} bewacht.`}
        </div>
        <p class="text-slate-300 leading-relaxed">${b.lore}</p>
      </div>`
    );
    return;
  }

  // LINKES VIOLETTES PORTAL IN DER BIBLIOTHEK -> QUESTLORD (WENN ALLE 4 BÜCHER DA SIND!)
  if (near.kind === 'portal_end') {
    const books = getSacredBooksCount();
    const ready = hasAllSacredBooks();
    const alreadyWon = Boolean(playerState.questlordDefeated);

    hubCallbacks.openModal?.(
      '🟣 Violettes Runen-Portal: Dunkler Magier Questlord',
      `<div class="space-y-3 text-xs">
        <div class="grid grid-cols-4 gap-2">
          ${[1, 2, 3, 4].map(w => {
            const ok = Boolean(playerState.sacredBooks?.[w]);
            return `<div class="p-2 rounded-xl border text-center ${ok ? 'bg-purple-500/20 border-purple-400 text-purple-200' : 'bg-slate-900 border-slate-800 text-slate-500'}">
              <div class="text-lg">${ok ? SACRED_BOOKS[w].icon : '🔒'}</div>
              <div class="text-[10px] font-bold mt-0.5">Buch ${w}</div>
            </div>`;
          }).join('')}
        </div>
        <div class="p-3 rounded-xl border ${ready ? 'bg-purple-950/70 border-purple-400 text-purple-100' : 'bg-slate-900 border-slate-700 text-slate-300'}">
          ${alreadyWon
            ? '🐉 <b>Questlord wurde bereits bezwungen!</b> (Kodex-Drache Lumina wartet im Ankleidezimmer). Du kannst das Portal jederzeit erneut betreten!'
            : ready
            ? '⚡ <b>Alle 4 Heiligen Bücher speisen den Runenkreis!</b> Das linke Portal ist offen – tritt hindurch und stelle dich Questlord!'
            : `🔒 <b>Noch versiegelt (${books}/4 Bücher):</b> Das linke Portal lässt sich erst nutzen, sobald alle vier heiligen Bücher auf ihren Sockeln ruhen!`}
        </div>
        ${(ready || isTeacherMode) ? `
          <button id="btn-launch-questlord" type="button" class="w-full py-3 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-extrabold text-xs sm:text-sm shadow-lg">
            ⚔️ ${ready ? 'Durch das Portal treten (Kampf gegen Questlord)!' : '🛠️ [Lehrer-Modus] Questlord sofort testen'}
          </button>
        ` : ''}
      </div>`
    );

    const launchBtn = document.getElementById('btn-launch-questlord');
    if (launchBtn) {
      launchBtn.onclick = () => {
        document.getElementById('btn-close-modal')?.click();
        pauseAcademyHub(true);
        startFinalBossEncounter('questlord', {
          onExitToHub: () => {
            pauseAcademyHub(false);
            syncHubCompanionAndStats();
            hubCallbacks.updateUI?.();
          }
        });
      };
    }
    return;
  }

  // RECHTES DUNKELROTES STEINPORTAL IN DER BIBLIOTHEK -> INAKTIV BIS ZUM ALLERLETZTEN BOSS!
  if (near.kind === 'portal_secret') {
    const stars = getTotalStarsEarned();
    const qlDone = Boolean(playerState.questlordDefeated);
    const unlocked = isSecretBossUnlocked();
    const alreadyWon = Boolean(playerState.secretBossDefeated);

    hubCallbacks.openModal?.(
      unlocked ? '🔥 Rotes Portal des Ursprungs: Geöffnet!' : '🪨 Erloschener Roter Steinring',
      `<div class="space-y-3 text-xs">
        <p class="text-slate-300 leading-relaxed">
          ${unlocked
            ? 'Der rote Steinring im Boden der Bibliothek lodert vor Energie! Der Weg in den fünften Band zum allerletzten Gegner ist geöffnet!'
            : ' Ein uralter, dunkelroter Portalring aus Stein ist in den Boden eingelassen. Noch liegt er völlig kalt und ohne jeden Effekt da – er öffnet sich erst für die allerletzte Prüfung.'}
        </p>
        <div class="bg-slate-900 border border-slate-700 rounded-xl p-3 space-y-1.5 font-bold">
          <div class="${qlDone ? 'text-emerald-400' : 'text-rose-300'}">${qlDone ? '✓' : '🔒'} Bedingung 1: Questlord durch das linke Portal besiegen</div>
          <div class="${stars >= 100 ? 'text-emerald-400' : 'text-rose-300'}">${stars >= 100 ? '✓' : '🔒'} Bedingung 2: Alle 100 Sterne in den 4 Welten sammeln (${stars} / 100 ⭐)</div>
        </div>
        ${alreadyWon
          ? `<div class="p-2.5 rounded-xl bg-emerald-950/80 border border-emerald-400 text-emerald-200 font-bold text-center">👑 Finale gemeistert! Prestige-Aura & Ehren-Titel sind im Ankleidezimmer freigeschaltet!</div>`
          : ''}
        ${(unlocked || isTeacherMode) ? `
          <button id="btn-launch-paradoxon" type="button" class="w-full py-3 rounded-xl bg-gradient-to-r from-rose-600 via-red-500 to-amber-500 hover:brightness-110 text-white font-extrabold text-xs sm:text-sm shadow-lg">
            🔥 ${unlocked ? 'Rotes Portal betreten (Finaler Boss)!' : '🛠️ [Lehrer-Modus] Finalen Boss sofort testen'}
          </button>
        ` : ''}
      </div>`
    );

    const pBtn = document.getElementById('btn-launch-paradoxon');
    if (pBtn) {
      pBtn.onclick = () => {
        document.getElementById('btn-close-modal')?.click();
        pauseAcademyHub(true);
        startFinalBossEncounter('paradoxon', {
          onExitToHub: () => {
            pauseAcademyHub(false);
            syncHubCompanionAndStats();
            hubCallbacks.updateUI?.();
          }
        });
      };
    }
    return;
  }

  if (near.kind === 'campaign_desk') {
    hubCallbacks.openModal?.(
      '📖 Chronik-Pult der Akademie',
      `<div class="space-y-2.5">
        <button id="hub-btn-grade" class="w-full py-2.5 px-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-extrabold text-xs">
          🏛️ Große Ursprungsbibliothek (Mathe & Physik Kl. 1–12 wechseln)
        </button>
        <button id="hub-btn-replay-story" class="w-full py-2.5 px-3 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-400/60 text-amber-200 font-extrabold text-xs">
          🎬 Prolog-Story & Tutorial (Level 0) spielen
        </button>
        <button id="hub-btn-credits" class="w-full py-2.5 px-3 rounded-xl bg-[#7c4316]/35 hover:bg-[#7c4316]/55 border border-amber-300/60 text-amber-100 font-extrabold text-xs">
          📜 Impressum & Danksagung (Mitwirkende)
        </button>
        <div class="pt-2 border-t border-slate-700">
          <div class="text-xs font-bold text-slate-300 mb-2">🏅 Medaillen-Galerien der 4 Welten:</div>
          <div class="grid grid-cols-2 gap-2">
            ${[1, 2, 3, 4].map(w => `<button data-hub-gal="${w}" class="py-2 px-2.5 rounded-xl bg-purple-900/40 hover:bg-purple-800/50 border border-purple-400/40 text-purple-200 font-bold text-xs">🏅 Welt ${w} Medaillen</button>`).join('')}
          </div>
        </div>
      </div>`
    );
    document.getElementById('hub-btn-grade').onclick = () => hubCallbacks.onOpenCampaignModal?.();
    document.getElementById('hub-btn-replay-story').onclick = () => {
      document.getElementById('btn-close-modal')?.click();
      pauseAcademyHub(true);
      startStoryAndTutorialFlow({
        isReplay: Boolean(playerState.tutorialDone),
        onComplete: () => {
          pauseAcademyHub(false);
          hubCallbacks.updateUI?.();
          setTimeout(() => openAureliaReminderModal(), 220);
        }
      });
    };
    document.getElementById('hub-btn-credits').onclick = () => {
      document.getElementById('btn-close-modal')?.click();
      pauseAcademyHub(true);
      playEndingChronicle('credits', {
        onComplete: () => {
          pauseAcademyHub(false);
          hubCallbacks.updateUI?.();
        }
      });
    };
    document.querySelectorAll('[data-hub-gal]').forEach(b => {
      b.onclick = () => hubCallbacks.onOpenGalleryModal?.(Number(b.dataset.hubGal));
    });
    return;
  }

  if (near.kind === 'settings_desk') {
    hubCallbacks.onOpenSettings?.();
    return;
  }

  if (near.kind === 'wardrobe_station') {
    hubCallbacks.onOpenWardrobe?.();
    return;
  }

  if (near.kind === 'signpost') {
    hubCallbacks.openModal?.(
      '⛲ Marktplatz-Brunnen & Wegweiser',
      `<div class="space-y-2 text-xs text-slate-200">
        <div>⬆️ <b>Norden:</b> Vorraum, Ankleidezimmer & Große Bibliothek</div>
        <div>⬅️ <b>Westen:</b> Rüstkammer & Alchemie-Shop (Rüstungen, Stiefel & Tränke)</div>
        <div>➡️ <b>Osten:</b> Schatz- & Prüfungsgewölbe (Akademie-Truhe, Welt-Lottotruhen & Tägliche Truhe)</div>
        <div>⬇️ <b>Süden:</b> Leuchtendes Welten-Portal hinaus auf die Oberwelt!</div>
      </div>`
    );
    return;
  }

  if (near.kind === 'shop_gear') {
    openV2GearShopModal();
    return;
  }

  if (near.kind === 'shop_potions') {
    openV2PotionShopModal();
    return;
  }

  if (near.kind === 'chest_academy') {
    hubCallbacks.onOpenAcademyChest?.();
    return;
  }

  if (near.kind === 'chest_lotto') {
    openV2WorldLottoChestModal();
    return;
  }

  if (near.kind === 'chest_daily') {
    pauseAcademyHub(true);
    openDailyAndWeeklyChestModal({
      onStateChanged: () => {
        pauseAcademyHub(false);
        hubCallbacks.updateUI?.();
      }
    });
  }
}

/* ================= RAUM 7A: RÜSTUNGS- & STIEFEL-SCHMIEDE ================= */
let activeShopWorldTab = 1;

function openV2GearShopModal(bannerHtml = '') {
  const render = (msg = '') => {
    const gemMeta = getWorldGemMeta(activeShopWorldTab);
    const curGems = getWorldGems(activeShopWorldTab);
    const gemIcon = spriteImg(gemMeta.key, gemMeta.emoji, 'w-4 h-4 inline-block');
    const items = getShopGearForWorld(activeShopWorldTab);

    const worldTabsHtml = [1, 2, 3, 4].map(w => {
      const gm = getWorldGemMeta(w);
      const isAct = activeShopWorldTab === w;
      return `
        <button data-gear-wtab="${w}" class="p-2 rounded-xl border text-xs font-extrabold flex items-center justify-between gap-1 transition ${
          isAct ? `bg-slate-800 ${gm.borderClass} ${gm.textClass} shadow` : 'bg-slate-950/70 border-slate-800 text-slate-400 hover:bg-slate-900'
        }">
          <span>Welt ${w}</span>
          <span class="inline-flex items-center gap-1">${spriteImg(gm.key, gm.emoji, 'w-3.5 h-3.5')}${getWorldGems(w)}</span>
        </button>
      `;
    }).join('');

    const cardsHtml = items.map(item => {
      const owned = hasGear(item.id);
      const equipped = playerState.equippedGear?.[item.slot] === item.id;
      const canBuy = !owned && curGems >= item.price;

      return `
        <div class="p-3 rounded-xl border ${owned ? 'bg-emerald-950/35 border-emerald-500/40' : 'bg-slate-900/90 border-slate-700'} flex items-center justify-between gap-3">
          <div class="flex items-center gap-3 min-w-0">
            <div class="w-10 h-10 rounded-xl bg-slate-950 border border-white/10 flex items-center justify-center shrink-0">${gearIconHtml(item, 'w-7 h-7')}</div>
            <div class="min-w-0">
              <div class="font-extrabold text-xs sm:text-sm text-white truncate">
                ${item.name}
                <span class="text-[10px] uppercase px-1.5 py-0.5 rounded bg-slate-800 text-amber-300 ml-1">${item.slot === 'armor' ? 'Rüstung' : 'Stiefel'}</span>
              </div>
              <div class="text-xs text-emerald-300 leading-snug">${item.desc}</div>
            </div>
          </div>
          ${
            owned
              ? `<button data-shop-equip="${item.id}" class="px-3 py-1.5 rounded-lg font-extrabold text-xs shrink-0 ${
                  equipped ? 'bg-amber-400 text-slate-950' : 'bg-slate-800 hover:bg-slate-700 text-emerald-300 border border-emerald-500/40'
                }">${equipped ? '✓ Aktiv' : 'Anlegen'}</button>`
              : `<button data-shop-buy-gear="${item.id}" ${canBuy ? '' : 'disabled'} class="min-w-[82px] px-3 py-1.5 rounded-lg font-extrabold text-xs flex items-center justify-center gap-1.5 shrink-0 ${
                  canBuy ? 'bg-sky-600 hover:bg-sky-500 text-white' : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                }">${gemIcon}<span>${item.price}</span></button>`
          }
        </div>
      `;
    }).join('');

    hubCallbacks.openModal?.(
      '🛡️ Meisterschmied Gorin • Rüstungen & Stiefel',
      `<div class="space-y-3 max-h-[75vh] overflow-y-auto pr-1">
        <p class="text-xs text-slate-300">Wähle eine Welt-Währung! Gekaufte Rüstungen & Stiefel siehst du sofort live an <b>Questen</b> (Waffen & Ringe droppen aus Boss-Truhen).</p>
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-1.5">${worldTabsHtml}</div>
        ${msg}
        <div class="space-y-2">${cardsHtml}</div>
      </div>`
    );

    document.querySelectorAll('[data-gear-wtab]').forEach(b => {
      b.onclick = () => { activeShopWorldTab = Number(b.dataset.gearWtab); render(); };
    });

    document.querySelectorAll('[data-shop-buy-gear]').forEach(b => {
      b.onclick = () => {
        const item = items.find(x => x.id === b.dataset.shopBuyGear);
        if (!item || hasGear(item.id) || !spendWorldGems(activeShopWorldTab, item.price)) return;
        unlockGear(item.id);
        equipGearItem(item.id);
        SoundFX.chest();
        hubCallbacks.updateUI?.();
        render(`<div class="p-2.5 rounded-xl bg-emerald-950/80 border border-emerald-400 text-emerald-200 text-xs font-bold">🌟 ${item.name} gekauft und direkt angelegt!</div>`);
      };
    });

    document.querySelectorAll('[data-shop-equip]').forEach(b => {
      b.onclick = () => {
        equipGearItem(b.dataset.shopEquip);
        SoundFX.interact();
        hubCallbacks.updateUI?.();
        render();
      };
    });
  };

  render(bannerHtml);
}

/* ================= RAUM 7B: ALCHEMIE-SHOP ================= */
let activePotionPayWorld = 1;
const POTION_SPRITES = {
  potion_heal: 'icon_potion_heal',
  potion_mana: 'icon_potion_mana',
  potion_shield: 'icon_potion_shield',
  potion_hourglass: 'icon_hourglass',
  potion_scroll: 'icon_scroll'
};

function openV2PotionShopModal() {
  const render = (msg = '') => {
    const gemMeta = getWorldGemMeta(activePotionPayWorld);
    const curGems = getWorldGems(activePotionPayWorld);
    const gemIcon = spriteImg(gemMeta.key, gemMeta.emoji, 'w-4 h-4 inline-block');

    const payTabsHtml = [1, 2, 3, 4].map(w => {
      const gm = getWorldGemMeta(w);
      const act = activePotionPayWorld === w;
      return `
        <button data-pot-payw="${w}" class="p-1.5 rounded-xl border text-xs font-extrabold flex items-center justify-center gap-1 ${
          act ? `bg-slate-800 ${gm.borderClass} ${gm.textClass}` : 'bg-slate-950/70 border-slate-800 text-slate-400'
        }">
          ${spriteImg(gm.key, gm.emoji, 'w-3.5 h-3.5')}<span>${getWorldGems(w)}</span>
        </button>
      `;
    }).join('');

    const listHtml = POTION_CATALOG.map(p => {
      const cur = getPotionCount(p.id);
      const cap = getPotionLimit(p.id);
      const hasRoom = canCarryMorePotion(p.id, 1);
      const canBuy = hasRoom && curGems >= p.price;

      return `
        <div class="p-3 rounded-xl bg-slate-900/90 border border-slate-700 flex items-center justify-between gap-3">
          <div class="flex items-center gap-3 min-w-0">
            ${spriteImg(POTION_SPRITES[p.id], p.icon, 'w-8 h-8 shrink-0')}
            <div class="min-w-0">
              <div class="font-bold text-xs sm:text-sm text-white flex flex-wrap items-center gap-x-2 gap-y-1">
                <span>${p.name}</span>
                <span class="text-[10px] px-2 py-0.5 rounded-full font-extrabold whitespace-nowrap shrink-0 ${hasRoom ? 'bg-slate-800 text-amber-300' : 'bg-amber-500/20 text-amber-200 border border-amber-400/50'}">
                  Tasche: ${cur}/${cap}
                </span>
              </div>
              <div class="text-[11px] text-slate-400 leading-snug">${p.effect}</div>
            </div>
          </div>
          <button data-buy-v2-pot="${p.id}" ${canBuy ? '' : 'disabled'} class="min-w-[82px] px-3 py-1.5 rounded-lg font-extrabold text-xs flex items-center justify-center gap-1.5 shrink-0 ${
            !hasRoom
              ? 'bg-slate-800 text-amber-300/80 cursor-not-allowed'
              : canBuy
              ? 'bg-emerald-600 hover:bg-emerald-500 text-white'
              : 'bg-slate-800 text-slate-500 cursor-not-allowed'
          }">
            ${!hasRoom ? 'Tasche voll' : `${gemIcon}<span>${p.price}</span>`}
          </button>
        </div>
      `;
    }).join('');

    hubCallbacks.openModal?.(
      '🧪 Alchemistin Lyra • Reisevorräte',
      `<div class="space-y-3 max-h-[75vh] overflow-y-auto pr-1">
        <div class="bg-slate-950/80 border border-emerald-500/30 p-2.5 rounded-xl text-[11px] text-slate-300">
          💡 <b>Tragelimit (Basis: 1 pro Sorte):</b> Rüste bestimmte Stiefel, Ringe, Auren oder Titel aus, um deine Taschenplätze auf 2 oder mehr zu erhöhen! Wähle oben, mit welchem Welt-Edelstein du bezahlst:
        </div>
        <div class="grid grid-cols-4 gap-1.5">${payTabsHtml}</div>
        ${msg}
        <div class="space-y-2">${listHtml}</div>
      </div>`
    );

    document.querySelectorAll('[data-pot-payw]').forEach(b => {
      b.onclick = () => { activePotionPayWorld = Number(b.dataset.potPayw); render(); };
    });

    document.querySelectorAll('[data-buy-v2-pot]').forEach(b => {
      b.onclick = () => {
        const pDef = POTION_CATALOG.find(x => x.id === b.dataset.buyV2Pot);
        if (!pDef || !canCarryMorePotion(pDef.id, 1)) return;
        if (!spendWorldGems(activePotionPayWorld, pDef.price)) return;
        addPotion(pDef.id, 1, null, { respectCap: true });
        SoundFX.pickup();
        hubCallbacks.updateUI?.();
        render(`<div class="p-2 rounded-xl bg-emerald-950/80 border border-emerald-500/50 text-emerald-200 text-xs font-bold">✅ 1× ${pDef.name} eingepackt!</div>`);
      };
    });
  };

  render();
}

/* ================= RAUM 8B: DIE 4 WELT-LOTTOTRUHEN (MIT PFLICHT-FRAGE & TROSTPREIS) ================= */
let activeLottoWorld = 1;
const LOTTO_CHEST_COST = 100;
let lottoReadTimer = null;

function clearLottoReadTimer() {
  if (lottoReadTimer) {
    clearInterval(lottoReadTimer);
    lottoReadTimer = null;
  }
}

function openV2WorldLottoChestModal() {
  const render = (bannerHtml = '') => {
    clearLottoReadTimer();
    const wId = activeLottoWorld;
    const gemMeta = getWorldGemMeta(wId);
    const curGems = getWorldGems(wId);
    const wData = playerState.worldsData[wId];
    const wPet = WORLD_CONTENT[wId]?.pet;
    const hasPet = Boolean(wData.pet);
    const chestTrophyId = `t${wId}_chest`;
    const hasChestTrophy = (wData.medals || []).includes(chestTrophyId);
    const canOpen = curGems >= LOTTO_CHEST_COST;
    const pityRem = Math.max(1, 5 - (wData.pityCount || 0));

    const tabsHtml = [1, 2, 3, 4].map(w => {
      const gm = getWorldGemMeta(w);
      const act = wId === w;
      const petOwned = Boolean(playerState.worldsData[w]?.pet);
      const certOwned = (playerState.worldsData[w]?.medals || []).includes(`t${w}_chest`);
      return `
        <button data-lotto-w="${w}" class="p-2 rounded-xl border text-xs font-extrabold flex flex-col items-center gap-0.5 transition ${
          act ? `bg-slate-800 ${gm.borderClass} ${gm.textClass} shadow` : 'bg-slate-950/70 border-slate-800 text-slate-400 hover:bg-slate-900'
        }">
          <span>Welt ${w} ${petOwned ? '🐾' : ''}${certOwned ? '📜' : ''}</span>
          <span class="inline-flex items-center gap-1">${spriteImg(gm.key, gm.emoji, 'w-3.5 h-3.5')}${getWorldGems(w)}</span>
        </button>
      `;
    }).join('');

    hubCallbacks.openModal?.(
      '🎲 Goldene Welt-Lottotruhen (Begleiter-Gewölbe)',
      `<div class="space-y-3.5">
        <div class="grid grid-cols-4 gap-1.5">${tabsHtml}</div>
        ${bannerHtml}
        <div class="p-4 rounded-2xl bg-slate-900 border border-amber-400/50 text-center space-y-3">
          <div class="text-xs font-extrabold uppercase text-amber-300">Welt ${wId} • Hauptgewinne der Goldtruhe:</div>
          <div class="flex items-center justify-center gap-3">
            ${spriteImg(wPet.id, wPet.icon, 'w-12 h-12 shrink-0')}
            <div class="text-left">
              <div class="font-extrabold text-sm text-white">${wPet.name} ${hasPet ? '<span class="text-emerald-400 text-xs">(✓ Im Besitz)</span>' : ''}</div>
              <div class="text-xs text-slate-300">${wPet.effect}</div>
              ${!hasPet ? `<div class="text-[11px] text-amber-300 font-bold mt-0.5">🐾 25 % Chance bei richtiger Antwort (in max. ${pityRem} gelösten Truhen garantiert!)</div>` : ''}
            </div>
          </div>

          <div class="flex items-center justify-between gap-2 bg-purple-950/40 border border-purple-400/40 rounded-xl px-3 py-2 text-left">
            <div class="flex items-center gap-2.5 min-w-0">
              ${spriteImg('trophy_chest', '📜', 'w-7 h-7 shrink-0')}
              <div class="min-w-0">
                <div class="font-extrabold text-xs text-purple-200 truncate">
                  Sammler-Urkunde: Glücks-Gelehrter
                  ${hasChestTrophy ? '<span class="text-emerald-400 ml-1">(✓ Erhalten)</span>' : ''}
                </div>
                <div class="text-[11px] text-slate-300">
                  ${hasChestTrophy
                    ? `Medaille für Welt ${wId} ist bereits in deiner Galerie!`
                    : hasPet
                    ? `📜 25 % Chance bei richtiger Antwort (in max. ${pityRem} gelösten Truhen garantiert!)`
                    : '📜 25 % Chance bei richtiger Antwort (+ 5er-Garantie nach dem Begleiter)'}
                </div>
              </div>
            </div>
          </div>

          <div class="text-[11px] text-slate-300 bg-slate-950/80 border border-slate-800 rounded-xl p-2">
            🧠 <b>Goldenes Rätselschloss:</b> Zahle <b>${LOTTO_CHEST_COST} ${gemMeta.name}</b> und löse eine Fachfrage aus Welt ${wId}! <span class="text-slate-400">(Bei falscher Antwort geht der Einsatz verloren, du erhältst aber einen Trostpreis.)</span>
          </div>

          <button id="btn-roll-world-lotto" ${canOpen ? '' : 'disabled'} class="w-full py-3 px-4 rounded-xl font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2 transition ${
            canOpen ? 'bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-lg' : 'bg-slate-800 text-slate-500 cursor-not-allowed'
          }">
            ${spriteImg(gemMeta.key, gemMeta.emoji, 'w-4 h-4 shrink-0')}
            <span class="whitespace-nowrap">${LOTTO_CHEST_COST} ${gemMeta.name} • Goldtruhe knacken!</span>
          </button>
        </div>
      </div>`
    );

    document.querySelectorAll('[data-lotto-w]').forEach(b => {
      b.onclick = () => { activeLottoWorld = Number(b.dataset.lottoW); render(); };
    });

    const rollBtn = document.getElementById('btn-roll-world-lotto');
    if (rollBtn && canOpen) {
      rollBtn.onclick = () => startLottoChestQuiz(wId);
    }
  };

  const startLottoChestQuiz = (wId) => {
    clearLottoReadTimer();
    if (!spendWorldGems(wId, LOTTO_CHEST_COST)) return;
    SoundFX.interact();
    hubCallbacks.updateUI?.();

    const gemMeta = getWorldGemMeta(wId);
    const pool = WORLD_CONTENT[wId]?.questions || [];
    const qObj = pool[Math.floor(Math.random() * pool.length)] || pool[0];
    if (!qObj) {
      resolveLottoQuizOutcome(wId, true);
      return;
    }

    const opts = qObj.options.map((text, idx) => ({ text, isCorrect: idx === qObj.correct }));
    for (let i = opts.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [opts[i], opts[j]] = [opts[j], opts[i]];
    }

    const READ_SEC = 5;
    let inputLocked = true;
    let answered = false;

    const optsHtml = ['A', 'B', 'C', 'D'].map((letter, idx) => `
      <button type="button" data-lotto-opt="${idx}" disabled
        class="quiz-option w-full p-2.5 flex items-start gap-2.5 text-xs sm:text-sm text-slate-100 opacity-50 cursor-not-allowed">
        <span class="font-pixel text-[9px] px-2 py-1 rounded bg-slate-800 border border-slate-600 text-amber-300 shrink-0">${letter}</span>
        <span>${opts[idx].text}</span>
      </button>
    `).join('');

    hubCallbacks.openModal?.(
      `🔐 Goldtruhen-Prüfung (Welt ${wId} • -${LOTTO_CHEST_COST} ${gemMeta.name})`,
      `<div id="lotto-quiz-scroll-wrap" class="space-y-3">
        <button id="btn-lotto-open-reward" type="button" class="hidden w-full py-3.5 px-5 rounded-xl font-extrabold text-sm sm:text-base tracking-wide shadow-lg"></button>

        <div class="flex items-center justify-between bg-slate-950/90 px-3 py-2 rounded-xl border ${gemMeta.borderClass} text-xs">
          <span class="text-amber-300 font-bold">🧰 Einsatz bezahlt – knacke das Schloss!</span>
          <span class="inline-flex items-center gap-1 font-extrabold ${gemMeta.textClass}">
            ${spriteImg(gemMeta.key, gemMeta.emoji, 'w-3.5 h-3.5')} ${getWorldGems(wId)}
          </span>
        </div>

        <div class="bg-[#151926] border-2 border-slate-700 rounded-xl p-3 font-bold text-xs sm:text-sm text-white leading-relaxed">
          ${qObj.q}
        </div>

        <div id="lotto-opts-wrap" class="space-y-2">${optsHtml}</div>

        <div id="lotto-read-notice" class="bg-amber-950/80 border border-amber-400/50 text-amber-200 rounded-xl px-3 py-2 text-xs font-bold flex items-center justify-between">
          <span>⏳ Erst in Ruhe lesen – Antworten gesperrt …</span>
          <span id="lotto-read-sec" class="font-mono text-amber-300">${READ_SEC}s</span>
        </div>

        ${qObj.hint ? `
          <div id="lotto-hint-box" class="hidden bg-sky-950/80 border border-sky-400/50 text-sky-200 p-2.5 rounded-xl text-xs">
            💡 <b>Denkanstoß:</b> ${qObj.hint}
          </div>
          <button id="btn-lotto-hint" type="button" class="text-xs text-sky-400 hover:text-sky-300 underline font-semibold">
            💡 Kleinen Denkanstoß anzeigen
          </button>
        ` : ''}

        <div id="lotto-feedback-box" class="hidden rounded-xl p-3 border-2 text-xs space-y-1"></div>
      </div>`
    );

    const hintBtn = document.getElementById('btn-lotto-hint');
    if (hintBtn) {
      hintBtn.onclick = () => {
        hintBtn.classList.add('hidden');
        document.getElementById('lotto-hint-box')?.classList.remove('hidden');
      };
    }

    const optBtns = Array.from(document.querySelectorAll('[data-lotto-opt]'));
    let remMs = READ_SEC * 1000;
    lottoReadTimer = setInterval(() => {
      const notice = document.getElementById('lotto-read-notice');
      if (!notice) { clearLottoReadTimer(); return; }
      remMs -= 200;
      const secEl = document.getElementById('lotto-read-sec');
      if (remMs > 0) {
        if (secEl) secEl.textContent = `${Math.ceil(remMs / 1000)}s`;
      } else {
        clearLottoReadTimer();
        inputLocked = false;
        notice.remove();
        optBtns.forEach(b => {
          if (!answered) {
            b.disabled = false;
            b.classList.remove('opacity-50', 'cursor-not-allowed');
          }
        });
      }
    }, 200);

    optBtns.forEach((btn, idx) => {
      btn.onclick = () => {
        if (inputLocked || answered) return;
        answered = true;
        clearLottoReadTimer();

        const isCorrect = opts[idx].isCorrect;
        optBtns.forEach((b, i) => {
          b.disabled = true;
          if (opts[i].isCorrect) b.classList.add('correct');
        });
        if (!isCorrect) btn.classList.add('wrong');

        if (isCorrect) SoundFX.correct();
        else SoundFX.wrong();

        const fb = document.getElementById('lotto-feedback-box');
        const nextBtn = document.getElementById('btn-lotto-open-reward');
        hintBtn?.classList.add('hidden');

        fb.className = isCorrect
          ? 'rounded-xl p-3 border-2 bg-emerald-950/85 border-emerald-400 text-emerald-100 text-xs space-y-1'
          : 'rounded-xl p-3 border-2 bg-rose-950/85 border-rose-400 text-rose-100 text-xs space-y-1';
        fb.innerHTML = `
          <div class="font-extrabold ${isCorrect ? 'text-emerald-300' : 'text-rose-300'}">
            ${isCorrect ? '✅ SCHLOSS GEKNACKT! Die Goldtruhe öffnet sich!' : '❌ LEIDER FALSCH! Das Goldschloss klemmt – aber du erhältst einen Trostpreis:'}
          </div>
          ${qObj.explanation ? `<div>📘 <b>Merksatz:</b> ${qObj.explanation}</div>` : ''}
        `;
        fb.classList.remove('hidden');

        nextBtn.className = isCorrect
          ? 'w-full py-3.5 px-5 rounded-xl bg-gradient-to-r from-emerald-400 via-amber-300 to-emerald-400 hover:brightness-110 text-slate-950 font-extrabold text-sm sm:text-base tracking-wide border-2 border-white shadow-[0_0_22px_rgba(52,211,153,0.85)] animate-pulse flex items-center justify-center gap-2 cursor-pointer transition'
          : 'w-full py-3.5 px-5 rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 hover:brightness-110 text-slate-950 font-extrabold text-sm sm:text-base tracking-wide border-2 border-amber-100 shadow-[0_0_18px_rgba(251,191,36,0.7)] animate-pulse flex items-center justify-center gap-2 cursor-pointer transition';
        nextBtn.innerHTML = isCorrect
          ? '<span>🌟</span><span>RICHTIG! GOLDTRUHE ÖFFNEN ▶</span>'
          : '<span>🎁</span><span>TROSTPREIS EINSAMMELN ▶</span>';
        nextBtn.classList.remove('hidden');

        // Scrollt das Modal auf dem Smartphone direkt nach oben zum blinkenden Button
        let el = document.getElementById('lotto-quiz-scroll-wrap');
        while (el && el !== document.body) {
          if (el.scrollTop > 0) el.scrollTop = 0;
          el = el.parentElement;
        }

        nextBtn.onclick = () => resolveLottoQuizOutcome(wId, isCorrect);
      };
    });
  };

  const resolveLottoQuizOutcome = (wId, isCorrect) => {
    const gemMeta = getWorldGemMeta(wId);
    const wData = playerState.worldsData[wId];
    const wPet = WORLD_CONTENT[wId]?.pet;
    const hasPet = Boolean(wData.pet);
    const chestTrophyId = `t${wId}_chest`;
    const hasChestTrophy = (wData.medals || []).includes(chestTrophyId);
    let anim;

    if (!isCorrect) {
      const wantScrollFirst = Math.random() < 0.22;
      const order = wantScrollFirst
        ? ['potion_scroll', 'potion_heal', 'potion_mana', 'potion_shield', 'potion_hourglass']
        : ['potion_heal', 'potion_mana', 'potion_shield', 'potion_scroll', 'potion_hourglass'];
      const fitPid = order.find(pid => canCarryMorePotion(pid, 1));

      if (fitPid) {
        const pDef = POTION_CATALOG.find(p => p.id === fitPid);
        addPotion(fitPid, 1);
        anim = {
          tier: 'wood',
          badge: '🪵 TROSTPREIS-TRUHE',
          itemHtml: spriteImg(POTION_SPRITES[fitPid], pDef?.icon || '🧪', 'w-14 h-14'),
          title: `1× ${pDef?.name || 'Reise-Trank'} erhalten!`,
          subtitle: 'Dein Einsatz ging verloren, aber dieser Vorrat stärkt dich für die nächste Runde!',
          isJackpot: false
        };
      } else {
        addWorldGems(wId, 15);
        anim = {
          tier: 'wood',
          badge: '🪵 TROSTPREIS (TRANKGÜRTEL VOLL)',
          itemHtml: spriteImg(gemMeta.key, gemMeta.emoji, 'w-13 h-13'),
          title: `+15 ${gemMeta.name} zurückerhalten!`,
          subtitle: 'Da dein Trankgürtel bereits komplett voll ist, gab es Edelsteine als Trostpreis!',
          isJackpot: false
        };
      }
    } else {
      wData.pityCount = (wData.pityCount || 0) + 1;
      const winPet = !hasPet && (wData.pityCount >= 5 || Math.random() < 0.25);
      const winChestTrophy = !winPet && !hasChestTrophy && ((hasPet && wData.pityCount >= 5) || Math.random() < 0.25);

      if (winPet) {
        wData.pet = wPet.id;
        wData.pityCount = 0;
        unlockTrophy(wId, 'pet');
        anim = {
          tier: 'gold',
          badge: `🐾 HAUPTGEWINN WELT ${wId}!`,
          itemHtml: spriteImg(wPet.id, wPet.icon, 'w-16 h-16'),
          title: `${wPet.name} freigeschaltet!`,
          subtitle: `${wPet.effect} (Im Ankleidezimmer ausrüstbar!)`,
          isJackpot: true
        };
      } else if (winChestTrophy) {
        wData.pityCount = 0;
        const unlocked = unlockTrophy(wId, 'chest');
        const tDef = unlocked.find(t => t.code === 'chest') || unlocked[0] || {
          name: 'Glücks-Gelehrter',
          desc: `Geheime Sammler-Urkunde aus Welt ${wId} erhalten!`
        };
        const masterBonusText = hasAllMedals(wId)
          ? ` 🏆 ALLE 10 TROPHÄEN KOMPLETT: Ab sofort doppelte ${gemMeta.name} in Welt ${wId}!`
          : '';
        anim = {
          tier: 'gold',
          badge: `📜 SELTENE AUSZEICHNUNG (WELT ${wId})!`,
          itemHtml: spriteImg('trophy_chest', '📜', 'w-14 h-14'),
          title: `${tDef.name} freigeschaltet!`,
          subtitle: `${tDef.desc}${masterBonusText}`,
          isJackpot: true
        };
      } else if (canCarryMorePotion('potion_scroll', 1) && Math.random() < 0.5) {
        addPotion('potion_scroll', 1);
        anim = {
          tier: 'gold',
          badge: '📜 SELTENER JOKER-SCHATZ!',
          itemHtml: spriteImg('icon_scroll', '📜', 'w-14 h-14'),
          title: '1× Schriftrolle der Weisheit',
          subtitle: 'Direkt in deinen Trankgürtel gelegt!',
          isJackpot: true
        };
      } else {
        const freePot = ['potion_shield', 'potion_hourglass', 'potion_heal', 'potion_mana'].find(pid => canCarryMorePotion(pid, 1));
        addWorldGems(wId, 35);
        if (freePot) {
          const pDef = POTION_CATALOG.find(p => p.id === freePot);
          addPotion(freePot, 1);
          anim = {
            tier: 'gold',
            badge: '🛡️ GOLDENES SCHATZPAKET',
            itemHtml: spriteImg(POTION_SPRITES[freePot], pDef?.icon || '🛡️', 'w-14 h-14'),
            title: `1× ${pDef?.name || 'Elixier'} & +35 ${gemMeta.name}`,
            subtitle: 'Starker Vorrat für deine nächste Expedition!'
          };
        } else {
          addWorldGems(wId, 10);
          anim = {
            tier: 'gold',
            badge: '💎 EDELSTEIN-SCHATZ (TASCHEN VOLL)',
            itemHtml: spriteImg(gemMeta.key, gemMeta.emoji, 'w-14 h-14'),
            title: `+45 ${gemMeta.name} zurückgewonnen!`,
            subtitle: 'Da dein Trankgürtel bereits voll ist, gab es einen großen Edelstein-Bonus!'
          };
        }
      }
    }

    saveState();
    hubCallbacks.updateUI?.();
    playChestOpeningAnimation({
      ...anim,
      soundFX: SoundFX,
      onComplete: () => render()
    });
  };

  render();
}

/* ================= LOOP & 16-BIT-RAUM-RENDERING ================= */
function hubLoop() {
  if (HS.active && !HS.paused) {
    HS.tick++;
    const p = HS.player;
    const room = HUB_ROOMS[HS.roomId] || HUB_ROOMS.library;
    if (p.gateCd > 0) p.gateCd--;
    if (p.stepCd > 0) p.stepCd--;

    let dx = 0, dy = 0;
    if (hubKeys['ArrowUp'] || hubKeys['KeyW']) dy -= 1;
    if (hubKeys['ArrowDown'] || hubKeys['KeyS']) dy += 1;
    if (hubKeys['ArrowLeft'] || hubKeys['KeyA']) dx -= 1;
    if (hubKeys['ArrowRight'] || hubKeys['KeyD']) dx += 1;

    if (hubJoy.active && (Math.abs(hubJoy.vx) > 0.05 || Math.abs(hubJoy.vy) > 0.05)) {
      dx = hubJoy.vx;
      dy = hubJoy.vy;
    }

    p.isMoving = Boolean(dx || dy);
    if (p.isMoving) {
      const heroStats = getActiveHeroStats();
      const spd = 2.55 * (1 + Math.min(0.45, (heroStats.speedPct || 0) / 100));
      const len = Math.hypot(dx, dy);
      dx = (dx / len) * spd;
      dy = (dy / len) * spd;
      if (Math.abs(dx) > 0.05) p.facing = dx < 0 ? 'left' : 'right';

      if (canWalkHub(room, p.x + dx, p.y)) p.x += dx;
      if (canWalkHub(room, p.x, p.y + dy)) p.y += dy;
      p.x = Math.max(8, Math.min(GRID * TILE - 8, p.x));
      p.y = Math.max(18, Math.min(GRID * TILE - 8, p.y));
      p.animPos += 0.22;
      if (p.stepCd === 0) { SoundFX.step(); p.stepCd = 16; }
      checkHubDoorTransitions();
    } else {
      p.animPos += 0.11;
    }

    if (HS.pet) {
      const tx = p.x + (p.facing === 'right' ? -26 : 26);
      const ty = p.y + 6;
      const ddx = tx - HS.pet.x, ddy = ty - HS.pet.y;
      if (Math.hypot(ddx, ddy) > 3.5) {
        HS.pet.x += ddx * 0.12;
        HS.pet.y += ddy * 0.12;
        HS.pet.facing = p.x >= HS.pet.x ? 'right' : 'left';
        HS.pet.animPos += 0.26;
      } else {
        HS.pet.facing = p.facing;
        HS.pet.animPos += 0.14;
      }
    }
  }

  if (HS.active) renderHubCanvas();
  requestAnimationFrame(hubLoop);
}

function drawHubBadge(ctx, x, y, text, color = '#fde047', { compact = false, alpha = 0.88 } = {}) {
  ctx.save();
  const clean = String(text || '').replace(/\uFE0F/g, '');
  ctx.font = compact
    ? 'bold 9px -apple-system, BlinkMacSystemFont, "Inter", sans-serif'
    : 'bold 10px -apple-system, BlinkMacSystemFont, "Inter", sans-serif';
  const padX = compact ? 5 : 7;
  const h = compact ? 14 : 16;
  const w = Math.ceil(ctx.measureText(clean).width) + padX * 2;
  const bx = Math.round(Math.max(4, Math.min(416 - w - 4, x - w / 2)));
  const by = Math.round(Math.max(4, y - h));

  // Abgerundetes, kompaktes RPG-Pill statt klobigem Kasten
  ctx.globalAlpha = alpha;
  ctx.fillStyle = '#0f172a';
  ctx.beginPath();
  if (ctx.roundRect) ctx.roundRect(bx, by, w, h, 5);
  else ctx.rect(bx, by, w, h);
  ctx.fill();

  ctx.globalAlpha = 1;
  ctx.strokeStyle = color;
  ctx.lineWidth = 1;
  ctx.stroke();

  ctx.fillStyle = color;
  ctx.textBaseline = 'middle';
  ctx.fillText(clean, bx + padX, by + h / 2 + 0.5);
  ctx.restore();
}

function renderHubCanvas() {
  const canvas = document.getElementById('hubCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const room = HUB_ROOMS[HS.roomId] || HUB_ROOMS.library;
  const bgImg = HubRoomImages.byRoom[room.id];

  // 1. HINTERGRUNDBILD DES RAUMS
  if (bgImg) {
    ctx.imageSmoothingEnabled = true;
    ctx.drawImage(bgImg, 0, 0, 416, 416);
  } else {
    ctx.imageSmoothingEnabled = false;
    ctx.fillStyle = '#1e2434';
    ctx.fillRect(0, 0, 416, 416);
  }
  ctx.imageSmoothingEnabled = false;

  // 2. DEZENTE, KOMPAKTE TÜR-WEGWEISER AN DEN RÄNDERN
  if (room.doors.N) drawHubBadge(ctx, 208, 24, room.doors.N.label, '#93c5fd', { compact: true, alpha: 0.78 });
  if (room.doors.S) drawHubBadge(ctx, 208, 410, room.doors.S.label, room.doors.S.to === 'OVERWORLD' ? '#4ade80' : '#93c5fd', { compact: true, alpha: 0.82 });
  if (room.doors.W) {
    const wy = room.westDoorY ? Math.round((room.westDoorY[0] + room.westDoorY[1]) / 2) - 22 : 186;
    drawHubBadge(ctx, 36, wy, room.doors.W.label, '#93c5fd', { compact: true, alpha: 0.78 });
  }
  if (room.doors.E) {
    const markDaily = room.id === 'market' && isAnyDailyOrWeeklyReady();
    const eastLabel = markDaily ? '❗ Truhen ▶' : room.doors.E.label;
    const ey = room.eastDoorY ? Math.round((room.eastDoorY[0] + room.eastDoorY[1]) / 2) - 22 : 186;
    drawHubBadge(ctx, 378, ey, eastLabel, markDaily ? '#4ade80' : '#93c5fd', { compact: true, alpha: 0.82 });
  }

  // 3. OBJEKTE & PROXIMITY-SCHILDER
  const nearObj = findNearestHubObject(room);

  room.objects.forEach(obj => {
    const { ox, oy } = getObjCoords(obj);
    const isNear = Boolean(nearObj && nearObj.id === obj.id);
    let badgeY = oy - 28;
    let labelText = obj.prompt;
    let isNpc = false;
    let attentionDot = null;

    if (obj.kind === 'npc' || obj.kind.startsWith('shop_')) {
      isNpc = true;
      const frames = CutSprites[`${obj.sprite}_frames`];
      // Aurelia (obj.kind === 'npc') nutzt die ruhige 2-Frame-Stehbewegung aus dem Tutorial (% 2)
      const frameCount = obj.kind === 'npc' ? Math.min(2, frames?.length || 1) : (frames?.length || 1);
      const animDiv = obj.kind === 'npc' ? 28 : 26;
      const spr = frames?.length
        ? frames[Math.floor(HS.tick / animDiv) % Math.max(1, frameCount)]
        : CutSprites[obj.sprite];

      if (spr) {
        if (obj.kind.startsWith('shop_')) {
          ctx.save();
          ctx.beginPath();
          ctx.rect(ox - 28, oy - 40, 56, 40);
          ctx.clip();
          ctx.drawImage(spr, ox - 22, oy - 36, 44, 48);
          ctx.restore();
        } else {
          ctx.drawImage(spr, ox - 22, oy - 34, 44, 48);
        }
      }
      badgeY = oy - 38;
    } else if (obj.kind === 'book_pedestal') {
      const hasBook = Boolean(playerState.sacredBooks?.[obj.bookWorld]);
      const col = SACRED_BOOKS[obj.bookWorld].color;
      const bob = Math.sin(HS.tick * 0.09 + obj.bookWorld) * 3.5;

      if (hasBook) {
        const croppedBook = QuestlordSprites.books?.[obj.bookWorld - 1];
        ctx.save();
        ctx.fillStyle = col;
        ctx.globalAlpha = 0.30;
        ctx.beginPath();
        ctx.arc(ox, oy - 18 + bob, 18, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;

        if (croppedBook) {
          ctx.imageSmoothingEnabled = true;
          const h = 30;
          const w = Math.round(h * (croppedBook.width / Math.max(1, croppedBook.height)));
          ctx.drawImage(croppedBook, Math.round(ox - w / 2), Math.round(oy - 18 - h / 2 + bob), w, h);
          ctx.imageSmoothingEnabled = false;
        }
        ctx.restore();
      } else {
        ctx.save();
        ctx.fillStyle = 'rgba(192, 132, 252, 0.16)';
        ctx.beginPath();
        ctx.arc(ox, oy - 12 + bob * 0.5, 9, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      badgeY = oy - 34;
    } else if (obj.kind === 'portal_end') {
      const books = getSacredBooksCount();
      const ready = hasAllSacredBooks();
      if (ready) {
        ctx.save();
        const pulse = 0.24 + Math.sin(HS.tick * 0.11) * 0.12;
        const g = ctx.createRadialGradient(ox, oy, 6, ox, oy, 54);
        g.addColorStop(0, `rgba(216, 180, 254, ${pulse + 0.2})`);
        g.addColorStop(1, 'rgba(147, 51, 234, 0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(ox, oy, 54, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
        labelText = 'Questlord';
        attentionDot = '#c084fc';
      } else {
        labelText = `${books}/4 Bücher`;
      }
      badgeY = oy - 42;
    } else if (obj.kind === 'portal_secret') {
      const unlocked = isSecretBossUnlocked();
      if (unlocked) {
        ctx.save();
        const pulse = 0.32 + Math.sin(HS.tick * 0.13) * 0.14;
        const g = ctx.createRadialGradient(ox, oy, 4, ox, oy, 54);
        g.addColorStop(0, `rgba(254, 202, 202, ${pulse + 0.25})`);
        g.addColorStop(0.55, `rgba(225, 29, 72, ${pulse})`);
        g.addColorStop(1, 'rgba(159, 18, 57, 0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(ox, oy, 54, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
        labelText = 'Finale';
        attentionDot = '#f43f5e';
      } else {
        labelText = 'Inaktiv';
      }
      badgeY = oy - 42;
    } else if (obj.kind === 'chest_academy') {
      const spr = CutSprites.chest_academy || CutSprites.chest_gold;
      if (spr) ctx.drawImage(spr, ox - 18, oy - 20, 36, 36);
      drawCrystalSparkles(ctx, 416, 150);
      badgeY = oy - 24;
    } else if (obj.kind === 'chest_lotto') {
      if (CutSprites.chest_gold) ctx.drawImage(CutSprites.chest_gold, ox - 16, oy - 18, 32, 32);
      badgeY = oy - 22;
    } else if (obj.kind === 'chest_daily') {
      const st = getDailyStreakStatus();
      const spr = st.canClaimWeekly ? CutSprites.chest_gold : CutSprites.chest_iron;
      if (spr) ctx.drawImage(spr, ox - 16, oy - 18, 32, 32);
      labelText = st.canClaimWeekly ? 'Wochen-Truhe!' : `Tages-Truhe (${st.daysInLast7}/5)`;
      if (st.canClaimDaily || st.canClaimWeekly) attentionDot = '#4ade80';
      badgeY = oy - 22;
    }

    if (isNear) {
      drawHubBadge(ctx, ox, badgeY, `[E] ${labelText}`, obj.color);
    } else if (isNpc || obj.alwaysLabel) {
      drawHubBadge(ctx, ox, badgeY, labelText, obj.alwaysLabel ? obj.color : '#e2e8f0', { compact: true, alpha: 0.85 });
    } else if (attentionDot) {
      const bob = Math.sin(HS.tick * 0.14) * 2.5;
      drawHubBadge(ctx, ox, badgeY + bob, '!', attentionDot, { compact: true, alpha: 0.9 });
    }
  });

  // 4. BEGLEITER & QUESTEN
  if (HS.pet) {
    const pet = HS.pet;
    ctx.fillStyle = 'rgba(0,0,0,0.28)';
    ctx.beginPath();
    ctx.ellipse(Math.round(pet.x), Math.round(pet.y + 8), 8, 3, 0, 0, Math.PI * 2);
    ctx.fill();

    if (pet.id === 'pet_lumina' && !CutSprites.pet_lumina_frames) {
      drawProceduralLuminaPet(ctx, pet.x, pet.y + 8, HS.tick, 1);
    } else {
      const pFrames = CutSprites[`${pet.id}_walk`] || CutSprites[`${pet.id}_frames`];
      if (pFrames?.length) {
        const idx = Math.floor(pet.animPos) % pFrames.length;
        ctx.save();
        ctx.translate(Math.round(pet.x), Math.round(pet.y + 8));
        if (pet.facing === 'left') ctx.scale(-1, 1);
        ctx.drawImage(pFrames[idx], -18, -34, 36, 36);
        ctx.restore();
      }
    }
  }

  const p = HS.player;
  drawHeroFootAura(ctx, p.x, p.y + 8, playerState.equippedAura, HS.tick, 14, 5.5);
  ctx.fillStyle = 'rgba(0,0,0,0.34)';
  ctx.beginPath();
  ctx.ellipse(Math.round(p.x), Math.round(p.y + 8), 10, 4, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.save();
  ctx.translate(Math.round(p.x), Math.round(p.y));
  if (p.facing === 'left') ctx.scale(-1, 1);
  drawPaperDollHero(ctx, {
    outfitId: playerState.equippedOutfit || 'mage',
    pose: p.isMoving ? 'run' : 'idle',
    animPos: p.animPos,
    dx: -26,
    dy: -43,
    w: 52,
    h: 52,
    equippedGear: playerState.equippedGear,
    tick: HS.tick
  });
  ctx.restore();

  const curSig = `${getWorldGems(1)}|${getWorldGems(2)}|${getWorldGems(3)}|${getWorldGems(4)}|${getDiamonds()}`;
  if (HS._lastCurSig !== curSig) {
    HS._lastCurSig = curSig;
    refreshHubCurrencyBar();
  }
}

/* ================= STEUERUNG IM AKADEMIE-HUB ================= */
function bindHubControls() {
  window.addEventListener('keydown', (e) => {
    if (!HS.active || HS.paused) return;
    hubKeys[e.code] = true;
    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) e.preventDefault();
    if ((e.code === 'Space' || e.code === 'KeyE') && !e.repeat) interactInHub();
  });
  window.addEventListener('keyup', (e) => { hubKeys[e.code] = false; });

  const c = document.getElementById('hubCanvas');
  if (!c) return;
  const MAX_R = 36, DEAD = 7;

  const start = (x, y, id) => {
    if (!HS.active || HS.paused || hubJoy.active) return;
    Object.assign(hubJoy, { active: true, id, sx: x, sy: y, cx: x, cy: y, ix: x, iy: y, maxTravel: 0, downAt: performance.now(), vx: 0, vy: 0 });
  };
  const move = (x, y) => {
    if (!hubJoy.active) return;
    hubJoy.cx = x; hubJoy.cy = y;
    hubJoy.maxTravel = Math.max(hubJoy.maxTravel, Math.hypot(x - hubJoy.ix, y - hubJoy.iy));
    let dx = x - hubJoy.sx, dy = y - hubJoy.sy;
    let dist = Math.hypot(dx, dy);
    if (dist > MAX_R) {
      hubJoy.sx = x - (dx / dist) * MAX_R;
      hubJoy.sy = y - (dy / dist) * MAX_R;
      dx = x - hubJoy.sx; dy = y - hubJoy.sy; dist = MAX_R;
    }
    if (dist < DEAD) { hubJoy.vx = 0; hubJoy.vy = 0; }
    else { hubJoy.vx = dx / dist; hubJoy.vy = dy / dist; }
  };
  const end = () => {
    if (!hubJoy.active) return;
    const tap = hubJoy.maxTravel < 10 && (performance.now() - hubJoy.downAt) < 280;
    hubJoy.active = false; hubJoy.vx = 0; hubJoy.vy = 0;
    if (tap && HS.active && !HS.paused) interactInHub();
  };

  c.addEventListener('touchstart', (e) => {
    if (!HS.active || HS.paused) return;
    e.preventDefault();
    const t = e.changedTouches[0];
    if (t) start(t.clientX, t.clientY, t.identifier);
  }, { passive: false });
  c.addEventListener('touchmove', (e) => {
    if (!hubJoy.active) return;
    e.preventDefault();
    for (const t of e.changedTouches) if (t.identifier === hubJoy.id) move(t.clientX, t.clientY);
  }, { passive: false });
  c.addEventListener('touchend', (e) => {
    for (const t of e.changedTouches) if (t.identifier === hubJoy.id) { e.preventDefault(); end(); }
  }, { passive: false });
  c.addEventListener('mousedown', (e) => { if (e.button === 0) start(e.clientX, e.clientY, 'mouse'); });
  window.addEventListener('mousemove', (e) => { if (hubJoy.active && hubJoy.id === 'mouse') move(e.clientX, e.clientY); });
  window.addEventListener('mouseup', () => { if (hubJoy.active && hubJoy.id === 'mouse') end(); });
}