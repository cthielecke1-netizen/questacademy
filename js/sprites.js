// js/sprites.js
// Lädt Helden, die 4 Boss-Dungeon-Champions, die 6 Außenwelt-Monster, Schlüssel, Dungeon-Mauern, Trophäen & Haustiere

const ASSET_FILES = {

  pet_sheet_dragon:    './assets/drizzwing_all.png',
  pet_sheet_lumenling: './assets/lumenling_all.png',
  pet_atlas_penguin:   './assets/All_Actions_Atlas.png',
  pet_atlas_snake:     './assets/All_Actions_Atlas (1).png',
  pet_atlas_frog:      './assets/All_Actions_Atlas (2).png',
  pet_atlas_ferret:    './assets/All_Actions_Atlas (3).png',

  icons: './assets/icons.png',
  icons_full: './assets/icons_full_32.png',
  dusk_weapons: './assets/dusk_weapons.png',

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
// Hochauflösende 32x32-Dornenranken-Barriere mit transparentem Hintergrund (Weg scheint natürlich durch!)
function buildOverworldThornBarrier(isOpen = false) {
  const c = document.createElement('canvas');
  c.width = 32;
  c.height = 32;
  const ctx = c.getContext('2d');
  ctx.imageSmoothingEnabled = false;

  const px = (x, y, col) => {
    if (x < 0 || y < 0 || x >= 32 || y >= 32) return;
    ctx.fillStyle = col;
    ctx.fillRect(x | 0, y | 0, 1, 1);
  };
  const rect = (x, y, w, h, col) => {
    ctx.fillStyle = col;
    ctx.fillRect(x | 0, y | 0, w | 0, h | 0);
  };

  // Hilfsfunktion: Zeichnet einen runden, gerindeten Holzpfosten mit Schatten & Mooskappe
  const drawWoodPost = (bx) => {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.25)';
    ctx.fillRect(bx - 1, 25, 7, 2);

    // Dunkle 1px-Außenkontur
    rect(bx, 7, 5, 19, '#26160c');
    // Schattierter Holzkern (links beleuchtet, rechts dunkel)
    rect(bx + 1, 8, 1, 17, '#9c6639');
    rect(bx + 2, 8, 1, 17, '#7c4d28');
    rect(bx + 3, 8, 1, 17, '#543218');
    // Obere Stirnholz-Kappe + kleiner Moos-Akzent
    rect(bx + 1, 7, 3, 1, '#bd834e');
    px(bx + 1, 9, '#4d7c0f');
    px(bx + 2, 10, '#65a30d');
    px(bx + 2, 18, '#3f2410'); // feine Rindenkerbe
  };

  // Hilfsfunktion: Kleines schattiertes Blatt
  const drawLeaf = (lx, ly, flip = false) => {
    px(lx, ly, '#14532d');
    px(lx + (flip ? -1 : 1), ly, '#22c55e');
    px(lx, ly - 1, '#4ade80');
  };

  if (isOpen) {
    // GEÖFFNET: Pfosten links & rechts mit zurückgezogenen Ranken und kleinen Blüten, Mitte frei!
    drawWoodPost(1);
    drawWoodPost(26);

    // Zurückgezogene Ranken an den Pfosten
    [[5, 12], [5, 16], [5, 20], [25, 13], [25, 17], [25, 21]].forEach(([vx, vy], i) => {
      px(vx, vy, '#14532d');
      px(vx + (vx < 16 ? 1 : -1), vy - 1, '#22c55e');
      if (i % 2 === 0) px(vx, vy - 1, '#86efac');
    });

    // Zwei kleine aufblühende Weg-Blüten links & rechts als "Offen"-Signal
    [[6, 10], [25, 10]].forEach(([fx, fy]) => {
      px(fx - 1, fy, '#f59e0b'); px(fx + 1, fy, '#f59e0b');
      px(fx, fy - 1, '#fde047'); px(fx, fy + 1, '#f59e0b');
      px(fx, fy, '#ffffff');
    });
    return c;
  }

  // GESPERRT: Weicher Bodenschatten unter dem Rankengeflecht (transparent, kein grüner Kasten!)
  ctx.fillStyle = 'rgba(0, 0, 0, 0.22)';
  ctx.beginPath();
  ctx.ellipse(16, 24, 13, 3, 0, 0, Math.PI * 2);
  ctx.fill();

  drawWoodPost(1);
  drawWoodPost(26);

  // Hintere dunkle Holzranke (sanft geschwungen)
  for (let x = 5; x <= 26; x++) {
    const yBack = 16 + Math.round(Math.sin((x / 26) * Math.PI * 3) * 2.5);
    px(x, yBack - 1, '#1e130a');
    px(x, yBack, '#5c3a21');
    px(x, yBack + 1, '#3b2312');
  }

  // Zwei ineinander verschlungene grüne Dornenranken (1px-Pixel-Art mit Lichtkante & Kontur)
  for (let x = 4; x <= 27; x++) {
    const waveA = Math.round(Math.sin(((x - 4) / 23) * Math.PI * 2.5) * 3.2);
    const waveB = Math.round(Math.cos(((x - 4) / 23) * Math.PI * 2.5) * 3.2);
    const yA = 14 + waveA;
    const yB = 18 + waveB;

    // Ranke B (etwas tiefer)
    px(x, yB - 1, '#0f2918');
    px(x, yB + 2, '#0f2918');
    px(x, yB, '#228b3b');
    px(x, yB + 1, '#14532d');

    // Ranke A (vorn darüber)
    px(x, yA - 1, '#0f2918');
    px(x, yA + 2, '#0f2918');
    px(x, yA, '#4ade80');
    px(x, yA + 1, '#15803d');

    // Scharfe helle 1px-Dornenspitzen entlang der Ranken
    if (x % 4 === 1 && Math.abs(x - 16) > 3) {
      px(x, yA - 2, '#d9f99d');
      px(x + 1, yB + 2, '#bef264');
    }
  }

  // Feine Blätter entlang des Geflechts
  drawLeaf(7, 12, false);
  drawLeaf(11, 20, true);
  drawLeaf(21, 11, false);
  drawLeaf(24, 20, true);

  // Detaillierte goldene Magie-/Rätsel-Blüte im Zentrum (x = 16, y = 16)
  const cx = 16, cy = 16;
  // Dunkle Blütenkelch-Kontur
  for (let dy = -4; dy <= 4; dy++) {
    for (let dx = -4; dx <= 4; dx++) {
      const d = Math.hypot(dx, dy);
      if (d <= 4.3 && d >= 3.2) px(cx + dx, cy + dy, '#422006');
    }
  }
  // Äußere Blütenblätter (Diagonal + Kreuz)
  [[-3, 0], [3, 0], [0, -3], [0, 3]].forEach(([dx, dy]) => {
    px(cx + dx, cy + dy, '#f59e0b');
  });
  [[-2, -2], [2, -2], [-2, 2], [2, 2], [-2, 0], [2, 0], [0, -2], [0, 2]].forEach(([dx, dy]) => {
    px(cx + dx, cy + dy, dy <= 0 ? '#fde047' : '#fb923c');
  });
  // Leuchtender Blütenstempel innen
  [[-1, -1], [1, -1], [-1, 1], [1, 1], [-1, 0], [1, 0], [0, -1], [0, 1]].forEach(([dx, dy]) => {
    px(cx + dx, cy + dy, '#fef08a');
  });
  px(cx, cy, '#ffffff');
  px(cx - 1, cy - 1, '#ffffff');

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

// Schneidet einen 4x14-Haustier-Atlas (Pinguin, Schlange, Frosch, weißer Marder) in Portrait, Idle- & Walk-Frames!
function slicePetAtlas4x15(sheetImg, outSize = 48, { idleRows = [0, 1], walkRows = [3, 4, 5], facesRight = true } = {}) {
  if (!sheetImg) return null;
  const cols = 4;
  // Quadratische Zellen automatisch erkennen (bei 4 Spalten = exakt 14 Zeilen statt 15!)
  const cellW = Math.floor(sheetImg.width / cols);
  const rows = Math.max(1, Math.round(sheetImg.height / cellW));
  const cellH = Math.floor(sheetImg.height / rows);
  const corner = cropToCanvas(sheetImg, 0, 0, 4, 4).getContext('2d').getImageData(0, 0, 1, 1).data;

  // Entfernt isolierte Pixel-Fragmente am oberen/unteren Rand, die nicht mit dem Hauptkörper verbunden sind
  const keepMainBodyOnly = (ctx, w, h) => {
    const imgData = ctx.getImageData(0, 0, w, h);
    const d = imgData.data;
    const labels = new Int32Array(w * h);
    const sizes = [0];
    let nextLabel = 1;

    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const idx = y * w + x;
        if (labels[idx] !== 0 || d[idx * 4 + 3] <= 20) continue;
        const lbl = nextLabel++;
        let count = 0;
        const q = [idx];
        labels[idx] = lbl;
        while (q.length) {
          const cur = q.pop();
          count++;
          const cx = cur % w, cy = (cur - cx) / w;
          for (let ny = Math.max(0, cy - 1); ny <= Math.min(h - 1, cy + 1); ny++) {
            for (let nx = Math.max(0, cx - 1); nx <= Math.min(w - 1, cx + 1); nx++) {
              const nIdx = ny * w + nx;
              if (labels[nIdx] === 0 && d[nIdx * 4 + 3] > 20) {
                labels[nIdx] = lbl;
                q.push(nIdx);
              }
            }
          }
        }
        sizes[lbl] = count;
      }
    }

    if (sizes.length <= 2) return; // Nur 1 zusammenhängender Körper -> alles sauber!
    let mainLbl = 1;
    for (let l = 2; l < sizes.length; l++) {
      if (sizes[l] > sizes[mainLbl]) mainLbl = l;
    }
    for (let i = 0; i < w * h; i++) {
      // Behalte den Hauptkörper + größere nahe Details (z. B. Funken), lösche abgeschnittene Rand-Reste (< 12% vom Körper am Rand)
      const lbl = labels[i];
      if (lbl !== 0 && lbl !== mainLbl && sizes[lbl] < sizes[mainLbl] * 0.25) {
        d[i * 4 + 3] = 0;
      }
    }
    ctx.putImageData(imgData, 0, 0);
  };

  const extractRows = (rList) => {
    const list = [];
    rList.forEach(r => {
      if (r >= rows) return;
      for (let c = 0; c < cols; c++) {
        const sx = Math.round(c * (sheetImg.width / cols));
        const sy = Math.round(r * (sheetImg.height / rows));
        const cell = cropToCanvas(sheetImg, sx, sy, cellW, cellH);
        const cctx = cell.getContext('2d');
        clearBorderBackground(cctx, cellW, cellH, corner[0], corner[1], corner[2], corner[3]);
        keepMainBodyOnly(cctx, cellW, cellH);
        list.push(cell);
      }
    });
    return list;
  };

  const idleCells = extractRows(idleRows);
  const walkCells = extractRows(walkRows);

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
    gMinX = 2; gMaxX = cellW - 3; gMinY = 2; gMaxY = cellH - 3;
  }

  const bodyW = gMaxX - gMinX + 1;
  const bodyH = gMaxY - gMinY + 1;
  const centerX = (gMinX + gMaxX) / 2;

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

  const animScale = Math.min((outSize - 8) / bodyW, (outSize - 8) / bodyH);
  const destFootY = outSize - 3;
  const renderCell = (cell) => {
    const out = document.createElement('canvas');
    out.width = outSize;
    out.height = outSize;
    const octx = out.getContext('2d');
    octx.imageSmoothingEnabled = false;
    const dw = Math.round(cellW * animScale);
    const dh = Math.round(cellH * animScale);
    const dy = Math.round(destFootY - (gMaxY + 1) * animScale);

    if (!facesRight) {
      octx.save();
      octx.translate(outSize, 0);
      octx.scale(-1, 1);
      const dx = Math.round(outSize / 2 - centerX * animScale);
      octx.drawImage(cell, 0, 0, cellW, cellH, dx, dy, dw, dh);
      octx.restore();
    } else {
      const dx = Math.round(outSize / 2 - centerX * animScale);
      octx.drawImage(cell, 0, 0, cellW, cellH, dx, dy, dw, dh);
    }
    return out;
  };

  return {
    icon: iconCanvas,
    idle: idleCells.map(renderCell),
    walk: walkCells.map(renderCell),
    special: walkCells.map(renderCell)
  };
}

