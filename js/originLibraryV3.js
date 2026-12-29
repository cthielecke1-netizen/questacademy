// js/originLibraryV3.js
// Version 3.2: Große Ursprungsbibliothek + separater Raum "Schatzkammer der 24 Jahrgänge" im Süden!
// - Eigener begehbarer 416x416-Raum (assets/origin_library_chest_room.jpg) mit zentraler Meister-Truhe
// - Hüpfendes Ausrufezeichen (!) über der Truhe, am Süd-Portal und auf dem Schnellbutton, sobald etwas abholbereit ist
// - Blickdicht schwarze Popups, kein Ton beim bloßen Öffnen, sofortiges Live-Update + echte Pixel-Icons beim Abholen

import { CAMPAIGNS_V3, getCampaignMeta } from './curriculumV3.js';
import {
  playerState,
  activeCampaignKey,
  switchCampaign,
  getProfileProgressSummary,
  getMasterChestPassiveBonus,
  saveState
} from './state.js';
import { preloadAllAssets, CutSprites, spriteImg, gearIconHtml } from './sprites.js';
import { drawPaperDollHero, drawHeroFootAura } from './paperDoll.js';
import { SoundFX } from './dungeon.js?v=351';
import { MusicEngine } from './music.js';
import { withLoadingScreen } from './loadingScreen.js';

const VIEW_W = 416;
const VIEW_H = 416;
const HALL_H = 1664;

// 24 Klassen-Belohnungen + 1 Ultimate-Titel
export const MASTER_REWARDS = {
  // Tier 1 (+1 Rubin, +1 Diamant)
  ma_1:   { id: 't_origin_initiate',    name: 'Ursprungs-Bezwinger',          category: 'title',   tier: 1, bonusR: 1, bonusD: 1, icon: '📜', desc: 'Titel: Beweis für die Meisterschaft der 1. Klasse.' },
  phy_1:  { id: 'bts_scholar_boots',    name: 'Schuhe des Ursprungs',         category: 'boots',   tier: 1, bonusR: 1, bonusD: 1, icon: '👞', desc: 'Stiefel: Feines Schuhwerk aus den Ursprungshallen.' },
  ma_2:   { id: 'wpn_origin_blade',     name: 'Ursprungs-Klinge',             category: 'weapon',  tier: 1, bonusR: 1, bonusD: 1, icon: '⚔️', desc: 'Waffe: Goldverzierte Klinge mit Ursprungs-Runen.' },
  phy_2:  { id: 'arm_scholar_robe',     name: 'Gelehrten-Robe des Ursprungs', category: 'armor',   tier: 1, bonusR: 1, bonusD: 1, icon: '👘', desc: 'Rüstung: Edle Robe aus Akademie-Samt.' },
  ma_3:   { id: 'trk_origin_talisman',  name: 'Ursprungs-Amulett',            category: 'trinket', tier: 1, bonusR: 1, bonusD: 1, icon: '📿', desc: 'Schmuck: Schimmert im Licht der Ursprungshallen.' },
  phy_3:  { id: 'aura_origin_spark',    name: 'Ursprungs-Funken',             category: 'aura',    tier: 1, bonusR: 1, bonusD: 1, icon: '✨', desc: 'Aura: Funkelnde Lichter umkreisen deine Schritte.' },
  ma_4:   { id: 'pet_penguin_gold',     name: 'Gold-Pinguin Aurel',           category: 'pet',     tier: 1, bonusR: 1, bonusD: 1, icon: '🐧', desc: 'Begleiter: Goldschimmernder Akademie-Pinguin.' },

  // Tier 2 (+2 Rubine, +2 Diamanten)
  phy_4:  { id: 't_champion_master',    name: 'Meister-Absolvent',            category: 'title',   tier: 2, bonusR: 2, bonusD: 2, icon: '🎓', desc: 'Titel: Getragen von den Gelehrten der Mittelstufe.' },
  ma_5:   { id: 'bts_champion_greaves', name: 'Meister-Beinschienen',         category: 'boots',   tier: 2, bonusR: 2, bonusD: 2, icon: '👢', desc: 'Stiefel: Goldverzierte Schienen für weite Reisen.' },
  phy_5:  { id: 'wpn_champion_staff',   name: 'Stab der Jahrgänge',           category: 'weapon',  tier: 2, bonusR: 2, bonusD: 2, icon: '🪄', desc: 'Waffe: Magischer Stab, gekrönt von einem Kristall.' },
  ma_6:   { id: 'arm_champion_plate',   name: 'Harnisch des Meisters',        category: 'armor',   tier: 2, bonusR: 2, bonusD: 2, icon: '🛡️', desc: 'Rüstung: Meisterlich geschmiedeter Goldharnisch.' },
  phy_6:  { id: 'trk_champion_seal',    name: 'Meister-Siegelring',           category: 'trinket', tier: 2, bonusR: 2, bonusD: 2, icon: '💍', desc: 'Schmuck: Siegelring mit dem Wappen der Akademie.' },
  ma_7:   { id: 'aura_champion_glow',   name: 'Meister-Aura',                 category: 'aura',    tier: 2, bonusR: 2, bonusD: 2, icon: '💫', desc: 'Aura: Goldene Ringe aus Akademie-Energie.' },
  phy_7:  { id: 'pet_penguin_ruby',     name: 'Rubin-Pinguin Pyralis',        category: 'pet',     tier: 2, bonusR: 2, bonusD: 2, icon: '🐧', desc: 'Begleiter: Feurig-roter Rubin-Pinguin.' },

  // Tier 3 (+3 Rubine, +3 Diamanten)
  ma_8:   { id: 't_chronicle_lord',     name: 'Bewahrer der Bände',           category: 'title',   tier: 3, bonusR: 3, bonusD: 3, icon: '📜', desc: 'Titel: Ehrung für das Meistern der 8. Klasse.' },
  phy_8:  { id: 'bts_chronicle_treads', name: 'Chroniken-Schreiter',          category: 'boots',   tier: 3, bonusR: 3, bonusD: 3, icon: '🥾', desc: 'Stiefel: Unverwüstliche Stiefel der Ältesten.' },
  ma_9:   { id: 'wpn_chronicle_saber',  name: 'Chroniken-Säbel',              category: 'weapon',  tier: 3, bonusR: 3, bonusD: 3, icon: '⚔️', desc: 'Waffe: Legendärer Säbel mit eingravierten Formeln.' },
  phy_9:  { id: 'arm_chronicle_mantle', name: 'Chroniken-Prachtmantel',       category: 'armor',   tier: 3, bonusR: 3, bonusD: 3, icon: '🧥', desc: 'Rüstung: Herrschaftlicher Mantel der Oberbibliothek.' },
  ma_10:  { id: 'trk_chronicle_brooch', name: 'Chroniken-Brosche',            category: 'trinket', tier: 3, bonusR: 3, bonusD: 3, icon: '🏅', desc: 'Schmuck: Ehrenorden mit fließendem Sternenlicht.' },
  phy_10: { id: 'aura_chronicle_echo',  name: 'Chroniken-Wirbel',             category: 'aura',    tier: 3, bonusR: 3, bonusD: 3, icon: '🌀', desc: 'Aura: Wirbelnde Glyphen der hohen Chronik.' },
  ma_11:  { id: 'pet_penguin_sapphire', name: 'Saphir-Pinguin Frosty',        category: 'pet',     tier: 3, bonusR: 3, bonusD: 3, icon: '🐧', desc: 'Begleiter: Eisblau funkelnder Saphir-Pinguin.' },

  // Tier 4 (+4 Rubine, +4 Diamanten)
  phy_11: { id: 't_grand_archon',       name: 'Groß-Archon der Wissenschaft', category: 'title',   tier: 4, bonusR: 4, bonusD: 4, icon: '👑', desc: 'Titel: Einer der höchsten akademischen Grade.' },
  ma_12:  { id: 'aura_cosmic_nebula',   name: 'Kosmischer Gelehrten-Nebel',   category: 'aura',    tier: 4, bonusR: 4, bonusD: 4, icon: '🌌', desc: 'Aura: Kosmischer Nebel aus Sternenstaub.' },
  phy_12: { id: 'pet_penguin_emerald',  name: 'Smaragd-Pinguin Jade',         category: 'pet',     tier: 4, bonusR: 4, bonusD: 4, icon: '🐧', desc: 'Begleiter: Naturgrüner Smaragd-Pinguin.' }
};

export const ULTIMATE_REWARD = {
  id: 't_ultimate_legend',
  name: '👑 Legende der 24 Jahrgänge',
  category: 'title',
  icon: '👑',
  desc: 'Der ultimative Prestige-Titel für das Meistern aller 24 Klassen der Akademie (ohne Bonuseffekt).'
};

export function getClaimedMasterRewards() {
  if (!Array.isArray(playerState.claimedMasterRewards)) playerState.claimedMasterRewards = [];
  return playerState.claimedMasterRewards;
}

export function isCampaignMasterCompleted(cKey) {
  const prof = playerState.campaigns?.[cKey];
  return Boolean(prof?.questlordDefeated || (playerState.questlordDefeated && activeCampaignKey === cKey));
}

