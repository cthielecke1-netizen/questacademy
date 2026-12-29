// js/app.js
import { renderWardrobeScreen, stopWardrobePreview, enforceValidOutfit, TITLE_CATALOG } from './wardrobe.js';
import { preloadAllAssets, spriteImg, CutSprites, getWorldGemMeta, gearIconHtml } from './sprites.js';
import { WORLD_CONTENT, getWorldTrophies } from './catalog.js';
import {
  ensureDemoClassIfEmpty,
  authenticateStudent,
  authenticateByQrToken,
  updateStudentCredentials,
  authenticateTeacher,
  getActiveTeacher,
  changeActiveTeacherPassword,
  logoutTeacher
} from './db.js';
import {
  OUTFITS,
  WORLDS,
  playerState,
  activeStudentAccount,
  isTeacherMode,
  loadStudentIntoState,
  enterTeacherSandbox,
  clearActiveStudent,
  teacherUnlockWorldItems,
  teacherUnlockEverything100,
  teacherResetSandbox,
  teacherUnlockAll24AndMasterRewards,
  teacherResetAll24AndMasterRewards,
  saveState,
  getWorldStarsCount,
  isWorldUnlocked,
  isSublevelUnlocked,
  getWorldProgress,
  getTotalProgress,
  getRankAndTitle,
  activeGrade,
  switchGradeCampaign,
  getProfileProgressSummary,
  unlockTrophy,
  hasAllMedals,
  getWorldGems,
  addWorldGems,
  getDiamonds,
  awardDiamonds,
  unlockGear,
  equipGearItem,
  collectSacredBook
} from './state.js';
import {
  startDungeonRun,
  stopDungeonRun,
  isDungeonRunning,
  suspendDungeonForWardrobe,
  resumeDungeonFromWardrobe,
  getActiveDungeonContext,
  teacherDungeonUnlockAll,
  teacherDungeonInstantWin,
  getDungeonInventorySnapshot,
  SoundFX
} from './dungeon.js?v=351';
import { openInventoryModal, closeInventoryModal } from './inventoryV2.js';
import {
  startAcademyHub,
  stopAcademyHub,
  pauseAcademyHub,
  syncHubCompanionAndStats,
  openAureliaReminderModal
} from './academyHub.js';
import {
  initTeacherDashboard,
  renderTeacherDashboard
} from './teacher.js';
import { openAcademyChestModal, ACADEMY_CHEST_COST, ACADEMY_EXCLUSIVE_REWARDS } from './academyChest.js';
import { getMissionDefsForSublevel } from './missions.js';
import { SACRED_BOOKS, rollBossChestLoot } from './itemsV2.js';
import { playChestOpeningAnimation } from './chestAnim.js';
import { startOverworldScreen, stopOverworldScreen } from './overworldV2.js';
import { openDailyAndWeeklyChestModal, isAnyDailyOrWeeklyReady } from './dailyChestV2.js';
import { startStoryAndTutorialFlow } from './storyTutorialV2.js';
import { withLoadingScreen } from './loadingScreen.js';
import { startOriginLibraryScreen, stopOriginLibraryScreen } from './originLibraryV3.js';

export const GAME_VERSION = '3.5.1';
export const GAME_COPYRIGHT = '© 2026 Questakademie • c.t.teaching';

// Zuordnung der Hintergrundbilder (Startbild prüft automatisch .png, .jpg und .jpeg!)
const WORLD_BACKGROUNDS = {
  start:  './assets/start_bg.png',
  1:      './assets/1.Level.png',
  2:      './assets/BG (2).png',
  3:      './assets/BG.png',
  4:      './assets/BG (1).png',
  boss:   './assets/BG (1).png'
};

let resolvedStartBgUrl = null;

function resolveStartBackground() {
  if (resolvedStartBgUrl) return Promise.resolve(resolvedStartBgUrl);
  const candidates = [
    './assets/start_bg.png',
    './assets/start_bg.jpg',
    './assets/start_bg.jpeg',
    './assets/6fe3709c.jpeg',
    './assets/BG.png'
  ];
  return new Promise((resolve) => {
    let idx = 0;
    const tryNext = () => {
      if (idx >= candidates.length) {
        resolvedStartBgUrl = './assets/BG.png';
        resolve(resolvedStartBgUrl);
        return;
      }
      const url = candidates[idx++];
      const testImg = new Image();
      testImg.onload = () => {
        resolvedStartBgUrl = url;
        resolve(url);
      };
      testImg.onerror = tryNext;
      testImg.src = encodeURI(url);
    };
    tryNext();
  });
}

function ensureBackgroundLayers() {
  if (document.getElementById('dynamic-bg-wrap')) return;

  // Verhindert, dass Tailwind-Klassen wie bg-slate-950 auf html/body/screens das Bild verdecken!
  document.documentElement.style.backgroundColor = '#0b1120';
  document.body.className = document.body.className
    .replace(/\bbg-slate-\d+\b/g, '')
    .replace(/\bbg-gray-\d+\b/g, '');
  document.body.style.backgroundColor = 'transparent';

  // Falls einzelne Screens (z.B. #screen-login) einen vollen dunklen Hintergrund haben, transparent machen
  ['screen-login', 'screen-hub', 'screen-worlds', 'screen-world-detail', 'screen-character', 'screen-dungeon'].forEach(id => {
    const sc = document.getElementById(id);
    if (sc) {
      sc.classList.remove('bg-slate-950', 'bg-slate-900', 'bg-[#0b0f19]');
      sc.style.backgroundColor = 'transparent';
    }
  });

  const wrap = document.createElement('div');
  wrap.id = 'dynamic-bg-wrap';
  wrap.style.cssText = 'position:fixed;inset:0;z-index:0;overflow:hidden;pointer-events:none;';
  wrap.innerHTML = `
    <div id="dynamic-bg-img" style="
      position:absolute;inset:-16px;
      background-size:cover;background-position:center center;background-repeat:no-repeat;
      transition:opacity 0.4s ease, transform 20s ease-in-out;
      transform:scale(1.03);
    "></div>
    <div id="dynamic-bg-tint" style="
      position:absolute;inset:0;
      background:linear-gradient(180deg, rgba(11,17,32,0.45) 0%, rgba(15,23,42,0.32) 50%, rgba(11,17,32,0.72) 100%);
      transition:opacity 0.5s ease, background 0.4s ease;
    "></div>
  `;
  document.body.prepend(wrap);

  Array.from(document.body.children).forEach(el => {
    if (el.id !== 'dynamic-bg-wrap' && !el.classList.contains('fixed')) {
      el.style.position = 'relative';
      el.style.zIndex = '10';
    }
  });
}

let bgRequestSeq = 0;

export async function setSceneBackground(modeKey = 'start') {
  const mySeq = ++bgRequestSeq;
  ensureBackgroundLayers();
  const imgEl = document.getElementById('dynamic-bg-img');
  const tintEl = document.getElementById('dynamic-bg-tint');
  if (!imgEl || !tintEl) return;

  let rawUrl = WORLD_BACKGROUNDS[modeKey] || WORLD_BACKGROUNDS.start;
  if (modeKey === 'start') {
    rawUrl = await resolveStartBackground();
    if (mySeq !== bgRequestSeq) return; // Abbrechen, falls inzwischen schon ein Welt-Hintergrund gesetzt wurde!
  }
  imgEl.style.backgroundImage = `url("${encodeURI(rawUrl)}")`;

  const biomeScreenTints = {
    1: 'linear-gradient(180deg, rgba(6,32,22,0.72) 0%, rgba(15,23,42,0.55) 50%, rgba(6,24,18,0.86) 100%)',
    2: 'linear-gradient(180deg, rgba(52,18,9,0.74) 0%, rgba(28,16,12,0.56) 50%, rgba(20,10,8,0.88) 100%)',
    3: 'linear-gradient(180deg, rgba(15,13,46,0.74) 0%, rgba(24,20,64,0.54) 50%, rgba(10,10,28,0.88) 100%)',
    4: 'linear-gradient(180deg, rgba(42,30,15,0.74) 0%, rgba(28,24,18,0.56) 50%, rgba(18,15,12,0.88) 100%)'
  };
  if (biomeScreenTints[modeKey]) {
    tintEl.style.background = biomeScreenTints[modeKey];
  } else if (modeKey === 'start') {
    tintEl.style.background = 'linear-gradient(180deg, rgba(11,17,32,0.34) 0%, rgba(15,23,42,0.25) 50%, rgba(11,17,32,0.68) 100%)';
  } else {
    tintEl.style.background = 'linear-gradient(180deg, rgba(35,10,18,0.70) 0%, rgba(15,23,42,0.52) 50%, rgba(11,17,32,0.86) 100%)';
  }
}

/**
 * Zeigt für `durationMs` (z. B. 2200 ms beim Einloggen!) NUR das reine Start-Titelbild ohne UI-Boxen!
 * Ein Klick überspringt die Pause jederzeit sofort.
 */