function buildPetSprites() {
  // 1. 17x6-Sheets (4 Welt-Pets + violett-blauer Questlord-Drache Lumina + grüne 100%-Echse Lumenling!)
  const petMappings17x6 = [
    { key: 'pet_salamander', img: RawImages.pet_sheet_fawn      }, // Welt 1: Farn-Kitz
    { key: 'pet_phoenix',    img: RawImages.pet_sheet_otter     }, // Welt 2: Perlen-Otter
    { key: 'pet_owl',        img: RawImages.pet_sheet_ray       }, // Welt 3: Astral-Rochen
    { key: 'pet_griffin',    img: RawImages.pet_sheet_coon      }, // Welt 4: Kupfer-Waschbär
    { key: 'pet_lumina',     img: RawImages.pet_sheet_dragon    }, // Questlord-Belohnung: Violett-blauer Drache!
    { key: 'pet_lumenling',  img: RawImages.pet_sheet_lumenling }  // Finaler 100%-Boss: Grüne Leucht-Echse!
  ];

  petMappings17x6.forEach(({ key, img }) => {
    const sliced = slicePetAllSheet(img, 48);
    if (sliced) {
      CutSprites[key] = sliced.icon;
      CutSprites[`${key}_idle`] = sliced.idle;
      CutSprites[`${key}_walk`] = sliced.walk;
      CutSprites[`${key}_special`] = sliced.special;
      CutSprites[`${key}_frames`] = sliced.walk;
    }
  });

  // 2. 4x15-Atlanten (Tutorial-Pinguin + die 3 Wochen-Streak-Haustiere Schlange, Frosch & weißer Marder!)
  const petMappings4x15 = [
    { key: 'pet_penguin', img: RawImages.pet_atlas_penguin, idleRows: [0, 1], walkRows: [2, 3, 4] },
    { key: 'pet_snake',   img: RawImages.pet_atlas_snake,   idleRows: [0, 1], walkRows: [3, 4, 5] },
    { key: 'pet_frog',    img: RawImages.pet_atlas_frog,    idleRows: [0, 1], walkRows: [3, 4, 5] },
    { key: 'pet_ferret',  img: RawImages.pet_atlas_ferret,  idleRows: [0, 1], walkRows: [3, 4, 7, 8] }
  ];

  petMappings4x15.forEach(({ key, img, idleRows, walkRows }) => {
    const sliced = slicePetAtlas4x15(img, 48, { idleRows, walkRows, facesRight: true });
    if (sliced) {
      CutSprites[key] = sliced.icon;
      CutSprites[`${key}_idle`] = sliced.idle;
      CutSprites[`${key}_walk`] = sliced.walk;
      CutSprites[`${key}_special`] = sliced.special;
      CutSprites[`${key}_frames`] = sliced.walk;
    }
  });

  // 3. V3.2 MEISTER-TRUHEN-PINGUINE (Gold, Rubin, Saphir & Smaragd – alle voll animiert!)
  if (CutSprites.pet_penguin && CutSprites.pet_penguin_idle && CutSprites.pet_penguin_walk) {
    const penguinVariants = [
      { key: 'pet_penguin_gold',     dark: '#451a03', mid: '#f59e0b', light: '#fef9c3' },
      { key: 'pet_penguin_ruby',     dark: '#4c0519', mid: '#e11d48', light: '#ffe4e6' },
      { key: 'pet_penguin_sapphire', dark: '#0c4a6e', mid: '#0ea5e9', light: '#e0f2fe' },
      { key: 'pet_penguin_emerald',  dark: '#064e3b', mid: '#10b981', light: '#d1fae5' }
    ];
    penguinVariants.forEach(({ key, dark, mid, light }) => {
      CutSprites[key] = twoToneTint(CutSprites.pet_penguin, dark, mid, light);
      CutSprites[`${key}_idle`] = CutSprites.pet_penguin_idle.map(f => twoToneTint(f, dark, mid, light));
      CutSprites[`${key}_walk`] = CutSprites.pet_penguin_walk.map(f => twoToneTint(f, dark, mid, light));
      CutSprites[`${key}_special`] = CutSprites[`${key}_walk`];
      CutSprites[`${key}_frames`] = CutSprites[`${key}_walk`];
    });
  }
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

// Klassischer 16x16-Helper bleibt als Fallback für ältere Aufrufe erhalten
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

/* === HD-PIXEL-ART-GENERATOR (ECHTE 1x1-PIXEL AUF 32x32 & 36x44 WIE IN WELT 1) === */
function seededRand(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function createHDTile32(drawFn, w = 32, h = 32) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');
  ctx.imageSmoothingEnabled = false;
  const px = (x, y, col) => {
    if (x < 0 || y < 0 || x >= w || y >= h) return;
    ctx.fillStyle = col;
    ctx.fillRect(x | 0, y | 0, 1, 1);
  };
  const rect = (x, y, rw, rh, col) => {
    ctx.fillStyle = col;
    ctx.fillRect(x | 0, y | 0, rw | 0, rh | 0);
  };
  drawFn(px, rect, ctx, c);
  return c;
}

function distToSegment(px, py, ax, ay, bx, by) {
  const vx = bx - ax, vy = by - ay;
  const wx = px - ax, wy = py - ay;
  const len2 = vx * vx + vy * vy;
  const t = len2 === 0 ? 0 : Math.max(0, Math.min(1, (wx * vx + wy * vy) / len2));
  return Math.hypot(px - (ax + t * vx), py - (ay + t * vy));
}

function pointInPoly(x, y, poly) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const xi = poly[i][0], yi = poly[i][1];
    const xj = poly[j][0], yj = poly[j][1];
    const intersect = ((yi > y) !== (yj > y)) && (x < ((xj - xi) * (y - yi)) / (yj - yi) + xi);
    if (intersect) inside = !inside;
  }
  return inside;
}

// Zeichnet einen facettierten Kristall mit scharfer 1px-Außenkontur & Glanzkante
function drawFacetedShard(px, poly, ridgeTopX, ridgeBotX, cols, w = 36, h = 44) {
  let minY = h, maxY = 0;
  poly.forEach(([, py]) => { if (py < minY) minY = py; if (py > maxY) maxY = py; });
  const spanY = Math.max(1, maxY - minY);

  for (let y = Math.max(0, Math.floor(minY) - 1); y <= Math.min(h - 1, Math.ceil(maxY) + 1); y++) {
    for (let x = 0; x < w; x++) {
      if (!pointInPoly(x + 0.5, y + 0.5, poly)) continue;
      const isEdge =
        !pointInPoly(x - 0.5, y + 0.5, poly) ||
        !pointInPoly(x + 1.5, y + 0.5, poly) ||
        !pointInPoly(x + 0.5, y - 0.5, poly) ||
        !pointInPoly(x + 0.5, y + 1.5, poly);

      if (isEdge) {
        px(x, y, cols.outline);
      } else {
        const tY = (y - minY) / spanY;
        const rX = ridgeTopX + (ridgeBotX - ridgeTopX) * tY;
        if (Math.abs(x - rX) < 0.6) {
          px(x, y, tY < 0.55 ? cols.gleam : cols.bright);
        } else if (x < rX) {
          px(x, y, tY < 0.35 ? cols.gleam : cols.bright);
        } else {
          px(x, y, tY > 0.65 ? cols.deep : cols.mid);
        }
      }
    }
  }
}

