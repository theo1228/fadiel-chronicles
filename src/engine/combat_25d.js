/**
 * 2.5D Real-Time Side-Scrolling Beat-'em-Up Combat Engine — Step 2 Expansion.
 * Adds:
 *   - 3 Playable Weapon Classes (Sword, Spear, Hammer) + 3 Weapon-Specific Special Techniques
 *   - 4 Playable Mana Instruments ([I] key — 35% ST, musical notes & homing wind notes)
 *   - Mystic Card & 7-Day Mana Calendar stat integration
 *   - Multi-Phase Storybook Boss AI (Lord Brambelot: Phase I Charge -> Phase II Enraged Rose-Orb Nova!)
 */
(function (root) {
  'use strict';

  const Schemas =
    typeof module !== 'undefined' && module.exports
      ? require('../data/schemas.js')
      : root.LOM.Schemas;

  const CombatTuning =
    typeof module !== 'undefined' && module.exports
      ? require('../data/combat_tuning.js')
      : root.LOM.CombatTuning;

  const WorldScaling =
    typeof module !== 'undefined' && module.exports
      ? require('../data/world_scaling.js')
      : root.LOM.WorldScaling;

  const TemperingMath =
    typeof module !== 'undefined' && module.exports
      ? require('../data/tempering_math.js')
      : root.LOM.TemperingMath;

  const CompanionSync =
    typeof module !== 'undefined' && module.exports
      ? require('./companion_sync.js')
      : root.LOM.CompanionSync;

  const WeaponStyles =
    typeof module !== 'undefined' && module.exports
      ? require('../data/weapon_styles.js')
      : root.LOM.WeaponStyles;

  const HomeWorkshops =
    typeof module !== 'undefined' && module.exports
      ? require('../data/home_workshops.js')
      : root.LOM.HomeWorkshops;

  const CombatTelemetry =
    typeof module !== 'undefined' && module.exports
      ? require('../data/combat_telemetry.js')
      : root.LOM && root.LOM.CombatTelemetry;

  const DungeonExpeditions =
    typeof module !== 'undefined' && module.exports
      ? require('../data/dungeon_expeditions.js')
      : root.LOM.DungeonExpeditions;

  const DailyChallenges =
    typeof module !== 'undefined' && module.exports
      ? require('../data/daily_challenges.js')
      : (root.LOM && root.LOM.DailyChallenges) || null;

  const InstrumentMagic =
    typeof module !== 'undefined' && module.exports
      ? require('../data/instrument_magic.js')
      : root.LOM.InstrumentMagic;

  const NewGamePlus =
    typeof module !== 'undefined' && module.exports
      ? require('../data/new_game_plus.js')
      : root.LOM.NewGamePlus;

  const DifficultyManagerMod =
    typeof module !== 'undefined' && module.exports
      ? require('./difficulty_manager.js')
      : (root.LOM && root.LOM.DifficultyManager) || null;

  const ComboTrials =
    typeof module !== 'undefined' && module.exports
      ? require('../data/combo_trials.js')
      : (root.LOM && root.LOM.ComboTrials) || null;

  const CompanionTactics =
    typeof module !== 'undefined' && module.exports
      ? require('../data/companion_tactics.js')
      : (root.LOM && root.LOM.CompanionTactics) || null;

  const WorldContinent =
    typeof module !== 'undefined' && module.exports
      ? require('../data/world_continent.js')
      : (root.LOM && root.LOM.WorldContinent) || null;

  const TUNING = CombatTuning.COMBAT_TUNING;
  const ARENA = { minX: 56, maxX: 904, minZ: 278, maxZ: 442, depthHitTol: TUNING.zLaneTolerance };

  function clamp(v, lo, hi) {
    return Math.max(lo, Math.min(hi, v));
  }

  class Combat25D {
    constructor(opts) {
      const baseEncounter = opts.customEncounter || opts.encounter || Schemas.ENCOUNTERS[opts.encounterId] || Schemas.ENCOUNTERS.whispering_woods_glade;
      this.rematchBossId = opts.rematchBossId || (baseEncounter && baseEncounter.rematchBossId) || null;
      this.rematchParTimes = opts.rematchParTimes || (baseEncounter && baseEncounter.parTimes) || null;
      this.rematchBestTime =
        opts.rematchBestTime !== undefined && opts.rematchBestTime !== null
          ? Number(opts.rematchBestTime)
          : null;
      this.comboTrial = opts.comboTrialId && ComboTrials
        ? ComboTrials.createTrialRuntime(opts.comboTrialId)
        : null;
      this.onComboTrialComplete = typeof opts.onComboTrialComplete === 'function' ? opts.onComboTrialComplete : null;
      this.tacticsProfile = (opts.heroStats && opts.heroStats.companionTacticsProfile)
        || (opts.companionTactics && CompanionTactics ? CompanionTactics.compileTacticsProfile(opts.companionTactics) : null)
        || (CompanionTactics ? CompanionTactics.compileTacticsProfile(null) : null);
      this.tacticsEmergencyMendCd = 0;
      this.tacticsInterceptCd = 0;
      this.tacticsProcsTriggered = 0;
      this.trialTempElement = null;
      if (this.comboTrial && this.comboTrial.sparringMode === 'reaction') {
        const curEl = opts.hero && opts.hero.weapon && opts.hero.weapon.infusedElement;
        if (!curEl || curEl === 'none' || curEl === 'earth' || curEl === 'wind') {
          this.trialTempElement = 'fire';
        }
      }
      this.bossRushBestTime =
        opts.bossRushBestTime !== undefined && opts.bossRushBestTime !== null
          ? Number(opts.bossRushBestTime)
          : null;
      this.expeditionDepth = opts.expeditionDepth || null;
      this.worldTier = opts.worldTier || 1;
      this.worldCycle = Math.max(1, Number(opts.worldCycle) || 1);
      this.tileMana = opts.tileMana || (opts.tileModifiers && opts.tileModifiers.mana) || null;
      this.instrumentTuning = opts.instrumentTuning || {};
      this.activeAllyMode = opts.activeAllyMode === 'golem' ? 'golem' : 'pet';
      this.ngPlusMode = opts.ngPlusMode || null;
      this.encounter =
        DungeonExpeditions && this.expeditionDepth && !baseEncounter.isBossRematch
          ? Object.assign({}, baseEncounter, {
              waves: DungeonExpeditions.expandEncounterWaves(baseEncounter, { expeditionDepth: this.expeditionDepth }),
            })
          : baseEncounter;
      this.artifact = Schemas.ARTIFACTS[opts.artifactId || this.encounter.artifactId] || Schemas.ARTIFACTS.mossy_stone;
      this.tileModifiers = opts.tileModifiers || { enemyHpMult: 1, enemyAtkMult: 1, lootBonusPct: 0, dominantElement: 'earth' };
      this.heroStats = Object.assign(
        {
          weaponClass: Schemas.WEAPON_CLASSES.sword,
          totalAtk: opts.hero.weapon.baseAtk || 14,
          stMult: 1.0,
          speedMult: 1.0,
          instBonus: 0,
          dayLootBonus: 0,
          critChance: 0.12,
          weaknessMult: 1.25,
        },
        opts.heroStats || {}
      );
      if (typeof this.heroStats.totalAtk === 'number' && this.heroStats.totalAtk > 24) {
        this.heroStats.totalAtk = 24 + Math.round((this.heroStats.totalAtk - 24) * 0.45);
      }
      this.storyBoon = opts.storyBoon || null;
      this.activeSeals = Array.isArray(this.heroStats.challengeSeals) ? this.heroStats.challengeSeals : [];
      if (this.activeSeals.includes('glass_blade')) {
        this.heroStats.totalAtk = Math.round(this.heroStats.totalAtk * 1.20);
      }
      if (this.storyBoon) {
        if (this.storyBoon.atkMult) this.heroStats.totalAtk = Math.round(this.heroStats.totalAtk * this.storyBoon.atkMult);
        if (this.storyBoon.critBonus) this.heroStats.critChance = (this.heroStats.critChance || 0.12) + this.storyBoon.critBonus;
        if (this.storyBoon.speedMult) this.heroStats.speedMult = (this.heroStats.speedMult || 1.0) * this.storyBoon.speedMult;
        if (this.storyBoon.stMult) this.heroStats.stMult = (this.heroStats.stMult || 1.0) * this.storyBoon.stMult;
        if (this.storyBoon.instBonus) this.heroStats.instBonus = (this.heroStats.instBonus || 0) + this.storyBoon.instBonus;
      }
      this.audio = opts.audio || null;
      this.onRumble = typeof opts.onRumble === 'function' ? opts.onRumble : null;
      this.noEncounters = opts.noEncounters !== undefined
        ? Boolean(opts.noEncounters)
        : Boolean(this.audio && typeof this.audio.getNoEncounters === 'function' && this.audio.getNoEncounters());
      this.difficultyManager =
        opts.difficultyManager ||
        (DifficultyManagerMod && (opts.audio || opts.useSharedDda) && typeof DifficultyManagerMod.getShared === 'function'
          ? DifficultyManagerMod.getShared()
          : DifficultyManagerMod && typeof DifficultyManagerMod.createDifficultyManager === 'function'
            ? DifficultyManagerMod.createDifficultyManager()
            : null);
      this.adaptiveDifficulty =
        opts.adaptiveDifficulty !== undefined
          ? Boolean(opts.adaptiveDifficulty)
          : (this.audio && typeof this.audio.getAdaptiveDifficulty === 'function'
              ? this.audio.getAdaptiveDifficulty()
              : true);
      if (this.difficultyManager && typeof this.difficultyManager.setEnabled === 'function') {
        this.difficultyManager.setEnabled(this.adaptiveDifficulty);
      }
      this.skippedEncounterWaves = 0;
      this.heroState = opts.hero;
      this.orchard = opts.orchard || null;
      this.coopEnabled = Boolean(opts.coopEnabled);

      this.status = 'fighting';
      this.stageWidth = 960;
      this.stageHeight = 480;
      this.arenaMaxX = ARENA.maxX;
      this.arenaMinZ = ARENA.minZ;
      this.arenaMaxZ = ARENA.maxZ;
      this.cameraX = 0;
      this.cameraY = 0;
      this.worldScenery = [];
      this.overworldMode = Boolean(opts.overworldMode);
      this.worldState = opts.worldState || null;
      this.worldLandMake = opts.worldLandMake || null;
      this.worldStageId = opts.worldStageId || 'home_village_square';
      this.onOverworldStageChange = typeof opts.onOverworldStageChange === 'function' ? opts.onOverworldStageChange : null;
      this.onOverworldInteract = typeof opts.onOverworldInteract === 'function' ? opts.onOverworldInteract : null;
      this.onOverworldLootBank = typeof opts.onOverworldLootBank === 'function' ? opts.onOverworldLootBank : null;
      this.worldSignpost = null;
      this.worldSignposts = [];
      this.campfireRestCd = 0;
      this.campfirePulseTimer = 0;
      this.interactPortal = null;
      this.overworldStage = null;
      this.overworldRegion = null;
      this.overworldLockToastCd = 0;
      this.overworldTrailCleared = false;
      this.overworldHadWild = false;
      this.overworldMinimap = null;
      this.paused = false;
      this.ringMenuOpen = false;
      this.ringCursor = 0;
      this.ringAngle = 0;
      this.ringTargetAngle = 0;
      this.ringOpenProgress = 0;
      this.waveIdx = 0;
      this.multiRoom = Boolean(opts.multiRoom) && !this.encounter.isEndless && !this.encounter.isDojo;
      this.roomCleared = false;
      this.roomTransitionTimer = 0;
      this.exitPortal = null;
      this.roomExits = { east: null, north: null, west: null, south: null };
      this.pressurePlates = [];
      this.shortcutWalls = [];
      this.arenaHazards = [];
      this.dungeonBranch = this.multiRoom
        ? {
            currentRoomId: 'main_0',
            mainWaveCount: (this.encounter.waves || []).length,
            mainWaveIdx: 0,
            visited: { main_0: true },
            cleared: {},
            northUnlocked: false,
            westUnlocked: false,
            shrineUsed: false,
            secretLooted: false,
          }
        : null;
      this.feelSettings = {
        shakeIntensity: (opts.feelSettings && opts.feelSettings.shakeIntensity) || 'normal',
        reducedFlash: Boolean(opts.feelSettings && opts.feelSettings.reducedFlash),
      };
      this.questStartBanner = opts.questTitle
        ? {
            title: opts.questTitle,
            npc: opts.questNpc || '',
            portrait: opts.questPortrait || null,
            timer: 2.5,
            maxTimer: 2.5,
          }
        : null;
      this.dominantSpiritId = (this.tileModifiers && this.tileModifiers.dominantSpirit) || 'wisp';
      this.dominantSpiritMeta =
        (Schemas.MANA_SPIRIT_META && Schemas.MANA_SPIRIT_META[this.dominantSpiritId]) ||
        { id: 'wisp', name: 'Wisp', icon: '☀', color: '#ffe066', ambientTint: 'rgba(255,236,153,0.10)', boon: '' };
      this.enemyLevel = (this.tileModifiers && this.tileModifiers.enemyLevel) || 1;
      this.aggressionMult = (this.tileModifiers && this.tileModifiers.aggressionMult) || 1.0;
      this.rareDropBonusPct = (this.tileModifiers && this.tileModifiers.rareDropBonusPct) || 0;
      this.dryadRegenTimer = 3.0;
      this.endlessFloor = 1;
      this.dailySeedKey = (this.encounter.isEndless && typeof opts.dailySeedKey === 'string' && opts.dailySeedKey) ? opts.dailySeedKey : null;
      this.dailySpireBest = (this.dailySeedKey && typeof opts.dailySpireBest === 'number' && Number.isFinite(opts.dailySpireBest)) ? opts.dailySpireBest : 0;
      this.dailyMutator = (this.dailySeedKey && DailyChallenges && typeof DailyChallenges.getDailySpireMutator === 'function')
        ? DailyChallenges.getDailySpireMutator(this.dailySeedKey)
        : null;
      if (this.dailyMutator) {
        if (this.dailyMutator.heroAtkMult && this.dailyMutator.heroAtkMult !== 1.0) {
          this.heroStats.totalAtk = Math.max(1, Math.round((this.heroStats.totalAtk || 14) * this.dailyMutator.heroAtkMult));
        }
        if (this.dailyMutator.heroSpeedMult && this.dailyMutator.heroSpeedMult !== 1.0) {
          this.heroStats.speedMult = (this.heroStats.speedMult || 1.0) * this.dailyMutator.heroSpeedMult;
        }
        if (this.dailyMutator.stChargeMult && this.dailyMutator.stChargeMult !== 1.0) {
          this.heroStats.stMult = (this.heroStats.stMult || 1.0) * this.dailyMutator.stChargeMult;
        }
        if (this.dailyMutator.critBonus) {
          this.heroStats.critChance = Math.min(0.95, (this.heroStats.critChance || 0.12) + this.dailyMutator.critBonus);
        }
      }

      // Living 6x6 World Events: Rift Anomaly, Caravan Defense, or Elemental Ley-Line Surge Boon
      this.worldEventContext = null;
      this.worldEventElemDmgMult = 1.0;
      this.worldEventStaggerMult = 1.0;
      this.jumiProfile = (this.heroStats && this.heroStats.jumiProfile) || null;
      this.jumiProcCooldowns = {};
      this.jumiProcFlashTimer = 0;
      this.jumiProcFlashColor = '#72efdd';
      this.awakeningProfile = (this.heroStats && this.heroStats.awakeningProfile) || null;
      this.sanctuaryProfile = (this.heroStats && this.heroStats.sanctuaryProfile) || null;
      this.petColProfile = (this.heroStats && this.heroStats.petColProfile) || null;
      this.estateProfile = (this.heroStats && this.heroStats.estateProfile) || null;
      this.arcanaProfile = (this.heroStats && this.heroStats.arcanaProfile) || null;
      this.skyshipProfile = (this.heroStats && this.heroStats.skyshipProfile) || null;
      this.alchemyProfile = (this.heroStats && this.heroStats.alchemyProfile) || null;
      this.villageProfile = (this.heroStats && this.heroStats.villageProfile) || null;
      this.concertProfile = (this.heroStats && this.heroStats.concertProfile) || null;
      this.starForgeProfile = (this.heroStats && this.heroStats.starForgeProfile) || null;
      this.hofProfile = (this.heroStats && this.heroStats.hofProfile) || null;
      this.fishingProfile = (this.heroStats && this.heroStats.fishingProfile) || null;
      this.buildProfile = (this.heroStats && this.heroStats.buildProfile) || null;
      this.festivalProfile = (this.heroStats && this.heroStats.festivalProfile) || null;
      this.heroClassProfile = (this.heroStats && this.heroStats.heroClassProfile) || null;
      this.classTraitCd = 0;
      this.classBastionEmpowered = false;
      this.spellGrimoireProfile = (this.heroStats && this.heroStats.spellGrimoireProfile) || null;
      this.spellGrimoireState = opts.spellGrimoire || null;
      this.spellSlotCds = [0, 0];
      this.lastSpellCast = null;
      this.spellVfx = [];
      this.bossSoulProfile = (this.heroStats && this.heroStats.bossSoulProfile) || null;
      this.bossSoulsState = opts.bossSouls || null;
      this.bossSoulCd = 0;
      this.bossSoulVfx = [];
      this.armorSmithyProfile = (this.heroStats && this.heroStats.armorSmithyProfile) || null;
      this.armorPrismShieldMax = (this.armorSmithyProfile && this.armorSmithyProfile.prismShieldHp) || 0;
      this.armorPrismShield = this.armorPrismShieldMax;
      this.armorTraitCd = 0;
      this.armorVfx = [];
      this.crucibleMatch = (this.encounter && this.encounter.isCrucible && this.encounter.crucibleMatch) || null;
      this.crucibleSynergyCd = this.crucibleMatch ? 8.5 : 999;
      this.crucibleVengeanceTriggered = false;
      this.crucibleSynergyCount = 0;
      this.bondParlorProfile = (this.heroStats && this.heroStats.bondParlorProfile) || null;
      this.bondParlorState = opts.bondParlor || null;
      this.guestEncoreBuff = null;
      this.guestUniteVfx = [];
      this.greenhouseProfile = (this.heroStats && this.heroStats.greenhouseProfile) || null;
      this.shrineProfile = (this.heroStats && this.heroStats.shrineProfile) || null;
      this.ulkanMinesProfile = (this.heroStats && this.heroStats.ulkanMinesProfile) || null;
      this.geoAcademyProfile = (this.heroStats && this.heroStats.geoAcademyProfile) || null;
      this.geoAcademyState = opts.geoAcademy || null;
      this.geoSigilCd = 0;
      this.geoSigilHits = 0;
      this.geoSigilVfx = [];
      this.geoSigilGoldEarned = 0;
      this.bazaarProfile = (this.heroStats && this.heroStats.bazaarProfile) || null;
      this.bazaarState = opts.niccoloBazaar || null;
      this.bazaarSignetCd = 0;
      this.bazaarSignetVfx = [];
      this.bazaarGoldEarned = 0;
      this.sandboxOptions = (this.encounter && this.encounter.isSandbox && this.encounter.sandboxOptions) || null;
      this.starConduitCd = 0;
      this.alchemySatchel = opts.alchemySatchel || null;
      this.elixirBuff = null;
      this.skyBarrageFired = false;
      this.phoenixRebirthUsed = false;
      this.arcanaGraceCd = 0;
      this.guildAffixes = (this.encounter && this.encounter.isGuildContract && this.encounter.guildAffixes) || null;

      // Branching Mana Tree Labyrinth Boons & Cursed Relics
      this.labyrinthModifiers = (this.encounter && this.encounter.isLabyrinth && this.encounter.labyrinthModifiers) ? this.encounter.labyrinthModifiers : null;
      this.labyrinthTier = (this.encounter && this.encounter.isLabyrinth && this.encounter.labyrinthTier) || 0;
      this.labyrinthStaggerMult = 1.0;
      if (this.labyrinthModifiers) {
        const lm = this.labyrinthModifiers;
        if (lm.heroAtkMult && lm.heroAtkMult !== 1.0) {
          this.heroStats.totalAtk = Math.max(1, Math.round((this.heroStats.totalAtk || 14) * lm.heroAtkMult));
        }
        if (lm.heroSpeedMult && lm.heroSpeedMult !== 1.0) {
          this.heroStats.speedMult = (this.heroStats.speedMult || 1.0) * lm.heroSpeedMult;
        }
        if (lm.stChargeMult && lm.stChargeMult !== 1.0) {
          this.heroStats.stMult = (this.heroStats.stMult || 1.0) * lm.stChargeMult;
        }
        if (lm.critBonus) {
          this.heroStats.critChance = Math.min(0.95, (this.heroStats.critChance || 0.12) + lm.critBonus);
        }
        if (lm.defBonus) {
          this.heroStats.totalDef = (this.heroStats.totalDef || 0) + lm.defBonus;
        }
        if (lm.hpRegen) {
          this.heroStats.hpRegen = Number(((this.heroStats.hpRegen || 0) + lm.hpRegen).toFixed(2));
        }
        if (lm.staggerMult && lm.staggerMult > 1.0) {
          this.labyrinthStaggerMult = lm.staggerMult;
        }
      }
      if (this.encounter && this.encounter.worldEventKind === 'rift' && this.encounter.anomaly) {
        const an = this.encounter.anomaly;
        this.worldEventContext = { kind: 'rift', anomaly: an };
        if (an.heroAtkMult && an.heroAtkMult !== 1.0) {
          this.heroStats.totalAtk = Math.max(1, Math.round((this.heroStats.totalAtk || 14) * an.heroAtkMult));
        }
        if (an.heroSpeedMult && an.heroSpeedMult !== 1.0) {
          this.heroStats.speedMult = (this.heroStats.speedMult || 1.0) * an.heroSpeedMult;
        }
        if (an.stChargeMult && an.stChargeMult !== 1.0) {
          this.heroStats.stMult = (this.heroStats.stMult || 1.0) * an.stChargeMult;
        }
        if (an.critBonus) {
          this.heroStats.critChance = Math.min(0.95, (this.heroStats.critChance || 0.12) + an.critBonus);
        }
        if (an.elemDmgMult && an.elemDmgMult > 1.0) this.worldEventElemDmgMult = an.elemDmgMult;
        if (an.staggerMult && an.staggerMult > 1.0) this.worldEventStaggerMult = an.staggerMult;
      } else if (this.encounter && this.encounter.worldEventKind === 'caravan_defense') {
        this.worldEventContext = { kind: 'caravan_defense' };
      } else {
        const surgeEff = opts.leyLineSurge || (this.tileModifiers && this.tileModifiers.leyLineSurge) || null;
        if (surgeEff && !this.encounter.isBossRush && !this.encounter.isBossRematch && !this.encounter.isDojo && !this.encounter.isEndless && !this.encounter.isGuildContract) {
          this.worldEventContext = { kind: 'surge', surge: surgeEff };
          this.heroStats.stMult = (this.heroStats.stMult || 1.0) * (surgeEff.stChargeMult || 1.25);
          this.worldEventElemDmgMult = surgeEff.elemDmgMult || 1.2;
        }
      }
      this.spireBlessings = [];
      this.pendingSpireDraft = null;
      this.onSpireDraftReady = typeof opts.onSpireDraftReady === 'function' ? opts.onSpireDraftReady : null;
      this.waveBannerTimer = 1.6;
      this.bossIntro = null;
      this.bossPhaseCutIn = null;
      this.slashRibbons = [];
      this.time = 0;
      this.regenAccum = 0;
      this.hitstop = 0;
      this.hitstopFlash = 0;
      this.shake = 0;
      this.shakeDirX = 0;
      this.shakeDirY = 0;
      this.zoomPulse = 0;
      this.specialBannerTimer = 0;
      this.specialBannerText = '';
      this.specialBannerColor = '#ffe066';
      this.sparkBannerTimer = 0;
      this.sparkBannerText = '';
      this.sparkBannerSub = '';
      this.crystalPitchStep = 0;
      this.crystalPitchTimer = 0;

      // Milestone 1 & 3: Equipable Abilities (9 total), 4-Slot ST Deck & Multi-Ability Spark Chains
      const defaultUses = { lunge: 0, backflip: 0, guard: 0, jump: 0, roll: 0, grapple: 0, counter: 0, double_jump: 0, spin: 0 };
      if (this.heroState) {
        if (!Array.isArray(this.heroState.abilitySlots)) this.heroState.abilitySlots = ['lunge', 'backflip', 'guard', 'jump'];
        this.heroState.abilityUses = Object.assign({}, defaultUses, this.heroState.abilityUses || {});
        if (!Array.isArray(this.heroState.unlockedSTs)) this.heroState.unlockedSTs = [];
        if (!Array.isArray(this.heroState.stSlots)) this.heroState.stSlots = [null, null, null, null];
        if (typeof this.heroState.activeSTSlot !== 'number') this.heroState.activeSTSlot = 0;
        if (this.heroState.activeSTId === undefined) this.heroState.activeSTId = null;
      }
      this.abilitySlots = (this.heroState && this.heroState.abilitySlots) || ['lunge', 'backflip', 'guard', 'jump'];
      this.abilityUses = (this.heroState && this.heroState.abilityUses) || Object.assign({}, defaultUses);
      this.unlockedSTs = (this.heroState && this.heroState.unlockedSTs) || [];
      this.stSlots = (this.heroState && this.heroState.stSlots) || [null, null, null, null];
      this.activeSTSlot = (this.heroState && this.heroState.activeSTSlot) || 0;
      this.activeSTId = (this.heroState && this.heroState.activeSTId) || null;

      const classHpAdd = ((this.heroStats && this.heroStats.classBonusHp) || 0) + ((this.heroStats && this.heroStats.spellBonusHp) || 0) + ((this.heroStats && this.heroStats.bossSoulBonusHp) || 0) + ((this.heroStats && this.heroStats.armorSmithyBonusHp) || 0) + ((this.heroStats && this.heroStats.crucibleBonusHp) || 0) + ((this.heroStats && this.heroStats.bondParlorBonusHp) || 0) + ((this.heroStats && this.heroStats.greenhouseBonusHp) || 0) + ((this.heroStats && this.heroStats.shrineBonusHp) || 0) + ((this.heroStats && this.heroStats.ulkanMinesBonusHp) || 0) + ((this.heroStats && this.heroStats.geoAcademyBonusHp) || 0) + ((this.heroStats && this.heroStats.bazaarBonusHp) || 0) + ((this.heroStats && this.heroStats.storyChronicleBonusHp) || 0);
      const baseHeroMaxHp = (this.heroState.maxHp || 100) + classHpAdd;
      const boonHeal = this.storyBoon && this.storyBoon.healPct
        ? Math.round(baseHeroMaxHp * this.storyBoon.healPct)
        : 0;
      const sealMaxHp = this.activeSeals.includes('glass_blade')
        ? Math.max(40, Math.round(baseHeroMaxHp * 0.75))
        : baseHeroMaxHp;
      const effMaxHp = (this.encounter && this.encounter.isLabyrinth && this.encounter.labyrinthRunMaxHp)
        ? Math.max(40, Math.round(this.encounter.labyrinthRunMaxHp))
        : (this.dailyMutator && this.dailyMutator.heroHpMult && this.dailyMutator.heroHpMult !== 1.0)
          ? Math.max(40, Math.round(sealMaxHp * this.dailyMutator.heroHpMult))
          : sealMaxHp;
      const startHp = (this.encounter && this.encounter.isLabyrinth && this.encounter.labyrinthRunHp)
        ? Math.max(1, Math.min(effMaxHp, Math.round(this.encounter.labyrinthRunHp)))
        : Math.min(effMaxHp, (this.heroState.hp || baseHeroMaxHp) + classHpAdd + boonHeal);
      const startSt = Math.min(100, (this.encounter.isDojo ? 100 : 40) + ((this.storyBoon && this.storyBoon.startSt) || 0));

      this.player = {
        x: 210,
        z: 365,
        y: 0,
        vy: 0,
        facing: 1,
        hp: startHp,
        maxHp: effMaxHp,
        st: startSt,
        state: 'idle',
        stateTimer: 0,
        attackPhase: 'none',
        attackElapsed: 0,
        attackSpec: null,
        didHeavyLunge: false,
        comboStep: 0,
        comboWindow: 0,
        dashCd: 0,
        backflipCd: 0,
        jumpCd: 0,
        rollCd: 0,
        grappleCd: 0,
        counterCd: 0,
        spinCd: 0,
        airJumpsUsed: 0,
        counterStanceTimer: 0,
        rollVx: 0,
        rollVz: 0,
        instCd: 0,
        invuln: 0,
        guardTime: 0,
        guardSessionCounted: false,
        backflipVx: 0,
        shadowstepCritTimer: 0,
        overdriveTimer: 0,
        overdriveCd: 0,
        chargeTime: 0,
        chargeFlashPlayed: false,
        isChargedStrike: false,
        isDashStrike: false,
        hitIds: new Set(),
        afterimages: [],
        bladeTrail: [],
        slashVisual: null,
        animPhase: 0,
        prevFacing: 1,
        turnSquash: 0,
        moveBlend: 0,
        combatAlert: 0,
        attackFollowThrough: 0,
        velLean: 0,
        parryFlashTimer: 0,
        guardImpactTimer: 0,
        hitRecoil: 0,
        bladeMoteCd: 0,
        idleDuration: 0,
        jumpRingTimer: 0,
        velX: 0,
        velZ: 0,
        prevX: 210,
        prevZ: 365,
        scarfNodes: [
          { x: 204, y: 315 },
          { x: 194, y: 318 },
          { x: 184, y: 322 },
          { x: 174, y: 327 },
          { x: 164, y: 332 },
        ],
        scarfNodes2: [
          { x: 204, y: 318 },
          { x: 195, y: 324 },
          { x: 186, y: 330 },
          { x: 177, y: 336 },
        ],
      };

      const corralOpt = opts.corral || { activeSpecies: 'rabite', petLevel: 1, petBond: 1, customPetName: '', evolved: false };
      const petDef = Schemas.PET_SPECIES[corralOpt.activeSpecies] || Schemas.PET_SPECIES.rabite;
      const pcActive = this.petColProfile && this.petColProfile.activePet && this.petColProfile.activePet.id === petDef.id ? this.petColProfile.activePet : null;
      const petStage = pcActive ? pcActive.stage : (corralOpt.evolved ? 2 : 1);
      const isEvolved = Boolean(corralOpt.evolved) || petStage >= 2;
      const petMaxHp = 75 + (corralOpt.petLevel || 1) * 10 + (petStage - 1) * 25;
      this.companion = {
        species: petDef.id,
        stage: petStage,
        evolved: isEvolved,
        bond: Math.max(1, Math.min(5, corralOpt.petBond || 1)),
        name: corralOpt.customPetName || (pcActive ? pcActive.name : (isEvolved ? petDef.evolvedName : petDef.name)),
        icon: pcActive ? pcActive.icon : (isEvolved ? petDef.evolvedIcon : petDef.icon),
        level: corralOpt.petLevel || 1,
        hp: petMaxHp,
        maxHp: petMaxHp,
        downed: false,
        reviveTimer: 0,
        reviveProgress: 0,
        invuln: 0,
        supportHealCd: 4.5,
        syncCd: 0,
        x: 155,
        z: 390,
        y: 0,
        facing: 1,
        hopPhase: 0,
        attackCd: 0.9,
        lungeTimer: 0,
      };

      const golemOpt = opts.golem;
      const golemTierNames = ['Brass Golem', 'Mythril Golem', 'Adamant Golem'];
      this.golem = golemOpt && golemOpt.built
        ? {
            built: true,
            tier: golemOpt.tier || 1,
            logic: golemOpt.logic || 'striker',
            logicGrid: golemOpt.logicGrid || null,
            name: golemOpt.customGolemName || golemTierNames[(golemOpt.tier || 1) - 1] || 'Brass Golem',
            x: 168,
            z: 332,
            y: 0,
            facing: 1,
            attackCd: 1.0,
            punchAnim: 0,
            marchPhase: 0,
            healPulseTimer: 5.0,
          }
        : null;
      this.allyProfile =
        CompanionSync && typeof CompanionSync.compileAllyProfile === 'function'
          ? CompanionSync.compileAllyProfile(opts.corral, this.golem, this.activeAllyMode)
          : null;
      if (this.golem && this.allyProfile && this.allyProfile.mode === 'golem') {
        this.golem.compiled = this.allyProfile.compiled;
        this.golem.hasBeam = this.allyProfile.hasBeam;
        this.golem.atkBonus = this.allyProfile.atkBonus;
        this.golem.defBonus = this.allyProfile.defBonus;
        this.golem.speedBonus = this.allyProfile.speedBonus;
        this.golem.staggerBonus = this.allyProfile.staggerBonus;
        this.golem.aggroPull = this.allyProfile.aggroPull;
        this.golem.healPulse = this.allyProfile.healPulse || 0;
        this.golem.stChargeBonus = this.allyProfile.stChargeBonus || 0;
        this.golem.gravitySlow = this.allyProfile.gravitySlow || 0;
      }

      this.synchroActive = false;
      this.synchroTarget = null; // 'pet' | 'golem' | 'p2' | null
      this.corral = opts.corral || null;
      const savedStance = this.corral && this.corral.companionStance;
      this.allyStance =
        savedStance === 'guard' || savedStance === 'looter' || savedStance === 'assault'
          ? savedStance
          : savedStance === 'support'
            ? 'looter'
            : 'assault'; // Step 18 + Milestone 4 persisted stance!
      this.guardHealTimer = 4.0;

      // Phase 4: Optional Recruitable Story Guest (fights simultaneously alongside Pet or Golem!)
      const sg = opts.storyGuest;
      this.storyGuest = sg && sg.id
        ? {
            id: sg.id,
            name: sg.name,
            icon: sg.icon || '✨',
            portrait: sg.portrait || null,
            role: sg.role || 'support',
            roleLabel: sg.roleLabel || 'Ally',
            element: sg.element || 'light',
            color: sg.color || '#e6b85c',
            accent: sg.accent || '#ffe066',
            level: sg.level || 1,
            hp: sg.hp || 90,
            maxHp: sg.maxHp || 90,
            atk: sg.atk || 11,
            actionCd: 1.2,
            baseActionCd: sg.actionCd || 2.8,
            supportCd: 3.8,
            baseSupportCd: sg.supportCd || 7.0,
            x: 120,
            z: 356,
            y: 0,
            facing: 1,
            bobPhase: 0,
            lungeTimer: 0,
            downed: false,
            reviveProgress: 0,
            invuln: 0,
            syncCd: 0,
            hitFlash: 0,
            scaleX: 1,
            scaleY: 1,
            barkAction: sg.barkAction || '',
            barkAttack: sg.barkAttack || '',
            barkRevive: sg.barkRevive || '',
            syncBark: sg.syncBark || '',
            uniteArt: sg.uniteArt || null,
            lastBark: '',
          }
        : null;
      this.petCheerCd = 0; // Step 28: Active Pet Cheer Surge ([G] key, 11s cooldown!)
      this.spiritSummonCharges = 1 + Math.min(2, opts.spiritCoins || 0); // Step 29: Elemental Spirit Call ([C] key!)
      this.spiritSummonCd = 0;
      this.spiritSummonVisual = null;
      this.crystalChainCount = 0; // Step 29: Mana Crystal Surge Chains (3+ within 3.5s -> +15 ST, +8 HP, Speed Rush!)
      this.crystalChainTimer = 0;
      this.crystalRushTimer = 0;
      this.secondWindUsed = false; // Step 30: Miracle Second Wind Survival (1x per battle if ST >= 50!)
      this.actionBuffer = {};      // 150ms simulation-time input buffer (no dropped presses during recovery/hitstop!)
      this.bufferWindow = 0.15;

      // Step 5: Optional Drop-In Player 2 Co-Op Buddy ("Lumi")
      this.player2 = this.coopEnabled
        ? {
            name: 'Lumi (P2)',
            x: 185,
            z: 335,
            y: 0,
            facing: 1,
            hp: 95,
            maxHp: 95,
            state: 'idle',
            stateTimer: 0,
            dashCd: 0,
            invuln: 0,
            reviveTimer: 0,
            hitIds: new Set(),
            slashVisual: null,
            animPhase: 0,
            ribbonNodes: [
              { x: 179, y: 285 },
              { x: 169, y: 288 },
              { x: 159, y: 292 },
              { x: 149, y: 297 },
              { x: 139, y: 302 },
            ],
          }
        : null;

      // Step 4: Combo Counter & Style Rank Meter
      this.comboCount = 0;
      this.maxCombo = 0;
      this.comboTimer = 0;

      this.enemies = [];
      this.projectiles = []; // Friendly wind notes & Boss Rose-Orbs!
      this.crystals = [];
      this.arenaPickups = []; // Step 12: Interactive Glowing Mana Berries (+20 HP & +25 ST!)
      this.arenaProps = [];   // Step 16: Destructible Storybook Arena Props (Urns, Braziers, Shrooms, Pillars!)
      this.treasureChests = []; // Step 19: Interactive Storybook Treasure Chests!
      this.groundSigils = [];   // Step 19: Expanding Elemental Mana Rune Sigils!
      this.meteorStrikes = [];  // Step 22: Boss Phase II/III Telegraphed Meteor Circles!
      this.meteorCd = 4.2;
      this.manaWell = null;     // Step 21: Interactive Elemental Mana Well (stand inside 1.1s for +30 ST & +15 HP!)
      this.manaWellCd = 8.0;
      this.particles = [];
      this.impactSparks = [];
      this.groundImpacts = [];
      this.footprints = [];
      this.dissolves = [];
      this.floatingTexts = [];
      this.defeatedCounts = {};
      this.collectedLoot = { gold: 0, xp: 0, spiritCoins: 0, materials: {}, essences: {}, forgeMaterials: {}, spiritEssences: {} };

      // Step 7: Hovering Elemental Mana Spirit (charmable with [I] Mana Instrument!)
      const domEl = this.tileModifiers.dominantElement || 'light';
      const elMeta = Schemas.ELEMENT_META[domEl] || Schemas.ELEMENT_META.light;
      this.weather = (Schemas.MANA_WEATHER && Schemas.MANA_WEATHER[domEl]) || { id: domEl, name: 'Calm Mana Breeze', icon: '✨', color: '#ffe88a', boon: '' };
      this.ambientSpiritHarvested = false;
      this.companionSyncWindow = null;
      this.lastCompanionBark = null;
      this.stats = { damageDealt: 0, peakHit: 0, critsLanded: 0, airJuggles: 0, shadowsteps: 0, propsSmashed: 0, reactionsTriggered: 0, spiritCallsUsed: 0, spellsCast: 0, spellweavesTriggered: 0, parriesLanded: 0, instrumentsPlayed: 0, uniteArtsUsed: 0, spiritsCharmed: 0, totalKills: 0, xpCrystalsCollected: 0, stSparksUnlocked: 0, companionSyncFollowUps: 0, jumiProcsTriggered: 0, awakenedFinishersUsed: 0 };
      this.manaSpirit =
        (this.tileModifiers.totalMana || 0) >= 3 || this.encounter.isBossRush || this.encounter.isBossRematch || (this.storyBoon && this.storyBoon.forceSpirit)
          ? {
              element: domEl,
              name: elMeta.spirit,
              icon: elMeta.icon,
              color: elMeta.color,
              x: 475,
              z: 312,
              bobPhase: 0,
              charmed: false,
            }
          : null;

      if (this.overworldMode) {
        this.loadOverworldStage(this.worldStageId, null, opts.spawnX, opts.spawnZ);
      } else {
        this._spawnWave(0);
      }
    }

    /** Expansive 2.5D Continent: Load an interconnected Overworld Stage with N/S/E/W trail exits, signposts, optional wildlife & Dungeon/Home portal */
    loadOverworldStage(stageId, fromDir, customX, customZ) {
      if (!WorldContinent) return false;
      const info = WorldContinent.getStageDisplayInfo(this.worldState, stageId, { Schemas });
      const st = info.stage;
      const reg = info.region;
      const stageW = typeof WorldContinent.getStageWidth === 'function' ? WorldContinent.getStageWidth(st.id) : 2400;
      const stageH = typeof WorldContinent.getStageHeight === 'function' ? WorldContinent.getStageHeight(st.id) : 1440;
      const midX = Math.round(stageW / 2);
      const midZ = Math.round(stageH / 2);
      this.stageWidth = stageW;
      this.stageHeight = stageH;
      this.arenaMaxX = stageW - 60;
      this.arenaMinZ = 148;
      this.arenaMaxZ = stageH - 76;
      this.worldScenery = typeof WorldContinent.getStageScenery === 'function' ? WorldContinent.getStageScenery(st.id) : [];
      this.worldStageId = st.id;
      this.overworldStage = st;
      this.overworldRegion = reg;
      this.roomCleared = true;
      this.multiRoom = false;
      this.exitPortal = null;
      this.pressurePlates = [];
      this.shortcutWalls = [];
      this.arenaHazards = [];
      this.projectiles = [];
      this.meteorStrikes = [];
      this.crystals = [];
      this.arenaPickups = [];
      this.arenaProps = [];
      this.treasureChests = [];
      this.groundSigils = [];
      this.enemies = [];
      this.impactSparks = [];
      this.groundImpacts = [];
      this.footprints = [];
      this.dissolves = [];
      this.overworldTrailCleared = false;
      this.overworldHadWild = false;

      // Configure painted stage backdrop, element & weather for WatercolorRenderer
      this.artifact = {
        id: st.artifactId || st.id,
        name: info.artifact ? info.artifact.name : st.name,
        landName: st.name,
        landType: st.kind,
        primaryElement: info.element,
        bgImage: info.bgImage,
        palette: info.palette,
      };
      this.encounter = Object.assign({}, this.encounter, {
        title: `${reg.icon} ${st.name}`,
        artifactId: st.artifactId || st.id,
      });
      this.enemyLevel = info.enemyLevel || 1;
      const elMeta = Schemas.ELEMENT_META[info.element] || Schemas.ELEMENT_META.light;
      this.weather = (Schemas.MANA_WEATHER && Schemas.MANA_WEATHER[info.element]) || {
        id: info.element,
        name: `${reg.shortName} Breeze`,
        icon: reg.icon,
        color: reg.color,
        boon: reg.desc,
      };
      this.dominantSpiritId = (info.tile && info.tile.modifiers && info.tile.modifiers.dominantSpirit) || 'wisp';
      this.dominantSpiritMeta =
        (Schemas.MANA_SPIRIT_META && Schemas.MANA_SPIRIT_META[this.dominantSpiritId]) ||
        { id: 'wisp', name: 'Wisp', icon: '☀', color: '#ffe066', ambientTint: 'rgba(255,236,153,0.08)', boon: '' };

      // Position Hero based on entry direction or custom spawn across the sprawling 2D open field
      let sx = typeof customX === 'number' ? customX : midX;
      let sz = typeof customZ === 'number' ? customZ : midZ + 58;
      let facing = 1;
      if (fromDir === 'east')       { sx = 144;          sz = midZ;        facing = 1; }
      else if (fromDir === 'west')  { sx = stageW - 144; sz = midZ;        facing = -1; }
      else if (fromDir === 'north') { sx = midX;         sz = stageH - 138; facing = 1; }
      else if (fromDir === 'south') { sx = midX;         sz = 216;         facing = 1; }
      this.player.x = clamp(sx, ARENA.minX + 20, this.arenaMaxX - 20);
      this.player.z = clamp(sz, this.arenaMinZ + 12, this.arenaMaxZ - 12);
      this.player.y = 0;
      this.player.vy = 0;
      this.player.facing = facing;
      this.player.state = 'idle';
      this.player.stateTimer = 0;
      this.player.attackPhase = 'none';
      this.player.prevX = this.player.x;
      this.player.prevZ = this.player.z;
      this.player.prevFacing = facing;
      this.player.turnSquash = 0;
      this.player.bladeTrail = [];
      this.player.scarfNodes = Array.from({ length: 5 }, (_, si) => ({
        x: this.player.x - facing * (10 + si * 9),
        y: this.player.z - 52 + si * 4,
      }));
      this.cameraX = clamp(this.player.x - 480, 0, Math.max(0, stageW - 960));
      this.cameraY = clamp(this.player.z - 265, 0, Math.max(0, stageH - 480));

      if (this.companion) {
        this.companion.x = clamp(this.player.x - facing * 42, ARENA.minX + 10, this.arenaMaxX - 10);
        this.companion.z = clamp(this.player.z + 22, this.arenaMinZ + 6, this.arenaMaxZ - 6);
        this.companion.facing = facing;
        if (this.companion.downed) this.healOrReviveCompanion(40);
      }
      if (this.golem) {
        this.golem.x = clamp(this.player.x - facing * 50, ARENA.minX + 10, this.arenaMaxX - 10);
        this.golem.z = clamp(this.player.z - 20, this.arenaMinZ + 6, this.arenaMaxZ - 6);
        this.golem.facing = facing;
      }
      if (this.storyGuest) {
        this.storyGuest.x = clamp(this.player.x - facing * 64, ARENA.minX + 10, this.arenaMaxX - 10);
        this.storyGuest.z = clamp(this.player.z + 6, this.arenaMinZ + 6, this.arenaMaxZ - 6);
        this.storyGuest.facing = facing;
      }
      if (this.player2) {
        this.player2.x = clamp(this.player.x - facing * 34, ARENA.minX + 10, this.arenaMaxX - 10);
        this.player2.z = clamp(this.player.z - 16, this.arenaMinZ + 6, this.arenaMaxZ - 6);
      }

      // Signposts near West, Center Crossroads & East trailheads across the open field
      this.worldSignposts = st.signText
        ? [
            { x: 256, z: midZ - 58, text: st.signText, near: false },
            { x: midX - 135, z: midZ + 64, text: st.signText, near: false },
            ...(stageW >= 1600 ? [{ x: stageW - 256, z: midZ - 58, text: st.signText, near: false }] : []),
          ]
        : [];
      this.worldSignpost = this.worldSignposts[0] || null;
      this.refreshOverworldStageMeta();

      // Destructible scenic roadside & off-road props across the 2D field
      const propPool = ['urn', 'shroom', 'brazier', 'pillar'];
      const propCoords = st.peaceful
        ? [{ x: 460, z: midZ + 120 }, { x: stageW - 460, z: midZ - 110 }]
        : [
            { x: 430, z: Math.round(stageH * 0.28) },
            { x: Math.round(stageW * 0.36), z: Math.round(stageH * 0.76) },
            { x: Math.round(stageW * 0.65), z: Math.round(stageH * 0.26) },
            { x: stageW - 410, z: Math.round(stageH * 0.74) },
          ];
      propCoords.forEach((pc, i) => {
        this.arenaProps.push({
          id: `ow_prop_${st.id}_${i}`,
          kind: propPool[(i + st.wx + st.wy) % propPool.length],
          x: pc.x,
          z: clamp(pc.z, this.arenaMinZ + 30, this.arenaMaxZ - 30),
          intact: true,
        });
      });

      // Off-road Scenic Treasure Chest (tucked in a meadow/grove pocket to reward exploring!)
      if (WorldContinent.isTrailChestAvailable(this.worldState, st.id)) {
        this._spawnTreasureChest(Math.round(stageW * 0.76), Math.round(stageH * 0.28));
      }

      // Hovering Elemental Mana Spirit drifting in a scenic off-road clearing
      this.manaSpirit = !st.peaceful
        ? {
            element: info.element,
            name: elMeta.spirit,
            icon: elMeta.icon,
            color: elMeta.color,
            x: Math.round(stageW * 0.28),
            z: Math.round(stageH * 0.74),
            bobPhase: 0,
            charmed: false,
          }
        : null;

      // Wild Arena Mana Berries in sunlit glades across the colossal open field
      if (!st.peaceful) {
        this.arenaPickups.push({
          x: Math.round(stageW * 0.22),
          z: Math.round(stageH * 0.25),
          bobPhase: 0,
        });
        if (stageW >= 4000) {
          this.arenaPickups.push({
            x: Math.round(stageW * 0.78),
            z: Math.round(stageH * 0.75),
            bobPhase: 1.8,
          });
        }
        if (stageW >= 6000) {
          this.arenaPickups.push({
            x: Math.round(stageW * 0.76),
            z: Math.round(stageH * 0.24),
            bobPhase: 3.4,
          });
        }
      }

      // Optional roaming wildlife distributed across NW/NE/SW/SE wilderness pockets!
      if (!st.peaceful && !this.noEncounters) {
        const wildSpecs = WorldContinent.getStageWildEnemies(st.id, this.worldState, Schemas);
        const dangerMult = 0.72 + (reg.dangerTier - 1) * 0.35;
        wildSpecs.forEach((sp, i) => {
          const def = Schemas.ENEMIES[sp.type];
          if (!def) return;
          const scaledHp = Math.max(18, Math.round(def.maxHp * dangerMult));
          const scaledAtk = Math.max(4, Math.round(def.atk * dangerMult));
          const ex = clamp(sp.x, ARENA.minX + 60, this.arenaMaxX - 60);
          const ez = clamp(sp.z, this.arenaMinZ + 40, this.arenaMaxZ - 40);
          this.enemies.push(this._makeEnemyInstance(`ow_${st.id}_${i}`, def, scaledHp, scaledAtk, ex, ez, i));
        });
        this.overworldHadWild = this.enemies.length > 0;
      }

      this.waveBannerTimer = 1.65;
      return true;
    }

    refreshOverworldStageMeta() {
      if (!this.overworldMode || !WorldContinent) return;
      const deps = { Schemas, LandMake: this.worldLandMake };
      this.roomExits = WorldContinent.getStageExits(this.worldState, this.worldStageId, deps);
      const portal = WorldContinent.getStageInteractPortal(this.worldState, this.worldStageId, deps);
      if (portal) portal.near = false;
      this.interactPortal = portal;
      this.overworldMinimap = WorldContinent.getLocalMinimapData(this.worldState, this.worldStageId, deps);
    }

    _bankOverworldLoot() {
      if (!this.overworldMode) return;
      const loot = this.collectedLoot;
      const hasLoot =
        (loot.gold || 0) > 0 ||
        (loot.xp || 0) > 0 ||
        (loot.spiritCoins || 0) > 0 ||
        Object.keys(loot.materials || {}).length > 0 ||
        Object.keys(loot.essences || {}).length > 0 ||
        Object.keys(loot.forgeMaterials || {}).length > 0 ||
        Object.keys(loot.spiritEssences || {}).length > 0;
      if (hasLoot && this.onOverworldLootBank) {
        this.onOverworldLootBank(JSON.parse(JSON.stringify(loot)));
        this.collectedLoot = { gold: 0, xp: 0, spiritCoins: 0, materials: {}, essences: {}, forgeMaterials: {}, spiritEssences: {} };
      }
      if (this.heroState && this.player) {
        this.heroState.hp = Math.max(1, Math.min(this.heroState.maxHp, this.player.hp));
      }
    }

    enterOverworldExit(dir) {
      if (!this.overworldMode || !WorldContinent) return false;
      const ex = this.roomExits && this.roomExits[dir];
      if (!ex) return false;
      if (!ex.unlocked) {
        if (this.overworldLockToastCd <= 0) {
          this.overworldLockToastCd = 1.6;
          this._spawnFloatingText(this.player.x, this.player.z - 52, `🔒 ${ex.lockReason}`, '#ffd166', true);
          if (this.audio && this.audio.playHit) this.audio.playHit(false);
        }
        // Gently nudge Hero back from sealed frontier edge
        if (dir === 'east') this.player.x = this.arenaMaxX - 36;
        else if (dir === 'west') this.player.x = ARENA.minX + 34;
        else if (dir === 'north') this.player.z = this.arenaMinZ + 28;
        else if (dir === 'south') this.player.z = this.arenaMaxZ - 26;
        return false;
      }
      for (const cr of this.crystals) this._collectCrystal(cr);
      this.crystals = [];
      this._bankOverworldLoot();
      const prevStageId = this.worldStageId;
      const res = WorldContinent.travelToStage(this.worldState, ex.targetId, dir);
      if (!res.ok) return false;
      this.roomTransitionTimer = 0.45;
      if (this.audio && this.audio.playSwap) this.audio.playSwap();
      this.loadOverworldStage(ex.targetId, dir, res.spawnX, res.spawnZ);
      if (this.onOverworldStageChange) this.onOverworldStageChange(ex.targetId, prevStageId, dir);
      return true;
    }

    triggerOverworldInteract(forceFromHud = false) {
      if (!this.overworldMode || !this.interactPortal) return false;
      const pt = this.interactPortal;
      const dist = Math.hypot(this.player.x - pt.x, (this.player.z - pt.z) * 1.4);
      if (!forceFromHud && dist > 150) return false;
      if (!pt.unlocked) {
        this._spawnFloatingText(pt.x, pt.z - 46, pt.subtitle, '#ffd166', true);
        if (this.audio && this.audio.playHit) this.audio.playHit(false);
        return false;
      }
      if (pt.kind === 'obelisk') {
        if (this.campfireRestCd > 0) {
          this._spawnFloatingText(pt.x, pt.z - 52, '✨ Obelisk resonates gently!', '#72efdd', false);
          return true;
        }
        this.campfireRestCd = 8.0;
        this.player.hp = this.player.maxHp;
        this.player.st = 100;
        if (this.companion) {
          this.companion.downed = false;
          this.companion.hp = this.companion.maxHp;
        }
        this.collectedLoot.gold = (this.collectedLoot.gold || 0) + 60;
        this._bankOverworldLoot();
        this._spawnBurst(pt.x, pt.z, 26, pt.color || '#72efdd', 28);
        this._spawnGroundSigil(pt.x, pt.z, pt.color || '#72efdd');
        this._spawnFloatingText(pt.x, pt.z - 58, '✨ MANA OBELISK! FULL HP/ST +60g!', '#ffe066', true);
        if (this.audio && this.audio.playSpiritCharm) this.audio.playSpiritCharm();
        return true;
      }
      if (pt.kind === 'outpost') {
        if (this.campfireRestCd > 0) {
          this._spawnFloatingText(pt.x, pt.z - 52, '⛺ Rested and resupplied at Outpost!', '#ffe066', false);
          return true;
        }
        this.campfireRestCd = 6.0;
        this.player.hp = this.player.maxHp;
        this.player.st = 100;
        if (this.companion) {
          this.companion.downed = false;
          this.companion.hp = this.companion.maxHp;
        }
        const claim = WorldContinent && typeof WorldContinent.claimOutpostSupply === 'function'
          ? WorldContinent.claimOutpostSupply(this.worldState, this.worldStageId)
          : { firstToday: false, goldReward: 0, xpReward: 0 };
        if (claim.goldReward > 0) this.collectedLoot.gold = (this.collectedLoot.gold || 0) + claim.goldReward;
        if (claim.xpReward > 0) this.collectedLoot.xp = (this.collectedLoot.xp || 0) + claim.xpReward;
        this._bankOverworldLoot();
        this.refreshOverworldStageMeta();
        this._spawnBurst(pt.x, pt.z, 24, pt.color || '#f4a261', 26);
        this._spawnGroundSigil(pt.x, pt.z, pt.color || '#f4a261');
        this._spawnFloatingText(
          pt.x,
          pt.z - 58,
          claim.firstToday ? `⛺ OUTPOST SUPPLIES! FULL HP/ST +${claim.goldReward}g +${claim.xpReward}XP` : '⛺ OUTPOST REST! FULL HP & ST!',
          '#ffe066',
          true
        );
        if (this.audio && this.audio.playSpiritCharm) this.audio.playSpiritCharm();
        return true;
      }
      if (pt.kind === 'vista') {
        if (this.campfireRestCd > 0) {
          this._spawnFloatingText(pt.x, pt.z - 52, '🔭 The frontier horizon stretches far!', '#72efdd', false);
          return true;
        }
        this.campfireRestCd = 5.0;
        const survey = WorldContinent && typeof WorldContinent.surveyVistaBeacon === 'function'
          ? WorldContinent.surveyVistaBeacon(this.worldState, this.worldStageId)
          : { newlyRevealedCount: 0, alreadySurveyed: true, goldReward: 0, xpReward: 0 };
        if (survey.goldReward > 0) this.collectedLoot.gold = (this.collectedLoot.gold || 0) + survey.goldReward;
        if (survey.xpReward > 0) this.collectedLoot.xp = (this.collectedLoot.xp || 0) + survey.xpReward;
        this._bankOverworldLoot();
        this.refreshOverworldStageMeta();
        this._spawnBurst(pt.x, pt.z, 28, '#4cc9f0', 30);
        this._spawnGroundSigil(pt.x, pt.z, '#4cc9f0');
        const msg = !survey.alreadySurveyed
          ? `🔭 VISTA SURVEYED! +${survey.newlyRevealedCount} ATLAS STAGES · +${survey.goldReward}g +${survey.xpReward}XP!`
          : `🔭 PANORAMA SURVEYED · ${survey.newlyRevealedCount > 0 ? `+${survey.newlyRevealedCount} New Stages Charted!` : 'Horizon Charted!'}`;
        this._spawnFloatingText(pt.x, pt.z - 60, msg, '#a5f3fc', true);
        if (this.audio && this.audio.playFloorClear) this.audio.playFloorClear();
        return true;
      }
      if (pt.kind === 'waygate') {
        const wg = WorldContinent && typeof WorldContinent.attuneAndCycleWaygate === 'function'
          ? WorldContinent.attuneAndCycleWaygate(this.worldState, this.worldStageId)
          : { ok: false, firstAttune: false, goldReward: 0, xpReward: 0, nextStage: null };
        if (wg.goldReward > 0) this.collectedLoot.gold = (this.collectedLoot.gold || 0) + wg.goldReward;
        if (wg.xpReward > 0) this.collectedLoot.xp = (this.collectedLoot.xp || 0) + wg.xpReward;
        this.player.st = 100;
        this._bankOverworldLoot();
        if (this.audio && this.audio.playSwap) this.audio.playSwap();
        if (wg.nextStage && WorldContinent) {
          const prevStageId = this.worldStageId;
          const tr = WorldContinent.travelToStage(this.worldState, wg.nextStage.id, null);
          if (tr.ok) {
            this.roomTransitionTimer = 0.55;
            this.loadOverworldStage(wg.nextStage.id, null, tr.spawnX, tr.spawnZ);
            this._spawnBurst(this.player.x, this.player.z, 30, '#b197fc', 32);
            this._spawnGroundSigil(this.player.x, this.player.z, '#b197fc');
            this._spawnFloatingText(
              this.player.x,
              this.player.z - 62,
              wg.firstAttune
                ? `🌀 WAYGATE ATTUNED (+${wg.goldReward}g +${wg.xpReward}XP) → ${wg.nextStage.name}!`
                : `🌀 WAYGATE WARP → ${wg.nextStage.name}!`,
              '#e5dbff',
              true
            );
            if (this.onOverworldStageChange) this.onOverworldStageChange(wg.nextStage.id, prevStageId, null);
            return true;
          }
        }
        return true;
      }
      if (pt.kind === 'campfire') {
        if (this.campfireRestCd > 0) {
          this._spawnFloatingText(pt.x, pt.z - 48, '🔥 Hearth is warm — travel on!', '#ffd166', false);
          return true;
        }
        this.campfireRestCd = 5.0;
        const healAmt = Math.max(15, Math.round(this.player.maxHp * 0.40));
        this.player.hp = Math.min(this.player.maxHp, this.player.hp + healAmt);
        this.player.st = Math.min(100, this.player.st + 30);
        if (this.companion) {
          this.companion.downed = false;
          this.companion.hp = this.companion.maxHp;
        }
        this._bankOverworldLoot();
        this._spawnBurst(pt.x, pt.z, 22, '#ff922b', 22);
        this._spawnGroundSigil(pt.x, pt.z, '#ff922b');
        if (this.audio && this.audio.playSpiritCharm) this.audio.playSpiritCharm();
        this._spawnFloatingText(pt.x, pt.z - 56, `🔥 CAMPFIRE REST! +${healAmt} HP & +30 ST`, '#ffe066', true);
        return true;
      }
      for (const cr of this.crystals) this._collectCrystal(cr);
      this.crystals = [];
      this._bankOverworldLoot();
      if (this.audio && this.audio.playFloorClear) this.audio.playFloorClear();
      if (this.onOverworldInteract) this.onOverworldInteract(pt);
      return true;
    }

    _rescueOverworldHero() {
      this._bankOverworldLoot();
      this.player.hp = Math.max(20, Math.round(this.player.maxHp * 0.65));
      this.player.invuln = 1.0;
      this.player.state = 'idle';
      if (WorldContinent && this.worldState) {
        WorldContinent.travelToStage(this.worldState, 'home_village_square', null);
      }
      this.roomTransitionTimer = 0.45;
      const hx = WorldContinent && typeof WorldContinent.getStageWidth === 'function' ? Math.round(WorldContinent.getStageWidth('home_village_square') / 2) : 1600;
      const hz = WorldContinent && typeof WorldContinent.getStageHeight === 'function' ? Math.round(WorldContinent.getStageHeight('home_village_square') / 2) + 58 : 1058;
      this.loadOverworldStage('home_village_square', null, hx, hz);
      this._spawnFloatingText(hx, hz - 60, '🐾 Rescued safely to Home Village Square!', '#98f5e1', true);
      if (this.onOverworldStageChange) this.onOverworldStageChange('home_village_square', this.worldStageId, null);
    }

    _updateOverworldExploration(step, inp) {
      if (this.overworldLockToastCd > 0) this.overworldLockToastCd = Math.max(0, this.overworldLockToastCd - step);
      if (this.campfireRestCd > 0) this.campfireRestCd = Math.max(0, this.campfireRestCd - step);
      const p = this.player;
      const stageW = this.stageWidth || 960;
      const stageH = this.stageHeight || 480;
      const midX = Math.round(stageW / 2);
      const midZ = Math.round(stageH / 2);

      // Smooth full 2D open-field camera (horizontal + vertical scrolling!) following the Hero
      const maxCamX = Math.max(0, stageW - 960);
      const maxCamY = Math.max(0, stageH - 480);
      const camTargetX = clamp(p.x - 480, 0, maxCamX);
      const camTargetY = clamp(p.z - 265, 0, maxCamY);
      this.cameraX += (camTargetX - this.cameraX) * Math.min(1, step * 8.5);
      this.cameraY += (camTargetY - this.cameraY) * Math.min(1, step * 8.5);

      if (this.interactPortal) {
        const d = Math.hypot(p.x - this.interactPortal.x, (p.z - this.interactPortal.z) * 1.2);
        this.interactPortal.near = d <= 145;
        // Passive gentle hearth warmth when standing next to a Traveler's Campfire
        if (this.interactPortal.kind === 'campfire' && this.interactPortal.near && p.hp < p.maxHp) {
          this.campfirePulseTimer = (this.campfirePulseTimer || 0) + step;
          if (this.campfirePulseTimer >= 1.2) {
            this.campfirePulseTimer = 0;
            p.hp = Math.min(p.maxHp, p.hp + 5);
            this._spawnFloatingText(p.x, p.z - 46, '+5 HP 🔥', '#ffd166', false);
          }
        }
      }
      for (const s of this.worldSignposts || []) {
        const d = Math.hypot(p.x - s.x, (p.z - s.z) * 1.2);
        s.near = d <= 110;
      }
      // Persist trail chest loot if opened on this stage
      if (this.treasureChests && this.treasureChests.length === 0 && WorldContinent && this.worldState && this.overworldStage && this.overworldStage.hasChest) {
        if (WorldContinent.isTrailChestAvailable(this.worldState, this.worldStageId) && this.collectedLoot.gold > 0) {
          WorldContinent.markTrailChestLooted(this.worldState, this.worldStageId);
          this._bankOverworldLoot();
        }
      }
      if (inp && inp.interact) {
        this.triggerOverworldInteract(false);
        return;
      }
      // Edge walk-through transitions to adjacent open-field stages along N/S/E/W roads (ALWAYS open!)
      if (this.roomTransitionTimer <= 0.08) {
        if (this.roomExits.east && p.x >= this.arenaMaxX - 24 && Math.abs(p.z - midZ) <= 135) {
          this.enterOverworldExit('east');
        } else if (this.roomExits.west && p.x <= ARENA.minX + 18 && Math.abs(p.z - midZ) <= 135) {
          this.enterOverworldExit('west');
        } else if (this.roomExits.north && p.z <= this.arenaMinZ + 18 && Math.abs(p.x - midX) <= 120) {
          this.enterOverworldExit('north');
        } else if (this.roomExits.south && p.z >= this.arenaMaxZ - 16 && Math.abs(p.x - midX) <= 120) {
          this.enterOverworldExit('south');
        }
      }
    }

    getActiveBoss() {
      return this.enemies.find((e) => e.isBoss && e.hp > 0) || null;
    }

    /** Step 30: Nearest living enemy for 2.5D Target Lock & Z-Plane Alignment Reticle */
    getNearestEnemy() {
      const p = this.player;
      let best = null;
      let bestD = Infinity;
      for (const e of this.enemies) {
        if (e.hp <= 0) continue;
        const d = Math.hypot(e.x - p.x, (e.z - p.z) * 1.5);
        if (d < bestD) { bestD = d; best = e; }
      }
      return best;
    }

    getStyleRank() {
      if (this.comboCount >= 20) return '★ MANA MASTER';
      if (this.comboCount >= 12) return 'S';
      if (this.comboCount >= 7) return 'A';
      if (this.comboCount >= 4) return 'B';
      return 'C';
    }

    /** Step 24: Classic 1990s JRPG End-of-Battle Grade (S / A / B / C) + Gold Bonus */
    getBattleGrade() {
      let score = 0;
      const hpPct = this.player.hp / Math.max(1, this.player.maxHp);
      if (hpPct >= 0.75) score += 35;
      else if (hpPct >= 0.45) score += 20;
      else score += 10;
      score += Math.min(30, (this.maxCombo || 0) * 2.5);
      score += Math.min(20, ((this.stats.parriesLanded || 0) + (this.stats.shadowsteps || 0)) * 7);
      if (this.time <= 45) score += 15;
      else if (this.time <= 80) score += 8;
      if (score >= 82) return { grade: '★ S-RANK', bonusGold: 50, color: '#ffe066' };
      if (score >= 62) return { grade: 'A-RANK', bonusGold: 25, color: '#72efdd' };
      if (score >= 42) return { grade: 'B-RANK', bonusGold: 10, color: '#98f5c1' };
      return { grade: 'C-RANK', bonusGold: 0, color: '#d9cbb3' };
    }

    /** Step 17: Active Style Rank Fever Multiplier (B: +10%, A: +20%, S: +35%, Master: +50%!) */
    getStyleRankBonus() {
      if (this.comboCount >= 20) return 1.5;
      if (this.comboCount >= 12) return 1.35;
      if (this.comboCount >= 7) return 1.2;
      if (this.comboCount >= 4) return 1.1;
      return 1.0;
    }

    getStyleRankSnapshot() {
      if (CombatTelemetry && typeof CombatTelemetry.computeStyleRankSnapshot === 'function') {
        return CombatTelemetry.computeStyleRankSnapshot(this.comboCount);
      }
      return { rank: 'D', combo: this.comboCount || 0, color: '#adb5bd', feverPct: 0, label: 'Warmup', progress: 0, active: false };
    }

    getVictoryTelemetrySummary() {
      if (CombatTelemetry && typeof CombatTelemetry.buildVictoryTelemetry === 'function') {
        return CombatTelemetry.buildVictoryTelemetry(this);
      }
      return null;
    }

    _spawnSlashRibbon(actor, kind, comboStep) {
      if (!actor || !CombatTelemetry || typeof CombatTelemetry.createSlashRibbonSpec !== 'function') return;
      const el = (this.heroState && this.heroState.weapon && this.heroState.weapon.infusedElement) || 'none';
      const spec = CombatTelemetry.createSlashRibbonSpec({
        x: actor.x + (actor.facing || 1) * 14,
        y: actor.y || 0,
        z: actor.z || 0,
        facing: actor.facing || 1,
        element: el,
        kind: kind || 'light',
        comboStep: comboStep || 1,
      });
      this.slashRibbons.push(spec);
      if (this.slashRibbons.length > 16) this.slashRibbons.shift();
    }

    _triggerBossPhaseCutIn(enemy, phaseNum, bannerText) {
      if (!enemy) return;
      const elMeta = (Schemas && Schemas.ELEMENT_META && Schemas.ELEMENT_META[enemy.element]) || { icon: '👑', label: 'Astral', color: '#ffd43b' };
      this.bossPhaseCutIn = {
        name: enemy.name || 'Boss',
        portrait: enemy.portrait || null,
        phaseNum: phaseNum || 2,
        phaseLabel: bannerText || `PHASE ${phaseNum === 3 ? 'III' : 'II'} AWAKENING`,
        elementIcon: elMeta.icon,
        elementLabel: elMeta.label,
        elementColor: elMeta.color || '#ffd43b',
        timer: 2.3,
        maxTimer: 2.3,
      };
    }

    /** Step 11: Synchro Link scales with Pet Bond Hearts (1..5 -> +11%..+25% ATK & +16%..+30% ST) */
    getSynchroBonus() {
      const bond = (this.companion && this.companion.bond) || 1;
      return {
        atkMult: Number((1 + 0.07 + bond * 0.036).toFixed(3)),
        stMult: Number((1 + 0.12 + bond * 0.036).toFixed(3)),
      };
    }

    /** Step 18 & Milestone 2: Cycle Active Companion Stance ([T] — Aggressive / Defensive / Support) */
    cycleAllyStance() {
      const res = CompanionSync.cycleStance(this.allyStance);
      this.allyStance = res.next;
      if (this.corral) this.corral.companionStance = res.next;
      this._spawnFloatingText(this.companion.x, this.companion.z - 46, res.toastLabel, '#ffe066', true);
      if (this.audio && this.audio.playSwap) this.audio.playSwap();
      return res.next;
    }

    setAllyStance(mode) {
      const norm = CompanionSync.normalizeStance(mode);
      if (norm) this.allyStance = norm;
      if (this.corral) this.corral.companionStance = this.allyStance;
      return this.allyStance;
    }

    getAllyStanceLabel() {
      return CompanionSync.getStanceLabel(this.allyStance);
    }

    /** Milestone 2: Companion Sync Follow-Up on Hero Heavy Knockbacks & Special Techniques */
    _triggerCompanionSyncFollowUp(triggerKind, preferredTarget) {
      const c = this.companion;
      const target = (preferredTarget && preferredTarget.hp > 0)
        ? preferredTarget
        : this.enemies.find((e) => e.hp > 0 && Math.hypot(e.x - this.player.x, e.z - this.player.z) <= 280);
      if (!CompanionSync.canTriggerSyncFollowUp(c, target)) return false;

      const baseDmg = 10 + (c.level || 1) * 2 + (c.evolved ? 6 : 0);
      const petTraits = HomeWorkshops ? HomeWorkshops.summarizePetPersonalityBonuses(this.corral) : null;
      const tp = this.tacticsProfile;
      const rawSyncDmg = CompanionSync.computeSyncFollowUpDamage(baseDmg, triggerKind, this.allyStance, petTraits);
      const syncMult = (tp && tp.hasSyncComboChain ? 1.15 : 1.0);
      const syncDmg = this._applyTacticsAllyDamage(Math.round(rawSyncDmg * syncMult), target);
      const bark = CompanionSync.getSyncFollowUpBark(c.species, triggerKind, this.allyStance);
      c.syncCd = Number((2.4 * (tp && tp.hasSyncComboChain ? 0.65 : 1.0)).toFixed(2));
      if (tp && tp.hasSyncComboChain) this.tacticsProcsTriggered += 1;
      c.lungeTimer = 0.28;
      c.facing = target.x >= c.x ? 1 : -1;
      this.lastCompanionBark = bark.text;
      this.stats.companionSyncFollowUps = (this.stats.companionSyncFollowUps || 0) + 1;

      if (c.species === 'land_dragon') {
        this.projectiles.push({
          fromPlayer: true,
          appliesBurn: true,
          x: c.x + c.facing * 18,
          z: c.z,
          vx: c.facing * 350,
          vz: 0,
          dmg: syncDmg,
          bonusStagger: 12,
          color: '#ff924c',
          glyph: '🔥',
          life: 1.4,
        });
      } else {
        const dashSide = this.player.x <= target.x ? 1 : -1;
        c.x = clamp(target.x + dashSide * 36, ARENA.minX, this.arenaMaxX);
        c.z = clamp(target.z, this.arenaMinZ, this.arenaMaxZ);
        c.facing = target.x >= c.x ? 1 : -1;
        this._damageEnemy(target, syncDmg, c.facing, false, true, { attackerX: c.x });
      }
      this._spawnBurst(c.x, c.z, 16, bark.color, 10);
      this._spawnFloatingText(c.x, c.z - 50, bark.text, bark.color, true);
      // Also trigger Story Guest Sync Follow-Up if active & off cooldown!
      this._triggerGuestSyncFollowUp(triggerKind, target);
      return true;
    }

    /** Overlapping hit-stop guard: never shorten a longer active freeze! */
    _applyHitstop(durationSec) {
      const d = Math.max(0, Number(durationSec) || 0);
      this.hitstop = Math.max(this.hitstop || 0, d);
    }

    /** Trigger Story Guest Sync Follow-Up on Hero Heavy Knockbacks & Special Techniques */
    _triggerGuestSyncFollowUp(triggerKind, preferredTarget) {
      const g = this.storyGuest;
      if (!g || g.downed || (g.syncCd || 0) > 0) return false;
      const target = (preferredTarget && preferredTarget.hp > 0)
        ? preferredTarget
        : this.enemies.find((e) => e.hp > 0 && Math.hypot(e.x - this.player.x, e.z - this.player.z) <= 300);
      if (!target) return false;

      const tp = this.tacticsProfile;
      g.syncCd = Number((3.2 * (tp && tp.hasSyncComboChain ? 0.65 : 1.0)).toFixed(2));
      g.lungeTimer = 0.28;
      g.scaleX = 1.24;
      g.scaleY = 0.80;
      g.facing = target.x >= g.x ? 1 : -1;
      const mult = (triggerKind === 'special_tech' ? 1.45 : 1.25) * (tp && tp.hasSyncComboChain ? 1.15 : 1.0);
      const syncDmg = this._applyTacticsAllyDamage(Math.max(1, Math.round((g.atk || 11) * mult)), target);
      const barkTxt = g.syncBark || `${g.icon} SYNC!`;
      g.lastBark = barkTxt;
      this.stats.companionSyncFollowUps = (this.stats.companionSyncFollowUps || 0) + 1;

      if (g.role === 'caster' || g.role === 'striker') {
        this.projectiles.push({
          fromPlayer: true,
          x: g.x + g.facing * 20,
          z: g.z,
          vx: g.facing * 390,
          vz: 0,
          dmg: syncDmg,
          bonusStagger: 10,
          color: g.accent || g.color,
          glyph: g.icon || '✦',
          life: 1.15,
        });
      } else {
        const dashSide = this.player.x <= target.x ? 1 : -1;
        g.x = clamp(target.x + dashSide * 44, ARENA.minX, this.arenaMaxX);
        g.z = clamp(target.z, this.arenaMinZ, this.arenaMaxZ);
        g.facing = target.x >= g.x ? 1 : -1;
        this._damageEnemy(target, syncDmg, g.facing, false, true, {
          attackerX: g.x,
          breaksGuard: g.role === 'tinker',
        });
        if (g.role === 'tinker' && target.isBoss) {
          target.stagger = (target.stagger || 0) + 14;
        }
      }
      this._spawnBurst(g.x, g.z - 14, 14, g.accent || '#ffe066', 10);
      this._spawnFloatingText(g.x, g.z - 54, barkTxt, g.accent || '#ffe066', true);
      return true;
    }

    /** Fair Enemy Damage Against Story Guests (capped at 28% maxHp per hit — never 1-shot!) */
    damageStoryGuest(amt) {
      const g = this.storyGuest;
      if (!g || g.downed || (g.invuln || 0) > 0) return false;
      const roleMit = g.role === 'guard' ? 0.55 : g.role === 'support' ? 0.72 : 0.78;
      const raw = Math.max(1, Math.round((Number(amt) || 6) * roleMit));
      const maxHitCap = Math.max(1, Math.round(g.maxHp * 0.28));
      const dmg = Math.min(raw, maxHitCap);
      g.hp = Math.max(0, g.hp - dmg);
      g.invuln = 0.85;
      g.hitFlash = 0.22;
      g.scaleX = 1.28;
      g.scaleY = 0.74;
      this._spawnFloatingText(g.x, g.z - 42, `-${dmg}`, '#ffb3ba', false);
      if (g.hp <= 0) {
        g.downed = true;
        g.reviveProgress = 0;
        this._spawnFloatingText(g.x, g.z - 56, `💫 ${g.name} DOWN!`, '#ffe066', true);
      }
      return true;
    }

    damageCompanion(amt) {
      const c = this.companion;
      if (!c || c.downed || c.invuln > 0) return false;
      const dmg = Math.max(1, Math.round(amt * (this.allyStance === 'guard' ? 0.55 : 0.75)));
      c.hp = Math.max(0, c.hp - dmg);
      c.invuln = 0.85;
      this._spawnFloatingText(c.x, c.z - 38, `-${dmg}`, '#ff9aa2', false);
      if (c.hp <= 0) {
        c.downed = true;
        c.reviveTimer = 9.0;
        c.reviveProgress = 0;
        this._spawnFloatingText(c.x, c.z - 48, `💫 ${c.name} DOWN! Stand near or [H] to Revive!`, '#ffd166', true);
      }
      return true;
    }

    healOrReviveCompanion(amt = 40) {
      const c = this.companion;
      if (!c) return false;
      const wasDowned = c.downed;
      c.downed = false;
      c.reviveTimer = 0;
      c.reviveProgress = 0;
      c.hp = wasDowned ? Math.round(c.maxHp * 0.65) : Math.min(c.maxHp, c.hp + amt);
      c.invuln = 1.0;
      this._spawnBurst(c.x, c.z, 18, '#7ef2a6', 14);
      this._spawnFloatingText(c.x, c.z - 46, wasDowned ? `✨ ${c.name} REVIVED!` : `+${amt} HP 🐾`, '#7ef2a6', wasDowned);
      return true;
    }

    /** Milestone 2 & 3: Advance across glowing East room exit portal into the next Main Path dungeon room */
    advanceToNextRoom() {
      if (!this.roomCleared) return false;
      if (this.dungeonBranch && this.dungeonBranch.currentRoomId !== `main_${this.waveIdx}`) {
        return this.enterRoomExit('east');
      }
      if (this.waveIdx + 1 >= this.encounter.waves.length) return false;
      for (const cr of this.crystals) this._collectCrystal(cr);
      this.crystals = [];
      for (const ch of this.treasureChests) this._openTreasureChest(ch);
      this.roomCleared = false;
      this.exitPortal = null;
      this.roomExits = { east: null, north: null, west: null, south: null };
      this.pressurePlates = [];
      this.shortcutWalls = [];
      this.arenaHazards = [];
      this.roomTransitionTimer = 0.45;
      if (this.armorPrismShieldMax > 0) this.armorPrismShield = this.armorPrismShieldMax;
      if (this.greenhouseProfile && this.greenhouseProfile.roomHeal > 0 && this.player) {
        this.player.hp = Math.min(this.player.maxHp, this.player.hp + this.greenhouseProfile.roomHeal);
        this._spawnFloatingText(this.player.x, this.player.z - 62, `🌿 DEW BLOOM +${this.greenhouseProfile.roomHeal} HP`, '#69db7c', false);
      }
      this.projectiles = [];
      this.meteorStrikes = [];
      this.player.x = 128;
      this.player.z = 360;
      this.player.facing = 1;
      if (this.companion) {
        this.companion.x = 96;
        this.companion.z = 392;
        if (this.companion.downed) this.healOrReviveCompanion(40);
      }
      if (this.golem) {
        this.golem.x = 104;
        this.golem.z = 326;
      }
      if (this.storyGuest) {
        this.storyGuest.x = 88;
        this.storyGuest.z = 374;
        this.storyGuest.facing = 1;
      }
      if (this.player2) {
        this.player2.x = 112;
        this.player2.z = 335;
      }
      if (this.dungeonBranch) {
        this.dungeonBranch.mainWaveIdx = this.waveIdx + 1;
        this.dungeonBranch.currentRoomId = `main_${this.waveIdx + 1}`;
        this.dungeonBranch.visited[this.dungeonBranch.currentRoomId] = true;
      }
      if (this.audio && this.audio.playFloorClear) this.audio.playFloorClear();
      this._spawnWave(this.waveIdx + 1);
      return true;
    }

    /** Milestone 3: Populate directional North / East / West / South exits for the current room */
    _refreshRoomExits() {
      this.roomExits = { east: null, north: null, west: null, south: null };
      if (!this.multiRoom || !this.roomCleared) return;
      const db = this.dungeonBranch;
      if (!db || db.currentRoomId.startsWith('main_')) {
        if (this.waveIdx + 1 < this.encounter.waves.length) {
          this.roomExits.east = {
            dir: 'east',
            x: 865,
            z: 360,
            unlocked: true,
            label: `Room ${this.waveIdx + 2} ▶`,
            targetRoom: `main_${this.waveIdx + 1}`,
          };
          this.exitPortal = { x: 865, z: 360, nextRoom: this.waveIdx + 2, totalRooms: this.encounter.waves.length };
        }
        if (db && db.currentRoomId === 'main_0') {
          this.roomExits.north = {
            dir: 'north',
            x: 480,
            z: 274,
            unlocked: Boolean(db.northUnlocked),
            visited: Boolean(db.cleared.secret_treasure),
            label: db.northUnlocked ? '▲ Secret Vault' : '🔒 Cracked Wall (Heavy)',
            targetRoom: 'secret_treasure',
          };
          this.roomExits.west = {
            dir: 'west',
            x: 76,
            z: 360,
            unlocked: Boolean(db.westUnlocked),
            visited: Boolean(db.cleared.spirit_shrine),
            label: db.westUnlocked ? '◀ Spirit Shrine' : '🔒 Step on Rune Plate',
            targetRoom: 'spirit_shrine',
          };
        }
      } else if (db.currentRoomId === 'secret_treasure') {
        this.roomExits.south = {
          dir: 'south',
          x: 480,
          z: 448,
          unlocked: true,
          label: '▼ Return to Main Hall',
          targetRoom: 'main_0',
        };
      } else if (db.currentRoomId === 'spirit_shrine') {
        this.roomExits.east = {
          dir: 'east',
          x: 865,
          z: 360,
          unlocked: true,
          label: 'Return to Main Hall ▶',
          targetRoom: 'main_0',
        };
      }
    }

    /** Milestone 3: Travel through a directional North / East / West / South dungeon room exit */
    enterRoomExit(dir) {
      if (!this.multiRoom || !this.dungeonBranch || !this.roomCleared) return false;
      const ex = this.roomExits && this.roomExits[dir];
      if (!ex || !ex.unlocked) return false;
      if (dir === 'east' && this.dungeonBranch.currentRoomId.startsWith('main_')) {
        return this.advanceToNextRoom();
      }
      for (const cr of this.crystals) this._collectCrystal(cr);
      this.crystals = [];
      for (const ch of this.treasureChests) this._openTreasureChest(ch);
      this.projectiles = [];
      this.meteorStrikes = [];
      this.arenaHazards = [];
      this.pressurePlates = [];
      this.shortcutWalls = [];
      this.roomTransitionTimer = 0.45;
      if (this.armorPrismShieldMax > 0) this.armorPrismShield = this.armorPrismShieldMax;
      if (this.greenhouseProfile && this.greenhouseProfile.roomHeal > 0 && this.player) {
        this.player.hp = Math.min(this.player.maxHp, this.player.hp + this.greenhouseProfile.roomHeal);
        this._spawnFloatingText(this.player.x, this.player.z - 62, `🌿 DEW BLOOM +${this.greenhouseProfile.roomHeal} HP`, '#69db7c', false);
      }
      this.exitPortal = null;
      this.roomExits = { east: null, north: null, west: null, south: null };
      if (this.audio && this.audio.playFloorClear) this.audio.playFloorClear();

      const db = this.dungeonBranch;
      const target = ex.targetRoom;
      db.currentRoomId = target;
      db.visited[target] = true;

      if (target === 'main_0') {
        // Return to cleared Main Hall 0
        this.enemies = [];
        this.roomCleared = true;
        this.waveBannerTimer = 1.1;
        this.player.x = dir === 'south' ? 480 : 140;
        this.player.z = dir === 'south' ? 316 : 360;
        this.player.facing = 1;
        if (this.companion) { this.companion.x = this.player.x - 36; this.companion.z = Math.min(this.arenaMaxZ, this.player.z + 24); }
        if (this.golem) { this.golem.x = clamp(this.player.x - 42, ARENA.minX, this.arenaMaxX); this.golem.z = clamp(this.player.z - 22, this.arenaMinZ, this.arenaMaxZ); }
        if (this.storyGuest) { this.storyGuest.x = clamp(this.player.x - 56, ARENA.minX, this.arenaMaxX); this.storyGuest.z = clamp(this.player.z + 4, this.arenaMinZ, this.arenaMaxZ); }
        this._spawnRoomPuzzlesIfNeeded();
        this._refreshRoomExits();
        this._spawnFloatingText(this.player.x, this.player.z - 54, '🏛 RETURNED TO MAIN HALL', '#ffe066', true);
        return true;
      }

      const tpl = (Schemas.DUNGEON_BRANCH_TEMPLATES && Schemas.DUNGEON_BRANCH_TEMPLATES[target]) || null;
      this.enemies = [];
      this.arenaProps = [];
      this.player.x = target === 'secret_treasure' ? 480 : 790;
      this.player.z = target === 'secret_treasure' ? 416 : 360;
      this.player.facing = target === 'secret_treasure' ? 1 : -1;
      if (this.companion) {
        this.companion.x = clamp(this.player.x - this.player.facing * 40, ARENA.minX, this.arenaMaxX);
        this.companion.z = clamp(this.player.z + 18, this.arenaMinZ, this.arenaMaxZ);
      }
      if (this.golem) {
        this.golem.x = clamp(this.player.x - this.player.facing * 46, ARENA.minX, this.arenaMaxX);
        this.golem.z = clamp(this.player.z - 22, this.arenaMinZ, this.arenaMaxZ);
      }
      if (this.storyGuest) {
        this.storyGuest.x = clamp(this.player.x - this.player.facing * 56, ARENA.minX, this.arenaMaxX);
        this.storyGuest.z = clamp(this.player.z + 4, this.arenaMinZ, this.arenaMaxZ);
      }

      if (target === 'spirit_shrine') {
        // Guaranteed Mana Spirit + Sanctuary Heal!
        const spiritList = Schemas.MANA_SPIRITS || ['wisp', 'shade', 'dryad', 'aura', 'sala', 'gnome', 'jinn', 'undine'];
        const spId = spiritList[(this.waveIdx + (this.tileModifiers.totalMana || 0)) % spiritList.length];
        const spMeta = (Schemas.MANA_SPIRIT_META && Schemas.MANA_SPIRIT_META[spId]) || this.dominantSpiritMeta;
        if (!db.shrineUsed) {
          db.shrineUsed = true;
          const heal = Math.round(this.player.maxHp * 0.45);
          this.player.hp = Math.min(this.player.maxHp, this.player.hp + heal);
          this.player.st = Math.min(100, this.player.st + 50);
          this.collectedLoot.spiritEssences[spId] = (this.collectedLoot.spiritEssences[spId] || 0) + 1;
          this._spawnGroundSigil(480, 345, spMeta.color);
          this._spawnBurst(480, 345, 24, spMeta.color, 26);
          this._spawnFloatingText(480, 290, `✦ MANA SHRINE! +${heal} HP · +1 ${spMeta.name} Essence!`, spMeta.color, true);
        }
        this.manaSpirit = {
          element: this.tileModifiers.dominantElement || 'light',
          spiritId: spId,
          name: spMeta.name,
          icon: spMeta.icon,
          color: spMeta.color,
          x: 475,
          z: 312,
          bobPhase: 0,
          charmed: false,
        };
      }

      if (db.cleared[target]) {
        this.roomCleared = true;
        this._refreshRoomExits();
        return true;
      }

      // Spawn branch encounter enemies
      this._commitDdaIfActive();
      this.roomCleared = false;
      this.waveBannerTimer = 1.5;
      const specs = (tpl && tpl.enemies) || [{ type: 'aegis_knight', x: 580, z: 345 }];
      specs.forEach((sp, i) => {
        const def = Schemas.ENEMIES[sp.type] || Schemas.ENEMIES.aegis_knight || Schemas.ENEMIES.bramble_slime;
        const scaledHp = Math.round(def.maxHp * (this.tileModifiers.enemyHpMult || 1));
        const scaledAtk = Math.round(def.atk * (this.tileModifiers.enemyAtkMult || 1));
        this.enemies.push(this._makeEnemyInstance(`br_${target}_${i}`, def, scaledHp, scaledAtk, sp.x, sp.z, i));
      });
      if (target === 'secret_treasure' && !db.secretLooted) {
        this._spawnFloatingText(480, 290, '💎 SECRET TREASURE VAULT! DEFEAT GUARDIANS!', '#ffe066', true);
      }
      return true;
    }

    _spawnRoomPuzzlesIfNeeded() {
      const db = this.dungeonBranch;
      if (!db || db.currentRoomId !== 'main_0') {
        this.pressurePlates = [];
        this.shortcutWalls = [];
        return;
      }
      this.pressurePlates = [
        {
          id: 'plate_west',
          x: 305,
          z: 312,
          radius: 30,
          pressed: Boolean(db.westUnlocked),
          unlocks: 'west',
          label: 'Shrine Rune Plate',
        },
      ];
      this.shortcutWalls = [
        {
          id: 'wall_north',
          x: 480,
          z: 280,
          hp: db.northUnlocked ? 0 : 32,
          maxHp: 32,
          broken: Boolean(db.northUnlocked),
          unlocks: 'north',
          label: 'Cracked Vault Wall',
        },
      ];
    }

    /** Step 28: Active Companion Pet Cheer Command ([G] key — 11s CD, triggers species signature surge!) */
    triggerPetCheer() {
      if (this.status !== 'fighting' || this.petCheerCd > 0) return false;
      const c = this.companion;
      const p = this.player;
      this.petCheerCd = 11.0;
      c.lungeTimer = 0.35;
      const cheerMult = (this.petColProfile && this.petColProfile.activePet && this.petColProfile.activePet.cheerPowerMult) || (c.evolved ? 1.25 : 1.0);
      this._spawnGroundSigil(c.x, c.z, '#ffe066');
      if (this.audio && this.audio.playSpiritCharm) this.audio.playSpiritCharm();
      if (c.species === 'polter_box') {
        const gAmt = Math.round((c.evolved ? 35 : 22) * cheerMult);
        const stGain = Math.round(20 * cheerMult);
        this.collectedLoot.gold += gAmt;
        p.st = Math.min(100, p.st + stGain);
        this._spawnBurst(c.x, c.z, 22, '#ffe066', 18);
        this._spawnFloatingText(c.x, c.z - 48, `${c.icon} COIN FOUNTAIN! +${gAmt}g & +${stGain} ST!`, '#ffe066', true);
      } else if (c.species === 'land_dragon' || c.species === 'mushboom') {
        const dmg = Math.round(this.heroStats.totalAtk * (c.evolved ? 1.15 : 0.85) * cheerMult);
        for (const ang of [-0.26, 0, 0.26]) {
          this.projectiles.push({
            fromPlayer: true,
            appliesBurn: true,
            bonusStagger: Math.round(16 * cheerMult),
            x: c.x + c.facing * 18,
            z: c.z,
            vx: c.facing * Math.cos(ang) * 370,
            vz: Math.sin(ang) * 155,
            dmg,
            color: '#ff6b35',
            glyph: c.species === 'mushboom' ? '💥' : '🔥',
            life: 1.4,
          });
        }
        this._spawnFloatingText(c.x, c.z - 48, `${c.icon} ${c.species === 'mushboom' ? 'CINDER SPORE BLAST!' : 'DRACONIC CHEER VOLLEY!'}`, '#ff8a4c', true);
      } else if (c.species === 'chobin_hood' || c.species === 'clockwork_owl') {
        const dmg = Math.round(this.heroStats.totalAtk * 0.9 * cheerMult);
        const stGain = Math.round(18 * cheerMult);
        p.st = Math.min(100, p.st + stGain);
        for (const ang of [-0.18, 0, 0.18]) {
          this.projectiles.push({
            fromPlayer: true,
            bonusStagger: 12,
            x: c.x + c.facing * 18,
            z: c.z,
            vx: c.facing * Math.cos(ang) * 420,
            vz: Math.sin(ang) * 140,
            dmg,
            color: '#63e6be',
            glyph: c.species === 'clockwork_owl' ? '⚙' : '🏹',
            life: 1.3,
          });
        }
        this._spawnFloatingText(c.x, c.z - 48, `${c.icon} GALE CHEER VOLLEY! +${stGain} ST!`, '#63e6be', true);
      } else if (c.species === 'shadow_zero' || c.species === 'imp_trickster') {
        const dmg = Math.round(this.heroStats.totalAtk * 1.1 * cheerMult);
        const stag = Math.round(28 * cheerMult);
        for (const e of this.enemies) {
          if (e.hp > 0 && Math.abs(e.x - c.x) <= 260) {
            this._damageEnemy(e, dmg, c.facing, false, true);
            if (e.isBoss && e.maxStagger > 0 && e.breakTimer <= 0 && e.hp > 0) {
              e.stagger = Math.min(e.maxStagger, (e.stagger || 0) + stag);
              if (e.stagger >= e.maxStagger) this._triggerBossBreak(e);
            }
          }
        }
        const heal = Math.round(14 * cheerMult);
        p.hp = Math.min(p.maxHp, p.hp + heal);
        this._spawnBurst(c.x, c.z, 22, '#b197fc', 18);
        this._spawnFloatingText(c.x, c.z - 48, `${c.icon} ECLIPSE HEX BURST! +${heal} HP!`, '#b197fc', true);
      } else {
        const heal = Math.round((c.evolved ? 26 : 18) * cheerMult);
        const stGain = Math.round(12 * cheerMult);
        p.hp = Math.min(p.maxHp, p.hp + heal);
        p.st = Math.min(100, p.st + stGain);
        this._spawnBurst(p.x, p.z, 20, '#7ef2a6', 16);
        this._spawnFloatingText(c.x, c.z - 48, `${c.icon} CHEER SURGE! +${heal} HP & +${stGain} ST!`, '#7ef2a6', true);
      }
      return true;
    }

    /** Step 20: Mana Overdrive Super-State ([F] key — requires 50% ST & off cooldown; 7s of +35% DMG, Speed & Rainbow Afterimages!) */
    triggerOverdrive() {
      if (this.status !== 'fighting') return false;
      const p = this.player;
      if (p.overdriveTimer > 0 || p.overdriveCd > 0 || p.st < 50) return false;
      p.st -= 50;
      p.overdriveTimer = 7.0 + ((this.heroStats && this.heroStats.overdriveBonusSec) || 0);
      p.overdriveCd = 14.0;
      p.invuln = Math.max(p.invuln, 0.55);
      this.hitstop = 0.08;
      this.shake = 10;
      this.zoomPulse = 0.075;
      this.specialBannerTimer = 1.3;
      this.specialBannerText = '🔥 MANA OVERDRIVE IGNITED! (+35% DMG & SPEED!) 🔥';
      this._spawnGroundSigil(p.x, p.z, '#ffe066');
      this._spawnBurst(p.x, p.z, 24, '#72efdd', 24);
      if (this.audio && this.audio.playSpecial) this.audio.playSpecial();
      this._recordTrialEvent('overdrive', 1);
      return true;
    }

    _recordTrialEvent(eventKey, value) {
      if (!this.comboTrial || !ComboTrials || this.comboTrial.completed) return;
      const res = ComboTrials.recordTrialEvent(this.comboTrial, eventKey, value);
      if (res.stepCompleted && !res.justCompleted) {
        this._spawnFloatingText(this.player.x, this.player.z - 72, `☑ ${res.stepCompleted.label}`, '#98f5e1', true);
        if (this.audio && this.audio.playSpiritCharm) this.audio.playSpiritCharm();
      }
      if (res.justCompleted) {
        this.comboTrial.rewardRecorded = true;
        this._spawnGroundSigil(this.player.x, this.player.z, '#ffe066');
        this._spawnBurst(this.player.x, this.player.z, 28, '#ffe066', 28);
        this._spawnFloatingText(this.player.x, this.player.z - 80, `🎯 TRIAL CLEAR! ${this.comboTrial.title}`, '#ffe066', true);
        if (this.audio && this.audio.playVictory) this.audio.playVictory();
        if (this.onComboTrialComplete) {
          this.onComboTrialComplete({
            trialId: this.comboTrial.trialId,
            elapsedSec: this.comboTrial.completedAt || this.comboTrial.elapsed || this.time,
            runtime: this.comboTrial,
          });
        }
      }
    }

    getComboTrialSnapshot() {
      if (!this.comboTrial) return null;
      const doneSteps = this.comboTrial.steps.filter((s) => s.done).length;
      return {
        trialId: this.comboTrial.trialId,
        title: this.comboTrial.title,
        icon: this.comboTrial.icon,
        track: this.comboTrial.track,
        sparringMode: this.comboTrial.sparringMode,
        tip: this.comboTrial.tip,
        elapsed: this.comboTrial.completed && this.comboTrial.completedAt !== null
          ? this.comboTrial.completedAt
          : (this.comboTrial.elapsed || 0),
        completed: Boolean(this.comboTrial.completed),
        celebrationTimer: this.comboTrial.celebrationTimer || 0,
        doneSteps,
        totalSteps: this.comboTrial.steps.length,
        steps: this.comboTrial.steps.map((s) => ({
          key: s.key,
          label: s.label,
          current: s.current,
          target: s.target,
          done: s.done,
        })),
      };
    }

    _pickTacticalTarget(originX, originZ, maxRange) {
      const tp = this.tacticsProfile;
      let brokenBoss = null;
      let lowHpFoe = null;
      let lowHpRatio = 0.35;
      let nearest = null;
      let bestDist = maxRange || 360;
      for (const e of this.enemies) {
        if (e.hp <= 0) continue;
        const d = Math.min(Math.hypot(e.x - this.player.x, e.z - this.player.z), Math.hypot(e.x - originX, e.z - originZ));
        if (d > (maxRange || 360)) continue;
        if (tp && tp.hasBossBreakPunish && e.isBoss && e.breakTimer > 0) {
          brokenBoss = e;
        }
        if (tp && tp.hasLowHpFinisher && e.maxHp > 0 && (e.hp / e.maxHp) < lowHpRatio) {
          lowHpRatio = e.hp / e.maxHp;
          lowHpFoe = e;
        }
        if (d < bestDist) {
          bestDist = d;
          nearest = e;
        }
      }
      return brokenBoss || lowHpFoe || nearest;
    }

    _applyTacticsAllyDamage(baseDmg, target) {
      const tp = this.tacticsProfile;
      if (!tp) return Math.max(1, Math.round(baseDmg || 1));
      let mult = tp.dmgMult || 1.0;
      if (tp.hasBossBreakPunish && target && target.isBoss && target.breakTimer > 0) {
        mult *= 1.30;
      }
      if (tp.hasLowHpFinisher && target && target.maxHp > 0 && (target.hp / target.maxHp) < 0.35) {
        mult *= 1.20;
      }
      return Math.max(1, Math.round((baseDmg || 1) * mult));
    }

    getCompanionTacticsHudSnapshot() {
      const tp = this.tacticsProfile;
      if (!tp || !tp.isActive) return null;
      const gCount = tp.activeGambits ? tp.activeGambits.length : 0;
      const gTag = gCount > 0 ? ` · ${gCount} GAMBIT${gCount === 1 ? '' : 'S'}` : '';
      const coordTag = `(${tp.aggression >= 0 ? '+' : ''}${tp.aggression},${tp.approach >= 0 ? '+' : ''}${tp.approach})`;
      return {
        label: `🧭 ${tp.quadrant.icon} ${tp.quadrant.label.toUpperCase()} ${coordTag}${gTag}`,
        color: tp.quadrant.color || '#74c0fc',
        aggression: tp.aggression,
        approach: tp.approach,
        gambitCount: gCount,
      };
    }

    getHeroClassHudSnapshot() {
      const cp = this.heroClassProfile;
      const cls = cp && cp.activeClass;
      if (!cls) return null;
      const chains = Array.isArray(cp.equippedChains) ? cp.equippedChains.length : 0;
      const chTag = chains > 0 ? ` · ${chains} CHAIN${chains === 1 ? '' : 'S'}` : '';
      return {
        id: cls.id,
        tier: cls.tier || 1,
        alignment: cls.alignment || 'neutral',
        color: cls.color || '#d9a441',
        auraColor: cls.auraColor || 'rgba(248,217,124,0.45)',
        label: `⚜ ${cls.icon} ${cls.name.toUpperCase()} T${cls.tier}${chTag}`,
      };
    }

    getSpellGrimoireHudSnapshot() {
      const prof = this.spellGrimoireProfile;
      if (!prof || !Array.isArray(prof.equipped)) return null;
      const slots = [0, 1].map((idx) => {
        const sp = prof.equipped[idx] || null;
        if (!sp) return null;
        const cd = Math.max(0, Number(this.spellSlotCds[idx] || 0));
        return {
          slotIdx: idx,
          id: sp.id,
          name: sp.name,
          icon: sp.icon,
          color: sp.color,
          rank: sp.rank || 1,
          stCost: sp.stCost,
          cd: Number(cd.toFixed(1)),
          maxCd: sp.cooldown || 7,
          ready: cd <= 0 && this.player && this.player.st >= sp.stCost,
        };
      });
      if (!slots[0] && !slots[1]) return null;
      const weaveRem = this.lastSpellCast
        ? Math.max(0, 4.0 - ((this.time || 0) - this.lastSpellCast.time))
        : 0;
      return {
        slots,
        lastSpellId: weaveRem > 0 ? this.lastSpellCast.spellId : null,
        weaveRem: Number(weaveRem.toFixed(1)),
      };
    }

    castSpellSlot(slotIdx) {
      if (this.status !== 'fighting' || this.paused) return { ok: false, reason: 'Not in active combat.' };
      const idx = Number(slotIdx);
      if (idx !== 0 && idx !== 1) return { ok: false, reason: 'Invalid spell slot.' };
      const prof = this.spellGrimoireProfile;
      const sp = prof && Array.isArray(prof.equipped) ? prof.equipped[idx] : null;
      if (!sp) return { ok: false, reason: `Spell Slot ${idx === 0 ? 'A' : 'B'} is empty.` };
      if ((this.spellSlotCds[idx] || 0) > 0) {
        return { ok: false, reason: `${sp.name} recharging (${this.spellSlotCds[idx].toFixed(1)}s).` };
      }
      const p = this.player;
      if (p.st < sp.stCost) {
        return { ok: false, reason: `Need ${sp.stCost} ST to cast ${sp.name}.` };
      }

      p.st = Math.max(0, p.st - sp.stCost);
      this.spellSlotCds[idx] = sp.cooldown || 7.0;
      this.stats.spellsCast = (this.stats.spellsCast || 0) + 1;
      if (this.spellGrimoireState) {
        this.spellGrimoireState.totalCasts = (this.spellGrimoireState.totalCasts || 0) + 1;
      }

      // Check Spellweave Resonance Combo (chaining two distinct spells within 4.0s!)
      const SG = root.LOM && root.LOM.SpellGrimoire;
      const isSpellweave = Boolean(
        this.lastSpellCast &&
        this.lastSpellCast.spellId !== sp.id &&
        ((this.time || 0) - this.lastSpellCast.time) <= 4.0
      );
      const weavePair = isSpellweave && SG && typeof SG.findSpellweavePair === 'function'
        ? SG.findSpellweavePair(this.lastSpellCast.spellId, sp.id)
        : null;
      const weaveMult = isSpellweave ? (sp.spellweaveMult || 1.25) : 1.0;
      if (isSpellweave) {
        this.stats.spellweavesTriggered = (this.stats.spellweavesTriggered || 0) + 1;
        if (this.spellGrimoireState) {
          this.spellGrimoireState.totalSpellweaves = (this.spellGrimoireState.totalSpellweaves || 0) + 1;
        }
        this.lastSpellCast = null;
      } else {
        this.lastSpellCast = { spellId: sp.id, time: this.time || 0 };
      }

      const basePower = Math.round(((this.heroStats.totalAtk || 14) + (this.heroStats.instBonus || 0) * 0.85) * (sp.powerMult || 1.8) * weaveMult);
      const living = this.enemies.filter((e) => e.hp > 0);
      let targetX = clamp(p.x + p.facing * 180, ARENA.minX + 30, this.arenaMaxX - 30);
      let targetZ = p.z;
      if (living.length > 0) {
        let nearest = living[0];
        let bestD = Infinity;
        for (const e of living) {
          const d = Math.hypot(e.x - p.x, e.z - p.z);
          if (d < bestD) { bestD = d; nearest = e; }
        }
        targetX = nearest.x;
        targetZ = nearest.z;
      }

      let hits = 0;
      if (sp.id === 'wisp_solar_lance') {
        for (const e of living) {
          const ahead = (e.x - p.x) * p.facing >= -36;
          if (ahead && Math.abs(e.z - p.z) <= 84) {
            this._damageEnemy(e, basePower, p.facing, true, true, { isInstrument: true, spellElement: 'light' });
            if (e.maxStagger > 0 && e.breakTimer <= 0) e.stagger = Math.min(e.maxStagger, (e.stagger || 0) + Math.round(e.maxStagger * 0.22));
            hits++;
          }
        }
      } else if (sp.id === 'shade_eclipse_vortex') {
        for (const e of living) {
          const d = Math.hypot(e.x - targetX, e.z - targetZ);
          if (d <= 220) {
            e.x = clamp(e.x + (targetX - e.x) * 0.45, ARENA.minX + 20, this.arenaMaxX - 20);
            e.z = clamp(e.z + (targetZ - e.z) * 0.45, this.arenaMinZ + 10, this.arenaMaxZ - 10);
            this._damageEnemy(e, basePower, p.facing, true, true, { isInstrument: true, spellElement: 'dark' });
            hits++;
          }
        }
      } else if (sp.id === 'dryad_mana_bloom') {
        const healAmt = Math.round((sp.healAmt || 26) * weaveMult);
        p.hp = Math.min(p.maxHp, p.hp + healAmt);
        this._spawnFloatingText(p.x, p.z - 62, `🌿 +${healAmt} HP BLOOM!`, '#69db7c', true);
        for (const e of living) {
          if (Math.hypot(e.x - p.x, e.z - p.z) <= 195) {
            this._damageEnemy(e, basePower, Math.sign(e.x - p.x) || p.facing, true, true, { isInstrument: true, spellElement: 'earth' });
            hits++;
          }
        }
      } else if (sp.id === 'aura_golden_aegis') {
        p.invuln = Math.max(p.invuln || 0, (sp.invulnSec || 2.0) * (isSpellweave ? 1.25 : 1.0));
        if (isSpellweave) p.st = Math.min(100, p.st + 12);
        for (const e of living) {
          if (Math.hypot(e.x - p.x, e.z - p.z) <= 210) {
            this._damageEnemy(e, basePower, Math.sign(e.x - p.x) || p.facing, true, true, { breaksGuard: true, isInstrument: true, spellElement: 'light' });
            if (e.maxStagger > 0 && e.breakTimer <= 0) e.stagger = Math.min(e.maxStagger, (e.stagger || 0) + Math.round(e.maxStagger * 0.24));
            hits++;
          }
        }
      } else if (sp.id === 'sala_crimson_meteor') {
        for (const e of living) {
          if (Math.hypot(e.x - targetX, e.z - targetZ) <= 185) {
            this._damageEnemy(e, basePower, p.facing, true, true, { breaksGuard: true, isInstrument: true, spellElement: 'fire' });
            e.burnTimer = Math.max(e.burnTimer || 0, 4.0);
            e.burnTick = 0.5;
            e.primedElement = 'fire';
            e.primedTimer = 5.5;
            hits++;
          }
        }
      } else if (sp.id === 'gnome_terra_fissure') {
        this._checkShortcutWallHit(true, true, p.x + p.facing * 90, p.z, 170, 90);
        for (const e of living) {
          if (Math.hypot(e.x - p.x, e.z - p.z) <= 240) {
            this._damageEnemy(e, basePower, Math.sign(e.x - p.x) || p.facing, true, true, { breaksGuard: true, isInstrument: true, spellElement: 'earth' });
            if (e.maxStagger > 0 && e.breakTimer <= 0) {
              e.stagger = Math.min(e.maxStagger, (e.stagger || 0) + Math.round(e.maxStagger * 0.28));
              if (e.stagger >= e.maxStagger) this._triggerBossBreak(e);
            }
            hits++;
          }
        }
      } else if (sp.id === 'jinn_tempest_cyclone') {
        for (const e of living) {
          if (Math.hypot(e.x - targetX, e.z - targetZ) <= 210) {
            if (!e.isBoss) {
              e.vy = Math.max(e.vy || 0, 260);
              e.y = Math.max(e.y || 0, 14);
            }
            e.primedElement = 'wind';
            e.primedTimer = 5.0;
            this._damageEnemy(e, basePower, p.facing, true, true, { isInstrument: true, spellElement: 'wind' });
            hits++;
          }
        }
      } else if (sp.id === 'undine_tidal_surge') {
        for (const e of living) {
          if (Math.abs(e.z - p.z) <= 130) {
            const hadFire = e.primedElement === 'fire' || (e.burnTimer || 0) > 0;
            const dmg = hadFire ? Math.round(basePower * 1.25) : basePower;
            if (hadFire) {
              this.stats.reactionsTriggered = (this.stats.reactionsTriggered || 0) + 1;
              this._spawnFloatingText(e.x, e.z - 58, '💥 THERMAL SHATTER!', '#ff922b', true);
            }
            e.chillTimer = Math.max(e.chillTimer || 0, 3.5);
            e.primedElement = 'water';
            e.primedTimer = 5.0;
            this._damageEnemy(e, dmg, p.facing, true, true, { isInstrument: true, spellElement: 'water' });
            hits++;
          }
        }
      }

      this.spellVfx.push({
        kind: sp.vfxKind || 'solar_beam',
        x: (sp.vfxKind === 'eclipse_vortex' || sp.vfxKind === 'crimson_meteor' || sp.vfxKind === 'tempest_cyclone') ? targetX : p.x,
        z: (sp.vfxKind === 'eclipse_vortex' || sp.vfxKind === 'crimson_meteor' || sp.vfxKind === 'tempest_cyclone') ? targetZ : p.z,
        facing: p.facing || 1,
        color: sp.color || '#ffe066',
        accent: sp.accent || '#ffffff',
        life: 0.72,
        maxLife: 0.72,
        isSpellweave,
      });
      if (this.spellVfx.length > 10) this.spellVfx.shift();

      this._spawnBurst(targetX, targetZ, 22, sp.color || '#ffe066', isSpellweave ? 24 : 16);
      this._addDirectionalShake(isSpellweave ? 9 : 6, p.facing, 0.25);
      if (this.audio && this.audio.playInstrument) this.audio.playInstrument(sp.element || 'light');
      if (this.onRumble) this.onRumble(isSpellweave ? 110 : 75, isSpellweave ? 0.55 : 0.35, 0.45);
      const castBanner = isSpellweave && weavePair
        ? `${weavePair.icon} SPELLWEAVE: ${weavePair.name.toUpperCase()}!`
        : `${sp.icon} ${sp.name.toUpperCase()}!`;
      this._spawnFloatingText(p.x, p.z - 76, castBanner, isSpellweave && weavePair ? weavePair.color : sp.color, true);
      this.triggerBossAspect('spell', null);
      this._chargeGeoSigilDischarge(null);
      return { ok: true, spell: sp, hits, isSpellweave, weavePair, damage: basePower };
    }

    /** Compact HUD snapshot for the equipped Geo Academy Arcane Sigil */
    getGeoSigilHudSnapshot() {
      const sig = this.geoAcademyProfile && this.geoAcademyProfile.activeSigil;
      if (!sig) return null;
      const cd = Math.max(0, Number((this.geoSigilCd || 0).toFixed(1)));
      const hitsNeeded = sig.hitsNeeded || 4;
      const hits = Math.min(hitsNeeded, this.geoSigilHits || 0);
      const shortName = sig.name.replace(/\s+Sigil$/i, '');
      const statusTxt = cd > 0 ? `${cd}s` : `${hits}/${hitsNeeded}⚡`;
      return {
        id: sig.id,
        name: sig.name,
        procName: sig.procName,
        icon: sig.icon,
        color: sig.color,
        rank: sig.rank || 1,
        cd,
        maxCd: sig.procCd || 9.0,
        hits,
        hitsNeeded,
        ready: cd <= 0,
        label: `🎓 ${sig.icon} ${shortName} ${'★'.repeat(sig.rank || 1)} · ${statusTxt}`,
      };
    }

    /** Charges & unleashes the equipped Geo Academy Arcane Sigil Discharge (4 hits, ~9s CD) */
    _chargeGeoSigilDischarge(contextEnemy = null) {
      const sig = this.geoAcademyProfile && this.geoAcademyProfile.activeSigil;
      if (!sig) return { ok: false, reason: 'No Arcane Sigil equipped.' };
      if ((this.geoSigilCd || 0) > 0) return { ok: false, reason: 'Sigil recharging.' };
      const p = this.player;
      if (!p) return { ok: false, reason: 'No player.' };

      const hitsNeeded = sig.hitsNeeded || 4;
      this.geoSigilHits = (this.geoSigilHits || 0) + 1;
      if (this.geoSigilHits < hitsNeeded) {
        return { ok: true, fired: false, hits: this.geoSigilHits, hitsNeeded };
      }

      // Guard against recursion by resetting hits & arming cooldown first
      this.geoSigilHits = 0;
      this.geoSigilCd = sig.procCd || 9.0;
      this.stats.geoSigilProcs = (this.stats.geoSigilProcs || 0) + 1;
      if (this.geoAcademyState) {
        this.geoAcademyState.totalProcs = (this.geoAcademyState.totalProcs || 0) + 1;
      }

      const nearest = contextEnemy && contextEnemy.hp > 0 ? contextEnemy : this.getNearestEnemy();
      const ox = nearest ? nearest.x : Math.max(70, Math.min(this.arenaW - 70, p.x + (p.facing || 1) * 95));
      const oz = nearest ? nearest.z : p.z;
      const baseDmg = Math.max(12, Math.round((this.heroStats.totalAtk || 14) * (sig.procMult || 1.4)));
      const rad = sig.procKind === 'zephyr_chain' ? 245 : sig.procKind === 'golden_prism' ? 205 : 190;
      let hits = 0;

      if (sig.procHealPct && sig.procHealPct > 0) {
        const heal = Math.max(4, Math.round((p.maxHp || 100) * sig.procHealPct));
        p.hp = Math.min(p.maxHp, p.hp + heal);
      }
      if (sig.procStGain && sig.procStGain > 0) {
        p.st = Math.min(100, (p.st || 0) + sig.procStGain);
      }
      if (sig.procGoldBonus && sig.procGoldBonus > 0) {
        this.geoSigilGoldEarned = (this.geoSigilGoldEarned || 0) + sig.procGoldBonus;
      }

      for (const e of this.enemies) {
        if (e.hp <= 0) continue;
        if (Math.hypot(e.x - ox, (e.z - oz) * 1.35) <= rad) {
          if (sig.procKind === 'flame_nova') {
            e.burnTimer = Math.max(e.burnTimer || 0, 3.5);
            e.burnTick = 0.55;
          } else if (sig.procKind === 'tidal_siphon') {
            e.chillTimer = Math.max(e.chillTimer || 0, 3.5);
          } else if (sig.procKind === 'umbral_drain' && !e.isBoss) {
            e.x += (ox - e.x) * 0.4;
            e.z += (oz - e.z) * 0.4;
          }
          if (sig.procStagger && e.isBoss && e.maxStagger > 0 && e.breakTimer <= 0) {
            e.stagger = Math.min(e.maxStagger, (e.stagger || 0) + sig.procStagger);
            if (e.stagger >= e.maxStagger) this._triggerBossBreak(e);
          }
          this._damageEnemy(e, baseDmg, p.facing || 1, true, true, {
            breaksGuard: sig.procKind === 'earth_aegis' || sig.procKind === 'golden_prism',
            isInstrument: true,
            isGeoSigilProc: true,
            spellElement: sig.element,
          });
          hits += 1;
        }
      }

      this.geoSigilVfx.push({
        x: ox,
        z: oz,
        rad,
        color: sig.color || '#ffe066',
        icon: sig.icon || '✨',
        kind: sig.procKind || 'radiant_heal',
        life: 0.85,
        maxLife: 0.85,
      });
      if (this.geoSigilVfx.length > 4) this.geoSigilVfx.shift();
      this._spawnBurst(ox, oz, 16, sig.color || '#ffe066', 18);
      this._addDirectionalShake(5, p.facing || 1, 0.2);
      this._spawnFloatingText(ox, oz - 68, `${sig.icon} ${sig.procName.toUpperCase()}!`, sig.color || '#ffe066', true);
      return { ok: true, fired: true, sigil: sig, hits, damage: baseDmg };
    }

    /** Compact HUD snapshot for the equipped Niccolo's Grand Bazaar Golden Merchant Signet */
    getBazaarSignetHudSnapshot() {
      const sig = this.bazaarProfile && this.bazaarProfile.activeSignet;
      if (!sig) return null;
      const cd = Math.max(0, Number((this.bazaarSignetCd || 0).toFixed(1)));
      const shortName = sig.name.replace(/^(Niccolo's|Domina|Geo|Polpota|Ulkan|Teapo's)\s+/i, '');
      const statusTxt = cd > 0 ? `${cd}s` : 'READY';
      return {
        id: sig.id,
        name: sig.name,
        procName: sig.procName,
        icon: sig.icon,
        color: sig.color,
        rank: sig.rank || 1,
        cd,
        maxCd: sig.procCd || 8.0,
        ready: cd <= 0,
        label: `🪙 ${sig.icon} ${shortName} ${'★'.repeat(sig.rank || 1)} · ${statusTxt}`,
      };
    }

    /** Triggers the equipped Merchant Signet's live 2.5D Golden Lucre Proc on Crits, Heavies, or Enemy Kills */
    triggerBazaarSignetProc(triggerKind, contextEnemy = null) {
      const sig = this.bazaarProfile && this.bazaarProfile.activeSignet;
      if (!sig) return { ok: false, reason: 'No Merchant Signet equipped.' };
      if ((this.bazaarSignetCd || 0) > 0) return { ok: false, reason: 'Signet recharging.' };
      const p = this.player;
      if (!p) return { ok: false, reason: 'No player.' };

      // Arm cooldown immediately to prevent any recursive proc loops
      this.bazaarSignetCd = sig.procCd || 8.0;
      this.stats.bazaarSignetProcs = (this.stats.bazaarSignetProcs || 0) + 1;
      if (this.bazaarState) {
        this.bazaarState.totalProcs = (this.bazaarState.totalProcs || 0) + 1;
      }

      const nearest = contextEnemy && contextEnemy.hp > 0 ? contextEnemy : this.getNearestEnemy();
      const ox = nearest ? nearest.x : Math.max(70, Math.min(this.arenaW - 70, p.x + (p.facing || 1) * 90));
      const oz = nearest ? nearest.z : p.z;
      const baseDmg = Math.max(12, Math.round((this.heroStats.totalAtk || 14) * (sig.procMult || 1.4)));
      const rad = sig.procKind === 'pearl_surge' ? 235 : sig.procKind === 'sovereign_jackpot' ? 215 : 185;
      let hits = 0;

      if (sig.procHealPct && sig.procHealPct > 0) {
        const heal = Math.max(4, Math.round((p.maxHp || 100) * sig.procHealPct));
        p.hp = Math.min(p.maxHp, p.hp + heal);
      }
      if (sig.procStGain && sig.procStGain > 0) {
        p.st = Math.min(100, (p.st || 0) + sig.procStGain);
      }
      if (sig.procGoldBonus && sig.procGoldBonus > 0) {
        this.bazaarGoldEarned = (this.bazaarGoldEarned || 0) + sig.procGoldBonus;
      }

      for (const e of this.enemies) {
        if (e.hp <= 0) continue;
        if (Math.hypot(e.x - ox, (e.z - oz) * 1.35) <= rad) {
          if (sig.procKind === 'bullion_nova') {
            e.burnTimer = Math.max(e.burnTimer || 0, 3.5);
            e.burnTick = 0.55;
          } else if (sig.procKind === 'sapphire_chill') {
            e.chillTimer = Math.max(e.chillTimer || 0, 3.5);
          }
          if (sig.procStagger && e.isBoss && e.maxStagger > 0 && e.breakTimer <= 0) {
            e.stagger = Math.min(e.maxStagger, (e.stagger || 0) + sig.procStagger);
            if (e.stagger >= e.maxStagger) this._triggerBossBreak(e);
          }
          this._damageEnemy(e, baseDmg, p.facing || 1, true, true, {
            breaksGuard: sig.procKind === 'bullion_nova' || sig.procKind === 'sovereign_jackpot',
            isInstrument: true,
            isBazaarSignetProc: true,
            spellElement: sig.element,
          });
          hits += 1;
        }
      }

      this.bazaarSignetVfx.push({
        x: ox,
        z: oz,
        rad,
        color: sig.color || '#ffd43b',
        icon: sig.icon || '🪙',
        kind: sig.procKind || 'coin_spiral',
        life: 0.85,
        maxLife: 0.85,
      });
      if (this.bazaarSignetVfx.length > 4) this.bazaarSignetVfx.shift();
      this._spawnBurst(ox, oz, 16, sig.color || '#ffd43b', 18);
      this._addDirectionalShake(5, p.facing || 1, 0.2);
      const goldTag = sig.procGoldBonus ? ` (+${sig.procGoldBonus}G)` : '';
      this._spawnFloatingText(ox, oz - 74, `${sig.icon} ${sig.procName.toUpperCase()}!${goldTag}`, sig.color || '#ffd43b', true);
      return { ok: true, fired: true, triggerKind, signet: sig, hits, damage: baseDmg, goldBonus: sig.procGoldBonus || 0 };
    }

    /** Compact HUD snapshot for the equipped Major Boss Aspect Ring */
    getBossSoulHudSnapshot() {
      const prof = this.bossSoulProfile;
      const maj = prof && prof.majorSoul;
      if (!maj) return null;
      const cd = Math.max(0, Number((this.bossSoulCd || 0).toFixed(1)));
      const trigMap = { parry: 'PARRY', dash: 'DASH', finisher: 'FINISH', spell: 'SPELL', kill: 'KILL' };
      return {
        id: maj.id,
        name: maj.name,
        majorName: maj.majorName,
        icon: maj.icon,
        color: maj.color,
        rank: maj.rank || 1,
        trigger: maj.trigger,
        triggerLabel: trigMap[maj.trigger] || 'PROC',
        cd,
        maxCd: maj.cd || 5.5,
        ready: cd <= 0,
        resCount: Array.isArray(prof.activeResonances) ? prof.activeResonances.length : 0,
      };
    }

    /** Reactive Major Boss Aspect trigger on Parry / Dash / Finisher / Spell / Kill */
    triggerBossAspect(eventKind, contextEnemy = null) {
      const prof = this.bossSoulProfile;
      const maj = prof && prof.majorSoul;
      if (!maj || maj.trigger !== eventKind) return { ok: false, reason: 'No matching Major Aspect.' };
      if ((this.bossSoulCd || 0) > 0) return { ok: false, reason: 'Aspect recharging.' };
      const p = this.player;
      if (!p) return { ok: false, reason: 'No player.' };

      // Set cooldown first so nested kills/hits can never recurse
      this.bossSoulCd = maj.cd || 5.5;
      this.stats.bossSoulProcs = (this.stats.bossSoulProcs || 0) + 1;
      if (this.bossSoulsState) {
        this.bossSoulsState.totalProcs = (this.bossSoulsState.totalProcs || 0) + 1;
      }

      const procBoost = 1 + ((prof.procPowerPct || 0) / 100);
      const baseDmg = Math.max(12, Math.round((this.heroStats.totalAtk || 14) * (maj.majorMult || 1.5) * procBoost));
      const nearest = contextEnemy && contextEnemy.hp > 0 ? contextEnemy : this.getNearestEnemy();
      const ox = nearest ? nearest.x : Math.max(70, Math.min(this.arenaW - 70, p.x + p.facing * 105));
      const oz = nearest ? nearest.z : p.z;
      const eff = maj.majorEffect || 'prism_nova';
      let hits = 0;

      if (maj.healAmt && maj.healAmt > 0) {
        p.hp = Math.min(p.maxHp, p.hp + maj.healAmt);
      }

      const hitInRadius = (cx, cz, rad, extra = {}) => {
        for (const e of this.enemies) {
          if (e.hp <= 0) continue;
          if (Math.hypot(e.x - cx, (e.z - cz) * 1.35) <= rad) {
            if (extra.burn) { e.burnTimer = Math.max(e.burnTimer || 0, 3.0); e.burnTick = 0.55; }
            if (extra.chill) { e.chillTimer = Math.max(e.chillTimer || 0, 3.0); }
            if (extra.pull) { e.x += (cx - e.x) * 0.45; e.z += (cz - e.z) * 0.45; }
            if (extra.launch && !e.isBoss) { e.vy = Math.max(e.vy || 0, 260); }
            if (extra.stagger && e.isBoss && e.maxStagger > 0 && e.breakTimer <= 0) {
              e.stagger = Math.min(e.maxStagger, (e.stagger || 0) + extra.stagger);
              if (e.stagger >= e.maxStagger) this._triggerBossBreak(e);
            }
            this._damageEnemy(e, baseDmg, p.facing, true, true, { breaksGuard: Boolean(extra.breaksGuard), isInstrument: true, spellElement: maj.element });
            hits++;
          }
        }
      };

      if (eff === 'thorn_wave' || eff === 'mirror_slash') {
        hitInRadius(p.x + p.facing * 50, p.z, 155, { stagger: 14 });
        if (eff === 'mirror_slash') p.st = Math.min(100, p.st + 10);
      } else if (eff === 'prism_nova' || eff === 'solar_flare') {
        hitInRadius(p.x, p.z, 185, { breaksGuard: true, stagger: 24, burn: eff === 'solar_flare' });
        p.st = Math.min(100, p.st + 14);
      } else if (eff === 'soul_siphon' || eff === 'void_pulse') {
        hitInRadius(ox, oz, 175, { pull: eff === 'void_pulse', stagger: 16 });
        if (eff === 'void_pulse') p.st = Math.min(100, p.st + 12);
      } else if (eff === 'flame_pillar') {
        hitInRadius(ox, oz, 155, { burn: true, breaksGuard: true, stagger: 18 });
      } else if (eff === 'tidal_crush') {
        hitInRadius(ox, oz, 185, { chill: true, stagger: 16 });
      } else if (eff === 'gale_ring') {
        hitInRadius(p.x, p.z, 170, { launch: true, stagger: 14 });
        p.st = Math.min(100, p.st + 12);
        if (this.spellSlotCds) {
          this.spellSlotCds[0] = Math.max(0, this.spellSlotCds[0] - 1.3);
          this.spellSlotCds[1] = Math.max(0, this.spellSlotCds[1] - 1.3);
        }
      } else if (eff === 'dragon_breath') {
        for (const e of this.enemies) {
          if (e.hp <= 0) continue;
          const dx = (e.x - p.x) * p.facing;
          if (dx >= -30 && dx <= 430 && Math.abs(e.z - p.z) <= 84) {
            this._damageEnemy(e, baseDmg, p.facing, true, true, { breaksGuard: true, isInstrument: true, spellElement: maj.element });
            hits++;
          }
        }
        p.st = Math.min(100, p.st + 12);
      } else if (eff === 'crystal_eruption') {
        hitInRadius(ox, oz, 175, { breaksGuard: true, stagger: 28 });
      } else {
        // eternity_nova
        hitInRadius(p.x + p.facing * 60, p.z, 225, { breaksGuard: true, stagger: 30 });
        p.st = Math.min(100, p.st + 12);
      }

      this.bossSoulVfx.push({
        kind: eff,
        x: (eff === 'flame_pillar' || eff === 'tidal_crush' || eff === 'crystal_eruption' || eff === 'soul_siphon' || eff === 'void_pulse') ? ox : p.x,
        z: (eff === 'flame_pillar' || eff === 'tidal_crush' || eff === 'crystal_eruption' || eff === 'soul_siphon' || eff === 'void_pulse') ? oz : p.z,
        facing: p.facing || 1,
        icon: maj.icon,
        color: maj.color || '#ffe066',
        life: 0.68,
        maxLife: 0.68,
      });
      if (this.bossSoulVfx.length > 6) this.bossSoulVfx.shift();

      this._spawnBurst(ox, oz, 24, maj.color || '#ffe066', 18);
      this._addDirectionalShake(6.5, p.facing, 0.22);
      if (this.onRumble) this.onRumble(80, 0.4, 0.45);
      this._spawnFloatingText(p.x, p.z - 86, `💍 ${maj.icon} ${maj.majorName.toUpperCase()}!`, maj.color || '#ffe066', true);
      return { ok: true, soul: maj, hits, damage: baseDmg };
    }

    /** Compact HUD snapshot for equipped Armor & Mantle Smithy Set / Prism Shield */
    getArmorSmithyHudSnapshot() {
      const prof = this.armorSmithyProfile;
      if (!prof) return null;
      const set3 = prof.activeThreePieceSet;
      const best2 = !set3 && Array.isArray(prof.activeSetBonuses) && prof.activeSetBonuses[0] ? prof.activeSetBonuses[0].set : null;
      const activeSet = set3 || best2;
      if (!activeSet && (this.armorPrismShieldMax || 0) <= 0) return null;
      return {
        setName: activeSet ? activeSet.name : 'Armor Set',
        icon: activeSet ? activeSet.icon : '🛡',
        color: activeSet ? activeSet.color : '#ae3ec9',
        isThreePiece: Boolean(set3),
        traitId: prof.activeTraitId || null,
        traitName: prof.activeTraitName || (activeSet ? '2pc Set' : ''),
        prismShield: Math.max(0, Math.round(this.armorPrismShield || 0)),
        prismShieldMax: Math.max(0, Math.round(this.armorPrismShieldMax || 0)),
        defBonus: prof.defBonus || 0,
      };
    }

    /** Reactive 3-Piece Armor Set Combat Traits (Briar Dash, Ember Thorns, Lunar Ward, Chrono Parry) */
    _triggerArmorTrait(eventKind, attackerEnemy = null) {
      const prof = this.armorSmithyProfile;
      const traitId = prof && prof.activeTraitId;
      const p = this.player;
      if (!traitId || !p) return { ok: false };

      if (traitId === 'briar_dash' && eventKind === 'dash') {
        p.invuln = Math.max(p.invuln, 0.40);
        if ((this.armorTraitCd || 0) <= 0) {
          this.armorTraitCd = 2.2;
          p.hp = Math.min(p.maxHp, p.hp + 6);
          this.stats.armorProcs = (this.stats.armorProcs || 0) + 1;
          this.armorVfx.push({ x: p.x, z: p.z, color: '#40c057', life: 0.45, maxLife: 0.45 });
          this._spawnFloatingText(p.x, p.z - 64, '🌿 BRIAR DASH +6 HP!', '#69db7c', false);
          return { ok: true, traitId };
        }
        return { ok: true, traitId };
      }

      if (traitId === 'ember_thorns' && (eventKind === 'guard' || eventKind === 'hurt') && (this.armorTraitCd || 0) <= 0) {
        this.armorTraitCd = 2.5;
        this.stats.armorProcs = (this.stats.armorProcs || 0) + 1;
        const thornDmg = Math.max(12, Math.round((this.heroStats.totalAtk || 14) * 1.15));
        let hits = 0;
        for (const e of this.enemies) {
          if (e.hp <= 0) continue;
          if (Math.hypot(e.x - p.x, (e.z - p.z) * 1.35) <= 155) {
            e.burnTimer = Math.max(e.burnTimer || 0, 3.0);
            e.burnTick = 0.55;
            this._damageEnemy(e, thornDmg, p.facing, true, true, { isInstrument: true, spellElement: 'fire' });
            hits++;
          }
        }
        this.armorVfx.push({ x: p.x, z: p.z, color: '#ff6b6b', life: 0.52, maxLife: 0.52 });
        this._spawnBurst(p.x, p.z, 18, '#ff6b6b', 16);
        this._spawnFloatingText(p.x, p.z - 68, '🔥 EMBER THORNS!', '#ff8787', true);
        return { ok: true, traitId, hits };
      }

      if (traitId === 'lunar_ward' && (eventKind === 'parry' || eventKind === 'hurt') && (this.armorTraitCd || 0) <= 0) {
        this.armorTraitCd = 3.0;
        this.stats.armorProcs = (this.stats.armorProcs || 0) + 1;
        p.st = Math.min(100, p.st + 14);
        if (this.spellSlotCds) {
          this.spellSlotCds[0] = Math.max(0, this.spellSlotCds[0] - 1.0);
          this.spellSlotCds[1] = Math.max(0, this.spellSlotCds[1] - 1.0);
        }
        this.armorVfx.push({ x: p.x, z: p.z, color: '#4dabf7', life: 0.5, maxLife: 0.5 });
        this._spawnFloatingText(p.x, p.z - 68, '🌙 LUNAR WARD! +14 ST · -1s CD', '#74c0fc', true);
        return { ok: true, traitId };
      }

      if (traitId === 'chrono_parry' && eventKind === 'parry') {
        this.stats.armorProcs = (this.stats.armorProcs || 0) + 1;
        const waveDmg = Math.max(14, Math.round((this.heroStats.totalAtk || 14) * 1.35));
        let hits = 0;
        for (const e of this.enemies) {
          if (e.hp <= 0) continue;
          if (Math.hypot(e.x - p.x, (e.z - p.z) * 1.35) <= 185) {
            if (e.isBoss && e.maxStagger > 0 && e.breakTimer <= 0) {
              e.stagger = Math.min(e.maxStagger, (e.stagger || 0) + 20);
              if (e.stagger >= e.maxStagger) this._triggerBossBreak(e);
            }
            this._damageEnemy(e, waveDmg, p.facing, true, true, { breaksGuard: true, isInstrument: true, spellElement: 'wind' });
            hits++;
          }
        }
        this.armorVfx.push({ x: p.x, z: p.z, color: '#20c997', life: 0.56, maxLife: 0.56 });
        this._spawnBurst(p.x, p.z, 22, '#20c997', 18);
        this._spawnFloatingText(p.x, p.z - 76, '⚙ CHRONO PARRY SHOCKWAVE!', '#63e6be', true);
        return { ok: true, traitId, hits };
      }
      return { ok: false };
    }

    /** 2v2 Grand Boss Crucible HUD snapshot for Side-by-Side Twin Boss HP Bars & Synergy Timer */
    getCrucibleHudSnapshot() {
      if (!this.crucibleMatch) return null;
      const bosses = this.enemies.filter((e) => e.isBoss);
      return {
        match: this.crucibleMatch,
        bosses,
        livingCount: bosses.filter((b) => b.hp > 0).length,
        elapsed: Number((this.time || 0).toFixed(1)),
        goldSec: (this.crucibleMatch.parTimes && this.crucibleMatch.parTimes.goldSec) || 60,
        synergyCd: Math.max(0, Number((this.crucibleSynergyCd || 0).toFixed(1))),
        vengeanceActive: Boolean(this.crucibleVengeanceTriggered),
        synergyCount: this.crucibleSynergyCount || 0,
      };
    }

    /** Telegraphed Duo Boss Synergy Hazard (fires when both Crucible bosses are alive) */
    _triggerCrucibleDuoSynergy(livingBosses) {
      const m = this.crucibleMatch;
      if (!m || !this.player) return false;
      this.crucibleSynergyCount = (this.crucibleSynergyCount || 0) + 1;
      const p = this.player;
      const dmg = Math.max(18, Math.round(22 + m.tier * 4));
      const offsets = [-64, 64];
      for (const ox of offsets) {
        this.meteorStrikes.push({
          x: Math.max(90, Math.min(this.arenaW - 90, p.x + ox)),
          z: Math.max(295, Math.min(430, p.z + (ox < 0 ? -12 : 12))),
          radius: 56,
          timer: 1.35,
          maxTimer: 1.35,
          dmg,
          element: m.synergyElement || 'fire',
          color: m.synergyColor || '#ff922b',
        });
      }
      this.specialBannerTimer = 1.6;
      this.specialBannerText = `⚡ DUO SYNERGY: ${m.synergyName.toUpperCase()}!`;
      if (livingBosses && livingBosses[0]) {
        this._spawnBurst(livingBosses[0].x, livingBosses[0].z, 24, m.synergyColor || '#ffe066', 18);
      }
      if (livingBosses && livingBosses[1]) {
        this._spawnBurst(livingBosses[1].x, livingBosses[1].z, 24, m.synergyColor || '#ffe066', 18);
      }
      if (this.audio && this.audio.playBossRoar) this.audio.playBossRoar();
      return true;
    }

    /** Compact HUD snapshot for awakened Story Guest EX Dual-Unite & Party Encore Buff */
    getGuestEncoreHudSnapshot() {
      const g = this.storyGuest;
      const exDef = g && this.bondParlorProfile && this.bondParlorProfile.exMap && this.bondParlorProfile.exMap[g.id];
      const enc = this.guestEncoreBuff && this.guestEncoreBuff.timer > 0 ? this.guestEncoreBuff : null;
      if (!exDef && !enc) return null;
      return {
        isExAwakened: Boolean(exDef),
        exName: exDef ? exDef.name : null,
        encoreActive: Boolean(enc),
        encoreName: enc ? enc.name : null,
        encoreTimer: enc ? Number(enc.timer.toFixed(1)) : 0,
      };
    }

    /** Compact HUD snapshot for Active Botanical Dew Blessing from Trent's 3x3 Greenhouse */
    getGreenhouseDewHudSnapshot() {
      const dew = this.greenhouseProfile && this.greenhouseProfile.activeDew;
      if (!dew) return null;
      return {
        id: dew.id,
        name: dew.name,
        dewName: dew.dewName,
        icon: dew.icon,
        color: dew.color,
        battlesLeft: dew.battlesLeft || 1,
      };
    }

    /** Compact HUD snapshot for equipped Active Ancient Shrine Seal */
    getShrineSealHudSnapshot() {
      const seal = this.shrineProfile && this.shrineProfile.activeSeal;
      if (!seal) return null;
      return {
        id: seal.id,
        sealName: seal.sealName,
        icon: seal.icon,
        color: seal.color,
        awakenedCount: this.shrineProfile.awakenedCount || 1,
      };
    }

    _triggerHeroClassParryTrait(p) {
      const trait = this.heroClassProfile && this.heroClassProfile.trait;
      if (!trait || !p) return;
      if (trait.id === 'solar_aegis') {
        p.hp = Math.min(p.maxHp, p.hp + 14);
        p.st = Math.min(100, p.st + 10);
        this._spawnFloatingText(p.x, p.z - 72, '☀ SOLAR AEGIS! +14 HP +10 ST', '#ffd43b', false);
      } else if (trait.id === 'sacred_bastion') {
        p.hp = Math.min(p.maxHp, p.hp + 20);
        p.st = Math.min(100, p.st + 12);
        this.classBastionEmpowered = true;
        this._spawnBurst(p.x, p.z, 18, '#ffe066', 14);
        this._spawnFloatingText(p.x, p.z - 72, '🛡 SACRED BASTION! +20 HP · EMPOWERED!', '#ffe066', true);
      } else if (trait.id === 'sovereign_radiance' && (this.time || 0) >= (this.classTraitCd || 0)) {
        this.classTraitCd = (this.time || 0) + 3.5;
        p.hp = Math.min(p.maxHp, p.hp + 24);
        p.st = Math.min(100, p.st + 14);
        this.classBastionEmpowered = true;
        this._spawnBurst(p.x, p.z, 24, '#fff3bf', 18);
        this._spawnFloatingText(p.x, p.z - 72, '👑 SOVEREIGN RADIANCE! +24 HP +14 ST!', '#fff3bf', true);
      }
    }

    updateHeroStats(newStats, toastText) {
      if (newStats) {
        this.heroStats = newStats;
        this.jumiProfile = newStats.jumiProfile || this.jumiProfile;
        this.awakeningProfile = newStats.awakeningProfile || null;
        this.starForgeProfile = newStats.starForgeProfile || null;
        this.heroClassProfile = newStats.heroClassProfile || this.heroClassProfile;
        this.spellGrimoireProfile = newStats.spellGrimoireProfile || this.spellGrimoireProfile;
        this.bossSoulProfile = newStats.bossSoulProfile || this.bossSoulProfile;
        this.armorSmithyProfile = newStats.armorSmithyProfile || this.armorSmithyProfile;
        this.armorPrismShieldMax = (this.armorSmithyProfile && this.armorSmithyProfile.prismShieldHp) || 0;
        if (this.armorPrismShield > this.armorPrismShieldMax) this.armorPrismShield = this.armorPrismShieldMax;
      }
      if (toastText) {
        this._spawnFloatingText(this.player.x, this.player.z - 54, toastText, '#ffe8a3', false);
      }
    }

    /** Step 5 & Interactive Gamepad Ring Menu: Pause battle & open 6-slot Mana Ring Wheel */
    toggleRingMenu() {
      if (this.status !== 'fighting' || this.pendingSpireDraft) return false;
      this.ringMenuOpen = !this.ringMenuOpen;
      this.paused = this.ringMenuOpen;
      if (this.ringMenuOpen) {
        this.ringCursor = 0;
        this.ringAngle = 0;
        this.ringTargetAngle = 0;
        this.ringOpenProgress = 0;
        this.clearActionBuffer();
      }
      if (this.audio && this.audio.playRingOpen) this.audio.playRingOpen();
      return this.ringMenuOpen;
    }

    /** Record discrete press into simulation-time buffer (consumed once when action is legal) */
    _bufferAction(name) {
      this.actionBuffer[name] = this.time;
    }

    _hasBuffered(name) {
      const t = this.actionBuffer[name];
      if (t === undefined) return false;
      if (this.time - t > this.bufferWindow) {
        delete this.actionBuffer[name];
        return false;
      }
      return true;
    }

    _consumeBuffered(name) {
      delete this.actionBuffer[name];
    }

    clearActionBuffer() {
      this.actionBuffer = {};
    }

    spinRingMenu(dir) {
      if (!this.ringMenuOpen) return this.ringCursor;
      const step = dir < 0 ? -1 : 1;
      this.ringCursor = ((this.ringCursor || 0) + step + 8) % 8;
      this.ringTargetAngle = (this.ringTargetAngle || 0) - step * ((Math.PI * 2) / 8);
      if (this.audio && this.audio.playSwap) this.audio.playSwap();
      return this.ringCursor;
    }

    getRingMenuAction() {
      const actions = ['weapon', 'fruit', 'stance', 'instrument', 'retreat', 'resume', 'deck', 'feel'];
      return actions[(this.ringCursor || 0) % actions.length];
    }

    /** Milestone 3: Accessibility & Feel Toggles (shake intensity & reduced flash) */
    setFeelSettings(patch) {
      if (!patch) return this.feelSettings;
      if (patch.shakeIntensity && ['off', 'low', 'normal'].includes(patch.shakeIntensity)) {
        this.feelSettings.shakeIntensity = patch.shakeIntensity;
        if (patch.shakeIntensity === 'off') this.shake = 0;
      }
      if (typeof patch.reducedFlash === 'boolean') {
        this.feelSettings.reducedFlash = patch.reducedFlash;
        if (patch.reducedFlash) this.hitstopFlash = 0;
      }
      return this.feelSettings;
    }

    setNoEncounters(flag) {
      this.noEncounters = Boolean(flag);
      return this.noEncounters;
    }

    isDdaBypassed() {
      return Boolean(this.encounter && (this.encounter.isBossRush || this.encounter.isBossRematch || this.encounter.isDojo || this.encounter.isGuildContract || this.encounter.isSandbox || this.encounter.isCrucible));
    }

    setAdaptiveDifficulty(flag) {
      this.adaptiveDifficulty = Boolean(flag);
      if (this.difficultyManager && typeof this.difficultyManager.setEnabled === 'function') {
        this.difficultyManager.setEnabled(this.adaptiveDifficulty);
      }
      return this.adaptiveDifficulty;
    }

    getDdaSnapshot() {
      if (!this.difficultyManager || typeof this.difficultyManager.getSnapshot !== 'function') return null;
      return this.difficultyManager.getSnapshot(this.isDdaBypassed());
    }

    getRematchPaceSnapshot() {
      if (!this.encounter || !this.encounter.isBossRematch || !this.rematchBossId) return null;
      const bossDef = Schemas.ENEMIES && Schemas.ENEMIES[this.rematchBossId];
      const par =
        this.rematchParTimes ||
        (bossDef
          ? (() => {
              const hp = Math.max(100, Number(bossDef.maxHp || bossDef.hp || 220));
              const goldSec = Math.round(25 + Math.min(55, hp / 35));
              return { goldSec, silverSec: Math.round(goldSec * 1.55), bronzeSec: Math.round(goldSec * 2.2) };
            })()
          : { goldSec: 35, silverSec: 55, bronzeSec: 77 });
      const elapsedSec = Math.max(0, Number((this.time || 0).toFixed(1)));
      let currentMedal = 'bronze';
      let targetSec = null;
      if (elapsedSec <= par.goldSec) {
        currentMedal = 'gold';
        targetSec = par.goldSec;
      } else if (elapsedSec <= par.silverSec) {
        currentMedal = 'silver';
        targetSec = par.silverSec;
      }
      const remainingToGold = par.goldSec - elapsedSec;
      const warnGold = currentMedal === 'gold' && remainingToGold <= 5.0 && remainingToGold >= 0;
      return {
        bossId: this.rematchBossId,
        elapsedSec,
        goldSec: par.goldSec,
        silverSec: par.silverSec,
        bronzeSec: par.bronzeSec,
        currentMedal,
        targetSec,
        warnGold,
        bestTime: Number.isFinite(this.rematchBestTime) ? this.rematchBestTime : null,
      };
    }

    getSpireHudSnapshot() {
      if (!this.encounter || !this.encounter.isEndless) return null;
      return {
        floor: this.endlessFloor || 1,
        activeBlessings: Array.isArray(this.spireBlessings) ? this.spireBlessings.slice() : [],
        pendingDraft: Boolean(this.pendingSpireDraft),
        dailySeedKey: this.dailySeedKey || null,
        dailyMutator: this.dailyMutator || null,
        dailySpireBest: this.dailySpireBest || 0,
      };
    }

    getWorldEventHudSnapshot() {
      const ctx = this.worldEventContext;
      if (!ctx) return null;
      if (ctx.kind === 'rift' && ctx.anomaly) {
        const an = ctx.anomaly;
        return {
          kind: 'rift',
          icon: '🌀',
          label: `🌀 ${an.icon} ${an.name.toUpperCase()}`,
          sub: an.desc,
          color: an.color || '#c77dff',
          auraTint: an.auraTint || 'rgba(134, 88, 224, 0.15)',
        };
      }
      if (ctx.kind === 'caravan_defense') {
        return {
          kind: 'caravan_defense',
          icon: '🐪',
          label: '🐪 CARAVAN AMBUSH DEFENSE',
          sub: 'Defend the Wandering Caravan for Bonus Restock & +15% Discount',
          color: '#f4c95d',
          auraTint: 'rgba(244, 201, 93, 0.10)',
        };
      }
      if (ctx.kind === 'surge' && ctx.surge) {
        const s = ctx.surge;
        return {
          kind: 'surge',
          icon: '⚡',
          label: `⚡ ${(s.spiritName || 'MANA').toUpperCase()} LEY-LINE SURGE (+20% ELEM · +25% ST)`,
          sub: '+40% Loot & Bonus Spirit Essence on clear',
          color: s.color || '#ffe066',
          auraTint: 'rgba(255, 224, 102, 0.10)',
        };
      }
      return null;
    }

    getJumiHudSnapshot() {
      const jp = this.jumiProfile;
      if (!jp || (!jp.socketedGems?.length && !jp.activeSets?.length)) return null;
      const sets = jp.activeSets || [];
      const setNames = sets.slice(0, 2).map((s) => `${s.icon} ${s.name}`);
      const label = setNames.length > 0
        ? `💎 ${setNames.join(' · ')}`
        : `💎 ${jp.socketedGems.length} JUMI CORE${jp.socketedGems.length === 1 ? '' : 'S'} ACTIVE`;
      return {
        socketedCount: jp.socketedGems ? jp.socketedGems.length : 0,
        colors: Array.isArray(jp.colors) ? jp.colors.slice(0, 4) : [],
        activeSets: sets.map((s) => ({ id: s.id, name: s.name, icon: s.icon, color: s.color })),
        isSovereignCrown: Boolean(jp.isSovereignCrown),
        flashTimer: this.jumiProcFlashTimer || 0,
        flashColor: this.jumiProcFlashColor || '#72efdd',
        label,
      };
    }

    getFeastHudSnapshot() {
      const f = this.heroStats && this.heroStats.activeFeast;
      if (!f || (f.battlesRemaining || 0) <= 0) return null;
      const star = f.masterpiece ? '★ ' : '';
      return {
        recipeId: f.recipeId,
        name: f.name,
        icon: f.icon || '🍲',
        color: f.color || '#ffd43b',
        masterpiece: Boolean(f.masterpiece),
        battlesRemaining: f.battlesRemaining,
        label: `🍲 ${star}${f.icon || ''} ${f.name} · ${f.battlesRemaining}B`,
      };
    }

    getLabyrinthHudSnapshot() {
      if (!this.encounter || !this.encounter.isLabyrinth) return null;
      const lm = this.labyrinthModifiers || { boonCount: 0, curseCount: 0 };
      const tier = this.labyrinthTier || 1;
      const cursePart = lm.curseCount > 0 ? ` · 🩸${lm.curseCount}C` : '';
      return {
        tier,
        kind: this.encounter.labyrinthKind || 'combat',
        boonCount: lm.boonCount || 0,
        curseCount: lm.curseCount || 0,
        label: `🌳 LABYRINTH T${tier}/7 · ✨${lm.boonCount || 0}B${cursePart}`,
      };
    }

    getAwakeningHudSnapshot() {
      const ap = this.awakeningProfile;
      if (!ap || (ap.activePathUnlocked || 0) <= 0) return null;
      const tierBadge = ap.hasFinisher ? '★T3' : `T${ap.activePathUnlocked}`;
      return {
        classId: ap.classId,
        pathId: ap.pathId,
        pathName: ap.pathName,
        pathIcon: ap.pathIcon || '⚡',
        color: ap.color || '#ffe066',
        unlockedCount: ap.activePathUnlocked,
        hasFinisher: Boolean(ap.hasFinisher),
        label: `${ap.pathIcon || '⚡'} ${ap.pathName.toUpperCase()} (${tierBadge})`,
      };
    }

    getPatronHudSnapshot() {
      const sp = this.sanctuaryProfile;
      if (!sp || !sp.patron) return null;
      const pt = sp.patron;
      return {
        id: pt.id,
        name: pt.name,
        icon: pt.icon || '✨',
        color: pt.color || '#ffe066',
        level: pt.level || 1,
        spiritCallMult: sp.spiritCallMult || 1.35,
        label: `✨ PATRON: ${pt.icon} ${pt.name.toUpperCase()} Lv.${pt.level || 1}`,
      };
    }

    getGuildHuntHudSnapshot() {
      const ga = this.guildAffixes;
      if (!ga || !this.encounter || !this.encounter.isGuildContract) return null;
      const rank = (ga.rankMeta && ga.rankMeta.rank) || 'C';
      const color = (ga.rankMeta && ga.rankMeta.color) || '#adb5bd';
      const count = ga.affixCount || 0;
      return {
        rank,
        color,
        affixCount: count,
        label: `⚔ GUILD HUNT [${rank}] · ${count} AFFIX${count === 1 ? '' : 'ES'}`,
      };
    }

    getPetColosseumHudSnapshot() {
      const pc = this.petColProfile;
      if (!pc || !pc.activePet) return null;
      const ap = pc.activePet;
      if ((ap.stage || 1) < 2 && (pc.ribbonCount || 0) < 1) return null;
      const rib = pc.ribbonCount > 0 ? ` · ${pc.ribbonCount}🎀` : '';
      return {
        speciesId: ap.id,
        stage: ap.stage,
        ribbons: pc.ribbonCount || 0,
        color: ap.color || '#ffd43b',
        label: `🐾 ${ap.icon} STG.${ap.stage} ${ap.name.toUpperCase()}${rib}`,
      };
    }

    getEstateHudSnapshot() {
      const ep = this.estateProfile;
      if (!ep || !ep.primarySet) return null;
      const ps = ep.primarySet;
      return {
        setId: ps.id,
        name: ps.name,
        tier: ps.tier,
        color: ps.color || '#ffd43b',
        comfort: ep.comfort || 0,
        label: `🏡 ESTATE: ${ps.icon} ${ps.name.toUpperCase()} (${ps.tier}PC)`,
      };
    }

    getArcanaHudSnapshot() {
      const ap = this.arcanaProfile;
      if (!ap || !Array.isArray(ap.activeCards) || ap.activeCards.length === 0) return null;
      const parts = ap.activeCards.map((c) => `${c.icon} ${c.name.split(' ')[0].toUpperCase()}`);
      return {
        count: ap.activeCards.length,
        color: ap.activeCards[0].color || '#b197fc',
        label: `🃏 ARCANA: ${parts.join(' · ')}`,
      };
    }

    getSkyshipHudSnapshot() {
      const sp = this.skyshipProfile;
      if (!sp || !sp.auraActive || !sp.activeVessel) return null;
      const v = sp.activeVessel;
      const cannonTag = sp.skyBarrageStagger > 0 ? ` · 💣+${sp.skyBarrageStagger}` : '';
      return {
        vesselId: v.id,
        name: v.name,
        icon: v.icon,
        color: v.color || '#74c0fc',
        label: `⛵ SKYSHIP: ${v.icon} ${v.name.toUpperCase()}${cannonTag}`,
      };
    }

    getAlchemyHudSnapshot() {
      if (this.elixirBuff && this.elixirBuff.timer > 0) {
        return {
          active: true,
          id: this.elixirBuff.id,
          color: this.elixirBuff.color || '#63e6be',
          label: `🧪 ${this.elixirBuff.icon} ${this.elixirBuff.name.toUpperCase()} ${this.elixirBuff.timer.toFixed(1)}s`,
        };
      }
      const as = this.alchemySatchel;
      const eqId = as && as.equippedElixirId;
      const qty = eqId && as.stock ? (as.stock[eqId] || 0) : 0;
      const AlchemySatchelRef = (typeof root !== 'undefined' && root.LOM && root.LOM.AlchemySatchel) || null;
      const elx = eqId && AlchemySatchelRef ? AlchemySatchelRef.ELIXIR_BY_ID[eqId] : null;
      if (!elx || qty <= 0) return null;
      return {
        active: false,
        id: elx.id,
        color: elx.color || '#63e6be',
        label: `🧪 [5] ${elx.icon} ${elx.name.toUpperCase()} ×${qty}`,
      };
    }

    getVillageHudSnapshot() {
      const vp = this.villageProfile;
      if (!vp || !vp.activeVillager) return null;
      const av = vp.activeVillager;
      return {
        id: av.id,
        name: av.name,
        icon: av.icon,
        color: av.color || '#ffd43b',
        label: `🎭 VILLAGE: ${av.icon} ${av.blessingName.toUpperCase()}`,
      };
    }

    getConcertHudSnapshot() {
      const cp = this.concertProfile;
      if (!cp || !cp.activeEncore) return null;
      const en = cp.activeEncore;
      return {
        id: en.id,
        name: en.name,
        icon: en.icon,
        color: en.color || '#b197fc',
        label: `🎵 ENCORE: ${en.icon} ${en.name.toUpperCase()}`,
      };
    }

    getStarForgeHudSnapshot() {
      const sf = this.starForgeProfile;
      if (!sf || !sf.activeWeapon) return null;
      const aw = sf.activeWeapon;
      return {
        id: aw.id,
        name: aw.name,
        icon: aw.icon,
        stars: aw.stars || 1,
        color: aw.color || '#ffe066',
        label: `✨ LEGENDARY: ${aw.icon} ${aw.name.toUpperCase()} ★${aw.stars || 1}`,
      };
    }

    getHallOfFameHudSnapshot() {
      if (this.sandboxOptions) {
        const flags = [];
        if (this.sandboxOptions.infiniteSt) flags.push('∞ST');
        if (this.sandboxOptions.practiceInvuln) flags.push('NO-KO');
        if (this.sandboxOptions.mythicSparring) flags.push('1.5×');
        return {
          isSandbox: true,
          color: '#b197fc',
          label: `🏆 SANDBOX${flags.length ? ` · ${flags.join(' ')}` : ''}`,
        };
      }
      const hp = this.hofProfile;
      if (!hp || !hp.activeTitle) return null;
      const t = hp.activeTitle;
      return {
        isSandbox: false,
        id: t.id,
        color: t.color || '#ffd43b',
        label: `🏆 ${t.icon} ${t.name.toUpperCase()}`,
      };
    }

    getFishingHudSnapshot() {
      const fp = this.fishingProfile;
      if (!fp) return null;
      if (fp.featuredFish) {
        const f = fp.featuredFish;
        return {
          id: f.id,
          color: f.isLegendary ? '#ffd43b' : '#4dabf7',
          label: `🎣 ${f.icon} ${f.name.toUpperCase()}`,
        };
      }
      if ((fp.discoveredCount || 0) >= 4) {
        return {
          id: 'angler_milestone',
          color: '#63e6be',
          label: `🎣 ${(fp.milestoneTitle || 'ANGLER').toUpperCase()} (${fp.discoveredCount}/${fp.totalSpecies || 12})`,
        };
      }
      return null;
    }

    getBuildLoadoutHudSnapshot() {
      const bp = this.buildProfile;
      if (!bp || !bp.label) return null;
      return bp;
    }

    getFestivalHudSnapshot() {
      const fp = this.festivalProfile;
      if (!fp || !fp.activeSeason || !(fp.battlesLeft > 0)) return null;
      const s = fp.activeSeason;
      return {
        id: s.id,
        color: s.color || '#ff87b2',
        battlesLeft: fp.battlesLeft,
        label: `🏮 ${s.icon} ${s.blessingName.toUpperCase()} (${fp.battlesLeft})`,
      };
    }

    _triggerJumiProcs(triggerType, targetEnemy) {
      const jp = this.jumiProfile;
      if (!jp || !Array.isArray(jp.procs) || jp.procs.length === 0) return 0;
      const cdMult = jp.procCdMult || 1.0;
      const healBonusMult = 1 + (jp.healBonusPct || 0) / 100;
      let fired = 0;

      for (let i = 0; i < jp.procs.length; i++) {
        const proc = jp.procs[i];
        if (!proc || proc.trigger !== triggerType) continue;
        const cdKey = `${proc.id}_${i}`;
        if ((this.jumiProcCooldowns[cdKey] || 0) > 0) continue;

        this.jumiProcCooldowns[cdKey] = Number(((proc.cooldownSec || 4.5) * cdMult).toFixed(2));
        this.jumiProcFlashTimer = 0.65;
        this.jumiProcFlashColor = proc.color || '#72efdd';
        this.stats.jumiProcsTriggered = (this.stats.jumiProcsTriggered || 0) + 1;
        fired += 1;

        const cx = targetEnemy ? targetEnemy.x : this.player.x;
        const cz = targetEnemy ? targetEnemy.z : this.player.z;
        this._spawnBurst(cx, cz, 22, proc.color || '#72efdd', 16);
        this._spawnGroundSigil(cx, cz, proc.color || '#72efdd');
        this._spawnFloatingText(cx, cz - 62, `💎 ${proc.name}!`, proc.color || '#72efdd', true);
        if (this.audio && this.audio.playGemProc) this.audio.playGemProc(proc.element);

        if (proc.damage > 0) {
          for (const foe of this.enemies) {
            if (!foe || foe.hp <= 0) continue;
            if (Math.hypot(foe.x - cx, (foe.z - cz) * 1.6) <= 155) {
              foe.hp = Math.max(0, foe.hp - proc.damage);
              foe.hitFlash = 0.14;
              this.stats.damageDealt += proc.damage;
              this._spawnFloatingText(foe.x, foe.z - 34, `${proc.icon} -${proc.damage}`, proc.color || '#ffe066', false);
              if (foe.hp <= 0) this._handleEnemyDefeated(foe);
            }
          }
        }
        if (proc.stagger > 0) {
          for (const foe of this.enemies) {
            if (foe && foe.hp > 0 && foe.isBoss && foe.maxStagger > 0 && foe.breakTimer <= 0 && Math.hypot(foe.x - cx, (foe.z - cz) * 1.6) <= 170) {
              foe.stagger = Math.min(foe.maxStagger, (foe.stagger || 0) + proc.stagger);
              if (foe.stagger >= foe.maxStagger) this._triggerBossBreak(foe);
            }
          }
        }
        if (proc.heal > 0) {
          const hAmt = Math.max(1, Math.round(proc.heal * healBonusMult));
          this.player.hp = Math.min(this.player.maxHp, this.player.hp + hAmt);
          this._spawnFloatingText(this.player.x, this.player.z - 52, `+${hAmt} HP`, '#98f5e1', false);
        }
        if (proc.stGain > 0) {
          this.player.st = Math.min(100, this.player.st + proc.stGain);
          this._spawnFloatingText(this.player.x, this.player.z - 68, `+${proc.stGain} ST`, '#ffe066', false);
        }
      }
      return fired;
    }

    getBossRushPaceSnapshot() {
      if (!this.encounter || !this.encounter.isBossRush || this.encounter.isBossRematch) return null;
      const goldSec = 95;
      const silverSec = 150;
      const elapsedSec = Math.max(0, Number((this.time || 0).toFixed(1)));
      let currentMedal = 'bronze';
      let targetSec = null;
      if (elapsedSec <= goldSec) {
        currentMedal = 'gold';
        targetSec = goldSec;
      } else if (elapsedSec <= silverSec) {
        currentMedal = 'silver';
        targetSec = silverSec;
      }
      const remGold = goldSec - elapsedSec;
      return {
        elapsedSec,
        goldSec,
        silverSec,
        currentMedal,
        targetSec,
        warnGold: currentMedal === 'gold' && remGold <= 10.0 && remGold >= 0,
        bestTime: Number.isFinite(this.bossRushBestTime) ? this.bossRushBestTime : null,
      };
    }

    selectSpireBlessing(blessingId) {
      if (!this.encounter || !this.encounter.isEndless || !this.pendingSpireDraft) {
        return { ok: false, reason: 'No Spire Blessing draft pending.' };
      }
      const choices = this.pendingSpireDraft.choices || [];
      const chosen = choices.find((b) => b.id === blessingId);
      if (!chosen) return { ok: false, reason: 'Invalid Spire Blessing choice.' };
      this.pendingSpireDraft.selectedId = chosen.id;
      this.paused = true;
      return { ok: true, blessing: chosen, selectedId: chosen.id };
    }

    confirmSpireBlessing() {
      if (!this.encounter || !this.encounter.isEndless || !this.pendingSpireDraft) {
        return { ok: false, reason: 'No Spire Blessing draft pending.' };
      }
      if (!this.pendingSpireDraft.selectedId) {
        return { ok: false, reason: 'Select a Spire Blessing before continuing.' };
      }
      return this.chooseSpireBlessing(this.pendingSpireDraft.selectedId);
    }

    chooseSpireBlessing(blessingId) {
      if (!this.encounter || !this.encounter.isEndless || !this.pendingSpireDraft) {
        return { ok: false, reason: 'No Spire Blessing draft pending.' };
      }
      const choices = this.pendingSpireDraft.choices || [];
      const chosen = choices.find((b) => b.id === blessingId) || choices[0];
      if (!chosen) return { ok: false, reason: 'Invalid Spire Blessing choice.' };
      const ef = chosen.effect || {};
      if (ef.atkMult) this.heroStats.totalAtk = Math.round((this.heroStats.totalAtk || 14) * ef.atkMult);
      if (ef.speedMult) this.heroStats.speedMult = (this.heroStats.speedMult || 1.0) * ef.speedMult;
      if (ef.stMult) this.heroStats.stMult = (this.heroStats.stMult || 1.0) * ef.stMult;
      if (ef.critBonus) this.heroStats.critChance = Math.min(0.95, (this.heroStats.critChance || 0.12) + ef.critBonus);
      if (ef.instBonus) this.heroStats.instBonus = (this.heroStats.instBonus || 0) + ef.instBonus;
      if (ef.defBonus) this.heroStats.totalDef = (this.heroStats.totalDef || 0) + ef.defBonus;
      if (ef.maxHpBonus) {
        this.player.maxHp += ef.maxHpBonus;
        this.player.hp = Math.min(this.player.maxHp, this.player.hp + ef.maxHpBonus);
      }
      if (ef.fullHeal) this.player.hp = this.player.maxHp;
      if (ef.healPct) {
        this.player.hp = Math.min(this.player.maxHp, this.player.hp + Math.round(this.player.maxHp * ef.healPct));
      }
      if (ef.stInstant) this.player.st = Math.min(100, this.player.st + ef.stInstant);

      this.spireBlessings.push(chosen.id);
      const nextFloor = this.pendingSpireDraft.nextFloor || (this.endlessFloor + 1);
      this.pendingSpireDraft = null;
      this.paused = false;
      this._spawnBurst(this.player.x, this.player.z, 26, chosen.color || '#ffe066', 22);
      this._spawnFloatingText(this.player.x, this.player.z - 62, `${chosen.icon} ${chosen.name.toUpperCase()}!`, chosen.color || '#ffe066', true);
      if (this.audio && this.audio.playTrophy) this.audio.playTrophy();
      this._spawnEndlessFloor(nextFloor);
      return { ok: true, blessing: chosen, nextFloor, totalBlessings: this.spireBlessings.length };
    }

    _commitDdaIfActive() {
      if (this.difficultyManager && !this.isDdaBypassed() && typeof this.difficultyManager.commitPendingDifficulty === 'function') {
        this.difficultyManager.setEnabled(this.adaptiveDifficulty);
        this.difficultyManager.commitPendingDifficulty();
      }
    }

    getShakeMultiplier() {
      const mode = (this.feelSettings && this.feelSettings.shakeIntensity) || 'normal';
      if (mode === 'off') return 0;
      if (mode === 'low') return 0.45;
      return 1.0;
    }

    _triggerFlash(duration) {
      if (this.feelSettings && this.feelSettings.reducedFlash) return;
      this.hitstopFlash = Math.max(this.hitstopFlash || 0, duration);
    }

    _triggerRumble(ms, weak, strong) {
      const mult = this.getShakeMultiplier();
      if (mult <= 0 || !this.onRumble) return;
      this.onRumble(ms, weak * mult, strong * mult);
    }

    /** Step 5: Consume 1 Orchard Produce to heal Hero (+45 HP) & Co-Op Buddy in battle! */
    useOrchardFruit() {
      if (this.status !== 'fighting') return { ok: false, reason: 'Battle ended.' };
      if (this.guildAffixes && this.guildAffixes.lockOrchardFruit) {
        return { ok: false, reason: '🌑 Eclipse Shroud blocks Orchard Fruit heals during this Hunt!' };
      }
      if (!this.orchard || (this.orchard.produce || 0) < 1) {
        return { ok: false, reason: 'No Orchard Produce left!' };
      }
      this.orchard.produce -= 1;
      const healBonusPct = (this.heroStats && this.heroStats.orchardHealBonusPct) || 0;
      const healAmt = Math.round(45 * (1 + healBonusPct / 100));
      this.player.hp = Math.min(this.player.maxHp, this.player.hp + healAmt);
      this._spawnBurst(this.player.x, this.player.z, 20, '#6ad191', 14);
      this._spawnFloatingText(this.player.x, this.player.z - 48, `+${healAmt} HP 🍇`, '#7ef2a6', true);
      if (this.companion) {
        this.healOrReviveCompanion(healAmt);
      }
      if (this.storyGuest) {
        this.storyGuest.hp = Math.min(this.storyGuest.maxHp, this.storyGuest.hp + healAmt);
        this.storyGuest.downed = false;
        this.storyGuest.reviveProgress = 0;
        this._spawnFloatingText(this.storyGuest.x, this.storyGuest.z - 46, `+${healAmt} HP 🍇`, '#7ef2a6', false);
      }
      if (this.player2) {
        this.player2.hp = Math.min(this.player2.maxHp, this.player2.hp + healAmt);
        this.player2.reviveTimer = 0;
        this._spawnFloatingText(this.player2.x, this.player2.z - 44, `+${healAmt} HP 🍇`, '#7ef2a6', false);
      }
      if (this.audio && this.audio.playHeal) this.audio.playHeal();
      return { ok: true, hp: this.player.hp, remaining: this.orchard.produce };
    }

    /** Consume equipped Combat Elixir / Bomb from Alchemy Satchel ([N] key or Combat Bar) */
    useEquippedElixir() {
      if (this.status !== 'fighting') return { ok: false, reason: 'Battle ended.' };
      const as = this.alchemySatchel;
      if (!as || !as.equippedElixirId) return { ok: false, reason: 'No Elixir equipped in Satchel!' };
      const qty = (as.stock && as.stock[as.equippedElixirId]) || 0;
      if (qty < 1) return { ok: false, reason: 'Out of equipped Elixir!' };
      const AlchemySatchelRef = (typeof root !== 'undefined' && root.LOM && root.LOM.AlchemySatchel) || null;
      const elx = AlchemySatchelRef && AlchemySatchelRef.ELIXIR_BY_ID[as.equippedElixirId];
      if (!elx) return { ok: false, reason: 'Unknown Elixir.' };

      as.stock[elx.id] = qty - 1;
      as.totalUsed = (as.totalUsed || 0) + 1;
      const pot = (this.alchemyProfile && this.alchemyProfile.potencyMult) || 1.0;
      const p = this.player;

      if (elx.kind === 'st_surge') {
        const gain = Math.round((elx.stGain || 50) * pot);
        p.st = Math.min(100, p.st + gain);
        this._spawnFloatingText(p.x, p.z - 52, `${elx.icon} +${gain} ST TONIC!`, elx.color, true);
      } else if (elx.kind === 'atk_buff') {
        const dur = Number(((elx.durationSec || 12) * pot).toFixed(1));
        this.elixirBuff = { id: elx.id, name: elx.name, icon: elx.icon, color: elx.color, timer: dur, atkMult: elx.atkMult || 1.35, speedMult: 1.0, critBonus: 0 };
        this._spawnFloatingText(p.x, p.z - 54, `${elx.icon} TITAN BREW +35% ATK (${dur}s)!`, elx.color, true);
      } else if (elx.kind === 'speed_buff') {
        const dur = Number(((elx.durationSec || 12) * pot).toFixed(1));
        this.elixirBuff = { id: elx.id, name: elx.name, icon: elx.icon, color: elx.color, timer: dur, atkMult: 1.0, speedMult: elx.speedMult || 1.3, critBonus: elx.critBonus || 0.15 };
        this._spawnFloatingText(p.x, p.z - 54, `${elx.icon} GALE DRAUGHT +30% SPD (${dur}s)!`, elx.color, true);
      } else if (elx.kind === 'heal_party') {
        const heal = Math.round((elx.healHp || 75) * pot);
        p.hp = Math.min(p.maxHp, p.hp + heal);
        if (this.companion) this.healOrReviveCompanion(heal);
        if (this.storyGuest) {
          this.storyGuest.hp = Math.min(this.storyGuest.maxHp, this.storyGuest.hp + heal);
          this.storyGuest.downed = false;
        }
        this._spawnFloatingText(p.x, p.z - 54, `${elx.icon} +${heal} HP RADIANT SALVE!`, elx.color, true);
      } else if (elx.kind === 'stagger_bomb') {
        const dmg = Math.round((elx.damage || 42) * pot);
        const stag = Math.round((elx.bossStagger || 55) * pot);
        for (const e of this.enemies) {
          if (e.hp > 0) {
            this._damageEnemy(e, dmg, e.x >= p.x ? 1 : -1, true, true, { breaksGuard: true });
            if (e.isBoss && e.maxStagger > 0 && e.breakTimer <= 0 && e.hp > 0) {
              e.stagger = Math.min(e.maxStagger, (e.stagger || 0) + stag);
              if (e.stagger >= e.maxStagger) this._triggerBossBreak(e);
            }
          }
        }
        this._spawnFloatingText(p.x, p.z - 56, `${elx.icon} STAGGER BOMB! +${stag} STAGGER!`, elx.color, true);
      } else if (elx.kind === 'phoenix_balm') {
        p.hp = p.maxHp;
        p.invuln = Math.max(p.invuln || 0, Number(((elx.invulnSec || 2.5) * pot).toFixed(2)));
        this._spawnFloatingText(p.x, p.z - 56, `${elx.icon} PHOENIX BALM! FULL HP & INVULN!`, elx.color, true);
      }

      this._spawnBurst(p.x, p.z, 22, elx.color || '#63e6be', 18);
      if (this.audio && this.audio.playElixirDrink) this.audio.playElixirDrink();
      return { ok: true, elixir: elx, remaining: as.stock[elx.id] };
    }

    _spawnWave(idx) {
      this.waveIdx = idx;
      this.waveBannerTimer = 1.5;
      this.arenaHazards = [];
      this.arenaPickups = [
        { x: 420 + (idx % 2) * 120, z: 365 + (idx % 2 === 0 ? 22 : -22), bob: 0, kind: 'mana_berry' },
      ];
      this._spawnArenaProps(idx);
      this._spawnRoomPuzzlesIfNeeded();
      if (this.encounter.isEndless) {
        this._spawnEndlessFloor(this.endlessFloor);
        return;
      }
      const ngProf = this.ngPlusMode && NewGamePlus ? NewGamePlus.getDifficultyProfile(this.ngPlusMode) : null;
      const nfMult = ngProf ? ngProf.hpMult : (this.heroStats.noFutureMode ? 1.6 : 1.0);
      const nfAtkMult = ngProf ? ngProf.atkMult : (this.heroStats.noFutureMode ? 1.6 : 1.0);
      const wtMeta = DungeonExpeditions ? DungeonExpeditions.getWorldTierMeta(this.worldTier || 1) : { hpMult: 1.0, atkMult: 1.0 };
      const cycleScale = 1 + ((this.worldCycle || 1) - 1) * 0.35;
      const boonAtkMult = (this.storyBoon && this.storyBoon.enemyAtkMult) || 1.0;
      const specs = this.encounter.waves[idx] || [];
      this._commitDdaIfActive();
      const isProtectedMode = Boolean(this.encounter.isBossRush || this.encounter.isBossRematch || this.encounter.isDojo || this.encounter.isEndless || this.encounter.isWorldEvent || this.encounter.isLabyrinth || this.encounter.isGuildContract || this.encounter.isSandbox || this.encounter.isCrucible);
      const filteredSpecs = (this.noEncounters && !isProtectedMode)
        ? specs.filter((sp) => {
            const d = Schemas.ENEMIES[sp.type];
            return Boolean(d && (d.isBoss || d.isDummy));
          })
        : specs;
      if (this.noEncounters && !isProtectedMode && specs.length > 0 && filteredSpecs.length === 0) {
        this.skippedEncounterWaves += 1;
        this.roomCleared = true;
        if (this.dungeonBranch) this.dungeonBranch.cleared[this.dungeonBranch.currentRoomId] = true;
        if (this.multiRoom && typeof this._refreshRoomExits === 'function') this._refreshRoomExits();
        this._spawnTreasureChest(480, 360);
        this._spawnFloatingText(480, 300, '🕊 No Encounters — Calm Passage!', '#a8e6cf', true);
        return;
      }
      const riftAnom = this.worldEventContext && this.worldEventContext.kind === 'rift' ? this.worldEventContext.anomaly : null;
      const labMods = this.labyrinthModifiers;
      const labTierScale = this.labyrinthTier > 0 ? (1 + (this.labyrinthTier - 1) * 0.12) : 1.0;
      const riftHpMult = ((riftAnom && riftAnom.enemyHpMult) || 1.0) * ((labMods && labMods.enemyHpMult) || 1.0) * labTierScale;
      const riftAtkMult = ((riftAnom && riftAnom.enemyAtkMult) || 1.0) * ((labMods && labMods.enemyAtkMult) || 1.0) * (this.labyrinthTier > 0 ? (1 + (this.labyrinthTier - 1) * 0.08) : 1.0);
      const riftSpdMult = ((riftAnom && riftAnom.enemySpeedMult) || 1.0) * ((labMods && labMods.enemySpeedMult) || 1.0);
      const highManaTile = (this.tileModifiers.totalMana || 0) >= 8 || this.activeSeals.includes('crowned_legion') || Boolean(riftAnom) || (this.encounter && this.encounter.labyrinthKind === 'elite');
      filteredSpecs.forEach((sp, i) => {
        const def = Schemas.ENEMIES[sp.type] || Schemas.ENEMIES.bramble_slime;
        const isElite = highManaTile && !def.isBoss && !def.isDummy && i === 0;
        const ga = def.isBoss && this.guildAffixes ? this.guildAffixes : null;
        const sbMult = (def.isBoss && this.sandboxOptions && this.sandboxOptions.mythicSparring) ? 1.5 : 1.0;
        const crucHpMult = (def.isBoss && this.crucibleMatch) ? (this.crucibleMatch.hpScale || 0.78) : 1.0;
        const crucAtkMult = (def.isBoss && this.crucibleMatch) ? (this.crucibleMatch.atkScale || 1.0) : 1.0;
        const guildHpMult = ((ga && ga.bossHpMult) || 1.0) * sbMult * crucHpMult;
        const guildAtkMult = ((ga && ga.bossAtkMult) || 1.0) * sbMult * crucAtkMult;
        const scaledHp = def.isDummy
          ? def.maxHp
          : Math.round(def.maxHp * (this.tileModifiers.enemyHpMult || 1) * nfMult * wtMeta.hpMult * cycleScale * riftHpMult * guildHpMult * (isElite ? 1.4 : 1.0));
        const scaledAtk = Math.round(def.atk * 2.15 * (this.tileModifiers.enemyAtkMult || 1) * nfAtkMult * wtMeta.atkMult * cycleScale * boonAtkMult * riftAtkMult * guildAtkMult * (isElite ? 1.22 : 1.0));
        const inst = this._makeEnemyInstance(`w${idx}_e${i}`, def, scaledHp, scaledAtk, sp.x, sp.z, i);
        if (!def.isDummy) {
          inst.speed *= 1.32 * riftSpdMult * ((ga && ga.bossSpeedMult) || 1.0);
          inst.lungeSpeed = (inst.lungeSpeed || 240) * 1.28;
          inst.windupSec = Math.max(0.18, (inst.windupSec || 0.45) * 0.64);
        }
        if (ga && inst.maxStagger > 0 && ga.bossStaggerBarMult && ga.bossStaggerBarMult > 1.0) {
          inst.maxStagger = Math.round(inst.maxStagger * ga.bossStaggerBarMult);
        }
        if (isElite) {
          inst.isElite = true;
          inst.name = `👑 ${inst.name}`;
          inst.radius = Math.round(inst.radius * 1.16);
        }
        inst.level = this.enemyLevel || 1;
        // Distance-from-Home & Spirit Aggression scaling
        if (this.aggressionMult > 1.0 && !def.isDummy) {
          inst.speed *= Math.min(1.25, 1 + (this.aggressionMult - 1) * 0.45);
          inst.windupSec = Math.max(0.26, inst.windupSec / Math.min(1.30, this.aggressionMult));
        }
        if (this.storyBoon && this.storyBoon.enemySpeedMult) inst.speed *= this.storyBoon.enemySpeedMult;
        if (this.activeSeals.includes('swift_foes')) inst.speed *= 1.25;
        this.enemies.push(inst);
        if (def.isBoss) this._triggerBossIntro(def);
      });
      if (this.encounter.isDojo && this.comboTrial) {
        if (this.comboTrial.sparringMode === 'striker') {
          this.enemies = [];
          const baseDef = Schemas.ENEMIES.bramble_slime || {
            type: 'bramble_slime', name: 'Dojo Striker', element: 'earth', maxHp: 99999, atk: 8, speed: 115, radius: 26, windupSec: 0.65, lungeSpeed: 230,
          };
          const strikerDef = Object.assign({}, baseDef, {
            name: '🥋 Dojo Striker',
            maxHp: 99999,
            atk: 8,
            speed: 112,
            windupSec: 0.68,
            lungeSpeed: 225,
            isBoss: false,
            isDummy: false,
          });
          const striker = this._makeEnemyInstance('dojo_striker_0', strikerDef, 99999, 8, 610, 360, 0);
          striker.isTrialStriker = true;
          striker.windupSec = 0.68;
          striker.lungeSpeed = 225;
          striker.attackCd = 0.9;
          this.enemies.push(striker);
        } else if (this.comboTrial.sparringMode === 'reaction') {
          const heroEl = this.trialTempElement || (this.heroState && this.heroState.weapon && this.heroState.weapon.infusedElement);
          for (const e of this.enemies) {
            if (e.isDummy) {
              if (heroEl === 'water') {
                e.burnTimer = 9.0;
                e.burnTick = 99.0;
              } else {
                e.chillTimer = 9.0;
              }
            }
          }
        }
      }
    }

    _triggerBossIntro(def) {
      const weakEl = (Schemas.ELEMENT_COUNTERS && Schemas.ELEMENT_COUNTERS[def.element]) || 'light';
      const weakMeta = Schemas.ELEMENT_META[weakEl] || Schemas.ELEMENT_META.light;
      const bossTier = def.isFinalBoss || def.isFinale
        ? 'final'
        : def.isSemiFinal
          ? 'semi_final'
          : def.isSuperboss
            ? 'superboss'
            : 'boss';
      this.bossIntro = {
        name: def.name,
        portrait: def.portrait || null,
        element: def.element,
        bossTier,
        isTrueFinal: Boolean(def.isTrueFinal),
        weakIcon: weakMeta.icon,
        weakLabel: weakMeta.label,
        subtitle: def.bossSubtitle
          ? def.bossSubtitle
          : def.isSuperboss
            ? 'SECRET JUMI STARLIGHT SUPERBOSS'
            : def.isFinalBoss || def.isFinale
              ? 'GRAND FINAL BOSS · 3-PHASE SOVEREIGN'
              : def.isSemiFinal
                ? 'REGIONAL SEMI-FINAL BOSS'
                : 'THEATRICAL STAGE BOSS',
        timer: bossTier === 'final' ? 3.1 : 2.6,
        maxTimer: bossTier === 'final' ? 3.1 : 2.6,
      };
      if (this.audio && this.audio.playBossRoar) this.audio.playBossRoar();
    }

    /** Step 16: Spawn 2-3 Biome-Themed Destructible Storybook Props per wave */
    _spawnArenaProps(seedIdx) {
      if (this.encounter.isDojo) {
        this.arenaProps = [];
        return;
      }
      const el = (this.artifact && this.artifact.primaryElement) || 'earth';
      const byBiome = {
        earth: ['mana_shroom', 'treasure_urn'],
        fire: ['ember_brazier', 'treasure_urn'],
        water: ['crystal_pillar', 'treasure_urn'],
        wind: ['mana_shroom', 'crystal_pillar'],
        light: ['crystal_pillar', 'treasure_urn'],
        dark: ['ember_brazier', 'crystal_pillar'],
      };
      const kinds = byBiome[el] || ['treasure_urn', 'mana_shroom'];
      const spots = [
        { x: 335 + (seedIdx % 2) * 45, z: 318 },
        { x: 640 - (seedIdx % 2) * 50, z: 414 },
        { x: 515, z: 306 },
      ];
      const count = (this.encounter.isBossRush || this.encounter.isBossRematch) ? 2 : 3;
      this.arenaProps = [];
      for (let i = 0; i < count; i++) {
        const kindId = kinds[i % kinds.length];
        const def = (Schemas.ARENA_PROPS && Schemas.ARENA_PROPS[kindId]) || {
          id: 'treasure_urn', name: 'Storybook Urn', icon: '🏺', color: '#d49a56', accent: '#ffe066', effect: 'gold_heal',
        };
        this.arenaProps.push({
          id: `prop_${seedIdx}_${i}`,
          kind: def.id,
          name: def.name,
          icon: def.icon,
          color: def.color,
          accent: def.accent,
          effect: def.effect,
          x: spots[i].x,
          z: spots[i].z,
          intact: true,
        });
      }
    }

    _smashProp(prop, fromSpecial = false) {
      if (!prop || !prop.intact) return;
      prop.intact = false;
      this.stats.propsSmashed = (this.stats.propsSmashed || 0) + 1;
      this.shake = Math.max(this.shake, 5.5);
      this._spawnBurst(prop.x, prop.z, 18, prop.accent, 18);
      if (this.audio) this.audio.playHit(true);

      if (prop.effect === 'gold_heal') {
        const goldVal = 25;
        this.crystals.push({
          x: prop.x, z: prop.z, y: 14, vx: (Math.random() - 0.5) * 90, vy: 185,
          kind: 'gold', value: goldVal, color: '#ffe066', label: `+${goldVal}g`,
        });
        this.player.hp = Math.min(this.player.maxHp, this.player.hp + 15);
        this._spawnFloatingText(prop.x, prop.z - 42, '🏺 SMASH! +15 HP & GOLD!', '#ffe066', true);
      } else if (prop.effect === 'fire_blast') {
        const blastDmg = Math.round(22 + this.heroStats.totalAtk * 0.65);
        this._spawnBurst(prop.x, prop.z, 24, '#ff6b35', 26);
        this._spawnFloatingText(prop.x, prop.z - 48, '🔥 BRAZIER BLAST!', '#ff8a4c', true);
        for (const e of this.enemies) {
          if (e.hp <= 0) continue;
          if (Math.hypot(e.x - prop.x, (e.z - prop.z) * 1.4) <= 175) {
            this._damageEnemy(e, blastDmg, e.x >= prop.x ? 1 : -1, true, true, { killSource: 'hazard' });
            e.burnTimer = 2.8;
            e.burnTick = 0.55;
          }
        }
      } else if (prop.effect === 'st_burst') {
        if (!fromSpecial) {
          this.player.st = Math.min(100, this.player.st + 30);
          this._spawnFloatingText(prop.x, prop.z - 44, '🍄 SPORE SURGE! +30 ST!', '#72efdd', true);
        }
        this._spawnBurst(prop.x, prop.z, 22, '#72efdd', 20);
      } else if (prop.effect === 'frost_stun') {
        this._spawnBurst(prop.x, prop.z, 24, '#a8d8ff', 22);
        this._spawnFloatingText(prop.x, prop.z - 46, '🔮 PRISM CHIME! STUN!', '#a8d8ff', true);
        for (const e of this.enemies) {
          if (e.hp <= 0) continue;
          if (Math.hypot(e.x - prop.x, (e.z - prop.z) * 1.4) <= 185) {
            this._damageEnemy(e, 16, e.x >= prop.x ? 1 : -1, false, true);
            e.chillTimer = 3.6;
            if (!e.isBoss) {
              e.state = 'stun';
              e.stateTimer = Math.max(e.stateTimer, 1.3);
            }
          }
        }
      }
    }

    _makeEnemyInstance(id, def, scaledHp, scaledAtk, x, z, i) {
      const useDda = Boolean(
        this.difficultyManager &&
        this.adaptiveDifficulty &&
        !this.isDdaBypassed() &&
        !def.isDummy &&
        typeof this.difficultyManager.computeStatCurves === 'function'
      );
      const ddaCurves = useDda
        ? this.difficultyManager.computeStatCurves(Boolean(def.isBoss))
        : { mult: 1.0, hpMult: 1.0, atkMult: 1.0, tempoMult: 1.0, speedMult: 1.0 };
      const finalHp = def.isDummy ? scaledHp : Math.max(1, Math.round(scaledHp * ddaCurves.hpMult));
      const finalAtk = Math.max(1, Math.round(scaledAtk * ddaCurves.atkMult));
      const finalSpeed = (def.speed || 70) * ddaCurves.speedMult;
      const finalWindup = Math.max(0.24, (def.windupSec || 0.55) / ddaCurves.tempoMult);
      const finalCastCd = Math.max(0.75, (1.8 + i * 0.45) / ddaCurves.tempoMult);
      const expectedTtk =
        this.difficultyManager && typeof this.difficultyManager.estimateExpectedTtk === 'function'
          ? this.difficultyManager.estimateExpectedTtk(def)
          : 4.0;
      return {
        id,
        type: def.id,
        name: def.name,
        portrait: def.portrait || null,
        role: def.role || 'melee',
        shieldFront: Boolean(def.shieldFront),
        guardBrokenTimer: 0,
        preferredRange: def.preferredRange || 98,
        castCd: finalCastCd,
        channelTargetId: null,
        summonedCount: 0,
        setPieceCd: def.isBoss ? 4.4 : 999,
        isBoss: Boolean(def.isBoss),
        isSemiFinal: Boolean(def.isSemiFinal),
        isFinalBoss: Boolean(def.isFinalBoss || def.isFinale),
        isTrueFinal: Boolean(def.isTrueFinal),
        bossTier: def.bossTier || (def.isSuperboss ? 'superboss' : (def.isFinalBoss || def.isFinale) ? 'final' : def.isSemiFinal ? 'semi_final' : def.isBoss ? 'boss' : null),
        maxPhases: def.maxPhases || ((def.isFinalBoss || def.isFinale || def.isSuperboss) ? 3 : def.isBoss ? 2 : 1),
        isFinale: Boolean(def.isFinale || def.isFinalBoss),
        isSuperboss: Boolean(def.isSuperboss),
        isDummy: Boolean(def.isDummy),
        phase: 1,
        orbCd: 2.2,
        element: def.element,
        color: def.color,
        accent: def.accent,
        radius: Number.isFinite(def.radius) && def.radius > 0 ? def.radius : (def.isBoss ? 38 : 24),
        maxHp: finalHp,
        hp: finalHp,
        displayHp: finalHp,
        stagger: 0,
        maxStagger: def.isBoss ? (def.isSuperboss ? 140 : def.isFinale ? 120 : 100) : 0,
        breakTimer: 0,
        atk: finalAtk,
        speed: finalSpeed,
        windupSec: finalWindup,
        lungeSpeed: def.lungeSpeed,
        drops: def.drops,
        ddaAppliedMult: ddaCurves.mult,
        ddaExpectedTtk: expectedTtk,
        ddaSpawnTime: this.time || 0,
        ddaFirstHitTime: null,
        ddaKillSource: 'player',
        x,
        z,
        y: 0,
        vx: 0,
        vy: 0,
        facing: -1,
        state: 'chase',
        stateTimer: 0.5 + i * 0.25,
        hitFlash: 0,
        burnTimer: 0,
        burnTick: 0,
        chillTimer: 0,
        poiseHits: 0,
        poiseArmorTimer: 0,
        animPhase: i * 1.3,
        didHitThisLunge: false,
        poseBlend: 0,
        prevFacing: -1,
        turnSquash: 0,
        impactSquash: 0,
        impactHeavy: false,
        spawnAnim: def.isDummy ? 0 : 0.42,
        hitRecoil: 0,
        hitDir: -1,
        weaknessFlashTimer: 0,
        windupProg: 0,
        airTumble: 0,
        velLean: 0,
        phaseTransformTimer: 0,
        dummyAngle: 0,
        dummyVel: 0,
        capeNodes: null,
        prevX: x,
        moveSpeedNorm: 0,
        stepDustCd: 0.35 + (i % 3) * 0.14,
      };
    }

    _spawnEndlessFloor(floor) {
      this._commitDdaIfActive();
      this.enemies = [];
      this.endlessFloor = floor;
      this.waveBannerTimer = 1.6;
      const nfMult = this.heroStats.noFutureMode ? 1.6 : 1.0;
      const floorMult = 1 + (floor - 1) * 0.14;

      let specs = [];
      if (floor % 3 === 0) {
        const bossType =
          (this.dailySeedKey && DailyChallenges && typeof DailyChallenges.pickDailySpireBossForFloor === 'function')
            ? DailyChallenges.pickDailySpireBossForFloor(this.dailySeedKey, floor, Schemas)
            : DungeonExpeditions && typeof DungeonExpeditions.pickSpireBossForFloor === 'function'
              ? DungeonExpeditions.pickSpireBossForFloor(floor, Schemas)
              : floor % 9 === 0
                ? 'jumi_guardian'
                : floor % 6 === 0
                  ? 'arch_dragon_aurelion'
                  : 'lord_brambelot';
        specs = [{ type: bossType, x: 730, z: 360 }];
      } else {
        const pool = ['bramble_slime', 'cinder_imp', 'marsh_wisp', 'zephyr_sprite', 'prism_golem', 'sand_scorpion', 'phantom_corsair', 'clockwork_doll'];
        const count = Math.min(4, 2 + Math.floor(floor / 3));
        const seedOffset = this.dailySeedKey && DailyChallenges ? (DailyChallenges.hashString(this.dailySeedKey) % pool.length) : 0;
        for (let i = 0; i < count; i++) {
          const pick = pool[(floor * 3 + i * 2 + seedOffset) % pool.length];
          specs.push({ type: pick, x: 635 + (i % 2) * 145, z: 315 + i * 34 });
        }
      }

      const mutHpMult = (this.dailyMutator && this.dailyMutator.enemyHpMult) || 1.0;
      const mutAtkMult = (this.dailyMutator && this.dailyMutator.enemyAtkMult) || 1.0;
      const mutSpdMult = (this.dailyMutator && this.dailyMutator.enemySpeedMult) || 1.0;
      specs.forEach((sp, i) => {
        const def = Schemas.ENEMIES[sp.type] || Schemas.ENEMIES.bramble_slime;
        const scaledHp = Math.round(def.maxHp * floorMult * nfMult * mutHpMult);
        const scaledAtk = Math.round(def.atk * 2.15 * (1 + (floor - 1) * 0.12) * nfMult * mutAtkMult);
        const inst = this._makeEnemyInstance(`f${floor}_e${i}`, def, scaledHp, scaledAtk, sp.x, sp.z, i);
        if (!def.isDummy) {
          inst.speed = Math.round((inst.speed || 95) * 1.32 * mutSpdMult);
          inst.lungeSpeed = (inst.lungeSpeed || 240) * 1.28;
          inst.windupSec = Math.max(0.18, (inst.windupSec || 0.45) * 0.64);
        }
        this.enemies.push(inst);
        if (def.isBoss) this._triggerBossIntro(def);
      });

      // Spawn a fresh Elemental Spirit on every Boss Floor!
      if (floor % 3 === 0) {
        const elId = Schemas.ELEMENTS[floor % Schemas.ELEMENTS.length];
        const em = Schemas.ELEMENT_META[elId];
        this.manaSpirit = { element: elId, name: em.spirit, icon: em.icon, color: em.color, x: 475, z: 312, bobPhase: 0, charmed: false };
      }
    }

    _addDirectionalShake(amount, dirX = 0, dirY = 0) {
      const mult = this.getShakeMultiplier();
      if (mult <= 0) {
        this.shake = 0;
        return;
      }
      const scaled = amount * mult;
      if (scaled >= this.shake) {
        this.shake = scaled;
        this.shakeDirX = dirX;
        this.shakeDirY = dirY;
      } else {
        this.shake = Math.min(18 * mult, this.shake + scaled * 0.35);
      }
    }

    /** Record usage of an Equipable Ability and trigger single-ability OR Multi-Ability Spark Chain ST Unlock! */
    recordAbilityUse(abilityId) {
      if (!abilityId) return null;
      this.abilityUses[abilityId] = (this.abilityUses[abilityId] || 0) + 1;
      const match = CombatTuning.evaluateAbilitySpark(
        abilityId,
        this.abilityUses,
        this.unlockedSTs,
        Schemas.SPECIAL_TECHNIQUES,
        TUNING,
        this.heroStats && this.heroStats.weaponClass && this.heroStats.weaponClass.id
      );
      if (match) {
        const { st, isChain } = match;
        this.unlockedSTs.push(st.id);
        // Auto-slot into the first open ST deck slot if available
        if (Array.isArray(this.stSlots)) {
          const openIdx = this.stSlots.indexOf(null);
          if (openIdx >= 0 && !this.stSlots.includes(st.id)) {
            this.stSlots[openIdx] = st.id;
            this.activeSTSlot = openIdx;
            if (this.heroState) this.heroState.activeSTSlot = openIdx;
          }
        }
        this.activeSTId = st.id;
        if (this.heroState) this.heroState.activeSTId = st.id;
        this.stats.stSparksUnlocked = (this.stats.stSparksUnlocked || 0) + 1;
        this.player.st = Math.min(100, this.player.st + 35);
        this.sparkBannerTimer = 2.4;
        this.sparkBannerText = isChain
          ? `⚡ SPARK CHAIN! LEARNED ${st.name.toUpperCase()}!`
          : `💡 SPARK! LEARNED ${st.name.toUpperCase()}!`;
        this.sparkBannerSub = st.desc;
        this.hitstop = Math.max(this.hitstop, 0.065);
        this._triggerFlash(0.14);
        this.zoomPulse = Math.max(this.zoomPulse, 0.06 * (this.feelSettings.reducedFlash ? 0.4 : 1));
        if (this.audio && this.audio.playSpark) this.audio.playSpark();
        this._triggerRumble(120, 0.45, 0.65);
        this._spawnGroundSigil(this.player.x, this.player.z, st.color || '#ffe066');
        this._spawnBurst(this.player.x, this.player.z, 34, st.color || '#ffe066', 24);
        this._spawnFloatingText(this.player.x, this.player.z - 68, isChain ? `⚡ SPARK CHAIN! ${st.name}!` : `💡 SPARK! ${st.name}!`, '#ffe066', true);
        return st;
      }
      return null;
    }

    /** Return currently active Special Technique metadata (Active ST Deck slot, Sparked ST, or Weapon Style ST) */
    getActiveSTDef() {
      const sts = Object.assign(
        {},
        Schemas.SPECIAL_TECHNIQUES || {},
        (WeaponStyles && WeaponStyles.WEAPON_STYLE_STS) || {}
      );
      if (this.activeSTId && sts[this.activeSTId]) return sts[this.activeSTId];
      const slottedId = Array.isArray(this.stSlots) ? this.stSlots[this.activeSTSlot || 0] : null;
      if (slottedId && sts[slottedId]) return sts[slottedId];
      const wc = this.heroStats && this.heroStats.weaponClass;
      const byWeapon = Object.values(Schemas.SPECIAL_TECHNIQUES || {}).find((s) => s.weaponClass === (wc && wc.id));
      return byWeapon || sts.solar_cyclone || { id: 'solar_cyclone', name: 'Solar Cyclone', banner: (wc && wc.stName) || '★ SOLAR CYCLONE ★', icon: '☀', dmgMult: 2.4, hits: 1 };
    }

    /** Select one of the 4 ST Deck Slots (0..3) directly */
    selectSTSlot(slotIdx) {
      if (slotIdx < 0 || slotIdx > 3) return this.getActiveSTDef();
      this.activeSTSlot = slotIdx;
      const stId = (Array.isArray(this.stSlots) && this.stSlots[slotIdx]) || null;
      this.activeSTId = stId;
      if (this.heroState) {
        this.heroState.activeSTSlot = slotIdx;
        this.heroState.activeSTId = stId;
      }
      const def = this.getActiveSTDef();
      this._spawnFloatingText(this.player.x, this.player.z - 58, `★ ST SLOT ${slotIdx + 1}: ${def.name}`, '#ffe066', false);
      if (this.audio && this.audio.playSwap) this.audio.playSwap();
      return def;
    }

    /** Swap an Ability Slot mid-combat (e.g. from the Ring Menu Deck Customizer) */
    setAbilitySlot(slotIdx, abilityId) {
      if (slotIdx < 0 || slotIdx > 3 || !Schemas.EQUIPABLE_ABILITIES[abilityId]) return false;
      const existing = this.abilitySlots.indexOf(abilityId);
      if (existing >= 0 && existing !== slotIdx) {
        this.abilitySlots[existing] = this.abilitySlots[slotIdx];
      }
      this.abilitySlots[slotIdx] = abilityId;
      if (this.heroState) this.heroState.abilitySlots = this.abilitySlots;
      return true;
    }

    /** Swap an ST Deck Slot mid-combat */
    setSTSlot(slotIdx, stId) {
      if (slotIdx < 0 || slotIdx > 3) return false;
      if (stId && !this.unlockedSTs.includes(stId)) return false;
      this.stSlots[slotIdx] = stId || null;
      if (this.activeSTSlot === slotIdx) this.activeSTId = stId || null;
      if (this.heroState) {
        this.heroState.stSlots = this.stSlots;
        this.heroState.activeSTId = this.activeSTId;
      }
      return true;
    }

    /** Cycle active ST between Weapon Default ST and any slotted/Sparked STs */
    cycleActiveST() {
      const deckIds = (this.stSlots || []).filter(Boolean);
      const merged = Array.from(new Set(deckIds.concat(this.unlockedSTs || [])));
      const options = [null].concat(merged);
      if (options.length <= 1) return this.getActiveSTDef();
      const idx = Math.max(0, options.indexOf(this.activeSTId));
      this.activeSTId = options[(idx + 1) % options.length];
      if (this.heroState) this.heroState.activeSTId = this.activeSTId;
      const def = this.getActiveSTDef();
      this._spawnFloatingText(this.player.x, this.player.z - 58, `★ ST: ${def.name}`, '#ffe066', false);
      if (this.audio && this.audio.playSwap) this.audio.playSwap();
      return def;
    }

    /** Execute an equipped Ability Slot (0..3 -> any of the 9 Equipable Abilities!) */
    triggerAbilitySlot(slotIdx, moveX = 0, moveZ = 0) {
      const abId = this.abilitySlots[slotIdx];
      if (abId === 'lunge') return this.triggerDash(moveX, moveZ);
      if (abId === 'backflip') return this.triggerBackflip();
      if (abId === 'jump') return this.triggerJump();
      if (abId === 'roll') return this.triggerRoll(moveX, moveZ);
      if (abId === 'grapple') return this.triggerGrapple();
      if (abId === 'counter') return this.triggerCounter();
      if (abId === 'double_jump') return this.triggerDoubleJump();
      if (abId === 'spin') return this.triggerSpin();
      if (abId === 'guard') {
        if (this.status !== 'fighting') return false;
        const p = this.player;
        if (p.state === 'special' || p.state === 'hurt') return false;
        p.state = 'guard';
        p.guardTime = 0;
        if (!p.guardSessionCounted) {
          p.guardSessionCounted = true;
          this.recordAbilityUse('guard');
        }
        return true;
      }
      return false;
    }

    triggerBackflip() {
      if (this.status !== 'fighting') return false;
      const p = this.player;
      const ab = (Schemas.EQUIPABLE_ABILITIES && Schemas.EQUIPABLE_ABILITIES.backflip) || {
        cooldownSec: 0.62, invulnSec: 0.36, backSpeed: 350, jumpVy: 220, durationSec: 0.30,
      };
      if (p.backflipCd > 0 || p.state === 'special' || p.state === 'backflip') return false;

      const dodgedEnemy = this.enemies.some(
        (e) => e.hp > 0 && (e.state === 'windup' || e.state === 'lunge') && Math.abs(e.x - p.x) <= 135 && Math.abs(e.z - p.z) <= 56
      );
      const dodgedOrb = (this.projectiles || []).some(
        (pr) => !pr.fromPlayer && Math.abs(pr.x - p.x) <= 100 && Math.abs(pr.z - p.z) <= 44
      );
      const isEvade = dodgedEnemy || dodgedOrb;

      p.state = 'backflip';
      p.attackPhase = 'none';
      p.stateTimer = ab.durationSec;
      p.backflipCd = isEvade ? ab.cooldownSec * 0.6 : ab.cooldownSec;
      p.invuln = Math.max(p.invuln, isEvade ? ab.invulnSec + 0.15 : ab.invulnSec);
      p.backflipVx = -p.facing * ab.backSpeed * this.heroStats.speedMult;
      p.vy = Math.max(p.vy || 0, ab.jumpVy);

      if (isEvade) {
        p.shadowstepCritTimer = 1.8;
        p.st = Math.min(100, p.st + 22);
        this.stats.shadowsteps = (this.stats.shadowsteps || 0) + 1;
        this._recordTrialEvent('shadowstep', 1);
        this._spawnBurst(p.x, p.z, 22, '#9be0ff', 14);
        this._spawnFloatingText(p.x, p.z - 54, '🌀 EVADE BACKFLIP! +22 ST!', '#9be0ff', true);
      } else {
        this._spawnBurst(p.x, p.z, 8, '#dceeff', 8);
      }
      if (this.audio && this.audio.playBackflip) this.audio.playBackflip();
      this.recordAbilityUse('backflip');
      return true;
    }

    triggerJump() {
      if (this.status !== 'fighting') return false;
      const p = this.player;
      const ab = (Schemas.EQUIPABLE_ABILITIES && Schemas.EQUIPABLE_ABILITIES.jump) || {
        cooldownSec: 0.35, jumpVy: 345,
      };
      if (p.jumpCd > 0 || p.y > 4 || p.state === 'special' || p.state === 'hurt') return false;
      p.vy = ab.jumpVy;
      p.jumpCd = ab.cooldownSec;
      p.airJumpsUsed = 0;
      p.invuln = Math.max(p.invuln, 0.14);
      if (this.audio && this.audio.playJump) this.audio.playJump();
      this._spawnBurst(p.x, p.z, 2, '#f5e6c4', 7);
      this.recordAbilityUse('jump');
      return true;
    }

    /** Milestone 3 Ability: Roll — low invulnerable tumble through foes to flank Shielded Knights! */
    triggerRoll(moveX = 0, moveZ = 0) {
      if (this.status !== 'fighting') return false;
      const p = this.player;
      const ab = (Schemas.EQUIPABLE_ABILITIES && Schemas.EQUIPABLE_ABILITIES.roll) || {
        cooldownSec: 0.58, invulnSec: 0.42, speed: 390, durationSec: 0.28,
      };
      if (p.rollCd > 0 || p.state === 'special' || p.state === 'roll') return false;
      if (moveX !== 0) p.facing = moveX > 0 ? 1 : -1;
      const len = Math.hypot(moveX, moveZ);
      const spd = ab.speed * this.heroStats.speedMult;
      p.state = 'roll';
      p.attackPhase = 'none';
      p.stateTimer = ab.durationSec;
      p.rollCd = ab.cooldownSec;
      p.invuln = Math.max(p.invuln, ab.invulnSec);
      p.rollVx = len > 0 ? (moveX / len) * spd : p.facing * spd;
      p.rollVz = len > 0 ? (moveZ / len) * 185 : 0;
      if (this.audio && this.audio.playDash) this.audio.playDash();
      this._spawnBurst(p.x, p.z, 4, '#a8e6ff', 10);
      this.recordAbilityUse('roll');
      return true;
    }

    /** Milestone 3 Ability: Grapple — grab nearest foe, shatter Shielded Knight guard & hurl across lane! */
    triggerGrapple() {
      if (this.status !== 'fighting') return false;
      const p = this.player;
      const ab = (Schemas.EQUIPABLE_ABILITIES && Schemas.EQUIPABLE_ABILITIES.grapple) || {
        cooldownSec: 1.15, range: 92, dmgMult: 1.25,
      };
      if (p.grappleCd > 0 || p.state === 'special' || p.state === 'hurt') return false;
      p.grappleCd = ab.cooldownSec;
      p.state = 'attack';
      p.stateTimer = 0.24;
      p.attackPhase = 'recovery';
      this._checkShortcutWallHit(true, false, p.x + p.facing * 45, p.z, ab.range, 56);

      let target = null;
      let bestD = Infinity;
      for (const e of this.enemies) {
        if (e.hp <= 0) continue;
        const d = Math.hypot(e.x - p.x, (e.z - p.z) * 1.4);
        if (d <= ab.range + 16 && d < bestD) { bestD = d; target = e; }
      }
      if (target) {
        const dmg = Math.round(this.heroStats.totalAtk * ab.dmgMult);
        this._damageEnemy(target, dmg, p.facing, true, false, { breaksGuard: true, attackerX: p.x });
        if (!target.isBoss && target.hp > 0) {
          target.vx = p.facing * 420;
          target.vy = 185;
          target.state = 'stun';
          target.stateTimer = Math.max(target.stateTimer, 0.95);
          // Bowling collision against other foes in throw path
          for (const other of this.enemies) {
            if (other.id === target.id || other.hp <= 0) continue;
            const dx = (other.x - target.x) * p.facing;
            if (dx >= 0 && dx <= 165 && Math.abs(other.z - target.z) <= 48) {
              this._damageEnemy(other, Math.round(dmg * 0.75), p.facing, true, false, { breaksGuard: true, attackerX: target.x });
            }
          }
        }
        this._spawnBurst(target.x, target.z, 22, '#ffb703', 16);
        this._spawnFloatingText(target.x, target.z - 52, '🤼 GRAPPLE THROW!', '#ffb703', true);
      } else {
        this._spawnFloatingText(p.x, p.z - 46, '🤼 GRAPPLE!', '#ffd166', false);
      }
      if (this.audio && this.audio.playHit) this.audio.playHit(true);
      this.recordAbilityUse('grapple');
      return true;
    }

    /** Milestone 3 Ability: Counter — enter radiant Counter Stance (0.50s); incoming attacks trigger Riposte! */
    triggerCounter() {
      if (this.status !== 'fighting') return false;
      const p = this.player;
      const ab = (Schemas.EQUIPABLE_ABILITIES && Schemas.EQUIPABLE_ABILITIES.counter) || {
        cooldownSec: 0.95, windowSec: 0.50,
      };
      if (p.counterCd > 0 || p.state === 'special' || p.state === 'hurt') return false;
      p.state = 'counter_stance';
      p.attackPhase = 'none';
      p.counterStanceTimer = ab.windowSec;
      p.stateTimer = ab.windowSec;
      p.counterCd = ab.cooldownSec;
      this._spawnGroundSigil(p.x, p.z, '#ffe066');
      this._spawnFloatingText(p.x, p.z - 48, '⚡ COUNTER STANCE!', '#ffe066', false);
      if (this.audio && this.audio.playSwap) this.audio.playSwap();
      this.recordAbilityUse('counter');
      return true;
    }

    /** Milestone 3 Ability: Double Jump — spring off the ground OR burst mid-air for a 2nd aerial leap! */
    triggerDoubleJump() {
      if (this.status !== 'fighting') return false;
      const p = this.player;
      const ab = (Schemas.EQUIPABLE_ABILITIES && Schemas.EQUIPABLE_ABILITIES.double_jump) || {
        cooldownSec: 0.25, jumpVy: 345, airJumpVy: 325,
      };
      if (p.state === 'special' || p.state === 'hurt') return false;
      if ((p.y || 0) <= 4) {
        p.vy = ab.jumpVy;
        p.airJumpsUsed = 0;
        p.jumpRingTimer = 0.28;
        p.invuln = Math.max(p.invuln, 0.14);
        if (this.audio && this.audio.playJump) this.audio.playJump();
        this._spawnBurst(p.x, p.z, 2, '#f5e6c4', 7);
        this.recordAbilityUse('double_jump');
        return true;
      }
      if ((p.airJumpsUsed || 0) < 1) {
        p.vy = ab.airJumpVy;
        p.airJumpsUsed = 1;
        p.jumpRingTimer = 0.34;
        p.invuln = Math.max(p.invuln, 0.22);
        if (this.audio && this.audio.playJump) this.audio.playJump();
        this._spawnBurst(p.x, p.z, p.y, '#72efdd', 14);
        this._spawnFloatingText(p.x, p.z - 48 - p.y, '🪽 DOUBLE JUMP!', '#72efdd', false);
        this.recordAbilityUse('double_jump');
        return true;
      }
      return false;
    }

    /** Milestone 3 Ability: Spin — 360° whirlwind cleave hitting foes on both sides! */
    triggerSpin() {
      if (this.status !== 'fighting') return false;
      const p = this.player;
      const ab = (Schemas.EQUIPABLE_ABILITIES && Schemas.EQUIPABLE_ABILITIES.spin) || {
        cooldownSec: 0.90, range: 96, dmgMult: 1.15, durationSec: 0.34,
      };
      if (p.spinCd > 0 || p.state === 'special' || p.state === 'hurt') return false;
      p.state = 'spin';
      p.attackPhase = 'active';
      p.stateTimer = ab.durationSec;
      p.spinCd = ab.cooldownSec;
      p.invuln = Math.max(p.invuln, 0.16);
      const dmg = Math.round(this.heroStats.totalAtk * ab.dmgMult);
      for (const prop of this.arenaProps || []) {
        if (prop.intact && Math.abs(prop.x - p.x) <= ab.range + 10 && Math.abs(prop.z - p.z) <= 58) {
          this._smashProp(prop);
        }
      }
      this._checkShortcutWallHit(true, false, p.x, p.z, ab.range, 62);
      for (const e of this.enemies) {
        if (e.hp <= 0) continue;
        if (Math.abs(e.x - p.x) <= ab.range && Math.abs(e.z - p.z) <= 58) {
          const dir = e.x >= p.x ? 1 : -1;
          this._damageEnemy(e, dmg, dir, false, false, { attackerX: p.x });
        }
      }
      this._spawnBurst(p.x, p.z, 18, '#72efdd', 18);
      this._spawnFloatingText(p.x, p.z - 52, '🌪 WHIRLWIND SPIN!', '#72efdd', false);
      if (this.audio && this.audio.playSlash) this.audio.playSlash(true);
      this.recordAbilityUse('spin');
      return true;
    }

    // ---- Player Combat Commands ----

    triggerLightAttack() {
      if (this.status !== 'fighting') return false;
      const p = this.player;
      if (p.state === 'special' || p.state === 'hurt') return false;
      if (p.state === 'attack' && p.attackPhase !== 'recovery' && p.stateTimer > 0.09) return false;
      if (p.state === 'heavy' && p.attackPhase !== 'recovery') return false;

      const wasDashing = p.state === 'dash' || p.y > 12;
      const wc = this.heroStats.weaponClass;
      const qt = TUNING.quickCombo;
      p.comboStep = wasDashing ? 3 : p.comboWindow > 0 ? (p.comboStep % 3) + 1 : 1;
      p.comboWindow = qt.comboWindowSec;
      p.isDashStrike = wasDashing;
      p.state = 'attack';
      p.attackSpec = WeaponStyles
        ? WeaponStyles.buildStyledQuickSpec(wc.id, p.comboStep, wc.speedMult, TUNING)
        : CombatTuning.buildQuickAttackSpec(p.comboStep, wc.speedMult, TUNING);
      p.attackElapsed = 0;
      p.attackPhase = 'startup';
      p.stateTimer = p.attackSpec.total;
      p.hitIds.clear();
      const stepDist = wasDashing ? 40 : wc.id === 'gloves' ? (p.comboStep === 3 ? 26 : 16) : p.comboStep === 3 ? 18 : 10;
      p.x = clamp(p.x + p.facing * (wc.ranged ? (wasDashing ? 18 : 4) : stepDist), ARENA.minX, this.arenaMaxX);
      if (wasDashing) {
        this._spawnBurst(p.x, p.z, 18, '#ffe066', 10);
        this._spawnFloatingText(p.x, p.z - 52, p.y > 12 ? '⚡ AIR PLUNGE!' : '⚡ DASH STRIKE!', '#ffe066', false);
      }
      p.slashVisual = {
        kind: 'light',
        weaponClass: wc.id,
        step: p.comboStep,
        timer: p.stateTimer,
        maxTimer: p.stateTimer,
        range: p.comboStep === 3 ? wc.lightRange + 16 : wc.lightRange,
        color: this._getWeaponColor(),
      };
      this._spawnSlashRibbon(p, p.comboStep === 3 ? 'finisher' : 'light', p.comboStep);
      if (wc.id === 'bow') {
        const dmg = Math.round(this.heroStats.totalAtk * (p.comboStep === 3 ? 1.25 : 0.95) * (this.synchroActive ? 1.1 : 1.0));
        this.projectiles.push({
          fromPlayer: true,
          isFinisher: p.comboStep === 3,
          x: p.x + p.facing * 20,
          z: p.z,
          vx: p.facing * 480,
          vz: 0,
          dmg,
          color: this._getWeaponColor(),
          glyph: '➤',
          life: 1.0,
        });
        if (this.audio && this.audio.playBow) this.audio.playBow();
      } else if (wc.id === 'staff') {
        const dmg = Math.round(this.heroStats.totalAtk * (p.comboStep === 3 ? 1.3 : 1.0) * (this.synchroActive ? 1.1 : 1.0));
        this.projectiles.push({
          fromPlayer: true,
          isFinisher: p.comboStep === 3,
          x: p.x + p.facing * 20,
          z: p.z,
          vx: p.facing * 365,
          vz: 0,
          dmg,
          color: this._getWeaponColor(),
          glyph: '☾',
          life: 1.1,
        });
        if (this.audio && this.audio.playStaff) this.audio.playStaff();
      } else if (this.audio) {
        this.audio.playSlash(p.comboStep === 3);
      }
      if (p.comboStep === 3) {
        this._triggerElementalFinisher(p);
        this._triggerAwakenedFinisher(p);
        this.triggerBossAspect('finisher', null);
      }
      return true;
    }

    /** Weapon Awakening Tier-3 Evolved 3rd-Hit Combo Finisher */
    _triggerAwakenedFinisher(p) {
      const ap = this.awakeningProfile;
      const fin = ap && ap.evolvedFinisher;
      if (!fin) return false;
      this.stats.awakenedFinishersUsed = (this.stats.awakenedFinishersUsed || 0) + 1;
      const baseDmg = Math.max(8, Math.round((this.heroStats.totalAtk || 14) * (fin.dmgMult || 1.1)));
      const col = fin.color || '#ffe066';
      this._spawnGroundSigil(p.x + p.facing * 24, p.z, col);
      this._spawnBurst(p.x + p.facing * 26, p.z, 22, col, 18);
      this._spawnFloatingText(p.x, p.z - 70, `★ ${fin.icon} ${fin.name}!`, col, true);
      if (this.audio && this.audio.playAwakenedFinisher) this.audio.playAwakenedFinisher();

      if (fin.stGain) {
        p.st = Math.min(100, p.st + fin.stGain);
      }
      if (fin.heal) {
        p.hp = Math.min(p.maxHp, p.hp + fin.heal);
        this._spawnFloatingText(p.x, p.z - 52, `+${fin.heal} HP`, '#98f5e1', false);
      }

      if (fin.kind === 'twin_projectile') {
        for (const offsetZ of [-16, 16]) {
          this.projectiles.push({
            fromPlayer: true,
            piercing: true,
            hitIds: new Set(),
            x: p.x + p.facing * 26,
            z: clamp(p.z + offsetZ, this.arenaMinZ, this.arenaMaxZ),
            vx: p.facing * 430,
            vz: 0,
            dmg: baseDmg,
            color: col,
            glyph: fin.icon,
            life: 0.95,
          });
        }
      } else if (fin.kind === 'triple_fan') {
        for (const vz of [-65, 0, 65]) {
          this.projectiles.push({
            fromPlayer: true,
            piercing: false,
            hitIds: new Set(),
            x: p.x + p.facing * 24,
            z: p.z,
            vx: p.facing * 460,
            vz,
            dmg: baseDmg,
            color: col,
            glyph: fin.icon,
            life: 0.9,
          });
        }
      } else if (fin.kind === 'pierce_beam') {
        this.projectiles.push({
          fromPlayer: true,
          piercing: true,
          hitIds: new Set(),
          x: p.x + p.facing * 28,
          z: p.z,
          vx: p.facing * 520,
          vz: 0,
          dmg: baseDmg,
          color: col,
          glyph: fin.icon,
          life: 1.0,
        });
      } else {
        // AoE shockwave / launch / burn_nova / aoe_heal_stagger
        const cx = p.x + p.facing * 42;
        for (const foe of this.enemies) {
          if (!foe || foe.hp <= 0) continue;
          if (Math.hypot(foe.x - cx, (foe.z - p.z) * 1.4) <= 175) {
            foe.hp = Math.max(0, foe.hp - baseDmg);
            foe.hitFlash = 0.14;
            this.stats.damageDealt += baseDmg;
            if (fin.kind === 'launch_aoe' && !foe.isBoss) {
              foe.vy = Math.max(foe.vy || 0, 290);
              foe.state = 'stun';
              foe.stateTimer = Math.max(foe.stateTimer || 0, 0.55);
            }
            if (fin.kind === 'burn_nova') {
              foe.burnTimer = Math.max(foe.burnTimer || 0, 3.0);
              foe.burnTick = Math.min(foe.burnTick || 0.55, 0.55);
            }
            if (fin.stagger && foe.isBoss && foe.maxStagger > 0 && foe.breakTimer <= 0 && foe.hp > 0) {
              foe.stagger = Math.min(foe.maxStagger, (foe.stagger || 0) + fin.stagger);
              if (foe.stagger >= foe.maxStagger) this._triggerBossBreak(foe);
            }
            if (foe.hp <= 0) this._handleEnemyDefeated(foe);
          }
        }
      }
      return true;
    }

    _spawnGroundSigil(x, z, color) {
      this.groundSigils.push({ x, z, color: color || '#ffe066', life: 0.65, maxLife: 0.65, maxR: 92 });
    }

    _spawnTreasureChest(x, z) {
      this.treasureChests.push({
        x: clamp(x, ARENA.minX + 30, this.arenaMaxX - 30),
        z: clamp(z, this.arenaMinZ + 12, this.arenaMaxZ - 12),
        y: 36,
        vy: 140,
        opened: false,
        fade: 1.0,
      });
    }

    _openTreasureChest(ch) {
      if (!ch || ch.opened) return;
      ch.opened = true;
      ch.openAnim = 0.40;
      const goldBonus = Math.round(35 * (1 + (this.tileModifiers.lootBonusPct || 0) / 100));
      this.collectedLoot.gold += goldBonus;
      this.player.hp = Math.min(this.player.maxHp, this.player.hp + 15);
      this.player.st = Math.min(100, this.player.st + 20);
      if (this.audio && this.audio.playArtifactPlace) this.audio.playArtifactPlace();
      this._spawnBurst(ch.x, ch.z, 20, '#ffe066', 20);
      this._spawnFloatingText(ch.x, ch.z - 46, `🎁 CHEST! +${goldBonus}g · +15 HP · +20 ST`, '#ffe066', true);
    }

    /** Step 17: Signature 3rd-Hit Elemental Combo Finisher matching weapon's infused Mana Element */
    _triggerElementalFinisher(p) {
      const el = this.heroState && this.heroState.weapon && this.heroState.weapon.infusedElement;
      if (!el) return;
      const meta = Schemas.ELEMENT_META[el];
      this._spawnGroundSigil(p.x, p.z, meta ? meta.color : '#ffe066');
      const baseDmg = Math.round(this.heroStats.totalAtk * 0.72);
      if (el === 'fire') {
        this.projectiles.push({
          fromPlayer: true,
          piercing: true,
          appliesBurn: true,
          hitIds: new Set(),
          x: p.x + p.facing * 26,
          z: p.z,
          vx: p.facing * 390,
          vz: 0,
          dmg: baseDmg,
          color: '#ff6b35',
          glyph: '🔥',
          life: 0.9,
        });
        this._spawnFloatingText(p.x, p.z - 58, '🔥 CINDER WAVE!', '#ff8a4c', false);
      } else if (el === 'water') {
        p.hp = Math.min(p.maxHp, p.hp + 6);
        this._spawnBurst(p.x, p.z, 20, '#3ea2d4', 14);
        this._spawnFloatingText(p.x, p.z - 58, '💧 TIDAL RIPPLE +6 HP', '#7cc7f2', false);
        for (const e of this.enemies) {
          if (e.hp > 0 && Math.hypot(e.x - p.x, (e.z - p.z) * 1.4) <= 165) e.chillTimer = Math.max(e.chillTimer, 3.0);
        }
      } else if (el === 'wind') {
        this._spawnBurst(p.x + p.facing * 45, p.z, 24, '#55b884', 16);
        this._spawnFloatingText(p.x, p.z - 58, '🍃 ZEPHYR LAUNCH!', '#80ed99', false);
        for (const e of this.enemies) {
          if (e.hp > 0 && !e.isBoss && Math.hypot(e.x - (p.x + p.facing * 45), (e.z - p.z) * 1.3) <= 145) {
            e.vy = Math.max(e.vy, 285);
            e.state = 'stun';
            e.stateTimer = Math.max(e.stateTimer, 0.5);
          }
        }
      } else if (el === 'earth') {
        this.shake = Math.max(this.shake, 6);
        this._spawnBurst(p.x + p.facing * 40, p.z, 8, '#c48b3b', 16);
        this._spawnFloatingText(p.x, p.z - 58, '◆ GEO QUAKE!', '#e0a952', false);
        for (const e of this.enemies) {
          if (e.hp > 0 && !e.isBoss && Math.hypot(e.x - (p.x + p.facing * 40), (e.z - p.z) * 1.3) <= 155) {
            e.state = 'stun';
            e.stateTimer = Math.max(e.stateTimer, 0.9);
          }
        }
      } else if (el === 'light') {
        this.projectiles.push({
          fromPlayer: true,
          x: p.x + p.facing * 26,
          z: p.z,
          vx: p.facing * 470,
          vz: 0,
          dmg: Math.round(baseDmg * 1.15),
          color: '#ffe066',
          glyph: '☀',
          life: 0.95,
        });
        this._spawnFloatingText(p.x, p.z - 58, '☀ PRISM RAY!', '#ffe066', false);
      } else if (el === 'dark') {
        p.hp = Math.min(p.maxHp, p.hp + 6);
        this.projectiles.push({
          fromPlayer: true,
          x: p.x + p.facing * 24,
          z: p.z,
          vx: p.facing * 350,
          vz: 0,
          dmg: baseDmg,
          color: meta ? meta.color : '#845ec2',
          glyph: '☾',
          life: 0.9,
        });
        this._spawnFloatingText(p.x, p.z - 58, '☾ LUNAR LEECH +6 HP', '#c77dff', false);
      }
    }

    triggerHeavyAttack(isCharged = false) {
      if (this.status !== 'fighting') return false;
      const p = this.player;
      if (p.state === 'special' || p.state === 'hurt') return false;
      if (!isCharged && p.state === 'heavy') return false;
      const wasDashing = p.state === 'dash' || p.y > 12;
      const wc = this.heroStats.weaponClass;
      const ht = TUNING.heavyAttack;
      p.comboStep = 0;
      p.comboWindow = 0;
      p.isDashStrike = wasDashing;
      p.isChargedStrike = Boolean(isCharged);
      p.chargeTime = 0;
      p.chargeFlashPlayed = false;
      p.state = 'heavy';
      p.attackSpec = WeaponStyles
        ? WeaponStyles.buildStyledHeavySpec(wc.id, isCharged, wc.speedMult, TUNING)
        : CombatTuning.buildHeavyAttackSpec(isCharged, wc.speedMult, TUNING);
      p.attackElapsed = 0;
      p.attackPhase = 'startup';
      p.didHeavyLunge = false;
      p.stateTimer = p.attackSpec.total;
      p.hitIds.clear();
      if (isCharged) {
        this.zoomPulse = Math.max(this.zoomPulse, 0.065);
        this._addDirectionalShake(7.5, p.facing, 0.25);
        this._spawnGroundSigil(p.x, p.z, this._getWeaponColor());
        this._spawnBurst(p.x, p.z, 22, '#ffe066', 18);
        this._spawnFloatingText(p.x, p.z - 58, '⚡ CHARGED STRIKE!', '#ffe066', true);
      } else if (wasDashing) {
        this._spawnBurst(p.x, p.z, 20, '#ffd166', 12);
        this._spawnFloatingText(p.x, p.z - 54, '⚡ PLUNGE SLAM!', '#ffd166', true);
      }
      this._spawnSlashRibbon(p, isCharged ? 'charged' : 'heavy', 3);
      if (wc.id === 'bow') {
        const dmg = Math.round(this.heroStats.totalAtk * (isCharged ? 1.65 : 1.15) * (this.synchroActive ? 1.1 : 1.0));
        for (const ang of isCharged ? [-0.28, -0.14, 0, 0.14, 0.28] : [-0.20, 0, 0.20]) {
          this.projectiles.push({
            fromPlayer: true,
            piercing: isCharged,
            isCharged: Boolean(isCharged),
            hitIds: isCharged ? new Set() : null,
            x: p.x + p.facing * 20,
            z: p.z,
            vx: p.facing * Math.cos(ang) * (isCharged ? 530 : 470),
            vz: Math.sin(ang) * 165,
            dmg,
            color: isCharged ? '#ffe066' : this._getWeaponColor(),
            glyph: isCharged ? '✦' : '➤',
            life: 1.1,
          });
        }
        p.slashVisual = { kind: 'heavy', weaponClass: wc.id, step: 3, timer: p.stateTimer, maxTimer: p.stateTimer, range: wc.heavyRange, color: this._getWeaponColor() };
        if (this.audio && this.audio.playBow) this.audio.playBow();
      } else if (wc.id === 'staff') {
        const dmg = Math.round(this.heroStats.totalAtk * (isCharged ? 2.05 : 1.45) * (this.synchroActive ? 1.1 : 1.0));
        this.projectiles.push({
          fromPlayer: true,
          piercing: true,
          isCharged: Boolean(isCharged),
          bonusStagger: isCharged ? 22 : 0,
          appliesBurn: this.heroState.weapon.infusedElement === 'fire',
          hitIds: new Set(),
          x: p.x + p.facing * 22,
          z: p.z,
          vx: p.facing * (isCharged ? 450 : 390),
          vz: 0,
          dmg,
          color: this._getWeaponColor(),
          glyph: '✦',
          life: 1.2,
        });
        p.slashVisual = { kind: 'heavy', weaponClass: wc.id, step: 3, timer: p.stateTimer, maxTimer: p.stateTimer, range: wc.heavyRange, color: this._getWeaponColor() };
        if (this.audio && this.audio.playStaff) this.audio.playStaff();
      }
      return true;
    }

    triggerDash(moveX = 0, moveZ = 0) {
      if (this.status !== 'fighting') return false;
      const p = this.player;
      if (p.dashCd > 0 || p.state === 'special' || p.state === 'dash') return false;

      // Step 16: Perfect Dodge "Shadowstep" when dashing near an incoming attack or boss orb!
      const dodgedEnemy = this.enemies.some(
        (e) =>
          e.hp > 0 &&
          (e.state === 'windup' || e.state === 'lunge') &&
          Math.abs(e.x - p.x) <= 125 &&
          Math.abs(e.z - p.z) <= 56
      );
      const dodgedOrb = (this.projectiles || []).some(
        (pr) => !pr.fromPlayer && Math.abs(pr.x - p.x) <= 95 && Math.abs(pr.z - p.z) <= 44
      );
      const dodgedMeteor = (this.meteorStrikes || []).some(
        (mt) => mt.timer <= 0.35 && Math.hypot(mt.x - p.x, (mt.z - p.z) * 1.4) <= mt.radius + 16
      );
      const isShadowstep = dodgedEnemy || dodgedOrb || dodgedMeteor;

      p.state = 'dash';
      p.stateTimer = 0.22;
      p.dashCd = isShadowstep ? 0.28 : p.overdriveTimer > 0 ? 0.26 : 0.52;
      p.invuln = Math.max(p.invuln, isShadowstep ? 0.45 : 0.28);
      if (moveX !== 0) p.facing = moveX > 0 ? 1 : -1;
      const len = Math.hypot(moveX, moveZ);
      const spd = (isShadowstep ? 495 : 435) * this.heroStats.speedMult;
      p.dashVx = len > 0 ? (moveX / len) * spd : p.facing * spd;
      p.dashVz = len > 0 ? (moveZ / len) * 215 : 0;

      if (isShadowstep) {
        p.shadowstepCritTimer = 1.8;
        p.st = Math.min(100, p.st + 25);
        this.stats.shadowsteps = (this.stats.shadowsteps || 0) + 1;
        this._recordTrialEvent('shadowstep', 1);
        this.hitstop = 0.055;
        this.zoomPulse = 0.05;
        if (this.onRumble) this.onRumble(90, 0.35, 0.65);
        if (this.audio) this.audio.playParry();
        this._spawnBurst(p.x, p.z, 18, '#c77dff', 16);
        this._spawnFloatingText(p.x, p.z - 54, '💨 SHADOWSTEP! +25 ST (NEXT CRIT!)', '#e0aaff', true);
      } else {
        if (this.audio) this.audio.playDash();
        this._spawnBurst(p.x, p.z, 0, '#f5e6c4', 7);
      }
      this.triggerBossAspect('dash', null);
      this._triggerArmorTrait('dash', null);
      this.recordAbilityUse('lunge');
      return true;
    }

    /** Play the Hero's equipped Legend of Mana Musical Instrument ([I] key, 35% ST) */
    triggerInstrument() {
      if (this.status !== 'fighting') return false;
      const p = this.player;
      const inst = Schemas.INSTRUMENTS[this.heroState.activeInstrument] || Schemas.INSTRUMENTS.harp;
      const effCost = this.heroStats.weaponClass && this.heroStats.weaponClass.id === 'staff'
        ? Math.max(20, inst.stCost - 10)
        : inst.stCost;
      if (p.instCd > 0 || p.st < effCost) return false;

      p.st -= effCost;
      p.instCd = 1.0;
      this.stats.instrumentsPlayed += 1;
      this._recordTrialEvent('instrument', 1);
      const bonus = this.heroStats.instBonus || 0;
      const activeTarget = this.enemies.find((e) => e.hp > 0 && e.isBoss) || this.enemies.find((e) => e.hp > 0) || null;
      const spell = InstrumentMagic
        ? InstrumentMagic.computeInstrumentSpell(inst.id, {
            tileMana: this.tileMana,
            tileModifiers: this.tileModifiers,
            tuningLevel: (this.instrumentTuning && this.instrumentTuning[inst.id]) || 0,
            weatherId: this.weather && this.weather.id,
            baseBonus: inst.id === 'harp' ? bonus * 2 : bonus,
            targetElement: activeTarget ? activeTarget.element : null,
            elementCounters: Schemas.ELEMENT_COUNTERS,
          })
        : null;
      if (spell && spell.harmonicMastery && spell.stRefund > 0) {
        p.st = Math.min(100, p.st + spell.stRefund);
        this.stats.harmonicMasteries = (this.stats.harmonicMasteries || 0) + 1;
        this._spawnFloatingText(p.x, p.z - 72, `♪ HARMONIC MASTERY! (+10% · +${spell.stRefund} ST)`, '#ffe066', true);
      }
      if (this.audio) {
        if (typeof this.audio.playInstrumentChord === 'function') {
          this.audio.playInstrumentChord(inst.id, spell ? spell.manaLevel : 0);
        } else {
          this.audio.playInstrument(inst.id);
        }
      }
      const label = spell && spell.manaLevel > 0
        ? `♪ ${spell.name} (Mana Lv.${spell.manaLevel})!`
        : `♪ ${inst.name}!`;
      this._spawnFloatingText(p.x, p.z - 54, label, inst.color, true);
      this._spawnBurst(p.x, p.z, 22, inst.color, 12);

      // Step 7 & Milestone 2: Playing your Instrument charms hovering Spirits OR coaxes Spirit Coins on high-Mana tiles!
      const hasUncharmedSpirit = Boolean(this.manaSpirit && !this.manaSpirit.charmed);
      const harvest = WorldScaling.computeSpiritCoinHarvest(this.tileModifiers, hasUncharmedSpirit, this.ambientSpiritHarvested);
      if (harvest.kind === 'spirit_charm') {
        this.manaSpirit.charmed = true;
        this.stats.spiritsCharmed += 1;
        this.collectedLoot.spiritCoins = (this.collectedLoot.spiritCoins || 0) + harvest.coins;
        this.spiritSummonCharges = Math.min(3, (this.spiritSummonCharges || 0) + 1);
        p.st = Math.min(100, p.st + 40);
        if (this.audio && this.audio.playSpiritCharm) this.audio.playSpiritCharm();
        this._spawnBurst(this.manaSpirit.x, this.manaSpirit.z, 34, this.manaSpirit.color, 20);
        this._spawnFloatingText(
          this.manaSpirit.x,
          this.manaSpirit.z - 52,
          `✨ CHARMED ${this.manaSpirit.name.toUpperCase()}! +${harvest.coins} COIN${harvest.bonusHighMana ? ' (HIGH MANA!)' : ''}!`,
          this.manaSpirit.color,
          true
        );
      } else if (harvest.kind === 'ambient_mana') {
        this.ambientSpiritHarvested = true;
        this.collectedLoot.spiritCoins = (this.collectedLoot.spiritCoins || 0) + harvest.coins;
        if (this.audio && this.audio.playSpiritCharm) this.audio.playSpiritCharm();
        this._spawnBurst(p.x, p.z, 30, '#ffe066', 18);
        this._spawnFloatingText(
          p.x,
          p.z - 70,
          `✨ MANA COAXED! +${harvest.coins} SPIRIT COIN!`,
          '#ffe066',
          true
        );
      }

      if (inst.id === 'harp') {
        const heal = spell ? spell.power : Math.round((24 + bonus * 2) * (this.weather.id === 'water' ? 1.15 : 1.0));
        p.hp = Math.min(p.maxHp, p.hp + heal);
        if (this.companion) this.healOrReviveCompanion(Math.round(heal * 0.8));
        this._spawnFloatingText(p.x, p.z - 34, `+${heal} HP`, '#6ad191', false);
        for (const e of this.enemies) {
          if (e.hp <= 0) continue;
          e.chillTimer = 3.5 * (spell ? spell.weatherMult : 1.0);
          if (e.isBoss && spell && e.maxStagger > 0 && e.breakTimer <= 0) {
            const weakHit = Schemas.ELEMENT_COUNTERS[inst.element] === e.element;
            e.stagger = Math.min(e.maxStagger, (e.stagger || 0) + (weakHit ? spell.stagger : Math.round(spell.stagger * 0.6)));
            if (e.stagger >= e.maxStagger || (weakHit && spell.instantBreak)) this._triggerBossBreak(e);
          }
        }
      } else if (inst.id === 'flute') {
        const noteDmg = spell ? spell.power : (14 + bonus);
        for (let i = 0; i < 4; i++) {
          const ang = -0.35 + i * 0.23;
          this.projectiles.push({
            fromPlayer: true,
            x: p.x + p.facing * 20,
            z: p.z + (i - 1.5) * 14,
            vx: p.facing * Math.cos(ang) * 340,
            vz: Math.sin(ang) * 120,
            dmg: noteDmg,
            bonusStagger: spell ? Math.round(spell.stagger * 0.5) : 12,
            color: inst.color,
            glyph: '♪',
            life: 1.5,
          });
        }
      } else if (inst.id === 'drum') {
        this.shake = 8;
        const dmg = spell ? spell.power : (28 + bonus);
        for (const e of this.enemies) {
          if (e.hp <= 0) continue;
          if (Math.abs(e.x - p.x) <= 175 && Math.abs(e.z - p.z) <= 84) {
            this._damageEnemy(e, dmg, e.x >= p.x ? 1 : -1, true, true);
            e.burnTimer = 2.6;
            e.burnTick = 0.6;
            if (e.isBoss && spell && e.maxStagger > 0 && e.breakTimer <= 0 && e.hp > 0) {
              const weakHit = Schemas.ELEMENT_COUNTERS[inst.element] === e.element;
              e.stagger = Math.min(e.maxStagger, (e.stagger || 0) + spell.stagger);
              if (e.stagger >= e.maxStagger || (weakHit && spell.instantBreak)) this._triggerBossBreak(e);
            }
          }
        }
      } else if (inst.id === 'chime') {
        this.shake = 7;
        const dmg = spell ? spell.power : (30 + bonus);
        this.projectiles.push({
          fromPlayer: true,
          piercing: true,
          hitIds: new Set(),
          x: p.x + p.facing * 26,
          z: p.z,
          vx: p.facing * 520,
          vz: 0,
          dmg,
          bonusStagger: spell ? spell.stagger : 36,
          color: '#ffe066',
          glyph: '✦',
          isLightBeam: true,
          life: 1.15,
        });
        this._spawnGroundSigil(p.x + p.facing * 60, p.z, '#ffe066');
        for (const e of this.enemies) {
          if (e.hp <= 0 || !e.isBoss) continue;
          if (Math.abs(e.x - p.x) <= 320 && Math.abs(e.z - p.z) <= 80 && spell && e.breakTimer <= 0) {
            const weakHit = Schemas.ELEMENT_COUNTERS[inst.element] === e.element;
            if (weakHit && spell.instantBreak) this._triggerBossBreak(e);
          }
        }
      } else if (inst.id === 'cello') {
        this.shake = 6;
        const dmg = spell ? spell.power : (26 + bonus);
        const drainAmt = (spell && spell.lifestealHp) || 12;
        const slowDur = (spell && spell.slowSec) || 2.0;
        let hitAny = false;
        this._spawnGroundSigil(p.x, p.z, '#9d4edd');
        this._spawnBurst(p.x, p.z, 24, '#b185ff', 18);
        for (const e of this.enemies) {
          if (e.hp <= 0) continue;
          if (Math.abs(e.x - p.x) <= 220 && Math.abs(e.z - p.z) <= 95) {
            hitAny = true;
            this._damageEnemy(e, dmg, e.x >= p.x ? 1 : -1, true, true);
            e.chillTimer = Math.max(e.chillTimer || 0, slowDur);
            if (e.isBoss && spell && e.maxStagger > 0 && e.breakTimer <= 0 && e.hp > 0) {
              const weakHit = Schemas.ELEMENT_COUNTERS[inst.element] === e.element;
              e.stagger = Math.min(e.maxStagger, (e.stagger || 0) + spell.stagger);
              if (e.stagger >= e.maxStagger || (weakHit && spell.instantBreak)) this._triggerBossBreak(e);
            }
          }
        }
        if (hitAny && p.hp > 0) {
          const healed = Math.min(p.maxHp - p.hp, drainAmt);
          p.hp = Math.min(p.maxHp, p.hp + drainAmt);
          this._spawnFloatingText(p.x, p.z - 52, `🌒 +${healed > 0 ? healed : drainAmt} HP DRAIN!`, '#c77dff', true);
        }
      } else if (inst.id === 'marimba') {
        this.collectedLoot.gold += 15;
        const dmg = spell ? spell.power : (16 + bonus);
        for (const e of this.enemies) {
          if (e.hp <= 0) continue;
          if (Math.abs(e.x - p.x) <= 210 && Math.abs(e.z - p.z) <= 95) {
            this._damageEnemy(e, dmg, e.x >= p.x ? 1 : -1, true, true);
            e.state = 'stun';
            e.stateTimer = 1.5;
            if (e.isBoss && spell && e.maxStagger > 0 && e.breakTimer <= 0 && e.hp > 0) {
              const weakHit = Schemas.ELEMENT_COUNTERS[inst.element] === e.element;
              e.stagger = Math.min(e.maxStagger, (e.stagger || 0) + spell.stagger);
              if (e.stagger >= e.maxStagger || (weakHit && spell.instantBreak)) this._triggerBossBreak(e);
            }
          }
        }
      }
      return true;
    }

    /** Weapon-Specific & Mid-Combat Sparked Special Techniques */
    triggerSpecialTechnique() {
      if (this.status !== 'fighting') return false;
      const p = this.player;
      const stTune = TUNING.specialTech;
      if (p.st < stTune.stCost || p.state === 'special') return false;
      const wc = this.heroStats.weaponClass;
      const stDef = this.getActiveSTDef();

      p.st = 0;
      p.state = 'special';
      p.attackPhase = 'active';
      p.stateTimer = stTune.durationSec;
      p.invuln = stTune.invulnSec;
      p.hitIds.clear();
      this._applyHitstop(stTune.hitstopSec);
      this._triggerFlash(0.14);
      this._addDirectionalShake(12, p.facing, 0.35);
      this.zoomPulse = 0.075 * (this.feelSettings.reducedFlash ? 0.4 : 1);
      this.specialBannerTimer = 1.35;
      this.specialBannerText = stDef.banner || wc.stName;
      this.specialBannerColor = stDef.color || this._getWeaponColor() || '#ffe066';
      this._spawnGroundSigil(p.x, p.z, stDef.color || this._getWeaponColor());
      if (this.audio) this.audio.playSpecial();
      for (const prop of this.arenaProps || []) {
        if (prop.intact && Math.hypot(prop.x - p.x, prop.z - p.z) <= 230) this._smashProp(prop, true);
      }
      this._checkShortcutWallHit(true, true, p.x, p.z, 230, 140);

      const dmg = Math.round(this.heroStats.totalAtk * (stDef.dmgMult || (wc.id === 'hammer' ? 2.7 : 2.4)));
      if (stDef.id === 'blade_tempest') {
        for (const e of this.enemies) {
          if (e.hp <= 0) continue;
          if (Math.abs(e.x - p.x) <= 220 && Math.abs(e.z - p.z) <= 95) {
            for (let h = 0; h < 3; h++) {
              if (e.hp > 0) this._damageEnemy(e, dmg, e.x >= p.x ? 1 : -1, h === 2, true);
            }
          }
        }
      } else if (stDef.id === 'skewer_comet') {
        p.x = clamp(p.x + p.facing * 125, ARENA.minX, this.arenaMaxX);
        for (const e of this.enemies) {
          if (e.hp <= 0) continue;
          if (Math.abs(e.x - p.x) <= 290 && Math.abs(e.z - p.z) <= 68) {
            for (let h = 0; h < 2; h++) {
              if (e.hp > 0) this._damageEnemy(e, Math.round(dmg * 0.58), p.facing, h === 1, true, { breaksGuard: h === 1 });
            }
          }
        }
      } else if (stDef.id === 'whirlwind_kick') {
        p.vy = 190;
        for (const e of this.enemies) {
          if (e.hp <= 0) continue;
          if (Math.abs(e.x - p.x) <= 205 && Math.abs(e.z - p.z) <= 92) {
            for (let h = 0; h < 3; h++) {
              if (e.hp > 0) this._damageEnemy(e, dmg, p.facing, h === 2, true);
            }
            if (e.hp > 0) { e.state = 'stun'; e.stateTimer = Math.max(e.stateTimer || 0, 1.3); }
          }
        }
      } else if (stDef.id === 'meteor_upper') {
        p.vy = 230;
        p.x = clamp(p.x + p.facing * 75, ARENA.minX, this.arenaMaxX);
        for (const e of this.enemies) {
          if (e.hp <= 0) continue;
          if (Math.abs(e.x - p.x) <= 175 && Math.abs(e.z - p.z) <= 85) {
            this._damageEnemy(e, dmg, p.facing, true, true, { breaksGuard: true });
            if (!e.isBoss && e.hp > 0) e.vy = Math.max(e.vy || 0, 320);
          }
        }
      } else if (stDef.id === 'moonbeam_arrow') {
        for (const ang of [-0.18, 0, 0.18]) {
          this.projectiles.push({
            fromPlayer: true,
            piercing: true,
            hitIds: new Set(),
            x: p.x + p.facing * 24,
            z: p.z,
            vx: p.facing * Math.cos(ang) * 540,
            vz: Math.sin(ang) * 140,
            dmg: Math.round(dmg * 0.55),
            color: '#9be0ff',
            glyph: '☾',
            life: 1.35,
          });
        }
        for (const e of this.enemies) {
          if (e.hp > 0) e.chillTimer = Math.max(e.chillTimer || 0, 2.8);
        }
      } else if (stDef.id === 'astral_sanctuary') {
        p.hp = Math.min(p.maxHp, p.hp + 22);
        this.projectiles = this.projectiles.filter((pr) => pr.fromPlayer);
        this._spawnFloatingText(p.x, p.z - 40, '+22 HP 🔮', '#c77dff', false);
        for (const e of this.enemies) {
          if (e.hp <= 0) continue;
          if (Math.abs(e.x - p.x) <= 235 && Math.abs(e.z - p.z) <= 105) {
            this._damageEnemy(e, dmg, e.x >= p.x ? 1 : -1, true, true);
          }
        }
      } else if (stDef.id === 'seismic_crush') {
        p.vy = 220;
        for (const e of this.enemies) {
          if (e.hp <= 0) continue;
          if (Math.abs(e.x - p.x) <= 265 && Math.abs(e.z - p.z) <= 118) {
            this._damageEnemy(e, dmg, e.x >= p.x ? 1 : -1, true, true, { breaksGuard: true });
            e.state = 'stun';
            e.stateTimer = Math.max(e.stateTimer || 0, 1.8);
            if (e.isBoss && e.maxStagger > 0 && e.breakTimer <= 0 && e.hp > 0) {
              e.stagger = Math.min(e.maxStagger, (e.stagger || 0) + 46);
              if (e.stagger >= e.maxStagger) this._triggerBossBreak(e);
            }
          }
        }
      } else if (stDef.id === 'dragon_dive') {
        // Spark Chain (Lunge + Jump): Soaring draconic plunge shockwave + Burn + Boss Guard-Break!
        p.vy = 260;
        p.x = clamp(p.x + p.facing * 120, ARENA.minX, this.arenaMaxX);
        for (const e of this.enemies) {
          if (e.hp <= 0) continue;
          if (Math.abs(e.x - p.x) <= 260 && Math.abs(e.z - p.z) <= 115) {
            this._damageEnemy(e, dmg, e.x >= p.x ? 1 : -1, true, true, { breaksGuard: true });
            e.burnTimer = 3.5;
            e.burnTick = 0.5;
            if (e.isBoss && e.maxStagger > 0 && e.breakTimer <= 0 && e.hp > 0) {
              e.stagger = Math.min(e.maxStagger, (e.stagger || 0) + 46);
              if (e.stagger >= e.maxStagger) this._triggerBossBreak(e);
            }
          }
        }
      } else if (stDef.id === 'cyclone_tempest') {
        // Spark Chain (Roll + Spin): Dual-hit vacuum gale pulling foes in & launching!
        for (const e of this.enemies) {
          if (e.hp <= 0) continue;
          if (Math.abs(e.x - p.x) <= 265 && Math.abs(e.z - p.z) <= 120) {
            e.x = clamp(e.x + (p.x - e.x) * 0.45, ARENA.minX, this.arenaMaxX);
            for (let h = 0; h < 2; h++) {
              if (e.hp > 0) this._damageEnemy(e, dmg, e.x >= p.x ? 1 : -1, h === 1, true, { breaksGuard: true });
            }
            if (!e.isBoss && e.hp > 0) e.vy = Math.max(e.vy || 0, 290);
          }
        }
      } else if (stDef.id === 'radiant_riposte') {
        // Spark Chain (Guard + Counter): Radiant starlight burst + +24 HP + Stun + clears enemy orbs!
        p.hp = Math.min(p.maxHp, p.hp + 24);
        this.projectiles = this.projectiles.filter((pr) => pr.fromPlayer);
        this._spawnFloatingText(p.x, p.z - 36, '+24 HP ✦', '#ffe066', false);
        for (const e of this.enemies) {
          if (e.hp <= 0) continue;
          if (Math.abs(e.x - p.x) <= 265 && Math.abs(e.z - p.z) <= 120) {
            this._damageEnemy(e, dmg, e.x >= p.x ? 1 : -1, true, true, { breaksGuard: true });
            e.state = 'stun';
            e.stateTimer = Math.max(e.stateTimer, 2.0);
          }
        }
      } else if (stDef.id === 'titan_suplex') {
        // Spark Chain (Grapple + Spin): Seismic suplex shockwave + massive Boss Guard-Break!
        for (const e of this.enemies) {
          if (e.hp <= 0) continue;
          if (Math.abs(e.x - p.x) <= 250 && Math.abs(e.z - p.z) <= 115) {
            this._damageEnemy(e, dmg, e.x >= p.x ? 1 : -1, true, true, { breaksGuard: true });
            e.state = 'stun';
            e.stateTimer = Math.max(e.stateTimer, 1.8);
            if (e.isBoss && e.maxStagger > 0 && e.breakTimer <= 0 && e.hp > 0) {
              e.stagger = Math.min(e.maxStagger, (e.stagger || 0) + 52);
              if (e.stagger >= e.maxStagger) this._triggerBossBreak(e);
            }
          }
        }
      } else if (stDef.id === 'rising_crush') {
        // Sparked Lunge ST: Invulnerable dashing 3-hit cyclone rush + launch!
        p.x = clamp(p.x + p.facing * 110, ARENA.minX, this.arenaMaxX);
        for (const e of this.enemies) {
          if (e.hp <= 0) continue;
          if (Math.abs(e.x - p.x) <= 210 && Math.abs(e.z - p.z) <= 84) {
            for (let h = 0; h < 3; h++) {
              if (e.hp > 0) this._damageEnemy(e, dmg, p.facing, h === 2, true);
            }
          }
        }
      } else if (stDef.id === 'crescent_moon') {
        // Sparked Backflip ST: Vaulting silver moonwave AoE + Chill + wide knockback!
        p.vy = 180;
        for (const e of this.enemies) {
          if (e.hp <= 0) continue;
          if (Math.abs(e.x - p.x) <= 240 && Math.abs(e.z - p.z) <= 105) {
            this._damageEnemy(e, dmg, e.x >= p.x ? 1 : -1, true, true);
            e.chillTimer = Math.max(e.chillTimer, 3.6);
          }
        }
      } else if (stDef.id === 'aegis_counter') {
        // Sparked Guard ST: Radiant golden counter-burst + 1.6s Stun & +18 HP barrier heal!
        p.hp = Math.min(p.maxHp, p.hp + 18);
        this._spawnFloatingText(p.x, p.z - 36, '+18 HP 🛡', '#7ef2a6', false);
        for (const e of this.enemies) {
          if (e.hp <= 0) continue;
          if (Math.abs(e.x - p.x) <= 235 && Math.abs(e.z - p.z) <= 105) {
            this._damageEnemy(e, dmg, e.x >= p.x ? 1 : -1, true, true);
            e.state = 'stun';
            e.stateTimer = Math.max(e.stateTimer, 1.6);
          }
        }
      } else if (stDef.id === 'sky_plunge') {
        // Sparked Jump ST: Soaring meteor plunge slam with massive Boss Guard-Break stagger!
        p.vy = 240;
        for (const e of this.enemies) {
          if (e.hp <= 0) continue;
          if (Math.abs(e.x - p.x) <= 245 && Math.abs(e.z - p.z) <= 110) {
            this._damageEnemy(e, dmg, e.x >= p.x ? 1 : -1, true, true);
            if (!e.isBoss) e.vy = Math.max(e.vy || 0, 290);
            else if (e.maxStagger > 0 && e.breakTimer <= 0 && e.hp > 0) {
              e.stagger = Math.min(e.maxStagger, (e.stagger || 0) + 42);
              if (e.stagger >= e.maxStagger) this._triggerBossBreak(e);
            }
          }
        }
      } else if (wc.id === 'spear') {
        // Long piercing lane beam across the entire arena forward!
        for (let i = 0; i < 3; i++) {
          this.projectiles.push({
            fromPlayer: true,
            x: p.x + p.facing * (24 + i * 26),
            z: p.z + (i - 1) * 18,
            vx: p.facing * 520,
            vz: 0,
            dmg: Math.round(dmg * 0.7),
            color: '#72efdd',
            glyph: '✦',
            life: 1.2,
          });
        }
        for (const e of this.enemies) {
          if (e.hp <= 0) continue;
          const dx = (e.x - p.x) * p.facing;
          if (dx >= -20 && dx <= 340 && Math.abs(e.z - p.z) <= 68) {
            this._damageEnemy(e, dmg, p.facing, true, true);
          }
        }
      } else if (wc.id === 'hammer') {
        // Full-lane seismic Earthshaker tremor + 1.8s stun + clears enemy projectiles!
        this.projectiles = this.projectiles.filter((pr) => pr.fromPlayer);
        for (const e of this.enemies) {
          if (e.hp <= 0) continue;
          if (Math.abs(e.x - p.x) <= 270 && Math.abs(e.z - p.z) <= 120) {
            this._damageEnemy(e, dmg, e.x >= p.x ? 1 : -1, true, true);
            e.state = 'stun';
            e.stateTimer = Math.max(e.stateTimer, 1.8);
          }
        }
      } else if (wc.id === 'bow') {
        // Spirit Bow: STARFALL VOLLEY — 7 piercing starlight arrows across the arena!
        const spread = [-0.42, -0.28, -0.14, 0, 0.14, 0.28, 0.42];
        for (const ang of spread) {
          this.projectiles.push({
            fromPlayer: true,
            piercing: true,
            hitIds: new Set(),
            x: p.x + p.facing * 24,
            z: p.z,
            vx: p.facing * Math.cos(ang) * 530,
            vz: Math.sin(ang) * 195,
            dmg: Math.round(dmg * 0.85),
            color: '#ffe066',
            glyph: '★',
            life: 1.35,
          });
        }
      } else if (wc.id === 'gloves') {
        // Starlight Gloves: METEOR PALM — rapid dash forward + crushing twin-hit shockwave!
        p.x = clamp(p.x + p.facing * 95, ARENA.minX, this.arenaMaxX);
        for (const e of this.enemies) {
          if (e.hp <= 0) continue;
          if (Math.abs(e.x - p.x) <= 170 && Math.abs(e.z - p.z) <= 88) {
            this._damageEnemy(e, Math.round(dmg * 1.08), p.facing, true, true);
            e.state = 'stun';
            e.stateTimer = Math.max(e.stateTimer, 1.3);
          }
        }
      } else if (wc.id === 'staff') {
        // Mana Staff: ASTRAL SUPERNOVA — room-wide astral burst + +35 HP heal!
        const heal = 35;
        p.hp = Math.min(p.maxHp, p.hp + heal);
        this._spawnFloatingText(p.x, p.z - 34, `+${heal} HP`, '#6ad191', false);
        for (const e of this.enemies) {
          if (e.hp <= 0) continue;
          this._damageEnemy(e, Math.round(dmg * 0.95), e.x >= p.x ? 1 : -1, true, true);
          e.chillTimer = Math.max(e.chillTimer, 3.0);
        }
      } else {
        // Sword: Solar Cyclone radial burst
        for (const e of this.enemies) {
          if (e.hp <= 0) continue;
          if (Math.abs(e.x - p.x) <= 195 && Math.abs(e.z - p.z) <= 92) {
            this._damageEnemy(e, dmg, e.x >= p.x ? 1 : -1, true, true);
          }
        }
      }

      this._spawnBurst(p.x, p.z, 18, stDef.color || '#ffd166', 24);
      this._spawnFloatingText(p.x, p.z - 56, stDef.banner || wc.stName, '#ffe27a', true);
      this._triggerCompanionSyncFollowUp('special_tech');
      return true;
    }

    /** Step 7: Dual-Tech Unite Art ([R] key — requires active Synchro Link & 60% ST!) */
    triggerUniteArt() {
      if (this.status !== 'fighting') return false;
      const p = this.player;
      if (!this.synchroActive || p.st < 60 || p.state === 'special') return false;

      p.st -= 60;
      this.stats.uniteArtsUsed += 1;
      this._recordTrialEvent('uniteArt', 1);
      p.state = 'special';
      p.stateTimer = 0.56;
      p.invuln = 0.80;
      this._applyHitstop(0.09);
      this.shake = 13;
      this.specialBannerTimer = 1.4;
      if (this.audio && this.audio.playUniteArt) this.audio.playUniteArt();

      const base = this.heroStats.totalAtk;
      let artName = '★ RABITE METEOR RAIN ★';
      if (this.synchroTarget === 'guest' && this.storyGuest && !this.storyGuest.downed) {
        const g = this.storyGuest;
        if (this.audio && this.audio.playGuestUniteFanfare) this.audio.playGuestUniteFanfare(g.role);
        const ua = g.uniteArt || {
          id: 'guest_harmony',
          name: `${g.name} Finale`,
          banner: `${g.icon} UNITE: ${g.name.toUpperCase()} FINALE! ${g.icon}`,
          color: g.accent || '#ffe066',
          kind: 'burst',
          dmgMult: 2.6,
          healAmt: 18,
          stGain: 12,
          stagger: 26,
        };
        artName = ua.banner;
        this.specialBannerColor = ua.color || g.accent || '#ffe066';
        g.lungeTimer = 0.42;
        g.scaleX = 1.32;
        g.scaleY = 0.78;
        const exDef = this.bondParlorProfile && this.bondParlorProfile.exMap && this.bondParlorProfile.exMap[g.id];
        let dmg = Math.round(base * (ua.dmgMult || 2.6));
        const extraBossStagger = exDef ? 10 : 0;
        if (exDef) {
          artName = `🌟 EX UNITE: ${exDef.name.toUpperCase()}! 🌟`;
          dmg = Math.round(dmg * 1.35);
          this.stats.exUnitesUsed = (this.stats.exUnitesUsed || 0) + 1;
          if (this.bondParlorState) {
            this.bondParlorState.totalExUnites = (this.bondParlorState.totalExUnites || 0) + 1;
          }
          this.guestEncoreBuff = {
            guestId: g.id,
            name: exDef.encoreName || 'Party Encore (+15% ATK)',
            icon: g.icon || '🌟',
            color: ua.color || g.accent || '#ffe066',
            timer: 10.0,
            atkMult: 1.15,
          };
          this.guestUniteVfx.push({
            kind: exDef.vfxKind || 'prism_rays',
            x: g.x,
            z: g.z,
            px: p.x,
            pz: p.z,
            facing: p.facing || 1,
            color: ua.color || g.accent || '#ffe066',
            icon: g.icon || '🌟',
            life: 0.95,
            maxLife: 0.95,
          });
          if (this.guestUniteVfx.length > 4) this.guestUniteVfx.shift();
          this._spawnFloatingText(p.x, p.z - 88, `🌟 ${exDef.encoreName}! (10s)`, ua.color || '#ffe066', true);
        }
        if (ua.healAmt > 0) {
          p.hp = Math.min(p.maxHp, p.hp + ua.healAmt);
          g.hp = Math.min(g.maxHp, g.hp + Math.round(ua.healAmt * 0.8));
          this._spawnFloatingText(p.x, p.z - 38, `+${ua.healAmt} HP`, '#7ef2a6', true);
        }
        if (ua.stGain > 0) {
          p.st = Math.min(100, p.st + ua.stGain);
        }
        for (const e of this.enemies) {
          if (e.hp <= 0) continue;
          this._damageEnemy(e, dmg, e.x >= p.x ? 1 : -1, true, true, {
            breaksGuard: ua.kind === 'stagger_break' || ua.kind === 'broadside_break' || Boolean(exDef),
          });
          if (ua.kind === 'burn_burst') {
            e.burnTimer = 4.0;
            e.burnTick = 0.5;
          } else if (ua.kind === 'stun_guard') {
            e.state = 'stun';
            e.stateTimer = Math.max(e.stateTimer || 0, 2.0);
          }
          if (e.isBoss && (ua.stagger || extraBossStagger)) {
            e.stagger = (e.stagger || 0) + (ua.stagger || 0) + extraBossStagger;
          }
        }
        if (ua.kind === 'gale_volley' || ua.kind === 'broadside_break') {
          for (let i = -1; i <= 1; i++) {
            this.projectiles.push({
              fromPlayer: true,
              piercing: true,
              hitIds: new Set(),
              x: g.x + p.facing * 20,
              z: clamp(g.z + i * 24, this.arenaMinZ, this.arenaMaxZ),
              vx: p.facing * 490,
              vz: 0,
              dmg: Math.round(dmg * 0.45),
              color: ua.color || '#9be0ff',
              glyph: g.icon || '✦',
              life: 1.15,
            });
          }
        }
        this._spawnBurst(g.x, g.z - 16, 26, ua.color || '#ffe066', 28);
        this._spawnFloatingText(g.x, g.z - 60, g.syncBark || ua.name, ua.color || '#ffe066', true);
      } else if (this.synchroTarget === 'p2' && this.player2) {
        artName = '★ TWIN STARLIGHT CROSS ★';
        const dmg = Math.round(base * 2.8);
        p.hp = Math.min(p.maxHp, p.hp + 30);
        this.player2.hp = Math.min(this.player2.maxHp, this.player2.hp + 30);
        for (const e of this.enemies) {
          if (e.hp > 0) this._damageEnemy(e, dmg, e.x >= p.x ? 1 : -1, true, true);
        }
        this._spawnBurst(p.x, p.z, 24, '#9be0ff', 28);
      } else if (this.synchroTarget === 'golem' && this.golem) {
        artName = '★ CLOCKWORK OMEGA CANNON ★';
        const dmg = Math.round(base * 2.5);
        for (let i = -1; i <= 1; i++) {
          this.projectiles.push({
            fromPlayer: true,
            piercing: true,
            hitIds: new Set(),
            x: this.golem.x + p.facing * 24,
            z: clamp(this.golem.z + i * 24, this.arenaMinZ, this.arenaMaxZ),
            vx: p.facing * 540,
            vz: 0,
            dmg: Math.round(dmg * 0.7),
            color: '#48e5e0',
            glyph: '⚡',
            life: 1.3,
          });
        }
        for (const e of this.enemies) {
          if (e.hp > 0) this._damageEnemy(e, Math.round(dmg * 0.65), p.facing, true, true);
        }
        this._spawnBurst(this.golem.x, this.golem.z, 24, '#48e5e0', 26);
      } else if (this.companion.species === 'polter_box') {
        artName = '★ GOLDEN JACKPOT VAULT ★';
        const dmg = Math.round(base * 2.4);
        this.collectedLoot.gold += 40;
        for (const e of this.enemies) {
          if (e.hp > 0) this._damageEnemy(e, dmg, e.x >= p.x ? 1 : -1, true, true);
        }
        this._spawnBurst(p.x, p.z, 24, '#ffd166', 28);
        this._spawnFloatingText(p.x, p.z - 34, '+40g JACKPOT!', '#ffe066', true);
      } else if (this.companion.species === 'land_dragon') {
        artName = '★ CRIMSON WYRM NOVA ★';
        const dmg = Math.round(base * 2.9);
        for (const e of this.enemies) {
          if (e.hp > 0) {
            this._damageEnemy(e, dmg, e.x >= p.x ? 1 : -1, true, true);
            e.burnTimer = 4.0;
            e.burnTick = 0.5;
          }
        }
        this._spawnBurst(p.x, p.z, 24, '#ff6b35', 30);
      } else {
        artName = '★ RABITE METEOR RAIN ★';
        const dmg = Math.round(base * 2.5);
        for (const e of this.enemies) {
          if (e.hp > 0) {
            this._damageEnemy(e, dmg, e.x >= p.x ? 1 : -1, true, true);
            e.state = 'stun';
            e.stateTimer = Math.max(e.stateTimer, 2.0);
          }
        }
        this._spawnBurst(p.x, p.z, 24, '#ffe066', 28);
      }
      this.specialBannerText = artName;
      this._spawnFloatingText(p.x, p.z - 64, artName, '#ffe27a', true);
      return true;
    }

    /** Step 29: Elemental Spirit Call ([C] key — manifests your Weapon's or Land's Mana Spirit!) */
    triggerSpiritSummon() {
      if (this.status !== 'fighting') return false;
      if ((this.spiritSummonCharges || 0) <= 0 || (this.spiritSummonCd || 0) > 0) return false;
      const p = this.player;
      const el =
        (this.heroState && this.heroState.weapon && this.heroState.weapon.infusedElement) ||
        (this.artifact && this.artifact.primaryElement) ||
        'light';
      const meta = Schemas.ELEMENT_META[el] || Schemas.ELEMENT_META.light;
      this.spiritSummonCharges -= 1;
      this.spiritSummonCd = 10.0;
      this.stats.spiritCallsUsed = (this.stats.spiritCallsUsed || 0) + 1;
      this.spiritSummonVisual = {
        element: el,
        name: meta.spirit,
        icon: meta.icon,
        color: meta.color,
        x: p.x,
        z: p.z,
        timer: 1.35,
        maxTimer: 1.35,
      };
      this.hitstop = 0.085;
      this.shake = 11;
      this.zoomPulse = 0.065;
      this.specialBannerTimer = 1.3;
      this.specialBannerText = `✦ SPIRIT CALL: ${meta.icon} ${meta.spirit.toUpperCase()}! ✦`;
      if (this.onRumble) this.onRumble(140, 0.65, 0.55);
      if (this.audio && this.audio.playSpiritCharm) this.audio.playSpiritCharm();
      this._spawnGroundSigil(p.x, p.z, meta.color);
      this._spawnBurst(p.x, p.z, 26, meta.color, 26);

      const spiritCallMult = (this.sanctuaryProfile && this.sanctuaryProfile.spiritCallMult) || 1.0;
      const scaleBonus = Math.round((this.heroStats.totalAtk || 14) * 0.65 * spiritCallMult);
      if (el === 'earth') {
        // Gnome: Quaking crystal pillars + 1.8s Stun + +30 Boss Stagger!
        const dmg = 34 + scaleBonus;
        for (const e of this.enemies) {
          if (e.hp <= 0) continue;
          this._damageEnemy(e, dmg, e.x >= p.x ? 1 : -1, true, true);
          e.state = 'stun';
          e.stateTimer = Math.max(e.stateTimer, 1.8);
          if (e.isBoss && e.maxStagger > 0 && e.breakTimer <= 0 && e.hp > 0) {
            e.stagger = Math.min(e.maxStagger, (e.stagger || 0) + 30);
            if (e.stagger >= e.maxStagger) this._triggerBossBreak(e);
          }
        }
        this._spawnFloatingText(p.x, p.z - 64, '◆ GNOME QUAKE! (STUN + STAGGER)', meta.color, true);
      } else if (el === 'fire') {
        // Salamando: Sweeping ember phoenix wave + Burn (+ Thermal Shatter on chilled foes!)
        const dmg = 40 + scaleBonus;
        for (const e of this.enemies) {
          if (e.hp <= 0) continue;
          const hadChill = e.chillTimer > 0;
          this._damageEnemy(e, dmg + (hadChill ? 28 : 0), e.x >= p.x ? 1 : -1, true, true);
          if (hadChill) e.chillTimer = 0;
          e.burnTimer = 3.2;
          e.burnTick = 0.5;
        }
        this._spawnFloatingText(p.x, p.z - 64, '🔥 SALAMANDO PHOENIX WAVE!', meta.color, true);
      } else if (el === 'water') {
        // Undine: Healing azure tide (+35 HP) + Chill all foes!
        p.hp = Math.min(p.maxHp, p.hp + 35);
        const dmg = 26 + scaleBonus;
        for (const e of this.enemies) {
          if (e.hp <= 0) continue;
          this._damageEnemy(e, dmg, e.x >= p.x ? 1 : -1, true, true);
          e.chillTimer = Math.max(e.chillTimer, 3.8);
        }
        this._spawnFloatingText(p.x, p.z - 64, '💧 UNDINE TIDE! (+35 HP & CHILL)', meta.color, true);
      } else if (el === 'wind') {
        // Sylphid: Gale cyclone Air-Launches foes & restores +35 ST!
        p.st = Math.min(100, p.st + 35);
        const dmg = 28 + scaleBonus;
        for (const e of this.enemies) {
          if (e.hp <= 0) continue;
          this._damageEnemy(e, dmg, e.x >= p.x ? 1 : -1, true, true);
          if (!e.isBoss) e.vy = Math.max(e.vy || 0, 265);
        }
        this._spawnFloatingText(p.x, p.z - 64, '🍃 SYLPHID CYCLONE! (+35 ST & LAUNCH)', meta.color, true);
      } else if (el === 'dark') {
        // Shade: Umbral eclipse blades + +25 HP lifesteal!
        p.hp = Math.min(p.maxHp, p.hp + 25);
        const dmg = 36 + scaleBonus;
        for (const e of this.enemies) {
          if (e.hp <= 0) continue;
          this._damageEnemy(e, dmg, e.x >= p.x ? 1 : -1, true, true);
        }
        this._spawnFloatingText(p.x, p.z - 64, '☾ SHADE ECLIPSE! (+25 HP LEECH)', meta.color, true);
      } else {
        // Lumina: Prism Sunbeam (+50% vs Boss/Dark) + 1.6s Divine Invuln!
        p.invuln = Math.max(p.invuln, 1.6);
        const dmg = 42 + scaleBonus;
        for (const e of this.enemies) {
          if (e.hp <= 0) continue;
          const mult = e.isBoss || e.element === 'dark' ? 1.5 : 1.0;
          this._damageEnemy(e, Math.round(dmg * mult), e.x >= p.x ? 1 : -1, true, true);
        }
        this._spawnFloatingText(p.x, p.z - 64, '☀ LUMINA PRISM! (RADIANT AURA)', meta.color, true);
      }
      return true;
    }

    _getWeaponColor() {
      const el = this.trialTempElement || this.heroState.weapon.infusedElement;
      if (el && Schemas.ELEMENT_META[el]) return Schemas.ELEMENT_META[el].color;
      const wcId = this.heroStats.weaponClass.id;
      if (wcId === 'spear') return '#72efdd';
      if (wcId === 'hammer') return '#f4a261';
      if (wcId === 'bow') return '#ffe066';
      if (wcId === 'gloves') return '#ff9aa2';
      if (wcId === 'staff') return '#c59bff';
      return '#f6d57a';
    }

    // ---- Simulation Tick ----

    update(dt, input) {
      if (this.status !== 'fighting' || this.paused || this.pendingSpireDraft) return;
      const step = Math.min(dt, 0.05);
      this.time += step;
      if (this.waveBannerTimer > 0) this.waveBannerTimer = Math.max(0, this.waveBannerTimer - step);
      if (this.specialBannerTimer > 0) this.specialBannerTimer = Math.max(0, this.specialBannerTimer - step);
      if (this.sparkBannerTimer > 0) this.sparkBannerTimer = Math.max(0, this.sparkBannerTimer - step);
      if (this.roomTransitionTimer > 0) this.roomTransitionTimer = Math.max(0, this.roomTransitionTimer - step);
      if (this.questStartBanner && this.questStartBanner.timer > 0) {
        this.questStartBanner.timer = Math.max(0, this.questStartBanner.timer - step);
        if (this.questStartBanner.timer <= 0) this.questStartBanner = null;
      }
      // Milestone 2: Dominant 8-Spirit Room Vitality (Dryad gentle healing pulse)
      if (this.dominantSpiritId === 'dryad' && this.player.hp < this.player.maxHp) {
        this.dryadRegenTimer = (this.dryadRegenTimer || 3.0) - step;
        if (this.dryadRegenTimer <= 0) {
          this.dryadRegenTimer = 3.0;
          this.player.hp = Math.min(this.player.maxHp, this.player.hp + 2);
        }
      }
      // Forge Material Trait: Dior Wood — Woodland Pulse (+1 HP / 4s)
      const fTraits = this.heroStats && this.heroStats.forgeTraits;
      if (fTraits && fTraits.regenPer4s > 0 && this.player.hp < this.player.maxHp) {
        this.woodRegenTimer = (this.woodRegenTimer || 4.0) - step;
        if (this.woodRegenTimer <= 0) {
          this.woodRegenTimer = 4.0;
          this.player.hp = Math.min(this.player.maxHp, this.player.hp + fTraits.regenPer4s);
        }
      }
      if (this.hitstopFlash > 0) this.hitstopFlash = Math.max(0, this.hitstopFlash - step);
      if (this.crystalPitchTimer > 0) {
        this.crystalPitchTimer = Math.max(0, this.crystalPitchTimer - step);
        if (this.crystalPitchTimer <= 0) this.crystalPitchStep = 0;
      }
      if (this.bossIntro && this.bossIntro.timer > 0) {
        this.bossIntro.timer = Math.max(0, this.bossIntro.timer - step);
        if (this.bossIntro.timer <= 0) this.bossIntro = null;
      }
      if (this.bossPhaseCutIn && this.bossPhaseCutIn.timer > 0) {
        this.bossPhaseCutIn.timer = Math.max(0, this.bossPhaseCutIn.timer - step);
        if (this.bossPhaseCutIn.timer <= 0) this.bossPhaseCutIn = null;
      }
      if (this.slashRibbons && this.slashRibbons.length > 0) {
        for (let i = this.slashRibbons.length - 1; i >= 0; i--) {
          this.slashRibbons[i].life -= step;
          if (this.slashRibbons[i].life <= 0) this.slashRibbons.splice(i, 1);
        }
      }
      if (this.spellVfx && this.spellVfx.length > 0) {
        for (let i = this.spellVfx.length - 1; i >= 0; i--) {
          this.spellVfx[i].life -= step;
          if (this.spellVfx[i].life <= 0) this.spellVfx.splice(i, 1);
        }
      }
      if (this.spellSlotCds) {
        if (this.spellSlotCds[0] > 0) this.spellSlotCds[0] = Math.max(0, this.spellSlotCds[0] - step);
        if (this.spellSlotCds[1] > 0) this.spellSlotCds[1] = Math.max(0, this.spellSlotCds[1] - step);
      }
      if (this.bossSoulCd > 0) this.bossSoulCd = Math.max(0, this.bossSoulCd - step);
      if (this.bossSoulVfx && this.bossSoulVfx.length > 0) {
        for (let i = this.bossSoulVfx.length - 1; i >= 0; i--) {
          this.bossSoulVfx[i].life -= step;
          if (this.bossSoulVfx[i].life <= 0) this.bossSoulVfx.splice(i, 1);
        }
      }
      if (this.armorTraitCd > 0) this.armorTraitCd = Math.max(0, this.armorTraitCd - step);
      if (this.armorVfx && this.armorVfx.length > 0) {
        for (let i = this.armorVfx.length - 1; i >= 0; i--) {
          this.armorVfx[i].life -= step;
          if (this.armorVfx[i].life <= 0) this.armorVfx.splice(i, 1);
        }
      }
      if (this.guestEncoreBuff && this.guestEncoreBuff.timer > 0) {
        this.guestEncoreBuff.timer = Math.max(0, this.guestEncoreBuff.timer - step);
        if (this.guestEncoreBuff.timer <= 0) this.guestEncoreBuff = null;
      }
      if (this.guestUniteVfx && this.guestUniteVfx.length > 0) {
        for (let i = this.guestUniteVfx.length - 1; i >= 0; i--) {
          this.guestUniteVfx[i].life -= step;
          if (this.guestUniteVfx[i].life <= 0) this.guestUniteVfx.splice(i, 1);
        }
      }
      if (this.geoSigilCd > 0) this.geoSigilCd = Math.max(0, this.geoSigilCd - step);
      if (this.geoSigilVfx && this.geoSigilVfx.length > 0) {
        for (let i = this.geoSigilVfx.length - 1; i >= 0; i--) {
          this.geoSigilVfx[i].life -= step;
          if (this.geoSigilVfx[i].life <= 0) this.geoSigilVfx.splice(i, 1);
        }
      }
      if (this.bazaarSignetCd > 0) this.bazaarSignetCd = Math.max(0, this.bazaarSignetCd - step);
      if (this.bazaarSignetVfx && this.bazaarSignetVfx.length > 0) {
        for (let i = this.bazaarSignetVfx.length - 1; i >= 0; i--) {
          this.bazaarSignetVfx[i].life -= step;
          if (this.bazaarSignetVfx[i].life <= 0) this.bazaarSignetVfx.splice(i, 1);
        }
      }
      if (this.crucibleMatch && this.status === 'fighting') {
        const livingBosses = this.enemies.filter((e) => e.isBoss && e.hp > 0);
        if (livingBosses.length >= 2) {
          this.crucibleSynergyCd -= step;
          if (this.crucibleSynergyCd <= 0) {
            this.crucibleSynergyCd = 10.0;
            this._triggerCrucibleDuoSynergy(livingBosses);
          }
        }
      }
      if (this.shake > 0) this.shake = Math.max(0, this.shake - step * 32);
      if (this.zoomPulse > 0) this.zoomPulse = Math.max(0, this.zoomPulse - step * 0.24);
      if (this.petCheerCd > 0) this.petCheerCd = Math.max(0, this.petCheerCd - step);
      if (this.spiritSummonCd > 0) this.spiritSummonCd = Math.max(0, this.spiritSummonCd - step);
      if (this.spiritSummonVisual) {
        this.spiritSummonVisual.timer = Math.max(0, this.spiritSummonVisual.timer - step);
        if (this.spiritSummonVisual.timer <= 0) this.spiritSummonVisual = null;
      }
      if (this.crystalChainTimer > 0) {
        this.crystalChainTimer = Math.max(0, this.crystalChainTimer - step);
        if (this.crystalChainTimer <= 0) this.crystalChainCount = 0;
      }
      if (this.crystalRushTimer > 0) this.crystalRushTimer = Math.max(0, this.crystalRushTimer - step);
      if (this.comboTimer > 0) {
        this.comboTimer = Math.max(0, this.comboTimer - step);
        if (this.comboTimer <= 0) this.comboCount = 0;
      }

      // Step 5 + Story Guest Bond Aura: Ring of Mana & Guest Auto-Regen Passive
      const totalHpRegen = this.heroStats ? ((this.heroStats.hpRegen || 0) + (this.heroStats.guestHpRegen || 0)) : 0;
      if (totalHpRegen > 0 && this.player.hp < this.player.maxHp) {
        this.regenAccum += totalHpRegen * step;
        if (this.regenAccum >= 1) {
          const gain = Math.floor(this.regenAccum);
          this.regenAccum -= gain;
          this.player.hp = Math.min(this.player.maxHp, this.player.hp + gain);
          this._spawnBurst(this.player.x, this.player.z, 18, '#7ef2a6', 3);
        }
      }

      // Step 18: Guardian Stance gentle companion regen (+4 HP every 4s)
      if (this.allyStance === 'guard' && this.player.hp < this.player.maxHp) {
        this.guardHealTimer -= step;
        if (this.guardHealTimer <= 0) {
          this.guardHealTimer = 4.0;
          this.player.hp = Math.min(this.player.maxHp, this.player.hp + 4);
          this._spawnFloatingText(this.player.x, this.player.z - 46, '+4 HP 🛡', '#7ef2a6', false);
        }
      }

      // Step 22: Update Dynamic Adaptive Music Intensity
      if (this.audio && this.audio.setCombatIntensity) {
        const activeBoss = this.getActiveBoss();
        const intense = this.player.overdriveTimer > 0 || this.comboCount >= 12 || (activeBoss && activeBoss.phase >= 2);
        this.audio.setCombatIntensity(intense ? 2 : this.comboCount >= 4 ? 1 : 0);
      }

      // Live Dojo Combo Trial timer, ST refill & Synchro readiness
      if (this.comboTrial) {
        if (!this.comboTrial.completed) {
          this.comboTrial.elapsed = (this.comboTrial.elapsed || 0) + step;
        }
        if (this.comboTrial.celebrationTimer > 0) {
          this.comboTrial.celebrationTimer = Math.max(0, this.comboTrial.celebrationTimer - step);
        }
        if (this.comboTrial.autoRefillSt && this.player.st < 100) {
          this.player.st = Math.min(100, this.player.st + step * 75);
        }
        if (this.comboTrial.trialId === 'core_overdrive_unite') {
          this.synchroActive = true;
        }
      }

      const inp = input || {};
      // Capture discrete presses even during hitstop so impacts never swallow gamepad/keyboard inputs!
      if (inp.spiritCall) this._bufferAction('spiritCall');
      if (inp.spell0) this._bufferAction('spell0');
      if (inp.spell1) this._bufferAction('spell1');
      if (inp.cheer) this._bufferAction('cheer');
      if (inp.overdrive) this._bufferAction('overdrive');
      if (inp.unite) this._bufferAction('unite');
      if (inp.special) this._bufferAction('special');
      if (inp.instrument) this._bufferAction('instrument');
      if (inp.ability0) this._bufferAction('ability0');
      if (inp.ability1) this._bufferAction('ability1');
      if (inp.ability2) this._bufferAction('ability2');
      if (inp.ability3) this._bufferAction('ability3');
      if (inp.backflip) this._bufferAction('backflip');
      if (inp.jump) this._bufferAction('jump');
      if (inp.dash) this._bufferAction('dash');
      if (inp.heavyRelease && this.player.chargeTime >= 0.45) this._bufferAction('heavyCharged');
      else if (inp.heavy) this._bufferAction('heavy');
      if (inp.light) this._bufferAction('light');

      if (this.hitstop > 0) {
        this.hitstop = Math.max(0, this.hitstop - step);
        this._updateParticlesAndText(step * 0.35);
        return;
      }

      // Consume buffered actions in fixed priority order (each press fires at most once)
      if (this._hasBuffered('spiritCall') && this.triggerSpiritSummon()) this._consumeBuffered('spiritCall');
      if (this._hasBuffered('spell0') && this.castSpellSlot(0).ok) this._consumeBuffered('spell0');
      if (this._hasBuffered('spell1') && this.castSpellSlot(1).ok) this._consumeBuffered('spell1');
      if (this._hasBuffered('cheer') && this.triggerPetCheer()) this._consumeBuffered('cheer');
      if (this._hasBuffered('overdrive') && this.triggerOverdrive()) this._consumeBuffered('overdrive');
      if (this._hasBuffered('unite') && this.triggerUniteArt()) this._consumeBuffered('unite');
      if (this._hasBuffered('special') && this.triggerSpecialTechnique()) this._consumeBuffered('special');
      if (this._hasBuffered('instrument') && this.triggerInstrument()) this._consumeBuffered('instrument');
      if (this._hasBuffered('ability0') && this.triggerAbilitySlot(0, inp.moveX || 0, inp.moveZ || 0)) this._consumeBuffered('ability0');
      if (this._hasBuffered('ability1') && this.triggerAbilitySlot(1, inp.moveX || 0, inp.moveZ || 0)) this._consumeBuffered('ability1');
      if (this._hasBuffered('ability2') && this.triggerAbilitySlot(2, inp.moveX || 0, inp.moveZ || 0)) this._consumeBuffered('ability2');
      if (this._hasBuffered('ability3') && this.triggerAbilitySlot(3, inp.moveX || 0, inp.moveZ || 0)) this._consumeBuffered('ability3');
      if (this._hasBuffered('backflip') && this.triggerBackflip()) this._consumeBuffered('backflip');
      if (this._hasBuffered('jump') && this.triggerJump()) this._consumeBuffered('jump');
      if (this._hasBuffered('dash') && this.triggerDash(inp.moveX || 0, inp.moveZ || 0)) this._consumeBuffered('dash');
      if (this._hasBuffered('heavyCharged') && this.triggerHeavyAttack(true)) this._consumeBuffered('heavyCharged');
      else if (this._hasBuffered('heavy') && this.triggerHeavyAttack(false)) this._consumeBuffered('heavy');
      if (this._hasBuffered('light') && this.triggerLightAttack()) this._consumeBuffered('light');
      if (this.manaSpirit && !this.manaSpirit.charmed) {
        this.manaSpirit.bobPhase += step * 4.2;
      }

      this._updatePlayer(step, inp);
      this._updatePlayer2(step, inp.p2 || null);
      this._updateCompanion(step);
      this._updateGolem(step);
      this._updateStoryGuest(step);
      this._updateSynchro();
      this._updateEnemies(step);
      this._updateProjectiles(step);
      this._updateCrystals(step);
      this._updateArenaPickups(step);
      this._updateChestsAndSigils(step);
      this._updateDungeonPuzzlesAndHazards(step);
      this._updateParticlesAndText(step);

      if (this.overworldMode) {
        this._updateOverworldExploration(step, inp);
      }

      const living = this.enemies.filter((e) => e.hp > 0);
      if (living.length === 0) {
        if (this.overworldMode) {
          if (this.overworldHadWild && !this.overworldTrailCleared) {
            this.overworldTrailCleared = true;
            this.collectedLoot.gold += 15;
            this._spawnFloatingText(this.player.x, this.player.z - 54, '✨ TRAIL SKIRMISH CLEARED! +15g', '#ffe066', true);
            this._bankOverworldLoot();
          }
          return;
        }
        if (this.encounter.isEndless) {
          for (const cr of this.crystals) this._collectCrystal(cr);
          this.crystals = [];
          for (const ch of this.treasureChests) this._openTreasureChest(ch);
          const mutGoldMult = (this.dailyMutator && this.dailyMutator.goldMult) || 1.0;
          this.collectedLoot.gold += Math.round(this.endlessFloor * 30 * mutGoldMult);
          if (this.endlessFloor % 3 === 0) {
            const extraCoin = (this.dailyMutator && this.dailyMutator.bossBonusCoins) || 0;
            this.collectedLoot.spiritCoins = (this.collectedLoot.spiritCoins || 0) + 1 + extraCoin;
          }
          const noHeal = Boolean(this.dailyMutator && this.dailyMutator.noFloorHeal && this.endlessFloor % 3 !== 0);
          const healAmt = noHeal ? 0 : Math.round(this.player.maxHp * 0.25);
          if (healAmt > 0) this.player.hp = Math.min(this.player.maxHp, this.player.hp + healAmt);
          if (this.player2) {
            if (healAmt > 0) this.player2.hp = Math.min(this.player2.maxHp, this.player2.hp + Math.round(this.player2.maxHp * 0.25));
            this.player2.reviveTimer = 0;
          }
          this._spawnFloatingText(
            this.player.x,
            this.player.z - 54,
            noHeal ? `FLOOR ${this.endlessFloor} CLEAR! (PURIST)` : `FLOOR ${this.endlessFloor} CLEAR! +${healAmt} HP`,
            '#ffe066',
            true
          );
          if (this.audio && this.audio.playFloorClear) this.audio.playFloorClear();
          if (
            this.endlessFloor % 3 === 0 &&
            DungeonExpeditions &&
            typeof DungeonExpeditions.rollSpireBlessingDraft === 'function'
          ) {
            const choices = (this.dailySeedKey && DailyChallenges && typeof DailyChallenges.rollDailySpireBlessingDraft === 'function')
              ? DailyChallenges.rollDailySpireBlessingDraft(this.dailySeedKey, this.endlessFloor, this.spireBlessings, DungeonExpeditions)
              : DungeonExpeditions.rollSpireBlessingDraft(this.endlessFloor, this.spireBlessings);
            this.pendingSpireDraft = {
              clearedFloor: this.endlessFloor,
              nextFloor: this.endlessFloor + 1,
              choices,
              selectedId: null,
            };
            this.paused = true;
            this.ringMenuOpen = false;
            this.clearActionBuffer();
            if (this.onSpireDraftReady) this.onSpireDraftReady(this.pendingSpireDraft);
          } else {
            this._spawnEndlessFloor(this.endlessFloor + 1);
          }
        } else if (this.dungeonBranch && !this.dungeonBranch.currentRoomId.startsWith('main_')) {
          const roomId = this.dungeonBranch.currentRoomId;
          if (!this.roomCleared) {
            this.roomCleared = true;
            this.dungeonBranch.cleared[roomId] = true;
            if (roomId === 'secret_treasure' && !this.dungeonBranch.secretLooted) {
              this.dungeonBranch.secretLooted = true;
              const rarePool = ['mythril', 'lorimar_iron', 'dragonbone'];
              const pickedMat = rarePool[(this.tileModifiers.totalMana || 0) % rarePool.length];
              this.collectedLoot.forgeMaterials[pickedMat] = (this.collectedLoot.forgeMaterials[pickedMat] || 0) + 1;
              this.collectedLoot.gold += 75;
              this._spawnTreasureChest(480, 355);
              const matMeta = (Schemas.FORGE_MATERIALS && Schemas.FORGE_MATERIALS[pickedMat]) || { name: pickedMat, icon: '💎' };
              this._spawnFloatingText(480, 300, `💎 VAULT CLEARED! +1 ${matMeta.name} & +75g!`, '#ffe066', true);
            } else if (roomId === 'spirit_shrine') {
              this._spawnFloatingText(480, 300, '✦ SHRINE SANCTIFIED! HEAD EAST ▶', '#72efdd', true);
            }
            this._refreshRoomExits();
            if (this.audio && this.audio.playFloorClear) this.audio.playFloorClear();
          } else {
            // Auto-return through branch exit
            if (roomId === 'secret_treasure' && this.player.z >= this.arenaMaxZ - 10 && Math.abs(this.player.x - 480) <= 76) {
              this.enterRoomExit('south');
            } else if (roomId === 'spirit_shrine' && this.player.x >= 835) {
              this.enterRoomExit('east');
            }
          }
        } else if (this.waveIdx + 1 < this.encounter.waves.length) {
          if (this.multiRoom) {
            if (!this.roomCleared) {
              this.roomCleared = true;
              if (this.dungeonBranch) this.dungeonBranch.cleared[this.dungeonBranch.currentRoomId] = true;
              this._refreshRoomExits();
              this._spawnTreasureChest(480, 360);
              this._spawnFloatingText(this.player.x, this.player.z - 62, '✨ ROOM CLEAR! CHOOSE AN EXIT ▶', '#ffe066', true);
              if (this.audio && this.audio.playFloorClear) this.audio.playFloorClear();
            } else {
              if (this.player.x >= 835) {
                this.advanceToNextRoom();
              } else if (this.roomExits.north && this.roomExits.north.unlocked && this.player.z <= this.arenaMinZ + 12 && Math.abs(this.player.x - 480) <= 68) {
                this.enterRoomExit('north');
              } else if (this.roomExits.west && this.roomExits.west.unlocked && this.player.x <= ARENA.minX + 18) {
                this.enterRoomExit('west');
              }
            }
          } else {
            this._spawnTreasureChest(480, 360);
            this._spawnWave(this.waveIdx + 1);
          }
        } else {
          for (const cr of this.crystals) this._collectCrystal(cr);
          this.crystals = [];
          for (const ch of this.treasureChests) this._openTreasureChest(ch);
          if (this.maxCombo >= 4) {
            this.collectedLoot.gold += this.maxCombo * 2;
          }
          this.heroState.hp = Math.max(1, this.player.hp);
          this.status = 'victory';
          if (this.audio) this.audio.playVictory();
        }
      }
    }

    /** Milestone 3: Pressure Plates, Destructible Shortcut Walls & Telegraphed Boss Arena Set-Pieces */
    _checkShortcutWallHit(isHeavy, isSpecial, cx, cz, rangeX, rangeZ) {
      if (!this.shortcutWalls || this.shortcutWalls.length === 0) return;
      for (const wall of this.shortcutWalls) {
        if (wall.broken) continue;
        if (Math.abs(wall.x - cx) <= rangeX + 34 && Math.abs(wall.z - cz) <= rangeZ + 26) {
          const dmg = isHeavy || isSpecial ? 32 : 6;
          wall.hp = Math.max(0, wall.hp - dmg);
          this._spawnBurst(wall.x, wall.z, 18, '#e8cfa6', isHeavy || isSpecial ? 18 : 6);
          if (wall.hp <= 0) {
            wall.broken = true;
            if (this.dungeonBranch) this.dungeonBranch.northUnlocked = true;
            this._addDirectionalShake(9, 0, -0.4);
            if (this.audio && this.audio.playHit) this.audio.playHit(true);
            this._spawnFloatingText(wall.x, wall.z - 42, '💥 SHORTCUT OPENED! ▲ NORTH VAULT!', '#ffe066', true);
            if (this.roomCleared) this._refreshRoomExits();
          } else {
            this._spawnFloatingText(wall.x, wall.z - 34, isHeavy ? `CRACK! (${wall.hp} HP)` : 'Use Heavy / Special!', '#e8cfa6', false);
          }
        }
      }
    }

    _updateDungeonPuzzlesAndHazards(dt) {
      const p = this.player;
      // 1. Pressure Plates (stepped on by Hero, Companion, or Golem)
      for (const pl of this.pressurePlates || []) {
        if (pl.pressed) continue;
        const movers = [p, this.companion, this.golem].filter(Boolean);
        const stepped = movers.some((m) => Math.hypot(m.x - pl.x, (m.z - pl.z) * 1.2) <= (pl.radius || 30) + 12);
        if (stepped) {
          pl.pressed = true;
          if (this.dungeonBranch && pl.unlocks === 'west') this.dungeonBranch.westUnlocked = true;
          this._spawnGroundSigil(pl.x, pl.z, '#72efdd');
          this._spawnBurst(pl.x, pl.z, 14, '#72efdd', 18);
          if (this.audio && this.audio.playSpiritCharm) this.audio.playSpiritCharm();
          this._spawnFloatingText(pl.x, pl.z - 46, '✦ RUNE PLATE! ◀ WEST SHRINE UNSEALED!', '#72efdd', true);
          if (this.roomCleared) this._refreshRoomExits();
        }
      }

      // 2. Telegraphed Boss Arena Set-Pieces
      const keptHazards = [];
      for (const hz of this.arenaHazards || []) {
        if (hz.telegraphTimer > 0) {
          hz.telegraphTimer -= dt;
          if (hz.telegraphTimer <= 0) {
            hz.activeTimer = 0.42;
            hz.didHit = false;
            this._addDirectionalShake(8, 0, 0.3);
            if (this.audio && this.audio.playHit) this.audio.playHit(true);
            if (hz.pattern === 'cross_pillars' && Array.isArray(hz.pillars)) {
              for (const pil of hz.pillars) {
                this._spawnGroundSigil(pil.x, pil.z, hz.color);
                this._spawnBurst(pil.x, pil.z, 24, hz.color, 16);
              }
            } else {
              this._spawnBurst(480, hz.z || 360, 22, hz.color, 22);
            }
          }
          keptHazards.push(hz);
        } else {
          hz.activeTimer -= dt;
          if (!hz.didHit) {
            let hitHero = false;
            if (hz.pattern === 'cross_pillars' && Array.isArray(hz.pillars)) {
              hitHero = hz.pillars.some((pil) => Math.hypot(p.x - pil.x, (p.z - pil.z) * 1.35) <= (pil.r || 54));
            } else {
              hitHero = Math.abs(p.z - (hz.z || 360)) <= (hz.halfZ || 34) && (p.y || 0) < 28;
            }
            if (hitHero) {
              hz.didHit = true;
              this._hitPlayer(hz.dmg, null, hz.element);
            }
          }
          if (hz.activeTimer > 0) keptHazards.push(hz);
        }
      }
      this.arenaHazards = keptHazards;
    }

    _updateChestsAndSigils(dt) {
      const p = this.player;
      for (const ch of this.treasureChests) {
        if ((ch.openAnim || 0) > 0) ch.openAnim = Math.max(0, ch.openAnim - dt);
        if (ch.y > 0 || ch.vy > 0) {
          ch.y += ch.vy * dt;
          ch.vy -= 540 * dt;
          if (ch.y <= 0) { ch.y = 0; ch.vy = Math.abs(ch.vy) > 60 ? Math.abs(ch.vy) * 0.35 : 0; }
        }
        if (!ch.opened) {
          if (Math.hypot(p.x - ch.x, p.z - ch.z) <= 50) {
            this._openTreasureChest(ch);
          }
        } else {
          ch.fade = Math.max(0, ch.fade - dt * 1.4);
        }
      }
      this.treasureChests = this.treasureChests.filter((ch) => ch.fade > 0.02);
      this.groundSigils = this.groundSigils.filter((sg) => {
        sg.life -= dt;
        return sg.life > 0;
      });

      // Step 21: Interactive Elemental Mana Well (blooms every ~16s; stand inside 1.1s to absorb!)
      if (!this.encounter.isDojo) {
        if (!this.manaWell) {
          this.manaWellCd -= dt;
          if (this.manaWellCd <= 0) {
            const domEl = this.tileModifiers.dominantElement || 'light';
            const em = Schemas.ELEMENT_META[domEl] || Schemas.ELEMENT_META.light;
            this.manaWell = {
              x: 240 + Math.random() * 480,
              z: 305 + Math.random() * 115,
              color: em.color,
              icon: em.icon,
              label: em.label,
              charge: 0,
              life: 11.0,
            };
          }
        } else {
          const w = this.manaWell;
          w.life -= dt;
          if (Math.hypot(p.x - w.x, (p.z - w.z) * 1.4) <= 52) {
            w.charge = Math.min(1.1, w.charge + dt);
            if (w.charge >= 1.1) {
              p.hp = Math.min(p.maxHp, p.hp + 15);
              p.st = Math.min(100, p.st + 30);
              this._spawnGroundSigil(w.x, w.z, w.color);
              this._spawnBurst(w.x, w.z, 22, w.color, 20);
              this._spawnFloatingText(w.x, w.z - 48, `${w.icon} MANA WELL! +30 ST & +15 HP`, w.color, true);
              if (this.audio && this.audio.playSpiritCharm) this.audio.playSpiritCharm();
              this.manaWell = null;
              this.manaWellCd = 16.0;
            }
          } else {
            w.charge = Math.max(0, w.charge - dt * 0.4);
          }
          if (this.manaWell && w.life <= 0) {
            this.manaWell = null;
            this.manaWellCd = 14.0;
          }
        }
      }

      // Step 22: Boss Phase II/III Telegraphed Arcane Meteor Strikes
      const boss = this.getActiveBoss();
      if (boss && boss.phase >= 2 && boss.breakTimer <= 0) {
        this.meteorCd -= dt;
        if (this.meteorCd <= 0) {
          this.meteorCd = boss.phase >= 3 ? 3.4 : 4.5;
          this.meteorStrikes.push({
            x: clamp(p.x + (Math.random() - 0.5) * 32, ARENA.minX + 30, this.arenaMaxX - 30),
            z: clamp(p.z, this.arenaMinZ + 10, this.arenaMaxZ - 10),
            radius: 54,
            timer: 1.15,
            maxTimer: 1.15,
            dmg: Math.round(boss.atk * 1.05),
            color: boss.isSuperboss ? '#8d7bff' : boss.isFinale ? '#ffe066' : '#ff4d6d',
          });
        }
      }
      const nextMeteors = [];
      for (const mt of this.meteorStrikes) {
        mt.timer -= dt;
        if (mt.timer <= 0) {
          this.shake = Math.max(this.shake, 7);
          this._spawnGroundSigil(mt.x, mt.z, mt.color);
          this._spawnBurst(mt.x, mt.z, 24, mt.color, 18);
          if (Math.hypot(p.x - mt.x, (p.z - mt.z) * 1.45) <= mt.radius) {
            this._hitPlayer(mt.dmg, null);
          }
        } else {
          nextMeteors.push(mt);
        }
      }
      this.meteorStrikes = nextMeteors;
    }

    _updatePlayer(dt, inp) {
      const p = this.player;
      p.dashCd = Math.max(0, p.dashCd - dt);
      p.backflipCd = Math.max(0, (p.backflipCd || 0) - dt);
      p.jumpCd = Math.max(0, (p.jumpCd || 0) - dt);
      p.rollCd = Math.max(0, (p.rollCd || 0) - dt);
      p.grappleCd = Math.max(0, (p.grappleCd || 0) - dt);
      p.counterCd = Math.max(0, (p.counterCd || 0) - dt);
      p.spinCd = Math.max(0, (p.spinCd || 0) - dt);
      p.instCd = Math.max(0, p.instCd - dt);
      // Vertical Jump & Backflip arc gravity
      if ((p.y || 0) > 0 || (p.vy || 0) > 0) {
        const grav = (Schemas.EQUIPABLE_ABILITIES && Schemas.EQUIPABLE_ABILITIES.jump && Schemas.EQUIPABLE_ABILITIES.jump.gravity) || 940;
        p.y = (p.y || 0) + (p.vy || 0) * dt;
        p.vy = (p.vy || 0) - grav * dt;
        if (p.y <= 0) {
          p.y = 0;
          p.vy = 0;
          p.airJumpsUsed = 0;
          p.landSquash = 0.18;
          this._spawnBurst(p.x, p.z + 2, 2, '#e6d5b8', 5);
        }
      }
      if ((p.landSquash || 0) > 0) p.landSquash = Math.max(0, p.landSquash - dt);
      if ((p.stepDustCd || 0) > 0) p.stepDustCd = Math.max(0, p.stepDustCd - dt);
      if ((p.turnSquash || 0) > 0) p.turnSquash = Math.max(0, p.turnSquash - dt);
      if ((p.parryFlashTimer || 0) > 0) p.parryFlashTimer = Math.max(0, p.parryFlashTimer - dt);
      if ((p.guardImpactTimer || 0) > 0) p.guardImpactTimer = Math.max(0, p.guardImpactTimer - dt);
      if ((p.hitRecoil || 0) > 0) p.hitRecoil = Math.max(0, p.hitRecoil - dt * 5.0);
      if ((p.jumpRingTimer || 0) > 0) p.jumpRingTimer = Math.max(0, p.jumpRingTimer - dt);
      // Living Elemental Weapon-Hand Stream Motes when Hero has an infused blade!
      const heroElInf = this.heroState && this.heroState.weapon && this.heroState.weapon.infusedElement;
      if (heroElInf && Schemas.ELEMENT_META && Schemas.ELEMENT_META[heroElInf]) {
        p.bladeMoteCd = (p.bladeMoteCd || 0) - dt;
        if (p.bladeMoteCd <= 0) {
          p.bladeMoteCd = (p.state === 'attack' || p.state === 'heavy' || p.state === 'dash') ? 0.08 : 0.24;
          this.particles.push({
            x: p.x + (p.facing || 1) * 18 + (Math.random() - 0.5) * 10,
            z: p.z,
            y: (p.y || 0) + 34 + (Math.random() - 0.5) * 12,
            vx: -(p.facing || 1) * (16 + Math.random() * 18),
            vy: 18 + Math.random() * 20,
            life: 0.30, maxLife: 0.30,
            color: Schemas.ELEMENT_META[heroElInf].color || '#ffe066',
            size: 2.8,
          });
        }
      }
      // Record real world-space multi-point weapon blade-tip trail during attacks, spins & dash-strikes!
      if (!Array.isArray(p.bladeTrail)) p.bladeTrail = [];
      for (const bt of p.bladeTrail) bt.life -= dt;
      p.bladeTrail = p.bladeTrail.filter((bt) => bt.life > 0);
      if ((p.state === 'attack' || p.state === 'heavy' || p.state === 'special' || p.state === 'spin') && p.slashVisual) {
        const sv = p.slashVisual;
        const wcId = (this.heroState && this.heroState.weapon && this.heroState.weapon.classId) || 'sword';
        const prog = sv.maxTimer > 0 ? Math.max(0, Math.min(1, 1 - sv.timer / sv.maxTimer)) : 0.5;
        const f = p.facing || 1;
        const ang = p.comboStep === 2
          ? (0.95 - prog * 2.15)
          : (p.comboStep === 3 || p.state === 'spin')
            ? (-Math.PI + prog * Math.PI * 2.2)
            : (-1.35 + prog * 2.35);
        const reach = wcId === 'spear' ? 78 : wcId === 'hammer' ? 68 : p.state === 'heavy' ? 66 : p.comboStep === 3 ? 68 : 54;
        const tipX = wcId === 'spear' || wcId === 'bow'
          ? p.x + f * (24 + prog * reach)
          : p.x + f * (12 + Math.cos(ang) * reach);
        const tipY = wcId === 'spear' || wcId === 'bow'
          ? p.z - (p.y || 0) - 46
          : p.z - (p.y || 0) - 46 + Math.sin(ang) * (reach * 0.72);
        const baseX = wcId === 'spear' || wcId === 'bow'
          ? p.x + f * (10 + prog * 18)
          : p.x + f * (10 + Math.cos(ang) * 18);
        const baseY = wcId === 'spear' || wcId === 'bow'
          ? p.z - (p.y || 0) - 46
          : p.z - (p.y || 0) - 46 + Math.sin(ang) * 14;
        p.bladeTrail.push({ tipX, tipY, baseX, baseY, wcId, color: sv.color || '#ffe066', life: 0.16, maxLife: 0.16 });
        if (p.bladeTrail.length > 10) p.bladeTrail.shift();
      }
      // Track ally turn-squash, smooth attack poseBlend & 4-node Verlet ribbon for Story Guest!
      for (const ally of [this.companion, this.golem, this.storyGuest, this.player2]) {
        if (!ally) continue;
        if ((ally.turnSquash || 0) > 0) ally.turnSquash = Math.max(0, ally.turnSquash - dt);
        if (ally.prevFacing !== undefined && ally.facing !== ally.prevFacing) {
          ally.turnSquash = 0.10;
        }
        ally.prevFacing = ally.facing;
        const allyAttacking = Boolean(
          (ally.lungeTimer || 0) > 0 ||
          (ally.punchAnim || 0) > 0 ||
          ally.slashVisual ||
          ally.state === 'attack' ||
          ally.state === 'heavy'
        );
        const allyTarget = allyAttacking ? 1.0 : 0.0;
        const allyRate = allyAttacking ? 22 : 10;
        ally.poseBlend = (ally.poseBlend || 0) + (allyTarget - (ally.poseBlend || 0)) * Math.min(1, dt * allyRate);
      }
      if (this.companion && this.companion.species === 'starlight_kirin' && !this.companion.downed) {
        const c = this.companion;
        const cAx = c.x - (c.facing || 1) * 10;
        const cAy = c.z - (c.y || 0) - 34;
        if (!Array.isArray(c.ribbonNodes) || c.ribbonNodes.length !== 4) {
          c.ribbonNodes = Array.from({ length: 4 }, (_, si) => ({ x: cAx - (c.facing || 1) * si * 7, y: cAy + si * 3 }));
        } else {
          c.ribbonNodes[0].x = cAx;
          c.ribbonNodes[0].y = cAy;
          const kWind = -(c.facing || 1) * ((c.lungeTimer || 0) > 0 ? 14 : 7.5);
          const kRate = Math.min(1, dt * 20);
          for (let si = 1; si < c.ribbonNodes.length; si++) {
            const prev = c.ribbonNodes[si - 1];
            const cur = c.ribbonNodes[si];
            const fl = Math.sin(this.time * 12 - si * 1.1) * 2.5;
            cur.x += (prev.x + kWind - cur.x) * kRate;
            cur.y += (prev.y + 2.2 + fl - cur.y) * kRate;
          }
        }
      }
      if (this.storyGuest && !this.storyGuest.downed) {
        const g = this.storyGuest;
        const gAnchorX = g.x - (g.facing || 1) * 9;
        const gAnchorY = g.z - (g.y || 0) - 44;
        if (!Array.isArray(g.ribbonNodes) || g.ribbonNodes.length !== 4) {
          g.ribbonNodes = Array.from({ length: 4 }, (_, si) => ({ x: gAnchorX - (g.facing || 1) * si * 7, y: gAnchorY + si * 4 }));
        } else {
          g.ribbonNodes[0].x = gAnchorX;
          g.ribbonNodes[0].y = gAnchorY;
          const gWind = -(g.facing || 1) * ((g.lungeTimer || 0) > 0 ? 12 : 6.5);
          const gRate = Math.min(1, dt * 18);
          for (let si = 1; si < g.ribbonNodes.length; si++) {
            const prev = g.ribbonNodes[si - 1];
            const cur = g.ribbonNodes[si];
            const fl = Math.sin(this.time * 10 - si * 1.1) * 2.4;
            cur.x += (prev.x + gWind - cur.x) * gRate;
            cur.y += (prev.y + 3.4 + fl - cur.y) * gRate;
          }
        }
      }
      // Track live velocity, facing turn-squash & 5-node Verlet cloth physics for Hero's flowing scarf!
      const safeDt = Math.max(0.001, dt);
      p.velX = (p.x - (p.prevX !== undefined ? p.prevX : p.x)) / safeDt;
      p.velZ = (p.z - (p.prevZ !== undefined ? p.prevZ : p.z)) / safeDt;
      p.velLean = (p.velLean || 0) + (clamp(p.velX * 0.016, -6, 6) - (p.velLean || 0)) * Math.min(1, dt * 11);
      p.prevX = p.x;
      p.prevZ = p.z;
      if (p.prevFacing !== undefined && p.facing !== p.prevFacing) {
        p.turnSquash = 0.095;
      }
      p.prevFacing = p.facing;
      const moveTarget = p.state === 'move' || p.state === 'dash' ? 1 : 0;
      p.moveBlend = (p.moveBlend || 0) + (moveTarget - (p.moveBlend || 0)) * Math.min(1, dt * 12);
      p.idleDuration = (p.state === 'idle' && (p.y || 0) <= 2) ? (p.idleDuration || 0) + dt : 0;
      // Combat-Alert proximity tension (0..1) + elastic attack follow-through settle!
      const nearEnemy = (this.enemies || []).some((e) => e.hp > 0 && !e.isDummy && Math.hypot(e.x - p.x, e.z - p.z) <= 215);
      p.combatAlert = (p.combatAlert || 0) + ((nearEnemy ? 1 : 0) - (p.combatAlert || 0)) * Math.min(1, dt * 6);
      if (p.state === 'attack' || p.state === 'heavy' || p.state === 'spin') {
        p.attackFollowThrough = Math.max(p.attackFollowThrough || 0, p.state === 'heavy' ? 1.0 : 0.65);
      } else if ((p.attackFollowThrough || 0) > 0) {
        p.attackFollowThrough = Math.max(0, p.attackFollowThrough - dt * 4.5);
      }
      if (!Array.isArray(p.scarfNodes) || p.scarfNodes.length !== 5) {
        p.scarfNodes = Array.from({ length: 5 }, (_, si) => ({
          x: p.x - (p.facing || 1) * (10 + si * 9),
          y: p.z - (p.y || 0) - 54 + si * 4,
        }));
      } else {
        const anchorX = p.x - (p.facing || 1) * 8;
        const anchorY = p.z - (p.y || 0) - 56;
        p.scarfNodes[0].x = anchorX;
        p.scarfNodes[0].y = anchorY;
        const windBase = -(p.facing || 1) * (p.state === 'dash' ? 15 : p.state === 'move' ? 11 : 6.5);
        const followRate = Math.min(1, dt * 20);
        for (let si = 1; si < p.scarfNodes.length; si++) {
          const prev = p.scarfNodes[si - 1];
          const cur = p.scarfNodes[si];
          const flutter = Math.sin(this.time * (p.state === 'move' || p.state === 'dash' ? 15 : 5.2) - si * 0.95) * (p.state === 'dash' ? 4.2 : 2.6);
          const targetX = prev.x + windBase - clamp(p.velX * 0.014, -8, 8);
          const targetY = prev.y + 3.4 + flutter + clamp((p.vy || 0) * 0.012, -5, 5);
          cur.x += (targetX - cur.x) * followRate;
          cur.y += (targetY - cur.y) * followRate;
          // Enforce clean segment distance constraint so scarf never kinks or stretches
          const dx = cur.x - prev.x;
          const dy = cur.y - prev.y;
          const dist = Math.hypot(dx, dy) || 1;
          const maxLen = p.state === 'dash' ? 13.5 : 10.5;
          if (dist > maxLen) {
            cur.x = prev.x + (dx / dist) * maxLen;
            cur.y = prev.y + (dy / dist) * maxLen;
          }
        }
      }
      // Secondary shorter harmonic scarf tail (authentic Legend of Mana twin-ribbon scarf!)
      if (!Array.isArray(p.scarfNodes2) || p.scarfNodes2.length !== 4) {
        p.scarfNodes2 = Array.from({ length: 4 }, (_, si) => ({
          x: p.x - (p.facing || 1) * (10 + si * 7),
          y: p.z - (p.y || 0) - 51 + si * 5,
        }));
      } else {
        p.scarfNodes2[0].x = p.x - (p.facing || 1) * 7;
        p.scarfNodes2[0].y = p.z - (p.y || 0) - 53;
        const wind2 = -(p.facing || 1) * (p.state === 'dash' ? 12 : p.state === 'move' ? 8.5 : 4.8);
        const rate2 = Math.min(1, dt * 18);
        for (let si = 1; si < p.scarfNodes2.length; si++) {
          const prev = p.scarfNodes2[si - 1];
          const cur = p.scarfNodes2[si];
          const fl2 = Math.sin(this.time * (p.state === 'move' || p.state === 'dash' ? 14 : 4.8) + 1.4 - si * 1.1) * (p.state === 'dash' ? 3.8 : 2.3);
          cur.x += (prev.x + wind2 - clamp(p.velX * 0.012, -7, 7) - cur.x) * rate2;
          cur.y += (prev.y + 4.8 + fl2 - cur.y) * rate2;
          const dx = cur.x - prev.x;
          const dy = cur.y - prev.y;
          const dist = Math.hypot(dx, dy) || 1;
          const maxLen2 = p.state === 'dash' ? 11.5 : 9.0;
          if (dist > maxLen2) {
            cur.x = prev.x + (dx / dist) * maxLen2;
            cur.y = prev.y + (dy / dist) * maxLen2;
          }
        }
      }
      // Leave subtle fading 2.5D footprints when Hero strides across the stage!
      if (p.state === 'move' && (p.y || 0) <= 2 && p.stepDustCd <= 0.01) {
        if (!Array.isArray(this.footprints)) this.footprints = [];
        const pEl = (this.artifact && this.artifact.primaryElement) || 'earth';
        this.footprints.push({
          x: p.x, z: p.z + 4, facing: p.facing || 1,
          kind: pEl === 'water' ? 'water_ripple' : pEl === 'fire' ? 'fire_scorch' : 'boot',
          color: pEl === 'water' ? '#72efdd' : pEl === 'fire' ? '#ff922b' : 'rgba(42, 26, 16, 0.34)',
          life: 1.6, maxLife: 1.6,
        });
        if (this.footprints.length > 48) this.footprints.shift();
      }
      p.invuln = Math.max(0, p.invuln - dt);
      p.shadowstepCritTimer = Math.max(0, (p.shadowstepCritTimer || 0) - dt);
      if (this.jumiProcFlashTimer > 0) this.jumiProcFlashTimer = Math.max(0, this.jumiProcFlashTimer - dt);
      if (this.jumiProcCooldowns) {
        for (const k of Object.keys(this.jumiProcCooldowns)) {
          if (this.jumiProcCooldowns[k] > 0) this.jumiProcCooldowns[k] = Math.max(0, this.jumiProcCooldowns[k] - dt);
        }
      }
      if (p.overdriveTimer > 0) {
        p.overdriveTimer = Math.max(0, p.overdriveTimer - dt);
        if (Math.random() < dt * 14) {
          p.afterimages.push({ x: p.x, z: p.z, facing: p.facing, alpha: 0.42, prism: true });
        }
      }
      if (p.overdriveCd > 0) p.overdriveCd = Math.max(0, p.overdriveCd - dt);
      if (this.elixirBuff && this.elixirBuff.timer > 0) {
        this.elixirBuff.timer = Math.max(0, this.elixirBuff.timer - dt);
        if (this.elixirBuff.timer <= 0) this.elixirBuff = null;
      }
      if (this.sandboxOptions && this.sandboxOptions.infiniteSt) {
        p.st = 100;
      }
      // Step 26: Classic Secret/Legend of Mana Hold-to-Charge Heavy Power Meter!
      if (inp.heavyHold && p.state !== 'special' && p.state !== 'hurt') {
        p.chargeTime = Math.min(0.60, (p.chargeTime || 0) + dt);
        if (p.chargeTime >= 0.45 && !p.chargeFlashPlayed) {
          p.chargeFlashPlayed = true;
          this._spawnBurst(p.x, p.z, 18, '#ffe066', 12);
          if (this.audio && this.audio.playCard) this.audio.playCard();
        }
      } else if (!inp.heavyHold) {
        p.chargeTime = 0;
        p.chargeFlashPlayed = false;
      }
      p.comboWindow = Math.max(0, p.comboWindow - dt);
      if (p.slashVisual) {
        p.slashVisual.timer -= dt;
        if (p.slashVisual.timer <= 0) p.slashVisual = null;
      }
      p.afterimages = p.afterimages.filter((a) => {
        a.alpha -= dt * 3.8;
        return a.alpha > 0;
      });

      if (p.state === 'roll') {
        p.stateTimer -= dt;
        p.x = clamp(p.x + (p.rollVx || 0) * dt, ARENA.minX, this.arenaMaxX);
        p.z = clamp(p.z + (p.rollVz || 0) * dt, this.arenaMinZ, this.arenaMaxZ);
        p.afterimages.push({ x: p.x, z: p.z, facing: p.facing, alpha: 0.36 });
        if (p.stateTimer <= 0) p.state = 'idle';
        return;
      }

      if (p.state === 'counter_stance') {
        p.counterStanceTimer = Math.max(0, (p.counterStanceTimer || 0) - dt);
        p.stateTimer = p.counterStanceTimer;
        if (p.counterStanceTimer <= 0) p.state = 'idle';
        return;
      }

      if (p.state === 'spin') {
        p.stateTimer -= dt;
        p.animPhase += dt * 22;
        if (p.stateTimer <= 0) { p.state = 'idle'; p.attackPhase = 'none'; }
        return;
      }

      if (p.state === 'backflip') {
        p.stateTimer -= dt;
        p.x = clamp(p.x + (p.backflipVx || 0) * dt, ARENA.minX, this.arenaMaxX);
        p.afterimages.push({ x: p.x, z: p.z, facing: p.facing, alpha: 0.40, prism: true });
        if (p.stateTimer <= 0) p.state = 'idle';
        return;
      }

      if (p.state === 'dash') {
        p.stateTimer -= dt;
        p.x = clamp(p.x + p.dashVx * dt, ARENA.minX, this.arenaMaxX);
        p.z = clamp(p.z + p.dashVz * dt, this.arenaMinZ, this.arenaMaxZ);
        p.afterimages.push({ x: p.x, z: p.z, facing: p.facing, alpha: 0.45 });
        if (p.stateTimer <= 0) p.state = 'idle';
        return;
      }

      if (p.state === 'attack' || p.state === 'heavy') {
        p.stateTimer -= dt;
        p.attackElapsed = (p.attackElapsed || 0) + dt;
        const spec = p.attackSpec || { startup: 0.02, active: 0.12, recovery: 0.08 };
        const nextPhase = CombatTuning.getAttackPhase(p.attackElapsed, spec);
        if (nextPhase === 'startup') {
          p.attackPhase = 'startup';
        } else if (nextPhase === 'active') {
          const enteringActive = p.attackPhase !== 'active';
          p.attackPhase = 'active';
          if (p.state === 'heavy' && enteringActive && !p.didHeavyLunge) {
            p.didHeavyLunge = true;
            const wc = this.heroStats.weaponClass;
            const lungeAmt = wc.ranged
              ? (p.isDashStrike ? 20 : 6)
              : p.isChargedStrike
                ? TUNING.heavyAttack.lungeDist + 14
                : p.isDashStrike
                  ? TUNING.heavyAttack.lungeDist + 20
                  : TUNING.heavyAttack.lungeDist;
            p.x = clamp(p.x + p.facing * lungeAmt, ARENA.minX, this.arenaMaxX);
            if (!wc.ranged) {
              p.slashVisual = {
                kind: 'heavy',
                weaponClass: wc.id,
                step: 3,
                timer: Math.max(0.14, p.stateTimer),
                maxTimer: Math.max(0.14, p.stateTimer),
                range: p.isChargedStrike ? wc.heavyRange + 45 : wc.heavyRange,
                color: p.isChargedStrike ? '#ffe066' : this._getWeaponColor(),
              };
              if (this.audio) this.audio.playSlash(true);
            }
          }
          this._checkPlayerMeleeHitbox(p.state === 'heavy');
        } else {
          p.attackPhase = 'recovery';
        }
        if (p.stateTimer <= 0) {
          p.state = 'idle';
          p.attackPhase = 'none';
          p.attackSpec = null;
        }
        return;
      }

      if (p.state === 'special' || p.state === 'hurt') {
        p.stateTimer -= dt;
        if (p.stateTimer <= 0) {
          p.state = 'idle';
          p.attackPhase = 'none';
        }
        return;
      }

      if (inp.guard) {
        p.state = 'guard';
        p.guardTime += dt;
        if (!p.guardSessionCounted) {
          p.guardSessionCounted = true;
          this.recordAbilityUse('guard');
        }
        return;
      } else {
        p.guardTime = 0;
        p.guardSessionCounted = false;
      }

      const mx = inp.moveX || 0;
      const mz = inp.moveZ || 0;
      if (mx !== 0 || mz !== 0) {
        const len = Math.hypot(mx, mz);
        const windWeather = this.weather.id === 'wind' ? 1.08 : 1.0;
        const jinnBoost = this.dominantSpiritId === 'jinn' ? 1.08 : 1.0;
        const odSpd = (p.overdriveTimer > 0 ? 1.32 : 1.0) * (this.elixirBuff && this.elixirBuff.timer > 0 ? (this.elixirBuff.speedMult || 1.0) : 1.0);
        const rushSpd = this.crystalRushTimer > 0 ? 1.22 : 1.0;
        const speedX = (this.overworldMode ? 340 : 218) * this.heroStats.speedMult * windWeather * jinnBoost * odSpd * rushSpd;
        const speedZ = (this.overworldMode ? 270 : 144) * this.heroStats.speedMult * windWeather * jinnBoost * odSpd * rushSpd;
        p.x = clamp(p.x + (mx / len) * speedX * dt, ARENA.minX, this.arenaMaxX);
        p.z = clamp(p.z + (mz / len) * speedZ * dt, this.arenaMinZ, this.arenaMaxZ);
        if (mx !== 0) {
          const nextFacing = mx > 0 ? 1 : -1;
          if (nextFacing !== p.facing) p.turnSquash = 0.095;
          p.facing = nextFacing;
          p.prevFacing = nextFacing;
        }
        p.state = 'move';
        p.animPhase += dt * 11.5;
        if ((p.y || 0) <= 2 && (p.stepDustCd || 0) <= 0) {
          p.stepDustCd = 0.24;
          this.particles.push({
            x: p.x - p.facing * 8,
            z: p.z + 3,
            y: 2,
            vx: -p.facing * (16 + Math.random() * 14),
            vy: 14 + Math.random() * 12,
            life: 0.26,
            maxLife: 0.26,
            color: '#e8d8be',
            size: 2.6 + Math.random() * 1.4,
          });
        }
      } else {
        p.state = 'idle';
        p.animPhase += dt * 3.2;
      }
    }

    _checkPlayerMeleeHitbox(isHeavy) {
      const p = this.player;
      const wc = this.heroStats.weaponClass;
      if (wc.ranged) return; // Bow & Staff deal damage via their launched projectiles!
      const range = isHeavy ? wc.heavyRange : p.comboStep === 3 ? wc.lightRange + 16 : wc.lightRange;
      const base = this.heroStats.totalAtk;
      const synch = this.synchroActive ? this.getSynchroBonus().atkMult : 1.0;
      const isFinisher = !isHeavy && p.comboStep === 3;
      const dashMult = p.isDashStrike ? 1.25 : 1.0;
      const chargeMult = isHeavy && p.isChargedStrike ? 1.38 : 1.0;
      const mult = (isHeavy ? 1.55 : isFinisher ? 1.35 : 1.0) * synch * dashMult * chargeMult;
      const dmg = Math.round(base * mult);
      const effRange = (isFinisher || p.isDashStrike ? range + 28 : range) + (isHeavy && p.isChargedStrike ? 45 : 0);

      for (const prop of this.arenaProps || []) {
        if (!prop.intact) continue;
        const dx = (prop.x - p.x) * p.facing;
        const dz = Math.abs(prop.z - p.z);
        if (dx >= -18 && dx <= effRange + 14 && dz <= ARENA.depthHitTol + 10) {
          this._smashProp(prop);
        }
      }
      this._checkShortcutWallHit(isHeavy, false, p.x + p.facing * (effRange * 0.5), p.z, effRange * 0.7, ARENA.depthHitTol + 14);

      for (const e of this.enemies) {
        if (e.hp <= 0 || p.hitIds.has(e.id)) continue;
        if (CombatTuning.checkMeleeHitbox(p, e, effRange, ARENA.depthHitTol)) {
          p.hitIds.add(e.id);
          if (isFinisher || p.isDashStrike) {
            this._spawnBurst(e.x, e.z, 22, this._getWeaponColor(), 12);
          }
          this._damageEnemy(e, dmg, p.facing, isHeavy || isFinisher || p.isDashStrike, false, { attackerX: p.x, breaksGuard: isHeavy, isFinisher, isDashStrike: Boolean(p.isDashStrike) });
        }
      }
    }

    _damageEnemy(e, dmg, dir, isHeavy, isSpecial, extraOpts) {
      const opts = extraOpts || {};
      if (this.guestEncoreBuff && this.guestEncoreBuff.timer > 0 && this.guestEncoreBuff.atkMult) {
        dmg = Math.round(dmg * this.guestEncoreBuff.atkMult);
      }
      if (this.greenhouseProfile && this.greenhouseProfile.burnChance > 0 && isHeavy && Math.random() < this.greenhouseProfile.burnChance) {
        e.burnTimer = Math.max(e.burnTimer || 0, 2.6);
        e.burnTick = 0.55;
      }
      // Milestone 3: Shielded Knight frontal block check (requires Heavy Guard-Break, Grapple, Special, or Flanking from behind!)
      if (e.shieldFront && (e.guardBrokenTimer || 0) <= 0) {
        const attackerX = opts.attackerX !== undefined ? opts.attackerX : this.player.x;
        const fromFront = (attackerX - e.x) * (e.facing || -1) >= -8;
        if (fromFront && !isHeavy && !isSpecial && !opts.breaksGuard) {
          e.hitFlash = 0.08;
          this._spawnBurst(e.x + (e.facing || -1) * 18, e.z, 22, '#b0b8c1', 10);
          if (this.audio && this.audio.playParry) this.audio.playParry();
          this._spawnFloatingText(e.x, e.z - 48, '🛡 RESIST! Heavy / Flank!', null, false, 'resisted');
          return { blocked: true };
        }
        if (isHeavy || isSpecial || opts.breaksGuard) {
          e.guardBrokenTimer = 3.4;
          e.state = 'stun';
          e.stateTimer = Math.max(e.stateTimer || 0, 1.0);
          this._spawnBurst(e.x, e.z, 22, '#ffe066', 18);
          this._spawnFloatingText(e.x, e.z - 62, '💥 SHIELD BROKEN!', '#ffe066', true, 'weakness');
        } else if (!fromFront) {
          this._spawnFloatingText(e.x, e.z - 58, '⚡ FLANK HIT!', '#72efdd', false);
        }
      }

      // Milestone 3: Interrupt Healer/Summoner Sprite channel on hit!
      if (e.state === 'channel_heal') {
        e.state = 'stun';
        e.stateTimer = 0.85;
        e.castCd = 3.2;
        this._spawnFloatingText(e.x, e.z - 56, '⚡ HEAL INTERRUPTED!', '#72efdd', true);
      }

      const el = this.trialTempElement || this.heroState.weapon.infusedElement;
      const wc = this.heroStats.weaponClass;
      const styleMult = this.getStyleRankBonus ? this.getStyleRankBonus() : 1.0;
      const odDmgMult = (this.player.overdriveTimer > 0 ? 1.35 : 1.0) * (this.elixirBuff && this.elixirBuff.timer > 0 ? (this.elixirBuff.atkMult || 1.0) : 1.0);
      let totalDmg = Math.round(dmg * styleMult * odDmgMult);
      if (el === 'light' && (e.element === 'dark' || e.isBoss)) totalDmg += 4;
      const weakRes = TemperingMath.computeElementalWeaknessDamage(
        totalDmg,
        el,
        e.element,
        Schemas.ELEMENT_COUNTERS,
        this.heroStats.weaknessMult || 1.25,
        e.isDummy
      );
      const isWeakness = weakRes.isWeakness;
      const isResisted = weakRes.isResisted;
      totalDmg = weakRes.damage;
      if (this.worldEventElemDmgMult > 1.0 && (el || isWeakness)) {
        totalDmg = Math.round(totalDmg * this.worldEventElemDmgMult);
      }
      if (this.weather.id === 'fire' && isHeavy) totalDmg = Math.round(totalDmg * 1.1);

      // Step 15 & 21: Beat-'em-Up Air-Juggle Bonus (+25% DMG, +50% with Spear passive!) & +3 ST
      const isAirJuggle = !e.isBoss && e.y > 14;
      if (isAirJuggle) {
        const awAir = (this.awakeningProfile && this.awakeningProfile.airJuggleBonus) || 0;
        totalDmg = Math.round(totalDmg * ((wc.id === 'spear' ? 1.50 : 1.25) + awAir));
        this.stats.airJuggles = (this.stats.airJuggles || 0) + 1;
        this._recordTrialEvent('airJuggle', 1);
        this.player.st = Math.min(100, this.player.st + 3);
      }
      if (wc.id === 'spear' && this.player.isDashStrike) {
        const awDash = (this.awakeningProfile && this.awakeningProfile.dashStrikeBonus) || 0;
        totalDmg = Math.round(totalDmg * (1.25 + awDash));
      }
      if (isHeavy && this.awakeningProfile && this.awakeningProfile.heavyDmgBonus > 0) {
        totalDmg = Math.round(totalDmg * (1 + this.awakeningProfile.heavyDmgBonus));
      }
      // Guild Hunter Rank + Home Estate Trophy Hall + Arcana + Skyship + Alchemy Relic + Village + Concert + Star-Forge + HoF Boss DMG bonus
      const guildBossPct = ((this.heroStats && this.heroStats.guildBossDmgPct) || 0) + ((this.heroStats && this.heroStats.estateBossDmgPct) || 0) + ((this.heroStats && this.heroStats.arcanaBossDmgPct) || 0) + ((this.heroStats && this.heroStats.skyshipBossDmgPct) || 0) + ((this.heroStats && this.heroStats.alchemyBossDmgPct) || 0) + ((this.heroStats && this.heroStats.villageBossDmgPct) || 0) + ((this.heroStats && this.heroStats.concertBossDmgPct) || 0) + ((this.heroStats && this.heroStats.starForgeBossDmgPct) || 0) + ((this.heroStats && this.heroStats.hofBossDmgPct) || 0) + ((this.heroStats && this.heroStats.fishingBossDmgPct) || 0) + ((this.heroStats && this.heroStats.festivalBossDmgPct) || 0) + ((this.heroStats && this.heroStats.classBossDmgPct) || 0) + ((this.heroStats && this.heroStats.spellBossDmgPct) || 0) + ((this.heroStats && this.heroStats.bossSoulBossDmgPct) || 0) + ((this.heroStats && this.heroStats.armorSmithyBossDmgPct) || 0) + ((this.heroStats && this.heroStats.crucibleBossDmgPct) || 0) + ((this.heroStats && this.heroStats.bondParlorBossDmgPct) || 0) + ((this.heroStats && this.heroStats.greenhouseBossDmgPct) || 0) + ((this.heroStats && this.heroStats.shrineBossDmgPct) || 0) + ((this.heroStats && this.heroStats.manaCardsBossDmgPct) || 0) + ((this.heroStats && this.heroStats.ulkanMinesBossDmgPct) || 0) + ((this.heroStats && this.heroStats.geoAcademyBossDmgPct) || 0) + ((this.heroStats && this.heroStats.bazaarBossDmgPct) || 0) + ((this.heroStats && this.heroStats.storyChronicleBossDmgPct) || 0);
      if (e.isBoss && guildBossPct > 0) {
        totalDmg = Math.round(totalDmg * (1 + guildBossPct / 100));
      }
      // Trials of Mana–Inspired Hero Class Signature Combat Traits
      if (this.classBastionEmpowered) {
        this.classBastionEmpowered = false;
        totalDmg = Math.round(totalDmg * 1.25);
        this._spawnFloatingText(e.x, e.z - 54, '🛡 BASTION STRIKE!', '#ffe066', false);
      }
      const clsTrait = this.heroClassProfile && this.heroClassProfile.trait;
      if (clsTrait) {
        if (clsTrait.id === 'wanderer_stride' && this.player.isDashStrike) {
          totalDmg = Math.round(totalDmg * 1.12);
          this.player.st = Math.min(100, this.player.st + 4);
        } else if (clsTrait.id === 'umbral_edge' && isCrit) {
          totalDmg = Math.round(totalDmg * 1.15);
          this.player.st = Math.min(100, this.player.st + 5);
        } else if (clsTrait.id === 'harmonic_chorus' && (isSpecial || (opts && opts.isInstrument))) {
          totalDmg = Math.round(totalDmg * 1.18);
          if ((this.time || 0) >= (this.classTraitCd || 0)) {
            this.classTraitCd = (this.time || 0) + 4.0;
            this.player.hp = Math.min(this.player.maxHp, this.player.hp + 10);
            this._spawnFloatingText(this.player.x, this.player.z - 58, '🎵 +10 HP CHORUS!', '#74c0fc', false);
          }
        } else if (clsTrait.id === 'warlord_cleave' && (isHeavy || (opts && opts.isFinisher))) {
          totalDmg = Math.round(totalDmg * 1.22);
          if (e.maxStagger > 0 && e.breakTimer <= 0) {
            e.stagger = Math.min(e.maxStagger, (e.stagger || 0) + Math.round(e.maxStagger * 0.12));
          }
        } else if (clsTrait.id === 'phantom_blitz' && (this.player.isDashStrike || isAirJuggle)) {
          totalDmg = Math.round(totalDmg * 1.24);
          this.player.st = Math.min(100, this.player.st + 8);
        } else if (clsTrait.id === 'sovereign_radiance' && isSpecial) {
          totalDmg = Math.round(totalDmg * 1.25);
          if ((this.time || 0) >= (this.classTraitCd || 0)) {
            this.classTraitCd = (this.time || 0) + 3.5;
            this.player.hp = Math.min(this.player.maxHp, this.player.hp + 24);
            this.player.st = Math.min(100, this.player.st + 14);
            this._spawnBurst(this.player.x, this.player.z, 20, '#fff3bf', 14);
            this._spawnFloatingText(this.player.x, this.player.z - 62, '👑 SOVEREIGN RADIANCE!', '#fff3bf', true);
          }
        } else if (clsTrait.id === 'astral_annihilation' && (isCrit || (opts && opts.isFinisher) || this.player.isDashStrike)) {
          totalDmg = Math.round(totalDmg * 1.26);
          if ((this.time || 0) >= (this.classTraitCd || 0)) {
            this.classTraitCd = (this.time || 0) + 2.5;
            if (e.isBoss && e.maxStagger > 0 && e.breakTimer <= 0) {
              e.stagger = Math.min(e.maxStagger, (e.stagger || 0) + Math.round(e.maxStagger * 0.15));
            }
            this._spawnBurst(e.x, e.z, 18, '#c59bff', 12);
          }
        }
      }
      // Celestial Star-Forge 6 Legendary Weapon Live Passives
      const legW = this.starForgeProfile && this.starForgeProfile.activeWeapon;
      if (legW) {
        const st = legW.stars || 1;
        if (legW.passiveId === 'radiant_wave' && (isHeavy || isSpecial)) {
          if (e.isBoss || e.element === 'dark') totalDmg = Math.round(totalDmg * 1.22);
          const rHeal = st >= 3 ? 9 : st === 2 ? 6 : 4;
          this.player.hp = Math.min(this.player.maxHp, this.player.hp + rHeal);
        } else if (legW.passiveId === 'armor_pierce' && (this.player.isDashStrike || isAirJuggle)) {
          totalDmg = Math.round(totalDmg * 1.20);
        } else if (legW.passiveId === 'ignis_flurry') {
          e.burnTimer = Math.max(e.burnTimer || 0, 2.5);
          e.burnTick = Math.min(e.burnTick || 0.6, 0.6);
          if ((this.comboCount || 0) >= 10) {
            const cBoost = st >= 3 ? 0.30 : st === 2 ? 0.22 : 0.15;
            totalDmg = Math.round(totalDmg * (1 + cBoost));
          }
        } else if (legW.passiveId === 'astral_conduit' && isSpecial && (this.time || 0) >= (this.starConduitCd || 0)) {
          this.starConduitCd = (this.time || 0) + 2.5;
          const stRef = st >= 3 ? 22 : st === 2 ? 16 : 12;
          const hpRef = st >= 3 ? 22 : st === 2 ? 15 : 10;
          this.player.st = Math.min(100, this.player.st + stRef);
          this.player.hp = Math.min(this.player.maxHp, this.player.hp + hpRef);
        }
      }
      // Skyship Cannons Opening Sky-Barrage (1x/battle bonus Boss Stagger on first Boss strike!)
      if (e.isBoss && !this.skyBarrageFired && e.maxStagger > 0 && e.breakTimer <= 0 && this.skyshipProfile && this.skyshipProfile.skyBarrageStagger > 0) {
        this.skyBarrageFired = true;
        e.stagger = Math.min(e.maxStagger, (e.stagger || 0) + this.skyshipProfile.skyBarrageStagger);
        this._spawnBurst(e.x, e.z, 24, '#ff922b', 20);
        if (this.audio && this.audio.playSkyCannon) this.audio.playSkyCannon();
        this._spawnFloatingText(e.x, e.z - 64, `⛵ SKY-BARRAGE! +${this.skyshipProfile.skyBarrageStagger} STAGGER!`, '#ff922b', true);
        if (e.stagger >= e.maxStagger) this._triggerBossBreak(e);
      }
      // Major Arcana Live Procs: Arcane Echo (+10/16/24% Special/Weakness) & Dragonic Surge (+10/16/24% Heavy/Boss)
      const aProcs = this.arcanaProfile && this.arcanaProfile.procs;
      if (aProcs) {
        if (aProcs.arcane_echo && (isSpecial || isWeakness)) {
          const echoPct = aProcs.arcane_echo >= 3 ? 0.24 : aProcs.arcane_echo === 2 ? 0.16 : 0.10;
          totalDmg = Math.round(totalDmg * (1 + echoPct));
        }
        if (aProcs.dragonic_surge && (isHeavy || e.isBoss)) {
          const dragPct = aProcs.dragonic_surge >= 3 ? 0.24 : aProcs.dragonic_surge === 2 ? 0.16 : 0.10;
          totalDmg = Math.round(totalDmg * (1 + dragPct));
        }
        if (aProcs.radiant_grace && isSpecial && this.time >= (this.arcanaGraceCd || 0)) {
          this.arcanaGraceCd = (this.time || 0) + 3.0;
          const graceHeal = aProcs.radiant_grace >= 3 ? 26 : aProcs.radiant_grace === 2 ? 18 : 12;
          this.player.hp = Math.min(this.player.maxHp, this.player.hp + graceHeal);
          this._spawnFloatingText(this.player.x, this.player.z - 54, `💖 +${graceHeal} HP GRACE!`, '#63e6be', false);
        }
      }
      // Forge Material Traits: Dragonbone / Adamantite Boss & Elite Slayer + Mythril / Adamantite ST surge + Lorimar Chill + Obsidian Burn
      const hitTraits = this.heroStats && this.heroStats.forgeTraits;
      if (hitTraits) {
        if ((e.isBoss || e.isElite) && hitTraits.bossDmgMult > 1.0) {
          totalDmg = Math.round(totalDmg * hitTraits.bossDmgMult);
        }
        if (hitTraits.stGainMult > 1.0) {
          this.player.st = Math.min(100, this.player.st + Math.max(1, Math.round(4 * (hitTraits.stGainMult - 1.0) * 5)));
        }
        if (hitTraits.chillOnHit > 0 && Math.random() < hitTraits.chillOnHit) {
          e.chillTimer = Math.max(e.chillTimer || 0, 2.5);
        }
        if (hitTraits.burnOnHeavy > 0 && isHeavy) {
          e.burnTimer = Math.max(e.burnTimer || 0, 2.6);
          e.burnTick = Math.min(e.burnTick || 0.6, 0.6);
        }
      }

      // Step 12, 16 & 21: Lucky Critical Strike (+15% with Bow Hawk Eye!) OR Shadowstep Counter-Crit (+50% DMG!)
      const bowCrit = wc.id === 'bow' ? 0.15 : 0;
      const critChance = (this.heroStats.critChance || 0.12) + bowCrit + (this.synchroActive ? 0.10 : 0) + (this.elixirBuff && this.elixirBuff.timer > 0 ? (this.elixirBuff.critBonus || 0) : 0);
      const shadowCrit = this.player.shadowstepCritTimer > 0;
      const isCrit = shadowCrit || (!isSpecial && Math.random() < critChance);
      if (shadowCrit) this.player.shadowstepCritTimer = 0;
      if (isCrit) {
        const jumiCritBonus = (this.jumiProfile && this.jumiProfile.critDmgBonus) || 0;
        const awCritBonus = (this.awakeningProfile && this.awakeningProfile.critDmgBonus) || 0;
        const shadowBonus = shadowCrit && this.jumiProfile && this.jumiProfile.shadowstepDmgMult > 1.0
          ? this.jumiProfile.shadowstepDmgMult
          : 1.0;
        const legCritBonus = (legW && legW.passiveId === 'starlight_crit')
          ? ((legW.stars || 1) >= 3 ? 0.50 : (legW.stars || 1) === 2 ? 0.35 : 0.25)
          : 0;
        totalDmg = Math.round(totalDmg * (1.5 + jumiCritBonus + awCritBonus + legCritBonus) * shadowBonus);
        this.stats.critsLanded += 1;
        if (legW && legW.passiveId === 'starlight_crit') {
          const bowSt = (legW.stars || 1) >= 3 ? 9 : (legW.stars || 1) === 2 ? 6 : 4;
          this.player.st = Math.min(100, this.player.st + bowSt);
        }
        if (aProcs && aProcs.jester_crit_st) {
          const stBonus = aProcs.jester_crit_st >= 3 ? 12 : aProcs.jester_crit_st === 2 ? 8 : 5;
          this.player.st = Math.min(100, this.player.st + stBonus);
        }
      }

      // Step 18: Boss Guard-Break Bonus (+50% DMG while Broken!) & Enemy Armor Toughness DR
      const isBroken = e.isBoss && e.breakTimer > 0;
      if (isBroken) {
        totalDmg = Math.round(totalDmg * 1.5);
      } else if (!e.isDummy && !isHeavy && !isCrit && !isWeakness && !isSpecial && !(legW && legW.passiveId === 'armor_pierce')) {
        // Basic light-attack spam faces armor toughness — rewarding Heavy Guard-Breaks, Parry, Crit & Elemental Weakness!
        const armorMult = (e.isBoss || e.isElite) ? 0.58 : 0.68;
        totalDmg = Math.max(1, Math.round(totalDmg * armorMult));
      }
      if (e.isBoss && e.maxStagger > 0 && e.breakTimer <= 0 && e.hp > 0) {
        const hammerMult = wc.id === 'hammer' ? 1.45 : 1.0;
        const chargeStag = isHeavy && this.player.isChargedStrike ? 1.9 : 1.0;
        const jumiStagMult = (this.jumiProfile && this.jumiProfile.staggerMult) || 1.0;
        const labStagMult = this.labyrinthStaggerMult || 1.0;
        const awStagMult = (this.awakeningProfile && this.awakeningProfile.staggerMult) || 1.0;
        const sanctStagMult = (this.sanctuaryProfile && this.sanctuaryProfile.staggerMult) || 1.0;
        const legStagMult = (legW && legW.passiveId === 'thunder_break')
          ? ((legW.stars || 1) >= 3 ? 1.65 : (legW.stars || 1) === 2 ? 1.50 : 1.35)
          : 1.0;
        const shrineStagMult = 1 + ((((this.shrineProfile && this.shrineProfile.staggerBonusPct) || 0) + ((this.ulkanMinesProfile && this.ulkanMinesProfile.staggerBonusPct) || 0) + ((this.geoAcademyProfile && this.geoAcademyProfile.staggerBonusPct) || 0) + ((this.bazaarProfile && this.bazaarProfile.staggerBonusPct) || 0)) / 100);
        const stagGain = Math.round(((isSpecial ? 28 : isHeavy ? TUNING.heavyAttack.guardBreakStagger : 7) + (isWeakness ? 18 : 0) + (isCrit ? 8 : 0)) * hammerMult * chargeStag * (this.worldEventStaggerMult || 1.0) * jumiStagMult * labStagMult * awStagMult * sanctStagMult * legStagMult * shrineStagMult);
        e.stagger = Math.min(e.maxStagger, (e.stagger || 0) + stagGain);
        if (e.stagger >= e.maxStagger) {
          this._triggerBossBreak(e);
        }
      }

      if (e.ddaFirstHitTime === null || e.ddaFirstHitTime === undefined) {
        e.ddaFirstHitTime = this.time;
      }
      e.ddaKillSource = opts.killSource || 'player';
      e.hp = Math.max(0, e.hp - totalDmg);
      if (isHeavy && !isSpecial && e.hp > 0) {
        this.companionSyncWindow = { kind: 'heavy_knockback', targetId: e.id, timer: 1.4 };
      }
      this.stats.damageDealt += totalDmg;
      if (totalDmg > this.stats.peakHit) this.stats.peakHit = totalDmg;
      if ((e.isDummy || e.isTrialStriker) && e.hp <= 500) {
        e.hp = e.maxHp; // Training dummy & Dojo Striker never break!
      }
      e.hitFlash = 0.14;
      e.impactSquash = isHeavy || isSpecial || isCrit ? 0.22 : 0.14;
      e.impactHeavy = Boolean(isHeavy || isSpecial || isCrit);
      e.hitRecoil = isHeavy || isSpecial || isCrit ? 1.0 : 0.62;
      e.hitDir = dir || 1;
      if (isWeakness) e.weaknessFlashTimer = 0.36;
      if (e.isDummy) {
        // Kick damped harmonic spring-pendulum velocity & burst golden straw wisps!
        e.dummyVel = (e.dummyVel || 0) + (dir || 1) * (isHeavy || isSpecial || isCrit ? 9.2 : 5.6);
        for (let sw = 0; sw < 4; sw++) {
          this.particles.push({
            x: e.x, z: e.z, y: 28 + Math.random() * 18,
            vx: (dir || 1) * (35 + Math.random() * 65),
            vy: 40 + Math.random() * 50,
            life: 0.36, maxLife: 0.36, color: '#f2cc68', size: 2.8,
          });
        }
      }
      if (!Array.isArray(this.impactSparks)) this.impactSparks = [];
      const sparkElCol = (el && Schemas.ELEMENT_META && Schemas.ELEMENT_META[el] && Schemas.ELEMENT_META[el].color) || null;
      this.impactSparks.push({
        x: e.x - (dir || 1) * Math.min(18, (e.radius || 24) * 0.45),
        z: e.z,
        y: (e.y || 0) + (e.isBoss ? 52 : 34),
        dir: dir || 1,
        color: isCrit ? '#ffe066' : isWeakness ? '#72efdd' : sparkElCol || (isHeavy || isSpecial ? '#ff9f43' : '#fff3bf'),
        isCrit: Boolean(isCrit || isWeakness),
        isHeavy: Boolean(isHeavy || isSpecial),
        life: isCrit || isHeavy || isSpecial ? 0.26 : 0.18,
        maxLife: isCrit || isHeavy || isSpecial ? 0.26 : 0.18,
        seed: ((e.x || 0) * 0.13 + (this.time || 0) * 17) % 6.28,
      });
      if (this.impactSparks.length > 24) this.impactSparks.shift();
      if (isHeavy || isSpecial || isCrit) {
        if (!Array.isArray(this.groundImpacts)) this.groundImpacts = [];
        this.groundImpacts.push({
          x: e.x, z: e.z + 3,
          radius: isSpecial ? 78 : isHeavy ? 62 : 48,
          heavy: Boolean(isHeavy || isSpecial),
          color: isCrit ? '#ffe066' : sparkElCol || '#ff9f43',
          life: isHeavy || isSpecial ? 0.36 : 0.26,
          maxLife: isHeavy || isSpecial ? 0.36 : 0.26,
          seed: ((e.x || 0) * 0.07) % 3.14,
        });
        if (this.groundImpacts.length > 14) this.groundImpacts.shift();
      }
      this.comboCount += 1;
      if (this.comboCount > this.maxCombo) this.maxCombo = this.comboCount;
      this._recordTrialEvent('peakCombo', this.comboCount);
      if (shadowCrit) this._recordTrialEvent('shadowstepCrit', 1);
      if (opts.isCharged || (isHeavy && this.player.isChargedStrike)) this._recordTrialEvent('chargedHeavy', 1);
      if (opts.isFinisher) {
        this._recordTrialEvent('comboFinisher', 1);
        if (!this.comboTrial || !this.comboTrial.weaponClassId || wc.id === this.comboTrial.weaponClassId) {
          this._recordTrialEvent('weaponFinisher', 1);
        }
      }
      if (isCrit) this._triggerJumiProcs('crit', e);
      if (isHeavy) this._triggerJumiProcs('heavy', e);
      if (opts.isFinisher) this._triggerJumiProcs('finisher', e);
      if (shadowCrit || opts.isDashStrike) this._triggerJumiProcs('shadowstep', e);
      if (this.comboCount >= 6) this._triggerJumiProcs('combo6', e);
      if (!opts.isGeoSigilProc && (!opts.killSource || opts.killSource === 'player')) {
        this._chargeGeoSigilDischarge(e);
      }
      if (!opts.isBazaarSignetProc && (!opts.killSource || opts.killSource === 'player') && (isCrit || isHeavy || e.hp <= 0)) {
        this.triggerBazaarSignetProc(e.hp <= 0 ? 'kill' : isCrit ? 'crit' : 'heavy', e);
      }
      this.comboTimer = 2.8;
      if (this.comboCount === 10 || this.comboCount === 15 || this.comboCount === 25) {
        const msTxt =
          this.comboCount === 25
            ? '👑 25-HIT MANA LEGEND! (+50% FEVER!)'
            : this.comboCount === 15
              ? '🔥 15-HIT S-RANK FEVER! (+35% DMG!)'
              : '★ 10-HIT A-RANK STREAK!';
        this._spawnBurst(this.player.x, this.player.z, 26, '#ffe066', 16);
        this._spawnFloatingText(this.player.x, this.player.z - 64, msTxt, '#ffe066', true);
      }
      const kbResist = e.isBoss ? 0.35 : 1.0;
      const kbVel = isHeavy ? TUNING.heavyAttack.knockbackX : TUNING.quickCombo.knockbackX;
      e.vx = dir * kbVel * kbResist;
      if (!e.isBoss) {
        if (isAirJuggle) {
          e.vy = Math.max(e.vy, isHeavy ? TUNING.heavyAttack.launchY + 15 : 190);
        } else {
          e.vy = isSpecial ? 305 : isHeavy ? TUNING.heavyAttack.launchY : TUNING.quickCombo.launchY;
        }
      }
      const inUninterruptibleBossAtk = e.isBoss && e.breakTimer <= 0 && (e.state === 'windup' || e.state === 'lunge');
      const hasPoiseArmor = (e.poiseArmorTimer || 0) > 0 && !isBroken;
      if ((!e.isBoss || isHeavy) && !inUninterruptibleBossAtk && !hasPoiseArmor) {
        e.poiseHits = (e.poiseHits || 0) + 1;
        const poiseCap = e.isBoss ? 1 : (e.isElite ? 2 : 3);
        const styleStun = WeaponStyles ? (WeaponStyles.getStyleProfile(wc.id).stunBonus || 0) : 0;
        e.state = 'stun';
        e.stateTimer = ((isHeavy ? 0.36 : 0.19) + styleStun) * (e.isBoss ? 0.45 : 1.0);
        if (e.poiseHits >= poiseCap) {
          e.poiseHits = 0;
          e.poiseArmorTimer = e.isBoss ? 3.0 : 2.4;
          this._spawnFloatingText(e.x, e.z - 56, '⚡ POISE!', '#ffd166', false);
        }
      }

      // Hammer bonus stun & Elemental Tempering Procs (+ Step 27 Explosive Elemental Reactions!)
      if (wc.id === 'hammer' && isHeavy) e.stateTimer += 0.45;
      if (el === 'earth' && isHeavy) e.stateTimer += 0.75;
      if (el === 'fire' && isHeavy) {
        if (e.chillTimer > 0 && e.hp > 0) {
          // 💥 THERMAL SHATTER (Chill + Fire -> +36 Bonus DMG + +24 Boss Stagger!)
          e.chillTimer = 0;
          e.hp = Math.max(0, e.hp - 36);
          this.stats.damageDealt += 36;
          this.stats.reactionsTriggered = (this.stats.reactionsTriggered || 0) + 1;
          this._recordTrialEvent('elementalReaction', 1);
          if (e.isBoss && e.maxStagger > 0 && e.breakTimer <= 0) e.stagger = Math.min(e.maxStagger, (e.stagger || 0) + 24);
          this._spawnGroundSigil(e.x, e.z, '#ff8a4c');
          this._spawnBurst(e.x, e.z, 22, '#ff8a4c', 18);
          this._spawnFloatingText(e.x, e.z - 62 - e.y, '💥 THERMAL SHATTER +36!', '#ff9f43', true);
        }
        e.burnTimer = 2.4;
        e.burnTick = 0.6;
      }
      if (el === 'water') {
        if (e.burnTimer > 0 && e.hp > 0) {
          // ☁ STEAM BURST (Burn + Water -> +28 AoE DMG & Stun!)
          e.burnTimer = 0;
          e.hp = Math.max(0, e.hp - 28);
          this.stats.damageDealt += 28;
          this.stats.reactionsTriggered = (this.stats.reactionsTriggered || 0) + 1;
          this._recordTrialEvent('elementalReaction', 1);
          if (!e.isBoss) { e.state = 'stun'; e.stateTimer = Math.max(e.stateTimer, 1.1); }
          this._spawnGroundSigil(e.x, e.z, '#a8e6ff');
          this._spawnBurst(e.x, e.z, 22, '#e0f7ff', 18);
          this._spawnFloatingText(e.x, e.z - 62 - e.y, '☁ STEAM BURST +28!', '#a8e6ff', true);
        }
        e.chillTimer = 2.8;
      }
      if ((el === 'light' || el === 'dark') && isHeavy && e.state === 'stun' && e.hp > 0) {
        // ✦ ECLIPSE SMITE (Stun + Light/Dark Heavy -> +30 Bonus DMG & +8 HP!)
        e.hp = Math.max(0, e.hp - 30);
        this.stats.damageDealt += 30;
        this.stats.reactionsTriggered = (this.stats.reactionsTriggered || 0) + 1;
        this._recordTrialEvent('elementalReaction', 1);
        this.player.hp = Math.min(this.player.maxHp, this.player.hp + 8);
        this._spawnGroundSigil(e.x, e.z, el === 'light' ? '#ffe066' : '#c77dff');
        this._spawnFloatingText(e.x, e.z - 62 - e.y, '✦ ECLIPSE SMITE +30!', el === 'light' ? '#ffe066' : '#c77dff', true);
      }
      if (el === 'dark' && isHeavy) {
        this.player.hp = Math.min(this.player.maxHp, this.player.hp + 4);
        this._spawnFloatingText(this.player.x, this.player.z - 42, '+4 HP', '#b689ff', false);
      }

      // Boss Phase II / Semi-Final Surge / Grand Final Boss Phase III Awakening!
      const isThreePhase = Boolean(e.isFinalBoss || e.isFinale || e.isSuperboss);
      const frenzyThresh = this.activeSeals.includes('boss_frenzy') ? 0.70 : 0.50;
      if (e.isBoss && isThreePhase && e.phase === 1 && e.hp > 0 && e.hp <= e.maxHp * (this.activeSeals.includes('boss_frenzy') ? 0.75 : 0.65)) {
        e.phase = 2;
        e.phaseTransformTimer = 0.65;
        if (!Array.isArray(this.groundImpacts)) this.groundImpacts = [];
        this.groundImpacts.push({ x: e.x, z: e.z + 4, radius: 112, heavy: true, color: '#72efdd', life: 0.48, maxLife: 0.48, seed: 0.4 });
        e.speed *= 1.18;
        e.orbCd = 0.4;
        const shift = WeaponStyles ? WeaponStyles.getBossPhaseShift(e.type, 2) : null;
        if (shift && shift.element) {
          e.element = shift.element;
          e.phaseShiftFlash = 1.0;
        }
        this.shake = 10;
        this.specialBannerTimer = 1.7;
        this.specialBannerText = (shift && shift.banner) || (e.isSuperboss ? '🌟 PHASE II: PRISM BLINK! 🌟' : '👑 PHASE II: CELESTIAL ASCENSION! 👑');
        this._triggerBossPhaseCutIn(e, 2, this.specialBannerText);
        if (this.audio) {
          this.audio.playBossRoar();
          if (this.audio.playBossPhaseShift) this.audio.playBossPhaseShift(2, e.element);
        }
        const sCol = shift && Schemas.ELEMENT_META[shift.element] ? Schemas.ELEMENT_META[shift.element].color : '#72efdd';
        this._spawnBurst(e.x, e.z, 26, sCol, 28);
      } else if (e.isBoss && isThreePhase && e.phase === 2 && e.hp > 0 && e.hp <= e.maxHp * 0.30) {
        e.phase = 3;
        e.phaseTransformTimer = 0.65;
        if (!Array.isArray(this.groundImpacts)) this.groundImpacts = [];
        this.groundImpacts.push({ x: e.x, z: e.z + 4, radius: 132, heavy: true, color: '#ffe066', life: 0.54, maxLife: 0.54, seed: 1.1 });
        e.speed *= 1.18;
        e.orbCd = 0.3;
        const shift = WeaponStyles ? WeaponStyles.getBossPhaseShift(e.type, 3) : null;
        if (shift && shift.element) {
          e.element = shift.element;
          e.phaseShiftFlash = 1.0;
        }
        this.shake = 13;
        this.specialBannerTimer = 1.9;
        this.specialBannerText = (shift && shift.banner) || (e.isTrueFinal ? '👑 PHASE III: INFINITE MANA SUPERNOVA! 👑' : e.isSuperboss ? '💎 PHASE III: JUMI OVERDRIVE! 💎' : '🌳 PHASE III: MANA TREE AWAKENING! 🌳');
        this._triggerBossPhaseCutIn(e, 3, this.specialBannerText);
        // Grand Final Boss Phase III 8-Orb Radial Supernova Burst!
        for (let k = 0; k < 8; k++) {
          const ang = (Math.PI * 2 * k) / 8;
          this.projectiles.push({
            fromPlayer: false,
            element: e.element,
            x: e.x,
            z: e.z,
            vx: Math.cos(ang) * 230,
            vz: Math.sin(ang) * 140,
            dmg: Math.round(e.atk * 0.85),
            color: '#ffe066',
            glyph: '✦',
            life: 2.5,
          });
        }
        if (this.audio) {
          this.audio.playBossRoar();
          if (this.audio.playBossPhaseShift) this.audio.playBossPhaseShift(3, e.element);
        }
        const sCol = shift && Schemas.ELEMENT_META[shift.element] ? Schemas.ELEMENT_META[shift.element].color : '#ffe066';
        this._spawnBurst(e.x, e.z, 30, sCol, 34);
      } else if (e.isBoss && !isThreePhase && e.phase === 1 && e.hp > 0 && e.hp <= e.maxHp * frenzyThresh) {
        e.phase = 2;
        e.phaseTransformTimer = 0.65;
        if (!Array.isArray(this.groundImpacts)) this.groundImpacts = [];
        this.groundImpacts.push({ x: e.x, z: e.z + 4, radius: 108, heavy: true, color: '#ff6b6b', life: 0.46, maxLife: 0.46, seed: 0.8 });
        e.speed *= 1.25;
        e.orbCd = 0.4;
        const BossClimax = root.LOM && root.LOM.BossClimax;
        const sfMeta = BossClimax && BossClimax.SEMI_FINAL_MAP && BossClimax.SEMI_FINAL_MAP[e.type];
        const shift = WeaponStyles ? WeaponStyles.getBossPhaseShift(e.type, 2) : null;
        if (shift && shift.element) {
          e.element = shift.element;
          e.phaseShiftFlash = 1.0;
        } else if (sfMeta && sfMeta.phase2Element) {
          e.element = sfMeta.phase2Element;
          e.phaseShiftFlash = 1.0;
        }
        const scMod = root.LOM && root.LOM.StoryChronicle;
        const bossDlg = scMod && scMod.getBossDialogue ? scMod.getBossDialogue(e.type) : null;
        this.shake = 10.5;
        this.specialBannerTimer = 1.65;
        const baseBanner = (sfMeta && sfMeta.phase2Banner) || (shift && shift.banner) || (e.isSemiFinal ? '🔥 SEMI-FINAL PHASE II: OVERDRIVE! 🔥' : '👑 PHASE II: CRIMSON ENCORE! 👑');
        this.specialBannerText = (bossDlg && bossDlg.phase2Line)
          ? `${baseBanner} — ${bossDlg.phase2Line}`
          : baseBanner;
        this._triggerBossPhaseCutIn(e, 2, this.specialBannerText);
        if (e.isSemiFinal) {
          // Semi-Final Boss Phase II 6-Orb Shockwave Ring!
          for (let k = 0; k < 6; k++) {
            const ang = (Math.PI * 2 * k) / 6;
            this.projectiles.push({
              fromPlayer: false,
              element: e.element,
              x: e.x,
              z: e.z,
              vx: Math.cos(ang) * 215,
              vz: Math.sin(ang) * 130,
              dmg: Math.round(e.atk * 0.8),
              color: (sfMeta && sfMeta.color) || '#ff6b35',
              glyph: '🔥',
              life: 2.3,
            });
          }
        }
        if (this.audio) {
          this.audio.playBossRoar();
          if (this.audio.playBossPhaseShift) this.audio.playBossPhaseShift(2, e.element);
        }
        const sCol = shift && Schemas.ELEMENT_META[shift.element] ? Schemas.ELEMENT_META[shift.element].color : '#ff6b8b';
        this._spawnBurst(e.x, e.z, 26, sCol, 24);
      }

      if (!isSpecial) {
        const synchMult = this.synchroActive ? this.getSynchroBonus().stMult : 1.0;
        const lightWeather = this.weather.id === 'light' ? 1.1 : 1.0;
        const styleSt = this.getStyleRankBonus ? this.getStyleRankBonus() : 1.0;
        const glovesBonus = wc.id === 'gloves' ? 3 : 0;
        const stGain = (isHeavy ? 18 : 11) * (el === 'wind' ? 1.2 : 1.0) * (this.heroStats.stMult || 1.0) * synchMult * lightWeather * styleSt + glovesBonus;
        this.player.st = Math.min(100, this.player.st + stGain);
      }

      const hitstopAmt = isHeavy ? TUNING.heavyAttack.hitstopSec : TUNING.quickCombo.hitstopSec;
      this.hitstop = Math.max(this.hitstop, hitstopAmt);
      if (isHeavy || isCrit || isSpecial) this._triggerFlash(0.09);
      this._addDirectionalShake(isHeavy ? 8.5 : 3.5, dir, isHeavy ? 0.25 : 0.08);
      if (this.audio) this.audio.playHit(isHeavy || isCrit);

      this._spawnBurst(e.x, e.z, 18 + e.y * 0.5, isAirJuggle ? '#72efdd' : isWeakness || isCrit || isHeavy ? '#ffd166' : isResisted ? '#b0b8c1' : '#ffffff', isAirJuggle ? 14 : isCrit || isWeakness ? 14 : isHeavy ? 11 : 6);
      const hitType = isWeakness
        ? 'weakness'
        : isCrit
          ? 'crit'
          : isResisted
            ? 'resisted'
            : 'normal';
      const dmgLabel = isAirJuggle
        ? `✦ ${totalDmg} AIR!`
        : isWeakness
          ? `✦ ${totalDmg} WEAK!`
          : isCrit
            ? `★ ${totalDmg} CRIT!`
            : isResisted
              ? `${totalDmg} RESIST`
              : isHeavy
                ? `${totalDmg}!`
                : `${totalDmg}`;
      this._spawnFloatingText(
        e.x,
        e.z - 36 - e.y,
        dmgLabel,
        isAirJuggle ? '#72efdd' : null,
        isAirJuggle || isCrit || isWeakness || isHeavy,
        hitType
      );

      if (e.hp <= 0) {
        this._onEnemyDefeated(e);
        this.triggerBossAspect('kill', e);
      }
    }

    /** Step 18: Boss Guard Break — 3.2s stunned vulnerability (+50% DMG & bonus crystals!) */
    _triggerBossBreak(boss) {
      boss.stagger = 0;
      boss.breakTimer = 3.2;
      boss.state = 'stun';
      boss.stateTimer = 3.2;
      this.hitstop = 0.095;
      this.shake = 12;
      this.zoomPulse = 0.075;
      this.specialBannerTimer = 1.4;
      this.specialBannerText = '💥 GUARD BREAK! (+50% DMG!) 💥';
      if (this.audio && this.audio.playSpecial) this.audio.playSpecial();
      this._spawnBurst(boss.x, boss.z, 28, '#ffe066', 28);
      for (let i = 0; i < 2; i++) {
        this.crystals.push({
          x: boss.x + (i === 0 ? -18 : 18),
          z: boss.z,
          y: 16,
          vx: i === 0 ? -75 : 75,
          vy: 195,
          kind: 'gold',
          value: 20,
          color: '#ffe066',
          label: '+20g',
        });
      }
    }

    _onEnemyDefeated(e) {
      if (this.difficultyManager && this.adaptiveDifficulty && !this.isDdaBypassed() && typeof this.difficultyManager.reportEnemyKilled === 'function') {
        const startT = e.ddaFirstHitTime !== null && e.ddaFirstHitTime !== undefined ? e.ddaFirstHitTime : (e.ddaSpawnTime || 0);
        const actualTtk = Math.max(0.15, (this.time || 0) - startT);
        this.difficultyManager.reportEnemyKilled({
          expectedTtk: e.ddaExpectedTtk || 4.0,
          actualTtk,
          isBoss: Boolean(e.isBoss),
          isDummy: Boolean(e.isDummy),
          killSource: e.ddaKillSource || 'player',
        });
      }
      this.stats.totalKills += 1;
      this.defeatedCounts[e.type] = (this.defeatedCounts[e.type] || 0) + 1;
      if (this.crucibleMatch && e.isBoss && !this.crucibleVengeanceTriggered) {
        const survivor = this.enemies.find((b) => b.isBoss && b.hp > 0 && b.id !== e.id);
        if (survivor) {
          this.crucibleVengeanceTriggered = true;
          survivor.vengeanceEnraged = true;
          survivor.phase = Math.max(survivor.phase || 1, 2);
          survivor.speed *= 1.20;
          this.specialBannerTimer = 1.7;
          this.specialBannerText = `🔥 VENGEANCE ENRAGE: ${survivor.name.toUpperCase()}!`;
          this._spawnBurst(survivor.x, survivor.z, 28, '#ff4d6d', 28);
          this._spawnFloatingText(survivor.x, survivor.z - 64, '🔥 VENGEANCE ENRAGE!', '#ff4d6d', true);
          if (this.audio && this.audio.playBossRoar) this.audio.playBossRoar();
        }
      }
      const xpBase = e.isSuperboss ? 120 : e.isFinale ? 90 : e.isBoss ? 65 : e.isElite ? 42 : 18;
      let sealGoldPct = 0;
      let sealXpPct = 0;
      for (const sId of this.activeSeals) {
        const sd = (Schemas.CHALLENGE_SEALS || []).find((x) => x.id === sId);
        if (sd) { sealGoldPct += sd.goldBonusPct || 0; sealXpPct += sd.xpBonusPct || 0; }
      }
      const xpGain = Math.round(xpBase * (1 + sealXpPct / 100));
      this.collectedLoot.xp = (this.collectedLoot.xp || 0) + xpGain;
      if (e.isBoss && this.activeSeals.includes('boss_frenzy')) {
        this.collectedLoot.spiritCoins = (this.collectedLoot.spiritCoins || 0) + 1;
      }
      this._spawnBurst(e.x, e.z, 16, e.accent, e.isBoss ? 28 : e.isElite ? 22 : 14);
      this.dissolves.push({
        type: e.type,
        facing: e.facing || -1,
        x: e.x,
        z: e.z,
        y: e.y || 0,
        radius: e.radius || 22,
        color: e.accent || '#ffe066',
        isBoss: Boolean(e.isBoss),
        life: e.isBoss ? 0.95 : 0.62,
        maxLife: e.isBoss ? 0.95 : 0.62,
      });
      const darkWeather = this.weather.id === 'dark' ? 15 : 0;
      const boonLoot = (this.storyBoon && this.storyBoon.lootPct) || 0;
      const boonGoldMult = (this.storyBoon && this.storyBoon.goldMult) || 1.0;
      const stanceGoldMult = this.allyStance === 'looter' ? 1.2 : 1.0;
      const auraGoldMult = this.dominantSpiritId === 'aura' ? 1.2 : 1.0;
      const eliteMult = e.isElite ? 2.0 : 1.0;
      const bonusMult = 1 + ((this.tileModifiers.lootBonusPct || 0) + (this.heroStats.dayLootBonus || 0) + darkWeather + boonLoot + sealGoldPct) / 100;
      const goldAmt = Math.round((e.drops.gold || 12) * bonusMult * boonGoldMult * stanceGoldMult * auraGoldMult * eliteMult);
      // Distance-from-Home & Shade/Aura Rare Drop Bonus (bonus Material or Spirit Coin on far frontier tiles!)
      if (this.rareDropBonusPct > 0 && Math.random() < Math.min(0.65, this.rareDropBonusPct / 140)) {
        this.crystals.push({
          x: e.x + 18, z: clamp(e.z - 10, this.arenaMinZ, this.arenaMaxZ), y: 18, vx: 72, vz: -36, vy: 205,
          kind: 'material', id: e.drops.material, color: '#ffe066',
          label: `★ RARE +1 ${Schemas.MATERIALS[e.drops.material].name}`,
        });
      }
      if (e.isElite) {
        this._spawnTreasureChest(e.x, e.z);
        this._spawnFloatingText(e.x, e.z - 54, '👑 ELITE DEFEATED! CHEST DROP!', '#ffe066', true);
      }
      // Step 20: Heroic Finisher Hit-Stop & Golden Sunburst on Boss or Final Enemy KO!
      const remainingFoes = this.enemies.filter((x) => x.hp > 0).length;
      if (e.isBoss || remainingFoes === 0) {
        this.hitstop = Math.max(this.hitstop, e.isBoss ? 0.14 : 0.085);
        this.zoomPulse = Math.max(this.zoomPulse, e.isBoss ? 0.09 : 0.055);
        this._spawnGroundSigil(e.x, e.z, '#ffe066');
      }
      // Physical bouncing Legend of Mana XP Crystals & spinning Lucre Coins on the X/Z ground plane!
      const xpOrbCount = e.isBoss ? 3 : e.isElite ? 2 : 1;
      const xpPerOrb = e.isBoss ? 14 : e.isElite ? 10 : 6;
      for (let xi = 0; xi < xpOrbCount; xi++) {
        const ang = (xi - (xpOrbCount - 1) / 2) * 0.9;
        this.crystals.push({
          x: e.x + Math.cos(ang) * 8,
          z: clamp(e.z + (xi - 0.5) * 6, this.arenaMinZ, this.arenaMaxZ),
          y: 16,
          vx: Math.sin(ang) * 70 - 38 + xi * 28,
          vz: (xi % 2 === 0 ? 1 : -1) * 42,
          vy: 185 + xi * 24,
          kind: 'xp_crystal',
          value: xpPerOrb,
          color: '#5ef2c8',
          label: `+${xpPerOrb} XP ✦`,
        });
      }
      this.crystals.push({
        x: e.x - 10, z: e.z, y: 12, vx: -62, vz: 34, vy: 165,
        kind: 'lucre', value: goldAmt, color: '#f7c948', label: `+${goldAmt} Lucre`,
      });
      this.crystals.push({
        x: e.x + 10, z: e.z + 4, y: 12, vx: 58, vz: -28, vy: 175,
        kind: 'material', id: e.drops.material, color: '#6ad191',
        label: `+1 ${Schemas.MATERIALS[e.drops.material].name}`,
      });
      this.crystals.push({
        x: e.x, z: e.z - 4, y: 14, vx: 12, vz: 24, vy: 195,
        kind: 'essence', id: e.drops.essence, color: Schemas.ELEMENT_META[e.drops.essence].color,
        label: `+1 ${Schemas.ELEMENT_META[e.drops.essence].label}`,
      });
    }

    _updateCompanion(dt) {
      const c = this.companion;
      const p = this.player;
      c.invuln = Math.max(0, (c.invuln || 0) - dt);
      c.attackCd = Math.max(0, c.attackCd - dt);
      c.lungeTimer = Math.max(0, c.lungeTimer - dt);
      c.supportHealCd = Math.max(0, (c.supportHealCd || 0) - dt);
      c.syncCd = Math.max(0, (c.syncCd || 0) - dt);
      if (this.companionSyncWindow) {
        this.companionSyncWindow.timer -= dt;
        if (this.companionSyncWindow.timer <= 0) this.companionSyncWindow = null;
      }

      // Downed / Revive Loop: stand near Companion for 1.2s (or use [H] Fruit) to revive immediately!
      if (c.downed) {
        c.y = 0;
        c.reviveTimer = Math.max(0, (c.reviveTimer || 0) - dt);
        const dHero = Math.hypot(p.x - c.x, p.z - c.z);
        if (dHero <= 58) {
          c.reviveProgress = Math.min(1.2, (c.reviveProgress || 0) + dt);
          if (c.reviveProgress >= 1.2) {
            this.healOrReviveCompanion(40);
          }
        } else {
          c.reviveProgress = Math.max(0, (c.reviveProgress || 0) - dt * 0.4);
        }
        if (c.downed && c.reviveTimer <= 0) {
          this.healOrReviveCompanion(40);
        }
        return;
      }

      c.hopPhase += dt * (c.species === 'land_dragon' ? 10.5 : 8.5);

      const tp = this.tacticsProfile;
      this.tacticsEmergencyMendCd = Math.max(0, (this.tacticsEmergencyMendCd || 0) - dt);
      this.tacticsInterceptCd = Math.max(0, (this.tacticsInterceptCd || 0) - dt);
      const target = this._pickTacticalTarget(c.x, c.z, 340);

      // Gambit: Emergency Mend (Hero HP < 50% -> +12 HP recovery pulse on 10s CD!)
      if (tp && tp.hasEmergencyMend && this.tacticsEmergencyMendCd <= 0 && p.hp > 0 && p.hp < p.maxHp * 0.5) {
        this.tacticsEmergencyMendCd = 10.0;
        this.tacticsProcsTriggered += 1;
        p.hp = Math.min(p.maxHp, p.hp + 12);
        this._spawnBurst(p.x, p.z, 20, '#51cf66', 12);
        this._spawnFloatingText(c.x, c.z - 46, '💚 GAMBIT: EMERGENCY MEND +12 HP!', '#51cf66', true);
        if (this.audio && this.audio.playHeal) this.audio.playHeal();
      }

      // Gambit: Telegraph Interceptor (Foe winding up / lunging near Hero -> stun tackle on 6s CD!)
      if (tp && tp.hasTelegraphIntercept && this.tacticsInterceptCd <= 0) {
        const threat = this.enemies.find(
          (e) => e.hp > 0 && (e.state === 'windup' || e.state === 'lunge') && Math.hypot(e.x - p.x, e.z - p.z) <= 165
        );
        if (threat) {
          this.tacticsInterceptCd = 6.0;
          this.tacticsProcsTriggered += 1;
          c.lungeTimer = 0.28;
          c.facing = threat.x >= c.x ? 1 : -1;
          const intDmg = this._applyTacticsAllyDamage(Math.max(6, Math.round(this.heroStats.totalAtk * 0.45)), threat);
          this._damageEnemy(threat, intDmg, c.facing, false, false, { attackerX: c.x });
          if (!threat.isBoss) {
            threat.state = 'stun';
            threat.stateTimer = Math.max(threat.stateTimer, 0.9);
          } else if (threat.maxStagger > 0 && threat.breakTimer <= 0) {
            threat.stagger = Math.min(threat.maxStagger, (threat.stagger || 0) + 14);
          }
          this._spawnBurst(threat.x, threat.z, 16, '#74c0fc', 12);
          this._spawnFloatingText(c.x, c.z - 46, '🛡 GAMBIT: TELEGRAPH INTERCEPT!', '#74c0fc', true);
        }
      }

      const evoMult = c.evolved ? 1.35 : 1.0;
      const stanceAtk = this.allyStance === 'assault' ? 1.25 : 1.0;
      const tamerMult = (this.heroStats && this.heroStats.allyAtkMult) || 1.0;
      const petTraits = HomeWorkshops ? HomeWorkshops.summarizePetPersonalityBonuses(this.corral) : null;
      const petAtkBonus = petTraits ? petTraits.atkBonus : 0;
      const basePetDmg = Math.max(5, Math.round(this.heroStats.totalAtk * (0.40 + c.level * 0.05) * evoMult * stanceAtk * tamerMult) + petAtkBonus);
      const petDmg = this._applyTacticsAllyDamage(basePetDmg, target);
      const spacingAdj = tp ? (tp.preferredSpacingDelta || 0) : 0;
      let tx = p.x - p.facing * Math.max(24, (this.allyStance === 'guard' ? 36 : 54) + spacingAdj);
      let tz = clamp(p.z + (this.allyStance === 'guard' ? 12 : 18), this.arenaMinZ, this.arenaMaxZ);
      let moveSpd = 158 * (tp ? (tp.moveSpeedMult || 1.0) : 1.0);
      const cdScale = (tp ? (tp.attackCdMult || 1.0) : 1.0) * (tp && tp.hasBossBreakPunish && target && target.isBoss && target.breakTimer > 0 ? 0.75 : 1.0);

      // Support Stance: periodically heals Hero (+10 HP & +8 ST) and sweeps for ground XP/Lucre!
      if (this.allyStance === 'looter') {
        if (c.supportHealCd <= 0 && (p.hp < p.maxHp || p.st < 90)) {
          c.supportHealCd = 5.5;
          p.hp = Math.min(p.maxHp, p.hp + 10);
          p.st = Math.min(100, p.st + 8);
          this._spawnBurst(p.x, p.z, 20, '#7ef2a6', 10);
          this._spawnFloatingText(c.x, c.z - 42, '✨ SUPPORT CHEER! +10 HP & +8 ST', '#7ef2a6', false);
        }
        if (this.crystals.length > 0) {
          tx = this.crystals[0].x;
          tz = this.crystals[0].z;
          moveSpd = 205;
        }
      }

      // Defensive Stance: intercept incoming lunging enemies near Hero with a stun tackle!
      if (this.allyStance === 'guard' && target) {
        const threatNearHero = (target.state === 'windup' || target.state === 'lunge') && Math.hypot(target.x - p.x, target.z - p.z) <= 135;
        if (threatNearHero) {
          tx = clamp((p.x + target.x) * 0.5, ARENA.minX, this.arenaMaxX);
          tz = target.z;
          moveSpd = 215;
          if (Math.hypot(target.x - c.x, target.z - c.z) <= 58 && c.attackCd <= 0) {
            c.attackCd = 1.6;
            c.lungeTimer = 0.25;
            c.facing = target.x >= c.x ? 1 : -1;
            this._damageEnemy(target, Math.round(petDmg * 0.85), c.facing, false, false);
            if (!target.isBoss) {
              target.state = 'stun';
              target.stateTimer = Math.max(target.stateTimer, 0.9);
            }
            this._spawnFloatingText(c.x, c.z - 42, '🛡 INTERCEPT GUARD!', '#9be0ff', false);
          }
        }
      }

      if (target && this.allyStance !== 'guard') {
        // Flanking + Player Knockback/Air-Launch Follow-Up Detection!
        const hasSyncWindow = Boolean(
          this.companionSyncWindow &&
            this.companionSyncWindow.targetId === target.id &&
            this.companionSyncWindow.timer > 0
        );
        const isKnockbackCombo = hasSyncWindow || (!target.isBoss && ((target.y || 0) > 10 || Math.abs(target.vx || 0) > 95));
        const flankSide = p.x <= target.x ? 1 : -1; // Position opposite the Hero for 2.5D pincer flanking!
        if (isKnockbackCombo && this.allyStance === 'assault') moveSpd = 230;

        if (c.species === 'land_dragon') {
          tx = clamp(target.x + flankSide * 135, ARENA.minX, this.arenaMaxX);
          tz = target.z;
          const dxE = Math.abs(target.x - c.x);
          const dzE = Math.abs(target.z - c.z);
          if (dxE <= 210 && dzE <= 44 && c.attackCd <= 0) {
            c.attackCd = 1.75 * cdScale;
            c.lungeTimer = 0.25;
            c.facing = target.x >= c.x ? 1 : -1;
            const angles = c.evolved ? [-0.22, 0, 0.22] : [0];
            for (const ang of angles) {
              this.projectiles.push({
                fromPlayer: true,
                appliesBurn: true,
                x: c.x + c.facing * 18,
                z: c.z,
                vx: c.facing * Math.cos(ang) * 330,
                vz: Math.sin(ang) * 140,
                dmg: isKnockbackCombo ? Math.round(petDmg * 1.35) : petDmg,
                bonusStagger: 12,
                color: c.evolved ? '#ffd166' : '#ff6b35',
                glyph: '🔥',
                life: 1.4,
              });
            }
            this._spawnFloatingText(c.x, c.z - 40, isKnockbackCombo ? '🔥 FLANK COMBO BREATH!' : c.evolved ? '🔥 SOLAR BREATH!' : '🔥 Flame Breath!', '#ff924c', c.evolved || isKnockbackCombo);
          }
        } else {
          tx = clamp(target.x + (this.allyStance === 'assault' ? flankSide * 40 : (c.x < target.x ? -38 : 38)), ARENA.minX, this.arenaMaxX);
          tz = target.z;
          const dToE = Math.hypot(target.x - c.x, target.z - c.z);
          if (dToE <= 58 && c.attackCd <= 0) {
            c.attackCd = (isKnockbackCombo ? 1.15 : 1.55) * cdScale;
            c.lungeTimer = 0.24;
            c.facing = target.x >= c.x ? 1 : -1;
            const finalDmg = isKnockbackCombo ? Math.round(petDmg * 1.35) : petDmg;
            this._damageEnemy(target, finalDmg, c.facing, c.evolved || isKnockbackCombo, false, { attackerX: c.x });
            if (isKnockbackCombo) {
              const bark = CompanionSync.getSyncFollowUpBark(c.species, 'heavy_knockback', this.allyStance);
              this.lastCompanionBark = bark.text;
              this.stats.companionSyncFollowUps = (this.stats.companionSyncFollowUps || 0) + 1;
              this.companionSyncWindow = null;
              this._spawnFloatingText(c.x, c.z - 48, bark.text, bark.color, true);
            }
            if (c.species === 'polter_box') {
              const goldBonus = c.evolved ? 15 : 5;
              this.collectedLoot.gold += goldBonus;
              p.st = Math.min(100, p.st + 6);
              this._spawnFloatingText(c.x, c.z - 38, c.evolved ? `💎 +${goldBonus}g EMPEROR!` : '+5g & ST CHOMP!', '#ffd166', c.evolved);
            } else {
              if (Math.random() < 0.45 && p.hp < p.maxHp) {
                p.hp = Math.min(p.maxHp, p.hp + 8);
                this._spawnFloatingText(p.x, p.z - 46, '🥕 +8 HP DEW!', '#7ef2a6', false);
              }
              if (c.evolved) {
                for (const foe of this.enemies) {
                  if (foe.hp > 0 && Math.abs(foe.x - c.x) <= 80 && Math.abs(foe.z - c.z) <= 50) {
                    foe.state = 'stun';
                    foe.stateTimer = Math.max(foe.stateTimer, 0.9);
                  }
                }
                this._spawnBurst(c.x, c.z, 12, '#ffe066', 10);
              }
              if (!isKnockbackCombo) {
                this._spawnFloatingText(c.x, c.z - 36, c.evolved ? '👑 ROYAL HOP!' : 'Mochi Hop!', '#ffd97d', c.evolved);
              }
            }
          }
        }
      }

      const dx = tx - c.x;
      const dz = tz - c.z;
      const len = Math.hypot(dx, dz);
      if (len > 6) {
        c.x = clamp(c.x + (dx / len) * moveSpd * dt, ARENA.minX, this.arenaMaxX);
        c.z = clamp(c.z + (dz / len) * (moveSpd * 0.72) * dt, this.arenaMinZ, this.arenaMaxZ);
        if (Math.abs(dx) > 4) c.facing = dx > 0 ? 1 : -1;
      }
      c.y = c.species === 'land_dragon'
        ? 14 + Math.sin(c.hopPhase) * 6
        : Math.abs(Math.sin(c.hopPhase)) * (c.lungeTimer > 0 ? 18 : 8);
    }

    /** Phase 4: Distinct Story Guest AI (Support / Striker / Guard / Caster / Tinker) + Revive Recovery */
    _updateStoryGuest(dt) {
      const g = this.storyGuest;
      if (!g) return;
      const p = this.player;
      g.bobPhase += dt * 5.2;
      g.actionCd = Math.max(0, (g.actionCd || 0) - dt);
      g.supportCd = Math.max(0, (g.supportCd || 0) - dt);
      g.syncCd = Math.max(0, (g.syncCd || 0) - dt);
      g.lungeTimer = Math.max(0, (g.lungeTimer || 0) - dt);
      g.invuln = Math.max(0, (g.invuln || 0) - dt);
      g.hitFlash = Math.max(0, (g.hitFlash || 0) - dt);
      // Smooth elastic squash-and-stretch settle back to (1, 1)
      const settle = Math.min(1, dt * 11);
      g.scaleX = (g.scaleX || 1) + (1 - (g.scaleX || 1)) * settle;
      g.scaleY = (g.scaleY || 1) + (1 - (g.scaleY || 1)) * settle;

      // Downed revive loop: standing near your Story Guest restores them in 1.2s
      if (g.downed) {
        const distHero = Math.hypot(p.x - g.x, p.z - g.z);
        if (distHero <= 78) {
          g.reviveProgress = Math.min(1.2, (g.reviveProgress || 0) + dt);
          if (g.reviveProgress >= 1.2) {
            g.downed = false;
            g.reviveProgress = 0;
            g.hp = Math.round(g.maxHp * 0.65);
            g.invuln = 1.6;
            this._spawnBurst(g.x, g.z, 18, g.accent || '#ffe066', 14);
            this._spawnFloatingText(g.x, g.z - 54, `${g.icon} REVIVED!`, '#ffe066', true);
            if (this.audio && this.audio.playHeal) this.audio.playHeal();
          }
        } else {
          g.reviveProgress = Math.max(0, (g.reviveProgress || 0) - dt * 0.5);
        }
        return;
      }

      // Passive gentle recovery outside direct danger
      if (g.hp < g.maxHp) {
        g.hp = Math.min(g.maxHp, g.hp + dt * 1.1);
      }

      const nearest = this._pickTacticalTarget(g.x, g.z, 420);
      const nearestDist = nearest ? Math.hypot(nearest.x - g.x, nearest.z - g.z) : Infinity;

      // Role-specific positioning target
      let tx = p.x - p.facing * 88;
      let tz = clamp(p.z + 18, this.arenaMinZ, this.arenaMaxZ);
      if (nearest) {
        if (g.role === 'guard') {
          tx = (p.x + nearest.x) * 0.5;
          tz = clamp(nearest.z, this.arenaMinZ, this.arenaMaxZ);
        } else if (g.role === 'striker' || g.role === 'tinker') {
          tx = nearest.x + (g.x < nearest.x ? -52 : 52);
          tz = clamp(nearest.z, this.arenaMinZ, this.arenaMaxZ);
        } else if (g.role === 'caster') {
          tx = clamp(nearest.x + (g.x < nearest.x ? -165 : 165), ARENA.minX, this.arenaMaxX);
          tz = clamp(nearest.z, this.arenaMinZ, this.arenaMaxZ);
        }
      }

      const dx = tx - g.x;
      const dz = tz - g.z;
      const dist = Math.hypot(dx, dz);
      const speed = g.role === 'caster' || g.role === 'striker' ? 168 : 148;
      if (dist > 14) {
        g.x = clamp(g.x + (dx / dist) * speed * dt, ARENA.minX, this.arenaMaxX);
        g.z = clamp(g.z + (dz / dist) * speed * 0.72 * dt, this.arenaMinZ, this.arenaMaxZ);
        g.facing = dx >= 0 ? 1 : -1;
      } else if (nearest) {
        g.facing = nearest.x >= g.x ? 1 : -1;
      }

      // Role support aura / tea heal / bard ST boost
      if (g.supportCd <= 0) {
        if (g.role === 'support' && p.hp < p.maxHp * 0.88) {
          g.supportCd = g.baseSupportCd;
          g.scaleX = 1.18;
          g.scaleY = 0.86;
          const healAmt = 10 + Math.floor((g.level || 1) * 1.5);
          p.hp = Math.min(p.maxHp, p.hp + healAmt);
          p.st = Math.min(100, p.st + 6);
          this._spawnBurst(p.x, p.z, 16, g.accent || '#7ef2a6', 10);
          const lbl = g.id === 'sister_prism' ? `${g.icon} +${healAmt} PRISM WARD!` : `${g.icon} +${healAmt} HP TEA!`;
          this._spawnFloatingText(g.x, g.z - 52, lbl, g.accent || '#7ef2a6', false);
          if (this.audio && this.audio.playHeal) this.audio.playHeal();
        } else if (g.role === 'caster') {
          g.supportCd = g.baseSupportCd;
          p.st = Math.min(100, p.st + 8);
          this._spawnFloatingText(g.x, g.z - 52, `${g.icon} ♪ +8 ST ARIA`, '#c8f2ff', false);
        } else if (g.role === 'guard' && p.hp < p.maxHp) {
          g.supportCd = g.baseSupportCd;
          p.hp = Math.min(p.maxHp, p.hp + 6);
          this._spawnFloatingText(g.x, g.z - 52, `${g.icon} LILY GUARD!`, '#a8e6cf', false);
        }
      }

      // Distinct Guest Attack Action
      if (nearest && g.actionCd <= 0) {
        const range = g.role === 'caster' || g.role === 'striker' ? 235 : 88;
        if (nearestDist <= range && Math.abs(nearest.z - g.z) <= 54) {
          const tpGuest = this.tacticsProfile;
          const guestCdScale = (tpGuest ? (tpGuest.attackCdMult || 1.0) : 1.0) * (tpGuest && tpGuest.hasBossBreakPunish && nearest.isBoss && nearest.breakTimer > 0 ? 0.75 : 1.0);
          g.actionCd = g.baseActionCd * guestCdScale;
          g.lungeTimer = 0.24;
          g.facing = nearest.x >= g.x ? 1 : -1;
          const guestDmg = this._applyTacticsAllyDamage(g.atk, nearest);
          if (g.role === 'caster' || g.role === 'striker') {
            this.projectiles.push({
              fromPlayer: true,
              x: g.x + g.facing * 18,
              z: g.z,
              vx: g.facing * (g.role === 'caster' ? 350 : 290),
              vz: 0,
              dmg: guestDmg,
              color: g.accent || g.color,
              glyph: g.role === 'caster' ? '♪' : '🔥',
              life: 1.0,
            });
          } else {
            this._damageEnemy(nearest, guestDmg, g.facing, false, false, {
              breaksGuard: g.role === 'tinker',
            });
            if (g.role === 'tinker' && nearest.isBoss) {
              nearest.stagger = (nearest.stagger || 0) + 14;
              this._spawnFloatingText(g.x, g.z - 54, '⚙ +STAGGER!', '#ffe066', false);
            } else if (g.role === 'guard') {
              nearest.state = 'stun';
              nearest.stateTimer = Math.max(nearest.stateTimer || 0, 0.35);
            }
          }
          this._spawnBurst(g.x + g.facing * 14, g.z - 16, 12, g.accent || g.color, 6);
        }
      }
    }

    _updateGolem(dt) {
      const g = this.golem;
      if (!g) return;
      const p = this.player;
      g.attackCd = Math.max(0, g.attackCd - dt);
      g.punchAnim = Math.max(0, g.punchAnim - dt);
      g.marchPhase += dt * 6.5;

      // Repair Pulse Logic Block: periodic emerald heal for Hero every 5s
      if ((g.healPulse || 0) > 0 && p.hp > 0) {
        g.healPulseTimer = (g.healPulseTimer !== undefined ? g.healPulseTimer : 5.0) - dt;
        if (g.healPulseTimer <= 0) {
          g.healPulseTimer = 5.0;
          const healAmt = Math.max(1, Math.round(g.healPulse));
          p.hp = Math.min(p.maxHp, p.hp + healAmt);
          this._spawnBurst(p.x, p.z, 8, '#52e5a8', 12);
          this._spawnFloatingText(g.x, g.z - 62, `💚 +${healAmt} REPAIR PULSE!`, '#52e5a8', false);
        }
      }

      const target = this._pickTacticalTarget(g.x, g.z, 380);
      const tpG = this.tacticsProfile;
      const gCdScale = (tpG ? (tpG.attackCdMult || 1.0) : 1.0) * (tpG && tpG.hasBossBreakPunish && target && target.isBoss && target.breakTimer > 0 ? 0.75 : 1.0);

      let tx = p.x - p.facing * 72;
      let tz = clamp(p.z - 22, this.arenaMinZ, this.arenaMaxZ);

      const odMult = g.tier >= 3 ? 0.75 : 1.0; // Tier 3 Adamant Golem Overdrive (+25% faster attacks!)
      const gridAtkBonus = g.atkBonus || 0;
      const useBeam = g.logic === 'laser' || Boolean(g.hasBeam);
      const awardDynamoSt = () => {
        if ((g.stChargeBonus || 0) > 0) {
          p.st = Math.min(100, (p.st || 0) + g.stChargeBonus);
          this._spawnFloatingText(p.x, p.z - 64, `🔋 +${g.stChargeBonus} ST`, '#ffe066', false);
        }
      };
      if (target) {
        if (useBeam) {
          tx = clamp(target.x + (g.x < target.x ? -180 : 180), ARENA.minX, this.arenaMaxX);
          tz = target.z;
          const dxE = Math.abs(target.x - g.x);
          const dzE = Math.abs(target.z - g.z);
          if (dxE <= 265 && dzE <= 42 && g.attackCd <= 0) {
            g.attackCd = 1.9 * odMult * gCdScale;
            g.punchAnim = 0.30;
            g.facing = target.x >= g.x ? 1 : -1;
            const tamerMult = (this.heroStats && this.heroStats.allyAtkMult) || 1.0;
            const dmg = this._applyTacticsAllyDamage(Math.round((12 + g.tier * 4 + gridAtkBonus) * tamerMult), target);
            this.projectiles.push({
              fromPlayer: true,
              piercing: true,
              hitIds: new Set(),
              x: g.x + g.facing * 24,
              z: g.z,
              vx: g.facing * 450,
              vz: 0,
              dmg,
              bonusStagger: g.staggerBonus || 0,
              gravitySlow: g.gravitySlow || 0,
              color: '#48e5e0',
              glyph: '⚡',
              life: 1.25,
            });
            awardDynamoSt();
            if (this.audio && this.audio.playGolemLaser) this.audio.playGolemLaser();
            this._spawnFloatingText(g.x, g.z - 56, '⚡ LOGIC BEAM!', '#72efdd', false);
          }
        } else if (g.logic === 'guardian') {
          tx = target.x + (g.x < target.x ? -58 : 58);
          tz = target.z;
          const dToE = Math.hypot(target.x - g.x, target.z - g.z);
          if (dToE <= 108 && g.attackCd <= 0) {
            g.attackCd = 2.15 * odMult * gCdScale;
            g.punchAnim = 0.34;
            g.facing = target.x >= g.x ? 1 : -1;
            const tamerMult = (this.heroStats && this.heroStats.allyAtkMult) || 1.0;
            const dmg = this._applyTacticsAllyDamage(Math.round((10 + g.tier * 4 + gridAtkBonus) * tamerMult), target);
            this.shake = Math.max(this.shake, 5.5);
            if (this.audio && this.audio.playGolemPunch) this.audio.playGolemPunch();
            this._spawnBurst(g.x, g.z, 10, '#72efdd', 14);
            this._spawnFloatingText(g.x, g.z - 56, '🛡 AEGIS SLAM!', '#98f5e1', true);
            awardDynamoSt();
            for (const foe of this.enemies) {
              if (foe.hp <= 0) continue;
              if (Math.abs(foe.x - g.x) <= 115 && Math.abs(foe.z - g.z) <= 68) {
                this._damageEnemy(foe, dmg, foe.x >= g.x ? 1 : -1, true, true);
                foe.state = 'stun';
                foe.stateTimer = Math.max(foe.stateTimer, 1.4);
                if ((g.gravitySlow || 0) > 0) {
                  foe.chillTimer = Math.max(foe.chillTimer || 0, g.gravitySlow);
                }
                if ((g.staggerBonus || 0) > 0 && foe.isBoss && foe.maxStagger > 0 && foe.breakTimer <= 0 && foe.hp > 0) {
                  foe.stagger = Math.min(foe.maxStagger, (foe.stagger || 0) + g.staggerBonus);
                  if (foe.stagger >= foe.maxStagger) this._triggerBossBreak(foe);
                }
              }
            }
          }
        } else {
          // Striker: heavy Rocket Punch melee assault
          tx = target.x + (g.x < target.x ? -44 : 44);
          tz = target.z;
          const dToE = Math.hypot(target.x - g.x, target.z - g.z);
          if (dToE <= 68 && g.attackCd <= 0) {
            g.attackCd = 1.65 * odMult;
            g.punchAnim = 0.28;
            g.facing = target.x >= g.x ? 1 : -1;
            const tamerMult = (this.heroStats && this.heroStats.allyAtkMult) || 1.0;
            const dmg = Math.round((14 + g.tier * 5 + gridAtkBonus) * tamerMult);
            if (this.audio && this.audio.playGolemPunch) this.audio.playGolemPunch();
            this._damageEnemy(target, dmg, g.facing, true, false);
            if ((g.gravitySlow || 0) > 0) {
              target.chillTimer = Math.max(target.chillTimer || 0, g.gravitySlow);
            }
            if ((g.staggerBonus || 0) > 0 && target.isBoss && target.maxStagger > 0 && target.breakTimer <= 0 && target.hp > 0) {
              target.stagger = Math.min(target.maxStagger, (target.stagger || 0) + g.staggerBonus);
              if (target.stagger >= target.maxStagger) this._triggerBossBreak(target);
            }
            awardDynamoSt();
            this._spawnFloatingText(g.x, g.z - 56, '🥊 ROCKET PUNCH!', '#ffd166', false);
          }
        }
      }

      const dx = tx - g.x;
      const dz = tz - g.z;
      const len = Math.hypot(dx, dz);
      if (len > 8) {
        const moveX = 116 + (g.speedBonus || 0) * 1.4;
        const moveZ = 86 + (g.speedBonus || 0);
        g.x = clamp(g.x + (dx / len) * moveX * dt, ARENA.minX, this.arenaMaxX);
        g.z = clamp(g.z + (dz / len) * moveZ * dt, this.arenaMinZ, this.arenaMaxZ);
        if (Math.abs(dx) > 4) g.facing = dx > 0 ? 1 : -1;
      }
    }

    _updatePlayer2(dt, p2Inp) {
      const p2 = this.player2;
      if (!p2) return;
      p2.dashCd = Math.max(0, p2.dashCd - dt);
      p2.invuln = Math.max(0, p2.invuln - dt);
      if (p2.slashVisual) {
        p2.slashVisual.timer -= dt;
        if (p2.slashVisual.timer <= 0) p2.slashVisual = null;
      }
      if (p2.reviveTimer > 0) {
        p2.reviveTimer = Math.max(0, p2.reviveTimer - dt);
        if (p2.reviveTimer <= 0) {
          p2.hp = Math.round(p2.maxHp * 0.5);
          this._spawnFloatingText(p2.x, p2.z - 42, 'Lumi Revived!', '#8fd3ff', false);
        }
        return;
      }
      const inp = p2Inp || {};
      if (inp.dash && p2.dashCd <= 0) {
        p2.state = 'dash';
        p2.stateTimer = 0.20;
        p2.dashCd = 0.55;
        p2.invuln = 0.28;
        const len = Math.hypot(inp.moveX || 0, inp.moveZ || 0);
        p2.dashVx = len > 0 ? ((inp.moveX || 0) / len) * 410 : p2.facing * 410;
        p2.dashVz = len > 0 ? ((inp.moveZ || 0) / len) * 200 : 0;
        if (this.audio) this.audio.playDash();
      } else if ((inp.heavy || inp.light) && p2.state !== 'attack' && p2.state !== 'heavy' && p2.state !== 'dash') {
        const isHeavy = Boolean(inp.heavy);
        p2.state = isHeavy ? 'heavy' : 'attack';
        p2.stateTimer = isHeavy ? 0.30 : 0.20;
        p2.hitIds.clear();
        p2.x = clamp(p2.x + p2.facing * (isHeavy ? 18 : 10), ARENA.minX, this.arenaMaxX);
        p2.slashVisual = {
          kind: isHeavy ? 'heavy' : 'light',
          timer: p2.stateTimer,
          maxTimer: p2.stateTimer,
          range: isHeavy ? 100 : 78,
          color: '#7cc7f2',
        };
        if (this.audio) this.audio.playSlash(isHeavy);
      }

      if (p2.state === 'dash') {
        p2.stateTimer -= dt;
        p2.x = clamp(p2.x + p2.dashVx * dt, ARENA.minX, this.arenaMaxX);
        p2.z = clamp(p2.z + p2.dashVz * dt, this.arenaMinZ, this.arenaMaxZ);
        if (p2.stateTimer <= 0) p2.state = 'idle';
        return;
      }
      if (p2.state === 'attack' || p2.state === 'heavy') {
        p2.stateTimer -= dt;
        const isHeavy = p2.state === 'heavy';
        const range = isHeavy ? 100 : 78;
        const dmg = Math.round(this.heroStats.totalAtk * (isHeavy ? 1.25 : 0.85));
        for (const e of this.enemies) {
          if (e.hp <= 0 || p2.hitIds.has(e.id)) continue;
          const dx = (e.x - p2.x) * p2.facing;
          if (dx >= -14 && dx <= range && Math.abs(e.z - p2.z) <= ARENA.depthHitTol) {
            p2.hitIds.add(e.id);
            this._damageEnemy(e, dmg, p2.facing, isHeavy, false);
          }
        }
        if (p2.stateTimer <= 0) p2.state = 'idle';
        return;
      }

      const mx = inp.moveX || 0;
      const mz = inp.moveZ || 0;
      if (mx !== 0 || mz !== 0) {
        const len = Math.hypot(mx, mz);
        p2.x = clamp(p2.x + (mx / len) * 212 * dt, ARENA.minX, this.arenaMaxX);
        p2.z = clamp(p2.z + (mz / len) * 140 * dt, this.arenaMinZ, this.arenaMaxZ);
        if (mx !== 0) p2.facing = mx > 0 ? 1 : -1;
        p2.state = 'move';
        p2.animPhase += dt * 10.5;
      } else {
        p2.state = 'idle';
        p2.animPhase += dt * 3.0;
      }
      // 5-Node Verlet Cloth Physics Ribbon for P2 Lumi's cerulean starlight cape!
      if (!Array.isArray(p2.ribbonNodes) || p2.ribbonNodes.length !== 5) {
        p2.ribbonNodes = Array.from({ length: 5 }, (_, si) => ({
          x: p2.x - (p2.facing || 1) * (10 + si * 8),
          y: p2.z - (p2.y || 0) - 52 + si * 4,
        }));
      } else {
        p2.ribbonNodes[0].x = p2.x - (p2.facing || 1) * 8;
        p2.ribbonNodes[0].y = p2.z - (p2.y || 0) - 52;
        const wind = -(p2.facing || 1) * (p2.state === 'dash' ? 14 : p2.state === 'move' ? 10 : 6);
        const rate = Math.min(1, dt * 19);
        for (let si = 1; si < p2.ribbonNodes.length; si++) {
          const prev = p2.ribbonNodes[si - 1];
          const cur = p2.ribbonNodes[si];
          const flutter = Math.sin((this.time || 0) * 11 + si * 1.1) * (p2.state === 'move' ? 3.5 : 1.8);
          cur.x += (prev.x + wind - cur.x) * rate;
          cur.y += (prev.y + 3.2 + flutter - cur.y) * rate;
        }
      }
    }

    _updateSynchro() {
      const p = this.player;
      const dPet = Math.hypot(p.x - this.companion.x, p.z - this.companion.z);
      const dGolem = this.golem ? Math.hypot(p.x - this.golem.x, p.z - this.golem.z) : Infinity;
      const dGuest = this.storyGuest && !this.storyGuest.downed
        ? Math.hypot(p.x - this.storyGuest.x, p.z - this.storyGuest.z)
        : Infinity;
      const dP2 = this.player2 && this.player2.reviveTimer <= 0
        ? Math.hypot(p.x - this.player2.x, p.z - this.player2.z)
        : Infinity;
      const wasActive = this.synchroActive;
      const minD = Math.min(dP2, dPet, dGolem, dGuest);
      if (minD <= 88) {
        this.synchroActive = true;
        if (dP2 <= 86 && dP2 === minD) this.synchroTarget = 'p2';
        else if (dGuest <= 88 && dGuest === minD) this.synchroTarget = 'guest';
        else if (dGolem <= 88 && dGolem === minD) this.synchroTarget = 'golem';
        else this.synchroTarget = 'pet';
        if (!wasActive && this.time > 0.3) {
          const synchActor = this.synchroTarget === 'guest' && this.storyGuest ? this.storyGuest : this.companion;
          this._spawnFloatingText((p.x + synchActor.x) / 2, p.z - 42, '♥ SYNCHRO!', '#ffd1dc', false);
        }
      } else {
        this.synchroActive = false;
        this.synchroTarget = null;
      }
    }

    _updateEnemies(dt) {
      const p = this.player;
      for (const e of this.enemies) {
        if (e.hp <= 0) continue;
        const animRate = e.state === 'lunge' ? 12.5 : e.state === 'windup' ? 9.5 : e.state === 'stun' ? 3.0 : 6.4;
        e.animPhase += dt * animRate;
        e.hitFlash = Math.max(0, e.hitFlash - dt);
        e.chillTimer = Math.max(0, e.chillTimer - dt);
        if ((e.impactSquash || 0) > 0) e.impactSquash = Math.max(0, e.impactSquash - dt);
        if ((e.spawnAnim || 0) > 0) {
          const prevSpawn = e.spawnAnim;
          e.spawnAnim = Math.max(0, e.spawnAnim - dt);
          if (e.isBoss && prevSpawn > 0 && e.spawnAnim === 0) {
            // Boss Grand Entrance Skyward Touchdown Shockwave!
            if (!Array.isArray(this.groundImpacts)) this.groundImpacts = [];
            this.groundImpacts.push({ x: e.x, z: e.z + 4, radius: 118, heavy: true, color: '#ffe066', life: 0.44, maxLife: 0.44, seed: 0.25 });
            this.shake = Math.max(this.shake || 0, 5.5);
          }
        }
        if ((e.phaseTransformTimer || 0) > 0) e.phaseTransformTimer = Math.max(0, e.phaseTransformTimer - dt);
        if ((e.hitRecoil || 0) > 0) e.hitRecoil = Math.max(0, e.hitRecoil - dt * 5.2);
        if ((e.weaknessFlashTimer || 0) > 0) e.weaknessFlashTimer = Math.max(0, e.weaknessFlashTimer - dt);
        if ((e.turnSquash || 0) > 0) e.turnSquash = Math.max(0, e.turnSquash - dt);
        if (e.prevFacing !== undefined && e.facing !== e.prevFacing) {
          e.turnSquash = 0.11;
        }
        e.prevFacing = e.facing;
        const signedDx = e.x - (e.prevX !== undefined ? e.prevX : e.x);
        const movedDx = Math.abs(signedDx);
        e.prevX = e.x;
        const instantVx = signedDx / Math.max(0.001, dt);
        e.velLean = (e.velLean || 0) + (clamp(instantVx * 0.015, -5.5, 5.5) - (e.velLean || 0)) * Math.min(1, dt * 10);
        const instantSpd = Math.min(1.5, movedDx / Math.max(0.001, dt * Math.max(40, e.speed || 70)));
        e.moveSpeedNorm = (e.moveSpeedNorm || 0) + (instantSpd - (e.moveSpeedNorm || 0)) * Math.min(1, dt * 10);
        // Smooth pose crossfade morph (0 = idle, 0.58 = windup coil, 1.0 = active lunge/channel) + escalating windupProg (0..1)
        const poseTarget = (e.state === 'lunge' || e.state === 'channel_heal') ? 1.0 : e.state === 'windup' ? 0.58 : 0.0;
        const poseRate = (e.state === 'lunge') ? 22 : 9.5;
        e.poseBlend = (e.poseBlend || 0) + (poseTarget - (e.poseBlend || 0)) * Math.min(1, dt * poseRate);
        if (e.state === 'windup') {
          const wTotal = Math.max(0.12, e.windupSec || 0.45);
          e.windupProg = clamp(1 - (e.stateTimer || 0) / wTotal, 0, 1);
        } else {
          e.windupProg = Math.max(0, (e.windupProg || 0) - dt * 8);
        }
        // Live 5-Node Verlet Royal Mantle / Mane / Silk Ribbon / Tendril Physics for 14 Monumental Bosses!
        if (e.isBoss && (e.type === 'lord_brambelot' || e.type === 'dread_lord_malakor' || e.type === 'grand_lich_mordecai' || e.type === 'flame_abbot_ignis' || e.type === 'eclipse_empress_nyx' || e.type === 'mirror_phantom_noir' || e.type === 'infinite_mana_emperor' || e.type === 'mana_sovereign_radiance' || e.type === 'world_eater_fenrir' || e.type === 'crystal_wyrm_veloria' || e.type === 'abyssal_kraken_thalassa' || e.type === 'leviathan_empress_scyla' || e.type === 'seraphina_mana_avatar' || e.type === 'celestial_archon_seraphiel')) {
          const cAx = e.x - (e.facing || -1) * 14;
          const cAy = e.z - (e.y || 0) - 96;
          if (!Array.isArray(e.capeNodes) || e.capeNodes.length !== 5) {
            e.capeNodes = Array.from({ length: 5 }, (_, ci) => ({ x: cAx - (e.facing || -1) * ci * 12, y: cAy + ci * 11 }));
          } else {
            e.capeNodes[0].x = cAx;
            e.capeNodes[0].y = cAy;
            const cWind = -(e.facing || -1) * (e.state === 'lunge' ? 22 : e.state === 'windup' ? 14 : 10);
            const cRate = Math.min(1, dt * 16);
            for (let ci = 1; ci < e.capeNodes.length; ci++) {
              const prev = e.capeNodes[ci - 1];
              const cur = e.capeNodes[ci];
              const fl = Math.sin(this.time * (e.state === 'lunge' ? 14 : 6.2) - ci * 0.9) * (e.state === 'lunge' ? 6.0 : 3.5);
              cur.x += (prev.x + cWind - cur.x) * cRate;
              cur.y += (prev.y + 11.5 + fl - cur.y) * cRate;
              const dx = cur.x - prev.x;
              const dy = cur.y - prev.y;
              const dist = Math.hypot(dx, dy) || 1;
              if (dist > 19) {
                cur.x = prev.x + (dx / dist) * 19;
                cur.y = prev.y + (dy / dist) * 19;
              }
            }
          }
        }
        // Element-matched enemy footstep & lunge trail particles (fire embers, aqua droplets, shadow wisps, starlight motes!)
        const elTrailColor = e.element === 'fire' ? '#ff7b47'
          : e.element === 'water' ? '#72efdd'
          : e.element === 'dark' ? '#c77dff'
          : e.element === 'light' ? '#ffe066'
          : e.element === 'wind' ? '#b8f2e6'
          : '#e5d4b7';
        if (e.state === 'lunge' || ((e.y || 0) <= 2 && e.moveSpeedNorm > 0.35 && (e.isBoss || e.radius >= 24 || e.element !== 'earth'))) {
          e.stepDustCd = (e.stepDustCd || 0) - dt;
          if (e.stepDustCd <= 0) {
            e.stepDustCd = e.state === 'lunge' ? 0.10 : (e.isBoss ? 0.32 : 0.40);
            if (e.isBoss && e.state !== 'lunge' && (e.type === 'lord_brambelot' || e.type === 'solar_colossus_helios' || e.type === 'world_eater_fenrir' || e.type === 'chrono_sphinx_aeon' || e.type === 'mirror_phantom_noir')) {
              if (!Array.isArray(this.groundImpacts)) this.groundImpacts = [];
              this.groundImpacts.push({
                x: e.x, z: e.z + 4, radius: 46, heavy: false,
                color: elTrailColor, life: 0.28, maxLife: 0.28, seed: (e.x || 0) * 0.04,
              });
              if (!Array.isArray(this.footprints)) this.footprints = [];
              this.footprints.push({
                x: e.x, z: e.z + 5, facing: e.facing || -1, kind: 'boss_claw',
                color: elTrailColor, life: 1.9, maxLife: 1.9,
              });
              if (this.footprints.length > 48) this.footprints.shift();
            }
            this.particles.push({
              x: e.x - (e.facing || -1) * (e.isBoss ? 14 : 8),
              z: e.z + 4,
              y: e.state === 'lunge' ? 16 : 2,
              vx: -(e.facing || -1) * ((e.state === 'lunge' ? 28 : 12) + Math.random() * 16),
              vy: (e.state === 'lunge' ? 22 : 14) + Math.random() * 12,
              life: e.state === 'lunge' ? 0.24 : 0.30,
              maxLife: e.state === 'lunge' ? 0.24 : 0.30,
              color: elTrailColor,
              size: e.isBoss ? 4.4 : (e.state === 'lunge' ? 3.2 : 2.6),
            });
          }
        }
        if (e.displayHp === undefined) e.displayHp = e.hp;
        if (e.displayHp > e.hp) {
          e.displayHp = Math.max(e.hp, e.displayHp - e.maxHp * dt * 1.1);
        }
        if (e.breakTimer > 0) e.breakTimer = Math.max(0, e.breakTimer - dt);
        if (e.guardBrokenTimer > 0) e.guardBrokenTimer = Math.max(0, e.guardBrokenTimer - dt);
        if (e.poiseArmorTimer > 0) e.poiseArmorTimer = Math.max(0, e.poiseArmorTimer - dt);

        if (e.burnTimer > 0) {
          e.burnTimer -= dt;
          e.burnTick -= dt;
          if (e.burnTick <= 0) {
            e.burnTick = 0.6;
            e.hp = Math.max(0, e.hp - 4);
            this._spawnFloatingText(e.x, e.z - 30, '4🔥', '#ff7b47', false);
            if (e.hp <= 0) { this._onEnemyDefeated(e); continue; }
          }
        }

        if (e.isDummy) {
          // Sir Strawsworth stays planted on X/Z in the dojo, with damped spring-pendulum physics & recoil poseBlend!
          e.x = 620;
          e.z = 360;
          e.vx = 0;
          const dAccel = -165 * (e.dummyAngle || 0) - 9.5 * (e.dummyVel || 0);
          e.dummyVel = (e.dummyVel || 0) + dAccel * dt;
          e.dummyAngle = clamp((e.dummyAngle || 0) + e.dummyVel * dt, -0.55, 0.55);
          const dummyRecoil = (e.hitFlash > 0 || Math.abs(e.dummyAngle || 0) > 0.09) ? 1.0 : 0.0;
          e.poseBlend = (e.poseBlend || 0) + (dummyRecoil - (e.poseBlend || 0)) * Math.min(1, dt * 18);
          if (e.y > 0 || e.vy > 0) {
            e.y += e.vy * dt;
            e.vy -= 560 * dt;
            if (e.y < 0) { e.y = 0; e.vy = 0; }
          }
          if (this.comboTrial && this.comboTrial.sparringMode === 'reaction') {
            const heroEl = this.trialTempElement || (this.heroState && this.heroState.weapon && this.heroState.weapon.infusedElement);
            if (heroEl === 'water') {
              e.burnTimer = Math.max(e.burnTimer || 0, 3.0);
              e.burnTick = 99.0;
            } else {
              e.chillTimer = Math.max(e.chillTimer || 0, 3.0);
            }
          }
          if (this.player.st < 100) this.player.st = Math.min(100, this.player.st + dt * 18);
          continue;
        }
        if (Math.abs(e.vx) > 2) {
          const nextX = e.x + e.vx * dt;
          if (!e.isBoss && Math.abs(e.vx) > 95 && (nextX <= ARENA.minX + 2 || nextX >= this.arenaMaxX - 2)) {
            // Elastic Arena Wall-Slam Rebound + Wall-Impact Starburst!
            const wallDir = nextX <= ARENA.minX + 2 ? 1 : -1;
            e.x = clamp(nextX, ARENA.minX, this.arenaMaxX);
            e.vx = wallDir * Math.min(135, Math.abs(e.vx) * 0.48);
            e.impactSquash = 0.20;
            e.impactHeavy = true;
            e.hitRecoil = 0.85;
            e.hitDir = wallDir;
            if (!Array.isArray(this.impactSparks)) this.impactSparks = [];
            this.impactSparks.push({ x: e.x, z: e.z, y: (e.y || 0) + 32, dir: wallDir, color: '#ffe066', isCrit: false, isHeavy: true, life: 0.22, maxLife: 0.22, seed: 1.7 });
          } else {
            e.x = clamp(nextX, ARENA.minX, this.arenaMaxX);
            e.vx *= Math.pow(0.06, dt);
          }
          if ((e.y || 0) <= 2 && Math.abs(e.vx) > 65 && Math.random() < 0.45) {
            this.particles.push({
              x: e.x, z: e.z + 4, y: 2,
              vx: -Math.sign(e.vx) * (18 + Math.random() * 20), vy: 18 + Math.random() * 14,
              life: 0.24, maxLife: 0.24, color: '#e5d4b7', size: 3.0,
            });
          }
        }
        if (e.y > 0 || e.vy > 0) {
          const prevVy = e.vy;
          e.y += e.vy * dt;
          e.vy -= 560 * dt;
          e.airTumble = clamp((e.airTumble || 0) + dt * (e.vy > 0 ? -5.8 : 6.4), -0.68, 0.68);
          if (e.y <= 0) {
            e.y = 0;
            e.vy = 0;
            e.airTumble = 0;
            if (prevVy < -110) {
              // Elastic ground-impact bounce squash + floor impact shockwave + landing dust puff!
              e.impactSquash = 0.16;
              e.impactHeavy = false;
              if (!Array.isArray(this.groundImpacts)) this.groundImpacts = [];
              this.groundImpacts.push({
                x: e.x, z: e.z + 3, radius: 42, heavy: false,
                color: elTrailColor, life: 0.28, maxLife: 0.28, seed: (e.x || 0) * 0.05,
              });
              this.particles.push({
                x: e.x, z: e.z + 3, y: 2,
                vx: (Math.random() - 0.5) * 40, vy: 22,
                life: 0.28, maxLife: 0.28, color: elTrailColor, size: 3.6,
              });
            }
          }
        } else if (Math.abs(e.airTumble || 0) > 0.005) {
          e.airTumble *= Math.max(0, 1 - dt * 16);
        }

        if (e.state === 'stun') {
          e.stateTimer -= dt;
          if (e.stateTimer <= 0) e.state = 'chase';
          continue;
        }

        // Boss Special Attack & Telegraphed Arena Set-Pieces
        if (e.isBoss) {
          e.setPieceCd = (e.setPieceCd !== undefined ? e.setPieceCd : 2.6) - dt;
          const spSpec = Schemas.BOSS_SET_PIECES && Schemas.BOSS_SET_PIECES[e.type];
          if (spSpec && e.setPieceCd <= 0 && e.breakTimer <= 0) {
            e.setPieceCd = e.phase >= 2 ? 2.5 : 3.4;
            const hz = {
              id: `hz_${Math.round(this.time * 100)}_${e.id}`,
              bossId: e.id,
              name: spSpec.name,
              pattern: spSpec.pattern,
              color: spSpec.color,
              element: spSpec.element || e.element,
              telegraphTimer: spSpec.telegraphSec || 1.25,
              maxTelegraph: spSpec.telegraphSec || 1.25,
              activeTimer: 0,
              z: clamp(p.z, this.arenaMinZ + 16, this.arenaMaxZ - 16),
              halfZ: 34,
              dmg: Math.round(e.atk * 1.1),
              pillars: spSpec.pattern === 'cross_pillars'
                ? [
                    { x: clamp(p.x, ARENA.minX + 60, this.arenaMaxX - 60), z: clamp(p.z, this.arenaMinZ + 18, this.arenaMaxZ - 18), r: 54 },
                    { x: clamp(p.x - 165, ARENA.minX + 60, this.arenaMaxX - 60), z: 322, r: 50 },
                    { x: clamp(p.x + 165, ARENA.minX + 60, this.arenaMaxX - 60), z: 405, r: 50 },
                  ]
                : null,
            };
            this.arenaHazards.push(hz);
            this._spawnFloatingText(e.x, e.z - 76, `⚠ ${spSpec.name.toUpperCase()}!`, spSpec.color, true);
          }

          e.orbCd -= dt;
          if (e.orbCd <= 0 && e.state === 'chase') {
            if (e.isSuperboss) {
              // Blink across the lane in a flash of starlight!
              e.x = clamp(p.x + (e.x < p.x ? 190 : -190), ARENA.minX + 30, this.arenaMaxX - 30);
              e.z = clamp(p.z, this.arenaMinZ, this.arenaMaxZ);
              this._spawnBurst(e.x, e.z, 24, '#72efdd', 16);
              e.orbCd = e.phase === 3 ? 1.65 : e.phase === 2 ? 2.0 : 2.7;
              const orbCount = e.phase === 3 ? 8 : e.phase === 2 ? 6 : 4;
              for (let k = 0; k < orbCount; k++) {
                const ang = (Math.PI * 2 * k) / orbCount;
                this.projectiles.push({
                  fromPlayer: false,
                  element: e.element,
                  x: e.x,
                  z: e.z,
                  vx: Math.cos(ang) * 245,
                  vz: Math.sin(ang) * 155,
                  dmg: Math.round(e.atk * 0.9),
                  color: e.phase === 3 ? '#ffe066' : '#a88bff',
                  glyph: '🌟',
                  life: 2.5,
                });
              }
              this._spawnFloatingText(e.x, e.z - 70, e.phase === 3 ? 'JUMI STARBURST!' : 'PRISM BLINK!', '#9be0ff', true);
            } else {
              e.orbCd = e.phase === 3 ? 1.05 : e.phase === 2 ? 1.35 : 1.95;
              const spread =
                e.phase === 3
                  ? [-0.54, -0.36, -0.18, 0, 0.18, 0.36, 0.54]
                  : e.phase === 2
                    ? [-0.45, -0.22, 0, 0.22, 0.45]
                    : [-0.26, 0, 0.26];
              const dirX = p.x >= e.x ? 1 : -1;
              const orbColor = e.isFinale ? (e.phase === 3 ? '#ffe066' : '#72efdd') : '#ff6b8b';
              const orbGlyph = e.isFinale ? '✦' : '✿';
              for (const ang of spread) {
                this.projectiles.push({
                  fromPlayer: false,
                  element: e.element,
                  x: e.x + dirX * 26,
                  z: e.z,
                  vx: dirX * Math.cos(ang) * (e.phase >= 2 ? 255 : 210),
                  vz: Math.sin(ang) * 145,
                  dmg: Math.round(e.atk * 0.85),
                  color: orbColor,
                  glyph: orbGlyph,
                  life: 2.6,
                });
              }
              const callout = e.isFinale
                ? e.phase === 3 ? 'MANA NOVA!' : e.phase === 2 ? 'STAR TEMPEST!' : 'STARLIGHT VOLLEY!'
                : e.phase === 2 ? 'ROSE TEMPEST!' : 'ROSE VOLLEY!';
              this._spawnFloatingText(e.x, e.z - 68, callout, orbColor, true);
            }
          }
        }

        const chillMult = e.chillTimer > 0 ? 0.55 : 1.0;
        const dx = p.x - e.x;
        const dz = p.z - e.z;
        const dist = Math.hypot(dx, dz);

        // Milestone 3 Archetype: Z-Lane Kiting Mage
        if (e.role === 'kiting_mage') {
          e.facing = dx >= 0 ? 1 : -1;
          e.castCd = (e.castCd || 1.8) - dt;
          if (e.state === 'windup') {
            e.stateTimer -= dt;
            if (e.stateTimer <= 0) {
              const dirX = p.x >= e.x ? 1 : -1;
              for (const off of [-0.14, 0, 0.14]) {
                this.projectiles.push({
                  fromPlayer: false,
                  element: e.element || 'light',
                  x: e.x + dirX * 20,
                  z: e.z,
                  vx: dirX * Math.cos(off) * 265,
                  vz: Math.sin(off) * 105,
                  dmg: e.atk,
                  color: e.accent || '#a8d8ff',
                  glyph: '✧',
                  life: 2.2,
                });
              }
              this._spawnFloatingText(e.x, e.z - 48, '✧ ARCANE VOLLEY!', '#a8d8ff', false);
              e.castCd = 1.3;
              e.state = 'recover';
              e.stateTimer = 0.25;
            }
          } else if (e.state === 'recover') {
            e.stateTimer -= dt;
            if (e.stateTimer <= 0) e.state = 'chase';
          } else {
            // Kite horizontally to ~230px while lining up Z-lane
            const absX = Math.abs(dx);
            if (absX < 165) {
              e.x = clamp(e.x - e.facing * e.speed * 1.15 * chillMult * dt, ARENA.minX + 20, this.arenaMaxX - 20);
            } else if (absX > 310) {
              e.x = clamp(e.x + e.facing * e.speed * 0.9 * chillMult * dt, ARENA.minX + 20, this.arenaMaxX - 20);
            }
            if (Math.abs(dz) > 12) {
              e.z = clamp(e.z + Math.sign(dz) * e.speed * 0.85 * chillMult * dt, this.arenaMinZ, this.arenaMaxZ);
            }
            if (e.castCd <= 0 && Math.abs(dz) <= 44) {
              e.state = 'windup';
              e.stateTimer = e.windupSec || 0.55;
            }
          }
          continue;
        }

        // Milestone 3 Archetype: Healing / Summoner Sprite
        if (e.role === 'healer_summoner') {
          e.facing = dx >= 0 ? 1 : -1;
          e.castCd = (e.castCd || 2.0) - dt;
          if (e.state === 'channel_heal') {
            e.stateTimer -= dt;
            if (e.stateTimer <= 0) {
              const target = this.enemies.find((a) => a.id === e.channelTargetId && a.hp > 0) ||
                this.enemies.find((a) => a.hp > 0 && a.hp < a.maxHp);
              if (target) {
                const healAmt = 26;
                target.hp = Math.min(target.maxHp, target.hp + healAmt);
                this._spawnBurst(target.x, target.z, 20, '#80ed99', 16);
                this._spawnFloatingText(target.x, target.z - 46, `+${healAmt} HP 🌿`, '#80ed99', true);
              }
              e.castCd = 3.2;
              e.state = 'chase';
            }
            continue;
          }
          // Hover near backline
          if (Math.abs(dx) < 185) {
            e.x = clamp(e.x - e.facing * e.speed * chillMult * dt, ARENA.minX + 24, this.arenaMaxX - 24);
          }
          e.z = clamp(e.z + Math.sin(this.time * 2 + e.animPhase) * 35 * dt, this.arenaMinZ + 10, this.arenaMaxZ - 10);
          if (e.castCd <= 0) {
            const wounded = this.enemies
              .filter((a) => a.hp > 0 && a.hp < a.maxHp * 0.88)
              .sort((a, b) => a.hp / a.maxHp - b.hp / b.maxHp)[0];
            if (wounded) {
              e.state = 'channel_heal';
              e.stateTimer = 0.85;
              e.channelTargetId = wounded.id;
              this._spawnFloatingText(e.x, e.z - 52, '🌿 HEALING PULSE... (INTERRUPT!)', '#80ed99', true);
            } else if (this.enemies.filter((a) => a.hp > 0).length < 4 && (e.summonedCount || 0) < 1) {
              e.summonedCount = (e.summonedCount || 0) + 1;
              e.castCd = 3.8;
              const addDef = (Schemas.ENEMIES && Schemas.ENEMIES.thorn_wisp_add) || Schemas.ENEMIES.bramble_slime;
              const addX = clamp(e.x + e.facing * 55, ARENA.minX + 30, this.arenaMaxX - 30);
              const addInst = this._makeEnemyInstance(`sum_${e.id}_${e.summonedCount}`, addDef, addDef.maxHp, addDef.atk, addX, e.z, 2);
              this.enemies.push(addInst);
              this._spawnBurst(addX, e.z, 20, '#b5e48c', 16);
              this._spawnFloatingText(e.x, e.z - 52, '✨ SUMMONED THORN WISP!', '#b5e48c', true);
            } else {
              // Gentle defensive bolt if everyone is full HP and already summoned
              e.castCd = 2.4;
              this.projectiles.push({
                fromPlayer: false,
                element: 'earth',
                x: e.x + e.facing * 18,
                z: e.z,
                vx: e.facing * 230,
                vz: 0,
                dmg: e.atk,
                color: '#80ed99',
                glyph: '✿',
                life: 2.0,
              });
            }
          }
          continue;
        }

        if (e.state === 'chase') {
          e.facing = dx >= 0 ? 1 : -1;
          const trigX = e.isBoss ? 128 : 98;
          if (Math.abs(dx) <= trigX && Math.abs(dz) <= 28) {
            e.state = 'windup';
            e.stateTimer = e.isBoss && e.phase === 2 ? e.windupSec * 0.8 : e.windupSec;
            e.didHitThisLunge = false;
          } else if (dist > 1) {
            e.x = clamp(e.x + (dx / dist) * e.speed * chillMult * dt, ARENA.minX, this.arenaMaxX);
            e.z = clamp(e.z + (dz / dist) * (e.speed * 0.72) * chillMult * dt, this.arenaMinZ, this.arenaMaxZ);
          }
        } else if (e.state === 'windup') {
          e.stateTimer -= dt;
          if (e.stateTimer <= 0) {
            e.state = 'lunge';
            e.stateTimer = e.isBoss ? 0.34 : 0.26;
            e.vy = e.isBoss ? 90 : 110;
          }
        } else if (e.state === 'lunge') {
          e.stateTimer -= dt;
          e.x = clamp(e.x + e.facing * e.lungeSpeed * chillMult * dt, ARENA.minX, this.arenaMaxX);
          const hitR = e.isBoss ? 56 : 44;
          if (!e.didHitThisLunge && Math.abs(e.x - p.x) <= hitR && Math.abs(e.z - p.z) <= ARENA.depthHitTol) {
            e.didHitThisLunge = true;
            this._hitPlayer(e.atk, e, e.element);
          } else if (
            !e.didHitThisLunge &&
            this.companion &&
            !this.companion.downed &&
            Math.abs(e.x - this.companion.x) <= hitR &&
            Math.abs(e.z - this.companion.z) <= ARENA.depthHitTol
          ) {
            e.didHitThisLunge = true;
            this.damageCompanion(e.atk);
          } else if (
            !e.didHitThisLunge &&
            this.storyGuest &&
            !this.storyGuest.downed &&
            Math.abs(e.x - this.storyGuest.x) <= hitR &&
            Math.abs(e.z - this.storyGuest.z) <= ARENA.depthHitTol
          ) {
            e.didHitThisLunge = true;
            this.damageStoryGuest(e.atk);
          }
          if (e.stateTimer <= 0) {
            e.state = 'recover';
            e.stateTimer = e.isBoss && e.phase === 2 ? 0.20 : 0.28;
          }
        } else if (e.state === 'recover') {
          e.stateTimer -= dt;
          if (e.stateTimer <= 0) e.state = 'chase';
        }
      }
    }

    _updateProjectiles(dt) {
      const p = this.player;
      const kept = [];
      for (const pr of this.projectiles) {
        if (!Array.isArray(pr.trail)) pr.trail = [];
        pr.trail.push({ x: pr.x, z: pr.z });
        if (pr.trail.length > 6) pr.trail.shift();
        pr.x += pr.vx * dt;
        pr.z = clamp(pr.z + pr.vz * dt, this.arenaMinZ - 20, this.arenaMaxZ + 20);
        pr.life -= dt;
        if (pr.life <= 0 || pr.x < 10 || pr.x > (this.stageWidth || 960) - 10) continue;

        let consumed = false;
        if (pr.fromPlayer) {
          for (const prop of this.arenaProps || []) {
            if (prop.intact && Math.abs(prop.x - pr.x) <= 28 && Math.abs(prop.z - pr.z) <= 32) {
              this._smashProp(prop);
            }
          }
          for (const e of this.enemies) {
            if (e.hp <= 0) continue;
            if (pr.hitIds && pr.hitIds.has(e.id)) continue;
            if (Math.abs(e.x - pr.x) <= e.radius + 16 && Math.abs(e.z - pr.z) <= 32) {
              if (pr.hitIds) pr.hitIds.add(e.id);
              this._damageEnemy(e, pr.dmg, pr.vx >= 0 ? 1 : -1, false, true, {
                isFinisher: Boolean(pr.isFinisher),
                isCharged: Boolean(pr.isCharged),
              });
              if (pr.bonusStagger && e.isBoss && e.maxStagger > 0 && e.breakTimer <= 0 && e.hp > 0) {
                e.stagger = Math.min(e.maxStagger, (e.stagger || 0) + pr.bonusStagger);
                if (e.stagger >= e.maxStagger) this._triggerBossBreak(e);
              }
              if (pr.appliesBurn) {
                e.burnTimer = Math.max(e.burnTimer, 2.2);
                e.burnTick = 0.55;
              }
              if ((pr.gravitySlow || 0) > 0) {
                e.chillTimer = Math.max(e.chillTimer || 0, pr.gravitySlow);
              }
              if (!pr.piercing) {
                consumed = true;
                break;
              }
            }
          }
        } else {
          if (Math.abs(p.x - pr.x) <= 26 && Math.abs(p.z - pr.z) <= 28) {
            const parryWin = 0.24 + (this.heroStats.parryWindowBonus || 0);
            // Perfect Parry reflects boss orbs right back! Mirror Charm widens window & boosts DMG +50%!
            if (p.state === 'guard' && p.guardTime <= parryWin) {
              p.parryFlashTimer = 0.34;
              this.stats.parriesLanded += 1;
              this._recordTrialEvent('parry', 1);
              pr.fromPlayer = true;
              pr.vx = -pr.vx * 1.45;
              if (this.heroStats.parryWindowBonus > 0) pr.dmg = Math.round(pr.dmg * 1.5);
              pr.color = '#ffe066';
              p.st = Math.min(100, p.st + 25);
              if (this.audio) this.audio.playParry();
              this._spawnFloatingText(p.x, p.z - 52, '★ DEFLECT!', '#ffe66d', true);
            } else {
              this._hitPlayer(pr.dmg, null, pr.element);
              consumed = true;
            }
          }
        }
        if (!consumed) kept.push(pr);
      }
      this.projectiles = kept;
    }

    _hitPlayer(atkAmt, attackerEnemy, damageElement) {
      const p = this.player;
      if (p.invuln > 0) return;
      // Jump ability dodges low melee lunges from grounded regular enemies!
      if (attackerEnemy && !attackerEnemy.isBoss && (p.y || 0) > 26) return;

      // Guild Contract Affix: Frenzy Enrage (+25% Boss ATK below 50% HP)
      if (this.guildAffixes && this.guildAffixes.frenzyEnrage && attackerEnemy && attackerEnemy.isBoss && attackerEnemy.hp > 0 && attackerEnemy.hp < attackerEnemy.maxHp * 0.5) {
        atkAmt = Math.round(atkAmt * 1.25);
      }

      // Milestone 3: Active Counter Stance Riposte!
      if (p.state === 'counter_stance' && (p.counterStanceTimer || 0) > 0) {
        p.state = 'idle';
        p.counterStanceTimer = 0;
        p.parryFlashTimer = 0.34;
        p.invuln = 0.65;
        p.st = Math.min(100, p.st + 25);
        this.stats.parriesLanded += 1;
        this._recordTrialEvent('parry', 1);
        this._triggerJumiProcs('parry', attackerEnemy || null);
        const riposteDmg = Math.round((this.heroStats.totalAtk || 14) * 1.85);
        if (attackerEnemy && attackerEnemy.hp > 0) {
          this._damageEnemy(attackerEnemy, riposteDmg, p.facing, true, true, { breaksGuard: true, attackerX: p.x });
          attackerEnemy.state = 'stun';
          attackerEnemy.stateTimer = attackerEnemy.isBoss ? 1.0 : 1.4;
        } else {
          for (const e of this.enemies) {
            if (e.hp > 0 && Math.abs(e.x - p.x) <= 170 && Math.abs(e.z - p.z) <= 80) {
              this._damageEnemy(e, riposteDmg, e.x >= p.x ? 1 : -1, true, true, { breaksGuard: true });
            }
          }
        }
        this.hitstop = 0.08;
        this._addDirectionalShake(8, p.facing, 0.25);
        this._spawnGroundSigil(p.x, p.z, '#ffe066');
        this._spawnBurst(p.x, p.z, 22, '#ffe066', 22);
        if (this.audio && this.audio.playParry) this.audio.playParry();
        this._spawnFloatingText(p.x, p.z - 56, '⚡ COUNTER RIPOSTE! +25 ST!', '#ffe066', true);
        return;
      }

      if (p.state === 'guard') {
        if (!p.guardSessionCounted) {
          p.guardSessionCounted = true;
          this.recordAbilityUse('guard');
        }
        const swordParry = this.heroStats.weaponClass && this.heroStats.weaponClass.id === 'sword' ? 0.04 : 0;
        const parryWin = 0.16 + swordParry + (this.heroStats.parryWindowBonus || 0);
        if (p.guardTime <= parryWin) {
          p.parryFlashTimer = 0.34;
          if (!Array.isArray(this.groundImpacts)) this.groundImpacts = [];
          this.groundImpacts.push({ x: p.x + p.facing * 18, z: p.z + 3, radius: 66, heavy: true, color: '#ffe066', life: 0.34, maxLife: 0.34, seed: 0.5 });
          this.stats.parriesLanded += 1;
          this._recordTrialEvent('parry', 1);
          this._triggerJumiProcs('parry', attackerEnemy || null);
          this._triggerHeroClassParryTrait(p);
          this.triggerBossAspect('parry', attackerEnemy || null);
          this._triggerArmorTrait('parry', attackerEnemy || null);
          if (this.awakeningProfile && this.awakeningProfile.parryHeal > 0) {
            p.hp = Math.min(p.maxHp, p.hp + this.awakeningProfile.parryHeal);
            this._spawnFloatingText(p.x, p.z - 64, `+${this.awakeningProfile.parryHeal} HP 🛡`, '#98f5e1', false);
          }
          const stBonus = swordParry > 0 ? 40 : 30;
          p.st = Math.min(100, p.st + stBonus);
          if (attackerEnemy) {
            attackerEnemy.state = 'stun';
            attackerEnemy.stateTimer = attackerEnemy.isBoss ? 0.85 : 1.2;
            attackerEnemy.vx = -attackerEnemy.facing * 200;
            // Step 25: Elemental Parry Counter-Wave deals 1.4x Weapon ATK directly back to the attacker!
            const counterDmg = Math.round((this.heroStats.totalAtk || 14) * 1.4);
            this._damageEnemy(attackerEnemy, counterDmg, p.facing, true, true, { breaksGuard: true });
            if (attackerEnemy.isBoss && attackerEnemy.maxStagger > 0 && attackerEnemy.breakTimer <= 0 && attackerEnemy.hp > 0) {
              const bastionRank = (this.arcanaProfile && this.arcanaProfile.procs && this.arcanaProfile.procs.bastion_shockwave) || 0;
              const bastionExtra = bastionRank >= 3 ? 36 : bastionRank === 2 ? 26 : bastionRank === 1 ? 18 : 0;
              attackerEnemy.stagger = Math.min(attackerEnemy.maxStagger, (attackerEnemy.stagger || 0) + 38 + bastionExtra);
              if (attackerEnemy.stagger >= attackerEnemy.maxStagger) {
                this._triggerBossBreak(attackerEnemy);
              }
            }
          }
          this.hitstop = 0.075;
          this._addDirectionalShake(7, p.facing, 0.2);
          this.zoomPulse = 0.055 * (this.feelSettings.reducedFlash ? 0.4 : 1);
          this._triggerRumble(110, 0.55, 0.70);
          this._spawnGroundSigil(p.x, p.z, '#ffe066');
          if (this.audio) this.audio.playParry();
          this._spawnBurst(p.x + p.facing * 20, p.z, 22, '#ffe66d', 18);
          this._spawnFloatingText(p.x, p.z - 52, `★ PARRY COUNTER! +${stBonus} ST`, '#ffe66d', true);
          return;
        }
        const earthWeather = this.weather.id === 'earth' ? 0.9 : 1.0;
        const guardTraitMit = 1 - ((this.heroStats && this.heroStats.forgeTraits && this.heroStats.forgeTraits.guardMitBonus) || 0);
        const chip = Math.max(2, Math.round(atkAmt * 0.38 * earthWeather * guardTraitMit));
        p.hp = Math.max(0, p.hp - chip);
        p.st = Math.min(100, p.st + 6);
        p.invuln = 0.24;
        p.guardImpactTimer = 0.24;
        p.x = clamp(p.x - (p.facing || 1) * 12, ARENA.minX, this.arenaMaxX);
        this._spawnBurst(p.x + (p.facing || 1) * 18, p.z, 8, '#9fd8ff', 14);
        this._spawnFloatingText(p.x, p.z - 44, `GUARD -${chip}`, '#9fd8ff', false);
        this._triggerArmorTrait('guard', attackerEnemy || null);
        if (p.hp <= 0) {
          if (this.overworldMode) {
            this._rescueOverworldHero();
            return;
          }
          if (this.encounter.isDojo) {
            p.hp = p.maxHp;
            p.invuln = 0.6;
            this._spawnFloatingText(p.x, p.z - 54, '🥋 DOJO RECOVERY!', '#98f5e1', false);
          } else {
            this.status = 'defeat';
          }
        }
        return;
      }

      // Milestone 3: Forged Armor DEF & 8-Spirit Elemental Resistance mitigation
      const totalDef = (this.heroStats && this.heroStats.totalDef) || 0;
      const hitEl = damageElement || (attackerEnemy && attackerEnemy.element) || null;
      const resistPct = Math.min(60, ((hitEl && this.heroStats && this.heroStats.elementResistances && this.heroStats.elementResistances[hitEl]) || 0) + ((hitEl && this.armorSmithyProfile && this.armorSmithyProfile.elementResistances && this.armorSmithyProfile.elementResistances[hitEl]) || 0));
      const defReduction = Math.floor(totalDef * 0.35);
      const afterDef = Math.max(1, atkAmt - defReduction);
      const traitTakenMult = ((this.heroStats && this.heroStats.forgeTraits && this.heroStats.forgeTraits.dmgTakenMult) || 1.0) * (this.armorSmithyProfile && this.armorSmithyProfile.activeTraitId === 'draconic_poise' ? 0.80 : 1.0);
      let finalDmg = Math.max(1, Math.round(afterDef * (1 - Math.min(60, resistPct) / 100) * traitTakenMult));

      // Astral Jumi Regalia 3pc Trait: Jumi Prism Shield absorbs incoming damage before HP!
      if ((this.armorPrismShield || 0) > 0) {
        const absorbed = Math.min(this.armorPrismShield, finalDmg);
        this.armorPrismShield = Math.max(0, this.armorPrismShield - absorbed);
        finalDmg = Math.max(0, finalDmg - absorbed);
        this.stats.armorProcs = (this.stats.armorProcs || 0) + 1;
        this.armorVfx.push({ x: p.x, z: p.z, color: '#ae3ec9', life: 0.52, maxLife: 0.52 });
        this._spawnBurst(p.x, p.z, 20, '#e599f7', 16);
        this._spawnFloatingText(p.x, p.z - 64, this.armorPrismShield > 0 ? `💎 PRISM SHIELD -${absorbed} (${Math.round(this.armorPrismShield)} left)` : `💎 PRISM SHIELD SHATTERED!`, '#e599f7', true);
        if (finalDmg <= 0) {
          p.invuln = 0.28;
          return;
        }
      }

      p.hp = Math.max(0, p.hp - finalDmg);
      p.hitRecoil = 1.0;
      // Dojo & Sandbox Practice Mode: Hero never drops below 1 HP during practice drills!
      if (p.hp <= 0 && this.encounter.isDojo) {
        p.hp = p.maxHp;
        p.invuln = 0.6;
        this._spawnFloatingText(p.x, p.z - 56, '🥋 DOJO RECOVERY!', '#98f5e1', false);
        return;
      }
      if (p.hp <= 0 && this.sandboxOptions && this.sandboxOptions.practiceInvuln) {
        p.hp = 1;
        p.invuln = 0.55;
        this._spawnFloatingText(p.x, p.z - 56, '🛡 SANDBOX PRACTICE SAVE', '#b197fc', false);
        return;
      }
      // Major Arcana Proc: Phoenix of Mana Rebirth (1x/battle fatal hit survival!)
      const phoenixRank = (this.arcanaProfile && this.arcanaProfile.procs && this.arcanaProfile.procs.phoenix_rebirth) || 0;
      if (p.hp <= 0 && phoenixRank > 0 && !this.phoenixRebirthUsed) {
        this.phoenixRebirthUsed = true;
        const revPct = phoenixRank >= 3 ? 0.55 : phoenixRank === 2 ? 0.42 : 0.30;
        p.hp = Math.max(24, Math.round(p.maxHp * revPct));
        p.invuln = 1.0;
        p.state = 'idle';
        this.hitstop = 0.095;
        this._spawnGroundSigil(p.x, p.z, '#ff6b4a');
        this._spawnBurst(p.x, p.z, 24, '#ff6b4a', 26);
        if (this.audio && this.audio.playArcanaProc) this.audio.playArcanaProc();
        this._spawnFloatingText(p.x, p.z - 64, '🔥 PHOENIX REBIRTH! +HP!', '#ff8a4c', true);
        return;
      }
      // Step 30: Miracle Second Wind — survive 1 fatal blow per battle if ST >= 50!
      if (p.hp <= 0 && !this.secondWindUsed && p.st >= 50) {
        this.secondWindUsed = true;
        p.st = Math.max(0, p.st - 50);
        p.hp = Math.max(18, Math.round(p.maxHp * 0.14));
        p.invuln = 0.80;
        p.state = 'idle';
        this.hitstop = 0.095;
        this._addDirectionalShake(10, 0, 0.3);
        this.zoomPulse = 0.07 * (this.feelSettings.reducedFlash ? 0.4 : 1);
        for (const e of this.enemies) {
          if (e.hp > 0 && Math.hypot(e.x - p.x, e.z - p.z) <= 170) {
            e.vx = (e.x >= p.x ? 1 : -1) * (e.isBoss ? 120 : 280);
            if (!e.isBoss) { e.state = 'stun'; e.stateTimer = Math.max(e.stateTimer, 0.9); }
          }
        }
        this._spawnGroundSigil(p.x, p.z, '#ffe066');
        this._spawnBurst(p.x, p.z, 22, '#ffe066', 24);
        if (this.audio && this.audio.playSpiritCharm) this.audio.playSpiritCharm();
        this._spawnFloatingText(p.x, p.z - 62, '✨ SECOND WIND! MIRACLE SURVIVAL!', '#ffe066', true);
        return;
      }
      this.comboCount = 0;
      this.comboTimer = 0;
      p.st = Math.min(100, p.st + (TUNING.specialTech.damageTakenStGain || 12));
      p.invuln = 0.38;
      p.state = 'hurt';
      p.attackPhase = 'none';
      const hasDraconicPoise = Boolean(this.armorSmithyProfile && this.armorSmithyProfile.activeTraitId === 'draconic_poise');
      p.stateTimer = hasDraconicPoise ? 0.10 : 0.20;
      this._triggerArmorTrait('hurt', attackerEnemy || null);
      const knockDir = attackerEnemy ? (p.x >= attackerEnemy.x ? 1 : -1) : -p.facing;
      this._addDirectionalShake(7.5, knockDir, 0.2);
      this._triggerRumble(100, 0.50, 0.35);
      if (this.audio) this.audio.playHit(false);
      const dmgTxt = resistPct > 0 ? `-${finalDmg} 🛡RESIST` : `-${finalDmg}`;
      this._spawnFloatingText(p.x, p.z - 46, dmgTxt, resistPct > 0 ? '#72efdd' : '#ff6b6b', true);
      if (p.hp <= 0) {
        if (this.overworldMode) {
          this._rescueOverworldHero();
          return;
        }
        this.status = 'defeat';
      }
    }

    _updateCrystals(dt) {
      const p = this.player;
      const c = this.companion;
      const dropTune = TUNING.drops;
      const kept = [];
      for (const cr of this.crystals) {
        cr.x = clamp(cr.x + (cr.vx || 0) * dt, ARENA.minX, this.arenaMaxX);
        cr.z = clamp(cr.z + (cr.vz || 0) * dt, this.arenaMinZ, this.arenaMaxZ);
        cr.vx = (cr.vx || 0) * Math.pow(0.18, dt);
        cr.vz = (cr.vz || 0) * Math.pow(0.20, dt);
        if (cr.y > 0 || cr.vy > 0) {
          cr.y += cr.vy * dt;
          cr.vy -= dropTune.bounceGravity * dt;
          if (cr.y <= 0) {
            cr.y = 0;
            cr.vy = Math.abs(cr.vy) > 65 ? Math.abs(cr.vy) * dropTune.bounceRestitution : 0;
          }
        }
        const dP = Math.hypot(p.x - cr.x, p.z - cr.z);
        const dC = Math.hypot(c.x - cr.x, c.z - cr.z);
        const baseMag = cr.kind === 'xp_crystal' ? dropTune.xpCrystalMagnetRadius : dropTune.coinMagnetRadius;
        const playerMag = this.allyStance === 'looter' ? baseMag + 55 : baseMag;
        const tacticsMagBonus = (this.tacticsProfile && this.tacticsProfile.magnetBonus) || 0;
        const petMag = (this.allyStance === 'looter' ? 250 : c.species === 'rabite' ? 96 + (c.level || 1) * 6 : 80) + tacticsMagBonus;
        if (dP < playerMag || dC < petMag) {
          const pullToPlayer = dP <= dC;
          const tx = pullToPlayer ? p.x : c.x;
          const tz = pullToPlayer ? p.z : c.z;
          const activeMag = pullToPlayer ? playerMag : petMag;
          const pull = CombatTuning.computeDropMagnetVector(cr, tx, tz, activeMag, dt);
          if (pull.magnetized) {
            cr.x += pull.dx;
            cr.z += pull.dz;
          }
        }
        if (dP < dropTune.collectRadius || dC < dropTune.collectRadius - 2) this._collectCrystal(cr);
        else kept.push(cr);
      }
      this.crystals = kept;
    }

    _updateArenaPickups(dt) {
      const p = this.player;
      const p2 = this.player2;
      const kept = [];
      for (const pk of this.arenaPickups) {
        pk.bob += dt * 4.5;
        const hitP1 = Math.hypot(p.x - pk.x, p.z - pk.z) <= 34;
        const hitP2 = p2 && p2.reviveTimer <= 0 && Math.hypot(p2.x - pk.x, p2.z - pk.z) <= 34;
        if (hitP1 || hitP2) {
          p.hp = Math.min(p.maxHp, p.hp + 10);
          p.st = Math.min(100, p.st + 15);
          if (p2) p2.hp = Math.min(p2.maxHp, p2.hp + 10);
          if (this.audio && this.audio.playHeal) this.audio.playHeal();
          this._spawnBurst(pk.x, pk.z, 18, '#ff9aa2', 14);
          this._spawnFloatingText(pk.x, pk.z - 42, '+10 HP · +15 ST 🍓', '#ffe066', true);
        } else {
          kept.push(pk);
        }
      }
      this.arenaPickups = kept;
    }

    _collectCrystal(cr) {
      if (cr.kind === 'xp_crystal') {
        this.collectedLoot.xp = (this.collectedLoot.xp || 0) + (cr.value || 6);
        this.stats.xpCrystalsCollected = (this.stats.xpCrystalsCollected || 0) + 1;
        if (this.tacticsProfile && this.tacticsProfile.hasCrystalVacuum) {
          this.player.st = Math.min(100, (this.player.st || 0) + 4);
          this.tacticsProcsTriggered += 1;
        }
      } else if (cr.kind === 'gold' || cr.kind === 'lucre') {
        this.collectedLoot.gold += cr.value;
      } else if (cr.kind === 'material') {
        this.collectedLoot.materials[cr.id] = (this.collectedLoot.materials[cr.id] || 0) + 1;
      } else if (cr.kind === 'essence') {
        this.collectedLoot.essences[cr.id] = (this.collectedLoot.essences[cr.id] || 0) + 1;
      }
      const { playStep, nextStep } = CombatTuning.advanceRisingPitchStep(this.crystalPitchStep, TUNING.drops.maxPitchStep);
      this.crystalPitchStep = nextStep;
      this.crystalPitchTimer = TUNING.drops.risingPitchWindowSec || 2.2;
      if (this.audio) this.audio.playCrystal(playStep);
      this._spawnFloatingText(this.player.x, this.player.z - 56, cr.label, cr.color, cr.kind === 'xp_crystal');

      // Step 29: Mana Crystal Surge Chain (every 3 crystals within 3.5s -> +15 ST, +8 HP & 2.5s Speed Rush!)
      this.crystalChainCount = (this.crystalChainCount || 0) + 1;
      this.crystalChainTimer = 3.5;
      if (this.crystalChainCount > 0 && this.crystalChainCount % 3 === 0) {
        this.player.st = Math.min(100, this.player.st + 15);
        this.player.hp = Math.min(this.player.maxHp, this.player.hp + 8);
        this.crystalRushTimer = 2.5;
        this._spawnGroundSigil(this.player.x, this.player.z, '#ffe066');
        this._spawnBurst(this.player.x, this.player.z, 20, '#ffe066', 14);
        if (this.audio && this.audio.playCard) this.audio.playCard();
        this._spawnFloatingText(
          this.player.x,
          this.player.z - 72,
          `✦ CRYSTAL SURGE ×${this.crystalChainCount}! (+15 ST · ⚡RUSH)`,
          '#ffe066',
          true
        );
      }
    }

    _spawnBurst(x, z, y, color, count) {
      for (let i = 0; i < count; i++) {
        const ang = (Math.PI * 2 * i) / count + Math.random() * 0.4;
        const spd = 65 + Math.random() * 120;
        this.particles.push({
          x, z, y, vx: Math.cos(ang) * spd, vy: 60 + Math.random() * 110,
          color, size: 3 + Math.random() * 3.5, life: 0.32 + Math.random() * 0.22, maxLife: 0.54,
        });
      }
    }

    static getHitNumberStyle(hitType) {
      const styles = {
        normal:   { color: '#fffdf5', big: false, scale: 1.0 },
        weakness: { color: '#ffd166', big: true,  scale: 1.26 },
        crit:     { color: '#fff275', big: true,  scale: 1.20 },
        resisted: { color: '#b0b8c1', big: false, scale: 0.92 },
        heal:     { color: '#4ade80', big: true,  scale: 1.08 },
      };
      return styles[hitType] || styles.normal;
    }

    _spawnFloatingText(x, y, text, color, big, hitType) {
      const inferredType =
        hitType ||
        (typeof text === 'string' && text.startsWith('+') && text.includes('HP')
          ? 'heal'
          : typeof text === 'string' && text.includes('WEAK')
            ? 'weakness'
            : typeof text === 'string' && text.includes('RESIST')
              ? 'resisted'
              : 'normal');
      const style = Combat25D.getHitNumberStyle(inferredType);
      const finalColor = color || style.color;
      const finalBig = big !== undefined && big !== null ? Boolean(big || style.big) : style.big;
      const jitterVx = (Math.random() - 0.5) * 34;
      this.floatingTexts.push({
        x,
        y,
        vx: jitterVx,
        vy: finalBig ? -104 : -74,
        text,
        color: finalColor,
        big: finalBig,
        hitType: inferredType,
        scale: style.scale,
        life: finalBig ? 0.92 : 0.82,
        maxLife: finalBig ? 0.92 : 0.82,
      });
    }

    _updateParticlesAndText(dt) {
      this.particles = this.particles.filter((pt) => {
        pt.x += pt.vx * dt;
        pt.y = Math.max(0, pt.y + pt.vy * dt);
        pt.vy -= 360 * dt;
        pt.life -= dt;
        return pt.life > 0;
      });
      this.floatingTexts = this.floatingTexts.filter((ft) => {
        ft.x += (ft.vx || 0) * dt;
        ft.vx = (ft.vx || 0) * Math.max(0, 1 - dt * 3.5);
        ft.y += ft.vy * dt;
        ft.vy += 195 * dt;
        ft.life -= dt;
        return ft.life > 0;
      });
      this.dissolves = (this.dissolves || []).filter((ds) => {
        ds.life -= dt;
        ds.y += (ds.isBoss ? 38 : 52) * dt;
        return ds.life > 0;
      });
      this.impactSparks = (this.impactSparks || []).filter((sp) => {
        sp.life -= dt;
        return sp.life > 0;
      });
      this.groundImpacts = (this.groundImpacts || []).filter((gi) => {
        gi.life -= dt;
        return gi.life > 0;
      });
      this.footprints = (this.footprints || []).filter((fp) => {
        fp.life -= dt;
        return fp.life > 0;
      });
    }
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { Combat25D, ARENA };
  } else {
    root.LOM = root.LOM || {};
    root.LOM.Combat25D = Combat25D;
    root.LOM.ARENA = ARENA;
  }
})(typeof window !== 'undefined' ? window : globalThis);
