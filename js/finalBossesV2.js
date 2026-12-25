// js/finalBossesV2.js
// Etappe 6: Die beiden großen Story-Finalkämpfe der Questakademie (mit 16-Bit-Arenen & Feuer-Erzmagier!)
// - Linkes Portal: Dunkler Magier QUESTLORD in seinem violetten Schatten-Sanktuarium (4 Phasen -> schaltet LUMINA frei!)
// - Rechtes rotes Portal: Ur-Erzmagier des Feuers / PARADOXON im Lava-Sanktuarium des 5. Bandes (5 Phasen bei 100% Sternen -> Prestige-Aura & Titel!)

import { WORLD_CONTENT, POTION_CATALOG } from './catalog.js';
import {
  playerState,
  isTeacherMode,
  getActiveHeroStats,
  getOwnedPetsList,
  getPotionCount,
  consumePotion,
  awardDiamonds,
  addWorldGems,
  markQuestlordDefeated,
  markSecretBossDefeated
} from './state.js';
import { SACRED_BOOKS, FIFTH_PET_LUMINA } from './itemsV2.js';
import { preloadAllAssets, CutSprites, spriteImg } from './sprites.js';
import { drawPaperDollHero, drawHeroFootAura, drawProceduralLuminaPet } from './paperDoll.js';
import { playChestOpeningAnimation } from './chestAnim.js';
import { SoundFX } from './dungeon.js?v=22';
import { MusicEngine } from './music.js';
import {
  QuestlordSprites,
  preloadQuestlordAndStoryAssets,
  drawFireInquisitorBoss,
  playEndingChronicle
} from './storyTutorialV2.js';
import { withLoadingScreen } from './loadingScreen.js';

const AW = 416;
const AH = 416;
const READ_LOCK_SEC = 5;

const POTION_SPRITES = {
  potion_heal: 'icon_potion_heal',
  potion_mana: 'icon_potion_mana',
  potion_shield: 'icon_potion_shield',
  potion_hourglass: 'icon_hourglass',
  potion_scroll: 'icon_scroll'
};

/* ================= BILD-LOADER FÜR DIE BEIDEN ENDBOSS-ARENEN ================= */
const BossArenaImages = {
  loaded: false,
  questlordBg: null,
  fireBg: null
};

