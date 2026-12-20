/**
 * Fa'Diel Chronicles — Saga Epilogue Expansion (Full 36-Tile World Map).
 * Expands the game from 24 Lands / 31 Quests / 6 Arcs / 33 Enemies to:
 *   - 36 Artifacts & Lands (filling every single tile of the 6x6 World Map!)
 *   - 43 Episodic Fairytale Quests (12 new!)
 *   - 9 Story Arcs (3 new!) & 10 Mana/Resonance-Gated Secret Encounters (4 new!)
 *   - 17 World Resonances (6 new!)
 *   - 49 Enemy & Boss Types (12 new regular enemies + 4 new Multi-Phase Bosses = 12 Bosses!)
 *   - 12-Boss Astral Pantheon Gauntlet ('pantheon_boss_rush')
 *
 * Pure zero-build UMD/IIFE module merged into Schemas, WeaponStyles & StoryArcs.
 */
(function (root) {
  'use strict';

  const SAGA_EPILOGUE_ARTIFACTS = {
    glass_sands_hourglass: {
      id: 'glass_sands_hourglass',
      name: 'Glass Sands Hourglass',
      landName: 'Duma Desert',
      landType: 'dungeon',
      icon: '⏳',
      iconImg: 'assets/icons/artifact_sand_hourglass.jpg',
      primaryElement: 'fire',
      baseMana: { earth: 2, fire: 4, water: 0, wind: 2, light: 1, dark: 0 },
      radiation: { fire: 2, wind: 2, earth: 1 },
      encounterId: 'duma_desert_dunes',
      bgImage: 'assets/backgrounds/duma_dunes.jpg',
      palette: { sky: '#ffe4b5', washA: '#e09f3e', washB: '#f4a261', ground: '#b8834b' },
      flavor: 'Its crimson sand flows backward when a desert mirage remembers old kingdoms.',
    },
    sunken_astrolabe: {
      id: 'sunken_astrolabe',
      name: 'Sunken Astrolabe',
      landName: 'Sunken Spire',
      landType: 'dungeon',
      icon: '🌊',
      iconImg: 'assets/icons/artifact_sunken_bell.jpg',
      primaryElement: 'water',
      baseMana: { earth: 0, fire: 0, water: 4, wind: 1, light: 1, dark: 2 },
      radiation: { water: 3, dark: 1, light: 1 },
      encounterId: 'sunken_spire_depths',
      bgImage: 'assets/backgrounds/moonlit_marsh.jpg',
      palette: { sky: '#243b55', washA: '#486581', washB: '#62b0e8', ground: '#334e68' },
      flavor: 'A brass star-wheel pulled from a drowned observatory beneath the trench.',
    },
    clockwork_key: {
      id: 'clockwork_key',
      name: 'Clockwork Key',
      landName: 'Junkyard Automaton',
      landType: 'dungeon',
      icon: '⚙',
      iconImg: 'assets/icons/artifact_pocket_watch.jpg',
      primaryElement: 'wind',
      baseMana: { earth: 3, fire: 1, water: 0, wind: 4, light: 0, dark: 1 },
      radiation: { wind: 2, earth: 2, fire: 1 },
      encounterId: 'junkyard_foundry',
      bgImage: 'assets/backgrounds/junkyard_clockwork.jpg',
      palette: { sky: '#5c5552', washA: '#a38970', washB: '#d9c5b2', ground: '#6d5c4e' },
      flavor: 'Winds the hidden heartspring of an ancient bronze foundry.',
    },
    ivory_chalice: {
      id: 'ivory_chalice',
      name: 'Ivory Chalice',
      landName: 'Lucemia Spire',
      landType: 'boss',
      icon: '🕊',
      iconImg: 'assets/icons/artifact_glass_prism.jpg',
      primaryElement: 'light',
      baseMana: { earth: 0, fire: 0, water: 1, wind: 2, light: 5, dark: 1 },
      radiation: { light: 3, wind: 2 },
      encounterId: 'lucemia_spire_apex',
      bgImage: 'assets/backgrounds/lumina_sanctuary.jpg',
      palette: { sky: '#f8f4ff', washA: '#b8c0ff', washB: '#ffd6a5', ground: '#9fa8da' },
      flavor: 'Where the Chrono Sphinx weighs memories of every fallen age.',
    },
    cinder_tome: {
      id: 'cinder_tome',
      name: 'Cinder Tome',
      landName: 'Tower of Leires',
      landType: 'dungeon',
      icon: '📕',
      iconImg: 'assets/icons/artifact_flame_crystal.jpg',
      primaryElement: 'fire',
      baseMana: { earth: 1, fire: 5, water: 0, wind: 1, light: 1, dark: 1 },
      radiation: { fire: 3, dark: 1, wind: 1 },
      encounterId: 'tower_of_leires_ascent',
      bgImage: 'assets/backgrounds/ancient_ruins.jpg',
      palette: { sky: '#4b1d1d', washA: '#b83b3b', washB: '#ff9a3c', ground: '#5c2c24' },
      flavor: 'Charred pages whose ink turns molten whenever whispered aloud.',
    },
    lotus_prism: {
      id: 'lotus_prism',
      name: 'Lotus Prism',
      landName: 'Norn Peaks',
      landType: 'dungeon',
      icon: '🌬',
      iconImg: 'assets/icons/artifact_amber_harp.jpg',
      primaryElement: 'wind',
      baseMana: { earth: 1, fire: 0, water: 2, wind: 5, light: 2, dark: 0 },
      radiation: { wind: 3, light: 2, water: 1 },
      encounterId: 'norn_peaks_ridge',
      bgImage: 'assets/backgrounds/ss_buccaneer.jpg',
      palette: { sky: '#d8f3dc', washA: '#74c69d', washB: '#b7e4c7', ground: '#52796f' },
      flavor: 'High above the cloud-sea, three gale sisters keep watch over time.',
    },
    jade_compass: {
      id: 'jade_compass',
      name: 'Jade Compass',
      landName: 'Mekiv Deepway',
      landType: 'dungeon',
      icon: '🧭',
      iconImg: 'assets/icons/artifact_mossy_stone.jpg',
      primaryElement: 'earth',
      baseMana: { earth: 5, fire: 0, water: 2, wind: 0, light: 1, dark: 2 },
      radiation: { earth: 3, water: 1, dark: 1 },
      encounterId: 'mekiv_deepway_chasm',
      bgImage: 'assets/backgrounds/jumi_starlight_core.jpg',
      palette: { sky: '#1e352f', washA: '#3c6e71', washB: '#80ed99', ground: '#2f4858' },
      flavor: 'Its carved needle hums along ancient jade veins under the continent.',
    },
    astral_anchor: {
      id: 'astral_anchor',
      name: 'Astral Anchor',
      landName: 'Polpota Harbor',
      landType: 'boss',
      icon: '⚓',
      iconImg: 'assets/icons/artifact_ghost_compass.jpg',
      primaryElement: 'water',
      baseMana: { earth: 1, fire: 0, water: 5, wind: 2, light: 1, dark: 2 },
      radiation: { water: 3, wind: 2, dark: 1 },
      encounterId: 'polpota_harbor_quay',
      bgImage: 'assets/backgrounds/ss_buccaneer.jpg',
      palette: { sky: '#1d3557', washA: '#457b9d', washB: '#a8dadc', ground: '#2a3d4f' },
      flavor: 'Forged to tether the dread Kraken Thalassa beneath lantern-lit docks.',
    },
    golden_seed_pod: {
      id: 'golden_seed_pod',
      name: 'Golden Seed Pod',
      landName: 'Tree of Mana Roots',
      landType: 'dungeon',
      icon: '🌿',
      iconImg: 'assets/icons/artifact_mana_seed.jpg',
      primaryElement: 'earth',
      baseMana: { earth: 5, fire: 1, water: 3, wind: 1, light: 3, dark: 0 },
      radiation: { earth: 3, light: 2, water: 2 },
      encounterId: 'mana_roots_labyrinth',
      bgImage: 'assets/backgrounds/whispering_woods.jpg',
      palette: { sky: '#f4fce3', washA: '#69db7c', washB: '#ffd43b', ground: '#4d7c4f' },
      flavor: 'A luminous root-seed pulsing directly beneath the World Tree.',
    },
    phoenix_quill: {
      id: 'phoenix_quill',
      name: 'Phoenix Quill',
      landName: 'Gorgon Crater',
      landType: 'dungeon',
      icon: '🔥',
      iconImg: 'assets/icons/artifact_flame_crystal.jpg',
      primaryElement: 'fire',
      baseMana: { earth: 2, fire: 5, water: 0, wind: 3, light: 2, dark: 1 },
      radiation: { fire: 3, wind: 2, light: 1 },
      encounterId: 'gorgon_crater_rim',
      bgImage: 'assets/backgrounds/duma_dunes.jpg',
      palette: { sky: '#3d1515', washA: '#d9480f', washB: '#fcc419', ground: '#4a251c' },
      flavor: 'Still warm from writing the legends of the first sky-dragons.',
    },
    starfall_crown: {
      id: 'starfall_crown',
      name: 'Starfall Crown',
      landName: 'Celestial Observatory',
      landType: 'boss',
      icon: '🌙',
      iconImg: 'assets/icons/artifact_glass_prism.jpg',
      primaryElement: 'dark',
      baseMana: { earth: 0, fire: 1, water: 2, wind: 2, light: 2, dark: 5 },
      radiation: { dark: 3, light: 2, wind: 1 },
      encounterId: 'celestial_observatory_dome',
      bgImage: 'assets/backgrounds/jumi_starlight_core.jpg',
      palette: { sky: '#0f1024', washA: '#4c1d95', washB: '#c084fc', ground: '#241c3a' },
      flavor: 'Where Eclipse Empress Nyx traces constellations across midnight glass.',
    },
    eternal_prism: {
      id: 'eternal_prism',
      name: 'Eternal Prism',
      landName: 'Mana Sanctuary Apex',
      landType: 'boss',
      icon: '👑',
      iconImg: 'assets/icons/artifact_mana_seed.jpg',
      primaryElement: 'light',
      baseMana: { earth: 3, fire: 3, water: 3, wind: 3, light: 6, dark: 3 },
      radiation: { light: 3, earth: 2, fire: 2, water: 2, wind: 2, dark: 2 },
      encounterId: 'mana_sanctuary_apex_throne',
      bgImage: 'assets/backgrounds/mana_sanctuary.jpg',
      palette: { sky: '#fff9db', washA: '#74c0fc', washB: '#ffd43b', ground: '#6aa84f' },
      flavor: 'The crowning thirty-sixth Artifact, radiant atop the World Tree summit.',
    },
  };

  const SAGA_EPILOGUE_ENEMIES = {
    sand_wurm: {
      id: 'sand_wurm', name: 'Sand Wurm', archetype: 'brute', element: 'earth',
      hp: 155, atk: 18, xp: 52, gold: 48, speed: 92, color: '#c48f5a', accent: '#ffe082',
      drops: { material: 'dragon_scale', essence: 'earth', gold: 48 },
    },
    dune_djinn: {
      id: 'dune_djinn', name: 'Dune Djinn', archetype: 'caster', element: 'wind',
      hp: 120, atk: 20, xp: 56, gold: 52, speed: 122, color: '#f4a261', accent: '#e9c46a',
      drops: { material: 'star_quartz', essence: 'wind', gold: 52 },
    },
    abyssal_nautilus: {
      id: 'abyssal_nautilus', name: 'Abyssal Nautilus', archetype: 'tank', element: 'water',
      hp: 175, atk: 19, xp: 58, gold: 54, speed: 84, color: '#3b6ea5', accent: '#a8dadc',
      drops: { material: 'moon_dew', essence: 'water', gold: 54 },
    },
    junkyard_golem: {
      id: 'junkyard_golem', name: 'Junkyard Golem', archetype: 'brute', element: 'earth',
      hp: 195, atk: 22, xp: 62, gold: 58, speed: 78, color: '#8d7b68', accent: '#f1c40f',
      drops: { material: 'clockwork_gear', essence: 'earth', gold: 58 },
    },
    clockwork_harpy: {
      id: 'clockwork_harpy', name: 'Clockwork Harpy', archetype: 'skirmisher', element: 'wind',
      hp: 132, atk: 21, xp: 60, gold: 56, speed: 134, color: '#b08968', accent: '#90e0ef',
      drops: { material: 'clockwork_gear', essence: 'wind', gold: 56 },
    },
    tower_pyromancer: {
      id: 'tower_pyromancer', name: 'Tower Pyromancer', archetype: 'caster', element: 'fire',
      hp: 140, atk: 24, xp: 68, gold: 64, speed: 112, color: '#c1121f', accent: '#ffb703',
      drops: { material: 'cinder_shard', essence: 'fire', gold: 64 },
    },
    norn_valkyrie: {
      id: 'norn_valkyrie', name: 'Norn Valkyrie', archetype: 'skirmisher', element: 'wind',
      hp: 168, atk: 24, xp: 74, gold: 68, speed: 128, color: '#52b788', accent: '#fff3b0',
      drops: { material: 'star_quartz', essence: 'wind', gold: 68 },
    },
    deepway_basilisk: {
      id: 'deepway_basilisk', name: 'Deepway Basilisk', archetype: 'brute', element: 'earth',
      hp: 210, atk: 25, xp: 78, gold: 72, speed: 96, color: '#2d6a4f', accent: '#95d5b2',
      drops: { material: 'dragon_scale', essence: 'earth', gold: 72 },
    },
    harbor_corsair: {
      id: 'harbor_corsair', name: 'Harbor Corsair', archetype: 'skirmisher', element: 'water',
      hp: 162, atk: 24, xp: 76, gold: 74, speed: 120, color: '#457b9d', accent: '#ffd166',
      drops: { material: 'moon_dew', essence: 'water', gold: 74 },
    },
    root_guardian: {
      id: 'root_guardian', name: 'Root Guardian', archetype: 'tank', element: 'earth',
      hp: 235, atk: 26, xp: 86, gold: 80, speed: 86, color: '#4f772d', accent: '#ecf39e',
      drops: { material: 'moss_fiber', essence: 'earth', gold: 80 },
    },
    crater_drake: {
      id: 'crater_drake', name: 'Crater Drake', archetype: 'brute', element: 'fire',
      hp: 225, atk: 29, xp: 92, gold: 86, speed: 110, color: '#ae2012', accent: '#ee9b00',
      drops: { material: 'dragon_scale', essence: 'fire', gold: 86 },
    },
    celestial_seraph: {
      id: 'celestial_seraph', name: 'Astral Seraph', archetype: 'caster', element: 'light',
      hp: 215, atk: 30, xp: 98, gold: 92, speed: 124, color: '#7400b8', accent: '#ffe066',
      drops: { material: 'astral_gem', essence: 'light', gold: 92 },
    },
    chrono_sphinx_aeon: {
      id: 'chrono_sphinx_aeon', name: 'Chrono Sphinx Aeon', archetype: 'boss', isBoss: true, element: 'light',
      hp: 760, atk: 31, xp: 340, gold: 320, speed: 108, color: '#b5838d', accent: '#ffe66d',
      drops: { material: 'astral_gem', essence: 'light', gold: 320 },
    },
    abyssal_kraken_thalassa: {
      id: 'abyssal_kraken_thalassa', name: 'Kraken Thalassa', archetype: 'boss', isBoss: true, element: 'water',
      hp: 840, atk: 33, xp: 380, gold: 360, speed: 98, color: '#1d3557', accent: '#48cae4',
      drops: { material: 'dragon_scale', essence: 'water', gold: 360 },
    },
    eclipse_empress_nyx: {
      id: 'eclipse_empress_nyx', name: 'Eclipse Empress Nyx', archetype: 'boss', isBoss: true, element: 'dark',
      hp: 940, atk: 36, xp: 440, gold: 420, speed: 126, color: '#3c096c', accent: '#e0aaff',
      drops: { material: 'astral_gem', essence: 'dark', gold: 420 },
    },
    mana_sovereign_radiance: {
      id: 'mana_sovereign_radiance', name: 'Mana Sovereign Radiance', archetype: 'boss', isBoss: true, element: 'light',
      hp: 1120, atk: 40, xp: 560, gold: 520, speed: 122, color: '#f59f00', accent: '#fff9db',
      drops: { material: 'astral_gem', essence: 'light', gold: 520 },
    },
  };

  const SAGA_EPILOGUE_BOSS_PHASE_SHIFTS = {
    chrono_sphinx_aeon: {
      phase2Element: 'wind',
      phase2Banner: '⏳ AEON REWINDS TIME — GALE PHASE! ⏳',
      phase3Element: 'dark',
      phase3Banner: '⏳ AEON UNRAVELS THE HOURGLASS — ECLIPSE PHASE! ⏳',
    },
    abyssal_kraken_thalassa: {
      phase2Element: 'dark',
      phase2Banner: '🌊 THALASSA DRAGS DOWN THE SUN — ABYSS PHASE! 🌊',
      phase3Element: 'wind',
      phase3Banner: '🌊 THALASSA CALLS THE MAELSTROM — TEMPEST PHASE! 🌊',
    },
    eclipse_empress_nyx: {
      phase2Element: 'fire',
      phase2Banner: '🌙 NYX IGNITES A FALLEN STAR — NOVA PHASE! 🌙',
      phase3Element: 'light',
      phase3Banner: '🌙 NYX SHATTERS THE ZENITH — RADIANCE PHASE! 🌙',
    },
    mana_sovereign_radiance: {
      phase2Element: 'earth',
      phase2Banner: '👑 RADIANCE WAKES THE WORLD ROOTS — GAIA PHASE! 👑',
      phase3Element: 'dark',
      phase3Banner: '👑 RADIANCE BALANCES ALL MANA — APOTHEOSIS PHASE! 👑',
    },
  };

  const SAGA_EPILOGUE_ENCOUNTERS = {
    duma_desert_dunes: {
      id: 'duma_desert_dunes', title: 'Duma Desert — Mirage Dunes', bgImage: 'assets/backgrounds/duma_dunes.jpg',
      waves: [
        [{ type: 'sand_wurm', x: 640, z: 335 }, { type: 'dune_djinn', x: 760, z: 375 }],
        [{ type: 'dune_djinn', x: 620, z: 325 }, { type: 'sand_wurm', x: 720, z: 365 }, { type: 'dune_djinn', x: 810, z: 395 }],
      ],
    },
    sunken_spire_depths: {
      id: 'sunken_spire_depths', title: 'Sunken Spire — Drowned Observatory', bgImage: 'assets/backgrounds/moonlit_marsh.jpg',
      waves: [
        [{ type: 'abyssal_nautilus', x: 640, z: 335 }, { type: 'abyssal_nautilus', x: 760, z: 380 }],
        [{ type: 'abyssal_nautilus', x: 620, z: 325 }, { type: 'harbor_corsair', x: 730, z: 360 }, { type: 'abyssal_nautilus', x: 820, z: 395 }],
      ],
    },
    junkyard_foundry: {
      id: 'junkyard_foundry', title: 'Junkyard Automaton — Brass Foundry', bgImage: 'assets/backgrounds/junkyard_clockwork.jpg',
      waves: [
        [{ type: 'junkyard_golem', x: 640, z: 340 }, { type: 'clockwork_harpy', x: 760, z: 375 }],
        [{ type: 'clockwork_harpy', x: 620, z: 320 }, { type: 'junkyard_golem', x: 720, z: 365 }, { type: 'clockwork_harpy', x: 810, z: 400 }],
      ],
    },
    lucemia_spire_apex: {
      id: 'lucemia_spire_apex', title: 'Lucemia Spire — Hall of Aeons', bgImage: 'assets/backgrounds/lumina_sanctuary.jpg',
      waves: [
        [{ type: 'clockwork_harpy', x: 640, z: 335 }, { type: 'dune_djinn', x: 750, z: 375 }],
        [{ type: 'chrono_sphinx_aeon', x: 700, z: 355 }],
      ],
    },
    tower_of_leires_ascent: {
      id: 'tower_of_leires_ascent', title: 'Tower of Leires — Crimson Stair', bgImage: 'assets/backgrounds/ancient_ruins.jpg',
      waves: [
        [{ type: 'tower_pyromancer', x: 640, z: 335 }, { type: 'sand_wurm', x: 760, z: 375 }],
        [{ type: 'tower_pyromancer', x: 620, z: 325 }, { type: 'tower_pyromancer', x: 730, z: 365 }, { type: 'crater_drake', x: 820, z: 395 }],
      ],
    },
    norn_peaks_ridge: {
      id: 'norn_peaks_ridge', title: 'Norn Peaks — Gale Summit', bgImage: 'assets/backgrounds/ss_buccaneer.jpg',
      waves: [
        [{ type: 'norn_valkyrie', x: 640, z: 335 }, { type: 'clockwork_harpy', x: 760, z: 380 }],
        [{ type: 'norn_valkyrie', x: 620, z: 320 }, { type: 'norn_valkyrie', x: 725, z: 360 }, { type: 'celestial_seraph', x: 820, z: 395 }],
      ],
    },
    mekiv_deepway_chasm: {
      id: 'mekiv_deepway_chasm', title: 'Mekiv Deepway — Jade Chasm', bgImage: 'assets/backgrounds/jumi_starlight_core.jpg',
      waves: [
        [{ type: 'deepway_basilisk', x: 640, z: 335 }, { type: 'abyssal_nautilus', x: 760, z: 375 }],
        [{ type: 'deepway_basilisk', x: 620, z: 325 }, { type: 'junkyard_golem', x: 730, z: 365 }, { type: 'deepway_basilisk', x: 820, z: 395 }],
      ],
    },
    polpota_harbor_quay: {
      id: 'polpota_harbor_quay', title: 'Polpota Harbor — Kraken Pier', bgImage: 'assets/backgrounds/ss_buccaneer.jpg',
      waves: [
        [{ type: 'harbor_corsair', x: 640, z: 335 }, { type: 'abyssal_nautilus', x: 760, z: 375 }],
        [{ type: 'abyssal_kraken_thalassa', x: 700, z: 355 }],
      ],
    },
    mana_roots_labyrinth: {
      id: 'mana_roots_labyrinth', title: 'Tree of Mana Roots — Golden Vault', bgImage: 'assets/backgrounds/whispering_woods.jpg',
      waves: [
        [{ type: 'root_guardian', x: 640, z: 335 }, { type: 'deepway_basilisk', x: 760, z: 375 }],
        [{ type: 'root_guardian', x: 620, z: 325 }, { type: 'norn_valkyrie', x: 730, z: 365 }, { type: 'root_guardian', x: 820, z: 395 }],
      ],
    },
    gorgon_crater_rim: {
      id: 'gorgon_crater_rim', title: 'Gorgon Crater — Caldera Rim', bgImage: 'assets/backgrounds/duma_dunes.jpg',
      waves: [
        [{ type: 'crater_drake', x: 640, z: 335 }, { type: 'tower_pyromancer', x: 760, z: 375 }],
        [{ type: 'crater_drake', x: 620, z: 325 }, { type: 'crater_drake', x: 730, z: 365 }, { type: 'celestial_seraph', x: 820, z: 395 }],
      ],
    },
    celestial_observatory_dome: {
      id: 'celestial_observatory_dome', title: 'Celestial Observatory — Starlight Dome', bgImage: 'assets/backgrounds/jumi_starlight_core.jpg',
      waves: [
        [{ type: 'celestial_seraph', x: 640, z: 335 }, { type: 'norn_valkyrie', x: 760, z: 375 }],
        [{ type: 'eclipse_empress_nyx', x: 700, z: 355 }],
      ],
    },
    mana_sanctuary_apex_throne: {
      id: 'mana_sanctuary_apex_throne', title: 'Mana Sanctuary Apex — World Tree Crown', bgImage: 'assets/backgrounds/mana_sanctuary.jpg',
      waves: [
        [{ type: 'root_guardian', x: 620, z: 325 }, { type: 'celestial_seraph', x: 760, z: 375 }],
        [{ type: 'crater_drake', x: 630, z: 330 }, { type: 'deepway_basilisk', x: 750, z: 375 }],
        [{ type: 'mana_sovereign_radiance', x: 700, z: 355 }],
      ],
    },
    secret_chrono_rift: {
      id: 'secret_chrono_rift', title: 'Secret: Chrono Rift Vault', bgImage: 'assets/backgrounds/lumina_sanctuary.jpg',
      waves: [
        [{ type: 'dune_djinn', x: 630, z: 330 }, { type: 'clockwork_harpy', x: 760, z: 375 }],
        [{ type: 'chrono_sphinx_aeon', x: 700, z: 355 }],
      ],
    },
    secret_abyssal_trench: {
      id: 'secret_abyssal_trench', title: 'Secret: Abyssal Trench', bgImage: 'assets/backgrounds/ss_buccaneer.jpg',
      waves: [
        [{ type: 'abyssal_nautilus', x: 630, z: 330 }, { type: 'harbor_corsair', x: 760, z: 375 }],
        [{ type: 'abyssal_kraken_thalassa', x: 700, z: 355 }],
      ],
    },
    secret_celestial_eclipse: {
      id: 'secret_celestial_eclipse', title: 'Secret: Celestial Eclipse', bgImage: 'assets/backgrounds/jumi_starlight_core.jpg',
      waves: [
        [{ type: 'celestial_seraph', x: 630, z: 330 }, { type: 'tower_pyromancer', x: 760, z: 375 }],
        [{ type: 'eclipse_empress_nyx', x: 700, z: 355 }],
      ],
    },
    secret_mana_genesis: {
      id: 'secret_mana_genesis', title: 'Secret: Mana Genesis', bgImage: 'assets/backgrounds/mana_sanctuary.jpg',
      waves: [
        [{ type: 'root_guardian', x: 630, z: 330 }, { type: 'crater_drake', x: 760, z: 375 }],
        [{ type: 'mana_sovereign_radiance', x: 700, z: 355 }],
      ],
    },
    pantheon_boss_rush: {
      id: 'pantheon_boss_rush',
      title: '12-Boss Astral Pantheon Gauntlet',
      bgImage: 'assets/backgrounds/mana_sanctuary.jpg',
      isBossRush: true,
      waves: [
        [{ type: 'lord_brambelot', x: 700, z: 355 }],
        [{ type: 'jumi_guardian', x: 700, z: 355 }],
        [{ type: 'arch_dragon_aurelion', x: 700, z: 355 }],
        [{ type: 'crystal_wyrm_veloria', x: 700, z: 355 }],
        [{ type: 'flame_abbot_ignis', x: 700, z: 355 }],
        [{ type: 'dread_lord_malakor', x: 700, z: 355 }],
        [{ type: 'mirror_phantom_noir', x: 700, z: 355 }],
        [{ type: 'seraphina_mana_avatar', x: 700, z: 355 }],
        [{ type: 'chrono_sphinx_aeon', x: 700, z: 355 }],
        [{ type: 'abyssal_kraken_thalassa', x: 700, z: 355 }],
        [{ type: 'eclipse_empress_nyx', x: 700, z: 355 }],
        [{ type: 'mana_sovereign_radiance', x: 700, z: 355 }],
      ],
    },
  };

  const SAGA_EPILOGUE_QUESTS = [
    {
      id: 'mirage_of_duma_sands', title: 'Mirage of Duma Sands', arc: 'Sands of Eternity I',
      npcName: 'Nomad Rael', npcRole: 'Sand Guide', npcIcon: '⏳',
      npcPortrait: 'assets/characters/npc_captain_dune.jpg',
      trigger: { requiredArtifacts: ['mailbox', 'glass_sands_hourglass'] },
      targetArtifactId: 'glass_sands_hourglass',
      introLine: 'Follow the backward-flowing hourglass across Duma Desert! Claim the Sunken Astrolabe from the shifting dunes!',
      outroLine: 'The desert wind remembers your stride—take this Sunken Astrolabe toward the drowned observatory!',
      rewards: { artifactId: 'sunken_astrolabe', materials: { cinder_shard: 2, star_quartz: 1 }, essences: { fire: 3, wind: 2 }, gold: 360 },
    },
    {
      id: 'astrolabe_of_the_trench', title: 'Astrolabe of the Trench', arc: 'Sands of Eternity II',
      npcName: 'Cartographer Miri', npcRole: 'Deep-Sea Scholar', npcIcon: '🌊',
      npcPortrait: 'assets/characters/npc_sister_prism.jpg',
      trigger: { requiredArtifacts: ['mailbox', 'sunken_astrolabe'] },
      targetArtifactId: 'sunken_astrolabe',
      introLine: 'Abyssal Nautilus shells guard the drowned star-wheel! Recover it to unlock the Clockwork Key!',
      outroLine: 'The stars beneath the sea shine clear again! Here is the Clockwork Key for the Junkyard Automaton!',
      rewards: { artifactId: 'clockwork_key', materials: { moon_dew: 2, star_quartz: 1 }, essences: { water: 3, dark: 2 }, gold: 375 },
    },
    {
      id: 'heartspring_of_junkyard', title: 'Heartspring of Junkyard', arc: 'Sands of Eternity III',
      npcName: 'Professor Cogsworth', npcRole: 'Master Artificer', npcIcon: '⚙',
      npcPortrait: 'assets/characters/npc_prof_cogsworth.jpg',
      trigger: { requiredArtifacts: ['mailbox', 'clockwork_key'] },
      targetArtifactId: 'clockwork_key',
      introLine: 'Wind the dormant brass foundry and quiet its clockwork harpies! The Ivory Chalice waits above!',
      outroLine: 'Splendid ticking! Take this Ivory Chalice straight to Lucemia Spire!',
      rewards: { artifactId: 'ivory_chalice', materials: { clockwork_gear: 2, moss_fiber: 1 }, essences: { wind: 3, earth: 2 }, gold: 390 },
    },
    {
      id: 'riddle_of_chrono_sphinx', title: 'Riddle of the Chrono Sphinx', arc: 'Sands of Eternity IV',
      npcName: 'Sister Prism', npcRole: 'Apex Keeper', npcIcon: '🕊',
      npcPortrait: 'assets/characters/npc_sister_prism.jpg',
      trigger: { requiredArtifacts: ['mailbox', 'ivory_chalice'] },
      targetArtifactId: 'ivory_chalice',
      introLine: 'Chrono Sphinx Aeon weighs every memory atop Lucemia Spire! Claim the Cinder Tome upon victory!',
      outroLine: 'Time bows to your courage! Take the Cinder Tome to begin the Tides of the Abyss!',
      rewards: { artifactId: 'cinder_tome', materials: { astral_gem: 2, star_quartz: 2 }, essences: { light: 4, wind: 2 }, gold: 460 },
    },
    {
      id: 'grimoire_of_leires', title: 'Grimoire of Leires', arc: 'Tides of the Abyss I',
      npcName: 'Ash Scholar Orin', npcRole: 'Tower Archivist', npcIcon: '📕',
      npcPortrait: 'assets/characters/npc_peddler_pip.jpg',
      trigger: { requiredArtifacts: ['mailbox', 'cinder_tome'] },
      targetArtifactId: 'cinder_tome',
      introLine: 'Ascend the crimson stairs of the Tower of Leires and reclaim the molten tome! The Lotus Prism awaits!',
      outroLine: 'Not a single page burned away! Carry this Lotus Prism up to Norn Peaks!',
      rewards: { artifactId: 'lotus_prism', materials: { cinder_shard: 2, astral_gem: 1 }, essences: { fire: 4, dark: 2 }, gold: 410 },
    },
    {
      id: 'gale_sisters_of_norn', title: 'Gale Sisters of Norn', arc: 'Tides of the Abyss II',
      npcName: 'Windrunner Lyra', npcRole: 'Peak Scout', npcIcon: '🌬',
      npcPortrait: 'assets/characters/npc_pippin.jpg',
      trigger: { requiredArtifacts: ['mailbox', 'lotus_prism'] },
      targetArtifactId: 'lotus_prism',
      introLine: 'Prove your stride before the Valkyries of Norn Peaks to claim the Jade Compass!',
      outroLine: 'The high winds sing your name! Follow the Jade Compass into Mekiv Deepway!',
      rewards: { artifactId: 'jade_compass', materials: { star_quartz: 2, moon_dew: 1 }, essences: { wind: 4, light: 2 }, gold: 425 },
    },
    {
      id: 'veins_of_mekiv_deepway', title: 'Veins of Mekiv Deepway', arc: 'Tides of the Abyss III',
      npcName: 'Dudbear Foreman', npcRole: 'Deep Delver', npcIcon: '🧭',
      npcPortrait: 'assets/characters/npc_prof_cogsworth.jpg',
      trigger: { requiredArtifacts: ['mailbox', 'jade_compass'] },
      targetArtifactId: 'jade_compass',
      introLine: 'Chart the jade fissures beneath the ancient caverns and unlock the Astral Anchor!',
      outroLine: 'Duba-good! Take this Astral Anchor to Polpota Harbor before Thalassa wakes!',
      rewards: { artifactId: 'astral_anchor', materials: { dragon_scale: 2, moss_fiber: 2 }, essences: { earth: 4, water: 2 }, gold: 440 },
    },
    {
      id: 'tether_of_thalassa', title: 'Tether of Thalassa', arc: 'Tides of the Abyss IV',
      npcName: 'Captain Dune', npcRole: 'Harbor Master', npcIcon: '⚓',
      npcPortrait: 'assets/characters/npc_captain_dune.jpg',
      trigger: { requiredArtifacts: ['mailbox', 'astral_anchor'] },
      targetArtifactId: 'astral_anchor',
      introLine: 'Subdue Kraken Thalassa before it swallows Polpota Harbor! Win the Golden Seed Pod!',
      outroLine: 'Fair seas forever! Carry the Golden Seed Pod beneath the roots of the World Tree!',
      rewards: { artifactId: 'golden_seed_pod', materials: { moon_dew: 2, dragon_scale: 2, astral_gem: 1 }, essences: { water: 4, wind: 2 }, gold: 520 },
    },
    {
      id: 'heartroots_of_mana', title: 'Heartroots of Mana', arc: 'Crown of the Mana Tree I',
      npcName: 'Trent Elder', npcRole: 'Orchard Guardian', npcIcon: '🌿',
      npcPortrait: 'assets/characters/npc_pippin.jpg',
      trigger: { requiredArtifacts: ['mailbox', 'golden_seed_pod'] },
      targetArtifactId: 'golden_seed_pod',
      introLine: 'Defend the golden seed deep inside the World Tree roots to claim the Phoenix Quill!',
      outroLine: 'Every leaf whispers gratitude! Bear this Phoenix Quill to Gorgon Crater!',
      rewards: { artifactId: 'phoenix_quill', materials: { moss_fiber: 3, astral_gem: 1 }, essences: { earth: 4, light: 3 }, gold: 470 },
    },
    {
      id: 'ashes_of_gorgon_crater', title: 'Ashes of Gorgon Crater', arc: 'Crown of the Mana Tree II',
      npcName: 'Dragonkeeper Sol', npcRole: 'Crater Warden', npcIcon: '🔥',
      npcPortrait: 'assets/characters/npc_captain_dune.jpg',
      trigger: { requiredArtifacts: ['mailbox', 'phoenix_quill'] },
      targetArtifactId: 'phoenix_quill',
      introLine: 'Retrieve the Phoenix Quill from brooding crater drakes to unseal the Starfall Crown!',
      outroLine: 'Drakes kneel before you! Ascend to the Celestial Observatory with this Starfall Crown!',
      rewards: { artifactId: 'starfall_crown', materials: { dragon_scale: 2, cinder_shard: 2 }, essences: { fire: 4, wind: 3 }, gold: 495 },
    },
    {
      id: 'eclipse_of_observatory', title: 'Eclipse of the Observatory', arc: 'Crown of the Mana Tree III',
      npcName: 'Astronomer Vael', npcRole: 'Star Reader', npcIcon: '🌙',
      npcPortrait: 'assets/characters/npc_prof_cogsworth.jpg',
      trigger: { requiredArtifacts: ['mailbox', 'starfall_crown'] },
      targetArtifactId: 'starfall_crown',
      introLine: 'Topple Eclipse Empress Nyx beneath the midnight dome to reveal the final Eternal Prism!',
      outroLine: 'All constellations align! Hold high the Eternal Prism—thirty-sixth Land of Fa’Diel!',
      rewards: { artifactId: 'eternal_prism', materials: { astral_gem: 2, star_quartz: 2 }, essences: { dark: 4, light: 3 }, gold: 560 },
    },
    {
      id: 'crown_of_the_eternal_prism', title: 'Crown of the Eternal Prism', arc: 'Crown of the Mana Tree IV',
      npcName: 'Mana Goddess', npcRole: 'Heart of Fa’Diel', npcIcon: '👑',
      npcPortrait: 'assets/characters/boss_aurelion.jpg',
      trigger: { requiredArtifacts: ['mailbox', 'eternal_prism'] },
      targetArtifactId: 'eternal_prism',
      introLine: 'Complete all thirty-six Lands on the parchment and face Mana Sovereign Radiance atop the World Tree!',
      outroLine: 'Every tile sings in harmony! Your chronicle shall echo across Fa’Diel for all eternity!',
      rewards: { materials: { astral_gem: 3, dragon_scale: 2, star_quartz: 2 }, essences: { light: 5, earth: 3, fire: 3, water: 3, wind: 3, dark: 3 }, gold: 800 },
    },
  ];

  const SAGA_EPILOGUE_ARCS = [
    {
      id: 'arc_sands_of_eternity',
      title: 'Arc VII: Sands of Eternity',
      icon: '⏳',
      questIds: ['mirage_of_duma_sands', 'astrolabe_of_the_trench', 'heartspring_of_junkyard', 'riddle_of_chrono_sphinx'],
      finaleBanner: '⏳ ARC FINALE: SANDS OF ETERNITY COMPLETE! ⏳',
      epilogue: 'Time flows true once more across Duma Desert, Sunken Spire, and Lucemia Apex.',
      rewardGold: 340,
      rewardSeed: 'spiny_seed',
    },
    {
      id: 'arc_tides_of_the_abyss',
      title: 'Arc VIII: Tides of the Abyss',
      icon: '⚓',
      questIds: ['grimoire_of_leires', 'gale_sisters_of_norn', 'veins_of_mekiv_deepway', 'tether_of_thalassa'],
      finaleBanner: '⚓ ARC FINALE: TIDES OF THE ABYSS COMPLETE! ⚓',
      epilogue: 'From Leires flame to Kraken Thalassa’s deep, every sea and peak bows to your banner.',
      rewardGold: 380,
      rewardSeed: 'oblong_seed',
    },
    {
      id: 'arc_crown_of_the_mana_tree',
      title: 'Arc IX: Crown of the Mana Tree',
      icon: '👑',
      questIds: ['heartroots_of_mana', 'ashes_of_gorgon_crater', 'eclipse_of_observatory', 'crown_of_the_eternal_prism'],
      finaleBanner: '👑 ARC FINALE: FULL 36-LAND MANA CHRONICLE COMPLETE! 👑',
      epilogue: 'Every tile on Fa’Diel’s sacred parchment shines alive beneath the eternal canopy of Mana.',
      rewardGold: 550,
      rewardSeed: 'crooked_seed',
    },
  ];

  const SAGA_EPILOGUE_SECRET_ENCOUNTERS = [
    {
      id: 'secret_chrono_rift',
      title: 'Secret: Chrono Rift Vault',
      icon: '⏳',
      requireResonance: 'hourglass_foundry',
      orMinTileMana: 11,
      rewardGold: 220,
      rewardMaterial: 'star_quartz',
      desc: 'Awaken Hourglass Foundry Resonance or raise a Land to Mana ≥ 11 to unlock the Chrono Rift!',
    },
    {
      id: 'secret_abyssal_trench',
      title: 'Secret: Abyssal Trench',
      icon: '🌊',
      requireResonance: 'kraken_beacon',
      minPlacedLands: 16,
      rewardGold: 240,
      rewardMaterial: 'moon_dew',
      desc: 'Awaken Kraken Beacon Resonance with 16+ placed Lands to surface Thalassa’s hidden vault!',
    },
    {
      id: 'secret_celestial_eclipse',
      title: 'Secret: Celestial Eclipse',
      icon: '🌙',
      requireResonance: 'starfall_observatory',
      minPlacedLands: 24,
      rewardGold: 280,
      rewardMaterial: 'astral_gem',
      desc: 'Awaken Starfall Observatory Resonance with 24+ placed Lands to breach Nyx’s eclipse!',
    },
    {
      id: 'secret_mana_genesis',
      title: 'Secret: Mana Genesis',
      icon: '👑',
      requireResonance: 'full_world_tapestry',
      minPlacedLands: 30,
      rewardGold: 420,
      rewardMaterial: 'astral_gem',
      desc: 'Place 30+ Lands and awaken Full World Tapestry to confront Mana Genesis!',
    },
  ];

  const SAGA_EPILOGUE_RESONANCES = [
    {
      id: 'hourglass_foundry', name: 'Hourglass Foundry', icon: '⏳',
      anchor: 'glass_sands_hourglass', partners: ['clockwork_key', 'sand_hourglass'],
      hpBonus: 16, atkBonus: 5, stMult: 1.08, lootBonus: 14,
      desc: 'Place Glass Sands Hourglass beside Clockwork Key or Sand Hourglass -> +16 HP, +5 ATK, +8% ST & +14% Loot!',
    },
    {
      id: 'sunken_chronicle', name: 'Sunken Chronicle', icon: '📜',
      anchor: 'sunken_astrolabe', partners: ['ivory_chalice', 'sunken_bell'],
      hpBonus: 18, atkBonus: 4, stMult: 1.15, lootBonus: 16,
      desc: 'Place Sunken Astrolabe beside Ivory Chalice or Sunken Bell -> +18 HP, +4 ATK, +15% ST & +16% Loot!',
    },
    {
      id: 'crimson_gale', name: 'Crimson Gale', icon: '🌬',
      anchor: 'cinder_tome', partners: ['lotus_prism', 'flame_crystal'],
      hpBonus: 14, atkBonus: 6, stMult: 1.10, lootBonus: 14,
      desc: 'Place Cinder Tome beside Lotus Prism or Flame Crystal -> +14 HP, +6 ATK, +10% ST & +14% Loot!',
    },
    {
      id: 'kraken_beacon', name: 'Kraken Beacon', icon: '⚓',
      anchor: 'astral_anchor', partners: ['jade_compass', 'ghost_compass'],
      hpBonus: 26, atkBonus: 5, stMult: 1.08, lootBonus: 18,
      desc: 'Place Astral Anchor beside Jade Compass or Ghostly Compass -> +26 HP, +5 ATK, +8% ST & +18% Loot!',
    },
    {
      id: 'phoenix_canopy', name: 'Phoenix Canopy', icon: '🔥',
      anchor: 'golden_seed_pod', partners: ['phoenix_quill', 'amber_egg'],
      hpBonus: 28, atkBonus: 6, stMult: 1.12, lootBonus: 16,
      desc: 'Place Golden Seed Pod beside Phoenix Quill or Amber Egg -> +28 HP, +6 ATK, +12% ST & +16% Loot!',
    },
    {
      id: 'starfall_observatory', name: 'Starfall Observatory', icon: '🌙',
      anchor: 'starfall_crown', partners: ['eternal_prism', 'glass_prism'],
      hpBonus: 22, atkBonus: 8, stMult: 1.18, lootBonus: 22,
      desc: 'Place Starfall Crown beside Eternal Prism or Glass Prism -> +22 HP, +8 ATK, +18% ST & +22% Loot!',
    },
    {
      id: 'full_world_tapestry', name: 'Full World Tapestry', icon: '👑',
      anchor: 'eternal_prism', partners: ['mana_seed', 'celestial_seed'],
      hpBonus: 36, atkBonus: 10, stMult: 1.25, lootBonus: 30,
      desc: 'Place Eternal Prism beside Seed of Mana or Celestial Seed -> +36 HP, +10 ATK, +25% ST & +30% Loot!',
    },
  ];

  const SAGA_EPILOGUE_STORYBOOK_EVENTS = {
    glass_sands_hourglass: {
      npcName: 'Nomad Rael', npcRole: 'Sand Guide', npcIcon: '⏳',
      portrait: 'assets/characters/npc_captain_dune.jpg',
      prompt: '"The dunes shift fast. Ride the mirage wind or sip cool oasis water?"',
      choices: [
        { id: 'mirage_wind', label: '🌪 Mirage Wind', sub: '+16% Speed & +10% Crit', boon: { label: '🌪 Mirage Wind (+16% Spd)', speedMult: 1.16, critBonus: 0.10 }, diary: 'Crossed Duma Desert atop a shimmering mirage wind.' },
        { id: 'oasis_water', label: '💧 Oasis Water', sub: '+40% Heal & +25% ST', boon: { label: '💧 Oasis (+25% ST)', healPct: 0.40, startSt: 25 }, diary: 'Rested by Duma’s secret singing oasis.' },
      ],
    },
    ivory_chalice: {
      npcName: 'Sister Prism', npcRole: 'Apex Keeper', npcIcon: '🕊',
      portrait: 'assets/characters/npc_sister_prism.jpg',
      prompt: '"Aeon watches from the highest stair. Drink wisdom or steel your courage?"',
      choices: [
        { id: 'wisdom', label: '✨ Chalice of Wisdom', sub: '+30% ST Gain & Force Spirit', boon: { label: '✨ Wisdom (+30% ST)', stMult: 1.30, forceSpirit: true }, diary: 'Shared the Ivory Chalice beneath Lucemia’s prism sky.' },
        { id: 'courage', label: '⚔ Chalice of Courage', sub: '+22% ATK & +12% Crit', boon: { label: '⚔ Courage (+22% ATK)', atkMult: 1.22, critBonus: 0.12 }, diary: 'Raised a bold toast before challenging Chrono Sphinx Aeon.' },
      ],
    },
    astral_anchor: {
      npcName: 'Captain Dune', npcRole: 'Harbor Master', npcIcon: '⚓',
      portrait: 'assets/characters/npc_captain_dune.jpg',
      prompt: '"Thalassa stirs beneath Polpota’s pier! Harpoon volley or steady sea-legs?"',
      choices: [
        { id: 'harpoon', label: '🔱 Harpoon Volley', sub: '+20% ATK vs Thalassa', boon: { label: '🔱 Harpoon (+20% ATK)', atkMult: 1.20 }, diary: 'Loaded gilded harpoons along Polpota Harbor.' },
        { id: 'sealegs', label: '🛡 Steady Sea-Legs', sub: '+45% Heal & +30% ST', boon: { label: '🛡 Sea-Legs (+30% ST)', healPct: 0.45, startSt: 30 }, diary: 'Braced for the tidal roar of Kraken Thalassa.' },
      ],
    },
    starfall_crown: {
      npcName: 'Astronomer Vael', npcRole: 'Star Reader', npcIcon: '🌙',
      portrait: 'assets/characters/npc_prof_cogsworth.jpg',
      prompt: '"Empress Nyx aligns the eclipse. Align your blade with starlight or shadow?"',
      choices: [
        { id: 'starlight', label: '🌟 Starlight Alignment', sub: '+24% ATK & +15% Crit', boon: { label: '🌟 Starlight (+24% ATK)', atkMult: 1.24, critBonus: 0.15 }, diary: 'Aligned blade with the zenith star inside Celestial Observatory.' },
        { id: 'eclipse_ward', label: '🌙 Eclipse Ward', sub: 'Full Heal & +45% ST', boon: { label: '🌙 Eclipse Ward (+45% ST)', healPct: 1.0, startSt: 45 }, diary: 'Wove a quiet lunar ward before facing Nyx.' },
      ],
    },
    eternal_prism: {
      npcName: 'Mana Sovereign', npcRole: 'Tree Guardian', npcIcon: '👑',
      portrait: 'assets/characters/boss_aurelion.jpg',
      prompt: '"Thirty-six Lands breathe beneath your hands. Claim the final blessing of the World Tree."',
      choices: [
        { id: 'apex_power', label: '👑 Crown of Radiance', sub: '+30% ATK & +20% Crit', boon: { label: '👑 Radiance (+30% ATK)', atkMult: 1.30, critBonus: 0.20 }, diary: 'Accepted the Crown of Radiance at the Mana Sanctuary Apex.' },
        { id: 'apex_harmony', label: '🌿 Harmony of 36 Lands', sub: 'Full Heal, +80% ST & +30% ST Gain', boon: { label: '🌿 Harmony (+80% ST)', healPct: 1.0, startSt: 80, stMult: 1.30 }, diary: 'United all thirty-six Lands in harmony before the Sovereign.' },
      ],
    },
    golden_seed_pod: {
      npcName: 'Pippin', npcRole: 'Root Scout', npcIcon: '🌿',
      portrait: 'assets/characters/npc_pippin.jpg',
      prompt: '"The roots glow like honey! Gather golden nectar or sprint along the canopy bridge?"',
      choices: [
        { id: 'nectar', label: '🍯 Golden Nectar', sub: '+50% Heal & Force Spirit', boon: { label: '🍯 Nectar (+50% Heal)', healPct: 0.50, forceSpirit: true }, diary: 'Tasted luminous root-nectar beneath the World Tree.' },
        { id: 'bridge', label: '🍃 Canopy Sprint', sub: '+18% Speed & +25% ST', boon: { label: '🍃 Canopy (+18% Spd)', speedMult: 1.18, startSt: 25 }, diary: 'Raced across the humming bridges of the Mana Roots.' },
      ],
    },
  };

  const SAGA_EPILOGUE_POEMS = {
    mirage_of_duma_sands: { title: 'Leaf XXIV: Golden Dunes', lines: 'Hourglass turned against the sun!\nDesert winds began to run!' },
    astrolabe_of_the_trench: { title: 'Leaf XXV: Starry Deep', lines: 'Beneath the waves a brass wheel spun!\nCharting skies without a sun!' },
    heartspring_of_junkyard: { title: 'Leaf XXVI: Brass Heart', lines: 'Gears awoke with gentle chime!\nMending clocks and healing time!' },
    riddle_of_chrono_sphinx: { title: 'Leaf XXVII: Sphinx Trial', lines: 'Aeon posed a timeless test!\nBrave heart answered, truly blessed!' },
    tether_of_thalassa: { title: 'Leaf XXVIII: Harbor Tide', lines: 'Kraken rose with roaring foam!\nAstral anchor brought peace home!' },
    ashes_of_gorgon_crater: { title: 'Leaf XXIX: Phoenix Ink', lines: 'Quill of fire wrote the sky!\nDrakes retreated soaring high!' },
    eclipse_of_observatory: { title: 'Leaf XXX: Midnight Glass', lines: 'Empress Nyx dimmed every light!\nHero shone more starry bright!' },
    crown_of_the_eternal_prism: { title: 'Leaf XXXI: Thirty-Six Lands', lines: 'Every tile on parchment glowed!\nGreatest Mana tale bestowed!' },
  };

  for (const e of Object.values(SAGA_EPILOGUE_ENEMIES)) {
    if (e.maxHp === undefined) e.maxHp = e.hp;
    if (e.windupSec === undefined) e.windupSec = e.isBoss ? 0.52 : 0.40;
    if (e.lungeSpeed === undefined) e.lungeSpeed = e.isBoss ? 340 : 295;
    if (!e.role) e.role = e.archetype || 'melee';
  }

  const api = {
    SAGA_EPILOGUE_ARTIFACTS,
    SAGA_EPILOGUE_ENEMIES,
    SAGA_EPILOGUE_BOSS_PHASE_SHIFTS,
    SAGA_EPILOGUE_ENCOUNTERS,
    SAGA_EPILOGUE_QUESTS,
    SAGA_EPILOGUE_ARCS,
    SAGA_EPILOGUE_SECRET_ENCOUNTERS,
    SAGA_EPILOGUE_RESONANCES,
    SAGA_EPILOGUE_STORYBOOK_EVENTS,
    SAGA_EPILOGUE_POEMS,
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.LOM = root.LOM || {};
    root.LOM.SagaEpilogue = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
