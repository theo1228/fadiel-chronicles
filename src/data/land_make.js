/**
 * "Land Make" 6x6 World Grid, Elemental Mana Propagation, Quest Evaluator,
 * 3-Slot Mystic Card Tempering, Weapon Switching, 7-Day Mana Calendar & Save/Load.
 */
(function (root) {
  'use strict';

  const Schemas =
    typeof module !== 'undefined' && module.exports
      ? require('./schemas.js')
      : root.LOM.Schemas;

  const WorldScaling =
    typeof module !== 'undefined' && module.exports
      ? require('./world_scaling.js')
      : root.LOM.WorldScaling;

  const TemperingMath =
    typeof module !== 'undefined' && module.exports
      ? require('./tempering_math.js')
      : root.LOM.TemperingMath;

  const SaveSchema =
    typeof module !== 'undefined' && module.exports
      ? require('./save_schema.js')
      : root.LOM.SaveSchema;

  const HomeWorkshops =
    typeof module !== 'undefined' && module.exports
      ? require('./home_workshops.js')
      : root.LOM.HomeWorkshops;

  const StoryArcs =
    typeof module !== 'undefined' && module.exports
      ? require('./story_arcs.js')
      : root.LOM.StoryArcs;

  const DungeonExpeditions =
    typeof module !== 'undefined' && module.exports
      ? require('./dungeon_expeditions.js')
      : root.LOM.DungeonExpeditions;

  const InstrumentMagic =
    typeof module !== 'undefined' && module.exports
      ? require('./instrument_magic.js')
      : root.LOM.InstrumentMagic;

  const GolemWorkshop =
    typeof module !== 'undefined' && module.exports
      ? require('./golem_workshop.js')
      : root.LOM.GolemWorkshop;

  const NewGamePlus =
    typeof module !== 'undefined' && module.exports
      ? require('./new_game_plus.js')
      : root.LOM.NewGamePlus;

  const StoryGuests =
    typeof module !== 'undefined' && module.exports
      ? require('./story_guests.js')
      : root.LOM.StoryGuests;

  const RingRingLand =
    typeof module !== 'undefined' && module.exports
      ? require('./ring_ring_land.js')
      : root.LOM.RingRingLand;

  const ForgeCodex =
    typeof module !== 'undefined' && module.exports
      ? require('./forge_codex.js')
      : root.LOM.ForgeCodex;

  const DailyChallenges =
    typeof module !== 'undefined' && module.exports
      ? require('./daily_challenges.js')
      : (root.LOM && root.LOM.DailyChallenges) || null;

  const WorldEvents =
    typeof module !== 'undefined' && module.exports
      ? require('./world_events.js')
      : (root.LOM && root.LOM.WorldEvents) || null;

  const JumiWorkshop =
    typeof module !== 'undefined' && module.exports
      ? require('./jumi_workshop.js')
      : (root.LOM && root.LOM.JumiWorkshop) || null;

  const HearthKitchen =
    typeof module !== 'undefined' && module.exports
      ? require('./hearth_kitchen.js')
      : (root.LOM && root.LOM.HearthKitchen) || null;

  const ManaLabyrinth =
    typeof module !== 'undefined' && module.exports
      ? require('./mana_labyrinth.js')
      : (root.LOM && root.LOM.ManaLabyrinth) || null;

  const WeaponAwakening =
    typeof module !== 'undefined' && module.exports
      ? require('./weapon_awakening.js')
      : (root.LOM && root.LOM.WeaponAwakening) || null;

  const SpiritSanctuary =
    typeof module !== 'undefined' && module.exports
      ? require('./spirit_sanctuary.js')
      : (root.LOM && root.LOM.SpiritSanctuary) || null;

  const GrandAlmanac =
    typeof module !== 'undefined' && module.exports
      ? require('./grand_almanac.js')
      : (root.LOM && root.LOM.GrandAlmanac) || null;

  const GuildContracts =
    typeof module !== 'undefined' && module.exports
      ? require('./guild_contracts.js')
      : (root.LOM && root.LOM.GuildContracts) || null;

  const PetColosseum =
    typeof module !== 'undefined' && module.exports
      ? require('./pet_colosseum.js')
      : (root.LOM && root.LOM.PetColosseum) || null;

  const HomeEstate =
    typeof module !== 'undefined' && module.exports
      ? require('./home_estate.js')
      : (root.LOM && root.LOM.HomeEstate) || null;

  const ArcanaGrimoire =
    typeof module !== 'undefined' && module.exports
      ? require('./arcana_grimoire.js')
      : (root.LOM && root.LOM.ArcanaGrimoire) || null;

  const SkyshipFleet =
    typeof module !== 'undefined' && module.exports
      ? require('./skyship_fleet.js')
      : (root.LOM && root.LOM.SkyshipFleet) || null;

  const AlchemySatchel =
    typeof module !== 'undefined' && module.exports
      ? require('./alchemy_satchel.js')
      : (root.LOM && root.LOM.AlchemySatchel) || null;

  const VillageTheater =
    typeof module !== 'undefined' && module.exports
      ? require('./village_theater.js')
      : (root.LOM && root.LOM.VillageTheater) || null;

  const ConcertHall =
    typeof module !== 'undefined' && module.exports
      ? require('./concert_hall.js')
      : (root.LOM && root.LOM.ConcertHall) || null;

  const StarForge =
    typeof module !== 'undefined' && module.exports
      ? require('./star_forge.js')
      : (root.LOM && root.LOM.StarForge) || null;

  const HallOfFame =
    typeof module !== 'undefined' && module.exports
      ? require('./hall_of_fame.js')
      : (root.LOM && root.LOM.HallOfFame) || null;

  const FishingPier =
    typeof module !== 'undefined' && module.exports
      ? require('./fishing_pier.js')
      : (root.LOM && root.LOM.FishingPier) || null;

  const BuildLoadouts =
    typeof module !== 'undefined' && module.exports
      ? require('./build_loadouts.js')
      : (root.LOM && root.LOM.BuildLoadouts) || null;

  const SeasonalFestivals =
    typeof module !== 'undefined' && module.exports
      ? require('./seasonal_festivals.js')
      : (root.LOM && root.LOM.SeasonalFestivals) || null;

  const RunChronicles =
    typeof module !== 'undefined' && module.exports
      ? require('./run_chronicles.js')
      : (root.LOM && root.LOM.RunChronicles) || null;

  const MapBlueprints =
    typeof module !== 'undefined' && module.exports
      ? require('./map_blueprints.js')
      : (root.LOM && root.LOM.MapBlueprints) || null;

  const ComboTrials =
    typeof module !== 'undefined' && module.exports
      ? require('./combo_trials.js')
      : (root.LOM && root.LOM.ComboTrials) || null;

  const CompanionTactics =
    typeof module !== 'undefined' && module.exports
      ? require('./companion_tactics.js')
      : (root.LOM && root.LOM.CompanionTactics) || null;

  const TreasureMuseum =
    typeof module !== 'undefined' && module.exports
      ? require('./treasure_museum.js')
      : (root.LOM && root.LOM.TreasureMuseum) || null;

  const HeroClasses =
    typeof module !== 'undefined' && module.exports
      ? require('./hero_classes.js')
      : (root.LOM && root.LOM.HeroClasses) || null;

  const SpellGrimoire =
    typeof module !== 'undefined' && module.exports
      ? require('./spell_grimoire.js')
      : (root.LOM && root.LOM.SpellGrimoire) || null;

  const BossSouls =
    typeof module !== 'undefined' && module.exports
      ? require('./boss_souls.js')
      : (root.LOM && root.LOM.BossSouls) || null;

  const ArmorSmithy =
    typeof module !== 'undefined' && module.exports
      ? require('./armor_smithy.js')
      : (root.LOM && root.LOM.ArmorSmithy) || null;

  const BossCrucible =
    typeof module !== 'undefined' && module.exports
      ? require('./boss_crucible.js')
      : (root.LOM && root.LOM.BossCrucible) || null;

  const BondParlor =
    typeof module !== 'undefined' && module.exports
      ? require('./bond_parlor.js')
      : (root.LOM && root.LOM.BondParlor) || null;

  const ManaGreenhouse =
    typeof module !== 'undefined' && module.exports
      ? require('./mana_greenhouse.js')
      : (root.LOM && root.LOM.ManaGreenhouse) || null;

  const AncientShrines =
    typeof module !== 'undefined' && module.exports
      ? require('./ancient_shrines.js')
      : (root.LOM && root.LOM.AncientShrines) || null;

  const ManaCards =
    typeof module !== 'undefined' && module.exports
      ? require('./mana_cards.js')
      : (root.LOM && root.LOM.ManaCards) || null;

  const UlkanMines =
    typeof module !== 'undefined' && module.exports
      ? require('./ulkan_mines.js')
      : (root.LOM && root.LOM.UlkanMines) || null;

  const GeoAcademy =
    typeof module !== 'undefined' && module.exports
      ? require('./geo_academy.js')
      : (root.LOM && root.LOM.GeoAcademy) || null;

  const NiccoloBazaar =
    typeof module !== 'undefined' && module.exports
      ? require('./niccolo_bazaar.js')
      : (root.LOM && root.LOM.NiccoloBazaar) || null;

  const WorldContinent =
    typeof module !== 'undefined' && module.exports
      ? require('./world_continent.js')
      : (root.LOM && root.LOM.WorldContinent) || null;

  const StoryChronicle =
    typeof module !== 'undefined' && module.exports
      ? require('./story_chronicle.js')
      : (root.LOM && root.LOM.StoryChronicle) || null;

  const CodexData =
    typeof module !== 'undefined' && module.exports
      ? require('./codex_data.js')
      : root.LOM.CodexData;

  const GRID_SIZE = 6;
  const SAVE_SCHEMA_VERSION = Schemas.SAVE_SCHEMA_VERSION || 4;

  function emptyMana() {
    return { earth: 0, fire: 0, water: 0, wind: 0, light: 0, dark: 0 };
  }

  function emptySpirits() {
    return { wisp: 0, shade: 0, dryad: 0, aura: 0, sala: 0, gnome: 0, jinn: 0, undine: 0 };
  }

  function getDistanceFromHome(state, col, row) {
    return WorldScaling.getDistanceFromHome(state && state.placedArtifacts, col, row);
  }

  function createInitialGameState() {
    const grid = [];
    for (let r = 0; r < GRID_SIZE; r++) {
      const row = [];
      for (let c = 0; c < GRID_SIZE; c++) {
        row.push({
          col: c,
          row: r,
          artifactId: null,
          cleared: false,
          mana: emptyMana(),
          spirits: emptySpirits(),
          modifiers: {
            dominantElement: 'light',
            dominantSpirit: 'wisp',
            totalMana: 0,
            totalSpiritMana: 0,
            distanceFromHome: 0,
            enemyLevel: 1,
            enemyHpMult: 1.0,
            enemyAtkMult: 1.0,
            aggressionMult: 1.0,
            lootBonusPct: 0,
            rareDropBonusPct: 0,
            dangerTier: 1,
          },
        });
      }
      grid.push(row);
    }

    return {
      schemaVersion: SAVE_SCHEMA_VERSION,
      version: 9,
      gridSize: GRID_SIZE,
      grid,
      manaDayIdx: 0,
      daysPassed: 0,
      prestigeLoop: 0,
      noFutureMode: false,
      coopEnabled: false,
      finaleCleared: false,
      superbossCleared: false,
      bossRushClears: 0,
      bossRushBestTime: null,
      bossRushMedal: null,
      bossRushGoldClaimed: false,
      endlessBestFloor: 0,
      endlessMilestonesClaimed: [],
      bestComboEver: 0,
      spiritCoins: 1,
      spiritBlessings: { blessing_vigor: 0, blessing_might: 0, blessing_fortune: 0 },
      constellation: {},
      starlightSpentOther: 0,
      starlightAscension: { might: 0, vitality: 0, fortune: 0 },
      challengeSeals: [],
      weaponMastery: { sword: 0, spear: 0, hammer: 0, bow: 0, gloves: 0, staff: 0 },
      errandStats: { kills: 0, combo: 0, craft: 0, spirits: 0, reactions: 0, spiritCalls: 0 },
      combatFeats: { shadowsteps: 0, airJuggles: 0, propsSmashed: 0 },
      claimedErrands: [],
      cactusTalesTold: [],
      achievements: [],
      activeResonances: [],
      unlockedRelics: [],
      bestiary: {},
      claimedBestiary: [],
      bossRematchRecords: {},
      inventoryArtifacts: ['mailbox', 'mossy_stone'],
      placedArtifacts: {},
      activeQuests: [],
      completedQuests: [],
      gold: 50,
      materials: {
        moss_fiber: 1,
        cinder_shard: 0,
        moon_dew: 0,
        dragon_scale: 0,
        clockwork_gear: 0,
        star_quartz: 0,
        astral_gem: 0,
      },
      essences: { earth: 1, fire: 0, water: 0, wind: 1, light: 0, dark: 0 },
      forgeMaterials: { iron: 2, dior_wood: 1, mythril: 0, lorimar_iron: 0, dragonbone: 0, obsidian: 0, alumina: 0, adamantite: 0 },
      spiritEssences: { wisp: 1, shade: 0, dryad: 1, aura: 0, sala: 1, gnome: 0, jinn: 0, undine: 0 },
      feelSettings: { shakeIntensity: 'normal', reducedFlash: false },
      orchard: HomeWorkshops.createDefaultOrchard(),
      completedArcs: [],
      unlockedSecretEncounters: [],
      expeditionDepth: 'deep',
      worldTier: 1,
      worldCycle: 1,
      instrumentTuning: InstrumentMagic.createDefaultInstrumentTuning(),
      activeAllyMode: 'pet',
      ngPlusMode: 'normal',
      ngPlusCount: 0,
      storyGuests: StoryGuests ? StoryGuests.createDefaultGuestState() : { unlocked: [], activeGuestId: null, bondXp: {} },
      ringRingLand: RingRingLand ? RingRingLand.createDefaultRingLandState() : { unlockedBoards: ['meadow_trail'], totalClears: 0, totalExpeditions: 0, battlesWon: 0, petStats: {}, foundCards: [], lastSummary: null, activeRun: null },
      forgeCodex: ForgeCodex ? ForgeCodex.createDefaultForgeCodex() : { synergies: [], recipes: [], milestonesClaimed: 0, bonusAtk: 0, bonusHp: 0 },
      dailyChallenges: DailyChallenges ? DailyChallenges.createDefaultDailyState() : { dateKey: '', contracts: [], rerollsUsed: 0, chestClaimed: false, streak: 0, bestStreak: 0, lastFullClearDate: null, totalContractsClaimed: 0, totalFullClears: 0, claimedStreakMilestones: [], dailySpireBest: {} },
      worldEvents: WorldEvents ? WorldEvents.createDefaultWorldEventsState() : {
        lastSyncDay: -1,
        active: { rift: null, caravan: null, surge: null },
        resolvedToday: { rift: false, caravanDefense: false, surge: false },
        caravanPurchasesToday: [],
        relocatingEvents: {},
        chronicle: { totalResolved: 0, riftsStabilized: 0, caravansDefended: 0, surgesChanneled: 0, uniqueRiftsCleared: [], milestonesClaimed: [] },
      },
      jumiWorkshop: JumiWorkshop ? JumiWorkshop.createDefaultJumiState() : {
        shards: 2,
        nextGemSeq: 2,
        gems: [{ uid: 'gem_1', gemId: 'pearl', tier: 1 }],
        sockets: { weapon: [null, null], armor: [null, null] },
        almanac: { discoveredGems: ['pearl'], discoveredSets: [], milestonesClaimed: [] },
        totalPolishes: 0,
        totalFusions: 0,
        totalShardsFound: 2,
      },
      hearthKitchen: HearthKitchen ? HearthKitchen.createDefaultKitchenState() : {
        pantrySpices: 2,
        nextBentoSeq: 2,
        activeFeast: null,
        bento: [{ uid: 'bento_1', recipeId: 'bellgrape_honey_tart', masterpiece: false, battles: 3 }],
        cookbook: { discoveredRecipes: ['bellgrape_honey_tart'], milestonesClaimed: [] },
        totalCooked: 0,
        totalMasterpieces: 0,
        totalFeastsServed: 0,
      },
      manaLabyrinth: ManaLabyrinth ? ManaLabyrinth.createDefaultLabyrinthState() : {
        astralPetals: 0,
        totalPetalsEarned: 0,
        totalRuns: 0,
        totalClears: 0,
        bestTier: 0,
        runSeq: 1,
        mastery: { root_of_might: 0, canopy_of_vigor: 0, breeze_of_alacrity: 0, dew_of_fortune: 0, bark_of_resilience: 0, heart_of_tree: 0 },
        activeRun: null,
      },
      weaponAwakening: WeaponAwakening ? WeaponAwakening.createDefaultAwakeningState() : {
        unlocked: { sword: [], spear: [], hammer: [], bow: [], gloves: [], staff: [] },
        activePaths: { sword: 'paladin_aegis', spear: 'skyward_dragoon', hammer: 'earthshaker_titan', bow: 'moonlight_ranger', gloves: 'cyclone_brawler', staff: 'astral_archmage' },
        milestonesClaimed: [],
        totalRespecs: 0,
      },
      spiritSanctuary: SpiritSanctuary ? SpiritSanctuary.createDefaultSanctuaryState() : {
        spiritXp: { wisp: 0, shade: 0, dryad: 0, aura: 0, sala: 0, gnome: 0, jinn: 0, undine: 0 },
        activePatronId: 'wisp',
        lastFreeHarmonyDay: -1,
        perfectStreak: 0,
        bestStreak: 0,
        totalSessions: 0,
        totalCoinsWoven: 0,
        milestonesClaimed: [],
      },
      grandAlmanac: GrandAlmanac ? GrandAlmanac.createDefaultAlmanacState() : { claimedTiers: [] },
      guildHall: GuildContracts ? GuildContracts.createDefaultGuildState() : {
        seals: 0,
        lifetimeSeals: 0,
        totalClears: 0,
        contractRecords: {},
        trophyIds: [],
        quartermasterPurchases: 0,
      },
      petColosseum: PetColosseum ? PetColosseum.createDefaultPetColosseumState() : {
        speciesStages: { rabite: 1 },
        cupRibbons: [],
        arenaMedals: 0,
        lifetimeMedals: 0,
        cupsWon: 0,
        totalDuelsWon: 0,
        shopPurchases: 0,
        activeMatch: null,
      },
      homeEstate: HomeEstate ? HomeEstate.createDefaultEstateState() : {
        craftedIds: ['plush_rabite_rug'],
        slots: { hearth: null, study_alcove: null, trophy_wall: null, window_nook: null, centerpiece: null, garden_balcony: null },
        lastHospitalityDay: -1,
        totalHospitalities: 0,
      },
      arcanaGrimoire: ArcanaGrimoire ? ArcanaGrimoire.createDefaultArcanaState() : {
        cardRanks: {},
        activeDeck: [null, null],
        totalFusions: 0,
        totalUpgrades: 0,
      },
      skyshipFleet: SkyshipFleet ? SkyshipFleet.createDefaultSkyshipState() : {
        unlockedVessels: ['wind_sail_skiff'],
        activeVesselId: 'wind_sail_skiff',
        upgrades: { hull: 1, sails: 1, cannons: 1 },
        voyagesCompleted: 0,
        chartedRouteIds: [],
        totalCargoHauls: 0,
        activeVoyage: null,
      },
      alchemySatchel: AlchemySatchel ? AlchemySatchel.createDefaultAlchemyState() : {
        stock: {},
        equippedElixirId: null,
        totalBrewed: 0,
        totalUsed: 0,
        relicAwakenings: {},
      },
      villageTheater: VillageTheater ? VillageTheater.createDefaultVillageState() : {
        hearts: {},
        chattedDay: {},
        favoredDay: {},
        activeBlessingId: null,
        totalChats: 0,
        totalFavors: 0,
        theaterReplays: 0,
      },
      concertHall: ConcertHall ? ConcertHall.createDefaultConcertState() : {
        customMotif: { instrumentId: 'harp', steps: [0, 2, 3, 4, 3, 2, 1, 0] },
        unlockedPieces: [],
        bestGrades: {},
        activeEncoreId: null,
        totalRecitals: 0,
      },
      starForge: StarForge ? StarForge.createDefaultStarForgeState() : {
        forgedStars: {},
        equippedByClass: {},
        totalInfusions: 0,
      },
      hallOfFame: HallOfFame ? HallOfFame.createDefaultHallOfFameState() : {
        records: { battlesWon: 0, peakHit: 0, maxCombo: 0, totalParries: 0, totalShadowsteps: 0, totalAirJuggles: 0, totalBossesDefeated: 0, sandboxSessions: 0 },
        unlockedTitles: [],
        activeTitleId: null,
      },
      fishingPier: FishingPier ? FishingPier.createDefaultFishingState() : {
        activeSpotId: 'hillside_creek',
        activeBaitId: 'river_worm',
        discovered: {},
        creel: {},
        featuredFishId: null,
        totalCasts: 0,
        totalCaught: 0,
        perfectCatches: 0,
        totalSold: 0,
        totalFilleted: 0,
        lastTideBonusDay: -1,
      },
      buildLoadouts: BuildLoadouts ? BuildLoadouts.createDefaultBuildLoadoutsState() : {
        slots: { slot_1: null, slot_2: null, slot_3: null, slot_4: null },
        activeProfileId: null,
        lastArchetypeId: null,
        totalApplies: 0,
      },
      seasonalFestivals: SeasonalFestivals ? SeasonalFestivals.createDefaultFestivalState() : {
        seasonOffset: 0,
        stampedSeasons: [],
        lastCelebratedCycle: -1,
        totalCelebrations: 0,
        boughtStallsByCycle: {},
        activeBlessing: null,
      },
      runChronicles: RunChronicles ? RunChronicles.createDefaultRunChroniclesState() : {
        runs: [],
        personalBests: { spire: null, labyrinth: null, guild: null, boss_rush: null },
        totalArchived: 0,
      },
      comboTrials: ComboTrials ? ComboTrials.createDefaultComboTrialsState() : {
        completed: {},
        bestTimes: {},
        totalClears: 0,
        lastTrialId: null,
      },
      companionTactics: CompanionTactics ? CompanionTactics.createDefaultTacticsState() : {
        aggression: 0,
        approach: 0,
        activeGambits: [],
        activePresetId: 'balanced_classic',
      },
      treasureMuseum: TreasureMuseum ? TreasureMuseum.createDefaultMuseumState() : {
        featuredIds: [],
        lastStipendDay: -1,
        totalVisitors: 0,
        totalStipendGold: 0,
      },
      heroClasses: HeroClasses ? HeroClasses.createDefaultHeroClassesState() : {
        activeClassId: 'mana_wanderer',
        unlocked: ['mana_wanderer'],
        classXp: { mana_wanderer: 0 },
        mastered: [],
        equippedChains: [null, null],
        claimedMilestones: [],
        totalPromotions: 0,
      },
      spellGrimoire: SpellGrimoire ? SpellGrimoire.createDefaultSpellGrimoireState() : {
        ranks: { wisp_solar_lance: 1 },
        equippedSlots: ['wisp_solar_lance', null],
        totalCasts: 0,
        totalSpellweaves: 0,
      },
      bossSouls: BossSouls ? BossSouls.createDefaultBossSoulsState() : {
        ranks: {},
        majorId: null,
        minorIds: [null, null],
        totalProcs: 0,
      },
      armorSmithy: ArmorSmithy ? ArmorSmithy.createDefaultArmorSmithyState() : {
        forged: {},
        equipped: { helm: null, mail: null, mantle: null },
        totalForges: 0,
      },
      bossCrucible: BossCrucible ? BossCrucible.createDefaultBossCrucibleState() : {
        records: {},
        totalClears: 0,
      },
      bondParlor: BondParlor ? BondParlor.createDefaultBondParlorState() : {
        completed: {},
        totalExUnites: 0,
      },
      manaGreenhouse: ManaGreenhouse ? ManaGreenhouse.createDefaultManaGreenhouseState() : {
        plots: Array.from({ length: 9 }, () => ({ seedId: null, growth: 0, spiritDew: null })),
        discovered: {},
        activeDew: null,
        totalHarvests: 0,
      },
      ancientShrines: AncientShrines ? AncientShrines.createDefaultAncientShrinesState() : {
        awakened: {},
        activeSealId: null,
      },
      manaCards: ManaCards ? ManaCards.createDefaultManaCardsState() : {
        owned: ['card_rabite', 'card_kettleton', 'card_pip', 'card_ribbit', 'card_pippin', 'card_slime'],
        deck: ['card_rabite', 'card_kettleton', 'card_pip', 'card_ribbit', 'card_pippin'],
        rivalsBeaten: {},
        totalWins: 0,
        totalDuels: 0,
      },
      ulkanMines: UlkanMines ? UlkanMines.createDefaultUlkanMinesState() : {
        totalDigs: 0,
        motherlodeClears: 0,
        caveIns: 0,
        oreDust: 0,
        totalGoldMined: 0,
        discovered: [],
        findCounts: {},
        craftedGems: [],
        equippedGemId: null,
        selectedDepthId: 'depth_copper',
        history: [],
      },
      geoAcademy: GeoAcademy ? GeoAcademy.createDefaultGeoAcademyState() : {
        credits: 0,
        totalCircuitsSolved: 0,
        practiceSolved: 0,
        parThreeStars: 0,
        prismsOverdriven: 0,
        totalProcs: 0,
        solvedTheses: {},
        sigilRanks: {},
        equippedSigilId: null,
        selectedTierId: 'tier_apprentice',
        history: [],
      },
      niccoloBazaar: NiccoloBazaar ? NiccoloBazaar.createDefaultBazaarState() : {
        currentPostId: 'post_domina',
        cycle: 1,
        reputation: 0,
        marks: 0,
        totalProfitGold: 0,
        totalTrades: 0,
        dealsSealed: 0,
        sRankBargains: 0,
        totalProcs: 0,
        cargo: {},
        signetRanks: {},
        equippedSignetId: null,
        history: [],
      },
      worldTravel: WorldContinent ? WorldContinent.createDefaultWorldTravelState() : {
        currentStageId: 'home_village_square',
        visitedStages: ['home_village_square'],
        lootedChests: [],
        surveyedVistas: [],
        claimedOutposts: [],
        attunedWaygates: [],
        lastChestRefreshDay: 0,
        spawnX: 1900,
        spawnZ: 1258,
        totalTransitions: 0,
      },
      storyChronicle: StoryChronicle ? StoryChronicle.createInitialStoryChronicleState() : {
        currentChapterId: 'ch1_first_dawn',
        unlockedChapters: ['ch1_first_dawn'],
        claimedChapters: [],
        watchedCutscenes: [],
        choices: {},
        fatePoints: { dawnkeeper: 0, wildheart: 0, starweaver: 0, sovereign: 0 },
        confrontedBosses: [],
        activeTitle: 'Wandering Parchment-Bearer',
        epilogueUnlocked: false,
      },
      masteryBadges: [],
      unlockedExclusiveCards: [],
      lastFestivalDay: -1,
      loadoutPresets: { A: null, B: null },
      corral: {
        eggs: 1,
        activeSpecies: 'rabite',
        unlockedSpecies: ['rabite'],
        petLevel: 1,
        petXp: 0,
        petBond: 1, // 1..5 Affection Hearts boosting Synchro Link!
        customPetName: '',
        evolved: false,
        companionStance: 'assault',
        personality: HomeWorkshops.createDefaultPersonality(),
        traitBonuses: HomeWorkshops.createDefaultTraitBonuses(),
      },
      golem: {
        built: false,
        tier: 1, // 1=Brass, 2=Mythril, 3=Adamant
        logic: 'striker',
        customGolemName: '',
        logicGrid: GolemWorkshop.createDefaultGolemGrid(),
        unlockedBlocks: GolemWorkshop.createDefaultUnlockedBlocks(),
        activeAllyMode: 'pet',
      },
      hero: {
        name: 'Aurelia',
        level: 1,
        xp: 0,
        maxHp: 110,
        hp: 110,
        activeInstrument: 'harp',
        relicId: null,
        outfitId: 'classic',
        abilitySlots: ['lunge', 'backflip', 'guard', 'jump'],
        abilityUses: {
          lunge: 0, backflip: 0, guard: 0, jump: 0,
          roll: 0, grapple: 0, counter: 0, double_jump: 0, spin: 0,
        },
        unlockedSTs: [],
        stSlots: [null, null, null, null],
        activeSTSlot: 0,
        activeSTId: null,
        weapon: {
          classId: 'sword',
          name: 'Storybook Blade',
          materialId: 'iron',
          baseAtk: 14,
          temperBonusAtk: 0,
          temperLevel: 0,
          infusedElement: null,
          spiritInfusions: emptySpirits(),
          mysticCards: [], // Classic 3-slot push-shift Mystic Card queue!
          history: [],
        },
        armor: {
          name: 'Traveler Tunic',
          materialId: 'iron',
          baseDef: 2,
          temperBonusDef: 0,
          hpBonus: 0,
          forgeLevel: 0,
          spiritInfusions: emptySpirits(),
          resistances: emptyMana(),
          history: [],
        },
      },
      diary: [
        'Lil\' Sprout: "An empty map waits like fresh watercolor paper! Place your Mailbox to begin."',
      ],
    };
  }

  function getNeighbors(col, row) {
    const dirs = [[0, -1], [1, 0], [0, 1], [-1, 0]];
    const out = [];
    for (const [dc, dr] of dirs) {
      const nc = col + dc;
      const nr = row + dr;
      if (nc >= 0 && nc < GRID_SIZE && nr >= 0 && nr < GRID_SIZE) {
        out.push({ col: nc, row: nr });
      }
    }
    return out;
  }

  function getManaDay(state) {
    const list = Schemas.MANA_DAYS;
    return list[((state.manaDayIdx || 0) % list.length + list.length) % list.length];
  }

  function advanceManaDay(state) {
    state.manaDayIdx = ((state.manaDayIdx || 0) + 1) % Schemas.MANA_DAYS.length;
    state.daysPassed = (state.daysPassed || 0) + 1;
    if (state.orchard) {
      state.orchard.ripeness = Math.min(100, (state.orchard.ripeness || 0) + 40);
    }
    if (WorldEvents && typeof WorldEvents.syncWorldEvents === 'function') {
      WorldEvents.syncWorldEvents(state, Schemas);
      recalculateMana(state);
    }
    return getManaDay(state);
  }

  function harvestOrchard(state) {
    if (!state.orchard || state.orchard.ripeness < 100) {
      return { ok: false, reason: `Orchard is ${Math.floor(state.orchard?.ripeness || 0)}% ripe—rest or battle to ripen!` };
    }
    state.orchard.ripeness = 0;
    state.orchard.produce += 2;
    const fruit = Schemas.PRODUCE_NAMES[(state.manaDayIdx + state.orchard.produce) % Schemas.PRODUCE_NAMES.length];
    state.diary.push(`Harvested 2 fresh ${fruit} from Trent's Orchard!`);
    return { ok: true, fruit, produce: state.orchard.produce };
  }

  function feedPet(state) {
    if (!state.orchard || state.orchard.produce < 1) {
      return { ok: false, reason: 'No Orchard Produce left! Harvest Trent\'s Orchard or visit Pip\'s Bazaar.' };
    }
    state.orchard.produce -= 1;
    const c = state.corral;
    let leveled = false;
    if (c.petLevel < 10) {
      c.petXp += 35;
      while (c.petXp >= c.petLevel * 30 && c.petLevel < 10) {
        c.petXp -= c.petLevel * 30;
        c.petLevel += 1;
        leveled = true;
      }
    }
    state.hero.hp = Math.min(state.hero.maxHp, state.hero.hp + 15);
    c.petBond = Math.min(5, (c.petBond || 1) + 1);
    const sp = Schemas.PET_SPECIES[c.activeSpecies];
    const pName = c.customPetName || sp.name;
    state.diary.push(leveled ? `${pName} grew to Lv.${c.petLevel} (Bond ♥${c.petBond}/5)!` : `Fed ${pName} fresh orchard fruit (Bond ♥${c.petBond}/5)!`);
    return { ok: true, leveled, petLevel: c.petLevel, petBond: c.petBond };
  }

  function hatchOrSwapPet(state) {
    const c = state.corral;
    const allOrder = Object.keys(Schemas.PET_SPECIES);
    if (c.eggs > 0) {
      const locked = allOrder.find((id) => !c.unlockedSpecies.includes(id));
      if (locked) {
        c.eggs -= 1;
        c.unlockedSpecies.push(locked);
        c.activeSpecies = locked;
        const sp = Schemas.PET_SPECIES[locked];
        state.diary.push(`Hatched a Mystery Egg -> ${sp.name} joined the Monster Corral!`);
        return { ok: true, hatched: true, species: sp };
      }
    }
    const idx = c.unlockedSpecies.indexOf(c.activeSpecies);
    c.activeSpecies = c.unlockedSpecies[(idx + 1) % c.unlockedSpecies.length];
    return { ok: true, hatched: false, species: Schemas.PET_SPECIES[c.activeSpecies] };
  }

  /** Step 6: Evolve your Corral Pet into its Ascended Form once Lv.5+! */
  function evolvePet(state, costGold = 80) {
    const c = state.corral;
    if (c.evolved) return { ok: false, reason: 'Your Monster Corral Pets are already Ascended!' };
    if (c.petLevel < 5) return { ok: false, reason: `Feed your Pet to Lv.5 first (currently Lv.${c.petLevel})!` };
    if (state.gold < costGold) return { ok: false, reason: `Need ${costGold}g for Pet Evolution Ceremony.` };
    state.gold -= costGold;
    c.evolved = true;
    c.petBond = 5;
    const sp = Schemas.PET_SPECIES[c.activeSpecies];
    state.diary.push(`✨ EVOLUTION! ${sp.name} ascended into ${sp.evolvedIcon} ${sp.evolvedName}!`);
    return { ok: true, species: sp };
  }

  /** Step 11: Custom Companion Pet Naming */
  function renamePet(state, newName) {
    const cleaned = String(newName || '').trim().slice(0, 22);
    if (!cleaned) return { ok: false, reason: 'Please enter a valid Pet name.' };
    state.corral.customPetName = cleaned;
    state.diary.push(`Named faithful Corral companion "${cleaned}"!`);
    return { ok: true, name: cleaned };
  }

  /** Step 11 & Milestone 4: New Game+ Storybook Prestige (Normal / Nightmare / No Future) */
  function startNewGamePlus(state, modeId, opts) {
    if (modeId) {
      const res = NewGamePlus.startNewGamePlus(state, modeId, createInitialGameState, opts);
      if (!res.ok) return res;
      state.prestigeLoop = (state.prestigeLoop || 0) + 1;
      if (WorldEvents && typeof WorldEvents.resetActiveForNewGamePlus === 'function') {
        WorldEvents.resetActiveForNewGamePlus(state);
      }
      if (ManaLabyrinth && typeof ManaLabyrinth.resetActiveRunForNewGamePlus === 'function') {
        ManaLabyrinth.resetActiveRunForNewGamePlus(state);
      }
      recalculateMana(state);
      evaluateResonances(state);
      return Object.assign({}, res, { prestigeLoop: state.prestigeLoop });
    }
    for (let r = 0; r < GRID_SIZE; r++) {
      for (let c = 0; c < GRID_SIZE; c++) {
        state.grid[r][c].artifactId = null;
        state.grid[r][c].cleared = false;
        state.grid[r][c].mana = emptyMana();
      }
    }
    state.prestigeLoop = (state.prestigeLoop || 0) + 1;
    state.inventoryArtifacts = ['mailbox', 'mossy_stone'];
    state.placedArtifacts = {};
    state.activeQuests = [];
    state.completedQuests = [];
    state.activeResonances = [];
    if (WorldEvents && typeof WorldEvents.resetActiveForNewGamePlus === 'function') {
      WorldEvents.resetActiveForNewGamePlus(state);
    }
    if (ManaLabyrinth && typeof ManaLabyrinth.resetActiveRunForNewGamePlus === 'function') {
      ManaLabyrinth.resetActiveRunForNewGamePlus(state);
    }
    state.gold += 100;
    state.spiritCoins = (state.spiritCoins || 0) + 2;
    state.hero.hp = state.hero.maxHp;
    recalculateMana(state);
    evaluateResonances(state);
    state.diary.push(`✨ Began NEW GAME+ Cycle ${state.prestigeLoop}! Kept all gear, pets, relics & trophies (+100g & +2 Spirit Coins)!`);
    return { ok: true, prestigeLoop: state.prestigeLoop };
  }

  function isNewGamePlusUnlocked(state) {
    return NewGamePlus.isNewGamePlusUnlocked(state);
  }

  function tuneInstrument(state, instId, coinCost = 1) {
    const res = InstrumentMagic.tuneInstrumentWithCoins(state, instId, coinCost);
    if (res.ok) {
      const inst = Schemas.INSTRUMENTS[instId];
      state.diary.push(`♪ Tuned ${inst ? inst.name : instId} to Rank ${res.rank}/${InstrumentMagic.MAX_TUNING_RANK}!`);
    }
    return res;
  }

  function placeGolemLogicBlock(state, cellIdx, blockId) {
    if (!state.golem) state.golem = GolemWorkshop.ensureGolemWorkshopState(null);
    return GolemWorkshop.placeLogicBlock(state.golem, cellIdx, blockId);
  }

  function applyGolemPreset(state, presetId) {
    if (!state.golem) state.golem = GolemWorkshop.ensureGolemWorkshopState(null);
    const res = GolemWorkshop.applyPreset(state.golem, presetId);
    if (res.ok && res.preset) {
      state.diary.push(`⚙ Loaded Golem Preset: ${res.preset.icon} ${res.preset.name} (${res.compiled.synergies.length} circuits active)!`);
    }
    return res;
  }

  function setActiveAllyMode(state, mode) {
    return GolemWorkshop.setActiveAllyMode(state, mode);
  }

  function buildOrUpgradeGolem(state, costGold = 60) {
    const g = state.golem;
    if (g.built && g.tier >= 3) return { ok: false, reason: 'Adamant Golem is already at MAX Tier 3!' };
    if (state.gold < costGold) return { ok: false, reason: `Need ${costGold}g to build/upgrade your Golem.` };
    state.gold -= costGold;
    if (!g.built) {
      g.built = true;
      g.tier = 1;
    } else {
      g.tier = Math.min(3, g.tier + 1);
    }
    const names = ['Brass Golem', 'Mythril Golem', 'Adamant Golem'];
    const gName = names[g.tier - 1];
    state.diary.push(`Golem Workshop assembled ${gName} (Logic: ${g.logic.toUpperCase()})!`);
    return { ok: true, golemName: gName, tier: g.tier };
  }

  function cycleGolemLogic(state) {
    const order = Object.keys(Schemas.GOLEM_LOGIC);
    const idx = order.indexOf(state.golem.logic);
    state.golem.logic = order[(idx + 1) % order.length];
    return Schemas.GOLEM_LOGIC[state.golem.logic];
  }

  /** Step 12: Custom Clockwork Golem Naming */
  function renameGolem(state, newName) {
    const cleaned = String(newName || '').trim().slice(0, 22);
    if (!cleaned) return { ok: false, reason: 'Please enter a valid Golem name.' };
    state.golem.customGolemName = cleaned;
    state.diary.push(`Workshop stamped Clockwork Golem nameplate: "${cleaned}"!`);
    return { ok: true, name: cleaned };
  }

  /** Step 12: Evaluate Active Secret Mystic Card Forge Synergies */
  function getActiveForgeSynergies(cards) {
    return TemperingMath.getActiveForgeSynergies(cards, Schemas.FORGE_SYNERGIES);
  }

  function buyShopItem(state, wareId) {
    const ware = Schemas.SHOP_WARES.find((w) => w.id === wareId);
    if (!ware) return { ok: false, reason: 'Unknown bazaar item.' };
    if (state.gold < ware.cost) return { ok: false, reason: `Need ${ware.cost}g for ${ware.name}.` };
    state.gold -= ware.cost;
    if (ware.kind === 'egg') state.corral.eggs += 1;
    else if (ware.kind === 'produce') state.orchard.produce += 2;
    else if (ware.kind === 'material') state.materials[ware.itemId] = (state.materials[ware.itemId] || 0) + 1;
    else if (ware.kind === 'essence') state.essences[ware.itemId] = (state.essences[ware.itemId] || 0) + 1;
    else if (ware.kind === 'forgeMaterial') {
      if (!state.forgeMaterials) state.forgeMaterials = { iron: 0, dior_wood: 0, mythril: 0, lorimar_iron: 0, dragonbone: 0 };
      state.forgeMaterials[ware.itemId] = (state.forgeMaterials[ware.itemId] || 0) + 1;
    }
    state.diary.push(`Bought ${ware.name} from Peddler Pip's Bazaar!`);
    return { ok: true, ware };
  }

  function summarizeCardBonuses(cards, infusedElement) {
    return TemperingMath.summarizeCardBonuses(cards, Schemas.MYSTIC_CARDS, infusedElement);
  }

  function summarizeResonances(state) {
    let hpBonus = 0;
    let atkBonus = 0;
    let stMult = 1.0;
    let lootBonus = 0;
    for (const rid of state.activeResonances || []) {
      const r = Schemas.WORLD_RESONANCES.find((x) => x.id === rid);
      if (!r) continue;
      hpBonus += r.hpBonus || 0;
      atkBonus += r.atkBonus || 0;
      stMult *= r.stMult || 1.0;
      lootBonus += r.lootBonus || 0;
    }
    return { hpBonus, atkBonus, stMult, lootBonus };
  }

  function evaluateResonances(state) {
    const active = [];
    for (const res of Schemas.WORLD_RESONANCES) {
      const pos = state.placedArtifacts[res.anchor];
      if (!pos) continue;
      const nbs = getNeighbors(pos.col, pos.row);
      const hit = nbs.some((nb) => {
        const nbArt = state.grid[nb.row][nb.col].artifactId;
        return nbArt && res.partners.includes(nbArt);
      });
      if (hit) active.push(res.id);
    }
    const prev = state.activeResonances || [];
    const newlyActivated = active.filter((id) => !prev.includes(id));
    state.activeResonances = active;

    // Apply Hero Level + Resonance + Relic + Spirit Altar Max HP bonus cleanly
    const sum = summarizeResonances(state);
    const relic = state.hero && state.hero.relicId ? Schemas.RELICS[state.hero.relicId] : null;
    const sb = summarizeSpiritBlessings(state);
    const lvBonusHp = Math.max(0, ((state.hero && state.hero.level) || 1) - 1) * 6;
    const armorHpBonus = (state.hero && state.hero.armor && state.hero.armor.hpBonus) || 0;
    const weBonusHp = (WorldEvents && typeof WorldEvents.getChronicleBonuses === 'function')
      ? (WorldEvents.getChronicleBonuses(state).bonusHp || 0)
      : 0;
    const jumiBonusHp = (JumiWorkshop && typeof JumiWorkshop.summarizeJumiBonuses === 'function')
      ? (JumiWorkshop.summarizeJumiBonuses(state).hpBonus || 0)
      : 0;
    const kitchenBonusHp = (HearthKitchen && typeof HearthKitchen.summarizeKitchenBonuses === 'function')
      ? (HearthKitchen.summarizeKitchenBonuses(state).hpBonus || 0)
      : 0;
    const labMasteryHp = (ManaLabyrinth && typeof ManaLabyrinth.getMasteryBonuses === 'function')
      ? (ManaLabyrinth.getMasteryBonuses(state).hpBonus || 0)
      : 0;
    const activeWClass = (state.hero && state.hero.weapon && state.hero.weapon.classId) || 'sword';
    const awakeningHp = (WeaponAwakening && typeof WeaponAwakening.getActiveAwakeningProfile === 'function')
      ? (WeaponAwakening.getActiveAwakeningProfile(state, activeWClass).hpBonus || 0)
      : 0;
    const sanctuaryHp = (SpiritSanctuary && typeof SpiritSanctuary.summarizeSanctuaryBonuses === 'function')
      ? (SpiritSanctuary.summarizeSanctuaryBonuses(state).hpBonus || 0)
      : 0;
    const crownHp = (GrandAlmanac && typeof GrandAlmanac.getCrownBonuses === 'function')
      ? (GrandAlmanac.getCrownBonuses(state).bonusHp || 0)
      : 0;
    const guildHp = (GuildContracts && typeof GuildContracts.getHunterRankBonuses === 'function')
      ? (GuildContracts.getHunterRankBonuses(state).bonusHp || 0)
      : 0;
    const petColHp = (PetColosseum && typeof PetColosseum.getPetColosseumBonuses === 'function')
      ? (PetColosseum.getPetColosseumBonuses(state).bonusHp || 0)
      : 0;
    const estateHp = (HomeEstate && typeof HomeEstate.getEstateBonuses === 'function')
      ? (HomeEstate.getEstateBonuses(state).hpBonus || 0)
      : 0;
    const arcanaHp = (ArcanaGrimoire && typeof ArcanaGrimoire.getArcanaBonuses === 'function')
      ? (ArcanaGrimoire.getArcanaBonuses(state).hpBonus || 0)
      : 0;
    const skyshipHp = (SkyshipFleet && typeof SkyshipFleet.getSkyshipBonuses === 'function')
      ? (SkyshipFleet.getSkyshipBonuses(state).hpBonus || 0)
      : 0;
    const alchemyHp = (AlchemySatchel && typeof AlchemySatchel.getAlchemyBonuses === 'function')
      ? (AlchemySatchel.getAlchemyBonuses(state).hpBonus || 0)
      : 0;
    const villageHp = (VillageTheater && typeof VillageTheater.getVillageBonuses === 'function')
      ? (VillageTheater.getVillageBonuses(state).hpBonus || 0)
      : 0;
    const concertHp = (ConcertHall && typeof ConcertHall.getConcertBonuses === 'function')
      ? (ConcertHall.getConcertBonuses(state).hpBonus || 0)
      : 0;
    const starForgeHp = (StarForge && typeof StarForge.getStarForgeBonuses === 'function')
      ? (StarForge.getStarForgeBonuses(state, activeWClass).hpBonus || 0)
      : 0;
    const hofHp = (HallOfFame && typeof HallOfFame.getHallOfFameBonuses === 'function')
      ? (HallOfFame.getHallOfFameBonuses(state).hpBonus || 0)
      : 0;
    const fishingHp = (FishingPier && typeof FishingPier.getFishingBonuses === 'function')
      ? (FishingPier.getFishingBonuses(state).hpBonus || 0)
      : 0;
    const festivalHp = (SeasonalFestivals && typeof SeasonalFestivals.getFestivalBonuses === 'function')
      ? (SeasonalFestivals.getFestivalBonuses(state).hpBonus || 0)
      : 0;
    const targetMaxHp = 110 + lvBonusHp + sum.hpBonus + (relic ? relic.hpBonus || 0 : 0) + sb.hpBonus + armorHpBonus + weBonusHp + jumiBonusHp + kitchenBonusHp + labMasteryHp + awakeningHp + sanctuaryHp + crownHp + guildHp + petColHp + estateHp + arcanaHp + skyshipHp + alchemyHp + villageHp + concertHp + starForgeHp + hofHp + fishingHp + festivalHp;
    if (state.hero) {
      const delta = targetMaxHp - state.hero.maxHp;
      state.hero.maxHp = targetMaxHp;
      if (delta > 0) state.hero.hp = Math.min(state.hero.maxHp, state.hero.hp + delta);
      else state.hero.hp = Math.min(state.hero.maxHp, state.hero.hp);
    }
    return newlyActivated.map((id) => Schemas.WORLD_RESONANCES.find((x) => x.id === id)).filter(Boolean);
  }

  function summarizeSpiritBlessings(state) {
    const counts = state.spiritBlessings || {};
    let hpBonus = 0;
    let atkBonus = 0;
    let lootBonus = 0;
    for (const b of Schemas.SPIRIT_BLESSINGS) {
      const n = counts[b.id] || 0;
      hpBonus += (b.hpBonus || 0) * n;
      atkBonus += (b.atkBonus || 0) * n;
      lootBonus += (b.lootBonus || 0) * n;
    }
    return { hpBonus, atkBonus, lootBonus };
  }

  function claimSpiritBlessing(state, blessingId) {
    const b = Schemas.SPIRIT_BLESSINGS.find((x) => x.id === blessingId);
    if (!b) return { ok: false, reason: 'Unknown Spirit Blessing.' };
    if (!state.spiritBlessings) state.spiritBlessings = { blessing_vigor: 0, blessing_might: 0, blessing_fortune: 0 };
    const cur = state.spiritBlessings[blessingId] || 0;
    if (cur >= 3) return { ok: false, reason: `${b.name} is already at MAX rank (3/3)!` };
    if ((state.spiritCoins || 0) < b.costCoins) {
      return { ok: false, reason: `Need ${b.costCoins} Spirit Coins (play [I] near floating Mana Spirits in combat!).` };
    }
    state.spiritCoins -= b.costCoins;
    state.spiritBlessings[blessingId] = cur + 1;
    evaluateResonances(state);
    state.diary.push(`✦ Spirit Altar bestowed ${b.icon} ${b.name} (Rank ${cur + 1}/3)!`);
    return { ok: true, blessing: b, rank: cur + 1 };
  }

  function getWeaponMasteryLevel(state, classId) {
    const xp = (state.weaponMastery && state.weaponMastery[classId]) || 0;
    if (xp <= 100) return Math.min(5, 1 + Math.floor(xp / 25));
    if (xp >= 1000) return Math.min(25, 15 + Math.floor((xp - 1000) / 200));
    if (xp >= 860) return 14;
    if (xp >= 730) return 13;
    if (xp >= 610) return 12;
    if (xp >= 500) return 11;
    if (xp >= 400) return 10;
    if (xp >= 320) return 9;
    if (xp >= 250) return 8;
    if (xp >= 190) return 7;
    if (xp >= 140) return 6;
    return 5;
  }

  function addWeaponMasteryXp(state, classId, xpGain = 25) {
    if (!state.weaponMastery) state.weaponMastery = { sword: 0, spear: 0, hammer: 0, bow: 0, gloves: 0, staff: 0 };
    const grandPct = WeaponAwakening && typeof WeaponAwakening.getGrandArmsBonuses === 'function'
      ? (WeaponAwakening.getGrandArmsBonuses(state).masteryXpBonusPct || 0)
      : 0;
    const effXp = Math.max(1, Math.round(xpGain * (1 + grandPct / 100)));
    const before = getWeaponMasteryLevel(state, classId);
    state.weaponMastery[classId] = Math.min(3000, (state.weaponMastery[classId] || 0) + effXp);
    const after = getWeaponMasteryLevel(state, classId);
    if (after > before) {
      const wc = Schemas.WEAPON_CLASSES[classId];
      state.diary.push(`⚔ ${wc ? wc.name : classId} Mastery rose to Lv.${after}/25!`);
    }
    return { level: after, leveledUp: after > before, xpApplied: effXp };
  }

  function cycleExpeditionDepth(state) {
    const order = ['standard', 'deep', 'abyssal', 'odyssey', 'eternal'];
    const curIdx = order.indexOf(state.expeditionDepth || 'deep');
    const next = order[(curIdx + 1) % order.length];
    state.expeditionDepth = next;
    return DungeonExpeditions.getExpeditionDepthMeta(next);
  }

  function cycleWorldTier(state) {
    const cur = Math.max(1, Math.min(10, state.worldTier || 1));
    const next = (cur % 10) + 1;
    state.worldTier = next;
    return DungeonExpeditions.getWorldTierMeta(next);
  }

  function startNextWorldCycle(state) {
    const nextCycle = (state.worldCycle || 1) + 1;
    state.worldCycle = nextCycle;
    const fresh = createInitialGameState();
    state.grid = fresh.grid;
    state.placedArtifacts = {};
    state.activeQuests = [];
    state.completedQuests = [];
    state.inventoryArtifacts = ['mailbox', 'mossy_stone'];
    state.finaleCleared = false;
    state.completedArcs = [];
    state.unlockedSecretEncounters = [];
    state.activeResonances = [];
    state.hero.hp = state.hero.maxHp;
    state.diary.push(`🔄 WORLD CYCLE ${nextCycle} BEGUN! Fresh 36-Land parchment awaits (+${Math.round((nextCycle - 1) * 50)}% Loot/XP, +${Math.round((nextCycle - 1) * 35)}% Enemy Strength)!`);
    return { worldCycle: nextCycle };
  }

  function cycleHeroOutfit(state) {
    const order = Object.keys(Schemas.HERO_OUTFITS);
    const cur = state.hero.outfitId || 'classic';
    const nextId = order[(order.indexOf(cur) + 1) % order.length];
    state.hero.outfitId = nextId;
    return Schemas.HERO_OUTFITS[nextId];
  }

  /** Step 10: Custom Blacksmith Weapon Naming */
  function renameWeapon(state, newName) {
    const cleaned = String(newName || '').trim().slice(0, 28);
    if (!cleaned) return { ok: false, reason: 'Please enter a valid weapon name.' };
    state.hero.weapon.customName = cleaned;
    state.hero.weapon.name = cleaned;
    state.diary.push(`Blacksmith engraved custom blade name: "${cleaned}"!`);
    return { ok: true, name: cleaned };
  }

  /** Step 25: Custom Hero Name Personalization */
  function renameHero(state, newName) {
    const cleaned = String(newName || '').trim().slice(0, 20);
    if (!cleaned) return { ok: false, reason: 'Please enter a valid hero name.' };
    state.hero.name = cleaned;
    state.diary.push(`Storybook chronicle signed under the name "${cleaned}"!`);
    return { ok: true, name: cleaned };
  }

  /** Step 10 & Step 30: Track & Claim Town Noticeboard Fairytale Errands */
  function recordErrandProgress(state, delta) {
    if (!state.errandStats) state.errandStats = { kills: 0, combo: 0, craft: 0, spirits: 0, reactions: 0, spiritCalls: 0 };
    const s = state.errandStats;
    if (delta.kills) s.kills = (s.kills || 0) + delta.kills;
    if (delta.combo) s.combo = Math.max(s.combo || 0, delta.combo);
    if (delta.craft) s.craft = (s.craft || 0) + delta.craft;
    if (delta.spirits) s.spirits = (s.spirits || 0) + delta.spirits;
    if (delta.reactions) s.reactions = (s.reactions || 0) + delta.reactions;
    if (delta.spiritCalls) s.spiritCalls = (s.spiritCalls || 0) + delta.spiritCalls;
    if (DailyChallenges && typeof DailyChallenges.recordDailyProgress === 'function') {
      if (delta.kills) DailyChallenges.recordDailyProgress(state, 'defeat_enemies', delta.kills);
      if (delta.combo) DailyChallenges.recordDailyProgress(state, 'reach_combo', delta.combo);
      if (delta.craft) DailyChallenges.recordDailyProgress(state, 'craft_temper', delta.craft);
    }
  }

  function claimAllReadyErrands(state) {
    const claimedList = [];
    for (const er of Schemas.TOWN_ERRANDS) {
      const res = claimErrand(state, er.id);
      if (res.ok) claimedList.push(res.errand);
    }
    return { ok: claimedList.length > 0, claimed: claimedList };
  }

  function claimErrand(state, errandId) {
    const er = Schemas.TOWN_ERRANDS.find((x) => x.id === errandId);
    if (!er) return { ok: false, reason: 'Unknown errand.' };
    if (!Array.isArray(state.claimedErrands)) state.claimedErrands = [];
    if (state.claimedErrands.includes(errandId)) return { ok: false, reason: 'Errand reward already claimed!' };
    const progress = (state.errandStats && state.errandStats[er.kind]) || 0;
    if (progress < er.target) {
      return { ok: false, reason: `Progress: ${progress}/${er.target} — ${er.desc}` };
    }
    state.claimedErrands.push(errandId);
    state.gold += er.rewardGold;
    if (er.bonus.produce && state.orchard) state.orchard.produce += er.bonus.produce;
    if (er.bonus.spiritCoins) state.spiritCoins = (state.spiritCoins || 0) + er.bonus.spiritCoins;
    if (er.bonus.material) state.materials[er.bonus.material] = (state.materials[er.bonus.material] || 0) + 1;
    if (er.bonus.egg && state.corral) state.corral.eggs += er.bonus.egg;
    state.diary.push(`📌 Completed Town Errand "${er.title}" (${er.rewardLabel})!`);
    return { ok: true, errand: er };
  }

  function getXpForNextLevel(level) {
    return 40 + (Math.max(1, level) - 1) * 35;
  }

  /** Step 13 & Grand Chronicle: Award Hero XP & Level Up (Lv.1 -> Lv.200: +6 Max HP & +1 ATK per level!) */
  function addHeroXp(state, xpGain) {
    const h = state.hero;
    if (!h) return { leveledUp: false, level: 1, levelsGained: 0 };
    if (!h.level) h.level = 1;
    if (!h.xp) h.xp = 0;
    const before = h.level;
    if (h.level < 200) {
      h.xp += Math.max(0, Math.round(xpGain || 0));
      while (h.level < 200 && h.xp >= getXpForNextLevel(h.level)) {
        h.xp -= getXpForNextLevel(h.level);
        h.level += 1;
      }
    }
    const levelsGained = h.level - before;
    if (levelsGained > 0) {
      evaluateResonances(state);
      h.hp = h.maxHp;
      state.diary.push(`★ LEVEL UP! ${h.name} reached Hero Lv.${h.level} (+${levelsGained * 6} Max HP & +${levelsGained} ATK)!`);
    }
    return { leveledUp: levelsGained > 0, level: h.level, levelsGained, nextXp: getXpForNextLevel(h.level) };
  }

  function summarizeEndlessSpire(state) {
    if (DungeonExpeditions && typeof DungeonExpeditions.summarizeEndlessSpireProgress === 'function') {
      return DungeonExpeditions.summarizeEndlessSpireProgress(state);
    }
    return { bestFloor: (state && state.endlessBestFloor) || 0, claimedFloors: [], bonusAtk: 0, bonusHp: 0, nextMilestone: null, milestones: [] };
  }

  function recordEndlessProgress(state, reachedFloor, battleLoot, killsMap) {
    recordBestiaryKills(state, killsMap);
    if (!Array.isArray(state.endlessMilestonesClaimed)) state.endlessMilestonesClaimed = [];
    const prevSummary = summarizeEndlessSpire(state);
    const isNewRecord = reachedFloor > (state.endlessBestFloor || 0);
    if (isNewRecord) state.endlessBestFloor = reachedFloor;
    const loot = battleLoot || { gold: 0, spiritCoins: 0, materials: {}, essences: {} };
    const goldMult = state.noFutureMode ? 2.0 : 1.0;
    const totalGold = Math.round((loot.gold || 0) * goldMult);
    state.gold += totalGold;
    if (loot.spiritCoins) state.spiritCoins = (state.spiritCoins || 0) + loot.spiritCoins;
    for (const [mId, qty] of Object.entries(loot.materials || {})) {
      state.materials[mId] = (state.materials[mId] || 0) + qty;
    }
    for (const [eId, qty] of Object.entries(loot.essences || {})) {
      state.essences[eId] = (state.essences[eId] || 0) + qty;
    }
    if (reachedFloor >= 2) {
      addWeaponMasteryXp(state, state.hero.weapon.classId, Math.min(50, reachedFloor * 10));
    }

    // Evaluate permanent Endless Spire Floor Milestones (Floor 5 / 10 / 20)
    const milestones = (DungeonExpeditions && DungeonExpeditions.ENDLESS_SPIRE_MILESTONES) || [];
    const newlyClaimedMilestones = [];
    for (const m of milestones) {
      if (reachedFloor >= m.floor && !state.endlessMilestonesClaimed.includes(m.floor)) {
        state.endlessMilestonesClaimed.push(m.floor);
        state.spiritCoins = (state.spiritCoins || 0) + (m.spiritCoins || 0);
        state.materials.star_quartz = (state.materials.star_quartz || 0) + (m.starQuartz || 0);
        newlyClaimedMilestones.push(m);
        state.diary.push(`🗼✨ Spire Milestone Unlocked: ${m.title} (${m.label})!`);
      }
    }
    const spireSummary = summarizeEndlessSpire(state);
    const deltaHp = Math.max(0, (spireSummary.bonusHp || 0) - (prevSummary.bonusHp || 0));
    if (deltaHp > 0 && state.hero) {
      state.hero.maxHp = (state.hero.maxHp || 100) + deltaHp;
      state.hero.hp = Math.min(state.hero.maxHp, (state.hero.hp || 100) + deltaHp);
    }

    advanceManaDay(state);
    consumeFeastBattle(state);
    if (DailyChallenges && typeof DailyChallenges.recordDailyProgress === 'function') {
      DailyChallenges.recordDailyProgress(state, 'spire_floor', reachedFloor);
    }
    state.diary.push(`🗼 Climbed Endless Mana Spire to Floor ${reachedFloor} (+${totalGold}g)!`);
    return { reachedFloor, isNewRecord, totalGold, newlyClaimedMilestones, spireSummary };
  }

  function summarizeDailyChallenges(state, dateKey) {
    if (!DailyChallenges) return null;
    return DailyChallenges.summarizeDailyState(state, dateKey);
  }

  function recordDailyProgress(state, eventType, amount, dateKey) {
    if (!DailyChallenges) return { updatedIds: [], newlyCompleted: [] };
    return DailyChallenges.recordDailyProgress(state, eventType, amount, dateKey);
  }

  function claimDailyContract(state, contractId, dateKey) {
    if (!DailyChallenges) return { ok: false, reason: 'unavailable' };
    return DailyChallenges.claimDailyContract(state, contractId, dateKey);
  }

  function claimDailyFullClearChest(state, dateKey) {
    if (!DailyChallenges) return { ok: false, reason: 'unavailable' };
    return DailyChallenges.claimDailyFullClearChest(state, dateKey);
  }

  function rerollDailyContract(state, contractId, dateKey) {
    if (!DailyChallenges) return { ok: false, reason: 'unavailable' };
    return DailyChallenges.rerollDailyContract(state, contractId, dateKey);
  }

  function recordDailySpireResult(state, reachedFloor, dateKey) {
    if (!DailyChallenges) return null;
    return DailyChallenges.recordDailySpireResult(state, reachedFloor, dateKey);
  }

  // ==================== LIVING 6x6 WORLD EVENTS WRAPPERS ====================
  function syncWorldEvents(state, opts) {
    if (!WorldEvents) return { changed: false, day: state.daysPassed || 0, active: { rift: null, caravan: null, surge: null } };
    const res = WorldEvents.syncWorldEvents(state, Schemas, opts);
    if (res && res.changed) recalculateMana(state);
    return res;
  }

  function summarizeWorldEvents(state) {
    if (!WorldEvents) return null;
    WorldEvents.syncWorldEvents(state, Schemas);
    return WorldEvents.summarizeWorldEvents(state, Schemas);
  }

  function getWorldEventsForArtifact(state, artifactId) {
    if (!WorldEvents) return [];
    return WorldEvents.getEventsForArtifact(state, artifactId, Schemas);
  }

  function getActiveSurgeEffect(state) {
    if (!WorldEvents) return null;
    return WorldEvents.getActiveSurgeEffect(state, Schemas);
  }

  function purchaseCaravanItem(state, itemId) {
    if (!WorldEvents) return { ok: false, reason: 'World Events module unavailable.' };
    return WorldEvents.purchaseCaravanItem(state, itemId, Schemas);
  }

  function buildRiftEncounter(state) {
    if (!WorldEvents) return null;
    return WorldEvents.buildRiftEncounter(state, Schemas);
  }

  function buildCaravanDefenseEncounter(state) {
    if (!WorldEvents) return null;
    return WorldEvents.buildCaravanDefenseEncounter(state, Schemas);
  }

  function completeRiftEncounter(state, anomalyId, battleLoot) {
    if (!WorldEvents) return { ok: false, reason: 'World Events module unavailable.' };
    const res = WorldEvents.completeRiftEncounter(state, anomalyId, battleLoot, Schemas);
    if (res && res.ok && JumiWorkshop && typeof JumiWorkshop.awardJumiShards === 'function') {
      res.jumiShardsGained = JumiWorkshop.awardJumiShards(state, 1, 'Mana Rift');
    }
    if (res && res.ok && HearthKitchen && typeof HearthKitchen.consumeFeastBattle === 'function') {
      res.feastTick = HearthKitchen.consumeFeastBattle(state);
    }
    if ((res && res.newlyUnlockedMilestones && res.newlyUnlockedMilestones.length > 0) || (res && res.feastTick && res.feastTick.expired)) {
      evaluateResonances(state);
    }
    return res;
  }

  function completeCaravanDefense(state, battleLoot) {
    if (!WorldEvents) return { ok: false, reason: 'World Events module unavailable.' };
    const res = WorldEvents.completeCaravanDefense(state, battleLoot);
    if (res && res.ok && JumiWorkshop && typeof JumiWorkshop.awardJumiShards === 'function') {
      res.jumiShardsGained = JumiWorkshop.awardJumiShards(state, 1, 'Caravan Defense');
    }
    if (res && res.ok && HearthKitchen && typeof HearthKitchen.consumeFeastBattle === 'function') {
      res.feastTick = HearthKitchen.consumeFeastBattle(state);
    }
    if ((res && res.newlyUnlockedMilestones && res.newlyUnlockedMilestones.length > 0) || (res && res.feastTick && res.feastTick.expired)) {
      evaluateResonances(state);
    }
    return res;
  }

  // ==================== JUMI GEM-CORE WORKSHOP WRAPPERS ====================
  function summarizeJumiWorkshop(state) {
    if (!JumiWorkshop) return null;
    return JumiWorkshop.summarizeWorkshop(state);
  }

  function getJumiBonuses(state) {
    if (!JumiWorkshop) return null;
    return JumiWorkshop.summarizeJumiBonuses(state);
  }

  function awardJumiShards(state, qty, sourceLabel) {
    if (!JumiWorkshop) return 0;
    return JumiWorkshop.awardJumiShards(state, qty, sourceLabel);
  }

  function cutJumiGem(state, gemId) {
    if (!JumiWorkshop) return { ok: false, reason: 'Jumi Workshop unavailable.' };
    const res = JumiWorkshop.cutBaseGem(state, gemId);
    if (res && res.ok) evaluateResonances(state);
    return res;
  }

  function polishJumiGem(state, uid) {
    if (!JumiWorkshop) return { ok: false, reason: 'Jumi Workshop unavailable.' };
    const res = JumiWorkshop.polishGem(state, uid);
    if (res && res.ok) evaluateResonances(state);
    return res;
  }

  function fuseJumiGems(state, recipeId, uidA, uidB) {
    if (!JumiWorkshop) return { ok: false, reason: 'Jumi Workshop unavailable.' };
    const res = JumiWorkshop.fuseGems(state, recipeId, uidA, uidB);
    if (res && res.ok) evaluateResonances(state);
    return res;
  }

  function socketJumiGem(state, slotType, slotIdx, uid) {
    if (!JumiWorkshop) return { ok: false, reason: 'Jumi Workshop unavailable.' };
    const res = JumiWorkshop.socketGem(state, slotType, slotIdx, uid);
    if (res && res.ok) evaluateResonances(state);
    return res;
  }

  // ==================== STORYBOOK HEARTH KITCHEN WRAPPERS ====================
  function summarizeHearthKitchen(state) {
    if (!HearthKitchen) return null;
    const day = getManaDay(state);
    return HearthKitchen.summarizeKitchen(state, day && day.element);
  }

  function getKitchenBonuses(state) {
    if (!HearthKitchen) return null;
    return HearthKitchen.summarizeKitchenBonuses(state);
  }

  function cookKitchenRecipe(state, recipeId, opts) {
    if (!HearthKitchen) return { ok: false, reason: 'Hearth Kitchen unavailable.' };
    const day = getManaDay(state);
    const res = HearthKitchen.cookRecipe(
      state,
      recipeId,
      Object.assign({ manaDayElement: day && day.element, StoryGuests }, opts || {})
    );
    if (res && res.ok) {
      evaluateResonances(state);
      if (!res.packed && state.hero) state.hero.hp = state.hero.maxHp;
    }
    return res;
  }

  function cookKitchenExperimental(state, produceId, element, opts) {
    if (!HearthKitchen) return { ok: false, reason: 'Hearth Kitchen unavailable.' };
    const day = getManaDay(state);
    const res = HearthKitchen.cookExperimental(
      state,
      produceId,
      element,
      Object.assign({ manaDayElement: day && day.element, StoryGuests }, opts || {})
    );
    if (res && res.ok) {
      evaluateResonances(state);
      if (!res.packed && state.hero) state.hero.hp = state.hero.maxHp;
    }
    return res;
  }

  function serveKitchenBento(state, uid) {
    if (!HearthKitchen) return { ok: false, reason: 'Hearth Kitchen unavailable.' };
    const res = HearthKitchen.serveBento(state, uid, StoryGuests);
    if (res && res.ok) {
      evaluateResonances(state);
      if (state.hero) state.hero.hp = state.hero.maxHp;
    }
    return res;
  }

  function consumeFeastBattle(state, opts) {
    if (!HearthKitchen) return { consumed: false, remaining: 0 };
    const res = HearthKitchen.consumeFeastBattle(state, opts);
    if (res && res.expired) evaluateResonances(state);
    return res;
  }

  // ==================== BRANCHING MANA TREE LABYRINTH WRAPPERS ====================
  function summarizeManaLabyrinth(state) {
    if (!ManaLabyrinth) return null;
    return ManaLabyrinth.summarizeLabyrinth(state);
  }

  function startLabyrinthRun(state, opts) {
    if (!ManaLabyrinth) return { ok: false, reason: 'Mana Labyrinth unavailable.' };
    return ManaLabyrinth.startRun(state, opts);
  }

  function enterLabyrinthNode(state, nodeId) {
    if (!ManaLabyrinth) return { ok: false, reason: 'Mana Labyrinth unavailable.' };
    return ManaLabyrinth.enterNode(state, nodeId, Schemas);
  }

  function resolveLabyrinthEvent(state, action, payload) {
    if (!ManaLabyrinth) return { ok: false, reason: 'Mana Labyrinth unavailable.' };
    return ManaLabyrinth.resolveNodeEvent(state, action, payload);
  }

  function completeLabyrinthCombatNode(state, nodeId, remainingHp, battleLoot) {
    if (!ManaLabyrinth) return { ok: false, reason: 'Mana Labyrinth unavailable.' };
    const res = ManaLabyrinth.completeCombatNode(state, nodeId, remainingHp, battleLoot);
    if (res && res.ok) {
      if (res.victory && JumiWorkshop && typeof JumiWorkshop.awardJumiShards === 'function') {
        res.jumiShardsGained = JumiWorkshop.awardJumiShards(state, 1, 'Mana Tree Labyrinth');
      }
      if (res.victory) {
        consumeFeastBattle(state);
        advanceManaDay(state);
      }
    }
    return res;
  }

  function retreatLabyrinthRun(state) {
    if (!ManaLabyrinth) return { ok: false, reason: 'Mana Labyrinth unavailable.' };
    return ManaLabyrinth.retreatRun(state);
  }

  function failLabyrinthRun(state) {
    if (!ManaLabyrinth) return { ok: false, reason: 'Mana Labyrinth unavailable.' };
    return ManaLabyrinth.failRun(state);
  }

  function upgradeLabyrinthMastery(state, nodeId) {
    if (!ManaLabyrinth) return { ok: false, reason: 'Mana Labyrinth unavailable.' };
    const res = ManaLabyrinth.upgradeMastery(state, nodeId);
    if (res && res.ok) evaluateResonances(state);
    return res;
  }

  // ==================== WEAPON AWAKENING ART TREES WRAPPERS ====================
  function summarizeWeaponAwakening(state) {
    if (!WeaponAwakening) return null;
    return WeaponAwakening.summarizeAwakening(state, getWeaponMasteryLevel);
  }

  function getWeaponAwakeningProfile(state, classId) {
    if (!WeaponAwakening) return null;
    const cid = classId || (state && state.hero && state.hero.weapon && state.hero.weapon.classId) || 'sword';
    return WeaponAwakening.getActiveAwakeningProfile(state, cid);
  }

  function unlockWeaponAwakeningNode(state, classId, nodeId) {
    if (!WeaponAwakening) return { ok: false, reason: 'Weapon Awakening unavailable.' };
    const masteryLv = getWeaponMasteryLevel(state, classId);
    const res = WeaponAwakening.unlockNode(state, classId, nodeId, masteryLv);
    if (res && res.ok) evaluateResonances(state);
    return res;
  }

  function setWeaponAwakeningPath(state, classId, pathId) {
    if (!WeaponAwakening) return { ok: false, reason: 'Weapon Awakening unavailable.' };
    const res = WeaponAwakening.setActivePath(state, classId, pathId);
    if (res && res.ok) evaluateResonances(state);
    return res;
  }

  function respecWeaponAwakening(state, classId) {
    if (!WeaponAwakening) return { ok: false, reason: 'Weapon Awakening unavailable.' };
    const res = WeaponAwakening.respecWeapon(state, classId);
    if (res && res.ok) evaluateResonances(state);
    return res;
  }

  // ==================== 8-SPIRIT RESONANCE SANCTUARY WRAPPERS ====================
  function summarizeSpiritSanctuary(state) {
    if (!SpiritSanctuary) return null;
    return SpiritSanctuary.summarizeSanctuary(state);
  }

  function resolveSanctuaryHarmony(state, spiritId, playedNotes, opts) {
    if (!SpiritSanctuary) return { ok: false, reason: 'Spirit Sanctuary unavailable.' };
    const res = SpiritSanctuary.resolveHarmonySession(state, spiritId, playedNotes, opts);
    if (res && res.ok) {
      evaluateResonances(state);
      if (res.newlyUnlockedMilestones && res.newlyUnlockedMilestones.some((m) => m.homeManaBonus > 0)) {
        recalculateMana(state);
      }
    }
    return res;
  }

  function weaveSanctuarySpiritCoin(state, spiritId) {
    if (!SpiritSanctuary) return { ok: false, reason: 'Spirit Sanctuary unavailable.' };
    return SpiritSanctuary.weaveSpiritCoin(state, spiritId);
  }

  function offerSanctuaryTribute(state, spiritId) {
    if (!SpiritSanctuary) return { ok: false, reason: 'Spirit Sanctuary unavailable.' };
    const res = SpiritSanctuary.offerSpiritTribute(state, spiritId);
    if (res && res.ok) {
      evaluateResonances(state);
      if (res.newlyUnlockedMilestones && res.newlyUnlockedMilestones.some((m) => m.homeManaBonus > 0)) {
        recalculateMana(state);
      }
    }
    return res;
  }

  function setSanctuaryPatron(state, spiritId) {
    if (!SpiritSanctuary) return { ok: false, reason: 'Spirit Sanctuary unavailable.' };
    const res = SpiritSanctuary.setActivePatron(state, spiritId);
    if (res && res.ok) evaluateResonances(state);
    return res;
  }

  // ==================== GRAND CHRONICLE UNIFIED ALMANAC WRAPPERS ====================
  function summarizeGrandAlmanac(state) {
    if (!GrandAlmanac) return null;
    return GrandAlmanac.summarizeGrandAlmanac(state, { SpiritSanctuary, WeaponAwakening });
  }

  function claimGrandCrownTier(state, tierId) {
    if (!GrandAlmanac) return { ok: false, reason: 'Grand Almanac unavailable.' };
    const res = GrandAlmanac.claimCrownTier(state, tierId, { SpiritSanctuary, WeaponAwakening });
    if (res && res.ok) evaluateResonances(state);
    return res;
  }

  // ==================== GUILD HALL ELEMENTAL BOSS CONTRACTS WRAPPERS ====================
  function summarizeGuildHall(state) {
    if (!GuildContracts) return null;
    return GuildContracts.summarizeGuildHall(state);
  }

  function buildGuildContractEncounter(state, contractId, affixIds) {
    if (!GuildContracts) return null;
    return GuildContracts.buildContractEncounter(state, contractId, affixIds, Schemas);
  }

  function completeGuildContract(state, contractId, affixIds, battleLoot) {
    if (!GuildContracts) return { ok: false, reason: 'Guild Contracts unavailable.' };
    const res = GuildContracts.completeContract(state, contractId, affixIds, battleLoot);
    if (res && res.ok) {
      if (res.rankedUp) evaluateResonances(state);
      consumeFeastBattle(state);
    }
    return res;
  }

  function buyGuildQuartermasterItem(state, itemId) {
    if (!GuildContracts) return { ok: false, reason: 'Guild Contracts unavailable.' };
    return GuildContracts.buyQuartermasterItem(state, itemId);
  }

  // ==================== MONSTER CORRAL EVOLUTION & PET COLOSSEUM WRAPPERS ====================
  function summarizePetColosseum(state) {
    if (!PetColosseum) return null;
    return PetColosseum.summarizePetColosseum(state);
  }

  function incubateCorralEgg(state, element) {
    if (!PetColosseum) return { ok: false, reason: 'Pet Colosseum unavailable.' };
    const res = PetColosseum.incubateElementalEgg(state, element);
    if (res && res.ok) evaluateResonances(state);
    return res;
  }

  function setActivePetSpecies(state, speciesId) {
    if (!PetColosseum) return { ok: false, reason: 'Pet Colosseum unavailable.' };
    const res = PetColosseum.setActiveCorralSpecies(state, speciesId);
    if (res && res.ok) evaluateResonances(state);
    return res;
  }

  function evolveCorralSpecies(state, speciesId) {
    if (!PetColosseum) return { ok: false, reason: 'Pet Colosseum unavailable.' };
    const res = PetColosseum.evolveSpecies(state, speciesId);
    if (res && res.ok) evaluateResonances(state);
    return res;
  }

  function startPetColosseumCup(state, cupId) {
    if (!PetColosseum) return { ok: false, reason: 'Pet Colosseum unavailable.' };
    return PetColosseum.startColosseumCup(state, cupId);
  }

  function stepPetColosseumTurn(state, stance) {
    if (!PetColosseum) return { ok: false, reason: 'Pet Colosseum unavailable.' };
    const res = PetColosseum.stepColosseumTurn(state, stance);
    if (res && res.ok && res.victory) evaluateResonances(state);
    return res;
  }

  function quickResolvePetColosseumCup(state, cupId) {
    if (!PetColosseum) return { ok: false, reason: 'Pet Colosseum unavailable.' };
    const res = PetColosseum.quickResolveColosseumCup(state, cupId);
    if (res && res.ok && res.victory) evaluateResonances(state);
    return res;
  }

  function buyPetColosseumPrize(state, itemId) {
    if (!PetColosseum) return { ok: false, reason: 'Pet Colosseum unavailable.' };
    return PetColosseum.buyPrizeShopItem(state, itemId);
  }

  // ==================== HOME ESTATE & ENCHANTED FURNITURE DIORAMA WRAPPERS ====================
  function summarizeHomeEstate(state) {
    if (!HomeEstate) return null;
    return HomeEstate.summarizeHomeEstate(state);
  }

  function craftEstateFurnishing(state, furnitureId) {
    if (!HomeEstate) return { ok: false, reason: 'Home Estate unavailable.' };
    const res = HomeEstate.craftFurnishing(state, furnitureId);
    if (res && res.ok) evaluateResonances(state);
    return res;
  }

  function placeEstateFurnishing(state, slotId, furnitureId) {
    if (!HomeEstate) return { ok: false, reason: 'Home Estate unavailable.' };
    const res = HomeEstate.placeFurnishing(state, slotId, furnitureId);
    if (res && res.ok) evaluateResonances(state);
    return res;
  }

  function claimEstateHospitality(state) {
    if (!HomeEstate) return { ok: false, reason: 'Home Estate unavailable.' };
    return HomeEstate.claimDailyHospitality(state);
  }

  // ==================== MYSTIC ARCANA CARD GRIMOIRE WRAPPERS ====================
  function summarizeArcanaGrimoire(state) {
    if (!ArcanaGrimoire) return null;
    return ArcanaGrimoire.summarizeArcanaGrimoire(state);
  }

  function awakenArcanaCard(state, cardId) {
    if (!ArcanaGrimoire) return { ok: false, reason: 'Arcana Grimoire unavailable.' };
    const res = ArcanaGrimoire.awakenMinorArcana(state, cardId);
    if (res && res.ok) evaluateResonances(state);
    return res;
  }

  function fuseMajorArcanaCard(state, cardId) {
    if (!ArcanaGrimoire) return { ok: false, reason: 'Arcana Grimoire unavailable.' };
    const res = ArcanaGrimoire.fuseMajorArcana(state, cardId);
    if (res && res.ok) evaluateResonances(state);
    return res;
  }

  function upgradeArcanaCard(state, cardId) {
    if (!ArcanaGrimoire) return { ok: false, reason: 'Arcana Grimoire unavailable.' };
    const res = ArcanaGrimoire.upgradeArcanaCard(state, cardId);
    if (res && res.ok) evaluateResonances(state);
    return res;
  }

  function equipArcanaBlessing(state, slotIdx, cardId) {
    if (!ArcanaGrimoire) return { ok: false, reason: 'Arcana Grimoire unavailable.' };
    const res = ArcanaGrimoire.equipArcanaSlot(state, slotIdx, cardId);
    if (res && res.ok) evaluateResonances(state);
    return res;
  }

  // ==================== SS BUCCANEER SKYSHIP & AIRSHIP EXPEDITIONS WRAPPERS ====================
  function summarizeSkyshipFleet(state) {
    if (!SkyshipFleet) return null;
    return SkyshipFleet.summarizeSkyshipFleet(state);
  }

  function unlockSkyshipVessel(state, vesselId) {
    if (!SkyshipFleet) return { ok: false, reason: 'Skyship Fleet unavailable.' };
    const res = SkyshipFleet.unlockVessel(state, vesselId);
    if (res && res.ok) evaluateResonances(state);
    return res;
  }

  function setActiveSkyshipVessel(state, vesselId) {
    if (!SkyshipFleet) return { ok: false, reason: 'Skyship Fleet unavailable.' };
    const res = SkyshipFleet.setActiveVessel(state, vesselId);
    if (res && res.ok) evaluateResonances(state);
    return res;
  }

  function upgradeSkyshipSystem(state, systemId) {
    if (!SkyshipFleet) return { ok: false, reason: 'Skyship Fleet unavailable.' };
    const res = SkyshipFleet.upgradeShipSystem(state, systemId);
    if (res && res.ok) evaluateResonances(state);
    return res;
  }

  function startSkyshipVoyage(state, routeId) {
    if (!SkyshipFleet) return { ok: false, reason: 'Skyship Fleet unavailable.' };
    return SkyshipFleet.startVoyage(state, routeId);
  }

  function chooseSkyshipAction(state, choice) {
    if (!SkyshipFleet) return { ok: false, reason: 'Skyship Fleet unavailable.' };
    const res = SkyshipFleet.chooseCaptainAction(state, choice);
    if (res && res.ok && res.finished) evaluateResonances(state);
    return res;
  }

  function quickSailSkyship(state, routeId) {
    if (!SkyshipFleet) return { ok: false, reason: 'Skyship Fleet unavailable.' };
    const res = SkyshipFleet.quickSailVoyage(state, routeId);
    if (res && res.ok) evaluateResonances(state);
    return res;
  }

  // ==================== ALCHEMICAL COMBAT POTION BELT & MYTHIC RELIC AWAKENING WRAPPERS ====================
  function summarizeAlchemySatchel(state) {
    if (!AlchemySatchel) return null;
    return AlchemySatchel.summarizeAlchemySatchel(state, Schemas);
  }

  function brewAlchemyElixir(state, elixirId) {
    if (!AlchemySatchel) return { ok: false, reason: 'Alchemy Satchel unavailable.' };
    const res = AlchemySatchel.brewElixir(state, elixirId);
    if (res && res.ok) evaluateResonances(state);
    return res;
  }

  function equipAlchemyElixir(state, elixirId) {
    if (!AlchemySatchel) return { ok: false, reason: 'Alchemy Satchel unavailable.' };
    return AlchemySatchel.equipElixir(state, elixirId);
  }

  function awakenHeroRelic(state, relicId) {
    if (!AlchemySatchel) return { ok: false, reason: 'Alchemy Satchel unavailable.' };
    const res = AlchemySatchel.awakenRelic(state, relicId);
    if (res && res.ok) evaluateResonances(state);
    return res;
  }

  // ==================== LIVING HOME VILLAGE & CACTUS STORYBOOK THEATER WRAPPERS ====================
  function summarizeVillageTheater(state) {
    if (!VillageTheater) return null;
    const ftc = (typeof root !== 'undefined' && root.LOM && root.LOM.FairytaleChronicles) || null;
    return VillageTheater.summarizeVillageTheater(state, Schemas, ftc);
  }

  function chatVillageVisitor(state, villagerId) {
    if (!VillageTheater) return { ok: false, reason: 'Village Theater unavailable.' };
    const res = VillageTheater.chatWithVillager(state, villagerId);
    if (res && res.ok) evaluateResonances(state);
    return res;
  }

  function fulfillVillageFavor(state, villagerId) {
    if (!VillageTheater) return { ok: false, reason: 'Village Theater unavailable.' };
    const res = VillageTheater.fulfillVillagerFavor(state, villagerId);
    if (res && res.ok) evaluateResonances(state);
    return res;
  }

  function setVillageBlessing(state, villagerId) {
    if (!VillageTheater) return { ok: false, reason: 'Village Theater unavailable.' };
    const res = VillageTheater.setActiveVillagerBlessing(state, villagerId);
    if (res && res.ok) evaluateResonances(state);
    return res;
  }

  // ==================== FA'DIEL GRAND CONCERT HALL & MELODY SEQUENCER WRAPPERS ====================
  function summarizeConcertHall(state) {
    if (!ConcertHall) return null;
    return ConcertHall.summarizeConcertHall(state);
  }

  function setConcertMotifStep(state, stepIdx, noteIdx) {
    if (!ConcertHall) return { ok: false, reason: 'Concert Hall unavailable.' };
    return ConcertHall.setMotifStep(state, stepIdx, noteIdx);
  }

  function setConcertMotifInstrument(state, instrumentId) {
    if (!ConcertHall) return { ok: false, reason: 'Concert Hall unavailable.' };
    return ConcertHall.setMotifInstrument(state, instrumentId);
  }

  function applyConcertPresetMotif(state, presetId) {
    if (!ConcertHall) return { ok: false, reason: 'Concert Hall unavailable.' };
    return ConcertHall.applyPresetMotif(state, presetId);
  }

  function performConcertRecital(state, pieceId) {
    if (!ConcertHall) return { ok: false, reason: 'Concert Hall unavailable.' };
    const res = ConcertHall.performConcertPiece(state, pieceId);
    if (res && res.ok) evaluateResonances(state);
    return res;
  }

  function setConcertEncore(state, pieceId) {
    if (!ConcertHall) return { ok: false, reason: 'Concert Hall unavailable.' };
    const res = ConcertHall.setActiveEncore(state, pieceId);
    if (res && res.ok) evaluateResonances(state);
    return res;
  }

  // ==================== CELESTIAL STAR-FORGE & 6 LEGENDARY WEAPONS WRAPPERS ====================
  function summarizeStarForge(state) {
    if (!StarForge) return null;
    return StarForge.summarizeStarForge(state);
  }

  function forgeStarWeapon(state, weaponId) {
    if (!StarForge) return { ok: false, reason: 'Star-Forge unavailable.' };
    const res = StarForge.forgeLegendaryWeapon(state, weaponId);
    if (res && res.ok) evaluateResonances(state);
    return res;
  }

  function infuseStarWeapon(state, weaponId) {
    if (!StarForge) return { ok: false, reason: 'Star-Forge unavailable.' };
    const res = StarForge.infuseLegendaryWeapon(state, weaponId);
    if (res && res.ok) evaluateResonances(state);
    return res;
  }

  function toggleStarWeaponEquip(state, weaponId) {
    if (!StarForge) return { ok: false, reason: 'Star-Forge unavailable.' };
    const res = StarForge.toggleEquipLegendary(state, weaponId);
    if (res && res.ok) evaluateResonances(state);
    return res;
  }

  // ==================== COMBAT HALL OF FAME & CUSTOM BOSS ARENA SANDBOX WRAPPERS ====================
  function summarizeHallOfFame(state) {
    if (!HallOfFame) return null;
    return HallOfFame.summarizeHallOfFame(state, Schemas);
  }

  function recordHallOfFameBattle(state, telemetry) {
    if (!HallOfFame) return { ok: false, newlyUnlocked: [] };
    return HallOfFame.recordBattleTelemetry(state, telemetry);
  }

  function equipHallOfFameTitle(state, titleId) {
    if (!HallOfFame) return { ok: false, reason: 'Hall of Fame unavailable.' };
    const res = HallOfFame.equipMasteryTitle(state, titleId);
    if (res && res.ok) evaluateResonances(state);
    return res;
  }

  function buildCustomSandboxEncounter(bossId, options) {
    if (!HallOfFame) return null;
    return HallOfFame.buildSandboxEncounter(bossId, options, Schemas);
  }

  // ==================== FA'DIEL FISHING PIER & RIVER CATCH ALMANAC WRAPPERS ====================
  function summarizeFishingPier(state) {
    if (!FishingPier) return null;
    return FishingPier.summarizeFishingPier(state);
  }

  function castFishingLine(state, opts) {
    if (!FishingPier) return { ok: false, reason: 'Fishing Pier unavailable.' };
    const res = FishingPier.castLine(state, opts);
    if (res && res.ok && res.caught) evaluateResonances(state);
    return res;
  }

  function sellCaughtFish(state, fishId) {
    if (!FishingPier) return { ok: false, reason: 'Fishing Pier unavailable.' };
    return FishingPier.sellFish(state, fishId);
  }

  function filletCaughtFish(state, fishId) {
    if (!FishingPier) return { ok: false, reason: 'Fishing Pier unavailable.' };
    return FishingPier.filletFish(state, fishId);
  }

  function setFeaturedAquariumFish(state, fishId) {
    if (!FishingPier) return { ok: false, reason: 'Fishing Pier unavailable.' };
    const res = FishingPier.setFeaturedTrophy(state, fishId);
    if (res && res.ok) evaluateResonances(state);
    return res;
  }

  // ==================== MASTER BUILD LOADOUT PROFILES & BUILD WORKBENCH WRAPPERS ====================
  function _getBuildLoadoutDeps() {
    return {
      Schemas,
      JumiWorkshop,
      WeaponAwakening,
      SpiritSanctuary,
      AlchemySatchel,
      ArcanaGrimoire,
      VillageTheater,
      ConcertHall,
      StarForge,
      HallOfFame,
      FishingPier,
      getEffectiveHeroStats,
      evaluateResonances,
      switchWeaponClass,
      selectInstrument,
    };
  }

  function summarizeBuildLoadouts(state) {
    if (!BuildLoadouts) return null;
    return BuildLoadouts.summarizeBuildLoadouts(state, _getBuildLoadoutDeps());
  }

  function saveMasterBuildProfile(state, slotId, meta) {
    if (!BuildLoadouts) return { ok: false, reason: 'Build Workbench unavailable.' };
    return BuildLoadouts.saveBuildProfile(state, slotId, meta, _getBuildLoadoutDeps());
  }

  function applyMasterBuildProfile(state, slotId) {
    if (!BuildLoadouts) return { ok: false, reason: 'Build Workbench unavailable.' };
    return BuildLoadouts.applyBuildProfile(state, slotId, _getBuildLoadoutDeps());
  }

  function renameMasterBuildProfile(state, slotId, name, icon) {
    if (!BuildLoadouts) return { ok: false, reason: 'Build Workbench unavailable.' };
    return BuildLoadouts.renameBuildProfile(state, slotId, name, icon);
  }

  function clearMasterBuildProfile(state, slotId) {
    if (!BuildLoadouts) return { ok: false, reason: 'Build Workbench unavailable.' };
    return BuildLoadouts.clearBuildProfile(state, slotId);
  }

  function applyMasterAutoArchetype(state, archetypeId) {
    if (!BuildLoadouts) return { ok: false, reason: 'Build Workbench unavailable.' };
    return BuildLoadouts.applyAutoArchetype(state, archetypeId, _getBuildLoadoutDeps());
  }

  // ==================== FA'DIEL SEASONAL FESTIVALS & MANA CALENDAR WRAPPERS ====================
  function summarizeSeasonalFestivals(state) {
    if (!SeasonalFestivals) return null;
    return SeasonalFestivals.summarizeSeasonalFestivals(state);
  }

  function celebrateSeasonalFestival(state) {
    if (!SeasonalFestivals) return { ok: false, reason: 'Seasonal Festivals unavailable.' };
    const res = SeasonalFestivals.celebrateCurrentSeason(state);
    if (res && res.ok) evaluateResonances(state);
    return res;
  }

  function shiftFestivalSeason(state) {
    if (!SeasonalFestivals) return { ok: false, reason: 'Seasonal Festivals unavailable.' };
    return SeasonalFestivals.advanceSeasonLantern(state);
  }

  function buySeasonalStall(state, stallId) {
    if (!SeasonalFestivals) return { ok: false, reason: 'Seasonal Festivals unavailable.' };
    return SeasonalFestivals.buyFestivalStall(state, stallId);
  }

  function consumeFestivalBattle(state) {
    if (!SeasonalFestivals) return null;
    return SeasonalFestivals.consumeFestivalBattle(state);
  }

  // ==================== ENDGAME RUN CHRONICLES ARCHIVE WRAPPERS ====================
  function recordRunChronicle(state, entry) {
    if (!RunChronicles) return { ok: false, reason: 'Run Chronicles unavailable.' };
    return RunChronicles.recordEndgameRun(state, entry);
  }

  function summarizeRunChronicles(state, modeFilter) {
    if (!RunChronicles) return null;
    return RunChronicles.summarizeRunChronicles(state, modeFilter);
  }

  function clearRunChronicles(state) {
    if (!RunChronicles) return { ok: false };
    return RunChronicles.clearRunHistory(state);
  }

  // ==================== 6x6 WORLD MAP BLUEPRINTS WRAPPERS ====================
  function exportMapBlueprint(state, label) {
    if (!MapBlueprints) return { ok: false, reason: 'Map Blueprints unavailable.' };
    return MapBlueprints.exportBlueprintCode(state, label);
  }

  function applyMapBlueprintEntries(state, entries) {
    if (!MapBlueprints) return { ok: false, reason: 'Map Blueprints unavailable.' };
    return MapBlueprints.applyBlueprint(state, entries, {
      Schemas,
      recalculateMana,
      evaluateResonances,
      evaluateQuests,
      emptyMana,
    });
  }

  function applyMapBlueprintCode(state, code) {
    if (!MapBlueprints) return { ok: false, reason: 'Map Blueprints unavailable.' };
    const parsed = MapBlueprints.parseBlueprintCode(code, Schemas);
    if (!parsed.ok) return parsed;
    const res = applyMapBlueprintEntries(state, parsed.entries);
    if (!res.ok) return res;
    return Object.assign({}, res, { name: parsed.name });
  }

  /** Step 16: Track lifetime combat feats (Shadowsteps, Air Juggles, Smashed Props) */
  function recordCombatFeats(state, delta) {
    if (!state.combatFeats) state.combatFeats = { shadowsteps: 0, airJuggles: 0, propsSmashed: 0 };
    if (delta.shadowsteps) state.combatFeats.shadowsteps += delta.shadowsteps;
    if (delta.airJuggles) state.combatFeats.airJuggles += delta.airJuggles;
    if (delta.propsSmashed) state.combatFeats.propsSmashed += delta.propsSmashed;
  }

  /** Step 16: Tempered Weapon Visual Aura Tier (1=Steel, 2=Runed Gold, 3=Mythril, 4=Celestial) */
  function getWeaponAuraTier(temperLevel) {
    const lv = temperLevel || 0;
    if (lv >= 9) return { tier: 4, label: 'Celestial', color: '#72efdd', glow: 16 };
    if (lv >= 6) return { tier: 3, label: 'Mythril', color: '#ffe066', glow: 12 };
    if (lv >= 3) return { tier: 2, label: 'Runed', color: '#f4a261', glow: 8 };
    return { tier: 1, label: 'Tempered', color: '#ffffff', glow: 0 };
  }

  function evaluateAchievements(state) {
    if (!Array.isArray(state.achievements)) state.achievements = [];
    const maxMastery = Object.keys(Schemas.WEAPON_CLASSES).reduce(
      (mx, cid) => Math.max(mx, getWeaponMasteryLevel(state, cid)),
      1
    );
    const cf = state.combatFeats || {};
    const checks = {
      first_land: Object.keys(state.placedArtifacts || {}).length >= 2,
      resonance_master: (state.activeResonances || []).length >= 2,
      master_smith: (state.hero?.weapon?.temperLevel || 0) >= 3,
      pet_whisperer: Boolean(state.corral?.evolved),
      golem_architect: Boolean(state.golem?.built && state.golem.tier >= 3),
      relic_collector: (state.unlockedRelics || []).length >= 3,
      combo_master: (state.bestComboEver || 0) >= 15,
      coliseum_champ: (state.bossRushClears || 0) >= 1,
      mana_tree_hero: Boolean(state.finaleCleared),
      jumi_legend: Boolean(state.superbossCleared),
      weapon_grandmaster: maxMastery >= 5,
      spire_climber: (state.endlessBestFloor || 0) >= 5,
      shadowstep_master: (cf.shadowsteps || 0) >= 3,
      air_acrobat: (cf.airJuggles || 0) >= 5,
      prop_smasher: (cf.propsSmashed || 0) >= 6,
      poet_muse: (state.cactusTalesTold || []).length >= 3,
    };
    const newlyUnlocked = [];
    for (const ach of Schemas.ACHIEVEMENTS) {
      if (!state.achievements.includes(ach.id) && checks[ach.id]) {
        state.achievements.push(ach.id);
        newlyUnlocked.push(ach);
        state.diary.push(`🏅 Trophy Unlocked: ${ach.icon} ${ach.title}!`);
      }
    }
    return newlyUnlocked;
  }

  function exportSaveCode(state) {
    return SaveSchema.exportSaveCode(state, serializeState);
  }

  function importSaveCode(code) {
    return SaveSchema.importSaveCode(code, deserializeState);
  }

  function craftOrEquipRelic(state, relicId) {
    const relic = Schemas.RELICS[relicId];
    if (!relic) return { ok: false, reason: 'Unknown relic.' };
    if (!Array.isArray(state.unlockedRelics)) state.unlockedRelics = [];
    if (state.unlockedRelics.includes(relicId)) {
      state.hero.relicId = state.hero.relicId === relicId ? null : relicId;
      evaluateResonances(state);
      return { ok: true, crafted: false, equipped: state.hero.relicId === relicId, relic };
    }
    if (state.gold < relic.costGold) {
      return { ok: false, reason: `Need ${relic.costGold}g to forge ${relic.name}.` };
    }
    if ((state.materials[relic.materialId] || 0) < 1) {
      const mat = Schemas.MATERIALS[relic.materialId];
      return { ok: false, reason: `Need 1 ${mat ? mat.name : relic.materialId} to forge ${relic.name}.` };
    }
    state.gold -= relic.costGold;
    state.materials[relic.materialId] -= 1;
    state.unlockedRelics.push(relicId);
    state.hero.relicId = relicId;
    if (!state.errandStats) state.errandStats = { kills: 0, combo: 0, craft: 0, spirits: 0 };
    state.errandStats.craft = (state.errandStats.craft || 0) + 1;
    evaluateResonances(state);
    state.diary.push(`Forged & equipped ${relic.icon} ${relic.name} (${relic.desc})!`);
    return { ok: true, crafted: true, equipped: true, relic };
  }

  function toggleCoopMode(state) {
    state.coopEnabled = !state.coopEnabled;
    return state.coopEnabled;
  }

  function recordBestiaryKills(state, killsMap) {
    if (!state.bestiary) state.bestiary = {};
    for (const [enemyId, count] of Object.entries(killsMap || {})) {
      state.bestiary[enemyId] = (state.bestiary[enemyId] || 0) + count;
    }
    if (BossSouls && typeof BossSouls.syncBossSoulsFromBestiary === 'function') {
      BossSouls.syncBossSoulsFromBestiary(state);
    }
  }

  function completeBossRush(state, elapsedSec, battleLoot, killsMap) {
    recordBestiaryKills(state, killsMap);
    state.bossRushClears = (state.bossRushClears || 0) + 1;
    const rounded = Math.max(0.1, Number((elapsedSec || 0).toFixed(1)));
    const isNewRecord = state.bossRushBestTime === null || rounded < state.bossRushBestTime;
    if (isNewRecord) state.bossRushBestTime = rounded;

    const parTimes = (CodexData && CodexData.BOSS_RUSH_PAR_TIMES) || { goldSec: 95, silverSec: 150, bronzeSec: 210 };
    const medal =
      CodexData && typeof CodexData.evaluateBossRushMedal === 'function'
        ? CodexData.evaluateBossRushMedal(rounded)
        : (rounded <= 95 ? 'gold' : rounded <= 150 ? 'silver' : 'bronze');
    const rankMap = (CodexData && CodexData.MEDAL_RANK) || { none: 0, bronze: 1, silver: 2, gold: 3 };
    const medalMeta = (CodexData && CodexData.MEDAL_META && CodexData.MEDAL_META[medal]) || {
      id: medal,
      icon: '🥉',
      label: 'BRONZE',
      color: '#b87333',
    };
    if ((rankMap[medal] || 0) > (rankMap[state.bossRushMedal || 'none'] || 0)) {
      state.bossRushMedal = medal;
    }

    const loot = battleLoot || { gold: 0, materials: {}, essences: {} };
    const goldMult = state.noFutureMode ? 2.0 : 1.0;
    let totalGold = Math.round((250 + (loot.gold || 0)) * goldMult);
    let firstGold = false;
    let goldBounty = 0;
    let spiritCoinsEarned = 0;
    if (medal === 'gold' && !state.bossRushGoldClaimed) {
      state.bossRushGoldClaimed = true;
      firstGold = true;
      goldBounty = 150;
      totalGold += goldBounty;
      spiritCoinsEarned = 3;
      state.spiritCoins = (state.spiritCoins || 0) + spiritCoinsEarned;
    }

    state.gold += totalGold;
    state.materials.star_quartz = (state.materials.star_quartz || 0) + 1;
    if (state.corral) state.corral.eggs += 1;
    for (const [mId, qty] of Object.entries(loot.materials || {})) {
      state.materials[mId] = (state.materials[mId] || 0) + qty;
    }
    for (const [eId, qty] of Object.entries(loot.essences || {})) {
      state.essences[eId] = (state.essences[eId] || 0) + qty;
    }
    advanceManaDay(state);
    consumeFeastBattle(state);
    state.diary.push(
      `🏆 Conquered Sir Kettleton's Boss Rush Coliseum in ${rounded}s — ${medalMeta.icon} ${medalMeta.label} Medal (+${totalGold}g & Star Quartz${firstGold ? ' + 3 ✨ Spirit Coins First-Gold Bounty!' : ''})!`
    );
    return {
      elapsedSec: rounded,
      isNewRecord,
      totalGold,
      bossRushClears: state.bossRushClears,
      medal,
      medalMeta,
      parTimes,
      firstGold,
      goldBounty,
      spiritCoinsEarned,
    };
  }

  function ensureBossRematchRecords(state) {
    if (!state.bossRematchRecords || typeof state.bossRematchRecords !== 'object') {
      state.bossRematchRecords = {};
    }
    return state.bossRematchRecords;
  }

  function summarizeBossRematch(state) {
    if (CodexData && typeof CodexData.summarizeBossRematchProgress === 'function') {
      return CodexData.summarizeBossRematchProgress(state, Schemas);
    }
    return { totalBosses: 0, unlockedCount: 0, clearedCount: 0, goldCount: 0, silverCount: 0, bronzeCount: 0, bonusAtk: 0, nextMilestone: null, milestones: [] };
  }

  function createBossRematchEncounter(state, bossId) {
    const bossDef = Schemas.ENEMIES && Schemas.ENEMIES[bossId];
    if (!bossDef || !bossDef.isBoss || bossDef.isDummy) {
      return { ok: false, reason: 'Unknown Boss entry.' };
    }
    const kills = (state.bestiary && state.bestiary[bossId]) || 0;
    if (kills < 1) {
      return { ok: false, reason: `Defeat ${bossDef.name} in the main adventure first to unlock Rematch!` };
    }
    const origin =
      CodexData && typeof CodexData.findBossOriginEncounter === 'function'
        ? CodexData.findBossOriginEncounter(bossId, Schemas)
        : { bgImage: 'assets/backgrounds/mana_sanctuary.jpg', artifactId: 'mana_seed', landName: 'Boss Rematch Arena' };
    const parTimes =
      CodexData && typeof CodexData.getBossParTimes === 'function'
        ? CodexData.getBossParTimes(bossDef)
        : { goldSec: 35, silverSec: 55, bronzeSec: 77 };
    const isSuperboss = Boolean(bossDef.isFinale || bossId === 'elazul_shadow' || bossId === 'mana_goddess_echo');
    const encounter = {
      id: `rematch_${bossId}`,
      name: `👑 Rematch: ${bossDef.name}`,
      bgImage: origin.bgImage,
      artifactId: origin.artifactId,
      sourceArtifactId: origin.artifactId,
      isBossRematch: true,
      isSuperboss,
      rematchBossId: bossId,
      waves: [[{ type: bossId, x: 700, z: 360 }]],
    };
    return {
      ok: true,
      boss: bossDef,
      encounter,
      parTimes,
      origin,
    };
  }

  function completeBossRematch(state, bossId, elapsedSec, battleLoot, killsMap) {
    const bossDef = Schemas.ENEMIES && Schemas.ENEMIES[bossId];
    if (!bossDef || !bossDef.isBoss) {
      return { ok: false, reason: 'Unknown Boss entry.' };
    }
    const records = ensureBossRematchRecords(state);
    const prevSummary = summarizeBossRematch(state);
    recordBestiaryKills(state, killsMap || { [bossId]: 1 });

    const rounded = Math.max(0.1, Number((elapsedSec || 0).toFixed(1)));
    const parTimes =
      CodexData && typeof CodexData.getBossParTimes === 'function'
        ? CodexData.getBossParTimes(bossDef)
        : { goldSec: 35, silverSec: 55, bronzeSec: 77 };
    const medal =
      CodexData && typeof CodexData.evaluateBossMedal === 'function'
        ? CodexData.evaluateBossMedal(bossDef, rounded)
        : 'bronze';
    const rankMap = (CodexData && CodexData.MEDAL_RANK) || { none: 0, bronze: 1, silver: 2, gold: 3 };
    const medalMeta = (CodexData && CodexData.MEDAL_META && CodexData.MEDAL_META[medal]) || {
      id: medal,
      icon: '🥉',
      label: 'BRONZE',
      color: '#b87333',
    };

    const existing = records[bossId] || { bestTime: null, medal: null, clears: 0, goldClaimed: false };
    const isNewRecord = existing.bestTime === null || rounded < existing.bestTime;
    if (isNewRecord) existing.bestTime = rounded;
    if ((rankMap[medal] || 0) > (rankMap[existing.medal || 'none'] || 0)) {
      existing.medal = medal;
    }
    existing.clears = (existing.clears || 0) + 1;

    const loot = battleLoot || { gold: 0, materials: {}, essences: {} };
    const goldMult = state.noFutureMode ? 2.0 : 1.0;
    const baseClearGold = 45 + Math.round(((bossDef.drops && bossDef.drops.gold) || 60) * 0.3);
    let totalGold = Math.round((baseClearGold + (loot.gold || 0)) * goldMult);
    let firstGold = false;
    let goldBounty = 0;
    let spiritCoinsEarned = loot.spiritCoins || 0;

    if (medal === 'gold' && !existing.goldClaimed) {
      existing.goldClaimed = true;
      firstGold = true;
      goldBounty = 40;
      totalGold += goldBounty;
      spiritCoinsEarned += 1;
    }
    records[bossId] = existing;

    state.gold = (state.gold || 0) + totalGold;
    if (spiritCoinsEarned > 0) {
      state.spiritCoins = (state.spiritCoins || 0) + spiritCoinsEarned;
    }
    for (const [mId, qty] of Object.entries(loot.materials || {})) {
      state.materials[mId] = (state.materials[mId] || 0) + qty;
    }
    for (const [eId, qty] of Object.entries(loot.essences || {})) {
      state.essences[eId] = (state.essences[eId] || 0) + qty;
    }

    const summary = summarizeBossRematch(state);
    const milestoneUnlocked = summary.bonusAtk > prevSummary.bonusAtk
      ? { goldCount: summary.goldCount, bonusAtk: summary.bonusAtk, deltaAtk: summary.bonusAtk - prevSummary.bonusAtk }
      : null;

    consumeFeastBattle(state);
    state.diary.push(
      `👑 Rematched ${bossDef.name} in ${rounded}s — ${medalMeta.icon} ${medalMeta.label} Medal${firstGold ? ' (+1 ✨ Spirit Coin & +40g First-Gold Bounty!)' : ''}!`
    );
    return {
      ok: true,
      boss: bossDef,
      elapsedSec: rounded,
      isNewRecord,
      medal,
      medalMeta,
      parTimes,
      firstGold,
      goldBounty,
      spiritCoinsEarned,
      totalGold,
      record: Object.assign({}, existing),
      summary,
      milestoneUnlocked,
    };
  }

  function toggleNoFutureMode(state) {
    state.noFutureMode = !state.noFutureMode;
    state.diary.push(
      state.noFutureMode
        ? 'Awakened NO FUTURE MODE! Enemies grow ferocious (1.6×), but spoils double (2.0×)!'
        : 'Returned to Classic Storybook difficulty.'
    );
    return state.noFutureMode;
  }

  function getWorldCompletion(state) {
    const totalLands = Object.keys(Schemas.ARTIFACTS).length;
    const placed = Object.keys(state.placedArtifacts || {}).length;
    const totalQuests = Schemas.QUESTS.length;
    const questsDone = (state.completedQuests || []).length;
    const totalPets = Object.keys(Schemas.PET_SPECIES).length;
    const petsUnlocked = (state.corral?.unlockedSpecies || []).length;
    const golemTier = state.golem?.built ? state.golem.tier : 0;
    const score =
      (placed / totalLands) * 35 +
      (questsDone / totalQuests) * 40 +
      (petsUnlocked / totalPets) * 15 +
      (golemTier / 3) * 10;
    return {
      placed,
      totalLands,
      questsDone,
      totalQuests,
      petsUnlocked,
      totalPets,
      golemTier,
      pct: Math.min(100, Math.round(score)),
    };
  }

  function getEffectiveHeroStats(state) {
    const w = state.hero.weapon;
    const wClass = Schemas.WEAPON_CLASSES[w.classId] || Schemas.WEAPON_CLASSES.sword;
    const cards = summarizeCardBonuses(w.mysticCards, w.infusedElement);
    const day = getManaDay(state);
    const res = summarizeResonances(state);
    const relic = state.hero.relicId ? Schemas.RELICS[state.hero.relicId] : null;
    const sb = summarizeSpiritBlessings(state);
    const con = summarizeConstellation(state);
    const forgeSyns = getActiveForgeSynergies(w.mysticCards);
    let synAtk = 0;
    let synCrit = 0;
    let synSt = 1.0;
    let synSpd = 1.0;
    let synInst = 0;
    for (const s of forgeSyns) {
      synAtk += s.atkBonus || 0;
      synCrit += s.critBonus || 0;
      synSt *= s.stMult || 1.0;
      synSpd *= s.speedMult || 1.0;
      synInst += s.instBonus || 0;
    }
    const masteryLv = getWeaponMasteryLevel(state, w.classId);
    const masteryAtk = (masteryLv - 1) * 2;
    const masterySt = 1 + (masteryLv - 1) * 0.05;
    const heroLvAtk = Math.max(0, ((state.hero && state.hero.level) || 1) - 1);
    const bestiaryAtk = Array.isArray(state.claimedBestiary) ? state.claimedBestiary.length : 0;
    const bossRematchSummary = summarizeBossRematch(state);
    const bossRematchBonusAtk = bossRematchSummary.bonusAtk || 0;
    const spireSummary = summarizeEndlessSpire(state);
    const spireBonusAtk = spireSummary.bonusAtk || 0;
    const spireBonusHp = spireSummary.bonusHp || 0;
    const forged = summarizeForgedEquipment(state.hero);
    const bladeAura = getWeaponBladeAura(w);
    const fBonus = (w && w.forgeBonus) || { atk: 0, critBonus: 0, stMultBonus: 0 };
    const forgeTraits = ForgeCodex ? ForgeCodex.summarizeActiveTraits(state.hero) : null;
    const fcBonusAtk = (state.forgeCodex && state.forgeCodex.bonusAtk) || 0;
    const fcBonusHp = (state.forgeCodex && state.forgeCodex.bonusHp) || 0;
    const orchardAlmanac = state.orchard && state.orchard.almanac;
    const orchardBonusAtk = (orchardAlmanac && orchardAlmanac.bonusAtk) || 0;
    const orchardBonusHp = (orchardAlmanac && orchardAlmanac.bonusHp) || 0;
    const orchardBonusLootPct = (orchardAlmanac && orchardAlmanac.bonusLootPct) || 0;
    const guestAura = StoryGuests && typeof StoryGuests.getActiveGuestAura === 'function'
      ? StoryGuests.getActiveGuestAura(state)
      : { atkBonus: 0, defBonus: 0, critBonus: 0, speedMult: 1.0, stMult: 1.0, instBonus: 0, lootBonusPct: 0, parryBonus: 0, hpRegen: 0, tier: 0, auraName: '' };
    const weChronicle = WorldEvents && typeof WorldEvents.getChronicleBonuses === 'function'
      ? WorldEvents.getChronicleBonuses(state)
      : { bonusAtk: 0, bonusHp: 0, bonusLootPct: 0, caravanDiscountPct: 0 };
    const jumiBonuses = JumiWorkshop && typeof JumiWorkshop.summarizeJumiBonuses === 'function'
      ? JumiWorkshop.summarizeJumiBonuses(state)
      : { atkBonus: 0, defBonus: 0, hpBonus: 0, critBonus: 0, stMultBonus: 0, speedBonus: 0, weaknessMultBonus: 0, critDmgBonus: 0, healBonusPct: 0, staggerMult: 1.0, shadowstepDmgMult: 1.0, procCdMult: 1.0, socketedGems: [], activeSets: [], colors: [], procs: [], isSovereignCrown: false };
    const kitchenBonuses = HearthKitchen && typeof HearthKitchen.summarizeKitchenBonuses === 'function'
      ? HearthKitchen.summarizeKitchenBonuses(state)
      : { atkBonus: 0, defBonus: 0, hpBonus: 0, critBonus: 0, stMultBonus: 0, speedBonus: 0, lootBonusPct: 0, xpBonusPct: 0, hpRegen: 0, allyAtkMultBonus: 0, guestBondXpPct: 0, orchardHealBonusPct: 0, activeFeast: null };
    const labMastery = ManaLabyrinth && typeof ManaLabyrinth.getMasteryBonuses === 'function'
      ? ManaLabyrinth.getMasteryBonuses(state)
      : { atkBonus: 0, defBonus: 0, hpBonus: 0, stMultBonus: 0, lootBonusPct: 0 };
    const awakeningProf = WeaponAwakening && typeof WeaponAwakening.getActiveAwakeningProfile === 'function'
      ? WeaponAwakening.getActiveAwakeningProfile(state, w.classId)
      : { atkBonus: 0, defBonus: 0, hpBonus: 0, critBonus: 0, critDmgBonus: 0, stMultBonus: 0, speedBonus: 0, weaknessMultBonus: 0, parryWindowBonus: 0, parryHeal: 0, instBonus: 0, hpRegen: 0, staggerMult: 1.0, airJuggleBonus: 0, dashStrikeBonus: 0, heavyDmgBonus: 0, activePathUnlocked: 0, hasFinisher: false, evolvedFinisher: null };
    const sanctuaryBonuses = SpiritSanctuary && typeof SpiritSanctuary.summarizeSanctuaryBonuses === 'function'
      ? SpiritSanctuary.summarizeSanctuaryBonuses(state)
      : { atkBonus: 0, defBonus: 0, hpBonus: 0, critBonus: 0, stMultBonus: 0, speedBonus: 0, lootBonusPct: 0, instBonus: 0, hpRegen: 0, staggerMult: 1.0, spiritCallMult: 1.0, homeManaBonus: 0, patron: null };
    const crownBonuses = GrandAlmanac && typeof GrandAlmanac.getCrownBonuses === 'function'
      ? GrandAlmanac.getCrownBonuses(state)
      : { bonusAtk: 0, bonusHp: 0, bonusLootPct: 0, bonusCrit: 0, hasEternalCrown: false };
    const guildBonuses = GuildContracts && typeof GuildContracts.getHunterRankBonuses === 'function'
      ? GuildContracts.getHunterRankBonuses(state)
      : { rank: 0, title: 'Guild Recruit', icon: '🛡', bonusAtk: 0, bonusHp: 0, bossDmgPct: 0, seals: 0, lifetimeSeals: 0, trophyCount: 0, totalTrophies: 8 };
    const petColBonuses = PetColosseum && typeof PetColosseum.getPetColosseumBonuses === 'function'
      ? PetColosseum.getPetColosseumBonuses(state)
      : { hatchedCount: 1, totalSpecies: 12, ribbonCount: 0, totalCups: 4, grandCrown: false, bonusAtk: 0, bonusDef: 0, bonusHp: 0, bonusCrit: 0, bonusStMult: 0, bonusSpeed: 0, bonusLootPct: 0, bonusHpRegen: 0, companionDmgMult: 1.0, activePet: null };
    const estateBonuses = HomeEstate && typeof HomeEstate.getEstateBonuses === 'function'
      ? HomeEstate.getEstateBonuses(state)
      : { comfort: 0, craftedCount: 1, placedCount: 1, atkBonus: 0, defBonus: 0, hpBonus: 0, critBonus: 0, stMultBonus: 0, speedBonus: 0, instBonus: 0, hpRegen: 0, lootBonusPct: 0, orchardHealPct: 0, bossDmgPct: 0, companionDmgPct: 0, activeSets: [], primarySet: null };
    const arcanaBonuses = ArcanaGrimoire && typeof ArcanaGrimoire.getArcanaBonuses === 'function'
      ? ArcanaGrimoire.getArcanaBonuses(state)
      : { awakenedCount: 0, totalCards: 18, majorCount: 0, totalMajor: 6, activeCards: [], procs: {}, atkBonus: 0, defBonus: 0, hpBonus: 0, critBonus: 0, stMultBonus: 0, speedBonus: 0, instBonus: 0, hpRegen: 0, orchardHealPct: 0, bossDmgPct: 0 };
    const skyshipBonuses = SkyshipFleet && typeof SkyshipFleet.getSkyshipBonuses === 'function'
      ? SkyshipFleet.getSkyshipBonuses(state)
      : { auraActive: false, rank: 0, atkBonus: 0, defBonus: 0, hpBonus: 0, speedBonus: 0, lootBonusPct: 0, bossDmgPct: 0, stMultBonus: 0, instBonus: 0, skyBarrageStagger: 0, activeVessel: null };
    const alchemyBonuses = AlchemySatchel && typeof AlchemySatchel.getAlchemyBonuses === 'function'
      ? AlchemySatchel.getAlchemyBonuses(state)
      : { potencyMult: 1.0, atkBonus: 0, defBonus: 0, hpBonus: 0, critBonus: 0, stMultBonus: 0, speedBonus: 0, lootBonusPct: 0, parryBonus: 0, hpRegen: 0, bossDmgPct: 0, equippedElixir: null, equippedStock: 0 };
    const villageBonuses = VillageTheater && typeof VillageTheater.getVillageBonuses === 'function'
      ? VillageTheater.getVillageBonuses(state)
      : { totalHearts: 0, maxHearts: 60, activeVillager: null, atkBonus: 0, defBonus: 0, hpBonus: 0, critBonus: 0, stMultBonus: 0, speedBonus: 0, instBonus: 0, hpRegen: 0, lootBonusPct: 0, orchardHealPct: 0, bossDmgPct: 0 };
    const concertBonuses = ConcertHall && typeof ConcertHall.getConcertBonuses === 'function'
      ? ConcertHall.getConcertBonuses(state)
      : { totalRecitals: 0, activeEncore: null, atkBonus: 0, hpBonus: 0, instBonus: 0, stMultBonus: 0, speedBonus: 0, critBonus: 0, hpRegen: 0, lootBonusPct: 0, bossDmgPct: 0 };
    const starForgeBonuses = StarForge && typeof StarForge.getStarForgeBonuses === 'function'
      ? StarForge.getStarForgeBonuses(state, w.classId)
      : { forgedCount: 0, activeWeapon: null, atkBonus: 0, hpBonus: 0, bossDmgPct: 0, critBonus: 0, speedBonus: 0, instBonus: 0, stMultBonus: 0 };
    const hofBonuses = HallOfFame && typeof HallOfFame.getHallOfFameBonuses === 'function'
      ? HallOfFame.getHallOfFameBonuses(state)
      : { activeTitle: null, atkBonus: 0, defBonus: 0, hpBonus: 0, critBonus: 0, speedBonus: 0, stMultBonus: 0, parryBonus: 0, bossDmgPct: 0 };
    const fishingBonuses = FishingPier && typeof FishingPier.getFishingBonuses === 'function'
      ? FishingPier.getFishingBonuses(state)
      : { featuredFish: null, discoveredCount: 0, totalSpecies: 12, atkBonus: 0, defBonus: 0, hpBonus: 0, critBonus: 0, stMultBonus: 0, lootBonusPct: 0, bossDmgPct: 0 };
    const festivalBonuses = SeasonalFestivals && typeof SeasonalFestivals.getFestivalBonuses === 'function'
      ? SeasonalFestivals.getFestivalBonuses(state)
      : { activeSeason: null, battlesLeft: 0, uniqueCount: 0, atkBonus: 0, hpBonus: 0, lootBonusPct: 0, critBonus: 0, stMultBonus: 0, instBonus: 0, hpRegen: 0, orchardHealPct: 0, bossDmgPct: 0 };
    const comboTrialBonuses = ComboTrials && typeof ComboTrials.getComboTrialBonuses === 'function'
      ? ComboTrials.getComboTrialBonuses(state)
      : { cleared: 0, total: 12, pct: 0, atkBonus: 0, stMultBonus: 0, title: 'Dojo Initiate', icon: '🪵', hasSenseiCrown: false, tierReached: 0, nextMilestone: null };
    const museumDeps = { Schemas, StarForge, FishingPier, ArcanaGrimoire, PetColosseum, SeasonalFestivals };
    const museumBonuses = TreasureMuseum && typeof TreasureMuseum.getMuseumBonuses === 'function'
      ? TreasureMuseum.getMuseumBonuses(state, museumDeps)
      : { discovered: 0, total: 106, pct: 0, prestige: 0, defBonus: 0, lootBonusPct: 0, stipendReady: false };
    const classBonuses = HeroClasses && typeof HeroClasses.getHeroClassBonuses === 'function'
      ? HeroClasses.getHeroClassBonuses(state)
      : { activeClass: null, alignment: 'neutral', trait: null, equippedChains: [], atkBonus: 0, defBonus: 0, hpBonus: 0, critBonus: 0, speedBonus: 0, stMultBonus: 0, instBonus: 0, parryBonus: 0, hpRegen: 0, lootBonusPct: 0, bossDmgPct: 0, unlockedCount: 1, masteredCount: 0, totalClasses: 9 };
    const spellBonuses = SpellGrimoire && typeof SpellGrimoire.getSpellGrimoireBonuses === 'function'
      ? SpellGrimoire.getSpellGrimoireBonuses(state)
      : { unlockedCount: 1, masteredCount: 0, totalSpells: 8, activeClassId: null, atkBonus: 0, hpBonus: 0, instBonus: 0, stMultBonus: 0, bossDmgPct: 0, equipped: [null, null] };
    const bossSoulBonuses = BossSouls && typeof BossSouls.getBossSoulBonuses === 'function'
      ? BossSouls.getBossSoulBonuses(state)
      : { unlockedCount: 0, masteredCount: 0, totalSouls: 20, majorSoul: null, minorSouls: [null, null], atkBonus: 0, hpBonus: 0, instBonus: 0, stMultBonus: 0, bossDmgPct: 0, procPowerPct: 0, activeResonances: [] };
    const armorSmithyBonuses = ArmorSmithy && typeof ArmorSmithy.getArmorSmithyBonuses === 'function'
      ? ArmorSmithy.getArmorSmithyBonuses(state)
      : { forgedCount: 0, masterworkCount: 0, totalPieces: 18, equippedPieces: { helm: null, mail: null, mantle: null }, defBonus: 0, hpBonus: 0, atkBonus: 0, instBonus: 0, stMultBonus: 0, parryBonus: 0, hpRegen: 0, bossDmgPct: 0, prismShieldHp: 0, elementResistances: {}, activeSetBonuses: [], activeThreePieceSet: null, activeTraitId: null, activeTraitName: null };
    const crucibleBonuses = BossCrucible && typeof BossCrucible.getBossCrucibleBonuses === 'function'
      ? BossCrucible.getBossCrucibleBonuses(state)
      : { clearedCount: 0, goldCount: 0, totalMatches: 8, totalClears: 0, atkBonus: 0, hpBonus: 0, bossDmgPct: 0 };
    const bondParlorBonuses = BondParlor && typeof BondParlor.getBondParlorBonuses === 'function'
      ? BondParlor.getBondParlorBonuses(state)
      : { completedCount: 0, totalGuests: 8, awakenedGuestIds: [], atkBonus: 0, hpBonus: 0, allyAtkPct: 0, bossDmgPct: 0, exMap: {} };
    const greenhouseBonuses = ManaGreenhouse && typeof ManaGreenhouse.getGreenhouseBonuses === 'function'
      ? ManaGreenhouse.getGreenhouseBonuses(state)
      : { discoveredCount: 0, totalHybrids: 12, activeDew: null, atkBonus: 0, hpBonus: 0, critBonus: 0, stMultBonus: 0, hpRegen: 0, lootBonusPct: 0, orchardHealPct: 0, bossDmgPct: 0, roomHeal: 0, burnChance: 0 };
    const shrineBonuses = AncientShrines && typeof AncientShrines.getAncientShrinesBonuses === 'function'
      ? AncientShrines.getAncientShrinesBonuses(state)
      : { awakenedCount: 0, totalShrines: 8, activeSeal: null, atkBonus: 0, defBonus: 0, hpBonus: 0, critBonus: 0, stMultBonus: 0, hpRegen: 0, bossDmgPct: 0, staggerBonusPct: 0 };
    const manaCardsBonuses = ManaCards && typeof ManaCards.getManaCardsBonuses === 'function'
      ? ManaCards.getManaCardsBonuses(state)
      : { ownedCount: 6, totalCards: 20, beatenCount: 0, totalRivals: 4, totalWins: 0, atkBonus: 0, critBonus: 0, lootBonusPct: 0, bossDmgPct: 0 };
    const ulkanMinesBonuses = UlkanMines && typeof UlkanMines.getUlkanMinesBonuses === 'function'
      ? UlkanMines.getUlkanMinesBonuses(state)
      : { atkBonus: 0, defBonus: 0, hpBonus: 0, critBonus: 0, bossDmgPct: 0, staggerBonusPct: 0, lootBonusPct: 0, activeGemId: null, activeGemName: null, activeGemIcon: null, unlockedMilestones: 0, totalDigs: 0, discoveredCount: 0 };
    const geoAcademyBonuses = GeoAcademy && typeof GeoAcademy.getGeoAcademyCombatBonuses === 'function'
      ? GeoAcademy.getGeoAcademyCombatBonuses(state)
      : { atkBonus: 0, defBonus: 0, hpBonus: 0, critBonus: 0, stMultBonus: 0, bossDmgPct: 0, lootBonusPct: 0, staggerBonusPct: 0, instBonus: 0, activeSigil: null, milestonesUnlocked: [], rank: null };
    const bazaarBonuses = NiccoloBazaar && typeof NiccoloBazaar.getBazaarCombatBonuses === 'function'
      ? NiccoloBazaar.getBazaarCombatBonuses(state)
      : { atkBonus: 0, defBonus: 0, hpBonus: 0, critBonus: 0, stMultBonus: 0, bossDmgPct: 0, lootBonusPct: 0, staggerBonusPct: 0, instBonus: 0, activeSignet: null, milestonesUnlocked: [], rank: null };
    const storyChronicleBonuses = StoryChronicle && typeof StoryChronicle.getStoryChronicleBonuses === 'function'
      ? StoryChronicle.getStoryChronicleBonuses(state && state.storyChronicle)
      : { bonusMaxHp: 0, bonusAtk: 0, bonusDef: 0, bonusCritPct: 0, hpPct: 0, atkPct: 0, defPct: 0, bossDmgPct: 0, healMult: 1, goldMult: 1, xpMult: 1, dominantFate: null, rankInfo: null, claimedCount: 0 };
    const storyFateHpBonus = Math.round(((state && state.hero && state.hero.maxHp) || 100) * ((storyChronicleBonuses.hpPct || 0) / 100));
    const rawTotalAtk =
      wClass.baseAtk +
      (w.temperBonusAtk || 0) +
      forged.weaponAtkBonus +
      (fBonus.atk || 0) +
      fcBonusAtk +
      orchardBonusAtk +
      bossRematchBonusAtk +
      spireBonusAtk +
      (weChronicle.bonusAtk || 0) +
      (jumiBonuses.atkBonus || 0) +
      (kitchenBonuses.atkBonus || 0) +
      (labMastery.atkBonus || 0) +
      (awakeningProf.atkBonus || 0) +
      (sanctuaryBonuses.atkBonus || 0) +
      (crownBonuses.bonusAtk || 0) +
      (guildBonuses.bonusAtk || 0) +
      (petColBonuses.bonusAtk || 0) +
      (estateBonuses.atkBonus || 0) +
      (arcanaBonuses.atkBonus || 0) +
      (skyshipBonuses.atkBonus || 0) +
      (alchemyBonuses.atkBonus || 0) +
      (villageBonuses.atkBonus || 0) +
      (concertBonuses.atkBonus || 0) +
      (starForgeBonuses.atkBonus || 0) +
      (hofBonuses.atkBonus || 0) +
      (fishingBonuses.atkBonus || 0) +
      (festivalBonuses.atkBonus || 0) +
      (comboTrialBonuses.atkBonus || 0) +
      (classBonuses.atkBonus || 0) +
      (spellBonuses.atkBonus || 0) +
      (bossSoulBonuses.atkBonus || 0) +
      (armorSmithyBonuses.atkBonus || 0) +
      (crucibleBonuses.atkBonus || 0) +
      (bondParlorBonuses.atkBonus || 0) +
      (greenhouseBonuses.atkBonus || 0) +
      (shrineBonuses.atkBonus || 0) +
      (manaCardsBonuses.atkBonus || 0) +
      (ulkanMinesBonuses.atkBonus || 0) +
      (geoAcademyBonuses.atkBonus || 0) +
      (bazaarBonuses.atkBonus || 0) +
      (storyChronicleBonuses.bonusAtk || 0) +
      (guestAura.atkBonus || 0) +
      cards.atkBonus +
      (day.atkBonus || 0) +
      res.atkBonus +
      (relic ? relic.atkBonus || 0 : 0) +
      sb.atkBonus +
      con.atkBonus +
      masteryAtk +
      synAtk +
      heroLvAtk +
      bestiaryAtk;
    const totalAtk = (storyChronicleBonuses.atkPct || 0) > 0
      ? Math.round(rawTotalAtk * (1 + storyChronicleBonuses.atkPct / 100))
      : rawTotalAtk;
    const rawTotalDef = forged.totalDef + (guestAura.defBonus || 0) + (jumiBonuses.defBonus || 0) + (kitchenBonuses.defBonus || 0) + (labMastery.defBonus || 0) + (awakeningProf.defBonus || 0) + (sanctuaryBonuses.defBonus || 0) + (petColBonuses.bonusDef || 0) + (estateBonuses.defBonus || 0) + (arcanaBonuses.defBonus || 0) + (skyshipBonuses.defBonus || 0) + (alchemyBonuses.defBonus || 0) + (villageBonuses.defBonus || 0) + (hofBonuses.defBonus || 0) + (fishingBonuses.defBonus || 0) + (museumBonuses.defBonus || 0) + (classBonuses.defBonus || 0) + (armorSmithyBonuses.defBonus || 0) + (shrineBonuses.defBonus || 0) + (ulkanMinesBonuses.defBonus || 0) + (geoAcademyBonuses.defBonus || 0) + (bazaarBonuses.defBonus || 0) + (storyChronicleBonuses.bonusDef || 0);
    const totalDef = (storyChronicleBonuses.defPct || 0) > 0
      ? Math.round(rawTotalDef * (1 + storyChronicleBonuses.defPct / 100))
      : rawTotalDef;
    return {
      weaponClass: wClass,
      masteryLv,
      relic,
      forgeSynergies: forgeSyns,
      weaponMaterial: forged.weaponMaterial,
      armor: forged.armor,
      bladeAura,
      forgeTraits,
      forgeCodexBonusAtk: fcBonusAtk,
      forgeCodexBonusHp: fcBonusHp,
      orchardAlmanacBonusAtk: orchardBonusAtk,
      orchardAlmanacBonusHp: orchardBonusHp,
      orchardAlmanacBonusLootPct: orchardBonusLootPct,
      bossRematchBonusAtk,
      spireBonusAtk,
      spireBonusHp,
      worldEventsBonusAtk: weChronicle.bonusAtk || 0,
      worldEventsBonusHp: weChronicle.bonusHp || 0,
      worldEventsBonusLootPct: weChronicle.bonusLootPct || 0,
      jumiBonusAtk: jumiBonuses.atkBonus || 0,
      jumiBonusDef: jumiBonuses.defBonus || 0,
      jumiBonusHp: jumiBonuses.hpBonus || 0,
      jumiProfile: jumiBonuses,
      kitchenBonusAtk: kitchenBonuses.atkBonus || 0,
      kitchenBonusDef: kitchenBonuses.defBonus || 0,
      kitchenBonusHp: kitchenBonuses.hpBonus || 0,
      labyrinthBonusAtk: labMastery.atkBonus || 0,
      labyrinthBonusDef: labMastery.defBonus || 0,
      labyrinthBonusHp: labMastery.hpBonus || 0,
      awakeningBonusAtk: awakeningProf.atkBonus || 0,
      awakeningBonusDef: awakeningProf.defBonus || 0,
      awakeningBonusHp: awakeningProf.hpBonus || 0,
      awakeningProfile: awakeningProf,
      sanctuaryBonusAtk: sanctuaryBonuses.atkBonus || 0,
      sanctuaryBonusDef: sanctuaryBonuses.defBonus || 0,
      sanctuaryBonusHp: sanctuaryBonuses.hpBonus || 0,
      sanctuaryProfile: sanctuaryBonuses,
      grandCrownBonusAtk: crownBonuses.bonusAtk || 0,
      grandCrownBonusHp: crownBonuses.bonusHp || 0,
      hasEternalCrown: Boolean(crownBonuses.hasEternalCrown),
      guildBonusAtk: guildBonuses.bonusAtk || 0,
      guildBonusHp: guildBonuses.bonusHp || 0,
      guildBossDmgPct: guildBonuses.bossDmgPct || 0,
      guildProfile: guildBonuses,
      petColBonusAtk: petColBonuses.bonusAtk || 0,
      petColBonusHp: petColBonuses.bonusHp || 0,
      petColProfile: petColBonuses,
      estateBonusAtk: estateBonuses.atkBonus || 0,
      estateBonusHp: estateBonuses.hpBonus || 0,
      estateBossDmgPct: estateBonuses.bossDmgPct || 0,
      estateProfile: estateBonuses,
      arcanaBonusAtk: arcanaBonuses.atkBonus || 0,
      arcanaBonusHp: arcanaBonuses.hpBonus || 0,
      arcanaBossDmgPct: arcanaBonuses.bossDmgPct || 0,
      arcanaProfile: arcanaBonuses,
      skyshipBonusAtk: skyshipBonuses.atkBonus || 0,
      skyshipBonusHp: skyshipBonuses.hpBonus || 0,
      skyshipBossDmgPct: skyshipBonuses.bossDmgPct || 0,
      skyshipProfile: skyshipBonuses,
      alchemyBonusAtk: alchemyBonuses.atkBonus || 0,
      alchemyBonusHp: alchemyBonuses.hpBonus || 0,
      alchemyBossDmgPct: alchemyBonuses.bossDmgPct || 0,
      alchemyProfile: alchemyBonuses,
      villageBonusAtk: villageBonuses.atkBonus || 0,
      villageBonusHp: villageBonuses.hpBonus || 0,
      villageBossDmgPct: villageBonuses.bossDmgPct || 0,
      villageProfile: villageBonuses,
      concertBonusAtk: concertBonuses.atkBonus || 0,
      concertBonusHp: concertBonuses.hpBonus || 0,
      concertBossDmgPct: concertBonuses.bossDmgPct || 0,
      concertProfile: concertBonuses,
      starForgeBonusAtk: starForgeBonuses.atkBonus || 0,
      starForgeBonusHp: starForgeBonuses.hpBonus || 0,
      starForgeBossDmgPct: starForgeBonuses.bossDmgPct || 0,
      starForgeProfile: starForgeBonuses,
      hofBonusAtk: hofBonuses.atkBonus || 0,
      hofBonusHp: hofBonuses.hpBonus || 0,
      hofBossDmgPct: hofBonuses.bossDmgPct || 0,
      hofProfile: hofBonuses,
      fishingBonusAtk: fishingBonuses.atkBonus || 0,
      fishingBonusHp: fishingBonuses.hpBonus || 0,
      fishingBossDmgPct: fishingBonuses.bossDmgPct || 0,
      fishingProfile: fishingBonuses,
      festivalBonusAtk: festivalBonuses.atkBonus || 0,
      festivalBonusHp: festivalBonuses.hpBonus || 0,
      festivalBossDmgPct: festivalBonuses.bossDmgPct || 0,
      festivalProfile: festivalBonuses,
      comboTrialBonusAtk: comboTrialBonuses.atkBonus || 0,
      comboTrialProfile: comboTrialBonuses,
      companionTacticsProfile: CompanionTactics && typeof CompanionTactics.compileTacticsProfile === 'function'
        ? CompanionTactics.compileTacticsProfile(state)
        : null,
      museumBonusDef: museumBonuses.defBonus || 0,
      museumBonusLootPct: museumBonuses.lootBonusPct || 0,
      museumProfile: museumBonuses,
      classBonusAtk: classBonuses.atkBonus || 0,
      classBonusDef: classBonuses.defBonus || 0,
      classBonusHp: classBonuses.hpBonus || 0,
      classBossDmgPct: classBonuses.bossDmgPct || 0,
      heroClassProfile: classBonuses,
      spellBonusAtk: spellBonuses.atkBonus || 0,
      spellBonusHp: spellBonuses.hpBonus || 0,
      spellBossDmgPct: spellBonuses.bossDmgPct || 0,
      spellGrimoireProfile: spellBonuses,
      bossSoulBonusAtk: bossSoulBonuses.atkBonus || 0,
      bossSoulBonusHp: bossSoulBonuses.hpBonus || 0,
      bossSoulBossDmgPct: bossSoulBonuses.bossDmgPct || 0,
      bossSoulProfile: bossSoulBonuses,
      armorSmithyBonusAtk: armorSmithyBonuses.atkBonus || 0,
      armorSmithyBonusDef: armorSmithyBonuses.defBonus || 0,
      armorSmithyBonusHp: armorSmithyBonuses.hpBonus || 0,
      armorSmithyBossDmgPct: armorSmithyBonuses.bossDmgPct || 0,
      armorSmithyProfile: armorSmithyBonuses,
      crucibleBonusAtk: crucibleBonuses.atkBonus || 0,
      crucibleBonusHp: crucibleBonuses.hpBonus || 0,
      crucibleBossDmgPct: crucibleBonuses.bossDmgPct || 0,
      crucibleProfile: crucibleBonuses,
      bondParlorBonusAtk: bondParlorBonuses.atkBonus || 0,
      bondParlorBonusHp: bondParlorBonuses.hpBonus || 0,
      bondParlorBossDmgPct: bondParlorBonuses.bossDmgPct || 0,
      bondParlorProfile: bondParlorBonuses,
      greenhouseBonusAtk: greenhouseBonuses.atkBonus || 0,
      greenhouseBonusHp: greenhouseBonuses.hpBonus || 0,
      greenhouseBossDmgPct: greenhouseBonuses.bossDmgPct || 0,
      greenhouseProfile: greenhouseBonuses,
      shrineBonusAtk: shrineBonuses.atkBonus || 0,
      shrineBonusDef: shrineBonuses.defBonus || 0,
      shrineBonusHp: shrineBonuses.hpBonus || 0,
      shrineBossDmgPct: shrineBonuses.bossDmgPct || 0,
      shrineProfile: shrineBonuses,
      manaCardsBonusAtk: manaCardsBonuses.atkBonus || 0,
      manaCardsBossDmgPct: manaCardsBonuses.bossDmgPct || 0,
      manaCardsProfile: manaCardsBonuses,
      ulkanMinesBonusAtk: ulkanMinesBonuses.atkBonus || 0,
      ulkanMinesBonusDef: ulkanMinesBonuses.defBonus || 0,
      ulkanMinesBonusHp: ulkanMinesBonuses.hpBonus || 0,
      ulkanMinesBossDmgPct: ulkanMinesBonuses.bossDmgPct || 0,
      ulkanMinesProfile: ulkanMinesBonuses,
      geoAcademyBonusAtk: geoAcademyBonuses.atkBonus || 0,
      geoAcademyBonusDef: geoAcademyBonuses.defBonus || 0,
      geoAcademyBonusHp: geoAcademyBonuses.hpBonus || 0,
      geoAcademyBossDmgPct: geoAcademyBonuses.bossDmgPct || 0,
      geoAcademyProfile: geoAcademyBonuses,
      bazaarBonusAtk: bazaarBonuses.atkBonus || 0,
      bazaarBonusDef: bazaarBonuses.defBonus || 0,
      bazaarBonusHp: bazaarBonuses.hpBonus || 0,
      bazaarBossDmgPct: bazaarBonuses.bossDmgPct || 0,
      bazaarProfile: bazaarBonuses,
      storyChronicleBonusAtk: storyChronicleBonuses.bonusAtk || 0,
      storyChronicleBonusDef: storyChronicleBonuses.bonusDef || 0,
      storyChronicleBonusHp: (storyChronicleBonuses.bonusMaxHp || 0) + storyFateHpBonus,
      storyChronicleBossDmgPct: storyChronicleBonuses.bossDmgPct || 0,
      storyChronicleProfile: storyChronicleBonuses,
      buildProfile: BuildLoadouts && typeof BuildLoadouts.getActiveBuildHudSnapshot === 'function'
        ? BuildLoadouts.getActiveBuildHudSnapshot(state)
        : null,
      orchardHealBonusPct: (kitchenBonuses.orchardHealBonusPct || 0) + (estateBonuses.orchardHealPct || 0) + (arcanaBonuses.orchardHealPct || 0) + (villageBonuses.orchardHealPct || 0) + (festivalBonuses.orchardHealPct || 0) + (greenhouseBonuses.orchardHealPct || 0) + Math.round(((storyChronicleBonuses.healMult || 1) - 1) * 100),
      activeFeast: kitchenBonuses.activeFeast || null,
      guestAura,
      weaknessMult: Number(((cards.weaknessMult || 1.25) + (jumiBonuses.weaknessMultBonus || 0) + (awakeningProf.weaknessMultBonus || 0)).toFixed(2)),
      cardElement: cards.cardElement,
      totalDef,
      elementResistances: forged.resistances,
      critChance: Number((0.12 + synCrit + con.critBonus + forged.weaponCritBonus + (fBonus.critBonus || 0) + (guestAura.critBonus || 0) + (jumiBonuses.critBonus || 0) + (kitchenBonuses.critBonus || 0) + (awakeningProf.critBonus || 0) + (sanctuaryBonuses.critBonus || 0) + (crownBonuses.bonusCrit || 0) + (petColBonuses.bonusCrit || 0) + (estateBonuses.critBonus || 0) + (arcanaBonuses.critBonus || 0) + (alchemyBonuses.critBonus || 0) + (villageBonuses.critBonus || 0) + (concertBonuses.critBonus || 0) + (starForgeBonuses.critBonus || 0) + (hofBonuses.critBonus || 0) + (fishingBonuses.critBonus || 0) + (festivalBonuses.critBonus || 0) + (classBonuses.critBonus || 0) + (greenhouseBonuses.critBonus || 0) + (shrineBonuses.critBonus || 0) + (manaCardsBonuses.critBonus || 0) + (ulkanMinesBonuses.critBonus || 0) + (geoAcademyBonuses.critBonus || 0) + (bazaarBonuses.critBonus || 0) + ((storyChronicleBonuses.bonusCritPct || 0) / 100)).toFixed(2)),
      totalAtk,
      stMult:
        cards.stMult *
        (day.stBonus || 1.0) *
        res.stMult *
        (relic ? relic.stMult || 1.0 : 1.0) *
        masterySt *
        synSt *
        con.stMult *
        forged.weaponStMult *
        (1 + (fBonus.stMultBonus || 0)) *
        (1 + (jumiBonuses.stMultBonus || 0)) *
        (1 + (kitchenBonuses.stMultBonus || 0)) *
        (1 + (labMastery.stMultBonus || 0)) *
        (1 + (awakeningProf.stMultBonus || 0)) *
        (1 + (sanctuaryBonuses.stMultBonus || 0)) *
        (1 + (petColBonuses.bonusStMult || 0)) *
        (1 + (estateBonuses.stMultBonus || 0)) *
        (1 + (arcanaBonuses.stMultBonus || 0)) *
        (1 + (skyshipBonuses.stMultBonus || 0)) *
        (1 + (alchemyBonuses.stMultBonus || 0)) *
        (1 + (villageBonuses.stMultBonus || 0)) *
        (1 + (concertBonuses.stMultBonus || 0)) *
        (1 + (starForgeBonuses.stMultBonus || 0)) *
        (1 + (hofBonuses.stMultBonus || 0)) *
        (1 + (fishingBonuses.stMultBonus || 0)) *
        (1 + (festivalBonuses.stMultBonus || 0)) *
        (1 + (comboTrialBonuses.stMultBonus || 0)) *
        (1 + (classBonuses.stMultBonus || 0)) *
        (1 + (spellBonuses.stMultBonus || 0)) *
        (1 + (bossSoulBonuses.stMultBonus || 0)) *
        (1 + (armorSmithyBonuses.stMultBonus || 0)) *
        (1 + (greenhouseBonuses.stMultBonus || 0)) *
        (1 + (shrineBonuses.stMultBonus || 0)) *
        (1 + (geoAcademyBonuses.stMultBonus || 0)) *
        (1 + (bazaarBonuses.stMultBonus || 0)) *
        (guestAura.stMult || 1.0),
      speedMult:
        wClass.speedMult *
        cards.speedMult *
        (relic ? relic.speedMult || 1.0 : 1.0) *
        synSpd *
        (1 + forged.weaponSpeedBonus) *
        (1 + (jumiBonuses.speedBonus || 0)) *
        (1 + (kitchenBonuses.speedBonus || 0)) *
        (1 + (awakeningProf.speedBonus || 0)) *
        (1 + (sanctuaryBonuses.speedBonus || 0)) *
        (1 + (petColBonuses.bonusSpeed || 0)) *
        (1 + (estateBonuses.speedBonus || 0)) *
        (1 + (arcanaBonuses.speedBonus || 0)) *
        (1 + (skyshipBonuses.speedBonus || 0)) *
        (1 + (alchemyBonuses.speedBonus || 0)) *
        (1 + (villageBonuses.speedBonus || 0)) *
        (1 + (concertBonuses.speedBonus || 0)) *
        (1 + (starForgeBonuses.speedBonus || 0)) *
        (1 + (hofBonuses.speedBonus || 0)) *
        (1 + (classBonuses.speedBonus || 0)) *
        (guestAura.speedMult || 1.0),
      instBonus: cards.instBonus + synInst + con.instBonus + ((forgeTraits && forgeTraits.instPowerBonus) || 0) + (awakeningProf.instBonus || 0) + (sanctuaryBonuses.instBonus || 0) + (estateBonuses.instBonus || 0) + (arcanaBonuses.instBonus || 0) + (skyshipBonuses.instBonus || 0) + (villageBonuses.instBonus || 0) + (concertBonuses.instBonus || 0) + (starForgeBonuses.instBonus || 0) + (festivalBonuses.instBonus || 0) + (classBonuses.instBonus || 0) + (spellBonuses.instBonus || 0) + (bossSoulBonuses.instBonus || 0) + (armorSmithyBonuses.instBonus || 0) + (geoAcademyBonuses.instBonus || 0) + (bazaarBonuses.instBonus || 0) + (guestAura.instBonus || 0),
      dayLootBonus: (day.lootBonus || 0) + res.lootBonus + (relic ? relic.lootBonus || 0 : 0) + sb.lootBonus + con.lootBonus + orchardBonusLootPct + (weChronicle.bonusLootPct || 0) + (kitchenBonuses.lootBonusPct || 0) + (labMastery.lootBonusPct || 0) + (sanctuaryBonuses.lootBonusPct || 0) + (crownBonuses.bonusLootPct || 0) + (petColBonuses.bonusLootPct || 0) + (estateBonuses.lootBonusPct || 0) + (skyshipBonuses.lootBonusPct || 0) + (alchemyBonuses.lootBonusPct || 0) + (villageBonuses.lootBonusPct || 0) + (concertBonuses.lootBonusPct || 0) + (fishingBonuses.lootBonusPct || 0) + (festivalBonuses.lootBonusPct || 0) + (museumBonuses.lootBonusPct || 0) + (classBonuses.lootBonusPct || 0) + (greenhouseBonuses.lootBonusPct || 0) + (manaCardsBonuses.lootBonusPct || 0) + (ulkanMinesBonuses.lootBonusPct || 0) + (geoAcademyBonuses.lootBonusPct || 0) + (bazaarBonuses.lootBonusPct || 0) + (guestAura.lootBonusPct || 0),
      parryWindowBonus: (relic ? relic.parryWindowBonus || 0 : 0) + con.parryBonus + (awakeningProf.parryWindowBonus || 0) + (alchemyBonuses.parryBonus || 0) + (hofBonuses.parryBonus || 0) + (classBonuses.parryBonus || 0) + (armorSmithyBonuses.parryBonus || 0) + (guestAura.parryBonus || 0),
      allyAtkMult: Number((con.allyAtkMult * (1 + (kitchenBonuses.allyAtkMultBonus || 0) + ((estateBonuses.companionDmgPct || 0) + (bondParlorBonuses.allyAtkPct || 0)) / 100) * (petColBonuses.companionDmgMult || 1.0)).toFixed(2)),
      overdriveBonusSec: con.odSecBonus,
      hpRegen: Number(((relic ? relic.hpRegen || 0 : 0) + (kitchenBonuses.hpRegen || 0) + (awakeningProf.hpRegen || 0) + (sanctuaryBonuses.hpRegen || 0) + (petColBonuses.bonusHpRegen || 0) + (estateBonuses.hpRegen || 0) + (arcanaBonuses.hpRegen || 0) + (alchemyBonuses.hpRegen || 0) + (villageBonuses.hpRegen || 0) + (concertBonuses.hpRegen || 0) + (festivalBonuses.hpRegen || 0) + (classBonuses.hpRegen || 0) + (armorSmithyBonuses.hpRegen || 0) + (greenhouseBonuses.hpRegen || 0) + (shrineBonuses.hpRegen || 0)).toFixed(2)),
      guestHpRegen: Number((guestAura.hpRegen || 0).toFixed(2)),
      noFutureMode: Boolean(state.noFutureMode),
      challengeSeals: Array.isArray(state.challengeSeals) ? state.challengeSeals.slice() : [],
    };
  }

  /** Milestone 3: Derive evolving visual Blade Aura from forged Material + dominant 8-Spirit infusion + temperLevel */
  function getWeaponBladeAura(weapon) {
    const w = weapon || {};
    const matDef = (Schemas.FORGE_MATERIALS && Schemas.FORGE_MATERIALS[w.materialId || 'iron']) || {
      id: 'iron', name: 'Iron', tier: 1, color: '#9aa5b1', auraBase: '#c8d6e5',
    };
    const spMap = w.spiritInfusions || {};
    let domSpId = null;
    let domSpVal = 0;
    let totalSp = 0;
    for (const spId of Schemas.MANA_SPIRITS || []) {
      const v = spMap[spId] || 0;
      totalSp += v;
      if (v > domSpVal) {
        domSpVal = v;
        domSpId = spId;
      }
    }
    const recipe = domSpId && Schemas.SPIRIT_FORGE_RECIPES ? Schemas.SPIRIT_FORGE_RECIPES[domSpId] : null;
    const temperLv = w.temperLevel || 0;
    const baseTier = getWeaponAuraTier(temperLv);
    const tier = Math.min(5, Math.max(baseTier.tier, matDef.tier, totalSp > 0 ? 2 + Math.min(3, totalSp) : 1));
    const color = recipe ? recipe.color : matDef.tier >= 2 ? matDef.auraBase : baseTier.color;
    const label = recipe
      ? `${matDef.name} · ${recipe.auraName}`
      : matDef.tier >= 2
        ? `${matDef.name} Sheen`
        : baseTier.label;
    const glow = recipe ? Math.min(20, 8 + totalSp * 3 + matDef.tier) : matDef.tier >= 2 ? 6 + matDef.tier * 2 : baseTier.glow;
    return {
      tier,
      label,
      color,
      glow,
      materialId: matDef.id,
      materialColor: matDef.color,
      dominantSpirit: domSpId,
      totalSpiritLevels: totalSp,
    };
  }

  /** Milestone 3: Aggregate forged Weapon Material + 8-Spirit infusions + Armor DEF/HP/Elemental Resistances */
  function summarizeForgedEquipment(hero) {
    const w = (hero && hero.weapon) || {};
    const ar = (hero && hero.armor) || {
      name: 'Traveler Tunic',
      materialId: 'iron',
      baseDef: 2,
      temperBonusDef: 0,
      hpBonus: 0,
      forgeLevel: 0,
      spiritInfusions: emptySpirits(),
      resistances: emptyMana(),
    };
    const wMat = (Schemas.FORGE_MATERIALS && Schemas.FORGE_MATERIALS[w.materialId || 'iron']) || {
      id: 'iron', name: 'Iron', weaponAtkBonus: 0, critBonus: 0, stMultBonus: 0, color: '#9aa5b1',
    };
    const aMat = (Schemas.FORGE_MATERIALS && Schemas.FORGE_MATERIALS[ar.materialId || 'iron']) || {
      id: 'iron', name: 'Iron', armorDefBonus: 2, armorHpBonus: 0, color: '#9aa5b1',
    };

    let weaponAtkBonus = wMat.weaponAtkBonus || 0;
    let weaponCritBonus = wMat.critBonus || 0;
    let weaponStMult = 1 + (wMat.stMultBonus || 0);
    let weaponSpeedBonus = 0;

    const wSpirits = w.spiritInfusions || {};
    for (const spId of Schemas.MANA_SPIRITS || []) {
      const lv = wSpirits[spId] || 0;
      if (lv <= 0) continue;
      const rec = Schemas.SPIRIT_FORGE_RECIPES && Schemas.SPIRIT_FORGE_RECIPES[spId];
      if (!rec || !rec.weapon) continue;
      weaponAtkBonus += (rec.weapon.atk || 0) * lv;
      weaponCritBonus += (rec.weapon.crit || 0) * lv;
      weaponStMult += (rec.weapon.stMult || 0) * lv;
      weaponSpeedBonus += (rec.weapon.speed || 0) * lv;
    }

    let totalDef = (aMat.armorDefBonus || 2) + (ar.temperBonusDef || 0);
    const resistances = emptyMana();
    const aSpirits = ar.spiritInfusions || {};
    for (const spId of Schemas.MANA_SPIRITS || []) {
      const lv = aSpirits[spId] || 0;
      if (lv <= 0) continue;
      const rec = Schemas.SPIRIT_FORGE_RECIPES && Schemas.SPIRIT_FORGE_RECIPES[spId];
      if (!rec || !rec.armor) continue;
      if (rec.armor.resistAllPct) {
        for (const elId of Schemas.ELEMENTS) {
          resistances[elId] = Math.min(75, resistances[elId] + rec.armor.resistAllPct * lv);
        }
      }
      if (rec.armor.resistEl && rec.armor.resistPct) {
        resistances[rec.armor.resistEl] = Math.min(75, resistances[rec.armor.resistEl] + rec.armor.resistPct * lv);
      }
    }
    return {
      weaponMaterial: wMat,
      armor: ar,
      weaponAtkBonus,
      weaponCritBonus,
      weaponStMult,
      weaponSpeedBonus,
      totalDef,
      resistances,
    };
  }

  /** Milestone 3: Full 8-Spirit Blacksmithing & Equipment Forging (Weapons & Armor!) */
  function forgeEquipment(state, slot, materialId, spiritId) {
    if (slot !== 'weapon' && slot !== 'armor') return { ok: false, reason: 'Choose Weapon or Armor slot.' };
    const mat = Schemas.FORGE_MATERIALS && Schemas.FORGE_MATERIALS[materialId];
    if (!mat) return { ok: false, reason: 'Unknown forging material.' };
    const rec = spiritId ? Schemas.SPIRIT_FORGE_RECIPES && Schemas.SPIRIT_FORGE_RECIPES[spiritId] : null;
    if (spiritId && !rec) return { ok: false, reason: 'Unknown Mana Spirit.' };

    if (!state.forgeMaterials) state.forgeMaterials = { iron: 2, dior_wood: 1, mythril: 0, lorimar_iron: 0, dragonbone: 0 };
    if (!state.spiritEssences) state.spiritEssences = emptySpirits();
    if ((state.forgeMaterials[materialId] || 0) < 1) {
      return { ok: false, reason: `Need 1 ${mat.icon} ${mat.name} (buy at Pip's Bazaar or raid Secret Vaults!).` };
    }
    if (rec) {
      const hasSp = (state.spiritEssences[spiritId] || 0) >= 1;
      const hasEl = (state.essences && state.essences[rec.element] || 0) >= 1;
      if (!hasSp && !hasEl) {
        return { ok: false, reason: `Need 1 ${rec.icon} ${rec.name} Spirit Essence (or ${rec.element} Essence)!` };
      }
      if (hasSp) state.spiritEssences[spiritId] -= 1;
      else state.essences[rec.element] -= 1;
    }
    state.forgeMaterials[materialId] -= 1;

    if (slot === 'weapon') {
      const w = state.hero.weapon;
      const wc = Schemas.WEAPON_CLASSES[w.classId] || Schemas.WEAPON_CLASSES.sword;
      w.materialId = materialId;
      w.temperLevel = (w.temperLevel || 0) + 1;
      if (!w.spiritInfusions) w.spiritInfusions = emptySpirits();
      if (rec) {
        w.spiritInfusions[spiritId] = (w.spiritInfusions[spiritId] || 0) + 1;
        w.infusedElement = rec.element;
      }
      if (!Array.isArray(w.history)) w.history = [];
      w.history.push(`${mat.name}${rec ? ` + ${rec.name}` : ''}`);
      if (!w.customName) {
        w.name = rec ? `${mat.name} ${wc.name} [${rec.name}]` : `${mat.name} ${wc.name}`;
      }
      recordErrandProgress(state, { craft: 1 });
      const codexRes = ForgeCodex ? ForgeCodex.recordRecipeDiscovery(state, 'weapon', materialId, spiritId) : null;
      const aura = getWeaponBladeAura(w);
      state.diary.push(`⚒ Forged ${w.name} (${mat.name}${rec ? ` · ${rec.icon} ${rec.name}` : ''}) — Blade Aura: ${aura.label}!`);
      return { ok: true, slot: 'weapon', weapon: w, aura, codexRes, stats: getEffectiveHeroStats(state) };
    }

    // Armor Forging
    if (!state.hero.armor) {
      state.hero.armor = {
        name: 'Traveler Tunic', materialId: 'iron', baseDef: 2, temperBonusDef: 0, hpBonus: 0,
        forgeLevel: 0, spiritInfusions: emptySpirits(), resistances: emptyMana(), history: [],
      };
    }
    const ar = state.hero.armor;
    ar.materialId = materialId;
    ar.baseDef = mat.armorDefBonus || 2;
    ar.forgeLevel = (ar.forgeLevel || 0) + 1;
    if (!ar.spiritInfusions) ar.spiritInfusions = emptySpirits();
    let spiritHpTotal = 0;
    let spiritDefTotal = 0;
    if (rec) {
      ar.spiritInfusions[spiritId] = (ar.spiritInfusions[spiritId] || 0) + 1;
    }
    for (const spId of Schemas.MANA_SPIRITS || []) {
      const lv = ar.spiritInfusions[spId] || 0;
      const spRec = Schemas.SPIRIT_FORGE_RECIPES && Schemas.SPIRIT_FORGE_RECIPES[spId];
      if (lv > 0 && spRec && spRec.armor) {
        spiritHpTotal += (spRec.armor.hp || 0) * lv;
        spiritDefTotal += (spRec.armor.def || 0) * lv;
      }
    }
    ar.temperBonusDef = spiritDefTotal;
    ar.hpBonus = (mat.armorHpBonus || 0) + spiritHpTotal;
    ar.name = rec ? `${mat.name} Mail [${rec.name}]` : `${mat.name} Mail`;
    if (!Array.isArray(ar.history)) ar.history = [];
    ar.history.push(`${mat.name}${rec ? ` + ${rec.name}` : ''}`);
    const forgedSum = summarizeForgedEquipment(state.hero);
    ar.resistances = forgedSum.resistances;
    evaluateResonances(state);
    recordErrandProgress(state, { craft: 1 });
    const codexRes = ForgeCodex ? ForgeCodex.recordRecipeDiscovery(state, 'armor', materialId, spiritId) : null;
    state.diary.push(`🛡 Forged ${ar.name} (${forgedSum.totalDef} DEF, +${ar.hpBonus} HP)!`);
    return { ok: true, slot: 'armor', armor: ar, codexRes, stats: getEffectiveHeroStats(state) };
  }

  /** Milestone 3: Swap Equipable Ability into any of the 4 Ability Slots (auto-swaps duplicates) */
  function equipAbilitySlot(state, slotIdx, abilityId) {
    const idx = Number(slotIdx);
    if (idx < 0 || idx > 3) return { ok: false, reason: 'Invalid ability slot (0..3).' };
    const ab = Schemas.EQUIPABLE_ABILITIES && Schemas.EQUIPABLE_ABILITIES[abilityId];
    if (!ab) return { ok: false, reason: 'Unknown ability.' };
    if (!Array.isArray(state.hero.abilitySlots) || state.hero.abilitySlots.length !== 4) {
      state.hero.abilitySlots = ['lunge', 'backflip', 'guard', 'jump'];
    }
    const existingIdx = state.hero.abilitySlots.indexOf(abilityId);
    if (existingIdx >= 0 && existingIdx !== idx) {
      const prev = state.hero.abilitySlots[idx];
      state.hero.abilitySlots[idx] = abilityId;
      state.hero.abilitySlots[existingIdx] = prev;
    } else {
      state.hero.abilitySlots[idx] = abilityId;
    }
    if (!state.hero.abilityUses) state.hero.abilityUses = {};
    if (state.hero.abilityUses[abilityId] === undefined) state.hero.abilityUses[abilityId] = 0;
    return { ok: true, abilitySlots: state.hero.abilitySlots.slice(), ability: ab };
  }

  /** Milestone 3: Equip any unlocked ST (or null for Weapon Default) into 4-Slot ST Deck */
  function equipSTSlot(state, slotIdx, stId) {
    const idx = Number(slotIdx);
    if (idx < 0 || idx > 3) return { ok: false, reason: 'Invalid ST deck slot (0..3).' };
    if (stId !== null) {
      const stDef = Schemas.SPECIAL_TECHNIQUES && Schemas.SPECIAL_TECHNIQUES[stId];
      if (!stDef) return { ok: false, reason: 'Unknown Special Technique.' };
      if (stDef.unlockReq && !(state.hero.unlockedSTs || []).includes(stId)) {
        return { ok: false, reason: `Spark ${stDef.name} in combat first!` };
      }
    }
    if (!Array.isArray(state.hero.stSlots) || state.hero.stSlots.length !== 4) {
      state.hero.stSlots = [null, null, null, null];
    }
    state.hero.stSlots[idx] = stId;
    if ((state.hero.activeSTSlot || 0) === idx) {
      state.hero.activeSTId = stId;
    }
    return { ok: true, stSlots: state.hero.stSlots.slice(), slotIdx: idx, stId };
  }

  /** Milestone 3: Accessibility & Feel Toggles (Screen Shake Intensity & Reduced Flash) */
  function setFeelSettings(state, patch) {
    if (!state.feelSettings) state.feelSettings = { shakeIntensity: 'normal', reducedFlash: false };
    if (patch && ['off', 'low', 'normal'].includes(patch.shakeIntensity)) {
      state.feelSettings.shakeIntensity = patch.shakeIntensity;
    }
    if (patch && typeof patch.reducedFlash === 'boolean') {
      state.feelSettings.reducedFlash = patch.reducedFlash;
    }
    return { ...state.feelSettings };
  }

  function cycleWeaponClass(state) {
    const order = Object.keys(Schemas.WEAPON_CLASSES);
    const idx = order.indexOf(state.hero.weapon.classId);
    const nextId = order[(idx + 1) % order.length];
    switchWeaponClass(state, nextId);
    return Schemas.WEAPON_CLASSES[nextId];
  }

  function cycleInstrument(state) {
    const order = Object.keys(Schemas.INSTRUMENTS);
    const idx = order.indexOf(state.hero.activeInstrument);
    const nextId = order[(idx + 1) % order.length];
    selectInstrument(state, nextId);
    return Schemas.INSTRUMENTS[nextId];
  }

  function switchWeaponClass(state, classId) {
    const wc = Schemas.WEAPON_CLASSES[classId];
    if (!wc) return { ok: false, reason: 'Unknown weapon class.' };
    const w = state.hero.weapon;
    w.classId = classId;
    w.baseAtk = wc.baseAtk;
    const elTag = w.infusedElement ? `${Schemas.ELEMENT_META[w.infusedElement].label} ` : '';
    w.name = w.customName ? w.customName : w.temperLevel > 0 ? `${elTag}${wc.name} +${w.temperLevel}` : wc.name;
    return { ok: true, weapon: w };
  }

  function selectInstrument(state, instId) {
    if (!Schemas.INSTRUMENTS[instId]) return false;
    state.hero.activeInstrument = instId;
    return true;
  }

  function getHomeManaForgeBonus(state) {
    const homePos = state && state.placedArtifacts && state.placedArtifacts.mailbox;
    const homeTile = homePos && state.grid && state.grid[homePos.row] ? state.grid[homePos.row][homePos.col] : null;
    return TemperingMath.computeHomeManaForgeBonus(homeTile);
  }

  function previewMysticCardSlot(state, cardId) {
    if (!state || !state.hero || !state.hero.weapon) return null;
    const homeBonus = getHomeManaForgeBonus(state);
    return TemperingMath.previewMysticCardSlot(
      state.hero.weapon,
      cardId,
      Schemas.MYSTIC_CARDS,
      Schemas.FORGE_SYNERGIES,
      homeBonus.energyGainBonus
    );
  }

  function tuneInstrumentWithMaterial(state, instId) {
    if (!InstrumentMagic || typeof InstrumentMagic.tuneInstrumentWithMaterial !== 'function') {
      return { ok: false, reason: 'Instrument workshop unavailable.' };
    }
    const res = InstrumentMagic.tuneInstrumentWithMaterial(state, instId);
    if (res.ok) {
      const inst = Schemas.INSTRUMENTS && Schemas.INSTRUMENTS[instId];
      state.diary.push(`Forged & tuned ${inst ? inst.name : instId} to Rank ${res.rank} using ${res.recipe.label}!`);
    }
    return res;
  }

  function slotMysticCard(state, cardId, costGold = 25, opts = {}) {
    const card = Schemas.MYSTIC_CARDS[cardId];
    if (!card) return { ok: false, reason: 'Unknown Mystic Card.' };
    const homeBonus = getHomeManaForgeBonus(state);
    const discountedGold = Math.max(5, Math.round(costGold * (1 - homeBonus.goldDiscountPct / 100)));
    let costKind = 'gold';
    if (opts && opts.useSpiritCoin) {
      if ((state.spiritCoins || 0) < 1) return { ok: false, reason: `Need 1 Spirit Coin to temper ${card.name}.` };
      state.spiritCoins -= 1;
      costKind = 'spirit_coin';
    } else if (opts && opts.useMaterial && card.materialId) {
      if ((state.materials[card.materialId] || 0) < 1) {
        const mat = Schemas.MATERIALS[card.materialId];
        return { ok: false, reason: `Need 1 ${mat ? mat.name : card.materialId} to temper ${card.name}.` };
      }
      state.materials[card.materialId] -= 1;
      costKind = 'material';
    } else {
      if (state.gold < discountedGold) return { ok: false, reason: `Need ${discountedGold}g to slot ${card.name}.` };
      state.gold -= discountedGold;
    }
    const pushed = TemperingMath.pushMysticCard(state.hero.weapon.mysticCards || [], cardId, 3);
    const q = pushed.queue;
    const evicted = pushed.evicted;
    state.hero.weapon.mysticCards = q;
    const shouldShiftAffinity = Boolean(
      card.element &&
        (!state.hero.weapon.infusedElement ||
          state.hero.weapon.infusedElement === 'none' ||
          (opts && (opts.useSpiritCoin || opts.useMaterial || opts.shiftAffinity)))
    );
    if (shouldShiftAffinity) {
      state.hero.weapon.infusedElement = card.element;
    }
    const energyRes = TemperingMath.applyEssenceEnergyStep(state.hero.weapon, card, homeBonus.energyGainBonus);
    const activeSynsNow = getActiveForgeSynergies(q);
    const synergyCodexRes = ForgeCodex ? ForgeCodex.recordSynergyDiscoveries(state, activeSynsNow) : null;
    const cardSummary = summarizeCardBonuses(q, state.hero.weapon.infusedElement);
    const costTxt = costKind === 'spirit_coin' ? '1 Spirit Coin' : costKind === 'material' ? card.materialId : `${discountedGold}g`;
    state.diary.push(`Slotted ${card.name} (${costTxt}, +${energyRes.gain} Energy) into weapon tempering queue!`);
    if (energyRes.crossedThresholds.length > 0) {
      state.diary.push(`⚒ Essence Overcharge [${energyRes.crossedThresholds.join('/')}]! Permanent +${energyRes.bonusAdded.atk} ATK!`);
    }
    return {
      ok: true,
      card,
      evicted,
      queue: q,
      costKind,
      goldSpent: costKind === 'gold' ? discountedGold : 0,
      homeBonus,
      synergyCodexRes,
      energy: energyRes,
      infusedElement: state.hero.weapon.infusedElement,
      weaknessMult: cardSummary.weaknessMult,
    };
  }

  function canPlaceArtifact(state, artifactId, col, row) {
    if (col < 0 || col >= GRID_SIZE || row < 0 || row >= GRID_SIZE) return { ok: false, reason: 'Out of map bounds.' };
    if (!Schemas.ARTIFACTS[artifactId]) return { ok: false, reason: 'Unknown Artifact.' };
    if (!state.inventoryArtifacts.includes(artifactId)) return { ok: false, reason: 'Artifact not in satchel.' };
    if (state.placedArtifacts[artifactId]) return { ok: false, reason: 'Artifact already placed.' };
    if (state.grid[row][col].artifactId !== null) return { ok: false, reason: 'Tile already holds a Land.' };

    const placedCount = Object.keys(state.placedArtifacts).length;
    if (placedCount === 0) {
      if (artifactId !== 'mailbox') return { ok: false, reason: 'Place your Mailbox (Home) first to anchor the realm!' };
      return { ok: true, reason: 'Anchor Home anywhere on the 6×6 parchment.' };
    }
    const adj = getNeighbors(col, row).some((n) => state.grid[n.row][n.col].artifactId !== null);
    if (!adj) return { ok: false, reason: 'Place adjacent to an existing Land tile.' };
    return { ok: true, reason: 'Valid adjacent Land site.' };
  }

  function recalculateMana(state) {
    const spiritIds = Schemas.MANA_SPIRITS || ['wisp', 'shade', 'dryad', 'aura', 'sala', 'gnome', 'jinn', 'undine'];
    const spiritProfiles = Schemas.ARTIFACT_SPIRIT_PROFILES || {};
    for (let r = 0; r < GRID_SIZE; r++) {
      for (let c = 0; c < GRID_SIZE; c++) {
        state.grid[r][c].mana = emptyMana();
        state.grid[r][c].spirits = emptySpirits();
      }
    }
    for (const [artId, pos] of Object.entries(state.placedArtifacts)) {
      const art = Schemas.ARTIFACTS[artId];
      if (!art) continue;
      const spProf = spiritProfiles[artId] || { base: {}, radiation: {} };
      const selfTile = state.grid[pos.row][pos.col];
      for (const el of Schemas.ELEMENTS) {
        selfTile.mana[el] = Math.min(5, selfTile.mana[el] + (art.baseMana[el] || 0));
      }
      for (const sp of spiritIds) {
        selfTile.spirits[sp] = Math.min(5, selfTile.spirits[sp] + ((spProf.base && spProf.base[sp]) || 0));
      }
      for (const nb of getNeighbors(pos.col, pos.row)) {
        const nbTile = state.grid[nb.row][nb.col];
        for (const el of Schemas.ELEMENTS) {
          const rad = (art.radiation && art.radiation[el]) || 0;
          if (rad > 0) nbTile.mana[el] = Math.min(5, nbTile.mana[el] + rad);
        }
        for (const sp of spiritIds) {
          const sRad = (spProf.radiation && spProf.radiation[sp]) || 0;
          if (sRad > 0) nbTile.spirits[sp] = Math.min(5, nbTile.spirits[sp] + sRad);
        }
      }
    }
    // 8-Spirit Resonance Sanctuary: 40/40 Voice of the Mana Tree grants +1 Spirit Mana to Home & 4 neighbors!
    const homeHarmonyBonus = SpiritSanctuary && typeof SpiritSanctuary.getGrandHarmonyBonuses === 'function'
      ? (SpiritSanctuary.getGrandHarmonyBonuses(state).homeManaBonus || 0)
      : 0;
    if (homeHarmonyBonus > 0 && state.placedArtifacts && state.placedArtifacts.mailbox) {
      const hPos = state.placedArtifacts.mailbox;
      const hTargets = [state.grid[hPos.row][hPos.col]].concat(
        getNeighbors(hPos.col, hPos.row).map((nb) => state.grid[nb.row][nb.col])
      );
      for (const t of hTargets) {
        if (!t || !t.spirits) continue;
        for (const sp of spiritIds) {
          t.spirits[sp] = Math.min(5, (t.spirits[sp] || 0) + homeHarmonyBonus);
        }
      }
    }
    // Living 6x6 World Events: Active Elemental Ley-Line Surge amplifies its tile & 4 orthogonal neighbors!
    const activeSurge = WorldEvents && typeof WorldEvents.getActiveSurgeEffect === 'function'
      ? WorldEvents.getActiveSurgeEffect(state, Schemas)
      : null;
    if (activeSurge && state.placedArtifacts && state.placedArtifacts[activeSurge.artifactId]) {
      const sPos = state.placedArtifacts[activeSurge.artifactId];
      const sTile = state.grid[sPos.row][sPos.col];
      if (sTile && sTile.spirits && sTile.spirits[activeSurge.spiritId] !== undefined) {
        sTile.spirits[activeSurge.spiritId] = Math.min(5, sTile.spirits[activeSurge.spiritId] + (activeSurge.spiritManaBoost || 2));
      }
      if (sTile && sTile.mana && sTile.mana[activeSurge.element] !== undefined) {
        sTile.mana[activeSurge.element] = Math.min(5, sTile.mana[activeSurge.element] + (activeSurge.elementManaBoost || 1));
      }
      for (const nb of getNeighbors(sPos.col, sPos.row)) {
        const nbTile = state.grid[nb.row][nb.col];
        if (nbTile && nbTile.spirits && nbTile.spirits[activeSurge.spiritId] !== undefined) {
          nbTile.spirits[activeSurge.spiritId] = Math.min(5, nbTile.spirits[activeSurge.spiritId] + (activeSurge.spiritManaBoost || 2));
        }
        if (nbTile && nbTile.mana && nbTile.mana[activeSurge.element] !== undefined) {
          nbTile.mana[activeSurge.element] = Math.min(5, nbTile.mana[activeSurge.element] + (activeSurge.elementManaBoost || 1));
        }
      }
    }
    for (let r = 0; r < GRID_SIZE; r++) {
      for (let c = 0; c < GRID_SIZE; c++) {
        const tile = state.grid[r][c];
        const dist = getDistanceFromHome(state, c, r);
        tile.modifiers = WorldScaling.computeTileModifiers(tile.mana, tile.spirits, dist, Schemas.ELEMENTS, spiritIds);
        if (activeSurge && tile.artifactId === activeSurge.artifactId) {
          tile.modifiers.lootBonusPct = (tile.modifiers.lootBonusPct || 0) + (activeSurge.lootBonusPct || 40);
          tile.modifiers.leyLineSurge = activeSurge;
        }
      }
    }
  }

  function evaluateQuests(state) {
    const newlyUnlocked = [];
    for (const q of Schemas.QUESTS) {
      if (state.completedQuests.includes(q.id) || state.activeQuests.includes(q.id)) continue;
      const reqs = q.trigger.requiredArtifacts || [];
      if (reqs.every((id) => Boolean(state.placedArtifacts[id]))) {
        state.activeQuests.push(q.id);
        newlyUnlocked.push(q);
        state.diary.push(`Storybook Quest Awakened: "${q.title}" (${q.npcName})!`);
      }
    }
    return newlyUnlocked;
  }

  function placeArtifact(state, artifactId, col, row) {
    const check = canPlaceArtifact(state, artifactId, col, row);
    if (!check.ok) return { ok: false, reason: check.reason, unlockedQuests: [] };

    state.grid[row][col].artifactId = artifactId;
    if (Array.isArray(state.clearedLands) && state.clearedLands.includes(artifactId)) {
      state.grid[row][col].cleared = true;
    }
    state.placedArtifacts[artifactId] = { col, row };
    state.inventoryArtifacts = state.inventoryArtifacts.filter((id) => id !== artifactId);
    recalculateMana(state);
    const unlockedResonances = evaluateResonances(state);
    for (const r of unlockedResonances) {
      state.diary.push(`World Resonance Awakened: ${r.icon} ${r.name} (${r.desc})!`);
    }
    if (WorldEvents) {
      WorldEvents.finishArtifactRelocation(state, artifactId);
      const weSync = WorldEvents.syncWorldEvents(state, Schemas);
      if (weSync && weSync.changed) recalculateMana(state);
    }
    const unlockedQuests = evaluateQuests(state);
    const unlockedSecrets = evaluateSecretEncounters(state);
    const art = Schemas.ARTIFACTS[artifactId];
    state.diary.push(`Placed ${art.name} at (${col + 1},${row + 1}) -> ${art.landName} bloomed onto the map!`);
    return { ok: true, tile: state.grid[row][col], unlockedQuests, unlockedResonances, unlockedSecrets };
  }

  function getActiveQuestForLand(state, artifactId) {
    for (const qId of state.activeQuests) {
      const q = Schemas.QUESTS.find((item) => item.id === qId);
      if (q && q.targetArtifactId === artifactId) return q;
    }
    return null;
  }

  function completeEncounter(state, artifactId, battleLoot) {
    const pos = state.placedArtifacts[artifactId];
    if (pos) state.grid[pos.row][pos.col].cleared = true;
    addWeaponMasteryXp(state, state.hero.weapon.classId, 25);
    const surgeOutcome = WorldEvents && typeof WorldEvents.completeSurgeChannel === 'function'
      ? WorldEvents.completeSurgeChannel(state, artifactId, Schemas)
      : null;
    if (surgeOutcome && surgeOutcome.newlyUnlockedMilestones && surgeOutcome.newlyUnlockedMilestones.length > 0) {
      evaluateResonances(state);
    }
    advanceManaDay(state);
    if (state.orchard) {
      state.orchard.ripeness = Math.min(100, state.orchard.ripeness + 35);
      HomeWorkshops.ensureOrchardState(state.orchard);
    }
    const orchardGrowth = HomeWorkshops.advanceOrchardGrowth(state.orchard, 1);
    const seedKeys = Object.keys(HomeWorkshops.SEED_CATALOG);
    const droppedSeedId = seedKeys[(state.daysPassed || 0) % seedKeys.length];
    if (state.orchard && state.orchard.seeds) {
      state.orchard.seeds[droppedSeedId] = (state.orchard.seeds[droppedSeedId] || 0) + 1;
    }
    let bossEggDrop = false;
    let jumiShardsGained = 0;
    let finaleClearedNow = false;
    let superbossClearedNow = false;
    const artDef = Schemas.ARTIFACTS[artifactId];
    const tileTotalMana = (pos && state.grid[pos.row] && state.grid[pos.row][pos.col] && state.grid[pos.row][pos.col].modifiers && state.grid[pos.row][pos.col].modifiers.totalMana) || 0;
    if ((artDef?.landType === 'boss' || artDef?.landType === 'finale' || artDef?.landType === 'secret_boss') && state.corral) {
      state.corral.eggs += 1;
      bossEggDrop = true;
    }
    if (JumiWorkshop && (artDef?.landType === 'boss' || artDef?.landType === 'finale' || artDef?.landType === 'secret_boss' || tileTotalMana >= 8)) {
      jumiShardsGained = JumiWorkshop.awardJumiShards(state, 1, artDef ? artDef.landName : 'High-Mana Land');
    }
    if (artDef?.landType === 'finale') {
      state.finaleCleared = true;
      finaleClearedNow = true;
      state.diary.push('★ GRAND FINALE CLEAR! The Mana Tree blooms eternal across Fa\'Diel!');
    }
    if (artDef?.landType === 'secret_boss') {
      state.superbossCleared = true;
      superbossClearedNow = true;
      state.diary.push('🌟 TRUE MASTER! Vanquished Elazul\'s Shadow in the Jumi Starlight Core!');
    }

    const loot = battleLoot || { gold: 0, materials: {}, essences: {} };
    const goldMult = state.noFutureMode ? 2.0 : 1.0;
    const petBonuses = HomeWorkshops.summarizePetPersonalityBonuses(state.corral);
    const luckyMult = 1 + (petBonuses.lootBonusPct || 0) / 100;
    const wtMeta = DungeonExpeditions.getWorldTierMeta(state.worldTier || 1);
    const edMeta = DungeonExpeditions.getExpeditionDepthMeta(state.expeditionDepth || 'deep');
    const ngProfile = NewGamePlus.getDifficultyProfile(state.ngPlusMode || 'normal');
    const cycleMult = 1 + ((state.worldCycle || 1) - 1) * 0.50;
    const scFateBonuses = StoryChronicle && typeof StoryChronicle.getStoryChronicleBonuses === 'function'
      ? StoryChronicle.getStoryChronicleBonuses(state && state.storyChronicle)
      : { goldMult: 1, xpMult: 1 };
    const sagaRewardMult = wtMeta.rewardMult * edMeta.rewardMult * cycleMult * (state.ngPlusMode && state.ngPlusMode !== 'normal' ? ngProfile.goldMult : 1.0);
    state.gold += Math.round((loot.gold || 0) * goldMult * luckyMult * sagaRewardMult * (scFateBonuses.goldMult || 1.0));
    if (loot.spiritCoins) state.spiritCoins = (state.spiritCoins || 0) + loot.spiritCoins;
    const kitchenPreTick = HearthKitchen && typeof HearthKitchen.summarizeKitchenBonuses === 'function'
      ? HearthKitchen.summarizeKitchenBonuses(state)
      : { xpBonusPct: 0, guestBondXpPct: 0 };
    const feastXpMult = 1 + (kitchenPreTick.xpBonusPct || 0) / 100;
    const levelOutcome = addHeroXp(state, (loot.xp || 25) * (state.noFutureMode ? 1.5 : 1.0) * sagaRewardMult * feastXpMult * (scFateBonuses.xpMult || 1.0));
    for (const [mId, qty] of Object.entries(loot.materials || {})) {
      state.materials[mId] = (state.materials[mId] || 0) + qty;
    }
    for (const [eId, qty] of Object.entries(loot.essences || {})) {
      state.essences[eId] = (state.essences[eId] || 0) + qty + (state.noFutureMode ? 1 : 0);
    }
    if (!state.forgeMaterials) state.forgeMaterials = { iron: 2, dior_wood: 1, mythril: 0, lorimar_iron: 0, dragonbone: 0, obsidian: 0, alumina: 0, adamantite: 0 };
    for (const [fmId, qty] of Object.entries(loot.forgeMaterials || {})) {
      state.forgeMaterials[fmId] = (state.forgeMaterials[fmId] || 0) + qty;
    }
    // Frontier & Boss Lands also drop new LoM Forge Materials (Obsidian, Alumina, Adamantite)
    const tileDist = (pos && state.grid[pos.row] && state.grid[pos.row][pos.col] && state.grid[pos.row][pos.col].modifiers && state.grid[pos.row][pos.col].modifiers.distanceFromHome) || 0;
    if (artDef?.landType === 'finale' || artDef?.landType === 'secret_boss') {
      state.forgeMaterials.adamantite = (state.forgeMaterials.adamantite || 0) + 1;
    } else if (artDef?.landType === 'boss') {
      state.forgeMaterials.alumina = (state.forgeMaterials.alumina || 0) + 1;
    } else if (tileDist >= 2) {
      state.forgeMaterials.obsidian = (state.forgeMaterials.obsidian || 0) + 1;
    }
    if (!state.spiritEssences) state.spiritEssences = emptySpirits();
    for (const [spId, qty] of Object.entries(loot.spiritEssences || {})) {
      state.spiritEssences[spId] = (state.spiritEssences[spId] || 0) + qty;
    }

    const quest = getActiveQuestForLand(state, artifactId);
    let awardedArtifact = null;
    if (quest) {
      state.activeQuests = state.activeQuests.filter((id) => id !== quest.id);
      state.completedQuests.push(quest.id);
      state.gold += quest.rewards.gold || 0;
      for (const [mId, qty] of Object.entries(quest.rewards.materials || {})) {
        state.materials[mId] = (state.materials[mId] || 0) + qty;
      }
      for (const [eId, qty] of Object.entries(quest.rewards.essences || {})) {
        state.essences[eId] = (state.essences[eId] || 0) + qty;
      }
      if (
        quest.rewards.artifactId &&
        !state.placedArtifacts[quest.rewards.artifactId] &&
        !state.inventoryArtifacts.includes(quest.rewards.artifactId)
      ) {
        state.inventoryArtifacts.push(quest.rewards.artifactId);
        awardedArtifact = Schemas.ARTIFACTS[quest.rewards.artifactId];
      }
      state.diary.push(
        `Completed "${quest.title}"! ${awardedArtifact ? 'Earned Artifact: ' + awardedArtifact.name + '!' : 'Earned legendary spoils!'}`
      );
    }
    const newlyCompletedArcs = evaluateStoryArcs(state);
    const newlyUnlockedSecrets = evaluateSecretEncounters(state);
    const storyChronicleUpdate = StoryChronicle && typeof StoryChronicle.syncStoryChronicle === 'function'
      ? StoryChronicle.syncStoryChronicle(state, Schemas)
      : { newlyUnlockedChapters: [], newlyReadyChapters: [] };
    let newlyUnlockedGuests = [];
    let guestXpResult = null;
    if (StoryGuests) {
      StoryGuests.ensureGuestState(state);
      newlyUnlockedGuests = StoryGuests.unlockGuestsForCompletedQuests(state);
      for (const gDef of newlyUnlockedGuests) {
        state.diary.push(`Recruited Story Guest ${gDef.icon} ${gDef.name} (${gDef.roleLabel})! ${gDef.barkJoin}`);
      }
      if (state.storyGuests && state.storyGuests.activeGuestId) {
        const guestXpAmt = Math.round(30 * (1 + (kitchenPreTick.guestBondXpPct || 0) / 100));
        guestXpResult = StoryGuests.awardGuestBattleXp(state, state.storyGuests.activeGuestId, guestXpAmt);
        if (guestXpResult && guestXpResult.leveledUp) {
          state.diary.push(`${guestXpResult.guestName} bonded up to Guest Lv.${guestXpResult.level}!`);
        }
      }
    }
    const feastTick = HearthKitchen && typeof HearthKitchen.consumeFeastBattle === 'function'
      ? HearthKitchen.consumeFeastBattle(state)
      : { consumed: false, remaining: 0 };
    if (feastTick && feastTick.expired) evaluateResonances(state);
    return {
      questCompleted: quest,
      awardedArtifact,
      bossEggDrop,
      finaleCleared: finaleClearedNow,
      superbossCleared: superbossClearedNow,
      levelOutcome,
      orchardGrowth,
      droppedSeedId,
      newlyCompletedArcs,
      newlyUnlockedSecrets,
      storyChronicleUpdate,
      newlyUnlockedGuests,
      guestXpResult,
      surgeOutcome,
      jumiShardsGained,
      feastTick,
    };
  }

  /** Milestone 3 + Orchard Crossbreeding: Trent's Seed Orchard & Monster Corral Personality Raising wrappers */
  function plantOrchardSeed(state, plotIdx, seedId, secondSeedId) {
    const res = HomeWorkshops.plantSeed(state.orchard, plotIdx, seedId, secondSeedId);
    if (res.ok) {
      if (res.isHybrid && res.seed2 && res.expectedProduce) {
        state.diary.push(
          `Crossbred ${res.seed.icon} ${res.seed.name} + ${res.seed2.icon} ${res.seed2.name} in Plot ${plotIdx + 1} -> ${res.expectedProduce.icon} ${res.expectedProduce.name}!`
        );
      } else {
        state.diary.push(`Planted ${res.seed.icon} ${res.seed.name} in Orchard Plot ${plotIdx + 1}!`);
      }
    }
    return res;
  }

  function harvestOrchardPlot(state, plotIdx) {
    const res = HomeWorkshops.harvestPlot(state.orchard, plotIdx);
    if (res.ok) {
      if (res.isFirstDiscovery) {
        state.gold = (state.gold || 0) + (res.discoveryGold || 0);
        state.spiritCoins = (state.spiritCoins || 0) + (res.discoverySpiritCoins || 0);
      }
      if (res.deltaHp > 0 && state.hero) {
        state.hero.maxHp = (state.hero.maxHp || 100) + res.deltaHp;
        state.hero.hp = Math.min(state.hero.maxHp, (state.hero.hp || state.hero.maxHp) + res.deltaHp);
      }
      const discTag = res.isFirstDiscovery
        ? ` (NEW ALMANAC DISCOVERY! +${res.discoveryGold}g, +${res.discoverySpiritCoins} Spirit Coin!)`
        : '';
      state.diary.push(`Harvested ×${res.quantity} ${res.produceDef.icon} ${res.produceDef.name} from Plot ${plotIdx + 1}!${discTag}`);
      if (res.milestoneHit && Array.isArray(res.unlockedMilestones)) {
        for (const ms of res.unlockedMilestones) {
          state.diary.push(`📖 Orchard Almanac Milestone Unlocked: ${ms.label}!`);
        }
      }
    }
    return res;
  }

  function distillOrchardProduce(state, produceId) {
    if (!state.spiritEssences || typeof state.spiritEssences !== 'object') {
      state.spiritEssences = { wisp: 0, shade: 0, dryad: 0, aura: 0, sala: 0, gnome: 0, jinn: 0, undine: 0 };
    }
    const res = HomeWorkshops.distillProduceToEssences(state.orchard, state.spiritEssences, produceId);
    if (res.ok) {
      const names = res.spiritsGranted
        .map((sp) => (Schemas.MANA_SPIRIT_META[sp] ? `${Schemas.MANA_SPIRIT_META[sp].icon} ${Schemas.MANA_SPIRIT_META[sp].name}` : sp))
        .join(' + ');
      state.diary.push(`Distilled ${res.produceDef.icon} ${res.produceDef.name} into +1 ${names} Spirit Essences!`);
    }
    return res;
  }

  function feedProduceToPet(state, produceId) {
    const res = HomeWorkshops.feedProduceToPet(state.orchard, state.corral, produceId);
    if (res.ok) {
      const pName = (state.corral && state.corral.customPetName) || (Schemas.PET_SPECIES[state.corral.activeSpecies]?.name || 'Pet');
      state.diary.push(`Fed ${res.produceDef.icon} ${res.produceDef.name} to ${pName} (Personality: ${res.dominantTrait})!`);
    }
    return res;
  }

  function evaluateStoryArcs(state) {
    if (!Array.isArray(state.completedArcs)) state.completedArcs = [];
    const evalRes = StoryArcs.evaluateStoryArcs(state.completedQuests, state.completedArcs);
    state.completedArcs = evalRes.completedArcIds;
    for (const arc of evalRes.newlyCompletedArcs) {
      state.gold += arc.rewardGold || 0;
      if (arc.rewardSeed && state.orchard) {
        HomeWorkshops.ensureOrchardState(state.orchard);
        state.orchard.seeds[arc.rewardSeed] = (state.orchard.seeds[arc.rewardSeed] || 0) + 1;
      }
      state.diary.push(`${arc.finaleBanner} — ${arc.epilogue} (+${arc.rewardGold}g!)`);
    }
    return evalRes.newlyCompletedArcs;
  }

  function evaluateSecretEncounters(state) {
    if (!Array.isArray(state.unlockedSecretEncounters)) state.unlockedSecretEncounters = [];
    const res = StoryArcs.evaluateSecretEncounters(state);
    state.unlockedSecretEncounters = res.unlocked;
    for (const sec of res.newlyUnlocked) {
      state.gold += sec.rewardGold || 0;
      if (sec.rewardMaterial) {
        state.materials[sec.rewardMaterial] = (state.materials[sec.rewardMaterial] || 0) + 1;
      }
      state.diary.push(`Unlocked ${sec.icon} ${sec.title}! (+${sec.rewardGold}g & rare spoil!)`);
    }
    return res.newlyUnlocked;
  }

  function restAtHome(state) {
    state.hero.hp = state.hero.maxHp;
    advanceManaDay(state);
    if (ManaGreenhouse && typeof ManaGreenhouse.advanceGreenhouseGrowth === 'function') {
      ManaGreenhouse.advanceGreenhouseGrowth(state, 50);
    }
    return state.hero.hp;
  }

  function temperWeapon(state, materialId, essenceId) {
    const mat = Schemas.MATERIALS[materialId];
    const el = Schemas.ELEMENT_META[essenceId];
    if (!mat || !el) return { ok: false, reason: 'Invalid material or essence.' };
    if ((state.materials[materialId] || 0) < 1) return { ok: false, reason: `Need 1 ${mat.name}.` };
    if ((state.essences[essenceId] || 0) < 1) return { ok: false, reason: `Need 1 ${el.label} Essence.` };

    state.materials[materialId] -= 1;
    state.essences[essenceId] -= 1;
    const w = state.hero.weapon;
    const wc = Schemas.WEAPON_CLASSES[w.classId] || Schemas.WEAPON_CLASSES.sword;
    w.temperBonusAtk = (w.temperBonusAtk || 0) + mat.atkBonus;
    w.temperLevel += 1;
    w.infusedElement = essenceId;
    w.history.push(`${mat.name} + ${el.label}`);
    if (!w.customName) w.name = `${el.label} ${wc.name} +${w.temperLevel}`;
    if (!state.errandStats) state.errandStats = { kills: 0, combo: 0, craft: 0, spirits: 0 };
    state.errandStats.craft = (state.errandStats.craft || 0) + 1;
    state.diary.push(`Tempered ${w.name} using ${mat.name} & ${el.label} Essence!`);
    return { ok: true, weapon: w };
  }

  /** Milestone 4: Versioned Save Serialization (delegated to src/data/save_schema.js). */
  function serializeGameState(state) {
    return SaveSchema.serializeGameState(state, SAVE_SCHEMA_VERSION);
  }

  /** Milestone 4: Versioned Save Deserialization & Graceful Recovery (delegated to src/data/save_schema.js). */
  function deserializeGameState(raw, options) {
    return SaveSchema.deserializeGameState(
      raw,
      {
        Schemas,
        GRID_SIZE,
        SAVE_SCHEMA_VERSION,
        createInitialGameState,
        emptyMana,
        emptySpirits,
        recalculateMana,
        evaluateResonances,
        HomeWorkshops,
        InstrumentMagic,
        GolemWorkshop,
        StoryGuests,
        RingRingLand,
        ForgeCodex,
        DailyChallenges,
        WorldEvents,
        JumiWorkshop,
        HearthKitchen,
        ManaLabyrinth,
        WeaponAwakening,
        SpiritSanctuary,
        GrandAlmanac,
        GuildContracts,
        PetColosseum,
        HomeEstate,
        ArcanaGrimoire,
        SkyshipFleet,
        AlchemySatchel,
        VillageTheater,
        ConcertHall,
        StarForge,
        HallOfFame,
        FishingPier,
        BuildLoadouts,
        SeasonalFestivals,
        RunChronicles,
        ComboTrials,
        CompanionTactics,
        TreasureMuseum,
        HeroClasses,
        SpellGrimoire,
        BossSouls,
        ArmorSmithy,
        BossCrucible,
        BondParlor,
        ManaGreenhouse,
        AncientShrines,
        ManaCards,
        UlkanMines,
        GeoAcademy,
        NiccoloBazaar,
        WorldContinent,
        StoryChronicle,
      },
      options
    );
  }

  function syncContinentArtifacts(state) {
    if (!WorldContinent || typeof WorldContinent.syncContinentArtifacts !== 'function') {
      return { newlyManifested: [], newlyUnlockedRegions: [], unlockedQuests: [], unlockedResonances: [] };
    }
    return WorldContinent.syncContinentArtifacts(state, {
      Schemas,
      GRID_SIZE,
      recalculateMana,
      evaluateResonances,
      evaluateQuests,
      evaluateSecretEncounters,
      WorldEvents,
    });
  }

  function travelToWorldStage(state, stageId, fromDir) {
    if (!WorldContinent) return { ok: false, reason: 'WorldContinent unavailable.' };
    return WorldContinent.travelToStage(state, stageId, fromDir);
  }

  function fastTravelToWorldStage(state, stageId) {
    if (!WorldContinent) return { ok: false, reason: 'WorldContinent unavailable.' };
    return WorldContinent.fastTravelToStage(state, stageId);
  }

  function markTrailChestLooted(state, stageId) {
    if (!WorldContinent) return;
    WorldContinent.markTrailChestLooted(state, stageId);
  }

  function syncStoryChronicle(state) {
    if (!StoryChronicle || typeof StoryChronicle.syncStoryChronicle !== 'function') {
      return { newlyUnlockedChapters: [], newlyReadyChapters: [] };
    }
    return StoryChronicle.syncStoryChronicle(state, Schemas);
  }

  function getStoryProgressionSnapshot(state) {
    if (!StoryChronicle || typeof StoryChronicle.getStoryProgressionSnapshot !== 'function') return null;
    return StoryChronicle.getStoryProgressionSnapshot(state, Schemas);
  }

  function recordStoryChoice(state, chapterId, choiceId) {
    if (!StoryChronicle || typeof StoryChronicle.recordCutsceneChoice !== 'function') {
      return { ok: false, reason: 'StoryChronicle unavailable.' };
    }
    const res = StoryChronicle.recordCutsceneChoice(state, chapterId, choiceId);
    if (res.ok && res.choice && !res.alreadyChosen) {
      state.diary.push(`📜 Story Choice (${res.choice.fate}): ${res.choice.chronicleNote}`);
    }
    return res;
  }

  function claimStoryChapter(state, chapterId) {
    if (!StoryChronicle || typeof StoryChronicle.claimChapterMilestone !== 'function') {
      return { ok: false, reason: 'StoryChronicle unavailable.' };
    }
    const res = StoryChronicle.claimChapterMilestone(state, chapterId, Schemas);
    if (res.ok && res.chapter) {
      state.diary.push(`👑 Claimed Chapter ${res.chapter.roman}: ${res.chapter.title} (+${res.rewards.gold}g, ${res.rewards.blessing.label})!`);
    }
    return res;
  }

  function recordBossConfrontation(state, bossId) {
    if (!StoryChronicle || typeof StoryChronicle.recordBossConfrontation !== 'function') {
      return { ok: false, firstTime: false };
    }
    return StoryChronicle.recordBossConfrontation(state, bossId, Schemas);
  }

  function watchStorySkit(state, skitId, choiceId) {
    if (!StoryChronicle || typeof StoryChronicle.watchStorySkit !== 'function') {
      return { ok: false, reason: 'StoryChronicle unavailable.' };
    }
    const res = StoryChronicle.watchStorySkit(state, skitId, choiceId, { Schemas, StoryGuests });
    if (res.ok && !res.alreadyWatched && res.skit) {
      state.diary.push(`🔥 Hearth Skit "${res.skit.title}" (+${res.goldAwarded}g, +1 ${res.choice.fate} Fate)!`);
    }
    return res;
  }

  function recordClimaxSceneWatched(state, chapterId) {
    if (!StoryChronicle || typeof StoryChronicle.recordClimaxSceneWatched !== 'function') return false;
    return StoryChronicle.recordClimaxSceneWatched(state, chapterId);
  }

  function recordEndingWatched(state) {
    if (!StoryChronicle || typeof StoryChronicle.recordEndingWatched !== 'function') return false;
    return StoryChronicle.recordEndingWatched(state);
  }

  function buildSagaRoadmapSvg(state) {
    if (!StoryChronicle || typeof StoryChronicle.buildSagaRoadmapSvg !== 'function') return '';
    return StoryChronicle.buildSagaRoadmapSvg(state, Schemas);
  }

  function getStoryCompass(state) {
    if (!StoryChronicle || typeof StoryChronicle.getStoryCompass !== 'function') return null;
    return StoryChronicle.getStoryCompass(state, Schemas, WorldContinent);
  }

  function getContinentProgress(state) {
    if (!WorldContinent) return null;
    return WorldContinent.summarizeContinentProgress(state, { Schemas });
  }

  function completeComboTrial(state, trialId, clearTimeSec) {
    if (!ComboTrials || typeof ComboTrials.completeTrial !== 'function') {
      return { ok: false, reason: 'Combo Trials module unavailable.' };
    }
    return ComboTrials.completeTrial(state, trialId, clearTimeSec);
  }

  function summarizeComboTrials(state) {
    if (!ComboTrials || typeof ComboTrials.summarizeComboTrials !== 'function') {
      return { cleared: 0, total: 12, pct: 0, totalClears: 0, bonuses: { atkBonus: 0, stMultBonus: 0 } };
    }
    return ComboTrials.summarizeComboTrials(state);
  }

  function setCompanionActionGrid(state, aggression, approach) {
    if (!CompanionTactics || typeof CompanionTactics.setActionGridCoord !== 'function') {
      return { ok: false, reason: 'Companion Tactics module unavailable.' };
    }
    return CompanionTactics.setActionGridCoord(state, aggression, approach);
  }

  function toggleCompanionGambit(state, gambitId) {
    if (!CompanionTactics || typeof CompanionTactics.toggleGambit !== 'function') {
      return { ok: false, reason: 'Companion Tactics module unavailable.' };
    }
    return CompanionTactics.toggleGambit(state, gambitId);
  }

  function reorderCompanionGambit(state, gambitId, delta) {
    if (!CompanionTactics || typeof CompanionTactics.reorderGambit !== 'function') {
      return { ok: false, reason: 'Companion Tactics module unavailable.' };
    }
    return CompanionTactics.reorderGambit(state, gambitId, delta);
  }

  function applyCompanionTacticalPreset(state, presetId) {
    if (!CompanionTactics || typeof CompanionTactics.applyTacticalPreset !== 'function') {
      return { ok: false, reason: 'Companion Tactics module unavailable.' };
    }
    return CompanionTactics.applyTacticalPreset(state, presetId);
  }

  function summarizeCompanionTactics(state) {
    if (!CompanionTactics || typeof CompanionTactics.summarizeCompanionTactics !== 'function') {
      return { tactics: { aggression: 0, approach: 0, activeGambits: [] }, profile: null, preset: null };
    }
    return CompanionTactics.summarizeCompanionTactics(state);
  }

  function _getMuseumDeps() {
    return { Schemas, StarForge, FishingPier, ArcanaGrimoire, PetColosseum, SeasonalFestivals };
  }

  function summarizeTreasureMuseum(state) {
    if (!TreasureMuseum || typeof TreasureMuseum.summarizeTreasureMuseum !== 'function') return null;
    return TreasureMuseum.summarizeTreasureMuseum(state, _getMuseumDeps());
  }

  function toggleMuseumFeaturedExhibit(state, exhibitId) {
    if (!TreasureMuseum || typeof TreasureMuseum.toggleFeaturedExhibit !== 'function') {
      return { ok: false, reason: 'Artifact Museum unavailable.' };
    }
    return TreasureMuseum.toggleFeaturedExhibit(state, exhibitId, _getMuseumDeps());
  }

  function claimMuseumVisitorStipend(state) {
    if (!TreasureMuseum || typeof TreasureMuseum.claimVisitorStipend !== 'function') {
      return { ok: false, reason: 'Artifact Museum unavailable.' };
    }
    return TreasureMuseum.claimVisitorStipend(state, _getMuseumDeps());
  }

  function summarizeHeroClasses(state) {
    if (!HeroClasses || typeof HeroClasses.summarizeHeroClasses !== 'function') return null;
    return HeroClasses.summarizeHeroClasses(state, { LandMake: { getAvailableStarPoints } });
  }

  function unlockHeroClass(state, classId, payWith = 'auto') {
    if (!HeroClasses || typeof HeroClasses.unlockHeroClass !== 'function') {
      return { ok: false, reason: 'Hero Class Sanctuary unavailable.' };
    }
    return HeroClasses.unlockHeroClass(state, classId, payWith, { LandMake: { getAvailableStarPoints } });
  }

  function equipHeroClass(state, classId) {
    if (!HeroClasses || typeof HeroClasses.equipHeroClass !== 'function') {
      return { ok: false, reason: 'Hero Class Sanctuary unavailable.' };
    }
    return HeroClasses.equipHeroClass(state, classId);
  }

  function equipClassChainAbility(state, slotIdx, chainId) {
    if (!HeroClasses || typeof HeroClasses.equipChainAbility !== 'function') {
      return { ok: false, reason: 'Hero Class Sanctuary unavailable.' };
    }
    return HeroClasses.equipChainAbility(state, slotIdx, chainId);
  }

  function recordClassBattleXp(state, amount = 25) {
    if (!HeroClasses || typeof HeroClasses.recordClassBattleXp !== 'function') return null;
    return HeroClasses.recordClassBattleXp(state, amount);
  }

  function summarizeSpellGrimoire(state) {
    if (!SpellGrimoire || typeof SpellGrimoire.summarizeSpellGrimoire !== 'function') return null;
    return SpellGrimoire.summarizeSpellGrimoire(state);
  }

  function upgradeOrUnlockSpell(state, spellId, payWith = 'auto') {
    if (!SpellGrimoire || typeof SpellGrimoire.upgradeOrUnlockSpell !== 'function') {
      return { ok: false, reason: 'Spellweaving Grimoire unavailable.' };
    }
    return SpellGrimoire.upgradeOrUnlockSpell(state, spellId, payWith);
  }

  function bindSpellSlot(state, slotIdx, spellId) {
    if (!SpellGrimoire || typeof SpellGrimoire.bindSpellSlot !== 'function') {
      return { ok: false, reason: 'Spellweaving Grimoire unavailable.' };
    }
    return SpellGrimoire.bindSpellSlot(state, slotIdx, spellId);
  }

  function summarizeBossSouls(state) {
    if (!BossSouls || typeof BossSouls.summarizeBossSouls !== 'function') return null;
    return BossSouls.summarizeBossSouls(state);
  }

  function equipBossSoul(state, slotType, bossId) {
    if (!BossSouls || typeof BossSouls.equipBossSoul !== 'function') {
      return { ok: false, reason: 'Boss Soul Echoes module unavailable.' };
    }
    return BossSouls.equipBossSoul(state, slotType, bossId);
  }

  function synthesizeBossSoulRank(state, bossId, payWith = 'auto') {
    if (!BossSouls || typeof BossSouls.synthesizeSoulRank !== 'function') {
      return { ok: false, reason: 'Boss Soul Echoes module unavailable.' };
    }
    return BossSouls.synthesizeSoulRank(state, bossId, payWith);
  }

  function syncBossSoulsFromBestiary(state) {
    if (!BossSouls || typeof BossSouls.syncBossSoulsFromBestiary !== 'function') return null;
    return BossSouls.syncBossSoulsFromBestiary(state);
  }

  function summarizeArmorSmithy(state) {
    if (!ArmorSmithy || typeof ArmorSmithy.summarizeArmorSmithy !== 'function') return null;
    return ArmorSmithy.summarizeArmorSmithy(state);
  }

  function forgeOrRefineArmorPiece(state, pieceId, payWith = 'auto') {
    if (!ArmorSmithy || typeof ArmorSmithy.forgeOrRefineArmorPiece !== 'function') {
      return { ok: false, reason: 'Armor & Mantle Smithy unavailable.' };
    }
    return ArmorSmithy.forgeOrRefineArmorPiece(state, pieceId, payWith);
  }

  function equipArmorPiece(state, slot, pieceId) {
    if (!ArmorSmithy || typeof ArmorSmithy.equipArmorPiece !== 'function') {
      return { ok: false, reason: 'Armor & Mantle Smithy unavailable.' };
    }
    return ArmorSmithy.equipArmorPiece(state, slot, pieceId);
  }

  function equipFullArmorSet(state, setId) {
    if (!ArmorSmithy || typeof ArmorSmithy.equipFullArmorSet !== 'function') {
      return { ok: false, reason: 'Armor & Mantle Smithy unavailable.' };
    }
    return ArmorSmithy.equipFullArmorSet(state, setId);
  }

  function summarizeBossCrucible(state) {
    if (!BossCrucible || typeof BossCrucible.summarizeBossCrucible !== 'function') return null;
    return BossCrucible.summarizeBossCrucible(state);
  }

  function buildCrucibleEncounter(state, matchId) {
    if (!BossCrucible || typeof BossCrucible.buildCrucibleEncounter !== 'function') {
      return { ok: false, reason: 'Boss Crucible unavailable.' };
    }
    return BossCrucible.buildCrucibleEncounter(state, matchId);
  }

  function completeBossCrucible(state, matchId, elapsedSec, killsMap) {
    if (!BossCrucible || typeof BossCrucible.recordCrucibleClear !== 'function') {
      return { ok: false, reason: 'Boss Crucible unavailable.' };
    }
    recordBestiaryKills(state, killsMap);
    return BossCrucible.recordCrucibleClear(state, matchId, elapsedSec);
  }

  function summarizeBondParlor(state) {
    if (!BondParlor || typeof BondParlor.summarizeBondParlor !== 'function') return null;
    return BondParlor.summarizeBondParlor(state, { StoryGuests });
  }

  function completeGuestHeartToHeart(state, guestId, choiceId) {
    if (!BondParlor || typeof BondParlor.completeHeartToHeart !== 'function') {
      return { ok: false, reason: 'Bond Parlor unavailable.' };
    }
    return BondParlor.completeHeartToHeart(state, guestId, choiceId);
  }

  function summarizeManaGreenhouse(state) {
    if (!ManaGreenhouse || typeof ManaGreenhouse.summarizeManaGreenhouse !== 'function') return null;
    return ManaGreenhouse.summarizeManaGreenhouse(state);
  }

  function plantGreenhousePlot(state, idx, seedId) {
    if (!ManaGreenhouse || typeof ManaGreenhouse.plantPlot !== 'function') {
      return { ok: false, reason: 'Mana Greenhouse unavailable.' };
    }
    return ManaGreenhouse.plantPlot(state, idx, seedId);
  }

  function waterGreenhousePlot(state, idx, spiritId) {
    if (!ManaGreenhouse || typeof ManaGreenhouse.waterPlot !== 'function') {
      return { ok: false, reason: 'Mana Greenhouse unavailable.' };
    }
    return ManaGreenhouse.waterPlot(state, idx, spiritId);
  }

  function waterAllGreenhousePlots(state, spiritId) {
    if (!ManaGreenhouse || typeof ManaGreenhouse.waterAllPlots !== 'function') {
      return { ok: false, reason: 'Mana Greenhouse unavailable.' };
    }
    return ManaGreenhouse.waterAllPlots(state, spiritId);
  }

  function harvestGreenhousePlot(state, idx) {
    if (!ManaGreenhouse || typeof ManaGreenhouse.harvestPlot !== 'function') {
      return { ok: false, reason: 'Mana Greenhouse unavailable.' };
    }
    return ManaGreenhouse.harvestPlot(state, idx);
  }

  function harvestAllGreenhouseRipe(state) {
    if (!ManaGreenhouse || typeof ManaGreenhouse.harvestAllRipe !== 'function') {
      return { ok: false, reason: 'Mana Greenhouse unavailable.' };
    }
    return ManaGreenhouse.harvestAllRipe(state);
  }

  function distillBotanicalDew(state, hybridId) {
    if (!ManaGreenhouse || typeof ManaGreenhouse.distillBotanicalDew !== 'function') {
      return { ok: false, reason: 'Mana Greenhouse unavailable.' };
    }
    return ManaGreenhouse.distillBotanicalDew(state, hybridId);
  }

  function advanceGreenhouseGrowth(state, deltaPct = 50) {
    if (!ManaGreenhouse || typeof ManaGreenhouse.advanceGreenhouseGrowth !== 'function') return 0;
    return ManaGreenhouse.advanceGreenhouseGrowth(state, deltaPct);
  }

  function consumeGreenhouseDewBattle(state) {
    if (!ManaGreenhouse || typeof ManaGreenhouse.consumeDewBattle !== 'function') return null;
    return ManaGreenhouse.consumeDewBattle(state);
  }

  function summarizeAncientShrines(state) {
    if (!AncientShrines || typeof AncientShrines.summarizeAncientShrines !== 'function') return null;
    return AncientShrines.summarizeAncientShrines(state);
  }

  function awakenAncientShrine(state, shrineId, choiceId) {
    if (!AncientShrines || typeof AncientShrines.awakenShrine !== 'function') {
      return { ok: false, reason: 'Ancient Shrines unavailable.' };
    }
    return AncientShrines.awakenShrine(state, shrineId, choiceId);
  }

  function equipAncientShrineSeal(state, shrineId) {
    if (!AncientShrines || typeof AncientShrines.equipShrineSeal !== 'function') {
      return { ok: false, reason: 'Ancient Shrines unavailable.' };
    }
    return AncientShrines.equipShrineSeal(state, shrineId);
  }

  function summarizeManaCards(state) {
    if (!ManaCards || typeof ManaCards.summarizeManaCards !== 'function') return null;
    return ManaCards.summarizeManaCards(state);
  }

  function setManaCardDeckSlot(state, slotIdx, cardId) {
    if (!ManaCards || typeof ManaCards.setDeckSlot !== 'function') {
      return { ok: false, reason: 'Cards of Mana unavailable.' };
    }
    return ManaCards.setDeckSlot(state, slotIdx, cardId);
  }

  function buyManaCardBooster(state) {
    if (!ManaCards || typeof ManaCards.buyCardBoosterPack !== 'function') {
      return { ok: false, reason: 'Cards of Mana unavailable.' };
    }
    return ManaCards.buyCardBoosterPack(state);
  }

  function recordManaCardDuel(state, match) {
    if (!ManaCards || typeof ManaCards.recordDuelOutcome !== 'function') {
      return { ok: false, reason: 'Cards of Mana unavailable.' };
    }
    return ManaCards.recordDuelOutcome(state, match);
  }

  function summarizeUlkanMines(state) {
    if (!UlkanMines || typeof UlkanMines.summarizeUlkanMines !== 'function') return null;
    return UlkanMines.summarizeUlkanMines(state);
  }

  function startUlkanDig(state, depthId, seedOverride) {
    if (!UlkanMines || typeof UlkanMines.createDigExpedition !== 'function') {
      return { ok: false, reason: 'Ulkan Mines unavailable.' };
    }
    return UlkanMines.createDigExpedition(state, depthId, seedOverride);
  }

  function settleUlkanDig(state, expedition) {
    if (!UlkanMines || typeof UlkanMines.settleExpedition !== 'function') {
      return { ok: false, reason: 'Ulkan Mines unavailable.' };
    }
    return UlkanMines.settleExpedition(state, expedition);
  }

  function craftUlkanAspectGem(state, gemId) {
    if (!UlkanMines || typeof UlkanMines.craftAspectGem !== 'function') {
      return { ok: false, reason: 'Ulkan Mines unavailable.' };
    }
    return UlkanMines.craftAspectGem(state, gemId);
  }

  function equipUlkanAspectGem(state, gemId) {
    if (!UlkanMines || typeof UlkanMines.equipAspectGem !== 'function') {
      return { ok: false, reason: 'Ulkan Mines unavailable.' };
    }
    return UlkanMines.equipAspectGem(state, gemId);
  }

  function summarizeGeoAcademy(state) {
    if (!GeoAcademy || typeof GeoAcademy.summarizeGeoAcademy !== 'function') return null;
    return GeoAcademy.summarizeGeoAcademy(state);
  }

  function startGeoThesis(state, thesisId) {
    if (!GeoAcademy || typeof GeoAcademy.startThesisCircuit !== 'function') {
      return { ok: false, reason: 'Geo Academy unavailable.' };
    }
    return GeoAcademy.startThesisCircuit(state, thesisId);
  }

  function startGeoPractice(state, tierId, seedOverride) {
    if (!GeoAcademy || typeof GeoAcademy.startPracticeCircuit !== 'function') {
      return { ok: false, reason: 'Geo Academy unavailable.' };
    }
    return GeoAcademy.startPracticeCircuit(state, tierId, seedOverride);
  }

  function settleGeoCircuit(state, circuit) {
    if (!GeoAcademy || typeof GeoAcademy.settleCircuit !== 'function') {
      return { ok: false, reason: 'Geo Academy unavailable.' };
    }
    return GeoAcademy.settleCircuit(state, circuit);
  }

  function equipGeoSigil(state, sigilId) {
    if (!GeoAcademy || typeof GeoAcademy.equipArcaneSigil !== 'function') {
      return { ok: false, reason: 'Geo Academy unavailable.' };
    }
    return GeoAcademy.equipArcaneSigil(state, sigilId);
  }

  function upgradeGeoSigil(state, sigilId) {
    if (!GeoAcademy || typeof GeoAcademy.upgradeArcaneSigil !== 'function') {
      return { ok: false, reason: 'Geo Academy unavailable.' };
    }
    return GeoAcademy.upgradeArcaneSigil(state, sigilId);
  }

  function summarizeBazaar(state) {
    if (!NiccoloBazaar || typeof NiccoloBazaar.summarizeBazaar !== 'function') return null;
    return NiccoloBazaar.summarizeBazaar(state);
  }

  function travelBazaarPost(state, postId) {
    if (!NiccoloBazaar || typeof NiccoloBazaar.travelToTradePost !== 'function') {
      return { ok: false, reason: "Niccolo's Bazaar unavailable." };
    }
    return NiccoloBazaar.travelToTradePost(state, postId);
  }

  function buyBazaarGood(state, goodId, qty) {
    if (!NiccoloBazaar || typeof NiccoloBazaar.buyTradeGood !== 'function') {
      return { ok: false, reason: "Niccolo's Bazaar unavailable." };
    }
    return NiccoloBazaar.buyTradeGood(state, goodId, qty);
  }

  function sellBazaarGood(state, goodId, qty) {
    if (!NiccoloBazaar || typeof NiccoloBazaar.sellTradeGood !== 'function') {
      return { ok: false, reason: "Niccolo's Bazaar unavailable." };
    }
    return NiccoloBazaar.sellTradeGood(state, goodId, qty);
  }

  function startBazaarHaggle(state, lotId, seed) {
    if (!NiccoloBazaar || typeof NiccoloBazaar.startHaggleSession !== 'function') {
      return { ok: false, reason: "Niccolo's Bazaar unavailable." };
    }
    return NiccoloBazaar.startHaggleSession(state, lotId, seed);
  }

  function doBazaarHaggle(state, session, action) {
    if (!NiccoloBazaar || typeof NiccoloBazaar.performHaggleAction !== 'function') {
      return { ok: false, reason: "Niccolo's Bazaar unavailable." };
    }
    return NiccoloBazaar.performHaggleAction(state, session, action);
  }

  function acquireBazaarSignet(state, signetId) {
    if (!NiccoloBazaar || typeof NiccoloBazaar.acquireOrUpgradeSignet !== 'function') {
      return { ok: false, reason: "Niccolo's Bazaar unavailable." };
    }
    return NiccoloBazaar.acquireOrUpgradeSignet(state, signetId);
  }

  function equipBazaarSignet(state, signetId) {
    if (!NiccoloBazaar || typeof NiccoloBazaar.equipMerchantSignet !== 'function') {
      return { ok: false, reason: "Niccolo's Bazaar unavailable." };
    }
    return NiccoloBazaar.equipMerchantSignet(state, signetId);
  }

  function serializeState(state) {
    return serializeGameState(state);
  }

  function deserializeState(jsonStr) {
    const res = deserializeGameState(jsonStr);
    return res.ok ? res.state : null;
  }

  /** Step 15: Preview Land-Make Resonances & Mana Radiation before placing an Artifact */
  function previewArtifactPlacement(state, artifactId, col, row) {
    const check = canPlaceArtifact(state, artifactId, col, row);
    if (!check.ok) return { ok: false, reason: check.reason, resonances: [], radiationSummary: '' };
    const art = Schemas.ARTIFACTS[artifactId];
    if (!art) return { ok: false, reason: 'Unknown artifact.', resonances: [], radiationSummary: '' };

    const neighborArtIds = new Set(
      getNeighbors(col, row)
        .map((nb) => state.grid[nb.row][nb.col].artifactId)
        .filter(Boolean)
    );
    const resonances = [];
    for (const res of Schemas.WORLD_RESONANCES) {
      if ((state.activeResonances || []).includes(res.id)) continue;
      const connectsAsAnchor = res.anchor === artifactId && res.partners.some((p) => neighborArtIds.has(p));
      const connectsAsPartner = res.partners.includes(artifactId) && neighborArtIds.has(res.anchor);
      if (connectsAsAnchor || connectsAsPartner) {
        resonances.push(res);
      }
    }
    const radPairs = Object.entries(art.radiation || {}).map(([elId, amt]) => {
      const m = Schemas.ELEMENT_META[elId];
      return `${m.icon}+${amt} ${m.label}`;
    });
    const projectedMana = Object.values(art.baseMana || {}).reduce((a, b) => a + b, 0) +
      ((state.grid[row][col].modifiers && state.grid[row][col].modifiers.totalMana) || 0);
    return {
      ok: true,
      artifact: art,
      resonances,
      radiationSummary: radPairs.join(' · '),
      distanceScaling: WorldScaling.previewDistanceScaling(state.placedArtifacts, col, row, projectedMana),
    };
  }

  /** Step 15: Tell Lil' Sprout ("Li'l Cactus") about a completed episode for a custom poem + reward! */
  function tellCactusTale(state) {
    if (!Array.isArray(state.cactusTalesTold)) state.cactusTalesTold = [];
    const untoldId = (state.completedQuests || []).find((qId) => !state.cactusTalesTold.includes(qId));
    if (!untoldId) {
      const count = state.cactusTalesTold.length;
      const total = Object.keys(Schemas.CACTUS_POEMS || {}).length;
      return {
        ok: false,
        count,
        total,
        reason:
          count === 0
            ? 'Clear a Land Quest first, then return to share the tale with Lil\' Sprout!'
            : `Lil' Sprout already penned all ${count} of your cleared tales! Clear another Land Episode to inspire a new Leaf!`,
      };
    }
    const poem = (Schemas.CACTUS_POEMS && Schemas.CACTUS_POEMS[untoldId]) || {
      title: `Leaf #${state.cactusTalesTold.length + 1}`,
      lines: 'Hero swung a shiny sword across the painted hill!\nLil\' Sprout cheered so hard my flowerpot stood still!',
    };
    state.cactusTalesTold.push(untoldId);
    state.gold += 20;
    state.orchard.produce += 1;
    state.diary.push(`🌵 ${poem.title}: "${poem.lines.replace('\n', ' ')}" (+20g & +1 Fruit)`);
    return {
      ok: true,
      questId: untoldId,
      poem,
      count: state.cactusTalesTold.length,
      total: Object.keys(Schemas.CACTUS_POEMS || {}).length,
    };
  }

  /** Step 17: Reshape Your Realm — Lift a placed Land back into your Satchel (30g) to optimize World Resonances! */
  function relocateArtifact(state, artifactId) {
    if (artifactId === 'mailbox') return { ok: false, reason: 'Home Treehouse is rooted forever as your realm anchor!' };
    const pos = state.placedArtifacts && state.placedArtifacts[artifactId];
    if (!pos) return { ok: false, reason: 'That Land is not currently placed on the map.' };
    if (state.gold < 30) return { ok: false, reason: 'Need 30g for a Cartographer Relocation Scroll!' };

    const tile = state.grid[pos.row][pos.col];
    if (!Array.isArray(state.clearedLands)) state.clearedLands = [];
    if (tile.cleared && !state.clearedLands.includes(artifactId)) {
      state.clearedLands.push(artifactId);
    }
    state.gold -= 30;
    if (WorldEvents && typeof WorldEvents.markArtifactRelocating === 'function') {
      WorldEvents.markArtifactRelocating(state, artifactId);
    }
    tile.artifactId = null;
    tile.cleared = false;
    delete state.placedArtifacts[artifactId];
    if (!state.inventoryArtifacts.includes(artifactId)) {
      state.inventoryArtifacts.unshift(artifactId);
    }
    recalculateMana(state);
    evaluateResonances(state);
    const art = Schemas.ARTIFACTS[artifactId];
    state.diary.push(`🗺 Reshaped realm: lifted ${art.name} (${art.landName}) back into Satchel (-30g).`);
    return { ok: true, artifact: art };
  }

  /** Step 17: Exact coordinate pairs of every active adjacent World Resonance for SVG Ley-Line rendering */
  function getActiveResonancePairs(state) {
    const pairs = [];
    const placed = state.placedArtifacts || {};
    for (const res of Schemas.WORLD_RESONANCES) {
      const aPos = placed[res.anchor];
      if (!aPos) continue;
      for (const pId of res.partners) {
        const pPos = placed[pId];
        if (!pPos) continue;
        if (Math.abs(aPos.col - pPos.col) + Math.abs(aPos.row - pPos.row) === 1) {
          pairs.push({ res, from: aPos, to: pPos });
        }
      }
    }
    return pairs;
  }

  /** Step 17: Surplus Elemental Essence Alchemy Bench at Home */
  function brewEssenceAlchemy(state, recipeId) {
    if (recipeId === 'elixir_fruit') {
      if ((state.essences.water || 0) < 1 || (state.essences.earth || 0) < 1) {
        return { ok: false, reason: 'Need 1 Water + 1 Earth Essence to brew Mana Fruit Elixir!' };
      }
      state.essences.water -= 1;
      state.essences.earth -= 1;
      state.orchard.produce = (state.orchard.produce || 0) + 2;
      state.hero.hp = Math.min(state.hero.maxHp, state.hero.hp + 20);
      recordErrandProgress(state, { craft: 1 });
      state.diary.push('🧪 Brewed Dew & Moss Elixir: +2 Orchard Produce & +20 HP!');
      return { ok: true, label: '🧪 Dew & Moss Elixir (+2 Produce & +20 HP)' };
    }
    if (recipeId === 'spirit_charm') {
      if ((state.essences.fire || 0) < 1 || (state.essences.wind || 0) < 1) {
        return { ok: false, reason: 'Need 1 Fire + 1 Wind Essence to forge a Spirit Coin!' };
      }
      state.essences.fire -= 1;
      state.essences.wind -= 1;
      state.spiritCoins = (state.spiritCoins || 0) + 1;
      recordErrandProgress(state, { craft: 1 });
      state.diary.push('✨ Synthesized Ember & Gale Charm: +1 Spirit Coin!');
      return { ok: true, label: '✨ Ember & Gale Charm (+1 Spirit Coin!)' };
    }
    return { ok: false, reason: 'Unknown alchemy recipe.' };
  }

  /** Step 19: 1-Click Smart Loadout Optimizer — equips highest-Mastery/ATK Weapon Class & strongest owned Relic */
  function optimizeHeroLoadout(state) {
    let bestWcId = state.hero.weapon.classId;
    let bestScore = -1;
    for (const wc of Object.values(Schemas.WEAPON_CLASSES)) {
      const mLv = getWeaponMasteryLevel(state, wc.id);
      const score = wc.baseAtk + (mLv - 1) * 2 + (wc.ranged ? 1 : 0);
      if (score > bestScore) {
        bestScore = score;
        bestWcId = wc.id;
      }
    }
    switchWeaponClass(state, bestWcId);
    const owned = state.unlockedRelics || [];
    if (owned.length > 0) {
      let bestRelic = owned[0];
      let bestRScore = -1;
      for (const rId of owned) {
        const r = Schemas.RELICS[rId];
        if (!r) continue;
        const rs = (r.atkBonus || 0) * 3 + (r.hpRegen || 0) * 5 + (r.lootBonus || 0) * 0.25 + ((r.stMult || 1) - 1) * 20;
        if (rs > bestRScore) {
          bestRScore = rs;
          bestRelic = rId;
        }
      }
      state.hero.relicId = bestRelic;
    }
    const eff = getEffectiveHeroStats(state);
    return {
      ok: true,
      weaponClass: eff.weaponClass,
      relic: eff.relic,
      totalAtk: eff.totalAtk,
    };
  }

  /** Step 23: Hero Mana Constellation Skill Tree + Overflow Starlight Exchanges (1 ★ per Hero Level!) */
  function getAvailableStarPoints(state) {
    const total = (state.hero && state.hero.level) || 1;
    const maxTreePoints = (Schemas.CONSTELLATION_STARS || []).reduce((acc, s) => acc + (s.maxRank || 3), 0);
    const treeSpent = Object.values(state.constellation || {}).reduce((acc, v) => acc + (v || 0), 0);
    const otherSpent = Math.max(0, Number(state.starlightSpentOther || 0));
    const spent = treeSpent + otherSpent;
    const treeMaxed = maxTreePoints > 0 && treeSpent >= maxTreePoints;
    return { total, spent, treeSpent, otherSpent, maxTreePoints, treeMaxed, available: Math.max(0, total - spent) };
  }

  function summarizeConstellation(state) {
    const c = state.constellation || {};
    const asc = (state.starlightAscension && typeof state.starlightAscension === 'object')
      ? state.starlightAscension
      : { might: 0, vitality: 0, fortune: 0 };
    const ascMight = Math.max(0, Number(asc.might || 0));
    const ascVitality = Math.max(0, Number(asc.vitality || 0));
    const ascFortune = Math.max(0, Number(asc.fortune || 0));
    let atkBonus = ascMight * 2;
    let critBonus = ascFortune * 0.01;
    let treeHpBonus = 0;
    const ascensionHpBonus = ascVitality * 15;
    let parryBonus = 0;
    let instBonus = ascMight * 2;
    let stMult = 1.0;
    let allyAtkMult = 1.0;
    let lootBonus = ascFortune * 5;
    let odSecBonus = 0;
    for (const star of Schemas.CONSTELLATION_STARS || []) {
      const rank = c[star.id] || 0;
      if (rank <= 0) continue;
      if (star.atkPerRank) atkBonus += star.atkPerRank * rank;
      if (star.critPerRank) critBonus += star.critPerRank * rank;
      if (star.hpPerRank) treeHpBonus += star.hpPerRank * rank;
      if (star.parryPerRank) parryBonus += star.parryPerRank * rank;
      if (star.instPerRank) instBonus += star.instPerRank * rank;
      if (star.stPerRank) stMult += star.stPerRank * rank;
      if (star.allyPerRank) allyAtkMult += star.allyPerRank * rank;
      if (star.lootPerRank) lootBonus += star.lootPerRank * rank;
      if (star.odSecPerRank) odSecBonus += star.odSecPerRank * rank;
    }
    return {
      atkBonus,
      critBonus,
      hpBonus: treeHpBonus + ascensionHpBonus,
      treeHpBonus,
      ascensionHpBonus,
      parryBonus,
      instBonus,
      stMult,
      allyAtkMult,
      lootBonus,
      odSecBonus,
      ascension: { might: ascMight, vitality: ascVitality, fortune: ascFortune },
    };
  }

  function allocateConstellationStar(state, starId) {
    const star = (Schemas.CONSTELLATION_STARS || []).find((s) => s.id === starId);
    if (!star) return { ok: false, reason: 'Unknown Constellation star.' };
    if (!state.constellation) state.constellation = {};
    const cur = state.constellation[starId] || 0;
    if (cur >= star.maxRank) return { ok: false, reason: `${star.name} is already MAX Rank (${star.maxRank}/${star.maxRank})!` };
    const pts = getAvailableStarPoints(state);
    if (pts.available < 1) return { ok: false, reason: 'No Starlight Points available! Level up in battle to earn more.' };
    state.constellation[starId] = cur + 1;
    if (star.hpPerRank) {
      state.hero.maxHp += star.hpPerRank;
      state.hero.hp += star.hpPerRank;
    }
    state.diary.push(`🌌 Awakened Constellation Star: ${star.icon} ${star.name} Rank ${cur + 1}/${star.maxRank}!`);
    return { ok: true, star, rank: cur + 1 };
  }

  function spendStarlightExchange(state, exchangeId) {
    const ex = (Schemas.STARLIGHT_EXCHANGES || []).find((e) => e.id === exchangeId);
    if (!ex) return { ok: false, reason: 'Unknown Starlight Exchange.' };
    const cost = Math.max(1, Number(ex.cost || 1));
    const pts = getAvailableStarPoints(state);
    if (pts.available < cost) {
      return { ok: false, reason: `Need ${cost} ★ Starlight Point${cost > 1 ? 's' : ''} (${pts.available} available).` };
    }
    if (!state.starlightAscension || typeof state.starlightAscension !== 'object') {
      state.starlightAscension = { might: 0, vitality: 0, fortune: 0 };
    }
    state.starlightSpentOther = Math.max(0, Number(state.starlightSpentOther || 0)) + cost;

    let rewardText = '';
    if (ex.id === 'astral_might') {
      state.starlightAscension.might = (state.starlightAscension.might || 0) + 1;
      rewardText = `Astral Might Lv.${state.starlightAscension.might} (+2 ATK & +2 Music Power)`;
    } else if (ex.id === 'astral_vitality') {
      state.starlightAscension.vitality = (state.starlightAscension.vitality || 0) + 1;
      if (state.hero) {
        state.hero.maxHp += 15;
        state.hero.hp = Math.min(state.hero.maxHp, (state.hero.hp || 0) + 15);
      }
      rewardText = `Astral Vitality Lv.${state.starlightAscension.vitality} (+15 Max HP)`;
    } else if (ex.id === 'astral_fortune') {
      state.starlightAscension.fortune = (state.starlightAscension.fortune || 0) + 1;
      rewardText = `Astral Fortune Lv.${state.starlightAscension.fortune} (+5% Loot & +1% Crit)`;
    } else if (ex.id === 'exchange_spirit_coins') {
      state.spiritCoins = (state.spiritCoins || 0) + 3;
      rewardText = '+3 ✨ Spirit Coins';
    } else if (ex.id === 'exchange_gold_vault') {
      state.gold = (state.gold || 0) + 250;
      rewardText = '+250g 💰 Lucre';
    } else if (ex.id === 'exchange_jumi_shards') {
      if (!state.jumiWorkshop && JumiWorkshop && JumiWorkshop.createDefaultJumiState) {
        state.jumiWorkshop = JumiWorkshop.createDefaultJumiState();
      }
      if (!state.jumiWorkshop) state.jumiWorkshop = { shards: 0, totalShardsFound: 0 };
      state.jumiWorkshop.shards = (state.jumiWorkshop.shards || 0) + 3;
      state.jumiWorkshop.totalShardsFound = (state.jumiWorkshop.totalShardsFound || 0) + 3;
      rewardText = '+3 💎 Jumi Prism Shards';
    } else if (ex.id === 'exchange_astral_petals') {
      if (!state.manaLabyrinth && ManaLabyrinth && ManaLabyrinth.createDefaultLabyrinthState) {
        state.manaLabyrinth = ManaLabyrinth.createDefaultLabyrinthState();
      }
      if (!state.manaLabyrinth) state.manaLabyrinth = { astralPetals: 0, totalPetalsEarned: 0 };
      state.manaLabyrinth.astralPetals = (state.manaLabyrinth.astralPetals || 0) + 25;
      state.manaLabyrinth.totalPetalsEarned = (state.manaLabyrinth.totalPetalsEarned || 0) + 25;
      rewardText = '+25 🌸 Labyrinth Astral Petals';
    } else if (ex.id === 'exchange_kitchen_orchard') {
      if (!state.hearthKitchen && HearthKitchen && HearthKitchen.createDefaultKitchenState) {
        state.hearthKitchen = HearthKitchen.createDefaultKitchenState();
      }
      if (!state.hearthKitchen) state.hearthKitchen = { pantrySpices: 0 };
      state.hearthKitchen.pantrySpices = (state.hearthKitchen.pantrySpices || 0) + 4;
      if (state.orchard) {
        state.orchard.produce = (state.orchard.produce || 0) + 2;
        state.orchard.ripeness = Math.min(100, (state.orchard.ripeness || 0) + 25);
        if (state.orchard.produceBag && typeof state.orchard.produceBag === 'object') {
          const bagKeys = Object.keys(state.orchard.produceBag);
          if (bagKeys.length > 0) {
            const k1 = bagKeys[(state.starlightSpentOther) % bagKeys.length];
            const k2 = bagKeys[(state.starlightSpentOther + 3) % bagKeys.length];
            state.orchard.produceBag[k1] = (state.orchard.produceBag[k1] || 0) + 1;
            state.orchard.produceBag[k2] = (state.orchard.produceBag[k2] || 0) + 1;
          }
        }
      }
      rewardText = '+4 🍲 Pantry Spices, +2 Produce & +25% Orchard Growth';
    } else if (ex.id === 'exchange_forge_bundle') {
      if (!state.forgeMaterials) state.forgeMaterials = {};
      if (!state.materials) state.materials = {};
      if (!state.spiritEssences) state.spiritEssences = {};
      state.forgeMaterials.mythril = (state.forgeMaterials.mythril || 0) + 1;
      state.forgeMaterials.dragonbone = (state.forgeMaterials.dragonbone || 0) + 1;
      state.materials.star_quartz = (state.materials.star_quartz || 0) + 1;
      state.materials.astral_gem = (state.materials.astral_gem || 0) + 1;
      for (const sp of Schemas.MANA_SPIRITS || ['wisp', 'shade', 'dryad', 'aura', 'sala', 'gnome', 'jinn', 'undine']) {
        state.spiritEssences[sp] = (state.spiritEssences[sp] || 0) + 1;
      }
      rewardText = '+1 Mythril, Dragonbone, Star Quartz, Astral Gem & +1 of all 8 Spirit Essences';
    }

    if (Array.isArray(state.diary)) {
      state.diary.push(`🌌 Starlight Transmutation (-${cost} ★): ${ex.icon} ${rewardText}!`);
    }
    return {
      ok: true,
      exchange: ex,
      cost,
      rewardText,
      remaining: getAvailableStarPoints(state).available,
    };
  }

  function respecConstellation(state) {
    const oldCon = summarizeConstellation(state);
    if (oldCon.treeHpBonus > 0) {
      state.hero.maxHp = Math.max(80, state.hero.maxHp - oldCon.treeHpBonus);
      state.hero.hp = Math.min(state.hero.hp, state.hero.maxHp);
    }
    state.constellation = {};
    return { ok: true, points: getAvailableStarPoints(state).available };
  }

  /** Step 24: Toggle optional Risk-Reward Storybook Challenge Seals */
  function toggleChallengeSeal(state, sealId) {
    const seal = (Schemas.CHALLENGE_SEALS || []).find((s) => s.id === sealId);
    if (!seal) return { ok: false, reason: 'Unknown Challenge Seal.' };
    if (!Array.isArray(state.challengeSeals)) state.challengeSeals = [];
    const idx = state.challengeSeals.indexOf(sealId);
    let enabled = false;
    if (idx >= 0) {
      state.challengeSeals.splice(idx, 1);
    } else {
      state.challengeSeals.push(sealId);
      enabled = true;
    }
    return { ok: true, seal, enabled, count: state.challengeSeals.length };
  }

  function summarizeChallengeSeals(state) {
    const active = Array.isArray(state.challengeSeals) ? state.challengeSeals : [];
    let goldBonusPct = 0;
    let xpBonusPct = 0;
    for (const id of active) {
      const s = (Schemas.CHALLENGE_SEALS || []).find((x) => x.id === id);
      if (s) {
        goldBonusPct += s.goldBonusPct || 0;
        xpBonusPct += s.xpBonusPct || 0;
      }
    }
    return { active, count: active.length, goldBonusPct, xpBonusPct };
  }

  /** Step 27: Bestiary Mastery Scholar Bounties (5 kills regular / 1 kill Boss -> +40g & permanent +1 ATK!) */
  function claimBestiaryBounty(state, enemyId) {
    const def = Schemas.ENEMIES && Schemas.ENEMIES[enemyId];
    if (!def || def.isDummy) return { ok: false, reason: 'Invalid Bestiary entry.' };
    if (!Array.isArray(state.claimedBestiary)) state.claimedBestiary = [];
    if (state.claimedBestiary.includes(enemyId)) return { ok: false, reason: 'Scholar Bounty already claimed!' };
    const req = def.isBoss ? 1 : 5;
    const kills = (state.bestiary && state.bestiary[enemyId]) || 0;
    if (kills < req) return { ok: false, reason: `Defeat ${req - kills} more ${def.name} (${kills}/${req}) to master!` };
    state.claimedBestiary.push(enemyId);
    state.gold += 40;
    state.diary.push(`📘 Mastered Bestiary Entry: ${def.name} (+40g & permanent +1 ATK)!`);
    return { ok: true, enemy: def, totalMastered: state.claimedBestiary.length };
  }

  /** Step 28: Claim Free Mana Holy Day Town Festival Gift Box (once per Mana Holy Day cycle!) */
  function claimFestivalGift(state) {
    const day = getManaDay(state);
    if (day.id !== 'mana_holy') {
      return { ok: false, reason: `Next Town Festival is on ✨ Mana Holy Day (Today: ${day.icon} ${day.name}). Rest by the Hearth to advance days!` };
    }
    const cycleStamp = state.daysPassed || 0;
    if (state.lastFestivalDay === cycleStamp) {
      return { ok: false, reason: 'You already opened today\'s Mana Holy Festival Gift Box!' };
    }
    state.lastFestivalDay = cycleStamp;
    const bonusEl = Schemas.ELEMENTS[cycleStamp % Schemas.ELEMENTS.length];
    state.gold += 35;
    state.orchard.produce = (state.orchard.produce || 0) + 1;
    state.essences[bonusEl] = (state.essences[bonusEl] || 0) + 1;
    const em = Schemas.ELEMENT_META[bonusEl];
    state.diary.push(`🎉 Celebrated Mana Holy Festival at Home: +35g, +1 Fruit & +1 ${em.label} Essence!`);
    return { ok: true, elementMeta: em };
  }

  /** Step 29: Save & 1-Click Apply Custom Hero Loadout Presets (Slot A / Slot B) */
  function saveLoadoutPreset(state, slotId) {
    if (slotId !== 'A' && slotId !== 'B') return { ok: false, reason: 'Invalid Loadout Slot.' };
    if (!state.loadoutPresets) state.loadoutPresets = { A: null, B: null };
    const wc = Schemas.WEAPON_CLASSES[state.hero.weapon.classId] || Schemas.WEAPON_CLASSES.sword;
    const preset = {
      weaponClassId: wc.id,
      instrumentId: state.hero.activeInstrument || 'harp',
      relicId: state.hero.relicId || null,
      petSpecies: (state.corral && state.corral.activeSpecies) || 'rabite',
      golemLogic: (state.golem && state.golem.logic) || 'striker',
      jumiSockets: JumiWorkshop && typeof JumiWorkshop.snapshotSockets === 'function' ? JumiWorkshop.snapshotSockets(state) : null,
      awakeningPaths: WeaponAwakening && typeof WeaponAwakening.snapshotActivePaths === 'function' ? WeaponAwakening.snapshotActivePaths(state) : null,
      label: `${wc.icon} ${wc.name.split(' ')[0]}`,
    };
    state.loadoutPresets[slotId] = preset;
    return { ok: true, slotId, preset };
  }

  function applyLoadoutPreset(state, slotId) {
    if (slotId !== 'A' && slotId !== 'B') return { ok: false, reason: 'Invalid Loadout Slot.' };
    const preset = state.loadoutPresets && state.loadoutPresets[slotId];
    if (!preset) return { ok: false, reason: `Loadout ${slotId} is empty — click Save ${slotId} first!` };
    if (Schemas.WEAPON_CLASSES[preset.weaponClassId]) {
      switchWeaponClass(state, preset.weaponClassId);
    }
    if (Schemas.INSTRUMENTS[preset.instrumentId]) {
      selectInstrument(state, preset.instrumentId);
    }
    if (preset.relicId && (state.unlockedRelics || []).includes(preset.relicId)) {
      state.hero.relicId = preset.relicId;
    } else if (!preset.relicId) {
      state.hero.relicId = null;
    }
    if (state.corral && preset.petSpecies && (state.corral.unlockedSpecies || []).includes(preset.petSpecies)) {
      state.corral.activeSpecies = preset.petSpecies;
    }
    if (state.golem && preset.golemLogic && Schemas.GOLEM_LOGIC[preset.golemLogic]) {
      state.golem.logic = preset.golemLogic;
    }
    if (preset.jumiSockets && JumiWorkshop && typeof JumiWorkshop.restoreSockets === 'function') {
      JumiWorkshop.restoreSockets(state, preset.jumiSockets);
      evaluateResonances(state);
    }
    if (preset.awakeningPaths && WeaponAwakening && typeof WeaponAwakening.restoreActivePaths === 'function') {
      WeaponAwakening.restoreActivePaths(state, preset.awakeningPaths);
      evaluateResonances(state);
    }
    return { ok: true, slotId, preset, stats: getEffectiveHeroStats(state) };
  }

  function setActiveStoryGuest(state, guestId) {
    if (!StoryGuests) return { ok: false, reason: 'Story Guests unavailable.' };
    const res = StoryGuests.setActiveGuest(state, guestId);
    if (res.ok && res.guest) {
      state.diary.push(`Invited ${res.guest.icon} ${res.guest.name} to travel alongside your party!`);
    }
    return res;
  }

  function getStoryGuestProfile(state) {
    if (!StoryGuests || !state) return null;
    const gState = StoryGuests.ensureGuestState(state);
    if (!gState.activeGuestId) return null;
    return StoryGuests.getGuestCombatProfile(gState.activeGuestId, gState.bondXp[gState.activeGuestId] || 0);
  }

  function getActiveGuestAura(state) {
    if (!StoryGuests || !state) return null;
    return StoryGuests.getActiveGuestAura(state);
  }

  function giftStoryGuest(state, guestId, produceId) {
    if (!StoryGuests) return { ok: false, reason: 'Story Guests unavailable.' };
    if (HomeWorkshops && typeof HomeWorkshops.ensureHomeWorkshopsState === 'function') {
      HomeWorkshops.ensureHomeWorkshopsState(state);
    }
    const res = StoryGuests.giftProduceToGuest(state, guestId, produceId);
    if (res.ok) {
      if (res.leveledUp) {
        state.diary.push(`💛 Bond deepened with ${res.guestName} — reached Bond Lv.${res.level} (${res.aura.auraName} Tier ${res.aura.tier})!`);
      } else if (res.isFavorite) {
        state.diary.push(`🎁 Gifted ${res.guestName} their favorite Orchard harvest (+${res.xpGained} Bond XP)!`);
      }
    }
    return res;
  }

  const api = {
    GRID_SIZE,
    StoryGuests,
    setActiveStoryGuest,
    getStoryGuestProfile,
    getActiveGuestAura,
    giftStoryGuest,
    createInitialGameState,
    getNeighbors,
    getDistanceFromHome,
    getManaDay,
    advanceManaDay,
    harvestOrchard,
    plantOrchardSeed,
    harvestOrchardPlot,
    distillOrchardProduce,
    feedProduceToPet,
    evaluateStoryArcs,
    evaluateSecretEncounters,
    feedPet,
    hatchOrSwapPet,
    evolvePet,
    renamePet,
    startNewGamePlus,
    isNewGamePlusUnlocked,
    tuneInstrument,
    placeGolemLogicBlock,
    applyGolemPreset,
    setActiveAllyMode,
    buildOrUpgradeGolem,
    cycleGolemLogic,
    renameGolem,
    getActiveForgeSynergies,
    buyShopItem,
    summarizeCardBonuses,
    summarizeResonances,
    summarizeSpiritBlessings,
    getAvailableStarPoints,
    summarizeConstellation,
    allocateConstellationStar,
    spendStarlightExchange,
    respecConstellation,
    toggleChallengeSeal,
    summarizeChallengeSeals,
    claimSpiritBlessing,
    getWeaponMasteryLevel,
    addWeaponMasteryXp,
    cycleExpeditionDepth,
    cycleWorldTier,
    startNextWorldCycle,
    getXpForNextLevel,
    addHeroXp,
    cycleHeroOutfit,
    renameHero,
    renameWeapon,
    recordErrandProgress,
    recordCombatFeats,
    getWeaponAuraTier,
    claimErrand,
    claimAllReadyErrands,
    summarizeEndlessSpire,
    recordEndlessProgress,
    summarizeDailyChallenges,
    recordDailyProgress,
    claimDailyContract,
    claimDailyFullClearChest,
    rerollDailyContract,
    recordDailySpireResult,
    syncWorldEvents,
    summarizeWorldEvents,
    getWorldEventsForArtifact,
    getActiveSurgeEffect,
    purchaseCaravanItem,
    buildRiftEncounter,
    buildCaravanDefenseEncounter,
    completeRiftEncounter,
    completeCaravanDefense,
    summarizeJumiWorkshop,
    getJumiBonuses,
    awardJumiShards,
    cutJumiGem,
    polishJumiGem,
    fuseJumiGems,
    socketJumiGem,
    summarizeHearthKitchen,
    getKitchenBonuses,
    cookKitchenRecipe,
    cookKitchenExperimental,
    serveKitchenBento,
    consumeFeastBattle,
    summarizeManaLabyrinth,
    startLabyrinthRun,
    enterLabyrinthNode,
    resolveLabyrinthEvent,
    completeLabyrinthCombatNode,
    retreatLabyrinthRun,
    failLabyrinthRun,
    upgradeLabyrinthMastery,
    summarizeWeaponAwakening,
    getWeaponAwakeningProfile,
    unlockWeaponAwakeningNode,
    setWeaponAwakeningPath,
    respecWeaponAwakening,
    summarizeSpiritSanctuary,
    resolveSanctuaryHarmony,
    weaveSanctuarySpiritCoin,
    offerSanctuaryTribute,
    setSanctuaryPatron,
    summarizeGrandAlmanac,
    claimGrandCrownTier,
    summarizeGuildHall,
    buildGuildContractEncounter,
    completeGuildContract,
    buyGuildQuartermasterItem,
    summarizePetColosseum,
    incubateCorralEgg,
    setActivePetSpecies,
    evolveCorralSpecies,
    startPetColosseumCup,
    stepPetColosseumTurn,
    quickResolvePetColosseumCup,
    buyPetColosseumPrize,
    summarizeHomeEstate,
    craftEstateFurnishing,
    placeEstateFurnishing,
    claimEstateHospitality,
    summarizeArcanaGrimoire,
    awakenArcanaCard,
    fuseMajorArcanaCard,
    upgradeArcanaCard,
    equipArcanaBlessing,
    summarizeSkyshipFleet,
    unlockSkyshipVessel,
    setActiveSkyshipVessel,
    upgradeSkyshipSystem,
    startSkyshipVoyage,
    chooseSkyshipAction,
    quickSailSkyship,
    summarizeAlchemySatchel,
    brewAlchemyElixir,
    equipAlchemyElixir,
    awakenHeroRelic,
    summarizeVillageTheater,
    chatVillageVisitor,
    fulfillVillageFavor,
    setVillageBlessing,
    summarizeConcertHall,
    setConcertMotifStep,
    setConcertMotifInstrument,
    applyConcertPresetMotif,
    performConcertRecital,
    setConcertEncore,
    summarizeStarForge,
    forgeStarWeapon,
    infuseStarWeapon,
    toggleStarWeaponEquip,
    summarizeHallOfFame,
    recordHallOfFameBattle,
    equipHallOfFameTitle,
    buildCustomSandboxEncounter,
    summarizeFishingPier,
    castFishingLine,
    sellCaughtFish,
    filletCaughtFish,
    setFeaturedAquariumFish,
    summarizeBuildLoadouts,
    saveMasterBuildProfile,
    applyMasterBuildProfile,
    renameMasterBuildProfile,
    clearMasterBuildProfile,
    applyMasterAutoArchetype,
    summarizeSeasonalFestivals,
    celebrateSeasonalFestival,
    shiftFestivalSeason,
    buySeasonalStall,
    consumeFestivalBattle,
    recordRunChronicle,
    summarizeRunChronicles,
    clearRunChronicles,
    exportMapBlueprint,
    applyMapBlueprintEntries,
    applyMapBlueprintCode,
    evaluateResonances,
    getActiveResonancePairs,
    evaluateAchievements,
    toggleNoFutureMode,
    toggleCoopMode,
    craftOrEquipRelic,
    recordBestiaryKills,
    claimBestiaryBounty,
    claimFestivalGift,
    saveLoadoutPreset,
    applyLoadoutPreset,
    completeBossRush,
    ensureBossRematchRecords,
    summarizeBossRematch,
    createBossRematchEncounter,
    completeBossRematch,
    completeComboTrial,
    summarizeComboTrials,
    setCompanionActionGrid,
    toggleCompanionGambit,
    reorderCompanionGambit,
    applyCompanionTacticalPreset,
    summarizeCompanionTactics,
    summarizeTreasureMuseum,
    toggleMuseumFeaturedExhibit,
    claimMuseumVisitorStipend,
    summarizeHeroClasses,
    unlockHeroClass,
    equipHeroClass,
    equipClassChainAbility,
    recordClassBattleXp,
    summarizeSpellGrimoire,
    upgradeOrUnlockSpell,
    bindSpellSlot,
    summarizeBossSouls,
    equipBossSoul,
    synthesizeBossSoulRank,
    syncBossSoulsFromBestiary,
    summarizeArmorSmithy,
    forgeOrRefineArmorPiece,
    equipArmorPiece,
    equipFullArmorSet,
    summarizeBossCrucible,
    buildCrucibleEncounter,
    completeBossCrucible,
    summarizeBondParlor,
    completeGuestHeartToHeart,
    summarizeManaGreenhouse,
    plantGreenhousePlot,
    waterGreenhousePlot,
    waterAllGreenhousePlots,
    harvestGreenhousePlot,
    harvestAllGreenhouseRipe,
    distillBotanicalDew,
    advanceGreenhouseGrowth,
    consumeGreenhouseDewBattle,
    summarizeAncientShrines,
    awakenAncientShrine,
    equipAncientShrineSeal,
    summarizeManaCards,
    setManaCardDeckSlot,
    buyManaCardBooster,
    recordManaCardDuel,
    summarizeUlkanMines,
    startUlkanDig,
    settleUlkanDig,
    craftUlkanAspectGem,
    equipUlkanAspectGem,
    summarizeGeoAcademy,
    startGeoThesis,
    startGeoPractice,
    settleGeoCircuit,
    equipGeoSigil,
    upgradeGeoSigil,
    summarizeBazaar,
    travelBazaarPost,
    buyBazaarGood,
    sellBazaarGood,
    startBazaarHaggle,
    doBazaarHaggle,
    acquireBazaarSignet,
    equipBazaarSignet,
    getWorldCompletion,
    getEffectiveHeroStats,
    switchWeaponClass,
    cycleWeaponClass,
    selectInstrument,
    cycleInstrument,
    slotMysticCard,
    getHomeManaForgeBonus,
    previewMysticCardSlot,
    tuneInstrumentWithMaterial,
    canPlaceArtifact,
    previewArtifactPlacement,
    relocateArtifact,
    brewEssenceAlchemy,
    optimizeHeroLoadout,
    tellCactusTale,
    recalculateMana,
    evaluateQuests,
    placeArtifact,
    syncContinentArtifacts,
    syncStoryChronicle,
    getStoryProgressionSnapshot,
    recordStoryChoice,
    claimStoryChapter,
    recordBossConfrontation,
    watchStorySkit,
    recordClimaxSceneWatched,
    recordEndingWatched,
    buildSagaRoadmapSvg,
    getStoryCompass,
    travelToWorldStage,
    fastTravelToWorldStage,
    markTrailChestLooted,
    getContinentProgress,
    getActiveQuestForLand,
    completeEncounter,
    restAtHome,
    temperWeapon,
    forgeEquipment,
    getWeaponBladeAura,
    summarizeForgedEquipment,
    equipAbilitySlot,
    equipSTSlot,
    setFeelSettings,
    SAVE_SCHEMA_VERSION,
    serializeGameState,
    deserializeGameState,
    serializeState,
    deserializeState,
    exportSaveCode,
    importSaveCode,
  };

  // Also expose versioned serialization helpers directly on Schemas for convenience
  if (Schemas && typeof Schemas === 'object') {
    Schemas.serializeGameState = serializeGameState;
    Schemas.deserializeGameState = deserializeGameState;
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.LOM = root.LOM || {};
    root.LOM.LandMake = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
