(function (root) {
  'use strict';

  /**
   * Celestial Star-Forge & 6 Legendary Named Weapons for Fa'Diel Chronicles.
   * Zero-build UMD/IIFE module — Save Schema v7 compatible (additive backfill).
   *
   * - 6 Iconic Legend of Mana Legendary Weapons (1 per weapon class):
   *   Mana Blade (Sword), Gungnir (Spear), Mjolnir (Hammer), Artemis Bow (Bow),
   *   Dragon Claws (Gloves), Caduceus (Staff).
   * - Star-Infusion Refinement (★1 -> ★2 -> ★3) scaling Weapon ATK & live 2.5D
   *   combat passives, auto-syncing live on [Q]/[E] weapon hot-swap.
   * - 3 Permanent Star-Forge Mastery Milestones (1 / 3 / 6 Legendary Arms Forged).
   */

  const LEGENDARY_WEAPONS = [
    {
      id: 'mana_blade',
      weaponClassId: 'sword',
      name: 'Mana Blade',
      subtitle: "Excalibur of Fa'Diel",
      icon: '🗡',
      element: 'light',
      color: '#ffe066',
      costGold: 160,
      costMaterial: 'star_quartz',
      costEssenceQty: 2,
      costSpiritCoins: 1,
      baseAtkBonus: 10,
      perStarAtk: 4,
      bonuses: { critBonus: 0.05 },
      passiveId: 'radiant_wave',
      passiveName: 'Radiant Mana Wave',
      passiveDesc: 'Heavy & Special hits deal +22% DMG to Boss/Dark foes & heal +4/+6/+9 HP!',
    },
    {
      id: 'gungnir',
      weaponClassId: 'spear',
      name: 'Gungnir',
      subtitle: 'Sky-Piercer Lance',
      icon: '🔱',
      element: 'wind',
      color: '#63e6be',
      costGold: 160,
      costMaterial: 'dragon_scale',
      costEssenceQty: 2,
      costSpiritCoins: 1,
      baseAtkBonus: 10,
      perStarAtk: 4,
      bonuses: { speedBonus: 0.08 },
      passiveId: 'armor_pierce',
      passiveName: 'Armor-Piercing Thrust',
      passiveDesc: 'Ignores enemy light-attack armor toughness DR & +20% Dash/Air-Juggle DMG!',
    },
    {
      id: 'mjolnir',
      weaponClassId: 'hammer',
      name: 'Mjolnir',
      subtitle: 'Thunderforge Maul',
      icon: '🔨',
      element: 'earth',
      color: '#74c0fc',
      costGold: 170,
      costMaterial: 'star_quartz',
      costEssenceQty: 2,
      costSpiritCoins: 1,
      baseAtkBonus: 12,
      perStarAtk: 4,
      bonuses: { hpBonus: 20 },
      passiveId: 'thunder_break',
      passiveName: 'Thunderclap Break',
      passiveDesc: '+35%/+50%/+65% Boss Guard-Break Stagger on all strikes!',
    },
    {
      id: 'artemis_bow',
      weaponClassId: 'bow',
      name: 'Artemis Bow',
      subtitle: 'Moonlit Longbow',
      icon: '🏹',
      element: 'water',
      color: '#72efdd',
      costGold: 160,
      costMaterial: 'moon_dew',
      costEssenceQty: 2,
      costSpiritCoins: 1,
      baseAtkBonus: 9,
      perStarAtk: 4,
      bonuses: { critBonus: 0.10 },
      passiveId: 'starlight_crit',
      passiveName: 'Starlight Volley',
      passiveDesc: '+25%/+35%/+50% Crit DMG & restores +4/+6/+9 ST on every Critical Hit!',
    },
    {
      id: 'dragon_claws',
      weaponClassId: 'gloves',
      name: 'Dragon Claws',
      subtitle: 'Emberfang Cestus',
      icon: '🥊',
      element: 'fire',
      color: '#ff6b4a',
      costGold: 165,
      costMaterial: 'dragon_scale',
      costEssenceQty: 2,
      costSpiritCoins: 1,
      baseAtkBonus: 11,
      perStarAtk: 4,
      bonuses: { speedBonus: 0.06 },
      passiveId: 'ignis_flurry',
      passiveName: 'Ignis Flurry',
      passiveDesc: 'Ignites Burn on hit & deals +15%/+22%/+30% DMG at 10+ Combo Fever!',
    },
    {
      id: 'caduceus',
      weaponClassId: 'staff',
      name: 'Caduceus',
      subtitle: 'Astral World-Tree Rod',
      icon: '🪄',
      element: 'dark',
      color: '#b197fc',
      costGold: 175,
      costMaterial: 'astral_gem',
      costEssenceQty: 2,
      costSpiritCoins: 1,
      baseAtkBonus: 9,
      perStarAtk: 4,
      bonuses: { instBonus: 10, stMultBonus: 0.15 },
      passiveId: 'astral_conduit',
      passiveName: 'Astral Conduit',
      passiveDesc: 'Special Techniques refund +12/+16/+22 ST & heal +10/+15/+22 HP!',
    },
  ];

  const WEAPON_BY_ID = Object.fromEntries(LEGENDARY_WEAPONS.map((w) => [w.id, w]));
  const WEAPON_BY_CLASS = Object.fromEntries(LEGENDARY_WEAPONS.map((w) => [w.weaponClassId, w]));

  const STAR_FORGE_MILESTONES = [
    { threshold: 1, id: 'sf_1', title: 'Star-Forged Adept',       icon: '✨', bonusAtk: 2, bonusHp: 20, bossDmgPct: 5,  desc: 'Forge 1 Legendary Arm: +2 ATK, +20 Max HP & +5% Boss DMG.' },
    { threshold: 3, id: 'sf_3', title: 'Celestial Bladesmith',    icon: '🌟', bonusAtk: 4, bonusHp: 40, bossDmgPct: 12, desc: 'Forge 3 Legendary Arms: +4 ATK, +40 Max HP & +12% Boss DMG.' },
    { threshold: 6, id: 'sf_6', title: 'Sovereign of Six Relics', icon: '👑', bonusAtk: 8, bonusHp: 75, bossDmgPct: 22, desc: 'Forge all 6 Legendary Arms: +8 ATK, +75 Max HP & +22% Boss DMG!' },
  ];

  function createDefaultStarForgeState() {
    return {
      forgedStars: {},
      equippedByClass: {},
      totalInfusions: 0,
    };
  }

  function ensureStarForgeState(state) {
    if (!state || typeof state !== 'object') return createDefaultStarForgeState();
    const def = createDefaultStarForgeState();
    if (!state.starForge || typeof state.starForge !== 'object') {
      state.starForge = def;
      return state.starForge;
    }
    const sf = state.starForge;
    if (!sf.forgedStars || typeof sf.forgedStars !== 'object') sf.forgedStars = {};
    for (const k of Object.keys(sf.forgedStars)) {
      if (!WEAPON_BY_ID[k] || typeof sf.forgedStars[k] !== 'number' || sf.forgedStars[k] < 1) {
        delete sf.forgedStars[k];
      } else {
        sf.forgedStars[k] = Math.min(3, Math.floor(sf.forgedStars[k]));
      }
    }
    if (!sf.equippedByClass || typeof sf.equippedByClass !== 'object') sf.equippedByClass = {};
    for (const cls of Object.keys(sf.equippedByClass)) {
      const wid = sf.equippedByClass[cls];
      if (!wid || !WEAPON_BY_ID[wid] || !(sf.forgedStars[wid] >= 1)) {
        delete sf.equippedByClass[cls];
      }
    }
    if (typeof sf.totalInfusions !== 'number' || !Number.isFinite(sf.totalInfusions)) sf.totalInfusions = 0;
    return sf;
  }

  function forgeLegendaryWeapon(state, weaponId) {
    const sf = ensureStarForgeState(state);
    const w = WEAPON_BY_ID[weaponId];
    if (!w) return { ok: false, reason: 'Unknown Legendary Weapon.' };
    if (sf.forgedStars[weaponId] >= 1) return { ok: false, reason: `${w.name} is already forged!` };
    const gold = state.gold || 0;
    if (gold < w.costGold) return { ok: false, reason: `Need ${w.costGold}g (have ${gold}g).` };
    const matHave = (state.materials && state.materials[w.costMaterial]) || 0;
    if (matHave < 1) return { ok: false, reason: `Need 1 ${w.costMaterial.replace('_', ' ').toUpperCase()}.` };
    const essHave = (state.essences && state.essences[w.element]) || 0;
    if (essHave < w.costEssenceQty) return { ok: false, reason: `Need ${w.costEssenceQty} ${w.element.toUpperCase()} Essences.` };
    const coins = state.spiritCoins || 0;
    if (coins < w.costSpiritCoins) return { ok: false, reason: `Need ${w.costSpiritCoins} ✨ Spirit Coin.` };

    state.gold = gold - w.costGold;
    state.materials[w.costMaterial] = matHave - 1;
    state.essences[w.element] = essHave - w.costEssenceQty;
    state.spiritCoins = coins - w.costSpiritCoins;

    sf.forgedStars[weaponId] = 1;
    sf.equippedByClass[w.weaponClassId] = weaponId;
    if (Array.isArray(state.diary)) {
      state.diary.push(`✨ CELESTIAL STAR-FORGE: Forged Legendary Weapon ${w.icon} ${w.name} (${w.subtitle}) ★1!`);
    }
    return { ok: true, weapon: w, stars: 1 };
  }

  function infuseLegendaryWeapon(state, weaponId) {
    const sf = ensureStarForgeState(state);
    const w = WEAPON_BY_ID[weaponId];
    if (!w) return { ok: false, reason: 'Unknown Legendary Weapon.' };
    const curStars = sf.forgedStars[weaponId] || 0;
    if (curStars < 1) return { ok: false, reason: 'Forge this Legendary Weapon first!' };
    if (curStars >= 3) return { ok: false, reason: `${w.name} is already ★3 CELESTIAL MAX!` };
    const nextStars = curStars + 1;
    const costGold = nextStars * 95;
    const costEss = nextStars;
    const gold = state.gold || 0;
    if (gold < costGold) return { ok: false, reason: `Need ${costGold}g for ★${nextStars}.` };
    const essHave = (state.essences && state.essences[w.element]) || 0;
    if (essHave < costEss) return { ok: false, reason: `Need ${costEss} ${w.element.toUpperCase()} Essences.` };

    state.gold = gold - costGold;
    state.essences[w.element] = essHave - costEss;
    sf.forgedStars[weaponId] = nextStars;
    sf.totalInfusions += 1;
    if (Array.isArray(state.diary)) {
      state.diary.push(`🌟 STAR-INFUSION: ${w.icon} ${w.name} ascended to ★${nextStars}!`);
    }
    return { ok: true, weapon: w, newStars: nextStars };
  }

  function toggleEquipLegendary(state, weaponId) {
    const sf = ensureStarForgeState(state);
    const w = WEAPON_BY_ID[weaponId];
    if (!w || !(sf.forgedStars[weaponId] >= 1)) return { ok: false, reason: 'Weapon not yet forged.' };
    const already = sf.equippedByClass[w.weaponClassId] === weaponId;
    if (already) {
      delete sf.equippedByClass[w.weaponClassId];
      return { ok: true, equipped: false, weapon: w };
    }
    sf.equippedByClass[w.weaponClassId] = weaponId;
    return { ok: true, equipped: true, weapon: w };
  }

  function getStarForgeBonuses(state, weaponClassId) {
    const sf = ensureStarForgeState(state);
    const forgedCount = Object.keys(sf.forgedStars).filter((id) => WEAPON_BY_ID[id] && sf.forgedStars[id] >= 1).length;
    let msAtk = 0;
    let msHp = 0;
    let msBossDmgPct = 0;
    let smithTitle = 'Mortal Smith';
    for (const ms of STAR_FORGE_MILESTONES) {
      if (forgedCount >= ms.threshold) {
        msAtk = ms.bonusAtk;
        msHp = ms.bonusHp;
        msBossDmgPct = ms.bossDmgPct;
        smithTitle = ms.title;
      }
    }

    const cls = weaponClassId || (state && state.hero && state.hero.weapon && state.hero.weapon.classId) || 'sword';
    const eqId = sf.equippedByClass[cls] || null;
    const eqWeapon = eqId ? WEAPON_BY_ID[eqId] : null;
    const stars = eqWeapon ? (sf.forgedStars[eqId] || 1) : 0;

    let wAtk = 0;
    let wHp = 0;
    let wCrit = 0;
    let wSpeed = 0;
    let wInst = 0;
    let wStMult = 0;
    if (eqWeapon && stars >= 1) {
      wAtk = eqWeapon.baseAtkBonus + (stars - 1) * eqWeapon.perStarAtk;
      const b = eqWeapon.bonuses || {};
      wHp = b.hpBonus || 0;
      wCrit = b.critBonus || 0;
      wSpeed = b.speedBonus || 0;
      wInst = b.instBonus || 0;
      wStMult = b.stMultBonus || 0;
    }

    return {
      forgedCount,
      totalWeapons: LEGENDARY_WEAPONS.length,
      smithTitle,
      activeWeapon: eqWeapon
        ? {
            id: eqWeapon.id,
            weaponClassId: eqWeapon.weaponClassId,
            name: eqWeapon.name,
            icon: eqWeapon.icon,
            color: eqWeapon.color,
            stars,
            passiveId: eqWeapon.passiveId,
            passiveName: eqWeapon.passiveName,
          }
        : null,
      atkBonus: msAtk + wAtk,
      hpBonus: msHp + wHp,
      bossDmgPct: msBossDmgPct,
      critBonus: Number(wCrit.toFixed(3)),
      speedBonus: Number(wSpeed.toFixed(3)),
      instBonus: wInst,
      stMultBonus: Number(wStMult.toFixed(3)),
    };
  }

  function summarizeStarForge(state) {
    const sf = ensureStarForgeState(state);
    const activeCls = (state && state.hero && state.hero.weapon && state.hero.weapon.classId) || 'sword';
    const bonuses = getStarForgeBonuses(state, activeCls);
    return {
      bonuses,
      activeWeaponClassId: activeCls,
      gold: (state && state.gold) || 0,
      spiritCoins: (state && state.spiritCoins) || 0,
      materials: Object.assign({}, (state && state.materials) || {}),
      essences: Object.assign({}, (state && state.essences) || {}),
      weapons: LEGENDARY_WEAPONS.map((w) => {
        const stars = sf.forgedStars[w.id] || 0;
        const nextStars = stars >= 1 && stars < 3 ? stars + 1 : null;
        return Object.assign({}, w, {
          stars,
          forged: stars >= 1,
          equipped: sf.equippedByClass[w.weaponClassId] === w.id,
          nextStars,
          infuseGold: nextStars ? nextStars * 95 : 0,
          infuseEss: nextStars || 0,
        });
      }),
      milestones: STAR_FORGE_MILESTONES.map((m) => Object.assign({}, m, { unlocked: bonuses.forgedCount >= m.threshold })),
    };
  }

  const api = {
    LEGENDARY_WEAPONS,
    WEAPON_BY_ID,
    WEAPON_BY_CLASS,
    STAR_FORGE_MILESTONES,
    createDefaultStarForgeState,
    ensureStarForgeState,
    forgeLegendaryWeapon,
    infuseLegendaryWeapon,
    toggleEquipLegendary,
    getStarForgeBonuses,
    summarizeStarForge,
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.LOM = root.LOM || {};
    root.LOM.StarForge = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
