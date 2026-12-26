(function (root) {
  'use strict';

  /**
   * Monster Corral Evolution & Pet Colosseum for Fa'Diel Chronicles.
   * Zero-build UMD/IIFE module — Save Schema v7 compatible (additive backfill).
   *
   * - 12 Collectible Legend of Mana Monster Species (6 Elements x 2 each, seamlessly
   *   incorporating starter rabite, polter_box & land_dragon + 9 new iconic species).
   * - Anti-duplicate Elemental Egg Incubation (1 Mystery Egg + 1 Elemental Essence).
   * - 3-Stage Evolution Ladder per Species: Base (1) -> Ascended (2) -> Mythic Apex (3).
   * - 4-Tier Interactive Pet Colosseum Cups (Bronze Meadow, Silver Tide, Gold Caldera,
   *   Sovereign Mana Grand Prix) with Tactical Round-by-Round Stance Commands + Quick Resolve.
   * - Arena Medal Prize Shop + Permanent Breeder Almanac & Cup Ribbon Milestones.
   */

  const ELEMENTS = ['earth', 'fire', 'water', 'wind', 'light', 'dark'];

  const ELEMENT_COUNTERS = {
    fire: 'wind',
    wind: 'earth',
    earth: 'water',
    water: 'fire',
    light: 'dark',
    dark: 'light',
  };

  const ELEMENT_META = {
    earth: { name: 'Earth', icon: '🌿', color: '#82c91e' },
    fire: { name: 'Fire', icon: '🔥', color: '#ff6b4a' },
    water: { name: 'Water', icon: '💧', color: '#4dabf7' },
    wind: { name: 'Wind', icon: '🍃', color: '#63e6be' },
    light: { name: 'Light', icon: '☀', color: '#ffd43b' },
    dark: { name: 'Dark', icon: '☾', color: '#b197fc' },
  };

  const SPECIES_CATALOG = [
    // EARTH (2)
    {
      id: 'rabite',
      element: 'earth',
      color: '#ffda66',
      baseHp: 86,
      baseAtk: 14,
      baseDef: 6,
      baseSpd: 14,
      cheerBuff: 'Shockwave Leap (+15% Crit & Stun)',
      passiveDesc: '+4% Crit Chance & Agile Crystal Magnet',
      passive: { critBonus: 0.04, atkBonus: 1 },
      stages: [
        { stage: 1, name: 'Mochi (Rabite)', icon: '🐰', title: 'Base' },
        { stage: 2, name: 'King Mochi (Royal Rabite)', icon: '👑', title: 'Ascended' },
        { stage: 3, name: 'Sovereign Mana Rabite', icon: '🌟', title: 'Mythic Apex' },
      ],
    },
    {
      id: 'lullabud',
      element: 'earth',
      color: '#82c91e',
      baseHp: 96,
      baseAtk: 12,
      baseDef: 9,
      baseSpd: 11,
      cheerBuff: 'Soothing Pollen (+22 HP Regen Burst)',
      passiveDesc: '+0.4 HP/s Regen & +10 Max HP',
      passive: { hpRegen: 0.4, hpBonus: 10 },
      stages: [
        { stage: 1, name: 'Lullabud', icon: '🌱', title: 'Base' },
        { stage: 2, name: 'Bloomwarden Lullabud', icon: '🌺', title: 'Ascended' },
        { stage: 3, name: 'World-Tree Dryadling', icon: '🌳', title: 'Mythic Apex' },
      ],
    },
    // FIRE (2)
    {
      id: 'land_dragon',
      element: 'fire',
      color: '#e04f3e',
      baseHp: 92,
      baseAtk: 17,
      baseDef: 7,
      baseSpd: 12,
      cheerBuff: 'Solar Breath (Scorching Burn Nova)',
      passiveDesc: '+3 Hero ATK & Burn Synergy',
      passive: { atkBonus: 3 },
      stages: [
        { stage: 1, name: 'Emberling (Dragon)', icon: '🐉', title: 'Base' },
        { stage: 2, name: 'Solar Wyrm Aurelia', icon: '🔥', title: 'Ascended' },
        { stage: 3, name: 'Emperor Ignis Bahamut', icon: '☄', title: 'Mythic Apex' },
      ],
    },
    {
      id: 'mushboom',
      element: 'fire',
      color: '#ff922b',
      baseHp: 84,
      baseAtk: 16,
      baseDef: 5,
      baseSpd: 13,
      cheerBuff: 'Cinder Spore Blast (+25% Heavy DMG)',
      passiveDesc: '+2 Hero ATK & +5% ST Charge',
      passive: { atkBonus: 2, stMultBonus: 0.05 },
      stages: [
        { stage: 1, name: 'Mushboom', icon: '🍄', title: 'Base' },
        { stage: 2, name: 'Volcano Cap Mushboom', icon: '💥', title: 'Ascended' },
        { stage: 3, name: 'Pyre Mycelium Sovereign', icon: '🌋', title: 'Mythic Apex' },
      ],
    },
    // WATER (2)
    {
      id: 'sahagin',
      element: 'water',
      color: '#4dabf7',
      baseHp: 90,
      baseAtk: 15,
      baseDef: 8,
      baseSpd: 13,
      cheerBuff: 'Tidal Trident Rush (Chill & +12 ST)',
      passiveDesc: '+2 Hero DEF & +12 Max HP',
      passive: { defBonus: 2, hpBonus: 12 },
      stages: [
        { stage: 1, name: 'Sahagin', icon: '🐟', title: 'Base' },
        { stage: 2, name: 'Tideblade Sahagin', icon: '🔱', title: 'Ascended' },
        { stage: 3, name: 'Abyssal Leviathan Lancer', icon: '🌊', title: 'Mythic Apex' },
      ],
    },
    {
      id: 'siren_sprite',
      element: 'water',
      color: '#74c0fc',
      baseHp: 88,
      baseAtk: 13,
      baseDef: 8,
      baseSpd: 15,
      cheerBuff: 'Prism Bubble Aegis (+18 HP & Shield)',
      passiveDesc: '+8% ST Charge & +10 Max HP',
      passive: { stMultBonus: 0.08, hpBonus: 10 },
      stages: [
        { stage: 1, name: 'Siren Sprite', icon: '🫧', title: 'Base' },
        { stage: 2, name: 'Undine Pearl Maiden', icon: '🐚', title: 'Ascended' },
        { stage: 3, name: 'Celestial Coral Empress', icon: '💎', title: 'Mythic Apex' },
      ],
    },
    // WIND (2)
    {
      id: 'chobin_hood',
      element: 'wind',
      color: '#63e6be',
      baseHp: 82,
      baseAtk: 16,
      baseDef: 5,
      baseSpd: 17,
      cheerBuff: 'Gale Arrow Barrage (+15% Speed)',
      passiveDesc: '+5% Move Speed & +3% Crit',
      passive: { speedBonus: 0.05, critBonus: 0.03 },
      stages: [
        { stage: 1, name: 'Chobin Hood', icon: '🏹', title: 'Base' },
        { stage: 2, name: 'Tempest Marksman Chobin', icon: '🌪', title: 'Ascended' },
        { stage: 3, name: 'Sylphid Phantom Archer', icon: '⚡', title: 'Mythic Apex' },
      ],
    },
    {
      id: 'clockwork_owl',
      element: 'wind',
      color: '#72efdd',
      baseHp: 86,
      baseAtk: 15,
      baseDef: 7,
      baseSpd: 16,
      cheerBuff: 'Chrono Cyclone Dive (+20 ST Surge)',
      passiveDesc: '+10% ST Charge & +3% Speed',
      passive: { stMultBonus: 0.10, speedBonus: 0.03 },
      stages: [
        { stage: 1, name: 'Clockwork Owl', icon: '🦉', title: 'Base' },
        { stage: 2, name: 'Aether Gear Strigoi', icon: '⚙', title: 'Ascended' },
        { stage: 3, name: 'Chrono-Wing Astral Owl', icon: '🕰', title: 'Mythic Apex' },
      ],
    },
    // LIGHT (2)
    {
      id: 'polter_box',
      element: 'light',
      color: '#d98a36',
      baseHp: 94,
      baseAtk: 14,
      baseDef: 9,
      baseSpd: 11,
      cheerBuff: 'Golden Jackpot Chomp (+20g & +15% Loot)',
      passiveDesc: '+12% Loot Bonus & +2 DEF',
      passive: { lootBonusPct: 12, defBonus: 2 },
      stages: [
        { stage: 1, name: 'Mimic (Polter Box)', icon: '📦', title: 'Base' },
        { stage: 2, name: 'Gilded Emperor Chest', icon: '💎', title: 'Ascended' },
        { stage: 3, name: 'Vault of Eternity Mimic', icon: '👑', title: 'Mythic Apex' },
      ],
    },
    {
      id: 'starlight_kirin',
      element: 'light',
      color: '#ffe066',
      baseHp: 90,
      baseAtk: 17,
      baseDef: 7,
      baseSpd: 16,
      cheerBuff: 'Radiant Horn Beam (+20% Crit & Heal)',
      passiveDesc: '+5% Crit Chance & +2 Hero ATK',
      passive: { critBonus: 0.05, atkBonus: 2 },
      stages: [
        { stage: 1, name: 'Starlight Kirin', icon: '🦄', title: 'Base' },
        { stage: 2, name: 'Lumina Dawn Kirin', icon: '☀', title: 'Ascended' },
        { stage: 3, name: 'Astral Halo Sovereign', icon: '✨', title: 'Mythic Apex' },
      ],
    },
    // DARK (2)
    {
      id: 'shadow_zero',
      element: 'dark',
      color: '#9775fa',
      baseHp: 84,
      baseAtk: 18,
      baseDef: 5,
      baseSpd: 17,
      cheerBuff: 'Phantom Eclipse Slash (Lifesteal Burst)',
      passiveDesc: '+3 Hero ATK & +3% Crit Chance',
      passive: { atkBonus: 3, critBonus: 0.03 },
      stages: [
        { stage: 1, name: 'Shadow Zero', icon: '🦇', title: 'Base' },
        { stage: 2, name: 'Nightblade Zero-II', icon: '🌙', title: 'Ascended' },
        { stage: 3, name: 'Abyssal Eclipse Phantom', icon: '🌑', title: 'Mythic Apex' },
      ],
    },
    {
      id: 'imp_trickster',
      element: 'dark',
      color: '#b197fc',
      baseHp: 86,
      baseAtk: 16,
      baseDef: 6,
      baseSpd: 15,
      cheerBuff: 'Hex Spark Barrage (Boss Stagger +35)',
      passiveDesc: '+2 Hero ATK & +10% Companion DMG',
      passive: { atkBonus: 2, companionDmgPct: 10 },
      stages: [
        { stage: 1, name: 'Imp Trickster', icon: '😈', title: 'Base' },
        { stage: 2, name: 'Hexmaster Imp', icon: '🔮', title: 'Ascended' },
        { stage: 3, name: 'Nether Jester Archon', icon: '🃏', title: 'Mythic Apex' },
      ],
    },
  ];

  const SPECIES_BY_ID = Object.fromEntries(SPECIES_CATALOG.map((s) => [s.id, s]));

  const STAGE_MULT = {
    1: { hp: 1.0, atk: 1.0, combatMult: 1.0, passiveMult: 1.0, label: 'Stage 1 · Base' },
    2: { hp: 1.28, atk: 1.25, combatMult: 1.35, passiveMult: 1.5, label: 'Stage 2 · Ascended' },
    3: { hp: 1.62, atk: 1.58, combatMult: 1.75, passiveMult: 2.0, label: 'Stage 3 · Mythic Apex' },
  };

  const COLOSSEUM_CUPS = [
    {
      id: 'bronze_meadow',
      name: 'Bronze Meadow Cup',
      icon: '🥉',
      ribbonName: 'Meadow Champion Ribbon',
      color: '#d99b52',
      recLevel: 1,
      medalReward: 4,
      goldReward: 85,
      xpReward: 45,
      opponents: [
        { speciesId: 'lullabud', stage: 1, level: 1, title: 'Dewdrop Rookie' },
        { speciesId: 'chobin_hood', stage: 1, level: 2, title: 'Breeze Scout' },
        { speciesId: 'rabite', stage: 2, level: 3, title: 'Meadow Crown Holder' },
      ],
    },
    {
      id: 'silver_tide',
      name: 'Silver Tide Cup',
      icon: '🥈',
      ribbonName: 'Tidebreaker Ribbon',
      color: '#74c0fc',
      recLevel: 4,
      medalReward: 7,
      goldReward: 155,
      xpReward: 75,
      opponents: [
        { speciesId: 'sahagin', stage: 1, level: 4, title: 'Harbor Duelist' },
        { speciesId: 'siren_sprite', stage: 2, level: 5, title: 'Pearl Harmonist' },
        { speciesId: 'polter_box', stage: 2, level: 6, title: 'Gilded Vault Guard' },
      ],
    },
    {
      id: 'gold_caldera',
      name: 'Gold Caldera Cup',
      icon: '🥇',
      ribbonName: 'Caldera Sovereign Ribbon',
      color: '#ffd43b',
      recLevel: 7,
      medalReward: 11,
      goldReward: 265,
      xpReward: 110,
      opponents: [
        { speciesId: 'mushboom', stage: 2, level: 7, title: 'Cinder Detonator' },
        { speciesId: 'shadow_zero', stage: 2, level: 8, title: 'Eclipse Striker' },
        { speciesId: 'land_dragon', stage: 3, level: 9, title: 'Caldera Apex Wyrm' },
      ],
    },
    {
      id: 'sovereign_mana',
      name: 'Sovereign Mana Grand Prix',
      icon: '👑',
      ribbonName: 'Grand Prix Mana Crown',
      color: '#ff6ec7',
      recLevel: 10,
      medalReward: 16,
      goldReward: 420,
      xpReward: 160,
      opponents: [
        { speciesId: 'clockwork_owl', stage: 3, level: 10, title: 'Chrono Tactician' },
        { speciesId: 'imp_trickster', stage: 3, level: 11, title: 'Nether Grandmaster' },
        { speciesId: 'starlight_kirin', stage: 3, level: 12, title: 'Astral Colosseum Champion' },
      ],
    },
  ];

  const CUP_BY_ID = Object.fromEntries(COLOSSEUM_CUPS.map((c) => [c.id, c]));

  const BREEDER_MILESTONES = [
    { threshold: 4, id: 'breeder_4', title: 'Corral Caretaker', icon: '🐾', bonusAtk: 1, bonusHp: 10, bonusCrit: 0.02, desc: 'Hatch 4 unique Species: +1 ATK, +10 Max HP & +2% Crit.' },
    { threshold: 8, id: 'breeder_8', title: 'Fa\'Diel Beastmaster', icon: '🦁', bonusAtk: 2, bonusHp: 25, bonusCrit: 0.04, desc: 'Hatch 8 unique Species: +2 ATK, +25 Max HP & +4% Crit.' },
    { threshold: 12, id: 'breeder_12', title: 'Sovereign Mana Breeder', icon: '👑', bonusAtk: 4, bonusHp: 45, bonusCrit: 0.07, desc: 'Hatch all 12 Species: +4 ATK, +45 Max HP & +7% Crit.' },
  ];

  const PRIZE_SHOP_STOCK = [
    { id: 'pc_mystery_egg', name: 'Mystery Monster Egg', icon: '🥚', costMedals: 4, kind: 'egg', qty: 1, desc: '+1 Mystery Monster Egg for Elemental Incubation.' },
    { id: 'pc_star_treat', name: 'Starlight Pet Treat', icon: '🍖', costMedals: 3, kind: 'treat', xp: 65, desc: '+65 Pet XP & +1 Bond Heart for your active Pet!' },
    { id: 'pc_essence_pack', name: '6-Element Essence Pack', icon: '✨', costMedals: 5, kind: 'essence_pack', qty: 1, desc: '+1 of all 6 Elemental Essences for Incubation & Evolution.' },
    { id: 'pc_spirit_coin', name: 'Spirit Coin', icon: '🪙', costMedals: 6, kind: 'spirit_coin', qty: 1, desc: '+1 Spirit Coin for Mythic Stage-3 Evolution or Sanctuary.' },
    { id: 'pc_jumi_shard', name: 'Raw Jumi Shard', icon: '💎', costMedals: 5, kind: 'jumi_shard', qty: 1, desc: '+1 Raw Jumi Shard for the Jumi Gem-Core Workshop.' },
  ];

  function createDefaultPetColosseumState() {
    return {
      speciesStages: { rabite: 1 },
      cupRibbons: [],
      arenaMedals: 0,
      lifetimeMedals: 0,
      cupsWon: 0,
      totalDuelsWon: 0,
      shopPurchases: 0,
      activeMatch: null,
    };
  }

  function ensurePetColosseumState(state) {
    if (!state || typeof state !== 'object') return createDefaultPetColosseumState();
    const def = createDefaultPetColosseumState();
    if (!state.petColosseum || typeof state.petColosseum !== 'object') {
      state.petColosseum = def;
    }
    const pc = state.petColosseum;
    if (!pc.speciesStages || typeof pc.speciesStages !== 'object') pc.speciesStages = { rabite: 1 };
    // Sync any already-unlocked species from state.corral into speciesStages
    const corral = state.corral || {};
    const unlocked = Array.isArray(corral.unlockedSpecies) ? corral.unlockedSpecies : ['rabite'];
    for (const sid of unlocked) {
      if (SPECIES_BY_ID[sid]) {
        const cur = pc.speciesStages[sid] || 1;
        pc.speciesStages[sid] = Math.max(1, Math.min(3, corral.evolved && corral.activeSpecies === sid ? Math.max(2, cur) : cur));
      }
    }
    if (!pc.speciesStages.rabite) pc.speciesStages.rabite = 1;
    if (!Array.isArray(pc.cupRibbons)) pc.cupRibbons = [];
    pc.cupRibbons = Array.from(new Set(pc.cupRibbons.filter((id) => Boolean(CUP_BY_ID[id]))));
    if (typeof pc.arenaMedals !== 'number' || !Number.isFinite(pc.arenaMedals) || pc.arenaMedals < 0) pc.arenaMedals = 0;
    if (typeof pc.lifetimeMedals !== 'number' || !Number.isFinite(pc.lifetimeMedals) || pc.lifetimeMedals < pc.arenaMedals) pc.lifetimeMedals = pc.arenaMedals;
    if (typeof pc.cupsWon !== 'number' || !Number.isFinite(pc.cupsWon)) pc.cupsWon = 0;
    if (typeof pc.totalDuelsWon !== 'number' || !Number.isFinite(pc.totalDuelsWon)) pc.totalDuelsWon = 0;
    if (typeof pc.shopPurchases !== 'number' || !Number.isFinite(pc.shopPurchases)) pc.shopPurchases = 0;
    if (pc.activeMatch && typeof pc.activeMatch !== 'object') pc.activeMatch = null;
    return pc;
  }

  function getSpeciesStage(state, speciesId) {
    const pc = ensurePetColosseumState(state);
    return Math.max(0, Math.min(3, pc.speciesStages[speciesId] || 0));
  }

  function getSpeciesDisplay(speciesId, stage) {
    const sp = SPECIES_BY_ID[speciesId] || SPECIES_BY_ID.rabite;
    const st = Math.max(1, Math.min(3, stage || 1));
    const meta = sp.stages[st - 1] || sp.stages[0];
    return {
      id: sp.id,
      element: sp.element,
      color: sp.color,
      stage: st,
      name: meta.name,
      icon: meta.icon,
      stageTitle: meta.title,
      cheerBuff: sp.cheerBuff,
      passiveDesc: sp.passiveDesc,
    };
  }

  function computePetArenaStats(speciesId, stage, level, bond, personality) {
    const sp = SPECIES_BY_ID[speciesId] || SPECIES_BY_ID.rabite;
    const sm = STAGE_MULT[Math.max(1, Math.min(3, stage || 1))] || STAGE_MULT[1];
    const lv = Math.max(1, level || 1);
    const bd = Math.max(1, Math.min(5, bond || 1));
    const p = personality || {};
    const hp = Math.round((sp.baseHp + (lv - 1) * 11 + (p.protective || 0) * 3) * sm.hp);
    const atk = Math.round((sp.baseAtk + (lv - 1) * 2.4 + (bd - 1) * 1.5 + (p.aggressive || 0) * 0.8) * sm.atk);
    const def = Math.round((sp.baseDef + (lv - 1) * 1.1 + (p.protective || 0) * 0.6) * (1 + (stage - 1) * 0.18));
    const spd = Math.round(sp.baseSpd + (lv - 1) * 0.7 + (p.lucky || 0) * 0.5 + (stage - 1) * 2);
    return { maxHp: hp, hp, atk, def, spd };
  }

  function _grantPetXp(state, xpAmount, bondDelta) {
    if (!state.corral) return;
    state.corral.petXp = (state.corral.petXp || 0) + (xpAmount || 0);
    while (state.corral.petXp >= (state.corral.petLevel || 1) * 45) {
      state.corral.petXp -= (state.corral.petLevel || 1) * 45;
      state.corral.petLevel = (state.corral.petLevel || 1) + 1;
    }
    if (bondDelta) {
      state.corral.petBond = Math.min(5, (state.corral.petBond || 1) + bondDelta);
    }
  }

  function incubateElementalEgg(state, element) {
    const pc = ensurePetColosseumState(state);
    if (!ELEMENT_META[element]) return { ok: false, reason: 'Invalid element for incubation.' };
    if (!state.corral || (state.corral.eggs || 0) < 1) {
      return { ok: false, reason: 'Need 1 🥚 Mystery Monster Egg!' };
    }
    if (!state.essences || (state.essences[element] || 0) < 1) {
      return { ok: false, reason: `Need 1 ${ELEMENT_META[element].icon} ${ELEMENT_META[element].name} Essence!` };
    }
    state.corral.eggs -= 1;
    state.essences[element] -= 1;

    const pool = SPECIES_CATALOG.filter((s) => s.element === element);
    const unowned = pool.filter((s) => !(pc.speciesStages[s.id] >= 1));

    if (unowned.length > 0) {
      const hatched = unowned[0];
      pc.speciesStages[hatched.id] = 1;
      if (!Array.isArray(state.corral.unlockedSpecies)) state.corral.unlockedSpecies = ['rabite'];
      if (!state.corral.unlockedSpecies.includes(hatched.id)) {
        state.corral.unlockedSpecies.push(hatched.id);
      }
      state.corral.activeSpecies = hatched.id;
      state.corral.evolved = false;
      const disp = getSpeciesDisplay(hatched.id, 1);
      if (Array.isArray(state.diary)) {
        state.diary.push(`🥚 Elemental Incubation (${ELEMENT_META[element].icon} ${ELEMENT_META[element].name}): Hatched new species ${disp.icon} ${disp.name}!`);
      }
      return { ok: true, isNew: true, species: hatched, display: disp };
    }

    // Duplicate hatch reward: +40 Pet XP, +1 Bond Heart, +2 Arena Medals
    _grantPetXp(state, 40, 1);
    pc.arenaMedals += 2;
    pc.lifetimeMedals += 2;
    if (Array.isArray(state.diary)) {
      state.diary.push(`🥚 Elemental Incubation (${ELEMENT_META[element].icon} ${ELEMENT_META[element].name}): Duplicate resonance! +40 Pet XP, +1 Bond Heart & +2 🏅 Arena Medals!`);
    }
    return { ok: true, isNew: false, xpGained: 40, medalsGained: 2, element };
  }

  function setActiveCorralSpecies(state, speciesId) {
    const pc = ensurePetColosseumState(state);
    if (!SPECIES_BY_ID[speciesId] || !(pc.speciesStages[speciesId] >= 1)) {
      return { ok: false, reason: 'Species not yet hatched.' };
    }
    state.corral = state.corral || {};
    state.corral.activeSpecies = speciesId;
    state.corral.evolved = pc.speciesStages[speciesId] >= 2;
    return { ok: true, speciesId, stage: pc.speciesStages[speciesId] };
  }

  function evolveSpecies(state, speciesId) {
    const pc = ensurePetColosseumState(state);
    const sp = SPECIES_BY_ID[speciesId];
    if (!sp) return { ok: false, reason: 'Unknown monster species.' };
    const curStage = pc.speciesStages[speciesId] || 0;
    if (curStage < 1) return { ok: false, reason: 'Hatch this species before evolving it.' };
    if (curStage >= 3) return { ok: false, reason: 'Already at Stage 3 · Mythic Apex!' };

    const petLv = (state.corral && state.corral.petLevel) || 1;
    if (curStage === 1) {
      if (petLv < 3) return { ok: false, reason: `Requires Pet Lv.3 (currently Lv.${petLv}).` };
      const essHave = (state.essences && state.essences[sp.element]) || 0;
      if (essHave < 2) {
        return { ok: false, reason: `Requires 2 ${ELEMENT_META[sp.element].icon} ${ELEMENT_META[sp.element].name} Essences (have ${essHave}).` };
      }
      state.essences[sp.element] -= 2;
      pc.speciesStages[speciesId] = 2;
    } else {
      // Stage 2 -> Stage 3 (Mythic Apex): Pet Lv.6 + (1 Spirit Coin OR at least 1 Colosseum Cup Ribbon)
      if (petLv < 6) return { ok: false, reason: `Requires Pet Lv.6 for Mythic Apex (currently Lv.${petLv}).` };
      const hasRibbon = pc.cupRibbons.length > 0;
      const coins = state.spiritCoins || 0;
      if (!hasRibbon && coins < 1) {
        return { ok: false, reason: 'Requires 1 ✨ Spirit Coin OR any Pet Colosseum Cup Ribbon!' };
      }
      if (!hasRibbon) {
        state.spiritCoins = coins - 1;
      }
      pc.speciesStages[speciesId] = 3;
    }

    if (state.corral && state.corral.activeSpecies === speciesId) {
      state.corral.evolved = pc.speciesStages[speciesId] >= 2;
    }
    const disp = getSpeciesDisplay(speciesId, pc.speciesStages[speciesId]);
    if (Array.isArray(state.diary)) {
      state.diary.push(`✨ MONSTER EVOLUTION: ${disp.icon} ${disp.name} ascended to Stage ${disp.stage} (${disp.stageTitle})!`);
    }
    return { ok: true, speciesId, newStage: pc.speciesStages[speciesId], display: disp };
  }

  function _elementMult(atkEl, defEl) {
    if (ELEMENT_COUNTERS[atkEl] === defEl) return 1.3;
    if (ELEMENT_COUNTERS[defEl] === atkEl) return 0.82;
    return 1.0;
  }

  function startColosseumCup(state, cupId) {
    const pc = ensurePetColosseumState(state);
    const cup = CUP_BY_ID[cupId];
    if (!cup) return { ok: false, reason: 'Unknown Colosseum Cup.' };
    const sid = (state.corral && state.corral.activeSpecies) || 'rabite';
    const stage = Math.max(1, pc.speciesStages[sid] || 1);
    const lv = (state.corral && state.corral.petLevel) || 1;
    const bond = (state.corral && state.corral.petBond) || 1;
    const pStats = computePetArenaStats(sid, stage, lv, bond, state.corral && state.corral.personality);
    const pDisp = getSpeciesDisplay(sid, stage);

    const opp0 = cup.opponents[0];
    const oStats = computePetArenaStats(opp0.speciesId, opp0.stage, opp0.level, Math.min(5, opp0.stage + 1), null);
    const oDisp = getSpeciesDisplay(opp0.speciesId, opp0.stage);

    pc.activeMatch = {
      cupId: cup.id,
      roundIdx: 0,
      turn: 1,
      cheerCd: 0,
      status: 'fighting',
      player: {
        speciesId: sid,
        stage,
        name: (state.corral && state.corral.customPetName) || pDisp.name,
        icon: pDisp.icon,
        element: pDisp.element,
        maxHp: pStats.maxHp,
        hp: pStats.maxHp,
        atk: pStats.atk,
        def: pStats.def,
        spd: pStats.spd,
      },
      opponent: {
        speciesId: opp0.speciesId,
        stage: opp0.stage,
        level: opp0.level,
        title: opp0.title,
        name: oDisp.name,
        icon: oDisp.icon,
        element: oDisp.element,
        maxHp: oStats.maxHp,
        hp: oStats.maxHp,
        atk: oStats.atk,
        def: oStats.def,
        spd: oStats.spd,
      },
      log: [`🏟 ${cup.icon} ${cup.name} Round 1/3: ${pDisp.icon} ${pDisp.name} vs ${oDisp.icon} ${oDisp.name} (${opp0.title})!`],
    };
    return { ok: true, match: pc.activeMatch };
  }

  function _awardCupVictory(state, cup) {
    const pc = ensurePetColosseumState(state);
    const firstRibbon = !pc.cupRibbons.includes(cup.id);
    if (firstRibbon) pc.cupRibbons.push(cup.id);
    const bonusMedals = firstRibbon ? 3 : 0;
    const medalsEarned = cup.medalReward + bonusMedals;
    pc.arenaMedals += medalsEarned;
    pc.lifetimeMedals += medalsEarned;
    pc.cupsWon += 1;
    state.gold = (state.gold || 0) + cup.goldReward;
    _grantPetXp(state, cup.xpReward, firstRibbon ? 1 : 0);
    if (Array.isArray(state.diary)) {
      state.diary.push(
        `🏆 PET COLOSSEUM CHAMPION: Won ${cup.icon} ${cup.name}! +${medalsEarned} 🏅 Arena Medals & +${cup.goldReward}g${firstRibbon ? ` + 🎀 ${cup.ribbonName}!` : ''}`
      );
    }
    return { firstRibbon, medalsEarned, goldEarned: cup.goldReward, xpEarned: cup.xpReward };
  }

  function stepColosseumTurn(state, stance) {
    const pc = ensurePetColosseumState(state);
    const m = pc.activeMatch;
    if (!m || m.status !== 'fighting') return { ok: false, reason: 'No active Colosseum duel.' };
    const cup = CUP_BY_ID[m.cupId];
    const cmd = stance === 'guard' || stance === 'cheer' ? stance : 'assault';
    if (cmd === 'cheer' && m.cheerCd > 0) {
      return { ok: false, reason: `Cheer Burst recharging (${m.cheerCd} turn left).` };
    }

    const p = m.player;
    const o = m.opponent;
    const elMultP = _elementMult(p.element, o.element);
    const elMultO = _elementMult(o.element, p.element);

    let pDmg = 0;
    let guardFactor = 1.0;
    if (cmd === 'assault') {
      pDmg = Math.max(4, Math.round((p.atk * 1.18 - o.def * 0.45) * elMultP));
    } else if (cmd === 'guard') {
      pDmg = Math.max(3, Math.round((p.atk * 0.68 - o.def * 0.35) * elMultP));
      guardFactor = 0.45;
      const heal = Math.round(p.maxHp * 0.14);
      p.hp = Math.min(p.maxHp, p.hp + heal);
      m.log.push(`🛡 ${p.name} braced in Guardian Stance (+${heal} HP & counter)!`);
    } else {
      // Cheer Burst: 1.55x Elemental Signature strike, 2-turn cooldown
      pDmg = Math.max(8, Math.round((p.atk * 1.55 - o.def * 0.3) * Math.max(1.1, elMultP)));
      m.cheerCd = 2;
      m.log.push(`🐾✨ ${p.name} unleashed CHEER BURST!`);
    }
    if (cmd !== 'cheer' && m.cheerCd > 0) m.cheerCd -= 1;

    o.hp = Math.max(0, o.hp - pDmg);
    m.log.push(`T${m.turn}: ${p.icon} ${p.name} dealt ${pDmg} DMG${elMultP > 1 ? ' (★ SUPER!)' : ''} → ${o.name} (${o.hp}/${o.maxHp} HP)`);

    // Check round victory
    if (o.hp <= 0) {
      pc.totalDuelsWon += 1;
      if (m.roundIdx + 1 >= cup.opponents.length) {
        m.status = 'victory';
        const rewards = _awardCupVictory(state, cup);
        m.rewards = rewards;
        m.log.push(`🏆 CHAMPION! ${p.name} swept ${cup.name}! (+${rewards.medalsEarned} 🏅 Medals, +${rewards.goldEarned}g)`);
        return { ok: true, finished: true, victory: true, match: m, rewards };
      }
      // Advance to next opponent with 35% recovery
      m.roundIdx += 1;
      m.turn = 1;
      m.cheerCd = 0;
      const recov = Math.round(p.maxHp * 0.35);
      p.hp = Math.min(p.maxHp, p.hp + recov);
      const nextOpp = cup.opponents[m.roundIdx];
      const oStats = computePetArenaStats(nextOpp.speciesId, nextOpp.stage, nextOpp.level, Math.min(5, nextOpp.stage + 1), null);
      const oDisp = getSpeciesDisplay(nextOpp.speciesId, nextOpp.stage);
      m.opponent = {
        speciesId: nextOpp.speciesId,
        stage: nextOpp.stage,
        level: nextOpp.level,
        title: nextOpp.title,
        name: oDisp.name,
        icon: oDisp.icon,
        element: oDisp.element,
        maxHp: oStats.maxHp,
        hp: oStats.maxHp,
        atk: oStats.atk,
        def: oStats.def,
        spd: oStats.spd,
      };
      m.log.push(`✨ Round ${m.roundIdx + 1}/3 (+${recov} HP recovered): Next Challenger ${oDisp.icon} ${oDisp.name} (${nextOpp.title})!`);
      return { ok: true, finished: false, roundCleared: true, match: m };
    }

    // Opponent counterattack
    const oppUseSpecial = m.turn % 3 === 0;
    const rawOppDmg = (o.atk * (oppUseSpecial ? 1.25 : 0.98) - p.def * 0.48) * elMultO * guardFactor;
    const oDmg = Math.max(2, Math.round(rawOppDmg));
    p.hp = Math.max(0, p.hp - oDmg);
    m.log.push(`T${m.turn}: ${o.icon} ${o.name} ${oppUseSpecial ? 'charged Special' : 'struck'} for ${oDmg} DMG → ${p.name} (${p.hp}/${p.maxHp} HP)`);

    if (p.hp <= 0) {
      m.status = 'defeat';
      pc.arenaMedals += 1;
      pc.lifetimeMedals += 1;
      _grantPetXp(state, 15, 0);
      m.log.push(`💫 ${p.name} fell in Round ${m.roundIdx + 1}/3 — earned +1 🏅 Consolation Medal & +15 Pet XP!`);
      return { ok: true, finished: true, victory: false, match: m };
    }

    m.turn += 1;
    if (m.log.length > 18) m.log = m.log.slice(-18);
    return { ok: true, finished: false, match: m };
  }

  function quickResolveColosseumCup(state, cupId) {
    const start = startColosseumCup(state, cupId);
    if (!start.ok) return start;
    const pc = ensurePetColosseumState(state);
    let safety = 60;
    let last = null;
    while (pc.activeMatch && pc.activeMatch.status === 'fighting' && safety-- > 0) {
      const m = pc.activeMatch;
      const lowHp = m.player.hp < m.player.maxHp * 0.42;
      const cmd = lowHp ? 'guard' : m.cheerCd === 0 ? 'cheer' : 'assault';
      last = stepColosseumTurn(state, cmd);
    }
    return last || { ok: true, finished: true, victory: pc.activeMatch && pc.activeMatch.status === 'victory', match: pc.activeMatch };
  }

  function buyPrizeShopItem(state, itemId) {
    const pc = ensurePetColosseumState(state);
    const item = PRIZE_SHOP_STOCK.find((it) => it.id === itemId);
    if (!item) return { ok: false, reason: 'Unknown Prize Shop item.' };
    if (pc.arenaMedals < item.costMedals) {
      return { ok: false, reason: `Need ${item.costMedals} 🏅 Arena Medals (have ${pc.arenaMedals}).` };
    }
    pc.arenaMedals -= item.costMedals;
    pc.shopPurchases += 1;

    if (item.kind === 'egg') {
      state.corral = state.corral || {};
      state.corral.eggs = (state.corral.eggs || 0) + item.qty;
    } else if (item.kind === 'treat') {
      _grantPetXp(state, item.xp || 65, 1);
    } else if (item.kind === 'essence_pack') {
      state.essences = state.essences || {};
      for (const el of ELEMENTS) state.essences[el] = (state.essences[el] || 0) + item.qty;
    } else if (item.kind === 'spirit_coin') {
      state.spiritCoins = (state.spiritCoins || 0) + item.qty;
    } else if (item.kind === 'jumi_shard') {
      if (state.jumiWorkshop) {
        state.jumiWorkshop.shards = (state.jumiWorkshop.shards || 0) + item.qty;
        state.jumiWorkshop.totalShardsFound = (state.jumiWorkshop.totalShardsFound || 0) + item.qty;
      }
    }

    if (Array.isArray(state.diary)) {
      state.diary.push(`🏅 Pet Colosseum Prize Shop: Exchanged ${item.costMedals} Medals for ${item.icon} ${item.name}!`);
    }
    return { ok: true, item, medalsRemaining: pc.arenaMedals };
  }

  function getPetColosseumBonuses(state) {
    const pc = ensurePetColosseumState(state);
    const hatchedIds = Object.keys(pc.speciesStages).filter((id) => SPECIES_BY_ID[id] && pc.speciesStages[id] >= 1);
    const hatchedCount = hatchedIds.length;
    const ribbonCount = pc.cupRibbons.length;

    // Breeder Almanac highest reached milestone
    let milestoneAtk = 0;
    let milestoneHp = 0;
    let milestoneCrit = 0;
    let breederTitle = 'Apprentice Breeder';
    for (const ms of BREEDER_MILESTONES) {
      if (hatchedCount >= ms.threshold) {
        milestoneAtk = ms.bonusAtk;
        milestoneHp = ms.bonusHp;
        milestoneCrit = ms.bonusCrit;
        breederTitle = ms.title;
      }
    }

    // Cup Ribbon permanent bonuses (+1 ATK, +10 HP, +8% Companion DMG per unique Cup Ribbon)
    const ribbonAtk = ribbonCount * 1;
    const ribbonHp = ribbonCount * 10;
    const ribbonCompDmgPct = ribbonCount * 8;
    const grandCrown = ribbonCount >= COLOSSEUM_CUPS.length;

    // Active Pet species passive scaled by Evolution Stage (1.0x / 1.5x / 2.0x)
    const activeId = (state.corral && state.corral.activeSpecies) || 'rabite';
    const activeStage = Math.max(1, pc.speciesStages[activeId] || 1);
    const activeSp = SPECIES_BY_ID[activeId] || SPECIES_BY_ID.rabite;
    const sm = STAGE_MULT[activeStage] || STAGE_MULT[1];
    const pa = activeSp.passive || {};

    const activeAtk = Math.round((pa.atkBonus || 0) * sm.passiveMult);
    const activeDef = Math.round((pa.defBonus || 0) * sm.passiveMult);
    const activeHp = Math.round((pa.hpBonus || 0) * sm.passiveMult);
    const activeCrit = Number(((pa.critBonus || 0) * sm.passiveMult).toFixed(3));
    const activeStMult = Number(((pa.stMultBonus || 0) * sm.passiveMult).toFixed(3));
    const activeSpeed = Number(((pa.speedBonus || 0) * sm.passiveMult).toFixed(3));
    const activeLoot = Math.round((pa.lootBonusPct || 0) * sm.passiveMult);
    const activeRegen = Number(((pa.hpRegen || 0) * sm.passiveMult).toFixed(2));
    const activeCompDmgPct = Math.round((pa.companionDmgPct || 0) * sm.passiveMult);

    const disp = getSpeciesDisplay(activeId, activeStage);
    return {
      hatchedCount,
      totalSpecies: SPECIES_CATALOG.length,
      ribbonCount,
      totalCups: COLOSSEUM_CUPS.length,
      grandCrown,
      breederTitle,
      arenaMedals: pc.arenaMedals,
      lifetimeMedals: pc.lifetimeMedals,
      activePet: {
        id: activeId,
        stage: activeStage,
        name: disp.name,
        icon: disp.icon,
        element: disp.element,
        color: disp.color,
        stageTitle: disp.stageTitle,
        combatMult: sm.combatMult,
        cheerPowerMult: Number((1 + (activeStage - 1) * 0.25 + (grandCrown ? 0.15 : 0)).toFixed(2)),
      },
      bonusAtk: milestoneAtk + ribbonAtk + activeAtk,
      bonusDef: activeDef,
      bonusHp: milestoneHp + ribbonHp + activeHp,
      bonusCrit: Number((milestoneCrit + activeCrit).toFixed(3)),
      bonusStMult: activeStMult,
      bonusSpeed: activeSpeed,
      bonusLootPct: activeLoot,
      bonusHpRegen: activeRegen,
      companionDmgMult: Number((sm.combatMult * (1 + (ribbonCompDmgPct + activeCompDmgPct) / 100)).toFixed(2)),
    };
  }

  function summarizePetColosseum(state) {
    const pc = ensurePetColosseumState(state);
    const bonuses = getPetColosseumBonuses(state);
    const activeId = (state.corral && state.corral.activeSpecies) || 'rabite';
    return {
      bonuses,
      petLevel: (state.corral && state.corral.petLevel) || 1,
      petXp: (state.corral && state.corral.petXp) || 0,
      petBond: (state.corral && state.corral.petBond) || 1,
      eggs: (state.corral && state.corral.eggs) || 0,
      essences: Object.assign({}, state.essences || {}),
      spiritCoins: state.spiritCoins || 0,
      activeSpeciesId: activeId,
      cupsWon: pc.cupsWon,
      totalDuelsWon: pc.totalDuelsWon,
      activeMatch: pc.activeMatch,
      elements: ELEMENTS.map((el) => Object.assign({ id: el }, ELEMENT_META[el], {
        owned: SPECIES_CATALOG.filter((s) => s.element === el && (pc.speciesStages[s.id] || 0) >= 1).length,
        total: SPECIES_CATALOG.filter((s) => s.element === el).length,
        essenceCount: (state.essences && state.essences[el]) || 0,
      })),
      species: SPECIES_CATALOG.map((s) => {
        const st = pc.speciesStages[s.id] || 0;
        const disp = getSpeciesDisplay(s.id, Math.max(1, st));
        return Object.assign({}, s, {
          stage: st,
          owned: st >= 1,
          isActive: activeId === s.id,
          display: disp,
          elementMeta: ELEMENT_META[s.element],
        });
      }),
      cups: COLOSSEUM_CUPS.map((c) => Object.assign({}, c, { won: pc.cupRibbons.includes(c.id) })),
      milestones: BREEDER_MILESTONES.map((m) => Object.assign({}, m, { unlocked: bonuses.hatchedCount >= m.threshold })),
      prizeShop: PRIZE_SHOP_STOCK,
    };
  }

  const api = {
    ELEMENTS,
    ELEMENT_COUNTERS,
    ELEMENT_META,
    SPECIES_CATALOG,
    SPECIES_BY_ID,
    STAGE_MULT,
    COLOSSEUM_CUPS,
    CUP_BY_ID,
    BREEDER_MILESTONES,
    PRIZE_SHOP_STOCK,
    createDefaultPetColosseumState,
    ensurePetColosseumState,
    getSpeciesStage,
    getSpeciesDisplay,
    computePetArenaStats,
    incubateElementalEgg,
    setActiveCorralSpecies,
    evolveSpecies,
    startColosseumCup,
    stepColosseumTurn,
    quickResolveColosseumCup,
    buyPrizeShopItem,
    getPetColosseumBonuses,
    summarizePetColosseum,
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.LOM = root.LOM || {};
    root.LOM.PetColosseum = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
