/**
 * Mystic Card Push-Shift Tempering Queue, Forge Synergies & Elemental Weakness/Resistance Math.
 *
 * Pure zero-build UMD/IIFE helper module shared by land_make.js, combat_25d.js,
 * and headless Node verification tests.
 */
(function (root) {
  'use strict';

  function pushMysticCard(queue, cardId, maxSlots) {
    const limit = maxSlots != null ? maxSlots : 3;
    const nextQ = Array.isArray(queue) ? queue.slice() : [];
    nextQ.push(cardId);
    let evicted = null;
    while (nextQ.length > limit) {
      evicted = nextQ.shift();
    }
    return { queue: nextQ, evicted };
  }

  function getActiveForgeSynergies(cards, forgeSynergies) {
    const set = new Set(cards || []);
    return (forgeSynergies || []).filter((syn) => syn.requires.every((req) => set.has(req)));
  }

  function summarizeCardBonuses(cards, mysticCards, infusedElement) {
    const catalog = mysticCards || {};
    let atkBonus = 0;
    let stMult = 1.0;
    let speedMult = 1.0;
    let instBonus = 0;
    let cardElement = null;
    let matchingElementCount = 0;
    let weaknessBonusSum = 0;
    const activeEl = infusedElement && infusedElement !== 'none' ? infusedElement : null;

    for (const cid of cards || []) {
      const c = catalog[cid];
      if (!c) continue;
      atkBonus += c.atkBonus || 0;
      stMult *= c.stMult || 1.0;
      speedMult *= c.speedMult || 1.0;
      instBonus += c.instBonus || 0;
      if (c.element) cardElement = c.element;
      if (activeEl && c.element === activeEl) {
        weaknessBonusSum += c.weaknessBonus || 0.10;
        matchingElementCount += 1;
      }
    }

    const weaknessMult = Number(Math.min(1.65, 1.25 + weaknessBonusSum).toFixed(2));
    return {
      atkBonus,
      stMult,
      speedMult,
      instBonus,
      cardElement,
      matchingElementCount,
      weaknessMult,
    };
  }

  function computeElementalWeaknessDamage(baseDmg, weaponElement, enemyElement, elementCounters, weaknessMult, isDummy) {
    const isWeakness = Boolean(weaponElement && elementCounters && elementCounters[enemyElement] === weaponElement);
    const isResisted = Boolean(!isWeakness && weaponElement && enemyElement && weaponElement === enemyElement && !isDummy);
    if (isWeakness) {
      const mult = Math.max(1.25, weaknessMult || 1.25);
      return {
        damage: Math.round(baseDmg * mult),
        isWeakness: true,
        isResisted: false,
        multiplier: mult,
      };
    }
    if (isResisted) {
      return {
        damage: Math.max(1, Math.round(baseDmg * 0.78)),
        isWeakness: false,
        isResisted: true,
        multiplier: 0.78,
      };
    }
    return { damage: baseDmg, isWeakness: false, isResisted: false, multiplier: 1.0 };
  }

  const api = {
    pushMysticCard,
    getActiveForgeSynergies,
    summarizeCardBonuses,
    computeElementalWeaknessDamage,
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.LOM = root.LOM || {};
    root.LOM.TemperingMath = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
