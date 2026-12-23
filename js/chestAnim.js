// js/chestAnim.js
// Dekodiert die 3D-Truhen-GIFs (Holz, Eisen, Gold + Kristallblaue Akademie-Truhe) einzelbildgenau:
// - Frame 0 = geschlossene Truhe auf der Karte / im Menü
// - Frame 0..Ende = einmalige Öffnungs-Animation im Belohnungs-Overlay (bleibt offen stehen!)
// - Letzter Frame = dauerhaft offene Truhe auf dem Spielfeld

import { CutSprites } from './sprites.js';

const CHEST_GIF_SOURCES = {
  wood: ['./assets/3_3D.gif', './assets/chest_wood.gif'],
  iron: ['./assets/3D_1.gif', './assets/chest_iron.gif'],
  gold: ['./assets/3D_2.gif', './assets/chest_gold.gif']
};

const decodedChests = {
  wood: null,
  iron: null,
  gold: null,
  academy: null,
  world_1: null,
  world_2: null,
  world_3: null,
  world_4: null,
  questlord: null,
  paradox: null
};

let loadPromise = null;

const CHEST_COLOR_RAMPS = {
  academy:   [[7, 22, 46],   [3, 88, 145],   [34, 211, 238],  [240, 253, 255]], // Kristall-Cyan
  world_1:   [[6, 36, 22],   [16, 122, 72],  [52, 211, 153],  [236, 253, 245]], // Welt 1: Smaragdgrün
  world_2:   [[45, 10, 18],  [159, 18, 57],  [251, 113, 133], [255, 241, 242]], // Welt 2: Rubinrot
  world_3:   [[12, 24, 68],  [29, 78, 216],  [56, 189, 248],  [240, 249, 255]], // Welt 3: Saphirblau
  world_4:   [[46, 24, 6],   [180, 83, 9],   [250, 204, 21],  [254, 252, 232]], // Welt 4: Topasgold
  questlord: [[24, 9, 48],   [107, 33, 168], [192, 132, 252], [250, 245, 255]], // Endboss 1: Schatten-Violett
  paradox:   [[43, 9, 9],    [185, 28, 28],  [249, 115, 22],  [254, 240, 138]]  // Endboss 2: Ur-Flamme
};

export function buildTintedChestCanvas(srcCanvas, stops) {
  if (!srcCanvas || !stops) return srcCanvas;
  const w = srcCanvas.width, h = srcCanvas.height;
  const out = document.createElement('canvas');
  out.width = w;
  out.height = h;
  const ctx = out.getContext('2d');
  ctx.drawImage(srcCanvas, 0, 0);

  const imgData = ctx.getImageData(0, 0, w, h);
  const d = imgData.data;

  for (let i = 0; i < d.length; i += 4) {
    if (d[i + 3] < 10) continue;
    const r = d[i], g = d[i + 1], b = d[i + 2];
    let lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    const goldness = Math.max(0, ((r + g) * 0.5 - b) / 255);
    lum = Math.min(1, lum * 0.94 + goldness * 0.18);

    let s0, s1, t;
    if (lum < 0.36) {
      s0 = stops[0]; s1 = stops[1]; t = lum / 0.36;
    } else if (lum < 0.70) {
      s0 = stops[1]; s1 = stops[2]; t = (lum - 0.36) / 0.34;
    } else {
      s0 = stops[2]; s1 = stops[3]; t = (lum - 0.70) / 0.30;
    }

    d[i]     = Math.round(s0[0] + (s1[0] - s0[0]) * t);
    d[i + 1] = Math.round(s0[1] + (s1[1] - s0[1]) * t);
    d[i + 2] = Math.round(s0[2] + (s1[2] - s0[2]) * t);
  }

  ctx.putImageData(imgData, 0, 0);
  return out;
}

/* --- 4-Stufen-Kristallblau-Shader für die Große Akademie-Truhe --- */
export function buildCrystalChestCanvas(srcCanvas) {
  return buildTintedChestCanvas(srcCanvas, CHEST_COLOR_RAMPS.academy);
}