// Prüft, wie viele Belohnungen aktuell in der Meister-Truhe ungeöffnet zum Abholen bereitliegen!
export function getUnclaimedMasterRewardsCount() {
  const claimed = getClaimedMasterRewards();
  const keys = Object.keys(MASTER_REWARDS);
  let readyCount = 0;
  let completedTotal = 0;

  keys.forEach((cKey) => {
    if (isCampaignMasterCompleted(cKey)) {
      completedTotal++;
      if (!claimed.includes(cKey)) readyCount++;
    }
  });

  if (completedTotal >= 24 && !claimed.includes('ultimate')) {
    readyCount++;
  }
  return readyCount;
}

export function hasUnclaimedMasterRewards() {
  return getUnclaimedMasterRewardsCount() > 0;
}

/* ================= KOORDINATEN DER HALLE & DER NEUEN SCHATZKAMMER ================= */
const LEFT_PEDESTAL_X = 110;
const RIGHT_PEDESTAL_X = 306;

const GRADE_ROW_Y = {
  1:  1442,
  2:  1333,
  3:  1224,
  4:  1116,
  5:  1007,
  6:  898,
  7:  790,
  8:  681,
  9:  572,
  10: 463,
  11: 355,
  12: 246
};

function getGradeRowY(grade) {
  return GRADE_ROW_Y[grade] || Math.round(1442 - (grade - 1) * 108.7);
}

const CHRONICLE_DESK = {
  key: 'chronicle',
  x: 208,
  y: 164,
  interactX: 208,
  interactY: 208
};

// Süd-Durchgang am unteren Ende der großen Bibliothekshalle -> führt in den eigenen Truhenraum!
const HALL_SOUTH_DOOR = {
  x: 208,
  y: 1604,
  triggerY: 1588
};

// Zentrale Meister-Truhe im separaten 416x416-Truhenraum (exakt auf dem Steinpodest in der Bildmitte)
const SANCTUARY_CHEST = {
  key: 'champion_chest',
  x: 208,
  y: 206,
  interactX: 208,
  interactY: 274,
  clickRadius: 56
};

const LIBRARY_PODIUMS = [];
for (let g = 1; g <= 12; g++) {
  const py = getGradeRowY(g);
  LIBRARY_PODIUMS.push({
    key: `ma_${g}`,
    side: 'left',
    grade: g,
    x: LEFT_PEDESTAL_X,
    y: py,
    interactX: LEFT_PEDESTAL_X + 46,
    interactY: py + 10
  });
  LIBRARY_PODIUMS.push({
    key: `phy_${g}`,
    side: 'right',
    grade: g,
    x: RIGHT_PEDESTAL_X,
    y: py,
    interactX: RIGHT_PEDESTAL_X - 46,
    interactY: py + 10
  });
}

/* ================= BILD-LOADER FÜR HALLE & SCHATZKAMMER ================= */
let customHallBgImg = null;
let customChestRoomImg = null;
let assetsTried = false;

function tryLoadImageList(urls) {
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

async function preloadOriginLibraryImages() {
  if (assetsTried) return;
  assetsTried = true;
  const [hallImg, chestImg] = await Promise.all([
    tryLoadImageList(['./assets/origin_library.jpg', './assets/origin_library.png', './assets/origin_library.jpeg']),
    tryLoadImageList([
      './assets/origin_library_chest_room.jpg',
      './assets/origin_library_chest_room.png',
      './assets/origin_library_chest_room.jpeg',
      './assets/origin_library_south_chest.jpg'
    ])
  ]);
  customHallBgImg = hallImg;
  customChestRoomImg = chestImg;
}

// Zeichnet einen hübschen 16-Bit-Fallback für die Schatzkammer, falls das Bild noch nicht im assets-Ordner liegt
function drawProceduralChestRoomFallback(ctx) {
  ctx.fillStyle = '#1b1410';
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);

  // Steinwände oben & unten
  ctx.fillStyle = '#475569';
  ctx.fillRect(24, 16, VIEW_W - 48, 72);
  ctx.fillRect(24, 352, VIEW_W - 48, 48);

  // Holzdielenboden
  for (let y = 88; y < 352; y += 20) {
    for (let x = 32; x < VIEW_W - 32; x += 48) {
      ctx.fillStyle = ((x / 48 + y / 20) % 2 === 0) ? '#7c4d2b' : '#6e4324';
      ctx.fillRect(x, y, 47, 19);
    }
  }

  // Nord-Torbogen
  ctx.fillStyle = '#1e1b2e';
  ctx.fillRect(180, 28, 56, 62);
  ctx.strokeStyle = '#94a3b8';
  ctx.lineWidth = 4;
  ctx.strokeRect(180, 28, 56, 62);

  // Violetter Teppichläufer
  ctx.fillStyle = '#581c87';
  ctx.fillRect(182, 88, 52, 264);
  ctx.strokeStyle = '#eab308';
  ctx.lineWidth = 2;
  ctx.strokeRect(184, 88, 48, 264);

  // Achteckiges Steinpodest in der Mitte
  ctx.fillStyle = '#64748b';
  ctx.beginPath();
  ctx.arc(208, 210, 56, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#cbd5e1';
  ctx.lineWidth = 3;
  ctx.stroke();

  // Goldene Meister-Truhe in der Mitte
  if (CutSprites.chest_gold) {
    ctx.drawImage(CutSprites.chest_gold, 208 - 24, 206 - 24, 48, 48);
  } else {
    ctx.fillStyle = '#f59e0b';
    ctx.fillRect(184, 186, 48, 36);
    ctx.strokeStyle = '#fef08a';
    ctx.strokeRect(184, 186, 48, 36);
  }
}

function drawAutoSizedBadge(ctx, cx, cy, text, {
  font = 'bold 9px -apple-system, BlinkMacSystemFont, "Inter", sans-serif',
  bg = 'rgba(15, 23, 42, 0.92)',
  border = '#c89b4f',
  color = '#fbbf24',
  padX = 7,
  height = 16,
  lineWidth = 1.5,
  maxWidth = VIEW_W - 12
} = {}) {
  ctx.save();
  ctx.font = font;
  const textW = Math.ceil(ctx.measureText(text).width);
  const boxW = Math.min(maxWidth, textW + padX * 2);
  const bx = Math.round(Math.max(6, Math.min(VIEW_W - boxW - 6, cx - boxW / 2)));
  const by = Math.round(Math.max(4, cy - height / 2));

  ctx.fillStyle = bg;
  ctx.fillRect(bx, by, boxW, height);
  ctx.strokeStyle = border;
  ctx.lineWidth = lineWidth;
  ctx.strokeRect(bx + 0.5, by + 0.5, boxW - 1, height - 1);

  ctx.fillStyle = color;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, bx + boxW / 2, by + height / 2 + 0.5);
  ctx.restore();
}

// Zeichnet ein auffälliges, sanft hüpfendes Ausrufezeichen-Schild über der Truhe / Tür
function drawExclamationIndicator(ctx, cx, cy, tick, count = 1) {
  const bob = Math.sin(tick * 0.16) * 3.5;
  const pulse = 1 + Math.sin(tick * 0.2) * 0.08;
  const y = Math.round(cy + bob);

  ctx.save();
  ctx.translate(Math.round(cx), y);
  ctx.scale(pulse, pulse);

  // Leuchtender Schein
  ctx.fillStyle = 'rgba(250, 204, 21, 0.34)';
  ctx.beginPath();
  ctx.arc(0, 0, 15, 0, Math.PI * 2);
  ctx.fill();

  // Gold-rotes Wappen-Kreisschild
  ctx.fillStyle = '#ef4444';
  ctx.beginPath();
  ctx.arc(0, 0, 11, 0, Math.PI * 2);
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = '#fde047';
  ctx.stroke();

  ctx.fillStyle = '#ffffff';
  ctx.font = '900 12px -apple-system, BlinkMacSystemFont, "Inter", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(count > 1 ? `!${count}` : '!', 0, 0.5);
  ctx.restore();
}

/* ================= LAUFZEIT-ZUSTAND ================= */
let libCallbacks = {
  onSelectCampaign: null,
  onCancelReturn: null,
  canReturnToActive: false
};

const OL = {
  active: false,
  modalOpen: false,
  room: 'hall', // 'hall' (Große Bibliothek) | 'chest_room' (Separater Meister-Truhenraum)
  gateCd: 0,
  tick: 0,
  camY: HALL_H - VIEW_H,
  player: {
    x: 208,
    y: 1505,
    facing: 'right',
    isMoving: false,
    animPos: 0,
    stepCd: 0
  },
  pet: {
    id: 'pet_penguin',
    x: 184,
    y: 1512,
    facing: 'right',
    animPos: 0
  }
};

let olLoopStarted = false;
let olControlsBound = false;
const olKeys = {};
const olJoy = { active: false, id: null, sx: 0, sy: 0, cx: 0, cy: y0(), ix: 0, iy: 0, maxTravel: 0, downAt: 0, vx: 0, vy: 0 };
function y0() { return 0; }

function setHallPageScrollLock(locked) {
  document.documentElement.style.overflow = locked ? 'hidden' : '';
  document.body.style.overflow = locked ? 'hidden' : '';
}

