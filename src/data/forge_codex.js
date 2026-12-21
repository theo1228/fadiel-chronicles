/**
 * Fa'Diel Chronicles — Forge Material Traits & Persisted Discovery Notebook (Forge Codex).
 *
 * Pure zero-build UMD/IIFE module shared by land_make.js, save_schema.js,
 * combat_25d.js, main.js, and headless Node verification tests.
 */
(function (root) {
  'use strict';

  /** 8 Active Combat Material Traits matching Schemas.FORGE_MATERIALS */
  const MATERIAL_TRAITS = {
    iron: {
      id: 'iron',
      name: 'Tempered Guard',
      icon: '🛡',
      color: '#9aa5b1',
      shortDesc: '-10% DMG on Guard/Parry',
      guardMitBonus: 0.10,
    },
    dior_wood: {
      id: 'dior_wood',
      name: 'Woodland Pulse',
      icon: '🌿',
      color: '#74b87e',
      shortDesc: 'Regen +1 HP every 4s',
      regenPer4s: 1,
    },
    mythril: {
      id: 'mythril',
      name: 'Mana Conduit',
      icon: '🔷',
      color: '#8fd8ff',
      shortDesc: '+15% ST gain on strikes',
      stGainMult: 1.15,
    },
    lorimar_iron: {
      id: 'lorimar_iron',
      name: 'Glacial Ward',
      icon: '🧊',
      color: '#6b94c7',
      shortDesc: '18% chance to Chill foes',
      chillOnHit: 0.18,
    },
    dragonbone: {
      id: 'dragonbone',
      name: 'Wyrm Slayer',
      icon: '🦴',
      color: '#f4a261',
      shortDesc: '+20% DMG vs Bosses & Elites',
      bossDmgMult: 1.20,
    },
    obsidian: {
      id: 'obsidian',
      name: 'Ember Edge',
      icon: '🔥',
      color: '#a970ff',
      shortDesc: 'Heavy strikes Burn foes (4 DoT)',
      burnOnHeavy: 4,
    },
    alumina: {
      id: 'alumina',
      name: 'Prism Echo',
      icon: '✨',
      color: '#fff3b0',
      shortDesc: '+8 Instrument / Music Power',
      instPowerBonus: 8,
    },
    adamantite: {
      id: 'adamantite',
      name: 'Apex Aegis',
      icon: '💠',
      color: '#4cc9a6',
      shortDesc: '+12% Boss DMG · +10% ST · -12% DMG taken',
      bossDmgMult: 1.12,
      stGainMult: 1.10,
      dmgTakenMult: 0.88,
    },
  };

  const MAX_RECIPE_MILESTONES = 4; // 16 unique recipes => +4 ATK, +40 Max HP cap
  const RECIPES_PER_MILESTONE = 4;
  const SYNERGY_GOLD_REWARD = 25;
  const SYNERGY_COIN_REWARD = 1;

  function createDefaultForgeCodex() {
    return {
      synergies: [],
      recipes: [],
      milestonesClaimed: 0,
      bonusAtk: 0,
      bonusHp: 0,
    };
  }

  function ensureForgeCodex(state) {
    if (!state || typeof state !== 'object') return createDefaultForgeCodex();
    if (!state.forgeCodex || typeof state.forgeCodex !== 'object') {
      state.forgeCodex = createDefaultForgeCodex();
    }
    const fc = state.forgeCodex;
    if (!Array.isArray(fc.synergies)) fc.synergies = [];
    if (!Array.isArray(fc.recipes)) fc.recipes = [];
    if (typeof fc.milestonesClaimed !== 'number' || !Number.isFinite(fc.milestonesClaimed)) fc.milestonesClaimed = 0;
    if (typeof fc.bonusAtk !== 'number' || !Number.isFinite(fc.bonusAtk)) fc.bonusAtk = 0;
    if (typeof fc.bonusHp !== 'number' || !Number.isFinite(fc.bonusHp)) fc.bonusHp = 0;
    return fc;
  }

  function getMaterialTrait(materialId) {
    return MATERIAL_TRAITS[materialId] || MATERIAL_TRAITS.iron;
  }

  function summarizeActiveTraits(hero) {
    const wMat = (hero && hero.weapon && hero.weapon.materialId) || 'iron';
    const aMat = (hero && hero.armor && hero.armor.materialId) || 'iron';
    const wt = getMaterialTrait(wMat);
    const at = getMaterialTrait(aMat);
    const combined = {
      weaponTrait: wt,
      armorTrait: at,
      guardMitBonus: Math.max(wt.guardMitBonus || 0, at.guardMitBonus || 0),
      regenPer4s: (wt.regenPer4s || 0) + (at.regenPer4s || 0),
      stGainMult: Number(((wt.stGainMult || 1.0) * (at.stGainMult && at.id !== wt.id ? at.stGainMult : 1.0)).toFixed(2)),
      chillOnHit: Math.max(wt.chillOnHit || 0, at.chillOnHit || 0),
      bossDmgMult: Number(Math.max(wt.bossDmgMult || 1.0, at.bossDmgMult || 1.0).toFixed(2)),
      burnOnHeavy: Math.max(wt.burnOnHeavy || 0, at.burnOnHeavy || 0),
      instPowerBonus: (wt.instPowerBonus || 0) + (at.id !== wt.id ? (at.instPowerBonus || 0) : 0),
      dmgTakenMult: Number(Math.min(wt.dmgTakenMult || 1.0, at.dmgTakenMult || 1.0).toFixed(2)),
    };
    return combined;
  }

  /** Record newly awakened 2-card Forge Synergies (+1 Spirit Coin & +25g each first time!) */
  function recordSynergyDiscoveries(state, activeSynergies) {
    const fc = ensureForgeCodex(state);
    const newlyDiscovered = [];
    let coinsEarned = 0;
    let goldEarned = 0;
    for (const syn of activeSynergies || []) {
      if (!syn || !syn.id || fc.synergies.includes(syn.id)) continue;
      fc.synergies.push(syn.id);
      newlyDiscovered.push(syn);
      coinsEarned += SYNERGY_COIN_REWARD;
      goldEarned += SYNERGY_GOLD_REWARD;
    }
    if (coinsEarned > 0) state.spiritCoins = (state.spiritCoins || 0) + coinsEarned;
    if (goldEarned > 0) state.gold = (state.gold || 0) + goldEarned;
    if (newlyDiscovered.length > 0 && Array.isArray(state.diary)) {
      state.diary.push(
        `📜 Forge Codex: Discovered ${newlyDiscovered.map((s) => s.name).join(', ')}! (+${coinsEarned} Spirit Coin, +${goldEarned}g)`
      );
    }
    return { newlyDiscovered, coinsEarned, goldEarned };
  }

  /** Record unique Material x Spirit recipe; every 4 grants permanent +1 ATK & +10 Max HP (capped at 4 milestones). */
  function recordRecipeDiscovery(state, slot, materialId, spiritId) {
    const fc = ensureForgeCodex(state);
    const key = `${materialId}:${spiritId || 'none'}`;
    if (fc.recipes.includes(key)) {
      return { isNew: false, key, milestoneHit: false, bonusAtkAdded: 0, bonusHpAdded: 0 };
    }
    fc.recipes.push(key);
    const earnedMilestones = Math.min(MAX_RECIPE_MILESTONES, Math.floor(fc.recipes.length / RECIPES_PER_MILESTONE));
    let bonusAtkAdded = 0;
    let bonusHpAdded = 0;
    let milestoneHit = false;
    while (fc.milestonesClaimed < earnedMilestones) {
      fc.milestonesClaimed += 1;
      fc.bonusAtk += 1;
      fc.bonusHp += 10;
      bonusAtkAdded += 1;
      bonusHpAdded += 10;
      milestoneHit = true;
      if (state.hero) {
        state.hero.maxHp = (state.hero.maxHp || 110) + 10;
        state.hero.hp = Math.min(state.hero.maxHp, (state.hero.hp || state.hero.maxHp) + 10);
      }
    }
    if (milestoneHit && Array.isArray(state.diary)) {
      state.diary.push(
        `📜 Forge Codex Milestone (${fc.recipes.length} recipes): Permanent +${bonusAtkAdded} ATK & +${bonusHpAdded} Max HP!`
      );
    }
    return { isNew: true, key, milestoneHit, bonusAtkAdded, bonusHpAdded, totalRecipes: fc.recipes.length };
  }

  function getForgeCodexProgress(state, totalSynergiesCount) {
    const fc = ensureForgeCodex(state);
    const totalSyn = Math.max(1, totalSynergiesCount || 8);
    const nextCap = MAX_RECIPE_MILESTONES * RECIPES_PER_MILESTONE;
    const nextMilestoneAt = fc.milestonesClaimed < MAX_RECIPE_MILESTONES
      ? (fc.milestonesClaimed + 1) * RECIPES_PER_MILESTONE
      : nextCap;
    return {
      synergiesFound: fc.synergies.length,
      synergiesTotal: totalSyn,
      recipesFound: fc.recipes.length,
      nextMilestoneAt,
      milestonesClaimed: fc.milestonesClaimed,
      maxMilestones: MAX_RECIPE_MILESTONES,
      bonusAtk: fc.bonusAtk,
      bonusHp: fc.bonusHp,
      synergyIds: fc.synergies.slice(),
      recipeKeys: fc.recipes.slice(),
    };
  }

  const api = {
    MATERIAL_TRAITS,
    MAX_RECIPE_MILESTONES,
    RECIPES_PER_MILESTONE,
    SYNERGY_GOLD_REWARD,
    SYNERGY_COIN_REWARD,
    createDefaultForgeCodex,
    ensureForgeCodex,
    getMaterialTrait,
    summarizeActiveTraits,
    recordSynergyDiscoveries,
    recordRecipeDiscovery,
    getForgeCodexProgress,
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.LOM = root.LOM || {};
    root.LOM.ForgeCodex = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
