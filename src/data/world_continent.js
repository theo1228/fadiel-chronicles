/**
 * Colossal Interconnected 2.5D Continent World ("Fa'Diel Grand World").
 * 1,250+ interconnected walkable 2.5D panoramic 6400x3840 open-field stages
 * spanning 16 themed regions connecting Home Village Square, 35 Dungeons,
 * 16 Outposts, 16 Mana Obelisks, 24 Scenic Vista Beacons, 8 Ancient Waygates,
 * 6 Semi-Final Boss Altars, and 4 Grand Final Boss Monuments.
 *
 * Pure zero-build UMD/IIFE module — Save Schema v7 compatible.
 */
(function (root) {
  'use strict';

  const REGIONS = [
    {
      id: 'emerald_vale',
      name: 'Emerald Vale & Whispering Frontier',
      shortName: 'Emerald Vale',
      icon: '🌿',
      color: '#558b64',
      element: 'earth',
      dangerTier: 1,
      bgmTrack: 'overworld',
      ambience: 'forest_birds',
      starterOpen: true,
      desc: 'Sun-dappled meadows, singing brooks, and ancient groves encircling Home Treehouse.',
      wildPool: ['bramble_slime', 'rabite_pup', 'moss_sprite'],
      unlockArtifacts: ['mailbox', 'mossy_stone', 'amber_harp', 'amber_egg', 'emerald_bell', 'golden_seed_pod'],
    },
    {
      id: 'ember_wastes',
      name: 'Ember Wastes & Volcanic Depths',
      shortName: 'Ember Wastes',
      icon: '🔥',
      color: '#d9534f',
      element: 'fire',
      dangerTier: 2,
      bgmTrack: 'biome_desert',
      ambience: 'desert_wind',
      starterOpen: false,
      desc: 'Bazaar dunes, crystalline mines, and molten calderas stretching across the eastern frontier.',
      wildPool: ['cinder_imp', 'sand_scarab', 'crystal_bat'],
      unlockArtifacts: ['flame_crystal', 'sand_hourglass', 'glass_sands_hourglass', 'ember_crown', 'phoenix_quill', 'obsidian_key', 'starlight_lute', 'jade_compass'],
    },
    {
      id: 'sunken_coast',
      name: 'Sunken Coast & Corsair Seas',
      shortName: 'Sunken Coast',
      icon: '🌊',
      color: '#2b8a9c',
      element: 'water',
      dangerTier: 2,
      bgmTrack: 'biome_beach',
      ambience: 'ocean_waves',
      starterOpen: false,
      desc: 'Moonlit marshes, coral beaches, lantern-lit harbors, and ghost-ship coves to the south.',
      wildPool: ['marsh_toad', 'tide_crab', 'corsair_shade'],
      unlockArtifacts: ['sunken_bell', 'coral_flute', 'gilded_compass', 'astral_anchor', 'ghost_compass', 'sunken_astrolabe'],
    },
    {
      id: 'frostbound_peaks',
      name: 'Frostbound Peaks & Clockwork Ridge',
      shortName: 'Frostbound Peaks',
      icon: '❄',
      color: '#5c9ce6',
      element: 'wind',
      dangerTier: 3,
      bgmTrack: 'biome_snow',
      ambience: 'snow_wind',
      starterOpen: false,
      desc: 'Wind-carved glaciers, ticking junkyard canyons, and skyward spires to the northwest.',
      wildPool: ['frost_wisp', 'clockwork_beetle', 'gale_harpy'],
      unlockArtifacts: ['cuckoo_pendulum', 'clockwork_key', 'silver_lantern', 'lotus_prism', 'ivory_feather', 'ivory_chalice'],
    },
    {
      id: 'shadowed_depths',
      name: 'Shadowed Depths & Spire of Trials',
      shortName: 'Shadowed Depths',
      icon: '☾',
      color: '#7c52a8',
      element: 'dark',
      dangerTier: 3,
      bgmTrack: 'biome_observatory',
      ambience: 'cavern_drip',
      starterOpen: false,
      desc: 'Thorn-draped ravines, obsidian towers, underworld arches, and starfall ridges in the west.',
      wildPool: ['thorn_stalker', 'shadow_wisp', 'aegis_knight'],
      unlockArtifacts: ['crown_of_thorns', 'crimson_chalice', 'void_mirror', 'cinder_tome', 'starfall_crown'],
    },
    {
      id: 'starlight_sanctuary',
      name: 'Starlight Sanctuary & Astral Crown',
      shortName: 'Starlight Sanctuary',
      icon: '✨',
      color: '#e0a526',
      element: 'light',
      dangerTier: 4,
      bgmTrack: 'biome_observatory',
      ambience: 'sanctuary_chime',
      starterOpen: false,
      desc: 'Luminous prism bridges, Jumi crystal walkways, and the radiant boughs of the Mana Tree.',
      wildPool: ['prism_wisp', 'aegis_knight', 'starlight_sentinel'],
      unlockArtifacts: ['glass_prism', 'astral_tear', 'celestial_seed', 'mana_seed', 'eternal_prism'],
    },
    {
      id: 'amber_savanna',
      name: 'Sunspire Savanna & Golden Steppes',
      shortName: 'Sunspire Savanna',
      icon: '🦁',
      color: '#d48c28',
      element: 'earth',
      dangerTier: 2,
      bgmTrack: 'biome_desert',
      ambience: 'desert_wind',
      starterOpen: true,
      desc: 'Endless golden grasslands, flat-topped acacias, amber canyons, and caravan trails stretching across the far southeast.',
      wildPool: ['sand_wurm', 'sand_scorpion', 'bramble_stag', 'dune_djinn'],
      unlockArtifacts: [],
    },
    {
      id: 'jade_archipelago',
      name: 'Jade Archipelago & Mist Isles',
      shortName: 'Jade Archipelago',
      icon: '🏝',
      color: '#1f9d8b',
      element: 'water',
      dangerTier: 3,
      bgmTrack: 'biome_beach',
      ambience: 'ocean_waves',
      starterOpen: true,
      desc: 'Turquoise island chains, bamboo tide-bridges, mist-veiled lagoons, and sunken corsair lighthouses in the southwest sea.',
      wildPool: ['mist_kelpie', 'siren_spirit', 'abyssal_nautilus', 'harbor_corsair'],
      unlockArtifacts: [],
    },
    {
      id: 'skyborne_archipelago',
      name: 'Skyborne Highlands & Cloudsteppe',
      shortName: 'Skyborne Highlands',
      icon: '☁',
      color: '#4ea8de',
      element: 'wind',
      dangerTier: 4,
      bgmTrack: 'biome_snow',
      ambience: 'snow_wind',
      starterOpen: true,
      desc: 'Sun-kissed cloud plateaus, marble sky-bridges, brass windmills, and griffon eyries crowning the northeast horizon.',
      wildPool: ['norn_valkyrie', 'tempest_valkyrie', 'wind_harpy', 'chrono_phantom'],
      unlockArtifacts: [],
    },
    {
      id: 'astral_expanse',
      name: 'Astral Rift & Shattered Horizon',
      shortName: 'Astral Rift',
      icon: '🌌',
      color: '#9d4edd',
      element: 'dark',
      dangerTier: 4,
      bgmTrack: 'biome_observatory',
      ambience: 'sanctuary_chime',
      starterOpen: true,
      desc: 'Violet star-glass plains, comet-carved craters, obsidian monoliths, and eclipse lakes beyond the western edge of Fa\'Diel.',
      wildPool: ['void_wyrmling', 'eclipse_warden', 'astral_golem', 'astral_seraph'],
      unlockArtifacts: [],
    },
    {
      id: 'obsidian_caldera',
      name: 'Obsidian Caldera & Dragonspine',
      shortName: 'Obsidian Caldera',
      icon: '🌋',
      color: '#c92a2a',
      element: 'fire',
      dangerTier: 4,
      bgmTrack: 'biome_desert',
      ambience: 'desert_wind',
      starterOpen: true,
      desc: 'Molten basalt ridges, towering dragonbone arches, and glowing lava fissures beyond the eastern rim of the Ember Wastes.',
      wildPool: ['crater_drake', 'magma_leviathan', 'magma_beetle', 'tower_pyromancer'],
      unlockArtifacts: [],
    },
    {
      id: 'crimson_autumnwood',
      name: 'Crimson Autumnwood & Amber Fens',
      shortName: 'Crimson Autumnwood',
      icon: '🍂',
      color: '#d9480f',
      element: 'earth',
      dangerTier: 3,
      bgmTrack: 'overworld',
      ambience: 'forest_birds',
      starterOpen: true,
      desc: 'Scarlet maple valleys, vermilion lantern bridges, cider cascades, and ancient forest shrines crowning the far northeast.',
      wildPool: ['bramble_stag', 'root_guardian', 'dryad_cleric', 'deepway_basilisk'],
      unlockArtifacts: [],
    },
    {
      id: 'boreal_tundra',
      name: 'Boreal Tundra & Eternal Icewall',
      shortName: 'Boreal Tundra',
      icon: '🧊',
      color: '#3bc9db',
      element: 'water',
      dangerTier: 4,
      bgmTrack: 'biome_snow',
      ambience: 'snow_wind',
      starterOpen: true,
      desc: 'Boundless polar ice-fields, aurora glass arches, frozen crystal seas, and mammoth frostways across the northern crown of the world.',
      wildPool: ['glacial_yeti', 'frost_wisp', 'prismatic_hydra', 'norn_valkyrie'],
      unlockArtifacts: [],
    },
    {
      id: 'mirage_wastes',
      name: 'Mirage Wastes & Sunken Pyramids',
      shortName: 'Mirage Wastes',
      icon: '🏜',
      color: '#e67700',
      element: 'light',
      dangerTier: 3,
      bgmTrack: 'biome_desert',
      ambience: 'desert_wind',
      starterOpen: true,
      desc: 'Sun-bleached sandstone pyramids, sphinx causeways, shimmering golden mirages, and starlit oases in the far southeast.',
      wildPool: ['dune_djinn', 'sand_wurm', 'prism_golem', 'sand_scorpion'],
      unlockArtifacts: [],
    },
    {
      id: 'leviathan_abyss',
      name: 'Leviathan Abyss & Sunken Trench',
      shortName: 'Leviathan Abyss',
      icon: '🐚',
      color: '#1864ab',
      element: 'water',
      dangerTier: 4,
      bgmTrack: 'biome_beach',
      ambience: 'ocean_waves',
      starterOpen: true,
      desc: 'Bioluminescent deep-sea kelp cathedrals, sunken marble domes, and hydrothermal coral canyons at the southern edge of the world.',
      wildPool: ['abyssal_nautilus', 'prismatic_hydra', 'siren_spirit', 'mist_kelpie'],
      unlockArtifacts: [],
    },
    {
      id: 'lunaria_isles',
      name: 'Lunaria Isles & Twilight Horizon',
      shortName: 'Lunaria Isles',
      icon: '🌙',
      color: '#5f3dc4',
      element: 'dark',
      dangerTier: 4,
      bgmTrack: 'biome_observatory',
      ambience: 'ocean_waves',
      starterOpen: true,
      desc: 'Silver moonstone archipelagos, crescent tide-bridges, dream-lantern harbors, and starlit cliffs guarding the western horizon.',
      wildPool: ['eclipse_warden', 'ghost_sailor', 'void_wyrmling', 'mana_seraphim'],
      unlockArtifacts: [],
    },
  ];

  const REGION_BY_ID = Object.fromEntries(REGIONS.map((r) => [r.id, r]));

  /**
   * Canonical 6x6 coordinate layout for all 36 Artifacts so automatic Artifact
   * manifesting preserves Mana Propagation, World Resonances, World Events,
   * and Ancient Shrines without requiring manual grid tile placement!
   */
  const CANONICAL_RESONANCE_COORDS = {
    mailbox:               { col: 2, row: 2 },
    mossy_stone:           { col: 3, row: 2 },
    amber_harp:            { col: 1, row: 2 },
    flame_crystal:         { col: 2, row: 3 },
    sunken_bell:           { col: 3, row: 3 },
    sand_hourglass:        { col: 2, row: 4 },
    ghost_compass:         { col: 4, row: 3 },
    glass_prism:           { col: 2, row: 1 },
    crown_of_thorns:       { col: 3, row: 1 },
    mana_seed:             { col: 1, row: 1 },
    cuckoo_pendulum:       { col: 1, row: 3 },
    astral_tear:           { col: 0, row: 3 },
    silver_lantern:        { col: 3, row: 4 },
    obsidian_key:          { col: 4, row: 4 },
    starlight_lute:        { col: 5, row: 4 },
    coral_flute:           { col: 4, row: 2 },
    amber_egg:             { col: 4, row: 1 },
    emerald_bell:          { col: 4, row: 0 },
    ember_crown:           { col: 1, row: 0 },
    ivory_feather:         { col: 5, row: 1 },
    gilded_compass:        { col: 5, row: 2 },
    crimson_chalice:       { col: 3, row: 0 },
    void_mirror:           { col: 2, row: 0 },
    celestial_seed:        { col: 0, row: 1 },
    glass_sands_hourglass: { col: 1, row: 4 },
    sunken_astrolabe:      { col: 3, row: 5 },
    clockwork_key:         { col: 1, row: 5 },
    ivory_chalice:         { col: 0, row: 0 },
    cinder_tome:           { col: 2, row: 5 },
    lotus_prism:           { col: 0, row: 5 },
    jade_compass:          { col: 4, row: 5 },
    astral_anchor:         { col: 5, row: 3 },
    golden_seed_pod:       { col: 5, row: 0 },
    phoenix_quill:         { col: 5, row: 5 },
    starfall_crown:        { col: 0, row: 2 },
    eternal_prism:         { col: 0, row: 4 },
  };

  /**
   * 70 Interconnected 2.5D Overworld Stages across 6 Regions.
   * Coordinates (wx: 1..14, wy: 0..11) are strictly orthogonal and unique.
   * Every N/S/E/W connection is strictly bidirectional.
   */
  const STAGES = [
    // ==================== REGION 1: EMERALD VALE (12 Stages) ====================
    {
      id: 'home_village_square',
      name: 'Home Village Square',
      regionId: 'emerald_vale',
      kind: 'hub',
      artifactId: 'mailbox',
      wx: 7, wy: 6,
      bgImage: 'assets/backgrounds/home_village.jpg',
      peaceful: true,
      hasChest: false,
      signText: '🏡 Home Treehouse · ▶ Whispering Frontier · ◀ Duskwood · ▲ Starlight Road · ▼ Marsh Pass',
      exits: { east: 'emerald_crossroads', west: 'hillside_orchard_road', north: 'meadow_brook_bridge', south: 'sunlit_valley_pass' },
    },
    {
      id: 'emerald_crossroads',
      name: 'Emerald Crossroads',
      regionId: 'emerald_vale',
      kind: 'trail',
      wx: 8, wy: 6,
      bgImage: 'assets/backgrounds/whispering_woods.jpg',
      peaceful: false,
      hasChest: true,
      signText: '▶ Whispering Woods · ▲ Singing Meadow · ▼ Kilma Shoreline · ◀ Home Village',
      exits: { west: 'home_village_square', east: 'whispering_woods_gate', north: 'singing_meadow_gate', south: 'lake_kilma_road' },
    },
    {
      id: 'whispering_woods_gate',
      name: 'Whispering Woods Glade',
      regionId: 'emerald_vale',
      kind: 'land',
      artifactId: 'mossy_stone',
      wx: 9, wy: 6,
      bgImage: 'assets/backgrounds/whispering_woods.jpg',
      peaceful: false,
      hasChest: false,
      signText: '🌿 Whispering Woods Entrance · ▶ Ember Wastes Border · ▲ White Forest · ▼ Kilma Lily Pond',
      exits: { west: 'emerald_crossroads', east: 'ember_border_arch', north: 'white_forest_gate', south: 'kilma_lily_pond' },
    },
    {
      id: 'hillside_orchard_road',
      name: 'Hillside Orchard Road',
      regionId: 'emerald_vale',
      kind: 'trail',
      wx: 6, wy: 6,
      bgImage: 'assets/backgrounds/home_village.jpg',
      peaceful: false,
      hasChest: true,
      signText: '◀ Duskwood Bridge · ▲ Clockwork Ridge · ▼ Whispering Hollow · ▶ Home Village',
      exits: { east: 'home_village_square', west: 'duskwood_bridge', north: 'clockwork_valley_road', south: 'whispering_meadow_hollow' },
    },
    {
      id: 'meadow_brook_bridge',
      name: 'Meadow Brook Bridge',
      regionId: 'emerald_vale',
      kind: 'trail',
      wx: 7, wy: 5,
      bgImage: 'assets/backgrounds/white_forest.jpg',
      peaceful: false,
      hasChest: false,
      signText: '▲ Starlight Sanctuary Road · ▶ Singing Meadow · ◀ Clockwork Valley · ▼ Home Village',
      exits: { south: 'home_village_square', north: 'starlight_approach', east: 'singing_meadow_gate', west: 'clockwork_valley_road' },
    },
    {
      id: 'sunlit_valley_pass',
      name: 'Sunlit Valley Pass',
      regionId: 'emerald_vale',
      kind: 'trail',
      wx: 7, wy: 7,
      bgImage: 'assets/backgrounds/lake_kilma.jpg',
      peaceful: false,
      hasChest: true,
      signText: '▼ Moonlit Marsh · ▶ Kilma Shoreline · ◀ Whispering Hollow · ▲ Home Village',
      exits: { north: 'home_village_square', south: 'moonlit_marsh_gate', east: 'lake_kilma_road', west: 'whispering_meadow_hollow' },
    },
    {
      id: 'singing_meadow_gate',
      name: 'Singing Meadow Trail',
      regionId: 'emerald_vale',
      kind: 'land',
      artifactId: 'amber_harp',
      wx: 8, wy: 5,
      bgImage: 'assets/backgrounds/white_forest.jpg',
      peaceful: false,
      hasChest: false,
      signText: '🎵 Singing Meadow · ▲ Ancient Roots Walk · ▶ White Forest · ▼ Crossroads',
      exits: { south: 'emerald_crossroads', west: 'meadow_brook_bridge', east: 'white_forest_gate', north: 'mana_roots_path' },
    },
    {
      id: 'white_forest_gate',
      name: 'White Forest Canopy',
      regionId: 'emerald_vale',
      kind: 'land',
      artifactId: 'amber_egg',
      wx: 9, wy: 5,
      bgImage: 'assets/backgrounds/white_forest.jpg',
      peaceful: false,
      hasChest: false,
      signText: '🦌 White Forest Gate · ▲ Tree of Mana Roots · ▼ Whispering Woods',
      exits: { west: 'singing_meadow_gate', south: 'whispering_woods_gate', north: 'mana_roots_gate' },
    },
    {
      id: 'lake_kilma_road',
      name: 'Kilma Shoreline Path',
      regionId: 'emerald_vale',
      kind: 'trail',
      wx: 8, wy: 7,
      bgImage: 'assets/backgrounds/lake_kilma.jpg',
      peaceful: false,
      hasChest: false,
      signText: '💧 Emerald waters ahead · ▼ Lake Kilma · ▶ Kilma Lily Pond · ▲ Emerald Crossroads',
      exits: { north: 'emerald_crossroads', west: 'sunlit_valley_pass', south: 'lake_kilma_gate', east: 'kilma_lily_pond' },
    },
    {
      id: 'lake_kilma_gate',
      name: 'Lake Kilma Terrace',
      regionId: 'emerald_vale',
      kind: 'land',
      artifactId: 'emerald_bell',
      wx: 8, wy: 8,
      bgImage: 'assets/backgrounds/lake_kilma.jpg',
      peaceful: false,
      hasChest: false,
      signText: '🔔 Lake Kilma · ◀ Moonlit Marsh · ▶ River Delta · ▲ Kilma Shoreline',
      exits: { north: 'lake_kilma_road', west: 'moonlit_marsh_gate', east: 'river_delta_crossing' },
    },
    {
      id: 'mana_roots_path',
      name: 'Ancient Roots Walk',
      regionId: 'emerald_vale',
      kind: 'trail',
      wx: 8, wy: 4,
      bgImage: 'assets/backgrounds/tree_of_mana_roots.jpg',
      peaceful: false,
      hasChest: true,
      signText: '🌳 Great roots pulse with Mana · ▶ Tree of Mana Roots · ◀ Starlight Approach',
      exits: { south: 'singing_meadow_gate', west: 'starlight_approach', east: 'mana_roots_gate' },
    },
    {
      id: 'mana_roots_gate',
      name: 'Tree of Mana Roots',
      regionId: 'emerald_vale',
      kind: 'land',
      artifactId: 'golden_seed_pod',
      wx: 9, wy: 4,
      bgImage: 'assets/backgrounds/tree_of_mana_roots.jpg',
      peaceful: false,
      hasChest: false,
      signText: '🌱 Heartroots of the World Tree · ▶ Emerald Waterfall · ▲ Canopy Watchtower · ◀ Ancient Roots',
      exits: { south: 'white_forest_gate', west: 'mana_roots_path', east: 'emerald_waterfall_glade', north: 'canopy_watchtower' },
    },
    {
      id: 'emerald_waterfall_glade',
      name: 'Emerald Waterfall Glade',
      regionId: 'emerald_vale',
      kind: 'trail',
      wx: 10, wy: 4,
      bgImage: 'assets/backgrounds/lake_kilma.jpg',
      peaceful: false,
      hasChest: true,
      signText: '💧 Misty cascades sing beneath the roots · ◀ Tree of Mana Roots · ▼ Ulkan Foothills',
      exits: { west: 'mana_roots_gate', south: 'ulkan_foothills' },
    },
    {
      id: 'canopy_watchtower',
      name: 'Canopy Watchtower',
      regionId: 'emerald_vale',
      kind: 'trail',
      wx: 9, wy: 3,
      bgImage: 'assets/backgrounds/white_forest.jpg',
      peaceful: false,
      hasChest: true,
      signText: '🌲 High timber lookout · ◀ Eternal Terrace · ▲ Starlight Orchard · ▼ Tree of Mana Roots',
      exits: { south: 'mana_roots_gate', west: 'eternal_terrace_path', north: 'starlight_orchard_terrace' },
    },
    {
      id: 'whispering_meadow_hollow',
      name: 'Whispering Meadow Hollow',
      regionId: 'emerald_vale',
      kind: 'trail',
      wx: 6, wy: 7,
      bgImage: 'assets/backgrounds/whispering_woods.jpg',
      peaceful: false,
      hasChest: true,
      signText: '🌼 Sunlit wildflower glen · ▲ Hillside Road · ▶ Sunlit Valley · ▼ Misty Fen · ◀ Briar Ravine',
      exits: { north: 'hillside_orchard_road', east: 'sunlit_valley_pass', south: 'misty_fen_causeway', west: 'briar_ravine_trail' },
    },
    {
      id: 'kilma_lily_pond',
      name: 'Kilma Lily Pond',
      regionId: 'emerald_vale',
      kind: 'trail',
      wx: 9, wy: 7,
      bgImage: 'assets/backgrounds/lake_kilma.jpg',
      peaceful: false,
      hasChest: true,
      signText: '🪷 Dragonflies dance above calm waters · ▲ Whispering Woods · ▶ Cinder Oasis · ▼ River Delta · ◀ Kilma Path',
      exits: { north: 'whispering_woods_gate', west: 'lake_kilma_road', east: 'cinder_oasis_road', south: 'river_delta_crossing' },
    },

    // ==================== REGION 2: EMBER WASTES (15 Stages) ====================
    {
      id: 'ember_border_arch',
      name: 'Ember Border Arch',
      regionId: 'ember_wastes',
      kind: 'trail',
      wx: 10, wy: 6,
      bgImage: 'assets/backgrounds/cinder_market.jpg',
      peaceful: false,
      hasChest: true,
      signText: '🔥 Welcome to the Ember Wastes · ▶ Cinder Market · ▲ Ulkan Foothills · ▼ Cinder Oasis',
      exits: { west: 'whispering_woods_gate', east: 'cinder_market_gate', north: 'ulkan_foothills', south: 'cinder_oasis_road' },
    },
    {
      id: 'cinder_market_gate',
      name: 'Cinder Market Plaza',
      regionId: 'ember_wastes',
      kind: 'land',
      artifactId: 'flame_crystal',
      wx: 11, wy: 6,
      bgImage: 'assets/backgrounds/cinder_market.jpg',
      peaceful: false,
      hasChest: false,
      signText: '🏮 Cinder Market · ▶ Duma Dunes · ▲ Ulkan Crystal Mines · ▼ Gato Cliff Trail',
      exits: { west: 'ember_border_arch', east: 'duma_dunes_gate', north: 'ulkan_mines_gate', south: 'gato_cliff_trail' },
    },
    {
      id: 'duma_dunes_gate',
      name: 'Duma Dunes Rim',
      regionId: 'ember_wastes',
      kind: 'land',
      artifactId: 'sand_hourglass',
      wx: 12, wy: 6,
      bgImage: 'assets/backgrounds/duma_dunes.jpg',
      peaceful: false,
      hasChest: false,
      signText: '⏳ Duma Dunes · ▶ Sunscorched Causeway · ▼ Duma Deep Desert · ◀ Cinder Market',
      exits: { west: 'cinder_market_gate', east: 'sunscorched_causeway', south: 'duma_desert_gate' },
    },
    {
      id: 'sunscorched_causeway',
      name: 'Sunscorched Causeway',
      regionId: 'ember_wastes',
      kind: 'trail',
      wx: 13, wy: 6,
      bgImage: 'assets/backgrounds/duma_dunes.jpg',
      peaceful: false,
      hasChest: true,
      signText: '☀ Heat shimmers on the horizon · ▶ Gorgon Caldera · ▲ Mekiv Ridge · ◀ Duma Dunes',
      exits: { west: 'duma_dunes_gate', east: 'gorgon_crater_gate', north: 'mekiv_ridge_trail' },
    },
    {
      id: 'gorgon_crater_gate',
      name: 'Gorgon Caldera Rim',
      regionId: 'ember_wastes',
      kind: 'land',
      artifactId: 'phoenix_quill',
      wx: 14, wy: 6,
      bgImage: 'assets/backgrounds/gorgon_crater.jpg',
      peaceful: false,
      hasChest: false,
      signText: '🌋 Gorgon Crater · ▶ Caldera Flame Altar · ▲ Basalt Canyon · ▼ Volcanic Overlook · ◀ Causeway',
      exits: { west: 'sunscorched_causeway', south: 'volcanic_overlook', north: 'basalt_canyon_rim', east: 'caldera_flame_altar' },
    },
    {
      id: 'volcanic_overlook',
      name: 'Volcanic Overlook',
      regionId: 'ember_wastes',
      kind: 'trail',
      wx: 14, wy: 7,
      bgImage: 'assets/backgrounds/gorgon_crater.jpg',
      peaceful: false,
      hasChest: true,
      signText: '🔥 Lava falls glow below · ▶ Ashfall Ridge · ◀ Gato Grottoes Arch · ▲ Gorgon Caldera',
      exits: { north: 'gorgon_crater_gate', west: 'gato_grottoes_gate', east: 'ashfall_ridge' },
    },
    {
      id: 'gato_grottoes_gate',
      name: 'Gato Grottoes Arch',
      regionId: 'ember_wastes',
      kind: 'land',
      artifactId: 'ember_crown',
      wx: 13, wy: 7,
      bgImage: 'assets/backgrounds/gato_grottoes.jpg',
      peaceful: false,
      hasChest: false,
      signText: '🔥 Gato Grottoes Temple · ▶ Volcanic Overlook · ◀ Duma Deep Desert',
      exits: { east: 'volcanic_overlook', west: 'duma_desert_gate' },
    },
    {
      id: 'duma_desert_gate',
      name: 'Duma Deep Desert',
      regionId: 'ember_wastes',
      kind: 'land',
      artifactId: 'glass_sands_hourglass',
      wx: 12, wy: 7,
      bgImage: 'assets/backgrounds/duma_dunes.jpg',
      peaceful: false,
      hasChest: false,
      signText: '🏜 Glass-Sand Oasis · ▲ Duma Dunes · ▶ Gato Grottoes · ◀ Gato Cliff Trail',
      exits: { north: 'duma_dunes_gate', east: 'gato_grottoes_gate', west: 'gato_cliff_trail' },
    },
    {
      id: 'gato_cliff_trail',
      name: 'Gato Cliff Trail',
      regionId: 'ember_wastes',
      kind: 'trail',
      wx: 11, wy: 7,
      bgImage: 'assets/backgrounds/gato_grottoes.jpg',
      peaceful: false,
      hasChest: false,
      signText: '⛰ Canyon cliffs · ▲ Cinder Market · ▶ Duma Deep Desert · ▼ Sunstone Oasis · ◀ Cinder Oasis',
      exits: { north: 'cinder_market_gate', east: 'duma_desert_gate', west: 'cinder_oasis_road', south: 'sunstone_oasis' },
    },
    {
      id: 'cinder_oasis_road',
      name: 'Cinder Oasis Road',
      regionId: 'ember_wastes',
      kind: 'trail',
      wx: 10, wy: 7,
      bgImage: 'assets/backgrounds/cinder_market.jpg',
      peaceful: false,
      hasChest: true,
      signText: '🌴 Warm desert springs · ▲ Ember Border · ▶ Gato Cliffs · ◀ Kilma Lily Pond · ▼ Coastal Estuary',
      exits: { north: 'ember_border_arch', east: 'gato_cliff_trail', south: 'coastal_estuary_trail', west: 'kilma_lily_pond' },
    },
    {
      id: 'ulkan_foothills',
      name: 'Ulkan Foothills',
      regionId: 'ember_wastes',
      kind: 'trail',
      wx: 10, wy: 5,
      bgImage: 'assets/backgrounds/ulkan_crystal_mines.jpg',
      peaceful: false,
      hasChest: false,
      signText: '⛏ Crystal carts rumble ahead · ▶ Ulkan Crystal Mines · ▲ Emerald Waterfall · ▼ Ember Border',
      exits: { south: 'ember_border_arch', east: 'ulkan_mines_gate', north: 'emerald_waterfall_glade' },
    },
    {
      id: 'ulkan_mines_gate',
      name: 'Ulkan Crystal Mines',
      regionId: 'ember_wastes',
      kind: 'land',
      artifactId: 'obsidian_key',
      wx: 11, wy: 5,
      bgImage: 'assets/backgrounds/ulkan_crystal_mines.jpg',
      peaceful: false,
      hasChest: false,
      signText: '💎 Ulkan Mines Shaft · ▶ Mekiv Caverns · ▼ Cinder Market · ◀ Ulkan Foothills',
      exits: { west: 'ulkan_foothills', south: 'cinder_market_gate', east: 'mekiv_caverns_gate' },
    },
    {
      id: 'mekiv_caverns_gate',
      name: 'Mekiv Caverns Mouth',
      regionId: 'ember_wastes',
      kind: 'land',
      artifactId: 'starlight_lute',
      wx: 12, wy: 5,
      bgImage: 'assets/backgrounds/mekiv_caverns.jpg',
      peaceful: false,
      hasChest: false,
      signText: '🦇 Echoing crystalline caves · ▲ Mekiv Deepway · ▶ Mekiv Ridge · ◀ Ulkan Mines',
      exits: { west: 'ulkan_mines_gate', east: 'mekiv_ridge_trail', north: 'mekiv_deepway_gate' },
    },
    {
      id: 'mekiv_ridge_trail',
      name: 'Mekiv Ridge Trail',
      regionId: 'ember_wastes',
      kind: 'trail',
      wx: 13, wy: 5,
      bgImage: 'assets/backgrounds/mekiv_caverns.jpg',
      peaceful: false,
      hasChest: true,
      signText: '🪨 High sandstone ridge · ▲ Crystal Geyser · ▶ Basalt Canyon · ◀ Mekiv Caverns · ▼ Causeway',
      exits: { west: 'mekiv_caverns_gate', south: 'sunscorched_causeway', north: 'crystal_geyser_basin', east: 'basalt_canyon_rim' },
    },
    {
      id: 'mekiv_deepway_gate',
      name: 'Mekiv Deepway Descent',
      regionId: 'ember_wastes',
      kind: 'land',
      artifactId: 'jade_compass',
      wx: 12, wy: 4,
      bgImage: 'assets/backgrounds/mekiv_caverns.jpg',
      peaceful: false,
      hasChest: false,
      signText: '🧭 Jade veins glitter below · ▶ Crystal Geyser Basin · ▼ Mekiv Caverns Mouth',
      exits: { south: 'mekiv_caverns_gate', east: 'crystal_geyser_basin' },
    },
    {
      id: 'crystal_geyser_basin',
      name: 'Crystal Geyser Basin',
      regionId: 'ember_wastes',
      kind: 'trail',
      wx: 13, wy: 4,
      bgImage: 'assets/backgrounds/ulkan_crystal_mines.jpg',
      peaceful: false,
      hasChest: true,
      signText: '💎 Steaming mineral pools shimmer · ◀ Mekiv Deepway · ▼ Mekiv Ridge Trail',
      exits: { west: 'mekiv_deepway_gate', south: 'mekiv_ridge_trail' },
    },
    {
      id: 'basalt_canyon_rim',
      name: 'Basalt Canyon Rim',
      regionId: 'ember_wastes',
      kind: 'trail',
      wx: 14, wy: 5,
      bgImage: 'assets/backgrounds/gorgon_crater.jpg',
      peaceful: false,
      hasChest: true,
      signText: '🌋 Towering obsidian columns · ◀ Mekiv Ridge · ▼ Gorgon Caldera Rim',
      exits: { west: 'mekiv_ridge_trail', south: 'gorgon_crater_gate' },
    },
    {
      id: 'caldera_flame_altar',
      name: 'Caldera Flame Altar',
      regionId: 'ember_wastes',
      kind: 'trail',
      wx: 15, wy: 6,
      bgImage: 'assets/backgrounds/gorgon_crater.jpg',
      peaceful: false,
      hasChest: true,
      signText: '🔥 Easternmost volcanic overlook · ◀ Gorgon Caldera · ▼ Ashfall Ridge',
      exits: { west: 'gorgon_crater_gate', south: 'ashfall_ridge' },
    },
    {
      id: 'ashfall_ridge',
      name: 'Ashfall Ridge',
      regionId: 'ember_wastes',
      kind: 'trail',
      wx: 15, wy: 7,
      bgImage: 'assets/backgrounds/gato_grottoes.jpg',
      peaceful: false,
      hasChest: true,
      signText: '🌋 Drifting golden embers · ▲ Caldera Flame Altar · ◀ Volcanic Overlook',
      exits: { north: 'caldera_flame_altar', west: 'volcanic_overlook' },
    },
    {
      id: 'sunstone_oasis',
      name: 'Sunstone Oasis',
      regionId: 'ember_wastes',
      kind: 'trail',
      wx: 11, wy: 8,
      bgImage: 'assets/backgrounds/duma_dunes.jpg',
      peaceful: false,
      hasChest: true,
      signText: '🌴 Shaded palm lagoon · ▲ Gato Cliff Trail · ◀ Coastal Estuary Trail',
      exits: { north: 'gato_cliff_trail', west: 'coastal_estuary_trail' },
    },

    // ==================== REGION 3: SUNKEN COAST (13 Stages) ====================
    {
      id: 'moonlit_marsh_gate',
      name: 'Moonlit Marsh Boardwalk',
      regionId: 'sunken_coast',
      kind: 'land',
      artifactId: 'sunken_bell',
      wx: 7, wy: 8,
      bgImage: 'assets/backgrounds/moonlit_marsh.jpg',
      peaceful: false,
      hasChest: false,
      signText: '🐸 Moonlit Marsh · ▲ Sunlit Valley · ▶ Lake Kilma · ◀ Misty Fen · ▼ Madora Cliffs',
      exits: { north: 'sunlit_valley_pass', east: 'lake_kilma_gate', west: 'misty_fen_causeway', south: 'madora_cliffs_trail' },
    },
    {
      id: 'misty_fen_causeway',
      name: 'Misty Fen Causeway',
      regionId: 'sunken_coast',
      kind: 'trail',
      wx: 6, wy: 8,
      bgImage: 'assets/backgrounds/moonlit_marsh.jpg',
      peaceful: false,
      hasChest: true,
      signText: '🌫 Lanterns guide across the bog · ▲ Whispering Hollow · ▶ Moonlit Marsh · ▼ Saltmarsh · ◀ Thornwood',
      exits: { east: 'moonlit_marsh_gate', west: 'thornwood_south_path', north: 'whispering_meadow_hollow', south: 'fogbound_saltmarsh' },
    },
    {
      id: 'river_delta_crossing',
      name: 'River Delta Crossing',
      regionId: 'sunken_coast',
      kind: 'trail',
      wx: 9, wy: 8,
      bgImage: 'assets/backgrounds/madora_beach.jpg',
      peaceful: false,
      hasChest: false,
      signText: '🌊 Freshwater meets the tide · ▲ Kilma Lily Pond · ◀ Lake Kilma · ▶ Coastal Estuary · ▼ Madora Beach',
      exits: { west: 'lake_kilma_gate', east: 'coastal_estuary_trail', south: 'madora_beach_gate', north: 'kilma_lily_pond' },
    },
    {
      id: 'coastal_estuary_trail',
      name: 'Coastal Estuary Trail',
      regionId: 'sunken_coast',
      kind: 'trail',
      wx: 10, wy: 8,
      bgImage: 'assets/backgrounds/madora_beach.jpg',
      peaceful: false,
      hasChest: true,
      signText: '🐚 Salt spray & warm sands · ▲ Cinder Oasis · ▶ Sunstone Oasis · ▼ Azure Tidepools · ◀ River Delta',
      exits: { north: 'cinder_oasis_road', west: 'river_delta_crossing', east: 'sunstone_oasis', south: 'azure_tidepools' },
    },
    {
      id: 'madora_cliffs_trail',
      name: 'Madora Cliffs Trail',
      regionId: 'sunken_coast',
      kind: 'trail',
      wx: 7, wy: 9,
      bgImage: 'assets/backgrounds/madora_beach.jpg',
      peaceful: false,
      hasChest: false,
      signText: '⛵ Sea cliffs overlook the bay · ▲ Moonlit Marsh · ▶ Sea Breeze · ◀ Saltmarsh · ▼ Polpota Harbor',
      exits: { north: 'moonlit_marsh_gate', east: 'sea_breeze_promenade', south: 'polpota_harbor_gate', west: 'fogbound_saltmarsh' },
    },
    {
      id: 'sea_breeze_promenade',
      name: 'Sea Breeze Promenade',
      regionId: 'sunken_coast',
      kind: 'trail',
      wx: 8, wy: 9,
      bgImage: 'assets/backgrounds/madora_beach.jpg',
      peaceful: false,
      hasChest: true,
      signText: '🌴 Palm-lined boardwalk · ▶ Madora Coral Beach · ◀ Madora Cliffs',
      exits: { west: 'madora_cliffs_trail', east: 'madora_beach_gate' },
    },
    {
      id: 'madora_beach_gate',
      name: 'Madora Coral Beach',
      regionId: 'sunken_coast',
      kind: 'land',
      artifactId: 'coral_flute',
      wx: 9, wy: 9,
      bgImage: 'assets/backgrounds/madora_beach.jpg',
      peaceful: false,
      hasChest: false,
      signText: '🐚 Madora Beach · ▲ River Delta · ▶ Azure Tidepools · ◀ Sea Breeze · ▼ Coral Reef Jetty',
      exits: { north: 'river_delta_crossing', west: 'sea_breeze_promenade', south: 'coral_reef_jetty', east: 'azure_tidepools' },
    },
    {
      id: 'coral_reef_jetty',
      name: 'Coral Reef Jetty',
      regionId: 'sunken_coast',
      kind: 'trail',
      wx: 9, wy: 10,
      bgImage: 'assets/backgrounds/sunken_spire.jpg',
      peaceful: false,
      hasChest: true,
      signText: '🪸 Low-tide stone pier · ▶ Lantern Cape Lighthouse · ◀ Sunken Spire Abyss · ▲ Madora Beach',
      exits: { north: 'madora_beach_gate', west: 'sunken_spire_gate', east: 'lantern_cape_lighthouse' },
    },
    {
      id: 'sunken_spire_gate',
      name: 'Sunken Spire Abyss',
      regionId: 'sunken_coast',
      kind: 'land',
      artifactId: 'sunken_astrolabe',
      wx: 8, wy: 10,
      bgImage: 'assets/backgrounds/sunken_spire.jpg',
      peaceful: false,
      hasChest: false,
      signText: '🌊 Sunken Spire · ▶ Coral Reef Jetty · ◀ Polpota Harbor',
      exits: { east: 'coral_reef_jetty', west: 'polpota_harbor_gate' },
    },
    {
      id: 'polpota_harbor_gate',
      name: 'Polpota Harbor Pier',
      regionId: 'sunken_coast',
      kind: 'land',
      artifactId: 'gilded_compass',
      wx: 7, wy: 10,
      bgImage: 'assets/backgrounds/polpota_harbor.jpg',
      peaceful: false,
      hasChest: false,
      signText: '⚓ Polpota Harbor · ▲ Madora Cliffs · ▶ Sunken Spire · ◀ Corsair Cove · ▼ Leviathan Breakwater',
      exits: { north: 'madora_cliffs_trail', east: 'sunken_spire_gate', west: 'corsair_cove_dock', south: 'polpota_deep_harbor_gate' },
    },
    {
      id: 'corsair_cove_dock',
      name: 'Corsair Cove Dock',
      regionId: 'sunken_coast',
      kind: 'trail',
      wx: 6, wy: 10,
      bgImage: 'assets/backgrounds/ss_buccaneer.jpg',
      peaceful: false,
      hasChest: true,
      signText: '🏴‍☠️ Ghostly sails creak · ▲ Saltmarsh · ◀ S.S. Buccaneer · ▼ Smuggler Grotto · ▶ Polpota Harbor',
      exits: { east: 'polpota_harbor_gate', west: 'ss_buccaneer_gate', north: 'fogbound_saltmarsh', south: 'smuggler_grotto_beach' },
    },
    {
      id: 'ss_buccaneer_gate',
      name: 'S.S. Buccaneer Gangplank',
      regionId: 'sunken_coast',
      kind: 'land',
      artifactId: 'ghost_compass',
      wx: 5, wy: 10,
      bgImage: 'assets/backgrounds/ss_buccaneer.jpg',
      peaceful: false,
      hasChest: false,
      signText: '⛵ All aboard the S.S. Buccaneer! · ▶ Corsair Cove Dock · ▼ Shipwreck Shoals',
      exits: { east: 'corsair_cove_dock', south: 'shipwreck_shoals' },
    },
    {
      id: 'polpota_deep_harbor_gate',
      name: 'Polpota Leviathan Breakwater',
      regionId: 'sunken_coast',
      kind: 'land',
      artifactId: 'astral_anchor',
      wx: 7, wy: 11,
      bgImage: 'assets/backgrounds/polpota_harbor.jpg',
      peaceful: false,
      hasChest: false,
      signText: '🐙 Deep-Sea Kraken Shoals · ▲ Polpota Harbor Pier · ◀ Smuggler Grotto Beach',
      exits: { north: 'polpota_harbor_gate', west: 'smuggler_grotto_beach' },
    },
    {
      id: 'azure_tidepools',
      name: 'Azure Tidepools',
      regionId: 'sunken_coast',
      kind: 'trail',
      wx: 10, wy: 9,
      bgImage: 'assets/backgrounds/madora_beach.jpg',
      peaceful: false,
      hasChest: true,
      signText: '🦀 Starfish & turquoise pools · ▲ Coastal Estuary · ◀ Madora Beach · ▼ Lantern Cape',
      exits: { north: 'coastal_estuary_trail', west: 'madora_beach_gate', south: 'lantern_cape_lighthouse' },
    },
    {
      id: 'lantern_cape_lighthouse',
      name: 'Lantern Cape Lighthouse',
      regionId: 'sunken_coast',
      kind: 'trail',
      wx: 10, wy: 10,
      bgImage: 'assets/backgrounds/polpota_harbor.jpg',
      peaceful: false,
      hasChest: true,
      signText: '🗼 Southeastern beacon over the sea · ▲ Azure Tidepools · ◀ Coral Reef Jetty',
      exits: { north: 'azure_tidepools', west: 'coral_reef_jetty' },
    },
    {
      id: 'fogbound_saltmarsh',
      name: 'Fogbound Saltmarsh',
      regionId: 'sunken_coast',
      kind: 'trail',
      wx: 6, wy: 9,
      bgImage: 'assets/backgrounds/moonlit_marsh.jpg',
      peaceful: false,
      hasChest: true,
      signText: '🌫 Silver reeds whisper in sea mist · ▲ Misty Fen · ▶ Madora Cliffs · ▼ Corsair Cove',
      exits: { north: 'misty_fen_causeway', east: 'madora_cliffs_trail', south: 'corsair_cove_dock' },
    },
    {
      id: 'shipwreck_shoals',
      name: 'Shipwreck Shoals',
      regionId: 'sunken_coast',
      kind: 'trail',
      wx: 5, wy: 11,
      bgImage: 'assets/backgrounds/ss_buccaneer.jpg',
      peaceful: false,
      hasChest: true,
      signText: '⚓ Sun-bleached galleon hulls · ▲ S.S. Buccaneer · ▶ Smuggler Grotto Beach',
      exits: { north: 'ss_buccaneer_gate', east: 'smuggler_grotto_beach' },
    },
    {
      id: 'smuggler_grotto_beach',
      name: 'Smuggler Grotto Beach',
      regionId: 'sunken_coast',
      kind: 'trail',
      wx: 6, wy: 11,
      bgImage: 'assets/backgrounds/sunken_spire.jpg',
      peaceful: false,
      hasChest: true,
      signText: '💰 Secret pirate cove · ▲ Corsair Cove · ◀ Shipwreck Shoals · ▶ Leviathan Breakwater',
      exits: { north: 'corsair_cove_dock', west: 'shipwreck_shoals', east: 'polpota_deep_harbor_gate' },
    },

    // ==================== REGION 4: FROSTBOUND PEAKS (11 Stages) ====================
    {
      id: 'clockwork_valley_road',
      name: 'Clockwork Valley Road',
      regionId: 'frostbound_peaks',
      kind: 'trail',
      wx: 6, wy: 5,
      bgImage: 'assets/backgrounds/junkyard_clockwork.jpg',
      peaceful: false,
      hasChest: true,
      signText: '⚙ Brass gears chime in the breeze · ◀ Junkyard of Echoes · ▲ Frostbite Trailhead · ▶ Meadow Brook',
      exits: { east: 'meadow_brook_bridge', south: 'hillside_orchard_road', west: 'junkyard_echoes_gate', north: 'frostbite_trailhead' },
    },
    {
      id: 'junkyard_echoes_gate',
      name: 'Junkyard of Echoes Gate',
      regionId: 'frostbound_peaks',
      kind: 'land',
      artifactId: 'cuckoo_pendulum',
      wx: 5, wy: 5,
      bgImage: 'assets/backgrounds/junkyard_clockwork.jpg',
      peaceful: false,
      hasChest: false,
      signText: '🕰 Junkyard of Echoes · ◀ Automaton Foundry · ▶ Clockwork Valley · ▼ Duskwood Bridge',
      exits: { east: 'clockwork_valley_road', west: 'junkyard_automaton_gate', south: 'duskwood_bridge' },
    },
    {
      id: 'junkyard_automaton_gate',
      name: 'Junkyard Automaton Foundry',
      regionId: 'frostbound_peaks',
      kind: 'land',
      artifactId: 'clockwork_key',
      wx: 4, wy: 5,
      bgImage: 'assets/backgrounds/junkyard_clockwork.jpg',
      peaceful: false,
      hasChest: false,
      signText: '🤖 Automaton Foundry · ▲ Glacier Switchback · ◀ Scrap Bridge · ▶ Junkyard of Echoes',
      exits: { east: 'junkyard_echoes_gate', north: 'glacier_switchback', west: 'clockwork_scrap_bridge' },
    },
    {
      id: 'frostbite_trailhead',
      name: 'Frostbite Trailhead',
      regionId: 'frostbound_peaks',
      kind: 'trail',
      wx: 6, wy: 4,
      bgImage: 'assets/backgrounds/fieg_snowfields.jpg',
      peaceful: false,
      hasChest: false,
      signText: '❄ Crisp alpine air · ◀ Fieg Snowfields · ▶ Starlight Approach · ▼ Clockwork Valley',
      exits: { south: 'clockwork_valley_road', east: 'starlight_approach', west: 'fieg_snowfields_gate' },
    },
    {
      id: 'fieg_snowfields_gate',
      name: 'Fieg Snowfields Trail',
      regionId: 'frostbound_peaks',
      kind: 'land',
      artifactId: 'silver_lantern',
      wx: 5, wy: 4,
      bgImage: 'assets/backgrounds/fieg_snowfields.jpg',
      peaceful: false,
      hasChest: false,
      signText: '🏔 Fieg Snowfields · ▲ Norn Peaks · ◀ Glacier Switchback · ▶ Frostbite Trailhead',
      exits: { east: 'frostbite_trailhead', west: 'glacier_switchback', north: 'norn_peaks_gate' },
    },
    {
      id: 'glacier_switchback',
      name: 'Glacier Switchback',
      regionId: 'frostbound_peaks',
      kind: 'trail',
      wx: 4, wy: 4,
      bgImage: 'assets/backgrounds/fieg_snowfields.jpg',
      peaceful: false,
      hasChest: true,
      signText: '🧊 Frozen switchbacks · ▲ Windswept Ruins · ◀ Frozen Cataract · ▶ Fieg Snowfields · ▼ Foundry',
      exits: { east: 'fieg_snowfields_gate', south: 'junkyard_automaton_gate', north: 'windswept_ruins_road', west: 'frozen_cataract_pass' },
    },
    {
      id: 'norn_peaks_gate',
      name: 'Norn Peaks Ascent',
      regionId: 'frostbound_peaks',
      kind: 'land',
      artifactId: 'lotus_prism',
      wx: 5, wy: 3,
      bgImage: 'assets/backgrounds/norn_peaks.jpg',
      peaceful: false,
      hasChest: false,
      signText: '🌬 Norn Peaks Summit · ▲ Skyward Overlook · ◀ Windswept Ruins · ▼ Fieg Snowfields',
      exits: { south: 'fieg_snowfields_gate', west: 'windswept_ruins_road', north: 'skyward_overlook' },
    },
    {
      id: 'windswept_ruins_road',
      name: 'Windswept Ruins Road',
      regionId: 'frostbound_peaks',
      kind: 'trail',
      wx: 4, wy: 3,
      bgImage: 'assets/backgrounds/mindas_ruins.jpg',
      peaceful: false,
      hasChest: true,
      signText: '🏛 Ancient wind-chimes sing · ◀ Mindas Ruins · ▶ Norn Peaks · ▼ Glacier Switchback',
      exits: { east: 'norn_peaks_gate', south: 'glacier_switchback', west: 'mindas_ruins_gate' },
    },
    {
      id: 'mindas_ruins_gate',
      name: 'Mindas Ruins Colonnade',
      regionId: 'frostbound_peaks',
      kind: 'land',
      artifactId: 'ivory_feather',
      wx: 3, wy: 3,
      bgImage: 'assets/backgrounds/mindas_ruins.jpg',
      peaceful: false,
      hasChest: false,
      signText: '🪶 Mindas Ruins · ▲ Cloudspire Balcony · ▼ Frozen Cataract · ▶ Windswept Ruins Road',
      exits: { east: 'windswept_ruins_road', south: 'frozen_cataract_pass', north: 'cloudspire_balcony' },
    },
    {
      id: 'skyward_overlook',
      name: 'Skyward Overlook',
      regionId: 'frostbound_peaks',
      kind: 'trail',
      wx: 5, wy: 2,
      bgImage: 'assets/backgrounds/lucemia_spire.jpg',
      peaceful: false,
      hasChest: true,
      signText: '☁ Above the clouds · ▲ Aurora Ridge · ◀ Lucemia Spire · ▶ Prism Skybridge · ▼ Norn Peaks',
      exits: { south: 'norn_peaks_gate', west: 'lucemia_spire_gate', east: 'prism_skybridge', north: 'aurora_ridge_summit' },
    },
    {
      id: 'lucemia_spire_gate',
      name: 'Lucemia Spire Threshold',
      regionId: 'frostbound_peaks',
      kind: 'land',
      artifactId: 'ivory_chalice',
      wx: 4, wy: 2,
      bgImage: 'assets/backgrounds/lucemia_spire.jpg',
      peaceful: false,
      hasChest: false,
      signText: '🏛 Lucemia Spire · ◀ Cloudspire Balcony · ▶ Skyward Overlook',
      exits: { east: 'skyward_overlook', west: 'cloudspire_balcony' },
    },
    {
      id: 'clockwork_scrap_bridge',
      name: 'Clockwork Scrap Bridge',
      regionId: 'frostbound_peaks',
      kind: 'trail',
      wx: 3, wy: 5,
      bgImage: 'assets/backgrounds/junkyard_clockwork.jpg',
      peaceful: false,
      hasChest: true,
      signText: '⚙ Suspension span of brass & gears · ▲ Frozen Cataract · ▶ Automaton Foundry · ▼ Obsidian Causeway',
      exits: { east: 'junkyard_automaton_gate', north: 'frozen_cataract_pass', south: 'obsidian_causeway' },
    },
    {
      id: 'frozen_cataract_pass',
      name: 'Frozen Cataract Pass',
      regionId: 'frostbound_peaks',
      kind: 'trail',
      wx: 3, wy: 4,
      bgImage: 'assets/backgrounds/fieg_snowfields.jpg',
      peaceful: false,
      hasChest: true,
      signText: '❄ Crystalline icefall cliffs · ▲ Mindas Ruins · ▶ Glacier Switchback · ▼ Scrap Bridge',
      exits: { north: 'mindas_ruins_gate', east: 'glacier_switchback', south: 'clockwork_scrap_bridge' },
    },
    {
      id: 'cloudspire_balcony',
      name: 'Cloudspire Balcony',
      regionId: 'frostbound_peaks',
      kind: 'trail',
      wx: 3, wy: 2,
      bgImage: 'assets/backgrounds/norn_peaks.jpg',
      peaceful: false,
      hasChest: true,
      signText: '☁ Floating marble gallery · ▶ Lucemia Spire · ▼ Mindas Ruins Colonnade',
      exits: { east: 'lucemia_spire_gate', south: 'mindas_ruins_gate' },
    },
    {
      id: 'aurora_ridge_summit',
      name: 'Aurora Ridge Summit',
      regionId: 'frostbound_peaks',
      kind: 'trail',
      wx: 5, wy: 1,
      bgImage: 'assets/backgrounds/norn_peaks.jpg',
      peaceful: false,
      hasChest: true,
      signText: '🌌 Shimmering northern lights · ▼ Skyward Overlook',
      exits: { south: 'skyward_overlook' },
    },

    // ==================== REGION 5: SHADOWED DEPTHS (10 Stages) ====================
    {
      id: 'duskwood_bridge',
      name: 'Duskwood Bridge',
      regionId: 'shadowed_depths',
      kind: 'trail',
      wx: 5, wy: 6,
      bgImage: 'assets/backgrounds/thornspire_keep.jpg',
      peaceful: false,
      hasChest: true,
      signText: '🌹 Briar mists roll in · ◀ Thornspire Keep · ▲ Junkyard of Echoes · ▼ Briar Ravine · ▶ Hillside Road',
      exits: { east: 'hillside_orchard_road', north: 'junkyard_echoes_gate', west: 'thornspire_keep_gate', south: 'briar_ravine_trail' },
    },
    {
      id: 'thornspire_keep_gate',
      name: 'Thornspire Keep Courtyard',
      regionId: 'shadowed_depths',
      kind: 'land',
      artifactId: 'crown_of_thorns',
      wx: 4, wy: 6,
      bgImage: 'assets/backgrounds/thornspire_keep.jpg',
      peaceful: false,
      hasChest: false,
      signText: '👑 Thornspire Keep · ◀ Obsidian Causeway · ▼ Tower of Leires (Ember) · ▶ Duskwood Bridge',
      exits: { east: 'duskwood_bridge', west: 'obsidian_causeway', south: 'cinder_tower_gate' },
    },
    {
      id: 'briar_ravine_trail',
      name: 'Briar Ravine Trail',
      regionId: 'shadowed_depths',
      kind: 'trail',
      wx: 5, wy: 7,
      bgImage: 'assets/backgrounds/thornspire_keep.jpg',
      peaceful: false,
      hasChest: false,
      signText: '🥀 Winding dark brambles · ▶ Whispering Hollow · ◀ Tower of Leires · ▲ Duskwood · ▼ Thornwood South',
      exits: { north: 'duskwood_bridge', west: 'cinder_tower_gate', south: 'thornwood_south_path', east: 'whispering_meadow_hollow' },
    },
    {
      id: 'thornwood_south_path',
      name: 'Thornwood South Path',
      regionId: 'shadowed_depths',
      kind: 'trail',
      wx: 5, wy: 8,
      bgImage: 'assets/backgrounds/underworld_gates.jpg',
      peaceful: false,
      hasChest: true,
      signText: '🕯 Pale lantern road · ◀ Underworld Gates · ▶ Misty Fen Causeway · ▲ Briar Ravine',
      exits: { north: 'briar_ravine_trail', east: 'misty_fen_causeway', west: 'underworld_gates_gate' },
    },
    {
      id: 'underworld_gates_gate',
      name: 'Underworld Gates Threshold',
      regionId: 'shadowed_depths',
      kind: 'land',
      artifactId: 'crimson_chalice',
      wx: 4, wy: 8,
      bgImage: 'assets/backgrounds/underworld_gates.jpg',
      peaceful: false,
      hasChest: false,
      signText: '💀 Underworld Gates · ◀ Abyssal Lantern Road · ▲ Tower of Leires · ▶ Thornwood South',
      exits: { east: 'thornwood_south_path', north: 'cinder_tower_gate', west: 'abyssal_lantern_road' },
    },
    {
      id: 'cinder_tower_gate',
      name: 'Tower of Leires — Ember Wing',
      regionId: 'shadowed_depths',
      kind: 'land',
      artifactId: 'cinder_tome',
      wx: 4, wy: 7,
      bgImage: 'assets/backgrounds/tower_of_leires.jpg',
      peaceful: false,
      hasChest: false,
      signText: '📕 Tower of Leires (Ember) · ◀ Void Spire · ▲ Thornspire · ▼ Underworld Gates',
      exits: { north: 'thornspire_keep_gate', east: 'briar_ravine_trail', south: 'underworld_gates_gate', west: 'tower_leires_gate' },
    },
    {
      id: 'tower_leires_gate',
      name: 'Tower of Leires — Void Spire',
      regionId: 'shadowed_depths',
      kind: 'land',
      artifactId: 'void_mirror',
      wx: 3, wy: 7,
      bgImage: 'assets/backgrounds/tower_of_leires.jpg',
      peaceful: false,
      hasChest: false,
      signText: '🪞 Tower of Leires (Void) · ▲ Obsidian Causeway · ◀ Twilight Walk · ▼ Abyssal Road · ▶ Ember Wing',
      exits: { east: 'cinder_tower_gate', north: 'obsidian_causeway', west: 'twilight_mirror_walk', south: 'abyssal_lantern_road' },
    },
    {
      id: 'obsidian_causeway',
      name: 'Obsidian Causeway',
      regionId: 'shadowed_depths',
      kind: 'trail',
      wx: 3, wy: 6,
      bgImage: 'assets/backgrounds/celestial_observatory.jpg',
      peaceful: false,
      hasChest: true,
      signText: '🌑 Star-lit obsidian arches · ▲ Scrap Bridge · ◀ Starfall Ridge · ▼ Void Spire · ▶ Thornspire',
      exits: { east: 'thornspire_keep_gate', south: 'tower_leires_gate', west: 'starfall_ridge_trail', north: 'clockwork_scrap_bridge' },
    },
    {
      id: 'starfall_ridge_trail',
      name: 'Starfall Ridge Trail',
      regionId: 'shadowed_depths',
      kind: 'trail',
      wx: 2, wy: 6,
      bgImage: 'assets/backgrounds/celestial_observatory.jpg',
      peaceful: false,
      hasChest: true,
      signText: '☄ Falling stars streak overhead · ◀ Celestial Observatory · ▼ Twilight Walk · ▶ Obsidian Causeway',
      exits: { east: 'obsidian_causeway', west: 'celestial_observatory_gate', south: 'twilight_mirror_walk' },
    },
    {
      id: 'celestial_observatory_gate',
      name: 'Celestial Observatory Terrace',
      regionId: 'shadowed_depths',
      kind: 'land',
      artifactId: 'starfall_crown',
      wx: 1, wy: 6,
      bgImage: 'assets/backgrounds/celestial_observatory.jpg',
      peaceful: false,
      hasChest: false,
      signText: '🔭 Celestial Observatory · ◀ Astral Horizon · ▼ Moonshadow Cliff · ▶ Starfall Ridge',
      exits: { east: 'starfall_ridge_trail', south: 'moonshadow_cliff', west: 'astral_horizon_promontory' },
    },
    {
      id: 'twilight_mirror_walk',
      name: 'Twilight Mirror Walk',
      regionId: 'shadowed_depths',
      kind: 'trail',
      wx: 2, wy: 7,
      bgImage: 'assets/backgrounds/tower_of_leires.jpg',
      peaceful: false,
      hasChest: true,
      signText: '🪞 Reflective dusk-stone path · ▲ Starfall Ridge · ▶ Void Spire · ◀ Moonshadow Cliff',
      exits: { north: 'starfall_ridge_trail', east: 'tower_leires_gate', west: 'moonshadow_cliff' },
    },
    {
      id: 'abyssal_lantern_road',
      name: 'Abyssal Lantern Road',
      regionId: 'shadowed_depths',
      kind: 'trail',
      wx: 3, wy: 8,
      bgImage: 'assets/backgrounds/underworld_gates.jpg',
      peaceful: false,
      hasChest: true,
      signText: '🕯 Floating ghost-flames line the abyss · ▲ Void Spire · ▶ Underworld Gates',
      exits: { north: 'tower_leires_gate', east: 'underworld_gates_gate' },
    },
    {
      id: 'moonshadow_cliff',
      name: 'Moonshadow Cliff',
      regionId: 'shadowed_depths',
      kind: 'trail',
      wx: 1, wy: 7,
      bgImage: 'assets/backgrounds/celestial_observatory.jpg',
      peaceful: false,
      hasChest: true,
      signText: '🌙 Sheer cliff overlooking the night sea · ▲ Celestial Observatory · ▶ Twilight Mirror Walk',
      exits: { north: 'celestial_observatory_gate', east: 'twilight_mirror_walk' },
    },
    {
      id: 'astral_horizon_promontory',
      name: 'Astral Horizon Promontory',
      regionId: 'shadowed_depths',
      kind: 'trail',
      wx: 0, wy: 6,
      bgImage: 'assets/backgrounds/celestial_observatory.jpg',
      peaceful: false,
      hasChest: true,
      signText: '🌠 Western edge of the continent · ▶ Celestial Observatory Terrace',
      exits: { east: 'celestial_observatory_gate' },
    },

    // ==================== REGION 6: STARLIGHT SANCTUARY (9 Stages) ====================
    {
      id: 'starlight_approach',
      name: 'Starlight Approach',
      regionId: 'starlight_sanctuary',
      kind: 'trail',
      wx: 7, wy: 4,
      bgImage: 'assets/backgrounds/lumina_sanctuary.jpg',
      peaceful: false,
      hasChest: true,
      signText: '✨ Radiant lantern avenue · ▲ Lumina Sanctuary · ◀ Frostbite Trail · ▶ Ancient Roots · ▼ Meadow Brook',
      exits: { south: 'meadow_brook_bridge', west: 'frostbite_trailhead', east: 'mana_roots_path', north: 'lumina_sanctuary_gate' },
    },
    {
      id: 'lumina_sanctuary_gate',
      name: 'Lumina Sanctuary Plaza',
      regionId: 'starlight_sanctuary',
      kind: 'land',
      artifactId: 'glass_prism',
      wx: 7, wy: 3,
      bgImage: 'assets/backgrounds/lumina_sanctuary.jpg',
      peaceful: false,
      hasChest: false,
      signText: '🔮 Lumina Sanctuary · ▲ Mana Bough Promenade · ◀ Jumi Crystal Walk · ▶ Eternal Terrace',
      exits: { south: 'starlight_approach', west: 'jumi_crystal_walk', east: 'eternal_terrace_path', north: 'mana_bough_promenade' },
    },
    {
      id: 'jumi_crystal_walk',
      name: 'Jumi Crystal Walk',
      regionId: 'starlight_sanctuary',
      kind: 'trail',
      wx: 6, wy: 3,
      bgImage: 'assets/backgrounds/jumi_starlight_core.jpg',
      peaceful: false,
      hasChest: true,
      signText: '💎 Singing crystal pillars · ▲ Prism Skybridge · ▶ Lumina Sanctuary',
      exits: { east: 'lumina_sanctuary_gate', north: 'prism_skybridge' },
    },
    {
      id: 'prism_skybridge',
      name: 'Prism Skybridge',
      regionId: 'starlight_sanctuary',
      kind: 'trail',
      wx: 6, wy: 2,
      bgImage: 'assets/backgrounds/jumi_starlight_core.jpg',
      peaceful: false,
      hasChest: true,
      signText: '🌈 Bridge of starlight · ▲ Jumi Starlight Core · ▶ Mana Bough · ◀ Skyward Overlook · ▼ Crystal Walk',
      exits: { south: 'jumi_crystal_walk', west: 'skyward_overlook', east: 'mana_bough_promenade', north: 'jumi_starlight_core_gate' },
    },
    {
      id: 'jumi_starlight_core_gate',
      name: 'Jumi Starlight Core',
      regionId: 'starlight_sanctuary',
      kind: 'land',
      artifactId: 'astral_tear',
      wx: 6, wy: 1,
      bgImage: 'assets/backgrounds/jumi_starlight_core.jpg',
      peaceful: false,
      hasChest: false,
      signText: '💎 Heart of the Jumi · ▶ Sanctuary of Mana · ▼ Prism Skybridge',
      exits: { south: 'prism_skybridge', east: 'mana_sanctuary_gate' },
    },
    {
      id: 'eternal_terrace_path',
      name: 'Eternal Terrace Path',
      regionId: 'starlight_sanctuary',
      kind: 'trail',
      wx: 8, wy: 3,
      bgImage: 'assets/backgrounds/citadel_of_eternity.jpg',
      peaceful: false,
      hasChest: true,
      signText: '🏛 Marble balustrade in the clouds · ▲ Citadel of Eternity · ▶ Canopy Watchtower · ◀ Lumina',
      exits: { west: 'lumina_sanctuary_gate', north: 'citadel_eternity_gate', east: 'canopy_watchtower' },
    },
    {
      id: 'citadel_eternity_gate',
      name: 'Citadel of Eternity Gate',
      regionId: 'starlight_sanctuary',
      kind: 'land',
      artifactId: 'celestial_seed',
      wx: 8, wy: 2,
      bgImage: 'assets/backgrounds/citadel_of_eternity.jpg',
      peaceful: false,
      hasChest: false,
      signText: '🌌 Citadel of Eternity · ▲ Celestial Bough · ▶ Starlight Orchard · ◀ Mana Bough · ▼ Eternal Terrace',
      exits: { south: 'eternal_terrace_path', west: 'mana_bough_promenade', east: 'starlight_orchard_terrace', north: 'celestial_bough_overlook' },
    },
    {
      id: 'mana_bough_promenade',
      name: 'Mana Bough Promenade',
      regionId: 'starlight_sanctuary',
      kind: 'trail',
      wx: 7, wy: 2,
      bgImage: 'assets/backgrounds/mana_sanctuary.jpg',
      peaceful: false,
      hasChest: true,
      signText: '🌳 Golden leaves drift down · ▲ Sanctuary of Mana · ◀ Prism Skybridge · ▶ Citadel of Eternity',
      exits: { south: 'lumina_sanctuary_gate', west: 'prism_skybridge', east: 'citadel_eternity_gate', north: 'mana_sanctuary_gate' },
    },
    {
      id: 'mana_sanctuary_gate',
      name: 'Sanctuary of Mana Steps',
      regionId: 'starlight_sanctuary',
      kind: 'land',
      artifactId: 'mana_seed',
      wx: 7, wy: 1,
      bgImage: 'assets/backgrounds/mana_sanctuary.jpg',
      peaceful: false,
      hasChest: false,
      signText: '🌳 Sanctuary of Mana · ▲ Mana Sanctuary Apex · ▶ Celestial Bough · ◀ Jumi Core · ▼ Mana Bough',
      exits: { south: 'mana_bough_promenade', west: 'jumi_starlight_core_gate', north: 'mana_apex_gate', east: 'celestial_bough_overlook' },
    },
    {
      id: 'mana_apex_gate',
      name: 'Mana Sanctuary Apex Crown',
      regionId: 'starlight_sanctuary',
      kind: 'land',
      artifactId: 'eternal_prism',
      wx: 7, wy: 0,
      bgImage: 'assets/backgrounds/mana_sanctuary_apex.jpg',
      peaceful: false,
      hasChest: false,
      signText: '👑 Crown of the Mana Tree · ▼ Sanctuary of Mana Steps',
      exits: { south: 'mana_sanctuary_gate' },
    },
    {
      id: 'starlight_orchard_terrace',
      name: 'Starlight Orchard Terrace',
      regionId: 'starlight_sanctuary',
      kind: 'trail',
      wx: 9, wy: 2,
      bgImage: 'assets/backgrounds/lumina_sanctuary.jpg',
      peaceful: false,
      hasChest: true,
      signText: '✨ Golden fruit trees bloom in starlight · ◀ Citadel of Eternity · ▼ Canopy Watchtower',
      exits: { south: 'canopy_watchtower', west: 'citadel_eternity_gate' },
    },
    {
      id: 'celestial_bough_overlook',
      name: 'Celestial Bough Overlook',
      regionId: 'starlight_sanctuary',
      kind: 'trail',
      wx: 8, wy: 1,
      bgImage: 'assets/backgrounds/mana_sanctuary.jpg',
      peaceful: false,
      hasChest: true,
      signText: '🌳 High sanctuary branch above Fa\'Diel · ◀ Sanctuary of Mana · ▼ Citadel of Eternity',
      exits: { west: 'mana_sanctuary_gate', south: 'citadel_eternity_gate' },
    },
  ];

  /**
   * VAST CONTINENT FRONTIER EXPANSION (+106 interconnected open-field stages -> 201 total!)
   * Adds sprawling outer frontiers across all 6 Regions, 6 Regional Semi-Final Boss Altars,
   * 4 Grand Final Boss Monuments, and 6 Mana Obelisks, automatically linked bidirectionally
   * to all orthogonal neighbors on the 24x19 continental grid!
   */
  const FRONTIER_EXPANSION_SPECS = [
    // ---- 🌿 EMERALD VALE OUTER FRONTIER (NE Canopy, Singing Falls, Meadowlands: +18 stages) ----
    ['emerald_north_meadow',      'Sunbeam Meadow',            'emerald_vale', 10, 3, 'assets/backgrounds/whispering_woods.jpg', 'trail'],
    ['emerald_honey_grove',       'Honeybee Orchard Glade',    'emerald_vale', 11, 3, 'assets/backgrounds/whispering_woods.jpg', 'trail'],
    ['emerald_singing_falls',     'Singing Waterfall Bridge',  'emerald_vale', 12, 3, 'assets/backgrounds/tree_of_mana_roots.jpg',     'trail'],
    ['emerald_ancient_oak',       'Millennia Oak Clearing',    'emerald_vale', 13, 3, 'assets/backgrounds/tree_of_mana_roots.jpg',     'trail'],
    ['emerald_moss_terraces',     'Moss-Lantern Terraces',     'emerald_vale', 11, 2, 'assets/backgrounds/whispering_woods.jpg', 'trail'],
    ['emerald_faerie_ring',       'Faerie Ring Sanctuary',     'emerald_vale', 12, 2, 'assets/backgrounds/tree_of_mana_roots.jpg',     'trail'],
    ['emerald_obelisk_glade',     'Emerald Mana Obelisk',      'emerald_vale', 13, 2, 'assets/backgrounds/tree_of_mana_roots.jpg',     'obelisk'],
    ['emerald_bough_way',         'Bough-Walker\'s Overlook',  'emerald_vale', 14, 2, 'assets/backgrounds/whispering_woods.jpg', 'trail'],
    ['emerald_canopy_bridge',     'High Canopy Vinebridge',    'emerald_vale', 14, 3, 'assets/backgrounds/tree_of_mana_roots.jpg',     'trail'],
    ['emerald_verdant_hollow',    'Verdant Dew Hollow',        'emerald_vale', 15, 3, 'assets/backgrounds/whispering_woods.jpg', 'trail'],
    ['fenrir_bough_altar',        'Fenrir\'s Primeval Altar',  'emerald_vale', 15, 2, 'assets/backgrounds/tree_of_mana_roots.jpg',     'boss_altar', { semiFinalBossId: 'world_eater_fenrir' }],
    ['emerald_sky_glade',         'Sunlit Canopy Plateau',     'emerald_vale', 14, 1, 'assets/backgrounds/tree_of_mana_roots.jpg',     'trail'],
    ['emerald_golden_bough',      'Golden Bough Causeway',     'emerald_vale', 13, 1, 'assets/backgrounds/tree_of_mana_roots.jpg',     'trail'],
    ['aurelion_canopy_monument',  'Aurelion\'s Echo Monument', 'emerald_vale', 15, 1, 'assets/backgrounds/tree_of_mana_roots.jpg',     'final_monument', { climaxId: 'climax_act1_aurelion' }],
    ['emerald_brook_crossing',    'Old Mill Brook Crossing',   'emerald_vale', 10, 2, 'assets/backgrounds/whispering_woods.jpg', 'trail'],
    ['emerald_clover_hill',       'Clover-Wind Hillside',      'emerald_vale', 12, 1, 'assets/backgrounds/whispering_woods.jpg', 'trail'],
    ['emerald_eastern_glade',     'Dewdrop Eastern Glade',     'emerald_vale', 14, 4, 'assets/backgrounds/whispering_woods.jpg', 'trail'],
    ['emerald_river_bend',        'Fern-Arch River Bend',      'emerald_vale', 11, 4, 'assets/backgrounds/whispering_woods.jpg', 'trail'],

    // ---- 🔥 EMBER WASTES FAR CALDERA & DUNE SEA (Far East wx=16..20: +18 stages) ----
    ['ember_sun_dunes',           'Sun-Baked Dune Sea',        'ember_wastes', 16, 6, 'assets/backgrounds/duma_dunes.jpg',       'trail'],
    ['ember_obsidian_bridge',     'Obsidian Lava Bridge',      'ember_wastes', 16, 5, 'assets/backgrounds/gorgon_crater.jpg',  'trail'],
    ['ember_cinder_pass',         'Cinder-Wind Gorge',         'ember_wastes', 16, 7, 'assets/backgrounds/duma_dunes.jpg',       'trail'],
    ['ember_oasis_palms',         'Mirage Palm Oasis',         'ember_wastes', 17, 6, 'assets/backgrounds/duma_dunes.jpg',       'trail'],
    ['ember_ruby_canyon',         'Ruby Glass Canyon',         'ember_wastes', 17, 5, 'assets/backgrounds/gorgon_crater.jpg',  'trail'],
    ['ember_ash_flats',           'Ashen Salt Flats',          'ember_wastes', 17, 7, 'assets/backgrounds/duma_dunes.jpg',       'trail'],
    ['ember_sundial_mesa',        'Ancient Sundial Mesa',      'ember_wastes', 18, 6, 'assets/backgrounds/duma_dunes.jpg',       'trail'],
    ['ember_obelisk_mesa',        'Salamando Flame Obelisk',   'ember_wastes', 18, 5, 'assets/backgrounds/gorgon_crater.jpg',  'obelisk'],
    ['ember_dragonbone_trail',    'Dragonbone Wastes',         'ember_wastes', 18, 7, 'assets/backgrounds/gorgon_crater.jpg',  'trail'],
    ['ember_magma_rim',           'Outer Magma Rim',           'ember_wastes', 19, 6, 'assets/backgrounds/gorgon_crater.jpg',  'trail'],
    ['ember_forge_approach',      'Solar Forge Causeway',      'ember_wastes', 19, 5, 'assets/backgrounds/gorgon_crater.jpg',  'trail'],
    ['helios_forge_altar',        'Helios Solar Forge Altar',  'ember_wastes', 20, 5, 'assets/backgrounds/gorgon_crater.jpg',  'boss_altar', { semiFinalBossId: 'solar_colossus_helios' }],
    ['ember_volcanic_spire',      'Blazing Caldera Spire',     'ember_wastes', 20, 6, 'assets/backgrounds/gorgon_crater.jpg',  'trail'],
    ['ember_cinder_terraces',     'Cinder-Basalt Terraces',    'ember_wastes', 19, 7, 'assets/backgrounds/gorgon_crater.jpg',  'trail'],
    ['ember_south_dunes',         'Crimson Mirage Dunes',      'ember_wastes', 16, 8, 'assets/backgrounds/duma_dunes.jpg',       'trail'],
    ['ember_glass_arches',        'Vitrified Sand Arches',     'ember_wastes', 17, 8, 'assets/backgrounds/duma_dunes.jpg',       'trail'],
    ['ember_north_badlands',      'Brimstone Badlands',        'ember_wastes', 15, 4, 'assets/backgrounds/gorgon_crater.jpg',  'trail'],
    ['ember_sulfur_springs',      'Golden Sulfur Springs',     'ember_wastes', 16, 4, 'assets/backgrounds/gorgon_crater.jpg',  'trail'],

    // ---- 🌊 SUNKEN COAST CORAL ARCHIPELAGO & ABYSSAL REEFS (Far South wy=11..15: +18 stages) ----
    ['coast_coral_causeway',      'Coral Reef Causeway',       'sunken_coast', 8, 11, 'assets/backgrounds/polpota_harbor.jpg',   'trail'],
    ['coast_pearl_lagoon',        'Pearl Shell Lagoon',        'sunken_coast', 9, 11, 'assets/backgrounds/polpota_harbor.jpg',   'trail'],
    ['coast_tidepool_walk',       'Whispering Tidepools',      'sunken_coast', 10, 11,'assets/backgrounds/polpota_harbor.jpg',   'trail'],
    ['coast_smuggler_cove',       'Corsair Smuggler\'s Cove',  'sunken_coast', 11, 10,'assets/backgrounds/ss_buccaneer.jpg',     'trail'],
    ['coast_lantern_pier',        'Old Lighthouse Pier',       'sunken_coast', 11, 11,'assets/backgrounds/polpota_harbor.jpg',   'trail'],
    ['coast_amber_atoll',         'Sun-Drift Atoll',           'sunken_coast', 12, 11,'assets/backgrounds/polpota_harbor.jpg',   'trail'],
    ['coast_obelisk_atoll',       'Undine Tidal Obelisk',      'sunken_coast', 12, 10,'assets/backgrounds/sunken_spire.jpg',   'obelisk'],
    ['coast_seagrass_flats',      'Emerald Seagrass Flats',    'sunken_coast', 7, 12, 'assets/backgrounds/polpota_harbor.jpg',   'trail'],
    ['coast_shell_arch',          'Nautilus Shell Archway',    'sunken_coast', 8, 12, 'assets/backgrounds/sunken_spire.jpg',   'trail'],
    ['coast_sunken_plaza',        'Sunken Bell Plaza',         'sunken_coast', 9, 12, 'assets/backgrounds/sunken_spire.jpg',   'trail'],
    ['coast_driftwood_isle',      'Driftwood Shipwreck Isle',  'sunken_coast', 6, 12, 'assets/backgrounds/ss_buccaneer.jpg',     'trail'],
    ['coast_phantom_sandbar',     'Phantom Corsair Sandbar',   'sunken_coast', 5, 12, 'assets/backgrounds/ss_buccaneer.jpg',     'trail'],
    ['coast_mermaid_grotto',      'Siren\'s Mist Grotto',      'sunken_coast', 7, 13, 'assets/backgrounds/sunken_spire.jpg',   'trail'],
    ['coast_abyss_overlook',      'Abyssal Trench Overlook',   'sunken_coast', 8, 13, 'assets/backgrounds/sunken_spire.jpg',   'trail'],
    ['coast_deep_reef',           'Bioluminescent Deep Reef',  'sunken_coast', 9, 13, 'assets/backgrounds/sunken_spire.jpg',   'trail'],
    ['coast_kraken_shoals',       'Kraken\'s Watch Shoals',    'sunken_coast', 8, 14, 'assets/backgrounds/sunken_spire.jpg',   'trail'],
    ['thalassa_reef_altar',       'Thalassa Abyssal Altar',    'sunken_coast', 8, 15, 'assets/backgrounds/sunken_spire.jpg',   'boss_altar', { semiFinalBossId: 'abyssal_kraken_thalassa' }],
    ['coast_starfish_cape',       'Starfish Breaker Cape',     'sunken_coast', 10, 12,'assets/backgrounds/polpota_harbor.jpg',   'trail'],

    // ---- ❄ FROSTBOUND PEAKS GLACIAL HIGHLANDS & BOREALIS PASS (NW wx=-2..5, wy=-2..4: +18 stages) ----
    ['frost_glacier_step',        'Glacier Steppe Pass',       'frostbound_peaks', 2, 2, 'assets/backgrounds/fieg_snowfields.jpg',     'trail'],
    ['frost_icicle_gorge',        'Icicle Echo Gorge',         'frostbound_peaks', 2, 3, 'assets/backgrounds/fieg_snowfields.jpg',     'trail'],
    ['frost_wind_ridge',          'Howling Windmill Ridge',    'frostbound_peaks', 2, 4, 'assets/backgrounds/junkyard_clockwork.jpg', 'trail'],
    ['frost_gear_valley',         'Clockwork Gear Valley',     'frostbound_peaks', 1, 3, 'assets/backgrounds/junkyard_clockwork.jpg', 'trail'],
    ['frost_snowpine_trail',      'Snowpine Lantern Trail',    'frostbound_peaks', 1, 2, 'assets/backgrounds/fieg_snowfields.jpg',     'trail'],
    ['frost_crystal_arch',        'Frost-Crystal Archway',     'frostbound_peaks', 1, 1, 'assets/backgrounds/fieg_snowfields.jpg',     'trail'],
    ['frost_aurora_bridge',       'Aurora Ice Skybridge',      'frostbound_peaks', 2, 1, 'assets/backgrounds/fieg_snowfields.jpg',     'trail'],
    ['frost_borealis_ledge',      'Borealis Watch Ledge',      'frostbound_peaks', 3, 1, 'assets/backgrounds/fieg_snowfields.jpg',     'trail'],
    ['frost_pendulum_pass',       'Pendulum Canyon Pass',      'frostbound_peaks', 4, 1, 'assets/backgrounds/junkyard_clockwork.jpg', 'trail'],
    ['frost_obelisk_spire',       'Sylphid Gale Obelisk',      'frostbound_peaks', 3, 0, 'assets/backgrounds/fieg_snowfields.jpg',     'obelisk'],
    ['frost_high_glacier',        'High Glacier Summit',       'frostbound_peaks', 2, 0, 'assets/backgrounds/fieg_snowfields.jpg',     'trail'],
    ['frost_chrono_terrace',      'Chrono-Bell Terrace',       'frostbound_peaks', 4, 0, 'assets/backgrounds/junkyard_clockwork.jpg', 'trail'],
    ['frost_frozen_falls',        'Frozen Cataract Bridge',    'frostbound_peaks', 0, 2, 'assets/backgrounds/fieg_snowfields.jpg',     'trail'],
    ['frost_west_plateau',        'Whitewind West Plateau',    'frostbound_peaks', 0, 1, 'assets/backgrounds/fieg_snowfields.jpg',     'trail'],
    ['frost_celestial_cliff',     'Cloud-Piercer Cliff',       'frostbound_peaks', 1, 0, 'assets/backgrounds/fieg_snowfields.jpg',     'trail'],
    ['aion_chrono_altar',         'Aion Clockwork Altar',      'frostbound_peaks', 3, -1,'assets/backgrounds/junkyard_clockwork.jpg', 'boss_altar', { semiFinalBossId: 'clockwork_god_aion' }],
    ['frost_star_ridge',          'Eternity Glacier Ridge',    'frostbound_peaks', 2, -1,'assets/backgrounds/citadel_of_eternity.jpg','trail'],
    ['seraphina_astral_monument', 'Seraphina Astral Monument', 'frostbound_peaks', 2, -2,'assets/backgrounds/citadel_of_eternity.jpg','final_monument', { climaxId: 'climax_act2_seraphina' }],

    // ---- ☾ SHADOWED DEPTHS TWILIGHT MOORS & STARFALL ABYSS (Far West wx=-3..2: +18 stages) ----
    ['shadow_bramble_pass',       'Moonlit Bramble Pass',      'shadowed_depths', -1, 6, 'assets/backgrounds/underworld_gates.jpg', 'trail'],
    ['shadow_lantern_road',       'Lantern-Keeper Causeway',   'shadowed_depths', -1, 7, 'assets/backgrounds/underworld_gates.jpg', 'trail'],
    ['shadow_willow_fen',         'Weeping Willow Fen',        'shadowed_depths',  0, 7, 'assets/backgrounds/underworld_gates.jpg', 'trail'],
    ['shadow_mist_hollow',        'Silver-Mist Hollow',        'shadowed_depths',  0, 8, 'assets/backgrounds/underworld_gates.jpg', 'trail'],
    ['shadow_thorn_arch',         'Thorn-Crown Archway',       'shadowed_depths',  1, 8, 'assets/backgrounds/underworld_gates.jpg', 'trail'],
    ['shadow_crypt_steps',        'Sunken Crypt Steps',        'shadowed_depths',  2, 8, 'assets/backgrounds/underworld_gates.jpg', 'trail'],
    ['shadow_night_meadow',       'Nightbloom Meadow',         'shadowed_depths', -1, 5, 'assets/backgrounds/underworld_gates.jpg', 'trail'],
    ['shadow_starfall_ridge',     'Starfall Basalt Ridge',     'shadowed_depths',  0, 5, 'assets/backgrounds/jumi_starlight_core.jpg','trail'],
    ['shadow_whisper_moors',      'Whispering Twilight Moors', 'shadowed_depths', -2, 6, 'assets/backgrounds/underworld_gates.jpg', 'trail'],
    ['shadow_obsidian_crossing',  'Obsidian Pillar Crossing',  'shadowed_depths', -2, 7, 'assets/backgrounds/underworld_gates.jpg', 'trail'],
    ['shadow_obelisk_moor',       'Shade Eclipse Obelisk',     'shadowed_depths', -2, 8, 'assets/backgrounds/underworld_gates.jpg', 'obelisk'],
    ['shadow_eclipse_watch',      'Eclipse Watchtower',        'shadowed_depths', -1, 8, 'assets/backgrounds/underworld_gates.jpg', 'trail'],
    ['shadow_soul_bridge',        'Bridge of Floating Souls',  'shadowed_depths', -3, 6, 'assets/backgrounds/underworld_gates.jpg', 'trail'],
    ['shadow_void_terrace',       'Void-Mirror Terrace',       'shadowed_depths', -3, 7, 'assets/backgrounds/jumi_starlight_core.jpg','trail'],
    ['malakor_soul_altar',        'Malakor Soul-Gate Altar',   'shadowed_depths', -3, 8, 'assets/backgrounds/underworld_gates.jpg', 'boss_altar', { semiFinalBossId: 'dread_lord_malakor' }],
    ['shadow_abyss_overlook',     'Abyssal Roost Overlook',    'shadowed_depths', -2, 5, 'assets/backgrounds/jumi_starlight_core.jpg','trail'],
    ['shadow_dragon_causeway',    'Nyxar Eclipse Causeway',    'shadowed_depths', -3, 5, 'assets/backgrounds/jumi_starlight_core.jpg','trail'],
    ['nyxar_eclipse_monument',    'Nyxar Eclipse Monument',    'shadowed_depths', -3, 4, 'assets/backgrounds/jumi_starlight_core.jpg','final_monument', { climaxId: 'climax_act3_nyxar' }],

    // ---- ✨ STARLIGHT SANCTUARY CELESTIAL CROWN & MANA CANOPY (Far North wy=-3..1: +16 stages) ----
    ['starlight_prism_walk',      'Prism Cloudwalk',           'starlight_sanctuary', 6, 0, 'assets/backgrounds/lumina_sanctuary.jpg',     'trail'],
    ['starlight_mirror_terrace',  'Astral Mirror Terrace',     'starlight_sanctuary', 8, 0, 'assets/backgrounds/mana_sanctuary.jpg',       'trail'],
    ['starlight_east_bough',      'Luminous East Bough',       'starlight_sanctuary', 9, 1, 'assets/backgrounds/mana_sanctuary.jpg',       'trail'],
    ['starlight_constellation',   'Constellation Plaza',       'starlight_sanctuary', 9, 0, 'assets/backgrounds/mana_sanctuary_apex.jpg',  'trail'],
    ['starlight_obelisk_terrace', 'Lumina Starlight Obelisk',  'starlight_sanctuary', 10, 0,'assets/backgrounds/lumina_sanctuary.jpg',     'obelisk'],
    ['starlight_dawn_bridge',     'Dawn-Crystal Skybridge',    'starlight_sanctuary', 10, 1,'assets/backgrounds/lumina_sanctuary.jpg',     'trail'],
    ['starlight_west_halo',       'Jumi Halo Promenade',       'starlight_sanctuary', 5, 0, 'assets/backgrounds/jumi_starlight_core.jpg',  'trail'],
    ['starlight_crown_west',      'Crown of Spirits West',     'starlight_sanctuary', 6, -1,'assets/backgrounds/mana_sanctuary_apex.jpg',  'trail'],
    ['starlight_crown_center',    'Eight-Spirit Crown Plaza',  'starlight_sanctuary', 7, -1,'assets/backgrounds/mana_sanctuary_apex.jpg',  'trail'],
    ['starlight_crown_east',      'Crown of Spirits East',     'starlight_sanctuary', 8, -1,'assets/backgrounds/mana_sanctuary_apex.jpg',  'trail'],
    ['starlight_eternity_arch',   'Arch of Infinite Mana',     'starlight_sanctuary', 7, -2,'assets/backgrounds/mana_sanctuary_apex.jpg',  'trail'],
    ['starlight_seraph_wing',     'Seraph\'s Wing Walkway',    'starlight_sanctuary', 6, -2,'assets/backgrounds/citadel_of_eternity.jpg',  'trail'],
    ['starlight_sovereign_wing',  'Sovereign\'s Halo Walkway', 'starlight_sanctuary', 8, -2,'assets/backgrounds/mana_sanctuary_apex.jpg',  'trail'],
    ['seraphiel_throne_altar',    'Seraphiel Judgment Altar',  'starlight_sanctuary', 6, -3,'assets/backgrounds/citadel_of_eternity.jpg',  'boss_altar', { semiFinalBossId: 'celestial_archon_seraphiel' }],
    ['starlight_emperor_steps',   'Steps of Infinity',         'starlight_sanctuary', 8, -3,'assets/backgrounds/mana_sanctuary_apex.jpg',  'trail'],
    ['emperor_infinity_altar',    'Infinite Emperor Summit',   'starlight_sanctuary', 7, -3,'assets/backgrounds/mana_sanctuary_apex.jpg',  'final_monument', { climaxId: 'climax_true_emperor' }],
  ];

  // Append all 106 frontier stages + 380+ Grand Continent Expansion stages across 10 Regions
  // and wire orthogonal bidirectional exits automatically!
  {
    const coordMap = new Map();
    for (const s of STAGES) coordMap.set(`${s.wx},${s.wy}`, s);

    const newStages = [];
    const registerStage = (id, name, regionId, wx, wy, bgImage, kind, extra) => {
      const key = `${wx},${wy}`;
      if (coordMap.has(key)) return null;
      const reg = REGION_BY_ID[regionId] || REGIONS[0];
      const st = Object.assign({
        id,
        name,
        regionId,
        kind: kind || 'trail',
        wx,
        wy,
        bgImage,
        peaceful: kind === 'obelisk' || kind === 'outpost' || kind === 'waygate',
        hasChest: kind === 'trail' && ((Math.abs(wx * 7 + wy * 13) % 3) === 0),
        signText: kind === 'boss_altar'
          ? `🔥 Regional Semi-Final Boss Altar — Approach and press [E] / [RB] to challenge!`
          : kind === 'final_monument'
            ? `👑 Grand Final Boss Monument — Approach and press [E] / [RB] for the 2-Stage Climax!`
            : kind === 'obelisk'
              ? `✨ Ancient ${reg.shortName} Mana Obelisk — Touch to restore full HP/ST & claim Lucre!`
              : kind === 'outpost'
                ? `⛺ ${name} — Peaceful Frontier Waystation! Press [E] / [RB] to rest & claim daily supplies!`
                : kind === 'vista'
                  ? `🔭 ${name} — Cartographer's Vista Beacon! Press [E] / [RB] to survey the surrounding 7×7 frontier!`
                  : kind === 'waygate'
                    ? `🌀 ${name} — Ancient Cardinal Waygate! Press [E] / [RB] to attune & warp across Fa'Diel!`
                    : `${reg.icon} ${name} — ${reg.shortName} Frontier`,
        exits: {},
      }, extra || {});
      STAGES.push(st);
      coordMap.set(key, st);
      newStages.push(st);
      return st;
    };

    for (const spec of FRONTIER_EXPANSION_SPECS) {
      const [id, name, regionId, wx, wy, bgImage, kind, extra] = spec;
      registerStage(id, name, regionId, wx, wy, bgImage, kind, extra);
    }

    // ---- GRAND CONTINENT EXPANSION: 4 New Outer Regions + Outer Extensions for all 6 Original Regions ----
    const GRAND_LANDMARKS = [
      // Original 6 Regions — Outposts (6) & Scenic Vista Beacons (6)
      ['emerald_hearth_outpost',   'Whispering Hearth Outpost',     'emerald_vale',        11,  1, 'assets/backgrounds/home_village.jpg',          'outpost'],
      ['emerald_canopy_vista',     'Canopy Heart Panorama',         'emerald_vale',        16,  2, 'assets/backgrounds/tree_of_mana_roots.jpg',    'vista'],
      ['ember_caravan_outpost',    'Cinder Caravan Waystation',     'ember_wastes',        21,  6, 'assets/backgrounds/cinder_market.jpg',         'outpost'],
      ['ember_volcanic_vista',     'Volcanic Horizon Overlook',     'ember_wastes',        24,  6, 'assets/backgrounds/gorgon_crater.jpg',         'vista'],
      ['coast_coral_outpost',      'Coral Lantern Outpost',         'sunken_coast',         9, 14, 'assets/backgrounds/polpota_harbor.jpg',        'outpost'],
      ['coast_abyss_vista',        'Kraken\'s Deep Lighthouse',     'sunken_coast',         8, 17, 'assets/backgrounds/sunken_spire.jpg',          'vista'],
      ['frost_pine_outpost',       'Frostpine Lodge Outpost',       'frostbound_peaks',     4, -1, 'assets/backgrounds/fieg_snowfields.jpg',       'outpost'],
      ['frost_glacier_vista',      'Glacier Crown Overlook',        'frostbound_peaks',     3, -4, 'assets/backgrounds/norn_peaks.jpg',            'vista'],
      ['shadow_lantern_outpost',   'Dusklantern Waystation',        'shadowed_depths',     -6,  6, 'assets/backgrounds/thornspire_keep.jpg',       'outpost'],
      ['shadow_abyss_vista',       'Abyssal Rim Watchtower',        'shadowed_depths',     -7,  7, 'assets/backgrounds/celestial_observatory.jpg', 'vista'],
      ['starlight_pilgrim_outpost','Starlight Pilgrim Waystation',  'starlight_sanctuary',  9, -1, 'assets/backgrounds/lumina_sanctuary.jpg',      'outpost'],
      ['starlight_zenith_vista',   'Mana Apex Horizon Vista',       'starlight_sanctuary',  7, -5, 'assets/backgrounds/mana_sanctuary_apex.jpg',   'vista'],

      // Region 7: Sunspire Savanna — Outpost, Obelisk & 2 Vista Beacons
      ['savanna_caravan_outpost',  'Sunspire Caravan Outpost',      'amber_savanna',       15, 10, 'assets/backgrounds/cinder_market.jpg',         'outpost'],
      ['savanna_sunstone_obelisk', 'Gnome Sunstone Obelisk',        'amber_savanna',       19, 11, 'assets/backgrounds/ancient_ruins.jpg',         'obelisk'],
      ['savanna_lionrock_vista',   'Lionheart Mesa Overlook',       'amber_savanna',       23, 10, 'assets/backgrounds/duma_dunes.jpg',            'vista'],
      ['savanna_canyon_vista',     'Golden Rift Panorama',          'amber_savanna',       15, 15, 'assets/backgrounds/gato_grottoes.jpg',         'vista'],

      // Region 8: Jade Archipelago — Outpost, Obelisk & 2 Vista Beacons
      ['jade_harbor_outpost',      'Jade Harbor Waystation',        'jade_archipelago',     1, 11, 'assets/backgrounds/polpota_harbor.jpg',        'outpost'],
      ['jade_seamist_obelisk',     'Jinn Sea-Mist Obelisk',         'jade_archipelago',    -3, 12, 'assets/backgrounds/lake_kilma.jpg',            'obelisk'],
      ['jade_lighthouse_vista',    'Turtle-Shell Lighthouse',       'jade_archipelago',    -6, 11, 'assets/backgrounds/madora_beach.jpg',          'vista'],
      ['jade_atoll_vista',         'Emerald Atoll Spire',           'jade_archipelago',     3, 16, 'assets/backgrounds/sunken_spire.jpg',          'vista'],

      // Region 9: Skyborne Highlands — Outpost, Obelisk & 2 Vista Beacons
      ['skyborne_cloud_outpost',   'Cloudharbor Sky-Post',          'skyborne_archipelago',15, -2, 'assets/backgrounds/lucemia_spire.jpg',         'outpost'],
      ['skyborne_aether_obelisk',  'Wisp Aether Obelisk',           'skyborne_archipelago',19, -1, 'assets/backgrounds/citadel_of_eternity.jpg',   'obelisk'],
      ['skyborne_griffon_vista',   'Griffon\'s Crown Overlook',     'skyborne_archipelago',23,  0, 'assets/backgrounds/norn_peaks.jpg',            'vista'],
      ['skyborne_nimbus_vista',    'Nimbus Horizon Spire',          'skyborne_archipelago',14, -5, 'assets/backgrounds/mindas_ruins.jpg',          'vista'],

      // Region 10: Astral Rift — Outpost, Obelisk & 2 Vista Beacons
      ['astral_watch_outpost',     'Starfarer\'s Watch Outpost',    'astral_expanse',      -3,  0, 'assets/backgrounds/celestial_observatory.jpg', 'outpost'],
      ['astral_eclipse_obelisk',   'Luna Eclipse Obelisk',          'astral_expanse',      -6,  1, 'assets/backgrounds/jumi_starlight_core.jpg',   'obelisk'],
      ['astral_comet_vista',       'Comet\'s Edge Observatory',     'astral_expanse',      -8,  2, 'assets/backgrounds/celestial_observatory.jpg', 'vista'],
      ['astral_horizon_vista',     'Shattered Horizon Arch',        'astral_expanse',      -1, -5, 'assets/backgrounds/tower_of_leires.jpg',       'vista'],

      // Region 11: Obsidian Caldera & Dragonspine — Outpost, Obelisk, 2 Vistas & East Waygate
      ['caldera_outpost',          'Dragonspine Forge Outpost',     'obsidian_caldera',    27,  6, 'assets/backgrounds/gorgon_crater.jpg',         'outpost'],
      ['caldera_obelisk',          'Inferno Dragon Obelisk',        'obsidian_caldera',    31,  6, 'assets/backgrounds/gorgon_crater.jpg',         'obelisk'],
      ['caldera_vista_east',       'World\'s Edge Magma Spire',     'obsidian_caldera',    34,  6, 'assets/backgrounds/gorgon_crater.jpg',         'vista'],
      ['caldera_vista_north',      'Dragonbone Crest Overlook',     'obsidian_caldera',    29,  2, 'assets/backgrounds/gato_grottoes.jpg',         'vista'],
      ['waygate_east',             'Eastern Dawn Waygate',          'obsidian_caldera',    33,  8, 'assets/backgrounds/gorgon_crater.jpg',         'waygate'],

      // Region 12: Crimson Autumnwood & Amber Fens — Outpost, Obelisk, 2 Vistas & NE Waygate
      ['autumn_outpost',           'Crimson Lantern Village',       'crimson_autumnwood',  25, -3, 'assets/backgrounds/whispering_woods.jpg',      'outpost'],
      ['autumn_obelisk',           'Dryad Maple Obelisk',           'crimson_autumnwood',  29, -2, 'assets/backgrounds/tree_of_mana_roots.jpg',    'obelisk'],
      ['autumn_vista_east',        'Scarlet Horizon Torii',         'crimson_autumnwood',  34,  0, 'assets/backgrounds/white_forest.jpg',          'vista'],
      ['autumn_vista_north',       'Amber Canopy Lookout',          'crimson_autumnwood',  20, -9, 'assets/backgrounds/tree_of_mana_roots.jpg',    'vista'],
      ['waygate_ne',               'Autumnal Gale Waygate',         'crimson_autumnwood',  28, -5, 'assets/backgrounds/whispering_woods.jpg',      'waygate'],

      // Region 13: Boreal Tundra & Eternal Icewall — Outpost, Obelisk, 2 Vistas & North Waygate
      ['boreal_outpost',           'Polaris Glacier Station',       'boreal_tundra',        5, -7, 'assets/backgrounds/fieg_snowfields.jpg',       'outpost'],
      ['boreal_obelisk',           'Borealis Frost Obelisk',        'boreal_tundra',       11, -8, 'assets/backgrounds/norn_peaks.jpg',            'obelisk'],
      ['boreal_vista_crown',       'Crown of the North Pole',       'boreal_tundra',        7,-11, 'assets/backgrounds/norn_peaks.jpg',            'vista'],
      ['boreal_vista_west',        'Mammoth Icewall Arch',          'boreal_tundra',       -5, -8, 'assets/backgrounds/fieg_snowfields.jpg',       'vista'],
      ['waygate_north',            'Northern Aurora Waygate',       'boreal_tundra',        6,-10, 'assets/backgrounds/fieg_snowfields.jpg',       'waygate'],

      // Region 14: Mirage Wastes & Sunken Pyramids — Outpost, Obelisk, 2 Vistas & SE Waygate
      ['mirage_outpost',           'Golden Sphinx Oasis',           'mirage_wastes',       24, 15, 'assets/backgrounds/duma_dunes.jpg',            'outpost'],
      ['mirage_obelisk',           'Solar Pyramid Obelisk',         'mirage_wastes',       28, 14, 'assets/backgrounds/ancient_ruins.jpg',         'obelisk'],
      ['mirage_vista_east',        'Mirage Horizon Pyramid',        'mirage_wastes',       33, 14, 'assets/backgrounds/duma_dunes.jpg',            'vista'],
      ['mirage_vista_south',       'Starlit Dune Sanctuary',        'mirage_wastes',       22, 19, 'assets/backgrounds/ancient_ruins.jpg',         'vista'],
      ['waygate_se',               'Sun-Sand Mirage Waygate',       'mirage_wastes',       29, 17, 'assets/backgrounds/duma_dunes.jpg',            'waygate'],

      // Region 15: Leviathan Abyss & Sunken Trench — Outpost, Obelisk, Vista & S/SW Waygates
      ['abyss_outpost',            'Abyssal Dome Sanctuary',        'leviathan_abyss',      6, 19, 'assets/backgrounds/sunken_spire.jpg',          'outpost'],
      ['abyss_obelisk',            'Leviathan Trench Obelisk',      'leviathan_abyss',     12, 19, 'assets/backgrounds/sunken_spire.jpg',          'obelisk'],
      ['abyss_vista_deep',         'Southernmost Trench Rim',       'leviathan_abyss',      8, 22, 'assets/backgrounds/sunken_spire.jpg',          'vista'],
      ['waygate_south',            'Southern Abyss Waygate',        'leviathan_abyss',      8, 21, 'assets/backgrounds/sunken_spire.jpg',          'waygate'],
      ['waygate_sw',               'Corsair Maelstrom Waygate',     'leviathan_abyss',     -2, 18, 'assets/backgrounds/ss_buccaneer.jpg',          'waygate'],

      // Region 16: Lunaria Isles & Twilight Horizon — Outpost, Obelisk, Vista & W/NW Waygates
      ['lunaria_outpost',          'Crescent Moon Harbor',          'lunaria_isles',      -11,  4, 'assets/backgrounds/moonlit_marsh.jpg',         'outpost'],
      ['lunaria_obelisk',          'Silver Tide Obelisk',           'lunaria_isles',      -12,  9, 'assets/backgrounds/celestial_observatory.jpg', 'obelisk'],
      ['lunaria_vista_west',       'Westernmost Dream Horizon',     'lunaria_isles',      -16,  2, 'assets/backgrounds/celestial_observatory.jpg', 'vista'],
      ['waygate_west',             'Western Twilight Waygate',      'lunaria_isles',      -15,  6, 'assets/backgrounds/jumi_starlight_core.jpg',   'waygate'],
      ['waygate_nw',               'Northwestern Eclipse Waygate',  'lunaria_isles',      -13, -3, 'assets/backgrounds/celestial_observatory.jpg', 'waygate'],
    ];

    for (const lm of GRAND_LANDMARKS) {
      const [id, name, regionId, wx, wy, bgImage, kind] = lm;
      registerStage(id, name, regionId, wx, wy, bgImage, kind);
    }

    // Curated evocative naming palettes & verified background pools per region (100% unique names)
    const REGION_NAMING = {
      emerald_vale: {
        prefix: ['Sunleaf', 'Dewberry', 'Fernbrook', 'Sylvan', 'Briarwood', 'Mossglen', 'Cloverwind', 'Songbird', 'Acorn', 'Meadowlark', 'Greenbough', 'Wildrose'],
        noun:   ['Glade', 'Crossing', 'Terrace', 'Hollow', 'Ridge', 'Orchard', 'Bridge', 'Trail', 'Meadow', 'Vale'],
        bgs:    ['assets/backgrounds/whispering_woods.jpg', 'assets/backgrounds/white_forest.jpg', 'assets/backgrounds/tree_of_mana_roots.jpg', 'assets/backgrounds/lake_kilma.jpg'],
      },
      ember_wastes: {
        prefix: ['Cinderstone', 'Sunforge', 'Basalt', 'Pyrelight', 'Redrock', 'Brimstone', 'Scorchwind', 'Magma', 'Glassfire', 'Copperdune', 'Embercrest', 'Sulfur'],
        noun:   ['Caldera', 'Gorge', 'Mesa', 'Causeway', 'Badlands', 'Spire', 'Flats', 'Canyon', 'Terrace', 'Pass'],
        bgs:    ['assets/backgrounds/duma_dunes.jpg', 'assets/backgrounds/gorgon_crater.jpg', 'assets/backgrounds/gato_grottoes.jpg', 'assets/backgrounds/ulkan_crystal_mines.jpg'],
      },
      sunken_coast: {
        prefix: ['Saltwind', 'Tideglass', 'Pearlcrest', 'Driftwood', 'Seafoam', 'Nautilus', 'Lanternbay', 'Siren', 'Breakwater', 'Barnacle', 'Coralwave', 'Maelstrom'],
        noun:   ['Shoals', 'Lagoon', 'Jetty', 'Atoll', 'Reef', 'Promenade', 'Sandbar', 'Cove', 'Cape', 'Trench'],
        bgs:    ['assets/backgrounds/madora_beach.jpg', 'assets/backgrounds/polpota_harbor.jpg', 'assets/backgrounds/sunken_spire.jpg', 'assets/backgrounds/ss_buccaneer.jpg'],
      },
      frostbound_peaks: {
        prefix: ['Rimecrest', 'Whitewind', 'Frostglass', 'Borealis', 'Icefall', 'Snowdrift', 'Clockspire', 'Silverpine', 'Hailstone', 'Glacier', 'Cryo', 'Winterbell'],
        noun:   ['Pass', 'Switchback', 'Summit', 'Ridge', 'Colonnade', 'Plateau', 'Ledge', 'Canyon', 'Steppe', 'Balcony'],
        bgs:    ['assets/backgrounds/fieg_snowfields.jpg', 'assets/backgrounds/norn_peaks.jpg', 'assets/backgrounds/mindas_ruins.jpg', 'assets/backgrounds/junkyard_clockwork.jpg'],
      },
      shadowed_depths: {
        prefix: ['Umbral', 'Nightshade', 'Duskveil', 'Wraithwood', 'Moonthorn', 'Gloomspire', 'Cinderash', 'Ravenwing', 'Brambledeep', 'Phantom', 'Voidstone', 'Shadecrest'],
        noun:   ['Moors', 'Ravine', 'Causeway', 'Crossing', 'Walk', 'Cliff', 'Hollow', 'Steps', 'Watch', 'Gate'],
        bgs:    ['assets/backgrounds/thornspire_keep.jpg', 'assets/backgrounds/underworld_gates.jpg', 'assets/backgrounds/tower_of_leires.jpg', 'assets/backgrounds/celestial_observatory.jpg'],
      },
      starlight_sanctuary: {
        prefix: ['Radiant', 'Aurelia', 'Solstice', 'Prismwing', 'Seraphic', 'Dawnlight', 'Celestia', 'Haloglen', 'Luminar', 'Eternity', 'Starwoven', 'Sanctum'],
        noun:   ['Bough', 'Skybridge', 'Plaza', 'Terrace', 'Promenade', 'Arch', 'Crown', 'Steps', 'Walkway', 'Halo'],
        bgs:    ['assets/backgrounds/lumina_sanctuary.jpg', 'assets/backgrounds/mana_sanctuary.jpg', 'assets/backgrounds/mana_sanctuary_apex.jpg', 'assets/backgrounds/citadel_of_eternity.jpg'],
      },
      amber_savanna: {
        prefix: ['Goldmane', 'Acacia', 'Sunspire', 'Ochre', 'Amberwind', 'Savanna', 'Sandstone', 'Redcliff', 'Tawny', 'Mirage', 'Warmstone', 'Bronze'],
        noun:   ['Steppes', 'Grassland', 'Mesa', 'Crossing', 'Canyon', 'Basin', 'Oasis', 'Escarpment', 'Trail', 'Plains'],
        bgs:    ['assets/backgrounds/duma_dunes.jpg', 'assets/backgrounds/ancient_ruins.jpg', 'assets/backgrounds/gato_grottoes.jpg', 'assets/backgrounds/cinder_market.jpg'],
      },
      jade_archipelago: {
        prefix: ['Jadewave', 'Bamboo', 'Mistveil', 'Emerald', 'Lagoon', 'Turtleback', 'Monsoon', 'Seamist', 'Lotusbay', 'Driftjade', 'Tidepool', 'Coralmist'],
        noun:   ['Isle', 'Causeway', 'Atoll', 'Lagoon', 'Pier', 'Arch', 'Channel', 'Cove', 'Shallows', 'Sandbar'],
        bgs:    ['assets/backgrounds/madora_beach.jpg', 'assets/backgrounds/lake_kilma.jpg', 'assets/backgrounds/polpota_harbor.jpg', 'assets/backgrounds/sunken_spire.jpg'],
      },
      skyborne_archipelago: {
        prefix: ['Cloudsteppe', 'Zephyr', 'Griffon', 'Nimbus', 'Skymarble', 'Windvane', 'Stratosphere', 'Galehorn', 'Aether', 'Highwind', 'Suncloud', 'Wingcrest'],
        noun:   ['Bridge', 'Plateau', 'Eyrie', 'Spire', 'Terrace', 'Archway', 'Walk', 'Overlook', 'Citadel', 'Heights'],
        bgs:    ['assets/backgrounds/lucemia_spire.jpg', 'assets/backgrounds/norn_peaks.jpg', 'assets/backgrounds/mindas_ruins.jpg', 'assets/backgrounds/citadel_of_eternity.jpg'],
      },
      astral_expanse: {
        prefix: ['Starfall', 'Cometglass', 'Nebula', 'Eclipse', 'Riftstone', 'Astral', 'Lunar', 'Voidstar', 'Meteor', 'Quasar', 'Solstice', 'Cosmos'],
        noun:   ['Plain', 'Crater', 'Causeway', 'Terrace', 'Monolith', 'Basin', 'Horizon', 'Bridge', 'Sanctum', 'Expanse'],
        bgs:    ['assets/backgrounds/celestial_observatory.jpg', 'assets/backgrounds/jumi_starlight_core.jpg', 'assets/backgrounds/tower_of_leires.jpg', 'assets/backgrounds/citadel_of_eternity.jpg'],
      },
      obsidian_caldera: {
        prefix: ['Dragonspine', 'Obsidian', 'Lavafall', 'Inferno', 'Blackglass', 'Pyroclast', 'Ashborn', 'Brimfire', 'Ignis', 'Cinderfang', 'Vulcan', 'Embermaw', 'Slagstone', 'Hellforge'],
        noun:   ['Caldera', 'Fissure', 'Crag', 'Ridge', 'Bridge', 'Spire', 'Trench', 'Overlook', 'Canyon', 'Crucible'],
        bgs:    ['assets/backgrounds/gorgon_crater.jpg', 'assets/backgrounds/gato_grottoes.jpg', 'assets/backgrounds/ulkan_crystal_mines.jpg', 'assets/backgrounds/duma_dunes.jpg'],
      },
      crimson_autumnwood: {
        prefix: ['Scarlet', 'Mapleleaf', 'Vermilion', 'Ciderbrook', 'Autumnal', 'Amberfen', 'Copperwood', 'Foxfire', 'Russet', 'Harvest', 'Ginkgo', 'Saffron', 'Lanternwood', 'Redbough'],
        noun:   ['Grove', 'Bridge', 'Shrine', 'Hollow', 'Falls', 'Terrace', 'Glade', 'Crossing', 'Path', 'Canopy'],
        bgs:    ['assets/backgrounds/whispering_woods.jpg', 'assets/backgrounds/white_forest.jpg', 'assets/backgrounds/tree_of_mana_roots.jpg', 'assets/backgrounds/lake_kilma.jpg'],
      },
      boreal_tundra: {
        prefix: ['Polaris', 'Icewall', 'Permafrost', 'Mammoth', 'Aurora', 'Glacial', 'Snowveil', 'Crystalfloe', 'Northwind', 'Frosthorn', 'Rimefield', 'Tundra', 'Borealis', 'Subzero'],
        noun:   ['Tundra', 'Floe', 'Glacier', 'Arch', 'Steppe', 'Basin', 'Crest', 'Ledge', 'Canyon', 'Expanse'],
        bgs:    ['assets/backgrounds/fieg_snowfields.jpg', 'assets/backgrounds/norn_peaks.jpg', 'assets/backgrounds/mindas_ruins.jpg', 'assets/backgrounds/lucemia_spire.jpg'],
      },
      mirage_wastes: {
        prefix: ['Sphinx', 'Sunpyramid', 'Mirage', 'Goldensand', 'Pharaoh', 'Scarab', 'Ankhstone', 'Duneveil', 'Solstice', 'Sandglass', 'Sunlit', 'Ochre', 'Canyonwind', 'Staroasis'],
        noun:   ['Dunes', 'Pyramid', 'Causeway', 'Oasis', 'Ruins', 'Terrace', 'Escarpment', 'Sanctuary', 'Basin', 'Flats'],
        bgs:    ['assets/backgrounds/duma_dunes.jpg', 'assets/backgrounds/ancient_ruins.jpg', 'assets/backgrounds/cinder_market.jpg', 'assets/backgrounds/gato_grottoes.jpg'],
      },
      leviathan_abyss: {
        prefix: ['Leviathan', 'Abyssal', 'Kelpglass', 'Deepwater', 'Trenchlight', 'Biolume', 'Nautilus', 'Sunken', 'Maelstrom', 'Pearlbed', 'Coralspire', 'Pelagic', 'Hadal', 'Tidecrest'],
        noun:   ['Trench', 'Reef', 'Cathedral', 'Dome', 'Grotto', 'Atoll', 'Canyon', 'Shoals', 'Arch', 'Abyss'],
        bgs:    ['assets/backgrounds/sunken_spire.jpg', 'assets/backgrounds/madora_beach.jpg', 'assets/backgrounds/polpota_harbor.jpg', 'assets/backgrounds/ss_buccaneer.jpg'],
      },
      lunaria_isles: {
        prefix: ['Lunaria', 'Moonstone', 'Crescent', 'Silvermist', 'Dreamtide', 'Starbay', 'Nightpearl', 'Tideglass', 'Twilight', 'Selene', 'Moonglow', 'Eventide', 'Shadowbay', 'Lullaby', 'Nocturne', 'Opalwave'],
        noun:   ['Isle', 'Harbor', 'Bridge', 'Lagoon', 'Cliff', 'Sanctum', 'Atoll', 'Causeway', 'Pier', 'Horizon', 'Cove'],
        bgs:    ['assets/backgrounds/moonlit_marsh.jpg', 'assets/backgrounds/celestial_observatory.jpg', 'assets/backgrounds/jumi_starlight_core.jpg', 'assets/backgrounds/madora_beach.jpg'],
      },
    };

    const regionCounters = {};
    const addRegionRows = (regionId, rows) => {
      const cfg = REGION_NAMING[regionId];
      if (!cfg) return;
      for (const [wy, xStart, xEnd] of rows) {
        for (let wx = xStart; wx <= xEnd; wx++) {
          if (coordMap.has(`${wx},${wy}`)) continue;
          const idx = regionCounters[regionId] || 0;
          regionCounters[regionId] = idx + 1;
          const pName = cfg.prefix[idx % cfg.prefix.length];
          const nName = cfg.noun[Math.floor(idx / cfg.prefix.length) % cfg.noun.length];
          const tierSuffix = Math.floor(idx / (cfg.prefix.length * cfg.noun.length));
          const name = tierSuffix > 0 ? `${pName} ${nName} ${['II', 'III', 'IV'][tierSuffix - 1] || tierSuffix + 1}` : `${pName} ${nName}`;
          const bg = cfg.bgs[(Math.abs(wx * 5 + wy * 3) + idx) % cfg.bgs.length];
          const id = `${regionId.split('_')[0]}_${wx < 0 ? 'm' + Math.abs(wx) : wx}_${wy < 0 ? 'm' + Math.abs(wy) : wy}`;
          registerStage(id, name, regionId, wx, wy, bg, 'trail');
        }
      }
    };

    // 1) Outer Frontier Extensions for the 6 Original Regions
    addRegionRows('emerald_vale', [
      [0, 11, 14], [1, 16, 16], [2, 16, 17], [3, 16, 17],
    ]);
    addRegionRows('ember_wastes', [
      [4, 17, 21], [5, 15, 15], [5, 21, 23], [6, 21, 24], [7, 20, 23],
    ]);
    addRegionRows('sunken_coast', [
      [12, 11, 11], [13, 6, 6], [13, 10, 11], [14, 7, 10], [15, 7, 9], [16, 7, 9], [17, 8, 8],
    ]);
    addRegionRows('frostbound_peaks', [
      [-4, 3, 3], [-3, 2, 4], [-2, 3, 5], [-1, 4, 5], [4, 1, 1], [5, 1, 2],
    ]);
    addRegionRows('shadowed_depths', [
      [5, -5, -4], [6, -6, -4], [7, -7, -4], [8, -6, -4],
    ]);
    addRegionRows('starlight_sanctuary', [
      [-5, 6, 8], [-4, 6, 9], [-3, 9, 9], [-2, 9, 9], [-1, 9, 9],
    ]);

    // 2) Region 7: Sunspire Savanna & Golden Steppes (Southeast Continent)
    addRegionRows('amber_savanna', [
      [8, 12, 15], [8, 18, 22],
      [9, 11, 23],
      [10, 13, 23],
      [11, 13, 23],
      [12, 12, 22],
      [13, 12, 21],
      [14, 11, 19],
      [15, 13, 17],
    ]);

    // 3) Region 8: Jade Archipelago & Mist Isles (Southwest Sea)
    addRegionRows('jade_archipelago', [
      [9, -5, 5],
      [10, -6, 4],
      [11, -6, 4],
      [12, -5, 4],
      [13, -4, 5],
      [14, -3, 6],
      [15, -1, 6],
      [16, 1, 5],
    ]);

    // 4) Region 9: Skyborne Highlands & Cloudsteppe (Northeast Sky-Realm)
    addRegionRows('skyborne_archipelago', [
      [3, 18, 22],
      [2, 18, 23],
      [1, 17, 23],
      [0, 15, 23],
      [-1, 10, 22],
      [-2, 10, 21],
      [-3, 10, 20],
      [-4, 10, 18],
      [-5, 12, 16],
    ]);

    // 5) Region 10: Astral Rift & Shattered Horizon (Northwest Cosmos)
    addRegionRows('astral_expanse', [
      [4, -7, -4], [4, -2, 0],
      [3, -8, 0],
      [2, -8, -1],
      [1, -8, -1],
      [0, -8, 0],
      [-1, -7, 1],
      [-2, -6, 1],
      [-3, -5, 1],
      [-4, -4, 2],
      [-5, -2, 1],
    ]);

    // 6) Region 11: Obsidian Caldera & Dragonspine (Far East)
    addRegionRows('obsidian_caldera', [
      [2, 24, 30],
      [3, 23, 32],
      [4, 22, 33],
      [5, 24, 34],
      [6, 25, 34],
      [7, 24, 34],
      [8, 23, 33],
      [9, 24, 33],
      [10, 24, 32],
      [11, 24, 31],
    ]);

    // 7) Region 12: Crimson Autumnwood & Amber Fens (Far Northeast)
    addRegionRows('crimson_autumnwood', [
      [1, 24, 33],
      [0, 24, 34],
      [-1, 23, 34],
      [-2, 22, 33],
      [-3, 21, 32],
      [-4, 19, 31],
      [-5, 17, 30],
      [-6, 16, 28],
      [-7, 16, 26],
      [-8, 17, 24],
      [-9, 18, 22],
    ]);

    // 8) Region 13: Boreal Tundra & Eternal Icewall (Far North)
    addRegionRows('boreal_tundra', [
      [-5, -5, -3], [-5, 2, 5], [-5, 9, 11],
      [-6, -6, 15],
      [-7, -6, 15],
      [-8, -5, 16],
      [-9, -4, 17],
      [-10, -2, 15],
      [-11, 2, 12],
    ]);

    // 9) Region 14: Mirage Wastes & Sunken Pyramids (Far Southeast)
    addRegionRows('mirage_wastes', [
      [12, 23, 32],
      [13, 22, 33],
      [14, 20, 33],
      [15, 18, 32],
      [16, 16, 31],
      [17, 16, 29],
      [18, 17, 27],
      [19, 19, 25],
    ]);

    // 10) Region 15: Leviathan Abyss & Sunken Trench (Far South)
    addRegionRows('leviathan_abyss', [
      [15, 10, 12],
      [16, -2, 0], [16, 6, 6], [16, 10, 15],
      [17, -3, 7], [17, 9, 15],
      [18, -4, 16],
      [19, -3, 18],
      [20, -1, 16],
      [21, 2, 14],
      [22, 5, 11],
    ]);

    // 11) Region 16: Lunaria Isles & Twilight Horizon (Far West)
    addRegionRows('lunaria_isles', [
      [-6, -10, -7],
      [-5, -12, -6],
      [-4, -13, -5],
      [-3, -14, -6],
      [-2, -15, -7],
      [-1, -15, -8],
      [0, -16, -9],
      [1, -16, -9],
      [2, -16, -9],
      [3, -16, -9],
      [4, -16, -8],
      [5, -15, -6],
      [6, -15, -7],
      [7, -15, -8],
      [8, -14, -7],
      [9, -14, -6],
      [10, -13, -7],
      [11, -13, -7],
      [12, -12, -6],
      [13, -11, -5],
      [14, -9, -4],
      [15, -7, -2],
    ]);

    const dirs = [
      ['north', 'south', 0, -1],
      ['south', 'north', 0,  1],
      ['east',  'west',  1,  0],
      ['west',  'east', -1,  0],
    ];
    for (const st of newStages) {
      for (const [d, opp, dx, dy] of dirs) {
        const nb = coordMap.get(`${st.wx + dx},${st.wy + dy}`);
        if (!nb) continue;
        if (!st.exits[d] && !nb.exits[opp]) {
          st.exits[d] = nb.id;
          nb.exits[opp] = st.id;
        }
      }
    }
  }

  const STAGE_BY_ID = Object.fromEntries(STAGES.map((s) => [s.id, s]));
  const STAGE_BY_ARTIFACT = {};
  for (const s of STAGES) {
    if (s.artifactId) STAGE_BY_ARTIFACT[s.artifactId] = s;
  }

  /**
   * Legendary Astral Inner Sanctum stages remain sealed by Astral Mist until a Starlight
   * Sanctuary Artifact (e.g. Glass Prism) is earned; all other wilderness roads across
   * the entire 95-stage continent can be explored freely right away!
   */
  const INNER_SANCTUM_STAGES = new Set([
    'mana_bough_promenade',
    'jumi_starlight_core_gate',
    'citadel_eternity_gate',
    'mana_sanctuary_gate',
    'mana_apex_gate',
    'celestial_bough_overlook',
  ]);

  function getStageWidth(stageId) {
    const st = STAGE_BY_ID[stageId];
    if (!st) return 6400;
    if (typeof st.stageWidth === 'number') return st.stageWidth;
    return st.kind === 'hub' ? 3800 : 6400;
  }

  function getStageHeight(stageId) {
    const st = STAGE_BY_ID[stageId];
    if (!st) return 3840;
    if (typeof st.stageHeight === 'number') return st.stageHeight;
    return st.kind === 'hub' ? 2400 : 3840;
  }

  /**
   * Deterministic hand-painted 2.5D world scenery across 16 distinct biomes
   * scattered over the colossal 6400x3840 open field, keeping the central plaza and N/S/E/W crossroads clear!
   */
  function getStageScenery(stageId) {
    const st = STAGE_BY_ID[stageId];
    if (!st) return [];
    const w = getStageWidth(stageId);
    const h = getStageHeight(stageId);
    const midX = Math.round(w / 2);
    const midZ = Math.round(h / 2);
    let seed = 2166136261;
    for (let i = 0; i < stageId.length; i++) {
      seed ^= stageId.charCodeAt(i);
      seed = Math.imul(seed, 16777619) >>> 0;
    }
    const rand = () => {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      return seed / 4294967296;
    };

    const biomeKinds = {
      emerald_vale:        ['tree', 'tree', 'bush', 'flower', 'rock', 'lantern'],
      ember_wastes:        ['cactus', 'rock', 'crystal', 'pillar', 'brazier', 'rock'],
      sunken_coast:        ['palm', 'palm', 'rock', 'bush', 'lantern', 'coral'],
      frostbound_peaks:    ['pine', 'pine', 'rock', 'crystal', 'pillar', 'lantern'],
      shadowed_depths:     ['dead_tree', 'pillar', 'rock', 'lantern', 'bush', 'crystal'],
      starlight_sanctuary: ['crystal', 'pillar', 'tree', 'flower', 'lantern', 'crystal'],
      amber_savanna:       ['acacia', 'acacia', 'rock', 'cactus', 'brazier', 'flower'],
      jade_archipelago:    ['bamboo', 'bamboo', 'palm', 'coral', 'lantern', 'rock'],
      skyborne_archipelago:['windmill', 'pillar', 'crystal', 'pine', 'flower', 'lantern'],
      astral_expanse:      ['monolith', 'monolith', 'crystal', 'dead_tree', 'pillar', 'lantern'],
      obsidian_caldera:    ['lava_spire', 'lava_spire', 'brazier', 'rock', 'pillar', 'crystal'],
      crimson_autumnwood:  ['maple_tree', 'maple_tree', 'lantern', 'bush', 'flower', 'rock'],
      boreal_tundra:       ['ice_arch', 'ice_arch', 'pine', 'crystal', 'rock', 'lantern'],
      mirage_wastes:       ['pyramid', 'pyramid', 'palm', 'cactus', 'pillar', 'brazier'],
      leviathan_abyss:     ['kelp_pillar', 'kelp_pillar', 'coral', 'crystal', 'pillar', 'lantern'],
      lunaria_isles:       ['moon_arch', 'moon_arch', 'crystal', 'lantern', 'flower', 'monolith'],
    };
    const pool = biomeKinds[st.regionId] || biomeKinds.emerald_vale;
    const out = [];
    const targetCount = st.kind === 'hub' ? 76 : 128;

    for (let i = 0; i < targetCount * 3 && out.length < targetCount; i++) {
      const x = Math.round(140 + rand() * (w - 280));
      const z = Math.round(200 + rand() * (h - 300));
      // Keep center landmark plaza & N/S/E/W roads open for smooth unobstructed travel!
      const nearCenter = Math.hypot(x - midX, z - midZ) < 205;
      const onNSRoad = Math.abs(x - midX) < 96 && ((st.exits && st.exits.north && z < midZ) || (st.exits && st.exits.south && z > midZ));
      const onEWRoad = Math.abs(z - midZ) < 84 && ((st.exits && st.exits.west && x < midX) || (st.exits && st.exits.east && x > midX));
      if (nearCenter || onNSRoad || onEWRoad) continue;
      // Avoid crowding another tall scenery prop too closely
      if (out.some((o) => Math.hypot(o.x - x, o.z - z) < 120)) continue;
      const kind = pool[Math.floor(rand() * pool.length)];
      out.push({
        kind,
        x,
        z,
        scale: Number((0.82 + rand() * 0.46).toFixed(2)),
        flip: rand() > 0.5 ? -1 : 1,
      });
    }
    return out;
  }

  function createDefaultWorldTravelState() {
    return {
      currentStageId: 'home_village_square',
      visitedStages: ['home_village_square'],
      unlockedRegions: REGIONS.filter((r) => r.starterOpen).map((r) => r.id),
      lootedChests: [],
      surveyedVistas: [],
      claimedOutposts: [],
      attunedWaygates: [],
      lastChestRefreshDay: 0,
      spawnX: 1900,
      spawnZ: 1258,
      totalTransitions: 0,
    };
  }

  function ensureWorldTravelState(state) {
    if (!state || typeof state !== 'object') return createDefaultWorldTravelState();
    if (!state.worldTravel || typeof state.worldTravel !== 'object') {
      state.worldTravel = createDefaultWorldTravelState();
    }
    const wt = state.worldTravel;
    if (!STAGE_BY_ID[wt.currentStageId]) wt.currentStageId = 'home_village_square';
    if (!Array.isArray(wt.visitedStages) || wt.visitedStages.length === 0) {
      wt.visitedStages = ['home_village_square'];
    }
    if (!wt.visitedStages.includes(wt.currentStageId)) {
      wt.visitedStages.push(wt.currentStageId);
    }
    if (!Array.isArray(wt.unlockedRegions) || wt.unlockedRegions.length === 0) {
      wt.unlockedRegions = ['emerald_vale'];
    }
    for (const reg of REGIONS) {
      if (reg.starterOpen && !wt.unlockedRegions.includes(reg.id)) wt.unlockedRegions.push(reg.id);
    }
    if (!Array.isArray(wt.lootedChests)) wt.lootedChests = [];
    if (!Array.isArray(wt.surveyedVistas)) wt.surveyedVistas = [];
    if (!Array.isArray(wt.claimedOutposts)) wt.claimedOutposts = [];
    if (!Array.isArray(wt.attunedWaygates)) wt.attunedWaygates = [];
    if (typeof wt.lastChestRefreshDay !== 'number' || !Number.isFinite(wt.lastChestRefreshDay)) {
      wt.lastChestRefreshDay = state.daysPassed || 0;
    }
    if (typeof wt.spawnX !== 'number' || !Number.isFinite(wt.spawnX)) wt.spawnX = 1900;
    if (typeof wt.spawnZ !== 'number' || !Number.isFinite(wt.spawnZ)) wt.spawnZ = 1258;
    if (typeof wt.totalTransitions !== 'number' || !Number.isFinite(wt.totalTransitions)) wt.totalTransitions = 0;

    // Refresh trail chests & daily outpost supply caches when a new Mana Day dawns
    const curDay = state.daysPassed || 0;
    if (curDay !== wt.lastChestRefreshDay) {
      wt.lootedChests = [];
      wt.claimedOutposts = [];
      wt.lastChestRefreshDay = curDay;
    }
    return wt;
  }

  function isArtifactUnlocked(state, artifactId) {
    if (!artifactId) return true;
    if (!state) return false;
    if (state.placedArtifacts && state.placedArtifacts[artifactId]) return true;
    if (Array.isArray(state.inventoryArtifacts) && state.inventoryArtifacts.includes(artifactId)) return true;
    return false;
  }

  function isRegionUnlocked(state, regionId) {
    const reg = REGION_BY_ID[regionId];
    if (!reg) return false;
    if (reg.starterOpen) return true;
    return (reg.unlockArtifacts || []).some((artId) => isArtifactUnlocked(state, artId));
  }

  function isStageWalkable(state, stageId) {
    const st = STAGE_BY_ID[stageId];
    if (!st) return false;
    if (INNER_SANCTUM_STAGES.has(stageId)) {
      return isRegionUnlocked(state, 'starlight_sanctuary');
    }
    return true;
  }

  function isDungeonGateUnlocked(state, stageId) {
    const st = STAGE_BY_ID[stageId];
    if (!st) return false;
    if (st.kind === 'hub') return true;
    if (!st.artifactId) return false;
    return isArtifactUnlocked(state, st.artifactId);
  }

  function getRegionUnlockHint(regionId, Schemas) {
    const reg = REGION_BY_ID[regionId];
    if (!reg) return 'Explore Fa\'Diel to unseal';
    const firstArtId = reg.unlockArtifacts && reg.unlockArtifacts[0];
    const art = Schemas && Schemas.ARTIFACTS && firstArtId ? Schemas.ARTIFACTS[firstArtId] : null;
    return art ? `Earn ${art.name} to unseal ${reg.shortName}` : `Earn a ${reg.shortName} Artifact`;
  }

  /**
   * Automatically manifest any owned Artifacts in `state.inventoryArtifacts` onto
   * the canonical optimal resonance coordinates in `state.grid` & `state.placedArtifacts`.
   * Zero manual 6x6 tile placement required; preserves 100% of Mana, Resonances, Quests,
   * Shrines, and World Events!
   */
  function syncContinentArtifacts(state, deps) {
    const wt = ensureWorldTravelState(state);
    const {
      Schemas,
      GRID_SIZE = 6,
      recalculateMana,
      evaluateResonances,
      evaluateQuests,
      evaluateSecretEncounters,
      WorldEvents,
    } = deps || {};

    if (!state || !Array.isArray(state.grid)) {
      return { newlyManifested: [], newlyUnlockedRegions: [], unlockedQuests: [], unlockedResonances: [] };
    }

    const prevOpenRegions = new Set(wt.unlockedRegions || ['emerald_vale']);
    const newlyManifested = [];

    // Ensure starter mailbox & mossy_stone exist if somehow missing on a fresh continent boot
    if (!state.placedArtifacts) state.placedArtifacts = {};
    if (!Array.isArray(state.inventoryArtifacts)) state.inventoryArtifacts = [];

    const toPlace = state.inventoryArtifacts.slice();
    for (const artId of toPlace) {
      if (state.placedArtifacts[artId]) {
        state.inventoryArtifacts = state.inventoryArtifacts.filter((id) => id !== artId);
        continue;
      }
      // Prefer canonical resonance coordinate; fallback to first empty grid cell
      let target = CANONICAL_RESONANCE_COORDS[artId];
      if (!target || !state.grid[target.row] || !state.grid[target.row][target.col] || state.grid[target.row][target.col].artifactId) {
        target = null;
        for (let r = 0; r < GRID_SIZE && !target; r++) {
          for (let c = 0; c < GRID_SIZE && !target; c++) {
            if (state.grid[r] && state.grid[r][c] && !state.grid[r][c].artifactId) {
              target = { col: c, row: r };
            }
          }
        }
      }
      if (!target) continue;
      state.grid[target.row][target.col].artifactId = artId;
      if (Array.isArray(state.clearedLands) && state.clearedLands.includes(artId)) {
        state.grid[target.row][target.col].cleared = true;
      }
      state.placedArtifacts[artId] = { col: target.col, row: target.row };
      state.inventoryArtifacts = state.inventoryArtifacts.filter((id) => id !== artId);
      newlyManifested.push(artId);
    }

    let unlockedResonances = [];
    let unlockedQuests = [];
    let unlockedSecrets = [];
    if (newlyManifested.length > 0) {
      if (typeof recalculateMana === 'function') recalculateMana(state);
      if (typeof evaluateResonances === 'function') {
        unlockedResonances = evaluateResonances(state) || [];
        for (const r of unlockedResonances) {
          if (Array.isArray(state.diary)) {
            state.diary.push(`World Resonance Awakened: ${r.icon} ${r.name} (${r.desc})!`);
          }
        }
      }
      if (WorldEvents && typeof WorldEvents.syncWorldEvents === 'function') {
        const weSync = WorldEvents.syncWorldEvents(state, Schemas);
        if (weSync && weSync.changed && typeof recalculateMana === 'function') recalculateMana(state);
      }
      if (typeof evaluateQuests === 'function') unlockedQuests = evaluateQuests(state) || [];
      if (typeof evaluateSecretEncounters === 'function') unlockedSecrets = evaluateSecretEncounters(state) || [];
    }

    const newlyUnlockedRegions = REGIONS.filter(
      (r) => !prevOpenRegions.has(r.id) && isRegionUnlocked(state, r.id)
    );
    for (const r of newlyUnlockedRegions) {
      if (!wt.unlockedRegions.includes(r.id)) wt.unlockedRegions.push(r.id);
    }

    // Ensure visitedStages contains home_village_square
    if (!wt.visitedStages.includes('home_village_square')) wt.visitedStages.push('home_village_square');

    return { newlyManifested, newlyUnlockedRegions, unlockedQuests, unlockedResonances, unlockedSecrets };
  }

  function getStageExits(state, stageId, deps) {
    const st = STAGE_BY_ID[stageId];
    if (!st) return { north: null, south: null, east: null, west: null };
    const { Schemas, LandMake } = deps || {};
    const wt = ensureWorldTravelState(state);
    const out = { north: null, south: null, east: null, west: null };
    const w = getStageWidth(stageId);
    const h = getStageHeight(stageId);
    const midX = Math.round(w / 2);
    const midZ = Math.round(h / 2);
    const posMap = {
      east:  { x: w - 50, z: midZ },
      west:  { x: 76,     z: midZ },
      north: { x: midX,   z: 156 },
      south: { x: midX,   z: h - 84 },
    };
    for (const dir of ['north', 'south', 'east', 'west']) {
      const targetId = st.exits && st.exits[dir];
      if (!targetId || !STAGE_BY_ID[targetId]) continue;
      const target = STAGE_BY_ID[targetId];
      const targetRegion = REGION_BY_ID[target.regionId] || REGIONS[0];
      const unlocked = isStageWalkable(state, targetId);
      const art = target.artifactId && Schemas && Schemas.ARTIFACTS ? Schemas.ARTIFACTS[target.artifactId] : null;
      const hasQuest = Boolean(target.artifactId && LandMake && typeof LandMake.getActiveQuestForLand === 'function' && LandMake.getActiveQuestForLand(state, target.artifactId));
      const events = target.artifactId && LandMake && typeof LandMake.getWorldEventsForArtifact === 'function'
        ? LandMake.getWorldEventsForArtifact(state, target.artifactId)
        : [];
      const gateOpen = target.kind === 'land' ? isDungeonGateUnlocked(state, targetId) : true;
      const dirArrow = dir === 'east' ? '▶' : dir === 'west' ? '◀' : dir === 'north' ? '▲' : '▼';
      out[dir] = {
        dir,
        x: posMap[dir].x,
        z: posMap[dir].z,
        targetId,
        targetName: target.name,
        regionId: target.regionId,
        regionName: targetRegion.shortName,
        regionIcon: targetRegion.icon,
        regionColor: targetRegion.color,
        unlocked,
        lockReason: unlocked ? '' : getRegionUnlockHint(target.regionId, Schemas),
        isDungeon: target.kind === 'land',
        isHome: target.kind === 'hub',
        gateOpen,
        artifactId: target.artifactId || null,
        artifactName: art ? art.name : '',
        hasQuest,
        hasEvent: events.length > 0,
        visited: wt.visitedStages.includes(targetId),
        label: unlocked
          ? `${targetRegion.icon} ${target.name}${hasQuest ? ' (!)' : ''}`
          : `🔒 ${targetRegion.shortName}`,
        shortArrow: dirArrow,
      };
    }
    return out;
  }

  function getStageInteractPortal(state, stageId, deps) {
    const st = STAGE_BY_ID[stageId];
    if (!st) return null;
    const { Schemas, LandMake } = deps || {};
    const midX = Math.round(getStageWidth(stageId) / 2);
    const midZ = Math.round(getStageHeight(stageId) / 2);
    if (st.kind === 'hub') {
      return {
        kind: 'home',
        x: midX,
        z: midZ - 26,
        unlocked: true,
        icon: '🏡',
        title: 'Home Treehouse & Village',
        subtitle: 'Rest · Forge · Workshops · Party',
        color: '#ffe066',
        artifactId: 'mailbox',
      };
    }
    if (st.kind === 'land' && st.artifactId) {
      const art = Schemas && Schemas.ARTIFACTS ? Schemas.ARTIFACTS[st.artifactId] : null;
      const unlocked = isDungeonGateUnlocked(state, stageId);
      const pos = state && state.placedArtifacts && state.placedArtifacts[st.artifactId];
      const tile = pos && state.grid && state.grid[pos.row] && state.grid[pos.row][pos.col];
      const cleared = Boolean(tile && tile.cleared);
      const quest = unlocked && LandMake && typeof LandMake.getActiveQuestForLand === 'function'
        ? LandMake.getActiveQuestForLand(state, st.artifactId)
        : null;
      const events = unlocked && LandMake && typeof LandMake.getWorldEventsForArtifact === 'function'
        ? LandMake.getWorldEventsForArtifact(state, st.artifactId)
        : [];
      const elMeta = art && Schemas && Schemas.ELEMENT_META ? Schemas.ELEMENT_META[art.primaryElement] : null;
      return {
        kind: 'dungeon',
        x: midX,
        z: midZ - 26,
        unlocked,
        artifactId: st.artifactId,
        icon: art ? art.icon : '⚔',
        title: art ? art.landName : st.name,
        subtitle: unlocked
          ? (quest ? `📜 Quest: ${quest.title}` : events.length > 0 ? `${events[0].icon} ${events[0].label}` : (cleared ? '★ Cleared · Enter Dungeon' : '⚔ Enter Dungeon'))
          : `🔒 Sealed · Earn ${art ? art.name : 'Artifact'}`,
        color: unlocked ? ((elMeta && elMeta.color) || '#ffe066') : '#9aa0a6',
        cleared,
        hasQuest: Boolean(quest),
        events,
        enemyLevel: (tile && tile.modifiers && tile.modifiers.enemyLevel) || 1,
      };
    }
    if (st.kind === 'boss_altar' && st.semiFinalBossId) {
      const def = Schemas && Schemas.ENEMIES ? Schemas.ENEMIES[st.semiFinalBossId] : null;
      return {
        kind: 'boss_altar',
        x: midX,
        z: midZ - 26,
        unlocked: true,
        semiFinalBossId: st.semiFinalBossId,
        icon: '🔥',
        title: `Semi-Final Boss: ${def ? def.name : st.name}`,
        subtitle: '2-Phase Regional Guardian · Challenge Now!',
        color: '#ff6b35',
      };
    }
    if (st.kind === 'final_monument' && st.climaxId) {
      return {
        kind: 'final_monument',
        x: midX,
        z: midZ - 28,
        unlocked: true,
        climaxId: st.climaxId,
        icon: '👑',
        title: st.name,
        subtitle: '2-Stage Semi-Final → 3-Phase Grand Final Boss!',
        color: '#ffe066',
      };
    }
    if (st.kind === 'obelisk') {
      const reg = REGION_BY_ID[st.regionId] || REGIONS[0];
      return {
        kind: 'obelisk',
        x: midX,
        z: midZ - 22,
        unlocked: true,
        icon: '✨',
        title: st.name,
        subtitle: 'Full HP/ST Restore · +60g Mana Blessing',
        color: reg.color || '#72efdd',
      };
    }
    if (st.kind === 'outpost') {
      const reg = REGION_BY_ID[st.regionId] || REGIONS[0];
      const wt = ensureWorldTravelState(state);
      const claimed = wt.claimedOutposts.includes(st.id);
      return {
        kind: 'outpost',
        x: midX,
        z: midZ - 24,
        unlocked: true,
        icon: '⛺',
        title: st.name,
        subtitle: claimed
          ? 'Peaceful Waystation · Full HP/ST Rest'
          : 'Full HP/ST Rest · +45g & +15 XP Daily Supplies',
        color: reg.color || '#f4a261',
        claimed,
      };
    }
    if (st.kind === 'vista') {
      const wt = ensureWorldTravelState(state);
      const surveyed = wt.surveyedVistas.includes(st.id);
      return {
        kind: 'vista',
        x: midX,
        z: midZ - 24,
        unlocked: true,
        icon: '🔭',
        title: st.name,
        subtitle: surveyed
          ? '★ Surveyed 7×7 Frontier Panorama · View Horizon'
          : 'Survey 7×7 Frontier (+80g · +30 XP · Reveals Atlas)',
        color: '#4cc9f0',
        surveyed,
      };
    }
    if (st.kind === 'waygate') {
      const wt = ensureWorldTravelState(state);
      const attuned = wt.attunedWaygates.includes(st.id);
      const nextGate = getNextWaygate(st.id);
      return {
        kind: 'waygate',
        x: midX,
        z: midZ - 26,
        unlocked: true,
        icon: '🌀',
        title: st.name,
        subtitle: attuned
          ? `Warp Ring → ${nextGate ? nextGate.name : 'Next Cardinal Waygate'}`
          : `Attune Waygate (+100g · +40 XP) & Warp → ${nextGate ? nextGate.name : 'Next Gate'}`,
        color: '#b197fc',
        attuned,
        nextWaygateId: nextGate ? nextGate.id : null,
      };
    }
    // Scenic Trail stages feature a warm Traveler's Campfire at the heart of the open field!
    return {
      kind: 'campfire',
      x: midX,
      z: midZ - 14,
      unlocked: true,
      icon: '🔥',
      title: 'Traveler\'s Campfire',
      subtitle: 'Rest & Heal Party (+40% HP · +30 ST)',
      color: '#ff922b',
    };
  }

  const WAYGATE_RING = [
    'waygate_north',
    'waygate_ne',
    'waygate_east',
    'waygate_se',
    'waygate_south',
    'waygate_sw',
    'waygate_west',
    'waygate_nw',
  ];

  function getNextWaygate(stageId) {
    const idx = WAYGATE_RING.indexOf(stageId);
    const nextId = WAYGATE_RING[(idx >= 0 ? idx + 1 : 0) % WAYGATE_RING.length];
    return STAGE_BY_ID[nextId] || null;
  }

  function attuneAndCycleWaygate(state, stageId) {
    const st = STAGE_BY_ID[stageId];
    if (!st || st.kind !== 'waygate') return { ok: false, firstAttune: false, goldReward: 0, xpReward: 0, nextStage: null };
    const wt = ensureWorldTravelState(state);
    const firstAttune = !wt.attunedWaygates.includes(stageId);
    if (firstAttune) wt.attunedWaygates.push(stageId);
    const nextStage = getNextWaygate(stageId);
    return {
      ok: true,
      firstAttune,
      goldReward: firstAttune ? 100 : 0,
      xpReward: firstAttune ? 40 : 0,
      nextStage,
    };
  }

  const CARTOGRAPHER_RANKS = [
    { minVisited: 0,   rank: 1, icon: '🧭', title: 'Novice Wanderer',       color: '#8c6b3f' },
    { minVisited: 25,  rank: 2, icon: '🥾', title: 'Frontier Trailblazer',  color: '#2b8a3e' },
    { minVisited: 80,  rank: 3, icon: '🔭', title: 'Horizon Scout',         color: '#1971c2' },
    { minVisited: 200, rank: 4, icon: '🗺', title: 'Grand Cartographer',    color: '#9c36b5' },
    { minVisited: 450, rank: 5, icon: '🌟', title: 'Atlas Master',          color: '#e67700' },
    { minVisited: 850, rank: 6, icon: '👑', title: 'Sovereign of Fa\'Diel', color: '#c92a2a' },
  ];

  function getCartographerRank(state) {
    const wt = ensureWorldTravelState(state);
    const visited = wt.visitedStages.length;
    let cur = CARTOGRAPHER_RANKS[0];
    let next = CARTOGRAPHER_RANKS[1] || null;
    for (let i = 0; i < CARTOGRAPHER_RANKS.length; i++) {
      if (visited >= CARTOGRAPHER_RANKS[i].minVisited) {
        cur = CARTOGRAPHER_RANKS[i];
        next = CARTOGRAPHER_RANKS[i + 1] || null;
      }
    }
    return {
      ...cur,
      visitedCount: visited,
      totalStages: STAGES.length,
      pct: Math.min(100, Math.round((visited / Math.max(1, STAGES.length)) * 100)),
      nextRank: next,
    };
  }

  function getStageWildEnemies(stageId, state, Schemas) {
    const st = STAGE_BY_ID[stageId];
    if (!st || st.peaceful) return [];
    const reg = REGION_BY_ID[st.regionId] || REGIONS[0];
    const allEnemies = (Schemas && Schemas.ENEMIES) || {};

    // Pick non-boss enemies matching the region theme (guaranteed to exist in Schemas.ENEMIES)
    const fallbacks = ['bramble_slime', 'cinder_imp', 'aegis_knight'];
    const pool = [];
    for (const id of reg.wildPool || []) {
      if (allEnemies[id] && !allEnemies[id].isBoss) pool.push(id);
    }
    if (pool.length === 0) {
      for (const e of Object.values(allEnemies)) {
        if (!e.isBoss && e.element === reg.element) pool.push(e.id);
      }
    }
    if (pool.length === 0) {
      for (const id of fallbacks) {
        if (allEnemies[id]) pool.push(id);
      }
    }
    if (pool.length === 0) return [];

    // Deterministic seed from stageId + day — spaced across the colossal 6400x3840 open field!
    const w = getStageWidth(stageId);
    const h = getStageHeight(stageId);
    let hash = (state && state.daysPassed) || 0;
    for (let i = 0; i < stageId.length; i++) hash = ((hash * 31) + stageId.charCodeAt(i)) >>> 0;
    const count = st.kind === 'land' ? 8 : (hash % 2 === 0 ? 10 : 12);
    const spawns = [];
    const relSlots = [
      { rx: 0.14, rz: 0.20 },
      { rx: 0.22, rz: 0.78 },
      { rx: 0.78, rz: 0.22 },
      { rx: 0.86, rz: 0.80 },
      { rx: 0.46, rz: 0.85 },
      { rx: 0.54, rz: 0.16 },
      { rx: 0.30, rz: 0.42 },
      { rx: 0.70, rz: 0.58 },
      { rx: 0.16, rz: 0.54 },
      { rx: 0.84, rz: 0.46 },
      { rx: 0.36, rz: 0.26 },
      { rx: 0.64, rz: 0.74 },
    ];
    for (let i = 0; i < count; i++) {
      const type = pool[(hash + i) % pool.length];
      spawns.push({
        type,
        x: Math.round(w * relSlots[i].rx),
        z: Math.round(h * relSlots[i].rz),
      });
    }
    return spawns;
  }

  function getStageDisplayInfo(state, stageId, deps) {
    const st = STAGE_BY_ID[stageId] || STAGE_BY_ID.home_village_square;
    const reg = REGION_BY_ID[st.regionId] || REGIONS[0];
    const { Schemas } = deps || {};
    const art = st.artifactId && Schemas && Schemas.ARTIFACTS ? Schemas.ARTIFACTS[st.artifactId] : null;
    const pos = st.artifactId && state && state.placedArtifacts ? state.placedArtifacts[st.artifactId] : null;
    const tile = pos && state.grid && state.grid[pos.row] && state.grid[pos.row][pos.col];
    const palette = (art && art.palette) || {
      sky: '#dff2dd',
      washA: reg.color,
      washB: '#f2d98a',
      ground: '#6d9b5f',
    };
    return {
      stage: st,
      region: reg,
      artifact: art,
      tile: tile || null,
      palette,
      bgImage: (art && art.bgImage) || st.bgImage,
      element: (art && art.primaryElement) || reg.element,
      dangerTier: (tile && tile.modifiers && tile.modifiers.dangerTier) || reg.dangerTier,
      enemyLevel: (tile && tile.modifiers && tile.modifiers.enemyLevel) || (1 + (reg.dangerTier - 1) * 3),
    };
  }

  function travelToStage(state, nextStageId, fromDir) {
    const wt = ensureWorldTravelState(state);
    if (!STAGE_BY_ID[nextStageId]) return { ok: false, reason: 'Unknown stage.' };
    if (!isStageWalkable(state, nextStageId)) {
      return { ok: false, reason: 'That region is sealed by Mana Mist!' };
    }
    wt.currentStageId = nextStageId;
    if (!wt.visitedStages.includes(nextStageId)) wt.visitedStages.push(nextStageId);
    wt.totalTransitions = (wt.totalTransitions || 0) + 1;
    // Place Hero cleanly at the opposite entrance of the sprawling 2D open field
    const w = getStageWidth(nextStageId);
    const h = getStageHeight(nextStageId);
    const midX = Math.round(w / 2);
    const midZ = Math.round(h / 2);
    if (fromDir === 'east')       { wt.spawnX = 144;     wt.spawnZ = midZ; }
    else if (fromDir === 'west')  { wt.spawnX = w - 144; wt.spawnZ = midZ; }
    else if (fromDir === 'north') { wt.spawnX = midX;    wt.spawnZ = h - 138; }
    else if (fromDir === 'south') { wt.spawnX = midX;    wt.spawnZ = 216; }
    else                          { wt.spawnX = midX;    wt.spawnZ = midZ + 58; }
    return { ok: true, stage: STAGE_BY_ID[nextStageId], spawnX: wt.spawnX, spawnZ: wt.spawnZ, stageWidth: w, stageHeight: h };
  }

  function canFastTravelTo(state, stageId) {
    const st = STAGE_BY_ID[stageId];
    if (!st) return false;
    if (st.id === 'home_village_square') return true;
    const wt = ensureWorldTravelState(state);
    if (wt.visitedStages.includes(stageId) && isStageWalkable(state, stageId)) return true;
    // Also allow fast-travel directly to any unlocked Land, Outpost, Vista, Waygate, Boss Altar, Final Monument, or Obelisk!
    if (st.kind === 'land' && st.artifactId && isArtifactUnlocked(state, st.artifactId)) return true;
    if ((st.kind === 'boss_altar' || st.kind === 'final_monument' || st.kind === 'obelisk' || st.kind === 'outpost' || st.kind === 'vista' || st.kind === 'waygate') && isStageWalkable(state, stageId)) return true;
    return false;
  }

  function fastTravelToStage(state, stageId) {
    if (!canFastTravelTo(state, stageId)) {
      return { ok: false, reason: 'Explore or unlock this Land before fast-traveling here.' };
    }
    return travelToStage(state, stageId, null);
  }

  function surveyVistaBeacon(state, stageId) {
    const st = STAGE_BY_ID[stageId];
    if (!st || st.kind !== 'vista') return { ok: false, newlyRevealedCount: 0, alreadySurveyed: false, goldReward: 0, xpReward: 0 };
    const wt = ensureWorldTravelState(state);
    const alreadySurveyed = wt.surveyedVistas.includes(stageId);
    if (!alreadySurveyed) wt.surveyedVistas.push(stageId);
    let newlyRevealedCount = 0;
    for (const s of STAGES) {
      if (Math.abs(s.wx - st.wx) <= 3 && Math.abs(s.wy - st.wy) <= 3 && isStageWalkable(state, s.id)) {
        if (!wt.visitedStages.includes(s.id)) {
          wt.visitedStages.push(s.id);
          newlyRevealedCount += 1;
        }
      }
    }
    return {
      ok: true,
      alreadySurveyed,
      newlyRevealedCount,
      goldReward: alreadySurveyed ? 0 : 80,
      xpReward: alreadySurveyed ? 0 : 30,
    };
  }

  function claimOutpostSupply(state, stageId) {
    const st = STAGE_BY_ID[stageId];
    if (!st || st.kind !== 'outpost') return { ok: false, firstToday: false, goldReward: 0, xpReward: 0 };
    const wt = ensureWorldTravelState(state);
    const firstToday = !wt.claimedOutposts.includes(stageId);
    if (firstToday) wt.claimedOutposts.push(stageId);
    return {
      ok: true,
      firstToday,
      goldReward: firstToday ? 45 : 0,
      xpReward: firstToday ? 15 : 0,
    };
  }

  function markTrailChestLooted(state, stageId) {
    const wt = ensureWorldTravelState(state);
    if (!wt.lootedChests.includes(stageId)) wt.lootedChests.push(stageId);
  }

  function isTrailChestAvailable(state, stageId) {
    const st = STAGE_BY_ID[stageId];
    if (!st || !st.hasChest) return false;
    const wt = ensureWorldTravelState(state);
    return !wt.lootedChests.includes(stageId);
  }

  /**
   * Compact local 11x11 neighborhood around currentStageId for the in-canvas 2.5D minimap.
   */
  function getLocalMinimapData(state, stageId, deps) {
    const center = STAGE_BY_ID[stageId] || STAGE_BY_ID.home_village_square;
    const wt = ensureWorldTravelState(state);
    const { LandMake } = deps || {};
    const nodes = [];
    const edges = [];
    const inView = new Set();

    for (const s of STAGES) {
      if (Math.abs(s.wx - center.wx) <= 5 && Math.abs(s.wy - center.wy) <= 5) {
        inView.add(s.id);
        const reg = REGION_BY_ID[s.regionId] || REGIONS[0];
        const walkable = isStageWalkable(state, s.id);
        const gateOpen = s.kind === 'land' ? isDungeonGateUnlocked(state, s.id) : true;
        const pos = s.artifactId && state && state.placedArtifacts ? state.placedArtifacts[s.artifactId] : null;
        const tile = pos && state.grid && state.grid[pos.row] && state.grid[pos.row][pos.col];
        const hasQuest = Boolean(s.artifactId && LandMake && typeof LandMake.getActiveQuestForLand === 'function' && LandMake.getActiveQuestForLand(state, s.artifactId));
        const hasEvent = Boolean(s.artifactId && LandMake && typeof LandMake.getWorldEventsForArtifact === 'function' && LandMake.getWorldEventsForArtifact(state, s.artifactId).length > 0);
        nodes.push({
          id: s.id,
          dx: s.wx - center.wx,
          dy: s.wy - center.wy,
          kind: s.kind,
          isCurrent: s.id === center.id,
          walkable,
          gateOpen,
          visited: wt.visitedStages.includes(s.id),
          cleared: Boolean(tile && tile.cleared),
          hasQuest,
          hasEvent,
          color: reg.color,
        });
      }
    }
    for (const s of STAGES) {
      if (!inView.has(s.id)) continue;
      for (const dir of ['east', 'south']) {
        const nbId = s.exits && s.exits[dir];
        if (nbId && inView.has(nbId)) {
          const nb = STAGE_BY_ID[nbId];
          edges.push({
            x1: s.wx - center.wx,
            y1: s.wy - center.wy,
            x2: nb.wx - center.wx,
            y2: nb.wy - center.wy,
            unlocked: isStageWalkable(state, s.id) && isStageWalkable(state, nbId),
          });
        }
      }
    }
    return { center, nodes, edges };
  }

  function summarizeContinentProgress(state, deps) {
    const wt = ensureWorldTravelState(state);
    const { Schemas } = deps || {};
    const unlockedRegions = REGIONS.filter((r) => isRegionUnlocked(state, r.id));
    const unlockedLands = STAGES.filter((s) => s.kind === 'land' && isDungeonGateUnlocked(state, s.id));
    const clearedLands = STAGES.filter((s) => {
      if (s.kind !== 'land' || !s.artifactId) return false;
      const pos = state && state.placedArtifacts && state.placedArtifacts[s.artifactId];
      return Boolean(pos && state.grid && state.grid[pos.row] && state.grid[pos.row][pos.col] && state.grid[pos.row][pos.col].cleared);
    });
    const outposts = STAGES.filter((s) => s.kind === 'outpost');
    const obelisks = STAGES.filter((s) => s.kind === 'obelisk');
    const vistas = STAGES.filter((s) => s.kind === 'vista');
    const waygates = STAGES.filter((s) => s.kind === 'waygate');
    const cartographer = getCartographerRank(state);
    const curStage = STAGE_BY_ID[wt.currentStageId] || STAGE_BY_ID.home_village_square;
    const curRegion = REGION_BY_ID[curStage.regionId] || REGIONS[0];
    return {
      totalStages: STAGES.length,
      visitedCount: wt.visitedStages.length,
      unlockedRegions: unlockedRegions.length,
      totalRegions: REGIONS.length,
      unlockedLands: unlockedLands.length,
      totalLands: 35,
      clearedLands: clearedLands.length,
      outpostCount: outposts.length,
      obeliskCount: obelisks.length,
      vistaCount: vistas.length,
      surveyedVistaCount: wt.surveyedVistas.length,
      waygateCount: waygates.length,
      attunedWaygateCount: wt.attunedWaygates.length,
      cartographer,
      currentStage: curStage,
      currentRegion: curRegion,
      regions: REGIONS.map((r) => {
        const rStages = STAGES.filter((s) => s.regionId === r.id);
        const rLands = rStages.filter((s) => s.kind === 'land');
        const rUnlockedLands = rLands.filter((s) => isDungeonGateUnlocked(state, s.id));
        const rVisited = rStages.filter((s) => wt.visitedStages.includes(s.id));
        const rLandmarks = rStages.filter((s) => s.kind === 'outpost' || s.kind === 'obelisk' || s.kind === 'vista' || s.kind === 'waygate' || s.kind === 'boss_altar' || s.kind === 'final_monument');
        return {
          ...r,
          unlocked: isRegionUnlocked(state, r.id),
          lockHint: getRegionUnlockHint(r.id, Schemas),
          stageCount: rStages.length,
          visitedCount: rVisited.length,
          landCount: rLands.length,
          unlockedLandCount: rUnlockedLands.length,
          landmarkCount: rLandmarks.length,
        };
      }),
    };
  }

  /**
   * Build interactive hand-drawn parchment SVG Continent World Atlas ([M] key).
   * Supports full 16-region colossal world view OR zoomed single-region territory view via `deps.regionFilter`!
   */
  function buildWorldAtlasSvg(state, deps) {
    const wt = ensureWorldTravelState(state);
    const { Schemas, LandMake, regionFilter = 'all' } = deps || {};
    const isZoomed = Boolean(regionFilter && regionFilter !== 'all' && REGION_BY_ID[regionFilter]);

    let visibleStages = STAGES;
    if (isZoomed) {
      const regIds = new Set(STAGES.filter((s) => s.regionId === regionFilter).map((s) => s.id));
      const withBorder = new Set(regIds);
      for (const sid of regIds) {
        const st = STAGE_BY_ID[sid];
        for (const nbId of Object.values((st && st.exits) || {})) {
          if (nbId && STAGE_BY_ID[nbId]) withBorder.add(nbId);
        }
      }
      visibleStages = STAGES.filter((s) => withBorder.has(s.id));
    }
    const visibleSet = new Set(visibleStages.map((s) => s.id));

    let minWx = Infinity, maxWx = -Infinity, minWy = Infinity, maxWy = -Infinity;
    for (const s of visibleStages) {
      if (s.wx < minWx) minWx = s.wx;
      if (s.wx > maxWx) maxWx = s.wx;
      if (s.wy < minWy) minWy = s.wy;
      if (s.wy > maxWy) maxWy = s.wy;
    }
    const padX = isZoomed ? 56 : 56;
    const padY = isZoomed ? 48 : 48;
    const stepX = isZoomed ? 52 : 30;
    const stepY = isZoomed ? 40 : 25;
    const svgW = Math.max(460, padX * 2 + (maxWx - minWx) * stepX);
    const svgH = Math.max(320, padY * 2 + (maxWy - minWy) * stepY);
    const toX = (wx) => padX + (wx - minWx) * stepX;
    const toY = (wy) => padY + (wy - minWy) * stepY;

    // Soft regional watercolor territory halos dynamically sized to each region's visible bounds
    const haloRegions = isZoomed ? [REGION_BY_ID[regionFilter]] : REGIONS;
    const regionHalos = haloRegions.map((r) => {
      const rStages = visibleStages.filter((s) => s.regionId === r.id);
      if (rStages.length === 0) return '';
      let rMinX = Infinity, rMaxX = -Infinity, rMinY = Infinity, rMaxY = -Infinity;
      for (const s of rStages) {
        const px = toX(s.wx), py = toY(s.wy);
        if (px < rMinX) rMinX = px; if (px > rMaxX) rMaxX = px;
        if (py < rMinY) rMinY = py; if (py > rMaxY) rMaxY = py;
      }
      const cx = (rMinX + rMaxX) / 2;
      const cy = (rMinY + rMaxY) / 2;
      const rx = Math.max(82, (rMaxX - rMinX) / 2 + 34);
      const ry = Math.max(52, (rMaxY - rMinY) / 2 + 26);
      const open = isRegionUnlocked(state, r.id);
      return `<ellipse cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" rx="${rx.toFixed(1)}" ry="${ry.toFixed(1)}" fill="${r.color}" opacity="${open ? '0.14' : '0.06'}" />` +
        `<text x="${cx.toFixed(1)}" y="${Math.max(16, rMinY - 10).toFixed(1)}" text-anchor="middle" font-size="${isZoomed ? '12.5' : '11.5'}" font-weight="bold" fill="${open ? r.color : '#8a7c68'}" opacity="${open ? '0.96' : '0.58'}">${r.icon} ${r.shortName.toUpperCase()} (${rStages.length})</text>`;
    }).join('');

    // Faint glowing Arcane Ley-Ring linking all 8 Cardinal Waygates on Full World view
    let waygateRingSvg = '';
    if (!isZoomed) {
      const pts = WAYGATE_RING.map((id) => STAGE_BY_ID[id]).filter(Boolean).map((s) => `${toX(s.wx)},${toY(s.wy)}`);
      if (pts.length >= 3) {
        waygateRingSvg = `<polygon points="${pts.join(' ')}" fill="none" stroke="#9775fa" stroke-width="2" stroke-dasharray="8 6" opacity="0.45" />`;
      }
    }

    // Hand-drawn parchment Compass Rose in bottom-left corner
    const compassSvg = `<g transform="translate(56,${svgH - 52})" opacity="0.72">` +
      `<circle cx="0" cy="0" r="24" fill="none" stroke="#9e7c44" stroke-width="1.4" stroke-dasharray="3 2"/>` +
      `<polygon points="0,-22 5,-5 22,0 5,5 0,22 -5,5 -22,0 -5,-5" fill="#d4b06a" stroke="#5c4218" stroke-width="1"/>` +
      `<text x="0" y="-27" text-anchor="middle" font-size="8.5" font-weight="bold" fill="#5c4218">N</text>` +
      `<text x="0" y="34" text-anchor="middle" font-size="8" font-weight="bold" fill="#5c4218">S</text>` +
      `<text x="29" y="3" text-anchor="middle" font-size="8" font-weight="bold" fill="#5c4218">E</text>` +
      `<text x="-29" y="3" text-anchor="middle" font-size="8" font-weight="bold" fill="#5c4218">W</text>` +
      `</g>`;

    // Roads between visible stages
    const roadLines = [];
    for (const s of visibleStages) {
      for (const dir of ['east', 'south']) {
        const nbId = s.exits && s.exits[dir];
        if (!nbId || !visibleSet.has(nbId) || !STAGE_BY_ID[nbId]) continue;
        const nb = STAGE_BY_ID[nbId];
        const bothOpen = isStageWalkable(state, s.id) && isStageWalkable(state, nbId);
        roadLines.push(
          `<line x1="${toX(s.wx)}" y1="${toY(s.wy)}" x2="${toX(nb.wx)}" y2="${toY(nb.wy)}" ` +
          `stroke="${bothOpen ? '#8c6b3f' : '#b8a88c'}" stroke-width="${bothOpen ? (isZoomed ? 3.4 : 2.1) : 1.3}" ` +
          `${bothOpen ? '' : 'stroke-dasharray="4 4"'} opacity="${bothOpen ? 0.72 : 0.36}" stroke-linecap="round" />`
        );
      }
    }

    // Stage nodes
    const nodeElems = visibleStages.map((s) => {
      const x = toX(s.wx);
      const y = toY(s.wy);
      const reg = REGION_BY_ID[s.regionId] || REGIONS[0];
      const walkable = isStageWalkable(state, s.id);
      const visited = wt.visitedStages.includes(s.id);
      const isCur = wt.currentStageId === s.id;
      const canJump = canFastTravelTo(state, s.id);
      const art = s.artifactId && Schemas && Schemas.ARTIFACTS ? Schemas.ARTIFACTS[s.artifactId] : null;
      const gateOpen = s.kind === 'land' ? isDungeonGateUnlocked(state, s.id) : true;
      const pos = s.artifactId && state && state.placedArtifacts ? state.placedArtifacts[s.artifactId] : null;
      const tile = pos && state.grid && state.grid[pos.row] && state.grid[pos.row][pos.col];
      const cleared = Boolean(tile && tile.cleared);
      const hasQuest = Boolean(s.artifactId && LandMake && typeof LandMake.getActiveQuestForLand === 'function' && LandMake.getActiveQuestForLand(state, s.artifactId));
      const events = s.artifactId && LandMake && typeof LandMake.getWorldEventsForArtifact === 'function'
        ? LandMake.getWorldEventsForArtifact(state, s.artifactId)
        : [];
      const isBorderPreview = isZoomed && s.regionId !== regionFilter;
      const isSpecialLandmark = s.kind === 'boss_altar' || s.kind === 'final_monument' || s.kind === 'obelisk' || s.kind === 'outpost' || s.kind === 'vista' || s.kind === 'waygate';
      const scaleR = isZoomed ? 1.12 : 0.86;
      const radius = (s.kind === 'hub' ? 13 : s.kind === 'final_monument' ? 12 : s.kind === 'boss_altar' ? 11 : s.kind === 'waygate' ? 11.5 : s.kind === 'land' ? 9.8 : s.kind === 'outpost' ? 10 : s.kind === 'vista' ? 9.5 : s.kind === 'obelisk' ? 9 : 4.1) * scaleR;
      const fill = isCur
        ? '#ffe066'
        : s.kind === 'hub'
          ? '#f8d97c'
          : s.kind === 'final_monument'
            ? '#ffe066'
            : s.kind === 'boss_altar'
              ? '#ff6b35'
              : s.kind === 'waygate'
                ? '#b197fc'
                : s.kind === 'outpost'
                  ? '#f4a261'
                  : s.kind === 'vista'
                    ? '#4cc9f0'
                    : s.kind === 'obelisk'
                      ? '#72efdd'
                      : s.kind === 'land'
                        ? (gateOpen ? (cleared ? '#6ad191' : reg.color) : '#cfc3ab')
                        : (visited ? '#fff4d2' : walkable ? '#e6d8b5' : '#d8ccb2');
      const stroke = isCur ? '#c8553d' : isSpecialLandmark ? '#4a1d08' : (gateOpen || walkable ? '#3d2c1e' : '#9c8f7a');
      const glyph = s.kind === 'hub'
        ? '🏡'
        : s.kind === 'final_monument'
          ? '👑'
          : s.kind === 'boss_altar'
            ? '🔥'
            : s.kind === 'waygate'
              ? '🌀'
              : s.kind === 'outpost'
                ? '⛺'
                : s.kind === 'vista'
                  ? '🔭'
                  : s.kind === 'obelisk'
                    ? '✨'
                    : s.kind === 'land'
                      ? (gateOpen ? (art ? art.icon : '⚔') : '🔒')
                      : '';
      const tip = `${s.name} (${reg.shortName})${s.kind === 'land' ? (gateOpen ? (cleared ? ' · ★ Cleared' : ' · Open Dungeon') : ` · Locked (Needs ${art ? art.name : 'Artifact'})`) : s.kind === 'boss_altar' ? ' · 🔥 Semi-Final Boss Altar' : s.kind === 'final_monument' ? ' · 👑 Grand Final Boss Monument' : s.kind === 'waygate' ? ' · 🌀 Ancient Cardinal Waygate' : s.kind === 'outpost' ? ' · ⛺ Frontier Outpost' : s.kind === 'vista' ? ' · 🔭 Scenic Vista Beacon' : s.kind === 'obelisk' ? ' · ✨ Mana Obelisk' : ''}${canJump ? ' — Click to Fast-Travel' : ''}`;
      const curRing = isCur
        ? `<circle cx="${x}" cy="${y}" r="${radius + 5.5}" fill="none" stroke="#c8553d" stroke-width="2.6" stroke-dasharray="4 3" />`
        : '';
      const questPip = hasQuest
        ? `<circle cx="${x + 8}" cy="${y - 8}" r="4.8" fill="#e0473a" stroke="#fff8e6" stroke-width="1.2" /><text x="${x + 8}" y="${y - 5}" text-anchor="middle" font-size="7.2" font-weight="bold" fill="#fff">!</text>`
        : '';
      const evPip = events.length > 0
        ? `<circle cx="${x - 8}" cy="${y - 8}" r="4.8" fill="#2d1b4e" stroke="#ffe066" stroke-width="1.1" /><text x="${x - 8}" y="${y - 5}" text-anchor="middle" font-size="6.2" fill="#ffe066">${events[0].icon}</text>`
        : '';
      const showLabel = isZoomed
        ? (s.kind !== 'trail' || isCur)
        : (s.kind === 'hub' || s.kind === 'boss_altar' || s.kind === 'final_monument' || s.kind === 'waygate' || s.kind === 'outpost' || isCur);
      const labelHtml = showLabel
        ? `<text x="${x}" y="${y + radius + 8}" text-anchor="middle" font-size="${isZoomed ? '7.5' : '6.4'}" font-weight="bold" fill="${s.kind === 'final_monument' ? '#7a2e08' : s.kind === 'boss_altar' ? '#8c1d18' : s.kind === 'waygate' ? '#4c1d95' : s.kind === 'outpost' ? '#7a3e0a' : '#33251a'}">${(art ? art.landName : s.name).slice(0, isZoomed ? 18 : 15)}</text>`
        : '';
      return `<g class="atlas-node${canJump ? ' atlas-jumpable' : ''}" data-atlas-stage="${s.id}" data-atlas-cur="${isCur ? '1' : '0'}" style="cursor:${canJump ? 'pointer' : 'default'};opacity:${isBorderPreview ? '0.62' : '1'};">` +
        `<title>${tip}</title>` +
        curRing +
        `<circle cx="${x}" cy="${y}" r="${radius}" fill="${fill}" stroke="${stroke}" stroke-width="${isCur ? 2.5 : 1.3}" />` +
        (glyph ? `<text x="${x}" y="${y + 3.2}" text-anchor="middle" font-size="${s.kind === 'hub' ? 10.5 : (isZoomed ? 9.5 : 8)}">${glyph}</text>` : '') +
        questPip + evPip + labelHtml +
        `</g>`;
    }).join('');

    return `<svg id="world-atlas-svg" viewBox="0 0 ${svgW} ${svgH}" width="${svgW}" height="${svgH}" style="width:100%;height:auto;display:block;border-radius:12px;border:2px solid #bfa065;background:radial-gradient(circle at 50% 48%, #faf0d4, #e7d4a8);">` +
      regionHalos + waygateRingSvg + compassSvg + roadLines.join('') + nodeElems +
      `</svg>`;
  }

  const api = {
    REGIONS,
    REGION_BY_ID,
    STAGES,
    STAGE_BY_ID,
    STAGE_BY_ARTIFACT,
    INNER_SANCTUM_STAGES,
    CANONICAL_RESONANCE_COORDS,
    WAYGATE_RING,
    CARTOGRAPHER_RANKS,
    getStageWidth,
    getStageHeight,
    getStageScenery,
    createDefaultWorldTravelState,
    ensureWorldTravelState,
    isArtifactUnlocked,
    isRegionUnlocked,
    isStageWalkable,
    isDungeonGateUnlocked,
    getRegionUnlockHint,
    syncContinentArtifacts,
    getStageExits,
    getStageInteractPortal,
    getStageWildEnemies,
    getStageDisplayInfo,
    travelToStage,
    canFastTravelTo,
    fastTravelToStage,
    surveyVistaBeacon,
    claimOutpostSupply,
    getNextWaygate,
    attuneAndCycleWaygate,
    getCartographerRank,
    markTrailChestLooted,
    isTrailChestAvailable,
    getLocalMinimapData,
    summarizeContinentProgress,
    buildWorldAtlasSvg,
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.LOM = root.LOM || {};
    root.LOM.WorldContinent = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
