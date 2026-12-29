// js/dungeon.js
import { WORLD_CONTENT, POTION_CATALOG } from './catalog.js';
import {
  playerState,
  saveState,
  addPotion,
  consumePotion,
  canCarryMorePotion,
  getPotionCount,
  getPotionLimit,
  awardRubies,
  getWorldGems,
  addWorldGems,
  spendWorldGems,
  awardDiamonds,
  getDiamonds,
  unlockGear,
  collectSacredBook
} from './state.js';
import { getActiveHeroStats, getOwnedPetsList } from './state.js';
import { drawPaperDollHero, drawHeroFootAura, drawProceduralLuminaPet } from './paperDoll.js';
import { preloadAllAssets, CutSprites, spriteImg, getWorldGemMeta } from './sprites.js';
import { playChestOpeningAnimation, preloadChestGifs } from './chestAnim.js';
import { MusicEngine } from './music.js';
import { evaluateSublevelMissions } from './missions.js';
import { SACRED_BOOKS, rollBossChestLoot } from './itemsV2.js';
import { gearIconHtml } from './sprites.js';
import { withLoadingScreen } from './loadingScreen.js';

/* ================= 1. RETRO WEB-AUDIO SOUND-ENGINE ================= */
export const SoundFX = (() => {
  let ctx = null;
  let enabled = true;
  function init() {
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) ctx = new AudioCtx();
    }
    if (ctx && ctx.state === 'suspended') ctx.resume();
  }
  function tone(freq, duration, type = 'square', vol = 0.07, delay = 0) {
    if (!enabled) return;
    init();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime + delay);
    gain.gain.setValueAtTime(vol, ctx.currentTime + delay);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + delay + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(ctx.currentTime + delay);
    osc.stop(ctx.currentTime + delay + duration);
  }
  return {
    toggle() { enabled = !enabled; if (enabled) this.pickup(); return enabled; },
    step() { tone(150 + Math.random() * 35, 0.04, 'triangle', 0.035); },
    door() { tone(260, 0.07, 'triangle', 0.07, 0); tone(390, 0.09, 'triangle', 0.07, 0.06); },
    swing() { tone(340, 0.06, 'sawtooth', 0.06, 0); tone(210, 0.08, 'sawtooth', 0.05, 0.04); },
    shoot() { tone(620, 0.05, 'triangle', 0.06, 0); tone(420, 0.08, 'sine', 0.05, 0.04); },
    clank() { tone(190, 0.07, 'square', 0.08, 0); tone(145, 0.11, 'sawtooth', 0.07, 0.05); },
    enemyHit() { tone(130, 0.14, 'sawtooth', 0.11, 0); tone(95, 0.2, 'square', 0.09, 0.08); },
    interact() { tone(523, 0.07, 'square', 0.06, 0); tone(659, 0.09, 'square', 0.06, 0.07); },
    pickup() { tone(587, 0.08, 'square', 0.07, 0); tone(880, 0.14, 'square', 0.07, 0.08); },
    ruby() {
      tone(988, 0.07, 'sine', 0.08, 0);
      tone(1319, 0.18, 'sine', 0.09, 0.065);
      tone(1976, 0.12, 'triangle', 0.04, 0.07);
    },
    secret() { [392, 466, 587, 784, 932, 1175].forEach((f, i) => tone(f, 0.09, 'triangle', 0.09, i * 0.07)); },
    chest() {
      // Klassisches "ba - ba - ba - baaaaaa!" (4er-Chromatik mit strahlendem Schlussakkord)
      const lead = [
        { f: 440.00, t: 0.00, d: 0.11 }, // ba  (A4)
        { f: 466.16, t: 0.12, d: 0.11 }, // ba  (A#4)
        { f: 493.88, t: 0.24, d: 0.11 }, // ba  (B4)
        { f: 523.25, t: 0.37, d: 0.78 }  // baaaaaa! (C5 lang gehalten)
      ];
      lead.forEach(n => {
        tone(n.f, n.d, 'square', 0.085, n.t);
        tone(n.f * 0.5, n.d, 'triangle', 0.06, n.t); // Warmer Bass darunter
      });
      // Glänzender Dur-Akkord (E5 + G5 + C6) auf dem langen "baaaaaa!"
      tone(659.25, 0.74, 'triangle', 0.06, 0.37);
      tone(783.99, 0.74, 'triangle', 0.05, 0.37);
      tone(1046.50, 0.70, 'sine', 0.045, 0.40);
    },
    correct() { tone(523, 0.08, 'square', 0.08, 0); tone(659, 0.08, 'square', 0.08, 0.08); tone(784, 0.16, 'square', 0.09, 0.16); },
    wrong() { tone(240, 0.15, 'sawtooth', 0.09, 0); tone(175, 0.25, 'sawtooth', 0.09, 0.14); },
    hint() { tone(660, 0.08, 'sine', 0.09, 0); tone(990, 0.14, 'sine', 0.09, 0.08); },
    victory() { [523, 659, 784, 1046, 784, 1046].forEach((f, i) => tone(f, i === 5 ? 0.3 : 0.12, 'square', 0.09, i * 0.11)); }
  };
})();

/* ================= 2. WAFFEN, GEGNER & MARKTSTAND-TYPEN ================= */
const OVERWORLD_WEAPONS_BY_WORLD = {
  1: [
    { id: 'boomerang', sprite: 'w1_boomerang', name: 'Wald-Sturmbumerang',   short: 'Bumerang' },
    { id: 'hammer',    sprite: 'w1_hammer',    name: 'Holzfäller-Streitaxt', short: 'Streitaxt' },
    { id: 'icesword',  sprite: 'w1_icesword',  name: 'Gletscher-Frostklinge',short: 'Frostklinge' },
    { id: 'flamebow',  sprite: 'w1_flamebow',  name: 'Eiben-Jagdbogen',      short: 'Jagdbogen' }
  ],
  2: [
    { id: 'boomerang', sprite: 'w2_boomerang', name: 'Sonnenglut-Peitsche',  short: 'Glutpeitsche' },
    { id: 'hammer',    sprite: 'w2_hammer',    name: 'Magma-Morgenstern',    short: 'Morgenstern' },
    { id: 'icesword',  sprite: 'w2_icesword',  name: 'Oasen-Krummsäbel',     short: 'Krummsäbel' },
    { id: 'flamebow',  sprite: 'w2_flamebow',  name: 'Rubin-Feuerstab',      short: 'Feuerstab' }
  ],
  3: [
    { id: 'boomerang', sprite: 'w3_boomerang', name: 'Gravitations-Schleuder', short: 'Schleuder' },
    { id: 'hammer',    sprite: 'w3_hammer',    name: 'Meteoriten-Hammer',      short: 'Meteorhammer' },
    { id: 'icesword',  sprite: 'w3_icesword',  name: 'Astral-Runenklinge',     short: 'Runenklinge' },
    { id: 'flamebow',  sprite: 'w3_flamebow',  name: 'Saphir-Sternenstab',     short: 'Sternenstab' }
  ],
  4: [
    { id: 'boomerang', sprite: 'w4_boomerang', name: 'Uhrwerk-Armbrust',       short: 'Armbrust' },
    { id: 'hammer',    sprite: 'w4_hammer',    name: 'Mechanik-Hellebarde',    short: 'Hellebarde' },
    { id: 'icesword',  sprite: 'w4_icesword',  name: 'Präzisions-Stoßdegen',   short: 'Stoßdegen' },
    { id: 'flamebow',  sprite: 'w4_flamebow',  name: 'Bernstein-Impulsstab',   short: 'Impulsstab' }
  ]
};

function getOverworldWeapons(worldId = 1) {
  return OVERWORLD_WEAPONS_BY_WORLD[worldId] || OVERWORLD_WEAPONS_BY_WORLD[1];
}

const WORLD_BOSS_CHAMPION = {
  1: 'colossus',
  2: 'satyr',
  3: 'crab',
  4: 'queen'
};

const WORLD_BIOME_META = {
  1: {
    startTitle: 'Dorflichtung (Start)', areaTitle: 'Waldgebiet', guardTitle: 'Altar des Hüter-Phantoms',
    dgStart: 'Dungeon-Eingangshalle', dgArea: 'Kerker-Gewölbe', dgSecret: 'Geheime Schatzkammer!',
    quizTitle: '🌿 Überwucherten Dornenpfad freiräumen',
    quizOk: 'Dornenranken beseitigt – der Waldweg ist frei!',
    quizFail: 'An den Dornenranken gestochen (-1 Herz)!'
  },
  2: {
    startTitle: 'Oasen-Lager (Start)', areaTitle: 'Sonnenwüste', guardTitle: 'Sonnenaltar des Phantoms',
    dgStart: 'Tor der Magma-Schmiede', dgArea: 'Magma-Gewölbe', dgSecret: 'Geheime Glutkammer!',
    quizTitle: '🔥 Glühende Feuerbarriere abkühlen',
    quizOk: 'Hitze abgeleitet – der Wüstenpfad ist frei!',
    quizFail: 'An der Hitzebarriere verbrannt (-1 Herz)!'
  },
  3: {
    startTitle: 'Krater-Basis (Start)', areaTitle: 'Kristallfeld', guardTitle: 'Gravitations-Altar des Phantoms',
    dgStart: 'Astral-Eingangshalle', dgArea: 'Astral-Zitadelle', dgSecret: 'Geheime Sternenkammer!',
    quizTitle: '🔮 Gravitations-Kraftfeld umpolen',
    quizOk: 'Kraftfeld neutralisiert – der Pfad ist frei!',
    quizFail: 'Vom Kraftfeld zurückgestoßen (-1 Herz)!'
  },
  4: {
    startTitle: 'Akademie-Hof (Start)', areaTitle: 'Mechanik-Garten', guardTitle: 'Uhrwerk-Altar des Phantoms',
    dgStart: 'Halle der Zahnräder', dgArea: 'Uhrwerk-Gewölbe', dgSecret: 'Geheime Meisterkammer!',
    quizTitle: '⚙️ Zahnrad-Sperre per Hebel entriegeln',
    quizOk: 'Mechanismus gelöst – der Weg ist frei!',
    quizFail: 'Am Zahnrad-Riegel geklemmt (-1 Herz)!'
  }
};

const MARKET_STALL_TYPES = {
  green:  { id: 'green',  sprite: 'npc_alchemist',  name: 'Alchemistin Lyra',        desc: 'Heil-, Mana- & Schutztränke (+25 % Expeditions-Preis)' },
  orange: { id: 'orange', sprite: 'npc_chronos',    name: 'Zeitgelehrter Chronos',   desc: 'Sanduhren, Schriftrollen & warme Rast (8 ♦️)' },
  blue:   { id: 'blue',   sprite: 'npc_blacksmith', name: 'Meisterschmied Gorin',    desc: 'Permanente Welt-Ausrüstung (je 200 ♦️ Direktkauf)' }
};

const ENEMY_DEFS = {
  bomberplant: { id: 'bomberplant', kind: 'mob', sprite: 'mob_bomberplant', name: 'Bombenpflanze', isEndGuard: false, stationary: true, boxSize: 40 },
  pinkslime:   { id: 'pinkslime',   kind: 'mob', sprite: 'mob_pinkslime',   name: 'Thermo-Schleim', isEndGuard: false, stationary: false, boxSize: 38 },
  pinkbat:     { id: 'pinkbat',     kind: 'mob', sprite: 'mob_pinkbat',     name: 'Flatter-Fledermaus', isEndGuard: false, stationary: false, boxSize: 40 },
  spider:      { id: 'spider',      kind: 'mob', sprite: 'mob_spider',      name: 'Schatten-Spinne', isEndGuard: false, stationary: false, boxSize: 40 },
  spinner:     { id: 'spinner',     kind: 'mob', sprite: 'mob_spinner',     name: 'Klingen-Kreisel', isEndGuard: false, stationary: false, boxSize: 40 },
  phantom:          { id: 'phantom',          kind: 'mob', sprite: 'mob_phantom',          name: 'Hüter-Phantom',     isEndGuard: true, stationary: false, boxSize: 48 },
  subboss_golem:    { id: 'subboss_golem',    kind: 'mob', sprite: 'mob_subboss_golem',    name: 'Runen-Golem',       isEndGuard: true, stationary: false, boxSize: 48 },
  subboss_gargoyle: { id: 'subboss_gargoyle', kind: 'mob', sprite: 'mob_subboss_gargoyle', name: 'Schwingen-Wächter', isEndGuard: true, stationary: false, boxSize: 48 },
  subboss_archon:   { id: 'subboss_archon',   kind: 'mob', sprite: 'mob_subboss_archon',   name: 'Kronen-Archon',     isEndGuard: true, stationary: false, boxSize: 48 },

  crab:     { id: 'crab',     kind: 'champion', sprite: 'enemy_crab',     name: 'Panzer-Riesenkrabbe', isEndGuard: true, stationary: false, boxSize: 90 },
  colossus: { id: 'colossus', kind: 'champion', sprite: 'enemy_colossus', name: 'Roter Thermik-Koloss', isEndGuard: true, stationary: false, boxSize: 102 },
  satyr:    { id: 'satyr',    kind: 'champion', sprite: 'enemy_satyr',    name: 'Hellebarden-Satyr',   isEndGuard: true, stationary: false, boxSize: 108 },
  queen:    { id: 'queen',    kind: 'champion', sprite: 'enemy_queen',    name: 'Skorpion-Königin',    isEndGuard: true, stationary: false, boxSize: 114 }
};

const WORLD_ENEMY_NAMES = {
  2: {
    bomberplant: 'Feuerkelch',
    pinkslime:   'Magma-Schleim',
    pinkbat:     'Glut-Schwinge',
    spider:      'Asche-Krabbler',
    spinner:     'Flammen-Wirbel',
    phantom:     'Glut-Phantom',
    subboss_golem:    'Magma-Golem',
    subboss_gargoyle: 'Glut-Gargoyle',
    subboss_archon:   'Flammen-Archon'
  },
  3: {
    bomberplant: 'Gravitations-Knolle',
    pinkslime:   'Äther-Schleim',
    pinkbat:     'Sternen-Gleiter',
    spider:      'Krater-Spinne',
    spinner:     'Pulsar-Kreisel',
    phantom:     'Astral-Phantom',
    subboss_golem:    'Astral-Golem',
    subboss_gargoyle: 'Sternen-Gargoyle',
    subboss_archon:   'Kosmos-Archon'
  },
  4: {
    bomberplant: 'Federwerk-Falle',
    pinkslime:   'Quecksilber-Tropfen',
    pinkbat:     'Kupfer-Drohne',
    spider:      'Zahnrad-Läufer',
    spinner:     'Schwungrad-Kreisel',
    phantom:     'Uhrwerk-Phantom',
    subboss_golem:    'Uhrwerk-Golem',
    subboss_gargoyle: 'Messing-Gargoyle',
    subboss_archon:   'Zahnrad-Archon'
  }
};

function getEnemyDisplayName(type, worldId = GS?.worldId || 1) {
  return CutSprites.worldMobNames?.[worldId]?.[type]
    || WORLD_ENEMY_NAMES[worldId]?.[type]
    || ENEMY_DEFS[type]?.name
    || 'Wächter';
}

function getEnemyIconCanvas(type, worldId = GS?.worldId || 1) {
  const def = ENEMY_DEFS[type];
  if (!def) return null;
  if (def.kind === 'mob') {
    return CutSprites.worldMobIcon?.[worldId]?.[type] || CutSprites[def.sprite];
  }
  return CutSprites[def.sprite];
}

const TILE_SIZE = 32;
const ROOM_TILES = 13;
const INVULN_DURATION = 60;

const DIRS = [
  { key: 'N', dx: 0, dy: -1, opp: 'S' },
  { key: 'S', dx: 0, dy: 1, opp: 'N' },
  { key: 'E', dx: 1, dy: 0, opp: 'W' },
  { key: 'W', dx: -1, dy: 0, opp: 'E' }
];

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function edgeKey(a, b) { return a < b ? `${a}-${b}` : `${b}-${a}`; }

/* ================= 3. DREI ZUFÄLLIGE HAUS-INNENRÄUME (BIBLIOTHEK, DRACHEN-DOJO, TEESTUBE) ================= */
function buildHouseInteriorRoom() {
  const N = ROOM_TILES; // 13x13 Raster (416x416 px)
  const tiles = Array.from({ length: N }, () => Array(N).fill('W'));

  const variant = Math.floor(Math.random() * 3);
  const variantTitles = [
    'Gelehrten-Bibliothek',
    'Physik- & Alchemie-Labor',
    'Abenteurer-Kaminhütte'
  ];

  // Freie Bodenfläche in allen 3 Räumen freigeben:
  // Oben stehen Regale/Tische bis Reihe y=3, links/rechts schmale Tische bei x=1..2 und x=10..11,
  // unten die Wand ab y=11 (bei Labor house_2 ab y=10).
  const maxFloorY = variant === 1 ? 9 : 10;
  for (let y = 4; y <= maxFloorY; y++) {
    for (let x = 3; x <= 9; x++) {
      tiles[y][x] = 'F';
    }
  }

  // Ausgangs-Korridor unten in der Mitte auf der Fußmatte!
  tiles[maxFloorY][6] = 'E';
  tiles[10][6] = 'E';
  tiles[11][6] = 'E';

  // Im Physik-Labor ragt rechts unten der Werktisch leicht auf Feld (9, 7..8) hinein -> sauber blockieren:
  if (variant === 1) {
    tiles[7][9] = 'M';
    tiles[8][9] = 'M';
  }
  // In der Kaminhütte steht rechts ein Tisch mit Hockern auf (9, 6..7):
  if (variant === 2) {
    tiles[6][9] = 'M';
    tiles[7][9] = 'M';
  }

  return {
    isInterior: true,
    variant,
    title: variantTitles[variant],
    tiles,
    // Holztruhe mit der Gebietskarte steht exakt im Zentrum des Teppichs (6, 6)!
    mapChest: {
      tx: 6,
      ty: 6,
      opened: false
    },
    mapNpc: {
      tx: 4,
      ty: 5,
      name: 'Kartograph Aurelius',
      price: 12
    },
  };
}

function buildTentInteriorRoom() {
  const N = ROOM_TILES; // 13x13 (416x416 px – passt exakt auf tent_interior.png!)
  const tiles = Array.from({ length: N }, () => Array(N).fill('W'));

  // Großer Teppichbereich unterhalb der 3 Holztresen (Tresen enden bei y=4, Ausgang unten bei x=6, y=10..11)
  for (let y = 5; y <= 9; y++) {
    for (let x = 2; x <= 10; x++) {
      tiles[y][x] = 'F';
    }
  }
  tiles[10][6] = 'E';
  tiles[11][6] = 'E';

  return {
    isInterior: true,
    interiorKind: 'tent',
    title: 'Reisendes Händlerzelt',
    tiles,
    npcs: [
      { kind: 'green',  sprite: 'npc_alchemist',  label: '🧪 Tränke',     x: 3 * 32 + 4,  y: 3 * 32 + 24, talkX: 3 * 32 + 4,  talkY: 5 * 32 + 8 },
      { kind: 'orange', sprite: 'npc_chronos',    label: '⏳ Raritäten',  x: 6 * 32 + 16, y: 3 * 32 + 24, talkX: 6 * 32 + 16, talkY: 5 * 32 + 8 },
      { kind: 'blue',   sprite: 'npc_blacksmith', label: '🛡️ Ausrüstung', x: 9 * 32 + 16, y: 3 * 32 + 24, talkX: 9 * 32 + 20, talkY: 5 * 32 + 8 }
    ]
  };
}

/* ================= 4. GENERATOR FÜR AUSSENWELT, MARKTSTÄNDE & BOSS-DUNGEON ================= */
function generateDungeonLayout(worldId, subConfig) {
  const isBossDungeon = Boolean(subConfig.isBoss);
  const numRooms = subConfig.rooms;

  let rooms = [];
  let leafRoomIds = [];

  for (let attempt = 0; attempt < 30; attempt++) {
    const grid = {};
    rooms = [];
    const kOf = (x, y) => `${x},${y}`;

    const start = {
      id: 0, gx: 2, gy: 2, doors: {}, parentId: null, parentEdge: null,
      visited: true, tiles: [], house: null, sideDoor: null, market: null, chest: null, enemy: null, potions: []
    };
    rooms.push(start);
    grid[kOf(2, 2)] = start;

    while (rooms.length < numRooms) {
      const base = rooms[Math.floor(Math.random() * rooms.length)];
      for (const d of shuffle(DIRS)) {
        const nx = base.gx + d.dx, ny = base.gy + d.dy;
        if (nx >= 0 && nx < 5 && ny >= 0 && ny < 5 && !grid[kOf(nx, ny)]) {
          const nr = {
            id: rooms.length, gx: nx, gy: ny, doors: {},
            parentId: base.id, parentEdge: edgeKey(base.id, rooms.length),
            visited: false, tiles: [], house: null, sideDoor: null, market: null, chest: null, enemy: null, potions: []
          };
          base.doors[d.key] = nr.id;
          nr.doors[d.opp] = base.id;
          rooms.push(nr);
          grid[kOf(nx, ny)] = nr;
          break;
        }
      }
    }

    leafRoomIds = rooms.filter(r => r.id !== 0 && Object.keys(r.doors).length === 1).map(r => r.id);
    if (leafRoomIds.length >= (isBossDungeon ? 2 : 1)) break;
  }

  const dist = Array(numRooms).fill(Infinity);
  const discoveryOrder = [];
  dist[0] = 0;
  const q = [0];
  while (q.length) {
    const c = q.shift();
    discoveryOrder.push(c);
    Object.values(rooms[c].doors).forEach(nb => {
      if (dist[nb] === Infinity) { dist[nb] = dist[c] + 1; q.push(nb); }
    });
  }

  const sortedLeaves = leafRoomIds.sort((a, b) => dist[b] - dist[a]);
  const finalRoomId = sortedLeaves[0] ?? discoveryOrder[discoveryOrder.length - 1];

  let activeItems = [];
  const doorTypes = {};
  const preUnlockedEdges = new Set();

  if (isBossDungeon) {
    rooms.forEach(r => {
      if (r.parentEdge) {
        doorTypes[r.parentEdge] = 'open';
        preUnlockedEdges.add(r.parentEdge);
      }
    });

    const bossEdge = rooms[finalRoomId].parentEdge;
    doorTypes[bossEdge] = 'boss';
    preUnlockedEdges.delete(bossEdge);

    const nonBossOrder = discoveryOrder.filter(id => id !== finalRoomId);
    const secretRoomId = sortedLeaves.find(id => id !== finalRoomId && id !== 0) || null;
    if (secretRoomId) {
      const secEdge = rooms[secretRoomId].parentEdge;
      doorTypes[secEdge] = 'secret';
      preUnlockedEdges.delete(secEdge);
    }

    const lockCandidates = nonBossOrder.filter(id => id !== 0 && id !== secretRoomId);
    const lockedTargets = lockCandidates.slice(0, 3);

    lockedTargets.forEach(rid => {
      const e = rooms[rid].parentEdge;
      doorTypes[e] = 'iron';
      preUnlockedEdges.delete(e);
    });

    if (lockedTargets.length > 0) {
      rooms[0].chestContent = { kind: 'iron_key', name: 'Eisenschlüssel', sprite: 'key_iron' };
    }

    const canGetStuck = () => {
      const memo = new Map();
      function worstCaseFails(openedLocksMask) {
        const reachable = new Set([0]);
        let changed = true;
        while (changed) {
          changed = false;
          for (const rid of Array.from(reachable)) {
            for (const nbId of Object.values(rooms[rid].doors)) {
              if (nbId === finalRoomId || nbId === secretRoomId || reachable.has(nbId)) continue;
              const lockIdx = lockedTargets.indexOf(nbId);
              if (lockIdx === -1 || (openedLocksMask & (1 << lockIdx)) !== 0) {
                reachable.add(nbId);
                changed = true;
              }
            }
          }
        }

        let totalFound = 0;
        reachable.forEach(rid => {
          if (rooms[rid].chestContent?.kind === 'iron_key') totalFound++;
        });
        let spent = 0;
        for (let i = 0; i < lockedTargets.length; i++) {
          if ((openedLocksMask & (1 << i)) !== 0) spent++;
        }
        const currentKeys = totalFound - spent;
        if (spent === lockedTargets.length) return false;

        const frontierLocks = [];
        for (let i = 0; i < lockedTargets.length; i++) {
          if ((openedLocksMask & (1 << i)) !== 0) continue;
          if (reachable.has(rooms[lockedTargets[i]].parentId)) frontierLocks.push(i);
        }

        if (frontierLocks.length === 0 || currentKeys <= 0) return true;
        if (memo.has(openedLocksMask)) return memo.get(openedLocksMask);

        for (const lockIdx of frontierLocks) {
          if (worstCaseFails(openedLocksMask | (1 << lockIdx))) {
            memo.set(openedLocksMask, true);
            return true;
          }
        }
        memo.set(openedLocksMask, false);
        return false;
      }
      return worstCaseFails(0);
    };

    const bossKeyHost = secretRoomId ?? lockedTargets[lockedTargets.length - 1] ?? 0;
    rooms[bossKeyHost].chestContent = {
      kind: 'boss_key',
      name: 'Goldener Boss-Schlüssel',
      sprite: 'key_golden',
      isGoldChest: true
    };

    const keyHostPool = [...lockedTargets, ...nonBossOrder].filter(
      id => id !== 0 && id !== bossKeyHost && !rooms[id].chestContent
    );
    for (const hostId of keyHostPool) {
      if (!canGetStuck()) break;
      rooms[hostId].chestContent = { kind: 'iron_key', name: 'Eisenschlüssel', sprite: 'key_iron' };
    }

    while (canGetStuck() && lockedTargets.length > 0) {
      const unlockRid = lockedTargets.pop();
      const e = rooms[unlockRid].parentEdge;
      doorTypes[e] = 'open';
      preUnlockedEdges.add(e);
    }

    nonBossOrder.forEach(rid => {
      if (!rooms[rid].chestContent && rid !== 0 && Math.random() < 0.6) {
        rooms[rid].bonusPotion = Math.random() < 0.5 ? 'heart' : 'mana';
      }
    });

    // Platziere die offen herumliegende Gebietskarte mitten im Boss-Dungeon (nicht am Start & nicht beim Boss)!
    const midDungeonRooms = nonBossOrder.filter(id => id !== 0 && id !== secretRoomId);
    const mapDungeonRoomId = midDungeonRooms[Math.floor(midDungeonRooms.length / 2)] ?? nonBossOrder[1] ?? 0;
    rooms[mapDungeonRoomId].hasFloorMap = true;

    rooms[finalRoomId].enemyType = WORLD_BOSS_CHAMPION[worldId] || 'queen';
  } else {
    // NORMALE UNTERLEVEL (.1 bis .4) MIT MARKTSTÄNDEN & BEGEHBAREM HAUS!
    rooms.forEach(r => {
      if (r.parentEdge) doorTypes[r.parentEdge] = 'thorn';
    });

    const midRoomIds = shuffle(rooms.filter(r => r.id !== 0 && r.id !== finalRoomId).map(r => r.id));
    const numChests = subConfig.chests;
    const numEnemies = subConfig.enemies;
    const owMobCycle = shuffle(['bomberplant', 'pinkslime', 'pinkbat', 'spider', 'spinner']);

    activeItems = shuffle(getOverworldWeapons(worldId)).slice(0, numChests).map((w, idx) => {
      const assignedMob = owMobCycle[idx % owMobCycle.length];
      return { ...w, target: assignedMob, targetName: getEnemyDisplayName(assignedMob, worldId) };
    });

    const chestRooms = [0, ...midRoomIds].slice(0, numChests);
    chestRooms.forEach((rid, idx) => {
      rooms[rid].chestContent = {
        kind: 'weapon',
        itemId: activeItems[idx].id,
        name: activeItems[idx].name,
        targetName: activeItems[idx].targetName
      };
    });

    const normalCount = Math.min(numEnemies - 1, activeItems.length, midRoomIds.length);
    for (let i = 0; i < normalCount; i++) {
      rooms[midRoomIds[i]].enemyType = activeItems[i].target;
    }
    const SUBLEVEL_BOSS_ORDER = ['phantom', 'subboss_golem', 'subboss_gargoyle', 'subboss_archon'];
    const subIdx = typeof subConfig.index === 'number'
      ? subConfig.index
      : Math.max(0, (parseInt(String(subConfig.id || '').split(/[_.-]/).pop(), 10) || 1) - 1);
    const chosenSubBoss = SUBLEVEL_BOSS_ORDER[subIdx % SUBLEVEL_BOSS_ORDER.length];
    rooms[finalRoomId].enemyType = chosenSubBoss;

    // 1 begehbares Kartographen-Haus + 1 begehbares Händlerzelt (mit allen 3 Händlern darin!)
    const houseRoomId = midRoomIds.length > 0
      ? midRoomIds[Math.floor(midRoomIds.length / 2)]
      : 0;
    rooms[houseRoomId].hasHouse = true;
  }

  rooms.forEach((r, idx) => {
    const isFinal = r.id === finalRoomId;
    r.isFinalRoom = isFinal;
    const isSecretRoom = isBossDungeon && r.parentEdge && doorTypes[r.parentEdge] === 'secret';
    r.isSecretRoom = Boolean(isSecretRoom);

    const bMeta = WORLD_BIOME_META[worldId] || WORLD_BIOME_META[1];
    if (isBossDungeon) {
      const bossDef = ENEMY_DEFS[WORLD_BOSS_CHAMPION[worldId] || 'queen'];
      r.title = isFinal
        ? `Thronsaal: ${bossDef.name}`
        : isSecretRoom
        ? bMeta.dgSecret
        : idx === 0 ? bMeta.dgStart : `${bMeta.dgArea} ${idx + 1}`;
    } else {
      r.title = isFinal
        ? `Altar: ${getEnemyDisplayName(rooms[finalRoomId].enemyType, worldId)}`
        : idx === 0 ? bMeta.startTitle : `${bMeta.areaTitle} ${idx + 1}`;
    }
    buildTilesForRoom(r, worldId, idx, isFinal, isBossDungeon, doorTypes);
  });

  const interiorRoom = buildHouseInteriorRoom();
  const tentRoom = buildTentInteriorRoom();
  return { rooms, interiorRoom, tentRoom, finalRoomId, activeItems, doorTypes, preUnlockedEdges, isBossDungeon };
}