/* --- Kompletter, abhängigkeitsfreier GIF89a-Einzelbild-Decoder (iOS/Android/Desktop) --- */
function lzwDecode(minCodeSize, data, pixelCount) {
  const MAX_DICT = 4096;
  const clearCode = 1 << minCodeSize;
  const endCode = clearCode + 1;
  const out = new Uint8Array(pixelCount);
  const prefix = new Int32Array(MAX_DICT);
  const suffix = new Uint8Array(MAX_DICT);
  const stack = new Uint8Array(MAX_DICT + 1);

  for (let i = 0; i < clearCode; i++) {
    prefix[i] = -1;
    suffix[i] = i;
  }

  let codeSize = minCodeSize + 1;
  let codeMask = (1 << codeSize) - 1;
  let available = clearCode + 2;
  let oldCode = -1;
  let first = 0;
  let top = 0;
  let datum = 0;
  let bits = 0;
  let dataPos = 0;
  let outPos = 0;

  while (outPos < pixelCount) {
    if (top > 0) {
      out[outPos++] = stack[--top];
      continue;
    }
    while (bits < codeSize && dataPos < data.length) {
      datum |= data[dataPos++] << bits;
      bits += 8;
    }
    if (bits < codeSize) break;

    let code = datum & codeMask;
    datum >>>= codeSize;
    bits -= codeSize;

    if (code === clearCode) {
      codeSize = minCodeSize + 1;
      codeMask = (1 << codeSize) - 1;
      available = clearCode + 2;
      oldCode = -1;
      continue;
    }
    if (code === endCode || code > available) break;

    if (oldCode === -1) {
      out[outPos++] = suffix[code];
      oldCode = code;
      first = code;
      continue;
    }

    const inCode = code;
    if (code === available) {
      stack[top++] = first;
      code = oldCode;
    }
    while (code >= clearCode) {
      stack[top++] = suffix[code];
      code = prefix[code];
    }
    first = suffix[code];
    stack[top++] = first;

    if (available < MAX_DICT) {
      prefix[available] = oldCode;
      suffix[available] = first;
      available++;
      if (available > codeMask && available < MAX_DICT) {
        codeSize++;
        codeMask = (1 << codeSize) - 1;
      }
    }
    oldCode = inCode;
  }
  return out;
}

function removeOuterBlackBackground(rgba, w, h) {
  const topLeftA = rgba[3];
  const topMidA = rgba[((w >> 1) * 4) + 3];
  const topRightA = rgba[((w - 1) * 4) + 3];
  if (topLeftA === 0 || topMidA === 0 || topRightA === 0) return;

  const isNearBlack = (idx4) => rgba[idx4] <= 18 && rgba[idx4 + 1] <= 18 && rgba[idx4 + 2] <= 18;
  const isSoftEdge = (idx4) => rgba[idx4] <= 36 && rgba[idx4 + 1] <= 36 && rgba[idx4 + 2] <= 36;

  const visited = new Uint8Array(w * h);
  const queue = new Int32Array(w * h);
  let head = 0, tail = 0;

  const trySeed = (x, y) => {
    const p = y * w + x;
    if (!visited[p] && isNearBlack(p * 4)) {
      visited[p] = 1;
      queue[tail++] = p;
    }
  };

  for (let x = 0; x < w; x++) { trySeed(x, 0); trySeed(x, h - 1); }
  for (let y = 0; y < h; y++) { trySeed(0, y); trySeed(w - 1, y); }

  while (head < tail) {
    const p = queue[head++];
    rgba[p * 4 + 3] = 0;
    const x = p % w;
    const y = (p - x) / w;

    const neighbors = [];
    if (x > 0) neighbors.push(p - 1);
    if (x < w - 1) neighbors.push(p + 1);
    if (y > 0) neighbors.push(p - w);
    if (y < h - 1) neighbors.push(p + w);

    for (let i = 0; i < neighbors.length; i++) {
      const np = neighbors[i];
      if (visited[np]) continue;
      const n4 = np * 4;
      if (isNearBlack(n4)) {
        visited[np] = 1;
        queue[tail++] = np;
      } else if (isSoftEdge(n4)) {
        visited[np] = 1;
        rgba[n4 + 3] = Math.min(rgba[n4 + 3], 135);
      }
    }
  }
}