function updateOriginHeaderAndButtonsUI() {
  const badgeEl = document.getElementById('origin-room-badge');
  const titleEl = document.getElementById('origin-room-title');
  const subBarEl = document.getElementById('origin-sub-bar');
  const chestJumpBtn = document.querySelector('[data-origin-jump="chest_room"]');
  const actionBtn = document.getElementById('btnOriginAction');
  const readyCount = getUnclaimedMasterRewardsCount();

  if (OL.room === 'chest_room') {
    if (badgeEl) badgeEl.textContent = 'SCHATZKAMMER';
    if (titleEl) titleEl.textContent = 'Meister-Kammer der 24 Jahrgänge';
    if (subBarEl) {
      subBarEl.innerHTML = `<span class="text-amber-300 font-extrabold">▲ Norden: Zurück in die Bibliothek</span><span class="text-slate-500">•</span><span class="text-emerald-300 font-extrabold">🏆 Goldtruhe antippen = Schätze</span>`;
    }
    if (actionBtn) actionBtn.innerHTML = '🏆 ÖFFNEN';
  } else {
    if (badgeEl) badgeEl.textContent = 'URSPRUNG';
    if (titleEl) titleEl.textContent = 'Große Bibliothek der Jahrgänge';
    if (subBarEl) {
      subBarEl.innerHTML = `<span class="text-sky-300 font-extrabold">◀ Links: Mathe (1–12)</span><span class="text-slate-500">•</span><span class="text-purple-300 font-extrabold">Rechts: Sachk. & Physik (1–12) ▶</span>`;
    }
    if (actionBtn) actionBtn.innerHTML = '📖 LESEN';
  }

  if (chestJumpBtn) {
    const isInChest = OL.room === 'chest_room';
    chestJumpBtn.className = `py-1.5 px-1.5 rounded-lg border font-extrabold truncate transition ${
      isInChest
        ? 'border-amber-300 bg-amber-500/25 text-amber-100 shadow'
        : readyCount > 0
        ? 'border-amber-400 bg-amber-500/20 hover:bg-amber-500/30 text-amber-200 animate-pulse'
        : 'border-yellow-500/50 bg-slate-900/90 hover:bg-slate-800 text-yellow-200'
    }`;
    chestJumpBtn.innerHTML = readyCount > 0
      ? `🏆 Truhe <span class="inline-block px-1 rounded bg-rose-600 text-white text-[9px]">!${readyCount > 1 ? readyCount : ''}</span>`
      : '🏆 Truhenraum';
  }
}

function enterOriginSubRoom(targetRoom, { fromDoor = false, targetGrade = null, playSfx = true } = {}) {
  closeOriginBookModal();
  OL.room = targetRoom;
  OL.gateCd = 22;

  if (targetRoom === 'chest_room') {
    // Oben im Nord-Torbogen auf dem violetten Teppich spawnen (Blick zur goldenen Kiste)
    OL.player.x = 208;
    OL.player.y = fromDoor ? 114 : 272;
    OL.player.facing = 'right';
    OL.camY = 0;
  } else {
    OL.player.x = 208;
    if (targetGrade === 'chronicle') {
      OL.player.x = CHRONICLE_DESK.interactX;
      OL.player.y = CHRONICLE_DESK.interactY;
    } else if (typeof targetGrade === 'number') {
      OL.player.y = getGradeRowY(targetGrade) + 10;
    } else if (fromDoor) {
      OL.player.y = 1542; // Vor dem Süd-Durchgang der Bibliothek
    }
    OL.camY = Math.max(0, Math.min(HALL_H - VIEW_H, OL.player.y - VIEW_H / 2));
  }

  syncPenguinToHero(true);
  if (playSfx && typeof SoundFX?.door === 'function') SoundFX.door();
  updateOriginHeaderAndButtonsUI();
}

function buildOriginLibraryMount() {
  const sec = document.getElementById('screen-origin-library');
  if (!sec || document.getElementById('originLibCanvas')) return;

  sec.style.width = '100%';
  sec.style.maxWidth = '100%';
  sec.style.marginLeft = 'auto';
  sec.style.marginRight = 'auto';

  sec.innerHTML = `
    <div class="w-full flex flex-col items-center justify-center mx-auto select-none" style="overscroll-behavior: none;">
      <div class="w-full max-w-[540px] retro-box px-3 py-2 mb-1.5 space-y-1.5">
        <div class="flex items-center justify-between gap-2">
          <div class="flex items-center gap-2 min-w-0">
            <span id="origin-room-badge" class="px-2 py-0.5 rounded bg-amber-500/20 border border-amber-400/50 text-amber-300 font-pixel text-[9px] shrink-0">URSPRUNG</span>
            <span id="origin-room-title" class="font-pixel text-[10px] sm:text-xs text-white truncate">Große Bibliothek der Jahrgänge</span>
          </div>
          <button id="btn-origin-return" type="button" class="hidden px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-600 text-xs font-extrabold text-amber-200 shrink-0">
            ↩️ Zurück
          </button>
        </div>

        <div id="origin-sub-bar" class="pt-1 border-t border-slate-800/90 flex items-center justify-between gap-1.5 text-[11px]">
          <span class="text-sky-300 font-extrabold">◀ Links: Mathe (1–12)</span>
          <span class="text-slate-500">•</span>
          <span class="text-purple-300 font-extrabold">Rechts: Sachk. & Physik (1–12) ▶</span>
        </div>
      </div>

      <div class="relative w-full max-w-[540px] aspect-square retro-box p-1 sm:p-1.5 bg-[#111320] overflow-hidden select-none" style="touch-action: none;">
        <canvas id="originLibCanvas" width="416" height="416" class="w-full h-full rounded cursor-pointer" style="touch-action: none;"></canvas>

        <div id="origin-book-modal" class="hidden absolute inset-2 z-30 rounded-2xl border-2 border-[#c89b4f] bg-black p-3.5 sm:p-4 shadow-2xl flex flex-col justify-between overflow-hidden" style="background-color: #05070d;">
          <div id="origin-book-body" class="overflow-y-auto pr-1 space-y-3 max-h-full" style="touch-action: pan-y;"></div>
        </div>
      </div>

      <div class="w-full max-w-[540px] mt-2 retro-box p-2.5 bg-[#151926] space-y-2">
        <div class="flex items-center justify-between gap-2">
          <div id="origin-context-hint" class="text-xs text-slate-300 font-semibold truncate">
            Laufe mit WASD / Ziehen oder tippe direkt auf ein offenes Buch!
          </div>
          <button id="btnOriginAction" type="button" class="px-4 py-1.5 rounded-xl bg-gradient-to-b from-amber-400 to-amber-600 border-2 border-amber-200 shadow-[0_3px_0_#78350f] active:translate-y-0.5 text-slate-950 font-extrabold text-xs shrink-0">
            📖 LESEN
          </button>
        </div>

        <div class="pt-1.5 border-t border-slate-800 grid grid-cols-5 gap-1 text-[10px]">
          <button data-origin-jump="primar" class="py-1.5 px-1 rounded-lg border border-emerald-500/40 bg-slate-900/90 hover:bg-slate-800 text-emerald-200 font-extrabold truncate">
            🌱 Kl. 1–4
          </button>
          <button data-origin-jump="sek1" class="py-1.5 px-1 rounded-lg border border-sky-500/40 bg-slate-900/90 hover:bg-slate-800 text-sky-200 font-extrabold truncate">
            🧭 Kl. 5–10
          </button>
          <button data-origin-jump="oberstufe" class="py-1.5 px-1 rounded-lg border border-purple-500/40 bg-slate-900/90 hover:bg-slate-800 text-purple-200 font-extrabold truncate">
            🎓 Kl. 11–12
          </button>
          <button data-origin-jump="chronicle" class="py-1.5 px-1 rounded-lg border border-amber-400/40 bg-slate-900/90 hover:bg-slate-800 text-amber-200 font-extrabold truncate">
            📜 Chronik
          </button>
          <button data-origin-jump="chest_room" class="py-1.5 px-1.5 rounded-lg border border-yellow-500/50 bg-slate-900/90 hover:bg-slate-800 text-yellow-200 font-extrabold truncate">
            🏆 Truhenraum
          </button>
        </div>
      </div>
    </div>
  `;

  document.getElementById('btnOriginAction').onclick = (e) => {
    e.preventDefault();
    interactWithNearestTarget();
  };

  document.getElementById('btn-origin-return').onclick = () => {
    if (libCallbacks.canReturnToActive && libCallbacks.onCancelReturn) {
      closeOriginBookModal();
      libCallbacks.onCancelReturn();
    }
  };

  sec.querySelectorAll('[data-origin-jump]').forEach(btn => {
    btn.onclick = () => {
      const tier = btn.dataset.originJump;
      if (tier === 'chest_room') {
        enterOriginSubRoom('chest_room', { fromDoor: false, playSfx: true });
      } else if (tier === 'chronicle') {
        enterOriginSubRoom('hall', { targetGrade: 'chronicle', playSfx: false });
        SoundFX.step();
      } else {
        const targetGrade = tier === 'oberstufe' ? 11 : (tier === 'sek1' ? 7 : 2);
        enterOriginSubRoom('hall', { targetGrade, playSfx: false });
        SoundFX.step();
      }
    };
  });
}

function syncPenguinToHero(snapImmediate = false) {
  if (!OL.pet) {
    OL.pet = { id: 'pet_penguin', x: OL.player.x - 24, y: OL.player.y + 7, facing: OL.player.facing, animPos: 0 };
    return;
  }
  OL.pet.id = 'pet_penguin';
  if (snapImmediate) {
    OL.pet.x = OL.player.x + (OL.player.facing === 'right' ? -24 : 24);
    OL.pet.y = OL.player.y + 7;
    OL.pet.facing = OL.player.facing;
  }
}

