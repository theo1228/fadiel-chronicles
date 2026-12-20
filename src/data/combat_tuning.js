/**
 * Combat Tuning, Z-Lane Hitboxes, Attack Frame Phases, Drop Magnet Kinematics
 * & Ability-to-ST "Spark!" / Multi-Ability Spark Chain Evaluation.
 *
 * Pure zero-build UMD/IIFE helper module shared by schemas.js, combat_25d.js,
 * renderer.js, and headless Node verification tests.
 */
(function (root) {
  'use strict';

  /** Centralized Legend of Mana 2.5D Combat Tuning (Single Source of Truth) */
  const COMBAT_TUNING = {
    zLaneTolerance: 26, // Crisp 2.5D Z-depth lane alignment tolerance for melee hitboxes
    quickCombo: {
      startupSec: 0.025,       // ~1.5 frames snappy wind-up
      activeSec: 0.115,        // ~7 frames active slash window
      recoverySec: 0.08,       // ~5 frames follow-through
      finisherRecoverySec: 0.14,
      comboWindowSec: 0.65,
      hitstopSec: 0.050,       // 3 frames @ 60fps
      knockbackX: 130,
      launchY: 88,
      stGain: 11,
    },
    heavyAttack: {
      startupSec: 0.12,        // ~7 frames telegraphed wind-up before active frames
      activeSec: 0.14,         // ~8.5 frames heavy cleave + forward lunge
      recoverySec: 0.16,       // ~9.5 frames weighty recovery
      lungeDist: 28,
      hitstopSec: 0.083,       // 5 frames @ 60fps
      knockbackX: 265,
      launchY: 255,
      stGain: 18,
      guardBreakStagger: 22,
    },
    specialTech: {
      invulnSec: 0.72,
      durationSec: 0.56,
      hitstopSec: 0.092,
      stCost: 100,
      damageTakenStGain: 12,
    },
    drops: {
      xpCrystalMagnetRadius: 122,
      coinMagnetRadius: 110,
      collectRadius: 28,
      bounceGravity: 540,
      bounceRestitution: 0.48,
      risingPitchWindowSec: 2.2,
      maxPitchStep: 10,
    },
    abilitySpark: {
      defaultThreshold: 3,
    },
  };

  /** 9 Iconic Legend of Mana Equipable Action Abilities */
  const EQUIPABLE_ABILITIES = {
    lunge: {
      id: 'lunge',
      name: 'Lunge',
      icon: '💨',
      slotDefault: 0,
      keyHint: 'Space/1',
      padHint: 'B',
      cooldownSec: 0.52,
      invulnSec: 0.28,
      speed: 440,
      desc: 'Forward burst lunge with Shadowstep dodge window',
    },
    backflip: {
      id: 'backflip',
      name: 'Backflip',
      icon: '🌀',
      slotDefault: 1,
      keyHint: 'N/2',
      padHint: 'LB+B',
      cooldownSec: 0.62,
      invulnSec: 0.36,
      backSpeed: 350,
      jumpVy: 220,
      durationSec: 0.30,
      desc: 'Acrobatic evasive somersault with extended i-frames',
    },
    guard: {
      id: 'guard',
      name: 'Guard',
      icon: '🛡',
      slotDefault: 2,
      keyHint: 'L/3',
      padHint: 'LB',
      cooldownSec: 0,
      parryWindowSec: 0.24,
      desc: 'Defensive brace & golden Perfect Parry counter',
    },
    jump: {
      id: 'jump',
      name: 'Jump',
      icon: '⬆',
      slotDefault: 3,
      keyHint: 'M/4',
      padHint: 'LB+A',
      cooldownSec: 0.35,
      jumpVy: 345,
      gravity: 940,
      desc: 'Vertical leap to evade low strikes & plunge-attack',
    },
    roll: {
      id: 'roll',
      name: 'Roll',
      icon: '🌀',
      slotDefault: -1,
      keyHint: '1-4',
      padHint: 'Slot',
      cooldownSec: 0.42,
      invulnSec: 0.42,
      speed: 440,
      durationSec: 0.28,
      desc: 'Low invulnerable tumble through foes—flanks Shielded Knights!',
    },
    grapple: {
      id: 'grapple',
      name: 'Grapple',
      icon: '🤼',
      slotDefault: -1,
      keyHint: '1-4',
      padHint: 'Slot',
      cooldownSec: 0.65,
      range: 92,
      dmgMult: 1.25,
      desc: 'Grab nearby foe, shatter Shields & hurl into enemies!',
    },
    counter: {
      id: 'counter',
      name: 'Counter',
      icon: '⚡',
      slotDefault: -1,
      keyHint: '1-4',
      padHint: 'Slot',
      cooldownSec: 0.72,
      durationSec: 0.48,
      windowSec: 0.50,
      desc: '0.50s Riposte Stance — deflects incoming hits into a stunning counter!',
    },
    double_jump: {
      id: 'double_jump',
      name: 'Double Jump',
      icon: '🪽',
      slotDefault: -1,
      keyHint: '1-4',
      padHint: 'Slot',
      cooldownSec: 0.28,
      jumpVy: 360,
      airJumpVy: 335,
      gravity: 920,
      desc: 'Leap & soar with a mid-air wind boost to dodge arena hazards!',
    },
    spin: {
      id: 'spin',
      name: 'Spin',
      icon: '🌪',
      slotDefault: -1,
      keyHint: '1-4',
      padHint: 'Slot',
      cooldownSec: 0.58,
      range: 96,
      dmgMult: 1.15,
      durationSec: 0.30,
      desc: '360° whirlwind cleave striking all foes around your Z-lane!',
    },
  };

  /** Legend of Mana Special Techniques (ST) — Weapon Defaults + Sparkable & Multi-Ability Spark Chains! */
  const SPECIAL_TECHNIQUES = {
    solar_cyclone: {
      id: 'solar_cyclone',
      name: 'Solar Cyclone',
      banner: '★ SOLAR CYCLONE ★',
      icon: '☀',
      weaponClass: 'sword',
      dmgMult: 2.4,
      hits: 1,
      unlockReq: null,
      desc: 'Radiant 360-degree golden whirlwind cleave.',
    },
    spear_of_light: {
      id: 'spear_of_light',
      name: 'Spear of Light',
      banner: '★ SPEAR OF LIGHT ★',
      icon: '🔱',
      weaponClass: 'spear',
      dmgMult: 2.4,
      hits: 1,
      unlockReq: null,
      desc: 'Piercing lane-wide beam of starlight.',
    },
    earthshaker: {
      id: 'earthshaker',
      name: 'Earthshaker',
      banner: '★ EARTHSHAKER ★',
      icon: '🔨',
      weaponClass: 'hammer',
      dmgMult: 2.7,
      hits: 1,
      unlockReq: null,
      desc: 'Seismic shockwave that shatters projectiles & stuns.',
    },
    starfall_volley: {
      id: 'starfall_volley',
      name: 'Starfall Volley',
      banner: '★ STARFALL VOLLEY ★',
      icon: '🏹',
      weaponClass: 'bow',
      dmgMult: 2.4,
      hits: 7,
      unlockReq: null,
      desc: '7 piercing starlight arrows across the glade.',
    },
    meteor_palm: {
      id: 'meteor_palm',
      name: 'Meteor Palm',
      banner: '★ METEOR PALM ★',
      icon: '🧤',
      weaponClass: 'gloves',
      dmgMult: 2.5,
      hits: 1,
      unlockReq: null,
      desc: 'Blazing qi shockwave that sends foes flying.',
    },
    astral_supernova: {
      id: 'astral_supernova',
      name: 'Astral Supernova',
      banner: '★ ASTRAL SUPERNOVA ★',
      icon: '🪄',
      weaponClass: 'staff',
      dmgMult: 2.3,
      hits: 1,
      unlockReq: null,
      desc: 'Arcane nova that blasts foes & heals +35 HP.',
    },
    rising_crush: {
      id: 'rising_crush',
      name: 'Rising Crush',
      banner: '★ SPARK ST: RISING CRUSH ★',
      icon: '⚡',
      weaponClass: 'any',
      dmgMult: 1.05,
      hits: 3,
      color: '#ffe066',
      unlockReq: { abilityId: 'lunge', uses: 3 },
      desc: 'Sparked via Lunge (3×): Invulnerable 3-hit cyclone rush + air launch!',
    },
    crescent_moon: {
      id: 'crescent_moon',
      name: 'Crescent Moon',
      banner: '★ SPARK ST: CRESCENT MOON ★',
      icon: '🌙',
      weaponClass: 'any',
      dmgMult: 2.65,
      hits: 2,
      color: '#9be0ff',
      unlockReq: { abilityId: 'backflip', uses: 3 },
      desc: 'Sparked via Backflip (3×): Vaulting silver moonwave AoE + Chill!',
    },
    aegis_counter: {
      id: 'aegis_counter',
      name: 'Aegis Counter',
      banner: '★ SPARK ST: AEGIS COUNTER ★',
      icon: '🛡',
      weaponClass: 'any',
      dmgMult: 2.55,
      hits: 1,
      color: '#ffd166',
      unlockReq: { abilityId: 'guard', uses: 3 },
      desc: 'Sparked via Guard (3×): Radiant counter-burst + 1.6s Stun & +18 HP!',
    },
    sky_plunge: {
      id: 'sky_plunge',
      name: 'Sky Plunge',
      banner: '★ SPARK ST: SKY PLUNGE ★',
      icon: '🌠',
      weaponClass: 'any',
      dmgMult: 2.85,
      hits: 1,
      color: '#ff9f43',
      unlockReq: { abilityId: 'jump', uses: 3 },
      desc: 'Sparked via Jump (3×): Soaring meteor dive with massive Boss Guard-Break!',
    },
    dragon_dive: {
      id: 'dragon_dive',
      name: 'Dragon Dive',
      banner: '★ SPARK CHAIN: DRAGON DIVE ★',
      icon: '🐉',
      weaponClass: 'any',
      dmgMult: 3.15,
      hits: 2,
      color: '#ff6b4a',
      unlockReq: { abilities: ['lunge', 'jump'], usesEach: 2 },
      desc: 'Multi-Spark (Lunge + Jump 2× each): Blazing aerial lance dive that shatters shields!',
    },
    cyclone_tempest: {
      id: 'cyclone_tempest',
      name: 'Cyclone Tempest',
      banner: '★ SPARK CHAIN: CYCLONE TEMPEST ★',
      icon: '🌪',
      weaponClass: 'any',
      dmgMult: 1.22,
      hits: 3,
      color: '#7ee8b7',
      unlockReq: { abilities: ['roll', 'spin'], usesEach: 2 },
      desc: 'Multi-Spark (Roll + Spin 2× each): 3-hit emerald vortex pulling all nearby foes!',
    },
    radiant_riposte: {
      id: 'radiant_riposte',
      name: 'Radiant Riposte',
      banner: '★ SPARK CHAIN: RADIANT RIPOSTE ★',
      icon: '⚡',
      weaponClass: 'any',
      dmgMult: 3.0,
      hits: 1,
      color: '#fff099',
      unlockReq: { abilities: ['guard', 'counter'], usesEach: 2 },
      desc: 'Multi-Spark (Guard + Counter 2× each): Blinding golden parry-nova + Stun & +24 HP!',
    },
    titan_suplex: {
      id: 'titan_suplex',
      name: 'Titan Suplex',
      banner: '★ SPARK CHAIN: TITAN SUPLEX ★',
      icon: '💥',
      weaponClass: 'any',
      dmgMult: 3.35,
      hits: 1,
      color: '#ffd166',
      unlockReq: { abilities: ['grapple', 'spin'], usesEach: 2 },
      desc: 'Multi-Spark (Grapple + Spin 2× each): Seismic guard-crushing slam with huge stagger!',
    },
  };

  // ---- Pure Gameplay Math Helpers ----

  function isWithinZLane(attackerZ, targetZ, tolerance) {
    const tol = tolerance != null ? tolerance : COMBAT_TUNING.zLaneTolerance;
    return Math.abs(targetZ - attackerZ) <= tol;
  }

  function checkMeleeHitbox(attacker, target, effRange, tolerance) {
    const facing = attacker.facing || 1;
    const dx = (target.x - attacker.x) * facing;
    return dx >= -14 && dx <= effRange && isWithinZLane(attacker.z, target.z, tolerance);
  }

  function buildQuickAttackSpec(comboStep, speedMult, tuning) {
    const qt = (tuning || COMBAT_TUNING).quickCombo;
    const sm = speedMult || 1;
    const startup = qt.startupSec / sm;
    const active = qt.activeSec / sm;
    const recovery = (comboStep === 3 ? qt.finisherRecoverySec : qt.recoverySec) / sm;
    return { kind: 'quick', startup, active, recovery, total: startup + active + recovery };
  }

  function buildHeavyAttackSpec(isCharged, speedMult, tuning) {
    const ht = (tuning || COMBAT_TUNING).heavyAttack;
    const sm = speedMult || 1;
    const startup = (isCharged ? ht.startupSec * 0.65 : ht.startupSec) / sm;
    const active = ht.activeSec / sm;
    const recovery = ht.recoverySec / sm;
    return { kind: 'heavy', startup, active, recovery, total: startup + active + recovery };
  }

  function getAttackPhase(elapsed, spec) {
    if (elapsed < spec.startup) return 'startup';
    if (elapsed < spec.startup + spec.active) return 'active';
    return 'recovery';
  }

  function evaluateAbilitySpark(abilityId, abilityUses, unlockedSTs, specialTechniques, tuning, weaponClassId) {
    if (!abilityId) return null;
    const usesMap = abilityUses || {};
    const unlocked = unlockedSTs || [];
    const defaultThreshold = ((tuning || COMBAT_TUNING).abilitySpark && (tuning || COMBAT_TUNING).abilitySpark.defaultThreshold) || 3;
    const allSTs = Object.values(specialTechniques || SPECIAL_TECHNIQUES);
    for (const st of allSTs) {
      if (!st.unlockReq || unlocked.includes(st.id)) continue;
      if (st.unlockReq.abilityId === abilityId) {
        const reqUses = st.unlockReq.uses || defaultThreshold;
        if ((usesMap[abilityId] || 0) >= reqUses) {
          return { st, isChain: false };
        }
      } else if (Array.isArray(st.unlockReq.abilities) && st.unlockReq.abilities.includes(abilityId)) {
        const reqEach = st.unlockReq.usesEach || 2;
        if (st.unlockReq.abilities.every((ab) => (usesMap[ab] || 0) >= reqEach)) {
          return { st, isChain: true };
        }
      }
    }
    if (weaponClassId) {
      const ws =
        typeof module !== 'undefined' && module.exports
          ? require('./weapon_styles.js')
          : root.LOM && root.LOM.WeaponStyles;
      if (ws && typeof ws.evaluateWeaponStyleSpark === 'function') {
        return ws.evaluateWeaponStyleSpark(weaponClassId, abilityId, usesMap, unlocked);
      }
    }
    return null;
  }

  function computeDropMagnetVector(drop, targetX, targetZ, magnetRadius, dt) {
    const dist = Math.hypot(targetX - drop.x, targetZ - drop.z);
    if (dist >= magnetRadius) {
      return { magnetized: false, dx: 0, dz: 0, dist };
    }
    const inv = 1 / Math.max(1, dist);
    return {
      magnetized: true,
      dx: (targetX - drop.x) * inv * 340 * dt,
      dz: (targetZ - drop.z) * inv * 260 * dt,
      dist,
    };
  }

  function advanceRisingPitchStep(currentStep, maxPitchStep) {
    const playStep = Math.max(0, currentStep || 0);
    const cap = maxPitchStep != null ? maxPitchStep : COMBAT_TUNING.drops.maxPitchStep;
    return { playStep, nextStep: Math.min(cap, playStep + 1) };
  }

  const api = {
    COMBAT_TUNING,
    EQUIPABLE_ABILITIES,
    SPECIAL_TECHNIQUES,
    isWithinZLane,
    checkMeleeHitbox,
    buildQuickAttackSpec,
    buildHeavyAttackSpec,
    getAttackPhase,
    evaluateAbilitySpark,
    computeDropMagnetVector,
    advanceRisingPitchStep,
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.LOM = root.LOM || {};
    root.LOM.CombatTuning = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
