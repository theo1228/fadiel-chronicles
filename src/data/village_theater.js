(function (root) {
  'use strict';

  /**
   * Living Home Village & Cactus Storybook Theater for Fa'Diel Chronicles.
   * Zero-build UMD/IIFE module — Save Schema v7 compatible (additive backfill).
   *
   * - 12 Iconic Fa'Diel Townfolk with deterministic 3-per-Mana-Day Town Square visits.
   * - Free Daily Chat (+1 Heart & gift) + 1 Daily Favor Exchange (+2 Hearts & cross-system reward).
   * - Lv.1-5 Friendship Hearts per villager, Active Townfolk Combat Blessing &
   *   3 Permanent Village Harmony Milestones (6 / 18 / 36 total Hearts).
   * - Dual Illustrated Storybook Replay Theater for all 100 Cactus Poems &
   *   all 35 Playable Land Crossroads Episodes with live Soundtrack Mood selector.
   */

  const TOWNFOLK_CAST = [
    {
      id: 'sir_kettleton', name: 'Sir Kettleton', role: 'Dramatic Talking Teapot', icon: '🫖', color: '#ffd43b',
      vignette: '"Steeped to perfection! Nothing fuels a grand adventure like whistling Earl Grey!"',
      chatGold: 20, chatEssence: 'water',
      favorCostGold: 30, favorRewardKind: 'spice', favorLabel: '+2 Hearth Pantry Spices',
      blessingName: 'Royal Tea Warmth', blessingDesc: '+15 Max HP & +12% Orchard Heal',
      blessing: { hpBonus: 15, orchardHealPct: 12 },
    },
    {
      id: 'lil_sprout', name: 'Lil\' Sprout', role: 'Cactus Chronicler', icon: '🌵', color: '#82c91e',
      vignette: '"Psst! I scribbled a brand-new verse in your diary while the moonlight shone!"',
      chatGold: 15, chatEssence: 'earth',
      favorCostGold: 25, favorRewardKind: 'seed', favorLabel: '+2 Round Orchard Seeds',
      blessingName: 'Cactus Ballad', blessingDesc: '+0.4 HP/s Regen & +8% Loot',
      blessing: { hpRegen: 0.4, lootBonusPct: 8 },
    },
    {
      id: 'trent', name: 'Trent', role: 'Orchard Treant Elder', icon: '🌳', color: '#51cf66',
      vignette: '"The sap sings sweet today, traveler. Tend your roots and the boughs will answer."',
      chatGold: 20, chatEssence: 'earth',
      favorCostGold: 35, favorRewardKind: 'seed_pack', favorLabel: '+1 All-4 Orchard Seed Pack',
      blessingName: 'Bountiful Canopy', blessingDesc: '+20 Max HP & +0.4 HP/s Regen',
      blessing: { hpBonus: 20, hpRegen: 0.4 },
    },
    {
      id: 'peddler_pip', name: 'Peddler Pip', role: 'Wandering Bazaar Fox', icon: '🦊', color: '#ff922b',
      vignette: '"Shiny trinkets, rare bargains—only the finest curiosities for my favorite Hero!"',
      chatGold: 30, chatEssence: 'wind',
      favorCostGold: 40, favorRewardKind: 'egg', favorLabel: '+1 Mystery Monster Egg',
      blessingName: 'Bazaar Fortune', blessingDesc: '+15% Loot Bonus & +3% Crit',
      blessing: { lootBonusPct: 15, critBonus: 0.03 },
    },
    {
      id: 'daena', name: 'Daena', role: 'Gato Martial Monk', icon: '🥋', color: '#ff6b4a',
      vignette: '"Strike with conviction, breathe with grace. Shall we spar a round before dusk?"',
      chatGold: 20, chatEssence: 'fire',
      favorCostGold: 40, favorRewardKind: 'spirit_coin', favorLabel: '+1 Spirit Coin',
      blessingName: 'Gato Fist Focus', blessingDesc: '+3 Hero ATK & +4% Crit',
      blessing: { atkBonus: 3, critBonus: 0.04 },
    },
    {
      id: 'elazul', name: 'Elazul', role: 'Jumi Knight of Lapis', icon: '💎', color: '#4dabf7',
      vignette: '"As long as a single Jumi core shines, my blade will guard its starlight."',
      chatGold: 25, chatEssence: 'light',
      favorCostGold: 45, favorRewardKind: 'jumi_shard', favorLabel: '+1 Raw Jumi Shard',
      blessingName: 'Lapis Knight Oath', blessingDesc: '+3 Hero ATK & +8% Boss DMG',
      blessing: { atkBonus: 3, bossDmgPct: 8 },
    },
    {
      id: 'pearl', name: 'Lady Pearl', role: 'Gentle Jumi Maiden', icon: '🦪', color: '#ffe066',
      vignette: '"The village breeze feels so gentle... thank you for making this treehouse feel like home."',
      chatGold: 20, chatEssence: 'light',
      favorCostGold: 45, favorRewardKind: 'jumi_shard', favorLabel: '+1 Raw Jumi Shard',
      blessingName: 'Pearl Sanctuary', blessingDesc: '+3 DEF, +15 Max HP & +8% ST',
      blessing: { defBonus: 3, hpBonus: 15, stMultBonus: 0.08 },
    },
    {
      id: 'captain_dune', name: 'Captain Dune', role: 'Sand-Skiff Corsair', icon: '🏜', color: '#f59f00',
      vignette: '"Duma\'s dunes shift every sunset, matey—keep your compass pointed toward glory!"',
      chatGold: 25, chatEssence: 'wind',
      favorCostGold: 40, favorRewardKind: 'astral_petal', favorLabel: '+2 Astral Petals',
      blessingName: 'Tailwind Stride', blessingDesc: '+6% Move Speed & +10% Loot',
      blessing: { speedBonus: 0.06, lootBonusPct: 10 },
    },
    {
      id: 'sister_prism', name: 'Sister Prism', role: 'Cathedral Chorister', icon: '🔔', color: '#b197fc',
      vignette: '"Listen closely—every Land on your map hums its own note in Fa\'Diel\'s choir."',
      chatGold: 20, chatEssence: 'dark',
      favorCostGold: 40, favorRewardKind: 'spirit_coin', favorLabel: '+1 Spirit Coin',
      blessingName: 'Cathedral Choir', blessingDesc: '+6 Instrument Power & +10% ST',
      blessing: { instBonus: 6, stMultBonus: 0.10 },
    },
    {
      id: 'first_mate_bones', name: 'First Mate Bones', role: 'SS Buccaneer Bosun', icon: '☠', color: '#74c0fc',
      vignette: '"Arr! Me bones rattle whenever a Legendary Boss stirs beyond the horizon!"',
      chatGold: 25, chatEssence: 'water',
      favorCostGold: 45, favorRewardKind: 'material', favorLabel: '+1 Star Quartz',
      blessingName: 'Buccaneer Broadside', blessingDesc: '+2 Hero ATK & +10% Boss DMG',
      blessing: { atkBonus: 2, bossDmgPct: 10 },
    },
    {
      id: 'niccolo', name: 'Niccolo', role: 'Enterprising Rabbit Merchant', icon: '🐰', color: '#e8b931',
      vignette: '"A fair trade makes two smiling friends—and maybe a tiny profit for Niccolo!"',
      chatGold: 35, chatEssence: 'earth',
      favorCostGold: 35, favorRewardKind: 'spice', favorLabel: '+2 Hearth Pantry Spices',
      blessingName: 'Merchant Savvy', blessingDesc: '+18% Loot Bonus & +1 Hero ATK',
      blessing: { lootBonusPct: 18, atkBonus: 1 },
    },
    {
      id: 'watts_smith', name: 'Master Watts', role: 'Dwarven Hammer Artisan', icon: '🔨', color: '#e05834',
      vignette: '"Strike the anvil while the Mana glows hot! A good blade remembers its smith."',
      chatGold: 25, chatEssence: 'fire',
      favorCostGold: 45, favorRewardKind: 'material', favorLabel: '+1 Star Quartz',
      blessingName: 'Anvil Tempering', blessingDesc: '+4 Hero ATK & +2 DEF',
      blessing: { atkBonus: 4, defBonus: 2 },
    },
  ];

  const TOWNFOLK_BY_ID = Object.fromEntries(TOWNFOLK_CAST.map((v) => [v.id, v]));

  const HARMONY_MILESTONES = [
    { threshold: 6,  id: 'vh_6',  title: 'Friendly Neighbor',          icon: '🏡', bonusAtk: 1, bonusHp: 12, bonusLootPct: 5,  bonusCrit: 0.0,  desc: 'Reach 6 Total Village Hearts: +1 ATK, +12 Max HP & +5% Loot.' },
    { threshold: 18, id: 'vh_18', title: 'Heart of Hillside',          icon: '💛', bonusAtk: 2, bonusHp: 25, bonusLootPct: 10, bonusCrit: 0.03, desc: 'Reach 18 Total Village Hearts: +2 ATK, +25 Max HP, +10% Loot & +3% Crit.' },
    { threshold: 36, id: 'vh_36', title: 'Beloved Legend of Fa\'Diel', icon: '👑', bonusAtk: 4, bonusHp: 45, bonusLootPct: 18, bonusCrit: 0.06, desc: 'Reach 36 Total Village Hearts: +4 ATK, +45 Max HP, +18% Loot & +6% Crit.' },
  ];

  const THEATER_MOODS = [
    { id: 'town',      name: 'Hillside Waltz',    icon: '🏡' },
    { id: 'overworld', name: 'World Map Overture',icon: '🗺' },
    { id: 'dungeon',   name: 'Whispering Forest', icon: '🌿' },
    { id: 'boss',      name: 'Baroque Showdown',  icon: '👑' },
    { id: 'ending',    name: 'Mana Tree Ballad',  icon: '🌟' },
  ];

  function createDefaultVillageState() {
    return {
      hearts: {},
      chattedDay: {},
      favoredDay: {},
      activeBlessingId: null,
      totalChats: 0,
      totalFavors: 0,
      theaterReplays: 0,
    };
  }

  function ensureVillageState(state) {
    if (!state || typeof state !== 'object') return createDefaultVillageState();
    const def = createDefaultVillageState();
    if (!state.villageTheater || typeof state.villageTheater !== 'object') {
      state.villageTheater = def;
      return state.villageTheater;
    }
    const vt = state.villageTheater;
    if (!vt.hearts || typeof vt.hearts !== 'object') vt.hearts = {};
    for (const k of Object.keys(vt.hearts)) {
      if (!TOWNFOLK_BY_ID[k] || typeof vt.hearts[k] !== 'number' || vt.hearts[k] < 0) delete vt.hearts[k];
      else vt.hearts[k] = Math.min(5, Math.floor(vt.hearts[k]));
    }
    if (!vt.chattedDay || typeof vt.chattedDay !== 'object') vt.chattedDay = {};
    if (!vt.favoredDay || typeof vt.favoredDay !== 'object') vt.favoredDay = {};
    if (vt.activeBlessingId !== null && (!TOWNFOLK_BY_ID[vt.activeBlessingId] || !(vt.hearts[vt.activeBlessingId] >= 1))) {
      vt.activeBlessingId = null;
    }
    if (typeof vt.totalChats !== 'number' || !Number.isFinite(vt.totalChats)) vt.totalChats = 0;
    if (typeof vt.totalFavors !== 'number' || !Number.isFinite(vt.totalFavors)) vt.totalFavors = 0;
    if (typeof vt.theaterReplays !== 'number' || !Number.isFinite(vt.theaterReplays)) vt.theaterReplays = 0;
    return vt;
  }

  function getDailyVisitors(dayIdx) {
    const d = Math.abs(Math.floor(dayIdx || 0));
    const n = TOWNFOLK_CAST.length;
    const start = (d * 3) % n;
    return [
      TOWNFOLK_CAST[start % n],
      TOWNFOLK_CAST[(start + 4) % n],
      TOWNFOLK_CAST[(start + 8) % n],
    ];
  }

  function chatWithVillager(state, villagerId) {
    const vt = ensureVillageState(state);
    const v = TOWNFOLK_BY_ID[villagerId];
    if (!v) return { ok: false, reason: 'Unknown townfolk.' };
    const today = typeof state.daysPassed === 'number' ? state.daysPassed : 0;
    if (vt.chattedDay[villagerId] === today) {
      return { ok: false, reason: `Already chatted with ${v.name} today!` };
    }
    vt.chattedDay[villagerId] = today;
    vt.hearts[villagerId] = Math.min(5, (vt.hearts[villagerId] || 0) + 1);
    vt.totalChats += 1;
    state.gold = (state.gold || 0) + v.chatGold;
    state.essences = state.essences || {};
    state.essences[v.chatEssence] = (state.essences[v.chatEssence] || 0) + 1;
    if (Array.isArray(state.diary)) {
      state.diary.push(`🎭 Hillside Village: Chatted with ${v.icon} ${v.name} (❤️${vt.hearts[villagerId]}/5) — gifted +${v.chatGold}g & +1 ${v.chatEssence.toUpperCase()} Essence!`);
    }
    return { ok: true, villager: v, hearts: vt.hearts[villagerId], goldGain: v.chatGold, essence: v.chatEssence };
  }

  function fulfillVillagerFavor(state, villagerId) {
    const vt = ensureVillageState(state);
    const v = TOWNFOLK_BY_ID[villagerId];
    if (!v) return { ok: false, reason: 'Unknown townfolk.' };
    const today = typeof state.daysPassed === 'number' ? state.daysPassed : 0;
    if (vt.favoredDay[villagerId] === today) {
      return { ok: false, reason: `Already fulfilled ${v.name}'s favor today!` };
    }
    const gold = state.gold || 0;
    if (gold < v.favorCostGold) {
      return { ok: false, reason: `Need ${v.favorCostGold}g to help ${v.name} (have ${gold}g).` };
    }
    state.gold = gold - v.favorCostGold;
    vt.favoredDay[villagerId] = today;
    vt.hearts[villagerId] = Math.min(5, (vt.hearts[villagerId] || 0) + 2);
    vt.totalFavors += 1;

    if (v.favorRewardKind === 'spice' && state.hearthKitchen) {
      state.hearthKitchen.pantrySpices = (state.hearthKitchen.pantrySpices || 0) + 2;
    } else if (v.favorRewardKind === 'seed' && state.orchard && state.orchard.seeds) {
      state.orchard.seeds.round_seed = (state.orchard.seeds.round_seed || 0) + 2;
    } else if (v.favorRewardKind === 'seed_pack' && state.orchard && state.orchard.seeds) {
      for (const sId of ['round_seed', 'crooked_seed', 'spiny_seed', 'oblong_seed']) {
        state.orchard.seeds[sId] = (state.orchard.seeds[sId] || 0) + 1;
      }
    } else if (v.favorRewardKind === 'egg' && state.corral) {
      state.corral.eggs = (state.corral.eggs || 0) + 1;
    } else if (v.favorRewardKind === 'spirit_coin') {
      state.spiritCoins = (state.spiritCoins || 0) + 1;
    } else if (v.favorRewardKind === 'jumi_shard' && state.jumiWorkshop) {
      state.jumiWorkshop.shards = (state.jumiWorkshop.shards || 0) + 1;
      state.jumiWorkshop.totalShardsFound = (state.jumiWorkshop.totalShardsFound || 0) + 1;
    } else if (v.favorRewardKind === 'astral_petal' && state.manaLabyrinth) {
      state.manaLabyrinth.astralPetals = (state.manaLabyrinth.astralPetals || 0) + 2;
      state.manaLabyrinth.totalPetalsEarned = (state.manaLabyrinth.totalPetalsEarned || 0) + 2;
    } else if (v.favorRewardKind === 'material') {
      state.materials = state.materials || {};
      state.materials.star_quartz = (state.materials.star_quartz || 0) + 1;
    }

    if (Array.isArray(state.diary)) {
      state.diary.push(`🎭 Village Favor: Helped ${v.icon} ${v.name} (❤️${vt.hearts[villagerId]}/5) → received ${v.favorLabel}!`);
    }
    return { ok: true, villager: v, hearts: vt.hearts[villagerId], rewardLabel: v.favorLabel };
  }

  function setActiveVillagerBlessing(state, villagerId) {
    const vt = ensureVillageState(state);
    if (villagerId === null || villagerId === '') {
      vt.activeBlessingId = null;
      return { ok: true, activeBlessingId: null };
    }
    const v = TOWNFOLK_BY_ID[villagerId];
    if (!v) return { ok: false, reason: 'Unknown townfolk.' };
    if (!(vt.hearts[villagerId] >= 1)) {
      return { ok: false, reason: `Befriend ${v.name} (❤️1+) first to receive their blessing!` };
    }
    vt.activeBlessingId = villagerId;
    return { ok: true, activeBlessingId: villagerId, villager: v };
  }

  function getVillageBonuses(state) {
    const vt = ensureVillageState(state);
    const totalHearts = Object.values(vt.hearts).reduce((a, b) => a + b, 0);
    const maxHearts = TOWNFOLK_CAST.length * 5;
    let msAtk = 0;
    let msHp = 0;
    let msLoot = 0;
    let msCrit = 0;
    let harmonyTitle = 'New Arrival';
    for (const ms of HARMONY_MILESTONES) {
      if (totalHearts >= ms.threshold) {
        msAtk = ms.bonusAtk;
        msHp = ms.bonusHp;
        msLoot = ms.bonusLootPct;
        msCrit = ms.bonusCrit;
        harmonyTitle = ms.title;
      }
    }

    const activeVillager = vt.activeBlessingId ? TOWNFOLK_BY_ID[vt.activeBlessingId] : null;
    const vb = activeVillager ? (activeVillager.blessing || {}) : {};

    return {
      totalHearts,
      maxHearts,
      harmonyTitle,
      activeVillager,
      atkBonus: msAtk + (vb.atkBonus || 0),
      defBonus: vb.defBonus || 0,
      hpBonus: msHp + (vb.hpBonus || 0),
      critBonus: Number((msCrit + (vb.critBonus || 0)).toFixed(3)),
      stMultBonus: Number((vb.stMultBonus || 0).toFixed(3)),
      speedBonus: Number((vb.speedBonus || 0).toFixed(3)),
      instBonus: vb.instBonus || 0,
      hpRegen: Number((vb.hpRegen || 0).toFixed(2)),
      lootBonusPct: msLoot + (vb.lootBonusPct || 0),
      orchardHealPct: vb.orchardHealPct || 0,
      bossDmgPct: vb.bossDmgPct || 0,
    };
  }

  function buildTheaterArchive(state, Schemas, FairytaleChronicles) {
    const completed = new Set((state && state.completedQuests) || []);
    const placed = (state && state.placedArtifacts) || {};
    const poemsMap = (FairytaleChronicles && FairytaleChronicles.CACTUS_POEMS) || (Schemas && Schemas.CACTUS_POEMS) || {};
    const eventsMap = (FairytaleChronicles && FairytaleChronicles.STORYBOOK_EVENTS) || (Schemas && Schemas.STORYBOOK_EVENTS) || {};
    const quests = (Schemas && Array.isArray(Schemas.QUESTS)) ? Schemas.QUESTS : [];
    const artifacts = (Schemas && Schemas.ARTIFACTS) || {};

    const poems = quests.map((q) => ({
      questId: q.id,
      title: q.title,
      arc: q.arc || 'Storybook Tale',
      npcName: q.npcName || 'Lil\' Sprout',
      unlocked: completed.has(q.id),
      poem: poemsMap[q.id] || q.outroLine || 'A quiet fairytale waiting to be sung.',
    }));

    const crossroads = Object.keys(eventsMap).map((artId) => {
      const ev = eventsMap[artId];
      const art = artifacts[artId] || { id: artId, landName: artId, icon: '🗺' };
      return {
        artifactId: artId,
        landName: art.landName || artId,
        icon: art.icon || '🗺',
        unlocked: Boolean(placed[artId]),
        speaker: ev.speaker || 'Storyteller',
        title: ev.title || art.landName,
        body: ev.body || '',
        choices: Array.isArray(ev.choices) ? ev.choices : [],
      };
    });

    return { poems, crossroads, moods: THEATER_MOODS };
  }

  function summarizeVillageTheater(state, Schemas, FairytaleChronicles) {
    const vt = ensureVillageState(state);
    const today = typeof state.daysPassed === 'number' ? state.daysPassed : 0;
    const bonuses = getVillageBonuses(state);
    const visitors = getDailyVisitors(today).map((v) =>
      Object.assign({}, v, {
        hearts: vt.hearts[v.id] || 0,
        chattedToday: vt.chattedDay[v.id] === today,
        favoredToday: vt.favoredDay[v.id] === today,
        isActiveBlessing: vt.activeBlessingId === v.id,
      })
    );
    const allCast = TOWNFOLK_CAST.map((v) =>
      Object.assign({}, v, {
        hearts: vt.hearts[v.id] || 0,
        isActiveBlessing: vt.activeBlessingId === v.id,
      })
    );
    const archive = buildTheaterArchive(state, Schemas, FairytaleChronicles);
    return {
      today,
      gold: (state && state.gold) || 0,
      bonuses,
      visitors,
      allCast,
      archive,
      milestones: HARMONY_MILESTONES.map((m) => Object.assign({}, m, { unlocked: bonuses.totalHearts >= m.threshold })),
    };
  }

  const api = {
    TOWNFOLK_CAST,
    TOWNFOLK_BY_ID,
    HARMONY_MILESTONES,
    THEATER_MOODS,
    createDefaultVillageState,
    ensureVillageState,
    getDailyVisitors,
    chatWithVillager,
    fulfillVillagerFavor,
    setActiveVillagerBlessing,
    getVillageBonuses,
    buildTheaterArchive,
    summarizeVillageTheater,
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.LOM = root.LOM || {};
    root.LOM.VillageTheater = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