export async function startOriginLibraryScreen({
  canReturnToActive = false,
  onSelectCampaign = null,
  onCancelReturn = null
} = {}) {
  libCallbacks = { canReturnToActive, onSelectCampaign, onCancelReturn };
  buildOriginLibraryMount();

  await withLoadingScreen(
    () => Promise.all([preloadAllAssets(), preloadOriginLibraryImages()]),
    {
      title: 'URSPRUNGSBIBLIOTHEK ÖFFNET SICH …',
      subtitle: '24 Bücher & die Schatzkammer der Jahrgänge erwachen …',
      icon: '📚',
      delayMs: 120
    }
  );

  closeOriginBookModal();

  OL.room = 'hall';
  OL.gateCd = 20;
  const activePod = LIBRARY_PODIUMS.find(p => p.key === activeCampaignKey);
  OL.player.x = 208;
  OL.player.y = activePod ? activePod.y + 10 : 1505;
  OL.player.facing = activePod?.side === 'left' ? 'left' : 'right';
  OL.camY = Math.max(0, Math.min(HALL_H - VIEW_H, OL.player.y - VIEW_H * 0.55));
  syncPenguinToHero(true);

  const retBtn = document.getElementById('btn-origin-return');
  if (retBtn) {
    const curMeta = getCampaignMeta(activeCampaignKey);
    retBtn.classList.toggle('hidden', !canReturnToActive);
    retBtn.textContent = `↩️ ${curMeta.shortSubject} ${curMeta.grade}`;
  }

  updateOriginHeaderAndButtonsUI();
  OL.active = true;
  setHallPageScrollLock(true);
  MusicEngine.setDucked(false);
  MusicEngine.stopToHub();

  if (!olControlsBound) {
    olControlsBound = true;
    bindOriginLibraryControls();
  }
  if (!olLoopStarted) {
    olLoopStarted = true;
    requestAnimationFrame(originLibraryLoop);
  }
}

export function stopOriginLibraryScreen() {
  OL.active = false;
  setHallPageScrollLock(false);
  closeOriginBookModal();
  Object.keys(olKeys).forEach(k => { olKeys[k] = false; });
  olJoy.active = false;
}

/* ================= KOLLISIONEN FÜR HALLE & SCHATZKAMMER ================= */
function canWalkOriginHall(px, py) {
  if (px < 74 || px > VIEW_W - 74) return false;
  const inSouthDoorCorridor = px >= 174 && px <= 242;
  if (py < 148) return false;
  // Am unteren Rand erlaubt der Mittelteppich das Hinauslaufen in den Truhenraum!
  if (py > HALL_H - 96 && !inSouthDoorCorridor) return false;
  if (py > HALL_H - 42) return false;

  if (
    px >= CHRONICLE_DESK.x - 28 &&
    px <= CHRONICLE_DESK.x + 28 &&
    py >= CHRONICLE_DESK.y - 22 &&
    py <= CHRONICLE_DESK.y + 32
  ) {
    return false;
  }

  for (const pod of LIBRARY_PODIUMS) {
    if (
      px >= pod.x - 31 &&
      px <= pod.x + 31 &&
      py >= pod.y - 26 &&
      py <= pod.y + 34
    ) {
      return false;
    }
  }
  return true;
}

function canWalkChestSanctuary(px, py) {
  const inNorthDoorX = px >= 180 && px <= 236;
  if (px < 52 || px > 364) return false;
  if (py < 104 && !inNorthDoorX) return false;
  if (py < 68) return false;
  if (py > 346) return false;

  // Zentrale goldene Meister-Truhe + oberer Teil des Steinpodests (man kann auf den Stufen rundherum laufen, aber nicht in die Kiste!)
  if (Math.hypot(px - SANCTUARY_CHEST.x, (py - 2) - SANCTUARY_CHEST.y) < 42) return false;

  // Linkes & rechtes Bücherregal an den Seitenwänden
  if (px < 106 && py >= 146 && py <= 246) return false;
  if (px > 310 && py >= 146 && py <= 278) return false;

  // Zwei Feuerschalen oben links und rechts
  if (Math.hypot(px - 108, py - 114) < 22) return false;
  if (Math.hypot(px - 308, py - 114) < 22) return false;

  // Lesetisch unten links & Bücherstapel unten rechts
  if (px >= 52 && px <= 136 && py >= 282 && py <= 338) return false;
  if (px >= 312 && px <= 366 && py >= 274 && py <= 338) return false;

  return true;
}

function checkOriginRoomDoorTransitions() {
  if (OL.gateCd > 0) return;
  const p = OL.player;

  if (OL.room === 'hall') {
    if (p.y >= HALL_SOUTH_DOOR.triggerY && p.x >= 172 && p.x <= 244) {
      enterOriginSubRoom('chest_room', { fromDoor: true, playSfx: true });
    }
  } else if (OL.room === 'chest_room') {
    if (p.y <= 90 && p.x >= 176 && p.x <= 240) {
      enterOriginSubRoom('hall', { fromDoor: true, playSfx: true });
    }
  }
}

function findNearestTarget(maxDist = 82) {
  if (OL.room === 'chest_room') {
    const dChest = Math.hypot(OL.player.x - SANCTUARY_CHEST.x, OL.player.y - SANCTUARY_CHEST.y);
    return dChest <= 92 ? SANCTUARY_CHEST : null;
  }

  let best = null;
  let bestD = Infinity;

  const dChron = Math.hypot(OL.player.x - CHRONICLE_DESK.x, OL.player.y - CHRONICLE_DESK.y);
  if (dChron <= maxDist) {
    best = CHRONICLE_DESK;
    bestD = dChron;
  }

  for (const pod of LIBRARY_PODIUMS) {
    const d = Math.hypot(OL.player.x - pod.x, OL.player.y - pod.y);
    if (d <= maxDist && d < bestD) {
      best = pod;
      bestD = d;
    }
  }
  return best;
}

function interactWithNearestTarget() {
  if (!OL.active || OL.modalOpen) return;
  const near = findNearestTarget(84);
  if (!near) return;
  if (near.key === 'champion_chest') {
    openMasterChestModal();
  } else if (near.key === 'chronicle') {
    openOriginChronicleModal();
  } else {
    openOriginBookModal(near.key);
  }
}

function closeOriginBookModal() {
  OL.modalOpen = false;
  document.getElementById('origin-book-modal')?.classList.add('hidden');
  updateOriginHeaderAndButtonsUI();
}

