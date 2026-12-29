// js/storyTutorialV2.js
// Komplettes Vollbild-Papyrus-Intro + Abgerundetes Gewitternacht-Tutorial (Level 0):
// 1. Klare Trennung: "Ring" (dauerhafte Ausrüstung im Inventar) vs. echtes "Artefakt" (Level-Artefakt zum Besiegen geschützter Gegner!)
// 2. Hof 1/2: Ring-Truhe -> Ring im Inventar anlegen -> Welt-1-Gegner (nur mit gefundenem Artefakt aus der Artefakt-Truhe besiegbar!) -> Trank nutzen -> Nordtor-Ranken
// 3. Hof 2/2: Neuer Feuer-Erzmagier (Sprite-Sheets Idle/Move/Attack/Take Hit/Death) mit Zeitlimit & 2 Pflicht-Treffern!

import { WORLD_CONTENT } from './catalog.js';
import {
  playerState,
  saveState,
  addWorldGems,
  awardDiamonds,
  addPotion,
  getPotionCount,
  consumePotion,
  unlockGear,
  unlockSpecialPet
} from './state.js';
import * as ItemsMod from './itemsV2.js';
import { preloadAllAssets, CutSprites, spriteImg } from './sprites.js';
import { drawPaperDollHero, drawHeroFootAura } from './paperDoll.js';
import { SoundFX } from './dungeon.js?v=351';
import { MusicEngine } from './music.js';
import { withLoadingScreen } from './loadingScreen.js';

const CW = 416;
const CH = 416;
const TILE = 32;

// Liest den Ausrüstungs-Katalog dynamisch aus itemsV2.js aus
const GEAR_ITEMS = (() => {
  const direct = ItemsMod.GEAR_ITEMS || ItemsMod.GEAR_CATALOG || ItemsMod.V2_GEAR_CATALOG || ItemsMod.ALL_GEAR || ItemsMod.ITEMS_V2;
  if (direct && !Array.isArray(direct) && typeof direct === 'object') return direct;

  const map = {};
  for (const val of Object.values(ItemsMod)) {
    if (Array.isArray(val)) {
      val.forEach(it => { if (it && it.id && it.slot) map[it.id] = it; });
    } else if (val && typeof val === 'object') {
      Object.values(val).forEach(it => { if (it && typeof it === 'object' && it.id && it.slot) map[it.id] = it; });
    }
  }
  return map;
})();

// Wählt den ersten Ring (slot === 'trinket') aus deinem Katalog für die Tutorial-Truhe
const TUTORIAL_RING_ID = GEAR_ITEMS.trinket_w1_amber
  ? 'trinket_w1_amber'
  : (Object.keys(GEAR_ITEMS).find(k => GEAR_ITEMS[k].slot === 'trinket') || null);

/* ================= STORY-SEITEN AUF VOLLBILD-PAPYRUS ================= */
const PROLOGUE_SLIDES = [
  {
    scene: 'panel_1_static',
    chapter: 'DIE CHRONIK VON QUESTLAND • TEIL I',
    title: 'I. Das Herz von Questland',
    text: 'Seit Anbeginn der Zeit war die große Bibliothek der Questakademie das pulsierende Herz von Questland. Generation für Generation schöpften die Bewohner aus ihren Schriften, und vier heilige Bücher bewahrten das höchste Wissen über die Gesetzmäßigkeiten der Natur – gehütet und weitergegeben nur an jene, die sich als würdig erwiesen.'
  },
  {
    scene: 'panel_2_static',
    chapter: 'DIE CHRONIK VON QUESTLAND • TEIL II',
    title: 'II. Die Legende des fünften Bandes',
    text: 'Doch in einer stürmischen Gewitternacht brach das Gleichgewicht. Getrieben von unstillbarem Ehrgeiz stieß einer der brillantesten Schüler der Akademie auf eine alte Legende: die Existenz eines fünften Bandes – des Buches über das dunkle Wissen. Hinter schweren Regalen spürte er einen vergessenen Geheimgang auf, stieg hinab in die Schatten und brach das Siegel des verbotenen Werkes.'
  },
  {
    scene: 'panel_3_transform',
    chapter: 'DIE CHRONIK VON QUESTLAND • TEIL III',
    title: 'III. Der Aufstieg von Questlord',
    text: 'Kaum hatte er die erste Seite aufgeschlagen, verschlang ihn die finstere Macht! Unter violetten Blitzen wurde aus dem einstigen Musterschüler der dunkle Magier Questlord. Mit einem mächtigen Fluch versiegelte er die Bibliothek und riss die vier heiligen Bücher der Naturgesetze an sich.'
  },
  {
    scene: 'panel_4_scatter',
    chapter: 'DIE CHRONIK VON QUESTLAND • TEIL IV',
    title: 'IV. Eine letzte Hoffnung',
    text: 'Die vier Bücher wurden in die entlegensten Winkel des Reiches geschleudert! Plötzlich schossen dornige Barrieren aus dem Boden und finstere Kreaturen tauchten überall auf, um Wege und Truhen mit Rätseln zu versperren. Dunkelheit liegt über Questland … doch Schüler Questen erhebt sein Schwert!'
  },
  {
    scene: 'full_chronicle_overview',
    chapter: 'DIE CHRONIK VON QUESTLAND • GESAMTTAFEL',
    title: 'Das Schicksal liegt in deiner Hand',
    text: 'Befreie den Akademie-Schlossplatz, erobere die vier heiligen Bücher aus den Dungeons von Questland zurück und brich Questlords dunkles Siegel!'
  }
];

const BRIDGE_SLIDES = [
  {
    scene: 'courtyard_gate',
    chapter: 'AUFBRUCH • LEVEL 0',
    title: 'Der verfluchte Schlossplatz',
    text: 'Mit dem Übungsschwert in der Hand tritt Questen hinaus in den peitschenden Gewitterregen des Akademie-Hofs. Vor dem großen Haupttor wuchern Questlords violette Dornenranken – und ein mächtiger Feuer-Inquisitor bewacht den Schlossplatz!'
  }
];

/* ================= CHRONIK-BILD, HOF-KARTEN, QUESTLORD & FEUER-MAGIER-SPRITES ================= */
export const QuestlordSprites = {
  epilogueImg: null,
  epiloguePanels: {},
  loaded: false,
  walk: [],
  attack: [],
  // Der neue rote Feuer-Erzmagier (für Tutorial-Boss & späteren allerletzten Gegner Wiederverwendbar!)
  fireBoss: {
    idle: [],
    move: [],
    attack: [],
    hit: [],
    death: []
  },
  chronicleImg: null,
  panels: {},
  books: [],
  darkBook: null,
  libraryRoomImg: null,
  courtyardBridgeImg: null,
  courtyardMap1Img: null,
  courtyardMap2Img: null
};

function tryLoadFirstImage(urls) {
  return new Promise((resolve) => {
    let i = 0;
    const next = () => {
      if (i >= urls.length) return resolve(null);
      const url = urls[i++];
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = next;
      img.src = encodeURI(url);
    };
    next();
  });
}

/**
 * Schneidet einen horizontalen Sprite-Sheet-Streifen (z. B. 1200x150 -> 8 Frames à 150x150)
 * vollautomatisch in quadratische Einzel-Canvases und trimmt dabei den großen leeren Rand optimal zurecht!
 */
/**
 * Schneidet einen horizontalen Sprite-Streifen (z. B. 8x 150x150) OHNE Verschieben des Mittelpunkts
 * in seine exakten Original-Quadrate und misst einmalig den Fußpunkt, damit Idle, Move, Attack, Hit & Death
 * nahtlos und ohne Springen ineinander übergehen!
 */
function sliceHorizontalSpriteStrip(stripImg, expectedFrames = null) {
  if (!stripImg || !stripImg.naturalHeight) return [];
  const fh = stripImg.naturalHeight;
  const fw = expectedFrames
    ? Math.round(stripImg.naturalWidth / expectedFrames)
    : fh;
  const count = Math.max(1, Math.round(stripImg.naturalWidth / fw));

  // Unterste sichtbare Pixelzeile (Fußsohle) über alle Frames messen, damit die Füße exakt im Kreis stehen
  const probe = document.createElement('canvas');
  probe.width = fw;
  probe.height = fh;
  const pCtx = probe.getContext('2d', { willReadFrequently: true });
  let maxFootY = Math.round(fh * 0.72);
  let minTopY = Math.round(fh * 0.28);
  let foundPixels = false;

  for (let i = 0; i < count; i++) {
    pCtx.clearRect(0, 0, fw, fh);
    pCtx.drawImage(stripImg, i * fw, 0, fw, fh, 0, 0, fw, fh);
    const data = pCtx.getImageData(0, 0, fw, fh).data;
    for (let y = 0; y < fh; y++) {
      for (let x = 0; x < fw; x++) {
        if (data[(y * fw + x) * 4 + 3] > 20) {
          if (!foundPixels) { minTopY = y; maxFootY = y; foundPixels = true; }
          if (y < minTopY) minTopY = y;
          if (y > maxFootY) maxFootY = y;
        }
      }
    }
  }

  const bodyHeight = Math.max(24, maxFootY - minTopY + 1);
  const frames = [];

  for (let i = 0; i < count; i++) {
    const fc = document.createElement('canvas');
    fc.width = fw;
    fc.height = fh;
    fc.__footY = maxFootY;
    fc.__bodyH = bodyHeight;
    const fCtx = fc.getContext('2d');
    fCtx.imageSmoothingEnabled = false;
    fCtx.drawImage(stripImg, i * fw, 0, fw, fh, 0, 0, fw, fh);
    frames.push(fc);
  }
  return frames;
}

function cropNormalizedRegion(img, nx, ny, nw, nh) {
  const sx = Math.round(img.naturalWidth * nx);
  const sy = Math.round(img.naturalHeight * ny);
  const sw = Math.max(8, Math.round(img.naturalWidth * nw));
  const sh = Math.max(8, Math.round(img.naturalHeight * nh));

  const c = document.createElement('canvas');
  c.width = sw;
  c.height = sh;
  const ctx = c.getContext('2d');
  ctx.drawImage(img, sx, sy, sw, sh, 0, 0, sw, sh);
  return c;
}

function cropPolygonBook(img, polyPoints) {
  const W = img.naturalWidth;
  const H = img.naturalHeight;
  const xs = polyPoints.map(p => p[0] * W);
  const ys = polyPoints.map(p => p[1] * H);

  const pad = 4;
  const minX = Math.max(0, Math.floor(Math.min(...xs)) - pad);
  const minY = Math.max(0, Math.floor(Math.min(...ys)) - pad);
  const maxX = Math.min(W, Math.ceil(Math.max(...xs)) + pad);
  const maxY = Math.min(H, Math.ceil(Math.max(...ys)) + pad);
  const bw = Math.max(8, maxX - minX);
  const bh = Math.max(8, maxY - minY);

  const c = document.createElement('canvas');
  c.width = bw;
  c.height = bh;
  const ctx = c.getContext('2d');

  ctx.save();
  ctx.beginPath();
  polyPoints.forEach(([px, py], idx) => {
    const lx = px * W - minX;
    const ly = py * H - minY;
    if (idx === 0) ctx.moveTo(lx, ly);
    else ctx.lineTo(lx, ly);
  });
  ctx.closePath();
  ctx.clip();
  ctx.drawImage(img, minX, minY, bw, bh, 0, 0, bw, bh);
  ctx.restore();

  return c;
}

function buildCleanPanel4WithoutBooks(fullImg, p4Crop) {
  const c = cropNormalizedRegion(fullImg, p4Crop.nx, p4Crop.ny, p4Crop.nw, p4Crop.nh);
  const ctx = c.getContext('2d');
  const W = fullImg.naturalWidth;
  const H = fullImg.naturalHeight;
  const ox = Math.round(W * p4Crop.nx);
  const oy = Math.round(H * p4Crop.ny);

  const globalBookBoxes = [
    { x: 0.556, y: 0.676, w: 0.056, h: 0.115, sampleDx: -0.040, sampleDy: 0.010 },
    { x: 0.654, y: 0.630, w: 0.055, h: 0.112, sampleDx: 0.048,  sampleDy: 0.005 },
    { x: 0.754, y: 0.632, w: 0.055, h: 0.112, sampleDx: 0.046,  sampleDy: 0.018 },
    { x: 0.854, y: 0.675, w: 0.056, h: 0.112, sampleDx: -0.052, sampleDy: -0.008 }
  ];

  globalBookBoxes.forEach(b => {
    const dstX = Math.round(b.x * W) - ox;
    const dstY = Math.round(b.y * H) - oy;
    const bw   = Math.round(b.w * W);
    const bh   = Math.round(b.h * H);
    const srcX = Math.max(0, Math.min(W - bw, Math.round((b.x + b.sampleDx) * W)));
    const srcY = Math.max(0, Math.min(H - bh, Math.round((b.y + b.sampleDy) * H)));

    [1.08, 0.85].forEach((sc, pass) => {
      ctx.save();
      ctx.filter = pass === 0 ? 'blur(5px)' : 'blur(1.5px)';
      ctx.globalAlpha = pass === 0 ? 0.92 : 1.0;
      ctx.beginPath();
      ctx.ellipse(dstX + bw / 2, dstY + bh / 2, (bw / 2) * sc, (bh / 2) * sc, 0, 0, Math.PI * 2);
      ctx.clip();
      ctx.drawImage(fullImg, srcX, srcY, bw, bh, dstX, dstY, bw, bh);
      ctx.restore();
    });
  });

  return c;
}

export async function preloadQuestlordAndStoryAssets() {
  if (QuestlordSprites.loaded) return;

  const walkPromises = [1, 2, 3, 4].map(n =>
    tryLoadFirstImage([`./assets/walk_0${n}.png`, `./assets/walk_0${n}_2.png`, `./assets/questlord/walk_0${n}.png`])
  );
  const atkPromises = [1, 2, 3, 4].map(n =>
    tryLoadFirstImage([`./assets/attack_0${n}.png`, `./assets/attack_0${n}_2.png`, `./assets/questlord/attack_0${n}.png`])
  );

  // Die 5 neuen Sprite-Streifen des Feuer-Erzmagiers laden
  const fbIdleP   = tryLoadFirstImage(['./assets/Idle.png', './assets/fire_wizard/Idle.png', './assets/idle.png']);
  const fbMoveP   = tryLoadFirstImage(['./assets/Move.png', './assets/fire_wizard/Move.png', './assets/move.png']);
  const fbAttackP = tryLoadFirstImage(['./assets/Attack.png', './assets/fire_wizard/Attack.png', './assets/attack.png']);
  const fbHitP    = tryLoadFirstImage(['./assets/Take Hit.png', './assets/Take_Hit.png', './assets/fire_wizard/Take Hit.png', './assets/take_hit.png']);
  const fbDeathP  = tryLoadFirstImage(['./assets/Death.png', './assets/fire_wizard/Death.png', './assets/death.png']);

  const chroniclePromise = tryLoadFirstImage([
    './assets/story_chronik.jpeg',
    './assets/Gemini_Generated_Image_b8798a56e6b8e217.jpeg', './Gemini_Generated_Image_b8798a56e6b8e217.jpeg','./assets/story_chronik.jpg', './assets/story_chronik.png'
  ]);
  const epiloguePromise = tryLoadFirstImage([
    './assets/story_epilog.jpeg',
    './assets/story_epilog.jpg',
    './assets/story_epilog.png'
  ]);
  const libRoomPromise = tryLoadFirstImage(['./assets/tut_library_ruined.jpeg','./assets/tut_library_ruined.jpg','./assets/tut_library_ruined.png']);
  const bridgeImgPromise = tryLoadFirstImage(['./assets/tut_courtyard_bridge.jpeg', './assets/tut_courtyard_bridge.jpg','./assets/tut_courtyard_bridge.png']);
  const map1Promise = tryLoadFirstImage(['./assets/tut_courtyard_1.jpeg','./assets/tut_courtyard_1.jpg',  './assets/tut_courtyard_1.png']);
  const map2Promise = tryLoadFirstImage(['./assets/tut_courtyard_2.jpeg', './assets/tut_courtyard_2.jpg','./assets/tut_courtyard_2.png']);

  const [
    wImgs, aImgs,
    fbIdleImg, fbMoveImg, fbAtkImg, fbHitImg, fbDeathImg,
    chronImg, epilogImg, libRoomImg, bridgeImg, map1Img, map2Img
  ] = await Promise.all([
    Promise.all(walkPromises),
    Promise.all(atkPromises),
    fbIdleP, fbMoveP, fbAttackP, fbHitP, fbDeathP,
    chroniclePromise,
    epiloguePromise,
    libRoomPromise,
    bridgeImgPromise,
    map1Promise,
    map2Promise
  ]);

  QuestlordSprites.walk = wImgs.filter(Boolean);
  QuestlordSprites.attack = aImgs.filter(Boolean);

  // Feuer-Erzmagier-Streifen in scharfe Einzel-Frames schneiden
  QuestlordSprites.fireBoss.idle   = sliceHorizontalSpriteStrip(fbIdleImg, 8);
  QuestlordSprites.fireBoss.move   = sliceHorizontalSpriteStrip(fbMoveImg, 8);
  QuestlordSprites.fireBoss.attack = sliceHorizontalSpriteStrip(fbAtkImg, 8);
  QuestlordSprites.fireBoss.hit    = sliceHorizontalSpriteStrip(fbHitImg, 3);
  QuestlordSprites.fireBoss.death  = sliceHorizontalSpriteStrip(fbDeathImg, 5);

  QuestlordSprites.chronicleImg = chronImg;
  QuestlordSprites.libraryRoomImg = libRoomImg;
  QuestlordSprites.courtyardBridgeImg = bridgeImg;
  QuestlordSprites.courtyardMap1Img = map1Img;
  QuestlordSprites.courtyardMap2Img = map2Img;

  if (chronImg && chronImg.naturalWidth > 100) {
    const p1Crop = { nx: 0.044, ny: 0.134, nw: 0.452, nh: 0.416 };
    const p2Crop = { nx: 0.504, ny: 0.134, nw: 0.452, nh: 0.416 };
    const p3Crop = { nx: 0.044, ny: 0.554, nw: 0.452, nh: 0.418 };
    const p4Crop = { nx: 0.504, ny: 0.554, nw: 0.452, nh: 0.418 };

    QuestlordSprites.panels = {
      p1: cropNormalizedRegion(chronImg, p1Crop.nx, p1Crop.ny, p1Crop.nw, p1Crop.nh),
      p1Interior: cropNormalizedRegion(chronImg, 0.062, 0.194, 0.416, 0.268),
      p2: cropNormalizedRegion(chronImg, p2Crop.nx, p2Crop.ny, p2Crop.nw, p2Crop.nh),
      p3: cropNormalizedRegion(chronImg, p3Crop.nx, p3Crop.ny, p3Crop.nw, p3Crop.nh),
      p4: cropNormalizedRegion(chronImg, p4Crop.nx, p4Crop.ny, p4Crop.nw, p4Crop.nh),
      p4Clean: buildCleanPanel4WithoutBooks(chronImg, p4Crop)
    };

    QuestlordSprites.books = [
      cropPolygonBook(chronImg, [[0.200, 0.340], [0.226, 0.335], [0.235, 0.386], [0.208, 0.393]]),
      cropPolygonBook(chronImg, [[0.241, 0.338], [0.266, 0.336], [0.272, 0.388], [0.245, 0.392]]),
      cropPolygonBook(chronImg, [[0.281, 0.336], [0.305, 0.339], [0.301, 0.392], [0.276, 0.388]]),
      cropPolygonBook(chronImg, [[0.319, 0.335], [0.344, 0.342], [0.334, 0.393], [0.310, 0.387]])
    ];

    QuestlordSprites.darkBook = cropPolygonBook(chronImg, [
      [0.838, 0.258],
      [0.869, 0.274],
      [0.854, 0.342],
      [0.822, 0.332]
    ]);
  }
  QuestlordSprites.epilogueImg = epilogImg;
    if (epilogImg && epilogImg.naturalWidth > 100) {
      QuestlordSprites.epiloguePanels = {
        p5: cropNormalizedRegion(epilogImg, 0.044, 0.134, 0.452, 0.416), // V. Der gebrochene Schattenbann
        p6: cropNormalizedRegion(epilogImg, 0.504, 0.134, 0.452, 0.416), // VI. Das Flüstern der Ur-Flamme
        p7: cropNormalizedRegion(epilogImg, 0.044, 0.554, 0.452, 0.418), // VII. Die Läuterung des fünften Bandes
        p8: cropNormalizedRegion(epilogImg, 0.504, 0.554, 0.452, 0.418)  // VIII. Das Goldene Zeitalter
      };
    }
  QuestlordSprites.loaded = true;
}

