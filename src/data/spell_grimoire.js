/**
 * Elemental Spellweaving & 8-Spirit Combat Grimoire.
 * - 8 Active Mana Spirit Spells (Wisp, Shade, Dryad, Aura, Sala, Gnome, Jinn, Undine), upgradable Rank I -> III
 * - 2 Active Combat Spell Slots (Slot A: [6] / LB+X · Slot B: [7] / LB+Y)
 * - Spellweave Combo Resonance: Chaining two distinct spells within 4s grants +25% Spell Power (+40% for Astral Nemesis!)
 * - Hero Class Synergies: Lumina Sage & Mana Sovereign grant -25% ST Cost & +20% Spell Power
 * - 3 Archmage Mastery Milestones + Interactive 8-Spirit Spellwheel SVG + Build Loadouts & Save Schema v7 support
 */
(function (root) {
  'use strict';

  const MAX_RANK = 3;
  const MAX_SLOTS = 2;
  const SPELLWEAVE_WINDOW_SEC = 4.0;

  const SPELLS = [
    {
      id: 'wisp_solar_lance',
      spiritId: 'wisp',
      element: 'light',
      name: 'Solar Lance',
      icon: '☀',
      color: '#ffe066',
      accent: '#fff9db',
      stCost: 20,
      cooldown: 6.5,
      baseMult: 1.85,
      vfxKind: 'solar_beam',
      role: 'Piercing Lane Beam · Stagger',
      desc: 'Fires a piercing beam of Wisp radiance across the lane, damaging & staggering all foes in front of you.',
      unlockDefault: true,
    },
    {
      id: 'shade_eclipse_vortex',
      spiritId: 'shade',
      element: 'dark',
      name: 'Eclipse Vortex',
      icon: '🌑',
      color: '#b197fc',
      accent: '#e5dbff',
      stCost: 25,
      cooldown: 8.0,
      baseMult: 2.05,
      vfxKind: 'eclipse_vortex',
      role: 'Gravity Pull · Dark Burst',
      desc: 'Conjures a Shade gravity well that pulls enemies together and crushes them in twilight energy.',
      unlockDefault: false,
    },
    {
      id: 'dryad_mana_bloom',
      spiritId: 'dryad',
      element: 'earth',
      name: 'Mana Bloom',
      icon: '🌿',
      color: '#69db7c',
      accent: '#d3f9d8',
      stCost: 22,
      cooldown: 8.5,
      baseMult: 1.45,
      healBase: 26,
      vfxKind: 'mana_bloom',
      role: 'Heal Aura · Vine Eruption',
      desc: 'Blooms a Dryad sanctuary grove that restores Hero HP (+26/+36/+48) and lashes nearby foes with vines.',
      unlockDefault: false,
    },
    {
      id: 'aura_golden_aegis',
      spiritId: 'aura',
      element: 'light',
      name: 'Golden Aegis',
      icon: '🛡',
      color: '#fcc419',
      accent: '#fff3bf',
      stCost: 24,
      cooldown: 9.5,
      baseMult: 1.55,
      invulnSec: 2.0,
      vfxKind: 'golden_aegis',
      role: 'Barrier Dome · Shockwave',
      desc: 'Surrounds you in Aura’s golden dome (brief invulnerability) and blasts nearby foes with a stagger wave.',
      unlockDefault: false,
    },
    {
      id: 'sala_crimson_meteor',
      spiritId: 'sala',
      element: 'fire',
      name: 'Crimson Meteor',
      icon: '🔥',
      color: '#ff6b6b',
      accent: '#ffd8a8',
      stCost: 28,
      cooldown: 8.5,
      baseMult: 2.35,
      vfxKind: 'crimson_meteor',
      role: 'Boss Nuke · Burn Primer',
      desc: 'Calls down Sala’s molten star onto your nearest foe, inflicting Burn & priming Thermal Shatter!',
      unlockDefault: false,
    },
    {
      id: 'gnome_terra_fissure',
      spiritId: 'gnome',
      element: 'earth',
      name: 'Terra Fissure',
      icon: '🪨',
      color: '#d4a373',
      accent: '#f3d5b5',
      stCost: 25,
      cooldown: 8.0,
      baseMult: 2.0,
      vfxKind: 'terra_fissure',
      role: 'Guard-Break · Heavy Stagger',
      desc: 'Splits the earth with Gnome’s stone pillars, shattering enemy guards, cracked walls & Boss stagger bars!',
      unlockDefault: false,
    },
    {
      id: 'jinn_tempest_cyclone',
      spiritId: 'jinn',
      element: 'wind',
      name: 'Tempest Cyclone',
      icon: '🌪',
      color: '#72efdd',
      accent: '#c5f6fa',
      stCost: 22,
      cooldown: 7.0,
      baseMult: 1.8,
      vfxKind: 'tempest_cyclone',
      role: 'Air-Launch · Wind Blades',
      desc: 'Summons Jinn’s howling vortex to launch enemies aloft for Air Juggles and slice with wind arcs!',
      unlockDefault: false,
    },
    {
      id: 'undine_tidal_surge',
      spiritId: 'undine',
      element: 'water',
      name: 'Tidal Surge',
      icon: '🌊',
      color: '#4dabf7',
      accent: '#d0ebff',
      stCost: 24,
      cooldown: 7.5,
      baseMult: 1.9,
      vfxKind: 'tidal_surge',
      role: 'Full-Lane Wave · Chill',
      desc: 'Sweeps Undine’s azure wave across the arena, chilling enemies and detonating Thermal Shatter!',
      unlockDefault: false,
    },
  ];

  const SPELL_BY_ID = Object.fromEntries(SPELLS.map((s) => [s.id, s]));

  const SPELLWEAVE_PAIRS = [
    { a: 'wisp_solar_lance', b: 'shade_eclipse_vortex', name: 'Twilight Supernova', icon: '🌗', color: '#e599f7', desc: 'Light + Dark convergence dealing amplified radiant-void burst!' },
    { a: 'sala_crimson_meteor', b: 'undine_tidal_surge', name: 'Thermal Cataclysm', icon: '💥', color: '#ff922b', desc: 'Fire + Water steam detonation shattering enemy defenses!' },
    { a: 'jinn_tempest_cyclone', b: 'undine_tidal_surge', name: 'Maelstrom Conduct', icon: '⚡', color: '#66d9e8', desc: 'Wind + Water tempest sweeping the battlefield in lightning!' },
    { a: 'dryad_mana_bloom', b: 'gnome_terra_fissure', name: 'World-Tree Tremor', icon: '🌳', color: '#8ce99a', desc: 'Living roots erupting through stone fissures with heavy stagger!' },
    { a: 'wisp_solar_lance', b: 'aura_golden_aegis', name: 'Astral Cathedral', icon: '✨', color: '#ffe066', desc: 'Sanctified golden resonance restoring extra ST & barrier power!' },
    { a: 'sala_crimson_meteor', b: 'jinn_tempest_cyclone', name: 'Inferno Cyclone', icon: '🔥', color: '#ffa94d', desc: 'Firestorm vortex whipping embers across airborne foes!' },
  ];

  const ARCHMAGE_MILESTONES = [
    {
      id: 'archmage_apprentice',
      icon: '✨',
      title: 'Spellweaver Apprentice',
      desc: 'Unlock 3 Mana Spirit Spells -> Permanent +3 Music Power & +5% ST Charge.',
      check: (unlockedCount) => unlockedCount >= 3,
      bonuses: { instBonus: 3, stMultBonus: 0.05 },
    },
    {
      id: 'archmage_adept',
      icon: '🔮',
      title: 'Elemental Magus',
      desc: 'Unlock 6 Spirit Spells (or Master 3 to Rank III) -> Permanent +5 ATK, +8 Music Power, +10% ST Charge & +15 Max HP.',
      check: (unlockedCount, masteredCount) => unlockedCount >= 6 || masteredCount >= 3,
      bonuses: { atkBonus: 5, instBonus: 8, stMultBonus: 0.10, hpBonus: 15 },
    },
    {
      id: 'archmage_sovereign',
      icon: '🌟',
      title: 'Grand Archmage of Fa’Diel',
      desc: 'Unlock all 8 Spirit Spells & Master 4+ to Rank III -> Permanent +10 ATK, +16 Music Power, +15% ST Charge, +35 Max HP & +12% Boss DMG!',
      check: (unlockedCount, masteredCount) => unlockedCount >= 8 && masteredCount >= 4,
      bonuses: { atkBonus: 10, instBonus: 16, stMultBonus: 0.15, hpBonus: 35, bossDmgPct: 12 },
    },
  ];

  function createDefaultSpellGrimoireState() {
    return {
      ranks: { wisp_solar_lance: 1 },
      equippedSlots: ['wisp_solar_lance', null],
      totalCasts: 0,
      totalSpellweaves: 0,
    };
  }

  function ensureSpellGrimoireState(state) {
    if (!state || typeof state !== 'object') return createDefaultSpellGrimoireState();
    const def = createDefaultSpellGrimoireState();
    if (!state.spellGrimoire || typeof state.spellGrimoire !== 'object') {
      state.spellGrimoire = def;
      return state.spellGrimoire;
    }
    const sg = state.spellGrimoire;
    if (!sg.ranks || typeof sg.ranks !== 'object') sg.ranks = { wisp_solar_lance: 1 };
    if (!(sg.ranks.wisp_solar_lance >= 1)) sg.ranks.wisp_solar_lance = 1;
    for (const k of Object.keys(sg.ranks)) {
      if (!SPELL_BY_ID[k]) {
        delete sg.ranks[k];
      } else {
        sg.ranks[k] = Math.max(0, Math.min(MAX_RANK, Math.floor(Number(sg.ranks[k]) || 0)));
      }
    }
    if (!Array.isArray(sg.equippedSlots)) sg.equippedSlots = ['wisp_solar_lance', null];
    sg.equippedSlots = [0, 1].map((i) => {
      const sid = sg.equippedSlots[i] || null;
      return sid && SPELL_BY_ID[sid] && (sg.ranks[sid] || 0) >= 1 ? sid : null;
    });
    if (sg.equippedSlots[0] && sg.equippedSlots[0] === sg.equippedSlots[1]) {
      sg.equippedSlots[1] = null;
    }
    if (!sg.equippedSlots[0] && !sg.equippedSlots[1]) {
      sg.equippedSlots[0] = 'wisp_solar_lance';
    }
    if (typeof sg.totalCasts !== 'number' || !Number.isFinite(sg.totalCasts) || sg.totalCasts < 0) sg.totalCasts = 0;
    if (typeof sg.totalSpellweaves !== 'number' || !Number.isFinite(sg.totalSpellweaves) || sg.totalSpellweaves < 0) sg.totalSpellweaves = 0;
    return sg;
  }

  function getUpgradeCost(currentRank) {
    const r = Math.max(0, Math.min(MAX_RANK, Number(currentRank) || 0));
    if (r >= MAX_RANK) return null;
    if (r === 0) return { nextRank: 1, essences: 1, gold: 80, coins: 1 };
    if (r === 1) return { nextRank: 2, essences: 2, gold: 140, coins: 2 };
    return { nextRank: 3, essences: 3, gold: 240, coins: 3 };
  }

  function canUpgradeSpell(state, spellId) {
    const sg = ensureSpellGrimoireState(state);
    const sp = SPELL_BY_ID[spellId];
    if (!sp) return { ok: false, reason: 'Unknown Spirit Spell.' };
    const curRank = sg.ranks[spellId] || 0;
    const cost = getUpgradeCost(curRank);
    if (!cost) return { ok: false, maxed: true, reason: `${sp.name} is already Rank III (MAX)!` };
    const haveEss = (state.spiritEssences && state.spiritEssences[sp.spiritId]) || 0;
    const haveGold = state.gold || 0;
    const haveCoins = state.spiritCoins || 0;
    const canPayEssence = haveEss >= cost.essences && haveGold >= cost.gold;
    const canPayCoins = haveCoins >= cost.coins;
    if (!canPayEssence && !canPayCoins) {
      return {
        ok: false,
        cost,
        canPayEssence: false,
        canPayCoins: false,
        reason: `Need ${cost.essences} ${sp.spiritId} Essence + ${cost.gold}g OR ${cost.coins} Spirit Coin${cost.coins > 1 ? 's' : ''}.`,
      };
    }
    return { ok: true, sp, curRank, cost, canPayEssence, canPayCoins };
  }

  function upgradeOrUnlockSpell(state, spellId, payWith = 'auto') {
    const sg = ensureSpellGrimoireState(state);
    const chk = canUpgradeSpell(state, spellId);
    if (!chk.ok) return chk;
    const { sp, cost } = chk;
    let mode = payWith;
    if (mode !== 'essence' && mode !== 'coins') {
      mode = chk.canPayEssence ? 'essence' : 'coins';
    }
    if (mode === 'essence') {
      if (!chk.canPayEssence) return { ok: false, reason: `Need ${cost.essences} ${sp.spiritId} Essence + ${cost.gold}g.` };
      if (!state.spiritEssences) state.spiritEssences = {};
      state.spiritEssences[sp.spiritId] = Math.max(0, (state.spiritEssences[sp.spiritId] || 0) - cost.essences);
      state.gold = Math.max(0, (state.gold || 0) - cost.gold);
    } else {
      if (!chk.canPayCoins) return { ok: false, reason: `Need ${cost.coins} Spirit Coin${cost.coins > 1 ? 's' : ''}.` };
      state.spiritCoins = Math.max(0, (state.spiritCoins || 0) - cost.coins);
    }
    sg.ranks[spellId] = cost.nextRank;
    // Auto-bind into empty Slot B when unlocking your 2nd spell!
    if (cost.nextRank === 1 && !sg.equippedSlots[1] && sg.equippedSlots[0] !== spellId) {
      sg.equippedSlots[1] = spellId;
    }
    if (Array.isArray(state.diary)) {
      state.diary.push(`🔮 ${cost.nextRank === 1 ? 'Learned' : 'Upgraded'} Spirit Spell: ${sp.icon} ${sp.name} Rank ${cost.nextRank}/3!`);
    }
    return { ok: true, spell: sp, rank: cost.nextRank, paidWith: mode };
  }

  function bindSpellSlot(state, slotIdx, spellId) {
    const sg = ensureSpellGrimoireState(state);
    const idx = Number(slotIdx);
    if (idx !== 0 && idx !== 1) return { ok: false, reason: 'Invalid Spell Slot (0 or 1).' };
    if (!spellId) {
      sg.equippedSlots[idx] = null;
      return { ok: true, slotIdx: idx, spell: null };
    }
    const sp = SPELL_BY_ID[spellId];
    if (!sp) return { ok: false, reason: 'Unknown Spirit Spell.' };
    if (!((sg.ranks[spellId] || 0) >= 1)) {
      return { ok: false, reason: `Unlock ${sp.name} before binding it!` };
    }
    const other = idx === 0 ? 1 : 0;
    if (sg.equippedSlots[other] === spellId) {
      sg.equippedSlots[other] = null;
    }
    sg.equippedSlots[idx] = spellId;
    return { ok: true, slotIdx: idx, spell: sp };
  }

  function findSpellweavePair(spellIdA, spellIdB) {
    if (!spellIdA || !spellIdB || spellIdA === spellIdB) return null;
    const named = SPELLWEAVE_PAIRS.find(
      (p) => (p.a === spellIdA && p.b === spellIdB) || (p.a === spellIdB && p.b === spellIdA)
    );
    if (named) return named;
    return { a: spellIdA, b: spellIdB, name: 'Elemental Spellweave', icon: '✨', color: '#ffe066', desc: 'Chained Mana Spirit resonance!' };
  }

  function getSpellStatsAtRank(spell, rank, classId = null) {
    const r = Math.max(1, Math.min(MAX_RANK, Number(rank) || 1));
    const isLightCaster = classId === 'lumina_sage' || classId === 'mana_sovereign';
    const isAstralNemesis = classId === 'astral_nemesis';
    const rankPowerScale = r === 3 ? 1.75 : r === 2 ? 1.35 : 1.0;
    const classPowerScale = isLightCaster ? 1.20 : isAstralNemesis ? 1.15 : 1.0;
    const stCost = Math.max(10, Math.round(spell.stCost * (isLightCaster ? 0.75 : 1.0)));
    const cooldown = Number(Math.max(3.5, spell.cooldown - (r - 1) * 0.7).toFixed(1));
    const powerMult = Number((spell.baseMult * rankPowerScale * classPowerScale).toFixed(2));
    const healAmt = spell.healBase ? Math.round((spell.healBase + (r - 1) * 11) * (isLightCaster ? 1.2 : 1.0)) : 0;
    const invulnSec = spell.invulnSec ? Number((spell.invulnSec + (r - 1) * 0.8).toFixed(1)) : 0;
    const spellweaveMult = isAstralNemesis ? 1.40 : 1.25;
    return { rank: r, stCost, cooldown, powerMult, healAmt, invulnSec, spellweaveMult };
  }

  function getSpellGrimoireBonuses(state) {
    const sg = ensureSpellGrimoireState(state);
    const activeClassId = (state && state.heroClasses && state.heroClasses.activeClassId) || null;
    const unlockedCount = SPELLS.filter((s) => (sg.ranks[s.id] || 0) >= 1).length;
    const masteredCount = SPELLS.filter((s) => (sg.ranks[s.id] || 0) >= MAX_RANK).length;
    const out = {
      unlockedCount,
      masteredCount,
      totalSpells: SPELLS.length,
      activeClassId,
      atkBonus: 0,
      hpBonus: 0,
      instBonus: 0,
      stMultBonus: 0,
      bossDmgPct: 0,
      equipped: sg.equippedSlots.map((sid) => {
        if (!sid || !SPELL_BY_ID[sid] || !((sg.ranks[sid] || 0) >= 1)) return null;
        const sp = SPELL_BY_ID[sid];
        const calc = getSpellStatsAtRank(sp, sg.ranks[sid], activeClassId);
        return { ...sp, ...calc };
      }),
    };
    for (const ms of ARCHMAGE_MILESTONES) {
      if (ms.check(unlockedCount, masteredCount)) {
        const b = ms.bonuses || {};
        if (b.atkBonus) out.atkBonus += b.atkBonus;
        if (b.hpBonus) out.hpBonus += b.hpBonus;
        if (b.instBonus) out.instBonus += b.instBonus;
        if (b.stMultBonus) out.stMultBonus += b.stMultBonus;
        if (b.bossDmgPct) out.bossDmgPct += b.bossDmgPct;
      }
    }
    return out;
  }

  function summarizeSpellGrimoire(state) {
    const sg = ensureSpellGrimoireState(state);
    const bonuses = getSpellGrimoireBonuses(state);
    const spells = SPELLS.map((sp) => {
      const rank = sg.ranks[sp.id] || 0;
      const calc = getSpellStatsAtRank(sp, Math.max(1, rank), bonuses.activeClassId);
      const chk = canUpgradeSpell(state, sp.id);
      const slotIndex = sg.equippedSlots.indexOf(sp.id);
      return {
        ...sp,
        rank,
        unlocked: rank >= 1,
        mastered: rank >= MAX_RANK,
        slotIndex,
        computed: calc,
        canUpgrade: Boolean(chk.ok),
        canPayEssence: Boolean(chk.canPayEssence),
        canPayCoins: Boolean(chk.canPayCoins),
        nextCost: chk.cost || null,
        lockReason: chk.reason || '',
      };
    });
    const upgradeableCount = spells.filter((s) => s.canUpgrade).length;
    const emptySlot2Available = !sg.equippedSlots[1] && bonuses.unlockedCount >= 2;
    return {
      bonuses,
      spells,
      equippedSlots: sg.equippedSlots.slice(),
      totalCasts: sg.totalCasts || 0,
      totalSpellweaves: sg.totalSpellweaves || 0,
      upgradeableCount,
      badgeCount: upgradeableCount + (emptySlot2Available ? 1 : 0),
      milestones: ARCHMAGE_MILESTONES.map((ms) => ({
        ...ms,
        unlocked: ms.check(bonuses.unlockedCount, bonuses.masteredCount),
      })),
    };
  }

  function buildSpellwheelSvg(state, selectedSpellId) {
    const sum = summarizeSpellGrimoire(state);
    const selId = selectedSpellId && SPELL_BY_ID[selectedSpellId] ? selectedSpellId : (sum.equippedSlots[0] || 'wisp_solar_lance');
    const cx = 180;
    const cy = 152;
    const rad = 104;

    const slotA = sum.equippedSlots[0];
    const slotB = sum.equippedSlots[1];
    const pair = findSpellweavePair(slotA, slotB);

    const coords = {};
    sum.spells.forEach((sp, i) => {
      const ang = -Math.PI / 2 + (i / sum.spells.length) * Math.PI * 2;
      coords[sp.id] = { x: Math.round(cx + Math.cos(ang) * rad), y: Math.round(cy + Math.sin(ang) * rad) };
    });

    const ringLines = sum.spells.map((sp, i) => {
      const next = sum.spells[(i + 1) % sum.spells.length];
      const a = coords[sp.id];
      const b = coords[next.id];
      return `<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke="rgba(180,145,88,0.42)" stroke-width="1.6" />`;
    }).join('');

    const weaveBeam = slotA && slotB && coords[slotA] && coords[slotB]
      ? `<line x1="${coords[slotA].x}" y1="${coords[slotA].y}" x2="${coords[slotB].x}" y2="${coords[slotB].y}" stroke="${pair ? pair.color : '#ffe066'}" stroke-width="3.2" stroke-dasharray="6 4" opacity="0.88" />`
      : '';

    const nodes = sum.spells.map((sp) => {
      const p = coords[sp.id];
      const isSel = sp.id === selId;
      const slotTag = sp.slotIndex === 0 ? 'A' : sp.slotIndex === 1 ? 'B' : '';
      const fill = sp.unlocked ? '#fffdf6' : '#efe6d2';
      const stroke = isSel ? '#c8553d' : slotTag ? sp.color : sp.unlocked ? '#b08946' : '#c0ad8c';
      const sw = isSel ? 3.4 : slotTag ? 2.8 : 1.5;
      const badge = slotTag
        ? `<circle cx="${p.x + 17}" cy="${p.y - 16}" r="9" fill="${slotTag === 'A' ? '#f59f00' : '#4dabf7'}" stroke="#26180c" stroke-width="1.2" /><text x="${p.x + 17}" y="${p.y - 12.5}" font-size="9" font-weight="bold" fill="#fff" text-anchor="middle">${slotTag}</text>`
        : sp.canUpgrade
          ? `<text x="${p.x + 17}" y="${p.y - 14}" font-size="9.5" fill="#2b8a3e" font-weight="bold" text-anchor="middle">+</text>`
          : '';
      const stars = sp.unlocked ? '★'.repeat(sp.rank) : '🔒';
      return `
        <g data-spell-node="${sp.id}" style="cursor:pointer;">
          <circle cx="${p.x}" cy="${p.y}" r="22" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" />
          <text x="${p.x}" y="${p.y + 6}" font-size="16" text-anchor="middle">${sp.icon}</text>
          ${badge}
          <text x="${p.x}" y="${p.y + 34}" font-size="8.6" font-weight="${isSel || slotTag ? 'bold' : 'normal'}" fill="#33251a" text-anchor="middle">${sp.name}</text>
          <text x="${p.x}" y="${p.y + 43}" font-size="7.5" fill="${sp.mastered ? '#d97706' : '#7a654a'}" text-anchor="middle">${stars}</text>
        </g>
      `;
    }).join('');

    return `
      <svg viewBox="0 0 360 308" width="100%" style="max-width:360px;display:block;margin:0 auto;background:radial-gradient(circle at 50% 49%,rgba(255,248,220,0.96),rgba(238,225,190,0.94));border:2px solid #d5bd8a;border-radius:12px;">
        <circle cx="${cx}" cy="${cy}" r="${rad}" fill="none" stroke="rgba(217,164,65,0.45)" stroke-width="2" stroke-dasharray="4 4" />
        ${ringLines}
        ${weaveBeam}
        <circle cx="${cx}" cy="${cy}" r="36" fill="rgba(42,31,24,0.88)" stroke="${pair ? pair.color : '#d9a441'}" stroke-width="2.2" />
        <text x="${cx}" y="${cy - 4}" font-size="15" text-anchor="middle">${pair ? pair.icon : '🔮'}</text>
        <text x="${cx}" y="${cy + 11}" font-size="7.6" font-weight="bold" fill="#ffe8a3" text-anchor="middle">${pair ? pair.name.slice(0, 18) : '8-SPIRIT RING'}</text>
        <text x="${cx}" y="${cy + 21}" font-size="6.8" fill="#d9cbb3" text-anchor="middle">${slotA && slotB ? 'SPELLWEAVE READY' : 'BIND A + B'}</text>
        ${nodes}
      </svg>
    `;
  }

  const api = {
    MAX_RANK,
    MAX_SLOTS,
    SPELLWEAVE_WINDOW_SEC,
    SPELLS,
    SPELL_BY_ID,
    SPELLWEAVE_PAIRS,
    ARCHMAGE_MILESTONES,
    createDefaultSpellGrimoireState,
    ensureSpellGrimoireState,
    getUpgradeCost,
    canUpgradeSpell,
    upgradeOrUnlockSpell,
    bindSpellSlot,
    findSpellweavePair,
    getSpellStatsAtRank,
    getSpellGrimoireBonuses,
    summarizeSpellGrimoire,
    buildSpellwheelSvg,
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.LOM = root.LOM || {};
    root.LOM.SpellGrimoire = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
