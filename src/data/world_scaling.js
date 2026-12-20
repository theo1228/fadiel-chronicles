/**
 * Distance-from-Home World Scaling, Difficulty Tiers & Mana Instrument Spirit Coin Harvest.
 *
 * Pure zero-build UMD/IIFE helper module shared by land_make.js, combat_25d.js,
 * and headless Node verification tests.
 */
(function (root) {
  'use strict';

  const DEFAULT_ELEMENTS = ['earth', 'fire', 'water', 'wind', 'light', 'dark'];
  const DEFAULT_SPIRITS = ['wisp', 'shade', 'dryad', 'aura', 'sala', 'gnome', 'jinn', 'undine'];

  function getDistanceFromHome(placedArtifacts, col, row) {
    const home = placedArtifacts && placedArtifacts.mailbox;
    if (!home) return 0;
    return Math.abs(col - home.col) + Math.abs(row - home.row);
  }

  function getDifficultyTierMeta(dist, totalMana) {
    const d = Math.max(0, dist || 0);
    const m = Math.max(0, totalMana || 0);
    if (d >= 4 || m >= 12) {
      return { dangerTier: 3, tierLabel: 'Tier III · Abyssal', shortBadge: 'T3' };
    }
    if (d >= 2 || m >= 7) {
      return { dangerTier: 2, tierLabel: 'Tier II · Frontier', shortBadge: 'T2' };
    }
    return { dangerTier: 1, tierLabel: 'Tier I · Gentle', shortBadge: 'T1' };
  }

  function computeTileModifiers(mana, spirits, distanceFromHome, elements, spiritIds) {
    const m = mana || {};
    const s = spirits || {};
    const elList = elements || DEFAULT_ELEMENTS;
    const spList = spiritIds || DEFAULT_SPIRITS;

    let totalMana = 0;
    let domEl = 'light';
    let domVal = -1;
    for (const el of elList) {
      const v = m[el] || 0;
      totalMana += v;
      if (v > domVal) { domVal = v; domEl = el; }
    }

    let totalSpiritMana = 0;
    let domSpirit = 'wisp';
    let domSpiritVal = -1;
    for (const sp of spList) {
      const v = s[sp] || 0;
      totalSpiritMana += v;
      if (v > domSpiritVal) { domSpiritVal = v; domSpirit = sp; }
    }

    const dist = Math.max(0, distanceFromHome || 0);
    const enemyLevel = Math.max(1, 1 + dist * 2);
    const distHpMult = 1.0 + Math.max(0, dist - 1) * 0.14;
    const fireDark = (m.fire || 0) + (m.dark || 0);
    const salaShade = (s.sala || 0) + (s.shade || 0);
    const auraShade = (s.aura || 0) + (s.shade || 0);
    const baseHpMult = 1.0 + Math.max(0, totalMana - 5) * 0.04;
    const tierMeta = getDifficultyTierMeta(dist, totalMana);

    return {
      dominantElement: domEl,
      dominantSpirit: domSpirit,
      totalMana,
      totalSpiritMana,
      distanceFromHome: dist,
      enemyLevel,
      enemyHpMult: Number((baseHpMult * distHpMult).toFixed(2)),
      enemyAtkMult: Number((1.0 + fireDark * 0.05 + Math.max(0, dist - 1) * 0.07).toFixed(2)),
      aggressionMult: Number((1.0 + dist * 0.08 + salaShade * 0.02).toFixed(2)),
      lootBonusPct: totalMana * 5 + dist * 6,
      rareDropBonusPct: dist * 12 + auraShade * 4,
      dangerTier: tierMeta.dangerTier,
      tierLabel: tierMeta.tierLabel,
    };
  }

  function previewDistanceScaling(placedArtifacts, col, row, projectedTotalMana) {
    const distance = getDistanceFromHome(placedArtifacts, col, row);
    const tierMeta = getDifficultyTierMeta(distance, projectedTotalMana || 0);
    return {
      distance,
      enemyLevel: Math.max(1, 1 + distance * 2),
      dangerTier: tierMeta.dangerTier,
      tierLabel: tierMeta.tierLabel,
      shortBadge: tierMeta.shortBadge,
      rareDropBonusPct: distance * 12,
      aggressionMult: Number((1.0 + distance * 0.08).toFixed(2)),
    };
  }

  function computeSpiritCoinHarvest(tileModifiers, hasUncharmedSpirit, ambientHarvested) {
    const totalMana = (tileModifiers && tileModifiers.totalMana) || 0;
    const bonusHighMana = totalMana >= 8;
    if (hasUncharmedSpirit) {
      return {
        coins: bonusHighMana ? 2 : 1,
        kind: 'spirit_charm',
        bonusHighMana,
      };
    }
    if (!ambientHarvested && totalMana >= 6) {
      return {
        coins: 1,
        kind: 'ambient_mana',
        bonusHighMana,
      };
    }
    return {
      coins: 0,
      kind: 'none',
      bonusHighMana: false,
    };
  }

  const api = {
    getDistanceFromHome,
    getDifficultyTierMeta,
    computeTileModifiers,
    previewDistanceScaling,
    computeSpiritCoinHarvest,
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.LOM = root.LOM || {};
    root.LOM.WorldScaling = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