function decodeGifFrames(arrayBuffer) {
  const bytes = new Uint8Array(arrayBuffer);
  const header = String.fromCharCode(...bytes.subarray(0, 6));
  if (header !== 'GIF87a' && header !== 'GIF89a') return null;

  const width = bytes[6] | (bytes[7] << 8);
  const height = bytes[8] | (bytes[9] << 8);
  const packed = bytes[10];
  const gctFlag = (packed & 0x80) !== 0;
  const gctSize = 1 << ((packed & 0x07) + 1);
  let pos = 13;

  let gct = null;
  if (gctFlag) {
    gct = bytes.subarray(pos, pos + gctSize * 3);
    pos += gctSize * 3;
  }

  const compBuffer = new Uint8ClampedArray(width * height * 4);
  const rawFrames = [];

  let disposal = 0;
  let transFlag = false;
  let transIndex = 0;
  let delayMs = 70;

  while (pos < bytes.length) {
    const intro = bytes[pos++];
    if (intro === 0x3B) break;

    if (intro === 0x21) {
      const label = bytes[pos++];
      if (label === 0xF9) {
        const blockSize = bytes[pos++];
        const gcePacked = bytes[pos];
        disposal = (gcePacked >> 2) & 0x07;
        transFlag = (gcePacked & 0x01) !== 0;
        const delayCs = bytes[pos + 1] | (bytes[pos + 2] << 8);
        delayMs = Math.max(35, (delayCs || 7) * 10);
        transIndex = bytes[pos + 3];
        pos += blockSize;
        while (pos < bytes.length && bytes[pos] !== 0) pos += bytes[pos] + 1;
        pos++;
      } else {
        while (pos < bytes.length) {
          const subLen = bytes[pos++];
          if (subLen === 0) break;
          pos += subLen;
        }
      }
      continue;
    }

    if (intro === 0x2C) {
      const left = bytes[pos] | (bytes[pos + 1] << 8);
      const top = bytes[pos + 2] | (bytes[pos + 3] << 8);
      const fw = bytes[pos + 4] | (bytes[pos + 5] << 8);
      const fh = bytes[pos + 6] | (bytes[pos + 7] << 8);
      const imgPacked = bytes[pos + 8];
      pos += 9;

      const lctFlag = (imgPacked & 0x80) !== 0;
      const interlaced = (imgPacked & 0x40) !== 0;
      const lctSize = 1 << ((imgPacked & 0x07) + 1);
      let colorTable = gct;
      if (lctFlag) {
        colorTable = bytes.subarray(pos, pos + lctSize * 3);
        pos += lctSize * 3;
      }

      const minCodeSize = bytes[pos++];
      const chunks = [];
      let totalLen = 0;
      while (pos < bytes.length) {
        const subLen = bytes[pos++];
        if (subLen === 0) break;
        chunks.push(bytes.subarray(pos, pos + subLen));
        totalLen += subLen;
        pos += subLen;
      }

      const lzwData = new Uint8Array(totalLen);
      let offset = 0;
      for (const c of chunks) { lzwData.set(c, offset); offset += c.length; }

      const idxPixels = lzwDecode(minCodeSize, lzwData, fw * fh);
      const prevCopy = disposal === 3 ? new Uint8ClampedArray(compBuffer) : null;

      let rowMap = null;
      if (interlaced) {
        rowMap = new Int32Array(fh);
        const starts = [0, 4, 2, 1];
        const steps = [8, 8, 4, 2];
        let srcRow = 0;
        for (let pass = 0; pass < 4; pass++) {
          for (let r = starts[pass]; r < fh; r += steps[pass]) {
            rowMap[srcRow++] = r;
          }
        }
      }

      for (let sy = 0; sy < fh; sy++) {
        const dy = top + (rowMap ? rowMap[sy] : sy);
        if (dy < 0 || dy >= height) continue;
        for (let sx = 0; sx < fw; sx++) {
          const dx = left + sx;
          if (dx < 0 || dx >= width) continue;
          const cIdx = idxPixels[sy * fw + sx];
          if (transFlag && cIdx === transIndex) continue;
          const dst4 = (dy * width + dx) * 4;
          const c3 = cIdx * 3;
          if (colorTable && c3 + 2 < colorTable.length) {
            compBuffer[dst4] = colorTable[c3];
            compBuffer[dst4 + 1] = colorTable[c3 + 1];
            compBuffer[dst4 + 2] = colorTable[c3 + 2];
            compBuffer[dst4 + 3] = 255;
          }
        }
      }

      const cleanRgba = new Uint8ClampedArray(compBuffer);
      removeOuterBlackBackground(cleanRgba, width, height);
      rawFrames.push({ rgba: cleanRgba, delayMs });

      if (disposal === 2) {
        for (let py = top; py < top + fh && py < height; py++) {
          for (let px = left; px < left + fw && px < width; px++) {
            const d4 = (py * width + px) * 4;
            compBuffer[d4] = compBuffer[d4 + 1] = compBuffer[d4 + 2] = compBuffer[d4 + 3] = 0;
          }
        }
      } else if (disposal === 3 && prevCopy) {
        compBuffer.set(prevCopy);
      }

      disposal = 0;
      transFlag = false;
      delayMs = 70;
    }
  }

  if (!rawFrames.length) return null;

  let minX = width, minY = height, maxX = 0, maxY = 0;
  for (const fr of rawFrames) {
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        if (fr.rgba[(y * width + x) * 4 + 3] > 20) {
          if (x < minX) minX = x;
          if (x > maxX) maxX = x;
          if (y < minY) minY = y;
          if (y > maxY) maxY = y;
        }
      }
    }
  }
  if (maxX < minX || maxY < minY) { minX = 0; minY = 0; maxX = width - 1; maxY = height - 1; }

  const cropW = maxX - minX + 1;
  const cropH = maxY - minY + 1;

  const frames = rawFrames.map(fr => {
    const fullC = document.createElement('canvas');
    fullC.width = width;
    fullC.height = height;
    fullC.getContext('2d').putImageData(new ImageData(fr.rgba, width, height), 0, 0);

    const cropC = document.createElement('canvas');
    cropC.width = cropW;
    cropC.height = cropH;
    cropC.getContext('2d').drawImage(fullC, minX, minY, cropW, cropH, 0, 0, cropW, cropH);
    return { canvas: cropC, delayMs: fr.delayMs };
  });

  return frames;
}

