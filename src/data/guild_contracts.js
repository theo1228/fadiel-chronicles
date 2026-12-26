(function (root) {
  'use strict';

  /**
   * Guild Hall Elemental Boss Contracts for Fa'Diel Chronicles.
   * Zero-build UMD/IIFE module — Save Schema v7 compatible (additive backfill).
   *
   * 8 Curated Mythic Boss Contracts (all 6 Elements + 2 Apex Boss Duos) with
   * 6 stackable Risk Affixes (0-4 active -> Hunt Rank C / B / A / S / S+),
   * S/S+ Raid Trophies, 5 Permanent Guild Hunter Ranks (5/15/30/50/80 Seals),
   * and a cross-system Guild Quartermaster Exchange.
   */

  const RISK_AFFIXES = [
    {
      id: 'infernal_aura',
      name: 'Infernal Aura',
      icon: '🔥',
      color: '#ff6b4a',
      sealBonusPct: 25,
      desc: 'Boss +25% ATK · +25% Guild Seals',
      mods: { bossAtkMult: 1.25 },
    },
    {
      id: 'adamant_carapace',
      name: 'Adamant Carapace',
      icon: '🛡',
      color: '#ffd43b',
      sealBonusPct: 25,
      desc: 'Boss +35% HP · +25% Guild Seals',
      mods: { bossHpMult: 1.35 },
    },
    {
      id: 'haste_tempest',
      name: 'Haste Tempest',
      icon: '⚡',
      color: '#72efdd',
      sealBonusPct: 25,
      desc: 'Boss +22% Speed · +25% Guild Seals',
      mods: { bossSpeedMult: 1.22 },
    },
    {
      id: 'stagger_ward',
      name: 'Stagger Ward',
      icon: '❄',
      color: '#74c0fc',
      sealBonusPct: 30,
      desc: 'Boss +40% Guard-Break Stagger Bar · +30% Guild Seals',
      mods: { bossStaggerBarMult: 1.4 },
    },
    {
      id: 'frenzy_enrage',
      name: 'Frenzy Enrage',
      icon: '🩸',
      color: '#ff5c77',
      sealBonusPct: 30,
      desc: 'Boss deals +25% ATK below 50% HP · +30% Guild Seals',
      mods: { frenzyEnrage: true },
    },
    {
      id: 'eclipse_shroud',
      name: 'Eclipse Shroud',
      icon: '🌑',
      color: '#b197fc',
      sealBonusPct: 40,
      desc: 'No Orchard Fruit heals during hunt · +40% Guild Seals',
      mods: { lockOrchardFruit: true },
    },
  ];

  const AFFIX_BY_ID = Object.fromEntries(RISK_AFFIXES.map((a) => [a.id, a]));

  const HUNT_RANKS = [
    { affixCount: 0, rank: 'C', color: '#adb5bd', label: 'Rank C — Standard Hunt', grantsTrophy: false },
    { affixCount: 1, rank: 'B', color: '#74c0fc', label: 'Rank B — Veteran Hunt', grantsTrophy: false },
    { affixCount: 2, rank: 'A', color: '#63e6be', label: 'Rank A — Elite Hunt', grantsTrophy: false },
    { affixCount: 3, rank: 'S', color: '#ffd43b', label: 'Rank S — Mythic Raid', grantsTrophy: true },
    { affixCount: 4, rank: 'S+', color: '#ff6ec7', label: 'Rank S+ — Sovereign Apex', grantsTrophy: true },
  ];

  const GUILD_CONTRACTS = [
    {
      id: 'cinder_sanctuary_purge',
      name: 'Cinder Sanctuary Purge',
      icon: '🔥',
      element: 'fire',
      color: '#ff6b4a',
      bossIds: ['flame_abbot_ignis'],
      bgImage: 'assets/backgrounds/cinder_market.jpg',
      baseSeals: 3,
      baseGold: 120,
      trophyName: 'Ashen Abbot Crest',
      desc: 'Quench Flame Abbot Ignis before his sanctum pyre spreads.',
    },
    {
      id: 'abyssal_trench_hunt',
      name: 'Abyssal Trench Hunt',
      icon: '💧',
      element: 'water',
      color: '#4dabf7',
      bossIds: ['abyssal_kraken_thalassa'],
      bgImage: 'assets/backgrounds/polpota_harbor.jpg',
      baseSeals: 3,
      baseGold: 125,
      trophyName: 'Tidal Kraken Fang',
      desc: 'Drive Abyssal Kraken Thalassa back into the sunken deep.',
    },
    {
      id: 'crystal_wyrm_extermination',
      name: 'Crystal Wyrm Extermination',
      icon: '◆',
      element: 'earth',
      color: '#82c91e',
      bossIds: ['crystal_wyrm_veloria'],
      bgImage: 'assets/backgrounds/mekiv_caverns.jpg',
      baseSeals: 3,
      baseGold: 125,
      trophyName: 'Veloria Prism Scale',
      desc: 'Shatter Crystal Wyrm Veloria\'s subterranean resonance.',
    },
    {
      id: 'clockwork_sovereign_trial',
      name: 'Clockwork Sovereign Trial',
      icon: '🍃',
      element: 'wind',
      color: '#63e6be',
      bossIds: ['clockwork_god_aion'],
      bgImage: 'assets/backgrounds/junkyard_clockwork.jpg',
      baseSeals: 4,
      baseGold: 145,
      trophyName: 'Chrono Gear Crown',
      desc: 'Halt Clockwork God Aion\'s runaway tempest gears.',
    },
    {
      id: 'starlight_jumi_duel',
      name: 'Starlight Jumi Duel',
      icon: '☀',
      element: 'light',
      color: '#ffd43b',
      bossIds: ['jumi_guardian'],
      bgImage: 'assets/backgrounds/jumi_starlight_core.jpg',
      baseSeals: 4,
      baseGold: 155,
      trophyName: 'Starlight Knight Seal',
      desc: 'Cross blades with Elazul\'s Shadow in a pure Jumi honor duel.',
    },
    {
      id: 'mirror_sovereign_ambush',
      name: 'Mirror Sovereign Ambush',
      icon: '☾',
      element: 'dark',
      color: '#b197fc',
      bossIds: ['mirror_phantom_noir'],
      bgImage: 'assets/backgrounds/underworld_gates.jpg',
      baseSeals: 4,
      baseGold: 155,
      trophyName: 'Shattered Eclipse Glass',
      desc: 'Break Noir Sovereign of Mirrors inside the obsidian hall.',
    },
    {
      id: 'apex_duo_flame_tide',
      name: 'Apex Duo: Flame & Tide',
      icon: '🌋',
      element: 'fire',
      color: '#ff922b',
      isApexDuo: true,
      bossIds: ['solar_colossus_helios', 'leviathan_empress_scyla'],
      bgImage: 'assets/backgrounds/gorgon_crater.jpg',
      baseSeals: 6,
      baseGold: 220,
      trophyName: 'Twin Caldera Medallion',
      desc: 'Confront Solar Colossus Helios & Leviathan Empress Scyla back-to-back!',
    },
    {
      id: 'apex_duo_twilight_pantheon',
      name: 'Apex Duo: Twilight Pantheon',
      icon: '🌌',
      element: 'dark',
      color: '#c77dff',
      isApexDuo: true,
      bossIds: ['abyssal_dragon_nyxar', 'celestial_archon_seraphiel'],
      bgImage: 'assets/backgrounds/mana_sanctuary_apex.jpg',
      baseSeals: 7,
      baseGold: 260,
      trophyName: 'Pantheon Apex Signet',
      desc: 'Vanquish Abyssal Dragon Nyxar & Celestial Archon Seraphiel in one epic hunt!',
    },
  ];

  const CONTRACT_BY_ID = Object.fromEntries(GUILD_CONTRACTS.map((c) => [c.id, c]));

  const HUNTER_RANKS = [
    { rank: 1, threshold: 5, title: 'Bronze Hunter', icon: '🥉', bonusAtk: 1, bonusHp: 10, bossDmgPct: 5, desc: 'Permanent +1 ATK, +10 Max HP & +5% Boss DMG.' },
    { rank: 2, threshold: 15, title: 'Silver Tracker', icon: '🥈', bonusAtk: 2, bonusHp: 20, bossDmgPct: 10, desc: 'Permanent +2 ATK, +20 Max HP & +10% Boss DMG.' },
    { rank: 3, threshold: 30, title: 'Gold Vanguard', icon: '🥇', bonusAtk: 3, bonusHp: 35, bossDmgPct: 15, desc: 'Permanent +3 ATK, +35 Max HP & +15% Boss DMG.' },
    { rank: 4, threshold: 50, title: 'Mythril Slayer', icon: '💎', bonusAtk: 5, bonusHp: 50, bossDmgPct: 20, desc: 'Permanent +5 ATK, +50 Max HP & +20% Boss DMG.' },
    { rank: 5, threshold: 80, title: 'Grandmaster of the Guild', icon: '👑', bonusAtk: 7, bonusHp: 75, bossDmgPct: 30, desc: 'Permanent +7 ATK, +75 Max HP & +30% Boss DMG.' },
  ];

  const QUARTERMASTER_STOCK = [
    { id: 'qm_jumi_shard', name: 'Raw Jumi Shard', icon: '💎', costSeals: 3, kind: 'jumi_shard', qty: 1, desc: '+1 Raw Jumi Shard for the Jumi Gem-Core Workshop.' },
    { id: 'qm_astral_petals', name: '3× Astral Petals', icon: '🌸', costSeals: 4, kind: 'astral_petals', qty: 3, desc: '+3 Astral Petals for Mana Tree Labyrinth Mastery.' },
    { id: 'qm_spirit_coins', name: '2× Spirit Coins', icon: '✨', costSeals: 4, kind: 'spirit_coins', qty: 2, desc: '+2 Spirit Coins for Sanctuary Tributes & Instrument Tuning.' },
    { id: 'qm_mythic_crate', name: 'Star Quartz & Astral Gem', icon: '🌌', costSeals: 5, kind: 'mythic_mats', desc: '+1 Star Quartz & +1 Astral Gem for top-tier Forging.' },
    { id: 'qm_orchard_pack', name: 'All-4 Orchard Seed Pack', icon: '🌱', costSeals: 3, kind: 'seed_pack', desc: '+1 Round, Crooked, Spiny & Oblong Seed for Crossbreeding.' },
    { id: 'qm_pantry_spices', name: '3× Hearth Pantry Spices', icon: '🧂', costSeals: 3, kind: 'pantry_spices', qty: 3, desc: '+3 Pantry Spice Pouches for the Storybook Hearth Kitchen.' },
  ];

  function createDefaultGuildState() {
    return {
      seals: 0,
      lifetimeSeals: 0,
      totalClears: 0,
      contractRecords: {},
      trophyIds: [],
      quartermasterPurchases: 0,
    };
  }

  function ensureGuildState(state) {
    if (!state || typeof state !== 'object') return createDefaultGuildState();
    const def = createDefaultGuildState();
    if (!state.guildHall || typeof state.guildHall !== 'object') {
      state.guildHall = def;
      return state.guildHall;
    }
    const gh = state.guildHall;
    if (typeof gh.seals !== 'number' || !Number.isFinite(gh.seals) || gh.seals < 0) gh.seals = 0;
    if (typeof gh.lifetimeSeals !== 'number' || !Number.isFinite(gh.lifetimeSeals) || gh.lifetimeSeals < gh.seals) gh.lifetimeSeals = gh.seals;
    if (typeof gh.totalClears !== 'number' || !Number.isFinite(gh.totalClears)) gh.totalClears = 0;
    if (!gh.contractRecords || typeof gh.contractRecords !== 'object') gh.contractRecords = {};
    if (!Array.isArray(gh.trophyIds)) gh.trophyIds = [];
    gh.trophyIds = Array.from(new Set(gh.trophyIds.filter((id) => Boolean(CONTRACT_BY_ID[id]))));
    if (typeof gh.quartermasterPurchases !== 'number' || !Number.isFinite(gh.quartermasterPurchases)) gh.quartermasterPurchases = 0;
    return gh;
  }

  function normalizeAffixIds(affixIds) {
    const unique = [];
    for (const id of Array.isArray(affixIds) ? affixIds : []) {
      if (AFFIX_BY_ID[id] && !unique.includes(id) && unique.length < 4) {
        unique.push(id);
      }
    }
    return unique;
  }

  function getHuntRankMeta(affixCount) {
    const c = Math.max(0, Math.min(4, Math.floor(affixCount || 0)));
    return HUNT_RANKS[c];
  }

  function compileAffixModifiers(affixIds) {
    const clean = normalizeAffixIds(affixIds);
    const out = {
      affixIds: clean,
      affixCount: clean.length,
      rankMeta: getHuntRankMeta(clean.length),
      bossHpMult: 1.0,
      bossAtkMult: 1.0,
      bossSpeedMult: 1.0,
      bossStaggerBarMult: 1.0,
      frenzyEnrage: false,
      lockOrchardFruit: false,
      sealMult: 1.0,
    };
    let bonusPct = 0;
    for (const id of clean) {
      const a = AFFIX_BY_ID[id];
      if (!a) continue;
      bonusPct += a.sealBonusPct || 0;
      const m = a.mods || {};
      if (m.bossHpMult) out.bossHpMult *= m.bossHpMult;
      if (m.bossAtkMult) out.bossAtkMult *= m.bossAtkMult;
      if (m.bossSpeedMult) out.bossSpeedMult *= m.bossSpeedMult;
      if (m.bossStaggerBarMult) out.bossStaggerBarMult *= m.bossStaggerBarMult;
      if (m.frenzyEnrage) out.frenzyEnrage = true;
      if (m.lockOrchardFruit) out.lockOrchardFruit = true;
    }
    out.sealMult = Number((1 + bonusPct / 100).toFixed(2));
    return out;
  }

  function getHunterRankBonuses(state) {
    const gh = ensureGuildState(state);
    const life = gh.lifetimeSeals || 0;
    let best = null;
    for (const r of HUNTER_RANKS) {
      if (life >= r.threshold) best = r;
    }
    return {
      seals: gh.seals,
      lifetimeSeals: life,
      rank: best ? best.rank : 0,
      title: best ? best.title : 'Guild Recruit',
      icon: best ? best.icon : '🛡',
      bonusAtk: best ? best.bonusAtk : 0,
      bonusHp: best ? best.bonusHp : 0,
      bossDmgPct: best ? best.bossDmgPct : 0,
      trophyCount: gh.trophyIds.length,
      totalTrophies: GUILD_CONTRACTS.length,
      nextRank: HUNTER_RANKS.find((r) => life < r.threshold) || null,
    };
  }

  function buildContractEncounter(state, contractId, affixIds, Schemas) {
    const contract = CONTRACT_BY_ID[contractId];
    if (!contract) return null;
    const mods = compileAffixModifiers(affixIds);
    const enemies = (Schemas && Schemas.ENEMIES) || {};
    const waves = contract.bossIds.map((bId) => [
      { type: enemies[bId] ? bId : 'lord_brambelot', x: 720, z: 360 },
    ]);
    return {
      id: `guild_contract_${contract.id}`,
      title: `🛡 [${mods.rankMeta.rank}] ${contract.icon} ${contract.name}`,
      artifactId: 'mana_seed',
      bgImage: contract.bgImage,
      isGuildContract: true,
      guildContractId: contract.id,
      guildAffixes: mods,
      waves,
    };
  }

  function completeContract(state, contractId, affixIds, battleLoot) {
    const gh = ensureGuildState(state);
    const contract = CONTRACT_BY_ID[contractId];
    if (!contract) return { ok: false, reason: 'Unknown Guild Contract.' };
    const mods = compileAffixModifiers(affixIds);
    const prevRank = getHunterRankBonuses(state).rank;

    const prevRec = gh.contractRecords[contract.id] || { clears: 0, bestAffixes: -1, bestRank: null };
    const firstTrophy = mods.rankMeta.grantsTrophy && !gh.trophyIds.includes(contract.id);
    if (firstTrophy) gh.trophyIds.push(contract.id);

    const trophyBonusSeals = firstTrophy ? 3 : 0;
    const sealsEarned = Math.max(1, Math.round(contract.baseSeals * mods.sealMult)) + trophyBonusSeals;
    const totalGold = Math.round(((battleLoot && battleLoot.gold) || 0) + contract.baseGold * mods.sealMult * (state.noFutureMode ? 2 : 1));

    gh.seals += sealsEarned;
    gh.lifetimeSeals += sealsEarned;
    gh.totalClears += 1;
    gh.contractRecords[contract.id] = {
      clears: (prevRec.clears || 0) + 1,
      bestAffixes: Math.max(prevRec.bestAffixes, mods.affixCount),
      bestRank: mods.affixCount >= prevRec.bestAffixes ? mods.rankMeta.rank : prevRec.bestRank,
    };
    state.gold = (state.gold || 0) + totalGold;

    const nextBonuses = getHunterRankBonuses(state);
    const rankedUp = nextBonuses.rank > prevRank;
    if (Array.isArray(state.diary)) {
      state.diary.push(
        `🛡 GUILD CONTRACT [${mods.rankMeta.rank}]: Cleared ${contract.icon} ${contract.name}! +${sealsEarned} Guild Seals & +${totalGold}g${firstTrophy ? ` + 🏆 ${contract.trophyName}!` : ''}`
      );
      if (rankedUp) {
        state.diary.push(`${nextBonuses.icon} GUILD HUNTER RANK UP: "${nextBonuses.title}" (Rank ${nextBonuses.rank}/5)! Permanent +${nextBonuses.bonusAtk} ATK, +${nextBonuses.bonusHp} Max HP & +${nextBonuses.bossDmgPct}% Boss DMG!`);
      }
    }

    return {
      ok: true,
      contract,
      rankMeta: mods.rankMeta,
      affixCount: mods.affixCount,
      sealsEarned,
      totalGold,
      firstTrophy,
      rankedUp,
      hunterBonuses: nextBonuses,
    };
  }

  function buyQuartermasterItem(state, itemId) {
    const gh = ensureGuildState(state);
    const item = QUARTERMASTER_STOCK.find((it) => it.id === itemId);
    if (!item) return { ok: false, reason: 'Unknown Quartermaster item.' };
    if (gh.seals < item.costSeals) {
      return { ok: false, reason: `Need ${item.costSeals} 🛡 Guild Seals (you have ${gh.seals}).` };
    }
    gh.seals -= item.costSeals;
    gh.quartermasterPurchases += 1;

    if (item.kind === 'jumi_shard') {
      if (state.jumiWorkshop) {
        state.jumiWorkshop.shards = (state.jumiWorkshop.shards || 0) + item.qty;
        state.jumiWorkshop.totalShardsFound = (state.jumiWorkshop.totalShardsFound || 0) + item.qty;
      }
    } else if (item.kind === 'astral_petals') {
      if (state.manaLabyrinth) {
        state.manaLabyrinth.astralPetals = (state.manaLabyrinth.astralPetals || 0) + item.qty;
        state.manaLabyrinth.totalPetalsEarned = (state.manaLabyrinth.totalPetalsEarned || 0) + item.qty;
      }
    } else if (item.kind === 'spirit_coins') {
      state.spiritCoins = (state.spiritCoins || 0) + item.qty;
    } else if (item.kind === 'mythic_mats') {
      state.materials = state.materials || {};
      state.materials.star_quartz = (state.materials.star_quartz || 0) + 1;
      state.materials.astral_gem = (state.materials.astral_gem || 0) + 1;
    } else if (item.kind === 'seed_pack') {
      state.orchard = state.orchard || { seeds: {} };
      state.orchard.seeds = state.orchard.seeds || {};
      for (const sId of ['round_seed', 'crooked_seed', 'spiny_seed', 'oblong_seed']) {
        state.orchard.seeds[sId] = (state.orchard.seeds[sId] || 0) + 1;
      }
    } else if (item.kind === 'pantry_spices') {
      if (state.hearthKitchen) {
        state.hearthKitchen.pantrySpices = (state.hearthKitchen.pantrySpices || 0) + item.qty;
      }
    }

    if (Array.isArray(state.diary)) {
      state.diary.push(`🏪 Guild Quartermaster: Exchanged ${item.costSeals} Seals for ${item.icon} ${item.name}!`);
    }
    return { ok: true, item, sealsRemaining: gh.seals };
  }

  function summarizeGuildHall(state) {
    const gh = ensureGuildState(state);
    const hunter = getHunterRankBonuses(state);
    return {
      hunter,
      totalClears: gh.totalClears,
      contracts: GUILD_CONTRACTS.map((c) => {
        const rec = gh.contractRecords[c.id] || { clears: 0, bestAffixes: -1, bestRank: null };
        return Object.assign({}, c, {
          clears: rec.clears || 0,
          bestRank: rec.bestRank || null,
          hasTrophy: gh.trophyIds.includes(c.id),
        });
      }),
      affixes: RISK_AFFIXES,
      ranks: HUNTER_RANKS.map((r) => Object.assign({}, r, { unlocked: gh.lifetimeSeals >= r.threshold })),
      quartermaster: QUARTERMASTER_STOCK,
    };
  }

  const api = {
    RISK_AFFIXES,
    AFFIX_BY_ID,
    HUNT_RANKS,
    GUILD_CONTRACTS,
    CONTRACT_BY_ID,
    HUNTER_RANKS,
    QUARTERMASTER_STOCK,
    createDefaultGuildState,
    ensureGuildState,
    normalizeAffixIds,
    getHuntRankMeta,
    compileAffixModifiers,
    getHunterRankBonuses,
    buildContractEncounter,
    completeContract,
    buyQuartermasterItem,
    summarizeGuildHall,
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.LOM = root.LOM || {};
    root.LOM.GuildContracts = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