function buildTilesForRoom(room, worldId, roomIdx, isFinal, isBossDungeon, doorTypes) {
  const N = ROOM_TILES, mid = 6;
  const tiles = Array.from({ length: N }, () => Array(N).fill('G'));
  const reserved = Array.from({ length: N }, () => Array(N).fill(false));
  const useAutumn = worldId === 2;

  for (let y = 0; y < N; y++) {
    for (let x = 0; x < N; x++) {
      if (x === 0 || x === N - 1 || y === 0 || y === N - 1) {
        if (isBossDungeon) tiles[y][x] = (x + y) % 4 === 0 ? 'M' : 'K';
        else tiles[y][x] = (x + y) % 3 === 0 ? 'R' : (useAutumn ? 'A' : 'T');
        reserved[y][x] = true;
      } else if (!isBossDungeon) {
        const rnd = Math.random();
        if (rnd < 0.14) tiles[y][x] = 'F';
        else if (rnd < 0.30) tiles[y][x] = 'g';
      } else if (Math.random() < 0.22) {
        tiles[y][x] = 'c';
      }
    }
  }

  for (let y = 4; y <= 8; y++) for (let x = 4; x <= 8; x++) reserved[y][x] = true;

  const drawDoorAndPath = (dirKey, tx, ty, pathCells) => {
    const nbId = room.doors[dirKey];
    if (nbId === undefined) return;
    const dtype = doorTypes[edgeKey(room.id, nbId)];
    tiles[ty][tx] = 'D';
    pathCells.forEach(([px, py]) => {
      reserved[py][px] = true;
      if (dtype !== 'secret') tiles[py][px] = 'P';
    });
  };

  drawDoorAndPath('N', mid, 0, Array.from({ length: mid }, (_, i) => [mid, i + 1]));
  drawDoorAndPath('S', mid, N - 1, Array.from({ length: N - 1 - mid }, (_, i) => [mid, mid + i]));
  drawDoorAndPath('W', 0, mid, Array.from({ length: mid }, (_, i) => [i + 1, mid]));
  drawDoorAndPath('E', N - 1, mid, Array.from({ length: N - 1 - mid }, (_, i) => [mid + i, mid]));
  tiles[mid][mid] = 'P';

  const extraUsed = [];

  if (!isBossDungeon) {
    // 1. BEGEHBARES FACHWERKHAUS im Startraum (Tür liegt auf x=3, y=3 -> Vorplatz auf x=3, y=4!)
    if (room.hasHouse && !isFinal) {
      room.house = { tx: 2, ty: 2, doorTx: 3, doorTy: 4, roof: worldId % 2 === 1 ? 'blue' : 'red' };
      for (let dy = 0; dy < 2; dy++) {
        for (let dx = 0; dx < 2; dx++) {
          tiles[2 + dy][2 + dx] = 'H';
          reserved[2 + dy][2 + dx] = true;
        }
      }
      tiles[4][2] = 'G'; reserved[4][2] = true;
      tiles[4][3] = 'P'; reserved[4][3] = true; // Freier Tür-Eingang!
      tiles[4][4] = 'G'; reserved[4][4] = true;
      tiles[5][3] = 'P'; reserved[5][3] = true;
      extraUsed.push('2,4', '3,4', '4,4', '3,5');
    } else if (!isFinal && roomIdx % 2 === 1 && !room.marketKind) {
      if (!reserved[2][9] && !reserved[2][10] && !reserved[3][9] && !reserved[3][10]) {
        tiles[2][9] = tiles[2][10] = tiles[3][9] = tiles[3][10] = 'W';
        reserved[2][9] = reserved[2][10] = reserved[3][9] = reserved[3][10] = true;
      }
    }

    // 2. BEGEHBARES HÄNDLERZELT (2x2 Felder oben rechts bei x=9..10, y=2..3, Eingang unten auf y=4)
    if (room.hasTent && !isFinal) {
      room.tent = { tx: 9, ty: 2, doorTx: 9.5, doorTy: 4 };
      for (let dy = 0; dy < 2; dy++) {
        for (let dx = 0; dx < 2; dx++) {
          tiles[2 + dy][9 + dx] = 'S';
          reserved[2 + dy][9 + dx] = true;
        }
      }
      tiles[4][9] = 'P';  reserved[4][9] = true;
      tiles[4][10] = 'P'; reserved[4][10] = true;
      extraUsed.push('9,4', '10,4');
    }
  } else if (room.hasFloorMap) {
  // IM BOSS-DUNGEON: Keine Nebenkammer mehr – stattdessen liegt die Gebietskarte sichtbar mitten im Raum!
  room.floorMapPending = true;
  }

  const props = isBossDungeon
    ? ['L', 'L', 'U', 'X']
    : (useAutumn ? ['A', 'B', 'R', 'Z'] : ['T', 'B', 'R', 'Z']);

  for (let y = 2; y < N - 2; y++) {
    for (let x = 2; x < N - 2; x++) {
      if (!reserved[y][x] && Math.random() < 0.13) {
        tiles[y][x] = props[Math.floor(Math.random() * props.length)];
        if (tiles[y][x] !== 'X') reserved[y][x] = true;
      }
    }
  }

  const used = new Set([
    `${mid},${mid}`,
    ...extraUsed
  ]);

  // Großzügige 3x3-Sicherheitszone vor allen 4 Raumtoren (N, S, W, O) sperren
  for (let depth = 1; depth <= 3; depth++) {
    for (let spread = -1; spread <= 1; spread++) {
      used.add(`${mid + spread},${depth}`);           // Nord-Eingang (x: 5..7, y: 1..3)
      used.add(`${mid + spread},${N - 1 - depth}`);   // Süd-Eingang  (x: 5..7, y: 9..11)
      used.add(`${depth},${mid + spread}`);           // West-Eingang (x: 1..3, y: 5..7)
      used.add(`${N - 1 - depth},${mid + spread}`);   // Ost-Eingang  (x: 9..11, y: 5..7)
    }
  }

  // Auch Vorplätze vor Haus und Händlerzelt komplett von Truhen freihalten
  if (room.house) {
    for (let hx = 2; hx <= 4; hx++) { used.add(`${hx},4`); used.add(`${hx},5`); }
  }
  if (room.tent) {
    for (let tx = 7; tx <= 11; tx++) { used.add(`${tx},2`); used.add(`${tx},3`); used.add(`${tx},4`); used.add(`${tx},5`); }
  }

  function freeSpot(center = false) {
    const cands = [];
    const pathFallback = [];
    const a = center ? 5 : 2, b = center ? 7 : N - 3;
    for (let y = a; y <= b; y++) {
      for (let x = a; x <= b; x++) {
        if (used.has(`${x},${y}`)) continue;
        const t = tiles[y][x];
        // Bevorzuge freie Flächen neben den Hauptwegen, damit Wege frei begehbar bleiben
        if (['G', 'g', 'c', 'F', 'X'].includes(t)) cands.push({ tx: x, ty: y });
        else if (t === 'P') pathFallback.push({ tx: x, ty: y });
      }
    }
    const pool = cands.length > 0 ? cands : pathFallback;
    const pick = pool[Math.floor(Math.random() * pool.length)] || { tx: 3, ty: 9 };
    used.add(`${pick.tx},${pick.ty}`);
    return pick;
  }

  if (room.chestContent) {
    const s = freeSpot(room.isSecretRoom);
    room.chest = { tx: s.tx, ty: s.ty, content: room.chestContent, opened: false };
  }

  if (room.bonusPotion) {
    const s = freeSpot(false);
    room.potions.push({ tx: s.tx, ty: s.ty, kind: room.bonusPotion, collected: false });
  }

  if (room.floorMapPending) {
  const s = freeSpot(true); // Schön sichtbar im mittleren Bereich des Gewölbes!
  room.floorMap = { tx: s.tx, ty: s.ty, collected: false, cooldown: 0 };
  }

  if (room.enemyType) {
    // IMMER exakt in der Raummitte (Feld 6, 6 -> 208, 208 px), maximal weit weg von allen 4 Türen!
    const s = { tx: mid, ty: mid };
    for (let dy = -1; dy <= 1; dy++) {
      for (let dx = -1; dx <= 1; dx++) {
        const ny = s.ty + dy, nx = s.tx + dx;
        if (ny > 0 && ny < N - 1 && nx > 0 && nx < N - 1 && !reserved[ny][nx]) {
          if (!['D', 'C', 'H', 'S', 'W'].includes(tiles[ny][nx])) tiles[ny][nx] = 'G';
        }
      }
    }

    room.enemy = {
      type: room.enemyType,
      x: s.tx * TILE_SIZE + 16,
      y: s.ty * TILE_SIZE + 16,
      homeX: s.tx * TILE_SIZE + 16,
      homeY: s.ty * TILE_SIZE + 16,
      hp: isFinal ? (isBossDungeon ? 3 : 2) : 1,
      maxHp: isFinal ? (isBossDungeon ? 3 : 2) : 1,
      hitFlash: 0,
      dir: Math.random() < 0.5 ? -1 : 1,
      facing: 'left',
      turnCooldown: 0,
      animPos: Math.random() * 4,
      attackTimer: 0,
      attackDuration: 38,
      attackDealtHit: false,
      attackCooldown: 35,
      quizCooldown: 0,
      fireCooldown: 75, // Kontinuierlicher Schuss-Timer für alle Unterlevel- & Dungeon-Bosse!
      defeated: false
    };
  }

  room.tiles = tiles;
}

/* ================= 5. LAUFZEIT-ENGINE ================= */
let GS = null;
let loopStarted = false;
let onDungeonFinishCallback = null;
const keys = {};
const touchDirs = { up: false, down: false, left: false, right: false };

// Unsichtbarer 360°-Floating-Joystick direkt auf dem Spielfeld
const touchJoy = {
  active: false,
  pointerId: null,
  startClientX: 0,
  startClientY: 0,
  curClientX: 0,
  curClientY: 0,
  initialClientX: 0,
  initialClientY: 0,
  maxTravelPx: 0,
  downTime: 0,
  vx: 0,
  vy: 0
};

function resetTouchJoystick() {
  touchJoy.active = false;
  touchJoy.pointerId = null;
  touchJoy.vx = 0;
  touchJoy.vy = 0;
  touchJoy.maxTravelPx = 0;
  touchDirs.up = touchDirs.down = touchDirs.left = touchDirs.right = false;
}
let activeQuiz = null;
let toastTimer = null;
let tick = 0;

function resolveEquippedPetForRun(worldId) {
  if (playerState.preferredPet === 'none') return null;
  const ownedPets = getOwnedPetsList();
  if (ownedPets.length === 0) return null;
  if (playerState.preferredPet && playerState.preferredPet !== 'auto') {
    const chosen = ownedPets.find(p => p.id === playerState.preferredPet);
    if (chosen) return chosen;
  }
  return ownedPets.find(p => p.id === 'pet_lumina') || ownedPets.find(p => p.worldId === worldId) || ownedPets[0];
}

export async function startDungeonRun(worldId, subConfig, onFinish) {
  await withLoadingScreen(
    () => Promise.all([preloadAllAssets(), preloadChestGifs()]),
    { title: `${subConfig.name.toUpperCase()} …`, subtitle: 'Gebiet & Wächter werden vorbereitet …', icon: '⚔️', delayMs: 140 }
  );

  onDungeonFinishCallback = onFinish;
  const wData = playerState.worldsData[worldId];
  const worldContent = WORLD_CONTENT[worldId];
  const layout = generateDungeonLayout(worldId, subConfig);

  const hasHeartArmor = worldContent.equipment.some(eq => eq.isHeartBonus && wData.weapons.includes(eq.id));
  const hasStreakRing = worldContent.equipment.some(eq => !eq.isHeartBonus && wData.weapons.includes(eq.id));

  // Fest ausgerüsteter Begleiter für diesen gesamten Lauf (kann erst nach dem Level wieder gewechselt werden!)
  const activePetObj = resolveEquippedPetForRun(worldId);
  const activePetId  = activePetObj?.id || null;

  const heroStats = getActiveHeroStats();
  const luminaH = activePetId === 'pet_lumina' ? 1 : 0;
  const luminaM = activePetId === 'pet_lumina' ? 1 : 0;
  const startMaxHearts = 3 + (heroStats.maxHearts || (hasHeartArmor ? 1 : 0)) + (activePetId === 'pet_salamander' ? 1 : 0) + luminaH;
  const startMaxMana   = 3 + (heroStats.maxMana || 0) + (activePetId === 'pet_owl' ? 1 : 0) + luminaM;
  const startShields   = (heroStats.startShield || 0) + (activePetId === 'pet_phoenix' ? 1 : 0);
  const startSpeed     = 2.35 * (1 + Math.min(0.45, (heroStats.speedPct || 0) / 100));

  GS = {
    victoryChest: null,
    active: true,
    worldId,
    isBossDungeon: layout.isBossDungeon,
    outfitId: playerState.equippedOutfit || 'mage',
    subConfig,
    rooms: layout.rooms,
    interiorRoom: layout.interiorRoom,
    tentRoom: layout.tentRoom || buildTentInteriorRoom(),
    activeInteriorKind: 'house',
    inInterior: false,           // Steht der Held gerade IM Haus / in der Gelehrten-Nebenkammer?
    returnPos: null,             // Merkt sich die Tür-Position draußen beim Betreten des Hauses
    hasMap: false,               // Gebietskarte aus dem Haus gefunden? (Deckt komplette Minimap auf!)
    hourglassActive: false,
    scrollUsedInRun: false,      // Max. 1 Schriftrolle der Weisheit pro Unterlevel-Durchlauf!
    finalRoomId: layout.finalRoomId,
    activeItems: layout.activeItems,
    doorTypes: layout.doorTypes,
    ironKeys: 0,
    hasBossKey: false,
    unlockedEdges: new Set(layout.preUnlockedEdges),
    currentRoomId: 0,
    hearts: startMaxHearts,
    maxHearts: startMaxHearts,
    mana: startMaxMana,
    maxMana: startMaxMana,
    activePetId,
    activePetObj,
    shieldCharges: startShields,
    hasStreakRing,
    inventory: new Set(),
    equippedWeaponId: null,
    projectiles: [],
    enemyProjectiles: [],
    floatingRewards: [],
    pendingRubyPopup: null,
    questionDeck: buildSublevelQuestionDeck(worldContent.questions, subConfig),
    lockedQuestions: {}, // Merkt sich offene Fragen bei "Zurückziehen" (kein Reroll-Exploit!)
    wrongAnswers: 0,
    manaSpent: 0,
    heartsLost: 0,
    healPotionsUsed: 0,
    streak: 0,
    maxStreak: 0,
    bossRoomHits: 0,
    bagPotionsUsed: 0,
    quizCancels: 0,
    gemsSpentInRun: 0,
    totalAnswerTimeMs: 0,
    answeredQuestionsCount: 0,
    rubiesEarnedInRun: 0,
    diamondsEarnedInRun: 0,
    // Direkt in GS = { ... } ergänzen:
    heroStats,
    streakGuardsLeft: heroStats.streakGuard || 0,
    streak: heroStats.startStreak || 0,
    paused: false,
    actionLocked: false,
    ending: false,
    player: {
      x: 6 * 32 + 16, y: 6 * 32 + 16,
      knockVx: 0, knockVy: 0,
      invulnTimer: 45,
      facing: 'right', isMoving: false, movingVerticalOnly: false,
      speed: startSpeed, animPos: 0, attackTimer: 0, gateCooldown: 0, stepCd: 0,
      streak: heroStats.startStreak || 0
    },
    petCompanion: activePetObj ? {
      id: activePetObj.id,
      name: activePetObj.name,
      x: 6 * 32 - 18,
      y: 6 * 32 + 8,
      facing: 'right',
      isMoving: false,
      animPos: 0
    } : null
  };

  clearDungeonLog();
  if (activePetObj) {
    showToast(`Begleiter aktiv: ${activePetObj.name} (${activePetObj.shortBonus || activePetObj.effect})`, '🐾');
  }
  document.getElementById('dungeon-header-title').textContent = subConfig.name;
  updateDungeonHUD();
  MusicEngine.setDucked(false);
  MusicEngine.playWorldTheme(worldId, layout.isBossDungeon);

  if (GS.isBossDungeon) {
    showToast('Tipp: Finde unterwegs die leuchtende Dungeon-Karte & den Goldenen Boss-Schlüssel!', '🗺️');
  } else {
    showToast('Tipp: Besuche das Haus für die Gebietskarte & das Händlerzelt für Vorräte!', '🗺️');
  }

  if (!loopStarted) {
    loopStarted = true;
    setupControls();
    requestAnimationFrame(loop);
  }
}

export function stopDungeonRun() {
  clearQuizTimer();
  closeMarketOverlay();
  if (GS) GS.active = false;
  MusicEngine.stopToHub();
  document.getElementById('quizModal').classList.add('hidden');
}

export function suspendDungeonForWardrobe() {
  if (!GS || !GS.active) return false;
  GS.paused = true;
  // Laufende Richtungstasten zurücksetzen, damit der Held nach Rückkehr nicht von selbst weiterläuft
  Object.keys(keys).forEach(k => { keys[k] = false; });
  touchDirs.up = touchDirs.down = touchDirs.left = touchDirs.right = false;
  return true;
}

export function resumeDungeonFromWardrobe() {
  if (!GS || !GS.active) return;
  // Nur Kleidung/Rüstung darf im laufenden Level gewechselt werden – das Haustier & sein Effekt bleiben fest!
  GS.outfitId = playerState.equippedOutfit || 'mage';

  const quizOpen = !document.getElementById('quizModal')?.classList.contains('hidden');
  const marketOpen = Boolean(document.getElementById('level-market-overlay'));
  if (!quizOpen && !marketOpen) {
    GS.paused = false;
  }
  updateDungeonHUD();
}

export function getActiveDungeonContext() {
  if (!GS || !GS.active) return null;
  return { worldId: GS.worldId, isBoss: GS.isBossDungeon };
}

// Baut das Fragendeck passend zum Unterlevel auf:
// .1 -> 20 Fragen | .2 -> 40 Fragen | .3 -> 60 Fragen | .4 -> 80 Fragen | .5 (Boss) -> 100 Fragen
function buildSublevelQuestionDeck(worldQuestions, subConfig) {
  const total = worldQuestions.length; // 100
  let stepNum = 5; // Fallback: Boss / voller Pool

  if (!subConfig.isBoss) {
    if (typeof subConfig.index === 'number') {
      stepNum = subConfig.index + 1; // index 0..3 -> Stufe 1..4
    } else {
      const parsed = parseInt(String(subConfig.id || '').split(/[_.-]/).pop(), 10);
      stepNum = (!isNaN(parsed) && parsed >= 1 && parsed <= 5) ? parsed : 1;
    }
  }

  // Linearer Anstieg: 20 -> 40 -> 60 -> 80 -> 100 (skaliert automatisch mit der Kataloggröße)
  const unlockedCount = Math.min(total, Math.round((total / 5) * stepNum));
  const prevCount = Math.max(0, Math.round((total / 5) * (stepNum - 1)));

  const reviewIndices = [];
  const freshIndices = [];
  for (let i = 0; i < unlockedCount; i++) {
    if (i < prevCount) reviewIndices.push(i);
    else freshIndices.push(i);
  }

  // Da nextQuestion() mit .pop() vom ENDE des Arrays zieht, legen wir eine bunte Mischung an,
  // bei der die neu freigeschalteten Fragen bevorzugt im vorderen Zieh-Bereich liegen:
  const shuffledReview = shuffle(reviewIndices);
  const shuffledFresh = shuffle(freshIndices);

  // Wir mischen ca. 60 % neue Fragen + 40 % Wiederholung für die ersten Züge im Level
  const priorityCount = Math.min(shuffledReview.length, Math.ceil(shuffledFresh.length * 0.7));
  const topPool = shuffle([...shuffledFresh, ...shuffledReview.slice(0, priorityCount)]);
  const restPool = shuffledReview.slice(priorityCount);

  return [...restPool, ...topPool]; // .pop() zieht zuerst aus topPool!
}

function nextQuestion() {
  const pool = WORLD_CONTENT[GS.worldId].questions;
  if (GS.questionDeck.length === 0) GS.questionDeck = buildSublevelQuestionDeck(pool, GS.subConfig);
  return pool[GS.questionDeck.pop()];
}

function clearDungeonLog() {
  const logEl = document.getElementById('dg-message-log');
  if (logEl) logEl.innerHTML = '';
}

function showToast(text, icon = '💬') {
  const drawer = document.getElementById('dg-script-drawer');
  if (drawer && drawer.classList.contains('hidden')) {
    document.getElementById('script-unread-dot')?.classList.remove('hidden');
  }
  const logEl = document.getElementById('dg-message-log');
  if (!logEl) return;

  const placeholder = logEl.querySelector('.italic');
  if (placeholder) placeholder.remove();

  // Falls der Text vorne bereits mit einem Emoji/Symbol beginnt, nutze dieses und entferne es aus dem Text -> IMMER nur 1 Symbol!
  let cleanText = String(text || '').trim();
  let finalIcon = icon || '💬';
  const leadingEmoji = cleanText.match(/^(\p{Extended_Pictographic}(?:\uFE0F|\u200D\p{Extended_Pictographic})*)\s*/u);
  if (leadingEmoji) {
    if (!icon || icon === '💬') finalIcon = leadingEmoji[1];
    cleanText = cleanText.slice(leadingEmoji[0].length).trim();
  }

  const now = new Date();
  const timeStr = now.toLocaleTimeString('de-DE', { minute: '2-digit', second: '2-digit' });

  const entry = document.createElement('div');
  entry.className = 'flex items-start gap-2 bg-slate-900/90 border border-amber-400/40 rounded-lg px-2.5 py-1.5 text-amber-100 transition-colors duration-700';
  entry.innerHTML = `
    <span class="shrink-0 text-sm leading-tight">${finalIcon}</span>
    <span class="flex-1 text-xs leading-snug">${cleanText}</span>
    <span class="shrink-0 text-[10px] font-mono text-slate-500">${timeStr}</span>
  `;

  logEl.appendChild(entry);
  logEl.scrollTop = logEl.scrollHeight;

  setTimeout(() => {
    entry.classList.remove('border-amber-400/40', 'text-amber-100');
    entry.classList.add('border-slate-800', 'text-slate-300');
  }, 1600);
}

const WORLD_FLOAT_PALETTE = {
  1: { border: '#34d399', text: '#a7f3d0', spark: '#10b981', glow: 'rgba(16, 185, 129, 0.65)' },
  2: { border: '#fb7185', text: '#fda4af', spark: '#f43f5e', glow: 'rgba(251, 113, 133, 0.65)' },
  3: { border: '#38bdf8', text: '#bae6fd', spark: '#0ea5e9', glow: 'rgba(56, 189, 248, 0.65)' },
  4: { border: '#fbbf24', text: '#fde68a', spark: '#f59e0b', glow: 'rgba(251, 191, 36, 0.65)' }
};

function spawnRubyOverhead(amount, doubled = false, diamondsEarned = 0) {
  if (!GS) return;
  const gemMeta = getWorldGemMeta(GS.worldId);
  const pal = WORLD_FLOAT_PALETTE[GS.worldId] || WORLD_FLOAT_PALETTE[1];

  const makeSparks = () => Array.from({ length: 6 }, (_, i) => {
    const angle = (Math.PI * 2 * i) / 6 + (Math.random() * 0.4 - 0.2);
    return {
      vx: Math.cos(angle) * (0.7 + Math.random() * 0.6),
      vy: Math.sin(angle) * (0.7 + Math.random() * 0.6) - 0.4,
      ox: 0, oy: 0
    };
  });

  if (amount > 0) {
    SoundFX.ruby();
    GS.floatingRewards.push({
      kind: 'gem',
      spriteKey: gemMeta.key,
      borderCol: doubled ? '#facc15' : pal.border,
      textCol: doubled ? '#fde047' : pal.text,
      sparkCol: pal.spark,
      amount,
      doubled,
      offsetY: -34,
      age: 0,
      maxAge: 68,
      sparks: makeSparks()
    });

    const badgeBox = document.getElementById('topbar-rubies')?.parentElement;
    if (badgeBox) {
      badgeBox.style.transition = 'transform 0.18s ease, box-shadow 0.18s ease';
      badgeBox.style.transform = 'scale(1.18)';
      badgeBox.style.boxShadow = `0 0 14px ${pal.glow}`;
      setTimeout(() => {
        badgeBox.style.transform = 'scale(1)';
        badgeBox.style.boxShadow = 'none';
      }, 240);
    }
  }

  // Falls zusätzlich ein Akademie-Diamant verdient wurde -> leicht versetzt darüber aufsteigen lassen!
  if (diamondsEarned > 0) {
    setTimeout(() => {
      if (!GS || !GS.active) return;
      SoundFX.secret();
      GS.floatingRewards.push({
        kind: 'diamond',
        spriteKey: 'icon_diamond',
        borderCol: '#22d3ee',
        textCol: '#cffafe',
        sparkCol: '#67e8f9',
        amount: diamondsEarned,
        doubled: false,
        extraTag: 'DIAMANT!',
        offsetY: -54,
        age: 0,
        maxAge: 82,
        sparks: makeSparks()
      });

      const diamBox = document.getElementById('btn-topbar-diamonds');
      if (diamBox) {
        diamBox.style.transition = 'transform 0.22s ease, box-shadow 0.22s ease';
        diamBox.style.transform = 'scale(1.22)';
        diamBox.style.boxShadow = '0 0 16px rgba(34, 211, 238, 0.8)';
        setTimeout(() => {
          diamBox.style.transform = 'scale(1)';
          diamBox.style.boxShadow = 'none';
        }, 300);
      }
    }, amount > 0 ? 180 : 0);
  }
}

