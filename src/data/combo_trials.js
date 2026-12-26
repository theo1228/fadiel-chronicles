(function (root) {
  'use strict';

  /**
   * 🎯 2.5D Combat Mastery & Combo Trials (`LOM.ComboTrials`)
   * Pure zero-build UMD/IIFE module powering 12 structured Sparring Dojo mastery trials
   * across 2 tracks (6 Core Action Mechanics + 6 Weapon Class Masteries), live runtime
   * step progression, first-clear bounties & permanent Combat Sensei Milestones.
   *
   * Save Schema Policy: Keeps SAVE_SCHEMA_VERSION = 7 (zero baseline bonus on fresh saves).
   */

  const TRACKS = [
    {
      id: 'core',
      icon: '⚡',
      label: 'Core Action Mechanics',
      shortLabel: 'Core Mechanics',
      desc: 'Master Fa\'Diel\'s 2.5D action fundamentals: Finishers, Charge, Shadowstep, Perfect Parry, Air-Juggle, Elemental Reactions & Overdrive.',
    },
    {
      id: 'weapon',
      icon: '⚔',
      label: 'Weapon Class Mastery',
      shortLabel: 'Weapon Mastery',
      desc: 'Wield all 6 Legend of Mana weapon styles in the Dojo (auto-equipped safely for the trial) and unleash their signature arts.',
    },
  ];

  const TRIALS = [
    // ---- Track I: Core Action Mechanics (6) ----
    {
      id: 'core_finisher_charge',
      track: 'core',
      order: 1,
      icon: '⚔',
      title: 'Blade Rhythm & Charge',
      difficulty: 1,
      sparringMode: 'dummy',
      weaponClassId: null,
      autoRefillSt: false,
      summary: 'Chain a full 3-hit combo finisher and unleash a hold-charged Heavy Power Strike against Sir Strawsworth.',
      tip: 'Tap J-J-J cleanly for the 3rd-hit Finisher, then Hold K until golden sparks flash and release!',
      steps: [
        { key: 'comboFinisher', label: 'Land a 3-Hit Combo Finisher (J-J-J)', target: 1 },
        { key: 'chargedHeavy', label: 'Unleash a Charged Heavy Strike (Hold K)', target: 1 },
      ],
      rewards: { gold: 35, spiritCoins: 0, masteryXp: 25 },
    },
    {
      id: 'core_shadowstep',
      track: 'core',
      order: 2,
      icon: '💨',
      title: 'Shadowstep Phantom',
      difficulty: 2,
      sparringMode: 'striker',
      weaponClassId: null,
      autoRefillSt: false,
      summary: 'Evade a telegraphed Dojo Striker blow at the last instant to trigger Shadowstep, then strike with its guaranteed CRIT.',
      tip: 'Watch for the crimson ! flash on the Dojo Striker, press Space to Shadowstep, then tap J or K immediately!',
      steps: [
        { key: 'shadowstep', label: 'Trigger Perfect Dodge Shadowstep (Space)', target: 1 },
        { key: 'shadowstepCrit', label: 'Land a guaranteed Shadowstep CRIT', target: 1 },
      ],
      rewards: { gold: 40, spiritCoins: 1, masteryXp: 30 },
    },
    {
      id: 'core_parry',
      track: 'core',
      order: 3,
      icon: '🛡',
      title: 'Aegis Parry Counter',
      difficulty: 2,
      sparringMode: 'striker',
      weaponClassId: null,
      autoRefillSt: false,
      summary: 'Raise Guard right before the Dojo Striker connects to unleash 2 counter-shockwave Perfect Parries.',
      tip: 'Press L (or LB) right as the Dojo Striker lunges into you to trigger a golden Perfect Parry!',
      steps: [
        { key: 'parry', label: 'Land 2 Perfect Parries (L before impact)', target: 2 },
      ],
      rewards: { gold: 45, spiritCoins: 1, masteryXp: 30 },
    },
    {
      id: 'core_air_juggle',
      track: 'core',
      order: 4,
      icon: '🌪',
      title: 'Skyborne Juggler',
      difficulty: 2,
      sparringMode: 'dummy',
      weaponClassId: null,
      autoRefillSt: false,
      summary: 'Launch Sir Strawsworth airborne with a Heavy Strike or 3rd-Hit Finisher and keep him aloft for +25% Air-Combo hits.',
      tip: 'Hit K (Heavy) to pop Strawsworth into the air, then rapidly follow up with J strikes before he lands!',
      steps: [
        { key: 'airJuggle', label: 'Land 2 Airborne Air-Juggle Hits', target: 2 },
      ],
      rewards: { gold: 40, spiritCoins: 0, masteryXp: 30 },
    },
    {
      id: 'core_reaction',
      track: 'core',
      order: 5,
      icon: '⚡',
      title: 'Elemental Alchemist',
      difficulty: 3,
      sparringMode: 'reaction',
      weaponClassId: null,
      autoRefillSt: true,
      summary: 'Play your Mana Instrument and detonate an Explosive Elemental Reaction (Thermal Shatter, Steam Burst, or Eclipse Smite).',
      tip: 'Dojo lends a Fire/Frost training primer: tap I to play your Mana Instrument, then Heavy Strike (K) to trigger 💥 Thermal Shatter!',
      steps: [
        { key: 'instrument', label: 'Play a Mana Instrument ([I])', target: 1 },
        { key: 'elementalReaction', label: 'Detonate an Elemental Reaction', target: 1 },
      ],
      rewards: { gold: 50, spiritCoins: 1, masteryXp: 35 },
    },
    {
      id: 'core_overdrive_unite',
      track: 'core',
      order: 6,
      icon: '🔥',
      title: 'Overdrive & Synchro Finale',
      difficulty: 3,
      sparringMode: 'dummy',
      weaponClassId: null,
      autoRefillSt: true,
      summary: 'Ignite Mana Overdrive for blazing speed & rainbow afterimages, then unleash your Synchro Unite Dual-Tech Art.',
      tip: 'Your ST refills automatically in this trial—press F for Mana Overdrive, then press R for Synchro Unite!',
      steps: [
        { key: 'overdrive', label: 'Ignite Mana Overdrive ([F])', target: 1 },
        { key: 'uniteArt', label: 'Unleash Synchro Unite Art ([R])', target: 1 },
      ],
      rewards: { gold: 55, spiritCoins: 1, masteryXp: 40 },
    },

    // ---- Track II: 6 Weapon Class Mastery Trials (6) ----
    {
      id: 'wpn_sword',
      track: 'weapon',
      order: 7,
      icon: '⚔',
      title: 'Chivalric Sword Mastery',
      difficulty: 1,
      sparringMode: 'dummy',
      weaponClassId: 'sword',
      autoRefillSt: false,
      summary: 'Wield the Broadsword\'s balanced arcs to deliver twin 3-hit finishers and a golden Charged Cleave.',
      tip: 'Tap J-J-J twice for two Sword Finishers, then Hold K and release for a Charged Cleave.',
      steps: [
        { key: 'weaponFinisher', label: 'Land 2 Sword 3-Hit Finishers (J-J-J)', target: 2 },
        { key: 'chargedHeavy', label: 'Land a Charged Sword Cleave (Hold K)', target: 1 },
      ],
      rewards: { gold: 40, spiritCoins: 0, masteryXp: 40 },
    },
    {
      id: 'wpn_spear',
      track: 'weapon',
      order: 8,
      icon: '🔱',
      title: 'Lancer Spear Mastery',
      difficulty: 2,
      sparringMode: 'dummy',
      weaponClassId: 'spear',
      autoRefillSt: false,
      summary: 'Leverage the Spear\'s piercing reach to weave twin Skewer Finishers into an unbroken 8-hit Style Combo.',
      tip: 'Stay at mid-range and rhythmically link J-J-J thrusts to build an 8-hit combo seamlessly.',
      steps: [
        { key: 'weaponFinisher', label: 'Land 2 Spear 3-Hit Finishers (J-J-J)', target: 2 },
        { key: 'peakCombo', label: 'Reach an 8-Hit Style Combo', target: 8 },
      ],
      rewards: { gold: 45, spiritCoins: 0, masteryXp: 40 },
    },
    {
      id: 'wpn_hammer',
      track: 'weapon',
      order: 9,
      icon: '🔨',
      title: 'Earthshaker Hammer Mastery',
      difficulty: 2,
      sparringMode: 'dummy',
      weaponClassId: 'hammer',
      autoRefillSt: false,
      summary: 'Crush guard with twin Hold-Charged Hammer Slams and seal the sequence with a devastating 3rd-hit Finisher.',
      tip: 'Hold K twice for twin Charged Earthshaker Slams, then follow up with J-J-J!',
      steps: [
        { key: 'chargedHeavy', label: 'Unleash 2 Charged Hammer Slams (Hold K)', target: 2 },
        { key: 'weaponFinisher', label: 'Land a Hammer 3-Hit Finisher (J-J-J)', target: 1 },
      ],
      rewards: { gold: 45, spiritCoins: 1, masteryXp: 45 },
    },
    {
      id: 'wpn_bow',
      track: 'weapon',
      order: 10,
      icon: '🏹',
      title: 'Hawk-Eye Bow Mastery',
      difficulty: 2,
      sparringMode: 'dummy',
      weaponClassId: 'bow',
      autoRefillSt: false,
      summary: 'Loose a piercing 5-arrow Charged Fan Volley and sustain a crisp 10-hit ranged Style Combo.',
      tip: 'Hold K to unleash the piercing 5-arrow fan, then weave rapid J shots to pass 10 hits!',
      steps: [
        { key: 'chargedHeavy', label: 'Fire a Charged 5-Arrow Volley (Hold K)', target: 1 },
        { key: 'peakCombo', label: 'Chain a 10-Hit Bow Style Combo', target: 10 },
      ],
      rewards: { gold: 45, spiritCoins: 0, masteryXp: 45 },
    },
    {
      id: 'wpn_gloves',
      track: 'weapon',
      order: 11,
      icon: '🥊',
      title: 'Starlight Gloves Mastery',
      difficulty: 3,
      sparringMode: 'dummy',
      weaponClassId: 'gloves',
      autoRefillSt: false,
      summary: 'Unleash lightning-fast Starlight pugilism: deliver twin 3-hit Finisher uppercuts inside a relentless 12-hit flurry.',
      tip: 'Close in tight on Sir Strawsworth and rapidly chain J-J-J combos for an effortless 12+ hit flurry!',
      steps: [
        { key: 'weaponFinisher', label: 'Land 2 Starlight Gloves Finishers', target: 2 },
        { key: 'peakCombo', label: 'Reach a 12-Hit Flurry Combo', target: 12 },
      ],
      rewards: { gold: 50, spiritCoins: 1, masteryXp: 50 },
    },
    {
      id: 'wpn_staff',
      track: 'weapon',
      order: 12,
      icon: '🪄',
      title: 'Astral Staff Mastery',
      difficulty: 3,
      sparringMode: 'dummy',
      weaponClassId: 'staff',
      autoRefillSt: true,
      summary: 'Channel high arcane mastery: cast a Charged Astral Orb, ignite Mana Overdrive, and punctuate with a Staff Finisher.',
      tip: 'Hold K for a Charged Astral Orb, press F for Overdrive, and finish with J-J-J!',
      steps: [
        { key: 'chargedHeavy', label: 'Cast a Charged Astral Orb (Hold K)', target: 1 },
        { key: 'overdrive', label: 'Channel Mana Overdrive ([F])', target: 1 },
        { key: 'weaponFinisher', label: 'Land a Staff 3-Hit Finisher (J-J-J)', target: 1 },
      ],
      rewards: { gold: 60, spiritCoins: 1, masteryXp: 55 },
    },
  ];

  const TRIAL_BY_ID = Object.fromEntries(TRIALS.map((t) => [t.id, t]));

  const SENSEI_MILESTONES = [
    {
      count: 4,
      icon: '🥉',
      title: 'Dojo Disciple',
      atkBonus: 1,
      stMultBonus: 0.05,
      rewardText: '+1 Hero ATK · +5% ST Gain',
    },
    {
      count: 8,
      icon: '🥈',
      title: 'Storybook Blade-Master',
      atkBonus: 2,
      stMultBonus: 0.05,
      rewardText: '+2 Hero ATK · +5% ST Gain',
    },
    {
      count: 12,
      icon: '🎯',
      title: 'Grandmaster Sensei',
      atkBonus: 4,
      stMultBonus: 0.10,
      hasSenseiCrown: true,
      rewardText: '+4 Hero ATK · +10% ST Gain · Grandmaster Sensei Crest',
    },
  ];

  function createDefaultComboTrialsState() {
    return {
      completed: {},
      bestTimes: {},
      totalClears: 0,
      lastTrialId: null,
    };
  }

  function ensureComboTrialsState(state) {
    if (!state || typeof state !== 'object') return createDefaultComboTrialsState();
    const ct = state.comboTrials;
    if (!ct || typeof ct !== 'object') {
      state.comboTrials = createDefaultComboTrialsState();
      return state.comboTrials;
    }
    if (!ct.completed || typeof ct.completed !== 'object' || Array.isArray(ct.completed)) {
      ct.completed = {};
    }
    if (!ct.bestTimes || typeof ct.bestTimes !== 'object' || Array.isArray(ct.bestTimes)) {
      ct.bestTimes = {};
    }
    if (typeof ct.totalClears !== 'number' || !Number.isFinite(ct.totalClears) || ct.totalClears < 0) {
      ct.totalClears = Object.keys(ct.completed).filter((id) => ct.completed[id] && TRIAL_BY_ID[id]).length;
    }
    if (ct.lastTrialId && !TRIAL_BY_ID[ct.lastTrialId]) {
      ct.lastTrialId = null;
    }
    return ct;
  }

  function getTrialById(trialId) {
    return (trialId && TRIAL_BY_ID[trialId]) || null;
  }

  function getTrialsByTrack(trackId) {
    if (!trackId || trackId === 'all') return TRIALS.slice();
    return TRIALS.filter((t) => t.track === trackId);
  }

  function getNextTrialId(currentTrialId, state) {
    const ct = state && state.comboTrials && state.comboTrials.completed ? state.comboTrials.completed : {};
    const curIdx = TRIALS.findIndex((t) => t.id === currentTrialId);
    // Prefer next uncleared trial after current, then any uncleared trial, then sequential next
    for (let i = Math.max(0, curIdx + 1); i < TRIALS.length; i++) {
      if (!ct[TRIALS[i].id]) return TRIALS[i].id;
    }
    for (let i = 0; i < TRIALS.length; i++) {
      if (!ct[TRIALS[i].id]) return TRIALS[i].id;
    }
    if (curIdx >= 0 && curIdx + 1 < TRIALS.length) return TRIALS[curIdx + 1].id;
    return TRIALS[0] ? TRIALS[0].id : null;
  }

  function getCompletedCount(state) {
    const ct = state && state.comboTrials && state.comboTrials.completed;
    if (!ct || typeof ct !== 'object') return 0;
    let n = 0;
    for (const t of TRIALS) {
      if (ct[t.id]) n += 1;
    }
    return n;
  }

  function getComboTrialBonuses(state) {
    const cleared = getCompletedCount(state);
    let atkBonus = 0;
    let stMultBonus = 0;
    let title = 'Dojo Initiate';
    let icon = '🪵';
    let hasSenseiCrown = false;
    let tierReached = 0;
    for (let i = 0; i < SENSEI_MILESTONES.length; i++) {
      const m = SENSEI_MILESTONES[i];
      if (cleared >= m.count) {
        atkBonus = m.atkBonus;
        stMultBonus = m.stMultBonus;
        title = m.title;
        icon = m.icon;
        hasSenseiCrown = Boolean(m.hasSenseiCrown);
        tierReached = i + 1;
      }
    }
    const nextMilestone = SENSEI_MILESTONES.find((m) => cleared < m.count) || null;
    return {
      cleared,
      total: TRIALS.length,
      pct: Math.round((cleared / TRIALS.length) * 100),
      atkBonus,
      stMultBonus,
      title,
      icon,
      hasSenseiCrown,
      tierReached,
      nextMilestone,
    };
  }

  /**
   * Creates a live runtime tracker for Combat25D.
   */
  function createTrialRuntime(trialId) {
    const spec = getTrialById(trialId);
    if (!spec) return null;
    const steps = spec.steps.map((s) => ({
      key: s.key,
      label: s.label,
      target: s.target,
      current: 0,
      done: false,
    }));
    return {
      trialId: spec.id,
      title: spec.title,
      icon: spec.icon,
      track: spec.track,
      difficulty: spec.difficulty,
      sparringMode: spec.sparringMode,
      weaponClassId: spec.weaponClassId || null,
      autoRefillSt: Boolean(spec.autoRefillSt),
      tip: spec.tip,
      steps,
      completed: false,
      completedAt: null,
      celebrationTimer: 0,
      elapsed: 0,
      rewardRecorded: false,
    };
  }

  /**
   * Advances a live trial runtime when a combat event occurs.
   * For `peakCombo`, `value` is treated as the current combo count (max-tracked).
   * For counter steps, `value` is added (default 1).
   */
  function recordTrialEvent(runtime, eventKey, value) {
    if (!runtime || runtime.completed || !Array.isArray(runtime.steps)) {
      return { changed: false, stepCompleted: null, justCompleted: false };
    }
    const amt = typeof value === 'number' && Number.isFinite(value) ? value : 1;
    let changed = false;
    let stepCompleted = null;
    for (const step of runtime.steps) {
      if (step.key !== eventKey || step.done) continue;
      const prev = step.current;
      if (eventKey === 'peakCombo') {
        step.current = Math.min(step.target, Math.max(step.current, Math.floor(amt)));
      } else {
        step.current = Math.min(step.target, step.current + Math.max(1, Math.floor(amt)));
      }
      if (step.current !== prev) {
        changed = true;
        if (step.current >= step.target) {
          step.done = true;
          stepCompleted = step;
        }
      }
    }
    let justCompleted = false;
    if (changed && runtime.steps.every((s) => s.done)) {
      runtime.completed = true;
      runtime.completedAt = Number((runtime.elapsed || 0).toFixed(1));
      runtime.celebrationTimer = 4.5;
      justCompleted = true;
    }
    return { changed, stepCompleted, justCompleted };
  }

  /**
   * Persists a completed trial onto `state`, awarding first-clear bounties idempotently.
   */
  function completeTrial(state, trialId, clearTimeSec) {
    const trial = getTrialById(trialId);
    if (!state || !trial) {
      return { ok: false, reason: 'Unknown Combo Trial.' };
    }
    const ct = ensureComboTrialsState(state);
    const isFirstClear = !ct.completed[trial.id];
    const cleanTime = Math.max(0.1, Number((Number(clearTimeSec) || 0.1).toFixed(1)));
    const prevBest = typeof ct.bestTimes[trial.id] === 'number' ? ct.bestTimes[trial.id] : null;
    const isNewBest = prevBest === null || cleanTime < prevBest;

    ct.completed[trial.id] = true;
    if (isNewBest) {
      ct.bestTimes[trial.id] = cleanTime;
    }
    ct.totalClears = (ct.totalClears || 0) + 1;
    ct.lastTrialId = trial.id;

    const granted = { gold: 0, spiritCoins: 0, masteryXp: 0, weaponClassId: trial.weaponClassId || (state.hero && state.hero.weapon && state.hero.weapon.classId) || 'sword' };
    if (isFirstClear && trial.rewards) {
      granted.gold = trial.rewards.gold || 0;
      granted.spiritCoins = trial.rewards.spiritCoins || 0;
      granted.masteryXp = trial.rewards.masteryXp || 0;
      if (granted.gold > 0) {
        state.gold = (state.gold || 0) + granted.gold;
        if (state.hero) state.hero.gold = state.gold;
      }
      if (granted.spiritCoins > 0) {
        state.spiritCoins = (state.spiritCoins || 0) + granted.spiritCoins;
      }
      if (granted.masteryXp > 0 && state.hero) {
        if (!state.hero.weaponMastery || typeof state.hero.weaponMastery !== 'object') {
          state.hero.weaponMastery = { sword: 0, spear: 0, hammer: 0, bow: 0, gloves: 0, staff: 0 };
        }
        const cls = granted.weaponClassId;
        state.hero.weaponMastery[cls] = (state.hero.weaponMastery[cls] || 0) + granted.masteryXp;
      }
    }

    const bonuses = getComboTrialBonuses(state);
    return {
      ok: true,
      trial,
      isFirstClear,
      isNewBest,
      clearTime: cleanTime,
      bestTime: ct.bestTimes[trial.id],
      rewards: granted,
      bonuses,
      nextTrialId: getNextTrialId(trial.id, state),
    };
  }

  function summarizeComboTrials(state) {
    const ct = ensureComboTrialsState(state);
    const bonuses = getComboTrialBonuses(state);
    const byTrack = {};
    for (const tr of TRACKS) {
      const list = TRIALS.filter((t) => t.track === tr.id);
      const done = list.filter((t) => ct.completed[t.id]).length;
      byTrack[tr.id] = { cleared: done, total: list.length };
    }
    return {
      cleared: bonuses.cleared,
      total: bonuses.total,
      pct: bonuses.pct,
      totalClears: ct.totalClears || 0,
      lastTrialId: ct.lastTrialId || null,
      byTrack,
      bonuses,
      nextTrialId: getNextTrialId(ct.lastTrialId, state),
    };
  }

  const api = {
    TRACKS,
    TRIALS,
    TRIAL_BY_ID,
    SENSEI_MILESTONES,
    createDefaultComboTrialsState,
    ensureComboTrialsState,
    getTrialById,
    getTrialsByTrack,
    getNextTrialId,
    getCompletedCount,
    getComboTrialBonuses,
    createTrialRuntime,
    recordTrialEvent,
    completeTrial,
    summarizeComboTrials,
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.LOM = root.LOM || {};
    root.LOM.ComboTrials = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