/* ================= MEISTER-TRUHEN-POPUP ================= */
export function openMasterChestModal({ preserveListScroll = 0 } = {}) {
  // Kein Truhen-Sound beim bloßen Öffnen – der Sound erklingt erst beim Abholen!
  OL.modalOpen = true;
  Object.keys(olKeys).forEach(k => { olKeys[k] = false; });
  olJoy.active = false;

  const modal = document.getElementById('origin-book-modal');
  const body = document.getElementById('origin-book-body');
  if (!modal || !body) return;

  const claimed = getClaimedMasterRewards();
  const bonus = getMasterChestPassiveBonus();

  const allKeys = Object.keys(MASTER_REWARDS);
  const completedCount = allKeys.filter(k => isCampaignMasterCompleted(k)).length;
  const ultimateClaimed = claimed.includes('ultimate');
  const ultimateReady = completedCount >= 24;

  // Abholbereite Belohnungen stehen direkt ganz oben!
  const sortedKeys = [...allKeys].sort((a, b) => {
    const rank = (k) => {
      const done = isCampaignMasterCompleted(k);
      const got = claimed.includes(k);
      if (done && !got) return 0;
      if (got) return 1;
      return 2;
    };
    return rank(a) - rank(b);
  });

  const renderRewardRow = (cKey) => {
    const rew = MASTER_REWARDS[cKey];
    const meta = getCampaignMeta(cKey);
    const completed = isCampaignMasterCompleted(cKey);
    const isClaimed = claimed.includes(cKey);

    let statusHtml = '';
    if (isClaimed) {
      statusHtml = `<span class="px-2 py-1 rounded bg-emerald-950 text-emerald-300 font-extrabold border border-emerald-500/40 text-[9px]">✓ Erhalten</span>`;
    } else if (completed) {
      statusHtml = `<button type="button" data-claim="${cKey}" class="px-3 py-1 rounded bg-gradient-to-b from-amber-400 to-amber-600 text-slate-950 font-extrabold text-[10px] border border-amber-200 shadow hover:brightness-110 active:scale-95 transition cursor-pointer">Abholen 🎁</button>`;
    } else {
      statusHtml = `<span class="px-2 py-1 rounded bg-slate-900 text-slate-400 font-bold border border-slate-800 text-[9px]">🔒 Endboss besiegen</span>`;
    }

    const iconHtml = ['weapon', 'armor', 'boots', 'trinket'].includes(rew.category)
      ? gearIconHtml(rew.id, 'w-7 h-7 shrink-0')
      : rew.category === 'pet'
      ? spriteImg(rew.id, rew.icon, 'w-7 h-7 shrink-0')
      : `<span class="text-xl shrink-0">${rew.icon}</span>`;

    return `
      <div class="flex items-center justify-between gap-2 p-2 rounded-xl border ${
        isClaimed
          ? 'border-emerald-500/40 bg-emerald-950/25'
          : completed
          ? 'border-amber-400/60 bg-slate-900 shadow'
          : 'border-slate-800 bg-slate-950'
      } text-xs">
        <div class="flex items-center gap-2 min-w-0">
          ${iconHtml}
          <div class="min-w-0">
            <div class="font-extrabold text-white truncate flex items-center gap-1.5">
              <span>${rew.name}</span>
              <span class="text-[9px] px-1 rounded bg-slate-800 text-amber-300 border border-amber-500/20 font-bold">T${rew.tier}</span>
            </div>
            <div class="text-[10px] text-slate-400 truncate">${meta.label} • ${rew.desc}</div>
            <div class="text-[9px] font-extrabold text-emerald-300">Wenn angelegt: +${rew.bonusR} Rubin & +${rew.bonusD} Diamant pro Rubin-Fund</div>
          </div>
        </div>
        <div class="shrink-0">${statusHtml}</div>
      </div>
    `;
  };

  const rowsHtml = sortedKeys.map(k => renderRewardRow(k)).join('');

  let ultimateBox = '';
  if (ultimateClaimed) {
    ultimateBox = `
      <div class="border-2 border-emerald-500 bg-emerald-950/60 p-2.5 rounded-xl text-center space-y-1">
        <div class="text-lg font-extrabold text-amber-300">👑 Legende der 24 Jahrgänge</div>
        <div class="text-[11px] text-emerald-200">Du hast alle 24 Klassen der Questakademie gemeistert! Du bist ein wahrer Großmeister!</div>
      </div>
    `;
  } else if (ultimateReady) {
    ultimateBox = `
      <div class="border-2 border-amber-400 bg-amber-950/60 p-2.5 rounded-xl text-center space-y-2">
        <div class="text-lg font-extrabold text-amber-300">👑 Legende der 24 Jahrgänge</div>
        <div class="text-[11px] text-amber-100">Alle 24 Klassen gemeistert! Fordere jetzt deinen ultimativen Titel an!</div>
        <button type="button" data-claim-ultimate="true" class="w-full py-2 rounded-xl bg-gradient-to-r from-yellow-400 via-amber-300 to-yellow-500 text-slate-950 font-extrabold text-xs shadow hover:brightness-110 active:scale-95 cursor-pointer">
          👑 Ultimative Belohnung abholen!
        </button>
      </div>
    `;
  } else {
    ultimateBox = `
      <div class="border border-slate-800 bg-slate-950 p-2 rounded-xl text-center text-[10px] text-slate-400">
        🔒 <b>Ultimativer Titel:</b> Meistere alle 24 Klassen (${completedCount} / 24 geschafft), um <b>👑 Legende der 24 Jahrgänge</b> freizuschalten!
      </div>
    `;
  }

  const bannerBgUrl = customChestRoomImg?.src || './assets/origin_library_chest_room.jpg';

  body.innerHTML = `
    <div class="flex items-start justify-between gap-2 border-b border-slate-800 pb-1.5">
      <div>
        <span class="px-2 py-0.5 rounded-full text-[9px] font-extrabold uppercase bg-amber-500/20 border border-amber-400/60 text-amber-200">
          🏆 Meister-Truhe der 24 Jahrgänge
        </span>
        <h3 class="font-extrabold text-sm text-amber-300 mt-0.5">Schatzkammer der Akademie</h3>
      </div>
      <button id="btn-close-origin-book" type="button" class="px-2 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-xs font-extrabold shrink-0">
        ✕
      </button>
    </div>

    <div class="relative w-full h-20 rounded-xl overflow-hidden border border-amber-500/40 shadow-inner flex items-end p-2 bg-cover bg-center shrink-0"
      style="background-image: url('${bannerBgUrl}');">
      <div class="absolute inset-0 bg-gradient-to-t from-black/95 via-black/45 to-transparent"></div>
      <div class="relative z-10 w-full flex items-center justify-between text-white">
        <div>
          <div class="text-[11px] font-extrabold text-amber-300">🏆 Klassen geschafft: ${completedCount} / 24</div>
          <div class="text-[9px] text-slate-200">Endboss besiegt = Belohnung ohne Fragen abholen!</div>
        </div>
        <div class="text-right">
          <div class="text-[10px] font-extrabold text-emerald-300">Angelegter Bonus:</div>
          <div class="text-[10px] font-bold text-amber-300">+${bonus.rubies} Rubine • +${bonus.diamonds} Diamanten</div>
        </div>
      </div>
    </div>

    <div class="bg-slate-900 border border-indigo-400/35 rounded-xl p-2 text-[10px] text-indigo-200 leading-snug">
      🎁 <b>Auswahl-Boni:</b> Abgeholte Schätze erscheinen erst danach im <b>Inventar & Ankleidezimmer</b>. Wenn du sie dort aktiv anlegst, geben sie Bonus-Rubine & Bonus-Diamanten bei jedem Rubin-Fund!
    </div>

    <div id="master-rewards-list" class="space-y-1.5 max-h-[175px] overflow-y-auto pr-1">
      ${rowsHtml}
    </div>

    ${ultimateBox}

    <button id="btn-close-chest-ok" type="button" class="w-full py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-200 border border-slate-600 font-extrabold text-xs">
      Truhe schließen
    </button>
  `;

  modal.classList.remove('hidden');

  const listEl = document.getElementById('master-rewards-list');
  if (listEl && preserveListScroll > 0) {
    listEl.scrollTop = preserveListScroll;
  }

  document.getElementById('btn-close-origin-book').onclick = closeOriginBookModal;
  document.getElementById('btn-close-chest-ok').onclick = closeOriginBookModal;

  body.querySelectorAll('[data-claim]').forEach(btn => {
    btn.onclick = (e) => {
      e.preventDefault();
      e.stopPropagation();
      const cKey = btn.dataset.claim;
      const rew = MASTER_REWARDS[cKey];
      const currentClaimed = getClaimedMasterRewards();

      if (rew && !currentClaimed.includes(cKey)) {
        const currentScroll = listEl ? listEl.scrollTop : 0;
        playerState.claimedMasterRewards = [...currentClaimed, cKey];

        if (!Array.isArray(playerState.unlockedItems)) playerState.unlockedItems = [];
        if (!playerState.unlockedItems.includes(rew.id)) {
          playerState.unlockedItems.push(rew.id);
        }

        if (['weapon', 'armor', 'boots', 'trinket'].includes(rew.category)) {
          if (!Array.isArray(playerState.ownedGear)) playerState.ownedGear = [];
          if (!playerState.ownedGear.includes(rew.id)) {
            playerState.ownedGear.push(rew.id);
          }
        }

        saveState();
        if (typeof SoundFX?.chest === 'function') SoundFX.chest();
        else if (typeof SoundFX?.correct === 'function') SoundFX.correct();

        updateOriginHeaderAndButtonsUI();
        openMasterChestModal({ preserveListScroll: currentScroll });
      }
    };
  });

  const ultBtn = body.querySelector('[data-claim-ultimate]');
  if (ultBtn) {
    ultBtn.onclick = (e) => {
      e.preventDefault();
      e.stopPropagation();
      const currentClaimed = getClaimedMasterRewards();
      if (!currentClaimed.includes('ultimate')) {
        const currentScroll = listEl ? listEl.scrollTop : 0;
        playerState.claimedMasterRewards = [...currentClaimed, 'ultimate'];
        if (!Array.isArray(playerState.unlockedItems)) playerState.unlockedItems = [];
        if (!playerState.unlockedItems.includes(ULTIMATE_REWARD.id)) {
          playerState.unlockedItems.push(ULTIMATE_REWARD.id);
        }

        saveState();
        if (typeof SoundFX?.chest === 'function') SoundFX.chest();
        updateOriginHeaderAndButtonsUI();
        openMasterChestModal({ preserveListScroll: currentScroll });
      }
    };
  }
}

/* ================= CHRONIK- & BUCH-MODALS ================= */
function openOriginChronicleModal() {
  SoundFX.interact();
  OL.modalOpen = true;
  Object.keys(olKeys).forEach(k => { olKeys[k] = false; });
  olJoy.active = false;

  let totalStarsAll = 0;
  let startedCount = 0;
  let booksAll = 0;
  Object.keys(CAMPAIGNS_V3).forEach((k) => {
    const s = getProfileProgressSummary(k);
    if (s.stars > 0 || s.books > 0) startedCount++;
    totalStarsAll += s.stars;
    booksAll += s.books;
  });

  const modal = document.getElementById('origin-book-modal');
  const body = document.getElementById('origin-book-body');
  if (!modal || !body) return;

  body.innerHTML = `
    <div class="flex items-start justify-between gap-2 border-b border-slate-800 pb-2">
      <div>
        <span class="px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase bg-amber-500/20 border border-amber-400/60 text-amber-200">
          📜 Große Chronik der Questakademie
        </span>
        <h3 class="font-extrabold text-sm sm:text-base text-amber-300 mt-1">Halle der 24 Wissens-Bände</h3>
      </div>
      <button id="btn-close-origin-book" type="button" class="px-2 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-xs font-extrabold shrink-0">
        ✕
      </button>
    </div>

    <p class="text-xs text-slate-300 leading-relaxed">
      Willkommen am <b>Chronik-Sockel der Ursprungsbibliothek</b>! Links ruhen die 12 Bände der <b>Mathematik (Klasse 1–12)</b>, rechts die 12 Bände für <b>Sachunterricht, NaWi & Physik (Klasse 1–12)</b> – und ganz im Süden führt das Tor in die <b>Schatzkammer der Meister-Truhe</b>!
    </p>

    <div class="grid grid-cols-3 gap-2 text-center bg-slate-900 border border-amber-500/35 rounded-xl p-3">
      <div>
        <div class="text-sm font-extrabold text-amber-300">⭐ ${totalStarsAll}</div>
        <div class="text-[10px] text-slate-400">Gesamt-Sterne</div>
      </div>
      <div>
        <div class="text-sm font-extrabold text-emerald-300">📚 ${booksAll} / 96</div>
        <div class="text-[10px] text-slate-400">Heilige Bücher</div>
      </div>
      <div>
        <div class="text-sm font-extrabold text-sky-300">🏛️ ${startedCount} / 24</div>
        <div class="text-[10px] text-slate-400">Aktive Klassen</div>
      </div>
    </div>

    <button id="btn-close-chronicle-ok" type="button" class="w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs shadow">
      Weiter durch die Halle wandern
    </button>
  `;

  modal.classList.remove('hidden');
  body.scrollTop = 0;
  document.getElementById('btn-close-origin-book').onclick = closeOriginBookModal;
  document.getElementById('btn-close-chronicle-ok').onclick = closeOriginBookModal;
}