function damagePlayer(reasonMsg, options = { ignoreInvuln: false, knockFromX: null, knockFromY: null }) {
  const p = GS.player;
  if (!options.ignoreInvuln && p.invulnTimer > 0) return;

  p.invulnTimer = Math.round(INVULN_DURATION * (1 + (GS.heroStats?.invulnBonusPct || 0) / 100));

  if (options.knockFromX !== null && options.knockFromY !== null) {
    const dx = p.x - options.knockFromX;
    const dy = p.y - options.knockFromY;
    const dist = Math.max(1, Math.hypot(dx, dy));
    p.knockVx = (dx / dist) * 5.2;
    p.knockVy = (dy / dist) * 5.2;
  }

  if (GS.shieldCharges > 0) {
    GS.shieldCharges -= 1;
    SoundFX.pickup();
    showToast('🛡️ Schutz-Elixier hat den Herzverlust geblockt!', '🛡️');
    updateDungeonHUD();
    return;
  }

  GS.hearts = Math.max(0, GS.hearts - 1);
  GS.heartsLost += 1;
  if (!GS.inInterior && GS.currentRoomId === GS.finalRoomId) {
    GS.bossRoomHits = (GS.bossRoomHits || 0) + 1;
  }
  SoundFX.enemyHit();
  updateDungeonHUD();
  showToast(reasonMsg, '💔');

  if (GS.hearts <= 0) {
    GS.active = false;
    MusicEngine.playGameOverJingle();
    setTimeout(() => onDungeonFinishCallback({
      victory: false,
      stars: 0,
      criteria: [],
      rubiesEarned: GS.rubiesEarnedInRun,
      diamondsEarned: GS.diamondsEarnedInRun || 0,
      wrongAnswers: GS.wrongAnswers,
      manaSpent: GS.manaSpent,
      healPotionsUsed: GS.healPotionsUsed
    }), 450);
  }
}

/* ================= 6. MARKTSTAND-OVERLAY IM LEVEL (+5 RUBINE & 300+ RUBINE PERMANENT-WAFFEN) ================= */
function closeMarketOverlay() {
  const existing = document.getElementById('level-market-overlay');
  if (existing) existing.remove();
  MusicEngine.setDucked(false); // <-- Hebt die Abdämpfung nach Zelt & Kartograph garantiert wieder auf!
}

function openMarketStallModal(stallKind) {
  if (!GS || !GS.active) return;
  closeMarketOverlay();
  GS.paused = true;
  MusicEngine.setDucked(true);
  SoundFX.interact();

  const stallInfo = MARKET_STALL_TYPES[stallKind] || MARKET_STALL_TYPES.green;
  const wData = playerState.worldsData[GS.worldId];
  const wContent = WORLD_CONTENT[GS.worldId];
  const gemMeta = getWorldGemMeta(GS.worldId);

  const overlay = document.createElement('div');
  overlay.id = 'level-market-overlay';
  overlay.className = 'fixed inset-0 z-[75] bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4';

  function renderStallContent(bannerMsg = '') {
    const curGems = getWorldGems(GS.worldId);
    const gemIcon = spriteImg(gemMeta.key, gemMeta.emoji, 'w-4 h-4 inline-block shrink-0');
    let itemsHtml = '';

    if (stallKind === 'green') {
      const standardMarketPotions = POTION_CATALOG.filter(
        p => p.id !== 'potion_hourglass' && p.id !== 'potion_scroll'
      );
      itemsHtml = standardMarketPotions.map(p => {
        const fieldPrice = Math.ceil(p.price * 1.25);
        const owned = getPotionCount(p.id);
        const cap = getPotionLimit(p.id);
        const isFull = owned >= cap;
        const canAfford = !isFull && curGems >= fieldPrice;
        const sprKey = POTION_SPRITE_MAP[p.id];
        return `
          <div class="bg-slate-900/90 border border-emerald-500/30 p-3 pr-4 rounded-xl flex items-center justify-between gap-3">
            <div class="flex items-center gap-3">
              ${spriteImg(sprKey, p.icon, 'w-8 h-8 shrink-0')}
              <div>
                <div class="font-bold text-sm text-white">${p.name} <span class="text-xs ${isFull ? 'text-amber-300' : 'text-slate-400'}">(Tasche: ${owned}/${cap})</span></div>
                <div class="text-xs text-slate-400">${p.effect}</div>
              </div>
            </div>
            <button data-stall-potion="${p.id}" data-price="${fieldPrice}" ${canAfford ? '' : 'disabled'} class="min-w-[78px] px-3 py-1.5 rounded-lg font-extrabold text-xs flex items-center justify-center gap-1.5 shrink-0 transition ${
              isFull ? 'bg-slate-800 text-amber-300/80 cursor-not-allowed' : (canAfford ? 'bg-emerald-600 hover:bg-emerald-500 text-white' : 'bg-slate-800 text-slate-500 cursor-not-allowed')
            }">
              ${isFull ? 'Voll' : `${gemIcon}<span>${fieldPrice}</span>`}
            </button>
          </div>`;
      }).join('');
    } else if (stallKind === 'orange') {
      const rareMarketPotions = POTION_CATALOG.filter(
        p => p.id === 'potion_hourglass' || p.id === 'potion_scroll'
      );
      const needRest = GS.hearts < GS.maxHearts || GS.mana < GS.maxMana;
      const canRest = needRest && curGems >= 8;

      const rareCardsHtml = rareMarketPotions.map(p => {
        const fieldPrice = Math.ceil(p.price * 1.25);
        const owned = getPotionCount(p.id);
        const cap = getPotionLimit(p.id);
        const isFull = owned >= cap;
        const canAfford = !isFull && curGems >= fieldPrice;
        const sprKey = POTION_SPRITE_MAP[p.id];
        return `
          <div class="bg-slate-900/90 border border-amber-500/40 p-3 pr-4 rounded-xl flex items-center justify-between gap-3">
            <div class="flex items-center gap-3">
              ${spriteImg(sprKey, p.icon, 'w-8 h-8 shrink-0')}
              <div>
                <div class="font-bold text-sm text-amber-200">${p.name} <span class="text-xs ${isFull ? 'text-amber-300' : 'text-slate-400'}">(Tasche: ${owned}/${cap})</span></div>
                <div class="text-xs text-slate-300">${p.effect}</div>
              </div>
            </div>
            <button data-stall-potion="${p.id}" data-price="${fieldPrice}" ${canAfford ? '' : 'disabled'} class="min-w-[78px] px-3 py-1.5 rounded-lg font-extrabold text-xs flex items-center justify-center gap-1.5 shrink-0 transition ${
              isFull ? 'bg-slate-800 text-amber-300/80 cursor-not-allowed' : (canAfford ? 'bg-amber-500 hover:bg-amber-400 text-slate-950' : 'bg-slate-800 text-slate-500 cursor-not-allowed')
            }">
              ${isFull ? 'Voll' : `${gemIcon}<span>${fieldPrice}</span>`}
            </button>
          </div>`;
      }).join('');

      itemsHtml = rareCardsHtml + `
        <div class="bg-slate-900/90 border border-orange-500/30 p-3 pr-4 rounded-xl flex items-center justify-between gap-3">
          <div class="flex items-center gap-3">
            ${spriteImg('icon_heart', '❤️', 'w-8 h-8 shrink-0')}
            <div>
              <div class="font-bold text-sm text-orange-200">Warme Reisenden-Rast (Sofort)</div>
              <div class="text-xs text-slate-400">Stellt sofort vor Ort +1 Herz und +1 Mana wieder her!</div>
            </div>
          </div>
          <button id="btn-stall-rest" class="min-w-[78px] px-3 py-1.5 rounded-lg font-extrabold text-xs flex items-center justify-center gap-1.5 shrink-0 transition ${
            canRest ? 'bg-orange-600 hover:bg-orange-500 text-white' : 'bg-slate-800 text-slate-500 cursor-not-allowed'
          }">
            ${needRest ? `${gemIcon}<span>8</span>` : 'Voll'}
          </button>
        </div>
      `;
    } else {
      itemsHtml = wContent.equipment.map(eq => {
        const price = 200;
        const owned = wData.weapons.includes(eq.id);
        const canAfford = !owned && curGems >= price;
        const sprKey = eq.sprite || (eq.isHeartBonus ? 'icon_armor_iron' : 'icon_ring');
        return `
          <div class="bg-slate-900/90 border border-sky-500/40 p-3 pr-4 rounded-xl flex items-center justify-between gap-3">
            <div class="flex items-center gap-3">
              ${spriteImg(sprKey, eq.icon, 'w-9 h-9 shrink-0')}
              <div>
                <div class="font-bold text-sm text-sky-200">${eq.name} <span class="text-[10px] uppercase bg-sky-500/20 text-sky-300 px-1.5 py-0.5 rounded ml-1">Permanent</span></div>
                <div class="text-xs text-slate-300">${eq.effect}</div>
              </div>
            </div>
            <button data-stall-perm="${eq.id}" data-price="${price}" ${owned || !canAfford ? 'disabled' : ''} class="min-w-[84px] px-3 py-1.5 rounded-lg font-extrabold text-xs flex items-center justify-center gap-1.5 shrink-0 transition ${
              owned ? 'bg-emerald-900/60 text-emerald-300 cursor-default' : (canAfford ? 'bg-sky-600 hover:bg-sky-500 text-white' : 'bg-slate-800 text-slate-500 cursor-not-allowed')
            }">
              ${owned ? '✓ Besitz' : `${gemIcon}<span>${price}</span>`}
            </button>
          </div>`;
      }).join('');
    }

    overlay.innerHTML = `
      <div class="w-full max-w-lg bg-slate-900 border-2 border-amber-400/70 rounded-2xl p-5 shadow-2xl space-y-4">
        <div class="flex items-center justify-between border-b border-slate-700 pb-3">
          <div class="flex items-center gap-3">
            ${spriteImg(stallInfo.sprite, '🏪', 'w-12 h-12 shrink-0')}
            <div>
              <h3 class="font-extrabold text-base text-amber-300">${stallInfo.name}</h3>
              <p class="text-xs text-slate-400">${stallInfo.desc}</p>
            </div>
          </div>
          <div class="bg-slate-950 px-3 py-1.5 rounded-xl border ${gemMeta.borderClass} flex items-center gap-1.5 font-extrabold ${gemMeta.textClass} text-sm">
            ${gemIcon}<span>${curGems}</span>
          </div>
        </div>

        ${bannerMsg}
        <div class="space-y-2.5">${itemsHtml}</div>

        <button id="btn-close-market" class="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-600 font-bold text-sm text-white transition">
          Weiterziehen
        </button>
      </div>
    `;

    overlay.querySelector('#btn-close-market').onclick = () => {
      MusicEngine.setDucked(false);
      closeMarketOverlay();
      if (GS) GS.paused = false;
      updateDungeonHUD();
    };

    overlay.querySelectorAll('[data-stall-potion]').forEach(btn => {
      btn.onclick = () => {
        const pid = btn.dataset.stallPotion;
        const cost = Number(btn.dataset.price);
        if (!canCarryMorePotion(pid, 1) || !spendWorldGems(GS.worldId, cost)) return;
        GS.gemsSpentInRun = (GS.gemsSpentInRun || 0) + cost;
        const pDef = POTION_CATALOG.find(x => x.id === pid);
        addPotion(GS.worldId, pid, 1);
        SoundFX.pickup();
        updateDungeonHUD();
        renderStallContent(`<div class="bg-emerald-950/80 border border-emerald-500/50 text-emerald-300 p-2 rounded-xl text-xs font-bold">✅ 1x ${pDef.name} gekauft und in deinen Rucksack gelegt!</div>`);
      };
    });

    const restBtn = overlay.querySelector('#btn-stall-rest');
    if (restBtn) {
      restBtn.onclick = () => {
        if ((GS.hearts >= GS.maxHearts && GS.mana >= GS.maxMana) || !spendWorldGems(GS.worldId, 8)) return;
        GS.gemsSpentInRun = (GS.gemsSpentInRun || 0) + 8;
        GS.hearts = Math.min(GS.maxHearts, GS.hearts + 1);
        GS.mana = Math.min(GS.maxMana, GS.mana + 1);
        SoundFX.pickup();
        updateDungeonHUD();
        renderStallContent(`<div class="bg-emerald-950/80 border border-emerald-500/50 text-emerald-300 p-2 rounded-xl text-xs font-bold">🍲 Frisch gestärkt! +1 Herz & +1 Mana aufgefüllt!</div>`);
      };
    }

    overlay.querySelectorAll('[data-stall-perm]').forEach(btn => {
      btn.onclick = () => {
        const eqId = btn.dataset.stallPerm;
        const cost = Number(btn.dataset.price);
        if (wData.weapons.includes(eqId) || !spendWorldGems(GS.worldId, cost)) return;
        GS.gemsSpentInRun = (GS.gemsSpentInRun || 0) + cost; // (bzw. + 8 bei der Rast und + price beim Kartographen)
        const eqObj = wContent.equipment.find(e => e.id === eqId);
        wData.weapons.push(eqId);
        saveState();

        if (eqObj.isHeartBonus && GS.maxHearts < 4) {
          GS.maxHearts = 4;
          GS.hearts += 1;
        } else if (!eqObj.isHeartBonus) {
          GS.hasStreakRing = true;
        }
        SoundFX.chest();
        updateDungeonHUD();
        renderStallContent(`<div class="bg-sky-950/80 border border-sky-400 text-sky-200 p-2.5 rounded-xl text-xs font-bold">🌟 ${eqObj.name} dauerhaft freigeschaltet! Der Effekt ist ab sofort aktiv!</div>`);
      };
    });
  }

  document.body.appendChild(overlay);
  renderStallContent();
}

function openCartographerModal(room) {
  if (!GS || !GS.active) return;
  closeMarketOverlay();
  GS.paused = true;
  MusicEngine.setDucked(true);
  SoundFX.interact();

  const price = 5; // V2: Fester günstiger Kartenpreis von 5 Welt-Edelsteinen
  const gemMeta = getWorldGemMeta(GS.worldId);
  const curGems = getWorldGems(GS.worldId);
  const gemIcon = spriteImg(gemMeta.key, gemMeta.emoji, 'w-4 h-4 inline-block');
  const overlay = document.createElement('div');
  overlay.id = 'level-market-overlay';
  overlay.className = 'fixed inset-0 z-[75] bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4';

  const canBuy = !GS.hasMap && curGems >= price;

  overlay.innerHTML = `
    <div class="w-full max-w-md bg-slate-900 border-2 border-amber-400/70 rounded-2xl p-5 shadow-2xl space-y-4">
      <div class="flex items-center justify-between border-b border-slate-700 pb-3">
        <div class="flex items-center gap-3">
          ${spriteImg('npc_cartographer', '🧭', 'w-12 h-12 shrink-0')}
          <div>
            <h3 class="font-extrabold text-base text-amber-300">Kartographin Aurelia</h3>
            <p class="text-xs text-slate-400">„Ich kenne jeden Winkel dieses Gebiets!“</p>
          </div>
        </div>
        <div class="bg-slate-950 px-3 py-1.5 rounded-xl border ${gemMeta.borderClass} flex items-center gap-1.5 font-extrabold ${gemMeta.textClass} text-sm">
          ${gemIcon}<span>${curGems}</span>
        </div>
      </div>

      ${GS.hasMap ? `
        <div class="bg-emerald-950/70 border border-emerald-500/40 text-emerald-200 p-3 rounded-xl text-xs font-bold">
          🗺️ Du besitzt die vollständige Gebietskarte für dieses Level bereits! (Im Inventar sichtbar)
        </div>
      ` : `
        <div class="space-y-2.5">
          <div class="bg-slate-950/80 border border-amber-500/40 p-3 rounded-xl flex items-center justify-between gap-3">
            <div class="flex items-center gap-3">
              ${spriteImg('icon_map', '🗺️', 'w-8 h-8 shrink-0')}
              <div>
                <div class="font-bold text-sm text-amber-200">Gebietskarte direkt kaufen</div>
                <div class="text-xs text-slate-400">Deckt sofort alle Räume, Truhen & den Wächter auf deiner Karte im Inventar auf – ohne Quiz-Risiko!</div>
              </div>
            </div>
            <button id="btn-buy-map" type="button" ${canBuy ? '' : 'disabled'} class="min-w-[78px] px-3 py-2 rounded-lg font-extrabold text-xs flex items-center justify-center gap-1.5 shrink-0 transition ${
              canBuy ? 'bg-amber-500 hover:bg-amber-400 text-slate-950' : 'bg-slate-800 text-slate-500 cursor-not-allowed'
            }">
              ${gemIcon}<span>${price}</span>
            </button>
          </div>
          <p class="text-[11px] text-slate-400 text-center">💡 Alternativ kannst du nebenan auch die Holztruhe per Physik-Frage kostenlos öffnen!</p>
        </div>
      `}

      <button id="btn-close-carto" type="button" class="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-600 font-bold text-sm text-white transition">
        Weiterziehen
      </button>
    </div>
  `;

  document.body.appendChild(overlay);

  overlay.querySelector('#btn-close-carto').onclick = () => {
    closeMarketOverlay();
    MusicEngine.setDucked(false);
    if (GS) GS.paused = false;
    updateDungeonHUD();
  };

  const buyBtn = overlay.querySelector('#btn-buy-map');
  if (buyBtn) {
    buyBtn.onclick = () => {
      if (GS.hasMap || !spendWorldGems(GS.worldId, price)) return;
      GS.gemsSpentInRun = (GS.gemsSpentInRun || 0) + price;
      GS.hasMap = true;
      if (room.mapChest) room.mapChest.opened = true;
      SoundFX.secret();
      closeMarketOverlay();
      MusicEngine.setDucked(false);
      GS.paused = false;
      showToast('🗺️ Gebietskarte gekauft! Öffne dein Inventar, um das gesamte Gebiet zu sehen!', '🗺️');
      updateDungeonHUD();
    };
  }
}

/* ================= 7. QUIZ-MODAL INKL. LIVE-SANDUHR-BUTTON BEIM BOSS ================= */
let quizTimerInterval = null;
let quizUnlockInterval = null;
const QUIZ_ANSWER_COOLDOWN_SEC = 5;

function clearQuizTimer() {
  if (quizTimerInterval) {
    clearInterval(quizTimerInterval);
    quizTimerInterval = null;
  }
  if (quizUnlockInterval) {
    clearInterval(quizUnlockInterval);
    quizUnlockInterval = null;
  }
}

function preventBackgroundTouchMove(e) {
  const modalEl = document.getElementById('quizModal');
  if (!modalEl || modalEl.classList.contains('hidden')) return;
  if (e.target === modalEl) {
    e.preventDefault();
    return;
  }
  // Taps/leichte Fingerbewegungen auf Antwort-Buttons niemals als TouchMove wegblockieren!
  if (e.target.closest?.('button')) return;

  const card = modalEl.firstElementChild;
  if (card && card.scrollHeight <= card.clientHeight) {
    e.preventDefault();
  }
}

function setQuizScrollLock(locked) {
  document.body.classList.toggle('modal-scroll-locked', locked);
  document.documentElement.classList.toggle('modal-scroll-locked', locked);
  if (locked) {
    document.addEventListener('touchmove', preventBackgroundTouchMove, { passive: false });
  } else {
    document.removeEventListener('touchmove', preventBackgroundTouchMove);
  }
}

let quizContinueOriginalParent = null;
let quizContinueNextSibling = null;

function promoteQuizContinueButton(isSuccess = true) {
  const btn = document.getElementById('btnContinueQuiz');
  const qText = document.getElementById('quizQuestionText');
  if (!btn) return;

  if (!quizContinueOriginalParent && btn.parentElement) {
    quizContinueOriginalParent = btn.parentElement;
    quizContinueNextSibling = btn.nextSibling;
  }

  // Direkt ÜBER den Fragetext setzen!
  if (qText && qText.parentElement) {
    qText.parentElement.insertBefore(btn, qText);
  }

  btn.className = isSuccess
    ? 'w-full mb-3 py-3.5 px-5 rounded-xl bg-gradient-to-r from-emerald-400 via-amber-300 to-emerald-400 hover:brightness-110 text-slate-950 font-extrabold text-sm sm:text-base tracking-wide border-2 border-white shadow-[0_0_22px_rgba(52,211,153,0.85)] animate-pulse flex items-center justify-center gap-2 cursor-pointer transition'
    : 'w-full mb-3 py-3.5 px-5 rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 hover:brightness-110 text-slate-950 font-extrabold text-sm sm:text-base tracking-wide border-2 border-amber-100 shadow-[0_0_18px_rgba(251,191,36,0.7)] animate-pulse flex items-center justify-center gap-2 cursor-pointer transition';

  btn.innerHTML = isSuccess
    ? '<span>✅</span><span>RICHTIG! WEITER ZUM SPIEL ▶</span>'
    : '<span>⚔️</span><span>VERSTANDEN – WEITER ▶</span>';

  btn.classList.remove('hidden');

  // Auf dem Handy sicherstellen, dass der obere Bereich mit dem blinkenden Button sofort sichtbar ist
  const modalCard = document.getElementById('quizModal')?.firstElementChild;
  if (modalCard) modalCard.scrollTop = 0;
}

function resetQuizContinueButton() {
  const btn = document.getElementById('btnContinueQuiz');
  if (!btn) return;
  btn.classList.add('hidden');
  if (quizContinueOriginalParent) {
    if (quizContinueNextSibling && quizContinueNextSibling.parentNode === quizContinueOriginalParent) {
      quizContinueOriginalParent.insertBefore(btn, quizContinueNextSibling);
    } else {
      quizContinueOriginalParent.appendChild(btn);
    }
  }
}

function openDungeonQuiz({ title, lockKey = null, spriteCanvas, timeLimitSec = 0, bossPhaseLabel = '', lockCancel = false, onSuccess, onFail, onCancel }) {
  clearQuizTimer();
  if (typeof resetTouchJoystick === 'function') resetTouchJoystick();
  GS.paused = true;
  MusicEngine.setDucked(true);
  SoundFX.interact();

  let qObj;
  if (lockKey && GS.lockedQuestions?.[lockKey]) {
    qObj = GS.lockedQuestions[lockKey];
  } else {
    qObj = nextQuestion();
    if (lockKey && GS.lockedQuestions) GS.lockedQuestions[lockKey] = qObj;
  }
  const opts = shuffle(qObj.options.map((t, i) => ({ text: t, isCorrect: i === qObj.correct })));

  activeQuiz = {
    qObj,
    opts,
    lockKey,
    answered: false,
    inputLocked: true, // 5 Sekunden Antwortsperre gegen versehentliche Angriffs-Taps!
    hintUsed: false,
    wasCorrect: false,
    onSuccess,
    onFail,
    onCancel
  };

  const ic = document.getElementById('quizIconCanvas').getContext('2d');
  ic.imageSmoothingEnabled = false;
  ic.clearRect(0, 0, 48, 48);
  if (spriteCanvas) ic.drawImage(spriteCanvas, 4, 4, 40, 40);

  document.getElementById('quizActionTitle').textContent = title;
  const totalQ = WORLD_CONTENT[GS.worldId].questions.length;
  const stepN = GS.isBossDungeon ? 5 : Math.min(5, (GS.subConfig?.index ?? 0) + 1);
  const poolCap = Math.min(totalQ, Math.round((totalQ / 5) * stepN));
  document.getElementById('quizTopicLabel').textContent =
    `${WORLD_CONTENT[GS.worldId].title} • 📚 Pool: ${poolCap}/${totalQ}`;
  document.getElementById('quizQuestionText').textContent = qObj.q;
  document.getElementById('quizHintBox').classList.add('hidden');
  document.getElementById('quizFeedbackBox').classList.add('hidden');
  resetQuizContinueButton();
  document.getElementById('btnCancelQuiz').classList.toggle('hidden', Boolean(lockCancel));

  // Sichtbarer 5-Sekunden-Leseschutz über den Antworten
  const cont = document.getElementById('quizOptionsContainer');
  cont.innerHTML = '';

  const optionBtns = [];
  ['A', 'B', 'C', 'D'].forEach((letter, idx) => {
    const b = document.createElement('button');
    b.disabled = true;
    b.className = 'quiz-option w-full p-3 flex items-start gap-3 text-xs sm:text-sm text-slate-100 opacity-50 cursor-not-allowed';
    b.innerHTML = `<span class="font-pixel text-[10px] px-2 py-1 rounded bg-slate-800 border border-slate-600 text-amber-300">${letter}</span><span>${opts[idx].text}</span>`;
    b.onclick = () => {
      if (!activeQuiz || activeQuiz.inputLocked) return;
      answerQuiz(idx, false);
    };
    cont.appendChild(b);
    optionBtns.push(b);
  });

  // Sichtbarer 5-Sekunden-Leseschutz UNTER den Antworten -> kein Hochrutschen beim Verschwinden!
  const lockNotice = document.createElement('div');
  lockNotice.id = 'quizCooldownNotice';
  lockNotice.className = 'mt-1 bg-amber-950/80 border border-amber-400/50 text-amber-200 rounded-lg px-3 py-2 text-xs font-bold flex items-center justify-between';
  lockNotice.innerHTML = `<span>⏳ Erst in Ruhe lesen – Antworten gesperrt …</span><span id="quizCooldownSec" class="font-mono text-amber-300">${QUIZ_ANSWER_COOLDOWN_SEC}s</span>`;
  cont.appendChild(lockNotice);

  // 5-Sekunden-Countdown mit ECHTER Systemzeit (immun gegen Browser-Throttling!)
  const unlockDeadlineMs = performance.now() + QUIZ_ANSWER_COOLDOWN_SEC * 1000;

  const unlockAnswersNow = () => {
    if (!activeQuiz || !activeQuiz.inputLocked) return;
    if (quizUnlockInterval) {
      clearInterval(quizUnlockInterval);
      quizUnlockInterval = null;
    }
    activeQuiz.inputLocked = false;
    activeQuiz.unlockedAtMs = performance.now();
    document.getElementById('quizCooldownNotice')?.remove();
    optionBtns.forEach(b => {
      if (!b.classList.contains('eliminated') && !activeQuiz.answered) {
        b.disabled = false;
        b.style.pointerEvents = 'auto';
        b.classList.remove('opacity-50', 'cursor-not-allowed');
      }
    });
  };

  quizUnlockInterval = setInterval(() => {
    if (!activeQuiz || activeQuiz.answered) {
      clearInterval(quizUnlockInterval);
      quizUnlockInterval = null;
      return;
    }
    const remMs = unlockDeadlineMs - performance.now();
    const secEl = document.getElementById('quizCooldownSec');
    if (remMs > 50) {
      if (secEl) secEl.textContent = `${Math.ceil(remMs / 1000)}s`;
    } else {
      unlockAnswersNow();
    }
  }, 100);

  const timerBox = document.getElementById('quizTimerBox');
  const timerText = document.getElementById('quizTimerText');
  const timerBar = document.getElementById('quizTimerBar');
  const phaseBadge = document.getElementById('quizBossPhaseBadge');

  if (timeLimitSec > 0 && timerBox) {
    timerBox.classList.remove('hidden');
    const petTimeSec = (GS.activePetId === 'pet_griffin' ? 15 : 0) + (GS.activePetId === 'pet_lumina' ? 10 : 0);
    const gearAndWeeklyPetSec = GS.heroStats?.bossTimeSec || 0;
    const baseTimeSec = (GS.isBossDungeon ? 30 : 45) + petTimeSec + gearAndWeeklyPetSec;
    let remainingMs = timeLimitSec * 1000;
    let totalMs = remainingMs;
    let lastTickMs = performance.now();

    const renderTimer = () => {
      const sec = Math.ceil(remainingMs / 1000);
      const pct = Math.max(0, Math.min(100, (remainingMs / totalMs) * 100));
      const hgCount = playerState.worldsData[GS.worldId].potions.potion_hourglass || 0;

      if (!GS.hourglassActive && hgCount > 0) {
        phaseBadge.innerHTML = `${bossPhaseLabel} <button id="btn-quiz-hourglass" class="ml-2 px-2 py-0.5 rounded bg-indigo-600 hover:bg-indigo-500 text-white font-sans font-bold text-[10px]">⏳ Zeit verdoppeln (${hgCount}x)</button>`;
        const qHgBtn = document.getElementById('btn-quiz-hourglass');
        if (qHgBtn) {
          qHgBtn.onclick = (e) => {
            e.stopPropagation();
            if (consumePotion(GS.worldId, 'potion_hourglass')) {
              GS.hourglassActive = true;
              remainingMs += baseTimeSec * 1000;
              totalMs = baseTimeSec * 2 * 1000;
              SoundFX.secret();
              updateDungeonHUD();
              renderTimer();
            }
          };
        }
      } else {
        phaseBadge.textContent = bossPhaseLabel || '⚔️ BOSS-PRÜFUNG';
      }

      const waitTag = activeQuiz?.inputLocked ? ' (startet nach Lesezeit)' : '';
      const bonusTag = GS.hourglassActive ? ` (⏳ ${baseTimeSec * 2}s-Modus!)` : '';
      timerText.textContent = `⏱️ ${sec}s${bonusTag}${waitTag}`;
      timerBar.style.width = `${pct}%`;
      if (sec <= 10 && !activeQuiz?.inputLocked) {
        timerBar.className = 'bg-rose-500 h-full transition-all duration-150';
        timerText.className = 'text-rose-400 font-mono text-xs sm:text-sm animate-pulse';
      } else {
        timerBar.className = 'bg-amber-400 h-full transition-all duration-150';
        timerText.className = 'text-amber-300 font-mono text-xs sm:text-sm';
      }
    };

    renderTimer();
    quizTimerInterval = setInterval(() => {
      if (!activeQuiz || activeQuiz.answered) {
        clearQuizTimer();
        return;
      }
      const now = performance.now();
      // Sicherheitsnetz: Falls der Unlock-Timer gedrosselt wurde, hier sofort mit entsperren!
      if (activeQuiz.inputLocked && now >= unlockDeadlineMs) {
        unlockAnswersNow();
      }
      if (activeQuiz.inputLocked) {
        lastTickMs = now;
        renderTimer();
        return;
      }
      const dt = Math.min(1000, Math.max(0, now - lastTickMs));
      lastTickMs = now;
      remainingMs -= dt;
      if (remainingMs <= 0) {
        remainingMs = 0;
        renderTimer();
        clearQuizTimer();
        answerQuiz(-1, true);
      } else {
        renderTimer();
      }
    }, 100);
  } else if (timerBox) {
    timerBox.classList.add('hidden');
  }

  refreshQuizHeader();
  setQuizScrollLock(true);
  document.getElementById('quizModal').classList.remove('hidden');
}

