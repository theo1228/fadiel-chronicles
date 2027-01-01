/**
 * Fa'Diel Chronicles — Hand-Painted Multi-Frame Sprite Sheet Atlas & 16-Slice Vanillaware Live2D Animator (SpritesSheets)
 * Drives all 12 RGBA transparent Legend of Mana gouache/watercolor sprite sheets with:
 *   1. Pre-baked Offscreen Canvas frame caching (zero per-frame ctx.filter GPU stalls, crisp source-atop hit/chill/ghost tints)
 *   2. 16-Slice Continuous Vanillaware Spine-Deformation Mesh (zero cut-seam tearing, root-grounded feet, chest breathing,
 *      hip-sway S-curve, secondary head/hair follow-through, elastic slime jiggle & 16-slice wave-mesh undulation)
 *   3. Smooth Crossfade Pose Morphing (e.poseBlend) & 7 Archetype Animation Profiles (slime, flyer, beast, serpent, heavy, caster, boss_titan)
 *   4. Bespoke Animated Model Attachments (wings, spinning gears, orbiting fireballs/ice shards/soul lanterns, eclipse halos,
 *      8-spirit prism wheel, seraphic light-blades) so every variant enemy & boss has an unmistakable silhouette!
 *   5. Living Hero Model Overlays: 6-Weapon Hand-Anchored Signature Overlays, Class Halos, Multi-Layer Ribbon Slash Smears,
 *      P2 Lumi Starlight Ribbon, Clockwork Golem Spinning Gears & 16-Slice Skyward Mana Dissolve!
 */
