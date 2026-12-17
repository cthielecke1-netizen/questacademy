// js/shop.js
import { POTION_CATALOG, WORLD_CONTENT, getWorldTrophies } from './catalog.js';
import {
  playerState,
  saveState,
  addPotion,
  hasAllMedals,
  unlockTrophy,
  getWorldGems,
  spendWorldGems,
  addWorldGems
} from './state.js';
import { CutSprites, spriteImg, preloadAllAssets, getWorldGemMeta } from './sprites.js';
import { playChestOpeningAnimation, preloadChestGifs } from './chestAnim.js';

const GAMBLE_COST = 50;
const PITY_LIMIT = 15;

export const POTION_SPRITE_MAP = {
  potion_heal: 'icon_potion_heal',
  potion_mana: 'icon_potion_mana',
  potion_shield: 'icon_potion_shield',
  potion_hourglass: 'icon_hourglass',
  potion_scroll: 'icon_scroll'
};

export function getEqSpriteKey(eq) {
  return eq.sprite || (eq.isHeartBonus ? 'icon_armor_iron' : 'icon_ring');
}

export function renderInventoryModal(worldId) {
  const wData = playerState.worldsData[worldId];
  const content = WORLD_CONTENT[worldId];
  const gemMeta = getWorldGemMeta(worldId);

  const petHtml = wData.pet
    ? `<div class="bg-amber-500/15 border border-amber-400/50 p-3 rounded-xl flex items-center gap-3">
         ${spriteImg(content.pet.id, content.pet.icon, 'w-11 h-11 shrink-0')}
         <div>
           <div class="font-bold text-amber-300">${content.pet.name} <span class="text-xs bg-amber-500/30 px-2 py-0.5 rounded-full ml-1">Aktiv</span></div>
           <div class="text-xs text-slate-300">${content.pet.effect}</div>
         </div>
       </div>`
    : `<div class="bg-slate-900/70 border border-slate-700 p-3 rounded-xl text-xs text-slate-400">
         🐾 Noch kein Haustier in Welt ${worldId}. Ziehe es als Hauptpreis aus der Goldenen Truhe!
       </div>`;

  const ownedEq = content.equipment.filter(eq => wData.weapons.includes(eq.id));
  const eqHtml = ownedEq.length
    ? ownedEq.map(eq => `
        <div class="bg-slate-900/80 border border-indigo-500/40 p-2.5 rounded-xl flex items-center gap-3">
          ${spriteImg(getEqSpriteKey(eq), eq.icon, 'w-8 h-8')}
          <div>
            <div class="font-bold text-sm text-indigo-300">${eq.name}</div>
            <div class="text-xs text-slate-400">${eq.effect}</div>
          </div>
        </div>`).join('')
    : `<p class="text-xs text-slate-500">Noch keine permanente Ausrüstung in Welt ${worldId} (Goldtruhe oder Schmied im Händlerzelt).</p>`;

  const potionEntries = POTION_CATALOG.filter(p => (wData.potions[p.id] || 0) > 0);
  const potionsHtml = potionEntries.length
    ? potionEntries.map(p => `
        <div class="bg-slate-900/80 border border-slate-700 p-2.5 rounded-xl flex items-center justify-between">
          <div class="flex items-center gap-3">
            ${spriteImg(POTION_SPRITE_MAP[p.id], p.icon, 'w-8 h-8')}
            <div>
              <div class="font-bold text-sm">${p.name}</div>
              <div class="text-xs text-slate-400">${p.effect}</div>
            </div>
          </div>
          <span class="bg-indigo-600 px-2.5 py-1 rounded-lg font-extrabold text-xs">${wData.potions[p.id]}x</span>
        </div>`).join('')
    : `<p class="text-xs text-slate-500">Keine Tränke oder Sanduhren im Rucksack für Welt ${worldId}.</p>`;

  return `
    <div class="space-y-4 max-h-[70vh] overflow-y-auto pr-1">
      <div class="flex items-center justify-between bg-slate-950/90 px-3.5 py-2 rounded-xl border ${gemMeta.borderClass}">
        <span class="text-xs font-bold text-slate-300">Welt-${worldId}-Schatzbeutel</span>
        <span class="inline-flex items-center gap-1.5 font-extrabold text-sm ${gemMeta.textClass}">
          ${spriteImg(gemMeta.key, gemMeta.emoji, 'w-4 h-4 inline-block')} ${getWorldGems(worldId)} ${gemMeta.name}
        </span>
      </div>
      <div>
        <h4 class="text-xs uppercase tracking-wider text-slate-400 font-bold mb-1.5">Begleiter (Haustier)</h4>
        ${petHtml}
      </div>
      <div>
        <h4 class="text-xs uppercase tracking-wider text-slate-400 font-bold mb-1.5">Permanente Welt-Ausrüstung</h4>
        <div class="space-y-2">${eqHtml}</div>
      </div>
      <div>
        <h4 class="text-xs uppercase tracking-wider text-slate-400 font-bold mb-1.5">Tränke & Chronos-Sanduhren (Welt ${worldId})</h4>
        <div class="space-y-2">${potionsHtml}</div>
      </div>
    </div>
  `;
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

export function openShopModal(worldId, openModalFn, onStateChangeFn) {
  const wData = playerState.worldsData[worldId];
  const content = WORLD_CONTENT[worldId];
  const gemMeta = getWorldGemMeta(worldId);

  let gambleCooldownInterval = null;
  function clearGambleCooldown() {
    if (gambleCooldownInterval) {
      clearInterval(gambleCooldownInterval);
      gambleCooldownInterval = null;
    }
  }

  function buildGemBalanceBar(subtitle = `Guthaben (Welt ${worldId})`) {
    const gIcon = spriteImg(gemMeta.key, gemMeta.emoji, 'w-5 h-5 inline-block shrink-0');
    return `
      <div class="sticky top-0 z-10 flex items-center justify-between gap-2 bg-slate-950/95 backdrop-blur px-3.5 py-2 rounded-xl border ${gemMeta.borderClass} shadow-md">
        <span class="text-xs font-bold text-slate-300">${subtitle}</span>
        <div class="flex items-center gap-1.5 font-extrabold ${gemMeta.textClass} text-sm sm:text-base tabular-nums">
          ${gIcon}
          <span>${getWorldGems(worldId)}</span>
          <span class="text-xs font-semibold opacity-85">${gemMeta.name}</span>
        </div>
      </div>
    `;
  }

  function drawGoldChestPreview() {
    const c = document.getElementById('shop-clickable-chest-canvas');
    if (c && CutSprites.chest_gold) {
      const cctx = c.getContext('2d');
      cctx.clearRect(0, 0, c.width, c.height);
      const src = CutSprites.chest_gold;
      const sc = Math.min((c.width - 8) / src.width, (c.height - 8) / src.height);
      const dw = Math.round(src.width * sc);
      const dh = Math.round(src.height * sc);
      cctx.drawImage(src, Math.round((c.width - dw) / 2), Math.round(c.height - dh - 4), dw, dh);
    }
  }

  Promise.all([preloadAllAssets(), preloadChestGifs()]).then(() => {
    if (document.getElementById('shop-clickable-chest-canvas')) renderMainShop();
  });

  function renderMainShop(feedbackBanner = '') {
    clearGambleCooldown();
    const curGems = getWorldGems(worldId);
    const remainingPity = Math.max(1, PITY_LIMIT - wData.pityCount);
    const gemIcon = spriteImg(gemMeta.key, gemMeta.emoji, 'w-4 h-4 inline-block shrink-0');
    const petIcon = spriteImg(content.pet.id, content.pet.icon, 'w-9 h-9 shrink-0 drop-shadow');

    const potionsShopHtml = POTION_CATALOG.map(p => {
      const ownedCount = wData.potions[p.id] || 0;
      const canAfford = curGems >= p.price;
      const isHourglass = p.id === 'potion_hourglass';
      const isScroll = p.id === 'potion_scroll';
      const cardStyle = isScroll
        ? 'bg-amber-950/45 border-amber-400/60'
        : isHourglass
        ? 'bg-indigo-950/50 border-indigo-500/50'
        : 'bg-slate-900/80 border-slate-700';
      return `
        <div class="${cardStyle} border p-3 pr-4 rounded-xl flex items-center justify-between gap-3">
          <div class="flex items-center gap-3">
            <div class="w-11 h-11 rounded-xl bg-slate-950/80 border border-white/10 flex items-center justify-center shrink-0">
              ${spriteImg(POTION_SPRITE_MAP[p.id], p.icon, 'w-8 h-8')}
            </div>
            <div>
              <div class="font-bold text-sm ${isHourglass ? 'text-indigo-200' : isScroll ? 'text-amber-200' : 'text-white'}">
                ${p.name} <span class="text-xs text-slate-400">(Besitz: ${ownedCount})</span>
              </div>
              <div class="text-xs text-slate-400">${p.effect}</div>
            </div>
          </div>
          <button data-buy-potion="${p.id}" class="min-w-[76px] px-3.5 py-1.5 rounded-lg font-extrabold text-xs whitespace-nowrap flex items-center justify-center gap-1.5 shrink-0 transition ${
            canAfford ? 'bg-indigo-600 hover:bg-indigo-500 text-white' : 'bg-slate-800 text-slate-500 cursor-not-allowed'
          }">
            ${gemIcon}<span>${p.price}</span>
          </button>
        </div>
      `;
    }).join('');

    const canGamble = curGems >= GAMBLE_COST;

    const html = `
      <div class="space-y-3.5 max-h-[75vh] overflow-y-auto pr-1">
        ${buildGemBalanceBar(`Welt-${worldId}-Guthaben`)}
        ${feedbackBanner}

        <div class="bg-gradient-to-br from-amber-900/45 via-purple-900/30 to-slate-900 border border-amber-500/50 p-4 rounded-2xl space-y-3">
          <div class="flex items-center justify-between gap-2">
            <div>
              <span class="text-[10px] uppercase font-extrabold bg-amber-500/20 text-amber-300 px-2.5 py-0.5 rounded-full">
                🌟 Hauptpreis: ${content.pet.name}
              </span>
              <h4 class="font-extrabold text-base mt-1 text-white">Goldene Wissens-Truhe (Welt ${worldId})</h4>
              <p class="text-xs text-slate-300">Tippe auf die Truhe (${GAMBLE_COST} ${gemMeta.name}) & löse eine Fachfrage!</p>
            </div>
            <div class="w-11 h-11 rounded-xl bg-slate-950/80 border border-amber-400/50 flex items-center justify-center shrink-0">
              ${petIcon}
            </div>
          </div>

          <div class="flex flex-col items-center py-1">
            <button id="btn-start-gamble" type="button" ${canGamble ? '' : 'disabled'}
              title="${canGamble ? `Truhe für ${GAMBLE_COST} ${gemMeta.name} öffnen` : `Dir fehlen noch ${GAMBLE_COST - curGems} ${gemMeta.name}`}"
              class="group relative w-44 rounded-2xl p-3 border-2 flex flex-col items-center justify-center gap-1.5 transition-all select-none ${
                canGamble
                  ? 'bg-slate-950/80 border-amber-400 shadow-[0_0_25px_rgba(251,191,36,0.3)] hover:scale-105 hover:shadow-[0_0_35px_rgba(251,191,36,0.5)] active:scale-95 cursor-pointer'
                  : 'bg-slate-950/60 border-slate-700 opacity-55 grayscale cursor-not-allowed'
              }">
              <div class="relative flex items-center justify-center w-24 h-24">
                ${canGamble ? `<div class="absolute inset-1 rounded-full bg-amber-400/20 blur-xl group-hover:bg-amber-400/35 transition"></div>` : ''}
                <canvas id="shop-clickable-chest-canvas" width="112" height="112" class="w-24 h-24 relative z-10 drop-shadow-[0_6px_10px_rgba(0,0,0,0.65)]"></canvas>
              </div>
              <span class="px-3 py-1 rounded-full text-xs font-extrabold flex items-center gap-1.5 border ${
                canGamble
                  ? 'bg-amber-400 text-slate-950 border-amber-200 shadow'
                  : 'bg-slate-800 text-slate-400 border-slate-700'
              }">
                ${gemIcon}
                <span>${GAMBLE_COST}</span>
                <span>• ${canGamble ? 'Truhe öffnen!' : 'Zu wenig'}</span>
              </span>
            </button>
          </div>

          <div class="text-[11px] text-slate-300 bg-slate-950/70 p-2.5 rounded-xl space-y-1.5 border border-white/5">
            <div class="flex items-center gap-2">
              ${spriteImg(content.pet.id, '🐾', 'w-5 h-5 shrink-0')}
              <span><b>5% Haustier:</b> ${content.pet.name} (${wData.pet ? '<b class="text-emerald-400">bereits im Besitz ✓</b>' : `garantiert in max. ${remainingPity} Truhen`})</span>
            </div>
            <div class="flex flex-wrap items-center gap-x-3 gap-y-1">
              <span class="inline-flex items-center gap-1">${spriteImg('trophy_chest', '📜', 'w-4 h-4')} <b>25%</b> Sammler-Urkunde</span>
              <span class="inline-flex items-center gap-1">${spriteImg(getEqSpriteKey(content.equipment[0]), '⚔️', 'w-4 h-4')} <b>25%</b> Ausrüstung</span>
              <span class="inline-flex items-center gap-1">${spriteImg('icon_scroll', '✨', 'w-4 h-4')} <b>8%</b> Weisheits-Rolle</span>
              <span class="inline-flex items-center gap-1">${spriteImg('icon_potion_heal', '🧪', 'w-4 h-4')} <b>37%</b> Trank / Uhr</span>
            </div>
            <div class="text-slate-400 pt-0.5">💡 Tipp: Permanente Welt-Ausrüstung gibt es auch direkt für <b>${gemIcon} 200</b> beim Schmied im Händlerzelt!</div>
          </div>
        </div>

        <div>
          <h4 class="text-xs uppercase tracking-wider text-slate-400 font-bold mb-2">Vorräte für Welt ${worldId} kaufen (25 % günstiger als im Level-Zelt!)</h4>
          <div class="space-y-2">${potionsShopHtml}</div>
        </div>
      </div>
    `;

    openModalFn(`🏪 Shop & Goldtruhe (Welt ${worldId} • ${gemMeta.name})`, html);
    drawGoldChestPreview();

    document.querySelectorAll('[data-buy-potion]').forEach(btn => {
      btn.onclick = () => {
        const potion = POTION_CATALOG.find(x => x.id === btn.dataset.buyPotion);
        if (!spendWorldGems(worldId, potion.price)) return;
        addPotion(worldId, potion.id, 1);
        onStateChangeFn();
        renderMainShop(
          `<div class="bg-emerald-950/80 border border-emerald-500/50 text-emerald-300 p-2.5 rounded-xl text-xs font-bold flex items-center gap-2">
             ${spriteImg(POTION_SPRITE_MAP[potion.id], potion.icon, 'w-5 h-5')}
             <span>1x ${potion.name} gekauft! (Rest: ${getWorldGems(worldId)} ${gemMeta.name})</span>
           </div>`
        );
      };
    });

    const gambleBtn = document.getElementById('btn-start-gamble');
    if (gambleBtn && canGamble) gambleBtn.onclick = () => startGambleQuiz();
  }

  function startGambleQuiz() {
    clearGambleCooldown();
    if (!spendWorldGems(worldId, GAMBLE_COST)) return;
    onStateChangeFn();

    const pool = content.questions;
    const rawQ = pool[Math.floor(Math.random() * pool.length)];
    const indexed = rawQ.options.map((text, idx) => ({ text, isCorrect: idx === rawQ.correct }));
    for (let i = indexed.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [indexed[i], indexed[j]] = [indexed[j], indexed[i]];
    }

    const SHOP_QUIZ_COOLDOWN_SEC = 5;
    let inputLocked = true;

    const optionsHtml = indexed.map((opt, idx) => `
      <button data-answer-idx="${idx}" disabled class="shop-gamble-opt w-full text-left bg-slate-900 hover:bg-indigo-950 border border-slate-700 hover:border-indigo-400 p-3 rounded-xl text-xs sm:text-sm font-semibold transition opacity-50 cursor-not-allowed">
        ${String.fromCharCode(65 + idx)}) ${opt.text}
      </button>
    `).join('');

    openModalFn(
      `❓ Prüfungsfrage (Welt ${worldId})`,
      `<div class="space-y-3.5">
        ${buildGemBalanceBar(`Einsatz (-${GAMBLE_COST} ${gemMeta.name}) abgezogen`)}
        <div class="flex items-center gap-3 bg-amber-500/10 border border-amber-500/40 p-3 rounded-xl text-xs text-amber-200">
          ${spriteImg('chest_gold', '🧰', 'w-10 h-9 shrink-0')}
          <span><b>Goldenes Schloss:</b> Beantworte die Frage richtig, um die Goldtruhe zu öffnen!</span>
        </div>
        <div class="font-bold text-sm sm:text-base text-white">${rawQ.q}</div>
        <div class="space-y-2">${optionsHtml}</div>

        <div id="gamble-cooldown-notice" class="bg-amber-950/80 border border-amber-400/50 text-amber-200 rounded-lg px-3 py-2 text-xs font-bold flex items-center justify-between">
          <span>⏳ Erst in Ruhe lesen – Antworten gesperrt …</span>
          <span id="gamble-cooldown-sec" class="font-mono text-amber-300">${SHOP_QUIZ_COOLDOWN_SEC}s</span>
        </div>

        <div id="gamble-hint-box" class="hidden bg-indigo-950/70 border border-indigo-500/40 p-2.5 rounded-xl text-xs text-indigo-200">
          💡 <b>Hinweis:</b> ${rawQ.hint}
        </div>
        <button id="btn-show-gamble-hint" class="text-xs text-indigo-400 hover:text-indigo-300 underline">
          💡 Kleinen Denkanstoß anzeigen
        </button>
      </div>`
    );

    let remMs = SHOP_QUIZ_COOLDOWN_SEC * 1000;
    gambleCooldownInterval = setInterval(() => {
      const noticeEl = document.getElementById('gamble-cooldown-notice');
      if (!noticeEl) {
        clearGambleCooldown();
        return;
      }
      remMs -= 200;
      const secEl = document.getElementById('gamble-cooldown-sec');
      if (remMs > 0) {
        if (secEl) secEl.textContent = `${Math.ceil(remMs / 1000)}s`;
      } else {
        clearGambleCooldown();
        inputLocked = false;
        noticeEl.remove();
        document.querySelectorAll('.shop-gamble-opt').forEach(b => {
          b.disabled = false;
          b.classList.remove('opacity-50', 'cursor-not-allowed');
        });
      }
    }, 200);

    document.getElementById('btn-show-gamble-hint').onclick = (e) => {
      e.target.classList.add('hidden');
      document.getElementById('gamble-hint-box').classList.remove('hidden');
    };

    document.querySelectorAll('[data-answer-idx]').forEach(btn => {
      btn.onclick = () => {
        if (inputLocked) return;
        clearGambleCooldown();
        const chosen = indexed[Number(btn.dataset.answerIdx)];
        resolveGambleOutcome(chosen.isCorrect, rawQ);
      };
    });
  }

  function resolveGambleOutcome(isCorrect, question) {
    let animConfig = null;
    let resultHeadline = '';
    let rewardCard = '';

    if (!isCorrect) {
      addPotion(worldId, 'potion_heal', 1);
      animConfig = {
        tier: 'wood',
        badge: 'TROSTPREIS-TRUHE',
        itemHtml: spriteImg('icon_potion_heal', '🧪', 'w-14 h-14'),
        title: '1x Heiltrank erhalten!',
        subtitle: 'Antwort war leider falsch – der Heiltrank hilft dir im nächsten Lauf!',
        isJackpot: false
      };
      resultHeadline = `<div class="text-rose-400 font-extrabold text-base">❌ Leider falsch beantwortet!</div>`;
      rewardCard = buildLootCard('TROSTPREIS', spriteImg('icon_potion_heal', '🧪', 'w-12 h-12 mx-auto'), '1x Heiltrank', 'In deinen Welt-Rucksack gelegt.', 'border-slate-600 bg-slate-900');
    } else {
      wData.pityCount += 1;
      const roll = Math.random() * 100;
      const forcePet = !wData.pet && wData.pityCount >= PITY_LIMIT;
      resultHeadline = `<div class="text-emerald-400 font-extrabold text-base">✅ Richtige Antwort!</div>`;

      if (forcePet || roll < 5) {
        wData.pityCount = 0;
        if (!wData.pet) {
          wData.pet = content.pet.id;
          unlockTrophy(worldId, 'pet');
          animConfig = {
            tier: 'gold',
            badge: '🌟 JACKPOT – HAUPTPREIS!',
            itemHtml: spriteImg(content.pet.id, content.pet.icon, 'w-16 h-16'),
            title: content.pet.name,
            subtitle: content.pet.effect,
            isJackpot: true
          };
          rewardCard = buildLootCard('🌟 JACKPOT – HAUPTPREIS!', spriteImg(content.pet.id, content.pet.icon, 'w-14 h-14 mx-auto'), content.pet.name, content.pet.effect, 'border-amber-400 bg-amber-500/20');
        } else {
          const dup = grantDuplicateBonus(content.pet.name);
          animConfig = dup.anim; rewardCard = dup.card;
        }
      } else if (roll < 30) {
        const chestTrophyId = `t${worldId}_chest`;
        if (!(wData.medals || []).includes(chestTrophyId)) {
          const unlocked = unlockTrophy(worldId, 'chest');
          const tDef = unlocked[0];
          const extra = hasAllMedals(worldId) ? ` 🏆 ALLE 10 TROPHÄEN KOMPLETT: Doppelte ${gemMeta.name} aktiv!` : '';
          animConfig = {
            tier: 'gold',
            badge: '📜 SELTENE TROPHÄE!',
            itemHtml: spriteImg('trophy_chest', '📜', 'w-14 h-14'),
            title: tDef.name,
            subtitle: tDef.desc + extra,
            isJackpot: true
          };
          rewardCard = buildLootCard('📜 Seltene Galerie-Trophäe!', spriteImg('trophy_chest', '📜', 'w-12 h-12 mx-auto'), tDef.name, tDef.desc + extra, 'border-purple-400 bg-purple-500/20');
        } else {
          const dup = grantDuplicateBonus('Glücks-Gelehrter');
          animConfig = dup.anim; rewardCard = dup.card;
        }
      } else if (roll < 55) {
        const eq = content.equipment[Math.floor(Math.random() * content.equipment.length)];
        if (!wData.weapons.includes(eq.id)) {
          wData.weapons.push(eq.id);
          const eqKey = getEqSpriteKey(eq);
          animConfig = {
            tier: 'gold',
            badge: '⚔️ PERMANENTE AUSRÜSTUNG!',
            itemHtml: spriteImg(eqKey, eq.icon, 'w-14 h-14'),
            title: eq.name,
            subtitle: eq.effect,
            isJackpot: false
          };
          rewardCard = buildLootCard('⚔️ Permanente Ausrüstung!', spriteImg(eqKey, eq.icon, 'w-12 h-12 mx-auto'), eq.name, eq.effect, 'border-indigo-400 bg-indigo-500/20');
        } else {
          const dup = grantDuplicateBonus(eq.name);
          animConfig = dup.anim; rewardCard = dup.card;
        }
      } else if (roll < 63) {
        const scrollDef = POTION_CATALOG.find(p => p.id === 'potion_scroll');
        addPotion(worldId, 'potion_scroll', 1);
        animConfig = {
          tier: 'gold',
          badge: '📜 SELTENER WEISHEITS-JOKER (8%)!',
          itemHtml: spriteImg('icon_scroll', '📜', 'w-14 h-14'),
          title: `1x ${scrollDef.name}`,
          subtitle: scrollDef.effect,
          isJackpot: true
        };
        rewardCard = buildLootCard('📜 Seltener Weisheits-Joker!', spriteImg('icon_scroll', '📜', 'w-12 h-12 mx-auto'), `1x ${scrollDef.name}`, scrollDef.effect, 'border-amber-400 bg-amber-500/20');
      } else {
        const standardPotions = POTION_CATALOG.filter(p => p.id !== 'potion_scroll');
        const pot = standardPotions[Math.floor(Math.random() * standardPotions.length)];
        addPotion(worldId, pot.id, 1);
        animConfig = {
          tier: 'gold',
          badge: '🧪 VORRATS-BEUTE!',
          itemHtml: spriteImg(POTION_SPRITE_MAP[pot.id], pot.icon, 'w-14 h-14'),
          title: `1x ${pot.name}`,
          subtitle: pot.effect,
          isJackpot: false
        };
        rewardCard = buildLootCard('🧪 Vorrats-Beute', spriteImg(POTION_SPRITE_MAP[pot.id], pot.icon, 'w-12 h-12 mx-auto'), `1x ${pot.name}`, pot.effect, 'border-emerald-500/50 bg-emerald-950/40');
      }
    }

    saveState();
    onStateChangeFn();

    playChestOpeningAnimation({
      ...animConfig,
      onComplete: () => {
        openModalFn(
          `🎁 Truhen-Ergebnis (Welt ${worldId})`,
          `<div class="space-y-3.5">
            ${buildGemBalanceBar('Neuer Kontostand')}
            ${resultHeadline}
            ${rewardCard}
            <div class="bg-slate-900/90 border border-slate-700 p-3 rounded-xl text-xs text-slate-300">
              📘 <b>Merksatz:</b> ${question.explanation}
            </div>
            <button id="btn-back-to-shop" class="w-full bg-indigo-600 hover:bg-indigo-500 font-bold py-2.5 rounded-xl text-sm">Zurück zum Shop</button>
          </div>`
        );
        document.getElementById('btn-back-to-shop').onclick = () => renderMainShop();
      }
    });
  }

  function buildLootCard(badge, visualHtml, title, desc, colorClasses) {
    return `
      <div class="border ${colorClasses} p-4 rounded-2xl text-center space-y-1.5 shadow-lg">
        <div class="text-xs font-extrabold uppercase tracking-wider text-amber-300">${badge}</div>
        <div class="py-1">${visualHtml}</div>
        <div class="font-extrabold text-base text-white">${title}</div>
        <div class="text-xs text-slate-200">${desc}</div>
      </div>`;
  }

  function grantDuplicateBonus(itemName) {
    addWorldGems(worldId, 20);
    addPotion(worldId, 'potion_mana', 1);
    return {
      anim: {
        tier: 'gold',
        badge: `♻️ DUPLIKAT-BONUS (${itemName})`,
        itemHtml: `<div class="flex items-center gap-2">${spriteImg(gemMeta.key, gemMeta.emoji, 'w-11 h-11')}${spriteImg('icon_potion_mana', '🔷', 'w-11 h-11')}</div>`,
        title: `+20 ${gemMeta.name} & 1x Manatrank!`,
        subtitle: `Da du diesen Schatz schon besitzt, gab es Bonus-${gemMeta.name} und Mana!`,
        isJackpot: false
      },
      card: `
        <div class="border border-cyan-400/50 bg-cyan-950/40 p-4 rounded-2xl text-center space-y-1.5">
          <div class="text-xs font-bold uppercase text-cyan-300">♻️ Duplikat-Bonus (${itemName})</div>
          <div class="flex justify-center gap-2 py-1">${spriteImg(gemMeta.key, gemMeta.emoji, 'w-9 h-9')} ${spriteImg('icon_potion_mana', '🔷', 'w-9 h-9')}</div>
          <div class="font-bold text-sm text-white">+20 ${gemMeta.name} & 1x Manatrank erhalten!</div>
        </div>`
    };
  }

  renderMainShop();
}