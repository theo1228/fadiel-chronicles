(function (root) {
  'use strict';

  /**
   * Storybook Hearth Kitchen & Feast System for Fa'Diel Chronicles.
   * Zero-build UMD/IIFE module — Save Schema v7 compatible (additive backfill).
   *
   * Transforms all 10 Trent's Orchard produce varieties (4 Base + 6 Hybrid) +
   * Elemental Essences into multi-battle Party Feasts buffing Hero, Pet/Golem,
   * and Story Guest, with:
   *   - 10 Signature Fairytale Recipes (4 Everyday 3-battle / 6 Grand Hybrid 5-battle)
   *   - Experimental Pot (combine Produce + Essence to discover recipes safely)
   *   - ★ Masterpiece Quality Crits (+25% potency & +1 battle charge, boosted on matching Mana Day)
   *   - Serve Feast Now (+Full Heal, +15 Guest Bond XP & +1 Pet Bond Heart) OR Pack Bento storage
   *   - Permanent Star Chef Milestones (3 / 6 / 10 recipes -> +ATK, +Max HP, +Orchard Heal & +1 Feast charge)
   */

  const RECIPE_CATALOG = [
    // === 4 EVERYDAY DISHES (Base Orchard Produce, 3 Battles) ===
    {
      id: 'ember_dialaurel_skewer',
      name: 'Ember Dialaurel Skewer',
      icon: '🌶',
      tier: 'everyday',
      produceId: 'dialaurel',
      element: 'fire',
      goldCost: 15,
      baseBattles: 3,
      color: '#ff6b4a',
      buffs: { atkBonus: 3, defBonus: 0, hpBonus: 0, critBonus: 0.05, stMultBonus: 0, speedBonus: 0, lootBonusPct: 0, xpBonusPct: 0, hpRegen: 0, allyAtkMultBonus: 0.15, guestBondXpPct: 0 },
      desc: '+3 ATK · +5% Crit · +15% Pet/Golem ATK (3 Battles)',
      flavor: 'Char-glazed Dialaurel peppers skewered over glowing Hearth embers.',
    },
    {
      id: 'golden_carrot_potage',
      name: 'Golden Carrot Potage',
      icon: '🥕',
      tier: 'everyday',
      produceId: 'spiny_carrot',
      element: 'earth',
      goldCost: 15,
      baseBattles: 3,
      color: '#f4a261',
      buffs: { atkBonus: 0, defBonus: 4, hpBonus: 18, critBonus: 0, stMultBonus: 0, speedBonus: 0, lootBonusPct: 0, xpBonusPct: 0, hpRegen: 0.6, allyAtkMultBonus: 0, guestBondXpPct: 0 },
      desc: '+4 DEF · +18 Max HP · +0.6 HP/s Regen (3 Battles)',
      flavor: 'Velvety Spiny Carrot soup simmered with sweet Hillside herbs.',
    },
    {
      id: 'clover_lucky_scones',
      name: 'Clover Lucky Scones',
      icon: '🍀',
      tier: 'everyday',
      produceId: 'gold_clover',
      element: 'wind',
      goldCost: 15,
      baseBattles: 3,
      color: '#63e6be',
      buffs: { atkBonus: 0, defBonus: 0, hpBonus: 0, critBonus: 0, stMultBonus: 0, speedBonus: 0.08, lootBonusPct: 20, xpBonusPct: 25, hpRegen: 0, allyAtkMultBonus: 0, guestBondXpPct: 0 },
      desc: '+20% Loot · +25% XP · +8% Move Speed (3 Battles)',
      flavor: 'Flaky four-leaf scones baked until golden and fragrant.',
    },
    {
      id: 'bellgrape_honey_tart',
      name: 'Bellgrape Honey Tart',
      icon: '🍇',
      tier: 'everyday',
      produceId: 'bellgrapes',
      element: 'light',
      goldCost: 15,
      baseBattles: 3,
      color: '#ffd43b',
      buffs: { atkBonus: 2, defBonus: 2, hpBonus: 0, critBonus: 0, stMultBonus: 0.18, speedBonus: 0, lootBonusPct: 0, xpBonusPct: 0, hpRegen: 0, allyAtkMultBonus: 0, guestBondXpPct: 15 },
      desc: '+2 ATK · +2 DEF · +18% ST Charge · +15% Guest Bond XP (3 Battles)',
      flavor: 'Sunlit Bellgrapes folded into warm clover-honey pastry.',
    },

    // === 6 GRAND HYBRID FEASTS (Crossbred Orchard Hybrids, 5 Battles) ===
    {
      id: 'heart_mint_parfait',
      name: 'Heart Mint Parfait',
      icon: '🌿',
      tier: 'grand',
      produceId: 'heart_mint',
      element: 'water',
      goldCost: 30,
      baseBattles: 5,
      color: '#4dabf7',
      buffs: { atkBonus: 3, defBonus: 3, hpBonus: 0, critBonus: 0, stMultBonus: 0.22, speedBonus: 0, lootBonusPct: 0, xpBonusPct: 0, hpRegen: 0.8, allyAtkMultBonus: 0.1, guestBondXpPct: 10 },
      desc: '+3 ATK · +3 DEF · +22% ST · +0.8 HP/s Regen (5 Battles)',
      flavor: 'Layered chilled Heart Mint cream shimmering with Undine dew.',
    },
    {
      id: 'bumpkin_mana_stew',
      name: 'Bumpkin Mana Stew',
      icon: '🎃',
      tier: 'grand',
      produceId: 'bumpkin',
      element: 'fire',
      goldCost: 30,
      baseBattles: 5,
      color: '#ff8a4c',
      buffs: { atkBonus: 6, defBonus: 0, hpBonus: 0, critBonus: 0.08, stMultBonus: 0, speedBonus: 0, lootBonusPct: 12, xpBonusPct: 0, hpRegen: 0, allyAtkMultBonus: 0.2, guestBondXpPct: 0 },
      desc: '+6 ATK · +8% Crit · +20% Ally ATK · +12% Loot (5 Battles)',
      flavor: 'A roaring cauldron of spiced Bumpkin that fires up the whole party.',
    },
    {
      id: 'mangoelephant_roast',
      name: 'Mangoelephant Roast',
      icon: '🥭',
      tier: 'grand',
      produceId: 'mangoelephant',
      element: 'earth',
      goldCost: 30,
      baseBattles: 5,
      color: '#e6b84c',
      buffs: { atkBonus: 5, defBonus: 5, hpBonus: 30, critBonus: 0, stMultBonus: 0, speedBonus: 0, lootBonusPct: 0, xpBonusPct: 0, hpRegen: 0.4, allyAtkMultBonus: 0.2, guestBondXpPct: 0 },
      desc: '+5 ATK · +5 DEF · +30 Max HP · +20% Ally ATK (5 Battles)',
      flavor: 'Hearty glazed Mangoelephant platter fit for knights and Rabites alike.',
    },
    {
      id: 'loquat_shoe_crisp',
      name: 'Loquat-Shoe Crisp',
      icon: '👟',
      tier: 'grand',
      produceId: 'loquat_shoes',
      element: 'wind',
      goldCost: 30,
      baseBattles: 5,
      color: '#72efdd',
      buffs: { atkBonus: 2, defBonus: 0, hpBonus: 0, critBonus: 0.06, stMultBonus: 0, speedBonus: 0.12, lootBonusPct: 30, xpBonusPct: 25, hpRegen: 0, allyAtkMultBonus: 0, guestBondXpPct: 0 },
      desc: '+12% Speed · +30% Loot · +25% XP · +6% Crit (5 Battles)',
      flavor: 'Whisper-light cobbler crisp that puts Jinn wind in every stride.',
    },
    {
      id: 'citrullus_dew_sorbet',
      name: 'Citrullus Dew Sorbet',
      icon: '🍈',
      tier: 'grand',
      produceId: 'citrullus',
      element: 'water',
      goldCost: 30,
      baseBattles: 5,
      color: '#69db7c',
      buffs: { atkBonus: 0, defBonus: 6, hpBonus: 35, critBonus: 0, stMultBonus: 0.18, speedBonus: 0, lootBonusPct: 0, xpBonusPct: 0, hpRegen: 1.0, allyAtkMultBonus: 0, guestBondXpPct: 10 },
      desc: '+6 DEF · +35 Max HP · +1.0 HP/s Regen · +18% ST (5 Battles)',
      flavor: 'Frost-whipped Citrullus melon infused with restorative forest mist.',
    },
    {
      id: 'starburst_royal_banquet',
      name: 'Starburst Royal Banquet',
      icon: '🌟',
      tier: 'grand',
      produceId: 'starburst_fruit',
      element: 'dark',
      goldCost: 45,
      baseBattles: 5,
      color: '#c77dff',
      buffs: { atkBonus: 6, defBonus: 4, hpBonus: 25, critBonus: 0.08, stMultBonus: 0.25, speedBonus: 0.08, lootBonusPct: 25, xpBonusPct: 20, hpRegen: 0.6, allyAtkMultBonus: 0.25, guestBondXpPct: 25 },
      desc: '+6 ATK · +4 DEF · +25 HP · +8% Crit · +25% ST/Loot/Ally (5 Battles)',
      flavor: 'A luminous twilight feast fit for the Mana Tree\'s champions.',
    },
  ];

  const RECIPE_BY_ID = Object.fromEntries(RECIPE_CATALOG.map((r) => [r.id, r]));

  const STAR_CHEF_MILESTONES = [
    {
      id: 'hearth_apprentice',
      threshold: 3,
      title: 'Hearth Apprentice',
      icon: '🥄',
      bonusAtk: 1,
      bonusHp: 10,
      orchardHealBonusPct: 10,
      bonusFeastBattles: 0,
      desc: 'Permanent +1 ATK, +10 Max HP & +10% Orchard Fruit Heal.',
    },
    {
      id: 'storybook_culinarian',
      threshold: 6,
      title: 'Storybook Culinarian',
      icon: '🍳',
      bonusAtk: 2,
      bonusHp: 20,
      orchardHealBonusPct: 20,
      bonusFeastBattles: 0,
      desc: 'Permanent +2 ATK, +20 Max HP & +20% Orchard Fruit Heal.',
    },
    {
      id: 'grand_star_chef',
      threshold: 10,
      title: "Grand Star Chef of Fa'Diel",
      icon: '👨‍🍳',
      bonusAtk: 3,
      bonusHp: 30,
      orchardHealBonusPct: 30,
      bonusFeastBattles: 1,
      desc: 'Permanent +3 ATK, +30 Max HP, +30% Orchard Fruit Heal & +1 Base Feast Battle Charge!',
    },
  ];

  function createDefaultKitchenState() {
    return {
      pantrySpices: 2,
      nextBentoSeq: 2,
      activeFeast: null,
      bento: [
        {
          uid: 'bento_1',
          recipeId: 'bellgrape_honey_tart',
          masterpiece: false,
          battles: 3,
        },
      ],
      cookbook: {
        discoveredRecipes: ['bellgrape_honey_tart'],
        milestonesClaimed: [],
      },
      totalCooked: 0,
      totalMasterpieces: 0,
      totalFeastsServed: 0,
    };
  }

  function ensureKitchenState(state) {
    if (!state || typeof state !== 'object') return createDefaultKitchenState();
    const def = createDefaultKitchenState();
    if (!state.hearthKitchen || typeof state.hearthKitchen !== 'object') {
      state.hearthKitchen = def;
      return state.hearthKitchen;
    }
    const hk = state.hearthKitchen;
    if (typeof hk.pantrySpices !== 'number' || !Number.isFinite(hk.pantrySpices) || hk.pantrySpices < 0) {
      hk.pantrySpices = def.pantrySpices;
    }
    if (typeof hk.nextBentoSeq !== 'number' || !Number.isFinite(hk.nextBentoSeq) || hk.nextBentoSeq < 1) {
      hk.nextBentoSeq = def.nextBentoSeq;
    }
    if (hk.activeFeast && (!RECIPE_BY_ID[hk.activeFeast.recipeId] || (hk.activeFeast.battlesRemaining || 0) <= 0)) {
      hk.activeFeast = null;
    }
    if (!Array.isArray(hk.bento)) hk.bento = def.bento.slice();
    hk.bento = hk.bento
      .filter((b) => b && typeof b === 'object' && RECIPE_BY_ID[b.recipeId])
      .map((b, i) => ({
        uid: typeof b.uid === 'string' && b.uid ? b.uid : `bento_${i + 1}`,
        recipeId: b.recipeId,
        masterpiece: Boolean(b.masterpiece),
        battles: Math.max(1, Math.floor(b.battles || RECIPE_BY_ID[b.recipeId].baseBattles)),
      }));
    if (!hk.cookbook || typeof hk.cookbook !== 'object') {
      hk.cookbook = def.cookbook;
    } else {
      if (!Array.isArray(hk.cookbook.discoveredRecipes)) hk.cookbook.discoveredRecipes = [];
      hk.cookbook.discoveredRecipes = hk.cookbook.discoveredRecipes.filter((id) => Boolean(RECIPE_BY_ID[id]));
      if (!Array.isArray(hk.cookbook.milestonesClaimed)) hk.cookbook.milestonesClaimed = [];
    }
    if (typeof hk.totalCooked !== 'number' || !Number.isFinite(hk.totalCooked)) hk.totalCooked = 0;
    if (typeof hk.totalMasterpieces !== 'number' || !Number.isFinite(hk.totalMasterpieces)) hk.totalMasterpieces = 0;
    if (typeof hk.totalFeastsServed !== 'number' || !Number.isFinite(hk.totalFeastsServed)) hk.totalFeastsServed = 0;
    return hk;
  }

  function getChefBonuses(state) {
    const hk = ensureKitchenState(state);
    const count = hk.cookbook.discoveredRecipes.length;
    let best = null;
    for (const m of STAR_CHEF_MILESTONES) {
      if (count >= m.threshold) best = m;
    }
    return {
      discoveredCount: count,
      totalRecipes: RECIPE_CATALOG.length,
      tier: best ? STAR_CHEF_MILESTONES.indexOf(best) + 1 : 0,
      title: best ? best.title : 'Hearth Novice',
      icon: best ? best.icon : '🍲',
      bonusAtk: best ? best.bonusAtk : 0,
      bonusHp: best ? best.bonusHp : 0,
      orchardHealBonusPct: best ? best.orchardHealBonusPct : 0,
      bonusFeastBattles: best ? best.bonusFeastBattles : 0,
      nextMilestone: STAR_CHEF_MILESTONES.find((m) => count < m.threshold) || null,
    };
  }

  function _checkChefMilestones(state) {
    const hk = ensureKitchenState(state);
    const count = hk.cookbook.discoveredRecipes.length;
    const newlyUnlocked = [];
    for (const m of STAR_CHEF_MILESTONES) {
      if (count >= m.threshold && !hk.cookbook.milestonesClaimed.includes(m.id)) {
        hk.cookbook.milestonesClaimed.push(m.id);
        newlyUnlocked.push(m);
        if (Array.isArray(state.diary)) {
          state.diary.push(
            `${m.icon} STAR CHEF MILESTONE: "${m.title}" (${m.threshold}/10 Recipes)! ${m.desc}`
          );
        }
      }
    }
    return newlyUnlocked;
  }

  function computeMasterpieceChance(state, recipe, manaDayElement) {
    const chef = getChefBonuses(state);
    const base = 0.15 + chef.tier * 0.1;
    const dayBonus = manaDayElement && recipe && recipe.element === manaDayElement ? 0.35 : 0;
    return Math.min(0.85, Number((base + dayBonus).toFixed(2)));
  }

  function findRecipeByIngredients(produceId, element) {
    return RECIPE_CATALOG.find((r) => r.produceId === produceId && r.element === element) || null;
  }

  function scaleBuffs(buffs, isMasterpiece) {
    const mult = isMasterpiece ? 1.25 : 1.0;
    return {
      atkBonus: Math.round((buffs.atkBonus || 0) * mult),
      defBonus: Math.round((buffs.defBonus || 0) * mult),
      hpBonus: Math.round((buffs.hpBonus || 0) * mult),
      critBonus: Number(((buffs.critBonus || 0) * mult).toFixed(3)),
      stMultBonus: Number(((buffs.stMultBonus || 0) * mult).toFixed(3)),
      speedBonus: Number(((buffs.speedBonus || 0) * mult).toFixed(3)),
      lootBonusPct: Math.round((buffs.lootBonusPct || 0) * mult),
      xpBonusPct: Math.round((buffs.xpBonusPct || 0) * mult),
      hpRegen: Number(((buffs.hpRegen || 0) * mult).toFixed(2)),
      allyAtkMultBonus: Number(((buffs.allyAtkMultBonus || 0) * mult).toFixed(3)),
      guestBondXpPct: Math.round((buffs.guestBondXpPct || 0) * mult),
    };
  }

  /**
   * Cook a dish by recipeId.
   * Options: { packBento: boolean, manaDayElement: string, forceMasterpiece: boolean, rollFn: () => number }
   */
  function cookRecipe(state, recipeId, opts) {
    const hk = ensureKitchenState(state);
    const o = opts || {};
    const recipe = RECIPE_BY_ID[recipeId];
    if (!recipe) return { ok: false, reason: 'Unknown recipe.' };

    const bag = (state.orchard && state.orchard.produceBag) || {};
    const hasProduce = (bag[recipe.produceId] || 0) >= 1;
    const canUseSpice = recipe.tier === 'everyday' && !hasProduce && hk.pantrySpices >= 1;
    if (!hasProduce && !canUseSpice) {
      return {
        ok: false,
        reason: recipe.tier === 'everyday'
          ? `Need 1 ${recipe.produceId} from Trent's Orchard (or 1 Pantry Spice Pouch).`
          : `Need 1 crossbred ${recipe.produceId} from Trent's Orchard!`,
      };
    }
    const essHave = (state.essences && state.essences[recipe.element]) || 0;
    if (essHave < 1) {
      return { ok: false, reason: `Need 1 ${recipe.element} Essence to simmer ${recipe.name}.` };
    }
    if ((state.gold || 0) < recipe.goldCost) {
      return { ok: false, reason: `Need ${recipe.goldCost}g for Hearth seasoning.` };
    }

    // Consume ingredients
    if (hasProduce) {
      state.orchard.produceBag[recipe.produceId] -= 1;
    } else {
      hk.pantrySpices -= 1;
    }
    state.essences[recipe.element] = essHave - 1;
    state.gold -= recipe.goldCost;

    // Masterpiece quality roll
    const mpChance = computeMasterpieceChance(state, recipe, o.manaDayElement || null);
    const roll = typeof o.rollFn === 'function' ? o.rollFn() : Math.random();
    const masterpiece = o.forceMasterpiece === true ? true : (o.forceMasterpiece === false ? false : roll < mpChance);

    const chefBefore = getChefBonuses(state);
    const battles = recipe.baseBattles + (chefBefore.bonusFeastBattles || 0) + (masterpiece ? 1 : 0);

    hk.totalCooked += 1;
    if (masterpiece) hk.totalMasterpieces += 1;

    const firstDiscovery = !hk.cookbook.discoveredRecipes.includes(recipe.id);
    if (firstDiscovery) hk.cookbook.discoveredRecipes.push(recipe.id);
    const newlyUnlockedMilestones = _checkChefMilestones(state);

    if (o.packBento) {
      const uid = `bento_${hk.nextBentoSeq++}`;
      const bentoItem = { uid, recipeId: recipe.id, masterpiece, battles };
      hk.bento.push(bentoItem);
      if (Array.isArray(state.diary)) {
        state.diary.push(`🍱 Packed ${masterpiece ? '★ Masterpiece ' : ''}${recipe.icon} ${recipe.name} into the Bento Satchel (${battles} Battles)!`);
      }
      return {
        ok: true,
        packed: true,
        bento: bentoItem,
        recipe,
        masterpiece,
        battles,
        firstDiscovery,
        newlyUnlockedMilestones,
      };
    }

    // Serve immediately!
    const served = _activateFeastInternal(state, recipe, masterpiece, battles, o.StoryGuests);
    return {
      ok: true,
      packed: false,
      recipe,
      masterpiece,
      battles,
      activeFeast: served.activeFeast,
      guestXpResult: served.guestXpResult,
      petBond: served.petBond,
      firstDiscovery,
      newlyUnlockedMilestones,
    };
  }

  /** Experimental Pot: try combining any Produce + Elemental Essence without wasting ingredients on mismatch! */
  function cookExperimental(state, produceId, element, opts) {
    const match = findRecipeByIngredients(produceId, element);
    if (!match) {
      const byProd = RECIPE_CATALOG.find((r) => r.produceId === produceId);
      const hint = byProd
        ? `Hint: That produce sings best with ${byProd.element.toUpperCase()} Essence!`
        : 'Try pairing one of Trent\'s 10 Orchard varieties with an Elemental Essence.';
      return { ok: false, mismatch: true, reason: `No fairytale recipe matches that pairing — ingredients saved! ${hint}` };
    }
    return cookRecipe(state, match.id, opts);
  }

  function _activateFeastInternal(state, recipe, masterpiece, battles, StoryGuests) {
    const hk = ensureKitchenState(state);
    const scaled = scaleBuffs(recipe.buffs, masterpiece);
    hk.activeFeast = {
      recipeId: recipe.id,
      name: recipe.name,
      icon: recipe.icon,
      color: recipe.color,
      element: recipe.element,
      masterpiece: Boolean(masterpiece),
      battlesRemaining: Math.max(1, battles),
      maxBattles: Math.max(1, battles),
      buffs: scaled,
    };
    hk.totalFeastsServed += 1;

    // Dining together: Full-heal Hero, +1 Pet Bond Heart, +15 active Story Guest Bond XP!
    if (state.hero) {
      state.hero.hp = state.hero.maxHp;
    }
    let petBond = null;
    if (state.corral) {
      state.corral.petBond = Math.min(5, (state.corral.petBond || 1) + 1);
      petBond = state.corral.petBond;
    }
    let guestXpResult = null;
    if (StoryGuests && state.storyGuests && state.storyGuests.activeGuestId && typeof StoryGuests.awardGuestBattleXp === 'function') {
      guestXpResult = StoryGuests.awardGuestBattleXp(state, state.storyGuests.activeGuestId, 15);
    }
    if (Array.isArray(state.diary)) {
      state.diary.push(
        `🍲 Served ${masterpiece ? '★ Masterpiece ' : ''}${recipe.icon} ${recipe.name} (${battles} Battles)! Party restored & bonded around the Hearth!`
      );
    }
    return { activeFeast: hk.activeFeast, guestXpResult, petBond };
  }

  function serveBento(state, uid, StoryGuests) {
    const hk = ensureKitchenState(state);
    const idx = hk.bento.findIndex((b) => b.uid === uid);
    if (idx < 0) return { ok: false, reason: 'Bento dish not found in satchel.' };
    const item = hk.bento.splice(idx, 1)[0];
    const recipe = RECIPE_BY_ID[item.recipeId];
    if (!recipe) return { ok: false, reason: 'Unknown dish recipe.' };
    const served = _activateFeastInternal(state, recipe, item.masterpiece, item.battles, StoryGuests);
    return {
      ok: true,
      recipe,
      masterpiece: item.masterpiece,
      activeFeast: served.activeFeast,
      guestXpResult: served.guestXpResult,
      petBond: served.petBond,
    };
  }

  /** Decrement active Feast battle counter by 1 on real encounter clear (sparing Sparring Dojo!) */
  function consumeFeastBattle(state, opts) {
    const hk = ensureKitchenState(state);
    const o = opts || {};
    if (o.isDojo) return { consumed: false, remaining: hk.activeFeast ? hk.activeFeast.battlesRemaining : 0 };
    if (!hk.activeFeast || hk.activeFeast.battlesRemaining <= 0) {
      hk.activeFeast = null;
      return { consumed: false, remaining: 0 };
    }
    hk.activeFeast.battlesRemaining -= 1;
    const rem = hk.activeFeast.battlesRemaining;
    const expired = rem <= 0;
    const expiredName = hk.activeFeast.name;
    if (expired) {
      hk.activeFeast = null;
    }
    return { consumed: true, remaining: Math.max(0, rem), expired, expiredName };
  }

  function summarizeKitchenBonuses(state) {
    const hk = ensureKitchenState(state);
    const chef = getChefBonuses(state);
    const f = hk.activeFeast && hk.activeFeast.battlesRemaining > 0 ? hk.activeFeast : null;
    const fb = (f && f.buffs) || {};
    return {
      chef,
      activeFeast: f ? Object.assign({}, f) : null,
      atkBonus: (chef.bonusAtk || 0) + (fb.atkBonus || 0),
      defBonus: fb.defBonus || 0,
      hpBonus: (chef.bonusHp || 0) + (fb.hpBonus || 0),
      critBonus: fb.critBonus || 0,
      stMultBonus: fb.stMultBonus || 0,
      speedBonus: fb.speedBonus || 0,
      lootBonusPct: fb.lootBonusPct || 0,
      xpBonusPct: fb.xpBonusPct || 0,
      hpRegen: fb.hpRegen || 0,
      allyAtkMultBonus: fb.allyAtkMultBonus || 0,
      guestBondXpPct: fb.guestBondXpPct || 0,
      orchardHealBonusPct: chef.orchardHealBonusPct || 0,
    };
  }

  function summarizeKitchen(state, manaDayElement) {
    const hk = ensureKitchenState(state);
    const bonuses = summarizeKitchenBonuses(state);
    const bag = (state && state.orchard && state.orchard.produceBag) || {};
    return {
      pantrySpices: hk.pantrySpices,
      activeFeast: bonuses.activeFeast,
      bento: hk.bento.map((b) => {
        const rec = RECIPE_BY_ID[b.recipeId];
        return Object.assign({}, b, {
          name: rec ? rec.name : b.recipeId,
          icon: rec ? rec.icon : '🍱',
          color: rec ? rec.color : '#ffd43b',
          desc: rec ? rec.desc : '',
        });
      }),
      recipes: RECIPE_CATALOG.map((r) => ({
        ...r,
        discovered: hk.cookbook.discoveredRecipes.includes(r.id),
        produceCount: bag[r.produceId] || 0,
        canUseSpice: r.tier === 'everyday' && (bag[r.produceId] || 0) < 1 && hk.pantrySpices >= 1,
        masterpieceChancePct: Math.round(computeMasterpieceChance(state, r, manaDayElement) * 100),
      })),
      chef: bonuses.chef,
      bonuses,
      milestones: STAR_CHEF_MILESTONES.map((m) =>
        Object.assign({}, m, { unlocked: bonuses.chef.discoveredCount >= m.threshold })
      ),
      totalCooked: hk.totalCooked,
      totalMasterpieces: hk.totalMasterpieces,
      totalFeastsServed: hk.totalFeastsServed,
    };
  }

  const api = {
    RECIPE_CATALOG,
    RECIPE_BY_ID,
    STAR_CHEF_MILESTONES,
    createDefaultKitchenState,
    ensureKitchenState,
    getChefBonuses,
    computeMasterpieceChance,
    findRecipeByIngredients,
    scaleBuffs,
    cookRecipe,
    cookExperimental,
    serveBento,
    consumeFeastBattle,
    summarizeKitchenBonuses,
    summarizeKitchen,
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.LOM = root.LOM || {};
    root.LOM.HearthKitchen = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