export async function playTitleSplash(welcomeText = 'QuestAcademy • Physik-Abenteuer', durationMs = 2200) {
  await setSceneBackground('start');
  const tintEl = document.getElementById('dynamic-bg-tint');
  if (tintEl) tintEl.style.opacity = '0.15'; // Volle Strahlkraft für das Titelbild!

  // Alle UI-Elemente kurz sanft ausblenden
  const uiNodes = Array.from(document.body.children).filter(el => el.id !== 'dynamic-bg-wrap');
  uiNodes.forEach(el => {
    el.style.transition = 'opacity 0.35s ease';
    el.style.opacity = '0';
    el.style.pointerEvents = 'none';
  });

  // Dezentes Titel-Banner unten am Bildrand
  const banner = document.createElement('div');
  banner.style.cssText = 'position:fixed;bottom:34px;left:50%;transform:translateX(-50%);z-index:90;padding:10px 24px;border-radius:999px;background:rgba(15,23,42,0.78);border:1px solid rgba(251,191,36,0.6);color:#fef08a;font-weight:800;font-size:14px;letter-spacing:0.06em;backdrop-filter:blur(6px);box-shadow:0 10px 30px rgba(0,0,0,0.5);cursor:pointer;';
  banner.textContent = `✨ ${welcomeText}`;
  document.body.appendChild(banner);

  await new Promise((resolve) => {
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      window.removeEventListener('click', finish);
      window.removeEventListener('keydown', finish);
      resolve();
    };
    const timer = setTimeout(finish, durationMs);
    setTimeout(() => {
      window.addEventListener('click', () => { clearTimeout(timer); finish(); }, { once: true });
      window.addEventListener('keydown', () => { clearTimeout(timer); finish(); }, { once: true });
    }, 150);
  });

  banner.remove();
  if (tintEl) tintEl.style.opacity = '1';
  uiNodes.forEach(el => {
    el.style.opacity = '1';
    el.style.pointerEvents = '';
  });
}

ensureDemoClassIfEmpty();

const screens = [
  'screen-login',
  'screen-hub',
  'screen-character',
  'screen-worlds',
  'screen-level-detail',
  'screen-dungeon',
  'screen-teacher'
];

let currentActiveScreen = null;
let returnScreenFromWardrobe = 'screen-hub';

export function showScreen(screenId, { skipOverworldAutoStart = false } = {}) {
  if (screenId !== 'screen-origin-library') stopOriginLibraryScreen();
  if (screenId === 'screen-hub') screenId = 'screen-academy-hub';
  if (screenId !== 'screen-academy-hub') stopAcademyHub();
  if (screenId === 'screen-worlds') screenId = 'screen-overworld-map';
  if (screenId !== 'screen-overworld-map') stopOverworldScreen();
  const targetEl = document.getElementById(screenId);
  if (!targetEl) {
    console.warn('[showScreen] Unbekannte Screen-ID:', screenId, '-> Fallback auf screen-hub');
    screenId = 'screen-hub';
  }

  // Falls noch kein aktiver Screen gemerkt war, zuerst den aktuell sichtbaren Screen im DOM finden!
  if (!currentActiveScreen) {
    const visibleNow = Array.from(document.querySelectorAll('[id^="screen-"]'))
      .find(el => !el.classList.contains('hidden') && el.id !== 'screen-login');
    currentActiveScreen = visibleNow ? visibleNow.id : 'screen-hub';
  }

  // 1. Merken, woher wir kamen, falls wir in den Kleiderschrank wechseln (niemals 'screen-login' merken!)
  if (screenId === 'screen-character' && currentActiveScreen !== 'screen-character') {
    returnScreenFromWardrobe = (currentActiveScreen && currentActiveScreen !== 'screen-login')
      ? currentActiveScreen
      : 'screen-hub';

    if (returnScreenFromWardrobe === 'screen-dungeon' && isDungeonRunning()) {
      suspendDungeonForWardrobe();
    }
  }

  // 2. Laufendes Unterlevel NUR stoppen, wenn wir NICHT im Dungeon und NICHT kurz im Kleiderschrank sind!
  if (screenId !== 'screen-dungeon' && screenId !== 'screen-character') {
    stopDungeonRun();
  }

  currentActiveScreen = screenId;

  // 3. ALLE echten 'screen-...'-Elemente aus index.html automatisch umschalten (egal wie sie genau heißen!)
  document.querySelectorAll('[id^="screen-"]').forEach(el => {
    el.classList.toggle('hidden', el.id !== screenId);
  });

  // Top-Bar bleibt in V2 dauerhaft ausgeblendet; nur die Lehrer-Schwebepille zeigt sich im Testmodus!
  document.getElementById('top-bar')?.classList.add('hidden');
  const showTeacherPill = isTeacherMode && screenId !== 'screen-login' && screenId !== 'screen-teacher';

  // Avatar oben links in der Topbar klickbar machen -> öffnet jederzeit den Kleiderschrank
  const topAvatarBox = document.getElementById('topbar-avatar')?.parentElement;
  if (topAvatarBox && !topAvatarBox.dataset.wardrobeBound) {
    topAvatarBox.dataset.wardrobeBound = '1';
    topAvatarBox.style.cursor = 'pointer';
    topAvatarBox.title = 'Kleiderschrank & Charakter öffnen';
    topAvatarBox.onclick = () => {
      if (currentActiveScreen !== 'screen-login') triggerGlobalInventory();
    };
  }

  // 4. Passendes Hintergrundbild setzen (nur für Menü-Screens; Welten & Dungeon setzen ihr eigenes Bild!)
  if (['screen-login', 'screen-hub', 'screen-worlds', 'screen-character', 'screen-teacher'].includes(screenId)) {
    setSceneBackground('start');
  }

  // 5. UI aktualisieren
  if (screenId !== 'screen-login') {
    updateUI();
  }

  // 6. Kleiderschrank öffnen + Zurück-Button sauber verdrahten
  if (screenId === 'screen-character') {
    const backBtn = document.querySelector('#screen-character button');
    if (backBtn) {
      const fromRunningLevel = returnScreenFromWardrobe === 'screen-dungeon' && isDungeonRunning();
      backBtn.textContent = fromRunningLevel ? '← Zurück ins Level' : '← Zurück';

      backBtn.onclick = (e) => {
        e.preventDefault();
        if (returnScreenFromWardrobe === 'screen-dungeon' && isDungeonRunning()) {
          const ctx = getActiveDungeonContext();
          showScreen('screen-dungeon');
          if (ctx) setSceneBackground(ctx.isBoss ? 'boss' : ctx.worldId);
          resumeDungeonFromWardrobe();
        } else {
          const safeTarget = (returnScreenFromWardrobe && returnScreenFromWardrobe !== 'screen-login')
            ? returnScreenFromWardrobe
            : 'screen-hub';
          showScreen(safeTarget);
        }
      };
    }

    preloadAllAssets().then(() => {
      renderWardrobeScreen(() => updateUI());
    });
  } else {
    stopWardrobePreview();
  }
  if (screenId === 'screen-academy-hub') {
    setSceneBackground('start');
    startAcademyHub(null, {
      onOpenInventory: () => triggerGlobalInventory(),
      onEnterOverworld: () => showScreen('screen-worlds'),
      onOpenWardrobe: () => showScreen('screen-character'),
      onOpenAcademyChest: () => openAcademyChestModal(openModal, () => { pauseAcademyHub(false); updateUI(); }),
      onOpenCampaignModal: () => openGradeCampaignModal(false),
      onOpenGalleryModal: (wId) => openModal(`🏅 Medaillen-Galerie (Welt ${wId})`, renderGalleryModal(wId)),
      onOpenSettings: () => document.getElementById('btn-open-settings')?.click(),
      openModal,
      updateUI: () => { syncHubCompanionAndStats(); updateUI(); }
    });
  }
  if (screenId === 'screen-overworld-map' && !skipOverworldAutoStart) {
    startOverworldScreen({
      mode: 'main',
      worldId: playerState.activeWorldId || 1,
      callbacks: {
        onOpenInventory: () => triggerGlobalInventory(),
        onBackToAcademy: () => showScreen('screen-academy-hub'),
        onLaunchSublevel: (wId, sub) => launchSublevel(wId, sub),
        onOpenGallery: (wId) => openModal(`🏅 Medaillen-Galerie (Welt ${wId})`, renderGalleryModal(wId)),
        setSceneBackground,
        updateUI
      }
    });
  }
}

function getCurrentAvatarIcon() {
  const found = OUTFITS.find(o => o.id === playerState.equippedOutfit);
  return found ? found.icon : '🧙‍♂️';
}

export function openGradeCampaignModal(isInitialLogin = false) {
  if (isDungeonRunning()) {
    return openModal(
      '🔒 Kampagnen-Wechsel im Level gesperrt',
      '<p class="text-xs text-slate-300">Verlasse zuerst das laufende Unterlevel, bevor du in die Ursprungsbibliothek wechselst!</p>'
    );
  }

  closeModal();
  showScreen('screen-origin-library');
  setSceneBackground('start');

  startOriginLibraryScreen({
    canReturnToActive: !isInitialLogin,
    onCancelReturn: () => {
      showScreen('screen-hub');
      updateUI();
    },
    onSelectCampaign: () => {
      showScreen('screen-hub');
      updateUI();

      // Startet Prolog + Bibliotheks-Szene + Level 0 bei jeder neu begonnenen Klasse
      if (!playerState.tutorialDone) {
        pauseAcademyHub(true);
        startStoryAndTutorialFlow({
          isReplay: false,
          onComplete: () => {
            pauseAcademyHub(false);
            updateUI();
            setTimeout(() => openAureliaReminderModal(), 220);
          }
        });
      }
    }
  });
}