function syncChestsIntoCutSprites() {
  Object.keys(decodedChests).forEach(tier => {
    const frames = decodedChests[tier];
    if (frames && frames.length > 0) {
      CutSprites[`chest_${tier}`] = frames[0].canvas;
      CutSprites[`chest_${tier}_open`] = frames[frames.length - 1].canvas;
    }
  });
  if (CutSprites.chest_gold) {
    Object.entries(CHEST_COLOR_RAMPS).forEach(([tier, ramp]) => {
      if (!CutSprites[`chest_${tier}`]) {
        CutSprites[`chest_${tier}`] = buildTintedChestCanvas(CutSprites.chest_gold, ramp);
      }
    });
  }
}

async function fetchFirstAvailableGif(urls) {
  for (const url of urls) {
    try {
      const res = await fetch(url);
      if (res.ok) {
        const buf = await res.arrayBuffer();
        const frames = decodeGifFrames(buf);
        if (frames && frames.length > 0) return frames;
      }
    } catch {
      // Nächsten Dateinamen probieren
    }
  }
  return null;
}

export async function preloadChestGifs() {
  if (!loadPromise) {
    loadPromise = (async () => {
      const [wood, iron, gold] = await Promise.all([
        fetchFirstAvailableGif(CHEST_GIF_SOURCES.wood),
        fetchFirstAvailableGif(CHEST_GIF_SOURCES.iron),
        fetchFirstAvailableGif(CHEST_GIF_SOURCES.gold)
      ]);
      if (wood) decodedChests.wood = wood;
      if (iron) decodedChests.iron = iron;
      if (gold) decodedChests.gold = gold;

      // Akademie-, Welt-1..4- und Endboss-Truhen direkt aus den Goldtruhen-Frames einfärben!
      const baseForTinted = gold || iron || wood;
      if (baseForTinted) {
        Object.entries(CHEST_COLOR_RAMPS).forEach(([tier, ramp]) => {
          decodedChests[tier] = baseForTinted.map(fr => ({
            canvas: buildTintedChestCanvas(fr.canvas, ramp),
            delayMs: fr.delayMs
          }));
        });
      }
    })();
  }
  await loadPromise;
  syncChestsIntoCutSprites();
}