// Zeichnet ein fein detailliertes 1px-Zahnrad (mit Zähnen, Schattierung, 1px-Kontur & Achse)
function drawFineGear(canvas, cx, cy, rOuter, rInner, teeth, cols) {
  const ctx = canvas.getContext('2d');
  const maxR = Math.ceil(rOuter + 2);
  for (let dy = -maxR; dy <= maxR; dy++) {
    for (let dx = -maxR; dx <= maxR; dx++) {
      const x = Math.round(cx + dx);
      const y = Math.round(cy + dy);
      if (x < 0 || y < 0 || x >= canvas.width || y >= canvas.height) continue;
      const dist = Math.hypot(dx, dy);
      const ang = Math.atan2(dy, dx);
      const wave = Math.cos(ang * teeth);
      const effR = wave > 0.12 ? rOuter : rInner;

      if (dist <= effR + 0.45) {
        if (dist <= 1.35) {
          ctx.fillStyle = cols.hole;
        } else if (dist <= 2.25 || dist >= effR - 0.55) {
          ctx.fillStyle = cols.outline;
        } else if (Math.abs(dist - (rInner - 1.3)) < 0.48) {
          ctx.fillStyle = cols.dark;
        } else {
          ctx.fillStyle = (dx + dy < -1.2) ? cols.light : (dx + dy > 1.5 ? cols.dark : cols.main);
        }
        ctx.fillRect(x, y, 1, 1);
      }
    }
  }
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

  // =========================================================================
  // WELT 2: SONNEN-WÜSTE & MAGMA-SCHMIEDE (Echte 32x32 / 36x44 Pixel-Art)
  // =========================================================================
  const w2Ground = createHDTile32((px, rect) => {
    rect(0, 0, 32, 32, '#d89b52');
    const rnd = seededRand(202);
    // Nahtlose, sanft geschwungene 1px-Sandwellen (Periode exakt 32 px -> kein Übergang sichtbar!)
    for (let x = 0; x < 32; x++) {
      const y1 = (7 + Math.round(Math.sin((x / 32) * Math.PI * 2) * 2)) & 31;
      const y2 = (23 + Math.round(Math.sin(((x + 14) / 32) * Math.PI * 2) * 2)) & 31;
      px(x, y1, '#e4ae68');
      px(x, (y1 + 1) & 31, '#cb8c45');
      px(x, y2, '#e2ab65');
      px(x, (y2 + 1) & 31, '#c98a43');
    }
    for (let i = 0; i < 28; i++) {
      const gx = Math.floor(rnd() * 32), gy = Math.floor(rnd() * 32);
      px(gx, gy, i % 2 === 0 ? '#eab875' : '#c4853e');
    }
  });

  const w2Tuft = createHDTile32((px, rect, ctx) => {
    ctx.drawImage(w2Ground, 0, 0);
    // Kleine Wüstendüne + feine trockene Wüstengras-Halme mit 1px-Schatten
    const blades = [
      [11, 19, -2, -5], [13, 20, -1, -6], [15, 20, 0, -7], [17, 20, 2, -6], [19, 19, 3, -4]
    ];
    rect(10, 20, 11, 2, '#b57432');
    blades.forEach(([bx, by, dx, dy]) => {
      for (let s = 0; s <= 5; s++) {
        const t = s / 5;
        const x = Math.round(bx + dx * t);
        const y = Math.round(by + dy * t);
        px(x, y, s === 0 ? '#5c3415' : (s < 3 ? '#9a5b25' : (s < 5 ? '#d99b43' : '#fef08a')));
      }
    });
  });

  const w2Detail = createHDTile32((px, rect, ctx) => {
    ctx.drawImage(w2Ground, 0, 0);
    // Feine Wüstenblüten & kleine Kieselsteine (analog zu den Blumenwiesen in Welt 1)
    const drawDesertFlower = (fx, fy, petalCol) => {
      px(fx, fy + 2, '#9e6227');
      px(fx - 1, fy + 1, '#15803d'); px(fx + 1, fy + 1, '#16a34a');
      px(fx - 1, fy, petalCol); px(fx + 1, fy, petalCol);
      px(fx, fy - 1, petalCol); px(fx, fy + 1, petalCol);
      px(fx, fy, '#fef08a');
    };
    drawDesertFlower(9, 11, '#f97316');
    drawDesertFlower(22, 20, '#e11d48');
    drawDesertFlower(14, 24, '#fb923c');
    // Kleiner Kiesel
    rect(21, 9, 3, 2, '#8c5327'); px(21, 9, '#cfa06b');
  });

  // 100 % NAHTLOSER Wüsten-Sandsteinweg (keine Rahmenlinien an den Kachelrändern!)
  const w2Path = createHDTile32((px, rect) => {
    rect(0, 0, 32, 32, '#b06337');
    const rnd = seededRand(209);
    // Sanft versetztes Naturstein-Pflaster (modulo 32 nahtlos in alle 4 Richtungen!)
    for (let row = 0; row < 4; row++) {
      const yJoint = row * 8 + 7;
      const xOff = (row % 2) * 8;
      for (let x = 0; x < 32; x++) {
        if ((x + row * 3) % 5 !== 0) px(x, yJoint, '#99522a');
        if ((x + row * 5) % 4 !== 0) px(x, (yJoint + 1) & 31, '#bf7143');
      }
      for (let col = 0; col < 2; col++) {
        const xJoint = (xOff + col * 16 + 7) & 31;
        for (let dy = 0; dy < 7; dy++) {
          const y = row * 8 + dy;
          px(xJoint, y, '#99522a');
          px((xJoint + 1) & 31, y, '#bd6f41');
        }
      }
    }
    for (let i = 0; i < 42; i++) {
      px(Math.floor(rnd() * 32), Math.floor(rnd() * 32), i % 2 === 0 ? '#c47749' : '#a15830');
    }
  });

  const w2LavaFrames = Array.from({ length: 8 }, (_, f) => createHDTile32((px, rect) => {
    rect(0, 0, 32, 32, '#7f1d1d');
    const phase = (f / 8) * Math.PI * 2;
    for (let y = 0; y < 32; y++) {
      for (let x = 0; x < 32; x++) {
        const v = Math.sin((x / 32) * Math.PI * 4 + phase) + Math.cos((y / 32) * Math.PI * 4 - phase * 0.5);
        if (v > 1.15) px(x, y, '#fde047');
        else if (v > 0.45) px(x, y, '#f97316');
        else if (v > -0.35) px(x, y, '#dc2626');
        else if (v < -1.2) px(x, y, '#450a0a');
      }
    }
    const bx = (7 + f * 3) & 31, by = (11 + (8 - f) * 2) & 31;
    rect(bx, by, 2, 2, '#fef08a'); px(bx, by, '#ffffff');
  }));

  const buildHDCactus = (flipArms = false) => createHDTile32((px, rect, ctx) => {
    // Weicher Bodenschatten
    ctx.fillStyle = 'rgba(0, 0, 0, 0.25)';
    ctx.beginPath(); ctx.ellipse(18, 40, 9, 3, 0, 0, Math.PI * 2); ctx.fill();

    const leftYTop = flipArms ? 11 : 14;
    const leftYBot = flipArms ? 21 : 24;
    const rightYTop = flipArms ? 15 : 11;
    const rightYBot = flipArms ? 24 : 20;

    const segs = [
      { ax: 18, ay: 9, bx: 18, by: 39, r: 5.3, cx: 18 },
      { ax: 8, ay: leftYBot, bx: 18, by: leftYBot, r: 3.1, cx: 13 },
      { ax: 8, ay: leftYTop, bx: 8, by: leftYBot, r: 3.2, cx: 8 },
      { ax: 18, ay: rightYBot, bx: 28, by: rightYBot, r: 3.1, cx: 23 },
      { ax: 28, ay: rightYTop, bx: 28, by: rightYBot, r: 3.2, cx: 28 }
    ];

    for (let y = 4; y <= 40; y++) {
      for (let x = 2; x < 34; x++) {
        if (y > 39) continue;
        let best = Infinity, refCx = 18;
        for (const s of segs) {
          const d = distToSegment(x, y, s.ax, s.ay, s.bx, s.by) - s.r;
          if (d < best) { best = d; refCx = s.cx; }
        }
        if (best <= 0) {
          if (best > -1.08 || y === 39) {
            px(x, y, '#0f2918'); // Scharfe 1px-Kontur
          } else {
            const relX = x - refCx;
            const isRib = Math.abs(Math.round(relX)) % 3 === 0;
            if (relX < -1.6) px(x, y, isRib ? '#86efac' : '#4ade80');
            else if (relX < 1.4) px(x, y, isRib ? '#15803d' : '#22c55e');
            else px(x, y, isRib ? '#14532d' : '#166534');
          }
        }
      }
    }
    // Feine 1px-Kaktusstacheln
    [[12, 14], [24, 16], [12, 29], [24, 31], [4, leftYTop + 3], [32, rightYTop + 3]].forEach(([sx, sy]) => {
      px(sx, sy, '#fef9c3');
    });
    // Detaillierte Wüstenblüte auf der Krone
    const drawCrownFlower = (cx, cy) => {
      rect(cx - 2, cy - 1, 5, 3, '#be123c');
      rect(cx - 1, cy - 2, 3, 4, '#f43f5e');
      rect(cx - 1, cy - 1, 3, 2, '#facc15');
      px(cx, cy - 1, '#ffffff');
    };
    drawCrownFlower(18, 5);
    if (flipArms) drawCrownFlower(8, leftYTop - 3);
  }, 36, 44);

  const w2Cactus = buildHDCactus(false);
  const w2CactusAlt = buildHDCactus(true);

  const w2Bush = createHDTile32((px, rect, ctx) => {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.24)';
    ctx.beginPath(); ctx.ellipse(16, 27, 10, 3, 0, 0, Math.PI * 2); ctx.fill();
    // Feigenkaktus-Busch aus 4 überlappenden Blättern + Blütenknospen
    const pads = [
      { cx: 10, cy: 19, rx: 4.6, ry: 5.2 },
      { cx: 22, cy: 19, rx: 4.6, ry: 5.0 },
      { cx: 16, cy: 21, rx: 6.0, ry: 5.5 },
      { cx: 16, cy: 13, rx: 4.5, ry: 4.8 }
    ];
    pads.forEach(({ cx, cy, rx, ry }) => {
      for (let y = Math.floor(cy - ry - 1); y <= Math.ceil(cy + ry + 1); y++) {
        for (let x = Math.floor(cx - rx - 1); x <= Math.ceil(cx + rx + 1); x++) {
          const n = Math.hypot((x - cx) / rx, (y - cy) / ry);
          if (n <= 1.0) {
            if (n > 0.81) px(x, y, '#112918');
            else if (x - cx + (y - cy) * 0.5 < -1.1) px(x, y, '#4ade80');
            else if (x - cx > 1.5) px(x, y, '#15803d');
            else px(x, y, '#16a34a');
          }
        }
      }
    });
    [[10, 13], [16, 7], [22, 13]].forEach(([fx, fy]) => {
      rect(fx - 1, fy, 3, 2, '#e11d48'); px(fx, fy - 1, '#f97316'); px(fx, fy, '#fde047');
    });
  });

  const w2Fence = createHDTile32((px, rect, ctx) => {
    ctx.fillStyle = 'rgba(0,0,0,0.22)';
    rect(2, 25, 28, 3, 'rgba(0,0,0,0.22)');
    // Zwei dunkle Schmiedeeisen-Stützen + glänzendes Kupfer-Wärmeleitrohr
    [5, 23].forEach((sx) => {
      rect(sx, 15, 5, 12, '#1c1917');
      rect(sx + 1, 16, 3, 10, '#44403c');
      px(sx + 1, 16, '#78716c');
    });
    rect(0, 12, 32, 7, '#431407');
    rect(0, 13, 32, 5, '#9a3412');
    rect(0, 14, 32, 3, '#ea580c');
    rect(0, 14, 32, 1, '#fed7aa');
    // Kupfer-Flanschringe mit Nieten
    [9, 20].forEach((fx) => {
      rect(fx, 11, 3, 9, '#431407');
      rect(fx + 1, 12, 1, 7, '#f59e0b');
      px(fx + 1, 13, '#fef08a');
    });
  });

  const buildW2Barrier = (open) => createHDTile32((px, rect) => {
    // Zwei verzierte Obsidian-Feuerschalen links & rechts
    [2, 24].forEach((bx) => {
      rect(bx, 10, 6, 17, '#1c1917');
      rect(bx + 1, 11, 4, 15, '#44403c');
      rect(bx + 1, 11, 1, 14, '#78716c');
      rect(bx, 9, 6, 3, '#92400e');
      rect(bx + 1, 10, 4, 1, '#facc15');
      if (open) {
        px(bx + 2, 8, '#fb923c'); px(bx + 3, 7, '#fde047');
      } else {
        rect(bx + 1, 6, 4, 3, '#ea580c'); rect(bx + 2, 5, 2, 3, '#fde047');
      }
    });
    if (!open) {
      // Lodernde Flammen-Barriere mit Sonnen-Siegel im Zentrum
      for (let x = 8; x < 24; x++) {
        const h = 4 + ((x * 5) % 4);
        rect(x, 15 - h, 1, h + 7, '#991b1b');
        rect(x, 16 - h, 1, h + 4, '#ea580c');
        rect(x, 18 - Math.floor(h / 2), 1, 4, '#facc15');
      }
      rect(13, 12, 6, 8, '#7c2d12');
      rect(14, 13, 4, 6, '#facc15');
      rect(15, 14, 2, 4, '#ffffff');
    }
  });

  const w2DgCracked = twoToneTint(CutSprites.dg_floor_cracked, '#140c0c', '#331d1d', '#5c342e');
  createHDTile32(() => {}, 32, 32);
  {
    const ctx = w2DgCracked.getContext('2d');
    const glow = [[8, 12], [9, 12], [10, 13], [11, 13], [12, 14], [13, 14], [14, 15], [15, 16], [16, 17], [16, 18], [17, 19], [14, 13], [15, 12]];
    glow.forEach(([x, y], i) => {
      ctx.fillStyle = '#9a3412'; ctx.fillRect(x - 1, y, 3, 2);
      ctx.fillStyle = i % 3 === 0 ? '#fef08a' : '#f97316'; ctx.fillRect(x, y, 1, 1);
    });
  }
  const w2DgMoss = twoToneTint(CutSprites.dg_wall_moss, '#170a0a', '#4a1815', '#872f23');
  {
    const ctx = w2DgMoss.getContext('2d');
    [[7, 9, 11], [21, 7, 13]].forEach(([vx, vy, len]) => {
      for (let i = 0; i < len; i++) {
        const x = vx + Math.round(Math.sin(i * 0.6));
        ctx.fillStyle = '#9a3412'; ctx.fillRect(x - 1, vy + i, 3, 1);
        ctx.fillStyle = i % 2 === 0 ? '#fb923c' : '#fde047'; ctx.fillRect(x, vy + i, 1, 1);
      }
    });
  }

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
    treeAlt: w2CactusAlt,
    house: CutSprites.house_red,
    barrierLocked: buildW2Barrier(false),
    barrierOpen: buildW2Barrier(true),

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

  // =========================================================================
  // WELT 3: STERNEN-KRATER & ASTRAL-ZITADELLE (Echte 32x32 / 36x44 Pixel-Art)
  // =========================================================================
  const w3Ground = createHDTile32((px, rect) => {
    rect(0, 0, 32, 32, '#221f3b');
    const rnd = seededRand(303);
    for (let x = 0; x < 32; x++) {
      const y1 = (9 + Math.round(Math.cos((x / 32) * Math.PI * 2) * 2)) & 31;
      const y2 = (24 + Math.round(Math.sin(((x + 8) / 32) * Math.PI * 2) * 2)) & 31;
      px(x, y1, '#2b274a');
      px(x, (y1 + 1) & 31, '#1a1730');
      px(x, y2, '#292546');
    }
    for (let i = 0; i < 24; i++) {
      px(Math.floor(rnd() * 32), Math.floor(rnd() * 32), i % 3 === 0 ? '#36315e' : '#19162e');
    }
  });

  const w3Tuft = createHDTile32((px, rect, ctx) => {
    ctx.drawImage(w3Ground, 0, 0);
    // Plastisch schattierter Mondkrater mit beleuchtetem Kraterrand
    const cx = 16, cy = 17, rx = 6.2, ry = 4.2;
    for (let y = 11; y <= 23; y++) {
      for (let x = 8; x <= 24; x++) {
        const d = Math.hypot((x - cx) / rx, (y - cy) / ry);
        if (d <= 1.08 && d >= 0.78) {
          px(x, y, y < cy ? '#3d3869' : '#4c4682');
        } else if (d < 0.78) {
          px(x, y, y < cy ? '#131024' : '#1b1733');
        }
      }
    }
  });

  const w3Detail = createHDTile32((px, rect, ctx) => {
    ctx.drawImage(w3Ground, 0, 0);
    // Funkelnde Mini-Sternenkristalle & 1px-Kreuzsterne
    const drawSpark = (sx, sy, core, halo) => {
      px(sx - 1, sy, halo); px(sx + 1, sy, halo);
      px(sx, sy - 1, halo); px(sx, sy + 1, halo);
      px(sx, sy, core);
    };
    drawSpark(9, 10, '#ffffff', '#38bdf8');
    drawSpark(23, 21, '#ffffff', '#e879f9');
    px(18, 8, '#67e8f9');
    px(12, 24, '#c084fc');
  });

  // 100 % NAHTLOSER Astral-Steinplattenweg (ohne leuchtende Einzel-Kästchenrahmen!)
  const w3Path = createHDTile32((px, rect) => {
    rect(0, 0, 32, 32, '#35425e');
    const rnd = seededRand(311);
    for (let row = 0; row < 4; row++) {
      const yJoint = row * 8 + 7;
      const xOff = (row % 2) * 8;
      for (let x = 0; x < 32; x++) {
        px(x, yJoint, '#263147');
        if ((x + row) % 3 !== 0) px(x, (yJoint + 1) & 31, '#435375');
      }
      for (let col = 0; col < 2; col++) {
        const xJoint = (xOff + col * 16 + 7) & 31;
        for (let dy = 0; dy < 7; dy++) {
          px(xJoint, row * 8 + dy, '#263147');
          px((xJoint + 1) & 31, row * 8 + dy, '#415173');
        }
      }
    }
    // Dezente Sternenstaub-Adern im Schieferstein
    [[5, 3], [21, 11], [13, 19], [27, 27]].forEach(([rx, ry]) => {
      px(rx, ry, '#38bdf8'); px((rx + 1) & 31, ry, '#2b5b84');
    });
    for (let i = 0; i < 24; i++) {
      px(Math.floor(rnd() * 32), Math.floor(rnd() * 32), i % 2 === 0 ? '#3d4c6b' : '#2e3a54');
    }
  });

  const w3NebulaFrames = Array.from({ length: 8 }, (_, f) => createHDTile32((px, rect) => {
    rect(0, 0, 32, 32, '#0f172a');
    const phase = (f / 8) * Math.PI * 2;
    for (let y = 0; y < 32; y++) {
      for (let x = 0; x < 32; x++) {
        const v = Math.sin((x / 32) * Math.PI * 2 + phase) + Math.sin(((y + x * 0.5) / 32) * Math.PI * 2 - phase);
        if (v > 1.1) px(x, y, '#38bdf8');
        else if (v > 0.35) px(x, y, '#6d28d9');
        else if (v > -0.4) px(x, y, '#312e81');
      }
    }
    const sx = (5 + f * 3) & 31, sy = (9 + f * 2) & 31;
    px(sx, sy, '#ffffff'); px((sx + 15) & 31, (sy + 13) & 31, '#67e8f9');
  }));

  const buildHDCrystalSpire = (alt = false) => createHDTile32((px, rect, ctx) => {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.30)';
    ctx.beginPath(); ctx.ellipse(18, 40, 12, 3.5, 0, 0, Math.PI * 2); ctx.fill();

    const cyanCols = { outline: '#090d1f', gleam: '#ffffff', bright: '#67e8f9', mid: '#06b6d4', deep: '#0369a1' };
    const violCols = { outline: '#090d1f', gleam: '#fae8ff', bright: '#e879f9', mid: '#a855f7', deep: '#6b21a8' };

    // Linker Amethyst-Splitter
    drawFacetedShard(px, [[5, 22], [11, 13], [16, 36], [8, 38]], 11, 12, alt ? cyanCols : violCols, 36, 44);
    // Rechter Kristall-Splitter
    drawFacetedShard(px, [[21, 36], [26, 12], [31, 21], [28, 38]], 26, 25, alt ? violCols : cyanCols, 36, 44);
    // Großer zentraler Haupt-Kristallturm
    drawFacetedShard(px, [[18, 2], [25, 14], [23, 38], [13, 38], [11, 14]], 18, 17.5, cyanCols, 36, 44);

    // Dunkler Basalt-Felsfuß
    for (let y = 35; y <= 40; y++) {
      for (let x = 6; x <= 29; x++) {
        const d = Math.hypot((x - 17.5) / 11.5, (y - 38) / 3.2);
        if (d <= 1.0) {
          px(x, y, d > 0.78 ? '#090d1f' : (y < 38 ? '#312e59' : '#1b1838'));
        }
      }
    }
    // Schwebende Lichtpartikel
    px(8, 9, '#e879f9'); px(28, 7, '#67e8f9'); px(18, 0, '#ffffff');
  }, 36, 44);

  const w3CrystalTower = buildHDCrystalSpire(false);
  const w3CrystalTowerAlt = buildHDCrystalSpire(true);

  const w3Bush = createHDTile32((px, rect, ctx) => {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.28)';
    ctx.beginPath(); ctx.ellipse(16, 27, 10, 3, 0, 0, Math.PI * 2); ctx.fill();
    const cyanCols = { outline: '#090d1f', gleam: '#ffffff', bright: '#67e8f9', mid: '#0891b2', deep: '#155e75' };
    const violCols = { outline: '#090d1f', gleam: '#ffffff', bright: '#e879f9', mid: '#9333ea', deep: '#581c87' };
    drawFacetedShard(px, [[6, 17], [10, 10], [14, 25], [8, 26]], 10, 11, cyanCols, 32, 32);
    drawFacetedShard(px, [[18, 25], [22, 9], [26, 16], [24, 26]], 22, 21, cyanCols, 32, 32);
    drawFacetedShard(px, [[16, 5], [21, 13], [19, 26], [13, 26], [11, 13]], 16, 16, violCols, 32, 32);
  });

  const w3Fence = createHDTile32((px, rect) => {
    rect(2, 25, 28, 3, 'rgba(0,0,0,0.25)');
    // Zwei feine Magnet-Pylone + 1px-Schraubenfeder (Hooke'sches Gesetz)
    [3, 25].forEach((mx) => {
      rect(mx, 9, 4, 18, '#0f172a');
      rect(mx + 1, 10, 2, 16, '#475569');
      px(mx + 1, 10, '#94a3b8');
      rect(mx + 1, 10, 2, 3, '#38bdf8');
    });
    for (let x = 7; x < 25; x++) {
      const wave = Math.round(Math.sin(((x - 7) / 3.5) * Math.PI * 2) * 4);
      px(x, 17 + wave, '#0f172a');
      px(x, 16 + wave, wave < 0 ? '#ffffff' : '#94a3b8');
      if (x % 2 === 0) px(x, 17, '#38bdf8');
    }
  });

  const buildW3Barrier = (open) => createHDTile32((px, rect) => {
    [2, 24].forEach((ox) => {
      rect(ox, 7, 6, 21, '#0f172a');
      rect(ox + 1, 8, 4, 19, '#334155');
      rect(ox + 1, 8, 1, 18, '#64748b');
      rect(ox + 2, 9, 2, 4, open ? '#0369a1' : '#67e8f9');
    });
    if (!open) {
      for (let x = 8; x < 24; x++) {
        const yA = 13 + Math.round(Math.sin(x * 0.7) * 1.5);
        const yB = 18 + Math.round(Math.cos(x * 0.7) * 1.5);
        px(x, yA, '#38bdf8'); px(x, yA + 1, '#0284c7');
        px(x, yB, '#e879f9'); px(x, yB + 1, '#7e22ce');
      }
      for (let dy = -3; dy <= 3; dy++) {
        for (let dx = -3; dx <= 3; dx++) {
          const d = Math.hypot(dx, dy);
          if (d <= 3.2) px(16 + dx, 16 + dy, d < 1.5 ? '#ffffff' : (d < 2.5 ? '#67e8f9' : '#0284c7'));
        }
      }
    }
  });

  const w3DgCracked = twoToneTint(CutSprites.dg_floor_cracked, '#0b0f24', '#1d254d', '#3a498a');
  {
    const ctx = w3DgCracked.getContext('2d');
    [[9, 11], [10, 12], [11, 12], [12, 13], [13, 14], [14, 15], [14, 16], [15, 17], [16, 18], [13, 12], [14, 11]].forEach(([x, y], i) => {
      ctx.fillStyle = '#1d4ed8'; ctx.fillRect(x - 1, y, 3, 1);
      ctx.fillStyle = i % 2 === 0 ? '#67e8f9' : '#e879f9'; ctx.fillRect(x, y, 1, 1);
    });
  }
  const w3DgMoss = twoToneTint(CutSprites.dg_wall_moss, '#090d21', '#1e2759', '#4858a8');
  {
    const ctx = w3DgMoss.getContext('2d');
    [[8, 13, '#38bdf8'], [16, 10, '#e879f9'], [23, 14, '#67e8f9']].forEach(([cx, cy, col]) => {
      ctx.fillStyle = '#090d21'; ctx.fillRect(cx - 1, cy - 2, 4, 7);
      ctx.fillStyle = col; ctx.fillRect(cx, cy - 1, 2, 5);
      ctx.fillStyle = '#ffffff'; ctx.fillRect(cx, cy, 1, 2);
    });
  }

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
    treeAlt: w3CrystalTowerAlt,
    house: twoToneTint(CutSprites.house_blue, '#111633', '#3b4994', '#a5b4fc'),
    barrierLocked: buildW3Barrier(false),
    barrierOpen: buildW3Barrier(true),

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

  // =========================================================================
  // WELT 4: MECHANIK-AKADEMIE & UHRWERK-GEWÖLBE (Echte 32x32 / 36x44 Pixel-Art)
  // =========================================================================
  const w4Ground = createHDTile32((px, rect) => {
    rect(0, 0, 32, 32, '#8d8366');
    const rnd = seededRand(404);
    // Feines, dezentes Kalkstein-Hofpflaster (modulo 32 nahtlos, weicher Kontrast + feines Moos)
    for (let row = 0; row < 2; row++) {
      const yJ = row * 16 + 15;
      const xJ = (row * 16 + 15) & 31;
      for (let x = 0; x < 32; x++) {
        if (x % 4 !== 0) px(x, yJ, '#7e7459');
        if ((x + 2) % 5 !== 0) px(x, (yJ + 1) & 31, '#988e71');
      }
      for (let dy = 0; dy < 15; dy++) {
        if (dy % 3 !== 0) px(xJ, row * 16 + dy, '#7e7459');
      }
    }
    for (let i = 0; i < 28; i++) {
      px(Math.floor(rnd() * 32), Math.floor(rnd() * 32), i % 3 === 0 ? '#687d43' : '#968c6e');
    }
  });

  const w4Tuft = createHDTile32((px, rect, ctx) => {
    ctx.drawImage(w4Ground, 0, 0);
    // Eingelassene antike Stein-Rosette mit Moos am Rand
    for (let dy = -5; dy <= 5; dy++) {
      for (let dx = -5; dx <= 5; dx++) {
        const d = Math.hypot(dx, dy);
        if (d <= 5.2 && d >= 3.8) px(16 + dx, 16 + dy, dy < 0 ? '#786e54' : '#a39879');
        else if (d < 3.8) px(16 + dx, 16 + dy, '#968b6d');
      }
    }
    px(16, 16, '#b48a3e');
    px(10, 19, '#5f783e'); px(11, 20, '#78964e');
  });

  const w4Detail = createHDTile32((px, rect, ctx, canvas) => {
    ctx.drawImage(w4Ground, 0, 0);
    // Fein ziseliertes 1px-Messingzahnrad im Boden eingelassen
    drawFineGear(canvas, 16, 16, 5.4, 4.0, 8, {
      outline: '#451a03', dark: '#92400e', main: '#d97706', light: '#fde047', hole: '#786e54'
    });
  });

  // 100 % NAHTLOSER Marmor-Akademieweg (ohne orange Trennbalken!)
  const w4Path = createHDTile32((px, rect) => {
    rect(0, 0, 32, 32, '#dcd6c8');
    const rnd = seededRand(419);
    for (let row = 0; row < 4; row++) {
      const yJoint = row * 8 + 7;
      const xOff = (row % 2) * 8;
      for (let x = 0; x < 32; x++) {
        px(x, yJoint, '#c4bdb0');
        px(x, (yJoint + 1) & 31, '#eae5da');
      }
      for (let col = 0; col < 2; col++) {
        const xJoint = (xOff + col * 16 + 7) & 31;
        for (let dy = 0; dy < 7; dy++) {
          px(xJoint, row * 8 + dy, '#c4bdb0');
          px((xJoint + 1) & 31, row * 8 + dy, '#e8e3d8');
        }
        // Winzige edle Bronze-Intarsie an den Platten-Kreuzungen
        px(xJoint, yJoint, '#b48234');
      }
    }
    for (let i = 0; i < 22; i++) {
      px(Math.floor(rnd() * 32), Math.floor(rnd() * 32), i % 2 === 0 ? '#e6e1d5' : '#cfc8b9');
    }
  });

  const w4AqueductFrames = Array.from({ length: 8 }, (_, f) => createHDTile32((px, rect) => {
    rect(0, 0, 32, 32, '#0f766e');
    const phase = (f / 8) * Math.PI * 2;
    for (let y = 0; y < 32; y++) {
      for (let x = 0; x < 32; x++) {
        const v = Math.sin((x / 32) * Math.PI * 4 + phase) + Math.cos((y / 32) * Math.PI * 2 - phase);
        if (v > 1.25) px(x, y, '#99f6e4');
        else if (v > 0.35) px(x, y, '#14b8a6');
        else if (v < -0.9) px(x, y, '#115e59');
      }
    }
  }));

  // Kannelierte antike Marmorsäule mit feinem Flaschenzug & Bronze-Gegengewicht (36x44 px)
  const w4PulleyColumn = createHDTile32((px, rect, ctx, canvas) => {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.26)';
    ctx.beginPath(); ctx.ellipse(17, 41, 11, 3, 0, 0, Math.PI * 2); ctx.fill();

    // Gestufter Marmor- & Gold-Sockel (y = 35..41)
    rect(6, 37, 20, 4, '#292524');
    rect(7, 38, 18, 2, '#a8a29e');
    rect(7, 38, 14, 1, '#e7e5e4');
    rect(7, 35, 18, 3, '#292524');
    rect(8, 36, 16, 1, '#f59e0b');
    px(9, 36, '#fef08a');

    // Zylindrischer Säulenschaft mit 3 echten Kanneluren-Rillen (y = 9..35, x = 9..23)
    for (let y = 9; y <= 35; y++) {
      px(9, y, '#292524');
      px(23, y, '#292524');
      for (let x = 10; x <= 22; x++) {
        const isJoint = (y === 18 || y === 27);
        const isFlute = (x === 12 || x === 16 || x === 20);
        if (isJoint) {
          px(x, y, x < 17 ? '#beb8ac' : '#8c857b');
        } else if (x <= 11) {
          px(x, y, '#ffffff');
        } else if (isFlute) {
          px(x, y, x === 12 ? '#d6d3d1' : (x === 16 ? '#a8a29e' : '#78716c'));
        } else if (x < 16) {
          px(x, y, '#f5f5f4');
        } else if (x < 20) {
          px(x, y, '#d6d3d1');
        } else {
          px(x, y, '#9ca3af');
        }
      }
    }

    // Golden verziertes Kapitell oben (y = 3..9)
    rect(6, 3, 20, 3, '#292524');
    rect(7, 4, 18, 1, '#facc15');
    rect(8, 4, 8, 1, '#fef9c3');
    rect(7, 6, 18, 3, '#292524');
    rect(8, 6, 16, 2, '#e7e5e4');
    rect(8, 6, 10, 1, '#ffffff');

    // Seitlicher Archimedes-Flaschenzug (x = 24..33)
    rect(24, 6, 6, 2, '#451a03');
    rect(24, 6, 5, 1, '#d97706');
    drawFineGear(canvas, 29, 9, 3.6, 2.7, 6, {
      outline: '#292524', dark: '#92400e', main: '#f59e0b', light: '#fef08a', hole: '#292524'
    });
    // Feines Seil + glänzendes Bronze-Lotgewicht
    for (let ry = 12; ry <= 23; ry++) {
      px(30, ry, ry % 2 === 0 ? '#b45309' : '#78350f');
    }
    rect(28, 23, 5, 6, '#292524');
    rect(29, 24, 3, 4, '#b45309');
    px(29, 24, '#fde047'); px(29, 25, '#f59e0b');
  }, 36, 44);

  const w4GearProp = createHDTile32((px, rect, ctx, canvas) => {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.25)';
    ctx.beginPath(); ctx.ellipse(16, 27, 10, 3, 0, 0, Math.PI * 2); ctx.fill();
    // Kleiner Steinsockel mit großem, scharf gezahntem Uhrwerk-Zahnrad
    rect(7, 22, 18, 5, '#292524');
    rect(8, 23, 16, 3, '#a8a29e');
    rect(8, 23, 12, 1, '#e7e5e4');
    drawFineGear(canvas, 16, 14, 7.6, 5.6, 8, {
      outline: '#292524', dark: '#92400e', main: '#f59e0b', light: '#fef08a', hole: '#1c1917'
    });
  });

  const w4Fence = createHDTile32((px, rect, ctx, canvas) => {
    rect(2, 25, 28, 3, 'rgba(0,0,0,0.22)');
    // Edle Marmor- & Messing-Balustrade mit Mittel-Zahnrad
    [3, 25].forEach((bx) => {
      rect(bx, 11, 4, 16, '#292524');
      rect(bx + 1, 12, 2, 14, '#e7e5e4');
      px(bx + 1, 12, '#ffffff');
    });
    rect(0, 14, 32, 4, '#451a03');
    rect(0, 15, 32, 2, '#d97706');
    rect(0, 15, 32, 1, '#fde047');
    drawFineGear(canvas, 16, 16, 4.8, 3.5, 8, {
      outline: '#292524', dark: '#92400e', main: '#f59e0b', light: '#fef08a', hole: '#292524'
    });
  });

  const buildW4Barrier = (open) => createHDTile32((px, rect, ctx, canvas) => {
    [2, 25].forEach((bx) => {
      rect(bx, 7, 5, 21, '#292524');
      rect(bx + 1, 8, 3, 19, '#d6d3d1');
      rect(bx + 1, 8, 1, 18, '#ffffff');
      rect(bx, 7, 5, 2, '#b45309');
      rect(bx + 1, 7, 3, 1, '#fde047');
    });
    if (!open) {
      rect(6, 15, 20, 3, '#451a03');
      rect(6, 16, 20, 1, '#d97706');
      drawFineGear(canvas, 12, 16, 5.4, 3.9, 8, {
        outline: '#292524', dark: '#92400e', main: '#f59e0b', light: '#fef08a', hole: '#292524'
      });
      drawFineGear(canvas, 20, 16, 5.4, 3.9, 8, {
        outline: '#292524', dark: '#b45309', main: '#facc15', light: '#ffffff', hole: '#292524'
      });
    }
  });

  const w4DgCracked = twoToneTint(CutSprites.dg_floor_cracked, '#241a10', '#523c24', '#8c6b43');
  drawFineGear(w4DgCracked, 16, 16, 5.6, 4.1, 8, {
    outline: '#1c130b', dark: '#78350f', main: '#b45309', light: '#f59e0b', hole: '#241a10'
  });

  const w4DgMoss = twoToneTint(CutSprites.dg_wall_moss, '#21170d', '#5c4326', '#ab8350');
  drawFineGear(w4DgMoss, 16, 16, 6.0, 4.4, 8, {
    outline: '#1c130b', dark: '#92400e', main: '#d97706', light: '#fde047', hole: '#21170d'
  });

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
    barrierLocked: buildW4Barrier(false),
    barrierOpen: buildW4Barrier(true),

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
      RawImages.tent_ext, 0, 0, RawImages.tent_ext.width, RawImages.tent_ext.height, 96, 92, 45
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

