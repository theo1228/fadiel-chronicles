(function (root) {
  'use strict';

  /**
   * 8-Spirit Resonance Sanctuary for Fa'Diel Chronicles.
   * Zero-build UMD/IIFE module — Save Schema v7 compatible (additive backfill).
   *
   * Iconic Legend of Mana Spirit-Charming musical harmony mini-game & Shrine:
   *   - All 8 Mana Spirits (Wisp, Shade, Dryad, Aura, Sala, Gnome, Jinn, Undine)
   *     level from Lv.1 to Lv.5 granting permanent global passives
   *   - Freely switchable Active Patron Spirit granting Patron Sanctum Aura
   *     (+35% [B] Spirit Call power + Patron combat perk + stacked HUD pill)
   *   - 4-Note Harmonic Call-and-Response Melody Game (Do/Mi/Sol/Si) + Quick Harmonize
   *   - Harmonic Loom (Weave 3 Spirit Essences -> 1 Spirit Coin; or 1 Coin + 25g -> +40 Affinity XP)
   *   - Grand Mana Harmony Milestones at 12 / 24 / 40 combined Spirit Levels
   */

  const SPIRIT_IDS = ['wisp', 'shade', 'dryad', 'aura', 'sala', 'gnome', 'jinn', 'undine'];

  const LEVEL_XP_THRESHOLDS = [0, 40, 100, 180, 280]; // Lv.1..5

  const CHIME_NOTES = [
    { idx: 0, label: 'Do', key: '1', freq: 523.25, color: '#ff6b4a' },
    { idx: 1, label: 'Mi', key: '2', freq: 659.25, color: '#ffd43b' },
    { idx: 2, label: 'Sol', key: '3', freq: 783.99, color: '#63e6be' },
    { idx: 3, label: 'Si', key: '4', freq: 987.77, color: '#b197fc' },
  ];

  const SPIRIT_SANCTUARY_CATALOG = {
    wisp: {
      id: 'wisp',
      name: 'Wisp',
      icon: '☀',
      element: 'light',
      color: '#ffe066',
      motif: [0, 2, 3],
      passivePerLvDesc: '+3% ST Charge per level above Lv.1 (max +12%)',
      passivePerLv: { stMultBonus: 0.03 },
      patronAura: { stMultBonus: 0.15 },
      patronDesc: 'Patron Aura: +15% ST Charge & +35% [B] Spirit Call DMG.',
    },
    shade: {
      id: 'shade',
      name: 'Shade',
      icon: '☾',
      element: 'dark',
      color: '#9d7bff',
      motif: [3, 1, 0],
      passivePerLvDesc: '+2% Crit Chance per level above Lv.1 (max +8%)',
      passivePerLv: { critBonus: 0.02 },
      patronAura: { critBonus: 0.06 },
      patronDesc: 'Patron Aura: +6% Crit Chance & +35% [B] Spirit Call DMG.',
    },
    dryad: {
      id: 'dryad',
      name: 'Dryad',
      icon: '🌿',
      element: 'earth',
      color: '#6ad191',
      motif: [0, 1, 2, 1],
      passivePerLvDesc: '+6 Max HP per level above Lv.1 (max +24)',
      passivePerLv: { hpBonus: 6 },
      patronAura: { hpRegen: 0.5 },
      patronDesc: 'Patron Aura: +0.5 HP/s Regen & +35% [B] Spirit Call DMG.',
    },
    aura: {
      id: 'aura',
      name: 'Aura',
      icon: '🪙',
      element: 'light',
      color: '#f4c95d',
      motif: [2, 3, 2, 0],
      passivePerLvDesc: '+4% Map Loot per level above Lv.1 (max +16%)',
      passivePerLv: { lootBonusPct: 4 },
      patronAura: { lootBonusPct: 15 },
      patronDesc: 'Patron Aura: +15% Map Loot & +35% [B] Spirit Call DMG.',
    },
    sala: {
      id: 'sala',
      name: 'Sala',
      icon: '🔥',
      element: 'fire',
      color: '#ff6b35',
      motif: [0, 0, 2, 3],
      passivePerLvDesc: '+1 ATK per level above Lv.1 (max +4)',
      passivePerLv: { atkBonus: 1 },
      patronAura: { atkBonus: 2 },
      patronDesc: 'Patron Aura: +2 Hero ATK & +35% [B] Spirit Call DMG.',
    },
    gnome: {
      id: 'gnome',
      name: 'Gnome',
      icon: '◆',
      element: 'earth',
      color: '#c48b3b',
      motif: [1, 0, 1, 2],
      passivePerLvDesc: '+1 DEF per level above Lv.1 (max +4)',
      passivePerLv: { defBonus: 1 },
      patronAura: { staggerMult: 1.2 },
      patronDesc: 'Patron Aura: +20% Boss Guard-Break & +35% [B] Spirit Call DMG.',
    },
    jinn: {
      id: 'jinn',
      name: 'Jinn',
      icon: '🍃',
      element: 'wind',
      color: '#72efdd',
      motif: [1, 2, 3, 2, 1],
      passivePerLvDesc: '+2% Move Speed per level above Lv.1 (max +8%)',
      passivePerLv: { speedBonus: 0.02 },
      patronAura: { speedBonus: 0.08 },
      patronDesc: 'Patron Aura: +8% Move Speed & +35% [B] Spirit Call DMG.',
    },
    undine: {
      id: 'undine',
      name: 'Undine',
      icon: '💧',
      element: 'water',
      color: '#4db8ff',
      motif: [3, 2, 1, 2, 3],
      passivePerLvDesc: '+4 Instrument Power per level above Lv.1 (max +16)',
      passivePerLv: { instBonus: 4 },
      patronAura: { instBonus: 12 },
      patronDesc: 'Patron Aura: +12 Instrument Power & +35% [B] Spirit Call DMG.',
    },
  };

  const GRAND_HARMONY_MILESTONES = [
    {
      id: 'choir_initiate',
      threshold: 12,
      title: 'Choir Initiate',
      icon: '🎶',
      bonusAtk: 2,
      bonusHp: 15,
      spiritCallBonusPct: 10,
      homeManaBonus: 0,
      desc: 'Permanent +2 ATK, +15 Max HP & +10% [B] Spirit Call DMG.',
    },
    {
      id: 'harmonic_weaver',
      threshold: 24,
      title: 'Harmonic Weaver',
      icon: '✨',
      bonusAtk: 4,
      bonusHp: 30,
      spiritCallBonusPct: 20,
      homeManaBonus: 0,
      desc: 'Permanent +4 ATK, +30 Max HP & +20% [B] Spirit Call DMG.',
    },
    {
      id: 'voice_of_mana_tree',
      threshold: 40,
      title: 'Voice of the Mana Tree',
      icon: '🌳',
      bonusAtk: 6,
      bonusHp: 50,
      spiritCallBonusPct: 35,
      homeManaBonus: 1,
      desc: 'Permanent +6 ATK, +50 Max HP, +35% [B] Spirit Call DMG & +1 Spirit Mana to Home & adjacent tiles!',
    },
  ];

  function createDefaultSanctuaryState() {
    const spiritXp = {};
    for (const sid of SPIRIT_IDS) spiritXp[sid] = 0;
    return {
      spiritXp,
      activePatronId: 'wisp',
      lastFreeHarmonyDay: -1,
      perfectStreak: 0,
      bestStreak: 0,
      totalSessions: 0,
      totalCoinsWoven: 0,
      milestonesClaimed: [],
    };
  }

  function ensureSanctuaryState(state) {
    if (!state || typeof state !== 'object') return createDefaultSanctuaryState();
    const def = createDefaultSanctuaryState();
    if (!state.spiritSanctuary || typeof state.spiritSanctuary !== 'object') {
      state.spiritSanctuary = def;
      return state.spiritSanctuary;
    }
    const ss = state.spiritSanctuary;
    if (!ss.spiritXp || typeof ss.spiritXp !== 'object') ss.spiritXp = Object.assign({}, def.spiritXp);
    for (const sid of SPIRIT_IDS) {
      const v = ss.spiritXp[sid];
      ss.spiritXp[sid] = typeof v === 'number' && Number.isFinite(v) && v >= 0 ? Math.min(400, Math.floor(v)) : 0;
    }
    if (!SPIRIT_SANCTUARY_CATALOG[ss.activePatronId]) ss.activePatronId = 'wisp';
    if (typeof ss.lastFreeHarmonyDay !== 'number' || !Number.isFinite(ss.lastFreeHarmonyDay)) ss.lastFreeHarmonyDay = -1;
    if (typeof ss.perfectStreak !== 'number' || !Number.isFinite(ss.perfectStreak)) ss.perfectStreak = 0;
    if (typeof ss.bestStreak !== 'number' || !Number.isFinite(ss.bestStreak)) ss.bestStreak = 0;
    if (typeof ss.totalSessions !== 'number' || !Number.isFinite(ss.totalSessions)) ss.totalSessions = 0;
    if (typeof ss.totalCoinsWoven !== 'number' || !Number.isFinite(ss.totalCoinsWoven)) ss.totalCoinsWoven = 0;
    if (!Array.isArray(ss.milestonesClaimed)) ss.milestonesClaimed = [];
    return ss;
  }

  function getSpiritLevel(xp) {
    const val = Math.max(0, Math.floor(xp || 0));
    let lv = 1;
    for (let i = 1; i < LEVEL_XP_THRESHOLDS.length; i++) {
      if (val >= LEVEL_XP_THRESHOLDS[i]) lv = i + 1;
    }
    return lv;
  }

  function getNextLevelXp(lv) {
    if (lv >= 5) return null;
    return LEVEL_XP_THRESHOLDS[lv];
  }

  function getTotalSpiritLevels(state) {
    const ss = ensureSanctuaryState(state);
    let total = 0;
    for (const sid of SPIRIT_IDS) {
      total += getSpiritLevel(ss.spiritXp[sid]);
    }
    return total;
  }

  function getGrandHarmonyBonuses(state) {
    const totalLevels = getTotalSpiritLevels(state);
    let best = null;
    for (const m of GRAND_HARMONY_MILESTONES) {
      if (totalLevels >= m.threshold) best = m;
    }
    return {
      totalLevels,
      maxTotalLevels: SPIRIT_IDS.length * 5,
      tier: best ? GRAND_HARMONY_MILESTONES.indexOf(best) + 1 : 0,
      title: best ? best.title : 'Listener of the Breeze',
      icon: best ? best.icon : '🎵',
      bonusAtk: best ? best.bonusAtk : 0,
      bonusHp: best ? best.bonusHp : 0,
      spiritCallBonusPct: best ? best.spiritCallBonusPct : 0,
      homeManaBonus: best ? best.homeManaBonus : 0,
      nextMilestone: GRAND_HARMONY_MILESTONES.find((m) => totalLevels < m.threshold) || null,
    };
  }

  function _checkHarmonyMilestones(state) {
    const ss = ensureSanctuaryState(state);
    const total = getTotalSpiritLevels(state);
    const newlyUnlocked = [];
    for (const m of GRAND_HARMONY_MILESTONES) {
      if (total >= m.threshold && !ss.milestonesClaimed.includes(m.id)) {
        ss.milestonesClaimed.push(m.id);
        newlyUnlocked.push(m);
        if (Array.isArray(state.diary)) {
          state.diary.push(`${m.icon} GRAND MANA HARMONY: "${m.title}" (${m.threshold}/40 Spirit Levels)! ${m.desc}`);
        }
      }
    }
    return newlyUnlocked;
  }

  function isFreeHarmonyAvailable(state) {
    const ss = ensureSanctuaryState(state);
    const day = Math.max(0, Math.floor((state && state.daysPassed) || 0));
    return ss.lastFreeHarmonyDay !== day;
  }

  function getSpiritMotif(spiritId) {
    const def = SPIRIT_SANCTUARY_CATALOG[spiritId];
    return def ? def.motif.slice() : [0, 1, 2];
  }

  /**
   * Resolve a 4-Note Harmonic Call-and-Response session (or Quick Harmonize).
   * `playedNotes`: array of note indices (0..3), or `opts.quick === true` for instant standard harmony.
   */
  function resolveHarmonySession(state, spiritId, playedNotes, opts) {
    const ss = ensureSanctuaryState(state);
    const o = opts || {};
    const def = SPIRIT_SANCTUARY_CATALOG[spiritId];
    if (!def) return { ok: false, reason: 'Unknown Mana Spirit.' };

    const freeNow = isFreeHarmonyAvailable(state);
    const goldCost = freeNow ? 0 : 20;
    if (goldCost > 0 && (state.gold || 0) < goldCost) {
      return { ok: false, reason: 'Need 20g for an extra Harmony Session today (1 free session every Mana Day!).' };
    }

    const day = Math.max(0, Math.floor((state && state.daysPassed) || 0));
    if (freeNow) ss.lastFreeHarmonyDay = day;
    else state.gold -= goldCost;

    const target = def.motif;
    let matchedCount = 0;
    let perfect = false;
    if (o.quick) {
      matchedCount = target.length;
      perfect = false; // Quick Harmonize grants reliable base reward without streak coin exploit
    } else {
      const arr = Array.isArray(playedNotes) ? playedNotes : [];
      for (let i = 0; i < target.length; i++) {
        if (arr[i] === target[i]) matchedCount += 1;
      }
      perfect = arr.length === target.length && matchedCount === target.length;
    }

    if (perfect) {
      ss.perfectStreak += 1;
      if (ss.perfectStreak > ss.bestStreak) ss.bestStreak = ss.perfectStreak;
    } else if (!o.quick) {
      ss.perfectStreak = 0;
    }

    const accuracy = target.length > 0 ? matchedCount / target.length : 1;
    const baseXp = o.quick ? 25 : Math.max(12, Math.round(30 * accuracy));
    const streakBonus = perfect ? Math.min(25, 10 + ss.perfectStreak * 5) : 0;
    const totalXp = baseXp + streakBonus;

    const prevLv = getSpiritLevel(ss.spiritXp[spiritId]);
    ss.spiritXp[spiritId] = Math.min(400, (ss.spiritXp[spiritId] || 0) + totalXp);
    const nextLv = getSpiritLevel(ss.spiritXp[spiritId]);
    ss.totalSessions += 1;

    // Award matching Spirit Essence (+1) & Spirit Coin (+1 on Perfect Harmony!)
    state.spiritEssences = state.spiritEssences || {};
    state.spiritEssences[spiritId] = (state.spiritEssences[spiritId] || 0) + 1;
    const spiritCoinsGained = perfect ? 1 : 0;
    if (spiritCoinsGained > 0) {
      state.spiritCoins = (state.spiritCoins || 0) + spiritCoinsGained;
    }

    const newlyUnlockedMilestones = _checkHarmonyMilestones(state);
    if (nextLv > prevLv && Array.isArray(state.diary)) {
      state.diary.push(`✨ ${def.icon} ${def.name} Bond rose to Lv.${nextLv}/5 in the Resonance Sanctuary!`);
    }
    return {
      ok: true,
      spirit: def,
      freeSession: freeNow,
      goldCost,
      perfect,
      quick: Boolean(o.quick),
      accuracy: Number(accuracy.toFixed(2)),
      xpGained: totalXp,
      prevLv,
      level: nextLv,
      leveledUp: nextLv > prevLv,
      spiritCoinsGained,
      essenceGained: 1,
      perfectStreak: ss.perfectStreak,
      newlyUnlockedMilestones,
    };
  }

  /** Harmonic Loom: Weave 3 Spirit Essences of any Spirit into +1 ✨ Spirit Coin */
  function weaveSpiritCoin(state, spiritId) {
    const ss = ensureSanctuaryState(state);
    const def = SPIRIT_SANCTUARY_CATALOG[spiritId];
    if (!def) return { ok: false, reason: 'Choose one of the 8 Mana Spirits to weave.' };
    const have = (state.spiritEssences && state.spiritEssences[spiritId]) || 0;
    if (have < 3) {
      return { ok: false, reason: `Need 3× ${def.name} Spirit Essence (you have ${have}).` };
    }
    state.spiritEssences[spiritId] = have - 3;
    state.spiritCoins = (state.spiritCoins || 0) + 1;
    ss.totalCoinsWoven += 1;
    if (Array.isArray(state.diary)) {
      state.diary.push(`🧵 Harmonic Loom: Wove 3× ${def.icon} ${def.name} Essence into +1 ✨ Spirit Coin!`);
    }
    return { ok: true, spirit: def, spiritCoins: state.spiritCoins };
  }

  /** Direct Spirit Tribute: Offer 1 Spirit Coin + 25g for +40 Affinity XP toward a chosen Spirit */
  function offerSpiritTribute(state, spiritId) {
    const ss = ensureSanctuaryState(state);
    const def = SPIRIT_SANCTUARY_CATALOG[spiritId];
    if (!def) return { ok: false, reason: 'Unknown Mana Spirit.' };
    const curLv = getSpiritLevel(ss.spiritXp[spiritId]);
    if (curLv >= 5) return { ok: false, reason: `${def.name} is already at maximum Bond Lv.5!` };
    if ((state.spiritCoins || 0) < 1) return { ok: false, reason: 'Need 1 ✨ Spirit Coin for a Spirit Tribute.' };
    if ((state.gold || 0) < 25) return { ok: false, reason: 'Need 25g for ceremonial incense.' };

    state.spiritCoins -= 1;
    state.gold -= 25;
    ss.spiritXp[spiritId] = Math.min(400, (ss.spiritXp[spiritId] || 0) + 40);
    const nextLv = getSpiritLevel(ss.spiritXp[spiritId]);
    const newlyUnlockedMilestones = _checkHarmonyMilestones(state);
    if (nextLv > curLv && Array.isArray(state.diary)) {
      state.diary.push(`✨ Tribute honored! ${def.icon} ${def.name} reached Bond Lv.${nextLv}/5!`);
    }
    return {
      ok: true,
      spirit: def,
      xpGained: 40,
      prevLv: curLv,
      level: nextLv,
      leveledUp: nextLv > curLv,
      newlyUnlockedMilestones,
    };
  }

  function setActivePatron(state, spiritId) {
    const ss = ensureSanctuaryState(state);
    const def = SPIRIT_SANCTUARY_CATALOG[spiritId];
    if (!def) return { ok: false, reason: 'Unknown Mana Spirit.' };
    ss.activePatronId = spiritId;
    return { ok: true, patron: def, level: getSpiritLevel(ss.spiritXp[spiritId]) };
  }

  function summarizeSanctuaryBonuses(state) {
    const ss = ensureSanctuaryState(state);
    const grand = getGrandHarmonyBonuses(state);
    const patronDef = SPIRIT_SANCTUARY_CATALOG[ss.activePatronId] || SPIRIT_SANCTUARY_CATALOG.wisp;
    const patronLv = getSpiritLevel(ss.spiritXp[patronDef.id]);

    let atkBonus = grand.bonusAtk || 0;
    let defBonus = 0;
    let hpBonus = grand.bonusHp || 0;
    let critBonus = 0;
    let stMultBonus = 0;
    let speedBonus = 0;
    let lootBonusPct = 0;
    let instBonus = 0;
    let hpRegen = 0;
    let staggerMult = 1.0;

    // 1. All 8 Spirits' permanent Lv.1-5 passives
    for (const sid of SPIRIT_IDS) {
      const def = SPIRIT_SANCTUARY_CATALOG[sid];
      const ranks = Math.max(0, getSpiritLevel(ss.spiritXp[sid]) - 1);
      if (ranks <= 0) continue;
      const p = def.passivePerLv || {};
      if (p.atkBonus) atkBonus += p.atkBonus * ranks;
      if (p.defBonus) defBonus += p.defBonus * ranks;
      if (p.hpBonus) hpBonus += p.hpBonus * ranks;
      if (p.critBonus) critBonus += p.critBonus * ranks;
      if (p.stMultBonus) stMultBonus += p.stMultBonus * ranks;
      if (p.speedBonus) speedBonus += p.speedBonus * ranks;
      if (p.lootBonusPct) lootBonusPct += p.lootBonusPct * ranks;
      if (p.instBonus) instBonus += p.instBonus * ranks;
    }

    // 2. Active Patron Spirit Aura
    const pa = patronDef.patronAura || {};
    if (pa.atkBonus) atkBonus += pa.atkBonus;
    if (pa.defBonus) defBonus += pa.defBonus;
    if (pa.hpBonus) hpBonus += pa.hpBonus;
    if (pa.critBonus) critBonus += pa.critBonus;
    if (pa.stMultBonus) stMultBonus += pa.stMultBonus;
    if (pa.speedBonus) speedBonus += pa.speedBonus;
    if (pa.lootBonusPct) lootBonusPct += pa.lootBonusPct;
    if (pa.instBonus) instBonus += pa.instBonus;
    if (pa.hpRegen) hpRegen += pa.hpRegen;
    if (pa.staggerMult && pa.staggerMult > 1.0) staggerMult *= pa.staggerMult;

    const spiritCallMult = Number((1.35 + (grand.spiritCallBonusPct || 0) / 100).toFixed(2));

    return {
      patron: {
        id: patronDef.id,
        name: patronDef.name,
        icon: patronDef.icon,
        element: patronDef.element,
        color: patronDef.color,
        level: patronLv,
        desc: patronDef.patronDesc,
      },
      grandHarmony: grand,
      atkBonus,
      defBonus,
      hpBonus,
      critBonus: Number(critBonus.toFixed(3)),
      stMultBonus: Number(stMultBonus.toFixed(3)),
      speedBonus: Number(speedBonus.toFixed(3)),
      lootBonusPct,
      instBonus,
      hpRegen: Number(hpRegen.toFixed(2)),
      staggerMult: Number(staggerMult.toFixed(3)),
      spiritCallMult,
      homeManaBonus: grand.homeManaBonus || 0,
    };
  }

  function summarizeSanctuary(state) {
    const ss = ensureSanctuaryState(state);
    const bonuses = summarizeSanctuaryBonuses(state);
    const spEss = (state && state.spiritEssences) || {};
    return {
      spirits: SPIRIT_IDS.map((sid) => {
        const def = SPIRIT_SANCTUARY_CATALOG[sid];
        const xp = ss.spiritXp[sid] || 0;
        const lv = getSpiritLevel(xp);
        return {
          ...def,
          xp,
          level: lv,
          nextXp: getNextLevelXp(lv),
          isPatron: ss.activePatronId === sid,
          essenceCount: spEss[sid] || 0,
        };
      }),
      freeHarmonyAvailable: isFreeHarmonyAvailable(state),
      perfectStreak: ss.perfectStreak,
      bestStreak: ss.bestStreak,
      totalSessions: ss.totalSessions,
      totalCoinsWoven: ss.totalCoinsWoven,
      bonuses,
      milestones: GRAND_HARMONY_MILESTONES.map((m) =>
        Object.assign({}, m, { unlocked: bonuses.grandHarmony.totalLevels >= m.threshold })
      ),
    };
  }

  const api = {
    SPIRIT_IDS,
    LEVEL_XP_THRESHOLDS,
    CHIME_NOTES,
    SPIRIT_SANCTUARY_CATALOG,
    GRAND_HARMONY_MILESTONES,
    createDefaultSanctuaryState,
    ensureSanctuaryState,
    getSpiritLevel,
    getNextLevelXp,
    getTotalSpiritLevels,
    getGrandHarmonyBonuses,
    isFreeHarmonyAvailable,
    getSpiritMotif,
    resolveHarmonySession,
    weaveSpiritCoin,
    offerSpiritTribute,
    setActivePatron,
    summarizeSanctuaryBonuses,
    summarizeSanctuary,
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.LOM = root.LOM || {};
    root.LOM.SpiritSanctuary = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
