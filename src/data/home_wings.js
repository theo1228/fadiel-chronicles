(function (root) {
  'use strict';

  const STORAGE_KEY = 'fadiel_home_wing_v1';

  const WINGS = [
    {
      id: 'all',
      icon: '✦',
      label: 'All Wings',
      shortLabel: 'All',
      desc: 'Show all Home Treehouse Hearth arenas, workshops, estate facilities & game modes.',
    },
    {
      id: 'arenas',
      icon: '⚔',
      label: 'Arenas & Bosses',
      shortLabel: 'Arenas',
      desc: 'Boss Rushes, Endless Spire, Mana Labyrinth, Guild Contracts, Pet Colosseum & Sandbox.',
    },
    {
      id: 'forge',
      icon: '⚒',
      label: 'Forge & Arcana',
      shortLabel: 'Forge',
      desc: 'Celestial Star-Forge, Arcana Grimoire, Alchemy Satchel & Constellation Star Map.',
    },
    {
      id: 'estate',
      icon: '🏡',
      label: 'Estate & Village',
      shortLabel: 'Estate',
      desc: 'Home Estate Diorama, Skyship Fleet, Village Theater, Concert Hall, Daily Board & Hero Style.',
    },
    {
      id: 'modes',
      icon: '⚙',
      label: 'Modes & Codex',
      shortLabel: 'Modes',
      desc: 'World Tier, Depth, NG+ Cycles, Co-Op, Challenge Seals, Grand Almanac & Archives.',
    },
  ];

  const WING_BY_ID = Object.fromEntries(WINGS.map((w) => [w.id, w]));

  const CORE_BUTTONS = [
    { id: 'btn-rest', wing: 'core', label: 'Rest by Hearth' },
    { id: 'btn-hearth-kitchen', wing: 'core', label: 'Hearth Kitchen' },
    { id: 'btn-festival-gift', wing: 'core', label: 'Festival Gift' },
    { id: 'btn-home-back', wing: 'core', label: 'Back to World Map' },
  ];

  const WING_BUTTONS = [
    // Arenas & Bosses (11)
    { id: 'btn-boss-climax', wing: 'arenas', label: 'Semi-Final & Final Bosses' },
    { id: 'btn-boss-rush', wing: 'arenas', label: 'Boss Rush Coliseum' },
    { id: 'btn-mythic-rush', wing: 'arenas', label: '8-Boss Mythic Gauntlet' },
    { id: 'btn-pantheon-rush', wing: 'arenas', label: '12-Boss Astral Pantheon' },
    { id: 'btn-eternal-rush', wing: 'arenas', label: '20-Boss Eternal Pantheon' },
    { id: 'btn-endless-spire', wing: 'arenas', label: 'Endless Spire' },
    { id: 'btn-mana-labyrinth', wing: 'arenas', label: 'Mana Labyrinth' },
    { id: 'btn-guild-hall', wing: 'arenas', label: 'Guild Contracts' },
    { id: 'btn-pet-colosseum', wing: 'arenas', label: 'Pet Colosseum' },
    { id: 'btn-companion-tactics', wing: 'arenas', label: 'Party Tactics' },
    { id: 'btn-hall-of-fame', wing: 'arenas', label: 'Hall & Sandbox' },
    { id: 'btn-boss-crucible', wing: 'arenas', label: '2v2 Crucible' },
    { id: 'btn-combo-trials', wing: 'arenas', label: 'Combo Trials' },
    { id: 'btn-sparring-dojo', wing: 'arenas', label: 'Sparring Dojo' },

    // Forge & Arcana (7)
    { id: 'btn-build-workbench', wing: 'forge', label: 'Build Workbench' },
    { id: 'btn-star-forge', wing: 'forge', label: 'Star-Forge' },
    { id: 'btn-arcana-grimoire', wing: 'forge', label: 'Arcana Grimoire' },
    { id: 'btn-alchemy-satchel', wing: 'forge', label: 'Alchemy Satchel' },
    { id: 'btn-constellation', wing: 'forge', label: 'Constellation' },
    { id: 'btn-hero-classes', wing: 'forge', label: 'Class Sanctuary' },
    { id: 'btn-spell-grimoire', wing: 'forge', label: 'Spell Grimoire' },
    { id: 'btn-boss-souls', wing: 'forge', label: 'Boss Soul Ring' },
    { id: 'btn-armor-smithy', wing: 'forge', label: 'Armor Smithy' },
    { id: 'btn-ulkan-mines', wing: 'forge', label: 'Ulkan Mines' },
    { id: 'btn-geo-academy', wing: 'forge', label: 'Geo Academy' },

    // Estate & Village (10)
    { id: 'btn-home-estate', wing: 'estate', label: 'Home Estate' },
    { id: 'btn-skyship-fleet', wing: 'estate', label: 'Skyship Fleet' },
    { id: 'btn-fishing-pier', wing: 'estate', label: 'Fishing Pier' },
    { id: 'btn-seasonal-festivals', wing: 'estate', label: 'Seasonal Festivals' },
    { id: 'btn-village-theater', wing: 'estate', label: 'Village & Theater' },
    { id: 'btn-bond-parlor', wing: 'estate', label: 'Bond Parlor' },
    { id: 'btn-mana-greenhouse', wing: 'estate', label: 'Mana Greenhouse' },
    { id: 'btn-mana-cards', wing: 'estate', label: 'Cards of Mana' },
    { id: 'btn-niccolo-bazaar', wing: 'estate', label: "Niccolo's Bazaar" },
    { id: 'btn-concert-hall', wing: 'estate', label: 'Concert Hall' },
    { id: 'btn-daily-board', wing: 'estate', label: 'Daily Board' },
    { id: 'btn-rename-hero', wing: 'estate', label: 'Name Hero' },
    { id: 'btn-wardrobe', wing: 'estate', label: 'Wardrobe' },
    { id: 'btn-photo-studio', wing: 'estate', label: 'Photo Studio' },
    { id: 'btn-treasure-museum', wing: 'estate', label: 'Artifact Museum' },
    { id: 'btn-jukebox', wing: 'estate', label: 'Jukebox' },

    // Modes & Codex (13)
    { id: 'btn-expedition-depth', wing: 'modes', label: 'Expedition Depth' },
    { id: 'btn-world-tier', wing: 'modes', label: 'World Tier' },
    { id: 'btn-world-cycle', wing: 'modes', label: 'World Cycle NG+' },
    { id: 'btn-coop', wing: 'modes', label: '2P Co-Op' },
    { id: 'btn-no-future', wing: 'modes', label: 'No Future Mode' },
    { id: 'btn-challenge-seals', wing: 'modes', label: 'Challenge Seals' },
    { id: 'btn-ng-plus', wing: 'modes', label: 'New Game+ Modes' },
    { id: 'btn-new-game-plus', wing: 'modes', label: 'New Game+' },
    { id: 'btn-home-almanac', wing: 'modes', label: 'Grand Almanac' },
    { id: 'btn-ancient-shrines', wing: 'modes', label: 'Ancient Shrines' },
    { id: 'btn-bestiary', wing: 'modes', label: 'Codex (ST & Bestiary)' },
    { id: 'btn-lore-compendium', wing: 'modes', label: 'World Atlas & Lore' },
    { id: 'btn-trophies', wing: 'modes', label: 'Trophies' },
    { id: 'btn-gallery', wing: 'modes', label: 'Art Gallery' },
    { id: 'btn-full-diary', wing: 'modes', label: 'Full Diary' },
  ];

  const ALL_BUTTONS = CORE_BUTTONS.concat(WING_BUTTONS);
  const ALL_HEARTH_BUTTON_IDS = ALL_BUTTONS.map((b) => b.id);
  const CORE_BUTTON_IDS = CORE_BUTTONS.map((b) => b.id);
  const WING_BUTTON_IDS = WING_BUTTONS.map((b) => b.id);
  const BUTTON_TO_WING = Object.fromEntries(ALL_BUTTONS.map((b) => [b.id, b.wing]));

  function normalizeWingId(wingId) {
    return wingId && WING_BY_ID[wingId] ? wingId : 'all';
  }

  function getButtonsForWing(wingId) {
    const w = normalizeWingId(wingId);
    if (w === 'all') return WING_BUTTON_IDS.slice();
    return WING_BUTTONS.filter((b) => b.wing === w).map((b) => b.id);
  }

  function isButtonVisibleInWing(buttonId, wingId) {
    const owner = BUTTON_TO_WING[buttonId];
    if (!owner) return true;
    if (owner === 'core') return true;
    const w = normalizeWingId(wingId);
    return w === 'all' || owner === w;
  }

  function getWingCounts() {
    const counts = {
      all: WING_BUTTONS.length,
      core: CORE_BUTTONS.length,
      total: ALL_BUTTONS.length,
    };
    for (const w of WINGS) {
      if (w.id !== 'all') {
        counts[w.id] = WING_BUTTONS.filter((b) => b.wing === w.id).length;
      }
    }
    return counts;
  }

  function loadSavedWing(storage) {
    try {
      const store = storage || (typeof localStorage !== 'undefined' ? localStorage : null);
      if (!store || typeof store.getItem !== 'function') return 'all';
      return normalizeWingId(store.getItem(STORAGE_KEY));
    } catch (_) {
      return 'all';
    }
  }

  function saveSelectedWing(wingId, storage) {
    const normalized = normalizeWingId(wingId);
    try {
      const store = storage || (typeof localStorage !== 'undefined' ? localStorage : null);
      if (store && typeof store.setItem === 'function') {
        store.setItem(STORAGE_KEY, normalized);
      }
    } catch (_) {
      // Ignore storage quota or sandbox errors
    }
    return normalized;
  }

  /**
   * Pure read-only evaluator of actionable ★ notification pips across Home Hub buttons & wings.
   * Never mutates `state`.
   */
  function computeWingBadges(state, deps) {
    const byButton = {};
    const byWing = { all: 0, core: 0, arenas: 0, forge: 0, estate: 0, modes: 0 };
    if (!state || typeof state !== 'object') {
      return { byButton, byWing, totalAlerts: 0 };
    }

    const lom = (deps && deps.LOM) || (root && root.LOM) || {};
    const LandMake = (deps && deps.LandMake) || lom.LandMake || null;
    const GrandAlmanac = (deps && deps.GrandAlmanac) || lom.GrandAlmanac || null;
    const StarForge = (deps && deps.StarForge) || lom.StarForge || null;
    const VillageTheater = (deps && deps.VillageTheater) || lom.VillageTheater || null;
    const today = typeof state.daysPassed === 'number' ? Math.floor(state.daysPassed) : 0;

    function addBadge(buttonId, count, reason) {
      const n = Math.max(1, Math.floor(count || 1));
      byButton[buttonId] = { count: n, reason: String(reason || 'Ready!') };
      const w = BUTTON_TO_WING[buttonId];
      if (w && typeof byWing[w] === 'number') {
        byWing[w] += n;
        if (w !== 'core') byWing.all += n;
      }
    }

    // 1. Core: Festival Gift on Mana Holy Day
    if (LandMake && typeof LandMake.getManaDay === 'function') {
      const day = LandMake.getManaDay(state);
      if (day && day.id === 'mana_holy' && state.lastFestivalDay !== today) {
        addBadge('btn-festival-gift', 1, 'Mana Holy Day Festival Gift ready!');
      }
    }

    // 2. Forge: Constellation & Starlight Exchange Points available
    if (LandMake && typeof LandMake.getAvailableStarPoints === 'function') {
      const pts = LandMake.getAvailableStarPoints(state);
      if (pts && pts.available > 0) {
        const hint = pts.treeMaxed
          ? `${pts.available} Starlight Point${pts.available > 1 ? 's' : ''} ready for Starlight Exchange & Astral Infusions!`
          : `${pts.available} unspent Starlight Point${pts.available > 1 ? 's' : ''} ready for Constellation or Starlight Exchange!`;
        addBadge('btn-constellation', pts.available, hint);
      }
    }

    // 2b. Forge: Hero Class Sanctuary promotable Light/Dark classes or unequipped Chain Abilities
    const HeroClasses = (deps && deps.HeroClasses) || lom.HeroClasses || null;
    if (HeroClasses && typeof HeroClasses.summarizeHeroClasses === 'function') {
      try {
        const clsSum = HeroClasses.summarizeHeroClasses(state, { LandMake });
        if (clsSum && clsSum.badgeCount > 0) {
          const hint = clsSum.promotable.length > 0
            ? `${clsSum.promotable.length} Class Change Promotion${clsSum.promotable.length > 1 ? 's' : ''} ready!`
            : 'Mastered Chain Ability ready to equip in Class Sanctuary!';
          addBadge('btn-hero-classes', clsSum.badgeCount, hint);
        }
      } catch (_) {
        // Optional dep fallback
      }
    }

    // 2c. Forge: 8-Spirit Spellweaving Grimoire unlockable/upgradeable spells or empty Slot B
    const SpellGrimoire = (deps && deps.SpellGrimoire) || lom.SpellGrimoire || null;
    if (SpellGrimoire && typeof SpellGrimoire.summarizeSpellGrimoire === 'function') {
      try {
        const spSum = SpellGrimoire.summarizeSpellGrimoire(state);
        if (spSum && spSum.badgeCount > 0) {
          const hint = spSum.upgradeableCount > 0
            ? `${spSum.upgradeableCount} Mana Spirit Spell${spSum.upgradeableCount > 1 ? 's' : ''} ready to learn/upgrade!`
            : 'Bind a 2nd Spell in Slot B for Spellweave Combos!';
          addBadge('btn-spell-grimoire', spSum.badgeCount, hint);
        }
      } catch (_) {
        // Optional dep fallback
      }
    }

    // 2d. Forge: Boss Soul Echoes & Aspect Rings synthesis or open Ring Socket
    const BossSouls = (deps && deps.BossSouls) || lom.BossSouls || null;
    if (BossSouls && typeof BossSouls.summarizeBossSouls === 'function') {
      try {
        const bsSum = BossSouls.summarizeBossSouls(state);
        if (bsSum && bsSum.badgeCount > 0) {
          const hint = bsSum.upgradeableCount > 0
            ? `${bsSum.upgradeableCount} Boss Soul Echo${bsSum.upgradeableCount > 1 ? 'es' : ''} ready to synthesize!`
            : 'Attuned Boss Soul ready to socket into your Aspect Ring!';
          addBadge('btn-boss-souls', bsSum.badgeCount, hint);
        }
      } catch (_) {
        // Optional dep fallback
      }
    }

    // 2e. Forge: Armor & Mantle Smithy forgeable / refinable pieces
    const ArmorSmithy = (deps && deps.ArmorSmithy) || lom.ArmorSmithy || null;
    if (ArmorSmithy && typeof ArmorSmithy.summarizeArmorSmithy === 'function') {
      try {
        const asSum = ArmorSmithy.summarizeArmorSmithy(state);
        if (asSum && asSum.badgeCount > 0) {
          addBadge(
            'btn-armor-smithy',
            asSum.badgeCount,
            `${asSum.badgeCount} Armor/Mantle piece${asSum.badgeCount > 1 ? 's' : ''} ready to forge or refine!`
          );
        }
      } catch (_) {
        // Optional dep fallback
      }
    }

    // 2f. Arenas: 2v2 Boss Crucible open uncleared Duo Matches
    const BossCrucible = (deps && deps.BossCrucible) || lom.BossCrucible || null;
    if (BossCrucible && typeof BossCrucible.summarizeBossCrucible === 'function') {
      try {
        const bcSum = BossCrucible.summarizeBossCrucible(state);
        if (bcSum && bcSum.badgeCount > 0) {
          addBadge(
            'btn-boss-crucible',
            bcSum.badgeCount,
            `${bcSum.badgeCount} open 2v2 Duo Boss Crucible match${bcSum.badgeCount > 1 ? 'es' : ''} awaiting first clear!`
          );
        }
      } catch (_) {
        // Optional dep fallback
      }
    }

    // 2g. Estate: Story Guest Bond Parlor Heart-to-Hearts ready to play
    const BondParlor = (deps && deps.BondParlor) || lom.BondParlor || null;
    if (BondParlor && typeof BondParlor.summarizeBondParlor === 'function') {
      try {
        const bpSum = BondParlor.summarizeBondParlor(state, deps);
        if (bpSum && bpSum.badgeCount > 0) {
          addBadge(
            'btn-bond-parlor',
            bpSum.badgeCount,
            `${bpSum.badgeCount} Story Guest Heart-to-Heart${bpSum.badgeCount > 1 ? 's' : ''} ready in the Bond Parlor!`
          );
        }
      } catch (_) {
        // Optional dep fallback
      }
    }

    // 2h. Estate: Trent's 3x3 Mana Greenhouse ripe hybrid crops ready for harvest
    const ManaGreenhouse = (deps && deps.ManaGreenhouse) || lom.ManaGreenhouse || null;
    if (ManaGreenhouse && typeof ManaGreenhouse.summarizeManaGreenhouse === 'function') {
      try {
        const mgSum = ManaGreenhouse.summarizeManaGreenhouse(state);
        if (mgSum && mgSum.badgeCount > 0) {
          addBadge(
            'btn-mana-greenhouse',
            mgSum.badgeCount,
            `${mgSum.badgeCount} ripe Mana Greenhouse crop${mgSum.badgeCount > 1 ? 's' : ''} ready to harvest!`
          );
        }
      } catch (_) {
        // Optional dep fallback
      }
    }

    // 2i. Modes: Ancient Mana Shrines aligned on 6x6 World Map & ready to awaken
    const AncientShrines = (deps && deps.AncientShrines) || lom.AncientShrines || null;
    if (AncientShrines && typeof AncientShrines.summarizeAncientShrines === 'function') {
      try {
        const shSum = AncientShrines.summarizeAncientShrines(state);
        if (shSum && shSum.badgeCount > 0) {
          addBadge(
            'btn-ancient-shrines',
            shSum.badgeCount,
            `${shSum.badgeCount} Ancient Mana Shrine${shSum.badgeCount > 1 ? 's' : ''} aligned & ready to awaken!`
          );
        }
      } catch (_) {
        // Optional dep fallback
      }
    }

    // 2j. Estate: Cards of Mana undefeated Tavern Rivals
    const ManaCards = (deps && deps.ManaCards) || lom.ManaCards || null;
    if (ManaCards && typeof ManaCards.summarizeManaCards === 'function') {
      try {
        const mcSum = ManaCards.summarizeManaCards(state);
        if (mcSum && mcSum.badgeCount > 0) {
          addBadge(
            'btn-mana-cards',
            mcSum.badgeCount,
            `${mcSum.badgeCount} Tavern Duel Rival${mcSum.badgeCount > 1 ? 's' : ''} awaiting challenge in Cards of Mana!`
          );
        }
      } catch (_) {
        // Optional dep fallback
      }
    }

    // 2k. Forge: Ulkan Mines craftable Dwarven Aspect Gems
    const UlkanMines = (deps && deps.UlkanMines) || lom.UlkanMines || null;
    if (UlkanMines && typeof UlkanMines.summarizeUlkanMines === 'function') {
      try {
        const umSum = UlkanMines.summarizeUlkanMines(state);
        if (umSum && umSum.craftableGemCount > 0) {
          addBadge(
            'btn-ulkan-mines',
            umSum.craftableGemCount,
            `${umSum.craftableGemCount} Dwarven Aspect Gem${umSum.craftableGemCount > 1 ? 's' : ''} ready to refine at Ulkan Mines!`
          );
        }
      } catch (_) {
        // Optional dep fallback
      }
    }

    const GeoAcademy = (deps && deps.GeoAcademy) || lom.GeoAcademy || null;
    if (GeoAcademy && typeof GeoAcademy.summarizeGeoAcademy === 'function') {
      try {
        const gaSum = GeoAcademy.summarizeGeoAcademy(state);
        const unsolved = gaSum ? Math.max(0, (gaSum.thesesTotal || 8) - (gaSum.thesesSolved || 0)) : 0;
        const gaState = state && state.geoAcademy;
        let upgradeable = 0;
        if (gaState && gaState.sigilRanks && GeoAcademy.SIGIL_UPGRADE_COSTS) {
          for (const sid of Object.keys(gaState.sigilRanks)) {
            const nextR = (gaState.sigilRanks[sid] || 1) + 1;
            const cost = GeoAcademy.SIGIL_UPGRADE_COSTS[nextR];
            if (cost && gaState.credits >= cost.credits && (state.gold || 0) >= cost.gold && (state.manaEssence || 0) >= cost.essence) {
              upgradeable += 1;
            }
          }
        }
        if (upgradeable > 0) {
          addBadge(
            'btn-geo-academy',
            upgradeable,
            `${upgradeable} Arcane Sigil upgrade${upgradeable > 1 ? 's' : ''} ready at Geo Academy!`
          );
        } else if (gaSum && gaSum.thesesSolved === 0 && unsolved > 0) {
          addBadge(
            'btn-geo-academy',
            1,
            'Solve your first Mana Spirit Thesis at Geo Academy to unlock an Arcane Sigil!'
          );
        }
      } catch (_) {
        // Optional dep fallback
      }
    }

    const NiccoloBazaar = (deps && deps.NiccoloBazaar) || lom.NiccoloBazaar || null;
    if (NiccoloBazaar && typeof NiccoloBazaar.summarizeBazaar === 'function') {
      try {
        const nbSum = NiccoloBazaar.summarizeBazaar(state);
        if (nbSum && nbSum.affordableSignets > 0) {
          addBadge(
            'btn-niccolo-bazaar',
            nbSum.affordableSignets,
            `${nbSum.affordableSignets} Golden Merchant Signet${nbSum.affordableSignets > 1 ? 's' : ''} ready at Niccolo's Grand Bazaar!`
          );
        }
      } catch (_) {
        // Optional dep fallback
      }
    }

    // 3. Forge: Star-Forge affordable unforged Legendary Weapon
    if (StarForge && Array.isArray(StarForge.LEGENDARY_WEAPONS)) {
      const sf = state.starForge || {};
      const forgedStars = (sf && sf.forgedStars) || {};
      const gold = typeof state.gold === 'number' ? state.gold : 0;
      const mats = state.materials || {};
      const ess = state.essences || {};
      const coins = typeof state.spiritCoins === 'number' ? state.spiritCoins : 0;
      let forgeable = 0;
      for (const w of StarForge.LEGENDARY_WEAPONS) {
        if (
          !(forgedStars[w.id] >= 1) &&
          gold >= (w.costGold || 0) &&
          (mats[w.costMaterial] || 0) >= 1 &&
          (ess[w.element] || 0) >= (w.costEssenceQty || 0) &&
          coins >= (w.costSpiritCoins || 0)
        ) {
          forgeable += 1;
        }
      }
      if (forgeable > 0) {
        addBadge('btn-star-forge', forgeable, `${forgeable} Legendary Weapon${forgeable > 1 ? 's' : ''} ready to forge!`);
      }
    }

    // 3b. Forge: Build Workbench empty master profile slots nudge (when 0 saved profiles yet)
    if (state.buildLoadouts && state.buildLoadouts.slots && typeof state.buildLoadouts.slots === 'object') {
      const filled = Object.values(state.buildLoadouts.slots).filter(Boolean).length;
      if (filled === 0) {
        addBadge('btn-build-workbench', 1, 'Save your first 1-click Master Build Profile!');
      }
    }

    // 4. Estate: Daily Estate Hospitality Gift ready
    if (state.homeEstate && typeof state.homeEstate === 'object') {
      const lastDay = typeof state.homeEstate.lastHospitalityDay === 'number'
        ? state.homeEstate.lastHospitalityDay
        : -1;
      if (lastDay !== today) {
        addBadge('btn-home-estate', 1, 'Daily Estate Hospitality Gift ready!');
      }
    }

    // 5. Estate: Skyship Fleet voyage currently sailing
    if (
      state.skyshipFleet &&
      state.skyshipFleet.activeVoyage &&
      state.skyshipFleet.activeVoyage.status === 'sailing'
    ) {
      addBadge('btn-skyship-fleet', 1, 'Skyship expedition currently underway!');
    }

    // 5b. Estate: Fishing Pier Daily First-Catch Tide Bonus ready
    if (state.fishingPier && typeof state.fishingPier === 'object') {
      const lastTide = typeof state.fishingPier.lastTideBonusDay === 'number'
        ? state.fishingPier.lastTideBonusDay
        : -1;
      if (lastTide !== today) {
        addBadge('btn-fishing-pier', 1, 'Daily First-Catch Tide Bonus (+25g & +1 Spice) ready!');
      }
    }

    // 5c. Estate: Seasonal Festivals free Stamp & Blessing ready for current season cycle
    if (state.seasonalFestivals && typeof state.seasonalFestivals === 'object') {
      const cycleIdx = Math.floor(Math.max(0, today) / 7) + Math.floor(state.seasonalFestivals.seasonOffset || 0);
      if (state.seasonalFestivals.lastCelebratedCycle !== cycleIdx) {
        addBadge('btn-seasonal-festivals', 1, 'Seasonal Festival Blessing & Stamp Card ready!');
      }
    }

    // 6. Estate: Village & Theater daily visitors waiting to chat
    if (VillageTheater && typeof VillageTheater.getDailyVisitors === 'function') {
      const visitors = VillageTheater.getDailyVisitors(today) || [];
      const chatted = (state.villageTheater && state.villageTheater.chattedDay) || {};
      const unchatted = visitors.filter((v) => chatted[v.id] !== today).length;
      if (unchatted > 0) {
        addBadge('btn-village-theater', unchatted, `${unchatted} visiting villager${unchatted > 1 ? 's' : ''} waiting today!`);
      }
    }

    // 7. Estate: Daily Board completed unclaimed contracts or ready bonus chest
    if (state.dailyChallenges && Array.isArray(state.dailyChallenges.contracts)) {
      const dc = state.dailyChallenges;
      let claimable = 0;
      for (const c of dc.contracts) {
        if (!c.claimed && (c.progress || 0) >= (c.target || 1)) claimable += 1;
      }
      if (!dc.chestClaimed && dc.contracts.length > 0 && dc.contracts.every((c) => c.claimed)) {
        claimable += 1;
      }
      if (claimable > 0) {
        addBadge('btn-daily-board', claimable, `${claimable} Daily Board reward${claimable > 1 ? 's' : ''} ready to claim!`);
      }
    }

    // 8. Arenas: Guild Hall unspent Guild Seals (enough for a Quartermaster purchase >= 6)
    if (state.guildHall && typeof state.guildHall.seals === 'number' && state.guildHall.seals >= 6) {
      addBadge('btn-guild-hall', 1, `${state.guildHall.seals} Guild Seals ready for Quartermaster stock!`);
    }

    // 9. Arenas: Hall of Fame unlocked Mastery Title not yet equipped
    if (
      state.hallOfFame &&
      Array.isArray(state.hallOfFame.unlockedTitles) &&
      state.hallOfFame.unlockedTitles.length > 0 &&
      !state.hallOfFame.activeTitleId
    ) {
      addBadge('btn-hall-of-fame', 1, 'Mastery Title unlocked — equip in Hall of Fame!');
    }

    // 10. Modes: Grand Almanac claimable Crown tier(s)
    if (GrandAlmanac && typeof GrandAlmanac.summarizeGrandAlmanac === 'function') {
      try {
        const sum = GrandAlmanac.summarizeGrandAlmanac(state, {
          Schemas: lom.Schemas,
          GrandChronicle: lom.GrandChronicle,
          StoryArcs: lom.StoryArcs,
          CodexData: lom.CodexData,
        });
        if (sum && sum.claimableCount > 0) {
          addBadge('btn-home-almanac', sum.claimableCount, `${sum.claimableCount} Grandmaster Crown${sum.claimableCount > 1 ? 's' : ''} ready to claim!`);
        }
      } catch (_) {
        // Safe fallback if optional deps are unavailable
      }
    }

    return {
      byButton,
      byWing,
      totalAlerts: byWing.all + byWing.core,
    };
  }

  const HomeWings = {
    STORAGE_KEY,
    WINGS,
    WING_BY_ID,
    CORE_BUTTONS,
    WING_BUTTONS,
    ALL_BUTTONS,
    CORE_BUTTON_IDS,
    WING_BUTTON_IDS,
    ALL_HEARTH_BUTTON_IDS,
    BUTTON_TO_WING,
    normalizeWingId,
    getButtonsForWing,
    isButtonVisibleInWing,
    getWingCounts,
    loadSavedWing,
    saveSelectedWing,
    computeWingBadges,
  };

  root.LOM = root.LOM || {};
  root.LOM.HomeWings = HomeWings;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = HomeWings;
  }
})(typeof window !== 'undefined' ? window : globalThis);
