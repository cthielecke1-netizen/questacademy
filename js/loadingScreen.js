// js/loadingScreen.js
// Zentraler Retro-Ladebildschirm:
// 1. Echter 0%-100% Fortschrittsbalken beim ersten Spielstart
// 2. Verzögerter Übergangs-Ladescreen (blitzt nicht auf, wenn Assets schon im Cache sind!)

const LOADING_TIPS = [
  '💡 Tipp: Im Haus der Kartographin findest du die Gebietskarte für alle Räume!',
  '🐾 Tipp: Jedes Haustier verleiht dir im Level einen eigenen starken Bonus!',
  '🔮 Tipp: Der Mana-Tipp streicht im Quiz sofort zwei falsche Antworten weg (50:50)!',
  '📅 Tipp: Löse an 5 von 7 Tagen die Tägliche Truhe für exklusive Meister-Haustiere!',
  '🛡️ Tipp: Rüstungen & Stiefel von Schmied Gorin siehst du sofort live an Questen!',
  '🏆 Tipp: Alle 10 Medaillen einer Welt verdoppeln dauerhaft deine Edelstein-Beute!'
];

let activeTasks = 0;
let delayTimer = null;
let animInterval = null;
let shownAtMs = 0;

function ensureOverlayDOM() {
  let el = document.getElementById('qa-loading-overlay');
  if (el) return el;

  el = document.createElement('div');
  el.id = 'qa-loading-overlay';
  el.className = 'fixed inset-0 z-[200] bg-[#0b0e17]/95 backdrop-blur-md flex items-center justify-center p-4 select-none transition-opacity duration-300';
  el.innerHTML = `
    <div class="retro-box w-full max-w-md p-6 bg-[#161a28] border-[#c89b4f] text-center space-y-4 shadow-2xl">
      <div class="flex items-center justify-center gap-3">
        <span id="qa-load-icon" class="text-4xl inline-block transition-transform duration-300">🏰</span>
      </div>
      <div class="space-y-1">
        <div id="qa-load-title" class="font-pixel text-xs sm:text-sm text-amber-300 tracking-wider">
          QUESTAKADEMIE LÄDT …
        </div>
        <div id="qa-load-subtitle" class="text-xs text-slate-300 font-semibold">
          Schriften & Pixel-Welten werden vorbereitet …
        </div>
      </div>

      <div class="space-y-1.5">
        <div class="w-full h-4 bg-slate-950 rounded-full border-2 border-amber-500/50 overflow-hidden p-0.5">
          <div id="qa-load-bar" class="h-full rounded-full bg-gradient-to-r from-amber-500 via-yellow-300 to-emerald-400 transition-all duration-200" style="width: 8%"></div>
        </div>
        <div class="flex items-center justify-between text-[11px] font-mono text-amber-200/90 px-0.5">
          <span id="qa-load-detail">Assets werden geladen</span>
          <span id="qa-load-pct" class="font-extrabold">0%</span>
        </div>
      </div>

      <div id="qa-load-tip" class="text-[11px] text-slate-300 bg-slate-950/80 border border-slate-800 rounded-xl p-2.5 leading-snug">
        ${LOADING_TIPS[0]}
      </div>
    </div>
  `;
  document.body.appendChild(el);
  return el;
}

function startIconPulse() {
  if (animInterval) return;
  let step = 0;
  const icons = ['🏰', '⚔️', '📚', '🔮', '🛡️'];
  animInterval = setInterval(() => {
    step++;
    const ic = document.getElementById('qa-load-icon');
    if (ic) {
      ic.textContent = icons[step % icons.length];
      ic.style.transform = step % 2 === 0 ? 'translateY(-3px) scale(1.06)' : 'translateY(0) scale(1)';
    }
  }, 420);
}

function stopIconPulse() {
  if (animInterval) {
    clearInterval(animInterval);
    animInterval = null;
  }
}

