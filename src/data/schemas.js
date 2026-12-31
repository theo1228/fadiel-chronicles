/**
 * Core Data Schemas & Content Catalogs — Step 2 Expansion.
 * Pure JSON-compatible data tables for Artifacts, Quests, Enemies & Bosses,
 * Weapons, Mystic Tempering Cards, Mana Instruments, Materials, & 7-Day Mana Calendar.
 */
(function (root) {
  'use strict';

  /** Milestone 4: Versioned Save Schema & Persistence Keys */
  const SAVE_SCHEMA_VERSION = 7;
  const SAVE_STORAGE_KEY = 'fadiel_chronicles_save_v8';
  const AUDIO_SETTINGS_KEY = 'fadiel_audio_settings_v1';

  /**
   * Milestone 4: Declarative Asset Manifest with Zero-Breakage Procedural Fallbacks.
   * Drop any custom .png/.jpg into assets/backgrounds/ or assets/sprites/, or .mp3/.ogg
   * into assets/audio/, and the AssetLoader will automatically activate it.
   */
  const ASSET_MANIFEST = {
    backgrounds: [
      { id: 'bg_home_village',       src: 'assets/backgrounds/home_village.jpg' },
      { id: 'bg_whispering_woods',   src: 'assets/backgrounds/whispering_woods.jpg' },
      { id: 'bg_cinder_market',      src: 'assets/backgrounds/cinder_market.jpg' },
      { id: 'bg_moonlit_marsh',      src: 'assets/backgrounds/moonlit_marsh.jpg' },
      { id: 'bg_ancient_ruins',      src: 'assets/backgrounds/ancient_ruins.jpg' },
      { id: 'bg_thornspire_keep',    src: 'assets/backgrounds/thornspire_keep.jpg' },
      { id: 'bg_lumina_sanctuary',   src: 'assets/backgrounds/lumina_sanctuary.jpg' },
      { id: 'bg_duma_dunes',         src: 'assets/backgrounds/duma_dunes.jpg' },
      { id: 'bg_mana_sanctuary',     src: 'assets/backgrounds/mana_sanctuary.jpg' },
      { id: 'bg_ss_buccaneer',       src: 'assets/backgrounds/ss_buccaneer.jpg' },
      { id: 'bg_junkyard_clockwork', src: 'assets/backgrounds/junkyard_clockwork.jpg' },
      { id: 'bg_jumi_starlight',     src: 'assets/backgrounds/jumi_starlight_core.jpg' },
      { id: 'bg_madora_beach',       src: 'assets/backgrounds/madora_beach.jpg' },
      { id: 'bg_fieg_snowfields',    src: 'assets/backgrounds/fieg_snowfields.jpg' },
      { id: 'bg_ulkan_crystal_mines',src: 'assets/backgrounds/ulkan_crystal_mines.jpg' },
      { id: 'bg_tower_of_leires',    src: 'assets/backgrounds/tower_of_leires.jpg' },
      { id: 'bg_polpota_harbor',     src: 'assets/backgrounds/polpota_harbor.jpg' },
      { id: 'bg_sunken_spire',       src: 'assets/backgrounds/sunken_spire.jpg' },
      { id: 'bg_gorgon_crater',      src: 'assets/backgrounds/gorgon_crater.jpg' },
      { id: 'bg_celestial_observatory', src: 'assets/backgrounds/celestial_observatory.jpg' },
      { id: 'bg_mindas_ruins',       src: 'assets/backgrounds/mindas_ruins.jpg' },
      { id: 'bg_tree_of_mana_roots', src: 'assets/backgrounds/tree_of_mana_roots.jpg' },
      { id: 'bg_mana_sanctuary_apex',src: 'assets/backgrounds/mana_sanctuary_apex.jpg' },
      { id: 'bg_mekiv_caverns',      src: 'assets/backgrounds/mekiv_caverns.jpg' },
      { id: 'bg_white_forest',       src: 'assets/backgrounds/white_forest.jpg' },
      { id: 'bg_lake_kilma',         src: 'assets/backgrounds/lake_kilma.jpg' },
      { id: 'bg_gato_grottoes',      src: 'assets/backgrounds/gato_grottoes.jpg' },
      { id: 'bg_underworld_gates',   src: 'assets/backgrounds/underworld_gates.jpg' },
      { id: 'bg_citadel_of_eternity',src: 'assets/backgrounds/citadel_of_eternity.jpg' },
      { id: 'bg_lucemia_spire',      src: 'assets/backgrounds/lucemia_spire.jpg' },
      { id: 'bg_norn_peaks',         src: 'assets/backgrounds/norn_peaks.jpg' },
    ],
    portraits: [
      { id: 'portrait_hero',         src: 'assets/characters/hero_portrait.jpg' },
      { id: 'portrait_sprout',       src: 'assets/characters/lil_sprout.jpg' },
      { id: 'portrait_rabite',       src: 'assets/characters/pet_rabite.jpg' },
      { id: 'portrait_brambelot',    src: 'assets/characters/boss_brambelot.jpg' },
      { id: 'portrait_aurelion',     src: 'assets/characters/boss_aurelion.jpg' },
      { id: 'portrait_jumi',         src: 'assets/characters/boss_jumi_knight.jpg' },
      { id: 'portrait_kraken',       src: 'assets/characters/boss_kraken_thalassa.jpg' },
      { id: 'portrait_nyx',          src: 'assets/characters/boss_eclipse_nyx.jpg' },
      { id: 'portrait_aion',         src: 'assets/characters/boss_clockwork_aion.jpg' },
      { id: 'portrait_sovereign',    src: 'assets/characters/boss_mana_sovereign.jpg' },
      { id: 'portrait_mordecai',     src: 'assets/characters/boss_lich_mordecai.jpg' },
      { id: 'portrait_scyla',        src: 'assets/characters/boss_empress_scyla.jpg' },
      { id: 'portrait_helios',       src: 'assets/characters/boss_colossus_helios.jpg' },
      { id: 'portrait_chrono_sphinx', src: 'assets/characters/boss_chrono_sphinx.jpg' },
      { id: 'portrait_dragon_nyxar',  src: 'assets/characters/boss_dragon_nyxar.jpg' },
      { id: 'portrait_fenrir',        src: 'assets/characters/boss_fenrir.jpg' },
      { id: 'portrait_seraphiel',     src: 'assets/characters/boss_seraphiel.jpg' },
      { id: 'portrait_mana_emperor',  src: 'assets/characters/boss_mana_emperor.jpg' },
      { id: 'portrait_ignis',         src: 'assets/characters/boss_ignis.jpg' },
      { id: 'portrait_malakor',       src: 'assets/characters/boss_malakor.jpg' },
      { id: 'portrait_veloria',       src: 'assets/characters/boss_veloria.jpg' },
      { id: 'portrait_noir',          src: 'assets/characters/boss_noir.jpg' },
      { id: 'portrait_seraphina',     src: 'assets/characters/boss_seraphina.jpg' },
    ],
    sprites: [
      { id: 'sheet_hero',             src: 'assets/sprites/hero_sheet.png' },
      { id: 'sheet_p2_lumi',          src: 'assets/sprites/p2_lumi_sheet.png' },
      { id: 'sheet_pets_golem',       src: 'assets/sprites/pets_golem_sheet.png' },
      { id: 'sheet_kettleton',        src: 'assets/sprites/kettleton_sprite.png' },
      { id: 'sheet_enemies_forest',   src: 'assets/sprites/enemies_forest_sheet.png' },
      { id: 'sheet_enemies_wilds',    src: 'assets/sprites/enemies_wilds_sheet.png' },
      { id: 'sheet_enemies_martial',  src: 'assets/sprites/enemies_martial_sheet.png' },
      { id: 'sheet_enemies_arcane',   src: 'assets/sprites/enemies_arcane_sheet.png' },
      { id: 'sheet_bosses_knights',   src: 'assets/sprites/bosses_knights_sheet.png' },
      { id: 'sheet_bosses_dragons',   src: 'assets/sprites/bosses_dragons_sheet.png' },
      { id: 'sheet_bosses_abyss',     src: 'assets/sprites/bosses_abyss_sheet.png' },
      { id: 'sheet_bosses_celestial', src: 'assets/sprites/bosses_celestial_sheet.png' },
      { id: 'hero',                   src: 'assets/sprites/hero.png',                optional: true },
      { id: 'enemy_bramble_slime',    src: 'assets/sprites/enemy_bramble_slime.png', optional: true },
      { id: 'enemy_cinder_imp',       src: 'assets/sprites/enemy_cinder_imp.png',    optional: true },
      { id: 'enemy_aegis_knight',     src: 'assets/sprites/enemy_aegis_knight.png',  optional: true },
      { id: 'boss_lord_brambelot',    src: 'assets/sprites/boss_lord_brambelot.png', optional: true },
    ],
    audio: [
      { id: 'bgm_overworld',         sources: ['assets/audio/bgm_overworld.ogg', 'assets/audio/bgm_overworld.mp3'], kind: 'bgm', optional: true },
      { id: 'bgm_town',              sources: ['assets/audio/bgm_town.ogg', 'assets/audio/bgm_town.mp3'],           kind: 'bgm', optional: true },
      { id: 'bgm_combat',            sources: ['assets/audio/bgm_combat.ogg', 'assets/audio/bgm_combat.mp3'],       kind: 'bgm', optional: true },
      { id: 'bgm_boss',              sources: ['assets/audio/bgm_boss.ogg', 'assets/audio/bgm_boss.mp3'],           kind: 'bgm', optional: true },
      { id: 'sfx_hit',               sources: ['assets/audio/sfx_hit.ogg', 'assets/audio/sfx_hit.mp3'],             kind: 'sfx', optional: true },
      { id: 'sfx_parry',             sources: ['assets/audio/sfx_parry.ogg', 'assets/audio/sfx_parry.mp3'],         kind: 'sfx', optional: true },
      { id: 'sfx_spark',             sources: ['assets/audio/sfx_spark.ogg', 'assets/audio/sfx_spark.mp3'],         kind: 'sfx', optional: true },
      { id: 'sfx_victory',           sources: ['assets/audio/sfx_victory.ogg', 'assets/audio/sfx_victory.mp3'],     kind: 'sfx', optional: true },
    ],
  };

  const CombatTuning =
    typeof module !== 'undefined' && module.exports
      ? require('./combat_tuning.js')
      : (root.LOM && root.LOM.CombatTuning) || {};
  const WeaponStyles =
    typeof module !== 'undefined' && module.exports
      ? require('./weapon_styles.js')
      : (root.LOM && root.LOM.WeaponStyles) || {};
  const COMBAT_TUNING = CombatTuning.COMBAT_TUNING;
  const EQUIPABLE_ABILITIES = CombatTuning.EQUIPABLE_ABILITIES;
  const SPECIAL_TECHNIQUES = CombatTuning.SPECIAL_TECHNIQUES;
  const WEAPON_STYLE_STS = WeaponStyles.WEAPON_STYLE_STS || {};

  const ELEMENTS = ['earth', 'fire', 'water', 'wind', 'light', 'dark'];

  /** Milestone 2: Authentic Legend of Mana 8 Mana Spirits (Wisp, Shade, Dryad, Aura, Sala, Gnome, Jinn, Undine) */
  const MANA_SPIRITS = ['wisp', 'shade', 'dryad', 'aura', 'sala', 'gnome', 'jinn', 'undine'];

  const MANA_SPIRIT_META = {
    wisp:   { id: 'wisp',   name: 'Wisp',   element: 'light', icon: '☀',  color: '#ffe066', ambientTint: 'rgba(255, 236, 153, 0.11)', boon: '+12% ST Charge & Radiant Glow' },
    shade:  { id: 'shade',  name: 'Shade',  element: 'dark',  icon: '☾',  color: '#9d7bff', ambientTint: 'rgba(92, 62, 148, 0.14)',   boon: '+15% Rare Drops & Twilight Haze' },
    dryad:  { id: 'dryad',  name: 'Dryad',  element: 'earth', icon: '🌿', color: '#6ad191', ambientTint: 'rgba(90, 186, 120, 0.10)',  boon: 'Forest Vitality (+1 HP / 3s)' },
    aura:   { id: 'aura',   name: 'Aura',   element: 'light', icon: '🪙', color: '#f4c95d', ambientTint: 'rgba(244, 201, 93, 0.11)',  boon: '+20% Lucre Coins & Gilded Sheen' },
    sala:   { id: 'sala',   name: 'Sala',   element: 'fire',  icon: '🔥', color: '#ff6b35', ambientTint: 'rgba(232, 93, 53, 0.12)',   boon: '+12% Heavy DMG & Fierce Embers' },
    gnome:  { id: 'gnome',  name: 'Gnome',  element: 'earth', icon: '◆',  color: '#c48b3b', ambientTint: 'rgba(186, 134, 62, 0.11)',  boon: '+15% Guard-Break Stagger' },
    jinn:   { id: 'jinn',   name: 'Jinn',   element: 'wind',  icon: '🍃', color: '#72efdd', ambientTint: 'rgba(104, 214, 198, 0.10)', boon: '+8% Move Speed & Gale Drafts' },
    undine: { id: 'undine', name: 'Undine', element: 'water', icon: '💧', color: '#4db8ff', ambientTint: 'rgba(66, 158, 224, 0.11)',  boon: 'Calm Mist (+15% Essence Drops)' },
  };

  /** 8-Spirit Mana & Orthogonal Radiation profiles for all 12 Artifacts */
  const ARTIFACT_SPIRIT_PROFILES = {
    mailbox:         { base: { wisp: 2, dryad: 2, aura: 1, undine: 1 }, radiation: { wisp: 1, dryad: 1, undine: 1 } },
    mossy_stone:     { base: { dryad: 3, gnome: 2, jinn: 1, undine: 1 }, radiation: { dryad: 2, gnome: 1, jinn: 1 } },
    flame_crystal:   { base: { sala: 3, aura: 2, wisp: 1 }, radiation: { sala: 2, aura: 1 } },
    sunken_bell:     { base: { undine: 3, shade: 2, dryad: 1 }, radiation: { undine: 2, shade: 1 } },
    amber_harp:      { base: { jinn: 3, dryad: 2, wisp: 1 }, radiation: { jinn: 2, dryad: 1 } },
    crown_of_thorns: { base: { shade: 3, sala: 2, dryad: 1 }, radiation: { shade: 2, sala: 1 } },
    glass_prism:     { base: { wisp: 3, aura: 2, undine: 1 }, radiation: { wisp: 2, aura: 1 } },
    sand_hourglass:  { base: { sala: 2, gnome: 3, aura: 1, jinn: 1 }, radiation: { gnome: 2, sala: 1 } },
    mana_seed:       { base: { wisp: 3, shade: 2, dryad: 3, aura: 2, sala: 2, gnome: 2, jinn: 2, undine: 2 }, radiation: { wisp: 2, dryad: 2, aura: 1, undine: 1 } },
    ghost_compass:   { base: { undine: 3, shade: 3, jinn: 2 }, radiation: { undine: 2, shade: 2 } },
    cuckoo_pendulum: { base: { aura: 3, gnome: 3, jinn: 2 }, radiation: { aura: 2, gnome: 2 } },
    astral_tear:     { base: { wisp: 4, shade: 4, aura: 3, jinn: 2 }, radiation: { wisp: 2, shade: 2, aura: 2 } },
  };

  /** Step 13: Elemental Affinity Counter Wheel (+25% WEAKNESS bonus when weapon matches counter!) */
  const ELEMENT_COUNTERS = {
    fire: 'water',
    water: 'fire',
    earth: 'wind',
    wind: 'earth',
    light: 'dark',
    dark: 'light',
  };

  const ELEMENT_META = {
    earth: { label: 'Earth', spirit: 'Gnome', color: '#c48b3b', icon: '◆', effect: 'Stun Impact (+0.8s stun on Heavy)' },
    fire:  { label: 'Fire',  spirit: 'Salamando', color: '#e85d35', icon: '🔥', effect: 'Ember Burn (+4 DoT on Heavy)' },
    water: { label: 'Water', spirit: 'Undine', color: '#3ea2d4', icon: '💧', effect: 'Dew Chill (Slows struck foes)' },
    wind:  { label: 'Wind',  spirit: 'Sylphid', color: '#55b884', icon: '🍃', effect: 'Gale Tempo (+20% ST charge)' },
    light: { label: 'Light', spirit: 'Lumina', color: '#e8b931', icon: '☀', effect: 'Sunbeam (+4 bonus DMG vs Dark/Boss)' },
    dark:  { label: 'Dark',  spirit: 'Shade', color: '#845ec2', icon: '☾', effect: 'Moon Leech (+4 HP on Heavy hits)' },
  };

  /** 3 Distinct Playable Weapon Classes (Step 2) */
  const WEAPON_CLASSES = {
    sword: {
      id: 'sword',
      name: 'Storybook Blade',
      icon: '⚔',
      baseAtk: 14,
      lightRange: 78,
      heavyRange: 106,
      speedMult: 1.0,
      stName: '★ SOLAR CYCLONE ★',
      passive: 'Chivalric Edge: +30% Parry window & +10 ST on Parry',
      desc: 'Balanced 3-hit combo, forgiving Parry & golden cyclone ST.',
    },
    spear: {
      id: 'spear',
      name: 'Windlance Spear',
      icon: '🔱',
      baseAtk: 13,
      lightRange: 112,
      heavyRange: 138,
      speedMult: 1.08,
      stName: '★ SPEAR OF LIGHT ★',
      passive: 'Skewer Momentum: +25% Dash-Strike & Air-Juggle DMG',
      desc: 'Long reach, lethal Dash/Air strikes & piercing beam ST.',
    },
    hammer: {
      id: 'hammer',
      name: 'Titan Mallet',
      icon: '🔨',
      baseAtk: 18,
      lightRange: 74,
      heavyRange: 102,
      speedMult: 0.90,
      stName: '★ EARTHSHAKER ★',
      passive: 'Shatter Blow: +45% Boss Stagger buildup',
      desc: 'Crushing impact, rapid Boss Guard-Breaks & tremor ST.',
    },
    bow: {
      id: 'bow',
      name: 'Spirit Bow',
      icon: '🏹',
      baseAtk: 13,
      lightRange: 250,
      heavyRange: 300,
      speedMult: 1.12,
      ranged: true,
      stName: '★ STARFALL VOLLEY ★',
      passive: 'Hawk Eye: +15% Crit Chance on all strikes',
      desc: 'Swift starlight arrows, high Crit & 7-arrow barrage ST.',
    },
    gloves: {
      id: 'gloves',
      name: 'Starlight Gloves',
      icon: '🧤',
      baseAtk: 15,
      lightRange: 64,
      heavyRange: 86,
      speedMult: 1.24,
      stName: '★ METEOR PALM ★',
      passive: 'Flurry Rhythm: +3 bonus ST per melee hit',
      desc: 'Blistering combo speed, rapid ST charge & palm wave ST.',
    },
    staff: {
      id: 'staff',
      name: 'Mana Staff',
      icon: '🪄',
      baseAtk: 15,
      lightRange: 235,
      heavyRange: 275,
      speedMult: 1.02,
      ranged: true,
      stName: '★ ASTRAL SUPERNOVA ★',
      passive: 'Astral Flow: Mana Instruments cost only 25% ST!',
      desc: 'Arcane crescent bolts, cheaper Music magic & nova + Heal ST.',
    },
  };

  /** Legend of Mana 3-Slot Mystic Tempering Cards (with Elemental Affinity & Weakness Bonus) */
  const MYSTIC_CARDS = {
    pixie:        { id: 'pixie',        name: 'Pixie Card',      icon: '🧚', color: '#55b884', element: 'wind',  weaknessBonus: 0.10, energyGain: 28, materialId: 'moss_fiber',   atkBonus: 0, stMult: 1.05, speedMult: 1.15, instBonus: 0, desc: '+15% Move Speed, Wind Affinity & +10% Earth Weakness' },
    sorcerer:     { id: 'sorcerer',     name: 'Sorcerer Card',   icon: '🪄', color: '#3ea2d4', element: 'dark',  weaknessBonus: 0.12, energyGain: 32, materialId: 'star_quartz',  atkBonus: 0, stMult: 1.05, speedMult: 1.00, instBonus: 6, desc: '+6 Music Power, Dark Affinity & +12% Light Weakness' },
    bed_of_thorns:{ id: 'bed_of_thorns',name: 'Bed of Thorns',   icon: '🌹', color: '#c84b4b', element: 'fire',  weaknessBonus: 0.12, energyGain: 34, materialId: 'cinder_shard', atkBonus: 5, stMult: 1.00, speedMult: 1.00, instBonus: 0, desc: '+5 Weapon ATK, Fire Affinity & +12% Water Weakness' },
    sacred_beast: { id: 'sacred_beast', name: 'Sacred Beast',    icon: '🦁', color: '#e8b931', element: 'earth', weaknessBonus: 0.10, energyGain: 30, materialId: 'dragon_scale', atkBonus: 2, stMult: 1.25, speedMult: 1.00, instBonus: 0, desc: '+2 ATK, +25% ST, Earth Affinity & +10% Wind Weakness' },
    world_tree:   { id: 'world_tree',   name: 'World Tree Card', icon: '🌳', color: '#845ec2', element: 'light', weaknessBonus: 0.12, energyGain: 38, materialId: 'star_quartz',  atkBonus: 3, stMult: 1.15, speedMult: 1.08, instBonus: 4, desc: '+3 ATK, +15% ST, Light Affinity & +12% Dark Weakness' },
    ocean_spirit: { id: 'ocean_spirit', name: 'Ocean Spirit',    icon: '🌊', color: '#4db8ff', element: 'water', weaknessBonus: 0.12, energyGain: 30, materialId: 'moon_dew',     atkBonus: 2, stMult: 1.10, speedMult: 1.04, instBonus: 3, desc: '+2 ATK, Water Affinity & +12% Fire Weakness' },
    sun_god:      { id: 'sun_god',      name: 'Sun God Card',    icon: '☀',  color: '#f5b841', element: 'light', weaknessBonus: 0.12, energyGain: 35, materialId: 'star_quartz',  atkBonus: 6, stMult: 1.12, speedMult: 1.02, instBonus: 3, desc: '+6 ATK, +12% ST, Light Affinity & +12% Dark Weakness' },
    moon_goddess: { id: 'moon_goddess', name: 'Moon Goddess',    icon: '☾',  color: '#8f8be8', element: 'dark',  weaknessBonus: 0.12, energyGain: 34, materialId: 'star_quartz',  atkBonus: 4, stMult: 1.14, speedMult: 1.04, instBonus: 8, desc: '+4 ATK, +14% ST, +8 Music, Dark Affinity & +12% Light Weakness' },
    volcano:      { id: 'volcano',      name: 'Volcano Card',    icon: '🌋', color: '#e05834', element: 'fire',  weaknessBonus: 0.10, energyGain: 36, materialId: 'cinder_shard', atkBonus: 7, stMult: 1.08, speedMult: 1.00, instBonus: 0, desc: '+7 ATK, +8% ST, Fire Affinity & +10% Water Weakness' },
    spring_nymph: { id: 'spring_nymph', name: 'Spring Nymph',    icon: '💧', color: '#58c4d9', element: 'water', weaknessBonus: 0.10, energyGain: 28, materialId: 'moon_dew',     atkBonus: 3, stMult: 1.06, speedMult: 1.12, instBonus: 8, desc: '+3 ATK, +12% Speed, +8 Music, Water Affinity' },
    ancient_oak:  { id: 'ancient_oak',  name: 'Ancient Oak',     icon: '🪵', color: '#6b9c5a', element: 'earth', weaknessBonus: 0.10, energyGain: 32, materialId: 'moss_fiber',   atkBonus: 4, stMult: 1.16, speedMult: 1.00, instBonus: 2, desc: '+4 ATK, +16% ST, Earth Affinity & +10% Wind Weakness' },
    zephyr_king:  { id: 'zephyr_king',  name: 'Zephyr King',     icon: '🌬', color: '#78d5c9', element: 'wind',  weaknessBonus: 0.12, energyGain: 30, materialId: 'moss_fiber',   atkBonus: 3, stMult: 1.08, speedMult: 1.18, instBonus: 3, desc: '+3 ATK, +18% Speed, Wind Affinity & +12% Earth Weakness' },
  };

  /** Secret 2-Card Mystic Tempering Forge Synergies (8 total!) */
  const FORGE_SYNERGIES = [
    {
      id: 'faerie_canopy', name: 'Faerie Canopy', icon: '🌿',
      requires: ['pixie', 'world_tree'],
      atkBonus: 0, critBonus: 0.12, stMult: 1.0, speedMult: 1.10, instBonus: 0,
      desc: 'Pixie + World Tree -> +12% Lucky Crit & +10% Speed',
    },
    {
      id: 'crimson_fang', name: 'Crimson Fang', icon: '🌹',
      requires: ['bed_of_thorns', 'sacred_beast'],
      atkBonus: 6, critBonus: 0.08, stMult: 1.0, speedMult: 1.0, instBonus: 0,
      desc: 'Bed of Thorns + Sacred Beast -> +6 Fierce ATK & +8% Crit',
    },
    {
      id: 'astral_choir', name: 'Astral Choir', icon: '🪄',
      requires: ['sorcerer', 'world_tree'],
      atkBonus: 0, critBonus: 0, stMult: 1.15, speedMult: 1.0, instBonus: 12,
      desc: 'Sorcerer + World Tree -> +12 Instrument Power & +15% ST',
    },
    {
      id: 'eclipse_hymn', name: 'Eclipse Hymn', icon: '🌗',
      requires: ['sun_god', 'moon_goddess'],
      atkBonus: 5, critBonus: 0.05, stMult: 1.18, speedMult: 1.0, instBonus: 10,
      desc: 'Sun God + Moon Goddess -> +5 ATK, +18% ST & +10 Music',
    },
    {
      id: 'magma_core', name: 'Magma Core', icon: '🌋',
      requires: ['volcano', 'bed_of_thorns'],
      atkBonus: 9, critBonus: 0.10, stMult: 1.0, speedMult: 1.0, instBonus: 0,
      desc: 'Volcano + Bed of Thorns -> +9 Blazing ATK & +10% Crit',
    },
    {
      id: 'verdant_ward', name: 'Verdant Ward', icon: '🌱',
      requires: ['ancient_oak', 'spring_nymph'],
      atkBonus: 4, critBonus: 0.0, stMult: 1.12, speedMult: 1.14, instBonus: 6,
      desc: 'Ancient Oak + Spring Nymph -> +4 ATK, +14% Speed & +12% ST',
    },
    {
      id: 'tempest_crown', name: 'Tempest Crown', icon: '👑',
      requires: ['zephyr_king', 'sacred_beast'],
      atkBonus: 5, critBonus: 0.10, stMult: 1.0, speedMult: 1.16, instBonus: 0,
      desc: 'Zephyr King + Sacred Beast -> +5 ATK, +16% Speed & +10% Crit',
    },
    {
      id: 'prism_sanctuary', name: 'Prism Sanctuary', icon: '💎',
      requires: ['ocean_spirit', 'sun_god'],
      atkBonus: 4, critBonus: 0.0, stMult: 1.16, speedMult: 1.0, instBonus: 12,
      desc: 'Ocean Spirit + Sun God -> +4 ATK, +16% ST & +12 Music',
    },
  ];

  /** 4 Playable Mana Instruments (Coin/Instrument Magic in 2.5D Combat — Press [I]) */
  const INSTRUMENTS = {
    harp:    { id: 'harp',    name: "Undine's Harp",    element: 'water', icon: '🎻', stCost: 35, color: '#3ea2d4', desc: 'Water Melody: Heals +24 HP & chills all room foes' },
    flute:   { id: 'flute',   name: "Sylphid's Flute",  element: 'wind',  icon: '🪈', stCost: 35, color: '#55b884', desc: 'Gale Aria: Fires 4 homing emerald wind notes' },
    drum:    { id: 'drum',    name: "Salamando's Drum", element: 'fire',  icon: '🥁', stCost: 35, color: '#e85d35', desc: 'Pyre Beat: 28 DMG fiery shockwave + Burn' },
    marimba: { id: 'marimba', name: "Gnome's Marimba",  element: 'earth', icon: '🎹', stCost: 35, color: '#c48b3b', desc: 'Geo Chime: 1.5s Stun on nearby foes + 15g bonus' },
  };

  /** 7-Day Fa'Diel Mana Calendar */
  const MANA_DAYS = [
    { id: 'mana_holy',  name: 'Mana Holy Day',  icon: '✨', element: 'light', bonus: '+25% Loot & +15% ST', lootBonus: 25, stBonus: 1.15, atkBonus: 0 },
    { id: 'salamander', name: 'Salamander Day', icon: '🔥', element: 'fire',  bonus: '+3 Fire/Melee ATK',    lootBonus: 0,  stBonus: 1.00, atkBonus: 3 },
    { id: 'undine',     name: 'Undine Day',     icon: '💧', element: 'water', bonus: '+20% Loot & Calm',     lootBonus: 20, stBonus: 1.05, atkBonus: 0 },
    { id: 'dryad',      name: 'Dryad Day',      icon: '🌿', element: 'earth', bonus: '+15% Loot & Vigor',    lootBonus: 15, stBonus: 1.05, atkBonus: 1 },
    { id: 'jinn',       name: 'Jinn Day',       icon: '🍃', element: 'wind',  bonus: '+25% ST Gauge Charge', lootBonus: 0,  stBonus: 1.25, atkBonus: 0 },
    { id: 'gnome',      name: 'Gnome Day',      icon: '◆',  element: 'earth', bonus: '+2 Impact ATK',        lootBonus: 10, stBonus: 1.00, atkBonus: 2 },
    { id: 'aura',       name: 'Day of Aura',    icon: '☾',  element: 'dark',  bonus: '+30% Rare Loot',       lootBonus: 30, stBonus: 1.10, atkBonus: 1 },
  ];

  /** 6 Collectible Artifacts (4 original + 2 Step-2 Artifacts incl. Boss Keep!) */
  const ARTIFACTS = {
    mailbox: {
      id: 'mailbox',
      name: 'Mailbox',
      landName: 'Home Treehouse',
      landType: 'hub',
      icon: '🏡',
      iconImg: 'assets/icons/artifact_mailbox.jpg',
      primaryElement: 'light',
      baseMana: { earth: 1, fire: 0, water: 1, wind: 1, light: 2, dark: 0 },
      radiation: { earth: 1, light: 1, water: 1 },
      encounterId: null,
      bgImage: 'assets/backgrounds/home_village.jpg',
      palette: { sky: '#f8ebd2', washA: '#99c98e', washB: '#f2c572', ground: '#87b06d' },
      flavor: 'A crooked painted mailbox. Every great fairytale begins at your own front gate.',
    },
    mossy_stone: {
      id: 'mossy_stone',
      name: 'Mossy Stone',
      landName: 'Whispering Woods',
      landType: 'dungeon',
      icon: '🌿',
      iconImg: 'assets/icons/artifact_mossy_stone.jpg',
      primaryElement: 'earth',
      baseMana: { earth: 3, fire: 0, water: 1, wind: 2, light: 1, dark: 0 },
      radiation: { earth: 2, water: 1, wind: 1 },
      encounterId: 'whispering_woods_glade',
      bgImage: 'assets/backgrounds/whispering_woods.jpg',
      palette: { sky: '#dff2dd', washA: '#6ab187', washB: '#f2d98a', ground: '#6d9b5f' },
      flavor: 'A warm stone braided with singing ferns. Dewdrops whisper old riddles inside.',
    },
    flame_crystal: {
      id: 'flame_crystal',
      name: 'Flame Crystal',
      landName: 'Cinder Market',
      landType: 'dungeon',
      icon: '🔥',
      iconImg: 'assets/icons/artifact_flame_crystal.jpg',
      primaryElement: 'fire',
      baseMana: { earth: 1, fire: 3, water: 0, wind: 1, light: 1, dark: 1 },
      radiation: { fire: 2, light: 1, earth: 1 },
      encounterId: 'cinder_market_plaza',
      bgImage: 'assets/backgrounds/cinder_market.jpg',
      palette: { sky: '#fce3c8', washA: '#e07a5f', washB: '#f2cc8f', ground: '#b06d53' },
      flavor: 'A lantern-warm prism humming with bazaar chatter and crackling hearthsparks.',
    },
    sunken_bell: {
      id: 'sunken_bell',
      name: 'Sunken Bell',
      landName: 'Moonlit Marsh',
      landType: 'dungeon',
      icon: '🔔',
      iconImg: 'assets/icons/artifact_sunken_bell.jpg',
      primaryElement: 'water',
      baseMana: { earth: 1, fire: 0, water: 3, wind: 1, light: 0, dark: 2 },
      radiation: { water: 2, dark: 2, wind: 1 },
      encounterId: 'moonlit_marsh_bank',
      bgImage: 'assets/backgrounds/moonlit_marsh.jpg',
      palette: { sky: '#d5e4f5', washA: '#5f8bb8', washB: '#9e84c4', ground: '#56787e' },
      flavor: 'A tarnished silver bell that rings softly whenever frogs debate philosophy.',
    },
    amber_harp: {
      id: 'amber_harp',
      name: 'Amber Harp',
      landName: 'Singing Meadow',
      landType: 'dungeon',
      icon: '🎵',
      iconImg: 'assets/icons/artifact_amber_harp.jpg',
      primaryElement: 'wind',
      baseMana: { earth: 1, fire: 0, water: 2, wind: 3, light: 2, dark: 0 },
      radiation: { wind: 2, light: 2, water: 1 },
      encounterId: 'singing_meadow_hill',
      bgImage: 'assets/backgrounds/ancient_ruins.jpg',
      bgTint: 'rgba(255, 232, 148, 0.10)',
      palette: { sky: '#e6f5ea', washA: '#78c2ad', washB: '#ffe29a', ground: '#7eb36b' },
      flavor: 'Its golden strings hum on their own whenever dandelion seeds drift past.',
    },
    crown_of_thorns: {
      id: 'crown_of_thorns',
      name: 'Crown of Thorns',
      landName: 'Thornspire Keep',
      landType: 'boss',
      icon: '👑',
      iconImg: 'assets/icons/artifact_crown_of_thorns.jpg',
      primaryElement: 'dark',
      baseMana: { earth: 1, fire: 2, water: 0, wind: 1, light: 2, dark: 3 },
      radiation: { dark: 2, fire: 2, light: 1 },
      encounterId: 'thornspire_boss_hall',
      bgImage: 'assets/backgrounds/thornspire_keep.jpg',
      mapIcon: 'assets/map/castle_island.jpg',
      palette: { sky: '#e8d8ee', washA: '#7a528a', washB: '#e8906b', ground: '#6d586e' },
      flavor: 'A theatrical iron diadem left behind by an overly dramatic rose-armored knight.',
    },
    glass_prism: {
      id: 'glass_prism',
      name: 'Glass Prism',
      landName: 'Lumina Sanctuary',
      landType: 'dungeon',
      icon: '💎',
      iconImg: 'assets/icons/artifact_glass_prism.jpg',
      primaryElement: 'light',
      baseMana: { earth: 0, fire: 0, water: 2, wind: 1, light: 4, dark: 0 },
      radiation: { light: 3, water: 2 },
      encounterId: 'lumina_sanctuary_nave',
      bgImage: 'assets/backgrounds/lumina_sanctuary.jpg',
      mapIcon: 'assets/map/castle_island.jpg',
      palette: { sky: '#edf6ff', washA: '#7bb6e8', washB: '#fff0a6', ground: '#89a8c4' },
      flavor: 'A cathedral tear of sunlit glass that refracts forgotten wishes into rainbows.',
    },
    sand_hourglass: {
      id: 'sand_hourglass',
      name: 'Sand Hourglass',
      landName: 'Duma Dunes',
      landType: 'dungeon',
      icon: '⏳',
      iconImg: 'assets/icons/artifact_sand_hourglass.jpg',
      primaryElement: 'fire',
      baseMana: { earth: 2, fire: 3, water: 0, wind: 2, light: 1, dark: 0 },
      radiation: { fire: 2, wind: 2, earth: 1 },
      encounterId: 'duma_dunes_oasis',
      bgImage: 'assets/backgrounds/duma_dunes.jpg',
      palette: { sky: '#fff1d0', washA: '#e09f3e', washB: '#f4a261', ground: '#c9975b' },
      flavor: 'Golden grains tumble upward whenever desert winds carry a pirate ballad.',
    },
    mana_seed: {
      id: 'mana_seed',
      name: 'Seed of Mana',
      landName: 'Sanctuary of Mana',
      landType: 'finale',
      icon: '🌳',
      iconImg: 'assets/icons/artifact_mana_seed.jpg',
      primaryElement: 'light',
      baseMana: { earth: 3, fire: 3, water: 3, wind: 3, light: 5, dark: 3 },
      radiation: { earth: 2, fire: 2, water: 2, wind: 2, light: 3, dark: 2 },
      encounterId: 'mana_tree_sanctuary',
      bgImage: 'assets/backgrounds/mana_sanctuary.jpg',
      palette: { sky: '#f3f7e8', washA: '#55b884', washB: '#ffe28a', ground: '#6f9e6b' },
      flavor: 'A radiant acorn pulsing with the heartbeat of Fa\'Diel\'s ancient World Tree.',
    },
    ghost_compass: {
      id: 'ghost_compass',
      name: 'Ghostly Compass',
      landName: 'S.S. Buccaneer',
      landType: 'dungeon',
      icon: '⚓',
      iconImg: 'assets/icons/artifact_ghost_compass.jpg',
      primaryElement: 'water',
      baseMana: { earth: 0, fire: 1, water: 4, wind: 2, light: 0, dark: 3 },
      radiation: { water: 3, dark: 2, wind: 1 },
      encounterId: 'ss_buccaneer_deck',
      bgImage: 'assets/backgrounds/ss_buccaneer.jpg',
      palette: { sky: '#d4e2f0', washA: '#466a94', washB: '#8fbcd4', ground: '#78624d' },
      flavor: 'Its spectral needle always points toward the most dramatic pirate shanty.',
    },
    cuckoo_pendulum: {
      id: 'cuckoo_pendulum',
      name: 'Cuckoo Pendulum',
      landName: 'Junkyard of Echoes',
      landType: 'dungeon',
      icon: '🕰',
      iconImg: 'assets/icons/artifact_pocket_watch.jpg',
      primaryElement: 'earth',
      baseMana: { earth: 4, fire: 2, water: 0, wind: 3, light: 1, dark: 1 },
      radiation: { earth: 3, wind: 2, fire: 1 },
      encounterId: 'junkyard_clock_tower',
      bgImage: 'assets/backgrounds/junkyard_clockwork.jpg',
      palette: { sky: '#f2e8d5', washA: '#b0895e', washB: '#d9b977', ground: '#8c765a' },
      flavor: 'Tick-tock! Forgotten wind-up toys gather here to host endless midnight tea parties.',
    },
    astral_tear: {
      id: 'astral_tear',
      name: 'Astral Tear',
      landName: 'Jumi Starlight Core',
      landType: 'secret_boss',
      icon: '🌟',
      iconImg: 'assets/icons/artifact_astral_tear.jpg',
      primaryElement: 'light',
      baseMana: { earth: 3, fire: 3, water: 3, wind: 3, light: 5, dark: 5 },
      radiation: { light: 3, dark: 3, water: 2, wind: 2 },
      encounterId: 'jumi_starlight_arena',
      bgImage: 'assets/backgrounds/jumi_starlight_core.jpg',
      palette: { sky: '#e6e4fa', washA: '#6859a8', washB: '#8ee6e0', ground: '#59537d' },
      flavor: 'A luminous crystal core echoing the vows of the legendary Jumi Knights.',
    },
  };

  /** Step 4: Land-Make Adjacent World Resonance Synergies */
  const WORLD_RESONANCES = [
    {
      id: 'hearth_meadow',
      name: 'Hearth & Meadow',
      icon: '🌿',
      anchor: 'mailbox',
      partners: ['mossy_stone', 'amber_harp'],
      hpBonus: 15,
      atkBonus: 0,
      stMult: 1.0,
      lootBonus: 0,
      desc: 'Place Whispering Woods or Singing Meadow next to Home -> +15 Max HP',
    },
    {
      id: 'forge_embers',
      name: 'Forge of Embers',
      icon: '🔥',
      anchor: 'flame_crystal',
      partners: ['sunken_bell', 'sand_hourglass'],
      hpBonus: 0,
      atkBonus: 4,
      stMult: 1.0,
      lootBonus: 0,
      desc: 'Place Moonlit Marsh or Duma Dunes next to Cinder Market -> +4 Bonus ATK',
    },
    {
      id: 'star_cathedral',
      name: 'Cathedral of Stars',
      icon: '✦',
      anchor: 'glass_prism',
      partners: ['crown_of_thorns', 'mana_seed'],
      hpBonus: 0,
      atkBonus: 0,
      stMult: 1.2,
      lootBonus: 25,
      desc: 'Place Thornspire Keep or Sanctuary of Mana next to Lumina Sanctuary -> +20% ST & +25% Loot',
    },
    {
      id: 'sirens_tide',
      name: "Siren's Tide",
      icon: '⚓',
      anchor: 'sunken_bell',
      partners: ['ghost_compass'],
      hpBonus: 15,
      atkBonus: 0,
      stMult: 1.2,
      lootBonus: 0,
      desc: 'Place S.S. Buccaneer next to Moonlit Marsh -> +15 Max HP & +20% ST Charge',
    },
    {
      id: 'eternal_clockwork',
      name: 'Eternal Clockwork',
      icon: '🕰',
      anchor: 'cuckoo_pendulum',
      partners: ['astral_tear', 'mana_seed'],
      hpBonus: 0,
      atkBonus: 6,
      stMult: 1.0,
      lootBonus: 35,
      desc: 'Place Jumi Starlight Core or Sanctuary of Mana next to Junkyard -> +6 ATK & +35% Loot',
    },
  ];

  /** Enemies + Multi-Phase Boss (Lord Brambelot) */
  const ENEMIES = {
    bramble_slime: {
      id: 'bramble_slime', name: 'Bramble Slime', element: 'earth',
      portrait: 'assets/characters/teacup_spirit.jpg',
      maxHp: 42, atk: 8, speed: 74, color: '#5fa85a', accent: '#d4e884',
      radius: 22, windupSec: 0.48, lungeSpeed: 235,
      drops: { material: 'moss_fiber', essence: 'earth', gold: 14 },
    },
    cinder_imp: {
      id: 'cinder_imp', name: 'Cinder Imp', element: 'fire',
      maxHp: 50, atk: 11, speed: 96, color: '#d95338', accent: '#ffd166',
      radius: 20, windupSec: 0.42, lungeSpeed: 270,
      drops: { material: 'cinder_shard', essence: 'fire', gold: 20 },
    },
    marsh_wisp: {
      id: 'marsh_wisp', name: 'Lantern Wisp', element: 'water',
      maxHp: 56, atk: 12, speed: 88, color: '#548ec9', accent: '#c5a3ff',
      radius: 21, windupSec: 0.45, lungeSpeed: 255,
      drops: { material: 'moon_dew', essence: 'water', gold: 24 },
    },
    zephyr_sprite: {
      id: 'zephyr_sprite', name: 'Zephyr Sprite', element: 'wind',
      maxHp: 48, atk: 11, speed: 110, color: '#4db88c', accent: '#fff29c',
      radius: 19, windupSec: 0.38, lungeSpeed: 295,
      drops: { material: 'moss_fiber', essence: 'wind', gold: 22 },
    },
    lord_brambelot: {
      id: 'lord_brambelot', name: 'Lord Brambelot, Rose Knight', element: 'dark',
      portrait: 'assets/characters/boss_brambelot.jpg',
      isBoss: true,
      maxHp: 210, atk: 15, speed: 92, color: '#5c3b6e', accent: '#ff6b8b',
      radius: 32, windupSec: 0.56, lungeSpeed: 315,
      drops: { material: 'dragon_scale', essence: 'dark', gold: 85 },
    },
    prism_golem: {
      id: 'prism_golem', name: 'Prism Sentinel', element: 'light',
      maxHp: 64, atk: 13, speed: 84, color: '#7cc7f2', accent: '#fff3b0',
      radius: 23, windupSec: 0.44, lungeSpeed: 260,
      drops: { material: 'moon_dew', essence: 'light', gold: 32 },
    },
    sand_scorpion: {
      id: 'sand_scorpion', name: 'Dune Scorpion', element: 'fire',
      maxHp: 68, atk: 14, speed: 106, color: '#d99a38', accent: '#ff6b35',
      radius: 22, windupSec: 0.38, lungeSpeed: 300,
      drops: { material: 'cinder_shard', essence: 'fire', gold: 36 },
    },
    arch_dragon_aurelion: {
      id: 'arch_dragon_aurelion', name: "Arch-Dragon Aurelion, Mana's Echo", element: 'light',
      portrait: 'assets/characters/boss_aurelion.jpg',
      isBoss: true, isFinale: true,
      maxHp: 310, atk: 17, speed: 98, color: '#e8b931', accent: '#72efdd',
      radius: 36, windupSec: 0.52, lungeSpeed: 335,
      drops: { material: 'star_quartz', essence: 'light', gold: 160 },
    },
    phantom_corsair: {
      id: 'phantom_corsair', name: 'Phantom Corsair', element: 'water',
      maxHp: 78, atk: 15, speed: 102, color: '#4d7ea8', accent: '#9be0ff',
      radius: 23, windupSec: 0.40, lungeSpeed: 295,
      drops: { material: 'clockwork_gear', essence: 'water', gold: 44 },
    },
    clockwork_doll: {
      id: 'clockwork_doll', name: 'Clockwork Marionette', element: 'earth',
      maxHp: 84, atk: 16, speed: 94, color: '#c48b3b', accent: '#ffe066',
      radius: 23, windupSec: 0.42, lungeSpeed: 280,
      drops: { material: 'clockwork_gear', essence: 'wind', gold: 48 },
    },
    jumi_guardian: {
      id: 'jumi_guardian', name: "Elazul's Shadow, Jumi Knight", element: 'light',
      portrait: 'assets/characters/boss_jumi_knight.jpg',
      isBoss: true, isSuperboss: true,
      maxHp: 420, atk: 20, speed: 118, color: '#6b5ce7', accent: '#72efdd',
      radius: 34, windupSec: 0.44, lungeSpeed: 370,
      drops: { material: 'astral_gem', essence: 'light', gold: 260 },
    },
    aegis_knight: {
      id: 'aegis_knight', name: 'Aegis Rose Knight', element: 'earth',
      role: 'shielded_knight', shieldFront: true,
      maxHp: 78, atk: 14, speed: 78, color: '#6b7b8c', accent: '#ffd166',
      radius: 25, windupSec: 0.50, lungeSpeed: 245,
      drops: { material: 'dragon_scale', forgeMaterial: 'lorimar_iron', essence: 'earth', gold: 42 },
    },
    astral_mage: {
      id: 'astral_mage', name: 'Astral Kiting Mage', element: 'light',
      role: 'kiting_mage', preferredRange: 230,
      maxHp: 58, atk: 13, speed: 102, color: '#6b5ce7', accent: '#72efdd',
      radius: 21, windupSec: 0.55, lungeSpeed: 0,
      drops: { material: 'moon_dew', forgeMaterial: 'mythril', essence: 'light', gold: 38 },
    },
    dryad_cleric: {
      id: 'dryad_cleric', name: 'Dryad Cleric Sprite', element: 'earth',
      role: 'healer_summoner', preferredRange: 245,
      maxHp: 54, atk: 10, speed: 94, color: '#55b884', accent: '#ffe896',
      radius: 20, windupSec: 0.72, lungeSpeed: 0,
      drops: { material: 'moss_fiber', forgeMaterial: 'dior_wood', essence: 'earth', gold: 36 },
    },
    thorn_wisp_add: {
      id: 'thorn_wisp_add', name: 'Briar Wisp', element: 'earth',
      isSummoned: true,
      maxHp: 28, atk: 8, speed: 112, color: '#78c982', accent: '#fff099',
      radius: 15, windupSec: 0.44, lungeSpeed: 250,
      drops: { material: 'moss_fiber', essence: 'earth', gold: 10 },
    },
    straw_dummy: {
      id: 'straw_dummy', name: 'Sir Strawsworth (Training Dummy)', element: 'earth',
      isDummy: true,
      maxHp: 9999, atk: 0, speed: 0, color: '#d9a441', accent: '#7cc47f',
      radius: 26, windupSec: 99, lungeSpeed: 0,
      drops: { material: 'moss_fiber', essence: 'earth', gold: 0 },
    },
  };

  /** Milestone 3: Telegraphed Boss Arena Set-Pieces (Dodgeable / Jumpable / Counterable Hazards!) */
  const BOSS_SET_PIECES = {
    lord_brambelot: {
      id: 'thorn_corridor',
      name: 'ROSE THORN CORRIDOR',
      icon: '🌹',
      color: '#ff5c8a',
      element: 'dark',
      telegraphSec: 1.15,
      pattern: 'lane_sweep',
      desc: 'Crimson bramble lanes erupt across top & bottom Z-lanes!',
    },
    arch_dragon_aurelion: {
      id: 'solar_lane_sweep',
      name: 'SOLAR MANA BEAM',
      icon: '☀',
      color: '#ffe066',
      element: 'light',
      telegraphSec: 1.2,
      pattern: 'center_beam',
      desc: 'Blazing golden laser beam sweeps across the central Z-lane!',
    },
    jumi_guardian: {
      id: 'prism_cross_pillars',
      name: 'PRISMATIC CROSS PILLARS',
      icon: '💎',
      color: '#72efdd',
      element: 'light',
      telegraphSec: 1.05,
      pattern: 'cross_pillars',
      desc: 'Twin vertical starlight pillars + horizontal prism beam lock onto Hero!',
    },
  };

  /** Milestone 3: Branching Multi-Room Dungeon Templates (North Secret Treasure + West Mana Spirit Shrine) */
  const DUNGEON_BRANCH_TEMPLATES = {
    secret_treasure: {
      id: 'secret_treasure',
      direction: 'north',
      title: 'Secret Treasure Vault',
      icon: '🗝',
      accent: '#ffe066',
      enemies: [
        { type: 'aegis_knight', x: 650, z: 360 },
        { type: 'dryad_cleric', x: 800, z: 325 },
      ],
      rewardForgeMaterials: ['mythril', 'dior_wood', 'lorimar_iron', 'dragonbone'],
      bonusGold: 55,
    },
    spirit_shrine: {
      id: 'spirit_shrine',
      direction: 'west',
      title: 'Mana Spirit Shrine',
      icon: '✨',
      accent: '#72efdd',
      enemies: [
        { type: 'astral_mage', x: 300, z: 350 },
      ],
      healPct: 0.45,
      stGain: 45,
      guaranteedSpirit: true,
    },
  };

  const ENCOUNTERS = {
    whispering_woods_glade: {
      id: 'whispering_woods_glade', title: 'Whispering Woods — Sunlit Glade', artifactId: 'mossy_stone',
      waves: [
        [{ type: 'bramble_slime', x: 640, z: 330 }, { type: 'bramble_slime', x: 760, z: 395 }],
        [{ type: 'bramble_slime', x: 680, z: 310 }, { type: 'bramble_slime', x: 785, z: 370 }, { type: 'bramble_slime', x: 620, z: 415 }],
      ],
    },
    cinder_market_plaza: {
      id: 'cinder_market_plaza', title: 'Cinder Market — Spice Courtyard', artifactId: 'flame_crystal',
      waves: [
        [{ type: 'cinder_imp', x: 660, z: 340 }, { type: 'dryad_cleric', x: 790, z: 395 }],
        [{ type: 'aegis_knight', x: 645, z: 350 }, { type: 'cinder_imp', x: 785, z: 390 }],
      ],
    },
    moonlit_marsh_bank: {
      id: 'moonlit_marsh_bank', title: 'Moonlit Marsh — Willow Pier', artifactId: 'sunken_bell',
      waves: [
        [{ type: 'marsh_wisp', x: 660, z: 335 }, { type: 'astral_mage', x: 790, z: 400 }],
        [{ type: 'marsh_wisp', x: 640, z: 320 }, { type: 'dryad_cleric', x: 790, z: 375 }, { type: 'bramble_slime', x: 710, z: 420 }],
      ],
    },
    singing_meadow_hill: {
      id: 'singing_meadow_hill', title: 'Singing Meadow — Dandelion Ridge', artifactId: 'amber_harp',
      waves: [
        [{ type: 'zephyr_sprite', x: 640, z: 325 }, { type: 'dryad_cleric', x: 790, z: 390 }],
        [{ type: 'zephyr_sprite', x: 650, z: 310 }, { type: 'astral_mage', x: 780, z: 365 }, { type: 'zephyr_sprite', x: 690, z: 420 }],
      ],
    },
    thornspire_boss_hall: {
      id: 'thornspire_boss_hall', title: 'Thornspire Keep — Rose Throne', artifactId: 'crown_of_thorns',
      waves: [
        [{ type: 'lord_brambelot', x: 720, z: 360 }],
      ],
    },
    lumina_sanctuary_nave: {
      id: 'lumina_sanctuary_nave', title: 'Lumina Sanctuary — Rainbow Nave', artifactId: 'glass_prism',
      waves: [
        [{ type: 'aegis_knight', x: 645, z: 335 }, { type: 'astral_mage', x: 795, z: 390 }],
        [{ type: 'prism_golem', x: 635, z: 315 }, { type: 'dryad_cleric', x: 785, z: 365 }, { type: 'prism_golem', x: 715, z: 420 }],
      ],
    },
    duma_dunes_oasis: {
      id: 'duma_dunes_oasis', title: 'Duma Dunes — Mirage Oasis', artifactId: 'sand_hourglass',
      waves: [
        [{ type: 'sand_scorpion', x: 650, z: 335 }, { type: 'astral_mage', x: 790, z: 400 }],
        [{ type: 'aegis_knight', x: 640, z: 325 }, { type: 'sand_scorpion', x: 790, z: 375 }, { type: 'dryad_cleric', x: 720, z: 420 }],
      ],
    },
    mana_tree_sanctuary: {
      id: 'mana_tree_sanctuary', title: 'Sanctuary of Mana — World Tree Canopy', artifactId: 'mana_seed',
      waves: [
        [{ type: 'prism_golem', x: 650, z: 330 }, { type: 'sand_scorpion', x: 780, z: 400 }],
        [{ type: 'arch_dragon_aurelion', x: 730, z: 360 }],
      ],
    },
    boss_rush_coliseum: {
      id: 'boss_rush_coliseum', title: "Sir Kettleton's Boss Rush Coliseum", artifactId: 'crown_of_thorns',
      isBossRush: true,
      waves: [
        [{ type: 'prism_golem', x: 650, z: 325 }, { type: 'sand_scorpion', x: 775, z: 400 }],
        [{ type: 'lord_brambelot', x: 730, z: 360 }],
        [{ type: 'arch_dragon_aurelion', x: 735, z: 360 }],
      ],
    },
    ss_buccaneer_deck: {
      id: 'ss_buccaneer_deck', title: 'S.S. Buccaneer — Ghostly Quarterdeck', artifactId: 'ghost_compass',
      waves: [
        [{ type: 'phantom_corsair', x: 650, z: 330 }, { type: 'marsh_wisp', x: 785, z: 395 }],
        [{ type: 'phantom_corsair', x: 640, z: 315 }, { type: 'phantom_corsair', x: 780, z: 380 }, { type: 'sand_scorpion', x: 710, z: 420 }],
      ],
    },
    junkyard_clock_tower: {
      id: 'junkyard_clock_tower', title: 'Junkyard of Echoes — Gear Spire', artifactId: 'cuckoo_pendulum',
      waves: [
        [{ type: 'clockwork_doll', x: 655, z: 335 }, { type: 'prism_golem', x: 785, z: 400 }],
        [{ type: 'clockwork_doll', x: 640, z: 315 }, { type: 'clockwork_doll', x: 790, z: 375 }, { type: 'phantom_corsair', x: 715, z: 420 }],
      ],
    },
    jumi_starlight_arena: {
      id: 'jumi_starlight_arena', title: 'Jumi Starlight Core — Prismatic Sanctum', artifactId: 'astral_tear',
      waves: [
        [{ type: 'jumi_guardian', x: 730, z: 360 }],
      ],
    },
    endless_mana_spire: {
      id: 'endless_mana_spire', title: 'Endless Mana Spire', artifactId: 'mana_seed',
      isEndless: true,
      waves: [
        [{ type: 'bramble_slime', x: 650, z: 330 }, { type: 'cinder_imp', x: 780, z: 400 }],
      ],
    },
    home_sparring_dojo: {
      id: 'home_sparring_dojo', title: 'Home Treehouse — Sparring Grounds', artifactId: 'mailbox',
      isDojo: true,
      waves: [
        [{ type: 'straw_dummy', x: 620, z: 360 }],
      ],
    },
  };

  /** Step 8: 5 Hand-Painted Hero Storybook Outfits */
  const HERO_OUTFITS = {
    classic:   { id: 'classic',   name: 'Domina Wanderer',  icon: '🧥', tunic: '#3d5a80', scarf: '#c84b4b', hair: '#6c3f2b', ribbon: '#e8b931' },
    forest:    { id: 'forest',    name: 'Dryad Ranger',     icon: '🌿', tunic: '#3b7a57', scarf: '#e8b931', hair: '#5a3825', ribbon: '#a8e6cf' },
    rose:      { id: 'rose',      name: 'Thornspire Rose',  icon: '🌹', tunic: '#5c3b6e', scarf: '#ff5c8a', hair: '#dce4f0', ribbon: '#ffd166' },
    celestial: { id: 'celestial', name: 'Mana Tree Oracle', icon: '☀',  tunic: '#e6d7a8', scarf: '#48e5e0', hair: '#d9a441', ribbon: '#ffffff' },
    jumi:      { id: 'jumi',      name: 'Starlight Jumi',   icon: '🌟', tunic: '#4b3f94', scarf: '#b689ff', hair: '#c5b8f2', ribbon: '#72efdd' },
  };

  /** Step 5 & 6: 6 Forgeable Workshop Relics & Accessories */
  const RELICS = {
    faerie_bell: {
      id: 'faerie_bell', name: 'Faerie Bell', icon: '🔔',
      costGold: 45, materialId: 'moss_fiber',
      atkBonus: 0, hpBonus: 0, stMult: 1.2, speedMult: 1.12, lootBonus: 0,
      parryWindowBonus: 0, hpRegen: 0,
      desc: '+20% ST Charge & +12% Move Speed',
    },
    mirror_charm: {
      id: 'mirror_charm', name: 'Mirror Charm', icon: '🪞',
      costGold: 65, materialId: 'moon_dew',
      atkBonus: 1, hpBonus: 10, stMult: 1.0, speedMult: 1.0, lootBonus: 0,
      parryWindowBonus: 0.14, hpRegen: 0,
      desc: 'Wider 0.38s Perfect Parry window & +50% Deflect DMG',
    },
    dragon_pendant: {
      id: 'dragon_pendant', name: 'Dragon Pendant', icon: '🐉',
      costGold: 85, materialId: 'dragon_scale',
      atkBonus: 5, hpBonus: 25, stMult: 1.0, speedMult: 1.0, lootBonus: 0,
      parryWindowBonus: 0, hpRegen: 0,
      desc: '+5 Fierce ATK & +25 Max HP',
    },
    corsair_coin: {
      id: 'corsair_coin', name: "Corsair's Lucky Coin", icon: '⚓',
      costGold: 95, materialId: 'clockwork_gear',
      atkBonus: 3, hpBonus: 10, stMult: 1.0, speedMult: 1.08, lootBonus: 45,
      parryWindowBonus: 0, hpRegen: 0,
      desc: '+45% Loot Bonus, +3 ATK & +8% Speed',
    },
    mana_ring: {
      id: 'mana_ring', name: 'Ring of Mana', icon: '💍',
      costGold: 120, materialId: 'star_quartz',
      atkBonus: 3, hpBonus: 15, stMult: 1.1, speedMult: 1.05, lootBonus: 30,
      parryWindowBonus: 0, hpRegen: 2.0,
      desc: 'Auto-Regen +2 HP/sec in battle, +3 ATK & +30% Loot',
    },
    jumi_core: {
      id: 'jumi_core', name: 'Jumi Tear Core', icon: '🌟',
      costGold: 180, materialId: 'astral_gem',
      atkBonus: 8, hpBonus: 30, stMult: 1.25, speedMult: 1.10, lootBonus: 35,
      parryWindowBonus: 0.08, hpRegen: 2.0,
      desc: 'Mythic Core: +8 ATK, +30 HP, +25% ST, Regen & Parry+',
    },
  };

  const MATERIALS = {
    moss_fiber:     { id: 'moss_fiber',     name: 'Moss Fiber',     atkBonus: 3,  desc: 'Supple forest twine (+3 ATK)' },
    cinder_shard:   { id: 'cinder_shard',   name: 'Cinder Shard',   atkBonus: 5,  desc: 'Warm volcanic glass (+5 ATK)' },
    moon_dew:       { id: 'moon_dew',       name: 'Moon Dew',       atkBonus: 6,  desc: 'Luminous marsh silver (+6 ATK)' },
    dragon_scale:   { id: 'dragon_scale',   name: 'Dragon Scale',   atkBonus: 9,  desc: 'Iridescent rose-gold scale (+9 ATK)' },
    clockwork_gear: { id: 'clockwork_gear', name: 'Clockwork Gear', atkBonus: 10, desc: 'Precision brass cog (+10 ATK)' },
    star_quartz:    { id: 'star_quartz',    name: 'Star Quartz',    atkBonus: 12, desc: 'Mana Tree radiant crystal (+12 ATK)' },
    astral_gem:     { id: 'astral_gem',     name: 'Astral Gem',     atkBonus: 15, desc: 'Jumi Knight starlight core (+15 ATK)' },
  };

  /** Milestone 3: Classic Legend of Mana Blacksmithing Materials (Weapons & Armor!) */
  const FORGE_MATERIALS = {
    iron: {
      id: 'iron', name: 'Iron', icon: '⛏', tier: 1, costGold: 20,
      weaponAtkBonus: 0, critBonus: 0, stMultBonus: 0,
      armorDefBonus: 2, armorHpBonus: 0,
      color: '#9aa5b1', auraBase: '#c8d6e5',
      desc: 'Sturdy traveler iron (Base Weapon · 2 DEF Armor)',
    },
    dior_wood: {
      id: 'dior_wood', name: 'Dior Wood', icon: '🪵', tier: 2, costGold: 45,
      weaponAtkBonus: 4, critBonus: 0.02, stMultBonus: 0.12,
      armorDefBonus: 4, armorHpBonus: 12,
      color: '#74b87e', auraBase: '#98f5c1',
      desc: 'Sacred spiritwood (+4 ATK / +12% ST · Armor +4 DEF, +12 HP)',
    },
    mythril: {
      id: 'mythril', name: 'Mythril', icon: '🔷', tier: 3, costGold: 65,
      weaponAtkBonus: 6, critBonus: 0.05, stMultBonus: 0.06,
      armorDefBonus: 6, armorHpBonus: 18,
      color: '#8fd8ff', auraBase: '#72efdd',
      desc: 'Silvery mana alloy (+6 ATK / +5% Crit · Armor +6 DEF, +18 HP)',
    },
    lorimar_iron: {
      id: 'lorimar_iron', name: 'Lorimar Iron', icon: '🧊', tier: 4, costGold: 85,
      weaponAtkBonus: 8, critBonus: 0.04, stMultBonus: 0.08,
      armorDefBonus: 9, armorHpBonus: 26,
      color: '#6b94c7', auraBase: '#5cc8ff',
      desc: 'Frost-forged glacial iron (+8 ATK · Armor +9 DEF, +26 HP)',
    },
    dragonbone: {
      id: 'dragonbone', name: 'Dragonbone', icon: '🦴', tier: 5, costGold: 115,
      weaponAtkBonus: 12, critBonus: 0.08, stMultBonus: 0.15,
      armorDefBonus: 12, armorHpBonus: 36,
      color: '#f4a261', auraBase: '#ffd166',
      desc: 'Legendary wyrm ivory (+12 ATK / +8% Crit · Armor +12 DEF, +36 HP)',
    },
    obsidian: {
      id: 'obsidian', name: 'Obsidian', icon: '🖤', tier: 3, costGold: 72,
      weaponAtkBonus: 7, critBonus: 0.08, stMultBonus: 0.06,
      armorDefBonus: 5, armorHpBonus: 10,
      color: '#4c3f59', auraBase: '#a970ff',
      desc: 'Volcanic glass edge (+7 ATK / +8% Crit · Armor +5 DEF, +10 HP)',
    },
    alumina: {
      id: 'alumina', name: 'Alumina', icon: '✨', tier: 4, costGold: 95,
      weaponAtkBonus: 8, critBonus: 0.04, stMultBonus: 0.15,
      armorDefBonus: 8, armorHpBonus: 24,
      color: '#c9e0ff', auraBase: '#fff3b0',
      desc: 'Radiant prism alloy (+8 ATK / +15% ST · Armor +8 DEF, +24 HP)',
    },
    adamantite: {
      id: 'adamantite', name: 'Adamantite', icon: '💠', tier: 5, costGold: 145,
      weaponAtkBonus: 14, critBonus: 0.10, stMultBonus: 0.18,
      armorDefBonus: 14, armorHpBonus: 42,
      color: '#4cc9a6', auraBase: '#72efdd',
      desc: 'Apex Legend of Mana metal (+14 ATK / +10% Crit / +18% ST · +14 DEF)',
    },
  };

  /** Milestone 3: Full 8-Spirit Blacksmithing Infusion Recipes (Wisp..Undine) */
  const SPIRIT_FORGE_RECIPES = {
    wisp: {
      id: 'wisp', name: 'Wisp', icon: '☀', element: 'light', color: '#fff099',
      auraName: 'Solar Dawn',
      weapon: { atk: 3, crit: 0.03, stMult: 0.05, speed: 0 },
      armor:  { def: 2, hp: 4, resistEl: 'light', resistPct: 20 },
      desc: 'Radiant Light (+3 ATK/+3% Crit · Armor +2 DEF, +20% Light Res)',
    },
    shade: {
      id: 'shade', name: 'Shade', icon: '☾', element: 'dark', color: '#9b7bff',
      auraName: 'Umbral Eclipse',
      weapon: { atk: 4, crit: 0.05, stMult: 0, speed: 0 },
      armor:  { def: 2, hp: 4, resistEl: 'dark', resistPct: 20 },
      desc: 'Twilight Edge (+4 ATK/+5% Crit · Armor +2 DEF, +20% Dark Res)',
    },
    dryad: {
      id: 'dryad', name: 'Dryad', icon: '🌿', element: 'earth', color: '#6ad191',
      auraName: 'Verdant Bloom',
      weapon: { atk: 2, crit: 0.01, stMult: 0.10, speed: 0 },
      armor:  { def: 3, hp: 10, resistEl: 'earth', resistPct: 20 },
      desc: 'Living Mana (+2 ATK/+10% ST · Armor +3 DEF, +10 HP, +20% Earth Res)',
    },
    aura: {
      id: 'aura', name: 'Aura', icon: '✨', element: 'light', color: '#ffd166',
      auraName: 'Gilded Radiance',
      weapon: { atk: 3, crit: 0.06, stMult: 0.04, speed: 0 },
      armor:  { def: 4, hp: 6, resistAllPct: 10 },
      desc: 'Gold Spirit (+3 ATK/+6% Crit · Armor +4 DEF, +10% All Res)',
    },
    sala: {
      id: 'sala', name: 'Sala', icon: '🔥', element: 'fire', color: '#ff6b4a',
      auraName: 'Crimson Blaze',
      weapon: { atk: 5, crit: 0.02, stMult: 0, speed: 0 },
      armor:  { def: 2, hp: 4, resistEl: 'fire', resistPct: 22 },
      desc: 'Salamander Flame (+5 ATK · Armor +2 DEF, +22% Fire Res)',
    },
    gnome: {
      id: 'gnome', name: 'Gnome', icon: '🪨', element: 'earth', color: '#d49b4b',
      auraName: 'Titan Amber',
      weapon: { atk: 4, crit: 0, stMult: 0.04, speed: 0 },
      armor:  { def: 5, hp: 8, resistEl: 'earth', resistPct: 22 },
      desc: 'Earth Bulwark (+4 ATK · Armor +5 DEF, +8 HP, +22% Earth Res)',
    },
    jinn: {
      id: 'jinn', name: 'Jinn', icon: '🍃', element: 'wind', color: '#7ee8b7',
      auraName: 'Zephyr Gale',
      weapon: { atk: 2, crit: 0.04, stMult: 0.04, speed: 0.07 },
      armor:  { def: 2, hp: 4, resistEl: 'wind', resistPct: 22 },
      desc: 'Tempest Speed (+2 ATK/+7% Spd · Armor +2 DEF, +22% Wind Res)',
    },
    undine: {
      id: 'undine', name: 'Undine', icon: '💧', element: 'water', color: '#5cc8ff',
      auraName: 'Tidal Prism',
      weapon: { atk: 3, crit: 0.02, stMult: 0.12, speed: 0 },
      armor:  { def: 3, hp: 8, resistEl: 'water', resistPct: 22 },
      desc: 'Flowing Grace (+3 ATK/+12% ST · Armor +3 DEF, +8 HP, +22% Water Res)',
    },
  };

  /** Step 3 & 6: 3 Hatchable Monster Corral Pet Species + Lv.5+ Ascended Evolutions! */
  const PET_SPECIES = {
    rabite: {
      id: 'rabite', name: 'Mochi (Rabite)', icon: '🐰', color: '#ffda66',
      desc: 'Agile hop tackle & wide crystal vacuum',
      evolvedName: 'King Mochi (Royal Rabite)', evolvedIcon: '👑',
      evolvedDesc: 'Crowned shockwave leaps (+35% DMG & wide stun!)',
    },
    polter_box: {
      id: 'polter_box', name: 'Mimic (Polter Box)', icon: '📦', color: '#d98a36',
      desc: 'Chomp bites grant +5g bonus Lucre on hit!',
      evolvedName: 'Gilded Emperor Chest', evolvedIcon: '💎',
      evolvedDesc: 'Bejeweled chomps grant +15g Lucre & +35% DMG!',
    },
    land_dragon: {
      id: 'land_dragon', name: 'Emberling (Dragon)', icon: '🐉', color: '#e04f3e',
      desc: 'Breathes scorching fireballs + Burn DoT',
      evolvedName: 'Solar Wyrm Aurelia', evolvedIcon: '🔥',
      evolvedDesc: 'Fires TRIPLE radiant fireballs with intense Burn!',
    },
    lullabud: {
      id: 'lullabud', name: 'Lullabud', icon: '🌱', color: '#82c91e',
      desc: 'Soothing pollen regen aura & vine tackles',
      evolvedName: 'Bloomwarden Lullabud', evolvedIcon: '🌺',
      evolvedDesc: 'Radiant World-Tree Dryadling healing blossoms!',
    },
    mushboom: {
      id: 'mushboom', name: 'Mushboom', icon: '🍄', color: '#ff922b',
      desc: 'Explosive cinder spores + Burn burst',
      evolvedName: 'Volcano Cap Mushboom', evolvedIcon: '💥',
      evolvedDesc: 'Pyre Mycelium magma blasts & heavy ST surge!',
    },
    sahagin: {
      id: 'sahagin', name: 'Sahagin', icon: '🐟', color: '#4dabf7',
      desc: 'Tidal trident thrusts & defensive ward',
      evolvedName: 'Tideblade Sahagin', evolvedIcon: '🔱',
      evolvedDesc: 'Abyssal Leviathan lancer sweeps with Chill!',
    },
    siren_sprite: {
      id: 'siren_sprite', name: 'Siren Sprite', icon: '🫧', color: '#74c0fc',
      desc: 'Prism bubble shield & ST melody wave',
      evolvedName: 'Undine Pearl Maiden', evolvedIcon: '🐚',
      evolvedDesc: 'Celestial Coral aegis with rapid ST recharge!',
    },
    chobin_hood: {
      id: 'chobin_hood', name: 'Chobin Hood', icon: '🏹', color: '#63e6be',
      desc: 'Swift gale arrow volley & move speed aura',
      evolvedName: 'Tempest Marksman Chobin', evolvedIcon: '🌪',
      evolvedDesc: 'Sylphid Phantom arrow storms with high Crit!',
    },
    clockwork_owl: {
      id: 'clockwork_owl', name: 'Clockwork Owl', icon: '🦉', color: '#72efdd',
      desc: 'Precision cyclone dive & ST dynamo',
      evolvedName: 'Aether Gear Strigoi', evolvedIcon: '⚙',
      evolvedDesc: 'Chrono-Wing Astral Owl rapid ST charge!',
    },
    starlight_kirin: {
      id: 'starlight_kirin', name: 'Starlight Kirin', icon: '🦄', color: '#ffe066',
      desc: 'Radiant horn beam & critical insight aura',
      evolvedName: 'Lumina Dawn Kirin', evolvedIcon: '☀',
      evolvedDesc: 'Astral Halo Sovereign radiant crit beam!',
    },
    shadow_zero: {
      id: 'shadow_zero', name: 'Shadow Zero', icon: '🦇', color: '#9775fa',
      desc: 'Phantom eclipse slashes & swift crits',
      evolvedName: 'Nightblade Zero-II', evolvedIcon: '🌙',
      evolvedDesc: 'Abyssal Eclipse Phantom shadow frenzy!',
    },
    imp_trickster: {
      id: 'imp_trickster', name: 'Imp Trickster', icon: '😈', color: '#b197fc',
      desc: 'Hex spark barrages & boss stagger disruption',
      evolvedName: 'Hexmaster Imp', evolvedIcon: '🔮',
      evolvedDesc: 'Nether Jester Archon hex storms & stagger boost!',
    },
  };

  /** Step 3: Trent's Orchard Produce & Workshop Golem Logic Blocks */
  const PRODUCE_NAMES = ['Bellgrapes', 'Bumpkin', 'Gold Clover', 'Sweet Moai'];

  const GOLEM_LOGIC = {
    striker:  { id: 'striker',  name: 'Striker',  icon: '🥊', desc: 'High-impact Rocket Punch melee assault' },
    guardian: { id: 'guardian', name: 'Guardian', icon: '🛡', desc: '115px Aegis Slam shockwave + 1.4s Stun' },
    laser:    { id: 'laser',    name: 'Laser',    icon: '⚡', desc: 'Long-range piercing turquoise Logic Beam' },
  };

  const SHOP_WARES = [
    { id: 'buy_egg',      name: 'Mystery Monster Egg', icon: '🥚', cost: 45, kind: 'egg',      desc: 'Hatch a new Pet species in your Corral!' },
    { id: 'buy_produce',  name: 'Orchard Fruit Basket',icon: '🍇', cost: 20, kind: 'produce',  desc: '+2 Fresh Produce to level up your Pet' },
    { id: 'buy_cinder',   name: 'Cinder Shard',        icon: '🪨', cost: 35, kind: 'material', itemId: 'cinder_shard', desc: '+5 ATK Tempering Material' },
    { id: 'buy_scale',    name: 'Dragon Scale',        icon: '🐉', cost: 75, kind: 'material', itemId: 'dragon_scale', desc: '+9 ATK Legendary Material' },
    { id: 'buy_quartz',   name: 'Star Quartz',         icon: '💎', cost: 110,kind: 'material', itemId: 'star_quartz',  desc: '+12 ATK Mana Tree Shard' },
    { id: 'buy_light_es', name: 'Light Essence',       icon: '☀',  cost: 30, kind: 'essence',  itemId: 'light', desc: 'Lumina Essence for Boss-slaying Temper' },
    { id: 'buy_dark_es',  name: 'Dark Essence',        icon: '☾',  cost: 30, kind: 'essence',  itemId: 'dark',  desc: 'Shade Essence for Life-Leech Temper' },
    { id: 'buy_dior',     name: 'Dior Wood Plank',     icon: '🪵', cost: 40, kind: 'forgeMaterial', itemId: 'dior_wood',    desc: 'Classic LoM Wood for Weapon/Armor Forging' },
    { id: 'buy_mythril',  name: 'Mythril Ingot',       icon: '🔷', cost: 60, kind: 'forgeMaterial', itemId: 'mythril',      desc: 'Silvery Alloy for High-Crit Forging' },
    { id: 'buy_lorimar',  name: 'Lorimar Iron Bar',    icon: '🧊', cost: 80, kind: 'forgeMaterial', itemId: 'lorimar_iron', desc: 'Glacial Iron for Heavy Armor & Blades' },
    { id: 'buy_dragbone', name: 'Dragonbone Fossil',   icon: '🦴', cost: 110,kind: 'forgeMaterial', itemId: 'dragonbone',   desc: 'Legendary Wyrm Bone for Mythic Forging' },
    { id: 'buy_obsidian', name: 'Obsidian Shard',      icon: '🖤', cost: 70, kind: 'forgeMaterial', itemId: 'obsidian',     desc: 'Volcanic Glass for High-Crit Blades & Drums' },
    { id: 'buy_alumina',  name: 'Alumina Bar',         icon: '✨', cost: 92, kind: 'forgeMaterial', itemId: 'alumina',      desc: 'Radiant Alloy for ST Forging & Chimes' },
    { id: 'buy_adamant',  name: 'Adamantite Ore',      icon: '💠', cost: 140,kind: 'forgeMaterial', itemId: 'adamantite',   desc: 'Apex Mana Metal for Sovereign Gear' },
  ];

  const NPC_BANTER = [
    { icon: '🫖', portrait: 'assets/characters/teacup_spirit.jpg', name: 'Sir Kettleton', line: '"A proper hero never fights on an empty teacup! Have you tried timing your Guard [L] for a golden Parry?"' },
    { icon: '🐱', portrait: 'assets/characters/npc_peddler_pip.jpg', name: 'Peddler Pip',   line: '"Psst! Slot 3 Mystic Cards at the Anvil—adding a 4th slides the oldest out, just like old Fa\'Diel masters do!"' },
    { icon: '🐸', portrait: 'assets/characters/npc_baron_ribbit.jpg', name: 'Baron Ribbit',  line: '"Watch how adjacent Lands radiate Elemental Mana across the 6×6 parchment. High Mana spawns Mana-Crowned Elites..."' },
    { icon: '🧚', portrait: 'assets/characters/npc_pippin_faerie.jpg', name: 'Pippin',        line: '"Teehee! Press [I] near a hovering Mana Spirit in battle to charm it for a Spirit Coin—and press [R] during Synchro for a Dual-Tech Unite Art!"' },
    { icon: '💎', portrait: 'assets/characters/npc_sister_prism.jpg', name: 'Sister Prism',  line: '"Aligning complementary Lands side-by-side awakens ancient World Resonances that link your map in golden ley-lines!"' },
    { icon: '⏳', portrait: 'assets/characters/npc_captain_dune.jpg', name: 'Captain Dune',  line: '"Har! Seeking real glory, matey? Press [F] at 50% ST to ignite Mana Overdrive—or flip on No Future Mode for 2× Lucre!"' },
  ];

  /** Step 7: Elemental Spirit Altar Permanent Blessings */
  const SPIRIT_BLESSINGS = [
    { id: 'blessing_vigor',  name: 'Spirit Vigor',   icon: '♥',  costCoins: 2, hpBonus: 12, atkBonus: 0, lootBonus: 0,  desc: 'Permanent +12 Max HP (stackable up to 3×)' },
    { id: 'blessing_might',  name: 'Spirit Might',   icon: '⚔',  costCoins: 2, hpBonus: 0,  atkBonus: 3, lootBonus: 0,  desc: 'Permanent +3 Base ATK (stackable up to 3×)' },
    { id: 'blessing_fortune',name: 'Spirit Fortune', icon: '🪙', costCoins: 2, hpBonus: 0,  atkBonus: 0, lootBonus: 15, desc: 'Permanent +15% Loot Bonus (stackable up to 3×)' },
  ];

  /** Step 7: 10 Storybook Achievement Trophies */
  const ACHIEVEMENTS = [
    { id: 'first_land',       icon: '🗺', title: "Cartographer's Ink",  desc: 'Place your first Adventure Land beside Home' },
    { id: 'resonance_master', icon: '🌿', title: 'Harmonic Weaver',     desc: 'Awaken 2 or more World Resonances on the 6×6 map' },
    { id: 'master_smith',     icon: '⚒',  title: 'Anvil Virtuoso',      desc: 'Temper a weapon to +3 or higher at Home' },
    { id: 'pet_whisperer',    icon: '👑', title: 'Corral Ascension',    desc: 'Evolve your Monster Corral Pet at Lv.5+' },
    { id: 'golem_architect',  icon: '⚙',  title: 'Clockwork Savant',    desc: 'Upgrade your Golem to Tier 3 Adamant' },
    { id: 'relic_collector',  icon: '💍', title: 'Relic Connoisseur',   desc: 'Forge 3 or more Workshop Relics' },
    { id: 'combo_master',     icon: '⚡', title: 'Mana Maestro',        desc: 'Reach a 15+ Hit Style Combo in combat' },
    { id: 'coliseum_champ',   icon: '🏆', title: 'Teacup Champion',     desc: "Clear Sir Kettleton's Boss Rush Coliseum" },
    { id: 'mana_tree_hero',   icon: '🌳', title: 'Child of the Mana Tree', desc: 'Clear the Sanctuary of Mana Grand Finale' },
    { id: 'jumi_legend',      icon: '🌟', title: 'Radiant Jumi Master', desc: "Vanquish Elazul's Shadow in the Jumi Starlight Core" },
    { id: 'weapon_grandmaster', icon: '⚔', title: 'Weapon Grandmaster', desc: 'Reach Mastery Lv.5 on any of the 6 Weapon Classes' },
    { id: 'spire_climber',    icon: '🗼', title: 'Spire Ascendant',     desc: 'Reach Floor 5 or higher in the Endless Mana Spire' },
    { id: 'shadowstep_master',icon: '💨', title: 'Shadowstep Virtuoso', desc: 'Land 3+ Perfect Shadowstep Dodges in battle' },
    { id: 'air_acrobat',      icon: '✦',  title: 'Skyward Juggler',     desc: 'Land 5+ Air-Juggle strikes on launched foes' },
    { id: 'prop_smasher',     icon: '🏺', title: 'Relic Wrecker',       desc: 'Smash 6+ Destructible Arena Props (Urns, Braziers, Shrooms)' },
    { id: 'poet_muse',        icon: '🌵', title: "Lil' Sprout's Muse",  desc: "Share 3+ completed tales with Lil' Sprout at Home" },
  ];

  /** Step 23: Hero Mana Constellation Passive Skill Tree (1 Starlight Point per Hero Level!) */
  const CONSTELLATION_STARS = [
    { id: 'blade_dancer',   icon: '⭐', name: 'Blade Dancer',       maxRank: 3, critPerRank: 0.04, desc: '+4% Lucky Crit Chance per rank' },
    { id: 'iron_buckler',   icon: '🛡', name: 'Iron Buckler',       maxRank: 3, hpPerRank: 10, parryPerRank: 0.03, desc: '+10 Max HP & wider Parry window per rank' },
    { id: 'virtuoso_bard',  icon: '🎵', name: 'Virtuoso Bard',      maxRank: 3, instPerRank: 5, stPerRank: 0.08, desc: '+5 Music Power & +8% ST Charge per rank' },
    { id: 'beast_tamer',    icon: '🐾', name: 'Beast Tamer',        maxRank: 3, allyPerRank: 0.15, desc: '+15% Pet & Golem ATK per rank' },
    { id: 'lucky_mapper',   icon: '🗺', name: 'Lucky Cartographer', maxRank: 3, lootPerRank: 12, desc: '+12% Gold & Loot Bonus per rank' },
    { id: 'overdrive_heart',icon: '🔥', name: 'Overdrive Heart',    maxRank: 3, atkPerRank: 2, odSecPerRank: 1.5, desc: '+2 Base ATK & +1.5s Overdrive duration per rank' },
  ];

  /** Overflow & Cross-System Starlight Point Exchanges (spend extra Starlight Points beyond the 18-point Constellation cap!) */
  const STARLIGHT_EXCHANGES = [
    { id: 'astral_might',            category: 'infusion', cost: 1, icon: '⚔', name: 'Astral Might Infusion',     desc: 'Permanent +2 Base ATK & +2 Music Power (stacks infinitely!)' },
    { id: 'astral_vitality',         category: 'infusion', cost: 1, icon: '❤', name: 'Astral Vitality Infusion',  desc: 'Permanent +15 Max HP & heal +15 HP (stacks infinitely!)' },
    { id: 'astral_fortune',          category: 'infusion', cost: 1, icon: '🍀', name: 'Astral Fortune Infusion',  desc: 'Permanent +5% Gold/Loot Bonus & +1% Lucky Crit (stacks!)' },
    { id: 'exchange_spirit_coins',   category: 'resource', cost: 1, icon: '✨', name: 'Spirit Coin Mint',          desc: 'Transmute 1 ★ into +3 Spirit Coins for Blessings & Star-Forge.' },
    { id: 'exchange_gold_vault',     category: 'resource', cost: 1, icon: '💰', name: 'Starlight Lucre Hoard',     desc: 'Transmute 1 ★ into +250g Lucre for Tempering, Estates & Shops.' },
    { id: 'exchange_jumi_shards',    category: 'resource', cost: 1, icon: '💎', name: 'Jumi Prism Shards',         desc: 'Transmute 1 ★ into +3 Jumi Shards for Gem-Core Polishing & Fusion.' },
    { id: 'exchange_astral_petals',  category: 'resource', cost: 1, icon: '🌸', name: 'Labyrinth Astral Petals',   desc: 'Transmute 1 ★ into +25 Astral Petals for Mana Tree Mastery.' },
    { id: 'exchange_kitchen_orchard',category: 'resource', cost: 1, icon: '🍲', name: 'Orchard & Pantry Harvest',  desc: 'Transmute 1 ★ into +4 Pantry Spices, +2 Produce & +25% Orchard Growth.' },
    { id: 'exchange_forge_bundle',   category: 'resource', cost: 2, icon: '⚒', name: 'Mythic Forge & 8-Spirit Pack', desc: 'Transmute 2 ★ into +1 Mythril, Dragonbone, Star Quartz, Astral Gem & +1 of all 8 Spirit Essences!' },
  ];

  /** Step 24: Optional Risk-Reward Storybook Challenge Seals (Stackable Mutators!) */
  const CHALLENGE_SEALS = [
    { id: 'swift_foes',     icon: '⚡', name: 'Seal of Gale',      goldBonusPct: 25, xpBonusPct: 25, desc: 'Foes move +25% faster -> +25% Gold & XP' },
    { id: 'glass_blade',    icon: '🩸', name: 'Seal of Glass',     goldBonusPct: 35, xpBonusPct: 20, desc: '-25% Battle Max HP -> +20% ATK & +35% Gold' },
    { id: 'crowned_legion', icon: '👑', name: 'Seal of Crowns',    goldBonusPct: 30, xpBonusPct: 25, desc: 'Every Land spawns Mana-Crowned Elites & Chests! (+30% Gold)' },
    { id: 'boss_frenzy',    icon: '🔥', name: 'Seal of Encore',    goldBonusPct: 40, xpBonusPct: 30, desc: 'Bosses enrage earlier (70% HP) -> +40% Gold & +1 Spirit Coin on Boss KO!' },
  ];

  /** Step 16: Interactive Destructible 2.5D Arena Props */
  const ARENA_PROPS = {
    treasure_urn: {
      id: 'treasure_urn', name: 'Storybook Urn', icon: '🏺', color: '#d49a56', accent: '#ffe066',
      effect: 'gold_heal', desc: 'Shatters into Lucre coins & +15 HP Dewdrop!',
    },
    ember_brazier: {
      id: 'ember_brazier', name: 'Ember Brazier', icon: '🏮', color: '#e85d35', accent: '#ffd166',
      effect: 'fire_blast', desc: 'Explodes in a fiery shockwave burning nearby foes!',
    },
    mana_shroom: {
      id: 'mana_shroom', name: 'Glowcap Shroom', icon: '🍄', color: '#55b884', accent: '#72efdd',
      effect: 'st_burst', desc: 'Releases glowing spores granting +30% ST Gauge!',
    },
    crystal_pillar: {
      id: 'crystal_pillar', name: 'Prism Pillar', icon: '🔮', color: '#845ec2', accent: '#a8d8ff',
      effect: 'frost_stun', desc: 'Chimes with mana energy, chilling & stunning nearby foes!',
    },
  };

  /** Step 10: Dynamic Elemental Mana Weather driven by 6x6 Land-Make Radiation */
  const MANA_WEATHER = {
    earth: { id: 'earth', name: 'Falling Emerald Leaves', icon: '🍃', color: '#7cc47f', boon: '+10% Guard Defense' },
    fire:  { id: 'fire',  name: 'Rising Hearth Embers',   icon: '🔥', color: '#ff8a4c', boon: '+10% Heavy Attack DMG' },
    water: { id: 'water', name: 'Shimmering Mana Drizzle',icon: '💧', color: '#7cc7f2', boon: '+15% Music Heal & Chill' },
    wind:  { id: 'wind',  name: 'Dandelion Petal Gusts',  icon: '🌸', color: '#ffd1dc', boon: '+8% Hero Move Speed' },
    light: { id: 'light', name: 'Sunbeam Starlight Motes',icon: '✨', color: '#ffe88a', boon: '+10% ST Gauge Charge' },
    dark:  { id: 'dark',  name: 'Twilight Fireflies',     icon: '☾',  color: '#c9a6ff', boon: '+15% Loot Gold Drops' },
  };

  /** Step 10 & Step 30: Sir Kettleton's Town Noticeboard Fairytale Errands */
  const TOWN_ERRANDS = [
    { id: 'errand_slay',       icon: '⚔',  title: 'Glade Patrol',          desc: 'Defeat 3 monsters in combat',                target: 3, kind: 'kills',       rewardGold: 60,  rewardLabel: '+60g & +2 Produce',     bonus: { produce: 2 } },
    { id: 'errand_combo',      icon: '⚡', title: 'Combo Virtuoso',        desc: 'Reach an 8+ Hit Style Combo',                target: 8, kind: 'combo',       rewardGold: 85,  rewardLabel: '+85g & +1 Spirit Coin', bonus: { spiritCoins: 1 } },
    { id: 'errand_craft',      icon: '⚒',  title: 'Blacksmith Commission', desc: 'Temper a blade or forge a Relic',            target: 1, kind: 'craft',       rewardGold: 90,  rewardLabel: '+90g & +1 Moon Dew',    bonus: { material: 'moon_dew' } },
    { id: 'errand_spirit',     icon: '✨', title: 'Spirit Serenade',       desc: 'Charm a hovering Mana Spirit with [I]',      target: 1, kind: 'spirits',     rewardGold: 110, rewardLabel: '+110g & +1 Mystery Egg',bonus: { egg: 1 } },
    { id: 'errand_reactions',  icon: '💥', title: 'Alchemical Resonance',  desc: 'Trigger 3 Elemental Reactions in combat',    target: 3, kind: 'reactions',   rewardGold: 120, rewardLabel: '+120g & +1 Star Quartz',bonus: { material: 'star_quartz' } },
    { id: 'errand_spirit_call',icon: '🌟', title: 'Spirit Summoner',       desc: 'Unleash 2 Elemental Spirit Calls ([B])',     target: 2, kind: 'spiritCalls', rewardGold: 140, rewardLabel: '+140g & +1 Dragon Scale',bonus: { material: 'dragon_scale' } },
  ];

  const QUESTS = [
    {
      id: 'teapots_lost_whistle', title: "The Teapot's Lost Whistle", arc: 'Folktale I',
      npcName: 'Sir Kettleton', npcRole: 'Dramatic Talking Teapot', npcIcon: '🫖',
      npcPortrait: 'assets/characters/teacup_spirit.jpg',
      trigger: { requiredArtifacts: ['mailbox', 'mossy_stone'] },
      targetArtifactId: 'mossy_stone',
      introLine: 'Hark, noble traveler! Those bouncy Bramble Slimes pinched my brass whistle! How shall I boil dramatic tea without a proper shriek?!',
      outroLine: 'Fweet-fweet! My glorious whistle sings again! Pray take this Flame Crystal—it kept my saucer warm for a century!',
      rewards: { artifactId: 'flame_crystal', materials: { moss_fiber: 2 }, essences: { earth: 2, wind: 1 }, gold: 45 },
    },
    {
      id: 'embers_of_peddler_pip', title: 'Embers of the Cursed Merchant', arc: 'Folktale II',
      npcName: 'Peddler Pip', npcRole: 'Overcaffeinated Cat Merchant', npcIcon: '🐱',
      npcPortrait: 'assets/characters/npc_peddler_pip.jpg',
      trigger: { requiredArtifacts: ['mailbox', 'flame_crystal'] },
      targetArtifactId: 'flame_crystal',
      introLine: 'Meow-mercy! My spice stalls are sizzling with Cinder Imps! Chase them off and I shall part with a genuine Sunken Bell!',
      outroLine: 'Splendid footwork! My cinnamon is saved! Here—one genuine Sunken Bell, guaranteed 80% haunted and 100% resonant!',
      rewards: { artifactId: 'sunken_bell', materials: { cinder_shard: 2 }, essences: { fire: 2, light: 1 }, gold: 65 },
    },
    {
      id: 'frogs_of_the_silver_bell', title: 'The Philosopher Frogs', arc: 'Folktale III',
      npcName: 'Baron Ribbit', npcRole: 'Melancholic Marsh Poet', npcIcon: '🐸',
      npcPortrait: 'assets/characters/npc_baron_ribbit.jpg',
      trigger: { requiredArtifacts: ['mailbox', 'sunken_bell'] },
      targetArtifactId: 'sunken_bell',
      introLine: 'Ah, gentle blade... Lantern Wisps interrupt our midnight sonnets. Quiet them, and I shall gift you the Amber Harp.',
      outroLine: 'Peace returns to the reeds. Take this Amber Harp—the meadow winds remember every melody we forget.',
      rewards: { artifactId: 'amber_harp', materials: { moon_dew: 2 }, essences: { water: 2, dark: 2 }, gold: 80 },
    },
    {
      id: 'ballad_of_the_faerie_bard', title: 'Ballad of the Dandelion Bard', arc: 'Folktale IV',
      npcName: 'Pippin', npcRole: 'Mischievous Wind Faerie', npcIcon: '🧚',
      npcPortrait: 'assets/characters/npc_pippin_faerie.jpg',
      trigger: { requiredArtifacts: ['mailbox', 'amber_harp'] },
      targetArtifactId: 'amber_harp',
      introLine: 'Teehee! Zephyr Sprites tangled my harp strings! Untangle the ridge and I\'ll dare you with a Crown of Thorns!',
      outroLine: 'Bravo! Now let\'s see if you can out-dramatize Lord Brambelot himself—place this Crown of Thorns on your map!',
      rewards: { artifactId: 'crown_of_thorns', materials: { dragon_scale: 1 }, essences: { wind: 2, light: 2 }, gold: 95 },
    },
    {
      id: 'duel_of_thornspire', title: 'Duel of the Rose Knight', arc: 'Folktale V',
      npcName: 'Lord Brambelot', npcRole: 'Theatrical Boss Knight', npcIcon: '👑',
      npcPortrait: 'assets/characters/boss_brambelot.jpg',
      trigger: { requiredArtifacts: ['mailbox', 'crown_of_thorns'] },
      targetArtifactId: 'crown_of_thorns',
      introLine: 'At last—a worthy co-star! En garde, wanderer! Let our blades compose the grandest sonnet Fa\'Diel has ever beheld!',
      outroLine: 'Magnificent! A standing ovation! My thorns bow to your grace—take this Glass Prism to light the cathedral of stars!',
      rewards: { artifactId: 'glass_prism', materials: { dragon_scale: 2 }, essences: { light: 2, dark: 2, fire: 2 }, gold: 150 },
    },
    {
      id: 'weeping_stained_glass', title: 'The Weeping Stained Glass', arc: 'Folktale VI',
      npcName: 'Sister Prism', npcRole: 'Crystal Choir Keeper', npcIcon: '💎',
      npcPortrait: 'assets/characters/npc_sister_prism.jpg',
      trigger: { requiredArtifacts: ['mailbox', 'glass_prism'] },
      targetArtifactId: 'glass_prism',
      introLine: 'Hush, dear traveler... Our Prism Sentinels have grown lonely and fierce. Calm their light, and I will gift you Captain Dune\'s Hourglass.',
      outroLine: 'The nave shimmers in harmony again. Carry this Sand Hourglass—every golden grain remembers the road to the World Tree.',
      rewards: { artifactId: 'sand_hourglass', materials: { moon_dew: 2 }, essences: { light: 3, water: 2 }, gold: 165 },
    },
    {
      id: 'chronicles_of_sand_bard', title: 'Chronicles of the Sand Bard', arc: 'Folktale VII',
      npcName: 'Captain Dune', npcRole: 'Clockwork Sandship Captain', npcIcon: '⏳',
      npcPortrait: 'assets/characters/npc_captain_dune.jpg',
      trigger: { requiredArtifacts: ['mailbox', 'sand_hourglass'] },
      targetArtifactId: 'sand_hourglass',
      introLine: 'Ahoy, land-weaver! Dune Scorpions nicked my compass! Clear the Mirage Oasis and the legendary Seed of Mana is yours!',
      outroLine: 'Splendid swashbuckling! Here she be—the Seed of Mana! Plant it on your map to awaken the Sanctuary of Mana itself!',
      rewards: { artifactId: 'mana_seed', materials: { star_quartz: 1 }, essences: { fire: 2, wind: 2, light: 2 }, gold: 190 },
    },
    {
      id: 'awakening_of_mana_goddess', title: 'Awakening of the Mana Tree', arc: 'Grand Finale',
      npcName: 'Arch-Dragon Aurelion', npcRole: 'Guardian of the World Tree', npcIcon: '🌳',
      npcPortrait: 'assets/characters/boss_aurelion.jpg',
      trigger: { requiredArtifacts: ['mailbox', 'mana_seed'] },
      targetArtifactId: 'mana_seed',
      introLine: 'Child of the Storybook... You have woven hills, embers, songs, and companions into a living world. Now prove your heart beneath the Mana Tree!',
      outroLine: 'Radiant! The Mana Tree blooms across every tile you placed—and lo, a Ghostly Compass washes ashore for postgame voyages!',
      rewards: { artifactId: 'ghost_compass', materials: { star_quartz: 2, dragon_scale: 2 }, essences: { earth: 2, fire: 2, water: 2, wind: 2, light: 3, dark: 2 }, gold: 350 },
    },
    {
      id: 'ballad_of_sunken_galley', title: 'Ballad of the Sunken Galley', arc: 'Postgame I',
      npcName: 'First Mate Bones', npcRole: 'Polite Skeleton Buccaneer', npcIcon: '⚓',
      npcPortrait: 'assets/characters/npc_first_mate_bones.jpg',
      trigger: { requiredArtifacts: ['mailbox', 'ghost_compass'] },
      targetArtifactId: 'ghost_compass',
      introLine: 'Pardon the rattling, captain! Mutinous Phantom Corsairs stole our kettle! Calm the quarterdeck for a curious Cuckoo Pendulum.',
      outroLine: 'Much obliged! Take this Cuckoo Pendulum—it ticks to the heartbeat of a forgotten clockwork junkyard!',
      rewards: { artifactId: 'cuckoo_pendulum', materials: { clockwork_gear: 2 }, essences: { water: 3, dark: 2 }, gold: 240 },
    },
    {
      id: 'windup_tea_party', title: 'The Wind-Up Tea Party', arc: 'Postgame II',
      npcName: 'Professor Cogsworth', npcRole: 'Whimsical Clockmaker', npcIcon: '🕰',
      npcPortrait: 'assets/characters/npc_prof_cogsworth.jpg',
      trigger: { requiredArtifacts: ['mailbox', 'cuckoo_pendulum'] },
      targetArtifactId: 'cuckoo_pendulum',
      introLine: 'Oh dear, oh dear! My Clockwork Marionettes over-wound themselves! Tame the Gear Spire and I shall entrust you with the Astral Tear!',
      outroLine: 'Splendid calibration! Behold the Astral Tear—legend says the Jumi Starlight Knight waits within for a true master!',
      rewards: { artifactId: 'astral_tear', materials: { clockwork_gear: 2, star_quartz: 1 }, essences: { earth: 3, wind: 3 }, gold: 280 },
    },
    {
      id: 'elegy_of_crystal_knight', title: 'Elegy of the Crystal Knight', arc: 'Secret Superboss',
      npcName: "Elazul's Shadow", npcRole: 'Jumi Starlight Guardian', npcIcon: '🌟',
      npcPortrait: 'assets/characters/boss_jumi_knight.jpg',
      trigger: { requiredArtifacts: ['mailbox', 'astral_tear'] },
      targetArtifactId: 'astral_tear',
      introLine: 'So you have mastered Land, Song, Pet, and Golem... Show me the brilliance of your Jumi spirit in a duel beyond the stars!',
      outroLine: 'Unbelievable radiance... Your blade shines brighter than any jewel core. Fa\'Diel bows to its True Storybook Master!',
      rewards: { artifactId: null, materials: { astral_gem: 2 }, essences: { light: 4, dark: 4 }, gold: 500 },
    },
  ];

  /** Step 15: Branching Legend-of-Mana Fairytale Crossroads (Pre-Battle 2-Choice Events) */
  const STORYBOOK_EVENTS = {
    mossy_stone: {
      npcName: 'Teapo', npcRole: 'Sentient Porcelain Teapot', npcIcon: '🫖',
      portrait: 'assets/characters/teacup_spirit.jpg',
      prompt: '"Pssst! The mossy kettle just whistled! Care for a quick sip before braving the Bramble Slimes, or shall we forage wild mint?"',
      choices: [
        {
          id: 'tea_warmth', label: '🍵 Sip Dewdrop Tea',
          sub: 'Full Heal + Start with +35% ST Gauge',
          boon: { label: '🍵 Dewdrop Tea (+35% ST)', healPct: 0.35, startSt: 35 },
          diary: 'Shared a steaming cup of Dewdrop Tea with Teapo before entering Whispering Woods.',
        },
        {
          id: 'forage_mint', label: '🌿 Forage Wild Mint',
          sub: 'Gain +1 Moss Fiber & +15g now (Foes +12% faster)',
          grant: { gold: 15, material: 'moss_fiber' },
          boon: { label: '🌿 Mint Rush (+20% Loot)', lootPct: 20, enemySpeedMult: 1.12 },
          diary: 'Foraged wild mint with Teapo in Whispering Woods—the slimes smelled it and hurried over!',
        },
      ],
    },
    flame_crystal: {
      npcName: 'Peddler Pip', npcRole: 'Overcaffeinated Cat Merchant', npcIcon: '🐱',
      portrait: 'assets/characters/npc_peddler_pip.jpg',
      prompt: '"Meow-hey! My spice cart is still warm! Want a pinch of Lucky Saffron, or dare you sample my notorious Dragon Chili?"',
      choices: [
        {
          id: 'lucky_saffron', label: '🪙 Lucky Saffron (15g)',
          sub: 'Pay 15g -> +20% Crit Chance & +35% Gold Drops',
          costGold: 15,
          boon: { label: '🪙 Lucky Saffron (+20% Crit)', critBonus: 0.20, goldMult: 1.35 },
          diary: 'Bought a pinch of Lucky Saffron from Peddler Pip in Cinder Market.',
        },
        {
          id: 'dragon_chili', label: '🌶 Bite the Dragon Chili!',
          sub: '+25% Weapon ATK & Burn Power (Foes +15% ATK)',
          boon: { label: '🌶 Dragon Chili (+25% ATK)', atkMult: 1.25, enemyAtkMult: 1.15 },
          diary: 'Ate Peddler Pip\'s fiery Dragon Chili—my blade practically crackled with sparks!',
        },
      ],
    },
    sunken_bell: {
      npcName: 'Baron Ribbit', npcRole: 'Melancholic Marsh Poet', npcIcon: '🐸',
      portrait: 'assets/characters/npc_baron_ribbit.jpg',
      prompt: '"Croak... The mist sings in two keys tonight. Will you hum a harmony for the Spirits, or borrow my silver marsh-lantern?"',
      choices: [
        {
          id: 'marsh_harmony', label: '🎵 Hum a Spirit Counterpoint',
          sub: 'Guaranteed Mana Spirit appears in Wave 1 + +25% ST!',
          boon: { label: '🎵 Spirit Harmony (Spirit +25% ST)', forceSpirit: true, startSt: 25 },
          diary: 'Hummed a damp duet with Baron Ribbit, summoning a curious Mana Spirit to the marsh.',
        },
        {
          id: 'marsh_lantern', label: '🕯 Borrow Silver Lantern',
          sub: '+20% Move Speed & +15% Crit Chance through the fog',
          boon: { label: '🕯 Marsh Lantern (+20% Spd/+15% Crit)', speedMult: 1.20, critBonus: 0.15 },
          diary: 'Borrowed Baron Ribbit\'s tarnished silver lantern to pierce the Moonlit Marsh fog.',
        },
      ],
    },
    amber_harp: {
      npcName: 'Pippin', npcRole: 'Mischievous Wind Faerie', npcIcon: '🧚',
      portrait: 'assets/characters/npc_pippin_faerie.jpg',
      prompt: '"Teehee! Race me to the top of the dandelion ridge, or pluck a golden chord with me on the Amber Harp?"',
      choices: [
        {
          id: 'faerie_race', label: '🍃 Race the Wind Faerie',
          sub: '+22% Move Speed & Nimble Dash Recovery',
          boon: { label: '🍃 Faerie Tailwind (+22% Speed)', speedMult: 1.22, startSt: 20 },
          diary: 'Raced Pippin up Singing Meadow—dandelion puffs trailed behind my boots!',
        },
        {
          id: 'harp_duet', label: '🎶 Pluck an Amber Chord',
          sub: '+12 Instrument Power & Start with 75% ST!',
          boon: { label: '🎶 Amber Duet (+12 Music, 75% ST)', instBonus: 12, startSt: 35 },
          diary: 'Played a shimmering chord on Singing Meadow\'s Amber Harp with Pippin.',
        },
      ],
    },
    crown_of_thorns: {
      npcName: 'Sir Kettleton', npcRole: 'Chivalrous Tin Squire', npcIcon: '🫖',
      portrait: 'assets/characters/boss_brambelot.jpg',
      prompt: '"Hark! Lord Brambelot is rehearsing his monologue! Shall I polish thy buckler for parrying, or announce a Grand Theatrical Duel?"',
      choices: [
        {
          id: 'polished_buckler', label: '🛡 Polish Your Buckler',
          sub: 'Heal +35% HP & +25% ST Charge rate',
          boon: { label: '🛡 Gleaming Buckler (+25% ST Rate)', healPct: 0.35, stMult: 1.25 },
          diary: 'Sir Kettleton polished my guard-buckler to a mirror sheen before Thornspire Keep.',
        },
        {
          id: 'grand_duel', label: '🌹 Declare a Grand Encore!',
          sub: '+20% Weapon ATK & +40% Gold / Loot Bonus',
          boon: { label: '🌹 Grand Encore (+20% ATK/+40% Gold)', atkMult: 1.20, goldMult: 1.40 },
          diary: 'Declared a Grand Theatrical Duel at Thornspire Keep—Lord Brambelot applauded loudly!',
        },
      ],
    },
    glass_prism: {
      npcName: 'Sister Prism', npcRole: 'Crystal Choir Keeper', npcIcon: '💎',
      portrait: 'assets/characters/npc_sister_prism.jpg',
      prompt: '"Warm light refracts through seven panes. Do you seek the Choir\'s Mend, or the Prism\'s Radiant Edge?"',
      choices: [
        {
          id: 'choir_mend', label: '✨ Choir\'s Mend',
          sub: 'Restore +50% HP & Summon a Lumina Spirit',
          boon: { label: '✨ Choir\'s Mend (+Spirit)', healPct: 0.50, forceSpirit: true },
          diary: 'Paused beneath Lumina Sanctuary\'s stained glass to hear the Crystal Choir.',
        },
        {
          id: 'radiant_edge', label: '💎 Prism\'s Radiant Edge',
          sub: '+18% ATK & +18% Crit Chance',
          boon: { label: '💎 Radiant Edge (+18% ATK/Crit)', atkMult: 1.18, critBonus: 0.18 },
          diary: 'Refracted golden light along my blade inside Lumina Sanctuary.',
        },
      ],
    },
    sand_hourglass: {
      npcName: 'Captain Dune', npcRole: 'Clockwork Sandship Captain', npcIcon: '⏳',
      portrait: 'assets/characters/npc_captain_dune.jpg',
      prompt: '"Ahoy! The desert hourglass turns! Want a sip of Oasis Cactus Cider, or a shortcut across the whistling dunes?"',
      choices: [
        {
          id: 'oasis_cider', label: '🌵 Oasis Cactus Cider',
          sub: 'Heal +30% HP & +30% ST Gauge',
          boon: { label: '🌵 Oasis Cider (+30% ST)', healPct: 0.30, startSt: 30 },
          diary: 'Shared sparkling Cactus Cider with Captain Dune on the sandship deck.',
        },
        {
          id: 'dune_shortcut', label: '⏳ Wind-Sled Shortcut',
          sub: '+25% Move Speed & +35% Gold Drops',
          boon: { label: '⏳ Wind-Sled (+25% Spd/+35% Gold)', speedMult: 1.25, goldMult: 1.35 },
          diary: 'Rode Captain Dune\'s wind-sled straight into Duma Dunes Oasis!',
        },
      ],
    },
    mana_seed: {
      npcName: 'Mana Sprout', npcRole: 'Echo of the World Tree', npcIcon: '🌳',
      portrait: 'assets/characters/boss_aurelion.jpg',
      prompt: '"Every hill and lantern you placed sings beneath the boughs. Which memory of Fa\'Diel will you carry before Aurelion?"',
      choices: [
        {
          id: 'memory_hearth', label: '🏡 Memory of Home & Friends',
          sub: 'Full HP Restore + Start at 100% ST Gauge!',
          boon: { label: '🏡 Hearth Memory (Full HP & 100% ST)', healPct: 1.0, startSt: 60 },
          diary: 'Carried the warmth of Home Treehouse beneath the golden boughs of the Mana Tree.',
        },
        {
          id: 'memory_adventure', label: '⚔ Memory of Every Trail',
          sub: '+25% Weapon ATK & +20% Crit Chance',
          boon: { label: '⚔ Trailblazer Heart (+25% ATK/+20% Crit)', atkMult: 1.25, critBonus: 0.20 },
          diary: 'Carried the courage of every placed Land into the Sanctuary of Mana!',
        },
      ],
    },
    ghost_compass: {
      npcName: 'First Mate Bones', npcRole: 'Polite Skeleton Buccaneer', npcIcon: '⚓',
      portrait: 'assets/characters/npc_first_mate_bones.jpg',
      prompt: '"Rattle-ho, Captain! Fancy a mug of Ghostly Earl Grey, or shall we hoist the Jolly Resonance flag?"',
      choices: [
        {
          id: 'ghost_tea', label: '☕ Ghostly Earl Grey',
          sub: '+40% HP & Summon a Sea Spirit in Wave 1',
          boon: { label: '☕ Spectral Tea (+Spirit)', healPct: 0.40, forceSpirit: true },
          diary: 'Drank translucent Earl Grey with First Mate Bones aboard the S.S. Buccaneer.',
        },
        {
          id: 'jolly_flag', label: '🏴‍☠️ Hoist the Resonance Flag',
          sub: '+22% ATK & +50% Pirate Gold Plunder!',
          boon: { label: '🏴‍☠️ Pirate Plunder (+22% ATK/+50% Gold)', atkMult: 1.22, goldMult: 1.50 },
          diary: 'Hoisted the golden pennant on S.S. Buccaneer to a chorus of rattling cheers!',
        },
      ],
    },
    cuckoo_pendulum: {
      npcName: 'Professor Cogsworth', npcRole: 'Whimsical Clockmaker', npcIcon: '🕰',
      portrait: 'assets/characters/npc_prof_cogsworth.jpg',
      prompt: '"Tick-tock! I\'ve got two experimental mainsprings: Overclocked Tempo or Harmonic Chime. Which shall I wind?"',
      choices: [
        {
          id: 'overclock_spring', label: '⚙ Overclocked Mainspring',
          sub: '+25% Move Speed & +30% ST Charge Rate',
          boon: { label: '⚙ Overclocked (+25% Spd/+30% ST)', speedMult: 1.25, stMult: 1.30 },
          diary: 'Professor Cogsworth wound my boots with an Overclocked Mainspring!',
        },
        {
          id: 'harmonic_chime', label: '🔔 Harmonic Pendulum',
          sub: '+15 Instrument Power & +20% Crit Chance',
          boon: { label: '🔔 Harmonic Chime (+15 Music/+20% Crit)', instBonus: 15, critBonus: 0.20 },
          diary: 'Attuned my Mana Instrument to Professor Cogsworth\'s grand cuckoo chime.',
        },
      ],
    },
    astral_tear: {
      npcName: 'Pearl Echo', npcRole: 'Whisper of the Jumi', npcIcon: '🌟',
      portrait: 'assets/characters/boss_jumi_knight.jpg',
      prompt: '"A true Jumi duel asks what shines brightest inside your jewel core: Unyielding Grace, or Blazing Resolve?"',
      choices: [
        {
          id: 'jumi_grace', label: '💎 Unyielding Grace',
          sub: 'Full HP + Start at 100% ST + Mana Spirit Ally',
          boon: { label: '💎 Jumi Grace (Full HP/ST + Spirit)', healPct: 1.0, startSt: 60, forceSpirit: true },
          diary: 'Felt the calm gleam of a Jumi core before stepping into the Starlight Arena.',
        },
        {
          id: 'jumi_resolve', label: '🌟 Blazing Resolve',
          sub: '+30% ATK & +25% Crit Chance',
          boon: { label: '🌟 Jumi Resolve (+30% ATK/+25% Crit)', atkMult: 1.30, critBonus: 0.25 },
          diary: 'Ignited my starlight blade with Jumi Resolve for the duel beyond the stars!',
        },
      ],
    },
  };

  /** Step 15: Lil' Sprout ("Li'l Cactus") Whimsical 2-Line Diary Poems for Completed Episodes */
  const CACTUS_POEMS = {
    teapots_lost_whistle: {
      title: 'Leaf I: The Singing Teapot',
      lines: 'A teapot lost its lid in a wiggly mossy wood!\nHero bonked the slimes—now tea tastes extra good!',
    },
    embers_of_peddler_pip: {
      title: 'Leaf II: Cinnamon & Sparks',
      lines: 'Cat merchant sneezed pepper at imps made of flame!\nBazaar smelled like cookies when Hero won the game!',
    },
    frogs_of_the_silver_bell: {
      title: 'Leaf III: Midnight Ribbits',
      lines: 'Frogs wrote sad poetry under a silver bell!\nHero chased the lanterns—now the pond rhymes well!',
    },
    ballad_of_the_faerie_bard: {
      title: 'Leaf IV: Tangled Strings',
      lines: 'Wind faerie giggled while harp strings went twang!\nHero danced with breezes and the whole meadow sang!',
    },
    duel_of_thornspire: {
      title: 'Leaf V: The Dramatic Rose Knight',
      lines: 'Shiny purple knight gave a five-minute speech!\nHero parried roses—what a duel! Out of reach!',
    },
    weeping_stained_glass: {
      title: 'Leaf VI: Rainbow Cathedral',
      lines: 'Glass golems cried sparkles on the sunlit floor!\nHero hummed a lullaby and they smiled once more!',
    },
    chronicles_of_sand_bard: {
      title: 'Leaf VII: Desert Sailing',
      lines: 'A boat on the sand with no ocean in sight!\nHero saved the compass under golden sunlight!',
    },
    awakening_of_mana_goddess: {
      title: 'Leaf VIII: Heart of the World Tree',
      lines: 'Giant glowing dragon watched the whole map bloom!\nHero\'s song woke Mana—not a trace of gloom!',
    },
    ballad_of_sunken_galley: {
      title: 'Leaf IX: Polite Pirates',
      lines: 'Skeletons said pardon while swinging on the ropes!\nHero brewed them tea and raised their ghostly hopes!',
    },
    windup_tea_party: {
      title: 'Leaf X: Midnight Tick-Tock',
      lines: 'Clockwork dolls spun dizzy at the midnight chime!\nHero fixed the pendulum just in the nick of time!',
    },
    elegy_of_crystal_knight: {
      title: 'Leaf XI: Beyond the Stars',
      lines: 'Starlight knight twinkled like a storybook crown!\nHero shone the brightest in all Fa\'Diel town!',
    },
  };

  const SagaExpansion =
    typeof module !== 'undefined' && module.exports
      ? require('./saga_expansion.js')
      : (root.LOM && root.LOM.SagaExpansion) || null;
  if (SagaExpansion) {
    Object.assign(ARTIFACTS, SagaExpansion.SAGA_ARTIFACTS || {});
    Object.assign(ARTIFACT_SPIRIT_PROFILES, SagaExpansion.SAGA_SPIRIT_PROFILES || {});
    if (Array.isArray(SagaExpansion.SAGA_RESONANCES)) {
      WORLD_RESONANCES.push(...SagaExpansion.SAGA_RESONANCES);
    }
    Object.assign(ENEMIES, SagaExpansion.SAGA_ENEMIES || {});
    Object.assign(ENCOUNTERS, SagaExpansion.SAGA_ENCOUNTERS || {});
    if (Array.isArray(SagaExpansion.SAGA_QUESTS)) {
      QUESTS.push(...SagaExpansion.SAGA_QUESTS);
    }
    Object.assign(STORYBOOK_EVENTS, SagaExpansion.SAGA_STORYBOOK_EVENTS || {});
    Object.assign(CACTUS_POEMS, SagaExpansion.SAGA_CACTUS_POEMS || {});
  }

  const SagaEpilogue =
    typeof module !== 'undefined' && module.exports
      ? require('./saga_epilogue.js')
      : (root.LOM && root.LOM.SagaEpilogue) || null;
  if (SagaEpilogue) {
    Object.assign(ARTIFACTS, SagaEpilogue.SAGA_EPILOGUE_ARTIFACTS || {});
    Object.assign(ARTIFACT_SPIRIT_PROFILES, SagaEpilogue.SAGA_EPILOGUE_SPIRIT_PROFILES || {});
    if (Array.isArray(SagaEpilogue.SAGA_EPILOGUE_RESONANCES)) {
      WORLD_RESONANCES.push(...SagaEpilogue.SAGA_EPILOGUE_RESONANCES);
    }
    Object.assign(ENEMIES, SagaEpilogue.SAGA_EPILOGUE_ENEMIES || {});
    Object.assign(ENCOUNTERS, SagaEpilogue.SAGA_EPILOGUE_ENCOUNTERS || {});
    if (Array.isArray(SagaEpilogue.SAGA_EPILOGUE_QUESTS)) {
      QUESTS.push(...SagaEpilogue.SAGA_EPILOGUE_QUESTS);
    }
    Object.assign(STORYBOOK_EVENTS, SagaEpilogue.SAGA_EPILOGUE_STORYBOOK_EVENTS || {});
    Object.assign(CACTUS_POEMS, SagaEpilogue.SAGA_EPILOGUE_POEMS || {});
  }

  const GrandChronicle =
    typeof module !== 'undefined' && module.exports
      ? require('./grand_chronicle.js')
      : (root.LOM && root.LOM.GrandChronicle) || null;
  if (GrandChronicle) {
    if (Array.isArray(GrandChronicle.CHRONICLE_RESONANCES)) {
      WORLD_RESONANCES.push(...GrandChronicle.CHRONICLE_RESONANCES);
    }
    Object.assign(ENEMIES, GrandChronicle.CHRONICLE_ENEMIES || {});
    Object.assign(ENCOUNTERS, GrandChronicle.CHRONICLE_ENCOUNTERS || {});
    if (Array.isArray(GrandChronicle.CHRONICLE_QUESTS)) {
      QUESTS.push(...GrandChronicle.CHRONICLE_QUESTS);
    }
  }

  const FairytaleChronicles =
    typeof module !== 'undefined' && module.exports
      ? require('./fairytale_chronicles.js')
      : (root.LOM && root.LOM.FairytaleChronicles) || null;
  if (FairytaleChronicles) {
    Object.assign(STORYBOOK_EVENTS, FairytaleChronicles.CHRONICLE_STORYBOOK_EVENTS || {});
    Object.assign(CACTUS_POEMS, FairytaleChronicles.CHRONICLE_POEMS || {});
  }

  const InstrumentMagic =
    typeof module !== 'undefined' && module.exports
      ? require('./instrument_magic.js')
      : (root.LOM && root.LOM.InstrumentMagic) || null;
  if (InstrumentMagic && InstrumentMagic.EXTRA_INSTRUMENTS) {
    Object.assign(INSTRUMENTS, InstrumentMagic.EXTRA_INSTRUMENTS);
  }

  const NewGamePlus =
    typeof module !== 'undefined' && module.exports
      ? require('./new_game_plus.js')
      : (root.LOM && root.LOM.NewGamePlus) || null;
  if (NewGamePlus && NewGamePlus.EXCLUSIVE_NG_CARDS) {
    Object.assign(MYSTIC_CARDS, NewGamePlus.EXCLUSIVE_NG_CARDS);
  }

  const api = {
    SAVE_SCHEMA_VERSION,
    SAVE_STORAGE_KEY,
    AUDIO_SETTINGS_KEY,
    ASSET_MANIFEST,
    COMBAT_TUNING,
    EQUIPABLE_ABILITIES,
    SPECIAL_TECHNIQUES,
    WEAPON_STYLE_STS,
    ELEMENTS,
    MANA_SPIRITS,
    MANA_SPIRIT_META,
    ARTIFACT_SPIRIT_PROFILES,
    ELEMENT_COUNTERS,
    ELEMENT_META,
    WEAPON_CLASSES,
    MYSTIC_CARDS,
    FORGE_SYNERGIES,
    INSTRUMENTS,
    MANA_DAYS,
    ARTIFACTS,
    WORLD_RESONANCES,
    ENEMIES,
    BOSS_SET_PIECES,
    DUNGEON_BRANCH_TEMPLATES,
    ENCOUNTERS,
    MATERIALS,
    FORGE_MATERIALS,
    SPIRIT_FORGE_RECIPES,
    RELICS,
    HERO_OUTFITS,
    PET_SPECIES,
    PRODUCE_NAMES,
    GOLEM_LOGIC,
    SHOP_WARES,
    NPC_BANTER,
    SPIRIT_BLESSINGS,
    ACHIEVEMENTS,
    CONSTELLATION_STARS,
    STARLIGHT_EXCHANGES,
    CHALLENGE_SEALS,
    MANA_WEATHER,
    ARENA_PROPS,
    TOWN_ERRANDS,
    STORYBOOK_EVENTS,
    CACTUS_POEMS,
    QUESTS,
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.LOM = root.LOM || {};
    root.LOM.Schemas = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
