/**
 * Ulkan Mines Crystal Quarry & 5x5 Subterranean Excavation — Legend of Mana–inspired strata digging.
 * 4 Progressive Depths (Copper -> Mythril -> Lorimar -> Adamantite), 16 Collectible Finds (8 Crystals,
 * 4 Ancient Fossils, 4 Mythic Cores), 3 Tactical Tools (Pickaxe, Sonar 3x3 Ping, Seismic Blast),
 * Structural Stability & Fault Veins, Motherlode Clear Bonus, 4 Equippable Watts' Dwarven Aspect Gems,
 * and 3 Master Miner Milestones (clean Lv.1 baseline).
 */
(function (root) {
  'use strict';

  const GRID_SIZE = 5;
  const GRID_CELLS = GRID_SIZE * GRID_SIZE; // 25 tiles

  const MINE_DEPTHS = [
    {
      id: 'depth_copper',
      tier: 1,
      name: 'Copper Gallery',
      icon: '⛏',
      color: '#d99252',
      bgImage: 'assets/backgrounds/ulkan_crystal_mines.jpg',
      unlockDigs: 0,
      permitGold: 0,
      findCount: 5,
      faultCount: 2,
      minHardness: 1,
      maxHardness: 2,
      yieldMult: 1.0,
      desc: 'Warm shallow seams tended by Watts. Free entry — rich in Copper, Pyrite & Amber.',
    },
    {
      id: 'depth_mythril',
      tier: 2,
      name: 'Mythril Cavern',
      icon: '💎',
      color: '#67c6e3',
      bgImage: 'assets/backgrounds/ulkan_crystal_mines.jpg',
      unlockDigs: 3,
      permitGold: 45,
      findCount: 6,
      faultCount: 3,
      minHardness: 1,
      maxHardness: 2,
      yieldMult: 1.35,
      desc: 'Echoing silver tunnels pulsing with Gnome mana. Unlocks at 3 completed digs.',
    },
    {
      id: 'depth_lorimar',
      tier: 3,
      name: 'Lorimar Frost-Vein',
      icon: '❄️',
      color: '#93c5fd',
      bgImage: 'assets/backgrounds/ulkan_crystal_mines.jpg',
      unlockDigs: 7,
      permitGold: 90,
      findCount: 6,
      faultCount: 3,
      minHardness: 2,
      maxHardness: 3,
      yieldMult: 1.75,
      desc: 'Glacial crystal vaults encasing Dragon fangs & Jumi cores. Unlocks at 7 completed digs.',
    },
    {
      id: 'depth_adamantite',
      tier: 4,
      name: 'Adamantite Abyss',
      icon: '🌟',
      color: '#f59e0b',
      bgImage: 'assets/backgrounds/ulkan_crystal_mines.jpg',
      unlockDigs: 12,
      permitGold: 150,
      findCount: 7,
      faultCount: 4,
      minHardness: 2,
      maxHardness: 3,
      yieldMult: 2.3,
      desc: 'Deepest heart of Ulkan beneath the Mana roots. Legendary Motherlode veins. Unlocks at 12 digs.',
    },
  ];

  const DEPTH_BY_ID = Object.fromEntries(MINE_DEPTHS.map((d) => [d.id, d]));

  const GEODE_CATALOG = [
    // 8 Ores & Crystals
    { id: 'find_copper_nugget',    name: 'Ulkan Copper Nugget',     kind: 'crystal', icon: '🪨', minTier: 1, rarity: 'Common', gold: 22,  oreDust: 1, spiritCoins: 0, materialId: 'moss_fiber',     color: '#d99252', lore: 'Malleable red-gold ore prized for apprentice tongs.' },
    { id: 'find_pyrite_spark',     name: 'Pyrite Ember Cluster',    kind: 'crystal', icon: '🔥', minTier: 1, rarity: 'Common', gold: 34,  oreDust: 2, spiritCoins: 0, materialId: 'cinder_shard',   color: '#fb923c', lore: 'Crackles with tiny Sala sparks when struck by steel.' },
    { id: 'find_gnome_basalt',     name: 'Gnome Basalt Slab',       kind: 'crystal', icon: '🗿', minTier: 1, rarity: 'Common', gold: 38,  oreDust: 2, spiritCoins: 0, materialId: 'moss_fiber',     color: '#a8a29e', lore: 'Dense hexagonal stone blessed by Gnome earth-singers.' },
    { id: 'find_mythril_vein',     name: 'Pure Mythril Ribbon',     kind: 'crystal', icon: '💠', minTier: 2, rarity: 'Rare',   gold: 58,  oreDust: 3, spiritCoins: 0, materialId: 'moon_dew',       color: '#67e8f9', lore: 'Feather-light silver vein that rings like a harp string.' },
    { id: 'find_silver_geode',     name: 'Moonlit Silver Geode',    kind: 'crystal', icon: '🌙', minTier: 2, rarity: 'Rare',   gold: 66,  oreDust: 3, spiritCoins: 0, materialId: 'moon_dew',       color: '#c4b5fd', lore: 'Hollow quartz sphere lined with shimmering lunar needles.' },
    { id: 'find_lorimar_ice',      name: 'Lorimar Frost-Quartz',    kind: 'crystal', icon: '❄️', minTier: 3, rarity: 'Rare',   gold: 92,  oreDust: 4, spiritCoins: 0, materialId: 'clockwork_gear', color: '#93c5fd', lore: 'Perpetually chilled crystal forged in ancient winter seams.' },
    { id: 'find_sunstone_prism',   name: 'Sunstone Mana Prism',     kind: 'crystal', icon: '☀️', minTier: 3, rarity: 'Epic',   gold: 104, oreDust: 4, spiritCoins: 0, materialId: 'star_quartz',    color: '#fde047', lore: 'Refracts stray Wisp light through dark cavern shafts.' },
    { id: 'find_adamantite_ore',   name: 'Abyssal Adamantite',      kind: 'crystal', icon: '⚜️', minTier: 4, rarity: 'Mythic', gold: 145, oreDust: 6, spiritCoins: 0, materialId: 'astral_gem',     color: '#f59e0b', lore: 'Indestructible golden alloy mined only at Ulkan abyssal depth.' },

    // 4 Ancient Fossils
    { id: 'find_rabite_amber',     name: 'Amber-Trapped Rabite',    kind: 'fossil',  icon: '🟡', minTier: 1, rarity: 'Rare',   gold: 48,  oreDust: 2, spiritCoins: 1, materialId: null,             color: '#facc15', lore: 'A prehistoric tuft of golden Rabite fur frozen in tree resin.' },
    { id: 'find_dwarven_seal',     name: "Watts' Elder Hammer-Seal",kind: 'fossil',  icon: '🔨', minTier: 2, rarity: 'Rare',   gold: 78,  oreDust: 3, spiritCoins: 1, materialId: 'clockwork_gear', color: '#eab308', lore: 'Ancient dwarven guild medallion stamped with twin anvils.' },
    { id: 'find_dragon_fang',      name: 'Petrified Aurelion Fang', kind: 'fossil',  icon: '🐉', minTier: 3, rarity: 'Epic',   gold: 118, oreDust: 5, spiritCoins: 1, materialId: 'dragon_scale',   color: '#f87171', lore: 'Shed millennia ago when the Wisdom Dragons slumbered below.' },
    { id: 'find_mana_root_fossil', name: 'Fossilized Mana Seed',    kind: 'fossil',  icon: '🌱', minTier: 4, rarity: 'Mythic', gold: 165, oreDust: 6, spiritCoins: 2, materialId: 'star_quartz',    color: '#4ade80', lore: 'Still hums faintly with the first song of the Mana Tree.' },

    // 4 Mythic Mana Cores
    { id: 'find_salamander_ruby',  name: "Sala's Volcanic Heart",   kind: 'mythic',  icon: '❤️‍🔥', minTier: 2, rarity: 'Epic',   gold: 95,  oreDust: 4, spiritCoins: 1, materialId: 'cinder_shard',   color: '#ef4444', lore: 'Crystallized ember pulsing with undying forge heat.' },
    { id: 'find_undine_sapphire',  name: 'Undine Abyssal Tear',     kind: 'mythic',  icon: '💧', minTier: 3, rarity: 'Epic',   gold: 130, oreDust: 5, spiritCoins: 1, materialId: 'moon_dew',       color: '#38bdf8', lore: 'Deep-aquifer sapphire holding a miniature ocean tide.' },
    { id: 'find_jumi_prism',       name: 'Dormant Jumi Star-Core',  kind: 'mythic',  icon: '🔮', minTier: 3, rarity: 'Mythic', gold: 155, oreDust: 6, spiritCoins: 2, materialId: 'astral_gem',     color: '#c084fc', lore: 'Radiant prismatic core humming in resonance with Elazul.' },
    { id: 'find_celestial_geode',  name: 'Ulkan Motherlode Heart',  kind: 'mythic',  icon: '✨', minTier: 4, rarity: 'Mythic', gold: 220, oreDust: 8, spiritCoins: 3, materialId: 'astral_gem',     color: '#fef08a', lore: 'Crown jewel of Ulkan Mines — a living constellation in stone.' },
  ];

  const GEODE_BY_ID = Object.fromEntries(GEODE_CATALOG.map((g) => [g.id, g]));

  const MINING_TOOLS = [
    {
      id: 'pickaxe',
      name: 'Pickaxe',
      icon: '⛏',
      stabilityCost: 8,
      desc: 'Chisel 1 tile (-1 rock layer, -8% stability). Careful precision.',
    },
    {
      id: 'sonar',
      name: 'Sonar Ping',
      icon: '📡',
      stabilityCost: 6,
      desc: 'Scan 3×3 zone (-6% stability). Reveals hidden Crystals & disarms Fault Veins!',
    },
    {
      id: 'seismic',
      name: 'Seismic Blast',
      icon: '💥',
      stabilityCost: 22,
      desc: 'Shatter 5-tile cross (-1 layer each, -22% stability). Watch out for unflagged Faults!',
    },
  ];

  const TOOL_BY_ID = Object.fromEntries(MINING_TOOLS.map((t) => [t.id, t]));

  const ASPECT_GEMS = [
    {
      id: 'gem_pyrite_ember',
      name: 'Pyrite Ember Aspect',
      icon: '🔥',
      color: '#fb923c',
      dustCost: 6,
      goldCost: 60,
      atkBonus: 6,
      defBonus: 0,
      hpBonus: 0,
      critBonus: 0,
      bossDmgPct: 12,
      staggerBonusPct: 10,
      lootBonusPct: 0,
      summary: '+6 ATK · +12% Boss DMG · +10% Stagger',
      lore: 'Tempered by Watts to ignite heavy strikes against towering foes.',
    },
    {
      id: 'gem_lorimar_frost',
      name: 'Lorimar Frost-Quartz',
      icon: '❄️',
      color: '#93c5fd',
      dustCost: 10,
      goldCost: 110,
      atkBonus: 4,
      defBonus: 12,
      hpBonus: 0,
      critBonus: 0.06,
      bossDmgPct: 0,
      staggerBonusPct: 0,
      lootBonusPct: 0,
      summary: '+4 ATK · +12 DEF · +6% Crit',
      lore: 'Razor-cold crystalline clarity sharpens every blade angle.',
    },
    {
      id: 'gem_gnome_basalt',
      name: 'Gnome Basalt Bastion',
      icon: '🗿',
      color: '#a8a29e',
      dustCost: 14,
      goldCost: 160,
      atkBonus: 0,
      defBonus: 16,
      hpBonus: 36,
      critBonus: 0,
      bossDmgPct: 0,
      staggerBonusPct: 14,
      lootBonusPct: 0,
      summary: '+36 HP · +16 DEF · +14% Stagger',
      lore: 'Channels the unyielding weight of Ulkan mountain bedrock.',
    },
    {
      id: 'gem_adamantite_star',
      name: 'Adamantite Star Core',
      icon: '🌟',
      color: '#f59e0b',
      dustCost: 20,
      goldCost: 240,
      atkBonus: 10,
      defBonus: 6,
      hpBonus: 0,
      critBonus: 0.03,
      bossDmgPct: 15,
      staggerBonusPct: 0,
      lootBonusPct: 15,
      summary: '+10 ATK · +6 DEF · +3% Crit · +15% Boss DMG · +15% Gold/Loot',
      lore: 'Watts’ masterpiece socket — radiates celestial dwarven fortune.',
    },
  ];

  const ASPECT_GEM_BY_ID = Object.fromEntries(ASPECT_GEMS.map((g) => [g.id, g]));

  const MINER_MILESTONES = [
    {
      id: 'miner_apprentice',
      name: 'Ulkan Prospector',
      icon: '⛏',
      reqDigs: 1,
      reqDiscovered: 4,
      atkBonus: 5,
      defBonus: 0,
      hpBonus: 0,
      critBonus: 0.04,
      bossDmgPct: 0,
      lootBonusPct: 0,
      desc: 'Complete 1 excavation & discover 4 unique Geodes/Fossils (+5 ATK, +4% Crit).',
    },
    {
      id: 'miner_geologist',
      name: 'Dwarven Strata Master',
      icon: '💎',
      reqDigs: 4,
      reqDiscovered: 9,
      atkBonus: 0,
      defBonus: 10,
      hpBonus: 20,
      critBonus: 0,
      bossDmgPct: 0,
      lootBonusPct: 0,
      desc: 'Complete 4 excavations & discover 9 unique Geodes/Fossils (+20 Max HP, +10 DEF).',
    },
    {
      id: 'miner_motherlode',
      name: 'Sovereign of Ulkan Mines',
      icon: '👑',
      reqDigs: 8,
      reqDiscovered: 14,
      atkBonus: 0,
      defBonus: 0,
      hpBonus: 0,
      critBonus: 0,
      bossDmgPct: 10,
      lootBonusPct: 12,
      desc: 'Complete 8 excavations & discover 14 unique Geodes/Fossils (+10% Boss DMG, +12% Loot/Gold).',
    },
  ];

  const FAULT_SHOCK_PENALTY = 18;
  const MOTHERLODE_GOLD_BONUS_MULT = 1.4;
  const CAVE_IN_KEEP_RATIO = 0.5;

  function _mulberry32(seed) {
    let a = (Number(seed) >>> 0) || 1337;
    return function () {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function createDefaultUlkanMinesState() {
    return {
      totalDigs: 0,
      motherlodeClears: 0,
      caveIns: 0,
      oreDust: 0,
      totalGoldMined: 0,
      discovered: [],
      findCounts: {},
      craftedGems: [],
      equippedGemId: null,
      selectedDepthId: 'depth_copper',
      history: [],
    };
  }

  function _readMinesSnapshot(state) {
    const raw = (state && state.ulkanMines && typeof state.ulkanMines === 'object') ? state.ulkanMines : null;
    if (!raw) return createDefaultUlkanMinesState();
    const discovered = Array.isArray(raw.discovered)
      ? Array.from(new Set(raw.discovered.filter((id) => Boolean(GEODE_BY_ID[id]))))
      : [];
    const craftedGems = Array.isArray(raw.craftedGems)
      ? Array.from(new Set(raw.craftedGems.filter((id) => Boolean(ASPECT_GEM_BY_ID[id]))))
      : [];
    const equippedGemId = (raw.equippedGemId && craftedGems.includes(raw.equippedGemId)) ? raw.equippedGemId : null;
    const selectedDepthId = DEPTH_BY_ID[raw.selectedDepthId] ? raw.selectedDepthId : 'depth_copper';
    const findCounts = (raw.findCounts && typeof raw.findCounts === 'object') ? { ...raw.findCounts } : {};
    return {
      totalDigs: Math.max(0, Number(raw.totalDigs || 0)),
      motherlodeClears: Math.max(0, Number(raw.motherlodeClears || 0)),
      caveIns: Math.max(0, Number(raw.caveIns || 0)),
      oreDust: Math.max(0, Number(raw.oreDust || 0)),
      totalGoldMined: Math.max(0, Number(raw.totalGoldMined || 0)),
      discovered,
      findCounts,
      craftedGems,
      equippedGemId,
      selectedDepthId,
      history: Array.isArray(raw.history) ? raw.history.slice(0, 12) : [],
    };
  }

  function ensureUlkanMinesState(state) {
    if (!state || typeof state !== 'object') return createDefaultUlkanMinesState();
    const snap = _readMinesSnapshot(state);
    state.ulkanMines = snap;
    return state.ulkanMines;
  }

  function getUnlockedDepths(state) {
    const um = _readMinesSnapshot(state);
    return MINE_DEPTHS.map((d) => ({
      ...d,
      unlocked: um.totalDigs >= d.unlockDigs,
    }));
  }

  function createDigExpedition(state, depthId, seedOverride) {
    const um = ensureUlkanMinesState(state);
    const depth = DEPTH_BY_ID[depthId] || DEPTH_BY_ID[um.selectedDepthId] || MINE_DEPTHS[0];
    if (um.totalDigs < depth.unlockDigs) {
      return { ok: false, reason: `Requires ${depth.unlockDigs} completed digs to enter ${depth.name}.` };
    }
    const gold = Number((state && state.gold) || 0);
    if (gold < depth.permitGold) {
      return { ok: false, reason: `Need ${depth.permitGold}g for ${depth.name} expedition permit.` };
    }
    if (depth.permitGold > 0 && state) {
      state.gold = Math.max(0, gold - depth.permitGold);
    }
    um.selectedDepthId = depth.id;

    const seed = seedOverride != null ? (Number(seedOverride) >>> 0) : ((Date.now() ^ ((um.totalDigs + 1) * 2654435761)) >>> 0);
    const rng = _mulberry32(seed);

    // Eligible finds for this depth tier (prioritize depth-appropriate finds, include lower tiers too)
    const eligible = GEODE_CATALOG.filter((g) => g.minTier <= depth.tier);
    const tierMatches = eligible.filter((g) => g.minTier === depth.tier);

    // Shuffle indices 0..24
    const indices = Array.from({ length: GRID_CELLS }, (_, i) => i);
    for (let i = indices.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      const tmp = indices[i];
      indices[i] = indices[j];
      indices[j] = tmp;
    }

    const findCells = new Map();
    for (let i = 0; i < depth.findCount; i++) {
      const cellIdx = indices[i];
      // Guarantee at least 2 finds from the current depth's signature tier when available
      const pool = (i < 2 && tierMatches.length > 0) ? tierMatches : eligible;
      const pick = pool[Math.floor(rng() * pool.length)];
      findCells.set(cellIdx, pick.id);
    }

    const faultSet = new Set();
    for (let i = depth.findCount; i < depth.findCount + depth.faultCount; i++) {
      faultSet.add(indices[i]);
    }

    const board = [];
    for (let idx = 0; idx < GRID_CELLS; idx++) {
      const hardnessRange = depth.maxHardness - depth.minHardness + 1;
      const maxLayers = depth.minHardness + Math.floor(rng() * hardnessRange);
      board.push({
        idx,
        row: Math.floor(idx / GRID_SIZE),
        col: idx % GRID_SIZE,
        maxLayers,
        layersLeft: maxLayers,
        findId: findCells.get(idx) || null,
        hasFault: faultSet.has(idx),
        faultTriggered: false,
        collected: false,
        radar: null, // 'crystal' | 'fault' | 'clear' | null
      });
    }

    const expedition = {
      depthId: depth.id,
      depthName: depth.name,
      depthTier: depth.tier,
      yieldMult: depth.yieldMult,
      seed,
      stability: 100,
      maxStability: 100,
      status: 'active', // 'active' | 'motherlode' | 'cave_in' | 'extracted'
      actionsTaken: 0,
      totalFinds: depth.findCount,
      foundIds: [],
      haulGold: 0,
      haulDust: 0,
      haulCoins: 0,
      haulMaterials: {},
      board,
      log: [`Descended into ${depth.name} (${depth.findCount} crystal veins, ${depth.faultCount} unstable faults).`],
      settled: false,
    };

    return { ok: true, expedition };
  }

  function _collectTileIfReady(expedition, tile) {
    if (!tile || tile.layersLeft > 0 || tile.collected) return null;
    if (!tile.findId) return null;
    const item = GEODE_BY_ID[tile.findId];
    if (!item) return null;
    tile.collected = true;
    const goldGain = Math.round(item.gold * (expedition.yieldMult || 1));
    expedition.foundIds.push(item.id);
    expedition.haulGold += goldGain;
    expedition.haulDust += item.oreDust;
    expedition.haulCoins += item.spiritCoins || 0;
    if (item.materialId) {
      expedition.haulMaterials[item.materialId] = (expedition.haulMaterials[item.materialId] || 0) + 1;
    }
    return { item, goldGain };
  }

  function applyMiningTool(expedition, toolId, tileIdx) {
    if (!expedition || expedition.status !== 'active') {
      return { ok: false, reason: 'Expedition is already finished.' };
    }
    const tool = TOOL_BY_ID[toolId];
    if (!tool) return { ok: false, reason: 'Unknown mining tool.' };
    const idx = Number(tileIdx);
    if (!Number.isInteger(idx) || idx < 0 || idx >= GRID_CELLS) {
      return { ok: false, reason: 'Invalid strata tile.' };
    }

    const center = expedition.board[idx];
    const row = center.row;
    const col = center.col;
    let stabilityDrop = tool.stabilityCost;
    const unearthed = [];
    let faultsStruck = 0;
    let sonarCrystals = 0;
    let sonarFaults = 0;

    if (tool.id === 'sonar') {
      for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          const r = row + dr;
          const c = col + dc;
          if (r < 0 || r >= GRID_SIZE || c < 0 || c >= GRID_SIZE) continue;
          const t = expedition.board[r * GRID_SIZE + c];
          if (t.findId && !t.collected) {
            t.radar = 'crystal';
            sonarCrystals++;
          } else if (t.hasFault && !t.faultTriggered) {
            t.radar = 'fault';
            sonarFaults++;
          } else if (!t.radar) {
            t.radar = 'clear';
          }
        }
      }
      expedition.log.unshift(`📡 Sonar ping (${row + 1},${col + 1}): ${sonarCrystals} crystal signal${sonarCrystals === 1 ? '' : 's'}, ${sonarFaults} fault${sonarFaults === 1 ? '' : 's'} flagged.`);
    } else {
      const targets = [center];
      if (tool.id === 'seismic') {
        const dirs = [[-1, 0], [1, 0], [0, -1], [0, 1]];
        dirs.forEach(([dr, dc]) => {
          const r = row + dr;
          const c = col + dc;
          if (r >= 0 && r < GRID_SIZE && c >= 0 && c < GRID_SIZE) {
            targets.push(expedition.board[r * GRID_SIZE + c]);
          }
        });
      }

      targets.forEach((t) => {
        if (t.layersLeft > 0) {
          t.layersLeft = Math.max(0, t.layersLeft - 1);
          if (t.hasFault && !t.faultTriggered && t.radar !== 'fault') {
            t.faultTriggered = true;
            t.radar = 'fault';
            faultsStruck++;
            stabilityDrop += FAULT_SHOCK_PENALTY;
          } else if (t.hasFault && t.radar === 'fault' && !t.faultTriggered && t.layersLeft === 0) {
            // Safely vented because Sonar flagged it beforehand!
            t.faultTriggered = true;
          }
          if (t.layersLeft === 0) {
            const got = _collectTileIfReady(expedition, t);
            if (got) unearthed.push(got);
          }
        }
      });

      const parts = [];
      if (unearthed.length > 0) {
        parts.push(`Unearthed ${unearthed.map((u) => `${u.item.icon} ${u.item.name}`).join(', ')}!`);
      } else {
        parts.push(tool.id === 'seismic' ? `💥 Seismic blast shook tile (${row + 1},${col + 1}).` : `⛏ Chiseled tile (${row + 1},${col + 1}).`);
      }
      if (faultsStruck > 0) {
        parts.push(`⚠️ Struck ${faultsStruck} unflagged Fault Vein (-${faultsStruck * FAULT_SHOCK_PENALTY}% stability)!`);
      }
      expedition.log.unshift(parts.join(' '));
    }

    expedition.actionsTaken++;
    expedition.stability = Math.max(0, expedition.stability - stabilityDrop);
    if (expedition.log.length > 8) expedition.log.length = 8;

    // Check Motherlode (all finds unearthed!) BEFORE cave-in if simultaneous on last swing
    if (expedition.foundIds.length >= expedition.totalFinds) {
      expedition.status = 'motherlode';
      expedition.log.unshift('✨ MOTHERLODE CLEAR! +40% Gold Bonus & +1 Spirit Coin!');
    } else if (expedition.stability <= 0) {
      expedition.status = 'cave_in';
      expedition.log.unshift('🪨 CAVE-IN! Emergency minecart rescue retained 50% of Gold & Ore Dust.');
    }

    return {
      ok: true,
      toolId: tool.id,
      stabilityDrop,
      stability: expedition.stability,
      unearthed,
      faultsStruck,
      sonarCrystals,
      sonarFaults,
      status: expedition.status,
    };
  }

  function settleExpedition(state, expedition) {
    if (!expedition) return { ok: false, reason: 'No expedition to settle.' };
    if (expedition.settled) return { ok: false, reason: 'Expedition already settled.' };
    const um = ensureUlkanMinesState(state);

    const isMotherlode = expedition.status === 'motherlode';
    const isCaveIn = expedition.status === 'cave_in';
    if (expedition.status === 'active') {
      expedition.status = 'extracted';
    }

    let finalGold = expedition.haulGold;
    let finalDust = expedition.haulDust;
    let finalCoins = expedition.haulCoins;
    if (isMotherlode) {
      finalGold = Math.round(finalGold * MOTHERLODE_GOLD_BONUS_MULT);
      finalCoins += 1;
      um.motherlodeClears++;
    } else if (isCaveIn) {
      finalGold = Math.round(finalGold * CAVE_IN_KEEP_RATIO);
      finalDust = Math.max(expedition.haulDust > 0 ? 1 : 0, Math.round(finalDust * CAVE_IN_KEEP_RATIO));
      um.caveIns++;
    }

    um.totalDigs++;
    um.oreDust += finalDust;
    um.totalGoldMined += finalGold;

    const newlyDiscovered = [];
    expedition.foundIds.forEach((fid) => {
      um.findCounts[fid] = (um.findCounts[fid] || 0) + 1;
      if (!um.discovered.includes(fid)) {
        um.discovered.push(fid);
        newlyDiscovered.push(fid);
      }
    });

    if (state) {
      state.gold = Number(state.gold || 0) + finalGold;
      state.spiritCoins = Number(state.spiritCoins || 0) + finalCoins;
      if (!state.inventory || typeof state.inventory !== 'object') state.inventory = {};
      Object.entries(expedition.haulMaterials || {}).forEach(([matId, qty]) => {
        const keepQty = isCaveIn ? Math.max(1, Math.floor(qty * CAVE_IN_KEEP_RATIO)) : qty;
        state.inventory[matId] = (state.inventory[matId] || 0) + keepQty;
      });
    }

    um.history.unshift({
      depthId: expedition.depthId,
      depthName: expedition.depthName,
      outcome: expedition.status,
      finds: expedition.foundIds.length,
      totalFinds: expedition.totalFinds,
      gold: finalGold,
      oreDust: finalDust,
      coins: finalCoins,
    });
    if (um.history.length > 12) um.history.length = 12;

    expedition.settled = true;
    return {
      ok: true,
      outcome: expedition.status,
      goldEarned: finalGold,
      oreDustEarned: finalDust,
      coinsEarned: finalCoins,
      newlyDiscovered,
      totalDigs: um.totalDigs,
      discoveredCount: um.discovered.length,
    };
  }

  function craftAspectGem(state, gemId) {
    const um = ensureUlkanMinesState(state);
    const gem = ASPECT_GEM_BY_ID[gemId];
    if (!gem) return { ok: false, reason: 'Unknown Dwarven Aspect Gem.' };
    if (um.craftedGems.includes(gem.id)) {
      return { ok: false, reason: `${gem.name} is already forged.` };
    }
    const gold = Number((state && state.gold) || 0);
    if (um.oreDust < gem.dustCost) {
      return { ok: false, reason: `Need ${gem.dustCost} Ore Dust (have ${um.oreDust}).` };
    }
    if (gold < gem.goldCost) {
      return { ok: false, reason: `Need ${gem.goldCost}g (have ${gold}g).` };
    }
    um.oreDust -= gem.dustCost;
    if (state) state.gold = gold - gem.goldCost;
    um.craftedGems.push(gem.id);
    um.equippedGemId = gem.id;
    return { ok: true, gem };
  }

  function equipAspectGem(state, gemId) {
    const um = ensureUlkanMinesState(state);
    if (gemId === null || gemId === '') {
      um.equippedGemId = null;
      return { ok: true, gem: null };
    }
    const gem = ASPECT_GEM_BY_ID[gemId];
    if (!gem) return { ok: false, reason: 'Unknown Dwarven Aspect Gem.' };
    if (!um.craftedGems.includes(gem.id)) {
      return { ok: false, reason: `Craft ${gem.name} with Watts first.` };
    }
    um.equippedGemId = gem.id;
    return { ok: true, gem };
  }

  function getUlkanMinesBonuses(state) {
    const um = _readMinesSnapshot(state);
    let atkBonus = 0;
    let defBonus = 0;
    let hpBonus = 0;
    let critBonus = 0;
    let bossDmgPct = 0;
    let staggerBonusPct = 0;
    let lootBonusPct = 0;

    // Active Watts' Dwarven Aspect Gem
    const activeGem = um.equippedGemId ? ASPECT_GEM_BY_ID[um.equippedGemId] : null;
    if (activeGem) {
      atkBonus += activeGem.atkBonus || 0;
      defBonus += activeGem.defBonus || 0;
      hpBonus += activeGem.hpBonus || 0;
      critBonus += activeGem.critBonus || 0;
      bossDmgPct += activeGem.bossDmgPct || 0;
      staggerBonusPct += activeGem.staggerBonusPct || 0;
      lootBonusPct += activeGem.lootBonusPct || 0;
    }

    // Earned Master Miner Milestones (clean Lv.1 baseline: totalDigs === 0 -> 0 bonuses)
    let unlockedMilestones = 0;
    MINER_MILESTONES.forEach((m) => {
      if (um.totalDigs >= m.reqDigs && um.discovered.length >= m.reqDiscovered) {
        unlockedMilestones++;
        atkBonus += m.atkBonus || 0;
        defBonus += m.defBonus || 0;
        hpBonus += m.hpBonus || 0;
        critBonus += m.critBonus || 0;
        bossDmgPct += m.bossDmgPct || 0;
        lootBonusPct += m.lootBonusPct || 0;
      }
    });

    return {
      atkBonus,
      defBonus,
      hpBonus,
      critBonus: Number(critBonus.toFixed(4)),
      bossDmgPct,
      staggerBonusPct,
      lootBonusPct,
      activeGemId: activeGem ? activeGem.id : null,
      activeGemName: activeGem ? activeGem.name : null,
      activeGemIcon: activeGem ? activeGem.icon : null,
      unlockedMilestones,
      totalDigs: um.totalDigs,
      discoveredCount: um.discovered.length,
    };
  }

  function summarizeUlkanMines(state) {
    const um = _readMinesSnapshot(state);
    const bonuses = getUlkanMinesBonuses(state);
    const gold = Number((state && state.gold) || 0);
    const depths = MINE_DEPTHS.map((d) => ({
      ...d,
      unlocked: um.totalDigs >= d.unlockDigs,
      canAfford: gold >= d.permitGold,
    }));
    const catalog = GEODE_CATALOG.map((g) => ({
      ...g,
      discovered: um.discovered.includes(g.id),
      count: um.findCounts[g.id] || 0,
    }));
    const gems = ASPECT_GEMS.map((g) => ({
      ...g,
      crafted: um.craftedGems.includes(g.id),
      equipped: um.equippedGemId === g.id,
      canCraft: !um.craftedGems.includes(g.id) && um.oreDust >= g.dustCost && gold >= g.goldCost,
    }));
    const milestones = MINER_MILESTONES.map((m) => ({
      ...m,
      unlocked: um.totalDigs >= m.reqDigs && um.discovered.length >= m.reqDiscovered,
    }));
    const craftableGemCount = gems.filter((g) => g.canCraft).length;
    return {
      totalDigs: um.totalDigs,
      motherlodeClears: um.motherlodeClears,
      caveIns: um.caveIns,
      oreDust: um.oreDust,
      totalGoldMined: um.totalGoldMined,
      discoveredCount: um.discovered.length,
      totalCatalog: GEODE_CATALOG.length,
      craftedCount: um.craftedGems.length,
      equippedGemId: um.equippedGemId,
      selectedDepthId: um.selectedDepthId,
      craftableGemCount,
      depths,
      catalog,
      gems,
      milestones,
      bonuses,
      history: um.history,
    };
  }

  const api = {
    GRID_SIZE,
    GRID_CELLS,
    MINE_DEPTHS,
    DEPTH_BY_ID,
    GEODE_CATALOG,
    GEODE_BY_ID,
    MINING_TOOLS,
    TOOL_BY_ID,
    ASPECT_GEMS,
    ASPECT_GEM_BY_ID,
    MINER_MILESTONES,
    createDefaultUlkanMinesState,
    ensureUlkanMinesState,
    getUnlockedDepths,
    createDigExpedition,
    applyMiningTool,
    settleExpedition,
    craftAspectGem,
    equipAspectGem,
    getUlkanMinesBonuses,
    summarizeUlkanMines,
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
  root.LOM = root.LOM || {};
  root.LOM.UlkanMines = api;
})(typeof window !== 'undefined' ? window : globalThis);