export function showLoadingScreen({
  title = 'QUESTAKADEMIE LÄDT …',
  subtitle = 'Pixel-Welten werden vorbereitet …',
  icon = '🏰',
  percent = null,
  detail = 'Bitte kurz warten …'
} = {}) {
  const el = ensureOverlayDOM();
  el.classList.remove('hidden', 'pointer-events-none');
  el.style.opacity = '1';
  if (!shownAtMs) shownAtMs = performance.now();

  const titleEl = document.getElementById('qa-load-title');
  const subEl = document.getElementById('qa-load-subtitle');
  const iconEl = document.getElementById('qa-load-icon');
  const tipEl = document.getElementById('qa-load-tip');

  if (titleEl) titleEl.textContent = title;
  if (subEl) subEl.textContent = subtitle;
  if (iconEl && icon) iconEl.textContent = icon;
  if (tipEl && !el.dataset.tipSet) {
    tipEl.textContent = LOADING_TIPS[Math.floor(Math.random() * LOADING_TIPS.length)];
    el.dataset.tipSet = '1';
  }

  updateLoadingProgress({ percent, detail, subtitle });
  startIconPulse();
}

export function updateLoadingProgress({ percent = null, detail = null, subtitle = null } = {}) {
  const barEl = document.getElementById('qa-load-bar');
  const pctEl = document.getElementById('qa-load-pct');
  const detEl = document.getElementById('qa-load-detail');
  const subEl = document.getElementById('qa-load-subtitle');

  if (subtitle && subEl) subEl.textContent = subtitle;
  if (detail && detEl) detEl.textContent = detail;

  if (typeof percent === 'number') {
    const clamped = Math.max(4, Math.min(100, Math.round(percent)));
    if (barEl) {
      barEl.classList.remove('animate-pulse');
      barEl.style.width = `${clamped}%`;
    }
    if (pctEl) pctEl.textContent = `${Math.round(Math.max(0, Math.min(100, percent)))}%`;
  } else {
    // Unbestimmter Modus bei schnellen Szenen-Übergängen
    if (barEl) {
      barEl.style.width = '78%';
      barEl.classList.add('animate-pulse');
    }
    if (pctEl) pctEl.textContent = '…';
  }
}

export function hideLoadingScreen(forceImmediate = false) {
  if (delayTimer) {
    clearTimeout(delayTimer);
    delayTimer = null;
  }
  const el = document.getElementById('qa-loading-overlay');
  if (!el || el.classList.contains('hidden')) {
    stopIconPulse();
    shownAtMs = 0;
    return;
  }

  // Mindestens 260ms stehen lassen, falls er sichtbar wurde, damit nichts hektisch flackert
  const elapsed = shownAtMs ? (performance.now() - shownAtMs) : 999;
  const waitMs = forceImmediate ? 0 : Math.max(0, 260 - elapsed);

  setTimeout(() => {
    if (activeTasks > 0 && !forceImmediate) return;
    el.style.opacity = '0';
    el.classList.add('pointer-events-none');
    delete el.dataset.tipSet;
    stopIconPulse();
    shownAtMs = 0;
    setTimeout(() => {
      if (activeTasks === 0) el.classList.add('hidden');
    }, 260);
  }, waitMs);
}

/**
 * Wickelt beliebige asynchrone Asset-Loads ein.
 * @param {(updateFn: Function) => Promise<any>} taskFn
 * @param {{ title?: string, subtitle?: string, icon?: string, delayMs?: number, initialPercent?: number|null }} opts
 */
export async function withLoadingScreen(taskFn, {
  title = 'REISE LÄDT …',
  subtitle = 'Gebiet wird vorbereitet …',
  icon = '🗺️',
  delayMs = 140,
  initialPercent = null
} = {}) {
  activeTasks++;
  let becameVisible = false;

  const showNow = () => {
    becameVisible = true;
    showLoadingScreen({ title, subtitle, icon, percent: initialPercent });
  };

  if (delayMs <= 0) {
    showNow();
  } else {
    const el = document.getElementById('qa-loading-overlay');
    if (el && !el.classList.contains('hidden')) {
      showNow();
    } else {
      delayTimer = setTimeout(() => {
        if (activeTasks > 0) showNow();
      }, delayMs);
    }
  }

  try {
    const res = await taskFn((progOpts) => {
      if (!becameVisible && delayMs <= 0) showNow();
      if (becameVisible) updateLoadingProgress(progOpts);
    });
    if (becameVisible) {
      updateLoadingProgress({ percent: 100, detail: 'Bereit!' });
    }
    return res;
  } finally {
    activeTasks = Math.max(0, activeTasks - 1);
    if (activeTasks === 0) {
      hideLoadingScreen(false);
    }
  }
}