// js/catalog.js
import { QUESTIONS_W1 } from './questions/world1.js';
import { QUESTIONS_W2 } from './questions/world2.js';
import { QUESTIONS_W3 } from './questions/world3.js';
import { QUESTIONS_W4 } from './questions/world4.js';

import { QUESTIONS_9_W1 } from './questions9/world1.js';
import { QUESTIONS_9_W2 } from './questions9/world2.js';
import { QUESTIONS_9_W3 } from './questions9/world3.js';
import { QUESTIONS_9_W4 } from './questions9/world4.js';

import { CAMPAIGNS_V3, getCampaignMeta } from './curriculumV3.js';

import { getMathWorldQuestionsV33 } from './questionEngineV3.js';
import { getScienceWorldQuestionsV33 } from './questionScienceV3.js';

export const POTION_CATALOG = [
  {
    id: 'potion_heal',
    name: 'Heiltrank',
    icon: '🧪',
    price: 5,
    effect: 'Füllt im Level sofort +1 Herz auf – ideal für den Volle-Herzen-Stern am Ende!'
  },
  {
    id: 'potion_mana',
    name: 'Manatrank',
    icon: '🔷',
    price: 5,
    effect: 'Füllt im Level +2 Mana auf – sichert dir nach Tipps den Volles-Mana-Stern!'
  },
  {
    id: 'potion_shield',
    name: 'Schutz-Elixier',
    icon: '🛡️',
    price: 5,
    effect: 'Blockt im Level automatisch 1x den Herzverlust bei einem Fehler oder Konter!'
  },
  {
    id: 'potion_hourglass',
    name: 'Chronos-Sanduhr',
    icon: '⏳',
    price: 10,
    effect: 'Verdoppelt in Boss- und Endgegner-Kämpfen die Bedenkzeit pro Frage (90s im Unterlevel / 60s beim Welt-Boss)!'
  },
  {
    id: 'potion_scroll',
    name: 'Schriftrolle der Weisheit',
    icon: '📜',
    price: 20,
    effect: 'Seltener Joker (max. 1x pro Unterlevel): Löst eine Frage sofort richtig inkl. Merksatz – ohne Mana-Verlust!'
  }
];

export function getWorldTrophies(worldId) {
  return [
    { id: `t${worldId}_sub1`,     code: 'sub1',     name: `Etappensieg ${worldId}.1`,              sprite: 'trophy_sub1',     icon: '🗝️', desc: `Schließe Unterlevel ${worldId}.1 erfolgreich ab.` },
    { id: `t${worldId}_boss`,     code: 'boss',     name: `Boss-Bezwinger (Welt ${worldId})`,      sprite: 'trophy_boss',     icon: '⚔️', desc: `Besiege den Endboss von Level ${worldId}.` },
    { id: `t${worldId}_no_wrong`, code: 'no_wrong', name: 'Fehlerfreier Geist',                    sprite: 'trophy_no_wrong', icon: '📖', desc: 'Schaffe ein Unterlevel ohne eine einzige falsche Antwort.' },
    { id: `t${worldId}_no_mana`,  code: 'no_mana',  name: 'Reines Wissen',                         sprite: 'trophy_no_mana',  icon: '🔮', desc: 'Schaffe ein Unterlevel, ohne Mana für Tipps einzusetzen.' },
    { id: `t${worldId}_no_heal`,  code: 'no_heal',  name: 'Eiserne Disziplin',                     sprite: 'trophy_no_heal',  icon: '🛡️', desc: 'Schaffe ein Unterlevel komplett ohne Heiltrank-Einsatz.' },
    { id: `t${worldId}_defeated`, code: 'defeated', name: 'Stehaufmännchen',                       sprite: 'trophy_defeated', icon: '💀', desc: 'Werde in dieser Welt einmal besiegt – aus Fehlern wird man klug!' },
    { id: `t${worldId}_pet`,      code: 'pet',      name: 'Treuer Gefährte',                       sprite: 'trophy_pet',      icon: '🐾', desc: `Ziehe das seltene Haustier für Welt ${worldId} aus der Goldtruhe.` },
    { id: `t${worldId}_chest`,    code: 'chest',    name: 'Glücks-Gelehrter',                      sprite: 'trophy_chest',    icon: '📜', desc: `Ziehe die geheime Sammler-Urkunde aus der Goldtruhe in Welt ${worldId}.` },
    { id: `t${worldId}_5stars`,   code: '5stars',   name: 'Perfekte 5 Sterne',                     sprite: 'trophy_5stars',   icon: '💎', desc: 'Schließe ein Unterlevel in dieser Welt mit allen 5 Sternen ab.' },
    { id: `t${worldId}_master`,   code: 'master',   name: `Großmeister-Trophäe (Welt ${worldId})`, sprite: 'trophy_master',   icon: '🏆', desc: `Erhalte alle anderen 9 Trophäen dieser Welt -> Aktiviert DOPPELTE RUBINE in Welt ${worldId}!` }
  ];
}

