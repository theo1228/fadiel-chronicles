/**
 * Milestone 4: Versioned Save Schema Serialization, Validation, Migration,
 * Recovery, Base64/JSON Export-Import & Save Summary Helpers.
 *
 * Pure zero-build UMD/IIFE helper module shared by land_make.js
 * and headless Node verification tests.
 */
(function (root) {
  'use strict';

  function _warnSave(msg, detail) {
    if (typeof console !== 'undefined' && typeof console.warn === 'function') {
      if (detail !== undefined) console.warn(`[Fa'Diel Save] ${msg}`, detail);
      else console.warn(`[Fa'Diel Save] ${msg}`);
    }
  }

  function normalizePersistedStance(stance) {
    const norm = String(stance || '').toLowerCase();
    if (norm === 'looter' || norm === 'support') return 'looter';
    if (norm === 'guard' || norm === 'defensive') return 'guard';
    return 'assault';
  }

  function serializeGameState(state, schemaVersion) {
    if (!state || typeof state !== 'object') {
      throw new Error('Cannot serialize invalid game state');
    }
    const ver = typeof schemaVersion === 'number' ? schemaVersion : 7;
    const payload = {
      ...state,
      schemaVersion: ver,
      savedAt: new Date().toISOString(),
    };
    return JSON.stringify(payload);
  }

  function deserializeGameState(raw, deps, options) {
    const opts = options || {};
    const {
      Schemas,
      GRID_SIZE = 6,
      SAVE_SCHEMA_VERSION = 7,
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
    } = deps || {};

    const fallback = (reason) => {
      if (!opts.silent) _warnSave(`Falling back to fresh Adventure state: ${reason}`);
      return {
        ok: false,
        recovered: true,
        migrated: false,
        fromVersion: null,
        reason,
        state: createInitialGameState(),
      };
    };

    try {
      if (raw === null || raw === undefined || raw === '') {
        return fallback('Empty save payload');
      }
      const parsed = typeof raw === 'string' ? JSON.parse(raw) : JSON.parse(JSON.stringify(raw));
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
        return fallback('Save payload is not an object');
      }
      if (!Array.isArray(parsed.grid) || parsed.grid.length !== GRID_SIZE) {
        return fallback('Missing or corrupted 6x6 world grid');
      }
      for (let r = 0; r < GRID_SIZE; r++) {
        if (!Array.isArray(parsed.grid[r]) || parsed.grid[r].length !== GRID_SIZE) {
          return fallback(`Corrupted grid row ${r}`);
        }
        for (let c = 0; c < GRID_SIZE; c++) {
          const tile = parsed.grid[r][c];
          if (!tile || typeof tile !== 'object') {
            return fallback(`Corrupted tile at (${c},${r})`);
          }
          if (tile.col === undefined) tile.col = c;
          if (tile.row === undefined) tile.row = r;
          if (tile.artifactId === undefined) tile.artifactId = null;
          if (tile.cleared === undefined) tile.cleared = false;
          if (!tile.mana || typeof tile.mana !== 'object') tile.mana = emptyMana();
          if (!tile.spirits || typeof tile.spirits !== 'object') tile.spirits = emptySpirits();
          if (!tile.modifiers || typeof tile.modifiers !== 'object') {
            tile.modifiers = {
              dominantElement: 'light', dominantSpirit: 'wisp', totalMana: 0, totalSpiritMana: 0,
              distanceFromHome: 0, enemyLevel: 1, enemyHpMult: 1.0, enemyAtkMult: 1.0,
              aggressionMult: 1.0, lootBonusPct: 0, rareDropBonusPct: 0, dangerTier: 1,
            };
          }
        }
      }

      const rawSchemaVer = typeof parsed.schemaVersion === 'number'
        ? parsed.schemaVersion
        : (typeof parsed.version === 'number' ? 1 : 0);
      let migrated = false;

      if (rawSchemaVer > SAVE_SCHEMA_VERSION) {
        return fallback(`Unsupported future schemaVersion ${rawSchemaVer} (current: ${SAVE_SCHEMA_VERSION})`);
      }
      if (rawSchemaVer < SAVE_SCHEMA_VERSION) {
        migrated = true;
        if (!opts.silent) {
          _warnSave(`Migrating save from schema v${rawSchemaVer} to v${SAVE_SCHEMA_VERSION}.`);
        }
      }

      const defaults = createInitialGameState();
      if (!parsed.placedArtifacts || typeof parsed.placedArtifacts !== 'object') parsed.placedArtifacts = {};
      if (!Array.isArray(parsed.inventoryArtifacts)) parsed.inventoryArtifacts = defaults.inventoryArtifacts.slice();
      if (!Array.isArray(parsed.activeQuests)) parsed.activeQuests = [];
      if (!Array.isArray(parsed.completedQuests)) parsed.completedQuests = [];
      if (typeof parsed.gold !== 'number' || !Number.isFinite(parsed.gold)) parsed.gold = defaults.gold;
      if (!parsed.materials || typeof parsed.materials !== 'object') parsed.materials = { ...defaults.materials };
      if (!parsed.essences || typeof parsed.essences !== 'object') parsed.essences = { ...defaults.essences };
      if (!Array.isArray(parsed.diary)) parsed.diary = defaults.diary.slice();
      if (!parsed.hero || typeof parsed.hero !== 'object') parsed.hero = defaults.hero;
      if (!parsed.hero.weapon || typeof parsed.hero.weapon !== 'object') parsed.hero.weapon = defaults.hero.weapon;
      if (!Array.isArray(parsed.hero.weapon.mysticCards)) parsed.hero.weapon.mysticCards = [];
      if (!Array.isArray(parsed.hero.weapon.history)) parsed.hero.weapon.history = [];
      if (typeof parsed.hero.maxHp !== 'number' || parsed.hero.maxHp <= 0) parsed.hero.maxHp = defaults.hero.maxHp;
      if (typeof parsed.hero.hp !== 'number' || parsed.hero.hp < 0) parsed.hero.hp = parsed.hero.maxHp;
      if (!parsed.hero.name) parsed.hero.name = defaults.hero.name;
      if (!parsed.hero.activeInstrument) parsed.hero.activeInstrument = 'harp';

      if (!parsed.orchard) parsed.orchard = { ripeness: 100, produce: 2 };
      if (!parsed.corral) {
        parsed.corral = { ...defaults.corral };
      }
      parsed.corral.companionStance = normalizePersistedStance(parsed.corral.companionStance);
      if (!parsed.golem) parsed.golem = { built: false, tier: 1, logic: 'striker', customGolemName: '' };
      if (parsed.golem.customGolemName === undefined) parsed.golem.customGolemName = '';
      if (parsed.corral && parsed.corral.evolved === undefined) parsed.corral.evolved = false;
      if (parsed.corral && parsed.corral.petBond === undefined) parsed.corral.petBond = 1;
      if (parsed.corral && parsed.corral.customPetName === undefined) parsed.corral.customPetName = '';
      if (parsed.prestigeLoop === undefined) parsed.prestigeLoop = 0;
      if (parsed.materials) {
        if (parsed.materials.star_quartz === undefined) parsed.materials.star_quartz = 0;
        if (parsed.materials.clockwork_gear === undefined) parsed.materials.clockwork_gear = 0;
        if (parsed.materials.astral_gem === undefined) parsed.materials.astral_gem = 0;
      }
      if (parsed.noFutureMode === undefined) parsed.noFutureMode = false;
      if (parsed.coopEnabled === undefined) parsed.coopEnabled = false;
      if (parsed.finaleCleared === undefined) parsed.finaleCleared = false;
      if (parsed.superbossCleared === undefined) parsed.superbossCleared = false;
      if (parsed.bossRushClears === undefined) parsed.bossRushClears = 0;
      if (parsed.bossRushBestTime === undefined) parsed.bossRushBestTime = null;
      if (parsed.endlessBestFloor === undefined) parsed.endlessBestFloor = 0;
      if (parsed.bestComboEver === undefined) parsed.bestComboEver = 0;
      if (parsed.spiritCoins === undefined) parsed.spiritCoins = 1;
      if (!parsed.spiritBlessings) parsed.spiritBlessings = { blessing_vigor: 0, blessing_might: 0, blessing_fortune: 0 };
      if (!parsed.constellation) parsed.constellation = {};
      if (typeof parsed.starlightSpentOther !== 'number' || !Number.isFinite(parsed.starlightSpentOther) || parsed.starlightSpentOther < 0) {
        parsed.starlightSpentOther = 0;
      }
      if (!parsed.starlightAscension || typeof parsed.starlightAscension !== 'object') {
        parsed.starlightAscension = { might: 0, vitality: 0, fortune: 0 };
      } else {
        if (typeof parsed.starlightAscension.might !== 'number' || parsed.starlightAscension.might < 0) parsed.starlightAscension.might = 0;
        if (typeof parsed.starlightAscension.vitality !== 'number' || parsed.starlightAscension.vitality < 0) parsed.starlightAscension.vitality = 0;
        if (typeof parsed.starlightAscension.fortune !== 'number' || parsed.starlightAscension.fortune < 0) parsed.starlightAscension.fortune = 0;
      }
      if (!Array.isArray(parsed.challengeSeals)) parsed.challengeSeals = [];
      if (!parsed.weaponMastery) parsed.weaponMastery = { sword: 0, spear: 0, hammer: 0, bow: 0, gloves: 0, staff: 0 };
      if (!parsed.errandStats) parsed.errandStats = { kills: 0, combo: 0, craft: 0, spirits: 0 };
      if (!parsed.combatFeats) parsed.combatFeats = { shadowsteps: 0, airJuggles: 0, propsSmashed: 0 };
      if (!Array.isArray(parsed.claimedErrands)) parsed.claimedErrands = [];
      if (!Array.isArray(parsed.cactusTalesTold)) parsed.cactusTalesTold = [];
      if (!Array.isArray(parsed.achievements)) parsed.achievements = [];
      if (parsed.hero && !parsed.hero.outfitId) parsed.hero.outfitId = 'classic';
      if (parsed.hero && !parsed.hero.level) parsed.hero.level = 1;
      if (parsed.hero && parsed.hero.xp === undefined) parsed.hero.xp = 0;
      if (!Array.isArray(parsed.activeResonances)) parsed.activeResonances = [];
      if (!Array.isArray(parsed.unlockedRelics)) parsed.unlockedRelics = [];
      if (parsed.lastFestivalDay === undefined) parsed.lastFestivalDay = -1;
      if (!parsed.loadoutPresets) parsed.loadoutPresets = { A: null, B: null };
      if (!parsed.bestiary) parsed.bestiary = {};
      if (!Array.isArray(parsed.claimedBestiary)) parsed.claimedBestiary = [];
      if (!parsed.bossRematchRecords || typeof parsed.bossRematchRecords !== 'object') parsed.bossRematchRecords = {};
      if (!Array.isArray(parsed.endlessMilestonesClaimed)) parsed.endlessMilestonesClaimed = [];
      if (parsed.bossRushMedal === undefined) parsed.bossRushMedal = null;
      if (typeof parsed.bossRushGoldClaimed !== 'boolean') parsed.bossRushGoldClaimed = false;
      if (parsed.hero && parsed.hero.relicId === undefined) parsed.hero.relicId = null;
      if (parsed.hero && !Array.isArray(parsed.hero.abilitySlots)) parsed.hero.abilitySlots = ['lunge', 'backflip', 'guard', 'jump'];
      if (parsed.hero && !parsed.hero.abilityUses) {
        parsed.hero.abilityUses = { lunge: 0, backflip: 0, guard: 0, jump: 0, roll: 0, grapple: 0, counter: 0, double_jump: 0, spin: 0 };
      } else if (parsed.hero && parsed.hero.abilityUses) {
        for (const abId of Object.keys((Schemas && Schemas.EQUIPABLE_ABILITIES) || {})) {
          if (parsed.hero.abilityUses[abId] === undefined) parsed.hero.abilityUses[abId] = 0;
        }
      }
      if (parsed.hero && !Array.isArray(parsed.hero.unlockedSTs)) parsed.hero.unlockedSTs = [];
      if (parsed.hero && !Array.isArray(parsed.hero.stSlots)) parsed.hero.stSlots = [null, null, null, null];
      if (parsed.hero && parsed.hero.activeSTSlot === undefined) parsed.hero.activeSTSlot = 0;
      if (parsed.hero && parsed.hero.activeSTId === undefined) parsed.hero.activeSTId = null;
      if (parsed.hero && parsed.hero.weapon) {
        if (!parsed.hero.weapon.classId) parsed.hero.weapon.classId = 'sword';
        if (!parsed.hero.weapon.materialId) parsed.hero.weapon.materialId = 'iron';
        if (!parsed.hero.weapon.spiritInfusions) parsed.hero.weapon.spiritInfusions = emptySpirits();
      }
      if (HomeWorkshops && typeof HomeWorkshops.ensureOrchardState === 'function') {
        parsed.orchard = HomeWorkshops.ensureOrchardState(parsed.orchard);
        HomeWorkshops.ensureCorralPersonality(parsed.corral);
      } else {
        if (!Array.isArray(parsed.orchard.plots) || parsed.orchard.plots.length !== 3) parsed.orchard.plots = [null, null, null];
        if (!parsed.orchard.seeds || typeof parsed.orchard.seeds !== 'object') parsed.orchard.seeds = { round_seed: 2, crooked_seed: 1, spiny_seed: 1, oblong_seed: 1 };
        if (!parsed.orchard.produceBag || typeof parsed.orchard.produceBag !== 'object') parsed.orchard.produceBag = { dialaurel: 1, spiny_carrot: 1, gold_clover: 0, bellgrapes: 0 };
        if (!parsed.orchard.almanac || typeof parsed.orchard.almanac !== 'object') parsed.orchard.almanac = { discovered: [], milestonesClaimed: 0, bonusAtk: 0, bonusHp: 0, bonusLootPct: 0 };
        if (!parsed.corral.personality) parsed.corral.personality = { aggressive: 0, protective: 0, lucky: 0 };
        if (!parsed.corral.traitBonuses) parsed.corral.traitBonuses = { atkBonus: 0, defBonus: 0, lootBonusPct: 0 };
      }
      if (!Array.isArray(parsed.completedArcs)) parsed.completedArcs = [];
      if (!Array.isArray(parsed.unlockedSecretEncounters)) parsed.unlockedSecretEncounters = [];
      if (parsed.expeditionDepth !== 'standard' && parsed.expeditionDepth !== 'deep' && parsed.expeditionDepth !== 'abyssal' && parsed.expeditionDepth !== 'odyssey' && parsed.expeditionDepth !== 'eternal') parsed.expeditionDepth = 'standard';
      if (typeof parsed.worldTier !== 'number' || parsed.worldTier < 1 || parsed.worldTier > 10) parsed.worldTier = 1;
      if (typeof parsed.worldCycle !== 'number' || !Number.isFinite(parsed.worldCycle) || parsed.worldCycle < 1) parsed.worldCycle = 1;
      if (parsed.hero && !parsed.hero.armor) {
        parsed.hero.armor = {
          name: 'Traveler Tunic', materialId: 'iron', baseDef: 2, temperBonusDef: 0, hpBonus: 0,
          forgeLevel: 0, spiritInfusions: emptySpirits(), resistances: emptyMana(), history: [],
        };
      }
      if (!parsed.forgeMaterials) parsed.forgeMaterials = { iron: 2, dior_wood: 1, mythril: 0, lorimar_iron: 0, dragonbone: 0, obsidian: 0, alumina: 0, adamantite: 0 };
      if (parsed.forgeMaterials.obsidian === undefined) parsed.forgeMaterials.obsidian = 0;
      if (parsed.forgeMaterials.alumina === undefined) parsed.forgeMaterials.alumina = 0;
      if (parsed.forgeMaterials.adamantite === undefined) parsed.forgeMaterials.adamantite = 0;
      if (parsed.hero && parsed.hero.weapon) {
        if (typeof parsed.hero.weapon.forgeEnergy !== 'number' || !Number.isFinite(parsed.hero.weapon.forgeEnergy)) {
          parsed.hero.weapon.forgeEnergy = 0;
        }
        if (!parsed.hero.weapon.forgeBonus || typeof parsed.hero.weapon.forgeBonus !== 'object') {
          parsed.hero.weapon.forgeBonus = { atk: 0, critBonus: 0, stMultBonus: 0 };
        }
      }
      if (!parsed.spiritEssences) parsed.spiritEssences = { wisp: 1, shade: 0, dryad: 1, aura: 0, sala: 1, gnome: 0, jinn: 0, undine: 0 };
      if (!parsed.feelSettings) parsed.feelSettings = { shakeIntensity: 'normal', reducedFlash: false };

      // Milestone 4 (Save Schema v7) backfills
      if (InstrumentMagic && typeof InstrumentMagic.ensureInstrumentTuning === 'function') {
        InstrumentMagic.ensureInstrumentTuning(parsed);
      } else if (!parsed.instrumentTuning || typeof parsed.instrumentTuning !== 'object') {
        parsed.instrumentTuning = { harp: 0, flute: 0, drum: 0, marimba: 0, chime: 0, cello: 0 };
      }
      if (GolemWorkshop && typeof GolemWorkshop.ensureGolemWorkshopState === 'function') {
        parsed.golem = GolemWorkshop.ensureGolemWorkshopState(parsed.golem);
      } else if (parsed.golem) {
        if (!Array.isArray(parsed.golem.logicGrid) || parsed.golem.logicGrid.length !== 9) {
          parsed.golem.logicGrid = ['guard_player', 'heavy_slam', null, null, 'counter_sync', null, null, null, null];
        }
        if (!Array.isArray(parsed.golem.unlockedBlocks) || parsed.golem.unlockedBlocks.length === 0) {
          parsed.golem.unlockedBlocks = [
            'guard_player', 'flank_enemy', 'heavy_slam', 'elemental_beam', 'counter_sync',
            'draw_aggro', 'mana_dynamo', 'repair_pulse', 'gravity_well', 'overclock_core',
          ];
        }
      }
      if (parsed.activeAllyMode !== 'pet' && parsed.activeAllyMode !== 'golem') {
        parsed.activeAllyMode = (parsed.golem && parsed.golem.activeAllyMode === 'golem') ? 'golem' : 'pet';
      }
      if (parsed.ngPlusMode !== 'normal' && parsed.ngPlusMode !== 'nightmare' && parsed.ngPlusMode !== 'no_future') {
        parsed.ngPlusMode = parsed.noFutureMode ? 'no_future' : 'normal';
      }
      if (typeof parsed.ngPlusCount !== 'number' || !Number.isFinite(parsed.ngPlusCount) || parsed.ngPlusCount < 0) {
        parsed.ngPlusCount = 0;
      }
      if (!Array.isArray(parsed.masteryBadges)) parsed.masteryBadges = [];
      if (!Array.isArray(parsed.unlockedExclusiveCards)) parsed.unlockedExclusiveCards = [];

      // Phase 4: Dual-Party Story Guests backfill & retroactive unlock from completedQuests
      if (StoryGuests && typeof StoryGuests.ensureGuestState === 'function') {
        StoryGuests.ensureGuestState(parsed);
        StoryGuests.unlockGuestsForCompletedQuests(parsed);
      } else if (!parsed.storyGuests || typeof parsed.storyGuests !== 'object') {
        parsed.storyGuests = { unlocked: [], activeGuestId: null, bondXp: {} };
      }

      // HD Remaster: Ring Ring Land Pet Expedition backfill (keeps SAVE_SCHEMA_VERSION = 7)
      if (RingRingLand && typeof RingRingLand.ensureRingLandState === 'function') {
        RingRingLand.ensureRingLandState(parsed);
      } else if (!parsed.ringRingLand || typeof parsed.ringRingLand !== 'object') {
        parsed.ringRingLand = { unlockedBoards: ['meadow_trail'], totalClears: 0, totalExpeditions: 0, battlesWon: 0, petStats: {}, foundCards: [], lastSummary: null, activeRun: null };
      }

      // Forge Codex Discovery Notebook backfill (keeps SAVE_SCHEMA_VERSION = 7)
      if (ForgeCodex && typeof ForgeCodex.ensureForgeCodex === 'function') {
        ForgeCodex.ensureForgeCodex(parsed);
      } else if (!parsed.forgeCodex || typeof parsed.forgeCodex !== 'object') {
        parsed.forgeCodex = { synergies: [], recipes: [], milestonesClaimed: 0, bonusAtk: 0, bonusHp: 0 };
      }

      // Daily Seeded Challenges & Daily Spire backfill (keeps SAVE_SCHEMA_VERSION = 7)
      if (DailyChallenges && typeof DailyChallenges.ensureDailyState === 'function') {
        DailyChallenges.ensureDailyState(parsed);
      } else if (!parsed.dailyChallenges || typeof parsed.dailyChallenges !== 'object') {
        parsed.dailyChallenges = { dateKey: '', contracts: [], rerollsUsed: 0, chestClaimed: false, streak: 0, bestStreak: 0, lastFullClearDate: null, totalContractsClaimed: 0, totalFullClears: 0, claimedStreakMilestones: [], dailySpireBest: {} };
      }

      if (typeof parsed.daysPassed !== 'number' || !Number.isFinite(parsed.daysPassed) || parsed.daysPassed < 0) {
        parsed.daysPassed = typeof parsed.manaDayIdx === 'number' && Number.isFinite(parsed.manaDayIdx) ? parsed.manaDayIdx : 0;
      }

      // Living 6x6 World Events backfill (keeps SAVE_SCHEMA_VERSION = 7)
      if (WorldEvents && typeof WorldEvents.ensureWorldEventsState === 'function') {
        WorldEvents.ensureWorldEventsState(parsed);
      } else if (!parsed.worldEvents || typeof parsed.worldEvents !== 'object') {
        parsed.worldEvents = {
          lastSyncDay: -1,
          active: { rift: null, caravan: null, surge: null },
          resolvedToday: { rift: false, caravanDefense: false, surge: false },
          caravanPurchasesToday: [],
          relocatingEvents: {},
          chronicle: { totalResolved: 0, riftsStabilized: 0, caravansDefended: 0, surgesChanneled: 0, uniqueRiftsCleared: [], milestonesClaimed: [] },
        };
      }

      // Jumi Gem-Core Workshop backfill (keeps SAVE_SCHEMA_VERSION = 7)
      if (JumiWorkshop && typeof JumiWorkshop.ensureJumiState === 'function') {
        JumiWorkshop.ensureJumiState(parsed);
      } else if (!parsed.jumiWorkshop || typeof parsed.jumiWorkshop !== 'object') {
        parsed.jumiWorkshop = {
          shards: 2,
          nextGemSeq: 2,
          gems: [{ uid: 'gem_1', gemId: 'pearl', tier: 1 }],
          sockets: { weapon: [null, null], armor: [null, null] },
          almanac: { discoveredGems: ['pearl'], discoveredSets: [], milestonesClaimed: [] },
          totalPolishes: 0,
          totalFusions: 0,
          totalShardsFound: 2,
        };
      }

      // Storybook Hearth Kitchen & Feast backfill (keeps SAVE_SCHEMA_VERSION = 7)
      if (HearthKitchen && typeof HearthKitchen.ensureKitchenState === 'function') {
        HearthKitchen.ensureKitchenState(parsed);
      } else if (!parsed.hearthKitchen || typeof parsed.hearthKitchen !== 'object') {
        parsed.hearthKitchen = {
          pantrySpices: 2,
          nextBentoSeq: 2,
          activeFeast: null,
          bento: [{ uid: 'bento_1', recipeId: 'bellgrape_honey_tart', masterpiece: false, battles: 3 }],
          cookbook: { discoveredRecipes: ['bellgrape_honey_tart'], milestonesClaimed: [] },
          totalCooked: 0,
          totalMasterpieces: 0,
          totalFeastsServed: 0,
        };
      }

      // Branching Mana Tree Labyrinth backfill (keeps SAVE_SCHEMA_VERSION = 7)
      if (ManaLabyrinth && typeof ManaLabyrinth.ensureLabyrinthState === 'function') {
        ManaLabyrinth.ensureLabyrinthState(parsed);
      } else if (!parsed.manaLabyrinth || typeof parsed.manaLabyrinth !== 'object') {
        parsed.manaLabyrinth = {
          astralPetals: 0,
          totalPetalsEarned: 0,
          totalRuns: 0,
          totalClears: 0,
          bestTier: 0,
          runSeq: 1,
          mastery: { root_of_might: 0, canopy_of_vigor: 0, breeze_of_alacrity: 0, dew_of_fortune: 0, bark_of_resilience: 0, heart_of_tree: 0 },
          activeRun: null,
        };
      }

      // Weapon Awakening Art Trees backfill (keeps SAVE_SCHEMA_VERSION = 7)
      if (WeaponAwakening && typeof WeaponAwakening.ensureAwakeningState === 'function') {
        WeaponAwakening.ensureAwakeningState(parsed);
      } else if (!parsed.weaponAwakening || typeof parsed.weaponAwakening !== 'object') {
        parsed.weaponAwakening = {
          unlocked: { sword: [], spear: [], hammer: [], bow: [], gloves: [], staff: [] },
          activePaths: { sword: 'paladin_aegis', spear: 'skyward_dragoon', hammer: 'earthshaker_titan', bow: 'moonlight_ranger', gloves: 'cyclone_brawler', staff: 'astral_archmage' },
          milestonesClaimed: [],
          totalRespecs: 0,
        };
      }

      // 8-Spirit Resonance Sanctuary backfill (keeps SAVE_SCHEMA_VERSION = 7)
      if (SpiritSanctuary && typeof SpiritSanctuary.ensureSanctuaryState === 'function') {
        SpiritSanctuary.ensureSanctuaryState(parsed);
      } else if (!parsed.spiritSanctuary || typeof parsed.spiritSanctuary !== 'object') {
        parsed.spiritSanctuary = {
          spiritXp: { wisp: 0, shade: 0, dryad: 0, aura: 0, sala: 0, gnome: 0, jinn: 0, undine: 0 },
          activePatronId: 'wisp',
          lastFreeHarmonyDay: -1,
          perfectStreak: 0,
          bestStreak: 0,
          totalSessions: 0,
          totalCoinsWoven: 0,
          milestonesClaimed: [],
        };
      }

      // Grand Chronicle Unified Almanac backfill (keeps SAVE_SCHEMA_VERSION = 7)
      if (GrandAlmanac && typeof GrandAlmanac.ensureAlmanacState === 'function') {
        GrandAlmanac.ensureAlmanacState(parsed);
      } else if (!parsed.grandAlmanac || typeof parsed.grandAlmanac !== 'object') {
        parsed.grandAlmanac = { claimedTiers: [] };
      }

      // Guild Hall Elemental Boss Contracts backfill (keeps SAVE_SCHEMA_VERSION = 7)
      if (GuildContracts && typeof GuildContracts.ensureGuildState === 'function') {
        GuildContracts.ensureGuildState(parsed);
      } else if (!parsed.guildHall || typeof parsed.guildHall !== 'object') {
        parsed.guildHall = {
          seals: 0,
          lifetimeSeals: 0,
          totalClears: 0,
          contractRecords: {},
          trophyIds: [],
          quartermasterPurchases: 0,
        };
      }

      // Monster Corral Evolution & Pet Colosseum backfill (keeps SAVE_SCHEMA_VERSION = 7)
      if (PetColosseum && typeof PetColosseum.ensurePetColosseumState === 'function') {
        PetColosseum.ensurePetColosseumState(parsed);
      } else if (!parsed.petColosseum || typeof parsed.petColosseum !== 'object') {
        parsed.petColosseum = {
          speciesStages: { rabite: 1 },
          cupRibbons: [],
          arenaMedals: 0,
          lifetimeMedals: 0,
          cupsWon: 0,
          totalDuelsWon: 0,
          shopPurchases: 0,
          activeMatch: null,
        };
      }

      // Home Estate & Enchanted Furniture Diorama backfill (keeps SAVE_SCHEMA_VERSION = 7)
      if (HomeEstate && typeof HomeEstate.ensureEstateState === 'function') {
        HomeEstate.ensureEstateState(parsed);
      } else if (!parsed.homeEstate || typeof parsed.homeEstate !== 'object') {
        parsed.homeEstate = {
          craftedIds: ['plush_rabite_rug'],
          slots: { hearth: null, study_alcove: null, trophy_wall: null, window_nook: null, centerpiece: null, garden_balcony: null },
          lastHospitalityDay: -1,
          totalHospitalities: 0,
        };
      }

      // Mystic Arcana Card Grimoire & Tarot Foundry backfill (keeps SAVE_SCHEMA_VERSION = 7)
      if (ArcanaGrimoire && typeof ArcanaGrimoire.ensureArcanaState === 'function') {
        ArcanaGrimoire.ensureArcanaState(parsed);
      } else if (!parsed.arcanaGrimoire || typeof parsed.arcanaGrimoire !== 'object') {
        parsed.arcanaGrimoire = {
          cardRanks: {},
          activeDeck: [null, null],
          totalFusions: 0,
          totalUpgrades: 0,
        };
      }

      // SS Buccaneer Skyship & Airship Expeditions backfill (keeps SAVE_SCHEMA_VERSION = 7)
      if (SkyshipFleet && typeof SkyshipFleet.ensureSkyshipState === 'function') {
        SkyshipFleet.ensureSkyshipState(parsed);
      } else if (!parsed.skyshipFleet || typeof parsed.skyshipFleet !== 'object') {
        parsed.skyshipFleet = {
          unlockedVessels: ['wind_sail_skiff'],
          activeVesselId: 'wind_sail_skiff',
          upgrades: { hull: 1, sails: 1, cannons: 1 },
          voyagesCompleted: 0,
          chartedRouteIds: [],
          totalCargoHauls: 0,
          activeVoyage: null,
        };
      }

      // Alchemical Combat Potion Belt & Mythic Relic Awakening backfill (keeps SAVE_SCHEMA_VERSION = 7)
      if (AlchemySatchel && typeof AlchemySatchel.ensureAlchemyState === 'function') {
        AlchemySatchel.ensureAlchemyState(parsed);
      } else if (!parsed.alchemySatchel || typeof parsed.alchemySatchel !== 'object') {
        parsed.alchemySatchel = {
          stock: {},
          equippedElixirId: null,
          totalBrewed: 0,
          totalUsed: 0,
          relicAwakenings: {},
        };
      }

      // Living Home Village & Cactus Storybook Theater backfill (keeps SAVE_SCHEMA_VERSION = 7)
      if (VillageTheater && typeof VillageTheater.ensureVillageState === 'function') {
        VillageTheater.ensureVillageState(parsed);
      } else if (!parsed.villageTheater || typeof parsed.villageTheater !== 'object') {
        parsed.villageTheater = {
          hearts: {},
          chattedDay: {},
          favoredDay: {},
          activeBlessingId: null,
          totalChats: 0,
          totalFavors: 0,
          theaterReplays: 0,
        };
      }

      // Fa'Diel Grand Concert Hall & Custom Melody Sequencer backfill (keeps SAVE_SCHEMA_VERSION = 7)
      if (ConcertHall && typeof ConcertHall.ensureConcertState === 'function') {
        ConcertHall.ensureConcertState(parsed);
      } else if (!parsed.concertHall || typeof parsed.concertHall !== 'object') {
        parsed.concertHall = {
          customMotif: { instrumentId: 'harp', steps: [0, 2, 3, 4, 3, 2, 1, 0] },
          unlockedPieces: [],
          bestGrades: {},
          activeEncoreId: null,
          totalRecitals: 0,
        };
      }

      // Celestial Star-Forge & 6 Legendary Named Weapons backfill (keeps SAVE_SCHEMA_VERSION = 7)
      if (StarForge && typeof StarForge.ensureStarForgeState === 'function') {
        StarForge.ensureStarForgeState(parsed);
      } else if (!parsed.starForge || typeof parsed.starForge !== 'object') {
        parsed.starForge = {
          forgedStars: {},
          equippedByClass: {},
          totalInfusions: 0,
        };
      }

      // Combat Hall of Fame & Custom Boss Arena Sandbox backfill (keeps SAVE_SCHEMA_VERSION = 7)
      if (HallOfFame && typeof HallOfFame.ensureHallOfFameState === 'function') {
        HallOfFame.ensureHallOfFameState(parsed);
      } else if (!parsed.hallOfFame || typeof parsed.hallOfFame !== 'object') {
        parsed.hallOfFame = {
          records: { battlesWon: 0, peakHit: 0, maxCombo: 0, totalParries: 0, totalShadowsteps: 0, totalAirJuggles: 0, totalBossesDefeated: 0, sandboxSessions: 0 },
          unlockedTitles: [],
          activeTitleId: null,
        };
      }

      // Fa'Diel Fishing Pier & River Catch Almanac backfill (keeps SAVE_SCHEMA_VERSION = 7)
      if (FishingPier && typeof FishingPier.ensureFishingState === 'function') {
        FishingPier.ensureFishingState(parsed);
      } else if (!parsed.fishingPier || typeof parsed.fishingPier !== 'object') {
        parsed.fishingPier = {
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
        };
      }

      // Master Build Loadout Profiles backfill (keeps SAVE_SCHEMA_VERSION = 7)
      if (BuildLoadouts && typeof BuildLoadouts.ensureBuildLoadoutsState === 'function') {
        BuildLoadouts.ensureBuildLoadoutsState(parsed);
      } else if (!parsed.buildLoadouts || typeof parsed.buildLoadouts !== 'object') {
        parsed.buildLoadouts = {
          slots: { slot_1: null, slot_2: null, slot_3: null, slot_4: null },
          activeProfileId: null,
          lastArchetypeId: null,
          totalApplies: 0,
        };
      }

      // Fa'Diel Seasonal Festivals & Mana Calendar Almanac backfill (keeps SAVE_SCHEMA_VERSION = 7)
      if (SeasonalFestivals && typeof SeasonalFestivals.ensureFestivalState === 'function') {
        SeasonalFestivals.ensureFestivalState(parsed);
      } else if (!parsed.seasonalFestivals || typeof parsed.seasonalFestivals !== 'object') {
        parsed.seasonalFestivals = {
          seasonOffset: 0,
          stampedSeasons: [],
          lastCelebratedCycle: -1,
          totalCelebrations: 0,
          boughtStallsByCycle: {},
          activeBlessing: null,
        };
      }

      // Endgame Run Chronicles Archive backfill (keeps SAVE_SCHEMA_VERSION = 7)
      if (RunChronicles && typeof RunChronicles.ensureRunChroniclesState === 'function') {
        RunChronicles.ensureRunChroniclesState(parsed);
      } else if (!parsed.runChronicles || typeof parsed.runChronicles !== 'object') {
        parsed.runChronicles = {
          runs: [],
          personalBests: { spire: null, labyrinth: null, guild: null, boss_rush: null },
          totalArchived: 0,
        };
      }

      // 2.5D Combat Mastery & Combo Trials backfill (keeps SAVE_SCHEMA_VERSION = 7)
      if (ComboTrials && typeof ComboTrials.ensureComboTrialsState === 'function') {
        ComboTrials.ensureComboTrialsState(parsed);
      } else if (!parsed.comboTrials || typeof parsed.comboTrials !== 'object') {
        parsed.comboTrials = {
          completed: {},
          bestTimes: {},
          totalClears: 0,
          lastTrialId: null,
        };
      }

      // Secret of Mana Action-Grid & Companion AI Tactics backfill (keeps SAVE_SCHEMA_VERSION = 7)
      if (CompanionTactics && typeof CompanionTactics.ensureTacticsState === 'function') {
        CompanionTactics.ensureTacticsState(parsed);
      } else if (!parsed.companionTactics || typeof parsed.companionTactics !== 'object') {
        parsed.companionTactics = {
          aggression: 0,
          approach: 0,
          activeGambits: [],
          activePresetId: 'balanced_classic',
        };
      }

      // Fa'Diel Artifact Museum & Grand Exhibition Hall backfill (keeps SAVE_SCHEMA_VERSION = 7)
      if (TreasureMuseum && typeof TreasureMuseum.ensureMuseumState === 'function') {
        TreasureMuseum.ensureMuseumState(parsed);
      } else if (!parsed.treasureMuseum || typeof parsed.treasureMuseum !== 'object') {
        parsed.treasureMuseum = {
          featuredIds: [],
          lastStipendDay: -1,
          totalVisitors: 0,
          totalStipendGold: 0,
        };
      }

      // Trials of Mana–Inspired Hero Class & Light/Dark Class Change backfill (keeps SAVE_SCHEMA_VERSION = 7)
      if (HeroClasses && typeof HeroClasses.ensureHeroClassesState === 'function') {
        HeroClasses.ensureHeroClassesState(parsed);
      } else if (!parsed.heroClasses || typeof parsed.heroClasses !== 'object') {
        parsed.heroClasses = {
          activeClassId: 'mana_wanderer',
          unlocked: ['mana_wanderer'],
          classXp: { mana_wanderer: 0 },
          mastered: [],
          equippedChains: [null, null],
          claimedMilestones: [],
          totalPromotions: 0,
        };
      }

      // Elemental Spellweaving & 8-Spirit Combat Grimoire backfill (keeps SAVE_SCHEMA_VERSION = 7)
      if (SpellGrimoire && typeof SpellGrimoire.ensureSpellGrimoireState === 'function') {
        SpellGrimoire.ensureSpellGrimoireState(parsed);
      } else if (!parsed.spellGrimoire || typeof parsed.spellGrimoire !== 'object') {
        parsed.spellGrimoire = {
          ranks: { wisp_solar_lance: 1 },
          equippedSlots: ['wisp_solar_lance', null],
          totalCasts: 0,
          totalSpellweaves: 0,
        };
      }

      // Boss Soul Echoes & Aspect Rings backfill + retroactive Bestiary sync (keeps SAVE_SCHEMA_VERSION = 7)
      if (BossSouls && typeof BossSouls.syncBossSoulsFromBestiary === 'function') {
        BossSouls.syncBossSoulsFromBestiary(parsed);
      } else if (!parsed.bossSouls || typeof parsed.bossSouls !== 'object') {
        parsed.bossSouls = {
          ranks: {},
          majorId: null,
          minorIds: [null, null],
          totalProcs: 0,
        };
      }

      // Armor & Mantle Smithy backfill (keeps SAVE_SCHEMA_VERSION = 7)
      if (ArmorSmithy && typeof ArmorSmithy.ensureArmorSmithyState === 'function') {
        ArmorSmithy.ensureArmorSmithyState(parsed);
      } else if (!parsed.armorSmithy || typeof parsed.armorSmithy !== 'object') {
        parsed.armorSmithy = {
          forged: {},
          equipped: { helm: null, mail: null, mantle: null },
          totalForges: 0,
        };
      }

      // 2v2 Grand Boss Tag-Team Crucible backfill (keeps SAVE_SCHEMA_VERSION = 7)
      if (BossCrucible && typeof BossCrucible.ensureBossCrucibleState === 'function') {
        BossCrucible.ensureBossCrucibleState(parsed);
      } else if (!parsed.bossCrucible || typeof parsed.bossCrucible !== 'object') {
        parsed.bossCrucible = {
          records: {},
          totalClears: 0,
        };
      }

      // Story Guest Bond Parlor & EX Dual-Unite Arts backfill (keeps SAVE_SCHEMA_VERSION = 7)
      if (BondParlor && typeof BondParlor.ensureBondParlorState === 'function') {
        BondParlor.ensureBondParlorState(parsed);
      } else if (!parsed.bondParlor || typeof parsed.bondParlor !== 'object') {
        parsed.bondParlor = {
          completed: {},
          totalExUnites: 0,
        };
      }

      // Trent's 3x3 Botanical Mana Greenhouse backfill (keeps SAVE_SCHEMA_VERSION = 7)
      if (ManaGreenhouse && typeof ManaGreenhouse.ensureManaGreenhouseState === 'function') {
        ManaGreenhouse.ensureManaGreenhouseState(parsed);
      } else if (!parsed.manaGreenhouse || typeof parsed.manaGreenhouse !== 'object') {
        parsed.manaGreenhouse = {
          plots: Array.from({ length: 9 }, () => ({ seedId: null, growth: 0, spiritDew: null })),
          discovered: {},
          activeDew: null,
          totalHarvests: 0,
        };
      }

      // Ancient Mana Shrines & 6x6 Overworld Ley-Line Puzzles backfill (keeps SAVE_SCHEMA_VERSION = 7)
      if (AncientShrines && typeof AncientShrines.ensureAncientShrinesState === 'function') {
        AncientShrines.ensureAncientShrinesState(parsed);
      } else if (!parsed.ancientShrines || typeof parsed.ancientShrines !== 'object') {
        parsed.ancientShrines = {
          awakened: {},
          activeSealId: null,
        };
      }

      // Cards of Mana Tactical 3x3 Card Duel Tavern backfill (keeps SAVE_SCHEMA_VERSION = 7)
      if (ManaCards && typeof ManaCards.ensureManaCardsState === 'function') {
        ManaCards.ensureManaCardsState(parsed);
      } else if (!parsed.manaCards || typeof parsed.manaCards !== 'object') {
        parsed.manaCards = {
          owned: ['card_rabite', 'card_kettleton', 'card_pip', 'card_ribbit', 'card_pippin', 'card_slime'],
          deck: ['card_rabite', 'card_kettleton', 'card_pip', 'card_ribbit', 'card_pippin'],
          rivalsBeaten: {},
          totalWins: 0,
          totalDuels: 0,
        };
      }

      // Ulkan Mines Crystal Quarry & 5x5 Subterranean Excavation backfill (keeps SAVE_SCHEMA_VERSION = 7)
      if (UlkanMines && typeof UlkanMines.ensureUlkanMinesState === 'function') {
        UlkanMines.ensureUlkanMinesState(parsed);
      } else if (!parsed.ulkanMines || typeof parsed.ulkanMines !== 'object') {
        parsed.ulkanMines = {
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
        };
      }

      // Geo Academy of Magic & Mana Conduit Circuitry backfill (keeps SAVE_SCHEMA_VERSION = 7)
      if (GeoAcademy && typeof GeoAcademy.ensureGeoAcademyState === 'function') {
        GeoAcademy.ensureGeoAcademyState(parsed);
      } else if (!parsed.geoAcademy || typeof parsed.geoAcademy !== 'object') {
        parsed.geoAcademy = {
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
        };
      }

      // Niccolo's Grand Bazaar & Fa'Diel Trade Caravan backfill (keeps SAVE_SCHEMA_VERSION = 7)
      if (NiccoloBazaar && typeof NiccoloBazaar.ensureBazaarState === 'function') {
        NiccoloBazaar.ensureBazaarState(parsed);
      } else if (!parsed.niccoloBazaar || typeof parsed.niccoloBazaar !== 'object') {
        parsed.niccoloBazaar = {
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
        };
      }

      // Expansive 2.5D Interconnected Continent World Travel backfill (keeps SAVE_SCHEMA_VERSION = 7)
      if (WorldContinent && typeof WorldContinent.ensureWorldTravelState === 'function') {
        WorldContinent.ensureWorldTravelState(parsed);
      } else if (!parsed.worldTravel || typeof parsed.worldTravel !== 'object') {
        parsed.worldTravel = {
          currentStageId: 'home_village_square',
          visitedStages: ['home_village_square'],
          lootedChests: [],
          surveyedVistas: [],
          claimedOutposts: [],
          attunedWaygates: [],
          lastChestRefreshDay: parsed.daysPassed || 0,
          spawnX: 1900,
          spawnZ: 1258,
          totalTransitions: 0,
        };
      }

      // 7-Chapter Main Storyline & Branching Fate Chronicle backfill (keeps SAVE_SCHEMA_VERSION = 7)
      if (StoryChronicle && typeof StoryChronicle.normalizeStoryChronicleState === 'function') {
        parsed.storyChronicle = StoryChronicle.normalizeStoryChronicleState(parsed.storyChronicle);
      } else if (!parsed.storyChronicle || typeof parsed.storyChronicle !== 'object') {
        parsed.storyChronicle = {
          currentChapterId: 'ch1_first_dawn',
          unlockedChapters: ['ch1_first_dawn'],
          claimedChapters: [],
          watchedCutscenes: [],
          choices: {},
          fatePoints: { dawnkeeper: 0, wildheart: 0, starweaver: 0, sovereign: 0 },
          confrontedBosses: [],
          activeTitle: 'Wandering Parchment-Bearer',
          epilogueUnlocked: false,
        };
      }

      parsed.schemaVersion = SAVE_SCHEMA_VERSION;
      recalculateMana(parsed);
      evaluateResonances(parsed);
      if (WorldEvents && typeof WorldEvents.syncWorldEvents === 'function') {
        const synced = WorldEvents.syncWorldEvents(parsed, Schemas);
        if (synced && synced.changed) {
          recalculateMana(parsed);
        }
      }
      return {
        ok: true,
        recovered: false,
        migrated,
        fromVersion: rawSchemaVer,
        reason: null,
        state: parsed,
      };
    } catch (err) {
      return fallback(`Corrupted JSON (${err && err.message ? err.message : 'parse error'})`);
    }
  }

  function exportSaveCode(state, serializeFn) {
    const json = serializeFn(state);
    if (typeof btoa === 'function') {
      return btoa(unescape(encodeURIComponent(json)));
    }
    return Buffer.from(json, 'utf8').toString('base64');
  }

  function importSaveCode(code, deserializeFn) {
    try {
      const cleaned = String(code || '').trim();
      if (!cleaned) return null;
      if (cleaned.startsWith('{')) {
        return deserializeFn(cleaned);
      }
      const json =
        typeof atob === 'function'
          ? decodeURIComponent(escape(atob(cleaned)))
          : Buffer.from(cleaned, 'base64').toString('utf8');
      return deserializeFn(json);
    } catch {
      return null;
    }
  }

  function summarizeSavePayload(raw, maxSchemaVersion) {
    const maxVer = typeof maxSchemaVersion === 'number' ? maxSchemaVersion : 7;
    try {
      if (!raw) return null;
      const parsed = typeof raw === 'string' ? JSON.parse(raw) : raw;
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return null;
      if (!Array.isArray(parsed.grid) || parsed.grid.length !== 6) return null;
      const schemaVersion = typeof parsed.schemaVersion === 'number' ? parsed.schemaVersion : 1;
      if (schemaVersion > maxVer) return null;
      const goldRaw = parsed.gold !== undefined && parsed.gold !== null
        ? parsed.gold
        : (parsed.hero && parsed.hero.gold !== undefined ? parsed.hero.gold : 0);
      return {
        heroName: String((parsed.hero && parsed.hero.name) || 'Storybook Hero'),
        level: Math.max(1, Number((parsed.hero && parsed.hero.level) || 1)),
        placedLands: parsed.placedArtifacts && typeof parsed.placedArtifacts === 'object'
          ? Object.keys(parsed.placedArtifacts).length
          : 0,
        completedQuests: Array.isArray(parsed.completedQuests) ? parsed.completedQuests.length : 0,
        gold: Math.max(0, Number(goldRaw) || 0),
        schemaVersion,
      };
    } catch {
      return null;
    }
  }

  const api = {
    normalizePersistedStance,
    serializeGameState,
    deserializeGameState,
    exportSaveCode,
    importSaveCode,
    summarizeSavePayload,
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.LOM = root.LOM || {};
    root.LOM.SaveSchema = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
