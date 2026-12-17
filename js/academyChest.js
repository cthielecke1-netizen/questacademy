// js/academyChest.js
// Globale Große Akademie-Truhe: Kostet 5 Akademie-Diamanten & stellt eine Querbeet-Frage aus allen freigeschalteten Welten!

import { WORLD_CONTENT } from './catalog.js';
import {
  playerState,
  saveState,
  getDiamonds,
  spendDiamonds,
  hasAcademyUnlock,
  grantAcademyUnlock,
  addPotion,
  addWorldGems,
  isWorldUnlocked
} from './state.js';
import { CutSprites, spriteImg, preloadAllAssets, getWorldGemMeta } from './sprites.js';
import { playChestOpeningAnimation, preloadChestGifs } from './chestAnim.js';

export const ACADEMY_CHEST_COST = 5;

export const ACADEMY_EXCLUSIVE_REWARDS = [
  { id: 'aura_prism',    type: 'aura',  auraId: 'prism',    icon: '🌈', name: 'Aura: Prisma-Regenbogen',  desc: 'Exklusive Spektral-Aura! Wechselt unter deinen Füßen fließend durch alle Regenbogenfarben.' },
  { id: 'aura_tesla',    type: 'aura',  auraId: 'tesla',    icon: '⚡', name: 'Aura: Tesla-Blitzkreis',   desc: 'Exklusive Hochspannungs-Aura! Elektrische Cyan-Funken tanzen im Level um deinen Helden.' },
  { id: 'aura_stardust', type: 'aura',  auraId: 'stardust', icon: '✨', name: 'Aura: Sternenstaub-Wirbel',desc: 'Exklusive Kosmos-Aura! Ein silber-violetter Sternennebel begleitet jeden deiner Schritte.' },
  { id: 't_prism',       type: 'title', titleId: 't_prism',    icon: '🎖️', name: 'Titel: Hüter des Prismas',   desc: 'Seltener Ehren-Titel für deine Helden-Garderobe!' },
  { id: 't_polymath',    type: 'title', titleId: 't_polymath', icon: '🎖️', name: 'Titel: Universal-Gelehrter', desc: 'Seltener Ehren-Titel für weltenübergreifendes Physik-Wissen!' },
  { id: 't_champion',    type: 'title', titleId: 't_champion', icon: '🎖️', name: 'Titel: Akademie-Champion',   desc: 'Seltener Ehren-Titel der Großen Akademie-Truhe!' }
];

function getUnlockedWorldIds() {
  const unlocked = [1, 2, 3, 4].filter(wId => isWorldUnlocked(wId).unlocked);
  return unlocked.length > 0 ? unlocked : [1];
}

