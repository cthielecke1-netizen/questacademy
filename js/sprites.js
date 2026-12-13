// js/sprites.js
// Lädt Helden, die 4 Boss-Dungeon-Champions, die 6 Außenwelt-Monster, Schlüssel, Dungeon-Mauern, Trophäen & Haustiere

const ASSET_FILES = {

  npc_peddler:        './assets/northfolk_peddler_256x256_work_sheet.png',
  npc_potter:         './assets/northfolk_potter_256x256_work_sheet.png',
  npc_boatbuilder:    './assets/northfolk_boatbuilder_256x256_work_sheet.png',
  npc_cloth_merchant: './assets/northfolk_cloth_merchant_256x256_work_sheet.png',
  tent_ext:           './assets/merchant_tent.png',
  tent_int_jpg:       './assets/tent_interior.jpg',

  pet_sheet_fawn:  './assets/fernfawn_all.png',
  pet_sheet_otter: './assets/pearlglide_all.png',
  pet_sheet_ray:   './assets/auroray_all.png',
  pet_sheet_coon:  './assets/coppercoon_all.png',

  icons: './assets/icons.png',
  char_mage: './assets/char_blue_1.png',
  char_knight: './assets/char_green_1.png',
  char_astro: './assets/char_purple_1.png',
  char_royal: './assets/char_red_1.png',

  // Die 4 großen Gegner (EXKLUSIV für das letzte Unterlevel / Boss-Dungeon!)
  colossus_walk: './assets/Walk.png',
  colossus_atk:  './assets/Attack1.png',
  queen_walk:    './assets/Walk (1).png',
  queen_atk:     './assets/Attack1 (1).png',
  crab_walk:     './assets/Walk (2).png',
  crab_atk:      './assets/Attack1 (2).png',
  satyr_walk:    './assets/Walk (3).png',
  satyr_atk:     './assets/Attack1 (3).png',

  // Die 6 neuen Gegner für die normalen Unterlevel (.1 bis .4) – 16x16 Raster!
  mob_bomberplant: './assets/bomberplant_spritesheet.png',
  mob_phantom:     './assets/phantom_spritesheet.png',
  mob_pinkbat:     './assets/pinkbat_spritesheet.png',
  mob_pinkslime:   './assets/pinkslime_spritesheet.png',
  mob_spider:      './assets/spider_spritesheet.png',
  mob_spinner:     './assets/spinner_spritesheet.png',
  creatures_sheet: './assets/preview.png',

  // Schlüssel für das Boss-Dungeon-Level
  iron_key:   './assets/Iron_Key_256_59.png',
  golden_key: './assets/Golden_Key_256_59.png',

  overworld: './assets/Overworld_Tileset.png',
  dungeon:   './assets/Dungeon_Tileset.png',
  water:     './assets/water_tile_anim_strip_8.png',
  chest1:    './assets/1.png',
  chest2:    './assets/2.png',
  chest3:    './assets/3.png',
  markets:   './assets/markt.png',
  house1Jpg:  './assets/house_1.jpg',
  house2Jpg:  './assets/house_2.jpg',
  house3Jpg:  './assets/house_3.jpg',
  interior:  './assets/MainTileMap.png',
  interiorFallback: './assets/MainTileMap.png'
};

export const RawImages = {};
export const CutSprites = {};
let loadPromise = null;

function loadSingleImage(url) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => {
      console.warn(`[Assets] Bild nicht gefunden: ${url}`);
      resolve(null);
    };
    img.src = encodeURI(url);
  });
}

function cropToCanvas(img, sx, sy, sw, sh, dw = sw, dh = sh) {
  const c = document.createElement('canvas');
  c.width = dw;
  c.height = dh;
  const ctx = c.getContext('2d');
  ctx.imageSmoothingEnabled = false;
  if (img) ctx.drawImage(img, sx, sy, sw, sh, 0, 0, dw, dh);
  return c;
}

// Schneidet eine Reihe aus einem 16x16-Monster-Spritesheet in scharfe Ziel-Frames
function sliceGrid16Row(img, rowIdx, startCol, frameCount, targetSize = 38) {
  if (!img) return null;
  const frames = [];
  for (let i = 0; i < frameCount; i++) {
    frames.push(cropToCanvas(img, (startCol + i) * 16, rowIdx * 16, 16, 16, targetSize, targetSize));
  }
  return frames;
}

function sliceExactStrip(img, numFrames, targetHeightPx, canvasSize = 96) {
  if (!img || !numFrames) return null;
  const cellW = img.width / numFrames;
  const cellH = img.height;

  const full = cropToCanvas(img, 0, 0, img.width, img.height);
  const data = full.getContext('2d').getImageData(0, 0, img.width, img.height).data;

  const frameBounds = [];
  let refHeight = 0;

  for (let f = 0; f < numFrames; f++) {
    const startX = Math.round(f * cellW);
    const endX = Math.round((f + 1) * cellW);
    let minX = endX, maxX = startX, minY = cellH, maxY = 0;
    let sumBottomX = 0, countBottom = 0;

    for (let y = 0; y < cellH; y++) {
      for (let x = startX; x < endX; x++) {
        const a = data[(y * img.width + x) * 4 + 3];
        if (a > 20) {
          if (x < minX) minX = x;
          if (x > maxX) maxX = x;
          if (y < minY) minY = y;
          if (y > maxY) maxY = y;
        }
      }
    }
    if (maxX < minX || maxY < minY) {
      minX = startX; maxX = endX - 1; minY = 0; maxY = cellH - 1;
    }

    const lowerStart = Math.floor((minY + maxY) / 2);
    for (let y = lowerStart; y <= maxY; y++) {
      for (let x = minX; x <= maxX; x++) {
        if (data[(y * img.width + x) * 4 + 3] > 20) {
          sumBottomX += (x - startX);
          countBottom++;
        }
      }
    }

    const bodyCenterX = countBottom > 0 ? (sumBottomX / countBottom) : ((minX + maxX) / 2 - startX);
    const h = Math.max(16, maxY - minY + 1);
    if (f === 0) refHeight = h;

    frameBounds.push({ startX, cellW: endX - startX, footY: maxY, bodyCenterX });
  }

  const scale = targetHeightPx / Math.max(20, refHeight);
  const destFootY = Math.round(canvasSize * 0.88);

  const frames = [];
  for (let f = 0; f < numFrames; f++) {
    const b = frameBounds[f];
    const out = document.createElement('canvas');
    out.width = canvasSize;
    out.height = canvasSize;
    const octx = out.getContext('2d');
    octx.imageSmoothingEnabled = false;

    const dw = Math.round(b.cellW * scale);
    const dh = Math.round(cellH * scale);
    const dx = Math.round(canvasSize / 2 - b.bodyCenterX * scale);
    const dy = Math.round(destFootY - b.footY * scale);

    octx.drawImage(img, b.startX, 0, b.cellW, cellH, dx, dy, dw, dh);
    frames.push(out);
  }
  return frames;
}

function buildCleanGrassTile(baseHex = '#5d8f2a', lightHex = '#689c30', darkHex = '#517d23') {
  const c = document.createElement('canvas');
  c.width = 32; c.height = 32;
  const ctx = c.getContext('2d');
  ctx.fillStyle = baseHex; ctx.fillRect(0, 0, 32, 32);
  ctx.fillStyle = lightHex; ctx.fillRect(4, 6, 4, 2); ctx.fillRect(20, 18, 4, 2);
  ctx.fillStyle = darkHex; ctx.fillRect(14, 10, 2, 2); ctx.fillRect(8, 24, 2, 2);
  return c;
}

// Natürliche Dornenhecken-Barriere für die Außenwelt (ersetzt dort das unpassende graue Kerkertor!)
function buildOverworldThornBarrier(isOpen = false) {
  const c = document.createElement('canvas');
  c.width = 32; c.height = 32;
  const ctx = c.getContext('2d');
  ctx.imageSmoothingEnabled = false;

  if (isOpen) {
    // Freigeräumter Weg mit zwei kleinen geöffneten Holzpfosten links & rechts + Blüten
    ctx.fillStyle = '#5c3a21';
    ctx.fillRect(2, 6, 5, 20);
    ctx.fillRect(25, 6, 5, 20);
    ctx.fillStyle = '#8c5832';
    ctx.fillRect(3, 7, 3, 16);
    ctx.fillRect(26, 7, 3, 16);
    ctx.fillStyle = '#4ade80';
    ctx.fillRect(2, 10, 4, 4);
    ctx.fillRect(26, 14, 4, 4);
    ctx.fillStyle = '#fde047';
    ctx.fillRect(3, 11, 2, 2);
    ctx.fillRect(27, 15, 2, 2);
  } else {
    // Dichte Dornenranken + verschränkte Äste mit leuchtender gelber Rätsel-Blüte in der Mitte
    ctx.fillStyle = '#1f3814';
    ctx.fillRect(1, 5, 30, 22);
    ctx.fillStyle = '#366328';
    ctx.fillRect(3, 7, 26, 18);
    // Querliegende Holzranken
    ctx.fillStyle = '#5c3a21';
    ctx.fillRect(2, 11, 28, 4);
    ctx.fillRect(2, 18, 28, 4);
    // Helle Dornen & Magie-Knospe
    ctx.fillStyle = '#a3e635';
    [[6, 9], [14, 20], [23, 9], [9, 16], [21, 17]].forEach(([x, y]) => ctx.fillRect(x, y, 3, 3));
    ctx.fillStyle = '#facc15';
    ctx.fillRect(12, 12, 8, 8);
    ctx.fillStyle = '#fef08a';
    ctx.fillRect(14, 14, 4, 4);
  }
  return c;
}

function cropIcon(col, row, size = 32) {
  if (!RawImages.icons) return null;
  const sx = col * 32, sy = row * 32;
  if (sx + 32 > RawImages.icons.width || sy + 32 > RawImages.icons.height) return null;
  const c = cropToCanvas(RawImages.icons, sx, sy, 32, 32, size, size);
  const data = c.getContext('2d').getImageData(0, 0, size, size).data;
  for (let i = 3; i < data.length; i += 4) {
    if (data[i] > 15) return c;
  }
  return null;
}

function drawPixelMatrix(ctx, rows, palette, scale = 2) {
  for (let y = 0; y < rows.length; y++) {
    const r = rows[y];
    for (let x = 0; x < r.length; x++) {
      const col = palette[r[x]];
      if (col) { ctx.fillStyle = col; ctx.fillRect(x * scale, y * scale, scale, scale); }
    }
  }
}