(function (root) {
  'use strict';

  const SHEETS = {
    sheet_hero:                { src: 'assets/sprites/hero_sheet.png',                cols: 4, rows: 2, fw: 192, fh: 192 },
    sheet_hero_hd:             { src: 'assets/sprites/hero_sheet_hd.png',             cols: 4, rows: 4, fw: 192, fh: 192 },
    sheet_hero_weapons:        { src: 'assets/sprites/hero_weapons_sheet.png',        cols: 4, rows: 2, fw: 192, fh: 192 },
    sheet_hero_outfits_endgame:{ src: 'assets/sprites/hero_outfits_endgame_sheet.png',cols: 4, rows: 2, fw: 192, fh: 192 },
    sheet_arena_props:         { src: 'assets/sprites/arena_props_sheet.png',         cols: 4, rows: 2, fw: 176, fh: 176 },
    sheet_p2_lumi:             { src: 'assets/sprites/p2_lumi_sheet.png',             cols: 4, rows: 1, fw: 192, fh: 192 },
    sheet_p2_lumi_hd:          { src: 'assets/sprites/p2_lumi_hd_sheet.png',          cols: 4, rows: 3, fw: 192, fh: 192 },
    sheet_pets_golem:          { src: 'assets/sprites/pets_golem_sheet.png',          cols: 4, rows: 1, fw: 176, fh: 176 },
    sheet_pets_golem_hd:       { src: 'assets/sprites/pets_golem_hd_sheet.png',       cols: 4, rows: 2, fw: 176, fh: 176 },
    sheet_pets_fauna:          { src: 'assets/sprites/pets_fauna_sheet.png',          cols: 4, rows: 2, fw: 176, fh: 176 },
    sheet_pets_mythic:         { src: 'assets/sprites/pets_mythic_sheet.png',         cols: 4, rows: 2, fw: 176, fh: 176 },
    sheet_pets_dojo:           { src: 'assets/sprites/pets_dojo_sheet.png',           cols: 4, rows: 2, fw: 176, fh: 176 },
    sheet_kettleton:           { src: 'assets/sprites/kettleton_sprite.png',           cols: 1, rows: 1, fw: 176, fh: 176 },
    sheet_story_guests:        { src: 'assets/sprites/story_guests_sheet.png',        cols: 4, rows: 2, fw: 176, fh: 176 },
    sheet_story_guests_atk:    { src: 'assets/sprites/story_guests_atk_sheet.png',    cols: 4, rows: 2, fw: 176, fh: 176 },
    sheet_mana_spirits:        { src: 'assets/sprites/mana_spirits_sheet.png',        cols: 4, rows: 2, fw: 176, fh: 176 },
    sheet_enemies_forest:      { src: 'assets/sprites/enemies_forest_sheet.png',      cols: 4, rows: 2, fw: 176, fh: 176 },
    sheet_enemies_new_fae:     { src: 'assets/sprites/enemies_new_fae_sheet.png',     cols: 4, rows: 2, fw: 176, fh: 176 },
    sheet_enemies_new_celestials: { src: 'assets/sprites/enemies_new_celestials_sheet.png', cols: 4, rows: 2, fw: 176, fh: 176 },
    sheet_enemies_wilds:       { src: 'assets/sprites/enemies_wilds_sheet.png',       cols: 4, rows: 2, fw: 176, fh: 176 },
    sheet_enemies_new_wilds:   { src: 'assets/sprites/enemies_new_wilds_sheet.png',   cols: 4, rows: 2, fw: 176, fh: 176 },
    sheet_enemies_martial:     { src: 'assets/sprites/enemies_martial_sheet.png',     cols: 4, rows: 2, fw: 176, fh: 176 },
    sheet_enemies_arcane:      { src: 'assets/sprites/enemies_arcane_sheet.png',      cols: 4, rows: 2, fw: 176, fh: 176 },
    sheet_enemies_new_arcane2: { src: 'assets/sprites/enemies_new_arcane2_sheet.png', cols: 4, rows: 2, fw: 176, fh: 176 },
    sheet_enemies_new_beasts2: { src: 'assets/sprites/enemies_new_beasts2_sheet.png', cols: 4, rows: 2, fw: 176, fh: 176 },
    sheet_enemies_new_seas:    { src: 'assets/sprites/enemies_new_seas_sheet.png',    cols: 4, rows: 2, fw: 176, fh: 176 },
    sheet_enemies_new_legends: { src: 'assets/sprites/enemies_new_legends_sheet.png', cols: 4, rows: 2, fw: 176, fh: 176 },
    sheet_bosses_knights:      { src: 'assets/sprites/bosses_knights_sheet.png',      cols: 4, rows: 2, fw: 240, fh: 240 },
    sheet_bosses_dragons:      { src: 'assets/sprites/bosses_dragons_sheet.png',      cols: 4, rows: 2, fw: 240, fh: 240 },
    sheet_bosses_abyss:        { src: 'assets/sprites/bosses_abyss_sheet.png',        cols: 4, rows: 2, fw: 240, fh: 240 },
    sheet_bosses_celestial:    { src: 'assets/sprites/bosses_celestial_sheet.png',    cols: 4, rows: 2, fw: 240, fh: 240 },
    sheet_bosses_new_legends:  { src: 'assets/sprites/bosses_new_legends_sheet.png',  cols: 4, rows: 2, fw: 240, fh: 240 },
    sheet_bosses_awakened:     { src: 'assets/sprites/bosses_awakened_sheet.png',     cols: 4, rows: 2, fw: 240, fh: 240 },
  };

  /**
   * Selective Pixel-Exact Garment Palette Remaps for Hero Outfits (recolors ONLY blue tunic
   * & red scarf/cape pixels — preserves natural warm skin, eyes, boots & steel blades 100%!)
   */
  const HERO_OUTFIT_PALETTE_REMAP = {
    forest:    { tunic: [54, 134, 86],   scarf: [232, 188, 62] },
    rose:      { tunic: [116, 64, 146],  scarf: [228, 92, 142] },
    celestial: { tunic: [232, 222, 186], scarf: [66, 198, 194] },
    jumi:      { tunic: [88, 72, 178],   scarf: [176, 128, 236] },
  };

  /** Bespoke Hand-Painted Endgame Hero Outfit Sheet (Row 0 = Celestial Paladin, Row 1 = Jumi Starlight) */
  const HERO_OUTFIT_SHEET_MAP = {
    celestial: { sheet: 'sheet_hero_outfits_endgame', row: 0 },
    jumi:      { sheet: 'sheet_hero_outfits_endgame', row: 1 },
  };

  /** Monumental Phase 2/3 Awakened Boss Metamorphosis Forms (sheet_bosses_awakened, 240x240 HD!) */
  const BOSS_AWAKENED_MAP = {
    arch_dragon_aurelion:    { sheet: 'sheet_bosses_awakened', idle: [0, 0], atk: [1, 0], size: 204, hover: true, wingFlap: true, arch: 'flyer' },
    infinite_mana_emperor:   { sheet: 'sheet_bosses_awakened', idle: [2, 0], atk: [3, 0], size: 204, hover: true, wingFlap: true, arch: 'boss_titan' },
    mana_sovereign_radiance: { sheet: 'sheet_bosses_awakened', idle: [0, 1], atk: [1, 1], size: 198, hover: true, wingFlap: true, arch: 'caster' },
    seraphina_mana_avatar:   { sheet: 'sheet_bosses_awakened', idle: [0, 1], atk: [1, 1], size: 196, hover: true, wingFlap: true, arch: 'caster' },
    eclipse_empress_nyx:     { sheet: 'sheet_bosses_awakened', idle: [2, 1], atk: [3, 1], size: 196, hover: true, wave: true,     arch: 'caster' },
  };

  /** Hand-Painted 2.5D Arena Props, Treasure Chests & Collectibles (sheet_arena_props) */
  const ARENA_PROP_MAP = {
    treasure_urn:   { sheet: 'sheet_arena_props', pos: [0, 0], size: 68 },
    ember_brazier:  { sheet: 'sheet_arena_props', pos: [1, 0], size: 74, flameFlicker: true },
    mana_shroom:    { sheet: 'sheet_arena_props', pos: [2, 0], size: 72, bouncy: true },
    crystal_pillar: { sheet: 'sheet_arena_props', pos: [3, 0], size: 78, shimmer: true },
    chest_closed:   { sheet: 'sheet_arena_props', pos: [0, 1], size: 66 },
    chest_open:     { sheet: 'sheet_arena_props', pos: [1, 1], size: 72 },
    mana_berry:     { sheet: 'sheet_arena_props', pos: [2, 1], size: 42 },
    xp_crystal:     { sheet: 'sheet_arena_props', pos: [3, 1], size: 36 },
  };

  const HERO_OUTFIT_FILTERS = {
    classic:   '',
    forest:    'hue-rotate(-52deg) saturate(1.12)',
    rose:      'hue-rotate(68deg) saturate(1.14)',
    celestial: 'hue-rotate(-145deg) brightness(1.12) saturate(0.95)',
    jumi:      'hue-rotate(38deg) saturate(1.22) brightness(1.04)',
  };

  const ELEMENT_MOTE_COLORS = {
    fire:  ['#ff7b47', '#ffe066'],
    water: ['#72efdd', '#a5f3fc'],
    earth: ['#8ce99a', '#ffe066'],
    wind:  ['#b8f2e6', '#fff3bf'],
    light: ['#ffe066', '#ffffff'],
    dark:  ['#c77dff', '#ff6b8b'],
  };

  /**
   * 7 Distinct 60 FPS Archetype Animation Signatures driving the 16-Slice Spine Mesh!
   */
  const ARCHETYPE_ANIM = {
    slime: {
      breathAmp: 0.065, breathFreq: 4.8,
      strideBob: 9.0, strideSway: 3.4, leanMove: 0.10,
      jellyAmp: 4.2, jellyFreq: 7.4,
      waveAmpX: 0, waveAmpY: 0, waveFreq: 5.0,
    },
    flyer: {
      breathAmp: 0.042, breathFreq: 5.6,
      hoverAmp: 8.5, hoverBase: -9, wingLiftFreq: 6.4,
      strideBob: 0, strideSway: 2.2, leanMove: 0.14,
      waveAmpX: 3.6, waveAmpY: 1.7, waveFreq: 6.6,
    },
    beast: {
      breathAmp: 0.048, breathFreq: 4.2,
      strideBob: 8.2, strideSway: 3.8, leanMove: 0.13,
      gallopPitch: 0.10,
      waveAmpX: 1.8, waveAmpY: 0.8, waveFreq: 5.4,
    },
    serpent: {
      breathAmp: 0.044, breathFreq: 4.6,
      strideBob: 2.5, strideSway: 4.8, leanMove: 0.08,
      waveAmpX: 5.2, waveAmpY: 1.6, waveFreq: 6.2,
    },
    heavy: {
      breathAmp: 0.032, breathFreq: 2.8,
      strideBob: 5.2, strideSway: 2.4, leanMove: 0.07,
      armorSheen: true,
      waveAmpX: 0, waveAmpY: 0, waveFreq: 4.0,
    },
    caster: {
      breathAmp: 0.038, breathFreq: 3.4,
      hoverAmp: 6.8, hoverBase: -8, figureEight: true,
      strideBob: 0, strideSway: 2.0, leanMove: 0.09,
      waveAmpX: 3.0, waveAmpY: 1.2, waveFreq: 4.6,
    },
    boss_titan: {
      breathAmp: 0.040, breathFreq: 2.9,
      strideBob: 5.6, strideSway: 3.2, leanMove: 0.08,
      armorSheen: true,
      waveAmpX: 3.6, waveAmpY: 1.5, waveFreq: 4.8,
    },
  };

  /**
   * Bespoke Animated Model Attachments for ALL 64/64 Enemies & 20/20 Bosses so EVERY
   * creature in Fa'Diel has an unmistakable living silhouette & animated props!
   */
  const MODEL_ATTACHMENTS = {
    bramble_slime:              { front: 'slime_bubbles', color: '#74e870' },
    cinder_imp:                 { back: 'ember_sparks', front: 'fire_orbs', color: '#ff6b35' },
    marsh_wisp:                 { back: 'rune_ring', front: 'soul_lanterns', color: '#63e6be' },
    zephyr_sprite:              { back: 'wind_ribbons', front: 'tide_bubbles', color: '#b8f2e6' },
    sand_scorpion:              { front: 'venom_glint', color: '#f4a261' },
    glacial_yeti:               { back: 'blizzard_swirl', front: 'frost_shards', color: '#a5f3fc' },
    bramble_stag:               { back: 'vine_crown', front: 'rose_petals', color: '#8ce99a' },
    wind_harpy:                 { back: 'wind_ribbons', color: '#96f2d7' },
    aegis_knight:               { back: 'shield_crest', color: '#ffe066' },
    phantom_corsair:            { back: 'water_ribbons', front: 'soul_lanterns', color: '#63e6be' },
    astral_mage:                { back: 'star_orrery', front: 'jumi_shards', color: '#c77dff' },
    dryad_cleric:               { back: 'vine_crown', front: 'rose_petals', color: '#69db7c' },
    prism_golem:                { back: 'rune_ring', front: 'jumi_shards', color: '#72efdd' },
    clockwork_doll:             { back: 'clockwork_gears', color: '#ffd43b' },
    crater_drake:               { back: 'ember_sparks', front: 'fire_orbs', color: '#ff7b47' },
    prismatic_hydra:            { back: 'sovereign_wheel', front: 'jumi_shards', color: '#72efdd' },
    thorn_wisp_add:             { front: 'vine_spores', color: '#8ce99a' },
    frost_wisp:                 { front: 'frost_shards', color: '#a5f3fc' },
    siren_spirit:               { back: 'water_ribbons', front: 'tide_bubbles', color: '#4cc9f0' },
    magma_beetle:               { front: 'fire_orbs', color: '#ff6b35' },
    tide_crab:                  { front: 'tide_bubbles', color: '#38d9a9' },
    root_guardian:              { back: 'vine_crown', front: 'vine_spores', color: '#51cf66' },
    golem_sentinel:             { back: 'rune_ring', color: '#fcc419' },
    mist_kelpie:                { back: 'water_ribbons', front: 'tide_bubbles', color: '#72efdd' },
    clockwork_harpy:            { back: 'clockwork_gears', color: '#f59f00' },
    stone_gargoyle:             { front: 'crimson_eyes', color: '#ff4d6d' },
    eclipse_warden:             { back: 'eclipse_halo', front: 'crimson_eyes', color: '#b197fc' },
    norn_valkyrie:              { back: 'valkyrie_wings', color: '#74c0fc' },
    tempest_valkyrie:           { back: 'valkyrie_wings', front: 'lightning_arc', color: '#ffe066' },
    harbor_corsair:             { front: 'tide_bubbles', color: '#74c0fc' },
    ghost_sailor:               { front: 'soul_lanterns', color: '#63e6be' },
    chrono_phantom:             { back: 'rune_ring', front: 'lightning_arc', color: '#ffd43b' },
    tower_pyromancer:           { front: 'fire_orbs', color: '#ff6b35' },
    dune_djinn:                 { back: 'djinn_vortex', front: 'sand_spray', color: '#fcc419' },
    astral_seraph:              { back: 'seraph_wings', color: '#ffe066' },
    celestial_seraph:           { back: 'seraph_wings', front: 'lightning_arc', color: '#72efdd' },
    mana_seraphim:              { back: 'sovereign_wheel', color: '#ffe066' },
    astral_golem:               { back: 'rune_ring', front: 'frost_shards', color: '#c77dff' },
    abyssal_nautilus:           { back: 'abyss_tendrils', front: 'tide_bubbles', color: '#3bc9db' },
    junkyard_golem:             { back: 'clockwork_gears', color: '#f08c00' },
    void_wyrmling:              { back: 'eclipse_halo', front: 'crimson_eyes', color: '#c77dff' },
    deepway_basilisk:           { front: 'vine_spores', color: '#69db7c' },
    sand_wurm:                  { front: 'sand_spray', color: '#f4a261' },
    magma_leviathan:            { back: 'abyss_tendrils', front: 'fire_orbs', color: '#ff5722' },
    // ---- All 20/20 Bosses Living Signature Model Attachments! ----
    lord_brambelot:             { back: 'vine_crown', front: 'rose_petals', color: '#ff4d6d' },
    jumi_guardian:              { back: 'rune_ring', front: 'jumi_shards', color: '#72efdd' },
    flame_abbot_ignis:          { back: 'solar_halo', front: 'fire_orbs', color: '#ff6b35' },
    dread_lord_malakor:         { back: 'eclipse_halo', front: 'soul_lanterns', color: '#c77dff' },
    grand_lich_mordecai:        { back: 'rune_ring', front: 'soul_lanterns', color: '#63e6be' },
    arch_dragon_aurelion:       { back: 'solar_halo', front: 'fire_orbs', color: '#ffd43b' },
    crystal_wyrm_veloria:       { back: 'rune_ring', front: 'frost_shards', color: '#a5f3fc' },
    abyssal_dragon_nyxar:       { back: 'eclipse_halo', front: 'crimson_eyes', color: '#cc5de8' },
    world_eater_fenrir:         { back: 'eclipse_halo', front: 'lightning_arc', color: '#74c0fc' },
    chrono_sphinx_aeon:         { back: 'clockwork_gears', front: 'jumi_shards', color: '#ffd43b' },
    abyssal_kraken_thalassa:    { back: 'abyss_tendrils', front: 'tide_bubbles', color: '#3bc9db' },
    leviathan_empress_scyla:    { back: 'water_ribbons', front: 'tide_bubbles', color: '#4cc9f0' },
    solar_colossus_helios:      { back: 'solar_halo', front: 'fire_orbs', color: '#ff922b' },
    clockwork_god_aion:         { back: 'clockwork_gears', front: 'lightning_arc', color: '#fcc419' },
    seraphina_mana_avatar:      { back: 'seraph_wings', front: 'rose_petals', color: '#ffe066' },
    celestial_archon_seraphiel: { back: 'seraph_wings', front: 'lightning_arc', color: '#fff3bf' },
    infinite_mana_emperor:      { back: 'sovereign_wheel', front: 'lightning_arc', color: '#ffe066' },
    mana_sovereign_radiance:    { back: 'sovereign_wheel', front: 'jumi_shards', color: '#ffe066' },
    eclipse_empress_nyx:        { back: 'eclipse_halo', front: 'frost_shards', color: '#b197fc' },
    mirror_phantom_noir:        { back: 'eclipse_halo', front: 'mirror_shards', color: '#a5f3fc' },
  };

  // Complete 64-entity (all 44 non-dummy mobs + all 20 bosses) sprite sheet mapping!
  const ENEMY_SHEET_MAP = {
    // ---- Forest & Bespoke Fae/Celestial Sheets (100% Zero-Recolor Unique Hand-Painted Models!) ----
    bramble_slime:       { sheet: 'sheet_enemies_forest',         idle: [0, 0], atk: [1, 0], size: 88, arch: 'slime' },
    thorn_wisp_add:      { sheet: 'sheet_enemies_new_celestials', idle: [0, 0], atk: [1, 0], size: 84, hover: true, wave: true, arch: 'caster' },
    cinder_imp:          { sheet: 'sheet_enemies_forest',         idle: [2, 0], atk: [3, 0], size: 92, hover: true, wave: true, arch: 'flyer' },
    marsh_wisp:          { sheet: 'sheet_enemies_forest',         idle: [0, 1], atk: [1, 1], size: 94, hover: true, wave: true, arch: 'caster' },
    frost_wisp:          { sheet: 'sheet_enemies_new_fae',        idle: [0, 0], atk: [1, 0], size: 96, hover: true, wave: true, arch: 'caster' },
    zephyr_sprite:       { sheet: 'sheet_enemies_forest',         idle: [2, 1], atk: [3, 1], size: 92, hover: true, wave: true, arch: 'flyer' },
    siren_spirit:        { sheet: 'sheet_enemies_new_fae',        idle: [2, 0], atk: [3, 0], size: 102, hover: true, wave: true, arch: 'caster' },

    // ---- Wilderness Sheets (Bespoke Magma Beetle, Tide Crab, Root Guardian, Golem Sentinel, Mist Kelpie, Clockwork Harpy!) ----
    sand_scorpion:       { sheet: 'sheet_enemies_wilds',       idle: [0, 0], atk: [1, 0], size: 96, arch: 'beast', strideLegs: true },
    magma_beetle:        { sheet: 'sheet_enemies_new_wilds',   idle: [0, 0], atk: [1, 0], size: 100, arch: 'beast', strideLegs: true },
    tide_crab:           { sheet: 'sheet_enemies_new_wilds',   idle: [2, 0], atk: [3, 0], size: 98, arch: 'beast', strideLegs: true },
    glacial_yeti:        { sheet: 'sheet_enemies_wilds',       idle: [2, 0], atk: [3, 0], size: 114, arch: 'heavy', strideLegs: true },
    root_guardian:       { sheet: 'sheet_enemies_new_wilds',   idle: [0, 1], atk: [1, 1], size: 116, arch: 'heavy', strideLegs: true },
    golem_sentinel:      { sheet: 'sheet_enemies_new_wilds',   idle: [2, 1], atk: [3, 1], size: 114, arch: 'heavy', strideLegs: true },
    bramble_stag:        { sheet: 'sheet_enemies_wilds',       idle: [0, 1], atk: [1, 1], size: 108, arch: 'beast', strideLegs: true },
    mist_kelpie:         { sheet: 'sheet_enemies_new_fae',     idle: [0, 1], atk: [1, 1], size: 110, wave: true, arch: 'beast', strideLegs: true },
    wind_harpy:          { sheet: 'sheet_enemies_wilds',       idle: [2, 1], atk: [3, 1], size: 106, hover: true, wingFlap: true, arch: 'flyer' },
    clockwork_harpy:     { sheet: 'sheet_enemies_new_fae',     idle: [2, 1], atk: [3, 1], size: 108, hover: true, wingFlap: true, arch: 'flyer' },
    stone_gargoyle:      { sheet: 'sheet_enemies_new_legends', idle: [2, 1], atk: [3, 1], size: 110, hover: true, wingFlap: true, arch: 'flyer' },

    // ---- Martial, Arcane, Seas & Legends Sheets (Bespoke Eclipse Warden, Tower Pyromancer, Dune Djinn, Astral Seraph, Chrono Phantom, Harbor Corsair, Ghost Sailor!) ----
    aegis_knight:        { sheet: 'sheet_enemies_martial',     idle: [0, 0], atk: [1, 0], size: 108, arch: 'heavy', strideLegs: true },
    eclipse_warden:      { sheet: 'sheet_enemies_new_arcane2', idle: [0, 0], atk: [1, 0], size: 112, arch: 'heavy', strideLegs: true },
    norn_valkyrie:       { sheet: 'sheet_enemies_new_legends',    idle: [0, 0], atk: [1, 0], size: 110, hover: true, wingFlap: true, arch: 'flyer' },
    tempest_valkyrie:    { sheet: 'sheet_enemies_new_celestials', idle: [2, 0], atk: [3, 0], size: 114, hover: true, wingFlap: true, arch: 'flyer' },
    phantom_corsair:     { sheet: 'sheet_enemies_martial',     idle: [2, 0], atk: [3, 0], size: 106, wave: true, arch: 'caster' },
    harbor_corsair:      { sheet: 'sheet_enemies_new_seas',    idle: [0, 1], atk: [1, 1], size: 108, arch: 'heavy', strideLegs: true },
    ghost_sailor:        { sheet: 'sheet_enemies_new_seas',    idle: [2, 1], atk: [3, 1], size: 106, hover: true, wave: true, arch: 'caster' },
    chrono_phantom:      { sheet: 'sheet_enemies_new_seas',    idle: [2, 0], atk: [3, 0], size: 110, hover: true, wave: true, arch: 'caster' },
    astral_mage:         { sheet: 'sheet_enemies_martial',     idle: [0, 1], atk: [1, 1], size: 102, hover: true, arch: 'caster' },
    tower_pyromancer:    { sheet: 'sheet_enemies_new_arcane2', idle: [2, 0], atk: [3, 0], size: 106, arch: 'caster' },
    dune_djinn:          { sheet: 'sheet_enemies_new_arcane2', idle: [0, 1], atk: [1, 1], size: 110, hover: true, wave: true, arch: 'caster' },
    dryad_cleric:        { sheet: 'sheet_enemies_martial',     idle: [2, 1], atk: [3, 1], size: 104, hover: true, wingFlap: true, arch: 'caster' },
    astral_seraph:       { sheet: 'sheet_enemies_new_arcane2',    idle: [2, 1], atk: [3, 1], size: 110, hover: true, wingFlap: true, arch: 'flyer' },
    celestial_seraph:    { sheet: 'sheet_enemies_new_celestials', idle: [0, 1], atk: [1, 1], size: 114, hover: true, wingFlap: true, arch: 'flyer' },
    mana_seraphim:       { sheet: 'sheet_enemies_new_celestials', idle: [2, 1], atk: [3, 1], size: 118, hover: true, wingFlap: true, arch: 'flyer' },

    // ---- Arcane, Construct, Drake & Serpent Sheets (Bespoke Astral Golem, Junkyard Golem, Void Wyrmling, Deepway Basilisk, Magma Leviathan!) ----
    prism_golem:         { sheet: 'sheet_enemies_arcane',      idle: [0, 0], atk: [1, 0], size: 102, hover: true, arch: 'caster' },
    astral_golem:        { sheet: 'sheet_enemies_new_beasts2', idle: [0, 0], atk: [1, 0], size: 112, hover: true, arch: 'caster' },
    abyssal_nautilus:    { sheet: 'sheet_enemies_new_legends', idle: [2, 0], atk: [3, 0], size: 108, hover: true, wave: true, arch: 'serpent' },
    clockwork_doll:      { sheet: 'sheet_enemies_arcane',      idle: [2, 0], atk: [3, 0], size: 104, arch: 'heavy', strideLegs: true },
    junkyard_golem:      { sheet: 'sheet_enemies_new_beasts2', idle: [2, 0], atk: [3, 0], size: 114, arch: 'heavy', strideLegs: true },
    crater_drake:        { sheet: 'sheet_enemies_arcane',      idle: [0, 1], atk: [1, 1], size: 112, hover: true, wingFlap: true, arch: 'flyer' },
    void_wyrmling:       { sheet: 'sheet_enemies_new_beasts2', idle: [0, 1], atk: [1, 1], size: 110, hover: true, wingFlap: true, arch: 'flyer' },
    prismatic_hydra:     { sheet: 'sheet_enemies_arcane',      idle: [2, 1], atk: [3, 1], size: 116, wave: true, arch: 'serpent' },
    deepway_basilisk:    { sheet: 'sheet_enemies_new_beasts2', idle: [2, 1], atk: [3, 1], size: 114, wave: true, arch: 'serpent' },
    sand_wurm:           { sheet: 'sheet_enemies_new_legends', idle: [0, 1], atk: [1, 1], size: 114, wave: true, arch: 'serpent' },
    magma_leviathan:     { sheet: 'sheet_enemies_new_seas',    idle: [0, 0], atk: [1, 0], size: 118, wave: true, arch: 'serpent' },

    // ---- Dojo Training Dummy (Sir Strawsworth — 65/65 100% Hand-Painted Bestiary Coverage!) ----
    straw_dummy:                { sheet: 'sheet_pets_dojo',          idle: [2, 0], atk: [3, 0], size: 108, arch: 'heavy', isDummySprite: true },

    // ---- All 20/20 Monumental Bosses — 100% UNIQUE BESPOKE HAND-PAINTED SPRITE MODELS! ----
    lord_brambelot:             { sheet: 'sheet_bosses_knights',     idle: [0, 0], atk: [1, 0], size: 172, arch: 'boss_titan', strideLegs: true },
    jumi_guardian:              { sheet: 'sheet_bosses_knights',     idle: [2, 0], atk: [3, 0], size: 176, hover: true, wave: true, arch: 'boss_titan' },
    flame_abbot_ignis:          { sheet: 'sheet_bosses_knights',     idle: [0, 1], atk: [1, 1], size: 172, wave: true, arch: 'caster' },
    dread_lord_malakor:         { sheet: 'sheet_bosses_knights',     idle: [2, 1], atk: [3, 1], size: 180, hover: true, wave: true, arch: 'boss_titan' },
    grand_lich_mordecai:        { sheet: 'sheet_bosses_new_legends', idle: [0, 0], atk: [1, 0], size: 182, hover: true, wave: true, arch: 'caster' },

    arch_dragon_aurelion:       { sheet: 'sheet_bosses_dragons',     idle: [0, 0], atk: [1, 0], size: 194, hover: true, wingFlap: true, arch: 'flyer' },
    crystal_wyrm_veloria:       { sheet: 'sheet_bosses_dragons',     idle: [2, 0], atk: [3, 0], size: 188, hover: true, wingFlap: true, arch: 'flyer' },
    abyssal_dragon_nyxar:       { sheet: 'sheet_bosses_new_legends', idle: [2, 0], atk: [3, 0], size: 194, hover: true, wingFlap: true, arch: 'flyer' },
    world_eater_fenrir:         { sheet: 'sheet_bosses_dragons',     idle: [0, 1], atk: [1, 1], size: 178, arch: 'beast', strideLegs: true },
    chrono_sphinx_aeon:         { sheet: 'sheet_bosses_dragons',     idle: [2, 1], atk: [3, 1], size: 182, wingFlap: true, arch: 'beast', strideLegs: true },

    abyssal_kraken_thalassa:    { sheet: 'sheet_bosses_abyss',       idle: [0, 0], atk: [1, 0], size: 188, hover: true, wave: true, arch: 'serpent' },
    leviathan_empress_scyla:    { sheet: 'sheet_bosses_abyss',       idle: [2, 0], atk: [3, 0], size: 184, wave: true, arch: 'serpent' },
    solar_colossus_helios:      { sheet: 'sheet_bosses_abyss',       idle: [0, 1], atk: [1, 1], size: 186, arch: 'boss_titan', strideLegs: true },
    clockwork_god_aion:         { sheet: 'sheet_bosses_abyss',       idle: [2, 1], atk: [3, 1], size: 186, hover: true, arch: 'boss_titan' },

    seraphina_mana_avatar:      { sheet: 'sheet_bosses_celestial',   idle: [0, 0], atk: [1, 0], size: 190, hover: true, wingFlap: true, arch: 'caster' },
    celestial_archon_seraphiel: { sheet: 'sheet_bosses_new_legends', idle: [0, 1], atk: [1, 1], size: 192, hover: true, wingFlap: true, arch: 'flyer' },
    infinite_mana_emperor:      { sheet: 'sheet_bosses_celestial',   idle: [2, 0], atk: [3, 0], size: 194, hover: true, wave: true, arch: 'boss_titan' },
    mana_sovereign_radiance:    { sheet: 'sheet_bosses_new_legends', idle: [2, 1], atk: [3, 1], size: 188, hover: true, wave: true, arch: 'boss_titan' },
    eclipse_empress_nyx:        { sheet: 'sheet_bosses_celestial',   idle: [0, 1], atk: [1, 1], size: 182, hover: true, wave: true, arch: 'caster' },
    mirror_phantom_noir:        { sheet: 'sheet_bosses_celestial',   idle: [2, 1], atk: [3, 1], size: 172, arch: 'boss_titan', strideLegs: true },
  };

  const _imgCache = new Map();
  const _bakedCache = new Map();
  const _morphState = { hero: null, p2: null };

  function getSheetImage(sheetKey) {
    const meta = SHEETS[sheetKey];
    if (!meta) return null;
    const assets = root.LOM && root.LOM.Assets;
    if (assets && assets.getImage) {
      const preloaded = assets.getImage(sheetKey) || assets.getImage(meta.src);
      if (preloaded && preloaded.naturalWidth > 0) return preloaded;
    }
    if (typeof Image === 'undefined') return null;
    let img = _imgCache.get(sheetKey);
    if (!img) {
      img = new Image();
      img.src = meta.src;
      _imgCache.set(sheetKey, img);
    }
    return (img.complete && img.naturalWidth > 0) ? img : null;
  }

  function preloadAllSheets() {
    for (const key of Object.keys(SHEETS)) getSheetImage(key);
  }

  /**
   * Pre-bake a single sprite frame with variant tint or hit/chill/ghost/rim overlay onto a cached
   * offscreen <canvas>, eliminating per-frame ctx.filter stalls for locked 60 FPS!
   */
  function getBakedFrame(sheetKey, col, row, variantFilter, overlayMode) {
    const img = getSheetImage(sheetKey);
    const meta = SHEETS[sheetKey];
    if (!img || !meta) return null;

    if (!variantFilter && !overlayMode) {
      return { src: img, sx: col * meta.fw, sy: row * meta.fh, sw: meta.fw, sh: meta.fh };
    }

    if (typeof document === 'undefined' || !document.createElement) {
      return { src: img, sx: col * meta.fw, sy: row * meta.fh, sw: meta.fw, sh: meta.fh };
    }

    const key = `${sheetKey}:${col},${row}:${variantFilter || ''}:${overlayMode || ''}`;
    let cached = _bakedCache.get(key);
    if (cached) return cached;

    if (_bakedCache.size > 520) _bakedCache.clear();

    const cv = document.createElement('canvas');
    cv.width = meta.fw;
    cv.height = meta.fh;
    const cctx = cv.getContext('2d');
    if (cctx) {
      cctx.imageSmoothingEnabled = true;
      const isOutfitRemap = typeof variantFilter === 'string' && variantFilter.startsWith('outfit:');
      if (!isOutfitRemap && variantFilter && typeof cctx.filter !== 'undefined') {
        cctx.filter = variantFilter;
      }
      cctx.drawImage(img, col * meta.fw, row * meta.fh, meta.fw, meta.fh, 0, 0, meta.fw, meta.fh);
      if (typeof cctx.filter !== 'undefined') cctx.filter = 'none';

      // Selective Pixel-Exact Garment Palette Remap (shifts ONLY blue tunic & red scarf; preserves warm skin/eyes/steel!)
      if (isOutfitRemap && typeof cctx.getImageData === 'function') {
        const oid = variantFilter.slice(7);
        const remap = HERO_OUTFIT_PALETTE_REMAP[oid];
        if (remap) {
          try {
            const idata = cctx.getImageData(0, 0, meta.fw, meta.fh);
            const d = idata.data;
            for (let pi = 0; pi < d.length; pi += 4) {
              if (d[pi + 3] < 24) continue;
              const r = d[pi], g = d[pi + 1], b = d[pi + 2];
              const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 145;
              if (b > r + 18 && b > g + 6 && b > 65) {
                // Hero classic blue tunic pixel -> target outfit tunic hue!
                d[pi]     = Math.min(255, Math.round(remap.tunic[0] * lum));
                d[pi + 1] = Math.min(255, Math.round(remap.tunic[1] * lum));
                d[pi + 2] = Math.min(255, Math.round(remap.tunic[2] * lum));
              } else if (r > g + 34 && r > b + 30 && g < 130 && r > 90) {
                // Hero classic crimson scarf/cape pixel -> target outfit scarf hue!
                const sLum = (0.299 * r + 0.587 * g + 0.114 * b) / 128;
                d[pi]     = Math.min(255, Math.round(remap.scarf[0] * sLum));
                d[pi + 1] = Math.min(255, Math.round(remap.scarf[1] * sLum));
                d[pi + 2] = Math.min(255, Math.round(remap.scarf[2] * sLum));
              }
            }
            cctx.putImageData(idata, 0, 0);
          } catch (_e) {
            // file:// CORS taint fallback — skip pixel remap gracefully
          }
        }
      }

      if (overlayMode === 'hit') {
        cctx.globalCompositeOperation = 'source-atop';
        cctx.fillStyle = 'rgba(255, 252, 232, 0.80)';
        cctx.fillRect(0, 0, meta.fw, meta.fh);
      } else if (overlayMode === 'chill') {
        cctx.globalCompositeOperation = 'source-atop';
        cctx.fillStyle = 'rgba(130, 226, 255, 0.44)';
        cctx.fillRect(0, 0, meta.fw, meta.fh);
      } else if (overlayMode === 'ghost_gold') {
        cctx.globalCompositeOperation = 'source-atop';
        cctx.fillStyle = 'rgba(255, 220, 102, 0.62)';
        cctx.fillRect(0, 0, meta.fw, meta.fh);
      } else if (overlayMode === 'ghost_prism') {
        cctx.globalCompositeOperation = 'source-atop';
        cctx.fillStyle = 'rgba(114, 239, 221, 0.62)';
        cctx.fillRect(0, 0, meta.fw, meta.fh);
      } else if (overlayMode === 'ghost_crimson') {
        cctx.globalCompositeOperation = 'source-atop';
        cctx.fillStyle = 'rgba(255, 92, 128, 0.58)';
        cctx.fillRect(0, 0, meta.fw, meta.fh);
      } else if (overlayMode === 'shadow_silhouette') {
        // Warm sepia-indigo cast ground silhouette shadow (real pose-matched floor projection!)
        cctx.globalCompositeOperation = 'source-in';
        cctx.fillStyle = 'rgba(34, 18, 28, 0.42)';
        cctx.fillRect(0, 0, meta.fw, meta.fh);
      } else if (overlayMode === 'rim_gold') {
        // Warm sunlit Legend of Mana upper-left rim-highlight glaze
        cctx.globalCompositeOperation = 'source-atop';
        const rg = cctx.createLinearGradient(0, 0, meta.fw * 0.8, meta.fh);
        rg.addColorStop(0, 'rgba(255, 246, 200, 0.22)');
        rg.addColorStop(0.45, 'rgba(255, 235, 160, 0.04)');
        rg.addColorStop(1, 'rgba(42, 24, 16, 0.14)');
        cctx.fillStyle = rg;
        cctx.fillRect(0, 0, meta.fw, meta.fh);
      } else if (overlayMode === 'enrage_fire') {
        // Blazing crimson-amber volcanic rim-light glaze for Enraged Phase 2/3 Bosses & Burning foes!
        cctx.globalCompositeOperation = 'source-atop';
        const eg = cctx.createLinearGradient(0, 0, meta.fw, meta.fh);
        eg.addColorStop(0, 'rgba(255, 214, 102, 0.34)');
        eg.addColorStop(0.5, 'rgba(255, 86, 54, 0.22)');
        eg.addColorStop(1, 'rgba(92, 16, 24, 0.26)');
        cctx.fillStyle = eg;
        cctx.fillRect(0, 0, meta.fw, meta.fh);
      } else if (overlayMode === 'overdrive_prism') {
        // Radiant iridescent gold-cyan rim-light glaze for Hero Mana Overdrive & Fully-Charged strikes!
        cctx.globalCompositeOperation = 'source-atop';
        const og = cctx.createLinearGradient(0, 0, meta.fw, meta.fh);
        og.addColorStop(0, 'rgba(255, 248, 178, 0.38)');
        og.addColorStop(0.55, 'rgba(114, 239, 221, 0.22)');
        og.addColorStop(1, 'rgba(72, 149, 239, 0.16)');
        cctx.fillStyle = og;
        cctx.fillRect(0, 0, meta.fw, meta.fh);
      } else if (overlayMode === 'break_vuln') {
        // High-contrast golden stagger-break shimmer glaze!
        cctx.globalCompositeOperation = 'source-atop';
        const bg = cctx.createRadialGradient(meta.fw * 0.5, meta.fh * 0.42, 8, meta.fw * 0.5, meta.fh * 0.48, meta.fw * 0.56);
        bg.addColorStop(0, 'rgba(255, 248, 184, 0.46)');
        bg.addColorStop(1, 'rgba(255, 196, 36, 0.18)');
        cctx.fillStyle = bg;
        cctx.fillRect(0, 0, meta.fw, meta.fh);
      } else if (overlayMode === 'shadow_cloak') {
        // Arcane violet moonlight rim-light glaze for Shadowstep Crit-Ready & Abyssal foes!
        cctx.globalCompositeOperation = 'source-atop';
        const sg = cctx.createLinearGradient(0, 0, meta.fw, meta.fh);
        sg.addColorStop(0, 'rgba(224, 170, 255, 0.36)');
        sg.addColorStop(0.6, 'rgba(157, 78, 221, 0.18)');
        sg.addColorStop(1, 'rgba(36, 12, 62, 0.26)');
        cctx.fillStyle = sg;
        cctx.fillRect(0, 0, meta.fw, meta.fh);
      } else if (overlayMode === 'burn_ember') {
        // Flickering warm ember-orange rim glaze for Burning foes!
        cctx.globalCompositeOperation = 'source-atop';
        const bg2 = cctx.createLinearGradient(0, meta.fh, meta.fw, 0);
        bg2.addColorStop(0, 'rgba(255, 92, 34, 0.36)');
        bg2.addColorStop(0.55, 'rgba(255, 196, 66, 0.24)');
        bg2.addColorStop(1, 'rgba(255, 244, 180, 0.16)');
        cctx.fillStyle = bg2;
        cctx.fillRect(0, 0, meta.fw, meta.fh);
      } else if (overlayMode === 'guard_aegis') {
        // Shimmering crystalline cyan-gold Aegis rim glaze while Guarding / Counter-Stancing!
        cctx.globalCompositeOperation = 'source-atop';
        const ag = cctx.createLinearGradient(meta.fw, 0, 0, meta.fh);
        ag.addColorStop(0, 'rgba(165, 243, 252, 0.38)');
        ag.addColorStop(0.5, 'rgba(114, 239, 221, 0.16)');
        ag.addColorStop(1, 'rgba(255, 224, 102, 0.22)');
        cctx.fillStyle = ag;
        cctx.fillRect(0, 0, meta.fw, meta.fh);
      } else if (overlayMode === 'void_shimmer') {
        // Celestial violet-gold Awakened Phase 3 Boss rim glaze!
        cctx.globalCompositeOperation = 'source-atop';
        const vg = cctx.createLinearGradient(0, 0, meta.fw, meta.fh);
        vg.addColorStop(0, 'rgba(255, 238, 153, 0.40)');
        vg.addColorStop(0.5, 'rgba(199, 125, 255, 0.24)');
        vg.addColorStop(1, 'rgba(42, 14, 72, 0.24)');
        cctx.fillStyle = vg;
        cctx.fillRect(0, 0, meta.fw, meta.fh);
      } else if (overlayMode === 'rim_ice') {
        // Glacial aqua-white upper rim + deep sapphire bounce for Snowfields, Beach & Water biomes!
        cctx.globalCompositeOperation = 'source-atop';
        const ig = cctx.createLinearGradient(0, 0, meta.fw * 0.85, meta.fh);
        ig.addColorStop(0, 'rgba(210, 250, 255, 0.26)');
        ig.addColorStop(0.48, 'rgba(114, 239, 221, 0.05)');
        ig.addColorStop(1, 'rgba(22, 48, 86, 0.18)');
        cctx.fillStyle = ig;
        cctx.fillRect(0, 0, meta.fw, meta.fh);
      } else if (overlayMode === 'rim_fire') {
        // Blazing sunlit amber rim + warm volcanic magma under-bounce for Crater, Desert & Mines!
        cctx.globalCompositeOperation = 'source-atop';
        const fg = cctx.createLinearGradient(0, 0, meta.fw * 0.8, meta.fh);
        fg.addColorStop(0, 'rgba(255, 232, 156, 0.26)');
        fg.addColorStop(0.52, 'rgba(255, 134, 62, 0.07)');
        fg.addColorStop(1, 'rgba(138, 36, 18, 0.20)');
        cctx.fillStyle = fg;
        cctx.fillRect(0, 0, meta.fw, meta.fh);
      } else if (overlayMode === 'rim_void') {
        // Moonlit lavender-silver rim + twilight indigo bounce for Ruins, Marsh & Underworld!
        cctx.globalCompositeOperation = 'source-atop';
        const ug = cctx.createLinearGradient(0, 0, meta.fw * 0.85, meta.fh);
        ug.addColorStop(0, 'rgba(216, 188, 255, 0.26)');
        ug.addColorStop(0.50, 'rgba(118, 88, 182, 0.06)');
        ug.addColorStop(1, 'rgba(24, 14, 48, 0.22)');
        cctx.fillStyle = ug;
        cctx.fillRect(0, 0, meta.fw, meta.fh);
      } else if (overlayMode === 'rim_forest') {
        // Sun-dappled emerald-gold canopy rim + mossy forest floor bounce!
        cctx.globalCompositeOperation = 'source-atop';
        const ng = cctx.createLinearGradient(0, 0, meta.fw * 0.8, meta.fh);
        ng.addColorStop(0, 'rgba(248, 255, 200, 0.24)');
        ng.addColorStop(0.50, 'rgba(105, 219, 124, 0.06)');
        ng.addColorStop(1, 'rgba(26, 56, 32, 0.16)');
        cctx.fillStyle = ng;
        cctx.fillRect(0, 0, meta.fw, meta.fh);
      } else if (overlayMode === 'rim_celestial') {
        // Luminous ivory-gold sanctuary rim + cyan prism bounce for Observatory, Jumi & Sanctuary!
        cctx.globalCompositeOperation = 'source-atop';
        const cg = cctx.createLinearGradient(0, 0, meta.fw * 0.85, meta.fh);
        cg.addColorStop(0, 'rgba(255, 250, 210, 0.28)');
        cg.addColorStop(0.50, 'rgba(114, 239, 221, 0.08)');
        cg.addColorStop(1, 'rgba(48, 42, 92, 0.15)');
        cctx.fillStyle = cg;
        cctx.fillRect(0, 0, meta.fw, meta.fh);
      }
    }
    cached = { src: cv, sx: 0, sy: 0, sw: meta.fw, sh: meta.fh };
    _bakedCache.set(key, cached);
    return cached;
  }

  /**
   * Biome-Adaptive Dual-Directional Rim-Lighting & Planar Mirror Reflection Profile!
   * Grounds every character, ally, enemy & boss into the exact light temperature of the active stage.
   */
  const BIOME_LIGHTING = {
    snow:        { rim: 'rim_ice',       bounce: '#a5f3fc', reflective: true,  reflAlpha: 0.26 },
    beach:       { rim: 'rim_ice',       bounce: '#72efdd', reflective: true,  reflAlpha: 0.28 },
    water:       { rim: 'rim_ice',       bounce: '#72efdd', reflective: true,  reflAlpha: 0.28 },
    mines:       { rim: 'rim_fire',      bounce: '#ff922b', reflective: false, reflAlpha: 0 },
    desert:      { rim: 'rim_fire',      bounce: '#ffd43b', reflective: false, reflAlpha: 0 },
    fire:        { rim: 'rim_fire',      bounce: '#ff6b35', reflective: false, reflAlpha: 0 },
    underworld:  { rim: 'rim_void',      bounce: '#c77dff', reflective: false, reflAlpha: 0 },
    dark:        { rim: 'rim_void',      bounce: '#c77dff', reflective: false, reflAlpha: 0 },
    forest:      { rim: 'rim_forest',    bounce: '#8ce99a', reflective: false, reflAlpha: 0 },
    earth:       { rim: 'rim_forest',    bounce: '#8ce99a', reflective: false, reflAlpha: 0 },
    observatory: { rim: 'rim_celestial', bounce: '#72efdd', reflective: true,  reflAlpha: 0.24 },
    sanctuary:   { rim: 'rim_celestial', bounce: '#ffe066', reflective: true,  reflAlpha: 0.24 },
    light:       { rim: 'rim_celestial', bounce: '#ffe066', reflective: true,  reflAlpha: 0.22 },
    clockwork:   { rim: 'rim_gold',      bounce: '#f59f00', reflective: false, reflAlpha: 0 },
    default:     { rim: 'rim_gold',      bounce: '#ffe066', reflective: false, reflAlpha: 0 },
  };

  function getBiomeLightingProfile(combat) {
    if (!combat || !combat.artifact) return BIOME_LIGHTING.default;
    const artId = combat.artifact.id;
    const ba = root.LOM && root.LOM.BiomeAudio;
    if (ba && ba.LAND_BIOME_MAP && ba.LAND_BIOME_MAP[artId] && typeof ba.getBiomeAtmosphere === 'function') {
      const spec = ba.getBiomeAtmosphere(artId);
      if (spec && spec.biome && BIOME_LIGHTING[spec.biome]) return BIOME_LIGHTING[spec.biome];
    }
    const el = combat.artifact.primaryElement;
    if (el && BIOME_LIGHTING[el]) return BIOME_LIGHTING[el];
    return BIOME_LIGHTING.default;
  }

  /**
   * Real-Time Pose-Matched Cast Silhouette Shadow!
   * Projects the actor's live painted frame onto the 2.5D floor as an angled, squashed,
   * sepia-indigo shadow that swings, leaps, and flaps in perfect sync at 60 FPS!
   */
  function drawCastSilhouetteShadow(ctx, sheetKey, col, row, drawW, drawH, elev, sunSkew) {
    const shBaked = getBakedFrame(sheetKey, col, row, '', 'shadow_silhouette');
    if (!shBaked) return false;
    const yFade = Math.max(0.22, 1 - (elev || 0) / 170);
    const yScale = Math.max(0.55, 1 - (elev || 0) / 210);
    ctx.save();
    ctx.translate(4 + (elev || 0) * 0.14, 5 + (elev || 0) * 0.85);
    ctx.globalAlpha = 0.62 * yFade;
    ctx.transform(yScale, 0, sunSkew !== undefined ? sunSkew : 0.42, -0.26 * yScale, 0, 0);
    ctx.drawImage(shBaked.src, shBaked.sx, shBaked.sy, shBaked.sw, shBaked.sh, -drawW / 2, -drawH + 6, drawW, drawH);
    ctx.restore();
    return true;
  }

  /** Aerodynamic Wingtip Vortex Air-Ribbons trailing behind swooping Flyers & Dragons! */
  function drawWingtipVortexes(ctx, t, size, color, intensity) {
    ctx.save();
    ctx.strokeStyle = color || '#e3fafc';
    ctx.lineCap = 'round';
    for (const side of [-1, 1]) {
      const baseX = side * size * 0.42;
      const baseY = -size * 0.60 + Math.sin(t * 14 + side) * 6;
      ctx.globalAlpha = (intensity || 0.65) * 0.72;
      ctx.lineWidth = size > 140 ? 3.2 : 2.2;
      ctx.beginPath();
      ctx.moveTo(baseX, baseY);
      ctx.quadraticCurveTo(
        baseX - size * 0.22,
        baseY + Math.sin(t * 18 + side) * 10,
        baseX - size * 0.48,
        baseY - Math.cos(t * 16 + side) * 8
      );
      ctx.stroke();
    }
    ctx.restore();
  }

  /** Spinning Shattered Golden Shield-Crystal Shards floating around Guard-Broken Bosses! */
  function drawBreakShards(ctx, t, size) {
    ctx.save();
    for (let i = 0; i < 6; i++) {
      const a = t * 3.6 + (i * Math.PI * 2) / 6;
      const rx = size * 0.42;
      const sx = Math.cos(a) * rx;
      const sy = -size * 0.46 + Math.sin(a * 1.3) * (size * 0.22);
      ctx.save();
      ctx.translate(sx, sy);
      ctx.rotate(t * 6.5 + i * 1.1);
      ctx.globalAlpha = 0.88;
      ctx.fillStyle = i % 2 === 0 ? '#ffe066' : '#fff3bf';
      ctx.strokeStyle = '#d97706';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(0, -7); ctx.lineTo(5, 2); ctx.lineTo(-4, 5);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
    ctx.restore();
  }

  /** Hand-Drawn Golden Sovereign Diadem for Mana-Crowned Elite Enemies! */
  function drawEliteDiadem(ctx, t, yTop, size) {
    ctx.save();
    ctx.translate(0, yTop + Math.sin(t * 5.2) * 2.5);
    ctx.fillStyle = '#ffe066';
    ctx.strokeStyle = '#6b3e12';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(-12, 4); ctx.lineTo(-14, -7); ctx.lineTo(-6, -1);
    ctx.lineTo(0, -11); ctx.lineTo(6, -1); ctx.lineTo(14, -7); ctx.lineTo(12, 4);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#ff4d6d';
    ctx.beginPath(); ctx.arc(0, -2, 2.5, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  /** Progressive Hero Style-Rank Fever Aura (A -> S -> ★ MANA MASTER!) right on the 2.5D Hero Model! */
  function drawHeroStyleAura(ctx, t, comboCount) {
    if ((comboCount || 0) < 7) return;
    const isMaster = comboCount >= 20;
    const isSRank = comboCount >= 12;
    ctx.save();
    // Rising elemental fever sparks
    const count = isMaster ? 9 : isSRank ? 6 : 4;
    for (let i = 0; i < count; i++) {
      const prog = (t * (isMaster ? 2.4 : 1.7) + i / count) % 1;
      const sx = Math.sin(t * 4.5 + i * 1.9) * (isMaster ? 36 : 28);
      const sy = -8 - prog * (isMaster ? 104 : 84);
      ctx.globalAlpha = Math.sin(prog * Math.PI) * (isMaster ? 0.92 : 0.72);
      ctx.fillStyle = isMaster
        ? (i % 3 === 0 ? '#ffe066' : i % 3 === 1 ? '#72efdd' : '#ff8fa3')
        : isSRank
          ? (i % 2 === 0 ? '#ffe066' : '#72efdd')
          : '#ffe066';
      ctx.beginPath();
      ctx.arc(sx, sy, isMaster ? 3.4 : 2.5, 0, Math.PI * 2);
      ctx.fill();
    }
    // Blazing iridescent flame corona at S / Mana Master rank
    if (isSRank) {
      const rg = ctx.createRadialGradient(0, -48, 12, 0, -48, isMaster ? 62 : 48);
      rg.addColorStop(0, isMaster ? 'rgba(255, 232, 120, 0.34)' : 'rgba(255, 224, 102, 0.22)');
      rg.addColorStop(0.6, isMaster ? 'rgba(114, 239, 221, 0.20)' : 'rgba(255, 168, 76, 0.10)');
      rg.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = rg;
      ctx.beginPath(); ctx.arc(0, -48, isMaster ? 62 : 48, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  }

  /** Faceted Crystalline Jumi Prism Barrier Dome around Hero when armorPrismShield > 0! */
  function drawHeroPrismShield(ctx, t, shieldHp, shieldMax) {
    if (!shieldHp || shieldHp <= 0) return;
    const ratio = Math.max(0.25, Math.min(1, shieldHp / Math.max(1, shieldMax || shieldHp)));
    ctx.save();
    ctx.translate(0, -48);
    ctx.globalAlpha = (0.28 + Math.sin(t * 5.2) * 0.08) * ratio;
    const dg = ctx.createRadialGradient(-10, -14, 4, 0, 0, 44);
    dg.addColorStop(0, 'rgba(255, 255, 255, 0.55)');
    dg.addColorStop(0.65, 'rgba(229, 153, 247, 0.28)');
    dg.addColorStop(1, 'rgba(114, 239, 221, 0.45)');
    ctx.fillStyle = dg;
    ctx.beginPath();
    for (let i = 0; i < 8; i++) {
      const a = t * 0.45 + (i / 8) * Math.PI * 2;
      const px = Math.cos(a) * 38;
      const py = Math.sin(a) * 44;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
    ctx.globalAlpha = 0.72 * ratio;
    ctx.strokeStyle = '#e599f7';
    ctx.lineWidth = 2.0;
    ctx.stroke();
    ctx.restore();
  }

  /** Elemental Counter-Weakness Expanding Diamond Resonance Burst over struck enemies! */
  function drawWeaknessResonanceBurst(ctx, t, pct, size, color) {
    if (pct <= 0) return;
    const prog = 1 - pct;
    const r = size * (0.26 + prog * 0.55);
    ctx.save();
    ctx.translate(0, -size * 0.48);
    ctx.globalAlpha = pct * 0.92;
    ctx.strokeStyle = color || '#72efdd';
    ctx.lineWidth = 3.6 * pct + 0.8;
    ctx.beginPath();
    ctx.moveTo(0, -r); ctx.lineTo(r, 0); ctx.lineTo(0, r); ctx.lineTo(-r, 0);
    ctx.closePath();
    ctx.stroke();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2.0 * pct;
    ctx.rotate(Math.PI / 4);
    ctx.beginPath();
    ctx.moveTo(0, -r * 0.72); ctx.lineTo(r * 0.72, 0); ctx.lineTo(0, r * 0.72); ctx.lineTo(-r * 0.72, 0);
    ctx.closePath();
    ctx.stroke();
    ctx.restore();
  }

  /** Bespoke Family-Signature Lunge VFX for ALL 20/20 Monumental Bosses! */
  function drawBossSignatureLungeVfx(ctx, e, t, size) {
    if (!e || !e.isBoss) return;
    const id = e.type || '';
    const cy = -size * 0.46;
    ctx.save();
    if (id === 'arch_dragon_aurelion' || id === 'crystal_wyrm_veloria' || id === 'abyssal_dragon_nyxar') {
      // Blazing Dragon Volumetric Breath Cone (Solar / Frost-Prism / Void Plasma!)
      const c0 = id === 'crystal_wyrm_veloria' ? 'rgba(227, 250, 252, 0.92)' : id === 'abyssal_dragon_nyxar' ? 'rgba(216, 180, 254, 0.90)' : 'rgba(255, 248, 178, 0.94)';
      const c1 = id === 'crystal_wyrm_veloria' ? 'rgba(76, 201, 240, 0.55)' : id === 'abyssal_dragon_nyxar' ? 'rgba(157, 78, 221, 0.58)' : 'rgba(255, 107, 53, 0.62)';
      const cg = ctx.createLinearGradient(size * 0.14, cy, size * 0.95, cy);
      cg.addColorStop(0, c0); cg.addColorStop(0.55, c1); cg.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = cg;
      ctx.beginPath();
      ctx.moveTo(size * 0.14, cy - 8);
      ctx.lineTo(size * 0.96, cy - 42 + Math.sin(t * 28) * 6);
      ctx.lineTo(size * 0.96, cy + 34 + Math.cos(t * 26) * 6);
      ctx.lineTo(size * 0.14, cy + 8);
      ctx.closePath();
      ctx.fill();
    } else if (id === 'abyssal_kraken_thalassa' || id === 'leviathan_empress_scyla') {
      // Crashing Turquoise Tidal Wave Crest!
      ctx.strokeStyle = '#4cc9f0'; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.globalAlpha = 0.80;
      ctx.beginPath(); ctx.arc(size * 0.24, cy + 12, size * 0.44, -1.35, 0.45); ctx.stroke();
      ctx.strokeStyle = '#e3fafc'; ctx.lineWidth = 3.5;
      ctx.beginPath(); ctx.arc(size * 0.28, cy + 8, size * 0.46, -1.25, 0.35); ctx.stroke();
    } else if (id === 'solar_colossus_helios' || id === 'clockwork_god_aion' || id === 'chrono_sphinx_aeon') {
      // Radiant Golden Chrono-Solar Lance Beam!
      ctx.globalAlpha = 0.84;
      ctx.strokeStyle = '#ffd43b'; ctx.lineWidth = 14; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(size * 0.10, cy); ctx.lineTo(size * 0.88, cy); ctx.stroke();
      ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.moveTo(size * 0.12, cy); ctx.lineTo(size * 0.90, cy); ctx.stroke();
      drawAnimeGlint(ctx, size * 0.84, cy, 24, '#ffe066', t * 14);
    } else if (id === 'seraphina_mana_avatar' || id === 'celestial_archon_seraphiel' || id === 'infinite_mana_emperor' || id === 'mana_sovereign_radiance' || id === 'eclipse_empress_nyx') {
      // Twin Prismatic Celestial Judgement Arcs!
      const colA = id === 'eclipse_empress_nyx' ? '#c77dff' : '#ffe066';
      const colB = id === 'eclipse_empress_nyx' ? '#e5dbff' : '#72efdd';
      ctx.globalAlpha = 0.86; ctx.lineCap = 'round';
      ctx.strokeStyle = colA; ctx.lineWidth = 11;
      ctx.beginPath(); ctx.arc(size * 0.18, cy, size * 0.45, -1.25, 1.05); ctx.stroke();
      ctx.strokeStyle = colB; ctx.lineWidth = 5.5;
      ctx.beginPath(); ctx.arc(size * 0.24, cy, size * 0.36, -1.05, 0.90); ctx.stroke();
      ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.arc(size * 0.18, cy, size * 0.47, -1.1, 0.85); ctx.stroke();
    } else if (id === 'world_eater_fenrir') {
      // Triple Frost-Lightning Fang Claw-Rip!
      ctx.globalAlpha = 0.88; ctx.lineCap = 'round';
      for (let ci = -1; ci <= 1; ci++) {
        ctx.strokeStyle = ci === 0 ? '#ffffff' : '#74c0fc';
        ctx.lineWidth = ci === 0 ? 5.5 : 4.0;
        ctx.beginPath();
        ctx.arc(size * 0.20, cy + ci * 14, size * 0.38, -0.95, 0.85);
        ctx.stroke();
      }
    } else {
      // Royal Knights, Grand Lich & Flame Abbot: Towering Twin-Arc Greatsword / Scythe Cleave!
      const col = e.accent || '#ff4d6d';
      ctx.globalAlpha = 0.84; ctx.lineCap = 'round';
      ctx.strokeStyle = col; ctx.lineWidth = 12;
      ctx.beginPath(); ctx.arc(size * 0.20, cy, size * 0.42, -1.20, 0.95); ctx.stroke();
      ctx.strokeStyle = '#fffef2'; ctx.lineWidth = 3.5;
      ctx.beginPath(); ctx.arc(size * 0.20, cy, size * 0.44, -1.0, 0.80); ctx.stroke();
    }
    ctx.restore();
  }

  /** Hero Hold-to-Charge Converging Spiral Vortex & Crackling Full-Charge Starburst! */
  function drawChargeVortex(ctx, t, pct, elColor) {
    const col = pct >= 1 ? '#ffe066' : (elColor || '#72efdd');
    ctx.save();
    // Converging spiral energy motes pulled into the Hero's core
    const count = pct >= 1 ? 8 : 5;
    for (let i = 0; i < count; i++) {
      const prog = (t * (1.8 + pct * 1.4) + i / count) % 1;
      const r = (1 - prog) * (58 + pct * 16);
      const ang = t * 5.2 + i * ((Math.PI * 2) / count) + prog * 2.2;
      ctx.globalAlpha = prog * (0.55 + pct * 0.35);
      ctx.fillStyle = i % 2 === 0 ? '#ffffff' : col;
      ctx.beginPath();
      ctx.arc(Math.cos(ang) * r, -48 + Math.sin(ang) * r * 0.58, 2.4 + pct * 1.6, 0, Math.PI * 2);
      ctx.fill();
    }
    // Rising wind-pressure floor ring
    const wp = (t * 2.4) % 1;
    ctx.globalAlpha = (1 - wp) * (0.45 + pct * 0.35);
    ctx.strokeStyle = col;
    ctx.lineWidth = 2.0 + pct * 1.4;
    ctx.beginPath();
    ctx.ellipse(0, 4 - wp * 18, 24 + wp * 28, 8 + wp * 9, 0, 0, Math.PI * 2);
    ctx.stroke();
    if (pct >= 1) {
      drawAnimeGlint(ctx, 18, -56, 15 + Math.sin(t * 22) * 4, '#ffe066', t * 9);
    }
    ctx.restore();
  }

  /** Element-Bespoke Animated Telegraph Anticipation Aura during Enemy & Boss Windups! */
  function drawElementalTelegraphAura(ctx, el, t, size, windupProg) {
    const wp = Math.max(0.15, Math.min(1, windupProg || 0.5));
    const cy = -size * 0.44;
    ctx.save();
    if (el === 'fire') {
      // Blazing solar ember pillars & expanding heat ring
      ctx.globalAlpha = 0.55 * wp;
      ctx.strokeStyle = '#ff6b35';
      ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.ellipse(0, 4, size * 0.42 * wp, size * 0.14 * wp, 0, 0, Math.PI * 2); ctx.stroke();
      for (let i = -1; i <= 1; i += 2) {
        const g = ctx.createLinearGradient(0, 4, 0, -size * 0.85 * wp);
        g.addColorStop(0, 'rgba(255, 107, 53, 0.55)'); g.addColorStop(1, 'rgba(255, 224, 102, 0)');
        ctx.fillStyle = g;
        ctx.fillRect(i * size * 0.24 - 5, -size * 0.85 * wp, 10, size * 0.85 * wp + 4);
      }
    } else if (el === 'water') {
      // Swirling tidal foam vortex rings
      ctx.globalAlpha = 0.62 * wp;
      ctx.strokeStyle = '#72efdd';
      ctx.lineWidth = 2.4;
      for (let r = 0; r < 2; r++) {
        ctx.beginPath();
        ctx.ellipse(0, 2 - r * 16 * wp, size * (0.36 + r * 0.10), size * 0.12, 0, t * 7 + r, t * 7 + r + Math.PI * 1.4);
        ctx.stroke();
      }
    } else if (el === 'dark') {
      // Eclipsing crescent shadow rift behind enemy
      ctx.globalAlpha = 0.58 * wp;
      ctx.strokeStyle = '#c77dff';
      ctx.lineWidth = 3.2;
      ctx.beginPath(); ctx.arc(0, cy, size * (0.32 + wp * 0.14), t * 3, t * 3 + Math.PI * 1.3); ctx.stroke();
    } else if (el === 'wind') {
      // Spiraling sylph gale vortex ribbons
      ctx.globalAlpha = 0.60 * wp;
      ctx.strokeStyle = '#b8f2e6';
      ctx.lineWidth = 2.2;
      for (let i = 0; i < 3; i++) {
        const ry = -12 - i * size * 0.24 * wp;
        ctx.beginPath();
        ctx.ellipse(Math.sin(t * 14 + i) * 5, ry, size * (0.28 + i * 0.06), size * 0.08, 0, 0, Math.PI * 1.5);
        ctx.stroke();
      }
    } else if (el === 'earth') {
      // Trembling seismic floor fissure lines
      ctx.globalAlpha = 0.64 * wp;
      ctx.strokeStyle = '#ffd43b';
      ctx.lineWidth = 2.2;
      for (let i = 0; i < 5; i++) {
        const a = (i / 5) * Math.PI * 2 + 0.3;
        ctx.beginPath();
        ctx.moveTo(0, 4);
        ctx.lineTo(Math.cos(a) * size * 0.44 * wp, 4 + Math.sin(a) * size * 0.15 * wp);
        ctx.stroke();
      }
    } else {
      // Light: converging golden prism sunbeam rays
      ctx.globalAlpha = 0.58 * wp;
      ctx.strokeStyle = '#ffe066';
      ctx.lineWidth = 2.0;
      for (let i = 0; i < 6; i++) {
        const a = t * 2.2 + (i * Math.PI) / 3;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * size * 0.52, cy + Math.sin(a) * size * 0.52);
        ctx.lineTo(Math.cos(a) * size * 0.18, cy + Math.sin(a) * size * 0.18);
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  /**
   * 8-Slice Water/Crystal Planar Floor Reflection beneath actors on reflective stages
   * (Lake Kilma, Madora Beach, Polpota Harbor, Sunken Spire, Fieg Snowfields, Lumina/Mana Sanctuary, Observatory)!
   */
  function drawActorFloorReflection(ctx, baked, drawW, drawH, t, elev, baseAlpha) {
    if (!baked) return;
    const yFade = Math.max(0, 1 - (elev || 0) / 110);
    if (yFade <= 0.05) return;
    const { src, sx, sy, sw, sh } = baked;
    const slices = 8;
    const sliceS = sh / slices;
    const reflH = drawH * 0.44;
    const sliceD = reflH / slices;
    ctx.save();
    ctx.translate(0, 6 + (elev || 0) * 0.45);
    ctx.scale(1, -1);
    for (let i = 0; i < slices; i++) {
      const frac = i / slices; // 0 near feet, 1 far bottom
      const waveX = Math.sin((t || 0) * 4.8 + frac * 6.5) * (1.2 + frac * 3.8);
      ctx.globalAlpha = (baseAlpha || 0.24) * yFade * (1 - frac * 0.85);
      // Inverted: slice from bottom of sprite (sh - (i+1)*sliceS) downward
      const sy0 = sy + sh - (i + 1) * sliceS;
      ctx.drawImage(src, sx, sy0, sw, sliceS, -drawW / 2 + waveX, -i * sliceD - sliceD, drawW, sliceD + 0.6);
    }
    ctx.restore();
  }

  /**
   * True 3D-Depth Volumetric Orbital Ring (Back Hemisphere drawn BEHIND sprite, Front Hemisphere drawn IN FRONT!).
   * Gives bosses, overdriven heroes & evolved pets genuine 3D wrap-around depth with Z perspective scaling!
   */
  function drawVolumetricOrbit(ctx, hemisphere, cy, rx, ry, tilt, count, phase, color, orbR, drawRing) {
    ctx.save();
    ctx.translate(0, cy);
    ctx.rotate(tilt || 0);
    if (drawRing) {
      ctx.strokeStyle = color;
      ctx.lineWidth = hemisphere === 'front' ? 2.4 : 1.7;
      ctx.globalAlpha = hemisphere === 'front' ? 0.68 : 0.34;
      ctx.beginPath();
      if (hemisphere === 'back') ctx.ellipse(0, 0, rx, ry, 0, Math.PI, Math.PI * 2);
      else ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI);
      ctx.stroke();
    }
    for (let i = 0; i < count; i++) {
      const a = phase + (i * Math.PI * 2) / count;
      const sinA = Math.sin(a);
      const isFront = sinA >= 0;
      if ((hemisphere === 'front') !== isFront) continue;
      const ox = Math.cos(a) * rx;
      const oy = sinA * ry;
      const zScale = 0.72 + (sinA + 1) * 0.26;
      const rr = (orbR || 3.6) * zScale;
      ctx.globalAlpha = isFront ? 0.92 : 0.48;
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(ox, oy, rr, 0, Math.PI * 2);
      ctx.fill();
      if (isFront) {
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(ox - rr * 0.25, oy - rr * 0.25, rr * 0.42, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();
  }

  /** Visible Hero Armor Set Mantle & Tier-3/4 Class Wings Aura directly on the 2.5D Hero Model! */
  function drawHeroEquipmentAuras(ctx, hemisphere, clsHud, armHud, t) {
    // 1. Tier 3/4 Light or Dark Hero Class Wings (drawn behind Hero!)
    if (hemisphere === 'back' && clsHud && clsHud.tier >= 3) {
      const isDark = clsHud.alignment === 'dark';
      const wCol = clsHud.color || (isDark ? '#c77dff' : '#ffe066');
      const flap = Math.sin(t * 6.2) * 0.16;
      ctx.save();
      for (const side of [-1, 1]) {
        ctx.save();
        ctx.translate(side * 8, -58);
        ctx.scale(side, 1);
        ctx.rotate(-0.32 + flap);
        const wg = ctx.createLinearGradient(0, 0, 34, -22);
        wg.addColorStop(0, isDark ? 'rgba(157, 78, 221, 0.78)' : 'rgba(255, 248, 196, 0.85)');
        wg.addColorStop(0.6, wCol);
        wg.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = wg;
        ctx.globalAlpha = clsHud.tier >= 4 ? 0.82 : 0.60;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.quadraticCurveTo(22, -26, 42, -16);
        ctx.quadraticCurveTo(24, -4, 34, 8);
        ctx.quadraticCurveTo(14, 4, 0, 8);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }
      ctx.restore();
    }
    // 2. Equipped Armor Set 3D-Depth Orbiting Mantle Motes/Runes (Front & Back!)
    if (armHud && armHud.activeSetId) {
      const setColMap = {
        verdant_mail:   '#69db7c',
        ember_plate:    '#ff6b35',
        frost_mantle:   '#a5f3fc',
        jumi_aegis:     '#72efdd',
        celestial_robe: '#ffe066',
        eclipse_shroud: '#c77dff',
      };
      const aCol = setColMap[armHud.activeSetId] || armHud.color || '#72efdd';
      drawVolumetricOrbit(ctx, hemisphere, -52, 34, 10, -0.14, 3, t * 2.5, aCol, 3.2, false);
    }
  }

  /**
   * 24-Slice Ultra-Fluid Vanillaware Live2D Spine-Deformation Mesh!
   * Deforms the sprite along a smooth 3-zone C^2 kinematic curve:
   *   - Foot/Ankle Ground-Lock (u: 0..0.18)
   *   - Torso Chest-Breathing & Shoulder Counter-Twist (u: 0.18..0.72)
   *   - Head/Crown/Plume Spring Follow-Through (u: 0.72..1.0)
   * Eliminates horizontal cut-line seams while delivering living breath, sway, jiggle & wave motion!
   */
  function drawSmoothSpineMesh(ctx, baked, drawW, drawH, rig) {
    if (!baked) return false;
    const { src, sx, sy, sw, sh } = baked;
    const slices = (rig && rig.slices) || 24;
    const topY = -drawH + 5;
    const sliceS = sh / slices;
    const sliceD = drawH / slices;
    const ovS = sliceS * 0.24;
    const ovD = sliceD * 0.24;

    const leanTop = (rig && rig.leanTop) || 0;
    const hipSway = (rig && rig.hipSway) || 0;
    const breathScale = (rig && rig.breathScale) || 0;
    const headLag = (rig && rig.headLag) || 0;
    const bobScale = (rig && rig.bobScale) || 0;
    const jellyAmp = (rig && rig.jellyAmp) || 0;
    const jellyPhase = (rig && rig.jellyPhase) || 0;
    const waveAmpX = (rig && rig.waveAmpX) || 0;
    const waveAmpY = (rig && rig.waveAmpY) || 0;
    const wavePhase = (rig && rig.wavePhase) || 0;

    for (let i = 0; i < slices; i++) {
      // Normalized height u: 0 at grounded feet, 1 at top of head
      const u = 1 - (i + 0.5) / slices;
      const u2 = u * u;
      // Smooth foot ground-lock factor (0 at ankles, ramps smoothly above u = 0.14)
      const groundLock = u < 0.14 ? (u / 0.14) * (u / 0.14) : 1;
      const bell = Math.sin(u * Math.PI); // peaks at chest/torso
      const headWeight = u > 0.70 ? Math.pow((u - 0.70) / 0.30, 1.6) : 0;

      let dx = (leanTop * u2 + hipSway * bell) * groundLock + headLag * headWeight;
      let dy = bobScale * u;
      let sxScale = 1 + breathScale * Math.pow(bell, 1.35);

      if (jellyAmp) {
        const jWave = Math.sin(jellyPhase - u * 4.6);
        sxScale += jWave * (jellyAmp * 0.020) * bell;
        dx += Math.cos(jellyPhase - u * 3.2) * jellyAmp * 0.48 * u;
      }
      if (waveAmpX || waveAmpY) {
        const wWeight = Math.pow(u, 0.52);
        const wAngle = wavePhase + (1 - u) * 4.0;
        dx += Math.sin(wAngle) * waveAmpX * wWeight;
        dy += Math.cos(wAngle) * waveAmpY * wWeight;
      }

      const sy0 = sy + Math.max(0, i * sliceS - (i > 0 ? ovS : 0));
      const sy1 = sy + Math.min(sh, (i + 1) * sliceS + (i < slices - 1 ? ovS : 0));
      const dy0 = topY + Math.max(0, i * sliceD - (i > 0 ? ovD : 0)) + dy;
      const dy1 = topY + Math.min(drawH, (i + 1) * sliceD + (i < slices - 1 ? ovD : 0)) + dy;
      const segW = drawW * sxScale;
      ctx.drawImage(src, sx, sy0, sw, sy1 - sy0, -segW / 2 + dx, dy0, segW, dy1 - dy0);
    }
    return true;
  }

  /** Elemental Ground-Bounce Glow Pool beneath magical/elemental actors & infused Heroes! */
  function drawActorGroundAura(ctx, color, rx, ry, alpha) {
    if (!color) return;
    ctx.save();
    ctx.globalAlpha = alpha || 0.28;
    const g = ctx.createRadialGradient(0, 4, 2, 0, 4, rx);
    g.addColorStop(0, color);
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(0, 4, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  /** Orbiting 3D-Perspective Gold Stun Stars above Stunned or Guard-Broken Foes! */
  function drawStunStars(ctx, t, yTop, rx) {
    ctx.save();
    const count = 3;
    for (let i = 0; i < count; i++) {
      const a = t * 5.4 + (i * Math.PI * 2) / count;
      const sx = Math.cos(a) * rx;
      const sy = yTop + Math.sin(a) * (rx * 0.28);
      const depth = 0.72 + (Math.sin(a) + 1) * 0.22;
      drawAnimeGlint(ctx, sx, sy, 7.5 * depth, '#ffe066', a * 2);
    }
    ctx.restore();
  }

  /** Periodic Metallic Sunlit Specular Sheen Sweep across armored heroes, knights & titans! */
  function drawArmorSpecularSheen(ctx, t, size, phaseOffset) {
    const cycle = ((t * 0.52 + (phaseOffset || 0)) % 1);
    if (cycle > 0.24) return;
    const p = cycle / 0.24;
    const sx = -size * 0.24 + p * size * 0.48;
    const sy = -size * 0.74 + p * size * 0.42;
    ctx.save();
    ctx.globalAlpha = Math.sin(p * Math.PI) * 0.65;
    drawAnimeGlint(ctx, sx, sy, size > 140 ? 15 : 9.5, '#fffef0', p * Math.PI);
    ctx.restore();
  }

  /**
   * 12-Column Aerodynamic Wing-Flap Articulation Mesh!
   * Keeps the central torso anchored while smoothly sweeping left & right outer wing spans
   * up and down on a realistic aerodynamic wingbeat stroke so Dragons, Valkyries, Seraphs,
   * Gargoyles & Harpies visibly flap their painted wings at 60 FPS!
   */
  function drawWingFlapMesh(ctx, baked, drawW, drawH, wingPhase, wingAmp, leanTop) {
    if (!baked) return false;
    const { src, sx, sy, sw, sh } = baked;
    const cols = 12;
    const topY = -drawH + 5;
    const sliceS = sw / cols;
    const sliceD = drawW / cols;
    const ovS = sliceS * 0.20;
    const ovD = sliceD * 0.20;
    const flapSin = Math.sin(wingPhase);
    const flapCos = Math.cos(wingPhase);

    for (let i = 0; i < cols; i++) {
      // Normalized horizontal distance from body center (-1 left tip .. 0 torso .. +1 right tip)
      const xNorm = ((i + 0.5) / cols) * 2 - 1;
      const dist = Math.abs(xNorm);
      // Inner torso (|xNorm| < 0.24) stays stable; outer wing spans flex dynamically!
      const wingWeight = dist > 0.24 ? Math.pow((dist - 0.24) / 0.76, 1.45) : 0;
      const lagPhase = wingPhase - wingWeight * 0.75; // realistic flexible wingtip follow-through!
      const dy = Math.sin(lagPhase) * wingAmp * wingWeight;
      const foldX = -Math.sign(xNorm) * Math.abs(flapSin) * (wingAmp * 0.28) * wingWeight;
      const scaleH = 1 + flapCos * 0.04 * wingWeight;

      const sx0 = sx + Math.max(0, i * sliceS - (i > 0 ? ovS : 0));
      const sx1 = sx + Math.min(sw, (i + 1) * sliceS + (i < cols - 1 ? ovS : 0));
      const dx0 = -drawW / 2 + Math.max(0, i * sliceD - (i > 0 ? ovD : 0)) + foldX + (leanTop || 0) * 0.25;
      const dx1 = -drawW / 2 + Math.min(drawW, (i + 1) * sliceD + (i < cols - 1 ? ovD : 0)) + foldX + (leanTop || 0) * 0.25;
      const dh = drawH * scaleH;
      ctx.drawImage(src, sx0, sy, sx1 - sx0, sh, dx0, topY + dy + (drawH - dh) * 0.5, dx1 - dx0, dh);
    }
    return true;
  }

  /**
   * Counter-Phase Scissor-Stride Lower-Body Articulation + 24-Slice Upper Torso!
   * Splits grounded legs smoothly left/right so walking enemies & bosses visibly step
   * left-foot / right-foot instead of sliding rigidly across the floor!
   */
  function drawScissorStrideMesh(ctx, baked, drawW, drawH, rig, stride, speedFactor) {
    if (!baked) return false;
    const { src, sx, sy, sw, sh } = baked;
    const legSplit = 0.72; // lower 28% = articulated stepping legs
    const ov = 0.03;
    const topY = -drawH + 5;
    const amp = Math.min(1.2, Math.max(0, speedFactor || 0));

    // 1. Left & Right Lower Leg Halves stepping in alternating counter-phase!
    const sLegY = sy + sh * (legSplit - ov);
    const sLegH = sh * (1 - legSplit + ov);
    const dLegY = topY + drawH * (legSplit - ov);
    const dLegH = drawH * (1 - legSplit + ov);
    const halfS = sw * 0.5;
    const halfD = drawW * 0.5;
    const stepX = stride * 5.2 * amp;
    const liftL = Math.max(0, stride) * 4.5 * amp;
    const liftR = Math.max(0, -stride) * 4.5 * amp;

    // Back/Left leg half
    ctx.drawImage(src, sx, sLegY, halfS + sw * 0.03, sLegH, -halfD - stepX, dLegY - liftL, halfD + drawW * 0.03, dLegH);
    // Front/Right leg half
    ctx.drawImage(src, sx + halfS - sw * 0.03, sLegY, halfS + sw * 0.03, sLegH, -drawW * 0.03 + stepX, dLegY - liftR, halfD + drawW * 0.03, dLegH);

    // 2. Upper Torso & Head through 18 smooth slices seamlessly overlapping the hip joint!
    const upperSlices = 18;
    const uSh = sh * (legSplit + ov);
    const uDh = drawH * (legSplit + ov);
    const sliceS = uSh / upperSlices;
    const sliceD = uDh / upperSlices;
    const ovS = sliceS * 0.24;
    const ovD = sliceD * 0.24;
    const leanTop = (rig && rig.leanTop) || 0;
    const hipSway = (rig && rig.hipSway) || 0;
    const breathScale = (rig && rig.breathScale) || 0;
    const headLag = (rig && rig.headLag) || 0;
    const bobScale = (rig && rig.bobScale) || 0;

    for (let i = 0; i < upperSlices; i++) {
      const u = 1 - (i + 0.5) / upperSlices;
      const u2 = u * u;
      const bell = Math.sin(u * Math.PI);
      const dx = leanTop * u2 + hipSway * bell + headLag * (u2 * u);
      const dy = bobScale * u;
      const segW = drawW * (1 + breathScale * Math.pow(bell, 1.35));
      const sy0 = sy + Math.max(0, i * sliceS - (i > 0 ? ovS : 0));
      const sy1 = sy + Math.min(uSh, (i + 1) * sliceS + (i < upperSlices - 1 ? ovS : 0));
      const dy0 = topY + Math.max(0, i * sliceD - (i > 0 ? ovD : 0)) + dy;
      const dy1 = topY + Math.min(uDh, (i + 1) * sliceD + (i < upperSlices - 1 ? ovD : 0)) + dy;
      ctx.drawImage(src, sx, sy0, sw, sy1 - sy0, -segW / 2 + dx, dy0, segW, dy1 - dy0);
    }
    return true;
  }

  /**
   * 24-Slice Biaxial Serpentine Coil Mesh!
   * Drives Hydras, Wurms, Basilisks, Krakens, Leviathans & Nautilus with sinusoidal S-coiling,
   * vertical scale compression ripples, backward coiled-spring tension on windup, and snap extension on lunge!
   */
  function drawSerpentCoilMesh(ctx, baked, drawW, drawH, rig) {
    if (!baked) return false;
    const { src, sx, sy, sw, sh } = baked;
    const slices = 24;
    const topY = -drawH + 5;
    const sliceS = sh / slices;
    const sliceD = drawH / slices;
    const ovS = sliceS * 0.24;
    const ovD = sliceD * 0.24;
    const phase = (rig && rig.wavePhase) || 0;
    const ampX = (rig && rig.waveAmpX) || 5.6;
    const ampY = (rig && rig.waveAmpY) || 2.0;
    const coilTension = (rig && rig.coilTension) || 0; // -1..+1 (-coil back on windup, +extend on lunge)
    const leanTop = (rig && rig.leanTop) || 0;

    for (let i = 0; i < slices; i++) {
      const u = 1 - (i + 0.5) / slices;
      const groundLock = u < 0.12 ? (u / 0.12) : 1;
      const sCurve = Math.sin(phase - u * 5.4);
      const cCurve = Math.cos(phase - u * 4.2);
      const dx = (sCurve * ampX * (0.45 + u * 0.85) + leanTop * u * u + coilTension * 9.5 * Math.sin(u * Math.PI * 1.15)) * groundLock;
      const dy = cCurve * ampY * u - coilTension * 3.2 * u;
      const sxScale = 1 + Math.sin(phase * 1.2 - u * 4.0) * 0.045 * Math.sin(u * Math.PI) - coilTension * 0.05 * Math.sin(u * Math.PI);
      const sy0 = sy + Math.max(0, i * sliceS - (i > 0 ? ovS : 0));
      const sy1 = sy + Math.min(sh, (i + 1) * sliceS + (i < slices - 1 ? ovS : 0));
      const dy0 = topY + Math.max(0, i * sliceD - (i > 0 ? ovD : 0)) + dy;
      const dy1 = topY + Math.min(drawH, (i + 1) * sliceD + (i < slices - 1 ? ovD : 0)) + dy;
      const segW = drawW * sxScale;
      ctx.drawImage(src, sx, sy0, sw, sy1 - sy0, -segW / 2 + dx, dy0, segW, dy1 - dy0);
    }
    return true;
  }

  /**
   * 24-Slice Volume-Preserving Elastic Jelly Mesh!
   * Gives Slimes & Rabites genuine harmonic squash-and-stretch (sx * sy ≈ 1) with phase-lagged
   * base-to-crown jiggle waves so every hop, idle bounce & impact hit feels palpably squishy!
   */
  function drawSlimeJellyMesh(ctx, baked, drawW, drawH, rig) {
    if (!baked) return false;
    const { src, sx, sy, sw, sh } = baked;
    const slices = 24;
    const topY = -drawH + 5;
    const sliceS = sh / slices;
    const sliceD = drawH / slices;
    const ovS = sliceS * 0.24;
    const ovD = sliceD * 0.24;
    const jPhase = (rig && rig.jellyPhase) || 0;
    const jAmp = (rig && rig.jellyAmp) || 4.4;
    const leanTop = (rig && rig.leanTop) || 0;
    const breathScale = (rig && rig.breathScale) || 0;

    for (let i = 0; i < slices; i++) {
      const u = 1 - (i + 0.5) / slices;
      const bell = Math.sin(u * Math.PI);
      const ripple = Math.sin(jPhase - u * 4.4);
      const sxScale = 1 + (ripple * jAmp * 0.024 + breathScale) * Math.pow(bell, 1.1);
      const dy = -ripple * jAmp * 0.65 * u + (rig && rig.bobScale ? rig.bobScale * u : 0);
      const dx = (Math.cos(jPhase - u * 3.1) * jAmp * 0.52 * u + leanTop * u * u) * (u < 0.14 ? u / 0.14 : 1);
      const sy0 = sy + Math.max(0, i * sliceS - (i > 0 ? ovS : 0));
      const sy1 = sy + Math.min(sh, (i + 1) * sliceS + (i < slices - 1 ? ovS : 0));
      const dy0 = topY + Math.max(0, i * sliceD - (i > 0 ? ovD : 0)) + dy;
      const dy1 = topY + Math.min(drawH, (i + 1) * sliceD + (i < slices - 1 ? ovD : 0)) + dy;
      const segW = drawW * sxScale;
      ctx.drawImage(src, sx, sy0, sw, sy1 - sy0, -segW / 2 + dx, dy0, segW, dy1 - dy0);
    }
    return true;
  }

  /** Live Status-Anchored Body VFX (Burning Flame Tongues, Frost Shards, Boss Awakened Columns) */
  function drawActorStatusVfx(ctx, e, t, size) {
    if (!e) return;
    // 1. Burning Gouache Flame Tongues & Rising Sparks
    if ((e.burnTimer || 0) > 0) {
      ctx.save();
      for (let fi = 0; fi < 4; fi++) {
        const prog = (t * 2.4 + fi * 0.25) % 1;
        const fx = Math.sin(t * 7 + fi * 2.1) * (size * 0.24);
        const fy = -size * 0.18 - prog * (size * 0.64);
        const fr = (1 - prog) * (size > 140 ? 9 : 6) + 2;
        ctx.globalAlpha = Math.sin(prog * Math.PI) * 0.88;
        ctx.fillStyle = fi % 2 === 0 ? '#ff6b35' : '#ffe066';
        ctx.beginPath();
        ctx.moveTo(fx, fy - fr * 1.4);
        ctx.quadraticCurveTo(fx + fr, fy, fx, fy + fr * 0.8);
        ctx.quadraticCurveTo(fx - fr, fy, fx, fy - fr * 1.4);
        ctx.fill();
      }
      ctx.restore();
    }
    // 2. Chilled Crystalline Frost Shards clinging to silhouette
    if ((e.chillTimer || 0) > 0) {
      ctx.save();
      for (let ci = 0; ci < 3; ci++) {
        const a = t * 1.6 + (ci * Math.PI * 2) / 3;
        const cx = Math.cos(a) * (size * 0.26);
        const cy = -size * 0.44 + Math.sin(a) * (size * 0.18);
        ctx.globalAlpha = 0.82;
        ctx.fillStyle = '#e3fafc';
        ctx.strokeStyle = '#4cc9f0';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(cx, cy - 7); ctx.lineTo(cx + 4, cy); ctx.lineTo(cx, cy + 7); ctx.lineTo(cx - 4, cy);
        ctx.closePath(); ctx.fill(); ctx.stroke();
      }
      ctx.restore();
    }
  }

  /**
   * 36-Quad (6x6) Biaxial Live2D Grid Deformation Mesh!
   * Simultaneously drives X-axis aerodynamic wingbeat sweep (outer columns with flexible wingtip lag)
   * AND Y-axis chest breathing, torso S-sway, spine lean, and head bob (inner torso rows) so winged
   * Bosses, Dragons, Valkyries & Seraphs breathe, lean, and flap their giant wings in one unified mesh!
   */
  function drawBiaxialLive2DMesh(ctx, baked, drawW, drawH, rig) {
    if (!baked) return false;
    const { src, sx, sy, sw, sh } = baked;
    const cols = 6;
    const rows = 6;
    const topY = -drawH + 5;
    const cwS = sw / cols, chS = sh / rows;
    const cwD = drawW / cols, chD = drawH / rows;
    const ovXS = cwS * 0.16, ovYS = chS * 0.16;
    const ovXD = cwD * 0.16, ovYD = chD * 0.16;

    const wingPhase = (rig && rig.wingPhase) || 0;
    const wingAmp = (rig && rig.wingAmp) || 12;
    const leanTop = (rig && rig.leanTop) || 0;
    const hipSway = (rig && rig.hipSway) || 0;
    const breathScale = (rig && rig.breathScale) || 0;
    const bobScale = (rig && rig.bobScale) || 0;
    const flapSin = Math.sin(wingPhase);

    for (let r = 0; r < rows; r++) {
      const u = 1 - (r + 0.5) / rows; // 0 feet -> 1 crown
      const u2 = u * u;
      const bell = Math.sin(u * Math.PI);
      const rowDx = leanTop * u2 + hipSway * bell;
      const rowDy = bobScale * u;
      const rowBreath = 1 + breathScale * bell;
      const sy0 = sy + Math.max(0, r * chS - (r > 0 ? ovYS : 0));
      const sy1 = sy + Math.min(sh, (r + 1) * chS + (r < rows - 1 ? ovYS : 0));
      const dy0Base = topY + Math.max(0, r * chD - (r > 0 ? ovYD : 0)) + rowDy;
      const dy1Base = topY + Math.min(drawH, (r + 1) * chD + (r < rows - 1 ? ovYD : 0)) + rowDy;

      for (let c = 0; c < cols; c++) {
        const xNorm = ((c + 0.5) / cols) * 2 - 1; // -1 left wingtip .. 0 spine .. +1 right wingtip
        const dist = Math.abs(xNorm);
        const wingW = dist > 0.22 ? Math.pow((dist - 0.22) / 0.78, 1.35) * (0.35 + 0.65 * Math.sin(u * Math.PI * 0.85)) : 0;
        const lagPhase = wingPhase - wingW * 0.80;
        const wingDy = Math.sin(lagPhase) * wingAmp * wingW;
        const wingFoldX = -Math.sign(xNorm) * Math.abs(flapSin) * (wingAmp * 0.24) * wingW;

        const sx0 = sx + Math.max(0, c * cwS - (c > 0 ? ovXS : 0));
        const sx1 = sx + Math.min(sw, (c + 1) * cwS + (c < cols - 1 ? ovXS : 0));
        const dx0 = (-drawW / 2 + Math.max(0, c * cwD - (c > 0 ? ovXD : 0))) * rowBreath + rowDx + wingFoldX;
        const dx1 = (-drawW / 2 + Math.min(drawW, (c + 1) * cwD + (c < cols - 1 ? ovXD : 0))) * rowBreath + rowDx + wingFoldX;
        ctx.drawImage(src, sx0, sy0, sx1 - sx0, sy1 - sy0, dx0, dy0Base + wingDy, dx1 - dx0, dy1Base - dy0Base);
      }
    }
    return true;
  }

  /** Expressive Storybook Anime Combat Emotes (Dizzy Spiral, Enrage Crown Flare, Sparkle Flash) */
  function drawActorEmote(ctx, kind, t, yTop, color) {
    ctx.save();
    ctx.translate(0, yTop);
    if (kind === 'dizzy_spiral') {
      ctx.strokeStyle = color || '#ffe066';
      ctx.lineWidth = 1.8;
      ctx.globalAlpha = 0.85;
      ctx.beginPath();
      for (let a = 0; a < Math.PI * 3.5; a += 0.35) {
        const r = 1.2 + a * 1.15;
        const px = Math.cos(a + t * 8) * r;
        const py = Math.sin(a + t * 8) * (r * 0.48);
        if (a === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
    } else if (kind === 'enrage_flare') {
      const pulse = 0.72 + Math.sin(t * 16) * 0.28;
      ctx.globalAlpha = pulse * 0.92;
      drawAnimeGlint(ctx, 0, 0, 14 * pulse + 4, color || '#ff6b35', t * 7);
    }
    ctx.restore();
  }

  /** Smooth Pose Crossfade through 36-Quad Biaxial / 24-Slice Spine / Wing-Flap / Scissor-Stride / Serpent-Coil / Slime-Jelly Meshes! */
  function drawCrossfadedSpineMesh(ctx, bakedA, bakedB, blend, drawW, drawH, rig) {
    if (!bakedA && !bakedB) return false;
    const drawOne = (bk) => {
      if (rig && rig.biaxialWingSpine) {
        return drawBiaxialLive2DMesh(ctx, bk, drawW, drawH, rig);
      }
      if (rig && rig.wingFlap) {
        return drawWingFlapMesh(ctx, bk, drawW, drawH, rig.wingPhase || 0, rig.wingAmp || 11, rig.leanTop || 0);
      }
      if (rig && rig.serpentCoil) {
        return drawSerpentCoilMesh(ctx, bk, drawW, drawH, rig);
      }
      if (rig && rig.slimeJelly) {
        return drawSlimeJellyMesh(ctx, bk, drawW, drawH, rig);
      }
      if (rig && rig.strideLegs && (rig.speedFactor || 0) > 0.28) {
        return drawScissorStrideMesh(ctx, bk, drawW, drawH, rig, rig.stride || 0, rig.speedFactor || 0.8);
      }
      return drawSmoothSpineMesh(ctx, bk, drawW, drawH, rig);
    };
    const b = Math.max(0, Math.min(1, blend || 0));
    if (!bakedB || b <= 0.05) return drawOne(bakedA);
    if (!bakedA || b >= 0.95) return drawOne(bakedB);
    ctx.save();
    const baseAlpha = ctx.globalAlpha;
    ctx.globalAlpha = baseAlpha * (1 - b * 0.72);
    drawOne(bakedA);
    ctx.globalAlpha = baseAlpha * b;
    drawOne(bakedB);
    ctx.restore();
    return true;
  }

  function drawAnimeGlint(ctx, x, y, r, color, rot) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot || 0);
    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = color || '#ffe066';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      const rr = i % 2 === 0 ? r : r * 0.24;
      const px = Math.cos(a) * rr;
      const py = Math.sin(a) * rr;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  function drawAmbientElementMotes(ctx, t, element, size, count, seed) {
    const cols = ELEMENT_MOTE_COLORS[element] || ELEMENT_MOTE_COLORS.light;
    ctx.save();
    for (let i = 0; i < count; i++) {
      const prog = ((t * 0.62 + i / count + (seed || 0) * 0.17) % 1);
      const ang = t * 1.9 + i * ((Math.PI * 2) / count) + (seed || 0);
      const mx = Math.cos(ang) * (size * 0.36);
      const my = -size * 0.14 - prog * (size * 0.74);
      const alpha = Math.sin(prog * Math.PI) * 0.76;
      ctx.globalAlpha = alpha;
      ctx.fillStyle = cols[i % cols.length];
      ctx.beginPath();
      ctx.arc(mx, my, i % 2 === 0 ? 3.0 : 2.1, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  /** Bespoke Animated Back-Layer Model Attachments (Wings, Gears, Halos, Prism Wheels, Sand Vortex) */
  function drawModelAttachmentBack(ctx, kind, color, t, size, isLunge) {
    if (!kind) return;
    ctx.save();
    const cy = -size * 0.50;
    if (kind === 'valkyrie_wings') {
      const flap = Math.sin(t * (isLunge ? 16 : 8.5)) * 0.28;
      for (const side of [-1, 1]) {
        ctx.save();
        ctx.translate(side * size * 0.10, cy - size * 0.04);
        ctx.scale(side, 1);
        ctx.rotate(-0.35 + flap);
        for (let f = 0; f < 3; f++) {
          ctx.fillStyle = f === 0 ? '#ffffff' : color;
          ctx.globalAlpha = 0.82 - f * 0.15;
          ctx.beginPath();
          ctx.ellipse(size * (0.26 - f * 0.04), f * 9 - 8, size * (0.24 - f * 0.03), 7.5, -0.18 + f * 0.16, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
    } else if (kind === 'seraph_wings') {
      const count = 6;
      for (let i = 0; i < count; i++) {
        const side = i < 3 ? -1 : 1;
        const idx = i % 3;
        const ang = side * (0.45 + idx * 0.34 + Math.sin(t * 5.2 + idx) * 0.08);
        ctx.save();
        ctx.translate(0, cy - size * 0.06);
        ctx.rotate(ang);
        const g = ctx.createLinearGradient(0, 0, 0, -size * 0.52);
        g.addColorStop(0, '#ffffff');
        g.addColorStop(0.55, color);
        g.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = g;
        ctx.globalAlpha = 0.78;
        ctx.beginPath();
        ctx.moveTo(0, -6);
        ctx.quadraticCurveTo(10, -size * 0.26, 0, -size * 0.52);
        ctx.quadraticCurveTo(-10, -size * 0.26, 0, -6);
        ctx.fill();
        ctx.restore();
      }
    } else if (kind === 'clockwork_gears') {
      const drawGear = (gx, gy, r, rot) => {
        ctx.save();
        ctx.translate(gx, gy);
        ctx.rotate(rot);
        ctx.fillStyle = color;
        ctx.strokeStyle = '#3b2412';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        for (let i = 0; i < 16; i++) {
          const a = (i / 16) * Math.PI * 2;
          const rr = i % 2 === 0 ? r : r * 0.76;
          if (i === 0) ctx.moveTo(Math.cos(a) * rr, Math.sin(a) * rr);
          else ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr);
        }
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#3b2412';
        ctx.beginPath();
        ctx.arc(0, 0, r * 0.28, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      };
      drawGear(-size * 0.20, cy - size * 0.08, size * 0.18, t * 2.4);
      drawGear(size * 0.18, cy + size * 0.04, size * 0.13, -t * 3.4);
    } else if (kind === 'sovereign_wheel') {
      const cols = ['#ff6b6b', '#4cc9f0', '#51cf66', '#ffd43b', '#c77dff', '#ffe066', '#72efdd', '#ff922b'];
      ctx.save();
      ctx.translate(0, cy - size * 0.05);
      ctx.rotate(t * 1.1);
      ctx.strokeStyle = 'rgba(255, 232, 138, 0.72)';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.arc(0, 0, size * 0.44, 0, Math.PI * 2);
      ctx.stroke();
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        ctx.fillStyle = cols[i];
        ctx.beginPath();
        ctx.arc(Math.cos(a) * size * 0.44, Math.sin(a) * size * 0.44, size * 0.045, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    } else if (kind === 'eclipse_halo') {
      ctx.save();
      ctx.translate(0, cy - size * 0.12);
      const rg = ctx.createRadialGradient(0, 0, size * 0.16, 0, 0, size * 0.46);
      rg.addColorStop(0, 'rgba(34, 12, 58, 0.65)');
      rg.addColorStop(0.65, `${color}88`);
      rg.addColorStop(1, 'rgba(157, 78, 221, 0)');
      ctx.fillStyle = rg;
      ctx.beginPath();
      ctx.arc(0, 0, size * 0.46, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#e5dbff';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(0, 0, size * 0.34, t * 1.4, t * 1.4 + Math.PI * 1.35);
      ctx.stroke();
      ctx.restore();
    } else if (kind === 'rune_ring') {
      ctx.save();
      ctx.translate(0, cy);
      ctx.rotate(-t * 1.4);
      ctx.strokeStyle = color;
      ctx.lineWidth = 2.2;
      ctx.setLineDash([6, 5]);
      ctx.beginPath();
      ctx.arc(0, 0, size * 0.40, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
    } else if (kind === 'vine_crown') {
      for (let i = -2; i <= 2; i++) {
        const sw = Math.sin(t * 4.2 + i) * 5;
        ctx.strokeStyle = '#2b8a3e';
        ctx.lineWidth = 3.2;
        ctx.beginPath();
        ctx.moveTo(i * 8, cy);
        ctx.quadraticCurveTo(i * 18 + sw, cy - size * 0.32, i * 24 + sw * 1.3, cy - size * 0.44);
        ctx.stroke();
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(i * 24 + sw * 1.3, cy - size * 0.44, 4.5, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (kind === 'djinn_vortex') {
      ctx.strokeStyle = color;
      ctx.lineWidth = 2.5;
      for (let ri = 0; ri < 3; ri++) {
        const ry = -6 - ri * 12;
        const rr = size * (0.14 + ri * 0.08) + Math.sin(t * 9 + ri) * 4;
        ctx.globalAlpha = 0.65 - ri * 0.14;
        ctx.beginPath();
        ctx.ellipse(0, ry, rr, rr * 0.32, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
    } else if (kind === 'solar_halo') {
      ctx.save();
      ctx.translate(0, cy - size * 0.10);
      ctx.rotate(t * 0.85);
      const rIn = size * 0.30;
      const rOut = size * 0.46;
      ctx.strokeStyle = color;
      ctx.lineWidth = 2.6;
      ctx.globalAlpha = 0.80;
      ctx.beginPath();
      ctx.arc(0, 0, rIn, 0, Math.PI * 2);
      ctx.stroke();
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        ctx.fillStyle = i % 2 === 0 ? '#fff9db' : color;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a - 0.10) * rIn, Math.sin(a - 0.10) * rIn);
        ctx.lineTo(Math.cos(a) * rOut, Math.sin(a) * rOut);
        ctx.lineTo(Math.cos(a + 0.10) * rIn, Math.sin(a + 0.10) * rIn);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    } else if (kind === 'water_ribbons' || kind === 'abyss_tendrils') {
      ctx.strokeStyle = color;
      ctx.lineWidth = 3.4;
      ctx.lineCap = 'round';
      for (const side of [-1, 1]) {
        const w = Math.sin(t * 5.8 + side) * 10;
        ctx.globalAlpha = 0.72;
        ctx.beginPath();
        ctx.moveTo(side * size * 0.14, cy);
        ctx.bezierCurveTo(side * size * 0.38, cy - 12 + w, side * size * 0.44, cy + 16 - w, side * size * 0.28, cy + 28 + w * 0.5);
        ctx.stroke();
      }
    } else if (kind === 'ember_sparks') {
      for (let i = 0; i < 6; i++) {
        const prog = (t * 1.45 + i * 0.17) % 1;
        const ex = Math.sin(t * 4.5 + i * 1.9) * (size * 0.32);
        const ey = cy + size * 0.22 - prog * (size * 0.65);
        ctx.globalAlpha = Math.sin(prog * Math.PI) * 0.85;
        ctx.fillStyle = i % 2 === 0 ? '#ffe066' : color;
        ctx.beginPath(); ctx.arc(ex, ey, 3.2 * (1 - prog * 0.4), 0, Math.PI * 2); ctx.fill();
      }
    } else if (kind === 'wind_ribbons') {
      ctx.strokeStyle = color;
      ctx.lineWidth = 2.4;
      ctx.lineCap = 'round';
      for (let i = 0; i < 2; i++) {
        const wy = cy - 10 + i * 24;
        const wv = Math.sin(t * 8.5 + i * 1.7) * 8;
        ctx.globalAlpha = 0.68;
        ctx.beginPath();
        ctx.moveTo(-size * 0.38, wy + wv);
        ctx.bezierCurveTo(-size * 0.12, wy - wv, size * 0.14, wy + wv, size * 0.38, wy - wv * 0.6);
        ctx.stroke();
      }
    } else if (kind === 'blizzard_swirl') {
      ctx.save();
      ctx.translate(0, cy);
      ctx.strokeStyle = color;
      ctx.lineWidth = 2.2;
      ctx.globalAlpha = 0.65;
      for (let ri = 0; ri < 2; ri++) {
        ctx.beginPath();
        ctx.ellipse(0, ri * 14 - 6, size * (0.32 + ri * 0.08), size * 0.12, Math.sin(t * 2 + ri) * 0.15, t * 3 + ri, t * 3 + ri + Math.PI * 1.4);
        ctx.stroke();
      }
      ctx.restore();
    } else if (kind === 'shield_crest') {
      ctx.save();
      ctx.translate(0, cy - size * 0.06);
      ctx.globalAlpha = 0.56 + Math.sin(t * 4.2) * 0.16;
      ctx.strokeStyle = color;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(0, -size * 0.28); ctx.lineTo(size * 0.24, -size * 0.16);
      ctx.lineTo(size * 0.20, size * 0.14); ctx.lineTo(0, size * 0.28);
      ctx.lineTo(-size * 0.20, size * 0.14); ctx.lineTo(-size * 0.24, -size * 0.16);
      ctx.closePath(); ctx.stroke();
      ctx.restore();
    } else if (kind === 'star_orrery') {
      ctx.save();
      ctx.translate(0, cy - size * 0.04);
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.8;
      ctx.globalAlpha = 0.72;
      ctx.beginPath(); ctx.ellipse(0, 0, size * 0.42, size * 0.16, 0.32, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(0, 0, size * 0.42, size * 0.16, -0.32, 0, Math.PI * 2); ctx.stroke();
      for (let i = 0; i < 3; i++) {
        const a = t * 2.4 + (i * Math.PI * 2) / 3;
        ctx.fillStyle = i === 0 ? '#ffe066' : '#ffffff';
        ctx.beginPath(); ctx.arc(Math.cos(a) * size * 0.40, Math.sin(a) * size * 0.16, 3.2, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    }
    ctx.restore();
  }

  /** Bespoke Animated Front-Layer Model Attachments (Orbiting Fireballs, Ice Shards, Soul Lanterns, Lightning, Glowing Eyes) */
  function drawModelAttachmentFront(ctx, kind, color, t, size) {
    if (!kind) return;
    ctx.save();
    const cy = -size * 0.46;
    if (kind === 'frost_shards') {
      for (let i = 0; i < 3; i++) {
        const a = t * 2.8 + (i * Math.PI * 2) / 3;
        const ox = Math.cos(a) * size * 0.36;
        const oy = cy + Math.sin(a) * size * 0.18;
        ctx.fillStyle = '#e3fafc';
        ctx.strokeStyle = color;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(ox, oy - 7); ctx.lineTo(ox + 4.5, oy); ctx.lineTo(ox, oy + 7); ctx.lineTo(ox - 4.5, oy);
        ctx.closePath(); ctx.fill(); ctx.stroke();
      }
    } else if (kind === 'fire_orbs') {
      for (let i = 0; i < 3; i++) {
        const a = t * 3.8 + (i * Math.PI * 2) / 3;
        const ox = Math.cos(a) * size * 0.38;
        const oy = cy + Math.sin(a) * size * 0.16;
        ctx.fillStyle = '#ff6b35';
        ctx.beginPath(); ctx.arc(ox, oy, 5.5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#ffe066';
        ctx.beginPath(); ctx.arc(ox, oy - 1, 2.8, 0, Math.PI * 2); ctx.fill();
      }
    } else if (kind === 'soul_lanterns') {
      for (let i = 0; i < 4; i++) {
        const a = t * 2.2 + (i * Math.PI * 2) / 4;
        const ox = Math.cos(a) * size * 0.42;
        const oy = cy - 6 + Math.sin(a) * size * 0.16;
        ctx.fillStyle = 'rgba(99, 230, 190, 0.32)';
        ctx.beginPath(); ctx.arc(ox, oy, 9.5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#e6fcf5';
        ctx.strokeStyle = color;
        ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.arc(ox, oy, 4.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      }
    } else if (kind === 'tide_bubbles' || kind === 'vine_spores' || kind === 'sand_spray') {
      for (let i = 0; i < 4; i++) {
        const prog = (t * 0.85 + i * 0.25) % 1;
        const ox = Math.sin(t * 3 + i * 1.9) * size * 0.32;
        const oy = -10 - prog * size * 0.72;
        ctx.globalAlpha = Math.sin(prog * Math.PI) * 0.85;
        ctx.fillStyle = color;
        ctx.beginPath(); ctx.arc(ox, oy, kind === 'tide_bubbles' ? 3.8 : 2.8, 0, Math.PI * 2); ctx.fill();
      }
    } else if (kind === 'lightning_arc') {
      if (Math.sin(t * 19) > 0.15) {
        ctx.strokeStyle = '#ffffff';
        ctx.shadowColor = color;
        ctx.shadowBlur = 8;
        ctx.lineWidth = 2.0;
        ctx.beginPath();
        ctx.moveTo(-size * 0.28, cy - 10);
        ctx.lineTo(-size * 0.08, cy - 22 + Math.sin(t * 30) * 6);
        ctx.lineTo(size * 0.10, cy - 8);
        ctx.lineTo(size * 0.28, cy - 18);
        ctx.stroke();
      }
    } else if (kind === 'rose_petals') {
      for (let i = 0; i < 5; i++) {
        const a = t * 2.4 + (i * Math.PI * 2) / 5;
        const ox = Math.cos(a) * size * 0.42;
        const oy = cy + Math.sin(a * 1.4) * size * 0.20;
        ctx.save();
        ctx.translate(ox, oy);
        ctx.rotate(t * 3 + i);
        ctx.fillStyle = i % 2 === 0 ? color : '#ffb3c6';
        ctx.globalAlpha = 0.85;
        ctx.beginPath();
        ctx.ellipse(0, 0, 5.2, 2.8, 0.3, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    } else if (kind === 'jumi_shards' || kind === 'mirror_shards') {
      const cols = kind === 'jumi_shards' ? ['#72efdd', '#ff6b8b', '#ffe066', '#b197fc'] : ['#e3fafc', '#a5f3fc', '#dee2e6', '#ffffff'];
      for (let i = 0; i < 4; i++) {
        const a = t * 2.6 + (i * Math.PI * 2) / 4;
        const ox = Math.cos(a) * size * 0.40;
        const oy = cy - 4 + Math.sin(a) * size * 0.18;
        ctx.save();
        ctx.translate(ox, oy);
        ctx.rotate(t * 4.2 + i);
        ctx.fillStyle = cols[i % cols.length];
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1.2;
        ctx.globalAlpha = 0.88;
        ctx.beginPath();
        ctx.moveTo(0, -8); ctx.lineTo(5, 0); ctx.lineTo(0, 8); ctx.lineTo(-5, 0);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }
    } else if (kind === 'crimson_eyes') {
      const pulse = 0.7 + Math.sin(t * 7.5) * 0.3;
      ctx.fillStyle = color;
      ctx.globalAlpha = pulse;
      ctx.shadowColor = color;
      ctx.shadowBlur = 10;
      ctx.beginPath();
      ctx.arc(size * 0.09, -size * 0.68, size > 140 ? 4.4 : 2.8, 0, Math.PI * 2);
      ctx.fill();
      drawAnimeGlint(ctx, size * 0.09, -size * 0.68, size > 140 ? 11 : 7, color, t * 4);
    } else if (kind === 'slime_bubbles') {
      for (let i = 0; i < 4; i++) {
        const prog = (t * 0.95 + i * 0.25) % 1;
        const bx = Math.sin(t * 3.2 + i * 2.1) * (size * 0.26);
        const by = -size * 0.18 - prog * (size * 0.58);
        const br = 2.6 + (i % 2) * 1.4;
        ctx.globalAlpha = Math.sin(prog * Math.PI) * 0.82;
        ctx.strokeStyle = '#ffffff';
        ctx.fillStyle = `${color}66`;
        ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.arc(bx, by, br, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      }
    } else if (kind === 'venom_glint') {
      const vp = 0.6 + Math.sin(t * 8.5) * 0.4;
      ctx.globalAlpha = vp;
      drawAnimeGlint(ctx, -size * 0.16, -size * 0.66, 8.5 * vp + 3, '#a9e34b', t * 5);
    }
    ctx.restore();
  }

  function drawBossTierFloorCircle(ctx, e, t, size) {
    const isFinal = Boolean(e.isFinalBoss || e.isFinale || e.isTrueFinal);
    const isSemi = Boolean(e.isSemiFinal && !isFinal);
    if (!isFinal && !isSemi) return;
    const rx = size * (isFinal ? 0.58 : 0.48);
    const ry = rx * 0.30;
    const col = isFinal
      ? (e.phase >= 3 ? '#ffe066' : e.phase === 2 ? '#72efdd' : (e.accent || '#ffe066'))
      : (e.phase >= 2 ? '#ff4d6d' : (e.accent || '#ff9f43'));
    ctx.save();
    ctx.globalAlpha = (isFinal ? 0.62 : 0.46) + Math.sin(t * 5) * 0.12;
    ctx.strokeStyle = col;
    ctx.lineWidth = isFinal ? 2.8 : 2.1;
    ctx.beginPath();
    ctx.ellipse(0, 4, rx, ry, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([7, 5]);
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.ellipse(0, 4, rx * 0.78, ry * 0.78, 0, t * 1.4, t * 1.4 + Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    const count = isFinal ? (e.phase >= 3 ? 6 : 4) : 3;
    for (let i = 0; i < count; i++) {
      const a = t * (isFinal ? 2.2 : 1.7) + (i * Math.PI * 2) / count;
      const gx = Math.cos(a) * rx * 0.92;
      const gy = 4 + Math.sin(a) * ry * 0.92;
      ctx.fillStyle = i % 2 === 0 ? '#ffffff' : col;
      ctx.beginPath();
      ctx.arc(gx, gy, isFinal ? 4.2 : 3.1, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  /**
   * 16-Frame HD Hero Animation Selector (4x4 sheet_hero_hd.png)!
   * Row 0: [0,0] Idle, [1,0] Run Contact L, [2,0] Run Passing, [3,0] Run Contact R
   * Row 1: [0,1] Sprint Push, [1,1] Jump Ascend, [2,1] Air Descend, [3,1] Dash Lunge
   * Row 2: [0,2] Windup Coil, [1,2] Combo 1 Cleave, [2,2] Combo 2 Uppercut, [3,2] Combo 3 Spin
   * Row 3: [0,3] Heavy Slam, [1,3] Guard Stance, [2,3] Hurt Recoil, [3,3] Victory Pose
   */
  function selectHeroFrame(p, t) {
    const inAir = (p.y || 0) > 8;
    if (p.state === 'victory') return [3, 3];
    if (p.state === 'hurt') return [2, 3];
    if (p.state === 'guard' || p.state === 'counter_stance') return [1, 3];
    if (p.state === 'attack' || p.state === 'heavy' || p.state === 'special' || p.state === 'spin') {
      if (p.attackPhase === 'startup' || (p.chargeTime || 0) > 0.14) return [0, 2];
      const sv = p.slashVisual;
      const prog = sv && sv.maxTimer > 0 ? 1 - sv.timer / sv.maxTimer : 0.65;
      if (prog < 0.22) return [0, 2];
      if (p.state === 'heavy') return [0, 3];
      if (p.state === 'spin' || p.comboStep === 3) return [3, 2];
      if (p.comboStep === 2) return [2, 2];
      return [1, 2];
    }
    if (p.state === 'dash' || p.state === 'roll' || p.state === 'backflip') return [3, 1];
    if (inAir) return (p.vy || 0) >= 0 ? [1, 1] : [2, 1];
    if (p.state === 'move') {
      const seq = [[1, 0], [2, 0], [3, 0], [0, 1]];
      const idx = Math.floor(Math.abs(p.animPhase || t * 8) * 0.85) % seq.length;
      return seq[idx];
    }
    if ((p.chargeTime || 0) > 0.08) return [0, 2];
    return [0, 0];
  }

  /**
   * 12-Frame HD Player 2 Lumi Animation Selector (4x3 sheet_p2_lumi_hd.png)!
   * Row 0: [0,0] Idle, [1,0] Run Contact L, [2,0] Run Passing, [3,0] Run Contact R
   * Row 1: [0,1] Rising Jump, [1,1] Forward Dash Lunge, [2,1] Rapier Windup Coil, [3,1] Combo 1 Starlight Thrust
   * Row 2: [0,2] Combo 2 / Heavy Upward Crescent Slash, [1,2] Starlight Magic Cast, [2,2] Guard/Parry, [3,2] Victory Pose
   */
  function selectPlayer2Frame(p2, t) {
    if (!p2) return [0, 0];
    if (p2.state === 'victory') return [3, 2];
    if (p2.state === 'guard') return [2, 2];
    if (p2.state === 'special' || p2.state === 'magic') return [1, 2];
    if (p2.slashVisual || p2.state === 'attack' || p2.state === 'heavy') {
      const sv = p2.slashVisual;
      const prog = sv && sv.maxTimer > 0 ? 1 - sv.timer / sv.maxTimer : 0.65;
      if (p2.attackPhase === 'startup' || prog < 0.22) return [2, 1];
      if (p2.state === 'heavy' || p2.comboStep === 2) return [0, 2];
      return [3, 1];
    }
    if (p2.state === 'dash') return [1, 1];
    if ((p2.y || 0) > 8) return [0, 1];
    if (p2.state === 'move') {
      const seq = [[1, 0], [2, 0], [3, 0]];
      const idx = Math.floor(Math.abs(p2.animPhase || t * 8) * 0.85) % seq.length;
      return seq[idx];
    }
    return [0, 0];
  }

  /** Hand-Anchored Visible Equipped Weapon Signature Overlay for 16-Frame HD Hero (all 6 weapon classes + infused aura!) */
  function drawHeroHeldWeaponOverlay(ctx, wcId, col, row, t, elColor, tLv, isAttack) {
    if (wcId === 'sword' && !elColor && tLv < 3) return;
    // Exact hand anchor positions in 116x116 draw space per 4x4 HD frame [col, row]
    let hx = 14, hy = -34, rot = 0.42;
    if (row === 2 && col === 0)      { hx = -6; hy = -84; rot = -2.45; } // overhead windup
    else if (row === 2 && col === 1) { hx = 30; hy = -44; rot = 0.36; }  // combo 1 downward cleave
    else if (row === 2 && col === 2) { hx = 28; hy = -66; rot = -0.95; } // combo 2 rising uppercut
    else if (row === 2 && col === 3) { hx = 30; hy = -48; rot = -0.35; } // combo 3 spin
    else if (row === 3 && col === 0) { hx = 26; hy = -28; rot = 0.52; }  // heavy slam
    else if (row === 3 && col === 1) { hx = 20; hy = -54; rot = -1.35; } // guard
    else if (row === 3 && col === 2) { hx = 14; hy = -50; rot = -0.75; } // hurt
    else if (row === 3 && col === 3) { hx = -18; hy = -78; rot = -1.25; } // victory raise
    else if (row === 1 && col === 1) { hx = -14; hy = -48; rot = 1.25; } // jump ascend
    else if (row === 1 && col === 2) { hx = -12; hy = -44; rot = 1.15; } // air descend
    else if (row === 1 && col === 3) { hx = 12; hy = -38; rot = 0.35; }  // dash lunge
    else if (row === 0 && col > 0)   { hx = 10; hy = -36; rot = 0.45; }  // running

    ctx.save();
    ctx.translate(hx, hy);
    ctx.rotate(rot);
    const glowCol = elColor || (tLv >= 9 ? '#72efdd' : tLv >= 6 ? '#ffe066' : '#f4a261');
    if (wcId === 'sword') {
      ctx.strokeStyle = glowCol;
      ctx.shadowColor = glowCol;
      ctx.shadowBlur = 10;
      ctx.lineWidth = isAttack ? 4.4 : 2.6;
      ctx.globalAlpha = 0.72 + Math.sin(t * 9) * 0.18;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(32, 0);
      ctx.stroke();
      drawAnimeGlint(ctx, 30, 0, isAttack ? 9.5 : 5.5, glowCol, t * 7);
    } else if (root.LOM && root.LOM.SpritesLoM && root.LOM.SpritesLoM.drawHeroWeapon) {
      ctx.scale(0.94, 0.94);
      root.LOM.SpritesLoM.drawHeroWeapon(ctx, wcId, {
        elColor: elColor || glowCol,
        temperLevel: tLv,
        time: t,
      });
    }
    ctx.restore();
  }

  /**
   * Bespoke Hand-Painted Non-Sword Hero Weapon Stance & Mana Overdrive Selector (sheet_hero_weapons)!
   * Returns [col, row] when the Hero is using a bespoke weapon stance/attack or Special Overdrive, or null to use hero_sheet_hd.
   */
  function selectHeroWeaponSheetFrame(p, wcId) {
    if (!p) return null;
    if (p.state === 'special') return [3, 1]; // Mana Overdrive Ascension!
    if (!wcId || wcId === 'sword') return null;
    const isAtk = p.state === 'attack' || p.state === 'heavy' || p.state === 'spin' || Boolean(p.slashVisual);
    const isWindup = p.attackPhase === 'startup' || (p.chargeTime || 0) > 0.08;
    const isGroundedIdle = p.state === 'idle' && (p.y || 0) <= 6;
    if (!isAtk && !isWindup && !isGroundedIdle) return null;
    if (wcId === 'spear') return (isAtk && !isWindup) ? [1, 0] : [0, 0];
    if (wcId === 'hammer') return (isAtk && !isWindup) ? [3, 0] : [2, 0];
    if (wcId === 'bow') return [0, 1];
    if (wcId === 'gloves') return [1, 1];
    if (wcId === 'staff') return [2, 1];
    return null;
  }

  /** Bespoke Hand-Painted Endgame Hero Outfit Frame Selector (Celestial Paladin & Jumi Starlight!) */
  function selectHeroOutfitSheetFrame(p, outfitId, wcId) {
    if (!p || !outfitId || !HERO_OUTFIT_SHEET_MAP[outfitId]) return null;
    if (wcId && wcId !== 'sword') return null; // keep bespoke non-sword weapon sheet when wielding spear/hammer/bow/gloves/staff
    const meta = HERO_OUTFIT_SHEET_MAP[outfitId];
    if (!getSheetImage(meta.sheet)) return null;
    if (p.state === 'victory' || p.state === 'special') return { sheet: meta.sheet, col: 3, row: meta.row };
    if (p.state === 'attack' || p.state === 'heavy' || p.state === 'spin' || Boolean(p.slashVisual)) {
      return { sheet: meta.sheet, col: 2, row: meta.row };
    }
    if (p.state === 'move' || p.state === 'dash') return { sheet: meta.sheet, col: 1, row: meta.row };
    if (p.state === 'idle' && (p.y || 0) <= 6) return { sheet: meta.sheet, col: 0, row: meta.row };
    return null;
  }

  /** Hero hand-painted 16-frame HD sprite + Bespoke 6-Weapon Stance Sheet, Endgame Outfit Sheet, Selective Garment Remap, Shear Smear & Velocity-Inertia Lean! */
  function drawHeroSprite(ctx, p, heroState, combat, opts) {
    const useHd = Boolean(getSheetImage('sheet_hero_hd'));
    const hasWepSheet = Boolean(getSheetImage('sheet_hero_weapons'));
    const t = (combat && combat.time) || 0;
    const outfitId = (heroState && heroState.outfitId) || 'classic';
    const wcId = (heroState && heroState.weapon && heroState.weapon.classId) || 'sword';
    const tLv = (heroState && heroState.weapon && heroState.weapon.temperLevel) || 0;
    const elId = heroState && heroState.weapon && heroState.weapon.infusedElement;
    const elMeta = elId && root.LOM && root.LOM.Schemas && root.LOM.Schemas.ELEMENT_META && root.LOM.Schemas.ELEMENT_META[elId];
    const elColor = (elMeta && elMeta.color) || null;
    const clsHud = combat && combat.getHeroClassHudSnapshot ? combat.getHeroClassHudSnapshot() : null;
    const armHud = combat && combat.getArmorSmithyHudSnapshot ? combat.getArmorSmithyHudSnapshot() : null;
    const biomeLight = getBiomeLightingProfile(combat);

    const wepFrame = hasWepSheet ? selectHeroWeaponSheetFrame(p, wcId) : null;
    const outfitFrame = !wepFrame ? selectHeroOutfitSheetFrame(p, outfitId, wcId) : null;
    const sheetKey = wepFrame
      ? 'sheet_hero_weapons'
      : outfitFrame
        ? outfitFrame.sheet
        : (useHd ? 'sheet_hero_hd' : 'sheet_hero');
    const img = getSheetImage(sheetKey);
    if (!img) return false;

    let [col, row] = wepFrame
      ? wepFrame
      : outfitFrame
        ? [outfitFrame.col, outfitFrame.row]
        : selectHeroFrame(p, t);
    if (!wepFrame && !outfitFrame && !useHd) {
      // Fallback mapping onto 4x2 legacy sheet if HD sheet hasn't finished decoding
      if (row >= 2) { col = col === 0 ? 0 : 1; row = 1; }
    }
    const variantFilter = outfitFrame
      ? ''
      : (outfitId !== 'classic' && HERO_OUTFIT_PALETTE_REMAP[outfitId] ? `outfit:${outfitId}` : (HERO_OUTFIT_FILTERS[outfitId] || ''));
    const lowHpHero = p.maxHp > 0 && (p.hp / p.maxHp) < 0.30;
    const overlayMode = p.state === 'hurt'
      ? 'hit'
      : ((p.parryFlashTimer || 0) > 0 || p.state === 'guard' || p.state === 'counter_stance')
        ? 'guard_aegis'
        : (p.overdriveTimer > 0 || (p.chargeTime || 0) >= 0.45)
          ? 'overdrive_prism'
          : (p.shadowstepCritTimer || 0) > 0
            ? 'shadow_cloak'
            : (lowHpHero && Math.sin(t * 9) > 0.35)
              ? 'burn_ember'
              : biomeLight.rim;
    const baked = getBakedFrame(sheetKey, col, row, variantFilter, overlayMode);
    if (!baked) return false;

    const drawSize = (opts && opts.size) || 116;
    const moving = p.state === 'move' && (p.y || 0) <= 6;
    const mBlend = p.moveBlend !== undefined ? p.moveBlend : (moving ? 1 : 0);
    const alertLvl = Math.max(0, Math.min(1, p.combatAlert || 0));
    const stride = moving ? Math.sin(p.animPhase || 0) : 0;
    const breath = Math.sin(t * (3.4 + alertLvl * 1.4 + (lowHpHero ? 1.8 : 0)));
    const turnPct = Math.max(0, Math.min(1, (p.turnSquash || 0) / 0.095));
    const turnScaleX = turnPct > 0 ? 1 - Math.sin(turnPct * Math.PI) * 0.42 : 1;
    const followPct = Math.max(0, Math.min(1, p.attackFollowThrough || 0));
    const landWave = Math.max(0, Math.min(1, (p.landSquash || 0) / 0.18));
    const velLean = Math.max(-7, Math.min(7, (p.velLean || 0) * (p.facing || 1)));
    const heroRecoil = Math.max(0, p.hitRecoil || 0);
    const guardBrace = Math.max(0, Math.min(1, (p.guardImpactTimer || 0) / 0.24));
    const victoryHop = p.state === 'victory' ? -Math.abs(Math.sin(t * 6.5)) * 7.5 : 0;

    // 24-Slice Ultra-Fluid Spine-Deformation parameters (+ landing compression wave, guard brace recoil & velocity-inertia lean!)
    const rig = {
      slices: 24,
      leanTop: velLean - heroRecoil * 9.5 - guardBrace * 7.5 + (moving ? (3.5 + stride * 3.0) * mBlend : alertLvl * 1.8) + (p.state === 'dash' ? 8.5 : p.state === 'hurt' ? -7.2 : p.state === 'attack' ? 5.2 : followPct * 3.4),
      hipSway: moving ? Math.sin((p.animPhase || 0) - 0.4) * 2.8 * mBlend : breath * (0.65 + alertLvl * 0.35),
      breathScale: (landWave > 0 ? Math.sin(landWave * Math.PI) * 0.11 : 0) + (moving ? Math.abs(stride) * 0.035 : breath * (0.040 + alertLvl * 0.012 + (lowHpHero ? 0.018 : 0))),
      headLag: moving ? Math.sin((p.animPhase || 0) - 1.1) * 2.8 * mBlend : (p.state === 'hurt' ? -4.5 : -followPct * 2.4),
      bobScale: (landWave > 0 ? Math.sin(landWave * Math.PI) * 7.5 : 0) + (moving ? -Math.abs(stride) * 2.4 : breath * 1.5 + alertLvl * 1.4),
      strideLegs: Boolean(outfitFrame && moving),
      stride,
      speedFactor: 0.85,
    };

    ctx.save();
    // Pose-Matched Cast Silhouette Shadow + Planar Water/Crystal Floor Reflection!
    drawCastSilhouetteShadow(ctx, sheetKey, col, row, drawSize, drawSize, p.y || 0, 0.36);
    if (biomeLight.reflective) {
      drawActorFloorReflection(ctx, baked, drawSize, drawSize, t, p.y || 0, biomeLight.reflAlpha);
    }
    if (victoryHop !== 0) ctx.translate(0, victoryHop);
    if (turnScaleX !== 1) ctx.scale(turnScaleX, 1 + (1 - turnScaleX) * 0.16);
    // Heroic Idle Flourish after >2.6s calm standing (subtle proud weapon glint & breeze breath!)
    if (p.state === 'idle' && (p.idleDuration || 0) > 2.6) {
      const fPulse = Math.sin((t * 2.4) % (Math.PI * 2));
      if (fPulse > 0.72) {
        drawAnimeGlint(ctx, 26, -42, 11 * ((fPulse - 0.72) / 0.28) + 3, elColor || '#ffe066', t * 5);
      }
    }
    // Back-Hemisphere Hero Class Wings & Armor Mantle 3D Orbit + Overdrive / Spin-Cyclone 3D Ring + Warm Figure-Ground Separation Glow!
    ctx.save();
    ctx.globalAlpha = 0.16;
    const fgG = ctx.createRadialGradient(0, -52, 8, 0, -52, 54);
    fgG.addColorStop(0, elColor || '#fff9db');
    fgG.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = fgG;
    ctx.beginPath(); ctx.arc(0, -52, 54, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
    drawHeroEquipmentAuras(ctx, 'back', clsHud, armHud, t);
    if (combat && (combat.comboCount || 0) >= 7) {
      drawHeroStyleAura(ctx, t, combat.comboCount);
    }
    if (p.overdriveTimer > 0) {
      drawVolumetricOrbit(ctx, 'back', -50, 42, 14, 0.18, 4, t * 4.2, '#72efdd', 4.0, true);
    }
    if ((p.state === 'spin' || p.comboStep === 3) && p.slashVisual) {
      drawVolumetricOrbit(ctx, 'back', -46, 56, 18, 0.08, 4, t * 14, elColor || '#ffe066', 4.2, true);
    }
    if ((p.chargeTime || 0) > 0.08) {
      drawChargeVortex(ctx, t, Math.min(1, p.chargeTime / 0.45), elColor);
    }
    // Acrobatic Roll / Backflip Crescent Wind-Ribbon Arc!
    if (p.state === 'roll' || p.state === 'backflip') {
      ctx.save();
      ctx.globalAlpha = 0.72;
      ctx.strokeStyle = p.state === 'backflip' ? '#72efdd' : '#fff3bf';
      ctx.lineWidth = 4.2;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.arc(0, -44, 38, t * 14, t * 14 + Math.PI * 1.25);
      ctx.stroke();
      ctx.restore();
    }

    // Victory Celebration Sparkling Golden Starlight Confetti!
    if (p.state === 'victory') {
      ctx.save();
      for (let vi = 0; vi < 6; vi++) {
        const vp = (t * 0.9 + vi * 0.17) % 1;
        const vx = Math.sin(t * 3.5 + vi * 2.1) * 38;
        const vy = -112 + vp * 95;
        ctx.globalAlpha = Math.sin(vp * Math.PI) * 0.92;
        ctx.fillStyle = vi % 3 === 0 ? '#ffe066' : vi % 3 === 1 ? '#72efdd' : '#ff8fa3';
        ctx.beginPath(); ctx.arc(vx, vy, 3.0, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    }

    // Sprint / Dash Horizontal Anime Wind Speed-Streaks behind Hero!
    if (p.state === 'dash' || (moving && Math.abs(p.velX || 0) > 220)) {
      ctx.save();
      ctx.strokeStyle = p.overdriveTimer > 0 ? '#72efdd' : '#fff9db';
      ctx.globalAlpha = p.state === 'dash' ? 0.68 : 0.34;
      ctx.lineWidth = p.state === 'dash' ? 2.6 : 1.7;
      ctx.lineCap = 'round';
      for (let wi = 0; wi < 3; wi++) {
        const wy = -26 - wi * 22 + Math.sin(t * 24 + wi) * 3;
        const wx = -28 - wi * 8;
        ctx.beginPath();
        ctx.moveTo(wx, wy);
        ctx.lineTo(wx - (p.state === 'dash' ? 36 : 22), wy);
        ctx.stroke();
      }
      ctx.restore();
    }

    // Infused Weapon / Tempered Elemental Ground-Bounce Light Pool!
    if (elColor || tLv >= 6) {
      drawActorGroundAura(ctx, elColor || '#ffe066', 44, 14, 0.24 + Math.sin(t * 5) * 0.06);
    }

    // Jump / Double-Jump Expanding Wind-Ring Shockwave beneath boots!
    if ((p.jumpRingTimer || 0) > 0) {
      const jp = 1 - Math.min(1, p.jumpRingTimer / 0.34);
      ctx.save();
      ctx.globalAlpha = (1 - jp) * 0.72;
      ctx.strokeStyle = (p.airJumpsUsed || 0) >= 1 ? '#72efdd' : '#fff3bf';
      ctx.lineWidth = 3.2 * (1 - jp) + 1.0;
      ctx.beginPath();
      ctx.ellipse(0, 6 + jp * 8, 18 + jp * 38, 6 + jp * 12, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // Visible Light/Dark Hero Class Halo or Crest behind Hero!
    if (clsHud && clsHud.tier >= 2) {
      ctx.save();
      const isDark = clsHud.alignment === 'dark';
      const hCol = clsHud.color || (isDark ? '#c77dff' : '#ffe066');
      ctx.globalAlpha = 0.62 + Math.sin(t * 4.5) * 0.14;
      ctx.strokeStyle = hCol;
      ctx.lineWidth = 2.6;
      if (isDark) {
        ctx.beginPath();
        ctx.arc(-4, -86, 15, 0.4, Math.PI * 1.65);
        ctx.stroke();
      } else {
        ctx.beginPath();
        ctx.ellipse(0, -98 + Math.sin(t * 3.5) * 2, 19, 5.8, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();
    }

    let comboRot = 0;
    let comboY = 0;
    const sv = p.slashVisual;
    const atkProg = sv && sv.maxTimer > 0 ? Math.max(0, Math.min(1, 1 - sv.timer / sv.maxTimer)) : 0.5;
    if (p.state === 'heavy' && p.attackPhase === 'startup') {
      comboY = 3.8;
      ctx.translate(Math.sin(t * 54) * 2.0, 0);
    } else if (p.state === 'attack' || p.state === 'heavy' || p.state === 'special') {
      if (p.state === 'heavy') {
        comboRot = 0.15 * Math.sin(atkProg * Math.PI);
        comboY = 4.8 * Math.sin(atkProg * Math.PI);
      } else if (wcId === 'bow' && p.comboStep === 2) {
        // Agile Leaping Archer Back-Step Shot!
        comboY = -10.5 * Math.sin(atkProg * Math.PI);
        comboRot = -0.10 * Math.sin(atkProg * Math.PI);
      } else if (wcId === 'spear' && p.comboStep === 2) {
        // Rising Gale-Lance Sky-Lunge Thrust!
        comboRot = -0.18 * Math.sin(atkProg * Math.PI);
        comboY = -6.0 * Math.sin(atkProg * Math.PI);
      } else if (wcId === 'staff' && (p.comboStep === 3 || p.state === 'special')) {
        // Levitating Archmage Celestial Nova Cast!
        comboY = -11.0 * Math.sin(atkProg * Math.PI);
      } else if (p.comboStep === 2) {
        comboRot = -0.17 * Math.sin(atkProg * Math.PI);
        comboY = (1 - atkProg) * 5.5 - atkProg * 4.5;
      } else if (p.comboStep === 3 || p.state === 'spin') {
        const spinFlip = Math.cos(atkProg * Math.PI * 2) >= 0 ? 1 : -1;
        ctx.scale(spinFlip, 1);
      } else {
        comboRot = 0.11 * Math.sin(atkProg * Math.PI);
      }
    } else if (p.state === 'hurt') {
      comboRot = -0.16 + Math.sin(t * 36) * 0.05;
    }
    if (comboY !== 0) ctx.translate(0, comboY);
    if (comboRot !== 0) ctx.rotate(comboRot);
    // Active Strike Anime Motion-Shear Skew (Beat 2 pop!)
    if ((p.state === 'attack' || p.state === 'heavy') && sv && atkProg > 0.18 && atkProg < 0.72) {
      const shear = -(p.state === 'heavy' ? 0.16 : 0.10) * Math.sin(((atkProg - 0.18) / 0.54) * Math.PI);
      ctx.transform(1, 0, shear, 1, 0, 0);
    }

    // 3-Ghost Motion-Arc Fan behind Hero Heavy Slams, Combo-3 Finishers & Special Overdrive!
    if ((p.state === 'heavy' || p.state === 'special' || p.comboStep === 3) && sv) {
      const fanGhost = getBakedFrame(sheetKey, col, row, variantFilter, p.overdriveTimer > 0 ? 'ghost_prism' : 'ghost_gold');
      if (fanGhost) {
        for (let fi = 3; fi >= 1; fi--) {
          ctx.save();
          ctx.globalAlpha = 0.15 * (4 - fi);
          ctx.translate(-fi * 12, 0);
          ctx.drawImage(fanGhost.src, fanGhost.sx, fanGhost.sy, fanGhost.sw, fanGhost.sh, -drawSize / 2, -drawSize + 5, drawSize, drawSize);
          ctx.restore();
        }
      }
    }

    // 24-Slice Ultra-Fluid Hand-Painted Hero with silky 0.065s Sub-Frame Motion Crossfade!
    const hFrameId = `${sheetKey}:${col},${row}:${variantFilter}`;
    let hPrevBaked = null;
    let hMorphBlend = 1.0;
    if (_morphState.hero && _morphState.hero.id !== hFrameId && Math.abs(t - _morphState.hero.time) < 0.25) {
      _morphState.hero = { id: hFrameId, prevBaked: _morphState.hero.curBaked, curBaked: baked, startTime: t, time: t };
    } else if (!_morphState.hero) {
      _morphState.hero = { id: hFrameId, prevBaked: null, curBaked: baked, startTime: t - 1, time: t };
    } else {
      _morphState.hero.curBaked = baked;
      _morphState.hero.time = t;
    }
    if (_morphState.hero.prevBaked) {
      hMorphBlend = Math.max(0, Math.min(1, (t - _morphState.hero.startTime) / 0.065));
      if (hMorphBlend < 0.96) hPrevBaked = _morphState.hero.prevBaked;
    }
    if (hPrevBaked) {
      drawCrossfadedSpineMesh(ctx, hPrevBaked, baked, hMorphBlend, drawSize, drawSize, rig);
    } else if (rig.strideLegs) {
      drawScissorStrideMesh(ctx, baked, drawSize, drawSize, rig, rig.stride, rig.speedFactor);
    } else {
      drawSmoothSpineMesh(ctx, baked, drawSize, drawSize, rig);
    }

    // Front-Hemisphere Armor Mantle 3D Orbit, Overdrive 3D Ring, Spin-Cyclone Ribbon & Active Prism Shield Dome!
    drawHeroEquipmentAuras(ctx, 'front', clsHud, armHud, t);
    if (combat && (combat.armorPrismShield || 0) > 0) {
      drawHeroPrismShield(ctx, t, combat.armorPrismShield, combat.armorPrismShieldMax);
    }
    if (guardBrace > 0.05) {
      // Metallic Shield-Clash Impact Sparks when absorbing a guarded blow!
      drawAnimeGlint(ctx, 30, -48, 18 * guardBrace + 4, '#9fd8ff', t * 14);
    }
    if (p.overdriveTimer > 0) {
      drawVolumetricOrbit(ctx, 'front', -50, 42, 14, 0.18, 4, t * 4.2, '#ffe066', 4.0, true);
    }
    if ((p.state === 'spin' || p.comboStep === 3) && p.slashVisual) {
      drawVolumetricOrbit(ctx, 'front', -46, 56, 18, 0.08, 4, t * 14, '#ffffff', 4.2, true);
    }

    // Perfect Parry / Deflect Expanding Double-Hex Starburst Flash!
    if ((p.parryFlashTimer || 0) > 0) {
      const pp = Math.max(0, Math.min(1, p.parryFlashTimer / 0.34));
      const prog = 1 - pp;
      ctx.save();
      ctx.translate(28, -48);
      ctx.globalAlpha = pp * 0.94;
      ctx.strokeStyle = '#ffe066';
      ctx.lineWidth = 4.2 * pp + 1.0;
      const hr = 18 + prog * 36;
      ctx.beginPath();
      for (let hi = 0; hi < 6; hi++) {
        const ha = (hi / 6) * Math.PI * 2 + prog * 0.6;
        if (hi === 0) ctx.moveTo(Math.cos(ha) * hr, Math.sin(ha) * hr);
        else ctx.lineTo(Math.cos(ha) * hr, Math.sin(ha) * hr);
      }
      ctx.closePath();
      ctx.stroke();
      ctx.strokeStyle = '#72efdd';
      ctx.lineWidth = 2.4 * pp;
      ctx.beginPath(); ctx.arc(0, 0, hr * 1.25, 0, Math.PI * 2); ctx.stroke();
      drawAnimeGlint(ctx, 0, 0, 28 * pp + 4, '#ffe066', prog * 4);
      ctx.restore();
    }

    // Periodic Sunlit Blade/Armor Specular Sheen Sweep!
    drawArmorSpecularSheen(ctx, t, drawSize, 0.12);

    // Hand-anchored equipped Weapon Signature Overlay (suppressed when bespoke painted weapon/outfit sheet frame is active!)
    if (!wepFrame && !outfitFrame) {
      drawHeroHeldWeaponOverlay(ctx, wcId, col, row, t, elColor, tLv, Boolean(sv));
    } else if (elColor || tLv >= 6) {
      // Luminous elemental glint synced to painted weapon stance!
      drawAnimeGlint(ctx, 36, -54, sv ? 13 : 7, elColor || '#ffe066', t * 8);
    }

    // Guard / Counter-Stance Crystalline Hex Aegis Barrier in front of Hero!
    if (p.state === 'guard' || p.state === 'counter_stance') {
      ctx.save();
      const isCounter = p.state === 'counter_stance';
      const bCol = isCounter ? '#ffe066' : '#72efdd';
      const pulse = 0.72 + Math.sin(t * 10) * 0.18;
      ctx.globalAlpha = pulse * 0.78;
      ctx.strokeStyle = bCol;
      ctx.fillStyle = isCounter ? 'rgba(255, 224, 102, 0.18)' : 'rgba(114, 239, 221, 0.16)';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      for (let hi = 0; hi < 6; hi++) {
        const ha = (hi / 6) * Math.PI * 2 + Math.PI / 6;
        const hx = 28 + Math.cos(ha) * 18;
        const hy = -46 + Math.sin(ha) * 32;
        if (hi === 0) ctx.moveTo(hx, hy);
        else ctx.lineTo(hx, hy);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    // Distinct 3-Hit Combo & 6-Weapon Vanillaware Ribbon Slash Arcs!
    if ((p.state === 'attack' || p.state === 'heavy' || p.state === 'special' || p.state === 'spin') && p.slashVisual) {
      const pct = sv.maxTimer > 0 ? Math.max(0, sv.timer / sv.maxTimer) : 0.5;
      const wCol = sv.color || elColor || '#ffe066';
      ctx.save();
      ctx.globalAlpha = pct * 0.94;
      ctx.lineCap = 'round';
      if (p.comboStep === 3 || p.state === 'spin') {
        // Combo 3 / Spin: Full 360-degree Whirlwind Vortex Ring + Ground Shockwave!
        const vr = 56 + (1 - pct) * 24;
        ctx.strokeStyle = wCol;
        ctx.lineWidth = 10 * pct + 3;
        ctx.beginPath(); ctx.ellipse(4, -44, vr, vr * 0.34, 0, 0, Math.PI * 2); ctx.stroke();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 3.0;
        ctx.beginPath(); ctx.ellipse(4, -44, vr * 0.88, vr * 0.28, 0, t * 8, t * 8 + Math.PI * 1.5); ctx.stroke();
        drawAnimeGlint(ctx, vr, -44, 17 * pct + 4, wCol, t * 14);
      } else if (wcId === 'spear') {
        ctx.strokeStyle = wCol;
        ctx.lineWidth = sv.kind === 'heavy' ? 12 : 7;
        ctx.beginPath(); ctx.moveTo(18, -46); ctx.lineTo(24 + sv.range * 0.92, -46); ctx.stroke();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2.8;
        ctx.beginPath(); ctx.moveTo(26, -46); ctx.lineTo(24 + sv.range * 0.94, -46); ctx.stroke();
        drawAnimeGlint(ctx, 24 + sv.range * 0.92, -46, 17 * pct + 4, wCol, t * 9);
      } else if (wcId === 'hammer') {
        const rr = (1 - pct) * 74 + 22;
        ctx.strokeStyle = wCol;
        ctx.lineWidth = 6.0 * pct + 1.8;
        ctx.beginPath(); ctx.ellipse(38, -2, rr, rr * 0.36, 0, 0, Math.PI * 2); ctx.stroke();
        ctx.strokeStyle = '#fff9db';
        ctx.lineWidth = 2.4;
        ctx.beginPath(); ctx.ellipse(38, -2, rr * 0.72, rr * 0.25, 0, 0, Math.PI * 2); ctx.stroke();
      } else if (wcId === 'bow') {
        ctx.strokeStyle = wCol;
        ctx.lineWidth = 4.4;
        ctx.beginPath(); ctx.arc(22, -46, 29, -1.08, 1.08); ctx.stroke();
        drawAnimeGlint(ctx, 51, -46, 13 * pct + 3, '#fffef2', t * 11);
      } else if (wcId === 'gloves') {
        ctx.strokeStyle = wCol;
        ctx.lineWidth = 4.2;
        ctx.beginPath(); ctx.ellipse(42, -48, 18 + (1 - pct) * 26, 24 + (1 - pct) * 14, 0, 0, Math.PI * 2); ctx.stroke();
        drawAnimeGlint(ctx, 48, -48, 15 * pct + 4, wCol, t * 13);
      } else if (wcId === 'staff') {
        ctx.strokeStyle = wCol;
        ctx.lineWidth = 3.4;
        ctx.beginPath(); ctx.arc(44, -48, 24 + (1 - pct) * 18, 0, Math.PI * 2); ctx.stroke();
        drawAnimeGlint(ctx, 44, -48, 17 * pct + 4, wCol, t * 7);
      } else {
        // Multi-ribbon crescent sword smear (Hit 1 downward cleave / Hit 2 twin rising uppercut / Heavy ground-slam!)
        const rad = sv.kind === 'heavy' ? 66 : 52;
        const a0 = p.comboStep === 2 ? -0.95 : -1.30;
        const a1 = p.comboStep === 2 ? 1.15 : 0.95;
        ctx.strokeStyle = wCol;
        ctx.lineWidth = sv.kind === 'heavy' ? 14 : 9.5;
        ctx.beginPath(); ctx.arc(16, -46, rad, a0, a1); ctx.stroke();
        if (p.comboStep === 2) {
          ctx.strokeStyle = '#ffe066';
          ctx.lineWidth = 5.0;
          ctx.beginPath(); ctx.arc(20, -52, rad * 0.78, a0 + 0.15, a1 - 0.1); ctx.stroke();
        }
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 3.2;
        ctx.beginPath(); ctx.arc(16, -46, rad + 2, a0 + 0.18, a1 - 0.14); ctx.stroke();
        if (sv.kind === 'heavy') {
          const sr = (1 - pct) * 64 + 18;
          ctx.strokeStyle = wCol;
          ctx.lineWidth = 3.6;
          ctx.beginPath(); ctx.ellipse(44, 0, sr, sr * 0.32, 0, 0, Math.PI * 2); ctx.stroke();
        }
        drawAnimeGlint(ctx, 52, p.comboStep === 2 ? -70 : -42, (sv.kind === 'heavy' ? 18 : 13) * pct + 3, wCol, t * 10);
      }
      ctx.restore();
    }
    ctx.restore();
    return true;
  }

  function drawHeroAfterimage(ctx, a, p) {
    const useHd = Boolean(getSheetImage('sheet_hero_hd'));
    const baked = getBakedFrame(useHd ? 'sheet_hero_hd' : 'sheet_hero', useHd ? 3 : 2, 1, '', a.prism ? 'ghost_prism' : 'ghost_gold');
    if (!baked) return false;
    ctx.save();
    ctx.translate(a.x, a.z - 2);
    ctx.scale(a.facing || 1, 1);
    ctx.globalAlpha = (a.alpha || 0.4) * 0.46;
    ctx.drawImage(baked.src, baked.sx, baked.sy, baked.sw, baked.sh, -58, -111, 116, 116);
    ctx.restore();
    return true;
  }

  function drawPlayer2Sprite(ctx, p2, combat) {
    const t = (combat && combat.time) || 0;
    const useHd = Boolean(getSheetImage('sheet_p2_lumi_hd'));
    const sheetKey = useHd ? 'sheet_p2_lumi_hd' : 'sheet_p2_lumi';
    const biomeLight = getBiomeLightingProfile(combat);
    let [col, row] = selectPlayer2Frame(p2, t);
    if (!useHd) {
      if (row >= 1) { col = (p2.slashVisual || p2.state === 'attack' || p2.state === 'heavy') ? 3 : 2; row = 0; }
      else if (col > 2) col = 2;
    }
    const baked = getBakedFrame(sheetKey, col, row, '', biomeLight.rim);
    if (!baked) return false;
    const bakedIdle = useHd ? getBakedFrame(sheetKey, 0, 0, '', biomeLight.rim) : null;
    const moving = p2.state === 'move';
    const attacking = Boolean(p2.slashVisual || p2.state === 'attack' || p2.state === 'heavy');
    const stride = moving ? Math.sin(p2.animPhase || 0) : 0;
    const breath = Math.sin(t * 3.6);
    const turnPct = Math.max(0, Math.min(1, (p2.turnSquash || 0) / 0.10));
    const turnScaleX = turnPct > 0 ? 1 - Math.sin(turnPct * Math.PI) * 0.42 : 1;

    ctx.save();
    drawCastSilhouetteShadow(ctx, sheetKey, col, row, 114, 114, p2.y || 0, 0.36);
    if (biomeLight.reflective) {
      drawActorFloorReflection(ctx, baked, 114, 114, t, p2.y || 0, biomeLight.reflAlpha);
    }
    if (turnScaleX !== 1) ctx.scale(turnScaleX, 1 + (1 - turnScaleX) * 0.14);
    drawActorGroundAura(ctx, '#74c0fc', 38, 12, 0.22);

    // P2 Lumi Painted Motion-Echo Ghosts during Dashes & Attacks!
    if (p2.state === 'dash' || attacking) {
      const lGhost = getBakedFrame(sheetKey, col, row, '', 'ghost_prism');
      if (lGhost) {
        for (let gi = 2; gi >= 1; gi--) {
          ctx.save();
          ctx.globalAlpha = 0.18 * (3 - gi);
          ctx.translate(-gi * 12, 0);
          ctx.drawImage(lGhost.src, lGhost.sx, lGhost.sy, lGhost.sw, lGhost.sh, -57, -109, 114, 114);
          ctx.restore();
        }
      }
    }
    if (p2.state === 'special' || p2.state === 'magic') {
      drawVolumetricOrbit(ctx, 'back', -52, 40, 13, -0.15, 4, t * 4.5, '#a5f3fc', 3.6, true);
    }

    // Flowing cerulean starlight ribbon behind Lumi!
    ctx.save();
    ctx.globalAlpha = moving || p2.state === 'dash' ? 0.62 : 0.32;
    ctx.strokeStyle = '#74c0fc';
    ctx.lineWidth = p2.state === 'dash' ? 4.4 : 3.4;
    ctx.lineCap = 'round';
    const wv = Math.sin(t * (moving || p2.state === 'dash' ? 14 : 5)) * 5;
    ctx.beginPath();
    ctx.moveTo(-14, -56);
    ctx.quadraticCurveTo(-34, -52 + wv, -50, -38 - wv * 0.6);
    ctx.stroke();
    ctx.restore();

    const rig = {
      slices: 24,
      leanTop: (moving ? 3.8 + stride * 2.5 : 0) + (p2.state === 'dash' ? 7.5 : attacking ? 4.2 : 0),
      hipSway: moving ? stride * 2.4 : breath * 0.6,
      breathScale: breath * 0.034,
      headLag: moving ? Math.sin((p2.animPhase || 0) - 0.9) * 2.2 : 0,
      bobScale: moving ? -Math.abs(stride) * 2.2 : breath * 1.3,
    };
    const p2FrameId = `${sheetKey}:${col},${row}`;
    if (_morphState.p2 && _morphState.p2.id !== p2FrameId && Math.abs(t - _morphState.p2.time) < 0.25) {
      _morphState.p2 = { id: p2FrameId, prevBaked: _morphState.p2.curBaked, curBaked: baked, startTime: t, time: t };
    } else if (!_morphState.p2) {
      _morphState.p2 = { id: p2FrameId, prevBaked: null, curBaked: baked, startTime: t - 1, time: t };
    } else {
      _morphState.p2.curBaked = baked;
      _morphState.p2.time = t;
    }
    const p2MorphPct = _morphState.p2.prevBaked ? Math.max(0, Math.min(1, (t - _morphState.p2.startTime) / 0.065)) : 1;
    const p2Blend = typeof p2.poseBlend === 'number' ? p2.poseBlend : (attacking ? 1 : 0);
    const ok = (_morphState.p2.prevBaked && p2MorphPct < 0.96)
      ? drawCrossfadedSpineMesh(ctx, _morphState.p2.prevBaked, baked, p2MorphPct, 114, 114, rig)
      : (useHd && attacking && bakedIdle && p2Blend > 0.05 && p2Blend < 0.95)
        ? drawCrossfadedSpineMesh(ctx, bakedIdle, baked, p2Blend, 114, 114, rig)
        : drawSmoothSpineMesh(ctx, baked, 114, 114, rig);
    if (attacking) {
      ctx.save();
      ctx.strokeStyle = '#a5f3fc';
      ctx.lineWidth = p2.state === 'heavy' ? 6.5 : 4.2;
      ctx.lineCap = 'round';
      ctx.globalAlpha = 0.80;
      ctx.beginPath();
      ctx.arc(22, -48, p2.state === 'heavy' ? 48 : 38, -0.95, 0.85);
      ctx.stroke();
      ctx.restore();
      drawAnimeGlint(ctx, 52, -48, 16, '#a5f3fc', t * 12);
    }
    if (p2.state === 'special' || p2.state === 'magic') {
      drawVolumetricOrbit(ctx, 'front', -52, 40, 13, -0.15, 4, t * 4.5, '#ffe066', 3.6, true);
    }
    ctx.restore();
    return ok;
  }

  /**
   * 100% Bespoke Dual-Pose Hand-Painted Sprite Models for ALL 12/12 Monster Corral Pet Species!
   */
  const PET_SHEET_MAP = {
    rabite:          { sheet: 'sheet_pets_golem_hd', idle: [0, 0], atk: [1, 0], size: 76, accent: '#ffe066', slimeJelly: true,  prop: 'hop' },
    polter_box:      { sheet: 'sheet_pets_golem_hd', idle: [2, 0], atk: [3, 0], size: 78, accent: '#ffd43b', prop: 'coins' },
    land_dragon:     { sheet: 'sheet_pets_golem_hd', idle: [0, 1], atk: [1, 1], size: 86, accent: '#ff6b35', wingFlap: true,    prop: 'flame' },
    lullabud:        { sheet: 'sheet_pets_fauna',    idle: [0, 0], atk: [1, 0], size: 78, accent: '#ffb3c6', slimeJelly: true,  prop: 'pollen' },
    mushboom:        { sheet: 'sheet_pets_fauna',    idle: [2, 0], atk: [3, 0], size: 80, accent: '#ff6b35', slimeJelly: true,  prop: 'spores' },
    sahagin:         { sheet: 'sheet_pets_fauna',    idle: [0, 1], atk: [1, 1], size: 84, accent: '#4cc9f0', strideLegs: true,  prop: 'splash' },
    chobin_hood:     { sheet: 'sheet_pets_fauna',    idle: [2, 1], atk: [3, 1], size: 84, accent: '#69db7c', strideLegs: true,  prop: 'gale_arrow' },
    siren_sprite:    { sheet: 'sheet_pets_mythic',   idle: [0, 0], atk: [1, 0], size: 84, accent: '#72efdd', wingFlap: true,    hover: true, prop: 'bubbles' },
    clockwork_owl:   { sheet: 'sheet_pets_mythic',   idle: [2, 0], atk: [3, 0], size: 82, accent: '#ffd43b', wingFlap: true,    hover: true, prop: 'gears' },
    starlight_kirin: { sheet: 'sheet_pets_mythic',   idle: [0, 1], atk: [1, 1], size: 88, accent: '#ffe066', strideLegs: true,  prop: 'starbeam' },
    shadow_zero:     { sheet: 'sheet_pets_mythic',   idle: [2, 1], atk: [3, 1], size: 80, accent: '#c77dff', strideLegs: true,  prop: 'eclipse' },
    imp_trickster:   { sheet: 'sheet_pets_dojo',     idle: [0, 0], atk: [1, 0], size: 82, accent: '#ff6b8b', wingFlap: true,    hover: true, prop: 'hex' },
  };

  function drawPetSprite(ctx, c, t, combat) {
    const spec = PET_SHEET_MAP[c.species] || PET_SHEET_MAP.rabite;
    const hasPrimary = Boolean(getSheetImage(spec.sheet));
    const sheetKey = hasPrimary ? spec.sheet : (getSheetImage('sheet_pets_golem_hd') ? 'sheet_pets_golem_hd' : 'sheet_pets_golem');
    const biomeLight = getBiomeLightingProfile(combat);
    const stage = c.stage || (c.evolved ? 2 : 1);
    const petFilter = stage >= 3
      ? 'brightness(1.14) saturate(1.28) contrast(1.06)'
      : stage >= 2
        ? 'brightness(1.08) saturate(1.18)'
        : '';
    const idlePos = hasPrimary ? spec.idle : [0, 0];
    const atkPos = hasPrimary ? spec.atk : [0, 0];
    const bakedIdle = getBakedFrame(sheetKey, idlePos[0], idlePos[1], petFilter, biomeLight.rim);
    const bakedAtk = hasPrimary ? getBakedFrame(sheetKey, atkPos[0], atkPos[1], petFilter, biomeLight.rim) : bakedIdle;
    if (!bakedIdle) return false;
    const sz = (spec.size || 78) + (stage - 1) * 5;
    const hop = Math.sin((c.hopPhase || 0) * 1.6);
    const lunging = (c.lungeTimer || 0) > 0;
    const poseBlend = typeof c.poseBlend === 'number' ? c.poseBlend : (lunging ? 1 : 0);
    const time = t || (c.hopPhase || 0) * 0.2;
    const turnPct = Math.max(0, Math.min(1, (c.turnSquash || 0) / 0.10));
    const turnScaleX = turnPct > 0 ? 1 - Math.sin(turnPct * Math.PI) * 0.42 : 1;

    ctx.save();
    drawCastSilhouetteShadow(ctx, sheetKey, lunging ? atkPos[0] : idlePos[0], lunging ? atkPos[1] : idlePos[1], sz, sz, c.y || 0, 0.36);
    if (biomeLight.reflective) {
      drawActorFloorReflection(ctx, bakedIdle, sz, sz, time, c.y || 0, biomeLight.reflAlpha * 0.9);
    }
    if (spec.hover) ctx.translate(0, -6 + Math.sin(time * 5.2) * 4.5);
    if (turnScaleX !== 1) ctx.scale(turnScaleX, 1 + (1 - turnScaleX) * 0.14);
    drawActorGroundAura(ctx, stage >= 3 ? '#72efdd' : (spec.accent || '#ffe066'), sz * 0.46, 12, stage >= 2 ? 0.28 : 0.18);
    if (stage >= 3) {
      drawVolumetricOrbit(ctx, 'back', -sz * 0.50, sz * 0.46, 12, -0.12, 3, time * 3.8, '#72efdd', 3.4, true);
    }

    if (lunging) {
      const ghostBaked = getBakedFrame(sheetKey, atkPos[0], atkPos[1], '', 'ghost_gold');
      if (ghostBaked) {
        for (let gi = 2; gi >= 1; gi--) {
          ctx.save();
          ctx.globalAlpha = 0.18 * (3 - gi);
          ctx.translate(-gi * 11, -Math.abs(hop) * 3);
          ctx.drawImage(ghostBaked.src, ghostBaked.sx, ghostBaked.sy, ghostBaked.sw, ghostBaked.sh, -sz / 2, -sz + 5, sz, sz);
          ctx.restore();
        }
      }
    }

    drawCrossfadedSpineMesh(ctx, bakedIdle, bakedAtk, poseBlend, sz, sz, {
      slices: 24,
      leanTop: lunging ? 6.5 : hop * 2.6,
      breathScale: lunging ? 0.09 : Math.abs(hop) * 0.052,
      slimeJelly: Boolean(spec.slimeJelly),
      jellyAmp: spec.slimeJelly ? 3.2 : 0,
      jellyPhase: time * 7.2,
      wingFlap: Boolean(spec.wingFlap),
      wingPhase: time * (lunging ? 14 : 9.2),
      wingAmp: 8.5,
      strideLegs: Boolean(spec.strideLegs && !lunging && Math.abs(hop) > 0.18),
      stride: hop,
      speedFactor: 0.72,
      waveAmpX: spec.wingFlap ? (lunging ? 4.8 : 3.0) : 0,
      waveAmpY: spec.wingFlap ? 1.8 : 0,
      wavePhase: time * (lunging ? 11 : 7.5),
      bobScale: lunging ? -3.5 : -Math.abs(hop) * 3.0,
    });

    // Bespoke Signature Lunge VFX tailored to ALL 12 Monster Corral Pet Species!
    if (lunging) {
      ctx.save();
      if (spec.prop === 'flame') {
        const flG = ctx.createLinearGradient(16, -34, 72, -34);
        flG.addColorStop(0, 'rgba(255, 240, 140, 0.94)');
        flG.addColorStop(0.55, 'rgba(255, 107, 53, 0.76)');
        flG.addColorStop(1, 'rgba(255, 107, 53, 0)');
        ctx.fillStyle = flG;
        ctx.beginPath(); ctx.moveTo(16, -36); ctx.lineTo(72, -54); ctx.lineTo(72, -18); ctx.closePath(); ctx.fill();
      } else if (spec.prop === 'coins' || spec.prop === 'pollen' || spec.prop === 'spores') {
        for (let ci = 0; ci < 5; ci++) {
          const a = time * 10 + ci * 1.3;
          ctx.fillStyle = spec.prop === 'spores' ? '#ff6b35' : spec.prop === 'pollen' ? '#ffe066' : '#ffd43b';
          ctx.beginPath(); ctx.arc(16 + Math.cos(a) * 18, -28 - Math.abs(Math.sin(a)) * 20, 3.3, 0, Math.PI * 2); ctx.fill();
        }
      } else if (spec.prop === 'splash' || spec.prop === 'bubbles') {
        ctx.strokeStyle = spec.accent; ctx.lineWidth = 3.2;
        ctx.beginPath(); ctx.arc(32, -36, 18, -1.1, 1.1); ctx.stroke();
        drawAnimeGlint(ctx, 44, -36, 11, '#a5f3fc', time * 10);
      } else if (spec.prop === 'starbeam' || spec.prop === 'gale_arrow') {
        ctx.strokeStyle = spec.accent; ctx.lineWidth = 4.6;
        ctx.beginPath(); ctx.moveTo(18, -38); ctx.lineTo(74, -38); ctx.stroke();
        ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2.0; ctx.stroke();
        drawAnimeGlint(ctx, 72, -38, 13, spec.accent, time * 12);
      } else if (spec.prop === 'eclipse' || spec.prop === 'hex') {
        ctx.strokeStyle = spec.accent; ctx.lineWidth = 4.5;
        ctx.beginPath(); ctx.arc(22, -34, 28, -1.15, 0.95); ctx.stroke();
        ctx.strokeStyle = '#ffe066'; ctx.lineWidth = 2.0;
        ctx.beginPath(); ctx.arc(26, -34, 22, -0.95, 0.85); ctx.stroke();
      } else if (spec.prop === 'gears') {
        ctx.strokeStyle = '#ffd43b'; ctx.lineWidth = 3.2;
        ctx.beginPath(); ctx.ellipse(24, -36, 26, 12, 0.2, 0, Math.PI * 2); ctx.stroke();
      }
      ctx.restore();
    }

    // Evolution Stage 2/3 Crown & Front-Hemisphere 3D Mythic Mana Orbs!
    if (stage >= 2) {
      drawAnimeGlint(ctx, 0, -sz + 4, stage >= 3 ? 10 : 7, '#ffe066', time * 4);
    }
    if (stage >= 3) {
      drawVolumetricOrbit(ctx, 'front', -sz * 0.50, sz * 0.46, 12, -0.12, 3, time * 3.8, '#ffe066', 3.4, true);
    }
    ctx.restore();
    return true;
  }

  function drawGolemSprite(ctx, g, t, combat) {
    const time = t || 0;
    const hasDojo = Boolean(getSheetImage('sheet_pets_dojo'));
    const useHd = Boolean(getSheetImage('sheet_pets_golem_hd'));
    const biomeLight = getBiomeLightingProfile(combat);
    const tier = g.tier || 1;
    let sheetKey = useHd ? 'sheet_pets_golem_hd' : 'sheet_pets_golem';
    let idlePos = useHd ? [2, 1] : [3, 0];
    let atkPos = useHd ? [3, 1] : [3, 0];
    let tierFilter = '';
    if (tier >= 3 && hasDojo) {
      sheetKey = 'sheet_pets_dojo'; idlePos = [2, 1]; atkPos = [3, 1];
    } else if (tier === 2 && hasDojo) {
      sheetKey = 'sheet_pets_dojo'; idlePos = [0, 1]; atkPos = [1, 1];
    } else if (!hasDojo) {
      tierFilter = tier >= 3 ? 'hue-rotate(215deg) saturate(1.35) brightness(1.06)' : tier === 2 ? 'hue-rotate(155deg) saturate(1.25) brightness(1.08)' : '';
    }
    const bakedIdle = getBakedFrame(sheetKey, idlePos[0], idlePos[1], tierFilter, biomeLight.rim);
    const bakedAtk = (useHd || hasDojo) ? getBakedFrame(sheetKey, atkPos[0], atkPos[1], tierFilter, biomeLight.rim) : bakedIdle;
    if (!bakedIdle) return false;
    const stride = Math.sin(g.marchPhase || 0);
    const punching = (g.punchAnim || 0) > 0;
    const poseBlend = typeof g.poseBlend === 'number' ? g.poseBlend : (punching ? 1 : 0);
    const turnPct = Math.max(0, Math.min(1, (g.turnSquash || 0) / 0.10));
    const turnScaleX = turnPct > 0 ? 1 - Math.sin(turnPct * Math.PI) * 0.36 : 1;

    ctx.save();
    drawCastSilhouetteShadow(ctx, sheetKey, punching ? atkPos[0] : idlePos[0], punching ? atkPos[1] : idlePos[1], 112, 112, 0, 0.38);
    if (biomeLight.reflective) {
      drawActorFloorReflection(ctx, bakedIdle, 112, 112, time, 0, biomeLight.reflAlpha);
    }
    if (turnScaleX !== 1) ctx.scale(turnScaleX, 1);
    drawActorGroundAura(ctx, g.tier >= 3 ? '#72efdd' : g.tier === 2 ? '#a5f3fc' : '#f59f00', 44, 14, 0.22);
    if (tier >= 3) {
      drawVolumetricOrbit(ctx, 'back', -56, 48, 14, 0.14, 4, time * 3.0, '#72efdd', 3.8, true);
    }
    // Hydraulic Back-Thruster Flame Jet Plume firing during Rocket-Punch!
    if (punching) {
      ctx.save();
      const jetLen = 36 + Math.sin(time * 48) * 10;
      const jg = ctx.createLinearGradient(-16, -54, -16 - jetLen, -54);
      jg.addColorStop(0, '#ffffff');
      jg.addColorStop(0.4, tier >= 3 ? '#72efdd' : '#ffe066');
      jg.addColorStop(1, 'rgba(255, 107, 53, 0)');
      ctx.fillStyle = jg;
      ctx.beginPath();
      ctx.moveTo(-16, -62); ctx.lineTo(-16 - jetLen, -54); ctx.lineTo(-16, -46);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    // Interlocking spinning brass/prism shoulder gears behind Golem!
    drawModelAttachmentBack(ctx, 'clockwork_gears', g.tier >= 3 ? '#72efdd' : '#f59f00', time, 114, punching);

    if (punching) {
      const ghostBaked = getBakedFrame(sheetKey, atkPos[0], atkPos[1], tierFilter, 'ghost_prism');
      if (ghostBaked) {
        for (let gi = 3; gi >= 1; gi--) {
          ctx.save();
          ctx.globalAlpha = 0.15 * (4 - gi);
          ctx.translate(-gi * 12, 0);
          ctx.drawImage(ghostBaked.src, ghostBaked.sx, ghostBaked.sy, ghostBaked.sw, ghostBaked.sh, -56, -107, 112, 112);
          ctx.restore();
        }
      }
    }

    const ok = drawCrossfadedSpineMesh(ctx, bakedIdle, bakedAtk, poseBlend, 112, 112, {
      slices: 24,
      leanTop: punching ? 8.0 : stride * 3.4,
      hipSway: -stride * 2.4,
      breathScale: punching ? 0.08 : Math.abs(stride) * 0.034,
      bobScale: -Math.abs(stride) * 2.6,
      strideLegs: !punching && Math.abs(stride) > 0.1,
      stride,
      speedFactor: 0.72,
    });

    // Periodic brass/mythril armor sheen + Glowing pulsating Mana Core + rising exhaust steam!
    drawArmorSpecularSheen(ctx, time, 112, 0.48);
    ctx.save();
    ctx.fillStyle = g.tier >= 3 ? '#72efdd' : '#ffe066';
    ctx.globalAlpha = 0.60 + Math.sin(time * 7) * 0.25;
    ctx.beginPath(); ctx.arc(4, -56, 5.4, 0, Math.PI * 2); ctx.fill();
    // Rhythmic steam puff rising from shoulder exhaust
    const sp = (time * 1.4) % 1;
    ctx.globalAlpha = (1 - sp) * 0.55;
    ctx.fillStyle = '#fff9eb';
    ctx.beginPath(); ctx.arc(-18 - sp * 10, -86 - sp * 22, 3.5 + sp * 4, 0, Math.PI * 2); ctx.fill();
    ctx.restore();

    if (punching) {
      // Blazing Rocket-Fist Energy Gauntlet Impact Cone!
      ctx.save();
      ctx.strokeStyle = g.tier >= 3 ? '#72efdd' : '#ffe066';
      ctx.lineWidth = 4.2;
      ctx.beginPath(); ctx.arc(48, -48, 20, -1.1, 1.1); ctx.stroke();
      drawAnimeGlint(ctx, 54, -48, 21, '#72efdd', time * 14);
      ctx.restore();
    }
    if (tier >= 3) {
      drawVolumetricOrbit(ctx, 'front', -56, 48, 14, 0.14, 4, time * 3.0, '#ffe066', 3.8, true);
    }
    ctx.restore();
    return ok;
  }

  /**
   * 100% Bespoke Dual-Pose Hand-Painted Sprite Models for ALL 8 Recruitable Story Guests!
   * Idle poses from story_guests_sheet.png smoothly crossfade into dynamic signature action
   * poses from story_guests_atk_sheet.png via g.poseBlend!
   */
  const STORY_GUEST_SHEET_MAP = {
    peddler_pip:      { sheet: 'sheet_story_guests', atkSheet: 'sheet_story_guests_atk', idle: [0, 0], atk: [0, 0], size: 96, filter: '', accent: '#ff922b', front: 'fire_orbs', strideLegs: true },
    baron_ribbit:     { sheet: 'sheet_story_guests', atkSheet: 'sheet_story_guests_atk', idle: [1, 0], atk: [1, 0], size: 96, filter: '', accent: '#51cf66', front: 'tide_bubbles', strideLegs: true },
    pippin:           { sheet: 'sheet_story_guests', atkSheet: 'sheet_story_guests_atk', idle: [2, 0], atk: [2, 0], size: 94, filter: '', accent: '#ffe066', hover: true, wingFlap: true, prop: 'music_notes' },
    prof_cogsworth:   { sheet: 'sheet_story_guests', atkSheet: 'sheet_story_guests_atk', idle: [3, 0], atk: [3, 0], size: 96, filter: '', accent: '#ffd43b', back: 'clockwork_gears' },
    captain_dune:     { sheet: 'sheet_story_guests', atkSheet: 'sheet_story_guests_atk', idle: [0, 1], atk: [0, 1], size: 98, filter: '', accent: '#f4a261', front: 'sand_spray', strideLegs: true },
    sister_prism:     { sheet: 'sheet_story_guests', atkSheet: 'sheet_story_guests_atk', idle: [1, 1], atk: [1, 1], size: 98, filter: '', accent: '#a5f3fc', hover: true, wave: true, front: 'frost_shards' },
    first_mate_bones: { sheet: 'sheet_story_guests', atkSheet: 'sheet_story_guests_atk', idle: [2, 1], atk: [2, 1], size: 98, filter: '', accent: '#63e6be', front: 'soul_lanterns', strideLegs: true },
    sir_kettleton:    { sheet: 'sheet_story_guests', atkSheet: 'sheet_story_guests_atk', idle: [3, 1], atk: [3, 1], size: 92, filter: '', accent: '#72efdd', prop: 'tea_steam' },
  };

  /**
   * 100% Bespoke Hand-Painted Sprite Models for ALL 8 Elemental Mana Spirits (mana_spirits_sheet.png)!
   */
  const MANA_SPIRIT_SHEET_MAP = {
    wisp:       { sheet: 'sheet_mana_spirits', pos: [0, 0], size: 78, wingFlap: true,  color: '#ffe066' },
    light:      { sheet: 'sheet_mana_spirits', pos: [0, 0], size: 78, wingFlap: true,  color: '#ffe066' },
    shade:      { sheet: 'sheet_mana_spirits', pos: [1, 0], size: 78, wave: true,      color: '#c77dff' },
    dark:       { sheet: 'sheet_mana_spirits', pos: [1, 0], size: 78, wave: true,      color: '#c77dff' },
    salamander: { sheet: 'sheet_mana_spirits', pos: [2, 0], size: 80, wingFlap: true,  color: '#ff6b35' },
    fire:       { sheet: 'sheet_mana_spirits', pos: [2, 0], size: 80, wingFlap: true,  color: '#ff6b35' },
    undine:     { sheet: 'sheet_mana_spirits', pos: [3, 0], size: 80, wingFlap: true,  color: '#4cc9f0' },
    water:      { sheet: 'sheet_mana_spirits', pos: [3, 0], size: 80, wingFlap: true,  color: '#4cc9f0' },
    gnome:      { sheet: 'sheet_mana_spirits', pos: [0, 1], size: 74, wave: false,     color: '#8ce99a' },
    earth:      { sheet: 'sheet_mana_spirits', pos: [0, 1], size: 74, wave: false,     color: '#8ce99a' },
    jinn:       { sheet: 'sheet_mana_spirits', pos: [1, 1], size: 80, wave: true,      color: '#72efdd' },
    wind:       { sheet: 'sheet_mana_spirits', pos: [1, 1], size: 80, wave: true,      color: '#72efdd' },
    dryad:      { sheet: 'sheet_mana_spirits', pos: [2, 1], size: 78, wingFlap: true,  color: '#69db7c' },
    wood:       { sheet: 'sheet_mana_spirits', pos: [2, 1], size: 78, wingFlap: true,  color: '#69db7c' },
    luna:       { sheet: 'sheet_mana_spirits', pos: [3, 1], size: 78, wingFlap: true,  color: '#d0bfff' },
    aura:       { sheet: 'sheet_mana_spirits', pos: [0, 0], size: 78, wingFlap: true,  color: '#ffe066' },
  };

  function drawManaSpiritSprite(ctx, sp, t) {
    if (!sp) return false;
    const key = String(sp.id || sp.name || sp.element || 'light').toLowerCase();
    const spec = MANA_SPIRIT_SHEET_MAP[key] || MANA_SPIRIT_SHEET_MAP[sp.element || 'light'] || MANA_SPIRIT_SHEET_MAP.light;
    const baked = getBakedFrame(spec.sheet, spec.pos[0], spec.pos[1], '', 'rim_gold');
    if (!baked) return false;
    const sz = spec.size || 78;
    const time = t || 0;
    ctx.save();
    ctx.translate(0, sz * 0.45);
    if (spec.wingFlap) {
      drawWingFlapMesh(ctx, baked, sz, sz, time * 9.2 + (sp.bobPhase || 0), 8.2, Math.sin(time * 3.4) * 2.4);
    } else {
      drawSmoothSpineMesh(ctx, baked, sz, sz, {
        slices: 24,
        leanTop: Math.sin(time * 3.2) * 3.2,
        breathScale: Math.sin(time * 4.4) * 0.045,
        waveAmpX: spec.wave ? 3.8 : 0,
        waveAmpY: spec.wave ? 1.6 : 0,
        wavePhase: time * 5.8,
      });
    }
    ctx.restore();
    return true;
  }

  function drawStoryGuestSprite(ctx, g, t, combat) {
    if (!g) return false;
    const spec = STORY_GUEST_SHEET_MAP[g.id];
    if (!spec) return false;
    const biomeLight = getBiomeLightingProfile(combat);
    const isHit = (g.hitFlash || 0) > 0;
    const lunging = (g.lungeTimer || 0) > 0;
    const poseBlend = typeof g.poseBlend === 'number' ? g.poseBlend : (lunging ? 1 : 0);
    const bakedIdle = getBakedFrame(spec.sheet, spec.idle[0], spec.idle[1], spec.filter || '', isHit ? 'hit' : biomeLight.rim);
    const atkSheet = (spec.atkSheet && getSheetImage(spec.atkSheet)) ? spec.atkSheet : spec.sheet;
    const bakedAtk = getBakedFrame(atkSheet, spec.atk[0], spec.atk[1], spec.filter || '', isHit ? 'hit' : biomeLight.rim);
    if (!bakedIdle) return false;

    const waddle = Math.sin(g.bobPhase || t * 5.2);
    const swing = lunging ? Math.sin(Math.min(1, g.lungeTimer / 0.24) * Math.PI) : 0;
    const turnPct = Math.max(0, Math.min(1, (g.turnSquash || 0) / 0.10));
    const turnScaleX = turnPct > 0 ? 1 - Math.sin(turnPct * Math.PI) * 0.42 : 1;

    ctx.save();
    drawCastSilhouetteShadow(ctx, lunging ? atkSheet : spec.sheet, lunging ? spec.atk[0] : spec.idle[0], lunging ? spec.atk[1] : spec.idle[1], spec.size, spec.size, g.y || 0, 0.36);
    if (biomeLight.reflective) {
      drawActorFloorReflection(ctx, bakedIdle, spec.size, spec.size, t, g.y || 0, biomeLight.reflAlpha);
    }
    ctx.translate(0, spec.hover ? -6 + Math.sin(t * 4.4) * 5 : 2);
    if (turnScaleX !== 1) ctx.scale(turnScaleX, 1 + (1 - turnScaleX) * 0.12);
    drawActorGroundAura(ctx, spec.accent, spec.size * 0.44, 11, 0.22);

    if (spec.back) {
      drawModelAttachmentBack(ctx, spec.back, spec.accent, t, spec.size, lunging);
    }

    if (lunging) {
      const ghostBaked = getBakedFrame(atkSheet, spec.atk[0], spec.atk[1], spec.filter || '', 'ghost_gold');
      if (ghostBaked) {
        for (let gi = 2; gi >= 1; gi--) {
          ctx.save();
          ctx.globalAlpha = 0.17 * (3 - gi);
          ctx.translate(-gi * 10, 0);
          ctx.drawImage(ghostBaked.src, ghostBaked.sx, ghostBaked.sy, ghostBaked.sw, ghostBaked.sh, -spec.size / 2, -spec.size + 5, spec.size, spec.size);
          ctx.restore();
        }
      }
      ctx.rotate(swing * 0.14);
    }

    drawCrossfadedSpineMesh(ctx, bakedIdle, bakedAtk, poseBlend, spec.size, spec.size, {
      slices: 24,
      leanTop: lunging ? 6.8 : waddle * 2.8,
      hipSway: waddle * 1.8,
      breathScale: Math.abs(waddle) * 0.040,
      bobScale: -Math.abs(waddle) * 2.2,
      waveAmpX: spec.wave ? 3.2 : 0,
      waveAmpY: spec.wave ? 1.4 : 0,
      wavePhase: t * 5.8,
      wingFlap: Boolean(spec.wingFlap),
      wingPhase: t * (lunging ? 13.5 : 9.5),
      wingAmp: 9.5,
      strideLegs: Boolean(spec.strideLegs && !lunging && Math.abs(waddle) > 0.15),
      stride: waddle,
      speedFactor: 0.65,
    });

    if (spec.front) {
      drawModelAttachmentFront(ctx, spec.front, spec.accent, t, spec.size);
    }
    if (spec.prop === 'tea_steam') {
      const stY = -76 - ((t * 16) % 16);
      ctx.globalAlpha = Math.max(0, 1 - ((t * 16) % 16) / 16) * 0.75;
      ctx.fillStyle = '#fffdf5';
      ctx.beginPath(); ctx.arc(-4 + Math.sin(t * 5) * 3.5, stY, 4.2, 0, Math.PI * 2); ctx.fill();
    } else if (spec.prop === 'music_notes') {
      ctx.fillStyle = '#ffe066';
      ctx.font = 'bold 12px serif';
      const ny = -spec.size * 0.75 - ((t * 18) % 18);
      ctx.globalAlpha = Math.max(0, 1 - ((t * 18) % 18) / 18) * 0.85;
      ctx.fillText('♪', 14 + Math.sin(t * 5) * 5, ny);
    }
    // Signature Bespoke Attack VFX for all 8 Story Guests when lunging!
    if (lunging) {
      ctx.save();
      const gp = Math.max(0.2, Math.min(1, g.poseBlend || swing || 0.7));
      ctx.globalAlpha = 0.86 * gp;
      if (g.id === 'peddler_pip') {
        ctx.strokeStyle = '#ff6b35'; ctx.lineWidth = 4.5;
        ctx.beginPath(); ctx.arc(28, -46, 22 * gp + 8, -1.0, 0.8); ctx.stroke();
      } else if (g.id === 'baron_ribbit') {
        ctx.strokeStyle = '#51cf66'; ctx.lineWidth = 5;
        ctx.beginPath(); ctx.moveTo(14, -42); ctx.lineTo(56, -44); ctx.stroke();
        ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2; ctx.stroke();
      } else if (g.id === 'pippin') {
        ctx.strokeStyle = '#ffe066'; ctx.lineWidth = 2.6;
        ctx.beginPath(); ctx.arc(32, -48, 14 + gp * 16, 0, Math.PI * 2); ctx.stroke();
      } else if (g.id === 'prof_cogsworth') {
        ctx.strokeStyle = '#ffd43b'; ctx.lineWidth = 3.5;
        ctx.beginPath(); ctx.moveTo(18, -46); ctx.lineTo(54, -46); ctx.stroke();
      } else if (g.id === 'captain_dune') {
        ctx.strokeStyle = '#f4a261'; ctx.lineWidth = 7;
        ctx.beginPath(); ctx.arc(16, -46, 36, -1.2, 0.9); ctx.stroke();
      } else if (g.id === 'sister_prism') {
        ctx.strokeStyle = '#a5f3fc'; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.arc(36, -48, 18 + gp * 10, 0, Math.PI * 2); ctx.stroke();
      } else if (g.id === 'first_mate_bones') {
        ctx.strokeStyle = '#63e6be'; ctx.lineWidth = 6.5;
        ctx.beginPath(); ctx.arc(18, -46, 36, -1.1, 0.85); ctx.stroke();
      } else if (g.id === 'sir_kettleton') {
        const sg = ctx.createLinearGradient(14, -46, 62, -46);
        sg.addColorStop(0, 'rgba(255,255,255,0.92)'); sg.addColorStop(1, 'rgba(114,239,221,0)');
        ctx.fillStyle = sg;
        ctx.beginPath(); ctx.moveTo(14, -46); ctx.lineTo(62, -62); ctx.lineTo(62, -30); ctx.closePath(); ctx.fill();
      }
      ctx.restore();
      drawAnimeGlint(ctx, spec.size * 0.36, -spec.size * 0.48, 13, spec.accent, t * 12);
    }
    ctx.restore();
    return true;
  }

  function getEnemySpec(e) {
    if (!e) return null;
    if (e.isDummy) return ENEMY_SHEET_MAP.straw_dummy;
    // Phase 2/3 Awakened Monumental Boss Metamorphosis!
    if (e.isBoss && (e.phase || 1) >= 2 && BOSS_AWAKENED_MAP[e.type]) {
      const aw = BOSS_AWAKENED_MAP[e.type];
      if (getSheetImage(aw.sheet)) return aw;
    }
    if (ENEMY_SHEET_MAP[e.type]) return ENEMY_SHEET_MAP[e.type];
    if (e.isSuperboss) return ENEMY_SHEET_MAP.jumi_guardian;
    if (e.isFinale || e.isFinalBoss) return ENEMY_SHEET_MAP.arch_dragon_aurelion;
    if (e.isBoss) return ENEMY_SHEET_MAP.lord_brambelot;
    return ENEMY_SHEET_MAP.bramble_slime;
  }

  function drawEnemySprite(ctx, e, t, isHit, isChill, isWindup, isLunge, combat) {
    const spec = getEnemySpec(e);
    if (!spec) return false;
    const arch = ARCHETYPE_ANIM[spec.arch] || ARCHETYPE_ANIM.heavy;
    const attach = MODEL_ATTACHMENTS[e.type] || null;
    const biomeLight = getBiomeLightingProfile(combat);
    const isStun = e.state === 'stun';
    const isBroken = (e.breakTimer || 0) > 0 || (e.guardBrokenTimer || 0) > 0;
    const isBurn = (e.burnTimer || 0) > 0;
    const isPhase3 = Boolean(e.isBoss && (e.phase || 1) >= 3);
    const isEnraged = Boolean(e.isBoss && (e.phase || 1) >= 2);
    const overlayMode = isHit
      ? 'hit'
      : isChill
        ? 'chill'
        : isBroken
          ? 'break_vuln'
          : isPhase3
            ? 'void_shimmer'
            : isBurn
              ? 'burn_ember'
              : isEnraged
                ? 'enrage_fire'
                : biomeLight.rim;
    const bakedIdle = getBakedFrame(spec.sheet, spec.idle[0], spec.idle[1], spec.filter || '', overlayMode);
    const bakedAtk = getBakedFrame(spec.sheet, spec.atk[0], spec.atk[1], spec.filter || '', overlayMode);
    if (!bakedIdle) return false;

    // Smooth Spawn Materialization (Boss Skyward Descent Slam + Mana Summon Ring on ground!)
    const spawnRem = Math.max(0, e.spawnAnim || 0);
    const spawnProg = spawnRem > 0 ? Math.max(0, Math.min(1, 1 - spawnRem / 0.42)) : 1;
    const spawnScale = spawnProg < 1
      ? (0.28 + 0.72 * Math.sin(spawnProg * Math.PI * 0.65) / Math.sin(Math.PI * 0.65))
      : 1;
    const bossDropY = (e.isBoss && spawnProg < 1) ? -Math.pow(1 - spawnProg, 2) * 145 : 0;
    if (spawnProg < 1) {
      ctx.save();
      const sCol = (ELEMENT_MOTE_COLORS[e.element || 'light'] || ELEMENT_MOTE_COLORS.light)[0];
      ctx.globalAlpha = (1 - spawnProg) * 0.75;
      ctx.strokeStyle = sCol;
      ctx.lineWidth = e.isBoss ? 3.8 : 2.2;
      ctx.beginPath();
      ctx.ellipse(0, 4, spec.size * (0.24 + spawnProg * 0.36), spec.size * (0.08 + spawnProg * 0.12), 0, 0, Math.PI * 2);
      ctx.stroke();
      const pillarG = ctx.createLinearGradient(0, -spec.size, 0, 4);
      pillarG.addColorStop(0, 'rgba(255,255,255,0)');
      pillarG.addColorStop(1, sCol);
      ctx.fillStyle = pillarG;
      ctx.globalAlpha = (1 - spawnProg) * 0.35;
      ctx.fillRect(-spec.size * 0.24, -spec.size, spec.size * 0.48, spec.size + 4);
      ctx.restore();
    }

    // Smooth crossfade morph blend (from combat_25d e.poseBlend or fallback)
    const fallbackBlend = (isLunge || e.state === 'channel_heal') ? 1.0 : isWindup ? 0.55 : 0.0;
    const poseBlend = typeof e.poseBlend === 'number' ? e.poseBlend : fallbackBlend;
    const speedFactor = typeof e.moveSpeedNorm === 'number' ? Math.min(1.35, Math.max(0.25, e.moveSpeedNorm)) : 0.85;
    const turnPct = Math.max(0, Math.min(1, (e.turnSquash || 0) / 0.11));
    const turnScaleX = turnPct > 0 ? 1 - Math.sin(turnPct * Math.PI) * 0.45 : 1;

    const stride = Math.sin(e.animPhase || 0);
    let hoverY = 0;
    let driftX = 0;
    if (spec.hover || arch.hoverAmp) {
      if (arch.wingLiftFreq) {
        // Asymmetric fast downstroke lift, buoyant float glide!
        const flap = Math.sin(t * arch.wingLiftFreq + (e.animPhase || 0) * 0.25);
        hoverY = (arch.hoverBase || -8) - Math.pow(Math.max(0, flap), 1.6) * (arch.hoverAmp || 8) + Math.sin(t * 3.1) * 2.2;
      } else if (arch.figureEight) {
        hoverY = (arch.hoverBase || -8) + Math.sin(t * 3.2 + (e.animPhase || 0) * 0.2) * (arch.hoverAmp || 6.5);
        driftX = Math.sin(t * 1.6 + (e.animPhase || 0) * 0.1) * 4.5;
      } else {
        hoverY = -7 + Math.sin(t * 4.2 + (e.animPhase || 0) * 0.25) * 6.5;
      }
    }
    const walkBob = (!spec.hover && !isLunge && !isStun)
      ? -Math.abs(stride) * (arch.strideBob || 6.0) * speedFactor
      : 0;

    // Pose-Matched Cast Silhouette Shadow + Elemental Ground-Bounce + Planar Floor Mirror Reflections!
    const elCols = ELEMENT_MOTE_COLORS[e.element || 'light'] || ELEMENT_MOTE_COLORS.light;
    if (!e.isDummy && spawnProg >= 0.75) {
      drawCastSilhouetteShadow(ctx, spec.sheet, isLunge ? spec.atk[0] : spec.idle[0], isLunge ? spec.atk[1] : spec.idle[1], spec.size, spec.size, (e.y || 0) - hoverY, 0.40);
    }
    if (biomeLight.reflective && !e.isDummy && spawnProg >= 0.8) {
      drawActorFloorReflection(ctx, bakedIdle, spec.size, spec.size, t, (e.y || 0) - hoverY, biomeLight.reflAlpha * (e.isBoss ? 1.15 : 0.85));
    }
    if (e.isBoss || e.isElite || spec.hover || spec.arch === 'caster') {
      drawActorGroundAura(ctx, elCols[0], spec.size * 0.46, spec.size * 0.14, e.isBoss ? 0.30 : 0.20);
    }

    // Semi-Final & Grand Final Boss Rotating Floor Magic Circle
    if (e.isBoss) {
      drawBossTierFloorCircle(ctx, e, t, spec.size);
    }

    // Aerodynamic Wingbeat Ground Downwash Ring beneath hovering winged Flyers & Dragons!
    if (spec.wingFlap && !isHit && !isStun) {
      const wfRate = isWindup ? 12.5 : isLunge ? 14.0 : e.isBoss ? 5.6 : 7.8;
      const wfCycle = ((t * wfRate + (e.animPhase || 0) * 0.25) / (Math.PI * 2)) % 1;
      const downwash = Math.max(0, 1 - wfCycle * 1.45);
      if (downwash > 0.05) {
        ctx.save();
        ctx.globalAlpha = downwash * (e.isBoss ? 0.36 : 0.24);
        ctx.strokeStyle = elCols[0];
        ctx.lineWidth = e.isBoss ? 2.4 : 1.6;
        const dwR = spec.size * (0.22 + (1 - downwash) * 0.38);
        ctx.beginPath();
        ctx.ellipse(0, 5, dwR, dwR * 0.28, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
    }

    // Windup Directional Danger Cone + Element-Bespoke Telegraph Aura + Converging Energy Charge Particles!
    if (isWindup) {
      drawElementalTelegraphAura(ctx, e.element || 'light', t, spec.size, e.windupProg || 0.5);
      ctx.save();
      const wp = 0.55 + Math.sin(t * 22) * 0.35;
      const coneLen = e.isBoss ? 118 : 74;
      const coneGrad = ctx.createLinearGradient(0, 0, coneLen, 0);
      coneGrad.addColorStop(0, `rgba(255, 77, 109, ${(0.45 * wp).toFixed(2)})`);
      coneGrad.addColorStop(1, 'rgba(255, 77, 109, 0)');
      ctx.fillStyle = coneGrad;
      ctx.beginPath();
      ctx.moveTo(0, 2); ctx.lineTo(coneLen, -20); ctx.lineTo(coneLen, 24); ctx.closePath();
      ctx.fill();
      // Converging charge energy sparks pulled into the enemy!
      const cCol = e.isBoss ? '#ffe066' : '#ff6b8b';
      for (let ci = 0; ci < (e.isBoss ? 6 : 4); ci++) {
        const prog = ((t * 2.8 + ci * 0.22) % 1);
        const rad = (1 - prog) * (spec.size * 0.55);
        const ang = ci * 1.45 + t * 3.5;
        ctx.globalAlpha = prog * 0.85;
        ctx.fillStyle = cCol;
        ctx.beginPath();
        ctx.arc(Math.cos(ang) * rad, -spec.size * 0.46 + Math.sin(ang) * rad * 0.65, 2.8, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    ctx.save();
    // Elastic Hit-Impact Squash Spring + micro-vibration on impact!
    const lowHp = !e.isDummy && e.maxHp > 0 && (e.hp / e.maxHp) < 0.35;
    const impMax = e.impactHeavy ? 0.22 : 0.14;
    const impPct = Math.max(0, Math.min(1, (e.impactSquash || 0) / impMax));
    const impBounce = impPct > 0 ? Math.sin(impPct * Math.PI) * (e.impactHeavy ? 0.22 : 0.13) : 0;
    const hitStopJitter = (combat && (combat.hitstop || 0) > 0 && isHit) ? Math.sin(t * 140) * 3.2 : 0;
    const hitShakeX = hitStopJitter + (isHit
      ? Math.sin(t * 72) * (e.isBoss ? 2.6 : 3.5)
      : isChill
        ? Math.sin(t * 42) * 1.1
        : (lowHp && !e.isBoss ? Math.sin(t * 28) * 0.8 : 0));
    const windupProg = isWindup ? Math.max(0, Math.min(1, e.windupProg || 0.5)) : 0;
    const windupCoilX = isWindup ? -(e.isBoss ? 8.5 : 5.5) * windupProg : 0;
    ctx.translate(driftX + hitShakeX + windupCoilX, hoverY + walkBob + bossDropY + (isWindup ? windupProg * 4.2 : 0));
    const combSx = turnScaleX * (1 + impBounce + (isWindup ? windupProg * 0.07 : 0)) * spawnScale;
    const combSy = (1 + (1 - turnScaleX) * 0.14) * (1 - impBounce * 0.72 - (isWindup ? windupProg * 0.06 : 0)) * (spawnProg < 1 ? (1.28 - spawnProg * 0.28) : 1);
    if (spawnProg < 1) ctx.globalAlpha *= Math.min(1, spawnProg * 1.4);
    if (combSx !== 1 || combSy !== 1) ctx.scale(combSx, combSy);
    // Damped Spring-Pendulum Wobble for Hand-Painted Sir Strawsworth Dojo Dummy!
    if (e.isDummy && Math.abs(e.dummyAngle || 0) > 0.002) {
      ctx.rotate(e.dummyAngle);
    }
    // Active Lunge Anime Motion-Shear Skew (snappy forward strike momentum!)
    if (isLunge && !e.isDummy) {
      ctx.transform(1, 0, -(e.isBoss ? 0.10 : 0.14), 1, 0, 0);
    }
    // Air-Juggle Tumble Rotation for airborne non-boss enemies!
    if (!e.isBoss && !e.isDummy && (e.y || 0) > 10) {
      const airSpin = (e.airTumble || 0) || Math.max(-0.55, Math.min(0.55, -(e.vy || 0) * 0.0018));
      ctx.translate(0, -spec.size * 0.45);
      ctx.rotate(airSpin);
      ctx.translate(0, spec.size * 0.45);
    }
    // Directional Hit-Reaction Knockback Tilt (leans smoothly away from exact strike vector!)
    const hitRec = Math.max(0, e.hitRecoil || 0);
    if (hitRec > 0.02 && !e.isDummy) {
      const localImpactDir = (e.hitDir || 1) * (e.facing || -1);
      ctx.rotate(localImpactDir * hitRec * (e.isBoss ? 0.10 : 0.22));
    }

    // Ambient Elemental Aura Motes drifting gently around bosses & elemental foes!
    if (e.isBoss || e.isElite || spec.hover) {
      drawAmbientElementMotes(ctx, t, e.element || 'light', spec.size, e.isBoss ? 8 : 3, (e.x || 0) * 0.01);
    }

    // Back-layer bespoke variant model attachment + True 3D Volumetric Back-Hemisphere Boss Phase / Elite Ring + Wingtip Vortexes!
    if (attach && attach.back) {
      drawModelAttachmentBack(ctx, attach.back, attach.color, t, spec.size, isLunge);
    }
    if (e.isElite && !e.isBoss) {
      drawVolumetricOrbit(ctx, 'back', -spec.size * 0.48, spec.size * 0.46, spec.size * 0.14, 0.12, 3, t * 2.8, '#ffe066', 3.6, true);
    }
    if (spec.wingFlap && (isLunge || isWindup)) {
      drawWingtipVortexes(ctx, t, spec.size, elCols[0], isLunge ? 0.85 : 0.50);
    }
    if (e.isBoss && (e.phase || 1) >= 2) {
      const orbCol = e.phase >= 3 ? '#ffe066' : elCols[0];
      drawVolumetricOrbit(ctx, 'back', -spec.size * 0.48, spec.size * 0.50, spec.size * 0.16, -0.22, e.phase >= 3 ? 6 : 4, t * 2.4, orbCol, 5.0, true);
    }
    // Arcade-Readable Expanding Danger Telegraph Silhouette Pulse in final 35% of windup!
    if (isWindup && windupProg > 0.62 && !e.isDummy) {
      const dProg = (windupProg - 0.62) / 0.38;
      const dGhost = getBakedFrame(spec.sheet, spec.atk[0], spec.atk[1], spec.filter || '', e.isBoss ? 'ghost_gold' : 'ghost_crimson');
      if (dGhost) {
        const dScale = 1 + dProg * 0.24;
        ctx.save();
        ctx.globalAlpha = (1 - dProg) * 0.52;
        ctx.translate(0, -spec.size * 0.46);
        ctx.scale(dScale, dScale);
        ctx.translate(0, spec.size * 0.46);
        ctx.drawImage(dGhost.src, dGhost.sx, dGhost.sy, dGhost.sw, dGhost.sh, -spec.size / 2, -spec.size + 5, spec.size, spec.size);
        ctx.restore();
      }
    }
    // Caster Rising Concentric Rune Rings while channeling or casting!
    if ((e.state === 'channel_heal' || (spec.arch === 'caster' && isWindup)) && !e.isDummy) {
      ctx.save();
      for (let ri = 0; ri < 3; ri++) {
        const rp = (t * 1.4 + ri * 0.33) % 1;
        ctx.globalAlpha = Math.sin(rp * Math.PI) * 0.72;
        ctx.strokeStyle = elCols[0];
        ctx.lineWidth = 2.0;
        ctx.beginPath();
        ctx.ellipse(0, -rp * spec.size * 0.85, spec.size * (0.34 - rp * 0.12), spec.size * 0.10, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();
    }

    // 3-Ghost Painted Motion-Blur Lunge Trail behind attacking enemies & bosses!
    if (isLunge) {
      const ghostKey = (e.isFinalBoss || e.isFinale) ? 'ghost_gold' : 'ghost_crimson';
      const ghostBaked = getBakedFrame(spec.sheet, spec.atk[0], spec.atk[1], spec.filter || '', ghostKey);
      if (ghostBaked) {
        for (let gi = 3; gi >= 1; gi--) {
          ctx.save();
          ctx.globalAlpha = 0.17 * (4 - gi);
          ctx.translate(-gi * (e.isBoss ? 18 : 13), 0);
          ctx.transform(1, 0, -0.15, 1, 0, 0);
          ctx.drawImage(ghostBaked.src, ghostBaked.sx, ghostBaked.sy, ghostBaked.sw, ghostBaked.sh, -spec.size / 2, -spec.size + 5, spec.size, spec.size);
          ctx.restore();
        }
      }
    }

    // Chromatic Prismatic Hit-Stop Split Echo on Crits, Heavy Slams & Boss Breaks!
    if (isHit && (e.impactHeavy || (e.hitRecoil || 0) > 0.72) && !e.isDummy) {
      const splitDist = e.isBoss ? 7.5 : 5.5;
      const gCyan = getBakedFrame(spec.sheet, spec.idle[0], spec.idle[1], spec.filter || '', 'ghost_prism');
      const gGold = getBakedFrame(spec.sheet, spec.idle[0], spec.idle[1], spec.filter || '', 'ghost_gold');
      if (gCyan && gGold) {
        ctx.save();
        ctx.globalAlpha = 0.44;
        ctx.drawImage(gCyan.src, gCyan.sx, gCyan.sy, gCyan.sw, gCyan.sh, -spec.size / 2 - splitDist, -spec.size + 5, spec.size, spec.size);
        ctx.drawImage(gGold.src, gGold.sx, gGold.sy, gGold.sw, gGold.sh, -spec.size / 2 + splitDist, -spec.size + 5, spec.size, spec.size);
        ctx.restore();
      }
    }

    // Dramatic Boss Phase 2/3 Metamorphosis Transformation Burst & Scale Surge!
    const pTrans = Math.max(0, e.phaseTransformTimer || 0);
    if (e.isBoss && pTrans > 0) {
      const tp = Math.min(1, pTrans / 0.65);
      const pulse = Math.sin(tp * Math.PI);
      ctx.save();
      ctx.globalAlpha = pulse * 0.72;
      const pg = ctx.createRadialGradient(0, -spec.size * 0.48, 12, 0, -spec.size * 0.48, spec.size * (0.55 + (1 - tp) * 0.45));
      pg.addColorStop(0, '#ffffff');
      pg.addColorStop(0.45, e.phase >= 3 ? '#ffe066' : '#72efdd');
      pg.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = pg;
      ctx.beginPath();
      ctx.arc(0, -spec.size * 0.48, spec.size * (0.55 + (1 - tp) * 0.45), 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      const surge = 1 + pulse * 0.16;
      ctx.scale(surge, surge);
    }

    // Boss Phase 2 Elemental Vortex Corona & Phase 3 Celestial Double-Halo + Star Runes!
    if (e.isBoss && (e.phase >= 2 || e.isFinalBoss || e.isSemiFinal)) {
      ctx.save();
      ctx.globalAlpha = (e.phase >= 2 ? 0.36 : 0.22) + Math.sin(t * 6.5) * 0.10;
      const g = ctx.createRadialGradient(0, -spec.size * 0.45, 10, 0, -spec.size * 0.45, spec.size * 0.62);
      const auraCol = e.phase >= 3 ? '#ffe066' : e.isFinalBoss ? '#c77dff' : e.isSemiFinal ? '#ff6b35' : (e.accent || '#ff4d6d');
      g.addColorStop(0, auraCol);
      g.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(0, -spec.size * 0.45, spec.size * 0.62, 0, Math.PI * 2);
      ctx.fill();
      if (e.phase >= 2) {
        ctx.strokeStyle = auraCol;
        ctx.lineWidth = e.phase >= 3 ? 3.0 : 2.2;
        ctx.setLineDash([10, 6]);
        ctx.beginPath();
        ctx.arc(0, -spec.size * 0.48, spec.size * 0.48, t * 2.2, t * 2.2 + Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
      }
      if (e.phase >= 3) {
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2.0;
        ctx.beginPath();
        ctx.arc(0, -spec.size * 0.48, spec.size * 0.56, -t * 1.8, -t * 1.8 + Math.PI * 1.65);
        ctx.stroke();
        for (let si = 0; si < 4; si++) {
          const sa = t * 2.4 + (si * Math.PI) / 2;
          drawAnimeGlint(ctx, Math.cos(sa) * spec.size * 0.54, -spec.size * 0.48 + Math.sin(sa) * spec.size * 0.54, 10, '#ffe066', sa);
        }
      }
      ctx.restore();
    }

    // Compute 24-Slice Ultra-Fluid Spine-Deformation parameters tailored to this creature's Archetype (+ Low-HP Panting!)
    const pantRate = lowHp ? 1.75 : 1.0;
    const breath = Math.sin(t * arch.breathFreq * pantRate + (e.animPhase || 0) * 0.25);
    const rig = {
      slices: 24,
      leanTop: (Math.max(-6, Math.min(6, (e.velLean || 0) * (e.facing || -1)))) + (isStun
        ? Math.sin(t * 13) * 7.0
        : isWindup
          ? (e.isBoss ? -12 : -8.0)
          : isLunge
            ? (e.isBoss ? 15 : 10.0)
            : isHit
              ? -9.0
              : stride * (arch.strideSway || 2.8) * speedFactor),
      hipSway: !spec.hover ? -stride * (arch.strideSway || 2.4) * 0.65 * speedFactor : Math.sin(t * 3.1) * 1.8,
      breathScale: isWindup ? 0.080 : isLunge ? -0.05 : breath * arch.breathAmp * (lowHp ? 1.45 : 1.0),
      headLag: isWindup ? -7.0 : isLunge ? 7.5 : Math.sin((e.animPhase || 0) - 0.9) * 2.6,
      bobScale: breath * (e.isBoss ? 2.6 : 1.7),
      jellyAmp: arch.jellyAmp || 0,
      jellyPhase: t * (arch.jellyFreq || 7.0) + (e.animPhase || 0) * 0.35,
      waveAmpX: (spec.wave || arch.waveAmpX) && !isHit ? (isLunge ? (arch.waveAmpX || 3.8) * 1.38 : (arch.waveAmpX || 3.4)) : 0,
      waveAmpY: (spec.wave || arch.waveAmpY) && !isHit ? (arch.waveAmpY || 1.4) : 0,
      wavePhase: t * (isWindup ? (arch.waveFreq || 5.4) * 1.6 : (arch.waveFreq || 5.4)) + (e.animPhase || 0) * 0.18,
      biaxialWingSpine: Boolean(spec.wingFlap && !isHit && !isStun),
      wingFlap: Boolean(spec.wingFlap && !isHit && !isStun),
      wingPhase: t * (isWindup ? 12.5 : isLunge ? 14.0 : e.isBoss ? 5.6 : 7.8) + (e.animPhase || 0) * 0.25,
      wingAmp: e.isBoss ? 14.5 : 10.5,
      serpentCoil: Boolean(spec.arch === 'serpent' && !isHit && !isStun),
      coilTension: isWindup ? -(0.45 + windupProg * 0.65) : isLunge ? 1.0 : 0,
      slimeJelly: Boolean(spec.arch === 'slime' && !isHit),
      strideLegs: Boolean(spec.strideLegs && !isHit && !isStun && !isWindup && !isLunge),
      stride,
      speedFactor,
    };

    ctx.save();
    if (arch.gallopPitch && !isStun && !isWindup && !isLunge) {
      ctx.rotate(Math.cos(e.animPhase || 0) * arch.gallopPitch * speedFactor);
    }
    drawCrossfadedSpineMesh(ctx, bakedIdle, bakedAtk, poseBlend, spec.size, spec.size, rig);
    ctx.restore();

    // Live Status-Anchored Body VFX + True 3D Front-Hemisphere Boss/Elite Orbits + Elite Diadem + Guard-Break Shards + Low-HP Sweat!
    drawActorStatusVfx(ctx, e, t, spec.size);
    if (e.isElite && !e.isBoss) {
      drawVolumetricOrbit(ctx, 'front', -spec.size * 0.48, spec.size * 0.46, spec.size * 0.14, 0.12, 3, t * 2.8, '#fff3bf', 3.6, true);
      drawEliteDiadem(ctx, t, -spec.size * 0.94, spec.size);
    }
    if (e.isBoss && (e.phase || 1) >= 2) {
      const orbCol = e.phase >= 3 ? '#ffe066' : elCols[0];
      drawVolumetricOrbit(ctx, 'front', -spec.size * 0.48, spec.size * 0.50, spec.size * 0.16, -0.22, e.phase >= 3 ? 6 : 4, t * 2.4, orbCol, 5.0, true);
    }
    if (e.isBoss && (e.breakTimer || 0) > 0) {
      drawBreakShards(ctx, t, spec.size);
    }
    if (lowHp && !e.isBoss && !e.isDummy && !isHit) {
      const swProg = (t * 1.8 + (e.x || 0) * 0.01) % 1;
      ctx.save();
      ctx.globalAlpha = Math.sin(swProg * Math.PI) * 0.82;
      ctx.fillStyle = '#a5f3fc';
      ctx.beginPath();
      ctx.arc(spec.size * 0.22, -spec.size * 0.72 + swProg * 14, 2.6, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Periodic Metallic Specular Armor Sheen Sweep across armored knights, golems & titans!
    if (arch.armorSheen && !isHit) {
      drawArmorSpecularSheen(ctx, t, spec.size, (e.x || 0) * 0.003);
    }

    // Front-layer bespoke variant model attachment (orbiting fireballs, ice shards, soul lanterns, lightning, glowing eyes!)
    if (attach && attach.front) {
      drawModelAttachmentFront(ctx, attach.front, attach.color, t, spec.size);
    }

    // Orbiting 3D-Perspective Gold Stun Stars + Dizzy Spiral Emote when Stunned or Guard-Broken!
    if (isStun || (e.breakTimer || 0) > 0 || (e.guardBrokenTimer || 0) > 0) {
      drawStunStars(ctx, t, -spec.size * 0.88, spec.size * 0.24);
      drawActorEmote(ctx, 'dizzy_spiral', t, -spec.size * 0.98, '#ffe066');
    }
    // Phase 2/3 Awakened Boss Enrage Crown Flare Emote during windup!
    if (e.isBoss && (e.phase || 1) >= 2 && isWindup) {
      drawActorEmote(ctx, 'enrage_flare', t, -spec.size * 0.94, e.phase >= 3 ? '#ffe066' : '#ff4d6d');
    }

    // Windup Flashing 4-Point Anime Telegraph Glint Star + Boss Parry-Cue Danger Flash Line!
    if (isWindup) {
      const glintR = (e.isBoss ? 23 : 15) * (0.75 + Math.sin(t * 26) * 0.3);
      drawAnimeGlint(ctx, spec.size * 0.20, -spec.size * 0.54, glintR, e.isBoss ? '#ffe066' : '#ff4d6d', t * 6);
      if (e.isBoss && windupProg > 0.52) {
        const flashPct = (windupProg - 0.52) / 0.48;
        ctx.save();
        ctx.globalAlpha = Math.sin(flashPct * Math.PI) * 0.92;
        ctx.strokeStyle = '#fffef2';
        ctx.shadowColor = '#ff4d6d';
        ctx.shadowBlur = 12;
        ctx.lineWidth = 3.2;
        ctx.beginPath();
        ctx.moveTo(-spec.size * 0.45, -spec.size * 0.58);
        ctx.lineTo(spec.size * 0.58, -spec.size * 0.50);
        ctx.stroke();
        ctx.restore();
      }
    }

    // Hit-Impact 4-Point Anime Spark Cross + Elemental Counter-Weakness Diamond Resonance Burst!
    if (isHit) {
      drawAnimeGlint(ctx, -spec.size * 0.08, -spec.size * 0.46, e.isBoss ? 26 : 18, '#ffe066', t * 14);
    }
    if ((e.weaknessFlashTimer || 0) > 0) {
      drawWeaknessResonanceBurst(ctx, t, Math.min(1, e.weaknessFlashTimer / 0.36), spec.size, elCols[0]);
    }

    // Crisp double-layered lunge strike smear (or 20-Boss Family Signature Lunge VFX!)
    if (isLunge) {
      if (e.isBoss) {
        drawBossSignatureLungeVfx(ctx, e, t, spec.size);
      } else {
        ctx.save();
        ctx.globalAlpha = 0.74;
        ctx.strokeStyle = e.accent || '#ffe066';
        ctx.lineWidth = 5.6;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.arc(spec.size * 0.18, -spec.size * 0.45, spec.size * 0.36, -0.95, 0.85);
        ctx.stroke();
        ctx.strokeStyle = '#fffef2';
        ctx.lineWidth = 2.8;
        ctx.beginPath();
        ctx.arc(spec.size * 0.18, -spec.size * 0.45, spec.size * 0.38, -0.78, 0.68);
        ctx.stroke();
        ctx.restore();
      }
    }
    ctx.restore();
    return true;
  }

  /** 24-Slice Multi-Stage Mana-Ascension Death Dissolve into Rising Starlight Rings & Motes! */
  function drawDissolveSprite(ctx, ds) {
    if (!ds || !ds.type) return false;
    const spec = getEnemySpec({ type: ds.type, isBoss: ds.isBoss });
    if (!spec) return false;
    const pct = Math.max(0, Math.min(1, ds.life / Math.max(0.01, ds.maxLife)));
    const prog = 1 - pct;
    const baked = getBakedFrame(spec.sheet, spec.idle[0], spec.idle[1], spec.filter || '', prog > 0.20 ? 'ghost_gold' : 'hit');
    if (!baked) return false;
    ctx.save();
    ctx.translate(ds.x, ds.z - (ds.y || 0) - prog * (ds.isBoss ? 28 : 18));
    // Expanding golden-prismatic Mana Ascension Ring + Boss Skyward Light Pillar!
    ctx.save();
    if (ds.isBoss) {
      const pilG = ctx.createLinearGradient(0, -spec.size * 2.2, 0, 12);
      pilG.addColorStop(0, 'rgba(255, 240, 170, 0)');
      pilG.addColorStop(0.55, 'rgba(255, 224, 102, 0.34)');
      pilG.addColorStop(1, 'rgba(255, 255, 255, 0.65)');
      ctx.globalAlpha = pct * 0.90;
      ctx.fillStyle = pilG;
      const pilW = spec.size * (0.48 - prog * 0.22);
      ctx.fillRect(-pilW / 2, -spec.size * 2.2, pilW, spec.size * 2.2 + 12);
    }
    ctx.globalAlpha = pct * (ds.isBoss ? 0.85 : 0.65);
    ctx.strokeStyle = ds.isBoss ? '#ffe066' : '#72efdd';
    ctx.lineWidth = (ds.isBoss ? 4.2 : 2.6) * pct + 0.8;
    const ringR = spec.size * (0.20 + prog * (ds.isBoss ? 0.85 : 0.55));
    ctx.beginPath();
    ctx.ellipse(0, prog * 16, ringR, ringR * 0.32, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    ctx.save();
    ctx.scale((ds.facing || -1) * Math.max(0.14, 1 - prog * 0.58), 1 + prog * 0.90);
    ctx.globalAlpha = pct * 0.88;
    drawSmoothSpineMesh(ctx, baked, spec.size, spec.size, {
      slices: 24,
      waveAmpX: 6 + prog * 16,
      waveAmpY: 2.8,
      wavePhase: prog * 18,
    });
    ctx.restore();

    // Rising luminous Mana ascension motes & Boss celestial starburst!
    const moteCount = ds.isBoss ? 10 : 5;
    for (let mi = 0; mi < moteCount; mi++) {
      const ang = (mi / moteCount) * Math.PI * 2 + prog * 2.8;
      const mx = Math.cos(ang) * (spec.size * (0.14 + prog * 0.42));
      const my = -spec.size * 0.25 - prog * (spec.size * 0.72) + Math.sin(ang * 2) * 10;
      ctx.globalAlpha = pct * 0.92;
      ctx.fillStyle = mi % 2 === 0 ? '#ffffff' : (ds.isBoss ? '#ffe066' : '#72efdd');
      ctx.beginPath();
      ctx.arc(mx, my, (ds.isBoss ? 4.2 : 2.8) * pct + 0.8, 0, Math.PI * 2);
      ctx.fill();
    }
    if (ds.isBoss && prog < 0.65) {
      drawAnimeGlint(ctx, 0, -spec.size * 0.46, spec.size * 0.44 * (1 - prog * 1.2), '#ffe066', prog * 5);
    }
    ctx.restore();
    return true;
  }

  /** Hand-Painted 2.5D Arena Props, Treasure Chests & Loot Pickups (sheet_arena_props) */
  function drawArenaPropSprite(ctx, prop, t) {
    if (!prop) return false;
    const spec = ARENA_PROP_MAP[prop.kind] || ARENA_PROP_MAP.crystal_pillar;
    const baked = getBakedFrame(spec.sheet, spec.pos[0], spec.pos[1], '', 'rim_gold');
    if (!baked) return false;
    const time = t || 0;
    const sz = spec.size || 72;
    ctx.save();
    if (spec.flameFlicker) {
      drawSmoothSpineMesh(ctx, baked, sz, sz, {
        slices: 16,
        waveAmpX: 2.2,
        waveAmpY: 1.6,
        wavePhase: time * 11,
        breathScale: Math.sin(time * 9) * 0.04,
      });
    } else if (spec.bouncy) {
      drawSlimeJellyMesh(ctx, baked, sz, sz, {
        jellyAmp: 1.6,
        jellyPhase: time * 4.2 + (prop.x || 0) * 0.02,
      });
    } else {
      ctx.drawImage(baked.src, baked.sx, baked.sy, baked.sw, baked.sh, -sz / 2, -sz + 4, sz, sz);
      if (spec.shimmer) drawArmorSpecularSheen(ctx, time, sz, (prop.x || 0) * 0.01);
    }
    ctx.restore();
    return true;
  }

  function drawTreasureChestSprite(ctx, ch, t) {
    if (!ch) return false;
    const spec = ch.opened ? ARENA_PROP_MAP.chest_open : ARENA_PROP_MAP.chest_closed;
    const baked = getBakedFrame(spec.sheet, spec.pos[0], spec.pos[1], '', 'rim_gold');
    if (!baked) return false;
    const time = t || 0;
    const sz = spec.size || 68;
    ctx.save();
    if (!ch.opened) {
      const bounce = Math.sin(time * 4.5 + (ch.x || 0) * 0.03);
      drawSlimeJellyMesh(ctx, baked, sz, sz, { jellyAmp: 1.4, jellyPhase: time * 5.2, breathScale: bounce * 0.025 });
    } else {
      const popRem = Math.max(0, ch.openAnim || 0);
      const popPct = popRem > 0 ? Math.sin((popRem / 0.40) * Math.PI) : 0;
      if (popPct > 0.01) ctx.scale(1 + popPct * 0.22, 1 - popPct * 0.14);
      ctx.drawImage(baked.src, baked.sx, baked.sy, baked.sw, baked.sh, -sz / 2, -sz + 5, sz, sz);
      if (popPct > 0.05) {
        // Fountain of spinning golden coins & gem sparkles popping out!
        for (let ci = 0; ci < 5; ci++) {
          const p = 1 - popRem / 0.40;
          const cx = (ci - 2) * 10 * (0.4 + p);
          const cy = -sz * 0.55 - Math.sin(p * Math.PI) * (24 + (ci % 2) * 10);
          ctx.fillStyle = ci % 2 === 0 ? '#ffe066' : '#72efdd';
          ctx.beginPath(); ctx.arc(cx, cy, 3.2 * (1 - p * 0.4), 0, Math.PI * 2); ctx.fill();
        }
      }
      drawAnimeGlint(ctx, 4, -sz * 0.62, 10, '#ffe066', time * 5);
    }
    ctx.restore();
    return true;
  }

  function drawPickupSprite(ctx, kind, t, customSize) {
    const spec = ARENA_PROP_MAP[kind];
    if (!spec) return false;
    const baked = getBakedFrame(spec.sheet, spec.pos[0], spec.pos[1], '', 'rim_gold');
    if (!baked) return false;
    const time = t || 0;
    const sz = customSize || spec.size || 38;
    ctx.save();
    const pulse = 1 + Math.sin(time * 6.5) * 0.06;
    ctx.scale(pulse, pulse);
    ctx.drawImage(baked.src, baked.sx, baked.sy, baked.sw, baked.sh, -sz / 2, -sz / 2, sz, sz);
    ctx.restore();
    return true;
  }

  function getSpriteVisualHeight(e) {
    const spec = getEnemySpec(e);
    if (!spec) return null;
    return Math.round(spec.size * (e.isBoss ? 0.86 : 0.88));
  }

  const api = {
    SHEETS,
    ENEMY_SHEET_MAP,
    HERO_OUTFIT_FILTERS,
    HERO_OUTFIT_PALETTE_REMAP,
    HERO_OUTFIT_SHEET_MAP,
    BOSS_AWAKENED_MAP,
    ARENA_PROP_MAP,
    BIOME_LIGHTING,
    ARCHETYPE_ANIM,
    MODEL_ATTACHMENTS,
    PET_SHEET_MAP,
    STORY_GUEST_SHEET_MAP,
    MANA_SPIRIT_SHEET_MAP,
    getSheetImage,
    getBakedFrame,
    getBiomeLightingProfile,
    preloadAllSheets,
    drawSmoothSpineMesh,
    drawWingFlapMesh,
    drawBiaxialLive2DMesh,
    drawScissorStrideMesh,
    drawSerpentCoilMesh,
    drawSlimeJellyMesh,
    drawActorEmote,
    drawActorStatusVfx,
    drawActorFloorReflection,
    drawCastSilhouetteShadow,
    drawChargeVortex,
    drawElementalTelegraphAura,
    drawWingtipVortexes,
    drawBreakShards,
    drawEliteDiadem,
    drawVolumetricOrbit,
    drawHeroEquipmentAuras,
    drawHeroStyleAura,
    drawHeroPrismShield,
    drawWeaknessResonanceBurst,
    drawBossSignatureLungeVfx,
    drawCrossfadedSpineMesh,
    drawActorGroundAura,
    drawStunStars,
    drawArmorSpecularSheen,
    selectHeroFrame,
    selectHeroWeaponSheetFrame,
    selectHeroOutfitSheetFrame,
    selectPlayer2Frame,
    drawHeroSprite,
    drawHeroAfterimage,
    drawPlayer2Sprite,
    drawPetSprite,
    drawGolemSprite,
    drawStoryGuestSprite,
    drawManaSpiritSprite,
    drawEnemySprite,
    drawArenaPropSprite,
    drawTreasureChestSprite,
    drawPickupSprite,
    drawDissolveSprite,
    getEnemySpec,
    getSpriteVisualHeight,
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.LOM = root.LOM || {};
    root.LOM.SpritesSheets = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