function refreshQuizHeader() {
  document.getElementById('quizHeartsDisplay').textContent = '❤️'.repeat(GS.hearts) + '🖤'.repeat(GS.maxHearts - GS.hearts);
  document.getElementById('quizManaDisplay').textContent = '💧'.repeat(GS.mana) + '⚪'.repeat(GS.maxMana - GS.mana);

  const manaBtn = document.getElementById('btnUseMana');
  manaBtn.disabled = GS.mana <= 0 || activeQuiz.hintUsed || activeQuiz.answered;

  // Goldener "Schriftrolle der Weisheit"-Button direkt neben dem Mana-Button!
  let scrollBtn = document.getElementById('btnUseScroll');
  if (!scrollBtn && manaBtn && manaBtn.parentElement) {
    // Falls der Eltern-Container noch kein Flex-Row für 2 Buttons nebeneinander hat, sauber einwickeln
    manaBtn.parentElement.classList.add('flex', 'flex-wrap', 'items-center', 'gap-2');
    scrollBtn = document.createElement('button');
    scrollBtn.id = 'btnUseScroll';
    scrollBtn.type = 'button';
    scrollBtn.onclick = () => useScrollInQuiz();
    manaBtn.insertAdjacentElement('afterend', scrollBtn);
  }

  if (scrollBtn) {
    const scrollCount = playerState.worldsData[GS.worldId]?.potions?.potion_scroll || 0;
    const alreadyUsed = GS.scrollUsedInRun;
    const canUse = scrollCount > 0 && !alreadyUsed && !activeQuiz?.answered;

    // Button nur zeigen, wenn man Schriftrollen besitzt ODER in diesem Lauf schon eine benutzt hat
    if (scrollCount <= 0 && !alreadyUsed) {
      scrollBtn.classList.add('hidden');
    } else {
      scrollBtn.classList.remove('hidden');
      scrollBtn.disabled = !canUse;
      scrollBtn.className = `px-3 py-1.5 rounded-lg font-extrabold text-xs border flex items-center gap-1.5 transition ${
        canUse
          ? 'bg-amber-500 hover:bg-amber-400 text-slate-950 border-amber-300 shadow-[0_0_12px_rgba(251,191,36,0.35)] cursor-pointer'
          : 'bg-slate-800/80 text-slate-500 border-slate-700 cursor-not-allowed'
      }`;
      scrollBtn.innerHTML = alreadyUsed
        ? `📜 <span>1/1 genutzt (Level-Limit)</span>`
        : `${spriteImg('icon_scroll', '📜', 'w-4 h-4')}<span>Frage lösen (${scrollCount}x)</span>`;
    }
  }
}

function useScrollInQuiz() {
  if (!GS || !activeQuiz || activeQuiz.answered || GS.scrollUsedInRun) return;
  const scrollCount = playerState.worldsData[GS.worldId]?.potions?.potion_scroll || 0;
  if (scrollCount <= 0) return;

  if (!consumePotion(GS.worldId, 'potion_scroll')) return;

  // Timer & 5s-Lesesperre sofort aufheben und 1x-Level-Limit setzen
  clearQuizTimer();
  activeQuiz.inputLocked = false;
  document.getElementById('quizCooldownNotice')?.remove();

  GS.scrollUsedInRun = true;
  activeQuiz.answered = true;
  if (activeQuiz.unlockedAtMs) {
    GS.totalAnswerTimeMs = (GS.totalAnswerTimeMs || 0) + Math.max(0, performance.now() - activeQuiz.unlockedAtMs);
    GS.answeredQuestionsCount = (GS.answeredQuestionsCount || 0) + 1;
  }
  activeQuiz.wasCorrect = true;
  if (activeQuiz.lockKey && GS.lockedQuestions) delete GS.lockedQuestions[activeQuiz.lockKey];
  showToast(`Merksatz: ${activeQuiz.qObj.explanation}`, '📜');

  SoundFX.secret();

  const btns = document.querySelectorAll('#quizOptionsContainer .quiz-option');
  btns.forEach((b, i) => {
    b.disabled = true;
    b.classList.remove('opacity-50', 'cursor-not-allowed');
    if (activeQuiz.opts[i].isCorrect) b.classList.add('correct');
  });

  const fb = document.getElementById('quizFeedbackBox');
  const fbTitle = document.getElementById('quizFeedbackTitle');
  document.getElementById('quizFeedbackExplanation').textContent = activeQuiz.qObj.explanation;

  fb.className = 'rounded-lg p-3.5 mb-4 border-2 bg-amber-950/85 border-amber-400 text-amber-100 text-xs sm:text-sm';
  fbTitle.textContent = '📜 SCHRIFTROLLE DER WEISHEIT EINGESETZT! (Lösung & Merksatz enthüllt • 1/1 im Level genutzt)';

  fb.classList.remove('hidden');
  document.getElementById('btnCancelQuiz').classList.add('hidden');
  promoteQuizContinueButton(true);
  refreshQuizHeader();
  updateDungeonHUD();
}

function answerQuiz(idx, timedOut = false) {
  if (!activeQuiz || activeQuiz.answered) return;
  if (!timedOut && activeQuiz.inputLocked) return;
  document.getElementById('quizCooldownNotice')?.remove();

  clearQuizTimer();
  activeQuiz.answered = true;
  if (activeQuiz.lockKey && GS.lockedQuestions) delete GS.lockedQuestions[activeQuiz.lockKey];
  if (activeQuiz.qObj?.explanation) {
    showToast(`Merksatz: ${activeQuiz.qObj.explanation}`, '📘');
  }

  const btns = document.querySelectorAll('#quizOptionsContainer .quiz-option');
  btns.forEach((b, i) => {
    b.disabled = true;
    if (activeQuiz.opts[i].isCorrect) b.classList.add('correct');
  });

  const fb = document.getElementById('quizFeedbackBox');
  const fbTitle = document.getElementById('quizFeedbackTitle');
  document.getElementById('quizFeedbackExplanation').textContent = activeQuiz.qObj.explanation;

  if (!timedOut && idx >= 0 && activeQuiz.opts[idx].isCorrect) {
    SoundFX.correct();
    activeQuiz.wasCorrect = true;
    GS.streak += 1;
    GS.maxStreak = Math.max(GS.maxStreak || 0, GS.streak);
    let streakGain = GS.streak >= 2 ? Math.min(8, GS.streak * 2) : 2;
    if (GS.hasStreakRing && GS.streak >= 2) streakGain += 2;
    if (GS.activePetId === 'pet_griffin') streakGain += 1;
    streakGain += (GS.heroStats?.flatGemBonus || 0);
    if (GS.streak >= 2) streakGain += (GS.heroStats?.streakGemBonus || 0);
    const res = awardRubies(streakGain, GS.worldId);
    const gemMeta = getWorldGemMeta(GS.worldId);
    GS.rubiesEarnedInRun += res.finalAmount;
    let diamondBonusTxt = '';
    let earnedDiamondNow = 0;
    if (GS.streak > 0 && GS.streak % 5 === 0) {
      awardDiamonds(1);
      earnedDiamondNow = 1;
      GS.diamondsEarnedInRun = (GS.diamondsEarnedInRun || 0) + 1;
      diamondBonusTxt = ' • 💎 +1 Akademie-Diamant (5er-Serie!)';
    }
    GS.pendingRubyPopup = {
      amount: res.finalAmount,
      doubled: res.doubled,
      diamonds: earnedDiamondNow
    };

    fb.className = 'rounded-lg p-3.5 mb-4 border-2 bg-emerald-950/85 border-emerald-400 text-emerald-100 text-xs sm:text-sm';
    fbTitle.textContent = `✅ RICHTIG! (Serie ${GS.streak}x -> +${res.finalAmount} ${gemMeta.name}${diamondBonusTxt})`;
  } else {
    if (idx >= 0 && btns[idx]) btns[idx].classList.add('wrong');
    activeQuiz.wasCorrect = false;
    GS.wrongAnswers += 1;
    if (GS.streakGuardsLeft > 0 && GS.streak > 0) {
      GS.streakGuardsLeft -= 1;
      showToast(`🐾 Serien-Schutz hat deine ${GS.streak}× Antwortserie gerettet!`, '🛡️');
    } else {
      GS.streak = 0;
    }
    fb.className = 'rounded-lg p-3.5 mb-4 border-2 bg-red-950/85 border-red-400 text-red-100 text-xs sm:text-sm';
    fbTitle.textContent = timedOut ? '⏰ ZEIT ABGELAUFEN! Der Boss schlägt zu!' : '❌ LEIDER FALSCH!';
  }

  fb.classList.remove('hidden');
  document.getElementById('btnCancelQuiz').classList.add('hidden');
  promoteQuizContinueButton(activeQuiz.wasCorrect);
  updateDungeonHUD();
}

/* ================= 8. BEWEGUNG, HAUS-BETRETEN, TORE & KAMPF ================= */
function curRoom() {
  if (!GS.inInterior) return GS.rooms[GS.currentRoomId];
  if (GS.activeInteriorKind === 'tent') {
    if (!GS.tentRoom) GS.tentRoom = buildTentInteriorRoom();
    return GS.tentRoom;
  }
  if (!GS.interiorRoom) GS.interiorRoom = buildHouseInteriorRoom();
  return GS.interiorRoom;
}

function isSolid(room, tx, ty) {
  if (tx < 0 || ty < 0 || tx >= ROOM_TILES || ty >= ROOM_TILES) return true;
  if (room.isInterior) {
    if (['.', 'W', 'M'].includes(room.tiles[ty][tx])) return true;
    if (room.mapChest && room.mapChest.tx === tx && room.mapChest.ty === ty) return true;
    if (room.mapChest && room.mapChest.tx === tx && room.mapChest.ty === ty) return true;
    if (room.mapNpc && room.mapNpc.tx === tx && room.mapNpc.ty === ty) return true;
    return false;
  }
  // 'S' = Marktstand, 'H' = Haus (nur das Türfeld ist per Nähe betretbar)
  if (['T', 'A', 'R', 'B', 'W', 'Z', 'H', 'S', 'K', 'M', 'L', 'U'].includes(room.tiles[ty][tx])) return true;
  if (room.chest && room.chest.tx === tx && room.chest.ty === ty) return true;
  return false;
}

function canMove(room, px, py) {
  if (!room.isInterior && room.id === GS.finalRoomId && GS.victoryChest) {
    const vc = GS.victoryChest;
    // Solide 30x26-Box um die Truhe (inkl. Questens Fuß-Ausdehnung -> kein Hineinlaufen von allen 4 Seiten!)
    if (Math.abs(px - vc.x) < 23 && (py + 10) > (vc.y - 12) && (py + 1) < (vc.y + 14)) {
      return false;
    }
  }
  const rx = 7.5;
  const footTop = py + 1;
  const footBottom = py + 10;
  return [
    [px - rx, footTop],
    [px + rx, footTop],
    [px - rx, footBottom],
    [px + rx, footBottom]
  ].every(([cx, cy]) => !isSolid(room, Math.floor(cx / TILE_SIZE), Math.floor(cy / TILE_SIZE)));
}

// Betreten & Verlassen des Hauses / der Gelehrten-Nebenkammer!
function enterInteriorBuilding(returnX, returnY, kind = 'house') {
  const p = GS.player;
  SoundFX.door();
  GS.returnPos = { x: returnX, y: returnY };
  GS.inInterior = true;
  GS.activeInteriorKind = kind;
  MusicEngine.playTrack('interior');
  GS.projectiles = [];
  GS.enemyProjectiles = [];
  p.x = 6 * 32 + 16;
  p.y = 8 * 32 + 20;
  p.gateCooldown = 25;
  if (GS.petCompanion) {
    GS.petCompanion.x = p.x - 20;
    GS.petCompanion.y = p.y + 6;
  }
  if (kind === 'tent') {
    showToast('⛺ Händlerzelt: Sprich oben mit den 3 Händlern über [E]!', '⛺');
  } else {
    showToast(
      GS.hasMap ? '🏠 Kartographen-Stube' : '🗺️ Kaufe die Karte beim Kartographen oder löse die Truhen-Frage!',
      '🏠'
    );
  }
  updateDungeonHUD();
}

function exitInteriorBuilding() {
  const p = GS.player;
  SoundFX.door();
  GS.inInterior = false;
  MusicEngine.playWorldTheme(GS.worldId, GS.isBossDungeon);
  GS.projectiles = [];
  GS.enemyProjectiles = [];
  if (GS.returnPos) {
    p.x = GS.returnPos.x;
    p.y = GS.returnPos.y;
  } else {
    p.x = 6 * 32 + 16;
    p.y = 6 * 32 + 16;
  }
  p.gateCooldown = 25;
  if (GS.petCompanion) {
    GS.petCompanion.x = p.x - 18;
    GS.petCompanion.y = p.y + 6;
  }
  updateDungeonHUD();
}

function moveThroughGate(dirKey, targetRoomId) {
  const p = GS.player;
  const midPx = 6 * TILE_SIZE + 16;
  GS.currentRoomId = targetRoomId;
  GS.rooms[targetRoomId].visited = true;
  const targetEnemy = GS.rooms[targetRoomId].enemy;
  if (targetEnemy && !targetEnemy.defeated) {
    targetEnemy.x = midPx;
    targetEnemy.y = midPx;
    targetEnemy.attackTimer = 0;
    targetEnemy.attackCooldown = Math.max(targetEnemy.attackCooldown || 0, 45);
  }
  GS.projectiles = [];
  GS.enemyProjectiles = [];
  if (dirKey === 'N') { p.x = midPx; p.y = TILE_SIZE * (ROOM_TILES - 1.9); }
  if (dirKey === 'S') { p.x = midPx; p.y = TILE_SIZE * 1.9; }
  if (dirKey === 'W') { p.x = TILE_SIZE * (ROOM_TILES - 1.9); p.y = midPx; }
  if (dirKey === 'E') { p.x = TILE_SIZE * 1.9; p.y = midPx; }
  p.gateCooldown = 22;
  p.invulnTimer = Math.max(p.invulnTimer, 45);

  if (GS.petCompanion) {
    GS.petCompanion.x = p.x + (p.facing === 'right' ? -22 : 22);
    GS.petCompanion.y = p.y + 6;
    GS.petCompanion.facing = p.facing;
  }
  updateDungeonHUD();
}

function checkGateAndDoors() {
  const p = GS.player;
  if (p.gateCooldown > 0) return;
  const room = curRoom();
  const tx = Math.floor(p.x / TILE_SIZE);
  const ty = Math.floor((p.y + 6) / TILE_SIZE);

  // 1. IM HAUS / NEBENKAMMER: Läuft man unten auf die Fußmatte ('E'), geht es wieder nach draußen!
  if (room.isInterior) {
    if (room.tiles[ty]?.[tx] === 'E' || p.y > 9.45 * 32) {
      exitInteriorBuilding();
    }
    return;
  }

  // 2. DRAUSSEN AM FACHWERKHAUS: Läuft man von unten direkt gegen die rote/blaue Haustür (x=3, y=4 nach oben), betritt man das Haus!
  if (room.house) {
    const doorPx = room.house.doorTx * 32 + 16; // x=3 -> 112
    const doorPy = room.house.doorTy * 32 + 6;  // direkt an der Türschwelle y=4
    if (Math.abs(p.x - doorPx) < 15 && p.y <= doorPy && (keys['ArrowUp'] || keys['KeyW'] || touchDirs.up)) {
      enterInteriorBuilding(doorPx, room.house.doorTy * 32 + 20);
      return;
    }
  }

  if (room.tent) {
    const tentDoorPx = 10 * 32; // Mitte vor dem 2x2-Zelt (x=9..10)
    const tentDoorPy = 4 * 32 + 8;
    if (Math.abs(p.x - tentDoorPx) < 22 && p.y <= tentDoorPy && (keys['ArrowUp'] || keys['KeyW'] || touchDirs.up)) {
      enterInteriorBuilding(tentDoorPx, 4 * 32 + 22, 'tent');
      return;
    }
  }

  // 3. IM BOSS-DUNGEON: Begehbare Gelehrten-Nebenkammer oben links ('C' auf x=2, y=0)
  if (room.sideDoor) {
    const sdPx = room.sideDoor.tx * 32 + 16;
    if (Math.abs(p.x - sdPx) < 16 && p.y < 1.35 * 32) {
      enterInteriorBuilding(sdPx, 1.85 * 32);
      return;
    }
  }

  // 4. Normale Raum-Übergänge ('D')
  const centerTy = Math.floor(p.y / TILE_SIZE);
  if (room.tiles[centerTy]?.[tx] !== 'D') return;

  let dirKey = centerTy === 0 ? 'N' : centerTy === ROOM_TILES - 1 ? 'S' : tx === 0 ? 'W' : tx === ROOM_TILES - 1 ? 'E' : null;
  const targetId = dirKey ? room.doors[dirKey] : undefined;
  if (targetId === undefined) return;

  const eKey = edgeKey(room.id, targetId);
  if (GS.unlockedEdges.has(eKey)) {
    SoundFX.step();
    moveThroughGate(dirKey, targetId);
    return;
  }

  const pullback = () => {
    const midPx = 6 * TILE_SIZE + 16;
    if (dirKey === 'N') { p.x = midPx; p.y = TILE_SIZE * 1.6; }
    if (dirKey === 'S') { p.x = midPx; p.y = TILE_SIZE * (ROOM_TILES - 2.6); }
    if (dirKey === 'W') { p.x = TILE_SIZE * 1.6; p.y = midPx; }
    if (dirKey === 'E') { p.x = TILE_SIZE * (ROOM_TILES - 2.6); p.y = midPx; }
    p.gateCooldown = 22;
  };

  const dtype = GS.doorTypes[eKey];

  if (GS.isBossDungeon) {
    if (dtype === 'secret') {
      SoundFX.secret();
      openDungeonQuiz({
        title: '✨ Geheime Scheinwand entdeckt! Durchschreiten?',
        lockKey: `gate_${eKey}`,
        spriteCanvas: CutSprites.dg_wall_moss || CutSprites.gate_open,
        onSuccess: () => {
          GS.unlockedEdges.add(eKey);
          SoundFX.secret();
          moveThroughGate(dirKey, targetId);
          showToast('✨ Geheimgang geöffnet! Du hast die versteckte Kammer gefunden!', '🕵️');
        },
        onFail: () => {
          pullback();
          damagePlayer('Die magische Illusion stößt dich zurück (-1 Herz)!', { ignoreInvuln: true, knockFromX: null, knockFromY: null });
        },
        onCancel: pullback
      });
      return;
    }

    if (dtype === 'boss') {
      if (!GS.hasBossKey) {
        pullback();
        SoundFX.wrong();
        showToast('🔒 Schweres Boss-Tor! Finde zuerst den GOLDENEN BOSS-SCHLÜSSEL!', '🗝️');
        return;
      }
      openDungeonQuiz({
        title: '🏆 Boss-Tor mit Goldenem Boss-Schlüssel öffnen!',
        spriteCanvas: CutSprites.key_golden,
        onSuccess: () => {
          GS.unlockedEdges.add(eKey);
          moveThroughGate(dirKey, targetId);
          showToast('⚡ Das Boss-Tor schwingt auf – mach dich bereit!', '⚔️');
        },
        onFail: () => {
          pullback();
          damagePlayer('Das Boss-Siegel blitzt auf (-1 Herz)!', { ignoreInvuln: true, knockFromX: null, knockFromY: null });
        },
        onCancel: pullback
      });
      return;
    }

    if (dtype === 'iron') {
      if (GS.ironKeys <= 0) {
        pullback();
        SoundFX.wrong();
        showToast('🔒 Verschlossenes Kerkertor! Du brauchst einen EISENSCHLÜSSEL aus einer Truhe!', '🗝️');
        return;
      }
      openDungeonQuiz({
        title: '🗝️ Verschlossenes Tor mit Eisenschlüssel öffnen',
        lockKey: `gate_${eKey}`,
        spriteCanvas: CutSprites.key_iron,
        onSuccess: () => {
          GS.ironKeys = Math.max(0, GS.ironKeys - 1);
          GS.unlockedEdges.add(eKey);
          moveThroughGate(dirKey, targetId);
          showToast('Eisenschlüssel eingesetzt – das Tor bleibt jetzt offen!', '🔓');
        },
        onFail: () => {
          pullback();
          damagePlayer('Schloss-Falle ausgelöst (-1 Herz)! Dein Schlüssel bleibt erhalten.', { ignoreInvuln: true, knockFromX: null, knockFromY: null });
        },
        onCancel: pullback
      });
      return;
    }
  }

  const bMeta = WORLD_BIOME_META[GS.worldId] || WORLD_BIOME_META[1];
  const theme = CutSprites.worldThemes?.[GS.worldId] || CutSprites.worldThemes?.[1];
  openDungeonQuiz({
    title: bMeta.quizTitle,
    lockKey: `gate_${eKey}`,
    spriteCanvas: theme?.barrierLocked || CutSprites.ow_barrier_locked,
    onSuccess: () => {
      GS.unlockedEdges.add(eKey);
      moveThroughGate(dirKey, targetId);
      showToast(bMeta.quizOk, '✨');
    },
    onFail: () => {
      pullback();
      damagePlayer(bMeta.quizFail, { ignoreInvuln: true, knockFromX: null, knockFromY: null });
    },
    onCancel: pullback
  });
}

const ENEMY_QUIZ_COOLDOWN_TICKS = 300; // 5,0 Sekunden bei 60 FPS

