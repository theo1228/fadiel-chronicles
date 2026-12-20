/**
 * Fa'Diel Chronicles — Multi-Room Dungeon Expeditions (4-Room & 6-Room Marathon)
 * and Repeatable World Tiers I–IV Scaling.
 *
 * Pure zero-build UMD/IIFE module shared by land_make.js, combat_25d.js,
 * and headless Node verification tests.
 */
(function (root) {
  'use strict';

  const EXPEDITION_DEPTHS = {
    standard: {
      id: 'standard',
      label: 'Standard Expedition (4 Rooms)',
      shortLabel: '4-Room',
      targetRooms: 4,
      bossTargetRooms: 3,
      rewardMult: 1.0,
    },
    deep: {
      id: 'deep',
      label: 'Deep Marathon (6 Rooms · +60% Loot)',
      shortLabel: '6-Room',
      targetRooms: 6,
      bossTargetRooms: 5,
      rewardMult: 1.6,
    },
    abyssal: {
      id: 'abyssal',
      label: 'Abyssal Marathon (10 Rooms · +140% Loot)',
      shortLabel: '10-Room',
      targetRooms: 10,
      bossTargetRooms: 8,
      rewardMult: 2.4,
    },
    odyssey: {
      id: 'odyssey',
      label: 'Grand Odyssey (14 Rooms · +220% Loot)',
      shortLabel: '14-Room',
      targetRooms: 14,
      bossTargetRooms: 11,
      rewardMult: 3.2,
    },
    eternal: {
      id: 'eternal',
      label: 'Eternal Odyssey (20 Rooms · +350% Loot)',
      shortLabel: '20-Room',
      targetRooms: 20,
      bossTargetRooms: 16,
      rewardMult: 4.5,
    },
  };

  const WORLD_TIERS = {
    1: { tier: 1, name: 'Tier I · Storybook', hpMult: 1.0, atkMult: 1.0, rewardMult: 1.0, icon: '📖' },
    2: { tier: 2, name: 'Tier II · Veteran', hpMult: 1.4, atkMult: 1.25, rewardMult: 1.5, icon: '⚔' },
    3: { tier: 3, name: 'Tier III · Heroic', hpMult: 1.9, atkMult: 1.55, rewardMult: 2.2, icon: '🔥' },
    4: { tier: 4, name: 'Tier IV · Mythic Nightmare', hpMult: 2.6, atkMult: 1.95, rewardMult: 3.2, icon: '👑' },
    5: { tier: 5, name: 'Tier V · Eternal Sovereign', hpMult: 3.5, atkMult: 2.4, rewardMult: 4.5, icon: '🌌' },
    6: { tier: 6, name: 'Tier VI · Astral Infinity', hpMult: 4.8, atkMult: 3.0, rewardMult: 6.0, icon: '✦' },
    7: { tier: 7, name: 'Tier VII · Astral Mythos', hpMult: 6.4, atkMult: 3.7, rewardMult: 8.0, icon: '🌠' },
    8: { tier: 8, name: 'Tier VIII · Void Sovereign', hpMult: 8.5, atkMult: 4.5, rewardMult: 10.5, icon: '🌑' },
    9: { tier: 9, name: 'Tier IX · Celestial Apex', hpMult: 11.5, atkMult: 5.4, rewardMult: 12.8, icon: '☀' },
    10: { tier: 10, name: 'Tier X · Infinite Legend', hpMult: 15.0, atkMult: 6.5, rewardMult: 15.0, icon: '♾' },
  };

  function getWorldTierMeta(tier) {
    const clamped = Math.max(1, Math.min(10, Math.floor(Number(tier) || 1)));
    return WORLD_TIERS[clamped] || WORLD_TIERS[1];
  }

  function getExpeditionDepthMeta(depthId) {
    return EXPEDITION_DEPTHS[depthId] || EXPEDITION_DEPTHS.standard;
  }

  function expandEncounterWaves(encounter, opts) {
    if (
      !encounter ||
      !Array.isArray(encounter.waves) ||
      encounter.waves.length === 0 ||
      encounter.isEndless ||
      encounter.isDojo ||
      encounter.isBossRush ||
      !opts ||
      !opts.expeditionDepth ||
      opts.expeditionDepth === 'classic'
    ) {
      return encounter ? encounter.waves : [];
    }

    const depthCfg = getExpeditionDepthMeta(opts.expeditionDepth);
    const origWaves = encounter.waves;
    const lastWave = origWaves[origWaves.length - 1] || [];
    const bossIds = new Set([
      'lord_brambelot',
      'arch_dragon_aurelion',
      'jumi_guardian',
      'crystal_wyrm_veloria',
      'flame_abbot_ignis',
      'dread_lord_malakor',
      'mirror_phantom_noir',
      'seraphina_mana_avatar',
      'chrono_sphinx_aeon',
      'abyssal_kraken_thalassa',
      'eclipse_empress_nyx',
      'mana_sovereign_radiance',
      'grand_lich_mordecai',
      'leviathan_empress_scyla',
      'solar_colossus_helios',
      'clockwork_god_aion',
      'abyssal_dragon_nyxar',
      'world_eater_fenrir',
      'celestial_archon_seraphiel',
      'infinite_mana_emperor',
    ]);
    const hasBoss = lastWave.some((sp) => sp && bossIds.has(sp.type));
    const target = hasBoss ? depthCfg.bossTargetRooms : depthCfg.targetRooms;
    if (origWaves.length >= target) {
      return origWaves.slice();
    }

    const pool = [];
    for (const w of origWaves) {
      for (const sp of w) {
        if (sp && sp.type && !bossIds.has(sp.type) && !pool.includes(sp.type)) {
          pool.push(sp.type);
        }
      }
    }
    const fallbackPool = ['bramble_slime', 'cinder_imp', 'aegis_knight', 'astral_mage'];
    const usePool = pool.length > 0 ? pool : fallbackPool;

    const extrasNeeded = target - origWaves.length;
    const expanded = origWaves.slice(0, origWaves.length - 1).map((w) => w.slice());
    for (let i = 0; i < extrasNeeded; i++) {
      const count = i === extrasNeeded - 1 ? 3 : 2 + (i % 2);
      const wave = [];
      for (let k = 0; k < count; k++) {
        const type = usePool[(i + k) % usePool.length];
        wave.push({
          type,
          x: 615 + k * 95,
          z: 325 + ((i + k) % 3) * 42,
        });
      }
      expanded.push(wave);
    }
    expanded.push(lastWave.slice());
    return expanded;
  }

  const api = {
    EXPEDITION_DEPTHS,
    WORLD_TIERS,
    getWorldTierMeta,
    getExpeditionDepthMeta,
    expandEncounterWaves,
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.LOM = root.LOM || {};
    root.LOM.DungeonExpeditions = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