function ensureGradeSwitchButtons() {
  // 1. Kompakter Umschalter oben rechts in der Topbar (neben den Rubinen)
  let topBtn = document.getElementById('btn-topbar-grade');
  if (!topBtn) {
    const rubyBox = document.getElementById('topbar-rubies')?.parentElement;
    if (rubyBox && rubyBox.parentElement) {
      topBtn = document.createElement('button');
      topBtn.id = 'btn-topbar-grade';
      topBtn.type = 'button';
      topBtn.onclick = () => openGradeCampaignModal(false);
      rubyBox.parentElement.insertBefore(topBtn, rubyBox);
    }
  }
  if (topBtn) {
    topBtn.className = `px-2.5 py-1.5 rounded-xl border text-xs font-extrabold transition ${
      activeGrade === 9
        ? 'bg-cyan-950/85 hover:bg-cyan-900 border-cyan-400/60 text-cyan-200'
        : 'bg-emerald-950/85 hover:bg-emerald-900 border-emerald-400/60 text-emerald-200'
    }`;
    topBtn.innerHTML = `🎓 Kl. ${activeGrade} <span class="opacity-70">⇄</span>`;
    topBtn.title = 'Zwischen Klasse 7 und Klasse 9 wechseln';
  }

  // 2. Großer Kampagnen-Button direkt im Start-Hub
  let hubBtn = document.getElementById('btn-hub-switch-grade');
  const hubCharBtn = document.getElementById('btn-hub-to-character');
  if (!hubBtn && hubCharBtn && hubCharBtn.parentElement) {
    hubBtn = document.createElement('button');
    hubBtn.id = 'btn-hub-switch-grade';
    hubBtn.type = 'button';
    hubBtn.onclick = () => openGradeCampaignModal(false);
    hubCharBtn.parentElement.insertBefore(hubBtn, hubCharBtn);
  }
  if (hubBtn) {
    hubBtn.className = 'bg-amber-500/20 hover:bg-amber-500/30 border border-amber-400/50 text-amber-200 px-4 py-3 rounded-xl font-bold transition text-sm';
    hubBtn.textContent = `🎓 Klasse ${activeGrade} ⇄ ${activeGrade === 7 ? '9' : '7'}`;
  }
}

export function updateUI() {
  const showTeacherPill = isTeacherMode && currentActiveScreen !== 'screen-login' && currentActiveScreen !== 'screen-teacher';
  document.getElementById('btn-teacher-tools')?.classList.toggle('hidden', !isTeacherMode);
  document.getElementById('btn-back-to-cockpit')?.classList.toggle('hidden', !isTeacherMode);

  enforceValidOutfit();
  const outfitId = playerState.equippedOutfit || 'mage';
  const fallbackIcon = getCurrentAvatarIcon();
  const rankTitle = getRankAndTitle();
  const totalProg = getTotalProgress();

  document.getElementById('topbar-avatar').innerHTML = spriteImg(`portrait_${outfitId}`, fallbackIcon, 'w-8 h-8');
  document.getElementById('topbar-name').textContent = playerState.username;
  document.getElementById('topbar-title').textContent = rankTitle;

  const activeW = playerState.activeWorldId || 1;
  const gemMeta = getWorldGemMeta(activeW);
  const rubiesSpan = document.getElementById('topbar-rubies');
  if (rubiesSpan) {
    rubiesSpan.textContent = getWorldGems(activeW);
    rubiesSpan.className = `font-extrabold ${gemMeta.textClass} text-xs sm:text-sm tabular-nums`;
    if (rubiesSpan.parentElement) {
      rubiesSpan.parentElement.title = `Welt ${activeW}: ${getWorldGems(activeW)} ${gemMeta.name}`;
    }
  }
  const rubyEl = document.getElementById('topbar-ruby-icon');
  if (rubyEl) rubyEl.innerHTML = spriteImg(gemMeta.key, gemMeta.emoji, 'w-4 h-4 inline-block');
  document.getElementById('hub-avatar').innerHTML = spriteImg(`portrait_${outfitId}`, fallbackIcon, 'w-16 h-16');
  document.getElementById('hub-rank-badge').textContent = rankTitle;
  document.getElementById('hub-welcome').textContent = `Hallo, ${playerState.username}!`;
  document.getElementById('hub-total-progress').textContent = `${totalProg}%`;

  renderWorlds();
  // Blendet einen evtl. von music.js schwebend ins body gehängten "🎵 Musik"-Button auf dem Spielfeld aus
  Array.from(document.querySelectorAll('body > button, body > div > button')).forEach(btn => {
    if (btn.id !== 'btn-inv-music-toggle' && /musik/i.test(btn.textContent || '')) {
      btn.style.display = 'none';
    }
  });
}

function renderOutfits() {
  const container = document.getElementById('outfit-list');
  container.innerHTML = '';
  OUTFITS.forEach(outfit => {
    const active = playerState.equippedOutfit === outfit.id;
    const btn = document.createElement('button');
    btn.className = `p-3 rounded-xl border text-left flex items-center gap-3 transition ${
      active ? 'bg-indigo-600/30 border-indigo-400' : 'bg-slate-900/60 border-slate-700 hover:border-slate-500'
    }`;
    btn.innerHTML = `
      ${spriteImg(`portrait_${outfit.id}`, outfit.icon, 'w-11 h-11 shrink-0 bg-slate-800 rounded-lg p-1')}
      <div>
        <div class="font-bold text-sm">${outfit.name}</div>
        <div class="text-xs ${active ? 'text-indigo-300' : 'text-slate-400'}">${active ? 'Ausgerüstet' : 'Anziehen'}</div>
      </div>
    `;
    btn.onclick = () => {
      playerState.equippedOutfit = outfit.id;
      saveState();
      updateUI();
    };
    container.appendChild(btn);
  });
}

const WORLD_CARD_STYLES = {
  1: {
    biomeLabel: '🌲 Sommerwald & Kerker-Gewölbe',
    icon: '🌲',
    bossKey: 'colossus',
    petKey: 'pet_salamander',
    cardBorder: 'border-emerald-500/60 hover:border-emerald-400',
    cardShadow: 'shadow-[0_8px_28px_rgba(16,185,129,0.18)]',
    overlayGrad: 'linear-gradient(135deg, rgba(6,36,24,0.88) 10%, rgba(15,23,42,0.72) 100%)',
    badgeClass: 'bg-emerald-950/90 text-emerald-300 border-emerald-500/50',
    barClass: 'bg-gradient-to-r from-emerald-500 to-lime-400',
    accentText: 'text-emerald-300',
    subRowClass: 'bg-emerald-950/35 border-emerald-500/35 hover:border-emerald-400/60',
    playBtnClass: 'bg-emerald-600 hover:bg-emerald-500 text-white'
  },
  2: {
    biomeLabel: '🌋 Sonnenwüste & Magma-Schmiede',
    icon: '🌋',
    bossKey: 'satyr',
    petKey: 'pet_phoenix',
    cardBorder: 'border-amber-500/60 hover:border-orange-400',
    cardShadow: 'shadow-[0_8px_28px_rgba(249,115,22,0.20)]',
    overlayGrad: 'linear-gradient(135deg, rgba(58,20,10,0.88) 10%, rgba(28,16,12,0.72) 100%)',
    badgeClass: 'bg-orange-950/90 text-amber-300 border-orange-500/50',
    barClass: 'bg-gradient-to-r from-orange-500 to-amber-300',
    accentText: 'text-amber-300',
    subRowClass: 'bg-orange-950/35 border-orange-500/35 hover:border-amber-400/60',
    playBtnClass: 'bg-orange-600 hover:bg-orange-500 text-white'
  },
  3: {
    biomeLabel: '🔮 Sternenkrater & Astral-Zitadelle',
    icon: '🔮',
    bossKey: 'crab',
    petKey: 'pet_owl',
    cardBorder: 'border-cyan-400/60 hover:border-fuchsia-400',
    cardShadow: 'shadow-[0_8px_28px_rgba(56,189,248,0.20)]',
    overlayGrad: 'linear-gradient(135deg, rgba(17,15,48,0.90) 10%, rgba(30,27,75,0.74) 100%)',
    badgeClass: 'bg-indigo-950/90 text-cyan-300 border-cyan-400/50',
    barClass: 'bg-gradient-to-r from-purple-500 to-cyan-400',
    accentText: 'text-cyan-300',
    subRowClass: 'bg-indigo-950/40 border-cyan-500/35 hover:border-cyan-400/60',
    playBtnClass: 'bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-extrabold'
  },
  4: {
    biomeLabel: '⚙️ Mechanik-Akademie & Uhrwerk',
    icon: '⚙️',
    bossKey: 'queen',
    petKey: 'pet_griffin',
    cardBorder: 'border-yellow-500/60 hover:border-yellow-300',
    cardShadow: 'shadow-[0_8px_28px_rgba(234,179,8,0.18)]',
    overlayGrad: 'linear-gradient(135deg, rgba(46,33,18,0.90) 10%, rgba(28,25,23,0.75) 100%)',
    badgeClass: 'bg-amber-950/90 text-yellow-200 border-yellow-500/50',
    barClass: 'bg-gradient-to-r from-amber-600 to-yellow-300',
    accentText: 'text-yellow-300',
    subRowClass: 'bg-stone-900/75 border-yellow-600/40 hover:border-yellow-400/70',
    playBtnClass: 'bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold'
  }
};

const cachedWorldBanners = {};