function clearBorderBackground(ctx, w, h, bgR, bgG, bgB, bgA, tolerance = 24) {
  if (bgA < 20) return; // Bereits transparentes PNG -> weiße Innenpixel bleiben 100 % geschützt!
  const imgData = ctx.getImageData(0, 0, w, h);
  const d = imgData.data;
  const visited = new Uint8Array(w * h);
  const queue = [];

  const tryPush = (x, y) => {
    const idx = y * w + x;
    if (visited[idx]) return;
    const i = idx * 4;
    if (d[i + 3] < 15) { visited[idx] = 1; return; }
    const dist = Math.abs(d[i] - bgR) + Math.abs(d[i + 1] - bgG) + Math.abs(d[i + 2] - bgB);
    if (dist <= tolerance) {
      visited[idx] = 1;
      d[i + 3] = 0;
      queue.push(idx);
    }
  };

  for (let x = 0; x < w; x++) { tryPush(x, 0); tryPush(x, h - 1); }
  for (let y = 0; y < h; y++) { tryPush(0, y); tryPush(w - 1, y); }

  let head = 0;
  while (head < queue.length) {
    const curr = queue[head++];
    const cx = curr % w, cy = (curr - cx) / w;
    if (cx > 0) tryPush(cx - 1, cy);
    if (cx < w - 1) tryPush(cx + 1, cy);
    if (cy > 0) tryPush(cx, cy - 1);
    if (cy < h - 1) tryPush(cx, cy + 1);
  }
  ctx.putImageData(imgData, 0, 0);
}

// Schneidet ein 17x6-Haustier-Spritesheet in Portrait-Icon, 8 Idle-Frames (Reihe 0),
// 16 Lauf-Frames (Reihe 1) und 17 Spezial-Magie-Frames (Reihe 5) mit fester Fußlinie!
function slicePetAllSheet(sheetImg, outSize = 48) {
  if (!sheetImg) return null;
  const cols = 17, rows = 6;
  const cellW = Math.floor(sheetImg.width / cols);
  const cellH = Math.floor(sheetImg.height / rows);

  const corner = cropToCanvas(sheetImg, 0, 0, 4, 4).getContext('2d').getImageData(0, 0, 1, 1).data;
  const extractRowCells = (rowIdx, count) => {
    const list = [];
    for (let c = 0; c < count; c++) {
      const sx = Math.round(c * (sheetImg.width / cols));
      const sy = Math.round(rowIdx * (sheetImg.height / rows));
      const cell = cropToCanvas(sheetImg, sx, sy, cellW, cellH);
      clearBorderBackground(cell.getContext('2d'), cellW, cellH, corner[0], corner[1], corner[2], corner[3]);
      list.push(cell);
    }
    return list;
  };

  const idleCells = extractRowCells(0, 8);
  const walkCells = extractRowCells(1, 16);
  const specCells = extractRowCells(5, 17);

  // Gemeinsame Körper-Bounding-Box über Stand- & Lauf-Frames messen (kein Größen-Springen!)
  let gMinX = cellW, gMaxX = 0, gMinY = cellH, gMaxY = 0;
  [...idleCells, ...walkCells].forEach((cell) => {
    const d = cell.getContext('2d').getImageData(0, 0, cellW, cellH).data;
    for (let y = 0; y < cellH; y++) {
      for (let x = 0; x < cellW; x++) {
        if (d[(y * cellW + x) * 4 + 3] > 20) {
          if (x < gMinX) gMinX = x;
          if (x > gMaxX) gMaxX = x;
          if (y < gMinY) gMinY = y;
          if (y > gMaxY) gMaxY = y;
        }
      }
    }
  });

  if (gMaxX <= gMinX || gMaxY <= gMinY) {
    gMinX = 4; gMaxX = cellW - 5; gMinY = 4; gMaxY = cellH - 5;
  }

  const bodyW = gMaxX - gMinX + 1;
  const bodyH = gMaxY - gMinY + 1;
  const centerX = (gMinX + gMaxX) / 2;

  // 1. Großes, scharfes Menü-/Shop-Portrait aus Frame 0
  const iconCanvas = document.createElement('canvas');
  iconCanvas.width = outSize;
  iconCanvas.height = outSize;
  const ictx = iconCanvas.getContext('2d');
  ictx.imageSmoothingEnabled = false;
  const iconScale = Math.min((outSize - 4) / bodyW, (outSize - 4) / bodyH);
  const idw = Math.round(bodyW * iconScale), idh = Math.round(bodyH * iconScale);
  ictx.drawImage(
    idleCells[0],
    gMinX, gMinY, bodyW, bodyH,
    Math.round((outSize - idw) / 2), Math.round((outSize - idh) / 2), idw, idh
  );

  // 2. Animierte Frames mit etwas Kopffreiheit oben (damit Blätter/Aura aus Reihe 5 nicht abgeschnitten werden!)
  const animScale = Math.min((outSize - 12) / bodyW, (outSize - 12) / bodyH);
  const destFootY = outSize - 3;
  const renderCell = (cell) => {
    const out = document.createElement('canvas');
    out.width = outSize;
    out.height = outSize;
    const octx = out.getContext('2d');
    octx.imageSmoothingEnabled = false;
    const dw = Math.round(cellW * animScale);
    const dh = Math.round(cellH * animScale);
    const dx = Math.round(outSize / 2 - centerX * animScale);
    const dy = Math.round(destFootY - (gMaxY + 1) * animScale);
    octx.drawImage(cell, 0, 0, cellW, cellH, dx, dy, dw, dh);
    return out;
  };

  return {
    icon: iconCanvas,
    idle: idleCells.map(renderCell),
    walk: walkCells.map(renderCell),
    special: specCells.map(renderCell)
  };
}

function buildPetSprites() {
  const petMappings = [
    { key: 'pet_salamander', img: RawImages.pet_sheet_fawn  }, // Welt 1: Farn-Kitz
    { key: 'pet_phoenix',    img: RawImages.pet_sheet_otter }, // Welt 2: Perlen-Otter
    { key: 'pet_owl',        img: RawImages.pet_sheet_ray   }, // Welt 3: Astral-Rochen
    { key: 'pet_griffin',    img: RawImages.pet_sheet_coon  }  // Welt 4: Kupfer-Waschbär
  ];

  petMappings.forEach(({ key, img }) => {
    const sliced = slicePetAllSheet(img, 48);
    if (sliced) {
      CutSprites[key] = sliced.icon;
      CutSprites[`${key}_idle`] = sliced.idle;
      CutSprites[`${key}_walk`] = sliced.walk;
      CutSprites[`${key}_special`] = sliced.special;
      CutSprites[`${key}_frames`] = sliced.walk;
    }
  });
}