// Zeichnet ein edles, geschlossenes Heiliges Kodex-Buch im Tutorial-Stil (mit Stern-Emblem, Goldbeschlag & Levelfarbe!)
function buildClosedSacredBookIcon(coverDark, coverMain, coverLight, starCol = '#fef08a') {
  return createHDTile32((px, rect, ctx) => {
    // Sanfter magischer Schein
    ctx.fillStyle = coverLight;
    ctx.globalAlpha = 0.22;
    ctx.beginPath(); ctx.arc(16, 16, 13, 0, Math.PI * 2); ctx.fill();
    ctx.globalAlpha = 1;

    // Schräg stehender geschlossener Kodex (wie auf den 4 Sockeln im Tutorial!)
    // Dunkle Außenkontur
    for (let y = 4; y <= 27; y++) {
      const tilt = Math.round((16 - y) * 0.22);
      rect(6 + tilt, y, 19, 1, '#140c08');
    }
    // Buchrücken links + Vorderdeckel in Levelfarbe
    for (let y = 5; y <= 24; y++) {
      const tilt = Math.round((16 - y) * 0.22);
      const lx = 7 + tilt;
      rect(lx, y, 3, 1, coverDark);
      rect(lx + 3, y, 14, 1, y === 5 || y === 24 ? '#eab308' : coverMain);
      px(lx + 3, y, coverLight);
      // Goldene Eckbeschläge
      if (y <= 7 || y >= 22) {
        px(lx + 15, y, '#fde047');
        px(lx + 16, y, '#ca8a04');
      }
    }
    // Helle Buchseiten unten + Lesezeichen-Band
    for (let y = 25; y <= 26; y++) {
      const tilt = Math.round((16 - y) * 0.22);
      rect(8 + tilt, y, 16, 1, y === 25 ? '#fef3c7' : '#d6c7a9');
    }
    rect(13, 26, 2, 4, '#facc15');
    px(13, 29, '#eab308');

    // Leuchtendes 4-zackiges Naturgesetz-Sternsymbol auf dem Buchdeckel (wie im Tutorial!)
    const cx = 17, cy = 14;
    [[-3, 0], [3, 0], [0, -4], [0, 4]].forEach(([dx, dy]) => px(cx + dx, cy + dy, '#eab308'));
    [[-2, 0], [2, 0], [0, -3], [0, 3], [-1, -1], [1, -1], [-1, 1], [1, 1], [0, -2], [0, 2]].forEach(([dx, dy]) => px(cx + dx, cy + dy, starCol));
    [[-1, 0], [1, 0], [0, -1], [0, 1], [0, 0]].forEach(([dx, dy]) => px(cx + dx, cy + dy, '#ffffff'));
  });
}