// Zeichnet ein scharfes 16-Bit-Landschafts-Diorama (288x64 px) direkt aus den echten Biom-Sprites der Welt!
function getWorldBiomeBannerDataUrl(worldId) {
  if (cachedWorldBanners[worldId]) return cachedWorldBanners[worldId];
  const theme = CutSprites.worldThemes?.[worldId];
  if (!theme || !theme.ground) return null;

  const cols = 9, rows = 2;
  const c = document.createElement('canvas');
  c.width = cols * 32;  // 288 px
  c.height = rows * 32; // 64 px
  const ctx = c.getContext('2d');
  ctx.imageSmoothingEnabled = false;

  // 1. Boden, Details, Pfad & Wasser/Lava/Äther/Aquädukt
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      const px = x * 32, py = y * 32;
      ctx.drawImage(theme.ground, px, py, 32, 32);
      if ((x + y) % 3 === 0 && theme.tuft) ctx.drawImage(theme.tuft, px, py, 32, 32);
      if (x === 2 && y === 1 && theme.detail) ctx.drawImage(theme.detail, px, py, 32, 32);
      if (y === 1 && x >= 3 && x <= 6 && theme.path) ctx.drawImage(theme.path, px, py, 32, 32);
      if (x === 7 && theme.waterFrames?.[0]) ctx.drawImage(theme.waterFrames[0], px, py, 32, 32);
    }
  }

  // 2. Typische Props des Bioms (Bäume/Kakteen/Kristalle/Säulen, Zaun/Rohr/Feder, Busch/Zahnrad, Haus)
  if (theme.house) ctx.drawImage(theme.house, 32, 0, 56, 56);
  if (theme.fence) ctx.drawImage(theme.fence, 3 * 32, 4, 28, 28);
  if (theme.bush)  ctx.drawImage(theme.bush, 5 * 32 + 2, 4, 28, 28);
  if (theme.rock)  ctx.drawImage(theme.rock, 8 * 32, 32, 30, 30);
  if (theme.tree) {
    ctx.drawImage(theme.tree, 2, -2, 34, 42);
    ctx.drawImage(theme.tree, 8 * 32 - 2, -4, 34, 42);
  }

  // 3. Welt-Haustier links auf dem Pfad & Elementar-Phantom rechts als lebendige Vorschau!
  const style = WORLD_CARD_STYLES[worldId] || WORLD_CARD_STYLES[1];
  const petSpr = CutSprites[style.petKey];
  if (petSpr) ctx.drawImage(petSpr, 4 * 32 + 2, 30, 28, 28);

  const phantomSpr = CutSprites.worldMobIcon?.[worldId]?.phantom || CutSprites.mob_phantom;
  if (phantomSpr) ctx.drawImage(phantomSpr, 6 * 32 - 2, 22, 36, 36);

  // Sanfte Vignette unten für sauberen Übergang in die Karte
  const grad = ctx.createLinearGradient(0, 38, 0, 64);
  grad.addColorStop(0, 'rgba(15,23,42,0)');
  grad.addColorStop(1, 'rgba(15,23,42,0.55)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 38, c.width, 26);

  cachedWorldBanners[worldId] = c.toDataURL();
  return cachedWorldBanners[worldId];
}

function renderWorlds() {
  const grid = document.getElementById('worlds-grid');
  if (!grid) return;
  grid.innerHTML = '';

  let acadBanner = document.getElementById('academy-chest-world-banner');
  if (!acadBanner && grid.parentElement) {
    acadBanner = document.createElement('div');
    acadBanner.id = 'academy-chest-world-banner';
    grid.parentElement.insertBefore(acadBanner, grid);
  }
  if (acadBanner) {
    const dCount = getDiamonds();
    const ready = dCount >= ACADEMY_CHEST_COST;
    acadBanner.className = 'mb-5 p-4 rounded-2xl border-2 bg-gradient-to-r from-cyan-950/85 via-indigo-950/80 to-slate-900/90 border-cyan-400/60 shadow-[0_6px_24px_rgba(34,211,238,0.18)] flex flex-col sm:flex-row sm:items-center justify-between gap-3';
    acadBanner.innerHTML = `
      <div class="flex items-center gap-3.5">
        <div class="w-12 h-12 rounded-xl bg-slate-950/90 border border-cyan-400/50 flex items-center justify-center shrink-0">
          ${spriteImg('chest_academy', '💎', 'w-9 h-9')}
        </div>
        <div>
          <div class="flex flex-wrap items-center gap-2">
            <span class="font-extrabold text-sm sm:text-base text-white">🏛️ Große Akademie-Truhe</span>
            <span class="text-[11px] font-extrabold px-2 py-0.5 rounded-full bg-cyan-500/20 border border-cyan-400/40 text-cyan-200 inline-flex items-center gap-1">
              ${spriteImg('icon_diamond', '💎', 'w-3.5 h-3.5 inline-block')} ${dCount} / ${ACADEMY_CHEST_COST} Diamanten
            </span>
          </div>
          <p class="text-xs text-slate-300 mt-0.5">Querbeet-Wiederholungsfragen für exklusive Regenbogen- & Blitz-Auren, Titel und Meister-Joker!</p>
        </div>
      </div>
      <button id="btn-worldmap-academy-chest" class="px-4 py-2.5 rounded-xl font-extrabold text-xs sm:text-sm shrink-0 transition ${
        ready ? 'bg-cyan-400 hover:bg-cyan-300 text-slate-950 shadow-lg' : 'bg-slate-800 hover:bg-slate-700 text-cyan-200 border border-cyan-500/40'
      }">
        ${ready ? '✨ Jetzt Truhe öffnen!' : '🏛️ Vorschau & Schätze'}
      </button>
    `;
    acadBanner.querySelector('#btn-worldmap-academy-chest').onclick = () => openAcademyChestModal(openModal, updateUI);
  }

  WORLDS.forEach(world => {
    const prog = getWorldProgress(world.id);
    const stars = getWorldStarsCount(world.id);
    const access = isWorldUnlocked(world.id);
    const st = WORLD_CARD_STYLES[world.id] || WORLD_CARD_STYLES[1];
    const bannerUrl = getWorldBiomeBannerDataUrl(world.id);
    const wGem = getWorldGemMeta(world.id);

    const card = document.createElement('div');
    card.className = `rounded-2xl border-2 overflow-hidden transition duration-200 ${st.cardBorder} ${st.cardShadow} ${
      access.unlocked ? 'cursor-pointer hover:scale-[1.015]' : 'opacity-65 cursor-not-allowed grayscale-[35%]'
    }`;

    const bgUrl = encodeURI(WORLD_BACKGROUNDS[world.id]);
    card.style.backgroundImage = `${st.overlayGrad}, url("${bgUrl}")`;
    card.style.backgroundSize = 'cover';
    card.style.backgroundPosition = 'center';

    card.innerHTML = `
      ${bannerUrl ? `
        <div class="relative h-20 w-full overflow-hidden border-b border-white/10 bg-slate-950/60">
          <img src="${bannerUrl}" alt="${st.biomeLabel}" class="w-full h-full object-cover" style="image-rendering:pixelated;" />
          <span class="absolute top-2 left-2.5 text-[11px] font-extrabold px-2.5 py-0.5 rounded-full border backdrop-blur-sm ${st.badgeClass}">
            ${st.biomeLabel}
          </span>
          <div class="absolute top-2 right-2.5 flex items-center gap-1.5">
            <span class="text-xs font-extrabold px-2 py-0.5 rounded-full bg-slate-950/90 border ${wGem.borderClass} ${wGem.textClass} inline-flex items-center gap-1">
              ${spriteImg(wGem.key, wGem.emoji, 'w-3.5 h-3.5 inline-block')} ${getWorldGems(world.id)}
            </span>
            <span class="text-xs font-extrabold px-2 py-0.5 rounded-full bg-slate-950/85 border border-amber-400/40 text-amber-300">
              ⭐ ${stars}/25
            </span>
          </div>
        </div>
      ` : ''}

      <div class="p-4 sm:p-5">
        <div class="flex items-start justify-between gap-3 mb-3">
          <div class="flex items-center gap-3">
            <div class="w-12 h-12 rounded-xl bg-slate-950/75 border border-white/15 flex items-center justify-center text-2xl shrink-0 shadow-inner">
              ${access.unlocked ? st.icon : '🔒'}
            </div>
            <div>
              <h3 class="font-extrabold text-lg text-white leading-tight">${world.title}</h3>
              <p class="text-xs text-slate-300 mt-0.5">${world.theme}</p>
            </div>
          </div>
          <div class="text-right shrink-0">
            <span class="font-extrabold ${st.accentText} text-base block">${prog}%</span>
            <span class="text-[11px] text-slate-400">Fortschritt</span>
          </div>
        </div>

        <div class="w-full bg-slate-950/80 h-2.5 rounded-full overflow-hidden border border-white/10">
          <div class="${st.barClass} h-full transition-all duration-300" style="width: ${prog}%"></div>
        </div>

        ${access.reason ? `<p class="text-xs text-amber-300 mt-2.5 font-semibold">🔒 ${access.reason}</p>` : ''}
      </div>
    `;

    card.onclick = () => {
      if (!access.unlocked) return openModal('🔒 Welt noch verschlossen', `<p>${access.reason}</p>`);
      openWorldDetail(world.id);
    };
    grid.appendChild(card);
  });
}

