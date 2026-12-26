(function (root) {
  'use strict';

  /**
   * Fa'Diel Seasonal Festivals & Mana Calendar Almanac
   * - 4 Rotating Storybook Seasons (1 Mana Week = 7 Mana Days per Season + optional 35g Lantern Shift):
   *     1. 🌸 Blossom Moon Fair      (Spring · Earth/Light)
   *     2. ☀ Sunfire Forge Jubilee   (Summer · Fire/Wind)
   *     3. 🍂 Harvest Orchard Carnival (Autumn · Earth/Water)
   *     4. ❄ Starlight Mana Eve      (Winter · Water/Dark)
   * - Free 1-Click Seasonal Festival Blessing (3-battle combat buff + stacked `🏮 FESTIVAL` HUD pill)
   * - 3 Rotating Festival Booth Stalls per Season (12 cross-system discounted offers)
   * - 4-Season Stamp Card & 3 Permanent Master of Seasons Milestones (2 Seasons / 4 Seasons / 8 Festivals)
   */

  const LANTERN_SHIFT_COST = 35;

  const SEASONS = [
    {
      id: 'blossom_moon',
      order: 0,
      name: 'Blossom Moon Fair',
      seasonLabel: 'Spring',
      icon: '🌸',
      color: '#ff87b2',
      bgTint: 'linear-gradient(135deg, rgba(255,135,178,0.22), rgba(255,212,59,0.18))',
      blessingName: 'Petal Breeze Blessing',
      blessingBattles: 3,
      blessingDesc: '+15% ST Charge & +0.4 HP/s Regen for 3 battles!',
      blessing: { stMultBonus: 0.15, hpRegen: 0.4 },
      flavor: 'Pink sakura petals drift over Hillside Village while faeries hang paper moons from the Treehouse eaves.',
      stalls: [
        { id: 'blossom_seeds', name: 'Springtime Seed Pouch', icon: '🌱', costGold: 25, rewardKind: 'seed', seedId: 'round_seed', qty: 2, desc: '2× Round Seeds for Trent\'s Orchard.' },
        { id: 'blossom_essences', name: 'Wisp & Dryad Lanterns', icon: '✨', costGold: 35, rewardKind: 'essences', elements: ['light', 'earth'], qty: 1, desc: '+1 Light & +1 Earth Essence.' },
        { id: 'blossom_shard', name: 'Dewdrop Jumi Shard', icon: '💎', costGold: 55, rewardKind: 'jumi_shard', qty: 1, desc: '+1 Raw Jumi Shard for the Gem-Core Bench.' },
      ],
    },
    {
      id: 'sunfire_forge',
      order: 1,
      name: 'Sunfire Forge Jubilee',
      seasonLabel: 'Summer',
      icon: '☀',
      color: '#ff922b',
      bgTint: 'linear-gradient(135deg, rgba(255,146,43,0.24), rgba(255,212,59,0.20))',
      blessingName: 'Solar Anvil Blessing',
      blessingBattles: 3,
      blessingDesc: '+4 Hero ATK & +8% Boss DMG for 3 battles!',
      blessing: { atkBonus: 4, bossDmgPct: 8 },
      flavor: 'Watts\'s hammers ring till twilight as smiths showcase glowing Salamando blades across Polpota & Domina.',
      stalls: [
        { id: 'sunfire_essences', name: 'Salamando Spark Jars', icon: '🔥', costGold: 35, rewardKind: 'essences', elements: ['fire', 'wind'], qty: 1, desc: '+1 Fire & +1 Wind Essence.' },
        { id: 'sunfire_spice', name: 'Ember-Roasted Spices', icon: '🍲', costGold: 30, rewardKind: 'spices', qty: 2, desc: '+2 Hearth Kitchen Pantry Spices.' },
        { id: 'sunfire_quartz', name: 'Sun-Cut Star Quartz', icon: '💎', costGold: 70, rewardKind: 'material', materialId: 'star_quartz', qty: 1, desc: '+1 Star Quartz for elite weapon tempering.' },
      ],
    },
    {
      id: 'harvest_orchard',
      order: 2,
      name: 'Harvest Orchard Carnival',
      seasonLabel: 'Autumn',
      icon: '🍂',
      color: '#e8590c',
      bgTint: 'linear-gradient(135deg, rgba(232,89,12,0.22), rgba(105,219,124,0.18))',
      blessingName: 'Golden Harvest Blessing',
      blessingBattles: 3,
      blessingDesc: '+20% Loot & +25% Orchard Fruit Heal for 3 battles!',
      blessing: { lootBonusPct: 20, orchardHealPct: 25 },
      flavor: 'Trent\'s boughs sag with amber Bumpkins and Bellgrapes while villagers trade pies by lantern-light.',
      stalls: [
        { id: 'harvest_seeds', name: 'Autumn Hybrid Seed Crate', icon: '🌰', costGold: 28, rewardKind: 'seed', seedId: 'crooked_seed', qty: 2, desc: '2× Crooked Seeds for crossbreeding.' },
        { id: 'harvest_spice', name: 'Cinnamon Cider Pantry Box', icon: '🍯', costGold: 30, rewardKind: 'spices', qty: 2, desc: '+2 Hearth Kitchen Pantry Spices.' },
        { id: 'harvest_egg', name: 'Harvest Corral Egg', icon: '🥚', costGold: 65, rewardKind: 'egg', qty: 1, desc: '+1 Mystery Monster Egg for the Corral.' },
      ],
    },
    {
      id: 'starlight_mana',
      order: 3,
      name: 'Starlight Mana Eve',
      seasonLabel: 'Winter',
      icon: '❄',
      color: '#74c0fc',
      bgTint: 'linear-gradient(135deg, rgba(116,192,252,0.24), rgba(177,151,252,0.22))',
      blessingName: 'Astral Carol Blessing',
      blessingBattles: 3,
      blessingDesc: '+6% Crit Chance & +10 Instrument Power for 3 battles!',
      blessing: { critBonus: 0.06, instBonus: 10 },
      flavor: 'Crystal snowfall shimmers across the Mana Tree canopy as chamber harps welcome the turning of the year.',
      stalls: [
        { id: 'starlight_essences', name: 'Undine & Shade Prisms', icon: '💧', costGold: 35, rewardKind: 'essences', elements: ['water', 'dark'], qty: 1, desc: '+1 Water & +1 Dark Essence.' },
        { id: 'starlight_petals', name: 'Frost-Dew Astral Petals', icon: '🌸', costGold: 60, rewardKind: 'astral_petals', qty: 2, desc: '+2 Astral Petals for Mana Labyrinth Mastery.' },
        { id: 'starlight_coin', name: 'Sovereign Spirit Coin', icon: '✨', costGold: 85, rewardKind: 'spirit_coin', qty: 1, desc: '+1 Spirit Coin for Instrument Tuning & Bounties.' },
      ],
    },
  ];

  const SEASON_BY_ID = Object.fromEntries(SEASONS.map((s) => [s.id, s]));

  const SEASON_MILESTONES = [
    {
      id: 'sf_ms_2',
      kind: 'unique',
      threshold: 2,
      icon: '🏮',
      title: 'Festival Traveler',
      bonusAtk: 2,
      bonusHp: 15,
      bonusLootPct: 6,
      desc: 'Stamp 2 unique Seasons: +2 ATK, +15 Max HP & +6% Loot.',
    },
    {
      id: 'sf_ms_4',
      kind: 'unique',
      threshold: 4,
      icon: '🎊',
      title: 'Four-Season Chronicler',
      bonusAtk: 4,
      bonusHp: 30,
      bonusLootPct: 12,
      desc: 'Complete all 4 Seasons on your Stamp Card: +4 ATK, +30 Max HP & +12% Loot.',
    },
    {
      id: 'sf_ms_8',
      kind: 'total',
      threshold: 8,
      icon: '👑',
      title: 'Grand Master of Seasons',
      bonusAtk: 6,
      bonusHp: 50,
      bonusLootPct: 20,
      desc: 'Celebrate 8 total Seasonal Festivals: +6 ATK, +50 Max HP & +20% Loot!',
    },
  ];

  function createDefaultFestivalState() {
    return {
      seasonOffset: 0,           // Incremented by Lantern Season Shift
      stampedSeasons: [],        // Unique season IDs stamped (max 4)
      lastCelebratedCycle: -1,   // Cycle index of last free blessing/stamp claim
      totalCelebrations: 0,
      boughtStallsByCycle: {},   // cycleKey -> [stallIds]
      activeBlessing: null,      // { seasonId, battlesLeft }
    };
  }

  function ensureFestivalState(state) {
    if (!state || typeof state !== 'object') return createDefaultFestivalState();
    const def = createDefaultFestivalState();
    if (!state.seasonalFestivals || typeof state.seasonalFestivals !== 'object') {
      state.seasonalFestivals = def;
      return state.seasonalFestivals;
    }
    const sf = state.seasonalFestivals;
    if (typeof sf.seasonOffset !== 'number' || !Number.isFinite(sf.seasonOffset) || sf.seasonOffset < 0) sf.seasonOffset = 0;
    if (!Array.isArray(sf.stampedSeasons)) sf.stampedSeasons = [];
    sf.stampedSeasons = Array.from(new Set(sf.stampedSeasons.filter((id) => Boolean(SEASON_BY_ID[id]))));
    if (typeof sf.lastCelebratedCycle !== 'number' || !Number.isFinite(sf.lastCelebratedCycle)) sf.lastCelebratedCycle = -1;
    if (typeof sf.totalCelebrations !== 'number' || !Number.isFinite(sf.totalCelebrations) || sf.totalCelebrations < 0) sf.totalCelebrations = 0;
    if (!sf.boughtStallsByCycle || typeof sf.boughtStallsByCycle !== 'object') sf.boughtStallsByCycle = {};
    if (sf.activeBlessing && (!SEASON_BY_ID[sf.activeBlessing.seasonId] || !(sf.activeBlessing.battlesLeft > 0))) {
      sf.activeBlessing = null;
    }
    return sf;
  }

  function getCurrentSeasonCycle(state) {
    const sf = ensureFestivalState(state);
    const days = Math.max(0, Math.floor((state && state.daysPassed) || 0));
    const weekIdx = Math.floor(days / 7);
    const cycleIndex = weekIdx + Math.floor(sf.seasonOffset || 0);
    const season = SEASONS[cycleIndex % SEASONS.length];
    const dayInSeason = (days % 7) + 1;
    return {
      cycleIndex,
      season,
      dayInSeason,
      daysUntilNext: 8 - dayInSeason,
    };
  }

  function isSeasonStampReady(state) {
    if (!state || typeof state !== 'object' || !state.seasonalFestivals) return false;
    const days = Math.max(0, Math.floor(state.daysPassed || 0));
    const cycleIndex = Math.floor(days / 7) + Math.floor(state.seasonalFestivals.seasonOffset || 0);
    return state.seasonalFestivals.lastCelebratedCycle !== cycleIndex;
  }

  function celebrateCurrentSeason(state) {
    const sf = ensureFestivalState(state);
    const cur = getCurrentSeasonCycle(state);
    if (sf.lastCelebratedCycle === cur.cycleIndex) {
      return { ok: false, reason: `Already celebrated ${cur.season.icon} ${cur.season.name} this cycle! Use Lantern Shift or advance a Mana Week.` };
    }
    const isFirstSeasonStamp = !sf.stampedSeasons.includes(cur.season.id);
    if (isFirstSeasonStamp) sf.stampedSeasons.push(cur.season.id);
    sf.lastCelebratedCycle = cur.cycleIndex;
    sf.totalCelebrations += 1;
    sf.activeBlessing = {
      seasonId: cur.season.id,
      battlesLeft: cur.season.blessingBattles || 3,
    };
    const giftGold = isFirstSeasonStamp ? 40 : 20;
    state.gold = (state.gold || 0) + giftGold;
    if (Array.isArray(state.diary)) {
      state.diary.push(`${cur.season.icon} Celebrated ${cur.season.name}! Active ${cur.season.blessingName} (${cur.season.blessingBattles} battles) & +${giftGold}g!`);
    }
    return {
      ok: true,
      season: cur.season,
      isFirstSeasonStamp,
      giftGold,
      activeBlessing: sf.activeBlessing,
    };
  }

  function advanceSeasonLantern(state) {
    const sf = ensureFestivalState(state);
    if ((state.gold || 0) < LANTERN_SHIFT_COST) {
      return { ok: false, reason: `Need ${LANTERN_SHIFT_COST}g to light the Lantern Season Shift (have ${state.gold || 0}g).` };
    }
    state.gold -= LANTERN_SHIFT_COST;
    sf.seasonOffset += 1;
    const next = getCurrentSeasonCycle(state);
    if (Array.isArray(state.diary)) {
      state.diary.push(`🏮 Lit the Seasonal Lantern! Fa'Diel welcomes ${next.season.icon} ${next.season.name}!`);
    }
    return { ok: true, costGold: LANTERN_SHIFT_COST, season: next.season, cycleIndex: next.cycleIndex };
  }

  function buyFestivalStall(state, stallId) {
    const sf = ensureFestivalState(state);
    const cur = getCurrentSeasonCycle(state);
    const stall = cur.season.stalls.find((s) => s.id === stallId);
    if (!stall) return { ok: false, reason: 'This stall is not open during the current Season.' };
    const cKey = String(cur.cycleIndex);
    const bought = Array.isArray(sf.boughtStallsByCycle[cKey]) ? sf.boughtStallsByCycle[cKey] : [];
    if (bought.includes(stall.id)) {
      return { ok: false, reason: `Already visited ${stall.name} this festival cycle!` };
    }
    if ((state.gold || 0) < stall.costGold) {
      return { ok: false, reason: `Need ${stall.costGold}g for ${stall.name} (have ${state.gold || 0}g).` };
    }
    state.gold -= stall.costGold;

    if (stall.rewardKind === 'seed' && state.orchard && state.orchard.seeds) {
      state.orchard.seeds[stall.seedId] = (state.orchard.seeds[stall.seedId] || 0) + stall.qty;
    } else if (stall.rewardKind === 'essences') {
      state.essences = state.essences || {};
      for (const el of stall.elements || []) {
        state.essences[el] = (state.essences[el] || 0) + stall.qty;
      }
    } else if (stall.rewardKind === 'jumi_shard' && state.jumiWorkshop) {
      state.jumiWorkshop.shards = (state.jumiWorkshop.shards || 0) + stall.qty;
      state.jumiWorkshop.totalShardsFound = (state.jumiWorkshop.totalShardsFound || 0) + stall.qty;
    } else if (stall.rewardKind === 'spices' && state.hearthKitchen) {
      state.hearthKitchen.pantrySpices = (state.hearthKitchen.pantrySpices || 0) + stall.qty;
    } else if (stall.rewardKind === 'material') {
      state.materials = state.materials || {};
      state.materials[stall.materialId] = (state.materials[stall.materialId] || 0) + stall.qty;
    } else if (stall.rewardKind === 'egg' && state.corral) {
      state.corral.eggs = (state.corral.eggs || 0) + stall.qty;
    } else if (stall.rewardKind === 'astral_petals' && state.manaLabyrinth) {
      state.manaLabyrinth.astralPetals = (state.manaLabyrinth.astralPetals || 0) + stall.qty;
      state.manaLabyrinth.totalPetalsEarned = (state.manaLabyrinth.totalPetalsEarned || 0) + stall.qty;
    } else if (stall.rewardKind === 'spirit_coin') {
      state.spiritCoins = (state.spiritCoins || 0) + stall.qty;
    }

    bought.push(stall.id);
    sf.boughtStallsByCycle[cKey] = bought;
    return { ok: true, stall, season: cur.season };
  }

  function consumeFestivalBattle(state) {
    const sf = ensureFestivalState(state);
    if (!sf.activeBlessing) return null;
    sf.activeBlessing.battlesLeft = Math.max(0, (sf.activeBlessing.battlesLeft || 0) - 1);
    const expired = sf.activeBlessing.battlesLeft <= 0;
    if (expired) sf.activeBlessing = null;
    return { expired, remaining: sf.activeBlessing ? sf.activeBlessing.battlesLeft : 0 };
  }

  function getFestivalBonuses(state) {
    const sf = ensureFestivalState(state);
    const uniqueCount = sf.stampedSeasons.length;
    const totalCount = sf.totalCelebrations;

    let bestMs = null;
    for (const m of SEASON_MILESTONES) {
      const ok = m.kind === 'unique' ? uniqueCount >= m.threshold : totalCount >= m.threshold;
      if (ok) bestMs = m;
    }

    const activeSeason = sf.activeBlessing && sf.activeBlessing.battlesLeft > 0
      ? SEASON_BY_ID[sf.activeBlessing.seasonId]
      : null;
    const bl = (activeSeason && activeSeason.blessing) || {};

    return {
      uniqueCount,
      totalSeasons: SEASONS.length,
      totalCelebrations: totalCount,
      milestoneTitle: bestMs ? bestMs.title : 'Passing Pilgrim',
      milestoneIcon: bestMs ? bestMs.icon : '🏮',
      activeSeason,
      battlesLeft: activeSeason ? sf.activeBlessing.battlesLeft : 0,
      atkBonus: (bestMs ? bestMs.bonusAtk : 0) + (bl.atkBonus || 0),
      hpBonus: bestMs ? bestMs.bonusHp : 0,
      lootBonusPct: (bestMs ? bestMs.bonusLootPct : 0) + (bl.lootBonusPct || 0),
      critBonus: Number((bl.critBonus || 0).toFixed(3)),
      stMultBonus: Number((bl.stMultBonus || 0).toFixed(3)),
      instBonus: bl.instBonus || 0,
      hpRegen: Number((bl.hpRegen || 0).toFixed(2)),
      orchardHealPct: bl.orchardHealPct || 0,
      bossDmgPct: bl.bossDmgPct || 0,
    };
  }

  function summarizeSeasonalFestivals(state) {
    const sf = ensureFestivalState(state);
    const cur = getCurrentSeasonCycle(state);
    const bonuses = getFestivalBonuses(state);
    const cKey = String(cur.cycleIndex);
    const bought = Array.isArray(sf.boughtStallsByCycle[cKey]) ? sf.boughtStallsByCycle[cKey] : [];
    const stalls = cur.season.stalls.map((s) => Object.assign({}, s, { bought: bought.includes(s.id) }));
    const milestones = SEASON_MILESTONES.map((m) =>
      Object.assign({}, m, {
        unlocked: m.kind === 'unique' ? bonuses.uniqueCount >= m.threshold : bonuses.totalCelebrations >= m.threshold,
      })
    );
    const stampCard = SEASONS.map((s) => ({
      id: s.id,
      name: s.name,
      seasonLabel: s.seasonLabel,
      icon: s.icon,
      color: s.color,
      stamped: sf.stampedSeasons.includes(s.id),
      isCurrent: s.id === cur.season.id,
    }));
    return {
      cycleIndex: cur.cycleIndex,
      season: cur.season,
      dayInSeason: cur.dayInSeason,
      daysUntilNext: cur.daysUntilNext,
      stampReady: sf.lastCelebratedCycle !== cur.cycleIndex,
      lanternCost: LANTERN_SHIFT_COST,
      stalls,
      stampCard,
      milestones,
      bonuses,
    };
  }

  const SeasonalFestivals = {
    LANTERN_SHIFT_COST,
    SEASONS,
    SEASON_BY_ID,
    SEASON_MILESTONES,
    createDefaultFestivalState,
    ensureFestivalState,
    getCurrentSeasonCycle,
    isSeasonStampReady,
    celebrateCurrentSeason,
    advanceSeasonLantern,
    buyFestivalStall,
    consumeFestivalBattle,
    getFestivalBonuses,
    summarizeSeasonalFestivals,
  };

  root.LOM = root.LOM || {};
  root.LOM.SeasonalFestivals = SeasonalFestivals;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = SeasonalFestivals;
  }
})(typeof window !== 'undefined' ? window : globalThis);