function buildV2GearAndWeaponIcons() {
  const wpSheet = RawImages.dusk_weapons;
  const icSheet = RawImages.icons_full;

  const cropWeapon = (col, row, size = 32) => {
    if (!wpSheet) return null;
    const cw = wpSheet.width / 10;
    const ch = wpSheet.height / 10;
    return cropToCanvas(wpSheet, Math.round(col * cw), Math.round(row * ch), Math.round(cw), Math.round(ch), size, size);
  };

  // WICHTIG: icons_full_32.png hat ein exaktes 32x32-Pixel-Raster (16 Spalten x 61 Zeilen = 512 x 1952 px)!
  const cropFullIcon = (col, row, size = 32) => {
    if (!icSheet) return null;
    const cell = icSheet.width / 16; // exakt 32 px
    const sx = Math.round(col * cell);
    const sy = Math.round(row * cell);
    if (sx + cell > icSheet.width || sy + cell > icSheet.height) return null;
    return cropToCanvas(icSheet, sx, sy, Math.round(cell), Math.round(cell), size, size);
  };

  // 1. DIE 4 GESCHLOSSENEN HEILIGEN BÜCHER IM TUTORIAL-STIL & IN DEN 4 LEVELFARBEN!
  CutSprites.book_icon_1 = buildClosedSacredBookIcon('#064e3b', '#10b981', '#6ee7b7', '#fef08a'); // Welt 1: Smaragdgrün
  CutSprites.book_icon_2 = buildClosedSacredBookIcon('#7f1d1d', '#e11d48', '#fda4af', '#fef08a'); // Welt 2: Rubinrot
  CutSprites.book_icon_3 = buildClosedSacredBookIcon('#1e3a8a', '#0284c7', '#7dd3fc', '#fef08a'); // Welt 3: Saphirblau
  CutSprites.book_icon_4 = buildClosedSacredBookIcon('#78350f', '#d97706', '#fde047', '#ffffff'); // Welt 4: Topasgold

  // 2. WAFFEN AUS Dusk_Weapons 1 Main.png
  if (wpSheet) {
    CutSprites.gear_wpn_training      = cropWeapon(2, 0);
    CutSprites.gear_wpn_w1_thorn      = cropWeapon(3, 4);
    CutSprites.gear_wpn_w1_vitalis    = cropWeapon(4, 1);
    CutSprites.gear_wpn_w1_druidstaff = cropWeapon(3, 7);
    CutSprites.gear_wpn_w2_sunblade   = cropWeapon(3, 2);
    CutSprites.gear_wpn_w2_inferno    = cropWeapon(9, 1);
    CutSprites.gear_wpn_w2_firebow    = cropWeapon(7, 5);
    CutSprites.gear_wpn_w3_runeblade  = cropWeapon(7, 3);
    CutSprites.gear_wpn_w3_cosmos     = cropWeapon(6, 0);
    CutSprites.gear_wpn_w3_scepter    = cropWeapon(5, 7);
    CutSprites.gear_wpn_w4_pendulum   = cropWeapon(7, 0);
    CutSprites.gear_wpn_w4_archimedes = cropWeapon(8, 6);
    CutSprites.gear_wpn_w4_wrench     = cropWeapon(9, 6);

    CutSprites.slot_icon_weapon = cropWeapon(5, 0);

    CutSprites.w1_hammer    = cropWeapon(2, 6);
    CutSprites.w1_icesword  = cropWeapon(3, 0);
    CutSprites.w1_flamebow  = cropWeapon(1, 5);
    CutSprites.w2_boomerang = cropWeapon(9, 8);
    CutSprites.w2_hammer    = cropWeapon(6, 6);
    CutSprites.w2_icesword  = cropWeapon(7, 1);
    CutSprites.w2_flamebow  = cropWeapon(8, 5);
    CutSprites.w3_boomerang = cropWeapon(8, 8);
    CutSprites.w3_hammer    = cropWeapon(7, 6);
    CutSprites.w3_icesword  = cropWeapon(9, 2);
    CutSprites.w3_flamebow  = cropWeapon(4, 5);
    CutSprites.w4_hammer    = cropWeapon(5, 6);
    CutSprites.w4_icesword  = cropWeapon(5, 0);
    CutSprites.w4_flamebow  = cropWeapon(9, 5);

    CutSprites.item_hammer   = CutSprites.w1_hammer;
    CutSprites.item_icesword = CutSprites.w1_icesword;
    CutSprites.item_flamebow = CutSprites.w1_flamebow;

    // V3.2 Meister-Truhen-Waffen aus dusk_weapons.png
    CutSprites.gear_wpn_origin_blade    = cropWeapon(8, 0); // Goldklinge mit Edelstein
    CutSprites.gear_wpn_champion_staff  = cropWeapon(6, 7); // Edler Stab der Jahrgänge
    CutSprites.gear_wpn_chronicle_saber = cropWeapon(8, 1); // Königlicher Chroniken-Säbel
  }

  // 3. EXAKTE 32x32-ZEILEN IN icons_full_32.png (Rüstungen = Zeile 38..41, Stiefel = Zeile 47..48, Schmuck = Zeile 26, 49 & 50!)
  if (icSheet) {
    // Rüstungen & Roben (Zeilen 38, 39, 40, 41 – keine Schilde aus 36/37 mehr!)
    CutSprites.gear_arm_novice     = cropFullIcon(2, 38);  // Braune leichte Schüler-Lederweste
    CutSprites.gear_arm_w1_bark    = cropFullIcon(10, 38); // Grüner Eichenrinden-Harnisch
    CutSprites.gear_arm_w1_emerald = cropFullIcon(9, 40);  // Schwerer grüner Smaragd-Hüterpanzer
    CutSprites.gear_arm_w2_ember   = cropFullIcon(12, 38); // Orangerote Glutleder-Rüstung
    CutSprites.gear_arm_w2_magma   = cropFullIcon(11, 39); // Feuerroter Rubin-Flammenharnisch
    CutSprites.gear_arm_w3_astral  = cropFullIcon(3, 41);  // Blaue Sternenweber-Robe
    CutSprites.gear_arm_w3_aether  = cropFullIcon(12, 39); // Blaue Saphir-Ätherrüstung
    CutSprites.gear_arm_w4_brass   = cropFullIcon(5, 39);  // Messing-Uhrwerkpanzer
    CutSprites.gear_arm_w4_chronos = cropFullIcon(14, 40); // Goldene Topas-Meisterrüstung

    // Echte Stiefel & Beinschienen (Zeilen 47 & 48 – keine Helme/Hüte aus 44/45 mehr!)
    CutSprites.gear_bts_leather    = cropFullIcon(1, 47);  // Braune Leder-Reisestiefel
    CutSprites.gear_bts_w1_moss    = cropFullIcon(7, 47);  // Grüne Moos-Wanderstiefel
    CutSprites.gear_bts_w1_root    = cropFullIcon(1, 48);  // Grün-braune Wurzelwerk-Schienen
    CutSprites.gear_bts_w2_dune    = cropFullIcon(0, 48);  // Sandbraune Wüstenläufer-Stiefel
    CutSprites.gear_bts_w2_phoenix = cropFullIcon(3, 48);  // Feuerrote Glutspur-Beinschienen
    CutSprites.gear_bts_w3_mystic  = cropFullIcon(2, 48);  // Blaue Äther-Stiefel
    CutSprites.gear_bts_w3_scholar = cropFullIcon(4, 48);  // Violette Stiefel der Sternwarte
    CutSprites.gear_bts_w4_gears   = cropFullIcon(6, 48);  // Bronze/Gold-Federwerk-Stiefel
    // Geflügelter Stiefel ganz rechts in Zeile 47 (Spalte 15, Zeile 47), edel in Gold-Weiß eingefärbt!
    const wingedBoot = cropFullIcon(15, 48);
    CutSprites.gear_bts_w4_wind = wingedBoot
      ? twoToneTint(wingedBoot, '#78350f', '#f59e0b', '#ffffff')
      : cropFullIcon(11, 48);

    // Echter Schmuck: Ringe (Zeile 26 & 50), Amulette/Halsketten (Zeile 49), Uhr/Gyroskop (Zeile 14 & 26)
    const baseGoldRing = cropFullIcon(3, 26); // Goldener Edelstein-Ring in Zeile 26
    CutSprites.gear_trk_w1_seed        = baseGoldRing
      ? twoToneTint(baseGoldRing, '#064e3b', '#10b981', '#a7f3d0') // Smaragdgrüner Lebenskeim-Ring
      : cropFullIcon(2, 50);
    CutSprites.gear_trk_w1_heartstone  = cropFullIcon(12, 49); // Grünes Amulett des Waldkönigs (Halskette!)
    CutSprites.gear_trk_w2_emberring   = cropFullIcon(0, 50);  // Gold-Rubin-Ring der Schatzsucher
    CutSprites.gear_trk_w2_crownjewel  = cropFullIcon(1, 50);  // Goldener Rubin-Siegelring des Sonnenfürsten
    CutSprites.gear_trk_w3_sapphire    = cropFullIcon(4, 26);  // Gold-Saphir-Fokusring
    CutSprites.gear_trk_w3_oracle      = cropFullIcon(13, 49); // Blaues Kosmos-Amulett („Auge des Kosmos“)
    CutSprites.gear_trk_w4_pocketwatch = cropFullIcon(11, 14); // Antike Taschenuhr / Chronometer (Zeile 14!)
    CutSprites.gear_trk_w4_gyro        = cropFullIcon(5, 26);  // Silber-goldenes Kompass-/Gyroskop-Artefakt

    // Tab-Basis-Icons (wenn nichts angelegt ist, z. B. bei abgelegtem Schmuck)
    CutSprites.slot_icon_armor   = cropFullIcon(6, 39);
    CutSprites.slot_icon_boots   = cropFullIcon(1, 47);
    CutSprites.slot_icon_trinket = cropFullIcon(3, 26);

    // Bumerangs liegen in Zeile 34 (Zeile 32 waren Zauberstäbe!)
    const boomWood  = cropFullIcon(3, 34);
    const boomSteel = cropFullIcon(4, 34);
    if (boomWood)  { CutSprites.w1_boomerang = boomWood; CutSprites.item_boomerang = boomWood; }
    if (boomSteel) { CutSprites.w4_boomerang = boomSteel; }

    // V3.2 Meister-Truhen-Rüstungen, Stiefel & Schmuck aus icons_full_32.png
    CutSprites.gear_arm_scholar_robe     = cropFullIcon(7, 41);  // Edle rote/samtene Gelehrten-Robe
    CutSprites.gear_arm_champion_plate   = cropFullIcon(13, 40); // Gold-silberner Meisterharnisch
    CutSprites.gear_arm_chronicle_mantle = cropFullIcon(6, 41);  // Königlicher Chroniken-Prachtmantel

    CutSprites.gear_bts_scholar_boots    = cropFullIcon(10, 47); // Feine Schuhe des Ursprungs
    CutSprites.gear_bts_champion_greaves = cropFullIcon(14, 48); // Goldverzierte Meister-Beinschienen
    CutSprites.gear_bts_chronicle_treads = cropFullIcon(5, 48);  // Schwere Chroniken-Schreiter

    CutSprites.gear_trk_origin_talisman  = cropFullIcon(14, 49); // Leuchtendes Ursprungs-Amulett
    CutSprites.gear_trk_champion_seal    = cropFullIcon(2, 50);  // Goldener Meister-Siegelring
    CutSprites.gear_trk_chronicle_brooch = cropFullIcon(9, 52);  // Gold-blauer Ehrenorden / Brosche
  }
}

