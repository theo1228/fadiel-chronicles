(function (root) {
  'use strict';

  /**
   * Branching Mana Tree Labyrinth for Fa'Diel Chronicles.
   * Zero-build UMD/IIFE module — Save Schema v7 compatible (additive backfill).
   *
   * 7-Tier Visual Branching Roguelite Expedition inside the Mana Tree:
   *   - Node Types: Combat, Elite Ambush, Elemental Shrine, Peddler Camp,
   *     Cursed Relic Altar, Rest Sanctuary, Tier-4 Guardian Mini-Boss &
   *     Tier-7 Astral Heart Final Boss.
   *   - 8 Stackable Astral Boons + 6 Risk-Reward Cursed Relics.
   *   - Persistent Run HP (15% Mana Dew recovery), Save/Reload mid-run,
   *     Safe Retreat (100% Petals/Gold), Defeat (50% Petals).
   *   - 6 Upgradeable Permanent Astral Mastery Nodes (Lv.0-3 via Astral Petals).
   */

  const ASTRAL_BOONS = [
    {
      id: 'solar_fang',
      name: 'Solar Fang',
      icon: '🔥',
      color: '#ff6b4a',
      desc: '+20% Hero ATK inside the Labyrinth.',
      mods: { heroAtkMult: 1.2 },
    },
    {
      id: 'zephyr_pulse',
      name: 'Zephyr Pulse',
      icon: '🍃',
      color: '#63e6be',
      desc: '+15% Move Speed & +20% ST Charge.',
      mods: { heroSpeedMult: 1.15, stChargeMult: 1.2 },
    },
    {
      id: 'verdant_bark',
      name: 'Verdant Bark',
      icon: '🌿',
      color: '#69db7c',
      desc: '+30 Max HP & +0.6 HP/s Regeneration.',
      mods: { heroHpFlat: 30, hpRegen: 0.6 },
    },
    {
      id: 'prism_edge',
      name: 'Prism Edge',
      icon: '🌈',
      color: '#ffd43b',
      desc: '+15% Critical Strike Chance.',
      mods: { critBonus: 0.15 },
    },
    {
      id: 'titan_breaker',
      name: 'Titan Breaker',
      icon: '🔨',
      color: '#f4a261',
      desc: '+35% Boss Guard-Break Stagger.',
      mods: { staggerMult: 1.35 },
    },
    {
      id: 'gilded_trail',
      name: 'Gilded Trail',
      icon: '🪙',
      color: '#f4c95d',
      desc: '+40% Gold & Astral Petals from Labyrinth rooms.',
      mods: { petalMult: 1.4, goldMult: 1.4 },
    },
    {
      id: 'aegis_bloom',
      name: 'Aegis Bloom',
      icon: '🛡',
      color: '#74c0fc',
      desc: '+6 Hero DEF & +15% Shrine/Room Healing.',
      mods: { defBonus: 6, healPctBonus: 0.15 },
    },
    {
      id: 'astral_echo',
      name: 'Astral Echo',
      icon: '✨',
      color: '#c77dff',
      desc: '+12% ATK · +15% ST Charge · +8% Crit.',
      mods: { heroAtkMult: 1.12, stChargeMult: 1.15, critBonus: 0.08 },
    },
  ];

  const CURSED_RELICS = [
    {
      id: 'bloodstained_chalice',
      name: 'Bloodstained Chalice',
      icon: '🩸',
      color: '#ff5c77',
      upside: '+35% ATK & +50% Astral Petals',
      drawback: '-20% Max HP during run',
      mods: { heroAtkMult: 1.35, petalMult: 1.5, heroHpMult: 0.8 },
    },
    {
      id: 'chrono_hourglass',
      name: 'Chrono Hourglass',
      icon: '⏳',
      color: '#72efdd',
      upside: '+40% ST Charge & +20% Move Speed',
      drawback: 'Enemies +20% Speed',
      mods: { stChargeMult: 1.4, heroSpeedMult: 1.2, enemySpeedMult: 1.2 },
    },
    {
      id: 'shattered_mirror',
      name: 'Shattered Mirror',
      icon: '🪞',
      color: '#e0aaff',
      upside: '+25% Crit & +30% Astral Petals',
      drawback: 'Enemies +20% ATK',
      mods: { critBonus: 0.25, petalMult: 1.3, enemyAtkMult: 1.2 },
    },
    {
      id: 'abyssal_crown',
      name: 'Abyssal Crown',
      icon: '👑',
      color: '#b197fc',
      upside: '+60% Astral Petals & +25% Hero ATK',
      drawback: 'No automatic post-room Mana Dew heal',
      mods: { petalMult: 1.6, heroAtkMult: 1.25, noPostRoomHeal: true },
    },
    {
      id: 'thorns_of_hubris',
      name: 'Thorns of Hubris',
      icon: '🌹',
      color: '#ff922b',
      upside: '+45% Guard-Break Stagger & +35% Petals',
      drawback: 'Enemies +25% HP',
      mods: { staggerMult: 1.45, petalMult: 1.35, enemyHpMult: 1.25 },
    },
    {
      id: 'hollow_vessel',
      name: 'Hollow Vessel',
      icon: '🏺',
      color: '#a9e34b',
      upside: '+30% Hero ATK & +30% ST Charge',
      drawback: '-15% Max HP & Enemies +15% ATK',
      mods: { heroAtkMult: 1.3, stChargeMult: 1.3, heroHpMult: 0.85, enemyAtkMult: 1.15 },
    },
  ];

  const ASTRAL_MASTERY_NODES = [
    {
      id: 'root_of_might',
      name: 'Root of Might',
      icon: '⚔',
      maxLevel: 3,
      costs: [3, 6, 10],
      perLevelDesc: '+1 Permanent Hero ATK per level (max +3)',
      effectKey: 'atkBonus',
      perLevelVal: 1,
    },
    {
      id: 'canopy_of_vigor',
      name: 'Canopy of Vigor',
      icon: '❤',
      maxLevel: 3,
      costs: [3, 6, 10],
      perLevelDesc: '+12 Permanent Hero Max HP per level (max +36)',
      effectKey: 'hpBonus',
      perLevelVal: 12,
    },
    {
      id: 'breeze_of_alacrity',
      name: 'Breeze of Alacrity',
      icon: '🍃',
      maxLevel: 3,
      costs: [3, 6, 10],
      perLevelDesc: '+4% Permanent ST Charge per level (max +12%)',
      effectKey: 'stMultBonus',
      perLevelVal: 0.04,
    },
    {
      id: 'dew_of_fortune',
      name: 'Dew of Fortune',
      icon: '🪙',
      maxLevel: 3,
      costs: [3, 6, 10],
      perLevelDesc: '+8% Permanent Map Loot & Petal Yield per level (max +24%)',
      effectKey: 'lootBonusPct',
      perLevelVal: 8,
    },
    {
      id: 'bark_of_resilience',
      name: 'Bark of Resilience',
      icon: '🛡',
      maxLevel: 3,
      costs: [3, 6, 10],
      perLevelDesc: '+2 Permanent Hero DEF per level (max +6)',
      effectKey: 'defBonus',
      perLevelVal: 2,
    },
    {
      id: 'heart_of_tree',
      name: 'Heart of the Tree',
      icon: '🌳',
      maxLevel: 3,
      costs: [4, 7, 12],
      perLevelDesc: '+1 Boon Reroll/run & +15% Shrine Heal per level (max 3 / +45%)',
      effectKey: 'labyrinthPerks',
      perLevelVal: 1,
    },
  ];

  const BOON_BY_ID = Object.fromEntries(ASTRAL_BOONS.map((b) => [b.id, b]));
  const CURSE_BY_ID = Object.fromEntries(CURSED_RELICS.map((c) => [c.id, c]));
  const MASTERY_BY_ID = Object.fromEntries(ASTRAL_MASTERY_NODES.map((m) => [m.id, m]));

  const LABYRINTH_MINIBOSSES = ['crystal_wyrm_veloria', 'flame_abbot_ignis', 'abyssal_kraken_thalassa', 'mirror_phantom_noir'];
  const LABYRINTH_FINAL_BOSSES = ['arch_dragon_aurelion', 'jumi_guardian', 'seraphina_mana_avatar', 'mana_sovereign_radiance', 'celestial_archon_seraphiel', 'infinite_mana_emperor'];
  const LABYRINTH_REGULARS = ['bramble_slime', 'cinder_imp', 'marsh_wisp', 'zephyr_sprite', 'prism_golem', 'sand_scorpion', 'phantom_corsair', 'aegis_knight', 'astral_mage', 'golem_sentinel'];
  const LABYRINTH_ELEMENTS = ['fire', 'water', 'earth', 'wind', 'light', 'dark'];

  const NODE_KIND_META = {
    combat: { icon: '⚔', label: 'Astral Skirmish', color: '#e07a5f' },
    elite: { icon: '👑', label: 'Elite Ambush', color: '#d9480f' },
    shrine: { icon: '✨', label: 'Elemental Shrine', color: '#72efdd' },
    camp: { icon: '⛺', label: 'Peddler Camp', color: '#f4c95d' },
    cursed_altar: { icon: '🩸', label: 'Cursed Relic Altar', color: '#c77dff' },
    sanctuary: { icon: '🌿', label: 'Rest Sanctuary', color: '#69db7c' },
    miniboss: { icon: '🐉', label: 'Guardian Mini-Boss', color: '#ff922b' },
    boss: { icon: '🌳', label: 'Astral Heart Boss', color: '#ffe066' },
  };

  function hashSeed(str) {
    let h = 2166136261 >>> 0;
    const s = String(str || '');
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619) >>> 0;
    }
    return h >>> 0;
  }

  function createDefaultLabyrinthState() {
    const mastery = {};
    for (const m of ASTRAL_MASTERY_NODES) mastery[m.id] = 0;
    return {
      astralPetals: 0,
      totalPetalsEarned: 0,
      totalRuns: 0,
      totalClears: 0,
      bestTier: 0,
      runSeq: 1,
      mastery,
      activeRun: null,
    };
  }

  function ensureLabyrinthState(state) {
    if (!state || typeof state !== 'object') return createDefaultLabyrinthState();
    const def = createDefaultLabyrinthState();
    if (!state.manaLabyrinth || typeof state.manaLabyrinth !== 'object') {
      state.manaLabyrinth = def;
      return state.manaLabyrinth;
    }
    const ml = state.manaLabyrinth;
    if (typeof ml.astralPetals !== 'number' || !Number.isFinite(ml.astralPetals) || ml.astralPetals < 0) ml.astralPetals = 0;
    if (typeof ml.totalPetalsEarned !== 'number' || !Number.isFinite(ml.totalPetalsEarned)) ml.totalPetalsEarned = ml.astralPetals;
    if (typeof ml.totalRuns !== 'number' || !Number.isFinite(ml.totalRuns)) ml.totalRuns = 0;
    if (typeof ml.totalClears !== 'number' || !Number.isFinite(ml.totalClears)) ml.totalClears = 0;
    if (typeof ml.bestTier !== 'number' || !Number.isFinite(ml.bestTier)) ml.bestTier = 0;
    if (typeof ml.runSeq !== 'number' || !Number.isFinite(ml.runSeq) || ml.runSeq < 1) ml.runSeq = 1;
    if (!ml.mastery || typeof ml.mastery !== 'object') ml.mastery = Object.assign({}, def.mastery);
    for (const m of ASTRAL_MASTERY_NODES) {
      const lv = ml.mastery[m.id];
      ml.mastery[m.id] = typeof lv === 'number' && Number.isFinite(lv) ? Math.max(0, Math.min(m.maxLevel, Math.floor(lv))) : 0;
    }
    if (ml.activeRun && (!Array.isArray(ml.activeRun.nodes) || ml.activeRun.nodes.length === 0)) {
      ml.activeRun = null;
    }
    return ml;
  }

  function getMasteryBonuses(state) {
    const ml = ensureLabyrinthState(state);
    const m = ml.mastery || {};
    const heartLv = m.heart_of_tree || 0;
    return {
      atkBonus: (m.root_of_might || 0) * 1,
      hpBonus: (m.canopy_of_vigor || 0) * 12,
      stMultBonus: Number(((m.breeze_of_alacrity || 0) * 0.04).toFixed(3)),
      lootBonusPct: (m.dew_of_fortune || 0) * 8,
      petalYieldMult: Number((1 + (m.dew_of_fortune || 0) * 0.08).toFixed(2)),
      defBonus: (m.bark_of_resilience || 0) * 2,
      startingRerolls: heartLv,
      shrineHealBonusPct: Number((heartLv * 0.15).toFixed(2)),
      totalMasteryLevels: Object.values(m).reduce((acc, v) => acc + (v || 0), 0),
    };
  }

  function upgradeMastery(state, nodeId) {
    const ml = ensureLabyrinthState(state);
    const def = MASTERY_BY_ID[nodeId];
    if (!def) return { ok: false, reason: 'Unknown Astral Mastery node.' };
    const cur = ml.mastery[nodeId] || 0;
    if (cur >= def.maxLevel) return { ok: false, reason: `${def.name} is already maxed (Lv.${def.maxLevel})!` };
    const cost = def.costs[cur];
    if (ml.astralPetals < cost) {
      return { ok: false, reason: `Need ${cost} 🌸 Astral Petals (you have ${ml.astralPetals}).` };
    }
    ml.astralPetals -= cost;
    ml.mastery[nodeId] = cur + 1;
    if (Array.isArray(state.diary)) {
      state.diary.push(`🌳 ASTRAL MASTERY: Awakened ${def.icon} ${def.name} Lv.${cur + 1}/${def.maxLevel}!`);
    }
    return { ok: true, node: def, level: cur + 1, cost, petalsRemaining: ml.astralPetals, bonuses: getMasteryBonuses(state) };
  }

  /** Build a guaranteed-connected 7-Tier Branching Node Map for SVG rendering & navigation */
  function generateLabyrinthGraph(seedVal) {
    const seed = hashSeed(`labyrinth:${seedVal}`);
    const tierLayouts = [
      { tier: 1, kinds: ['combat', 'combat'] },
      { tier: 2, kinds: (seed % 2 === 0) ? ['combat', 'shrine', 'cursed_altar'] : ['shrine', 'combat', 'cursed_altar'] },
      { tier: 3, kinds: (seed % 3 === 0) ? ['elite', 'camp', 'cursed_altar'] : ['camp', 'elite', 'cursed_altar'] },
      { tier: 4, kinds: ['miniboss'] },
      { tier: 5, kinds: ((seed >> 2) % 2 === 0) ? ['shrine', 'combat', 'cursed_altar'] : ['combat', 'cursed_altar', 'shrine'] },
      { tier: 6, kinds: ['camp', 'sanctuary'] },
      { tier: 7, kinds: ['boss'] },
    ];

    const tiers = [];
    for (let ti = 0; ti < tierLayouts.length; ti++) {
      const cfg = tierLayouts[ti];
      const count = cfg.kinds.length;
      const tierNodes = [];
      for (let lane = 0; lane < count; lane++) {
        const kind = cfg.kinds[lane];
        const meta = NODE_KIND_META[kind] || NODE_KIND_META.combat;
        const el = LABYRINTH_ELEMENTS[(seed + ti * 3 + lane * 5) % LABYRINTH_ELEMENTS.length];
        const xPct = Math.round(8 + (ti / (tierLayouts.length - 1)) * 84);
        const yPct = count === 1 ? 50 : count === 2 ? (lane === 0 ? 30 : 70) : (lane === 0 ? 20 : lane === 1 ? 50 : 80);
        tierNodes.push({
          id: `t${cfg.tier}_l${lane}`,
          tier: cfg.tier,
          lane,
          xPct,
          yPct,
          kind,
          element: el,
          icon: meta.icon,
          label: meta.label,
          color: meta.color,
          nextIds: [],
          cleared: false,
        });
      }
      tiers.push(tierNodes);
    }

    // Wire guaranteed forward edges between consecutive tiers
    for (let ti = 0; ti < tiers.length - 1; ti++) {
      const curr = tiers[ti];
      const next = tiers[ti + 1];
      if (next.length === 1) {
        for (const n of curr) n.nextIds.push(next[0].id);
      } else if (curr.length === 1) {
        for (const m of next) curr[0].nextIds.push(m.id);
      } else if (curr.length === 2 && next.length === 3) {
        curr[0].nextIds.push(next[0].id, next[1].id);
        curr[1].nextIds.push(next[1].id, next[2].id);
      } else if (curr.length === 3 && next.length === 2) {
        curr[0].nextIds.push(next[0].id);
        curr[1].nextIds.push(next[0].id, next[1].id);
        curr[2].nextIds.push(next[1].id);
      } else {
        for (let i = 0; i < curr.length; i++) {
          const targetIdx = Math.min(next.length - 1, i);
          curr[i].nextIds.push(next[targetIdx].id);
          if (targetIdx + 1 < next.length && ((seed + ti + i) % 2 === 0)) {
            curr[i].nextIds.push(next[targetIdx + 1].id);
          } else if (targetIdx - 1 >= 0 && !curr[i].nextIds.includes(next[targetIdx - 1].id)) {
            curr[i].nextIds.push(next[targetIdx - 1].id);
          }
        }
        // Guarantee every next node has at least one incoming edge
        for (let j = 0; j < next.length; j++) {
          const nid = next[j].id;
          if (!curr.some((c) => c.nextIds.includes(nid))) {
            curr[Math.min(curr.length - 1, j)].nextIds.push(nid);
          }
        }
      }
    }

    return tiers.flat();
  }

  function compileRunCombatModifiers(activeRun) {
    const out = {
      heroAtkMult: 1.0,
      heroHpMult: 1.0,
      heroHpFlat: 0,
      heroSpeedMult: 1.0,
      stChargeMult: 1.0,
      critBonus: 0,
      defBonus: 0,
      hpRegen: 0,
      staggerMult: 1.0,
      healPctBonus: 0,
      petalMult: 1.0,
      goldMult: 1.0,
      enemyHpMult: 1.0,
      enemyAtkMult: 1.0,
      enemySpeedMult: 1.0,
      noPostRoomHeal: false,
      boonCount: 0,
      curseCount: 0,
    };
    if (!activeRun) return out;
    for (const bId of activeRun.boons || []) {
      const b = BOON_BY_ID[bId];
      if (!b || !b.mods) continue;
      out.boonCount += 1;
      const m = b.mods;
      if (m.heroAtkMult) out.heroAtkMult *= m.heroAtkMult;
      if (m.heroHpFlat) out.heroHpFlat += m.heroHpFlat;
      if (m.heroSpeedMult) out.heroSpeedMult *= m.heroSpeedMult;
      if (m.stChargeMult) out.stChargeMult *= m.stChargeMult;
      if (m.critBonus) out.critBonus += m.critBonus;
      if (m.defBonus) out.defBonus += m.defBonus;
      if (m.hpRegen) out.hpRegen += m.hpRegen;
      if (m.staggerMult) out.staggerMult *= m.staggerMult;
      if (m.healPctBonus) out.healPctBonus += m.healPctBonus;
      if (m.petalMult) out.petalMult *= m.petalMult;
      if (m.goldMult) out.goldMult *= m.goldMult;
    }
    for (const cId of activeRun.curses || []) {
      const c = CURSE_BY_ID[cId];
      if (!c || !c.mods) continue;
      out.curseCount += 1;
      const m = c.mods;
      if (m.heroAtkMult) out.heroAtkMult *= m.heroAtkMult;
      if (m.heroHpMult) out.heroHpMult *= m.heroHpMult;
      if (m.heroSpeedMult) out.heroSpeedMult *= m.heroSpeedMult;
      if (m.stChargeMult) out.stChargeMult *= m.stChargeMult;
      if (m.critBonus) out.critBonus += m.critBonus;
      if (m.staggerMult) out.staggerMult *= m.staggerMult;
      if (m.petalMult) out.petalMult *= m.petalMult;
      if (m.enemyHpMult) out.enemyHpMult *= m.enemyHpMult;
      if (m.enemyAtkMult) out.enemyAtkMult *= m.enemyAtkMult;
      if (m.enemySpeedMult) out.enemySpeedMult *= m.enemySpeedMult;
      if (m.noPostRoomHeal) out.noPostRoomHeal = true;
    }
    return out;
  }

  function _computeRunMaxHp(state, activeRun) {
    const baseMax = (state && state.hero && state.hero.maxHp) || 110;
    const mods = compileRunCombatModifiers(activeRun);
    return Math.max(40, Math.round((baseMax + mods.heroHpFlat) * mods.heroHpMult));
  }

  function pickBoonChoices(activeRun, salt = 0) {
    const seed = hashSeed(`draft:${activeRun.runSeed}:${activeRun.nodesCleared}:${salt}`);
    const pool = ASTRAL_BOONS.slice();
    const picks = [];
    let s = seed;
    while (picks.length < 3 && pool.length > 0) {
      const idx = s % pool.length;
      picks.push(pool.splice(idx, 1)[0].id);
      s = hashSeed(`dnext:${s}:${picks.length}`);
    }
    return picks;
  }

  function startRun(state, opts) {
    const ml = ensureLabyrinthState(state);
    const o = opts || {};
    const runSeed = o.seed !== undefined ? o.seed : (ml.runSeq * 97 + (state.daysPassed || 0) * 13 + 7);
    ml.runSeq += 1;
    ml.totalRuns += 1;
    const mastery = getMasteryBonuses(state);
    const maxHp = (state && state.hero && state.hero.maxHp) || 110;
    const nodes = generateLabyrinthGraph(runSeed);
    ml.activeRun = {
      runSeed,
      nodes,
      currentNodeId: null,
      currentTier: 0,
      runHp: maxHp,
      runMaxHp: maxHp,
      boons: [],
      curses: [],
      rerollsLeft: mastery.startingRerolls || 0,
      earnedPetals: 0,
      earnedGold: 0,
      nodesCleared: 0,
      pendingEvent: null,
      pendingDraft: null,
      pendingCombatNodeId: null,
      status: 'exploring',
    };
    return { ok: true, run: ml.activeRun };
  }

  function getReachableNodeIds(activeRun) {
    if (!activeRun || !Array.isArray(activeRun.nodes)) return [];
    if (activeRun.pendingEvent || activeRun.pendingDraft || activeRun.pendingCombatNodeId) return [];
    if (!activeRun.currentNodeId) {
      return activeRun.nodes.filter((n) => n.tier === 1).map((n) => n.id);
    }
    const cur = activeRun.nodes.find((n) => n.id === activeRun.currentNodeId);
    return cur ? cur.nextIds.slice() : [];
  }

  function buildLabyrinthEncounter(state, node, Schemas) {
    const ml = ensureLabyrinthState(state);
    const run = ml.activeRun;
    if (!run || !node) return null;
    const enemies = (Schemas && Schemas.ENEMIES) || {};
    const valid = (id, fb) => (enemies[id] ? id : fb);
    const seed = hashSeed(`enc:${run.runSeed}:${node.id}`);
    const bgByTier = [
      'assets/backgrounds/whispering_woods.jpg',
      'assets/backgrounds/lumina_sanctuary.jpg',
      'assets/backgrounds/duma_dunes.jpg',
      'assets/backgrounds/thornspire_boss.jpg',
      'assets/backgrounds/jumi_starlight_core.jpg',
      'assets/backgrounds/mana_sanctuary_finale.jpg',
    ];
    const bgImage = bgByTier[(node.tier - 1) % bgByTier.length];

    let waves = [];
    if (node.kind === 'boss') {
      const bossId = valid(LABYRINTH_FINAL_BOSSES[seed % LABYRINTH_FINAL_BOSSES.length], 'arch_dragon_aurelion');
      waves = [[{ type: bossId, x: 720, z: 360 }]];
    } else if (node.kind === 'miniboss') {
      const miniId = valid(LABYRINTH_MINIBOSSES[seed % LABYRINTH_MINIBOSSES.length], 'lord_brambelot');
      waves = [[{ type: miniId, x: 710, z: 360 }]];
    } else if (node.kind === 'elite') {
      const e1 = valid(LABYRINTH_REGULARS[seed % LABYRINTH_REGULARS.length], 'aegis_knight');
      const e2 = valid(LABYRINTH_REGULARS[(seed + 3) % LABYRINTH_REGULARS.length], 'astral_mage');
      const e3 = valid(LABYRINTH_REGULARS[(seed + 5) % LABYRINTH_REGULARS.length], 'golem_sentinel');
      waves = [
        [{ type: e1, x: 630, z: 325 }, { type: e2, x: 745, z: 380 }],
        [{ type: e3, x: 710, z: 355 }, { type: e1, x: 605, z: 330 }],
      ];
    } else {
      const e1 = valid(LABYRINTH_REGULARS[seed % LABYRINTH_REGULARS.length], 'bramble_slime');
      const e2 = valid(LABYRINTH_REGULARS[(seed + 2) % LABYRINTH_REGULARS.length], 'cinder_imp');
      const e3 = valid(LABYRINTH_REGULARS[(seed + 4) % LABYRINTH_REGULARS.length], 'marsh_wisp');
      waves = [[{ type: e1, x: 620, z: 325 }, { type: e2, x: 720, z: 375 }, { type: e3, x: 795, z: 340 }]];
    }

    return {
      id: `labyrinth_${node.id}`,
      title: `🌳 Tier ${node.tier} — ${node.icon} ${node.label}`,
      artifactId: 'mana_seed',
      bgImage,
      isLabyrinth: true,
      labyrinthNodeId: node.id,
      labyrinthTier: node.tier,
      labyrinthKind: node.kind,
      labyrinthModifiers: compileRunCombatModifiers(run),
      labyrinthRunHp: run.runHp,
      labyrinthRunMaxHp: _computeRunMaxHp(state, run),
      waves,
    };
  }

  function enterNode(state, nodeId, Schemas) {
    const ml = ensureLabyrinthState(state);
    const run = ml.activeRun;
    if (!run) return { ok: false, reason: 'Start a Mana Tree Labyrinth expedition first.' };
    const reachable = getReachableNodeIds(run);
    if (!reachable.includes(nodeId)) {
      return { ok: false, reason: 'That Labyrinth node is not reachable from your current path.' };
    }
    const node = run.nodes.find((n) => n.id === nodeId);
    if (!node) return { ok: false, reason: 'Labyrinth node not found.' };

    if (node.kind === 'combat' || node.kind === 'elite' || node.kind === 'miniboss' || node.kind === 'boss') {
      run.pendingCombatNodeId = node.id;
      const encounter = buildLabyrinthEncounter(state, node, Schemas);
      return { ok: true, requiresCombat: true, node, encounter };
    }

    // Non-combat room: advance position immediately & open room event!
    run.currentNodeId = node.id;
    run.currentTier = node.tier;
    node.cleared = true;
    run.nodesCleared += 1;
    ml.bestTier = Math.max(ml.bestTier, node.tier);

    if (node.kind === 'shrine') {
      run.pendingEvent = { kind: 'shrine', nodeId: node.id, element: node.element };
      return { ok: true, requiresCombat: false, node, pendingEvent: run.pendingEvent };
    }
    if (node.kind === 'camp') {
      run.pendingEvent = { kind: 'camp', nodeId: node.id, boughtTonic: false, boughtBoon: false, purified: false };
      return { ok: true, requiresCombat: false, node, pendingEvent: run.pendingEvent };
    }
    if (node.kind === 'cursed_altar') {
      const avail = CURSED_RELICS.filter((c) => !run.curses.includes(c.id));
      const pick = avail.length > 0
        ? avail[hashSeed(`curse:${run.runSeed}:${node.id}`) % avail.length]
        : CURSED_RELICS[0];
      run.pendingEvent = { kind: 'cursed_altar', nodeId: node.id, curseId: pick.id };
      return { ok: true, requiresCombat: false, node, pendingEvent: run.pendingEvent };
    }
    if (node.kind === 'sanctuary') {
      const mastery = getMasteryBonuses(state);
      const mods = compileRunCombatModifiers(run);
      const healPct = Math.min(1.0, 0.65 + mastery.shrineHealBonusPct + mods.healPctBonus);
      run.runMaxHp = _computeRunMaxHp(state, run);
      const healAmt = Math.round(run.runMaxHp * healPct);
      run.runHp = Math.min(run.runMaxHp, run.runHp + healAmt);
      run.earnedPetals += 2;
      return { ok: true, requiresCombat: false, node, sanctuaryHeal: healAmt, sanctuaryPetals: 2 };
    }
    return { ok: true, requiresCombat: false, node };
  }

  function resolveNodeEvent(state, action, payload) {
    const ml = ensureLabyrinthState(state);
    const run = ml.activeRun;
    if (!run) return { ok: false, reason: 'No active Labyrinth run.' };
    const mastery = getMasteryBonuses(state);
    const mods = compileRunCombatModifiers(run);

    // 1. Handle Pending Boon Draft (from Shrine, Camp, or Combat clear)
    if (run.pendingDraft) {
      if (action === 'reroll_draft') {
        if ((run.rerollsLeft || 0) < 1) return { ok: false, reason: 'No Boon Rerolls left (upgrade Heart of the Tree Mastery!).' };
        run.rerollsLeft -= 1;
        run.pendingDraft = pickBoonChoices(run, (run.rerollsLeft + 1) * 31);
        return { ok: true, rerolled: true, pendingDraft: run.pendingDraft, rerollsLeft: run.rerollsLeft };
      }
      if (action === 'pick_boon') {
        const boonId = payload;
        if (!run.pendingDraft.includes(boonId) || !BOON_BY_ID[boonId]) {
          return { ok: false, reason: 'Choose one of the 3 offered Astral Boons.' };
        }
        run.boons.push(boonId);
        run.pendingDraft = null;
        const prevMax = run.runMaxHp;
        run.runMaxHp = _computeRunMaxHp(state, run);
        if (run.runMaxHp > prevMax) run.runHp = Math.min(run.runMaxHp, run.runHp + (run.runMaxHp - prevMax));
        return { ok: true, pickedBoon: BOON_BY_ID[boonId], run };
      }
      return { ok: false, reason: 'Resolve your Astral Boon draft first.' };
    }

    const ev = run.pendingEvent;
    if (!ev) return { ok: false, reason: 'No active room event to resolve.' };

    if (ev.kind === 'shrine') {
      if (action === 'shrine_heal') {
        const healPct = Math.min(1.0, 0.45 + mastery.shrineHealBonusPct + mods.healPctBonus);
        run.runMaxHp = _computeRunMaxHp(state, run);
        const healAmt = Math.round(run.runMaxHp * healPct);
        run.runHp = Math.min(run.runMaxHp, run.runHp + healAmt);
        run.pendingEvent = null;
        return { ok: true, healed: healAmt, run };
      }
      if (action === 'shrine_boon') {
        run.pendingEvent = null;
        run.pendingDraft = pickBoonChoices(run, 11);
        return { ok: true, pendingDraft: run.pendingDraft, run };
      }
    }

    if (ev.kind === 'cursed_altar') {
      if (action === 'accept_curse') {
        const cDef = CURSE_BY_ID[ev.curseId];
        if (cDef && !run.curses.includes(cDef.id)) {
          run.curses.push(cDef.id);
          run.earnedPetals += 2;
          run.runMaxHp = _computeRunMaxHp(state, run);
          run.runHp = Math.min(run.runMaxHp, run.runHp);
        }
        run.pendingEvent = null;
        return { ok: true, acceptedCurse: cDef, bonusPetals: 2, run };
      }
      if (action === 'decline_curse') {
        run.pendingEvent = null;
        return { ok: true, declined: true, run };
      }
    }

    if (ev.kind === 'camp') {
      if (action === 'camp_tonic') {
        if (ev.boughtTonic) return { ok: false, reason: 'Already drank today\'s Camp Tonic.' };
        if ((state.gold || 0) < 35) return { ok: false, reason: 'Need 35g for a Healing Tonic.' };
        state.gold -= 35;
        ev.boughtTonic = true;
        run.runMaxHp = _computeRunMaxHp(state, run);
        const healAmt = Math.round(run.runMaxHp * 0.55);
        run.runHp = Math.min(run.runMaxHp, run.runHp + healAmt);
        return { ok: true, healed: healAmt, run };
      }
      if (action === 'camp_boon') {
        if (ev.boughtBoon) return { ok: false, reason: 'Already purchased this Camp\'s Boon Scroll.' };
        if ((state.gold || 0) < 55) return { ok: false, reason: 'Need 55g for an Astral Boon Scroll.' };
        state.gold -= 55;
        ev.boughtBoon = true;
        run.pendingEvent = null;
        run.pendingDraft = pickBoonChoices(run, 23);
        return { ok: true, pendingDraft: run.pendingDraft, run };
      }
      if (action === 'camp_purify') {
        if (run.curses.length === 0) return { ok: false, reason: 'No Cursed Relics to purify.' };
        if ((state.gold || 0) < 45) return { ok: false, reason: 'Need 45g to purify a Cursed Relic.' };
        state.gold -= 45;
        const removedId = run.curses.pop();
        ev.purified = true;
        run.runMaxHp = _computeRunMaxHp(state, run);
        return { ok: true, purifiedCurse: CURSE_BY_ID[removedId], run };
      }
      if (action === 'camp_leave') {
        run.pendingEvent = null;
        return { ok: true, leftCamp: true, run };
      }
    }

    return { ok: false, reason: 'Unknown Labyrinth action.' };
  }

  function completeCombatNode(state, nodeId, remainingHp, battleLoot) {
    const ml = ensureLabyrinthState(state);
    const run = ml.activeRun;
    if (!run) return { ok: false, reason: 'No active Labyrinth run.' };
    const node = run.nodes.find((n) => n.id === (nodeId || run.pendingCombatNodeId));
    if (!node) return { ok: false, reason: 'Combat node not found.' };

    run.pendingCombatNodeId = null;
    run.currentNodeId = node.id;
    run.currentTier = node.tier;
    node.cleared = true;
    run.nodesCleared += 1;
    ml.bestTier = Math.max(ml.bestTier, node.tier);

    const mastery = getMasteryBonuses(state);
    const mods = compileRunCombatModifiers(run);
    run.runMaxHp = _computeRunMaxHp(state, run);
    const clampedHp = Math.max(1, Math.min(run.runMaxHp, Math.round(remainingHp || run.runHp)));
    const recoveryPct = node.kind === 'miniboss'
      ? 0.35
      : mods.noPostRoomHeal
        ? 0
        : (0.15 + mods.healPctBonus);
    const postHeal = Math.round(run.runMaxHp * recoveryPct);
    run.runHp = Math.min(run.runMaxHp, clampedHp + postHeal);

    const basePetals = node.kind === 'boss' ? 8 : node.kind === 'miniboss' ? 4 : node.kind === 'elite' ? 3 : 2;
    const gainedPetals = Math.max(1, Math.round(basePetals * mods.petalMult * mastery.petalYieldMult));
    const baseGold = ((battleLoot && battleLoot.gold) || 0) + (node.kind === 'boss' ? 160 : node.kind === 'miniboss' ? 75 : node.kind === 'elite' ? 50 : 30);
    const gainedGold = Math.round(baseGold * mods.goldMult * (state.noFutureMode ? 2 : 1));
    run.earnedPetals += gainedPetals;
    run.earnedGold += gainedGold;

    if (node.kind === 'boss') {
      const totalPetals = run.earnedPetals;
      const totalGold = run.earnedGold;
      ml.astralPetals += totalPetals;
      ml.totalPetalsEarned += totalPetals;
      ml.totalClears += 1;
      state.gold = (state.gold || 0) + totalGold;
      state.spiritCoins = (state.spiritCoins || 0) + 2;
      ml.activeRun = null;
      if (Array.isArray(state.diary)) {
        state.diary.push(`🌳✨ CONQUERED THE MANA TREE LABYRINTH (Clear #${ml.totalClears})! Banked +${totalPetals} 🌸 Astral Petals, +${totalGold}g & +2 ✨ Spirit Coins!`);
      }
      return {
        ok: true,
        victory: true,
        node,
        gainedPetals,
        totalPetals,
        totalGold,
        spiritCoinsGained: 2,
        totalClears: ml.totalClears,
      };
    }

    run.pendingDraft = pickBoonChoices(run, node.tier * 17);
    return {
      ok: true,
      victory: false,
      node,
      gainedPetals,
      gainedGold,
      postHeal,
      runHp: run.runHp,
      runMaxHp: run.runMaxHp,
      pendingDraft: run.pendingDraft,
    };
  }

  function retreatRun(state) {
    const ml = ensureLabyrinthState(state);
    const run = ml.activeRun;
    if (!run) return { ok: false, reason: 'No active Labyrinth expedition.' };
    const bankedPetals = run.earnedPetals || 0;
    const bankedGold = run.earnedGold || 0;
    ml.astralPetals += bankedPetals;
    ml.totalPetalsEarned += bankedPetals;
    state.gold = (state.gold || 0) + bankedGold;
    ml.activeRun = null;
    if (Array.isArray(state.diary) && (bankedPetals > 0 || bankedGold > 0)) {
      state.diary.push(`🌳 Retreated safely from Mana Tree Labyrinth (Tier ${run.currentTier}): banked +${bankedPetals} 🌸 Astral Petals & +${bankedGold}g!`);
    }
    return { ok: true, bankedPetals, bankedGold, reachedTier: run.currentTier };
  }

  function failRun(state) {
    const ml = ensureLabyrinthState(state);
    const run = ml.activeRun;
    if (!run) return { ok: false, reason: 'No active Labyrinth expedition.' };
    const bankedPetals = run.earnedPetals > 0 ? Math.max(1, Math.ceil(run.earnedPetals * 0.5)) : 0;
    ml.astralPetals += bankedPetals;
    ml.totalPetalsEarned += bankedPetals;
    ml.activeRun = null;
    if (Array.isArray(state.diary)) {
      state.diary.push(`🥀 Fell inside the Mana Tree Labyrinth (Tier ${run.currentTier}) — salvaged +${bankedPetals} 🌸 Astral Petals (50%).`);
    }
    return { ok: true, bankedPetals, reachedTier: run.currentTier };
  }

  function resetActiveRunForNewGamePlus(state) {
    const ml = ensureLabyrinthState(state);
    ml.activeRun = null;
    return ml;
  }

  function summarizeLabyrinth(state) {
    const ml = ensureLabyrinthState(state);
    const masteryBonuses = getMasteryBonuses(state);
    return {
      astralPetals: ml.astralPetals,
      totalPetalsEarned: ml.totalPetalsEarned,
      totalRuns: ml.totalRuns,
      totalClears: ml.totalClears,
      bestTier: ml.bestTier,
      activeRun: ml.activeRun,
      reachableNodeIds: ml.activeRun ? getReachableNodeIds(ml.activeRun) : [],
      runModifiers: ml.activeRun ? compileRunCombatModifiers(ml.activeRun) : null,
      masteryNodes: ASTRAL_MASTERY_NODES.map((m) => {
        const lv = ml.mastery[m.id] || 0;
        return Object.assign({}, m, {
          level: lv,
          nextCost: lv < m.maxLevel ? m.costs[lv] : null,
          maxed: lv >= m.maxLevel,
        });
      }),
      masteryBonuses,
    };
  }

  const api = {
    ASTRAL_BOONS,
    CURSED_RELICS,
    ASTRAL_MASTERY_NODES,
    BOON_BY_ID,
    CURSE_BY_ID,
    MASTERY_BY_ID,
    NODE_KIND_META,
    createDefaultLabyrinthState,
    ensureLabyrinthState,
    getMasteryBonuses,
    upgradeMastery,
    generateLabyrinthGraph,
    compileRunCombatModifiers,
    startRun,
    getReachableNodeIds,
    buildLabyrinthEncounter,
    enterNode,
    resolveNodeEvent,
    completeCombatNode,
    retreatRun,
    failRun,
    resetActiveRunForNewGamePlus,
    summarizeLabyrinth,
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.LOM = root.LOM || {};
    root.LOM.ManaLabyrinth = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
