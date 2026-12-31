/**
 * Fa'Diel Chronicles — Semi-Final Bosses & Grand Final Boss Climaxes (LOM.BossClimax)
 * Tags the 6 Regional Semi-Final Bosses (2-Phase Guardians) and 4 Multi-Phase Grand Final
 * Bosses (3-Phase Sovereign Climaxes), and builds dramatic 2-Stage Semi-Final -> Final Boss
 * Climax encounters without altering the canonical 20-boss catalog count.
 */
(function (root) {
  'use strict';

  const SEMI_FINAL_BOSSES = [
    {
      id: 'world_eater_fenrir',
      tier: 'semi_final',
      regionId: 'emerald_canopy',
      regionName: 'Emerald Canopy',
      stageId: 'mana_bough_promenade',
      title: 'Semi-Final Boss — Primeval Wolf of the Bough',
      subtitle: 'EMERALD CANOPY SEMI-FINAL BOSS',
      bgImage: 'assets/backgrounds/tree_of_mana.jpg',
      maxPhases: 2,
      color: '#6ad191',
      phase2Banner: '🐺 FENRIR SHATTERS HIS ANCIENT CHAINS! 🐺',
      phase2Element: 'wind',
      rewardGold: 420,
      rewardXp: 360,
    },
    {
      id: 'solar_colossus_helios',
      tier: 'semi_final',
      regionId: 'ember_wastes',
      regionName: 'Ember Wastes',
      stageId: 'obsidian_crater_gate',
      title: 'Semi-Final Boss — Molten Titan of the Forge',
      subtitle: 'EMBER WASTES SEMI-FINAL BOSS',
      bgImage: 'assets/backgrounds/obsidian_crater.jpg',
      maxPhases: 2,
      color: '#ff6b35',
      phase2Banner: '☀ HELIOS IGNITES SOLAR MELTDOWN! ☀',
      phase2Element: 'light',
      rewardGold: 460,
      rewardXp: 400,
    },
    {
      id: 'abyssal_kraken_thalassa',
      tier: 'semi_final',
      regionId: 'sapphire_coast',
      regionName: 'Sapphire Coast',
      stageId: 'abyssal_trench_gate',
      title: 'Semi-Final Boss — Sovereign of the Trench',
      subtitle: 'SAPPHIRE COAST SEMI-FINAL BOSS',
      bgImage: 'assets/backgrounds/abyssal_trench.jpg',
      maxPhases: 2,
      color: '#48cae4',
      phase2Banner: '🐙 THALASSA SUMMONS THE ABYSSAL MAELSTROM! 🐙',
      phase2Element: 'dark',
      rewardGold: 480,
      rewardXp: 420,
    },
    {
      id: 'clockwork_god_aion',
      tier: 'semi_final',
      regionId: 'gilded_highland',
      regionName: 'Gilded Highland',
      stageId: 'chrono_spire_gate',
      title: 'Semi-Final Boss — Arch-Automaton of Frozen Time',
      subtitle: 'GILDED HIGHLAND SEMI-FINAL BOSS',
      bgImage: 'assets/backgrounds/clockwork_tower.jpg',
      maxPhases: 2,
      color: '#ffe066',
      phase2Banner: '⚙ AION REWINDS THE PENDULUM OF FATE! ⚙',
      phase2Element: 'light',
      rewardGold: 520,
      rewardXp: 460,
    },
    {
      id: 'dread_lord_malakor',
      tier: 'semi_final',
      regionId: 'twilight_hollow',
      regionName: 'Twilight Hollow',
      stageId: 'shadow_catacombs_gate',
      title: 'Semi-Final Boss — Reaper of the Soul Gate',
      subtitle: 'TWILIGHT HOLLOW SEMI-FINAL BOSS',
      bgImage: 'assets/backgrounds/shadow_catacombs.jpg',
      maxPhases: 2,
      color: '#c77dff',
      phase2Banner: '💀 MALAKOR OPENS THE GATE OF SOULS! 💀',
      phase2Element: 'fire',
      rewardGold: 560,
      rewardXp: 500,
    },
    {
      id: 'celestial_archon_seraphiel',
      tier: 'semi_final',
      regionId: 'starlight_sanctuary',
      regionName: 'Starlight Sanctuary',
      stageId: 'mana_sanctuary_gate',
      title: 'Semi-Final Boss — Warden of the Apex Throne',
      subtitle: 'SANCTUARY APEX SEMI-FINAL BOSS',
      bgImage: 'assets/backgrounds/mana_sanctuary_apex.jpg',
      maxPhases: 2,
      color: '#fff3bf',
      phase2Banner: '⚖ SERAPHIEL UNSEALS THE JUDGMENT BLADE! ⚖',
      phase2Element: 'wind',
      rewardGold: 620,
      rewardXp: 560,
    },
  ];

  const FINAL_BOSSES = [
    {
      id: 'arch_dragon_aurelion',
      climaxId: 'climax_act1_aurelion',
      tier: 'final',
      actLabel: 'ACT I GRAND FINALE',
      title: "Act I Final Boss — Arch-Dragon Aurelion, Mana's Echo",
      subtitle: 'ACT I FINAL BOSS · 3-PHASE SOVEREIGN',
      semiFinalBossId: 'world_eater_fenrir',
      bgImage: 'assets/backgrounds/tree_of_mana.jpg',
      maxPhases: 3,
      color: '#ffe066',
      rewardGold: 950,
      rewardXp: 820,
    },
    {
      id: 'seraphina_mana_avatar',
      climaxId: 'climax_act2_seraphina',
      tier: 'final',
      actLabel: 'ACT II GRAND FINALE',
      title: "Act II Final Boss — Seraphina, Eternity's Avatar",
      subtitle: 'ACT II FINAL BOSS · 3-PHASE CELESTIAL AVATAR',
      semiFinalBossId: 'clockwork_god_aion',
      bgImage: 'assets/backgrounds/citadel_of_eternity.jpg',
      maxPhases: 3,
      color: '#c77dff',
      rewardGold: 1200,
      rewardXp: 1050,
    },
    {
      id: 'abyssal_dragon_nyxar',
      climaxId: 'climax_act3_nyxar',
      tier: 'final',
      actLabel: 'ACT III GRAND FINALE',
      title: 'Act III Final Boss — Abyssal Dragon Nyxar',
      subtitle: 'ACT III FINAL BOSS · 3-PHASE ECLIPSE WYRM',
      semiFinalBossId: 'dread_lord_malakor',
      bgImage: 'assets/backgrounds/jumi_starlight_core.jpg',
      maxPhases: 3,
      color: '#9d4edd',
      rewardGold: 1450,
      rewardXp: 1280,
    },
    {
      id: 'infinite_mana_emperor',
      climaxId: 'climax_true_emperor',
      tier: 'final',
      isTrueFinal: true,
      actLabel: 'TRUE GRAND FINALE',
      title: 'True Final Boss — Infinite Mana Emperor',
      subtitle: 'TRUE GRAND FINAL BOSS · 3-PHASE TRANSCENDENT SOVEREIGN',
      semiFinalBossId: 'celestial_archon_seraphiel',
      bgImage: 'assets/backgrounds/mana_sanctuary_apex.jpg',
      maxPhases: 3,
      color: '#ff9f1c',
      rewardGold: 2000,
      rewardXp: 1800,
    },
  ];

  const SEMI_FINAL_MAP = Object.fromEntries(SEMI_FINAL_BOSSES.map((b) => [b.id, b]));
  const FINAL_BOSS_MAP = Object.fromEntries(FINAL_BOSSES.map((b) => [b.id, b]));
  const CLIMAX_BY_ID = Object.fromEntries(FINAL_BOSSES.map((b) => [b.climaxId, b]));

  /** Annotate canonical Schemas.ENEMIES bosses with tier metadata without changing the 20-boss count */
  function annotateBossCatalog(Schemas) {
    if (!Schemas || !Schemas.ENEMIES) return;
    for (const sf of SEMI_FINAL_BOSSES) {
      const def = Schemas.ENEMIES[sf.id];
      if (!def) continue;
      def.isSemiFinal = true;
      def.bossTier = 'semi_final';
      def.bossSubtitle = sf.subtitle;
      def.maxPhases = 2;
    }
    for (const fb of FINAL_BOSSES) {
      const def = Schemas.ENEMIES[fb.id];
      if (!def) continue;
      def.isFinalBoss = true;
      def.isFinale = true;
      def.isTrueFinal = Boolean(fb.isTrueFinal);
      def.bossTier = 'final';
      def.bossSubtitle = fb.subtitle;
      def.maxPhases = 3;
    }
    // Also upgrade the Apex Throne encounter (chronicle_emperor) into a true 2-stage Semi-Final -> True Final Boss Climax!
    if (Schemas.ENCOUNTERS && Schemas.ENCOUNTERS.chronicle_emperor) {
      Schemas.ENCOUNTERS.chronicle_emperor.isFinalClimax = true;
      Schemas.ENCOUNTERS.chronicle_emperor.waves = [
        [{ type: 'celestial_archon_seraphiel', x: 700, z: 355 }],
        [{ type: 'infinite_mana_emperor', x: 700, z: 355 }],
      ];
    }
  }

  function getBossTierInfo(bossId) {
    if (FINAL_BOSS_MAP[bossId]) return FINAL_BOSS_MAP[bossId];
    if (SEMI_FINAL_MAP[bossId]) return SEMI_FINAL_MAP[bossId];
    return null;
  }

  /** Build a standalone Semi-Final Boss encounter scaled fairly to hero level */
  function buildSemiFinalEncounter(bossId, Schemas) {
    const sf = SEMI_FINAL_MAP[bossId];
    const def = Schemas && Schemas.ENEMIES && Schemas.ENEMIES[bossId];
    if (!sf || !def) return null;
    return {
      id: `semi_final_${bossId}`,
      title: sf.title,
      bgImage: sf.bgImage,
      primaryElement: def.element || 'light',
      isSemiFinalEncounter: true,
      semiFinalBossId: bossId,
      bossTier: 'semi_final',
      rewardGold: sf.rewardGold,
      rewardXp: sf.rewardXp,
      waves: [[{ type: bossId, x: 720, z: 358 }]],
    };
  }

  /** Build a dramatic 2-Stage Climax encounter: Wave 1 Semi-Final Boss -> Wave 2 Grand Final Boss! */
  function buildFinalClimaxEncounter(climaxIdOrBossId, Schemas) {
    const fb = CLIMAX_BY_ID[climaxIdOrBossId] || FINAL_BOSS_MAP[climaxIdOrBossId];
    const def = fb && Schemas && Schemas.ENEMIES && Schemas.ENEMIES[fb.id];
    const sfDef = fb && Schemas && Schemas.ENEMIES && Schemas.ENEMIES[fb.semiFinalBossId];
    if (!fb || !def || !sfDef) return null;
    return {
      id: fb.climaxId,
      title: `${fb.actLabel}: ${def.name}`,
      bgImage: fb.bgImage,
      primaryElement: def.element || 'light',
      isFinalClimax: true,
      isTrueFinal: Boolean(fb.isTrueFinal),
      semiFinalBossId: fb.semiFinalBossId,
      finalBossId: fb.id,
      bossTier: 'final',
      rewardGold: fb.rewardGold,
      rewardXp: fb.rewardXp,
      waves: [
        [{ type: fb.semiFinalBossId, x: 720, z: 358 }],
        [{ type: fb.id, x: 720, z: 358 }],
      ],
    };
  }

  // Auto-annotate if Schemas is already present
  if (root.LOM && root.LOM.Schemas) {
    annotateBossCatalog(root.LOM.Schemas);
  }

  const api = {
    SEMI_FINAL_BOSSES,
    FINAL_BOSSES,
    SEMI_FINAL_MAP,
    FINAL_BOSS_MAP,
    CLIMAX_BY_ID,
    annotateBossCatalog,
    getBossTierInfo,
    buildSemiFinalEncounter,
    buildFinalClimaxEncounter,
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.LOM = root.LOM || {};
    root.LOM.BossClimax = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