function triggerEnemyEncounter(room, en) {
  if (!GS || !GS.active || GS.ending || en.defeated) return;
  const p = GS.player;
  const def = ENEMY_DEFS[en.type];
  const enemyName = getEnemyDisplayName(en.type, GS.worldId);

  // NEU: 5-Sekunden-Cooldown prüfen!
  if (en.quizCooldown > 0) {
    const secLeft = Math.ceil(en.quizCooldown / 60);
    SoundFX.clank();
    showToast(`${enemyName} sammelt Energie – nächste Frage in ${secLeft}s möglich!`, '⏳');
    return;
  }

  if (!GS.isBossDungeon) {
    if (def.isEndGuard) {
      if (GS.inventory.size < GS.activeItems.length) {
        SoundFX.clank();
        en.attackTimer = en.attackDuration;
        en.attackDealtHit = true;
        damagePlayer(`${enemyName} ist immun! Sammle erst ALLE ${GS.activeItems.length} Artefakte (-1 ❤️)!`, {
          ignoreInvuln: false, knockFromX: en.x, knockFromY: en.y
        });
        return;
      }
    } else {
      const reqWeapon = GS.activeItems.find(i => i.target === en.type);
      if (reqWeapon && GS.equippedWeaponId !== reqWeapon.id) {
        SoundFX.clank();
        if (GS.inventory.has(reqWeapon.id)) {
          const idx = GS.activeItems.findIndex(i => i.id === reqWeapon.id) + 1;
          showToast(`Abgeprallt! Wähle rechts [${idx}] ${reqWeapon.short} gegen ${enemyName} aus!`, '🔄');
        } else {
          en.attackTimer = en.attackDuration;
          en.attackDealtHit = true;
          damagePlayer(`${enemyName} kontert! Dir fehlt noch [${reqWeapon.short}] aus einer Truhe (-1 ❤️)!`, {
            ignoreInvuln: false, knockFromX: en.x, knockFromY: en.y
          });
        }
        return;
      }
    }
  }

  const isMultiPhaseBoss = en.maxHp > 1;
  if (isMultiPhaseBoss) MusicEngine.playTrack('boss');
  const currentTaskNum = (en.maxHp - en.hp) + 1;
  // In triggerEnemyEncounter:
  const coonBonusSec = GS.activePetId === 'pet_griffin' ? 15 : 0;
  const petTimeSec = (GS.activePetId === 'pet_griffin' ? 15 : 0) + (GS.activePetId === 'pet_lumina' ? 10 : 0);
  const gearAndWeeklyPetSec = GS.heroStats?.bossTimeSec || 0;
  const baseBossSec = (GS.isBossDungeon ? 30 : 45) + petTimeSec + gearAndWeeklyPetSec;
  const bossTimeLimit = isMultiPhaseBoss ? (GS.hourglassActive ? baseBossSec * 2 : baseBossSec) : 0;

  openDungeonQuiz({
    title: isMultiPhaseBoss
      ? `${enemyName} – Phase ${currentTaskNum} von ${en.maxHp}!`
      : `${enemyName} mit ${GS.isBossDungeon ? 'Schwert' : (GS.activeItems.find(i => i.id === GS.equippedWeaponId)?.short || 'Artefakt')} besiegen!`,
    lockKey: `enemy_${room.id}_hp_${en.hp}`,
    spriteCanvas: getEnemyIconCanvas(en.type, GS.worldId),
    timeLimitSec: bossTimeLimit,
    bossPhaseLabel: GS.isBossDungeon
      ? `⚔️ BOSS-AUFGABE ${currentTaskNum} / ${en.maxHp}`
      : `👻 WÄCHTER-PRÜFUNG ${currentTaskNum} / ${en.maxHp}`,
    lockCancel: false, // Auch zurückziehen erlaubt – die Frage bleibt dank lockKey exakt dieselbe!
    onSuccess: () => {
      en.hp = Math.max(0, (en.hp || 1) - 1);
      en.hitFlash = 24;
      p.invulnTimer = INVULN_DURATION; // 1 Sekunde Schutz nach dem Quiz

      if (en.hp > 0) {
        const cdTicks = GS.heroStats?.fastEnemyCooldown ? Math.round(ENEMY_QUIZ_COOLDOWN_TICKS * 0.5) : ENEMY_QUIZ_COOLDOWN_TICKS;
        en.quizCooldown = cdTicks;
        en.attackCooldown = 35; // Boss greift nach ~0.6s wieder aktiv an!
        SoundFX.chest();
        showToast(`Volltreffer! ${enemyName} hat noch ${en.hp}/${en.maxHp} Leben (5s Abklingzeit bis zum nächsten Angriff)!`, '⚔️');
        updateDungeonHUD();
        return;
      }

      en.defeated = true;
      if (def.isEndGuard) {
        SoundFX.victory();
        // Physische Welt-Siegestruhe spawnt am Platz des Bosses (leicht versetzt, falls der Held genau dort steht!)
        let cx = Math.round(en.x);
        let cy = Math.round(en.y);
        if (Math.hypot(p.x - cx, p.y - cy) < 36) {
          cy = cy > 208 ? cy - 42 : cy + 42;
        }
        GS.victoryChest = {
          x: cx,
          y: cy,
          tier: `world_${GS.worldId}`,
          opened: false,
          lootRoll: null,
          newlyWonBook: false
        };
        showToast(`🏆 ${enemyName} besiegt! Laufe zur Siegestruhe und öffne sie mit [E]!`, '🎁');
        updateDungeonHUD();
      } else {
        SoundFX.chest();
        // Bevorzuge fehlende Ressource oder einen noch freien Trankplatz im Gürtel
        let dropKind = 'heart';
        if (GS.hearts < GS.maxHearts) dropKind = 'heart';
        else if (GS.mana < GS.maxMana) dropKind = 'mana';
        else if (canCarryMorePotion('potion_heal', 1)) dropKind = 'heart';
        else if (canCarryMorePotion('potion_mana', 1)) dropKind = 'mana';
        else dropKind = Math.random() < 0.5 ? 'heart' : 'mana';

        const potId = dropKind === 'mana' ? 'potion_mana' : 'potion_heal';
        const fitsInBag = canCarryMorePotion(potId, 1);

        room.potions.push({
          tx: Math.max(2, Math.min(10, Math.floor(en.x / 32))),
          ty: Math.max(2, Math.min(10, Math.floor(en.y / 32))),
          kind: dropKind,
          collected: false
        });
        const dropLabel = fitsInBag
          ? (dropKind === 'heart' ? 'Heiltrank (für Rucksack)' : 'Manatrank (für Rucksack)')
          : (dropKind === 'heart' ? 'Sofort-Herz ❤️ (Tasche voll)' : 'Kleine Mana-Phiole 💧 (Tasche voll)');
        showToast(`${enemyName} besiegt! ${dropLabel} gedroppt.`, '⚔️');
        updateDungeonHUD();
      }
    },
    onFail: () => {
      const cdTicks = GS.heroStats?.fastEnemyCooldown ? Math.round(ENEMY_QUIZ_COOLDOWN_TICKS * 0.5) : ENEMY_QUIZ_COOLDOWN_TICKS;
      en.quizCooldown = cdTicks;
      en.attackCooldown = 35; // Gegner/Boss darf sofort nach Ablauf der 1s Unbesiegbarkeit wieder angreifen!
      en.attackTimer = en.attackDuration;
      en.attackDealtHit = true;
      damagePlayer(`${enemyName} trifft dich (-1 Herz)! Vorsicht: Gegner bleibt aktiv!`, {
        ignoreInvuln: true, knockFromX: en.x, knockFromY: en.y
      });
    }, 
    onCancel: () => { p.invulnTimer = Math.max(p.invulnTimer, INVULN_DURATION);}
  });
}

function launchWeaponProjectile(room, p, weaponId) {
  let dirX = p.facing === 'right' ? 1 : -1;
  let dirY = 0;

  if (room.enemy && !room.enemy.defeated) {
    const dx = room.enemy.x - p.x;
    const dy = room.enemy.y - p.y;
    const dist = Math.hypot(dx, dy);
    if (dist < 190) {
      p.facing = dx < 0 ? 'left' : 'right';
      dirX = dx / Math.max(1, dist);
      dirY = dy / Math.max(1, dist);
    }
  }

  const isRanged = weaponId === 'boomerang' || weaponId === 'flamebow';
  SoundFX.shoot();

  GS.projectiles.push({
    weaponId,
    x: p.x + dirX * 14,
    y: p.y - 4 + dirY * 14,
    startX: p.x,
    startY: p.y - 4,
    vx: dirX * (weaponId === 'flamebow' ? 6.2 : weaponId === 'boomerang' ? 4.8 : 3.6),
    vy: dirY * (weaponId === 'flamebow' ? 6.2 : weaponId === 'boomerang' ? 4.8 : 3.6),
    maxDist: isRanged ? 155 : 68,
    returning: false,
    rot: 0,
    age: 0,
    hitTriggered: false
  });
}

function performAction() {
  if (!GS || !GS.active || GS.paused || GS.actionLocked || GS.ending) return;
  const p = GS.player;
  const room = curRoom();

  // SIEGESTRUHE NACH BOSS-/WÄCHTER-KAMPF ÖFFNEN (ohne erneute Quiz-Frage -> zeigt Inhalt & teleportiert danach hinaus!)
  if (!room.isInterior && room.id === GS.finalRoomId && GS.victoryChest && !GS.victoryChest.opened) {
    const vc = GS.victoryChest;
    if (Math.hypot(p.x - vc.x, p.y - vc.y) < 56) {
      p.facing = vc.x < p.x ? 'left' : 'right';
      p.attackTimer = 16;
      vc.opened = true;
      GS.paused = true;
      SoundFX.chest();

      const gemMeta = getWorldGemMeta(GS.worldId);
      const newlyWonBook = GS.subConfig.isBoss ? collectSacredBook(GS.worldId) : false;
      const bookMeta = SACRED_BOOKS[GS.worldId];
      const lootRoll = rollBossChestLoot(GS.worldId, GS.subConfig.index ?? 0, playerState.ownedGear);

      if (lootRoll) {
        if (!lootRoll.isDuplicate) unlockGear(lootRoll.item.id, true);
        else addWorldGems(GS.worldId, lootRoll.duplicateGems);
      }
      vc.lootRoll = lootRoll;
      vc.newlyWonBook = newlyWonBook;
      saveState();
      updateDungeonHUD();

      const openWorldLootAnim = () => {
        if (!lootRoll) {
          finishVictory();
          return;
        }
        playChestOpeningAnimation({
          tier: vc.tier,
          badge: lootRoll.isDuplicate
            ? `🎁 WELT-${GS.worldId}-SCHATZTRUHE`
            : `✨ NEUE ${lootRoll.item.slot === 'weapon' ? 'WAFFE' : 'RELIQUIE'}!`,
          itemHtml: gearIconHtml(lootRoll.item, 'w-14 h-14'),
          title: lootRoll.item.name,
          subtitle: lootRoll.isDuplicate
            ? `Bereits im Inventar → +${lootRoll.duplicateGems} ${gemMeta.name} erhalten!`
            : lootRoll.item.desc,
          isJackpot: GS.subConfig.isBoss || lootRoll.item.rarity === 'legendary' || lootRoll.item.rarity === 'epic',
          soundFX: SoundFX,
          onComplete: () => finishVictory()
        });
      };

      if (newlyWonBook) {
        playChestOpeningAnimation({
          tier: 'academy',
          badge: `📚 HEILIGES BUCH ${GS.worldId} GEBORGEN!`,
          itemHtml: spriteImg(bookMeta.spriteKey, bookMeta.icon, 'w-16 h-16'),
          title: bookMeta.name,
          subtitle: 'Das heilige Buch kehrt auf seinen Sockel in der großen Bibliothek zurück!',
          isJackpot: true,
          soundFX: SoundFX,
          onComplete: openWorldLootAnim
        });
      } else {
        openWorldLootAnim();
      }
      return;
    }
  }

  // A) IM INNENRAUM (HAUS / GELEHRTEN-NEBENKAMMER): Holztruhe mit der Gebietskarte öffnen!
  // A) IM INNENRAUM (HÄNDLERZELT ODER KARTOGRAPHEN-HAUS)
  if (room.isInterior) {
    // 1. Im Händlerzelt: Mit einem der 3 Händler am Tresen sprechen!
    if (room.interiorKind === 'tent' && room.npcs) {
      const nearNpc = room.npcs.find(n => Math.hypot(p.x - n.talkX, p.y - n.talkY) < 46);
      if (nearNpc) {
        openMarketStallModal(nearNpc.kind);
        return;
      }
      return;
    }

    // 2. Im Haus: Mit Kartograph Aurelius sprechen (Karte kaufen)
    if (room.mapNpc) {
      const nx = room.mapNpc.tx * 32 + 16, ny = room.mapNpc.ty * 32 + 16;
      if (Math.hypot(p.x - nx, p.y - ny) < 52) {
        openCartographerModal(room);
        return;
      }
    }

    // 3. Im Haus: Oder die Holztruhe kostenlos per Physik-Frage öffnen (wie bisher)
    if (room.mapChest && !room.mapChest.opened) {
      const cx = room.mapChest.tx * 32 + 16, cy = room.mapChest.ty * 32 + 16;
      if (Math.hypot(p.x - cx, p.y - cy) < 52) {
        p.attackTimer = 18;
        GS.actionLocked = true;
        SoundFX.swing();
        setTimeout(() => {
          if (!GS || !GS.active) return;
          GS.actionLocked = false;
          openDungeonQuiz({
            title: '🗺️ Kartographen-Truhe öffnen',
            lockKey: 'house_map_chest',
            spriteCanvas: CutSprites.chest_wood || CutSprites.icon_map,
            onSuccess: () => {
              room.mapChest.opened = true;
              GS.hasMap = true;
              GS.paused = true;
              updateDungeonHUD();
              playChestOpeningAnimation({
                tier: 'wood',
                badge: 'GEBIETSKARTE ENTDECKT!',
                itemHtml: spriteImg('icon_map', '🗺️', 'w-14 h-14'),
                title: 'Vollständige Gebietskarte!',
                subtitle: 'Auf deiner Minimap sind ab sofort alle Orte, Truhen, Märkte & Wächter sichtbar!',
                soundFX: SoundFX,
                onComplete: () => {
                  if (GS) {
                    GS.paused = false;
                    if (GS.pendingRubyPopup) {
                      const pop = GS.pendingRubyPopup;
                      GS.pendingRubyPopup = null;
                      spawnRubyOverhead(pop.amount, pop.doubled, pop.diamonds || 0);
                    }
                  }
                  updateDungeonHUD();
                }
              });
            },
            onFail: () => damagePlayer('Das alte Holzschloss schnappt zu (-1 Herz)!', { ignoreInvuln: true, knockFromX: cx, knockFromY: cy })
          });
        }, 240);
        return;
      }
    }
    return;
  }

  // B) DRAUSSEN VOR DEM HÄNDLERZELT: Auch mit [E] betretbar!
  if (room.tent) {
    const tentDoorPx = 10 * 32, tentDoorPy = 4 * 32 + 10;
    if (Math.hypot(p.x - tentDoorPx, p.y - tentDoorPy) < 42) {
      enterInteriorBuilding(tentDoorPx, 4 * 32 + 22, 'tent');
      return;
    }
  }

  // C) HAUSTÜR / NEBENKAMMER-TÜR AUCH PER [E] BETRETBAR MACHEN!
  if (room.house) {
    const doorPx = room.house.doorTx * 32 + 16;
    const doorPy = room.house.doorTy * 32 + 8;
    if (Math.hypot(p.x - doorPx, p.y - doorPy) < 34) {
      enterInteriorBuilding(doorPx, room.house.doorTy * 32 + 20);
      return;
    }
  }
  if (room.sideDoor) {
    const sdPx = room.sideDoor.tx * 32 + 16;
    if (Math.hypot(p.x - sdPx, p.y - 24) < 38) {
      enterInteriorBuilding(sdPx, 1.85 * 32);
      return;
    }
  }

  p.attackTimer = 18;
  GS.actionLocked = true;
  SoundFX.swing();

  // 1. Normale Schatztruhe im Level öffnen
  if (room.chest && !room.chest.opened) {
    const cx = room.chest.tx * 32 + 16, cy = room.chest.ty * 32 + 16;
    if (Math.hypot(p.x - cx, p.y - cy) < 50) {
      p.facing = cx < p.x ? 'left' : 'right';
      const targetChest = room.chest;
      const content = targetChest.content;
      const chestSprite = content.isGoldChest ? CutSprites.chest_gold : CutSprites.chest_iron;

      setTimeout(() => {
        if (!GS || !GS.active || GS.ending || targetChest.opened) {
          if (GS) GS.actionLocked = false;
          return;
        }
        GS.actionLocked = false;

        openDungeonQuiz({
          title: content.isGoldChest ? '🌟 Goldene Boss-Truhe knacken!' : 'Schatztruhe öffnen',
          lockKey: 'chest_room_' + room.id,
          spriteCanvas: chestSprite,
          onSuccess: () => {
            targetChest.opened = true;
            GS.paused = true;

            let animData;
            if (content.kind === 'iron_key') {
              GS.ironKeys += 1;
              animData = {
                tier: 'iron',
                badge: 'DUNGEON-SCHLÜSSEL',
                itemHtml: spriteImg('key_iron', '🗝️', 'w-10 h-14'),
                title: '1x Eisenschlüssel',
                subtitle: 'Öffnet eine verschlossene Kerkertür im Dungeon!'
              };
            } else if (content.kind === 'boss_key') {
              GS.hasBossKey = true;
              animData = {
                tier: 'gold',
                badge: '🌟 BOSS-SCHATZ!',
                itemHtml: spriteImg('key_golden', '🔑', 'w-11 h-16'),
                title: 'Goldener Boss-Schlüssel!',
                subtitle: 'Das schwere goldene Tor zum Thronsaal lässt sich jetzt öffnen!',
                isJackpot: true
              };
            } else {
              GS.inventory.add(content.itemId);
              if (!GS.equippedWeaponId) GS.equippedWeaponId = content.itemId;
              const wObj = getOverworldWeapons(GS.worldId).find(w => w.id === content.itemId);
              animData = {
                tier: 'iron',
                badge: 'NEUES ARTEFAKT!',
                itemHtml: spriteImg(wObj?.sprite || 'item_icesword', '⚔️', 'w-14 h-14'),
                title: content.name,
                subtitle: `Wähle es rechts aus, um [${content.targetName}] zu besiegen!`
              };
            }

            playChestOpeningAnimation({
              ...animData,
              soundFX: SoundFX,
              onComplete: () => {
                if (GS) {
                  GS.paused = false;
                  if (GS.pendingRubyPopup) {
                    const pop = GS.pendingRubyPopup;
                    GS.pendingRubyPopup = null;
                    spawnRubyOverhead(pop.amount, pop.doubled, pop.diamonds || 0);
                  }
                }
                updateDungeonHUD();
              }
            });
          },
          onFail: () => damagePlayer('Truhenfalle ausgelöst (-1 Herz)!', { ignoreInvuln: true, knockFromX: cx, knockFromY: cy })
        });
      }, 260);
      return;
    }
  }

  // 2A. Boss-Dungeon: Schwertkampf
  if (GS.isBossDungeon) {
    if (room.enemy && !room.enemy.defeated) {
      const en = room.enemy;
      if (Math.hypot(p.x - en.x, p.y - en.y) < 78) {
        en.facing = p.x < en.x ? 'left' : 'right';
        p.facing = p.x < en.x ? 'right' : 'left';
        en.hitFlash = 14;
        setTimeout(() => {
          if (GS) GS.actionLocked = false;
          triggerEnemyEncounter(room, en);
        }, 280);
        return;
      }
    }
    setTimeout(() => { if (GS) GS.actionLocked = false; }, 260);
    return;
  }

  // 2B. Außenwelt: Ausgewählte Spezialwaffe abfeuern
  if (!GS.equippedWeaponId) {
    setTimeout(() => { if (GS) GS.actionLocked = false; }, 240);
    if (room.enemy && !room.enemy.defeated && Math.hypot(p.x - room.enemy.x, p.y - room.enemy.y) < 85) {
      if (GS.inventory.size === 0) showToast('⚠️ Du hast noch keine Waffe! Öffne zuerst eine Schatztruhe!', '🧰');
      else showToast('⚠️ Wähle rechts eine gefundene Waffe (Taste 1–4) zum Angreifen aus!', '✋');
    }
    return;
  }

  launchWeaponProjectile(room, p, GS.equippedWeaponId);
  setTimeout(() => { if (GS) GS.actionLocked = false; }, 240);
}

// 5 STERNE: Die Karten-Truhe im Haus (`interiorRoom.mapChest`) zählt bewusst NICHT als Pflicht-Truhe,
// sodass man 5 Sterne auch ohne Karte schaffen kann!
function finishVictory() {
  if (!GS) return;
  clearQuizTimer();
  closeMarketOverlay();
  GS.ending = true;
  GS.active = false;
  MusicEngine.playVictoryFanfare();

 const evaluated = evaluateSublevelMissions(GS);
  const criteria = evaluated.map(m => ({ label: m.label, met: m.ok }));
  const stars = criteria.filter(c => c.met).length;
  const clearBonus = awardRubies(GS.subConfig.isBoss ? 25 : 10, GS.worldId);

  onDungeonFinishCallback({
    victory: true,
    stars,
    criteria,
    rubiesEarned: GS.rubiesEarnedInRun + clearBonus.finalAmount,
    doubled: clearBonus.doubled,
    wrongAnswers: GS.wrongAnswers,
    manaSpent: GS.manaSpent,
    healPotionsUsed: GS.healPotionsUsed,
    preRolledLoot: GS.victoryChest?.lootRoll ?? null,
    preCollectedBook: Boolean(GS.victoryChest?.newlyWonBook),
    chestAlreadyOpenedInRoom: Boolean(GS.victoryChest?.opened)
  });
}

/* ================= 9. HUD, SANDUHR-EINSATZ & 2-STUFEN-MINIMAP (NEBEL vs. GEBIETSKARTE) ================= */
const POTION_SPRITE_MAP = {
  potion_heal: 'icon_potion_heal',
  potion_mana: 'icon_potion_mana',
  potion_shield: 'icon_potion_shield',
  potion_hourglass: 'icon_hourglass',
  potion_scroll: 'icon_scroll'
};

function updateDungeonHUD() {
  if (!GS) return;
  const room = curRoom();
  document.getElementById('dg-room-badge').textContent = GS.inInterior
    ? 'INNENRAUM'
    : `ORT ${GS.rooms[GS.currentRoomId].id + 1}/${GS.rooms.length}`;
  document.getElementById('dg-room-title').textContent = room.title;
  document.getElementById('dungeon-streak-badge').textContent = `🔥 Serie: ${GS.streak}x`;
  document.getElementById('topbar-rubies').textContent = playerState.rubies;

  const extraTags = [
    GS.shieldCharges ? `🛡️${GS.shieldCharges}` : '',
    GS.hourglassActive ? `⏳${GS.isBossDungeon ? 60 : 90}s` : ''
  ].filter(Boolean).join(' ');
  document.getElementById('dg-hearts-num').textContent = `${GS.hearts}/${GS.maxHearts}` + (extraTags ? ` (${extraTags})` : '');

  const hr = document.getElementById('dg-hearts-row');
  hr.innerHTML = '';
  for (let i = 0; i < GS.maxHearts; i++) {
    hr.innerHTML += i < GS.hearts
      ? spriteImg('icon_heart', '❤️', 'w-6 h-6')
      : `<span class="opacity-25 grayscale">${spriteImg('icon_heart', '🖤', 'w-6 h-6')}</span>`;
  }

  document.getElementById('dg-mana-num').textContent = `${GS.mana}/${GS.maxMana}`;
  const mr = document.getElementById('dg-mana-row');
  mr.innerHTML = '';
  for (let i = 0; i < GS.maxMana; i++) {
    mr.innerHTML += i < GS.mana
      ? spriteImg('icon_mana', '💧', 'w-6 h-6')
      : `<span class="opacity-25 grayscale">${spriteImg('icon_mana', '⚪', 'w-6 h-6')}</span>`;
  }

  // Rucksack-Tränke INKL. verbrauchbarer Sanduhr!
  const pBar = document.getElementById('dg-potions-bar');
  const wPotions = playerState.worldsData[GS.worldId].potions;
  pBar.innerHTML = '';
  let anyPot = false;
  POTION_CATALOG.forEach(p => {
    const count = wPotions[p.id] || 0;
    if (count > 0) {
      anyPot = true;
      const isActiveHg = p.id === 'potion_hourglass' && GS.hourglassActive;
      const btn = document.createElement('button');
      btn.className = `border px-2 py-1 rounded-lg text-xs font-bold flex items-center gap-1 transition ${
        isActiveHg ? 'bg-amber-500/30 border-amber-400 text-amber-200' : 'bg-slate-800 hover:bg-slate-700 border-slate-600'
      }`;
      btn.innerHTML = `${spriteImg(POTION_SPRITE_MAP[p.id], p.icon, 'w-5 h-5')}<span>${count}x</span>`;
      btn.title = p.effect;
      btn.onclick = () => useShopPotionInDungeon(p.id);
      pBar.appendChild(btn);
    }
  });
  if (!anyPot) pBar.innerHTML = `<span class="text-[11px] text-slate-500">Keine Tränke/Sanduhren im Rucksack</span>`;

  // Permanente Welt-Schätze (3 Slots: Haustier, Rüstung, Ring) + Status der Gebietskarte!
  const inv = document.getElementById('dg-inventory-grid');
  inv.innerHTML = '';

  const wData = playerState.worldsData[GS.worldId];
  const wContent = WORLD_CONTENT[GS.worldId];
  const worldGearSlots = [
    {
      owned: Boolean(GS.activePetObj),
      sprite: GS.activePetObj ? GS.activePetObj.id : wContent.pet.id,
      fallback: GS.activePetObj ? GS.activePetObj.icon : wContent.pet.icon,
      label: GS.activePetObj ? `Aktiv: ${GS.activePetObj.name}` : 'Kein Begleiter aktiv',
      tip: GS.activePetObj ? GS.activePetObj.effect : 'Rüste vor dem Level im Kleiderschrank ein Haustier aus!'
    },
    ...wContent.equipment.map(eq => ({
      owned: wData.weapons.includes(eq.id),
      sprite: eq.sprite || (eq.isHeartBonus ? 'icon_armor_iron' : 'icon_ring'),
      fallback: eq.icon,
      label: eq.name,
      tip: eq.effect
    })),
    { owned: GS.hasMap, sprite: 'icon_map', fallback: '🗺️', label: 'Gebietskarte (dieses Level)', tip: 'Im Haus / in der Nebenkammer zu finden – deckt alles auf der Minimap auf!' }
  ];

  const worldGearBarHtml = `
    <div class="mb-2 pb-2 border-b border-slate-700/80">
      <div class="text-[10px] uppercase tracking-wider text-slate-400 font-extrabold mb-1 flex justify-between">
        <span>Welt-Schätze & Karte</span>
        <span>${GS.hasMap ? '🗺️ Karte aktiv' : '🌫️ Ohne Karte'}</span>
      </div>
      <div class="grid grid-cols-4 gap-1.5">
        ${worldGearSlots.map(slot => `
          <div title="${slot.label}: ${slot.tip}"
               class="h-10 rounded-lg border flex items-center justify-center transition ${
                 slot.owned
                   ? 'bg-amber-500/15 border-amber-400/80 shadow-[0_0_8px_rgba(251,191,36,0.25)] opacity-100'
                   : 'bg-slate-900/50 border-slate-700/60 opacity-30 grayscale'
               }">
            ${spriteImg(slot.sprite, slot.fallback, 'w-6 h-6')}
          </div>
        `).join('')}
      </div>
    </div>
  `;

  if (GS.isBossDungeon) {
    document.getElementById('dg-items-badge').textContent = 'SCHLÜSSEL';
    inv.innerHTML = worldGearBarHtml + `
      <div class="text-xs px-2.5 py-2 rounded-lg border bg-slate-900/80 border-slate-600 flex items-center justify-between">
        <span class="flex items-center gap-2">
          ${spriteImg('key_iron', '🗝️', 'w-4 h-6')}
          <b class="text-slate-200">Eisenschlüssel</b>
        </span>
        <span class="font-extrabold text-amber-300 text-sm">${GS.ironKeys}x</span>
      </div>
      <div class="text-xs px-2.5 py-2 rounded-lg border flex items-center justify-between ${
        GS.hasBossKey ? 'bg-amber-500/20 border-amber-400 text-amber-200' : 'bg-slate-900/60 border-slate-700 text-slate-500'
      }">
        <span class="flex items-center gap-2">
          <span class="${GS.hasBossKey ? '' : 'opacity-30 grayscale'}">${spriteImg('key_golden', '🔑', 'w-4 h-6')}</span>
          <b>Boss-Schlüssel</b>
        </span>
        <span class="font-bold">${GS.hasBossKey ? '✓ Bereit!' : 'Versteckt'}</span>
      </div>
    `;
  } else {
    document.getElementById('dg-items-badge').textContent = `${GS.inventory.size}/${GS.activeItems.length} • Taste 1-${GS.activeItems.length}`;
    const weaponsHtml = GS.activeItems.map((item, idx) => {
      const owned = GS.inventory.has(item.id);
      const isEquipped = owned && GS.equippedWeaponId === item.id;
      return `
        <button data-equip-weapon="${item.id}" ${owned ? '' : 'disabled'}
          class="w-full text-left text-xs px-2 py-1.5 rounded-lg border flex items-center justify-between transition ${
            isEquipped
              ? 'bg-amber-500/25 border-amber-400 text-amber-100 ring-1 ring-amber-300 shadow'
              : owned
              ? 'bg-emerald-950/40 hover:bg-emerald-900/50 border-emerald-500/50 text-emerald-200 cursor-pointer'
              : 'bg-slate-900/50 border-slate-800 text-slate-500 cursor-not-allowed'
          }">
          <span class="flex items-center gap-2">
            <span class="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-950/80 border border-slate-700 text-amber-300">${idx + 1}</span>
            <span class="${owned ? 'opacity-100' : 'opacity-25 grayscale'}">${spriteImg(item.sprite, '⚔️', 'w-5 h-5')}</span>
            <b>${owned ? item.short : '??? (Truhe)'}</b>
          </span>
          <span class="text-[11px] ${isEquipped ? 'text-amber-300 font-extrabold' : ''}">
            ${isEquipped ? `✓ Aktiv • vs. ${item.targetName}` : `vs. ${item.targetName}`}
          </span>
        </button>`;
    }).join('');

    inv.innerHTML = worldGearBarHtml + `<div class="space-y-1.5">${weaponsHtml}</div>`;

    inv.querySelectorAll('[data-equip-weapon]').forEach(btn => {
      btn.onclick = () => {
        const wid = btn.dataset.equipWeapon;
        if (!GS.inventory.has(wid)) return;
        GS.equippedWeaponId = wid;
        SoundFX.interact();
        const wObj = GS.activeItems.find(x => x.id === wid);
        showToast(`${wObj.name} ausgerüstet! Drücke [E] zum Einsatz gegen ${wObj.targetName}!`, '⚔️');
        updateDungeonHUD();
      };
    });
  }

  const visitedCount = GS.rooms.filter(r => r.visited).length;
  document.getElementById('dg-explored-badge').textContent = `${visitedCount}/${GS.rooms.length} Orte`;
  const chestsDone = GS.rooms.filter(r => r.chest && r.chest.opened).length;
  const chestsTotal = GS.rooms.filter(r => r.chest).length;
  const enemiesDone = GS.rooms.filter(r => r.enemy && r.enemy.defeated).length;
  const enemiesTotal = GS.rooms.filter(r => r.enemy).length;

  const checks = evaluateSublevelMissions(GS);
  document.getElementById('dg-stars-checklist').innerHTML = checks.map(c => {
    if (c.ok) {
      return `<div class="text-emerald-300 font-semibold">⭐ ${c.text}</div>`;
    }
    if (c.failed) {
      return `<div class="text-rose-400/90 line-through">✕ ${c.text}</div>`;
    }
    return `<div class="text-amber-300/90">☆ ${c.text}</div>`;
  }).join('');

  renderQuickDeckHUD();
  drawMinimap();
}

