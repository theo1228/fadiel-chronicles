/**
 * Niccolo's Grand Bazaar & Fa'Diel Trade Caravan — Legend of Mana–inspired merchant arbitrage,
 * interactive 3-round Patience Haggling & Appraisal minigame, and 6 Upgradeable Golden Merchant Signets.
 *
 * - 4 Fa'Diel Trade Posts (Domina Market, Geo Silk Exchange, Polpota Spice Wharf, Ulkan Ore Guild)
 * - 8 Regional Trade Goods with deterministic Boom (▲) / Glut (▼) cycles & Market Rumor hints
 * - Rank-scaled Caravan Cargo Cap (6 -> 10 -> 15 -> 22 crates)
 * - Interactive 3-Round Patience Haggling (Appraise, Charm, Hardball, Seal Deal) with Niccolo, Teapo & Mark
 * - Authentic Fa'Diel payouts: Gold, Merchant Marks, Forge Materials, Mana Essence & Spirit Coins
 * - 6 Equippable & Upgradeable Merchant Signets (Rank I -> II -> III) with live 2.5D Golden Lucre procs
 * - 4 Merchant Guild Ranks & 3 Permanent Bazaar Milestones (clean Lv.1 baseline)
 *
 * Zero-build UMD/IIFE module — Save Schema v7 compatible (additive backfill).
 */
