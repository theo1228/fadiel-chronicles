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
    sheet_hero:              { src: 'assets/sprites/hero_sheet.png',              cols: 4, rows: 2, fw: 192, fh: 192 },
    sheet_p2_lumi:           { src: 'assets/sprites/p2_lumi_sheet.png',           cols: 4, rows: 1, fw: 192, fh: 192 },
    sheet_pets_golem:        { src: 'assets/sprites/pets_golem_sheet.png',        cols: 4, rows: 1, fw: 176, fh: 176 },
    sheet_kettleton:         { src: 'assets/sprites/kettleton_sprite.png',         cols: 1, rows: 1, fw: 176, fh: 176 },
    sheet_enemies_forest:    { src: 'assets/sprites/enemies_forest_sheet.png',    cols: 4, rows: 2, fw: 176, fh: 176 },
    sheet_enemies_wilds:     { src: 'assets/sprites/enemies_wilds_sheet.png',     cols: 4, rows: 2, fw: 176, fh: 176 },
    sheet_enemies_martial:   { src: 'assets/sprites/enemies_martial_sheet.png',   cols: 4, rows: 2, fw: 176, fh: 176 },
    sheet_enemies_arcane:    { src: 'assets/sprites/enemies_arcane_sheet.png',    cols: 4, rows: 2, fw: 176, fh: 176 },
    sheet_bosses_knights:    { src: 'assets/sprites/bosses_knights_sheet.png',    cols: 4, rows: 2, fw: 240, fh: 240 },
    sheet_bosses_dragons:    { src: 'assets/sprites/bosses_dragons_sheet.png',    cols: 4, rows: 2, fw: 240, fh: 240 },
    sheet_bosses_abyss:      { src: 'assets/sprites/bosses_abyss_sheet.png',      cols: 4, rows: 2, fw: 240, fh: 240 },
    sheet_bosses_celestial:  { src: 'assets/sprites/bosses_celestial_sheet.png',  cols: 4, rows: 2, fw: 240, fh: 240 },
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
   * Bespoke Animated Model Attachments for color-variant enemies & bosses so every creature
   * has a distinct living silhouette & signature props!
   */
  const MODEL_ATTACHMENTS = {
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
    grand_lich_mordecai:        { back: 'rune_ring', front: 'soul_lanterns', color: '#63e6be' },
    abyssal_dragon_nyxar:       { back: 'eclipse_halo', front: 'crimson_eyes', color: '#cc5de8' },
    celestial_archon_seraphiel: { back: 'seraph_wings', front: 'lightning_arc', color: '#fff3bf' },
    mana_sovereign_radiance:    { back: 'sovereign_wheel', color: '#ffe066' },
  };

  // Complete 64-entity (all 44 non-dummy mobs + all 20 bosses) sprite sheet mapping!
  const ENEMY_SHEET_MAP = {
    // ---- Forest & Elemental Sheet ----
    bramble_slime:       { sheet: 'sheet_enemies_forest',  idle: [0, 0], atk: [1, 0], size: 88, arch: 'slime' },
    thorn_wisp_add:      { sheet: 'sheet_enemies_forest',  idle: [0, 0], atk: [1, 0], size: 64, hover: true, wave: true, arch: 'caster', filter: 'hue-rotate(30deg) brightness(1.12)' },
    cinder_imp:          { sheet: 'sheet_enemies_forest',  idle: [2, 0], atk: [3, 0], size: 92, hover: true, wave: true, arch: 'flyer' },
    marsh_wisp:          { sheet: 'sheet_enemies_forest',  idle: [0, 1], atk: [1, 1], size: 94, hover: true, wave: true, arch: 'caster' },
    frost_wisp:          { sheet: 'sheet_enemies_forest',  idle: [0, 1], atk: [1, 1], size: 92, hover: true, wave: true, arch: 'caster', filter: 'hue-rotate(-24deg) brightness(1.24) saturate(1.1)' },
    zephyr_sprite:       { sheet: 'sheet_enemies_forest',  idle: [2, 1], atk: [3, 1], size: 92, hover: true, wave: true, arch: 'flyer' },
    siren_spirit:        { sheet: 'sheet_enemies_forest',  idle: [2, 1], atk: [3, 1], size: 96, hover: true, wave: true, arch: 'caster', filter: 'hue-rotate(55deg) saturate(1.25)' },

    // ---- Wilderness Sheet ----
    sand_scorpion:       { sheet: 'sheet_enemies_wilds',   idle: [0, 0], atk: [1, 0], size: 94, arch: 'beast' },
    magma_beetle:        { sheet: 'sheet_enemies_wilds',   idle: [0, 0], atk: [1, 0], size: 96, arch: 'beast', filter: 'hue-rotate(-28deg) saturate(1.45) brightness(0.96)' },
    tide_crab:           { sheet: 'sheet_enemies_wilds',   idle: [0, 0], atk: [1, 0], size: 92, arch: 'beast', filter: 'hue-rotate(-18deg) saturate(1.3) brightness(1.06)' },
    glacial_yeti:        { sheet: 'sheet_enemies_wilds',   idle: [2, 0], atk: [3, 0], size: 112, arch: 'heavy' },
    root_guardian:       { sheet: 'sheet_enemies_wilds',   idle: [2, 0], atk: [3, 0], size: 114, arch: 'heavy', filter: 'hue-rotate(-105deg) saturate(1.45) brightness(0.84)' },
    golem_sentinel:      { sheet: 'sheet_enemies_wilds',   idle: [2, 0], atk: [3, 0], size: 112, arch: 'heavy', filter: 'sepia(0.55) saturate(1.2) brightness(0.92)' },
    bramble_stag:        { sheet: 'sheet_enemies_wilds',   idle: [0, 1], atk: [1, 1], size: 106, arch: 'beast' },
    mist_kelpie:         { sheet: 'sheet_enemies_wilds',   idle: [0, 1], atk: [1, 1], size: 106, wave: true, arch: 'beast', filter: 'hue-rotate(96deg) saturate(1.28) brightness(1.08)' },
    wind_harpy:          { sheet: 'sheet_enemies_wilds',   idle: [2, 1], atk: [3, 1], size: 102, hover: true, wave: true, arch: 'flyer' },
    clockwork_harpy:     { sheet: 'sheet_enemies_wilds',   idle: [2, 1], atk: [3, 1], size: 102, hover: true, wave: true, arch: 'flyer', filter: 'sepia(0.75) saturate(1.4) hue-rotate(-15deg)' },
    stone_gargoyle:      { sheet: 'sheet_enemies_wilds',   idle: [2, 1], atk: [3, 1], size: 106, hover: true, wave: true, arch: 'flyer', filter: 'hue-rotate(135deg) saturate(0.75) brightness(0.78)' },

    // ---- Martial & Magic Sheet ----
    aegis_knight:        { sheet: 'sheet_enemies_martial', idle: [0, 0], atk: [1, 0], size: 106, arch: 'heavy' },
    eclipse_warden:      { sheet: 'sheet_enemies_martial', idle: [0, 0], atk: [1, 0], size: 110, arch: 'heavy', filter: 'hue-rotate(68deg) saturate(1.35) brightness(0.76)' },
    norn_valkyrie:       { sheet: 'sheet_enemies_martial', idle: [0, 0], atk: [1, 0], size: 104, hover: true, arch: 'flyer', filter: 'hue-rotate(-78deg) saturate(1.18) brightness(1.08)' },
    tempest_valkyrie:    { sheet: 'sheet_enemies_martial', idle: [0, 0], atk: [1, 0], size: 106, hover: true, arch: 'flyer', filter: 'hue-rotate(-16deg) saturate(1.3) brightness(1.12)' },
    phantom_corsair:     { sheet: 'sheet_enemies_martial', idle: [2, 0], atk: [3, 0], size: 104, wave: true, arch: 'caster' },
    harbor_corsair:      { sheet: 'sheet_enemies_martial', idle: [2, 0], atk: [3, 0], size: 104, arch: 'heavy', filter: 'hue-rotate(165deg) saturate(1.15) brightness(1.02)' },
    ghost_sailor:        { sheet: 'sheet_enemies_martial', idle: [2, 0], atk: [3, 0], size: 104, hover: true, wave: true, arch: 'caster', filter: 'hue-rotate(78deg) brightness(1.12)' },
    chrono_phantom:      { sheet: 'sheet_enemies_martial', idle: [2, 0], atk: [3, 0], size: 104, hover: true, wave: true, arch: 'caster', filter: 'hue-rotate(-18deg) brightness(1.18) saturate(1.25)' },
    astral_mage:         { sheet: 'sheet_enemies_martial', idle: [0, 1], atk: [1, 1], size: 100, hover: true, arch: 'caster' },
    tower_pyromancer:    { sheet: 'sheet_enemies_martial', idle: [0, 1], atk: [1, 1], size: 100, arch: 'caster', filter: 'hue-rotate(95deg) saturate(1.45) brightness(1.02)' },
    dune_djinn:          { sheet: 'sheet_enemies_martial', idle: [0, 1], atk: [1, 1], size: 104, hover: true, wave: true, arch: 'caster', filter: 'hue-rotate(128deg) saturate(1.35) brightness(1.08)' },
    dryad_cleric:        { sheet: 'sheet_enemies_martial', idle: [2, 1], atk: [3, 1], size: 102, hover: true, wave: true, arch: 'caster' },
    astral_seraph:       { sheet: 'sheet_enemies_martial', idle: [2, 1], atk: [3, 1], size: 106, hover: true, wave: true, arch: 'flyer', filter: 'hue-rotate(-45deg) saturate(1.35) brightness(1.15)' },
    celestial_seraph:    { sheet: 'sheet_enemies_martial', idle: [2, 1], atk: [3, 1], size: 106, hover: true, wave: true, arch: 'flyer', filter: 'hue-rotate(165deg) saturate(1.3) brightness(1.10)' },
    mana_seraphim:       { sheet: 'sheet_enemies_martial', idle: [2, 1], atk: [3, 1], size: 108, hover: true, wave: true, arch: 'flyer', filter: 'hue-rotate(-65deg) saturate(1.4) brightness(1.18)' },

    // ---- Arcane, Construct, Drake & Serpent Sheet ----
    prism_golem:         { sheet: 'sheet_enemies_arcane',  idle: [0, 0], atk: [1, 0], size: 100, hover: true, arch: 'caster' },
    astral_golem:        { sheet: 'sheet_enemies_arcane',  idle: [0, 0], atk: [1, 0], size: 108, hover: true, arch: 'caster', filter: 'hue-rotate(76deg) saturate(1.4)' },
    abyssal_nautilus:    { sheet: 'sheet_enemies_arcane',  idle: [0, 0], atk: [1, 0], size: 104, hover: true, wave: true, arch: 'serpent', filter: 'hue-rotate(16deg) brightness(0.86) saturate(1.25)' },
    clockwork_doll:      { sheet: 'sheet_enemies_arcane',  idle: [2, 0], atk: [3, 0], size: 102, arch: 'heavy' },
    junkyard_golem:      { sheet: 'sheet_enemies_arcane',  idle: [2, 0], atk: [3, 0], size: 110, arch: 'heavy', filter: 'sepia(0.35) brightness(0.88) contrast(1.12)' },
    crater_drake:        { sheet: 'sheet_enemies_arcane',  idle: [0, 1], atk: [1, 1], size: 110, hover: true, wave: true, arch: 'flyer' },
    void_wyrmling:       { sheet: 'sheet_enemies_arcane',  idle: [0, 1], atk: [1, 1], size: 106, hover: true, wave: true, arch: 'flyer', filter: 'hue-rotate(-95deg) saturate(1.35) brightness(0.76)' },
    prismatic_hydra:     { sheet: 'sheet_enemies_arcane',  idle: [2, 1], atk: [3, 1], size: 114, wave: true, arch: 'serpent' },
    deepway_basilisk:    { sheet: 'sheet_enemies_arcane',  idle: [2, 1], atk: [3, 1], size: 110, wave: true, arch: 'serpent', filter: 'hue-rotate(-72deg) saturate(1.25) brightness(0.92)' },
    sand_wurm:           { sheet: 'sheet_enemies_arcane',  idle: [2, 1], atk: [3, 1], size: 110, wave: true, arch: 'serpent', filter: 'sepia(0.78) saturate(1.35) hue-rotate(-14deg)' },
    magma_leviathan:     { sheet: 'sheet_enemies_arcane',  idle: [2, 1], atk: [3, 1], size: 114, wave: true, arch: 'serpent', filter: 'hue-rotate(148deg) saturate(1.55) brightness(0.96)' },

    // ---- All 20 Monumental Hand-Painted Bosses! ----
    lord_brambelot:             { sheet: 'sheet_bosses_knights',   idle: [0, 0], atk: [1, 0], size: 168, arch: 'boss_titan' },
    jumi_guardian:              { sheet: 'sheet_bosses_knights',   idle: [2, 0], atk: [3, 0], size: 172, hover: true, wave: true, arch: 'boss_titan' },
    flame_abbot_ignis:          { sheet: 'sheet_bosses_knights',   idle: [0, 1], atk: [1, 1], size: 168, wave: true, arch: 'caster' },
    dread_lord_malakor:         { sheet: 'sheet_bosses_knights',   idle: [2, 1], atk: [3, 1], size: 176, hover: true, wave: true, arch: 'boss_titan' },
    grand_lich_mordecai:        { sheet: 'sheet_bosses_knights',   idle: [2, 1], atk: [3, 1], size: 176, hover: true, wave: true, arch: 'caster', filter: 'hue-rotate(28deg) brightness(1.08) saturate(1.3)' },

    arch_dragon_aurelion:       { sheet: 'sheet_bosses_dragons',   idle: [0, 0], atk: [1, 0], size: 188, hover: true, wave: true, arch: 'flyer' },
    crystal_wyrm_veloria:       { sheet: 'sheet_bosses_dragons',   idle: [2, 0], atk: [3, 0], size: 182, hover: true, wave: true, arch: 'flyer' },
    abyssal_dragon_nyxar:       { sheet: 'sheet_bosses_dragons',   idle: [2, 0], atk: [3, 0], size: 188, hover: true, wave: true, arch: 'flyer', filter: 'hue-rotate(96deg) brightness(0.68) saturate(1.45) contrast(1.18)' },
    world_eater_fenrir:         { sheet: 'sheet_bosses_dragons',   idle: [0, 1], atk: [1, 1], size: 172, arch: 'beast' },
    chrono_sphinx_aeon:         { sheet: 'sheet_bosses_dragons',   idle: [2, 1], atk: [3, 1], size: 176, wave: true, arch: 'beast' },

    abyssal_kraken_thalassa:    { sheet: 'sheet_bosses_abyss',     idle: [0, 0], atk: [1, 0], size: 182, hover: true, wave: true, arch: 'serpent' },
    leviathan_empress_scyla:    { sheet: 'sheet_bosses_abyss',     idle: [2, 0], atk: [3, 0], size: 178, wave: true, arch: 'serpent' },
    solar_colossus_helios:      { sheet: 'sheet_bosses_abyss',     idle: [0, 1], atk: [1, 1], size: 182, arch: 'boss_titan' },
    clockwork_god_aion:         { sheet: 'sheet_bosses_abyss',     idle: [2, 1], atk: [3, 1], size: 182, hover: true, arch: 'boss_titan' },

    seraphina_mana_avatar:      { sheet: 'sheet_bosses_celestial', idle: [0, 0], atk: [1, 0], size: 186, hover: true, wave: true, arch: 'caster' },
    celestial_archon_seraphiel: { sheet: 'sheet_bosses_celestial', idle: [0, 0], atk: [1, 0], size: 182, hover: true, wave: true, arch: 'flyer', filter: 'brightness(1.15) saturate(0.85) hue-rotate(-14deg)' },
    infinite_mana_emperor:      { sheet: 'sheet_bosses_celestial', idle: [2, 0], atk: [3, 0], size: 190, hover: true, wave: true, arch: 'boss_titan' },
    mana_sovereign_radiance:    { sheet: 'sheet_bosses_celestial', idle: [2, 0], atk: [3, 0], size: 180, hover: true, wave: true, arch: 'boss_titan', filter: 'hue-rotate(-18deg) brightness(1.18) saturate(1.25)' },
    eclipse_empress_nyx:        { sheet: 'sheet_bosses_celestial', idle: [0, 1], atk: [1, 1], size: 178, hover: true, wave: true, arch: 'caster' },
    mirror_phantom_noir:        { sheet: 'sheet_bosses_celestial', idle: [2, 1], atk: [3, 1], size: 168, arch: 'boss_titan' },
  };

  const _imgCache = new Map();
  const _bakedCache = new Map();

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
      if (variantFilter && typeof cctx.filter !== 'undefined') {
        cctx.filter = variantFilter;
      }
      cctx.drawImage(img, col * meta.fw, row * meta.fh, meta.fw, meta.fh, 0, 0, meta.fw, meta.fh);
      if (typeof cctx.filter !== 'undefined') cctx.filter = 'none';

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
      } else if (overlayMode === 'rim_gold') {
        // Warm sunlit Legend of Mana upper-left rim-highlight glaze
        cctx.globalCompositeOperation = 'source-atop';
        const rg = cctx.createLinearGradient(0, 0, meta.fw * 0.8, meta.fh);
        rg.addColorStop(0, 'rgba(255, 246, 200, 0.22)');
        rg.addColorStop(0.45, 'rgba(255, 235, 160, 0.04)');
        rg.addColorStop(1, 'rgba(42, 24, 16, 0.14)');
        cctx.fillStyle = rg;
        cctx.fillRect(0, 0, meta.fw, meta.fh);
      }
    }
    cached = { src: cv, sx: 0, sy: 0, sw: meta.fw, sh: meta.fh };
    _bakedCache.set(key, cached);
    return cached;
  }

  /**
   * 16-Slice Continuous Vanillaware Live2D Spine-Deformation Mesh!
   * Deforms the sprite along a smooth C^2 curve from grounded feet (u=0) to crown (u=1),
   * eliminating horizontal cut-line seams while delivering breathing chest swell, hip sway,
   * secondary head follow-through, elastic slime jiggle & traveling serpentine/wing waves!
   */
  function drawSmoothSpineMesh(ctx, baked, drawW, drawH, rig) {
    if (!baked) return false;
    const { src, sx, sy, sw, sh } = baked;
    const slices = (rig && rig.slices) || 16;
    const topY = -drawH + 5;
    const sliceS = sh / slices;
    const sliceD = drawH / slices;
    const ovS = sliceS * 0.22;
    const ovD = sliceD * 0.22;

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
      const bell = Math.sin(u * Math.PI); // 0 at feet & crown, 1 at torso center

      let dx = leanTop * u2 + hipSway * bell + headLag * (u2 * u);
      let dy = bobScale * u;
      let sxScale = 1 + breathScale * Math.pow(bell, 1.4);

      if (jellyAmp) {
        const jWave = Math.sin(jellyPhase - u * 4.4);
        sxScale += jWave * (jellyAmp * 0.018) * bell;
        dx += Math.cos(jellyPhase - u * 3.1) * jellyAmp * 0.45 * u;
      }
      if (waveAmpX || waveAmpY) {
        const wWeight = Math.pow(u, 0.55); // roots stay planted, upper body/wings/tails billow freely!
        const wAngle = wavePhase + (1 - u) * 3.8;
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

  /** Smooth Pose Crossfade through the 16-Slice Spine Mesh (eliminates jarring 2-frame snapping!) */
  function drawCrossfadedSpineMesh(ctx, bakedA, bakedB, blend, drawW, drawH, rig) {
    if (!bakedA && !bakedB) return false;
    const b = Math.max(0, Math.min(1, blend || 0));
    if (!bakedB || b <= 0.05) return drawSmoothSpineMesh(ctx, bakedA, drawW, drawH, rig);
    if (!bakedA || b >= 0.95) return drawSmoothSpineMesh(ctx, bakedB, drawW, drawH, rig);
    ctx.save();
    const baseAlpha = ctx.globalAlpha;
    ctx.globalAlpha = baseAlpha * (1 - b * 0.72);
    drawSmoothSpineMesh(ctx, bakedA, drawW, drawH, rig);
    ctx.globalAlpha = baseAlpha * b;
    drawSmoothSpineMesh(ctx, bakedB, drawW, drawH, rig);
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

  function selectHeroFrame(p, t) {
    const inAir = (p.y || 0) > 8;
    if (p.state === 'guard' || p.state === 'counter_stance' || p.state === 'hurt') return [3, 1];
    if (p.state === 'attack' || p.state === 'heavy' || p.state === 'special' || p.state === 'spin') {
      if (p.attackPhase === 'startup' || (p.chargeTime || 0) > 0.14) return [0, 1];
      const sv = p.slashVisual;
      const prog = sv && sv.maxTimer > 0 ? 1 - sv.timer / sv.maxTimer : 0.65;
      if (p.comboStep === 2 && prog < 0.35) return [0, 1];
      return prog < 0.28 ? [0, 1] : [1, 1];
    }
    if (inAir || p.state === 'dash' || p.state === 'roll' || p.state === 'backflip') return [2, 1];
    if (p.state === 'move') {
      const seq = [1, 2, 3, 2];
      const idx = Math.floor(Math.abs(p.animPhase || t * 8) * 0.78) % seq.length;
      return [seq[idx], 0];
    }
    if ((p.chargeTime || 0) > 0.08) return [0, 1];
    return [0, 0];
  }

  function selectPlayer2Frame(p2, t) {
    if (p2.slashVisual || p2.state === 'attack' || p2.state === 'heavy') return [3, 0];
    if (p2.state === 'move') {
      const idx = Math.floor(Math.abs(p2.animPhase || t * 8) * 0.78) % 2;
      return [1 + idx, 0];
    }
    return [0, 0];
  }

  /** Hand-Anchored Visible Equipped Weapon Signature Overlay for Hero (all 6 weapon classes + infused aura!) */
  function drawHeroHeldWeaponOverlay(ctx, wcId, col, row, t, elColor, tLv, isAttack) {
    if (wcId === 'sword' && !elColor && tLv < 3) return;
    // Exact hand anchor positions in Hero's 112x112 draw space per frame [col, row]
    let hx = 16, hy = -34, rot = 0.45;
    if (row === 1 && col === 0) { hx = -10; hy = -78; rot = -1.1; }      // overhead windup
    else if (row === 1 && col === 1) { hx = 32; hy = -48; rot = -0.18; } // slash extend
    else if (row === 1 && col === 2) { hx = -8; hy = -42; rot = 0.72; }  // jump/dash
    else if (row === 1 && col === 3) { hx = 24; hy = -54; rot = -1.25; } // guard
    else if (row === 0 && col > 0)   { hx = 8; hy = -36; rot = 0.52; }   // running

    ctx.save();
    ctx.translate(hx, hy);
    ctx.rotate(rot);
    const glowCol = elColor || (tLv >= 9 ? '#72efdd' : tLv >= 6 ? '#ffe066' : '#f4a261');
    if (wcId === 'sword') {
      // Shimmering elemental / tempered edge aura tracing Hero's painted sword
      ctx.strokeStyle = glowCol;
      ctx.shadowColor = glowCol;
      ctx.shadowBlur = 10;
      ctx.lineWidth = isAttack ? 4.2 : 2.6;
      ctx.globalAlpha = 0.72 + Math.sin(t * 9) * 0.18;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(30, 0);
      ctx.stroke();
      drawAnimeGlint(ctx, 28, 0, isAttack ? 9 : 5.5, glowCol, t * 7);
    } else if (root.LOM && root.LOM.SpritesLoM && root.LOM.SpritesLoM.drawHeroWeapon) {
      // Draw the equipped Spear, Hammer, Bow, Gloves, or Staff crisply in Hero's hand!
      ctx.scale(0.92, 0.92);
      root.LOM.SpritesLoM.drawHeroWeapon(ctx, wcId, {
        elColor: elColor || glowCol,
        temperLevel: tLv,
        time: t,
      });
    }
    ctx.restore();
  }

  /** Hero hand-painted sprite with 16-Slice Smooth Spine Mesh, Class Halo, Equipped Weapon & Multi-Layer Vanillaware Slash Arcs! */
  function drawHeroSprite(ctx, p, heroState, combat, opts) {
    const img = getSheetImage('sheet_hero');
    if (!img) return false;
    const t = (combat && combat.time) || 0;
    const outfitId = (heroState && heroState.outfitId) || 'classic';
    const wcId = (heroState && heroState.weapon && heroState.weapon.classId) || 'sword';
    const tLv = (heroState && heroState.weapon && heroState.weapon.temperLevel) || 0;
    const elId = heroState && heroState.weapon && heroState.weapon.infusedElement;
    const elMeta = elId && root.LOM && root.LOM.Schemas && root.LOM.Schemas.ELEMENT_META && root.LOM.Schemas.ELEMENT_META[elId];
    const elColor = (elMeta && elMeta.color) || null;
    const clsHud = combat && combat.getHeroClassHudSnapshot ? combat.getHeroClassHudSnapshot() : null;

    const [col, row] = selectHeroFrame(p, t);
    const variantFilter = HERO_OUTFIT_FILTERS[outfitId] || '';
    const overlayMode = p.state === 'hurt' ? 'hit' : 'rim_gold';
    const baked = getBakedFrame('sheet_hero', col, row, variantFilter, overlayMode);
    if (!baked) return false;

    const drawSize = (opts && opts.size) || 116;
    const moving = p.state === 'move' && (p.y || 0) <= 6;
    const mBlend = p.moveBlend !== undefined ? p.moveBlend : (moving ? 1 : 0);
    const stride = moving ? Math.sin(p.animPhase || 0) : 0;
    const breath = Math.sin(t * 3.4);
    const turnPct = Math.max(0, Math.min(1, (p.turnSquash || 0) / 0.095));
    const turnScaleX = turnPct > 0 ? 1 - Math.sin(turnPct * Math.PI) * 0.42 : 1;

    // 16-Slice Smooth Spine-Deformation parameters (zero cut seams!)
    const rig = {
      slices: 16,
      leanTop: (moving ? (3.2 + stride * 2.8) * mBlend : 0) + (p.state === 'dash' ? 7.5 : p.state === 'hurt' ? -6.5 : p.state === 'attack' ? 4.2 : 0),
      hipSway: moving ? Math.sin((p.animPhase || 0) - 0.4) * 2.6 * mBlend : breath * 0.6,
      breathScale: moving ? Math.abs(stride) * 0.032 : breath * 0.038,
      headLag: moving ? Math.sin((p.animPhase || 0) - 1.1) * 2.4 * mBlend : (p.state === 'hurt' ? -4.0 : 0),
      bobScale: moving ? -Math.abs(stride) * 2.2 : breath * 1.4,
    };

    ctx.save();
    if (turnScaleX !== 1) ctx.scale(turnScaleX, 1 + (1 - turnScaleX) * 0.16);

    // Visible Light/Dark Hero Class Halo or Crest behind Hero!
    if (clsHud && clsHud.tier >= 2) {
      ctx.save();
      const isDark = clsHud.alignment === 'dark';
      const hCol = clsHud.color || (isDark ? '#c77dff' : '#ffe066');
      ctx.globalAlpha = 0.58 + Math.sin(t * 4.5) * 0.14;
      ctx.strokeStyle = hCol;
      ctx.lineWidth = 2.4;
      if (isDark) {
        ctx.beginPath();
        ctx.arc(-4, -84, 14, 0.4, Math.PI * 1.65);
        ctx.stroke();
      } else {
        ctx.beginPath();
        ctx.ellipse(0, -96 + Math.sin(t * 3.5) * 2, 18, 5.5, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();
    }

    let comboRot = 0;
    let comboY = 0;
    const sv = p.slashVisual;
    const atkProg = sv && sv.maxTimer > 0 ? Math.max(0, Math.min(1, 1 - sv.timer / sv.maxTimer)) : 0.5;
    if (p.state === 'heavy' && p.attackPhase === 'startup') {
      comboY = 3.5;
      ctx.translate(Math.sin(t * 54) * 1.8, 0);
    } else if (p.state === 'attack' || p.state === 'heavy' || p.state === 'special') {
      if (p.state === 'heavy') {
        comboRot = 0.14 * Math.sin(atkProg * Math.PI);
        comboY = 4.5 * Math.sin(atkProg * Math.PI);
      } else if (p.comboStep === 2) {
        comboRot = -0.16 * Math.sin(atkProg * Math.PI);
        comboY = (1 - atkProg) * 5 - atkProg * 4;
      } else if (p.comboStep === 3 || p.state === 'spin') {
        const spinFlip = Math.cos(atkProg * Math.PI * 2) >= 0 ? 1 : -1;
        ctx.scale(spinFlip, 1);
      } else {
        comboRot = 0.10 * Math.sin(atkProg * Math.PI);
      }
    } else if (p.state === 'hurt') {
      comboRot = -0.15 + Math.sin(t * 36) * 0.05;
    }
    if (comboY !== 0) ctx.translate(0, comboY);
    if (comboRot !== 0) ctx.rotate(comboRot);

    // 16-Slice Smooth Hand-Painted Hero!
    drawSmoothSpineMesh(ctx, baked, drawSize, drawSize, rig);

    // Hand-anchored equipped Weapon Signature Overlay (makes all 6 weapon classes + elemental infusion visible!)
    drawHeroHeldWeaponOverlay(ctx, wcId, col, row, t, elColor, tLv, Boolean(sv));

    // Multi-Layered Vanillaware Ribbon Slash Arcs for all 6 weapon classes!
    if ((p.state === 'attack' || p.state === 'heavy' || p.state === 'special' || p.state === 'spin') && p.slashVisual) {
      const pct = sv.maxTimer > 0 ? Math.max(0, sv.timer / sv.maxTimer) : 0.5;
      const wCol = sv.color || elColor || '#ffe066';
      ctx.save();
      ctx.globalAlpha = pct * 0.92;
      ctx.lineCap = 'round';
      if (wcId === 'spear') {
        ctx.strokeStyle = wCol;
        ctx.lineWidth = sv.kind === 'heavy' ? 11 : 6.5;
        ctx.beginPath(); ctx.moveTo(18, -46); ctx.lineTo(22 + sv.range * 0.90, -46); ctx.stroke();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2.6;
        ctx.beginPath(); ctx.moveTo(26, -46); ctx.lineTo(22 + sv.range * 0.92, -46); ctx.stroke();
        drawAnimeGlint(ctx, 22 + sv.range * 0.90, -46, 16 * pct + 4, wCol, t * 9);
      } else if (wcId === 'hammer') {
        const rr = (1 - pct) * 68 + 22;
        ctx.strokeStyle = wCol;
        ctx.lineWidth = 5.5 * pct + 1.8;
        ctx.beginPath(); ctx.ellipse(38, -2, rr, rr * 0.36, 0, 0, Math.PI * 2); ctx.stroke();
        ctx.strokeStyle = '#fff9db';
        ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.ellipse(38, -2, rr * 0.72, rr * 0.25, 0, 0, Math.PI * 2); ctx.stroke();
      } else if (wcId === 'bow') {
        ctx.strokeStyle = wCol;
        ctx.lineWidth = 4.2;
        ctx.beginPath(); ctx.arc(22, -46, 28, -1.08, 1.08); ctx.stroke();
        drawAnimeGlint(ctx, 50, -46, 12 * pct + 3, '#fffef2', t * 11);
      } else if (wcId === 'gloves') {
        ctx.strokeStyle = wCol;
        ctx.lineWidth = 4.0;
        ctx.beginPath(); ctx.ellipse(42, -48, 16 + (1 - pct) * 24, 22 + (1 - pct) * 14, 0, 0, Math.PI * 2); ctx.stroke();
        drawAnimeGlint(ctx, 48, -48, 14 * pct + 4, wCol, t * 13);
      } else if (wcId === 'staff') {
        ctx.strokeStyle = wCol;
        ctx.lineWidth = 3.2;
        ctx.beginPath(); ctx.arc(44, -48, 22 + (1 - pct) * 16, 0, Math.PI * 2); ctx.stroke();
        drawAnimeGlint(ctx, 44, -48, 16 * pct + 4, wCol, t * 7);
      } else {
        // Multi-ribbon crescent sword smear (outer glow -> mid element -> razor white core)
        const rad = sv.kind === 'heavy' ? 62 : p.comboStep === 3 ? 66 : 50;
        const a0 = p.comboStep === 2 ? 0.95 : -1.25;
        const a1 = p.comboStep === 2 ? -1.15 : 0.95;
        ctx.strokeStyle = wCol;
        ctx.lineWidth = sv.kind === 'heavy' ? 13 : 9;
        ctx.beginPath(); ctx.arc(16, -46, rad, Math.min(a0, a1), Math.max(a0, a1)); ctx.stroke();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 3.2;
        ctx.beginPath(); ctx.arc(16, -46, rad + 2, Math.min(a0, a1) + 0.18, Math.max(a0, a1) - 0.14); ctx.stroke();
        drawAnimeGlint(ctx, 50, p.comboStep === 2 ? -68 : -42, (sv.kind === 'heavy' ? 17 : 12) * pct + 3, wCol, t * 10);
      }
      ctx.restore();
    }
    ctx.restore();
    return true;
  }

  function drawHeroAfterimage(ctx, a, p) {
    const baked = getBakedFrame('sheet_hero', 2, 1, '', a.prism ? 'ghost_prism' : 'ghost_gold');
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
    const [col, row] = selectPlayer2Frame(p2, t);
    const baked = getBakedFrame('sheet_p2_lumi', col, row, '', 'rim_gold');
    if (!baked) return false;
    const moving = p2.state === 'move';
    const stride = moving ? Math.sin(p2.animPhase || 0) : 0;
    const breath = Math.sin(t * 3.6);

    // Flowing cerulean starlight ribbon behind Lumi!
    ctx.save();
    ctx.globalAlpha = moving ? 0.55 : 0.28;
    ctx.strokeStyle = '#74c0fc';
    ctx.lineWidth = 3.2;
    ctx.lineCap = 'round';
    const wv = Math.sin(t * (moving ? 14 : 5)) * 5;
    ctx.beginPath();
    ctx.moveTo(-14, -56);
    ctx.quadraticCurveTo(-34, -52 + wv, -48, -38 - wv * 0.6);
    ctx.stroke();
    ctx.restore();

    const ok = drawSmoothSpineMesh(ctx, baked, 110, 110, {
      slices: 16,
      leanTop: moving ? 3.5 + stride * 2.4 : 0,
      hipSway: moving ? stride * 2.2 : breath * 0.6,
      breathScale: breath * 0.032,
      headLag: moving ? Math.sin((p2.animPhase || 0) - 0.9) * 2.0 : 0,
      bobScale: moving ? -Math.abs(stride) * 2.0 : breath * 1.2,
    });
    if (p2.slashVisual || p2.state === 'attack' || p2.state === 'heavy') {
      drawAnimeGlint(ctx, 48, -48, 13, '#a5f3fc', t * 12);
    }
    return ok;
  }

  function drawPetSprite(ctx, c, t) {
    const col = c.species === 'polter_box' ? 1 : c.species === 'land_dragon' ? 2 : 0;
    const baked = getBakedFrame('sheet_pets_golem', col, 0, c.evolved ? 'brightness(1.1) saturate(1.18)' : '', 'rim_gold');
    if (!baked) return false;
    const sz = c.species === 'land_dragon' ? 82 : c.species === 'polter_box' ? 74 : 72;
    const hop = Math.sin((c.hopPhase || 0) * 1.6);
    const lunging = (c.lungeTimer || 0) > 0;
    const time = t || (c.hopPhase || 0) * 0.2;

    if (lunging) {
      const ghostBaked = getBakedFrame('sheet_pets_golem', col, 0, '', 'ghost_gold');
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

    if (c.species === 'land_dragon') {
      drawSmoothSpineMesh(ctx, baked, sz, sz, {
        slices: 16,
        breathScale: Math.sin(time * 5.2) * 0.045,
        waveAmpX: lunging ? 4.8 : 3.2,
        waveAmpY: 1.8,
        wavePhase: time * (lunging ? 11 : 7.5),
      });
      if (lunging) {
        ctx.save();
        const flG = ctx.createLinearGradient(16, -34, 66, -34);
        flG.addColorStop(0, 'rgba(255, 240, 140, 0.92)');
        flG.addColorStop(0.55, 'rgba(255, 107, 53, 0.74)');
        flG.addColorStop(1, 'rgba(255, 107, 53, 0)');
        ctx.fillStyle = flG;
        ctx.beginPath();
        ctx.moveTo(16, -36); ctx.lineTo(66, -54); ctx.lineTo(66, -18); ctx.closePath();
        ctx.fill();
        ctx.restore();
      }
      return true;
    }

    if (c.species === 'polter_box' && lunging) {
      ctx.save();
      for (let ci = 0; ci < 5; ci++) {
        const a = time * 10 + ci * 1.3;
        ctx.fillStyle = '#ffe066';
        ctx.beginPath();
        ctx.arc(16 + Math.cos(a) * 16, -28 - Math.abs(Math.sin(a)) * 20, 3.2, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    return drawSmoothSpineMesh(ctx, baked, sz, sz, {
      slices: 16,
      leanTop: lunging ? 5.5 : hop * 2.5,
      breathScale: lunging ? 0.10 : Math.abs(hop) * 0.055,
      jellyAmp: c.species === 'rabite' ? 2.6 : 0,
      jellyPhase: time * 7.2,
      bobScale: lunging ? -3.5 : -Math.abs(hop) * 3.0,
    });
  }

  function drawGolemSprite(ctx, g, t) {
    const time = t || 0;
    const tierFilter = g.tier >= 3
      ? 'hue-rotate(215deg) saturate(1.35) brightness(1.06)'
      : g.tier === 2
        ? 'hue-rotate(155deg) saturate(1.25) brightness(1.08)'
        : '';
    const baked = getBakedFrame('sheet_pets_golem', 3, 0, tierFilter, 'rim_gold');
    if (!baked) return false;
    const stride = Math.sin(g.marchPhase || 0);
    const punching = (g.punchAnim || 0) > 0;

    // Interlocking spinning brass shoulder gears behind Golem!
    drawModelAttachmentBack(ctx, 'clockwork_gears', g.tier >= 3 ? '#72efdd' : '#f59f00', time, 112, punching);

    if (punching) {
      const ghostBaked = getBakedFrame('sheet_pets_golem', 3, 0, tierFilter, 'ghost_prism');
      if (ghostBaked) {
        for (let gi = 3; gi >= 1; gi--) {
          ctx.save();
          ctx.globalAlpha = 0.15 * (4 - gi);
          ctx.translate(-gi * 12, 0);
          ctx.drawImage(ghostBaked.src, ghostBaked.sx, ghostBaked.sy, ghostBaked.sw, ghostBaked.sh, -55, -105, 110, 110);
          ctx.restore();
        }
      }
    }

    const ok = drawSmoothSpineMesh(ctx, baked, 110, 110, {
      slices: 16,
      leanTop: punching ? 7.5 : stride * 3.2,
      hipSway: -stride * 2.2,
      breathScale: punching ? 0.08 : Math.abs(stride) * 0.032,
      bobScale: -Math.abs(stride) * 2.4,
    });

    // Glowing pulsating Mana Core & exhaust steam puff!
    ctx.save();
    ctx.fillStyle = g.tier >= 3 ? '#72efdd' : '#ffe066';
    ctx.globalAlpha = 0.55 + Math.sin(time * 7) * 0.25;
    ctx.beginPath(); ctx.arc(4, -56, 5.2, 0, Math.PI * 2); ctx.fill();
    ctx.restore();

    if (punching) {
      drawAnimeGlint(ctx, 50, -48, 19, '#72efdd', time * 14);
    }
    return ok;
  }

  function drawStoryGuestSprite(ctx, g, t) {
    if (!g || g.id !== 'sir_kettleton') return false;
    const isHit = (g.hitFlash || 0) > 0;
    const baked = getBakedFrame('sheet_kettleton', 0, 0, '', isHit ? 'hit' : 'rim_gold');
    if (!baked) return false;
    const waddle = Math.sin(g.bobPhase || t * 5.2);
    const swing = (g.lungeTimer || 0) > 0 ? Math.sin(Math.min(1, g.lungeTimer / 0.24) * Math.PI) : 0;
    ctx.save();
    ctx.translate(0, 2);
    if (swing > 0) ctx.rotate(swing * 0.16);
    drawSmoothSpineMesh(ctx, baked, 82, 82, {
      slices: 16,
      leanTop: waddle * 2.6,
      breathScale: Math.abs(waddle) * 0.042,
      bobScale: -Math.abs(waddle) * 2.2,
    });
    const stY = -74 - ((t * 16) % 16);
    ctx.globalAlpha = Math.max(0, 1 - ((t * 16) % 16) / 16) * 0.72;
    ctx.fillStyle = '#fffdf5';
    ctx.beginPath();
    ctx.arc(-4 + Math.sin(t * 5) * 3.5, stY, 4.0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    return true;
  }

  function getEnemySpec(e) {
    if (!e) return null;
    if (e.isDummy) return null;
    if (ENEMY_SHEET_MAP[e.type]) return ENEMY_SHEET_MAP[e.type];
    if (e.isSuperboss) return ENEMY_SHEET_MAP.jumi_guardian;
    if (e.isFinale || e.isFinalBoss) return ENEMY_SHEET_MAP.arch_dragon_aurelion;
    if (e.isBoss) return ENEMY_SHEET_MAP.lord_brambelot;
    return ENEMY_SHEET_MAP.bramble_slime;
  }

  function drawEnemySprite(ctx, e, t, isHit, isChill, isWindup, isLunge) {
    const spec = getEnemySpec(e);
    if (!spec) return false;
    const arch = ARCHETYPE_ANIM[spec.arch] || ARCHETYPE_ANIM.heavy;
    const attach = MODEL_ATTACHMENTS[e.type] || null;
    const isStun = e.state === 'stun';
    const overlayMode = isHit ? 'hit' : isChill ? 'chill' : 'rim_gold';
    const bakedIdle = getBakedFrame(spec.sheet, spec.idle[0], spec.idle[1], spec.filter || '', overlayMode);
    const bakedAtk = getBakedFrame(spec.sheet, spec.atk[0], spec.atk[1], spec.filter || '', overlayMode);
    if (!bakedIdle) return false;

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

    // Semi-Final & Grand Final Boss Rotating Floor Magic Circle
    if (e.isBoss) {
      drawBossTierFloorCircle(ctx, e, t, spec.size);
    }

    // Windup Directional Danger Cone on ground
    if (isWindup) {
      ctx.save();
      const wp = 0.55 + Math.sin(t * 22) * 0.35;
      const coneLen = e.isBoss ? 114 : 70;
      const coneGrad = ctx.createLinearGradient(0, 0, coneLen, 0);
      coneGrad.addColorStop(0, `rgba(255, 77, 109, ${(0.42 * wp).toFixed(2)})`);
      coneGrad.addColorStop(1, 'rgba(255, 77, 109, 0)');
      ctx.fillStyle = coneGrad;
      ctx.beginPath();
      ctx.moveTo(0, 2); ctx.lineTo(coneLen, -19); ctx.lineTo(coneLen, 23); ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    ctx.save();
    // Subtle micro-vibration during hit impact or heavy boss windup charge!
    const hitShakeX = isHit ? Math.sin(t * 72) * (e.isBoss ? 2.4 : 3.2) : 0;
    ctx.translate(driftX + hitShakeX, hoverY + walkBob);
    if (turnScaleX !== 1) ctx.scale(turnScaleX, 1 + (1 - turnScaleX) * 0.14);

    // Ambient Elemental Aura Motes drifting gently around bosses & elemental foes!
    if (e.isBoss || e.isElite || spec.hover) {
      drawAmbientElementMotes(ctx, t, e.element || 'light', spec.size, e.isBoss ? 7 : 3, (e.x || 0) * 0.01);
    }

    // Back-layer bespoke variant model attachment (flapping wings, spinning gears, halos, prism wheels!)
    if (attach && attach.back) {
      drawModelAttachmentBack(ctx, attach.back, attach.color, t, spec.size, isLunge);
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

    // Boss Phase 2/3 Enrage Aura Halo behind the painted sprite
    if (e.isBoss && (e.phase >= 2 || e.isFinalBoss || e.isSemiFinal)) {
      ctx.save();
      ctx.globalAlpha = (e.phase >= 2 ? 0.34 : 0.22) + Math.sin(t * 6.5) * 0.09;
      const g = ctx.createRadialGradient(0, -spec.size * 0.45, 10, 0, -spec.size * 0.45, spec.size * 0.60);
      const auraCol = e.phase >= 3 ? '#ffe066' : e.isFinalBoss ? '#c77dff' : e.isSemiFinal ? '#ff6b35' : (e.accent || '#ff4d6d');
      g.addColorStop(0, auraCol);
      g.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(0, -spec.size * 0.45, spec.size * 0.60, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Compute 16-Slice Smooth Spine-Deformation parameters tailored to this creature's Archetype!
    const breath = Math.sin(t * arch.breathFreq + (e.animPhase || 0) * 0.25);
    const rig = {
      slices: 16,
      leanTop: isStun
        ? Math.sin(t * 13) * 6.5
        : isWindup
          ? (e.isBoss ? -11 : -7.5)
          : isLunge
            ? (e.isBoss ? 14 : 9.5)
            : isHit
              ? -8.5
              : stride * (arch.strideSway || 2.8) * speedFactor,
      hipSway: !spec.hover ? -stride * (arch.strideSway || 2.4) * 0.65 * speedFactor : Math.sin(t * 3.1) * 1.8,
      breathScale: isWindup ? 0.075 : isLunge ? -0.05 : breath * arch.breathAmp,
      headLag: isWindup ? -6.5 : isLunge ? 7.0 : Math.sin((e.animPhase || 0) - 0.9) * 2.4,
      bobScale: breath * (e.isBoss ? 2.4 : 1.6),
      jellyAmp: arch.jellyAmp || 0,
      jellyPhase: t * (arch.jellyFreq || 7.0) + (e.animPhase || 0) * 0.35,
      waveAmpX: (spec.wave || arch.waveAmpX) && !isHit ? (isLunge ? (arch.waveAmpX || 3.8) * 1.35 : (arch.waveAmpX || 3.4)) : 0,
      waveAmpY: (spec.wave || arch.waveAmpY) && !isHit ? (arch.waveAmpY || 1.4) : 0,
      wavePhase: t * (isWindup ? (arch.waveFreq || 5.4) * 1.55 : (arch.waveFreq || 5.4)) + (e.animPhase || 0) * 0.18,
    };

    ctx.save();
    if (arch.gallopPitch && !isStun && !isWindup && !isLunge) {
      ctx.rotate(Math.cos(e.animPhase || 0) * arch.gallopPitch * speedFactor);
    }
    drawCrossfadedSpineMesh(ctx, bakedIdle, bakedAtk, poseBlend, spec.size, spec.size, rig);
    ctx.restore();

    // Front-layer bespoke variant model attachment (orbiting fireballs, ice shards, soul lanterns, lightning, glowing eyes!)
    if (attach && attach.front) {
      drawModelAttachmentFront(ctx, attach.front, attach.color, t, spec.size);
    }

    // Windup Flashing 4-Point Anime Telegraph Glint Star!
    if (isWindup) {
      const glintR = (e.isBoss ? 23 : 15) * (0.75 + Math.sin(t * 26) * 0.3);
      drawAnimeGlint(ctx, spec.size * 0.20, -spec.size * 0.54, glintR, e.isBoss ? '#ffe066' : '#ff4d6d', t * 6);
    }

    // Hit-Impact 4-Point Anime Spark Cross!
    if (isHit) {
      drawAnimeGlint(ctx, -spec.size * 0.08, -spec.size * 0.46, e.isBoss ? 26 : 18, '#ffe066', t * 14);
    }

    // Crisp double-layered lunge strike smear
    if (isLunge) {
      ctx.save();
      ctx.globalAlpha = 0.74;
      ctx.strokeStyle = e.accent || '#ffe066';
      ctx.lineWidth = e.isBoss ? 10 : 5.6;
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
    ctx.restore();
    return true;
  }

  /** 16-Slice Skyward Ripple Dissolve-Out Death Animation into Rising Mana Light! */
  function drawDissolveSprite(ctx, ds) {
    if (!ds || !ds.type) return false;
    const spec = getEnemySpec({ type: ds.type, isBoss: ds.isBoss });
    if (!spec) return false;
    const pct = Math.max(0, Math.min(1, ds.life / Math.max(0.01, ds.maxLife)));
    const prog = 1 - pct;
    const baked = getBakedFrame(spec.sheet, spec.idle[0], spec.idle[1], spec.filter || '', prog > 0.22 ? 'ghost_gold' : 'hit');
    if (!baked) return false;
    ctx.save();
    ctx.translate(ds.x, ds.z - (ds.y || 0) - prog * 18);
    ctx.scale((ds.facing || -1) * Math.max(0.18, 1 - prog * 0.52), 1 + prog * 0.82);
    ctx.globalAlpha = pct * 0.88;
    drawSmoothSpineMesh(ctx, baked, spec.size, spec.size, {
      slices: 16,
      waveAmpX: 6 + prog * 14,
      waveAmpY: 2.5,
      wavePhase: prog * 16,
    });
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
    ARCHETYPE_ANIM,
    MODEL_ATTACHMENTS,
    getSheetImage,
    getBakedFrame,
    preloadAllSheets,
    drawSmoothSpineMesh,
    drawCrossfadedSpineMesh,
    selectHeroFrame,
    selectPlayer2Frame,
    drawHeroSprite,
    drawHeroAfterimage,
    drawPlayer2Sprite,
    drawPetSprite,
    drawGolemSprite,
    drawStoryGuestSprite,
    drawEnemySprite,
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
