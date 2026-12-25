(function (root) {
  'use strict';

  /**
   * Daily Seeded Challenges & Daily Bounty Board for Fa'Diel Chronicles.
   * Zero-build UMD/IIFE module — Save Schema v7 compatible.
   * Mirrors Godot 4.7.2 (`daily_challenges.gd`) and React/Vite (`DailyQuestsModal`).
   */

  const DAILY_SPIRE_MUTATORS = [
    {
      id: 'blazing_tempo',
      name: 'Blazing Tempo',
      icon: '🔥',
      color: '#ff8a4c',
      desc: 'Hero +15% Speed · Enemies +20% ATK · +25% Gold',
      heroSpeedMult: 1.15,
      heroAtkMult: 1.0,
      heroHpMult: 1.0,
      enemyHpMult: 1.0,
      enemyAtkMult: 1.2,
      enemySpeedMult: 1.05,
      stChargeMult: 1.0,
      critBonus: 0.0,
      goldMult: 1.25,
      noFloorHeal: false,
      bossBonusCoins: 0,
    },
    {
      id: 'glass_sovereign',
      name: 'Glass Sovereign',
      icon: '💎',
      color: '#74c0fc',
      desc: 'Hero +25% ATK · -15% Max HP · High-stakes speedclimb',
      heroSpeedMult: 1.0,
      heroAtkMult: 1.25,
      heroHpMult: 0.85,
      enemyHpMult: 1.0,
      enemyAtkMult: 1.05,
      enemySpeedMult: 1.0,
      stChargeMult: 1.1,
      critBonus: 0.05,
      goldMult: 1.2,
      noFloorHeal: false,
      bossBonusCoins: 0,
    },
    {
      id: 'iron_bastion',
      name: 'Iron Bastion',
      icon: '🛡',
      color: '#ffd43b',
      desc: 'Enemies +25% HP · Hero +20% ST Charge & +10% Crit',
      heroSpeedMult: 1.0,
      heroAtkMult: 1.0,
      heroHpMult: 1.0,
      enemyHpMult: 1.25,
      enemyAtkMult: 1.0,
      enemySpeedMult: 1.0,
      stChargeMult: 1.2,
      critBonus: 0.1,
      goldMult: 1.15,
      noFloorHeal: false,
      bossBonusCoins: 0,
    },
    {
      id: 'astral_overdrive',
      name: 'Astral Overdrive',
      icon: '⚡',
      color: '#72efdd',
      desc: '+35% ST Gauge Regen · Enemies +15% Speed',
      heroSpeedMult: 1.05,
      heroAtkMult: 1.0,
      heroHpMult: 1.0,
      enemyHpMult: 1.0,
      enemyAtkMult: 1.05,
      enemySpeedMult: 1.15,
      stChargeMult: 1.35,
      critBonus: 0.0,
      goldMult: 1.15,
      noFloorHeal: false,
      bossBonusCoins: 0,
    },
    {
      id: 'spirit_surge',
      name: 'Spirit Surge',
      icon: '✨',
      color: '#c77dff',
      desc: '+35% Gold & +1 Spirit Coin on Boss Floors · Elite Waves',
      heroSpeedMult: 1.0,
      heroAtkMult: 1.0,
      heroHpMult: 1.0,
      enemyHpMult: 1.1,
      enemyAtkMult: 1.15,
      enemySpeedMult: 1.0,
      stChargeMult: 1.0,
      critBonus: 0.0,
      goldMult: 1.35,
      noFloorHeal: false,
      bossBonusCoins: 1,
    },
    {
      id: 'purist_trial',
      name: 'Purist Trial',
      icon: '⚖',
      color: '#ff6b6b',
      desc: 'No free heal between regular floors · Hero +15% ATK & +30% Gold',
      heroSpeedMult: 1.0,
      heroAtkMult: 1.15,
      heroHpMult: 1.0,
      enemyHpMult: 1.0,
      enemyAtkMult: 1.0,
      enemySpeedMult: 1.0,
      stChargeMult: 1.0,
      critBonus: 0.0,
      goldMult: 1.3,
      noFloorHeal: true,
      bossBonusCoins: 0,
    },
  ];

  const DAILY_CONTRACT_TEMPLATES = [
    {
      id: 'slay_foes',
      eventType: 'defeat_enemies',
      mode: 'add',
      title: 'Cull the Wilds',
      icon: '⚔',
      descTemplate: 'Defeat {target} enemies across Fa\'Diel.',
      minTarget: 6,
      maxTarget: 10,
      rewardGold: 60,
      rewardSpiritCoins: 1,
    },
    {
      id: 'win_battles',
      eventType: 'win_battles',
      mode: 'add',
      title: 'Trailblazer',
      icon: '🗺',
      descTemplate: 'Win {target} battles in any Land or Arena.',
      minTarget: 2,
      maxTarget: 3,
      rewardGold: 70,
      rewardSpiritCoins: 1,
    },
    {
      id: 'combo_master',
      eventType: 'reach_combo',
      mode: 'max',
      title: 'Chain Rhythm',
      icon: '🔥',
      descTemplate: 'Reach a {target}-hit Combo in combat.',
      minTarget: 10,
      maxTarget: 15,
      rewardGold: 75,
      rewardSpiritCoins: 1,
    },
    {
      id: 'boss_slayer',
      eventType: 'defeat_boss',
      mode: 'add',
      title: 'Coliseum Challenger',
      icon: '👑',
      descTemplate: 'Defeat {target} Boss(es) in Quest, Rematch, Rush, or Spire.',
      minTarget: 1,
      maxTarget: 2,
      rewardGold: 90,
      rewardSpiritCoins: 2,
    },
    {
      id: 'spire_climber',
      eventType: 'spire_floor',
      mode: 'max',
      title: 'Daily Spire Ascent',
      icon: '🗼',
      descTemplate: 'Reach Floor {target} in Endless or Daily Spire.',
      minTarget: 3,
      maxTarget: 5,
      rewardGold: 85,
      rewardSpiritCoins: 2,
    },
    {
      id: 'st_finisher',
      eventType: 'use_st',
      mode: 'add',
      title: 'Arcane Flourish',
      icon: '✦',
      descTemplate: 'Unleash {target} Special Technique(s) or Instrument Spells.',
      minTarget: 2,
      maxTarget: 3,
      rewardGold: 65,
      rewardSpiritCoins: 1,
    },
    {
      id: 'forge_craft',
      eventType: 'craft_temper',
      mode: 'add',
      title: 'Smithy Spark',
      icon: '🔨',
      descTemplate: 'Temper or Forge gear {target} time(s) at Home.',
      minTarget: 1,
      maxTarget: 2,
      rewardGold: 60,
      rewardSpiritCoins: 1,
    },
    {
      id: 'ring_land_run',
      eventType: 'ring_land',
      mode: 'add',
      title: 'Pet Expedition',
      icon: '🎲',
      descTemplate: 'Complete {target} Ring Ring Land expedition.',
      minTarget: 1,
      maxTarget: 1,
      rewardGold: 70,
      rewardSpiritCoins: 1,
    },
  ];

  const DAILY_CHEST_BASE = {
    gold: 100,
    spiritCoins: 2,
    streak3BonusCoins: 1,
  };

  const DAILY_STREAK_MILESTONES = [
    {
      days: 3,
      title: 'Dawn Devotee',
      gold: 150,
      spiritCoins: 2,
      label: '3-Day Streak: +2 Spirit Coins & +150g',
    },
    {
      days: 7,
      title: 'Chronicle Keeper',
      gold: 400,
      spiritCoins: 5,
      label: '7-Day Streak: +5 Spirit Coins & +400g',
    },
  ];

  function getTodayDateKey(nowOrKey) {
    if (typeof nowOrKey === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(nowOrKey)) {
      return nowOrKey;
    }
    const d = nowOrKey instanceof Date ? nowOrKey : new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function hashString(str) {
    let h = 2166136261 >>> 0;
    const s = String(str || '');
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619) >>> 0;
    }
    return h >>> 0;
  }

  function makeSeededRng(seedStr) {
    let state = hashString(seedStr) || 1;
    return function next() {
      state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
      return state / 4294967296;
    };
  }

  function daysBetweenDateKeys(prevKey, nextKey) {
    if (typeof prevKey !== 'string' || typeof nextKey !== 'string') return 999;
    const p = Date.parse(`${prevKey}T00:00:00Z`);
    const n = Date.parse(`${nextKey}T00:00:00Z`);
    if (!Number.isFinite(p) || !Number.isFinite(n)) return 999;
    return Math.round((n - p) / 86400000);
  }

  function getDailySpireMutator(dateKey) {
    const key = getTodayDateKey(dateKey);
    const idx = hashString(`fadiel_mutator:${key}`) % DAILY_SPIRE_MUTATORS.length;
    return DAILY_SPIRE_MUTATORS[idx];
  }

  function pickDailySpireBossForFloor(dateKey, floor, Schemas) {
    const key = getTodayDateKey(dateKey);
    const enemies = (Schemas && Schemas.ENEMIES) || {};
    const bosses = Object.values(enemies)
      .filter((en) => en && en.isBoss && !en.isDummy)
      .sort((a, b) => (a.maxHp || 0) - (b.maxHp || 0));
    if (bosses.length === 0) return 'lord_brambelot';
    // Deterministic Fisher-Yates shuffle keyed to dateKey
    const shuffled = bosses.slice();
    const rng = makeSeededRng(`fadiel_daily_bosses:${key}`);
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      const tmp = shuffled[i];
      shuffled[i] = shuffled[j];
      shuffled[j] = tmp;
    }
    const bossIndex = Math.max(0, Math.floor(Math.max(3, Number(floor) || 3) / 3) - 1);
    return shuffled[bossIndex % shuffled.length].id;
  }

  function rollDailySpireBlessingDraft(dateKey, floor, activeBoons, DungeonExpeditions) {
    const key = getTodayDateKey(dateKey);
    const list = (DungeonExpeditions && DungeonExpeditions.ENDLESS_SPIRE_BLESSINGS) || [];
    if (list.length <= 3) return list.slice();
    const countMap = {};
    for (const id of Array.isArray(activeBoons) ? activeBoons : []) {
      countMap[id] = (countMap[id] || 0) + 1;
    }
    const rng = makeSeededRng(`fadiel_daily_draft:${key}:${floor}`);
    const scored = list.map((b) => ({
      blessing: b,
      stacks: countMap[b.id] || 0,
      roll: rng(),
    }));
    scored.sort((a, b) => a.stacks - b.stacks || a.roll - b.roll);
    return scored.slice(0, 3).map((x) => x.blessing);
  }

  function buildContractFromTemplate(tpl, rng, slotIdx, dateKey) {
    const span = Math.max(0, tpl.maxTarget - tpl.minTarget);
    const target = tpl.minTarget + Math.floor(rng() * (span + 1));
    return {
      id: `${dateKey}_${slotIdx}_${tpl.id}`,
      templateId: tpl.id,
      eventType: tpl.eventType,
      mode: tpl.mode,
      title: tpl.title,
      icon: tpl.icon,
      desc: tpl.descTemplate.replace('{target}', String(target)),
      target,
      progress: 0,
      rewardGold: tpl.rewardGold,
      rewardSpiritCoins: tpl.rewardSpiritCoins,
      claimed: false,
    };
  }

  function generateDailyContracts(dateKey) {
    const key = getTodayDateKey(dateKey);
    const rng = makeSeededRng(`fadiel_daily_contracts:${key}`);
    const pool = DAILY_CONTRACT_TEMPLATES.slice();
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      const tmp = pool[i];
      pool[i] = pool[j];
      pool[j] = tmp;
    }
    return pool.slice(0, 3).map((tpl, idx) => buildContractFromTemplate(tpl, rng, idx, key));
  }

  function createDefaultDailyState(dateKey) {
    const key = getTodayDateKey(dateKey);
    return {
      dateKey: key,
      contracts: generateDailyContracts(key),
      rerollsUsed: 0,
      chestClaimed: false,
      streak: 0,
      bestStreak: 0,
      lastFullClearDate: null,
      totalContractsClaimed: 0,
      totalFullClears: 0,
      claimedStreakMilestones: [],
      dailySpireBest: {},
    };
  }

  function ensureDailyState(state, dateKey) {
    const key = getTodayDateKey(dateKey);
    if (!state || typeof state !== 'object') return createDefaultDailyState(key);
    if (!state.dailyChallenges || typeof state.dailyChallenges !== 'object') {
      state.dailyChallenges = createDefaultDailyState(key);
      return state.dailyChallenges;
    }
    const dc = state.dailyChallenges;
    if (typeof dc.streak !== 'number' || !Number.isFinite(dc.streak) || dc.streak < 0) dc.streak = 0;
    if (typeof dc.bestStreak !== 'number' || !Number.isFinite(dc.bestStreak) || dc.bestStreak < 0) dc.bestStreak = 0;
    if (typeof dc.totalContractsClaimed !== 'number' || !Number.isFinite(dc.totalContractsClaimed)) dc.totalContractsClaimed = 0;
    if (typeof dc.totalFullClears !== 'number' || !Number.isFinite(dc.totalFullClears)) dc.totalFullClears = 0;
    if (!Array.isArray(dc.claimedStreakMilestones)) dc.claimedStreakMilestones = [];
    if (!dc.dailySpireBest || typeof dc.dailySpireBest !== 'object') dc.dailySpireBest = {};
    if (dc.lastFullClearDate !== null && typeof dc.lastFullClearDate !== 'string') dc.lastFullClearDate = null;

    // Reset streak if more than 1 calendar day was missed since lastFullClearDate
    if (dc.lastFullClearDate) {
      const gap = daysBetweenDateKeys(dc.lastFullClearDate, key);
      if (gap > 1) {
        dc.streak = 0;
      }
    }

    if (dc.dateKey !== key || !Array.isArray(dc.contracts) || dc.contracts.length !== 3) {
      dc.dateKey = key;
      dc.contracts = generateDailyContracts(key);
      dc.rerollsUsed = 0;
      dc.chestClaimed = false;
    }
    if (typeof dc.rerollsUsed !== 'number' || dc.rerollsUsed < 0) dc.rerollsUsed = 0;
    if (typeof dc.chestClaimed !== 'boolean') dc.chestClaimed = false;
    return dc;
  }

  function recordDailyProgress(state, eventType, amount, dateKey) {
    const dc = ensureDailyState(state, dateKey);
    const val = Math.max(0, Number(amount) || 0);
    if (val <= 0) return { updatedIds: [], newlyCompleted: [] };
    const updatedIds = [];
    const newlyCompleted = [];
    for (const c of dc.contracts) {
      if (c.claimed || c.eventType !== eventType) continue;
      const before = c.progress || 0;
      const next = c.mode === 'max'
        ? Math.min(c.target, Math.max(before, val))
        : Math.min(c.target, before + val);
      if (next > before) {
        c.progress = next;
        updatedIds.push(c.id);
        if (before < c.target && next >= c.target) {
          newlyCompleted.push(c);
        }
      }
    }
    return { updatedIds, newlyCompleted };
  }

  function claimDailyContract(state, contractId, dateKey) {
    const dc = ensureDailyState(state, dateKey);
    const c = dc.contracts.find((item) => item.id === contractId);
    if (!c || c.claimed || (c.progress || 0) < c.target) {
      return { ok: false, reason: 'not_ready' };
    }
    c.claimed = true;
    dc.totalContractsClaimed = (dc.totalContractsClaimed || 0) + 1;
    state.gold = (state.gold || 0) + (c.rewardGold || 0);
    state.spiritCoins = (state.spiritCoins || 0) + (c.rewardSpiritCoins || 0);
    if (Array.isArray(state.diary)) {
      state.diary.push(`📅 Daily Bounty Claimed: ${c.title} (+${c.rewardGold}g, +${c.rewardSpiritCoins} Spirit Coin)!`);
    }
    const allClaimed = dc.contracts.every((item) => item.claimed);
    return {
      ok: true,
      contract: c,
      rewardGold: c.rewardGold || 0,
      rewardSpiritCoins: c.rewardSpiritCoins || 0,
      allClaimed,
    };
  }

  function claimDailyFullClearChest(state, dateKey) {
    const key = getTodayDateKey(dateKey);
    const dc = ensureDailyState(state, key);
    if (dc.chestClaimed) return { ok: false, reason: 'already_claimed' };
    if (!dc.contracts.every((c) => c.claimed)) return { ok: false, reason: 'incomplete' };

    dc.chestClaimed = true;
    dc.totalFullClears = (dc.totalFullClears || 0) + 1;
    const gap = dc.lastFullClearDate ? daysBetweenDateKeys(dc.lastFullClearDate, key) : 999;
    if (gap === 1) {
      dc.streak = (dc.streak || 0) + 1;
    } else if (gap !== 0) {
      dc.streak = 1;
    }
    dc.lastFullClearDate = key;
    if (dc.streak > (dc.bestStreak || 0)) dc.bestStreak = dc.streak;

    let chestGold = DAILY_CHEST_BASE.gold;
    let chestCoins = DAILY_CHEST_BASE.spiritCoins + (dc.streak >= 3 ? DAILY_CHEST_BASE.streak3BonusCoins : 0);

    const unlockedMilestones = [];
    for (const m of DAILY_STREAK_MILESTONES) {
      if (dc.streak >= m.days && !dc.claimedStreakMilestones.includes(m.days)) {
        dc.claimedStreakMilestones.push(m.days);
        chestGold += m.gold;
        chestCoins += m.spiritCoins;
        unlockedMilestones.push(m);
      }
    }

    state.gold = (state.gold || 0) + chestGold;
    state.spiritCoins = (state.spiritCoins || 0) + chestCoins;
    if (Array.isArray(state.diary)) {
      state.diary.push(`🎁 Daily Full-Clear Chest Claimed (${dc.streak}-Day Streak: +${chestGold}g & +${chestCoins} Spirit Coins)!`);
      for (const m of unlockedMilestones) {
        state.diary.push(`🔥 Daily Streak Milestone: ${m.title} (${m.label})!`);
      }
    }
    return {
      ok: true,
      streak: dc.streak,
      bestStreak: dc.bestStreak,
      chestGold,
      chestCoins,
      unlockedMilestones,
    };
  }

  function rerollDailyContract(state, contractId, dateKey) {
    const key = getTodayDateKey(dateKey);
    const dc = ensureDailyState(state, key);
    if ((dc.rerollsUsed || 0) >= 1) return { ok: false, reason: 'no_rerolls' };
    const idx = dc.contracts.findIndex((c) => c.id === contractId);
    if (idx === -1) return { ok: false, reason: 'not_found' };
    if (dc.contracts[idx].claimed) return { ok: false, reason: 'already_claimed' };

    const usedTemplateIds = new Set(dc.contracts.map((c) => c.templateId));
    const candidates = DAILY_CONTRACT_TEMPLATES.filter((t) => !usedTemplateIds.has(t.id));
    if (candidates.length === 0) return { ok: false, reason: 'no_candidates' };

    const rng = makeSeededRng(`fadiel_daily_reroll:${key}:${contractId}:${dc.rerollsUsed}`);
    const picked = candidates[Math.floor(rng() * candidates.length)];
    const replacement = buildContractFromTemplate(picked, rng, idx, key);
    replacement.id = `${key}_r${dc.rerollsUsed}_${idx}_${picked.id}`;
    dc.contracts[idx] = replacement;
    dc.rerollsUsed = (dc.rerollsUsed || 0) + 1;
    return { ok: true, contract: replacement, rerollsLeft: Math.max(0, 1 - dc.rerollsUsed) };
  }

  function recordDailySpireResult(state, reachedFloor, dateKey) {
    const key = getTodayDateKey(dateKey);
    const dc = ensureDailyState(state, key);
    const floor = Math.max(1, Math.floor(Number(reachedFloor) || 1));
    const prev = Math.max(0, Number(dc.dailySpireBest[key] || 0));
    const isNewDailyBest = floor > prev;
    if (isNewDailyBest) {
      dc.dailySpireBest[key] = floor;
    }
    // Keep only the 14 most recent daily spire keys so Save v7 stays lean
    const keys = Object.keys(dc.dailySpireBest).sort();
    while (keys.length > 14) {
      const oldest = keys.shift();
      delete dc.dailySpireBest[oldest];
    }
    recordDailyProgress(state, 'spire_floor', floor, key);
    return {
      dateKey: key,
      reachedFloor: floor,
      bestFloor: dc.dailySpireBest[key] || floor,
      isNewDailyBest,
      mutator: getDailySpireMutator(key),
    };
  }

  function summarizeDailyState(state, dateKey) {
    const key = getTodayDateKey(dateKey);
    const dc = ensureDailyState(state, key);
    const readyCount = dc.contracts.filter((c) => !c.claimed && (c.progress || 0) >= c.target).length;
    const claimedCount = dc.contracts.filter((c) => c.claimed).length;
    const allClaimed = dc.contracts.length > 0 && claimedCount === dc.contracts.length;
    const chestReady = allClaimed && !dc.chestClaimed;
    return {
      dateKey: key,
      contracts: dc.contracts,
      readyCount,
      claimedCount,
      allClaimed,
      chestClaimed: dc.chestClaimed,
      chestReady,
      rerollsLeft: Math.max(0, 1 - (dc.rerollsUsed || 0)),
      streak: dc.streak || 0,
      bestStreak: dc.bestStreak || 0,
      totalContractsClaimed: dc.totalContractsClaimed || 0,
      totalFullClears: dc.totalFullClears || 0,
      claimedStreakMilestones: dc.claimedStreakMilestones.slice(),
      mutator: getDailySpireMutator(key),
      todaySpireBest: dc.dailySpireBest[key] || 0,
      milestones: DAILY_STREAK_MILESTONES,
    };
  }

  const api = {
    DAILY_SPIRE_MUTATORS,
    DAILY_CONTRACT_TEMPLATES,
    DAILY_CHEST_BASE,
    DAILY_STREAK_MILESTONES,
    getTodayDateKey,
    hashString,
    getDailySpireMutator,
    pickDailySpireBossForFloor,
    rollDailySpireBlessingDraft,
    generateDailyContracts,
    createDefaultDailyState,
    ensureDailyState,
    recordDailyProgress,
    claimDailyContract,
    claimDailyFullClearChest,
    rerollDailyContract,
    recordDailySpireResult,
    summarizeDailyState,
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.LOM = root.LOM || {};
    root.LOM.DailyChallenges = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
