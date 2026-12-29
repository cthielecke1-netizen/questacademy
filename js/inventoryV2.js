// js/inventoryV2.js
// Globales V2/V3.2-Inventar-Overlay:
// - Geheime Meister-Truhen-Items sind vor Abholung komplett unsichtbar (kein Schloss, kein ???, kein Zähler-Spoiler)
// - Aktives An- und Ablegen aller Ausrüstungsstücke + Live-Anzeige des +Rubin/+Diamant-Effekts

import {
  WORLDS,
  playerState,
  isTeacherMode,
  equipGearItem,
  unequipTrinket,
  unequipGearSlot,
  getSacredBooksCount,
  getWorldStarsCount,
  getPotionCount,
  getPotionLimit,
  getWorldGems,
  getDiamonds,
  getRankAndTitle,
  getOwnedPetsList
} from './state.js';
import { SoundFX } from './dungeon.js?v=351';
import { MusicEngine } from './music.js';
import {
  SACRED_BOOKS,
  SPECIAL_PETS,
  GEAR_CATALOG,
  getOwnedGearBySlot,
  computeCombinedHeroStats
} from './itemsV2.js';
import { POTION_CATALOG, getWorldTrophies } from './catalog.js';
import { spriteImg, gearIconHtml, getWorldGemMeta } from './sprites.js';
import { drawPaperDollHero, drawHeroFootAura } from './paperDoll.js';

let activeSlotTab = 'weapon';
let activeOverviewWorld = 1;
let invAnimFrame = null;
let invTick = 0;

const RARITY_STYLES = {
  common:    { badge: 'Basis',     border: 'border-slate-600',   bg: 'bg-slate-900/85',      text: 'text-slate-200' },
  rare:      { badge: 'Selten',    border: 'border-sky-400/70',  bg: 'bg-sky-950/45',        text: 'text-sky-200' },
  epic:      { badge: 'Episch',    border: 'border-purple-400',  bg: 'bg-purple-950/45',     text: 'text-purple-200' },
  legendary: { badge: 'Legendär',  border: 'border-amber-400',   bg: 'bg-amber-950/45',      text: 'text-amber-200' }
};

const SLOT_META = [
  { key: 'weapon',  spriteKey: 'slot_icon_weapon',  icon: '⚔️', label: 'Waffen',    starterId: 'wpn_training' },
  { key: 'armor',   spriteKey: 'slot_icon_armor',   icon: '🛡️', label: 'Rüstungen', starterId: 'arm_novice' },
  { key: 'boots',   spriteKey: 'slot_icon_boots',   icon: '🥾', label: 'Stiefel',   starterId: 'bts_leather' },
  { key: 'trinket', spriteKey: 'slot_icon_trinket', icon: '💍', label: 'Schmuck',   starterId: null }
];

const POTION_SPRITES = {
  potion_heal: 'icon_potion_heal',
  potion_mana: 'icon_potion_mana',
  potion_shield: 'icon_potion_shield',
  potion_hourglass: 'icon_hourglass',
  potion_scroll: 'icon_scroll'
};

export function closeInventoryModal() {
  if (invAnimFrame) {
    cancelAnimationFrame(invAnimFrame);
    invAnimFrame = null;
  }
  const el = document.getElementById('v2-inventory-overlay');
  if (el) el.remove();
}

