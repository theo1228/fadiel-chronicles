(function (root) {
  'use strict';

  /**
   * Living 6x6 World Events for Fa'Diel Chronicles.
   * Zero-build UMD/IIFE module — Save Schema v7 compatible (additive backfill).
   *
   * Drives three dynamic Overworld ecosystems on placed Lands tied to the
   * 7-Day Fa'Diel Mana Calendar (`daysPassed` / `manaDayIdx`):
   *   1. Shifting Mana Rifts (6 Elemental Anomalies with mutators & boss climax)
   *   2. Wandering Caravan (adjacent-tile migration, discounted rare stock & Ambush Defense)
   *   3. Elemental Ley-Line Surges (+2 Spirit Mana on tile & neighbors, +40% Loot & combat boon)
   * Plus a persisted World Events Chronicle with permanent Mastery Milestones (3 / 6 / 12).
   */

  const ELEMENT_TO_SPIRIT = {
    fire: 'sala',
    water: 'undine',
    earth: 'gnome',
    wind: 'jinn',
    light: 'wisp',
    dark: 'shade',
  };

  const RIFT_ANOMALIES = [
    {
      id: 'pyroclasm_rift',
      name: 'Pyroclasm Rift',
      element: 'fire',
      spiritId: 'sala',
      icon: '🔥',
      color: '#ff6b4a',
      auraTint: 'rgba(232, 82, 42, 0.16)',
      desc: 'Hero +20% ATK & +15% Crit · Foes +15% ATK & +10% Speed · +25% Gold',
      heroAtkMult: 1.2,
      heroSpeedMult: 1.0,
      stChargeMult: 1.05,
      critBonus: 0.15,
      elemDmgMult: 1.15,
      staggerMult: 1.0,
      enemyHpMult: 1.1,
      enemyAtkMult: 1.15,
      enemySpeedMult: 1.1,
      goldMult: 1.25,
      wave1: ['cinder_imp', 'magma_beetle', 'sand_scorpion'],
      bossId: 'flame_abbot_ignis',
      escortId: 'cinder_imp',
      rewardMaterial: 'cinder_shard',
      rewardGoldBase: 95,
    },
    {
      id: 'tidal_maelstrom',
      name: 'Tidal Maelstrom',
      element: 'water',
      spiritId: 'undine',
      icon: '💧',
      color: '#4dabf7',
      auraTint: 'rgba(56, 152, 236, 0.16)',
      desc: 'Hero +30% ST Charge & +10% Speed · Foes +20% HP · +25% Gold',
      heroAtkMult: 1.05,
      heroSpeedMult: 1.1,
      stChargeMult: 1.3,
      critBonus: 0.05,
      elemDmgMult: 1.15,
      staggerMult: 1.0,
      enemyHpMult: 1.2,
      enemyAtkMult: 1.05,
      enemySpeedMult: 1.0,
      goldMult: 1.25,
      wave1: ['marsh_wisp', 'tide_crab', 'siren_spirit'],
      bossId: 'abyssal_kraken_thalassa',
      escortId: 'marsh_wisp',
      rewardMaterial: 'moon_dew',
      rewardGoldBase: 95,
    },
    {
      id: 'tectonic_fracture',
      name: 'Tectonic Fracture',
      element: 'earth',
      spiritId: 'gnome',
      icon: '◆',
      color: '#82c91e',
      auraTint: 'rgba(130, 186, 56, 0.15)',
      desc: 'Hero +15% ATK & +25% Guard-Break · Foes +25% HP & +10% ATK · +30% Gold',
      heroAtkMult: 1.15,
      heroSpeedMult: 1.0,
      stChargeMult: 1.05,
      critBonus: 0.05,
      elemDmgMult: 1.1,
      staggerMult: 1.25,
      enemyHpMult: 1.25,
      enemyAtkMult: 1.1,
      enemySpeedMult: 0.96,
      goldMult: 1.3,
      wave1: ['bramble_slime', 'golem_sentinel', 'bramble_stag'],
      bossId: 'crystal_wyrm_veloria',
      escortId: 'aegis_knight',
      rewardMaterial: 'moss_fiber',
      rewardGoldBase: 100,
    },
    {
      id: 'gale_vortex',
      name: 'Gale Vortex',
      element: 'wind',
      spiritId: 'jinn',
      icon: '🍃',
      color: '#63e6be',
      auraTint: 'rgba(84, 214, 184, 0.15)',
      desc: 'Hero +20% Speed & +20% ST Charge · Foes +18% Speed · +25% Gold',
      heroAtkMult: 1.05,
      heroSpeedMult: 1.2,
      stChargeMult: 1.2,
      critBonus: 0.1,
      elemDmgMult: 1.1,
      staggerMult: 1.0,
      enemyHpMult: 1.08,
      enemyAtkMult: 1.08,
      enemySpeedMult: 1.18,
      goldMult: 1.25,
      wave1: ['zephyr_sprite', 'wind_harpy', 'frost_wisp'],
      bossId: 'clockwork_god_aion',
      escortId: 'zephyr_sprite',
      rewardMaterial: 'clockwork_gear',
      rewardGoldBase: 100,
    },
    {
      id: 'radiant_prism',
      name: 'Radiant Prism',
      element: 'light',
      spiritId: 'wisp',
      icon: '☀',
      color: '#ffd43b',
      auraTint: 'rgba(255, 212, 59, 0.15)',
      desc: 'Hero +15% Crit & +25% Elem DMG · Foes +15% HP & +15% ATK · +30% Gold',
      heroAtkMult: 1.1,
      heroSpeedMult: 1.05,
      stChargeMult: 1.15,
      critBonus: 0.15,
      elemDmgMult: 1.25,
      staggerMult: 1.1,
      enemyHpMult: 1.15,
      enemyAtkMult: 1.15,
      enemySpeedMult: 1.05,
      goldMult: 1.3,
      wave1: ['prism_golem', 'astral_mage', 'aegis_knight'],
      bossId: 'jumi_guardian',
      escortId: 'prism_golem',
      rewardMaterial: 'star_quartz',
      rewardGoldBase: 110,
    },
    {
      id: 'eclipse_tear',
      name: 'Eclipse Tear',
      element: 'dark',
      spiritId: 'shade',
      icon: '☾',
      color: '#b197fc',
      auraTint: 'rgba(134, 88, 224, 0.18)',
      desc: 'Hero +25% ATK & +20% ST · Foes +20% HP & +20% ATK · +40% Gold',
      heroAtkMult: 1.25,
      heroSpeedMult: 1.05,
      stChargeMult: 1.2,
      critBonus: 0.1,
      elemDmgMult: 1.2,
      staggerMult: 1.1,
      enemyHpMult: 1.2,
      enemyAtkMult: 1.2,
      enemySpeedMult: 1.1,
      goldMult: 1.4,
      wave1: ['phantom_corsair', 'astral_mage', 'cinder_imp'],
      bossId: 'mirror_phantom_noir',
      escortId: 'phantom_corsair',
      rewardMaterial: 'astral_gem',
      rewardGoldBase: 120,
    },
  ];

  const RIFT_BY_ID = Object.fromEntries(RIFT_ANOMALIES.map((r) => [r.id, r]));

  const CARAVAN_CATALOG = [
    {
      id: 'mat_dragon_scale',
      name: 'Dragon Scale Crate',
      icon: '🐉',
      kind: 'material',
      targetId: 'dragon_scale',
      qty: 2,
      basePrice: 65,
      desc: '2× Dragon Scale for high-tier Blade Tempering & 8-Spirit Forging.',
    },
    {
      id: 'mat_star_quartz',
      name: 'Star Quartz Prism',
      icon: '💎',
      kind: 'material',
      targetId: 'star_quartz',
      qty: 2,
      basePrice: 80,
      desc: '2× Star Quartz salvaged from drifting celestial ley-lines.',
    },
    {
      id: 'mat_astral_gem',
      name: 'Astral Gem Cluster',
      icon: '🌌',
      kind: 'material',
      targetId: 'astral_gem',
      qty: 1,
      basePrice: 95,
      desc: '1× rare Astral Gem for sovereign weapon forging.',
    },
    {
      id: 'mat_clockwork_gear',
      name: 'Precision Gearworks',
      icon: '⚙',
      kind: 'material',
      targetId: 'clockwork_gear',
      qty: 2,
      basePrice: 55,
      desc: '2× Clockwork Gear for Golem & Forge crafting.',
    },
    {
      id: 'seed_round_pack',
      name: 'Round & Spiny Seed Pouch',
      icon: '🌱',
      kind: 'seed_bundle',
      seeds: { round_seed: 2, spiny_seed: 2 },
      basePrice: 45,
      desc: '2× Round Seed + 2× Spiny Seed for Trent\'s Orchard crossbreeding.',
    },
    {
      id: 'seed_crooked_pack',
      name: 'Crooked & Oblong Seed Pouch',
      icon: '🌿',
      kind: 'seed_bundle',
      seeds: { crooked_seed: 2, oblong_seed: 2 },
      basePrice: 48,
      desc: '2× Crooked Seed + 2× Oblong Seed for rare hybrid harvests.',
    },
    {
      id: 'spirit_coin_pouch',
      name: 'Charmed Spirit Coin',
      icon: '✨',
      kind: 'spirit_coin',
      qty: 2,
      basePrice: 75,
      desc: '2× Spirit Coins for Spirit Altar blessings & Instrument tuning.',
    },
    {
      id: 'essence_prismatic',
      name: 'Prismatic Essence Vial',
      icon: '⚗',
      kind: 'essence_bundle',
      qty: 2,
      basePrice: 60,
      desc: '+2 Essences across Fire, Water, Earth, Wind, Light & Dark.',
    },
    {
      id: 'orchard_feast_crate',
      name: 'Golden Orchard Crate',
      icon: '🍑',
      kind: 'produce',
      qty: 4,
      basePrice: 40,
      desc: '+4 Orchard Produce for combat heals & Guest Parlor gifting.',
    },
  ];

  const CARAVAN_BONUS_ITEM = {
    id: 'caravan_gratitude_cache',
    name: 'Caravan Guard\'s Starlight Cache',
    icon: '🎁',
    kind: 'gratitude_cache',
    basePrice: 50,
    desc: 'Unlocked by defending the Caravan! Grants +2 Spirit Coins, +1 Astral Gem & +2 Produce.',
    isBonusRestock: true,
  };

  const LEYLINE_SURGE_CONFIG = {
    spiritManaBoost: 2,
    elementManaBoost: 1,
    lootBonusPct: 40,
    elemDmgMult: 1.2,
    stChargeMult: 1.25,
    spiritCoinChance: 0.45,
    guaranteedEssences: 2,
  };

  const CHRONICLE_MILESTONES = [
    {
      id: 'leyline_wayfarer',
      threshold: 3,
      title: 'Ley-Line Wayfarer',
      icon: '🧭',
      bonusAtk: 1,
      bonusHp: 10,
      bonusLootPct: 5,
      caravanDiscountPct: 5,
      desc: 'Permanent +1 ATK, +10 Max HP, +5% Map Loot & 5% Caravan VIP Discount.',
    },
    {
      id: 'rift_stabilizer',
      threshold: 6,
      title: 'Rift Stabilizer',
      icon: '🌀',
      bonusAtk: 2,
      bonusHp: 20,
      bonusLootPct: 10,
      caravanDiscountPct: 10,
      desc: 'Permanent +2 ATK, +20 Max HP, +10% Map Loot & 10% Caravan VIP Discount.',
    },
    {
      id: 'leyline_sovereign',
      threshold: 12,
      title: "Sovereign of Fa'Diel's Ley-Lines",
      icon: '👑',
      bonusAtk: 3,
      bonusHp: 30,
      bonusLootPct: 15,
      caravanDiscountPct: 15,
      desc: 'Permanent +3 ATK, +30 Max HP, +15% Map Loot & 15% Caravan VIP Discount.',
    },
  ];

  function hashString(str) {
    let h = 2166136261 >>> 0;
    const s = String(str || '');
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619) >>> 0;
    }
    return h >>> 0;
  }

  function createDefaultWorldEventsState() {
    return {
      lastSyncDay: -1,
      active: {
        rift: null,
        caravan: null,
        surge: null,
      },
      resolvedToday: {
        rift: false,
        caravanDefense: false,
        surge: false,
      },
      caravanPurchasesToday: [],
      relocatingEvents: {},
      chronicle: {
        totalResolved: 0,
        riftsStabilized: 0,
        caravansDefended: 0,
        surgesChanneled: 0,
        uniqueRiftsCleared: [],
        milestonesClaimed: [],
      },
    };
  }

  function ensureWorldEventsState(state) {
    if (!state || typeof state !== 'object') return createDefaultWorldEventsState();
    const def = createDefaultWorldEventsState();
    if (!state.worldEvents || typeof state.worldEvents !== 'object') {
      state.worldEvents = def;
      return state.worldEvents;
    }
    const we = state.worldEvents;
    if (typeof we.lastSyncDay !== 'number' || !Number.isFinite(we.lastSyncDay)) we.lastSyncDay = -1;
    if (!we.active || typeof we.active !== 'object') we.active = { rift: null, caravan: null, surge: null };
    if (we.active.rift === undefined) we.active.rift = null;
    if (we.active.caravan === undefined) we.active.caravan = null;
    if (we.active.surge === undefined) we.active.surge = null;
    if (!we.resolvedToday || typeof we.resolvedToday !== 'object') {
      we.resolvedToday = { rift: false, caravanDefense: false, surge: false };
    } else {
      we.resolvedToday.rift = Boolean(we.resolvedToday.rift);
      we.resolvedToday.caravanDefense = Boolean(we.resolvedToday.caravanDefense);
      we.resolvedToday.surge = Boolean(we.resolvedToday.surge);
    }
    if (!Array.isArray(we.caravanPurchasesToday)) we.caravanPurchasesToday = [];
    if (!we.relocatingEvents || typeof we.relocatingEvents !== 'object') we.relocatingEvents = {};
    if (!we.chronicle || typeof we.chronicle !== 'object') {
      we.chronicle = def.chronicle;
    } else {
      const ch = we.chronicle;
      if (typeof ch.totalResolved !== 'number' || !Number.isFinite(ch.totalResolved)) ch.totalResolved = 0;
      if (typeof ch.riftsStabilized !== 'number' || !Number.isFinite(ch.riftsStabilized)) ch.riftsStabilized = 0;
      if (typeof ch.caravansDefended !== 'number' || !Number.isFinite(ch.caravansDefended)) ch.caravansDefended = 0;
      if (typeof ch.surgesChanneled !== 'number' || !Number.isFinite(ch.surgesChanneled)) ch.surgesChanneled = 0;
      if (!Array.isArray(ch.uniqueRiftsCleared)) ch.uniqueRiftsCleared = [];
      if (!Array.isArray(ch.milestonesClaimed)) ch.milestonesClaimed = [];
    }
    return we;
  }

  function getPlacedPlayableLands(state, Schemas) {
    const placed = (state && state.placedArtifacts) || {};
    const arts = (Schemas && Schemas.ARTIFACTS) || {};
    return Object.keys(placed)
      .filter((id) => id !== 'mailbox' && arts[id] && arts[id].landType !== 'hub')
      .sort();
  }

  function getResonantArtifactSet(state, Schemas) {
    const set = new Set();
    const placed = (state && state.placedArtifacts) || {};
    const activeIds = new Set((state && state.activeResonances) || []);
    for (const r of (Schemas && Schemas.WORLD_RESONANCES) || []) {
      if (!activeIds.has(r.id)) continue;
      if (placed[r.anchor]) set.add(r.anchor);
      for (const p of r.partners || []) {
        if (placed[p]) set.add(p);
      }
    }
    return set;
  }

  function getTargetEventCount(playableCount) {
    if (playableCount >= 6) return 3;
    if (playableCount >= 4) return 2;
    if (playableCount >= 2) return 1;
    return 0;
  }

  function pickCaravanStock(daySeed) {
    const pool = CARAVAN_CATALOG.slice();
    const chosen = [];
    let seed = hashString(`caravan_stock:${daySeed}`);
    while (chosen.length < 4 && pool.length > 0) {
      const idx = seed % pool.length;
      chosen.push(pool.splice(idx, 1)[0].id);
      seed = hashString(`next:${seed}:${chosen.length}`);
    }
    return chosen;
  }

  function pickDominantSpiritForArtifact(state, artifactId, Schemas) {
    const pos = state && state.placedArtifacts && state.placedArtifacts[artifactId];
    const tile = pos && state.grid && state.grid[pos.row] && state.grid[pos.row][pos.col];
    if (tile && tile.modifiers && tile.modifiers.dominantSpirit && Schemas && Schemas.MANA_SPIRIT_META && Schemas.MANA_SPIRIT_META[tile.modifiers.dominantSpirit]) {
      const sp = Schemas.MANA_SPIRIT_META[tile.modifiers.dominantSpirit];
      return { spiritId: sp.id, element: sp.element || 'light' };
    }
    const art = Schemas && Schemas.ARTIFACTS && Schemas.ARTIFACTS[artifactId];
    const el = (art && art.primaryElement) || 'light';
    return { spiritId: ELEMENT_TO_SPIRIT[el] || 'wisp', element: el };
  }

  function computeEventsForDay(state, dayNum, Schemas, prevCaravanArtId) {
    const lands = getPlacedPlayableLands(state, Schemas);
    const count = getTargetEventCount(lands.length);
    if (count === 0) {
      return { rift: null, caravan: null, surge: null };
    }

    const used = new Set();
    const placed = (state && state.placedArtifacts) || {};
    const resonantSet = getResonantArtifactSet(state, Schemas);

    // Determine which event types spawn at this density tier
    let wantCaravan = false;
    let wantRift = false;
    let wantSurge = false;
    if (count === 1) {
      if (dayNum % 2 === 0) wantCaravan = true;
      else wantRift = true;
    } else if (count === 2) {
      wantCaravan = true;
      if (dayNum % 3 === 2) wantSurge = true;
      else wantRift = true;
    } else {
      wantCaravan = true;
      wantRift = true;
      wantSurge = true;
    }

    let caravan = null;
    if (wantCaravan) {
      let chosenArt = null;
      const prevPos = prevCaravanArtId && placed[prevCaravanArtId];
      if (prevPos) {
        const adjLands = lands.filter((id) => {
          if (id === prevCaravanArtId) return false;
          const p = placed[id];
          return p && Math.abs(p.col - prevPos.col) + Math.abs(p.row - prevPos.row) === 1;
        });
        if (adjLands.length > 0) {
          chosenArt = adjLands[hashString(`caravan_adj:${dayNum}:${prevCaravanArtId}`) % adjLands.length];
        }
      }
      if (!chosenArt) {
        const pool = lands.filter((id) => id !== prevCaravanArtId);
        const src = pool.length > 0 ? pool : lands;
        chosenArt = src[hashString(`caravan:${dayNum}:${src.join(',')}`) % src.length];
      }
      used.add(chosenArt);
      caravan = {
        artifactId: chosenArt,
        day: dayNum,
        stockIds: pickCaravanStock(dayNum),
        migratedFrom: prevCaravanArtId && prevCaravanArtId !== chosenArt ? prevCaravanArtId : null,
      };
    }

    let surge = null;
    if (wantSurge) {
      const avail = lands.filter((id) => !used.has(id));
      if (avail.length > 0) {
        const resAvail = avail.filter((id) => resonantSet.has(id));
        const pool = resAvail.length > 0 ? resAvail : avail;
        const chosenArt = pool[hashString(`surge:${dayNum}:${pool.join(',')}`) % pool.length];
        used.add(chosenArt);
        const dom = pickDominantSpiritForArtifact(state, chosenArt, Schemas);
        surge = {
          artifactId: chosenArt,
          day: dayNum,
          spiritId: dom.spiritId,
          element: dom.element,
          onResonance: resonantSet.has(chosenArt),
        };
      }
    }

    let rift = null;
    if (wantRift) {
      const avail = lands.filter((id) => !used.has(id));
      if (avail.length > 0) {
        const chosenArt = avail[hashString(`rift:${dayNum}:${avail.join(',')}`) % avail.length];
        used.add(chosenArt);
        const art = Schemas && Schemas.ARTIFACTS && Schemas.ARTIFACTS[chosenArt];
        const anomIdx = hashString(`rift_anom:${dayNum}:${chosenArt}`) % RIFT_ANOMALIES.length;
        const anomaly = RIFT_ANOMALIES[anomIdx];
        rift = {
          artifactId: chosenArt,
          day: dayNum,
          anomalyId: anomaly.id,
          element: anomaly.element,
          landName: art ? art.landName : chosenArt,
        };
      }
    }

    return { rift, caravan, surge };
  }

  /**
   * Synchronize Living 6x6 World Events to `state.daysPassed`.
   * Preserves active events on the same day, spawns/migrates on day advance,
   * and populates newly unlocked slots when the player crosses 2 / 4 / 6 placed Lands.
   */
  function syncWorldEvents(state, Schemas, opts) {
    const we = ensureWorldEventsState(state);
    const options = opts || {};
    const dayNum = Math.max(0, Math.floor((state && state.daysPassed) || 0));
    const lands = getPlacedPlayableLands(state, Schemas);
    const targetCount = getTargetEventCount(lands.length);

    if (targetCount === 0) {
      we.active = { rift: null, caravan: null, surge: null };
      we.lastSyncDay = dayNum;
      return { changed: false, day: dayNum, active: we.active };
    }

    const dayChanged = Boolean(options.force) || we.lastSyncDay !== dayNum;
    if (dayChanged) {
      const prevCaravanArt = we.active && we.active.caravan ? we.active.caravan.artifactId : null;
      we.active = computeEventsForDay(state, dayNum, Schemas, prevCaravanArt);
      we.lastSyncDay = dayNum;
      we.resolvedToday = { rift: false, caravanDefense: false, surge: false };
      we.caravanPurchasesToday = [];
      we.relocatingEvents = {};
      return { changed: true, day: dayNum, active: we.active };
    }

    // Same day: check if any event slot needs to be backfilled because player placed more Lands today
    const activeCount =
      (we.active.caravan ? 1 : 0) +
      (we.active.rift ? 1 : 0) +
      (we.active.surge ? 1 : 0);

    // Clear references to unplaced artifacts (unless currently tracked in relocatingEvents)
    let mutated = false;
    const placed = (state && state.placedArtifacts) || {};
    for (const kind of ['caravan', 'rift', 'surge']) {
      const ev = we.active[kind];
      if (ev && !placed[ev.artifactId] && !we.relocatingEvents[ev.artifactId]) {
        we.active[kind] = null;
        mutated = true;
      }
    }

    if (activeCount < targetCount || mutated) {
      const fresh = computeEventsForDay(state, dayNum, Schemas, we.active.caravan && we.active.caravan.artifactId);
      const usedNow = new Set();
      if (we.active.caravan) usedNow.add(we.active.caravan.artifactId);
      if (we.active.rift) usedNow.add(we.active.rift.artifactId);
      if (we.active.surge) usedNow.add(we.active.surge.artifactId);

      for (const kind of ['caravan', 'rift', 'surge']) {
        if (!we.active[kind] && fresh[kind]) {
          if (!usedNow.has(fresh[kind].artifactId)) {
            we.active[kind] = fresh[kind];
            usedNow.add(fresh[kind].artifactId);
            mutated = true;
          } else {
            const alt = lands.find((id) => !usedNow.has(id));
            if (alt) {
              we.active[kind] = Object.assign({}, fresh[kind], { artifactId: alt });
              usedNow.add(alt);
              mutated = true;
            }
          }
        }
      }
    }

    return { changed: mutated, day: dayNum, active: we.active };
  }

  /** Reshape Land helper: remember events attached to a lifted artifact so they follow it when re-placed */
  function markArtifactRelocating(state, artifactId) {
    const we = ensureWorldEventsState(state);
    const attached = [];
    for (const kind of ['caravan', 'rift', 'surge']) {
      if (we.active[kind] && we.active[kind].artifactId === artifactId) {
        attached.push(kind);
      }
    }
    if (attached.length > 0) {
      we.relocatingEvents[artifactId] = attached;
    }
    return attached;
  }

  /** Reshape Land helper: confirm relocated events stayed attached once the artifact lands on its new tile */
  function finishArtifactRelocation(state, artifactId) {
    const we = ensureWorldEventsState(state);
    const had = we.relocatingEvents && we.relocatingEvents[artifactId];
    if (had) {
      delete we.relocatingEvents[artifactId];
      return { carried: true, kinds: had };
    }
    return { carried: false, kinds: [] };
  }

  /** NG+ reset: clear ephemeral map events while preserving permanent Chronicle & Milestones */
  function resetActiveForNewGamePlus(state) {
    const we = ensureWorldEventsState(state);
    we.lastSyncDay = -1;
    we.active = { rift: null, caravan: null, surge: null };
    we.resolvedToday = { rift: false, caravanDefense: false, surge: false };
    we.caravanPurchasesToday = [];
    we.relocatingEvents = {};
    return we;
  }

  function getChronicleBonuses(state) {
    const we = ensureWorldEventsState(state);
    const total = (we.chronicle && we.chronicle.totalResolved) || 0;
    let best = null;
    for (const m of CHRONICLE_MILESTONES) {
      if (total >= m.threshold) best = m;
    }
    return {
      totalResolved: total,
      riftsStabilized: we.chronicle.riftsStabilized || 0,
      caravansDefended: we.chronicle.caravansDefended || 0,
      surgesChanneled: we.chronicle.surgesChanneled || 0,
      uniqueRiftsCleared: (we.chronicle.uniqueRiftsCleared || []).slice(),
      tier: best ? CHRONICLE_MILESTONES.indexOf(best) + 1 : 0,
      title: best ? best.title : 'Uncharted Traveler',
      icon: best ? best.icon : '🗺',
      bonusAtk: best ? best.bonusAtk : 0,
      bonusHp: best ? best.bonusHp : 0,
      bonusLootPct: best ? best.bonusLootPct : 0,
      caravanDiscountPct: best ? best.caravanDiscountPct : 0,
      nextMilestone: CHRONICLE_MILESTONES.find((m) => total < m.threshold) || null,
    };
  }

  function _checkAndClaimMilestones(state) {
    const we = ensureWorldEventsState(state);
    const total = we.chronicle.totalResolved || 0;
    const newlyUnlocked = [];
    for (const m of CHRONICLE_MILESTONES) {
      if (total >= m.threshold && !we.chronicle.milestonesClaimed.includes(m.id)) {
        we.chronicle.milestonesClaimed.push(m.id);
        newlyUnlocked.push(m);
        if (Array.isArray(state.diary)) {
          state.diary.push(
            `${m.icon} WORLD EVENT MILESTONE: "${m.title}" (${m.threshold} Events Resolved)! Permanent +${m.bonusAtk} ATK, +${m.bonusHp} Max HP, +${m.bonusLootPct}% Map Loot & ${m.caravanDiscountPct}% Caravan VIP Discount!`
          );
        }
      }
    }
    return newlyUnlocked;
  }

  function getActiveSurgeEffect(state, Schemas) {
    const we = ensureWorldEventsState(state);
    const surge = we.active && we.active.surge;
    if (!surge || !state || !state.placedArtifacts || !state.placedArtifacts[surge.artifactId]) {
      return null;
    }
    const spMeta = Schemas && Schemas.MANA_SPIRIT_META && Schemas.MANA_SPIRIT_META[surge.spiritId];
    return {
      artifactId: surge.artifactId,
      spiritId: surge.spiritId,
      spiritName: spMeta ? spMeta.name : surge.spiritId,
      spiritIcon: spMeta ? spMeta.icon : '⚡',
      color: spMeta ? spMeta.color : '#ffd166',
      element: surge.element,
      onResonance: Boolean(surge.onResonance),
      resolved: Boolean(we.resolvedToday && we.resolvedToday.surge),
      spiritManaBoost: LEYLINE_SURGE_CONFIG.spiritManaBoost,
      elementManaBoost: LEYLINE_SURGE_CONFIG.elementManaBoost,
      lootBonusPct: LEYLINE_SURGE_CONFIG.lootBonusPct,
      elemDmgMult: LEYLINE_SURGE_CONFIG.elemDmgMult,
      stChargeMult: LEYLINE_SURGE_CONFIG.stChargeMult,
      spiritCoinChance: LEYLINE_SURGE_CONFIG.spiritCoinChance,
      guaranteedEssences: LEYLINE_SURGE_CONFIG.guaranteedEssences,
    };
  }

  function getEventsForArtifact(state, artifactId, Schemas) {
    const we = ensureWorldEventsState(state);
    const out = [];
    if (we.active.rift && we.active.rift.artifactId === artifactId && !we.resolvedToday.rift) {
      const anom = RIFT_BY_ID[we.active.rift.anomalyId] || RIFT_ANOMALIES[0];
      out.push({ kind: 'rift', icon: '🌀', badgeColor: anom.color, label: anom.name, data: we.active.rift, anomaly: anom });
    }
    if (we.active.caravan && we.active.caravan.artifactId === artifactId) {
      out.push({
        kind: 'caravan',
        icon: '🐪',
        badgeColor: '#f4c95d',
        label: 'Wandering Caravan',
        data: we.active.caravan,
        defended: Boolean(we.resolvedToday.caravanDefense),
      });
    }
    if (we.active.surge && we.active.surge.artifactId === artifactId) {
      const eff = getActiveSurgeEffect(state, Schemas);
      out.push({
        kind: 'surge',
        icon: '⚡',
        badgeColor: (eff && eff.color) || '#ffe066',
        label: eff ? `${eff.spiritName} Ley-Line Surge` : 'Ley-Line Surge',
        data: we.active.surge,
        effect: eff,
        resolved: Boolean(we.resolvedToday.surge),
      });
    }
    return out;
  }

  function computeCaravanDiscountPct(state, Schemas) {
    const we = ensureWorldEventsState(state);
    const car = we.active && we.active.caravan;
    if (!car || !state.placedArtifacts || !state.placedArtifacts[car.artifactId]) return 0;
    const pos = state.placedArtifacts[car.artifactId];
    const tile = state.grid && state.grid[pos.row] && state.grid[pos.row][pos.col];
    const totalMana = (tile && tile.modifiers && tile.modifiers.totalMana) || 0;
    const manaDisc = Math.min(15, Math.floor(totalMana * 1.5));
    const resonantSet = getResonantArtifactSet(state, Schemas);
    const resDisc = resonantSet.has(car.artifactId) ? 8 : 0;
    const vipDisc = getChronicleBonuses(state).caravanDiscountPct || 0;
    const guardDisc = we.resolvedToday && we.resolvedToday.caravanDefense ? 15 : 0;
    return Math.min(45, manaDisc + resDisc + vipDisc + guardDisc);
  }

  function getCaravanOfferings(state, Schemas) {
    const we = ensureWorldEventsState(state);
    const car = we.active && we.active.caravan;
    if (!car) return [];
    const discPct = computeCaravanDiscountPct(state, Schemas);
    const byId = Object.fromEntries(CARAVAN_CATALOG.map((it) => [it.id, it]));
    const items = (car.stockIds || []).map((id) => byId[id]).filter(Boolean);
    if (we.resolvedToday && we.resolvedToday.caravanDefense) {
      items.push(CARAVAN_BONUS_ITEM);
    }
    return items.map((item) => {
      const finalPrice = Math.max(10, Math.round(item.basePrice * (1 - discPct / 100)));
      const purchased = (we.caravanPurchasesToday || []).includes(item.id);
      return Object.assign({}, item, {
        discountPct: discPct,
        finalPrice,
        purchased,
      });
    });
  }

  function purchaseCaravanItem(state, itemId, Schemas) {
    const we = ensureWorldEventsState(state);
    if (!we.active || !we.active.caravan) {
      return { ok: false, reason: 'No Wandering Caravan is camped on the map today.' };
    }
    const offers = getCaravanOfferings(state, Schemas);
    const offer = offers.find((o) => o.id === itemId);
    if (!offer) return { ok: false, reason: 'That item is not in today\'s Caravan stock.' };
    if (offer.purchased) return { ok: false, reason: 'Already purchased this Caravan lot today.' };
    if ((state.gold || 0) < offer.finalPrice) {
      return { ok: false, reason: `Need ${offer.finalPrice}g (you have ${state.gold || 0}g).` };
    }

    state.gold -= offer.finalPrice;
    we.caravanPurchasesToday.push(offer.id);

    if (offer.kind === 'material') {
      state.materials = state.materials || {};
      state.materials[offer.targetId] = (state.materials[offer.targetId] || 0) + (offer.qty || 1);
    } else if (offer.kind === 'seed_bundle') {
      state.orchard = state.orchard || { ripeness: 100, produce: 2, seeds: {} };
      state.orchard.seeds = state.orchard.seeds || {};
      for (const [sId, qty] of Object.entries(offer.seeds || {})) {
        state.orchard.seeds[sId] = (state.orchard.seeds[sId] || 0) + qty;
      }
    } else if (offer.kind === 'spirit_coin') {
      state.spiritCoins = (state.spiritCoins || 0) + (offer.qty || 1);
    } else if (offer.kind === 'essence_bundle') {
      state.essences = state.essences || {};
      for (const el of (Schemas && Schemas.ELEMENTS) || ['earth', 'fire', 'water', 'wind', 'light', 'dark']) {
        state.essences[el] = (state.essences[el] || 0) + (offer.qty || 1);
      }
    } else if (offer.kind === 'produce') {
      state.orchard = state.orchard || { ripeness: 100, produce: 0 };
      state.orchard.produce = (state.orchard.produce || 0) + (offer.qty || 1);
    } else if (offer.kind === 'gratitude_cache') {
      state.spiritCoins = (state.spiritCoins || 0) + 2;
      state.materials = state.materials || {};
      state.materials.astral_gem = (state.materials.astral_gem || 0) + 1;
      state.orchard = state.orchard || { ripeness: 100, produce: 0 };
      state.orchard.produce = (state.orchard.produce || 0) + 2;
    }

    if (Array.isArray(state.diary)) {
      state.diary.push(`🐪 Caravan Trade: Bought ${offer.icon} ${offer.name} for ${offer.finalPrice}g (${offer.discountPct}% off)!`);
    }
    return { ok: true, offer, goldRemaining: state.gold };
  }

  function buildRiftEncounter(state, Schemas) {
    const we = ensureWorldEventsState(state);
    const rift = we.active && we.active.rift;
    if (!rift || we.resolvedToday.rift) return null;
    const anomaly = RIFT_BY_ID[rift.anomalyId] || RIFT_ANOMALIES[0];
    const art = Schemas && Schemas.ARTIFACTS && Schemas.ARTIFACTS[rift.artifactId];
    const baseEnc = art && Schemas.ENCOUNTERS && Schemas.ENCOUNTERS[art.encounterId];
    const enemies = (Schemas && Schemas.ENEMIES) || {};
    const validType = (id, fallback) => (enemies[id] ? id : fallback);

    const w1 = (anomaly.wave1 || ['bramble_slime', 'cinder_imp', 'marsh_wisp']).map((t, i) => ({
      type: validType(t, 'bramble_slime'),
      x: 610 + i * 95,
      z: 318 + (i % 2) * 58,
    }));
    const w2 = [
      { type: validType(anomaly.bossId, 'lord_brambelot'), x: 720, z: 360 },
      { type: validType(anomaly.escortId, 'cinder_imp'), x: 600, z: 325 },
    ];

    return {
      id: `world_rift_${anomaly.id}`,
      title: `🌀 ${anomaly.name} — ${art ? art.landName : rift.artifactId}`,
      artifactId: rift.artifactId,
      bgImage: (baseEnc && baseEnc.bgImage) || 'assets/backgrounds/whispering_woods.jpg',
      isWorldEvent: true,
      worldEventKind: 'rift',
      riftAnomalyId: anomaly.id,
      anomaly,
      waves: [w1, w2],
    };
  }

  function buildCaravanDefenseEncounter(state, Schemas) {
    const we = ensureWorldEventsState(state);
    const car = we.active && we.active.caravan;
    if (!car || we.resolvedToday.caravanDefense) return null;
    const art = Schemas && Schemas.ARTIFACTS && Schemas.ARTIFACTS[car.artifactId];
    const baseEnc = art && Schemas.ENCOUNTERS && Schemas.ENCOUNTERS[art.encounterId];
    const enemies = (Schemas && Schemas.ENEMIES) || {};
    const validType = (id, fallback) => (enemies[id] ? id : fallback);

    return {
      id: `world_caravan_defense_${car.artifactId}`,
      title: `🐪 Defend the Caravan — ${art ? art.landName : car.artifactId}`,
      artifactId: car.artifactId,
      bgImage: (baseEnc && baseEnc.bgImage) || 'assets/backgrounds/cinder_market.jpg',
      isWorldEvent: true,
      worldEventKind: 'caravan_defense',
      waves: [
        [
          { type: validType('phantom_corsair', 'cinder_imp'), x: 615, z: 325 },
          { type: validType('sand_scorpion', 'bramble_slime'), x: 715, z: 385 },
          { type: validType('wind_harpy', 'zephyr_sprite'), x: 790, z: 340 },
        ],
        [
          { type: validType('aegis_knight', 'prism_golem'), x: 720, z: 360 },
          { type: validType('phantom_corsair', 'cinder_imp'), x: 610, z: 330 },
          { type: validType('astral_mage', 'marsh_wisp'), x: 795, z: 390 },
        ],
      ],
    };
  }

  function completeRiftEncounter(state, anomalyId, battleLoot, Schemas) {
    const we = ensureWorldEventsState(state);
    const anomaly = RIFT_BY_ID[anomalyId] || (we.active.rift && RIFT_BY_ID[we.active.rift.anomalyId]) || RIFT_ANOMALIES[0];
    const firstTimeToday = !we.resolvedToday.rift;
    we.resolvedToday.rift = true;

    const loot = battleLoot || {};
    const goldMult = (anomaly.goldMult || 1.25) * (state.noFutureMode ? 2 : 1);
    const totalGold = Math.round(((loot.gold || 0) + (anomaly.rewardGoldBase || 95)) * goldMult);
    state.gold = (state.gold || 0) + totalGold;
    state.spiritCoins = (state.spiritCoins || 0) + 1 + (loot.spiritCoins || 0);
    state.essences = state.essences || {};
    state.essences[anomaly.element] = (state.essences[anomaly.element] || 0) + 2;
    state.materials = state.materials || {};
    state.materials[anomaly.rewardMaterial] = (state.materials[anomaly.rewardMaterial] || 0) + 1;

    let newlyUnlockedMilestones = [];
    if (firstTimeToday) {
      we.chronicle.riftsStabilized += 1;
      we.chronicle.totalResolved += 1;
      if (!we.chronicle.uniqueRiftsCleared.includes(anomaly.id)) {
        we.chronicle.uniqueRiftsCleared.push(anomaly.id);
      }
      if (Array.isArray(state.diary)) {
        state.diary.push(
          `🌀 Stabilized ${anomaly.icon} ${anomaly.name}! Earned +${totalGold}g, +2 ${anomaly.element} Essence, +1 ${anomaly.rewardMaterial} & +1 Spirit Coin!`
        );
      }
      newlyUnlockedMilestones = _checkAndClaimMilestones(state);
    }

    return {
      ok: true,
      anomaly,
      totalGold,
      spiritCoinsGained: 1 + (loot.spiritCoins || 0),
      essenceElement: anomaly.element,
      essenceQty: 2,
      rewardMaterial: anomaly.rewardMaterial,
      firstTimeToday,
      newlyUnlockedMilestones,
      chronicle: getChronicleBonuses(state),
    };
  }

  function completeCaravanDefense(state, battleLoot) {
    const we = ensureWorldEventsState(state);
    const firstTimeToday = !we.resolvedToday.caravanDefense;
    we.resolvedToday.caravanDefense = true;

    const loot = battleLoot || {};
    const totalGold = Math.round(((loot.gold || 0) + 80) * (state.noFutureMode ? 2 : 1));
    state.gold = (state.gold || 0) + totalGold;
    state.spiritCoins = (state.spiritCoins || 0) + 1 + (loot.spiritCoins || 0);

    let newlyUnlockedMilestones = [];
    if (firstTimeToday) {
      we.chronicle.caravansDefended += 1;
      we.chronicle.totalResolved += 1;
      if (Array.isArray(state.diary)) {
        state.diary.push(
          `🐪 Defended the Wandering Caravan! Earned +${totalGold}g, +1 Spirit Coin, a bonus Starlight Cache & +15% Gratitude Discount!`
        );
      }
      newlyUnlockedMilestones = _checkAndClaimMilestones(state);
    }

    return {
      ok: true,
      totalGold,
      spiritCoinsGained: 1 + (loot.spiritCoins || 0),
      bonusRestockUnlocked: true,
      firstTimeToday,
      newlyUnlockedMilestones,
      chronicle: getChronicleBonuses(state),
    };
  }

  function completeSurgeChannel(state, artifactId, Schemas) {
    const we = ensureWorldEventsState(state);
    const surge = we.active && we.active.surge;
    if (!surge || surge.artifactId !== artifactId) return null;
    if (we.resolvedToday.surge) return { ok: true, alreadyChanneled: true, surge };

    we.resolvedToday.surge = true;
    state.essences = state.essences || {};
    state.essences[surge.element] = (state.essences[surge.element] || 0) + LEYLINE_SURGE_CONFIG.guaranteedEssences;
    const coinRoll = (hashString(`surge_coin:${state.daysPassed || 0}:${artifactId}:${we.chronicle.surgesChanneled}`) % 100) / 100;
    const bonusCoin = coinRoll < LEYLINE_SURGE_CONFIG.spiritCoinChance ? 1 : 0;
    if (bonusCoin > 0) state.spiritCoins = (state.spiritCoins || 0) + bonusCoin;

    we.chronicle.surgesChanneled += 1;
    we.chronicle.totalResolved += 1;
    const spMeta = Schemas && Schemas.MANA_SPIRIT_META && Schemas.MANA_SPIRIT_META[surge.spiritId];
    if (Array.isArray(state.diary)) {
      state.diary.push(
        `⚡ Channeled ${spMeta ? spMeta.name : surge.spiritId} Ley-Line Surge! +${LEYLINE_SURGE_CONFIG.guaranteedEssences} ${surge.element} Essence${bonusCoin ? ' & +1 ✨ Spirit Coin' : ''}!`
      );
    }
    const newlyUnlockedMilestones = _checkAndClaimMilestones(state);

    return {
      ok: true,
      alreadyChanneled: false,
      surge,
      spiritName: spMeta ? spMeta.name : surge.spiritId,
      element: surge.element,
      essencesGained: LEYLINE_SURGE_CONFIG.guaranteedEssences,
      bonusCoin,
      newlyUnlockedMilestones,
      chronicle: getChronicleBonuses(state),
    };
  }

  function forecastNextDay(state, Schemas) {
    const we = ensureWorldEventsState(state);
    const nextDay = Math.max(0, Math.floor((state && state.daysPassed) || 0)) + 1;
    const prevCaravan = we.active && we.active.caravan ? we.active.caravan.artifactId : null;
    const next = computeEventsForDay(state, nextDay, Schemas, prevCaravan);
    const arts = (Schemas && Schemas.ARTIFACTS) || {};
    const fmt = (artId) => (arts[artId] ? arts[artId].landName : artId);
    return {
      nextDay,
      caravan: next.caravan ? { artifactId: next.caravan.artifactId, landName: fmt(next.caravan.artifactId) } : null,
      rift: next.rift
        ? {
            artifactId: next.rift.artifactId,
            landName: fmt(next.rift.artifactId),
            anomaly: RIFT_BY_ID[next.rift.anomalyId] || RIFT_ANOMALIES[0],
          }
        : null,
      surge: next.surge
        ? {
            artifactId: next.surge.artifactId,
            landName: fmt(next.surge.artifactId),
            spiritId: next.surge.spiritId,
            element: next.surge.element,
          }
        : null,
    };
  }

  function summarizeWorldEvents(state, Schemas) {
    const we = ensureWorldEventsState(state);
    const playableCount = getPlacedPlayableLands(state, Schemas).length;
    const arts = (Schemas && Schemas.ARTIFACTS) || {};
    const active = {
      rift: we.active.rift
        ? Object.assign({}, we.active.rift, {
            anomaly: RIFT_BY_ID[we.active.rift.anomalyId] || RIFT_ANOMALIES[0],
            landName: arts[we.active.rift.artifactId] ? arts[we.active.rift.artifactId].landName : we.active.rift.artifactId,
            resolved: Boolean(we.resolvedToday.rift),
          })
        : null,
      caravan: we.active.caravan
        ? Object.assign({}, we.active.caravan, {
            landName: arts[we.active.caravan.artifactId] ? arts[we.active.caravan.artifactId].landName : we.active.caravan.artifactId,
            discountPct: computeCaravanDiscountPct(state, Schemas),
            defended: Boolean(we.resolvedToday.caravanDefense),
            offerings: getCaravanOfferings(state, Schemas),
          })
        : null,
      surge: we.active.surge
        ? Object.assign({}, we.active.surge, {
            effect: getActiveSurgeEffect(state, Schemas),
            landName: arts[we.active.surge.artifactId] ? arts[we.active.surge.artifactId].landName : we.active.surge.artifactId,
            resolved: Boolean(we.resolvedToday.surge),
          })
        : null,
    };
    return {
      day: Math.max(0, Math.floor((state && state.daysPassed) || 0)),
      playableLandCount: playableCount,
      targetEventCount: getTargetEventCount(playableCount),
      active,
      chronicle: getChronicleBonuses(state),
      milestones: CHRONICLE_MILESTONES.map((m) =>
        Object.assign({}, m, { unlocked: we.chronicle.totalResolved >= m.threshold })
      ),
      forecast: forecastNextDay(state, Schemas),
    };
  }

  const api = {
    ELEMENT_TO_SPIRIT,
    RIFT_ANOMALIES,
    RIFT_BY_ID,
    CARAVAN_CATALOG,
    CARAVAN_BONUS_ITEM,
    LEYLINE_SURGE_CONFIG,
    CHRONICLE_MILESTONES,
    hashString,
    createDefaultWorldEventsState,
    ensureWorldEventsState,
    getPlacedPlayableLands,
    getTargetEventCount,
    syncWorldEvents,
    markArtifactRelocating,
    finishArtifactRelocation,
    resetActiveForNewGamePlus,
    getChronicleBonuses,
    getActiveSurgeEffect,
    getEventsForArtifact,
    computeCaravanDiscountPct,
    getCaravanOfferings,
    purchaseCaravanItem,
    buildRiftEncounter,
    buildCaravanDefenseEncounter,
    completeRiftEncounter,
    completeCaravanDefense,
    completeSurgeChannel,
    forecastNextDay,
    summarizeWorldEvents,
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.LOM = root.LOM || {};
    root.LOM.WorldEvents = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