const SHARED_PETS = {
  1: {
    id: 'pet_salamander',
    name: 'Farn-Kitz Silvan',
    icon: '🦌',
    shortBonus: '+1 ❤️ Max-Herz',
    effect: 'Natur-Vitalität: Wenn ausgerüstet, startest du jedes Level mit +1 Extra-Maximalherz!'
  },
  2: {
    id: 'pet_phoenix',
    name: 'Perlen-Otter Lumi',
    icon: '🦦',
    shortBonus: '1× 🛡️ Start-Schild',
    effect: 'Wasserschild: Wenn ausgerüstet, startest du jedes Level automatisch mit 1× aktivem Schutz-Schild!'
  },
  3: {
    id: 'pet_owl',
    name: 'Astral-Rochen Nova',
    icon: '✨',
    shortBonus: '+1 💧 Max-Mana',
    effect: 'Kosmisches Wissen: Wenn ausgerüstet, startest du jedes Level mit +1 Extra-Mana für Tipps!'
  },
  4: {
    id: 'pet_griffin',
    name: 'Kupfer-Waschbär Tinko',
    icon: '⚙️',
    shortBonus: '+15s Boss & +1 💎',
    effect: 'Uhrwerk-Tüftler: Wenn ausgerüstet, +15s Extra-Zeit bei allen Boss-/Wächter-Fragen & +1 Extra-Edelstein pro richtiger Antwort!'
  }
};

const WORLD_PALETTES = {
  1: { grassMain: '#5a8f29', grassAlt: '#639c2e', grassBoss: '#3f681c' },
  2: { grassMain: '#7c4a27', grassAlt: '#8f562e', grassBoss: '#592e18' },
  3: { grassMain: '#2e6f73', grassAlt: '#388287', grassBoss: '#1e4d52' },
  4: { grassMain: '#697029', grassAlt: '#7c8532', grassBoss: '#494f1a' }
};

