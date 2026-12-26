(function (root) {
  'use strict';

  /**
   * Fa'Diel Fishing Pier & River Catch Almanac
   * - 4 Storybook Fishing Spots (Hillside Creek, Polpota Harbor Pier, Lake Kilma Depths, Astral Mana Falls)
   * - 4 Bait Tiers (Free River Worm, Orchard Berry Lure, Elemental Mana Jig, Starlight Royal Lure)
   * - 12 Bespoke Mana Fish & Legendary Leviathans (6 Elements x 2, Crown Size records, Sell or Fillet)
   * - Interactive Sweet-Spot Timing evaluation (Perfect / Good / Slip) + 1-Click Quick-Cast
   * - Aquarium Featured Trophy Aura (1 active slot) + 3 Permanent Master Angler Milestones (4 / 8 / 12)
   * - Daily First-Catch Tide Bonus (+25g & +1 Pantry Spice once per Mana Day)
   */

  const FISHING_SPOTS = [
    {
      id: 'hillside_creek',
      name: 'Hillside Creek',
      icon: '🌿',
      elements: ['earth', 'water'],
      color: '#69db7c',
      bgTint: 'linear-gradient(135deg, rgba(105,219,124,0.22), rgba(77,171,247,0.22))',
      sweetSpotWidth: 0.30,
      barSpeed: 0.95,
      desc: 'Tranquil mossy stream below the Home Treehouse — gentle current & sweet freshwater catches.',
    },
    {
      id: 'polpota_harbor',
      name: 'Polpota Harbor Pier',
      icon: '🌊',
      elements: ['water', 'wind'],
      color: '#4dabf7',
      bgTint: 'linear-gradient(135deg, rgba(77,171,247,0.24), rgba(99,230,190,0.22))',
      sweetSpotWidth: 0.25,
      barSpeed: 1.18,
      desc: 'Breezy coastal boardwalk where shimmering gale-mackerel & sea-lanterns ride the salt tide.',
    },
    {
      id: 'lake_kilma',
      name: 'Lake Kilma Depths',
      icon: '💎',
      elements: ['light', 'water'],
      color: '#ffd43b',
      bgTint: 'linear-gradient(135deg, rgba(255,212,59,0.22), rgba(116,192,252,0.24))',
      sweetSpotWidth: 0.22,
      barSpeed: 1.35,
      desc: 'Sun-dappled crystalline alpine waters home to prism trout & luminous pearl nautili.',
    },
    {
      id: 'astral_falls',
      name: 'Astral Mana Falls',
      icon: '🌌',
      elements: ['dark', 'fire'],
      color: '#b197fc',
      bgTint: 'linear-gradient(135deg, rgba(177,151,252,0.25), rgba(255,146,43,0.22))',
      sweetSpotWidth: 0.18,
      barSpeed: 1.55,
      desc: 'Starlit cascade where mythic Mana Koi & Abyssal Leviathan Eels breach the surface!',
    },
  ];

  const SPOT_BY_ID = Object.fromEntries(FISHING_SPOTS.map((s) => [s.id, s]));

  const BAITS = [
    {
      id: 'river_worm',
      name: 'River Worm',
      icon: '🪱',
      costKind: 'free',
      rarityBoost: 0,
      sizeBoostPct: 0,
      desc: 'Always free from the Treehouse garden — dependable everyday cast.',
    },
    {
      id: 'orchard_lure',
      name: 'Orchard Berry Lure',
      icon: '🍇',
      costKind: 'produce',
      rarityBoost: 0.25,
      sizeBoostPct: 12,
      desc: 'Uses 1 Orchard Produce: +25% Rare/Epic chance & +12% Catch Size!',
    },
    {
      id: 'mana_jig',
      name: 'Elemental Mana Jig',
      icon: '✨',
      costKind: 'essence',
      rarityBoost: 0.35,
      sizeBoostPct: 18,
      desc: 'Uses 1 Spot-Element Essence: +35% Rare/Epic chance & +18% Catch Size!',
    },
    {
      id: 'starlight_lure',
      name: 'Starlight Royal Lure',
      icon: '🌟',
      costKind: 'spice_or_gold',
      goldFallback: 40,
      rarityBoost: 0.55,
      sizeBoostPct: 28,
      desc: 'Uses 1 Pantry Spice (or 40g): +55% Epic/Legendary chance & +28% Crown Size!',
    },
  ];

  const BAIT_BY_ID = Object.fromEntries(BAITS.map((b) => [b.id, b]));

  const FISH_CATALOG = [
    // Hillside Creek (Earth / Water)
    {
      id: 'moss_loach',
      name: 'Mossback Loach',
      icon: '🐟',
      spotId: 'hillside_creek',
      element: 'earth',
      rarity: 'common',
      minCm: 18,
      maxCm: 42,
      crownCm: 38,
      sellGold: 22,
      filletSpices: 1,
      aura: { hpBonus: 12, defBonus: 1 },
      auraDesc: '+12 Max HP & +1 DEF',
      flavor: 'Wears tiny emerald fern tufts along its fins; loves napping beneath smooth creek pebbles.',
    },
    {
      id: 'dewdrop_dace',
      name: 'Dewdrop Silver Dace',
      icon: '🐠',
      spotId: 'hillside_creek',
      element: 'water',
      rarity: 'common',
      minCm: 20,
      maxCm: 48,
      crownCm: 43,
      sellGold: 26,
      filletSpices: 1,
      aura: { lootBonusPct: 6, hpBonus: 8 },
      auraDesc: '+6% Loot & +8 Max HP',
      flavor: 'Leaps in rhythmic arcs whenever Lil\' Sprout tells a particularly lively story.',
    },
    {
      id: 'amber_catfish',
      name: 'Amber-Whisker Catfish',
      icon: '🐡',
      spotId: 'hillside_creek',
      element: 'earth',
      rarity: 'rare',
      minCm: 45,
      maxCm: 96,
      crownCm: 86,
      sellGold: 48,
      filletSpices: 2,
      aura: { atkBonus: 2, hpBonus: 16 },
      auraDesc: '+2 Hero ATK & +16 Max HP',
      flavor: 'Its golden barbels hum softly when an Earth Mana resonance blooms nearby.',
    },

    // Polpota Harbor Pier (Water / Wind)
    {
      id: 'gale_mackerel',
      name: 'Gale-Fin Mackerel',
      icon: '🐟',
      spotId: 'polpota_harbor',
      element: 'wind',
      rarity: 'common',
      minCm: 28,
      maxCm: 64,
      crownCm: 58,
      sellGold: 30,
      filletSpices: 1,
      aura: { critBonus: 0.03, atkBonus: 1 },
      auraDesc: '+3% Crit & +1 Hero ATK',
      flavor: 'Glides above harbor waves on translucent breeze-fins like a miniature kite.',
    },
    {
      id: 'coral_lanternfish',
      name: 'Coral Lanternfish',
      icon: '🏮',
      spotId: 'polpota_harbor',
      element: 'fire',
      rarity: 'rare',
      minCm: 24,
      maxCm: 55,
      crownCm: 49,
      sellGold: 52,
      filletSpices: 2,
      aura: { atkBonus: 2, critBonus: 0.03 },
      auraDesc: '+2 Hero ATK & +3% Crit',
      flavor: 'Harbor sailors hang bowls of these friendly glowing swimmers to guide airships home.',
    },
    {
      id: 'tempest_marlin',
      name: 'Zephyr Sword-Marlin',
      icon: '🗡',
      spotId: 'polpota_harbor',
      element: 'wind',
      rarity: 'epic',
      minCm: 95,
      maxCm: 210,
      crownCm: 188,
      sellGold: 88,
      filletSpices: 2,
      aura: { atkBonus: 3, critBonus: 0.04, stMultBonus: 0.06 },
      auraDesc: '+3 ATK, +4% Crit & +6% ST Charge',
      flavor: 'Slices through sea spray at gale speed; bladesmiths study its bill for spear balance.',
    },

    // Lake Kilma Depths (Light / Water)
    {
      id: 'prism_trout',
      name: 'Kilma Prism Trout',
      icon: '🌈',
      spotId: 'lake_kilma',
      element: 'light',
      rarity: 'common',
      minCm: 30,
      maxCm: 72,
      crownCm: 64,
      sellGold: 38,
      filletSpices: 1,
      aura: { stMultBonus: 0.06, hpBonus: 12 },
      auraDesc: '+6% ST Charge & +12 Max HP',
      flavor: 'Refracts dawn sunlight into seven watercolor ribbons across Lake Kilma.',
    },
    {
      id: 'pearl_nautilus',
      name: 'Jumi Pearl Nautilus',
      icon: '🐚',
      spotId: 'lake_kilma',
      element: 'light',
      rarity: 'rare',
      minCm: 22,
      maxCm: 50,
      crownCm: 44,
      sellGold: 62,
      filletSpices: 2,
      aura: { defBonus: 2, lootBonusPct: 10 },
      auraDesc: '+2 DEF & +10% Loot',
      flavor: 'Coils a tiny luminous crystal inside its spiral shell, humming a lullaby of Wisp.',
    },
    {
      id: 'glacier_sturgeon',
      name: 'Undine Crystal Sturgeon',
      icon: '❄️',
      spotId: 'lake_kilma',
      element: 'water',
      rarity: 'epic',
      minCm: 110,
      maxCm: 240,
      crownCm: 215,
      sellGold: 96,
      filletSpices: 2,
      aura: { hpBonus: 28, defBonus: 2, bossDmgPct: 5 },
      auraDesc: '+28 Max HP, +2 DEF & +5% Boss DMG',
      flavor: 'Ancient lake sovereign draped in frosted sapphire scales older than Mindas Ruins.',
    },

    // Astral Mana Falls (Dark / Fire / Legendary)
    {
      id: 'ember_coelacanth',
      name: 'Volcanic Ember Coelacanth',
      icon: '🔥',
      spotId: 'astral_falls',
      element: 'fire',
      rarity: 'epic',
      minCm: 85,
      maxCm: 195,
      crownCm: 175,
      sellGold: 108,
      filletSpices: 2,
      aura: { atkBonus: 4, bossDmgPct: 6 },
      auraDesc: '+4 Hero ATK & +6% Boss DMG',
      flavor: 'Swims effortlessly through thermal vents where Salamando warms the mountain falls.',
    },
    {
      id: 'sovereign_mana_koi',
      name: 'Sovereign Mana Koi',
      icon: '👑',
      spotId: 'astral_falls',
      element: 'light',
      rarity: 'legendary',
      isLegendary: true,
      minCm: 120,
      maxCm: 280,
      crownCm: 250,
      sellGold: 175,
      filletSpices: 3,
      aura: { atkBonus: 4, hpBonus: 32, lootBonusPct: 12, stMultBonus: 0.08 },
      auraDesc: '+4 ATK, +32 Max HP, +12% Loot & +8% ST Charge',
      flavor: 'Mythic golden koi rumored to leap straight up Astral Falls into the branches of the Mana Tree!',
    },
    {
      id: 'abyssal_leviathan_eel',
      name: 'Abyssal Leviathan Eel',
      icon: '🐉',
      spotId: 'astral_falls',
      element: 'dark',
      rarity: 'legendary',
      isLegendary: true,
      minCm: 180,
      maxCm: 420,
      crownCm: 375,
      sellGold: 195,
      filletSpices: 3,
      aura: { atkBonus: 5, critBonus: 0.06, bossDmgPct: 10 },
      auraDesc: '+5 ATK, +6% Crit & +10% Boss DMG',
      flavor: 'Star-speckled deepwater serpent whose shimmer echoes the Void of Shade itself.',
    },
  ];

  const FISH_BY_ID = Object.fromEntries(FISH_CATALOG.map((f) => [f.id, f]));

  const ANGLER_MILESTONES = [
    {
      threshold: 4,
      id: 'ang_4',
      title: 'Creekside Angler',
      icon: '🎣',
      bonusAtk: 2,
      bonusHp: 15,
      bonusLootPct: 5,
      desc: 'Discover 4 unique fish species: +2 ATK, +15 Max HP & +5% Loot.',
    },
    {
      threshold: 8,
      id: 'ang_8',
      title: 'Harbor Master Angler',
      icon: '⚓',
      bonusAtk: 4,
      bonusHp: 30,
      bonusLootPct: 10,
      desc: 'Discover 8 unique fish species: +4 ATK, +30 Max HP & +10% Loot.',
    },
    {
      threshold: 12,
      id: 'ang_12',
      title: 'Sovereign of Fa\'Diel Waters',
      icon: '👑',
      bonusAtk: 6,
      bonusHp: 50,
      bonusLootPct: 18,
      desc: 'Complete all 12 River Catch Almanac entries: +6 ATK, +50 Max HP & +18% Loot!',
    },
  ];

  function createDefaultFishingState() {
    return {
      activeSpotId: 'hillside_creek',
      activeBaitId: 'river_worm',
      discovered: {},      // fishId -> { count, bestCm, crown }
      creel: {},           // fishId -> held quantity ready to sell or fillet
      featuredFishId: null,// Aquarium featured trophy fish id
      totalCasts: 0,
      totalCaught: 0,
      perfectCatches: 0,
      totalSold: 0,
      totalFilleted: 0,
      lastTideBonusDay: -1,
    };
  }

  function ensureFishingState(state) {
    if (!state || typeof state !== 'object') return createDefaultFishingState();
    const def = createDefaultFishingState();
    if (!state.fishingPier || typeof state.fishingPier !== 'object') {
      state.fishingPier = def;
      return state.fishingPier;
    }
    const fp = state.fishingPier;
    if (!SPOT_BY_ID[fp.activeSpotId]) fp.activeSpotId = def.activeSpotId;
    if (!BAIT_BY_ID[fp.activeBaitId]) fp.activeBaitId = def.activeBaitId;
    if (!fp.discovered || typeof fp.discovered !== 'object') fp.discovered = {};
    for (const fid of Object.keys(fp.discovered)) {
      const rec = fp.discovered[fid];
      if (!FISH_BY_ID[fid] || !rec || typeof rec !== 'object') {
        delete fp.discovered[fid];
      } else {
        rec.count = Math.max(1, Math.floor(Number(rec.count) || 1));
        rec.bestCm = Math.max(1, Math.floor(Number(rec.bestCm) || FISH_BY_ID[fid].minCm));
        rec.crown = Boolean(rec.crown || rec.bestCm >= FISH_BY_ID[fid].crownCm);
      }
    }
    if (!fp.creel || typeof fp.creel !== 'object') fp.creel = {};
    for (const fid of Object.keys(fp.creel)) {
      if (!FISH_BY_ID[fid] || typeof fp.creel[fid] !== 'number' || fp.creel[fid] <= 0) {
        delete fp.creel[fid];
      } else {
        fp.creel[fid] = Math.floor(fp.creel[fid]);
      }
    }
    if (fp.featuredFishId !== null && (!FISH_BY_ID[fp.featuredFishId] || !fp.discovered[fp.featuredFishId])) {
      fp.featuredFishId = null;
    }
    for (const k of ['totalCasts', 'totalCaught', 'perfectCatches', 'totalSold', 'totalFilleted']) {
      if (typeof fp[k] !== 'number' || !Number.isFinite(fp[k]) || fp[k] < 0) fp[k] = 0;
    }
    if (typeof fp.lastTideBonusDay !== 'number' || !Number.isFinite(fp.lastTideBonusDay)) {
      fp.lastTideBonusDay = -1;
    }
    return fp;
  }

  /**
   * Evaluate timing bar cursor position `pos` in [0, 1] against a spot's sweet-spot center (0.5).
   * Returns 'perfect' | 'good' | 'slip'.
   */
  function evaluateCastTiming(spotId, pos) {
    const spot = SPOT_BY_ID[spotId] || FISHING_SPOTS[0];
    const p = Math.max(0, Math.min(1, Number.isFinite(pos) ? pos : 0.5));
    const dist = Math.abs(p - 0.5);
    const perfectHalf = spot.sweetSpotWidth * 0.42;
    const goodHalf = spot.sweetSpotWidth * 1.15;
    if (dist <= perfectHalf) return 'perfect';
    if (dist <= goodHalf) return 'good';
    return 'slip';
  }

  function _consumeBait(state, spot, bait) {
    if (!bait || bait.costKind === 'free') return { ok: true, paidLabel: 'Free River Worm' };
    if (bait.costKind === 'produce') {
      const bag = (state.orchard && state.orchard.produceBag) || {};
      const availKey = Object.keys(bag).find((k) => (bag[k] || 0) >= 1);
      if (!availKey) return { ok: false, reason: 'Need at least 1 Orchard Produce in your bag for Orchard Berry Lure!' };
      bag[availKey] -= 1;
      if (state.orchard && (state.orchard.produce || 0) > 0) state.orchard.produce -= 1;
      return { ok: true, paidLabel: `1 Orchard Produce (${availKey})` };
    }
    if (bait.costKind === 'essence') {
      state.essences = state.essences || {};
      const matchEl = (spot.elements || []).find((el) => (state.essences[el] || 0) >= 1);
      if (!matchEl) {
        return { ok: false, reason: `Need 1 ${(spot.elements || ['water']).map((e) => e.toUpperCase()).join(' or ')} Essence for Mana Jig!` };
      }
      state.essences[matchEl] -= 1;
      return { ok: true, paidLabel: `1 ${matchEl.toUpperCase()} Essence` };
    }
    if (bait.costKind === 'spice_or_gold') {
      if (state.hearthKitchen && (state.hearthKitchen.pantrySpices || 0) >= 1) {
        state.hearthKitchen.pantrySpices -= 1;
        return { ok: true, paidLabel: '1 Pantry Spice' };
      }
      const gCost = bait.goldFallback || 40;
      if ((state.gold || 0) >= gCost) {
        state.gold -= gCost;
        return { ok: true, paidLabel: `${gCost}g` };
      }
      return { ok: false, reason: `Need 1 Pantry Spice or ${gCost}g for Starlight Royal Lure!` };
    }
    return { ok: true, paidLabel: bait.name };
  }

  function _rollSpotFish(spotId, bait, timingGrade, rng) {
    const pool = FISH_CATALOG.filter((f) => f.spotId === spotId);
    if (pool.length === 0) return FISH_CATALOG[0];
    const rand = typeof rng === 'function' ? rng : Math.random;
    const boost = (bait ? bait.rarityBoost : 0) + (timingGrade === 'perfect' ? 0.22 : 0);

    const baseWeights = { common: 55, rare: 28, epic: 16, legendary: 8 };
    const weighted = pool.map((f) => {
      let w = baseWeights[f.rarity] || 20;
      if (f.rarity === 'rare') w *= 1 + boost * 1.1;
      if (f.rarity === 'epic') w *= 1 + boost * 1.8;
      if (f.rarity === 'legendary') w *= 1 + boost * 2.6;
      return { fish: f, weight: w };
    });
    const totalW = weighted.reduce((a, b) => a + b.weight, 0);
    let r = rand() * totalW;
    for (const item of weighted) {
      r -= item.weight;
      if (r <= 0) return item.fish;
    }
    return weighted[weighted.length - 1].fish;
  }

  function castLine(state, opts) {
    const fp = ensureFishingState(state);
    const o = opts || {};
    const spotId = SPOT_BY_ID[o.spotId] ? o.spotId : fp.activeSpotId;
    const baitId = BAIT_BY_ID[o.baitId] ? o.baitId : fp.activeBaitId;
    const spot = SPOT_BY_ID[spotId];
    const bait = BAIT_BY_ID[baitId];
    const rand = typeof o.rng === 'function' ? o.rng : Math.random;

    fp.activeSpotId = spotId;
    fp.activeBaitId = baitId;

    const payment = _consumeBait(state, spot, bait);
    if (!payment.ok) return { ok: false, reason: payment.reason };

    fp.totalCasts += 1;

    // Quick-Cast always lands at least 'good' (and 25% chance 'perfect')
    let grade = 'good';
    if (o.quickCast) {
      grade = rand() < 0.25 ? 'perfect' : 'good';
    } else if (typeof o.timingPos === 'number') {
      grade = evaluateCastTiming(spotId, o.timingPos);
    }

    if (grade === 'slip') {
      return {
        ok: true,
        caught: false,
        grade: 'slip',
        spot,
        bait,
        paidLabel: payment.paidLabel,
        message: '💦 Splash! The fish nibbled and darted away — try reeling closer to the golden sweet-spot!',
      };
    }

    const fish = _rollSpotFish(spotId, bait, grade, rand);
    const sizeBonus = 1 + (bait.sizeBoostPct || 0) / 100 + (grade === 'perfect' ? 0.22 : 0);
    const rawCm = fish.minCm + rand() * (fish.maxCm - fish.minCm);
    const sizeCm = Math.min(fish.maxCm, Math.max(fish.minCm, Math.round(rawCm * sizeBonus)));
    const isCrown = sizeCm >= fish.crownCm;

    const isNewDiscovery = !fp.discovered[fish.id];
    const prev = fp.discovered[fish.id] || { count: 0, bestCm: 0, crown: false };
    const isNewRecord = sizeCm > prev.bestCm;
    fp.discovered[fish.id] = {
      count: prev.count + 1,
      bestCm: Math.max(prev.bestCm, sizeCm),
      crown: Boolean(prev.crown || isCrown),
    };
    fp.creel[fish.id] = (fp.creel[fish.id] || 0) + 1;
    fp.totalCaught += 1;
    if (grade === 'perfect') fp.perfectCatches += 1;

    // Daily First-Catch Tide Bonus (once per Mana Day)
    const today = typeof state.daysPassed === 'number' ? Math.floor(state.daysPassed) : 0;
    let tideBonus = null;
    if (fp.lastTideBonusDay !== today) {
      fp.lastTideBonusDay = today;
      state.gold = (state.gold || 0) + 25;
      if (state.hearthKitchen) {
        state.hearthKitchen.pantrySpices = (state.hearthKitchen.pantrySpices || 0) + 1;
      }
      tideBonus = { gold: 25, spices: 1 };
    }

    // First-Discovery Almanac Bounty (+15g +1 Element Essence)
    let discoveryBounty = null;
    if (isNewDiscovery) {
      const bountyGold = fish.isLegendary ? 60 : 20;
      state.gold = (state.gold || 0) + bountyGold;
      state.essences = state.essences || {};
      state.essences[fish.element] = (state.essences[fish.element] || 0) + 1;
      discoveryBounty = { gold: bountyGold, essence: fish.element };
      if (Array.isArray(state.diary)) {
        state.diary.push(`🎣 River Catch Almanac: Landed ${fish.icon} ${fish.name} (${sizeCm}cm${isCrown ? ' ★ CROWN!' : ''}) at ${spot.name}!`);
      }
    }

    return {
      ok: true,
      caught: true,
      grade,
      spot,
      bait,
      paidLabel: payment.paidLabel,
      fish,
      sizeCm,
      isCrown,
      isNewDiscovery,
      isNewRecord,
      tideBonus,
      discoveryBounty,
    };
  }

  function sellFish(state, fishId) {
    const fp = ensureFishingState(state);
    const fish = FISH_BY_ID[fishId];
    if (!fish) return { ok: false, reason: 'Unknown fish species.' };
    if ((fp.creel[fishId] || 0) < 1) return { ok: false, reason: `No ${fish.name} in your creel to sell.` };
    fp.creel[fishId] -= 1;
    if (fp.creel[fishId] <= 0) delete fp.creel[fishId];
    const crownBonus = fp.discovered[fishId] && fp.discovered[fishId].crown ? Math.round(fish.sellGold * 0.25) : 0;
    const goldGain = fish.sellGold + crownBonus;
    state.gold = (state.gold || 0) + goldGain;
    fp.totalSold += 1;
    return { ok: true, fish, goldGain, crownBonus };
  }

  function filletFish(state, fishId) {
    const fp = ensureFishingState(state);
    const fish = FISH_BY_ID[fishId];
    if (!fish) return { ok: false, reason: 'Unknown fish species.' };
    if ((fp.creel[fishId] || 0) < 1) return { ok: false, reason: `No ${fish.name} in your creel to fillet.` };
    fp.creel[fishId] -= 1;
    if (fp.creel[fishId] <= 0) delete fp.creel[fishId];
    const spicesGain = fish.filletSpices || 1;
    if (state.hearthKitchen) {
      state.hearthKitchen.pantrySpices = (state.hearthKitchen.pantrySpices || 0) + spicesGain;
    }
    state.essences = state.essences || {};
    state.essences[fish.element] = (state.essences[fish.element] || 0) + 1;
    fp.totalFilleted += 1;
    return { ok: true, fish, spicesGain, essence: fish.element };
  }

  function setFeaturedTrophy(state, fishId) {
    const fp = ensureFishingState(state);
    if (!fishId) {
      fp.featuredFishId = null;
      return { ok: true, featuredFishId: null, fish: null };
    }
    const fish = FISH_BY_ID[fishId];
    if (!fish) return { ok: false, reason: 'Unknown fish species.' };
    if (!fp.discovered[fishId]) return { ok: false, reason: `Catch ${fish.name} first before displaying it in your Aquarium!` };
    fp.featuredFishId = fishId;
    return { ok: true, featuredFishId: fishId, fish };
  }

  function getFishingBonuses(state) {
    const fp = ensureFishingState(state);
    const discoveredCount = Object.keys(fp.discovered).length;
    const crownCount = Object.values(fp.discovered).filter((r) => r && r.crown).length;

    let bestMilestone = null;
    for (const m of ANGLER_MILESTONES) {
      if (discoveredCount >= m.threshold) bestMilestone = m;
    }

    const featured = fp.featuredFishId && fp.discovered[fp.featuredFishId]
      ? FISH_BY_ID[fp.featuredFishId]
      : null;
    const aura = (featured && featured.aura) || {};

    return {
      discoveredCount,
      totalSpecies: FISH_CATALOG.length,
      crownCount,
      milestoneTitle: bestMilestone ? bestMilestone.title : 'Novice Caster',
      milestoneIcon: bestMilestone ? bestMilestone.icon : '🎣',
      featuredFish: featured,
      atkBonus: (bestMilestone ? bestMilestone.bonusAtk : 0) + (aura.atkBonus || 0),
      defBonus: aura.defBonus || 0,
      hpBonus: (bestMilestone ? bestMilestone.bonusHp : 0) + (aura.hpBonus || 0),
      critBonus: Number((aura.critBonus || 0).toFixed(3)),
      stMultBonus: Number((aura.stMultBonus || 0).toFixed(3)),
      lootBonusPct: (bestMilestone ? bestMilestone.bonusLootPct : 0) + (aura.lootBonusPct || 0),
      bossDmgPct: aura.bossDmgPct || 0,
    };
  }

  function getFishingHudSnapshot(state) {
    const fp = ensureFishingState(state);
    const bonuses = getFishingBonuses(state);
    if (!bonuses.featuredFish && bonuses.discoveredCount < 4) return null;
    const label = bonuses.featuredFish
      ? `🎣 ${bonuses.featuredFish.name}`
      : `🎣 ${bonuses.milestoneTitle}`;
    const sub = bonuses.featuredFish
      ? bonuses.featuredFish.auraDesc
      : `+${bonuses.atkBonus} ATK · +${bonuses.hpBonus} HP`;
    return {
      label,
      sub,
      discoveredCount: bonuses.discoveredCount,
      totalSpecies: bonuses.totalSpecies,
      featuredId: bonuses.featuredFish ? bonuses.featuredFish.id : null,
      color: bonuses.featuredFish && bonuses.featuredFish.isLegendary ? '#ffd43b' : '#4dabf7',
    };
  }

  function isDailyTideReady(state) {
    if (!state || typeof state !== 'object' || !state.fishingPier) return false;
    const today = typeof state.daysPassed === 'number' ? Math.floor(state.daysPassed) : 0;
    return state.fishingPier.lastTideBonusDay !== today;
  }

  function summarizeFishingPier(state) {
    const fp = ensureFishingState(state);
    const bonuses = getFishingBonuses(state);
    const creelTotal = Object.values(fp.creel).reduce((a, b) => a + b, 0);
    const milestones = ANGLER_MILESTONES.map((m) =>
      Object.assign({}, m, { unlocked: bonuses.discoveredCount >= m.threshold })
    );
    const species = FISH_CATALOG.map((f) => {
      const rec = fp.discovered[f.id] || null;
      return Object.assign({}, f, {
        discovered: Boolean(rec),
        count: rec ? rec.count : 0,
        bestCm: rec ? rec.bestCm : 0,
        crown: Boolean(rec && rec.crown),
        inCreel: fp.creel[f.id] || 0,
        featured: fp.featuredFishId === f.id,
      });
    });
    return {
      activeSpotId: fp.activeSpotId,
      activeBaitId: fp.activeBaitId,
      activeSpot: SPOT_BY_ID[fp.activeSpotId] || FISHING_SPOTS[0],
      activeBait: BAIT_BY_ID[fp.activeBaitId] || BAITS[0],
      totalCasts: fp.totalCasts,
      totalCaught: fp.totalCaught,
      perfectCatches: fp.perfectCatches,
      totalSold: fp.totalSold,
      totalFilleted: fp.totalFilleted,
      creelTotal,
      dailyTideReady: isDailyTideReady(state),
      bonuses,
      milestones,
      species,
    };
  }

  const FishingPier = {
    FISHING_SPOTS,
    SPOT_BY_ID,
    BAITS,
    BAIT_BY_ID,
    FISH_CATALOG,
    FISH_BY_ID,
    ANGLER_MILESTONES,
    createDefaultFishingState,
    ensureFishingState,
    evaluateCastTiming,
    castLine,
    sellFish,
    filletFish,
    setFeaturedTrophy,
    getFishingBonuses,
    getFishingHudSnapshot,
    isDailyTideReady,
    summarizeFishingPier,
  };

  root.LOM = root.LOM || {};
  root.LOM.FishingPier = FishingPier;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = FishingPier;
  }
})(typeof window !== 'undefined' ? window : globalThis);