export function openAcademyChestModal(openModalFn, onStateChangeFn) {
  let cooldownTimer = null;
  function clearCooldown() {
    if (cooldownTimer) {
      clearInterval(cooldownTimer);
      cooldownTimer = null;
    }
  }

  function buildDiamondBar(subtitle = 'Globales Meilenstein-Guthaben') {
    const dIcon = spriteImg('icon_diamond', '💎', 'w-5 h-5 inline-block shrink-0');
    return `
      <div class="sticky top-0 z-10 flex items-center justify-between gap-2 bg-slate-950/95 backdrop-blur px-3.5 py-2 rounded-xl border border-cyan-400/50 shadow-md">
        <span class="text-xs font-bold text-slate-300">${subtitle}</span>
        <div class="flex items-center gap-1.5 font-extrabold text-cyan-300 text-sm sm:text-base tabular-nums">
          ${dIcon}
          <span>${getDiamonds()}</span>
          <span class="text-xs font-semibold text-cyan-200/80">Diamanten</span>
        </div>
      </div>
    `;
  }

  function drawChestCanvas() {
    const c = document.getElementById('academy-chest-canvas');
    if (c && CutSprites.chest_gold) {
      const cctx = c.getContext('2d');
      cctx.clearRect(0, 0, c.width, c.height);
      const src = CutSprites.chest_gold;
      const sc = Math.min((c.width - 8) / src.width, (c.height - 8) / src.height);
      const dw = Math.round(src.width * sc), dh = Math.round(src.height * sc);
      cctx.drawImage(src, Math.round((c.width - dw) / 2), Math.round(c.height - dh - 4), dw, dh);
    }
  }

  Promise.all([preloadAllAssets(), preloadChestGifs()]).then(() => {
    if (document.getElementById('academy-chest-canvas')) renderOverview();
  });

  function renderOverview() {
    clearCooldown();
    const curDiamonds = getDiamonds();
    const canOpen = curDiamonds >= ACADEMY_CHEST_COST;
    const dIcon = spriteImg('icon_diamond', '💎', 'w-4 h-4 inline-block shrink-0');
    const unlockedWorlds = getUnlockedWorldIds();
    const ownedExclusives = ACADEMY_EXCLUSIVE_REWARDS.filter(r => hasAcademyUnlock(r.id)).length;

    const checklistHtml = ACADEMY_EXCLUSIVE_REWARDS.map(r => {
      const owned = hasAcademyUnlock(r.id);
      return `
        <div class="px-2.5 py-1.5 rounded-lg border text-[11px] flex items-center justify-between gap-2 ${
          owned ? 'bg-cyan-950/50 border-cyan-400/50 text-cyan-200' : 'bg-slate-900/70 border-slate-800 text-slate-400'
        }">
          <span class="truncate">${r.icon} ${r.name}</span>
          <span class="font-extrabold shrink-0">${owned ? '✓' : 'Offen'}</span>
        </div>
      `;
    }).join('');

    openModalFn(
      '🏛️ Große Akademie-Truhe (Querbeet-Prüfung)',
      `<div class="space-y-3.5 max-h-[75vh] overflow-y-auto pr-1">
        ${buildDiamondBar('Deine Akademie-Diamanten')}

        <div class="bg-gradient-to-br from-cyan-950/60 via-indigo-950/50 to-slate-900 border border-cyan-400/50 p-4 rounded-2xl space-y-3">
          <div>
            <span class="text-[10px] uppercase font-extrabold bg-cyan-400/20 text-cyan-200 px-2.5 py-0.5 rounded-full">
              🌈 Exklusive Meister-Schätze (${ownedExclusives}/${ACADEMY_EXCLUSIVE_REWARDS.length} gesammelt)
            </span>
            <h4 class="font-extrabold text-base mt-1 text-white">Das Prisma-Gewölbe der Akademie</h4>
            <p class="text-xs text-slate-300">
              Löse eine zufällige Wiederholungsfrage aus deinen freigeschalteten Welten (Welt ${unlockedWorlds.join(', ')})!
            </p>
          </div>

          <div class="flex flex-col items-center py-1">
            <button id="btn-open-academy-chest" type="button" ${canOpen ? '' : 'disabled'}
              class="group relative w-48 rounded-2xl p-3 border-2 flex flex-col items-center justify-center gap-1.5 transition-all select-none ${
                canOpen
                  ? 'bg-slate-950/85 border-cyan-400 shadow-[0_0_28px_rgba(34,211,238,0.35)] hover:scale-105 cursor-pointer'
                  : 'bg-slate-950/60 border-slate-700 opacity-55 grayscale cursor-not-allowed'
              }">
              <div class="relative flex items-center justify-center w-24 h-24">
                ${canOpen ? `<div class="absolute inset-1 rounded-full bg-cyan-400/25 blur-xl group-hover:bg-cyan-400/40 transition"></div>` : ''}
                <canvas id="academy-chest-canvas" width="112" height="112" class="w-24 h-24 relative z-10 drop-shadow-[0_6px_10px_rgba(0,0,0,0.65)]"></canvas>
              </div>
              <span class="px-3 py-1 rounded-full text-xs font-extrabold flex items-center gap-1.5 border ${
                canOpen
                  ? 'bg-cyan-400 text-slate-950 border-cyan-200 shadow'
                  : 'bg-slate-800 text-slate-400 border-slate-700'
              }">
                ${dIcon}
                <span>${ACADEMY_CHEST_COST}</span>
                <span>• ${canOpen ? 'Prüfung starten!' : `Noch ${ACADEMY_CHEST_COST - curDiamonds} nötig`}</span>
              </span>
            </button>
          </div>

          <div class="text-[11px] text-slate-300 bg-slate-950/75 p-2.5 rounded-xl space-y-1 border border-white/5">
            <div>💎 <b>So verdienst du Akademie-Diamanten:</b> +1 pro neuem Stern, +2 beim ersten Boss-Sieg einer Welt & +1 Bonus für jede 5er-Antwortserie im Level!</div>
            <div>🎁 <b>Beute bei richtiger Antwort:</b> 55 % Exklusive Aura oder Ehren-Titel (garantiert kein Duplikat, bis alle 6 gesammelt sind!) • 25 % Meister-Joker-Paket (Schriftrolle + Sanduhr) • 20 % Großer Edelstein-Tribut (+60 Welt-Edelsteine)!</div>
          </div>
        </div>

        <div>
          <h4 class="text-xs uppercase tracking-wider text-slate-400 font-bold mb-1.5">Exklusive Garderoben-Schätze</h4>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-1.5">${checklistHtml}</div>
        </div>
      </div>`
    );

    drawChestCanvas();
    const btn = document.getElementById('btn-open-academy-chest');
    if (btn && canOpen) btn.onclick = () => startAcademyQuiz();
  }

  function startAcademyQuiz() {
    clearCooldown();
    if (!spendDiamonds(ACADEMY_CHEST_COST)) return;
    onStateChangeFn?.();

    const unlockedWorlds = getUnlockedWorldIds();
    const pickedWorldId = unlockedWorlds[Math.floor(Math.random() * unlockedWorlds.length)];
    const wContent = WORLD_CONTENT[pickedWorldId];
    const pool = wContent.questions;
    const rawQ = pool[Math.floor(Math.random() * pool.length)];

    const indexed = rawQ.options.map((text, idx) => ({ text, isCorrect: idx === rawQ.correct }));
    for (let i = indexed.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [indexed[i], indexed[j]] = [indexed[j], indexed[i]];
    }

    const COOLDOWN_SEC = 5;
    let inputLocked = true;

    const optionsHtml = indexed.map((opt, idx) => `
      <button data-acad-ans="${idx}" disabled class="acad-opt w-full text-left bg-slate-900 hover:bg-indigo-950 border border-slate-700 hover:border-cyan-400 p-3 rounded-xl text-xs sm:text-sm font-semibold transition opacity-50 cursor-not-allowed">
        ${String.fromCharCode(65 + idx)}) ${opt.text}
      </button>
    `).join('');

    openModalFn(
      `🏛️ Querbeet-Frage (${wContent.title})`,
      `<div class="space-y-3.5">
        ${buildDiamondBar(`Einsatz (-${ACADEMY_CHEST_COST} Diamanten) abgezogen`)}
        <div class="bg-cyan-950/50 border border-cyan-400/40 p-2.5 rounded-xl text-xs text-cyan-200">
          ✨ <b>Querbeet-Prüfung aus Welt ${pickedWorldId}:</b> Beantworte die Frage richtig, um das Prisma-Schloss zu knacken!
        </div>
        <div class="font-bold text-sm sm:text-base text-white">${rawQ.q}</div>
        <div class="space-y-2">${optionsHtml}</div>

        <div id="acad-cooldown-notice" class="bg-amber-950/80 border border-amber-400/50 text-amber-200 rounded-lg px-3 py-2 text-xs font-bold flex items-center justify-between">
          <span>⏳ Erst in Ruhe lesen – Antworten gesperrt …</span>
          <span id="acad-cooldown-sec" class="font-mono text-amber-300">${COOLDOWN_SEC}s</span>
        </div>

        <div id="acad-hint-box" class="hidden bg-indigo-950/70 border border-indigo-500/40 p-2.5 rounded-xl text-xs text-indigo-200">
          💡 <b>Hinweis:</b> ${rawQ.hint}
        </div>
        <button id="btn-acad-hint" class="text-xs text-cyan-400 hover:text-cyan-300 underline">
          💡 Kleinen Denkanstoß anzeigen
        </button>
      </div>`
    );

    let remMs = COOLDOWN_SEC * 1000;
    cooldownTimer = setInterval(() => {
      const notice = document.getElementById('acad-cooldown-notice');
      if (!notice) { clearCooldown(); return; }
      remMs -= 200;
      const secEl = document.getElementById('acad-cooldown-sec');
      if (remMs > 0) {
        if (secEl) secEl.textContent = `${Math.ceil(remMs / 1000)}s`;
      } else {
        clearCooldown();
        inputLocked = false;
        notice.remove();
        document.querySelectorAll('.acad-opt').forEach(b => {
          b.disabled = false;
          b.classList.remove('opacity-50', 'cursor-not-allowed');
        });
      }
    }, 200);

    document.getElementById('btn-acad-hint').onclick = (e) => {
      e.target.classList.add('hidden');
      document.getElementById('acad-hint-box').classList.remove('hidden');
    };

    document.querySelectorAll('[data-acad-ans]').forEach(btn => {
      btn.onclick = () => {
        if (inputLocked) return;
        clearCooldown();
        const chosen = indexed[Number(btn.dataset.acadAns)];
        resolveAcademyOutcome(chosen.isCorrect, rawQ, pickedWorldId);
      };
    });
  }

  function resolveAcademyOutcome(isCorrect, question, quizWorldId) {
    const unlockedWorlds = getUnlockedWorldIds();
    const highestWorld = Math.max(...unlockedWorlds);
    const gemMeta = getWorldGemMeta(highestWorld);

    let animConfig = null;
    let headline = '';
    let cardHtml = '';

    if (!isCorrect) {
      addPotion(highestWorld, 'potion_shield', 1);
      addWorldGems(highestWorld, 15);
      animConfig = {
        tier: 'iron',
        badge: 'TROSTPREIS-PAKET',
        itemHtml: spriteImg('icon_potion_shield', '🛡️', 'w-14 h-14'),
        title: `1x Schutz-Elixier & +15 ${gemMeta.name}`,
        subtitle: `Für Welt ${highestWorld} gutgeschrieben – beim nächsten Mal klappt es!`,
        isJackpot: false
      };
      headline = `<div class="text-rose-400 font-extrabold text-base">❌ Knapp vorbei!</div>`;
      cardHtml = `
        <div class="border border-slate-600 bg-slate-900 p-4 rounded-2xl text-center space-y-1.5">
          <div class="text-xs font-extrabold uppercase text-slate-300">Trostpreis (Welt ${highestWorld})</div>
          <div class="flex justify-center gap-2 py-1">${spriteImg('icon_potion_shield', '🛡️', 'w-10 h-10')} ${spriteImg(gemMeta.key, gemMeta.emoji, 'w-10 h-10')}</div>
          <div class="font-bold text-sm text-white">1x Schutz-Elixier & +15 ${gemMeta.name} erhalten!</div>
        </div>`;
    } else {
      headline = `<div class="text-emerald-400 font-extrabold text-base">✅ Querbeet-Prüfung gemeistert!</div>`;
      playerState.academyPity = (playerState.academyPity || 0) + 1;
      const missingExclusives = ACADEMY_EXCLUSIVE_REWARDS.filter(r => !hasAcademyUnlock(r.id));
      const roll = Math.random() * 100;

      if (missingExclusives.length > 0 && (roll < 55 || playerState.academyPity >= 3)) {
        playerState.academyPity = 0;
        const pick = missingExclusives[Math.floor(Math.random() * missingExclusives.length)];
        grantAcademyUnlock(pick.id);
        // Direkt anlegen, damit der Schüler den Effekt sofort sieht!
        if (pick.type === 'aura') playerState.equippedAura = pick.auraId;
        if (pick.type === 'title') playerState.equippedTitle = pick.titleId;

        animConfig = {
          tier: 'gold',
          badge: '🌈 EXKLUSIVER AKADEMIE-SCHATZ!',
          itemHtml: `<span class="text-4xl">${pick.icon}</span>`,
          title: pick.name,
          subtitle: `${pick.desc} (Sofort in deiner Garderobe ausgerüstet!)`,
          isJackpot: true
        };
        cardHtml = `
          <div class="border border-cyan-400 bg-cyan-500/20 p-4 rounded-2xl text-center space-y-1.5 shadow-lg">
            <div class="text-xs font-extrabold uppercase text-cyan-200">🌈 Exklusiver Akademie-Schatz!</div>
            <div class="text-4xl py-1">${pick.icon}</div>
            <div class="font-extrabold text-base text-white">${pick.name}</div>
            <div class="text-xs text-slate-200">${pick.desc}</div>
          </div>`;
      } else if (roll < 80) {
        addPotion(highestWorld, 'potion_scroll', 1);
        addPotion(highestWorld, 'potion_hourglass', 1);
        animConfig = {
          tier: 'gold',
          badge: '📜 MEISTER-JOKER-PAKET!',
          itemHtml: `<div class="flex items-center gap-2">${spriteImg('icon_scroll', '📜', 'w-12 h-12')}${spriteImg('icon_hourglass', '⏳', 'w-12 h-12')}</div>`,
          title: '1x Weisheits-Rolle & 1x Chronos-Sanduhr!',
          subtitle: `In deinen Rucksack für Welt ${highestWorld} gelegt!`,
          isJackpot: true
        };
        cardHtml = `
          <div class="border border-amber-400 bg-amber-500/20 p-4 rounded-2xl text-center space-y-1.5">
            <div class="text-xs font-extrabold uppercase text-amber-300">📜 Meister-Joker-Paket (Welt ${highestWorld})</div>
            <div class="flex justify-center gap-3 py-1">${spriteImg('icon_scroll', '📜', 'w-11 h-11')} ${spriteImg('icon_hourglass', '⏳', 'w-11 h-11')}</div>
            <div class="font-bold text-sm text-white">1x Schriftrolle der Weisheit & 1x Chronos-Sanduhr!</div>
          </div>`;
      } else {
        addWorldGems(highestWorld, 60);
        animConfig = {
          tier: 'gold',
          badge: `💰 GROSSER EDELSTEIN-TRIBUT (WELT ${highestWorld})`,
          itemHtml: spriteImg(gemMeta.key, gemMeta.emoji, 'w-14 h-14'),
          title: `+60 ${gemMeta.name} für Welt ${highestWorld}!`,
          subtitle: 'Perfekt für Ausrüstung oder die Goldtruhe deiner höchsten Welt!',
          isJackpot: false
        };
        cardHtml = `
          <div class="border ${gemMeta.borderClass} bg-slate-900 p-4 rounded-2xl text-center space-y-1.5">
            <div class="text-xs font-extrabold uppercase ${gemMeta.textClass}">Großer Edelstein-Tribut</div>
            <div class="py-1 flex justify-center">${spriteImg(gemMeta.key, gemMeta.emoji, 'w-12 h-12')}</div>
            <div class="font-extrabold text-base text-white">+60 ${gemMeta.name} (Welt ${highestWorld})</div>
          </div>`;
      }
    }

    saveState();
    onStateChangeFn?.();

    playChestOpeningAnimation({
      ...animConfig,
      onComplete: () => {
        openModalFn(
          '🎁 Ergebnis der Akademie-Truhe',
          `<div class="space-y-3.5">
            ${buildDiamondBar('Verbleibende Diamanten')}
            ${headline}
            ${cardHtml}
            <div class="bg-slate-900/90 border border-slate-700 p-3 rounded-xl text-xs text-slate-300">
              📘 <b>Merksatz (Welt ${quizWorldId}):</b> ${question.explanation}
            </div>
            <button id="btn-back-academy-chest" class="w-full bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-extrabold py-2.5 rounded-xl text-sm">
              Zurück zur Akademie-Truhe
            </button>
          </div>`
        );
        document.getElementById('btn-back-academy-chest').onclick = () => renderOverview();
      }
    });
  }

  renderOverview();
}