function tryLoadArenaImage(urls) {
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

async function preloadFinalBossArenas() {
  if (BossArenaImages.loaded) return;
  const [qBg, fBg] = await Promise.all([
    tryLoadArenaImage([
      './assets/boss_questlord.jpeg',
      './assets/boss_questlord.jpg',
      './assets/boss_questlord.png'
    ]),
    tryLoadArenaImage([
      './assets/boss_fire.jpeg',
      './assets/boss_fire.jpg',
      './assets/boss_fire.png'
    ])
  ]);
  BossArenaImages.questlordBg = qBg;
  BossArenaImages.fireBg = fBg;
  BossArenaImages.loaded = true;
}

let bossAnimId = null;
let bossQuizTimer = null;
let keyDownFn = null;
let keyUpFn = null;

function cleanupBossListeners() {
  if (bossAnimId) { cancelAnimationFrame(bossAnimId); bossAnimId = null; }
  if (bossQuizTimer) { clearInterval(bossQuizTimer); bossQuizTimer = null; }
  if (keyDownFn) { window.removeEventListener('keydown', keyDownFn); keyDownFn = null; }
  if (keyUpFn) { window.removeEventListener('keyup', keyUpFn); keyUpFn = null; }
}

export function closeFinalBossOverlay() {
  cleanupBossListeners();
  document.getElementById('v2-final-boss-overlay')?.remove();
}

function shuffleArr(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Zieht eine anspruchsvolle Meister-Frage (oberes Drittel des Fragenkatalogs) aus der gewünschten Welt
function pickMasterQuestionFromWorld(worldId, usedSet) {
  const pool = WORLD_CONTENT[worldId]?.questions || [];
  if (!pool.length) return null;
  const startIdx = Math.floor(pool.length * 0.55);
  const hardSlice = pool.slice(startIdx).filter(q => !usedSet.has(q.q));
  const candidates = hardSlice.length ? hardSlice : pool.filter(q => !usedSet.has(q.q));
  const chosen = (candidates.length ? candidates : pool)[Math.floor(Math.random() * (candidates.length || pool.length))];
  if (chosen) usedSet.add(chosen.q);
  return {
    worldId,
    worldTitle: WORLD_CONTENT[worldId]?.title || `Welt ${worldId}`,
    qObj: chosen
  };
}

function resolveBossArenaPet() {
  if (playerState.preferredPet === 'none') return null;
  const owned = getOwnedPetsList();
  if (!owned.length) return null;
  if (playerState.preferredPet && playerState.preferredPet !== 'auto') {
    const p = owned.find(x => x.id === playerState.preferredPet);
    if (p) return p;
  }
  return owned.find(x => x.id === 'pet_lumina') || owned[0];
}

// Begehbare Innenfläche der beiden neuen 16-Bit-Arenen (hält Questen innerhalb der Lava-/Magierinnen und vor dem Altar-Podest!)
function isWalkableInBossArena(x, y, lootChest = null) {
  if (x < 62 || x > AW - 62) return false;
  if (y < 104 || y > AH - 52) return false;
  if (y < 142 && x > 146 && x < 270) return false;
  if (y > 336 && (x < 92 || x > AW - 92)) return false;
  // Solide Hitbox um die 36x36 Endboss-Truhe
  if (lootChest && Math.abs(x - lootChest.x) < 25 && (y + 10) > (lootChest.y - 14) && (y + 1) < (lootChest.y + 16)) {
    return false;
  }
  return true;
}

/**
 * Startet den mehrphasigen Endkampf gegen 'questlord' oder 'paradoxon' (Feuer-Erzmagier des 5. Bandes).
 * @param {'questlord'|'paradoxon'} bossType
 * @param {Object} callbacks - { onExitToHub }
 */
export async function startFinalBossEncounter(bossType = 'questlord', { onExitToHub = null } = {}) {
  closeFinalBossOverlay();
  await withLoadingScreen(
    () => Promise.all([preloadAllAssets(), preloadQuestlordAndStoryAssets(), preloadFinalBossArenas()]),
    { title: 'DAS SIEGEL ÖFFNET SICH …', subtitle: 'Sanktuarium des Endbosses wird geladen …', icon: '⚡', delayMs: 120 }
  );

  const isParadox = bossType === 'paradoxon';
  const heroStats = getActiveHeroStats();
  const activePet = resolveBossArenaPet();
  const petId = activePet?.id || null;

  const luminaBonus = petId === 'pet_lumina' ? 1 : 0;
  const maxHearts = 3 + (heroStats.maxHearts || 0) + (petId === 'pet_salamander' ? 1 : 0) + luminaBonus;
  const maxMana   = 3 + (heroStats.maxMana || 0) + (petId === 'pet_owl' ? 1 : 0) + luminaBonus;
  const startShields = (heroStats.startShield || 0) + (petId === 'pet_phoenix' ? 1 : 0);
  const baseSpeed = 2.5 * (1 + Math.min(0.45, (heroStats.speedPct || 0) / 100));
  const extraTimeSec = (heroStats.bossTimeSec || 0) + (petId === 'pet_griffin' ? 15 : 0) + (petId === 'pet_lumina' ? 10 : 0);

  const totalPhases = isParadox ? 5 : 4;
  const baseQuizSec = (isParadox ? 25 : 30) + extraTimeSec;
  const maxScrollsAllowed = 1 + (heroStats.extraScrollPerRun || 0);

  const BS = {
    firstWin: false,
    lootChest: null,
    bossType,
    isParadox,
    stage: 'intro', // 'intro' | 'arena' | 'quiz' | 'outro' | 'defeat'
    tick: 0,
    phase: 1,
    totalPhases,
    hearts: maxHearts,
    maxHearts,
    mana: maxMana,
    maxMana,
    shields: startShields,
    hourglassReady: false,
    scrollsUsed: 0,
    maxScrollsAllowed,
    usedQuestions: new Set(),

    // Echtzeit-Arena & Animations-Status für den Feuer-Erzmagier / Questlord
    dodgeFramesLeft: 240,
    bossVulnerable: false,
    bossX: 208,
    bossY: 162,
    bossTargetX: 208,
    bossTargetY: 162,
    bossRetargetCd: 25,
    bossDashBoost: 1,
    bossMeleeCd: 0,
    bossActionCd: 55,
    bossAnimState: 'idle', // 'idle' | 'move' | 'attack' | 'hit' | 'death'
    bossStateTick: 0,
    projectiles: [],

    px: 208,
    py: 316,
    knockVx: 0,
    knockVy: 0,
    speed: baseSpeed,
    facing: 'right',
    moving: false,
    attackTimer: 0,
    invulnTimer: 0,
    animPos: 0,
    keys: {},
    joy: { active: false, id: null, sx: 0, sy: 0, vx: 0, vy: 0, ix: 0, iy: 0, maxT: 0, t0: 0 }
  };

  MusicEngine.playWorldTheme(isParadox ? 3 : 2, true);

  const root = document.createElement('div');
  root.id = 'v2-final-boss-overlay';
  root.className = 'fixed inset-0 z-[90] bg-slate-950/98 flex flex-col items-center justify-center p-2.5 sm:p-4 select-none overflow-y-auto';
  document.body.appendChild(root);

  const exitBackToLibrary = () => {
    closeFinalBossOverlay();
    MusicEngine.stopToHub();
    onExitToHub?.();
  };

  /* ================= INTRO-DIALOG VOR DEM KAMPF ================= */
  const INTRO_LINES = isParadox
    ? [
        { speaker: '🔥 Das Rote Portal des Fünften Bandes', text: 'Du trittst durch den erwachten roten Steinring hinab in das lodernde Lava-Sanktuarium im Inneren des fünften Buches …' },
        { speaker: '🔥 Ignis-Paradoxon, Hüter der Ur-Flamme', text: '„DU HAST MICH BEREITS AM SCHLOSSPLATZ GESEHEN, SCHÜLER! Questlord war nur mein Werkzeug – hier im Herzen des fünften Bandes herrscht meine wahre Flammenmacht!“' },
        { speaker: '⚔️ Schüler Questen', text: '„Mit dem Wissen aller 100 Sterne werde ich deine fünf Flammen-Siegel brechen und das fünfte Buch für immer reinigen!“' }
      ]
    : [
        { speaker: '📚 Die 4 Heiligen Bücher', text: 'Smaragd, Rubin, Saphir und Topas leuchten vereint auf! Das violette Portal führt dich direkt in Questlords dunkles Sanktuarium!' },
        { speaker: '🟣 Dunkler Magier Questlord', text: '„Questen?! Du wagst es, mir die vier Bücher entgegenzuhalten? Mit der Schattenmacht des fünften Bandes werde ich die Akademie für immer versiegeln!“' },
        { speaker: '⚔️ Schüler Questen', text: '„Lass das verbotene Buch los! Ich werde deine Schatten-Zauber abwehren und deinen Fluch über Questland brechen!“' }
      ];

  let introIdx = 0;

  function renderBossShell() {
    const bossTitle = isParadox ? '🔥 FINALE • ERZMAGIER DER UR-FLAMME' : '🟣 ENDBOSS • MAGIER QUESTLORD';
    const accentBorder = isParadox ? 'border-orange-500' : 'border-purple-500';

    root.innerHTML = `
      <div class="w-full max-w-[540px] space-y-2">
        <!-- Obere Boss-Kopfleiste -->
        <div class="retro-box px-3 py-1.5 flex flex-wrap items-center justify-between gap-2 ${accentBorder}">
          <button id="btn-flee-finalboss" type="button" class="text-xs bg-slate-800 hover:bg-slate-700 px-2.5 py-1 rounded-lg border border-slate-600 font-bold text-slate-200">
            ← Rückzug
          </button>
          <span class="font-pixel text-[10px] sm:text-xs ${isParadox ? 'text-orange-300' : 'text-purple-300'}">${bossTitle}</span>
          <div class="flex items-center gap-1.5">
            ${isTeacherMode ? `<button id="btn-teacher-boss-win" type="button" class="text-[10px] bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold px-2 py-0.5 rounded-lg">🛠️ Sofort-Sieg</button>` : ''}
            <span id="fb-phase-pill" class="text-[11px] font-extrabold px-2 py-0.5 rounded-lg bg-slate-900 border border-white/15 text-white">
              Siegel 1/${BS.totalPhases}
            </span>
          </div>
        </div>

        <!-- Boss-Lebensbalken -->
        <div class="retro-box px-3 py-2 bg-[#141022]">
          <div class="flex items-center justify-between text-[11px] font-extrabold mb-1">
            <span class="${isParadox ? 'text-orange-300' : 'text-purple-300'}">${isParadox ? 'Ur-Flammen-Barriere (5 Siegel)' : 'Questlords Dunkles Siegel (4 Siegel)'}</span>
            <span id="fb-state-hint" class="text-amber-300">Weiche den Projektilen aus!</span>
          </div>
          <div class="w-full bg-slate-900 h-2.5 rounded-full overflow-hidden border border-slate-700">
            <div id="fb-hp-bar" class="${isParadox ? 'bg-gradient-to-r from-red-600 via-orange-500 to-amber-300' : 'bg-gradient-to-r from-purple-600 via-fuchsia-500 to-rose-400'} h-full transition-all duration-300" style="width: 100%"></div>
          </div>
        </div>

        <!-- 416x416 Echtzeit-Boss-Arena + Dialog-/Quiz-Overlays -->
        <div class="relative w-full aspect-square retro-box p-1 bg-[#0b0d18] overflow-hidden" style="touch-action:none;">
          <canvas id="finalBossCanvas" width="416" height="416" class="w-full h-full rounded" style="touch-action:none;"></canvas>

          <!-- Story-Dialog-Box (Intro & Outro) -->
          <div id="fb-dialog-box" class="hidden absolute inset-x-2.5 bottom-2.5 z-20 retro-box bg-slate-950/96 border-amber-400 p-3.5 space-y-2 shadow-2xl">
            <div id="fb-dialog-speaker" class="text-xs font-extrabold text-amber-300"></div>
            <p id="fb-dialog-text" class="text-xs sm:text-sm text-slate-100 leading-relaxed"></p>
            <div class="flex justify-end">
              <button id="btn-fb-dialog-next" type="button" class="px-4 py-1.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-xs">
                Weiter ▶
              </button>
            </div>
          </div>

          <!-- Boss-Physik-Prüfung (Overlay direkt über der Arena) -->
          <div id="fb-quiz-box" class="hidden absolute inset-2 z-30 retro-box bg-slate-950/98 border-amber-400 p-3.5 overflow-y-auto flex flex-col justify-between"></div>
        </div>

        <!-- Unteres Schnell-Deck: Herzen, Mana, Schilde, Aktion & alle 5 Rucksack-Tränke -->
        <div class="retro-box p-2.5 bg-[#151926] space-y-2">
          <div class="flex items-center justify-between gap-2 pb-2 border-b border-slate-800">
            <div id="fb-hero-status" class="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-extrabold"></div>
            <button id="btn-fb-strike" type="button" class="px-4 py-2 rounded-xl bg-gradient-to-b from-amber-400 to-amber-600 border-2 border-amber-200 shadow-[0_3px_0_#78350f] active:translate-y-0.5 text-slate-950 font-extrabold text-xs shrink-0">
              ⚔️ ANGRIFF
            </button>
          </div>
          <div>
            <div class="text-[10px] uppercase tracking-wider font-extrabold text-amber-300 mb-1">
              🧪 Tränke, Uhr & Schriftrolle (Live im Bosskampf einsetzbar)
            </div>
            <div id="fb-potions-row" class="grid grid-cols-5 gap-1.5"></div>
          </div>
        </div>
      </div>
    `;

    document.getElementById('btn-flee-finalboss').onclick = exitBackToLibrary;
    const teachWin = document.getElementById('btn-teacher-boss-win');
    if (teachWin) teachWin.onclick = () => triggerBossDefeatedOutro();
    document.getElementById('btn-fb-strike').onclick = () => attemptStrikeBoss();

    bindBossArenaControls(document.getElementById('finalBossCanvas'));
    updateBossHUD();
    showIntroStep();
  }

  function showIntroStep() {
    const box = document.getElementById('fb-dialog-box');
    const line = INTRO_LINES[introIdx];
    box.classList.remove('hidden');
    document.getElementById('fb-dialog-speaker').textContent = line.speaker;
    document.getElementById('fb-dialog-text').textContent = line.text;

    document.getElementById('btn-fb-dialog-next').onclick = () => {
      SoundFX.interact();
      introIdx++;
      if (introIdx >= INTRO_LINES.length) {
        box.classList.add('hidden');
        startNextDodgeWave();
      } else {
        showIntroStep();
      }
    };
  }

  function updateBossHUD() {
    const hpPct = Math.max(0, Math.round(((BS.totalPhases - (BS.phase - 1)) / BS.totalPhases) * 100));
    const hpBar = document.getElementById('fb-hp-bar');
    if (hpBar) hpBar.style.width = `${(BS.stage === 'outro' || BS.stage === 'loot') ? 0 : hpPct}%`;

    const pill = document.getElementById('fb-phase-pill');
    if (pill) pill.textContent = `Siegel ${Math.min(BS.phase, BS.totalPhases)}/${BS.totalPhases}`;

    const stEl = document.getElementById('fb-hero-status');
    if (stEl) {
      const hStr = '❤️'.repeat(Math.max(0, BS.hearts)) + '🖤'.repeat(Math.max(0, BS.maxHearts - BS.hearts));
      const mStr = '💧'.repeat(Math.max(0, BS.mana)) + '⚪'.repeat(Math.max(0, BS.maxMana - BS.mana));
      const sBadge = BS.shields > 0 ? `<span class="text-cyan-300">🛡️×${BS.shields}</span>` : '';
      const uBadge = BS.hourglassReady ? `<span class="text-amber-300">⏳×2 Zeit</span>` : '';
      stEl.innerHTML = `<span>${hStr}</span><span>${mStr}</span>${sBadge}${uBadge}`;
    }

    const pRow = document.getElementById('fb-potions-row');
    if (pRow) {
      pRow.innerHTML = POTION_CATALOG.map(p => {
        const cnt = getPotionCount(p.id);
        return `
          <button type="button" data-fb-pot="${p.id}" ${cnt <= 0 ? 'disabled' : ''}
            title="${p.name} (${cnt}×)"
            class="p-1.5 rounded-xl border text-center flex flex-col items-center justify-center gap-0.5 transition ${
              cnt > 0 ? 'bg-slate-900 hover:bg-slate-800 border-slate-600 text-white' : 'bg-slate-950/60 border-slate-800/80 opacity-40 cursor-not-allowed'
            }">
            ${spriteImg(POTION_SPRITES[p.id], p.icon, 'w-5 h-5')}
            <span class="text-[10px] font-extrabold ${cnt > 0 ? 'text-amber-300' : 'text-slate-500'}">${cnt}×</span>
          </button>
        `;
      }).join('');

      pRow.querySelectorAll('[data-fb-pot]').forEach(btn => {
        btn.onclick = () => usePotionInBossFight(btn.dataset.fbPot);
      });
    }
  }

  function usePotionInBossFight(pid) {
    if (BS.stage !== 'arena' && BS.stage !== 'quiz') return;

    if (pid === 'potion_heal') {
      if (BS.hearts >= BS.maxHearts || !consumePotion('potion_heal')) return;
      BS.hearts = Math.min(BS.maxHearts, BS.hearts + 1);
      SoundFX.pickup();
    } else if (pid === 'potion_mana') {
      if (BS.mana >= BS.maxMana || !consumePotion('potion_mana')) return;
      BS.mana = Math.min(BS.maxMana, BS.mana + 2);
      SoundFX.pickup();
    } else if (pid === 'potion_shield') {
      if (!consumePotion('potion_shield')) return;
      BS.shields += 1;
      SoundFX.pickup();
    } else if (pid === 'potion_hourglass') {
      if (BS.hourglassReady || !consumePotion('potion_hourglass')) return;
      BS.hourglassReady = true;
      SoundFX.secret();
    } else if (pid === 'potion_scroll') {
      if (BS.stage !== 'quiz') {
        document.getElementById('fb-state-hint').textContent = '📜 Schriftrolle erst im offenen Rätsel nutzbar!';
        return;
      }
    }
    updateBossHUD();
  }

  function damageHeroInBoss(fromX = null, fromY = null) {
    if (BS.invulnTimer > 0) return;

    if (fromX !== null && fromY !== null) {
      const dx = BS.px - fromX;
      const dy = BS.py - fromY;
      const dist = Math.max(1, Math.hypot(dx, dy));
      BS.knockVx = (dx / dist) * 5.4;
      BS.knockVy = (dy / dist) * 5.4;
    }

    if (BS.shields > 0) {
      BS.shields -= 1;
      BS.invulnTimer = 60; // 1 Sekunde Schutz
      SoundFX.hint();
      updateBossHUD();
      return;
    }
    BS.hearts -= 1;
    const invBonus = 1 + (heroStats.invulnBonusPct || 0) / 100;
    BS.invulnTimer = Math.round(60 * invBonus); // Basis: exakt 1 Sekunde (60 Ticks)
    SoundFX.wrong();
    updateBossHUD();

    if (BS.hearts <= 0) {
      triggerHeroDefeat();
    }
  }

  /* ================= WECHSEL ZWISCHEN AUSWEICH-PHASE & WISSENS-DUELL ================= */
  function startNextDodgeWave() {
    BS.stage = 'arena';
    BS.bossVulnerable = false;
    BS.bossAnimState = 'move';
    BS.bossStateTick = 0;
    BS.projectiles = [];
    BS.dodgeFramesLeft = isParadox ? 270 : 230;
    const hint = document.getElementById('fb-state-hint');
    if (hint) hint.textContent = isParadox ? '🔥 Weiche den Flammen-Salven aus!' : '⚡ Weiche den Schatten-Sphären aus!';
    updateBossHUD();
  }

  function attemptStrikeBoss() {
    if (BS.stage === 'loot' && BS.lootChest && !BS.lootChest.opened) {
      BS.attackTimer = 16;
      SoundFX.swing();
      if (Math.hypot(BS.px - BS.lootChest.x, BS.py - BS.lootChest.y) <= 58) {
        BS.lootChest.opened = true;
        BS.stage = 'outro';
        showGrandRewardCeremony(BS.firstWin);
      } else {
        const hint = document.getElementById('fb-state-hint');
        if (hint) hint.textContent = '⬆️ Laufe direkt an die Truhe heran & drücke ⚔️ ANGRIFF!';
      }
      return;
    }
    if (BS.stage !== 'arena') return;
    BS.attackTimer = 16;
    SoundFX.swing();

    if (!BS.bossVulnerable) {
      const hint = document.getElementById('fb-state-hint');
      if (hint) hint.textContent = '🛡️ Schild noch aktiv – weiche kurz weiter aus!';
      return;
    }
    const dist = Math.hypot(BS.px - BS.bossX, BS.py - BS.bossY);
    if (dist <= 92) {
      openBossPhaseQuiz();
    } else {
      const hint = document.getElementById('fb-state-hint');
      if (hint) hint.textContent = '⬆️ Laufe näher an den geschwächten Boss heran & drücke ANGRIFF!';
    }
  }

  function openBossPhaseQuiz() {
    BS.stage = 'quiz';
    BS.joy.active = false;
    BS.projectiles = [];
    SoundFX.interact();

    const targetWorld = BS.phase <= 4 ? BS.phase : ([1, 2, 3, 4][Math.floor(Math.random() * 4)]);
    const picked = pickMasterQuestionFromWorld(targetWorld, BS.usedQuestions);
    if (!picked || !picked.qObj) {
      advancePhaseAfterCorrect();
      return;
    }

    const qObj = picked.qObj;
    const opts = shuffleArr(qObj.options.map((t, i) => ({ text: t, isCorrect: i === qObj.correct })));
    const totalSec = BS.hourglassReady ? baseQuizSec * 2 : baseQuizSec;
    BS.hourglassReady = false;
    updateBossHUD();

    let readRemMs = READ_LOCK_SEC * 1000;
    let quizRemMs = totalSec * 1000;
    let hintUsed = false;
    let answered = false;

    const qBox = document.getElementById('fb-quiz-box');
    qBox.classList.remove('hidden');

    const bookMeta = SACRED_BOOKS[targetWorld];
    const canUseScroll = getPotionCount('potion_scroll') > 0 && BS.scrollsUsed < BS.maxScrollsAllowed;

    qBox.innerHTML = `
      <div class="space-y-2.5">
        <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-700 pb-1.5">
          <span class="font-pixel text-[9px] text-amber-300">
            ${bookMeta.icon} SIEGEL ${BS.phase}/${BS.totalPhases} • ${picked.worldTitle.toUpperCase()}
          </span>
          <span id="fb-q-timer" class="font-mono text-xs font-extrabold text-amber-300">⏳ Lesen (${READ_LOCK_SEC}s)</span>
        </div>

        <div class="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
          <div id="fb-q-bar" class="bg-amber-400 h-full transition-all duration-150" style="width:100%"></div>
        </div>

        <button id="btn-fb-q-next" type="button" class="hidden w-full py-3 px-4 rounded-xl font-extrabold text-xs sm:text-sm tracking-wide shadow-lg"></button>

        <p class="text-xs sm:text-sm font-bold text-white leading-snug bg-slate-900 p-2.5 rounded-xl border border-slate-700">${qObj.q}</p>

        <div id="fb-q-hint" class="hidden text-xs bg-sky-950/85 border border-sky-400/60 text-sky-200 p-2 rounded-lg"></div>

        <div class="space-y-1.5">
          ${['A', 'B', 'C', 'D'].map((L, i) => `
            <button type="button" data-fb-opt="${i}" disabled class="fb-opt quiz-option w-full p-2.5 text-xs text-slate-100 flex items-start gap-2.5 opacity-50 cursor-not-allowed">
              <span class="font-pixel text-[9px] px-1.5 py-0.5 rounded bg-slate-800 text-amber-300">${L}</span>
              <span>${opts[i].text}</span>
            </button>
          `).join('')}
        </div>

        <div id="fb-q-feedback" class="hidden rounded-xl p-2.5 border text-xs"></div>
      </div>

      <div id="fb-q-footer" class="pt-2 border-t border-slate-800 flex flex-wrap items-center justify-between gap-2 mt-2">
        <div class="flex items-center gap-1.5">
          <button id="btn-fb-q-mana" type="button" ${BS.mana <= 0 ? 'disabled' : ''} class="px-2.5 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 disabled:opacity-40 text-white font-bold text-xs">
            🔮 50:50 (-1 💧)
          </button>
          ${canUseScroll ? `
            <button id="btn-fb-q-scroll" type="button" class="px-2.5 py-1.5 rounded-lg bg-amber-500/25 hover:bg-amber-500/40 border border-amber-400 text-amber-200 font-bold text-xs">
              📜 Schriftrolle lösen
            </button>
          ` : ''}
        </div>
      </div>
    `;

    const optBtns = Array.from(qBox.querySelectorAll('.fb-opt'));

    const resolveAnswer = (isRight, chosenBtn = null, timeout = false) => {
      if (answered) return;
      answered = true;
      if (bossQuizTimer) { clearInterval(bossQuizTimer); bossQuizTimer = null; }

      optBtns.forEach((b, i) => {
        b.disabled = true;
        if (opts[i].isCorrect) b.classList.add('correct');
      });
      if (!isRight && chosenBtn) chosenBtn.classList.add('wrong');

      const fb = document.getElementById('fb-q-feedback');
      const nextBtn = document.getElementById('btn-fb-q-next');
      document.getElementById('fb-q-footer')?.classList.add('hidden');

      if (isRight) {
        SoundFX.correct();
        BS.bossAnimState = 'hit';
        BS.bossStateTick = 0;
        fb.className = 'rounded-xl p-2.5 border bg-emerald-950/85 border-emerald-400 text-emerald-100 text-xs';
        fb.innerHTML = `<b>⚡ SIEGEL ${BS.phase} GEBROCHEN!</b> ${qObj.explanation || ''}`;
        fb.classList.remove('hidden');

        nextBtn.className = 'w-full py-3 px-4 rounded-xl bg-gradient-to-r from-emerald-400 via-amber-300 to-emerald-400 hover:brightness-110 text-slate-950 font-extrabold text-xs sm:text-sm tracking-wide border-2 border-white shadow-[0_0_20px_rgba(52,211,153,0.85)] animate-pulse flex items-center justify-center gap-2 cursor-pointer transition';
        nextBtn.innerHTML = BS.phase >= BS.totalPhases
          ? '<span>🏆</span><span>LETZTES SIEGEL GEBROCHEN! WEITER ▶</span>'
          : `<span>⚡</span><span>SIEGEL ${BS.phase} GEBROCHEN! WEITERKÄMPFEN ▶</span>`;
        nextBtn.classList.remove('hidden');
        qBox.scrollTop = 0;
        nextBtn.onclick = () => {
          qBox.classList.add('hidden');
          advancePhaseAfterCorrect();
        };
      } else {
        BS.bossAnimState = 'attack';
        BS.bossStateTick = 0;
        BS.invulnTimer = 0;
        damageHeroInBoss();
        if (BS.stage === 'defeat') return;

        fb.className = 'rounded-xl p-2.5 border bg-rose-950/85 border-rose-400 text-rose-100 text-xs';
        fb.innerHTML = `<b>${timeout ? '⏰ ZEIT ABGELAUFEN!' : '💥 GEGENZAUBER ERWISCHT DICH!'}</b> ${qObj.explanation || ''}`;
        fb.classList.remove('hidden');

        nextBtn.className = 'w-full py-3 px-4 rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 hover:brightness-110 text-slate-950 font-extrabold text-xs sm:text-sm tracking-wide border-2 border-amber-100 shadow-[0_0_18px_rgba(251,191,36,0.7)] animate-pulse flex items-center justify-center gap-2 cursor-pointer transition';
        nextBtn.innerHTML = '<span>⚔️</span><span>VERSTANDEN – WEITERKÄMPFEN ▶</span>';
        nextBtn.classList.remove('hidden');
        qBox.scrollTop = 0;
        nextBtn.onclick = () => {
          qBox.classList.add('hidden');
          startNextDodgeWave();
        };
      }
    };

    if (bossQuizTimer) clearInterval(bossQuizTimer);
    bossQuizTimer = setInterval(() => {
      const tEl = document.getElementById('fb-q-timer');
      const bEl = document.getElementById('fb-q-bar');
      if (readRemMs > 0) {
        readRemMs -= 200;
        if (readRemMs > 0) {
          if (tEl) tEl.textContent = `⏳ Lesen (${Math.ceil(readRemMs / 1000)}s)`;
        } else {
          optBtns.forEach(b => {
            if (!answered && !b.classList.contains('eliminated')) {
              b.disabled = false;
              b.classList.remove('opacity-50', 'cursor-not-allowed');
            }
          });
        }
        return;
      }

      quizRemMs -= 200;
      const secLeft = Math.max(0, Math.ceil(quizRemMs / 1000));
      if (tEl) tEl.textContent = `⏱️ ${secLeft}s`;
      if (bEl) bEl.style.width = `${Math.max(0, (quizRemMs / (totalSec * 1000)) * 100)}%`;
      if (quizRemMs <= 0) resolveAnswer(false, null, true);
    }, 200);

    optBtns.forEach((btn, idx) => {
      btn.onclick = () => {
        if (readRemMs > 0 || answered) return;
        resolveAnswer(opts[idx].isCorrect, btn, false);
      };
    });

    qBox.querySelector('#btn-fb-q-mana').onclick = () => {
      if (hintUsed || BS.mana <= 0 || answered) return;
      hintUsed = true;
      const freeChance = heroStats.freeHintChancePct || 0;
      const isFree = Math.random() * 100 < freeChance;
      if (!isFree) BS.mana -= 1;
      SoundFX.hint();
      updateBossHUD();

      const hBox = document.getElementById('fb-q-hint');
      hBox.innerHTML = `🔮 <b>Tipp${isFree ? ' (Gratis!)' : ''}:</b> ${qObj.hint || ''}`;
      hBox.classList.remove('hidden');

      let cut = 0;
      optBtns.forEach((b, i) => {
        if (!opts[i].isCorrect && cut < 2) {
          cut++;
          b.classList.add('eliminated');
          b.disabled = true;
        }
      });
    };

    const scrBtn = qBox.querySelector('#btn-fb-q-scroll');
    if (scrBtn) {
      scrBtn.onclick = () => {
        if (answered || !consumePotion('potion_scroll')) return;
        BS.scrollsUsed += 1;
        updateBossHUD();
        resolveAnswer(true, null, false);
      };
    }
  }

  function advancePhaseAfterCorrect() {
    if (BS.phase >= BS.totalPhases) {
      triggerBossDefeatedOutro();
    } else {
      BS.phase += 1;
      SoundFX.secret();
      startNextDodgeWave();
    }
  }

  /* ================= STORY-EPILOG & LEGENDÄRE BELOHNUNGEN ================= */
  function triggerBossDefeatedOutro() {
    if (bossQuizTimer) { clearInterval(bossQuizTimer); bossQuizTimer = null; }
    document.getElementById('fb-quiz-box')?.classList.add('hidden');
    BS.stage = 'outro';
    BS.bossX = 208;
    BS.bossY = 212;
    BS.bossAnimState = 'death'; // Feuer-Erzmagier spielt im Epilog seine echte Death-Animation ab!
    BS.bossStateTick = 0;
    BS.projectiles = [];
    SoundFX.victory();
    updateBossHUD();

    const firstWin = isParadox ? !playerState.secretBossDefeated : !playerState.questlordDefeated;
    BS.firstWin = firstWin;

    if (isParadox) {
      markSecretBossDefeated();
    } else {
      markQuestlordDefeated();
    }

    const OUTRO_LINES = isParadox
      ? [
          { speaker: '🔥 Die Ur-Flamme erlischt', text: 'Mit dem fünften gebrochenen Siegel sinkt der Erzmagier der Ur-Flamme in die Knie! Die lodernden Ketten des fünften Buches lösen sich in goldenes Licht auf.' },
          { speaker: '📒 Der Goldene Kodex der Einheit', text: 'Zurück bleibt der gereinigte Goldene Kodex! Zum ersten Mal in der Geschichte von Questland sind alle fünf Bücher in vollkommener Harmonie vereint.' },
          { speaker: '🧙‍♀️ Oberbibliothekarin Aurelia', text: '„Unfassbar, Questen! Du hast nicht nur Questland gerettet, sondern auch den Hüter des fünften Bandes bezwungen. Trage von nun an die Ehren-Insignien des Goldenen Kodex!“' }
        ]
      : [
          { speaker: '💥 Der Fluch zerbricht!', text: 'Ein strahlender Lichtblitz aus den vier heiligen Büchern hüllt Questlord ein. Die finstere Rüstung zerfällt zu Staub – und der ehemalige Musterschüler sinkt erschöpft auf die Knie.' },
          { speaker: '🙇 Ehemaliger Schüler (befreit)', text: '„Danke, Questen … der Bann über den Dörfern ist gebrochen! Aber hör mir gut zu: Ich habe das fünfte Buch nicht beherrscht … IM INNEREN WARTET DER WAHRE HÜTER DER UR-FLAMME!“' },
          { speaker: '🐉 Wächter der Bibliothek', text: '„Nimm den Kodex-Drachen LUMINA an deine Seite! Sobald du alle 100 Sterne in Questland vereint hast, erwacht in der Bibliothek rechts das ROTE PORTAL zum allerletzten Duell!“' }
        ];

    let outIdx = 0;
    const dBox = document.getElementById('fb-dialog-box');
    dBox.classList.remove('hidden');

    const renderOutroLine = () => {
      document.getElementById('fb-dialog-speaker').textContent = OUTRO_LINES[outIdx].speaker;
      document.getElementById('fb-dialog-text').textContent = OUTRO_LINES[outIdx].text;
      document.getElementById('btn-fb-dialog-next').onclick = () => {
        SoundFX.interact();
        outIdx++;
        if (outIdx < OUTRO_LINES.length) {
          renderOutroLine();
        } else {
          dBox.classList.add('hidden');
          // Physische Endboss-Truhe mitten in der Arena spawnen!
          let cx = 208, cy = 248;
          if (Math.hypot(BS.px - cx, BS.py - cy) < 40) cy = 206;
          BS.stage = 'loot';
          BS.lootChest = {
            x: cx,
            y: cy,
            tier: isParadox ? 'paradox' : 'questlord',
            opened: false
          };
          SoundFX.secret();
          const hint = document.getElementById('fb-state-hint');
          if (hint) hint.textContent = '🎁 Laufe zur Meister-Truhe & drücke ⚔️ ANGRIFF / [E]!';
        }
      };
    };
    renderOutroLine();
  }

  function showGrandRewardCeremony(firstWin) {
    const playEpilogueThenExit = () => {
      closeFinalBossOverlay();
      playEndingChronicle(isParadox ? 'paradoxon' : 'questlord', {
        onComplete: () => {
          MusicEngine.stopToHub();
          onExitToHub?.();
        }
      });
    };
    if (isParadox) {
      if (firstWin) {
        awardDiamonds(10);
        [1, 2, 3, 4].forEach(w => addWorldGems(w, 50));
        playChestOpeningAnimation({
          tier: 'paradox',
          badge: '👑 100 % & ALLERLETZTER BOSS BEZWUNGEN!',
          itemHtml: spriteImg('pet_lumenling', '🦎', 'w-16 h-16'),
          title: 'Ur-Echse Lumenling, Prestige-Aura & Titel!',
          subtitle: 'Plus +10 💎 Diamanten & je +50 aller Welt-Edelsteine! Haustier, Aura & Titel warten in der Garderobe!',
          isJackpot: true,
          soundFX: SoundFX,
          onComplete: playEpilogueThenExit
        });
      } else {
        awardDiamonds(5);
        [1, 2, 3, 4].forEach(w => addWorldGems(w, 25));
        playChestOpeningAnimation({
          tier: 'paradox',
          badge: '🔥 MEISTER-TRIBUT DER UR-FLAMME!',
          itemHtml: spriteImg('icon_diamond', '💎', 'w-16 h-16'),
          title: '+5 Diamanten & je +25 Welt-Edelsteine!',
          subtitle: 'Lumenling begleitet dich bereits – die Ur-Flamme belohnt deinen erneuten Triumph mit reichen Schätzen!',
          isJackpot: true,
          soundFX: SoundFX,
          onComplete: playEpilogueThenExit
        });
      }
    } else {
      if (firstWin) {
        awardDiamonds(5);
        [1, 2, 3, 4].forEach(w => addWorldGems(w, 25));
        playChestOpeningAnimation({
          tier: 'questlord',
          badge: '🐉 HAUSTIER FREIGESCHALTET!',
          itemHtml: spriteImg('pet_lumina', FIFTH_PET_LUMINA.icon, 'w-16 h-16'),
          title: FIFTH_PET_LUMINA.name,
          subtitle: `${FIFTH_PET_LUMINA.shortBonus} • Plus +5 💎 Diamanten & je +25 Welt-Edelsteine! (In der Garderobe ausrüstbar!)`,
          isJackpot: true,
          soundFX: SoundFX,
          onComplete: playEpilogueThenExit
        });
      } else {
        awardDiamonds(3);
        [1, 2, 3, 4].forEach(w => addWorldGems(w, 15));
        playChestOpeningAnimation({
          tier: 'questlord',
          badge: '🟣 SCHATTEN-SCHATZTRUHE GEPLÜNDERT!',
          itemHtml: spriteImg('icon_diamond', '💎', 'w-16 h-16'),
          title: '+3 Diamanten & je +15 Welt-Edelsteine!',
          subtitle: `${FIFTH_PET_LUMINA.name} ist bereits in deinem Besitz – für deinen erneuten Sieg erhältst du Akademie-Diamanten & Edelsteine!`,
          isJackpot: true,
          soundFX: SoundFX,
          onComplete: playEpilogueThenExit
        });
      }
    }
  }

  function triggerHeroDefeat() {
    BS.stage = 'defeat';
    if (bossQuizTimer) { clearInterval(bossQuizTimer); bossQuizTimer = null; }
    const qBox = document.getElementById('fb-quiz-box');
    qBox.classList.remove('hidden');
    qBox.innerHTML = `
      <div class="my-auto text-center space-y-3 p-4">
        <div class="text-4xl">💔</div>
        <h3 class="font-pixel text-xs text-rose-400">${isParadox ? 'VON DER UR-FLAMME ZURÜCKGEDRÄNGT!' : 'QUESTLORDS SCHATTEN WAREN ZU STARK!'}</h3>
        <p class="text-xs text-slate-300 leading-relaxed">
          Rüste dich im <b>Shop</b> mit stärkeren Rüstungen, Stiefeln oder Schutz-Elixieren aus – oder lege im <b>🎒 Inventar</b> deine besten Boss-Waffen und Ringe an!
        </p>
        <div class="flex gap-2 justify-center pt-2">
          <button id="btn-fb-retry" type="button" class="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs">
            ⚔️ Sofort erneut versuchen
          </button>
          <button id="btn-fb-back-hub" type="button" class="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-600 text-white font-bold text-xs">
            🏰 Zurück in die Bibliothek
          </button>
        </div>
      </div>
    `;
    qBox.querySelector('#btn-fb-retry').onclick = () => startFinalBossEncounter(bossType, { onExitToHub });
    qBox.querySelector('#btn-fb-back-hub').onclick = exitBackToLibrary;
  }

  /* ================= ECHTZEIT-ARENA-LOOP & BOSS-RENDERING ================= */
  function bindBossArenaControls(canvasEl) {
    keyDownFn = (e) => {
      BS.keys[e.code] = true;
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) e.preventDefault();
      if ((e.code === 'Space' || e.code === 'KeyE') && !e.repeat && (BS.stage === 'arena' || BS.stage === 'loot')) attemptStrikeBoss();
    };
    keyUpFn = (e) => { BS.keys[e.code] = false; };
    window.addEventListener('keydown', keyDownFn);
    window.addEventListener('keyup', keyUpFn);

    if (!canvasEl) return;
    const MAX_R = 36;
    const start = (x, y, id) => {
      if (BS.stage !== 'arena' && BS.stage !== 'loot') return;
      Object.assign(BS.joy, { active: true, id, sx: x, sy: y, vx: 0, vy: 0, ix: x, iy: y, maxT: 0, t0: performance.now() });
    };
    const move = (x, y) => {
      if (!BS.joy.active) return;
      BS.joy.maxT = Math.max(BS.joy.maxT, Math.hypot(x - BS.joy.ix, y - BS.joy.iy));
      const dx = x - BS.joy.sx, dy = y - BS.joy.sy;
      const d = Math.hypot(dx, dy);
      if (d > MAX_R) { BS.joy.sx = x - (dx / d) * MAX_R; BS.joy.sy = y - (dy / d) * MAX_R; }
      if (d < 7) { BS.joy.vx = 0; BS.joy.vy = 0; }
      else { BS.joy.vx = dx / d; BS.joy.vy = dy / d; }
    };
    const end = () => {
      if (!BS.joy.active) return;
      const tap = BS.joy.maxT < 12 && (performance.now() - BS.joy.t0) < 350;
      BS.joy.active = false; BS.joy.vx = 0; BS.joy.vy = 0;
      if (tap && (BS.stage === 'arena' || BS.stage === 'loot')) attemptStrikeBoss();
    };

    canvasEl.addEventListener('touchstart', e => { e.preventDefault(); const t = e.changedTouches[0]; if (t) start(t.clientX, t.clientY, t.identifier); }, { passive: false });
    canvasEl.addEventListener('touchmove', e => { e.preventDefault(); for (const t of e.changedTouches) if (t.identifier === BS.joy.id) move(t.clientX, t.clientY); }, { passive: false });
    canvasEl.addEventListener('touchend', e => { for (const t of e.changedTouches) if (t.identifier === BS.joy.id) { e.preventDefault(); end(); } }, { passive: false });
    canvasEl.addEventListener('mousedown', e => { if (e.button === 0) start(e.clientX, e.clientY, 'm'); });
    window.addEventListener('mousemove', e => { if (BS.joy.active && BS.joy.id === 'm') move(e.clientX, e.clientY); });
    window.addEventListener('mouseup', () => { if (BS.joy.active && BS.joy.id === 'm') end(); });
  }

  function arenaLoop() {
    const c = document.getElementById('finalBossCanvas');
    if (!c) return;
    BS.tick++;
    BS.bossStateTick++;
    if (BS.attackTimer > 0) BS.attackTimer--;
    if (BS.invulnTimer > 0) BS.invulnTimer--;
    if (BS.bossMeleeCd > 0) BS.bossMeleeCd--;

    if (BS.stage === 'arena') {
      // 1. ZUFÄLLIGE, AGGRESSIVE ARENA-BEWEGUNG (nutzt die gesamte Arena statt starrer Acht-Kurve!)
      BS.bossRetargetCd--;
      const distToTarget = Math.hypot(BS.bossTargetX - BS.bossX, BS.bossTargetY - BS.bossY);
      if (BS.bossRetargetCd <= 0 || distToTarget < 10) {
        // Zu 40 % stößt der Boss gezielt in Richtung Questens Bereich vor, zu 60 % wählt er einen unvorhersehbaren Punkt in der Arena!
        if (Math.random() < 0.40) {
          const offsetAng = Math.random() * Math.PI * 2;
          const keepDist = isParadox ? 52 : 44;
          BS.bossTargetX = Math.max(82, Math.min(AW - 82, BS.px + Math.cos(offsetAng) * keepDist));
          BS.bossTargetY = Math.max(146, Math.min(AH - 84, BS.py + Math.sin(offsetAng) * keepDist));
          BS.bossDashBoost = 1.35;
        } else {
          BS.bossTargetX = 82 + Math.random() * (AW - 164);
          BS.bossTargetY = 144 + Math.random() * 172; // y: 144..316 -> bewegt sich durch fast den ganzen Raum!
          BS.bossDashBoost = 0.95 + Math.random() * 0.45;
        }
        BS.bossRetargetCd = 38 + Math.floor(Math.random() * 52);
      }

      // Während Paradoxon gerade seinen großen Feuerhieb voll durchzieht (Tick 12..30), steht er kurz fest im Stand, sonst läuft er flüssig
      const rootedCasting = isParadox && BS.bossAnimState === 'attack' && BS.bossStateTick >= 10 && BS.bossStateTick <= 30;
      if (!rootedCasting && distToTarget > 2) {
        const baseBossSpd = (isParadox ? 1.55 : 1.35) + BS.phase * 0.12;
        const moveSpd = baseBossSpd * (BS.bossDashBoost || 1);
        const nx = BS.bossX + ((BS.bossTargetX - BS.bossX) / distToTarget) * moveSpd;
        const ny = BS.bossY + ((BS.bossTargetY - BS.bossY) / distToTarget) * moveSpd;
        if (isWalkableInBossArena(nx, BS.bossY)) BS.bossX = nx;
        if (isWalkableInBossArena(BS.bossX, ny)) BS.bossY = ny;
      }

      if (BS.bossAnimState === 'attack' && BS.bossStateTick > 38) {
        BS.bossAnimState = 'move';
      } else if (BS.bossAnimState !== 'attack' && BS.bossAnimState !== 'hit') {
        BS.bossAnimState = 'move';
      }

      // 2. SCHILD-TIMER RUNTERZÄHLEN (ABER ATTACKEN UNTERBRECHEN NIEMALS!)
      if (!BS.bossVulnerable) {
        BS.dodgeFramesLeft--;
        if (BS.dodgeFramesLeft <= 0) {
          BS.bossVulnerable = true;
          SoundFX.secret();
          const hint = document.getElementById('fb-state-hint');
          if (hint) hint.textContent = '✨ SCHILD OFFEN! Weiche weiter aus, lauf ran & drücke ⚔️ ANGRIFF!';
        }
      }

      // 3A & 3B. FAIRER 50/50-TAKTER AUS ANGRIFF & VERSCHNAUFPAUSE (Anzahl der Feuerbälle bleibt identisch!)
      if (BS.bossActionCd === undefined) BS.bossActionCd = 55;
      if (BS.bossAnimState !== 'attack') {
        BS.bossActionCd--;
      }

      if (BS.bossActionCd <= 0 && BS.bossAnimState !== 'attack') {
        // 50/50-Entscheidung: Greift der Boss jetzt an oder legt er eine kurze Pause ein?
        if (Math.random() < 0.5) {
          // 50 % PAUSE: Kurzes Durchatmen (~0.9s bis 1.4s), damit Questen fair angreifen kann!
          BS.bossAnimState = 'move';
          BS.bossActionCd = (isParadox ? 52 : 60) + Math.floor(Math.random() * 28);
        } else {
          // 50 % ANGRIFF: Salve abfeuern (bzw. Flammenhieb, falls Questen direkt vor ihm steht)
          BS.bossAnimState = 'attack';
          BS.bossStateTick = 0;
          // Mindestpause NACH Ende der 38-Tick-Attacke bis zur nächsten 50/50-Entscheidung:
          BS.bossActionCd = (isParadox ? 42 : 50) + Math.floor(Math.random() * 24);

          const distHeroBoss = Math.hypot(BS.px - BS.bossX, BS.py - BS.bossY);
          const meleeOnly = distHeroBoss < (isParadox ? 68 : 48) && Math.random() < 0.45;

          if (meleeOnly) {
            SoundFX.swing();
          } else {
            const spawnY = BS.bossY - 18;
            const baseAng = Math.atan2((BS.py - 12) - spawnY, BS.px - BS.bossX);
            const count = isParadox ? 3 : (BS.phase >= 3 ? 3 : 2);
            for (let i = 0; i < count; i++) {
              const spread = (i - (count - 1) / 2) * 0.34;
              const spd = isParadox ? 2.45 : 2.15;
              BS.projectiles.push({
                x: BS.bossX,
                y: spawnY,
                vx: Math.cos(baseAng + spread) * spd,
                vy: Math.sin(baseAng + spread) * spd,
                col: isParadox ? (i % 2 === 0 ? '#f97316' : '#fde047') : '#c084fc'
              });
            }
          }
        }
      }
      
      // 3C. EIGENE GROSSE FEUER-HITBOX FÜR DEN ALLERLETZTEN BOSS + NAHKAMPF-HITBOX FÜR QUESTLORD!
      if (BS.bossAnimState === 'attack') {
        if (isParadox) {
          // In den Flammen-Frames (Tick 14..34 von 40) schießt eine breite Feuerwand in Blickrichtung aus dem Stab!
          if (BS.bossStateTick >= 14 && BS.bossStateTick <= 34) {
            const facingLeft = BS.px <= BS.bossX;
            const flameMinX = facingLeft ? (BS.bossX - 74) : (BS.bossX + 6);
            const flameMaxX = facingLeft ? (BS.bossX - 6)  : (BS.bossX + 74);
            const flameMinY = BS.bossY - 46;
            const flameMaxY = BS.bossY + 14;
            const heroCenterY = BS.py - 10;

            if (BS.px + 9 >= flameMinX && BS.px - 9 <= flameMaxX && heroCenterY + 12 >= flameMinY && heroCenterY - 12 <= flameMaxY) {
              damageHeroInBoss(BS.bossX, BS.bossY);
            }
          }
        } else if (BS.bossStateTick >= 12 && BS.bossStateTick <= 26) {
          // Questlords Schatten-Stabschlag im Nahkampf
          if (Math.hypot(BS.px - BS.bossX, (BS.py - 10) - (BS.bossY - 14)) < 44) {
            damageHeroInBoss(BS.bossX, BS.bossY);
          }
        }
      }

      // 3D. SOLIDER KÖRPER-KONTAKT: Questen bekommt Schaden & wird abgedrängt, wenn er in den Boss hineinläuft!
      const bodyRadius = isParadox ? 26 : 24;
      if (Math.hypot(BS.px - BS.bossX, (BS.py - 8) - (BS.bossY - 10)) < bodyRadius) {
        damageHeroInBoss(BS.bossX, BS.bossY);
      }

      // 4. PROJEKTILE BEWEGEN & TREFFER PRÜFEN
      BS.projectiles = BS.projectiles.filter(pr => {
        pr.x += pr.vx;
        pr.y += pr.vy;
        if (Math.hypot(pr.x - BS.px, pr.y - (BS.py - 12)) < 16) {
          damageHeroInBoss(pr.x - pr.vx * 3, pr.y - pr.vy * 3);
          return false;
        }
        return pr.x > -20 && pr.x < AW + 20 && pr.y > -20 && pr.y < AH + 20;
      });
    }

    if (BS.stage === 'arena' || BS.stage === 'loot') {
      // Knockback sanft abbauen (unter Beachtung der Arena-Grenzen)
      if (Math.abs(BS.knockVx) > 0.1 || Math.abs(BS.knockVy) > 0.1) {
        if (isWalkableInBossArena(BS.px + BS.knockVx, BS.py, BS.lootChest)) BS.px += BS.knockVx;
        if (isWalkableInBossArena(BS.px, BS.py + BS.knockVy, BS.lootChest)) BS.py += BS.knockVy;
        BS.knockVx *= 0.76;
        BS.knockVy *= 0.76;
      } else {
        BS.knockVx = 0;
        BS.knockVy = 0;
      }

      // Solid-Check gegen den Bosskörper, damit Questen niemals durch den lebenden Boss hindurchlaufen kann!
      const collidesWithLiveBoss = (tx, ty) => {
        if (BS.stage !== 'arena') return false;
        const blockR = isParadox ? 24 : 22;
        return Math.hypot(tx - BS.bossX, (ty - 6) - (BS.bossY - 8)) < blockR;
      };

      // Bewegung von Questen
      let dx = 0, dy = 0;
      if (BS.keys['ArrowUp'] || BS.keys['KeyW']) dy -= 1;
      if (BS.keys['ArrowDown'] || BS.keys['KeyS']) dy += 1;
      if (BS.keys['ArrowLeft'] || BS.keys['KeyA']) dx -= 1;
      if (BS.keys['ArrowRight'] || BS.keys['KeyD']) dx += 1;
      if (BS.joy.active && (Math.abs(BS.joy.vx) > 0.05 || Math.abs(BS.joy.vy) > 0.05)) {
        dx = BS.joy.vx; dy = BS.joy.vy;
      }
      BS.moving = Boolean(dx || dy);
      if (BS.moving) {
        const len = Math.hypot(dx, dy);
        const stepX = (dx / len) * BS.speed;
        const stepY = (dy / len) * BS.speed;
        if (isWalkableInBossArena(BS.px + stepX, BS.py, BS.lootChest) && !collidesWithLiveBoss(BS.px + stepX, BS.py)) {
          BS.px += stepX;
        }
        if (isWalkableInBossArena(BS.px, BS.py + stepY, BS.lootChest) && !collidesWithLiveBoss(BS.px, BS.py + stepY)) {
          BS.py += stepY;
        }
        if (Math.abs(dx) > 0.05) BS.facing = dx < 0 ? 'left' : 'right';
        BS.animPos += 0.23;
      } else {
        BS.animPos += 0.11;
      }

      // Falls der Boss selbst in Questen hineingelaufen ist, schiebt er Questen physisch aus seiner Hitbox heraus!
      if (BS.stage === 'arena') {
        const minSep = isParadox ? 24 : 22;
        const cdx = BS.px - BS.bossX;
        const cdy = (BS.py - 6) - (BS.bossY - 8);
        const cDist = Math.hypot(cdx, cdy);
        if (cDist < minSep) {
          const safeDist = Math.max(0.5, cDist);
          const pushX = BS.px + (cdx / safeDist) * (minSep - cDist + 1);
          const pushY = BS.py + (cdy / safeDist) * (minSep - cDist + 1);
          if (isWalkableInBossArena(pushX, BS.py, BS.lootChest)) BS.px = pushX;
          if (isWalkableInBossArena(BS.px, pushY, BS.lootChest)) BS.py = pushY;
        }
      }
    }

    drawBossArenaCanvas(c.getContext('2d'), petId);
    bossAnimId = requestAnimationFrame(arenaLoop);
  }

  function drawBossArenaCanvas(ctx, companionId) {
    // 1. Hochauflösendes 16-Bit-Arena-Hintergrundbild zeichnen (Violettes Sanktuarium vs. Lava-Sanktuarium)
    const arenaImg = isParadox ? BossArenaImages.fireBg : BossArenaImages.questlordBg;
    if (arenaImg) {
      ctx.imageSmoothingEnabled = true;
      ctx.drawImage(arenaImg, 0, 0, AW, AH);
    } else {
      ctx.imageSmoothingEnabled = false;
      const g = ctx.createRadialGradient(208, 180, 20, 208, 208, 270);
      g.addColorStop(0, isParadox ? '#7c2d12' : '#4c1d95');
      g.addColorStop(1, '#090b14');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, AW, AH);
    }

    ctx.imageSmoothingEnabled = false;

    // Die 4 echt ausgeschnittenen Heiligen Bücher schweben mitleuchtend in den 4 Ecken der Arena
    const corners = [[76, 118], [340, 118], [76, 332], [340, 332]];
    [1, 2, 3, 4].forEach((wId, idx) => {
      const [cx, cy] = corners[idx];
      const active = BS.phase > wId || BS.stage === 'outro';
      const bob = Math.sin(BS.tick * 0.08 + wId) * 3;
      const bookSpr = QuestlordSprites.books?.[wId - 1];

      ctx.save();
      ctx.globalAlpha = active ? 1 : 0.35;
      if (active) {
        ctx.fillStyle = SACRED_BOOKS[wId].color;
        ctx.globalAlpha = 0.28;
        ctx.beginPath();
        ctx.arc(cx, cy + bob, 16, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      }
      if (bookSpr) {
        ctx.imageSmoothingEnabled = true;
        const bh = 24;
        const bw = Math.round(bh * (bookSpr.width / Math.max(1, bookSpr.height)));
        ctx.drawImage(bookSpr, Math.round(cx - bw / 2), Math.round(cy - bh / 2 + bob), bw, bh);
        ctx.imageSmoothingEnabled = false;
      } else {
        ctx.fillStyle = SACRED_BOOKS[wId].color;
        ctx.fillRect(cx - 8, Math.round(cy - 6 + bob), 16, 12);
      }
      ctx.restore();
    });

    // 2. BOSS ZEICHNEN: Questlord (Endboss 1) ODER der animierte Feuer-Erzmagier (Endboss 2)!
    if (BS.stage !== 'outro' && BS.stage !== 'loot') {
      drawBossEntity(ctx, BS);
    } else if (isParadox) {
      // Im Epilog des 2. Endbosses sieht man die echte 5-Frame-Death-Animation des Feuer-Erzmagiers!
      drawFireInquisitorBoss(ctx, BS.bossX, BS.bossY, 86, BS.tick, {
        state: 'death',
        stateTick: BS.bossStateTick,
        faceLeft: BS.px <= BS.bossX
      });
    } else {
      // Befreiter ehemaliger Schüler nach dem Sieg über Questlord
      drawPaperDollHero(ctx, {
        outfitId: 'astro',
        pose: 'idle',
        animPos: BS.tick * 0.08,
        dx: Math.round(BS.bossX - 26),
        dy: Math.round(BS.bossY - 40),
        w: 52, h: 52,
        tick: BS.tick
      });
    }

    if (BS.lootChest) {
      const lc = BS.lootChest;
      const glowCol = isParadox ? 'rgba(249, 115, 22, 0.34)' : 'rgba(192, 132, 252, 0.34)';
      ctx.save();
      ctx.fillStyle = glowCol;
      ctx.beginPath();
      ctx.arc(lc.x, lc.y + 4, 24 + Math.sin(BS.tick * 0.12) * 2, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      ctx.fillStyle = 'rgba(0, 0, 0, 0.42)';
      ctx.beginPath();
      ctx.ellipse(lc.x, lc.y + 13, 16, 5, 0, 0, Math.PI * 2);
      ctx.fill();

      const cSpr = CutSprites[lc.opened ? `chest_${lc.tier}_open` : `chest_${lc.tier}`] || CutSprites.chest_gold;
      if (cSpr) ctx.drawImage(cSpr, lc.x - 18, lc.y - 18, 36, 36);

      if (!lc.opened) {
        ctx.font = 'bold 10px -apple-system, BlinkMacSystemFont, "Inter", sans-serif';
        const txt = '🎁 [E] MEISTER-TRUHE ÖFFNEN!';
        const w = Math.ceil(ctx.measureText(txt).width) + 12;
        ctx.fillStyle = 'rgba(15, 23, 42, 0.94)';
        ctx.fillRect(lc.x - w / 2, lc.y - 36, w, 16);
        ctx.strokeStyle = isParadox ? '#fb923c' : '#c084fc';
        ctx.strokeRect(lc.x - w / 2, lc.y - 36, w, 16);
        ctx.fillStyle = '#fde047';
        ctx.textBaseline = 'middle';
        ctx.fillText(txt, lc.x - w / 2 + 6, lc.y - 28);
      }
    }

    // 3. Projektile (Feuerbälle beim Feuer-Erzmagier, violette Schatten-Sphären bei Questlord)
    BS.projectiles.forEach(pr => {
      if (isParadox) {
        const fg = ctx.createRadialGradient(pr.x, pr.y, 1.5, pr.x, pr.y, 11);
        fg.addColorStop(0, '#fef08a');
        fg.addColorStop(0.55, '#f97316');
        fg.addColorStop(1, 'rgba(220, 38, 38, 0)');
        ctx.fillStyle = fg;
        ctx.beginPath();
        ctx.arc(pr.x, pr.y, 11, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillStyle = pr.col;
        ctx.beginPath();
        ctx.arc(pr.x, pr.y, 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(pr.x, pr.y, 3, 0, Math.PI * 2);
        ctx.fill();
      }
    });

    // 4. Optionales 5. Pet Lumina & Schüler Questen
    if (companionId) {
      const pFrames = CutSprites[`${companionId}_walk`] || CutSprites[`${companionId}_idle`];
      if (pFrames?.length) {
        const idx = Math.floor(BS.tick / 7) % pFrames.length;
        ctx.save();
        ctx.translate(Math.round(BS.px - 24), Math.round(BS.py + 8));
        if (BS.facing === 'left') ctx.scale(-1, 1);
        ctx.drawImage(pFrames[idx], -18, -34, 36, 36);
        ctx.restore();
      } else if (companionId === 'pet_lumina') {
        drawProceduralLuminaPet(ctx, BS.px - 24, BS.py + 6, BS.tick, 1);
      }
    }

    drawHeroFootAura(ctx, BS.px, BS.py + 8, playerState.equippedAura, BS.tick, 14, 5.5);

    if (BS.shields > 0) {
      ctx.strokeStyle = 'rgba(34, 211, 238, 0.78)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(Math.round(BS.px), Math.round(BS.py - 14), 22, 0, Math.PI * 2);
      ctx.stroke();
    }

    const heroAlpha = BS.invulnTimer > 0 && Math.floor(BS.invulnTimer / 4) % 2 === 0 ? 0.45 : 1;
    ctx.save();
    ctx.translate(Math.round(BS.px), Math.round(BS.py));
    if (BS.facing === 'left') ctx.scale(-1, 1);
    drawPaperDollHero(ctx, {
      outfitId: playerState.equippedOutfit || 'mage',
      pose: BS.attackTimer > 0 ? 'attack' : (BS.moving ? 'run' : 'idle'),
      animPos: BS.animPos,
      dx: -26, dy: -43, w: 52, h: 52,
      alpha: heroAlpha,
      equippedGear: playerState.equippedGear,
      isAttacking: BS.attackTimer > 0,
      tick: BS.tick
    });
    ctx.restore();
  }

  renderBossShell();
  arenaLoop();
}

/* ================= SPRITE-RENDERING FÜR QUESTLORD (BOSS 1) & FEUER-ERZMAGIER (BOSS 2) ================= */
function drawBossEntity(ctx, BS) {
  const { bossX: x, bossY: y, isParadox, bossVulnerable: vulnerable, tick } = BS;
  const bob = isParadox ? 0 : Math.sin(tick * 0.09) * 4;
  const bx = Math.round(x);
  const by = Math.round(y + bob);

  ctx.save();

  if (!isParadox) {
    // ENDBOSS 1: DUNKLER MAGIER QUESTLORD
    if (!vulnerable) {
      ctx.strokeStyle = 'rgba(192, 132, 252, 0.65)';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(bx, by - 16, 40 + Math.sin(tick * 0.15) * 2, 0, Math.PI * 2);
      ctx.stroke();
    }

    const useAtk = BS.bossAnimState === 'attack' && QuestlordSprites.attack.length;
    const frames = useAtk
      ? QuestlordSprites.attack
      : (QuestlordSprites.walk.length ? QuestlordSprites.walk : QuestlordSprites.attack);
    if (frames && frames.length) {
      const f = frames[Math.floor(tick / 10) % frames.length];
      ctx.save();
      ctx.translate(bx, by);
      if (BS.px < bx) ctx.scale(-1, 1);
      ctx.drawImage(f, -36, -64, 72, 72);
      ctx.restore();
    }
  } else {
    // ENDBOSS 2: DER FEUER-ERZMAGIER AUS DEM TUTORIAL (MIT IDLE / MOVE / ATTACK / HIT / DEATH!)
    drawFireInquisitorBoss(ctx, bx, by, 86, tick, {
      state: BS.bossAnimState,
      stateTick: BS.bossStateTick,
      faceLeft: BS.px <= bx
    });

    if (!vulnerable) {
      ctx.strokeStyle = 'rgba(251, 146, 60, 0.60)';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(bx, by - 36, 46 + Math.sin(tick * 0.15) * 2, 0, Math.PI * 2);
      ctx.stroke();
    }
  }

  // Treffer-Aufforderung über dem Boss, sobald der Schild gebrochen ist
  if (vulnerable) {
    const labelY = isParadox ? by - 96 : by - 76;
    ctx.font = 'bold 10px -apple-system, BlinkMacSystemFont, "Inter", sans-serif';
    const txt = '⚔️ JETZT ANGREIFEN!';
    const w = Math.ceil(ctx.measureText(txt).width) + 12;
    ctx.fillStyle = 'rgba(6, 78, 59, 0.95)';
    ctx.fillRect(bx - w / 2, labelY, w, 16);
    ctx.strokeStyle = '#4ade80';
    ctx.strokeRect(bx - w / 2, labelY, w, 16);
    ctx.fillStyle = '#ecfdf5';
    ctx.textBaseline = 'middle';
    ctx.fillText(txt, bx - w / 2 + 6, labelY + 8);
  }

  ctx.restore();
}