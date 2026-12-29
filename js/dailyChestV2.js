// js/dailyChestV2.js
// Etappe 4: Tägliche Physik-Truhe ("Tägliche Übung") & 5-aus-7-Tagen-Wochenstreak im Truhenraum (Raum 8)

import { WORLD_CONTENT } from './catalog.js';
import {
  playerState,
  saveState,
  isTeacherMode,
  getLocalIsoDate,
  getDailyStreakStatus,
  recordDailyChestClaimed,
  recordWeeklyStreakChestClaimed,
  addWorldGems,
  awardDiamonds,
  canCarryMorePotion,
  addPotion,
  unlockGear,
  unlockSpecialPet
} from './state.js';
import { GEAR_CATALOG, SPECIAL_PETS, WEEKLY_STREAK_PET_IDS } from './itemsV2.js';
import { spriteImg, gearIconHtml, getWorldGemMeta } from './sprites.js';
import { playChestOpeningAnimation } from './chestAnim.js';
import { SoundFX } from './dungeon.js?v=351';

const READ_LOCK_SEC = 5;
const RETRY_LOCK_SEC = 15;
let retryBlockedUntilMs = 0;
let activeInterval = null;

function clearDailyTimers() {
  if (activeInterval) {
    clearInterval(activeInterval);
    activeInterval = null;
  }
}

