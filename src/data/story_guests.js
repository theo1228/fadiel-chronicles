/**
 * Recruitable Fairytale Story Guests (Dual-Party System).
 *
 * Allows 1 of 8 Story Guests to accompany the Hero in 2.5D battle SIMULTANEOUSLY
 * alongside 1 active Pet or Clockwork Golem — matching Legend of Mana's
 * signature 3-actor party (Hero + Story Guest + Pet/Golem)!
 *
 * Pure zero-build UMD/IIFE helper module shared by land_make.js, save_schema.js,
 * combat_25d.js, sprites_lom.js, renderer.js, main.js, and headless Node verification tests.
 */
(function (root) {
  'use strict';

  const STORY_GUESTS = {
    sir_kettleton: {
      id: 'sir_kettleton',
      name: 'Sir Kettleton',
      title: 'Dramatic Talking Teapot',
      icon: '🫖',
      portrait: 'assets/characters/teacup_spirit.jpg',
      role: 'support',
      roleLabel: 'Support · Tea Healer',
      element: 'water',
      color: '#e6b85c',
      accent: '#72efdd',
      unlockQuestId: 'teapots_lost_whistle',
      baseHp: 92,
      baseAtk: 10,
      actionCd: 3.4,
      supportCd: 6.2,
      barkJoin: '"Hark! My spout is polished and ready for tea-fueled heroism!"',
      barkAction: '"Dewdrop Tea! Stay piping hot, friend!"',
      barkAttack: '"By my saucer—take a scalding puff!"',
      barkRevive: '"Splendid! A spot of warmth restores my whistle!"',
      syncBark: '"Fweet-fweet! Steam encore!"',
      favoriteProduceId: 'heart_mint',
      giftFavoriteBark: '"Oh my—fresh Heart Mint! The finest steeping leaf in all Fa\'Diel!"',
      bondAura: {
        id: 'tea_vitality',
        name: 'Steeping Vitality',
        summary: 'Passive HP Regen & +DEF',
        tiers: [
          { lv: 1, hpRegen: 0.4, defBonus: 2 },
          { lv: 3, hpRegen: 0.8, defBonus: 4 },
          { lv: 5, hpRegen: 1.2, defBonus: 6 },
        ],
      },
      uniteArt: {
        id: 'tempest_tea_party',
        name: 'Tempest Tea Party',
        banner: '🫖 UNITE: TEMPEST TEA PARTY! 🫖',
        color: '#72efdd',
        kind: 'heal_wave',
        dmgMult: 2.35,
        healAmt: 34,
        stGain: 15,
        stagger: 20,
      },
    },
    peddler_pip: {
      id: 'peddler_pip',
      name: 'Peddler Pip',
      title: 'Jolly Ember Merchant',
      icon: '🔥',
      portrait: 'assets/characters/npc_peddler_pip.jpg',
      role: 'striker',
      roleLabel: 'Striker · Ember Bombs',
      element: 'fire',
      color: '#d96b43',
      accent: '#ffd166',
      unlockQuestId: 'embers_of_peddler_pip',
      baseHp: 98,
      baseAtk: 14,
      actionCd: 2.3,
      supportCd: 9.0,
      barkJoin: '"Fire sale on adventure! Every spark comes with a receipt!"',
      barkAction: '"Fresh-roasted cinder comin\' through!"',
      barkAttack: '"BOOM! Consider that a complimentary sample!"',
      barkRevive: '"Oof—can\'t leave a loyal customer behind!"',
      syncBark: '"Hot deal—follow-up spark!"',
      favoriteProduceId: 'bumpkin',
      giftFavoriteBark: '"A prime Bumpkin! That\'ll fetch double Lucre at the Bazaar—thanks, partner!"',
      bondAura: {
        id: 'merchants_fortune',
        name: "Merchant's Fortune",
        summary: '+Loot/Lucre % & +ATK',
        tiers: [
          { lv: 1, lootBonusPct: 10, atkBonus: 2 },
          { lv: 3, lootBonusPct: 20, atkBonus: 4 },
          { lv: 5, lootBonusPct: 30, atkBonus: 6 },
        ],
      },
      uniteArt: {
        id: 'inferno_bargain',
        name: 'Inferno Bargain',
        banner: '🔥 UNITE: INFERNO BARGAIN! 🔥',
        color: '#ff924c',
        kind: 'burn_burst',
        dmgMult: 2.9,
        healAmt: 0,
        stGain: 10,
        stagger: 26,
      },
    },
    baron_ribbit: {
      id: 'baron_ribbit',
      name: 'Baron Ribbit',
      title: 'Philosophical Frog Knight',
      icon: '🐸',
      portrait: 'assets/characters/npc_baron_ribbit.jpg',
      role: 'guard',
      roleLabel: 'Guardian · Lily Shield',
      element: 'earth',
      color: '#5c9e6e',
      accent: '#a8e6cf',
      unlockQuestId: 'frogs_of_the_silver_bell',
      baseHp: 132,
      baseAtk: 11,
      actionCd: 2.7,
      supportCd: 7.5,
      barkJoin: '"Ribbit. To strike is wisdom; to shield a friend is nobility."',
      barkAction: '"Stand firm behind my lily crest!"',
      barkAttack: '"En garde! Feel the pond\'s thunder!"',
      barkRevive: '"A true knight hops back up—thank you, ally."',
      syncBark: '"Ribbit! Noble riposte!"',
      favoriteProduceId: 'loquat_shoes',
      giftFavoriteBark: '"Ribbit! Loquat-Shoes—noble footwear for a knight of the lily pond!"',
      bondAura: {
        id: 'lily_aegis',
        name: 'Lily Crest Aegis',
        summary: '+DEF & Wider Parry Window',
        tiers: [
          { lv: 1, defBonus: 4, parryBonus: 0.04 },
          { lv: 3, defBonus: 7, parryBonus: 0.07 },
          { lv: 5, defBonus: 10, parryBonus: 0.10 },
        ],
      },
      uniteArt: {
        id: 'lily_bastion_strike',
        name: 'Lily Bastion Strike',
        banner: '🐸 UNITE: LILY BASTION STRIKE! 🐸',
        color: '#a8e6cf',
        kind: 'stun_guard',
        dmgMult: 2.45,
        healAmt: 22,
        stGain: 10,
        stagger: 32,
      },
    },
    pippin: {
      id: 'pippin',
      name: 'Pippin',
      title: 'Wind Faerie Bard',
      icon: '🧚',
      portrait: 'assets/characters/npc_pippin_faerie.jpg',
      role: 'caster',
      roleLabel: 'Caster · Gale Aria',
      element: 'wind',
      color: '#7ab8d9',
      accent: '#c8f2ff',
      unlockQuestId: 'ballad_of_the_faerie_bard',
      baseHp: 82,
      baseAtk: 13,
      actionCd: 2.5,
      supportCd: 6.8,
      barkJoin: '"Teehee! Save me a harmony line—I brought my best breeze!"',
      barkAction: '"♪ A lilting chord for swift feet!"',
      barkAttack: '"Catch this zephyr note!"',
      barkRevive: '"Whee! Fluttering back in tune!"',
      syncBark: '"♪ Harmony echo!"',
      favoriteProduceId: 'mangoelephant',
      giftFavoriteBark: '"Whee! A sweet Mangoelephant! My flute notes are practically dancing!"',
      bondAura: {
        id: 'zephyr_tempo',
        name: 'Zephyr Tempo',
        summary: '+Move Speed & +ST Charge',
        tiers: [
          { lv: 1, speedMult: 1.05, stMult: 1.08 },
          { lv: 3, speedMult: 1.09, stMult: 1.15 },
          { lv: 5, speedMult: 1.14, stMult: 1.22 },
        ],
      },
      uniteArt: {
        id: 'zephyr_sonata',
        name: 'Zephyr Sonata',
        banner: '🧚 UNITE: ZEPHYR SONATA! 🧚',
        color: '#c8f2ff',
        kind: 'gale_volley',
        dmgMult: 2.6,
        healAmt: 14,
        stGain: 28,
        stagger: 22,
      },
    },
    prof_cogsworth: {
      id: 'prof_cogsworth',
      name: 'Prof. Cogsworth',
      title: 'Clockwork Horologist',
      icon: '⚙',
      portrait: 'assets/characters/npc_prof_cogsworth.jpg',
      role: 'tinker',
      roleLabel: 'Tinker · Stagger Spark',
      element: 'light',
      color: '#b59255',
      accent: '#ffe066',
      unlockQuestId: 'windup_tea_party',
      baseHp: 106,
      baseAtk: 12,
      actionCd: 2.6,
      supportCd: 8.2,
      barkJoin: '"Splendid timing! Let us test my calibrated spring-wrench!"',
      barkAction: '"Tick-tock—guard integrity compromised!"',
      barkAttack: '"Overclocked torque strike!"',
      barkRevive: '"Mainspring rewound—precisely on schedule!"',
      syncBark: '"Precisely timed follow-through!"',
      favoriteProduceId: 'starburst_fruit',
      giftFavoriteBark: '"Fascinating! A Starburst Fruit—its geometric symmetry rivals my finest tourbillon!"',
      bondAura: {
        id: 'mainspring_precision',
        name: 'Mainspring Precision',
        summary: '+CRIT Chance & +Instrument Power',
        tiers: [
          { lv: 1, critBonus: 0.05, instBonus: 4 },
          { lv: 3, critBonus: 0.10, instBonus: 8 },
          { lv: 5, critBonus: 0.15, instBonus: 12 },
        ],
      },
      uniteArt: {
        id: 'grand_pendulum_break',
        name: 'Grand Pendulum Break',
        banner: '⚙ UNITE: GRAND PENDULUM BREAK! ⚙',
        color: '#ffe066',
        kind: 'stagger_break',
        dmgMult: 2.75,
        healAmt: 0,
        stGain: 16,
        stagger: 50,
      },
    },
    captain_dune: {
      id: 'captain_dune',
      name: 'Captain Dune',
      title: 'Sun-Baked Sand Corsair',
      icon: '⏳',
      portrait: 'assets/characters/npc_captain_dune.jpg',
      role: 'striker',
      roleLabel: 'Striker · Desert Sabre',
      element: 'wind',
      color: '#c89b54',
      accent: '#ffe299',
      unlockQuestId: 'chronicles_of_sand_bard',
      baseHp: 112,
      baseAtk: 15,
      actionCd: 2.2,
      supportCd: 8.0,
      barkJoin: '"Har! Shifting sands bow to bold blades—lead the charge, matey!"',
      barkAction: '"Catch this desert gale at your heels!"',
      barkAttack: '"Twin dunes slice right through!"',
      barkRevive: '"Bah, just a mouthful of grit—back to the fight!"',
      syncBark: '"Har! Sandstorm follow-up!"',
      favoriteProduceId: 'citrullus',
      giftFavoriteBark: '"Har! Cool Citrullus melon—better than an oasis after a three-day sandstorm!"',
      bondAura: {
        id: 'corsair_edge',
        name: "Corsair's Edge",
        summary: '+ATK & +CRIT Chance',
        tiers: [
          { lv: 1, atkBonus: 3, critBonus: 0.04 },
          { lv: 3, atkBonus: 6, critBonus: 0.08 },
          { lv: 5, atkBonus: 9, critBonus: 0.12 },
        ],
      },
      uniteArt: {
        id: 'sands_of_eternity',
        name: 'Sands of Eternity',
        banner: '⏳ UNITE: SANDS OF ETERNITY! ⏳',
        color: '#ffe299',
        kind: 'sand_flurry',
        dmgMult: 3.0,
        healAmt: 0,
        stGain: 18,
        stagger: 28,
      },
    },
    sister_prism: {
      id: 'sister_prism',
      name: 'Sister Prism',
      title: 'Keeper of Stained Light',
      icon: '💎',
      portrait: 'assets/characters/npc_sister_prism.jpg',
      role: 'support',
      roleLabel: 'Support · Prism Ward',
      element: 'light',
      color: '#9dbfe6',
      accent: '#fff3b0',
      unlockQuestId: 'weeping_stained_glass',
      baseHp: 96,
      baseAtk: 12,
      actionCd: 2.8,
      supportCd: 5.9,
      barkJoin: '"May gentle prism light guard our steps and mend every sorrow."',
      barkAction: '"Crystal light, restore my companion!"',
      barkAttack: '"Refracting beam—scatter the dark!"',
      barkRevive: '"Grace returns as dawn warms the glass."',
      syncBark: '"Radiance answers your blade!"',
      favoriteProduceId: 'bellgrapes',
      giftFavoriteBark: '"Blessed Bellgrapes—their gentle chime warms the cathedral glass. Thank you."',
      bondAura: {
        id: 'prism_grace',
        name: 'Prism Grace',
        summary: '+Instrument Power, +ST & HP Regen',
        tiers: [
          { lv: 1, instBonus: 5, hpRegen: 0.3, stMult: 1.05 },
          { lv: 3, instBonus: 10, hpRegen: 0.6, stMult: 1.10 },
          { lv: 5, instBonus: 16, hpRegen: 1.0, stMult: 1.16 },
        ],
      },
      uniteArt: {
        id: 'cathedral_prism_nova',
        name: 'Cathedral Prism Nova',
        banner: '💎 UNITE: CATHEDRAL PRISM NOVA! 💎',
        color: '#fff3b0',
        kind: 'prism_nova',
        dmgMult: 2.65,
        healAmt: 40,
        stGain: 20,
        stagger: 30,
      },
    },
    first_mate_bones: {
      id: 'first_mate_bones',
      name: 'First Mate Bones',
      title: 'Spectral Quartermaster',
      icon: '⚓',
      portrait: 'assets/characters/npc_first_mate_bones.jpg',
      role: 'tinker',
      roleLabel: 'Tinker · Phantom Anchor',
      element: 'dark',
      color: '#5f6f8a',
      accent: '#9be0ff',
      unlockQuestId: 'ballad_of_sunken_galley',
      baseHp: 118,
      baseAtk: 14,
      actionCd: 2.4,
      supportCd: 8.6,
      barkJoin: '"Avast! Even without flesh, me anchor strikes true!"',
      barkAction: '"Drop anchor—break their formation!"',
      barkAttack: '"Rattle \'em down to Davy Jones!"',
      barkRevive: '"Shiver me ribs—re-assembled and ready!"',
      syncBark: '"Broadside follow-through, matey!"',
      favoriteProduceId: 'gold_clover',
      giftFavoriteBark: '"Arrr! A lucky Gold Clover! Keeps me spectral timbers out of Davy Jones\'s locker!"',
      bondAura: {
        id: 'spectral_plunder',
        name: 'Spectral Plunder',
        summary: '+ATK, +Loot % & +ST Charge',
        tiers: [
          { lv: 1, atkBonus: 2, lootBonusPct: 8, stMult: 1.06 },
          { lv: 3, atkBonus: 5, lootBonusPct: 16, stMult: 1.12 },
          { lv: 5, atkBonus: 8, lootBonusPct: 24, stMult: 1.18 },
        ],
      },
      uniteArt: {
        id: 'broadside_of_echoes',
        name: 'Broadside of Echoes',
        banner: '⚓ UNITE: BROADSIDE OF ECHOES! ⚓',
        color: '#9be0ff',
        kind: 'broadside_break',
        dmgMult: 2.85,
        healAmt: 0,
        stGain: 14,
        stagger: 44,
      },
    },
  };

  const GUEST_IDS = Object.keys(STORY_GUESTS);
  const MAX_GUEST_LEVEL = 10;
  const XP_PER_LEVEL = 60;
  const HEARTH_TOAST_COST = 15;
  const HEARTH_TOAST_XP = 20;
  const PRODUCE_GIFT_XP = 30;
  const FAVORITE_GIFT_XP = 60;

  function createEmptyAura() {
    return {
      guestId: null,
      auraId: null,
      auraName: '',
      summary: '',
      tier: 0,
      nextTierLv: 1,
      atkBonus: 0,
      defBonus: 0,
      critBonus: 0,
      speedMult: 1.0,
      stMult: 1.0,
      instBonus: 0,
      lootBonusPct: 0,
      parryBonus: 0,
      hpRegen: 0,
    };
  }

  function getGuestBondAura(guestId, bondXp) {
    const def = getGuestDef(guestId);
    if (!def || !def.bondAura || !Array.isArray(def.bondAura.tiers)) {
      return createEmptyAura();
    }
    const level = getGuestLevel(bondXp);
    let activeTier = def.bondAura.tiers[0];
    let tierRank = 1;
    let nextTierLv = null;
    for (let i = 0; i < def.bondAura.tiers.length; i++) {
      const t = def.bondAura.tiers[i];
      if (level >= t.lv) {
        activeTier = t;
        tierRank = i + 1;
      } else if (nextTierLv === null) {
        nextTierLv = t.lv;
      }
    }
    return {
      guestId: def.id,
      auraId: def.bondAura.id,
      auraName: def.bondAura.name,
      summary: def.bondAura.summary,
      tier: tierRank,
      nextTierLv,
      atkBonus: activeTier.atkBonus || 0,
      defBonus: activeTier.defBonus || 0,
      critBonus: activeTier.critBonus || 0,
      speedMult: activeTier.speedMult || 1.0,
      stMult: activeTier.stMult || 1.0,
      instBonus: activeTier.instBonus || 0,
      lootBonusPct: activeTier.lootBonusPct || 0,
      parryBonus: activeTier.parryBonus || 0,
      hpRegen: activeTier.hpRegen || 0,
    };
  }

  function getActiveGuestAura(state) {
    if (!state || typeof state !== 'object') return createEmptyAura();
    const g = ensureGuestState(state);
    if (!g.activeGuestId) return createEmptyAura();
    return getGuestBondAura(g.activeGuestId, g.bondXp[g.activeGuestId] || 0);
  }

  function getGuestProgress(state, guestId) {
    const def = getGuestDef(guestId);
    if (!def) return null;
    const g = ensureGuestState(state);
    const xp = Math.max(0, Number(g.bondXp[def.id]) || 0);
    const level = getGuestLevel(xp);
    const isMax = level >= MAX_GUEST_LEVEL;
    const xpIntoLevel = isMax ? XP_PER_LEVEL : xp % XP_PER_LEVEL;
    return {
      id: def.id,
      unlocked: g.unlocked.includes(def.id),
      active: g.activeGuestId === def.id,
      level,
      xp,
      xpIntoLevel,
      xpForNextLevel: XP_PER_LEVEL,
      isMax,
      favoriteProduceId: def.favoriteProduceId,
      aura: getGuestBondAura(def.id, xp),
    };
  }

  function giftProduceToGuest(state, guestId, produceId) {
    if (!state || typeof state !== 'object') {
      return { ok: false, reason: 'Invalid game state.' };
    }
    const g = ensureGuestState(state);
    const def = getGuestDef(guestId);
    if (!def) return { ok: false, reason: 'Unknown Story Guest.' };
    if (!g.unlocked.includes(def.id)) {
      return { ok: false, reason: `Recruit ${def.name} first before sharing gifts!` };
    }
    const prevXp = Math.max(0, Number(g.bondXp[def.id]) || 0);
    const prevLv = getGuestLevel(prevXp);
    if (prevLv >= MAX_GUEST_LEVEL) {
      return { ok: false, reason: `${def.name} is already at MAX Bond Lv.${MAX_GUEST_LEVEL}!` };
    }

    if (produceId === 'hearth_toast') {
      if ((state.gold || 0) < HEARTH_TOAST_COST) {
        return { ok: false, reason: `Need ${HEARTH_TOAST_COST}g for a Hearth Tea Toast.` };
      }
      state.gold -= HEARTH_TOAST_COST;
      const nextXp = prevXp + HEARTH_TOAST_XP;
      g.bondXp[def.id] = nextXp;
      const nextLv = getGuestLevel(nextXp);
      return {
        ok: true,
        kind: 'hearth_toast',
        guestId: def.id,
        guestName: def.name,
        isFavorite: false,
        xpGained: HEARTH_TOAST_XP,
        totalXp: nextXp,
        level: nextLv,
        leveledUp: nextLv > prevLv,
        bark: def.barkJoin,
        aura: getGuestBondAura(def.id, nextXp),
      };
    }

    const bag = state.orchard && state.orchard.produceBag;
    if (!bag || typeof bag !== 'object' || (bag[produceId] || 0) < 1) {
      return { ok: false, reason: 'No matching Orchard Produce in your basket!' };
    }
    bag[produceId] -= 1;
    if (typeof state.orchard.produce === 'number' && state.orchard.produce > 0) {
      state.orchard.produce = Math.max(0, state.orchard.produce - 1);
    }
    const isFavorite = produceId === def.favoriteProduceId;
    const xpGained = isFavorite ? FAVORITE_GIFT_XP : PRODUCE_GIFT_XP;
    const nextXp = prevXp + xpGained;
    g.bondXp[def.id] = nextXp;
    const nextLv = getGuestLevel(nextXp);
    return {
      ok: true,
      kind: 'produce',
      produceId,
      guestId: def.id,
      guestName: def.name,
      isFavorite,
      xpGained,
      totalXp: nextXp,
      level: nextLv,
      leveledUp: nextLv > prevLv,
      bark: isFavorite ? def.giftFavoriteBark : def.barkJoin,
      aura: getGuestBondAura(def.id, nextXp),
    };
  }

  function createDefaultGuestState() {
    return {
      unlocked: [],
      activeGuestId: null,
      bondXp: {},
    };
  }

  function getGuestDef(guestId) {
    return (guestId && STORY_GUESTS[guestId]) || null;
  }

  function ensureGuestState(state) {
    if (!state || typeof state !== 'object') return createDefaultGuestState();
    if (!state.storyGuests || typeof state.storyGuests !== 'object') {
      state.storyGuests = createDefaultGuestState();
    }
    const g = state.storyGuests;
    if (!Array.isArray(g.unlocked)) g.unlocked = [];
    if (!g.bondXp || typeof g.bondXp !== 'object') g.bondXp = {};
    g.unlocked = Array.from(new Set(g.unlocked.filter((id) => Boolean(STORY_GUESTS[id]))));
    if (g.activeGuestId && !g.unlocked.includes(g.activeGuestId)) {
      g.activeGuestId = null;
    }
    return g;
  }

  function unlockGuestsForCompletedQuests(state) {
    const g = ensureGuestState(state);
    const done = new Set((state && state.completedQuests) || []);
    const newlyUnlocked = [];
    for (const def of Object.values(STORY_GUESTS)) {
      if (g.unlocked.includes(def.id)) continue;
      if (done.has(def.unlockQuestId)) {
        g.unlocked.push(def.id);
        if (g.bondXp[def.id] === undefined) g.bondXp[def.id] = 0;
        newlyUnlocked.push(def);
      }
    }
    if (!g.activeGuestId && newlyUnlocked.length > 0) {
      g.activeGuestId = newlyUnlocked[0].id;
    }
    return newlyUnlocked;
  }

  function setActiveGuest(state, guestId) {
    const g = ensureGuestState(state);
    if (!guestId) {
      g.activeGuestId = null;
      return { ok: true, guest: null };
    }
    const def = getGuestDef(guestId);
    if (!def) return { ok: false, reason: 'Unknown Story Guest.' };
    if (!g.unlocked.includes(guestId)) {
      return { ok: false, reason: `Complete ${def.name}'s fairytale episode to recruit them!` };
    }
    g.activeGuestId = guestId;
    return { ok: true, guest: def };
  }

  function getGuestLevel(bondXp) {
    const xp = Math.max(0, Number(bondXp) || 0);
    return Math.min(MAX_GUEST_LEVEL, 1 + Math.floor(xp / 60));
  }

  function getGuestCombatProfile(guestId, bondXp) {
    const def = getGuestDef(guestId);
    if (!def) return null;
    const level = getGuestLevel(bondXp);
    const maxHp = def.baseHp + (level - 1) * 14;
    const atk = def.baseAtk + (level - 1) * 2;
    const aura = getGuestBondAura(guestId, bondXp);
    const uniteDmgBoost = level >= 5 ? 1.30 : level >= 3 ? 1.15 : 1.0;
    const uniteHealBoost = level >= 5 ? 1.40 : level >= 3 ? 1.20 : 1.0;
    const uniteStBonus = level >= 5 ? 10 : level >= 3 ? 5 : 0;
    const actionCd = Number((def.actionCd * (level >= 5 ? 0.85 : 1.0)).toFixed(2));
    const uniteArt = def.uniteArt
      ? {
          ...def.uniteArt,
          dmgMult: Number((def.uniteArt.dmgMult * uniteDmgBoost).toFixed(2)),
          healAmt: Math.round((def.uniteArt.healAmt || 0) * uniteHealBoost),
          stGain: (def.uniteArt.stGain || 0) + uniteStBonus,
        }
      : null;
    return {
      id: def.id,
      name: def.name,
      title: def.title,
      icon: def.icon,
      portrait: def.portrait,
      role: def.role,
      roleLabel: def.roleLabel,
      element: def.element,
      color: def.color,
      accent: def.accent,
      level,
      bondTier: aura.tier,
      bondAura: aura,
      hp: maxHp,
      maxHp,
      atk,
      actionCd,
      supportCd: def.supportCd,
      barkAction: def.barkAction,
      barkAttack: def.barkAttack,
      barkRevive: def.barkRevive,
      syncBark: def.syncBark,
      uniteArt,
    };
  }

  function awardGuestBattleXp(state, guestId, xpAmount) {
    const g = ensureGuestState(state);
    const id = guestId || g.activeGuestId;
    if (!id || !STORY_GUESTS[id] || !g.unlocked.includes(id)) {
      return { ok: false, leveledUp: false, level: 1 };
    }
    const prevXp = Math.max(0, Number(g.bondXp[id]) || 0);
    const prevLv = getGuestLevel(prevXp);
    const gain = Math.max(1, Math.round(Number(xpAmount) || 0));
    const nextXp = prevXp + gain;
    g.bondXp[id] = nextXp;
    const nextLv = getGuestLevel(nextXp);
    return {
      ok: true,
      guestId: id,
      guestName: STORY_GUESTS[id].name,
      xpGained: gain,
      totalXp: nextXp,
      level: nextLv,
      leveledUp: nextLv > prevLv,
    };
  }

  const api = {
    STORY_GUESTS,
    GUEST_IDS,
    MAX_GUEST_LEVEL,
    XP_PER_LEVEL,
    HEARTH_TOAST_COST,
    HEARTH_TOAST_XP,
    PRODUCE_GIFT_XP,
    FAVORITE_GIFT_XP,
    createDefaultGuestState,
    createEmptyAura,
    getGuestDef,
    ensureGuestState,
    unlockGuestsForCompletedQuests,
    setActiveGuest,
    getGuestLevel,
    getGuestBondAura,
    getActiveGuestAura,
    getGuestProgress,
    giftProduceToGuest,
    getGuestCombatProfile,
    awardGuestBattleXp,
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.LOM = root.LOM || {};
    root.LOM.StoryGuests = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