function renderQuickDeckHUD() {
  if (!GS) return;

  // 1. Kompakte Herzen-, Mana- & Schild-Anzeige direkt unter dem Spielfeld
 const statusEl = document.getElementById('dg-quick-status');
  if (statusEl) {
    const gemMeta     = getWorldGemMeta(GS.worldId);
    const curGems     = getWorldGems(GS.worldId);
    const curDiamonds = getDiamonds();
    // Top-Bar oben live synchron halten (Welt-Edelsteine + Akademie-Diamanten)!
    const topRubiesEl = document.getElementById('topbar-rubies');
    if (topRubiesEl) topRubiesEl.textContent = curGems;
    const topDiamSpan = document.querySelector('#btn-topbar-diamonds span:last-child');
    if (topDiamSpan) topDiamSpan.textContent = curDiamonds;
    const heartsIcons = '❤️'.repeat(GS.hearts) + '<span class="opacity-30">' + '🖤'.repeat(Math.max(0, GS.maxHearts - GS.hearts)) + '</span>';
    const manaIcons   = '💧'.repeat(GS.mana)   + '<span class="opacity-30">' + '⚪'.repeat(Math.max(0, GS.maxMana - GS.mana)) + '</span>';
    const gemBadge    = `<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-slate-950 border ${gemMeta.borderClass} ${gemMeta.textClass} text-xs font-extrabold">${spriteImg(gemMeta.key, gemMeta.emoji, 'w-3.5 h-3.5 inline-block')}<span>${curGems}</span></span>`;
    const diamBadge   = `<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-slate-950 border border-cyan-400/50 text-cyan-300 text-xs font-extrabold">${spriteImg('icon_diamond', '💎', 'w-3.5 h-3.5 inline-block')}<span>${curDiamonds}</span></span>`;
    const invBtnHtml  = `<button id="btn-quick-status-inv" type="button" class="px-2.5 py-0.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 border border-indigo-400/70 text-white text-xs font-extrabold shadow transition">🎒 Inventar</button>`;
    const shieldBadge = GS.shieldCharges > 0 ? `<span class="px-1.5 py-0.5 rounded bg-cyan-950 border border-cyan-400/50 text-cyan-200 text-[11px]">🛡️ ${GS.shieldCharges}</span>` : '';
    const hgBadge     = GS.hourglassActive ? `<span class="px-1.5 py-0.5 rounded bg-amber-950 border border-amber-400/50 text-amber-200 text-[11px]">⏳ 2× Zeit</span>` : '';
    statusEl.innerHTML = `
      <span class="tracking-tight">${heartsIcons}</span>
      <span class="tracking-tight">${manaIcons}</span>
      ${gemBadge}
      ${diamBadge}
      ${invBtnHtml}
      ${shieldBadge}
      ${hgBadge}
    `;
    const quickInvBtn = document.getElementById('btn-quick-status-inv');
    if (quickInvBtn) {
      quickInvBtn.onclick = (e) => {
        e.preventDefault();
        e.stopPropagation();
        window.dispatchEvent(new CustomEvent('qa:open-inventory'));
      };
    }
  }

  // 2. Große Waffen- / Artefakt-Umschaltbuttons (bzw. Schlüssel im Boss-Dungeon)
  const wLabel = document.getElementById('dg-quick-weapons-label');
  const wCont  = document.getElementById('dg-quick-weapons');
  if (wCont) {
    if (GS.isBossDungeon) {
      if (wLabel) wLabel.textContent = '🗝️ Dungeon-Schlüssel & Karte';
      wCont.className = 'grid grid-cols-3 gap-1.5';
      wCont.innerHTML = `
        <div class="px-2.5 py-2 rounded-xl border bg-slate-900/90 border-slate-700 flex items-center justify-between text-xs">
          <span class="flex items-center gap-1.5">${spriteImg('key_iron', '🗝️', 'w-4 h-5')}<span>Schlüssel</span></span>
          <b class="text-amber-300">${GS.ironKeys}×</b>
        </div>
        <div class="px-2.5 py-2 rounded-xl border flex items-center justify-between text-xs ${
          GS.hasBossKey ? 'bg-amber-500/20 border-amber-400 text-amber-200' : 'bg-slate-900/60 border-slate-800 text-slate-500'
        }">
          <span class="flex items-center gap-1.5">${spriteImg('key_golden', '🔑', 'w-4 h-5')}<span>Boss-Tor</span></span>
          <b>${GS.hasBossKey ? '✓' : '🔒'}</b>
        </div>
        <div class="px-2.5 py-2 rounded-xl border flex items-center justify-between text-xs ${
          GS.hasMap ? 'bg-violet-500/20 border-violet-400 text-violet-200' : 'bg-slate-900/60 border-slate-800 text-slate-500'
        }">
          <span class="flex items-center gap-1.5">${spriteImg('icon_map', '🗺️', 'w-4 h-4')}<span>Karte</span></span>
          <b>${GS.hasMap ? '✓' : '—'}</b>
        </div>
      `;
    } else {
      if (wLabel) wLabel.textContent = `⚔️ Waffen wechseln (${GS.inventory.size}/${GS.activeItems.length} gefunden)`;
      const colsClass = GS.activeItems.length <= 2 ? 'grid-cols-2' : (GS.activeItems.length === 3 ? 'grid-cols-3' : 'grid-cols-2 sm:grid-cols-4');
      wCont.className = `grid ${colsClass} gap-1.5`;

      wCont.innerHTML = GS.activeItems.map((item) => {
        const owned = GS.inventory.has(item.id);
        const isEquipped = owned && GS.equippedWeaponId === item.id;
        return `
          <button type="button" data-quick-weapon="${item.id}" ${owned ? '' : 'disabled'}
            style="touch-action: manipulation;"
            class="min-h-[48px] px-2.5 py-1.5 rounded-xl border-2 text-left flex items-center gap-2 transition select-none ${
              isEquipped
                ? 'bg-amber-500/25 border-amber-400 text-white shadow-[0_0_12px_rgba(251,191,36,0.3)] scale-[1.01]'
                : owned
                ? 'bg-emerald-950/50 hover:bg-emerald-900/60 active:bg-emerald-800 border-emerald-500/60 text-emerald-100'
                : 'bg-slate-900/50 border-slate-800 text-slate-500 opacity-60 cursor-not-allowed'
            }">
            <span class="shrink-0 ${owned ? '' : 'opacity-30 grayscale'}">${spriteImg(item.sprite, '⚔️', 'w-7 h-7')}</span>
            <div class="min-w-0 flex-1 leading-tight">
              <div class="font-extrabold text-xs truncate">${owned ? item.short : '🔒 Truhe'}</div>
              <div class="text-[10px] truncate ${isEquipped ? 'text-amber-300 font-bold' : 'text-slate-300'}">
                ${isEquipped ? `✓ Aktiv • vs. ${item.targetName}` : `vs. ${item.targetName}`}
              </div>
            </div>
          </button>
        `;
      }).join('');

      wCont.querySelectorAll('[data-quick-weapon]').forEach(btn => {
        const equipNow = (e) => {
          e.preventDefault();
          const wid = btn.dataset.quickWeapon;
          if (!GS.inventory.has(wid)) return;
          GS.equippedWeaponId = wid;
          SoundFX.interact();
          const wObj = GS.activeItems.find(x => x.id === wid);
          showToast(`${wObj.name} ausgerüstet (gegen ${wObj.targetName})!`, '⚔️');
          updateDungeonHUD();
        };
        btn.addEventListener('click', equipNow);
      });
    }
  }

  // 3. Tränke-Schnellgürtel (alle 5 Tränke nebeneinander, große Touch-Fläche)
  const pCont = document.getElementById('dg-quick-potions');
  if (pCont) {
    const wPotions = playerState.worldsData[GS.worldId].potions;
    const SHORT_NAMES = {
      potion_heal: 'Heilung',
      potion_mana: 'Mana',
      potion_shield: 'Schild',
      potion_hourglass: 'Sanduhr',
      potion_scroll: 'Joker'
    };

    pCont.innerHTML = POTION_CATALOG.map(p => {
      const count = wPotions[p.id] || 0;
      const isActiveHg = p.id === 'potion_hourglass' && GS.hourglassActive;
      const hasStock = count > 0;
      return `
        <button type="button" data-quick-potion="${p.id}" ${hasStock ? '' : 'disabled'}
          title="${p.name}: ${p.effect}"
          style="touch-action: manipulation;"
          class="relative min-h-[50px] py-1.5 px-1 rounded-xl border flex flex-col items-center justify-center gap-0.5 transition select-none ${
            isActiveHg
              ? 'bg-amber-500/30 border-amber-400 text-amber-100'
              : hasStock
              ? 'bg-slate-800/95 hover:bg-slate-700 active:scale-95 border-slate-600 text-slate-100'
              : 'bg-slate-900/40 border-slate-800/80 text-slate-600 opacity-45 cursor-not-allowed'
          }">
          <span class="${hasStock ? '' : 'grayscale'}">${spriteImg(POTION_SPRITE_MAP[p.id], p.icon, 'w-6 h-6')}</span>
          <span class="text-[9px] font-bold leading-none truncate max-w-full">${SHORT_NAMES[p.id] || p.name}</span>
          <span class="absolute -top-1.5 -right-1 px-1.5 py-0.2 rounded-full text-[10px] font-extrabold border ${
            hasStock ? 'bg-slate-950 text-amber-300 border-amber-400/60' : 'bg-slate-900 text-slate-600 border-slate-800'
          }">${count}</span>
        </button>
      `;
    }).join('');

    pCont.querySelectorAll('[data-quick-potion]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const pid = btn.dataset.quickPotion;
        if ((wPotions[pid] || 0) <= 0) return;
        useShopPotionInDungeon(pid);
      });
    });
  }
}

function useShopPotionInDungeon(potionId) {
  if (!GS || !GS.active || GS.paused) return;
  if (potionId === 'potion_heal') {
    if (GS.hearts >= GS.maxHearts) return showToast('Deine Herzen sind bereits voll!', '❤️');
    if (consumePotion(GS.worldId, potionId)) {
      GS.hearts = Math.min(GS.maxHearts, GS.hearts + 1);
      GS.healPotionsUsed += 1;
      GS.bagPotionsUsed = (GS.bagPotionsUsed || 0) + 1;
      SoundFX.pickup(); showToast('+1 Herz geheilt!', '🧪');
    }
  } else if (potionId === 'potion_mana') {
    if (GS.mana >= GS.maxMana) return showToast('Dein Mana ist bereits voll!', '💧');
    if (consumePotion(GS.worldId, potionId)) {
      GS.mana = Math.min(GS.maxMana, GS.mana + 2);
      GS.bagPotionsUsed = (GS.bagPotionsUsed || 0) + 1;
      SoundFX.pickup(); showToast('+2 Mana aufgefüllt!', '🔷');
    }
  } else if (potionId === 'potion_shield') {
    if (consumePotion(GS.worldId, potionId)) {
      GS.shieldCharges += 1;
      GS.bagPotionsUsed = (GS.bagPotionsUsed || 0) + 1;
      SoundFX.pickup(); showToast('Schutz-Schild aktiv!', '🛡️');
    }
  } else if (potionId === 'potion_hourglass') {
    const doubledSec = GS.isBossDungeon ? 60 : 90;
    if (GS.hourglassActive) {
      GS.bagPotionsUsed = (GS.bagPotionsUsed || 0) + 1;
      return showToast(`⏳ Deine Sanduhr läuft bereits (${doubledSec}s pro Endgegner-Frage aktiv)!`, '⏳');
    }
    if (consumePotion(GS.worldId, 'potion_hourglass')) {
      GS.hourglassActive = true;
      SoundFX.secret();
      showToast(`⏳ Chronos-Sanduhr aktiviert! Deine Zeit beim Endgegner ist verdoppelt (${doubledSec} Sekunden pro Frage)!`, '⏳');
    }
  } else if (potionId === 'potion_scroll') {
    if (GS.scrollUsedInRun) {
      return showToast('📜 Du hast in diesem Unterlevel bereits 1 Schriftrolle eingesetzt (Limit: 1x pro Lauf)!', '📜');
    }
    return showToast('📜 Öffne eine Frage (Truhe, Tor oder Gegner) – dort kannst du die Schriftrolle neben dem Mana-Button einsetzen!', '📜');
  }
  updateDungeonHUD();
}

// NEUE 2-STUFEN-MINIMAP:
// - Ohne Gebietskarte (`!GS.hasMap`): Zeigt NUR bereits betretene Räume als schlichte Kästchen (keine Nachbarn, keine Icons für Truhen/Märkte/Boss!).
// - Mit Gebietskarte (`GS.hasMap` aus dem Haus / der Nebenkammer): Zeigt ALLE Räume der Karte + Truhen (Gelb), Marktstände (Türkis), Gegner (Rot) & Boss (Lila)!
function drawMinimap() {
  const mc = document.getElementById('minimapCanvas');
  if (!mc) return;
  const mctx = mc.getContext('2d');
  mctx.clearRect(0, 0, mc.width, mc.height);
  const cell = 24, gap = 6;
  const xs = GS.rooms.map(r => r.gx), ys = GS.rooms.map(r => r.gy);
  const minX = Math.min(...xs), maxX = Math.max(...xs), minY = Math.min(...ys), maxY = Math.max(...ys);
  const offX = Math.floor((mc.width - ((maxX - minX + 1) * (cell + gap) - gap)) / 2);
  const offY = Math.floor((mc.height - ((maxY - minY + 1) * (cell + gap) - gap)) / 2);

  // 1. Verbindungslinien (Grün = offen, Amber/Orange = verschlossenes Tor)
  GS.rooms.forEach(r => {
    if (!GS.hasMap && !r.visited) return;
    const rx = offX + (r.gx - minX) * (cell + gap) + cell / 2;
    const ry = offY + (r.gy - minY) * (cell + gap) + cell / 2;

    Object.values(r.doors).forEach(nbId => {
      const nb = GS.rooms[nbId];
      if (!GS.hasMap && !nb.visited) return;

      const eKey = edgeKey(r.id, nbId);
      const dtype = GS.doorTypes[eKey];
      const open = GS.unlockedEdges.has(eKey);
      if (dtype === 'secret' && !open && !GS.hasMap) return;

      const nx = offX + (nb.gx - minX) * (cell + gap) + cell / 2;
      const ny = offY + (nb.gy - minY) * (cell + gap) + cell / 2;
      mctx.strokeStyle = open ? '#4ade80' : '#f59e0b';
      mctx.lineWidth = dtype === 'boss' ? 3.5 : 2.4;
      mctx.beginPath(); mctx.moveTo(rx, ry); mctx.lineTo(nx, ny); mctx.stroke();
    });
  });

  // 2. Raum-Kästchen & Legenden-Symbole
  GS.rooms.forEach(r => {
    const isCurrent = r.id === GS.currentRoomId;
    if (!GS.hasMap && !r.visited && !isCurrent) return;

    const x = offX + (r.gx - minX) * (cell + gap);
    const y = offY + (r.gy - minY) * (cell + gap);

    mctx.fillStyle = isCurrent ? '#10b981' : (r.visited ? '#273047' : '#131c2e');
    mctx.fillRect(x, y, cell, cell);

    mctx.strokeStyle = isCurrent
      ? '#ffffff'
      : (GS.hasMap && r.id === GS.finalRoomId ? '#f43f5e' : (r.visited ? '#94a3b8' : '#475569'));
    mctx.lineWidth = isCurrent ? 2 : 1;
    mctx.strokeRect(x, y, cell, cell);

    // Symbole in besuchten Räumen ODER überall sobald man die Gebietskarte besitzt!
    if (GS.hasMap || r.visited) {
      // Gelbes Quadrat oben links: Artefakt-/Schlüssel-Truhe
      if (r.chest && !r.chest.opened) {
        mctx.fillStyle = '#fbbf24';
        mctx.fillRect(x + 3, y + 3, 6, 6);
      }
      // Türkiser Punkt unten links: Händlerzelt
      if (r.tent) {
        mctx.fillStyle = '#22d3ee';
        mctx.beginPath();
        mctx.arc(x + 6, y + cell - 6, 3, 0, Math.PI * 2);
        mctx.fill();
      }
      // Violettes Quadrat unten rechts: Kartograph (Haus) bzw. Dungeon-Karte
      if (r.house || (r.floorMap && !r.floorMap.collected)) {
        mctx.fillStyle = '#a78bfa';
        mctx.fillRect(x + cell - 9, y + cell - 9, 6, 6);
      }
      // Roter Punkt oben rechts: Wächter / Boss
      if (r.enemy && !r.enemy.defeated) {
        mctx.fillStyle = '#f43f5e';
        mctx.beginPath();
        mctx.arc(x + cell - 6, y + 6, r.id === GS.finalRoomId ? 3.8 : 3, 0, Math.PI * 2);
        mctx.fill();
      }
    }
  });
}

/* ================= 10. GEGNER-KI, LOOP & CANVAS-RENDERING (INKL. HAUS-INNENRAUM & MARKTSTÄNDE) ================= */
const WORLD_BOSS_ORB_COLORS = {
  1: { core: '#ecfdf5', mid: '#10b981', glow: 'rgba(16, 185, 129, 0)' },  // Welt 1: Smaragd-Sphäre
  2: { core: '#fef08a', mid: '#f97316', glow: 'rgba(220, 38, 38, 0)' },   // Welt 2: Magma-Feuerball
  3: { core: '#f0f9ff', mid: '#38bdf8', glow: 'rgba(168, 85, 247, 0)' },  // Welt 3: Astral-Komet
  4: { core: '#fefce8', mid: '#facc15', glow: 'rgba(217, 119, 6, 0)' }    // Welt 4: Topas-Impuls
};

function updateEnemyAI(room, p) {
  if (room.isInterior) return;
  const en = room.enemy;
  if (!en || en.defeated) return;
  const def = ENEMY_DEFS[en.type];
  const dispName = getEnemyDisplayName(en.type, GS.worldId);

  if (en.attackCooldown > 0) en.attackCooldown--;
  if (en.turnCooldown > 0) en.turnCooldown--;
  if (en.quizCooldown > 0) en.quizCooldown--;

  // Kontinuierliche Energie-/Feuerbälle für ALLE Unterlevel-Wächter & Dungeon-Bosse (auch während quizCooldown!)
  if (def.isEndGuard) {
    if (en.fireCooldown === undefined) en.fireCooldown = 80;
    en.fireCooldown--;
    if (en.fireCooldown <= 0) {
      // Moderate, faire Frequenz: ~2,2s beim großen Dungeon-Boss (.B), ~2,8s beim Unterlevel-Wächter (.1-.4)
      en.fireCooldown = GS.isBossDungeon ? 130 : 168;
      en.facing = p.x < en.x ? 'left' : 'right';

      const spawnY = en.y - (def.kind === 'champion' ? 22 : 12);
      const baseAng = Math.atan2((p.y - 6) - spawnY, p.x - en.x);
      const orbSpd = GS.isBossDungeon ? 2.05 : 1.75;
      // Großer Dungeon-Boss ab der letzten Phase feuert einen 2er-Fächer, sonst 1 gezielter Ball
      const shotCount = (GS.isBossDungeon && en.hp === 1) ? 2 : 1;

      for (let i = 0; i < shotCount; i++) {
        const spread = shotCount === 2 ? (i === 0 ? -0.22 : 0.22) : 0;
        GS.enemyProjectiles.push({
          x: en.x,
          y: spawnY,
          vx: Math.cos(baseAng + spread) * orbSpd,
          vy: Math.sin(baseAng + spread) * orbSpd,
          radius: GS.isBossDungeon ? 8 : 6.5,
          age: 0,
          enemyName: dispName
        });
      }
      SoundFX.shoot();
    }
  }

  const dist = Math.hypot(p.x - en.x, p.y - en.y);
  const attackRange = def.kind === 'champion' ? 50 : 30;

  if (en.attackTimer > 0) {
    en.attackTimer--;
    const elapsed = en.attackDuration - en.attackTimer;
    const strikeMoment = Math.floor(en.attackDuration * 0.45);

    if (!en.attackDealtHit && elapsed >= strikeMoment) {
      en.attackDealtHit = true;
      if (Math.hypot(p.x - en.x, p.y - en.y) <= attackRange + 8 && p.invulnTimer === 0) {
        damagePlayer(`💥 ${dispName} hat dich getroffen (-1 ❤️)!`, {
          ignoreInvuln: false, knockFromX: en.x, knockFromY: en.y
        });
      }
    }
    return;
  }

  // WICHTIG: Kein !en.quizCooldown mehr -> Gegner & Bosse schlagen auch während des Fragen-Cooldowns zu, sobald die 1s Invuln vorbei ist!
  if (dist <= attackRange && en.attackCooldown === 0 && p.invulnTimer === 0) {
    en.facing = p.x < en.x ? 'left' : 'right';
    en.attackTimer = en.attackDuration;
    en.attackDealtHit = false;
    en.attackCooldown = 48;
    SoundFX.swing();
    return;
  }

  if (!def.stationary) {
    const speed = def.kind === 'mob' ? 0.9 : 0.85;
    let desiredDir = en.dir;

    if (dist < 125 && dist > attackRange - 4) {
      const dx = p.x - en.x, dy = p.y - en.y;
      if (Math.abs(dx) > 12 && en.turnCooldown === 0) {
        const wantDir = dx > 0 ? 1 : -1;
        if (wantDir !== en.dir) { en.dir = wantDir; en.turnCooldown = 28; }
      }
      desiredDir = Math.abs(dx) > 8 ? en.dir : 0;

      if (Math.abs(dy) > 6) {
        const moveY = Math.sign(dy) * Math.min(Math.abs(dy), def.kind === 'mob' ? 0.6 : 0.42);
        if (canMove(room, en.x, en.y + moveY)) en.y += moveY;
      }
    } else {
      const nextX = en.x + en.dir * (speed * 0.85);
      if (Math.abs(nextX - en.homeX) > 46 || !canMove(room, nextX, en.y)) {
        if (en.turnCooldown === 0) { en.dir *= -1; en.turnCooldown = 35; }
        desiredDir = canMove(room, en.x + en.dir * (speed * 0.85), en.y) ? en.dir : 0;
      }
    }

    const moveX = desiredDir * (dist < 125 ? speed : speed * 0.85);
    if (moveX !== 0 && canMove(room, en.x + moveX, en.y)) {
      en.x += moveX;
      const newFacing = moveX > 0 ? 'right' : 'left';
      if (en.turnCooldown === 0) en.facing = newFacing;
      en.animPos += 0.17;
    } else {
      en.animPos += 0.08;
    }
  } else {
    en.animPos += 0.14;
  }
}