function shuffleArr(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Zieht eine zufällige Physik-Frage aus einer der 4 Welten des aktuellen Jahrgangs
function pickRandomDailyQuestion() {
  const worldId = [1, 2, 3, 4][Math.floor(Math.random() * 4)];
  const pool = WORLD_CONTENT[worldId]?.questions || [];
  // Bevorzugt die ersten 60 % der Fragen einer Welt (Grundlagen & Verständnis für schnelle Tägliche Übung)
  const cap = Math.max(1, Math.min(pool.length, Math.ceil(pool.length * 0.65)));
  const qObj = pool[Math.floor(Math.random() * cap)] || pool[0];
  return { worldId, worldTitle: WORLD_CONTENT[worldId]?.title || `Welt ${worldId}`, qObj };
}

// Baut die 7-Tage-Stempelleiste (Heute + die letzten 6 Tage) für die UI
function buildLast7DaysView(now = new Date()) {
  const weekdayNames = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'];
  const claimedSet = new Set(playerState.dailyChest?.claimedDates || []);
  const lastClaim = playerState.dailyChest?.lastClaimDate || null;
  const days = [];

  for (let i = 6; i >= 0; i--) {
    const dt = new Date(now);
    dt.setDate(dt.getDate() - i);
    const iso = getLocalIsoDate(dt);
    const isToday = i === 0;
    const done = claimedSet.has(iso) || (isToday && lastClaim === iso);
    days.push({
      iso,
      label: isToday ? 'Heute' : weekdayNames[dt.getDay()],
      dayNum: `${dt.getDate()}.${dt.getMonth() + 1}.`,
      isToday,
      done
    });
  }
  return days;
}

export function isAnyDailyOrWeeklyReady() {
  const st = getDailyStreakStatus();
  return Boolean(st.canClaimDaily || st.canClaimWeekly);
}

/**
 * Öffnet das komplette Prüfungs- & Streak-Fenster im Truhenraum (Raum 8)
 */
export function openDailyAndWeeklyChestModal({ onStateChanged = null } = {}) {
  clearDailyTimers();
  const existing = document.getElementById('v2-daily-chest-overlay');
  if (existing) existing.remove();

  SoundFX.interact();

  const overlay = document.createElement('div');
  overlay.id = 'v2-daily-chest-overlay';
  overlay.className = 'fixed inset-0 z-[85] bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 select-none';
  document.body.appendChild(overlay);

  const closeOverlay = () => {
    clearDailyTimers();
    overlay.remove();
    onStateChanged?.();
  };

  function renderOverview(bannerHtml = '') {
    clearDailyTimers();
    const st = getDailyStreakStatus();
    const days7 = buildLast7DaysView();
    const pct = Math.min(100, Math.round((st.daysInLast7 / st.targetDays) * 100));
    const waitRetrySec = Math.max(0, Math.ceil((retryBlockedUntilMs - Date.now()) / 1000));

    const ownedSpecSet = new Set(playerState.unlockedSpecialPets || []);
    const ownedWeeklyCount = WEEKLY_STREAK_PET_IDS.filter(pid => ownedSpecSet.has(pid)).length;
    const petChancePct = ownedWeeklyCount === 0 ? 100 : (ownedWeeklyCount === 1 ? 75 : (ownedWeeklyCount === 2 ? 50 : 0));

    const weeklyPetsPreviewHtml = WEEKLY_STREAK_PET_IDS.map(pid => {
      const pet = SPECIAL_PETS[pid];
      const hasPet = ownedSpecSet.has(pid);
      return `
        <div title="${pet.name}: ${pet.shortBonus}"
          class="px-2 py-1.5 rounded-xl border flex items-center gap-2 min-w-0 transition ${
            hasPet
              ? 'bg-emerald-950/60 border-emerald-400/60 text-emerald-200'
              : 'bg-slate-900/90 border-amber-400/45 text-amber-100'
          }">
          <div class="w-8 h-8 rounded-lg bg-slate-950 border border-white/10 flex items-center justify-center shrink-0">
            ${spriteImg(pid, pet.icon, 'w-7 h-7 object-contain')}
          </div>
          <div class="min-w-0 leading-tight">
            <div class="text-[11px] font-extrabold truncate">${pet.name}</div>
            <div class="text-[9px] font-bold ${hasPet ? 'text-emerald-300' : 'text-amber-300'}">
              ${hasPet ? '✓ Im Team' : '🎁 Möglich'}
            </div>
          </div>
        </div>
      `;
    }).join('');

    const stampsHtml = days7.map(d => `
      <div class="p-1.5 rounded-xl border text-center transition ${
        d.done
          ? 'bg-emerald-950/80 border-emerald-400 text-emerald-200 shadow-[0_0_10px_rgba(52,211,153,0.2)]'
          : d.isToday
          ? 'bg-amber-950/60 border-amber-400/80 text-amber-200'
          : 'bg-slate-900/70 border-slate-800 text-slate-500'
      }">
        <div class="text-[9px] font-extrabold uppercase">${d.label}</div>
        <div class="text-base leading-tight my-0.5">${d.done ? '✅' : (d.isToday ? '🎁' : '⚪')}</div>
        <div class="text-[9px] opacity-75">${d.dayNum}</div>
      </div>
    `).join('');

    overlay.innerHTML = `
      <div class="w-full max-w-xl max-h-[92dvh] overflow-y-auto retro-box bg-slate-900/98 p-4 sm:p-5 space-y-4 shadow-2xl">
        <div class="flex items-center justify-between gap-2 border-b border-slate-700 pb-2.5">
          <div class="flex items-center gap-2.5">
            <span class="text-2xl">📅</span>
            <div>
              <h2 class="font-pixel text-xs sm:text-sm text-amber-300">TÄGLICHE ÜBUNG & WOCHEN-STREAK</h2>
              <p class="text-[11px] text-slate-400">1 kurze Physik-Frage am Tag • 5 aus 7 Tagen für die Meistertruhe (2 Pausentage frei!)</p>
            </div>
          </div>
          <button id="btn-close-daily-modal" type="button" class="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-600 text-xs font-extrabold text-white">
            ✕
          </button>
        </div>

        ${bannerHtml}

        <!-- KARTE 1: TÄGLICHE PHYSIK-TRUHE -->
        <div class="p-4 rounded-2xl border-2 ${
          st.canClaimDaily
            ? 'bg-gradient-to-br from-emerald-950/80 to-slate-900 border-emerald-400/80 shadow-[0_0_20px_rgba(16,185,129,0.18)]'
            : 'bg-slate-950/80 border-slate-800'
        } space-y-3">
          <div class="flex items-center justify-between gap-3">
            <div class="flex items-center gap-3">
              <div class="w-12 h-12 rounded-xl bg-slate-950 border border-emerald-500/40 flex items-center justify-center shrink-0">
                ${spriteImg('chest_iron', '🧰', 'w-9 h-9')}
              </div>
              <div>
                <div class="font-extrabold text-sm text-white flex items-center gap-2">
                  <span>Tägliche Physik-Truhe</span>
                  ${st.canClaimDaily
                    ? '<span class="text-[10px] px-2 py-0.5 rounded-full bg-emerald-400 text-slate-950 font-extrabold">Heute bereit!</span>'
                    : '<span class="text-[10px] px-2 py-0.5 rounded-full bg-slate-800 text-emerald-300 border border-emerald-500/40">✓ Heute gelöst</span>'}
                </div>
                <div class="text-xs text-slate-300 mt-0.5">
                  Belohnung: <b>+25 Welt-Edelsteine</b>, <b>+1 💎 Akademie-Diamant</b> & <b>1× Reise-Trank</b>!
                </div>
              </div>
            </div>
          </div>

          ${
            st.canClaimDaily
              ? `<button id="btn-start-daily-quiz" ${waitRetrySec > 0 ? 'disabled' : ''} class="w-full py-2.5 rounded-xl font-extrabold text-xs sm:text-sm transition ${
                  waitRetrySec > 0
                    ? 'bg-slate-800 text-amber-300 border border-amber-500/40 cursor-not-allowed'
                    : 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-lg'
                }">
                  ${waitRetrySec > 0 ? `⏳ Schloss kühlt ab … neuer Versuch in ${waitRetrySec}s` : '🧠 Tages-Physikfrage starten & Truhe knacken!'}
                </button>`
              : `<div class="text-xs text-emerald-300/90 font-semibold bg-slate-900/90 border border-slate-800 rounded-xl p-2.5 text-center">
                  ✨ Stark! Deine heutige Übung ist geschafft. Komm morgen für den nächsten Streak-Stempel wieder!
                </div>`
          }
        </div>

        <!-- KARTE 2: 5-AUS-7-TAGEN WOCHEN-STREAK -->
        <div class="p-4 rounded-2xl border-2 ${
          st.canClaimWeekly
            ? 'bg-gradient-to-br from-amber-950/85 via-indigo-950/80 to-slate-900 border-amber-400 shadow-[0_0_24px_rgba(251,191,36,0.28)]'
            : 'bg-slate-950/85 border-amber-500/35'
        } space-y-3">
          <div class="flex items-center justify-between gap-2">
            <div class="flex items-center gap-3">
              <div class="w-12 h-12 rounded-xl bg-slate-950 border border-amber-400/50 flex items-center justify-center shrink-0">
                ${spriteImg('chest_gold', '👑', 'w-9 h-9')}
              </div>
              <div>
                <div class="font-extrabold text-sm text-amber-300">Große Wochen-Streak-Truhe (5 aus 7 Tagen)</div>
                <div class="text-xs text-slate-300">
                  Basis-Schatz: <b>+5 💎 Diamanten</b>, <b>je +30 Edelsteine (alle 4 Welten)</b> & <b>1× 📜 Schriftrolle</b> – plus <b>1 Hauptgewinn</b>:
                </div>
              </div>
            </div>
            <span class="text-xs font-extrabold px-2.5 py-1 rounded-xl bg-slate-900 border border-amber-400/50 text-amber-300 shrink-0">
              🔥 ${Math.min(st.daysInLast7, st.targetDays)} / ${st.targetDays}
            </span>
          </div>

          <!-- Exklusive Wochen-Haustiere Vorschau -->
          <div class="p-2.5 rounded-xl bg-slate-950/85 border border-amber-400/35 space-y-2">
            <div class="flex flex-wrap items-center justify-between gap-1.5 text-[11px]">
              <span class="font-extrabold text-amber-200">🐾 3 Exklusive Meister-Haustiere (${ownedWeeklyCount}/3 gesammelt)</span>
              <span class="px-2 py-0.5 rounded-full text-[10px] font-extrabold ${
                petChancePct > 0
                  ? 'bg-amber-400 text-slate-950'
                  : 'bg-emerald-900/80 text-emerald-200 border border-emerald-400/50'
              }">
                ${petChancePct > 0 ? `🎲 Haustier-Chance: ${petChancePct} %!` : '✓ Alle 3 Pets erhalten → Hochrangige Waffe!'}
              </span>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-1.5">
              ${weeklyPetsPreviewHtml}
            </div>
          </div>

          <!-- Fortschrittsbalken -->
          <div class="w-full bg-slate-900 h-2.5 rounded-full overflow-hidden border border-slate-700">
            <div class="bg-gradient-to-r from-amber-500 to-yellow-300 h-full transition-all duration-300" style="width: ${pct}%"></div>
          </div>

          <!-- Rollierender 7-Tage-Kalender -->
          <div>
            <div class="text-[10px] uppercase tracking-wider font-extrabold text-slate-400 mb-1.5">
              Letzte 7 Tage (mindestens 5 Stempel sammeln – bis zu 2 Tage Pause frei wählbar):
            </div>
            <div class="grid grid-cols-7 gap-1.5">${stampsHtml}</div>
          </div>

          <button id="btn-claim-weekly-chest" ${st.canClaimWeekly ? '' : 'disabled'} class="w-full py-2.5 rounded-xl font-extrabold text-xs sm:text-sm transition ${
            st.canClaimWeekly
              ? 'bg-amber-400 hover:bg-amber-300 text-slate-950 shadow-lg animate-pulse'
              : 'bg-slate-800/80 text-slate-500 border border-slate-700 cursor-not-allowed'
          }">
            ${st.canClaimWeekly
              ? '🌟 5/7 ERREICHT! Wochen-Meistertruhe jetzt öffnen!'
              : `🔒 Noch ${Math.max(0, st.targetDays - st.daysInLast7)} aktive(r) Tag(e) im 7-Tage-Fenster nötig`}
          </button>
        </div>

        ${isTeacherMode ? `
          <div class="pt-2 border-t border-slate-800 flex flex-wrap items-center justify-between gap-2 text-[11px]">
            <span class="text-amber-300 font-bold">🛠️ Lehrer-Testfunktionen (nur Sandbox):</span>
            <div class="flex gap-1.5">
              <button id="btn-teach-reset-today" type="button" class="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-600 text-slate-200 font-bold">
                🔄 Heute zurücksetzen
              </button>
              <button id="btn-teach-fill-streak" type="button" class="px-2.5 py-1 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 border border-amber-400/60 text-amber-200 font-bold">
                🔥 5/7-Streak füllen
              </button>
            </div>
          </div>
        ` : ''}
      </div>
    `;

    overlay.querySelector('#btn-close-daily-modal').onclick = closeOverlay;

    // Live-Countdown falls gerade die 15s-Abkühlzeit nach einer falschen Antwort läuft
    if (waitRetrySec > 0 && st.canClaimDaily) {
      activeInterval = setInterval(() => {
        const rem = Math.max(0, Math.ceil((retryBlockedUntilMs - Date.now()) / 1000));
        const btn = document.getElementById('btn-start-daily-quiz');
        if (!btn) { clearDailyTimers(); return; }
        if (rem <= 0) {
          clearDailyTimers();
          renderOverview();
        } else {
          btn.textContent = `⏳ Schloss kühlt ab … neuer Versuch in ${rem}s`;
        }
      }, 250);
    }

    const startQuizBtn = overlay.querySelector('#btn-start-daily-quiz');
    if (startQuizBtn && waitRetrySec <= 0) {
      startQuizBtn.onclick = () => renderDailyQuizView();
    }

    const weeklyBtn = overlay.querySelector('#btn-claim-weekly-chest');
    if (weeklyBtn && st.canClaimWeekly) {
      weeklyBtn.onclick = () => claimWeeklyMasterChest();
    }

    // Lehrer-Testbuttons
    const resetTodayBtn = overlay.querySelector('#btn-teach-reset-today');
    if (resetTodayBtn) {
      resetTodayBtn.onclick = () => {
        const today = getLocalIsoDate();
        if (playerState.dailyChest) {
          playerState.dailyChest.lastClaimDate = null;
          playerState.dailyChest.claimedDates = (playerState.dailyChest.claimedDates || []).filter(d => d !== today);
        }
        retryBlockedUntilMs = 0;
        saveState();
        onStateChanged?.();
        renderOverview('<div class="p-2 rounded-xl bg-sky-950/80 border border-sky-400/50 text-sky-200 text-xs font-bold">🛠️ Heutiger Stempel zurückgesetzt – Tages-Truhe ist wieder bereit!</div>');
      };
    }

    const fillStreakBtn = overlay.querySelector('#btn-teach-fill-streak');
    if (fillStreakBtn) {
      fillStreakBtn.onclick = () => {
        const dates = [];
        for (let i = 4; i >= 0; i--) {
          const dt = new Date();
          dt.setDate(dt.getDate() - i);
          dates.push(getLocalIsoDate(dt));
        }
        playerState.dailyChest = {
          lastClaimDate: getLocalIsoDate(),
          claimedDates: dates,
          weeklyClaimedCycles: []
        };
        saveState();
        onStateChanged?.();
        renderOverview('<div class="p-2 rounded-xl bg-amber-950/80 border border-amber-400 text-amber-200 text-xs font-bold">🛠️ 5 aktive Tage im 7-Tage-Fenster simuliert – Wochen-Truhe ist jetzt offen!</div>');
      };
    }
  }
/* ================= TÄGLICHE PHYSIK-FRAGE (MIT 5s LESESCHUTZ) ================= */
  function renderDailyQuizView() {
    clearDailyTimers();
    const { worldId, worldTitle, qObj } = pickRandomDailyQuestion();
    const gemMeta = getWorldGemMeta(worldId);
    const opts = shuffleArr(qObj.options.map((t, i) => ({ text: t, isCorrect: i === qObj.correct })));
    let inputLocked = true;
    let answered = false;

    const optsHtml = ['A', 'B', 'C', 'D'].map((letter, idx) => `
      <button type="button" data-daily-opt="${idx}" disabled
        class="quiz-option w-full p-3 flex items-start gap-3 text-xs sm:text-sm text-slate-100 opacity-50 cursor-not-allowed">
        <span class="font-pixel text-[10px] px-2 py-1 rounded bg-slate-800 border border-slate-600 text-amber-300">${letter}</span>
        <span>${opts[idx].text}</span>
      </button>
    `).join('');

    overlay.innerHTML = `
      <div id="daily-quiz-scroll-box" class="w-full max-w-xl max-h-[92dvh] overflow-y-auto retro-box bg-slate-900/98 p-4 sm:p-6 space-y-4 shadow-2xl">
        <div class="flex items-center justify-between gap-2 border-b border-slate-700 pb-3">
          <div>
            <span class="text-[10px] font-pixel uppercase px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300">📅 TÄGLICHE PHYSIK-ÜBUNG</span>
            <h3 class="font-extrabold text-sm sm:text-base text-white mt-1">${worldTitle}</h3>
          </div>
          <button id="btn-cancel-daily-q" type="button" class="text-xs px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-600 font-bold text-slate-300">
            Zurück
          </button>
        </div>

        <button id="btn-daily-continue" type="button" class="hidden w-full py-3.5 px-5 rounded-xl font-extrabold text-sm sm:text-base tracking-wide shadow-lg"></button>

        <div class="bg-[#151926] border-2 border-slate-700 rounded-xl p-3.5">
          <p class="text-sm sm:text-base font-bold text-white leading-relaxed">${qObj.q}</p>
        </div>

        <div id="daily-opts-box" class="space-y-2.5">${optsHtml}</div>

        <div id="daily-read-lock" class="bg-amber-950/80 border border-amber-400/50 text-amber-200 rounded-xl px-3 py-2 text-xs font-bold flex items-center justify-between">
          <span>⏳ Erst in Ruhe lesen – Antworten gesperrt …</span>
          <span id="daily-read-sec" class="font-mono text-amber-300">${READ_LOCK_SEC}s</span>
        </div>

        <div id="daily-feedback-box" class="hidden rounded-xl p-3.5 border-2 text-xs sm:text-sm space-y-1"></div>
      </div>
    `;

    overlay.querySelector('#btn-cancel-daily-q').onclick = () => renderOverview();

    const optButtons = Array.from(overlay.querySelectorAll('[data-daily-opt]'));
    let remMs = READ_LOCK_SEC * 1000;

    activeInterval = setInterval(() => {
      remMs -= 200;
      const secEl = document.getElementById('daily-read-sec');
      if (remMs > 0) {
        if (secEl) secEl.textContent = `${Math.ceil(remMs / 1000)}s`;
      } else {
        clearDailyTimers();
        inputLocked = false;
        document.getElementById('daily-read-lock')?.remove();
        optButtons.forEach(b => {
          if (!answered) {
            b.disabled = false;
            b.classList.remove('opacity-50', 'cursor-not-allowed');
          }
        });
      }
    }, 200);

    optButtons.forEach((btn, idx) => {
      btn.onclick = () => {
        if (inputLocked || answered) return;
        answered = true;
        clearDailyTimers();

        optButtons.forEach((b, i) => {
          b.disabled = true;
          if (opts[i].isCorrect) b.classList.add('correct');
        });

        const fb = document.getElementById('daily-feedback-box');
        const contBtn = document.getElementById('btn-daily-continue');
        document.getElementById('btn-cancel-daily-q')?.classList.add('hidden');

        if (opts[idx].isCorrect) {
          SoundFX.correct();
          fb.className = 'rounded-xl p-3.5 border-2 bg-emerald-950/85 border-emerald-400 text-emerald-100 text-xs sm:text-sm space-y-1';
          fb.innerHTML = `
            <div class="font-extrabold text-emerald-300">✅ RICHTIG GELÖST!</div>
            <div>${qObj.explanation || ''}</div>
          `;
          fb.classList.remove('hidden');

          contBtn.className = 'w-full py-3.5 px-5 rounded-xl bg-gradient-to-r from-emerald-400 via-amber-300 to-emerald-400 hover:brightness-110 text-slate-950 font-extrabold text-sm sm:text-base tracking-wide border-2 border-white shadow-[0_0_22px_rgba(52,211,153,0.85)] animate-pulse flex items-center justify-center gap-2 cursor-pointer transition';
          contBtn.innerHTML = '<span>🎁</span><span>RICHTIG! TAGES-TRUHE ÖFFNEN ▶</span>';
          contBtn.classList.remove('hidden');
          contBtn.onclick = () => grantDailyChestReward(worldId, gemMeta);
        } else {
          SoundFX.wrong();
          btn.classList.add('wrong');
          retryBlockedUntilMs = Date.now() + RETRY_LOCK_SEC * 1000;
          fb.className = 'rounded-xl p-3.5 border-2 bg-rose-950/85 border-rose-400 text-rose-100 text-xs sm:text-sm space-y-1';
          fb.innerHTML = `
            <div class="font-extrabold text-rose-300">❌ Knapp vorbei – lies dir den Merksatz kurz durch:</div>
            <div>${qObj.explanation || ''}</div>
            <div class="text-amber-300 font-bold pt-1">💡 Deine Tages-Chance bleibt erhalten! Nach 15s Abkühlzeit kannst du es mit einer neuen Frage erneut probieren.</div>
          `;
          fb.classList.remove('hidden');

          contBtn.className = 'w-full py-3.5 px-5 rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 hover:brightness-110 text-slate-950 font-extrabold text-sm sm:text-base tracking-wide border-2 border-amber-100 shadow-[0_0_18px_rgba(251,191,36,0.7)] animate-pulse flex items-center justify-center gap-2 cursor-pointer transition';
          contBtn.innerHTML = '<span>↩️</span><span>ZURÜCK ZUR ÜBERSICHT (15s ABKÜHLZEIT) ▶</span>';
          contBtn.classList.remove('hidden');
          contBtn.onclick = () => renderOverview();
        }

        const scrollBox = document.getElementById('daily-quiz-scroll-box');
        if (scrollBox) scrollBox.scrollTop = 0;
      };
    });
  }

  /* ================= BELOHNUNGS-AUSZAHLUNG (TAGES- & WOCHENTRUHE) ================= */
  function grantDailyChestReward(worldId, gemMeta) {
    recordDailyChestClaimed();

    let gemGain = 25;
    let potionTxt = '';
    const candidatePotions = ['potion_heal', 'potion_mana', 'potion_shield'];
    const fittingPotion = candidatePotions.find(pid => canCarryMorePotion(pid, 1));

    if (fittingPotion) {
      addPotion(fittingPotion, 1, null, { respectCap: true });
      const pLabel = fittingPotion === 'potion_heal' ? 'Heiltrank' : (fittingPotion === 'potion_mana' ? 'Manatrank' : 'Schutz-Elixier');
      potionTxt = ` + 1× ${pLabel}`;
    } else {
      gemGain += 10; // Taschen voll -> +10 Extra-Edelsteine!
      potionTxt = ' (+10 Bonus-Edelsteine, da Trankgürtel voll)';
    }

    addWorldGems(worldId, gemGain);
    awardDiamonds(1);
    saveState();
    onStateChanged?.();

    const newStreak = getDailyStreakStatus();
    playChestOpeningAnimation({
      tier: 'iron',
      badge: `📅 TAGES-ÜBUNG GESCHAFFT (${Math.min(newStreak.daysInLast7, 5)}/5 TAGEN)!`,
      itemHtml: `<div class="flex items-center gap-2">${spriteImg(gemMeta.key, gemMeta.emoji, 'w-12 h-12')}${spriteImg('icon_diamond', '💎', 'w-11 h-11')}</div>`,
      title: `+${gemGain} ${gemMeta.name} & +1 Akademie-Diamant!`,
      subtitle: `Dazu erhalten:${potionTxt}`,
      soundFX: SoundFX,
      onComplete: () => renderOverview(
        newStreak.canClaimWeekly
          ? '<div class="p-3 rounded-xl bg-amber-500/20 border-2 border-amber-400 text-amber-200 text-xs font-extrabold text-center">🔥 JAWOLL! Du hast 5 aus 7 Tagen erreicht – öffne unten direkt deine große Wochen-Meistertruhe!</div>'
          : ''
      )
    });
  }

  function claimWeeklyMasterChest() {
    if (!recordWeeklyStreakChestClaimed()) return;

    // Fester Basis-Schatz der Wochen-Meistertruhe
    awardDiamonds(5);
    [1, 2, 3, 4].forEach(w => addWorldGems(w, 30));
    addPotion('potion_scroll', 1);

    const baseRewardNote = 'Dazu: +5 💎 Diamanten, je +30 Edelsteine (alle 4 Welten) & 1× 📜 Schriftrolle!';

    // STUFE 1: Exklusive Wochen-Haustiere ohne Duplikate (1. Pet = 100 %, 2. Pet = 75 %, 3. Pet = 50 %)
    const ownedSpec = new Set(playerState.unlockedSpecialPets || []);
    const missingWeeklyPets = WEEKLY_STREAK_PET_IDS.filter(pid => !ownedSpec.has(pid));
    const ownedWeeklyCount = WEEKLY_STREAK_PET_IDS.length - missingWeeklyPets.length;
    const petChance = ownedWeeklyCount === 0 ? 1.0 : (ownedWeeklyCount === 1 ? 0.75 : (ownedWeeklyCount === 2 ? 0.50 : 0));

    let animBadge = '👑 5-AUS-7 WOCHEN-MEISTERTRUHE!';
    let animItemHtml = spriteImg('icon_diamond', '💎', 'w-14 h-14');
    let animTitle = '+5 Akademie-Diamanten & Wochen-Schatz!';
    let animSubtitle = baseRewardNote;

    if (missingWeeklyPets.length > 0 && Math.random() < petChance) {
      const pickId = missingWeeklyPets[Math.floor(Math.random() * missingWeeklyPets.length)];
      unlockSpecialPet(pickId, false);
      const wonPet = SPECIAL_PETS[pickId];

      animBadge = '🐾 EXKLUSIVES WOCHEN-HAUSTIER!';
      animItemHtml = spriteImg(wonPet.id, wonPet.icon, 'w-16 h-16');
      animTitle = `${wonPet.name} freigeschaltet!`;
      animSubtitle = `${wonPet.shortBonus} • ${baseRewardNote}`;
    } else {
      // STUFE 2: Hochrangige Waffen (zuerst fehlende Legendäre, dann Epische, dann Seltene Waffen – ohne Duplikate!)
      const ownedGearSet = new Set(['wpn_training', 'arm_novice', 'bts_leather', ...(playerState.ownedGear || [])]);
      const allWeapons = Object.values(GEAR_CATALOG).filter(
        g => g.slot === 'weapon' && g.source === 'boss_drop' && !ownedGearSet.has(g.id)
      );
      const legWeapons  = allWeapons.filter(w => w.rarity === 'legendary');
      const epicWeapons = allWeapons.filter(w => w.rarity === 'epic');
      const rareWeapons = allWeapons.filter(w => w.rarity === 'rare');
      // Fallback falls alle Waffen im Besitz sind, aber noch ein legendäres/episches Schmuckstück fehlt
      const highTrinkets = Object.values(GEAR_CATALOG).filter(
        g => g.slot === 'trinket' && g.source === 'boss_drop' && !ownedGearSet.has(g.id)
      );

      const prizePool = legWeapons.length
        ? legWeapons
        : (epicWeapons.length ? epicWeapons : (rareWeapons.length ? rareWeapons : highTrinkets));

      if (prizePool.length > 0) {
        const wonGear = prizePool[Math.floor(Math.random() * prizePool.length)];
        unlockGear(wonGear.id, false);
        const rarityLabel = wonGear.rarity === 'legendary' ? 'LEGENDÄRE WAFFE' : (wonGear.rarity === 'epic' ? 'EPISCHE WAFFE' : 'MEISTER-AUSRÜSTUNG');

        animBadge = `⚔️ ${rarityLabel} FREIGESCHALTET!`;
        animItemHtml = gearIconHtml(wonGear, 'w-14 h-14');
        animTitle = `${wonGear.name}!`;
        animSubtitle = `${wonGear.desc} • ${baseRewardNote}`;
      } else {
        // STUFE 3: Trostpreis-Paket (wenn bereits alle 3 Wochen-Pets UND alle Boss-Waffen/Schmuckstücke gesammelt wurden!)
        const bonusWorld = [1, 2, 3, 4][Math.floor(Math.random() * 4)];
        const bonusGemMeta = getWorldGemMeta(bonusWorld);
        addWorldGems(bonusWorld, 45);
        awardDiamonds(2);

        const extraPotions = ['potion_hourglass', 'potion_shield', 'potion_heal', 'potion_mana'];
        const fitPot = extraPotions.find(pid => canCarryMorePotion(pid, 1));
        let extraPotTxt = '';
        if (fitPot) {
          addPotion(fitPot, 1, null, { respectCap: true });
          extraPotTxt = ' + 1× Bonus-Elixier';
        }

        animBadge = '💎 MEISTER-SCHATZPAKET (SAMMLUNG KOMPLETT)!';
        animItemHtml = `<div class="flex items-center gap-2">${spriteImg('icon_diamond', '💎', 'w-12 h-12')}${spriteImg(bonusGemMeta.key, bonusGemMeta.emoji, 'w-12 h-12')}</div>`;
        animTitle = `+7 Diamanten, +45 Extra-${bonusGemMeta.name}${extraPotTxt}!`;
        animSubtitle = `Da du bereits alle Meister-Waffen besitzt, erhältst du den großen Edelstein- & Trank-Trostpreis!`;
      }
    }

    saveState();
    onStateChanged?.();

    playChestOpeningAnimation({
      tier: 'academy',
      badge: animBadge,
      itemHtml: animItemHtml,
      title: animTitle,
      subtitle: animSubtitle,
      isJackpot: true,
      soundFX: SoundFX,
      onComplete: () => renderOverview(
        '<div class="p-3 rounded-xl bg-emerald-950/80 border border-emerald-400 text-emerald-200 text-xs font-bold text-center">🌟 Wochen-Meistertruhe eingelöst! Besuche Garderobe (Raum 5) oder Inventar, um deine Belohnung auszurüsten!</div>'
      )
    });
  }

  renderOverview();
}