(function (root) {
  'use strict';

  function createRng(seed) {
    let s = (Number(seed) || 4242) >>> 0;
    if (s === 0) s = 0x9e3779b9;
    return function nextRand() {
      s = (s + 0x6d2b79f5) >>> 0;
      let t = Math.imul(s ^ (s >>> 15), 1 | s);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  const TRADE_POSTS = [
    {
      id: 'post_domina',
      name: 'Domina Market',
      icon: '🏪',
      host: 'Niccolo',
      color: '#ffd43b',
      bgImage: 'assets/backgrounds/cinder_market.jpg',
      specialtyIds: ['good_rabite_silk', 'good_teapo_blend'],
      demandIds: ['good_ulkan_ingot', 'good_starlight_ink'],
      desc: 'Bustling cobblestone stalls where Niccolo hawks textiles, teas & gossip.',
    },
    {
      id: 'post_geo',
      name: 'Geo Silk Exchange',
      icon: '🏛',
      host: 'Mark',
      color: '#74c0fc',
      bgImage: 'assets/backgrounds/celestial_observatory.jpg',
      specialtyIds: ['good_starlight_ink', 'good_prism_glass'],
      demandIds: ['good_coral_spice', 'good_rabite_silk'],
      desc: 'Palace-quarter guild hall prized for arcane inks & cut prism-glass.',
    },
    {
      id: 'post_polpota',
      name: 'Polpota Spice Wharf',
      icon: '⚓',
      host: 'Teapo',
      color: '#63e6be',
      bgImage: 'assets/backgrounds/polpota_harbor.jpg',
      specialtyIds: ['good_coral_spice', 'good_pearl_nacre'],
      demandIds: ['good_teapo_blend', 'good_dwarven_ale'],
      desc: 'Breezy resort harbor trading sun-cured coral spices & luminous nacre.',
    },
    {
      id: 'post_ulkan',
      name: 'Ulkan Ore Guild',
      icon: '⚒',
      host: 'Niccolo & Watts',
      color: '#ff922b',
      bgImage: 'assets/backgrounds/ulkan_crystal_mines.jpg',
      specialtyIds: ['good_ulkan_ingot', 'good_dwarven_ale'],
      demandIds: ['good_prism_glass', 'good_pearl_nacre'],
      desc: 'Subterranean smelters exporting heavy ingots & spiced Dwarven brew.',
    },
  ];

  const POST_BY_ID = Object.fromEntries(TRADE_POSTS.map((p) => [p.id, p]));

  const TRADE_GOODS = [
    { id: 'good_rabite_silk',   name: 'Rabite Velvet Bolt',  icon: '🧶', basePrice: 24, originPost: 'post_domina',  desc: 'Soft Domina loomwork prized by Geo tailors.' },
    { id: 'good_teapo_blend',   name: "Teapo's Mana Blend",  icon: '🍵', basePrice: 30, originPost: 'post_domina',  desc: 'Fragrant steeped leaves beloved at Polpota resorts.' },
    { id: 'good_starlight_ink', name: 'Starlight Scribe Ink',icon: '🖋', basePrice: 44, originPost: 'post_geo',     desc: 'Iridescent Geo academy ink sought in Domina.' },
    { id: 'good_prism_glass',   name: 'Prism-Cut Lens',      icon: '🔷', basePrice: 56, originPost: 'post_geo',     desc: 'Precision optical crystal coveted by Ulkan miners.' },
    { id: 'good_coral_spice',   name: 'Polpota Coral Spice', icon: '🌶', basePrice: 36, originPost: 'post_polpota', desc: 'Aromatic sea-salt spice prized in Geo kitchens.' },
    { id: 'good_pearl_nacre',   name: 'Tidal Pearl Nacre',   icon: '🦪', basePrice: 64, originPost: 'post_polpota', desc: 'Gleaming harbor shells inlaid onto Dwarven helms.' },
    { id: 'good_ulkan_ingot',   name: 'Ulkan Mythril Ingot', icon: '🪙', basePrice: 52, originPost: 'post_ulkan',   desc: 'Pure stamped bullion eagerly bought in Domina.' },
    { id: 'good_dwarven_ale',   name: 'Spiced Dwarven Cask', icon: '🍺', basePrice: 38, originPost: 'post_ulkan',   desc: 'Fiery subterranean cask fetching top Lucre at Polpota.' },
  ];

  const GOOD_BY_ID = Object.fromEntries(TRADE_GOODS.map((g) => [g.id, g]));

  const CURIOSITY_LOTS = [
    {
      id: 'lot_domina_crate',
      name: "Niccolo's Mystery Trunk",
      icon: '🧳',
      npc: 'Niccolo',
      fairValue: 55,
      materialId: 'moss_fiber',
      materialQty: 2,
      essence: 1,
      spiritCoins: 0,
      marks: 10,
      rep: 14,
      quote: 'Niccolo: "Finest crate this side of Domina! No peeking until we shake paws!"',
    },
    {
      id: 'lot_ember_coffer',
      name: 'Cinder Forge Coffer',
      icon: '🔥',
      npc: 'Mark',
      fairValue: 75,
      materialId: 'cinder_shard',
      materialQty: 2,
      essence: 1,
      spiritCoins: 0,
      marks: 14,
      rep: 18,
      quote: 'Mark: "Warm to the touch — straight from the Ulkan furnace barges!"',
    },
    {
      id: 'lot_teapo_amphora',
      name: "Teapo's Moon-Dew Amphora",
      icon: '🏺',
      npc: 'Teapo',
      fairValue: 90,
      materialId: 'moon_dew',
      materialQty: 2,
      essence: 2,
      spiritCoins: 1,
      marks: 18,
      rep: 24,
      quote: 'Teapo: "Steeped under a full Lumina crescent — name a polite price, dearie!"',
    },
    {
      id: 'lot_clockwork_box',
      name: 'Junkyard Automaton Lockbox',
      icon: '⚙',
      npc: 'Niccolo',
      fairValue: 110,
      materialId: 'clockwork_gear',
      materialQty: 2,
      essence: 2,
      spiritCoins: 1,
      marks: 22,
      rep: 28,
      quote: 'Niccolo: "Hear that ticking? Pure antique clockwork — definitely not a mimic!"',
    },
    {
      id: 'lot_wyrm_reliquary',
      name: 'Draconic Scale Reliquary',
      icon: '🐉',
      npc: 'Mark',
      fairValue: 135,
      materialId: 'dragon_scale',
      materialQty: 2,
      essence: 2,
      spiritCoins: 1,
      marks: 26,
      rep: 34,
      quote: 'Mark: "Shed in the peaks above Norn — even the Emperor\'s scouts bid on this!"',
    },
    {
      id: 'lot_celestial_vault',
      name: "Teapo's Star-Quartz Satchel",
      icon: '🌟',
      npc: 'Teapo',
      fairValue: 160,
      materialId: 'star_quartz',
      materialQty: 2,
      essence: 3,
      spiritCoins: 2,
      marks: 32,
      rep: 42,
      quote: 'Teapo: "A treasure worthy of the Grand Bazaar Sovereign — care to haggle?"',
    },
  ];

  const LOT_BY_ID = Object.fromEntries(CURIOSITY_LOTS.map((l) => [l.id, l]));

  const SIGNET_RANK_MULT = { 1: 1.0, 2: 1.5, 3: 2.1 };

  /**
   * 6 Equippable & Upgradeable Golden Merchant Signets (Rank I -> II -> III).
   */
  const MERCHANT_SIGNETS = [
    {
      id: 'signet_lucky_coin',
      name: "Niccolo's Lucky Coin",
      icon: '🪙',
      color: '#ffd43b',
      element: 'gold',
      minRep: 0,
      buyCost: { marks: 12, gold: 45, essence: 0 },
      upgrade2: { marks: 24, gold: 90, essence: 0 },
      upgrade3: { marks: 48, gold: 170, essence: 2 },
      procName: 'Golden Coin-Spiral',
      procKind: 'coin_spiral',
      procMult: 1.35,
      procGoldBonus: 14,
      procCd: 8.0,
      baseBonuses: { atkBonus: 4, critBonus: 0.04, lootBonusPct: 14 },
      desc: 'Crits/Heavies/Kills unleash a Golden Coin-Spiral burst showering bonus Lucre.',
    },
    {
      id: 'signet_velvet_ledger',
      name: 'Domina Velvet Ledger',
      icon: '📜',
      color: '#69db7c',
      element: 'wood',
      minRep: 20,
      buyCost: { marks: 18, gold: 65, essence: 0 },
      upgrade2: { marks: 32, gold: 120, essence: 0 },
      upgrade3: { marks: 58, gold: 210, essence: 2 },
      procName: 'Merchant Tonic Dividend',
      procKind: 'tonic_dividend',
      procMult: 1.25,
      procHealPct: 0.10,
      procStGain: 14,
      procCd: 8.0,
      baseBonuses: { hpBonus: 24, defBonus: 3, stMultBonus: 0.07, lootBonusPct: 10 },
      desc: 'Crits/Heavies/Kills trigger a soothing Ledger Burst mending HP & charging ST.',
    },
    {
      id: 'signet_sapphire_seal',
      name: 'Geo Sapphire Seal',
      icon: '💎',
      color: '#4dabf7',
      element: 'water',
      minRep: 45,
      buyCost: { marks: 24, gold: 85, essence: 0 },
      upgrade2: { marks: 40, gold: 150, essence: 0 },
      upgrade3: { marks: 68, gold: 240, essence: 3 },
      procName: 'Frost-Bullion Cascade',
      procKind: 'sapphire_chill',
      procMult: 1.5,
      procStGain: 18,
      procCd: 8.0,
      baseBonuses: { atkBonus: 5, stMultBonus: 0.09, instBonus: 4, critBonus: 0.03 },
      desc: 'Crits/Heavies/Kills scatter chilled Sapphire shards freezing foes & boosting ST.',
    },
    {
      id: 'signet_pearl_compass',
      name: 'Polpota Pearl Compass',
      icon: '🦪',
      color: '#63e6be',
      element: 'wind',
      minRep: 75,
      buyCost: { marks: 30, gold: 110, essence: 0 },
      upgrade2: { marks: 48, gold: 180, essence: 0 },
      upgrade3: { marks: 78, gold: 280, essence: 3 },
      procName: 'Tradewind Surge',
      procKind: 'pearl_surge',
      procMult: 1.55,
      procStGain: 15,
      procGoldBonus: 12,
      procCd: 7.5,
      baseBonuses: { atkBonus: 6, critBonus: 0.05, lootBonusPct: 16, bossDmgPct: 6 },
      desc: 'Crits/Heavies/Kills whip up a wide Harbor Tradewind blasting foes & dropping Gold.',
    },
    {
      id: 'signet_bullion_crest',
      name: 'Ulkan Bullion Crest',
      icon: '🔥',
      color: '#ff922b',
      element: 'fire',
      minRep: 110,
      buyCost: { marks: 36, gold: 135, essence: 0 },
      upgrade2: { marks: 56, gold: 210, essence: 0 },
      upgrade3: { marks: 88, gold: 320, essence: 3 },
      procName: 'Molten Bullion Nova',
      procKind: 'bullion_nova',
      procMult: 1.75,
      procStagger: 26,
      procCd: 8.0,
      baseBonuses: { atkBonus: 7, defBonus: 3, bossDmgPct: 11, staggerBonusPct: 12 },
      desc: 'Crits/Heavies/Kills detonate a Molten Bullion Nova inflicting Burn & Boss Stagger.',
    },
    {
      id: 'signet_royal_brooch',
      name: "Teapo's Royal Crown-Brooch",
      icon: '👑',
      color: '#e599f7',
      element: 'light',
      minRep: 160,
      buyCost: { marks: 45, gold: 165, essence: 1 },
      upgrade2: { marks: 68, gold: 260, essence: 2 },
      upgrade3: { marks: 105, gold: 380, essence: 4 },
      procName: 'Sovereign Jackpot Finale',
      procKind: 'sovereign_jackpot',
      procMult: 1.9,
      procStagger: 30,
      procHealPct: 0.09,
      procGoldBonus: 22,
      procCd: 8.0,
      baseBonuses: { atkBonus: 8, hpBonus: 28, critBonus: 0.05, bossDmgPct: 14, lootBonusPct: 20 },
      desc: 'Crits/Heavies/Kills unleash the Grand Bazaar Jackpot — massive Boss Break, Heal & Lucre!',
    },
  ];

  const SIGNET_BY_ID = Object.fromEntries(MERCHANT_SIGNETS.map((s) => [s.id, s]));

  const GUILD_RANKS = [
    {
      id: 'guild_peddler',
      rank: 1,
      minRep: 0,
      cargoCap: 6,
      title: 'Roadside Peddler',
      icon: '🎒',
      color: '#a9e34b',
      banter: 'Niccolo: "Buy cheap at the source, sell high on a Boom! Even a Rabite can follow that!"',
    },
    {
      id: 'guild_factor',
      rank: 2,
      minRep: 40,
      cargoCap: 10,
      title: 'Caravan Factor',
      icon: '🐫',
      color: '#4dabf7',
      banter: 'Mark: "Your wagons are turning heads across Geo and Domina — 10-crate capacity unlocked!"',
    },
    {
      id: 'guild_appraiser',
      rank: 3,
      minRep: 100,
      cargoCap: 15,
      title: 'Grand Appraiser',
      icon: '⚖️',
      color: '#ffd43b',
      banter: 'Teapo: "Sharp eyes and polite manners! Fifteen crates and prime Curiosity Lots await."',
    },
    {
      id: 'guild_sovereign',
      rank: 4,
      minRep: 180,
      cargoCap: 22,
      title: 'Sovereign of Lucre',
      icon: '👑',
      color: '#e599f7',
      banter: 'Niccolo: "Whoa!! You out-bargained ME?! The Grand Bazaar salutes its Sovereign of Lucre!"',
    },
  ];

  const BAZAAR_MILESTONES = [
    {
      id: 'baz_ms_caravan',
      name: 'Four-Town Caravan Master',
      icon: '🐫',
      reqProfitGold: 120,
      reqDealsSealed: 0,
      reqSignetsOwned: 0,
      bonuses: { atkBonus: 4, hpBonus: 16, lootBonusPct: 10 },
      desc: 'Earn 120+ total trade profit Gold -> +4 ATK, +16 HP & +10% Loot/Gold.',
    },
    {
      id: 'baz_ms_haggler',
      name: "Niccolo's Rival Appraiser",
      icon: '⚖️',
      reqProfitGold: 0,
      reqDealsSealed: 4,
      reqSignetsOwned: 0,
      bonuses: { atkBonus: 6, defBonus: 3, critBonus: 0.04, stMultBonus: 0.05 },
      desc: 'Seal 4+ Curiosity Haggling deals -> +6 ATK, +3 DEF, +4% Crit & +5% ST Charge.',
    },
    {
      id: 'baz_ms_sovereign',
      name: 'Guild Treasury Sovereign',
      icon: '👑',
      reqProfitGold: 0,
      reqDealsSealed: 0,
      reqSignetsOwned: 4,
      bonuses: { atkBonus: 7, bossDmgPct: 12, staggerBonusPct: 10, lootBonusPct: 16 },
      desc: 'Acquire 4+ Golden Merchant Signets -> +7 ATK, +12% Boss DMG, +10% Stagger & +16% Loot.',
    },
  ];

  function createDefaultBazaarState() {
    return {
      currentPostId: 'post_domina',
      cycle: 1,
      reputation: 0,
      marks: 0,
      totalProfitGold: 0,
      totalTrades: 0,
      dealsSealed: 0,
      sRankBargains: 0,
      totalProcs: 0,
      cargo: {},            // { goodId: { qty, avgCost } }
      signetRanks: {},      // { signetId: 1 | 2 | 3 }
      equippedSignetId: null,
      history: [],
    };
  }

  function ensureBazaarState(state) {
    if (!state || typeof state !== 'object') return createDefaultBazaarState();
    const def = createDefaultBazaarState();
    if (!state.niccoloBazaar || typeof state.niccoloBazaar !== 'object') {
      state.niccoloBazaar = def;
      return state.niccoloBazaar;
    }
    const b = state.niccoloBazaar;
    if (!b.currentPostId || !POST_BY_ID[b.currentPostId]) b.currentPostId = 'post_domina';
    if (typeof b.cycle !== 'number' || !Number.isFinite(b.cycle) || b.cycle < 1) b.cycle = 1;
    if (typeof b.reputation !== 'number' || b.reputation < 0) b.reputation = 0;
    if (typeof b.marks !== 'number' || b.marks < 0) b.marks = 0;
    if (typeof b.totalProfitGold !== 'number' || !Number.isFinite(b.totalProfitGold)) b.totalProfitGold = 0;
    if (typeof b.totalTrades !== 'number' || b.totalTrades < 0) b.totalTrades = 0;
    if (typeof b.dealsSealed !== 'number' || b.dealsSealed < 0) b.dealsSealed = 0;
    if (typeof b.sRankBargains !== 'number' || b.sRankBargains < 0) b.sRankBargains = 0;
    if (typeof b.totalProcs !== 'number' || b.totalProcs < 0) b.totalProcs = 0;
    if (!b.cargo || typeof b.cargo !== 'object') b.cargo = {};
    for (const gid of Object.keys(b.cargo)) {
      const entry = b.cargo[gid];
      if (!GOOD_BY_ID[gid] || !entry || typeof entry.qty !== 'number' || entry.qty <= 0) {
        delete b.cargo[gid];
      }
    }
    if (!b.signetRanks || typeof b.signetRanks !== 'object') b.signetRanks = {};
    for (const sid of Object.keys(b.signetRanks)) {
      if (!SIGNET_BY_ID[sid]) {
        delete b.signetRanks[sid];
      } else {
        const r = Math.floor(Number(b.signetRanks[sid]) || 0);
        if (r < 1) delete b.signetRanks[sid];
        else b.signetRanks[sid] = Math.min(3, r);
      }
    }
    if (b.equippedSignetId && (!SIGNET_BY_ID[b.equippedSignetId] || !b.signetRanks[b.equippedSignetId])) {
      b.equippedSignetId = null;
    }
    if (!Array.isArray(b.history)) b.history = [];
    return b;
  }

  function getGuildRank(state) {
    const b = ensureBazaarState(state);
    let cur = GUILD_RANKS[0];
    for (const r of GUILD_RANKS) {
      if (b.reputation >= r.minRep) cur = r;
    }
    return cur;
  }

  function getCargoUsed(state) {
    const b = ensureBazaarState(state);
    let sum = 0;
    for (const gid of Object.keys(b.cargo)) {
      sum += Math.max(0, Math.floor((b.cargo[gid] && b.cargo[gid].qty) || 0));
    }
    return sum;
  }

  /**
   * Deterministic market price table for a given post and cycle, plus next-cycle Boom Rumor.
   */
  function getMarketSnapshot(state, postIdOverride, cycleOverride) {
    const b = ensureBazaarState(state);
    const postId = postIdOverride && POST_BY_ID[postIdOverride] ? postIdOverride : b.currentPostId;
    const cycle = cycleOverride != null ? Math.max(1, Math.floor(cycleOverride)) : b.cycle;
    const post = POST_BY_ID[postId] || TRADE_POSTS[0];
    const postIdx = TRADE_POSTS.findIndex((p) => p.id === post.id);
    const rng = createRng(cycle * 8191 + postIdx * 1301 + 77);

    // Pick 1 Boom good (high price) and 1 Glut good (cheap bargain) at this post
    const boomIdx = Math.floor(rng() * TRADE_GOODS.length);
    let glutIdx = Math.floor(rng() * TRADE_GOODS.length);
    if (glutIdx === boomIdx) glutIdx = (boomIdx + 3) % TRADE_GOODS.length;

    const listings = TRADE_GOODS.map((g, i) => {
      let mult = 0.94 + rng() * 0.14;
      let trend = 'steady'; // 'boom' | 'glut' | 'steady'
      if (post.specialtyIds.includes(g.id)) mult *= 0.78;
      if (post.demandIds.includes(g.id)) mult *= 1.24;
      if (i === boomIdx) {
        mult *= 1.32;
        trend = 'boom';
      } else if (i === glutIdx) {
        mult *= 0.74;
        trend = 'glut';
      }
      const price = Math.max(8, Math.round(g.basePrice * mult));
      const held = (b.cargo[g.id] && b.cargo[g.id].qty) || 0;
      const avgCost = (b.cargo[g.id] && b.cargo[g.id].avgCost) || 0;
      return {
        good: g,
        price,
        trend,
        isSpecialty: post.specialtyIds.includes(g.id),
        isDemand: post.demandIds.includes(g.id),
        held,
        avgCost,
      };
    });

    // Next-cycle rumor hint (points player toward next cycle's Boom at another town!)
    const nextPostIdx = (postIdx + 1 + (cycle % 3)) % TRADE_POSTS.length;
    const rumorPost = TRADE_POSTS[nextPostIdx];
    const rumorRng = createRng((cycle + 1) * 8191 + nextPostIdx * 1301 + 77);
    const rumorGood = TRADE_GOODS[Math.floor(rumorRng() * TRADE_GOODS.length)];

    return {
      post,
      cycle,
      listings,
      rumor: {
        postId: rumorPost.id,
        postName: rumorPost.name,
        goodId: rumorGood.id,
        goodName: rumorGood.name,
        goodIcon: rumorGood.icon,
        text: `Rumor: ${rumorGood.icon} ${rumorGood.name} is surging at ${rumorPost.name} next cycle!`,
      },
    };
  }

  function travelToTradePost(state, postId) {
    const b = ensureBazaarState(state);
    const post = POST_BY_ID[postId];
    if (!post) return { ok: false, reason: 'Unknown Fa\'Diel Trade Post.' };
    b.currentPostId = post.id;
    b.cycle += 1;
    return { ok: true, post, cycle: b.cycle, market: getMarketSnapshot(state) };
  }

  function buyTradeGood(state, goodId, qty = 1) {
    const b = ensureBazaarState(state);
    const count = Math.max(1, Math.floor(Number(qty) || 1));
    const snap = getMarketSnapshot(state);
    const listing = snap.listings.find((l) => l.good.id === goodId);
    if (!listing) return { ok: false, reason: 'Trade good not available here.' };

    const rank = getGuildRank(state);
    const used = getCargoUsed(state);
    if (used + count > rank.cargoCap) {
      return { ok: false, reason: `Caravan hold full (${used}/${rank.cargoCap} crates). Sell cargo or raise Guild Rank!` };
    }
    const totalCost = listing.price * count;
    if ((state.gold || 0) < totalCost) {
      return { ok: false, reason: `Need ${totalCost}G (have ${state.gold || 0}G).` };
    }

    state.gold -= totalCost;
    const prev = b.cargo[goodId] || { qty: 0, avgCost: 0 };
    const newQty = prev.qty + count;
    const newAvg = Math.round(((prev.avgCost * prev.qty) + totalCost) / newQty);
    b.cargo[goodId] = { qty: newQty, avgCost: newAvg };
    b.totalTrades += 1;
    return { ok: true, good: listing.good, qty: count, totalCost, unitPrice: listing.price };
  }

  function sellTradeGood(state, goodId, qty = 1) {
    const b = ensureBazaarState(state);
    const prev = b.cargo[goodId];
    if (!prev || prev.qty <= 0) return { ok: false, reason: 'You do not hold any crates of this good.' };
    const count = Math.min(prev.qty, Math.max(1, Math.floor(Number(qty) || 1)));
    const snap = getMarketSnapshot(state);
    const listing = snap.listings.find((l) => l.good.id === goodId);
    if (!listing) return { ok: false, reason: 'Good cannot be sold here.' };

    const revenue = listing.price * count;
    const profit = (listing.price - (prev.avgCost || listing.price)) * count;
    state.gold = (state.gold || 0) + revenue;
    prev.qty -= count;
    if (prev.qty <= 0) delete b.cargo[goodId];

    let marksEarned = 1;
    let repEarned = 2;
    if (profit > 0) {
      b.totalProfitGold += profit;
      marksEarned = Math.max(2, Math.min(18, Math.round(profit / 8) + 2));
      repEarned = Math.max(3, Math.min(20, Math.round(profit / 6) + 3));
    }
    b.marks += marksEarned;
    b.reputation += repEarned;
    b.totalTrades += 1;

    b.history.unshift({
      kind: 'trade',
      label: `Sold ${count}× ${listing.good.name} at ${snap.post.name}`,
      profit,
      marksEarned,
      revenue,
    });
    if (b.history.length > 14) b.history.length = 14;

    return {
      ok: true,
      good: listing.good,
      qty: count,
      revenue,
      profit,
      marksEarned,
      repEarned,
      rank: getGuildRank(state),
    };
  }

  /**
   * Start an interactive 3-Round Patience Haggling & Appraisal session over a Curiosity Lot.
   */
  function startHaggleSession(state, lotIdOverride, seedOverride) {
    const b = ensureBazaarState(state);
    const seed = seedOverride != null ? Number(seedOverride) : (b.cycle * 3571 + b.dealsSealed * 997 + (Date.now() % 9973));
    const rng = createRng(seed);
    let lot = lotIdOverride && LOT_BY_ID[lotIdOverride] ? LOT_BY_ID[lotIdOverride] : null;
    if (!lot) {
      const rank = getGuildRank(state);
      const maxIdx = Math.min(CURIOSITY_LOTS.length, 2 + rank.rank);
      lot = CURIOSITY_LOTS[Math.floor(rng() * maxIdx)];
    }

    const askMult = 1.18 + rng() * 0.14; // Starts ~118%-132% of fair value
    const askPrice = Math.max(18, Math.round(lot.fairValue * askMult));
    const floorPrice = Math.max(12, Math.round(lot.fairValue * 0.58));

    const session = {
      id: `haggle_${lot.id}_${seed}`,
      lotId: lot.id,
      lot,
      askPrice,
      currentPrice: askPrice,
      floorPrice,
      patience: 100,
      roundsLeft: 3,
      appraised: false,
      charmed: false,
      status: 'active', // 'active' | 'sealed' | 'walked'
      log: [lot.quote],
      outcome: null,
    };
    return { ok: true, session };
  }

  /**
   * Execute a Haggling tactic: 'appraise' | 'charm' | 'hardball' | 'seal'
   */
  function performHaggleAction(state, session, action) {
    const b = ensureBazaarState(state);
    if (!session || session.status !== 'active') {
      return { ok: false, reason: 'Negotiation has already concluded.' };
    }

    const clampPrice = (p) => Math.max(session.floorPrice, Math.round(p));

    if (action === 'appraise') {
      if (session.appraised) return { ok: false, reason: 'You already appraised this Curiosity Lot!' };
      session.appraised = true;
      session.currentPrice = clampPrice(session.currentPrice * 0.85);
      session.patience = Math.max(0, session.patience - 20);
      session.roundsLeft = Math.max(0, session.roundsLeft - 1);
      session.log.unshift(`🔍 Appraised! True Fair Value is ${session.lot.fairValue}G (contains ${session.lot.materialQty}× ${session.lot.materialId.replace('_', ' ')}). Price -> ${session.currentPrice}G.`);
    } else if (action === 'charm') {
      if (session.charmed) return { ok: false, reason: 'Flattery only works once per deal!' };
      session.charmed = true;
      session.currentPrice = clampPrice(session.currentPrice * 0.90);
      session.patience = Math.min(100, session.patience + 20);
      session.roundsLeft = Math.max(0, session.roundsLeft - 1);
      session.log.unshift(`🍵 Charmed ${session.lot.npc}! Patience restored to ${session.patience}% & price trimmed to ${session.currentPrice}G.`);
    } else if (action === 'hardball') {
      session.currentPrice = clampPrice(session.currentPrice * 0.72);
      session.patience = Math.max(0, session.patience - 40);
      session.roundsLeft = Math.max(0, session.roundsLeft - 1);
      session.log.unshift(`⚖️ Hardball counter-offer! Price slashed to ${session.currentPrice}G (Patience: ${session.patience}%).`);
    } else if (action === 'seal') {
      if ((state.gold || 0) < session.currentPrice) {
        return { ok: false, reason: `Need ${session.currentPrice}G to seal this deal (have ${state.gold || 0}G).` };
      }
      state.gold -= session.currentPrice;
      const savings = session.lot.fairValue - session.currentPrice;
      const grade = session.currentPrice <= Math.round(session.lot.fairValue * 0.82)
        ? 'S'
        : session.currentPrice <= session.lot.fairValue
          ? 'A'
          : 'B';
      const gradeMult = grade === 'S' ? 1.45 : grade === 'A' ? 1.2 : 1.0;
      const marksEarned = Math.round(session.lot.marks * gradeMult);
      const repEarned = Math.round(session.lot.rep * gradeMult);

      // Grant authentic Fa'Diel Forge Materials, Essence & Spirit Coins
      if (!state.materials || typeof state.materials !== 'object') state.materials = {};
      state.materials[session.lot.materialId] = (state.materials[session.lot.materialId] || 0) + session.lot.materialQty;
      state.manaEssence = (state.manaEssence || 0) + (session.lot.essence || 1);
      const coinsEarned = (session.lot.spiritCoins || 0) + (grade === 'S' ? 1 : 0);
      if (coinsEarned > 0) {
        state.spiritCoins = (state.spiritCoins || 0) + coinsEarned;
      }

      b.marks += marksEarned;
      b.reputation += repEarned;
      b.dealsSealed += 1;
      if (grade === 'S') b.sRankBargains += 1;
      if (savings > 0) b.totalProfitGold += savings;

      session.status = 'sealed';
      session.outcome = {
        grade,
        paidGold: session.currentPrice,
        savings,
        materialId: session.lot.materialId,
        materialQty: session.lot.materialQty,
        essenceEarned: session.lot.essence || 1,
        spiritCoinsEarned: coinsEarned,
        marksEarned,
        repEarned,
      };
      session.log.unshift(`🤝 Deal Sealed (${grade}-Rank Bargain)! Paid ${session.currentPrice}G · +${marksEarned} Marks · +${session.lot.materialQty} ${session.lot.materialId}.`);

      b.history.unshift({
        kind: 'haggle',
        label: `${grade}-Rank Deal: ${session.lot.name}`,
        profit: savings,
        marksEarned,
        revenue: session.currentPrice,
      });
      if (b.history.length > 14) b.history.length = 14;
      return { ok: true, session, outcome: session.outcome };
    } else {
      return { ok: false, reason: 'Unknown haggling tactic.' };
    }

    if (session.patience <= 0) {
      session.status = 'walked';
      session.log.unshift(`💨 ${session.lot.npc} lost patience and packed up the stall! Start a fresh negotiation.`);
      return { ok: true, session, walked: true };
    }

    return { ok: true, session, walked: false };
  }

  function acquireOrUpgradeSignet(state, signetId) {
    const b = ensureBazaarState(state);
    const sig = SIGNET_BY_ID[signetId];
    if (!sig) return { ok: false, reason: 'Unknown Merchant Signet.' };
    const curRank = b.signetRanks[signetId] || 0;
    if (curRank >= 3) return { ok: false, reason: `${sig.name} is already Rank III (Sovereign).` };

    if (curRank === 0 && b.reputation < sig.minRep) {
      return { ok: false, reason: `Requires ${sig.minRep} Bazaar Reputation (have ${b.reputation}).` };
    }

    const nextRank = curRank + 1;
    const cost = nextRank === 1 ? sig.buyCost : nextRank === 2 ? sig.upgrade2 : sig.upgrade3;
    if (b.marks < cost.marks) {
      return { ok: false, reason: `Need ${cost.marks} Merchant Marks (have ${b.marks}).` };
    }
    if ((state.gold || 0) < cost.gold) {
      return { ok: false, reason: `Need ${cost.gold}G (have ${state.gold || 0}G).` };
    }
    if ((cost.essence || 0) > 0 && (state.manaEssence || 0) < cost.essence) {
      return { ok: false, reason: `Need ${cost.essence} Mana Essence (have ${state.manaEssence || 0}).` };
    }

    b.marks -= cost.marks;
    state.gold -= cost.gold;
    if (cost.essence) state.manaEssence -= cost.essence;
    b.signetRanks[signetId] = nextRank;
    if (!b.equippedSignetId) {
      b.equippedSignetId = signetId;
    }

    return { ok: true, signet: sig, rank: nextRank, cost };
  }

  function equipMerchantSignet(state, signetId) {
    const b = ensureBazaarState(state);
    if (!signetId) {
      b.equippedSignetId = null;
      return { ok: true, equippedSignetId: null };
    }
    const sig = SIGNET_BY_ID[signetId];
    if (!sig) return { ok: false, reason: 'Unknown Merchant Signet.' };
    if (!b.signetRanks[signetId]) {
      return { ok: false, reason: `Acquire ${sig.name} from the Guild Vault first.` };
    }
    b.equippedSignetId = signetId;
    return { ok: true, equippedSignetId: signetId, signet: sig, rank: b.signetRanks[signetId] };
  }

  function getScaledSignetBonuses(signetId, rank) {
    const sig = SIGNET_BY_ID[signetId];
    if (!sig || !rank || rank < 1) return {};
    const mult = SIGNET_RANK_MULT[Math.min(3, Math.max(1, rank))] || 1.0;
    const base = sig.baseBonuses || {};
    const out = {};
    if (base.atkBonus) out.atkBonus = Math.round(base.atkBonus * mult);
    if (base.defBonus) out.defBonus = Math.round(base.defBonus * mult);
    if (base.hpBonus) out.hpBonus = Math.round(base.hpBonus * mult);
    if (base.critBonus) out.critBonus = Number((base.critBonus * mult).toFixed(3));
    if (base.stMultBonus) out.stMultBonus = Number((base.stMultBonus * mult).toFixed(3));
    if (base.bossDmgPct) out.bossDmgPct = Math.round(base.bossDmgPct * mult);
    if (base.lootBonusPct) out.lootBonusPct = Math.round(base.lootBonusPct * mult);
    if (base.staggerBonusPct) out.staggerBonusPct = Math.round(base.staggerBonusPct * mult);
    if (base.instBonus) out.instBonus = Math.round(base.instBonus * mult);
    return out;
  }

  function getUnlockedMilestones(state) {
    const b = ensureBazaarState(state);
    const ownedCount = Object.keys(b.signetRanks).length;
    return BAZAAR_MILESTONES.filter((m) => {
      if (m.reqProfitGold > 0 && b.totalProfitGold >= m.reqProfitGold) return true;
      if (m.reqDealsSealed > 0 && b.dealsSealed >= m.reqDealsSealed) return true;
      if (m.reqSignetsOwned > 0 && ownedCount >= m.reqSignetsOwned) return true;
      return false;
    });
  }

  /**
   * Combined Hero combat bonuses & live 2.5D Signet profile (clean Lv.1 baseline).
   */
  function getBazaarCombatBonuses(state) {
    const b = ensureBazaarState(state);
    const bonuses = {
      atkBonus: 0,
      defBonus: 0,
      hpBonus: 0,
      critBonus: 0,
      stMultBonus: 0,
      bossDmgPct: 0,
      lootBonusPct: 0,
      staggerBonusPct: 0,
      instBonus: 0,
      activeSignet: null,
      milestonesUnlocked: [],
      rank: getGuildRank(state),
    };

    const addMap = (m) => {
      if (!m) return;
      bonuses.atkBonus += m.atkBonus || 0;
      bonuses.defBonus += m.defBonus || 0;
      bonuses.hpBonus += m.hpBonus || 0;
      bonuses.critBonus = Number((bonuses.critBonus + (m.critBonus || 0)).toFixed(3));
      bonuses.stMultBonus = Number((bonuses.stMultBonus + (m.stMultBonus || 0)).toFixed(3));
      bonuses.bossDmgPct += m.bossDmgPct || 0;
      bonuses.lootBonusPct += m.lootBonusPct || 0;
      bonuses.staggerBonusPct += m.staggerBonusPct || 0;
      bonuses.instBonus += m.instBonus || 0;
    };

    const unlockedMs = getUnlockedMilestones(state);
    bonuses.milestonesUnlocked = unlockedMs.map((m) => m.id);
    for (const ms of unlockedMs) addMap(ms.bonuses);

    if (b.equippedSignetId && b.signetRanks[b.equippedSignetId]) {
      const rank = b.signetRanks[b.equippedSignetId];
      const sig = SIGNET_BY_ID[b.equippedSignetId];
      const mult = SIGNET_RANK_MULT[rank] || 1.0;
      addMap(getScaledSignetBonuses(sig.id, rank));
      bonuses.activeSignet = {
        id: sig.id,
        name: sig.name,
        icon: sig.icon,
        color: sig.color,
        element: sig.element,
        rank,
        procName: sig.procName,
        procKind: sig.procKind,
        procMult: Number((sig.procMult * mult).toFixed(2)),
        procHealPct: sig.procHealPct ? Number((sig.procHealPct * (1 + (rank - 1) * 0.4)).toFixed(3)) : 0,
        procStGain: sig.procStGain ? Math.round(sig.procStGain * mult) : 0,
        procStagger: sig.procStagger ? Math.round(sig.procStagger * mult) : 0,
        procGoldBonus: sig.procGoldBonus ? Math.round(sig.procGoldBonus * mult) : 0,
        procCd: sig.procCd || 8.0,
      };
    }

    return bonuses;
  }

  function summarizeBazaar(state) {
    const b = ensureBazaarState(state);
    const rank = getGuildRank(state);
    const unlockedMilestones = getUnlockedMilestones(state);
    const signetsOwnedCount = Object.keys(b.signetRanks).length;
    const equippedSignet = b.equippedSignetId ? SIGNET_BY_ID[b.equippedSignetId] : null;
    const equippedRank = equippedSignet ? (b.signetRanks[equippedSignet.id] || 1) : 0;
    let affordableSignets = 0;
    for (const s of MERCHANT_SIGNETS) {
      const r = b.signetRanks[s.id] || 0;
      if (r >= 3) continue;
      if (r === 0 && b.reputation < s.minRep) continue;
      const c = r === 0 ? s.buyCost : r === 1 ? s.upgrade2 : s.upgrade3;
      if (b.marks >= c.marks && (state.gold || 0) >= c.gold && (state.manaEssence || 0) >= (c.essence || 0)) {
        affordableSignets += 1;
      }
    }
    return {
      currentPostId: b.currentPostId,
      currentPost: POST_BY_ID[b.currentPostId] || TRADE_POSTS[0],
      cycle: b.cycle,
      reputation: b.reputation,
      marks: b.marks,
      totalProfitGold: b.totalProfitGold,
      totalTrades: b.totalTrades,
      dealsSealed: b.dealsSealed,
      sRankBargains: b.sRankBargains,
      totalProcs: b.totalProcs,
      cargoUsed: getCargoUsed(state),
      cargoCap: rank.cargoCap,
      rank,
      signetsOwnedCount,
      signetsTotal: MERCHANT_SIGNETS.length,
      affordableSignets,
      equippedSignet,
      equippedRank,
      unlockedMilestones,
      milestonesTotal: BAZAAR_MILESTONES.length,
      bonuses: getBazaarCombatBonuses(state),
      history: b.history,
    };
  }

  const NiccoloBazaar = {
    TRADE_POSTS,
    POST_BY_ID,
    TRADE_GOODS,
    GOOD_BY_ID,
    CURIOSITY_LOTS,
    LOT_BY_ID,
    MERCHANT_SIGNETS,
    SIGNET_BY_ID,
    SIGNET_RANK_MULT,
    GUILD_RANKS,
    BAZAAR_MILESTONES,
    createDefaultBazaarState,
    ensureBazaarState,
    getGuildRank,
    getCargoUsed,
    getMarketSnapshot,
    travelToTradePost,
    buyTradeGood,
    sellTradeGood,
    startHaggleSession,
    performHaggleAction,
    acquireOrUpgradeSignet,
    equipMerchantSignet,
    getScaledSignetBonuses,
    getUnlockedMilestones,
    getBazaarCombatBonuses,
    summarizeBazaar,
  };

  root.LOM = root.LOM || {};
  root.LOM.NiccoloBazaar = NiccoloBazaar;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = NiccoloBazaar;
  }
})(typeof window !== 'undefined' ? window : globalThis);
