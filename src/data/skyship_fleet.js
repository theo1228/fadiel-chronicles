(function (root) {
  'use strict';

  /**
   * SS Buccaneer Skyship & Airship Expeditions for Fa'Diel Chronicles.
   * Zero-build UMD/IIFE module — Save Schema v7 compatible (additive backfill).
   *
   * - 3 Unlockable Storybook Vessels (Wind-Sail Skiff, SS Buccaneer, Clockwork Zephyr).
   * - 3 Shared Ship System Upgrades (Hull, Sails, Cannons Lv.1-5).
   * - 6 Uncharted Horizon Routes rendered on an interactive SVG Star-Chart.
   * - Interactive 2-Stage Captain Decisions (Bold vs Safe) + 1-Click Quick Sail.
   * - 4 Permanent Sky Admiral Ranks (3/8/15/25 Voyages) + Active Flagship Aura
   *   + Opening Sky-Barrage Boss Stagger in 2.5D Combat.
   */

  const VESSELS = [
    {
      id: 'wind_sail_skiff',
      name: 'Wind-Sail Skiff',
      icon: '⛵',
      color: '#63e6be',
      starter: true,
      unlockGold: 0,
      unlockVoyages: 0,
      cargoBonusPct: 10,
      desc: 'Nimble treetop skiff. Aura (when upgraded/ranked): +6% Loot & +3% Speed.',
      aura: { lootBonusPct: 6, speedBonus: 0.03 },
    },
    {
      id: 'ss_buccaneer',
      name: 'SS Buccaneer',
      icon: '🏴‍☠️',
      color: '#ff922b',
      starter: false,
      unlockGold: 140,
      unlockVoyages: 3,
      cargoBonusPct: 25,
      desc: 'Iconic penguin-pirate galleon! Aura: +3 Hero ATK & +10% Boss DMG.',
      aura: { atkBonus: 3, bossDmgPct: 10 },
    },
    {
      id: 'clockwork_zephyr',
      name: 'Clockwork Zephyr',
      icon: '⚙',
      color: '#74c0fc',
      starter: false,
      unlockGold: 260,
      unlockVoyages: 8,
      cargoBonusPct: 40,
      desc: 'Arcane brass airship! Aura: +12% ST Charge & +5 Instrument Power.',
      aura: { stMultBonus: 0.12, instBonus: 5 },
    },
  ];

  const VESSEL_BY_ID = Object.fromEntries(VESSELS.map((v) => [v.id, v]));

  const SHIP_UPGRADES = [
    {
      id: 'hull',
      name: 'Reinforced Hull',
      icon: '🛡',
      maxLevel: 5,
      baseCostGold: 55,
      essence: 'earth',
      desc: '+10 Max HP, +1 DEF per level above Lv.1 & safer storm crossings.',
    },
    {
      id: 'sails',
      name: 'Sylphid Sails',
      icon: '🌬',
      maxLevel: 5,
      baseCostGold: 55,
      essence: 'wind',
      desc: '+2% Move Speed, +5% Loot per level above Lv.1 & higher cargo haul.',
    },
    {
      id: 'cannons',
      name: 'Mana Broadside Cannons',
      icon: '💣',
      maxLevel: 5,
      baseCostGold: 65,
      essence: 'fire',
      desc: '+1 ATK, +4% Boss DMG & +12 Opening Sky-Barrage Boss Stagger per level above Lv.1.',
    },
  ];

  const UPGRADE_BY_ID = Object.fromEntries(SHIP_UPGRADES.map((u) => [u.id, u]));

  const HORIZON_ROUTES = [
    {
      id: 'emerald_cloudbank',
      name: 'Emerald Cloudbank',
      icon: '🌿',
      color: '#82c91e',
      x: 92,
      y: 162,
      difficulty: 1,
      baseGold: 55,
      essence: 'earth',
      specialKind: 'seed',
      specialLabel: '+1 Round Orchard Seed',
      encounters: [
        { prompt: 'A floating meadow island drifts beneath golden clouds.', boldLabel: 'Dive through thorny updraft (+45% Gold)', safeLabel: 'Skim the gentle breeze (+15% Gold)' },
        { prompt: 'Sky-Rabites wave beside a dew-covered seed cache!', boldLabel: 'Drop anchor & harvest deeply', safeLabel: 'Trade a biscuit & haul cleanly' },
      ],
    },
    {
      id: 'polpota_shoals',
      name: 'Polpota Reef Shoals',
      icon: '🌊',
      color: '#4dabf7',
      x: 185,
      y: 88,
      difficulty: 2,
      baseGold: 70,
      essence: 'water',
      specialKind: 'spice',
      specialLabel: '+1 Hearth Pantry Spice',
      encounters: [
        { prompt: 'Coral sea-spouts shimmer near a sunken merchant barge.', boldLabel: 'Grapple the gilded hold (+45% Gold)', safeLabel: 'Scoop floating spice crates (+15% Gold)' },
        { prompt: 'A curious Leviathan calf surfaces beside the bow!', boldLabel: 'Race its tidal wake', safeLabel: 'Sound a friendly horn salute' },
      ],
    },
    {
      id: 'cinder_jetstream',
      name: 'Cinder Caldera Jetstream',
      icon: '🔥',
      color: '#ff6b4a',
      x: 282,
      y: 166,
      difficulty: 3,
      baseGold: 90,
      essence: 'fire',
      specialKind: 'material',
      specialMaterialId: 'cinder_shard',
      specialLabel: '+1 Cinder Shard',
      encounters: [
        { prompt: 'Ash-lit thermal vents rocket upward above Gorgon Crater!', boldLabel: 'Ride the magma updraft (+50% Gold)', safeLabel: 'Circle the rim smoothly (+15% Gold)' },
        { prompt: 'Glowing volcanic glass veins glitter on a sky-spire!', boldLabel: 'Fire cannons to shatter a rich vein', safeLabel: 'Collect loose crystal shards' },
      ],
    },
    {
      id: 'junkyard_aether_rift',
      name: 'Junkyard Aether Rift',
      icon: '⚙',
      color: '#72efdd',
      x: 342,
      y: 76,
      difficulty: 4,
      baseGold: 110,
      essence: 'wind',
      specialKind: 'egg',
      specialLabel: '+1 Mystery Monster Egg',
      encounters: [
        { prompt: 'Spinning brass clockwork rings hum across a storm front!', boldLabel: 'Thread the central gear-gate (+50% Gold)', safeLabel: 'Coast along the outer rim (+15% Gold)' },
        { prompt: 'An abandoned sky-nest holds a warm glowing Monster Egg!', boldLabel: 'Swoop in at full sail', safeLabel: 'Lower the boarding rope steadily' },
      ],
    },
    {
      id: 'starlight_nebula',
      name: 'Starlight Nebula Shelf',
      icon: '💎',
      color: '#ffd43b',
      x: 432,
      y: 152,
      difficulty: 5,
      baseGold: 135,
      essence: 'light',
      specialKind: 'jumi_shard',
      specialLabel: '+1 Raw Jumi Shard',
      encounters: [
        { prompt: 'Prismatic Jumi starlight refracts through floating crystal reefs.', boldLabel: 'Chart the dazzling core nebula (+55% Gold)', safeLabel: 'Follow the pale starlight beacon (+20% Gold)' },
        { prompt: 'A crystal comet trails Raw Jumi Shards across the stern!', boldLabel: 'Full broadside net capture!', safeLabel: 'Catch trailing stardust cleanly' },
      ],
    },
    {
      id: 'sovereign_horizon',
      name: 'Sovereign Mana Horizon',
      icon: '🌌',
      color: '#b197fc',
      x: 472,
      y: 68,
      difficulty: 6,
      baseGold: 165,
      essence: 'dark',
      specialKind: 'astral_bundle',
      specialLabel: '+2 Astral Petals & +1 Spirit Coin',
      encounters: [
        { prompt: 'The edge of Fa\'Diel\'s sky opens onto the Astral Mana Canopy!', boldLabel: 'Challenge the Sovereign Gale (+60% Gold)', safeLabel: 'Sail the calm moonlight current (+20% Gold)' },
        { prompt: 'Luminous Astral Petals & ancient Spirit Coins drift like snow!', boldLabel: 'Unfurl every sail for a grand haul!', safeLabel: 'Gather offerings with reverence' },
      ],
    },
  ];

  const ROUTE_BY_ID = Object.fromEntries(HORIZON_ROUTES.map((r) => [r.id, r]));

  const ADMIRAL_RANKS = [
    { rank: 1, threshold: 3,  title: 'Sky Navigator',        icon: '🧭', bonusAtk: 1, bonusHp: 10, bonusLootPct: 5,  bossDmgPct: 0,  desc: '3 Voyages: +1 ATK, +10 Max HP & +5% Loot.' },
    { rank: 2, threshold: 8,  title: 'Cloud Corsair',        icon: '🏴‍☠️', bonusAtk: 2, bonusHp: 20, bonusLootPct: 10, bossDmgPct: 4,  desc: '8 Voyages: +2 ATK, +20 Max HP, +10% Loot & +4% Boss DMG.' },
    { rank: 3, threshold: 15, title: 'Gale Commodore',       icon: '⚓', bonusAtk: 4, bonusHp: 35, bonusLootPct: 15, bossDmgPct: 8,  desc: '15 Voyages: +4 ATK, +35 Max HP, +15% Loot & +8% Boss DMG.' },
    { rank: 4, threshold: 25, title: 'Grand Horizon Admiral',icon: '👑', bonusAtk: 6, bonusHp: 55, bonusLootPct: 22, bossDmgPct: 14, desc: '25 Voyages: +6 ATK, +55 Max HP, +22% Loot & +14% Boss DMG.' },
  ];

  function createDefaultSkyshipState() {
    return {
      unlockedVessels: ['wind_sail_skiff'],
      activeVesselId: 'wind_sail_skiff',
      upgrades: { hull: 1, sails: 1, cannons: 1 },
      voyagesCompleted: 0,
      chartedRouteIds: [],
      totalCargoHauls: 0,
      activeVoyage: null,
    };
  }

  function ensureSkyshipState(state) {
    if (!state || typeof state !== 'object') return createDefaultSkyshipState();
    const def = createDefaultSkyshipState();
    if (!state.skyshipFleet || typeof state.skyshipFleet !== 'object') {
      state.skyshipFleet = def;
      return state.skyshipFleet;
    }
    const sf = state.skyshipFleet;
    if (!Array.isArray(sf.unlockedVessels) || sf.unlockedVessels.length === 0) sf.unlockedVessels = ['wind_sail_skiff'];
    if (!sf.unlockedVessels.includes('wind_sail_skiff')) sf.unlockedVessels.unshift('wind_sail_skiff');
    sf.unlockedVessels = Array.from(new Set(sf.unlockedVessels.filter((id) => Boolean(VESSEL_BY_ID[id]))));
    if (!sf.activeVesselId || !sf.unlockedVessels.includes(sf.activeVesselId)) sf.activeVesselId = 'wind_sail_skiff';
    if (!sf.upgrades || typeof sf.upgrades !== 'object') sf.upgrades = { hull: 1, sails: 1, cannons: 1 };
    for (const k of ['hull', 'sails', 'cannons']) {
      if (typeof sf.upgrades[k] !== 'number' || !Number.isFinite(sf.upgrades[k])) sf.upgrades[k] = 1;
      sf.upgrades[k] = Math.max(1, Math.min(5, Math.floor(sf.upgrades[k])));
    }
    if (typeof sf.voyagesCompleted !== 'number' || !Number.isFinite(sf.voyagesCompleted)) sf.voyagesCompleted = 0;
    if (!Array.isArray(sf.chartedRouteIds)) sf.chartedRouteIds = [];
    sf.chartedRouteIds = Array.from(new Set(sf.chartedRouteIds.filter((id) => Boolean(ROUTE_BY_ID[id]))));
    if (typeof sf.totalCargoHauls !== 'number' || !Number.isFinite(sf.totalCargoHauls)) sf.totalCargoHauls = 0;
    if (sf.activeVoyage && typeof sf.activeVoyage !== 'object') sf.activeVoyage = null;
    return sf;
  }

  function unlockVessel(state, vesselId) {
    const sf = ensureSkyshipState(state);
    const v = VESSEL_BY_ID[vesselId];
    if (!v) return { ok: false, reason: 'Unknown airship vessel.' };
    if (sf.unlockedVessels.includes(vesselId)) return { ok: false, reason: 'Vessel already in your fleet.' };
    const freeByVoyages = sf.voyagesCompleted >= v.unlockVoyages && v.unlockVoyages > 0;
    const gold = state.gold || 0;
    if (!freeByVoyages && gold < v.unlockGold) {
      return { ok: false, reason: `Need ${v.unlockGold}g (or ${v.unlockVoyages} completed voyages to commission free!).` };
    }
    if (!freeByVoyages) state.gold = gold - v.unlockGold;
    sf.unlockedVessels.push(vesselId);
    sf.activeVesselId = vesselId;
    if (Array.isArray(state.diary)) {
      state.diary.push(`⛵ Skyship Fleet: Commissioned flagship ${v.icon} ${v.name}!`);
    }
    return { ok: true, vessel: v, freeByVoyages };
  }

  function setActiveVessel(state, vesselId) {
    const sf = ensureSkyshipState(state);
    if (!sf.unlockedVessels.includes(vesselId)) return { ok: false, reason: 'Vessel not yet unlocked.' };
    sf.activeVesselId = vesselId;
    return { ok: true, vessel: VESSEL_BY_ID[vesselId] };
  }

  function upgradeShipSystem(state, systemId) {
    const sf = ensureSkyshipState(state);
    const up = UPGRADE_BY_ID[systemId];
    if (!up) return { ok: false, reason: 'Unknown ship system.' };
    const curLv = sf.upgrades[systemId] || 1;
    if (curLv >= up.maxLevel) return { ok: false, reason: `${up.name} is already Lv.${up.maxLevel} MAX!` };
    const costGold = up.baseCostGold * curLv;
    const gold = state.gold || 0;
    if (gold < costGold) return { ok: false, reason: `Need ${costGold}g (have ${gold}g).` };
    const essHave = (state.essences && state.essences[up.essence]) || 0;
    if (essHave < 1) return { ok: false, reason: `Need 1 ${up.essence.toUpperCase()} Essence.` };
    state.gold = gold - costGold;
    state.essences[up.essence] = essHave - 1;
    sf.upgrades[systemId] = curLv + 1;
    if (Array.isArray(state.diary)) {
      state.diary.push(`⛵ Shipyard Upgrade: ${up.icon} ${up.name} upgraded to Lv.${sf.upgrades[systemId]}!`);
    }
    return { ok: true, systemId, newLevel: sf.upgrades[systemId], upgrade: up };
  }

  function _shipPowerScore(sf) {
    return (sf.upgrades.hull || 1) + (sf.upgrades.sails || 1) + (sf.upgrades.cannons || 1);
  }

  function startVoyage(state, routeId) {
    const sf = ensureSkyshipState(state);
    const route = ROUTE_BY_ID[routeId];
    if (!route) return { ok: false, reason: 'Unknown Horizon Route.' };
    const vessel = VESSEL_BY_ID[sf.activeVesselId] || VESSELS[0];
    sf.activeVoyage = {
      routeId: route.id,
      vesselId: vessel.id,
      stageIdx: 0,
      cargoMult: 1 + (vessel.cargoBonusPct || 0) / 100 + ((sf.upgrades.sails || 1) - 1) * 0.1,
      status: 'sailing',
      log: [`⛵ ${vessel.icon} ${vessel.name} set sail for ${route.icon} ${route.name}!`],
      rewards: null,
    };
    return { ok: true, voyage: sf.activeVoyage };
  }

  function _completeVoyage(state, voyage) {
    const sf = ensureSkyshipState(state);
    const route = ROUTE_BY_ID[voyage.routeId];
    const goldGain = Math.round(route.baseGold * voyage.cargoMult);
    state.gold = (state.gold || 0) + goldGain;
    state.essences = state.essences || {};
    state.essences[route.essence] = (state.essences[route.essence] || 0) + 1;

    if (route.specialKind === 'seed' && state.orchard && state.orchard.seeds) {
      state.orchard.seeds.round_seed = (state.orchard.seeds.round_seed || 0) + 1;
    } else if (route.specialKind === 'spice' && state.hearthKitchen) {
      state.hearthKitchen.pantrySpices = (state.hearthKitchen.pantrySpices || 0) + 1;
    } else if (route.specialKind === 'material' && route.specialMaterialId) {
      state.materials = state.materials || {};
      state.materials[route.specialMaterialId] = (state.materials[route.specialMaterialId] || 0) + 1;
    } else if (route.specialKind === 'egg' && state.corral) {
      state.corral.eggs = (state.corral.eggs || 0) + 1;
    } else if (route.specialKind === 'jumi_shard' && state.jumiWorkshop) {
      state.jumiWorkshop.shards = (state.jumiWorkshop.shards || 0) + 1;
      state.jumiWorkshop.totalShardsFound = (state.jumiWorkshop.totalShardsFound || 0) + 1;
    } else if (route.specialKind === 'astral_bundle') {
      if (state.manaLabyrinth) {
        state.manaLabyrinth.astralPetals = (state.manaLabyrinth.astralPetals || 0) + 2;
        state.manaLabyrinth.totalPetalsEarned = (state.manaLabyrinth.totalPetalsEarned || 0) + 2;
      }
      state.spiritCoins = (state.spiritCoins || 0) + 1;
    }

    const firstChart = !sf.chartedRouteIds.includes(route.id);
    if (firstChart) sf.chartedRouteIds.push(route.id);
    sf.voyagesCompleted += 1;
    sf.totalCargoHauls += 1;

    const rewards = {
      goldGain,
      essence: route.essence,
      specialLabel: route.specialLabel,
      firstChart,
    };
    voyage.status = 'docked';
    voyage.rewards = rewards;
    voyage.log.push(`⚓ Docked safely! Cargo: +${goldGain}g, +1 ${route.essence.toUpperCase()} Essence & ${route.specialLabel}!`);
    if (Array.isArray(state.diary)) {
      state.diary.push(`⛵ Skyship Voyage (${route.icon} ${route.name}): Hauled +${goldGain}g, +1 ${route.essence.toUpperCase()} Essence & ${route.specialLabel}!`);
    }
    return rewards;
  }

  function chooseCaptainAction(state, choice) {
    const sf = ensureSkyshipState(state);
    const v = sf.activeVoyage;
    if (!v || v.status !== 'sailing') return { ok: false, reason: 'No active Skyship voyage.' };
    const route = ROUTE_BY_ID[v.routeId];
    const enc = route.encounters[v.stageIdx];
    const isBold = choice === 'bold';
    const power = _shipPowerScore(sf);

    if (isBold) {
      // Deterministic bold success scaled by ship power vs route difficulty
      const boldBonus = power >= route.difficulty + 2 ? 0.45 : 0.25;
      v.cargoMult = Number((v.cargoMult + boldBonus).toFixed(2));
      v.log.push(`⚡ Bold Maneuver (${enc.boldLabel}): Crew cheered! Cargo Mult → ${v.cargoMult.toFixed(2)}×`);
    } else {
      v.cargoMult = Number((v.cargoMult + 0.15).toFixed(2));
      v.log.push(`🧭 Steady Course (${enc.safeLabel}): Smooth sailing! Cargo Mult → ${v.cargoMult.toFixed(2)}×`);
    }

    v.stageIdx += 1;
    if (v.stageIdx >= route.encounters.length) {
      const rewards = _completeVoyage(state, v);
      return { ok: true, finished: true, voyage: v, rewards };
    }
    return { ok: true, finished: false, voyage: v };
  }

  function quickSailVoyage(state, routeId) {
    const st = startVoyage(state, routeId);
    if (!st.ok) return st;
    chooseCaptainAction(state, 'bold');
    return chooseCaptainAction(state, 'safe');
  }

  function getSkyshipBonuses(state) {
    const sf = ensureSkyshipState(state);
    const hullExtra = Math.max(0, (sf.upgrades.hull || 1) - 1);
    const sailsExtra = Math.max(0, (sf.upgrades.sails || 1) - 1);
    const cannonsExtra = Math.max(0, (sf.upgrades.cannons || 1) - 1);
    const totalUpgrades = hullExtra + sailsExtra + cannonsExtra;

    let bestRank = null;
    for (const r of ADMIRAL_RANKS) {
      if (sf.voyagesCompleted >= r.threshold) bestRank = r;
    }

    const activeVessel = VESSEL_BY_ID[sf.activeVesselId] || VESSELS[0];
    // Flagship aura activates once player has upgraded a system OR completed 1+ voyage OR commissioned a flagship
    const auraActive = totalUpgrades > 0 || sf.voyagesCompleted > 0 || sf.activeVesselId !== 'wind_sail_skiff';
    const va = auraActive ? (activeVessel.aura || {}) : {};

    const atkBonus = cannonsExtra * 1 + (bestRank ? bestRank.bonusAtk : 0) + (va.atkBonus || 0);
    const defBonus = hullExtra * 1;
    const hpBonus = hullExtra * 10 + (bestRank ? bestRank.bonusHp : 0);
    const speedBonus = Number((sailsExtra * 0.02 + (va.speedBonus || 0)).toFixed(3));
    const lootBonusPct = sailsExtra * 5 + (bestRank ? bestRank.bonusLootPct : 0) + (va.lootBonusPct || 0);
    const bossDmgPct = cannonsExtra * 4 + (bestRank ? bestRank.bossDmgPct : 0) + (va.bossDmgPct || 0);
    const stMultBonus = Number((va.stMultBonus || 0).toFixed(3));
    const instBonus = va.instBonus || 0;
    const skyBarrageStagger = cannonsExtra * 12;

    return {
      activeVessel,
      auraActive,
      rank: bestRank ? bestRank.rank : 0,
      admiralTitle: bestRank ? bestRank.title : 'Deck Cadet',
      admiralIcon: bestRank ? bestRank.icon : '⛵',
      voyagesCompleted: sf.voyagesCompleted,
      chartedCount: sf.chartedRouteIds.length,
      totalRoutes: HORIZON_ROUTES.length,
      upgrades: Object.assign({}, sf.upgrades),
      atkBonus,
      defBonus,
      hpBonus,
      speedBonus,
      lootBonusPct,
      bossDmgPct,
      stMultBonus,
      instBonus,
      skyBarrageStagger,
    };
  }

  function buildStarChartSvg(summary) {
    const s = summary || { routes: [], bonuses: { activeVessel: VESSELS[0], chartedCount: 0 } };
    const routes = s.routes || [];
    const lines = [];
    for (let i = 0; i < routes.length - 1; i++) {
      lines.push(`<line x1="${routes[i].x}" y1="${routes[i].y}" x2="${routes[i + 1].x}" y2="${routes[i + 1].y}" stroke="#c9a66b" stroke-width="2" stroke-dasharray="5 4" />`);
    }
    const nodes = routes
      .map((r) => {
        return `<g class="sky-route-node" data-route-id="${r.id}" style="cursor:pointer;">
          <circle cx="${r.x}" cy="${r.y}" r="22" fill="${r.charted ? '#fff5cf' : '#23314d'}" stroke="${r.color}" stroke-width="${r.charted ? 2.8 : 1.8}" />
          <text x="${r.x}" y="${r.y + 6}" text-anchor="middle" font-size="16">${r.icon}</text>
          <text x="${r.x}" y="${r.y + 35}" text-anchor="middle" font-size="9.2" font-weight="bold" fill="#fff5dc">${r.name.split(' ')[0]}</text>
        </g>`;
      })
      .join('');
    return `<svg viewBox="0 0 530 220" width="100%" style="display:block;border-radius:10px;border:1.5px solid #c9a66b;background:linear-gradient(180deg,#18243c 0%,#263c5e 100%);">
      <text x="265" y="24" text-anchor="middle" font-size="11" font-weight="bold" fill="#ffe9a8">🗺 FA'DIEL HORIZON STAR-CHART · FLAGSHIP: ${s.bonuses.activeVessel.icon} ${s.bonuses.activeVessel.name.toUpperCase()} · CHARTED ${s.bonuses.chartedCount}/6</text>
      ${lines.join('')}
      ${nodes}
    </svg>`;
  }

  function summarizeSkyshipFleet(state) {
    const sf = ensureSkyshipState(state);
    const bonuses = getSkyshipBonuses(state);
    const out = {
      bonuses,
      gold: (state && state.gold) || 0,
      essences: Object.assign({}, (state && state.essences) || {}),
      activeVoyage: sf.activeVoyage,
      vessels: VESSELS.map((v) =>
        Object.assign({}, v, {
          unlocked: sf.unlockedVessels.includes(v.id),
          isActive: sf.activeVesselId === v.id,
          freeUnlockReady: sf.voyagesCompleted >= v.unlockVoyages && v.unlockVoyages > 0,
        })
      ),
      upgrades: SHIP_UPGRADES.map((u) => {
        const lv = sf.upgrades[u.id] || 1;
        return Object.assign({}, u, {
          level: lv,
          nextCostGold: lv < u.maxLevel ? u.baseCostGold * lv : 0,
          isMax: lv >= u.maxLevel,
        });
      }),
      routes: HORIZON_ROUTES.map((r) =>
        Object.assign({}, r, {
          charted: sf.chartedRouteIds.includes(r.id),
        })
      ),
      ranks: ADMIRAL_RANKS.map((r) => Object.assign({}, r, { unlocked: sf.voyagesCompleted >= r.threshold })),
    };
    out.starChartSvg = buildStarChartSvg(out);
    return out;
  }

  const api = {
    VESSELS,
    VESSEL_BY_ID,
    SHIP_UPGRADES,
    UPGRADE_BY_ID,
    HORIZON_ROUTES,
    ROUTE_BY_ID,
    ADMIRAL_RANKS,
    createDefaultSkyshipState,
    ensureSkyshipState,
    unlockVessel,
    setActiveVessel,
    upgradeShipSystem,
    startVoyage,
    chooseCaptainAction,
    quickSailVoyage,
    getSkyshipBonuses,
    buildStarChartSvg,
    summarizeSkyshipFleet,
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.LOM = root.LOM || {};
    root.LOM.SkyshipFleet = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
