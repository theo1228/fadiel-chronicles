/**
 * Milestone 4: New Game+ Difficulty Modes ("Normal", "Nightmare", "No Future"),
 * Exclusive Mystic Card Rewards, Mastery Badges & Full Carry-Over/Reset Rules.
 *
 * Pure zero-build UMD/IIFE helper module.
 */
(function (root) {
  'use strict';

  const FINALE_QUEST_IDS = [
    'awakening_of_mana_goddess',
    'apotheosis_of_mana_tree',
    'crown_of_the_eternal_prism',
    'symphony_of_thirty_six_lands',
  ];

  const NG_PLUS_MODES = {
    normal: {
      id: 'normal',
      name: 'Normal',
      icon: '📖',
      hpMult: 1.0,
      atkMult: 1.0,
      aggressionMult: 1.0,
      rareDropBonusPct: 0,
      goldMult: 1.0,
      badge: null,
      exclusiveCardId: null,
      desc: 'Classic storybook balance with full NG+ carry-over.',
    },
    nightmare: {
      id: 'nightmare',
      name: 'Nightmare',
      icon: '🌙',
      hpMult: 1.65,
      atkMult: 1.40,
      aggressionMult: 1.25,
      rareDropBonusPct: 35,
      goldMult: 1.6,
      badge: '🌙 Nightmare Challenger',
      exclusiveCardId: null,
      desc: 'Tougher, faster foes (+65% HP, +25% Aggression) & +35% Rare Drops.',
    },
    no_future: {
      id: 'no_future',
      name: 'No Future',
      icon: '☠',
      hpMult: 2.35,
      atkMult: 1.85,
      aggressionMult: 1.45,
      rareDropBonusPct: 75,
      goldMult: 2.2,
      badge: '☠ No Future Master',
      exclusiveCardId: 'eternal_mana_sovereign',
      desc: 'Maximum Legend of Mana challenge (+135% HP, +45% Aggression) + Exclusive Mystic Card & Mastery Badge!',
    },
  };

  const EXCLUSIVE_NG_CARDS = {
    eternal_mana_sovereign: {
      id: 'eternal_mana_sovereign',
      name: 'Eternal Mana Sovereign',
      icon: '👑',
      element: 'light',
      atkBonus: 6,
      critBonus: 0.10,
      stMult: 1.20,
      costGold: 0,
      desc: 'No Future Exclusive Mystic Card: +6 ATK, +10% Crit, +20% ST Gain!',
    },
  };

  function isNewGamePlusUnlocked(state) {
    if (!state || typeof state !== 'object') return false;
    if (state.finaleCleared) return true;
    if ((state.ngPlusCount || 0) > 0) return true;
    const completed = Array.isArray(state.completedQuests) ? state.completedQuests : [];
    return FINALE_QUEST_IDS.some((id) => completed.includes(id));
  }

  function getDifficultyProfile(modeId) {
    return NG_PLUS_MODES[modeId] || NG_PLUS_MODES.normal;
  }

  function getAvailableModes(state) {
    const unlocked = isNewGamePlusUnlocked(state);
    return Object.values(NG_PLUS_MODES).map((m) => ({ ...m, unlocked }));
  }

  function startNewGamePlus(state, modeId, freshStateFactory, opts) {
    const o = opts || {};
    if (!state || typeof state !== 'object') {
      return { ok: false, reason: 'Invalid game state.' };
    }
    if (!o.forceUnlock && !isNewGamePlusUnlocked(state)) {
      return { ok: false, reason: 'Complete the Mana Sanctuary finale to unlock New Game+.' };
    }
    if (!NG_PLUS_MODES[modeId]) {
      return { ok: false, reason: 'Unknown New Game+ difficulty mode.' };
    }
    const profile = NG_PLUS_MODES[modeId];

    // Snapshot preserved carry-over data explicitly
    const preserved = {
      unlockedSTs: state.hero && Array.isArray(state.hero.unlockedSTs) ? state.hero.unlockedSTs.slice() : [],
      abilityUses: state.hero && state.hero.abilityUses ? Object.assign({}, state.hero.abilityUses) : {},
      weapon: state.hero ? state.hero.weapon : null,
      armor: state.hero ? state.hero.armor : null,
      level: state.hero ? state.hero.level : 1,
      xp: state.hero ? state.hero.xp : 0,
      weaponMastery: state.weaponMastery ? Object.assign({}, state.weaponMastery) : null,
      golem: state.golem,
      orchard: state.orchard,
      corral: state.corral,
      bestiary: state.bestiary ? Object.assign({}, state.bestiary) : {},
      claimedBestiary: Array.isArray(state.claimedBestiary) ? state.claimedBestiary.slice() : [],
      diary: Array.isArray(state.diary) ? state.diary.slice() : [],
      achievements: Array.isArray(state.achievements) ? state.achievements.slice() : [],
      instrumentTuning: state.instrumentTuning ? Object.assign({}, state.instrumentTuning) : null,
      spiritCoins: state.spiritCoins || 0,
      gold: state.gold || 0,
      materials: state.materials ? Object.assign({}, state.materials) : {},
      essences: state.essences ? Object.assign({}, state.essences) : {},
    };

    const fresh = typeof freshStateFactory === 'function' ? freshStateFactory() : null;
    if (fresh && fresh.grid) {
      state.grid = fresh.grid;
    } else if (Array.isArray(state.grid)) {
      for (let r = 0; r < state.grid.length; r++) {
        for (let c = 0; c < state.grid[r].length; c++) {
          state.grid[r][c].artifactId = null;
          state.grid[r][c].cleared = false;
        }
      }
    }

    // Reset world progress so player can build a brand-new 6x6 map & World Resonances
    state.placedArtifacts = {};
    state.activeQuests = [];
    state.completedQuests = [];
    state.completedArcs = [];
    state.unlockedSecretEncounters = [];
    state.activeResonances = [];
    state.inventoryArtifacts = ['mailbox', 'mossy_stone'];
    state.finaleCleared = false;

    // Advance NG+ counters & mode flags
    state.ngPlusCount = (state.ngPlusCount || 0) + 1;
    state.worldCycle = Math.max(state.worldCycle || 1, state.ngPlusCount + 1);
    state.ngPlusMode = profile.id;
    state.noFutureMode = profile.id === 'no_future';

    // Restore preserved systems
    if (state.hero) {
      state.hero.unlockedSTs = preserved.unlockedSTs;
      state.hero.abilityUses = preserved.abilityUses;
      if (preserved.weapon) state.hero.weapon = preserved.weapon;
      if (preserved.armor) state.hero.armor = preserved.armor;
      state.hero.level = preserved.level;
      state.hero.xp = preserved.xp;
      state.hero.hp = state.hero.maxHp;
    }
    if (preserved.weaponMastery) state.weaponMastery = preserved.weaponMastery;
    if (preserved.golem) state.golem = preserved.golem;
    if (preserved.orchard) state.orchard = preserved.orchard;
    if (preserved.corral) state.corral = preserved.corral;
    state.bestiary = preserved.bestiary;
    state.claimedBestiary = preserved.claimedBestiary;
    state.diary = preserved.diary;
    state.achievements = preserved.achievements;
    if (preserved.instrumentTuning) state.instrumentTuning = preserved.instrumentTuning;
    state.spiritCoins = preserved.spiritCoins;
    state.gold = preserved.gold;
    state.materials = preserved.materials;
    state.essences = preserved.essences;

    // Grant exclusive badges & cards
    if (!Array.isArray(state.masteryBadges)) state.masteryBadges = [];
    if (profile.badge && !state.masteryBadges.includes(profile.badge)) {
      state.masteryBadges.push(profile.badge);
    }
    if (!Array.isArray(state.unlockedExclusiveCards)) state.unlockedExclusiveCards = [];
    if (profile.exclusiveCardId && !state.unlockedExclusiveCards.includes(profile.exclusiveCardId)) {
      state.unlockedExclusiveCards.push(profile.exclusiveCardId);
    }

    state.diary.push(
      `★ NEW GAME+ #${state.ngPlusCount} [${profile.icon} ${profile.name}] BEGUN! Fresh 6×6 World Map unlocked with full STs, Weapons, Golem Grid, Orchard & Bestiary carried over!`
    );

    return {
      ok: true,
      mode: profile,
      ngPlusCount: state.ngPlusCount,
      worldCycle: state.worldCycle,
      unlockedBadge: profile.badge,
      unlockedCardId: profile.exclusiveCardId,
    };
  }

  const api = {
    FINALE_QUEST_IDS,
    NG_PLUS_MODES,
    EXCLUSIVE_NG_CARDS,
    isNewGamePlusUnlocked,
    getDifficultyProfile,
    getAvailableModes,
    startNewGamePlus,
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.LOM = root.LOM || {};
    root.LOM.NewGamePlus = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
