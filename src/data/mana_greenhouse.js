/**
 * Trent's 3x3 Botanical Mana Greenhouse & Hybrid Crossbreeding Lab.
 * - Interactive 3x3 Soil Grid (9 plots) with 4 Base Mana Seeds & 8-Spirit Elemental Dew Watering
 * - 12 Discoverable Rare Hybrids: 6 Adjacent Orthogonal Cross-Pollinations + 6 Spirit-Infused Golden Fruits
 * - Zero-Wait Gameplay-Driven Growth: Advances on Battle Victories (+50%), Resting at Home (+50%), or 1-Click Spirit Dew Watering (+50%)
 * - Active Botanical Dew Blessing (4-Battle Combat Aura + Petal VFX + HUD tag) + Orchard Produce & Lucre harvest yields
 * - 3 Permanent Master Botanist Milestones (4 / 8 / 12 Hybrids) + Interactive 3x3 SVG Diorama + Save Schema v7 support
 */
(function (root) {
  'use strict';

  const GRID_SIZE = 3;
  const PLOT_COUNT = 9;
  const WATER_COST_GOLD = 25;
  const DEW_BATTLES = 4;

  const BASE_SEEDS = [
    { id: 'sunseed',         name: 'Sunseed',         icon: '🌻', color: '#fcc419', costGold: 20, element: 'light', desc: 'Radiant golden seed thriving on Lumina warmth.' },
    { id: 'dewdrop_bulb',    name: 'Dewdrop Bulb',    icon: '💧', color: '#4dabf7', costGold: 20, element: 'water', desc: 'Cool azure bulb brimming with Undine dew.' },
    { id: 'ember_root',      name: 'Ember Root',      icon: '🌶', color: '#ff6b6b', costGold: 25, element: 'fire',  desc: 'Spicy crimson tuber forged near volcanic ley-lines.' },
    { id: 'starlight_spore', name: 'Starlight Spore', icon: '🍄', color: '#b197fc', costGold: 30, element: 'dark',  desc: 'Luminous twilight cap whispering with astral spores.' },
  ];
  const SEED_BY_ID = Object.fromEntries(BASE_SEEDS.map((s) => [s.id, s]));

  const SPIRIT_DEWS = [
    { id: 'wisp',   name: 'Wisp Dew',   icon: '☀',  color: '#ffe066' },
    { id: 'shade',  name: 'Shade Dew',  icon: '🌑', color: '#b197fc' },
    { id: 'dryad',  name: 'Dryad Dew',  icon: '🌿', color: '#69db7c' },
    { id: 'aura',   name: 'Aura Dew',   icon: '✨', color: '#fcc419' },
    { id: 'sala',   name: 'Sala Dew',   icon: '🔥', color: '#ff6b6b' },
    { id: 'gnome',  name: 'Gnome Dew',  icon: '🪨', color: '#d4a373' },
    { id: 'jinn',   name: 'Jinn Dew',   icon: '🌪', color: '#72efdd' },
    { id: 'undine', name: 'Undine Dew', icon: '🌊', color: '#4dabf7' },
  ];
  const SPIRIT_BY_ID = Object.fromEntries(SPIRIT_DEWS.map((s) => [s.id, s]));

  // 12 Rare Hybrids (6 adjacent seed cross-pollinations + 6 Spirit-infused golden mutations)
  const HYBRIDS = [
    // === 6 ADJACENT CROSS-POLLINATIONS ===
    {
      id: 'hyb_prism_melon',
      kind: 'cross',
      pair: ['sunseed', 'dewdrop_bulb'],
      name: 'Prism Dewmelon',
      icon: '🍈',
      color: '#66d9e8',
      recipeHint: 'Cross Sunseed + adjacent Dewdrop Bulb',
      goldValue: 65,
      dewName: 'Prismatic Mist Dew',
      dewDesc: '+1.6 HP/s Regen & +10% ST Charge for 4 battles',
      dewBonuses: { hpRegen: 1.6, stMultBonus: 0.10 },
    },
    {
      id: 'hyb_solar_pepper',
      kind: 'cross',
      pair: ['sunseed', 'ember_root'],
      name: 'Solaris Firefruit',
      icon: '🍑',
      color: '#ff922b',
      recipeHint: 'Cross Sunseed + adjacent Ember Root',
      goldValue: 75,
      dewName: 'Solar Nectar Dew',
      dewDesc: '+8 ATK & +8% Boss DMG for 4 battles',
      dewBonuses: { atkBonus: 8, bossDmgPct: 8, burnChance: 0.25 },
    },
    {
      id: 'hyb_eclipse_berry',
      kind: 'cross',
      pair: ['sunseed', 'starlight_spore'],
      name: 'Eclipse Moonberry',
      icon: '🫐',
      color: '#ae3ec9',
      recipeHint: 'Cross Sunseed + adjacent Starlight Spore',
      goldValue: 85,
      dewName: 'Twilight Nectar Dew',
      dewDesc: '+6 ATK, +8% Crit & +8% ST Charge for 4 battles',
      dewBonuses: { atkBonus: 6, critBonus: 0.08, stMultBonus: 0.08 },
    },
    {
      id: 'hyb_steam_fig',
      kind: 'cross',
      pair: ['dewdrop_bulb', 'ember_root'],
      name: 'Thermal Steamfig',
      icon: '🍐',
      color: '#fd7e14',
      recipeHint: 'Cross Dewdrop Bulb + adjacent Ember Root',
      goldValue: 75,
      dewName: 'Thermal Vapor Dew',
      dewDesc: '+7 ATK, +12% ST Charge & +18% Orchard Heal for 4 battles',
      dewBonuses: { atkBonus: 7, stMultBonus: 0.12, orchardHealPct: 18 },
    },
    {
      id: 'hyb_mist_truffle',
      kind: 'cross',
      pair: ['dewdrop_bulb', 'starlight_spore'],
      name: 'Moonpetal Truffle',
      icon: '🪻',
      color: '#74c0fc',
      recipeHint: 'Cross Dewdrop Bulb + adjacent Starlight Spore',
      goldValue: 85,
      dewName: 'Moonpetal Mist Dew',
      dewDesc: '+2.4 HP/s Regen & +12% ST Charge for 4 battles',
      dewBonuses: { hpRegen: 2.4, stMultBonus: 0.12 },
    },
    {
      id: 'hyb_cinder_shroom',
      kind: 'cross',
      pair: ['ember_root', 'starlight_spore'],
      name: 'Abyssal Cinderbloom',
      icon: '🌺',
      color: '#e64980',
      recipeHint: 'Cross Ember Root + adjacent Starlight Spore',
      goldValue: 95,
      dewName: 'Cinderbloom Fury Dew',
      dewDesc: '+10 ATK & +10% Crit Chance for 4 battles',
      dewBonuses: { atkBonus: 10, critBonus: 0.10 },
    },

    // === 6 SPIRIT-INFUSED GOLDEN FRUITS ===
    {
      id: 'hyb_wisp_ambrosia',
      kind: 'spirit',
      seedId: 'sunseed',
      spiritIds: ['wisp', 'aura'],
      name: 'Golden Lumina Apple',
      icon: '🍏',
      color: '#ffe066',
      recipeHint: 'Water Sunseed with Wisp or Aura Dew',
      goldValue: 90,
      dewName: 'Lumina Ambrosia Dew',
      dewDesc: '+30 Max HP, +8 ATK & +15 HP healed per Room Clear for 4 battles',
      dewBonuses: { hpBonus: 30, atkBonus: 8, roomHeal: 15 },
    },
    {
      id: 'hyb_dryad_clover',
      kind: 'spirit',
      seedId: 'sunseed',
      spiritIds: ['dryad', 'gnome'],
      name: 'Four-Leaf Mana Clover',
      icon: '🍀',
      color: '#40c057',
      recipeHint: 'Water Sunseed with Dryad or Gnome Dew',
      goldValue: 95,
      dewName: 'Golden Clover Dew',
      dewDesc: '+35% Loot/Lucre & +10% Crit Chance for 4 battles',
      dewBonuses: { lootBonusPct: 35, critBonus: 0.10 },
    },
    {
      id: 'hyb_undine_lotus',
      kind: 'spirit',
      seedId: 'dewdrop_bulb',
      spiritIds: ['undine', 'jinn'],
      name: 'Celestial Frost Lotus',
      icon: '🪷',
      color: '#228be6',
      recipeHint: 'Water Dewdrop Bulb with Undine or Jinn Dew',
      goldValue: 95,
      dewName: 'Frost Lotus Dew',
      dewDesc: '+14% ST Charge, +2.0 HP/s Regen & +22% Orchard Heal for 4 battles',
      dewBonuses: { stMultBonus: 0.14, hpRegen: 2.0, orchardHealPct: 22 },
    },
    {
      id: 'hyb_sala_dragonfruit',
      kind: 'spirit',
      seedId: 'ember_root',
      spiritIds: ['sala', 'jinn'],
      name: 'Wyrmfire Dragonfruit',
      icon: '🐉',
      color: '#ff5252',
      recipeHint: 'Water Ember Root with Sala or Jinn Dew',
      goldValue: 110,
      dewName: 'Wyrmfire Essence Dew',
      dewDesc: '+11 ATK & +12% Boss DMG for 4 battles',
      dewBonuses: { atkBonus: 11, bossDmgPct: 12, burnChance: 0.30 },
    },
    {
      id: 'hyb_shade_nightshade',
      kind: 'spirit',
      seedId: 'starlight_spore',
      spiritIds: ['shade', 'gnome'],
      name: 'Astral Nightshade Peach',
      icon: '🍇',
      color: '#9775fa',
      recipeHint: 'Water Starlight Spore with Shade or Gnome Dew',
      goldValue: 110,
      dewName: 'Astral Dusk Dew',
      dewDesc: '+9 ATK, +10% Crit & +10% Boss DMG for 4 battles',
      dewBonuses: { atkBonus: 9, critBonus: 0.10, bossDmgPct: 10 },
    },
    {
      id: 'hyb_worldtree_seed',
      kind: 'spirit',
      seedId: 'starlight_spore',
      spiritIds: ['wisp', 'dryad', 'aura'],
      name: 'World-Tree Golden Seed',
      icon: '🌳',
      color: '#f59f00',
      recipeHint: 'Water Starlight Spore with Wisp, Dryad, or Aura Dew',
      goldValue: 140,
      dewName: 'World-Tree Ambrosia',
      dewDesc: '+12 ATK, +40 Max HP, +12% Boss DMG & +20 HP per Room Clear for 4 battles!',
      dewBonuses: { atkBonus: 12, hpBonus: 40, bossDmgPct: 12, roomHeal: 20 },
    },
  ];

  const HYBRID_BY_ID = Object.fromEntries(HYBRIDS.map((h) => [h.id, h]));

  // 3 Permanent Master Botanist Milestones (gated on discoveredCount > 0 so fresh Lv.1 stays clean!)
  const BOTANIST_MILESTONES = [
    {
      id: 'botanist_sprout',
      icon: '🌱',
      title: 'Trent’s Greenhouse Apprentice',
      desc: 'Discover 4 Rare Hybrid Fruits -> Permanent +25 Max HP & +12% Orchard Heal.',
      check: (discoveredCount) => discoveredCount >= 4,
      bonuses: { hpBonus: 25, orchardHealPct: 12 },
    },
    {
      id: 'botanist_alchemist',
      icon: '🌺',
      title: 'Master Cross-Pollinator',
      desc: 'Discover 8 Rare Hybrid Fruits -> Permanent +6 ATK, +40 Max HP & +1.0 HP/s Regen.',
      check: (discoveredCount) => discoveredCount >= 8,
      bonuses: { atkBonus: 6, hpBonus: 40, hpRegen: 1.0 },
    },
    {
      id: 'botanist_trent',
      icon: '🌳',
      title: 'Heir of the Mana Tree',
      desc: 'Discover all 12 Rare Hybrid Fruits -> Permanent +12 ATK, +65 Max HP, +1.5 HP/s Regen & +10% Boss DMG!',
      check: (discoveredCount) => discoveredCount >= 12,
      bonuses: { atkBonus: 12, hpBonus: 65, hpRegen: 1.5, bossDmgPct: 10 },
    },
  ];

  function createEmptyPlot() {
    return { seedId: null, growth: 0, spiritDew: null };
  }

  function createDefaultManaGreenhouseState() {
    return {
      plots: Array.from({ length: PLOT_COUNT }, createEmptyPlot),
      discovered: {}, // { [hybridId]: countHarvested }
      activeDew: null, // { hybridId, battlesLeft }
      totalHarvests: 0,
    };
  }

  function ensureManaGreenhouseState(state) {
    if (!state || typeof state !== 'object') return createDefaultManaGreenhouseState();
    if (!state.manaGreenhouse || typeof state.manaGreenhouse !== 'object') {
      state.manaGreenhouse = createDefaultManaGreenhouseState();
    }
    const mg = state.manaGreenhouse;
    if (!Array.isArray(mg.plots) || mg.plots.length !== PLOT_COUNT) {
      mg.plots = Array.from({ length: PLOT_COUNT }, (_, i) => (mg.plots && mg.plots[i]) || createEmptyPlot());
    }
    mg.plots = mg.plots.map((pl) => {
      if (!pl || typeof pl !== 'object' || !pl.seedId || !SEED_BY_ID[pl.seedId]) return createEmptyPlot();
      return {
        seedId: pl.seedId,
        growth: Math.max(0, Math.min(100, Math.round(Number(pl.growth) || 0))),
        spiritDew: pl.spiritDew && SPIRIT_BY_ID[pl.spiritDew] ? pl.spiritDew : null,
      };
    });
    if (!mg.discovered || typeof mg.discovered !== 'object') mg.discovered = {};
    for (const k of Object.keys(mg.discovered)) {
      if (!HYBRID_BY_ID[k]) delete mg.discovered[k];
      else mg.discovered[k] = Math.max(1, Math.floor(Number(mg.discovered[k]) || 1));
    }
    if (mg.activeDew) {
      if (!HYBRID_BY_ID[mg.activeDew.hybridId] || !(mg.activeDew.battlesLeft > 0)) {
        mg.activeDew = null;
      } else {
        mg.activeDew.battlesLeft = Math.max(1, Math.min(DEW_BATTLES, Math.floor(Number(mg.activeDew.battlesLeft))));
      }
    }
    if (typeof mg.totalHarvests !== 'number' || !Number.isFinite(mg.totalHarvests) || mg.totalHarvests < 0) {
      mg.totalHarvests = 0;
    }
    return mg;
  }

  function _getOrthogonalNeighbors(idx) {
    const r = Math.floor(idx / GRID_SIZE);
    const c = idx % GRID_SIZE;
    const out = [];
    if (r > 0) out.push((r - 1) * GRID_SIZE + c);
    if (r < GRID_SIZE - 1) out.push((r + 1) * GRID_SIZE + c);
    if (c > 0) out.push(r * GRID_SIZE + (c - 1));
    if (c < GRID_SIZE - 1) out.push(r * GRID_SIZE + (c + 1));
    return out;
  }

  /** Predict which Hybrid (or base yield) a plot will produce when harvested! */
  function predictPlotOutcome(mg, idx) {
    const pl = mg.plots[idx];
    if (!pl || !pl.seedId) return null;

    // 1. Check Spirit-Infused Golden Fruit first if watered with a matching Spirit Dew!
    if (pl.spiritDew) {
      const spHyb = HYBRIDS.find(
        (h) => h.kind === 'spirit' && h.seedId === pl.seedId && Array.isArray(h.spiritIds) && h.spiritIds.includes(pl.spiritDew)
      );
      if (spHyb) return { type: 'hybrid', hybrid: spHyb };
    }

    // 2. Check Orthogonal Neighbor Cross-Pollination!
    const neighbors = _getOrthogonalNeighbors(idx);
    for (const ni of neighbors) {
      const nb = mg.plots[ni];
      if (!nb || !nb.seedId || nb.seedId === pl.seedId) continue;
      const crossHyb = HYBRIDS.find(
        (h) => h.kind === 'cross' && ((h.pair[0] === pl.seedId && h.pair[1] === nb.seedId) || (h.pair[0] === nb.seedId && h.pair[1] === pl.seedId))
      );
      if (crossHyb) return { type: 'hybrid', hybrid: crossHyb };
    }

    return { type: 'base', seed: SEED_BY_ID[pl.seedId] };
  }

  function plantPlot(state, idx, seedId) {
    const mg = ensureManaGreenhouseState(state);
    const i = Number(idx);
    if (!Number.isInteger(i) || i < 0 || i >= PLOT_COUNT) return { ok: false, reason: 'Invalid soil plot.' };
    const seed = SEED_BY_ID[seedId];
    if (!seed) return { ok: false, reason: 'Unknown Mana Seed.' };
    if (mg.plots[i].seedId) return { ok: false, reason: 'Plot already has a growing crop!' };
    if ((state.gold || 0) < seed.costGold) return { ok: false, reason: `Need ${seed.costGold}g for ${seed.name}.` };
    state.gold -= seed.costGold;
    mg.plots[i] = { seedId: seed.id, growth: 25, spiritDew: null };
    return { ok: true, idx: i, seed };
  }

  function waterPlot(state, idx, spiritId = null) {
    const mg = ensureManaGreenhouseState(state);
    const i = Number(idx);
    if (!Number.isInteger(i) || i < 0 || i >= PLOT_COUNT) return { ok: false, reason: 'Invalid soil plot.' };
    const pl = mg.plots[i];
    if (!pl.seedId) return { ok: false, reason: 'Plant a seed in this plot first!' };
    if (pl.growth >= 100 && (!spiritId || pl.spiritDew === spiritId)) {
      return { ok: false, reason: 'This plot is already 100% ripe for harvest!' };
    }
    if ((state.gold || 0) < WATER_COST_GOLD) {
      return { ok: false, reason: `Need ${WATER_COST_GOLD}g for Spirit Dew Watering.` };
    }
    state.gold -= WATER_COST_GOLD;
    pl.growth = Math.min(100, pl.growth + 50);
    if (spiritId && SPIRIT_BY_ID[spiritId]) {
      pl.spiritDew = spiritId;
    }
    return { ok: true, idx: i, growth: pl.growth, spiritDew: pl.spiritDew };
  }

  function waterAllPlots(state, spiritId = null) {
    const mg = ensureManaGreenhouseState(state);
    const targets = mg.plots
      .map((pl, i) => ({ pl, i }))
      .filter(({ pl }) => pl.seedId && (pl.growth < 100 || (spiritId && pl.spiritDew !== spiritId)));
    if (targets.length === 0) return { ok: false, reason: 'No planted plots need watering!' };
    const totalCost = Math.min(120, targets.length * 18);
    if ((state.gold || 0) < totalCost) return { ok: false, reason: `Need ${totalCost}g to water all ${targets.length} plots.` };
    state.gold -= totalCost;
    for (const { pl } of targets) {
      pl.growth = Math.min(100, pl.growth + 50);
      if (spiritId && SPIRIT_BY_ID[spiritId]) pl.spiritDew = spiritId;
    }
    return { ok: true, count: targets.length, cost: totalCost };
  }

  function advanceGreenhouseGrowth(state, deltaPct = 50) {
    const mg = ensureManaGreenhouseState(state);
    let advanced = 0;
    for (const pl of mg.plots) {
      if (pl.seedId && pl.growth < 100) {
        pl.growth = Math.min(100, pl.growth + Math.max(10, Number(deltaPct) || 50));
        advanced++;
      }
    }
    return advanced;
  }

  function harvestPlot(state, idx) {
    const mg = ensureManaGreenhouseState(state);
    const i = Number(idx);
    if (!Number.isInteger(i) || i < 0 || i >= PLOT_COUNT) return { ok: false, reason: 'Invalid soil plot.' };
    const pl = mg.plots[i];
    if (!pl.seedId || pl.growth < 100) return { ok: false, reason: 'Crop is not ripe (100%) yet!' };

    const outcome = predictPlotOutcome(mg, i);
    mg.plots[i] = createEmptyPlot();
    mg.totalHarvests = (mg.totalHarvests || 0) + 1;

    if (!state.orchard) state.orchard = { ripeness: 0, produce: 0, totalHarvested: 0 };
    state.orchard.produce = (state.orchard.produce || 0) + 1;

    if (outcome && outcome.type === 'hybrid' && outcome.hybrid) {
      const h = outcome.hybrid;
      const isNew = !mg.discovered[h.id];
      mg.discovered[h.id] = (mg.discovered[h.id] || 0) + 1;
      state.gold = (state.gold || 0) + h.goldValue;
      if (isNew && Array.isArray(state.diary)) {
        state.diary.push(`🌺 Discovered Rare Greenhouse Hybrid: ${h.icon} ${h.name}!`);
      }
      return { ok: true, isHybrid: true, isNew, hybrid: h, goldEarned: h.goldValue, produceEarned: 1 };
    }

    const goldEarned = 35;
    state.gold = (state.gold || 0) + goldEarned;
    return { ok: true, isHybrid: false, isNew: false, seed: outcome && outcome.seed, goldEarned, produceEarned: 1 };
  }

  function harvestAllRipe(state) {
    const mg = ensureManaGreenhouseState(state);
    // Snapshot outcomes BEFORE clearing plots so simultaneous adjacent ripe plots cross-pollinate each other!
    const ripeIndices = mg.plots.map((pl, i) => (pl.seedId && pl.growth >= 100 ? i : -1)).filter((i) => i >= 0);
    if (ripeIndices.length === 0) return { ok: false, reason: 'No plots are 100% ripe yet!' };
    const snapOutcomes = {};
    for (const idx of ripeIndices) snapOutcomes[idx] = predictPlotOutcome(mg, idx);

    let totalGold = 0;
    const hybrids = [];
    const newDiscoveries = [];
    if (!state.orchard) state.orchard = { ripeness: 0, produce: 0, totalHarvested: 0 };

    for (const idx of ripeIndices) {
      const outcome = snapOutcomes[idx];
      mg.plots[idx] = createEmptyPlot();
      mg.totalHarvests = (mg.totalHarvests || 0) + 1;
      state.orchard.produce = (state.orchard.produce || 0) + 1;
      if (outcome && outcome.type === 'hybrid' && outcome.hybrid) {
        const h = outcome.hybrid;
        const isNew = !mg.discovered[h.id];
        mg.discovered[h.id] = (mg.discovered[h.id] || 0) + 1;
        totalGold += h.goldValue;
        hybrids.push(h);
        if (isNew) {
          newDiscoveries.push(h);
          if (Array.isArray(state.diary)) {
            state.diary.push(`🌺 Discovered Rare Greenhouse Hybrid: ${h.icon} ${h.name}!`);
          }
        }
      } else {
        totalGold += 35;
      }
    }
    state.gold = (state.gold || 0) + totalGold;
    return { ok: true, count: ripeIndices.length, totalGold, hybrids, newDiscoveries };
  }

  function distillBotanicalDew(state, hybridId) {
    const mg = ensureManaGreenhouseState(state);
    const h = HYBRID_BY_ID[hybridId];
    if (!h) return { ok: false, reason: 'Unknown Hybrid Fruit.' };
    if (!((mg.discovered[hybridId] || 0) >= 1)) {
      return { ok: false, reason: `Discover ${h.name} in your 3×3 Greenhouse first!` };
    }
    const cost = 40;
    if ((state.gold || 0) < cost) return { ok: false, reason: `Need ${cost}g to distill ${h.dewName}.` };
    state.gold -= cost;
    mg.activeDew = { hybridId: h.id, battlesLeft: DEW_BATTLES };
    return { ok: true, hybrid: h, battlesLeft: DEW_BATTLES };
  }

  function consumeDewBattle(state) {
    const mg = ensureManaGreenhouseState(state);
    if (!mg.activeDew) return null;
    mg.activeDew.battlesLeft = Math.max(0, (mg.activeDew.battlesLeft || 0) - 1);
    if (mg.activeDew.battlesLeft <= 0) {
      mg.activeDew = null;
    }
    return mg.activeDew;
  }

  function getGreenhouseBonuses(state) {
    const mg = ensureManaGreenhouseState(state);
    const discoveredCount = Object.keys(mg.discovered).filter((id) => Boolean(HYBRID_BY_ID[id])).length;
    const activeHybrid = mg.activeDew && HYBRID_BY_ID[mg.activeDew.hybridId] ? HYBRID_BY_ID[mg.activeDew.hybridId] : null;
    const out = {
      discoveredCount,
      totalHybrids: HYBRIDS.length,
      activeDew: activeHybrid ? { ...activeHybrid, battlesLeft: mg.activeDew.battlesLeft } : null,
      atkBonus: 0,
      hpBonus: 0,
      critBonus: 0,
      stMultBonus: 0,
      hpRegen: 0,
      lootBonusPct: 0,
      orchardHealPct: 0,
      bossDmgPct: 0,
      roomHeal: 0,
      burnChance: 0,
    };

    const addBag = (b) => {
      if (!b) return;
      if (b.atkBonus) out.atkBonus += b.atkBonus;
      if (b.hpBonus) out.hpBonus += b.hpBonus;
      if (b.critBonus) out.critBonus += b.critBonus;
      if (b.stMultBonus) out.stMultBonus += b.stMultBonus;
      if (b.hpRegen) out.hpRegen += b.hpRegen;
      if (b.lootBonusPct) out.lootBonusPct += b.lootBonusPct;
      if (b.orchardHealPct) out.orchardHealPct += b.orchardHealPct;
      if (b.bossDmgPct) out.bossDmgPct += b.bossDmgPct;
      if (b.roomHeal) out.roomHeal += b.roomHeal;
      if (b.burnChance) out.burnChance = Math.max(out.burnChance, b.burnChance);
    };

    if (activeHybrid) addBag(activeHybrid.dewBonuses);
    if (discoveredCount > 0) {
      for (const ms of BOTANIST_MILESTONES) {
        if (ms.check(discoveredCount)) addBag(ms.bonuses);
      }
    }

    out.critBonus = Number(out.critBonus.toFixed(3));
    out.stMultBonus = Number(out.stMultBonus.toFixed(3));
    out.hpRegen = Number(out.hpRegen.toFixed(2));
    return out;
  }

  function summarizeManaGreenhouse(state) {
    const mg = ensureManaGreenhouseState(state);
    const bonuses = getGreenhouseBonuses(state);
    const plots = mg.plots.map((pl, idx) => {
      const seed = pl.seedId ? SEED_BY_ID[pl.seedId] : null;
      const spirit = pl.spiritDew ? SPIRIT_BY_ID[pl.spiritDew] : null;
      const predicted = pl.seedId ? predictPlotOutcome(mg, idx) : null;
      return {
        idx,
        seedId: pl.seedId,
        seed,
        growth: pl.growth,
        ripe: Boolean(pl.seedId && pl.growth >= 100),
        spiritDew: pl.spiritDew,
        spirit,
        predicted,
      };
    });
    const ripeCount = plots.filter((p) => p.ripe).length;
    const hybrids = HYBRIDS.map((h) => ({
      ...h,
      discovered: Boolean(mg.discovered[h.id]),
      harvestCount: mg.discovered[h.id] || 0,
      isActiveDew: Boolean(mg.activeDew && mg.activeDew.hybridId === h.id),
    }));
    return {
      bonuses,
      plots,
      hybrids,
      ripeCount,
      totalHarvests: mg.totalHarvests || 0,
      badgeCount: ripeCount,
      milestones: BOTANIST_MILESTONES.map((ms) => ({
        ...ms,
        unlocked: ms.check(bonuses.discoveredCount),
      })),
    };
  }

  function buildGreenhouseSvg(state, selectedPlotIdx = 0) {
    const sum = summarizeManaGreenhouse(state);
    const cells = sum.plots.map((p) => {
      const r = Math.floor(p.idx / GRID_SIZE);
      const c = p.idx % GRID_SIZE;
      const x = 28 + c * 104;
      const y = 18 + r * 68;
      const isSel = p.idx === selectedPlotIdx;
      const isHyb = p.predicted && p.predicted.type === 'hybrid';
      const fill = p.ripe ? '#fff3cf' : p.seed ? '#f3e7c8' : '#e6d7b8';
      const stroke = isSel ? '#c8553d' : p.ripe ? '#2b8a3e' : isHyb ? p.predicted.hybrid.color : '#a68a64';
      const icon = p.ripe && isHyb ? p.predicted.hybrid.icon : p.seed ? p.seed.icon : '🟫';
      const sub = p.ripe
        ? (isHyb ? `★ ${p.predicted.hybrid.name.slice(0, 11)}` : '★ RIPE!')
        : p.seed
          ? `${p.growth}%${p.spirit ? ` ${p.spirit.icon}` : ''}`
          : 'Empty Soil';
      return `
        <g data-gh-plot="${p.idx}" style="cursor:pointer;">
          <rect x="${x}" y="${y}" width="94" height="58" rx="9" fill="${fill}" stroke="${stroke}" stroke-width="${isSel ? 3 : p.ripe ? 2.4 : 1.5}" />
          <text x="${x + 47}" y="${y + 27}" font-size="18" text-anchor="middle">${icon}</text>
          <rect x="${x + 8}" y="${y + 34}" width="78" height="5" rx="2.5" fill="rgba(42,31,24,0.16)" />
          ${p.seed ? `<rect x="${x + 8}" y="${y + 34}" width="${Math.round(78 * (p.growth / 100))}" height="5" rx="2.5" fill="${p.ripe ? '#2b8a3e' : '#51cf66'}" />` : ''}
          <text x="${x + 47}" y="${y + 51}" font-size="7.6" font-weight="${p.ripe ? 'bold' : 'normal'}" fill="#2d2018" text-anchor="middle">${sub}</text>
        </g>
      `;
    }).join('');

    return `
      <svg viewBox="0 0 360 226" width="100%" style="max-width:360px;display:block;margin:0 auto;background:linear-gradient(180deg,rgba(235,248,232,0.96),rgba(233,221,192,0.96));border:2px solid #74b87e;border-radius:12px;">
        <rect x="14" y="10" width="332" height="206" rx="10" fill="rgba(116,184,126,0.12)" stroke="#8ce99a" stroke-width="1.4" stroke-dasharray="5 3" />
        ${cells}
      </svg>
    `;
  }

  const api = {
    GRID_SIZE,
    PLOT_COUNT,
    WATER_COST_GOLD,
    DEW_BATTLES,
    BASE_SEEDS,
    SEED_BY_ID,
    SPIRIT_DEWS,
    SPIRIT_BY_ID,
    HYBRIDS,
    HYBRID_BY_ID,
    BOTANIST_MILESTONES,
    createDefaultManaGreenhouseState,
    ensureManaGreenhouseState,
    predictPlotOutcome,
    plantPlot,
    waterPlot,
    waterAllPlots,
    advanceGreenhouseGrowth,
    harvestPlot,
    harvestAllRipe,
    distillBotanicalDew,
    consumeDewBattle,
    getGreenhouseBonuses,
    summarizeManaGreenhouse,
    buildGreenhouseSvg,
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.LOM = root.LOM || {};
    root.LOM.ManaGreenhouse = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
