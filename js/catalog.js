// js/catalog.js
import { QUESTIONS_W1 } from './questions/world1.js';
import { QUESTIONS_W2 } from './questions/world2.js';
import { QUESTIONS_W3 } from './questions/world3.js';
import { QUESTIONS_W4 } from './questions/world4.js';

import { QUESTIONS_9_W1 } from './questions9/world1.js';
import { QUESTIONS_9_W2 } from './questions9/world2.js';
import { QUESTIONS_9_W3 } from './questions9/world3.js';
import { QUESTIONS_9_W4 } from './questions9/world4.js';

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
    price: 7,
    effect: 'Füllt im Level +2 Mana auf – sichert dir nach Tipps den Volles-Mana-Stern!'
  },
  {
    id: 'potion_shield',
    name: 'Schutz-Elixier',
    icon: '🛡️',
    price: 12,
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
    price: 35,
    effect: 'Seltener Joker (max. 1x pro Unterlevel): Löst eine Frage sofort richtig inkl. Merksatz – ohne Mana-Verlust!'
  }
];

export function getWorldTrophies(worldId) {
  return [
    { id: `t${worldId}_sub1`,     code: 'sub1',     name: `Etappensieg ${worldId}.1`,           sprite: 'trophy_sub1',     icon: '🗝️', desc: `Schließe Unterlevel ${worldId}.1 erfolgreich ab.` },
    { id: `t${worldId}_boss`,     code: 'boss',     name: `Boss-Bezwinger (Welt ${worldId})`,   sprite: 'trophy_boss',     icon: '⚔️', desc: `Besiege den Endboss von Level ${worldId}.` },
    { id: `t${worldId}_no_wrong`, code: 'no_wrong', name: 'Fehlerfreier Geist',                 sprite: 'trophy_no_wrong', icon: '📖', desc: 'Schaffe ein Unterlevel ohne eine einzige falsche Antwort.' },
    { id: `t${worldId}_no_mana`,  code: 'no_mana',  name: 'Reines Wissen',                      sprite: 'trophy_no_mana',  icon: '🔮', desc: 'Schaffe ein Unterlevel, ohne Mana für Tipps einzusetzen.' },
    { id: `t${worldId}_no_heal`,  code: 'no_heal',  name: 'Eiserne Disziplin',                  sprite: 'trophy_no_heal',  icon: '🛡️', desc: 'Schaffe ein Unterlevel komplett ohne Heiltrank-Einsatz.' },
    { id: `t${worldId}_defeated`, code: 'defeated', name: 'Stehaufmännchen',                    sprite: 'trophy_defeated', icon: '💀', desc: 'Werde in dieser Welt einmal besiegt – aus Fehlern wird man klug!' },
    { id: `t${worldId}_pet`,      code: 'pet',      name: 'Treuer Gefährte',                    sprite: 'trophy_pet',      icon: '🐾', desc: `Ziehe das seltene Haustier für Welt ${worldId} aus der Goldtruhe.` },
    { id: `t${worldId}_chest`,    code: 'chest',    name: 'Glücks-Gelehrter',                   sprite: 'trophy_chest',    icon: '📜', desc: `Ziehe die geheime Sammler-Urkunde aus der Goldtruhe in Welt ${worldId}.` },
    { id: `t${worldId}_5stars`,   code: '5stars',   name: 'Perfekte 5 Sterne',                  sprite: 'trophy_5stars',   icon: '💎', desc: 'Schließe ein Unterlevel in dieser Welt mit allen 5 Sternen ab.' },
    { id: `t${worldId}_master`,   code: 'master',   name: `Großmeister-Trophäe (Welt ${worldId})`, sprite: 'trophy_master', icon: '🏆', desc: `Erhalte alle anderen 9 Trophäen dieser Welt -> Aktiviert DOPPELTE RUBINE in Welt ${worldId}!` }
  ];
}

// Gemeinsame Haustier-Definitionen (gelten in Klasse 7 & Klasse 9 identisch!)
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
    effect: 'Kosmisches Wissen: Wenn ausgerüstet, startest du jedes Level mit +1 Extra-Mana für Physik-Tipps!'
  },
  4: {
    id: 'pet_griffin',
    name: 'Kupfer-Waschbär Tinko',
    icon: '⚙️',
    shortBonus: '+15s Boss & +1 💎',
    effect: 'Uhrwerk-Tüftler: Wenn ausgerüstet, +15s Extra-Zeit bei allen Boss-/Wächter-Fragen & +1 Extra-Rubin pro richtiger Antwort!'
  }
};

