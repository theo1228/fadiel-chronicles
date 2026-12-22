/**
 * Milestone 3: Trent's Seed Orchard (3 Plots, Seeds & Produce) &
 * Monster Corral Pet Personality Raising (Aggressive / Protective / Lucky).
 *
 * Pure zero-build UMD/IIFE helper module shared by land_make.js, save_schema.js,
 * combat_25d.js, and headless Node verification tests.
 */
(function (root) {
  'use strict';

  const SEED_CATALOG = {
    round_seed: {
      id: 'round_seed',
      name: 'Round Seed',
      icon: '🌰',
      produceId: 'dialaurel',
      maxStage: 2,
      desc: 'Grows Dialaurel (+Aggressive & Pet ATK)',
    },
    crooked_seed: {
      id: 'crooked_seed',
      name: 'Crooked Seed',
      icon: '🌱',
      produceId: 'spiny_carrot',
      maxStage: 2,
      desc: 'Grows Spiny Carrot (+Protective & Pet DEF)',
    },
    spiny_seed: {
      id: 'spiny_seed',
      name: 'Spiny Seed',
      icon: '🌾',
      produceId: 'gold_clover',
      maxStage: 2,
      desc: 'Grows Gold Clover (+Lucky & Loot Bonus)',
    },
    oblong_seed: {
      id: 'oblong_seed',
      name: 'Oblong Seed',
      icon: '🫘',
      produceId: 'bellgrapes',
      maxStage: 2,
      desc: 'Grows Bellgrapes (Balanced +All Traits)',
    },
  };

  const PRODUCE_CATALOG = {
    dialaurel: {
      id: 'dialaurel',
      name: 'Dialaurel',
      icon: '🌶',
      personality: { aggressive: 2, protective: 0, lucky: 0 },
      statDelta: { atkBonus: 2, defBonus: 0, lootBonusPct: 0 },
      desc: '+2 Aggressive, +2 Pet ATK',
    },
    spiny_carrot: {
      id: 'spiny_carrot',
      name: 'Spiny Carrot',
      icon: '🥕',
      personality: { aggressive: 0, protective: 2, lucky: 0 },
      statDelta: { atkBonus: 0, defBonus: 2, lootBonusPct: 0 },
      desc: '+2 Protective, +2 Pet DEF',
    },
    gold_clover: {
      id: 'gold_clover',
      name: 'Gold Clover',
      icon: '🍀',
      personality: { aggressive: 0, protective: 0, lucky: 2 },
      statDelta: { atkBonus: 0, defBonus: 0, lootBonusPct: 6 },
      desc: '+2 Lucky, +6% Loot Bonus',
    },
    bellgrapes: {
      id: 'bellgrapes',
      name: 'Bellgrapes',
      icon: '🍇',
      personality: { aggressive: 1, protective: 1, lucky: 1 },
      statDelta: { atkBonus: 1, defBonus: 1, lootBonusPct: 3 },
      desc: '+1 All Traits, +1 ATK/DEF, +3% Loot',
    },
    heart_mint: {
      id: 'heart_mint',
      name: 'Heart Mint',
      icon: '🌿',
      isHybrid: true,
      recipe: ['crooked_seed', 'round_seed'],
      distillSpirits: ['wisp', 'undine'],
      personality: { aggressive: 2, protective: 2, lucky: 0 },
      statDelta: { atkBonus: 3, defBonus: 2, lootBonusPct: 0 },
      desc: 'Hybrid (Round+Crooked): +2 Agg/Pro, +3 ATK/+2 DEF · Distills ☀Wisp + 💧Undine',
    },
    bumpkin: {
      id: 'bumpkin',
      name: 'Bumpkin',
      icon: '🎃',
      isHybrid: true,
      recipe: ['round_seed', 'spiny_seed'],
      distillSpirits: ['sala', 'gnome'],
      personality: { aggressive: 3, protective: 0, lucky: 1 },
      statDelta: { atkBonus: 4, defBonus: 0, lootBonusPct: 4 },
      desc: 'Hybrid (Round+Spiny): +3 Agg/+1 Luk, +4 ATK/+4% Loot · Distills 🔥Sala + ◆Gnome',
    },
    mangoelephant: {
      id: 'mangoelephant',
      name: 'Mangoelephant',
      icon: '🥭',
      isHybrid: true,
      recipe: ['oblong_seed', 'round_seed'],
      distillSpirits: ['dryad', 'sala'],
      personality: { aggressive: 3, protective: 2, lucky: 0 },
      statDelta: { atkBonus: 4, defBonus: 3, lootBonusPct: 0 },
      desc: 'Hybrid (Round+Oblong): +3 Agg/+2 Pro, +4 ATK/+3 DEF · Distills 🌿Dryad + 🔥Sala',
    },
    loquat_shoes: {
      id: 'loquat_shoes',
      name: 'Loquat-Shoes',
      icon: '👟',
      isHybrid: true,
      recipe: ['crooked_seed', 'spiny_seed'],
      distillSpirits: ['jinn', 'undine'],
      personality: { aggressive: 0, protective: 2, lucky: 2 },
      statDelta: { atkBonus: 0, defBonus: 3, lootBonusPct: 8 },
      desc: 'Hybrid (Crooked+Spiny): +2 Pro/+2 Luk, +3 DEF/+8% Loot · Distills 🍃Jinn + 💧Undine',
    },
    citrullus: {
      id: 'citrullus',
      name: 'Citrullus',
      icon: '🍈',
      isHybrid: true,
      recipe: ['crooked_seed', 'oblong_seed'],
      distillSpirits: ['gnome', 'dryad'],
      personality: { aggressive: 1, protective: 3, lucky: 0 },
      statDelta: { atkBonus: 2, defBonus: 4, lootBonusPct: 0 },
      desc: 'Hybrid (Crooked+Oblong): +1 Agg/+3 Pro, +2 ATK/+4 DEF · Distills ◆Gnome + 🌿Dryad',
    },
    starburst_fruit: {
      id: 'starburst_fruit',
      name: 'Starburst Fruit',
      icon: '🌟',
      isHybrid: true,
      recipe: ['oblong_seed', 'spiny_seed'],
      distillSpirits: ['aura', 'shade'],
      personality: { aggressive: 2, protective: 2, lucky: 2 },
      statDelta: { atkBonus: 3, defBonus: 3, lootBonusPct: 10 },
      desc: 'Hybrid (Spiny+Oblong): +2 All Traits, +3 ATK/DEF/+10% Loot · Distills 🪙Aura + ☾Shade',
    },
  };

  const CROSSBREED_RECIPES = {
    'crooked_seed+round_seed': 'heart_mint',
    'round_seed+spiny_seed': 'bumpkin',
    'oblong_seed+round_seed': 'mangoelephant',
    'crooked_seed+spiny_seed': 'loquat_shoes',
    'crooked_seed+oblong_seed': 'citrullus',
    'oblong_seed+spiny_seed': 'starburst_fruit',
  };

  const ALMANAC_MILESTONES = [
    { count: 4, bonusAtk: 1, bonusHp: 0, bonusLootPct: 0, label: '4 Varieties: +1 Hero ATK' },
    { count: 7, bonusAtk: 0, bonusHp: 10, bonusLootPct: 0, label: '7 Varieties: +10 Hero Max HP' },
    { count: 10, bonusAtk: 1, bonusHp: 10, bonusLootPct: 5, label: '10/10 Master Botanist: +1 ATK, +10 HP & +5% Loot' },
  ];

  function getCrossbreedPairKey(seedA, seedB) {
    if (!seedA || !seedB || seedA === seedB) return null;
    return [seedA, seedB].sort().join('+');
  }

  function getCrossbreedRecipe(seedA, seedB) {
    const key = getCrossbreedPairKey(seedA, seedB);
    if (!key) return null;
    const produceId = CROSSBREED_RECIPES[key];
    return produceId ? PRODUCE_CATALOG[produceId] || null : null;
  }

  function createDefaultAlmanac() {
    return {
      discovered: [],
      milestonesClaimed: 0,
      bonusAtk: 0,
      bonusHp: 0,
      bonusLootPct: 0,
    };
  }

  function createDefaultPersonality() {
    return { aggressive: 0, protective: 0, lucky: 0 };
  }

  function createDefaultTraitBonuses() {
    return { atkBonus: 0, defBonus: 0, lootBonusPct: 0 };
  }

  function createDefaultOrchard() {
    const bag = {};
    for (const id of Object.keys(PRODUCE_CATALOG)) bag[id] = 0;
    bag.dialaurel = 1;
    bag.spiny_carrot = 1;
    return {
      ripeness: 100,
      produce: 2,
      plots: [null, null, null],
      seeds: { round_seed: 2, crooked_seed: 1, spiny_seed: 1, oblong_seed: 1 },
      produceBag: bag,
      almanac: createDefaultAlmanac(),
    };
  }

  function ensureOrchardState(orchard) {
    const def = createDefaultOrchard();
    if (!orchard || typeof orchard !== 'object') return def;
    if (!Array.isArray(orchard.plots) || orchard.plots.length !== 3) {
      orchard.plots = [null, null, null];
    }
    if (!orchard.seeds || typeof orchard.seeds !== 'object') {
      orchard.seeds = { ...def.seeds };
    } else {
      for (const k of Object.keys(SEED_CATALOG)) {
        if (typeof orchard.seeds[k] !== 'number') orchard.seeds[k] = 0;
      }
    }
    if (!orchard.produceBag || typeof orchard.produceBag !== 'object') {
      orchard.produceBag = { ...def.produceBag };
    } else {
      for (const k of Object.keys(PRODUCE_CATALOG)) {
        if (typeof orchard.produceBag[k] !== 'number') orchard.produceBag[k] = 0;
      }
    }
    if (!orchard.almanac || typeof orchard.almanac !== 'object') {
      orchard.almanac = createDefaultAlmanac();
    } else {
      if (!Array.isArray(orchard.almanac.discovered)) orchard.almanac.discovered = [];
      orchard.almanac.discovered = orchard.almanac.discovered.filter((id) => Boolean(PRODUCE_CATALOG[id]));
      if (typeof orchard.almanac.milestonesClaimed !== 'number') orchard.almanac.milestonesClaimed = 0;
      if (typeof orchard.almanac.bonusAtk !== 'number') orchard.almanac.bonusAtk = 0;
      if (typeof orchard.almanac.bonusHp !== 'number') orchard.almanac.bonusHp = 0;
      if (typeof orchard.almanac.bonusLootPct !== 'number') orchard.almanac.bonusLootPct = 0;
    }
    return orchard;
  }

  function ensureCorralPersonality(corral) {
    if (!corral || typeof corral !== 'object') return null;
    if (!corral.personality || typeof corral.personality !== 'object') {
      corral.personality = createDefaultPersonality();
    } else {
      for (const k of ['aggressive', 'protective', 'lucky']) {
        if (typeof corral.personality[k] !== 'number') corral.personality[k] = 0;
      }
    }
    if (!corral.traitBonuses || typeof corral.traitBonuses !== 'object') {
      corral.traitBonuses = createDefaultTraitBonuses();
    } else {
      for (const k of ['atkBonus', 'defBonus', 'lootBonusPct']) {
        if (typeof corral.traitBonuses[k] !== 'number') corral.traitBonuses[k] = 0;
      }
    }
    return corral;
  }

  function plantSeed(orchard, plotIdx, seedId, secondSeedId) {
    const o = ensureOrchardState(orchard);
    if (plotIdx < 0 || plotIdx >= 3) return { ok: false, reason: 'Invalid orchard plot.' };
    if (o.plots[plotIdx] !== null) return { ok: false, reason: 'Plot already has a growing sprout.' };
    const seed = SEED_CATALOG[seedId];
    if (!seed) return { ok: false, reason: 'Unknown seed.' };
    if ((o.seeds[seedId] || 0) < 1) return { ok: false, reason: `Need 1 ${seed.name}.` };

    if (secondSeedId && secondSeedId !== seedId) {
      const seed2 = SEED_CATALOG[secondSeedId];
      if (!seed2) return { ok: false, reason: 'Unknown crossbreed seed.' };
      if ((o.seeds[secondSeedId] || 0) < 1) return { ok: false, reason: `Need 1 ${seed2.name}.` };
      const hybrid = getCrossbreedRecipe(seedId, secondSeedId);
      if (!hybrid) return { ok: false, reason: 'No crossbreed recipe for those seeds.' };
      o.seeds[seedId] -= 1;
      o.seeds[secondSeedId] -= 1;
      const plot = {
        seedId: seed.id,
        seedId2: seed2.id,
        isHybrid: true,
        produceId: hybrid.id,
        stage: 0,
        maxStage: 2,
      };
      o.plots[plotIdx] = plot;
      return { ok: true, plot, seed, seed2, isHybrid: true, expectedProduce: hybrid };
    }

    o.seeds[seedId] -= 1;
    const plot = {
      seedId: seed.id,
      seedId2: null,
      isHybrid: false,
      produceId: seed.produceId,
      stage: 0,
      maxStage: seed.maxStage,
    };
    o.plots[plotIdx] = plot;
    return { ok: true, plot, seed, seed2: null, isHybrid: false, expectedProduce: PRODUCE_CATALOG[seed.produceId] };
  }

  function advanceOrchardGrowth(orchard, stages) {
    const o = ensureOrchardState(orchard);
    const step = stages != null ? Math.max(1, stages) : 1;
    let advancedCount = 0;
    const ripeIndices = [];
    for (let i = 0; i < o.plots.length; i++) {
      const plot = o.plots[i];
      if (!plot) continue;
      if (plot.stage < plot.maxStage) {
        plot.stage = Math.min(plot.maxStage, plot.stage + step);
        advancedCount += 1;
      }
      if (plot.stage >= plot.maxStage) {
        ripeIndices.push(i);
      }
    }
    return { advancedCount, ripeIndices };
  }

  function harvestPlot(orchard, plotIdx) {
    const o = ensureOrchardState(orchard);
    if (plotIdx < 0 || plotIdx >= 3) return { ok: false, reason: 'Invalid orchard plot.' };
    const plot = o.plots[plotIdx];
    if (!plot) return { ok: false, reason: 'Plot is empty.' };
    if (plot.stage < plot.maxStage) {
      return { ok: false, reason: `Sprout is Stage ${plot.stage}/${plot.maxStage} — clear a dungeon to grow!` };
    }
    const produceDef = PRODUCE_CATALOG[plot.produceId] || PRODUCE_CATALOG.bellgrapes;
    o.plots[plotIdx] = null;
    o.produce = (o.produce || 0) + 2;
    o.produceBag[produceDef.id] = (o.produceBag[produceDef.id] || 0) + 2;

    let isFirstDiscovery = false;
    let discoveryGold = 0;
    let discoverySpiritCoins = 0;
    const unlockedMilestones = [];
    let deltaAtk = 0;
    let deltaHp = 0;
    let deltaLootPct = 0;

    if (!o.almanac.discovered.includes(produceDef.id)) {
      o.almanac.discovered.push(produceDef.id);
      isFirstDiscovery = true;
      discoveryGold = 20;
      discoverySpiritCoins = 1;
      while (
        o.almanac.milestonesClaimed < ALMANAC_MILESTONES.length &&
        o.almanac.discovered.length >= ALMANAC_MILESTONES[o.almanac.milestonesClaimed].count
      ) {
        const ms = ALMANAC_MILESTONES[o.almanac.milestonesClaimed];
        o.almanac.milestonesClaimed += 1;
        o.almanac.bonusAtk += ms.bonusAtk;
        o.almanac.bonusHp += ms.bonusHp;
        o.almanac.bonusLootPct += ms.bonusLootPct;
        deltaAtk += ms.bonusAtk;
        deltaHp += ms.bonusHp;
        deltaLootPct += ms.bonusLootPct;
        unlockedMilestones.push(ms);
      }
    }

    return {
      ok: true,
      produceDef,
      quantity: 2,
      isHybrid: Boolean(produceDef.isHybrid),
      isFirstDiscovery,
      discoveryGold,
      discoverySpiritCoins,
      milestoneHit: unlockedMilestones.length > 0,
      unlockedMilestones,
      deltaAtk,
      deltaHp,
      deltaLootPct,
    };
  }

  function distillProduceToEssences(orchard, spiritEssences, produceId) {
    const o = ensureOrchardState(orchard);
    const produceDef = PRODUCE_CATALOG[produceId];
    if (!produceDef) return { ok: false, reason: 'Unknown orchard produce.' };
    if (!produceDef.isHybrid || !Array.isArray(produceDef.distillSpirits) || produceDef.distillSpirits.length === 0) {
      return { ok: false, reason: `${produceDef.name} is a base fruit — only rare Hybrid Produce can be distilled into Spirit Essences!` };
    }
    if ((o.produceBag[produceId] || 0) < 1) {
      return { ok: false, reason: `Need 1 ${produceDef.name} to distill.` };
    }
    if (!spiritEssences || typeof spiritEssences !== 'object') {
      return { ok: false, reason: 'Spirit Essence pouch unavailable.' };
    }
    o.produceBag[produceId] -= 1;
    if ((o.produce || 0) > 0) o.produce -= 1;
    const granted = [];
    for (const sp of produceDef.distillSpirits) {
      spiritEssences[sp] = (spiritEssences[sp] || 0) + 1;
      granted.push(sp);
    }
    return { ok: true, produceDef, spiritsGranted: granted };
  }

  function getOrchardAlmanacProgress(orchard) {
    const o = ensureOrchardState(orchard);
    const allIds = Object.keys(PRODUCE_CATALOG);
    const hybridIds = allIds.filter((id) => PRODUCE_CATALOG[id].isHybrid);
    const discovered = o.almanac.discovered.slice();
    const nextMs = ALMANAC_MILESTONES[o.almanac.milestonesClaimed] || null;
    return {
      discovered,
      discoveredCount: discovered.length,
      totalProduce: allIds.length,
      hybridDiscoveredCount: discovered.filter((id) => PRODUCE_CATALOG[id] && PRODUCE_CATALOG[id].isHybrid).length,
      totalHybrids: hybridIds.length,
      milestonesClaimed: o.almanac.milestonesClaimed,
      totalMilestones: ALMANAC_MILESTONES.length,
      bonusAtk: o.almanac.bonusAtk,
      bonusHp: o.almanac.bonusHp,
      bonusLootPct: o.almanac.bonusLootPct,
      nextMilestone: nextMs,
    };
  }

  function getDominantPersonality(personality) {
    const p = personality || {};
    const agg = p.aggressive || 0;
    const pro = p.protective || 0;
    const luk = p.lucky || 0;
    const maxVal = Math.max(agg, pro, luk);
    if (maxVal <= 0) return 'balanced';
    if (agg >= pro && agg >= luk) return 'aggressive';
    if (pro >= agg && pro >= luk) return 'protective';
    return 'lucky';
  }

  function feedProduceToPet(orchard, corral, produceId) {
    const o = ensureOrchardState(orchard);
    const c = ensureCorralPersonality(corral);
    if (!c) return { ok: false, reason: 'No Monster Corral found.' };
    const produceDef = PRODUCE_CATALOG[produceId];
    if (!produceDef) return { ok: false, reason: 'Unknown orchard produce.' };
    if ((o.produceBag[produceId] || 0) < 1) {
      return { ok: false, reason: `Need 1 ${produceDef.name}.` };
    }
    o.produceBag[produceId] -= 1;
    if ((o.produce || 0) > 0) o.produce -= 1;
    c.personality.aggressive = (c.personality.aggressive || 0) + (produceDef.personality.aggressive || 0);
    c.personality.protective = (c.personality.protective || 0) + (produceDef.personality.protective || 0);
    c.personality.lucky = (c.personality.lucky || 0) + (produceDef.personality.lucky || 0);
    c.traitBonuses.atkBonus = (c.traitBonuses.atkBonus || 0) + (produceDef.statDelta.atkBonus || 0);
    c.traitBonuses.defBonus = (c.traitBonuses.defBonus || 0) + (produceDef.statDelta.defBonus || 0);
    c.traitBonuses.lootBonusPct = (c.traitBonuses.lootBonusPct || 0) + (produceDef.statDelta.lootBonusPct || 0);
    c.petBond = Math.min(5, (c.petBond || 1) + 1);
    const dominantTrait = getDominantPersonality(c.personality);
    return {
      ok: true,
      produceDef,
      dominantTrait,
      personality: { ...c.personality },
      traitBonuses: { ...c.traitBonuses },
    };
  }

  function summarizePetPersonalityBonuses(corral) {
    const p = (corral && corral.personality) || {};
    const b = (corral && corral.traitBonuses) || {};
    return {
      dominantTrait: getDominantPersonality(p),
      atkBonus: b.atkBonus || 0,
      defBonus: b.defBonus || 0,
      lootBonusPct: b.lootBonusPct || 0,
      followUpMult: Number((1.0 + Math.min(0.45, (p.aggressive || 0) * 0.04)).toFixed(2)),
      guardMitigationBonus: Number(Math.min(0.25, (p.protective || 0) * 0.025).toFixed(3)),
    };
  }

  const api = {
    SEED_CATALOG,
    PRODUCE_CATALOG,
    CROSSBREED_RECIPES,
    ALMANAC_MILESTONES,
    getCrossbreedPairKey,
    getCrossbreedRecipe,
    createDefaultAlmanac,
    createDefaultPersonality,
    createDefaultTraitBonuses,
    createDefaultOrchard,
    ensureOrchardState,
    ensureCorralPersonality,
    plantSeed,
    advanceOrchardGrowth,
    harvestPlot,
    distillProduceToEssences,
    getOrchardAlmanacProgress,
    getDominantPersonality,
    feedProduceToPet,
    summarizePetPersonalityBonuses,
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.LOM = root.LOM || {};
    root.LOM.HomeWorkshops = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