function openWorldDetail(worldId, focusSubId = null) {
  playerState.activeWorldId = worldId;
  saveState();
  showScreen('screen-overworld-map', { skipOverworldAutoStart: true });
  setSceneBackground(worldId);
  startOverworldScreen({
    mode: 'world',
    worldId,
    focusSubId,
    callbacks: {
      onOpenInventory: () => triggerGlobalInventory(),
      onBackToAcademy: () => showScreen('screen-academy-hub'),
      onLaunchSublevel: (wId, sub) => launchSublevel(wId, sub),
      onOpenGallery: (wId) => openModal(`🏅 Medaillen-Galerie (Welt ${wId})`, renderGalleryModal(wId)),
      setSceneBackground,
      updateUI
    }
  });
}

function launchSublevel(worldId, subConfig) {
  setSceneBackground(subConfig.isBoss ? 'boss' : worldId);
  showScreen('screen-dungeon');
  startDungeonRun(worldId, subConfig, (result) => {
    const wData = playerState.worldsData[worldId];
    const gemMeta = getWorldGemMeta(worldId);
    const gIcon = spriteImg(gemMeta.key, gemMeta.emoji, 'w-4 h-4 inline-block -mt-0.5');
    const dIcon = spriteImg('icon_diamond', '💎', 'w-4 h-4 inline-block -mt-0.5');
    const newTrophies = [];

    if (result.victory) {
      const prevStars = wData.stars[subConfig.id] || 0;
      const newlyEarnedStars = Math.max(0, result.stars - prevStars);
      wData.stars[subConfig.id] = Math.max(prevStars, result.stars);

      let bonusDiamonds = newlyEarnedStars;
      if (subConfig.isBoss && !wData.bossDiamondClaimed) {
        wData.bossDiamondClaimed = true;
        bonusDiamonds += 2;
      }
      if (bonusDiamonds > 0) awardDiamonds(bonusDiamonds);
      const totalRunDiamonds = bonusDiamonds + (result.diamondsEarned || 0);

      const alreadyLootedInRoom = Boolean(result.chestAlreadyOpenedInRoom);
      const newlyWonBook = alreadyLootedInRoom
        ? Boolean(result.preCollectedBook)
        : (subConfig.isBoss ? collectSacredBook(worldId) : false);
      const bookMeta = SACRED_BOOKS[worldId];

      const lootRoll = alreadyLootedInRoom
        ? result.preRolledLoot
        : rollBossChestLoot(worldId, subConfig.index ?? 0, playerState.ownedGear);
      let lootSummaryHtml = '';
      if (lootRoll) {
        if (!alreadyLootedInRoom) {
          if (!lootRoll.isDuplicate) unlockGear(lootRoll.item.id, true);
          else addWorldGems(worldId, lootRoll.duplicateGems);
        }
        lootSummaryHtml = lootRoll.isDuplicate
          ? `<div class="bg-slate-900/90 border border-amber-500/40 p-2.5 rounded-xl text-xs text-amber-200">
               🎁 Boss-Truhe: <b>${gearIconHtml(lootRoll.item, 'w-5 h-5 inline-block -mt-0.5 mr-1')}${lootRoll.item.name}</b> (bereits im Besitz → <b>+${lootRoll.duplicateGems} ${gIcon}</b> Bonus!)
             </div>`
          : `<div class="bg-emerald-950/75 border border-emerald-400 p-2.5 rounded-xl text-xs text-emerald-100 flex items-center justify-between gap-2">
               <span>🎁 <b>NEUE BEUTE:</b> ${gearIconHtml(lootRoll.item, 'w-5 h-5 inline-block -mt-0.5 mx-1')}<b>${lootRoll.item.name}</b> (${lootRoll.item.desc})</span>
               <button id="btn-equip-boss-loot" class="px-2.5 py-1 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-[11px] shrink-0">Anlegen</button>
             </div>`;
      }

      if (newlyWonBook) {
        lootSummaryHtml = `
          <div class="bg-amber-950/80 border-2 border-amber-400 p-3 rounded-xl text-xs text-amber-100 font-bold shadow-lg">
            ${bookMeta.icon} <b>HEILIGES BUCH GEBORGEN: ${bookMeta.name}!</b><br/>
            <span class="font-normal text-slate-200">Es liegt nun auf seinem Sockel in der großen Bibliothek!</span>
          </div>
        ` + lootSummaryHtml;
      }

      if (subConfig.index === 0) newTrophies.push(...unlockTrophy(worldId, 'sub1'));
      if (subConfig.isBoss)      newTrophies.push(...unlockTrophy(worldId, 'boss'));
      if (result.wrongAnswers === 0)    newTrophies.push(...unlockTrophy(worldId, 'no_wrong'));
      if (result.manaSpent === 0)       newTrophies.push(...unlockTrophy(worldId, 'no_mana'));
      if (result.healPotionsUsed === 0) newTrophies.push(...unlockTrophy(worldId, 'no_heal'));
      if (result.stars === 5)           newTrophies.push(...unlockTrophy(worldId, '5stars'));

      saveState();

      const showVictorySummaryModal = () => {
        const trophiesBanner = newTrophies.length
          ? `<div class="bg-purple-950/70 border border-purple-400/60 p-3 rounded-xl space-y-1.5">
               <div class="text-xs font-extrabold uppercase text-amber-300">🏅 Neue Trophäe(n) freigeschaltet!</div>
               ${newTrophies.map(t => `
                 <div class="flex items-center gap-2 text-xs text-white font-bold">
                   ${spriteImg(t.sprite, t.icon, 'w-6 h-6')}
                   <span>${t.name}</span>
                 </div>`).join('')}
             </div>`
          : '';

        const criteriaHtml = result.criteria.map(c =>
          `<div class="flex items-center justify-between text-xs py-1 border-b border-slate-700/60">
             <span>${c.label}</span>
             <span class="font-bold ${c.met ? 'text-emerald-400' : 'text-rose-400'}">${c.met ? '⭐ Erfüllt' : '✕ Nicht erfüllt'}</span>
           </div>`
        ).join('');

        openModal(
          `🏆 ${subConfig.name} geschafft!`,
          `<div class="text-center py-1">
             <div class="text-3xl tracking-widest mb-1">${'⭐'.repeat(result.stars)}${'☆'.repeat(5 - result.stars)}</div>
             <div class="font-extrabold text-amber-300">${result.stars} von 5 Sternen erreicht!</div>
             <div class="text-xs ${gemMeta.textClass} mt-1">Gesammelte ${gemMeta.name}: <b>+${result.rubiesEarned} ${gIcon}</b></div>
             ${totalRunDiamonds > 0 ? `<div class="text-xs text-cyan-300 font-extrabold mt-0.5">Neu verdiente Akademie-Diamanten: <b>+${totalRunDiamonds} ${dIcon}</b></div>` : ''}
           </div>
           ${lootSummaryHtml}
           ${trophiesBanner}
           <div class="bg-slate-900/80 p-3 rounded-xl border border-slate-700">${criteriaHtml}</div>
           <button id="btn-after-dungeon" class="w-full bg-emerald-600 hover:bg-emerald-500 font-extrabold py-2.5 rounded-xl mt-2 text-white">
             🗺️ Zurück auf die Weltroute
           </button>`
        );

        const eqLootBtn = document.getElementById('btn-equip-boss-loot');
        if (eqLootBtn && lootRoll) {
          eqLootBtn.onclick = () => {
            equipGearItem(lootRoll.item.id);
            eqLootBtn.textContent = '✓ Angelegt!';
            eqLootBtn.disabled = true;
            updateUI();
          };
        }

        document.getElementById('btn-after-dungeon').onclick = () => {
          closeModal();
          openWorldDetail(worldId, subConfig.id);
        };
      };

      // Zuerst die 3D-Boss-Beutetruhe (und ggf. das Heilige Buch!) feierlich öffnen, danach das Sterne-Ergebnis zeigen!
      if (alreadyLootedInRoom) {
        showVictorySummaryModal();
      } else if (newlyWonBook) {
        playChestOpeningAnimation({
          tier: 'academy',
          badge: `📚 HEILIGES BUCH ${worldId} GEBORGEN!`,
          itemHtml: spriteImg(bookMeta.spriteKey, bookMeta.icon, 'w-16 h-16'),
          title: bookMeta.name,
          subtitle: lootRoll && !lootRoll.isDuplicate
            ? `Plus Boss-Beute: ${lootRoll.item.name}!`
            : 'Das Buch kehrt auf seinen Sockel in der großen Bibliothek zurück!',
          isJackpot: true,
          soundFX: SoundFX,
          onComplete: showVictorySummaryModal
        });
      } else if (lootRoll) {
        playChestOpeningAnimation({
          tier: subConfig.isBoss || lootRoll.item.rarity === 'legendary' ? 'gold' : 'iron',
          badge: lootRoll.isDuplicate ? '🎁 BOSS-SCHATZTRUHE' : `✨ NEUE ${lootRoll.item.slot === 'weapon' ? 'WAFFE' : 'RELIQUIE'}!`,
          itemHtml: gearIconHtml(lootRoll.item, 'w-14 h-14'),
          title: lootRoll.item.name,
          subtitle: lootRoll.isDuplicate
            ? `Bereits im Inventar → +${lootRoll.duplicateGems} ${gemMeta.name} erhalten!`
            : lootRoll.item.desc,
          isJackpot: lootRoll.item.rarity === 'legendary' || lootRoll.item.rarity === 'epic',
          soundFX: SoundFX,
          onComplete: showVictorySummaryModal
        });
      } else {
        showVictorySummaryModal();
      }
    } else {
      newTrophies.push(...unlockTrophy(worldId, 'defeated'));

      const defeatTrophyHtml = newTrophies.length
        ? `<div class="bg-purple-950/70 border border-purple-400/60 p-3 rounded-xl flex items-center gap-3">
             ${spriteImg(newTrophies[0].sprite, '💀', 'w-8 h-8')}
             <div class="text-xs">
               <div class="font-extrabold text-amber-300">🏅 Neue Trophäe erhalten: ${newTrophies[0].name}!</div>
               <div class="text-slate-300">${newTrophies[0].desc}</div>
             </div>
           </div>`
        : '';

      openModal(
        '💔 Keine Herzen mehr!',
        `<p>Deine bisher gesammelten ${gemMeta.name} (<b>+${result.rubiesEarned} ${gIcon}</b>) bleiben gespeichert!</p>
         ${defeatTrophyHtml}
         <button id="btn-after-dungeon" class="w-full bg-indigo-600 hover:bg-indigo-500 font-bold py-2.5 rounded-xl mt-2">
           Neuer Versuch
         </button>`
      );
    }

    document.getElementById('btn-after-dungeon').onclick = () => { closeModal(); openWorldDetail(worldId, subConfig.id); };
  });
}