/* ================= INTRO-MUSIK & GEWITTER-DONNER ================= */
let introAudioCtx = null;
let introMusicInterval = null;
let introStepIdx = 0;
let musicWasActiveBeforeIntro = true;

const trackedExternalContexts = new Set();
if (typeof window !== 'undefined' && !window.__qaAudioHooked) {
  window.__qaAudioHooked = true;
  const OrigAC = window.AudioContext || window.webkitAudioContext;
  if (OrigAC) {
    const PatchedAC = function (...args) {
      const instance = new OrigAC(...args);
      if (!instance.__isIntroCtx) trackedExternalContexts.add(instance);
      return instance;
    };
    PatchedAC.prototype = OrigAC.prototype;
    try {
      window.AudioContext = PatchedAC;
      if (window.webkitAudioContext) window.webkitAudioContext = PatchedAC;
    } catch {}
  }
}

function isUserMusicMutedExplicitly() {
  if (SoundFX?.enabled === false) return true;
  if (typeof MusicEngine?.muted === 'boolean' && MusicEngine.muted === true) return true;
  if (typeof MusicEngine?.enabled === 'boolean' && MusicEngine.enabled === false) return true;
  const invMusicBtn = document.getElementById('btn-inv-music-toggle');
  if (invMusicBtn && /🔇/.test(invMusicBtn.textContent || '')) return true;
  return false;
}

function forceSilenceBackgroundMusic() {
  musicWasActiveBeforeIntro = !isUserMusicMutedExplicitly();
  try {
    if (typeof MusicEngine?.stop === 'function') MusicEngine.stop();
    if (typeof MusicEngine?.pause === 'function') MusicEngine.pause();
    if (typeof MusicEngine?.setMuted === 'function') MusicEngine.setMuted(true);
    if (typeof MusicEngine?.setDucked === 'function') MusicEngine.setDucked(true);
    trackedExternalContexts.forEach(ctx => {
      if (ctx && ctx !== introAudioCtx && ctx.state === 'running') ctx.suspend?.();
    });
    if (MusicEngine?.ctx && MusicEngine.ctx !== introAudioCtx && MusicEngine.ctx.state === 'running') {
      MusicEngine.ctx.suspend?.();
    }
  } catch {}
}

function restoreBackgroundMusicAfterIntro() {
  try {
    trackedExternalContexts.forEach(ctx => {
      if (ctx && ctx.state === 'suspended') ctx.resume?.();
    });
    if (MusicEngine?.ctx?.state === 'suspended') MusicEngine.ctx.resume?.();
    if (typeof MusicEngine?.setDucked === 'function') MusicEngine.setDucked(false);
    if (musicWasActiveBeforeIntro && typeof MusicEngine?.setMuted === 'function') {
      MusicEngine.setMuted(false);
    }
  } catch {}
}

function ensureIntroAudioContext() {
  const OrigAC = window.AudioContext || window.webkitAudioContext;
  if (!OrigAC) return null;
  if (!introAudioCtx) {
    introAudioCtx = new OrigAC();
    introAudioCtx.__isIntroCtx = true;
    trackedExternalContexts.delete(introAudioCtx);
  }
  if (introAudioCtx.state === 'suspended') introAudioCtx.resume();
  return introAudioCtx;
}

function playThunderCrack(intensity = 1.0) {
  if (SoundFX?.enabled === false) return;
  try {
    const ctx = ensureIntroAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const dur = 1.35;

    const bufSize = Math.floor(ctx.sampleRate * dur);
    const noiseBuf = ctx.createBuffer(1, bufSize, ctx.sampleRate);
    const data = noiseBuf.getChannelData(0);
    for (let i = 0; i < bufSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / bufSize, 1.8);
    }

    const noiseSrc = ctx.createBufferSource();
    noiseSrc.buffer = noiseBuf;
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1900 * intensity, now);
    filter.frequency.exponentialRampToValueAtTime(110, now + dur);

    const nGain = ctx.createGain();
    nGain.gain.setValueAtTime(0.22 * intensity, now);
    nGain.gain.exponentialRampToValueAtTime(0.001, now + dur);

    noiseSrc.connect(filter).connect(nGain).connect(ctx.destination);
    noiseSrc.start(now);
    noiseSrc.stop(now + dur);

    const sub = ctx.createOscillator();
    const sGain = ctx.createGain();
    sub.type = 'sawtooth';
    sub.frequency.setValueAtTime(92, now);
    sub.frequency.exponentialRampToValueAtTime(34, now + 0.95);
    sGain.gain.setValueAtTime(0.13 * intensity, now);
    sGain.gain.exponentialRampToValueAtTime(0.001, now + 1.0);
    sub.connect(sGain).connect(ctx.destination);
    sub.start(now);
    sub.stop(now + 1.05);
  } catch {}
}

function startDramaticIntroMusic() {
  stopDramaticIntroMusic(false);
  const explicitlyMuted = isUserMusicMutedExplicitly();
  forceSilenceBackgroundMusic();
  if (explicitlyMuted) return;

  try {
    const ctx = ensureIntroAudioContext();
    if (!ctx) return;

    const melody = [
      293.66, 349.23, 440.00, 587.33,  523.25, 440.00, 349.23, 329.63,
      261.63, 329.63, 392.00, 523.25,  466.16, 392.00, 329.63, 277.18
    ];
    const bass = [146.83, 130.81, 116.54, 110.00];
    introStepIdx = 0;

    const playTick = () => {
      if (!introAudioCtx || SoundFX?.enabled === false) return;
      trackedExternalContexts.forEach(c => {
        if (c && c !== introAudioCtx && c.state === 'running') c.suspend?.();
      });

      const now = introAudioCtx.currentTime;
      const freq = melody[introStepIdx % melody.length];

      const osc = introAudioCtx.createOscillator();
      const gain = introAudioCtx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.06, now + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.45);
      osc.connect(gain).connect(introAudioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.47);

      if (introStepIdx % 4 === 0) {
        const bFreq = bass[Math.floor(introStepIdx / 4) % bass.length];
        const bOsc = introAudioCtx.createOscillator();
        const bGain = introAudioCtx.createGain();
        bOsc.type = 'sine';
        bOsc.frequency.setValueAtTime(bFreq, now);
        bGain.gain.setValueAtTime(0.001, now);
        bGain.gain.linearRampToValueAtTime(0.085, now + 0.08);
        bGain.gain.exponentialRampToValueAtTime(0.001, now + 1.5);
        bOsc.connect(bGain).connect(introAudioCtx.destination);
        bOsc.start(now);
        bOsc.stop(now + 1.55);
      }
      introStepIdx++;
    };

    playTick();
    introMusicInterval = setInterval(playTick, 400);
  } catch {}
}

function stopDramaticIntroMusic(andRestore = true) {
  if (introMusicInterval) {
    clearInterval(introMusicInterval);
    introMusicInterval = null;
  }
  if (andRestore) restoreBackgroundMusicAfterIntro();
}

/* ================= LOOP- & EVENT-CLEANUP ================= */
let tutAnimId = null;
let typeTimer = null;
let tutQuizTimer = null;
let tutKeyHandlerDown = null;
let tutKeyHandlerUp = null;

function stopAllTutorialLoops() {
  if (tutAnimId) { cancelAnimationFrame(tutAnimId); tutAnimId = null; }
  if (typeTimer) { clearInterval(typeTimer); typeTimer = null; }
  if (tutQuizTimer) { clearInterval(tutQuizTimer); tutQuizTimer = null; }
  if (tutKeyHandlerDown) { window.removeEventListener('keydown', tutKeyHandlerDown); tutKeyHandlerDown = null; }
  if (tutKeyHandlerUp) { window.removeEventListener('keyup', tutKeyHandlerUp); tutKeyHandlerUp = null; }
}

export function closeStoryTutorialOverlay() {
  stopAllTutorialLoops();
  stopDramaticIntroMusic(true);
  document.getElementById('v2-story-tutorial-overlay')?.remove();
}

