/**
 * Milestone 3: Weapon-Specific Combat Styles, Weapon ST Trees,
 * Weapon-Aware Spark Rules & Boss Phase 2/3 Elemental Shift Profiles.
 *
 * Pure zero-build UMD/IIFE helper module shared by combat_tuning.js, schemas.js,
 * combat_25d.js, renderer.js, and headless Node verification tests.
 */
(function (root) {
  'use strict';

  const WEAPON_STYLE_PROFILES = {
    sword: {
      id: 'sword',
      styleTag: 'Balanced 3-Hit Arc',
      startupMult: 1.0,
      activeMult: 1.0,
      recoveryMult: 1.0,
      stunBonus: 0,
    },
    spear: {
      id: 'spear',
      styleTag: 'Long Z-Lane Thrust',
      startupMult: 0.96,
      activeMult: 1.08,
      recoveryMult: 1.02,
      stunBonus: 0.08,
    },
    hammer: {
      id: 'hammer',
      styleTag: 'Guard-Break Smash',
      startupMult: 1.18,
      activeMult: 1.12,
      recoveryMult: 1.15,
      stunBonus: 0.35,
    },
    bow: {
      id: 'bow',
      styleTag: 'Swift Elemental Volley',
      startupMult: 0.90,
      activeMult: 0.95,
      recoveryMult: 0.94,
      stunBonus: 0,
    },
    gloves: {
      id: 'gloves',
      styleTag: 'Rapid Flurry & Stun',
      startupMult: 0.80,
      activeMult: 0.92,
      recoveryMult: 0.82,
      stunBonus: 0.28,
    },
    staff: {
      id: 'staff',
      styleTag: 'Arcane Elemental Burst',
      startupMult: 1.02,
      activeMult: 1.0,
      recoveryMult: 0.96,
      stunBonus: 0.10,
    },
  };

  /** Weapon-Specific Sparkable Special Techniques (2–3 STs per class incl. default ST) */
  const WEAPON_STYLE_STS = {
    blade_tempest: {
      id: 'blade_tempest',
      name: 'Blade Tempest',
      banner: '★ SWORD SPARK: BLADE TEMPEST ★',
      icon: '⚔',
      weaponClass: 'sword',
      dmgMult: 1.12,
      hits: 3,
      color: '#ffe066',
      unlockReq: { weaponClass: 'sword', abilityId: 'guard', uses: 2 },
      desc: 'Sword + Guard (2×): 3-hit radiant crescent counter-storm!',
    },
    skewer_comet: {
      id: 'skewer_comet',
      name: 'Skewer Comet',
      banner: '★ SPEAR SPARK: SKEWER COMET ★',
      icon: '🔱',
      weaponClass: 'spear',
      dmgMult: 2.75,
      hits: 2,
      color: '#72efdd',
      unlockReq: { weaponClass: 'spear', abilityId: 'lunge', uses: 2 },
      desc: 'Spear + Lunge (2×): Twin piercing Z-lane starlight thrusts!',
    },
    whirlwind_kick: {
      id: 'whirlwind_kick',
      name: 'Whirlwind Kick',
      banner: '★ GLOVES SPARK: WHIRLWIND KICK ★',
      icon: '🥋',
      weaponClass: 'gloves',
      dmgMult: 1.15,
      hits: 3,
      color: '#ffd166',
      unlockReq: { weaponClass: 'gloves', abilityId: 'backflip', uses: 2 },
      desc: 'Gloves + Backflip (2×): Acrobatic 3-hit cyclone kick + Stun!',
    },
    meteor_upper: {
      id: 'meteor_upper',
      name: 'Meteor Upper',
      banner: '★ GLOVES SPARK: METEOR UPPER ★',
      icon: '🥊',
      weaponClass: 'gloves',
      dmgMult: 2.8,
      hits: 1,
      color: '#ff9f43',
      unlockReq: { weaponClass: 'gloves', abilityId: 'lunge', uses: 2 },
      desc: 'Gloves + Lunge (2×): Rising uppercut launching foes skyward!',
    },
    moonbeam_arrow: {
      id: 'moonbeam_arrow',
      name: 'Moonbeam Arrow',
      banner: '★ BOW SPARK: MOONBEAM ARROW ★',
      icon: '🌙',
      weaponClass: 'bow',
      dmgMult: 2.65,
      hits: 3,
      color: '#9be0ff',
      unlockReq: { weaponClass: 'bow', abilityId: 'backflip', uses: 2 },
      desc: 'Bow + Backflip (2×): 3 piercing lunar arrows that Chill foes!',
    },
    astral_sanctuary: {
      id: 'astral_sanctuary',
      name: 'Astral Sanctuary',
      banner: '★ STAFF SPARK: ASTRAL SANCTUARY ★',
      icon: '🔮',
      weaponClass: 'staff',
      dmgMult: 2.45,
      hits: 1,
      color: '#c77dff',
      unlockReq: { weaponClass: 'staff', abilityId: 'guard', uses: 2 },
      desc: 'Staff + Guard (2×): Arcane ward burst (+22 HP & clears orbs)!',
    },
    seismic_crush: {
      id: 'seismic_crush',
      name: 'Seismic Crush',
      banner: '★ HAMMER SPARK: SEISMIC CRUSH ★',
      icon: '🔨',
      weaponClass: 'hammer',
      dmgMult: 3.1,
      hits: 1,
      color: '#f4a261',
      unlockReq: { weaponClass: 'hammer', abilityId: 'jump', uses: 2 },
      desc: 'Hammer + Jump (2×): Meteoric hammer slam with massive Guard-Break!',
    },
  };

  /** Boss Phase 2/3 Elemental Shift Profiles */
  const BOSS_PHASE_SHIFTS = {
    lord_brambelot: {
      phase2Element: 'fire',
      phase2Banner: '🔥 PHASE II: CRIMSON FLAME SHIFT! (Weak: Water!) 🔥',
    },
    jumi_guardian: {
      phase2Element: 'dark',
      phase3Element: 'light',
      phase2Banner: '☾ PHASE II: ECLIPSE JUMI SHIFT! (Weak: Light!) ☾',
      phase3Banner: '💎 PHASE III: JUMI OVERDRIVE! 💎',
    },
    arch_dragon_aurelion: {
      phase2Element: 'wind',
      phase3Element: 'fire',
      phase2Banner: '🍃 PHASE II: CELESTIAL GALE SHIFT! (Weak: Earth!) 🍃',
      phase3Banner: '🔥 PHASE III: MANA EMBER AWAKENING! (Weak: Water!) 🔥',
    },
  };

  function getStyleProfile(classId) {
    return WEAPON_STYLE_PROFILES[classId] || WEAPON_STYLE_PROFILES.sword;
  }

  function buildStyledQuickSpec(classId, comboStep, speedMult, tuning) {
    const prof = getStyleProfile(classId);
    const qt = (tuning && tuning.quickCombo) || {
      startupSec: 0.025,
      activeSec: 0.115,
      recoverySec: 0.08,
      finisherRecoverySec: 0.14,
    };
    const sm = speedMult || 1;
    const startup = (qt.startupSec * prof.startupMult) / sm;
    const active = (qt.activeSec * prof.activeMult) / sm;
    const baseRec = comboStep === 3 ? qt.finisherRecoverySec : qt.recoverySec;
    const recovery = (baseRec * prof.recoveryMult) / sm;
    return {
      kind: 'quick',
      styleId: prof.id,
      startup,
      active,
      recovery,
      total: startup + active + recovery,
    };
  }

  function buildStyledHeavySpec(classId, isCharged, speedMult, tuning) {
    const prof = getStyleProfile(classId);
    const ht = (tuning && tuning.heavyAttack) || {
      startupSec: 0.12,
      activeSec: 0.14,
      recoverySec: 0.16,
    };
    const sm = speedMult || 1;
    const baseStart = isCharged ? ht.startupSec * 0.65 : ht.startupSec;
    const startup = (baseStart * prof.startupMult) / sm;
    const active = (ht.activeSec * prof.activeMult) / sm;
    const recovery = (ht.recoverySec * prof.recoveryMult) / sm;
    return {
      kind: 'heavy',
      styleId: prof.id,
      startup,
      active,
      recovery,
      total: startup + active + recovery,
    };
  }

  function getWeaponSTTree(classId, allSTs) {
    const cls = classId || 'sword';
    const baseList = Object.values(allSTs || {}).filter((st) => st.weaponClass === cls);
    const styleList = Object.values(WEAPON_STYLE_STS).filter((st) => st.weaponClass === cls);
    return baseList.concat(styleList);
  }

  function evaluateWeaponStyleSpark(weaponClassId, abilityId, abilityUses, unlockedSTs) {
    if (!weaponClassId || !abilityId) return null;
    const usesMap = abilityUses || {};
    const unlocked = unlockedSTs || [];
    for (const st of Object.values(WEAPON_STYLE_STS)) {
      if (!st.unlockReq || unlocked.includes(st.id)) continue;
      if (st.unlockReq.weaponClass !== weaponClassId) continue;
      if (st.unlockReq.abilityId !== abilityId) continue;
      if ((usesMap[abilityId] || 0) >= (st.unlockReq.uses || 2)) {
        return { st, isChain: false, isWeaponStyle: true };
      }
    }
    return null;
  }

  function getBossPhaseShift(bossType, targetPhase) {
    const sagaShifts =
      (typeof module !== 'undefined' && module.exports
        ? require('./saga_expansion.js').SAGA_BOSS_PHASE_SHIFTS
        : root.LOM && root.LOM.SagaExpansion && root.LOM.SagaExpansion.SAGA_BOSS_PHASE_SHIFTS) || {};
    const epilogueShifts =
      (typeof module !== 'undefined' && module.exports
        ? require('./saga_epilogue.js').SAGA_EPILOGUE_BOSS_PHASE_SHIFTS
        : root.LOM && root.LOM.SagaEpilogue && root.LOM.SagaEpilogue.SAGA_EPILOGUE_BOSS_PHASE_SHIFTS) || {};
    const prof = BOSS_PHASE_SHIFTS[bossType] || sagaShifts[bossType] || epilogueShifts[bossType];
    if (!prof) return null;
    if (targetPhase === 2 && prof.phase2Element) {
      return { element: prof.phase2Element, banner: prof.phase2Banner };
    }
    if (targetPhase === 3 && prof.phase3Element) {
      return { element: prof.phase3Element, banner: prof.phase3Banner };
    }
    return null;
  }

  const _initSagaShifts =
    (typeof module !== 'undefined' && module.exports
      ? require('./saga_expansion.js').SAGA_BOSS_PHASE_SHIFTS
      : root.LOM && root.LOM.SagaExpansion && root.LOM.SagaExpansion.SAGA_BOSS_PHASE_SHIFTS) || null;
  if (_initSagaShifts) Object.assign(BOSS_PHASE_SHIFTS, _initSagaShifts);
  const _initEpilogueShifts =
    (typeof module !== 'undefined' && module.exports
      ? require('./saga_epilogue.js').SAGA_EPILOGUE_BOSS_PHASE_SHIFTS
      : root.LOM && root.LOM.SagaEpilogue && root.LOM.SagaEpilogue.SAGA_EPILOGUE_BOSS_PHASE_SHIFTS) || null;
  if (_initEpilogueShifts) Object.assign(BOSS_PHASE_SHIFTS, _initEpilogueShifts);
  const _initChronicleShifts =
    (typeof module !== 'undefined' && module.exports
      ? require('./grand_chronicle.js').CHRONICLE_BOSS_PHASE_SHIFTS
      : root.LOM && root.LOM.GrandChronicle && root.LOM.GrandChronicle.CHRONICLE_BOSS_PHASE_SHIFTS) || null;
  if (_initChronicleShifts) Object.assign(BOSS_PHASE_SHIFTS, _initChronicleShifts);

  const api = {
    WEAPON_STYLE_PROFILES,
    WEAPON_STYLE_STS,
    BOSS_PHASE_SHIFTS,
    getStyleProfile,
    buildStyledQuickSpec,
    buildStyledHeavySpec,
    getWeaponSTTree,
    evaluateWeaponStyleSpark,
    getBossPhaseShift,
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.LOM = root.LOM || {};
    root.LOM.WeaponStyles = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
