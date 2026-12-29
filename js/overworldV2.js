// js/overworldV2.js
// Zweistufige 16-Bit-SNES-Oberwelt mit echten Pixel-Art-Karten:
// 1. Große Oberwelt (ow_main.jpg): Questakademie im NORDEN + verzweigtes Wegenetz in alle 4 offenen Gebiete
// 2. 4 Gebiets-Karten (ow_world1..4.jpg): Echte Kurvenpfade entlang der gemalten Straßen & Brücken
// 3. Strenge Pfad-Bewegung: Auch beim Anklicken entfernter Knoten läuft Questen Schritt für Schritt über alle Zwischenknoten & Straßenkurven!
// 4. Komplett ohne störende Textschilder auf der Karte – stattdessen öffnet sich am Zielknoten ein kompaktes Level-/Welt-Fenster!

import { WORLDS, playerState, saveState, getWorldStarsCount, isSublevelUnlocked, getWorldGems } from './state.js';
import { WORLD_CONTENT, getWorldTrophies } from './catalog.js';
import { SACRED_BOOKS, getBossChestOddsForSublevel } from './itemsV2.js';
import { getMissionDefsForSublevel } from './missions.js';
import { preloadAllAssets, spriteImg, gearIconHtml, getWorldGemMeta } from './sprites.js';
import { drawPaperDollHero, drawHeroFootAura } from './paperDoll.js';
import { SoundFX } from './dungeon.js?v=351';
import { MusicEngine } from './music.js';
import { withLoadingScreen } from './loadingScreen.js';

const MAP_W = 416;
const MAP_H = 416;

/* ================= BILD-LOADER FÜR DIE 5 OBERWELT-KARTEN ================= */
const OverworldMapImages = {
  loaded: false,
  main: null,
  worlds: {}
};