const DEFAULT_WORLD_EQUIPMENT = {
  1: [
    { id: 'eq_heart_1', isHeartBonus: true, sprite: 'eq_w1_armor', name: 'Smaragd-Lederpanzer', icon: '🦺', effect: 'Erhöht deine maximalen Herzen in Welt 1 dauerhaft um +1!' },
    { id: 'eq_streak_1', sprite: 'eq_w1_ring', name: 'Smaragd-Siegelring', icon: '💍', effect: 'Gibt +2 Extra-Edelsteine bei jeder richtigen Antwort-Serie in Welt 1.' }
  ],
  2: [
    { id: 'eq_heart_2', isHeartBonus: true, sprite: 'eq_w2_mirror', name: 'Rubin-Spiegelschild', icon: '🪞', effect: 'Erhöht deine maximalen Herzen in Welt 2 dauerhaft um +1!' },
    { id: 'eq_streak_2', sprite: 'eq_w2_amulet', name: 'Rubin-Amulett', icon: '📿', effect: 'Gibt +2 Extra-Edelsteine bei jeder richtigen Antwort-Serie in Welt 2.' }
  ],
  3: [
    { id: 'eq_heart_3', isHeartBonus: true, sprite: 'eq_w3_armor', name: 'Astral-Brustplatte', icon: '🛡️', effect: 'Erhöht deine maximalen Herzen in Welt 3 dauerhaft um +1!' },
    { id: 'eq_streak_3', sprite: 'eq_w3_jewel', name: 'Saphir-Fokusring', icon: '💍', effect: 'Gibt +2 Extra-Edelsteine bei jeder richtigen Antwort-Serie in Welt 3.' }
  ],
  4: [
    { id: 'eq_heart_4', isHeartBonus: true, sprite: 'eq_w4_armor', name: 'Chronos-Plattenharnisch', icon: '⚔️', effect: 'Erhöht deine maximalen Herzen in Welt 4 dauerhaft um +1!' },
    { id: 'eq_streak_4', sprite: 'eq_w4_neck', name: 'Topas-Goldmedaillon', icon: '⚙️', effect: 'Gibt +2 Extra-Edelsteine bei jeder richtigen Antwort-Serie in Welt 4.' }
  ]
};

// Erzeugt ein thematisches 25-Fragen-Starterdeck aus den Curriculum-Unterthemen,
// damit jede der 24 Klassen sofort fehlerfrei spielbar und testbar ist, bis eigene Fragen hinterlegt werden!
const generatedPlaceholderCache = {};

function getOrBuildPlaceholderQuestions(campaignMeta, worldMeta) {
  const cacheKey = `${campaignMeta.key}_w${worldMeta.id}`;
  if (generatedPlaceholderCache[cacheKey]) return generatedPlaceholderCache[cacheKey];

  const otherWorlds = campaignMeta.worlds.filter(w => w.id !== worldMeta.id);
  const distractorsPool = otherWorlds.flatMap(w => w.subtopics.slice(0, 4));
  const list = [];

  for (let i = 0; i < 25; i++) {
    const subIdx = Math.min(4, Math.floor(i / 5));
    const focusTopic = worldMeta.subtopics[subIdx] || worldMeta.shortTitle;
    const d1 = distractorsPool[(i * 3) % distractorsPool.length] || 'Fremdes Themengebiet';
    const d2 = distractorsPool[(i * 3 + 1) % distractorsPool.length] || 'Anderes Kurshalbjahr';
    const d3 = distractorsPool[(i * 3 + 2) % distractorsPool.length] || 'Nicht Teil dieser Etappe';

    if (i % 2 === 0) {
      list.push({
        q: `[${campaignMeta.label} • Vorschau] Welches Schwerpunkt-Thema gehört direkt zu „${worldMeta.shortTitle}“?`,
        options: [focusTopic, d1, d2, d3],
        correct: 0,
        hint: `Achte auf das Themenfeld „${worldMeta.theme}“.`,
        explanation: `„${focusTopic}“ ist ein zentraler Baustein in ${worldMeta.title} (${worldMeta.theme}).`
      });
    } else {
      list.push({
        q: `[${campaignMeta.label} • Etappe ${worldMeta.id}.${subIdx + 1}] Worum geht es im Schwerpunkt „${focusTopic}“?`,
        options: [
          `Teilbereich von „${worldMeta.shortTitle}“ (${worldMeta.theme})`,
          `Teilbereich von „${otherWorlds[0]?.shortTitle || d1}“`,
          `Teilbereich von „${otherWorlds[1]?.shortTitle || d2}“`,
          `Teilbereich von „${otherWorlds[2]?.shortTitle || d3}“`
        ],
        correct: 0,
        hint: `Du befindest dich in ${worldMeta.title}.`,
        explanation: `Im Rahmenlehrplan für ${campaignMeta.label} gehört „${focusTopic}“ zu ${worldMeta.title}.`
      });
    }
  }

  generatedPlaceholderCache[cacheKey] = list;
  return list;
}

