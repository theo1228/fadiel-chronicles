/**
 * Armor & Mantle Smithy — Legend of Mana Workshop Equipment Crafting.
 * - 3 Equipment Slots: Helm, Mail/Robe, Mantle/Cloak
 * - 6 Iconic Fa'Diel Armor Sets (18 Forgeable Pieces), each refinable ★1 -> ★2 -> ★3
 * - Dual-Path Forging & Tempering: Matching Inventory Material + Gold OR Spirit Coins
 * - 2-Piece & 3-Piece Set Bonuses + 6 Bespoke Live 2.5D Combat Traits (Briar Dash, Ember Thorns, Lunar Ward, Chrono Parry, Draconic Poise, Jumi Prism Shield)
 * - 3 Permanent Master Armorer Milestones + Interactive Hero Armor Paperdoll SVG + Build Loadouts & Save Schema v7 support
 */
(function (root) {
  'use strict';

  const MAX_STARS = 3;
  const SLOTS = [
    { id: 'helm',   label: 'Helm / Crown',  icon: '🪖' },
    { id: 'mail',   label: 'Mail / Robe',   icon: '🦺' },
    { id: 'mantle', label: 'Mantle / Cloak', icon: '🧣' },
  ];
  const SLOT_IDS = SLOTS.map((s) => s.id);

  const ARMOR_SETS = [
    {
      id: 'sylvan_mossweave',
      name: 'Sylvan Mossweave',
      icon: '🌿',
      color: '#40c057',
      accent: '#d3f9d8',
      tier: 1,
      materialId: 'moss_fiber',
      materialLabel: 'Moss Fiber',
      element: 'earth',
      baseGold: 75,
      baseCoins: 1,
      resistPct: 12,
      twoPieceDesc: '+6 DEF, +22 Max HP & +1.2 HP/s Regen',
      twoPieceBonuses: { defBonus: 6, hpBonus: 22, hpRegen: 1.2 },
      threePieceTraitId: 'briar_dash',
      threePieceTraitName: 'Briar Dash',
      threePieceDesc: 'Shadowstep/Dash restores +6 HP & grants +0.12s extra Dash invulnerability (+4 ATK).',
      threePieceBonuses: { atkBonus: 4 },
      pieces: {
        helm:   { name: 'Mossweave Hood',   def: 4, hp: 14 },
        mail:   { name: 'Mossweave Tunic',  def: 6, hp: 22 },
        mantle: { name: 'Sylvan Leafcloak', def: 5, hp: 16 },
      },
    },
    {
      id: 'cinderforged_plate',
      name: 'Cinderforged Plate',
      icon: '🔥',
      color: '#ff6b6b',
      accent: '#ffd8a8',
      tier: 2,
      materialId: 'cinder_shard',
      materialLabel: 'Cinder Shard',
      element: 'fire',
      baseGold: 110,
      baseCoins: 2,
      resistPct: 16,
      twoPieceDesc: '+9 DEF, +6 ATK & +16% Fire Resist',
      twoPieceBonuses: { defBonus: 9, atkBonus: 6 },
      threePieceTraitId: 'ember_thorns',
      threePieceTraitName: 'Ember Thorns',
      threePieceDesc: 'Blocking or taking a hit erupts an Ember Thorns blast (2.5s CD), burning nearby foes (+6 ATK).',
      threePieceBonuses: { atkBonus: 6 },
      pieces: {
        helm:   { name: 'Cinder Helm',      def: 6, hp: 18 },
        mail:   { name: 'Cinderforged Mail', def: 9, hp: 28 },
        mantle: { name: 'Ashen Mantle',     def: 7, hp: 20 },
      },
    },
    {
      id: 'moondew_vestments',
      name: 'Moondew Vestments',
      icon: '🌙',
      color: '#4dabf7',
      accent: '#d0ebff',
      tier: 2,
      materialId: 'moon_dew',
      materialLabel: 'Moon Dew',
      element: 'water',
      baseGold: 120,
      baseCoins: 2,
      resistPct: 18,
      twoPieceDesc: '+8 DEF, +10% ST Charge & +6 Music Power',
      twoPieceBonuses: { defBonus: 8, stMultBonus: 0.10, instBonus: 6 },
      threePieceTraitId: 'lunar_ward',
      threePieceTraitName: 'Lunar Ward',
      threePieceDesc: 'Taking damage or Perfect Parrying refunds +14 ST & trims active Spell cooldowns by 1.0s!',
      threePieceBonuses: { stMultBonus: 0.08, instBonus: 6 },
      pieces: {
        helm:   { name: 'Moondew Circlet',  def: 5, hp: 18 },
        mail:   { name: 'Moondew Robe',     def: 8, hp: 26 },
        mantle: { name: 'Silver Tide Shroud', def: 6, hp: 22 },
      },
    },
    {
      id: 'clockwork_aegis',
      name: 'Clockwork Aegis',
      icon: '⚙',
      color: '#20c997',
      accent: '#c3fae8',
      tier: 3,
      materialId: 'clockwork_gear',
      materialLabel: 'Clockwork Gear',
      element: 'wind',
      baseGold: 165,
      baseCoins: 2,
      resistPct: 20,
      twoPieceDesc: '+11 DEF, +0.06s Parry Window & +8% ST Charge',
      twoPieceBonuses: { defBonus: 11, parryBonus: 0.06, stMultBonus: 0.08 },
      threePieceTraitId: 'chrono_parry',
      threePieceTraitName: 'Chrono Parry',
      threePieceDesc: 'Perfect Parry unleashes a Clockwork Wind Shockwave that staggers & damages all nearby foes!',
      threePieceBonuses: { atkBonus: 7, parryBonus: 0.04 },
      pieces: {
        helm:   { name: 'Chrono Visor',     def: 8,  hp: 24 },
        mail:   { name: 'Gearwork Cuirass', def: 12, hp: 36 },
        mantle: { name: 'Turbine Cape',     def: 9,  hp: 26 },
      },
    },
    {
      id: 'dragonscale_battlegear',
      name: 'Dragonscale Battlegear',
      icon: '🐉',
      color: '#f59f00',
      accent: '#fff3bf',
      tier: 3,
      materialId: 'dragon_scale',
      materialLabel: 'Dragon Scale',
      element: 'fire',
      baseGold: 185,
      baseCoins: 3,
      resistPct: 22,
      twoPieceDesc: '+13 DEF, +38 Max HP & +8% Boss DMG',
      twoPieceBonuses: { defBonus: 13, hpBonus: 38, bossDmgPct: 8 },
      threePieceTraitId: 'draconic_poise',
      threePieceTraitName: 'Draconic Poise',
      threePieceDesc: 'Halves hitstun & knockback taken, adds +20% damage mitigation & +14% Boss DMG!',
      threePieceBonuses: { atkBonus: 9, bossDmgPct: 14 },
      pieces: {
        helm:   { name: 'Wyrmcrest Helm',     def: 9,  hp: 30 },
        mail:   { name: 'Dragonscale Plate',  def: 14, hp: 44 },
        mantle: { name: 'Drakeskin Mantle',   def: 10, hp: 32 },
      },
    },
    {
      id: 'astral_jumi_regalia',
      name: 'Astral Jumi Regalia',
      icon: '💎',
      color: '#ae3ec9',
      accent: '#f3d9fa',
      tier: 4,
      materialId: 'astral_gem',
      materialLabel: 'Astral Gem',
      element: 'light',
      baseGold: 240,
      baseCoins: 3,
      resistPct: 26,
      twoPieceDesc: '+15 DEF, +45 Max HP, +8 ATK & +10% Boss DMG',
      twoPieceBonuses: { defBonus: 15, hpBonus: 45, atkBonus: 8, bossDmgPct: 10 },
      threePieceTraitId: 'jumi_prism_shield',
      threePieceTraitName: 'Jumi Prism Shield',
      threePieceDesc: 'Begins every room with a 45-HP Prismatic Barrier that absorbs incoming hits & shatters in crystal light!',
      threePieceBonuses: { atkBonus: 10, hpBonus: 35, bossDmgPct: 12, prismShieldHp: 45 },
      pieces: {
        helm:   { name: 'Jumi Starlight Crown', def: 11, hp: 36 },
        mail:   { name: 'Astral Core Regalia',  def: 16, hp: 52 },
        mantle: { name: 'Prismatic Veil',       def: 12, hp: 40 },
      },
    },
  ];

  const SET_BY_ID = Object.fromEntries(ARMOR_SETS.map((s) => [s.id, s]));

  // Flat 18-piece catalog (`sylvan_mossweave:helm`, etc.)
  const PIECES = [];
  for (const set of ARMOR_SETS) {
    for (const slot of SLOTS) {
      const pDef = set.pieces[slot.id];
      PIECES.push({
        id: `${set.id}:${slot.id}`,
        setId: set.id,
        slot: slot.id,
        slotLabel: slot.label,
        slotIcon: slot.icon,
        name: pDef.name,
        icon: set.icon,
        color: set.color,
        element: set.element,
        materialId: set.materialId,
        materialLabel: set.materialLabel,
        tier: set.tier,
        baseDef: pDef.def,
        baseHp: pDef.hp,
        baseGold: set.baseGold,
        baseCoins: set.baseCoins,
        resistPct: set.resistPct,
      });
    }
  }
  const PIECE_BY_ID = Object.fromEntries(PIECES.map((p) => [p.id, p]));

  // 3 Master Armorer Milestones (applied only when at least 1 piece is forged so Lv.1 stays clean)
  const ARMORER_MILESTONES = [
    {
      id: 'armorer_apprentice',
      icon: '🔨',
      title: 'Hearth Armorer',
      desc: 'Forge 6 Armor Pieces -> Permanent +6 DEF & +25 Max HP.',
      check: (forgedCount) => forgedCount >= 6,
      bonuses: { defBonus: 6, hpBonus: 25 },
    },
    {
      id: 'armorer_master',
      icon: '🛡',
      title: 'Grand Forgemaster',
      desc: 'Forge 12 Armor Pieces (or Masterwork 4 to ★3) -> Permanent +10 DEF, +45 Max HP & +6 ATK.',
      check: (forgedCount, masterworkCount) => forgedCount >= 12 || masterworkCount >= 4,
      bonuses: { defBonus: 10, hpBonus: 45, atkBonus: 6 },
    },
    {
      id: 'armorer_legend',
      icon: '👑',
      title: 'Legend of the Mana Anvil',
      desc: 'Forge all 18 Pieces & Masterwork 6+ to ★3 -> Permanent +16 DEF, +70 Max HP, +12 ATK & +10% Boss DMG!',
      check: (forgedCount, masterworkCount) => forgedCount >= 18 && masterworkCount >= 6,
      bonuses: { defBonus: 16, hpBonus: 70, atkBonus: 12, bossDmgPct: 10 },
    },
  ];

  function createDefaultArmorSmithyState() {
    return {
      forged: {}, // { 'sylvan_mossweave:helm': 1 | 2 | 3 }
      equipped: { helm: null, mail: null, mantle: null },
      totalForges: 0,
    };
  }

  function ensureArmorSmithyState(state) {
    if (!state || typeof state !== 'object') return createDefaultArmorSmithyState();
    if (!state.armorSmithy || typeof state.armorSmithy !== 'object') {
      state.armorSmithy = createDefaultArmorSmithyState();
    }
    const as = state.armorSmithy;
    if (!as.forged || typeof as.forged !== 'object') as.forged = {};
    for (const k of Object.keys(as.forged)) {
      if (!PIECE_BY_ID[k]) delete as.forged[k];
      else {
        const st = Math.max(0, Math.min(MAX_STARS, Math.floor(Number(as.forged[k]) || 0)));
        if (st <= 0) delete as.forged[k];
        else as.forged[k] = st;
      }
    }
    if (!as.equipped || typeof as.equipped !== 'object') as.equipped = { helm: null, mail: null, mantle: null };
    for (const slot of SLOT_IDS) {
      const pid = as.equipped[slot] || null;
      if (!pid || !PIECE_BY_ID[pid] || PIECE_BY_ID[pid].slot !== slot || !((as.forged[pid] || 0) >= 1)) {
        as.equipped[slot] = null;
      }
    }
    if (typeof as.totalForges !== 'number' || !Number.isFinite(as.totalForges) || as.totalForges < 0) {
      as.totalForges = 0;
    }
    return as;
  }

  function getPieceStatsAtStar(piece, stars) {
    const s = Math.max(1, Math.min(MAX_STARS, Number(stars) || 1));
    const scale = s === 3 ? 1.75 : s === 2 ? 1.35 : 1.0;
    return {
      stars: s,
      def: Math.round(piece.baseDef * scale),
      hp: Math.round(piece.baseHp * scale),
      resistPct: Math.round(piece.resistPct * (s === 3 ? 1.4 : s === 2 ? 1.2 : 1.0)),
    };
  }

  function getForgeOrRefineCost(pieceId, currentStars) {
    const p = PIECE_BY_ID[pieceId];
    if (!p) return null;
    const s = Math.max(0, Math.min(MAX_STARS, Number(currentStars) || 0));
    if (s >= MAX_STARS) return null;
    const nextStars = s + 1;
    const mult = nextStars === 3 ? 2.0 : nextStars === 2 ? 1.4 : 1.0;
    return {
      nextStars,
      gold: Math.round(p.baseGold * mult),
      materialId: p.materialId,
      materialLabel: p.materialLabel,
      materialQty: nextStars, // 1 / 2 / 3 matching material
      coins: Math.max(1, p.baseCoins + (nextStars - 1)),
    };
  }

  function canForgeOrRefinePiece(state, pieceId) {
    const as = ensureArmorSmithyState(state);
    const p = PIECE_BY_ID[pieceId];
    if (!p) return { ok: false, reason: 'Unknown Armor Piece.' };
    const cur = as.forged[pieceId] || 0;
    const cost = getForgeOrRefineCost(pieceId, cur);
    if (!cost) return { ok: false, maxed: true, reason: `${p.name} is already ★3 Masterwork!` };
    const haveGold = state.gold || 0;
    const haveMat = (state.materials && state.materials[cost.materialId]) || 0;
    const haveCoins = state.spiritCoins || 0;
    const canPayMaterial = haveGold >= cost.gold && haveMat >= cost.materialQty;
    const canPayCoins = haveCoins >= cost.coins;
    if (!canPayMaterial && !canPayCoins) {
      return {
        ok: false,
        cost,
        canPayMaterial: false,
        canPayCoins: false,
        reason: `Need ${cost.materialQty} ${cost.materialLabel} + ${cost.gold}g OR ${cost.coins} Spirit Coin${cost.coins > 1 ? 's' : ''}.`,
      };
    }
    return { ok: true, piece: p, curStars: cur, cost, canPayMaterial, canPayCoins };
  }

  function forgeOrRefineArmorPiece(state, pieceId, payWith = 'auto') {
    const as = ensureArmorSmithyState(state);
    const chk = canForgeOrRefinePiece(state, pieceId);
    if (!chk.ok) return chk;
    const { piece, cost } = chk;
    let mode = payWith;
    if (mode !== 'material' && mode !== 'coins') {
      mode = chk.canPayMaterial ? 'material' : 'coins';
    }
    if (mode === 'material') {
      if (!chk.canPayMaterial) return { ok: false, reason: `Need ${cost.materialQty} ${cost.materialLabel} + ${cost.gold}g.` };
      state.gold = Math.max(0, (state.gold || 0) - cost.gold);
      if (!state.materials) state.materials = {};
      state.materials[cost.materialId] = Math.max(0, (state.materials[cost.materialId] || 0) - cost.materialQty);
    } else {
      if (!chk.canPayCoins) return { ok: false, reason: `Need ${cost.coins} Spirit Coins.` };
      state.spiritCoins = Math.max(0, (state.spiritCoins || 0) - cost.coins);
    }
    as.forged[pieceId] = cost.nextStars;
    as.totalForges = (as.totalForges || 0) + 1;
    // Auto-equip into empty slot when forging a brand-new piece!
    if (cost.nextStars === 1 && !as.equipped[piece.slot]) {
      as.equipped[piece.slot] = pieceId;
    }
    if (Array.isArray(state.diary)) {
      state.diary.push(`🛡 ${cost.nextStars === 1 ? 'Forged' : 'Refined'} ${piece.icon} ${piece.name} (★${cost.nextStars})!`);
    }
    return { ok: true, piece, stars: cost.nextStars, paidWith: mode };
  }

  function equipArmorPiece(state, slot, pieceId) {
    const as = ensureArmorSmithyState(state);
    if (!SLOT_IDS.includes(slot)) return { ok: false, reason: 'Invalid Armor slot.' };
    if (!pieceId) {
      as.equipped[slot] = null;
      return { ok: true, slot, piece: null };
    }
    const p = PIECE_BY_ID[pieceId];
    if (!p || p.slot !== slot) return { ok: false, reason: 'Piece does not fit that slot.' };
    if (!((as.forged[pieceId] || 0) >= 1)) return { ok: false, reason: `Forge ${p.name} before equipping it!` };
    as.equipped[slot] = pieceId;
    return { ok: true, slot, piece: p };
  }

  function equipFullArmorSet(state, setId) {
    const as = ensureArmorSmithyState(state);
    const set = SET_BY_ID[setId];
    if (!set) return { ok: false, reason: 'Unknown Armor Set.' };
    let equippedCount = 0;
    for (const slot of SLOT_IDS) {
      const pid = `${setId}:${slot}`;
      if ((as.forged[pid] || 0) >= 1) {
        as.equipped[slot] = pid;
        equippedCount++;
      }
    }
    if (equippedCount === 0) return { ok: false, reason: `Forge at least one piece of ${set.name} first!` };
    return { ok: true, set, equippedCount };
  }

  function getArmorSmithyBonuses(state) {
    const as = ensureArmorSmithyState(state);
    const forgedCount = Object.keys(as.forged).length;
    const masterworkCount = Object.values(as.forged).filter((s) => s >= MAX_STARS).length;

    const equippedPieces = {};
    const setCounts = {};
    const out = {
      forgedCount,
      masterworkCount,
      totalPieces: PIECES.length,
      equippedPieces,
      defBonus: 0,
      hpBonus: 0,
      atkBonus: 0,
      instBonus: 0,
      stMultBonus: 0,
      parryBonus: 0,
      hpRegen: 0,
      bossDmgPct: 0,
      prismShieldHp: 0,
      elementResistances: {},
      activeSetBonuses: [], // { set, count, twoPieceActive, threePieceActive }
      activeThreePieceSet: null,
      activeTraitId: null,
      activeTraitName: null,
    };

    for (const slot of SLOT_IDS) {
      const pid = as.equipped[slot];
      if (!pid || !PIECE_BY_ID[pid] || !((as.forged[pid] || 0) >= 1)) {
        equippedPieces[slot] = null;
        continue;
      }
      const p = PIECE_BY_ID[pid];
      const st = getPieceStatsAtStar(p, as.forged[pid]);
      equippedPieces[slot] = { ...p, ...st };
      out.defBonus += st.def;
      out.hpBonus += st.hp;
      out.elementResistances[p.element] = Math.min(50, (out.elementResistances[p.element] || 0) + Math.round(st.resistPct * 0.45));
      setCounts[p.setId] = (setCounts[p.setId] || 0) + 1;
    }

    const applyBonusBag = (bag) => {
      if (!bag) return;
      if (bag.defBonus) out.defBonus += bag.defBonus;
      if (bag.hpBonus) out.hpBonus += bag.hpBonus;
      if (bag.atkBonus) out.atkBonus += bag.atkBonus;
      if (bag.instBonus) out.instBonus += bag.instBonus;
      if (bag.stMultBonus) out.stMultBonus += bag.stMultBonus;
      if (bag.parryBonus) out.parryBonus += bag.parryBonus;
      if (bag.hpRegen) out.hpRegen += bag.hpRegen;
      if (bag.bossDmgPct) out.bossDmgPct += bag.bossDmgPct;
      if (bag.prismShieldHp) out.prismShieldHp += bag.prismShieldHp;
    };

    for (const [setId, count] of Object.entries(setCounts)) {
      const set = SET_BY_ID[setId];
      if (!set || count < 2) continue;
      const twoPieceActive = count >= 2;
      const threePieceActive = count >= 3;
      if (twoPieceActive) applyBonusBag(set.twoPieceBonuses);
      if (threePieceActive) {
        applyBonusBag(set.threePieceBonuses);
        out.activeThreePieceSet = set;
        out.activeTraitId = set.threePieceTraitId;
        out.activeTraitName = set.threePieceTraitName;
        // Scale Jumi Prism Shield with average piece star rating (45 / 58 / 72 HP!)
        if (set.threePieceTraitId === 'jumi_prism_shield') {
          const avgStars = SLOT_IDS.reduce((acc, sl) => acc + ((equippedPieces[sl] && equippedPieces[sl].stars) || 1), 0) / 3;
          out.prismShieldHp = Math.round(45 * (1 + (avgStars - 1) * 0.3));
        }
      }
      out.activeSetBonuses.push({ set, count, twoPieceActive, threePieceActive });
    }

    if (forgedCount > 0) {
      for (const ms of ARMORER_MILESTONES) {
        if (ms.check(forgedCount, masterworkCount)) {
          applyBonusBag(ms.bonuses);
        }
      }
    }

    out.stMultBonus = Number(out.stMultBonus.toFixed(3));
    out.hpRegen = Number(out.hpRegen.toFixed(2));
    out.parryBonus = Number(out.parryBonus.toFixed(3));
    return out;
  }

  function summarizeArmorSmithy(state) {
    const as = ensureArmorSmithyState(state);
    const bonuses = getArmorSmithyBonuses(state);
    const sets = ARMOR_SETS.map((set) => {
      const pieces = SLOTS.map((sl) => {
        const pid = `${set.id}:${sl.id}`;
        const p = PIECE_BY_ID[pid];
        const stars = as.forged[pid] || 0;
        const stats = getPieceStatsAtStar(p, Math.max(1, stars));
        const chk = canForgeOrRefinePiece(state, pid);
        return {
          ...p,
          stars,
          forged: stars >= 1,
          masterwork: stars >= MAX_STARS,
          equipped: as.equipped[sl.id] === pid,
          stats,
          canForgeOrRefine: Boolean(chk.ok),
          canPayMaterial: Boolean(chk.canPayMaterial),
          canPayCoins: Boolean(chk.canPayCoins),
          nextCost: chk.cost || null,
          lockReason: chk.reason || '',
        };
      });
      const forgedInSet = pieces.filter((p) => p.forged).length;
      const equippedInSet = pieces.filter((p) => p.equipped).length;
      return { ...set, pieces, forgedInSet, equippedInSet };
    });

    const forgeableCount = sets.reduce((acc, s) => acc + s.pieces.filter((p) => p.canForgeOrRefine).length, 0);
    return {
      bonuses,
      sets,
      equipped: Object.assign({}, as.equipped),
      totalForges: as.totalForges || 0,
      forgeableCount,
      badgeCount: forgeableCount,
      milestones: ARMORER_MILESTONES.map((m) => ({
        ...m,
        unlocked: m.check(bonuses.forgedCount, bonuses.masterworkCount),
      })),
    };
  }

  function buildArmorPaperdollSvg(state) {
    const sum = summarizeArmorSmithy(state);
    const eq = sum.bonuses.equippedPieces;
    const helm = eq.helm;
    const mail = eq.mail;
    const mantle = eq.mantle;
    const set3 = sum.bonuses.activeThreePieceSet;
    const auraColor = set3 ? set3.color : (mail ? mail.color : helm ? helm.color : '#d5bd8a');

    const slotBadge = (x, y, piece, slotLbl, slotId) => `
      <g data-armor-slot="${slotId}" style="cursor:pointer;">
        <rect x="${x}" y="${y}" width="118" height="44" rx="9" fill="${piece ? '#fffdf6' : '#f1e7d2'}" stroke="${piece ? piece.color : '#c2ae89'}" stroke-width="${piece ? 2.4 : 1.4}" />
        <text x="${x + 8}" y="${y + 15}" font-size="8" font-weight="bold" fill="#7a654a">${slotLbl}</text>
        <text x="${x + 8}" y="${y + 29}" font-size="9.5" font-weight="bold" fill="#2d2018">${piece ? `${piece.icon} ${piece.name.slice(0, 14)}` : 'Empty Slot'}</text>
        <text x="${x + 8}" y="${y + 39}" font-size="7.5" fill="${piece ? '#b45309' : '#8a7962'}">${piece ? `${'★'.repeat(piece.stars)} · +${piece.def} DEF +${piece.hp} HP` : 'Forge & Equip'}</text>
      </g>
    `;

    return `
      <svg viewBox="0 0 360 226" width="100%" style="max-width:360px;display:block;margin:0 auto;background:radial-gradient(circle at 32% 52%,rgba(255,248,225,0.96),rgba(235,222,190,0.94));border:2px solid #d5bd8a;border-radius:12px;">
        <!-- Hero Armor Silhouette -->
        <ellipse cx="114" cy="186" rx="54" ry="14" fill="rgba(42,31,24,0.16)" />
        ${set3 ? `<circle cx="114" cy="112" r="76" fill="none" stroke="${auraColor}" stroke-width="3" stroke-dasharray="6 4" opacity="0.72" />` : ''}
        <!-- Mantle / Cloak behind torso -->
        <path d="M 80 78 L 148 78 L 160 176 L 68 176 Z" fill="${mantle ? mantle.color : '#cbb896'}" opacity="${mantle ? 0.72 : 0.35}" stroke="#3d2c1e" stroke-width="1.8" />
        <!-- Mail / Armor Torso -->
        <rect x="86" y="82" width="56" height="68" rx="14" fill="${mail ? mail.color : '#e2d2b5'}" stroke="#3d2c1e" stroke-width="2" />
        <line x1="114" y1="84" x2="114" y2="148" stroke="rgba(255,255,255,0.45)" stroke-width="2" />
        <!-- Helm / Head -->
        <circle cx="114" cy="54" r="23" fill="${helm ? helm.color : '#e8dcc4'}" stroke="#3d2c1e" stroke-width="2" />
        <text x="114" y="61" font-size="16" text-anchor="middle">${helm ? helm.icon : '🪖'}</text>
        <text x="114" y="122" font-size="18" text-anchor="middle">${mail ? mail.icon : '🦺'}</text>
        <!-- Boots -->
        <rect x="92" y="152" width="16" height="28" rx="6" fill="#5c4033" />
        <rect x="120" y="152" width="16" height="28" rx="6" fill="#5c4033" />
        <!-- Set Status Pill -->
        <rect x="34" y="196" width="160" height="20" rx="8" fill="rgba(42,31,24,0.86)" stroke="${auraColor}" stroke-width="1.4" />
        <text x="114" y="209.5" font-size="8.4" font-weight="bold" fill="#ffe8a3" text-anchor="middle">${set3 ? `★ 3PC: ${set3.threePieceTraitName.toUpperCase()}` : `FORGED ${sum.bonuses.forgedCount}/18 · +${sum.bonuses.defBonus} DEF`}</text>
        <!-- 3 Slot Cards on Right -->
        ${slotBadge(228, 22, helm, 'HELM / CROWN', 'helm')}
        ${slotBadge(228, 86, mail, 'MAIL / ROBE', 'mail')}
        ${slotBadge(228, 150, mantle, 'MANTLE / CLOAK', 'mantle')}
        <line x1="138" y1="54" x2="228" y2="44" stroke="${helm ? helm.color : '#b8a586'}" stroke-width="1.4" stroke-dasharray="3 3" />
        <line x1="142" y1="112" x2="228" y2="108" stroke="${mail ? mail.color : '#b8a586'}" stroke-width="1.4" stroke-dasharray="3 3" />
        <line x1="154" y1="158" x2="228" y2="172" stroke="${mantle ? mantle.color : '#b8a586'}" stroke-width="1.4" stroke-dasharray="3 3" />
      </svg>
    `;
  }

  const api = {
    MAX_STARS,
    SLOTS,
    SLOT_IDS,
    ARMOR_SETS,
    SET_BY_ID,
    PIECES,
    PIECE_BY_ID,
    ARMORER_MILESTONES,
    createDefaultArmorSmithyState,
    ensureArmorSmithyState,
    getPieceStatsAtStar,
    getForgeOrRefineCost,
    canForgeOrRefinePiece,
    forgeOrRefineArmorPiece,
    equipArmorPiece,
    equipFullArmorSet,
    getArmorSmithyBonuses,
    summarizeArmorSmithy,
    buildArmorPaperdollSvg,
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.LOM = root.LOM || {};
    root.LOM.ArmorSmithy = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