function tryLoadMapImage(urls) {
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

async function preloadOverworldMaps() {
  if (OverworldMapImages.loaded) return;
  const [mainImg, w1, w2, w3, w4] = await Promise.all([
    tryLoadMapImage(['./assets/ow_main.jpg', './assets/ow_main.jpeg', './assets/ow_main.png']),
    tryLoadMapImage(['./assets/ow_world1.jpg', './assets/ow_world1.jpeg', './assets/ow_world1.png']),
    tryLoadMapImage(['./assets/ow_world2.jpg', './assets/ow_world2.jpeg', './assets/ow_world2.png']),
    tryLoadMapImage(['./assets/ow_world3.jpg', './assets/ow_world3.jpeg', './assets/ow_world3.png']),
    tryLoadMapImage(['./assets/ow_world4.jpg', './assets/ow_world4.jpeg', './assets/ow_world4.png'])
  ]);
  OverworldMapImages.main = mainImg;
  OverworldMapImages.worlds = { 1: w1, 2: w2, 3: w3, 4: w4 };
  OverworldMapImages.loaded = true;
}

/* ================= 1. GROSSE OBERWELT (QUESTAKADEMIE IM NORDEN + 4 GEBIETE) ================= */
// Exakt auf die gemalten Straßen, Brücken und Wahrzeichen von ow_main.jpg ausgemessen!
const MAIN_MAP_NODES = {
  academy:   { id: 'academy',   kind: 'academy',  x: 204, y: 84,  icon: '🏰', color: '#c084fc' },
  hub_cross: { id: 'hub_cross', kind: 'junction', x: 208, y: 206, icon: '•',  color: '#fde68a' },
  south_fork:{ id: 'south_fork',kind: 'junction', x: 208, y: 248, icon: '•',  color: '#fde68a' },
  world_1:   { id: 'world_1',   kind: 'world', worldId: 1, x: 96,  y: 194, icon: '🌲', color: '#10b981' },
  world_2:   { id: 'world_2',   kind: 'world', worldId: 2, x: 320, y: 194, icon: '🌋', color: '#f97316' },
  world_3:   { id: 'world_3',   kind: 'world', worldId: 3, x: 112, y: 314, icon: '🔮', color: '#38bdf8' },
  world_4:   { id: 'world_4',   kind: 'world', worldId: 4, x: 306, y: 310, icon: '⚙️', color: '#eab308' }
};

// Vorgegebene Pfade inkl. Zwischenpunkten exakt entlang der gemalten Serpentinen und Brücken von ow_main.jpg
const MAIN_MAP_EDGES = [
  {
    from: 'academy',
    to: 'hub_cross',
    waypoints: [[202, 108], [194, 128], [218, 148], [196, 174], [208, 192]]
  },
  {
    from: 'hub_cross',
    to: 'world_1',
    waypoints: [[172, 206], [142, 192], [116, 178]]
  },
  {
    from: 'hub_cross',
    to: 'world_2',
    waypoints: [[246, 206], [282, 202]]
  },
  {
    from: 'hub_cross',
    to: 'south_fork',
    waypoints: [[208, 228]]
  },
  {
    from: 'south_fork',
    to: 'world_3',
    waypoints: [[180, 254], [164, 270], [144, 292]]
  },
  {
    from: 'south_fork',
    to: 'world_4',
    waypoints: [[236, 254], [252, 270], [276, 292]]
  }
];

/* ================= 2. ROUTEN & STRASSENKURVEN DER 4 GEBIETSKARTEN (.1 -> .B) ================= */
// Knoten UND Zwischen-Wegpunkte liegen exakt auf den gemalten Wegen, Treppen und Brücken von ow_world1..4.jpg!
const WORLD_ROUTES = {
  // Welt 1 (ow_world1.jpg): Unten-links -> untere Brücke -> Rechtskurve -> mittlere Brücke -> Nordwest-Bogen -> obere Brücke -> Tempelruine oben rechts
  1: {
    nodes: [
      { x: 56,  y: 348 }, // 1.1 Wald-Eingang unten links
      { x: 256, y: 332 }, // 1.2 Nach der unteren Holzbrücke
      { x: 354, y: 242 }, // 1.3 Östliche Lichtungs-Kurve
      { x: 102, y: 118 }, // 1.4 Nordwestlicher Waldbogen
      { x: 298, y: 106 }  // 1.B Smaragd-Tempelruine oben rechts
    ],
    segments: [
      [[102, 342], [146, 308], [202, 314], [230, 332]],
      [[306, 326], [344, 296], [358, 268]],
      [[312, 222], [236, 220], [186, 192], [156, 188], [92, 174], [74, 146]],
      [[148, 96], [196, 102], [218, 122], [256, 134], [284, 122]]
    ]
  },

  // Welt 2 (ow_world2.jpg): Unten-rechts -> Wüstenbogen -> untere Steinbrücke -> West-Treppe -> Mittelbrücke -> Nordost-Schleife -> Große Brücke -> Obsidian-Festung oben links
  2: {
    nodes: [
      { x: 352, y: 372 }, // 2.1 Wüstenpfad unten rechts
      { x: 150, y: 294 }, // 2.2 Vor der unteren Lava-Steinbrücke
      { x: 74,  y: 204 }, // 2.3 Westliches Klippen-Plateau
      { x: 348, y: 136 }, // 2.4 Nordöstlicher Vulkan-Bogen
      { x: 98,  y: 96 }   // 2.B Obsidian-Festung oben links
    ],
    segments: [
      [[314, 346], [288, 306], [244, 290], [196, 312]],
      [[112, 274], [72, 256], [42, 232]],
      [[92, 176], [148, 214], [188, 196], [228, 166], [300, 158], [358, 136]],
      [[350, 92], [316, 66], [280, 70], [252, 92], [194, 92], [128, 106], [98, 108]]
    ]
  },

  // Welt 3 (ow_world3.jpg): Torbogen unten-links -> Südost-Kurve -> untere Brücke -> Ost-Schlucht -> Sternenkrater-Mitte -> Treppe zum Observatorium oben links
  3: {
    nodes: [
      { x: 54,  y: 368 }, // 3.1 Runentor unten links
      { x: 356, y: 344 }, // 3.2 Südöstliche Kristallkehre
      { x: 320, y: 212 }, // 3.3 Östlicher Lichtpfad
      { x: 236, y: 126 }, // 3.4 Hochplateau über dem Sternenkrater
      { x: 88,  y: 112 }  // 3.B Astral-Observatorium oben links
    ],
    segments: [
      [[118, 354], [182, 332], [238, 348], [304, 372], [358, 364]],
      [[342, 312], [312, 296], [282, 276], [326, 242]],
      [[314, 176], [332, 146], [296, 126], [262, 124]],
      [[204, 146], [174, 166], [136, 188], [108, 176], [128, 146], [104, 122]]
    ]
  },

  // Welt 4 (ow_world4.jpg): Unten-Mitte -> Westkehre -> untere Brücke -> Ost-Windmühlen -> Schrägbrücke -> Nordwest-Kranschleife -> Obere Brücke -> Goldene Uhrenturm-Kathedrale
  4: {
    nodes: [
      { x: 204, y: 382 }, // 4.1 Südstraße am Uhrwerk-Tor
      { x: 74,  y: 314 }, // 4.2 Untere Westkehre
      { x: 310, y: 252 }, // 4.3 Östlicher Windmühlen-Bogen
      { x: 116, y: 108 }, // 4.4 Nordwestliche Zahnrad-Schleife
      { x: 324, y: 108 }  // 4.B Goldene Uhrenturm-Kathedrale oben rechts
    ],
    segments: [
      [[198, 352], [146, 350], [92, 346]],
      [[94, 280], [164, 280], [224, 278], [288, 280]],
      [[276, 232], [218, 214], [182, 190], [104, 188], [62, 162], [66, 118]],
      [[156, 88], [186, 112], [190, 134], [238, 122], [296, 122]]
    ]
  }
};

const BIOME_PALETTES = {
  // Welt 1: Waldweg + Smaragd-Plattformen
  1: { road: '#eab676', roadBorder: '#4a3219', baseDark: '#14291e', baseRim: '#2d5a40', core: '#10b981', coreGlow: '#6ee7b7' },
  // Welt 2: Lavastein + Rubin-Glut-Plattformen
  2: { road: '#fdba74', roadBorder: '#5c1d0c', baseDark: '#261210', baseRim: '#69271c', core: '#f97316', coreGlow: '#fed7aa' },
  // Welt 3: Mondstein + Saphir-Kristall-Plattformen
  3: { road: '#a5f3fc', roadBorder: '#1e1b4b', baseDark: '#131633', baseRim: '#3730a3', core: '#38bdf8', coreGlow: '#bae6fd' },
  // Welt 4: Pflaster + Dunkelbronze/Topas-Plattformen (starker Kontrast auf dem hellen Boden!)
  4: { road: '#fde047', roadBorder: '#52300c', baseDark: '#261a0d', baseRim: '#6b4417', core: '#eab308', coreGlow: '#fef08a' }
};

let owCallbacks = {
  onBackToAcademy: null,
  onLaunchSublevel: null,
  onOpenGallery: null,
  setSceneBackground: null,
  updateUI: null,
  onOpenInventory: null
};

let OW = {
  active: false,
  mode: 'main', // 'main' | 'world'
  worldId: 1,
  currentNodeId: 'academy',
  tick: 0,
  heroX: 204,
  heroY: 84,
  facing: 'right',
  popupOpen: false,

  // Mehrstufige Pfad-Wanderung (läuft exakt über alle Zwischenpunkte & Zwischenknoten!)
  walkPoints: null,     // Array aus [{ x, y, nodeId? }]
  walkSegIdx: 0,
  walkSegT: 0,
  walkFinalNodeId: null,
  openPopupOnArrival: false,

  pathRevealQueue: [],
  activeReveal: null
};

let owLoopStarted = false;
let owControlsBound = false;

function buildOverworldMountIfNeeded() {
  const sec = document.getElementById('screen-overworld-map');
  if (!sec || document.getElementById('overworldCanvas')) return;
  sec.classList.add('w-full', 'mx-auto');

  sec.innerHTML = `
    <div class="w-full mx-auto flex flex-col items-center">
      <!-- Schlanke Karten-Kopfleiste mit prominenter Medaillen-Zeile in den Leveln -->
      <div class="w-full max-w-[540px] retro-box px-3 py-2 mb-1.5 space-y-2">
        <div class="flex items-center justify-between gap-2">
          <button id="btn-ow-back" type="button" class="text-xs bg-slate-800 hover:bg-slate-700 px-2.5 py-1 rounded-lg border border-slate-600 font-extrabold text-white shrink-0">
            🏰 Akademie
          </button>
          <div id="ow-header-title" class="font-pixel text-[10px] sm:text-xs text-amber-300 text-center truncate flex-1">
            QUESTLAND • OBERWELT
          </div>
          <button id="btn-ow-open-inv-top" type="button" class="text-xs bg-indigo-600 hover:bg-indigo-500 px-2.5 py-1 rounded-lg border border-indigo-400/70 font-extrabold text-white shadow shrink-0">
            🎒 Inventar
          </button>
        </div>

        <div id="ow-world-action-row" class="hidden pt-1.5 border-t border-slate-800/90 flex items-center justify-between gap-2">
          <button id="btn-ow-medals" type="button" class="flex-1 py-1.5 px-3 rounded-xl border-2 border-amber-400/80 bg-gradient-to-r from-amber-500/25 via-yellow-500/20 to-purple-900/40 hover:from-amber-500/35 hover:to-purple-800/50 text-amber-200 font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(251,191,36,0.22)] transition">
            🏅 Medaillen Level 1
          </button>
          <button id="btn-ow-open-inv" type="button" class="py-1.5 px-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 border border-indigo-400/70 font-extrabold text-xs sm:text-sm text-white shadow shrink-0">
            🎒 Inventar
          </button>
        </div>
      </div>

      <!-- 416x416 SNES-Oberwelt-Canvas + aufklappendes Orts-/Level-Fenster! -->
      <div class="relative w-full max-w-[540px] aspect-square retro-box p-1 sm:p-1.5 bg-[#0e131f] overflow-hidden select-none">
        <canvas id="overworldCanvas" width="416" height="416" class="w-full h-full rounded cursor-pointer"></canvas>

        <!-- Edles Popup-Fenster, das sich beim Erreichen / Antippen eines Orts öffnet -->
        <div id="ow-popup-modal" class="hidden absolute inset-x-3 bottom-3 z-20 rounded-2xl border-2 border-[#a16e38] p-3.5 shadow-[0_12px_36px_rgba(0,0,0,0.75)]"
             style="background: linear-gradient(180deg, rgba(24,28,44,0.97) 0%, rgba(13,16,28,0.98) 100%);">
          <div id="ow-popup-content"></div>
        </div>
      </div>

      <!-- Dezente Steuerungs-Fußzeile -->
      <div class="w-full max-w-[540px] mt-2 retro-box px-3 py-2 bg-[#151926] flex items-center justify-between gap-2">
        <div id="ow-footer-hint" class="text-xs text-slate-300 font-semibold truncate">
          Klicke einen Ort an oder laufe mit Pfeiltasten / WASD über die Pfade!
        </div>
        <button id="btn-ow-inspect" type="button" class="px-3.5 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs shrink-0 shadow">
          📜 Ort öffnen
        </button>
      </div>
    </div>
  `;

  document.getElementById('btn-ow-open-inv').onclick = () => {
    window.dispatchEvent(new CustomEvent('qa:open-inventory'));
  };
  document.getElementById('btn-ow-back').onclick = () => {
    if (OW.walkPoints || OW.activeReveal) return;
    closeNodePopup();
    if (OW.mode === 'world') {
      openMainOverworldMap(`world_${OW.worldId}`);
    } else {
      owCallbacks.onBackToAcademy?.();
    }
  };
  document.getElementById('btn-ow-medals').onclick = () => {
    if (OW.mode === 'world') owCallbacks.onOpenGallery?.(OW.worldId);
  };
  document.getElementById('btn-ow-inspect').onclick = () => {
    if (OW.walkPoints || OW.activeReveal) return;
    openNodePopupForCurrent();
  };
  const openInv = () => window.dispatchEvent(new CustomEvent('qa:open-inventory'));
  document.getElementById('btn-ow-open-inv').onclick = openInv;
  document.getElementById('btn-ow-open-inv-top').onclick = openInv;
}

/* ================= START & WECHSEL DER KARTEN ================= */
export async function startOverworldScreen({ mode = 'main', worldId = 1, focusSubId = null, callbacks = {} } = {}) {
  owCallbacks = { ...owCallbacks, ...callbacks };
  buildOverworldMountIfNeeded();
  await withLoadingScreen(
    () => Promise.all([preloadAllAssets(), preloadOverworldMaps()]),
    {
      title: mode === 'world' ? `REISE NACH WELT ${worldId} …` : 'QUESTLAND-OBERWELT LÄDT …',
      subtitle: 'Karten, Straßen & Pfade werden entrollt …',
      icon: '🗺️',
      delayMs: 140
    }
  );

  OW.active = true;
  OW.walkPoints = null;
  OW.pathRevealQueue = [];
  OW.activeReveal = null;
  closeNodePopup();

  if (mode === 'world') {
    openWorldRouteMap(worldId, focusSubId);
  } else {
    openMainOverworldMap(worldId && mode !== 'main' ? `world_${worldId}` : 'academy');
  }

  if (!owControlsBound) {
    owControlsBound = true;
    bindOverworldControls();
  }
  if (!owLoopStarted) {
    owLoopStarted = true;
    requestAnimationFrame(owLoop);
  }
}

export function stopOverworldScreen() {
  OW.active = false;
  OW.walkPoints = null;
  OW.activeReveal = null;
  closeNodePopup();
}

export function openMainOverworldMap(startNodeId = 'academy') {
  OW.mode = 'main';
  OW.walkPoints = null;
  OW.activeReveal = null;
  OW.pathRevealQueue = [];
  closeNodePopup();

  const startNode = MAIN_MAP_NODES[startNodeId] || MAIN_MAP_NODES.academy;
  OW.currentNodeId = startNode.id;
  OW.heroX = startNode.x;
  OW.heroY = startNode.y;

  MusicEngine.stopToHub();
  owCallbacks.setSceneBackground?.('start');
  refreshHeaderAndFooter();
}

export function openWorldRouteMap(worldId, focusSubId = null) {
  OW.mode = 'world';
  OW.worldId = Number(worldId) || 1;
  playerState.activeWorldId = OW.worldId;
  saveState();
  closeNodePopup();
  owCallbacks.updateUI?.();
  owCallbacks.setSceneBackground?.(OW.worldId);

  const world = WORLDS.find(w => w.id === OW.worldId) || WORLDS[0];
  const route = WORLD_ROUTES[OW.worldId] || WORLD_ROUTES[1];

  if (!playerState.overworldAnimPaths) playerState.overworldAnimPaths = {};
  OW.pathRevealQueue = [];
  OW.activeReveal = null;

  for (let i = 1; i < world.sublevels.length; i++) {
    const sub = world.sublevels[i];
    const prevSub = world.sublevels[i - 1];
    const access = isSublevelUnlocked(OW.worldId, sub);
    const pathKey = `${prevSub.id}->${sub.id}`;

    const subStars = playerState.worldsData[OW.worldId]?.stars?.[sub.id] || 0;
    if (subStars > 0 && !playerState.overworldAnimPaths[pathKey]) {
      playerState.overworldAnimPaths[pathKey] = true;
    }

    if (access.unlocked && !playerState.overworldAnimPaths[pathKey]) {
      const curvePts = buildPolylineBetweenWorldNodes(OW.worldId, i - 1, i);
      OW.pathRevealQueue.push({
        pathKey,
        curvePts,
        progress: 0,
        targetSubId: sub.id
      });
    }
  }
  saveState();

  const startSubId = focusSubId || world.sublevels[0].id;
  const startIdx = Math.max(0, world.sublevels.findIndex(s => s.id === startSubId));
  OW.currentNodeId = world.sublevels[startIdx].id;
  OW.heroX = route.nodes[startIdx].x;
  OW.heroY = route.nodes[startIdx].y;
  OW.walkPoints = null;

  refreshHeaderAndFooter();
}

/* ================= GRAPH- & PFAD-ROUTER (QUESTEN LÄUFT IMMER ÜBER ALLE ZWISCHENWEGE!) ================= */
function getWorldRouteNodes(worldId) {
  const world = WORLDS.find(w => w.id === worldId) || WORLDS[0];
  const route = WORLD_ROUTES[worldId] || WORLD_ROUTES[1];
  const wData = playerState.worldsData[worldId];

  return world.sublevels.map((sub, idx) => {
    const access = isSublevelUnlocked(worldId, sub);
    const prevSub = idx > 0 ? world.sublevels[idx - 1] : null;
    const pathKey = prevSub ? `${prevSub.id}->${sub.id}` : null;
    const waitingForReveal = pathKey && (
      OW.activeReveal?.pathKey === pathKey ||
      OW.pathRevealQueue.some(q => q.pathKey === pathKey)
    );
    return {
      id: sub.id,
      index: idx,
      sub,
      x: route.nodes[idx].x,
      y: route.nodes[idx].y,
      stars: wData.stars[sub.id] || 0,
      unlocked: access.unlocked && !waitingForReveal,
      rawAccess: access
    };
  });
}

// Liefert die exakte Punkt-Kette (inkl. Straßenkurven!) zwischen zwei Nachbarknoten auf einer Gebietskarte
function buildPolylineBetweenWorldNodes(worldId, idxA, idxB) {
  const route = WORLD_ROUTES[worldId] || WORLD_ROUTES[1];
  const forward = idxB > idxA;
  const segIdx = Math.min(idxA, idxB);
  const startPt = route.nodes[idxA];
  const endPt = route.nodes[idxB];
  const rawWps = route.segments[segIdx] || [];
  const wps = forward ? rawWps : [...rawWps].reverse();

  return [
    { x: startPt.x, y: startPt.y },
    ...wps.map(([wx, wy]) => ({ x: wx, y: wy })),
    { x: endPt.x, y: endPt.y }
  ];
}

// Liefert die exakte Punkt-Kette zwischen zwei Nachbarknoten auf der großen Oberwelt
function buildPolylineBetweenMainNodes(idA, idB) {
  const nodeA = MAIN_MAP_NODES[idA];
  const nodeB = MAIN_MAP_NODES[idB];
  const edge = MAIN_MAP_EDGES.find(e => (e.from === idA && e.to === idB) || (e.from === idB && e.to === idA));
  if (!edge) return [{ x: nodeA.x, y: nodeA.y }, { x: nodeB.x, y: nodeB.y }];

  const forward = edge.from === idA;
  const wps = forward ? (edge.waypoints || []) : [...(edge.waypoints || [])].reverse();
  return [
    { x: nodeA.x, y: nodeA.y },
    ...wps.map(([wx, wy]) => ({ x: wx, y: wy })),
    { x: nodeB.x, y: nodeB.y, nodeId: idB }
  ];
}

// Kürzester Knotenpfad (BFS) auf der Hauptkarte, damit ein Klick z. B. von Akademie auf Welt 3 über alle Kreuzungen läuft!
function findMainMapNodeChain(startId, goalId) {
  if (startId === goalId) return [startId];
  const queue = [[startId]];
  const visited = new Set([startId]);

  while (queue.length > 0) {
    const path = queue.shift();
    const last = path[path.length - 1];
    const neighbors = [];
    MAIN_MAP_EDGES.forEach(e => {
      if (e.from === last) neighbors.push(e.to);
      else if (e.to === last) neighbors.push(e.from);
    });

    for (const nb of neighbors) {
      if (visited.has(nb)) continue;
      const nextPath = [...path, nb];
      if (nb === goalId) return nextPath;
      visited.add(nb);
      queue.push(nextPath);
    }
  }
  return null;
}

/**
 * Startet eine flüssige Pfad-Wanderung über ALLE dazwischenliegenden Knoten & Straßenkurven bis targetNodeId!
 */
function walkAlongPathsToNode(targetNodeId, autoPopupAtEnd = true) {
  if (OW.walkPoints || OW.activeReveal) return;

  if (targetNodeId === OW.currentNodeId) {
    openNodePopupForCurrent();
    return;
  }

  closeNodePopup();

  if (OW.mode === 'main') {
    const chain = findMainMapNodeChain(OW.currentNodeId, targetNodeId);
    if (!chain || chain.length < 2) return;

    const fullPts = [{ x: OW.heroX, y: OW.heroY, nodeId: chain[0] }];
    for (let i = 0; i < chain.length - 1; i++) {
      const seg = buildPolylineBetweenMainNodes(chain[i], chain[i + 1]);
      for (let k = 1; k < seg.length; k++) {
        fullPts.push({ ...seg[k], nodeId: k === seg.length - 1 ? chain[i + 1] : null });
      }
    }

    SoundFX.step();
    OW.walkPoints = fullPts;
    OW.walkSegIdx = 0;
    OW.walkSegT = 0;
    OW.walkFinalNodeId = targetNodeId;
    OW.openPopupOnArrival = autoPopupAtEnd && MAIN_MAP_NODES[targetNodeId]?.kind !== 'junction';
    return;
  }

  // Gebiets-Karte: Kette aller Zwischenlevel von curIdx bis targetIdx prüfen (alle Zwischenlevel müssen freigeschaltet sein!)
  const nodes = getWorldRouteNodes(OW.worldId);
  const curIdx = nodes.findIndex(n => n.id === OW.currentNodeId);
  const targetIdx = nodes.findIndex(n => n.id === targetNodeId);
  if (curIdx === -1 || targetIdx === -1) return;

  const dir = targetIdx > curIdx ? 1 : -1;
  // Prüfen, ob jeder Knoten auf dem Weg freigeschaltet ist (falls nicht, läuft er bis zum letzten offenen Knoten!)
  let reachableIdx = curIdx;
  for (let i = curIdx + dir; dir > 0 ? i <= targetIdx : i >= targetIdx; i += dir) {
    if (!nodes[i].unlocked) {
      SoundFX.wrong();
      break;
    }
    reachableIdx = i;
  }
  if (reachableIdx === curIdx) return;

  const fullPts = [{ x: OW.heroX, y: OW.heroY, nodeId: nodes[curIdx].id }];
  for (let i = curIdx; i !== reachableIdx; i += dir) {
    const nextI = i + dir;
    const seg = buildPolylineBetweenWorldNodes(OW.worldId, i, nextI);
    for (let k = 1; k < seg.length; k++) {
      fullPts.push({ ...seg[k], nodeId: k === seg.length - 1 ? nodes[nextI].id : null });
    }
  }

  SoundFX.step();
  OW.walkPoints = fullPts;
  OW.walkSegIdx = 0;
  OW.walkSegT = 0;
  OW.walkFinalNodeId = nodes[reachableIdx].id;
  OW.openPopupOnArrival = autoPopupAtEnd;
}

// Pfeiltasten / WASD: Bewegt Questen streng immer nur zum DIREKTEN Nachbarknoten in der gedrückten Richtung!
function stepToAdjacentNodeByDirection(dir) {
  if (OW.walkPoints || OW.activeReveal) return;
  if (OW.popupOpen) closeNodePopup();

  const dirVec = dir === 'up' ? [0, -1] : dir === 'down' ? [0, 1] : dir === 'left' ? [-1, 0] : [1, 0];

  if (OW.mode === 'main') {
    const cur = MAIN_MAP_NODES[OW.currentNodeId];
    if (!cur) return;
    const neighbors = [];
    MAIN_MAP_EDGES.forEach(e => {
      if (e.from === cur.id) neighbors.push({ node: MAIN_MAP_NODES[e.to], firstWp: e.waypoints?.[0] });
      else if (e.to === cur.id) neighbors.push({ node: MAIN_MAP_NODES[e.from], firstWp: e.waypoints?.[e.waypoints.length - 1] });
    });

    let best = null, bestScore = 0.15;
    neighbors.forEach(({ node }) => {
      const dx = node.x - cur.x;
      const dy = node.y - cur.y;
      const len = Math.max(1, Math.hypot(dx, dy));
      const dot = (dx / len) * dirVec[0] + (dy / len) * dirVec[1];
      if (dot > bestScore) { bestScore = dot; best = node; }
    });

    if (best) {
      walkAlongPathsToNode(best.id, best.kind !== 'junction');
    }
    return;
  }

  const nodes = getWorldRouteNodes(OW.worldId);
  const curIdx = nodes.findIndex(n => n.id === OW.currentNodeId);
  if (curIdx === -1) return;

  const candidates = [];
  if (curIdx > 0) candidates.push(nodes[curIdx - 1]);
  if (curIdx < nodes.length - 1 && nodes[curIdx + 1].unlocked) candidates.push(nodes[curIdx + 1]);

  let best = null, bestDot = 0.12;
  candidates.forEach(cand => {
    const dx = cand.x - nodes[curIdx].x;
    const dy = cand.y - nodes[curIdx].y;
    const len = Math.max(1, Math.hypot(dx, dy));
    const dot = (dx / len) * dirVec[0] + (dy / len) * dirVec[1];
    if (dot > bestDot) { bestDot = dot; best = cand; }
  });

  if (best) walkAlongPathsToNode(best.id, true);
}

/* ================= POPUP-FENSTER FÜR LEVEL & WELTEN (STATT KARTEN-BESCHRIFTUNGEN!) ================= */
function closeNodePopup() {
  OW.popupOpen = false;
  document.getElementById('ow-popup-modal')?.classList.add('hidden');
}

function openNodePopupForCurrent() {
  const modal = document.getElementById('ow-popup-modal');
  const content = document.getElementById('ow-popup-content');
  if (!modal || !content) return;

  if (OW.mode === 'main') {
    const node = MAIN_MAP_NODES[OW.currentNodeId];
    if (!node || node.kind === 'junction') {
      closeNodePopup();
      return;
    }

    OW.popupOpen = true;
    modal.classList.remove('hidden');

    if (node.kind === 'academy') {
      content.innerHTML = `
        <div class="space-y-2.5">
          <div class="flex items-center justify-between border-b border-slate-700/80 pb-1.5">
            <span class="font-extrabold text-sm text-amber-300">🏰 Die Questakademie (Norden)</span>
            <button id="btn-ow-pop-close" type="button" class="text-xs text-slate-400 hover:text-white font-bold px-1.5">✕</button>
          </div>
          <p class="text-xs text-slate-300 leading-relaxed">
            Kehre zurück auf den Marktplatz, in den Shop, ins Ankleidezimmer, zur täglichen Truhe oder in die Große Bibliothek!
          </p>
          <div class="flex justify-end gap-2 pt-1">
            <button id="btn-ow-pop-cancel" type="button" class="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs">Auf Karte bleiben</button>
            <button id="btn-ow-pop-go" type="button" class="px-4 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs shadow">🏰 Akademie betreten</button>
          </div>
        </div>
      `;
    } else if (node.kind === 'world') {
      const world = WORLDS.find(w => w.id === node.worldId);
      const stars = getWorldStarsCount(node.worldId);
      const hasBook = Boolean(playerState.sacredBooks?.[node.worldId]);
      const gemMeta = getWorldGemMeta(node.worldId);
      const bookMeta = SACRED_BOOKS[node.worldId];

      const wData = playerState.worldsData?.[node.worldId] || {};
      const trophies = getWorldTrophies(node.worldId);
      const ownedSet = new Set(wData.medals || []);
      if (wData.pet) ownedSet.add(`t${node.worldId}_pet`);
      const medalCount = trophies.filter(t => ownedSet.has(t.id)).length;
      const allMedals = medalCount >= trophies.length;

      content.innerHTML = `
        <div class="space-y-2.5">
          <div class="flex items-center justify-between gap-2 border-b border-slate-700/80 pb-1.5">
            <div class="flex items-center gap-2">
              <span class="text-lg">${node.icon}</span>
              <span class="font-extrabold text-sm text-white">${world.title}</span>
            </div>
            <button id="btn-ow-pop-close" type="button" class="text-xs text-slate-400 hover:text-white font-bold px-1.5">✕</button>
          </div>

          <div class="flex flex-wrap items-center gap-2 text-xs">
            <span class="px-2.5 py-0.5 rounded-full bg-slate-900 border border-amber-400/40 text-amber-300 font-extrabold">⭐ ${stars} / 25 Sterne</span>
            <span class="px-2.5 py-0.5 rounded-full bg-slate-900 border ${
              allMedals ? 'border-amber-400 text-amber-200 bg-amber-500/15' : 'border-purple-400/50 text-purple-200'
            } font-extrabold">
              ${allMedals ? '🏆' : '🏅'} ${medalCount} / 10 Auszeichnungen
            </span>
            <span class="px-2.5 py-0.5 rounded-full bg-slate-900 border ${gemMeta.borderClass} ${gemMeta.textClass} font-extrabold">
              ${spriteImg(gemMeta.key, gemMeta.emoji, 'w-3.5 h-3.5 inline-block')} ${getWorldGems(node.worldId)}
            </span>
          </div>

          <div class="text-xs text-slate-300">${world.theme}</div>
          <div class="text-[11px] font-bold ${hasBook ? 'text-emerald-400' : 'text-amber-300'}">
            ${hasBook ? `✓ ${bookMeta.icon} ${bookMeta.name} bereits geborgen!` : `📖 Am Ende wartet: ${bookMeta.icon} ${bookMeta.name}`}
          </div>

          <div class="flex justify-end gap-2 pt-1">
            <button id="btn-ow-pop-cancel" type="button" class="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs">Weiterreisen</button>
            <button id="btn-ow-pop-go" type="button" class="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs shadow-lg">🗺️ Gebiet erkunden</button>
          </div>
        </div>
      `;
    }

    document.getElementById('btn-ow-pop-close').onclick = closeNodePopup;
    document.getElementById('btn-ow-pop-cancel').onclick = closeNodePopup;
    document.getElementById('btn-ow-pop-go').onclick = () => {
      closeNodePopup();
      activateCurrentNode();
    };
    return;
  }

  // GEBIETS-KARTE (Level-Fenster für .1 bis .B)
  const nodes = getWorldRouteNodes(OW.worldId);
  const cur = nodes.find(n => n.id === OW.currentNodeId) || nodes[0];
  const sub = cur.sub;
  const missions = getMissionDefsForSublevel(sub.id);
  const totalQ = WORLD_CONTENT[OW.worldId]?.questions?.length || 100;
  const stepNum = sub.isBoss ? 5 : Math.min(5, cur.index + 1);
  const poolCap = Math.min(totalQ, Math.round((totalQ / 5) * stepNum));
  const starStr = '⭐'.repeat(cur.stars) + '☆'.repeat(5 - cur.stars);

  // Boss-Truhen-Inhalte + dynamische Live-Wahrscheinlichkeiten für dieses Unterlevel berechnen
  const lootOdds = getBossChestOddsForSublevel(OW.worldId, sub.isBoss ? 4 : cur.index, playerState.ownedGear);
  const ownedLootCount = lootOdds.filter(x => x.isOwned).length;
  const rarityMeta = {
    rare:      { label: 'Selten',   text: 'text-sky-300',    border: 'border-sky-500/35',    bg: 'bg-sky-950/35' },
    epic:      { label: 'Episch',   text: 'text-purple-300', border: 'border-purple-500/40', bg: 'bg-purple-950/35' },
    legendary: { label: 'Legendär', text: 'text-amber-300',  border: 'border-amber-400/50',  bg: 'bg-amber-950/35' }
  };

  const bossLootListHtml = lootOdds.map(({ item, isOwned, chancePct }) => {
    const rm = rarityMeta[item.rarity] || rarityMeta.rare;
    const slotTag = item.slot === 'weapon' ? '⚔️ Waffe' : '💍 Schmuck';
    const equippedNow = playerState.equippedGear?.[item.slot] === item.id;

    return `
      <div class="px-2 py-1.5 rounded-xl border flex items-center justify-between gap-2 ${
        isOwned ? 'bg-emerald-950/40 border-emerald-500/45' : `${rm.bg} ${rm.border}`
      }">
        <div class="flex items-center gap-2 min-w-0">
          <div class="w-7 h-7 rounded-lg bg-slate-950/90 border border-white/10 flex items-center justify-center shrink-0">
            ${gearIconHtml(item, isOwned ? 'w-5 h-5' : 'w-5 h-5 brightness-0 invert opacity-30')}
          </div>
          <div class="min-w-0 leading-tight">
            <div class="text-[11px] font-extrabold truncate ${isOwned ? 'text-white' : 'text-slate-200'}">
              ${isOwned ? item.name : `??? (${slotTag})`}
            </div>
            <div class="text-[9px] font-bold flex items-center gap-1.5">
              <span class="${rm.text}">${rm.label}</span>
              <span class="text-slate-500">•</span>
              <span class="text-slate-400">${slotTag}</span>
            </div>
          </div>
        </div>

        <div class="flex items-center gap-1.5 shrink-0">
          ${
            isOwned
              ? `<span class="px-1.5 py-0.5 rounded bg-emerald-500/20 border border-emerald-400/50 text-emerald-300 text-[9px] font-extrabold">
                   ${equippedNow ? '✓ Aktiv' : '✓ Besitz'}
                 </span>`
              : `<span class="px-1.5 py-0.5 rounded bg-slate-900/90 border border-slate-700 text-slate-400 text-[9px] font-bold">
                   Offen
                 </span>`
          }
          <span class="min-w-[38px] text-right font-mono font-extrabold text-[11px] ${isOwned ? 'text-slate-400' : rm.text}">
            ${chancePct}%
          </span>
        </div>
      </div>
    `;
  }).join('');

  OW.popupOpen = true;
  modal.classList.remove('hidden');

  content.innerHTML = `
    <div class="space-y-2.5 max-h-[370px] overflow-y-auto pr-0.5">
      <div class="flex items-start justify-between gap-2 border-b border-slate-700/80 pb-1.5">
        <div>
          <div class="font-extrabold text-sm ${sub.isBoss ? 'text-rose-300' : 'text-amber-200'}">${sub.name}</div>
          <div class="text-xs tracking-wider mt-0.5">${starStr}</div>
        </div>
        <button id="btn-ow-pop-close" type="button" class="text-xs text-slate-400 hover:text-white font-bold px-1.5">✕</button>
      </div>

      <div class="text-[11px] text-sky-200/90">
        📚 Fragenpool: ${poolCap}/${totalQ}${sub.isBoss && !playerState.sacredBooks?.[OW.worldId] ? ` • ${SACRED_BOOKS[OW.worldId].icon} <b>Heiliges Buch garantiert!</b>` : ''}
      </div>

      <div class="flex flex-wrap gap-1">
        ${missions.map(m => `<span title="${m.preview}" class="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-900 border border-amber-400/30 text-amber-200">🎯 ${m.short}</span>`).join('')}
      </div>

      <!-- NEU: Boss-Beutetruhe mit allen möglichen Waffen/Schmuckstücken, Besitz-Status & Live-Chancen -->
      <div class="bg-slate-950/80 border border-amber-500/30 rounded-xl p-2 space-y-1.5">
        <div class="flex items-center justify-between text-[10px] font-extrabold uppercase tracking-wider">
          <span class="text-amber-300">🎁 Boss-Beutetruhe (Inhalt & Chancen)</span>
          <span class="${ownedLootCount >= lootOdds.length ? 'text-emerald-300' : 'text-slate-400'}">${ownedLootCount}/${lootOdds.length} im Besitz</span>
        </div>
        <div class="space-y-1 max-h-32 overflow-y-auto pr-0.5">
          ${bossLootListHtml}
        </div>
      </div>

      ${cur.rawAccess.reason ? `<div class="text-[11px] text-rose-300 font-bold">${cur.rawAccess.reason}</div>` : ''}

      <div class="flex justify-end gap-2 pt-1">
        <button id="btn-ow-pop-cancel" type="button" class="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs">Schließen</button>
        <button id="btn-ow-pop-go" type="button" ${cur.rawAccess.unlocked ? '' : 'disabled'} class="px-4 py-2 rounded-xl font-extrabold text-xs shadow-lg transition ${
          cur.rawAccess.unlocked
            ? (sub.isBoss ? 'bg-rose-600 hover:bg-rose-500 text-white' : 'bg-emerald-600 hover:bg-emerald-500 text-white')
            : 'bg-slate-800 text-slate-500 cursor-not-allowed'
        }">
          ${cur.rawAccess.unlocked ? (sub.isBoss ? '🏰 Boss-Festung betreten' : '⚔️ Level starten') : '🔒 Gesperrt'}
        </button>
      </div>
    </div>
  `;

  document.getElementById('btn-ow-pop-close').onclick = closeNodePopup;
  document.getElementById('btn-ow-pop-cancel').onclick = closeNodePopup;
  document.getElementById('btn-ow-pop-go').onclick = () => {
    if (!cur.rawAccess.unlocked) return;
    closeNodePopup();
    activateCurrentNode();
  };
}

function activateCurrentNode() {
  if (OW.walkPoints || OW.activeReveal) return;

  if (OW.mode === 'main') {
    const node = MAIN_MAP_NODES[OW.currentNodeId];
    if (!node) return;
    if (node.kind === 'academy') {
      SoundFX.door();
      owCallbacks.onBackToAcademy?.();
    } else if (node.kind === 'world') {
      SoundFX.interact();
      openWorldRouteMap(node.worldId);
    }
    return;
  }

  const nodes = getWorldRouteNodes(OW.worldId);
  const cur = nodes.find(n => n.id === OW.currentNodeId);
  if (cur && cur.rawAccess.unlocked) {
    SoundFX.door();
    owCallbacks.onLaunchSublevel?.(OW.worldId, cur.sub);
  }
}

function refreshHeaderAndFooter() {
  const backBtn   = document.getElementById('btn-ow-back');
  const titleEl   = document.getElementById('ow-header-title');
  const topInvBtn = document.getElementById('btn-ow-open-inv-top');
  const actionRow = document.getElementById('ow-world-action-row');
  const medBtn    = document.getElementById('btn-ow-medals');
  const hintEl    = document.getElementById('ow-footer-hint');
  const inspBtn   = document.getElementById('btn-ow-inspect');

  if (OW.mode === 'main') {
    if (backBtn) backBtn.textContent = '🏰 Akademie';
    if (titleEl) titleEl.textContent = 'QUESTLAND • OBERWELT';
    topInvBtn?.classList.remove('hidden');
    actionRow?.classList.add('hidden');

    const node = MAIN_MAP_NODES[OW.currentNodeId];
    if (node?.kind === 'world') {
      const w = WORLDS.find(x => x.id === node.worldId);
      if (hintEl) hintEl.textContent = `${node.icon} ${w?.title || ''} (⭐ ${getWorldStarsCount(node.worldId)}/25)`;
      if (inspBtn) inspBtn.textContent = '🗺️ Gebiet öffnen';
    } else if (node?.kind === 'academy') {
      if (hintEl) hintEl.textContent = '🏰 Tore der Questakademie im Norden';
      if (inspBtn) inspBtn.textContent = '🏰 Betreten';
    } else {
      if (hintEl) hintEl.textContent = 'Wegkreuzung – wähle ein Gebiet auf der Karte!';
      if (inspBtn) inspBtn.textContent = '📜 Info';
    }
    return;
  }

  const world = WORLDS.find(w => w.id === OW.worldId) || WORLDS[0];
  if (backBtn) backBtn.textContent = '← Oberwelt';
  if (titleEl) titleEl.textContent = `${world.title.toUpperCase()} (${getWorldStarsCount(OW.worldId)}/25 ⭐)`;

  // Im Level-Modus wandert Inventar nach unten rechts neben den großen goldenen Medaillen-Button!
  topInvBtn?.classList.add('hidden');
  actionRow?.classList.remove('hidden');

  if (medBtn) {
    const wData = playerState.worldsData?.[OW.worldId] || {};
    const trophies = getWorldTrophies(OW.worldId);
    const ownedSet = new Set(wData.medals || []);
    if (wData.pet) ownedSet.add(`t${OW.worldId}_pet`);
    const earnedCount = trophies.filter(t => ownedSet.has(t.id)).length;
    const allDone = earnedCount >= trophies.length;

    medBtn.innerHTML = allDone
      ? `<span>🏆</span><span>Auszeichnungen Level ${OW.worldId} (${earnedCount}/10 ★)</span>`
      : `<span>🏅</span><span>Medaillen Level ${OW.worldId} (${earnedCount}/10)</span>`;
  }

  const nodes = getWorldRouteNodes(OW.worldId);
  const cur = nodes.find(n => n.id === OW.currentNodeId) || nodes[0];
  if (hintEl) hintEl.textContent = `📍 ${cur.sub.name} (${'⭐'.repeat(cur.stars)}${'☆'.repeat(5 - cur.stars)})`;
  if (inspBtn) inspBtn.textContent = '📜 Level-Fenster';
}

/* ================= ANIMATIONS-LOOP (SNES-WEGAUFBAU & KURVEN-WANDERUNG) ================= */
function owLoop() {
  if (OW.active) {
    OW.tick++;

    // 1. Animierter SNES-Wegaufbau entlang der echten Straßenkurven!
    if (!OW.activeReveal && OW.pathRevealQueue.length > 0 && !OW.walkPoints) {
      OW.activeReveal = OW.pathRevealQueue.shift();
      SoundFX.secret();
    }
    if (OW.activeReveal) {
      OW.activeReveal.progress += 0.022;
      if (OW.tick % 7 === 0) SoundFX.step();

      if (OW.activeReveal.progress >= 1) {
        const done = OW.activeReveal;
        playerState.overworldAnimPaths[done.pathKey] = true;
        saveState();
        OW.activeReveal = null;
        SoundFX.pickup();
        refreshHeaderAndFooter();
      }
    }

    // 2. Questen läuft mit gleichmäßiger Pixel-Geschwindigkeit entlang aller Wegpunkte & Zwischenknoten
    if (OW.walkPoints && OW.walkPoints.length >= 2) {
      let remPx = 3.2; // Angenehm flüssiges Marschtempo über kurvige Pfade
      while (remPx > 0 && OW.walkPoints) {
        const a = OW.walkPoints[OW.walkSegIdx];
        const b = OW.walkPoints[OW.walkSegIdx + 1];
        const segLen = Math.max(1, Math.hypot(b.x - a.x, b.y - a.y));
        const availPx = (1 - OW.walkSegT) * segLen;

        if (Math.abs(b.x - a.x) > 0.5) {
          OW.facing = b.x < a.x ? 'left' : 'right';
        }

        if (remPx < availPx) {
          OW.walkSegT += remPx / segLen;
          OW.heroX = a.x + (b.x - a.x) * OW.walkSegT;
          OW.heroY = a.y + (b.y - a.y) * OW.walkSegT;
          remPx = 0;
        } else {
          remPx -= availPx;
          OW.heroX = b.x;
          OW.heroY = b.y;
          if (b.nodeId) {
            OW.currentNodeId = b.nodeId;
            SoundFX.step();
          }
          OW.walkSegIdx++;
          OW.walkSegT = 0;

          if (OW.walkSegIdx >= OW.walkPoints.length - 1) {
            OW.currentNodeId = OW.walkFinalNodeId;
            const shouldPopup = OW.openPopupOnArrival;
            OW.walkPoints = null;
            refreshHeaderAndFooter();
            if (shouldPopup) {
              SoundFX.interact();
              openNodePopupForCurrent();
            }
            break;
          }
        }
      }
    }

    renderOverworldCanvas();
  }
  requestAnimationFrame(owLoop);
}

/* ================= 16-BIT-KARTEN-RENDERING (OHNE TEXT-SCHILDER!) ================= */
function drawPolylineDots(ctx, pts, progress = 1, roadCol = '#fde68a', borderCol = '#78350f', unlocked = true) {
  if (!pts || pts.length < 2) return;

  // Gesamtlänge der Kurve berechnen und alle ~15px einen dezenten SNES-Wegpunkt setzen
  const segLens = [];
  let totalLen = 0;
  for (let i = 0; i < pts.length - 1; i++) {
    const l = Math.hypot(pts[i + 1].x - pts[i].x, pts[i + 1].y - pts[i].y);
    segLens.push(l);
    totalLen += l;
  }
  if (totalLen < 8) return;

  const steps = Math.max(4, Math.floor(totalLen / 16));
  const sampleAt = (distTarget) => {
    let acc = 0;
    for (let i = 0; i < segLens.length; i++) {
      if (acc + segLens[i] >= distTarget || i === segLens.length - 1) {
        const t = Math.min(1, Math.max(0, (distTarget - acc) / Math.max(1, segLens[i])));
        return {
          x: pts[i].x + (pts[i + 1].x - pts[i].x) * t,
          y: pts[i].y + (pts[i + 1].y - pts[i].y) * t
        };
      }
      acc += segLens[i];
    }
    return pts[pts.length - 1];
  };

  for (let s = 1; s < steps; s++) {
    const frac = s / steps;
    if (frac > progress) break;
    const p = sampleAt(frac * totalLen);

    ctx.fillStyle = unlocked ? borderCol : 'rgba(15, 23, 42, 0.55)';
    ctx.beginPath();
    ctx.arc(p.x, p.y, unlocked ? 4.2 : 3.0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = unlocked ? roadCol : 'rgba(148, 163, 184, 0.35)';
    ctx.beginPath();
    ctx.arc(p.x, p.y, unlocked ? 2.6 : 1.6, 0, Math.PI * 2);
    ctx.fill();
  }

  if (progress > 0 && progress < 1) {
    const tip = sampleAt(progress * totalLen);
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(tip.x, tip.y, 6.5, 0, Math.PI * 2);
    ctx.fill();
  }
}

// Zeichnet einen plastischen 16-Bit-Steinsockel mit Biom-Edelsteinkern & klarem Fortschritts-Status
function drawSnesMapPad(ctx, x, y, {
  isCurrent = false,
  isUnlocked = true,
  isCleared = false,
  isPerfect = false,
  isBoss = false,
  isAcademy = false,
  palette = BIOME_PALETTES[1],
  tick = 0
} = {}) {
  const rx = (isBoss || isAcademy) ? 15.5 : 12.5;
  const ry = (isBoss || isAcademy) ? 10.5 : 8.5;
  const pulse = isCurrent ? 1 + Math.sin(tick * 0.12) * 0.09 : 1;

  // Farben je nach Typ & Status bestimmen
  let sockelSide = palette.baseDark || '#1e293b';
  let sockelTop  = palette.baseRim  || '#334155';
  let rimStroke  = palette.core     || '#34d399';
  let gemMain    = palette.core     || '#10b981';
  let gemLight   = palette.coreGlow || '#a7f3d0';

  if (!isUnlocked) {
    sockelSide = '#151c28';
    sockelTop  = '#283244';
    rimStroke  = '#475569';
    gemMain    = '#1e293b';
    gemLight   = '#334155';
  } else if (isAcademy) {
    sockelSide = '#1e1038';
    sockelTop  = '#4c1d95';
    rimStroke  = '#fbbf24';
    gemMain    = '#a855f7';
    gemLight   = '#f3e8ff';
  } else if (isBoss) {
    sockelSide = '#280914';
    sockelTop  = '#5c1127';
    rimStroke  = isCleared ? '#fbbf24' : '#fb7185';
    gemMain    = isCleared ? '#10b981' : '#e11d48';
    gemLight   = isCleared ? '#a7f3d0' : '#fecdd3';
  } else if (isCleared) {
    // Gemeisterte Level bekommen eine edle goldene Einfassung um ihren Biom-Kristall!
    rimStroke  = '#fbbf24';
  }

  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));
  ctx.scale(pulse, pulse);

  // 1. Weicher Bodenschatten für klaren Kontrast auf jedem Untergrund
  ctx.fillStyle = 'rgba(0, 0, 0, 0.58)';
  ctx.beginPath();
  ctx.ellipse(0, 4.5, rx + 2.5, ry + 2, 0, 0, Math.PI * 2);
  ctx.fill();

  // Optionaler Ehren-Schimmer bei 5/5 Sternen oder aktivem Standort
  if (isCurrent || isPerfect) {
    ctx.strokeStyle = isCurrent ? 'rgba(255, 255, 255, 0.85)' : 'rgba(251, 191, 36, 0.65)';
    ctx.lineWidth = isCurrent ? 2 : 1.5;
    ctx.beginPath();
    ctx.ellipse(0, 1, rx + 4, ry + 3, 0, 0, Math.PI * 2);
    ctx.stroke();
  }

  // 2. Plastische 3D-Steinkante (untere Sockelstufe)
  ctx.fillStyle = sockelSide;
  ctx.beginPath();
  ctx.ellipse(0, 2.5, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#090d16';
  ctx.lineWidth = 1.4;
  ctx.stroke();

  // 3. Obere Steinplatte
  ctx.fillStyle = sockelTop;
  ctx.beginPath();
  ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.lineWidth = isCurrent ? 2.4 : 1.8;
  ctx.strokeStyle = isCurrent ? '#ffffff' : rimStroke;
  ctx.stroke();

  // 4. Eingelassener Biom-Edelsteinkern in der Mitte
  ctx.fillStyle = gemMain;
  ctx.beginPath();
  ctx.ellipse(0, -0.5, rx * 0.54, ry * 0.54, 0, 0, Math.PI * 2);
  ctx.fill();

  // Kleiner Glanzpunkt auf dem Edelstein (nur wenn freigeschaltet)
  if (isUnlocked) {
    ctx.fillStyle = gemLight;
    ctx.beginPath();
    ctx.ellipse(-rx * 0.14, -ry * 0.18, rx * 0.24, ry * 0.22, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

function renderOverworldCanvas() {
  const canvas = document.getElementById('overworldCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  if (OW.mode === 'main') {
    // 1. GROSSE QUESTLAND-OBERWELTKARTE (ow_main.jpg)
    if (OverworldMapImages.main) {
      ctx.imageSmoothingEnabled = true;
      ctx.drawImage(OverworldMapImages.main, 0, 0, MAP_W, MAP_H);
    } else {
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(0, 0, MAP_W, MAP_H);
    }

    ctx.imageSmoothingEnabled = false;

    // Dezente Wegpunkte entlang der Serpentinen und Abzweigungen
    MAIN_MAP_EDGES.forEach(e => {
      const pts = buildPolylineBetweenMainNodes(e.from, e.to);
      drawPolylineDots(ctx, pts, 1, '#f3d59b', '#4a3219', true);
    });

    // Orts-Plattformen in ihren echten Biom-Farben (Akademie violett-gold, Welten 1–4 in ihren Elementfarben!)
    Object.values(MAIN_MAP_NODES).forEach(node => {
      const isCur = OW.currentNodeId === node.id;
      if (node.kind === 'junction') {
        ctx.fillStyle = '#261a0d';
        ctx.beginPath();
        ctx.arc(node.x, node.y + 1, 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = isCur ? '#ffffff' : '#f3d59b';
        ctx.beginPath();
        ctx.arc(node.x, node.y, 4.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#52300c';
        ctx.lineWidth = 1.5;
        ctx.stroke();
        return;
      }

      const wPal = node.worldId ? BIOME_PALETTES[node.worldId] : BIOME_PALETTES[1];
      const bookDone = node.worldId ? Boolean(playerState.sacredBooks?.[node.worldId]) : false;
      const allStars = node.worldId ? getWorldStarsCount(node.worldId) >= 25 : false;

      drawSnesMapPad(ctx, node.x, node.y, {
        isCurrent: isCur,
        isUnlocked: true,
        isCleared: bookDone,
        isPerfect: allStars,
        isAcademy: node.kind === 'academy',
        palette: wPal,
        tick: OW.tick
      });
    });
  } else {
    // 2. GEBIETS-ROUTENKARTE (ow_world1..4.jpg)
    const pal = BIOME_PALETTES[OW.worldId] || BIOME_PALETTES[1];
    const mapImg = OverworldMapImages.worlds[OW.worldId];

    if (mapImg) {
      ctx.imageSmoothingEnabled = true;
      ctx.drawImage(mapImg, 0, 0, MAP_W, MAP_H);
    } else {
      ctx.fillStyle = '#143824';
      ctx.fillRect(0, 0, MAP_W, MAP_H);
    }

    ctx.imageSmoothingEnabled = false;
    const nodes = getWorldRouteNodes(OW.worldId);

    for (let i = 0; i < nodes.length - 1; i++) {
      const a = nodes[i];
      const b = nodes[i + 1];
      const pathKey = `${a.id}->${b.id}`;
      const pts = buildPolylineBetweenWorldNodes(OW.worldId, i, i + 1);

      if (OW.activeReveal && OW.activeReveal.pathKey === pathKey) {
        drawPolylineDots(ctx, pts, 1, pal.road, pal.roadBorder, false);
        drawPolylineDots(ctx, pts, OW.activeReveal.progress, pal.road, pal.roadBorder, true);
      } else {
        drawPolylineDots(ctx, pts, 1, pal.road, pal.roadBorder, b.unlocked);
      }
    }

    // Die 5 Levelplattformen passend zum jeweiligen Biom eingefärbt!
    nodes.forEach(n => {
      drawSnesMapPad(ctx, n.x, n.y, {
        isCurrent: OW.currentNodeId === n.id,
        isUnlocked: n.unlocked,
        isCleared: n.stars >= 3,
        isPerfect: n.stars >= 5,
        isBoss: n.sub.isBoss,
        palette: pal,
        tick: OW.tick
      });
    });
  }

  // 3. SCHÜLER QUESTEN (LIVE-PAPER-DOLL) AUF DEM PFAD / KNOTEN
  const hx = Math.round(OW.heroX);
  const hy = Math.round(OW.heroY - 4);
  const isWalking = Boolean(OW.walkPoints);

  drawHeroFootAura(ctx, hx, hy + 6, playerState.equippedAura, OW.tick, 12, 4.5);
  ctx.fillStyle = 'rgba(0,0,0,0.45)';
  ctx.beginPath();
  ctx.ellipse(hx, hy + 6, 9, 3.5, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.save();
  ctx.translate(hx, hy);
  if (OW.facing === 'left') ctx.scale(-1, 1);
  drawPaperDollHero(ctx, {
    outfitId: playerState.equippedOutfit || 'mage',
    pose: isWalking ? 'run' : 'idle',
    animPos: OW.tick * (isWalking ? 0.24 : 0.12),
    dx: -22,
    dy: -38,
    w: 44,
    h: 44,
    equippedGear: playerState.equippedGear,
    tick: OW.tick
  });
  ctx.restore();
}

/* ================= TASTATUR- & TOUCH-/KLICK-STEUERUNG ================= */
function bindOverworldControls() {
  window.addEventListener('keydown', (e) => {
    if (!OW.active || document.getElementById('v2-inventory-overlay')) return;
    const extModal = document.getElementById('modal-overlay');
    if (extModal && !extModal.classList.contains('hidden')) return;

    if (e.code === 'ArrowUp' || e.code === 'KeyW')    { e.preventDefault(); stepToAdjacentNodeByDirection('up'); }
    if (e.code === 'ArrowDown' || e.code === 'KeyS')  { e.preventDefault(); stepToAdjacentNodeByDirection('down'); }
    if (e.code === 'ArrowLeft' || e.code === 'KeyA')  { e.preventDefault(); stepToAdjacentNodeByDirection('left'); }
    if (e.code === 'ArrowRight' || e.code === 'KeyD') { e.preventDefault(); stepToAdjacentNodeByDirection('right'); }

    if ((e.code === 'Enter' || e.code === 'Space' || e.code === 'KeyE') && !e.repeat) {
      e.preventDefault();
      if (OW.popupOpen) {
        document.getElementById('btn-ow-pop-go')?.click();
      } else {
        openNodePopupForCurrent();
      }
    }
    if (e.code === 'Escape' && !e.repeat) {
      e.preventDefault();
      if (OW.popupOpen) closeNodePopup();
      else document.getElementById('btn-ow-back')?.click();
    }
  });

  const c = document.getElementById('overworldCanvas');
  if (!c) return;

  c.addEventListener('click', (e) => {
    if (!OW.active || OW.walkPoints || OW.activeReveal) return;
    const rect = c.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const mx = ((e.clientX - rect.left) / rect.width) * MAP_W;
    const my = ((e.clientY - rect.top) / rect.height) * MAP_H;

    if (OW.mode === 'main') {
      const hit = Object.values(MAIN_MAP_NODES).find(n => Math.hypot(mx - n.x, my - n.y) < 30);
      if (hit) {
        walkAlongPathsToNode(hit.id, hit.kind !== 'junction');
      } else if (OW.popupOpen) {
        closeNodePopup();
      }
    } else {
      const nodes = getWorldRouteNodes(OW.worldId);
      const hit = nodes.find(n => Math.hypot(mx - n.x, my - n.y) < 30);
      if (hit) {
        if (!hit.unlocked) {
          SoundFX.wrong();
          return;
        }
        walkAlongPathsToNode(hit.id, true);
      } else if (OW.popupOpen) {
        closeNodePopup();
      }
    }
  });
}