function openOriginBookModal(campaignKey) {
  const meta = getCampaignMeta(campaignKey);
  const summary = getProfileProgressSummary(campaignKey);
  const isCurrent = activeCampaignKey === campaignKey;
  const isMath = meta.subject === 'mathe';

  SoundFX.interact();
  OL.modalOpen = true;
  Object.keys(olKeys).forEach(k => { olKeys[k] = false; });
  olJoy.active = false;

  const modal = document.getElementById('origin-book-modal');
  const body = document.getElementById('origin-book-body');
  if (!modal || !body) return;

  const worldsAccordionHtml = meta.worlds.map((w) => {
    const subItemsHtml = w.sublevels.map((sub, idx) => `
      <li class="flex items-start gap-1.5 text-[11px] ${sub.isBoss ? 'text-amber-300 font-bold' : 'text-slate-300'}">
        <span class="font-mono text-[10px] text-slate-400 shrink-0">${sub.isBoss ? '🏰' : `${w.id}.${idx + 1}`}</span>
        <span>${sub.topicLabel || sub.name}</span>
      </li>
    `).join('');

    return `
      <div class="rounded-xl border border-slate-700/90 bg-slate-900 p-2.5 space-y-1.5">
        <div class="font-extrabold text-xs text-white flex items-center gap-1.5">
          <span>${w.icon}</span>
          <span>${w.title}</span>
        </div>
        <div class="text-[11px] text-sky-200/90 font-semibold">${w.theme}</div>
        <ul class="pl-1 pt-1 border-t border-slate-800 space-y-0.5">
          ${subItemsHtml}
        </ul>
      </div>
    `;
  }).join('');

  const statusBadge = meta.hasFullQuestions
    ? `<span class="px-2 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-400/60 text-emerald-300 text-[10px] font-extrabold">✓ Voller Fragenkatalog</span>`
    : `<span class="px-2 py-0.5 rounded-full bg-amber-500/20 border border-amber-400/50 text-amber-200 text-[10px] font-extrabold">📖 Lehrplan-Vorschau spielbar</span>`;

  body.innerHTML = `
    <div class="flex items-start justify-between gap-2 border-b border-slate-800 pb-2">
      <div>
        <div class="flex flex-wrap items-center gap-1.5">
          <span class="px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase ${
            isMath ? 'bg-sky-500/20 border border-sky-400/60 text-sky-200' : 'bg-purple-500/20 border border-purple-400/60 text-purple-200'
          }">
            ${isMath ? '📐 Mathematik' : `⚡ ${meta.subjectLabel}`}
          </span>
          ${statusBadge}
        </div>
        <h3 class="font-extrabold text-sm sm:text-base text-amber-300 mt-1">${meta.label}</h3>
        <p class="text-[11px] text-slate-300 leading-snug">${meta.subtitle}</p>
      </div>
      <button id="btn-close-origin-book" type="button" class="px-2 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-xs font-extrabold shrink-0">
        ✕
      </button>
    </div>

    <div class="flex flex-wrap items-center justify-between gap-2 bg-slate-900 border border-amber-500/35 rounded-xl px-3 py-2 text-xs font-bold">
      <span class="text-amber-300">⭐ ${summary.stars} / 100 Sterne (${summary.pct}%)</span>
      <span class="text-emerald-300">📚 ${summary.books} / 4 Bücher</span>
      <span class="inline-flex items-center gap-1 text-cyan-200">
        ${spriteImg('icon_diamond', '💎', 'w-3.5 h-3.5 inline-block')} ${summary.diamonds}
      </span>
    </div>

    <button id="btn-enter-selected-campaign" type="button"
      class="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-emerald-400 via-amber-300 to-emerald-400 hover:brightness-110 text-slate-950 font-extrabold text-xs sm:text-sm border-2 border-white shadow-[0_0_18px_rgba(52,211,153,0.6)] flex items-center justify-center gap-2 cursor-pointer transition">
      <span>🏰</span>
      <span>${isCurrent ? `${meta.label} fortsetzen ▶` : `In ${meta.label} eintauchen ▶`}</span>
    </button>

    <div class="space-y-2">
      <div class="text-[10px] uppercase tracking-wider font-extrabold text-amber-300">
        📜 Themen & Unterthemen in diesem Jahrgang (Level 1–4):
      </div>
      ${worldsAccordionHtml}
    </div>
  `;

  modal.classList.remove('hidden');
  body.scrollTop = 0;

  document.getElementById('btn-close-origin-book').onclick = closeOriginBookModal;
  document.getElementById('btn-enter-selected-campaign').onclick = () => {
    SoundFX.door();
    switchCampaign(campaignKey);
    closeOriginBookModal();
    libCallbacks.onSelectCampaign?.(campaignKey);
  };
}

/* ================= RENDER-LOOP FÜR BEIDE RÄUME ================= */
function drawPodiumOverlay(ctx, pod, screenY, isNear, isActiveCampaign, summary) {
  const x = Math.round(pod.x);
  const y = Math.round(screenY);
  const isMath = pod.side === 'left';
  const meta = CAMPAIGNS_V3[pod.key];

  if (isNear || isActiveCampaign) {
    const pulse = 0.22 + Math.sin(OL.tick * 0.12) * 0.09;
    ctx.fillStyle = isActiveCampaign
      ? `rgba(250, 204, 21, ${pulse + 0.08})`
      : (isMath ? `rgba(56, 189, 248, ${pulse})` : `rgba(192, 132, 252, ${pulse})`);
    ctx.beginPath();
    ctx.arc(x, y - 2, 26, 0, Math.PI * 2);
    ctx.fill();
  }

  const trimCol = isActiveCampaign
    ? '#fde047'
    : (isMath ? '#38bdf8' : (pod.grade <= 4 ? '#34d399' : '#c084fc'));

  const shortTag = summary.stars > 0
    ? `${meta.shortSubject} ${pod.grade} ★${summary.stars}`
    : `${meta.shortSubject} ${pod.grade}`;
  const labelText = isNear ? `[E] ${shortTag}` : shortTag;

  drawAutoSizedBadge(ctx, x, y - 42, labelText, {
    font: isNear
      ? 'bold 10px -apple-system, BlinkMacSystemFont, "Inter", sans-serif'
      : 'bold 9px -apple-system, BlinkMacSystemFont, "Inter", sans-serif',
    bg: isNear ? '#0f172a' : 'rgba(15, 23, 42, 0.88)',
    border: isNear ? '#fde047' : trimCol,
    color: isNear ? '#fde047' : '#f8fafc',
    padX: 6,
    height: isNear ? 16 : 14,
    lineWidth: isNear || isActiveCampaign ? 1.5 : 1
  });
}

function drawActorsOnCanvas(ctx, camY) {
  const drawPenguin = () => {
    if (!OL.pet) return;
    const pet = OL.pet;
    const psy = Math.round(pet.y - camY);
    ctx.fillStyle = 'rgba(0,0,0,0.32)';
    ctx.beginPath();
    ctx.ellipse(Math.round(pet.x), psy + 8, 8, 3, 0, 0, Math.PI * 2);
    ctx.fill();

    const pFrames = (OL.player.isMoving ? CutSprites.pet_penguin_walk : CutSprites.pet_penguin_idle)
      || CutSprites.pet_penguin_frames
      || CutSprites.pet_penguin_walk;
    if (pFrames?.length) {
      const idx = Math.floor(pet.animPos) % pFrames.length;
      ctx.save();
      ctx.translate(Math.round(pet.x), psy + 8);
      if (pet.facing === 'left') ctx.scale(-1, 1);
      ctx.drawImage(pFrames[idx], -18, -34, 36, 36);
      ctx.restore();
    } else if (CutSprites.pet_penguin) {
      ctx.drawImage(CutSprites.pet_penguin, Math.round(pet.x - 16), psy - 24, 32, 32);
    }
  };

  const drawQuesten = () => {
    const p = OL.player;
    const pyScreen = Math.round(p.y - camY);
    drawHeroFootAura(ctx, p.x, pyScreen + 8, playerState.equippedAura, OL.tick, 14, 5.5);
    ctx.fillStyle = 'rgba(0,0,0,0.36)';
    ctx.beginPath();
    ctx.ellipse(Math.round(p.x), pyScreen + 8, 10, 4, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.save();
    ctx.translate(Math.round(p.x), pyScreen);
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
      tick: OL.tick
    });
    ctx.restore();
  };

  if (OL.pet && OL.pet.y < OL.player.y) {
    drawPenguin();
    drawQuesten();
  } else {
    drawQuesten();
    drawPenguin();
  }
}

