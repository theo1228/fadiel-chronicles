(function (root) {
  'use strict';

  /**
   * Alchemical Combat Potion Belt & Mythic Relic Awakening for Fa'Diel Chronicles.
   * Zero-build UMD/IIFE module — Save Schema v7 compatible (additive backfill).
   *
   * - 6 Brewable Combat Elixirs & Bombs usable mid-battle via [N] or Combat Bar.
   * - Mythic Relic Awakening (Lv.1 -> Lv.2 -> Lv.3) for all 6 Relics.
   * - 3 Permanent Master Alchemist Milestones (6 / 15 / 30 Elixirs Brewed)
   *   scaling Elixir Potency (+15% / +30% / +50%) + permanent Hero ATK & Max HP.
   */

  const ELIXIR_CATALOG = [
    {
      id: 'mana_tonic',
      name: 'Mana Tonic',
      icon: '💙',
      element: 'water',
      color: '#4dabf7',
      costGold: 25,
      kind: 'st_surge',
      stGain: 50,
      desc: 'Instant +50 ST Surge to unleash Special Techniques or Overdrive!',
    },
    {
      id: 'titan_brew',
      name: 'Titan Brew',
      icon: '🔥',
      element: 'fire',
      color: '#ff6b4a',
      costGold: 30,
      kind: 'atk_buff',
      durationSec: 12,
      atkMult: 1.35,
      desc: '+35% Hero ATK for 12 seconds (stacks with Overdrive!).',
    },
    {
      id: 'gale_draught',
      name: 'Gale Draught',
      icon: '🍃',
      element: 'wind',
      color: '#63e6be',
      costGold: 25,
      kind: 'speed_buff',
      durationSec: 12,
      speedMult: 1.30,
      critBonus: 0.15,
      desc: '+30% Move Speed & +15% Crit Chance for 12 seconds!',
    },
    {
      id: 'radiant_salve',
      name: 'Radiant Salve',
      icon: '💛',
      element: 'light',
      color: '#ffd43b',
      costGold: 30,
      kind: 'heal_party',
      healHp: 75,
      desc: 'Heals Hero +75 HP and revives downed Pet & Story Guest!',
    },
    {
      id: 'stagger_bomb',
      name: 'Stagger Bomb',
      icon: '💣',
      element: 'earth',
      color: '#82c91e',
      costGold: 35,
      kind: 'stagger_bomb',
      damage: 42,
      bossStagger: 55,
      desc: 'Hurls an alchemical blast dealing AoE DMG & +55 Boss Stagger!',
    },
    {
      id: 'phoenix_balm',
      name: 'Phoenix Balm',
      icon: '🔮',
      element: 'dark',
      color: '#b197fc',
      costGold: 45,
      kind: 'phoenix_balm',
      invulnSec: 2.5,
      desc: 'Restores 100% Max HP & grants 2.5s Invulnerability!',
    },
  ];

  const ELIXIR_BY_ID = Object.fromEntries(ELIXIR_CATALOG.map((e) => [e.id, e]));

  const RELIC_AWAKENING_DEFS = {
    faerie_bell:    { id: 'faerie_bell',    element: 'wind',  perLevel: { speedBonus: 0.04, stMultBonus: 0.08, critBonus: 0.02 }, desc: '+4% Speed, +8% ST & +2% Crit per Awakening ★' },
    mirror_charm:   { id: 'mirror_charm',   element: 'water', perLevel: { defBonus: 2, hpBonus: 12, parryBonus: 0.04 },           desc: '+2 DEF, +12 HP & +0.04s Parry per Awakening ★' },
    dragon_pendant: { id: 'dragon_pendant', element: 'fire',  perLevel: { atkBonus: 3, hpBonus: 15, bossDmgPct: 6 },              desc: '+3 ATK, +15 HP & +6% Boss DMG per Awakening ★' },
    corsair_coin:   { id: 'corsair_coin',   element: 'earth', perLevel: { atkBonus: 2, lootBonusPct: 15, critBonus: 0.03 },       desc: '+2 ATK, +15% Loot & +3% Crit per Awakening ★' },
    mana_ring:      { id: 'mana_ring',      element: 'light', perLevel: { atkBonus: 2, hpBonus: 12, hpRegen: 0.6 },               desc: '+2 ATK, +12 HP & +0.6 HP/s Regen per Awakening ★' },
    jumi_core:      { id: 'jumi_core',      element: 'dark',  perLevel: { atkBonus: 4, hpBonus: 20, stMultBonus: 0.08, bossDmgPct: 8 }, desc: '+4 ATK, +20 HP, +8% ST & +8% Boss DMG per ★' },
  };

  const ALCHEMIST_MILESTONES = [
    { threshold: 6,  id: 'alch_6',  title: 'Apprentice Brewer',           icon: '🧪', bonusAtk: 1, bonusHp: 10, potencyBonusPct: 15, desc: 'Brew 6 Elixirs: +1 ATK, +10 Max HP & +15% Elixir Potency.' },
    { threshold: 15, id: 'alch_15', title: 'Royal Apothecary',            icon: '⚗', bonusAtk: 2, bonusHp: 25, potencyBonusPct: 30, desc: 'Brew 15 Elixirs: +2 ATK, +25 Max HP & +30% Elixir Potency.' },
    { threshold: 30, id: 'alch_30', title: 'Grand Philosopher Alchemist', icon: '🌟', bonusAtk: 4, bonusHp: 45, potencyBonusPct: 50, desc: 'Brew 30 Elixirs: +4 ATK, +45 Max HP & +50% Elixir Potency.' },
  ];

  function createDefaultAlchemyState() {
    return {
      stock: {},
      equippedElixirId: null,
      totalBrewed: 0,
      totalUsed: 0,
      relicAwakenings: {},
    };
  }

  function ensureAlchemyState(state) {
    if (!state || typeof state !== 'object') return createDefaultAlchemyState();
    const def = createDefaultAlchemyState();
    if (!state.alchemySatchel || typeof state.alchemySatchel !== 'object') {
      state.alchemySatchel = def;
      return state.alchemySatchel;
    }
    const as = state.alchemySatchel;
    if (!as.stock || typeof as.stock !== 'object') as.stock = {};
    for (const k of Object.keys(as.stock)) {
      if (!ELIXIR_BY_ID[k] || typeof as.stock[k] !== 'number' || as.stock[k] < 0) delete as.stock[k];
      else as.stock[k] = Math.floor(as.stock[k]);
    }
    if (as.equippedElixirId !== null && !ELIXIR_BY_ID[as.equippedElixirId]) as.equippedElixirId = null;
    if (typeof as.totalBrewed !== 'number' || !Number.isFinite(as.totalBrewed)) as.totalBrewed = 0;
    if (typeof as.totalUsed !== 'number' || !Number.isFinite(as.totalUsed)) as.totalUsed = 0;
    if (!as.relicAwakenings || typeof as.relicAwakenings !== 'object') as.relicAwakenings = {};
    for (const rk of Object.keys(as.relicAwakenings)) {
      if (!RELIC_AWAKENING_DEFS[rk] || typeof as.relicAwakenings[rk] !== 'number') delete as.relicAwakenings[rk];
      else as.relicAwakenings[rk] = Math.max(1, Math.min(3, Math.floor(as.relicAwakenings[rk])));
    }
    return as;
  }

  function brewElixir(state, elixirId) {
    const as = ensureAlchemyState(state);
    const elx = ELIXIR_BY_ID[elixirId];
    if (!elx) return { ok: false, reason: 'Unknown Elixir recipe.' };
    const gold = state.gold || 0;
    if (gold < elx.costGold) return { ok: false, reason: `Need ${elx.costGold}g (have ${gold}g).` };
    const essHave = (state.essences && state.essences[elx.element]) || 0;
    if (essHave < 1) return { ok: false, reason: `Need 1 ${elx.element.toUpperCase()} Essence.` };
    state.gold = gold - elx.costGold;
    state.essences[elx.element] = essHave - 1;
    as.stock[elixirId] = (as.stock[elixirId] || 0) + 1;
    as.totalBrewed += 1;
    if (!as.equippedElixirId) as.equippedElixirId = elixirId;
    if (Array.isArray(state.diary)) {
      state.diary.push(`🧪 Alchemy Satchel: Brewed ${elx.icon} ${elx.name} (Stock: ${as.stock[elixirId]})!`);
    }
    return { ok: true, elixir: elx, stock: as.stock[elixirId], totalBrewed: as.totalBrewed };
  }

  function equipElixir(state, elixirId) {
    const as = ensureAlchemyState(state);
    if (elixirId === null || elixirId === '') {
      as.equippedElixirId = null;
      return { ok: true, equippedElixirId: null };
    }
    if (!ELIXIR_BY_ID[elixirId]) return { ok: false, reason: 'Unknown Elixir.' };
    as.equippedElixirId = elixirId;
    return { ok: true, equippedElixirId: elixirId, elixir: ELIXIR_BY_ID[elixirId] };
  }

  function awakenRelic(state, relicId) {
    const as = ensureAlchemyState(state);
    const def = RELIC_AWAKENING_DEFS[relicId];
    if (!def) return { ok: false, reason: 'Unknown Relic.' };
    const unlocked = Array.isArray(state.unlockedRelics) && state.unlockedRelics.includes(relicId);
    if (!unlocked) return { ok: false, reason: 'Craft this Relic in the Home Forge first!' };
    const curLv = as.relicAwakenings[relicId] || 1;
    if (curLv >= 3) return { ok: false, reason: 'Relic already at Mythic ★★ Lv.3 MAX!' };
    const nextLv = curLv + 1;
    const costGold = nextLv * 70;
    const costEss = nextLv;
    const gold = state.gold || 0;
    if (gold < costGold) return { ok: false, reason: `Need ${costGold}g (have ${gold}g).` };
    const essHave = (state.essences && state.essences[def.element]) || 0;
    if (essHave < costEss) return { ok: false, reason: `Need ${costEss} ${def.element.toUpperCase()} Essences (have ${essHave}).` };
    state.gold = gold - costGold;
    state.essences[def.element] = essHave - costEss;
    as.relicAwakenings[relicId] = nextLv;
    if (Array.isArray(state.diary)) {
      state.diary.push(`🌟 MYTHIC RELIC AWAKENING: Upgraded ${relicId} to Lv.${nextLv} (${nextLv === 3 ? '★★ Mythic' : '★ Awakened'})!`);
    }
    return { ok: true, relicId, newLevel: nextLv };
  }

  function getAlchemyBonuses(state) {
    const as = ensureAlchemyState(state);
    let msAtk = 0;
    let msHp = 0;
    let potencyBonusPct = 0;
    let alchemistTitle = 'Herb Novice';
    for (const ms of ALCHEMIST_MILESTONES) {
      if (as.totalBrewed >= ms.threshold) {
        msAtk = ms.bonusAtk;
        msHp = ms.bonusHp;
        potencyBonusPct = ms.potencyBonusPct;
        alchemistTitle = ms.title;
      }
    }

    // Active equipped Relic Awakening bonuses (Lv.1 = 0 extra, Lv.2 = 1x perLevel, Lv.3 = 2x perLevel)
    const activeRelicId = state && state.hero ? state.hero.relicId : null;
    const relicLv = activeRelicId ? Math.max(1, as.relicAwakenings[activeRelicId] || 1) : 1;
    const extraSteps = Math.max(0, relicLv - 1);
    const rDef = activeRelicId ? RELIC_AWAKENING_DEFS[activeRelicId] : null;
    const pl = (rDef && extraSteps > 0) ? rDef.perLevel : {};

    const atkBonus = msAtk + (pl.atkBonus || 0) * extraSteps;
    const defBonus = (pl.defBonus || 0) * extraSteps;
    const hpBonus = msHp + (pl.hpBonus || 0) * extraSteps;
    const critBonus = Number(((pl.critBonus || 0) * extraSteps).toFixed(3));
    const stMultBonus = Number(((pl.stMultBonus || 0) * extraSteps).toFixed(3));
    const speedBonus = Number(((pl.speedBonus || 0) * extraSteps).toFixed(3));
    const lootBonusPct = (pl.lootBonusPct || 0) * extraSteps;
    const parryBonus = Number(((pl.parryBonus || 0) * extraSteps).toFixed(3));
    const hpRegen = Number(((pl.hpRegen || 0) * extraSteps).toFixed(2));
    const bossDmgPct = (pl.bossDmgPct || 0) * extraSteps;

    const eqElx = as.equippedElixirId ? ELIXIR_BY_ID[as.equippedElixirId] : null;
    const eqStock = eqElx ? (as.stock[eqElx.id] || 0) : 0;

    return {
      alchemistTitle,
      totalBrewed: as.totalBrewed,
      totalUsed: as.totalUsed,
      potencyBonusPct,
      potencyMult: Number((1 + potencyBonusPct / 100).toFixed(2)),
      equippedElixir: eqElx,
      equippedStock: eqStock,
      activeRelicAwakeningLv: relicLv,
      atkBonus,
      defBonus,
      hpBonus,
      critBonus,
      stMultBonus,
      speedBonus,
      lootBonusPct,
      parryBonus,
      hpRegen,
      bossDmgPct,
    };
  }

  function summarizeAlchemySatchel(state, Schemas) {
    const as = ensureAlchemyState(state);
    const bonuses = getAlchemyBonuses(state);
    const relicsMap = (Schemas && Schemas.RELICS) || {};
    const unlockedRelics = (state && Array.isArray(state.unlockedRelics)) ? state.unlockedRelics : [];
    return {
      bonuses,
      gold: (state && state.gold) || 0,
      essences: Object.assign({}, (state && state.essences) || {}),
      elixirs: ELIXIR_CATALOG.map((e) =>
        Object.assign({}, e, {
          stock: as.stock[e.id] || 0,
          isEquipped: as.equippedElixirId === e.id,
        })
      ),
      relics: Object.keys(RELIC_AWAKENING_DEFS).map((rid) => {
        const def = RELIC_AWAKENING_DEFS[rid];
        const base = relicsMap[rid] || { id: rid, name: rid, icon: '✨', desc: '' };
        const lv = as.relicAwakenings[rid] || 1;
        const nextLv = lv < 3 ? lv + 1 : null;
        return {
          id: rid,
          name: base.name,
          icon: base.icon,
          baseDesc: base.desc,
          element: def.element,
          awakenDesc: def.desc,
          unlocked: unlockedRelics.includes(rid),
          equipped: Boolean(state && state.hero && state.hero.relicId === rid),
          level: lv,
          nextLv,
          nextCostGold: nextLv ? nextLv * 70 : 0,
          nextCostEss: nextLv || 0,
        };
      }),
      milestones: ALCHEMIST_MILESTONES.map((m) => Object.assign({}, m, { unlocked: as.totalBrewed >= m.threshold })),
    };
  }

  const api = {
    ELIXIR_CATALOG,
    ELIXIR_BY_ID,
    RELIC_AWAKENING_DEFS,
    ALCHEMIST_MILESTONES,
    createDefaultAlchemyState,
    ensureAlchemyState,
    brewElixir,
    equipElixir,
    awakenRelic,
    getAlchemyBonuses,
    summarizeAlchemySatchel,
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.LOM = root.LOM || {};
    root.LOM.AlchemySatchel = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
