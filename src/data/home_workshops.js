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
  };

  function createDefaultPersonality() {
    return { aggressive: 0, protective: 0, lucky: 0 };
  }

  function createDefaultTraitBonuses() {
    return { atkBonus: 0, defBonus: 0, lootBonusPct: 0 };
  }

  function createDefaultOrchard() {
    return {
      ripeness: 100,
      produce: 2,
      plots: [null, null, null],
      seeds: { round_seed: 2, crooked_seed: 1, spiny_seed: 1, oblong_seed: 0 },
      produceBag: { dialaurel: 1, spiny_carrot: 1, gold_clover: 0, bellgrapes: 0 },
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
      for (const k of Object.keys(def.seeds)) {
        if (typeof orchard.seeds[k] !== 'number') orchard.seeds[k] = 0;
      }
    }
    if (!orchard.produceBag || typeof orchard.produceBag !== 'object') {
      orchard.produceBag = { ...def.produceBag };
    } else {
      for (const k of Object.keys(def.produceBag)) {
        if (typeof orchard.produceBag[k] !== 'number') orchard.produceBag[k] = 0;
      }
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

  function plantSeed(orchard, plotIdx, seedId) {
    const o = ensureOrchardState(orchard);
    if (plotIdx < 0 || plotIdx >= 3) return { ok: false, reason: 'Invalid orchard plot.' };
    if (o.plots[plotIdx] !== null) return { ok: false, reason: 'Plot already has a growing sprout.' };
    const seed = SEED_CATALOG[seedId];
    if (!seed) return { ok: false, reason: 'Unknown seed.' };
    if ((o.seeds[seedId] || 0) < 1) return { ok: false, reason: `Need 1 ${seed.name}.` };
    o.seeds[seedId] -= 1;
    const plot = {
      seedId: seed.id,
      produceId: seed.produceId,
      stage: 0,
      maxStage: seed.maxStage,
    };
    o.plots[plotIdx] = plot;
    return { ok: true, plot, seed };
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
    return { ok: true, produceDef, quantity: 2 };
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
    createDefaultPersonality,
    createDefaultTraitBonuses,
    createDefaultOrchard,
    ensureOrchardState,
    ensureCorralPersonality,
    plantSeed,
    advanceOrchardGrowth,
    harvestPlot,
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
