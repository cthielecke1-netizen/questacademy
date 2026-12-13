// js/chestAnim.js
// Zentrale Truhen-Öffnungs-Animation (Deckel klappt auf + Sound + Lichtstrahl + Item schwebt heraus!)
import { RawImages } from './sprites.js';

let styleInjected = false;

function ensureChestStyles() {
  if (styleInjected) return;
  styleInjected = true;
  const style = document.createElement('style');
  style.textContent = `
    @keyframes chestShake {
      0%, 100% { transform: translateX(0) rotate(0deg) scale(1); }
      15% { transform: translateX(-6px) rotate(-4deg) scale(1.03); }
      30% { transform: translateX(6px) rotate(4deg) scale(1.03); }
      45% { transform: translateX(-6px) rotate(-3deg) scale(1.05); }
      60% { transform: translateX(6px) rotate(3deg) scale(1.06); }
      75% { transform: translateX(-3px) rotate(-2deg) scale(1.08); }
      90% { transform: translateX(3px) rotate(2deg) scale(1.1); }
    }
    @keyframes lidPopOpen {
      0%   { transform: translateY(0) scaleY(1); filter: brightness(1); }
      40%  { transform: translateY(-26px) scaleY(0.82); filter: brightness(1.35); }
      100% { transform: translateY(-34px) scaleY(0.68); filter: brightness(0.95); }
    }
    @keyframes itemRiseOut {
      0%   { opacity: 0; transform: translateY(28px) scale(0.25); }
      45%  { opacity: 1; transform: translateY(-48px) scale(1.22); }
      70%  { opacity: 1; transform: translateY(-40px) scale(1.05); }
      100% { opacity: 1; transform: translateY(-44px) scale(1.1); }
    }
    @keyframes glowPulse {
      0%, 100% { transform: scale(1) rotate(0deg); opacity: 0.75; }
      50%      { transform: scale(1.16) rotate(12deg); opacity: 1; }
    }
    .chest-anim-shake { animation: chestShake 0.65s ease-in-out forwards; }
    .chest-lid-open   { animation: lidPopOpen 0.42s cubic-bezier(0.2, 0.9, 0.3, 1.2) forwards; }
    .chest-item-rise  { animation: itemRiseOut 0.65s cubic-bezier(0.18, 0.89, 0.32, 1.28) forwards; }
    .chest-rays       { animation: glowPulse 2.2s ease-in-out infinite; }
  `;
  document.head.appendChild(style);
}

// Eigener kleiner WebAudio-Sound für Schloss-Rütteln -> Aufspringen -> Schatz-Fanfare!
function playChestSequenceSound(soundFX, isJackpot = false) {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    if (!window.__chestAudioCtx) window.__chestAudioCtx = new AudioCtx();
    const ctx = window.__chestAudioCtx;
    if (ctx.state === 'suspended') ctx.resume();

    const playNote = (freq, dur, delay, type = 'square', vol = 0.08) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, ctx.currentTime + delay);
      g.gain.setValueAtTime(vol, ctx.currentTime + delay);
      g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + delay + dur);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(ctx.currentTime + delay);
      osc.stop(ctx.currentTime + delay + dur);
    };

    // 1. Rütteln am Schloss (0.0s - 0.55s)
    [140, 165, 150, 190, 230].forEach((f, i) => playNote(f, 0.07, i * 0.11, 'triangle', 0.07));

    // 2. Schloss springt auf ("Klick-Plopp" bei 0.65s)
    playNote(320, 0.08, 0.64, 'sawtooth', 0.09);
    playNote(640, 0.10, 0.70, 'square', 0.09);

    // 3. Strahlende Schatz-Fanfare beim Aufsteigen des Items (ab 0.78s)
    const notes = isJackpot
      ? [523, 659, 784, 1046, 1318, 1568]
      : [523, 587, 659, 784, 1046];
    notes.forEach((f, i) => {
      const isLast = i === notes.length - 1;
      playNote(f, isLast ? 0.38 : 0.11, 0.78 + i * 0.085, 'square', 0.085);
    });
  } catch (_) {
    if (soundFX?.chest) soundFX.chest();
  }
}