function originLibraryLoop() {
  if (OL.active && !OL.modalOpen) {
    OL.tick++;
    const p = OL.player;
    if (OL.gateCd > 0) OL.gateCd--;
    if (p.stepCd > 0) p.stepCd--;

    let dx = 0, dy = 0;
    if (olKeys['ArrowUp'] || olKeys['KeyW']) dy -= 1;
    if (olKeys['ArrowDown'] || olKeys['KeyS']) dy += 1;
    if (olKeys['ArrowLeft'] || olKeys['KeyA']) dx -= 1;
    if (olKeys['ArrowRight'] || olKeys['KeyD']) dx += 1;

    if (olJoy.active && (Math.abs(olJoy.vx) > 0.05 || Math.abs(olJoy.vy) > 0.05)) {
      dx = olJoy.vx;
      dy = olJoy.vy;
    }

    const walkFn = OL.room === 'chest_room' ? canWalkChestSanctuary : canWalkOriginHall;
    p.isMoving = Boolean(dx || dy);
    if (p.isMoving) {
      const spd = OL.room === 'chest_room' ? 2.75 : 3.2;
      const len = Math.hypot(dx, dy);
      dx = (dx / len) * spd;
      dy = (dy / len) * spd;
      if (Math.abs(dx) > 0.05) p.facing = dx < 0 ? 'left' : 'right';

      if (walkFn(p.x + dx, p.y)) p.x += dx;
      if (walkFn(p.x, p.y + dy)) p.y += dy;
      p.animPos += 0.23;
      if (p.stepCd === 0) { SoundFX.step(); p.stepCd = 15; }
      checkOriginRoomDoorTransitions();
    } else {
      p.animPos += 0.11;
    }

    if (OL.room === 'chest_room') {
      OL.camY = 0;
    } else {
      const targetCamY = Math.max(0, Math.min(HALL_H - VIEW_H, p.y - VIEW_H * 0.52));
      OL.camY += (targetCamY - OL.camY) * 0.16;
    }

    syncPenguinToHero(false);
    if (OL.pet) {
      const tx = p.x + (p.facing === 'right' ? -25 : 25);
      const ty = p.y + 7;
      const ddx = tx - OL.pet.x, ddy = ty - OL.pet.y;
      if (Math.hypot(ddx, ddy) > 3.2) {
        OL.pet.x += ddx * 0.15;
        OL.pet.y += ddy * 0.15;
        OL.pet.facing = p.x >= OL.pet.x ? 'right' : 'left';
        OL.pet.animPos += 0.26;
      } else {
        OL.pet.facing = p.facing;
        OL.pet.animPos += 0.13;
      }
    }
  } else if (OL.active) {
    OL.tick++;
  }

  if (OL.active) renderOriginLibraryCanvas();
  requestAnimationFrame(originLibraryLoop);
}

