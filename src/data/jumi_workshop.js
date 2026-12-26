(function (root) {
  'use strict';

  /**
   * Jumi Gem-Core Workshop for Fa'Diel Chronicles.
   * Zero-build UMD/IIFE module — Save Schema v7 compatible (additive backfill).
   *
   * 3-Stage Lapidary Loop:
   *   1. Cut 6 Elemental Base Gems from Raw Jumi Shards + Essence + Gold
   *   2. Polish Tier 1 (Raw) -> Tier 2 (Faceted) -> Tier 3 (Sovereign)
   *   3. Fuse pairs into 4 Mythic Hybrid Jumi Cores (inheriting higher Polish Tier)
   *
   * Free-swap 2 Weapon + 2 Armor Sockets activate 6 Named Jumi Resonance Sets
   * (stackable across all 4 slots), orbiting crystalline facets, cooldown-gated
   * Combat Procs, and permanent Lapidary Almanac Milestones (4 / 8 / 12).
   */

  const POLISH_TIERS = [
    { tier: 1, label: 'Raw', mult: 1.0, goldCost: 0, essenceCost: 0, spiritCoinCost: 0 },
    { tier: 2, label: 'Faceted', mult: 1.6, goldCost: 45, essenceCost: 2, spiritCoinCost: 0 },
    { tier: 3, label: 'Sovereign', mult: 2.3, goldCost: 95, essenceCost: 3, spiritCoinCost: 1 },
  ];

  const GEM_CATALOG = {
    ruby: {
      id: 'ruby',
      name: 'Ruby Core',
      icon: '🔴',
      element: 'fire',
      color: '#ff5a36',
      isMythic: false,
      stats: { atk: 2, def: 0, hp: 0, crit: 0.02, stMult: 0, speed: 0 },
      proc: {
        id: 'ruby_flare',
        name: 'Ruby Flare',
        trigger: 'crit',
        cooldownSec: 4.5,
        baseDamage: 14,
        desc: 'Crits unleash a blazing AoE shockwave.',
      },
      flavor: 'A crimson Jumi heart pulsing with Salamando embers.',
    },
    sapphire: {
      id: 'sapphire',
      name: 'Sapphire Core',
      icon: '🔵',
      element: 'water',
      color: '#3b9eff',
      isMythic: false,
      stats: { atk: 0, def: 1, hp: 0, crit: 0, stMult: 0.08, speed: 0 },
      proc: {
        id: 'sapphire_tide',
        name: 'Sapphire Tide',
        trigger: 'heavy',
        cooldownSec: 5.0,
        baseStGain: 8,
        baseDamage: 10,
        desc: 'Heavy Strikes surge ST gauge & chill nearby foes.',
      },
      flavor: 'Calm azure facets echoing the depths of Lake Kilma.',
    },
    emerald: {
      id: 'emerald',
      name: 'Emerald Core',
      icon: '🟢',
      element: 'earth',
      color: '#4ec968',
      isMythic: false,
      stats: { atk: 0, def: 2, hp: 10, crit: 0, stMult: 0, speed: 0 },
      proc: {
        id: 'emerald_bastion',
        name: 'Emerald Bastion',
        trigger: 'parry',
        cooldownSec: 6.0,
        baseHeal: 10,
        baseStagger: 16,
        desc: 'Parries restore HP & send a Guard-Break tremor.',
      },
      flavor: 'Rooted jade crystal cherished by stalwart Jumi knights.',
    },
    topaz: {
      id: 'topaz',
      name: 'Topaz Core',
      icon: '🟡',
      element: 'wind',
      color: '#ffd43b',
      isMythic: false,
      stats: { atk: 0, def: 0, hp: 0, crit: 0.02, stMult: 0, speed: 0.04 },
      proc: {
        id: 'topaz_gale',
        name: 'Topaz Gale',
        trigger: 'finisher',
        cooldownSec: 4.5,
        baseDamage: 15,
        desc: '3rd-hit Finishers arc lightning across nearby enemies.',
      },
      flavor: 'Sunlit amber prism humming with Jinn zephyrs.',
    },
    pearl: {
      id: 'pearl',
      name: 'Pearl Core',
      icon: '⚪',
      element: 'light',
      color: '#fff2d6',
      isMythic: false,
      stats: { atk: 0, def: 0, hp: 12, crit: 0, stMult: 0.06, speed: 0 },
      proc: {
        id: 'pearl_grace',
        name: 'Pearl Grace',
        trigger: 'combo6',
        cooldownSec: 7.0,
        baseHeal: 12,
        desc: '6+ Hit Combos bloom a radiant healing orb.',
      },
      flavor: 'Luminous moon-pearl radiating gentle Wisp serenity.',
    },
    onyx: {
      id: 'onyx',
      name: 'Onyx Core',
      icon: '🟣',
      element: 'dark',
      color: '#9d7bff',
      isMythic: false,
      stats: { atk: 2, def: 0, hp: 0, crit: 0, stMult: 0, speed: 0.03 },
      proc: {
        id: 'onyx_fang',
        name: 'Onyx Fang',
        trigger: 'shadowstep',
        cooldownSec: 5.0,
        baseDamage: 18,
        desc: 'Shadowsteps & Dash-Strikes detonate a twilight nova.',
      },
      flavor: 'Obsidian-dark facet hiding fierce starlight edges.',
    },
    alexandrite: {
      id: 'alexandrite',
      name: 'Alexandrite Core',
      icon: '🌈',
      element: 'fire',
      secondaryElement: 'water',
      color: '#ff6ec7',
      isMythic: true,
      stats: { atk: 4, def: 1, hp: 0, crit: 0.04, stMult: 0.12, speed: 0 },
      proc: {
        id: 'prism_fracture',
        name: 'Prism Fracture',
        trigger: 'crit',
        cooldownSec: 4.2,
        baseDamage: 22,
        baseStGain: 6,
        desc: 'Crits shatter Fire+Water prisms for AoE DMG & ST.',
      },
      flavor: 'Mythic twin-hued stone shifting between flame and sea.',
    },
    twilight_opal: {
      id: 'twilight_opal',
      name: 'Twilight Opal',
      icon: '🌘',
      element: 'dark',
      secondaryElement: 'light',
      color: '#c792ff',
      isMythic: true,
      stats: { atk: 4, def: 0, hp: 16, crit: 0.03, stMult: 0, speed: 0.06 },
      proc: {
        id: 'twilight_veil',
        name: 'Twilight Veil',
        trigger: 'shadowstep',
        cooldownSec: 4.5,
        baseDamage: 24,
        baseHeal: 8,
        desc: 'Shadowsteps unleash eclipse waves & siphon HP.',
      },
      flavor: 'A luminous eclipse frozen inside opalescent glass.',
    },
    sunburst_peridot: {
      id: 'sunburst_peridot',
      name: 'Sunburst Peridot',
      icon: '🌟',
      element: 'earth',
      secondaryElement: 'wind',
      color: '#a8f04f',
      isMythic: true,
      stats: { atk: 2, def: 3, hp: 14, crit: 0.04, stMult: 0, speed: 0.06 },
      proc: {
        id: 'solar_cyclone',
        name: 'Solar Cyclone',
        trigger: 'finisher',
        cooldownSec: 4.2,
        baseDamage: 20,
        baseStagger: 20,
        desc: '3rd-hit Finishers unleash a Guard-Break emerald gale.',
      },
      flavor: 'Crystalline whirlwind forged from Earth & Sky.',
    },
    tear_of_jumi: {
      id: 'tear_of_jumi',
      name: 'Tear of Jumi',
      icon: '💎',
      element: 'light',
      secondaryElement: 'water',
      color: '#72efdd',
      isMythic: true,
      stats: { atk: 2, def: 3, hp: 22, crit: 0.02, stMult: 0.14, speed: 0 },
      proc: {
        id: 'jumi_tear_blessing',
        name: 'Jumi Tear Blessing',
        trigger: 'combo6',
        cooldownSec: 6.0,
        baseHeal: 16,
        baseStGain: 12,
        desc: '6+ Hit Combos shower sacred HP & ST restoration.',
      },
      flavor: 'Legend says a single Tear of Jumi can mend a shattered realm.',
    },
  };

  const BASE_GEM_IDS = ['ruby', 'sapphire', 'emerald', 'topaz', 'pearl', 'onyx'];
  const MYTHIC_GEM_IDS = ['alexandrite', 'twilight_opal', 'sunburst_peridot', 'tear_of_jumi'];

  const FUSION_RECIPES = [
    {
      id: 'fuse_alexandrite',
      resultGemId: 'alexandrite',
      ingredients: ['ruby', 'sapphire'],
      goldCost: 60,
      spiritCoinCost: 1,
      desc: 'Ruby Core + Sapphire Core -> Alexandrite Core (inherits highest Polish Tier).',
    },
    {
      id: 'fuse_twilight_opal',
      resultGemId: 'twilight_opal',
      ingredients: ['pearl', 'onyx'],
      goldCost: 60,
      spiritCoinCost: 1,
      desc: 'Pearl Core + Onyx Core -> Twilight Opal (inherits highest Polish Tier).',
    },
    {
      id: 'fuse_sunburst_peridot',
      resultGemId: 'sunburst_peridot',
      ingredients: ['emerald', 'topaz'],
      goldCost: 60,
      spiritCoinCost: 1,
      desc: 'Emerald Core + Topaz Core -> Sunburst Peridot (inherits highest Polish Tier).',
    },
    {
      id: 'fuse_tear_of_jumi',
      resultGemId: 'tear_of_jumi',
      ingredients: ['pearl', 'sapphire'],
      goldCost: 75,
      spiritCoinCost: 1,
      desc: 'Pearl Core + Sapphire Core -> Tear of Jumi (inherits highest Polish Tier).',
    },
  ];

  const RESONANCE_SETS = [
    {
      id: 'ruby_tempest',
      name: 'Ruby Tempest',
      icon: '🔥',
      color: '#ff7b54',
      matchPairs: [['ruby', 'topaz']],
      matchMythics: ['sunburst_peridot'],
      bonuses: { atkBonus: 2, defBonus: 0, hpBonus: 0, critDmgBonus: 0.12, stMultBonus: 0, speedBonus: 0, healBonusPct: 0, staggerMult: 1.0, shadowstepDmgMult: 1.0, weaknessMultBonus: 0, procCdMult: 1.0 },
      desc: 'Ruby + Topaz (or Sunburst Peridot): +2 ATK & +12% Crit DMG.',
    },
    {
      id: 'pearl_lapis_tear',
      name: 'Pearl & Lapis Tear',
      icon: '💧',
      color: '#72efdd',
      matchPairs: [['pearl', 'sapphire']],
      matchMythics: ['tear_of_jumi'],
      bonuses: { atkBonus: 0, defBonus: 0, hpBonus: 0, critDmgBonus: 0, stMultBonus: 0.15, speedBonus: 0, healBonusPct: 15, staggerMult: 1.0, shadowstepDmgMult: 1.0, weaknessMultBonus: 0, procCdMult: 1.0 },
      desc: 'Pearl + Sapphire (or Tear of Jumi): +15% ST Charge & +15% Proc Healing.',
    },
    {
      id: 'emerald_bastion',
      name: 'Emerald Bastion',
      icon: '◆',
      color: '#6ad191',
      matchPairs: [['emerald', 'pearl'], ['emerald', 'onyx']],
      matchMythics: [],
      bonuses: { atkBonus: 0, defBonus: 4, hpBonus: 0, critDmgBonus: 0, stMultBonus: 0, speedBonus: 0, healBonusPct: 0, staggerMult: 1.2, shadowstepDmgMult: 1.0, weaknessMultBonus: 0, procCdMult: 1.0 },
      desc: 'Emerald + Pearl or Onyx: +4 DEF & +20% Boss Guard-Break Stagger.',
    },
    {
      id: 'onyx_eclipse',
      name: 'Onyx Eclipse',
      icon: '☾',
      color: '#b197fc',
      matchPairs: [['onyx', 'ruby']],
      matchMythics: ['twilight_opal'],
      bonuses: { atkBonus: 0, defBonus: 0, hpBonus: 0, critDmgBonus: 0, stMultBonus: 0, speedBonus: 0.1, healBonusPct: 0, staggerMult: 1.0, shadowstepDmgMult: 1.25, weaknessMultBonus: 0, procCdMult: 1.0 },
      desc: 'Onyx + Ruby (or Twilight Opal): +10% Move Speed & +25% Shadowstep Burst.',
    },
    {
      id: 'alexandrite_prism',
      name: 'Alexandrite Prism',
      icon: '🌈',
      color: '#ff6ec7',
      matchPairs: [['ruby', 'sapphire']],
      matchMythics: ['alexandrite'],
      bonuses: { atkBonus: 2, defBonus: 0, hpBonus: 0, critDmgBonus: 0, stMultBonus: 0, speedBonus: 0, healBonusPct: 0, staggerMult: 1.0, shadowstepDmgMult: 1.0, weaknessMultBonus: 0.18, procCdMult: 1.0 },
      desc: 'Ruby + Sapphire (or Alexandrite): +2 ATK & +18% Elemental Weakness DMG.',
    },
    {
      id: 'sovereign_jumi_heart',
      name: 'Sovereign Jumi Heart',
      icon: '👑',
      color: '#ffe066',
      requireMythicCount: 2,
      matchPairs: [],
      matchMythics: [],
      bonuses: { atkBonus: 4, defBonus: 0, hpBonus: 25, critDmgBonus: 0, stMultBonus: 0, speedBonus: 0, healBonusPct: 0, staggerMult: 1.0, shadowstepDmgMult: 1.0, weaknessMultBonus: 0, procCdMult: 0.8 },
      desc: 'Any 2 Mythic Fused Cores socketed: +4 ATK, +25 Max HP & -20% Gem Proc Cooldowns.',
    },
  ];

  const LAPIDARY_MILESTONES = [
    {
      id: 'apprentice_lapidary',
      threshold: 4,
      title: 'Apprentice Lapidary',
      icon: '🔹',
      bonusAtk: 1,
      bonusHp: 10,
      bonusCrit: 0.02,
      desc: 'Permanent +1 ATK, +10 Max HP & +2% Crit.',
    },
    {
      id: 'jumi_artisan',
      threshold: 8,
      title: 'Jumi Core Artisan',
      icon: '💎',
      bonusAtk: 2,
      bonusHp: 20,
      bonusCrit: 0.04,
      desc: 'Permanent +2 ATK, +20 Max HP & +4% Crit.',
    },
    {
      id: 'sovereign_jeweler',
      threshold: 12,
      title: 'Sovereign Jumi Jeweler',
      icon: '👑',
      bonusAtk: 3,
      bonusHp: 30,
      bonusCrit: 0.06,
      desc: 'Permanent +3 ATK, +30 Max HP & +6% Crit.',
    },
  ];

  function createDefaultJumiState() {
    return {
      shards: 2,
      nextGemSeq: 2,
      gems: [
        { uid: 'gem_1', gemId: 'pearl', tier: 1 },
      ],
      sockets: {
        weapon: [null, null],
        armor: [null, null],
      },
      almanac: {
        discoveredGems: ['pearl'],
        discoveredSets: [],
        milestonesClaimed: [],
      },
      totalPolishes: 0,
      totalFusions: 0,
      totalShardsFound: 2,
    };
  }

  function ensureJumiState(state) {
    if (!state || typeof state !== 'object') return createDefaultJumiState();
    const def = createDefaultJumiState();
    if (!state.jumiWorkshop || typeof state.jumiWorkshop !== 'object') {
      state.jumiWorkshop = def;
      return state.jumiWorkshop;
    }
    const jw = state.jumiWorkshop;
    if (typeof jw.shards !== 'number' || !Number.isFinite(jw.shards) || jw.shards < 0) jw.shards = def.shards;
    if (typeof jw.nextGemSeq !== 'number' || !Number.isFinite(jw.nextGemSeq) || jw.nextGemSeq < 1) jw.nextGemSeq = def.nextGemSeq;
    if (!Array.isArray(jw.gems)) jw.gems = def.gems.slice();
    jw.gems = jw.gems
      .filter((g) => g && typeof g === 'object' && GEM_CATALOG[g.gemId])
      .map((g, i) => ({
        uid: typeof g.uid === 'string' && g.uid ? g.uid : `gem_${i + 1}`,
        gemId: g.gemId,
        tier: Math.max(1, Math.min(3, Math.floor(g.tier || 1))),
      }));
    const validUids = new Set(jw.gems.map((g) => g.uid));
    if (!jw.sockets || typeof jw.sockets !== 'object') {
      jw.sockets = { weapon: [null, null], armor: [null, null] };
    }
    const seenUsed = new Set();
    for (const slotType of ['weapon', 'armor']) {
      const arr = Array.isArray(jw.sockets[slotType]) ? jw.sockets[slotType] : [null, null];
      jw.sockets[slotType] = [0, 1].map((idx) => {
        const uid = arr[idx];
        if (typeof uid === 'string' && validUids.has(uid) && !seenUsed.has(uid)) {
          seenUsed.add(uid);
          return uid;
        }
        return null;
      });
    }
    if (!jw.almanac || typeof jw.almanac !== 'object') {
      jw.almanac = def.almanac;
    } else {
      if (!Array.isArray(jw.almanac.discoveredGems)) jw.almanac.discoveredGems = [];
      if (!Array.isArray(jw.almanac.discoveredSets)) jw.almanac.discoveredSets = [];
      if (!Array.isArray(jw.almanac.milestonesClaimed)) jw.almanac.milestonesClaimed = [];
    }
    for (const g of jw.gems) {
      if (!jw.almanac.discoveredGems.includes(g.gemId)) jw.almanac.discoveredGems.push(g.gemId);
    }
    if (typeof jw.totalPolishes !== 'number' || !Number.isFinite(jw.totalPolishes)) jw.totalPolishes = 0;
    if (typeof jw.totalFusions !== 'number' || !Number.isFinite(jw.totalFusions)) jw.totalFusions = 0;
    if (typeof jw.totalShardsFound !== 'number' || !Number.isFinite(jw.totalShardsFound)) jw.totalShardsFound = jw.shards;
    return jw;
  }

  function getPolishTierMeta(tier) {
    const t = Math.max(1, Math.min(3, Math.floor(tier || 1)));
    return POLISH_TIERS[t - 1];
  }

  function computeGemInstanceStats(gemInst) {
    const def = gemInst && GEM_CATALOG[gemInst.gemId];
    if (!def) return null;
    const tierMeta = getPolishTierMeta(gemInst.tier);
    const m = tierMeta.mult;
    return {
      uid: gemInst.uid,
      gemId: def.id,
      name: def.name,
      icon: def.icon,
      element: def.element,
      secondaryElement: def.secondaryElement || null,
      color: def.color,
      isMythic: Boolean(def.isMythic),
      tier: tierMeta.tier,
      tierLabel: tierMeta.label,
      atk: Math.round((def.stats.atk || 0) * m),
      def: Math.round((def.stats.def || 0) * m),
      hp: Math.round((def.stats.hp || 0) * m),
      crit: Number(((def.stats.crit || 0) * m).toFixed(3)),
      stMult: Number(((def.stats.stMult || 0) * m).toFixed(3)),
      speed: Number(((def.stats.speed || 0) * m).toFixed(3)),
      proc: def.proc
        ? Object.assign({}, def.proc, {
            damage: def.proc.baseDamage ? Math.round(def.proc.baseDamage * m) : 0,
            heal: def.proc.baseHeal ? Math.round(def.proc.baseHeal * m) : 0,
            stGain: def.proc.baseStGain ? Math.round(def.proc.baseStGain * m) : 0,
            stagger: def.proc.baseStagger ? Math.round(def.proc.baseStagger * m) : 0,
            color: def.color,
            icon: def.icon,
            element: def.element,
            tier: tierMeta.tier,
          })
        : null,
    };
  }

  function getSocketedGems(state) {
    const jw = ensureJumiState(state);
    const byUid = Object.fromEntries(jw.gems.map((g) => [g.uid, g]));
    const out = [];
    for (const slotType of ['weapon', 'armor']) {
      for (let idx = 0; idx < 2; idx++) {
        const uid = jw.sockets[slotType][idx];
        if (uid && byUid[uid]) {
          out.push(Object.assign({ slotType, slotIdx: idx }, computeGemInstanceStats(byUid[uid])));
        }
      }
    }
    return out;
  }

  function evaluateResonanceSets(state) {
    const socketed = getSocketedGems(state);
    const gemIdSet = new Set(socketed.map((g) => g.gemId));
    const mythicCount = socketed.filter((g) => g.isMythic).length;
    const active = [];
    for (const setDef of RESONANCE_SETS) {
      let matched = false;
      if (setDef.requireMythicCount && mythicCount >= setDef.requireMythicCount) {
        matched = true;
      }
      if (!matched && Array.isArray(setDef.matchMythics)) {
        for (const mId of setDef.matchMythics) {
          if (gemIdSet.has(mId)) {
            matched = true;
            break;
          }
        }
      }
      if (!matched && Array.isArray(setDef.matchPairs)) {
        for (const pair of setDef.matchPairs) {
          if (pair.every((id) => gemIdSet.has(id))) {
            matched = true;
            break;
          }
        }
      }
      if (matched) active.push(setDef);
    }
    return active;
  }

  function getAlmanacBonuses(state) {
    const jw = ensureJumiState(state);
    const discoveredCount = (jw.almanac.discoveredGems.length || 0) + (jw.almanac.discoveredSets.length || 0);
    const totalDiscoverables = Object.keys(GEM_CATALOG).length + RESONANCE_SETS.length;
    let best = null;
    for (const m of LAPIDARY_MILESTONES) {
      if (discoveredCount >= m.threshold) best = m;
    }
    return {
      discoveredGemsCount: jw.almanac.discoveredGems.length,
      totalGems: Object.keys(GEM_CATALOG).length,
      discoveredSetsCount: jw.almanac.discoveredSets.length,
      totalSets: RESONANCE_SETS.length,
      discoveredCount,
      totalDiscoverables,
      tier: best ? LAPIDARY_MILESTONES.indexOf(best) + 1 : 0,
      title: best ? best.title : 'Novice Gemcutter',
      icon: best ? best.icon : '🪨',
      bonusAtk: best ? best.bonusAtk : 0,
      bonusHp: best ? best.bonusHp : 0,
      bonusCrit: best ? best.bonusCrit : 0,
      nextMilestone: LAPIDARY_MILESTONES.find((m) => discoveredCount < m.threshold) || null,
    };
  }

  function _checkLapidaryMilestones(state) {
    const jw = ensureJumiState(state);
    const count = jw.almanac.discoveredGems.length + jw.almanac.discoveredSets.length;
    const newlyUnlocked = [];
    for (const m of LAPIDARY_MILESTONES) {
      if (count >= m.threshold && !jw.almanac.milestonesClaimed.includes(m.id)) {
        jw.almanac.milestonesClaimed.push(m.id);
        newlyUnlocked.push(m);
        if (Array.isArray(state.diary)) {
          state.diary.push(
            `${m.icon} LAPIDARY MILESTONE: "${m.title}" (${m.threshold} Jumi Discoveries)! Permanent +${m.bonusAtk} ATK, +${m.bonusHp} Max HP & +${Math.round(m.bonusCrit * 100)}% Crit!`
          );
        }
      }
    }
    return newlyUnlocked;
  }

  function awardJumiShards(state, qty = 1, sourceLabel = '') {
    const jw = ensureJumiState(state);
    const n = Math.max(0, Math.floor(qty || 0));
    if (n <= 0) return 0;
    jw.shards += n;
    jw.totalShardsFound += n;
    if (sourceLabel && Array.isArray(state.diary)) {
      state.diary.push(`💎 Obtained +${n} Raw Jumi Shard${n === 1 ? '' : 's'} (${sourceLabel})!`);
    }
    return n;
  }

  function cutBaseGem(state, gemId) {
    const jw = ensureJumiState(state);
    const def = GEM_CATALOG[gemId];
    if (!def || def.isMythic) return { ok: false, reason: 'Choose one of the 6 Base Jumi Cores to cut.' };
    if (jw.shards < 1) return { ok: false, reason: 'Need 1 Raw Jumi Shard (dropped by Bosses, Mana Rifts & high-Mana Lands).' };
    if ((state.gold || 0) < 30) return { ok: false, reason: 'Need 30g to cut a Jumi Core.' };
    const essHave = (state.essences && state.essences[def.element]) || 0;
    if (essHave < 1) return { ok: false, reason: `Need 1 ${def.element} Essence to facet ${def.name}.` };

    jw.shards -= 1;
    state.gold -= 30;
    state.essences[def.element] = essHave - 1;

    const uid = `gem_${jw.nextGemSeq++}`;
    const gemInst = { uid, gemId: def.id, tier: 1 };
    jw.gems.push(gemInst);
    const firstDiscovery = !jw.almanac.discoveredGems.includes(def.id);
    if (firstDiscovery) jw.almanac.discoveredGems.push(def.id);
    const newlyUnlockedMilestones = _checkLapidaryMilestones(state);
    if (Array.isArray(state.diary)) {
      state.diary.push(`💎 Cut a Raw ${def.icon} ${def.name} at the Jumi Bench!`);
    }
    return {
      ok: true,
      gem: computeGemInstanceStats(gemInst),
      firstDiscovery,
      newlyUnlockedMilestones,
    };
  }

  function polishGem(state, uid) {
    const jw = ensureJumiState(state);
    const gemInst = jw.gems.find((g) => g.uid === uid);
    if (!gemInst) return { ok: false, reason: 'Gem not found in your Jumi Satchel.' };
    if (gemInst.tier >= 3) return { ok: false, reason: 'This Jumi Core is already polished to Tier 3 Sovereign!' };

    const def = GEM_CATALOG[gemInst.gemId];
    const nextTier = getPolishTierMeta(gemInst.tier + 1);
    if ((state.gold || 0) < nextTier.goldCost) {
      return { ok: false, reason: `Need ${nextTier.goldCost}g to polish to ${nextTier.label}.` };
    }
    const essHave = (state.essences && state.essences[def.element]) || 0;
    if (essHave < nextTier.essenceCost) {
      return { ok: false, reason: `Need ${nextTier.essenceCost}× ${def.element} Essence to polish to ${nextTier.label}.` };
    }
    if (nextTier.spiritCoinCost > 0 && (state.spiritCoins || 0) < nextTier.spiritCoinCost) {
      return { ok: false, reason: `Need ${nextTier.spiritCoinCost} Spirit Coin for Sovereign Polishing.` };
    }

    state.gold -= nextTier.goldCost;
    state.essences[def.element] = essHave - nextTier.essenceCost;
    if (nextTier.spiritCoinCost > 0) state.spiritCoins -= nextTier.spiritCoinCost;
    gemInst.tier = nextTier.tier;
    jw.totalPolishes += 1;
    if (Array.isArray(state.diary)) {
      state.diary.push(`✨ Polished ${def.icon} ${def.name} to Tier ${nextTier.tier} (${nextTier.label})!`);
    }
    return { ok: true, gem: computeGemInstanceStats(gemInst) };
  }

  function _unsocketUidInternal(jw, uid) {
    for (const st of ['weapon', 'armor']) {
      for (let i = 0; i < 2; i++) {
        if (jw.sockets[st][i] === uid) jw.sockets[st][i] = null;
      }
    }
  }

  function fuseGems(state, recipeId, uidA, uidB) {
    const jw = ensureJumiState(state);
    const recipe = FUSION_RECIPES.find((r) => r.id === recipeId);
    if (!recipe) return { ok: false, reason: 'Unknown Jumi Fusion recipe.' };

    // Auto-select matching source gems if uidA/uidB omitted
    let gA = uidA ? jw.gems.find((g) => g.uid === uidA) : jw.gems.find((g) => g.gemId === recipe.ingredients[0]);
    let gB = uidB
      ? jw.gems.find((g) => g.uid === uidB)
      : jw.gems.find((g) => g.gemId === recipe.ingredients[1] && (!gA || g.uid !== gA.uid));

    if (!gA || !gB || gA.uid === gB.uid) {
      const aName = GEM_CATALOG[recipe.ingredients[0]].name;
      const bName = GEM_CATALOG[recipe.ingredients[1]].name;
      return { ok: false, reason: `Need both ${aName} and ${bName} to fuse ${GEM_CATALOG[recipe.resultGemId].name}.` };
    }
    const pairOk =
      (gA.gemId === recipe.ingredients[0] && gB.gemId === recipe.ingredients[1]) ||
      (gA.gemId === recipe.ingredients[1] && gB.gemId === recipe.ingredients[0]);
    if (!pairOk) return { ok: false, reason: 'Selected Gems do not match this Fusion recipe.' };
    if ((state.gold || 0) < recipe.goldCost) {
      return { ok: false, reason: `Need ${recipe.goldCost}g for Facet Fusion.` };
    }
    if ((state.spiritCoins || 0) < recipe.spiritCoinCost) {
      return { ok: false, reason: `Need ${recipe.spiritCoinCost} Spirit Coin for Facet Fusion.` };
    }

    state.gold -= recipe.goldCost;
    state.spiritCoins -= recipe.spiritCoinCost;
    const inheritedTier = Math.max(gA.tier || 1, gB.tier || 1);
    _unsocketUidInternal(jw, gA.uid);
    _unsocketUidInternal(jw, gB.uid);
    jw.gems = jw.gems.filter((g) => g.uid !== gA.uid && g.uid !== gB.uid);

    const uid = `gem_${jw.nextGemSeq++}`;
    const fused = { uid, gemId: recipe.resultGemId, tier: inheritedTier };
    jw.gems.push(fused);
    jw.totalFusions += 1;

    const firstDiscovery = !jw.almanac.discoveredGems.includes(fused.gemId);
    if (firstDiscovery) jw.almanac.discoveredGems.push(fused.gemId);
    const newlyUnlockedMilestones = _checkLapidaryMilestones(state);
    const resDef = GEM_CATALOG[fused.gemId];
    if (Array.isArray(state.diary)) {
      state.diary.push(`🌟 FACET FUSION! Forged Tier-${inheritedTier} ${resDef.icon} ${resDef.name}!`);
    }
    return {
      ok: true,
      gem: computeGemInstanceStats(fused),
      inheritedTier,
      firstDiscovery,
      newlyUnlockedMilestones,
    };
  }

  function socketGem(state, slotType, slotIdx, uid) {
    const jw = ensureJumiState(state);
    if (slotType !== 'weapon' && slotType !== 'armor') return { ok: false, reason: 'Invalid socket type.' };
    if (slotIdx !== 0 && slotIdx !== 1) return { ok: false, reason: 'Invalid socket index (0 or 1).' };

    if (!uid) {
      jw.sockets[slotType][slotIdx] = null;
      return { ok: true, unsocketed: true, activeSets: evaluateResonanceSets(state), newlyUnlockedSets: [], newlyUnlockedMilestones: [] };
    }

    const gemInst = jw.gems.find((g) => g.uid === uid);
    if (!gemInst) return { ok: false, reason: 'Gem instance not found.' };

    // Free swap: if already socketed elsewhere, move it cleanly
    _unsocketUidInternal(jw, uid);
    jw.sockets[slotType][slotIdx] = uid;

    const activeSets = evaluateResonanceSets(state);
    const newlyUnlockedSets = [];
    for (const s of activeSets) {
      if (!jw.almanac.discoveredSets.includes(s.id)) {
        jw.almanac.discoveredSets.push(s.id);
        newlyUnlockedSets.push(s);
        if (Array.isArray(state.diary)) {
          state.diary.push(`💎 JUMI RESONANCE DISCOVERED: ${s.icon} ${s.name} (${s.desc})!`);
        }
      }
    }
    const newlyUnlockedMilestones = _checkLapidaryMilestones(state);
    return {
      ok: true,
      gem: computeGemInstanceStats(gemInst),
      activeSets,
      newlyUnlockedSets,
      newlyUnlockedMilestones,
    };
  }

  function summarizeJumiBonuses(state) {
    const socketed = getSocketedGems(state);
    const activeSets = evaluateResonanceSets(state);
    const almanac = getAlmanacBonuses(state);

    let atkBonus = almanac.bonusAtk || 0;
    let defBonus = 0;
    let hpBonus = almanac.bonusHp || 0;
    let critBonus = almanac.bonusCrit || 0;
    let stMultBonus = 0;
    let speedBonus = 0;
    let critDmgBonus = 0;
    let healBonusPct = 0;
    let staggerMult = 1.0;
    let shadowstepDmgMult = 1.0;
    let weaknessMultBonus = 0;
    let procCdMult = 1.0;

    for (const g of socketed) {
      atkBonus += g.atk || 0;
      defBonus += g.def || 0;
      hpBonus += g.hp || 0;
      critBonus += g.crit || 0;
      stMultBonus += g.stMult || 0;
      speedBonus += g.speed || 0;
    }
    for (const s of activeSets) {
      const b = s.bonuses || {};
      atkBonus += b.atkBonus || 0;
      defBonus += b.defBonus || 0;
      hpBonus += b.hpBonus || 0;
      critDmgBonus += b.critDmgBonus || 0;
      stMultBonus += b.stMultBonus || 0;
      speedBonus += b.speedBonus || 0;
      healBonusPct += b.healBonusPct || 0;
      if (b.staggerMult && b.staggerMult > 1.0) staggerMult *= b.staggerMult;
      if (b.shadowstepDmgMult && b.shadowstepDmgMult > 1.0) shadowstepDmgMult *= b.shadowstepDmgMult;
      weaknessMultBonus += b.weaknessMultBonus || 0;
      if (b.procCdMult && b.procCdMult < 1.0) procCdMult *= b.procCdMult;
    }

    return {
      socketedGems: socketed,
      activeSets,
      almanac,
      atkBonus,
      defBonus,
      hpBonus,
      critBonus: Number(critBonus.toFixed(3)),
      stMultBonus: Number(stMultBonus.toFixed(3)),
      speedBonus: Number(speedBonus.toFixed(3)),
      critDmgBonus: Number(critDmgBonus.toFixed(3)),
      healBonusPct,
      staggerMult: Number(staggerMult.toFixed(3)),
      shadowstepDmgMult: Number(shadowstepDmgMult.toFixed(3)),
      weaknessMultBonus: Number(weaknessMultBonus.toFixed(3)),
      procCdMult: Number(procCdMult.toFixed(3)),
      isSovereignCrown: activeSets.some((s) => s.id === 'sovereign_jumi_heart'),
      colors: socketed.map((g) => g.color),
      procs: socketed.map((g) => g.proc).filter(Boolean),
    };
  }

  function snapshotSockets(state) {
    const jw = ensureJumiState(state);
    return {
      weapon: jw.sockets.weapon.slice(),
      armor: jw.sockets.armor.slice(),
    };
  }

  function restoreSockets(state, saved) {
    const jw = ensureJumiState(state);
    if (!saved || typeof saved !== 'object') return false;
    const valid = new Set(jw.gems.map((g) => g.uid));
    const used = new Set();
    for (const st of ['weapon', 'armor']) {
      const src = Array.isArray(saved[st]) ? saved[st] : [null, null];
      jw.sockets[st] = [0, 1].map((i) => {
        const uid = src[i];
        if (typeof uid === 'string' && valid.has(uid) && !used.has(uid)) {
          used.add(uid);
          return uid;
        }
        return null;
      });
    }
    return true;
  }

  function summarizeWorkshop(state) {
    const jw = ensureJumiState(state);
    const bonuses = summarizeJumiBonuses(state);
    const socketLookup = {};
    for (const st of ['weapon', 'armor']) {
      jw.sockets[st].forEach((uid, idx) => {
        if (uid) socketLookup[uid] = { slotType: st, slotIdx: idx };
      });
    }
    return {
      shards: jw.shards,
      sockets: {
        weapon: jw.sockets.weapon.map((uid) => {
          const g = uid ? jw.gems.find((x) => x.uid === uid) : null;
          return g ? computeGemInstanceStats(g) : null;
        }),
        armor: jw.sockets.armor.map((uid) => {
          const g = uid ? jw.gems.find((x) => x.uid === uid) : null;
          return g ? computeGemInstanceStats(g) : null;
        }),
      },
      gems: jw.gems.map((g) => Object.assign({}, computeGemInstanceStats(g), { equippedAt: socketLookup[g.uid] || null })),
      bonuses,
      milestones: LAPIDARY_MILESTONES.map((m) =>
        Object.assign({}, m, { unlocked: bonuses.almanac.discoveredCount >= m.threshold })
      ),
      discoveredGems: jw.almanac.discoveredGems.slice(),
      discoveredSets: jw.almanac.discoveredSets.slice(),
      totalPolishes: jw.totalPolishes,
      totalFusions: jw.totalFusions,
    };
  }

  const api = {
    POLISH_TIERS,
    GEM_CATALOG,
    BASE_GEM_IDS,
    MYTHIC_GEM_IDS,
    FUSION_RECIPES,
    RESONANCE_SETS,
    LAPIDARY_MILESTONES,
    createDefaultJumiState,
    ensureJumiState,
    getPolishTierMeta,
    computeGemInstanceStats,
    getSocketedGems,
    evaluateResonanceSets,
    getAlmanacBonuses,
    awardJumiShards,
    cutBaseGem,
    polishGem,
    fuseGems,
    socketGem,
    summarizeJumiBonuses,
    snapshotSockets,
    restoreSockets,
    summarizeWorkshop,
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.LOM = root.LOM || {};
    root.LOM.JumiWorkshop = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