function loop() {
  if (GS && GS.active && !GS.paused) {
    if (GS.floatingRewards?.length) {
      GS.floatingRewards.forEach(fr => {
        fr.age++;
        fr.offsetY -= 0.55;
        fr.sparks.forEach(s => { s.ox += s.vx; s.oy += s.vy; s.vy += 0.04; });
      });
      GS.floatingRewards = GS.floatingRewards.filter(fr => fr.age < fr.maxAge);
    }

    if (GS.projectiles?.length) {
      const roomNow = curRoom();
      GS.projectiles.forEach(pr => {
        pr.age++;
        pr.rot += pr.weaponId === 'boomerang' || pr.weaponId === 'hammer' ? 0.38 : 0;

        if (pr.returning) {
          const dx = GS.player.x - pr.x, dy = (GS.player.y - 4) - pr.y;
          const d = Math.hypot(dx, dy);
          if (d < 14) { pr.done = true; return; }
          pr.x += (dx / d) * 5.2; pr.y += (dy / d) * 5.2;
        } else {
          pr.x += pr.vx; pr.y += pr.vy;
          const travelled = Math.hypot(pr.x - pr.startX, pr.y - pr.startY);
          const hitWall = isSolid(roomNow, Math.floor(pr.x / 32), Math.floor(pr.y / 32));
          if (travelled >= pr.maxDist || hitWall) {
            if (pr.weaponId === 'boomerang') pr.returning = true;
            else pr.done = true;
          }
        }

        if (!pr.hitTriggered && !roomNow.isInterior && roomNow.enemy && !roomNow.enemy.defeated) {
          const en = roomNow.enemy;
          if (Math.hypot(pr.x - en.x, pr.y - en.y) < 30) {
            pr.hitTriggered = true;
            if (pr.weaponId === 'boomerang') pr.returning = true;
            else pr.done = true;
            en.hitFlash = 16;
            GS.actionLocked = false;
            triggerEnemyEncounter(roomNow, en);
          }
        }
      });
      GS.projectiles = GS.projectiles.filter(pr => !pr.done && pr.age < 120);
    } // <--- WICHTIG: Hier endet GS.projectiles!

    // Boss-Feuerbälle unabhängig von eigenen Würfen JEDEN Frame bewegen!
    if (GS.enemyProjectiles?.length) {
      const roomNow = curRoom();
      if (roomNow.isInterior || !roomNow.enemy || roomNow.enemy.defeated) {
        GS.enemyProjectiles = [];
      } else {
        GS.enemyProjectiles = GS.enemyProjectiles.filter(ep => {
          ep.age++;
          ep.x += ep.vx;
          ep.y += ep.vy;
          if (Math.hypot(ep.x - GS.player.x, ep.y - (GS.player.y - 6)) < (ep.radius + 9)) {
            if (GS.player.invulnTimer === 0) {
              damagePlayer(`🔥 Energieball von ${ep.enemyName} hat dich erwischt (-1 ❤️)!`, {
                ignoreInvuln: false, knockFromX: ep.x - ep.vx * 4, knockFromY: ep.y - ep.vy * 4
              });
            }
            return false;
          }
          return ep.age < 220 && ep.x > 16 && ep.x < 400 && ep.y > 16 && ep.y < 400;
        });
      }
    }

    if (GS.actionLocked || GS.ending) {
      tick++;
      if (GS.player.attackTimer > 0) GS.player.attackTimer--;
      renderCanvas();
      requestAnimationFrame(loop);
      return;
    }

    tick++;
    const p = GS.player;
    const room = curRoom();
    if (p.gateCooldown > 0) p.gateCooldown--;
    if (p.attackTimer > 0) p.attackTimer--;
    if (p.stepCd > 0) p.stepCd--;
    if (p.invulnTimer > 0) p.invulnTimer--;

    if (Math.abs(p.knockVx) > 0.1 || Math.abs(p.knockVy) > 0.1) {
      if (canMove(room, p.x + p.knockVx, p.y)) p.x += p.knockVx;
      if (canMove(room, p.x, p.y + p.knockVy)) p.y += p.knockVy;
      p.knockVx *= 0.78; p.knockVy *= 0.78;
    } else {
      p.knockVx = 0; p.knockVy = 0;
    }

    let dx = 0, dy = 0;
    if (keys['ArrowUp'] || keys['KeyW'] || touchDirs.up) dy -= 1;
    if (keys['ArrowDown'] || keys['KeyS'] || touchDirs.down) dy += 1;
    if (keys['ArrowLeft'] || keys['KeyA'] || touchDirs.left) dx -= 1;
    if (keys['ArrowRight'] || keys['KeyD'] || touchDirs.right) dx += 1;

    // Unsichtbarer 360°-Touch-Joystick überschreibt geschmeidig, sobald gezogen wird!
    if (touchJoy.active && (Math.abs(touchJoy.vx) > 0.05 || Math.abs(touchJoy.vy) > 0.05)) {
      dx = touchJoy.vx;
      dy = touchJoy.vy;
    }

    p.isMoving = Boolean(dx || dy);
    p.movingVerticalOnly = (dx === 0 && dy !== 0);

    if (p.isMoving) {
      const len = Math.hypot(dx, dy);
      dx = (dx / len) * p.speed; dy = (dy / len) * p.speed;
      if (Math.abs(dx) > 0.05) p.facing = dx < 0 ? 'left' : 'right';
      if (canMove(room, p.x + dx, p.y)) p.x += dx;
      if (canMove(room, p.x, p.y + dy)) p.y += dy;
      p.x = Math.max(14, Math.min(ROOM_TILES * 32 - 14, p.x));
      p.y = Math.max(14, Math.min(ROOM_TILES * 32 - 14, p.y));
      p.animPos += 0.22;
      if (p.stepCd === 0) { SoundFX.step(); p.stepCd = 16; }
      checkGateAndDoors();
    } else {
      p.animPos += 0.11;
    }

    if (!room.isInterior && room.potions) {
      room.potions.forEach(pot => {
        if (pot.collected) return;
        const dist = Math.hypot(p.x - (pot.tx * 32 + 16), p.y - (pot.ty * 32 + 16));
        if (dist >= 22) return;

        const isMana = pot.kind === 'mana';
        const potionId = isMana ? 'potion_mana' : 'potion_heal';

        // 1. Fall: Im Trankgürtel ist noch Platz -> Trank wandert unbenutzt in den Rucksack!
        if (canCarryMorePotion(potionId, 1)) {
          pot.collected = true;
          addPotion(potionId, 1);
          SoundFX.pickup();
          updateDungeonHUD();
          showToast(
            isMana
              ? '🧪 Manatrank eingesteckt! (Im Schnellgürtel jederzeit einsetzbar)'
              : '🧪 Heiltrank eingesteckt! (Im Schnellgürtel jederzeit einsetzbar)',
            '🎒'
          );
          return;
        }

        // 2. Fall (Variante A): Trankgürtel dieser Sorte ist schon voll -> wirkt als Sofort-Herz (+1 ❤️) bzw. kleine Mana-Phiole (+1 💧)!
        if (isMana && GS.mana < GS.maxMana) {
          pot.collected = true;
          GS.mana = Math.min(GS.maxMana, GS.mana + 1);
          SoundFX.pickup();
          updateDungeonHUD();
          showToast('💧 Kleine Mana-Phiole aufgenommen (+1 Mana, da Trankplatz voll)!', '💧');
        } else if (!isMana && GS.hearts < GS.maxHearts) {
          pot.collected = true;
          GS.hearts = Math.min(GS.maxHearts, GS.hearts + 1);
          SoundFX.pickup();
          updateDungeonHUD();
          showToast('❤️ Kleines Herz aufgenommen (+1 Herz, da Trankplatz voll)!', '❤️');
        }
      });
    }

    // IM BOSS-DUNGEON: Frei liegende Gebietskarte -> Bei Berührung startet sofort eine Frage!
    if (!room.isInterior && room.floorMap && !room.floorMap.collected) {
      if (room.floorMap.cooldown > 0) room.floorMap.cooldown--;
      const mx = room.floorMap.tx * 32 + 16;
      const my = room.floorMap.ty * 32 + 16;

      if (room.floorMap.cooldown === 0 && Math.hypot(p.x - mx, p.y - my) < 22) {
        // Sanfter Rückschritt-Schutz, falls man abbricht oder falsch antwortet
        const pushBack = () => {
          const dxB = p.x - mx, dyB = p.y - my;
          const dB = Math.max(1, Math.hypot(dxB, dyB));
          p.x += (dxB / dB) * 18;
          p.y += (dyB / dB) * 18;
          room.floorMap.cooldown = 35;
        };

        openDungeonQuiz({
          title: '🗺️ Alte Dungeon-Karte entziffern!',
          lockKey: 'dungeon_floor_map',
          spriteCanvas: CutSprites.icon_map,
          onSuccess: () => {
            room.floorMap.collected = true;
            GS.hasMap = true;
            SoundFX.secret();
            showToast('🗺️ Dungeon-Karte erhalten! Alle Kammern, Truhen & das Boss-Tor sind jetzt aufgedeckt!', '🗺️');
            updateDungeonHUD();
          },
          onFail: () => {
            pushBack();
            damagePlayer('Die magische Versiegelung der Karte blitzt auf (-1 Herz)!', {
              ignoreInvuln: true, knockFromX: mx, knockFromY: my
            });
          },
          onCancel: pushBack
        });
      }
    }

    if (GS.petCompanion) {
      const pet = GS.petCompanion;
      const targetX = p.x + (p.facing === 'right' ? -26 : 26);
      const targetY = p.y + 6;
      const distX = targetX - pet.x, distY = targetY - pet.y;
      const moving = Math.hypot(distX, distY) > 3.5;
      pet.isMoving = moving;
      if (moving) {
        pet.x += distX * 0.11; pet.y += distY * 0.11;
        if (Math.abs(p.x - pet.x) > 4) pet.facing = p.x >= pet.x ? 'right' : 'left';
        pet.animPos += 0.28;
      } else {
        pet.facing = p.facing;
        pet.animPos += 0.14;
      }
    }

    updateEnemyAI(room, p);
  }

  if (GS && GS.active) renderCanvas();
  requestAnimationFrame(loop);
}

function drawBlendedFrames(ctx, frames, floatIndex, dx, dy, w, h, baseAlpha = 1) {
  if (!frames || frames.length === 0) return;
  const total = frames.length;
  const idxA = Math.floor(floatIndex) % total;
  const idxB = (idxA + 1) % total;
  const frac = floatIndex - Math.floor(floatIndex);

  ctx.save();
  ctx.globalAlpha = baseAlpha;
  ctx.drawImage(frames[idxA], dx, dy, w, h);
  if (frac > 0.25 && idxA !== idxB) {
    ctx.globalAlpha = baseAlpha * ((frac - 0.25) * 0.55);
    ctx.drawImage(frames[idxB], dx, dy, w, h);
  }
  ctx.restore();
}

function drawTileOrFallback(ctx, sprite, fallbackColor, px, py, w = 32, h = 32) {
  if (sprite) ctx.drawImage(sprite, px, py, w, h);
  else { ctx.fillStyle = fallbackColor; ctx.fillRect(px, py, w, h); }
}

const DOOR_DIR_ANGLE = {
  N: 0,
  E: Math.PI / 2,
  S: Math.PI,
  W: -Math.PI / 2
};

function drawOrientedTile(ctx, sprite, fallbackColor, px, py, dirKey = 'N', w = 32, h = 32) {
  const angle = DOOR_DIR_ANGLE[dirKey] || 0;
  if (!sprite) {
    ctx.fillStyle = fallbackColor;
    ctx.fillRect(px, py, w, h);
    return;
  }
  if (angle === 0) {
    ctx.drawImage(sprite, px, py, w, h);
    return;
  }
  ctx.save();
  ctx.translate(px + w / 2, py + h / 2);
  ctx.rotate(angle);
  ctx.drawImage(sprite, -w / 2, -h / 2, w, h);
  ctx.restore();
}

function renderInteriorRoom(ctx, room) {
  // === FALL 1: BEGEHBARES HÄNDLERZELT MIT 3 ASYNCHRON ARBEITENDEN HÄNDLERN ===
  if (room.interiorKind === 'tent') {
    if (CutSprites.tent_bg) {
      ctx.drawImage(CutSprites.tent_bg, 0, 0, ROOM_TILES * 32, ROOM_TILES * 32);
    } else {
      ctx.fillStyle = '#3b2516';
      ctx.fillRect(0, 0, ROOM_TILES * 32, ROOM_TILES * 32);
    }

    drawPrompt(ctx, 6 * 32 + 16, 11 * 32 + 10, '▼ Zelt verlassen', '#fde68a');

    // Unterschiedliche Geschwindigkeiten (Teiler 23, 31, 19 – Teilerfremd!) + Phasenversatz -> niemals synchron!
    const npcSpeeds  = [23, 31, 19];
    const npcOffsets = [0, 4, 7];

    room.npcs.forEach((npc, idx) => {
      const near = Math.hypot(GS.player.x - npc.talkX, GS.player.y - npc.talkY) < 46;
      const frames = CutSprites[`${npc.sprite}_frames`];

      let spr;
      if (near && CutSprites[`${npc.sprite}_talk`]) {
        // Wenn der Spieler direkt vor dem Tresen steht, wendet sich der Händler freundlich nach vorne!
        spr = CutSprites[`${npc.sprite}_talk`];
      } else if (frames && frames.length) {
        const localIdx = (Math.floor(tick / npcSpeeds[idx % 3]) + npcOffsets[idx % 3]) % frames.length;
        spr = frames[localIdx];
      } else {
        spr = CutSprites[npc.sprite];
      }

      if (spr) {
        ctx.drawImage(spr, Math.round(npc.x - 26), Math.round(npc.y - 38), 52, 56);
      }

      drawPrompt(
        ctx,
        npc.x,
        npc.y - 42,
        near ? `[E] ${MARKET_STALL_TYPES[npc.kind].name}` : npc.label,
        near ? '#fde047' : '#cbd5e1'
      );
    });
    return;
  }

  // Für den Kartographen im Haus darunter ebenfalls weiches eigenes Tempo:
  const cartoFrames = CutSprites.npc_cartographer_frames;
  const npcFrameIdx = cartoFrames ? Math.floor(tick / 26) % cartoFrames.length : 0;

  // === FALL 2: KARTOGRAPHEN-HAUS MIT KARTENVERKÄUFER & HOLZTRUHE ===
  const bgImg = CutSprites[`house_bg_${room.variant}`];
  if (bgImg) {
    ctx.drawImage(bgImg, 0, 0, ROOM_TILES * 32, ROOM_TILES * 32);
  } else {
    ctx.fillStyle = '#1e1610';
    ctx.fillRect(0, 0, ROOM_TILES * 32, ROOM_TILES * 32);
  }

  const exitPromptY = room.variant === 1 ? 10 * 32 + 6 : 11 * 32 + 12;
  drawPrompt(ctx, 6 * 32 + 16, exitPromptY, '▼ Ausgang', '#93c5fd');

  // Kartograph Aurelius links neben der Truhe
  if (room.mapNpc) {
    const nx = room.mapNpc.tx * 32 + 16;
    const ny = room.mapNpc.ty * 32 + 16;
    ctx.fillStyle = 'rgba(0, 0, 0, 0.32)';
    ctx.beginPath();
    ctx.ellipse(nx, ny + 12, 11, 4, 0, 0, Math.PI * 2);
    ctx.fill();

    const frames = CutSprites.npc_cartographer_frames;
    const spr = frames ? frames[npcFrameIdx % frames.length] : CutSprites.npc_cartographer;
    if (spr) ctx.drawImage(spr, nx - 22, ny - 32, 44, 48);

    const nearNpc = Math.hypot(GS.player.x - nx, GS.player.y - ny) < 52;
    if (!GS.hasMap) {
      drawPrompt(ctx, nx, ny - 36, nearNpc ? `[E] Karte kaufen (${room.mapNpc.price} ${getWorldGemMeta(GS.worldId).name})` : '🧭 Kartograph', nearNpc ? '#38bdf8' : '#e2e8f0');
    } else if (nearNpc) {
      drawPrompt(ctx, nx, ny - 36, '[E] Kartograph Aurelius', '#86efac');
    }
  }

  // Holztruhe (Alternativ kostenlos per Physik-Quiz!)
  if (room.mapChest) {
    const cx = room.mapChest.tx * 32;
    const cy = room.mapChest.ty * 32;
    ctx.fillStyle = 'rgba(0, 0, 0, 0.32)';
    ctx.beginPath();
    ctx.ellipse(cx + 16, cy + 25, 11, 4, 0, 0, Math.PI * 2);
    ctx.fill();

    const isWoodOpen = room.mapChest.opened || GS.hasMap;
    const woodSpr = isWoodOpen
      ? (CutSprites.chest_wood_open || CutSprites.chest_wood || CutSprites.chest_iron)
      : (CutSprites.chest_wood || CutSprites.chest_iron);
    drawTileOrFallback(ctx, woodSpr, '#b45309', cx + 3, cy + 2, 26, 26);

    if (!room.mapChest.opened && !GS.hasMap && Math.hypot(GS.player.x - (cx + 16), GS.player.y - (cy + 16)) < 54) {
      drawPrompt(ctx, cx + 16, cy - 1, '[E] Rätsel-Truhe (Gratis-Karte)', '#fde047');
    }
  }
}