export const CATALOG_BY_GRADE = {
  // ================= JAHRGANG 7: THERMODYNAMIK & KRÄFTE =================
  7: {
    1: {
      title: 'Welt 1: Thermodynamik I',
      palette: { grassMain: '#5a8f29', grassAlt: '#639c2e', grassBoss: '#3f681c' },
      pet: SHARED_PETS[1],
      equipment: [
        { id: 'eq_heart_1', isHeartBonus: true, sprite: 'eq_w1_armor', name: 'Kelvin-Lederrüstung', icon: '🦺', effect: 'Erhöht deine maximalen Herzen in Welt 1 dauerhaft um +1!' },
        { id: 'eq_streak_1', sprite: 'eq_w1_ring', name: 'Bimetall-Goldring', icon: '💍', effect: 'Gibt +2 Extra-Rubine bei jeder richtigen Antwort-Serie in Welt 1.' }
      ],
      masterTrophy: { name: 'Goldenes Thermometer', icon: '🏆', effect: 'Doppelte Rubine in Welt 1!' },
      questions: QUESTIONS_W1
    },
    2: {
      title: 'Welt 2: Thermodynamik II',
      palette: { grassMain: '#7c4a27', grassAlt: '#8f562e', grassBoss: '#592e18' },
      pet: SHARED_PETS[2],
      equipment: [
        { id: 'eq_heart_2', isHeartBonus: true, sprite: 'eq_w2_mirror', name: 'Thermos-Spiegelschild', icon: '🪞', effect: 'Erhöht deine maximalen Herzen in Welt 2 dauerhaft um +1!' },
        { id: 'eq_streak_2', sprite: 'eq_w2_amulet', name: 'Infrarot-Rubinamulett', icon: '📿', effect: 'Gibt +2 Extra-Rubine bei jeder richtigen Antwort-Serie in Welt 2.' }
      ],
      masterTrophy: { name: 'Goldene Thermoskanne', icon: '🏆', effect: 'Doppelte Rubine in Welt 2!' },
      questions: QUESTIONS_W2
    },
    3: {
      title: 'Welt 3: Kräfte I',
      palette: { grassMain: '#2e6f73', grassAlt: '#388287', grassBoss: '#1e4d52' },
      pet: SHARED_PETS[3],
      equipment: [
        { id: 'eq_heart_3', isHeartBonus: true, sprite: 'eq_w3_armor', name: 'Astral-Titanbrustplatte', icon: '🛡️', effect: 'Erhöht deine maximalen Herzen in Welt 3 dauerhaft um +1!' },
        { id: 'eq_streak_3', sprite: 'eq_w3_jewel', name: 'Gravitations-Saphirring', icon: '💍', effect: 'Gibt +2 Extra-Rubine bei jeder richtigen Antwort-Serie in Welt 3.' }
      ],
      masterTrophy: { name: 'Goldener Federkraftmesser', icon: '🏆', effect: 'Doppelte Rubine in Welt 3!' },
      questions: QUESTIONS_W3
    },
    4: {
      title: 'Welt 4: Kräfte II',
      palette: { grassMain: '#697029', grassAlt: '#7c8532', grassBoss: '#494f1a' },
      pet: SHARED_PETS[4],
      equipment: [
        { id: 'eq_heart_4', isHeartBonus: true, sprite: 'eq_w4_armor', name: 'Archimedes-Plattenharnisch', icon: '⚔️', effect: 'Erhöht deine maximalen Herzen in Welt 4 dauerhaft um +1!' },
        { id: 'eq_streak_4', sprite: 'eq_w4_neck', name: 'Hebelkraft-Goldmedaillon', icon: '⚙️', effect: 'Gibt +2 Extra-Rubine bei jeder richtigen Antwort-Serie in Welt 4.' }
      ],
      masterTrophy: { name: 'Goldene Balkenwaage', icon: '🏆', effect: 'Doppelte Rubine in Welt 4!' },
      questions: QUESTIONS_W4
    }
  },

  // ================= JAHRGANG 9: BEWEGUNG & ELEKTROMAGNETISMUS =================
  9: {
    1: {
      title: 'Welt 1: Bewegung I',
      palette: { grassMain: '#5a8f29', grassAlt: '#639c2e', grassBoss: '#3f681c' },
      pet: SHARED_PETS[1],
      equipment: [
        { id: 'eq_heart_1', isHeartBonus: true, sprite: 'eq_w1_armor', name: 'Tachometer-Lederpanzer', icon: '🦺', effect: 'Erhöht deine maximalen Herzen in Welt 1 dauerhaft um +1!' },
        { id: 'eq_streak_1', sprite: 'eq_w1_ring', name: 'Chronometer-Goldring', icon: '💍', effect: 'Gibt +2 Extra-Rubine bei jeder richtigen Antwort-Serie in Welt 1.' }
      ],
      masterTrophy: { name: 'Goldener Chronometer', icon: '🏆', effect: 'Doppelte Rubine in Welt 1!' },
      questions: QUESTIONS_9_W1
    },
    2: {
      title: 'Welt 2: Bewegung II',
      palette: { grassMain: '#7c4a27', grassAlt: '#8f562e', grassBoss: '#592e18' },
      pet: SHARED_PETS[2],
      equipment: [
        { id: 'eq_heart_2', isHeartBonus: true, sprite: 'eq_w2_shield', name: 'Galilei-Wappenschild', icon: '🛡️', effect: 'Erhöht deine maximalen Herzen in Welt 2 dauerhaft um +1!' },
        { id: 'eq_streak_2', sprite: 'eq_w2_amulet', name: 'Trägheits-Rubinamulett', icon: '📿', effect: 'Gibt +2 Extra-Rubine bei jeder richtigen Antwort-Serie in Welt 2.' }
      ],
      masterTrophy: { name: 'Goldenes Fallrohr', icon: '🏆', effect: 'Doppelte Rubine in Welt 2!' },
      questions: QUESTIONS_9_W2
    },
    3: {
      title: 'Welt 3: Elektromagnetismus I',
      palette: { grassMain: '#2e6f73', grassAlt: '#388287', grassBoss: '#1e4d52' },
      pet: SHARED_PETS[3],
      equipment: [
        { id: 'eq_heart_3', isHeartBonus: true, sprite: 'eq_w3_armor', name: 'Lorentz-Silberharnisch', icon: '🛡️', effect: 'Erhöht deine maximalen Herzen in Welt 3 dauerhaft um +1!' },
        { id: 'eq_streak_3', sprite: 'eq_w3_jewel', name: 'Oersted-Saphirring', icon: '💍', effect: 'Gibt +2 Extra-Rubine bei jeder richtigen Antwort-Serie in Welt 3.' }
      ],
      masterTrophy: { name: 'Goldener Hufeisenmagnet', icon: '🏆', effect: 'Doppelte Rubine in Welt 3!' },
      questions: QUESTIONS_9_W3
    },
    4: {
      title: 'Welt 4: Elektromagnetismus II',
      palette: { grassMain: '#697029', grassAlt: '#7c8532', grassBoss: '#494f1a' },
      pet: SHARED_PETS[4],
      equipment: [
        { id: 'eq_heart_4', isHeartBonus: true, sprite: 'eq_w4_armor', name: 'Faraday-Käfigpanzer', icon: '⚔️', effect: 'Erhöht deine maximalen Herzen in Welt 4 dauerhaft um +1!' },
        { id: 'eq_streak_4', sprite: 'eq_w4_neck', name: 'Induktions-Goldmedaillon', icon: '⚙️', effect: 'Gibt +2 Extra-Rubine bei jeder richtigen Antwort-Serie in Welt 4.' }
      ],
      masterTrophy: { name: 'Goldener Transformator', icon: '🏆', effect: 'Doppelte Rubine in Welt 4!' },
      questions: QUESTIONS_9_W4
    }
  }
};

export const WORLD_CONTENT = {
  1: CATALOG_BY_GRADE[7][1],
  2: CATALOG_BY_GRADE[7][2],
  3: CATALOG_BY_GRADE[7][3],
  4: CATALOG_BY_GRADE[7][4]
};

export function setActiveCatalogGrade(grade) {
  const g = Number(grade) === 9 ? 9 : 7;
  [1, 2, 3, 4].forEach(wId => {
    WORLD_CONTENT[wId] = CATALOG_BY_GRADE[g][wId];
  });
}