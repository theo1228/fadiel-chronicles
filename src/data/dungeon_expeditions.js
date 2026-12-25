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

  const ENDLESS_SPIRE_MILESTONES = [
    {
      floor: 5,
      bonusAtk: 1,
      bonusHp: 10,
      spiritCoins: 2,
      starQuartz: 1,
      title: 'Spire Climber',
      label: 'Floor 5: +1 ATK, +10 HP (+2 Spirit Coins, +1 Star Quartz)',
    },
    {
      floor: 10,
      bonusAtk: 2,
      bonusHp: 20,
      spiritCoins: 3,
      starQuartz: 2,
      title: 'Astral Ascendant',
      label: 'Floor 10: +2 ATK, +20 HP (+3 Spirit Coins, +2 Star Quartz)',
    },
    {
      floor: 20,
      bonusAtk: 4,
      bonusHp: 40,
      spiritCoins: 5,
      starQuartz: 3,
      title: 'Sovereign of Eternity',
      label: 'Floor 20: +4 ATK, +40 HP (+5 Spirit Coins, +3 Star Quartz)',
    },
  ];

  const ENDLESS_SPIRE_BLESSINGS = [
    {
      id: 'spire_fury',
      name: 'Spire Fury',
      icon: '⚔',
      color: '#ff8a4c',
      desc: '+18% Hero ATK for the rest of this Spire climb.',
      effect: { atkMult: 1.18 },
    },
    {
      id: 'spire_tempo',
      name: 'Astral Tempo',
      icon: '⚡',
      color: '#72efdd',
      desc: '+14% Attack/Move Speed & +15% ST Charge.',
      effect: { speedMult: 1.14, stMult: 1.15 },
    },
    {
      id: 'spire_vitality',
      name: 'Mana Font',
      icon: '💚',
      color: '#80ed99',
      desc: '+25 Max HP for this run & Full HP Restore!',
      effect: { maxHpBonus: 25, fullHeal: true },
    },
    {
      id: 'spire_crit',
      name: 'Starlight Edge',
      icon: '★',
      color: '#ffe066',
      desc: '+12% Critical Hit Chance & +25 ST immediately.',
      effect: { critBonus: 0.12, stInstant: 25 },
    },
    {
      id: 'spire_instrument',
      name: 'Harmonic Surge',
      icon: '🎵',
      color: '#c77dff',
      desc: '+25% Instrument & Special Technique Power.',
      effect: { instBonus: 12, stMult: 1.2 },
    },
    {
      id: 'spire_aegis',
      name: 'Sovereign Ward',
      icon: '🛡',
      color: '#74c0fc',
      desc: '+3 DEF for this climb & restore 50% Max HP.',
      effect: { defBonus: 3, healPct: 0.5 },
    },
  ];

  function summarizeEndlessSpireProgress(state) {
    const bestFloor = Math.max(0, Number((state && state.endlessBestFloor) || 0));
    const claimedRaw = (state && Array.isArray(state.endlessMilestonesClaimed)) ? state.endlessMilestonesClaimed : [];
    const claimedSet = new Set(claimedRaw.map((n) => Number(n)));
    let bonusAtk = 0;
    let bonusHp = 0;
    let nextMilestone = null;
    for (const m of ENDLESS_SPIRE_MILESTONES) {
      if (bestFloor >= m.floor || claimedSet.has(m.floor)) {
        bonusAtk = Math.max(bonusAtk, m.bonusAtk);
        bonusHp = Math.max(bonusHp, m.bonusHp);
      } else if (!nextMilestone) {
        nextMilestone = m;
      }
    }
    return {
      bestFloor,
      claimedFloors: Array.from(claimedSet).sort((a, b) => a - b),
      bonusAtk,
      bonusHp,
      nextMilestone,
      milestones: ENDLESS_SPIRE_MILESTONES,
    };
  }

  function pickSpireBossForFloor(floor, Schemas) {
    const enemies = (Schemas && Schemas.ENEMIES) || {};
    const bosses = Object.values(enemies)
      .filter((en) => en && en.isBoss && !en.isDummy)
      .sort((a, b) => (a.maxHp || 0) - (b.maxHp || 0));
    if (bosses.length === 0) return 'lord_brambelot';
    const bossIndex = Math.max(0, Math.floor(Math.max(3, Number(floor) || 3) / 3) - 1);
    return bosses[bossIndex % bosses.length].id;
  }

  function rollSpireBlessingDraft(floor, activeBoons) {
    const countMap = {};
    for (const id of Array.isArray(activeBoons) ? activeBoons : []) {
      countMap[id] = (countMap[id] || 0) + 1;
    }
    const total = ENDLESS_SPIRE_BLESSINGS.length;
    const startIdx = Math.max(0, Math.floor((Number(floor) || 3) / 3) * 2) % total;
    // Prefer less-stacked blessings while guaranteeing 3 distinct choices
    const ranked = ENDLESS_SPIRE_BLESSINGS.map((b, i) => ({
      blessing: b,
      stacks: countMap[b.id] || 0,
      order: (i - startIdx + total) % total,
    })).sort((a, b) => a.stacks - b.stacks || a.order - b.order);
    return ranked.slice(0, 3).map((r) => r.blessing);
  }

  const api = {
    EXPEDITION_DEPTHS,
    WORLD_TIERS,
    ENDLESS_SPIRE_MILESTONES,
    ENDLESS_SPIRE_BLESSINGS,
    getWorldTierMeta,
    getExpeditionDepthMeta,
    expandEncounterWaves,
    summarizeEndlessSpireProgress,
    pickSpireBossForFloor,
    rollSpireBlessingDraft,
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.LOM = root.LOM || {};
    root.LOM.DungeonExpeditions = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