function renderCanvas() {
  const canvas = document.getElementById('gameCanvas');
  const ctx = canvas.getContext('2d');
  ctx.imageSmoothingEnabled = false;
  const room = curRoom();
  const p = GS.player;
  const inDungeon = GS.isBossDungeon;

  if (room.isInterior) {
    renderInteriorRoom(ctx, room);
  } else {
    const pal = WORLD_CONTENT[GS.worldId].palette;
    const theme = CutSprites.worldThemes?.[GS.worldId] || CutSprites.worldThemes?.[1] || {};
    const animWaterArr = theme.waterFrames || CutSprites.water_frames;
    const waterFrame = animWaterArr
      ? animWaterArr[Math.floor(tick / 10) % animWaterArr.length]
      : null;

    for (let y = 0; y < ROOM_TILES; y++) {
      for (let x = 0; x < ROOM_TILES; x++) {
        const px = x * 32, py = y * 32, t = room.tiles[y][x];

        if (inDungeon) {
          drawTileOrFallback(ctx, theme.dgFloor, '#333c42', px, py);
          if (t === 'c') drawTileOrFallback(ctx, theme.dgCracked, '#2b3338', px, py);
          else if (t === 'P') drawTileOrFallback(ctx, theme.dgOrnate, '#475359', px, py);
          else if (t === 'K') drawTileOrFallback(ctx, theme.dgBrick, '#47495c', px, py);
          else if (t === 'M') drawTileOrFallback(ctx, theme.dgMoss, '#475c4c', px, py);
          else if (t === 'L') { if (theme.dgPillar) ctx.drawImage(theme.dgPillar, px + 2, py - 4, 28, 36); }
          else if (t === 'U') drawTileOrFallback(ctx, theme.dgPot, '#9a5b3c', px + 2, py + 2, 28, 28);
          else if (t === 'X') drawTileOrFallback(ctx, theme.dgBones, '#cbd5e1', px + 1, py + 1, 30, 30);
          else if (t === 'C') {
            drawTileOrFallback(ctx, theme.dgOrnate, '#475359', px, py);
            drawTileOrFallback(ctx, theme.dgGateOpen, '#38bdf8', px, py);
            if (CutSprites.icon_map) ctx.drawImage(CutSprites.icon_map, px + 8, py + 6, 16, 16);
          }
          else if (t === 'D') {
            const dirKey = y === 0 ? 'N' : y === ROOM_TILES - 1 ? 'S' : x === 0 ? 'W' : 'E';
            const nbId = room.doors[dirKey];
            const eKey = edgeKey(room.id, nbId);
            const dtype = GS.doorTypes[eKey];
            const isOpen = GS.unlockedEdges.has(eKey);

            if (dtype === 'secret' && !isOpen) {
              drawTileOrFallback(ctx, theme.dgMoss || theme.dgBrick, '#475c4c', px, py);
              const glint = 0.18 + Math.sin(tick * 0.08) * 0.12;
              ctx.fillStyle = `rgba(250, 204, 21, ${glint})`;
              ctx.fillRect(px + 14, py + 6, 4, 20);
            } else {
              drawTileOrFallback(ctx, theme.dgOrnate, '#475359', px, py);
              drawOrientedTile(ctx, isOpen ? theme.dgGateOpen : theme.dgGateLocked, '#eab308', px, py, dirKey);

              if (!isOpen && dtype === 'boss') {
                ctx.strokeStyle = '#facc15';
                ctx.lineWidth = 2;
                ctx.strokeRect(px + 2, py + 2, 28, 28);
                if (CutSprites.key_golden) ctx.drawImage(CutSprites.key_golden, px + 10, py + 4, 12, 18);
              } else if (!isOpen && dtype === 'iron') {
                if (CutSprites.key_iron) ctx.drawImage(CutSprites.key_iron, px + 11, py + 5, 10, 16);
              }
            }
          }
        } else {
          drawTileOrFallback(ctx, theme.ground, pal.grassMain, px, py);
          if (t === 'g') drawTileOrFallback(ctx, theme.tuft || theme.ground, pal.grassAlt, px, py);
          else if (t === 'F') drawTileOrFallback(ctx, theme.detail, '#86efac', px, py);
          else if (t === 'P') drawTileOrFallback(ctx, theme.path, '#8b6843', px, py);
          else if (t === 'W') drawTileOrFallback(ctx, waterFrame, '#2563eb', px, py);
          else if (t === 'B') drawTileOrFallback(ctx, theme.bush, '#166534', px, py);
          else if (t === 'R') drawTileOrFallback(ctx, theme.rock, '#64748b', px, py);
          else if (t === 'Z') drawTileOrFallback(ctx, theme.fence, '#78350f', px, py);
          else if (t === 'T') { if (theme.tree) ctx.drawImage(theme.tree, px - 2, py - 12, 36, 44); }
          else if (t === 'A') { if (theme.treeAlt || theme.tree) ctx.drawImage(theme.treeAlt || theme.tree, px - 2, py - 12, 36, 44); }
          else if (t === 'D') {
            drawTileOrFallback(ctx, theme.path, '#8b6843', px, py);
            const dirKey = y === 0 ? 'N' : y === ROOM_TILES - 1 ? 'S' : x === 0 ? 'W' : 'E';
            const nbId = room.doors[dirKey];
            const isOpen = GS.unlockedEdges.has(edgeKey(room.id, nbId));
            drawOrientedTile(ctx, isOpen ? theme.barrierOpen : theme.barrierLocked, '#366328', px, py, dirKey);
          }
        }
      }
    }

    // Begehbares Haus im jeweiligen Welt-Stil
    if (room.house) {
      const hSpr = GS.worldId === 1 ? CutSprites['house_' + room.house.roof] : (theme.house || CutSprites['house_' + room.house.roof]);
      if (hSpr) ctx.drawImage(hSpr, room.house.tx * 32, room.house.ty * 32, 64, 64);
      const doorPx = room.house.doorTx * 32 + 16, doorPy = room.house.doorTy * 32 + 8;
      if (Math.hypot(p.x - doorPx, p.y - doorPy) < 42) {
        drawPrompt(ctx, doorPx, room.house.ty * 32 - 2, GS.hasMap ? '▲ Haus betreten' : '▲ Haus (🗺️ Karte!)', '#fde047');
      }
    }

    if (room.sideDoor) {
      const sdPx = room.sideDoor.tx * 32 + 16;
      if (Math.hypot(p.x - sdPx, p.y - 36) < 48) {
        drawPrompt(ctx, sdPx + 18, 36, GS.hasMap ? '▲ Nebenkammer' : '▲ Archiv (🗺️ Karte!)', '#7dd3fc');
      }
    }

    // Begehbares Händlerzelt mit passgenauem isometrischen Schatten & sauberem Vorplatz
    if (room.tent) {
      const mx = room.tent.tx * 32, my = room.tent.ty * 32;
      const themeNow = CutSprites.worldThemes?.[GS.worldId] || {};

      // Vorplatz-Platten direkt VOR den Zelteingang legen (y + 64), nicht halb unter das Zelt
      drawTileOrFallback(ctx, themeNow.path || CutSprites.tile_path, '#8b6843', mx, my + 64, 32, 32);
      drawTileOrFallback(ctx, themeNow.path || CutSprites.tile_path, '#8b6843', mx + 32, my + 64, 32, 32);

      // Weicher, leicht schräger Bodenschatten exakt unter dem Zeltkörper (kein überstehender Teller mehr!)
      ctx.save();
      ctx.translate(mx + 31, my + 46);
      ctx.rotate(-0.08);
      ctx.fillStyle = 'rgba(0, 0, 0, 0.18)';
      ctx.beginPath();
      ctx.ellipse(0, 0, 39, 13, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(0, 0, 0, 0.26)';
      ctx.beginPath();
      ctx.ellipse(0, 1, 30, 9, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      drawTileOrFallback(ctx, CutSprites.tent_exterior, '#b91c1c', mx - 16, my - 26, 96, 92);

      if (Math.hypot(p.x - (mx + 32), p.y - (my + 68)) < 54) {
        drawPrompt(ctx, mx + 32, my - 26, '▲ Händlerzelt betreten', '#fde047');
      }
    }

    if (room.chest) {
      const cx = room.chest.tx * 32, cy = room.chest.ty * 32;
      const isGold = room.chest.content.isGoldChest;

      ctx.fillStyle = 'rgba(0, 0, 0, 0.30)';
      ctx.beginPath();
      ctx.ellipse(cx + 16, cy + 25, 11, 4, 0, 0, Math.PI * 2);
      ctx.fill();

      const chestSpr = room.chest.opened
        ? (isGold ? (CutSprites.chest_gold_open || CutSprites.chest_gold) : (CutSprites.chest_iron_open || CutSprites.chest_iron))
        : (isGold ? CutSprites.chest_gold : CutSprites.chest_iron);
      drawTileOrFallback(ctx, chestSpr, '#d97706', cx + 3, cy + 2, 26, 26);

      if (!room.chest.opened && Math.hypot(p.x - (cx + 16), p.y - (cy + 16)) < 48) {
        drawPrompt(ctx, cx + 16, cy - 1, isGold ? '[E] Goldtruhe!' : '[E] Truhe öffnen', '#fde047');
      }
    }

    const floatY = Math.sin(tick * 0.12) * 2;
    room.potions.forEach(pot => {
      if (pot.collected) return;
      const isMana = pot.kind === 'mana';
      const fitsBag = canCarryMorePotion(isMana ? 'potion_mana' : 'potion_heal', 1);
      // Wenn noch Platz im Gürtel ist: echte Trankflasche (24x24). Wenn Gürtel voll ist: kleines Herz / Mana-Tropfen (20x20)!
      const spr = fitsBag
        ? (isMana ? CutSprites.icon_potion_mana : CutSprites.icon_potion_heal)
        : (isMana ? (CutSprites.icon_mana || CutSprites.icon_potion_mana) : (CutSprites.icon_heart || CutSprites.icon_potion_heal));
      const size = fitsBag ? 24 : 20;
      const pad = Math.round((32 - size) / 2);
      drawTileOrFallback(ctx, spr, isMana ? '#38bdf8' : '#ef4444', pot.tx * 32 + pad, pot.ty * 32 + pad + floatY, size, size);
    });

    // Schwebende Gebietskarte mitten im Boss-Dungeon (wird direkt bei Berührung eingesammelt!)
    if (room.floorMap && !room.floorMap.collected) {
      const fx = room.floorMap.tx * 32;
      const fy = room.floorMap.ty * 32;
      // Sanfter goldener Leuchtkreis auf den Steinfliesen
      ctx.save();
      ctx.fillStyle = `rgba(250, 204, 21, ${0.18 + Math.sin(tick * 0.1) * 0.08})`;
      ctx.beginPath();
      ctx.arc(fx + 16, fy + 18, 15, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      drawTileOrFallback(ctx, CutSprites.icon_map, '#facc15', fx + 2, fy + 2 + floatY, 28, 28);
      if (Math.hypot(p.x - (fx + 16), p.y - (fy + 16)) < 56) {
        drawPrompt(ctx, fx + 16, fy - 2, '🗺️ Berühren für Dungeon-Karte!', '#fde047');
      }
    }

    if (room.enemy && !room.enemy.defeated) {
      const en = room.enemy, def = ENEMY_DEFS[en.type];
      const box = def.boxSize;

      ctx.fillStyle = 'rgba(0, 0, 0, 0.30)';
      ctx.beginPath();
      ctx.ellipse(Math.round(en.x), Math.round(en.y + 6), def.kind === 'champion' ? 18 : 11, 4, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.save();
      ctx.translate(Math.round(en.x), Math.round(en.y));
      if (en.quizCooldown > 0) ctx.globalAlpha = 0.55 + Math.sin(tick * 0.2) * 0.15;
      if (en.hitFlash > 0) ctx.filter = 'brightness(2.2)';
      if (en.facing === 'left') ctx.scale(-1, 1);

      if (def.kind === 'mob') {
        const mobFrames = CutSprites.worldMobFrames?.[GS.worldId]?.[en.type] || CutSprites[`${def.sprite}_frames`];
        const lunge = en.attackTimer > 0 ? Math.sin((en.attackTimer / en.attackDuration) * Math.PI) * 6 : 0;
        if (mobFrames?.length) {
          drawBlendedFrames(ctx, mobFrames, en.animPos, -Math.round(box / 2) + lunge, -Math.round(box * 0.72), box, box);
        }
      } else {
        const walkFrames = CutSprites[`enemy_${en.type}_walk`];
        const atkFrames = CutSprites[`enemy_${en.type}_attack`];
        const drawX = -Math.round(box / 2);
        const drawY = -Math.round(box * 0.88) + 4;

        if (en.attackTimer > 0 && atkFrames?.length) {
          const progress = ((en.attackDuration - en.attackTimer) / en.attackDuration) * (atkFrames.length - 0.01);
          drawBlendedFrames(ctx, atkFrames, progress, drawX, drawY, box, box);
        } else if (walkFrames?.length) {
          drawBlendedFrames(ctx, walkFrames, en.animPos, drawX, drawY, box, box);
        }
      }
      ctx.restore();

      if (en.hitFlash > 0) en.hitFlash--;

      if (en.maxHp > 1) {
        const bw = 66, bh = 8;
        const bx = Math.round(en.x - bw / 2);
        const by = Math.round(en.y - 62);
        ctx.fillStyle = 'rgba(15, 23, 42, 0.92)';
        ctx.fillRect(bx - 1, by - 1, bw + 2, bh + 2);
        ctx.fillStyle = '#dc2626';
        ctx.fillRect(bx, by, Math.round((en.hp / en.maxHp) * bw), bh);
        ctx.strokeStyle = '#fde047';
        ctx.lineWidth = 1;
        ctx.strokeRect(bx - 1, by - 1, bw + 2, bh + 2);
      }

      if (en.quizCooldown > 0) {
        const secLeft = Math.ceil(en.quizCooldown / 60);
        drawPrompt(ctx, en.x, en.y - (def.kind === 'champion' ? 48 : 28), `⏳ Abklingzeit: ${secLeft}s`, '#fbbf24');
      } else if (Math.hypot(p.x - en.x, p.y - en.y) < 84) {
        let canFight = true;
        let label = `[E] ${getEnemyDisplayName(en.type, GS.worldId)} bekämpfen!`;
        if (!GS.isBossDungeon) {
          if (def.isEndGuard) {
            canFight = GS.inventory.size >= GS.activeItems.length;
            if (!canFight) label = `⚠️ Braucht alle ${GS.activeItems.length} Artefakte`;
          } else {
            const w = GS.activeItems.find(i => i.target === en.type);
            canFight = !w || (GS.inventory.has(w.id) && GS.equippedWeaponId === w.id);
            if (!canFight) {
              label = GS.inventory.has(w.id) ? `✋ Wähle [${w.short}] aus!` : `⚠️ Fehlt: ${w.short}`;
            }
          }
        }
        drawPrompt(ctx, en.x, en.y - (def.kind === 'champion' ? 48 : 28), label, canFight ? '#4ade80' : '#fca5a5');
      }
    }
  }

  // Physische Welt-Siegestruhe nach Sieg über den Endwächter / Dungeon-Boss
  if (room.id === GS.finalRoomId && GS.victoryChest) {
    const vc = GS.victoryChest;
    const pulse = 0.24 + Math.sin(tick * 0.12) * 0.10;
    const auraCols = {
      1: `rgba(52, 211, 153, ${pulse})`,
      2: `rgba(251, 113, 133, ${pulse})`,
      3: `rgba(56, 189, 248, ${pulse})`,
      4: `rgba(250, 204, 21, ${pulse})`
    };
    ctx.save();
    ctx.fillStyle = auraCols[GS.worldId] || auraCols[1];
    ctx.beginPath();
    ctx.arc(vc.x, vc.y + 4, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    ctx.fillStyle = 'rgba(0, 0, 0, 0.35)';
    ctx.beginPath();
    ctx.ellipse(vc.x, vc.y + 12, 14, 5, 0, 0, Math.PI * 2);
    ctx.fill();

    const sprKey = vc.opened ? `chest_${vc.tier}_open` : `chest_${vc.tier}`;
    const vcSpr = CutSprites[sprKey] || (vc.opened ? CutSprites.chest_gold_open : CutSprites.chest_gold);
    drawTileOrFallback(ctx, vcSpr, '#f59e0b', vc.x - 16, vc.y - 16, 32, 32);

    if (!vc.opened) {
      drawPrompt(ctx, vc.x, vc.y - 18, '🎁 [E] Siegestruhe plündern!', '#fde047');
    }
  }

  // Mitlaufendes Haustier
  if (GS.petCompanion) {
    const pet = GS.petCompanion;
    const petFrames = (pet.isMoving ? CutSprites[`${pet.id}_walk`] : CutSprites[`${pet.id}_idle`])
      || CutSprites[`${pet.id}_frames`];
    if (pet.id === 'pet_lumina' && !petFrames?.length) drawProceduralLuminaPet(ctx, pet.x, pet.y + 8, tick, 1);
    // Nur der Astral-Rochen (pet_owl) schwebt in der Luft – Kitz, Otter & Waschbär laufen auf dem Boden!
    const floatBob = pet.id === 'pet_lumina' ? Math.sin(tick * 0.14) * 2.4 - 3 : 0;
    ctx.fillStyle = 'rgba(0, 0, 0, 0.24)';
    ctx.beginPath();
    ctx.ellipse(Math.round(pet.x), Math.round(pet.y + 8), 8, 3, 0, 0, Math.PI * 2);
    ctx.fill();
    if (petFrames?.length) {
      ctx.save();
      ctx.translate(Math.round(pet.x), Math.round(pet.y + 8 + floatBob));
      if (pet.facing === 'left') ctx.scale(-1, 1);
      drawBlendedFrames(ctx, petFrames, pet.animPos, -18, -34, 36, 36);
      ctx.restore();
    }
  }

  drawHeroFootAura(ctx, p.x, p.y + 8, playerState.equippedAura, tick, 14, 5.5);

  // Held (Stiefelsohlen landen mit dy = -43 exakt bei p.y + 8 auf Schatten & Aura!)
  const outfit = GS.outfitId;
  const isInvuln = p.invulnTimer > 0;
  const heroAlpha = isInvuln ? (Math.floor(tick / 4) % 2 === 0 ? 0.32 : 0.92) : 1.0;

  ctx.fillStyle = 'rgba(0, 0, 0, 0.28)';
  ctx.beginPath();
  ctx.ellipse(Math.round(p.x), Math.round(p.y + 8), 10, 4, 0, 0, Math.PI * 2);
  ctx.fill();

  if (isInvuln) {
    ctx.save();
    ctx.strokeStyle = 'rgba(125, 211, 252, 0.65)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(Math.round(p.x), Math.round(p.y - 10), 17, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  ctx.save();
  const vertBounce = p.movingVerticalOnly ? Math.abs(Math.sin((p.animPos || 0) * 1.3)) * -2.5 : 0;
  ctx.translate(Math.round(p.x), Math.round(p.y + vertBounce));
  if (p.facing === 'left') ctx.scale(-1, 1);

  const heroPose = p.attackTimer > 0 ? 'attack' : (p.isMoving ? 'run' : 'idle');
  const heroAnim = p.attackTimer > 0
    ? ((18 - p.attackTimer) / 18) * ((CutSprites[`hero_${outfit}_attack`]?.length || 4) - 0.01)
    : (p.animPos || 0);

  drawPaperDollHero(ctx, {
    outfitId: outfit,
    pose: heroPose,
    animPos: heroAnim,
    dx: -26,
    dy: -43,
    w: 52,
    h: 52,
    alpha: heroAlpha,
    equippedGear: playerState.equippedGear,
    isAttacking: p.attackTimer > 0,
    tick
  });
  ctx.restore();

  // 2.5D-Überlappung (Bäume, Kakteen, Kristalltürme & Säulen vor dem Helden) + Biom-Partikel
  if (!room.isInterior) {
    const theme = CutSprites.worldThemes?.[GS.worldId] || CutSprites.worldThemes?.[1] || {};
    const heroFootRow = Math.floor((p.y + 10) / 32);
    for (let y = Math.max(0, heroFootRow + 1); y < ROOM_TILES; y++) {
      for (let x = 0; x < ROOM_TILES; x++) {
        const t = room.tiles[y][x];
        const px = x * 32, py = y * 32;
        if (!inDungeon && t === 'T' && theme.tree) ctx.drawImage(theme.tree, px - 2, py - 12, 36, 44);
        else if (!inDungeon && t === 'A' && (theme.treeAlt || theme.tree)) ctx.drawImage(theme.treeAlt || theme.tree, px - 2, py - 12, 36, 44);
        else if (inDungeon && t === 'L' && theme.dgPillar) ctx.drawImage(theme.dgPillar, px + 2, py - 4, 28, 36);
      }
    }

    // Dezente Physik-Atmosphäre für Welt 2 (Glutfunken), Welt 3 (Sternenstaub) & Welt 4 (Goldstaub)
    if (GS.worldId >= 2) {
      ctx.save();
      for (let i = 0; i < 14; i++) {
        const seed = i * 73.1;
        let px, py, col;
        if (GS.worldId === 2) {
          px = (seed * 13 + Math.sin(tick * 0.04 + i) * 14) % 416;
          py = (416 - ((tick * (0.7 + (i % 3) * 0.25) + seed * 9) % 416));
          col = i % 2 === 0 ? '#fb923c' : '#fde047';
        } else if (GS.worldId === 3) {
          px = (seed * 17 + Math.sin(tick * 0.025 + i) * 20) % 416;
          py = (416 - ((tick * 0.35 + seed * 11) % 416));
          col = i % 2 === 0 ? '#67e8f9' : '#e879f9';
        } else {
          px = (seed * 19 + Math.cos(tick * 0.02 + i) * 16) % 416;
          py = ((tick * 0.28 + seed * 7) % 416);
          col = '#fde68a';
        }
        ctx.globalAlpha = 0.28 + Math.sin(tick * 0.07 + i) * 0.18;
        ctx.fillStyle = col;
        ctx.fillRect(Math.round((px + 416) % 416), Math.round((py + 416) % 416), 2, 2);
      }
      ctx.restore();
    }
  }

  // Fliegende Spezialwaffen
  if (GS.projectiles && GS.projectiles.length > 0) {
    GS.projectiles.forEach(pr => {
      ctx.save();
      ctx.translate(Math.round(pr.x), Math.round(pr.y));
      const wDef = getOverworldWeapons(GS.worldId).find(w => w.id === pr.weaponId);
      const spr = wDef ? CutSprites[wDef.sprite] : null;

      if (pr.weaponId === 'flamebow') {
        ctx.rotate(Math.atan2(pr.vy, pr.vx));
        const beamCol = GS.worldId === 3 ? '#38bdf8' : (GS.worldId === 4 ? '#facc15' : '#f97316');
        ctx.fillStyle = beamCol; ctx.fillRect(-14, -3, 22, 6);
        ctx.fillStyle = '#ffffff'; ctx.fillRect(-8, -1.5, 16, 3);
      } else if (pr.weaponId === 'icesword') {
        ctx.rotate(Math.atan2(pr.vy, pr.vx));
        ctx.strokeStyle = GS.worldId === 2 ? '#fb923c' : (GS.worldId === 3 ? '#c084fc' : '#38bdf8');
        ctx.lineWidth = 3.5;
        ctx.beginPath(); ctx.arc(0, 0, 14, -1.1, 1.1); ctx.stroke();
        if (spr) ctx.drawImage(spr, -12, -12, 24, 24);
      } else {
        ctx.rotate(pr.rot);
        if (spr) ctx.drawImage(spr, -13, -13, 26, 26);
      }
      ctx.restore();
    });
  }

  // Fliegende Boss-Feuerbälle in der jeweiligen Weltfarbe
  if (GS.enemyProjectiles && GS.enemyProjectiles.length > 0) {
    const orbCols = WORLD_BOSS_ORB_COLORS[GS.worldId] || WORLD_BOSS_ORB_COLORS[1];
    GS.enemyProjectiles.forEach(ep => {
      const r = ep.radius + 4;
      const g = ctx.createRadialGradient(ep.x, ep.y, 1.5, ep.x, ep.y, r);
      g.addColorStop(0, orbCols.core);
      g.addColorStop(0.5, orbCols.mid);
      g.addColorStop(1, orbCols.glow);
      ctx.save();
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(ep.x, ep.y, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });
  }

  // Schwebende Rubin-Animation
  // Schwebende Welt-Edelstein- & Akademie-Diamant-Animation über dem Heldenkopf
  if (GS.floatingRewards && GS.floatingRewards.length > 0) {
    const fallbackGemMeta = getWorldGemMeta(GS.worldId);
    GS.floatingRewards.forEach(fr => {
      const progress = fr.age / fr.maxAge;
      const alpha = progress < 0.72 ? 1 : Math.max(0, 1 - (progress - 0.72) / 0.28);
      const scale = fr.age < 10 ? 0.7 + (fr.age / 10) * 0.45 : 1.06;
      const cx = Math.round(p.x), cy = Math.round(p.y + fr.offsetY);

      ctx.save();
      ctx.globalAlpha = alpha;
      fr.sparks.forEach((s, idx) => {
        if (fr.age > 38) return;
        ctx.fillStyle = idx % 2 === 0 ? '#fde047' : (fr.sparkCol || '#34d399');
        ctx.fillRect(Math.round(cx + s.ox), Math.round(cy + s.oy), 2, 2);
      });

      ctx.translate(cx, cy);
      ctx.scale(scale, scale);
      const suffix = fr.extraTag ? ` ${fr.extraTag}` : (fr.doubled ? ' (2x!)' : '');
      const label = `+${fr.amount}${suffix}`;
      ctx.font = '900 12px Inter, sans-serif';
      const textW = ctx.measureText(label).width;
      const totalW = 18 + textW;
      const startX = -Math.round(totalW / 2);

      ctx.fillStyle = 'rgba(15, 23, 42, 0.90)';
      ctx.beginPath();
      ctx.roundRect(startX - 5, -10, totalW + 10, 20, 8);
      ctx.fill();
      ctx.strokeStyle = fr.borderCol || '#34d399';
      ctx.lineWidth = fr.kind === 'diamond' ? 1.6 : 1.2;
      ctx.stroke();

      const iconSpr = CutSprites[fr.spriteKey] || CutSprites[fallbackGemMeta.key] || CutSprites.icon_ruby;
      if (iconSpr) ctx.drawImage(iconSpr, startX, -8, 15, 15);
      ctx.fillStyle = fr.textCol || '#a7f3d0';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(label, startX + 17, 0);
      ctx.restore();
    });
  }

  // Dezenter, halbtransparenter Richtungs-Indikator nur während aktivem Finger-Ziehen
  if (touchJoy.active && touchJoy.maxTravelPx > 9) {
    const rect = canvas.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
      const sx = ((touchJoy.startClientX - rect.left) / rect.width) * canvas.width;
      const sy = ((touchJoy.startClientY - rect.top) / rect.height) * canvas.height;
      const cx = ((touchJoy.curClientX - rect.left) / rect.width) * canvas.width;
      const cy = ((touchJoy.curClientY - rect.top) / rect.height) * canvas.height;

      ctx.save();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.22)';
      ctx.fillStyle = 'rgba(15, 23, 42, 0.18)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(sx, sy, 22, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = 'rgba(250, 204, 21, 0.55)';
      ctx.beginPath();
      ctx.arc(cx, cy, 9, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

}

function drawPrompt(ctx, x, y, text, color) {
  ctx.save();
  // Unsichtbare Emoji-Varianten-Selektoren (FE0F) entfernen -> verhindert den iOS-Safari-Versatz im Canvas!
  const cleanText = String(text || '').replace(/\uFE0F/g, '');
  ctx.font = 'bold 10px -apple-system, BlinkMacSystemFont, "Inter", sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';

  const padX = 6;
  const textW = Math.ceil(ctx.measureText(cleanText).width);
  const w = textW + padX * 2;
  const h = 16;
  const bx = Math.round(Math.max(4, Math.min(416 - w - 4, x - w / 2)));
  const by = Math.round(Math.max(4, y - h));

  ctx.fillStyle = 'rgba(15, 23, 42, 0.92)';
  ctx.fillRect(bx, by, w, h);
  ctx.strokeStyle = color;
  ctx.lineWidth = 1;
  ctx.strokeRect(bx + 0.5, by + 0.5, w - 1, h - 1);

  ctx.fillStyle = color;
  ctx.fillText(cleanText, bx + padX, by + Math.round(h / 2) + 0.5);
  ctx.restore();
}

function setupControls() {
  window.addEventListener('keydown', e => {
    keys[e.code] = true;
    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code) && GS?.active && !GS.paused) {
      e.preventDefault();
    }
    if ((e.code === 'Space' || e.code === 'KeyE') && !e.repeat && GS?.active && !GS.paused) performAction();

    if (GS?.active && !GS.paused && !GS.isBossDungeon) {
      const digitMatch = ['Digit1', 'Digit2', 'Digit3', 'Digit4'].indexOf(e.code);
      if (digitMatch !== -1 && GS.activeItems[digitMatch]) {
        const cand = GS.activeItems[digitMatch];
        if (GS.inventory.has(cand.id)) {
          GS.equippedWeaponId = cand.id;
          SoundFX.interact();
          showToast(`${cand.name} ausgewählt!`, '✋');
          updateDungeonHUD();
        }
      } else if (e.code === 'KeyQ' && !e.repeat && GS.inventory.size > 0) {
        const ownedList = GS.activeItems.filter(i => GS.inventory.has(i.id));
        const curIdx = ownedList.findIndex(i => i.id === GS.equippedWeaponId);
        const nextW = ownedList[(curIdx + 1) % ownedList.length];
        GS.equippedWeaponId = nextW.id;
        SoundFX.interact();
        showToast(`${nextW.name} ausgewählt!`, '🔄');
        updateDungeonHUD();
      }
    }
  });
  window.addEventListener('keyup', e => { keys[e.code] = false; });

  document.querySelectorAll('.dpad-btn').forEach(btn => {
    const dir = btn.dataset.dir;
    const on = ev => { ev.preventDefault(); touchDirs[dir] = true; btn.classList.add('active'); };
    const off = ev => { ev.preventDefault(); touchDirs[dir] = false; btn.classList.remove('active'); };
    btn.addEventListener('mousedown', on); btn.addEventListener('mouseup', off); btn.addEventListener('mouseleave', off);
    btn.addEventListener('touchstart', on, { passive: false }); btn.addEventListener('touchend', off, { passive: false });
  });

  const toggleDpadBtn = document.getElementById('btn-toggle-classic-dpad');
  if (toggleDpadBtn) toggleDpadBtn.onclick = e => { e.preventDefault(); performAction(); };

  document.getElementById('btnUseMana').onclick = () => {
    if (!activeQuiz || activeQuiz.answered || activeQuiz.hintUsed || GS.mana <= 0) return;

    const freeChance = GS.heroStats?.freeHintChancePct || 0;
    const isFreeHint = Math.random() * 100 < freeChance;
    if (!isFreeHint) {
      GS.mana = Math.max(0, GS.mana - 1);
      GS.manaSpent += 1;
    } else {
      showToast('🔮 Gratis-Tipp ausgelöst (0 Mana verbraucht)!', '✨');
    }

    activeQuiz.hintUsed = true;
    SoundFX.hint();
    document.getElementById('quizHintText').textContent = activeQuiz.qObj.hint;
    document.getElementById('quizHintBox').classList.remove('hidden');

    const wrongIdx = activeQuiz.opts.map((o, i) => (!o.isCorrect ? i : -1)).filter(i => i !== -1);
    const btns = document.querySelectorAll('#quizOptionsContainer .quiz-option');
    shuffle(wrongIdx).slice(0, 2).forEach(i => { btns[i].classList.add('eliminated'); btns[i].disabled = true; });
    refreshQuizHeader();
    updateDungeonHUD();
  };

  document.getElementById('btnCancelQuiz').onclick = () => {
    if (!activeQuiz || activeQuiz.answered) return;
    GS.quizCancels = (GS.quizCancels || 0) + 1;
    clearQuizTimer();
    const cb = activeQuiz.onCancel;
    setQuizScrollLock(false);
    document.getElementById('quizModal').classList.add('hidden');
    GS.paused = false;
    MusicEngine.setDucked(false);
    activeQuiz = null;
    if (cb) cb();
  };

  document.getElementById('btnContinueQuiz').onclick = () => {
    if (!activeQuiz) return;
    const copy = activeQuiz;
    setQuizScrollLock(false);
    document.getElementById('quizModal').classList.add('hidden');
    GS.paused = false;
    MusicEngine.setDucked(false);
    activeQuiz = null;

    if (copy.wasCorrect) {
      copy.onSuccess?.();
      if (GS && !GS.paused && GS.pendingRubyPopup) {
        const pop = GS.pendingRubyPopup;
        GS.pendingRubyPopup = null;
        spawnRubyOverhead(pop.amount, pop.doubled, pop.diamonds || 0);
      }
    } else {
      if (GS) GS.pendingRubyPopup = null;
      copy.onFail?.();
    }
  };

  // --- UNSICHTBARER FLOATING-JOYSTICK (OPTisch & TECHNISCH FÜR iOS SAFARI + ANDROID OPTIMIERT) ---
  const canvasEl = document.getElementById('gameCanvas');
  if (canvasEl) {
    const DEADZONE_PX = 7;
    const MAX_RADIUS_PX = 36;

    const startJoy = (clientX, clientY, id) => {
      if (!GS?.active || GS.paused || touchJoy.active) return;
      touchJoy.active = true;
      touchJoy.pointerId = id;
      touchJoy.startClientX = clientX;
      touchJoy.startClientY = clientY;
      touchJoy.curClientX = clientX;
      touchJoy.curClientY = clientY;
      touchJoy.initialClientX = clientX;
      touchJoy.initialClientY = clientY;
      touchJoy.maxTravelPx = 0;
      touchJoy.downTime = performance.now();
      touchJoy.vx = 0;
      touchJoy.vy = 0;
    };

    const moveJoy = (clientX, clientY) => {
      if (!touchJoy.active) return;
      if (!GS?.active || GS.paused) { resetTouchJoystick(); return; }

      touchJoy.curClientX = clientX;
      touchJoy.curClientY = clientY;

      const totalFromInit = Math.hypot(
        clientX - touchJoy.initialClientX,
        clientY - touchJoy.initialClientY
      );
      if (totalFromInit > touchJoy.maxTravelPx) touchJoy.maxTravelPx = totalFromInit;

      let dx = clientX - touchJoy.startClientX;
      let dy = clientY - touchJoy.startClientY;
      let dist = Math.hypot(dx, dy);

      if (dist > MAX_RADIUS_PX) {
        touchJoy.startClientX = clientX - (dx / dist) * MAX_RADIUS_PX;
        touchJoy.startClientY = clientY - (dy / dist) * MAX_RADIUS_PX;
        dx = clientX - touchJoy.startClientX;
        dy = clientY - touchJoy.startClientY;
        dist = MAX_RADIUS_PX;
      }

      if (dist < DEADZONE_PX) {
        touchJoy.vx = 0;
        touchJoy.vy = 0;
        touchDirs.up = touchDirs.down = touchDirs.left = touchDirs.right = false;
      } else {
        touchJoy.vx = dx / dist;
        touchJoy.vy = dy / dist;
        touchDirs.up    = touchJoy.vy < -0.45;
        touchDirs.down  = touchJoy.vy >  0.45;
        touchDirs.left  = touchJoy.vx < -0.45;
        touchDirs.right = touchJoy.vx >  0.45;
      }
    };

    const endJoy = () => {
      if (!touchJoy.active) return;
      const wasQuickTap = touchJoy.maxTravelPx < 10 && (performance.now() - touchJoy.downTime) < 280;
      resetTouchJoystick();
      if (wasQuickTap && GS?.active && !GS.paused) performAction();
    };

    // Native Touch-Events für iPhone (iOS Safari) & Android
    canvasEl.addEventListener('touchstart', (e) => {
      if (!GS?.active || GS.paused) return;
      e.preventDefault();
      if (!touchJoy.active && e.changedTouches.length > 0) {
        const t = e.changedTouches[0];
        startJoy(t.clientX, t.clientY, t.identifier);
      }
    }, { passive: false });

    canvasEl.addEventListener('touchmove', (e) => {
      if (!touchJoy.active) return;
      e.preventDefault();
      for (let i = 0; i < e.changedTouches.length; i++) {
        const t = e.changedTouches[i];
        if (t.identifier === touchJoy.pointerId) {
          moveJoy(t.clientX, t.clientY);
          break;
        }
      }
    }, { passive: false });

    canvasEl.addEventListener('touchend', (e) => {
      for (let i = 0; i < e.changedTouches.length; i++) {
        if (e.changedTouches[i].identifier === touchJoy.pointerId) {
          e.preventDefault();
          endJoy();
          break;
        }
      }
    }, { passive: false });

    canvasEl.addEventListener('touchcancel', () => resetTouchJoystick());

    // Maus-Fallback zum Testen am PC / in VS Code
    canvasEl.addEventListener('mousedown', (e) => {
      if (e.button === 0) startJoy(e.clientX, e.clientY, 'mouse');
    });
    window.addEventListener('mousemove', (e) => {
      if (touchJoy.active && touchJoy.pointerId === 'mouse') moveJoy(e.clientX, e.clientY);
    });
    window.addEventListener('mouseup', () => {
      if (touchJoy.active && touchJoy.pointerId === 'mouse') endJoy();
    });
  }

  const quickActBtn = document.getElementById('btnQuickAction');
  if (quickActBtn) {
    quickActBtn.addEventListener('touchstart', (e) => { e.preventDefault(); performAction(); }, { passive: false });
    quickActBtn.addEventListener('click', (e) => { e.preventDefault(); performAction(); });
  }

  if (toggleDpadBtn) {
    toggleDpadBtn.onclick = () => {
      document.getElementById('classic-dpad-box')?.classList.toggle('hidden');
    };
  }

}

export function isDungeonRunning() { return Boolean(GS && GS.active); }

export function teacherDungeonUnlockAll() {
  if (!GS || !GS.active) return;
  GS.rooms.forEach(r => {
    r.visited = true;
    Object.values(r.doors).forEach(nbId => GS.unlockedEdges.add(edgeKey(r.id, nbId)));
    if (r.chest) {
      r.chest.opened = true;
      if (r.chest.content.itemId) GS.inventory.add(r.chest.content.itemId);
    }
  });
  if (GS.activeItems[0]) GS.equippedWeaponId = GS.activeItems[0].id;
  GS.hasMap = true;
  GS.ironKeys = 5;
  GS.hasBossKey = true;
  GS.hearts = GS.maxHearts;
  GS.mana = GS.maxMana;
  updateDungeonHUD();
  showToast('🛠️ Lehrer-Cheat: Karte aufgedeckt, alle Wege offen, Schlüssel & Artefakte erhalten!', '🛠️');
}

export function teacherDungeonInstantWin() {
  if (!GS || !GS.active) return;
  clearQuizTimer();
  closeMarketOverlay();
  document.getElementById('quizModal').classList.add('hidden');
  GS.paused = false;
  GS.wrongAnswers = 0;
  GS.hearts = GS.maxHearts;
  GS.mana = GS.maxMana;
  GS.rooms.forEach(r => {
    r.visited = true;
    if (r.chest) r.chest.opened = true;
    if (r.enemy) r.enemy.defeated = true;
  });
  GS.maxStreak = 10;
  GS.heartsLost = 0;
  GS.bossRoomHits = 0;
  GS.manaSpent = 0;
  GS.bagPotionsUsed = 0;
  GS.scrollUsedInRun = false;
  GS.hourglassActive = false;
  GS.quizCancels = 0;
  GS.gemsSpentInRun = 0;
  GS.answeredQuestionsCount = 5;
  GS.totalAnswerTimeMs = 25000; // Ø 5,0s
  const needsMap = (GS.subConfig?.id && ['1-2', '2-3', '3-1', '4-3'].includes(GS.subConfig.id));
  GS.hasMap = needsMap;
  finishVictory();
}

export function getDungeonInventorySnapshot() {
  if (!GS || !GS.active) return null;
  const visitedCount = GS.rooms.filter(r => r.visited).length;
  return {
    active: true,
    subName: GS.subConfig?.name || '',
    hasMap: Boolean(GS.hasMap),
    exploredText: `${visitedCount}/${GS.rooms.length} Orte`,
    missions: evaluateSublevelMissions(GS),
    drawMinimapTo(targetCanvas) {
      const orig = document.getElementById('minimapCanvas');
      drawMinimap();
      if (orig && targetCanvas) {
        const tctx = targetCanvas.getContext('2d');
        tctx.clearRect(0, 0, targetCanvas.width, targetCanvas.height);
        tctx.drawImage(orig, 0, 0, targetCanvas.width, targetCanvas.height);
      }
    }
  };
}