const assetProgressListeners = new Set();
let assetsFullyReady = false;

export function preloadAllAssets(onProgress = null) {
  if (assetsFullyReady) {
    if (typeof onProgress === 'function') {
      const total = Object.keys(ASSET_FILES).length;
      onProgress({ loaded: total, total, percent: 100, phase: 'ready' });
    }
    return loadPromise;
  }

  if (typeof onProgress === 'function') {
    assetProgressListeners.add(onProgress);
  }

  if (loadPromise) return loadPromise;

  const notify = (payload) => {
    assetProgressListeners.forEach((fn) => {
      try { fn(payload); } catch {}
    });
  };

  loadPromise = (async () => {
    const fileEntries = Object.entries(ASSET_FILES);
    const total = fileEntries.length;
    let loaded = 0;

    notify({ loaded: 0, total, percent: 2, phase: 'download' });

    const entries = await Promise.all(
      fileEntries.map(async ([key, url]) => {
        const img = await loadSingleImage(url);
        loaded++;
        // 0% bis 88% für echte Datei-Downloads, letzte 12% für das Pixel-Art-Zuschneiden
        const pct = Math.round((loaded / Math.max(1, total)) * 88);
        notify({ loaded, total, percent: pct, key, phase: 'download' });
        return [key, img];
      })
    );

    entries.forEach(([k, img]) => { RawImages[k] = img; });

    notify({ loaded: total, total, percent: 94, phase: 'build' });
    // Kurzer Frame-Yield, damit der Browser den 94%-Balken vor dem Canvas-Slicing zeichnet!
    await new Promise((r) => requestAnimationFrame(r));

    buildCutSprites();
    assetsFullyReady = true;
    notify({ loaded: total, total, percent: 100, phase: 'ready' });
    assetProgressListeners.clear();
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
  if (RawImages.chest3) {
      CutSprites.chest_gold = cropToCanvas(RawImages.chest3, 0, 40, 256, 216, 64, 58);
      CutSprites.chest_academy = twoToneTint(CutSprites.chest_gold, '#08203e', '#0ea5e9', '#e0f2fe');
    }

  // 7. ICONS & TROPHÄEN AUS icons.png
  if (RawImages.icons) {
    // Ursprüngliche Tränke, Sanduhr, Schriftrolle & Status-Icons
    CutSprites.icon_potion_heal   = cropIcon(0, 9, 32);
    CutSprites.icon_potion_mana   = cropIcon(1, 9, 32);
    CutSprites.icon_potion_shield = cropIcon(2, 9, 32);
    // Rubin ohne linken transparenten Rand exakt mittig auf 32x32 ausschneiden!
    CutSprites.icon_ruby = cropToCanvas(RawImages.icons, 15 * 32 + 6, 12 * 32 + 4, 22, 24, 32, 32);

    // Die 4 weltspezifischen Edelsteine (Smaragd, Rubin, Saphir, Topas)
    CutSprites.icon_gem_1 = twoToneTint(CutSprites.icon_ruby, '#064e3b', '#10b981', '#a7f3d0'); // Welt 1: Wald-Smaragd (Grün)
    CutSprites.icon_gem_2 = CutSprites.icon_ruby;                                               // Welt 2: Glut-Rubin (Rot)
    CutSprites.icon_gem_3 = twoToneTint(CutSprites.icon_ruby, '#1e3a8a', '#0ea5e9', '#bae6fd'); // Welt 3: Astral-Saphir (Blau)
    CutSprites.icon_gem_4 = twoToneTint(CutSprites.icon_ruby, '#78350f', '#f59e0b', '#fef08a'); // Welt 4: Chronos-Topas (Gold)

    // Globale Meilenstein-Währung: Weiß-silberner Akademie-Diamant aus icons.png (Spalte 4, Zeile 17)
    CutSprites.icon_diamond = cropIcon(4, 17, 32);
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
    CutSprites.icon_scroll        = cropIcon(10, 13, 32);

    // Trophäen
    CutSprites.trophy_sub1        = cropIcon(9, 11, 32);
    CutSprites.trophy_boss        = cropIcon(9, 5, 32);
    CutSprites.trophy_no_wrong    = cropIcon(8, 13, 32);
    CutSprites.trophy_no_mana     = cropIcon(1, 18, 32);
    CutSprites.trophy_no_heal     = cropIcon(2, 6, 32);
    CutSprites.trophy_defeated    = cropIcon(0, 0, 32);
    CutSprites.trophy_pet         = cropIcon(7, 12, 32);
    CutSprites.trophy_chest       = cropIcon(11, 13, 32);
    CutSprites.trophy_5stars      = cropIcon(4, 17, 32);
    CutSprites.trophy_master      = cropIcon(3, 17, 32);

    // Individuelle permanente Welt-Ausrüstungen (Welt 1–4, Kl. 7 & 9)
    CutSprites.eq_w1_armor        = cropIcon(6, 7, 32);
    CutSprites.eq_w1_ring         = cropIcon(4, 8, 32);
    CutSprites.eq_w2_mirror       = cropIcon(1, 11, 32);
    CutSprites.eq_w2_shield       = cropIcon(1, 6, 32);
    CutSprites.eq_w2_amulet       = cropIcon(7, 8, 32);
    CutSprites.eq_w3_armor        = cropIcon(5, 7, 32);
    CutSprites.eq_w3_jewel        = cropIcon(5, 8, 32);
    CutSprites.eq_w4_armor        = cropIcon(7, 7, 32);
    CutSprites.eq_w4_neck         = cropIcon(6, 8, 32);

    // Individuelle Level-Waffen / Artefakte pro Welt
    CutSprites.w1_boomerang       = cropIcon(6, 6, 32);
    CutSprites.w1_hammer          = cropIcon(10, 5, 32);
    CutSprites.w1_icesword        = cropIcon(2, 5, 32);
    CutSprites.w1_flamebow        = cropIcon(3, 6, 32);

    CutSprites.w2_boomerang       = cropIcon(14, 5, 32);
    CutSprites.w2_hammer          = cropIcon(12, 5, 32);
    CutSprites.w2_icesword        = cropIcon(5, 5, 32);
    CutSprites.w2_flamebow        = cropIcon(9, 6, 32);

    CutSprites.w3_boomerang       = cropIcon(5, 6, 32);
    CutSprites.w3_hammer          = cropIcon(5, 10, 32);
    CutSprites.w3_icesword        = cropIcon(7, 5, 32);
    CutSprites.w3_flamebow        = cropIcon(8, 6, 32);

    CutSprites.w4_boomerang       = cropIcon(4, 6, 32);
    CutSprites.w4_hammer          = cropIcon(11, 5, 32);
    CutSprites.w4_icesword        = cropIcon(8, 5, 32);
    CutSprites.w4_flamebow        = cropIcon(11, 6, 32);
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
  buildV2GearAndWeaponIcons()
}

export function spriteImg(spriteKey, fallbackEmoji = '✨', cssClasses = 'w-7 h-7 inline-block object-contain') {
  const canvas = CutSprites[spriteKey];
  if (!canvas) return `<span>${fallbackEmoji}</span>`;
  return `<img src="${canvas.toDataURL()}" alt="" class="${cssClasses}" style="image-rendering:pixelated;" />`;
}

export const WORLD_GEM_META = {
  1: { key: 'icon_gem_1', name: 'Smaragde', singular: 'Smaragd', emoji: '🟢', textClass: 'text-emerald-400', borderClass: 'border-emerald-500/50', badgeBg: 'bg-emerald-950/90' },
  2: { key: 'icon_gem_2', name: 'Rubine',   singular: 'Rubin',   emoji: '🔴', textClass: 'text-rose-400',    borderClass: 'border-rose-500/50',    badgeBg: 'bg-rose-950/90' },
  3: { key: 'icon_gem_3', name: 'Saphire',  singular: 'Saphir',  emoji: '🔵', textClass: 'text-sky-400',     borderClass: 'border-sky-500/50',     badgeBg: 'bg-sky-950/90' },
  4: { key: 'icon_gem_4', name: 'Topase',   singular: 'Topas',   emoji: '🟡', textClass: 'text-amber-400',   borderClass: 'border-amber-500/50',   badgeBg: 'bg-amber-950/90' }
};

export function getWorldGemMeta(worldId = 1) {
  return WORLD_GEM_META[worldId] || WORLD_GEM_META[1];
}

export function gearIconHtml(itemOrId, cssClasses = 'w-7 h-7 inline-block object-contain') {
  const isObj = itemOrId && typeof itemOrId === 'object';
  const id = isObj ? itemOrId.id : String(itemOrId || '');
  const key = (isObj && itemOrId.spriteKey) ? itemOrId.spriteKey : `gear_${id}`;
  const fallback = (isObj && itemOrId.icon) ? itemOrId.icon : '⚔️';
  return spriteImg(key, fallback, cssClasses);
}