// Schneidet die echte Truhe (1.png, 2.png oder 3.png) sauber in Deckel (oben) und Unterteil (unten)!
function buildSplitChestDataUrls(tier = 'iron') {
  const img = tier === 'gold' ? RawImages.chest3 : (tier === 'wood' ? RawImages.chest1 : RawImages.chest2);
  if (!img) return null;

  // In 1.png / 2.png / 3.png (256x256) beginnt die Truhe bei y=82, die Deckel-Fuge liegt exakt bei y=144!
  const lidCanvas = document.createElement('canvas');
  lidCanvas.width = 256; lidCanvas.height = 70;
  const lctx = lidCanvas.getContext('2d');
  lctx.imageSmoothingEnabled = false;
  lctx.drawImage(img, 0, 78, 256, 70, 0, 0, 256, 70);

  const baseCanvas = document.createElement('canvas');
  baseCanvas.width = 256; baseCanvas.height = 112;
  const bctx = baseCanvas.getContext('2d');
  bctx.imageSmoothingEnabled = false;
  bctx.drawImage(img, 0, 144, 256, 112, 0, 0, 256, 112);

  return {
    lidUrl: lidCanvas.toDataURL(),
    baseUrl: baseCanvas.toDataURL()
  };
}

/**
 * Spielt die Truhen-Öffnungs-Animation als Vollbild-Szene ab und löst am Ende `onComplete()` aus!
 * @param {Object} opts
 * @param {'wood'|'iron'|'gold'} opts.tier - Welche Truhe geöffnet wird
 * @param {string} opts.itemHtml - HTML des gewonnenen Items (z.B. spriteImg(...))
 * @param {string} opts.title - Name des gezogenen Gegenstands
 * @param {string} opts.subtitle - Kurzer Effekt-/Beschreibungstext
 * @param {string} [opts.badge] - Optionales Label oben (z.B. "NEUES ARTEFAKT!" oder "JACKPOT!")
 * @param {boolean} [opts.isJackpot] - Spielt längere Fanfare & stärkeres Goldleuchten
 * @param {Object} [opts.soundFX] - Optional SoundFX aus dungeon.js
 * @param {Function} [opts.onComplete] - Callback beim Klick auf "Einstecken / Weiter"
 */