function hexToRgb(hex) {
  const n = parseInt(hex.replace('#', ''), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

// Färbt ein bestehendes Tileset-Sprite unter Erhalt aller 16-Bit-Schattierungen & Konturen pixelgenau um
function twoToneTint(srcCanvas, darkHex, midHex, lightHex) {
  const w = srcCanvas ? srcCanvas.width : 32;
  const h = srcCanvas ? srcCanvas.height : 32;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');
  ctx.imageSmoothingEnabled = false;
  if (!srcCanvas) {
    ctx.fillStyle = midHex;
    ctx.fillRect(0, 0, w, h);
    return c;
  }
  ctx.drawImage(srcCanvas, 0, 0);
  try {
    const imgData = ctx.getImageData(0, 0, w, h);
    const d = imgData.data;
    const cDark = hexToRgb(darkHex);
    const cMid = hexToRgb(midHex);
    const cLight = hexToRgb(lightHex);

    for (let i = 0; i < d.length; i += 4) {
      if (d[i + 3] < 12) continue;
      const lum = (0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2]) / 255;
      const t = lum < 0.5 ? lum * 2 : (lum - 0.5) * 2;
      const a = lum < 0.5 ? cDark : cMid;
      const b = lum < 0.5 ? cMid : cLight;
      d[i]     = Math.round(a[0] + (b[0] - a[0]) * t);
      d[i + 1] = Math.round(a[1] + (b[1] - a[1]) * t);
      d[i + 2] = Math.round(a[2] + (b[2] - a[2]) * t);
    }
    ctx.putImageData(imgData, 0, 0);
  } catch (err) {
    console.warn('[Sprites] Tint-Fallback aktiv:', err);
  }
  return c;
}

// Erzeugt ein scharfes 32x32-Tile auf einem echten 16x16-Retro-Pixelraster (1 Einheit = 2x2 Pixel)
function createGrid16Canvas(drawFn) {
  const c = document.createElement('canvas');
  c.width = 32;
  c.height = 32;
  const ctx = c.getContext('2d');
  ctx.imageSmoothingEnabled = false;
  const p = (x, y, w, h, col) => {
    ctx.fillStyle = col;
    ctx.fillRect(x * 2, y * 2, w * 2, h * 2);
  };
  drawFn(p, ctx);
  return c;
}

// Erzeugt ein 36x44 großes 2.5D-Objekt (18x22 Pixelraster bei Scale 2) für Kakteen, Kristalltürme & Säulen
function createTallProp(rows, pal) {
  const c = document.createElement('canvas');
  c.width = 36;
  c.height = 44;
  const ctx = c.getContext('2d');
  ctx.imageSmoothingEnabled = false;
  drawPixelMatrix(ctx, rows, pal, 2);
  return c;
}

// Zeichnet ein kleines 16-Bit-Zahnrad auf ein bestehendes 32x32-Canvas
function stampPixelGear(canvas, cx, cy, outerCol, innerCol, holeCol) {
  const ctx = canvas.getContext('2d');
  const p = (dx, dy, w, h, col) => {
    ctx.fillStyle = col;
    ctx.fillRect((cx + dx) * 2, (cy + dy) * 2, w * 2, h * 2);
  };
  p(-1, -3, 2, 6, outerCol);
  p(-3, -1, 6, 2, outerCol);
  p(-2, -2, 4, 4, innerCol);
  p(-1, -1, 2, 2, holeCol);
}

function buildWorldBiomeSprites() {
  // === WELT 1: Klassischer grüner Wald & graues Kerker-Gewölbe (100 % unverändert!) ===
  const theme1 = {
    ground: CutSprites.tile_grass,
    tuft: CutSprites.tile_grass_tuft || CutSprites.tile_grass,
    detail: CutSprites.tile_flowers,
    path: CutSprites.tile_path,
    waterFrames: CutSprites.water_frames,
    bush: CutSprites.prop_bush_flw || CutSprites.prop_bush,
    rock: CutSprites.prop_rock,
    fence: CutSprites.prop_fence,
    tree: CutSprites.tree_green,
    treeAlt: CutSprites.tree_autumn || CutSprites.tree_green,
    house: CutSprites.house_blue,
    barrierLocked: CutSprites.ow_barrier_locked,
    barrierOpen: CutSprites.ow_barrier_open,

    dgFloor: CutSprites.dg_floor_main,
    dgCracked: CutSprites.dg_floor_cracked,
    dgOrnate: CutSprites.dg_floor_ornate,
    dgBrick: CutSprites.dg_wall_brick,
    dgMoss: CutSprites.dg_wall_moss,
    dgPillar: CutSprites.prop_pillar,
    dgPot: CutSprites.prop_pot,
    dgBones: CutSprites.prop_bones,
    dgGateOpen: CutSprites.gate_open,
    dgGateLocked: CutSprites.gate_locked
  };

  // === WELT 2: Sonnen-Wüste & Glühende Magma-Schmiede (Thermodynamik II) ===
  const w2Ground = createGrid16Canvas((p) => {
    p(0, 0, 16, 16, '#d99b52');
    p(2, 3, 4, 1, '#e8b36b'); p(9, 2, 5, 1, '#c4833b');
    p(1, 9, 5, 1, '#c4833b'); p(8, 10, 5, 1, '#e8b36b');
    p(4, 14, 6, 1, '#c4833b'); p(12, 6, 3, 1, '#e8b36b');
  });
  const w2Tuft = createGrid16Canvas((p, ctx) => {
    ctx.drawImage(w2Ground, 0, 0);
    p(3, 6, 4, 2, '#b8732e'); p(4, 5, 3, 1, '#f2c57c');
    p(10, 11, 3, 2, '#9e5e21'); p(11, 10, 2, 1, '#e8b36b');
  });
  const w2Detail = createGrid16Canvas((p, ctx) => {
    ctx.drawImage(w2Ground, 0, 0);
    // Trockenrisse + kleine Feuerblüte
    p(3, 4, 4, 1, '#9c5a22'); p(6, 5, 1, 3, '#9c5a22'); p(7, 7, 3, 1, '#9c5a22');
    p(10, 10, 3, 3, '#b91c1c'); p(11, 9, 1, 5, '#f97316'); p(9, 11, 5, 1, '#f97316'); p(11, 11, 1, 1, '#fef08a');
  });
  const w2Path = createGrid16Canvas((p) => {
    p(0, 0, 16, 16, '#8c4422');
    p(1, 1, 6, 6, '#b86236'); p(8, 1, 7, 6, '#ad592f');
    p(1, 8, 9, 7, '#ad592f'); p(11, 8, 4, 7, '#b86236');
    p(2, 2, 4, 1, '#cf7a4c'); p(9, 9, 3, 1, '#cf7a4c');
  });
  const w2LavaFrames = Array.from({ length: 8 }, (_, f) => createGrid16Canvas((p) => {
    p(0, 0, 16, 16, '#7f1d1d');
    p(1, 1, 14, 14, '#b91c1c');
    for (let y = 2; y < 14; y += 4) {
      const shift = (f + y) % 8;
      p(1 + shift, y, 5, 2, '#ea580c');
      p(2 + (shift % 6), y, 3, 1, '#facc15');
    }
    const bx = 3 + ((f * 3) % 9), by = 3 + ((7 - f) % 8);
    p(bx, by, 2, 2, '#fde047');
    if (f % 2 === 0) p(bx, by, 1, 1, '#ffffff');
  }));
  const w2Cactus = createTallProp([
    '.......RYYR.......',
    '......RYYYYR......',
    '......KGGGGK......',
    '.....KGLGGLGK.....',
    '.....KGLGGLGK..KK.',
    '.KK..KGLGGLGK.KGLK',
    'KGLK.KGLGGLGK.KGLK',
    'KGLK.KGLGGLGK.KGLK',
    'KGLK.KGLGGLGKKGLGK',
    'KGLKKKGLGGLGGGGGDK',
    '.KGGGGGLGGLGDDDDK.',
    '..KKKKGLGGLGKKKK..',
    '.....KGLGGLGK.....',
    '....SKGLGGLGKS....',
    '.....KGLGGLGK.....',
    '.....KGLGGLGK.....',
    '....SKGLGGLGKS....',
    '.....KGLGGLGK.....',
    '.....KGDGGDGK.....',
    '....KKGDDDDGKK....',
    '...BBBBBBBBBBBB...',
    '..................'
  ], { K: '#142918', D: '#166534', G: '#16a34a', L: '#4ade80', S: '#fef08a', R: '#e11d48', Y: '#fde047', B: '#a16228' });

  const w2Bush = createGrid16Canvas((p) => {
    p(3, 12, 10, 2, '#9c5a22');
    p(4, 6, 8, 6, '#7c2d12'); p(3, 8, 10, 4, '#9a3412');
    p(5, 5, 2, 2, '#f97316'); p(9, 6, 2, 2, '#f97316'); p(6, 8, 2, 2, '#fde047'); p(10, 9, 2, 2, '#ef4444');
  });
  const w2Fence = createGrid16Canvas((p) => {
    // Kupferne Wärmeleit-Rohrleitung mit Stützen
    p(2, 9, 3, 5, '#44403c'); p(11, 9, 3, 5, '#44403c');
    p(0, 6, 16, 4, '#9a3412'); p(0, 7, 16, 2, '#ea580c'); p(0, 7, 16, 1, '#fdba74');
    p(4, 5, 2, 6, '#78350f'); p(10, 5, 2, 6, '#78350f');
  });
  const w2BarrierLocked = createGrid16Canvas((p) => {
    p(1, 4, 3, 10, '#292524'); p(12, 4, 3, 10, '#292524');
    p(4, 6, 8, 6, '#991b1b'); p(4, 7, 8, 4, '#ea580c');
    p(6, 5, 4, 6, '#facc15'); p(7, 6, 2, 4, '#fef08a');
  });
  const w2BarrierOpen = createGrid16Canvas((p) => {
    p(1, 4, 3, 10, '#292524'); p(12, 4, 3, 10, '#292524');
    p(2, 5, 1, 2, '#ea580c'); p(13, 5, 1, 2, '#ea580c');
  });

  // Magma-Dungeon (2.5)
  const w2DgCracked = twoToneTint(CutSprites.dg_floor_cracked, '#140c0c', '#331d1d', '#5c342e');
  const w2CrCtx = w2DgCracked.getContext('2d');
  w2CrCtx.fillStyle = '#f97316'; w2CrCtx.fillRect(8, 12, 10, 2); w2CrCtx.fillRect(16, 14, 2, 10);
  w2CrCtx.fillStyle = '#fde047'; w2CrCtx.fillRect(12, 12, 4, 2);

  const w2DgMoss = twoToneTint(CutSprites.dg_wall_moss, '#170a0a', '#4a1815', '#872f23');
  const w2MsCtx = w2DgMoss.getContext('2d');
  w2MsCtx.fillStyle = '#ea580c'; w2MsCtx.fillRect(6, 10, 4, 12); w2MsCtx.fillRect(20, 8, 4, 14);
  w2MsCtx.fillStyle = '#fde047'; w2MsCtx.fillRect(8, 14, 2, 6);  w2MsCtx.fillRect(22, 12, 2, 6);

  const theme2 = {
    ground: w2Ground,
    tuft: w2Tuft,
    detail: w2Detail,
    path: w2Path,
    waterFrames: w2LavaFrames,
    bush: w2Bush,
    rock: twoToneTint(CutSprites.prop_rock, '#3b180e', '#8c3f23', '#d97742'),
    fence: w2Fence,
    tree: w2Cactus,
    treeAlt: w2Cactus,
    house: CutSprites.house_red,
    barrierLocked: w2BarrierLocked,
    barrierOpen: w2BarrierOpen,

    dgFloor: twoToneTint(CutSprites.dg_floor_main, '#140c0c', '#2e1b1b', '#4f2f2b'),
    dgCracked: w2DgCracked,
    dgOrnate: twoToneTint(CutSprites.dg_floor_ornate, '#29120c', '#7c2d12', '#f59e0b'),
    dgBrick: twoToneTint(CutSprites.dg_wall_brick, '#1a0a0a', '#541c18', '#993829'),
    dgMoss: w2DgMoss,
    dgPillar: twoToneTint(CutSprites.prop_pillar, '#1c0d0b', '#632419', '#f97316'),
    dgPot: twoToneTint(CutSprites.prop_pot, '#1c100d', '#57281c', '#fb923c'),
    dgBones: twoToneTint(CutSprites.prop_bones, '#29150e', '#7c2d12', '#fdba74'),
    dgGateOpen: twoToneTint(CutSprites.gate_open, '#1f0d09', '#6e2814', '#fb923c'),
    dgGateLocked: twoToneTint(CutSprites.gate_locked, '#1f0d09', '#7c2d12', '#facc15')
  };

  // === WELT 3: Sternen-Krater & Astral-Zitadelle (Kräfte I: Gravitation, Planeten, Federn) ===
  const w3Ground = createGrid16Canvas((p) => {
    p(0, 0, 16, 16, '#262342');
    p(2, 2, 3, 2, '#1e1b36'); p(10, 4, 4, 1, '#343059');
    p(4, 10, 4, 1, '#343059'); p(11, 12, 3, 2, '#1e1b36');
  });
  const w3Tuft = createGrid16Canvas((p, ctx) => {
    ctx.drawImage(w3Ground, 0, 0);
    // Kleiner Mondkrater
    p(5, 6, 6, 4, '#17142b'); p(6, 5, 4, 6, '#17142b');
    p(5, 5, 5, 1, '#433e70'); p(6, 7, 4, 2, '#1e1b36');
  });
  const w3Detail = createGrid16Canvas((p, ctx) => {
    ctx.drawImage(w3Ground, 0, 0);
    p(4, 5, 2, 2, '#38bdf8'); p(4, 5, 1, 1, '#ffffff');
    p(11, 10, 2, 2, '#c084fc'); p(11, 10, 1, 1, '#ffffff');
  });
  const w3Path = createGrid16Canvas((p) => {
    p(0, 0, 16, 16, '#1e293b');
    p(1, 1, 14, 14, '#334155');
    p(2, 2, 12, 12, '#475569');
    p(1, 1, 14, 1, '#38bdf8'); p(1, 14, 14, 1, '#0284c7');
  });
  const w3NebulaFrames = Array.from({ length: 8 }, (_, f) => createGrid16Canvas((p) => {
    p(0, 0, 16, 16, '#0f172a');
    p(1, 1, 14, 14, '#1e1b4b');
    for (let y = 2; y < 13; y += 4) {
      const shift = (f + y * 2) % 8;
      p(1 + shift, y, 5, 2, '#6d28d9');
      p(2 + ((shift + 2) % 7), y + 1, 4, 1, '#0ea5e9');
    }
    const sx = 3 + ((f * 5) % 10), sy = 2 + ((f * 3) % 10);
    p(sx, sy, 1, 1, '#ffffff');
    p(14 - sx, 13 - sy, 1, 1, '#67e8f9');
  }));
  const w3CrystalTower = createTallProp([
    '........KK........',
    '.......KWWK.......',
    '......KWLLCK......',
    '......KWLLCK......',
    '.....KWLLCCBK.....',
    '..KK.KWLLCCBK.....',
    '.KWWKKWLLCCBK..KK.',
    'KWMMCKWLPCCBK.KWWK',
    'KWMPPKWLPCCBKKWLCK',
    'KBMPPKWLPCCBKWLLCK',
    '.KBPPKWLLCCBKWLCCK',
    '.KBPPKLLLCCBKWLBCK',
    '..KBPKLLLCCBKKBBCK',
    '..KBBKCCLCCBKKBBK.',
    '...KKKCCBCCBKKBK..',
    '....KKCCBCCBKKK...',
    '....KBBBBBBBBBK...',
    '...KSSSSSSSSSSSK..',
    '..KSSSSSSSSSSSSSK.',
    '...KKKKKKKKKKKKK..',
    '..................',
    '..................'
  ], { K: '#0f172a', B: '#0369a1', C: '#06b6d4', L: '#67e8f9', W: '#ffffff', P: '#9333ea', M: '#e879f9', S: '#1e1b38' });

  const w3Bush = createGrid16Canvas((p) => {
    p(3, 12, 10, 2, '#17142b');
    p(6, 3, 4, 10, '#7e22ce'); p(7, 2, 2, 9, '#c084fc'); p(7, 3, 1, 4, '#ffffff');
    p(3, 7, 3, 6, '#0284c7'); p(4, 6, 2, 5, '#38bdf8');
    p(10, 6, 3, 7, '#0284c7'); p(10, 5, 2, 6, '#67e8f9');
  });
  const w3Fence = createGrid16Canvas((p) => {
    // Hooke'sche Schraubenfeder zwischen zwei Magnetpfosten
    p(1, 4, 2, 10, '#64748b'); p(13, 4, 2, 10, '#64748b');
    p(1, 4, 2, 2, '#38bdf8');  p(13, 4, 2, 2, '#38bdf8');
    for (let x = 3; x <= 11; x += 2) {
      p(x, 6, 1, 5, '#cbd5e1');
      p(x + 1, 5, 1, 2, '#f8fafc');
      p(x + 1, 10, 1, 2, '#94a3b8');
    }
  });
  const w3BarrierLocked = createGrid16Canvas((p) => {
    p(1, 3, 3, 11, '#334155'); p(12, 3, 3, 11, '#334155');
    p(2, 4, 1, 2, '#38bdf8');  p(13, 4, 1, 2, '#38bdf8');
    p(4, 6, 8, 1, '#22d3ee');  p(4, 9, 8, 1, '#c084fc'); p(4, 12, 8, 1, '#22d3ee');
    p(6, 7, 4, 4, '#e0f2fe');
  });
  const w3BarrierOpen = createGrid16Canvas((p) => {
    p(1, 3, 3, 11, '#334155'); p(12, 3, 3, 11, '#334155');
    p(2, 4, 1, 2, '#0284c7');  p(13, 4, 1, 2, '#0284c7');
  });

  // Astral-Dungeon (3.5)
  const w3DgCracked = twoToneTint(CutSprites.dg_floor_cracked, '#0b0f24', '#1d254d', '#3a498a');
  const w3CrCtx = w3DgCracked.getContext('2d');
  w3CrCtx.fillStyle = '#22d3ee'; w3CrCtx.fillRect(10, 10, 12, 2); w3CrCtx.fillRect(14, 12, 2, 10);

  const w3DgMoss = twoToneTint(CutSprites.dg_wall_moss, '#090d21', '#1e2759', '#4858a8');
  const w3MsCtx = w3DgMoss.getContext('2d');
  w3MsCtx.fillStyle = '#38bdf8'; w3MsCtx.fillRect(6, 12, 4, 8); w3MsCtx.fillRect(22, 10, 4, 10);
  w3MsCtx.fillStyle = '#e879f9'; w3MsCtx.fillRect(14, 8, 4, 8);

  const theme3 = {
    ground: w3Ground,
    tuft: w3Tuft,
    detail: w3Detail,
    path: w3Path,
    waterFrames: w3NebulaFrames,
    bush: w3Bush,
    rock: twoToneTint(CutSprites.prop_rock, '#13162e', '#353c6e', '#7c88c4'),
    fence: w3Fence,
    tree: w3CrystalTower,
    treeAlt: w3CrystalTower,
    house: twoToneTint(CutSprites.house_blue, '#111633', '#3b4994', '#a5b4fc'),
    barrierLocked: w3BarrierLocked,
    barrierOpen: w3BarrierOpen,

    dgFloor: twoToneTint(CutSprites.dg_floor_main, '#0b0f24', '#1b2247', '#354380'),
    dgCracked: w3DgCracked,
    dgOrnate: twoToneTint(CutSprites.dg_floor_ornate, '#0f172a', '#1d4ed8', '#67e8f9'),
    dgBrick: twoToneTint(CutSprites.dg_wall_brick, '#090d21', '#212b63', '#5162b5'),
    dgMoss: w3DgMoss,
    dgPillar: twoToneTint(CutSprites.prop_pillar, '#0f172a', '#2563eb', '#a5f3fc'),
    dgPot: twoToneTint(CutSprites.prop_pot, '#17153b', '#5b21b6', '#67e8f9'),
    dgBones: twoToneTint(CutSprites.prop_bones, '#1e1b4b', '#0284c7', '#e0f2fe'),
    dgGateOpen: twoToneTint(CutSprites.gate_open, '#0f172a', '#312e81', '#38bdf8'),
    dgGateLocked: twoToneTint(CutSprites.gate_locked, '#0f172a', '#4c1d95', '#67e8f9')
  };

  // === WELT 4: Antike Mechanik-Akademie & Goldenes Uhrwerk-Gewölbe (Kräfte II) ===
  const w4Ground = createGrid16Canvas((p) => {
    p(0, 0, 16, 16, '#8f8465');
    p(0, 7, 16, 1, '#786e52'); p(7, 0, 1, 8, '#786e52'); p(15, 8, 1, 8, '#786e52');
    p(1, 1, 5, 1, '#a39878');  p(9, 9, 5, 1, '#a39878');
    p(2, 5, 2, 1, '#657a44');  p(12, 13, 2, 1, '#657a44');
  });
  const w4Tuft = createGrid16Canvas((p, ctx) => {
    ctx.drawImage(w4Ground, 0, 0);
    p(3, 3, 10, 10, '#786e52'); p(4, 4, 8, 8, '#aba080'); p(5, 5, 6, 6, '#968b6c');
  });
  const w4Detail = createGrid16Canvas((p, ctx) => {
    ctx.drawImage(w4Ground, 0, 0);
    stampPixelGear(ctx.canvas, 8, 8, '#b45309', '#f59e0b', '#786e52');
  });
  const w4Path = createGrid16Canvas((p) => {
    p(0, 0, 16, 16, '#a8a29e');
    p(1, 1, 14, 14, '#e7e5e4');
    p(2, 2, 12, 12, '#d6d3d1');
    p(2, 2, 12, 1, '#fafaf9'); p(1, 0, 14, 1, '#b45309'); p(1, 15, 14, 1, '#b45309');
  });
  const w4AqueductFrames = Array.from({ length: 8 }, (_, f) => createGrid16Canvas((p) => {
    p(0, 0, 16, 16, '#d6d3d1');
    p(1, 1, 14, 14, '#0f766e');
    p(2, 2, 12, 12, '#0d9488');
    for (let y = 3; y < 13; y += 4) {
      const shift = (f + y) % 7;
      p(2 + shift, y, 4, 1, '#5eead4');
    }
  }));
  const w4PulleyColumn = createTallProp([
    '...KKKKKKKKKKKK...',
    '..KYYYYYYYYYYYYK..',
    '..KGGGGGGGGGGGGKKK',
    '...KWWWWMMWWWWKGYK',
    '....KMMMMMMMMK.KYK',
    '....KMWSMMSMDK..R.',
    '....KMWSMMSMDK..R.',
    '....KMWSMMSMDK..R.',
    '....KMWSMMSMDK..R.',
    '....KMWSMMSMDK..R.',
    '....KMWSMMSMDK.KRK',
    '....KMWSMMSMDK.KGK',
    '....KMWSMMSMDK.KKK',
    '....KMWSMMSMDK....',
    '....KMWSMMSMDK....',
    '....KMWSMMSMDK....',
    '....KMMMMMMMMK....',
    '...KWWWWMMWWWWK...',
    '..KGGGGGGGGGGGGK..',
    '..KDDDDDDDDDDDDK..',
    '..KKKKKKKKKKKKKK..',
    '..................'
  ], { K: '#292524', D: '#78716c', S: '#a8a29e', M: '#e7e5e4', W: '#ffffff', G: '#b45309', Y: '#facc15', R: '#78350f' });

  const w4GearProp = createGrid16Canvas((p, ctx) => {
    p(3, 12, 10, 3, '#57534e'); p(4, 11, 8, 2, '#a8a29e');
    stampPixelGear(ctx.canvas, 8, 7, '#92400e', '#f59e0b', '#292524');
    p(7, 6, 2, 2, '#fef08a');
  });
  const w4Fence = createGrid16Canvas((p) => {
    // Hebel- & Seilrollen-Geländer
    p(1, 5, 2, 9, '#d6d3d1'); p(13, 5, 2, 9, '#d6d3d1');
    p(0, 7, 16, 2, '#92400e'); p(0, 7, 16, 1, '#d97706');
    p(6, 5, 4, 5, '#b45309'); p(7, 6, 2, 3, '#fde047');
  });
  const w4BarrierLocked = createGrid16Canvas((p, ctx) => {
    p(1, 3, 2, 11, '#57534e'); p(13, 3, 2, 11, '#57534e');
    p(3, 7, 10, 2, '#78350f');
    stampPixelGear(ctx.canvas, 6, 8, '#92400e', '#facc15', '#292524');
    stampPixelGear(ctx.canvas, 10, 8, '#b45309', '#fde047', '#292524');
  });
  const w4BarrierOpen = createGrid16Canvas((p) => {
    p(1, 3, 2, 11, '#57534e'); p(13, 3, 2, 11, '#57534e');
    p(1, 4, 2, 2, '#facc15');  p(13, 4, 2, 2, '#facc15');
  });

  // Uhrwerk-Dungeon (4.5)
  const w4DgCracked = twoToneTint(CutSprites.dg_floor_cracked, '#241a10', '#523c24', '#8c6b43');
  stampPixelGear(w4DgCracked, 8, 8, '#92400e', '#d97706', '#241a10');

  const w4DgMoss = twoToneTint(CutSprites.dg_wall_moss, '#21170d', '#5c4326', '#ab8350');
  stampPixelGear(w4DgMoss, 8, 8, '#92400e', '#facc15', '#21170d');

  const theme4 = {
    ground: w4Ground,
    tuft: w4Tuft,
    detail: w4Detail,
    path: w4Path,
    waterFrames: w4AqueductFrames,
    bush: w4GearProp,
    rock: twoToneTint(CutSprites.prop_rock, '#44403c', '#a8a29e', '#f5f5f4'),
    fence: w4Fence,
    tree: w4PulleyColumn,
    treeAlt: w4PulleyColumn,
    house: twoToneTint(CutSprites.house_red, '#3b2816', '#9e7b56', '#fef3c7'),
    barrierLocked: w4BarrierLocked,
    barrierOpen: w4BarrierOpen,

    dgFloor: twoToneTint(CutSprites.dg_floor_main, '#241a10', '#4f3a22', '#82633e'),
    dgCracked: w4DgCracked,
    dgOrnate: twoToneTint(CutSprites.dg_floor_ornate, '#453018', '#b48a58', '#fef3c7'),
    dgBrick: twoToneTint(CutSprites.dg_wall_brick, '#21170d', '#634727', '#b58952'),
    dgMoss: w4DgMoss,
    dgPillar: twoToneTint(CutSprites.prop_pillar, '#291d10', '#92622a', '#fde047'),
    dgPot: twoToneTint(CutSprites.prop_pot, '#291a0c', '#854d0e', '#facc15'),
    dgBones: w4GearProp,
    dgGateOpen: twoToneTint(CutSprites.gate_open, '#261a0d', '#855828', '#fde047'),
    dgGateLocked: twoToneTint(CutSprites.gate_locked, '#261a0d', '#92400e', '#facc15')
  };

  CutSprites.worldThemes = { 1: theme1, 2: theme2, 3: theme3, 4: theme4 };
}

function buildSublevelBossSprites() {
  const mkBossFrame = (rows, pal) => {
    const c = document.createElement('canvas');
    c.width = 48;
    c.height = 48;
    const ctx = c.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    // 16x16 Matrix mal Faktor 3 = gestochen scharfe 48x48 Pixel (exakt wie das Phantom!)
    drawPixelMatrix(ctx, rows, pal, 3);
    return c;
  };

  // Neutrales Graustufen-Template -> wird danach für Welt 1, 2, 3 und 4 exakt per twoToneTint eingefärbt!
  const basePal = { K: '#111827', D: '#4b5563', M: '#9ca3af', L: '#f3f4f6', W: '#ffffff' };

  // Unterlevel .2: Runen-Golem (massiver Wächter mit pulsierendem Energiekern)
  CutSprites.mob_subboss_golem_frames = [
    mkBossFrame([
      '....KKKKKKKK....',
      '...KDDDDDDDDK...',
      '..KDDMMMMMMDDK..',
      '..KDMKWWWWKMDK..',
      '..KDDMMMMMMDDK..',
      '.KKDDDDDDDDDDKK.',
      'KDDDMMKWWKMMDDDK',
      'KDDMMMWWWWMMMDDK',
      'KDDDMMKWWKMMDDDK',
      'KDDDDDDDDDDDDDDK',
      '.KKDDDDDDDDDDKK.',
      '..KDDDK..KDDDK..',
      '..KDDDK..KDDDK..',
      '..KKKK....KKKK..',
      '................',
      '................'
    ], basePal),
    mkBossFrame([
      '................',
      '....KKKKKKKK....',
      '...KDDDDDDDDK...',
      '..KDDMMMMMMDDK..',
      '..KDMKWWWWKMDK..',
      '.KKDDMMMMMMDDKK.',
      'KDDDMMKWWKMMDDDK',
      'KDDMMMWLLWMMMDDK',
      'KDDDMMKWWKMMDDDK',
      'KDDDDDDDDDDDDDDK',
      '.KKDDDDDDDDDDKK.',
      '..KDDDK..KDDDK..',
      '...KKKK..KKKK...',
      '................',
      '................',
      '................'
    ], basePal)
  ];
  CutSprites.mob_subboss_golem = CutSprites.mob_subboss_golem_frames[0];

  // Unterlevel .3: Schwingen-Wächter (schwebender Gargoyle mit ausgebreiteten Flügeln)
  CutSprites.mob_subboss_gargoyle_frames = [
    mkBossFrame([
      '.KK..........KK.',
      'KDDK..KKKK..KDDK',
      'KDMDKKDDDDKKDMDK',
      'KDMMDMMWWMMDMMDK',
      'KDDMDMKWWKMDMDDK',
      '.KDDMMMMMMMMDDK.',
      '..KKDDMWWMDDKK..',
      '...KDDMMMMDDK...',
      '...KDDDDDDDDK...',
      '....KDDKKDDK....',
      '....KDK..KDK....',
      '....KK....KK....',
      '................',
      '................',
      '................',
      '................'
    ], basePal),
    mkBossFrame([
      '................',
      '......KKKK......',
      '.KK..KDDDDK..KK.',
      'KDDKKMMWWMMKKDDK',
      'KDMMDmkWWkmDMMDK'.replace('mk', 'MK').replace('km', 'KM'),
      'KDDMMMMMMMMMMDDK',
      '.KKDDDMWWMDDDKK.',
      '..KKDDMMMMDDKK..',
      '...KDDDDDDDDK...',
      '....KDDKKDDK....',
      '.....KK..KK.....',
      '................',
      '................',
      '................',
      '................',
      '................'
    ], basePal)
  ];
  CutSprites.mob_subboss_gargoyle = CutSprites.mob_subboss_gargoyle_frames[0];

  // Unterlevel .4: Kronen-Archon (gekrönter Erz-Wächter vor dem großen Boss-Dungeon)
  CutSprites.mob_subboss_archon_frames = [
    mkBossFrame([
      '..K..K....K..K..',
      '..KK.KK..KK.KK..',
      '..KLLKKKKKKLLK..',
      '...KDDDDDDDDK...',
      '...KDKWWWWKDK...',
      '..KDDDMMMMDDDK..',
      '.KDDMMMMMMMMDDK.',
      '.KDDMMWWWWMMDDK.',
      '.KDDMMMMMMMMDDK.',
      '..KDDDDDDDDDDK..',
      '..KDDDDDDDDDDK..',
      '...KDDKDDKDDK...',
      '...KDK.KK.KDK...',
      '....K......K....',
      '................',
      '................'
    ], basePal),
    mkBossFrame([
      '................',
      '..K..K....K..K..',
      '..KK.KK..KK.KK..',
      '..KWWKKKKKKWWK..',
      '...KDDDDDDDDK...',
      '...KDKWWWWKDK...',
      '..KDDDMMMMDDDK..',
      '.KDDMMMMMMMMDDK.',
      '.KDDMMWLLWMMDDK.',
      '.KDDMMMMMMMMDDK.',
      '..KDDDDDDDDDDK..',
      '...KDDKDDKDDK...',
      '....K..KK..K....',
      '................',
      '................',
      '................'
    ], basePal)
  ];
  CutSprites.mob_subboss_archon = CutSprites.mob_subboss_archon_frames[0];
}

// Schneidet eine Kreatur aus dem 10x3-Bogen (preview.png) frei, entfernt den dunklen Hintergrund
// und erzeugt automatisch 6 flüssige Animations-Frames (walk / float / slime)!
function extractAnimatedCreature(sheetImg, col, row, targetSize = 44, style = 'walk') {
  const cols = 10, rows = 3;
  const cellW = sheetImg.width / cols;
  const cellH = sheetImg.height / rows;

  const sx = Math.round(col * cellW);
  const sy = Math.round(row * cellH);
  const sw = Math.round(cellW);
  const sh = Math.round(cellH);

  // 1. Zelle ausschneiden & Hintergrundfarbe aus Ecke (0,0) des Bogens ermitteln
  const raw = cropToCanvas(sheetImg, sx, sy, sw, sh);
  const rctx = raw.getContext('2d');

  const cornerSample = cropToCanvas(sheetImg, 0, 0, 4, 4).getContext('2d').getImageData(0, 0, 1, 1).data;
  const bgR = cornerSample[0], bgG = cornerSample[1], bgB = cornerSample[2];

  const imgData = rctx.getImageData(0, 0, sw, sh);
  const d = imgData.data;

  let minX = sw, maxX = 0, minY = sh, maxY = 0;

  for (let y = 0; y < sh; y++) {
    for (let x = 0; x < sw; x++) {
      const i = (y * sw + x) * 4;
      if (d[i + 3] < 15) continue;
      const distBg = Math.abs(d[i] - bgR) + Math.abs(d[i + 1] - bgG) + Math.abs(d[i + 2] - bgB);
      if (distBg <= 26) {
        // Dunklen Hintergrund komplett transparent schalten
        d[i + 3] = 0;
      } else {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }
  rctx.putImageData(imgData, 0, 0);

  if (maxX <= minX || maxY <= minY) {
    minX = 4; maxX = sw - 4; minY = 4; maxY = sh - 4;
  }

  const cropW = maxX - minX + 1;
  const cropH = maxY - minY + 1;
  const trimmed = cropToCanvas(raw, minX, minY, cropW, cropH);

  // 2. Aus dem freigestellten Sprite 6 lebendige Retro-Animations-Frames berechnen
  const numFrames = 6;
  const frames = [];
  const pad = 4;
  const maxDraw = targetSize - pad * 2;
  const baseScale = Math.min(maxDraw / cropW, maxDraw / cropH);
  const baseW = cropW * baseScale;
  const baseH = cropH * baseScale;

  for (let f = 0; f < numFrames; f++) {
    const phase = (f / numFrames) * Math.PI * 2;
    const c = document.createElement('canvas');
    c.width = targetSize;
    c.height = targetSize;
    const ctx = c.getContext('2d');
    ctx.imageSmoothingEnabled = false;

    let scaleX = 1, scaleY = 1, bobY = 0, leanPx = 0;

    if (style === 'float') {
      // Schweben & leichtes Atmen für Geister, Fledermaus, Irrlicht, Beholder
      bobY = Math.sin(phase) * 2.6;
      scaleX = 1 + Math.sin(phase) * 0.03;
      scaleY = 1 - Math.sin(phase) * 0.03;
    } else if (style === 'slime') {
      // Elastisches Hüpfen & Stauchen für Schleime, Kaktus & Pilz
      const bounce = Math.max(0, Math.sin(phase));
      bobY = -bounce * 2.5;
      scaleX = 1 - Math.sin(phase) * 0.08;
      scaleY = 1 + Math.sin(phase) * 0.09;
    } else {
      // Lebendiger 2-Bein-/Monster-Schritt mit Hüpfer & Oberkörper-Neigung
      bobY = -Math.abs(Math.sin(phase)) * 2.2;
      scaleX = 1 + Math.cos(phase * 2) * 0.035;
      scaleY = 1 - Math.cos(phase * 2) * 0.035;
      leanPx = Math.round(Math.sin(phase) * 1.4);
    }

    const dw = Math.round(baseW * scaleX);
    const dh = Math.round(baseH * scaleY);
    const dx = Math.round((targetSize - dw) / 2);
    const footY = targetSize - 2;
    const dy = Math.round(footY - dh + bobY);

    if (leanPx !== 0) {
      // Obere Hälfte neigt sich leicht im Schritttakt, Füße bleiben stabil am Boden!
      const splitSrcY = Math.floor(cropH * 0.55);
      const splitDstH = Math.round(dh * 0.55);
      ctx.drawImage(trimmed, 0, 0, cropW, splitSrcY, dx + leanPx, dy, dw, splitDstH);
      ctx.drawImage(trimmed, 0, splitSrcY, cropW, cropH - splitSrcY, dx, dy + splitDstH, dw, dh - splitDstH);
    } else {
      ctx.drawImage(trimmed, 0, 0, cropW, cropH, dx, dy, dw, dh);
    }

    frames.push(c);
  }

  return frames;
}

// Alle 28 benötigten Kreaturen aus preview.png eindeutig auf die 4 Welten verteilt (keine Dopplungen!)
const WORLD_CREATURE_ROSTER = {
  1: {
    // Sommerwald
    bomberplant:      { col: 7, row: 0, style: 'slime', name: 'Grimm-Pilz' },
    pinkslime:        { col: 0, row: 0, style: 'slime', name: 'Wald-Schleim' },
    pinkbat:          { col: 1, row: 0, style: 'walk',  name: 'Goblin-Späher' },
    spider:           { col: 6, row: 0, style: 'walk',  name: 'Wald-Tarantel' },
    spinner:          { col: 3, row: 2, style: 'walk',  name: 'Wurzel-Schrat' },
    phantom:          { col: 6, row: 1, style: 'walk',  name: 'Keulen-Troll' },
    subboss_golem:    { col: 0, row: 1, style: 'walk',  name: 'Werwolf-Alpha' },
    subboss_gargoyle: { col: 8, row: 1, style: 'walk',  name: 'Schuppen-Wächter' },
    subboss_archon:   { col: 4, row: 0, style: 'walk',  name: 'Ork-Häuptling' }
  },
  2: {
    // Sonnenwüste & Magma
    bomberplant:      { col: 9, row: 2, style: 'slime', name: 'Dornen-Kaktus' },
    pinkslime:        { col: 2, row: 1, style: 'slime', name: 'Magma-Schleim' },
    pinkbat:          { col: 8, row: 2, style: 'walk',  name: 'Glut-Salamander' },
    spider:           { col: 1, row: 2, style: 'walk',  name: 'Wüsten-Skorpion' },
    spinner:          { col: 5, row: 1, style: 'walk',  name: 'Sand-Mumie' },
    phantom:          { col: 8, row: 0, style: 'float', name: 'Flammen-Imp' },
    subboss_golem:    { col: 0, row: 2, style: 'walk',  name: 'Glutkern-Golem' },
    subboss_gargoyle: { col: 4, row: 1, style: 'walk',  name: 'Asche-Hexer' },
    subboss_archon:   { col: 7, row: 1, style: 'float', name: 'Schatten-Schnitter' }
  },
  3: {
    // Sternenkrater & Gravitation
    bomberplant:      { col: 5, row: 2, style: 'slime', name: 'Frost-Wächter' },
    pinkslime:        { col: 2, row: 2, style: 'float', name: 'Astral-Irrlicht' },
    pinkbat:          { col: 5, row: 0, style: 'float', name: 'Nacht-Schwinge' },
    spider:           { col: 3, row: 0, style: 'walk',  name: 'Krater-Wiedergänger' },
    spinner:          { col: 9, row: 0, style: 'float', name: 'Äther-Gespenst' },
    phantom:          { col: 3, row: 1, style: 'walk',  name: 'Krater-Schütze' },
    subboss_golem:    { col: 4, row: 2, style: 'walk',  name: 'Sternen-Yeti' },
    subboss_gargoyle: { col: 9, row: 1, style: 'float', name: 'Sphären-Auge' },
    subboss_archon:   { col: 4, row: 1, style: 'float', name: 'Kosmos-Lich' }
  },
  4: {
    // Mechanik-Akademie & Uhrwerk
    bomberplant:      { col: 1, row: 1, style: 'slime', name: 'Beiß-Truhe (Mimic)' },
    pinkslime:        { col: 7, row: 2, style: 'walk',  name: 'Panzer-Krabbe' },
    pinkbat:          { col: 2, row: 0, style: 'walk',  name: 'Schild-Skelett' },
    spider:           { col: 6, row: 2, style: 'walk',  name: 'Uhrwerk-Korsar' },
    spinner:          { col: 3, row: 1, style: 'walk',  name: 'Pfeil-Automaton' },
    phantom:          { col: 1, row: 1, style: 'walk',  name: 'Schatz-Mimic' },
    subboss_golem:    { col: 2, row: 0, style: 'walk',  name: 'Eisen-Wächter' },
    subboss_gargoyle: { col: 8, row: 1, style: 'walk',  name: 'Klingen-Reptil' },
    subboss_archon:   { col: 0, row: 2, style: 'walk',  name: 'Koloss-Konstrukt' }
  }
};

function buildWorldEnemyVariants() {
  CutSprites.worldMobFrames = { 1: {}, 2: {}, 3: {}, 4: {} };
  CutSprites.worldMobIcon   = { 1: {}, 2: {}, 3: {}, 4: {} };
  CutSprites.worldMobNames  = { 1: {}, 2: {}, 3: {}, 4: {} };

  const sheet = RawImages.creatures_sheet;
  const subBossKeys = ['phantom', 'subboss_golem', 'subboss_gargoyle', 'subboss_archon'];

  if (sheet) {
    // Cache, damit dieselbe Zelle (col,row,size) nur einmal ausgeschnitten wird
    const cellCache = {};
    [1, 2, 3, 4].forEach((wId) => {
      const roster = WORLD_CREATURE_ROSTER[wId];
      Object.entries(roster).forEach(([slotKey, cfg]) => {
        const size = subBossKeys.includes(slotKey) ? 54 : 44;
        const cacheKey = `${cfg.col}_${cfg.row}_${size}_${cfg.style}`;
        if (!cellCache[cacheKey]) {
          cellCache[cacheKey] = extractAnimatedCreature(sheet, cfg.col, cfg.row, size, cfg.style);
        }
        CutSprites.worldMobFrames[wId][slotKey] = cellCache[cacheKey];
        CutSprites.worldMobIcon[wId][slotKey]   = cellCache[cacheKey][0];
        CutSprites.worldMobNames[wId][slotKey]  = cfg.name;
      });
    });
    return;
  }

  // Fallback, falls preview.png noch nicht im assets/-Ordner liegt
  ['bomberplant', 'pinkslime', 'pinkbat', 'spider', 'spinner', 'phantom'].forEach((key) => {
    const base = CutSprites[`mob_${key}_frames`];
    if (!base) return;
    [1, 2, 3, 4].forEach((wId) => {
      CutSprites.worldMobFrames[wId][key] = base;
      CutSprites.worldMobIcon[wId][key]   = base[0];
    });
  });
}

// Stellt ein Einzelbild (z. B. das Zelt von außen) mit einfarbigem Hintergrund sauber frei
function extractCleanSprite(img, sx, sy, sw, sh, targetW, targetH, tolerance = 38) {
  if (!img) return null;
  const raw = cropToCanvas(img, sx, sy, sw, sh);
  const rctx = raw.getContext('2d');
  const corner = cropToCanvas(img, 0, 0, 4, 4).getContext('2d').getImageData(0, 0, 1, 1).data;
  const bgR = corner[0], bgG = corner[1], bgB = corner[2], bgA = corner[3];

  const imgData = rctx.getImageData(0, 0, sw, sh);
  const d = imgData.data;
  let minX = sw, maxX = 0, minY = sh, maxY = 0;

  for (let y = 0; y < sh; y++) {
    for (let x = 0; x < sw; x++) {
      const i = (y * sw + x) * 4;
      if (d[i + 3] < 15) continue;
      if (bgA > 20) {
        const dist = Math.abs(d[i] - bgR) + Math.abs(d[i + 1] - bgG) + Math.abs(d[i + 2] - bgB);
        if (dist <= tolerance) {
          d[i + 3] = 0;
          continue;
        }
      }
      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;
    }
  }
  rctx.putImageData(imgData, 0, 0);
  if (maxX <= minX || maxY <= minY) return cropToCanvas(raw, 0, 0, sw, sh, targetW, targetH);

  const cw = maxX - minX + 1, ch = maxY - minY + 1;
  const trimmed = cropToCanvas(raw, minX, minY, cw, ch);

  const out = document.createElement('canvas');
  out.width = targetW;
  out.height = targetH;
  const octx = out.getContext('2d');
  octx.imageSmoothingEnabled = false;
  const scale = Math.min((targetW - 4) / cw, (targetH - 4) / ch);
  const dw = Math.round(cw * scale), dh = Math.round(ch * scale);
  octx.drawImage(trimmed, Math.round((targetW - dw) / 2), targetH - dh - 1, dw, dh);
  return out;
}

// Schneidet aus einem 3x4-Charakter-Sheet (12 Bewegungsbilder) eine komplette Reihe (Standard: Reihe 0 = Frontalansicht)
// mit gemeinsamer Fußlinie & festem Maßstab aus, damit die Arbeits-Animation butterweich ohne Zittern läuft!
// Schneidet die oberen 3 Reihen (0 = Frontal, 1 = Links-Profil, 2 = Rechts-Profil) eines 3x4-Bogens
// mit einheitlicher Fußlinie aus und baut eine natürliche, abwechslungsreiche 10-Frame-Sequenz!
function buildRichNpcFrames(sheetImg, turnRow = 1, targetW = 52, targetH = 56, tolerance = 35) {
  if (!sheetImg) return null;
  const cols = 3, rows = 4;
  const cellW = Math.floor(sheetImg.width / cols);
  const cellH = Math.floor(sheetImg.height / rows);

  const corner = cropToCanvas(sheetImg, 0, 0, 4, 4).getContext('2d').getImageData(0, 0, 1, 1).data;
  const bgR = corner[0], bgG = corner[1], bgB = corner[2], bgA = corner[3];

  const rowsToUse = [0, 1, 2]; // Reihe 0 (frontal), Reihe 1 (links), Reihe 2 (rechts)
  const grid = {};
  let gMinX = cellW, gMaxX = 0, gMinY = cellH, gMaxY = 0;

  rowsToUse.forEach((r) => {
    grid[r] = [];
    for (let col = 0; col < cols; col++) {
      const cell = cropToCanvas(sheetImg, col * cellW, r * cellH, cellW, cellH);
      const cctx = cell.getContext('2d');
      const imgData = cctx.getImageData(0, 0, cellW, cellH);
      const d = imgData.data;

      for (let y = 0; y < cellH; y++) {
        for (let x = 0; x < cellW; x++) {
          const i = (y * cellW + x) * 4;
          if (d[i + 3] < 15) continue;
          if (bgA > 20) {
            const dist = Math.abs(d[i] - bgR) + Math.abs(d[i + 1] - bgG) + Math.abs(d[i + 2] - bgB);
            if (dist <= tolerance) {
              d[i + 3] = 0;
              continue;
            }
          }
          if (x < gMinX) gMinX = x;
          if (x > gMaxX) gMaxX = x;
          if (y < gMinY) gMinY = y;
          if (y > gMaxY) gMaxY = y;
        }
      }
      cctx.putImageData(imgData, 0, 0);
      grid[r].push(cell);
    }
  });

  if (gMaxX <= gMinX || gMaxY <= gMinY) {
    gMinX = 0; gMaxX = cellW - 1; gMinY = 0; gMaxY = cellH - 1;
  }

  const unionW = gMaxX - gMinX + 1;
  const unionH = gMaxY - gMinY + 1;
  const scale = Math.min((targetW - 4) / unionW, (targetH - 4) / unionH);
  const dw = Math.round(unionW * scale);
  const dh = Math.round(unionH * scale);
  const dx = Math.round((targetW - dw) / 2);
  const dy = targetH - dh - 1;

  // Hilfsfunktion: Erzeugt einen Frame (optional mit minimalem Atem-/Arbeits-Federn dyOff / stretchY)
  const makeFrame = (r, c, dyOff = 0, stretchY = 0) => {
    const out = document.createElement('canvas');
    out.width = targetW;
    out.height = targetH;
    const octx = out.getContext('2d');
    octx.imageSmoothingEnabled = false;
    octx.drawImage(
      grid[r][c],
      gMinX, gMinY, unionW, unionH,
      dx, dy + dyOff - stretchY, dw, dh + stretchY
    );
    return out;
  };

  const frontIdle   = makeFrame(0, 0, 0, 0);   // Frontal Ruhepose
  const frontBreath = makeFrame(0, 2, 0, 1);   // Sanftes Einatmen frontal
  const frontPrep   = makeFrame(0, 0, 1, -1);  // Leichtes Ausholen
  const frontAct    = makeFrame(0, 1, 0, 0);   // Hauptaktion frontal (Trank heben / Hämmern / Tuch zeigen)
  const frontActHold= makeFrame(0, 1, 0, 1);   // Aktion kurz halten
  const sideIdle    = makeFrame(turnRow, 0, 0, 0); // Kurz zum Regal/Tresen drehen
  const sideAct     = makeFrame(turnRow, 1, 0, 0); // Seitlich arbeiten / prüfen

  // 10-teilige natürliche Schleife statt starrem 2-Bild-Blinken:
  // Ruhe -> Atmen -> Ausholen -> Aktion (gehalten) -> Ruhe -> kurzer Blick zur Seite + Aktion -> zurück nach vorn
  return {
    portrait: frontAct,
    talkPose: frontAct,
    frames: [
      frontIdle,
      frontBreath,
      frontIdle,
      frontPrep,
      frontAct,
      frontActHold,
      frontIdle,
      sideIdle,
      sideAct,
      sideIdle
    ]
  };
}

function buildMerchantAndTentSprites() {
  CutSprites.tent_bg = RawImages.tent_int_png || RawImages.tent_int_jpg || null;

  if (RawImages.tent_ext) {
    CutSprites.tent_exterior = extractCleanSprite(
      RawImages.tent_ext, 0, 0, RawImages.tent_ext.width, RawImages.tent_ext.height, 68, 68, 45
    );
  } else {
    CutSprites.tent_exterior = createGrid16Canvas((p) => {
      p(2, 7, 12, 8, '#991b1b'); p(4, 7, 2, 8, '#f59e0b'); p(10, 7, 2, 8, '#f59e0b');
      p(1, 5, 14, 3, '#b91c1c'); p(3, 3, 10, 3, '#f59e0b'); p(5, 1, 6, 2, '#dc2626');
      p(6, 9, 4, 6, '#1c1917');  p(7, 8, 2, 1, '#fde047');
    });
  }

  // turnRow bestimmt, in welche Richtung sich der Händler zwischendurch zu seinen Waren dreht (1 = links, 2 = rechts)
  const npcSheets = [
    { key: 'npc_alchemist',    img: RawImages.npc_peddler,        turnRow: 2 }, // Dreht sich ab und zu nach rechts zum Trank-Tisch
    { key: 'npc_chronos',      img: RawImages.npc_potter,         turnRow: 1 }, // Dreht sich ab und zu nach links zu den Sanduhren
    { key: 'npc_blacksmith',   img: RawImages.npc_boatbuilder,    turnRow: 2 }, // Hämmert frontal & prüft rechts die Rüstungen
    { key: 'npc_cartographer', img: RawImages.npc_cloth_merchant, turnRow: 1 }  // Prüft links das Regal & zeigt vorne die Karte
  ];

  npcSheets.forEach(({ key, img, turnRow }) => {
    const built = buildRichNpcFrames(img, turnRow, 52, 56);
    if (built) {
      CutSprites[key] = built.portrait;
      CutSprites[`${key}_talk`] = built.talkPose;
      CutSprites[`${key}_frames`] = built.frames;
    }
  });
}

export function preloadAllAssets() {
  if (loadPromise) return loadPromise;

  loadPromise = (async () => {
    const entries = await Promise.all(
      Object.entries(ASSET_FILES).map(async ([key, url]) => [key, await loadSingleImage(url)])
    );
    entries.forEach(([k, img]) => { RawImages[k] = img; });
    buildCutSprites();
    return true;
  })();

  return loadPromise;
}

function buildCutSprites() {
  // 1. HELDEN-OUTFITS
  ['mage', 'knight', 'astro', 'royal'].forEach((outfitId) => {
    const sheet = RawImages['char_' + outfitId];
    if (!sheet) return;
    CutSprites[`hero_${outfitId}_idle`] = [];
    for (let f = 0; f < 6; f++) CutSprites[`hero_${outfitId}_idle`].push(cropToCanvas(sheet, f * 56, 0, 56, 56, 52, 52));
    CutSprites[`hero_${outfitId}_attack`] = [];
    for (let f = 0; f < 6; f++) CutSprites[`hero_${outfitId}_attack`].push(cropToCanvas(sheet, f * 56, 56, 56, 56, 52, 52));
    CutSprites[`hero_${outfitId}_run`] = [];
    for (let f = 0; f < 8; f++) CutSprites[`hero_${outfitId}_run`].push(cropToCanvas(sheet, f * 56, 112, 56, 56, 52, 52));
    CutSprites[`portrait_${outfitId}`] = cropToCanvas(sheet, 10, 6, 36, 36, 64, 64);
  });

  // 2A. DIE 4 GROSSEN CHAMPIONS (NUR BOSS-DUNGEON!)
  const bossDungeonEnemies = [
    { key: 'colossus', walkImg: RawImages.colossus_walk, walkN: 8, atkImg: RawImages.colossus_atk, atkN: 12, targetH: 52, box: 96 },
    { key: 'queen',    walkImg: RawImages.queen_walk,    walkN: 8, atkImg: RawImages.queen_atk,    atkN: 12, targetH: 64, box: 112 },
    { key: 'crab',     walkImg: RawImages.crab_walk,     walkN: 8, atkImg: RawImages.crab_atk,     atkN: 8,  targetH: 30, box: 84 },
    { key: 'satyr',    walkImg: RawImages.satyr_walk,    walkN: 8, atkImg: RawImages.satyr_atk,    atkN: 8,  targetH: 58, box: 104 }
  ];
  bossDungeonEnemies.forEach(({ key, walkImg, walkN, atkImg, atkN, targetH, box }) => {
    const walkFrames = sliceExactStrip(walkImg, walkN, targetH, box);
    const atkFrames  = sliceExactStrip(atkImg, atkN, Math.round(targetH * 1.08), box);
    if (walkFrames) { CutSprites[`enemy_${key}_walk`] = walkFrames; CutSprites[`enemy_${key}`] = walkFrames[0]; }
    if (atkFrames)  { CutSprites[`enemy_${key}_attack`] = atkFrames; }
  });

  // 2B. DIE 6 NEUEN AUSSENWELT-MONSTER (16x16 Spritesheets -> scharf auf 40x40 bzw. 46x46 für Phantom!)
  const owMobs = [
    { key: 'bomberplant', img: RawImages.mob_bomberplant, row: 0, count: 6, size: 40 },
    { key: 'pinkslime',   img: RawImages.mob_pinkslime,   row: 2, count: 6, size: 38 },
    { key: 'pinkbat',     img: RawImages.mob_pinkbat,     row: 3, count: 5, size: 40 },
    { key: 'spider',      img: RawImages.mob_spider,      row: 2, count: 4, size: 40 },
    { key: 'spinner',     img: RawImages.mob_spinner,     row: 2, count: 8, size: 40 },
    { key: 'phantom',     img: RawImages.mob_phantom,     row: 0, count: 6, size: 48 }
  ];
  owMobs.forEach(({ key, img, row, count, size }) => {
    const frames = sliceGrid16Row(img, row, 0, count, size);
    if (frames && frames.length) {
      CutSprites[`mob_${key}_frames`] = frames;
      CutSprites[`mob_${key}`] = frames[0];
    }
  });

  // 3. EISENSCHLÜSSEL & GOLDENER BOSS-SCHLÜSSEL (für das Boss-Dungeon-Level!)
  if (RawImages.iron_key)   CutSprites.key_iron   = cropToCanvas(RawImages.iron_key, 0, 0, RawImages.iron_key.width, RawImages.iron_key.height, 22, 34);
  if (RawImages.golden_key) CutSprites.key_golden = cropToCanvas(RawImages.golden_key, 0, 0, RawImages.golden_key.width, RawImages.golden_key.height, 24, 36);

  // 4. OVERWORLD-TILES + NATÜRLICHE DORNENRANK-SPERRE (statt Kerkertor im Wald!)
  CutSprites.tile_grass = buildCleanGrassTile('#5d8f2a', '#689c30', '#517d23');
  CutSprites.ow_barrier_locked = buildOverworldThornBarrier(false);
  CutSprites.ow_barrier_open   = buildOverworldThornBarrier(true);

  if (RawImages.overworld) {
    const ow = RawImages.overworld;
    const gTuft = buildCleanGrassTile('#5d8f2a', '#689c30', '#517d23');
    gTuft.getContext('2d').drawImage(ow, 32, 48, 16, 16, 4, 4, 24, 24);
    CutSprites.tile_grass_tuft = gTuft;

    const gFlowers = buildCleanGrassTile('#5d8f2a', '#689c30', '#517d23');
    gFlowers.getContext('2d').drawImage(ow, 16, 64, 16, 16, 0, 0, 32, 32);
    CutSprites.tile_flowers = gFlowers;

    CutSprites.tile_path     = cropToCanvas(ow, 0, 48, 16, 16, 32, 32);
    CutSprites.tile_stone    = cropToCanvas(ow, 16, 48, 16, 16, 32, 32);
    CutSprites.prop_bush_flw = cropToCanvas(ow, 64, 48, 16, 16, 32, 32);
    CutSprites.prop_bush     = cropToCanvas(ow, 80, 48, 16, 16, 32, 32);
    CutSprites.prop_rock     = cropToCanvas(ow, 48, 80, 16, 16, 32, 32);
    CutSprites.prop_fence    = cropToCanvas(ow, 96, 80, 16, 16, 32, 32);
    CutSprites.tree_green    = cropToCanvas(ow, 48, 144, 32, 48, 36, 46);
    CutSprites.tree_autumn   = cropToCanvas(ow, 80, 144, 32, 48, 36, 46);
    CutSprites.house_blue    = cropToCanvas(ow, 192, 0, 96, 80, 64, 64);
    CutSprites.house_red     = cropToCanvas(ow, 144, 80, 80, 64, 64, 64);
  }

  // 5. VOLLSTÄNDIGES DUNGEON-TILESET FÜR DAS LETZTE UNTERLEVEL (Steinboden, Steinmauern, Säulen, Krüge, Knochen, Kerkertore!)
  if (RawImages.dungeon) {
    const dg = RawImages.dungeon;
    CutSprites.gate_open        = cropToCanvas(dg, 96, 0, 48, 32, 32, 32);
    CutSprites.gate_locked      = cropToCanvas(dg, 96, 32, 48, 32, 32, 32);
    CutSprites.dg_floor_main    = cropToCanvas(dg, 96, 176, 16, 16, 32, 32); // Dunkle Dungeon-Fliese
    CutSprites.dg_floor_cracked = cropToCanvas(dg, 128, 176, 16, 16, 32, 32);// Rissige Dungeon-Fliese
    CutSprites.dg_floor_ornate  = cropToCanvas(dg, 0, 176, 32, 32, 32, 32);  // Verzierte Pfad-Platte
    CutSprites.dg_wall_brick    = cropToCanvas(dg, 16, 16, 32, 32, 32, 32);  // Gemauerte Kerkerwand
    CutSprites.dg_wall_moss     = cropToCanvas(dg, 48, 16, 32, 32, 32, 32);  // Kerkerwand mit Ranken
    CutSprites.prop_pillar      = cropToCanvas(dg, 96, 96, 16, 32, 28, 36);  // Steinsäule
    CutSprites.prop_crate       = cropToCanvas(dg, 144, 112, 16, 16, 30, 30);// Steinblock
    CutSprites.prop_pot         = cropToCanvas(dg, 160, 112, 16, 16, 28, 28);// Tonkrug
    CutSprites.prop_bones       = cropToCanvas(dg, 160, 144, 16, 16, 30, 30);// Skelett-Knochen
  }

  // 6. WASSER & TRUHEN
  if (RawImages.water) {
    CutSprites.water_frames = [];
    for (let f = 0; f < 8; f++) CutSprites.water_frames.push(cropToCanvas(RawImages.water, f * 16, 0, 16, 16, 32, 32));
  }
  if (RawImages.chest1) CutSprites.chest_wood = cropToCanvas(RawImages.chest1, 0, 40, 256, 216, 32, 30);
  if (RawImages.chest2) CutSprites.chest_iron = cropToCanvas(RawImages.chest2, 0, 40, 256, 216, 32, 30);
  if (RawImages.chest3) CutSprites.chest_gold = cropToCanvas(RawImages.chest3, 0, 40, 256, 216, 64, 58);

  // 7. ICONS & TROPHÄEN AUS icons.png
  if (RawImages.icons) {
    CutSprites.icon_potion_heal   = cropIcon(0, 9, 32);
    CutSprites.icon_potion_mana   = cropIcon(1, 9, 32);
    CutSprites.icon_potion_shield = cropIcon(2, 9, 32);
    // Rubin ohne linken transparenten Rand exakt mittig auf 32x32 ausschneiden!
    CutSprites.icon_ruby = cropToCanvas(RawImages.icons, 15 * 32 + 6, 12 * 32 + 4, 22, 24, 32, 32);
    CutSprites.icon_heart         = cropIcon(6, 0, 32);
    CutSprites.icon_mana          = cropIcon(10, 0, 32);

    CutSprites.item_boomerang     = cropIcon(6, 6, 32);
    CutSprites.item_hammer        = cropIcon(10, 5, 32);
    CutSprites.item_icesword      = cropIcon(2, 5, 32);
    CutSprites.item_flamebow      = cropIcon(3, 6, 32);

    CutSprites.icon_armor_blue    = cropIcon(5, 7, 32);
    CutSprites.icon_armor_iron    = cropIcon(7, 7, 32);
    CutSprites.icon_shield        = cropIcon(1, 6, 32);
    CutSprites.icon_ring          = cropIcon(5, 8, 32);
    CutSprites.icon_hourglass     = cropIcon(15, 10, 32);
    CutSprites.icon_map           = cropIcon(12, 13, 32);
    CutSprites.icon_scroll        = cropIcon(10, 13, 32); // Gerollte Schriftrolle mit blauem Band!

    CutSprites.trophy_sub1     = cropIcon(9, 11, 32);
    CutSprites.trophy_boss     = cropIcon(9, 5, 32);
    CutSprites.trophy_no_wrong = cropIcon(8, 13, 32);
    CutSprites.trophy_no_mana  = cropIcon(1, 18, 32);
    CutSprites.trophy_no_heal  = cropIcon(2, 6, 32);
    CutSprites.trophy_defeated = cropIcon(0, 0, 32);
    CutSprites.trophy_pet      = cropIcon(7, 12, 32);
    CutSprites.trophy_chest    = cropIcon(11, 13, 32);
    CutSprites.trophy_5stars   = cropIcon(4, 17, 32);
    CutSprites.trophy_master   = cropIcon(3, 17, 32);
  }

  // 8. DIE 3 MARKTSTÄNDE AUS markt.png (930x316 -> Grün, Orange, Blau)
  if (RawImages.markets) {
    const mk = RawImages.markets;
    const w = mk.width, h = mk.height;
    // Proportionale Koordinaten, damit es bei jeder Auflösung pixelgenau passt:
    CutSprites.market_green  = cropToCanvas(mk, Math.round(w * 0.135), Math.round(h * 0.18), Math.round(w * 0.225), Math.round(h * 0.72), 64, 64);
    CutSprites.market_orange = cropToCanvas(mk, Math.round(w * 0.398), Math.round(h * 0.18), Math.round(w * 0.225), Math.round(h * 0.72), 64, 64);
    CutSprites.market_blue   = cropToCanvas(mk, Math.round(w * 0.662), Math.round(h * 0.18), Math.round(w * 0.225), Math.round(h * 0.72), 64, 64);
  }

  // 9. FERTIGE PIXEL-ART-INNENRÄUME FÜR DIE HÄUSER (Bibliothek, Physik-Labor, Kamin-Hütte)
  CutSprites.house_bg_0 = RawImages.house1Png || RawImages.house1Jpg || null;
  CutSprites.house_bg_1 = RawImages.house2Png || RawImages.house2Jpg || null;
  CutSprites.house_bg_2 = RawImages.house3Png || RawImages.house3Jpg || null;

  buildPetSprites();
  buildWorldBiomeSprites();
  buildWorldEnemyVariants();
  buildMerchantAndTentSprites();
}

export function spriteImg(spriteKey, fallbackEmoji = '✨', cssClasses = 'w-7 h-7 inline-block object-contain') {
  const canvas = CutSprites[spriteKey];
  if (!canvas) return `<span>${fallbackEmoji}</span>`;
  return `<img src="${canvas.toDataURL()}" alt="" class="${cssClasses}" style="image-rendering:pixelated;" />`;
}