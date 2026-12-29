/**
 * Geo Academy of Magic & Mana Conduit Circuitry — Legend of Mana–inspired rotatable rune-pipe puzzles.
 * 4 Escalating Academy Tiers (Apprentice Hall 4x4 -> Magisterium Lab 4x4 -> Archmage Observatory 5x5 -> Grand Palace Apex 5x5),
 * 8 Named Mana Spirit Theses (Wisp, Dryad, Sala, Undine, Gnome, Jinn, Shade, Aura) + Endless Procedural Practice Generator,
 * Live BFS Mana Flow Lighting, Prism Amplifier bonus relays, Void Blockers, Par-Move 1-3★ rating, Mana Hint assist,
 * 8 Upgradeable Spirit-Aligned Arcane Sigils (Rank I -> II -> III) with live 2.5D Arcane Circuit Discharge procs,
 * Kathinja & Esmeralda Faculty Ranks (4), and 3 Permanent Academy Milestones (clean Lv.1 baseline).
 *
 * Zero-build UMD/IIFE module — Save Schema v7 compatible (additive backfill).
 */
(function (root) {
  'use strict';

  // Directional bitmask: N=1, E=2, S=4, W=8
  const DIR_N = 1;
  const DIR_E = 2;
  const DIR_S = 4;
  const DIR_W = 8;

  const PIPE_BASE_MASK = {
    straight: DIR_N | DIR_S,                 // 5  (vertical at rot=0)
    elbow:    DIR_N | DIR_E,                 // 3  (top-right at rot=0)
    tee:      DIR_N | DIR_E | DIR_W,         // 11 (up-left-right at rot=0)
    cross:    DIR_N | DIR_E | DIR_S | DIR_W, // 15 (all 4 ways)
  };

  function rotateMask(mask, steps) {
    let m = mask & 15;
    const s = ((steps % 4) + 4) % 4;
    for (let i = 0; i < s; i++) {
      let next = 0;
      if (m & DIR_N) next |= DIR_E;
      if (m & DIR_E) next |= DIR_S;
      if (m & DIR_S) next |= DIR_W;
      if (m & DIR_W) next |= DIR_N;
      m = next;
    }
    return m;
  }

  function getTileMask(tile) {
    if (!tile) return 0;
    if (tile.kind === 'void') return 0;
    if (tile.kind === 'source' || tile.kind === 'sink' || tile.kind === 'prism') {
      return tile.fixedMask != null ? (tile.fixedMask & 15) : 15;
    }
    const base = PIPE_BASE_MASK[tile.kind] || 0;
    return rotateMask(base, tile.rot || 0);
  }

  function maskToPipeKindAndRot(mask) {
    const m = mask & 15;
    if (m === 15) return { kind: 'cross', rot: 0 };
    if (m === (DIR_N | DIR_S)) return { kind: 'straight', rot: 0 };
    if (m === (DIR_E | DIR_W)) return { kind: 'straight', rot: 1 };
    if (m === (DIR_N | DIR_E)) return { kind: 'elbow', rot: 0 };
    if (m === (DIR_E | DIR_S)) return { kind: 'elbow', rot: 1 };
    if (m === (DIR_S | DIR_W)) return { kind: 'elbow', rot: 2 };
    if (m === (DIR_W | DIR_N)) return { kind: 'elbow', rot: 3 };
    if (m === (DIR_N | DIR_E | DIR_W)) return { kind: 'tee', rot: 0 };
    if (m === (DIR_N | DIR_E | DIR_S)) return { kind: 'tee', rot: 1 };
    if (m === (DIR_E | DIR_S | DIR_W)) return { kind: 'tee', rot: 2 };
    if (m === (DIR_S | DIR_W | DIR_N)) return { kind: 'tee', rot: 3 };
    // Single-port dead-end: upgrade to straight or elbow aligned with that port
    if (m === DIR_N || m === DIR_S) return { kind: 'straight', rot: 0 };
    if (m === DIR_E || m === DIR_W) return { kind: 'straight', rot: 1 };
    return { kind: 'elbow', rot: 0 };
  }

  function createRng(seed) {
    let s = (Number(seed) || 1337) >>> 0;
    if (s === 0) s = 0x6d2b79f5;
    return function nextRand() {
      s = (s + 0x6d2b79f5) >>> 0;
      let t = Math.imul(s ^ (s >>> 15), 1 | s);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  const ACADEMY_TIERS = [
    {
      id: 'tier_apprentice',
      tier: 1,
      name: 'Apprentice Hall',
      icon: '📜',
      gridSize: 4,
      sinkCount: 1,
      prismCount: 0,
      voidCount: 0,
      unlockSolved: 0,
      color: '#ffe066',
      bgImage: 'assets/backgrounds/lumina_sanctuary.jpg',
      faculty: 'Headmaster Kathinja',
      desc: '4×4 foundational rune conduits. Connect the Mana Core to 1 Spirit Sink.',
      practiceCredits: 10,
      practiceGold: 36,
      practiceEssence: 1,
    },
    {
      id: 'tier_magisterium',
      tier: 2,
      name: 'Magisterium Lab',
      icon: '🔭',
      gridSize: 4,
      sinkCount: 2,
      prismCount: 1,
      voidCount: 0,
      unlockSolved: 2,
      color: '#4dabf7',
      bgImage: 'assets/backgrounds/celestial_observatory.jpg',
      faculty: 'Professor Esmeralda',
      desc: '4×4 Prism Amplifier circuits. Route mana through Crystal Prisms for Overdrive yield. Unlocks at 2 solved Theses.',
      practiceCredits: 16,
      practiceGold: 58,
      practiceEssence: 1,
    },
    {
      id: 'tier_observatory',
      tier: 3,
      name: 'Archmage Observatory',
      icon: '🌌',
      gridSize: 5,
      sinkCount: 2,
      prismCount: 1,
      voidCount: 2,
      unlockSolved: 4,
      color: '#63e6be',
      bgImage: 'assets/backgrounds/jumi_starlight_core.jpg',
      faculty: 'Headmaster Kathinja',
      desc: '5×5 dual-sink ley-lines threading around Cracked Void Blockers. Unlocks at 4 solved Theses.',
      practiceCredits: 22,
      practiceGold: 86,
      practiceEssence: 2,
    },
    {
      id: 'tier_palace_apex',
      tier: 4,
      name: 'Grand Palace Apex',
      icon: '🏛',
      gridSize: 5,
      sinkCount: 3,
      prismCount: 2,
      voidCount: 2,
      unlockSolved: 6,
      color: '#b197fc',
      bgImage: 'assets/backgrounds/citadel_of_eternity.jpg',
      faculty: 'Esmeralda & Kathinja',
      desc: '5×5 triple-sink Sovereign Circuits with dual Prisms & Void Blockers. Unlocks at 6 solved Theses.',
      practiceCredits: 30,
      practiceGold: 120,
      practiceEssence: 2,
    },
  ];

  const TIER_BY_ID = Object.fromEntries(ACADEMY_TIERS.map((t) => [t.id, t]));

  /**
   * 8 Curated Mana Spirit Theses (1 per Spirit across the 4 Academy Tiers).
   * Each thesis defines exact solved layout coordinates (`source`, `sinks`, `prisms`, `voids`, `pathEdges`)
   * so solvability, Prism routing, and Par-Move counts are mathematically guaranteed!
   */
  const SPIRIT_THESES = [
    {
      id: 'thesis_wisp',
      spiritId: 'wisp',
      spiritName: 'Wisp',
      element: 'light',
      tierId: 'tier_apprentice',
      gridSize: 4,
      name: "Wisp's Dawn-Filament Thesis",
      icon: '☀️',
      color: '#ffe066',
      sigilId: 'sigil_wisp',
      rewardCredits: 18,
      rewardGold: 55,
      rewardEssence: 1,
      rewardSpiritCoins: 1,
      seed: 1011,
      facultyQuote: 'Kathinja: "Light flows cleanly where hesitation ends. Align Wisp\'s solar filament."',
      layout: {
        source: [0, 0],
        sinks: [[3, 3]],
        prisms: [],
        voids: [],
        paths: [
          [[0, 0], [0, 1], [1, 1], [1, 2], [2, 2], [2, 3], [3, 3]],
        ],
      },
    },
    {
      id: 'thesis_dryad',
      spiritId: 'dryad',
      spiritName: 'Dryad',
      element: 'wood',
      tierId: 'tier_apprentice',
      gridSize: 4,
      name: "Dryad's Verdant Sap-Vein Thesis",
      icon: '🌿',
      color: '#69db7c',
      sigilId: 'sigil_dryad',
      rewardCredits: 18,
      rewardGold: 60,
      rewardEssence: 1,
      rewardSpiritCoins: 1,
      seed: 1022,
      facultyQuote: 'Esmeralda: "Roots never travel in rigid straight lines — bend the conduit like living ivy."',
      layout: {
        source: [3, 0],
        sinks: [[0, 3]],
        prisms: [],
        voids: [],
        paths: [
          [[3, 0], [2, 0], [2, 1], [1, 1], [1, 2], [0, 2], [0, 3]],
        ],
      },
    },
    {
      id: 'thesis_sala',
      spiritId: 'sala',
      spiritName: 'Sala',
      element: 'fire',
      tierId: 'tier_magisterium',
      gridSize: 4,
      name: "Sala's Crucible Ignition Thesis",
      icon: '🔥',
      color: '#ff6b6b',
      sigilId: 'sigil_sala',
      rewardCredits: 24,
      rewardGold: 85,
      rewardEssence: 2,
      rewardSpiritCoins: 1,
      seed: 2033,
      facultyQuote: 'Kathinja: "Channel Sala\'s flame through the central Prism Amplifier to ignite both hearths!"',
      layout: {
        source: [0, 1],
        sinks: [[3, 0], [3, 3]],
        prisms: [[1, 2]],
        voids: [],
        paths: [
          [[0, 1], [1, 1], [1, 2], [2, 2], [2, 3], [3, 3]],
          [[1, 1], [2, 1], [2, 0], [3, 0]],
        ],
      },
    },
    {
      id: 'thesis_undine',
      spiritId: 'undine',
      spiritName: 'Undine',
      element: 'water',
      tierId: 'tier_magisterium',
      gridSize: 4,
      name: "Undine's Tidal Siphon Thesis",
      icon: '💧',
      color: '#4dabf7',
      sigilId: 'sigil_undine',
      rewardCredits: 24,
      rewardGold: 90,
      rewardEssence: 2,
      rewardSpiritCoins: 1,
      seed: 2044,
      facultyQuote: 'Esmeralda: "Split the tide cleanly at the Crystal Prism so neither basin runs dry."',
      layout: {
        source: [1, 0],
        sinks: [[0, 3], [3, 2]],
        prisms: [[1, 2]],
        voids: [],
        paths: [
          [[1, 0], [1, 1], [1, 2], [0, 2], [0, 3]],
          [[1, 2], [2, 2], [3, 2]],
        ],
      },
    },
    {
      id: 'thesis_gnome',
      spiritId: 'gnome',
      spiritName: 'Gnome',
      element: 'earth',
      tierId: 'tier_observatory',
      gridSize: 5,
      name: "Gnome's Basalt Ley-Lattice Thesis",
      icon: '🪨',
      color: '#d99252',
      sigilId: 'sigil_gnome',
      rewardCredits: 32,
      rewardGold: 120,
      rewardEssence: 2,
      rewardSpiritCoins: 2,
      seed: 3055,
      facultyQuote: 'Kathinja: "Void fractures block direct ley-lines. Anchor Gnome\'s lattice around the fissures."',
      layout: {
        source: [2, 0],
        sinks: [[0, 4], [4, 4]],
        prisms: [[2, 2]],
        voids: [[1, 2], [3, 2]],
        paths: [
          [[2, 0], [2, 1], [2, 2], [2, 3], [1, 3], [0, 3], [0, 4]],
          [[2, 3], [3, 3], [4, 3], [4, 4]],
        ],
      },
    },
    {
      id: 'thesis_jinn',
      spiritId: 'jinn',
      spiritName: 'Jinn',
      element: 'wind',
      tierId: 'tier_observatory',
      gridSize: 5,
      name: "Jinn's Zephyr Dynamo Thesis",
      icon: '🌪',
      color: '#63e6be',
      sigilId: 'sigil_jinn',
      rewardCredits: 32,
      rewardGold: 125,
      rewardEssence: 2,
      rewardSpiritCoins: 2,
      seed: 3066,
      facultyQuote: 'Esmeralda: "Let the Gale spiral around the observatory pillars to charge both turbines!"',
      layout: {
        source: [0, 2],
        sinks: [[4, 0], [4, 4]],
        prisms: [[2, 2]],
        voids: [[1, 1], [3, 3]],
        paths: [
          [[0, 2], [1, 2], [2, 2], [2, 1], [2, 0], [3, 0], [4, 0]],
          [[2, 2], [2, 3], [2, 4], [3, 4], [4, 4]],
        ],
      },
    },
    {
      id: 'thesis_shade',
      spiritId: 'shade',
      spiritName: 'Shade',
      element: 'dark',
      tierId: 'tier_palace_apex',
      gridSize: 5,
      name: "Shade's Umbral Eclipse Thesis",
      icon: '🌑',
      color: '#b197fc',
      sigilId: 'sigil_shade',
      rewardCredits: 42,
      rewardGold: 165,
      rewardEssence: 3,
      rewardSpiritCoins: 2,
      seed: 4077,
      facultyQuote: 'Kathinja: "Three umbral anchors must resonate in unison — thread both Prisms through the eclipse."',
      layout: {
        source: [2, 2],
        sinks: [[0, 0], [0, 4], [4, 2]],
        prisms: [[1, 2], [3, 2]],
        voids: [[2, 1], [2, 3]],
        paths: [
          [[2, 2], [1, 2], [0, 2], [0, 1], [0, 0]],
          [[0, 2], [0, 3], [0, 4]],
          [[2, 2], [3, 2], [4, 2]],
        ],
      },
    },
    {
      id: 'thesis_aura',
      spiritId: 'aura',
      spiritName: 'Aura',
      element: 'gold',
      tierId: 'tier_palace_apex',
      gridSize: 5,
      name: "Aura's Sovereign Prism Thesis",
      icon: '✨',
      color: '#ffd43b',
      sigilId: 'sigil_aura',
      rewardCredits: 45,
      rewardGold: 185,
      rewardEssence: 3,
      rewardSpiritCoins: 3,
      seed: 4088,
      facultyQuote: 'Esmeralda: "The Capstone of Geo Academy! Awaken all three Golden Spires across the Grand Palace Apex."',
      layout: {
        source: [4, 0],
        sinks: [[0, 0], [0, 4], [4, 4]],
        prisms: [[2, 1], [2, 3]],
        voids: [[1, 2], [3, 2]],
        paths: [
          [[4, 0], [3, 0], [2, 0], [2, 1], [1, 1], [0, 1], [0, 0]],
          [[2, 1], [2, 2], [2, 3], [1, 3], [0, 3], [0, 4]],
          [[2, 3], [3, 3], [4, 3], [4, 4]],
        ],
      },
    },
  ];

  const THESIS_BY_ID = Object.fromEntries(SPIRIT_THESES.map((t) => [t.id, t]));

  const SIGIL_RANK_MULT = { 1: 1.0, 2: 1.5, 3: 2.1 };
  const SIGIL_UPGRADE_COSTS = {
    2: { credits: 25, gold: 80, essence: 2 },
    3: { credits: 55, gold: 160, essence: 4 },
  };

  /**
   * 8 Spirit-Aligned Arcane Sigils (Rank I unlocked by solving each Spirit Thesis; upgradeable to Rank III).
   */
  const ARCANE_SIGILS = [
    {
      id: 'sigil_wisp',
      thesisId: 'thesis_wisp',
      spiritId: 'wisp',
      name: 'Dawn-Filament Sigil',
      icon: '☀️',
      color: '#ffe066',
      element: 'light',
      procName: 'Radiant Conduit',
      procKind: 'radiant_heal',
      procMult: 1.35,
      procHealPct: 0.10,
      procCd: 9.0,
      hitsNeeded: 4,
      baseBonuses: { atkBonus: 4, hpBonus: 18, critBonus: 0.03 },
      desc: 'Wisp circuit: Every 4th hit releases a Radiant Rune-Ring burst & heals Hero HP.',
    },
    {
      id: 'sigil_dryad',
      thesisId: 'thesis_dryad',
      spiritId: 'dryad',
      name: 'Verdant Vein Sigil',
      icon: '🌿',
      color: '#69db7c',
      element: 'wood',
      procName: 'Briar Ley-Bloom',
      procKind: 'briar_mend',
      procMult: 1.25,
      procHealPct: 0.08,
      procStGain: 14,
      procCd: 9.0,
      hitsNeeded: 4,
      baseBonuses: { hpBonus: 26, defBonus: 2, stMultBonus: 0.06 },
      desc: 'Dryad circuit: Every 4th hit blooms a Briar Rune-Ring that mends HP & charges ST.',
    },
    {
      id: 'sigil_sala',
      thesisId: 'thesis_sala',
      spiritId: 'sala',
      name: 'Crucible Ignition Sigil',
      icon: '🔥',
      color: '#ff6b6b',
      element: 'fire',
      procName: 'Solar Arc-Nova',
      procKind: 'flame_nova',
      procMult: 1.75,
      procCd: 9.0,
      hitsNeeded: 4,
      baseBonuses: { atkBonus: 7, bossDmgPct: 8, critBonus: 0.03 },
      desc: 'Sala circuit: Every 4th hit detonates a blazing Solar Rune-Ring & inflicts Burn.',
    },
    {
      id: 'sigil_undine',
      thesisId: 'thesis_undine',
      spiritId: 'undine',
      name: 'Tidal Siphon Sigil',
      icon: '💧',
      color: '#4dabf7',
      element: 'water',
      procName: 'Frost-Current Surge',
      procKind: 'tidal_siphon',
      procMult: 1.4,
      procStGain: 18,
      procCd: 9.0,
      hitsNeeded: 4,
      baseBonuses: { stMultBonus: 0.10, instBonus: 4, defBonus: 2 },
      desc: 'Undine circuit: Every 4th hit sends a Frost Rune-Ring that chills foes & surges ST.',
    },
    {
      id: 'sigil_gnome',
      thesisId: 'thesis_gnome',
      spiritId: 'gnome',
      name: 'Basalt Lattice Sigil',
      icon: '🪨',
      color: '#d99252',
      element: 'earth',
      procName: 'Tectonic Aegis Ring',
      procKind: 'earth_aegis',
      procMult: 1.45,
      procStagger: 24,
      procHealPct: 0.06,
      procCd: 9.0,
      hitsNeeded: 4,
      baseBonuses: { defBonus: 4, hpBonus: 24, staggerBonusPct: 12 },
      desc: 'Gnome circuit: Every 4th hit slams a Basalt Rune-Ring dealing heavy Boss Stagger & Ward.',
    },
    {
      id: 'sigil_jinn',
      thesisId: 'thesis_jinn',
      spiritId: 'jinn',
      name: 'Zephyr Dynamo Sigil',
      icon: '🌪',
      color: '#63e6be',
      element: 'wind',
      procName: 'Tempest Chain-Circuit',
      procKind: 'zephyr_chain',
      procMult: 1.5,
      procStGain: 12,
      procCd: 8.5,
      hitsNeeded: 4,
      baseBonuses: { atkBonus: 5, critBonus: 0.05, stMultBonus: 0.08 },
      desc: 'Jinn circuit: Every 4th hit fires a wide Gale Chain-Circuit arcing across nearby foes.',
    },
    {
      id: 'sigil_shade',
      thesisId: 'thesis_shade',
      spiritId: 'shade',
      name: 'Umbral Eclipse Sigil',
      icon: '🌑',
      color: '#b197fc',
      element: 'dark',
      procName: 'Eclipse Drain Matrix',
      procKind: 'umbral_drain',
      procMult: 1.65,
      procHealPct: 0.09,
      procCd: 9.0,
      hitsNeeded: 4,
      baseBonuses: { atkBonus: 6, critBonus: 0.06, bossDmgPct: 10 },
      desc: 'Shade circuit: Every 4th hit pulls foes into an Eclipse Vortex, draining HP & spiking Crit.',
    },
    {
      id: 'sigil_aura',
      thesisId: 'thesis_aura',
      spiritId: 'aura',
      name: 'Sovereign Prism Sigil',
      icon: '✨',
      color: '#ffd43b',
      element: 'gold',
      procName: 'Gilded Prism Overload',
      procKind: 'golden_prism',
      procMult: 1.8,
      procStagger: 28,
      procGoldBonus: 12,
      procCd: 9.0,
      hitsNeeded: 4,
      baseBonuses: { atkBonus: 7, bossDmgPct: 12, lootBonusPct: 14, staggerBonusPct: 10 },
      desc: 'Aura circuit: Every 4th hit erupts in a Golden Prism Ring shattering Boss Guard & showering Lucre.',
    },
  ];

  const SIGIL_BY_ID = Object.fromEntries(ARCANE_SIGILS.map((s) => [s.id, s]));

  const ACADEMIC_RANKS = [
    {
      id: 'rank_initiate',
      rank: 1,
      minTheses: 0,
      title: 'Geo Initiate',
      icon: '📘',
      color: '#a9e34b',
      quote: 'Kathinja: "Welcome to the Palace of Arts! Align the rune conduits to awaken your first Spirit Thesis."',
    },
    {
      id: 'rank_scholar',
      rank: 2,
      minTheses: 2,
      title: 'Runic Scholar',
      icon: '📗',
      color: '#4dabf7',
      quote: 'Esmeralda: "Your mana current hums cleanly! The Magisterium Lab & Prism Relays await your study."',
    },
    {
      id: 'rank_magister',
      rank: 3,
      minTheses: 5,
      title: 'Ley-Line Magister',
      icon: '📙',
      color: '#ffd43b',
      quote: 'Kathinja: "Rarely do scholars stabilize multi-sink circuits so gracefully. Ascend to the Palace Apex."',
    },
    {
      id: 'rank_archdean',
      rank: 4,
      minTheses: 8,
      title: 'Grand Arch-Dean of Geo',
      icon: '👑',
      color: '#e599f7',
      quote: 'Esmeralda: "All Eight Mana Spirits sing through the Palace of Arts! Your name stands beside the Seven Wisdoms."',
    },
  ];

  const ACADEMY_MILESTONES = [
    {
      id: 'geo_ms_laureate',
      name: 'Apprentice Thesis Laureate',
      icon: '📜',
      reqTheses: 3,
      reqTotalCircuits: 0,
      reqParStars: 0,
      bonuses: { atkBonus: 4, hpBonus: 18, stMultBonus: 0.04 },
      desc: 'Solve 3+ distinct Mana Spirit Theses -> +4 ATK, +18 HP & +4% ST Charge.',
    },
    {
      id: 'geo_ms_octet',
      name: 'Octet Spirit Circuitry',
      icon: '🔮',
      reqTheses: 8,
      reqTotalCircuits: 0,
      reqParStars: 0,
      bonuses: { atkBonus: 7, defBonus: 3, bossDmgPct: 10, critBonus: 0.04 },
      desc: 'Solve all 8 Mana Spirit Theses -> +7 ATK, +3 DEF, +10% Boss DMG & +4% Crit.',
    },
    {
      id: 'geo_ms_prism',
      name: 'Grand Prism Perfectionist',
      icon: '👑',
      reqTheses: 0,
      reqTotalCircuits: 12,
      reqParStars: 6,
      bonuses: { atkBonus: 6, hpBonus: 28, lootBonusPct: 12, staggerBonusPct: 10 },
      desc: 'Complete 12+ circuits OR earn 6+ Par 3★ ratings -> +6 ATK, +28 HP, +12% Loot & +10% Boss Stagger.',
    },
  ];

  function createDefaultGeoAcademyState() {
    return {
      credits: 0,
      totalCircuitsSolved: 0,
      practiceSolved: 0,
      parThreeStars: 0,
      prismsOverdriven: 0,
      totalProcs: 0,
      solvedTheses: {},      // { thesisId: { bestStars, bestMoves, solves, prismCleared } }
      sigilRanks: {},        // { sigilId: 1 | 2 | 3 }
      equippedSigilId: null,
      selectedTierId: 'tier_apprentice',
      history: [],
    };
  }

  function ensureGeoAcademyState(state) {
    if (!state || typeof state !== 'object') return createDefaultGeoAcademyState();
    const def = createDefaultGeoAcademyState();
    if (!state.geoAcademy || typeof state.geoAcademy !== 'object') {
      state.geoAcademy = def;
      return state.geoAcademy;
    }
    const ga = state.geoAcademy;
    if (typeof ga.credits !== 'number' || !Number.isFinite(ga.credits) || ga.credits < 0) ga.credits = 0;
    if (typeof ga.totalCircuitsSolved !== 'number' || ga.totalCircuitsSolved < 0) ga.totalCircuitsSolved = 0;
    if (typeof ga.practiceSolved !== 'number' || ga.practiceSolved < 0) ga.practiceSolved = 0;
    if (typeof ga.parThreeStars !== 'number' || ga.parThreeStars < 0) ga.parThreeStars = 0;
    if (typeof ga.prismsOverdriven !== 'number' || ga.prismsOverdriven < 0) ga.prismsOverdriven = 0;
    if (typeof ga.totalProcs !== 'number' || ga.totalProcs < 0) ga.totalProcs = 0;
    if (!ga.solvedTheses || typeof ga.solvedTheses !== 'object') ga.solvedTheses = {};
    if (!ga.sigilRanks || typeof ga.sigilRanks !== 'object') ga.sigilRanks = {};
    // Sanitize sigilRanks and equippedSigilId
    for (const sid of Object.keys(ga.sigilRanks)) {
      if (!SIGIL_BY_ID[sid]) {
        delete ga.sigilRanks[sid];
      } else {
        const r = Math.floor(Number(ga.sigilRanks[sid]) || 0);
        if (r < 1) delete ga.sigilRanks[sid];
        else ga.sigilRanks[sid] = Math.min(3, r);
      }
    }
    if (ga.equippedSigilId && (!SIGIL_BY_ID[ga.equippedSigilId] || !ga.sigilRanks[ga.equippedSigilId])) {
      ga.equippedSigilId = null;
    }
    if (!ga.selectedTierId || !TIER_BY_ID[ga.selectedTierId]) {
      ga.selectedTierId = 'tier_apprentice';
    }
    if (!Array.isArray(ga.history)) ga.history = [];
    return ga;
  }

  function getSolvedThesisCount(state) {
    const ga = ensureGeoAcademyState(state);
    return SPIRIT_THESES.filter((t) => Boolean(ga.solvedTheses[t.id])).length;
  }

  function getAcademicRank(state) {
    const solved = getSolvedThesisCount(state);
    let current = ACADEMIC_RANKS[0];
    for (const r of ACADEMIC_RANKS) {
      if (solved >= r.minTheses) current = r;
    }
    return current;
  }

  function isTierUnlocked(state, tierId) {
    const tier = TIER_BY_ID[tierId];
    if (!tier) return false;
    return getSolvedThesisCount(state) >= tier.unlockSolved;
  }

  function isThesisUnlocked(state, thesisId) {
    const thesis = THESIS_BY_ID[thesisId];
    if (!thesis) return false;
    return isTierUnlocked(state, thesis.tierId);
  }

  /**
   * Build a board from declarative solved paths (`source`, `sinks`, `prisms`, `voids`, `paths`),
   * then scramble rotatable tiles deterministically while computing exact BFS flow and Par Moves.
   */
  function _buildBoardFromLayout(opts) {
    const {
      id,
      mode,
      thesisId,
      tierId,
      name,
      icon,
      color,
      element,
      gridSize,
      layout,
      seed,
      rewardCredits,
      rewardGold,
      rewardEssence,
      rewardSpiritCoins,
      facultyQuote,
    } = opts;

    const N = gridSize;
    const rng = createRng(seed || 1001);
    const idxOf = (r, c) => r * N + c;
    const keyOf = (r, c) => `${r},${c}`;

    const portMask = new Array(N * N).fill(0);
    const onPath = new Array(N * N).fill(false);

    const connectEdge = (r1, c1, r2, c2) => {
      const dr = r2 - r1;
      const dc = c2 - c1;
      const i1 = idxOf(r1, c1);
      const i2 = idxOf(r2, c2);
      onPath[i1] = true;
      onPath[i2] = true;
      if (dr === -1 && dc === 0) {
        portMask[i1] |= DIR_N;
        portMask[i2] |= DIR_S;
      } else if (dr === 1 && dc === 0) {
        portMask[i1] |= DIR_S;
        portMask[i2] |= DIR_N;
      } else if (dr === 0 && dc === 1) {
        portMask[i1] |= DIR_E;
        portMask[i2] |= DIR_W;
      } else if (dr === 0 && dc === -1) {
        portMask[i1] |= DIR_W;
        portMask[i2] |= DIR_E;
      }
    };

    for (const chain of layout.paths) {
      for (let i = 0; i < chain.length - 1; i++) {
        connectEdge(chain[i][0], chain[i][1], chain[i + 1][0], chain[i + 1][1]);
      }
    }

    const sourceKey = keyOf(layout.source[0], layout.source[1]);
    const sinkSet = new Set(layout.sinks.map(([r, c]) => keyOf(r, c)));
    const prismSet = new Set((layout.prisms || []).map(([r, c]) => keyOf(r, c)));
    const voidSet = new Set((layout.voids || []).map(([r, c]) => keyOf(r, c)));

    const tiles = [];
    for (let r = 0; r < N; r++) {
      for (let c = 0; c < N; c++) {
        const idx = idxOf(r, c);
        const k = keyOf(r, c);
        if (k === sourceKey) {
          tiles.push({
            idx, r, c,
            kind: 'source',
            locked: true,
            fixedMask: portMask[idx] || 15,
            rot: 0,
            solvedRot: 0,
            isSolutionPath: true,
            powered: true,
            hinted: false,
          });
        } else if (sinkSet.has(k)) {
          tiles.push({
            idx, r, c,
            kind: 'sink',
            locked: true,
            fixedMask: portMask[idx] || 15,
            rot: 0,
            solvedRot: 0,
            isSolutionPath: true,
            powered: false,
            hinted: false,
          });
        } else if (prismSet.has(k)) {
          tiles.push({
            idx, r, c,
            kind: 'prism',
            locked: true,
            fixedMask: 15, // Crystal Prism conducts all 4 ports once energized!
            rot: 0,
            solvedRot: 0,
            isSolutionPath: true,
            powered: false,
            hinted: false,
          });
        } else if (voidSet.has(k)) {
          tiles.push({
            idx, r, c,
            kind: 'void',
            locked: true,
            fixedMask: 0,
            rot: 0,
            solvedRot: 0,
            isSolutionPath: false,
            powered: false,
            hinted: false,
          });
        } else if (onPath[idx] && portMask[idx] > 0) {
          const spec = maskToPipeKindAndRot(portMask[idx]);
          tiles.push({
            idx, r, c,
            kind: spec.kind,
            locked: false,
            fixedMask: null,
            rot: spec.rot,
            solvedRot: spec.rot,
            isSolutionPath: true,
            powered: false,
            hinted: false,
          });
        } else {
          // Decorative decoy conduit tile (rotatable, adds spatial deduction richness)
          const roll = rng();
          const decoyKind = roll < 0.44 ? 'elbow' : roll < 0.78 ? 'straight' : 'tee';
          const decoyRot = Math.floor(rng() * 4);
          tiles.push({
            idx, r, c,
            kind: decoyKind,
            locked: false,
            fixedMask: null,
            rot: decoyRot,
            solvedRot: decoyRot,
            isSolutionPath: false,
            powered: false,
            hinted: false,
          });
        }
      }
    }

    // Scramble rotatable solution-path tiles deterministically so puzzle starts unsolved
    let minCwClicks = 0;
    const rotatablePathTiles = tiles.filter((t) => !t.locked && t.isSolutionPath && t.kind !== 'cross');
    for (let i = 0; i < rotatablePathTiles.length; i++) {
      const t = rotatablePathTiles[i];
      if (t.kind === 'straight') {
        // 65% chance to flip perpendicular (guaranteeing at least 1 click)
        if (rng() < 0.65 || i === 0) {
          t.rot = (t.solvedRot + 1) % 4;
          minCwClicks += 1;
        }
      } else {
        // Elbow or Tee: offset by 1, 2, or 3 clockwise steps
        const offset = 1 + Math.floor(rng() * 3);
        t.rot = (t.solvedRot + offset) % 4;
        const cwToSolve = (t.solvedRot - t.rot + 4) % 4;
        const ccwToSolve = (t.rot - t.solvedRot + 4) % 4;
        minCwClicks += Math.min(cwToSolve, ccwToSolve);
      }
    }

    const circuit = {
      id,
      mode: mode || 'thesis',
      thesisId: thesisId || null,
      tierId,
      name,
      icon,
      color: color || '#ffe066',
      element: element || 'light',
      gridSize: N,
      tiles,
      moves: 0,
      hintsUsed: 0,
      parMoves: Math.max(4, minCwClicks + 3),
      twoStarMoves: Math.max(8, minCwClicks + 9),
      status: 'active', // 'active' | 'solved'
      settled: false,
      sinksTotal: layout.sinks.length,
      sinksPowered: 0,
      prismsTotal: (layout.prisms || []).length,
      prismsPowered: 0,
      rewardCredits: rewardCredits || 12,
      rewardGold: rewardGold || 40,
      rewardEssence: rewardEssence || 1,
      rewardSpiritCoins: rewardSpiritCoins || 0,
      facultyQuote: facultyQuote || '',
      initialRots: tiles.map((t) => t.rot),
    };

    evaluateCircuitFlow(circuit);
    // Edge guard: if an accidental alternate path solved the board immediately, twist one path tile
    if (circuit.status === 'solved' && rotatablePathTiles.length > 0) {
      const target = rotatablePathTiles[0];
      target.rot = (target.rot + 1) % 4;
      circuit.initialRots[target.idx] = target.rot;
      circuit.status = 'active';
      evaluateCircuitFlow(circuit);
    }
    return circuit;
  }

  /**
   * Recompute live BFS mana flow from all source tiles across matching adjacent ports.
   */
  function evaluateCircuitFlow(circuit) {
    if (!circuit || !Array.isArray(circuit.tiles)) return circuit;
    const N = circuit.gridSize;
    const tiles = circuit.tiles;
    for (const t of tiles) t.powered = false;

    const queue = [];
    for (const t of tiles) {
      if (t.kind === 'source') {
        t.powered = true;
        queue.push(t.idx);
      }
    }

    const dirs = [
      { dr: -1, dc: 0, outBit: DIR_N, inBit: DIR_S },
      { dr: 0, dc: 1, outBit: DIR_E, inBit: DIR_W },
      { dr: 1, dc: 0, outBit: DIR_S, inBit: DIR_N },
      { dr: 0, dc: -1, outBit: DIR_W, inBit: DIR_E },
    ];

    let head = 0;
    while (head < queue.length) {
      const curIdx = queue[head++];
      const cur = tiles[curIdx];
      const curMask = getTileMask(cur);
      for (const d of dirs) {
        if (!(curMask & d.outBit)) continue;
        const nr = cur.r + d.dr;
        const nc = cur.c + d.dc;
        if (nr < 0 || nr >= N || nc < 0 || nc >= N) continue;
        const nextIdx = nr * N + nc;
        const next = tiles[nextIdx];
        if (!next || next.powered) continue;
        const nextMask = getTileMask(next);
        if (nextMask & d.inBit) {
          next.powered = true;
          queue.push(nextIdx);
        }
      }
    }

    let sinksPowered = 0;
    let sinksTotal = 0;
    let prismsPowered = 0;
    let prismsTotal = 0;
    for (const t of tiles) {
      if (t.kind === 'sink') {
        sinksTotal++;
        if (t.powered) sinksPowered++;
      } else if (t.kind === 'prism') {
        prismsTotal++;
        if (t.powered) prismsPowered++;
      }
    }

    circuit.sinksTotal = sinksTotal;
    circuit.sinksPowered = sinksPowered;
    circuit.prismsTotal = prismsTotal;
    circuit.prismsPowered = prismsPowered;
    if (sinksTotal > 0 && sinksPowered >= sinksTotal) {
      circuit.status = 'solved';
    }
    return circuit;
  }

  /**
   * Deterministic procedural layout generator for Endless Practice Circuits.
   * Uses randomized spanning-tree / shortest-path routing with optional Prisms & Void Blockers
   * so every generated board is 100% guaranteed solvable.
   */
  function _generateProceduralLayout(tier, seed) {
    const N = tier.gridSize;
    const rng = createRng(seed);
    const keyOf = (r, c) => `${r},${c}`;

    // Pick Source on a border tile
    const borderCells = [];
    for (let r = 0; r < N; r++) {
      for (let c = 0; c < N; c++) {
        if (r === 0 || r === N - 1 || c === 0 || c === N - 1) borderCells.push([r, c]);
      }
    }
    const source = borderCells[Math.floor(rng() * borderCells.length)];
    const used = new Set([keyOf(source[0], source[1])]);

    // Pick Sinks at Manhattan distance >= N - 1 from source
    const sinks = [];
    const farCandidates = [];
    for (let r = 0; r < N; r++) {
      for (let c = 0; c < N; c++) {
        const k = keyOf(r, c);
        if (used.has(k)) continue;
        const dist = Math.abs(r - source[0]) + Math.abs(c - source[1]);
        if (dist >= N - 1) farCandidates.push([r, c]);
      }
    }
    // Shuffle farCandidates
    for (let i = farCandidates.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      const tmp = farCandidates[i];
      farCandidates[i] = farCandidates[j];
      farCandidates[j] = tmp;
    }
    for (let i = 0; i < tier.sinkCount && i < farCandidates.length; i++) {
      sinks.push(farCandidates[i]);
      used.add(keyOf(farCandidates[i][0], farCandidates[i][1]));
    }

    // Build connected paths from source to each sink using randomized Dijkstra/BFS
    const paths = [];
    const pathCells = new Set([keyOf(source[0], source[1])]);
    for (const sink of sinks) {
      // Find a winding valid path from source to sink using randomized weights
      const weights = Array.from({ length: N * N }, () => 1 + rng() * 5);
      const dist = new Array(N * N).fill(Infinity);
      const prev = new Array(N * N).fill(-1);
      const startIdx = source[0] * N + source[1];
      const endIdx = sink[0] * N + sink[1];
      dist[startIdx] = 0;
      const visited = new Array(N * N).fill(false);

      for (let step = 0; step < N * N; step++) {
        let u = -1;
        let best = Infinity;
        for (let i = 0; i < N * N; i++) {
          if (!visited[i] && dist[i] < best) {
            best = dist[i];
            u = i;
          }
        }
        if (u === -1 || u === endIdx) break;
        visited[u] = true;
        const ur = Math.floor(u / N);
        const uc = u % N;
        const nbrs = [[ur - 1, uc], [ur + 1, uc], [ur, uc - 1], [ur, uc + 1]];
        for (const [nr, nc] of nbrs) {
          if (nr < 0 || nr >= N || nc < 0 || nc >= N) continue;
          const v = nr * N + nc;
          // Don't pass through another sink mid-path
          const nk = keyOf(nr, nc);
          if (v !== endIdx && sinks.some(([sr, sc]) => sr === nr && sc === nc)) continue;
          const w = pathCells.has(nk) ? 0.6 : weights[v];
          if (dist[u] + w < dist[v]) {
            dist[v] = dist[u] + w;
            prev[v] = u;
          }
        }
      }

      const chain = [];
      let cur = endIdx;
      while (cur !== -1) {
        chain.push([Math.floor(cur / N), cur % N]);
        cur = prev[cur];
      }
      chain.reverse();
      if (chain.length >= 2) {
        paths.push(chain);
        for (const [pr, pc] of chain) pathCells.add(keyOf(pr, pc));
      }
    }

    // Place Prism Amplifiers on interior path tiles (not source, not sink)
    const interiorPath = [];
    for (const k of pathCells) {
      if (used.has(k)) continue;
      const [r, c] = k.split(',').map(Number);
      interiorPath.push([r, c]);
    }
    const prisms = [];
    for (let i = 0; i < tier.prismCount && interiorPath.length > 0; i++) {
      const pick = Math.floor(rng() * interiorPath.length);
      const cell = interiorPath.splice(pick, 1)[0];
      prisms.push(cell);
      used.add(keyOf(cell[0], cell[1]));
    }

    // Place Void Blockers strictly OFF the solution path
    const offPath = [];
    for (let r = 0; r < N; r++) {
      for (let c = 0; c < N; c++) {
        const k = keyOf(r, c);
        if (!pathCells.has(k)) offPath.push([r, c]);
      }
    }
    const voids = [];
    for (let i = 0; i < tier.voidCount && offPath.length > 0; i++) {
      const pick = Math.floor(rng() * offPath.length);
      voids.push(offPath.splice(pick, 1)[0]);
    }

    return { source, sinks, prisms, voids, paths };
  }

  function startThesisCircuit(state, thesisId) {
    ensureGeoAcademyState(state);
    const thesis = THESIS_BY_ID[thesisId];
    if (!thesis) return { ok: false, reason: 'Unknown Spirit Thesis.' };
    if (!isThesisUnlocked(state, thesisId)) {
      const tier = TIER_BY_ID[thesis.tierId];
      return {
        ok: false,
        reason: `${tier ? tier.name : 'This hall'} unlocks after solving ${tier ? tier.unlockSolved : 0} Spirit Theses.`,
      };
    }
    const circuit = _buildBoardFromLayout({
      id: `${thesis.id}_${Date.now()}`,
      mode: 'thesis',
      thesisId: thesis.id,
      tierId: thesis.tierId,
      name: thesis.name,
      icon: thesis.icon,
      color: thesis.color,
      element: thesis.element,
      gridSize: thesis.gridSize,
      layout: thesis.layout,
      seed: thesis.seed,
      rewardCredits: thesis.rewardCredits,
      rewardGold: thesis.rewardGold,
      rewardEssence: thesis.rewardEssence,
      rewardSpiritCoins: thesis.rewardSpiritCoins,
      facultyQuote: thesis.facultyQuote,
    });
    return { ok: true, circuit, thesis };
  }

  function startPracticeCircuit(state, tierId, seedOverride) {
    const ga = ensureGeoAcademyState(state);
    const tier = TIER_BY_ID[tierId] || ACADEMY_TIERS[0];
    if (!isTierUnlocked(state, tier.id)) {
      return { ok: false, reason: `${tier.name} unlocks after solving ${tier.unlockSolved} Spirit Theses.` };
    }
    ga.selectedTierId = tier.id;
    const seed = seedOverride != null
      ? Number(seedOverride)
      : ((ga.practiceSolved + 1) * 7919 + tier.tier * 104729 + (Date.now() % 9973));
    const layout = _generateProceduralLayout(tier, seed);
    const circuit = _buildBoardFromLayout({
      id: `practice_${tier.id}_${seed}`,
      mode: 'practice',
      thesisId: null,
      tierId: tier.id,
      name: `${tier.name} — Practice Circuit #${ga.practiceSolved + 1}`,
      icon: tier.icon,
      color: tier.color,
      element: 'light',
      gridSize: tier.gridSize,
      layout,
      seed: seed + 17,
      rewardCredits: tier.practiceCredits,
      rewardGold: tier.practiceGold,
      rewardEssence: tier.practiceEssence,
      rewardSpiritCoins: tier.tier >= 3 ? 1 : 0,
      facultyQuote: `${tier.faculty}: "Endless practice refines the Arcanist's instinct — earn Credits & Lucre freely!"`,
    });
    return { ok: true, circuit, tier };
  }

  function rotateCircuitTile(circuit, tileIdx, delta = 1) {
    if (!circuit || circuit.status !== 'active') {
      return { ok: false, reason: 'Circuit is already complete.' };
    }
    const tile = circuit.tiles && circuit.tiles[tileIdx];
    if (!tile) return { ok: false, reason: 'Invalid conduit tile.' };
    if (tile.locked) return { ok: false, reason: 'This rune node is anchored in place.' };

    const step = delta < 0 ? 3 : 1;
    tile.rot = (tile.rot + step) % 4;
    circuit.moves += 1;
    evaluateCircuitFlow(circuit);
    return {
      ok: true,
      tile,
      solved: circuit.status === 'solved',
      sinksPowered: circuit.sinksPowered,
      sinksTotal: circuit.sinksTotal,
      prismsPowered: circuit.prismsPowered,
      prismsTotal: circuit.prismsTotal,
    };
  }

  function resetCircuitBoard(circuit) {
    if (!circuit || !Array.isArray(circuit.tiles)) return { ok: false, reason: 'No active circuit.' };
    if (circuit.settled) return { ok: false, reason: 'Circuit already settled.' };
    for (let i = 0; i < circuit.tiles.length; i++) {
      const t = circuit.tiles[i];
      if (!t.locked && circuit.initialRots && circuit.initialRots[i] != null) {
        t.rot = circuit.initialRots[i];
        t.hinted = false;
      }
    }
    circuit.moves = 0;
    circuit.status = 'active';
    evaluateCircuitFlow(circuit);
    return { ok: true, circuit };
  }

  /**
   * Mana Hint: snaps 1 misoriented solution-path pipe directly to its solved angle.
   * First hint per puzzle is FREE; additional hints cost 15 Gold.
   */
  function applyCircuitHint(state, circuit) {
    if (!circuit || circuit.status !== 'active') {
      return { ok: false, reason: 'Circuit is already complete.' };
    }
    const costGold = circuit.hintsUsed === 0 ? 0 : 15;
    if (costGold > 0 && state && (state.gold || 0) < costGold) {
      return { ok: false, reason: `Need ${costGold}G for another Mana Hint.` };
    }
    const target = circuit.tiles.find((t) => {
      if (t.locked || !t.isSolutionPath || t.kind === 'cross') return false;
      const curMask = getTileMask(t);
      const solvedMask = rotateMask(PIPE_BASE_MASK[t.kind] || 0, t.solvedRot);
      return curMask !== solvedMask;
    });
    if (!target) {
      return { ok: false, reason: 'All solution conduits are already aligned!' };
    }
    if (costGold > 0 && state) {
      state.gold -= costGold;
    }
    target.rot = target.solvedRot;
    target.hinted = true;
    circuit.hintsUsed += 1;
    circuit.moves += 1;
    evaluateCircuitFlow(circuit);
    return {
      ok: true,
      tile: target,
      costGold,
      solved: circuit.status === 'solved',
    };
  }

  function computeParStars(circuit) {
    if (!circuit || circuit.status !== 'solved') return 0;
    if (circuit.moves <= circuit.parMoves && circuit.hintsUsed === 0) return 3;
    if (circuit.moves <= circuit.twoStarMoves) return 2;
    return 1;
  }

  /**
   * Settle a completed circuit: awards Research Credits, Gold, Essence, Spirit Coins,
   * unlocks the corresponding Spirit Arcane Sigil on first Thesis solve, and records history.
   */
  function settleCircuit(state, circuit) {
    const ga = ensureGeoAcademyState(state);
    if (!circuit || circuit.status !== 'solved') {
      return { ok: false, reason: 'Circuit is not yet solved.' };
    }
    if (circuit.settled) {
      return { ok: false, reason: 'Circuit rewards already collected.' };
    }
    circuit.settled = true;

    const stars = computeParStars(circuit);
    const prismOverdrive = circuit.prismsTotal > 0 && circuit.prismsPowered >= circuit.prismsTotal;
    const isThesis = circuit.mode === 'thesis' && Boolean(circuit.thesisId && THESIS_BY_ID[circuit.thesisId]);
    const thesis = isThesis ? THESIS_BY_ID[circuit.thesisId] : null;
    const firstThesisClear = isThesis && !ga.solvedTheses[thesis.id];

    // First clear gives full Thesis reward; replays give 60% repeatable study stipend
    const baseMult = isThesis ? (firstThesisClear ? 1.0 : 0.6) : 1.0;
    const starBonusMult = stars === 3 ? 1.25 : stars === 2 ? 1.1 : 1.0;
    const prismCredits = prismOverdrive ? circuit.prismsPowered * 12 : 0;
    const prismGoldMult = prismOverdrive ? 1.25 : 1.0;

    const creditsEarned = Math.max(4, Math.round(circuit.rewardCredits * baseMult * starBonusMult) + prismCredits);
    const goldEarned = Math.max(12, Math.round(circuit.rewardGold * baseMult * starBonusMult * prismGoldMult));
    const essenceEarned = firstThesisClear || !isThesis ? (circuit.rewardEssence || 1) : 0;
    const spiritCoinsEarned = firstThesisClear
      ? (circuit.rewardSpiritCoins || 1)
      : (!isThesis && prismOverdrive && stars === 3 ? (circuit.rewardSpiritCoins || 0) : 0);

    ga.credits += creditsEarned;
    ga.totalCircuitsSolved += 1;
    if (!isThesis) ga.practiceSolved += 1;
    if (stars === 3) ga.parThreeStars += 1;
    if (prismOverdrive) ga.prismsOverdriven += 1;

    let unlockedSigil = null;
    if (isThesis && thesis) {
      const prev = ga.solvedTheses[thesis.id];
      ga.solvedTheses[thesis.id] = {
        bestStars: prev ? Math.max(prev.bestStars || 0, stars) : stars,
        bestMoves: prev ? Math.min(prev.bestMoves || 999, circuit.moves) : circuit.moves,
        solves: (prev ? prev.solves || 0 : 0) + 1,
        prismCleared: Boolean((prev && prev.prismCleared) || prismOverdrive),
      };
      if (thesis.sigilId && SIGIL_BY_ID[thesis.sigilId] && !ga.sigilRanks[thesis.sigilId]) {
        ga.sigilRanks[thesis.sigilId] = 1;
        unlockedSigil = SIGIL_BY_ID[thesis.sigilId];
        if (!ga.equippedSigilId) {
          ga.equippedSigilId = thesis.sigilId;
        }
      }
    }

    // Apply cross-system Fa'Diel currency payouts
    state.gold = (state.gold || 0) + goldEarned;
    state.manaEssence = (state.manaEssence || 0) + essenceEarned;
    if (spiritCoinsEarned > 0) {
      state.spiritCoins = (state.spiritCoins || 0) + spiritCoinsEarned;
    }

    ga.history.unshift({
      name: circuit.name,
      mode: circuit.mode,
      stars,
      moves: circuit.moves,
      prismOverdrive,
      creditsEarned,
      goldEarned,
    });
    if (ga.history.length > 14) ga.history.length = 14;

    return {
      ok: true,
      stars,
      moves: circuit.moves,
      prismOverdrive,
      firstThesisClear,
      creditsEarned,
      goldEarned,
      essenceEarned,
      spiritCoinsEarned,
      unlockedSigil,
      rank: getAcademicRank(state),
    };
  }

  function equipArcaneSigil(state, sigilId) {
    const ga = ensureGeoAcademyState(state);
    if (!sigilId) {
      ga.equippedSigilId = null;
      return { ok: true, equippedSigilId: null };
    }
    const sigil = SIGIL_BY_ID[sigilId];
    if (!sigil) return { ok: false, reason: 'Unknown Arcane Sigil.' };
    if (!ga.sigilRanks[sigilId]) {
      const thesis = THESIS_BY_ID[sigil.thesisId];
      return { ok: false, reason: `Solve ${thesis ? thesis.name : 'its Spirit Thesis'} to unlock this Sigil.` };
    }
    ga.equippedSigilId = sigilId;
    return { ok: true, equippedSigilId: sigilId, sigil, rank: ga.sigilRanks[sigilId] };
  }

  function upgradeArcaneSigil(state, sigilId) {
    const ga = ensureGeoAcademyState(state);
    const sigil = SIGIL_BY_ID[sigilId];
    if (!sigil) return { ok: false, reason: 'Unknown Arcane Sigil.' };
    const currentRank = ga.sigilRanks[sigilId] || 0;
    if (currentRank < 1) {
      return { ok: false, reason: 'Unlock this Sigil by solving its Spirit Thesis first.' };
    }
    if (currentRank >= 3) {
      return { ok: false, reason: `${sigil.name} is already at Rank III (Master).` };
    }
    const nextRank = currentRank + 1;
    const cost = SIGIL_UPGRADE_COSTS[nextRank];
    if (ga.credits < cost.credits) {
      return { ok: false, reason: `Need ${cost.credits} Research Credits (have ${ga.credits}).` };
    }
    if ((state.gold || 0) < cost.gold) {
      return { ok: false, reason: `Need ${cost.gold}G (have ${state.gold || 0}G).` };
    }
    if ((state.manaEssence || 0) < cost.essence) {
      return { ok: false, reason: `Need ${cost.essence} Mana Essence (have ${state.manaEssence || 0}).` };
    }

    ga.credits -= cost.credits;
    state.gold -= cost.gold;
    state.manaEssence -= cost.essence;
    ga.sigilRanks[sigilId] = nextRank;
    return {
      ok: true,
      sigil,
      rank: nextRank,
      cost,
    };
  }

  function getScaledSigilBonuses(sigilId, rank) {
    const sigil = SIGIL_BY_ID[sigilId];
    if (!sigil || !rank || rank < 1) return {};
    const mult = SIGIL_RANK_MULT[Math.min(3, Math.max(1, rank))] || 1.0;
    const b = sigil.baseBonuses || {};
    const out = {};
    if (b.atkBonus) out.atkBonus = Math.round(b.atkBonus * mult);
    if (b.defBonus) out.defBonus = Math.round(b.defBonus * mult);
    if (b.hpBonus) out.hpBonus = Math.round(b.hpBonus * mult);
    if (b.critBonus) out.critBonus = Number((b.critBonus * mult).toFixed(3));
    if (b.stMultBonus) out.stMultBonus = Number((b.stMultBonus * mult).toFixed(3));
    if (b.bossDmgPct) out.bossDmgPct = Math.round(b.bossDmgPct * mult);
    if (b.lootBonusPct) out.lootBonusPct = Math.round(b.lootBonusPct * mult);
    if (b.staggerBonusPct) out.staggerBonusPct = Math.round(b.staggerBonusPct * mult);
    if (b.instBonus) out.instBonus = Math.round(b.instBonus * mult);
    return out;
  }

  function getUnlockedMilestones(state) {
    const ga = ensureGeoAcademyState(state);
    const thesesSolved = getSolvedThesisCount(state);
    return ACADEMY_MILESTONES.filter((m) => {
      if (m.reqTheses > 0 && thesesSolved >= m.reqTheses) return true;
      if (m.reqTotalCircuits > 0 && ga.totalCircuitsSolved >= m.reqTotalCircuits) return true;
      if (m.reqParStars > 0 && ga.parThreeStars >= m.reqParStars) return true;
      return false;
    });
  }

  /**
   * Compute combined Hero stat bonuses & live 2.5D combat profile (clean Lv.1 baseline).
   */
  function getGeoAcademyCombatBonuses(state) {
    const ga = ensureGeoAcademyState(state);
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
      activeSigil: null,
      milestonesUnlocked: [],
      rank: getAcademicRank(state),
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
    for (const ms of unlockedMs) {
      addMap(ms.bonuses);
    }

    if (ga.equippedSigilId && ga.sigilRanks[ga.equippedSigilId]) {
      const rank = ga.sigilRanks[ga.equippedSigilId];
      const sigil = SIGIL_BY_ID[ga.equippedSigilId];
      const mult = SIGIL_RANK_MULT[rank] || 1.0;
      addMap(getScaledSigilBonuses(sigil.id, rank));
      bonuses.activeSigil = {
        id: sigil.id,
        name: sigil.name,
        icon: sigil.icon,
        color: sigil.color,
        element: sigil.element,
        rank,
        procName: sigil.procName,
        procKind: sigil.procKind,
        procMult: Number((sigil.procMult * mult).toFixed(2)),
        procHealPct: sigil.procHealPct ? Number((sigil.procHealPct * (1 + (rank - 1) * 0.4)).toFixed(3)) : 0,
        procStGain: sigil.procStGain ? Math.round(sigil.procStGain * mult) : 0,
        procStagger: sigil.procStagger ? Math.round(sigil.procStagger * mult) : 0,
        procGoldBonus: sigil.procGoldBonus ? Math.round(sigil.procGoldBonus * mult) : 0,
        procCd: sigil.procCd || 9.0,
        hitsNeeded: sigil.hitsNeeded || 4,
      };
    }

    return bonuses;
  }

  function summarizeGeoAcademy(state) {
    const ga = ensureGeoAcademyState(state);
    const thesesSolved = getSolvedThesisCount(state);
    const rank = getAcademicRank(state);
    const unlockedMilestones = getUnlockedMilestones(state);
    const unlockedSigilsCount = Object.keys(ga.sigilRanks).length;
    const equippedSigil = ga.equippedSigilId ? SIGIL_BY_ID[ga.equippedSigilId] : null;
    const equippedRank = equippedSigil ? (ga.sigilRanks[equippedSigil.id] || 1) : 0;
    const bonuses = getGeoAcademyCombatBonuses(state);
    return {
      credits: ga.credits,
      totalCircuitsSolved: ga.totalCircuitsSolved,
      practiceSolved: ga.practiceSolved,
      parThreeStars: ga.parThreeStars,
      prismsOverdriven: ga.prismsOverdriven,
      totalProcs: ga.totalProcs,
      thesesSolved,
      thesesTotal: SPIRIT_THESES.length,
      unlockedSigilsCount,
      sigilsTotal: ARCANE_SIGILS.length,
      equippedSigil,
      equippedRank,
      rank,
      unlockedMilestones,
      milestonesTotal: ACADEMY_MILESTONES.length,
      bonuses,
      selectedTierId: ga.selectedTierId,
      history: ga.history,
    };
  }

  /**
   * Render a crisp inline SVG for an individual circuit tile (conduit pipes, glowing mana core,
   * crystal sink, diamond prism amplifier, or cracked void stone).
   */
  function renderTileSvg(tile, color) {
    const accent = color || '#ffe066';
    const powered = Boolean(tile && tile.powered);
    const strokeOuter = powered ? '#fff9db' : '#5c4d3e';
    const strokeInner = powered ? accent : '#8d7a64';
    const mask = getTileMask(tile);

    if (tile.kind === 'void') {
      return (
        `<svg viewBox="0 0 60 60" width="100%" height="100%" style="display:block;">` +
        `<rect x="4" y="4" width="52" height="52" rx="8" fill="#231c19" stroke="#4a3c35" stroke-width="2"/>` +
        `<path d="M14 16 L28 30 L18 46 M44 14 L31 28 L46 44" stroke="#6c5952" stroke-width="3" fill="none" stroke-linecap="round"/>` +
        `<circle cx="30" cy="30" r="5" fill="#3a2f2a"/>` +
        `</svg>`
      );
    }

    const segs = [];
    const drawArm = (x2, y2) => {
      segs.push(`<line x1="30" y1="30" x2="${x2}" y2="${y2}" stroke="${strokeOuter}" stroke-width="${powered ? 13 : 11}" stroke-linecap="round"/>`);
      segs.push(`<line x1="30" y1="30" x2="${x2}" y2="${y2}" stroke="${strokeInner}" stroke-width="${powered ? 7 : 5}" stroke-linecap="round"/>`);
    };
    if (mask & DIR_N) drawArm(30, 0);
    if (mask & DIR_E) drawArm(60, 30);
    if (mask & DIR_S) drawArm(30, 60);
    if (mask & DIR_W) drawArm(0, 30);

    let centerGlyph = `<circle cx="30" cy="30" r="${powered ? 7 : 6}" fill="${strokeInner}" stroke="${strokeOuter}" stroke-width="2"/>`;
    if (tile.kind === 'source') {
      centerGlyph =
        `<circle cx="30" cy="30" r="15" fill="${accent}" opacity="0.28"/>` +
        `<polygon points="30,11 45,30 30,49 15,30" fill="${accent}" stroke="#fff9db" stroke-width="2.4"/>` +
        `<circle cx="30" cy="30" r="5" fill="#fff9db"/>`;
    } else if (tile.kind === 'sink') {
      centerGlyph =
        `<circle cx="30" cy="30" r="15" fill="${powered ? accent : '#3d332a'}" stroke="${powered ? '#fff9db' : accent}" stroke-width="2.5"/>` +
        `<polygon points="30,18 39,30 30,42 21,30" fill="${powered ? '#fff9db' : '#786858'}"/>`;
    } else if (tile.kind === 'prism') {
      centerGlyph =
        `<polygon points="30,10 50,30 30,50 10,30" fill="${powered ? accent : '#342c3c'}" stroke="${powered ? '#fff9db' : '#b197fc'}" stroke-width="2.3"/>` +
        `<circle cx="30" cy="30" r="5" fill="${powered ? '#fff9db' : '#b197fc'}"/>`;
    }

    const hintBadge = tile.hinted
      ? `<circle cx="50" cy="10" r="5" fill="#69db7c" stroke="#1b3022" stroke-width="1.5"/>`
      : '';

    return (
      `<svg viewBox="0 0 60 60" width="100%" height="100%" style="display:block;">` +
      segs.join('') +
      centerGlyph +
      hintBadge +
      `</svg>`
    );
  }

  const GeoAcademy = {
    DIR_N,
    DIR_E,
    DIR_S,
    DIR_W,
    PIPE_BASE_MASK,
    ACADEMY_TIERS,
    TIER_BY_ID,
    SPIRIT_THESES,
    THESIS_BY_ID,
    ARCANE_SIGILS,
    SIGIL_BY_ID,
    SIGIL_RANK_MULT,
    SIGIL_UPGRADE_COSTS,
    ACADEMIC_RANKS,
    ACADEMY_MILESTONES,
    rotateMask,
    getTileMask,
    createDefaultGeoAcademyState,
    ensureGeoAcademyState,
    getSolvedThesisCount,
    getAcademicRank,
    isTierUnlocked,
    isThesisUnlocked,
    evaluateCircuitFlow,
    startThesisCircuit,
    startPracticeCircuit,
    rotateCircuitTile,
    resetCircuitBoard,
    applyCircuitHint,
    computeParStars,
    settleCircuit,
    equipArcaneSigil,
    upgradeArcaneSigil,
    getScaledSigilBonuses,
    getUnlockedMilestones,
    getGeoAcademyCombatBonuses,
    summarizeGeoAcademy,
    renderTileSvg,
  };

  root.LOM = root.LOM || {};
  root.LOM.GeoAcademy = GeoAcademy;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = GeoAcademy;
  }
})(typeof window !== 'undefined' ? window : globalThis);
