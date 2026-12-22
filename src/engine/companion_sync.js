/**
 * Companion Stances, Heavy/ST Sync Follow-Ups & Contextual Combat Barks.
 *
 * Pure zero-build UMD/IIFE helper module shared by combat_25d.js
 * and headless Node verification tests.
 */
(function (root) {
  'use strict';

  const STANCE_ORDER = ['assault', 'guard', 'looter'];

  const STANCE_TOASTS = {
    assault: '⚔ STANCE: AGGRESSIVE (Flank + Knockback Combos)',
    guard: '🛡 STANCE: DEFENSIVE (Intercept + Synchro Regen)',
    looter: '✨ STANCE: SUPPORT (Crystal Vacuum + Cheer Heal)',
  };

  const STANCE_LABELS = {
    assault: '⚔ Aggressive',
    guard: '🛡 Defensive',
    looter: '✨ Support',
  };

  const SYNC_BARKS = {
    rabite: {
      special_tech: { text: '★ ST SYNC! "Poyo—finish \'em!"', color: '#ffe066' },
      heavy_knockback: { text: '★ SYNC HOP! "Got \'em mid-air!"', color: '#72efdd' },
    },
    polter_box: {
      special_tech: { text: '★ ST SYNC! "Jackpot follow-up!"', color: '#ffd166' },
      heavy_knockback: { text: '★ SYNC CHOMP! "Mine now!"', color: '#72efdd' },
    },
    land_dragon: {
      special_tech: { text: '★ ST SYNC! "Wyrmfire encore!"', color: '#ff924c' },
      heavy_knockback: { text: '★ SYNC FLAME! "Roar—burn bright!"', color: '#ff924c' },
    },
  };

  function normalizeStance(mode) {
    const norm = String(mode || '').toLowerCase();
    if (norm === 'aggressive' || norm === 'assault') return 'assault';
    if (norm === 'defensive' || norm === 'guard') return 'guard';
    if (norm === 'support' || norm === 'looter') return 'looter';
    return null;
  }

  function getStanceLabel(mode) {
    const norm = normalizeStance(mode) || 'assault';
    return STANCE_LABELS[norm];
  }

  function getStanceToast(mode) {
    const norm = normalizeStance(mode) || 'assault';
    return STANCE_TOASTS[norm];
  }

  function cycleStance(current) {
    const idx = Math.max(0, STANCE_ORDER.indexOf(normalizeStance(current) || 'assault'));
    const next = STANCE_ORDER[(idx + 1) % STANCE_ORDER.length];
    return {
      next,
      toastLabel: STANCE_TOASTS[next],
      shortLabel: STANCE_LABELS[next],
    };
  }

  function canTriggerSyncFollowUp(companion, target) {
    return Boolean(companion && !companion.downed && (companion.syncCd || 0) <= 0 && target && target.hp > 0);
  }

  function computeSyncFollowUpDamage(basePetDmg, triggerKind, stance, personalityBonuses) {
    const pb = personalityBonuses || {};
    let mult = triggerKind === 'special_tech' ? 1.50 : 1.35;
    if (normalizeStance(stance) === 'assault') mult += 0.10;
    const traitMult = pb.followUpMult || 1.0;
    const base = (basePetDmg || 8) + (pb.atkBonus || 0);
    return Math.max(1, Math.round(base * mult * traitMult));
  }

  function getSyncFollowUpBark(species, triggerKind, stance) {
    const bySpecies = SYNC_BARKS[species];
    if (bySpecies && bySpecies[triggerKind]) {
      return bySpecies[triggerKind];
    }
    if (normalizeStance(stance) === 'guard' && triggerKind === 'heavy_knockback') {
      return { text: '★ GUARD FOLLOW-UP!', color: '#72efdd' };
    }
    return { text: '★ ALLY FOLLOW-UP!', color: '#72efdd' };
  }

  function getGolemSyncBark(compiledProfile, triggerKind) {
    const prof = compiledProfile || {};
    if (prof.hasBeam && triggerKind === 'special_tech') {
      return { text: '★ GOLEM BEAM SYNC! "Logic overload!"', color: '#72efdd' };
    }
    if (prof.primaryRole === 'guard' || prof.primaryRole === 'taunt') {
      return { text: '★ AEGIS SYNC! "Unit secured!"', color: '#98f5e1' };
    }
    if (prof.primaryRole === 'slam') {
      return { text: '★ SLAM SYNC! "Impact confirmed!"', color: '#ff924c' };
    }
    return { text: '★ CLOCKWORK SYNC! "Executing combo!"', color: '#72efdd' };
  }

  function compileAllyProfile(corral, golem, activeAllyMode) {
    const gw =
      typeof module !== 'undefined' && module.exports
        ? require('../data/golem_workshop.js')
        : (root.LOM && root.LOM.GolemWorkshop) || null;
    const useGolem = activeAllyMode === 'golem' && golem && golem.built;
    if (useGolem && gw && typeof gw.compileGolemGrid === 'function') {
      const compiled = gw.compileGolemGrid(golem.logicGrid);
      const tierNames = ['Brass Golem', 'Mythril Golem', 'Adamant Golem'];
      return {
        mode: 'golem',
        name: golem.customGolemName || tierNames[(golem.tier || 1) - 1] || 'Clockwork Golem',
        tier: golem.tier || 1,
        primaryRole: compiled.primaryRole,
        dominantElement: compiled.dominantElement,
        atkBonus: compiled.atkBonus,
        defBonus: compiled.defBonus,
        speedBonus: compiled.speedBonus,
        staggerBonus: compiled.staggerBonus,
        aggroPull: compiled.aggroPull,
        syncBonusMult: compiled.syncBonusMult,
        hasBeam: compiled.hasBeam,
        healPulse: compiled.healPulse || 0,
        stChargeBonus: compiled.stChargeBonus || 0,
        gravitySlow: compiled.gravitySlow || 0,
        elementPairCount: compiled.elementPairCount,
        synergies: compiled.synergies,
        activeLinks: compiled.activeLinks || [],
        compiled,
      };
    }
    const c = corral || {};
    const pb = c.traitBonuses || {};
    return {
      mode: 'pet',
      name: c.customPetName || c.activeSpecies || 'Pet',
      tier: c.petLevel || 1,
      primaryRole: normalizeStance(c.companionStance) || 'assault',
      dominantElement: 'earth',
      atkBonus: pb.atkBonus || 0,
      defBonus: pb.defBonus || 0,
      speedBonus: 0,
      staggerBonus: 0,
      aggroPull: 0,
      syncBonusMult: (pb.followUpMult || 1) - 1,
      hasBeam: false,
      healPulse: 0,
      stChargeBonus: 0,
      gravitySlow: 0,
      elementPairCount: 0,
      synergies: [],
      activeLinks: [],
      compiled: null,
    };
  }

  const api = {
    STANCE_ORDER,
    normalizeStance,
    getStanceLabel,
    getStanceToast,
    cycleStance,
    canTriggerSyncFollowUp,
    computeSyncFollowUpDamage,
    getSyncFollowUpBark,
    getGolemSyncBark,
    compileAllyProfile,
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.LOM = root.LOM || {};
    root.LOM.CompanionSync = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
