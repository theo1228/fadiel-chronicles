/**
 * Boss Soul Echoes & Aspect Rings System.
 * - 20 Collectible Boss Soul Echoes (1:1 parity with all 20 Fa'Diel Bosses & their bespoke portraits)
 * - 4 Balanced 5-Boss Soul Families: Knights & Phantoms, Elemental Titans, Wyrms & World-Beasts, Celestials & Sovereigns
 * - 3-Slot Aspect Ring: 1 Major Aspect (reactive 2.5D combat trigger on Parry/Dash/Finisher/Spell/Kill) + 2 Minor Echoes (passives)
 * - 6 Named Ring Resonances (family & iconic boss pairings) + 3 Permanent Soulbinder Milestones
 * - Dual-Path Rank I -> II -> III Upgrades: Auto-earned retroactively from Bestiary kills (1 / 3 / 6) OR synthesized via Gold+Essence / Spirit Coins
 * - Interactive 3-Slot Aspect Ring SVG + Build Loadouts & Save Schema v7 support
 */
(function (root) {
  'use strict';

  const MAX_RANK = 3;
  const KILL_THRESHOLDS = { 1: 1, 2: 3, 3: 6 };

  const FAMILIES = [
    { id: 'knights_phantoms',    name: 'Knights & Phantoms',      icon: '🌹', color: '#c2255c', desc: 'Cursed blades, mirrors & fallen guardians of Fa’Diel.' },
    { id: 'elemental_titans',    name: 'Elemental Titans',        icon: '🔥', color: '#e8590c', desc: 'Primal lords of flame, abyssal seas & clockwork storms.' },
    { id: 'wyrms_beasts',        name: 'Wyrms & World-Beasts',    icon: '🐉', color: '#2b8a3e', desc: 'Ancient dragons, crystal serpents & time-sphinxes.' },
    { id: 'celestials_sovereigns', name: 'Celestials & Sovereigns', icon: '✨', color: '#b08900', desc: 'Radiant avatars, eclipse rulers & sovereigns of Mana.' },
  ];
  const FAMILY_BY_ID = Object.fromEntries(FAMILIES.map((f) => [f.id, f]));

  const TRIGGER_META = {
    parry:    { label: 'PARRY',  desc: 'On Perfect Parry' },
    dash:     { label: 'DASH',   desc: 'On Dash / Shadowstep' },
    finisher: { label: 'FINISH', desc: 'On 3rd-Hit Finisher' },
    spell:    { label: 'SPELL',  desc: 'On Spell Cast' },
    kill:     { label: 'KILL',   desc: 'On Enemy Defeat' },
  };

  // All 20 Fa'Diel Bosses (4 families x 5 bosses)
  const BOSS_SOULS = [
    // === 1. KNIGHTS & PHANTOMS (5) ===
    {
      id: 'lord_brambelot',
      name: 'Lord Brambelot',
      title: 'Rose Knight',
      family: 'knights_phantoms',
      element: 'dark',
      icon: '🌹',
      color: '#e64980',
      portrait: 'assets/characters/boss_brambelot.jpg',
      trigger: 'dash',
      cd: 5.5,
      majorName: 'Briar Waltz',
      majorEffect: 'thorn_wave',
      majorMult: 1.35,
      majorDesc: 'Dash unleashes a sweeping crimson thorn arc that damages & staggers nearby foes.',
      minorStats: { atk: 3, hp: 10 },
      minorDesc: '+3/+5/+8 ATK & +10/+18/+28 Max HP',
    },
    {
      id: 'jumi_guardian',
      name: "Elazul's Shadow",
      title: 'Jumi Knight',
      family: 'knights_phantoms',
      element: 'light',
      icon: '💎',
      color: '#4dabf7',
      portrait: 'assets/characters/boss_jumi_knight.jpg',
      trigger: 'parry',
      cd: 5.0,
      majorName: 'Jumi Prism Counter',
      majorEffect: 'prism_nova',
      majorMult: 1.65,
      majorDesc: 'Perfect Parry detonates a Jumi diamond nova that heavily staggers & restores +14 ST.',
      minorStats: { atk: 3, bossDmgPct: 4 },
      minorDesc: '+3/+5/+8 ATK & +4%/+7%/+10% Boss DMG',
    },
    {
      id: 'mirror_phantom_noir',
      name: 'Noir, Mirror Sovereign',
      title: 'Sovereign of Mirrors',
      family: 'knights_phantoms',
      element: 'dark',
      icon: '🪞',
      color: '#9775fa',
      portrait: 'assets/characters/boss_noir.jpg',
      trigger: 'dash',
      cd: 5.5,
      majorName: 'Mirage Afterimage',
      majorEffect: 'mirror_slash',
      majorMult: 1.45,
      majorDesc: 'Dash leaves a dark mirror phantom that slashes enemies behind you & grants +10 ST.',
      minorStats: { stMult: 0.04, atk: 2 },
      minorDesc: '+4%/+7%/+10% ST Charge & +2/+4/+6 ATK',
    },
    {
      id: 'dread_lord_malakor',
      name: 'Malakor, Gatekeeper',
      title: 'Gatekeeper of Souls',
      family: 'knights_phantoms',
      element: 'dark',
      icon: '💀',
      color: '#862e9c',
      portrait: 'assets/characters/boss_malakor.jpg',
      trigger: 'kill',
      cd: 4.5,
      majorName: 'Soul Harvest',
      majorEffect: 'soul_siphon',
      majorMult: 1.25,
      healAmt: 16,
      majorDesc: 'Defeating an enemy siphons +16/+22/+30 HP & blasts nearby foes with soulfire.',
      minorStats: { hp: 16, bossDmgPct: 3 },
      minorDesc: '+16/+26/+40 Max HP & +3%/+5%/+8% Boss DMG',
    },
    {
      id: 'grand_lich_mordecai',
      name: 'Grand Lich Mordecai',
      title: 'Arch-Necromancer',
      family: 'knights_phantoms',
      element: 'dark',
      icon: '☠',
      color: '#ae3ec9',
      portrait: 'assets/characters/boss_lich_mordecai.jpg',
      trigger: 'spell',
      cd: 6.0,
      majorName: 'Phylactery Surge',
      majorEffect: 'void_pulse',
      majorMult: 1.55,
      majorDesc: 'Casting a Spirit Spell echoes a necrotic shockwave & refunds +12 ST.',
      minorStats: { instBonus: 4, atk: 3 },
      minorDesc: '+4/+7/+11 Music Power & +3/+5/+8 ATK',
    },

    // === 2. ELEMENTAL TITANS (5) ===
    {
      id: 'flame_abbot_ignis',
      name: 'Ignis, Flame Abbot',
      title: 'Cinder Hierophant',
      family: 'elemental_titans',
      element: 'fire',
      icon: '🔥',
      color: '#ff6b6b',
      portrait: 'assets/characters/boss_ignis.jpg',
      trigger: 'finisher',
      cd: 5.0,
      majorName: 'Cinder Verdict',
      majorEffect: 'flame_pillar',
      majorMult: 1.6,
      majorDesc: '3rd-Hit Finisher erupts a Flame Abbot pillar, priming Fire Burn on hit foes!',
      minorStats: { atk: 4, instBonus: 2 },
      minorDesc: '+4/+7/+10 ATK & +2/+4/+6 Music Power',
    },
    {
      id: 'abyssal_kraken_thalassa',
      name: 'Kraken Thalassa',
      title: 'Abyssal Leviathan',
      family: 'elemental_titans',
      element: 'water',
      icon: '🐙',
      color: '#228be6',
      portrait: 'assets/characters/boss_kraken_thalassa.jpg',
      trigger: 'finisher',
      cd: 5.5,
      majorName: 'Maelstrom Tentacle',
      majorEffect: 'tidal_crush',
      majorMult: 1.5,
      majorDesc: '3rd-Hit Finisher slams a tidal wave that chills foes & detonates Thermal Shatter!',
      minorStats: { hp: 18, instBonus: 3 },
      minorDesc: '+18/+30/+44 Max HP & +3/+5/+8 Music Power',
    },
    {
      id: 'leviathan_empress_scyla',
      name: 'Empress Scyla',
      title: 'Tidal Sovereign',
      family: 'elemental_titans',
      element: 'water',
      icon: '🌊',
      color: '#15aabf',
      portrait: 'assets/characters/boss_empress_scyla.jpg',
      trigger: 'spell',
      cd: 6.0,
      majorName: 'Abyssal Undertow',
      majorEffect: 'tidal_crush',
      majorMult: 1.55,
      healAmt: 14,
      majorDesc: 'Casting a Spirit Spell summons Scyla’s healing tide (+14/+20/+28 HP) & chills nearby foes.',
      minorStats: { hp: 14, stMult: 0.04 },
      minorDesc: '+14/+24/+36 Max HP & +4%/+7%/+10% ST Charge',
    },
    {
      id: 'solar_colossus_helios',
      name: 'Colossus Helios',
      title: 'Sunforged Titan',
      family: 'elemental_titans',
      element: 'fire',
      icon: '☀',
      color: '#fd7e14',
      portrait: 'assets/characters/boss_colossus_helios.jpg',
      trigger: 'parry',
      cd: 5.5,
      majorName: 'Helios Corona',
      majorEffect: 'solar_flare',
      majorMult: 1.75,
      majorDesc: 'Perfect Parry unleashes a blinding solar flare that burns & shatters enemy guards.',
      minorStats: { atk: 4, bossDmgPct: 4 },
      minorDesc: '+4/+7/+10 ATK & +4%/+7%/+10% Boss DMG',
    },
    {
      id: 'clockwork_god_aion',
      name: 'Clockwork God Aion',
      title: 'Gears of Tempest',
      family: 'elemental_titans',
      element: 'wind',
      icon: '⚙',
      color: '#20c997',
      portrait: 'assets/characters/boss_clockwork_aion.jpg',
      trigger: 'dash',
      cd: 5.0,
      majorName: 'Chronogear Slipstream',
      majorEffect: 'gale_ring',
      majorMult: 1.4,
      majorDesc: 'Dash spins a clockwork gale ring that launches foes & trims active Spell cooldowns by 1.2s!',
      minorStats: { stMult: 0.05, atk: 3 },
      minorDesc: '+5%/+8%/+12% ST Charge & +3/+5/+8 ATK',
    },

    // === 3. WYRMS & WORLD-BEASTS (5) ===
    {
      id: 'arch_dragon_aurelion',
      name: 'Arch-Dragon Aurelion',
      title: "Mana's Echo",
      family: 'wyrms_beasts',
      element: 'light',
      icon: '🐉',
      color: '#fab005',
      portrait: 'assets/characters/boss_aurelion.jpg',
      trigger: 'finisher',
      cd: 5.5,
      majorName: 'Golden Dragon Breath',
      majorEffect: 'dragon_breath',
      majorMult: 1.75,
      majorDesc: '3rd-Hit Finisher calls Aurelion’s golden breath beam across the entire combat lane!',
      minorStats: { atk: 5, bossDmgPct: 4 },
      minorDesc: '+5/+8/+12 ATK & +4%/+7%/+11% Boss DMG',
    },
    {
      id: 'crystal_wyrm_veloria',
      name: 'Veloria, Crystal Wyrm',
      title: 'Prismatic Serpent',
      family: 'wyrms_beasts',
      element: 'earth',
      icon: '💠',
      color: '#40c057',
      portrait: 'assets/characters/boss_veloria.jpg',
      trigger: 'parry',
      cd: 5.5,
      majorName: 'Crystalline Spires',
      majorEffect: 'crystal_eruption',
      majorMult: 1.6,
      majorDesc: 'Perfect Parry erupts emerald crystal spires that shatter enemy armor & restore +14 HP.',
      healAmt: 14,
      minorStats: { hp: 20, atk: 3 },
      minorDesc: '+20/+34/+50 Max HP & +3/+5/+8 ATK',
    },
    {
      id: 'abyssal_dragon_nyxar',
      name: 'Abyssal Dragon Nyxar',
      title: 'Void Wyrm',
      family: 'wyrms_beasts',
      element: 'dark',
      icon: '🦇',
      color: '#7950f2',
      portrait: 'assets/characters/boss_dragon_nyxar.jpg',
      trigger: 'kill',
      cd: 4.5,
      majorName: 'Nyxar Dread Roar',
      majorEffect: 'void_pulse',
      majorMult: 1.65,
      majorDesc: 'Enemy defeat triggers Nyxar’s abyssal shockwave, pulling & crushing nearby foes.',
      minorStats: { atk: 4, bossDmgPct: 5 },
      minorDesc: '+4/+7/+11 ATK & +5%/+8%/+12% Boss DMG',
    },
    {
      id: 'world_eater_fenrir',
      name: 'World-Eater Fenrir',
      title: 'Primal Fang',
      family: 'wyrms_beasts',
      element: 'earth',
      icon: '🐺',
      color: '#d9480f',
      portrait: 'assets/characters/boss_fenrir.jpg',
      trigger: 'finisher',
      cd: 5.0,
      majorName: 'Tectonic Fang',
      majorEffect: 'crystal_eruption',
      majorMult: 1.8,
      majorDesc: '3rd-Hit Finisher unleashes Fenrir’s seismic bite, dealing massive Boss Stagger!',
      minorStats: { atk: 5, hp: 14 },
      minorDesc: '+5/+8/+12 ATK & +14/+24/+36 Max HP',
    },
    {
      id: 'chrono_sphinx_aeon',
      name: 'Chrono Sphinx Aeon',
      title: 'Keeper of Sands',
      family: 'wyrms_beasts',
      element: 'light',
      icon: '⏳',
      color: '#e67700',
      portrait: 'assets/characters/boss_chrono_sphinx.jpg',
      trigger: 'spell',
      cd: 6.0,
      majorName: 'Hourglass Echo',
      majorEffect: 'gale_ring',
      majorMult: 1.5,
      majorDesc: 'Casting a Spirit Spell echoes Aeon’s golden sands, refunding +14 ST & trimming Spell CDs by 1.5s!',
      minorStats: { stMult: 0.05, instBonus: 4 },
      minorDesc: '+5%/+8%/+12% ST Charge & +4/+7/+10 Music Power',
    },

    // === 4. CELESTIALS & MANA SOVEREIGNS (5) ===
    {
      id: 'seraphina_mana_avatar',
      name: 'Seraphina, Avatar',
      title: "Eternity's Avatar",
      family: 'celestials_sovereigns',
      element: 'light',
      icon: '🕊',
      color: '#ffd43b',
      portrait: 'assets/characters/boss_seraphina.jpg',
      trigger: 'spell',
      cd: 6.0,
      majorName: 'Seraphic Benediction',
      majorEffect: 'solar_flare',
      majorMult: 1.55,
      healAmt: 18,
      majorDesc: 'Casting a Spirit Spell showers radiant feathers (+18/+25/+34 HP) & sears nearby foes.',
      minorStats: { hp: 16, instBonus: 5 },
      minorDesc: '+16/+26/+40 Max HP & +5/+8/+12 Music Power',
    },
    {
      id: 'eclipse_empress_nyx',
      name: 'Eclipse Empress Nyx',
      title: 'Monarch of Dusk',
      family: 'celestials_sovereigns',
      element: 'dark',
      icon: '🌘',
      color: '#9c36b5',
      portrait: 'assets/characters/boss_eclipse_nyx.jpg',
      trigger: 'dash',
      cd: 5.0,
      majorName: 'Lunar Eclipse Ring',
      majorEffect: 'mirror_slash',
      majorMult: 1.65,
      majorDesc: 'Dash ignites an eclipse crescent that slices foes & amplifies your next strike!',
      minorStats: { atk: 4, stMult: 0.04 },
      minorDesc: '+4/+7/+10 ATK & +4%/+7%/+10% ST Charge',
    },
    {
      id: 'mana_sovereign_radiance',
      name: 'Mana Sovereign Radiance',
      title: 'Crown of Fa’Diel',
      family: 'celestials_sovereigns',
      element: 'light',
      icon: '👑',
      color: '#f59f00',
      portrait: 'assets/characters/boss_mana_sovereign.jpg',
      trigger: 'parry',
      cd: 5.0,
      majorName: 'Sovereign Judgement',
      majorEffect: 'prism_nova',
      majorMult: 1.85,
      healAmt: 15,
      majorDesc: 'Perfect Parry calls down a radiant pillar (+15/+22/+30 HP) & deals heavy Boss DMG!',
      minorStats: { atk: 5, bossDmgPct: 5 },
      minorDesc: '+5/+8/+12 ATK & +5%/+8%/+12% Boss DMG',
    },
    {
      id: 'celestial_archon_seraphiel',
      name: 'Archon Seraphiel',
      title: 'Heavenly Sentinel',
      family: 'celestials_sovereigns',
      element: 'light',
      icon: '🪽',
      color: '#fcc419',
      portrait: 'assets/characters/boss_seraphiel.jpg',
      trigger: 'kill',
      cd: 4.5,
      majorName: 'Halo Cascade',
      majorEffect: 'dragon_breath',
      majorMult: 1.6,
      majorDesc: 'Defeating an enemy fires twin angelic rings across the arena & grants +14 ST!',
      minorStats: { instBonus: 5, bossDmgPct: 4 },
      minorDesc: '+5/+9/+13 Music Power & +4%/+7%/+10% Boss DMG',
    },
    {
      id: 'infinite_mana_emperor',
      name: 'Infinite Mana Emperor',
      title: 'Apex of Eternity',
      family: 'celestials_sovereigns',
      element: 'light',
      icon: '🌌',
      color: '#ff922b',
      portrait: 'assets/characters/boss_mana_emperor.jpg',
      trigger: 'finisher',
      cd: 5.5,
      majorName: 'Eternity Supernova',
      majorEffect: 'eternity_nova',
      majorMult: 2.0,
      healAmt: 12,
      majorDesc: '3rd-Hit Finisher unleashes the Mana Emperor’s cosmic supernova, shattering guards & restoring +12 HP/ST!',
      minorStats: { atk: 6, hp: 20, bossDmgPct: 6 },
      minorDesc: '+6/+10/+15 ATK, +20/+34/+50 HP & +6%/+10%/+14% Boss DMG',
    },
  ];

  const SOUL_BY_ID = Object.fromEntries(BOSS_SOULS.map((s) => [s.id, s]));

  // 6 Named Ring Resonances (triggered by slotting 2+ matching family echoes or iconic duos/trios in your 3-slot Ring)
  const RING_RESONANCES = [
    {
      id: 'res_knights_oath',
      name: 'Jumi & Briar Covenant',
      icon: '🌹',
      color: '#e64980',
      desc: 'Equip 2+ Knights & Phantoms Echoes -> +6 ATK & +8% ST Charge.',
      check: (equipped) => equipped.filter((s) => s.family === 'knights_phantoms').length >= 2,
      bonuses: { atkBonus: 6, stMultBonus: 0.08 },
    },
    {
      id: 'res_elemental_cataclysm',
      name: 'Primordial Titan Convergence',
      icon: '🌋',
      color: '#fd7e14',
      desc: 'Equip 2+ Elemental Titans Echoes -> +8 Music Power & +10% Boss DMG.',
      check: (equipped) => equipped.filter((s) => s.family === 'elemental_titans').length >= 2,
      bonuses: { instBonus: 8, bossDmgPct: 10 },
    },
    {
      id: 'res_dragon_dominion',
      name: 'Dragon Emperor’s Dominion',
      icon: '🐉',
      color: '#40c057',
      desc: 'Equip 2+ Wyrms & World-Beasts Echoes -> +9 ATK & +30 Max HP.',
      check: (equipped) => equipped.filter((s) => s.family === 'wyrms_beasts').length >= 2,
      bonuses: { atkBonus: 9, hpBonus: 30 },
    },
    {
      id: 'res_celestial_choir',
      name: 'Mana Sanctuary Chorus',
      icon: '👑',
      color: '#fcc419',
      desc: 'Equip 2+ Celestials & Sovereigns Echoes -> +8 ATK, +8 Music Power & +10% Boss DMG.',
      check: (equipped) => equipped.filter((s) => s.family === 'celestials_sovereigns').length >= 2,
      bonuses: { atkBonus: 8, instBonus: 8, bossDmgPct: 10 },
    },
    {
      id: 'res_twilight_monarchs',
      name: 'Twilight Monarchs',
      icon: '🌗',
      color: '#ae3ec9',
      desc: 'Equip at least 1 Light + 1 Dark Boss Echo -> +7 ATK, +15% Aspect Proc Power & +6% ST Charge.',
      check: (equipped) => equipped.some((s) => s.element === 'light') && equipped.some((s) => s.element === 'dark'),
      bonuses: { atkBonus: 7, stMultBonus: 0.06, procPowerPct: 15 },
    },
    {
      id: 'res_tri_pantheon',
      name: 'Grand Pantheon Harmony',
      icon: '🌟',
      color: '#4dabf7',
      desc: 'Equip 3 Boss Echoes from 3 different Soul Families -> +10 ATK, +25 Max HP, +8% Boss DMG & +20% Aspect Proc Power!',
      check: (equipped) => new Set(equipped.map((s) => s.family)).size >= 3,
      bonuses: { atkBonus: 10, hpBonus: 25, bossDmgPct: 8, procPowerPct: 20 },
    },
  ];

  // 3 Permanent Soulbinder Milestones (never inflate Lv.1 fresh save!)
  const SOULBINDER_MILESTONES = [
    {
      id: 'soul_seeker',
      icon: '🔮',
      title: 'Echo Seeker',
      desc: 'Attune 5 Boss Soul Echoes -> Permanent +4 ATK & +20 Max HP.',
      check: (unlockedCount) => unlockedCount >= 5,
      bonuses: { atkBonus: 4, hpBonus: 20 },
    },
    {
      id: 'soul_warden',
      icon: '💍',
      title: 'Aspect Ring Warden',
      desc: 'Attune 12 Boss Soul Echoes (or Master 4 to Rank III) -> Permanent +8 ATK, +35 Max HP & +8% Boss DMG.',
      check: (unlockedCount, masteredCount) => unlockedCount >= 12 || masteredCount >= 4,
      bonuses: { atkBonus: 8, hpBonus: 35, bossDmgPct: 8 },
    },
    {
      id: 'soul_sovereign',
      icon: '👑',
      title: 'Lord of Twenty Echoes',
      desc: 'Attune all 20 Boss Soul Echoes & Master 8+ to Rank III -> Permanent +14 ATK, +50 Max HP, +12% Boss DMG & +25% Aspect Proc Power!',
      check: (unlockedCount, masteredCount) => unlockedCount >= 20 && masteredCount >= 8,
      bonuses: { atkBonus: 14, hpBonus: 50, bossDmgPct: 12, procPowerPct: 25 },
    },
  ];

  function createDefaultBossSoulsState() {
    return {
      ranks: {},          // { [bossId]: 1 | 2 | 3 }
      majorId: null,      // 1 active Major Aspect Boss ID
      minorIds: [null, null], // 2 Minor Echo Boss IDs
      totalProcs: 0,
    };
  }

  function _getBossKills(state, bossId) {
    const bestiaryKills = (state && state.bestiary && Number(state.bestiary[bossId])) || 0;
    const rematchCleared = (state && state.bossRematchRecords && state.bossRematchRecords[bossId] && state.bossRematchRecords[bossId].clears) || 0;
    return Math.max(bestiaryKills, rematchCleared);
  }

  /**
   * Ensures state.bossSouls is valid AND retroactively attunes/upgrades Echoes from Bestiary/Rematch kills!
   */
  function syncBossSoulsFromBestiary(state) {
    if (!state || typeof state !== 'object') return createDefaultBossSoulsState();
    if (!state.bossSouls || typeof state.bossSouls !== 'object') {
      state.bossSouls = createDefaultBossSoulsState();
    }
    const bs = state.bossSouls;
    if (!bs.ranks || typeof bs.ranks !== 'object') bs.ranks = {};
    const newlyUnlocked = [];
    const newlyRankedUp = [];

    for (const s of BOSS_SOULS) {
      const prevRank = Math.max(0, Math.min(MAX_RANK, Math.floor(Number(bs.ranks[s.id]) || 0)));
      const kills = _getBossKills(state, s.id);
      let killRank = 0;
      if (kills >= KILL_THRESHOLDS[3]) killRank = 3;
      else if (kills >= KILL_THRESHOLDS[2]) killRank = 2;
      else if (kills >= KILL_THRESHOLDS[1]) killRank = 1;

      const finalRank = Math.max(prevRank, killRank);
      if (finalRank > 0) {
        bs.ranks[s.id] = finalRank;
        if (prevRank === 0 && finalRank >= 1) newlyUnlocked.push(s);
        else if (finalRank > prevRank) newlyRankedUp.push({ soul: s, rank: finalRank });
      } else {
        delete bs.ranks[s.id];
      }
    }

    // Sanitize equipped slots
    if (!bs.majorId || !SOUL_BY_ID[bs.majorId] || !((bs.ranks[bs.majorId] || 0) >= 1)) {
      bs.majorId = null;
    }
    if (!Array.isArray(bs.minorIds)) bs.minorIds = [null, null];
    const used = new Set(bs.majorId ? [bs.majorId] : []);
    bs.minorIds = [0, 1].map((i) => {
      const id = bs.minorIds[i] || null;
      if (id && SOUL_BY_ID[id] && (bs.ranks[id] || 0) >= 1 && !used.has(id)) {
        used.add(id);
        return id;
      }
      return null;
    });

    if (typeof bs.totalProcs !== 'number' || !Number.isFinite(bs.totalProcs) || bs.totalProcs < 0) {
      bs.totalProcs = 0;
    }

    return { bs, newlyUnlocked, newlyRankedUp };
  }

  function ensureBossSoulsState(state) {
    return syncBossSoulsFromBestiary(state).bs;
  }

  function getSynthesisCost(currentRank) {
    const r = Math.max(0, Math.min(MAX_RANK, Number(currentRank) || 0));
    if (r < 1 || r >= MAX_RANK) return null; // Rank 1 is earned via defeating the Boss
    if (r === 1) return { nextRank: 2, gold: 160, essenceQty: 2, coins: 2, reqKills: KILL_THRESHOLDS[2] };
    return { nextRank: 3, gold: 320, essenceQty: 4, coins: 4, reqKills: KILL_THRESHOLDS[3] };
  }

  function canSynthesizeSoulRank(state, bossId) {
    const bs = ensureBossSoulsState(state);
    const s = SOUL_BY_ID[bossId];
    if (!s) return { ok: false, reason: 'Unknown Boss Soul Echo.' };
    const rank = bs.ranks[bossId] || 0;
    if (rank < 1) {
      return { ok: false, locked: true, reason: `Defeat ${s.name} once to attune this Boss Soul Echo.` };
    }
    const cost = getSynthesisCost(rank);
    if (!cost) {
      return { ok: false, maxed: true, reason: `${s.name}'s Echo is already Rank III (MAX)!` };
    }
    const haveGold = state.gold || 0;
    const haveEss = (state.essences && state.essences[s.element]) || 0;
    const haveCoins = state.spiritCoins || 0;
    const canPayEssence = haveGold >= cost.gold && haveEss >= cost.essenceQty;
    const canPayCoins = haveCoins >= cost.coins;
    if (!canPayEssence && !canPayCoins) {
      return {
        ok: false,
        cost,
        canPayEssence: false,
        canPayCoins: false,
        reason: `Defeat ${s.name} ${cost.reqKills}x OR synthesize with ${cost.gold}g + ${cost.essenceQty} ${s.element} Essence OR ${cost.coins} Spirit Coins.`,
      };
    }
    return { ok: true, soul: s, rank, cost, canPayEssence, canPayCoins };
  }

  function synthesizeSoulRank(state, bossId, payWith = 'auto') {
    const bs = ensureBossSoulsState(state);
    const chk = canSynthesizeSoulRank(state, bossId);
    if (!chk.ok) return chk;
    const { soul, cost } = chk;
    let mode = payWith;
    if (mode !== 'essence' && mode !== 'coins') {
      mode = chk.canPayEssence ? 'essence' : 'coins';
    }
    if (mode === 'essence') {
      if (!chk.canPayEssence) return { ok: false, reason: `Need ${cost.gold}g + ${cost.essenceQty} ${soul.element} Essence.` };
      state.gold = Math.max(0, (state.gold || 0) - cost.gold);
      if (!state.essences) state.essences = {};
      state.essences[soul.element] = Math.max(0, (state.essences[soul.element] || 0) - cost.essenceQty);
    } else {
      if (!chk.canPayCoins) return { ok: false, reason: `Need ${cost.coins} Spirit Coins.` };
      state.spiritCoins = Math.max(0, (state.spiritCoins || 0) - cost.coins);
    }
    bs.ranks[bossId] = cost.nextRank;
    if (Array.isArray(state.diary)) {
      state.diary.push(`💍 Synthesized Boss Soul Echo: ${soul.icon} ${soul.name} Rank ${cost.nextRank}/3!`);
    }
    return { ok: true, soul, rank: cost.nextRank, paidWith: mode };
  }

  function equipBossSoul(state, slotType, bossId) {
    const bs = ensureBossSoulsState(state);
    if (slotType !== 'major' && slotType !== 'minor0' && slotType !== 'minor1') {
      return { ok: false, reason: 'Invalid Aspect Ring slot.' };
    }
    if (!bossId) {
      if (slotType === 'major') bs.majorId = null;
      else if (slotType === 'minor0') bs.minorIds[0] = null;
      else bs.minorIds[1] = null;
      return { ok: true, slotType, soul: null };
    }
    const s = SOUL_BY_ID[bossId];
    if (!s) return { ok: false, reason: 'Unknown Boss Soul Echo.' };
    if (!((bs.ranks[bossId] || 0) >= 1)) {
      return { ok: false, reason: `Defeat ${s.name} first to attune this Soul Echo!` };
    }
    // Prevent duplicate boss in another slot by clearing previous slot cleanly
    if (bs.majorId === bossId && slotType !== 'major') bs.majorId = null;
    if (bs.minorIds[0] === bossId && slotType !== 'minor0') bs.minorIds[0] = null;
    if (bs.minorIds[1] === bossId && slotType !== 'minor1') bs.minorIds[1] = null;

    if (slotType === 'major') bs.majorId = bossId;
    else if (slotType === 'minor0') bs.minorIds[0] = bossId;
    else bs.minorIds[1] = bossId;
    return { ok: true, slotType, soul: s };
  }

  function getSoulScaledValues(soul, rank) {
    const r = Math.max(1, Math.min(MAX_RANK, Number(rank) || 1));
    const minorScale = r === 3 ? 2.4 : r === 2 ? 1.65 : 1.0;
    const majorScale = r === 3 ? 1.65 : r === 2 ? 1.30 : 1.0;
    const ms = soul.minorStats || {};
    return {
      rank: r,
      cd: Number(Math.max(3.0, soul.cd - (r - 1) * 0.6).toFixed(1)),
      majorMult: Number((soul.majorMult * majorScale).toFixed(2)),
      healAmt: soul.healAmt ? Math.round(soul.healAmt * (r === 3 ? 1.85 : r === 2 ? 1.4 : 1.0)) : 0,
      atk: ms.atk ? Math.round(ms.atk * minorScale) : 0,
      hp: ms.hp ? Math.round(ms.hp * minorScale) : 0,
      bossDmgPct: ms.bossDmgPct ? Math.round(ms.bossDmgPct * minorScale) : 0,
      instBonus: ms.instBonus ? Math.round(ms.instBonus * minorScale) : 0,
      stMult: ms.stMult ? Number((ms.stMult * minorScale).toFixed(3)) : 0,
    };
  }

  function getBossSoulBonuses(state) {
    const bs = ensureBossSoulsState(state);
    const unlockedCount = BOSS_SOULS.filter((s) => (bs.ranks[s.id] || 0) >= 1).length;
    const masteredCount = BOSS_SOULS.filter((s) => (bs.ranks[s.id] || 0) >= MAX_RANK).length;

    const majorSoul = bs.majorId && SOUL_BY_ID[bs.majorId] && (bs.ranks[bs.majorId] || 0) >= 1
      ? { ...SOUL_BY_ID[bs.majorId], ...getSoulScaledValues(SOUL_BY_ID[bs.majorId], bs.ranks[bs.majorId]) }
      : null;

    const minorSouls = bs.minorIds.map((id) => {
      if (!id || !SOUL_BY_ID[id] || !((bs.ranks[id] || 0) >= 1)) return null;
      return { ...SOUL_BY_ID[id], ...getSoulScaledValues(SOUL_BY_ID[id], bs.ranks[id]) };
    });

    const equippedList = [majorSoul, minorSouls[0], minorSouls[1]].filter(Boolean);

    const out = {
      unlockedCount,
      masteredCount,
      totalSouls: BOSS_SOULS.length,
      majorSoul,
      minorSouls,
      atkBonus: 0,
      hpBonus: 0,
      instBonus: 0,
      stMultBonus: 0,
      bossDmgPct: 0,
      procPowerPct: 0,
      activeResonances: [],
    };

    // Minor Echoes grant full minor passives; Major Aspect grants 50% of its minor stats in addition to its reactive Major trigger!
    if (majorSoul) {
      out.atkBonus += Math.ceil((majorSoul.atk || 0) * 0.5);
      out.hpBonus += Math.ceil((majorSoul.hp || 0) * 0.5);
      out.instBonus += Math.ceil((majorSoul.instBonus || 0) * 0.5);
      out.bossDmgPct += Math.ceil((majorSoul.bossDmgPct || 0) * 0.5);
      out.stMultBonus += Number(((majorSoul.stMult || 0) * 0.5).toFixed(3));
    }
    for (const ms of minorSouls) {
      if (!ms) continue;
      out.atkBonus += ms.atk || 0;
      out.hpBonus += ms.hp || 0;
      out.instBonus += ms.instBonus || 0;
      out.bossDmgPct += ms.bossDmgPct || 0;
      out.stMultBonus += ms.stMult || 0;
    }

    for (const res of RING_RESONANCES) {
      if (res.check(equippedList)) {
        out.activeResonances.push(res);
        const b = res.bonuses || {};
        if (b.atkBonus) out.atkBonus += b.atkBonus;
        if (b.hpBonus) out.hpBonus += b.hpBonus;
        if (b.instBonus) out.instBonus += b.instBonus;
        if (b.stMultBonus) out.stMultBonus += b.stMultBonus;
        if (b.bossDmgPct) out.bossDmgPct += b.bossDmgPct;
        if (b.procPowerPct) out.procPowerPct += b.procPowerPct;
      }
    }

    if (equippedList.length > 0) {
      for (const ms of SOULBINDER_MILESTONES) {
        if (ms.check(unlockedCount, masteredCount)) {
          const b = ms.bonuses || {};
          if (b.atkBonus) out.atkBonus += b.atkBonus;
          if (b.hpBonus) out.hpBonus += b.hpBonus;
          if (b.instBonus) out.instBonus += b.instBonus;
          if (b.stMultBonus) out.stMultBonus += b.stMultBonus;
          if (b.bossDmgPct) out.bossDmgPct += b.bossDmgPct;
          if (b.procPowerPct) out.procPowerPct += b.procPowerPct;
        }
      }
    }

    out.stMultBonus = Number(out.stMultBonus.toFixed(3));
    return out;
  }

  function summarizeBossSouls(state) {
    const bs = ensureBossSoulsState(state);
    const bonuses = getBossSoulBonuses(state);
    const souls = BOSS_SOULS.map((s) => {
      const rank = bs.ranks[s.id] || 0;
      const kills = _getBossKills(state, s.id);
      const scaled = getSoulScaledValues(s, Math.max(1, rank));
      const chk = canSynthesizeSoulRank(state, s.id);
      const slot = bs.majorId === s.id ? 'major' : bs.minorIds[0] === s.id ? 'minor0' : bs.minorIds[1] === s.id ? 'minor1' : null;
      return {
        ...s,
        rank,
        kills,
        unlocked: rank >= 1,
        mastered: rank >= MAX_RANK,
        slot,
        scaled,
        canUpgrade: Boolean(chk.ok),
        canPayEssence: Boolean(chk.canPayEssence),
        canPayCoins: Boolean(chk.canPayCoins),
        nextCost: chk.cost || null,
        lockReason: chk.reason || '',
      };
    });

    const upgradeableCount = souls.filter((s) => s.canUpgrade).length;
    const emptySlotReady =
      (!bs.majorId && bonuses.unlockedCount >= 1) ||
      (!bs.minorIds[0] && bonuses.unlockedCount >= 2) ||
      (!bs.minorIds[1] && bonuses.unlockedCount >= 3);

    return {
      bonuses,
      souls,
      majorId: bs.majorId,
      minorIds: bs.minorIds.slice(),
      totalProcs: bs.totalProcs || 0,
      upgradeableCount,
      emptySlotReady,
      badgeCount: upgradeableCount + (emptySlotReady ? 1 : 0),
      resonances: RING_RESONANCES.map((r) => ({
        ...r,
        active: bonuses.activeResonances.some((ar) => ar.id === r.id),
      })),
      milestones: SOULBINDER_MILESTONES.map((m) => ({
        ...m,
        unlocked: m.check(bonuses.unlockedCount, bonuses.masteredCount),
      })),
    };
  }

  function buildAspectRingSvg(state) {
    const sum = summarizeBossSouls(state);
    const maj = sum.bonuses.majorSoul;
    const m0 = sum.bonuses.minorSouls[0];
    const m1 = sum.bonuses.minorSouls[1];
    const resCount = sum.bonuses.activeResonances.length;
    const ringColor = resCount > 0 ? sum.bonuses.activeResonances[0].color : '#d9a441';

    const node = (cx, cy, r, soul, tag, slotType) => {
      const fill = soul ? '#fffdf6' : '#efe6d2';
      const stroke = soul ? soul.color : '#c0ad8c';
      const stars = soul ? '★'.repeat(soul.rank) : 'EMPTY';
      return `
        <g data-ring-slot="${slotType}" style="cursor:pointer;">
          <circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${soul ? 3.2 : 1.8}" />
          <text x="${cx}" y="${cy + 6}" font-size="${r > 24 ? 19 : 15}" text-anchor="middle">${soul ? soul.icon : '💍'}</text>
          <text x="${cx}" y="${cy - r - 5}" font-size="8.2" font-weight="bold" fill="#6b5438" text-anchor="middle">${tag}</text>
          <text x="${cx}" y="${cy + r + 12}" font-size="8.2" font-weight="${soul ? 'bold' : 'normal'}" fill="#2d2018" text-anchor="middle">${soul ? soul.name.slice(0, 18) : 'Open Socket'}</text>
          <text x="${cx}" y="${cy + r + 21}" font-size="7.3" fill="${soul && soul.rank >= 3 ? '#d97706' : '#7a654a'}" text-anchor="middle">${stars}</text>
        </g>
      `;
    };

    return `
      <svg viewBox="0 0 360 220" width="100%" style="max-width:360px;display:block;margin:0 auto;background:radial-gradient(circle at 50% 52%,rgba(255,248,225,0.96),rgba(235,222,190,0.94));border:2px solid #d5bd8a;border-radius:12px;">
        <circle cx="180" cy="112" r="68" fill="none" stroke="${ringColor}" stroke-width="${resCount > 0 ? 3.5 : 2}" stroke-dasharray="${resCount > 0 ? 'none' : '5 4'}" opacity="0.72" />
        <line x1="180" y1="54" x2="96" y2="148" stroke="${ringColor}" stroke-width="2" opacity="0.55" />
        <line x1="180" y1="54" x2="264" y2="148" stroke="${ringColor}" stroke-width="2" opacity="0.55" />
        <line x1="96" y1="148" x2="264" y2="148" stroke="${ringColor}" stroke-width="2" opacity="0.55" />
        <circle cx="180" cy="118" r="28" fill="rgba(42,31,24,0.88)" stroke="${ringColor}" stroke-width="2" />
        <text x="180" y="114" font-size="11" font-weight="bold" fill="#ffe8a3" text-anchor="middle">${resCount > 0 ? `★ ${resCount} RES` : 'RING'}</text>
        <text x="180" y="127" font-size="7.2" fill="#e5d7be" text-anchor="middle">${sum.bonuses.unlockedCount}/20 SOULS</text>
        ${node(180, 52, 26, maj, 'MAJOR ASPECT', 'major')}
        ${node(92, 152, 22, m0, 'MINOR I', 'minor0')}
        ${node(268, 152, 22, m1, 'MINOR II', 'minor1')}
      </svg>
    `;
  }

  const api = {
    MAX_RANK,
    KILL_THRESHOLDS,
    FAMILIES,
    FAMILY_BY_ID,
    TRIGGER_META,
    BOSS_SOULS,
    SOUL_BY_ID,
    RING_RESONANCES,
    SOULBINDER_MILESTONES,
    createDefaultBossSoulsState,
    syncBossSoulsFromBestiary,
    ensureBossSoulsState,
    getSynthesisCost,
    canSynthesizeSoulRank,
    synthesizeSoulRank,
    equipBossSoul,
    getSoulScaledValues,
    getBossSoulBonuses,
    summarizeBossSouls,
    buildAspectRingSvg,
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.LOM = root.LOM || {};
    root.LOM.BossSouls = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
