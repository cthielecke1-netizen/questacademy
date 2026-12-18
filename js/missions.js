// js/missions.js
// 20er-Missionspool (5 Kategorien à 4 Aufgaben) + feste, widerspruchsfreie 5-Sterne-Zuordnung für alle 20 Unterlevel!

export const MISSION_POOL = {
  // === KATEGORIE A: FACHWISSEN & PRÄZISION ===
  A1_NO_WRONG: {
    id: 'A1_NO_WRONG',
    short: 'Fehlerfrei',
    preview: 'Keine Frage falsch beantworten',
    eval(GS) {
      const ok = GS.wrongAnswers === 0;
      return {
        ok,
        failed: !ok,
        liveText: ok ? 'Keine falsche Antwort' : `Fehler gemacht (${GS.wrongAnswers}×)`,
        endLabel: 'Fehlerfreier Geist (0 falsche Antworten)'
      };
    }
  },
  A2_MAX_ONE_WRONG: {
    id: 'A2_MAX_ONE_WRONG',
    short: 'Max. 1 Fehler',
    preview: 'Höchstens 1 falsche Antwort',
    eval(GS) {
      const ok = GS.wrongAnswers <= 1;
      return {
        ok,
        failed: !ok,
        liveText: `Max. 1 Fehler erlaubt (${GS.wrongAnswers}/1)`,
        endLabel: `Sicherer Abschluss (max. 1 Fehler • ${GS.wrongAnswers}×)`
      };
    }
  },
  A3_STREAK_3: {
    id: 'A3_STREAK_3',
    short: '3er-Serie',
    preview: 'Mind. 3er-Antwortserie erreichen',
    eval(GS) {
      const best = Math.max(GS.maxStreak || 0, GS.streak || 0);
      const ok = best >= 3;
      return {
        ok,
        failed: false,
        liveText: `3er-Wissensserie (${Math.min(3, best)}/3)`,
        endLabel: `3er-Wissensserie erreicht (Bestwert: ${best}×)`
      };
    }
  },
  A4_STREAK_5: {
    id: 'A4_STREAK_5',
    short: '5er-Serie',
    preview: 'Fehlerfreie 5er-Antwortserie erreichen',
    eval(GS) {
      const best = Math.max(GS.maxStreak || 0, GS.streak || 0);
      const ok = best >= 5;
      return {
        ok,
        failed: false,
        liveText: `5er-Meisterserie (${Math.min(5, best)}/5)`,
        endLabel: `5er-Meisterserie erreicht (Bestwert: ${best}×)`
      };
    }
  },

  // === KATEGORIE B: VITALITÄT & VERTEIDIGUNG ===
  B1_FULL_HEARTS: {
    id: 'B1_FULL_HEARTS',
    short: 'Volle Herzen',
    preview: 'Am Ende volle Herzen haben',
    eval(GS) {
      const ok = GS.hearts >= GS.maxHearts;
      return {
        ok,
        failed: false,
        liveText: `Volle Herzen am Ende (${GS.hearts}/${GS.maxHearts} ❤️)`,
        endLabel: `Volle Lebenskraft am Ende (${GS.hearts}/${GS.maxHearts} ❤️)`
      };
    }
  },
  B2_UNTOUCHABLE: {
    id: 'B2_UNTOUCHABLE',
    short: 'Unberührbar',
    preview: 'Kein einziges Herz verlieren',
    eval(GS) {
      const ok = GS.heartsLost === 0;
      return {
        ok,
        failed: !ok,
        liveText: ok ? 'Unberührbar (0 Herzen verloren)' : `Herz verloren (${GS.heartsLost}× 💔)`,
        endLabel: 'Unberührbar (kein einziges Herz verloren)'
      };
    }
  },
  B3_BOSS_NO_HIT: {
    id: 'B3_BOSS_NO_HIT',
    short: 'Standhaft am Altar',
    preview: 'Beim Endwächter/Boss kein Herz verlieren',
    eval(GS) {
      const hits = GS.bossRoomHits || 0;
      const ok = hits === 0;
      return {
        ok,
        failed: !ok,
        liveText: ok ? 'Kein Schaden im Endraum' : `Im Endraum getroffen (${hits}×)`,
        endLabel: 'Standhaft am Altar (0 Gegentreffer im Endraum)'
      };
    }
  },
  B4_MIN_3_HEARTS: {
    id: 'B4_MIN_3_HEARTS',
    short: 'Mind. 3 Herzen',
    preview: 'Level mit mind. 3 Herzen beenden',
    eval(GS) {
      const target = Math.min(3, GS.maxHearts);
      const ok = GS.hearts >= target;
      return {
        ok,
        failed: false,
        liveText: `Eiserne Reserve: mind. ${target} ❤️ (aktuell ${GS.hearts})`,
        endLabel: `Eiserne Reserve (mind. ${target} ❤️ am Ende)`
      };
    }
  },

  // === KATEGORIE C: RESSOURCEN-DISZIPLIN & HILFSMITTEL ===
  C1_FULL_MANA: {
    id: 'C1_FULL_MANA',
    short: 'Volles Mana',
    preview: 'Am Ende volles Mana haben',
    eval(GS) {
      const ok = GS.mana >= GS.maxMana;
      return {
        ok,
        failed: false,
        liveText: `Volles Mana am Ende (${GS.mana}/${GS.maxMana} 💧)`,
        endLabel: `Voller Manavorrat am Ende (${GS.mana}/${GS.maxMana} 💧)`
      };
    }
  },
  C2_NO_MANA_TIPS: {
    id: 'C2_NO_MANA_TIPS',
    short: 'Ohne 50:50-Tipp',
    preview: 'Kein Mana für 50:50-Tipps einsetzen',
    eval(GS) {
      const ok = GS.manaSpent === 0;
      return {
        ok,
        failed: !ok,
        liveText: ok ? 'Reines Wissen (0 Mana-Tipps)' : `Mana-Tipp genutzt (${GS.manaSpent}×)`,
        endLabel: 'Reines Wissen (kein Mana für 50:50-Tipps genutzt)'
      };
    }
  },
  C3_NO_BAG_POTIONS: {
    id: 'C3_NO_BAG_POTIONS',
    short: 'Ohne Rucksack-Trank',
    preview: 'Keine Tränke aus dem Schnellgürtel nutzen',
    eval(GS) {
      const used = GS.bagPotionsUsed || 0;
      const ok = used === 0;
      return {
        ok,
        failed: !ok,
        liveText: ok ? 'Ohne Rucksack-Tränke' : `Rucksack-Trank genutzt (${used}×)`,
        endLabel: 'Ohne Alchemie (keine Rucksack-Tränke eingesetzt)'
      };
    }
  },
  C4_NO_JOKERS: {
    id: 'C4_NO_JOKERS',
    short: 'Ohne Joker & Uhr',
    preview: 'Weder Schriftrolle noch Sanduhr nutzen',
    eval(GS) {
      const ok = !GS.scrollUsedInRun && !GS.hourglassActive;
      return {
        ok,
        failed: !ok,
        liveText: ok ? 'Ohne Schriftrolle & Sanduhr' : 'Joker oder Sanduhr genutzt',
        endLabel: 'Ohne Spickzettel (keine Schriftrolle / Sanduhr)'
      };
    }
  },

  // === KATEGORIE D: ERKUNDUNG & ORIENTIERUNG ===
  D1_ALL_ROOMS: {
    id: 'D1_ALL_ROOMS',
    short: 'Alle Orte',
    preview: 'Alle Orte / Kammern entdecken',
    eval(GS) {
      const visited = GS.rooms.filter(r => r.visited).length;
      const total = GS.rooms.length;
      const ok = visited === total;
      return {
        ok,
        failed: false,
        liveText: `Alle Orte entdeckt (${visited}/${total})`,
        endLabel: `Kartograph (${visited}/${total} Orte entdeckt)`
      };
    }
  },
  D2_ALL_CHESTS: {
    id: 'D2_ALL_CHESTS',
    short: 'Alle Truhen',
    preview: 'Alle Level-Schatztruhen öffnen',
    eval(GS) {
      const done = GS.rooms.filter(r => r.chest && r.chest.opened).length;
      const total = GS.rooms.filter(r => r.chest).length;
      const ok = done === total;
      return {
        ok,
        failed: false,
        liveText: `Schatzjäger: Truhen (${done}/${total})`,
        endLabel: `Schatzjäger (alle ${total} Level-Truhen geöffnet)`
      };
    }
  },
  D3_BLIND_NO_MAP: {
    id: 'D3_BLIND_NO_MAP',
    short: 'Blindflug (ohne Karte)',
    preview: 'Level ohne Gebietskarte schaffen',
    eval(GS) {
      const ok = !GS.hasMap;
      return {
        ok,
        failed: !ok,
        liveText: ok ? 'Blindflug (ohne Gebietskarte)' : 'Gebietskarte aufgedeckt',
        endLabel: 'Orientierungssinn (komplett ohne Gebietskarte)'
      };
    }
  },
  D4_FIND_MAP_OR_SECRET: {
    id: 'D4_FIND_MAP_OR_SECRET',
    short: 'Spürnase',
    preview: 'Gebietskarte bzw. Geheimkammer finden',
    eval(GS) {
      const secretRoom = GS.isBossDungeon ? GS.rooms.find(r => r.isSecretRoom) : null;
      if (secretRoom) {
        const ok = Boolean(secretRoom.visited);
        return {
          ok,
          failed: false,
          liveText: ok ? 'Geheimkammer entdeckt!' : 'Geheime Scheinwand finden',
          endLabel: 'Spürnase (versteckte Geheimkammer entdeckt)'
        };
      }
      const ok = Boolean(GS.hasMap);
      return {
        ok,
        failed: false,
        liveText: ok ? 'Gebietskarte gesichert!' : 'Gebietskarte finden',
        endLabel: 'Spürnase (Gebietskarte im Level gesichert)'
      };
    }
  },

  // === KATEGORIE E: KAMPFTAKTIK, MUT & TEMPO ===
  E1_ALL_ENEMIES: {
    id: 'E1_ALL_ENEMIES',
    short: 'Alle Gegner',
    preview: 'Alle Gegner im Gebiet besiegen',
    eval(GS) {
      const done = GS.rooms.filter(r => r.enemy && r.enemy.defeated).length;
      const total = GS.rooms.filter(r => r.enemy).length;
      const ok = done === total;
      return {
        ok,
        failed: false,
        liveText: `Alle Gegner besiegt (${done}/${total})`,
        endLabel: `Wächter-Bezwinger (${done}/${total} Gegner besiegt)`
      };
    }
  },
  E2_NO_RETREAT: {
    id: 'E2_NO_RETREAT',
    short: 'Kein Rückzug',
    preview: 'Keine geöffnete Frage abbrechen',
    eval(GS) {
      const c = GS.quizCancels || 0;
      const ok = c === 0;
      return {
        ok,
        failed: !ok,
        liveText: ok ? 'Kein Rückzug bei Fragen' : `Frage abgebrochen (${c}×)`,
        endLabel: 'Kein Rückzug (jede geöffnete Frage sofort gelöst)'
      };
    }
  },
  E3_THRIFTY_RUN: {
    id: 'E3_THRIFTY_RUN',
    short: '0 Edelsteine ausgeben',
    preview: 'Unterwegs im Zelt/Haus nichts kaufen',
    eval(GS) {
      const spent = GS.gemsSpentInRun || 0;
      const ok = spent === 0;
      return {
        ok,
        failed: !ok,
        liveText: ok ? 'Sparsam (0 Edelsteine ausgegeben)' : `${spent} Edelsteine ausgegeben`,
        endLabel: 'Sparsame Expedition (unterwegs nichts gekauft)'
      };
    }
  },
  E4_FAST_THINKER: {
    id: 'E4_FAST_THINKER',
    short: 'Ø < 15s Antwortzeit',
    preview: 'Fragen im Schnitt unter 15s beantworten',
    eval(GS) {
      const count = GS.answeredQuestionsCount || 0;
      const avgSec = count > 0 ? (GS.totalAnswerTimeMs || 0) / count / 1000 : 0;
      const ok = count === 0 ? true : avgSec <= 15;
      const avgDisp = count > 0 ? `${avgSec.toFixed(1)}s` : '—';
      return {
        ok,
        failed: false,
        liveText: `Flinker Denker: Ø ≤ 15s (aktuell ${avgDisp})`,
        endLabel: `Flinker Denker (Ø Antwortzeit ${avgDisp} ≤ 15,0s)`
      };
    }
  }
};

