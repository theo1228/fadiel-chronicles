(function (root) {
  'use strict';

  /**
   * Grand Chronicle Unified Almanac v3 & Completionist Hub for Fa'Diel Chronicles.
   * Zero-build UMD/IIFE module — Save Schema v7 compatible (additive backfill).
   *
   * Aggregates exact 0-100% progress across all 23 equal-weight gameplay pillars
   * with category filters, 1-click deep jump targets, Fastest Path to Next Crown
   * spotlight recommendations, and 5 claimable permanent Grandmaster Crown
   * Milestones (25% / 50% / 75% / 90% / 100% Eternal Sovereign Crown).
   */

  const ALMANAC_CATEGORIES = [
    { id: 'all', label: '✦ All 23 Pillars' },
    { id: 'world', label: '🗺 World & Village' },
    { id: 'craft', label: '⚒ Crafting & Home' },
    { id: 'combat', label: '⚔ Endgame & Combat' },
  ];

  const GRAND_CROWN_TIERS = [
    {
      id: 'crown_25',
      pctThreshold: 25,
      icon: '🥉',
      title: "Chronicler of Fa'Diel",
      bonusAtk: 2,
      bonusHp: 20,
      bonusLootPct: 10,
      bonusCrit: 0,
      bounty: { gold: 200, spiritCoins: 2, jumiShards: 0, astralPetals: 0 },
      desc: 'Permanent +2 ATK, +20 Max HP, +10% Loot + instant 200g & 2 Spirit Coins.',
    },
    {
      id: 'crown_50',
      pctThreshold: 50,
      icon: '🥈',
      title: 'Keeper of the Ley-Lines',
      bonusAtk: 4,
      bonusHp: 40,
      bonusLootPct: 20,
      bonusCrit: 0,
      bounty: { gold: 400, spiritCoins: 3, jumiShards: 2, astralPetals: 0 },
      desc: 'Permanent +4 ATK, +40 Max HP, +20% Loot + instant 400g, 3 Coins & 2 Jumi Shards.',
    },
    {
      id: 'crown_75',
      pctThreshold: 75,
      icon: '🥇',
      title: 'Archon of the Mana Tree',
      bonusAtk: 6,
      bonusHp: 60,
      bonusLootPct: 30,
      bonusCrit: 0,
      bounty: { gold: 750, spiritCoins: 5, jumiShards: 0, astralPetals: 5 },
      desc: 'Permanent +6 ATK, +60 Max HP, +30% Loot + instant 750g, 5 Coins & 5 Astral Petals.',
    },
    {
      id: 'crown_90',
      pctThreshold: 90,
      icon: '💠',
      title: 'Grand Sovereign Architect',
      bonusAtk: 8,
      bonusHp: 80,
      bonusLootPct: 40,
      bonusCrit: 0.05,
      bounty: { gold: 1000, spiritCoins: 7, jumiShards: 3, astralPetals: 0 },
      desc: 'Permanent +8 ATK, +80 Max HP, +40% Loot, +5% Crit + instant 1000g, 7 Coins & 3 Shards.',
    },
    {
      id: 'crown_100',
      pctThreshold: 100,
      icon: '👑',
      title: "Eternal Sovereign of Fa'Diel",
      bonusAtk: 12,
      bonusHp: 120,
      bonusLootPct: 55,
      bonusCrit: 0.12,
      eternalCrown: true,
      bounty: { gold: 2000, spiritCoins: 12, jumiShards: 0, astralPetals: 0 },
      desc: 'Permanent +12 ATK, +120 Max HP, +55% Loot, +12% Crit, 2000g, 12 Coins & 👑 Eternal Crown!',
    },
  ];

  const PILLAR_DEFS = [
    { id: 'lands', category: 'world', icon: '🗺', name: 'World Lands Placed', max: 36, jumpTarget: 'overworld', jumpLabel: 'World Map' },
    { id: 'quests', category: 'world', icon: '📜', name: 'Storybook Quests', max: 100, jumpTarget: 'flowchart', jumpLabel: 'Flowchart' },
    { id: 'world_events', category: 'world', icon: '🌀', name: 'Living 6×6 World Events', max: 12, jumpTarget: 'world_events', jumpLabel: 'World Events' },
    { id: 'jumi', category: 'craft', icon: '💎', name: 'Jumi Gem-Core Almanac', max: 16, jumpTarget: 'jumi', jumpLabel: 'Jumi Bench' },
    { id: 'kitchen', category: 'craft', icon: '🍲', name: 'Hearth Kitchen Cookbook', max: 10, jumpTarget: 'kitchen', jumpLabel: 'Kitchen' },
    { id: 'orchard', category: 'craft', icon: '✿', name: "Trent's Orchard Almanac", max: 10, jumpTarget: 'orchard', jumpLabel: 'Orchard' },
    { id: 'forge_codex', category: 'craft', icon: '⚒', name: 'Forge Discovery Codex', max: 16, jumpTarget: 'forge_codex', jumpLabel: 'Forge Codex' },
    { id: 'sanctuary', category: 'craft', icon: '🎵', name: '8-Spirit Resonance Sanctuary', max: 40, jumpTarget: 'sanctuary', jumpLabel: 'Sanctuary' },
    { id: 'awakening', category: 'combat', icon: '⚡', name: 'Weapon Awakening Trees', max: 36, jumpTarget: 'awakening', jumpLabel: 'Awakening' },
    { id: 'labyrinth', category: 'combat', icon: '🌳', name: 'Mana Tree Labyrinth Mastery', max: 18, jumpTarget: 'labyrinth', jumpLabel: 'Labyrinth' },
    { id: 'boss_rematch', category: 'combat', icon: '👑', name: '20-Boss Rematch Gold Medals', max: 20, jumpTarget: 'rematch', jumpLabel: 'Boss Arena' },
    { id: 'spire', category: 'combat', icon: '🗼', name: 'Endless Mana Spire Peak', max: 20, jumpTarget: 'spire', jumpLabel: 'Endless Spire' },
    { id: 'guild_hall', category: 'combat', icon: '🛡', name: 'Guild Hall Raid Trophies', max: 8, jumpTarget: 'guild_hall', jumpLabel: 'Guild Hall' },
    { id: 'pet_colosseum', category: 'combat', icon: '🐾', name: 'Pet Species & Colosseum Cups', max: 16, jumpTarget: 'pet_colosseum', jumpLabel: 'Pet Colosseum' },
    { id: 'home_estate', category: 'craft', icon: '🏰', name: 'Home Estate Furnishings', max: 12, jumpTarget: 'home_estate', jumpLabel: 'Home Estate' },
    { id: 'arcana_grimoire', category: 'craft', icon: '🃏', name: 'Mystic Arcana Tarot Grimoire', max: 18, jumpTarget: 'arcana_grimoire', jumpLabel: 'Arcana Grimoire' },
    { id: 'skyship_fleet', category: 'world', icon: '⛵', name: 'Skyship Horizon Star-Chart', max: 6, jumpTarget: 'skyship_fleet', jumpLabel: 'Skyship Fleet' },
    { id: 'alchemy_satchel', category: 'craft', icon: '🧪', name: 'Alchemy & Relic Awakening', max: 12, jumpTarget: 'alchemy_satchel', jumpLabel: 'Alchemy Satchel' },
    { id: 'village_theater', category: 'world', icon: '🎭', name: 'Living Village Harmony', max: 36, jumpTarget: 'village_theater', jumpLabel: 'Village Theater' },
    { id: 'concert_hall', category: 'world', icon: '🎵', name: 'Grand Concert Hall Pieces', max: 5, jumpTarget: 'concert_hall', jumpLabel: 'Concert Hall' },
    { id: 'star_forge', category: 'craft', icon: '✨', name: 'Celestial Star-Forge Arms', max: 6, jumpTarget: 'star_forge', jumpLabel: 'Star-Forge' },
    { id: 'hall_of_fame', category: 'combat', icon: '🏆', name: 'Hall of Fame Mastery Titles', max: 8, jumpTarget: 'hall_of_fame', jumpLabel: 'Hall of Fame' },
    { id: 'fishing_pier', category: 'world', icon: '🎣', name: 'River Catch Fishing Almanac', max: 12, jumpTarget: 'fishing_pier', jumpLabel: 'Fishing Pier' },
  ];

  function createDefaultAlmanacState() {
    return {
      claimedTiers: [],
    };
  }

  function ensureAlmanacState(state) {
    if (!state || typeof state !== 'object') return createDefaultAlmanacState();
    if (!state.grandAlmanac || typeof state.grandAlmanac !== 'object') {
      state.grandAlmanac = createDefaultAlmanacState();
      return state.grandAlmanac;
    }
    const ga = state.grandAlmanac;
    const validIds = new Set(GRAND_CROWN_TIERS.map((t) => t.id));
    if (!Array.isArray(ga.claimedTiers)) ga.claimedTiers = [];
    ga.claimedTiers = Array.from(new Set(ga.claimedTiers.filter((id) => validIds.has(id))));
    return ga;
  }

  function _readPillarCurrent(state, pillarId, deps) {
    const s = state || {};
    const d = deps || {};
    if (pillarId === 'lands') return Object.keys(s.placedArtifacts || {}).length;
    if (pillarId === 'quests') return Array.isArray(s.completedQuests) ? s.completedQuests.length : 0;
    if (pillarId === 'world_events') return (s.worldEvents && s.worldEvents.chronicle && s.worldEvents.chronicle.totalResolved) || 0;
    if (pillarId === 'jumi') {
      const alm = s.jumiWorkshop && s.jumiWorkshop.almanac;
      return alm ? ((alm.discoveredGems || []).length + (alm.discoveredSets || []).length) : 0;
    }
    if (pillarId === 'kitchen') {
      return (s.hearthKitchen && s.hearthKitchen.cookbook && Array.isArray(s.hearthKitchen.cookbook.discoveredRecipes))
        ? s.hearthKitchen.cookbook.discoveredRecipes.length
        : 0;
    }
    if (pillarId === 'orchard') {
      return (s.orchard && s.orchard.almanac && Array.isArray(s.orchard.almanac.discovered))
        ? s.orchard.almanac.discovered.length
        : 0;
    }
    if (pillarId === 'forge_codex') {
      const fc = s.forgeCodex;
      return fc ? ((fc.synergies || []).length + (fc.recipes || []).length) : 0;
    }
    if (pillarId === 'sanctuary') {
      if (d.SpiritSanctuary && typeof d.SpiritSanctuary.getTotalSpiritLevels === 'function') {
        return d.SpiritSanctuary.getTotalSpiritLevels(s);
      }
      const xpMap = (s.spiritSanctuary && s.spiritSanctuary.spiritXp) || {};
      const thresholds = [0, 40, 100, 180, 280];
      let total = 0;
      for (const sid of ['wisp', 'shade', 'dryad', 'aura', 'sala', 'gnome', 'jinn', 'undine']) {
        const xp = xpMap[sid] || 0;
        let lv = 1;
        for (let i = 1; i < thresholds.length; i++) if (xp >= thresholds[i]) lv = i + 1;
        total += lv;
      }
      return total;
    }
    if (pillarId === 'awakening') {
      if (d.WeaponAwakening && typeof d.WeaponAwakening.getTotalUnlockedCount === 'function') {
        return d.WeaponAwakening.getTotalUnlockedCount(s);
      }
      const un = (s.weaponAwakening && s.weaponAwakening.unlocked) || {};
      return Object.values(un).reduce((acc, arr) => acc + (Array.isArray(arr) ? arr.length : 0), 0);
    }
    if (pillarId === 'labyrinth') {
      const m = (s.manaLabyrinth && s.manaLabyrinth.mastery) || {};
      return Object.values(m).reduce((acc, v) => acc + (Number(v) || 0), 0);
    }
    if (pillarId === 'boss_rematch') {
      const recs = s.bossRematchRecords || {};
      return Object.values(recs).filter((r) => r && r.bestMedal === 'gold').length;
    }
    if (pillarId === 'spire') return s.endlessBestFloor || 0;
    if (pillarId === 'guild_hall') {
      return (s.guildHall && Array.isArray(s.guildHall.trophyIds)) ? s.guildHall.trophyIds.length : 0;
    }
    if (pillarId === 'pet_colosseum') {
      const pc = s.petColosseum || {};
      const speciesOwned = Object.values(pc.speciesStages || {}).filter((st) => st >= 1).length;
      const ribbons = Array.isArray(pc.cupRibbons) ? pc.cupRibbons.length : 0;
      return speciesOwned + ribbons;
    }
    if (pillarId === 'home_estate') {
      return (s.homeEstate && Array.isArray(s.homeEstate.craftedIds)) ? s.homeEstate.craftedIds.length : 0;
    }
    if (pillarId === 'arcana_grimoire') {
      const ranks = (s.arcanaGrimoire && s.arcanaGrimoire.cardRanks) || {};
      return Object.values(ranks).filter((r) => r >= 1).length;
    }
    if (pillarId === 'skyship_fleet') {
      return (s.skyshipFleet && Array.isArray(s.skyshipFleet.chartedRouteIds)) ? s.skyshipFleet.chartedRouteIds.length : 0;
    }
    if (pillarId === 'alchemy_satchel') {
      const as = s.alchemySatchel || {};
      const brewedProgress = Math.min(6, as.totalBrewed || 0);
      const awakenedRelics = Object.values(as.relicAwakenings || {}).filter((lv) => lv >= 2).length;
      return brewedProgress + awakenedRelics;
    }
    if (pillarId === 'village_theater') {
      const hearts = (s.villageTheater && s.villageTheater.hearts) || {};
      return Object.values(hearts).reduce((acc, v) => acc + (Number(v) || 0), 0);
    }
    if (pillarId === 'concert_hall') {
      return (s.concertHall && Array.isArray(s.concertHall.unlockedPieces)) ? s.concertHall.unlockedPieces.length : 0;
    }
    if (pillarId === 'star_forge') {
      const fs = (s.starForge && s.starForge.forgedStars) || {};
      return Object.values(fs).filter((st) => st >= 1).length;
    }
    if (pillarId === 'hall_of_fame') {
      return (s.hallOfFame && Array.isArray(s.hallOfFame.unlockedTitles)) ? s.hallOfFame.unlockedTitles.length : 0;
    }
    if (pillarId === 'fishing_pier') {
      const disc = (s.fishingPier && s.fishingPier.discovered) || {};
      return Object.keys(disc).length;
    }
    return 0;
  }

  function computeAlmanacProgress(state, deps) {
    ensureAlmanacState(state);
    const pillars = PILLAR_DEFS.map((def) => {
      const raw = Math.max(0, Math.floor(_readPillarCurrent(state, def.id, deps) || 0));
      const clamped = Math.min(def.max, raw);
      const ratio = def.max > 0 ? clamped / def.max : 0;
      return {
        ...def,
        current: clamped,
        rawCurrent: raw,
        pct: Math.round(ratio * 100),
        ratio,
        complete: clamped >= def.max,
      };
    });
    const avgRatio = pillars.length > 0
      ? pillars.reduce((acc, p) => acc + p.ratio, 0) / pillars.length
      : 0;
    const totalPct = Number((avgRatio * 100).toFixed(1));
    const completedPillars = pillars.filter((p) => p.complete).length;
    return {
      pillars,
      totalPct,
      completedPillars,
      totalPillars: pillars.length,
    };
  }

  function getCrownBonuses(state) {
    const ga = ensureAlmanacState(state);
    let best = null;
    for (const t of GRAND_CROWN_TIERS) {
      if (ga.claimedTiers.includes(t.id)) best = t;
    }
    return {
      claimedCount: ga.claimedTiers.length,
      totalTiers: GRAND_CROWN_TIERS.length,
      title: best ? best.title : 'Wandering Scribe',
      icon: best ? best.icon : '📚',
      bonusAtk: best ? best.bonusAtk : 0,
      bonusHp: best ? best.bonusHp : 0,
      bonusLootPct: best ? best.bonusLootPct : 0,
      bonusCrit: best ? best.bonusCrit : 0,
      hasEternalCrown: Boolean(best && best.eternalCrown),
    };
  }

  function claimCrownTier(state, tierId, deps) {
    const ga = ensureAlmanacState(state);
    const tier = GRAND_CROWN_TIERS.find((t) => t.id === tierId);
    if (!tier) return { ok: false, reason: 'Unknown Grandmaster Crown tier.' };
    if (ga.claimedTiers.includes(tier.id)) return { ok: false, reason: `${tier.title} Crown has already been claimed!` };

    const prog = computeAlmanacProgress(state, deps);
    if (prog.totalPct < tier.pctThreshold) {
      return { ok: false, reason: `Reach ${tier.pctThreshold}% Grand Chronicle completion first (currently ${prog.totalPct}%).` };
    }

    ga.claimedTiers.push(tier.id);
    const b = tier.bounty || {};
    if (b.gold) state.gold = (state.gold || 0) + b.gold;
    if (b.spiritCoins) state.spiritCoins = (state.spiritCoins || 0) + b.spiritCoins;
    if (b.jumiShards && state.jumiWorkshop) {
      state.jumiWorkshop.shards = (state.jumiWorkshop.shards || 0) + b.jumiShards;
      state.jumiWorkshop.totalShardsFound = (state.jumiWorkshop.totalShardsFound || 0) + b.jumiShards;
    }
    if (b.astralPetals && state.manaLabyrinth) {
      state.manaLabyrinth.astralPetals = (state.manaLabyrinth.astralPetals || 0) + b.astralPetals;
      state.manaLabyrinth.totalPetalsEarned = (state.manaLabyrinth.totalPetalsEarned || 0) + b.astralPetals;
    }
    if (Array.isArray(state.diary)) {
      state.diary.push(`${tier.icon} GRANDMASTER CROWN CLAIMED: "${tier.title}" (${tier.pctThreshold}% Chronicle)! ${tier.desc}`);
    }
    return {
      ok: true,
      tier,
      totalPct: prog.totalPct,
      bonuses: getCrownBonuses(state),
    };
  }

  function summarizeGrandAlmanac(state, deps) {
    const ga = ensureAlmanacState(state);
    const prog = computeAlmanacProgress(state, deps);
    const bonuses = getCrownBonuses(state);
    const tiers = GRAND_CROWN_TIERS.map((t) => {
      const claimed = ga.claimedTiers.includes(t.id);
      const claimable = !claimed && prog.totalPct >= t.pctThreshold;
      return Object.assign({}, t, { claimed, claimable });
    });
    const claimableCount = tiers.filter((t) => t.claimable).length;
    const nextCrownTier = tiers.find((t) => !t.claimed) || null;
    const incompletePillars = prog.pillars.filter((p) => !p.complete);
    let nextRecommendedPillar = null;
    if (incompletePillars.length > 0) {
      const sorted = incompletePillars.slice().sort((a, b) =>
        b.ratio - a.ratio || (a.max - a.current) - (b.max - b.current)
      );
      nextRecommendedPillar = sorted[0];
    }
    return {
      ...prog,
      tiers,
      claimableCount,
      nextCrownTier,
      nextRecommendedPillar,
      bonuses,
      categories: ALMANAC_CATEGORIES,
    };
  }

  const api = {
    ALMANAC_CATEGORIES,
    GRAND_CROWN_TIERS,
    PILLAR_DEFS,
    createDefaultAlmanacState,
    ensureAlmanacState,
    computeAlmanacProgress,
    getCrownBonuses,
    claimCrownTier,
    summarizeGrandAlmanac,
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.LOM = root.LOM || {};
    root.LOM.GrandAlmanac = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
