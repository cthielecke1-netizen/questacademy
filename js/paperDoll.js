// js/paperDoll.js
// Dynamischer Paper-Doll-Pixel-Renderer für Schüler Questen (abgesichert gegen NaN & leere Caches)

import { CutSprites } from './sprites.js';
import { GEAR_CATALOG } from './itemsV2.js';

const tintedFrameCache = new Map();

function hexToRgb(hex) {
  const clean = String(hex || '#ffffff').replace('#', '');
  const num = parseInt(clean, 16);
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

export function getPaperDollFrame(srcFrame, frameTag, equippedGear = {}) {
  if (!srcFrame) return null;
  const w = srcFrame.naturalWidth || srcFrame.videoWidth || srcFrame.width || 0;
  const h = srcFrame.naturalHeight || srcFrame.videoHeight || srcFrame.height || 0;
  // Noch nicht fertig geladenes Bild niemals leer in den Cache schreiben!
  if (w <= 0 || h <= 0) return srcFrame;

  const wpnId = equippedGear?.weapon || 'wpn_training';
  const armId = equippedGear?.armor  || 'arm_novice';
  const btsId = equippedGear?.boots  || 'bts_leather';

  if (wpnId === 'wpn_training' && armId === 'arm_novice' && btsId === 'bts_leather') {
    return srcFrame;
  }

  const cacheKey = `${frameTag}|${wpnId}|${armId}|${btsId}`;
  if (tintedFrameCache.has(cacheKey)) return tintedFrameCache.get(cacheKey);

  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');
  ctx.imageSmoothingEnabled = false;
  ctx.drawImage(srcFrame, 0, 0, w, h);

  const wpnVis = GEAR_CATALOG[wpnId]?.visual || null;
  const armVis = GEAR_CATALOG[armId]?.visual || null;
  const btsVis = GEAR_CATALOG[btsId]?.visual || null;

  try {
    const imgData = ctx.getImageData(0, 0, w, h);
    const d = imgData.data;

    const wpnMain = wpnVis ? hexToRgb(wpnVis.bladeMain) : null;
    const wpnEdge = wpnVis ? hexToRgb(wpnVis.bladeEdge) : null;
    const armMain = armVis ? hexToRgb(armVis.chestMain) : null;
    const armDark = armVis ? hexToRgb(armVis.chestDark) : null;
    const armTrim = armVis ? hexToRgb(armVis.trim) : null;
    const btsMain = btsVis ? hexToRgb(btsVis.main) : null;
    const btsTrim = btsVis ? hexToRgb(btsVis.trim) : null;

    for (let y = 0; y < h; y++) {
      const ny = y / h;
      for (let x = 0; x < w; x++) {
        const nx = x / w;
        const i = (y * w + x) * 4;
        if (d[i + 3] < 25) continue;

        const r = d[i], g = d[i + 1], b = d[i + 2];
        const maxC = Math.max(r, g, b);
        const minC = Math.min(r, g, b);
        const sat = maxC - minC;
        const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;

        const isSkin = r > 175 && g > 115 && b > 75 && r > g && g > b && (r - b) > 45;
        if (isSkin) continue;

        // 1. Stiefel
        if (btsMain && btsId !== 'bts_leather' && ny >= 0.80 && nx >= 0.24 && nx <= 0.76) {
          if (lum > 0.10) {
            const col = lum > 0.52 ? btsTrim : btsMain;
            d[i]     = Math.round(d[i] * 0.25 + col[0] * 0.75);
            d[i + 1] = Math.round(d[i + 1] * 0.25 + col[1] * 0.75);
            d[i + 2] = Math.round(d[i + 2] * 0.25 + col[2] * 0.75);
            continue;
          }
        }

        // 2. Schwert-/Waffenklinge
        const isMetallicBlade = sat < 34 && lum > 0.48 && (nx > 0.54 || ny < 0.34 || ny > 0.50);
        if (wpnMain && wpnId !== 'wpn_training' && isMetallicBlade && !(ny >= 0.22 && ny <= 0.48 && nx >= 0.34 && nx <= 0.58)) {
          const col = lum > 0.76 ? wpnEdge : wpnMain;
          d[i]     = col[0];
          d[i + 1] = col[1];
          d[i + 2] = col[2];
          continue;
        }

        // 3. Brustpanzer / Rüstung
        if (armMain && armId !== 'arm_novice' && ny >= 0.47 && ny <= 0.74 && nx >= 0.33 && nx <= 0.65) {
          if (sat > 22 && lum > 0.12) {
            const isBeltOrEdge = (ny >= 0.70 && ny <= 0.74) || (ny >= 0.47 && ny <= 0.50);
            const col = isBeltOrEdge ? armTrim : (lum > 0.42 ? armMain : armDark);
            d[i]     = Math.round(d[i] * 0.18 + col[0] * 0.82);
            d[i + 1] = Math.round(d[i + 1] * 0.18 + col[1] * 0.82);
            d[i + 2] = Math.round(d[i + 2] * 0.18 + col[2] * 0.82);
          }
        }
      }
    }
    ctx.putImageData(imgData, 0, 0);
  } catch {
    return srcFrame;
  }

  tintedFrameCache.set(cacheKey, c);
  return c;
}

export function drawPaperDollHero(ctx, {
  outfitId = 'mage',
  pose = 'idle',
  animPos = 0,
  dx = -26,
  dy = -43,
  w = 52,
  h = 52,
  alpha = 1,
  equippedGear = null,
  isAttacking = false,
  tick = 0
} = {}) {
  const safeOutfit = CutSprites[`hero_${outfitId}_idle`] ? outfitId : 'mage';
  const safePose = CutSprites[`hero_${safeOutfit}_${pose}`] ? pose : 'idle';
  const rawFrames =
    CutSprites[`hero_${safeOutfit}_${safePose}`] ||
    CutSprites[`hero_${safeOutfit}_idle`] ||
    CutSprites.hero_mage_idle;

  if (!rawFrames || !rawFrames.length) return;

  const safeAnim = Number.isFinite(animPos) && animPos >= 0 ? animPos : 0;
  const total = rawFrames.length;
  const idxA = Math.floor(safeAnim) % total;
  const idxB = (idxA + 1) % total;
  const frac = safeAnim - Math.floor(safeAnim);

  const frameA = getPaperDollFrame(rawFrames[idxA], `${safeOutfit}_${safePose}_${idxA}`, equippedGear) || rawFrames[idxA];
  const frameB = getPaperDollFrame(rawFrames[idxB], `${safeOutfit}_${safePose}_${idxB}`, equippedGear) || rawFrames[idxB];

  ctx.save();
  ctx.globalAlpha = Number.isFinite(alpha) ? alpha : 1;
  if (frameA) ctx.drawImage(frameA, dx, dy, w, h);
  if (frac > 0.25 && idxA !== idxB && frameB) {
    ctx.globalAlpha = (Number.isFinite(alpha) ? alpha : 1) * ((frac - 0.25) * 0.55);
    ctx.drawImage(frameB, dx, dy, w, h);
  }

  const wpnDef = GEAR_CATALOG[equippedGear?.weapon || 'wpn_training'];
  const glowCol = wpnDef?.visual?.glow;
  if (glowCol) {
    const scale = w / 52;
    if (isAttacking || safePose === 'attack') {
      ctx.globalAlpha = (Number.isFinite(alpha) ? alpha : 1) * 0.72;
      ctx.strokeStyle = glowCol;
      ctx.lineWidth = Math.max(2, 2.8 * scale);
      ctx.beginPath();
      ctx.arc(dx + w * 0.56, dy + h * 0.54, 17 * scale, -0.85, 1.05);
      ctx.stroke();
    } else {
      const pulse = 0.45 + Math.sin((tick || 0) * 0.14) * 0.2;
      ctx.globalAlpha = (Number.isFinite(alpha) ? alpha : 1) * pulse;
      ctx.fillStyle = glowCol;
      ctx.beginPath();
      ctx.arc(dx + w * 0.72, dy + h * 0.58, 2.6 * scale, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}

export function drawHeroFootAura(ctx, x, footY, auraId, tick = 0, radiusX = 14, radiusY = 5.5) {
  if (!auraId || auraId === 'none') return;

  if (auraId === 'singularity' || auraId === 'aura_cosmic_nebula') {
    const isNebula = auraId === 'aura_cosmic_nebula';
    const pulse = 1 + Math.sin(tick * 0.1) * 0.13;
    ctx.save();
    ctx.fillStyle = isNebula ? 'rgba(168, 85, 247, 0.24)' : 'rgba(250, 204, 21, 0.20)';
    ctx.beginPath();
    ctx.ellipse(Math.round(x), Math.round(footY), radiusX * 1.22 * pulse, radiusY * 1.22 * pulse, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = isNebula ? '#38bdf8' : '#fde047';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(Math.round(x), Math.round(footY), radiusX * 1.15 * pulse, radiusY * 1.15 * pulse, 0, 0, Math.PI * 2);
    ctx.stroke();
    for (let i = 0; i < 4; i++) {
      const ang = tick * 0.08 + (i * Math.PI) / 2;
      const rx = x + Math.cos(ang) * (radiusX * 1.18);
      const ry = footY + Math.sin(ang) * (radiusY * 1.18);
      ctx.fillStyle = isNebula ? (i % 2 === 0 ? '#f0abfc' : '#38bdf8') : (i % 2 === 0 ? '#ffffff' : '#facc15');
      ctx.fillRect(Math.round(rx - 1.5), Math.round(ry - 1.5), 3, 3);
    }
    ctx.restore();
    return;
  }

  const auraColors = {
    emerald: '#4ade80',
    arcane: '#c084fc',
    flame: '#fb923c',
    gold: '#facc15',
    tesla: '#22d3ee',
    stardust: '#e879f9',
    prism: `hsl(${(tick * 3) % 360}, 90%, 62%)`,
    aura_origin_spark: '#fef08a',
    aura_champion_glow: '#fbbf24',
    aura_chronicle_echo: '#a855f7'
  };
  const col = auraColors[auraId];
  if (!col) return;

  const aPulse = 1 + Math.sin(tick * 0.12) * 0.12;
  ctx.save();
  ctx.fillStyle = col;
  ctx.globalAlpha = 0.18;
  ctx.beginPath();
  ctx.ellipse(Math.round(x), Math.round(footY), radiusX * aPulse, radiusY * aPulse, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = col;
  ctx.globalAlpha = 0.85;
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.ellipse(Math.round(x), Math.round(footY), radiusX * aPulse, radiusY * aPulse, 0, 0, Math.PI * 2);
  ctx.stroke();

  if (auraId.startsWith('aura_')) {
    const count = auraId === 'aura_chronicle_echo' ? 3 : 2;
    for (let i = 0; i < count; i++) {
      const ang = tick * 0.09 + (i * Math.PI * 2) / count;
      const px = x + Math.cos(ang) * radiusX * 0.95;
      const py = footY + Math.sin(ang) * radiusY * 0.95;
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(Math.round(px - 1), Math.round(py - 1), 2, 2);
    }
  }
  ctx.restore();
}

export function drawProceduralLuminaPet(ctx, x, y, tick = 0, scale = 1) {
  const bob = Math.sin(tick * 0.14) * 3 - 5;
  const wingFlap = Math.sin(tick * 0.32) * 4;
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y + bob));
  ctx.scale(scale, scale);

  ctx.fillStyle = 'rgba(56, 189, 248, 0.22)';
  ctx.beginPath();
  ctx.arc(0, -12, 14, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#bae6fd';
  ctx.beginPath();
  ctx.moveTo(-3, -13);
  ctx.lineTo(-14, -20 + wingFlap);
  ctx.lineTo(-9, -8);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#fde047';
  ctx.beginPath();
  ctx.moveTo(2, -13);
  ctx.lineTo(-8, -22 - wingFlap * 0.5);
  ctx.lineTo(-4, -10);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#f8fafc';
  ctx.beginPath();
  ctx.ellipse(0, -11, 7, 5.5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 1.3;
  ctx.stroke();

  ctx.fillStyle = '#facc15';
  ctx.fillRect(-3, -19, 2, 4);
  ctx.fillRect(1, -19, 2, 4);
  ctx.fillStyle = '#0284c7';
  ctx.fillRect(3, -13, 2, 2);
  ctx.restore();
}