// Feste, handverlesene 5-Sterne-Missionen für alle 20 Unterlevel (je 1 aus A, B, C, D, E – garantiert widerspruchsfrei!)
// Hinweis: E3_THRIFTY_RUN wird bewusst nur in Außenwelt-Leveln (.1–.4) genutzt, da es im Boss-Dungeon kein Zelt gibt.
// A4_STREAK_5 wird erst ab .3 / .4 / Boss eingesetzt, wo genügend Fragen im Lauf vorkommen.
export const SUBLEVEL_MISSIONS = {
  // --- WELT 1 ---
  '1-1': ['A2_MAX_ONE_WRONG', 'B1_FULL_HEARTS',   'C1_FULL_MANA',      'D1_ALL_ROOMS',          'E1_ALL_ENEMIES'],
  '1-2': ['A1_NO_WRONG',      'B4_MIN_3_HEARTS',  'C2_NO_MANA_TIPS',   'D4_FIND_MAP_OR_SECRET', 'E3_THRIFTY_RUN'],
  '1-3': ['A3_STREAK_3',      'B2_UNTOUCHABLE',   'C3_NO_BAG_POTIONS', 'D2_ALL_CHESTS',         'E2_NO_RETREAT'],
  '1-4': ['A4_STREAK_5',      'B3_BOSS_NO_HIT',   'C4_NO_JOKERS',      'D3_BLIND_NO_MAP',       'E4_FAST_THINKER'],
  '1-B': ['A2_MAX_ONE_WRONG', 'B3_BOSS_NO_HIT',   'C2_NO_MANA_TIPS',   'D4_FIND_MAP_OR_SECRET', 'E2_NO_RETREAT'],

  // --- WELT 2 ---
  '2-1': ['A1_NO_WRONG',      'B4_MIN_3_HEARTS',  'C3_NO_BAG_POTIONS', 'D2_ALL_CHESTS',         'E2_NO_RETREAT'],
  '2-2': ['A3_STREAK_3',      'B1_FULL_HEARTS',   'C4_NO_JOKERS',      'D3_BLIND_NO_MAP',       'E1_ALL_ENEMIES'],
  '2-3': ['A2_MAX_ONE_WRONG', 'B3_BOSS_NO_HIT',   'C1_FULL_MANA',      'D4_FIND_MAP_OR_SECRET', 'E4_FAST_THINKER'],
  '2-4': ['A4_STREAK_5',      'B2_UNTOUCHABLE',   'C2_NO_MANA_TIPS',   'D1_ALL_ROOMS',          'E3_THRIFTY_RUN'],
  '2-B': ['A3_STREAK_3',      'B4_MIN_3_HEARTS',  'C4_NO_JOKERS',      'D1_ALL_ROOMS',          'E4_FAST_THINKER'],

  // --- WELT 3 ---
  '3-1': ['A3_STREAK_3',      'B1_FULL_HEARTS',   'C2_NO_MANA_TIPS',   'D4_FIND_MAP_OR_SECRET', 'E4_FAST_THINKER'],
  '3-2': ['A1_NO_WRONG',      'B3_BOSS_NO_HIT',   'C1_FULL_MANA',      'D2_ALL_CHESTS',         'E3_THRIFTY_RUN'],
  '3-3': ['A4_STREAK_5',      'B4_MIN_3_HEARTS',  'C4_NO_JOKERS',      'D3_BLIND_NO_MAP',       'E2_NO_RETREAT'],
  '3-4': ['A2_MAX_ONE_WRONG', 'B2_UNTOUCHABLE',   'C3_NO_BAG_POTIONS', 'D1_ALL_ROOMS',          'E1_ALL_ENEMIES'],
  '3-B': ['A1_NO_WRONG',      'B1_FULL_HEARTS',   'C3_NO_BAG_POTIONS', 'D3_BLIND_NO_MAP',       'E2_NO_RETREAT'],

  // --- WELT 4 ---
  '4-1': ['A2_MAX_ONE_WRONG', 'B2_UNTOUCHABLE',   'C4_NO_JOKERS',      'D1_ALL_ROOMS',          'E3_THRIFTY_RUN'],
  '4-2': ['A3_STREAK_3',      'B3_BOSS_NO_HIT',   'C3_NO_BAG_POTIONS', 'D3_BLIND_NO_MAP',       'E4_FAST_THINKER'],
  '4-3': ['A1_NO_WRONG',      'B1_FULL_HEARTS',   'C2_NO_MANA_TIPS',   'D4_FIND_MAP_OR_SECRET', 'E1_ALL_ENEMIES'],
  '4-4': ['A4_STREAK_5',      'B4_MIN_3_HEARTS',  'C1_FULL_MANA',      'D2_ALL_CHESTS',         'E2_NO_RETREAT'],
  '4-B': ['A4_STREAK_5',      'B2_UNTOUCHABLE',   'C2_NO_MANA_TIPS',   'D4_FIND_MAP_OR_SECRET', 'E4_FAST_THINKER']
};

const DEFAULT_MISSION_IDS = ['A1_NO_WRONG', 'B1_FULL_HEARTS', 'C1_FULL_MANA', 'D2_ALL_CHESTS', 'D1_ALL_ROOMS'];

export function getMissionDefsForSublevel(subId) {
  const ids = SUBLEVEL_MISSIONS[subId] || DEFAULT_MISSION_IDS;
  return ids.map(id => MISSION_POOL[id]).filter(Boolean);
}

export function evaluateSublevelMissions(GS) {
  const defs = getMissionDefsForSublevel(GS?.subConfig?.id);
  return defs.map(def => {
    const res = def.eval(GS);
    return {
      id: def.id,
      short: def.short,
      ok: Boolean(res.ok),
      failed: Boolean(res.failed),
      text: res.liveText,
      label: res.endLabel
    };
  });
}