export function drawFireInquisitorBoss(ctx, cx, footY, targetHeight, tick, {
  state = 'idle', // 'idle' | 'move' | 'attack' | 'hit' | 'death'
  stateTick = 0,
  faceLeft = true // Standardmäßig nach links ausgerichtet!
} = {}) {
  const fb = QuestlordSprites.fireBoss;
  let frames = fb[state];
  if (!frames || !frames.length) frames = fb.idle.length ? fb.idle : fb.attack;

  ctx.save();
  ctx.fillStyle = 'rgba(0, 0, 0, 0.42)';
  ctx.beginPath();
  ctx.ellipse(cx, footY + 3, targetHeight * 0.34, targetHeight * 0.11, 0, 0, Math.PI * 2);
  ctx.fill();

  if (state !== 'death') {
    ctx.strokeStyle = 'rgba(251, 146, 60, 0.72)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(cx, footY + 3, targetHeight * 0.40 + Math.sin(tick * 0.12) * 2, targetHeight * 0.13, 0, 0, Math.PI * 2);
    ctx.stroke();
  }

  if (frames && frames.length) {
    let idx = 0;
    if (state === 'death') {
      idx = Math.min(frames.length - 1, Math.floor(stateTick / 9));
    } else if (state === 'hit') {
      idx = Math.min(frames.length - 1, Math.floor(stateTick / 7));
    } else if (state === 'attack') {
      // Einmaliger, flüssiger Durchlauf durch alle 8 Attack-Frames
      idx = Math.min(frames.length - 1, Math.floor(stateTick / 5));
    } else {
      idx = Math.floor(tick / 6) % frames.length;
    }

    const f = frames[idx];
    // Einheitlicher Maßstab auf Basis der Idle-Körperhöhe -> 0% Größen-Springen zwischen Idle, Move & Attack!
    const refFrame = fb.idle?.[0] || f;
    const refBodyH = refFrame.__bodyH || (refFrame.height * 0.45);
    const refFootY = refFrame.__footY || Math.round(refFrame.height * 0.74);
    const scale = targetHeight / Math.max(1, refBodyH);

    const dw = Math.round(f.width * scale);
    const dh = Math.round(f.height * scale);
    // Im Original-Spritesheet steht die Körperachse leicht links der Frame-Mitte (ca. 43% wegen des langen Feuerstrahls rechts):
    const pivotX = Math.round(dw * 0.43);
    const pivotY = Math.round(refFootY * scale);

    ctx.translate(Math.round(cx), Math.round(footY));
    // Im Original-PNG feuert der Magier nach RECHTS -> bei faceLeft = true spiegeln wir ihn nach LINKS!
    if (faceLeft) ctx.scale(-1, 1);
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(f, -pivotX, -pivotY + 2, dw, dh);
  } else {
    ctx.fillStyle = '#991b1b';
    ctx.beginPath();
    ctx.moveTo(cx, footY - targetHeight * 0.85);
    ctx.lineTo(cx + targetHeight * 0.28, footY);
    ctx.lineTo(cx - targetHeight * 0.28, footY);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}

// Zeichnet den Welt-1-Wächter (der NUR mit dem gefundenen Level-Artefakt verwundbar ist!)
function drawWorld1ArtifactMob(ctx, cx, footY, size, tick, hasArtifact) {
  const bob = Math.sin(tick * 0.1) * 3;
  const x = Math.round(cx);
  const y = Math.round(footY + bob);

  // Welt-1-Gegner aus den geladenen Sprites holen (kein Geist, falls W1-Mob vorhanden)
  const w1Candidates = [
    CutSprites.worldMobIcon?.[1]?.boss,
    CutSprites.worldMobIcon?.[1]?.golem,
    CutSprites.worldMobIcon?.[1]?.orc,
    CutSprites.worldMobIcon?.[1]?.slime,
    CutSprites.worldMobIcon?.[1]?.phantom,
    CutSprites.mob_golem,
    CutSprites.mob_phantom
  ].filter(Boolean);

  ctx.save();
  ctx.fillStyle = 'rgba(0,0,0,0.4)';
  ctx.beginPath();
  ctx.ellipse(x, footY + 4, size * 0.34, size * 0.12, 0, 0, Math.PI * 2);
  ctx.fill();

  if (w1Candidates.length) {
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(w1Candidates[0], Math.round(x - size / 2), Math.round(y - size), size, size);
  } else {
    ctx.fillStyle = '#15803d';
    ctx.fillRect(x - 18, y - 36, 36, 36);
  }

  // Wenn das Level-Artefakt noch NICHT gefunden wurde: gold-grüner Immunitäts-Bannschild um den Gegner!
  if (!hasArtifact) {
    ctx.strokeStyle = 'rgba(250, 204, 21, 0.85)';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(x, y - size * 0.45, size * 0.56 + Math.sin(tick * 0.14) * 2, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = 'rgba(250, 204, 21, 0.14)';
    ctx.fill();
  }
  ctx.restore();
}

function drawStormRainOverlay(ctx, W, H, tick) {
  ctx.save();
  ctx.strokeStyle = 'rgba(186, 230, 253, 0.24)';
  ctx.lineWidth = 1.2;
  for (let i = 0; i < 38; i++) {
    const rx = ((i * 73 + tick * 7) % (W + 60)) - 30;
    const ry = ((i * 97 + tick * 15) % (H + 40)) - 20;
    ctx.beginPath();
    ctx.moveTo(rx, ry);
    ctx.lineTo(rx - 7, ry + 18);
    ctx.stroke();
  }
  if (tick % 190 === 4) playThunderCrack(0.55);
  if (tick % 190 < 6) {
    ctx.fillStyle = 'rgba(233, 213, 255, 0.22)';
    ctx.fillRect(0, 0, W, H);
  }
  ctx.restore();
}

/* ================= HAUPT-ABLAUF: PROLOG -> BIBLIOTHEK -> LEVEL 0 ================= */
export async function startStoryAndTutorialFlow({ onComplete = null, isReplay = false } = {}) {
  closeStoryTutorialOverlay();
  await withLoadingScreen(
    () => Promise.all([preloadAllAssets(), preloadQuestlordAndStoryAssets()]),
    { title: 'CHRONIK VON QUESTLAND …', subtitle: 'Pergamente & Gewitterhof werden geladen …', icon: '📜', delayMs: 120 }
  );

  const root = document.createElement('div');
  root.id = 'v2-story-tutorial-overlay';
  root.className = 'fixed inset-0 z-[65] bg-[#1a1109] flex flex-col items-center justify-center select-none overflow-y-auto';
  document.body.appendChild(root);

  startDramaticIntroMusic();

  const finishEverything = (completedNormally = true) => {
    unlockSpecialPet('pet_penguin', !playerState.preferredPet || playerState.preferredPet === 'auto');
    const firstTime = !playerState.tutorialDone && !isReplay;
    playerState.introSeen = true;
    playerState.tutorialDone = true;

    if (firstTime && completedNormally) {
      addWorldGems(1, 20);
      awardDiamonds(1);
    }
    if (TUTORIAL_RING_ID) {
      unlockGear(TUTORIAL_RING_ID, false);
    }
    saveState();
    closeStoryTutorialOverlay();
    try { MusicEngine?.stopToHub?.(); } catch {}
    onComplete?.({ firstTime, completedNormally });
  };

  /* ================= AKT 1 & 3: VOLLBILD-PAPYRUS-CHRONIK ================= */
  function playSlideshow(slides, onSlidesDone) {
    stopAllTutorialLoops();
    let idx = 0;
    let slideTick = 0;
    let fullShown = false;

    const renderSlideShell = () => {
      const s = slides[idx];
      slideTick = 0;

      if (s.scene === 'panel_2_static') setTimeout(() => playThunderCrack(0.65), 180);
      if (s.scene === 'panel_3_transform') setTimeout(() => playThunderCrack(0.85), 120);
      if (s.scene === 'courtyard_gate') setTimeout(() => playThunderCrack(0.80), 140);

      root.innerHTML = `
        <div class="w-full min-h-screen flex flex-col justify-between p-2.5 sm:p-5 md:p-6"
             style="background:
               radial-gradient(circle at 50% 45%, #f6e7c1 0%, #e6cda0 58%, #c59f67 100%);
               box-shadow: inset 0 0 90px rgba(74, 42, 14, 0.65);">

          <div class="max-w-5xl w-full mx-auto flex flex-wrap items-center justify-between gap-2 pb-1.5 border-b-2 border-[#8c6239]/50">
            <div class="flex items-center gap-2">
              <span class="text-lg">📜</span>
              <span class="font-pixel text-[10px] sm:text-xs text-[#5c3716] tracking-wider">${s.chapter}</span>
            </div>
            <div class="flex items-center gap-3">
              <span class="text-xs font-extrabold text-[#6e451f]">Seite ${idx + 1} / ${slides.length}</span>
              <button id="btn-skip-all-intro" type="button"
                class="px-3 py-1 rounded-lg bg-[#5c3716]/15 hover:bg-[#5c3716]/25 border border-[#7a4b22]/50 text-xs font-extrabold text-[#4a2a0e] transition">
                Überspringen ⏭️
              </button>
            </div>
          </div>

          <div class="max-w-5xl w-full mx-auto my-2 flex-1 flex flex-col justify-center items-center">
            <div class="relative w-full flex items-center justify-center rounded-2xl overflow-hidden border-4 border-[#6e431c] shadow-[0_12px_34px_rgba(62,34,10,0.42)] bg-[#dac092] cursor-pointer"
                 style="max-height: 52vh;">
              <canvas id="storySlideCanvas" width="880" height="495"
                      class="w-auto h-auto max-w-full max-h-[51vh] object-contain block mx-auto"></canvas>
            </div>

            <div class="w-full mt-2.5 sm:mt-3.5 relative rounded-2xl p-3.5 sm:p-5 border-2 border-[#8c5e32]"
                 style="background: linear-gradient(180deg, rgba(251,241,214,0.96) 0%, rgba(235,212,167,0.96) 100%);
                        box-shadow: inset 0 0 24px rgba(139,94,50,0.25), 0 6px 20px rgba(74,42,14,0.18);">
              <h2 class="font-extrabold text-sm sm:text-lg text-[#4a2508] tracking-wide mb-1 flex items-center gap-2">
                <span>✒️</span><span>${s.title}</span>
              </h2>
              <p id="storyTypeText" class="text-xs sm:text-base md:text-[17px] font-semibold text-[#2d1808] leading-relaxed min-h-[64px] sm:min-h-[76px]"
                 style="font-family: Georgia, 'Times New Roman', serif;"></p>
            </div>
          </div>

          <div class="max-w-5xl w-full mx-auto flex items-center justify-between gap-3 pt-1.5 border-t-2 border-[#8c6239]/50">
            <div class="flex items-center gap-2">
              ${slides.map((_, i) => `
                <span class="h-2.5 rounded-full transition-all ${
                  i === idx ? 'w-8 bg-[#6e3b12]' : (i < idx ? 'w-2.5 bg-[#8c5e32]/70' : 'w-2.5 bg-[#8c5e32]/30')
                }"></span>
              `).join('')}
            </div>
            <button id="btn-next-slide" type="button"
              class="px-6 py-2.5 rounded-xl bg-gradient-to-b from-[#7c4316] to-[#542b0c] hover:brightness-110 border-2 border-[#c89656] text-[#fef3c7] font-extrabold text-xs sm:text-sm shadow-lg">
              ${idx === slides.length - 1 ? 'Weiter ins Spiel ▶' : 'Umblättern ▶'}
            </button>
          </div>
        </div>
      `;

      document.getElementById('btn-skip-all-intro').onclick = () => finishEverything(false);

      const textEl = document.getElementById('storyTypeText');
      const fullText = s.text;
      let charPos = 0;
      fullShown = false;
      if (typeTimer) clearInterval(typeTimer);

      typeTimer = setInterval(() => {
        charPos += 2;
        if (charPos >= fullText.length) {
          textEl.textContent = fullText;
          fullShown = true;
          clearInterval(typeTimer);
          typeTimer = null;
        } else {
          textEl.textContent = fullText.slice(0, charPos);
        }
      }, 20);

      const advance = () => {
        ensureIntroAudioContext();
        if (!fullShown) {
          if (typeTimer) clearInterval(typeTimer);
          typeTimer = null;
          textEl.textContent = fullText;
          fullShown = true;
          SoundFX.step();
          return;
        }
        SoundFX.interact();
        idx++;
        if (idx >= slides.length) {
          stopAllTutorialLoops();
          onSlidesDone();
        } else {
          renderSlideShell();
        }
      };

      document.getElementById('btn-next-slide').onclick = advance;
      document.getElementById('storySlideCanvas').onclick = advance;
    };

    renderSlideShell();

    const animSlide = () => {
      const c = document.getElementById('storySlideCanvas');
      if (!c) return;
      slideTick++;
      const sc = slides[idx]?.scene || 'panel_1_static';

      if (sc === 'panel_3_transform' && (slideTick === 86 || slideTick === 144)) playThunderCrack(1.0);
      if (sc === 'panel_4_scatter' && slideTick === 5) playThunderCrack(0.8);

      const ctx = c.getContext('2d');
      drawChronicleStoryScene(ctx, sc, slideTick);
      tutAnimId = requestAnimationFrame(animSlide);
    };
    animSlide();
  }

  /* ================= AKT 2: INTERAKTIVE BIBLIOTHEK ================= */
  function startAct2LibraryScene() {
    stopAllTutorialLoops();

    const NPC_X = 208;
    const NPC_Y = 166;

    const state = {
      tick: 0,
      talkedToMaster: false,
      dialogStep: 0,
      dialogOpen: false,
      px: 208,
      py: 268,
      facing: 'up',
      moving: false,
      animPos: 0,
      keys: {},
      joy: { active: false, id: null, sx: 0, sy: 0, vx: 0, vy: 0, ix: 0, iy: 0, maxT: 0, t0: 0 }
    };

    const MASTER_DIALOG = [
      `„Questen! Gott sei Dank, du bist wohlauf! In dieser Gewitternacht ist Schreckliches geschehen …“`,
      `„Unser einst bester Schüler hat hinter den Regalen den verbotenen fünften Band geöffnet. Die dunkle Macht hat ihn in QUESTLORD verwandelt!“`,
      `„Er hat die vier heiligen Bücher der Naturgesetze geraubt und unser ganzes Land mit seinem Rätsel-Fluch belegt. Nimm dieses Übungsschwert!“`,
      `„Draußen im Hof findest du einen schützenden Ring, Tränke und ein altes Kampf-Artefakt gegen Questlords Wächter. Tritt unten durch die Doppeltür hinaus!“`
    ];

    root.innerHTML = `
      <div class="w-full min-h-screen bg-slate-950/95 flex flex-col items-center justify-center p-3">
        <div class="w-full max-w-[540px] space-y-2">
          <div class="retro-box px-3 py-1.5 flex items-center justify-between gap-2">
            <span class="font-pixel text-[10px] text-amber-300">SZENE • DIE VERWÜSTETE BIBLIOTHEK</span>
            <button id="btn-skip-act2" type="button" class="text-[11px] text-slate-400 hover:text-amber-300 underline font-bold">Überspringen ⏭️</button>
          </div>

          <div class="relative w-full aspect-square retro-box p-1 bg-[#0e111a] overflow-hidden" style="touch-action:none;">
            <canvas id="tutSceneCanvas" width="416" height="416" class="w-full h-full rounded" style="touch-action:none;"></canvas>

            <div id="act2-dialog-box" class="hidden absolute inset-x-2.5 bottom-2.5 rounded-xl border-2 border-[#8c5e32] p-3.5 space-y-2 shadow-2xl"
                 style="background: linear-gradient(180deg, #fbf1d6 0%, #e7cfa0 100%);">
              <div class="flex items-center gap-2 text-xs font-extrabold text-[#5c3716]">
                <span>🧙‍♀️ Bibliothekarin Aurelia</span>
              </div>
              <p id="act2-dialog-text" class="text-xs sm:text-sm font-semibold text-[#2d1808] leading-relaxed" style="font-family: Georgia, serif;"></p>
              <div class="flex justify-end">
                <button id="btn-act2-dialog-next" type="button" class="px-4 py-1.5 rounded-lg bg-[#6e3b12] hover:brightness-110 text-[#fef3c7] font-extrabold text-xs">
                  Weiter ▶
                </button>
              </div>
            </div>
          </div>

          <div class="retro-box p-2.5 bg-[#151926] flex items-center justify-between gap-2">
            <div id="act2-objective" class="text-xs font-bold text-amber-200">
              🎯 Aufgabe: Laufe zu Bibliothekarin Aurelia vor den Sockeln & tippe auf 💬 AKTION!
            </div>
            <button id="btn-act2-action" type="button" class="px-3.5 py-1.5 rounded-xl bg-amber-500 text-slate-950 font-extrabold text-xs shrink-0">
              💬 AKTION
            </button>
          </div>
        </div>
      </div>
    `;

    document.getElementById('btn-skip-act2').onclick = () => finishEverything(false);

    const openOrAdvanceMasterDialog = () => {
      if (!state.dialogOpen) {
        if (Math.hypot(state.px - NPC_X, state.py - NPC_Y) > 78) return;
        SoundFX.interact();
        state.dialogOpen = true;
        state.dialogStep = 0;
        document.getElementById('act2-dialog-box').classList.remove('hidden');
        document.getElementById('act2-dialog-text').textContent = MASTER_DIALOG[0];
        return;
      }
      SoundFX.interact();
      state.dialogStep++;
      if (state.dialogStep >= MASTER_DIALOG.length) {
        state.dialogOpen = false;
        state.talkedToMaster = true;
        document.getElementById('act2-dialog-box').classList.add('hidden');
        SoundFX.pickup();
        document.getElementById('act2-objective').textContent = '🎯 Aufgabe: Laufe jetzt unten durch die Doppeltür hinaus auf den Schlossplatz!';
      } else {
        document.getElementById('act2-dialog-text').textContent = MASTER_DIALOG[state.dialogStep];
      }
    };

    document.getElementById('btn-act2-dialog-next').onclick = openOrAdvanceMasterDialog;
    document.getElementById('btn-act2-action').onclick = openOrAdvanceMasterDialog;

    bindSimpleCanvasMovement(document.getElementById('tutSceneCanvas'), state, openOrAdvanceMasterDialog);

    const loopAct2 = () => {
      const c = document.getElementById('tutSceneCanvas');
      if (!c) return;
      state.tick++;

      if (!state.dialogOpen) {
        let dx = 0, dy = 0;
        if (state.keys['ArrowUp'] || state.keys['KeyW']) dy -= 1;
        if (state.keys['ArrowDown'] || state.keys['KeyS']) dy += 1;
        if (state.keys['ArrowLeft'] || state.keys['KeyA']) dx -= 1;
        if (state.keys['ArrowRight'] || state.keys['KeyD']) dx += 1;
        if (state.joy.active && (Math.abs(state.joy.vx) > 0.05 || Math.abs(state.joy.vy) > 0.05)) {
          dx = state.joy.vx; dy = state.joy.vy;
        }
        state.moving = Boolean(dx || dy);
        if (state.moving) {
          const len = Math.hypot(dx, dy);
          const nx = state.px + (dx / len) * 2.4;
          const ny = state.py + (dy / len) * 2.4;
          if (Math.abs(dx) > 0.05) state.facing = dx < 0 ? 'left' : 'right';
          const inDoorChute = nx >= 182 && nx <= 234;
          const maxY = (state.talkedToMaster && inDoorChute) ? (CH - 14) : 336;
          if (nx >= 68 && nx <= CW - 68) state.px = nx;
          if (ny >= 156 && ny <= maxY) state.py = ny;
          state.animPos += 0.22;
        } else {
          state.animPos += 0.11;
        }

        if (state.talkedToMaster && state.py > 362 && Math.abs(state.px - 208) < 54) {
          SoundFX.door();
          playSlideshow(BRIDGE_SLIDES, () => startAct4TutorialLevel0());
          return;
        }
      }

      const ctx = c.getContext('2d');
      ctx.imageSmoothingEnabled = true;

      if (QuestlordSprites.libraryRoomImg) {
        ctx.drawImage(QuestlordSprites.libraryRoomImg, 0, 0, CW, CH);
        ctx.save();
        ctx.globalAlpha = 0.22 + Math.sin(state.tick * 0.1) * 0.12;
        ctx.fillStyle = '#c084fc';
        ctx.beginPath();
        ctx.arc(54, 224, 26, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      } else {
        ctx.fillStyle = '#1b1f2e';
        ctx.fillRect(0, 0, CW, CH);
      }

      ctx.imageSmoothingEnabled = false;
      const mSpr = CutSprites.npc_cartographer_frames?.[Math.floor(state.tick / 28) % 2] || CutSprites.npc_cartographer;
      if (mSpr) ctx.drawImage(mSpr, NPC_X - 22, NPC_Y - 34, 44, 48);

      if (!state.talkedToMaster) {
        drawCanvasTag(ctx, NPC_X, NPC_Y - 36, '❗ [E] Aurelia ansprechen', '#fde047');
      } else {
        drawCanvasTag(ctx, 208, 398, '▼ Hinaus in den Gewitter-Hof!', '#4ade80');
      }

      ctx.fillStyle = 'rgba(0,0,0,0.38)';
      ctx.beginPath();
      ctx.ellipse(Math.round(state.px), Math.round(state.py + 8), 10, 4, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.save();
      ctx.translate(Math.round(state.px), Math.round(state.py));
      if (state.facing === 'left') ctx.scale(-1, 1);
      drawPaperDollHero(ctx, {
        outfitId: playerState.equippedOutfit || 'mage',
        pose: state.moving ? 'run' : 'idle',
        animPos: state.animPos,
        dx: -26, dy: -43, w: 52, h: 52,
        equippedGear: playerState.equippedGear,
        tick: state.tick
      });
      ctx.restore();

      tutAnimId = requestAnimationFrame(loopAct2);
    };
    loopAct2();
  }

  /* ================= AKT 4: GEWITTER-SCHLOSSPLATZ LEVEL 0 (1:1 UNTERLEVEL-HUD & MAUER-KOLLISION) ================= */
  function startAct4TutorialLevel0() {
    stopAllTutorialLoops();
    stopDramaticIntroMusic(true);

    try { MusicEngine.playWorldTheme(3, true); } catch {}

    const w1Questions = WORLD_CONTENT[1]?.questions || [];
    const tutQuestions = [
      w1Questions[0],
      w1Questions[1],
      w1Questions[2],
      w1Questions[3],
      w1Questions[4],
      w1Questions[5]
    ].filter(Boolean);

    const rawRing = GEAR_ITEMS[TUTORIAL_RING_ID];
    const ringItem = {
      id: TUTORIAL_RING_ID,
      name: rawRing?.name ? `${rawRing.name}` : 'Akademie-Wappenring',
      icon: '💍',
      desc: rawRing?.desc || 'Dauerhafter Ausrüstungs-Ring für deinen Ring-Slot im Inventar'
    };

    const L0 = {
      hasPenguin: false,
      petX: 184,
      petY: 312,
      petFacing: 'right',
      bossX: 208,
      bossY: 192,
      bossTargetX: 208,
      bossTargetY: 192,
      bossRetargetCd: 25,
      bossDashBoost: 1,
      bossActionCd: 55,
      dodgeFramesLeft: 210,
      bossVulnerable: false,
      lootChest: null,
      fireballs: [],
      knockVx: 0,
      knockVy: 0,
      heroHitFlash: 0,
      heroInvuln: 0,
      tick: 0,
      roomIdx: 0,
      hearts: 2,
      maxHearts: 3,
      mana: 3,
      maxMana: 3,
      shields: 0,
      tutPotions: { heal: 0, shield: 0 },

      // Hof 1/2: Ring -> Inventar -> Bumerang-Artefakt -> Welt-1-Wächter -> Pflicht-Trank -> Ranken-Tor
      ringChestOpened: false,
      ringEquipped: false,
      artifactChestOpened: false,
      hasBoomerang: false,
      boomerangSelected: false,
      triedMobWithoutArtifact: false,
      w1MobDefeated: false,
      potionUsed: false,
      gateUnlocked: false,

      // Hof 2/2: Feuer-Inquisitor (echte Endboss-Mechanik, 2 Siegel, 0 Herzverlust!)
      bossHp: 2,
      bossMaxHp: 2,
      bossAnimState: 'move',
      bossStateTick: 0,
      bossDefeated: false,
      usedQuestionIdx: 0,

      quizOpen: false,
      px: 208,
      py: 306, // Startet sauber VOR der unteren Steinmauer auf dem Pflasterweg!
      facing: 'right',
      moving: false,
      attackTimer: 0,
      animPos: 0,
      keys: {},
      joy: { active: false, id: null, sx: 0, sy: 0, vx: 0, vy: 0, ix: 0, iy: 0, maxT: 0, t0: 0 }
    };

    // Prüft pixelgenau, ob (x, y) innerhalb der begehbaren Steinfläche von Hof 1 oder Hof 2 liegt!
    const isWalkableInCourtyard = (roomIdx, x, y) => {
      if (roomIdx === 0) {
        if (Math.abs(x - 108) < 22 && Math.abs(y - 224) < 18) return false;
        if (Math.abs(x - 306) < 22 && Math.abs(y - 280) < 18) return false;
        if (x < 74 || x > 342) return false;
        if (y > 322) return false;
        const inNorthGateNiche = x >= 182 && x <= 234;
        if (y < (inNorthGateNiche ? 74 : 114)) return false;
        return true;
      }
      // Solide Hitbox um die Tutorial-Bosstruhe nach dem Sieg
      if (L0.lootChest && Math.abs(x - L0.lootChest.x) < 24 && (y + 10) > (L0.lootChest.y - 13) && (y + 1) < (L0.lootChest.y + 15)) {
        return false;
      }
      if (x < 88 || x > 328) return false;
      if (y < 148 || y > 306) return false;
      if (y > 272 && (x < 128 || x > 288)) return false;
      if (y > 186 && y < 256 && (x < 98 || x > 318)) return false;
      return true;
    };

    const nextTutQuestion = (fallbackIdx = 0) => {
      const q = tutQuestions[L0.usedQuestionIdx % tutQuestions.length] || tutQuestions[fallbackIdx] || tutQuestions[0];
      L0.usedQuestionIdx++;
      return q;
    };

    const curSmaragde = Number(playerState.worldGems?.[1] || 0);
    const curDiamonds = Number(playerState.diamonds || 0);

    root.innerHTML = `
      <div class="w-full min-h-screen bg-[#070910] flex flex-col items-center justify-center p-2 sm:p-3">
        <div class="w-full max-w-[540px] space-y-2">
          <!-- Schlanke Orts-Kopfleiste (ohne Inventar-Button, genau wie im Unterlevel!) -->
          <div class="retro-box px-3 py-1.5 flex items-center justify-between gap-2 border-purple-500/50 bg-[#111322]">
            <span id="l0-room-badge" class="font-pixel text-[10px] text-purple-300">GEWITTER-HOF • LEVEL 0 (1/2)</span>
            <button id="btn-skip-l0" type="button" class="text-[11px] text-slate-400 hover:text-amber-300 underline font-bold">Tutorial überspringen ⏭️</button>
          </div>

          <!-- Dynamischer Schritt-für-Schritt-Coach -->
          <div id="l0-coach-banner" class="retro-box bg-[#18122b] border-amber-400 px-3.5 py-2 text-xs text-amber-100 leading-snug font-semibold shadow-lg"></div>

          <!-- 416x416 Gewitternacht-Spielfeld -->
          <div class="relative w-full aspect-square retro-box p-1 bg-[#0a0c14] border-purple-500/40 overflow-hidden" style="touch-action:none;">
            <canvas id="tutL0Canvas" width="416" height="416" class="w-full h-full rounded" style="touch-action:none;"></canvas>
            <div id="l0-quiz-overlay" class="hidden absolute inset-2 z-30 retro-box bg-slate-950/98 border-amber-400 p-3.5 overflow-y-auto flex flex-col justify-between"></div>
          </div>

          <!-- 1:1 UNTERLEVEL-HUD: Herzen, Mana, Edelsteine, Diamanten, 🎒 Inventar & ⚔️ AKTION + Artefakt/Waffen-Leiste + Tränke! -->
          <div class="retro-box p-2.5 bg-[#121524] space-y-2.5 border-slate-700">
            <!-- Zeile 1: Exakt wie dg-quick-status im Unterlevel -->
            <div class="flex items-center justify-between gap-2 pb-2 border-b border-slate-800/90">
              <div id="l0-status-bar" class="flex flex-wrap items-center gap-1.5 text-xs font-extrabold"></div>
              <button id="btn-l0-action" type="button" class="px-4 py-2 rounded-xl bg-gradient-to-b from-amber-400 to-amber-600 border-2 border-amber-200 shadow-[0_3px_0_#78350f] active:translate-y-0.5 text-slate-950 font-extrabold text-xs shrink-0">
                ⚔️ AKTION
              </button>
            </div>

            <!-- Zeile 2: Exakt wie "⚔️ WAFFEN WECHSELN (0/1 GEFUNDEN)" im Unterlevel (mit Bumerang-Artefakt!) -->
            <div>
              <div class="flex items-center justify-between text-[10px] font-extrabold uppercase tracking-wider mb-1">
                <span id="l0-weapon-header" class="text-emerald-400">⚔️ ARTEFAKT / WAFFE WECHSELN (0/1 GEFUNDEN)</span>
                <span class="text-slate-500">TASTE 1 / ANTIPPEN</span>
              </div>
              <div id="l0-artifact-slot" class="grid grid-cols-1 sm:grid-cols-2 gap-1.5"></div>
            </div>

            <!-- Zeile 3: Trank-Schnellgürtel -->
            <div class="pt-1.5 border-t border-slate-800/90 flex flex-wrap items-center gap-2">
              <button id="btn-l0-heal" type="button" class="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-emerald-400/60 text-xs font-extrabold text-emerald-200 flex items-center gap-1.5">
                ${spriteImg('icon_potion_heal', '🧪', 'w-4 h-4')}
                <span id="l0-heal-label">Heiltrank (0×)</span>
              </button>
              <button id="btn-l0-shield" type="button" class="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-cyan-400/60 text-xs font-extrabold text-cyan-200 flex items-center gap-1.5">
                ${spriteImg('icon_potion_shield', '🛡️', 'w-4 h-4')}
                <span id="l0-shield-label">Schutz-Elixier (0×)</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    `;

    document.getElementById('btn-skip-l0').onclick = () => finishEverything(false);

    const openInvFromHud = () => {
      L0.joy.active = false;
      window.dispatchEvent(new CustomEvent('qa:open-inventory'));
      const watchClose = setInterval(() => {
        if (!document.getElementById('v2-inventory-overlay')) {
          clearInterval(watchClose);
          updateCoachAndHUD();
        }
      }, 180);
    };

    const checkRingEquippedStatus = () => {
      if (L0.ringChestOpened && Boolean(playerState.equippedGear?.trinket)) {
        if (!L0.ringEquipped) {
          L0.ringEquipped = true;
          SoundFX.secret();
        }
      }
    };

    const updateCoachAndHUD = () => {
      checkRingEquippedStatus();

      const stEl = document.getElementById('l0-status-bar');
      if (stEl) {
        const mustOpenInv = L0.ringChestOpened && !L0.ringEquipped;
        const heartsIcons = '❤️'.repeat(L0.hearts) + '<span class="opacity-30">' + '🖤'.repeat(Math.max(0, L0.maxHearts - L0.hearts)) + '</span>';
        const manaIcons   = '💧'.repeat(L0.mana) + '<span class="opacity-30">' + '⚪'.repeat(Math.max(0, L0.maxMana - L0.mana)) + '</span>';
        const gemMeta = typeof ItemsMod.getWorldGemMeta === 'function'
          ? ItemsMod.getWorldGemMeta(1)
          : {
              key: CutSprites.gem_emerald ? 'gem_emerald' : (CutSprites.icon_emerald ? 'icon_emerald' : 'icon_ruby'),
              emoji: '♦️',
              borderClass: 'border-emerald-400/50',
              textClass: 'text-emerald-300'
            };
        const gemFallback = (gemMeta.emoji && gemMeta.emoji !== '💚') ? gemMeta.emoji : '♦️';
        const gemBadge = `<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-slate-950 border ${gemMeta.borderClass || 'border-emerald-400/50'} ${gemMeta.textClass || 'text-emerald-300'} text-xs font-extrabold">${spriteImg(gemMeta.key, gemFallback, 'w-3.5 h-3.5 inline-block')}<span>${Number(playerState.worldGems?.[1] || curSmaragde)}</span></span>`;
        const diamBadge   = `<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-slate-950 border border-cyan-400/50 text-cyan-300 text-xs font-extrabold">${spriteImg('icon_diamond', '💎', 'w-3.5 h-3.5 inline-block')}<span>${Number(playerState.diamonds || curDiamonds)}</span></span>`;
        const invBtnHtml  = `<button id="btn-l0-quick-inv" type="button" class="px-2.5 py-0.5 rounded-lg font-extrabold text-xs transition ${
          mustOpenInv
            ? 'bg-amber-400 hover:bg-amber-300 text-slate-950 border-2 border-white animate-bounce shadow-[0_0_12px_rgba(251,191,36,0.85)]'
            : 'bg-indigo-600 hover:bg-indigo-500 border border-indigo-400/70 text-white shadow'
        }">${mustOpenInv ? '🎒 Inventar!' : '🎒 Inventar'}</button>`;
        const shieldBadge = L0.shields > 0 ? `<span class="px-1.5 py-0.5 rounded bg-cyan-950 border border-cyan-400/50 text-cyan-200 text-[11px]">🛡️ ${L0.shields}</span>` : '';

        stEl.innerHTML = `
          <span class="tracking-tight">${heartsIcons}</span>
          <span class="tracking-tight">${manaIcons}</span>
          ${gemBadge}
          ${diamBadge}
          ${invBtnHtml}
          ${shieldBadge}
        `;
        const qInv = document.getElementById('btn-l0-quick-inv');
        if (qInv) qInv.onclick = openInvFromHud;
      }

      // Artefakt-/Waffen-Slot unter den Edelsteinen (wie im Unterlevel!)
      const wHead = document.getElementById('l0-weapon-header');
      if (wHead) {
        wHead.textContent = `⚔️ WAFFEN / ARTEFAKT WECHSELN (${L0.hasBoomerang ? '1/1' : '0/1'} GEFUNDEN)`;
      }
      const slotEl = document.getElementById('l0-artifact-slot');
      if (slotEl) {
        if (!L0.hasBoomerang) {
          slotEl.innerHTML = `
            <div class="p-2 rounded-xl bg-slate-950/70 border border-slate-800 flex items-center gap-2.5 opacity-60">
              <span class="text-lg grayscale">🪃</span>
              <div class="leading-tight">
                <div class="text-xs font-extrabold text-slate-400">🔒 Truhe</div>
                <div class="text-[10px] text-slate-500">vs. Welt-1-Wächter</div>
              </div>
            </div>
          `;
        } else {
          slotEl.innerHTML = `
            <button id="btn-l0-select-boomerang" type="button" class="p-2 rounded-xl border text-left flex items-center justify-between gap-2 transition ${
              L0.boomerangSelected
                ? 'bg-amber-500/25 border-amber-400 shadow-[0_0_12px_rgba(251,191,36,0.3)]'
                : 'bg-emerald-950/60 border-emerald-400 animate-pulse'
            }">
              <div class="flex items-center gap-2.5 min-w-0">
                <span class="text-xl shrink-0">🪃</span>
                <div class="leading-tight min-w-0">
                  <div class="text-xs font-extrabold text-white truncate">Sturm-Bumerang</div>
                  <div class="text-[10px] truncate ${L0.boomerangSelected ? 'text-amber-300 font-bold' : 'text-slate-300'}">
                    ${L0.boomerangSelected ? '✓ Aktiv • vs. Welt-1-Wächter' : 'vs. Welt-1-Wächter'}
                  </div>
                </div>
              </div>
              ${!L0.boomerangSelected ? `<span class="text-[10px] font-extrabold px-2 py-0.5 rounded bg-slate-900 text-amber-300 shrink-0">Wählen!</span>` : ''}
            </button>
          `;
          document.getElementById('btn-l0-select-boomerang').onclick = () => {
            L0.boomerangSelected = true;
            SoundFX.pickup();
            updateCoachAndHUD();
          };
        }
      }

      const healBtn = document.getElementById('btn-l0-heal');
      if (healBtn) {
        const canHeal = L0.tutPotions.heal > 0 && L0.hearts < L0.maxHearts;
        healBtn.disabled = !canHeal;
        healBtn.classList.toggle('opacity-40', !canHeal);
        healBtn.classList.toggle('animate-pulse', Boolean(L0.w1MobDefeated && !L0.potionUsed && canHeal));
        document.getElementById('l0-heal-label').textContent = `Heiltrank (${L0.tutPotions.heal}×)`;
      }

      const shBtn = document.getElementById('btn-l0-shield');
      if (shBtn) {
        const canSh = L0.tutPotions.shield > 0;
        shBtn.disabled = !canSh;
        shBtn.classList.toggle('opacity-40', !canSh);
        shBtn.classList.toggle('animate-pulse', Boolean(L0.w1MobDefeated && !L0.potionUsed && L0.tutPotions.heal === 0 && canSh));
        document.getElementById('l0-shield-label').textContent = `Schutz-Elixier (${L0.tutPotions.shield}×)`;
      }

      const coach = document.getElementById('l0-coach-banner');
      if (!coach) return;

      if (L0.roomIdx === 0) {
        if (!L0.ringChestOpened) {
          coach.innerHTML = '🎓 <b>Schritt 1/6 (Truhe):</b> Laufe links zur <b>Vorratstruhe</b> und drücke <b>⚔️ AKTION</b>, um deinen ersten <b>💍 Ring</b> und Tränke zu bergen!';
        } else if (!L0.ringEquipped) {
          coach.innerHTML = `💍 <b>Schritt 2/6 (Inventar):</b> Tippe unten neben den Diamanten auf <b>🎒 Inventar!</b> und rüste deinen neuen <b>Ring</b> aus!`;
        } else if (!L0.hasBoomerang) {
          coach.innerHTML = L0.triedMobWithoutArtifact
            ? '🛡️ <b>Immun ohne Bumerang-Artefakt!</b> Öffne erst die goldene <b>Artefakt-Truhe rechts unten</b>!'
            : '🪃 <b>Schritt 3/6 (Level-Artefakt):</b> Rechts bewacht ein <b>Welt-1-Wächter</b> den Hof! Öffne die goldene <b>Artefakt-Truhe rechts unten</b>, um den <b>Bumerang</b> zu finden!';
        } else if (!L0.boomerangSelected) {
          coach.innerHTML = '🪃 <b>Artefakt aktivieren:</b> Tippe unten in der Leiste <b>„ARTEFAKT WECHSELN“</b> auf deinen <b>Sturm-Bumerang</b> (oder drücke Taste <b>1</b>)!';
        } else if (!L0.w1MobDefeated) {
          coach.innerHTML = '⚔️ <b>Schritt 4/6 (Wächter besiegen):</b> Dein <b>🪃 Sturm-Bumerang</b> ist aktiv! Greife jetzt den <b>Welt-1-Wächter rechts oben</b> mit <b>⚔️ AKTION</b> an!';
        } else if (!L0.potionUsed) {
          coach.innerHTML = '🧪 <b>Schritt 5/6 (Pflicht-Trank):</b> Trink unten deinen <b>🧪 Heiltrank</b> (und gern das <b>🛡️ Schutz-Elixier</b>), um dich vor dem großen Tor zu stärken!';
        } else if (!L0.gateUnlocked) {
          coach.innerHTML = '🌿 <b>Schritt 6/6 (Ranken-Tor):</b> Laufe oben in die <b>Tor-Nische</b> und brich die violetten Dornenranken!';
        } else {
          coach.innerHTML = '⬆️ <b>Tor offen!</b> Tritt oben durch das Tor hinaus auf den großen Schlossplatz!';
        }
      } else if (L0.lootChest && !L0.lootChest.opened) {
        coach.innerHTML = '🎁 <b>SIEG!</b> Laufe zur erschienenen <b>Siegestruhe</b> auf dem Schlossplatz und öffne sie mit <b>⚔️ AKTION / Antippen</b>!';
      } else {
        coach.innerHTML = L0.bossVulnerable
          ? `✨ <b>SCHILD OFFEN (${L0.bossHp}/${L0.bossMaxHp}):</b> Weiche weiter aus, lauf nah an den <b>Feuer-Inquisitor</b> heran & drücke <b>⚔️ AKTION</b>!`
          : `🔥 <b>FINALE LEVEL 0 (Siegel ${L0.bossMaxHp - L0.bossHp + 1}/${L0.bossMaxHp}):</b> Weiche Feuerbällen & Flammenlanze aus, bis sein Schild bricht!`;
      }
    };

    document.getElementById('btn-l0-heal').onclick = () => {
      if (L0.tutPotions.heal <= 0 || L0.hearts >= L0.maxHearts) return;
      L0.tutPotions.heal--;
      L0.hearts = Math.min(L0.maxHearts, L0.hearts + 1);
      L0.potionUsed = true;
      if (getPotionCount('potion_heal') > 0 && !isReplay) consumePotion('potion_heal');
      SoundFX.pickup();
      updateCoachAndHUD();
    };

    document.getElementById('btn-l0-shield').onclick = () => {
      if (L0.tutPotions.shield <= 0) return;
      L0.tutPotions.shield--;
      L0.shields += 1;
      L0.potionUsed = true;
      if (getPotionCount('potion_shield') > 0 && !isReplay) consumePotion('potion_shield');
      SoundFX.secret();
      updateCoachAndHUD();
    };

    function openTutorialQuiz(qObj, titleText, onSolved, { timeLimitSec = 0, onTimeOrWrong = null } = {}) {
      if (!qObj) { onSolved(); return; }
      if (tutQuizTimer) { clearInterval(tutQuizTimer); tutQuizTimer = null; }
      L0.quizOpen = true;
      L0.joy.active = false;
      SoundFX.interact();

      const READ_LOCK_SEC = 5;
      let readRemMs = READ_LOCK_SEC * 1000;
      let remMs = timeLimitSec * 1000;
      let hintUsed = false;
      let resolved = false;
      const eliminatedIdx = new Set();
      const wrongIdx = new Set();

      const box = document.getElementById('l0-quiz-overlay');
      box.classList.remove('hidden');
      const opts = qObj.options.map((t, i) => ({ text: t, isCorrect: i === qObj.correct }));
      for (let i = opts.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [opts[i], opts[j]] = [opts[j], opts[i]];
      }

      const stopTimer = () => {
        if (tutQuizTimer) { clearInterval(tutQuizTimer); tutQuizTimer = null; }
      };

      const renderQuiz = () => {
        const isLocked = readRemMs > 0;
        const lockSec = Math.max(1, Math.ceil(readRemMs / 1000));

        box.innerHTML = `
          <div class="space-y-2">
            <div class="flex items-center justify-between border-b border-slate-700 pb-1.5">
              <span class="font-pixel text-[9px] text-amber-300">${titleText}</span>
              <div class="flex items-center gap-2">
                ${isLocked
                  ? `<span id="l0-q-timer" class="font-mono text-xs font-extrabold text-amber-300">⏳ Lesen (${lockSec}s)</span>`
                  : (timeLimitSec > 0 ? `<span id="l0-q-timer" class="font-mono text-xs font-extrabold text-rose-300">⏱️ ${Math.ceil(remMs / 1000)}s</span>` : '')}
                <span class="text-xs font-bold text-sky-300">💧 ${L0.mana}/${L0.maxMana}</span>
              </div>
            </div>
            ${timeLimitSec > 0 ? `
              <div class="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                <div id="l0-q-bar" class="bg-gradient-to-r from-rose-500 to-amber-400 h-full transition-all duration-150" style="width:${Math.max(0, (remMs / (timeLimitSec * 1000)) * 100)}%"></div>
              </div>
            ` : ''}
            <p class="text-xs sm:text-sm font-bold text-white leading-snug bg-slate-900 p-2.5 rounded-lg border border-slate-700">${qObj.q}</p>
            ${isLocked ? `
              <div id="l0-read-notice" class="bg-amber-950/80 border border-amber-400/50 text-amber-200 rounded-lg px-2.5 py-1.5 text-[11px] font-bold flex items-center justify-between">
                <span>⏳ Erst in Ruhe lesen – Antworten gesperrt …</span>
                <span id="l0-read-sec" class="font-mono text-amber-300">${lockSec}s</span>
              </div>
            ` : ''}
            ${hintUsed ? `<div class="text-xs bg-sky-950/80 border border-sky-400/60 text-sky-200 p-2 rounded-lg">🔮 <b>Tipp:</b> ${qObj.hint}</div>` : ''}
            <div class="space-y-1.5">
              ${['A', 'B', 'C', 'D'].map((L, i) => {
                const isElim = eliminatedIdx.has(i);
                const isWrong = wrongIdx.has(i);
                const dis = isLocked || isElim || isWrong;
                return `
                  <button type="button" data-l0-ans="${i}" ${dis ? 'disabled' : ''}
                    class="l0-opt quiz-option w-full p-2 text-xs text-slate-100 flex items-start gap-2 ${isLocked ? 'opacity-50 cursor-not-allowed' : ''} ${isElim ? 'eliminated' : ''} ${isWrong ? 'wrong' : ''}">
                    <span class="font-pixel text-[9px] px-1.5 py-0.5 rounded bg-slate-800 text-amber-300">${L}</span>
                    <span>${opts[i].text}</span>
                  </button>
                `;
              }).join('')}
            </div>
          </div>
          <div class="pt-2 border-t border-slate-800 flex items-center justify-between mt-2">
            <button id="btn-l0-mana" type="button" ${hintUsed || L0.mana <= 0 ? 'disabled' : ''} class="px-3 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 disabled:opacity-40 text-white font-bold text-xs">
              🔮 50:50 Mana-Tipp (-1 💧)
            </button>
            <span class="text-[10px] ${timeLimitSec > 0 ? 'text-amber-300' : 'text-emerald-300'} font-bold">
              ${timeLimitSec > 0 ? `🔥 Boss-Siegel (${L0.bossMaxHp - L0.bossHp + 1}/${L0.bossMaxHp})` : '🛡️ Übungs-Modus'}
            </span>
          </div>
        `;

        box.querySelector('#btn-l0-mana').onclick = () => {
          if (hintUsed || L0.mana <= 0 || resolved) return;
          L0.mana--;
          hintUsed = true;
          let removed = 0;
          opts.forEach((o, idx) => {
            if (!o.isCorrect && !wrongIdx.has(idx) && removed < 2) {
              removed++;
              eliminatedIdx.add(idx);
            }
          });
          SoundFX.hint();
          updateCoachAndHUD();
          renderQuiz();
        };

        box.querySelectorAll('[data-l0-ans]').forEach(btn => {
          btn.onclick = () => {
            if (resolved || readRemMs > 0) return;
            const pick = Number(btn.dataset.l0Ans);
            if (opts[pick].isCorrect) {
              resolved = true;
              stopTimer();
              SoundFX.correct();
              box.innerHTML = `
                <div class="space-y-2.5 p-1">
                  <button id="btn-l0-quiz-ok" type="button"
                    class="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-emerald-400 via-amber-300 to-emerald-400 hover:brightness-110 text-slate-950 font-extrabold text-sm sm:text-base border-2 border-white shadow-[0_0_20px_rgba(52,211,153,0.85)] animate-pulse flex items-center justify-center gap-2 cursor-pointer">
                    <span>✅</span><span>RICHTIG! WEITER ZUM SPIEL ▶</span>
                  </button>
                  <p class="text-xs font-bold text-slate-300 leading-snug bg-slate-900/80 p-2 rounded-lg border border-slate-800">${qObj.q}</p>
                  <div class="text-xs text-emerald-100 bg-emerald-950/75 border-2 border-emerald-400/70 rounded-xl p-3 text-left">
                    <div class="font-extrabold text-emerald-300 mb-1">⚡ VOLLTREFFER!</div>
                    📘 <b>Merksatz:</b> ${qObj.explanation}
                  </div>
                </div>
              `;
              box.scrollTop = 0;
              box.querySelector('#btn-l0-quiz-ok').onclick = () => {
                box.classList.add('hidden');
                L0.quizOpen = false;
                onSolved();
              };
            } else {
              SoundFX.wrong();
              wrongIdx.add(pick);
              btn.classList.add('wrong');
              btn.disabled = true;
              if (onTimeOrWrong) onTimeOrWrong('wrong');
            }
          };
        });
      };

      renderQuiz();

      // Gemeinsamer 200ms-Ticker: Erst 5s Lesesperre für ALLE Fragen, danach (falls vorhanden) Boss-Countdown!
      tutQuizTimer = setInterval(() => {
        if (resolved) return;

        if (readRemMs > 0) {
          readRemMs -= 200;
          const secLeft = Math.max(1, Math.ceil(readRemMs / 1000));
          const noticeEl = document.getElementById('l0-read-notice');
          const secEl = document.getElementById('l0-read-sec');
          const tEl = document.getElementById('l0-q-timer');

          if (readRemMs > 0) {
            if (secEl) secEl.textContent = `${secLeft}s`;
            if (tEl) tEl.textContent = `⏳ Lesen (${secLeft}s)`;
          } else {
            noticeEl?.remove();
            if (tEl) {
              tEl.textContent = timeLimitSec > 0 ? `⏱️ ${Math.ceil(remMs / 1000)}s` : '';
            }
            box.querySelectorAll('.l0-opt').forEach((b, idx) => {
              if (!eliminatedIdx.has(idx) && !wrongIdx.has(idx)) {
                b.disabled = false;
                b.classList.remove('opacity-50', 'cursor-not-allowed');
              }
            });
            if (timeLimitSec <= 0) stopTimer();
          }
          return;
        }

        if (timeLimitSec > 0) {
          remMs -= 200;
          const tEl = document.getElementById('l0-q-timer');
          const bEl = document.getElementById('l0-q-bar');
          if (tEl) tEl.textContent = `⏱️ ${Math.max(0, Math.ceil(remMs / 1000))}s`;
          if (bEl) bEl.style.width = `${Math.max(0, (remMs / (timeLimitSec * 1000)) * 100)}%`;

          if (remMs <= 0) {
            resolved = true;
            stopTimer();
            SoundFX.wrong();
            if (onTimeOrWrong) onTimeOrWrong('timeout');
            box.innerHTML = `
              <div class="my-auto text-center space-y-3 p-3">
                <div class="text-3xl">🔥</div>
                <div class="font-extrabold text-sm text-rose-300">ZEIT ABGELAUFEN! Der Feuer-Inquisitor erneuert seinen Schild!</div>
                <p class="text-xs text-slate-300">Kein Herz verloren – weiche seinen Flammen kurz aus, bis der Schild wieder bricht!</p>
                <button id="btn-l0-timeout-ok" type="button" class="w-full py-2.5 rounded-xl bg-amber-500 text-slate-950 font-extrabold text-xs">
                  Weiterkämpfen ▶
                </button>
              </div>
            `;
            box.querySelector('#btn-l0-timeout-ok').onclick = () => {
              box.classList.add('hidden');
              L0.quizOpen = false;
              updateCoachAndHUD();
            };
          }
        }
      }, 200);
    }

    const doL0Action = () => {
      if (L0.quizOpen || document.getElementById('v2-inventory-overlay')) return;
      L0.attackTimer = 14;
      SoundFX.swing();

      if (L0.roomIdx === 0) {
        // 1. Linke Vorratstruhe (108, 224) -> Ring + Tränke
        if (!L0.ringChestOpened && Math.hypot(L0.px - 108, L0.py - 224) < 58) {
          openTutorialQuiz(nextTutQuestion(0), '🧰 VORRATSTRUHE KNACKEN', () => {
            L0.ringChestOpened = true;
            if (!isReplay) {
                unlockSpecialPet('pet_penguin', true);
            }
            L0.hasPenguin = true;
            L0.petX = L0.px - 24;
            L0.petY = L0.py + 6;
            if (TUTORIAL_RING_ID) {
              unlockGear(TUTORIAL_RING_ID, false);
              if (!isReplay) playerState.equippedGear.trinket = null;
              saveState();
            }
            L0.tutPotions.heal = 1;
            L0.tutPotions.shield = 1;
            if (!isReplay) {
              addPotion('potion_heal', 1, null, { respectCap: true });
              addPotion('potion_shield', 1, null, { respectCap: true });
            }
            SoundFX.chest();

            const box = document.getElementById('l0-quiz-overlay');
            box.classList.remove('hidden');
            box.innerHTML = `
              <div class="my-auto text-center space-y-2.5 p-3">
                <div class="flex items-center justify-center gap-3">
                  ${spriteImg('pet_penguin', '🐧', 'w-12 h-12')}
                  <span class="text-3xl">💍</span>
                </div>
                <div class="font-pixel text-[10px] text-amber-300">DEIN ERSTER GEFÄHRTE, RING & TRÄNKE!</div>
                <div class="text-xs text-amber-100 bg-indigo-950/80 border border-indigo-400/50 rounded-xl p-2.5 leading-snug">
                  🐧 <b>Akademie-Pinguin Pip schließt sich dir an!</b><br/>
                  <span class="text-[11px] text-slate-300">In Questland besitzt jeder Bewohner von Beginn an einen treuen tierischen Begleiter. Pip hatte sich vor dem Sturm in der Truhe versteckt und weicht dir ab sofort nicht mehr von der Seite!</span>
                </div>
                <div class="text-xs text-slate-200 bg-slate-900 border border-amber-400/50 rounded-xl p-2.5 space-y-0.5">
                  <div>💍 <b>${ringItem.name}</b> • 🧪 <b>1× Heiltrank</b> • 🛡️ <b>1× Schutz-Elixier</b></div>
                </div>
                <p class="text-[11px] text-amber-200 font-bold">
                  Tippe jetzt unten auf 🎒 Inventar und lege deinen Ring an!
                </p>
                <button id="btn-close-ring-loot" type="button" class="w-full py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-xs">
                  Los geht's mit Pip! ▶
                </button>
              </div>
            `;
            box.querySelector('#btn-close-ring-loot').onclick = () => {
              box.classList.add('hidden');
              updateCoachAndHUD();
            };
          });
          return;
        }

        // 2. Rechte Artefakt-Truhe (306, 280) -> Bumerang-Artefakt!
        if (L0.ringEquipped && !L0.artifactChestOpened && Math.hypot(L0.px - 306, L0.py - 280) < 58) {
          openTutorialQuiz(nextTutQuestion(1), '🪃 ARTEFAKT-TRUHE ÖFFNEN', () => {
            L0.artifactChestOpened = true;
            L0.hasBoomerang = true;
            L0.boomerangSelected = true; // Direkt aktiv in der unteren Waffen-Leiste (wie im Unterlevel!)
            SoundFX.secret();

            const box = document.getElementById('l0-quiz-overlay');
            box.classList.remove('hidden');
            box.innerHTML = `
              <div class="my-auto text-center space-y-3 p-3">
                <div class="text-4xl">🪃</div>
                <div class="font-pixel text-[10px] text-amber-300">ARTEFAKT GEFUNDEN: STURM-BUMERANG!</div>
                <div class="text-xs text-slate-200 bg-slate-900 border border-emerald-400/50 rounded-xl p-3">
                  Der <b>🪃 Sturm-Bumerang</b> liegt jetzt genau wie in den Unterleveln unten in deiner Leiste <b>„WAFFEN / ARTEFAKT WECHSELN (1/1)“</b> bereit und bricht den Schild des Welt-1-Wächters!
                </div>
                <button id="btn-close-art-loot" type="button" class="w-full py-2.5 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-extrabold text-xs">
                  Auf zum Welt-1-Wächter ▶
                </button>
              </div>
            `;
            box.querySelector('#btn-close-art-loot').onclick = () => {
              box.classList.add('hidden');
              updateCoachAndHUD();
            };
          });
          return;
        }

        // 3. Welt-1-Wächter rechts oben (302, 174) -> nur mit aktivem Bumerang besiegbar!
        if (!L0.w1MobDefeated && Math.hypot(L0.px - 302, L0.py - 174) < 62) {
          if (!L0.hasBoomerang || !L0.boomerangSelected) {
            L0.triedMobWithoutArtifact = true;
            SoundFX.wrong();
            updateCoachAndHUD();
            return;
          }
          openTutorialQuiz(nextTutQuestion(2), '🪃 WELT-1-WÄCHTER MIT BUMERANG BESIEGEN', () => {
            L0.w1MobDefeated = true;
            SoundFX.victory();
            updateCoachAndHUD();
          });
          return;
        }
      } else if (L0.roomIdx === 1) {
        // Physische Siegestruhe nach dem Bosskampf plündern!
        if (L0.lootChest && !L0.lootChest.opened) {
          if (Math.hypot(L0.px - L0.lootChest.x, L0.py - L0.lootChest.y) <= 56) {
            L0.lootChest.opened = true;
            SoundFX.chest();
            updateCoachAndHUD();
            setTimeout(() => showTutorialVictoryCard(), 280);
          }
          return;
        }

        if (!L0.bossDefeated && L0.bossAnimState !== 'death') {
          if (!L0.bossVulnerable) {
            const coach = document.getElementById('l0-coach-banner');
            if (coach) coach.innerHTML = '🛡️ <b>Flammen-Schild noch aktiv!</b> Weiche den Angriffen noch einen Moment aus, bis der Schild bricht!';
            return;
          }
          if (Math.hypot(L0.px - L0.bossX, L0.py - L0.bossY) <= 88) {
            const hitNum = L0.bossMaxHp - L0.bossHp + 1;
            L0.fireballs = [];

            openTutorialQuiz(
              nextTutQuestion(3),
              `🔥 FEUER-INQUISITOR (SIEGEL ${hitNum}/${L0.bossMaxHp})`,
              () => {
                L0.bossHp -= 1;
                L0.bossStateTick = 0;

                if (L0.bossHp > 0) {
                  // Nächste Ausweich-Welle starten (wie beim echten Endboss!)
                  L0.bossAnimState = 'hit';
                  L0.bossVulnerable = false;
                  L0.dodgeFramesLeft = 210;
                  L0.bossActionCd = 45;
                  SoundFX.secret();
                  updateCoachAndHUD();
                } else {
                  L0.bossAnimState = 'death';
                  L0.bossDefeated = true;
                  L0.fireballs = [];
                  SoundFX.victory();
                  // Physische Siegestruhe auf dem Schlossplatz spawnen!
                  let cx = 208, cy = 224;
                  if (Math.hypot(L0.px - cx, L0.py - cy) < 38) {
                    cy = L0.py > 224 ? 184 : 258;
                  }
                  L0.lootChest = { x: cx, y: cy, opened: false };
                  updateCoachAndHUD();
                }
              },
              {
                timeLimitSec: 35,
                onTimeOrWrong: (reason) => {
                  // 0 HERZVERLUST IM TUTORIAL! Nur Trefferblitz (und bei Timeout neue Schildwelle)
                  L0.bossAnimState = 'attack';
                  L0.bossStateTick = 0;
                  L0.heroHitFlash = 16;
                  if (L0.shields > 0) L0.shields -= 1;
                  if (reason === 'timeout') {
                    L0.bossVulnerable = false;
                    L0.dodgeFramesLeft = 170;
                  }
                  updateCoachAndHUD();
                }
              }
            );
          }
        }
      }
    };

    function showTutorialVictoryCard() {
      const box = document.getElementById('l0-quiz-overlay');
      box.classList.remove('hidden');
      const bonusInfo = (!playerState.tutorialDone && !isReplay)
        ? `<div class="p-2.5 rounded-xl bg-emerald-950/80 border border-emerald-400 text-emerald-200 text-xs font-extrabold">
             🎁 Start-Belohnung: Behalte deinen 💍 ${ringItem.name}, +20 Smaragde & +1 💎 Akademie-Diamant!
           </div>`
        : '';

      box.innerHTML = `
        <div class="my-auto text-center space-y-3 p-2">
          <div class="text-4xl">🏆</div>
          <h3 class="font-pixel text-xs text-amber-300">DER SCHLOSSPLATZ IST BEFREIT!</h3>
          <div class="text-left text-xs bg-slate-900 border border-slate-700 rounded-xl p-3 space-y-1.5 text-slate-200">
            <div>🎒 <b>Inventar:</b> Direkt neben deinen Diamanten – für Ringe, Rüstungen, Stiefel & Gebietskarte!</div>
            <div>🪃 <b>Level-Artefakte:</b> Liegen im Unterlevel in der Leiste „Waffen wechseln“, um geschützte Gegner zu besiegen.</div>
            <div>👕 <b>Ankleidezimmer (Raum 5):</b> Kleider, Auren, Titel & Haustiere wechseln.</div>
            <div>🧺 <b>Marktplatz & Truhenhalle (Raum 6–8):</b> Einkaufen & täglich die <b>Tägliche Physik-Truhe</b> öffnen!</div>
          </div>
          ${bonusInfo}
          <button id="btn-finish-tutorial-now" type="button" class="w-full py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-xs sm:text-sm shadow-lg">
            🏰 In die Questakademie einziehen!
          </button>
        </div>
      `;
      box.querySelector('#btn-finish-tutorial-now').onclick = () => finishEverything(true);
    }

    document.getElementById('btn-l0-action').onclick = doL0Action;
    bindSimpleCanvasMovement(document.getElementById('tutL0Canvas'), L0, doL0Action);

    // Taste "1" aktiviert zusätzlich wie im echten Unterlevel den Bumerang
    const prevDown = tutKeyHandlerDown;
    window.removeEventListener('keydown', prevDown);
    tutKeyHandlerDown = (e) => {
      prevDown?.(e);
      if (e.code === 'Digit1' && L0.hasBoomerang) {
        L0.boomerangSelected = true;
        updateCoachAndHUD();
      }
    };
    window.addEventListener('keydown', tutKeyHandlerDown);

    updateCoachAndHUD();

    const loopL0 = () => {
      const c = document.getElementById('tutL0Canvas');
      if (!c) return;
      L0.tick++;
      L0.bossStateTick++;
      if (L0.attackTimer > 0) L0.attackTimer--;
      if (L0.heroHitFlash > 0) L0.heroHitFlash--;
      if (L0.heroInvuln > 0) L0.heroInvuln--;

      if (L0.hasPenguin) {
        const tx = L0.px + (L0.facing === 'right' ? -24 : 24);
        const ty = L0.py + 6;
        L0.petX += (tx - L0.petX) * 0.14;
        L0.petY += (ty - L0.petY) * 0.14;
        L0.petFacing = L0.px >= L0.petX ? 'right' : 'left';
      }

      // Hilfsfunktion: Treffer auf Questen im Tutorial-Bosskampf -> Knockback + 1s Invuln (60 Ticks), aber NIEMALS Herzverlust!
      const hitHeroNonLethal = (fromX, fromY) => {
        if (L0.heroInvuln > 0) return;
        const dx = L0.px - fromX;
        const dy = L0.py - fromY;
        const dist = Math.max(1, Math.hypot(dx, dy));
        L0.knockVx = (dx / dist) * 5.0;
        L0.knockVy = (dy / dist) * 5.0;
        L0.heroHitFlash = 18;
        L0.heroInvuln = 60; // Exakt 1 Sekunde Unverwundbarkeit wie im echten Kampf!
        if (L0.shields > 0) {
          L0.shields--;
          SoundFX.hint();
          updateCoachAndHUD();
        } else {
          SoundFX.wrong();
        }
      };

      const invOpen = Boolean(document.getElementById('v2-inventory-overlay'));
      const bossFrozen = L0.quizOpen || invOpen;

      if (L0.roomIdx === 1 && !L0.bossDefeated && !bossFrozen) {
        // 1. ZUFÄLLIGE, DYNAMISCHE ARENA-BEWEGUNG (inkl. 40% Vorstößen Richtung Questen!)
        L0.bossRetargetCd--;
        const distToTarget = Math.hypot(L0.bossTargetX - L0.bossX, L0.bossTargetY - L0.bossY);
        if (L0.bossRetargetCd <= 0 || distToTarget < 10) {
          if (Math.random() < 0.40) {
            const ang = Math.random() * Math.PI * 2;
            L0.bossTargetX = Math.max(106, Math.min(310, L0.px + Math.cos(ang) * 50));
            L0.bossTargetY = Math.max(156, Math.min(266, L0.py + Math.sin(ang) * 50));
            L0.bossDashBoost = 1.25;
          } else {
            L0.bossTargetX = 108 + Math.random() * 200;
            L0.bossTargetY = 156 + Math.random() * 110;
            L0.bossDashBoost = 0.95 + Math.random() * 0.35;
          }
          L0.bossRetargetCd = 38 + Math.floor(Math.random() * 50);
        }

        const rootedCasting = L0.bossAnimState === 'attack' && L0.bossStateTick >= 10 && L0.bossStateTick <= 30;
        if (!rootedCasting && distToTarget > 2) {
          const spd = (1.35 + (L0.bossMaxHp - L0.bossHp) * 0.15) * (L0.bossDashBoost || 1);
          const nx = L0.bossX + ((L0.bossTargetX - L0.bossX) / distToTarget) * spd;
          const ny = L0.bossY + ((L0.bossTargetY - L0.bossY) / distToTarget) * spd;
          if (isWalkableInCourtyard(1, nx, L0.bossY)) L0.bossX = nx;
          if (isWalkableInCourtyard(1, L0.bossX, ny)) L0.bossY = ny;
        }

        if (L0.bossAnimState === 'attack' && L0.bossStateTick > 38) {
          L0.bossAnimState = 'move';
        } else if (L0.bossAnimState === 'hit' && L0.bossStateTick > 24) {
          L0.bossAnimState = 'move';
        } else if (L0.bossAnimState !== 'attack' && L0.bossAnimState !== 'hit') {
          L0.bossAnimState = 'move';
        }

        // 2. SCHILD-TIMER (Angriffe laufen auch bei offenem Schild ununterbrochen weiter!)
        if (!L0.bossVulnerable) {
          L0.dodgeFramesLeft--;
          if (L0.dodgeFramesLeft <= 0) {
            L0.bossVulnerable = true;
            SoundFX.secret();
            updateCoachAndHUD();
          }
        }

        // 3. FAIRER 50/50-RHYTHMUS AUS ANGRIFF & PAUSE (mit 3er-Feuerball-Fächer wie beim echten Endboss!)
        if (L0.bossAnimState !== 'attack') {
          L0.bossActionCd--;
        }
        if (L0.bossActionCd <= 0 && L0.bossAnimState !== 'attack' && L0.bossAnimState !== 'hit') {
          if (Math.random() < 0.5) {
            // 50 % Verschnaufpause
            L0.bossAnimState = 'move';
            L0.bossActionCd = 54 + Math.floor(Math.random() * 28);
          } else {
            // 50 % Angriff (Flammenlanze oder 3er-Feuerball-Fächer)
            L0.bossAnimState = 'attack';
            L0.bossStateTick = 0;
            L0.bossActionCd = 46 + Math.floor(Math.random() * 24);

            const distHB = Math.hypot(L0.px - L0.bossX, L0.py - L0.bossY);
            const meleeOnly = distHB < 66 && Math.random() < 0.45;
            if (meleeOnly) {
              SoundFX.swing();
            } else {
              const spawnY = L0.bossY - 22;
              const baseAng = Math.atan2((L0.py - 12) - spawnY, L0.px - L0.bossX);
              for (let i = 0; i < 3; i++) {
                const spread = (i - 1) * 0.34;
                const fSpd = 2.35;
                L0.fireballs.push({
                  x: L0.bossX,
                  y: spawnY,
                  vx: Math.cos(baseAng + spread) * fSpd,
                  vy: Math.sin(baseAng + spread) * fSpd,
                  life: 160
                });
              }
              SoundFX.swing();
            }
          }
        }

        // 4. EIGENE GROSSE FLAMMENLANZEN-HITBOX IN BLICKRICHTUNG (Tick 14..34)
        if (L0.bossAnimState === 'attack' && L0.bossStateTick >= 14 && L0.bossStateTick <= 34) {
          const facingLeft = L0.px <= L0.bossX;
          const flameMinX = facingLeft ? (L0.bossX - 68) : (L0.bossX + 6);
          const flameMaxX = facingLeft ? (L0.bossX - 6)  : (L0.bossX + 68);
          const flameMinY = L0.bossY - 42;
          const flameMaxY = L0.bossY + 12;
          const heroCenterY = L0.py - 10;
          if (L0.px + 9 >= flameMinX && L0.px - 9 <= flameMaxX && heroCenterY + 12 >= flameMinY && heroCenterY - 12 <= flameMaxY) {
            hitHeroNonLethal(L0.bossX, L0.bossY);
          }
        }

        // 5. KÖRPER-KONTAKT (kein Durchlaufen + Knockback ohne Herzabzug!)
        if (Math.hypot(L0.px - L0.bossX, (L0.py - 8) - (L0.bossY - 10)) < 25) {
          hitHeroNonLethal(L0.bossX, L0.bossY);
        }

        // 6. FEUERBÄLLE BEWEGEN
        for (let i = L0.fireballs.length - 1; i >= 0; i--) {
          const fb = L0.fireballs[i];
          fb.x += fb.vx;
          fb.y += fb.vy;
          fb.life--;
          if (fb.life <= 0 || fb.x < 24 || fb.x > CW - 24 || fb.y < 24 || fb.y > CH - 20) {
            L0.fireballs.splice(i, 1);
            continue;
          }
          if (Math.hypot(fb.x - L0.px, fb.y - (L0.py - 12)) < 16) {
            L0.fireballs.splice(i, 1);
            hitHeroNonLethal(fb.x - fb.vx * 3, fb.y - fb.vy * 3);
          }
        }
      }

      // Bewegung von Questen (inkl. Knockback, Körper-Blockade am lebenden Boss & Laufen zur Siegestruhe!)
      if (!L0.quizOpen && !invOpen && !(L0.lootChest && L0.lootChest.opened)) {
        if (Math.abs(L0.knockVx) > 0.1 || Math.abs(L0.knockVy) > 0.1) {
          if (isWalkableInCourtyard(L0.roomIdx, L0.px + L0.knockVx, L0.py)) L0.px += L0.knockVx;
          if (isWalkableInCourtyard(L0.roomIdx, L0.px, L0.py + L0.knockVy)) L0.py += L0.knockVy;
          L0.knockVx *= 0.76;
          L0.knockVy *= 0.76;
        } else {
          L0.knockVx = 0;
          L0.knockVy = 0;
        }

        const collidesLiveTutBoss = (tx, ty) => {
          if (L0.roomIdx !== 1 || L0.bossDefeated) return false;
          return Math.hypot(tx - L0.bossX, (ty - 6) - (L0.bossY - 8)) < 23;
        };

        let dx = 0, dy = 0;
        if (L0.keys['ArrowUp'] || L0.keys['KeyW']) dy -= 1;
        if (L0.keys['ArrowDown'] || L0.keys['KeyS']) dy += 1;
        if (L0.keys['ArrowLeft'] || L0.keys['KeyA']) dx -= 1;
        if (L0.keys['ArrowRight'] || L0.keys['KeyD']) dx -= 1;
        if (L0.joy.active && (Math.abs(L0.joy.vx) > 0.05 || Math.abs(L0.joy.vy) > 0.05)) {
          dx = L0.joy.vx; dy = L0.joy.vy;
        }
        L0.moving = Boolean(dx || dy);
        if (L0.moving) {
          const len = Math.hypot(dx, dy);
          const stepX = (dx / len) * 2.45;
          const stepY = (dy / len) * 2.45;
          if (Math.abs(dx) > 0.05) L0.facing = dx < 0 ? 'left' : 'right';

          if (isWalkableInCourtyard(L0.roomIdx, L0.px + stepX, L0.py) && !collidesLiveTutBoss(L0.px + stepX, L0.py)) {
            L0.px += stepX;
          }
          if (isWalkableInCourtyard(L0.roomIdx, L0.px, L0.py + stepY) && !collidesLiveTutBoss(L0.px, L0.py + stepY)) {
            L0.py += stepY;
          }
          L0.animPos += 0.22;
        } else {
          L0.animPos += 0.11;
        }

        // Schiebt Questen aus dem Boss heraus, falls der Boss in ihn hineinläuft
        if (L0.roomIdx === 1 && !L0.bossDefeated) {
          const cdx = L0.px - L0.bossX;
          const cdy = (L0.py - 6) - (L0.bossY - 8);
          const cDist = Math.hypot(cdx, cdy);
          if (cDist < 23) {
            const safeD = Math.max(0.5, cDist);
            const pushX = L0.px + (cdx / safeD) * (23 - cDist + 1);
            const pushY = L0.py + (cdy / safeD) * (23 - cDist + 1);
            if (isWalkableInCourtyard(1, pushX, L0.py)) L0.px = pushX;
            if (isWalkableInCourtyard(1, L0.px, pushY)) L0.py = pushY;
          }
        }

        // Nordtor-Trigger oben in der Tor-Nische (182..234, y < 86)
        if (L0.roomIdx === 0 && L0.py < 86 && Math.abs(L0.px - 208) < 28) {
          L0.petX = 184; L0.petY = 302;
          checkRingEquippedStatus();
          const allPrereqsDone = L0.ringChestOpened && L0.ringEquipped && L0.w1MobDefeated && L0.potionUsed;
          if (!allPrereqsDone) {
            L0.py = 96;
            SoundFX.wrong();
            updateCoachAndHUD();
          } else if (!L0.gateUnlocked) {
            L0.py = 96;
            openTutorialQuiz(nextTutQuestion(4), '🌿 VERFLUCHTE DORNENRANKEN BRECHEN', () => {
              L0.gateUnlocked = true;
              SoundFX.door();
              updateCoachAndHUD();
            });
          } else {
            SoundFX.door();
            L0.roomIdx = 1;
            L0.px = 208;
            L0.py = 296;
            L0.dodgeFramesLeft = 210;
            L0.bossVulnerable = false;
            document.getElementById('l0-room-badge').textContent = 'SCHLOSSPLATZ • LEVEL 0 (2/2)';
            updateCoachAndHUD();
          }
        }
      }

      const ctx = c.getContext('2d');
      const bgImg = L0.roomIdx === 0 ? QuestlordSprites.courtyardMap1Img : QuestlordSprites.courtyardMap2Img;

      if (bgImg) {
        ctx.imageSmoothingEnabled = true;
        ctx.drawImage(bgImg, 0, 0, CW, CH);
      } else {
        ctx.fillStyle = '#1e2433';
        ctx.fillRect(0, 0, CW, CH);
      }

      ctx.imageSmoothingEnabled = false;

      if (L0.roomIdx === 0) {
        // 1. Linke Vorratstruhe (108, 224)
        const c1Spr = L0.ringChestOpened ? (CutSprites.chest_iron_open || CutSprites.chest_iron) : CutSprites.chest_iron;
        if (c1Spr) ctx.drawImage(c1Spr, 92, 208, 32, 32);
        if (!L0.ringChestOpened) drawCanvasTag(ctx, 108, 202, '❗ [E] Vorratstruhe (Ring)', '#fde047');

        // 2. Rechte goldene Artefakt-Truhe (306, 280) – gut erreichbar innerhalb der neuen Mauergrenze!
        const c2Spr = L0.artifactChestOpened ? (CutSprites.chest_gold_open || CutSprites.chest_iron_open || CutSprites.chest_gold) : (CutSprites.chest_gold || CutSprites.chest_iron);
        if (c2Spr) ctx.drawImage(c2Spr, 290, 264, 32, 32);
        if (L0.ringEquipped && !L0.artifactChestOpened) {
          drawCanvasTag(ctx, 306, 258, '🪃 [E] Artefakt-Truhe', '#fde047');
        }

        // 3. Geschützter Welt-1-Wächter rechts oben (302, 174)
        if (!L0.w1MobDefeated) {
          drawWorld1ArtifactMob(ctx, 302, 184, 52, L0.tick, L0.hasBoomerang && L0.boomerangSelected);
          drawCanvasTag(
            ctx,
            302,
            128,
            (L0.hasBoomerang && L0.boomerangSelected) ? '🪃 [E] Welt-1-Wächter' : '🛡️ Immun (Bumerang nötig!)',
            (L0.hasBoomerang && L0.boomerangSelected) ? '#4ade80' : '#fbbf24'
          );
        }

        // 4. Nordtor-Barriere
        if (!L0.gateUnlocked) {
          const bSpr = CutSprites.worldThemes?.[1]?.barrierLocked;
          if (bSpr) {
            ctx.drawImage(bSpr, 180, 52, 28, 34);
            ctx.drawImage(bSpr, 204, 52, 28, 34);
          }
          const readyForGate = L0.ringChestOpened && L0.ringEquipped && L0.w1MobDefeated && L0.potionUsed;
          drawCanvasTag(
            ctx,
            208,
            48,
            readyForGate ? '🌿 Nordtor: Ranken brechen!' : '🔒 Hof-Aufgaben erst lösen!',
            readyForGate ? '#4ade80' : '#fb7185'
          );
        } else {
          drawCanvasTag(ctx, 208, 48, '▲ Hinaus auf den Schlossplatz!', '#4ade80');
        }
      } else {
        const bx = Math.round(L0.bossX);
        const by = Math.round(L0.bossY);

        drawFireInquisitorBoss(ctx, bx, by, 78, L0.tick, {
          state: L0.bossAnimState,
          stateTick: L0.bossStateTick,
          faceLeft: L0.px <= bx
        });

        // Sichtbarer Flammen-Schild wie beim echten Endboss, solange bossVulnerable === false ist
        if (!L0.bossDefeated && !L0.bossVulnerable) {
          ctx.save();
          ctx.strokeStyle = 'rgba(251, 146, 60, 0.65)';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.arc(bx, by - 32, 42 + Math.sin(L0.tick * 0.15) * 2, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }

        // Physische Siegestruhe nach dem 2. Treffer
        if (L0.lootChest) {
          const lc = L0.lootChest;
          ctx.save();
          ctx.fillStyle = 'rgba(249, 115, 22, 0.32)';
          ctx.beginPath();
          ctx.arc(lc.x, lc.y + 4, 22 + Math.sin(L0.tick * 0.12) * 2, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();

          const cSpr = CutSprites[lc.opened ? 'chest_paradox_open' : 'chest_paradox'] || CutSprites[lc.opened ? 'chest_gold_open' : 'chest_gold'];
          if (cSpr) ctx.drawImage(cSpr, lc.x - 17, lc.y - 17, 34, 34);
          if (!lc.opened) {
            drawCanvasTag(ctx, lc.x, lc.y - 20, '🎁 [E] Siegestruhe plündern!', '#fde047');
          }
        }

        // Fliegende Feuerbälle zeichnen
        L0.fireballs.forEach(fb => {
          const g = ctx.createRadialGradient(fb.x, fb.y, 1.5, fb.x, fb.y, 11);
          g.addColorStop(0, '#fef08a');
          g.addColorStop(0.55, '#f97316');
          g.addColorStop(1, 'rgba(220, 38, 38, 0)');
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(fb.x, fb.y, 11, 0, Math.PI * 2);
          ctx.fill();
        });

        if (!L0.bossDefeated) {
          ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
          ctx.fillRect(bx - 40, by - 90, 80, 8);
          ctx.fillStyle = L0.bossHp === 2 ? '#f97316' : '#ef4444';
          ctx.fillRect(bx - 39, by - 89, Math.round(78 * (L0.bossHp / L0.bossMaxHp)), 6);
          ctx.strokeStyle = '#fdba74';
          ctx.strokeRect(bx - 40, by - 90, 80, 8);

          drawCanvasTag(
            ctx,
            bx,
            by - 96,
            L0.bossVulnerable ? `⚔️ JETZT ANGREIFEN! (${L0.bossHp}/${L0.bossMaxHp})` : `🛡️ Flammen-Schild aktiv (${L0.bossHp}/${L0.bossMaxHp})`,
            L0.bossVulnerable ? '#4ade80' : '#fb923c'
          );
        }
      }

      if (L0.hasPenguin) {
        const pFrames = (L0.moving ? CutSprites.pet_penguin_walk : CutSprites.pet_penguin_idle) || CutSprites.pet_penguin_frames;
        if (pFrames?.length) {
          const f = pFrames[Math.floor(L0.tick / 7) % pFrames.length];
          ctx.fillStyle = 'rgba(0,0,0,0.32)';
          ctx.beginPath();
          ctx.ellipse(Math.round(L0.petX), Math.round(L0.petY + 8), 8, 3, 0, 0, Math.PI * 2);
          ctx.fill();

          ctx.save();
          ctx.translate(Math.round(L0.petX), Math.round(L0.petY + 8));
          if (L0.petFacing === 'left') ctx.scale(-1, 1);
          ctx.drawImage(f, -18, -34, 36, 36);
          ctx.restore();
        }
      }

      drawHeroFootAura(ctx, L0.px, L0.py + 8, playerState.equippedAura, L0.tick, 14, 5.5);
      if (L0.shields > 0) {
        ctx.strokeStyle = 'rgba(34, 211, 238, 0.78)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(Math.round(L0.px), Math.round(L0.py - 14), 22, 0, Math.PI * 2);
        ctx.stroke();
      }

      ctx.fillStyle = 'rgba(0,0,0,0.42)';
      ctx.beginPath();
      ctx.ellipse(Math.round(L0.px), Math.round(L0.py + 8), 10, 4, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.save();
      ctx.translate(Math.round(L0.px), Math.round(L0.py));
      if (L0.facing === 'left') ctx.scale(-1, 1);
      if (L0.heroInvuln > 0 && Math.floor(L0.tick / 3) % 2 === 0) ctx.globalAlpha = 0.45;
      drawPaperDollHero(ctx, {
        outfitId: playerState.equippedOutfit || 'mage',
        pose: L0.attackTimer > 0 ? 'attack' : (L0.moving ? 'run' : 'idle'),
        animPos: L0.animPos,
        dx: -26, dy: -43, w: 52, h: 52,
        equippedGear: playerState.equippedGear,
        isAttacking: L0.attackTimer > 0,
        tick: L0.tick
      });
      ctx.restore();

      drawStormRainOverlay(ctx, CW, CH, L0.tick);
      if (L0.heroHitFlash > 0) { ctx.fillStyle = 'rgba(239, 68, 68, 0.22)'; ctx.fillRect(0, 0, CW, CH); }
      tutAnimId = requestAnimationFrame(loopL0);
    };
    loopL0();
  }
  playSlideshow(PROLOGUE_SLIDES, () => startAct2LibraryScene());
}

/* ================= ZEICHNEN DER 5 CHRONIK-TAFELN & DER SCHLOSSPLATZ-ÜBERLEITUNG ================= */
function drawImageContainedOnParchment(ctx, img, W, H) {
  ctx.fillStyle = '#dfc596';
  ctx.fillRect(0, 0, W, H);
  if (!img) return { ox: 0, oy: 0, dw: W, dh: H };

  const iw = img.naturalWidth || img.width || W;
  const ih = img.naturalHeight || img.height || H;
  const scale = Math.min(W / iw, H / ih);
  const dw = Math.round(iw * scale);
  const dh = Math.round(ih * scale);
  const ox = Math.round((W - dw) / 2);
  const oy = Math.round((H - dh) / 2);

  ctx.imageSmoothingEnabled = true;
  ctx.drawImage(img, ox, oy, dw, dh);
  return { ox, oy, dw, dh };
}

function drawCroppedSacredBook(ctx, idx, cx, cy, size = 62, glowColor = '#fde047') {
  const bookCanvas = QuestlordSprites.books[idx];
  ctx.save();
  const g = ctx.createRadialGradient(cx, cy, 4, cx, cy, size * 0.72);
  g.addColorStop(0, glowColor);
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.globalAlpha = 0.55;
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(cx, cy, size * 0.72, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 1;

  if (bookCanvas) {
    const aspect = bookCanvas.width / Math.max(1, bookCanvas.height);
    const h = size;
    const w = Math.round(h * aspect);
    ctx.imageSmoothingEnabled = true;
    ctx.drawImage(bookCanvas, Math.round(cx - w / 2), Math.round(cy - h / 2), w, h);
  }
  ctx.restore();
}

function drawCroppedDarkBook(ctx, cx, cy, size = 78) {
  const db = QuestlordSprites.darkBook;
  ctx.save();
  const g = ctx.createRadialGradient(cx, cy, 6, cx, cy, size * 0.85);
  g.addColorStop(0, 'rgba(192, 132, 252, 0.75)');
  g.addColorStop(0.55, 'rgba(107, 33, 168, 0.35)');
  g.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(cx, cy, size * 0.85, 0, Math.PI * 2);
  ctx.fill();

  if (db) {
    const aspect = db.width / Math.max(1, db.height);
    const h = size;
    const w = Math.round(h * aspect);
    ctx.imageSmoothingEnabled = true;
    ctx.drawImage(db, Math.round(cx - w / 2), Math.round(cy - h / 2), w, h);
  }
  ctx.restore();
}

function drawChronicleStoryScene(ctx, scene, tick) {
  const W = 880, H = 495;
  const p = QuestlordSprites.panels;
  const fullImg = QuestlordSprites.chronicleImg;

  if (scene === 'panel_1_static') {
    drawImageContainedOnParchment(ctx, p.p1, W, H);
    return;
  }

  if (scene === 'panel_2_static') {
    drawImageContainedOnParchment(ctx, p.p2, W, H);
    if (tick > 10 && tick < 18) {
      ctx.fillStyle = 'rgba(241, 245, 249, 0.25)';
      ctx.fillRect(0, 0, W, H);
    }
    return;
  }

  if (scene === 'panel_3_transform') {
    const bgForTransform = p.p1Interior || p.p1;
    const box = drawImageContainedOnParchment(ctx, bgForTransform, W, H);
    ctx.fillStyle = 'rgba(18, 8, 36, 0.80)';
    ctx.fillRect(box.ox, box.oy, box.dw, box.dh);

    const cx = W / 2, footY = Math.round(box.oy + box.dh * 0.84);

    if (tick < 85) {
      ctx.imageSmoothingEnabled = false;
      drawPaperDollHero(ctx, {
        outfitId: 'astro',
        pose: 'idle',
        animPos: tick * 0.1,
        dx: cx - 72,
        dy: footY - 136,
        w: 136,
        h: 136,
        tick
      });
      drawCroppedDarkBook(ctx, cx + 86, footY - 96 + Math.sin(tick * 0.18) * 5, 82);
    } else if (tick < 145) {
      if (tick % 6 < 3) {
        ctx.fillStyle = 'rgba(216, 180, 254, 0.32)';
        ctx.fillRect(box.ox, box.oy, box.dw, box.dh);
      }
      ctx.strokeStyle = '#e879f9';
      ctx.lineWidth = 3.5;
      for (let s = -1; s <= 1; s += 2) {
        ctx.beginPath();
        ctx.moveTo(cx + s * 140, box.oy);
        ctx.lineTo(cx + s * 65, box.oy + 135);
        ctx.lineTo(cx + s * 100, box.oy + 205);
        ctx.lineTo(cx, footY - 72);
        ctx.stroke();
      }
      ctx.fillStyle = 'rgba(88, 28, 135, 0.84)';
      ctx.beginPath();
      ctx.arc(cx, footY - 70, 62 + Math.sin(tick * 0.5) * 12, 0, Math.PI * 2);
      ctx.fill();
    } else {
      const fade = Math.min(1, (tick - 145) / 35);
      ctx.save();
      ctx.globalAlpha = fade;
      drawImageContainedOnParchment(ctx, p.p3, W, H);
      ctx.restore();

      if (tick % 36 < 3) {
        ctx.fillStyle = 'rgba(232, 121, 249, 0.15)';
        ctx.fillRect(0, 0, W, H);
      }
      const glowCols = ['#10b981', '#f43f5e', '#38bdf8', '#eab308'];
      glowCols.forEach((col, i) => {
        const ang = tick * 0.04 + (i * Math.PI) / 2;
        const bx = cx + Math.cos(ang) * 230;
        const by = H * 0.48 + Math.sin(ang) * 76;
        drawCroppedSacredBook(ctx, i, bx, by, 54, col);
      });
    }
    return;
  }

  if (scene === 'panel_4_scatter') {
    const box = drawImageContainedOnParchment(ctx, p.p4Clean || p.p4, W, H);

    const targets = [
      { x: box.ox + box.dw * 0.177, y: box.oy + box.dh * 0.430, col: '#10b981' },
      { x: box.ox + box.dw * 0.393, y: box.oy + box.dh * 0.320, col: '#f43f5e' },
      { x: box.ox + box.dw * 0.614, y: box.oy + box.dh * 0.322, col: '#38bdf8' },
      { x: box.ox + box.dw * 0.835, y: box.oy + box.dh * 0.428, col: '#eab308' }
    ];
    const flyT = Math.min(1, tick / 75);
    const sx = box.ox + box.dw * 0.50;
    const sy = box.oy + box.dh * 0.56;

    targets.forEach((t, i) => {
      const ease = 1 - Math.pow(1 - flyT, 3);
      const curX = sx + (t.x - sx) * ease;
      const curY = sy + (t.y - sy) * ease - Math.sin(ease * Math.PI) * 58;
      const bob = flyT >= 1 ? Math.sin(tick * 0.08 + i) * 4.5 : 0;

      if (flyT < 1) {
        ctx.strokeStyle = t.col;
        ctx.globalAlpha = 0.55;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.lineTo(curX, curY);
        ctx.stroke();
        ctx.globalAlpha = 1;
      }
      drawCroppedSacredBook(ctx, i, curX, curY + bob, 56, t.col);
    });

    if (tick > 50) {
      const grow = Math.min(1, (tick - 50) / 30);
      const bSpr = CutSprites.worldThemes?.[1]?.barrierLocked;
      [0.12, 0.25, 0.75, 0.88].forEach((rx, idx) => {
        const bx = Math.round(box.ox + box.dw * rx);
        const bh = Math.round(48 * grow);
        const by = Math.round(box.oy + box.dh * 0.74 - bh + (idx % 2) * 10);
        if (bSpr) {
          ctx.imageSmoothingEnabled = false;
          ctx.drawImage(bSpr, bx - 24, by, 48, bh);
        }
      });
    }

    if (tick > 75) {
      const alpha = Math.min(1, (tick - 75) / 28);
      const mobSpots = [
        { rx: 0.18, ry: 0.60, wId: 1 },
        { rx: 0.33, ry: 0.57, wId: 2 },
        { rx: 0.68, ry: 0.58, wId: 3 },
        { rx: 0.83, ry: 0.61, wId: 4 }
      ];
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.imageSmoothingEnabled = false;
      mobSpots.forEach((ms, i) => {
        const mx = Math.round(box.ox + box.dw * ms.rx);
        const my = Math.round(box.oy + box.dh * ms.ry);
        const bob = Math.sin(tick * 0.12 + i) * 3.5;
        ctx.strokeStyle = '#c084fc';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(mx, my + 20, 22, 7, 0, 0, Math.PI * 2);
        ctx.stroke();

        const spr = CutSprites.worldMobIcon?.[ms.wId]?.boss || CutSprites.worldMobIcon?.[ms.wId]?.phantom || CutSprites.mob_phantom;
        if (spr) ctx.drawImage(spr, mx - 24, Math.round(my - 26 + bob), 48, 48);
      });
      ctx.restore();
    }
    return;
  }

  if (scene === 'full_chronicle_overview') {
    drawImageContainedOnParchment(ctx, fullImg || p.p4, W, H);
    return;
  }

  // 6) ÜBERLEITUNG AUF DEM SCHLOSSPLATZ: MIT DEM NEUEN ROTEN FEUER-ERZMAGIER!
  const box = drawImageContainedOnParchment(ctx, QuestlordSprites.courtyardBridgeImg, W, H);

  if (tick % 95 < 5) {
    ctx.fillStyle = 'rgba(233, 213, 255, 0.24)';
    ctx.fillRect(box.ox, box.oy, box.dw, box.dh);
  }

  // Der neue Feuer-Inquisitor schwingt schon hier vor dem Torbogen seine Flammen (wechselt zwischen Idle & Attack)!
  const cycleTick = tick % 110;
  const bridgeAtk = cycleTick >= 65;
  drawFireInquisitorBoss(
    ctx,
    Math.round(box.ox + box.dw * 0.60),
    Math.round(box.oy + box.dh * 0.72),
    96,
    tick,
    {
      state: bridgeAtk ? 'attack' : 'idle',
      stateTick: bridgeAtk ? (cycleTick - 65) : cycleTick,
      faceLeft: true
    }
  );

  ctx.imageSmoothingEnabled = false;
  const hx = Math.round(box.ox + box.dw * 0.32);
  const hy = Math.round(box.oy + box.dh * 0.64);
  drawHeroFootAura(ctx, hx + 54, hy + 98, playerState.equippedAura, tick, 20, 7);
  drawPaperDollHero(ctx, {
    outfitId: playerState.equippedOutfit || 'mage',
    pose: 'attack',
    animPos: tick * 0.15,
    dx: hx,
    dy: hy,
    w: 108,
    h: 108,
    equippedGear: playerState.equippedGear,
    isAttacking: true,
    tick
  });
}

/* ================= BEWEGUNGS-HELFER ================= */
function bindSimpleCanvasMovement(canvasEl, st, onTapAction) {
  if (tutKeyHandlerDown) window.removeEventListener('keydown', tutKeyHandlerDown);
  if (tutKeyHandlerUp) window.removeEventListener('keyup', tutKeyHandlerUp);

  tutKeyHandlerDown = (e) => {
    st.keys[e.code] = true;
    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) e.preventDefault();
    if ((e.code === 'Space' || e.code === 'KeyE') && !e.repeat) onTapAction?.();
  };
  tutKeyHandlerUp = (e) => { st.keys[e.code] = false; };
  window.addEventListener('keydown', tutKeyHandlerDown);
  window.addEventListener('keyup', tutKeyHandlerUp);

  if (!canvasEl) return;
  const MAX_R = 34;
  const start = (x, y, id) => {
    Object.assign(st.joy, { active: true, id, sx: x, sy: y, vx: 0, vy: 0, ix: x, iy: y, maxT: 0, t0: performance.now() });
  };
  const move = (x, y) => {
    if (!st.joy.active) return;
    st.joy.maxT = Math.max(st.joy.maxT, Math.hypot(x - st.joy.ix, y - st.joy.iy));
    const dx = x - st.joy.sx, dy = y - st.joy.sy;
    const d = Math.hypot(dx, dy);
    if (d > MAX_R) { st.joy.sx = x - (dx / d) * MAX_R; st.joy.sy = y - (dy / d) * MAX_R; }
    if (d < 7) { st.joy.vx = 0; st.joy.vy = 0; }
    else { st.joy.vx = dx / d; st.joy.vy = dy / d; }
  };
  const end = () => {
    if (!st.joy.active) return;
    const tap = st.joy.maxT < 10 && (performance.now() - st.joy.t0) < 280;
    st.joy.active = false; st.joy.vx = 0; st.joy.vy = 0;
    if (tap) onTapAction?.();
  };

  canvasEl.addEventListener('touchstart', e => { e.preventDefault(); const t = e.changedTouches[0]; if (t) start(t.clientX, t.clientY, t.identifier); }, { passive: false });
  canvasEl.addEventListener('touchmove', e => { e.preventDefault(); for (const t of e.changedTouches) if (t.identifier === st.joy.id) move(t.clientX, t.clientY); }, { passive: false });
  canvasEl.addEventListener('touchend', e => { for (const t of e.changedTouches) if (t.identifier === st.joy.id) { e.preventDefault(); end(); } }, { passive: false });
  canvasEl.addEventListener('mousedown', e => { if (e.button === 0) start(e.clientX, e.clientY, 'm'); });
  window.addEventListener('mousemove', e => { if (st.joy.active && st.joy.id === 'm') move(e.clientX, e.clientY); });
  window.addEventListener('mouseup', () => { if (st.joy.active && st.joy.id === 'm') end(); });
}

function drawCanvasTag(ctx, x, y, text, col = '#fde047') {
  ctx.save();
  const clean = String(text || '').replace(/\uFE0F/g, '');
  ctx.font = 'bold 10px -apple-system, BlinkMacSystemFont, "Inter", sans-serif';
  const w = Math.ceil(ctx.measureText(clean).width) + 12;
  const bx = Math.round(Math.max(4, Math.min(CW - w - 4, x - w / 2)));
  const by = Math.round(Math.max(4, y - 16));
  ctx.fillStyle = 'rgba(15, 23, 42, 0.92)';
  ctx.fillRect(bx, by, w, 16);
  ctx.strokeStyle = col;
  ctx.strokeRect(bx + 0.5, by + 0.5, w - 1, 15);
  ctx.fillStyle = col;
  ctx.textBaseline = 'middle';
  ctx.fillText(clean, bx + 6, by + 8.5);
  ctx.restore();
}

/* ================= EPILOG-CHRONIKEN (BOSS 1 & BOSS 2) + PAPYRUS-IMPRESSUM ================= */

// Liste aller Mitwirkenden (falls "Karl" nur einmal gemeint war, einfach den zweiten Eintrag entfernen!)
const CREDITS_CONTRIBUTORS = [
  'Karl',
  'Filip',
  'Karl',
  'Peter',
  'Henry',
  'Luisa',
  'Carolin',
  'Alex'
];

const CREDITS_DEVELOPER = 'c.t.teaching';

const EPILOGUE_QUESTLORD_SLIDES = [
  {
    kind: 'canvas',
    scene: 'ep_panel_5',
    chapter: 'DIE CHRONIK VON QUESTLAND • KAPITEL V',
    title: 'V. Der gebrochene Schattenbann',
    text: 'Als das vierte Siegel im Sanktuarium zersprang, durchflutete das vereinte Licht von Smaragd, Rubin, Saphir und Topas die Finsternis. Die Schattenrüstung von Questlord zerfiel zu Staub – und zurück blieb der einst verirrte Schüler, befreit aus dem Griff des verbotenen Buches.'
  },
  {
    kind: 'canvas',
    scene: 'ep_panel_6',
    chapter: 'DIE CHRONIK VON QUESTLAND • KAPITEL VI',
    title: 'VI. Das Flüstern der Ur-Flamme',
    text: 'Jubelnd empfing die Bibliothek die vier heiligen Bücher zurück auf ihren Sockeln, und Kodex-Drache Lumina stellte sich an Questens Seite. Doch in der dunklen Nische flammte der fünfte Band warnend rot auf: „Im Inneren schläft noch der wahre Hüter der Ur-Flamme … erst die Macht aller 100 Sterne öffnet sein Portal!“'
  },
  {
    kind: 'credits',
    chapter: 'DIE CHRONIK VON QUESTLAND • DANKSAGUNG & IMPRESSUM',
    subtitle: 'Kapitel I vollendet – Questland atmet wieder auf!'
  }
];

const EPILOGUE_PARADOX_SLIDES = [
  {
    kind: 'canvas',
    scene: 'ep_panel_7',
    chapter: 'DIE CHRONIK VON QUESTLAND • KAPITEL VII',
    title: 'VII. Die Läuterung des fünften Bandes',
    text: 'Mit dem Wissen aller 100 Sterne hielt Questen dem Zorn der Ur-Flamme stand. Als das fünfte Flammen-Siegel brach, erlosch die zerstörerische Glut im Herzen des Sanktuariums – und aus dem Buch der Schatten wurde der strahlende Goldene Kodex der Einheit!'
  },
  {
    kind: 'canvas',
    scene: 'ep_panel_8',
    chapter: 'DIE CHRONIK VON QUESTLAND • KAPITEL VIII',
    title: 'VIII. Das Goldene Zeitalter',
    text: 'Zum ersten Mal seit Anbeginn der Akademie leuchten alle fünf Bücher in vollkommener Harmonie vereint über Questland. Alle Dornenranken sind verschwunden – und Frieden und Wissen blühen im ganzen Reich!'
  },
  {
    kind: 'canvas',
    scene: 'ep_full_overview',
    chapter: 'DIE CHRONIK VON QUESTLAND • EPILOG-GESAMTTAFEL',
    title: 'Die vollendete Chronik von Questland',
    text: 'Vom gebrochenen Schattenbann bis zum Goldenen Zeitalter: Dein Name steht für immer als Großmeister der Naturgesetze in den Annalen der Questakademie!'
  },
  {
    kind: 'credits',
    chapter: 'DIE CHRONIK VON QUESTLAND • EHRENTAFEL & IMPRESSUM',
    subtitle: '👑 100 % Vollendung – Alle Geheimnisse von Questland wurden gemeistert!'
  }
];

function drawEpilogueCanvasScene(ctx, scene, tick) {
  const W = 880, H = 495;
  const ep = QuestlordSprites.epiloguePanels || {};
  const fullEpilogue = QuestlordSprites.epilogueImg;
  const fallbackPanels = QuestlordSprites.panels || {};

  let targetImg = null;
  if (scene === 'ep_panel_5') targetImg = ep.p5 || fallbackPanels.p3;
  else if (scene === 'ep_panel_6') targetImg = ep.p6 || fallbackPanels.p1;
  else if (scene === 'ep_panel_7') targetImg = ep.p7 || fallbackPanels.p2;
  else if (scene === 'ep_panel_8') targetImg = ep.p8 || fallbackPanels.p4Clean;
  else if (scene === 'ep_full_overview') targetImg = fullEpilogue || ep.p8 || QuestlordSprites.chronicleImg;

  const box = drawImageContainedOnParchment(ctx, targetImg, W, H);

  // Dezente, edle Lichtpartikel passend zum jeweiligen Kapitel (ohne doppelte Buch-Sprites!)
  ctx.save();
  const isFireHint = scene === 'ep_panel_6';
  for (let s = 0; s < 18; s++) {
    const sx = box.ox + ((s * 103 + tick * 0.9) % Math.max(1, box.dw));
    const sy = box.oy + ((s * 67 + Math.sin(tick * 0.03 + s) * 18 + box.dh - (tick * 0.55 % Math.max(1, box.dh))) % Math.max(1, box.dh));
    const alpha = 0.28 + 0.25 * Math.sin(tick * 0.08 + s);
    ctx.fillStyle = (isFireHint && sx > box.ox + box.dw * 0.75)
      ? `rgba(251, 146, 60, ${alpha + 0.15})`
      : `rgba(254, 240, 138, ${alpha})`;
    ctx.beginPath();
    ctx.arc(sx, sy, (s % 2) + 1.3, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

const STANDALONE_CREDITS_SLIDES = [
  {
    kind: 'credits',
    chapter: 'DIE CHRONIK VON QUESTLAND • IMPRESSUM & DANKSAGUNG',
    subtitle: 'Ein herzliches Dankeschön an alle, die Questland zum Leben erweckt haben!'
  }
];

function playTriumphantEpilogueMusic() {
  stopDramaticIntroMusic(false);
  const explicitlyMuted = isUserMusicMutedExplicitly();
  forceSilenceBackgroundMusic();
  if (explicitlyMuted) return;

  try {
    const ctx = ensureIntroAudioContext();
    if (!ctx) return;

    // Warme, feierliche Dur-Melodie für Epilog & Ehrentafel
    const melody = [
      261.63, 329.63, 392.00, 523.25,  587.33, 523.25, 392.00, 329.63,
      349.23, 440.00, 523.25, 659.25,  587.33, 523.25, 440.00, 392.00
    ];
    const bass = [130.81, 174.61, 196.00, 130.81];
    let step = 0;

    const tickFn = () => {
      if (!introAudioCtx || SoundFX?.enabled === false) return;
      const now = introAudioCtx.currentTime;
      const freq = melody[step % melody.length];

      const osc = introAudioCtx.createOscillator();
      const gain = introAudioCtx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.055, now + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.5);
      osc.connect(gain).connect(introAudioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.52);

      if (step % 4 === 0) {
        const bFreq = bass[Math.floor(step / 4) % bass.length];
        const bOsc = introAudioCtx.createOscillator();
        const bGain = introAudioCtx.createGain();
        bOsc.type = 'sine';
        bOsc.frequency.setValueAtTime(bFreq, now);
        bGain.gain.setValueAtTime(0.001, now);
        bGain.gain.linearRampToValueAtTime(0.075, now + 0.08);
        bGain.gain.exponentialRampToValueAtTime(0.001, now + 1.5);
        bOsc.connect(bGain).connect(introAudioCtx.destination);
        bOsc.start(now);
        bOsc.stop(now + 1.55);
      }
      step++;
    };

    tickFn();
    introMusicInterval = setInterval(tickFn, 420);
  } catch {}
}

function buildPapyrusCreditsCardHtml(slide, isGrandFinale) {
  const namesPillsHtml = CREDITS_CONTRIBUTORS.map(name => `
    <div class="px-3.5 py-2 rounded-xl border-2 border-[#a4743e] bg-[#fbf1d4]/90 shadow-sm flex items-center justify-center gap-2">
      <span class="text-sm">🌟</span>
      <span class="font-extrabold text-sm sm:text-base text-[#3b1f09]" style="font-family: Georgia, 'Times New Roman', serif;">${name}</span>
    </div>
  `).join('');

  return `
    <div class="max-w-4xl w-full mx-auto my-2 flex-1 flex flex-col justify-center">
      <div class="relative rounded-3xl p-5 sm:p-8 border-4 border-[#6e431c] text-center space-y-5"
           style="background: linear-gradient(180deg, rgba(252,243,219,0.97) 0%, rgba(233,208,160,0.97) 100%);
                  box-shadow: inset 0 0 36px rgba(120,74,32,0.28), 0 14px 36px rgba(62,34,10,0.38);">

        <div class="space-y-1.5 border-b-2 border-[#8c6239]/40 pb-4">
          <div class="text-3xl sm:text-4xl">${isGrandFinale ? '👑' : '📜'}</div>
          <h2 class="font-pixel text-xs sm:text-base text-[#5c3716] tracking-wider">
            DANKSAGUNG & IMPRESSUM
          </h2>
          <p class="text-xs sm:text-sm font-bold text-[#6e451f]" style="font-family: Georgia, serif;">
            ${slide.subtitle}
          </p>
        </div>

        <div class="space-y-2.5">
          <div class="text-xs sm:text-sm font-extrabold uppercase tracking-widest text-[#7c4316]">
            ✨ Mitwirkung, Ideen, Gestaltung & Erprobung ✨
          </div>
          <p class="text-xs sm:text-sm text-[#4a2a0e] max-w-2xl mx-auto leading-relaxed" style="font-family: Georgia, serif;">
            Ein riesiges Dankeschön an alle Mitwirkenden, die diese Welt mit Kreativität, Herzblut und unzähligen Ideen geprägt haben:
          </p>
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1 max-w-2xl mx-auto">
            ${namesPillsHtml}
          </div>
        </div>

        <div class="pt-3 border-t-2 border-[#8c6239]/40 space-y-2">
          <div class="text-[11px] sm:text-xs font-extrabold uppercase tracking-widest text-[#7c4316]">
            🛠️ Konzept, Entwicklung & Projektleitung (Impressum)
          </div>
          <div class="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-2xl border-2 border-[#7c4316] bg-gradient-to-b from-[#fef7e2] to-[#ead09c] shadow-md">
            <span class="text-lg">🎓</span>
            <span class="font-extrabold text-base sm:text-lg text-[#3b1f09] tracking-wide">${CREDITS_DEVELOPER}</span>
          </div>
          <p class="text-[11px] text-[#6e451f] pt-1" style="font-family: Georgia, serif;">
            Questakademie • Interaktives Lern-Rollenspiel für den Unterricht • Alle Rechte vorbehalten © ${CREDITS_DEVELOPER}
          </p>
        </div>
      </div>
    </div>
  `;
}

/**
 * Spielt die Vollbild-Papyrus-Abschlussszene inkl. Danksagung & Impressum ab.
 * @param {'questlord'|'paradoxon'|'credits'} mode
 * @param {{ onComplete?: Function }} options
 */
export async function playEndingChronicle(mode = 'questlord', { onComplete = null } = {}) {
  closeStoryTutorialOverlay();
  await Promise.all([preloadAllAssets(), preloadQuestlordAndStoryAssets()]);

  const slides = mode === 'paradoxon'
    ? EPILOGUE_PARADOX_SLIDES
    : mode === 'credits'
    ? STANDALONE_CREDITS_SLIDES
    : EPILOGUE_QUESTLORD_SLIDES;

  const isGrandFinale = mode === 'paradoxon';

  const root = document.createElement('div');
  root.id = 'v2-story-tutorial-overlay';
  root.className = 'fixed inset-0 z-[115] bg-[#1a1109] flex flex-col items-center justify-center select-none overflow-y-auto';
  document.body.appendChild(root);

  playTriumphantEpilogueMusic();

  let idx = 0;
  let slideTick = 0;
  let fullShown = false;

  const finishChronicle = () => {
    closeStoryTutorialOverlay();
    try { MusicEngine?.stopToHub?.(); } catch {}
    onComplete?.();
  };

  const renderSlide = () => {
    stopAllTutorialLoops();
    const s = slides[idx];
    slideTick = 0;
    const isCredits = s.kind === 'credits';

    const centerBodyHtml = isCredits
      ? buildPapyrusCreditsCardHtml(s, isGrandFinale)
      : `
        <div class="max-w-5xl w-full mx-auto my-2 flex-1 flex flex-col justify-center items-center">
          <div class="relative w-full flex items-center justify-center rounded-2xl overflow-hidden border-4 border-[#6e431c] shadow-[0_12px_34px_rgba(62,34,10,0.42)] bg-[#dac092] cursor-pointer"
               style="max-height: 52vh;">
            <canvas id="epilogueSlideCanvas" width="880" height="495"
                    class="w-auto h-auto max-w-full max-h-[51vh] object-contain block mx-auto"></canvas>
          </div>

          <div class="w-full mt-2.5 sm:mt-3.5 relative rounded-2xl p-3.5 sm:p-5 border-2 border-[#8c5e32]"
               style="background: linear-gradient(180deg, rgba(251,241,214,0.96) 0%, rgba(235,212,167,0.96) 100%);
                      box-shadow: inset 0 0 24px rgba(139,94,50,0.25), 0 6px 20px rgba(74,42,14,0.18);">
            <h2 class="font-extrabold text-sm sm:text-lg text-[#4a2508] tracking-wide mb-1 flex items-center gap-2">
              <span>✒️</span><span>${s.title}</span>
            </h2>
            <p id="epilogueTypeText" class="text-xs sm:text-base md:text-[17px] font-semibold text-[#2d1808] leading-relaxed min-h-[64px] sm:min-h-[76px]"
               style="font-family: Georgia, 'Times New Roman', serif;"></p>
          </div>
        </div>
      `;

    root.innerHTML = `
      <div class="w-full min-h-screen flex flex-col justify-between p-2.5 sm:p-5 md:p-6"
           style="background: radial-gradient(circle at 50% 45%, #f6e7c1 0%, #e6cda0 58%, #c59f67 100%);
                  box-shadow: inset 0 0 90px rgba(74, 42, 14, 0.65);">

        <div class="max-w-5xl w-full mx-auto flex flex-wrap items-center justify-between gap-2 pb-1.5 border-b-2 border-[#8c6239]/50">
          <div class="flex items-center gap-2">
            <span class="text-lg">📜</span>
            <span class="font-pixel text-[10px] sm:text-xs text-[#5c3716] tracking-wider">${s.chapter}</span>
          </div>
          <div class="flex items-center gap-3">
            ${slides.length > 1 ? `<span class="text-xs font-extrabold text-[#6e451f]">Seite ${idx + 1} / ${slides.length}</span>` : ''}
            <button id="btn-close-epilogue" type="button"
              class="px-3 py-1 rounded-lg bg-[#5c3716]/15 hover:bg-[#5c3716]/25 border border-[#7a4b22]/50 text-xs font-extrabold text-[#4a2a0e] transition">
              ${isCredits ? 'Schließen ✕' : 'Überspringen ⏭️'}
            </button>
          </div>
        </div>

        ${centerBodyHtml}

        <div class="max-w-5xl w-full mx-auto flex items-center justify-between gap-3 pt-1.5 border-t-2 border-[#8c6239]/50">
          <div class="flex items-center gap-2">
            ${slides.map((_, i) => `
              <span class="h-2.5 rounded-full transition-all ${
                i === idx ? 'w-8 bg-[#6e3b12]' : (i < idx ? 'w-2.5 bg-[#8c5e32]/70' : 'w-2.5 bg-[#8c5e32]/30')
              }"></span>
            `).join('')}
          </div>
          <button id="btn-epilogue-next" type="button"
            class="px-6 py-2.5 rounded-xl bg-gradient-to-b from-[#7c4316] to-[#542b0c] hover:brightness-110 border-2 border-[#c89656] text-[#fef3c7] font-extrabold text-xs sm:text-sm shadow-lg">
            ${idx === slides.length - 1 ? '🏰 Zurück in die Akademie ▶' : 'Umblättern ▶'}
          </button>
        </div>
      </div>
    `;

    document.getElementById('btn-close-epilogue').onclick = finishChronicle;

    const advance = () => {
      ensureIntroAudioContext();
      if (!isCredits && !fullShown) {
        if (typeTimer) clearInterval(typeTimer);
        typeTimer = null;
        const tEl = document.getElementById('epilogueTypeText');
        if (tEl) tEl.textContent = s.text;
        fullShown = true;
        SoundFX.step();
        return;
      }
      SoundFX.interact();
      idx++;
      if (idx >= slides.length) {
        finishChronicle();
      } else {
        renderSlide();
      }
    };

    document.getElementById('btn-epilogue-next').onclick = advance;

    if (!isCredits) {
      const textEl = document.getElementById('epilogueTypeText');
      const fullText = s.text;
      let charPos = 0;
      fullShown = false;
      typeTimer = setInterval(() => {
        charPos += 2;
        if (charPos >= fullText.length) {
          textEl.textContent = fullText;
          fullShown = true;
          clearInterval(typeTimer);
          typeTimer = null;
        } else {
          textEl.textContent = fullText.slice(0, charPos);
        }
      }, 20);

      const c = document.getElementById('epilogueSlideCanvas');
      if (c) c.onclick = advance;

      const anim = () => {
        const cv = document.getElementById('epilogueSlideCanvas');
        if (!cv) return;
        slideTick++;
        drawEpilogueCanvasScene(cv.getContext('2d'), s.scene, slideTick);
        tutAnimId = requestAnimationFrame(anim);
      };
      anim();
    } else {
      fullShown = true;
    }
  };

  renderSlide();
}