/**
 * Fa'Diel Chronicles — Grand Saga Expansion Catalog.
 * Expands the game from 12 Lands / 11 Quests / 3 Arcs / 16 Enemies to:
 *   - 24 Artifacts & Lands
 *   - 30 Episodic Fairytale Quests (19 new!)
 *   - 6 Story Arcs (3 new!) & 6 Resonance/Mana-Gated Secret Encounters
 *   - 11 World Resonances (6 new!)
 *   - 33 Enemy & Boss Types (12 new regular enemies + 5 new Multi-Phase Bosses!)
 *   - 8-Boss Mythic Coliseum Gauntlet ('mythic_boss_rush')
 *
 * Pure zero-build UMD/IIFE module merged into Schemas, WeaponStyles & StoryArcs.
 */
(function (root) {
  'use strict';

  const SAGA_ARTIFACTS = {
    silver_lantern: {
      id: 'silver_lantern',
      name: 'Silver Lantern',
      landName: 'Fieg Snowfields',
      landType: 'dungeon',
      icon: '❄',
      iconImg: 'assets/icons/artifact_sunken_bell.jpg',
      primaryElement: 'water',
      baseMana: { earth: 0, fire: 0, water: 3, wind: 2, light: 2, dark: 0 },
      radiation: { water: 2, wind: 1, light: 1 },
      encounterId: 'fieg_snowfields_pass',
      bgImage: 'assets/backgrounds/fieg_snowfields.jpg',
      palette: { sky: '#dceeff', washA: '#7ea8d1', washB: '#c8e4ff', ground: '#8fa9be' },
      flavor: 'A frost-rimmed lantern whose pale flame never melts the drifting snow.',
    },
    obsidian_key: {
      id: 'obsidian_key',
      name: 'Obsidian Key',
      landName: 'Ulkan Mines',
      landType: 'dungeon',
      icon: '⛏',
      iconImg: 'assets/icons/artifact_flame_crystal.jpg',
      primaryElement: 'earth',
      baseMana: { earth: 4, fire: 2, water: 0, wind: 0, light: 0, dark: 1 },
      radiation: { earth: 2, fire: 2 },
      encounterId: 'ulkan_mines_shaft',
      bgImage: 'assets/backgrounds/ulkan_crystal_mines.jpg',
      palette: { sky: '#4e3b33', washA: '#965a3e', washB: '#c48b3b', ground: '#594235' },
      flavor: 'Forged deep beneath the mountains by Dudbear smiths long ago.',
    },
    starlight_lute: {
      id: 'starlight_lute',
      name: 'Starlight Lute',
      landName: 'Mekiv Caverns',
      landType: 'boss',
      icon: '💎',
      iconImg: 'assets/icons/artifact_glass_prism.jpg',
      primaryElement: 'earth',
      baseMana: { earth: 3, fire: 0, water: 2, wind: 0, light: 2, dark: 1 },
      radiation: { earth: 2, light: 1, water: 1 },
      encounterId: 'mekiv_caverns_heart',
      bgImage: 'assets/backgrounds/ulkan_crystal_mines.jpg',
      palette: { sky: '#2a2848', washA: '#4e6c9a', washB: '#72efdd', ground: '#4a4e69' },
      flavor: 'Every plucked string wakes a crystalline echo beneath the bedrock.',
    },
    coral_flute: {
      id: 'coral_flute',
      name: 'Coral Flute',
      landName: 'Madora Beach',
      landType: 'dungeon',
      icon: '🐚',
      iconImg: 'assets/icons/artifact_amber_harp.jpg',
      primaryElement: 'water',
      baseMana: { earth: 1, fire: 0, water: 4, wind: 2, light: 1, dark: 0 },
      radiation: { water: 2, wind: 2 },
      encounterId: 'madora_beach_cove',
      bgImage: 'assets/backgrounds/madora_beach.jpg',
      palette: { sky: '#b8e8ff', washA: '#4ea8de', washB: '#f6d8ae', ground: '#d9c29c' },
      flavor: 'Humming tides and gull cries swirl softly inside its pearlescent spiral.',
    },
    amber_egg: {
      id: 'amber_egg',
      name: 'Amber Egg',
      landName: 'White Forest',
      landType: 'dungeon',
      icon: '🌲',
      iconImg: 'assets/icons/artifact_mossy_stone.jpg',
      primaryElement: 'earth',
      baseMana: { earth: 4, fire: 0, water: 1, wind: 1, light: 2, dark: 0 },
      radiation: { earth: 2, light: 2 },
      encounterId: 'white_forest_glade',
      bgImage: 'assets/backgrounds/whispering_woods.jpg',
      palette: { sky: '#eef5e4', washA: '#9ac29a', washB: '#f5e1a4', ground: '#78966e' },
      flavor: 'Warm amber encasing the gentle heartbeat of an ancient white stag.',
    },
    emerald_bell: {
      id: 'emerald_bell',
      name: 'Emerald Bell',
      landName: 'Lake Kilma',
      landType: 'dungeon',
      icon: '🔔',
      iconImg: 'assets/icons/artifact_sunken_bell.jpg',
      primaryElement: 'water',
      baseMana: { earth: 2, fire: 0, water: 3, wind: 3, light: 1, dark: 0 },
      radiation: { water: 2, wind: 2, earth: 1 },
      encounterId: 'lake_kilma_cliffs',
      bgImage: 'assets/backgrounds/moonlit_marsh.jpg',
      palette: { sky: '#ccece6', washA: '#56a3a6', washB: '#a8e6cf', ground: '#5c8478' },
      flavor: 'Ringing this mossy chime clears fog over the cliffside waterfalls.',
    },
    ember_crown: {
      id: 'ember_crown',
      name: 'Ember Crown',
      landName: 'Gato Grottoes',
      landType: 'boss',
      icon: '🔥',
      iconImg: 'assets/icons/artifact_crown_of_thorns.jpg',
      primaryElement: 'fire',
      baseMana: { earth: 1, fire: 4, water: 0, wind: 0, light: 2, dark: 1 },
      radiation: { fire: 3, light: 1 },
      encounterId: 'gato_grottoes_sanctum',
      bgImage: 'assets/backgrounds/cinder_market.jpg',
      palette: { sky: '#4d231a', washA: '#c8553d', washB: '#ffd166', ground: '#6d3b2b' },
      flavor: 'A glowing temple diadem worn by the tireless Flame Abbot.',
    },
    ivory_feather: {
      id: 'ivory_feather',
      name: 'Ivory Feather',
      landName: 'Mindas Ruins',
      landType: 'dungeon',
      icon: '🪶',
      iconImg: 'assets/icons/artifact_amber_harp.jpg',
      primaryElement: 'wind',
      baseMana: { earth: 1, fire: 0, water: 1, wind: 4, light: 2, dark: 0 },
      radiation: { wind: 3, light: 1 },
      encounterId: 'mindas_ruins_courtyard',
      bgImage: 'assets/backgrounds/ancient_ruins.jpg',
      palette: { sky: '#e7f4ea', washA: '#7bb59e', washB: '#f4e0b8', ground: '#948870' },
      flavor: 'Weightless as a breeze drifting through skyward stone arches.',
    },
    gilded_compass: {
      id: 'gilded_compass',
      name: 'Gilded Compass',
      landName: 'Polpota Harbor',
      landType: 'dungeon',
      icon: '🧭',
      iconImg: 'assets/icons/artifact_ghost_compass.jpg',
      primaryElement: 'water',
      baseMana: { earth: 1, fire: 1, water: 3, wind: 2, light: 1, dark: 2 },
      radiation: { water: 2, dark: 1, wind: 1 },
      encounterId: 'polpota_harbor_pier',
      bgImage: 'assets/backgrounds/polpota_harbor.jpg',
      palette: { sky: '#3e4e6c', washA: '#5f84a2', washB: '#e6b86a', ground: '#6e5c4a' },
      flavor: 'Its golden needle always points toward the lantern-lit ghostly pier.',
    },
    crimson_chalice: {
      id: 'crimson_chalice',
      name: 'Crimson Chalice',
      landName: 'Underworld Gates',
      landType: 'boss',
      icon: '☠',
      iconImg: 'assets/icons/artifact_crown_of_thorns.jpg',
      primaryElement: 'dark',
      baseMana: { earth: 1, fire: 2, water: 0, wind: 0, light: 0, dark: 4 },
      radiation: { dark: 3, fire: 1 },
      encounterId: 'underworld_gates_rift',
      bgImage: 'assets/backgrounds/thornspire_keep.jpg',
      palette: { sky: '#241328', washA: '#7a1f3d', washB: '#9d4edd', ground: '#322036' },
      flavor: 'A goblet brimming with twilight mist from beneath the veil of souls.',
    },
    void_mirror: {
      id: 'void_mirror',
      name: 'Void Mirror',
      landName: 'Tower of Leires',
      landType: 'boss',
      icon: '🪞',
      iconImg: 'assets/icons/artifact_glass_prism.jpg',
      primaryElement: 'dark',
      baseMana: { earth: 0, fire: 0, water: 1, wind: 2, light: 2, dark: 4 },
      radiation: { dark: 2, light: 2, wind: 1 },
      encounterId: 'tower_of_leires_apex',
      bgImage: 'assets/backgrounds/tower_of_leires.jpg',
      palette: { sky: '#1e1b33', washA: '#5e548e', washB: '#9be0ff', ground: '#3b3556' },
      flavor: 'Shows the reflection of the hero you might become beyond the stars.',
    },
    celestial_seed: {
      id: 'celestial_seed',
      name: 'Celestial Seed',
      landName: 'Citadel of Eternity',
      landType: 'secret_boss',
      icon: '👑',
      iconImg: 'assets/icons/artifact_mana_seed.jpg',
      primaryElement: 'light',
      baseMana: { earth: 3, fire: 3, water: 3, wind: 3, light: 5, dark: 3 },
      radiation: { light: 3, wind: 2, earth: 2, fire: 1 },
      encounterId: 'citadel_of_eternity_throne',
      bgImage: 'assets/backgrounds/mana_sanctuary.jpg',
      palette: { sky: '#fff6d6', washA: '#ffd166', washB: '#c77dff', ground: '#7862a8' },
      flavor: 'The crowning seed of the eternal sky-citadel where Mana’s final avatar awaits.',
    },
  };

  const SAGA_SPIRIT_PROFILES = {
    silver_lantern:  { base: { undine: 3, jinn: 2, wisp: 1 }, radiation: { undine: 2, jinn: 1 } },
    obsidian_key:    { base: { gnome: 4, sala: 2, shade: 1 }, radiation: { gnome: 2, sala: 2 } },
    starlight_lute:  { base: { gnome: 3, wisp: 2, undine: 2 }, radiation: { gnome: 2, wisp: 1 } },
    coral_flute:     { base: { undine: 4, jinn: 2, aura: 1 }, radiation: { undine: 2, jinn: 2 } },
    amber_egg:       { base: { dryad: 4, wisp: 2, gnome: 1 }, radiation: { dryad: 2, wisp: 2 } },
    emerald_bell:    { base: { undine: 3, jinn: 3, dryad: 2 }, radiation: { undine: 2, jinn: 2 } },
    ember_crown:     { base: { sala: 4, aura: 2, wisp: 1 }, radiation: { sala: 3, aura: 1 } },
    ivory_feather:   { base: { jinn: 4, wisp: 2, dryad: 1 }, radiation: { jinn: 3, wisp: 1 } },
    gilded_compass:  { base: { aura: 3, undine: 3, shade: 2 }, radiation: { aura: 2, undine: 2 } },
    crimson_chalice: { base: { shade: 4, sala: 2, aura: 1 }, radiation: { shade: 3, sala: 1 } },
    void_mirror:     { base: { shade: 4, wisp: 2, jinn: 2 }, radiation: { shade: 2, wisp: 2 } },
    celestial_seed:  { base: { wisp: 4, shade: 3, dryad: 3, aura: 3, sala: 3, gnome: 3, jinn: 3, undine: 3 }, radiation: { wisp: 3, aura: 2, dryad: 2 } },
  };

  const SAGA_RESONANCES = [
    {
      id: 'frostfire_forge', name: 'Frostfire Forge', icon: '❄🔥',
      anchor: 'silver_lantern', partners: ['flame_crystal', 'obsidian_key'],
      hpBonus: 18, atkBonus: 4, stMult: 1.0, lootBonus: 12,
      desc: 'Place Silver Lantern beside Flame Crystal or Obsidian Key -> +18 HP, +4 ATK & +12% Loot!',
    },
    {
      id: 'sunken_archipelago', name: 'Sunken Archipelago', icon: '🐚',
      anchor: 'coral_flute', partners: ['sunken_bell', 'gilded_compass'],
      hpBonus: 16, atkBonus: 3, stMult: 1.08, lootBonus: 20,
      desc: 'Place Coral Flute beside Sunken Bell or Gilded Compass -> +16 HP, +3 ATK & +20% Loot!',
    },
    {
      id: 'emerald_timberlands', name: 'Emerald Timberlands', icon: '🌲',
      anchor: 'amber_egg', partners: ['mossy_stone', 'emerald_bell'],
      hpBonus: 24, atkBonus: 3, stMult: 1.05, lootBonus: 10,
      desc: 'Place Amber Egg beside Mossy Stone or Emerald Bell -> +24 Max HP & +3 ATK!',
    },
    {
      id: 'abyssal_crown', name: 'Abyssal Crown', icon: '☠',
      anchor: 'crimson_chalice', partners: ['crown_of_thorns', 'void_mirror'],
      hpBonus: 12, atkBonus: 6, stMult: 1.12, lootBonus: 15,
      desc: 'Place Crimson Chalice beside Crown of Thorns or Void Mirror -> +6 ATK & +12% ST!',
    },
    {
      id: 'twin_sanctuaries', name: 'Twin Sanctuaries', icon: '🔥☀',
      anchor: 'ember_crown', partners: ['glass_prism', 'mana_seed'],
      hpBonus: 20, atkBonus: 5, stMult: 1.10, lootBonus: 18,
      desc: 'Place Ember Crown beside Glass Prism or Mana Seed -> +20 HP, +5 ATK & +18% Loot!',
    },
    {
      id: 'eternal_mythos', name: 'Eternal Mythos', icon: '👑',
      anchor: 'celestial_seed', partners: ['astral_tear', 'mana_seed'],
      hpBonus: 35, atkBonus: 8, stMult: 1.18, lootBonus: 30,
      desc: 'Place Celestial Seed beside Astral Tear or Mana Seed -> +35 HP, +8 ATK, +18% ST & +30% Loot!',
    },
  ];

  const SAGA_ENEMIES = {
    glacial_yeti: {
      id: 'glacial_yeti', name: 'Glacial Yeti', element: 'water',
      hp: 78, atk: 14, speed: 92, radius: 26, color: '#9be0ff', accent: '#3a5a7a',
      drops: { material: 'moon_dew', essence: 'water', gold: 28 },
    },
    frost_wisp: {
      id: 'frost_wisp', name: 'Frost Wisp', element: 'wind',
      hp: 52, atk: 12, speed: 126, radius: 20, color: '#b8f2e6', accent: '#4ea8de',
      archetype: 'kiter',
      drops: { material: 'moon_dew', essence: 'wind', gold: 24 },
    },
    magma_beetle: {
      id: 'magma_beetle', name: 'Magma Beetle', element: 'fire',
      hp: 82, atk: 15, speed: 100, radius: 24, color: '#e85d35', accent: '#ffd166',
      shieldFront: true,
      drops: { material: 'cinder_shard', essence: 'fire', gold: 30 },
    },
    golem_sentinel: {
      id: 'golem_sentinel', name: 'Rune Sentinel', element: 'earth',
      hp: 96, atk: 16, speed: 84, radius: 28, color: '#9e8f7b', accent: '#6ad191',
      shieldFront: true,
      drops: { material: 'clockwork_gear', essence: 'earth', gold: 34 },
    },
    tide_crab: {
      id: 'tide_crab', name: 'Tide Snipper', element: 'water',
      hp: 70, atk: 13, speed: 110, radius: 23, color: '#ff8a65', accent: '#4db8ff',
      drops: { material: 'moon_dew', essence: 'water', gold: 28 },
    },
    siren_spirit: {
      id: 'siren_spirit', name: 'Lagoon Siren', element: 'water',
      hp: 64, atk: 12, speed: 118, radius: 21, color: '#72efdd', accent: '#f4a261',
      archetype: 'healer',
      drops: { material: 'moon_dew', essence: 'light', gold: 32 },
    },
    bramble_stag: {
      id: 'bramble_stag', name: 'Bramble Stag', element: 'earth',
      hp: 92, atk: 16, speed: 122, radius: 27, color: '#6ad191', accent: '#ffe066',
      drops: { material: 'moss_fiber', essence: 'earth', gold: 35 },
    },
    wind_harpy: {
      id: 'wind_harpy', name: 'Gale Harpy', element: 'wind',
      hp: 72, atk: 15, speed: 136, radius: 22, color: '#a8e6cf', accent: '#c77dff',
      archetype: 'kiter',
      drops: { material: 'moss_fiber', essence: 'wind', gold: 34 },
    },
    stone_gargoyle: {
      id: 'stone_gargoyle', name: 'Crypt Gargoyle', element: 'dark',
      hp: 105, atk: 17, speed: 104, radius: 26, color: '#6c5875', accent: '#ff6b8b',
      shieldFront: true,
      drops: { material: 'star_quartz', essence: 'dark', gold: 40 },
    },
    ghost_sailor: {
      id: 'ghost_sailor', name: 'Harbor Wraith', element: 'dark',
      hp: 84, atk: 16, speed: 116, radius: 23, color: '#9d7bff', accent: '#72efdd',
      drops: { material: 'clockwork_gear', essence: 'dark', gold: 38 },
    },
    mist_kelpie: {
      id: 'mist_kelpie', name: 'Mist Kelpie', element: 'water',
      hp: 88, atk: 16, speed: 128, radius: 25, color: '#56cfe1', accent: '#b8f2e6',
      drops: { material: 'dragon_scale', essence: 'water', gold: 40 },
    },
    astral_seraph: {
      id: 'astral_seraph', name: 'Astral Seraph', element: 'light',
      hp: 118, atk: 19, speed: 130, radius: 25, color: '#ffe066', accent: '#c77dff',
      archetype: 'healer',
      drops: { material: 'astral_gem', essence: 'light', gold: 52 },
    },
    // 5 New Multi-Phase Bosses!
    crystal_wyrm_veloria: {
      id: 'crystal_wyrm_veloria', name: 'Veloria, Crystal Wyrm', element: 'earth',
      portrait: 'assets/characters/boss_aurelion.jpg',
      isBoss: true, hp: 280, atk: 18, speed: 112, radius: 38, color: '#72efdd', accent: '#ffe066',
      drops: { material: 'dragon_scale', essence: 'earth', gold: 130 },
    },
    flame_abbot_ignis: {
      id: 'flame_abbot_ignis', name: 'Ignis, Flame Abbot', element: 'fire',
      portrait: 'assets/characters/boss_brambelot.jpg',
      isBoss: true, hp: 300, atk: 20, speed: 118, radius: 36, color: '#ff6b35', accent: '#ffd166',
      drops: { material: 'cinder_shard', essence: 'fire', gold: 145 },
    },
    dread_lord_malakor: {
      id: 'dread_lord_malakor', name: 'Malakor, Gatekeeper of Souls', element: 'dark',
      portrait: 'assets/characters/boss_brambelot.jpg',
      isBoss: true, isFinale: true, hp: 360, atk: 22, speed: 120, radius: 40, color: '#9d4edd', accent: '#ff6b8b',
      drops: { material: 'star_quartz', essence: 'dark', gold: 190 },
    },
    mirror_phantom_noir: {
      id: 'mirror_phantom_noir', name: 'Noir, Sovereign of Mirrors', element: 'dark',
      portrait: 'assets/characters/boss_jumi_knight.jpg',
      isBoss: true, isFinale: true, hp: 380, atk: 23, speed: 134, radius: 36, color: '#5e548e', accent: '#9be0ff',
      drops: { material: 'astral_gem', essence: 'dark', gold: 210 },
    },
    seraphina_mana_avatar: {
      id: 'seraphina_mana_avatar', name: "Seraphina, Eternity's Avatar", element: 'light',
      portrait: 'assets/characters/boss_aurelion.jpg',
      isBoss: true, isSuperboss: true, hp: 480, atk: 25, speed: 138, radius: 42, color: '#ffe066', accent: '#c77dff',
      drops: { material: 'astral_gem', essence: 'light', gold: 320 },
    },
  };

  const SAGA_BOSS_PHASE_SHIFTS = {
    crystal_wyrm_veloria: {
      phase2Element: 'water',
      phase2Banner: '💧 PHASE II: PRISM TIDE SHIFT! (Weak: Fire!) 💧',
    },
    flame_abbot_ignis: {
      phase2Element: 'light',
      phase2Banner: '☀ PHASE II: SOLAR SERMON SHIFT! (Weak: Dark!) ☀',
    },
    dread_lord_malakor: {
      phase2Element: 'fire',
      phase3Element: 'dark',
      phase2Banner: '🔥 PHASE II: HELLFIRE GATE SHIFT! (Weak: Water!) 🔥',
      phase3Banner: '☠ PHASE III: ECLIPSE SOVEREIGN! (Weak: Light!) ☠',
    },
    mirror_phantom_noir: {
      phase2Element: 'wind',
      phase3Element: 'light',
      phase2Banner: '🍃 PHASE II: SHATTERED GALE! (Weak: Earth!) 🍃',
      phase3Banner: '✨ PHASE III: RADIANT REFLECTION! (Weak: Dark!) ✨',
    },
    seraphina_mana_avatar: {
      phase2Element: 'fire',
      phase3Element: 'dark',
      phase2Banner: '🔥 PHASE II: STARFORGE IGNITION! (Weak: Water!) 🔥',
      phase3Banner: '☾ PHASE III: ETERNAL TWILIGHT! (Weak: Light!) ☾',
    },
  };

  const SAGA_ENCOUNTERS = {
    fieg_snowfields_pass: {
      id: 'fieg_snowfields_pass', title: 'Fieg Snowfields — Frostbound Pass', artifactId: 'silver_lantern',
      waves: [
        [{ type: 'glacial_yeti', x: 640, z: 335 }, { type: 'frost_wisp', x: 760, z: 395 }],
        [{ type: 'glacial_yeti', x: 610, z: 390 }, { type: 'frost_wisp', x: 740, z: 325 }, { type: 'frost_wisp', x: 800, z: 405 }],
        [{ type: 'glacial_yeti', x: 620, z: 340 }, { type: 'glacial_yeti', x: 760, z: 395 }, { type: 'frost_wisp', x: 810, z: 315 }],
      ],
    },
    ulkan_mines_shaft: {
      id: 'ulkan_mines_shaft', title: 'Ulkan Mines — Molten Ore Shaft', artifactId: 'obsidian_key',
      waves: [
        [{ type: 'magma_beetle', x: 640, z: 340 }, { type: 'golem_sentinel', x: 765, z: 395 }],
        [{ type: 'magma_beetle', x: 600, z: 395 }, { type: 'magma_beetle', x: 720, z: 330 }, { type: 'golem_sentinel', x: 810, z: 375 }],
        [{ type: 'golem_sentinel', x: 640, z: 335 }, { type: 'magma_beetle', x: 750, z: 405 }, { type: 'golem_sentinel', x: 820, z: 350 }],
      ],
    },
    mekiv_caverns_heart: {
      id: 'mekiv_caverns_heart', title: 'Mekiv Caverns — Crystal Heart', artifactId: 'starlight_lute',
      waves: [
        [{ type: 'golem_sentinel', x: 640, z: 340 }, { type: 'frost_wisp', x: 780, z: 395 }],
        [{ type: 'crystal_wyrm_veloria', x: 730, z: 360 }],
      ],
    },
    madora_beach_cove: {
      id: 'madora_beach_cove', title: 'Madora Beach — Singing Cove', artifactId: 'coral_flute',
      waves: [
        [{ type: 'tide_crab', x: 630, z: 335 }, { type: 'siren_spirit', x: 770, z: 395 }],
        [{ type: 'tide_crab', x: 610, z: 390 }, { type: 'tide_crab', x: 730, z: 325 }, { type: 'siren_spirit', x: 810, z: 375 }],
        [{ type: 'mist_kelpie', x: 640, z: 340 }, { type: 'siren_spirit', x: 760, z: 400 }, { type: 'tide_crab', x: 815, z: 325 }],
      ],
    },
    white_forest_glade: {
      id: 'white_forest_glade', title: 'White Forest — Whispering Pines', artifactId: 'amber_egg',
      waves: [
        [{ type: 'bramble_stag', x: 640, z: 345 }, { type: 'siren_spirit', x: 770, z: 395 }],
        [{ type: 'bramble_stag', x: 610, z: 390 }, { type: 'wind_harpy', x: 740, z: 325 }, { type: 'bramble_stag', x: 810, z: 380 }],
        [{ type: 'bramble_stag', x: 625, z: 335 }, { type: 'wind_harpy', x: 750, z: 405 }, { type: 'siren_spirit', x: 815, z: 340 }],
      ],
    },
    lake_kilma_cliffs: {
      id: 'lake_kilma_cliffs', title: 'Lake Kilma — Mistfall Cliffs', artifactId: 'emerald_bell',
      waves: [
        [{ type: 'mist_kelpie', x: 630, z: 335 }, { type: 'wind_harpy', x: 770, z: 395 }],
        [{ type: 'mist_kelpie', x: 605, z: 395 }, { type: 'siren_spirit', x: 735, z: 325 }, { type: 'wind_harpy', x: 815, z: 385 }],
        [{ type: 'mist_kelpie', x: 625, z: 340 }, { type: 'mist_kelpie', x: 755, z: 405 }, { type: 'siren_spirit', x: 815, z: 320 }],
      ],
    },
    gato_grottoes_sanctum: {
      id: 'gato_grottoes_sanctum', title: 'Gato Grottoes — Ember Sanctum', artifactId: 'ember_crown',
      waves: [
        [{ type: 'magma_beetle', x: 640, z: 335 }, { type: 'astral_seraph', x: 770, z: 400 }],
        [{ type: 'flame_abbot_ignis', x: 730, z: 360 }],
      ],
    },
    mindas_ruins_courtyard: {
      id: 'mindas_ruins_courtyard', title: 'Mindas Ruins — Skyward Courtyard', artifactId: 'ivory_feather',
      waves: [
        [{ type: 'wind_harpy', x: 640, z: 330 }, { type: 'stone_gargoyle', x: 770, z: 395 }],
        [{ type: 'wind_harpy', x: 615, z: 390 }, { type: 'golem_sentinel', x: 735, z: 330 }, { type: 'stone_gargoyle', x: 815, z: 385 }],
        [{ type: 'stone_gargoyle', x: 625, z: 340 }, { type: 'wind_harpy', x: 750, z: 405 }, { type: 'astral_seraph', x: 815, z: 325 }],
      ],
    },
    polpota_harbor_pier: {
      id: 'polpota_harbor_pier', title: 'Polpota Harbor — Lantern Pier', artifactId: 'gilded_compass',
      waves: [
        [{ type: 'ghost_sailor', x: 630, z: 340 }, { type: 'mist_kelpie', x: 765, z: 395 }],
        [{ type: 'ghost_sailor', x: 610, z: 395 }, { type: 'stone_gargoyle', x: 740, z: 325 }, { type: 'ghost_sailor', x: 815, z: 380 }],
        [{ type: 'ghost_sailor', x: 625, z: 335 }, { type: 'mist_kelpie', x: 750, z: 405 }, { type: 'siren_spirit', x: 815, z: 325 }],
      ],
    },
    underworld_gates_rift: {
      id: 'underworld_gates_rift', title: 'Underworld Gates — Twilight Rift', artifactId: 'crimson_chalice',
      waves: [
        [{ type: 'stone_gargoyle', x: 635, z: 340 }, { type: 'ghost_sailor', x: 775, z: 395 }],
        [{ type: 'dread_lord_malakor', x: 735, z: 360 }],
      ],
    },
    tower_of_leires_apex: {
      id: 'tower_of_leires_apex', title: 'Tower of Leires — Mirror Apex', artifactId: 'void_mirror',
      waves: [
        [{ type: 'stone_gargoyle', x: 630, z: 335 }, { type: 'astral_seraph', x: 770, z: 400 }],
        [{ type: 'mirror_phantom_noir', x: 735, z: 360 }],
      ],
    },
    citadel_of_eternity_throne: {
      id: 'citadel_of_eternity_throne', title: 'Citadel of Eternity — Astral Throne', artifactId: 'celestial_seed',
      waves: [
        [{ type: 'astral_seraph', x: 630, z: 335 }, { type: 'stone_gargoyle', x: 775, z: 400 }],
        [{ type: 'seraphina_mana_avatar', x: 740, z: 360 }],
      ],
    },
    mythic_boss_rush: {
      id: 'mythic_boss_rush', title: 'Mythic 8-Boss Grand Gauntlet', artifactId: 'celestial_seed',
      isBossRush: true,
      waves: [
        [{ type: 'lord_brambelot', x: 730, z: 360 }],
        [{ type: 'crystal_wyrm_veloria', x: 730, z: 360 }],
        [{ type: 'flame_abbot_ignis', x: 730, z: 360 }],
        [{ type: 'arch_dragon_aurelion', x: 735, z: 360 }],
        [{ type: 'dread_lord_malakor', x: 735, z: 360 }],
        [{ type: 'mirror_phantom_noir', x: 735, z: 360 }],
        [{ type: 'jumi_guardian', x: 730, z: 360 }],
        [{ type: 'seraphina_mana_avatar', x: 740, z: 360 }],
      ],
    },
  };

  const SAGA_QUESTS = [
    // Kickoff bridge from classic lands into the 12-Land Grand Saga!
    {
      id: 'call_of_frozen_horizon', title: 'Call of the Frozen Horizon', arc: 'Saga Prologue',
      npcName: 'Baron Ribbit', npcRole: 'Philosopher Amphibian', npcIcon: '🐸',
      npcPortrait: 'assets/characters/npc_baron_ribbit.jpg',
      trigger: { requiredArtifacts: ['mailbox', 'sunken_bell', 'crown_of_thorns'] },
      targetArtifactId: 'sunken_bell',
      introLine: 'Hark! A chill northern wind carries tales of Fieg Snowfields and twelve forgotten lands! Clear the marsh once more to claim the Silver Lantern!',
      outroLine: 'Splendid! The Silver Lantern glows bright—go forth and chart the vast Grand Saga across Fa’Diel!',
      rewards: { artifactId: 'silver_lantern', materials: { moon_dew: 2 }, essences: { water: 2, wind: 1 }, gold: 140 },
    },
    // Arc IV: Frozen Peaks & Deep Mines
    {
      id: 'blizzard_of_fieg', title: 'The Blizzard of Fieg', arc: 'Frozen Peaks I',
      npcName: 'Pippin', npcRole: 'Frost-Nosed Faerie', npcIcon: '❄',
      npcPortrait: 'assets/characters/npc_pippin_faerie.jpg',
      trigger: { requiredArtifacts: ['mailbox', 'silver_lantern'] },
      targetArtifactId: 'silver_lantern',
      introLine: 'Br-r-r! Glacial Yetis swallowed our snow-bells! Warm up the pass for the Obsidian Key to Ulkan Mines!',
      outroLine: 'Toasty victory! Take this Obsidian Key—Dudbear smiths await deep beneath the mountain!',
      rewards: { artifactId: 'obsidian_key', materials: { moon_dew: 2 }, essences: { water: 2, wind: 2 }, gold: 180 },
    },
    {
      id: 'forge_of_ulkan_depths', title: 'Forge of the Ulkan Depths', arc: 'Frozen Peaks II',
      npcName: 'Professor Cogsworth', npcRole: 'Master Artificer', npcIcon: '⛏',
      npcPortrait: 'assets/characters/npc_prof_cogsworth.jpg',
      trigger: { requiredArtifacts: ['mailbox', 'obsidian_key'] },
      targetArtifactId: 'obsidian_key',
      introLine: 'My molten furnace jammed beneath Magma Beetles! Quiet the mines and claim the Starlight Lute!',
      outroLine: 'Magnificent metallurgy! Carry the Starlight Lute to the crystalline heart of Mekiv Caverns!',
      rewards: { artifactId: 'starlight_lute', materials: { clockwork_gear: 2, cinder_shard: 2 }, essences: { earth: 2, fire: 2 }, gold: 210 },
    },
    {
      id: 'echoes_of_mekiv_crystal', title: 'Echoes of the Crystal Wyrm', arc: 'Frozen Peaks III',
      npcName: 'Sister Prism', npcRole: 'Crystal Canticle Keeper', npcIcon: '💎',
      npcPortrait: 'assets/characters/npc_sister_prism.jpg',
      trigger: { requiredArtifacts: ['mailbox', 'starlight_lute'] },
      targetArtifactId: 'starlight_lute',
      introLine: 'Veloria slumbers inside the quartz choir! Calm her prism storm to awaken Madora Beach!',
      outroLine: 'The caverns hum softly once more. Here is the Coral Flute—listen for the ocean tides!',
      rewards: { artifactId: 'coral_flute', materials: { dragon_scale: 2, star_quartz: 1 }, essences: { earth: 3, light: 2 }, gold: 260 },
    },
    {
      id: 'frozen_crown_encore', title: 'Lanterns Over Fieg Peak', arc: 'Frozen Peaks IV',
      npcName: 'Sir Kettleton', npcRole: 'Traveling Teapot', npcIcon: '🫖',
      npcPortrait: 'assets/characters/teacup_spirit.jpg',
      trigger: { requiredArtifacts: ['mailbox', 'silver_lantern', 'starlight_lute'] },
      targetArtifactId: 'silver_lantern',
      introLine: 'Now that the crystal choir sings, let us brew glacier tea atop Fieg Snowfields—if the Frost Wisps oblige!',
      outroLine: 'Exquisite! Best cup of frosted chamomile in three realms!',
      rewards: { artifactId: null, materials: { star_quartz: 2 }, essences: { water: 3, light: 2 }, gold: 220 },
    },
    // Arc V: Tides of Madora & Lake Kilma
    {
      id: 'song_of_madora_tides', title: 'Song of the Madora Tides', arc: 'Madora Tides I',
      npcName: 'Captain Dune', npcRole: 'Sun-Baked Mariner', npcIcon: '🐚',
      npcPortrait: 'assets/characters/npc_captain_dune.jpg',
      trigger: { requiredArtifacts: ['mailbox', 'coral_flute'] },
      targetArtifactId: 'coral_flute',
      introLine: 'Snapping Tide Crabs pinched my lucky sextant! Clear the cove for an Amber Egg from the White Forest!',
      outroLine: 'Fair seas, matey! Guard this Amber Egg—it hums with ancient woodland magic!',
      rewards: { artifactId: 'amber_egg', materials: { moon_dew: 2 }, essences: { water: 3, wind: 2 }, gold: 230 },
    },
    {
      id: 'stag_of_white_forest', title: 'The White Stag’s Promise', arc: 'Madora Tides II',
      npcName: 'Pippin', npcRole: 'Woodland Guide', npcIcon: '🌲',
      npcPortrait: 'assets/characters/npc_pippin_faerie.jpg',
      trigger: { requiredArtifacts: ['mailbox', 'amber_egg'] },
      targetArtifactId: 'amber_egg',
      introLine: 'The Bramble Stag refuses to bow until a worthy champion dances through White Forest!',
      outroLine: 'The pines shimmer with approval! Take this Emerald Bell toward Lake Kilma!',
      rewards: { artifactId: 'emerald_bell', materials: { moss_fiber: 3, dragon_scale: 1 }, essences: { earth: 3, light: 2 }, gold: 240 },
    },
    {
      id: 'mist_of_lake_kilma', title: 'Mists of Lake Kilma', arc: 'Madora Tides III',
      npcName: 'Baron Ribbit', npcRole: 'Waterfall Scholar', npcIcon: '🔔',
      npcPortrait: 'assets/characters/npc_baron_ribbit.jpg',
      trigger: { requiredArtifacts: ['mailbox', 'emerald_bell'] },
      targetArtifactId: 'emerald_bell',
      introLine: 'Mist Kelpies cloud the cliffside sanctuary! Part the spray to claim the blazing Ember Crown!',
      outroLine: 'Magnificent! Bear the Ember Crown into the echoing halls of Gato Grottoes!',
      rewards: { artifactId: 'ember_crown', materials: { moon_dew: 3, star_quartz: 1 }, essences: { water: 3, wind: 3 }, gold: 270 },
    },
    {
      id: 'flames_of_gato_grottoes', title: 'Trial of the Flame Abbot', arc: 'Madora Tides IV',
      npcName: 'Peddler Pip', npcRole: 'Pilgrim Merchant', npcIcon: '🔥',
      npcPortrait: 'assets/characters/npc_peddler_pip.jpg',
      trigger: { requiredArtifacts: ['mailbox', 'ember_crown'] },
      targetArtifactId: 'ember_crown',
      introLine: 'Abbot Ignis tests every traveler’s spirit inside the Ember Sanctum! Triumph to earn the Ivory Feather!',
      outroLine: 'Unbelievable! The Ivory Feather opens the skyward arches of Mindas Ruins!',
      rewards: { artifactId: 'ivory_feather', materials: { cinder_shard: 3, star_quartz: 1 }, essences: { fire: 4, light: 2 }, gold: 310 },
    },
    // Arc III Expansions (+2 quests)
    {
      id: 'ruins_of_mindas_gale', title: 'Ruins of the Mindas Gale', arc: 'Corsair III',
      npcName: 'First Mate Bones', npcRole: 'Sky-Ruins Scout', npcIcon: '🪶',
      npcPortrait: 'assets/characters/npc_first_mate_bones.jpg',
      trigger: { requiredArtifacts: ['mailbox', 'ivory_feather'] },
      targetArtifactId: 'ivory_feather',
      introLine: 'Crypt Gargoyles perched atop the wind-swept courtyard! Claim the Gilded Compass for Polpota Harbor!',
      outroLine: 'Steady winds ahead! Follow this Gilded Compass straight to the lantern pier!',
      rewards: { artifactId: 'gilded_compass', materials: { clockwork_gear: 2, star_quartz: 1 }, essences: { wind: 4, dark: 2 }, gold: 320 },
    },
    {
      id: 'haunting_of_polpota_pier', title: 'Haunting of Polpota Pier', arc: 'Corsair IV',
      npcName: 'First Mate Bones', npcRole: 'Harbor Ghost', npcIcon: '🧭',
      npcPortrait: 'assets/characters/npc_first_mate_bones.jpg',
      trigger: { requiredArtifacts: ['mailbox', 'gilded_compass'] },
      targetArtifactId: 'gilded_compass',
      introLine: 'Harbor Wraiths blocked the lantern docks! Reclaim the pier to uncover the ominous Crimson Chalice!',
      outroLine: 'Whoa there, captain! That Crimson Chalice unseals the Gates of the Underworld!',
      rewards: { artifactId: 'crimson_chalice', materials: { clockwork_gear: 2, dragon_scale: 2 }, essences: { water: 3, dark: 3 }, gold: 350 },
    },
    // Arc VI: The Underworld & Eternal Citadel
    {
      id: 'gates_of_underworld_abyss', title: 'Gates of the Twilight Abyss', arc: 'Eternal Mythos I',
      npcName: 'Peddler Pip', npcRole: 'Soul Lantern Keeper', npcIcon: '☠',
      npcPortrait: 'assets/characters/npc_peddler_pip.jpg',
      trigger: { requiredArtifacts: ['mailbox', 'crimson_chalice'] },
      targetArtifactId: 'crimson_chalice',
      introLine: 'Malakor guards the threshold between twilight and dawn! Best him to seize the Void Mirror!',
      outroLine: 'By the stars! The Void Mirror gleams—climb the Tower of Leires next!',
      rewards: { artifactId: 'void_mirror', materials: { star_quartz: 3 }, essences: { dark: 4, fire: 2 }, gold: 420 },
    },
    {
      id: 'spire_of_leires_mirrors', title: 'Spire of Shattered Mirrors', arc: 'Eternal Mythos II',
      npcName: "Elazul's Shadow", npcRole: 'Starlight Witness', npcIcon: '🪞',
      npcPortrait: 'assets/characters/boss_jumi_knight.jpg',
      trigger: { requiredArtifacts: ['mailbox', 'void_mirror'] },
      targetArtifactId: 'void_mirror',
      introLine: 'Noir, Sovereign of Mirrors, awaits at the tower apex! Break his reflection to earn the Celestial Seed!',
      outroLine: 'The Celestial Seed blooms in your palm... Only the Citadel of Eternity remains!',
      rewards: { artifactId: 'celestial_seed', materials: { astral_gem: 2 }, essences: { dark: 4, light: 4 }, gold: 480 },
    },
    {
      id: 'trial_of_eternal_citadel_i', title: 'Pilgrimage of the Eight Spirits', arc: 'Eternal Mythos III',
      npcName: 'Sister Prism', npcRole: 'Mana Oracle', npcIcon: '✨',
      npcPortrait: 'assets/characters/npc_sister_prism.jpg',
      trigger: { requiredArtifacts: ['mailbox', 'celestial_seed'] },
      targetArtifactId: 'celestial_seed',
      introLine: 'Let all eight Spirits sing together in the Citadel of Eternity before the final ascension!',
      outroLine: 'The Astral Seraphs part like dawn clouds—your legend nears its zenith!',
      rewards: { artifactId: null, materials: { astral_gem: 2, star_quartz: 2 }, essences: { light: 4, wind: 3 }, gold: 400 },
    },
    {
      id: 'trial_of_eternal_citadel_ii', title: 'Vigil of the Eternal Throne', arc: 'Eternal Mythos IV',
      npcName: 'Professor Cogsworth', npcRole: 'Grand Chronicler', npcIcon: '🕰',
      npcPortrait: 'assets/characters/npc_prof_cogsworth.jpg',
      trigger: { requiredArtifacts: ['mailbox', 'celestial_seed', 'mana_seed'] },
      targetArtifactId: 'mana_seed',
      introLine: 'Chronicles old and new converge at the Mana Tree! One final vigil steadies the ley-lines!',
      outroLine: 'Every gear in Fa’Diel turns in perfect harmony!',
      rewards: { artifactId: null, materials: { astral_gem: 2, dragon_scale: 2 }, essences: { earth: 3, fire: 3, water: 3, wind: 3 }, gold: 450 },
    },
    {
      id: 'apotheosis_of_mana_tree', title: 'Apotheosis of Eternity', arc: 'Eternal Mythos V',
      npcName: 'Seraphina', npcRole: "Eternity's Final Avatar", npcIcon: '👑',
      npcPortrait: 'assets/characters/boss_aurelion.jpg',
      trigger: { requiredArtifacts: ['mailbox', 'celestial_seed', 'void_mirror'] },
      targetArtifactId: 'celestial_seed',
      introLine: 'Bearer of twenty-four Lands, stand before Eternity’s Avatar and etch your fable across the heavens!',
      outroLine: 'Unmatched brilliance! Your storybook shines eternal across every world tier of Fa’Diel! Take the Glass Sands Hourglass to unlock the final twelve Lands!',
      rewards: { artifactId: 'glass_sands_hourglass', materials: { astral_gem: 3 }, essences: { earth: 4, fire: 4, water: 4, wind: 4, light: 5, dark: 5 }, gold: 800 },
    },
    // Classic Land Sequel Quests (+4 quests)
    {
      id: 'return_to_whispering_glade', title: 'Encore in Whispering Woods', arc: 'Folktale Encore I',
      npcName: 'Sir Kettleton', npcRole: 'Dramatic Talking Teapot', npcIcon: '🫖',
      npcPortrait: 'assets/characters/teacup_spirit.jpg',
      trigger: { requiredArtifacts: ['mailbox', 'mossy_stone', 'amber_egg'] },
      targetArtifactId: 'mossy_stone',
      introLine: 'The White Forest stirred sleepy slimes back in our glade! One brisk encore for an old teapot?',
      outroLine: 'Bravo, bravo! Take this bounty for keeping our woods lively!',
      rewards: { artifactId: null, materials: { moss_fiber: 3, star_quartz: 1 }, essences: { earth: 3, light: 2 }, gold: 180 },
    },
    {
      id: 'cinder_grand_auction', title: 'The Cinder Grand Auction', arc: 'Folktale Encore II',
      npcName: 'Peddler Pip', npcRole: 'Bazaar Auctioneer', npcIcon: '💰',
      npcPortrait: 'assets/characters/npc_peddler_pip.jpg',
      trigger: { requiredArtifacts: ['mailbox', 'flame_crystal', 'ember_crown'] },
      targetArtifactId: 'flame_crystal',
      introLine: 'Fire Imps stole our grand prize gong! Ring it loud and keep the auctioneer’s share!',
      outroLine: 'Sold to the bravest hero in Fa’Diel!',
      rewards: { artifactId: null, materials: { cinder_shard: 3, dragon_scale: 1 }, essences: { fire: 3, light: 2 }, gold: 210 },
    },
    {
      id: 'lumina_prism_vigil', title: 'Vigil of Seven Prisms', arc: 'Starlight Encore I',
      npcName: 'Sister Prism', npcRole: 'Cathedral Keeper', npcIcon: '🌈',
      npcPortrait: 'assets/characters/npc_sister_prism.jpg',
      trigger: { requiredArtifacts: ['mailbox', 'glass_prism', 'starlight_lute'] },
      targetArtifactId: 'glass_prism',
      introLine: 'Seven prism beams are out of tune! Clear the nave so Lumina sings in full chorus!',
      outroLine: 'Every stained-glass window sparkles like morning starlight!',
      rewards: { artifactId: null, materials: { star_quartz: 2, astral_gem: 1 }, essences: { light: 4, water: 2 }, gold: 250 },
    },
    {
      id: 'duma_sands_mirage', title: 'Mirage of the Golden Dunes', arc: 'Starlight Encore II',
      npcName: 'Captain Dune', npcRole: 'Desert Bard', npcIcon: '⏳',
      npcPortrait: 'assets/characters/npc_captain_dune.jpg',
      trigger: { requiredArtifacts: ['mailbox', 'sand_hourglass', 'coral_flute'] },
      targetArtifactId: 'sand_hourglass',
      introLine: 'A singing mirage drifts across Duma Dunes! Chase the echo for ancient desert treasure!',
      outroLine: 'Ha! The finest verse I ever plucked beneath two moons!',
      rewards: { artifactId: null, materials: { dragon_scale: 2, clockwork_gear: 1 }, essences: { fire: 3, wind: 3 }, gold: 260 },
    },
  ];

  const SAGA_ARCS = [
    {
      id: 'frozen_peaks_arc',
      title: 'Arc IV: Frozen Peaks & Deep Mines',
      icon: '❄',
      questIds: ['call_of_frozen_horizon', 'blizzard_of_fieg', 'forge_of_ulkan_depths', 'echoes_of_mekiv_crystal', 'frozen_crown_encore'],
      finaleBanner: '❄ ARC FINALE: FROZEN PEAKS & DEEP MINES COMPLETE! ❄',
      epilogue: 'Lantern light warmed Fieg Snowfields while Dudbear forges and crystal choirs awoke beneath the earth.',
      rewardGold: 260,
      rewardSeed: 'spiny_seed',
    },
    {
      id: 'madora_tides_arc',
      title: 'Arc V: Tides of Madora & Lake Kilma',
      icon: '🐚',
      questIds: ['song_of_madora_tides', 'stag_of_white_forest', 'mist_of_lake_kilma', 'flames_of_gato_grottoes'],
      finaleBanner: '🐚 ARC FINALE: MADORA TIDES & KILMA COMPLETE! 🐚',
      epilogue: 'The White Stag bows, Lake Kilma gleams clear, and the Flame Abbot yields the sacred Ivory Feather.',
      rewardGold: 300,
      rewardSeed: 'oblong_seed',
    },
    {
      id: 'eternal_mythos_arc',
      title: 'Arc VI: Underworld & Eternal Citadel',
      icon: '👑',
      questIds: ['gates_of_underworld_abyss', 'spire_of_leires_mirrors', 'trial_of_eternal_citadel_i', 'trial_of_eternal_citadel_ii', 'apotheosis_of_mana_tree'],
      finaleBanner: '👑 GRAND SAGA FINALE: ETERNAL CITADEL CONQUERED! 👑',
      epilogue: 'Across twenty-four living Lands and six interwoven chronicles, your legend stands immortal in Fa’Diel.',
      rewardGold: 500,
      rewardSeed: 'oblong_seed',
    },
  ];

  const SAGA_SECRET_ENCOUNTERS = [
    {
      id: 'frostfire_vault',
      title: 'Secret: Frostfire Smith Vault',
      icon: '❄🔥',
      requireAnyResonance: ['frostfire_forge'],
      minPlacedLands: 5,
      rewardGold: 180,
      rewardMaterial: 'dragon_scale',
      desc: 'Awaken Frostfire Forge with 5+ Lands placed to reveal a legendary alloy cache!',
    },
    {
      id: 'sunken_pearl_cache',
      title: 'Secret: Sunken Pearl Armada',
      icon: '🐚',
      requireAnyResonance: ['sunken_archipelago'],
      minPlacedLands: 6,
      rewardGold: 200,
      rewardMaterial: 'star_quartz',
      desc: 'Awaken Sunken Archipelago with 6+ Lands placed to salvage a pearl-bound treasure chest!',
    },
    {
      id: 'abyssal_gate_echo',
      title: 'Secret: Abyssal Mirror Echo',
      icon: '☠',
      requireAnyResonance: ['abyssal_crown'],
      minPlacedLands: 8,
      rewardGold: 240,
      rewardMaterial: 'astral_gem',
      desc: 'Awaken Abyssal Crown with 8+ Lands placed to pierce the twilight mirror vault!',
    },
    {
      id: 'eternal_mythos_crown',
      title: 'Secret: Eternal Mythos Crown',
      icon: '👑',
      requireAnyResonance: ['eternal_mythos'],
      minPlacedLands: 10,
      rewardGold: 400,
      rewardMaterial: 'astral_gem',
      desc: 'Awaken Eternal Mythos with 10+ Lands placed to claim the Sovereign’s Starlight Crown!',
    },
  ];

  const SAGA_STORYBOOK_EVENTS = {
    silver_lantern: {
      npcName: 'Pippin', npcRole: 'Snowfield Faerie', npcIcon: '❄',
      portrait: 'assets/characters/npc_pippin_faerie.jpg',
      prompt: '"Brrr! Warm cocoa before climbing Fieg Snowfields, or pack crisp frost mint for speed?"',
      choices: [
        { id: 'cocoa', label: '☕ Spiced Snow Cocoa', sub: '+30% ST & Full Warmth Heal', boon: { label: '☕ Snow Cocoa (+30% ST)', healPct: 0.35, startSt: 30 }, diary: 'Sipped warm cocoa with Pippin atop Fieg Snowfields.' },
        { id: 'frost_mint', label: '🌿 Frost Mint Sprint', sub: '+14% Speed & +10% Crit', boon: { label: '🌿 Frost Mint (+14% Spd)', speedMult: 1.14, critBonus: 0.10 }, diary: 'Packed crisp frost mint for swift footing across the glacier.' },
      ],
    },
    obsidian_key: {
      npcName: 'Professor Cogsworth', npcRole: 'Mine Artificer', npcIcon: '⛏',
      portrait: 'assets/characters/npc_prof_cogsworth.jpg',
      prompt: '"Shall I oil your blade with ember grease, or tune your lantern for rare ore glints?"',
      choices: [
        { id: 'ember_oil', label: '🔥 Ember Grease', sub: '+15% ATK in Ulkan Mines', boon: { label: '🔥 Ember Grease (+15% ATK)', atkMult: 1.15 }, diary: 'Coated weapon with Ulkan ember grease.' },
        { id: 'ore_lens', label: '💎 Ore Glint Lens', sub: '+20% ST Charge & Spirit', boon: { label: '💎 Ore Lens (+20% ST)', stMult: 1.20, forceSpirit: true }, diary: 'Mounted a gleaming ore lens in Ulkan Mines.' },
      ],
    },
    starlight_lute: {
      npcName: 'Sister Prism', npcRole: 'Crystal Keeper', npcIcon: '💎',
      portrait: 'assets/characters/npc_sister_prism.jpg',
      prompt: '"The Crystal Wyrm listens to melody. Tune for thunderous strength or serene healing?"',
      choices: [
        { id: 'wyrm_hymn', label: '🎵 Resonant Hymn', sub: '+18% ATK vs Crystal Wyrm', boon: { label: '🎵 Resonant Hymn (+18% ATK)', atkMult: 1.18 }, diary: 'Tuned the Starlight Lute to shatter crystal armor.' },
        { id: 'calm_aria', label: '💧 Serene Aria', sub: '+35% ST & Heal', boon: { label: '💧 Serene Aria (+35% ST)', startSt: 35, healPct: 0.35 }, diary: 'Played a soothing aria before facing Veloria.' },
      ],
    },
    coral_flute: {
      npcName: 'Captain Dune', npcRole: 'Coast Mariner', npcIcon: '🐚',
      portrait: 'assets/characters/npc_captain_dune.jpg',
      prompt: '"Tide’s high at Madora Beach! Ride the fast surf or inspect glowing tidepools?"',
      choices: [
        { id: 'surf', label: '🌊 Ride the Surf', sub: '+15% Speed & +15% ST', boon: { label: '🌊 Surf Rush (+15% Spd/ST)', speedMult: 1.15, stMult: 1.15 }, diary: 'Rode the shimmering surf along Madora Beach.' },
        { id: 'tidepool', label: '✨ Glow Tidepool', sub: 'Guaranteed Spirit + +30% ST', boon: { label: '✨ Tidepool (+30% ST)', startSt: 30, forceSpirit: true }, diary: 'Befriended a singing tidepool spirit at Madora.' },
      ],
    },
    crimson_chalice: {
      npcName: 'Peddler Pip', npcRole: 'Twilight Peddler', npcIcon: '☠',
      portrait: 'assets/characters/npc_peddler_pip.jpg',
      prompt: '"Spooky rift ahead! One brave sip of starlight tonic before meeting Malakor?"',
      choices: [
        { id: 'star_tonic', label: '🌟 Starlight Tonic', sub: '+20% ATK & +25% ST', boon: { label: '🌟 Star Tonic (+20% ATK)', atkMult: 1.20, startSt: 25 }, diary: 'Drank Peddler Pip’s dazzling Starlight Tonic at the Underworld Gates.' },
        { id: 'ward_incense', label: '🛡 Ward Incense', sub: '+50% Heal & +15% Crit', boon: { label: '🛡 Ward Incense (+15% Crit)', healPct: 0.50, critBonus: 0.15 }, diary: 'Lit soothing ward incense before descending the twilight rift.' },
      ],
    },
    celestial_seed: {
      npcName: 'Seraphina', npcRole: "Eternity's Avatar", npcIcon: '👑',
      portrait: 'assets/characters/boss_aurelion.jpg',
      prompt: '"At the throne of twenty-four Lands, choose your final blessing for Eternity’s trial."',
      choices: [
        { id: 'dawn_blade', label: '☀ Blessing of Dawn', sub: '+25% ATK & +15% Crit', boon: { label: '☀ Dawn (+25% ATK)', atkMult: 1.25, critBonus: 0.15 }, diary: 'Chose the Blessing of Dawn atop the Citadel of Eternity.' },
        { id: 'infinite_mana', label: '👑 Blessing of Infinite Mana', sub: 'Full Heal, +60% ST & +25% ST Gain', boon: { label: '👑 Infinite Mana (+60% ST)', healPct: 1.0, startSt: 60, stMult: 1.25 }, diary: 'Embraced Infinite Mana before confronting Eternity’s Avatar.' },
      ],
    },
  };

  const SAGA_CACTUS_POEMS = {
    call_of_frozen_horizon: { title: 'Leaf XII: Cold Horizon', lines: 'Lantern glowed across the snow!\nTwelve new worlds began to grow!' },
    blizzard_of_fieg: { title: 'Leaf XIII: Snowball Hero', lines: 'Yeti roared and flurries blew!\nWarmest scarf still carried through!' },
    forge_of_ulkan_depths: { title: 'Leaf XIV: Iron Song', lines: 'Hammers rang in molten night!\nNew blade gleamed with forge-fire bright!' },
    echoes_of_mekiv_crystal: { title: 'Leaf XV: Crystal Wyrm', lines: 'Veloria sang in quartz so clear!\nHero’s melody conquered fear!' },
    song_of_madora_tides: { title: 'Leaf XVI: Seashell Tune', lines: 'Coral flute called rolling foam!\nGentle waves sang sailors home!' },
    stag_of_white_forest: { title: 'Leaf XVII: Pinewood Crown', lines: 'Antlers brushed the misty sky!\nWhite stag nodded as we passed by!' },
    mist_of_lake_kilma: { title: 'Leaf XVIII: Silver Falls', lines: 'Emerald bell cleared fog away!\nWaterfalls danced in bright sun-ray!' },
    flames_of_gato_grottoes: { title: 'Leaf XIX: Ember Vow', lines: 'Abbot bowed to steady flame!\nEven fire knew hero’s name!' },
    ruins_of_mindas_gale: { title: 'Leaf XX: Stone Wings', lines: 'Feather drifted through the stone!\nHigh winds crowned a realm our own!' },
    haunting_of_polpota_pier: { title: 'Leaf XXI: Lantern Docks', lines: 'Harbor ghosts began to cheer!\nGold coins clinked along the pier!' },
    gates_of_underworld_abyss: { title: 'Leaf XXII: Twilight Door', lines: 'Darkness roared behind the gate!\nStarlight shone and sealed our fate!' },
    apotheosis_of_mana_tree: { title: 'Leaf XXIII: Eternal Crown', lines: 'Twenty-four lands beneath the tree!\nGreatest story ever to be!' },
  };

  for (const e of Object.values(SAGA_ENEMIES)) {
    if (e.maxHp === undefined) e.maxHp = e.hp;
    if (e.windupSec === undefined) e.windupSec = e.isBoss ? 0.54 : 0.42;
    if (e.lungeSpeed === undefined) e.lungeSpeed = e.isBoss ? 325 : 285;
    if (!e.role) e.role = e.archetype || 'melee';
  }

  const api = {
    SAGA_ARTIFACTS,
    SAGA_SPIRIT_PROFILES,
    SAGA_RESONANCES,
    SAGA_ENEMIES,
    SAGA_BOSS_PHASE_SHIFTS,
    SAGA_ENCOUNTERS,
    SAGA_QUESTS,
    SAGA_ARCS,
    SAGA_SECRET_ENCOUNTERS,
    SAGA_STORYBOOK_EVENTS,
    SAGA_CACTUS_POEMS,
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.LOM = root.LOM || {};
    root.LOM.SagaExpansion = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
