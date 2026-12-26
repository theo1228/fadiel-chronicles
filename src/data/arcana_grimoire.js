(function (root) {
  'use strict';

  /**
   * Mystic Arcana Card Grimoire & Tarot Evolution Foundry for Fa'Diel Chronicles.
   * Zero-build UMD/IIFE module — Save Schema v7 compatible (additive backfill).
   *
   * - 18 Collectible Tarot Arcana Cards: 12 Classic Minor Arcana + 6 Fusable
   *   Secret Legend of Mana Major Arcana.
   * - Rank I -> II -> III Card Evolution scaling card passives & live Combat Procs.
   * - 2-Slot Active Tarot Blessing Deck wired into Hero stats, 2.5D Combat Procs
   *   (Phoenix Rebirth, Jester Crit ST, Bastion Shockwave, Radiant Grace, Arcane Echo,
   *   Dragonic Surge) & stacked Combat HUD Pill.
   * - 4 Permanent Tarot Album Milestones (6 / 12 / 18 Awakened + All 6 Major Fused).
   */

  const RANK_MULT = { 1: 1.0, 2: 1.5, 3: 2.1 };

  const CLASSIC_ARCANA = [
    { id: 'pixie',         name: 'Pixie',         icon: '🧚', element: 'wind',  color: '#55b884', tier: 'minor', awakenGold: 30, desc: '+4% Move Speed & +2% Crit',            bonuses: { speedBonus: 0.04, critBonus: 0.02 } },
    { id: 'sorcerer',      name: 'Sorcerer',      icon: '🪄', element: 'dark',  color: '#3ea2d4', tier: 'minor', awakenGold: 35, desc: '+4 Instrument Power & +5% ST Charge',  bonuses: { instBonus: 4, stMultBonus: 0.05 } },
    { id: 'bed_of_thorns', name: 'Bed of Thorns', icon: '🌹', element: 'fire',  color: '#c84b4b', tier: 'minor', awakenGold: 35, desc: '+2 Hero ATK & +2% Crit',               bonuses: { atkBonus: 2, critBonus: 0.02 } },
    { id: 'sacred_beast',  name: 'Sacred Beast',  icon: '🦁', element: 'earth', color: '#e8b931', tier: 'minor', awakenGold: 35, desc: '+1 Hero ATK & +8% ST Charge',          bonuses: { atkBonus: 1, stMultBonus: 0.08 } },
    { id: 'world_tree',    name: 'World Tree',    icon: '🌳', element: 'light', color: '#845ec2', tier: 'minor', awakenGold: 45, desc: '+12 Max HP & +6% ST Charge',           bonuses: { hpBonus: 12, stMultBonus: 0.06 } },
    { id: 'ocean_spirit',  name: 'Ocean Spirit',  icon: '🌊', element: 'water', color: '#4db8ff', tier: 'minor', awakenGold: 35, desc: '+10 Max HP & +2 DEF',                  bonuses: { hpBonus: 10, defBonus: 2 } },
    { id: 'sun_god',       name: 'Sun God',       icon: '☀',  element: 'light', color: '#f5b841', tier: 'minor', awakenGold: 45, desc: '+3 Hero ATK & +4% Boss DMG',           bonuses: { atkBonus: 3, bossDmgPct: 4 } },
    { id: 'moon_goddess',  name: 'Moon Goddess',  icon: '☾',  element: 'dark',  color: '#8f8be8', tier: 'minor', awakenGold: 45, desc: '+5 Instrument Power & +3% Crit',       bonuses: { instBonus: 5, critBonus: 0.03 } },
    { id: 'volcano',       name: 'Volcano',       icon: '🌋', element: 'fire',  color: '#e05834', tier: 'minor', awakenGold: 40, desc: '+3 Hero ATK & +5% ST Charge',          bonuses: { atkBonus: 3, stMultBonus: 0.05 } },
    { id: 'spring_nymph',  name: 'Spring Nymph',  icon: '💧', element: 'water', color: '#58c4d9', tier: 'minor', awakenGold: 35, desc: '+0.3 HP/s Regen & +8% Orchard Heal',   bonuses: { hpRegen: 0.3, orchardHealPct: 8 } },
    { id: 'ancient_oak',   name: 'Ancient Oak',   icon: '🪵', element: 'earth', color: '#6b9c5a', tier: 'minor', awakenGold: 35, desc: '+12 Max HP & +3 DEF',                  bonuses: { hpBonus: 12, defBonus: 3 } },
    { id: 'zephyr_king',   name: 'Zephyr King',   icon: '🌬', element: 'wind',  color: '#78d5c9', tier: 'minor', awakenGold: 40, desc: '+5% Move Speed & +1 Hero ATK',         bonuses: { speedBonus: 0.05, atkBonus: 1 } },
  ];

  const MAJOR_ARCANA = [
    {
      id: 'phoenix_rebirth',
      name: 'Phoenix of Mana',
      icon: '🔥',
      element: 'fire',
      color: '#ff6b4a',
      tier: 'major',
      requires: ['volcano', 'sun_god'],
      fuseGold: 95,
      fuseEssences: { fire: 1, light: 1 },
      procId: 'phoenix_rebirth',
      procDesc: '1×/Battle Rebirth: Survive a fatal hit with 30/42/55% HP & Flame Nova!',
      desc: '+3 ATK, +18 Max HP · Proc: Phoenix Rebirth',
      bonuses: { atkBonus: 3, hpBonus: 18 },
    },
    {
      id: 'clown_of_fate',
      name: 'Jester of Fate',
      icon: '🃏',
      element: 'wind',
      color: '#ff6ec7',
      tier: 'major',
      requires: ['pixie', 'moon_goddess'],
      fuseGold: 90,
      fuseEssences: { wind: 1, dark: 1 },
      procId: 'jester_crit_st',
      procDesc: 'Lucky Cascade: Critical hits restore +5 / +8 / +12 bonus ST!',
      desc: '+5% Crit, +5% Speed · Proc: Crit ST Surge',
      bonuses: { critBonus: 0.05, speedBonus: 0.05 },
    },
    {
      id: 'metropolis_tower',
      name: 'Tower of Metropolis',
      icon: '🏛',
      element: 'earth',
      color: '#ffd43b',
      tier: 'major',
      requires: ['ancient_oak', 'bed_of_thorns'],
      fuseGold: 90,
      fuseEssences: { earth: 1, fire: 1 },
      procId: 'bastion_shockwave',
      procDesc: 'Bastion Shockwave: Parries deal +18 / +26 / +36 extra Boss Stagger!',
      desc: '+4 DEF, +16 Max HP · Proc: Parry Stagger Blast',
      bonuses: { defBonus: 4, hpBonus: 16 },
    },
    {
      id: 'goddess_of_love',
      name: 'Goddess of Love',
      icon: '💖',
      element: 'water',
      color: '#63e6be',
      tier: 'major',
      requires: ['spring_nymph', 'world_tree'],
      fuseGold: 95,
      fuseEssences: { water: 1, light: 1 },
      procId: 'radiant_grace',
      procDesc: 'Radiant Grace: Special Techniques heal Hero +12 / +18 / +26 HP!',
      desc: '+0.5 HP/s Regen, +12% Orchard Heal · Proc: ST Heal',
      bonuses: { hpRegen: 0.5, orchardHealPct: 12 },
    },
    {
      id: 'witch_of_moon',
      name: 'Witch of the Eclipse',
      icon: '🔮',
      element: 'dark',
      color: '#b197fc',
      tier: 'major',
      requires: ['ocean_spirit', 'sorcerer'],
      fuseGold: 95,
      fuseEssences: { water: 1, dark: 1 },
      procId: 'arcane_echo',
      procDesc: 'Arcane Echo: Special & Elemental hits deal +10% / +16% / +24% DMG!',
      desc: '+7 Instrument Power, +10% ST · Proc: Arcane Echo',
      bonuses: { instBonus: 7, stMultBonus: 0.10 },
    },
    {
      id: 'leviathan_crown',
      name: 'Sovereign Dragon Arcana',
      icon: '🐉',
      element: 'earth',
      color: '#ffa94d',
      tier: 'major',
      requires: ['sacred_beast', 'zephyr_king'],
      fuseGold: 100,
      fuseEssences: { earth: 1, wind: 1 },
      procId: 'dragonic_surge',
      procDesc: 'Dragonic Surge: Heavy & Boss hits deal +10% / +16% / +24% DMG!',
      desc: '+4 ATK, +8% Boss DMG · Proc: Heavy Surge',
      bonuses: { atkBonus: 4, bossDmgPct: 8 },
    },
  ];

  const ARCANA_CATALOG = CLASSIC_ARCANA.concat(MAJOR_ARCANA);
  const ARCANA_BY_ID = Object.fromEntries(ARCANA_CATALOG.map((c) => [c.id, c]));

  const ALBUM_MILESTONES = [
    { id: 'album_6',  kind: 'total', threshold: 6,  title: 'Tarot Initiate',       icon: '🃏', bonusAtk: 1, bonusHp: 12, bonusCrit: 0.02, bonusStMult: 0.0,  bonusBossDmgPct: 0,  desc: 'Awaken 6 Arcana Cards: +1 ATK, +12 Max HP & +2% Crit.' },
    { id: 'album_12', kind: 'total', threshold: 12, title: 'Arcana Weaver',        icon: '🔮', bonusAtk: 2, bonusHp: 25, bonusCrit: 0.04, bonusStMult: 0.05, bonusBossDmgPct: 0,  desc: 'Awaken 12 Arcana Cards: +2 ATK, +25 Max HP, +4% Crit & +5% ST.' },
    { id: 'album_18', kind: 'total', threshold: 18, title: 'Sovereign of Fate',    icon: '🌟', bonusAtk: 4, bonusHp: 45, bonusCrit: 0.07, bonusStMult: 0.10, bonusBossDmgPct: 0,  desc: 'Awaken all 18 Arcana Cards: +4 ATK, +45 Max HP, +7% Crit & +10% ST.' },
    { id: 'major_6',  kind: 'major', threshold: 6,  title: 'Grand Tarot Arcanist', icon: '👑', bonusAtk: 3, bonusHp: 30, bonusCrit: 0.03, bonusStMult: 0.05, bonusBossDmgPct: 12, desc: 'Fuse all 6 Major Arcana: +3 ATK, +30 Max HP & +12% Boss DMG!' },
  ];

  function createDefaultArcanaState() {
    return {
      cardRanks: {},
      activeDeck: [null, null],
      totalFusions: 0,
      totalUpgrades: 0,
    };
  }

  function ensureArcanaState(state) {
    if (!state || typeof state !== 'object') return createDefaultArcanaState();
    const def = createDefaultArcanaState();
    if (!state.arcanaGrimoire || typeof state.arcanaGrimoire !== 'object') {
      state.arcanaGrimoire = def;
      return state.arcanaGrimoire;
    }
    const ag = state.arcanaGrimoire;
    if (!ag.cardRanks || typeof ag.cardRanks !== 'object') ag.cardRanks = {};
    for (const k of Object.keys(ag.cardRanks)) {
      if (!ARCANA_BY_ID[k] || typeof ag.cardRanks[k] !== 'number' || ag.cardRanks[k] < 1) {
        delete ag.cardRanks[k];
      } else {
        ag.cardRanks[k] = Math.min(3, Math.floor(ag.cardRanks[k]));
      }
    }
    if (!Array.isArray(ag.activeDeck) || ag.activeDeck.length !== 2) {
      ag.activeDeck = [null, null];
    }
    for (let i = 0; i < 2; i++) {
      const cid = ag.activeDeck[i];
      if (cid !== null && (!ARCANA_BY_ID[cid] || !(ag.cardRanks[cid] >= 1))) {
        ag.activeDeck[i] = null;
      }
    }
    if (typeof ag.totalFusions !== 'number' || !Number.isFinite(ag.totalFusions)) ag.totalFusions = 0;
    if (typeof ag.totalUpgrades !== 'number' || !Number.isFinite(ag.totalUpgrades)) ag.totalUpgrades = 0;
    return ag;
  }

  function awakenMinorArcana(state, cardId) {
    const ag = ensureArcanaState(state);
    const card = ARCANA_BY_ID[cardId];
    if (!card || card.tier !== 'minor') return { ok: false, reason: 'Invalid Minor Arcana card.' };
    if (ag.cardRanks[cardId] >= 1) return { ok: false, reason: 'Card already awakened in Grimoire.' };
    const gold = state.gold || 0;
    if (gold < card.awakenGold) return { ok: false, reason: `Need ${card.awakenGold}g (have ${gold}g).` };
    const essHave = (state.essences && state.essences[card.element]) || 0;
    if (essHave < 1) return { ok: false, reason: `Need 1 ${card.element.toUpperCase()} Essence.` };
    state.gold = gold - card.awakenGold;
    state.essences[card.element] = essHave - 1;
    ag.cardRanks[cardId] = 1;
    if (Array.isArray(state.diary)) {
      state.diary.push(`🃏 Arcana Grimoire: Awakened ${card.icon} ${card.name} (Rank I)!`);
    }
    return { ok: true, card, rank: 1 };
  }

  function fuseMajorArcana(state, cardId) {
    const ag = ensureArcanaState(state);
    const card = ARCANA_BY_ID[cardId];
    if (!card || card.tier !== 'major') return { ok: false, reason: 'Invalid Major Arcana card.' };
    if (ag.cardRanks[cardId] >= 1) return { ok: false, reason: 'Major Arcana already fused!' };
    for (const reqId of card.requires || []) {
      if (!(ag.cardRanks[reqId] >= 1)) {
        const reqCard = ARCANA_BY_ID[reqId];
        return { ok: false, reason: `Awaken prerequisite ${reqCard ? reqCard.name : reqId} first!` };
      }
    }
    const gold = state.gold || 0;
    if (gold < card.fuseGold) return { ok: false, reason: `Need ${card.fuseGold}g (have ${gold}g).` };
    for (const [el, qty] of Object.entries(card.fuseEssences || {})) {
      const have = (state.essences && state.essences[el]) || 0;
      if (have < qty) return { ok: false, reason: `Need ${qty} ${el.toUpperCase()} Essence (have ${have}).` };
    }
    state.gold = gold - card.fuseGold;
    for (const [el, qty] of Object.entries(card.fuseEssences || {})) {
      state.essences[el] -= qty;
    }
    ag.cardRanks[cardId] = 1;
    ag.totalFusions += 1;
    if (Array.isArray(state.diary)) {
      state.diary.push(`✨ MAJOR ARCANA FUSED: ${card.icon} ${card.name} (Rank I) — ${card.procDesc}`);
    }
    return { ok: true, card, rank: 1 };
  }

  function upgradeArcanaCard(state, cardId) {
    const ag = ensureArcanaState(state);
    const card = ARCANA_BY_ID[cardId];
    if (!card) return { ok: false, reason: 'Unknown Arcana card.' };
    const curRank = ag.cardRanks[cardId] || 0;
    if (curRank < 1) return { ok: false, reason: 'Awaken or fuse this card before evolving it.' };
    if (curRank >= 3) return { ok: false, reason: 'Already at Rank III (Mythic Foil)!' };
    const nextRank = curRank + 1;
    const costGold = card.tier === 'major' ? nextRank * 65 : nextRank * 35;
    const costEss = nextRank;
    const gold = state.gold || 0;
    if (gold < costGold) return { ok: false, reason: `Need ${costGold}g for Rank ${nextRank === 2 ? 'II' : 'III'}.` };
    const essHave = (state.essences && state.essences[card.element]) || 0;
    if (essHave < costEss) return { ok: false, reason: `Need ${costEss} ${card.element.toUpperCase()} Essences (have ${essHave}).` };
    state.gold = gold - costGold;
    state.essences[card.element] = essHave - costEss;
    ag.cardRanks[cardId] = nextRank;
    ag.totalUpgrades += 1;
    if (Array.isArray(state.diary)) {
      state.diary.push(`🃏 ARCANA EVOLUTION: ${card.icon} ${card.name} ascended to Rank ${nextRank === 2 ? 'II' : 'III'}!`);
    }
    return { ok: true, card, newRank: nextRank };
  }

  function equipArcanaSlot(state, slotIdx, cardId) {
    const ag = ensureArcanaState(state);
    const idx = slotIdx === 1 ? 1 : 0;
    if (cardId === null || cardId === '') {
      ag.activeDeck[idx] = null;
      return { ok: true, slotIdx: idx, cardId: null };
    }
    if (!ARCANA_BY_ID[cardId] || !(ag.cardRanks[cardId] >= 1)) {
      return { ok: false, reason: 'Unlock this card in the Grimoire before equipping it.' };
    }
    const other = idx === 0 ? 1 : 0;
    if (ag.activeDeck[other] === cardId) ag.activeDeck[other] = null;
    ag.activeDeck[idx] = cardId;
    return { ok: true, slotIdx: idx, cardId };
  }

  function getArcanaBonuses(state) {
    const ag = ensureArcanaState(state);
    const awakenedIds = Object.keys(ag.cardRanks).filter((id) => ARCANA_BY_ID[id] && ag.cardRanks[id] >= 1);
    const awakenedCount = awakenedIds.length;
    const majorCount = MAJOR_ARCANA.filter((c) => ag.cardRanks[c.id] >= 1).length;

    let atkBonus = 0;
    let defBonus = 0;
    let hpBonus = 0;
    let critBonus = 0;
    let stMultBonus = 0;
    let speedBonus = 0;
    let instBonus = 0;
    let hpRegen = 0;
    let orchardHealPct = 0;
    let bossDmgPct = 0;

    // 1. Active 2-Card Tarot Blessing Deck (scaled by Rank I/II/III)
    const activeCards = [];
    const procs = {};
    for (const cid of ag.activeDeck) {
      if (!cid || !ARCANA_BY_ID[cid] || !(ag.cardRanks[cid] >= 1)) continue;
      const card = ARCANA_BY_ID[cid];
      const rank = ag.cardRanks[cid];
      const mult = RANK_MULT[rank] || 1.0;
      activeCards.push({ id: card.id, name: card.name, icon: card.icon, color: card.color, tier: card.tier, rank, procId: card.procId || null });
      const b = card.bonuses || {};
      atkBonus += Math.round((b.atkBonus || 0) * mult);
      defBonus += Math.round((b.defBonus || 0) * mult);
      hpBonus += Math.round((b.hpBonus || 0) * mult);
      critBonus += Number(((b.critBonus || 0) * mult).toFixed(3));
      stMultBonus += Number(((b.stMultBonus || 0) * mult).toFixed(3));
      speedBonus += Number(((b.speedBonus || 0) * mult).toFixed(3));
      instBonus += Math.round((b.instBonus || 0) * mult);
      hpRegen += Number(((b.hpRegen || 0) * mult).toFixed(2));
      orchardHealPct += Math.round((b.orchardHealPct || 0) * mult);
      bossDmgPct += Math.round((b.bossDmgPct || 0) * mult);
      if (card.procId) procs[card.procId] = rank;
    }

    // 2. Permanent Tarot Album Milestones (highest total milestone + major_6 additive)
    let totalMs = null;
    for (const ms of ALBUM_MILESTONES.filter((m) => m.kind === 'total')) {
      if (awakenedCount >= ms.threshold) totalMs = ms;
    }
    const majorMs = majorCount >= 6 ? ALBUM_MILESTONES.find((m) => m.id === 'major_6') : null;
    for (const ms of [totalMs, majorMs].filter(Boolean)) {
      atkBonus += ms.bonusAtk || 0;
      hpBonus += ms.bonusHp || 0;
      critBonus += ms.bonusCrit || 0;
      stMultBonus += ms.bonusStMult || 0;
      bossDmgPct += ms.bonusBossDmgPct || 0;
    }

    return {
      awakenedCount,
      totalCards: ARCANA_CATALOG.length,
      majorCount,
      totalMajor: MAJOR_ARCANA.length,
      title: majorMs ? majorMs.title : (totalMs ? totalMs.title : 'Tarot Seeker'),
      activeCards,
      procs,
      atkBonus,
      defBonus,
      hpBonus,
      critBonus: Number(critBonus.toFixed(3)),
      stMultBonus: Number(stMultBonus.toFixed(3)),
      speedBonus: Number(speedBonus.toFixed(3)),
      instBonus,
      hpRegen: Number(hpRegen.toFixed(2)),
      orchardHealPct,
      bossDmgPct,
    };
  }

  function summarizeArcanaGrimoire(state) {
    const ag = ensureArcanaState(state);
    const bonuses = getArcanaBonuses(state);
    const mapCard = (c) => {
      const rank = ag.cardRanks[c.id] || 0;
      const eqIdx = ag.activeDeck.indexOf(c.id);
      const nextRank = rank >= 1 && rank < 3 ? rank + 1 : null;
      const upGold = nextRank ? (c.tier === 'major' ? nextRank * 65 : nextRank * 35) : 0;
      const upEss = nextRank || 0;
      const reqsMet = (c.requires || []).every((r) => ag.cardRanks[r] >= 1);
      return Object.assign({}, c, {
        rank,
        unlocked: rank >= 1,
        equippedSlot: eqIdx,
        nextRank,
        upGold,
        upEss,
        reqsMet,
      });
    };
    return {
      bonuses,
      activeDeck: ag.activeDeck.slice(),
      totalFusions: ag.totalFusions,
      totalUpgrades: ag.totalUpgrades,
      gold: (state && state.gold) || 0,
      essences: Object.assign({}, (state && state.essences) || {}),
      minorCards: CLASSIC_ARCANA.map(mapCard),
      majorCards: MAJOR_ARCANA.map(mapCard),
      milestones: ALBUM_MILESTONES.map((m) =>
        Object.assign({}, m, {
          unlocked: m.kind === 'major' ? bonuses.majorCount >= m.threshold : bonuses.awakenedCount >= m.threshold,
        })
      ),
    };
  }

  const api = {
    RANK_MULT,
    CLASSIC_ARCANA,
    MAJOR_ARCANA,
    ARCANA_CATALOG,
    ARCANA_BY_ID,
    ALBUM_MILESTONES,
    createDefaultArcanaState,
    ensureArcanaState,
    awakenMinorArcana,
    fuseMajorArcana,
    upgradeArcanaCard,
    equipArcanaSlot,
    getArcanaBonuses,
    summarizeArcanaGrimoire,
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.LOM = root.LOM || {};
    root.LOM.ArcanaGrimoire = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