export function renderGalleryModal(worldId) {
  const wData = playerState.worldsData[worldId];
  const content = WORLD_CONTENT[worldId];
  const trophies = getWorldTrophies(worldId);
  const gemMeta = getWorldGemMeta(worldId);

  if (wData.pet) unlockTrophy(worldId, 'pet');

  const validOwned = trophies.filter(t => (wData.medals || []).includes(t.id));
  const allCollected = hasAllMedals(worldId);

  const listHtml = trophies.map((t, idx) => {
    const owned = (wData.medals || []).includes(t.id);
    const isMaster = t.code === 'master';
    const spriteKey = t.code === 'pet' ? content.pet.id : t.sprite;

    return `
      <div class="p-2.5 rounded-xl border flex items-center gap-3 transition ${
        owned
          ? (isMaster ? 'bg-amber-500/20 border-amber-400 shadow' : 'bg-purple-950/45 border-purple-500/50')
          : 'bg-slate-900/60 border-slate-800 opacity-60'
      }">
        <div class="w-10 h-10 rounded-lg bg-slate-950/80 border ${owned ? 'border-amber-400/50' : 'border-slate-700'} flex items-center justify-center shrink-0">
          ${owned ? spriteImg(spriteKey, t.icon, 'w-7 h-7') : `<span class="opacity-25 grayscale">${spriteImg(spriteKey, '🔒', 'w-6 h-6')}</span>`}
        </div>
        <div class="min-w-0 flex-1">
          <div class="flex items-center justify-between gap-2">
            <span class="font-bold text-xs sm:text-sm truncate ${owned ? (isMaster ? 'text-amber-300' : 'text-purple-200') : 'text-slate-400'}">
              ${idx + 1}. ${t.name}
            </span>
            <span class="text-[10px] font-extrabold px-2 py-0.5 rounded-full shrink-0 ${
              owned ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40' : 'bg-slate-800 text-slate-500'
            }">
              ${owned ? '✓ Erhalten' : 'Offen'}
            </span>
          </div>
          <div class="text-[11px] text-slate-300 mt-0.5 leading-snug">${t.desc}</div>
        </div>
      </div>
    `;
  }).join('');

  return `
    <div class="space-y-3 max-h-[75vh] overflow-y-auto pr-1">
      <div class="p-3.5 rounded-xl border text-center ${
        allCollected
          ? 'bg-gradient-to-br from-amber-600/30 to-yellow-900/30 border-amber-400'
          : 'bg-slate-900/90 border-slate-700'
      }">
        <div class="flex items-center justify-center gap-2">
          ${spriteImg('trophy_master', '🏆', 'w-8 h-8')}
          <span class="font-extrabold text-sm ${allCollected ? 'text-amber-300' : 'text-white'}">
            ${content.masterTrophy.name}: ${validOwned.length} / 10 Trophäen
          </span>
        </div>
        <div class="w-full bg-slate-950 h-2 rounded-full overflow-hidden my-2">
          <div class="bg-amber-400 h-full transition-all" style="width:${(validOwned.length / 10) * 100}%"></div>
        </div>
        <div class="text-xs ${allCollected ? 'text-emerald-300 font-bold' : 'text-slate-400'}">
          ${allCollected ? `🔥 AKTIV: Du erhältst ab sofort DOPPELTE ${gemMeta.name.toUpperCase()} in Welt ${worldId}!` : `Sammle alle 10 Trophäen für: Doppelte ${gemMeta.name} in Welt ${worldId}!`}
        </div>
      </div>

      <div class="space-y-2">${listHtml}</div>
    </div>
  `;
}

function openModal(title, htmlContent) {
  pauseAcademyHub(true);
  document.getElementById('modal-title').textContent = title;
  document.getElementById('modal-body').innerHTML = htmlContent;
  document.getElementById('modal-overlay').classList.remove('hidden');
}

function closeModal() {
  document.getElementById('modal-overlay').classList.add('hidden');
  pauseAcademyHub(false);
}

let inventoryJustClosedUntil = 0;

function triggerGlobalInventory() {
  if (Date.now() < inventoryJustClosedUntil) return;
  if (document.getElementById('v2-inventory-overlay')) return;
  if (currentActiveScreen === 'screen-login' || currentActiveScreen === 'screen-teacher') return;

  const wasInDungeon = isDungeonRunning();
  if (wasInDungeon) suspendDungeonForWardrobe();
  pauseAcademyHub(true);

  openInventoryModal({
    getDungeonSnapshot: () => getDungeonInventorySnapshot(),
    onGearChanged: () => {
      syncHubCompanionAndStats();
      updateUI();
    },
    onClose: () => {
      inventoryJustClosedUntil = Date.now() + 250; // Verhindert sofortiges Wieder-Aufspringen!
      pauseAcademyHub(false);
      if (wasInDungeon) resumeDungeonFromWardrobe();
      updateUI();
    }
  });
}

window.addEventListener('qa:open-inventory', () => triggerGlobalInventory());
window.addEventListener('qa:open-settings', () => {
  document.getElementById('btn-open-settings')?.click();
  const modalEl = document.getElementById('modal-overlay');
  if (modalEl) modalEl.style.zIndex = '105';
});

document.getElementById('btn-close-modal').onclick = closeModal;

document.getElementById('btn-sound-toggle').onclick = (e) => {
  const on = SoundFX.toggle();
  e.target.textContent = on ? '🔊' : '🔇';
};

document.getElementById('btn-abort-dungeon').onclick = () => {
  if (!isDungeonRunning()) {
    openWorldDetail(playerState.activeWorldId);
    return;
  }

  // Spiel im Hintergrund sofort einfrieren, damit kein Gegner während der Abfrage trifft!
  suspendDungeonForWardrobe();

  const resumeIfStillInDungeon = () => {
    closeModal();
    if (isDungeonRunning()) resumeDungeonFromWardrobe();
  };

  openModal(
    '⚠️ Unterlevel wirklich verlassen?',
    `<div class="space-y-3 text-xs leading-relaxed">
       <div class="bg-amber-950/70 border border-amber-500/50 text-amber-200 p-3 rounded-xl font-semibold">
         Dein Fortschritt in diesem Unterlevel (geöffnete Tore, Räume, Level-Artefakte & Boss-Phasen) wird beim Verlassen <b>nicht gespeichert</b>!
       </div>
       <p class="text-slate-300">
         💡 Bereits gesammelte Edelsteine, Diamanten und eingesteckte Rucksack-Tränke behältst du aber.
       </p>
       <div class="grid grid-cols-2 gap-2.5 pt-1">
         <button id="btn-cancel-abort-dg" type="button" class="py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs shadow">
           ▶ Weiterspielen
         </button>
         <button id="btn-confirm-abort-dg" type="button" class="py-2.5 px-3 rounded-xl bg-rose-900/80 hover:bg-rose-800 border border-rose-500/50 text-rose-200 font-bold text-xs">
           🚪 Trotzdem verlassen
         </button>
       </div>
     </div>`
  );

  // Falls der Spieler das Modal oben rechts über das "✕" schließt -> ebenfalls sauber weiterlaufen lassen!
  const topCloseBtn = document.getElementById('btn-close-modal');
  const defaultCloseHandler = closeModal;
  if (topCloseBtn) {
    topCloseBtn.onclick = () => {
      topCloseBtn.onclick = defaultCloseHandler;
      resumeIfStillInDungeon();
    };
  }

  document.getElementById('btn-cancel-abort-dg').onclick = () => {
    if (topCloseBtn) topCloseBtn.onclick = defaultCloseHandler;
    resumeIfStillInDungeon();
  };

  document.getElementById('btn-confirm-abort-dg').onclick = () => {
    if (topCloseBtn) topCloseBtn.onclick = defaultCloseHandler;
    closeModal();
    stopDungeonRun();
    openWorldDetail(playerState.activeWorldId);
  };
};