function renderOriginLibraryCanvas() {
  const canvas = document.getElementById('originLibCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const readyCount = getUnclaimedMasterRewardsCount();
  const nearTarget = findNearestTarget(84);

  // =========================================================================
  // RAUM B: SEPARATE MEISTER-SCHATZKAMMER (416 x 416)
  // =========================================================================
  if (OL.room === 'chest_room') {
    if (customChestRoomImg) {
      ctx.imageSmoothingEnabled = true;
      ctx.drawImage(customChestRoomImg, 0, 0, VIEW_W, VIEW_H);
    } else {
      ctx.imageSmoothingEnabled = false;
      drawProceduralChestRoomFallback(ctx);
    }
    ctx.imageSmoothingEnabled = false;

    // Tür-Wegweiser oben am Nord-Bogen zurück in die Bibliothek
    drawAutoSizedBadge(ctx, 208, 22, '▲ Große Bibliothek', {
      font: 'bold 9px -apple-system, BlinkMacSystemFont, "Inter", sans-serif',
      bg: 'rgba(15, 23, 42, 0.85)',
      border: '#93c5fd',
      color: '#93c5fd',
      padX: 7,
      height: 15
    });

    // Magisches Pulsieren + Funken um die zentrale Meister-Truhe
    const isNearChest = nearTarget?.key === 'champion_chest';
    const pulse = (readyCount > 0 ? 0.30 : 0.16) + Math.sin(OL.tick * 0.11) * 0.10;
    const grad = ctx.createRadialGradient(SANCTUARY_CHEST.x, SANCTUARY_CHEST.y, 8, SANCTUARY_CHEST.x, SANCTUARY_CHEST.y, 52);
    grad.addColorStop(0, `rgba(250, 204, 21, ${pulse})`);
    grad.addColorStop(1, 'rgba(250, 204, 21, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(SANCTUARY_CHEST.x, SANCTUARY_CHEST.y, 52, 0, Math.PI * 2);
    ctx.fill();

    for (let i = 0; i < 6; i++) {
      const ang = OL.tick * 0.045 + i * (Math.PI / 3);
      const fx = SANCTUARY_CHEST.x + Math.cos(ang) * 30;
      const fy = SANCTUARY_CHEST.y + Math.sin(ang) * 20;
      ctx.fillStyle = i % 2 === 0 ? '#fde047' : '#e879f9';
      ctx.fillRect(Math.round(fx), Math.round(fy), 2, 2);
    }

    // Schild & optionales hüpfendes Ausrufezeichen (!) über der Kiste!
    const chestLabel = isNearChest
      ? (readyCount > 0 ? `[E] 🏆 Meister-Truhe (${readyCount} bereit!)` : '[E] 🏆 Meister-Truhe öffnen')
      : '🏆 Meister-Truhe';
    drawAutoSizedBadge(ctx, SANCTUARY_CHEST.x, SANCTUARY_CHEST.y - 42, chestLabel, {
      font: isNearChest ? 'bold 10px -apple-system, BlinkMacSystemFont, "Inter", sans-serif' : 'bold 9px -apple-system, BlinkMacSystemFont, "Inter", sans-serif',
      bg: isNearChest ? '#0f172a' : 'rgba(15, 23, 42, 0.90)',
      border: readyCount > 0 ? '#fde047' : '#fbbf24',
      color: '#fde047',
      padX: 8,
      height: 16
    });

    if (readyCount > 0) {
      drawExclamationIndicator(ctx, SANCTUARY_CHEST.x, SANCTUARY_CHEST.y - 64, OL.tick, readyCount);
    }

    drawActorsOnCanvas(ctx, 0);

    const hintEl = document.getElementById('origin-context-hint');
    if (hintEl) {
      hintEl.textContent = readyCount > 0
        ? `❗ ${readyCount} Belohnung(en) bereit! Tippe auf die goldene Meister-Truhe oder drücke [E]!`
        : (isNearChest ? '🏆 [E] / ÖFFNEN: Meister-Truhe der 24 Jahrgänge' : 'Tippe direkt auf die goldene Kiste oder laufe oben durchs Tor zurück!');
    }
    return;
  }

  // =========================================================================
  // RAUM A: GROSSE BIBLIOTHEKSHALLE (416 x 1664)
  // =========================================================================
  const camY = Math.round(OL.camY);
  if (customHallBgImg) {
    ctx.imageSmoothingEnabled = true;
    const scaleY = customHallBgImg.naturalHeight / HALL_H;
    ctx.drawImage(
      customHallBgImg,
      0, Math.round(camY * scaleY),
      customHallBgImg.naturalWidth, Math.round(VIEW_H * scaleY),
      0, 0, VIEW_W, VIEW_H
    );
  } else {
    ctx.imageSmoothingEnabled = false;
    ctx.fillStyle = '#3b2516';
    ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  }
  ctx.imageSmoothingEnabled = false;

  // Stufen-Banner
  const dividers = [
    { y: 1496, text: '▲ PRIMARSTUFE 1–4 ▲' },
    { y: 1061, text: '▲ MITTELSTUFE 5–10 ▲' },
    { y: 409,  text: '▲ OBERSTUFE 11–12 ▲' }
  ];
  dividers.forEach((d) => {
    const sy = d.y - camY;
    if (sy > -24 && sy < VIEW_H + 24) {
      drawAutoSizedBadge(ctx, 208, sy, d.text, {
        font: 'bold 8.5px -apple-system, BlinkMacSystemFont, "Inter", sans-serif',
        bg: 'rgba(15, 23, 42, 0.88)',
        border: '#c89b4f',
        color: '#fbbf24',
        padX: 7,
        height: 15,
        maxWidth: 118
      });
    }
  });

  // Chronik-Pult oben
  const chronSy = CHRONICLE_DESK.y - camY;
  if (chronSy > -50 && chronSy < VIEW_H + 50) {
    const isNearChron = nearTarget?.key === 'chronicle';
    if (isNearChron) {
      ctx.fillStyle = 'rgba(250, 204, 21, 0.26)';
      ctx.beginPath();
      ctx.arc(CHRONICLE_DESK.x, chronSy - 2, 26, 0, Math.PI * 2);
      ctx.fill();
    }
    drawAutoSizedBadge(ctx, CHRONICLE_DESK.x, chronSy - 38, isNearChron ? '[E] 📜 Große Chronik' : '📜 Große Chronik', {
      font: isNearChron ? 'bold 10px -apple-system, BlinkMacSystemFont, "Inter", sans-serif' : 'bold 9px -apple-system, BlinkMacSystemFont, "Inter", sans-serif',
      bg: isNearChron ? '#0f172a' : 'rgba(15, 23, 42, 0.88)',
      border: '#fde047',
      color: '#fde047',
      padX: 8,
      height: 16
    });
  }

  // Süd-Durchgang in den separaten Meister-Truhenraum (mit Ausrufezeichen, falls Belohnungen warten!)
  const southDoorSy = HALL_SOUTH_DOOR.y - camY;
  if (southDoorSy > -40 && southDoorSy < VIEW_H + 30) {
    const doorText = readyCount > 0 ? `▼ 🏆 Meister-Kammer (${readyCount}!)` : '▼ 🏆 Meister-Kammer';
    drawAutoSizedBadge(ctx, 208, Math.min(VIEW_H - 12, southDoorSy), doorText, {
      font: 'bold 9.5px -apple-system, BlinkMacSystemFont, "Inter", sans-serif',
      bg: 'rgba(15, 23, 42, 0.92)',
      border: readyCount > 0 ? '#fde047' : '#c89b4f',
      color: readyCount > 0 ? '#fde047' : '#fbbf24',
      padX: 9,
      height: 16
    });
    if (readyCount > 0) {
      drawExclamationIndicator(ctx, 208, Math.min(VIEW_H - 34, southDoorSy - 22), OL.tick, readyCount);
    }
  }

  // Alle sichtbaren Buch-Lesepulte beschriften
  LIBRARY_PODIUMS.forEach(pod => {
    const sy = pod.y - camY;
    if (sy < -55 || sy > VIEW_H + 55) return;
    const isNear = Boolean(nearTarget && nearTarget.key === pod.key);
    const isAct = pod.key === activeCampaignKey;
    const sum = getProfileProgressSummary(pod.key);
    drawPodiumOverlay(ctx, pod, sy, isNear, isAct, sum);
  });

  drawActorsOnCanvas(ctx, camY);

  // Scrollbar der Halle
  const sbH = 90;
  const sbY = VIEW_H - sbH - 10;
  const sbX = VIEW_W - 9;
  const ratio = camY / Math.max(1, HALL_H - VIEW_H);
  ctx.fillStyle = 'rgba(15, 23, 42, 0.72)';
  ctx.fillRect(sbX, sbY, 5, sbH);
  ctx.fillStyle = '#fbbf24';
  ctx.fillRect(sbX + 1, Math.round(sbY + ratio * (sbH - 18)), 3, 18);

  const hintEl = document.getElementById('origin-context-hint');
  if (hintEl) {
    if (nearTarget?.key === 'chronicle') {
      hintEl.textContent = '📜 [E] / LESEN: Große Chronik der 24 Wissens-Bände';
    } else if (nearTarget) {
      const m = getCampaignMeta(nearTarget.key);
      hintEl.textContent = `📖 [E] / LESEN: ${m.label}`;
    } else if (readyCount > 0) {
      hintEl.textContent = `❗ ${readyCount} Meister-Belohnung(en) im Süden im Truhenraum abholbereit!`;
    } else {
      hintEl.textContent = 'Ziehen / WASD = Laufen • Süden = Meister-Truhenraum';
    }
  }
}

/* ================= STEUERUNG & DIREKT-KLICK AUF KISTE / TÜR / BÜCHER ================= */
function bindOriginLibraryControls() {
  window.addEventListener('keydown', (e) => {
    if (!OL.active) return;
    if (OL.modalOpen) {
      if (e.code === 'Escape') { e.preventDefault(); closeOriginBookModal(); }
      return;
    }
    olKeys[e.code] = true;
    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) e.preventDefault();
    if ((e.code === 'Space' || e.code === 'KeyE' || e.code === 'Enter') && !e.repeat) {
      interactWithNearestTarget();
    }
  });
  window.addEventListener('keyup', (e) => { olKeys[e.code] = false; });

  window.addEventListener('wheel', (e) => {
    if (!OL.active) return;
    if (OL.modalOpen && e.target.closest('#origin-book-body')) return;
    e.preventDefault();
  }, { passive: false });

  const c = document.getElementById('originLibCanvas');
  if (!c) return;

  const MAX_R = 36, DEAD = 7;

  const tryDirectClick = (clientX, clientY) => {
    const rect = c.getBoundingClientRect();
    if (!rect.width || !rect.height) return false;
    const mx = ((clientX - rect.left) / rect.width) * VIEW_W;
    const my = ((clientY - rect.top) / rect.height) * VIEW_H;

    // 1. Im separaten Truhenraum: Klick direkt auf die goldene Kiste oder oben auf den Nord-Torbogen!
    if (OL.room === 'chest_room') {
      if (Math.hypot(mx - SANCTUARY_CHEST.x, my - SANCTUARY_CHEST.y) <= SANCTUARY_CHEST.clickRadius) {
        OL.player.x = SANCTUARY_CHEST.interactX;
        OL.player.y = SANCTUARY_CHEST.interactY;
        syncPenguinToHero(true);
        openMasterChestModal();
        return true;
      }
      if (my <= 88 && mx >= 165 && mx <= 251) {
        enterOriginSubRoom('hall', { fromDoor: true, playSfx: true });
        return true;
      }
      return false;
    }

    // 2. In der großen Bibliothekshalle: Klick auf Süd-Tor, Chronik oder eines der 24 Bücher
    const worldY = my + OL.camY;

    if (worldY >= 1560 && mx >= 156 && mx <= 260) {
      enterOriginSubRoom('chest_room', { fromDoor: true, playSfx: true });
      return true;
    }

    if (Math.hypot(mx - CHRONICLE_DESK.x, worldY - CHRONICLE_DESK.y) < 36) {
      OL.player.x = CHRONICLE_DESK.interactX;
      OL.player.y = CHRONICLE_DESK.interactY;
      syncPenguinToHero(true);
      openOriginChronicleModal();
      return true;
    }

    const clickedPod = LIBRARY_PODIUMS.find(pod => Math.hypot(mx - pod.x, worldY - pod.y) < 36);
    if (clickedPod) {
      OL.player.x = clickedPod.interactX;
      OL.player.y = clickedPod.interactY;
      OL.player.facing = clickedPod.side === 'left' ? 'left' : 'right';
      syncPenguinToHero(true);
      openOriginBookModal(clickedPod.key);
      return true;
    }
    return false;
  };

  const start = (x, y, id) => {
    if (!OL.active || OL.modalOpen || olJoy.active) return;
    Object.assign(olJoy, { active: true, id, sx: x, sy: y, cx: x, cy: y, ix: x, iy: y, maxTravel: 0, downAt: performance.now(), vx: 0, vy: 0 });
  };
  const move = (x, y) => {
    if (!olJoy.active) return;
    olJoy.cx = x; olJoy.cy = y;
    olJoy.maxTravel = Math.max(olJoy.maxTravel, Math.hypot(x - olJoy.ix, y - olJoy.iy));
    let dx = x - olJoy.sx, dy = y - olJoy.sy;
    let dist = Math.hypot(dx, dy);
    if (dist > MAX_R) {
      olJoy.sx = x - (dx / dist) * MAX_R;
      olJoy.sy = y - (dy / dist) * MAX_R;
      dx = x - olJoy.sx; dy = y - olJoy.sy; dist = MAX_R;
    }
    if (dist < DEAD) { olJoy.vx = 0; olJoy.vy = 0; }
    else { olJoy.vx = dx / dist; olJoy.vy = dy / dist; }
  };
  const end = (clientX, clientY) => {
    if (!olJoy.active) return;
    const tap = olJoy.maxTravel < 10 && (performance.now() - olJoy.downAt) < 300;
    olJoy.active = false; olJoy.vx = 0; olJoy.vy = 0;
    if (tap && OL.active && !OL.modalOpen) {
      if (!tryDirectClick(clientX, clientY)) {
        interactWithNearestTarget();
      }
    }
  };

  c.addEventListener('touchstart', (e) => {
    if (!OL.active || OL.modalOpen) return;
    e.preventDefault();
    const t = e.changedTouches[0];
    if (t) start(t.clientX, t.clientY, t.identifier);
  }, { passive: false });
  c.addEventListener('touchmove', (e) => {
    if (!olJoy.active) return;
    e.preventDefault();
    for (const t of e.changedTouches) if (t.identifier === olJoy.id) move(t.clientX, t.clientY);
  }, { passive: false });
  c.addEventListener('touchend', (e) => {
    for (const t of e.changedTouches) if (t.identifier === olJoy.id) { e.preventDefault(); end(t.clientX, t.clientY); }
  }, { passive: false });
  c.addEventListener('mousedown', (e) => { if (e.button === 0) start(e.clientX, e.clientY, 'mouse'); });
  window.addEventListener('mousemove', (e) => { if (olJoy.active && olJoy.id === 'mouse') move(e.clientX, e.clientY); });
  window.addEventListener('mouseup', (e) => { if (olJoy.active && olJoy.id === 'mouse') end(e.clientX, e.clientY); });
}