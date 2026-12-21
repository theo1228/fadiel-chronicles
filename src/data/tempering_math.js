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

  const ENERGY_THRESHOLDS = [40, 70, 100];

  function ensureWeaponForgeEnergy(weapon) {
    if (!weapon || typeof weapon !== 'object') {
      return { forgeEnergy: 0, forgeBonus: { atk: 0, critBonus: 0, stMultBonus: 0 } };
    }
    if (typeof weapon.forgeEnergy !== 'number' || !Number.isFinite(weapon.forgeEnergy)) {
      weapon.forgeEnergy = 0;
    }
    weapon.forgeEnergy = Math.max(0, Math.min(100, Math.round(weapon.forgeEnergy)));
    if (!weapon.forgeBonus || typeof weapon.forgeBonus !== 'object') {
      weapon.forgeBonus = { atk: 0, critBonus: 0, stMultBonus: 0 };
    } else {
      weapon.forgeBonus.atk = Number(weapon.forgeBonus.atk) || 0;
      weapon.forgeBonus.critBonus = Number(weapon.forgeBonus.critBonus) || 0;
      weapon.forgeBonus.stMultBonus = Number(weapon.forgeBonus.stMultBonus) || 0;
    }
    return weapon;
  }

  function computeHomeManaForgeBonus(homeTile) {
    const totalMana = Math.max(0, Number(homeTile && homeTile.modifiers && homeTile.modifiers.totalMana) || 0);
    const goldDiscountPct = Math.min(25, totalMana * 3);
    const energyGainBonus = Math.min(15, Math.floor(totalMana * 1.5));
    return { totalMana, goldDiscountPct, energyGainBonus };
  }

  function _evalThresholdBonus(crossedThresholds) {
    let atk = 0;
    let critBonus = 0;
    let stMultBonus = 0;
    for (const th of crossedThresholds) {
      if (th === 40) { atk += 1; }
      else if (th === 70) { atk += 1; critBonus += 0.02; }
      else if (th === 100) { atk += 2; critBonus += 0.03; stMultBonus += 0.05; }
    }
    return { atk, critBonus: Number(critBonus.toFixed(3)), stMultBonus: Number(stMultBonus.toFixed(3)) };
  }

  function applyEssenceEnergyStep(weapon, cardDef, homeEnergyBonus) {
    ensureWeaponForgeEnergy(weapon);
    const prevEnergy = weapon.forgeEnergy;
    const gain = Math.max(10, Number((cardDef && cardDef.energyGain) || 28) + Math.max(0, Number(homeEnergyBonus) || 0));
    const rawNext = prevEnergy + gain;
    const crossedThresholds = ENERGY_THRESHOLDS.filter((th) => prevEnergy < th && rawNext >= th);
    const bonus = _evalThresholdBonus(crossedThresholds);
    weapon.forgeBonus.atk += bonus.atk;
    weapon.forgeBonus.critBonus = Number((weapon.forgeBonus.critBonus + bonus.critBonus).toFixed(3));
    weapon.forgeBonus.stMultBonus = Number((weapon.forgeBonus.stMultBonus + bonus.stMultBonus).toFixed(3));
    const overcharged = rawNext >= 100;
    weapon.forgeEnergy = overcharged ? Math.max(0, rawNext - 100) : rawNext;
    return {
      prevEnergy,
      gain,
      nextEnergy: weapon.forgeEnergy,
      rawEnergy: rawNext,
      crossedThresholds,
      overcharged,
      bonusAdded: bonus,
      totalForgeBonus: { ...weapon.forgeBonus },
    };
  }

  function previewMysticCardSlot(weapon, cardId, mysticCards, forgeSynergies, homeEnergyBonus) {
    const catalog = mysticCards || {};
    const card = catalog[cardId];
    if (!weapon || !card) return null;
    const curQueue = Array.isArray(weapon.mysticCards) ? weapon.mysticCards : [];
    const curEl = weapon.infusedElement && weapon.infusedElement !== 'none' ? weapon.infusedElement : null;
    const before = summarizeCardBonuses(curQueue, catalog, curEl);
    const beforeSyns = new Set(getActiveForgeSynergies(curQueue, forgeSynergies).map((s) => s.id));

    const pushed = pushMysticCard(curQueue, cardId, 3);
    const nextEl = card.element || curEl;
    const after = summarizeCardBonuses(pushed.queue, catalog, nextEl);
    const afterSyns = getActiveForgeSynergies(pushed.queue, forgeSynergies);
    const newSynergies = afterSyns.filter((s) => !beforeSyns.has(s.id));

    const prevEnergy = Math.max(0, Math.min(100, Math.round(Number(weapon.forgeEnergy) || 0)));
    const gain = Math.max(10, Number(card.energyGain || 28) + Math.max(0, Number(homeEnergyBonus) || 0));
    const rawNext = prevEnergy + gain;
    const crossedThresholds = ENERGY_THRESHOLDS.filter((th) => prevEnergy < th && rawNext >= th);

    return {
      card,
      nextQueue: pushed.queue,
      evictedCard: pushed.evicted ? catalog[pushed.evicted] || { id: pushed.evicted, name: pushed.evicted } : null,
      atkDelta: after.atkBonus - before.atkBonus,
      stDeltaPct: Math.round((after.stMult - before.stMult) * 100),
      speedDeltaPct: Math.round((after.speedMult - before.speedMult) * 100),
      instDelta: after.instBonus - before.instBonus,
      weaknessMult: after.weaknessMult,
      newSynergies,
      prevEnergy,
      gain,
      rawNextEnergy: rawNext,
      nextEnergy: rawNext >= 100 ? rawNext - 100 : rawNext,
      crossedThresholds,
      thresholdBonus: _evalThresholdBonus(crossedThresholds),
    };
  }

  const api = {
    ENERGY_THRESHOLDS,
    ensureWeaponForgeEnergy,
    computeHomeManaForgeBonus,
    applyEssenceEnergyStep,
    previewMysticCardSlot,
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
