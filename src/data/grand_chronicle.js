/**
 * Fa'Diel Chronicles — Grand Chronicle Expansion.
 * Expands the game to:
 *   - 100 Reachable Episodic Quests (+45 new!)
 *   - 20 Story Arcs (+8 new!) & 16 Secret Encounters (+6 new!)
 *   - 26 World Resonances (+8 new!)
 *   - 65 Enemy & Boss Types (+8 mythic regulars + 8 new Multi-Phase Bosses = 20 Bosses!)
 *   - 20-Boss Eternal Pantheon Gauntlet ('eternal_20_boss_rush')
 *
 * Pure zero-build UMD/IIFE module merged into Schemas, WeaponStyles & StoryArcs.
 */
(function (root) {
  'use strict';

  const CHRONICLE_ENEMIES = {
    void_wyrmling: { id: 'void_wyrmling', name: 'Void Wyrmling', archetype: 'skirmisher', element: 'dark', hp: 280, atk: 34, xp: 120, gold: 110, speed: 130, color: '#3c096c', accent: '#c77dff', drops: { material: 'astral_gem', essence: 'dark', gold: 110 } },
    astral_golem: { id: 'astral_golem', name: 'Astral Golem', archetype: 'tank', element: 'light', hp: 360, atk: 36, xp: 135, gold: 125, speed: 82, color: '#7b2cbf', accent: '#ffe066', drops: { material: 'star_quartz', essence: 'light', gold: 125 } },
    chrono_phantom: { id: 'chrono_phantom', name: 'Chrono Phantom', archetype: 'caster', element: 'wind', hp: 295, atk: 38, xp: 140, gold: 130, speed: 138, color: '#2ec4b6', accent: '#cbf3f0', drops: { material: 'clockwork_gear', essence: 'wind', gold: 130 } },
    magma_leviathan: { id: 'magma_leviathan', name: 'Magma Leviathan', archetype: 'brute', element: 'fire', hp: 410, atk: 42, xp: 155, gold: 145, speed: 94, color: '#9d0208', accent: '#faa307', drops: { material: 'dragon_scale', essence: 'fire', gold: 145 } },
    tempest_valkyrie: { id: 'tempest_valkyrie', name: 'Tempest Valkyrie', archetype: 'skirmisher', element: 'wind', hp: 340, atk: 41, xp: 150, gold: 140, speed: 142, color: '#4895ef', accent: '#fff3b0', drops: { material: 'star_quartz', essence: 'wind', gold: 140 } },
    prismatic_hydra: { id: 'prismatic_hydra', name: 'Prismatic Hydra', archetype: 'brute', element: 'water', hp: 440, atk: 44, xp: 170, gold: 160, speed: 100, color: '#0077b6', accent: '#90e0ef', drops: { material: 'moon_dew', essence: 'water', gold: 160 } },
    eclipse_warden: { id: 'eclipse_warden', name: 'Eclipse Warden', archetype: 'tank', element: 'dark', hp: 465, atk: 45, xp: 180, gold: 170, speed: 88, color: '#240046', accent: '#e0aaff', drops: { material: 'astral_gem', essence: 'dark', gold: 170 } },
    mana_seraphim: { id: 'mana_seraphim', name: 'Mana Seraphim', archetype: 'caster', element: 'light', hp: 430, atk: 48, xp: 195, gold: 185, speed: 132, color: '#f59f00', accent: '#fff9db', drops: { material: 'astral_gem', essence: 'light', gold: 185 } },
    // 8 New Multi-Phase Bosses (total 20 Bosses!)
    grand_lich_mordecai: { id: 'grand_lich_mordecai', name: 'Grand Lich Mordecai', archetype: 'boss', isBoss: true, element: 'dark', portrait: 'assets/characters/boss_lich_mordecai.jpg', hp: 1250, atk: 44, xp: 620, gold: 580, speed: 112, color: '#2b0b3f', accent: '#c77dff', drops: { material: 'astral_gem', essence: 'dark', gold: 580 } },
    leviathan_empress_scyla: { id: 'leviathan_empress_scyla', name: 'Empress Scyla', archetype: 'boss', isBoss: true, element: 'water', portrait: 'assets/characters/boss_empress_scyla.jpg', hp: 1380, atk: 47, xp: 680, gold: 640, speed: 116, color: '#023e8a', accent: '#48cae4', drops: { material: 'dragon_scale', essence: 'water', gold: 640 } },
    solar_colossus_helios: { id: 'solar_colossus_helios', name: 'Colossus Helios', archetype: 'boss', isBoss: true, element: 'fire', portrait: 'assets/characters/boss_colossus_helios.jpg', hp: 1520, atk: 50, xp: 750, gold: 710, speed: 102, color: '#bc3908', accent: '#ffd60a', drops: { material: 'cinder_shard', essence: 'fire', gold: 710 } },
    clockwork_god_aion: { id: 'clockwork_god_aion', name: 'Clockwork God Aion', archetype: 'boss', isBoss: true, element: 'wind', portrait: 'assets/characters/boss_clockwork_aion.jpg', hp: 1680, atk: 54, xp: 840, gold: 800, speed: 126, color: '#6c584c', accent: '#ffe66d', drops: { material: 'clockwork_gear', essence: 'wind', gold: 800 } },
    abyssal_dragon_nyxar: { id: 'abyssal_dragon_nyxar', name: 'Abyssal Dragon Nyxar', archetype: 'boss', isBoss: true, portrait: 'assets/characters/boss_dragon_nyxar.jpg', element: 'dark', hp: 1860, atk: 58, xp: 940, gold: 900, speed: 128, color: '#10002b', accent: '#9d4edd', drops: { material: 'dragon_scale', essence: 'dark', gold: 900 } },
    world_eater_fenrir: { id: 'world_eater_fenrir', name: 'World-Eater Fenrir', archetype: 'boss', isBoss: true, portrait: 'assets/characters/boss_fenrir.jpg', element: 'earth', hp: 2080, atk: 62, xp: 1080, gold: 1040, speed: 132, color: '#344e41', accent: '#a3b18a', drops: { material: 'dragon_scale', essence: 'earth', gold: 1040 } },
    celestial_archon_seraphiel: { id: 'celestial_archon_seraphiel', name: 'Archon Seraphiel', archetype: 'boss', isBoss: true, portrait: 'assets/characters/boss_seraphiel.jpg', element: 'light', hp: 2350, atk: 68, xp: 1250, gold: 1200, speed: 134, color: '#e9c46a', accent: '#ffffff', drops: { material: 'astral_gem', essence: 'light', gold: 1200 } },
    infinite_mana_emperor: { id: 'infinite_mana_emperor', name: 'Infinite Mana Emperor', archetype: 'boss', isBoss: true, portrait: 'assets/characters/boss_mana_emperor.jpg', element: 'light', hp: 2800, atk: 75, xp: 1650, gold: 1600, speed: 138, color: '#ff9f1c', accent: '#fffbe6', drops: { material: 'astral_gem', essence: 'light', gold: 1600 } },
  };

  const CHRONICLE_BOSS_PHASE_SHIFTS = {
    grand_lich_mordecai: { phase2Element: 'fire', phase2Banner: '💀 MORDECAI IGNITES SOULFIRE! 💀', phase3Element: 'dark', phase3Banner: '💀 MORDECAI SUMMONS ETERNAL NIGHT! 💀' },
    leviathan_empress_scyla: { phase2Element: 'wind', phase2Banner: '🌊 SCYLA CALLS THE HURRICANE! 🌊', phase3Element: 'dark', phase3Banner: '🌊 SCYLA OPENS THE ABYSSAL MAW! 🌊' },
    solar_colossus_helios: { phase2Element: 'light', phase2Banner: '☀ HELIOS IGNITES ZENITH RADIANCE! ☀', phase3Element: 'earth', phase3Banner: '☀ HELIOS SHATTERS THE CONTINENT! ☀' },
    clockwork_god_aion: { phase2Element: 'earth', phase2Banner: '⚙ AION REWINDS THE CONTINENT! ⚙', phase3Element: 'light', phase3Banner: '⚙ AION OVERCLOCKS INFINITY! ⚙' },
    abyssal_dragon_nyxar: { phase2Element: 'fire', phase2Banner: '🐉 NYXAR BREATHES ECLIPSE FLAME! 🐉', phase3Element: 'dark', phase3Banner: '🐉 NYXAR SWALLOWS THE SKY! 🐉' },
    world_eater_fenrir: { phase2Element: 'wind', phase2Banner: '🐺 FENRIR HOWLS THE END-GALE! 🐺', phase3Element: 'fire', phase3Banner: '🐺 FENRIR RENDS THE WORLD TREE! 🐺' },
    celestial_archon_seraphiel: { phase2Element: 'wind', phase2Banner: '✨ SERAPHIEL UNFOLDS TWELVE WINGS! ✨', phase3Element: 'dark', phase3Banner: '✨ SERAPHIEL JUDGES ETERNITY! ✨' },
    infinite_mana_emperor: { phase2Element: 'fire', phase2Banner: '👑 EMPEROR IGNITES ALL SIX ELEMENTS! 👑', phase3Element: 'dark', phase3Banner: '👑 EMPEROR UNLEASHES INFINITE MANA! 👑' },
  };

  const CHRONICLE_ENCOUNTERS = {
    chronicle_mordecai: { id: 'chronicle_mordecai', title: 'Grand Lich Citadel', bgImage: 'assets/backgrounds/underworld_gates.jpg', waves: [[{ type: 'void_wyrmling', x: 640, z: 335 }, { type: 'eclipse_warden', x: 760, z: 375 }], [{ type: 'grand_lich_mordecai', x: 700, z: 355 }]] },
    chronicle_scyla: { id: 'chronicle_scyla', title: 'Empress Scyla Reef', bgImage: 'assets/backgrounds/ss_buccaneer.jpg', waves: [[{ type: 'prismatic_hydra', x: 640, z: 335 }, { type: 'tempest_valkyrie', x: 760, z: 375 }], [{ type: 'leviathan_empress_scyla', x: 700, z: 355 }]] },
    chronicle_helios: { id: 'chronicle_helios', title: 'Solar Colossus Forge', bgImage: 'assets/backgrounds/duma_dunes.jpg', waves: [[{ type: 'magma_leviathan', x: 640, z: 335 }, { type: 'astral_golem', x: 760, z: 375 }], [{ type: 'solar_colossus_helios', x: 700, z: 355 }]] },
    chronicle_aion: { id: 'chronicle_aion', title: 'Clockwork God Sanctum', bgImage: 'assets/backgrounds/junkyard_clockwork.jpg', waves: [[{ type: 'chrono_phantom', x: 640, z: 335 }, { type: 'astral_golem', x: 760, z: 375 }], [{ type: 'clockwork_god_aion', x: 700, z: 355 }]] },
    chronicle_nyxar: { id: 'chronicle_nyxar', title: 'Abyssal Dragon Roost', bgImage: 'assets/backgrounds/jumi_starlight_core.jpg', waves: [[{ type: 'void_wyrmling', x: 640, z: 335 }, { type: 'eclipse_warden', x: 760, z: 375 }], [{ type: 'abyssal_dragon_nyxar', x: 700, z: 355 }]] },
    chronicle_fenrir: { id: 'chronicle_fenrir', title: 'World-Eater Tundra', bgImage: 'assets/backgrounds/moonlit_marsh.jpg', waves: [[{ type: 'magma_leviathan', x: 640, z: 335 }, { type: 'prismatic_hydra', x: 760, z: 375 }], [{ type: 'world_eater_fenrir', x: 700, z: 355 }]] },
    chronicle_seraphiel: { id: 'chronicle_seraphiel', title: 'Celestial Archon Choir', bgImage: 'assets/backgrounds/citadel_of_eternity.jpg', waves: [[{ type: 'mana_seraphim', x: 640, z: 335 }, { type: 'tempest_valkyrie', x: 760, z: 375 }], [{ type: 'celestial_archon_seraphiel', x: 700, z: 355 }]] },
    chronicle_emperor: { id: 'chronicle_emperor', title: 'Throne of the Infinite Emperor', bgImage: 'assets/backgrounds/mana_sanctuary_apex.jpg', waves: [[{ type: 'mana_seraphim', x: 620, z: 325 }, { type: 'eclipse_warden', x: 760, z: 375 }], [{ type: 'prismatic_hydra', x: 640, z: 330 }, { type: 'chrono_phantom', x: 760, z: 375 }], [{ type: 'infinite_mana_emperor', x: 700, z: 355 }]] },
    eternal_20_boss_rush: {
      id: 'eternal_20_boss_rush',
      title: '20-Boss Eternal Pantheon Gauntlet',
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
        [{ type: 'grand_lich_mordecai', x: 700, z: 355 }],
        [{ type: 'leviathan_empress_scyla', x: 700, z: 355 }],
        [{ type: 'solar_colossus_helios', x: 700, z: 355 }],
        [{ type: 'clockwork_god_aion', x: 700, z: 355 }],
        [{ type: 'abyssal_dragon_nyxar', x: 700, z: 355 }],
        [{ type: 'world_eater_fenrir', x: 700, z: 355 }],
        [{ type: 'celestial_archon_seraphiel', x: 700, z: 355 }],
        [{ type: 'infinite_mana_emperor', x: 700, z: 355 }],
      ],
    },
  };

  function _q(id, title, arc, npc, icon, reqs, target, gold) {
    return {
      id, title, arc, npcName: npc, npcRole: 'Chronicle Envoy', npcIcon: icon,
      npcPortrait: 'assets/characters/npc_pippin.jpg',
      trigger: { requiredArtifacts: ['mailbox', ...reqs] },
      targetArtifactId: target,
      introLine: `A new chronicle unfolds for ${title}! Triumph across Fa'Diel to earn eternal glory!`,
      outroLine: `Splendid victory! ${title} is inked forever in the Grand Chronicle!`,
      rewards: { materials: { astral_gem: 2, star_quartz: 2 }, essences: { light: 3, fire: 2, water: 2, wind: 2, earth: 2, dark: 2 }, gold },
    };
  }

  // 45 New Reachable Episodic Quests (bringing total from 55 -> 100!)
  const CHRONICLE_QUESTS = [
    // Arc XIII: Guild of Forgotten Artisans (6)
    _q('gc_artisan_1', 'Anvil of the First Smith', 'Artisans I', 'Smith Brann', '⚒', ['mossy_stone', 'flame_crystal'], 'flame_crystal', 480),
    _q('gc_artisan_2', 'Whistle of Brass Echoes', 'Artisans II', 'Sir Kettleton', '🫖', ['mossy_stone', 'cuckoo_pendulum'], 'cuckoo_pendulum', 500),
    _q('gc_artisan_3', 'Loom of Prism Silk', 'Artisans III', 'Sister Prism', '💎', ['glass_prism', 'amber_harp'], 'glass_prism', 520),
    _q('gc_artisan_4', 'Chisel of the Dudbears', 'Artisans IV', 'Dudbear Chief', '⛏', ['obsidian_key', 'starlight_lute'], 'obsidian_key', 540),
    _q('gc_artisan_5', 'Foundry of Golden Gears', 'Artisans V', 'Prof. Cogsworth', '⚙', ['clockwork_key', 'cuckoo_pendulum'], 'clockwork_key', 560),
    _q('gc_artisan_6', 'Masterwork of the Guild', 'Artisans VI', 'Smith Brann', '👑', ['obsidian_key', 'clockwork_key', 'phoenix_quill'], 'phoenix_quill', 680),
    // Arc XIV: Songs of the Eight Spirits (6)
    _q('gc_spirit_1', 'Wisp Hymn at Dawn', 'Eight Spirits I', 'Pippin', '✨', ['glass_prism', 'ivory_chalice'], 'ivory_chalice', 550),
    _q('gc_spirit_2', 'Shade Nocturne', 'Eight Spirits II', 'Peddler Pip', '🌑', ['void_mirror', 'crimson_chalice'], 'void_mirror', 570),
    _q('gc_spirit_3', 'Dryad Canopy Waltz', 'Eight Spirits III', 'Trent Elder', '🌿', ['amber_egg', 'golden_seed_pod'], 'amber_egg', 590),
    _q('gc_spirit_4', 'Aura Silver Ballad', 'Eight Spirits IV', 'Astronomer Vael', '☾', ['starfall_crown', 'void_mirror'], 'starfall_crown', 610),
    _q('gc_spirit_5', 'Salamando War Drum', 'Eight Spirits V', 'Dragonkeeper Sol', '🔥', ['ember_crown', 'cinder_tome'], 'ember_crown', 630),
    _q('gc_spirit_6', 'Undine & Gnome Duet', 'Eight Spirits VI', 'Cartographer Miri', '💧', ['sunken_bell', 'sunken_astrolabe', 'jade_compass'], 'sunken_astrolabe', 720),
    // Arc XV: War of the Crystal Dragons (6)
    _q('gc_dragon_1', 'Scales of Mekiv', 'Crystal Dragons I', 'Sister Prism', '💎', ['starlight_lute', 'jade_compass'], 'starlight_lute', 600),
    _q('gc_dragon_2', 'Roar Above Gorgon', 'Crystal Dragons II', 'Dragonkeeper Sol', '🔥', ['phoenix_quill', 'cinder_tome'], 'phoenix_quill', 630),
    _q('gc_dragon_3', 'Flight of Ivory Wings', 'Crystal Dragons III', 'Windrunner Lyra', '🪶', ['ivory_feather', 'lotus_prism'], 'ivory_feather', 650),
    _q('gc_dragon_4', 'Wyrm of the Glass Dunes', 'Crystal Dragons IV', 'Nomad Rael', '⏳', ['sand_hourglass', 'glass_sands_hourglass'], 'sand_hourglass', 670),
    _q('gc_dragon_5', 'Sovereign of Starlight Core', 'Crystal Dragons V', 'Elazul', '🐉', ['astral_tear', 'eternal_prism'], 'astral_tear', 700),
    _q('gc_dragon_6', 'Crown of Six Wyrms', 'Crystal Dragons VI', 'Dragonkeeper Sol', '👑', ['starlight_lute', 'phoenix_quill', 'astral_tear'], 'mana_seed', 820),
    // Arc XVI: Shadow of the Sunken Armada (6)
    _q('gc_armada_1', 'Ghosts of Madora Surf', 'Sunken Armada I', 'Captain Dune', '🐚', ['coral_flute', 'ghost_compass'], 'coral_flute', 620),
    _q('gc_armada_2', 'Bells Beneath Lake Kilma', 'Sunken Armada II', 'Cartographer Miri', '🔔', ['emerald_bell', 'sunken_bell'], 'emerald_bell', 640),
    _q('gc_armada_3', 'Mutiny on S.S. Buccaneer', 'Sunken Armada III', 'First Mate Bones', '⚓', ['ghost_compass', 'gilded_compass'], 'ghost_compass', 660),
    _q('gc_armada_4', 'Trench of the Astrolabe', 'Sunken Armada IV', 'Captain Dune', '🌊', ['sunken_astrolabe', 'astral_anchor'], 'astral_anchor', 690),
    _q('gc_armada_5', 'Empress Scyla’s Toll', 'Sunken Armada V', 'Captain Dune', '👑', ['coral_flute', 'astral_anchor'], 'coral_flute', 730),
    _q('gc_armada_6', 'Dawn Over Polpota Pier', 'Sunken Armada VI', 'First Mate Bones', '☀', ['gilded_compass', 'sunken_astrolabe', 'coral_flute'], 'gilded_compass', 850),
    // Arc XVII: Trials of the Clockwork Gods (6)
    _q('gc_clock_1', 'Pendulum of Echoes', 'Clockwork Gods I', 'Prof. Cogsworth', '🕰', ['cuckoo_pendulum', 'ivory_chalice'], 'cuckoo_pendulum', 680),
    _q('gc_clock_2', 'Gearstorm in the Foundry', 'Clockwork Gods II', 'Prof. Cogsworth', '⚙', ['clockwork_key', 'lotus_prism'], 'clockwork_key', 710),
    _q('gc_clock_3', 'Sands Against the Clock', 'Clockwork Gods III', 'Nomad Rael', '⏳', ['glass_sands_hourglass', 'cuckoo_pendulum'], 'glass_sands_hourglass', 740),
    _q('gc_clock_4', 'Chime of the Spire', 'Clockwork Gods IV', 'Sister Prism', '🔔', ['emerald_bell', 'ivory_chalice'], 'emerald_bell', 770),
    _q('gc_clock_5', 'Overclocked Aion', 'Clockwork Gods V', 'Prof. Cogsworth', '⚡', ['clockwork_key', 'glass_sands_hourglass', 'starfall_crown'], 'clockwork_key', 820),
    _q('gc_clock_6', 'Golden Era Reset', 'Clockwork Gods VI', 'Prof. Cogsworth', '👑', ['cuckoo_pendulum', 'clockwork_key', 'eternal_prism'], 'eternal_prism', 920),
    // Arc XVIII: Pilgrimage of the World Tree (5)
    _q('gc_tree_1', 'First Sprout Remembered', 'World Tree I', 'Trent Elder', '🌱', ['mossy_stone', 'mana_seed'], 'mossy_stone', 740),
    _q('gc_tree_2', 'Snow on the Ancient Boughs', 'World Tree II', 'Pippin', '❄', ['silver_lantern', 'golden_seed_pod'], 'silver_lantern', 770),
    _q('gc_tree_3', 'White Stag’s Final Blessing', 'World Tree III', 'Trent Elder', '🦌', ['amber_egg', 'mana_seed'], 'amber_egg', 800),
    _q('gc_tree_4', 'Breezes of Norn Canopy', 'World Tree IV', 'Windrunner Lyra', '🌬', ['lotus_prism', 'golden_seed_pod'], 'lotus_prism', 840),
    _q('gc_tree_5', 'Roots of Infinite Spring', 'World Tree V', 'Mana Goddess', '🌳', ['mana_seed', 'golden_seed_pod', 'celestial_seed'], 'golden_seed_pod', 960),
    // Arc XIX: Apocalypse of the Abyss (5)
    _q('gc_abyss_1', 'Seal of the Crimson Chalice', 'Abyss Apocalypse I', 'Peddler Pip', '☠', ['crimson_chalice', 'crown_of_thorns'], 'crimson_chalice', 820),
    _q('gc_abyss_2', 'Shadow Over Lumina', 'Abyss Apocalypse II', 'Sister Prism', '🌑', ['void_mirror', 'glass_prism'], 'void_mirror', 860),
    _q('gc_abyss_3', 'Midnight of the Observatory', 'Abyss Apocalypse III', 'Astronomer Vael', '🌙', ['starfall_crown', 'crimson_chalice'], 'starfall_crown', 900),
    _q('gc_abyss_4', 'Fang of World-Eater Fenrir', 'Abyss Apocalypse IV', 'Dragonkeeper Sol', '🐺', ['silver_lantern', 'phoenix_quill', 'void_mirror'], 'void_mirror', 980),
    _q('gc_abyss_5', 'Eclipse Broken Forever', 'Abyss Apocalypse V', 'Astronomer Vael', '☀', ['starfall_crown', 'eternal_prism', 'astral_tear'], 'starfall_crown', 1100),
    // Arc XX: Crown of One Hundred Tales (5 — Quest #100 Finale!)
    _q('gc_hundred_1', 'Banner of the Twelve Arcs', 'One Hundred Tales I', 'Mana Goddess', '📜', ['mana_seed', 'starlight_lute'], 'mana_seed', 950),
    _q('gc_hundred_2', 'Choir of the Nine Realms', 'One Hundred Tales II', 'Seraphina', '✨', ['celestial_seed', 'ivory_chalice'], 'celestial_seed', 1050),
    _q('gc_hundred_3', 'Tribute of the Sea Kings', 'One Hundred Tales III', 'Captain Dune', '⚓', ['astral_anchor', 'eternal_prism'], 'astral_anchor', 1150),
    _q('gc_hundred_4', 'Vow of the Final Horizon', 'One Hundred Tales IV', 'Seraphina', '🔥', ['cinder_tome', 'phoenix_quill', 'eternal_prism'], 'eternal_prism', 1300),
    _q('gc_hundred_5', 'Crown of One Hundred Tales', 'One Hundred Tales V', 'Mana Goddess', '👑', ['mana_seed', 'celestial_seed', 'eternal_prism', 'astral_tear'], 'eternal_prism', 2500),
  ];

  const CHRONICLE_ARCS = [
    { id: 'arc_guild_artisans', title: 'Arc XIII: Guild of Forgotten Artisans', icon: '⚒', questIds: ['gc_artisan_1', 'gc_artisan_2', 'gc_artisan_3', 'gc_artisan_4', 'gc_artisan_5', 'gc_artisan_6'], finaleBanner: '⚒ ARTISANS GUILD COMPLETE! ⚒', epilogue: 'Every hammer and loom in Fa’Diel shines reborn.', rewardGold: 800, rewardSeed: 'spiny_seed' },
    { id: 'arc_eight_spirits', title: 'Arc XIV: Songs of the Eight Spirits', icon: '✨', questIds: ['gc_spirit_1', 'gc_spirit_2', 'gc_spirit_3', 'gc_spirit_4', 'gc_spirit_5', 'gc_spirit_6'], finaleBanner: '✨ EIGHT SPIRITS HARMONIZED! ✨', epilogue: 'All eight elemental spirits sing your chorus.', rewardGold: 900, rewardSeed: 'oblong_seed' },
    { id: 'arc_crystal_dragons', title: 'Arc XV: War of the Crystal Dragons', icon: '🐉', questIds: ['gc_dragon_1', 'gc_dragon_2', 'gc_dragon_3', 'gc_dragon_4', 'gc_dragon_5', 'gc_dragon_6'], finaleBanner: '🐉 CRYSTAL DRAGONS CONQUERED! 🐉', epilogue: 'Every wyrm bows beneath your radiant blade.', rewardGold: 1000, rewardSeed: 'crooked_seed' },
    { id: 'arc_sunken_armada', title: 'Arc XVI: Shadow of the Sunken Armada', icon: '⚓', questIds: ['gc_armada_1', 'gc_armada_2', 'gc_armada_3', 'gc_armada_4', 'gc_armada_5', 'gc_armada_6'], finaleBanner: '⚓ SUNKEN ARMADA FREED! ⚓', epilogue: 'Ghostly galleons sail peacefully into dawn.', rewardGold: 1100, rewardSeed: 'spiny_seed' },
    { id: 'arc_clockwork_gods', title: 'Arc XVII: Trials of the Clockwork Gods', icon: '⚙', questIds: ['gc_clock_1', 'gc_clock_2', 'gc_clock_3', 'gc_clock_4', 'gc_clock_5', 'gc_clock_6'], finaleBanner: '⚙ CLOCKWORK GODS MASTERED! ⚙', epilogue: 'Aion’s golden mainspring keeps eternal time.', rewardGold: 1200, rewardSeed: 'oblong_seed' },
    { id: 'arc_world_tree_pilgrimage', title: 'Arc XVIII: Pilgrimage of the World Tree', icon: '🌳', questIds: ['gc_tree_1', 'gc_tree_2', 'gc_tree_3', 'gc_tree_4', 'gc_tree_5'], finaleBanner: '🌳 WORLD TREE PILGRIMAGE COMPLETE! 🌳', epilogue: 'The sacred canopy blossoms across all thirty-six Lands.', rewardGold: 1350, rewardSeed: 'crooked_seed' },
    { id: 'arc_abyss_apocalypse', title: 'Arc XIX: Apocalypse of the Abyss', icon: '☠', questIds: ['gc_abyss_1', 'gc_abyss_2', 'gc_abyss_3', 'gc_abyss_4', 'gc_abyss_5'], finaleBanner: '☠ ABYSS APOCALYPSE AVERTED! ☠', epilogue: 'Eclipse and Fenrir alike retreat into history.', rewardGold: 1600, rewardSeed: 'spiny_seed' },
    { id: 'arc_hundred_tales', title: 'Arc XX: Crown of One Hundred Tales', icon: '👑', questIds: ['gc_hundred_1', 'gc_hundred_2', 'gc_hundred_3', 'gc_hundred_4', 'gc_hundred_5'], finaleBanner: '👑 GRAND LEGEND: 100 QUESTS & 20 ARCS COMPLETE! 👑', epilogue: 'One hundred fairytales etched across Fa’Diel forever!', rewardGold: 3000, rewardSeed: 'oblong_seed' },
  ];

  const CHRONICLE_RESONANCES = [
    { id: 'lich_cathedral', name: 'Lich Cathedral', icon: '💀', anchor: 'crimson_chalice', partners: ['glass_prism', 'ivory_chalice'], hpBonus: 32, atkBonus: 12, stMult: 1.18, lootBonus: 26, desc: 'Crimson Chalice beside Glass Prism or Ivory Chalice -> +32 HP, +12 ATK & +26% Loot!' },
    { id: 'scyla_maelstrom', name: 'Scyla Maelstrom', icon: '🌊', anchor: 'coral_flute', partners: ['astral_anchor', 'sunken_astrolabe'], hpBonus: 38, atkBonus: 10, stMult: 1.15, lootBonus: 28, desc: 'Coral Flute beside Astral Anchor or Sunken Astrolabe -> +38 HP & +28% Loot!' },
    { id: 'helios_furnace', name: 'Helios Furnace', icon: '☀', anchor: 'cinder_tome', partners: ['phoenix_quill', 'ember_crown'], hpBonus: 30, atkBonus: 15, stMult: 1.16, lootBonus: 24, desc: 'Cinder Tome beside Phoenix Quill or Ember Crown -> +15 ATK & +24% Loot!' },
    { id: 'aion_orrery', name: 'Aion Orrery', icon: '⚙', anchor: 'clockwork_key', partners: ['cuckoo_pendulum', 'starfall_crown'], hpBonus: 34, atkBonus: 14, stMult: 1.24, lootBonus: 28, desc: 'Clockwork Key beside Cuckoo Pendulum or Starfall Crown -> +24% ST & +14 ATK!' },
    { id: 'nyxar_eclipse', name: 'Nyxar Eclipse', icon: '🐉', anchor: 'void_mirror', partners: ['starfall_crown', 'astral_tear'], hpBonus: 28, atkBonus: 18, stMult: 1.20, lootBonus: 30, desc: 'Void Mirror beside Starfall Crown or Astral Tear -> +18 ATK & +30% Loot!' },
    { id: 'fenrir_tundra', name: 'Fenrir Tundra', icon: '🐺', anchor: 'silver_lantern', partners: ['jade_compass', 'emerald_bell'], hpBonus: 44, atkBonus: 13, stMult: 1.18, lootBonus: 25, desc: 'Silver Lantern beside Jade Compass or Emerald Bell -> +44 HP & +13 ATK!' },
    { id: 'seraphiel_choir', name: 'Seraphiel Choir', icon: '✨', anchor: 'celestial_seed', partners: ['ivory_chalice', 'lotus_prism'], hpBonus: 42, atkBonus: 16, stMult: 1.26, lootBonus: 32, desc: 'Celestial Seed beside Ivory Chalice or Lotus Prism -> +26% ST & +32% Loot!' },
    { id: 'emperor_infinity', name: 'Infinity Throne', icon: '👑', anchor: 'eternal_prism', partners: ['astral_tear', 'crown_of_thorns'], hpBonus: 60, atkBonus: 22, stMult: 1.35, lootBonus: 45, desc: 'Eternal Prism beside Astral Tear or Crown of Thorns -> +60 HP, +22 ATK, +35% ST!' },
  ];

  const CHRONICLE_SECRET_ENCOUNTERS = [
    { id: 'secret_lich_vault', title: 'Secret: Grand Lich Vault', icon: '💀', requireResonance: 'lich_cathedral', minPlacedLands: 20, rewardGold: 420, rewardMaterial: 'astral_gem', desc: 'Awaken Lich Cathedral with 20+ Lands to face Mordecai!' },
    { id: 'secret_scyla_abyss', title: 'Secret: Scyla’s Maelstrom', icon: '🌊', requireResonance: 'scyla_maelstrom', minPlacedLands: 24, rewardGold: 460, rewardMaterial: 'dragon_scale', desc: 'Awaken Scyla Maelstrom with 24+ Lands!' },
    { id: 'secret_helios_core', title: 'Secret: Helios Zenith Forge', icon: '☀', requireResonance: 'helios_furnace', minPlacedLands: 26, rewardGold: 520, rewardMaterial: 'cinder_shard', desc: 'Awaken Helios Furnace with 26+ Lands!' },
    { id: 'secret_aion_spire', title: 'Secret: Aion’s Orrery', icon: '⚙', requireResonance: 'aion_orrery', minPlacedLands: 28, rewardGold: 580, rewardMaterial: 'clockwork_gear', desc: 'Awaken Aion Orrery with 28+ Lands!' },
    { id: 'secret_nyxar_rift', title: 'Secret: Nyxar’s Dragon Rift', icon: '🐉', requireResonance: 'nyxar_eclipse', minPlacedLands: 32, rewardGold: 680, rewardMaterial: 'astral_gem', desc: 'Awaken Nyxar Eclipse with 32+ Lands!' },
    { id: 'secret_infinite_throne', title: 'Secret: Infinite Mana Throne', icon: '👑', requireResonance: 'emperor_infinity', minPlacedLands: 36, rewardGold: 1200, rewardMaterial: 'astral_gem', desc: 'Fill all 36 Lands & awaken Infinity Throne!' },
  ];

  for (const e of Object.values(CHRONICLE_ENEMIES)) {
    if (e.maxHp === undefined) e.maxHp = e.hp;
    if (!Number.isFinite(e.radius) || e.radius <= 0) {
      e.radius = e.isBoss ? 40 : (e.archetype === 'brute' || e.archetype === 'tank' ? 28 : 24);
    }
    if (e.windupSec === undefined) e.windupSec = e.isBoss ? 0.50 : 0.38;
    if (e.lungeSpeed === undefined) e.lungeSpeed = e.isBoss ? 355 : 305;
    if (!e.role) e.role = e.archetype || 'melee';
  }

  const api = {
    CHRONICLE_ENEMIES,
    CHRONICLE_BOSS_PHASE_SHIFTS,
    CHRONICLE_ENCOUNTERS,
    CHRONICLE_QUESTS,
    CHRONICLE_ARCS,
    CHRONICLE_RESONANCES,
    CHRONICLE_SECRET_ENCOUNTERS,
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.LOM = root.LOM || {};
    root.LOM.GrandChronicle = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