// Echte hinterlegte 100er-Fragensets (beliebig erweiterbar für ma_1..ma_12 & phy_1..phy_12!)
export const CUSTOM_QUESTIONS_REGISTRY = {
  phy_7: {
    1: QUESTIONS_W1,
    2: QUESTIONS_W2,
    3: QUESTIONS_W3,
    4: QUESTIONS_W4
  },
  phy_9: {
    1: QUESTIONS_9_W1,
    2: QUESTIONS_9_W2,
    3: QUESTIONS_9_W3,
    4: QUESTIONS_9_W4
  }
};

export const CATALOG_BY_GRADE = {
  7: {},
  9: {}
};

function buildWorldCatalogEntry(campaignKey, worldId) {
  const cMeta = getCampaignMeta(campaignKey);
  const wMeta = cMeta.worlds[worldId - 1];
  const customQs = CUSTOM_QUESTIONS_REGISTRY[campaignKey]?.[worldId];

  // Bewahrt für phy_7 und phy_9 die individuellen Rüstungs-/Trophäennamen aus v2.3
  const specialMasterNames = {
    phy_7: { 1: 'Goldenes Thermometer', 2: 'Goldene Thermoskanne', 3: 'Goldener Federkraftmesser', 4: 'Goldene Balkenwaage' },
    phy_9: { 1: 'Goldener Chronometer', 2: 'Goldenes Fallrohr', 3: 'Goldener Hufeisenmagnet', 4: 'Goldener Transformator' }
  };

  const hybridQs = cMeta.subject === 'mathe'
    ? getMathWorldQuestionsV33(campaignKey, worldId, 100)
    : getScienceWorldQuestionsV33(campaignKey, worldId, customQs, 100);

  return {
    title: `Welt ${worldId}: ${wMeta.shortTitle}`,
    palette: WORLD_PALETTES[worldId],
    pet: SHARED_PETS[worldId],
    equipment: DEFAULT_WORLD_EQUIPMENT[worldId],
    masterTrophy: {
      name: specialMasterNames[campaignKey]?.[worldId] || `Meister-Trophäe (${wMeta.shortTitle})`,
      icon: '🏆',
      effect: `Doppelte Edelsteine in Welt ${worldId}!`
    },
    questions: hybridQs.length > 0
      ? hybridQs
      : getOrBuildPlaceholderQuestions(cMeta, wMeta)
  };
}

// Rückwärtskompatibilität für bestehenden Code, der CATALOG_BY_GRADE[7] / [9] liest
[1, 2, 3, 4].forEach(wId => {
  CATALOG_BY_GRADE[7][wId] = buildWorldCatalogEntry('phy_7', wId);
  CATALOG_BY_GRADE[9][wId] = buildWorldCatalogEntry('phy_9', wId);
});

export const WORLD_CONTENT = {
  1: CATALOG_BY_GRADE[7][1],
  2: CATALOG_BY_GRADE[7][2],
  3: CATALOG_BY_GRADE[7][3],
  4: CATALOG_BY_GRADE[7][4]
};

export function setActiveCatalogCampaign(campaignKey = 'phy_7') {
  const safeKey = CAMPAIGNS_V3[campaignKey] ? campaignKey : 'phy_7';
  [1, 2, 3, 4].forEach(wId => {
    WORLD_CONTENT[wId] = buildWorldCatalogEntry(safeKey, wId);
  });
}

// Abwärtskompatibler Wrapper für Aufrufe mit bloßer Zahl (7 oder 9)
export function setActiveCatalogGrade(gradeOrKey) {
  if (typeof gradeOrKey === 'string' && CAMPAIGNS_V3[gradeOrKey]) {
    setActiveCatalogCampaign(gradeOrKey);
    return;
  }
  const g = Number(gradeOrKey) === 9 ? 9 : 7;
  setActiveCatalogCampaign(`phy_${g}`);
}