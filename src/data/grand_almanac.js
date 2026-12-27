(function (root) {
  'use strict';

  /**
   * Grand Chronicle Unified Almanac v5 & Completionist Hub for Fa'Diel Chronicles.
   * Zero-build UMD/IIFE module — Save Schema v7 compatible (additive backfill).
   *
   * Aggregates exact 0-100% progress across all 25 equal-weight gameplay pillars
   * (4.0% each), projects them onto a balanced 5×5 SVG Mastery Radar Chart, offers
   * category filters, 1-click deep jump targets, Fastest Path to Next Crown
   * spotlight recommendations, an illustrated v5 SVG Parchment Completion Diploma,
   * and 5 claimable permanent Grandmaster Crown Milestones (25/50/75/90/100%).
   */

  const ALMANAC_CATEGORIES = [
    { id: 'all',     label: '✦ All 25 Pillars' },
    { id: 'world',   label: '🗺 World & Village' },
    { id: 'craft',   label: '⚒ Crafting & Home' },
    { id: 'combat',  label: '⚔ Endgame & Combat' },
    { id: 'diploma', label: '🎓 Radar & Diploma' },
  ];

  /** 5 Balanced Mastery Radar Axes × 5 Pillars each = Exact 25/25 Zero-Overlap Symmetry */
  const RADAR_AXES = [
    { id: 'world_lore',      icon: '🗺', label: 'World & Lore',      shortLabel: 'World',   color: '#4dabf7', pillarIds: ['lands', 'quests', 'world_events', 'skyship_fleet', 'sanctuary'] },
    { id: 'action_trials',   icon: '⚔',  label: 'Action & Trials',   shortLabel: 'Action',  color: '#ff8787', pillarIds: ['awakening', 'combo_trials', 'hall_of_fame', 'boss_rematch', 'spire'] },
    { id: 'endgame_pets',    icon: '🛡', label: 'Endgame & Pets',    shortLabel: 'Endgame', color: '#b197fc', pillarIds: ['labyrinth', 'guild_hall', 'pet_colosseum', 'arcana_grimoire', 'star_forge'] },
    { id: 'forge_alchemy',   icon: '⚒',  label: 'Forge & Alchemy',   shortLabel: 'Forge',   color: '#ffa94d', pillarIds: ['jumi', 'forge_codex', 'alchemy_satchel', 'kitchen', 'orchard'] },
    { id: 'village_leisure', icon: '🏡', label: 'Village & Leisure', shortLabel: 'Village', color: '#69db7c', pillarIds: ['home_estate', 'village_theater', 'concert_hall', 'fishing_pier', 'seasonal_festivals'] },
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
    { id: 'seasonal_festivals', category: 'world', icon: '🏮', name: '4-Season Festival Stamp Card', max: 4, jumpTarget: 'seasonal_festivals', jumpLabel: 'Festivals' },
    { id: 'combo_trials', category: 'combat', icon: '🎯', name: 'Combat Mastery Combo Trials', max: 12, jumpTarget: 'combo_trials', jumpLabel: 'Combo Trials' },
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
    if (pillarId === 'seasonal_festivals') {
      return (s.seasonalFestivals && Array.isArray(s.seasonalFestivals.stampedSeasons))
        ? s.seasonalFestivals.stampedSeasons.length
        : 0;
    }
    if (pillarId === 'combo_trials') {
      const done = (s.comboTrials && s.comboTrials.completed) || {};
      return Object.values(done).filter(Boolean).length;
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

  function _escXml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function computeRadarAxes(prog) {
    const byId = Object.fromEntries(((prog && prog.pillars) || []).map((p) => [p.id, p]));
    return RADAR_AXES.map((ax) => {
      const items = ax.pillarIds.map((pid) => byId[pid]).filter(Boolean);
      const avg = items.length > 0 ? items.reduce((acc, p) => acc + (p.ratio || 0), 0) / items.length : 0;
      const done = items.filter((p) => p.complete).length;
      return {
        id: ax.id,
        icon: ax.icon,
        label: ax.label,
        shortLabel: ax.shortLabel,
        color: ax.color,
        pillarIds: ax.pillarIds.slice(),
        ratio: Number(avg.toFixed(4)),
        pct: Math.round(avg * 100),
        completedCount: done,
        totalCount: ax.pillarIds.length,
      };
    });
  }

  function buildMasteryRadarSvg(radarAxes) {
    const axes = Array.isArray(radarAxes) && radarAxes.length === 5 ? radarAxes : computeRadarAxes({ pillars: [] });
    const cx = 165;
    const cy = 128;
    const maxR = 82;
    const pt = (i, r) => {
      const ang = -Math.PI / 2 + (i * Math.PI * 2) / 5;
      return [Number((cx + Math.cos(ang) * r).toFixed(1)), Number((cy + Math.sin(ang) * r).toFixed(1))];
    };
    const rings = [0.25, 0.5, 0.75, 1.0].map((frac) => {
      const pts = [0, 1, 2, 3, 4].map((i) => pt(i, maxR * frac).join(',')).join(' ');
      return `<polygon points="${pts}" fill="none" stroke="${frac === 1 ? '#b8883b' : '#dfc694'}" stroke-width="${frac === 1 ? 1.6 : 1}" />`;
    }).join('');
    const spokes = [0, 1, 2, 3, 4].map((i) => {
      const [x, y] = pt(i, maxR);
      return `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="#dfc694" stroke-width="1" />`;
    }).join('');
    const polyPts = axes.map((ax, i) => pt(i, Math.max(6, maxR * (ax.ratio || 0))).join(',')).join(' ');
    const dots = axes.map((ax, i) => {
      const [x, y] = pt(i, Math.max(6, maxR * (ax.ratio || 0)));
      return `<circle cx="${x}" cy="${y}" r="4.2" fill="${ax.color}" stroke="#2f2012" stroke-width="1.3" />`;
    }).join('');
    const labels = axes.map((ax, i) => {
      const [lx, ly] = pt(i, maxR + 23);
      return `<text x="${lx}" y="${ly}" text-anchor="middle" font-family="Georgia,serif" font-size="10.5" font-weight="bold" fill="#3a2414">${_escXml(ax.icon + ' ' + ax.shortLabel)}</text>` +
        `<text x="${lx}" y="${ly + 12}" text-anchor="middle" font-family="monospace" font-size="9.5" fill="#7a5628">${ax.pct}%</text>`;
    }).join('');
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 330 256" width="100%" role="img" aria-label="Fa'Diel 5-Axis Mastery Radar Chart" style="max-width:330px;display:block;margin:0 auto;background:#fffaf0;border-radius:12px;border:1.8px solid #cfa866;">` +
      rings + spokes +
      `<polygon points="${polyPts}" fill="rgba(230, 168, 23, 0.34)" stroke="#b87414" stroke-width="2.2" />` +
      dots + labels +
      `</svg>`;
  }

  function buildDiplomaData(state, deps) {
    const s = state || {};
    const prog = computeAlmanacProgress(s, deps);
    const radarAxes = computeRadarAxes(prog);
    const highestAxis = radarAxes.slice().sort((a, b) => b.pct - a.pct)[0] || null;
    const bonuses = getCrownBonuses(s);
    const hofRec = (s.hallOfFame && s.hallOfFame.records) || {};
    const rcBests = (s.runChronicles && s.runChronicles.personalBests) || {};
    const guildBestRank = (rcBests.guild && rcBests.guild.huntRank) ||
      ((s.guildHall && Array.isArray(s.guildHall.trophyIds) && s.guildHall.trophyIds.length > 0) ? 'S' : '—');
    const heroName = (s.hero && s.hero.name && String(s.hero.name).trim()) ? String(s.hero.name).trim() : 'Hero of Fa\'Diel';

    return {
      heroName,
      crownTitle: bonuses.title,
      crownIcon: bonuses.icon,
      hasEternalCrown: bonuses.hasEternalCrown,
      totalPct: prog.totalPct,
      completedPillars: prog.completedPillars,
      totalPillars: prog.totalPillars,
      radarAxes,
      highestAxis,
      landsPlaced: Object.keys(s.placedArtifacts || {}).length,
      questsCleared: Array.isArray(s.completedQuests) ? s.completedQuests.length : 0,
      spireBestFloor: s.endlessBestFloor || 0,
      guildBestRank,
      peakHit: hofRec.peakHit || 0,
      bossesDefeated: hofRec.totalBossesDefeated || 0,
      issuedDate: new Date().toISOString().slice(0, 10),
    };
  }

  function buildDiplomaSvg(diploma) {
    const d = diploma || buildDiplomaData({});
    const sealColor = d.hasEternalCrown ? '#e6a817' : d.totalPct >= 50 ? '#c8553d' : '#558b64';
    const cells = [
      ['🗺 Lands Placed', `${d.landsPlaced} / 36`],
      ['📜 Quests Cleared', `${d.questsCleared} / 100`],
      ['🗼 Spire Peak', `Floor ${d.spireBestFloor}`],
      ['🛡 Guild Best Rank', `Rank ${d.guildBestRank}`],
      ['💥 Peak Single Hit', `${d.peakHit} DMG`],
      ['👑 Bosses Vanquished', `${d.bossesDefeated}`],
    ];
    const gridSvg = cells.map(([lbl, val], i) => {
      const col = i % 3;
      const row = Math.floor(i / 3);
      const x = 58 + col * 218;
      const y = 224 + row * 64;
      return `<g>
        <rect x="${x}" y="${y}" width="204" height="54" rx="10" fill="rgba(255,253,245,0.88)" stroke="#cfa866" stroke-width="1.5" />
        <text x="${x + 102}" y="${y + 21}" text-anchor="middle" font-family="Georgia,serif" font-size="12" fill="#6b5236">${_escXml(lbl)}</text>
        <text x="${x + 102}" y="${y + 42}" text-anchor="middle" font-family="Georgia,serif" font-size="16" font-weight="bold" fill="#2f2012">${_escXml(val)}</text>
      </g>`;
    }).join('');
    const axes = Array.isArray(d.radarAxes) && d.radarAxes.length === 5 ? d.radarAxes : computeRadarAxes({ pillars: [] });
    const axisStrip = axes.map((ax, i) => {
      const x = 58 + i * 130;
      return `<g>
        <rect x="${x}" y="358" width="122" height="40" rx="8" fill="rgba(255,253,245,0.88)" stroke="${ax.color}" stroke-width="1.4" />
        <text x="${x + 61}" y="374" text-anchor="middle" font-family="Georgia,serif" font-size="10.5" fill="#4f3720">${_escXml(ax.icon + ' ' + ax.shortLabel)}</text>
        <text x="${x + 61}" y="391" text-anchor="middle" font-family="monospace" font-size="12" font-weight="bold" fill="#2f2012">${ax.pct}%</text>
      </g>`;
    }).join('');

    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 454" width="100%" role="img" aria-label="Fa'Diel Chronicles Storybook Completion Diploma">
      <defs>
        <linearGradient id="dipBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fffaf0" />
          <stop offset="55%" stop-color="#f7ebd0" />
          <stop offset="100%" stop-color="#eedbb2" />
        </linearGradient>
      </defs>
      <rect x="6" y="6" width="748" height="442" rx="18" fill="url(#dipBg)" stroke="#b8883b" stroke-width="4" />
      <rect x="18" y="18" width="724" height="418" rx="12" fill="none" stroke="#d9b26a" stroke-width="1.8" stroke-dasharray="6 4" />
      <text x="380" y="54" text-anchor="middle" font-family="Georgia,serif" font-size="14" letter-spacing="3" fill="#8b6226">✦ GRAND CHRONICLE OF FA'DIEL ✦</text>
      <text x="380" y="92" text-anchor="middle" font-family="Georgia,serif" font-size="28" font-weight="bold" fill="#2e1d0f">Storybook Completion Diploma</text>
      <line x1="160" y1="106" x2="600" y2="106" stroke="#cfa866" stroke-width="1.5" />
      <text x="380" y="136" text-anchor="middle" font-family="Georgia,serif" font-size="13" font-style="italic" fill="#5e462c">Awarded in eternal parchment to</text>
      <text x="380" y="170" text-anchor="middle" font-family="Georgia,serif" font-size="26" font-weight="bold" fill="#8a3b18">${_escXml(d.heroName)}</text>
      <text x="380" y="198" text-anchor="middle" font-family="Georgia,serif" font-size="15" font-weight="bold" fill="#44301c">${_escXml(d.crownIcon)} ${_escXml(d.crownTitle)} · ${d.totalPct}% (${d.completedPillars}/${d.totalPillars} Pillars)</text>
      ${gridSvg}
      ${axisStrip}
      <g transform="translate(658, 92)">
        <circle cx="0" cy="0" r="44" fill="${sealColor}" stroke="#ffe066" stroke-width="3" />
        <circle cx="0" cy="0" r="36" fill="none" stroke="rgba(255,250,235,0.65)" stroke-width="1.4" stroke-dasharray="3 3" />
        <text x="0" y="-4" text-anchor="middle" font-size="22">${_escXml(d.crownIcon)}</text>
        <text x="0" y="18" text-anchor="middle" font-family="monospace" font-size="13" font-weight="bold" fill="#fffdf5">${d.totalPct}%</text>
      </g>
      <text x="58" y="424" font-family="Georgia,serif" font-size="11" fill="#6b5236">Issued by Lil' Sprout &amp; the Mana Tree · ${_escXml(d.issuedDate)}</text>
      <text x="702" y="424" text-anchor="end" font-family="Georgia,serif" font-size="11" font-style="italic" fill="#6b5236">Fa'Diel Chronicles — 25-Pillar Grand Edition</text>
    </svg>`;
  }

  function formatDiplomaText(diploma) {
    const d = diploma || buildDiplomaData({});
    const axes = Array.isArray(d.radarAxes) && d.radarAxes.length === 5
      ? `5-Axis Mastery: ${d.radarAxes.map((a) => `${a.shortLabel} ${a.pct}%`).join(' · ')}`
      : null;
    return [
      `✦ FA'DIEL CHRONICLES — STORYBOOK COMPLETION DIPLOMA ✦`,
      `Hero: ${d.heroName} · ${d.crownIcon} ${d.crownTitle}`,
      `Grand Chronicle Mastery: ${d.totalPct}% (${d.completedPillars}/${d.totalPillars} Pillars)`,
      axes,
      `Lands: ${d.landsPlaced}/36 · Quests: ${d.questsCleared}/100 · Spire Peak: F${d.spireBestFloor}`,
      `Guild Best Rank: ${d.guildBestRank} · Peak Hit: ${d.peakHit} DMG · Bosses Vanquished: ${d.bossesDefeated}`,
      `Issued: ${d.issuedDate}`,
    ].filter(Boolean).join('\n');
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
    const diploma = buildDiplomaData(state, deps);
    const radarAxes = diploma.radarAxes || computeRadarAxes(prog);
    const radarSvg = buildMasteryRadarSvg(radarAxes);
    return {
      ...prog,
      tiers,
      claimableCount,
      nextCrownTier,
      nextRecommendedPillar,
      radarAxes,
      radarSvg,
      diploma,
      bonuses,
      categories: ALMANAC_CATEGORIES,
    };
  }

  const api = {
    ALMANAC_CATEGORIES,
    RADAR_AXES,
    GRAND_CROWN_TIERS,
    PILLAR_DEFS,
    createDefaultAlmanacState,
    ensureAlmanacState,
    computeAlmanacProgress,
    computeRadarAxes,
    buildMasteryRadarSvg,
    getCrownBonuses,
    claimCrownTier,
    buildDiplomaData,
    buildDiplomaSvg,
    formatDiplomaText,
    summarizeGrandAlmanac,
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.LOM = root.LOM || {};
    root.LOM.GrandAlmanac = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