function playFallbackFanfare(isCrystal = false) {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const pitchMul = isCrystal ? 1.122 : 1.0; // Kristall-Truhe klingt eine große Sekunde heller & glitzernder!
    const playNote = (freq, duration, type, vol, delay) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq * pitchMul, ctx.currentTime + delay);
      gain.gain.setValueAtTime(vol, ctx.currentTime + delay);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + delay + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + delay);
      osc.stop(ctx.currentTime + delay + duration);
    };
    const notes = [
      { f: 440.00, t: 0.00, d: 0.11 },
      { f: 466.16, t: 0.12, d: 0.11 },
      { f: 493.88, t: 0.24, d: 0.11 },
      { f: 523.25, t: 0.37, d: 0.78 }
    ];
    notes.forEach(n => {
      playNote(n.f, n.d, isCrystal ? 'triangle' : 'square', 0.085, n.t);
      playNote(n.f * 0.5, n.d, 'triangle', 0.06, n.t);
    });
    playNote(659.25, 0.74, 'triangle', 0.06, 0.37);
    playNote(783.99, 0.74, 'triangle', 0.05, 0.37);
    playNote(1046.50, 0.75, 'sine', 0.055, 0.40);
  } catch {}
}

// Zeichnet 4 kleine funkelnde 4-Punkt-Kristallsterne um eine Kristall-Truhe
export function drawCrystalSparkles(ctx, w, h) {
  const stars = [
    { x: w * 0.16, y: h * 0.28, r: 5 },
    { x: w * 0.85, y: h * 0.24, r: 6 },
    { x: w * 0.14, y: h * 0.72, r: 4 },
    { x: w * 0.86, y: h * 0.68, r: 4.5 }
  ];
  ctx.save();
  stars.forEach(({ x, y, r }) => {
    ctx.fillStyle = '#67e8f9';
    ctx.beginPath();
    ctx.moveTo(x, y - r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.quadraticCurveTo(x, y, x, y + r);
    ctx.quadraticCurveTo(x, y, x - r, y);
    ctx.quadraticCurveTo(x, y, x, y - r);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(Math.round(x - 1), Math.round(y - 1), 2, 2);
  });
  ctx.restore();
}

export async function playChestOpeningAnimation({
  tier = 'iron',
  badge = 'SCHATZTRUHE GEÖFFNET!',
  itemHtml = '🎁',
  title = 'Belohnung!',
  subtitle = '',
  isJackpot = false,
  soundFX = null,
  onComplete = null
} = {}) {
  if (!decodedChests.wood && !decodedChests.iron && !decodedChests.gold) {
  await preloadChestGifs();
  }

  const existing = document.getElementById('chest-anim-overlay');
  if (existing) existing.remove();

  const isAcademy = tier === 'academy';
  const frames = decodedChests[tier] || decodedChests.iron || decodedChests.gold || decodedChests.wood;

  const CUSTOM_TIER_THEMES = {
      world_1: {
        border: 'border-emerald-400',
        glow: 'shadow-[0_0_50px_rgba(16,185,129,0.45)]',
        badgeBg: 'bg-emerald-400 text-slate-950',
        itemBox: 'border-emerald-400/70 shadow-[0_0_24px_rgba(16,185,129,0.4)]',
        burstColor: 'bg-emerald-400/30',
        btn: 'bg-emerald-500 hover:bg-emerald-400 text-slate-950'
      },
      world_2: {
        border: 'border-rose-400',
        glow: 'shadow-[0_0_50px_rgba(244,63,94,0.45)]',
        badgeBg: 'bg-rose-500 text-white',
        itemBox: 'border-rose-400/70 shadow-[0_0_24px_rgba(244,63,94,0.4)]',
        burstColor: 'bg-rose-500/30',
        btn: 'bg-rose-500 hover:bg-rose-400 text-white'
      },
      world_3: {
        border: 'border-sky-400',
        glow: 'shadow-[0_0_50px_rgba(56,189,248,0.45)]',
        badgeBg: 'bg-sky-400 text-slate-950',
        itemBox: 'border-sky-400/70 shadow-[0_0_24px_rgba(56,189,248,0.4)]',
        burstColor: 'bg-sky-400/30',
        btn: 'bg-sky-400 hover:bg-sky-300 text-slate-950'
      },
      world_4: {
        border: 'border-amber-400',
        glow: 'shadow-[0_0_50px_rgba(251,191,36,0.45)]',
        badgeBg: 'bg-amber-400 text-slate-950',
        itemBox: 'border-amber-400/70 shadow-[0_0_24px_rgba(251,191,36,0.4)]',
        burstColor: 'bg-amber-400/30',
        btn: 'bg-amber-400 hover:bg-amber-300 text-slate-950'
      },
      questlord: {
        border: 'border-purple-400',
        glow: 'shadow-[0_0_55px_rgba(192,132,252,0.5)]',
        badgeBg: 'bg-purple-400 text-slate-950',
        itemBox: 'border-purple-400/80 shadow-[0_0_26px_rgba(192,132,252,0.45)]',
        burstColor: 'bg-purple-500/35',
        btn: 'bg-purple-500 hover:bg-purple-400 text-white'
      },
      paradox: {
        border: 'border-orange-400',
        glow: 'shadow-[0_0_55px_rgba(249,115,22,0.55)]',
        badgeBg: 'bg-gradient-to-r from-amber-300 to-orange-500 text-slate-950',
        itemBox: 'border-orange-400/80 shadow-[0_0_26px_rgba(249,115,22,0.45)]',
        burstColor: 'bg-orange-500/35',
        btn: 'bg-gradient-to-r from-orange-500 to-amber-400 hover:brightness-110 text-slate-950'
      }
    };

  const themeStyles = CUSTOM_TIER_THEMES[tier]
    ? CUSTOM_TIER_THEMES[tier]
    : isAcademy
    ? {
        border: 'border-cyan-300',
        glow: 'shadow-[0_0_55px_rgba(34,211,238,0.5)]',
        badgeBg: 'bg-cyan-300 text-slate-950',
        itemBox: 'border-cyan-300/80 shadow-[0_0_26px_rgba(34,211,238,0.45)]',
        burstColor: 'bg-cyan-400/35',
        btn: 'bg-cyan-400 hover:bg-cyan-300 text-slate-950'
      }
    : tier === 'gold' || isJackpot
    ? {
        border: 'border-amber-400',
        glow: 'shadow-[0_0_50px_rgba(251,191,36,0.45)]',
        badgeBg: 'bg-amber-400 text-slate-950',
        itemBox: 'border-amber-400/60 shadow-[0_0_24px_rgba(251,191,36,0.35)]',
        burstColor: 'bg-amber-400/30',
        btn: 'bg-amber-500 hover:bg-amber-400 text-slate-950'
      }
    : tier === 'wood'
    ? {
        border: 'border-amber-600/80',
        glow: 'shadow-[0_0_36px_rgba(217,119,6,0.35)]',
        badgeBg: 'bg-amber-500/25 text-amber-200 border border-amber-400/50',
        itemBox: 'border-amber-500/50 shadow-[0_0_20px_rgba(217,119,6,0.3)]',
        burstColor: 'bg-amber-500/25',
        btn: 'bg-amber-600 hover:bg-amber-500 text-white'
      }
    : {
        border: 'border-sky-400/80',
        glow: 'shadow-[0_0_40px_rgba(56,189,248,0.35)]',
        badgeBg: 'bg-sky-500/25 text-sky-200 border border-sky-400/50',
        itemBox: 'border-sky-400/60 shadow-[0_0_22px_rgba(56,189,248,0.3)]',
        burstColor: 'bg-sky-400/30',
        btn: 'bg-emerald-600 hover:bg-emerald-500 text-white'
      };

  const overlay = document.createElement('div');
  overlay.id = 'chest-anim-overlay';
  overlay.className = 'fixed inset-0 z-[110] bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4 select-none';

  overlay.innerHTML = `
    <div class="w-full max-w-sm bg-slate-900/95 border-2 ${themeStyles.border} ${themeStyles.glow} rounded-3xl p-5 text-center space-y-3 relative overflow-hidden">
      <div id="chest-loot-header" class="space-y-2" style="opacity:0; visibility:hidden; transform:translateY(12px); transition:opacity 0.45s ease, transform 0.45s ease;">
        <span class="inline-block px-3 py-1 rounded-full text-[11px] font-extrabold uppercase tracking-wider ${themeStyles.badgeBg}">
          ${badge}
        </span>
        <div id="chest-loot-item" class="mx-auto w-20 h-20 rounded-2xl bg-slate-950/90 border ${themeStyles.itemBox} flex items-center justify-center" style="transform:scale(0.75); transition:transform 0.45s cubic-bezier(0.22,1,0.36,1);">
          ${itemHtml}
        </div>
      </div>

      <div class="relative mx-auto w-44 h-44 flex items-center justify-center">
        <div id="chest-light-burst" class="absolute inset-4 rounded-full ${themeStyles.burstColor} blur-2xl pointer-events-none" style="opacity:0; transition:opacity 0.5s ease;"></div>
        <canvas id="chest-gif-canvas" width="200" height="200" class="w-40 h-40 relative z-10"></canvas>
      </div>

      <div id="chest-loot-text" class="space-y-1" style="opacity:0; visibility:hidden; transform:translateY(8px); transition:opacity 0.45s ease, transform 0.45s ease;">
        <h3 class="text-lg font-extrabold text-white">${title}</h3>
        <p class="text-xs text-slate-300 leading-relaxed">${subtitle}</p>
      </div>

      <button id="btn-chest-collect" type="button" class="w-full py-3 rounded-xl font-extrabold text-sm shadow-lg ${themeStyles.btn}" style="opacity:0; visibility:hidden; pointer-events:none; transition:opacity 0.35s ease, transform 0.15s ease;">
        ✨ Einsammeln & Weiter
      </button>
    </div>
  `;

  document.body.appendChild(overlay);

  const canvas = overlay.querySelector('#chest-gif-canvas');
  const ctx = canvas.getContext('2d');
  ctx.imageSmoothingEnabled = true;

  const drawChestCanvas = (srcCanvas, showSparkles = false) => {
    if (!srcCanvas) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const scale = Math.min((canvas.width - 16) / srcCanvas.width, (canvas.height - 16) / srcCanvas.height);
    const dw = Math.round(srcCanvas.width * scale);
    const dh = Math.round(srcCanvas.height * scale);
    const dx = Math.round((canvas.width - dw) / 2);
    const dy = Math.round(canvas.height - dh - 8);
    ctx.drawImage(srcCanvas, dx, dy, dw, dh);
    if (isAcademy && showSparkles) drawCrystalSparkles(ctx, canvas.width, canvas.height);
  };

  let closed = false;
  let readyToClose = false;
  const finish = () => {
    if (closed || !readyToClose) return;
    closed = true;
    window.removeEventListener('keydown', onKey);
    overlay.remove();
    onComplete?.();
  };

  const onKey = (e) => {
    if (e.code === 'Enter' || e.code === 'Space') {
      e.preventDefault();
      finish();
    }
  };
  window.addEventListener('keydown', onKey);
  overlay.querySelector('#btn-chest-collect').onclick = finish;

  const revealLootUI = () => {
    if (soundFX?.chest) soundFX.chest();
    else playFallbackFanfare(isAcademy);

    const burst = overlay.querySelector('#chest-light-burst');
    const hdr = overlay.querySelector('#chest-loot-header');
    const itm = overlay.querySelector('#chest-loot-item');
    const txt = overlay.querySelector('#chest-loot-text');
    const btn = overlay.querySelector('#btn-chest-collect');

    if (burst) burst.style.opacity = '1';
    if (hdr) {
      hdr.style.visibility = 'visible';
      hdr.style.opacity = '1';
      hdr.style.transform = 'translateY(0)';
    }
    if (itm) {
      itm.style.transform = 'scale(1)';
    }
    if (txt) {
      txt.style.visibility = 'visible';
      txt.style.opacity = '1';
      txt.style.transform = 'translateY(0)';
    }

    setTimeout(() => {
      readyToClose = true;
      if (btn) {
        btn.style.visibility = 'visible';
        btn.style.opacity = '1';
        btn.style.pointerEvents = 'auto';
      }
    }, 320);
  };

  if (frames && frames.length > 0) {
    drawChestCanvas(frames[0].canvas, false);
    let idx = 0;
    let lootShown = false;
    const triggerAt = Math.max(1, Math.floor(frames.length * 0.72));

    const playNext = () => {
      if (closed) return;
      drawChestCanvas(frames[idx].canvas, idx >= triggerAt);

      if (!lootShown && idx >= triggerAt) {
        lootShown = true;
        revealLootUI();
      }

      if (idx < frames.length - 1) {
        const wait = frames[idx].delayMs || 65;
        idx++;
        setTimeout(playNext, wait);
      } else if (!lootShown) {
        lootShown = true;
        revealLootUI();
      }
    };

    setTimeout(playNext, 160);
  } else {
    const fallbackSpr = CutSprites[`chest_${tier}`] || CutSprites.chest_iron;
    drawChestCanvas(fallbackSpr, isAcademy);
    setTimeout(revealLootUI, 220);
  }
}