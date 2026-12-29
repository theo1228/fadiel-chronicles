/**
 * Trials of Mana–Inspired Hero Class & Light/Dark Class Change System.
 * - 9 Classes across a 4-Tier Light/Dark Ascension Pyramid:
 *     Tier 1 (Starter):  Mana Wanderer
 *     Tier 2 (Lv.3):     Dawn Knight (Light) · Dusk Striker (Dark)
 *     Tier 3 (Lv.8):     Grand Paladin · Lumina Sage (Light) · Eclipse Warlord · Phantom Reaver (Dark)
 *     Tier 4 (Lv.14):    Mana Sovereign (Light Mythic) · Astral Nemesis (Dark Mythic)
 * - Unlock via Hero Level + Spirit Coins OR Starlight Points, then freely switch anytime (incl. Build Loadouts!)
 * - Earn Class XP in battle -> Master at 100 XP -> Unlock shareable Chain Abilities (equip up to 2 from any mastered class!)
 * - Live 2.5D Combat Signature Traits, Hero Ground Aura visuals, Combat HUD Emblem & 3 Class Mastery Milestones.
 */
(function (root) {
  'use strict';

  const CLASS_MASTERY_XP = 100;
  const MAX_EQUIPPED_CHAINS = 2;

  const HERO_CLASSES = [
    {
      id: 'mana_wanderer',
      name: 'Mana Wanderer',
      icon: '🧭',
      tier: 1,
      alignment: 'neutral',
      color: '#d9a441',
      auraColor: 'rgba(248, 217, 124, 0.45)',
      parents: [],
      reqLevel: 1,
      costCoins: 0,
      costStars: 0,
      svgPos: { x: 260, y: 42 },
      stats: { atkBonus: 0, defBonus: 0, hpBonus: 0, critBonus: 0, speedBonus: 0.02, stMultBonus: 0, instBonus: 0, parryBonus: 0, hpRegen: 0, lootBonusPct: 5, bossDmgPct: 0 },
      trait: { id: 'wanderer_stride', name: 'Trailblazer Stride', desc: 'Dash Strikes deal +12% DMG & restore +4 ST.' },
      chain: { id: 'chain_wanderer', name: 'Trailblazer', icon: '🧭', desc: '+6% Move Speed & +8% Gold/Loot Bonus.', bonuses: { speedBonus: 0.06, lootBonusPct: 8 } },
      lore: 'A spirited traveler attuned to the faint hum of the Mana Tree, free to walk either Dawn or Dusk.',
    },
    {
      id: 'dawn_knight',
      name: 'Dawn Knight',
      icon: '☀',
      tier: 2,
      alignment: 'light',
      color: '#f59f00',
      auraColor: 'rgba(255, 224, 102, 0.52)',
      parents: ['mana_wanderer'],
      reqLevel: 3,
      costCoins: 1,
      costStars: 1,
      svgPos: { x: 145, y: 118 },
      stats: { atkBonus: 3, defBonus: 3, hpBonus: 18, critBonus: 0, speedBonus: 0, stMultBonus: 0.05, instBonus: 3, parryBonus: 0.03, hpRegen: 0.5, lootBonusPct: 0, bossDmgPct: 0 },
      trait: { id: 'solar_aegis', name: 'Solar Aegis', desc: 'Golden Parries restore +14 HP & +10 ST.' },
      chain: { id: 'chain_dawn_knight', name: 'Sunlit Guard', icon: '☀', desc: '+3 DEF & +0.03s wider Parry Window.', bonuses: { defBonus: 3, parryBonus: 0.03 } },
      lore: 'Sworn to golden light, tempering blade and buckler into a radiant sanctuary for allies.',
    },
    {
      id: 'dusk_striker',
      name: 'Dusk Striker',
      icon: '🌙',
      tier: 2,
      alignment: 'dark',
      color: '#9775fa',
      auraColor: 'rgba(177, 151, 252, 0.52)',
      parents: ['mana_wanderer'],
      reqLevel: 3,
      costCoins: 1,
      costStars: 1,
      svgPos: { x: 375, y: 118 },
      stats: { atkBonus: 5, defBonus: 0, hpBonus: 8, critBonus: 0.05, speedBonus: 0.06, stMultBonus: 0.04, instBonus: 0, parryBonus: 0, hpRegen: 0, lootBonusPct: 0, bossDmgPct: 6 },
      trait: { id: 'umbral_edge', name: 'Umbral Edge', desc: 'Critical hits deal +15% bonus DMG & restore +5 ST.' },
      chain: { id: 'chain_dusk_striker', name: 'Moonlit Edge', icon: '🌙', desc: '+3 ATK & +4% Lucky Crit Chance.', bonuses: { atkBonus: 3, critBonus: 0.04 } },
      lore: 'Harnesses twilight velocity and lethal precision to shatter guarded foes before they strike.',
    },
    {
      id: 'grand_paladin',
      name: 'Grand Paladin',
      icon: '🛡',
      tier: 3,
      alignment: 'light',
      color: '#ffd43b',
      auraColor: 'rgba(255, 232, 122, 0.62)',
      parents: ['dawn_knight'],
      reqLevel: 8,
      costCoins: 2,
      costStars: 2,
      svgPos: { x: 78, y: 198 },
      stats: { atkBonus: 5, defBonus: 6, hpBonus: 35, critBonus: 0.02, speedBonus: 0, stMultBonus: 0.08, instBonus: 4, parryBonus: 0.05, hpRegen: 1.5, lootBonusPct: 0, bossDmgPct: 6 },
      trait: { id: 'sacred_bastion', name: 'Sacred Bastion', desc: 'Golden Parries heal +20 HP, +12 ST & empower your next hit (+25% DMG).' },
      chain: { id: 'chain_grand_paladin', name: 'Bastion Vow', icon: '🛡', desc: '+25 Max HP & +1.0 HP/s Auto-Regen.', bonuses: { hpBonus: 25, hpRegen: 1.0 } },
      lore: 'Unbreakable Light-Light exemplar whose parries ring like cathedral bells across Fa’Diel.',
    },
    {
      id: 'lumina_sage',
      name: 'Lumina Sage',
      icon: '🎵',
      tier: 3,
      alignment: 'light',
      color: '#4dabf7',
      auraColor: 'rgba(116, 192, 252, 0.60)',
      parents: ['dawn_knight'],
      reqLevel: 8,
      costCoins: 2,
      costStars: 2,
      svgPos: { x: 198, y: 198 },
      stats: { atkBonus: 4, defBonus: 2, hpBonus: 18, critBonus: 0.03, speedBonus: 0.03, stMultBonus: 0.18, instBonus: 12, parryBonus: 0.02, hpRegen: 0.8, lootBonusPct: 6, bossDmgPct: 8 },
      trait: { id: 'harmonic_chorus', name: 'Harmonic Chorus', desc: 'Special & Instrument hits deal +18% DMG & heal +10 HP (4s CD).' },
      chain: { id: 'chain_lumina_sage', name: 'Mana Resonance', icon: '🎵', desc: '+8 Music Power & +12% ST Charge Speed.', bonuses: { instBonus: 8, stMultBonus: 0.12 } },
      lore: 'Conducts Wisp and Undine melodies into luminous crescendos that mend flesh and break barriers.',
    },
    {
      id: 'eclipse_warlord',
      name: 'Eclipse Warlord',
      icon: '⚔',
      tier: 3,
      alignment: 'dark',
      color: '#ff6b6b',
      auraColor: 'rgba(255, 107, 107, 0.60)',
      parents: ['dusk_striker'],
      reqLevel: 8,
      costCoins: 2,
      costStars: 2,
      svgPos: { x: 322, y: 198 },
      stats: { atkBonus: 9, defBonus: 2, hpBonus: 16, critBonus: 0.06, speedBonus: 0.04, stMultBonus: 0.08, instBonus: 0, parryBonus: 0, hpRegen: 0, lootBonusPct: 0, bossDmgPct: 14 },
      trait: { id: 'warlord_cleave', name: 'Warlord Cleave', desc: 'Heavy strikes & Combo Finishers deal +22% DMG & +25% Stagger.' },
      chain: { id: 'chain_eclipse_warlord', name: 'Titan Breaker', icon: '⚔', desc: '+6 ATK & +10% Boss DMG.', bonuses: { atkBonus: 6, bossDmgPct: 10 } },
      lore: 'Channels volcanic fury into cataclysmic finishers feared by even the Mana Dragons.',
    },
    {
      id: 'phantom_reaver',
      name: 'Phantom Reaver',
      icon: '🗡',
      tier: 3,
      alignment: 'dark',
      color: '#da77f2',
      auraColor: 'rgba(218, 119, 242, 0.60)',
      parents: ['dusk_striker'],
      reqLevel: 8,
      costCoins: 2,
      costStars: 2,
      svgPos: { x: 442, y: 198 },
      stats: { atkBonus: 7, defBonus: 0, hpBonus: 10, critBonus: 0.10, speedBonus: 0.12, stMultBonus: 0.10, instBonus: 0, parryBonus: 0.02, hpRegen: 0, lootBonusPct: 8, bossDmgPct: 8 },
      trait: { id: 'phantom_blitz', name: 'Phantom Blitz', desc: 'Dash Strikes & Air Juggles deal +24% DMG & restore +8 ST.' },
      chain: { id: 'chain_phantom_reaver', name: 'Shadowstep Tempo', icon: '🗡', desc: '+8% Move Speed & +6% Lucky Crit Chance.', bonuses: { speedBonus: 0.08, critBonus: 0.06 } },
      lore: 'A mirage of silver steel darting between dimensions faster than any foe can blink.',
    },
    {
      id: 'mana_sovereign',
      name: 'Mana Sovereign',
      icon: '👑',
      tier: 4,
      alignment: 'light',
      color: '#fab005',
      auraColor: 'rgba(255, 243, 191, 0.72)',
      parents: ['grand_paladin', 'lumina_sage'],
      reqLevel: 14,
      costCoins: 4,
      costStars: 3,
      svgPos: { x: 145, y: 278 },
      stats: { atkBonus: 10, defBonus: 8, hpBonus: 50, critBonus: 0.06, speedBonus: 0.06, stMultBonus: 0.22, instBonus: 15, parryBonus: 0.06, hpRegen: 2.0, lootBonusPct: 10, bossDmgPct: 15 },
      trait: { id: 'sovereign_radiance', name: 'Sovereign Radiance', desc: 'Specials & Parries deal +25% DMG, heal +24 HP & restore +14 ST (3.5s CD).' },
      chain: { id: 'chain_mana_sovereign', name: 'Crown of Mana', icon: '👑', desc: '+6 ATK, +4 DEF & +12% ST Charge.', bonuses: { atkBonus: 6, defBonus: 4, stMultBonus: 0.12 } },
      lore: 'Mythic Light Zenith crowned by the Mana Goddess—uniting bastion defense with celestial harmony.',
    },
    {
      id: 'astral_nemesis',
      name: 'Astral Nemesis',
      icon: '🌌',
      tier: 4,
      alignment: 'dark',
      color: '#ae3ec9',
      auraColor: 'rgba(197, 155, 255, 0.72)',
      parents: ['eclipse_warlord', 'phantom_reaver'],
      reqLevel: 14,
      costCoins: 4,
      costStars: 3,
      svgPos: { x: 375, y: 278 },
      stats: { atkBonus: 14, defBonus: 3, hpBonus: 28, critBonus: 0.12, speedBonus: 0.12, stMultBonus: 0.15, instBonus: 6, parryBonus: 0.03, hpRegen: 0.5, lootBonusPct: 10, bossDmgPct: 22 },
      trait: { id: 'astral_annihilation', name: 'Astral Ruin', desc: 'Crits, Finishers & Dash Strikes deal +26% DMG & +15% Boss Stagger (2.5s CD).' },
      chain: { id: 'chain_astral_nemesis', name: 'Void Zenith', icon: '🌌', desc: '+8 ATK, +6% Crit & +12% Boss DMG.', bonuses: { atkBonus: 8, critBonus: 0.06, bossDmgPct: 12 } },
      lore: 'Mythic Dark Zenith who bends starlight and eclipse alike into relentless, unstoppable offense.',
    },
  ];

  const CLASS_BY_ID = Object.fromEntries(HERO_CLASSES.map((c) => [c.id, c]));
  const CHAIN_BY_ID = Object.fromEntries(HERO_CLASSES.map((c) => [c.chain.id, Object.assign({ classId: c.id, className: c.name, color: c.color }, c.chain)]));

  const CLASS_MASTERY_MILESTONES = [
    {
      id: 'class_initiate',
      reqMastered: 2,
      icon: '⭐',
      title: 'Dual Disciple',
      desc: 'Master 2 Hero Classes (100 Class XP each) -> Permanent +3 ATK, +15 Max HP & +5% ST Charge.',
      bonuses: { atkBonus: 3, hpBonus: 15, stMultBonus: 0.05 },
    },
    {
      id: 'class_adept',
      reqMastered: 5,
      icon: '🌟',
      title: 'Grand Polymath',
      desc: 'Master 5 Hero Classes -> Permanent +6 ATK, +30 Max HP, +5% Crit & +10% Boss DMG.',
      bonuses: { atkBonus: 6, hpBonus: 30, critBonus: 0.05, bossDmgPct: 10 },
    },
    {
      id: 'class_paragon',
      reqMastered: 9,
      icon: '👑',
      title: 'Sovereign of Fa’Diel',
      desc: 'Master all 9 Light & Dark Classes -> Permanent +12 ATK, +6 DEF, +60 Max HP, +10% Crit, +15% Boss DMG & +15% Loot!',
      bonuses: { atkBonus: 12, defBonus: 6, hpBonus: 60, critBonus: 0.10, bossDmgPct: 15, lootBonusPct: 15 },
    },
  ];

  function createDefaultHeroClassesState() {
    return {
      activeClassId: 'mana_wanderer',
      unlocked: ['mana_wanderer'],
      classXp: { mana_wanderer: 0 },
      mastered: [],
      equippedChains: [null, null],
      claimedMilestones: [],
      totalPromotions: 0,
    };
  }

  function ensureHeroClassesState(state) {
    if (!state || typeof state !== 'object') return createDefaultHeroClassesState();
    const def = createDefaultHeroClassesState();
    if (!state.heroClasses || typeof state.heroClasses !== 'object') {
      state.heroClasses = def;
      return state.heroClasses;
    }
    const hc = state.heroClasses;
    if (!Array.isArray(hc.unlocked)) hc.unlocked = ['mana_wanderer'];
    hc.unlocked = Array.from(new Set(hc.unlocked.filter((id) => Boolean(CLASS_BY_ID[id]))));
    if (!hc.unlocked.includes('mana_wanderer')) hc.unlocked.unshift('mana_wanderer');
    if (!hc.activeClassId || !CLASS_BY_ID[hc.activeClassId] || !hc.unlocked.includes(hc.activeClassId)) {
      hc.activeClassId = 'mana_wanderer';
    }
    if (!hc.classXp || typeof hc.classXp !== 'object') hc.classXp = { mana_wanderer: 0 };
    if (!Array.isArray(hc.mastered)) hc.mastered = [];
    hc.mastered = Array.from(new Set(hc.mastered.filter((id) => Boolean(CLASS_BY_ID[id]))));
    for (const cid of hc.unlocked) {
      if (typeof hc.classXp[cid] !== 'number' || !Number.isFinite(hc.classXp[cid]) || hc.classXp[cid] < 0) {
        hc.classXp[cid] = 0;
      }
      if (hc.classXp[cid] >= CLASS_MASTERY_XP && !hc.mastered.includes(cid)) {
        hc.mastered.push(cid);
      }
    }
    if (!Array.isArray(hc.equippedChains)) hc.equippedChains = [null, null];
    hc.equippedChains = [0, 1].map((i) => {
      const chId = hc.equippedChains[i] || null;
      const ch = chId && CHAIN_BY_ID[chId];
      return ch && hc.mastered.includes(ch.classId) ? chId : null;
    });
    if (hc.equippedChains[0] && hc.equippedChains[0] === hc.equippedChains[1]) {
      hc.equippedChains[1] = null;
    }
    if (!Array.isArray(hc.claimedMilestones)) hc.claimedMilestones = [];
    hc.claimedMilestones = Array.from(new Set(hc.claimedMilestones.filter((id) => CLASS_MASTERY_MILESTONES.some((m) => m.id === id))));
    if (typeof hc.totalPromotions !== 'number' || !Number.isFinite(hc.totalPromotions) || hc.totalPromotions < 0) {
      hc.totalPromotions = Math.max(0, hc.unlocked.length - 1);
    }
    return hc;
  }

  function _getStarPointsAvailable(state, deps) {
    const lm = (deps && deps.LandMake) || (root && root.LOM && root.LOM.LandMake) || null;
    if (lm && typeof lm.getAvailableStarPoints === 'function') {
      return lm.getAvailableStarPoints(state).available;
    }
    const lv = (state && state.hero && state.hero.level) || 1;
    const tree = Object.values((state && state.constellation) || {}).reduce((a, v) => a + (v || 0), 0);
    const other = Math.max(0, Number((state && state.starlightSpentOther) || 0));
    return Math.max(0, lv - tree - other);
  }

  function canUnlockClass(state, classId, deps) {
    const hc = ensureHeroClassesState(state);
    const cls = CLASS_BY_ID[classId];
    if (!cls) return { ok: false, reason: 'Unknown Hero Class.' };
    if (hc.unlocked.includes(classId)) return { ok: false, alreadyUnlocked: true, reason: `${cls.name} is already unlocked.` };
    const heroLv = (state.hero && state.hero.level) || 1;
    if (heroLv < cls.reqLevel) {
      return { ok: false, reason: `Requires Hero Lv.${cls.reqLevel} (currently Lv.${heroLv}).` };
    }
    if (cls.parents.length > 0 && !cls.parents.some((pid) => hc.unlocked.includes(pid))) {
      const pNames = cls.parents.map((pid) => (CLASS_BY_ID[pid] ? CLASS_BY_ID[pid].name : pid)).join(' or ');
      return { ok: false, reason: `Unlock ${pNames} first.` };
    }
    const coins = state.spiritCoins || 0;
    const stars = _getStarPointsAvailable(state, deps);
    const canPayCoins = coins >= (cls.costCoins || 0);
    const canPayStars = stars >= (cls.costStars || 0);
    if (!canPayCoins && !canPayStars) {
      return {
        ok: false,
        canPayCoins: false,
        canPayStars: false,
        reason: `Need ${cls.costCoins} Spirit Coin${cls.costCoins > 1 ? 's' : ''} (have ${coins}) OR ${cls.costStars} ★ Starlight (have ${stars}).`,
      };
    }
    return { ok: true, canPayCoins, canPayStars, cls };
  }

  function unlockHeroClass(state, classId, payWith = 'auto', deps) {
    const hc = ensureHeroClassesState(state);
    const chk = canUnlockClass(state, classId, deps);
    if (!chk.ok) return chk;
    const cls = chk.cls;
    let mode = payWith;
    if (mode !== 'coins' && mode !== 'starlight') {
      mode = chk.canPayCoins ? 'coins' : 'starlight';
    }
    if (mode === 'coins') {
      if (!chk.canPayCoins) return { ok: false, reason: `Need ${cls.costCoins} Spirit Coin${cls.costCoins > 1 ? 's' : ''}.` };
      state.spiritCoins = Math.max(0, (state.spiritCoins || 0) - cls.costCoins);
    } else {
      if (!chk.canPayStars) return { ok: false, reason: `Need ${cls.costStars} ★ Starlight Points.` };
      state.starlightSpentOther = Math.max(0, Number(state.starlightSpentOther || 0)) + cls.costStars;
    }
    hc.unlocked.push(cls.id);
    if (typeof hc.classXp[cls.id] !== 'number') hc.classXp[cls.id] = 0;
    hc.activeClassId = cls.id;
    hc.totalPromotions = (hc.totalPromotions || 0) + 1;
    if (Array.isArray(state.diary)) {
      state.diary.push(`⚜ Class Change! Ascended to ${cls.icon} ${cls.name} (Tier ${cls.tier} ${cls.alignment.toUpperCase()})!`);
    }
    return {
      ok: true,
      cls,
      paidWith: mode,
      costPaid: mode === 'coins' ? cls.costCoins : cls.costStars,
    };
  }

  function equipHeroClass(state, classId) {
    const hc = ensureHeroClassesState(state);
    const cls = CLASS_BY_ID[classId];
    if (!cls) return { ok: false, reason: 'Unknown Hero Class.' };
    if (!hc.unlocked.includes(classId)) return { ok: false, reason: `Unlock ${cls.name} before equipping it.` };
    hc.activeClassId = classId;
    return { ok: true, cls };
  }

  function equipChainAbility(state, slotIdx, chainId) {
    const hc = ensureHeroClassesState(state);
    const idx = Number(slotIdx);
    if (idx !== 0 && idx !== 1) return { ok: false, reason: 'Invalid Chain Ability slot (0 or 1).' };
    if (!chainId) {
      hc.equippedChains[idx] = null;
      return { ok: true, slotIdx: idx, chain: null };
    }
    const ch = CHAIN_BY_ID[chainId];
    if (!ch) return { ok: false, reason: 'Unknown Chain Ability.' };
    if (!hc.mastered.includes(ch.classId)) {
      return { ok: false, reason: `Master ${ch.className} (100 Class XP) to unlock ${ch.name}!` };
    }
    const otherIdx = idx === 0 ? 1 : 0;
    if (hc.equippedChains[otherIdx] === chainId) {
      hc.equippedChains[otherIdx] = null;
    }
    hc.equippedChains[idx] = chainId;
    return { ok: true, slotIdx: idx, chain: ch };
  }

  function recordClassBattleXp(state, amount = 25) {
    const hc = ensureHeroClassesState(state);
    const cid = hc.activeClassId || 'mana_wanderer';
    const cls = CLASS_BY_ID[cid] || HERO_CLASSES[0];
    const gain = Math.max(1, Math.round(Number(amount) || 25));
    const prevXp = hc.classXp[cid] || 0;
    const nextXp = Math.min(CLASS_MASTERY_XP, prevXp + gain);
    hc.classXp[cid] = nextXp;
    let newlyMastered = false;
    if (nextXp >= CLASS_MASTERY_XP && !hc.mastered.includes(cid)) {
      hc.mastered.push(cid);
      newlyMastered = true;
      if (Array.isArray(state.diary)) {
        state.diary.push(`🌟 Class Mastered! ${cls.icon} ${cls.name} unlocked Chain Ability: ${cls.chain.icon} ${cls.chain.name}!`);
      }
    }
    // Check Mastery Milestones automatically
    const newlyClaimedMilestones = [];
    for (const ms of CLASS_MASTERY_MILESTONES) {
      if (hc.mastered.length >= ms.reqMastered && !hc.claimedMilestones.includes(ms.id)) {
        hc.claimedMilestones.push(ms.id);
        newlyClaimedMilestones.push(ms);
        if (Array.isArray(state.diary)) {
          state.diary.push(`👑 Class Sanctuary Milestone: ${ms.icon} ${ms.title}!`);
        }
      }
    }
    return {
      ok: true,
      classId: cid,
      cls,
      gainedXp: nextXp - prevXp,
      xp: nextXp,
      maxXp: CLASS_MASTERY_XP,
      newlyMastered,
      newlyClaimedMilestones,
    };
  }

  function getHeroClassBonuses(state) {
    const hc = ensureHeroClassesState(state);
    const active = CLASS_BY_ID[hc.activeClassId] || HERO_CLASSES[0];
    const s = active.stats || {};
    const out = {
      activeClass: active,
      alignment: active.alignment,
      trait: active.trait,
      equippedChains: [],
      atkBonus: s.atkBonus || 0,
      defBonus: s.defBonus || 0,
      hpBonus: s.hpBonus || 0,
      critBonus: s.critBonus || 0,
      speedBonus: s.speedBonus || 0,
      stMultBonus: s.stMultBonus || 0,
      instBonus: s.instBonus || 0,
      parryBonus: s.parryBonus || 0,
      hpRegen: s.hpRegen || 0,
      lootBonusPct: s.lootBonusPct || 0,
      bossDmgPct: s.bossDmgPct || 0,
      unlockedCount: hc.unlocked.length,
      masteredCount: hc.mastered.length,
      totalClasses: HERO_CLASSES.length,
    };

    for (const chId of hc.equippedChains) {
      const ch = chId && CHAIN_BY_ID[chId];
      if (!ch || !hc.mastered.includes(ch.classId)) continue;
      out.equippedChains.push(ch);
      const b = ch.bonuses || {};
      if (b.atkBonus) out.atkBonus += b.atkBonus;
      if (b.defBonus) out.defBonus += b.defBonus;
      if (b.hpBonus) out.hpBonus += b.hpBonus;
      if (b.critBonus) out.critBonus += b.critBonus;
      if (b.speedBonus) out.speedBonus += b.speedBonus;
      if (b.stMultBonus) out.stMultBonus += b.stMultBonus;
      if (b.instBonus) out.instBonus += b.instBonus;
      if (b.parryBonus) out.parryBonus += b.parryBonus;
      if (b.hpRegen) out.hpRegen += b.hpRegen;
      if (b.lootBonusPct) out.lootBonusPct += b.lootBonusPct;
      if (b.bossDmgPct) out.bossDmgPct += b.bossDmgPct;
    }

    for (const ms of CLASS_MASTERY_MILESTONES) {
      if (hc.mastered.length >= ms.reqMastered) {
        const b = ms.bonuses || {};
        if (b.atkBonus) out.atkBonus += b.atkBonus;
        if (b.defBonus) out.defBonus += b.defBonus;
        if (b.hpBonus) out.hpBonus += b.hpBonus;
        if (b.critBonus) out.critBonus += b.critBonus;
        if (b.speedBonus) out.speedBonus += b.speedBonus;
        if (b.stMultBonus) out.stMultBonus += b.stMultBonus;
        if (b.instBonus) out.instBonus += b.instBonus;
        if (b.parryBonus) out.parryBonus += b.parryBonus;
        if (b.hpRegen) out.hpRegen += b.hpRegen;
        if (b.lootBonusPct) out.lootBonusPct += b.lootBonusPct;
        if (b.bossDmgPct) out.bossDmgPct += b.bossDmgPct;
      }
    }

    return out;
  }

  function getPromotableClasses(state, deps) {
    return HERO_CLASSES.filter((c) => canUnlockClass(state, c.id, deps).ok);
  }

  function summarizeHeroClasses(state, deps) {
    const hc = ensureHeroClassesState(state);
    const bonuses = getHeroClassBonuses(state);
    const promotable = getPromotableClasses(state, deps);
    const unlockedChains = hc.mastered.map((cid) => CLASS_BY_ID[cid] && CHAIN_BY_ID[CLASS_BY_ID[cid].chain.id]).filter(Boolean);
    const emptyChainSlots = hc.equippedChains.filter((x) => !x).length;
    const unequippedChainsAvailable = unlockedChains.filter((ch) => !hc.equippedChains.includes(ch.id)).length;
    const badgeCount = promotable.length + (emptyChainSlots > 0 && unequippedChainsAvailable > 0 ? 1 : 0);

    return {
      activeClass: bonuses.activeClass,
      activeXp: hc.classXp[hc.activeClassId] || 0,
      maxXp: CLASS_MASTERY_XP,
      isActiveMastered: hc.mastered.includes(hc.activeClassId),
      unlocked: hc.unlocked.slice(),
      mastered: hc.mastered.slice(),
      equippedChains: hc.equippedChains.slice(),
      unlockedChains,
      promotable,
      bonuses,
      badgeCount,
      milestones: CLASS_MASTERY_MILESTONES.map((ms) => ({
        ...ms,
        unlocked: hc.mastered.length >= ms.reqMastered,
      })),
      classes: HERO_CLASSES.map((cls) => {
        const isUnlocked = hc.unlocked.includes(cls.id);
        const isMastered = hc.mastered.includes(cls.id);
        const xp = hc.classXp[cls.id] || 0;
        const chk = isUnlocked ? { ok: false, alreadyUnlocked: true } : canUnlockClass(state, cls.id, deps);
        return {
          ...cls,
          isUnlocked,
          isActive: hc.activeClassId === cls.id,
          isMastered,
          xp,
          maxXp: CLASS_MASTERY_XP,
          canUnlock: Boolean(chk.ok),
          canPayCoins: Boolean(chk.canPayCoins),
          canPayStars: Boolean(chk.canPayStars),
          lockReason: chk.reason || '',
        };
      }),
    };
  }

  function buildClassTreeSvg(state, selectedClassId, deps) {
    const sum = summarizeHeroClasses(state, deps);
    const selId = selectedClassId && CLASS_BY_ID[selectedClassId] ? selectedClassId : sum.activeClass.id;
    const byId = Object.fromEntries(sum.classes.map((c) => [c.id, c]));

    const edges = [];
    for (const cls of sum.classes) {
      for (const pid of cls.parents) {
        const p = byId[pid];
        if (!p) continue;
        const activeEdge = p.isUnlocked && cls.isUnlocked;
        const stroke = activeEdge
          ? (cls.alignment === 'light' ? '#f59f00' : '#9775fa')
          : 'rgba(130, 108, 76, 0.35)';
        const width = activeEdge ? 3.2 : 1.8;
        const dash = activeEdge ? '' : 'stroke-dasharray="5 4"';
        edges.push(
          `<line x1="${p.svgPos.x}" y1="${p.svgPos.y + 18}" x2="${cls.svgPos.x}" y2="${cls.svgPos.y - 18}" stroke="${stroke}" stroke-width="${width}" ${dash} stroke-linecap="round" />`
        );
      }
    }

    const nodes = sum.classes.map((cls) => {
      const isSel = cls.id === selId;
      const fill = cls.isActive
        ? (cls.alignment === 'light' ? '#fff3bf' : cls.alignment === 'dark' ? '#f3d9fa' : '#ffe8cc')
        : cls.isUnlocked
          ? '#fffdf6'
          : '#efe6d2';
      const stroke = isSel
        ? '#c8553d'
        : cls.isActive
          ? cls.color
          : cls.canUnlock
            ? '#2f9e44'
            : cls.isUnlocked
              ? '#b08946'
              : '#bda884';
      const sw = isSel ? 3.4 : cls.isActive || cls.canUnlock ? 2.6 : 1.5;
      const glow = cls.isActive
        ? `<circle cx="${cls.svgPos.x}" cy="${cls.svgPos.y}" r="27" fill="none" stroke="${cls.color}" stroke-width="2" opacity="0.55" />`
        : cls.canUnlock
          ? `<circle cx="${cls.svgPos.x}" cy="${cls.svgPos.y}" r="26" fill="none" stroke="#2f9e44" stroke-width="1.6" stroke-dasharray="4 3" opacity="0.7" />`
          : '';
      const badge = cls.isMastered
        ? `<text x="${cls.svgPos.x + 17}" y="${cls.svgPos.y - 14}" font-size="11" text-anchor="middle">★</text>`
        : cls.canUnlock
          ? `<text x="${cls.svgPos.x + 18}" y="${cls.svgPos.y - 14}" font-size="10" fill="#2b8a3e" font-weight="bold" text-anchor="middle">NEW</text>`
          : '';
      return `
        <g data-class-node="${cls.id}" style="cursor:pointer;">
          ${glow}
          <circle cx="${cls.svgPos.x}" cy="${cls.svgPos.y}" r="21" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" />
          <text x="${cls.svgPos.x}" y="${cls.svgPos.y + 6}" font-size="17" text-anchor="middle">${cls.icon}</text>
          ${badge}
          <text x="${cls.svgPos.x}" y="${cls.svgPos.y + 34}" font-size="9.5" font-weight="${cls.isActive || isSel ? 'bold' : 'normal'}" fill="#33251a" text-anchor="middle">${cls.name}</text>
        </g>
      `;
    });

    return `
      <svg viewBox="0 0 520 326" width="100%" style="max-width:520px;display:block;margin:0 auto;background:linear-gradient(180deg,rgba(255,250,236,0.92),rgba(244,233,204,0.92));border:2px solid #d5bd8a;border-radius:12px;">
        <rect x="8" y="8" width="246" height="310" rx="10" fill="rgba(255,232,122,0.11)" />
        <rect x="266" y="8" width="246" height="310" rx="10" fill="rgba(177,151,252,0.11)" />
        <text x="20" y="24" font-size="10" font-weight="bold" fill="#b87b00">☀ LIGHT PATH</text>
        <text x="500" y="24" font-size="10" font-weight="bold" fill="#7048e8" text-anchor="end">🌙 DARK PATH</text>
        <text x="16" y="46" font-size="8.5" fill="#7a654a">T1</text>
        <text x="16" y="122" font-size="8.5" fill="#7a654a">T2</text>
        <text x="16" y="202" font-size="8.5" fill="#7a654a">T3</text>
        <text x="16" y="282" font-size="8.5" fill="#7a654a">T4</text>
        ${edges.join('')}
        ${nodes.join('')}
      </svg>
    `;
  }

  const api = {
    CLASS_MASTERY_XP,
    MAX_EQUIPPED_CHAINS,
    HERO_CLASSES,
    CLASS_BY_ID,
    CHAIN_BY_ID,
    CLASS_MASTERY_MILESTONES,
    createDefaultHeroClassesState,
    ensureHeroClassesState,
    canUnlockClass,
    unlockHeroClass,
    equipHeroClass,
    equipChainAbility,
    recordClassBattleXp,
    getHeroClassBonuses,
    getPromotableClasses,
    summarizeHeroClasses,
    buildClassTreeSvg,
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.LOM = root.LOM || {};
    root.LOM.HeroClasses = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