export function openInventoryModal({ getDungeonSnapshot = null, onClose = null, onGearChanged = null } = {}) {
  closeInventoryModal();
  activeOverviewWorld = Number(playerState.activeWorldId) || 1;

  const overlay = document.createElement('div');
  overlay.id = 'v2-inventory-overlay';
  overlay.className = 'fixed inset-0 z-[85] bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-2.5 sm:p-4 select-none';
  document.body.appendChild(overlay);

  const finishClose = () => {
    window.removeEventListener('keydown', onEsc);
    closeInventoryModal();
    onClose?.();
  };

  const onEsc = (e) => {
    if (e.code === 'Escape' || e.code === 'KeyI') {
      e.preventDefault();
      finishClose();
    }
  };
  window.addEventListener('keydown', onEsc);

  function renderContent({ preserveOuter = true, preserveItems = true } = {}) {
    const prevOuterScroll = preserveOuter ? (overlay.querySelector('#inv-modal-scroll')?.scrollTop || 0) : 0;
    const prevItemsScroll = preserveItems ? (overlay.querySelector('#inv-items-scroll')?.scrollTop || 0) : 0;
    const dgSnap = typeof getDungeonSnapshot === 'function' ? getDungeonSnapshot() : null;
    const eq = playerState.equippedGear || { weapon: 'wpn_training', armor: 'arm_novice', boots: 'bts_leather', trinket: null };
    const heroStats = { ...computeCombinedHeroStats(playerState) };
    const ownedPets = getOwnedPetsList();

    let activePetObj = null;
    if (playerState.preferredPet === 'auto') {
      const curW = playerState.activeWorldId || 1;
      activePetObj = ownedPets.find(p => p.id === 'pet_lumina')
        || ownedPets.find(p => p.worldId === curW)
        || ownedPets.find(p => !p.hiddenUntilOwned)
        || null;
    } else if (playerState.preferredPet !== 'none') {
      activePetObj = ownedPets.find(p => p.id === playerState.preferredPet) || null;
    }

    const pid = activePetObj?.id || null;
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
    const booksCount = getSacredBooksCount();

    const booksHtml = [1, 2, 3, 4].map(wId => {
      const b = SACRED_BOOKS[wId];
      const found = Boolean(playerState.sacredBooks?.[wId]);
      return `
        <div title="${b.name}: ${found ? b.lore : `Wird vom Dungeon-Boss in Welt ${wId} bewacht!`}"
          class="px-2 py-1.5 rounded-xl border text-center transition ${
            found
              ? 'bg-amber-500/15 border-amber-400/80 text-amber-200 shadow-[0_0_10px_rgba(251,191,36,0.2)]'
              : 'bg-slate-900/70 border-slate-800 text-slate-500 opacity-55 grayscale'
          }">
          <div class="h-6 flex items-center justify-center">
            ${found ? spriteImg(b.spriteKey || `book_icon_${wId}`, b.icon, 'w-6 h-6 object-contain') : '<span class="text-sm">🔒</span>'}
          </div>
          <div class="text-[9px] font-extrabold mt-0.5 truncate">${b.short}</div>
        </div>
      `;
    }).join('');

    let missionAndMapHtml = '';
    if (dgSnap && dgSnap.active) {
      const missionsListHtml = (dgSnap.missions || []).map(c => {
        if (c.ok) return `<div class="text-emerald-300 font-bold text-[11px] truncate">⭐ ${c.text}</div>`;
        if (c.failed) return `<div class="text-rose-400/90 line-through text-[11px] truncate">✕ ${c.text}</div>`;
        return `<div class="text-amber-200/90 text-[11px] truncate">☆ ${c.text}</div>`;
      }).join('');

      missionAndMapHtml = `
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
          <div class="bg-slate-950/85 border border-slate-700/90 rounded-2xl p-2.5">
            <div class="flex items-center justify-between text-[10px] font-extrabold uppercase tracking-wider text-amber-300 mb-1.5">
              <span>🗺️ Gebietskarte ${dgSnap.hasMap ? '(Aufgedeckt)' : '(Nebel)'}</span>
              <span class="text-slate-300">${dgSnap.exploredText || ''}</span>
            </div>
            <div class="bg-[#0f131f] border border-slate-800 rounded-xl p-1.5 flex justify-center">
              <canvas id="invMinimapCanvas" width="190" height="132" class="max-w-full h-auto"></canvas>
            </div>
            <div class="mt-1.5 flex flex-wrap justify-center gap-x-2.5 gap-y-0.5 text-[9px] text-slate-400">
              <span>🟩 Standort</span>
              <span>🔴 Gegner</span>
              <span>🟨 Truhe</span>
              <span>🟪 Haus/Karte</span>
            </div>
          </div>

          <div class="bg-slate-950/85 border border-slate-700/90 rounded-2xl p-2.5">
            <div class="text-[10px] font-extrabold uppercase tracking-wider text-amber-300 mb-1">
              🎯 5-Sterne-Aufgaben (${dgSnap.subName || 'Aktuelles Level'})
            </div>
            <div class="space-y-0.5">${missionsListHtml}</div>
          </div>
        </div>
      `;
    } else {
      const selW = WORLDS.find(w => w.id === activeOverviewWorld) || WORLDS[0];
      const wId = selW.id;
      const wData = playerState.worldsData?.[wId] || { stars: {}, medals: [] };
      const worldStars = getWorldStarsCount(wId);

      const trophies = getWorldTrophies(wId);
      const ownedMedals = new Set(wData.medals || []);
      if (wData.pet) ownedMedals.add(`t${wId}_pet`);
      const medalCount = trophies.filter(t => ownedMedals.has(t.id)).length;
      const allMedals = medalCount >= trophies.length;

      const worldSwitchHtml = WORLDS.map(w => {
        const isAct = w.id === wId;
        return `
          <button type="button" data-inv-world-tab="${w.id}"
            class="py-1 px-2 rounded-lg border text-[10px] font-extrabold transition ${
              isAct
                ? 'bg-amber-500/25 border-amber-400 text-amber-200 shadow'
                : 'bg-slate-900/80 border-slate-800 text-slate-400 hover:bg-slate-800 hover:text-slate-200'
            }">
            Level ${w.id}
          </button>
        `;
      }).join('');

      const sublevelsListHtml = (selW.sublevels || []).map(sub => {
        const sCount = wData.stars?.[sub.id] || 0;
        const isFull = sCount >= 5;
        return `
          <div class="flex items-center justify-between gap-2 py-1 px-2 rounded-lg bg-slate-900/75 border border-slate-800/90 text-[11px]">
            <span class="truncate ${sub.isBoss ? 'text-rose-200 font-bold' : 'text-slate-200'}">
              ${sub.isBoss ? '🏰 ' : '📍 '}${sub.name}
            </span>
            <span class="shrink-0 font-extrabold tabular-nums px-1.5 py-0.5 rounded ${
              isFull
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                : sCount > 0
                ? 'bg-amber-500/15 text-amber-300 border border-amber-400/30'
                : 'bg-slate-950 text-slate-500 border border-slate-800'
            }">
              ⭐ ${sCount}/5
            </span>
          </div>
        `;
      }).join('');

      missionAndMapHtml = `
        <div class="bg-slate-950/85 border border-slate-700/90 rounded-2xl p-3 text-xs text-slate-300 space-y-2.5">
          <div class="flex items-center justify-between gap-2">
            <span class="font-extrabold text-amber-300 text-[10px] uppercase tracking-wider">📖 Level-Themen & Fortschritt</span>
            <div class="grid grid-cols-4 gap-1">${worldSwitchHtml}</div>
          </div>

          <div class="bg-slate-900/90 border border-slate-800 rounded-xl p-2.5 space-y-1.5">
            <div class="font-extrabold text-xs text-white truncate">${selW.title}</div>
            <div class="text-[11px] text-sky-200/90 leading-snug">🎯 <b>Themen:</b> ${selW.theme}</div>
            <div class="flex flex-wrap items-center gap-1.5 pt-0.5 text-[10px] font-extrabold">
              <span class="px-2 py-0.5 rounded-full bg-slate-950 border border-amber-400/40 text-amber-300">
                ⭐ ${worldStars}/25 Sterne
              </span>
              <span class="px-2 py-0.5 rounded-full bg-slate-950 border ${
                allMedals ? 'border-amber-400 text-amber-200 bg-amber-500/15' : 'border-purple-400/50 text-purple-200'
              }">
                ${allMedals ? '🏆' : '🏅'} ${medalCount}/10 Medaillen
              </span>
            </div>
          </div>

          <div class="space-y-1">${sublevelsListHtml}</div>
        </div>
      `;
    }

    // 3. RECHTE SPALTE: 4 KATEGORIEN-TABS (Meister-Items zählen erst NACH Abholung!)
    const ownedSet = new Set([
      'wpn_training', 'arm_novice', 'bts_leather',
      ...(playerState.ownedGear || []),
      ...(playerState.unlockedItems || [])
    ]);

    const slotTabsHtml = SLOT_META.map(s => {
      const activeId = eq[s.key];
      const activeItem = activeId ? GEAR_CATALOG[activeId] : null;
      const isTab = activeSlotTab === s.key;
      const visibleSlotItems = Object.values(GEAR_CATALOG).filter(g => g.slot === s.key && (!g.hiddenUntilOwned || ownedSet.has(g.id)));
      const ownedInSlot = getOwnedGearBySlot(playerState.ownedGear, s.key, playerState.unlockedItems).length;
      const totalInSlot = visibleSlotItems.length;

      return `
        <button type="button" data-inv-tab="${s.key}"
          class="p-2 rounded-xl border-2 text-left transition flex flex-col justify-between min-w-0 overflow-hidden ${
            isTab
              ? 'bg-amber-500/20 border-amber-400 text-white shadow-[0_0_14px_rgba(251,191,36,0.25)]'
              : 'bg-slate-950/80 hover:bg-slate-900 border-slate-700 text-slate-300'
          }">
          <div class="flex items-center justify-between gap-1.5 min-w-0">
            <span class="text-[11px] xl:text-xs font-extrabold flex items-center gap-1.5 min-w-0">
              ${activeItem ? gearIconHtml(activeItem, 'w-4 h-4 shrink-0') : spriteImg(s.spriteKey, s.icon, 'w-4 h-4 shrink-0')}
              <span class="truncate">${s.label}</span>
            </span>
            <span class="text-[10px] font-mono text-slate-400 shrink-0 tabular-nums">${ownedInSlot}/${totalInSlot}</span>
          </div>
          <div class="text-[10px] truncate mt-1 ${activeItem ? 'text-emerald-300 font-bold' : 'text-slate-500'}">
            ${activeItem ? `✓ ${activeItem.name}` : '— Leer —'}
          </div>
        </button>
      `;
    }).join('');

    // WICHTIG: hiddenUntilOwned-Items werden vor Abholung KOMPLETT ausgeblendet (nicht existent)!
    const currentSlotMeta = SLOT_META.find(s => s.key === activeSlotTab) || SLOT_META[0];
    const allItemsInSlot = Object.values(GEAR_CATALOG).filter(
      g => g.slot === activeSlotTab && (!g.hiddenUntilOwned || ownedSet.has(g.id))
    );

    const itemsGridHtml = allItemsInSlot.map(item => {
      const isOwned = ownedSet.has(item.id);
      const isEquipped = eq[activeSlotTab] === item.id;
      const isStarter = item.id === currentSlotMeta.starterId;
      const rStyle = RARITY_STYLES[item.rarity] || RARITY_STYLES.common;
      const gemMeta = item.worldId > 0 ? getWorldGemMeta(item.worldId) : null;
      const sourceHint = item.source === 'shop'
        ? `🧺 Marktplatz-Shop (Welt ${item.worldId} • ${item.price} ${gemMeta?.name || ''})`
        : item.source === 'boss_drop'
        ? `🎁 Boss-Beutetruhe in Welt ${item.worldId}`
        : item.source === 'master_chest'
        ? '🏆 Meister-Truhe der Ursprungsbibliothek'
        : '🏰 Start-Ausrüstung';

      if (!isOwned) {
        return `
          <div class="p-2.5 rounded-xl border border-slate-800/90 bg-slate-950/55 opacity-65 flex items-center justify-between gap-2.5">
            <div class="flex items-center gap-2.5 min-w-0">
              <div class="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center shrink-0 relative">
                ${gearIconHtml(item, 'w-7 h-7 brightness-0 invert opacity-25')}
                <span class="absolute -bottom-1 -right-1 text-[10px]">🔒</span>
              </div>
              <div class="min-w-0">
                <div class="text-xs font-bold text-slate-400 truncate">??? • ${rStyle.badge}</div>
                <div class="text-[10px] text-slate-500 truncate">${sourceHint}</div>
              </div>
            </div>
          </div>
        `;
      }

      const canUnequipThis = isEquipped && !isStarter;

      return `
        <button type="button" data-equip-gear="${item.id}" data-can-unequip="${canUnequipThis ? '1' : '0'}"
          class="w-full text-left p-2.5 rounded-xl border-2 transition flex items-center justify-between gap-2.5 ${
            isEquipped
              ? 'bg-emerald-950/55 border-amber-400 ring-1 ring-amber-300 shadow cursor-pointer'
              : `${rStyle.bg} ${rStyle.border} hover:brightness-110 cursor-pointer`
          }">
          <div class="flex items-center gap-2.5 min-w-0">
            <div class="w-10 h-10 rounded-xl bg-slate-950/95 border border-white/10 flex items-center justify-center shrink-0">
              ${gearIconHtml(item, 'w-7 h-7')}
            </div>
            <div class="min-w-0">
              <div class="flex items-center gap-1.5">
                <span class="text-xs font-extrabold text-white truncate">${item.name}</span>
                <span class="text-[9px] uppercase font-extrabold px-1.5 py-0.2 rounded bg-black/40 ${rStyle.text} shrink-0">${item.source === 'master_chest' ? '🏆 Meister' : rStyle.badge}</span>
              </div>
              <div class="text-[11px] text-emerald-300/95 leading-snug">${item.desc}</div>
            </div>
          </div>
          <span class="shrink-0 px-2.5 py-1 rounded-lg text-[10px] font-extrabold ${
            isEquipped ? 'bg-amber-400 text-slate-950' : 'bg-slate-800 text-slate-200 border border-slate-600'
          }">
            ${canUnequipThis ? '✓ Aktiv (Ablegen)' : isEquipped ? '✓ Basis' : 'Anlegen'}
          </span>
        </button>
      `;
    }).join('');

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

    const allCurrenciesHtml = [1, 2, 3, 4].map(wId => {
      const gm = getWorldGemMeta(wId);
      return `
        <div title="Welt ${wId}: ${gm.name}" class="px-2.5 py-1 rounded-xl bg-slate-950 border ${gm.borderClass} flex items-center gap-1.5 text-xs font-extrabold ${gm.textClass}">
          ${spriteImg(gm.key, gm.emoji, 'w-3.5 h-3.5')}
          <span class="tabular-nums">${getWorldGems(wId)}</span>
        </div>
      `;
    }).join('') + `
      <div title="Akademie-Diamanten" class="px-2.5 py-1 rounded-xl bg-slate-950 border border-cyan-400/50 flex items-center gap-1.5 text-xs font-extrabold text-cyan-300">
        ${spriteImg('icon_diamond', '💎', 'w-3.5 h-3.5')}
        <span class="tabular-nums">${getDiamonds()}</span>
      </div>
    `;

    const isSoundOn = SoundFX.enabled !== false;
    const isMusicOn = typeof MusicEngine?.isEnabled === 'function'
      ? MusicEngine.isEnabled()
      : (MusicEngine?.enabled !== undefined ? Boolean(MusicEngine.enabled) : !MusicEngine?.muted);

    overlay.innerHTML = `
      <div id="inv-modal-scroll" class="w-full max-w-4xl max-h-[92dvh] overflow-y-auto retro-box bg-slate-900/98 p-3.5 sm:p-5 space-y-3.5 shadow-2xl">
        <div class="space-y-2.5 border-b border-slate-700/90 pb-2.5">
          <div class="flex items-center justify-between gap-2">
            <div class="flex items-center gap-2.5 min-w-0">
              <span class="text-xl shrink-0">🎒</span>
              <div class="min-w-0">
                <h2 class="font-pixel text-xs sm:text-sm text-amber-300 truncate">QUESTENS INVENTAR</h2>
                <p class="text-[11px] text-slate-400 truncate">${getRankAndTitle()} • Kleidung, Aura & Pets in der Garderobe</p>
              </div>
            </div>
            <div class="flex flex-wrap items-center justify-end gap-1.5 shrink-0">
              ${isTeacherMode ? `
                <button id="btn-inv-teacher-tools" type="button" class="px-2.5 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold shadow">
                  🛠️ Tools
                </button>
                <button id="btn-inv-cockpit" type="button" class="px-2.5 py-1.5 rounded-xl bg-emerald-700 hover:bg-emerald-600 border border-emerald-400/50 text-white text-xs font-extrabold">
                  ↩️ Cockpit
                </button>
              ` : ''}
              <button id="btn-inv-music-toggle" type="button" title="Hintergrundmusik an/aus" class="px-2.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-600 text-xs font-extrabold text-indigo-200">
                ${isMusicOn ? '🎵 Musik' : '🔇 Musik'}
              </button>
              <button id="btn-inv-sound-toggle" type="button" title="Soundeffekte an/aus" class="px-2.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-600 text-xs font-extrabold text-white">
                ${isSoundOn ? '🔊 SFX' : '🔇 SFX'}
              </button>
              <button id="btn-inv-open-settings" type="button" title="Konto & Einstellungen"
                class="px-2.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-600 text-slate-200 font-extrabold text-xs transition">
                ⚙️
              </button>
              <button id="btn-close-v2-inv" type="button" class="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-600 text-xs font-extrabold text-white">
                ✕
              </button>
            </div>
          </div>
          <div class="flex flex-wrap items-center gap-1.5">${allCurrenciesHtml}</div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-3.5 items-start">
          <div class="lg:col-span-5 space-y-2.5">
            <div class="bg-slate-950/85 border border-slate-700/90 rounded-2xl p-3 flex items-center gap-3">
              <div class="w-24 h-24 rounded-xl bg-gradient-to-b from-indigo-950 to-slate-900 border border-indigo-500/40 flex items-center justify-center shrink-0">
                <canvas id="invHeroPreviewCanvas" width="96" height="96" class="w-24 h-24"></canvas>
              </div>
              <div class="min-w-0 flex-1 space-y-1">
                <div class="font-extrabold text-sm text-white truncate">${playerState.username || 'Questen'}</div>
                <div class="flex flex-wrap gap-1">
                  ${activeBonusBadges.length
                    ? activeBonusBadges.map(b => `<span class="text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-950/80 border border-emerald-500/40 text-emerald-300">${b}</span>`).join('')
                    : `<span class="text-[10px] text-slate-400">Basis-Werte aktiv</span>`}
                </div>
                <div class="pt-1 flex flex-wrap gap-1" title="Aktuelle Trank-Tragekapazität im Gürtel">
                  ${potionCapsHtml}
                </div>
              </div>
            </div>

            <div class="bg-slate-950/85 border border-amber-500/35 rounded-2xl p-2.5">
              <div class="flex items-center justify-between text-[10px] font-extrabold uppercase tracking-wider text-amber-300 mb-1.5">
                <span>📚 Heilige Bücher der Naturgesetze</span>
                <span>${booksCount} / 4 geborgen</span>
              </div>
              <div class="grid grid-cols-4 gap-1.5">${booksHtml}</div>
            </div>

            ${missionAndMapHtml}
          </div>

          <div class="lg:col-span-7 bg-slate-950/75 border border-slate-700/90 rounded-2xl p-3 space-y-3">
            <div class="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4 gap-2">
              ${slotTabsHtml}
            </div>

            <div class="flex items-center justify-between text-[11px] text-slate-400 px-0.5">
              <span>Wähle <b class="text-amber-300">genau 1 Gegenstand</b> (oder tippe ein aktives Item zum Ablegen an):</span>
              ${activeSlotTab === 'trinket' && eq.trinket
                ? `<button id="btn-unequip-trinket" type="button" class="text-xs text-rose-300 hover:text-rose-200 underline">Schmuck ablegen</button>`
                : ''}
            </div>

            <div id="inv-items-scroll" class="space-y-2 max-h-[340px] overflow-y-auto pr-1">
              ${itemsGridHtml}
            </div>
          </div>
        </div>
      </div>
    `;

    overlay.querySelector('#btn-inv-open-settings')?.addEventListener('click', (e) => {
      e.stopPropagation();
      window.dispatchEvent(new CustomEvent('qa:open-settings'));
    });
    overlay.querySelector('#btn-close-v2-inv').onclick = finishClose;
    overlay.querySelector('#btn-inv-sound-toggle').onclick = (e) => {
      const nowOn = SoundFX.toggle();
      e.currentTarget.textContent = nowOn ? '🔊 SFX' : '🔇 SFX';
    };

    overlay.querySelector('#btn-inv-music-toggle').onclick = (e) => {
      const legacyMusicBtn = Array.from(document.querySelectorAll('button'))
        .find(b => b.id !== 'btn-inv-music-toggle' && /musik/i.test(b.textContent || ''));
      let nowMusicOn = true;
      if (typeof MusicEngine?.toggle === 'function') {
        nowMusicOn = MusicEngine.toggle();
      } else if (legacyMusicBtn) {
        legacyMusicBtn.click();
        nowMusicOn = !/aus|stumm|🔇/i.test(legacyMusicBtn.textContent || '');
      } else if (typeof MusicEngine?.setMuted === 'function') {
        MusicEngine.muted = !MusicEngine.muted;
        MusicEngine.setMuted(MusicEngine.muted);
        nowMusicOn = !MusicEngine.muted;
      }
      e.currentTarget.textContent = nowMusicOn ? '🎵 Musik' : '🔇 Musik';
    };

    const invToolsBtn = overlay.querySelector('#btn-inv-teacher-tools');
    if (invToolsBtn) {
      invToolsBtn.onclick = () => {
        finishClose();
        document.getElementById('btn-teacher-tools')?.click();
      };
    }

    const invCockpitBtn = overlay.querySelector('#btn-inv-cockpit');
    if (invCockpitBtn) {
      invCockpitBtn.onclick = () => {
        finishClose();
        document.getElementById('btn-back-to-cockpit')?.click();
      };
    }
    overlay.onclick = (e) => { if (e.target === overlay) finishClose(); };

    overlay.querySelectorAll('[data-inv-tab]').forEach(btn => {
      btn.onclick = () => {
        const nextTab = btn.dataset.invTab;
        const tabChanged = activeSlotTab !== nextTab;
        activeSlotTab = nextTab;
        renderContent({ preserveOuter: true, preserveItems: !tabChanged });
      };
    });

    overlay.querySelectorAll('[data-inv-world-tab]').forEach(btn => {
      btn.onclick = () => {
        activeOverviewWorld = Number(btn.dataset.invWorldTab) || 1;
        renderContent();
      };
    });

    const unequipBtn = overlay.querySelector('#btn-unequip-trinket');
    if (unequipBtn) {
      unequipBtn.onclick = () => {
        unequipTrinket();
        onGearChanged?.();
        renderContent();
      };
    }

    overlay.querySelectorAll('[data-equip-gear]').forEach(btn => {
      btn.onclick = () => {
        const gid = btn.dataset.equipGear;
        if (btn.dataset.canUnequip === '1') {
          unequipGearSlot(activeSlotTab);
          onGearChanged?.();
          renderContent();
          return;
        }
        if (equipGearItem(gid)) {
          onGearChanged?.();
          renderContent();
        }
      };
    });

    const mmCanvas = document.getElementById('invMinimapCanvas');
    if (mmCanvas && dgSnap?.drawMinimapTo) {
      dgSnap.drawMinimapTo(mmCanvas);
    }

    const newOuterEl = overlay.querySelector('#inv-modal-scroll');
    if (newOuterEl && prevOuterScroll > 0) newOuterEl.scrollTop = prevOuterScroll;

    const newItemsEl = overlay.querySelector('#inv-items-scroll');
    if (newItemsEl && prevItemsScroll > 0) newItemsEl.scrollTop = prevItemsScroll;
  }

  renderContent();

  const animateHero = () => {
    const c = document.getElementById('invHeroPreviewCanvas');
    if (!c) { invAnimFrame = null; return; }
    invTick++;
    const ctx = c.getContext('2d');
    ctx.clearRect(0, 0, c.width, c.height);
    ctx.imageSmoothingEnabled = false;

    const cx = 48, cy = 68;
    ctx.fillStyle = 'rgba(0,0,0,0.35)';
    ctx.beginPath();
    ctx.ellipse(cx, cy + 10, 16, 5, 0, 0, Math.PI * 2);
    ctx.fill();

    drawHeroFootAura(ctx, cx, cy + 10, playerState.equippedAura, invTick, 18, 6.5);

    const pose = activeSlotTab === 'weapon' ? 'attack' : 'idle';
    const animSpeed = pose === 'attack' ? 0.16 : 0.11;
    drawPaperDollHero(ctx, {
      outfitId: playerState.equippedOutfit || 'mage',
      pose,
      animPos: invTick * animSpeed,
      dx: cx - 34,
      dy: cy - 56,
      w: 68,
      h: 68,
      equippedGear: playerState.equippedGear,
      isAttacking: pose === 'attack',
      tick: invTick
    });

    invAnimFrame = requestAnimationFrame(animateHero);
  };
  animateHero();
}