// --- LEHRER-TESTMODUS STARTEN & TOOLS-MENÜ ---
document.getElementById('btn-start-teacher-play').onclick = () => {
  enterTeacherSandbox();
  enterTeacherSandbox(activeGrade);
  showScreen('screen-worlds');
  openGradeCampaignModal(true);
};

document.getElementById('btn-back-to-cockpit').onclick = () => {
  stopDungeonRun();
  clearActiveStudent();
  showScreen('screen-teacher');
};

document.getElementById('btn-teacher-tools').onclick = () => {
  if (!isTeacherMode) return;
  const wId = playerState.activeWorldId || 1;
  const inDungeon = isDungeonRunning();

  openModal(
    '🛠️ Lehrer-Testwerkzeuge (Sandbox)',
    `<p class="text-xs text-amber-300 bg-amber-950/50 border border-amber-500/40 p-2.5 rounded-xl">
       Alle Level- & Boss-Schlösser sind für dich bereits automatisch geöffnet! Schülerdaten werden hier nicht verändert.
     </p>

     ${inDungeon ? `
     <div class="space-y-2 pt-1 border-b border-slate-700 pb-3">
       <div class="text-xs uppercase font-bold text-emerald-300">Aktives Dungeon-Level</div>
       <button id="cheat-dg-unlock" class="w-full bg-emerald-700 hover:bg-emerald-600 text-white font-bold py-2 rounded-xl text-xs">
         🔓 Alle Tore öffnen, Karte aufdecken & Waffen geben
       </button>
       <button id="cheat-dg-win" class="w-full bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold py-2 rounded-xl text-xs">
         ⭐ Unterlevel sofort mit 5 Sternen abschließen
       </button>
     </div>` : ''}

     <div class="space-y-2 pt-1 border-b border-slate-700 pb-3">
       <div class="text-xs uppercase font-bold text-slate-400">Aktuelle Klasse (${playerState.username})</div>
       <button id="cheat-rubies" class="w-full bg-slate-700 hover:bg-slate-600 text-white font-bold py-2 rounded-xl text-xs">
         💎 +1.000 Edelsteine & +20 Diamanten aufladen
       </button>
       <button id="cheat-world-items" class="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-2 rounded-xl text-xs">
         🐾 Haustier, Waffen, Medaillen & Tränke für Welt ${wId} freischalten
       </button>
       <button id="cheat-all-100" class="w-full bg-purple-700 hover:bg-purple-600 text-white font-bold py-2 rounded-xl text-xs">
         👑 Nur diese Klasse auf 100 % setzen (Endboss besiegt -> Truhe testbar!)
       </button>
       <button id="cheat-reset" class="w-full bg-slate-800 hover:bg-slate-700 text-rose-300 border border-rose-500/30 font-semibold py-2 rounded-xl text-xs">
         🔄 Nur diese Klasse auf Null zurücksetzen
       </button>
     </div>

     <div class="space-y-2 pt-1">
       <div class="text-xs uppercase font-extrabold text-amber-300">🏛️ Global: Alle 24 Klassen & Meister-Truhe (v3.2)</div>
       <button id="cheat-master-all-unlock" class="w-full bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-500 hover:brightness-110 text-slate-950 font-extrabold py-2.5 rounded-xl text-xs shadow">
         🏆 ALLE 24 Klassen + alle 25 Meister-Schätze sofort bekommen!
       </button>
       <button id="cheat-master-all-reset" class="w-full bg-rose-950/90 hover:bg-rose-900 text-rose-200 border border-rose-400/60 font-extrabold py-2.5 rounded-xl text-xs">
         🗑️ KOMPLETT-RESET: Alle 24 Klassen & Meister-Schätze löschen!
       </button>
     </div>`
  );

  if (inDungeon) {
    document.getElementById('cheat-dg-unlock').onclick = () => {
      teacherDungeonUnlockAll();
      closeModal();
    };
    document.getElementById('cheat-dg-win').onclick = () => {
      closeModal();
      teacherDungeonInstantWin();
    };
  }

  document.getElementById('cheat-rubies').onclick = () => {
    addWorldGems(wId, 1000);
    awardDiamonds(20);
    updateUI();
    closeModal();
  };

  document.getElementById('cheat-world-items').onclick = () => {
    teacherUnlockWorldItems(wId);
    updateUI();
    closeModal();
    openModal(`🐾 Welt ${wId} komplett freigeschaltet!`, renderGalleryModal(wId));
  };

  document.getElementById('cheat-all-100').onclick = () => {
    teacherUnlockEverything100();
    updateUI();
    if (!document.getElementById('screen-level-detail').classList.contains('hidden')) {
      openWorldDetail(wId);
    }
    closeModal();
  };

  document.getElementById('cheat-reset').onclick = () => {
    teacherResetSandbox();
    updateUI();
    if (!document.getElementById('screen-level-detail').classList.contains('hidden')) {
      openWorldDetail(wId);
    }
    closeModal();
  };

  document.getElementById('cheat-master-all-unlock').onclick = () => {
    teacherUnlockAll24AndMasterRewards();
    syncHubCompanionAndStats();
    updateUI();
    closeModal();
    openModal(
      '🏆 Alles zu 100 % freigeschaltet!',
      `<p class="text-xs text-emerald-200 leading-relaxed">
         Alle <b>24 Klassen</b> stehen auf 100 % und sämtliche <b>24 Meister-Items + 👑 Legende der 24 Jahrgänge</b> liegen jetzt bereit in deinem <b>Inventar</b> und im <b>Ankleidezimmer</b>!
       </p>`
    );
  };

  document.getElementById('cheat-master-all-reset').onclick = () => {
    teacherResetAll24AndMasterRewards();
    syncHubCompanionAndStats();
    updateUI();
    closeModal();
    openModal(
      '🗑️ Komplett-Reset durchgeführt',
      `<p class="text-xs text-slate-300 leading-relaxed">
         Alle 24 Lehrer-Klassenspielstände und sämtliche Meister-Truhen-Belohnungen wurden wieder restlos gelöscht (Inventar & Ankleidezimmer sind wieder im Ursprungszustand).
       </p>`
    );
  };
};

// Prüft am gespeicherten Datensatz, ob der Schüler bereits mindestens einmal eine Klasse gewählt/gespielt hat
function hasStudentChosenCampaignBefore(studentRecord) {
  const prog = studentRecord?.progress;
  if (!prog) return false;
  if (prog.originLibraryChosen || prog.tutorialDone || prog.introSeen) return true;
  if (prog.activeCampaignKey && prog.campaigns?.[prog.activeCampaignKey]?.tutorialDone) return true;

  // Fallback für bestehende Spielstände aus v2.x (bereits Sterne in irgendeiner Kampagne/Welt vorhanden)
  const checkWorldsStars = (worldsData) => {
    if (!worldsData) return false;
    return [1, 2, 3, 4].some(w =>
      Object.values(worldsData[w]?.stars || {}).some(v => Number(v) > 0)
    );
  };
  if (checkWorldsStars(prog.worldsData)) return true;
  if (prog.campaigns && Object.values(prog.campaigns).some(c => c?.tutorialDone || checkWorldsStars(c?.worldsData))) {
    return true;
  }
  return false;
}

async function enterStudentGameAfterLogin(student, withSplash = false) {
  const returningToSavedCampaign = hasStudentChosenCampaignBefore(student);
  loadStudentIntoState(student);

  if (withSplash) {
    showScreen('screen-hub');
    updateUI();
    await playTitleSplash(`Willkommen in der Questakademie, ${playerState.username}!`, 2200);
  }

  if (returningToSavedCampaign) {
    // Variante A: Direkt in den zuletzt gespielten Klassen-Spielstand (z. B. Mathe 7) starten!
    showScreen('screen-hub');
    updateUI();

    if (!playerState.tutorialDone) {
      pauseAcademyHub(true);
      startStoryAndTutorialFlow({
        isReplay: false,
        onComplete: () => {
          pauseAcademyHub(false);
          updateUI();
          setTimeout(() => openAureliaReminderModal(), 220);
        }
      });
    }
  } else {
    // Allererster Login dieses Schülers -> Große Ursprungsbibliothek zur Klassenwahl öffnen!
    openGradeCampaignModal(true);
  }
}

// --- SCHÜLER LOGIN ---
document.getElementById('btn-login-student').onclick = async () => {
  const errBox = document.getElementById('login-error-box');
  const user = document.getElementById('login-user').value;
  const pass = document.getElementById('login-pass').value;

  const student = await authenticateStudent(user, pass);
  if (!student) {
    errBox.textContent = '❌ Name oder Zugangscode stimmt nicht. Tipp: Schau im Lehrer-Cockpit nach einem Schüler-Code oder scanne deinen QR-Code!';
    errBox.classList.remove('hidden');
    return;
  }

  errBox.classList.add('hidden');
  document.getElementById('login-pass').value = '';
  await enterStudentGameAfterLogin(student, false);
};