export function playChestOpeningAnimation({
  tier = 'iron',
  itemHtml = '<span>🎁</span>',
  title = 'Schatz gefunden!',
  subtitle = '',
  badge = 'TRUHE GEÖFFNET!',
  isJackpot = false,
  soundFX = null,
  onComplete = () => {}
}) {
  ensureChestStyles();
  const split = buildSplitChestDataUrls(tier);

  const overlay = document.createElement('div');
  overlay.className = 'fixed inset-0 z-[80] bg-slate-950/90 backdrop-blur-sm flex items-center justify-center p-4 select-none';

  const glowColor = tier === 'gold' || isJackpot
    ? 'from-amber-400/45 via-yellow-500/20 to-transparent'
    : 'from-cyan-400/35 via-indigo-500/15 to-transparent';

  overlay.innerHTML = `
    <div class="w-full max-w-sm bg-slate-900/95 border-2 ${tier === 'gold' ? 'border-amber-400' : 'border-indigo-400/70'} rounded-3xl p-6 text-center shadow-2xl relative overflow-hidden">
      <div id="ca-badge" class="text-[11px] font-extrabold uppercase tracking-widest ${tier === 'gold' ? 'text-amber-300' : 'text-cyan-300'} mb-2 opacity-80">
        🔒 Schloss wird geknackt...
      </div>

      <!-- Bühne für Truhe, Lichtkegel & aufsteigendes Item -->
      <div class="relative w-52 h-52 mx-auto flex items-end justify-center pb-4">
        <!-- Lichtschein aus dem Inneren (erst unsichtbar, blitzt beim Öffnen auf!) -->
        <div id="ca-glow" class="hidden chest-rays absolute inset-2 rounded-full bg-radial bg-gradient-to-t ${glowColor} blur-md pointer-events-none"></div>

        <!-- Aufsteigendes Item aus der Truhe -->
        <div id="ca-item-slot" class="hidden absolute z-30 left-1/2 -translate-x-1/2 bottom-20 pointer-events-none">
          <div class="bg-slate-950/85 border-2 ${tier === 'gold' ? 'border-amber-300 shadow-amber-400/40' : 'border-cyan-300 shadow-cyan-400/30'} shadow-xl rounded-2xl p-3 flex items-center justify-center">
            ${itemHtml}
          </div>
        </div>

        <!-- Zweiteilige Truhe (Deckel + dunkler Innenraum + Unterteil) -->
        <div id="ca-chest-wrap" class="chest-anim-shake relative w-36 flex flex-col items-center">
          ${split ? `
            <img id="ca-lid" src="${split.lidUrl}" class="w-36 block relative z-20 transition-transform" style="image-rendering:pixelated;" alt="" />
            <div id="ca-interior" class="hidden w-32 h-5 -mt-2 mb-0.5 bg-gradient-to-t from-amber-300 via-yellow-200 to-white rounded-sm shadow-[0_0_24px_#fde047] z-10"></div>
            <img id="ca-base" src="${split.baseUrl}" class="w-36 block -mt-1 relative z-20" style="image-rendering:pixelated;" alt="" />
          ` : `<div class="text-7xl">🧰</div>`}
        </div>
      </div>

      <!-- Text & Weiter-Button (erscheinen nach dem Aufspringen!) -->
      <div id="ca-info" class="opacity-0 transition-opacity duration-300 space-y-1.5 mt-1">
        <div class="font-extrabold text-lg text-white">${title}</div>
        <div class="text-xs text-slate-300 leading-relaxed">${subtitle}</div>
      </div>

      <button id="ca-btn-done" class="hidden mt-5 w-full py-2.5 rounded-xl font-extrabold text-sm shadow-lg transition ${
        tier === 'gold' ? 'bg-amber-500 hover:bg-amber-400 text-slate-950' : 'bg-indigo-600 hover:bg-indigo-500 text-white'
      }">
        ✨ Einstecken & Weiter
      </button>
    </div>
  `;

  document.body.appendChild(overlay);
  playChestSequenceSound(soundFX, isJackpot || tier === 'gold');

  // Nach 660 ms (Ende des Rüttelns): Deckel springt auf & Item schwebt heraus!
  setTimeout(() => {
    const lid = overlay.querySelector('#ca-lid');
    const interior = overlay.querySelector('#ca-interior');
    const glow = overlay.querySelector('#ca-glow');
    const itemSlot = overlay.querySelector('#ca-item-slot');
    const badgeEl = overlay.querySelector('#ca-badge');
    const infoEl = overlay.querySelector('#ca-info');
    const btnDone = overlay.querySelector('#ca-btn-done');

    if (lid) lid.classList.add('chest-lid-open');
    if (interior) interior.classList.remove('hidden');
    if (glow) glow.classList.remove('hidden');
    if (itemSlot) {
      itemSlot.classList.remove('hidden');
      itemSlot.classList.add('chest-item-rise');
    }
    if (badgeEl) badgeEl.textContent = `✨ ${badge}`;
    if (infoEl) infoEl.classList.remove('opacity-0');
    if (btnDone) btnDone.classList.remove('hidden');
  }, 660);

  const finish = () => {
    if (!overlay.parentNode) return;
    overlay.remove();
    onComplete();
  };

  overlay.querySelector('#ca-btn-done').onclick = finish;
}