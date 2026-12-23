/**
 * Ring Ring Land — Retro Branching Pet Expedition Mini-Game (Legend of Mana HD Remaster).
 *
 * Pure zero-build UMD/IIFE module shared by index.html, main.js, save_schema.js,
 * land_make.js, and headless Node verification tests.
 */
(function (root) {
  'use strict';

  const BOARDS = [
    {
      id: 'meadow_trail',
      name: 'Sunlit Meadow Trail',
      icon: '🌼',
      difficulty: 1,
      unlockHint: 'Available from the start',
      minClears: 0,
      minLands: 0,
      palette: { bg: '#f6f0d6', accent: '#62a85f', border: '#9c7c48' },
      foes: [
        { name: 'Bramble Slime', icon: '🟢', hp: 28, atk: 6, def: 1 },
        { name: 'Meadow Bee', icon: '🐝', hp: 24, atk: 8, def: 1 },
        { name: 'Choco Rabite', icon: '🐇', hp: 34, atk: 7, def: 2 },
      ],
      boss: { name: 'Elder Stump King', icon: '🌳', hp: 58, atk: 11, def: 3 },
      nodes: [
        { id: 0, type: 'start',    label: 'Gate',      icon: '🏡', x: 8,  y: 50, next: [1] },
        { id: 1, type: 'training', label: 'Stretch',   icon: '💪', x: 20, y: 50, next: [2] },
        { id: 2, type: 'battle',   label: 'Glade',     icon: '⚔',  x: 33, y: 50, next: [3, 4] },
        { id: 3, type: 'treasure', label: 'Berry Den', icon: '🎁', x: 48, y: 24, next: [5] },
        { id: 4, type: 'training', label: 'Sun Rock',  icon: '🌟', x: 48, y: 76, next: [6] },
        { id: 5, type: 'battle',   label: 'Brook',     icon: '⚔',  x: 63, y: 24, next: [7] },
        { id: 6, type: 'treasure', label: 'Hollow',    icon: '💎', x: 63, y: 76, next: [7] },
        { id: 7, type: 'boss',     label: 'Stump King',icon: '👑', x: 78, y: 50, next: [8] },
        { id: 8, type: 'goal',     label: 'Goal Bell', icon: '🔔', x: 92, y: 50, next: [] },
      ],
      goalReward: { gold: 75, spiritCoins: 1, forgeMat: 'mythril', seed: 'spiny_seed', essence: 'dryad' },
    },
    {
      id: 'cinder_circuit',
      name: 'Cinder Bazaar Circuit',
      icon: '🔥',
      difficulty: 2,
      unlockHint: 'Clear 1 expedition or place 4 Lands',
      minClears: 1,
      minLands: 4,
      palette: { bg: '#faeadb', accent: '#d96b3b', border: '#a14d2c' },
      foes: [
        { name: 'Cinder Imp', icon: '🔥', hp: 42, atk: 11, def: 3 },
        { name: 'Sand Beetle', icon: '🪲', hp: 48, atk: 10, def: 4 },
        { name: 'Brass Doll', icon: '🤖', hp: 44, atk: 12, def: 3 },
      ],
      boss: { name: 'Ember Pasha', icon: '🦁', hp: 82, atk: 16, def: 5 },
      nodes: [
        { id: 0,  type: 'start',    label: 'Arch',       icon: '🚪', x: 6,  y: 50, next: [1] },
        { id: 1,  type: 'battle',   label: 'Alley',      icon: '⚔',  x: 17, y: 50, next: [2, 3] },
        { id: 2,  type: 'treasure', label: 'Spice Stall',icon: '🎁', x: 30, y: 24, next: [4] },
        { id: 3,  type: 'training', label: 'Anvil Yard', icon: '🔨', x: 30, y: 76, next: [5] },
        { id: 4,  type: 'battle',   label: 'Kiln',       icon: '⚔',  x: 46, y: 24, next: [6] },
        { id: 5,  type: 'treasure', label: 'Carpet Loft',icon: '💎', x: 46, y: 76, next: [6] },
        { id: 6,  type: 'training', label: 'Oasis',      icon: '💧', x: 61, y: 50, next: [7, 8] },
        { id: 7,  type: 'treasure', label: 'Vault',      icon: '🧰', x: 74, y: 24, next: [9] },
        { id: 8,  type: 'battle',   label: 'Rooftop',    icon: '⚔',  x: 74, y: 76, next: [9] },
        { id: 9,  type: 'boss',     label: 'Ember Pasha',icon: '👑', x: 85, y: 50, next: [10] },
        { id: 10, type: 'goal',     label: 'Bell Tower', icon: '🔔', x: 94, y: 50, next: [] },
      ],
      goalReward: { gold: 135, spiritCoins: 2, forgeMat: 'obsidian', seed: 'oblong_seed', essence: 'sala' },
    },
    {
      id: 'mana_spire',
      name: 'Starlight Mana Spire',
      icon: '🌟',
      difficulty: 3,
      unlockHint: 'Clear 2 expeditions or place 10 Lands',
      minClears: 2,
      minLands: 10,
      palette: { bg: '#efeaf8', accent: '#7b61c9', border: '#654b9e' },
      foes: [
        { name: 'Prism Wisp', icon: '✨', hp: 58, atk: 15, def: 4 },
        { name: 'Lunar Golem', icon: '🗿', hp: 68, atk: 14, def: 6 },
        { name: 'Starlight Moth', icon: '🦋', hp: 54, atk: 17, def: 4 },
      ],
      boss: { name: 'Astral Ringmaster', icon: '🌙', hp: 112, atk: 21, def: 7 },
      nodes: [
        { id: 0,  type: 'start',    label: 'Foyer',      icon: '🚪', x: 6,  y: 50, next: [1] },
        { id: 1,  type: 'training', label: 'Moon Well',  icon: '💪', x: 16, y: 50, next: [2, 3] },
        { id: 2,  type: 'battle',   label: 'Prism Hall', icon: '⚔',  x: 28, y: 22, next: [4] },
        { id: 3,  type: 'treasure', label: 'Star Chest', icon: '💎', x: 28, y: 78, next: [5] },
        { id: 4,  type: 'treasure', label: 'Card Altar', icon: '🃏', x: 43, y: 22, next: [6] },
        { id: 5,  type: 'battle',   label: 'Cloud Deck', icon: '⚔',  x: 43, y: 78, next: [6] },
        { id: 6,  type: 'training', label: 'Sanctum',    icon: '🌟', x: 56, y: 50, next: [7, 8] },
        { id: 7,  type: 'battle',   label: 'Echo Steps', icon: '⚔',  x: 69, y: 22, next: [9] },
        { id: 8,  type: 'treasure', label: 'Relic Room', icon: '👑', x: 69, y: 78, next: [9] },
        { id: 9,  type: 'boss',     label: 'Ringmaster', icon: '🌙', x: 82, y: 50, next: [10] },
        { id: 10, type: 'goal',     label: 'Crown Bell', icon: '🔔', x: 94, y: 50, next: [] },
      ],
      goalReward: { gold: 220, spiritCoins: 3, forgeMat: 'adamantite', seed: 'oblong_seed', essence: 'wisp', bonusRelic: true },
    },
    {
      id: 'celestial_spire',
      name: 'Celestial Clockwork Spire',
      icon: '🕰',
      difficulty: 4,
      unlockHint: 'Clear 3 expeditions or place 16 Lands',
      minClears: 3,
      minLands: 16,
      palette: { bg: '#ece7f7', accent: '#c9933b', border: '#6c5299' },
      foes: [
        { name: 'Chrono Sentinel', icon: '⚙', hp: 78, atk: 19, def: 7 },
        { name: 'Astral Polterbox', icon: '📦', hp: 72, atk: 21, def: 6 },
        { name: 'Clockwork Wyrm', icon: '🐉', hp: 86, atk: 20, def: 8 },
      ],
      boss: { name: 'Chrono Mecha-Rabite', icon: '⏱', hp: 148, atk: 26, def: 9 },
      nodes: [
        { id: 0,  type: 'start',    label: 'Clock Gate',    icon: '🕰', x: 5,  y: 50, next: [1] },
        { id: 1,  type: 'training', label: 'Gear Well',     icon: '💪', x: 14, y: 50, next: [2, 3] },
        { id: 2,  type: 'battle',   label: 'Cog Hall',      icon: '⚔',  x: 25, y: 22, next: [4] },
        { id: 3,  type: 'treasure', label: 'Star Vault',    icon: '💎', x: 25, y: 78, next: [5] },
        { id: 4,  type: 'treasure', label: 'Chrono Chest',  icon: '🎁', x: 38, y: 22, next: [6] },
        { id: 5,  type: 'battle',   label: 'Spire Bridge',  icon: '⚔',  x: 38, y: 78, next: [6] },
        { id: 6,  type: 'training', label: 'Pendulum',      icon: '🌟', x: 50, y: 50, next: [7, 8] },
        { id: 7,  type: 'battle',   label: 'Prism Belfry',  icon: '⚔',  x: 62, y: 22, next: [9] },
        { id: 8,  type: 'treasure', label: 'Aether Cache',  icon: '👑', x: 62, y: 78, next: [9] },
        { id: 9,  type: 'battle',   label: 'Time Vault',    icon: '⚔',  x: 73, y: 50, next: [10] },
        { id: 10, type: 'boss',     label: 'Mecha-Rabite',  icon: '⏱', x: 84, y: 50, next: [11] },
        { id: 11, type: 'goal',     label: 'Eternity Bell', icon: '🔔', x: 95, y: 50, next: [] },
      ],
      goalReward: { gold: 320, spiritCoins: 4, forgeMat: 'adamantite', seed: 'oblong_seed', essence: 'shade', bonusRelic: true },
    },
  ];

  const TRAIT_AFFINITIES = {
    aggressive: {
      id: 'aggressive',
      label: '🔥 Fierce Striker',
      atkMult: 1.20,
      dmgTakenMult: 1.0,
      goldMult: 1.0,
      bonusTreasure: false,
      desc: '+20% Mini-Battle ATK',
    },
    protective: {
      id: 'protective',
      label: '🛡 Iron Guardian',
      atkMult: 1.0,
      dmgTakenMult: 0.75,
      goldMult: 1.0,
      bonusTreasure: false,
      desc: '-25% Damage Taken',
    },
    lucky: {
      id: 'lucky',
      label: '🍀 Lucky Seeker',
      atkMult: 1.0,
      dmgTakenMult: 1.0,
      goldMult: 1.25,
      bonusTreasure: true,
      desc: '+25% Gold & Bonus Treasure Roll',
    },
    balanced: {
      id: 'balanced',
      label: '✨ Harmonious Spirit',
      atkMult: 1.08,
      dmgTakenMult: 0.92,
      goldMult: 1.08,
      bonusTreasure: false,
      desc: '+8% ATK, -8% DMG Taken & +8% Gold',
    },
  };

  const CARD_POOL = [
    { id: 'hop_1', steps: 1, label: 'Careful Step', icon: '🐾', bonus: '+1 Bond Luck' },
    { id: 'dash_2', steps: 2, label: 'Brisk Trot',  icon: '🌿', bonus: 'Balanced Pace' },
    { id: 'leap_3', steps: 3, label: 'Joyful Leap', icon: '✨', bonus: '+20% Loot' },
    { id: 'zoom_4', steps: 4, label: 'Comet Sprint',icon: '☄',  bonus: 'Fast Advance' },
  ];

  const TREASURE_MATERIALS = ['mythril', 'lorimar_iron', 'dragonbone', 'obsidian', 'alumina', 'adamantite'];
  const TREASURE_SEEDS = ['round_seed', 'crooked_seed', 'spiny_seed', 'oblong_seed'];
  const TREASURE_ESSENCES = ['wisp', 'shade', 'dryad', 'aura', 'sala', 'gnome', 'jinn', 'undine'];
  const TREASURE_CARD_IDS = ['pixie', 'sorcerer', 'bed_of_thorns', 'sacred_beast', 'ocean_spirit', 'sun_god', 'moon_goddess', 'volcano'];

  function _rand(rng) {
    const fn = typeof rng === 'function' ? rng : Math.random;
    return Math.max(0, Math.min(0.999999, Number(fn()) || 0));
  }

  function _pick(arr, rng) {
    return arr[Math.floor(_rand(rng) * arr.length) % arr.length];
  }

  function getBoard(boardId) {
    return BOARDS.find((b) => b.id === boardId) || BOARDS[0];
  }

  function createDefaultRingLandState() {
    return {
      unlockedBoards: ['meadow_trail'],
      totalClears: 0,
      totalExpeditions: 0,
      battlesWon: 0,
      petStats: {}, // { [speciesId]: { atk, def, spd, clears } }
      foundCards: [],
      lastSummary: null,
      activeRun: null,
    };
  }

  function ensureRingLandState(state) {
    if (!state || typeof state !== 'object') return createDefaultRingLandState();
    const def = createDefaultRingLandState();
    if (!state.ringRingLand || typeof state.ringRingLand !== 'object') {
      state.ringRingLand = def;
    }
    const rl = state.ringRingLand;
    if (!Array.isArray(rl.unlockedBoards) || rl.unlockedBoards.length === 0) {
      rl.unlockedBoards = ['meadow_trail'];
    }
    if (!rl.unlockedBoards.includes('meadow_trail')) rl.unlockedBoards.unshift('meadow_trail');
    if (typeof rl.totalClears !== 'number' || !Number.isFinite(rl.totalClears)) rl.totalClears = 0;
    if (typeof rl.totalExpeditions !== 'number' || !Number.isFinite(rl.totalExpeditions)) rl.totalExpeditions = 0;
    if (typeof rl.battlesWon !== 'number' || !Number.isFinite(rl.battlesWon)) rl.battlesWon = 0;
    if (!rl.petStats || typeof rl.petStats !== 'object') rl.petStats = {};
    if (!Array.isArray(rl.foundCards)) rl.foundCards = [];
    if (rl.lastSummary === undefined) rl.lastSummary = null;
    if (rl.activeRun === undefined) rl.activeRun = null;
    syncUnlockedBoards(state);
    return rl;
  }

  function syncUnlockedBoards(state) {
    const rl = state.ringRingLand;
    if (!rl) return [];
    const placedCount = state.placedArtifacts ? Object.keys(state.placedArtifacts).length : 0;
    const newly = [];
    for (const b of BOARDS) {
      if (rl.unlockedBoards.includes(b.id)) continue;
      if (rl.totalClears >= b.minClears || placedCount >= b.minLands) {
        rl.unlockedBoards.push(b.id);
        newly.push(b);
      }
    }
    return newly;
  }

  function getUnlockedBoards(state) {
    ensureRingLandState(state);
    const set = new Set(state.ringRingLand.unlockedBoards);
    return BOARDS.map((b) => ({
      ...b,
      unlocked: set.has(b.id),
    }));
  }

  function getPetBonusStats(state, species) {
    const rl = state && state.ringRingLand;
    const sp = species || (state && state.corral && state.corral.activeSpecies) || 'rabite';
    const row = (rl && rl.petStats && rl.petStats[sp]) || { atk: 0, def: 0, spd: 0, clears: 0 };
    return {
      atk: Math.max(0, Number(row.atk) || 0),
      def: Math.max(0, Number(row.def) || 0),
      spd: Math.max(0, Number(row.spd) || 0),
      clears: Math.max(0, Number(row.clears) || 0),
    };
  }

  function _ensurePetStatRow(state, species) {
    ensureRingLandState(state);
    if (!state.ringRingLand.petStats[species]) {
      state.ringRingLand.petStats[species] = { atk: 0, def: 0, spd: 0, clears: 0 };
    }
    return state.ringRingLand.petStats[species];
  }

  function getPetTraitAffinity(state) {
    const pers = (state && state.corral && state.corral.personality) || {};
    const agg = Number(pers.aggressive) || 0;
    const pro = Number(pers.protective) || 0;
    const luk = Number(pers.lucky) || 0;
    const maxVal = Math.max(agg, pro, luk);
    if (maxVal <= 0) return { ...TRAIT_AFFINITIES.balanced };
    if (agg > pro && agg > luk) return { ...TRAIT_AFFINITIES.aggressive };
    if (pro > agg && pro > luk) return { ...TRAIT_AFFINITIES.protective };
    if (luk > agg && luk > pro) return { ...TRAIT_AFFINITIES.lucky };
    return { ...TRAIT_AFFINITIES.balanced };
  }

  function getEffectivePetCombatStats(state, species) {
    const corral = (state && state.corral) || {};
    const level = Math.max(1, Number(corral.petLevel) || 1);
    const bond = Math.max(1, Math.min(5, Number(corral.petBond) || 1));
    const evolved = Boolean(corral.evolved);
    const pers = corral.personality || {};
    const bonus = getPetBonusStats(state, species);
    const maxHp = 44 + level * 11 + bond * 6 + (evolved ? 24 : 0) + bonus.def * 4;
    const atk = 9 + Math.floor(level * 2.5) + bond * 2 + (evolved ? 6 : 0) + bonus.atk + Math.floor((pers.aggressive || 0) * 1.5);
    const def = 2 + Math.floor(level * 0.8) + (evolved ? 3 : 0) + bonus.def + Math.floor((pers.protective || 0) * 1.2);
    const spd = 4 + Math.floor(level * 0.7) + bonus.spd + Math.floor((pers.lucky || 0) * 1.0);
    return { maxHp, atk, def, spd, level, bond, evolved };
  }

  function drawMovementCards(rng) {
    const count = 3;
    const pool = CARD_POOL.slice();
    const out = [];
    for (let i = 0; i < count; i++) {
      const idx = Math.floor(_rand(rng) * pool.length) % pool.length;
      out.push({ ...pool[idx] });
      pool.splice(idx, 1);
      if (pool.length === 0) pool.push(...CARD_POOL);
    }
    return out;
  }

  function getNextBranchOptions(board, nodeId) {
    const node = board.nodes.find((n) => n.id === nodeId);
    if (!node || !Array.isArray(node.next)) return [];
    return node.next.map((nid) => board.nodes.find((n) => n.id === nid)).filter(Boolean);
  }

  function startExpedition(state, boardId, petSpecies, rng) {
    ensureRingLandState(state);
    const board = getBoard(boardId);
    if (!state.ringRingLand.unlockedBoards.includes(board.id)) {
      return { ok: false, reason: `Board locked: ${board.unlockHint}` };
    }
    const owned = (state.corral && Array.isArray(state.corral.unlockedSpecies) && state.corral.unlockedSpecies.length > 0)
      ? state.corral.unlockedSpecies
      : ['rabite'];
    const sp = petSpecies && owned.includes(petSpecies) ? petSpecies : ((state.corral && state.corral.activeSpecies) || owned[0]);
    const stats = getEffectivePetCombatStats(state, sp);
    const traitAffinity = getPetTraitAffinity(state);
    const run = {
      boardId: board.id,
      boardName: board.name,
      petSpecies: sp,
      traitAffinity,
      nodeId: 0,
      turn: 0,
      hp: stats.maxHp,
      maxHp: stats.maxHp,
      cards: drawMovementCards(rng),
      visitedNodes: [0],
      status: 'active', // 'active' | 'victory' | 'retreated'
      log: [`${board.icon} Entered ${board.name} with ${sp} (${traitAffinity.label}: ${traitAffinity.desc})! Choose a movement card.`],
      rewards: {
        gold: 0,
        spiritCoins: 0,
        petXp: 0,
        bondGain: 0,
        forgeMaterials: {},
        seeds: {},
        spiritEssences: {},
        cardsFound: [],
        statBoosts: { atk: 0, def: 0, spd: 0 },
        relicUnlocked: null,
        battlesWon: 0,
      },
      newlyUnlockedBoards: [],
    };
    state.ringRingLand.activeRun = run;
    state.ringRingLand.totalExpeditions += 1;
    return { ok: true, run, board };
  }

  function _grantObj(target, key, amt) {
    if (!target) return;
    target[key] = (target[key] || 0) + amt;
  }

  function _simulateAutoBattle(state, run, foe, rng) {
    const pet = getEffectivePetCombatStats(state, run.petSpecies);
    const affinity = run.traitAffinity || getPetTraitAffinity(state);
    const startPetHp = Math.max(12, run.hp);
    const startFoeHp = foe.hp;
    let pHp = startPetHp;
    let eHp = startFoeHp;
    let rounds = 0;
    const timeline = [];
    const petFirst = pet.spd >= 5;
    while (pHp > 0 && eHp > 0 && rounds < 16) {
      rounds += 1;
      const pCrit = _rand(rng) < Math.min(0.45, 0.12 + pet.spd * 0.015);
      const pDmg = Math.max(4, Math.round((pet.atk - foe.def * 0.5) * (pCrit ? 1.55 : 1.0) * (affinity.atkMult || 1.0)));
      const eDmg = Math.max(2, Math.round((foe.atk - pet.def * 0.55) * (affinity.dmgTakenMult || 1.0)));
      if (petFirst) {
        eHp = Math.max(0, eHp - pDmg);
        timeline.push({ round: rounds, actor: 'pet', dmg: pDmg, crit: pCrit, petHp: pHp, foeHp: eHp });
        if (eHp <= 0) break;
        pHp = Math.max(0, pHp - eDmg);
        timeline.push({ round: rounds, actor: 'foe', dmg: eDmg, crit: false, petHp: pHp, foeHp: eHp });
      } else {
        pHp = Math.max(0, pHp - eDmg);
        timeline.push({ round: rounds, actor: 'foe', dmg: eDmg, crit: false, petHp: pHp, foeHp: eHp });
        if (pHp <= 0) break;
        eHp = Math.max(0, eHp - pDmg);
        timeline.push({ round: rounds, actor: 'pet', dmg: pDmg, crit: pCrit, petHp: pHp, foeHp: eHp });
      }
    }
    const won = eHp <= 0 || pHp >= eHp;
    run.hp = won ? Math.max(Math.round(run.maxHp * 0.35), pHp) : Math.round(run.maxHp * 0.5);
    return { won, rounds, remainingHp: run.hp, startPetHp, startFoeHp, maxPetHp: run.maxHp, timeline, foe };
  }

  function _resolveNodeEvent(state, board, run, node, card, rng) {
    const petRow = _ensurePetStatRow(state, run.petSpecies);
    const affinity = run.traitAffinity || getPetTraitAffinity(state);
    const lootBoost = (card && card.id === 'leap_3' ? 1.2 : 1.0) * (affinity.goldMult || 1.0);

    if (node.type === 'battle' || node.type === 'boss') {
      const isBoss = node.type === 'boss';
      const foe = isBoss ? board.boss : _pick(board.foes, rng);
      const outcome = _simulateAutoBattle(state, run, foe, rng);
      if (outcome.won) {
        const gold = Math.round((isBoss ? 48 : 22) * board.difficulty * lootBoost);
        const xp = (isBoss ? 40 : 18) * board.difficulty;
        run.rewards.gold += gold;
        run.rewards.petXp += xp;
        run.rewards.battlesWon += 1;
        state.gold = (state.gold || 0) + gold;
        state.corral.petXp = (state.corral.petXp || 0) + xp;
        state.ringRingLand.battlesWon += 1;
        if (isBoss) {
          run.rewards.spiritCoins += 1;
          state.spiritCoins = (state.spiritCoins || 0) + 1;
        } else {
          const ess = _pick(TREASURE_ESSENCES, rng);
          _grantObj(run.rewards.spiritEssences, ess, 1);
          if (!state.spiritEssences) state.spiritEssences = {};
          _grantObj(state.spiritEssences, ess, 1);
        }
        run.log.push(`${foe.icon} Defeated ${foe.name} in ${outcome.rounds} round(s)! +${gold}g, +${xp} Pet XP`);
      } else {
        const consGold = 8 * board.difficulty;
        run.rewards.gold += consGold;
        state.gold = (state.gold || 0) + consGold;
        run.log.push(`💫 ${foe.name} forced a tactical breather! Recovered HP (+${consGold}g).`);
      }
      return { type: node.type, outcome };
    }

    if (node.type === 'treasure') {
      const roll = _rand(rng);
      if (roll < 0.45) {
        const mat = _pick(TREASURE_MATERIALS.slice(0, board.difficulty * 2), rng);
        _grantObj(run.rewards.forgeMaterials, mat, 1);
        if (!state.forgeMaterials) state.forgeMaterials = {};
        _grantObj(state.forgeMaterials, mat, 1);
        run.log.push(`🎁 Found rare Tempering material: +1 ${mat}!`);
      } else if (roll < 0.78) {
        const seed = _pick(TREASURE_SEEDS, rng);
        _grantObj(run.rewards.seeds, seed, 1);
        if (!state.orchard) state.orchard = {};
        if (!state.orchard.seeds) state.orchard.seeds = {};
        _grantObj(state.orchard.seeds, seed, 1);
        run.log.push(`🌱 Found Orchard seed: +1 ${seed}!`);
      } else {
        const cardId = _pick(TREASURE_CARD_IDS, rng);
        run.rewards.cardsFound.push(cardId);
        if (!state.ringRingLand.foundCards.includes(cardId)) {
          state.ringRingLand.foundCards.push(cardId);
        }
        const goldBonus = Math.round(25 * board.difficulty * (affinity.goldMult || 1.0));
        run.rewards.gold += goldBonus;
        state.gold = (state.gold || 0) + goldBonus;
        run.log.push(`🃏 Found Mystic Card echo (${cardId}) & +${goldBonus}g!`);
      }
      if (affinity.bonusTreasure) {
        const bonusEss = _pick(TREASURE_ESSENCES, rng);
        _grantObj(run.rewards.spiritEssences, bonusEss, 1);
        if (!state.spiritEssences) state.spiritEssences = {};
        _grantObj(state.spiritEssences, bonusEss, 1);
        run.log.push(`🍀 Lucky Seeker bonus find: +1 ${bonusEss} essence!`);
      }
      return { type: 'treasure' };
    }

    if (node.type === 'training') {
      const statRoll = _rand(rng);
      const statKey = statRoll < 0.4 ? 'atk' : statRoll < 0.75 ? 'def' : 'spd';
      const amt = board.difficulty >= 3 ? 2 : 1;
      petRow[statKey] = (petRow[statKey] || 0) + amt;
      run.rewards.statBoosts[statKey] += amt;
      const xp = 16 * board.difficulty;
      run.rewards.petXp += xp;
      state.corral.petXp = (state.corral.petXp || 0) + xp;
      if ((card && card.id === 'hop_1') || _rand(rng) < 0.65) {
        const curBond = state.corral.petBond || 1;
        if (curBond < 5) {
          state.corral.petBond = curBond + 1;
          run.rewards.bondGain += 1;
        }
      }
      // Small camp heal during training rest
      run.hp = Math.min(run.maxHp, run.hp + Math.round(run.maxHp * 0.25));
      run.log.push(`💪 Training complete! +${amt} ${statKey.toUpperCase()}, +${xp} XP${run.rewards.bondGain ? ', +♥ Bond' : ''}!`);
      return { type: 'training', statKey, amt };
    }

    if (node.type === 'goal') {
      const gr = board.goalReward;
      const goalGold = Math.round(gr.gold * (affinity.goldMult || 1.0));
      run.rewards.gold += goalGold;
      run.rewards.spiritCoins += gr.spiritCoins;
      state.gold = (state.gold || 0) + goalGold;
      state.spiritCoins = (state.spiritCoins || 0) + gr.spiritCoins;
      _grantObj(run.rewards.forgeMaterials, gr.forgeMat, 1);
      if (!state.forgeMaterials) state.forgeMaterials = {};
      _grantObj(state.forgeMaterials, gr.forgeMat, 1);
      if (affinity.bonusTreasure) {
        const bonusMat = _pick(TREASURE_MATERIALS.slice(0, Math.min(TREASURE_MATERIALS.length, board.difficulty * 2)), rng);
        _grantObj(run.rewards.forgeMaterials, bonusMat, 1);
        _grantObj(state.forgeMaterials, bonusMat, 1);
        run.log.push(`🍀 Lucky Seeker Goal Bonus: +1 ${bonusMat}!`);
      }
      _grantObj(run.rewards.seeds, gr.seed, 1);
      if (!state.orchard) state.orchard = {};
      if (!state.orchard.seeds) state.orchard.seeds = {};
      _grantObj(state.orchard.seeds, gr.seed, 1);
      _grantObj(run.rewards.spiritEssences, gr.essence, 2);
      if (!state.spiritEssences) state.spiritEssences = {};
      _grantObj(state.spiritEssences, gr.essence, 2);

      // Unlock a bonus Relic on the final Starlight Spire if any locked relic remains
      const Schemas = (typeof module !== 'undefined' && module.exports)
        ? require('./schemas.js')
        : (root.LOM && root.LOM.Schemas);
      if (gr.bonusRelic && Schemas && Schemas.RELICS) {
        if (!Array.isArray(state.unlockedRelics)) state.unlockedRelics = [];
        const locked = Object.keys(Schemas.RELICS).find((rid) => !state.unlockedRelics.includes(rid));
        if (locked) {
          state.unlockedRelics.push(locked);
          run.rewards.relicUnlocked = locked;
        }
      }

      petRow.clears = (petRow.clears || 0) + 1;
      state.ringRingLand.totalClears += 1;
      // Check Pet Level-Ups cleanly
      while ((state.corral.petXp || 0) >= 60 * (state.corral.petLevel || 1)) {
        state.corral.petXp -= 60 * (state.corral.petLevel || 1);
        state.corral.petLevel = (state.corral.petLevel || 1) + 1;
        run.log.push(`🌟 Pet leveled up to Lv.${state.corral.petLevel}!`);
      }

      const unlocked = syncUnlockedBoards(state);
      run.newlyUnlockedBoards = unlocked.map((b) => ({ id: b.id, name: b.name, icon: b.icon }));
      run.status = 'victory';
      run.log.push(`🔔 Reached ${node.label}! +${gr.gold}g, +${gr.spiritCoins} Spirit Coin(s), +1 ${gr.forgeMat}!`);
      if (Array.isArray(state.diary)) {
        state.diary.push(`🎲 Ring Ring Land: Cleared ${board.name} (+${gr.gold}g, +${gr.forgeMat})!`);
      }
      state.ringRingLand.lastSummary = {
        boardId: board.id,
        boardName: board.name,
        petSpecies: run.petSpecies,
        traitAffinity: affinity,
        turns: run.turn,
        rewards: run.rewards,
        newlyUnlockedBoards: run.newlyUnlockedBoards,
      };
      return { type: 'goal', newlyUnlockedBoards: run.newlyUnlockedBoards };
    }

    return { type: node.type };
  }

  function advanceTurn(state, cardIdx, branchChoiceIdx, rng) {
    ensureRingLandState(state);
    const run = state.ringRingLand.activeRun;
    if (!run || run.status !== 'active') {
      return { ok: false, reason: 'No active Ring Ring Land expedition.' };
    }
    const board = getBoard(run.boardId);
    const idx = Math.max(0, Math.min((run.cards.length || 1) - 1, Number(cardIdx) || 0));
    const card = run.cards[idx] || CARD_POOL[0];
    const events = [];
    run.turn += 1;

    let remaining = card.steps;
    let firstBranch = Math.max(0, Number(branchChoiceIdx) || 0);
    const pathSteps = [run.nodeId];
    while (remaining > 0 && run.status === 'active') {
      const curNode = board.nodes.find((n) => n.id === run.nodeId);
      if (!curNode || !curNode.next || curNode.next.length === 0) break;
      const pickIdx = curNode.next.length > 1 ? (firstBranch % curNode.next.length) : 0;
      firstBranch = 0;
      const nextId = curNode.next[pickIdx];
      run.nodeId = nextId;
      run.visitedNodes.push(nextId);
      pathSteps.push(nextId);
      const nextNode = board.nodes.find((n) => n.id === nextId);
      remaining -= 1;
      // Always stop on boss/goal or final landed tile
      if (remaining === 0 || nextNode.type === 'boss' || nextNode.type === 'goal') {
        events.push({ node: nextNode, result: _resolveNodeEvent(state, board, run, nextNode, card, rng) });
        if (nextNode.type === 'boss' || nextNode.type === 'goal') break;
      }
    }

    if (run.status === 'active') {
      run.cards = drawMovementCards(rng);
    } else {
      run.cards = [];
    }
    return { ok: true, run, board, chosenCard: card, events, pathSteps };
  }

  function retreatExpedition(state) {
    ensureRingLandState(state);
    const run = state.ringRingLand.activeRun;
    if (!run || run.status !== 'active') {
      return { ok: false, reason: 'No active expedition to retreat from.' };
    }
    run.status = 'retreated';
    run.cards = [];
    run.log.push('🏳 Returned safely to Home Corral with all gathered rewards.');
    return { ok: true, run };
  }

  function quickResolveExpedition(state, boardId, petSpecies, rng) {
    const start = startExpedition(state, boardId, petSpecies, rng);
    if (!start.ok) return start;
    let safety = 0;
    while (state.ringRingLand.activeRun && state.ringRingLand.activeRun.status === 'active' && safety < 24) {
      safety += 1;
      const cardIdx = Math.floor(_rand(rng) * state.ringRingLand.activeRun.cards.length);
      const branchIdx = Math.floor(_rand(rng) * 2);
      advanceTurn(state, cardIdx, branchIdx, rng);
    }
    const finalRun = state.ringRingLand.activeRun;
    return {
      ok: true,
      summary: state.ringRingLand.lastSummary,
      run: finalRun,
      board: start.board,
    };
  }

  const api = {
    BOARDS,
    TRAIT_AFFINITIES,
    CARD_POOL,
    getBoard,
    createDefaultRingLandState,
    ensureRingLandState,
    syncUnlockedBoards,
    getUnlockedBoards,
    getPetTraitAffinity,
    getPetBonusStats,
    getEffectivePetCombatStats,
    drawMovementCards,
    getNextBranchOptions,
    startExpedition,
    advanceTurn,
    retreatExpedition,
    quickResolveExpedition,
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.LOM = root.LOM || {};
    root.LOM.RingRingLand = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