// --- LEHRER LOGIN (MULTI-LEHRER & ADMIN) ---
document.getElementById('btn-login-teacher').onclick = () => {
  openModal(
    '👨‍🏫 Lehrer-Cockpit Anmeldung',
    `<div class="space-y-3">
       <div>
         <label class="block text-xs text-slate-400 mb-1">Lehrer-Kennung (Haupt-Admin: <b>admin</b>):</label>
         <input id="input-teacher-user" type="text" value="admin" class="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2 text-white" />
       </div>
       <div>
         <label class="block text-xs text-slate-400 mb-1">Passwort / PIN:</label>
         <input id="input-teacher-pin" type="password" placeholder="Passwort (Standard: lehrer123)" class="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2 text-white" />
       </div>
       <div id="pin-err" class="hidden text-xs text-rose-400 font-bold">❌ Kennung oder Passwort stimmt nicht!</div>
       <button id="btn-confirm-teacher" class="w-full bg-emerald-600 hover:bg-emerald-500 font-bold py-2.5 rounded-xl text-white">
         🚀 Cockpit öffnen
       </button>
     </div>`
  );
  document.getElementById('btn-confirm-teacher').onclick = async () => {
    const u = document.getElementById('input-teacher-user').value;
    const p = document.getElementById('input-teacher-pin').value;
    const teacher = await authenticateTeacher(u, p);
    if (!teacher) {
      document.getElementById('pin-err').classList.remove('hidden');
      return;
    }
    closeModal();
    renderTeacherDashboard(openModal);
    showScreen('screen-teacher');
  };
};

document.querySelectorAll('#btn-change-teacher-pin').forEach(btn => {
  btn.onclick = async () => {
    const me = getActiveTeacher();
    const np = prompt(`Neues eigenes Passwort für "${me?.username || 'admin'}" festlegen (mind. 4 Zeichen):`);
    if (np && np.trim().length >= 4) {
      await changeActiveTeacherPassword(np.trim());
      alert('✅ Dein Lehrer-Passwort wurde aktualisiert!');
      renderTeacherDashboard(openModal);
    }
  };
});

// --- EINSTELLUNGEN ---
document.getElementById('btn-open-settings').onclick = () => {
  if (isTeacherMode) {
    openModal(
      '⚙️ Lehrer-Testmodus aktiv',
      `<p class="text-xs text-slate-300">Du befindest dich im Lehrer-Testprofil. Nutze oben den gelben Button <b>🛠️ Lehrer-Tools</b> für Cheats oder <b>↩️ Cockpit</b>, um zur Klassenverwaltung zurückzukehren.</p>
       <button id="btn-logout-teacher-mode" class="w-full bg-emerald-700 hover:bg-emerald-600 font-bold py-2.5 rounded-xl text-white">↩️ Zurück ins Lehrer-Cockpit</button>`
    );
    document.getElementById('btn-logout-teacher-mode').onclick = () => {
      closeModal();
      closeInventoryModal();
      stopDungeonRun();
      stopAcademyHub();
      stopOriginLibraryScreen();
      stopOverworldScreen();
      clearActiveStudent();
      showScreen('screen-teacher');
    };
    return;
  }

  openModal(
    '⚙️ Mein Konto (Name & Passwort)',
    `<div class="text-xs bg-slate-900/80 border border-slate-700 p-2.5 rounded-xl text-slate-400">
       Fester Klassen-Planname: <b class="text-white">${playerState.planName || 'Gast'}</b>
     </div>
     <div>
       <label class="block text-xs text-slate-400 mb-1">Mein eigener Spielername:</label>
       <input id="input-new-name" type="text" value="${playerState.username}" class="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white" />
     </div>
     <div>
       <label class="block text-xs text-slate-400 mb-1">Neues eigenes Passwort (optional):</label>
       <input id="input-new-pass" type="password" placeholder="Neues Passwort (mind. 4 Zeichen)" class="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white" />
     </div>
     <div id="settings-feedback" class="hidden text-xs font-bold"></div>
     <button id="btn-save-settings" class="w-full bg-indigo-600 hover:bg-indigo-500 font-bold py-2.5 rounded-xl text-white">Änderungen speichern</button>
     <button id="btn-logout" class="w-full bg-rose-900/50 hover:bg-rose-800/60 text-rose-300 font-semibold py-2 rounded-xl mt-1">Abmelden</button>`
  );

  document.getElementById('btn-save-settings').onclick = async () => {
    if (!activeStudentAccount) return;
    const newName = document.getElementById('input-new-name').value.trim();
    const newPass = document.getElementById('input-new-pass').value.trim();
    const fb = document.getElementById('settings-feedback');

    const res = await updateStudentCredentials(activeStudentAccount.id, newName, newPass);
    if (!res.ok) {
      fb.textContent = '❌ ' + res.msg;
      fb.className = 'text-xs font-bold text-rose-400';
      fb.classList.remove('hidden');
      return;
    }

    loadStudentIntoState(res.student);
    updateUI();
    closeModal();
  };

  document.getElementById('btn-logout').onclick = () => {
    closeModal();
    closeInventoryModal();
    stopDungeonRun();
    stopAcademyHub();
    stopOriginLibraryScreen();
    stopOverworldScreen();
    clearActiveStudent();
    const userInp = document.getElementById('login-user');
    const passInp = document.getElementById('login-pass');
    if (passInp) passInp.value = '';
    window.history.replaceState({}, document.title, window.location.pathname);
    showScreen('screen-login');
  };
};

document.getElementById('btn-open-character').onclick = () => triggerGlobalInventory();
document.getElementById('btn-open-v2-inventory')?.addEventListener('click', () => triggerGlobalInventory());
document.getElementById('btn-dungeon-open-inv')?.addEventListener('click', () => triggerGlobalInventory());

// Taste [I] öffnet überall das neue 4-Slot-Inventar inkl. Karte & 5-Sterne-Zielen
window.addEventListener('keydown', (e) => {
  if (e.code === 'KeyI' && !e.repeat && document.activeElement?.tagName !== 'INPUT') {
    if (!document.getElementById('v2-inventory-overlay')) {
      e.preventDefault();
      triggerGlobalInventory();
    }
  }
});

// Ausklappbarer "📘 Skript"-Drawer im Level (0px Scroll-Höhe!)
document.getElementById('btn-toggle-script-drawer')?.addEventListener('click', () => {
  const dr = document.getElementById('dg-script-drawer');
  if (!dr) return;
  dr.classList.toggle('hidden');
  if (!dr.classList.contains('hidden')) {
    document.getElementById('script-unread-dot')?.classList.add('hidden');
  }
});
document.getElementById('btn-close-script-drawer')?.addEventListener('click', () => {
  document.getElementById('dg-script-drawer')?.classList.add('hidden');
});
document.getElementById('hub-avatar').onclick = () => showScreen('screen-character');
document.getElementById('btn-hub-to-character').onclick = () => showScreen('screen-character');
document.getElementById('btn-hub-to-worlds').onclick = () => showScreen('screen-worlds');

document.querySelectorAll('.btn-back').forEach(btn => {
  btn.onclick = () => showScreen(btn.dataset.nav);
});

// NEU: Direkt darunter einfügen – meldet die aktive Lehrkraft sauber ab!
document.querySelectorAll('#screen-teacher .btn-back').forEach(btn => {
  btn.onclick = () => {
    logoutTeacher();
    showScreen('screen-login');
  };
});

const btnLvlInv = document.getElementById('btn-level-inventory');
if (btnLvlInv) btnLvlInv.onclick = () => triggerGlobalInventory();

const btnLvlShop = document.getElementById('btn-level-shop');
if (btnLvlShop) btnLvlShop.onclick = () => showScreen('screen-academy-hub');

const btnLvlGal = document.getElementById('btn-level-gallery');
if (btnLvlGal) {
  btnLvlGal.onclick = () => {
    const wId = playerState.activeWorldId || 1;
    openModal(`🏅 Medaillen-Galerie (Welt ${wId})`, renderGalleryModal(wId));
  };
}

initTeacherDashboard(openModal);

const urlParams = new URLSearchParams(window.location.search);
const qrToken = urlParams.get('qr');
if (qrToken) {
  const qrStudent = await authenticateByQrToken(qrToken);
  if (qrStudent) {
    window.history.replaceState({}, document.title, window.location.pathname);
    await enterStudentGameAfterLogin(qrStudent, true);
  } else {
    const errBox = document.getElementById('login-error-box');
    errBox.textContent = '⚠️ Dieser QR-Code ist abgelaufen (wurde zurückgesetzt). Bitte nutze deinen neuen QR-Code!';
    errBox.classList.remove('hidden');
  }
}

await withLoadingScreen(
  async (updateProg) => {
    await Promise.all([
      setSceneBackground('start'),
      preloadAllAssets(({ loaded, total, percent, phase }) => {
        updateProg({
          percent,
          detail: phase === 'build'
            ? '16-Bit-Sprites werden zusammengesetzt …'
            : `Grafiken geladen: ${loaded} / ${total}`,
          subtitle: phase === 'build'
            ? 'Fast geschafft – Pixel-Welten erwachen!'
            : 'Helden, Begleiter & Artefakte werden geladen …'
        });
      })
    ]);
    updateUI();
  },
  {
    title: 'QUESTAKADEMIE LÄDT …',
    subtitle: 'Helden, Begleiter & Artefakte werden geladen …',
    icon: '🏰',
    delayMs: 0,
    initialPercent: 4
  }
);

const verBadge = document.getElementById('start-version-badge');
if (verBadge) verBadge.textContent = `v${GAME_VERSION}`;
const verFoot = document.getElementById('start-version-footer');
if (verFoot) verFoot.textContent = `Version ${GAME_VERSION}`;
const copyEl = document.getElementById('start-copyright-line');
if (copyEl) copyEl.textContent = GAME_COPYRIGHT;
document.title = `QuestAcademy v${GAME_VERSION} – Physik Lern-RPG`;