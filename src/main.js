/**
 * Main Application Controller for the Legend of Mana–inspired Vertical Slice.
 * Orchestrates:
 *   1. 6x6 Overworld "Land Make" Grid & Mana Propagation Inspector
 *   2. Home Treehouse Hub (Rest, Quest Journal, Weapon Tempering)
 *   3. Storybook Dialogue / Victory Modals (eccentric NPC folktales)
 *   4. 2.5D Side-Scrolling Beat-'em-Up Combat Loop
 */
(function () {
  'use strict';

  const Schemas = window.LOM.Schemas;
  const BossClimax = window.LOM.BossClimax || null;
  const LandMake = window.LOM.LandMake;
  const DailyChallenges = window.LOM.DailyChallenges || null;
  const WorldEvents = window.LOM.WorldEvents || null;
  const JumiWorkshop = window.LOM.JumiWorkshop || null;
  const HearthKitchen = window.LOM.HearthKitchen || null;
  const ManaLabyrinth = window.LOM.ManaLabyrinth || null;
  const WeaponAwakening = window.LOM.WeaponAwakening || null;
  const SpiritSanctuary = window.LOM.SpiritSanctuary || null;
  const GrandAlmanac = window.LOM.GrandAlmanac || null;
  const GuildContracts = window.LOM.GuildContracts || null;
  const PetColosseum = window.LOM.PetColosseum || null;
  const HomeEstate = window.LOM.HomeEstate || null;
  const ArcanaGrimoire = window.LOM.ArcanaGrimoire || null;
  const SkyshipFleet = window.LOM.SkyshipFleet || null;
  const AlchemySatchel = window.LOM.AlchemySatchel || null;
  const VillageTheater = window.LOM.VillageTheater || null;
  const ConcertHall = window.LOM.ConcertHall || null;
  const StarForge = window.LOM.StarForge || null;
  const HallOfFame = window.LOM.HallOfFame || null;
  const FishingPier = window.LOM.FishingPier || null;
  const BuildLoadouts = window.LOM.BuildLoadouts || null;
  const OverworldOracle = window.LOM.OverworldOracle || null;
  const CombatTelemetry = window.LOM.CombatTelemetry || null;
  const SeasonalFestivals = window.LOM.SeasonalFestivals || null;
  const RunChronicles = window.LOM.RunChronicles || null;
  const AudioStudio = window.LOM.AudioStudio || null;
  const MapBlueprints = window.LOM.MapBlueprints || null;
  const ComboTrials = window.LOM.ComboTrials || null;
  const CompanionTactics = window.LOM.CompanionTactics || null;
  const PhotoStudio = window.LOM.PhotoStudio || null;
  const LoreCompendium = window.LOM.LoreCompendium || null;
  const TreasureMuseum = window.LOM.TreasureMuseum || null;
  const HeroClasses = window.LOM.HeroClasses || null;
  const SpellGrimoire = window.LOM.SpellGrimoire || null;
  const BossSouls = window.LOM.BossSouls || null;
  const ArmorSmithy = window.LOM.ArmorSmithy || null;
  const BossCrucible = window.LOM.BossCrucible || null;
  const BondParlor = window.LOM.BondParlor || null;
  const ManaGreenhouse = window.LOM.ManaGreenhouse || null;
  const AncientShrines = window.LOM.AncientShrines || null;
  const ManaCards = window.LOM.ManaCards || null;
  const UlkanMines = window.LOM.UlkanMines || null;
  const GeoAcademy = window.LOM.GeoAcademy || null;
  const NiccoloBazaar = window.LOM.NiccoloBazaar || null;
  const CommandPalette = window.LOM.CommandPalette || null;
  const HomeWings = window.LOM.HomeWings || null;
  const WorldContinent = window.LOM.WorldContinent || null;
  const Combat25D = window.LOM.Combat25D;
  const WatercolorRenderer = window.LOM.WatercolorRenderer;
  const StorybookAudio = window.LOM.StorybookAudio;
  const GamepadUI = window.LOM.GamepadUI;
  let gamepadUI = null;

  const SAVE_KEY = 'fadiel_chronicles_save_v8';
  const LEGACY_SAVE_KEYS = ['fadiel_chronicles_save_v7', 'fadiel_chronicles_save_v6', 'fadiel_chronicles_save_v5', 'fadiel_chronicles_save_v4', 'fadiel_chronicles_save_v3', 'fadiel_chronicles_save_v2'];
  const audio = new StorybookAudio();
  let state = LandMake.createInitialGameState();

  let screen = 'overworld'; // 'overworld' | 'home' | 'combat'
  let selectedArtifactId = 'mailbox';
  let inspectedCoord = { col: 2, row: 2 };
  let activeManaLens = null; // null (All) or one of the 8 Mana Spirits ('wisp'|'shade'|'dryad'|'aura'|'sala'|'gnome'|'jinn'|'undine') or legacy element
  let activeCombat = null;
  let activeWorldSim = null;
  let worldRenderer = null;
  let worldRafId = null;
  let worldLastTs = 0;
  let activeAtlasTab = 'map';
  let activeAtlasRegionFilter = 'all';
  let activeAtlasZoom = 100;
  let activeEncounterArtifactId = null;
  let trialSavedWeaponClassId = null;
  let activeComboTrialsTab = 'all';
  let activePhotoScene = null;
  let activePhotoTab = 'compose';
  let activeLoreChapter = 'all';
  let activeLoreFilter = 'all';
  let activeLoreQuery = '';
  let activeLoreEntryId = 'land:mailbox';
  let activeMuseumGallery = 'all';
  let renderer = null;
  let rafId = null;
  let lastTs = 0;
  let banterIdx = 0;

  // Live Keyboard, Gamepad & Touch Input State for 2.5D Combat & Walkable Overworld (P1 + Optional P2 Co-Op!)
  const keysDown = new Set();
  const edgeActions = { light: false, heavy: false, heavyRelease: false, dash: false, backflip: false, jump: false, ability0: false, ability1: false, ability2: false, ability3: false, spell0: false, spell1: false, special: false, instrument: false, unite: false, overdrive: false, cheer: false, spiritCall: false, interact: false };
  const p2EdgeActions = { light: false, heavy: false, dash: false };
  const touchState = { left: false, right: false, up: false, down: false, guard: false };
  let prevPadButtons = [];
  let prevPad2Buttons = [];
  let prevRingDir = 0;
  let prevRStickDir = '';

  const el = {
    overworldView: document.getElementById('overworld-view'),
    homeView: document.getElementById('home-view'),
    combatView: document.getElementById('combat-view'),
    worldCanvas: document.getElementById('world-canvas'),
    worldStageTitle: document.getElementById('world-stage-title'),
    worldStageSub: document.getElementById('world-stage-sub'),
    btnWorldInteract: document.getElementById('btn-world-interact'),
    btnWorldAtlas: document.getElementById('btn-world-atlas'),
    btnWorldFastHome: document.getElementById('btn-world-fast-home'),
    worldDirButtons: document.getElementById('world-dir-buttons'),
    worldTouchPad: document.getElementById('world-touch-pad'),
    worldAtlasModal: document.getElementById('world-atlas-modal'),
    bossClimaxModal: document.getElementById('boss-climax-modal'),
    bossClimaxFinalGrid: document.getElementById('boss-climax-final-grid'),
    bossClimaxSemiGrid: document.getElementById('boss-climax-semi-grid'),
    btnBossClimaxClose: document.getElementById('btn-boss-climax-close'),
    btnWorldBossClimax: document.getElementById('btn-world-boss-climax'),
    btnBossClimax: document.getElementById('btn-boss-climax'),
    btnAtlasClose: document.getElementById('btn-atlas-close'),
    btnAtlasBlueprints: document.getElementById('btn-atlas-blueprints'),
    atlasSummary: document.getElementById('atlas-summary'),
    atlasTabs: document.getElementById('atlas-tabs'),
    atlasTabMap: document.getElementById('atlas-tab-map'),
    atlasTabRegions: document.getElementById('atlas-tab-regions'),
    atlasTabQuests: document.getElementById('atlas-tab-quests'),
    atlasZoomBar: document.getElementById('atlas-zoom-bar'),
    atlasRegionFilter: document.getElementById('atlas-region-filter'),
    atlasSvgWrap: document.getElementById('atlas-svg-wrap'),
    gridContainer: document.getElementById('land-grid'),
    leylineOverlay: document.getElementById('leyline-overlay'),
    manaDayBanner: document.getElementById('mana-day-banner'),
    manaLensBar: document.getElementById('mana-lens-bar'),
    worldEventsTicker: document.getElementById('world-events-ticker'),
    worldEventsModal: document.getElementById('world-events-modal'),
    btnWorldEventsClose: document.getElementById('btn-we-close'),
    weSummary: document.getElementById('we-summary'),
    weActiveGrid: document.getElementById('we-active-grid'),
    weForecast: document.getElementById('we-forecast'),
    weChronicle: document.getElementById('we-chronicle'),
    btnJumiWorkshop: document.getElementById('btn-jumi-workshop'),
    jumiWorkshopModal: document.getElementById('jumi-workshop-modal'),
    btnJumiClose: document.getElementById('btn-jumi-close'),
    jumiSummary: document.getElementById('jumi-summary'),
    jumiTabs: document.getElementById('jumi-tabs'),
    jumiBody: document.getElementById('jumi-body'),
    btnHearthKitchen: document.getElementById('btn-hearth-kitchen'),
    btnOrchardKitchen: document.getElementById('btn-orchard-kitchen'),
    hearthKitchenModal: document.getElementById('hearth-kitchen-modal'),
    btnKitchenClose: document.getElementById('btn-kitchen-close'),
    kitchenSummary: document.getElementById('kitchen-summary'),
    kitchenTabs: document.getElementById('kitchen-tabs'),
    kitchenBody: document.getElementById('kitchen-body'),
    btnManaLabyrinth: document.getElementById('btn-mana-labyrinth'),
    manaLabyrinthModal: document.getElementById('mana-labyrinth-modal'),
    btnLabClose: document.getElementById('btn-lab-close'),
    labSummary: document.getElementById('lab-summary'),
    labTabs: document.getElementById('lab-tabs'),
    labBody: document.getElementById('lab-body'),
    btnWeaponAwakening: document.getElementById('btn-weapon-awakening'),
    weaponAwakeningModal: document.getElementById('weapon-awakening-modal'),
    btnAwClose: document.getElementById('btn-aw-close'),
    awSummary: document.getElementById('aw-summary'),
    awWeaponTabs: document.getElementById('aw-weapon-tabs'),
    awBody: document.getElementById('aw-body'),
    awGrandBar: document.getElementById('aw-grand-bar'),
    btnSpiritSanctuary: document.getElementById('btn-spirit-sanctuary'),
    spiritSanctuaryModal: document.getElementById('spirit-sanctuary-modal'),
    btnSanctClose: document.getElementById('btn-sanct-close'),
    sanctSummary: document.getElementById('sanct-summary'),
    sanctTabs: document.getElementById('sanct-tabs'),
    sanctBody: document.getElementById('sanct-body'),
    btnGrandAlmanac: document.getElementById('btn-grand-almanac'),
    btnHomeAlmanac: document.getElementById('btn-home-almanac'),
    grandAlmanacModal: document.getElementById('grand-almanac-modal'),
    btnGalmClose: document.getElementById('btn-galm-close'),
    galmSummary: document.getElementById('galm-summary'),
    galmCrownBar: document.getElementById('galm-crown-bar'),
    galmFilters: document.getElementById('galm-filters'),
    galmBody: document.getElementById('galm-body'),
    btnGuildHall: document.getElementById('btn-guild-hall'),
    guildHallModal: document.getElementById('guild-hall-modal'),
    btnGuildClose: document.getElementById('btn-guild-close'),
    guildSummary: document.getElementById('guild-summary'),
    guildTabs: document.getElementById('guild-tabs'),
    guildBody: document.getElementById('guild-body'),
    btnPetColosseum: document.getElementById('btn-pet-colosseum'),
    petColosseumModal: document.getElementById('pet-colosseum-modal'),
    btnPetColClose: document.getElementById('btn-petcol-close'),
    petColSummary: document.getElementById('petcol-summary'),
    petColTabs: document.getElementById('petcol-tabs'),
    petColBody: document.getElementById('petcol-body'),
    btnHomeEstate: document.getElementById('btn-home-estate'),
    homeEstateModal: document.getElementById('home-estate-modal'),
    btnEstateClose: document.getElementById('btn-estate-close'),
    estateSummary: document.getElementById('estate-summary'),
    estateTabs: document.getElementById('estate-tabs'),
    estateBody: document.getElementById('estate-body'),
    btnArcanaGrimoire: document.getElementById('btn-arcana-grimoire'),
    arcanaGrimoireModal: document.getElementById('arcana-grimoire-modal'),
    btnArcanaClose: document.getElementById('btn-arcana-close'),
    arcanaSummary: document.getElementById('arcana-summary'),
    arcanaTabs: document.getElementById('arcana-tabs'),
    arcanaBody: document.getElementById('arcana-body'),
    btnSkyshipFleet: document.getElementById('btn-skyship-fleet'),
    skyshipFleetModal: document.getElementById('skyship-fleet-modal'),
    btnSkyshipClose: document.getElementById('btn-skyship-close'),
    skyshipSummary: document.getElementById('skyship-summary'),
    skyshipTabs: document.getElementById('skyship-tabs'),
    skyshipBody: document.getElementById('skyship-body'),
    btnAlchemySatchel: document.getElementById('btn-alchemy-satchel'),
    alchemySatchelModal: document.getElementById('alchemy-satchel-modal'),
    btnAlchClose: document.getElementById('btn-alch-close'),
    alchSummary: document.getElementById('alch-summary'),
    alchTabs: document.getElementById('alch-tabs'),
    alchBody: document.getElementById('alch-body'),
    btnVillageTheater: document.getElementById('btn-village-theater'),
    villageTheaterModal: document.getElementById('village-theater-modal'),
    btnVilClose: document.getElementById('btn-vil-close'),
    vilSummary: document.getElementById('vil-summary'),
    vilTabs: document.getElementById('vil-tabs'),
    vilBody: document.getElementById('vil-body'),
    btnConcertHall: document.getElementById('btn-concert-hall'),
    concertHallModal: document.getElementById('concert-hall-modal'),
    btnConClose: document.getElementById('btn-con-close'),
    conSummary: document.getElementById('con-summary'),
    conTabs: document.getElementById('con-tabs'),
    conBody: document.getElementById('con-body'),
    btnStarForge: document.getElementById('btn-star-forge'),
    starForgeModal: document.getElementById('star-forge-modal'),
    btnSfClose: document.getElementById('btn-sf-close'),
    sfSummary: document.getElementById('sf-summary'),
    sfTabs: document.getElementById('sf-tabs'),
    sfBody: document.getElementById('sf-body'),
    btnHallOfFame: document.getElementById('btn-hall-of-fame'),
    hallOfFameModal: document.getElementById('hall-of-fame-modal'),
    btnHofClose: document.getElementById('btn-hof-close'),
    hofSummary: document.getElementById('hof-summary'),
    hofTabs: document.getElementById('hof-tabs'),
    hofBody: document.getElementById('hof-body'),
    btnFishingPier: document.getElementById('btn-fishing-pier'),
    fishingPierModal: document.getElementById('fishing-pier-modal'),
    btnFishClose: document.getElementById('btn-fish-close'),
    fishSummary: document.getElementById('fish-summary'),
    fishTabs: document.getElementById('fish-tabs'),
    fishBody: document.getElementById('fish-body'),
    btnBuildWorkbench: document.getElementById('btn-build-workbench'),
    buildWorkbenchModal: document.getElementById('build-workbench-modal'),
    btnBwClose: document.getElementById('btn-bw-close'),
    bwSummary: document.getElementById('bw-summary'),
    bwTabs: document.getElementById('bw-tabs'),
    bwBody: document.getElementById('bw-body'),
    btnSeasonalFestivals: document.getElementById('btn-seasonal-festivals'),
    seasonalFestivalsModal: document.getElementById('seasonal-festivals-modal'),
    btnFestClose: document.getElementById('btn-fest-close'),
    festSummary: document.getElementById('fest-summary'),
    festTabs: document.getElementById('fest-tabs'),
    festBody: document.getElementById('fest-body'),
    btnCommandPalette: document.getElementById('btn-command-palette'),
    commandPaletteModal: document.getElementById('command-palette-modal'),
    btnCmdClose: document.getElementById('btn-cmd-close'),
    cmdSearchInput: document.getElementById('cmd-search-input'),
    cmdCats: document.getElementById('cmd-cats'),
    cmdList: document.getElementById('cmd-list'),
    audioStudioModal: document.getElementById('audio-studio-modal'),
    btnAsClose: document.getElementById('btn-as-close'),
    asSummary: document.getElementById('as-summary'),
    asTabs: document.getElementById('as-tabs'),
    asBody: document.getElementById('as-body'),
    mapBlueprintsModal: document.getElementById('map-blueprints-modal'),
    btnBpClose: document.getElementById('btn-bp-close'),
    bpSummary: document.getElementById('bp-summary'),
    bpTabs: document.getElementById('bp-tabs'),
    bpBody: document.getElementById('bp-body'),
    btnComboTrials: document.getElementById('btn-combo-trials'),
    comboTrialsModal: document.getElementById('combo-trials-modal'),
    btnCtClose: document.getElementById('btn-ct-close'),
    ctSummary: document.getElementById('ct-summary'),
    ctMilestones: document.getElementById('ct-milestones'),
    ctTabs: document.getElementById('ct-tabs'),
    ctBody: document.getElementById('ct-body'),
    btnCompanionTactics: document.getElementById('btn-companion-tactics'),
    companionTacticsModal: document.getElementById('companion-tactics-modal'),
    btnTacClose: document.getElementById('btn-tac-close'),
    tacSummary: document.getElementById('tac-summary'),
    tacPresets: document.getElementById('tac-presets'),
    tacBody: document.getElementById('tac-body'),
    btnPhotoStudio: document.getElementById('btn-photo-studio'),
    photoStudioModal: document.getElementById('photo-studio-modal'),
    btnPsClose: document.getElementById('btn-ps-close'),
    psSummary: document.getElementById('ps-summary'),
    psCanvas: document.getElementById('photo-studio-canvas'),
    btnPsSave: document.getElementById('btn-ps-save'),
    btnPsPng: document.getElementById('btn-ps-png'),
    btnPsSvg: document.getElementById('btn-ps-svg'),
    btnPsRandom: document.getElementById('btn-ps-random'),
    psTabs: document.getElementById('ps-tabs'),
    psBody: document.getElementById('ps-body'),
    btnLoreCompendium: document.getElementById('btn-lore-compendium'),
    loreCompendiumModal: document.getElementById('lore-compendium-modal'),
    btnLcClose: document.getElementById('btn-lc-close'),
    btnLcCopy: document.getElementById('btn-lc-copy'),
    lcSummary: document.getElementById('lc-summary'),
    lcSearch: document.getElementById('lc-search'),
    lcFilters: document.getElementById('lc-filters'),
    lcChapters: document.getElementById('lc-chapters'),
    lcList: document.getElementById('lc-list'),
    lcDetail: document.getElementById('lc-detail'),
    btnTreasureMuseum: document.getElementById('btn-treasure-museum'),
    treasureMuseumModal: document.getElementById('treasure-museum-modal'),
    btnTmClose: document.getElementById('btn-tm-close'),
    btnTmStipend: document.getElementById('btn-tm-stipend'),
    tmSummary: document.getElementById('tm-summary'),
    tmHall: document.getElementById('tm-hall'),
    tmMilestones: document.getElementById('tm-milestones'),
    tmTabs: document.getElementById('tm-tabs'),
    tmBody: document.getElementById('tm-body'),
    btnHeroClasses: document.getElementById('btn-hero-classes'),
    heroClassesModal: document.getElementById('hero-classes-modal'),
    btnHcClose: document.getElementById('btn-hc-close'),
    hcSummary: document.getElementById('hc-summary'),
    hcTabs: document.getElementById('hc-tabs'),
    hcBody: document.getElementById('hc-body'),
    btnSpellGrimoire: document.getElementById('btn-spell-grimoire'),
    spellGrimoireModal: document.getElementById('spell-grimoire-modal'),
    btnSgClose: document.getElementById('btn-sg-close'),
    sgSummary: document.getElementById('sg-summary'),
    sgTabs: document.getElementById('sg-tabs'),
    sgBody: document.getElementById('sg-body'),
    btnBossSouls: document.getElementById('btn-boss-souls'),
    bossSoulsModal: document.getElementById('boss-souls-modal'),
    btnBsClose: document.getElementById('btn-bs-close'),
    bsSummary: document.getElementById('bs-summary'),
    bsTabs: document.getElementById('bs-tabs'),
    bsBody: document.getElementById('bs-body'),
    btnArmorSmithy: document.getElementById('btn-armor-smithy'),
    armorSmithyModal: document.getElementById('armor-smithy-modal'),
    btnArmClose: document.getElementById('btn-arm-close'),
    armSummary: document.getElementById('arm-summary'),
    armTabs: document.getElementById('arm-tabs'),
    armBody: document.getElementById('arm-body'),
    btnBossCrucible: document.getElementById('btn-boss-crucible'),
    bossCrucibleModal: document.getElementById('boss-crucible-modal'),
    btnBcClose: document.getElementById('btn-bc-close'),
    bcSummary: document.getElementById('bc-summary'),
    bcTabs: document.getElementById('bc-tabs'),
    bcBody: document.getElementById('bc-body'),
    btnBondParlor: document.getElementById('btn-bond-parlor'),
    bondParlorModal: document.getElementById('bond-parlor-modal'),
    btnParlorClose: document.getElementById('btn-parlor-close'),
    parlorSummary: document.getElementById('parlor-summary'),
    parlorTabs: document.getElementById('parlor-tabs'),
    parlorBody: document.getElementById('parlor-body'),
    btnManaGreenhouse: document.getElementById('btn-mana-greenhouse'),
    manaGreenhouseModal: document.getElementById('mana-greenhouse-modal'),
    btnGhClose: document.getElementById('btn-gh-close'),
    ghSummary: document.getElementById('gh-summary'),
    ghTabs: document.getElementById('gh-tabs'),
    ghBody: document.getElementById('gh-body'),
    btnAncientShrines: document.getElementById('btn-ancient-shrines'),
    btnOverworldShrines: document.getElementById('btn-overworld-shrines'),
    ancientShrinesModal: document.getElementById('ancient-shrines-modal'),
    btnShrineClose: document.getElementById('btn-shrine-close'),
    shrineSummary: document.getElementById('shrine-summary'),
    shrineTabs: document.getElementById('shrine-tabs'),
    shrineBody: document.getElementById('shrine-body'),
    btnManaCards: document.getElementById('btn-mana-cards'),
    manaCardsModal: document.getElementById('mana-cards-modal'),
    btnMcClose: document.getElementById('btn-mc-close'),
    mcSummary: document.getElementById('mc-summary'),
    mcTabs: document.getElementById('mc-tabs'),
    mcBody: document.getElementById('mc-body'),
    btnUlkanMines: document.getElementById('btn-ulkan-mines'),
    ulkanMinesModal: document.getElementById('ulkan-mines-modal'),
    btnUmClose: document.getElementById('btn-um-close'),
    umSummary: document.getElementById('um-summary'),
    umTabs: document.getElementById('um-tabs'),
    umBody: document.getElementById('um-body'),
    btnGeoAcademy: document.getElementById('btn-geo-academy'),
    geoAcademyModal: document.getElementById('geo-academy-modal'),
    btnGaClose: document.getElementById('btn-ga-close'),
    gaSummary: document.getElementById('ga-summary'),
    gaTabs: document.getElementById('ga-tabs'),
    gaBody: document.getElementById('ga-body'),
    btnNiccoloBazaar: document.getElementById('btn-niccolo-bazaar'),
    niccoloBazaarModal: document.getElementById('niccolo-bazaar-modal'),
    btnNbClose: document.getElementById('btn-nb-close'),
    nbSummary: document.getElementById('nb-summary'),
    nbTabs: document.getElementById('nb-tabs'),
    nbBody: document.getElementById('nb-body'),
    homeCoreActions: document.getElementById('home-core-actions'),
    homeWingBar: document.getElementById('home-wing-bar'),
    homeWingSubtitle: document.getElementById('home-wing-subtitle'),
    homeHearthActions: document.getElementById('home-hearth-actions'),
    quickTravelBar: document.getElementById('quick-travel-bar'),
    satchelList: document.getElementById('satchel-list'),
    inspectorBox: document.getElementById('tile-inspector'),
    overworldOracle: document.getElementById('overworld-oracle'),
    worldCompletion: document.getElementById('world-completion'),
    overworldResonances: document.getElementById('overworld-resonances'),
    questSidebar: document.getElementById('overworld-quests'),
    statusBar: document.getElementById('top-status'),
    toast: document.getElementById('toast-banner'),
    modal: document.getElementById('story-modal'),
    modalIcon: document.getElementById('modal-icon'),
    modalTitle: document.getElementById('modal-title'),
    modalSpeaker: document.getElementById('modal-speaker'),
    modalBody: document.getElementById('modal-body'),
    modalRewards: document.getElementById('modal-rewards'),
    modalChoices: document.getElementById('modal-choices'),
    modalPrimaryBtn: document.getElementById('modal-primary-btn'),
    homeHeroPortrait: document.getElementById('home-hero-portrait'),
    btnHeroPortrait: document.getElementById('btn-hero-portrait'),
    homeSectionTabs: document.getElementById('home-section-tabs'),
    homeXHint: document.getElementById('home-x-hint'),
    homePanelLeft: document.getElementById('home-panel-left'),
    homePanelRight: document.getElementById('home-panel-right'),
    homeHeroStats: document.getElementById('home-hero-stats'),
    homeQuests: document.getElementById('home-quests'),
    homeDiary: document.getElementById('home-diary'),
    btnCactusTale: document.getElementById('btn-cactus-tale'),
    homeWeapons: document.getElementById('home-weapons'),
    homeInstruments: document.getElementById('home-instruments'),
    homeLoadoutPresets: document.getElementById('home-loadout-presets'),
    homeCardsQueue: document.getElementById('home-cards-queue'),
    homeForgeSynergies: document.getElementById('home-forge-synergies'),
    homeCardsPool: document.getElementById('home-cards-pool'),
    homeCorralInfo: document.getElementById('home-corral-info'),
    btnHarvest: document.getElementById('btn-harvest'),
    btnFeedPet: document.getElementById('btn-feed-pet'),
    btnHatchPet: document.getElementById('btn-hatch-pet'),
    btnEvolvePet: document.getElementById('btn-evolve-pet'),
    btnRenamePet: document.getElementById('btn-rename-pet'),
    btnBrewElixir: document.getElementById('btn-brew-elixir'),
    btnBrewCharm: document.getElementById('btn-brew-charm'),
    homeGolemInfo: document.getElementById('home-golem-info'),
    btnBuildGolem: document.getElementById('btn-build-golem'),
    btnGolemLogic: document.getElementById('btn-golem-logic'),
    btnRenameGolem: document.getElementById('btn-rename-golem'),
    homeShopList: document.getElementById('home-shop-list'),
    homeNpcBanter: document.getElementById('home-npc-banter'),
    btnNpcChat: document.getElementById('btn-npc-chat'),
    btnNoFuture: document.getElementById('btn-no-future'),
    btnChallengeSeals: document.getElementById('btn-challenge-seals'),
    btnCoop: document.getElementById('btn-coop'),
    btnBossRush: document.getElementById('btn-boss-rush'),
    btnEndlessSpire: document.getElementById('btn-endless-spire'),
    btnDailyBoard: document.getElementById('btn-daily-board'),
    dailyBoardModal: document.getElementById('daily-board-modal'),
    btnDailyClose: document.getElementById('btn-daily-close'),
    dailyBoardSummary: document.getElementById('daily-board-summary'),
    dailySpireCard: document.getElementById('daily-spire-card'),
    dailyContractsList: document.getElementById('daily-contracts-list'),
    dailyChestBar: document.getElementById('daily-chest-bar'),
    btnSparringDojo: document.getElementById('btn-sparring-dojo'),
    btnConstellation: document.getElementById('btn-constellation'),
    btnRenameHero: document.getElementById('btn-rename-hero'),
    btnWardrobe: document.getElementById('btn-wardrobe'),
    btnJukebox: document.getElementById('btn-jukebox'),
    btnBestiary: document.getElementById('btn-bestiary'),
    btnTrophies: document.getElementById('btn-trophies'),
    btnGallery: document.getElementById('btn-gallery'),
    btnFullDiary: document.getElementById('btn-full-diary'),
    btnNewGamePlus: document.getElementById('btn-new-game-plus'),
    btnGuide: document.getElementById('btn-guide'),
    btnGamepadSettings: document.getElementById('btn-gamepad-settings'),
    homeRelics: document.getElementById('home-relics'),
    homeSpiritInfo: document.getElementById('home-spirit-info'),
    homeSpiritBlessings: document.getElementById('home-spirit-blessings'),
    homeErrands: document.getElementById('home-errands'),
    btnClaimAllErrands: document.getElementById('btn-claim-all-errands'),
    btnRenameWeapon: document.getElementById('btn-rename-weapon'),
    btnSmartLoadout: document.getElementById('btn-smart-loadout'),
    btnForgeCodex: document.getElementById('btn-forge-codex'),
    btnOrchardAlmanac: document.getElementById('btn-orchard-almanac'),
    btnCombatOverdrive: document.getElementById('btn-combat-overdrive'),
    btnCombatSpell0: document.getElementById('btn-combat-spell0'),
    btnCombatSpell1: document.getElementById('btn-combat-spell1'),
    btnSpiritCall: document.getElementById('btn-spirit-call'),
    btnCombatUnite: document.getElementById('btn-combat-unite'),
    btnPetCheer: document.getElementById('btn-pet-cheer'),
    btnAllyStance: document.getElementById('btn-ally-stance'),
    btnAbilityBackflip: document.getElementById('btn-ability-backflip'),
    btnAbilityJump: document.getElementById('btn-ability-jump'),
    btnCycleSt: document.getElementById('btn-cycle-st'),
    btnFestivalGift: document.getElementById('btn-festival-gift'),
    btnRingMenu: document.getElementById('btn-ring-menu'),
    btnCombatFruit: document.getElementById('btn-combat-fruit'),
    btnSnapshot: document.getElementById('btn-snapshot'),
    btnTouchToggle: document.getElementById('btn-touch-toggle'),
    touchPad: document.getElementById('touch-pad'),
    titleOverlay: document.getElementById('title-overlay'),
    btnTitleNew: document.getElementById('btn-title-new'),
    btnTitleContinue: document.getElementById('btn-title-continue'),
    temperMaterials: document.getElementById('temper-materials'),
    temperEssences: document.getElementById('temper-essences'),
    temperPreview: document.getElementById('temper-preview'),
    temperBtn: document.getElementById('btn-temper-now'),
    homeFeelBar: document.getElementById('home-feel-bar'),
    forgeEquipSummary: document.getElementById('forge-equip-summary'),
    btnForgeSlotWeapon: document.getElementById('btn-forge-slot-weapon'),
    btnForgeSlotArmor: document.getElementById('btn-forge-slot-armor'),
    forge8Materials: document.getElementById('forge-8-materials'),
    forge8Spirits: document.getElementById('forge-8-spirits'),
    forge8Preview: document.getElementById('forge-8-preview'),
    btnForge8Now: document.getElementById('btn-forge-8-now'),
    homeAbilityDeck: document.getElementById('home-ability-deck'),
    homeAbilityPicker: document.getElementById('home-ability-picker'),
    homeStDeck: document.getElementById('home-st-deck'),
    homeStPicker: document.getElementById('home-st-picker'),
    btnCombatDeck: document.getElementById('btn-combat-deck'),
    ringDeckModal: document.getElementById('ring-deck-modal'),
    btnRingDeckClose: document.getElementById('btn-ring-deck-close'),
    ringAbilityDeck: document.getElementById('ring-ability-deck'),
    ringAbilityPicker: document.getElementById('ring-ability-picker'),
    ringStDeck: document.getElementById('ring-st-deck'),
    ringStPicker: document.getElementById('ring-st-picker'),
    ringFeelBar: document.getElementById('ring-feel-bar'),
    canvas: document.getElementById('combat-canvas'),
    muteBtn: document.getElementById('btn-mute'),
    saveBtn: document.getElementById('btn-save'),
    loadBtn: document.getElementById('btn-load'),
    shareCodeBtn: document.getElementById('btn-share-code'),
    sceneTransition: document.getElementById('scene-transition'),
    homePetals: document.getElementById('home-petals'),
    assetLoaderWrap: document.getElementById('asset-loader-wrap'),
    assetLoaderFill: document.getElementById('asset-loader-fill'),
    assetLoaderLabel: document.getElementById('asset-loader-label'),
    btnPauseSettings: document.getElementById('btn-pause-settings'),
    pauseSettingsModal: document.getElementById('pause-settings-modal'),
    btnPauseResume: document.getElementById('btn-pause-resume'),
    sliderVolMaster: document.getElementById('slider-vol-master'),
    sliderVolMusic: document.getElementById('slider-vol-music'),
    sliderVolSfx: document.getElementById('slider-vol-sfx'),
    lblVolMaster: document.getElementById('lbl-vol-master'),
    lblVolMusic: document.getElementById('lbl-vol-music'),
    lblVolSfx: document.getElementById('lbl-vol-sfx'),
    btnPauseMute: document.getElementById('btn-pause-mute'),
    btnPauseSoundtrackMode: document.getElementById('btn-pause-soundtrack-mode'),
    btnPauseAmbience: document.getElementById('btn-pause-ambience'),
    btnPauseNoEncounters: document.getElementById('btn-pause-no-encounters'),
    btnPauseDda: document.getElementById('btn-pause-dda'),
    btnPauseRingLand: document.getElementById('btn-pause-ring-land'),
    btnOpenRingLand: document.getElementById('btn-open-ring-land'),
    ringLandModal: document.getElementById('ring-land-modal'),
    btnRingLandClose: document.getElementById('btn-ring-land-close'),
    ringLandStats: document.getElementById('ring-land-stats'),
    ringLandBoards: document.getElementById('ring-land-boards'),
    ringLandPetSelect: document.getElementById('ring-land-pet-select'),
    btnRingLandStart: document.getElementById('btn-ring-land-start'),
    btnRingLandQuick: document.getElementById('btn-ring-land-quick'),
    btnRingLandRetreat: document.getElementById('btn-ring-land-retreat'),
    ringLandSvg: document.getElementById('ring-land-svg'),
    ringLandBattleCard: document.getElementById('ring-land-battle-card'),
    ringLandSummaryCard: document.getElementById('ring-land-summary-card'),
    ringLandBranchBar: document.getElementById('ring-land-branch-bar'),
    ringLandCards: document.getElementById('ring-land-cards'),
    ringLandLog: document.getElementById('ring-land-log'),
    questFlowchartModal: document.getElementById('quest-flowchart-modal'),
    btnPauseFlowchart: document.getElementById('btn-pause-flowchart'),
    btnQfClose: document.getElementById('btn-qf-close'),
    qfSummary: document.getElementById('qf-summary'),
    qfFilters: document.getElementById('qf-filters'),
    qfBody: document.getElementById('qf-body'),
    storyChronicleModal: document.getElementById('story-chronicle-modal'),
    btnPauseChronicle: document.getElementById('btn-pause-chronicle'),
    btnScClose: document.getElementById('btn-sc-close'),
    scSummary: document.getElementById('sc-summary'),
    scTabs: document.getElementById('sc-tabs'),
    scBody: document.getElementById('sc-body'),
    mapWeatherTint: document.getElementById('map-weather-tint'),
    btnPauseFeelShake: document.getElementById('btn-pause-feel-shake'),
    btnPauseFeelFlash: document.getElementById('btn-pause-feel-flash'),
    pauseControlsTitle: document.getElementById('pause-controls-title'),
    pauseControlsList: document.getElementById('pause-controls-list'),
    pauseSaveMeta: document.getElementById('pause-save-meta'),
    pauseSaveJson: document.getElementById('pause-save-json'),
    btnPauseSaveNow: document.getElementById('btn-pause-save-now'),
    btnPauseExportJson: document.getElementById('btn-pause-export-json'),
    btnPauseDownloadJson: document.getElementById('btn-pause-download-json'),
    btnPauseImportJson: document.getElementById('btn-pause-import-json'),
    btnPauseResetSave: document.getElementById('btn-pause-reset-save'),
  };

  let chosenMaterial = 'moss_fiber';
  let chosenEssence = 'earth';
  let chosenForgeSlot = 'weapon';
  let chosenForgeMat = 'iron';
  let chosenForgeSpirit = 'sala';
  let orchardSeedA = 'round_seed';
  let orchardSeedB = null;
  let activeAbilityEditSlot = 0;
  let activeStEditSlot = 0;
  let toastTimer = null;
  let activeModalOnCancel = null;

  function showToast(msg) {
    el.toast.textContent = msg;
    el.toast.classList.add('visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.toast.classList.remove('visible'), 3200);
  }

  function syncBodyFeelClass() {
    if (typeof document !== 'undefined' && document.body) {
      document.body.classList.toggle('reduced-flash', Boolean(state && state.feelSettings && state.feelSettings.reducedFlash));
    }
  }

  function autoSave() {
    try {
      localStorage.setItem(SAVE_KEY, LandMake.serializeGameState(state));
    } catch {
      // Ignore storage quota / private-mode restrictions silently
    }
  }

  function checkAchievements() {
    const unlocked = LandMake.evaluateAchievements(state);
    if (unlocked.length > 0) {
      audio.playTrophy();
      const first = unlocked[0];
      showToast(`🏅 Trophy Unlocked: ${first.icon} ${first.title}!`);
    }
    autoSave();
  }

  function showStoryModal({ icon, portraitSrc, bgImage, sceneBadge, title, speaker, body, rewardsHtml, choices, btnLabel, onConfirm, onCancel, noDuck }) {
    activeModalOnCancel = typeof onCancel === 'function' ? onCancel : null;
    if (el.modalPrimaryBtn) el.modalPrimaryBtn.disabled = false;
    if (bgImage) {
      const innerPort = portraitSrc
        ? `<img src="${portraitSrc}" alt="" class="modal-portrait" style="width:92px;height:92px;border-radius:14px;border:3px solid #ffe066;box-shadow:0 6px 16px rgba(0,0,0,0.45);background:#fcfaf5;object-fit:cover;" />`
        : `<span style="font-size:2.6rem;text-shadow:0 3px 10px rgba(0,0,0,0.55);">${icon || '✨'}</span>`;
      const badgeHtml = sceneBadge
        ? `<div style="display:inline-block;margin-bottom:6px;padding:2px 10px;border-radius:999px;background:rgba(28,18,12,0.78);border:1px solid #d9a441;color:#ffe7a8;font-size:0.72rem;font-weight:bold;letter-spacing:0.4px;">${sceneBadge}</div><br>`
        : '';
      el.modalIcon.innerHTML = `<div style="background:linear-gradient(180deg,rgba(24,15,10,0.28),rgba(24,15,10,0.68)),url('${bgImage}') center/cover no-repeat;border-radius:12px;padding:12px 10px 10px;border:2px solid #d9a441;margin-bottom:8px;box-shadow:inset 0 0 24px rgba(0,0,0,0.35);">${badgeHtml}${innerPort}</div>`;
    } else if (portraitSrc) {
      el.modalIcon.innerHTML = `<img src="${portraitSrc}" alt="" class="modal-portrait" style="width:96px;height:96px;border-radius:14px;border:3px solid #d9a441;box-shadow:0 4px 12px rgba(48,30,14,0.2);background:#fcfaf5;" />`;
    } else {
      el.modalIcon.textContent = icon || '✨';
    }
    el.modalTitle.textContent = title;
    el.modalSpeaker.textContent = speaker || '';
    el.modalBody.textContent = body;
    el.modalRewards.innerHTML = rewardsHtml || '';

    if (Array.isArray(choices) && choices.length > 0) {
      el.modalChoices.classList.remove('hidden');
      el.modalChoices.innerHTML = choices
        .map(
          (ch, idx) =>
            `<button class="btn ${idx === 0 ? 'btn-primary' : ''}" data-choice="${idx}" style="text-align:left;padding:9px 12px;line-height:1.35;">
              <div><b>${ch.label}</b></div>
              <small style="opacity:0.86;">${ch.sub || ''}</small>
            </button>`
        )
        .join('');
      el.modalChoices.querySelectorAll('button').forEach((btn) => {
        btn.onclick = () => {
          const picked = choices[Number(btn.dataset.choice)];
          activeModalOnCancel = null;
          el.modal.classList.add('hidden');
          audio.duckMusic(false);
          if (picked && picked.onSelect) picked.onSelect();
          if (gamepadUI) gamepadUI.syncFocusAfterRender();
        };
      });
      if (btnLabel) {
        el.modalPrimaryBtn.classList.remove('hidden');
        el.modalPrimaryBtn.textContent = btnLabel;
      } else {
        el.modalPrimaryBtn.classList.add('hidden');
      }
    } else {
      el.modalChoices.classList.add('hidden');
      el.modalChoices.innerHTML = '';
      el.modalPrimaryBtn.classList.remove('hidden');
      el.modalPrimaryBtn.textContent = btnLabel || 'Continue';
    }

    el.modal.classList.remove('hidden');
    const card = el.modal.querySelector('.modal-card');
    if (card) card.scrollTop = 0;
    if (!noDuck) audio.duckMusic(true);
    el.modalPrimaryBtn.onclick = () => {
      activeModalOnCancel = null;
      el.modal.classList.add('hidden');
      audio.duckMusic(false);
      if (onConfirm) onConfirm();
      if (gamepadUI) gamepadUI.syncFocusAfterRender();
    };
    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  function snapshotCombatGamepadState() {
    if (GamepadUI && GamepadUI.safeGetGamepads) {
      const res = GamepadUI.safeGetGamepads();
      if (res.pads[0]) prevPadButtons = GamepadUI.snapshotButtons(res.pads[0]);
      if (res.pads[1]) prevPad2Buttons = GamepadUI.snapshotButtons(res.pads[1]);
    }
    prevRingDir = 0;
    prevRStickDir = '';
  }

  function closeAllOverlayModalsForCombat(exceptModal = null) {
    const modals = [
      el.bossClimaxModal,
      el.worldAtlasModal,
      el.niccoloBazaarModal, el.geoAcademyModal, el.ulkanMinesModal, el.manaCardsModal, el.ancientShrinesModal, el.manaGreenhouseModal, el.bondParlorModal, el.bossCrucibleModal, el.armorSmithyModal, el.bossSoulsModal, el.spellGrimoireModal, el.heroClassesModal, el.treasureMuseumModal, el.loreCompendiumModal, el.photoStudioModal,
      el.companionTacticsModal, el.comboTrialsModal, el.mapBlueprintsModal,
      el.audioStudioModal, el.commandPaletteModal, el.seasonalFestivalsModal,
      el.buildWorkbenchModal, el.fishingPierModal, el.hallOfFameModal,
      el.starForgeModal, el.concertHallModal, el.villageTheaterModal,
      el.alchemySatchelModal, el.skyshipFleetModal, el.arcanaGrimoireModal,
      el.homeEstateModal, el.petColosseumModal, el.guildHallModal,
      el.grandAlmanacModal, el.spiritSanctuaryModal, el.weaponAwakeningModal,
      el.manaLabyrinthModal, el.hearthKitchenModal, el.jumiWorkshopModal,
      el.worldEventsModal, el.dailyBoardModal, el.questFlowchartModal, el.storyChronicleModal,
      el.ringLandModal, el.pauseSettingsModal, el.ringDeckModal,
    ];
    for (const m of modals) {
      if (m && m !== exceptModal && !m.classList.contains('hidden')) m.classList.add('hidden');
    }
  }

  function hideStoryModal() {
    activeModalOnCancel = null;
    if (el.modal) el.modal.classList.add('hidden');
    if (el.modalPrimaryBtn) el.modalPrimaryBtn.disabled = false;
    audio.duckMusic(false);
    if (screen === 'combat') {
      snapshotCombatGamepadState();
      if (gamepadUI && typeof gamepadUI.returnToCombat === 'function') {
        gamepadUI.returnToCombat();
      } else if (gamepadUI) {
        gamepadUI.syncFocusAfterRender();
      }
      return;
    }
    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  function closeActiveModalSafely() {
    if (el.modal.classList.contains('hidden')) return;
    if (screen === 'combat' && activeCombat && activeCombat.pendingSpireDraft) {
      showToast('🗼 Select a Spire Blessing and press Continue to ascend!');
      return;
    }
    if (!el.modalPrimaryBtn.classList.contains('hidden') && !el.modalPrimaryBtn.disabled) {
      el.modalPrimaryBtn.click();
      return;
    }
    if (typeof activeModalOnCancel === 'function') {
      const fn = activeModalOnCancel;
      activeModalOnCancel = null;
      el.modal.classList.add('hidden');
      audio.duckMusic(false);
      fn();
      if (gamepadUI) gamepadUI.syncFocusAfterRender();
      return;
    }
    // Never dismiss a post-battle modal onto a stopped combat screen!
    if (screen === 'combat' && activeCombat && activeCombat.status !== 'fighting') {
      el.modal.classList.add('hidden');
      audio.duckMusic(false);
      switchScreen('overworld');
      return;
    }
    el.modal.classList.add('hidden');
    audio.duckMusic(false);
    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  let hasBootedScreen = false;
  let sceneTransTimer = null;

  function triggerSceneTransition() {
    if (!el.sceneTransition || !hasBootedScreen) return;
    el.sceneTransition.classList.add('active');
    clearTimeout(sceneTransTimer);
    const holdMs = state && state.feelSettings && state.feelSettings.reducedFlash ? 95 : 170;
    sceneTransTimer = setTimeout(() => {
      if (el.sceneTransition) el.sceneTransition.classList.remove('active');
    }, holdMs);
  }

  function initHomePetals() {
    if (!el.homePetals || el.homePetals.childElementCount > 0) return;
    const colors = ['rgba(255,214,224,0.75)', 'rgba(255,240,212,0.72)', 'rgba(255,204,213,0.72)', 'rgba(232,247,212,0.68)'];
    for (let i = 0; i < 14; i++) {
      const p = document.createElement('span');
      p.className = 'home-petal';
      p.style.left = `${(i * 7.3 + 2) % 98}%`;
      p.style.background = colors[i % colors.length];
      p.style.animationDuration = `${7.5 + (i % 5) * 1.9}s`;
      p.style.animationDelay = `${-((i * 1.3) % 8)}s`;
      el.homePetals.appendChild(p);
    }
  }
  initHomePetals();

  function switchScreen(next) {
    const prevScreen = screen;
    if (hasBootedScreen && prevScreen !== next) {
      triggerSceneTransition();
    }
    hasBootedScreen = true;
    screen = next;
    syncBodyFeelClass();
    el.overworldView.classList.toggle('hidden', next !== 'overworld');
    el.homeView.classList.toggle('hidden', next !== 'home');
    el.combatView.classList.toggle('hidden', next !== 'combat');
    if (el.homePetals) el.homePetals.classList.toggle('hidden', next !== 'home');
    if (gamepadUI) gamepadUI.suppressBriefly(220);
    if (next === 'overworld') {
      stopCombatLoop();
      syncContinentAndNotify(false);
      renderOverworld();
      startOverworldStageAndLoop();
    } else if (next === 'home') {
      stopCombatLoop();
      stopOverworldLoop();
      audio.startBgm('town');
      if (audio.startAmbience) audio.startAmbience('town_hearth');
      autoSave();
      renderHomeHub();
    } else if (next === 'combat') {
      stopOverworldLoop();
      closeAllOverlayModalsForCombat();
      if (el.modal && !el.modal.classList.contains('hidden')) {
        el.modal.classList.add('hidden');
        activeModalOnCancel = null;
      }
      // Snapshot currently held gamepad buttons so pressing A to enter a dungeon never fires a frame-1 attack!
      snapshotCombatGamepadState();
      if (typeof window !== 'undefined' && typeof window.scrollTo === 'function') {
        try { window.scrollTo(0, 0); } catch {}
      }
      const BiomeAudio = window.LOM && window.LOM.BiomeAudio;
      const rematchSrcArtId =
        activeEncounterArtifactId === 'boss_rematch_arena' &&
        activeCombat &&
        activeCombat.encounter &&
        activeCombat.encounter.sourceArtifactId;
      const bgmTrack =
        activeEncounterArtifactId === 'boss_rematch_arena'
          ? (activeCombat && activeCombat.encounter && activeCombat.encounter.isSuperboss ? 'superboss' : 'boss')
          : BiomeAudio && typeof BiomeAudio.resolveBgmTrackForLand === 'function'
            ? BiomeAudio.resolveBgmTrackForLand(activeEncounterArtifactId)
            : (activeEncounterArtifactId === 'home_sparring_dojo'
              ? 'town'
              : activeEncounterArtifactId === 'astral_tear' || activeEncounterArtifactId === 'endless_mana_spire'
                ? 'superboss'
                : activeEncounterArtifactId === 'mana_seed' || activeEncounterArtifactId === 'boss_rush_coliseum'
                  ? 'finale'
                  : activeEncounterArtifactId === 'crown_of_thorns'
                    ? 'boss'
                    : 'combat');
      const ambId = BiomeAudio && typeof BiomeAudio.resolveAmbienceForLand === 'function'
        ? BiomeAudio.resolveAmbienceForLand(rematchSrcArtId || activeEncounterArtifactId)
        : 'forest_birds';
      audio.startBgm(bgmTrack);
      if (audio.startAmbience) audio.startAmbience(ambId);
      startCombatLoop();
    }
    renderTopStatus();
    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  function renderTopStatus() {
    const w = state.hero.weapon;
    const eff = LandMake.getEffectiveHeroStats(state);
    const day = LandMake.getManaDay(state);
    const inst = Schemas.INSTRUMENTS[state.hero.activeInstrument];
    const petDef = Schemas.PET_SPECIES[state.corral.activeSpecies] || Schemas.PET_SPECIES.rabite;
    const petIcon = state.corral.evolved ? petDef.evolvedIcon : petDef.icon;
    const golemTag = state.golem.built ? `<span>⚙ T${state.golem.tier} ${state.golem.logic.toUpperCase()}</span>` : '';
    const nfTag = state.noFutureMode ? '<span style="color:#b52b3b;font-weight:bold;">☠ NF</span>' : '';
    const sealSum = LandMake.summarizeChallengeSeals(state);
    const sealTag = sealSum.count > 0 ? `<span style="color:#7b2cbf;font-weight:bold;">🔱 ${sealSum.count}</span>` : '';
    const ngTag = (state.prestigeLoop || 0) > 0 ? `<span style="color:#845ec2;font-weight:bold;">🔄 NG+${state.prestigeLoop}</span>` : '';
    const crownTag = eff.hasEternalCrown
      ? '<span style="color:#d97706;font-weight:bold;">👑 ETERNAL</span>'
      : state.superbossCleared
        ? '<span style="color:#6b5ce7;font-weight:bold;">🌟 MASTER</span>'
        : state.finaleCleared
          ? '<span style="color:#b87b00;font-weight:bold;">🌳 CLEAR</span>'
          : '';
    if (el.btnGrandAlmanac && LandMake.summarizeGrandAlmanac) {
      const galm = LandMake.summarizeGrandAlmanac(state);
      if (galm) {
        el.btnGrandAlmanac.textContent = `📚 Almanac ${Math.round(galm.totalPct)}%${galm.claimableCount > 0 ? ' ★' : ''}`;
      }
    }
    const totalLands = Object.keys(Schemas.ARTIFACTS).length;
    const elTag = w.infusedElement ? ` · ${Schemas.ELEMENT_META[w.infusedElement].label}` : '';
    el.statusBar.innerHTML =
      `<span><b>${state.hero.name}</b> Lv.${state.hero.level || 1}</span>` +
      `<span>♥ ${state.hero.hp}/${state.hero.maxHp}</span>` +
      `<span>${eff.weaponClass.icon} ${w.name} (${eff.totalAtk} ATK${elTag})</span>` +
      `<span>${inst.icon} ${inst.name}</span>` +
      `<span>${petIcon} Lv.${state.corral.petLevel}</span>` +
      golemTag +
      nfTag +
      sealTag +
      ngTag +
      crownTag +
      `<span>${day.icon} ${day.name}</span>` +
      `<span>🪙 ${state.gold}g</span>` +
      `<span>✨ ${state.spiritCoins || 0}</span>` +
      `<span>🗺 ${Object.keys(state.placedArtifacts).length}/${totalLands}</span>`;
  }

  // ==================== EXPANSIVE 2.5D WALKABLE CONTINENT OVERWORLD ====================
  let oracleHighlightCoord = null;
  let oracleActiveTab = 'auto';

  function syncContinentAndNotify(showBanner = false) {
    if (!LandMake || typeof LandMake.syncContinentArtifacts !== 'function') return null;
    const res = LandMake.syncContinentArtifacts(state);
    if (!res) return null;
    if (showBanner && res.newlyUnlockedRegions && res.newlyUnlockedRegions.length > 0) {
      const reg = res.newlyUnlockedRegions[0];
      showToast(`🗺 New Region Unsealed: ${reg.icon} ${reg.name}!`);
      if (audio && audio.playResonance) audio.playResonance();
    } else if (showBanner && res.newlyManifested && res.newlyManifested.length > 0) {
      const art = Schemas.ARTIFACTS[res.newlyManifested[0]];
      if (art) showToast(`✨ Dungeon Gate Unsealed: ${art.icon} ${art.landName}!`);
    }
    return res;
  }

  function applyOverworldStageAudio(stageId) {
    if (!WorldContinent || !audio) return;
    const info = WorldContinent.getStageDisplayInfo(state, stageId, { Schemas });
    const reg = info.region;
    const track = (reg && reg.bgmTrack) || 'overworld';
    const amb = (reg && reg.ambience) || 'forest_birds';
    audio.startBgm(track);
    if (audio.startAmbience) audio.startAmbience(amb);
  }

  function bankOverworldLoot(loot) {
    if (!loot) return;
    if (loot.gold) state.gold = (state.gold || 0) + Math.round(loot.gold);
    if (loot.spiritCoins) state.spiritCoins = (state.spiritCoins || 0) + loot.spiritCoins;
    if (loot.xp) LandMake.addHeroXp(state, loot.xp);
    for (const [k, v] of Object.entries(loot.materials || {})) {
      state.materials[k] = (state.materials[k] || 0) + v;
    }
    for (const [k, v] of Object.entries(loot.essences || {})) {
      state.essences[k] = (state.essences[k] || 0) + v;
    }
    if (!state.forgeMaterials) state.forgeMaterials = {};
    for (const [k, v] of Object.entries(loot.forgeMaterials || {})) {
      state.forgeMaterials[k] = (state.forgeMaterials[k] || 0) + v;
    }
    if (!state.spiritEssences) state.spiritEssences = {};
    for (const [k, v] of Object.entries(loot.spiritEssences || {})) {
      state.spiritEssences[k] = (state.spiritEssences[k] || 0) + v;
    }
    renderTopStatus();
    autoSave();
  }

  function updateOverworldStageChrome() {
    if (!WorldContinent) return;
    const wt = WorldContinent.ensureWorldTravelState(state);
    const info = WorldContinent.getStageDisplayInfo(state, wt.currentStageId, { Schemas });
    const st = info.stage;
    const reg = info.region;
    const prog = WorldContinent.summarizeContinentProgress(state, { Schemas });

    if (el.worldStageTitle) {
      el.worldStageTitle.textContent = `${reg.icon} ${st.name} — ${reg.name}`;
    }
    if (el.worldStageSub) {
      const kindDesc = st.kind === 'hub'
        ? 'Safe Village Hub · Walk to any edge road to explore Fa\'Diel or press [E] to enter Home Treehouse!'
        : st.kind === 'outpost'
          ? `⛺ Peaceful Frontier Outpost · Press [E] to restore full HP/ST & claim daily traveler supplies! · Visited ${prog.visitedCount}/${prog.totalStages} stages`
          : st.kind === 'vista'
            ? `🔭 Scenic Cartographer's Vista · Press [E] to survey the 7×7 horizon & reveal up to 49 stages on your Atlas! · Visited ${prog.visitedCount}/${prog.totalStages} stages`
            : st.kind === 'waygate'
              ? `🌀 Ancient Cardinal Waygate · Press [E] to attune & warp instantly around the Grand World Ring! · Visited ${prog.visitedCount}/${prog.totalStages} stages`
              : st.kind === 'land'
              ? `Dungeon Approach · Walk through N/S/E/W trails or press [E] at the Gate to enter! · Visited ${prog.visitedCount}/${prog.totalStages} stages`
              : `Scenic Frontier Trail (Tier ${reg.dangerTier}) · Fight roaming wildlife or walk right past to exits · Visited ${prog.visitedCount}/${prog.totalStages}`;
      el.worldStageSub.textContent = kindDesc;
    }

    const portal = WorldContinent.getStageInteractPortal(state, wt.currentStageId, { Schemas, LandMake });
    if (el.btnWorldInteract) {
      if (portal) {
        el.btnWorldInteract.classList.remove('hidden');
        el.btnWorldInteract.disabled = !portal.unlocked;
        el.btnWorldInteract.textContent = portal.unlocked
          ? (portal.kind === 'home'
            ? '🏡 Enter Home [E / RB]'
            : portal.kind === 'campfire'
              ? '🔥 Rest at Campfire [E / RB]'
              : portal.kind === 'outpost'
                ? '⛺ Rest & Claim Outpost [E / RB]'
                : portal.kind === 'vista'
                  ? '🔭 Survey Vista Beacon [E / RB]'
                  : portal.kind === 'waygate'
                    ? '🌀 Warp via Waygate [E / RB]'
                    : portal.kind === 'obelisk'
                    ? '✨ Touch Mana Obelisk [E / RB]'
                    : portal.kind === 'boss_altar'
                      ? '🔥 Challenge Semi-Final Boss [E / RB]'
                      : portal.kind === 'final_monument'
                        ? '👑 Launch Grand Final Climax [E / RB]'
                        : `⚔ Enter ${portal.title} [E / RB]`)
          : `🔒 ${portal.title} Sealed`;
        el.btnWorldInteract.onclick = () => {
          if (activeWorldSim) activeWorldSim.triggerOverworldInteract(true);
        };
      } else {
        el.btnWorldInteract.classList.add('hidden');
      }
    }

    if (el.worldDirButtons) {
      const exits = WorldContinent.getStageExits(state, wt.currentStageId, { Schemas, LandMake });
      const dirOrder = [
        { dir: 'west',  prefix: '◀ W' },
        { dir: 'north', prefix: '▲ N' },
        { dir: 'south', prefix: '▼ S' },
        { dir: 'east',  prefix: '▶ E' },
      ];
      el.worldDirButtons.innerHTML = dirOrder
        .filter((d) => Boolean(exits[d.dir]))
        .map((d) => {
          const ex = exits[d.dir];
          return `<button class="btn${ex.unlocked ? '' : ''}" data-ow-dir="${d.dir}" style="padding:3px 8px;font-size:0.74rem;${ex.unlocked ? '' : 'opacity:0.6;'}" title="${ex.unlocked ? `Travel ${d.dir} to ${ex.targetName}` : ex.lockReason}">${d.prefix}: ${ex.unlocked ? ex.targetName.slice(0, 16) : `🔒 ${ex.regionName}`}</button>`;
        })
        .join('') +
        `<button id="btn-world-touch-toggle" class="btn" style="padding:3px 8px;font-size:0.74rem;">📱 Pad</button>`;
      el.worldDirButtons.querySelectorAll('[data-ow-dir]').forEach((btn) => {
        btn.onclick = () => {
          if (activeWorldSim) activeWorldSim.enterOverworldExit(btn.dataset.owDir);
        };
      });
      const tpToggle = document.getElementById('btn-world-touch-toggle');
      if (tpToggle && el.worldTouchPad) {
        tpToggle.onclick = () => el.worldTouchPad.classList.toggle('hidden');
      }
    }
  }

  function startOverworldStageAndLoop() {
    if (!WorldContinent || !el.worldCanvas) return;
    const wt = WorldContinent.ensureWorldTravelState(state);
    if (!worldRenderer) worldRenderer = new WatercolorRenderer(el.worldCanvas);
    activeWorldSim = new Combat25D({
      overworldMode: true,
      worldState: state,
      worldLandMake: LandMake,
      worldStageId: wt.currentStageId,
      spawnX: wt.spawnX,
      spawnZ: wt.spawnZ,
      encounterId: 'whispering_woods_glade',
      heroStats: LandMake.getEffectiveHeroStats(state),
      hero: state.hero,
      corral: state.corral,
      golem: state.golem,
      storyGuest: LandMake.getStoryGuestProfile(state),
      orchard: state.orchard,
      alchemySatchel: state.alchemySatchel,
      spellGrimoire: state.spellGrimoire,
      bossSouls: state.bossSouls,
      bondParlor: state.bondParlor,
      geoAcademy: state.geoAcademy,
      niccoloBazaar: state.niccoloBazaar,
      spiritCoins: state.spiritCoins || 0,
      coopEnabled: state.coopEnabled,
      feelSettings: state.feelSettings,
      onOverworldStageChange: (nextStageId) => {
        updateOverworldStageChrome();
        applyOverworldStageAudio(nextStageId);
        renderTopStatus();
        autoSave();
      },
      onOverworldInteract: (portal) => {
        if (!portal) return;
        if (portal.kind === 'home') {
          switchScreen('home');
        } else if (portal.kind === 'boss_altar' && portal.semiFinalBossId && BossClimax) {
          launchBossClimaxBattle(BossClimax.buildSemiFinalEncounter(portal.semiFinalBossId, Schemas));
        } else if (portal.kind === 'final_monument' && portal.climaxId && BossClimax) {
          launchBossClimaxBattle(BossClimax.buildFinalClimaxEncounter(portal.climaxId, Schemas));
        } else if (portal.kind === 'dungeon' && portal.artifactId) {
          const pos = state.placedArtifacts && state.placedArtifacts[portal.artifactId];
          if (pos && state.grid[pos.row] && state.grid[pos.row][pos.col]) {
            inspectedCoord = { col: pos.col, row: pos.row };
            promptEnterDungeon(state.grid[pos.row][pos.col]);
          } else {
            showToast(`🔒 Earn ${Schemas.ARTIFACTS[portal.artifactId]?.name || 'this Artifact'} first!`);
          }
        }
      },
      onOverworldLootBank: (loot) => bankOverworldLoot(loot),
      onRumble: (d, s, w) => gamepadUI && gamepadUI.rumble(d, s, w),
      audio,
    });
    updateOverworldStageChrome();
    applyOverworldStageAudio(wt.currentStageId);
    keysDown.clear();
    snapshotCombatGamepadState();
    startOverworldLoop();
  }

  function isAnyOverworldOverlayOpen() {
    if (el.titleOverlay && !el.titleOverlay.classList.contains('hidden')) return true;
    if (el.modal && !el.modal.classList.contains('hidden')) return true;
    if (el.bossClimaxModal && !el.bossClimaxModal.classList.contains('hidden')) return true;
    if (el.worldAtlasModal && !el.worldAtlasModal.classList.contains('hidden')) return true;
    if (el.pauseSettingsModal && !el.pauseSettingsModal.classList.contains('hidden')) return true;
    if (el.ringDeckModal && !el.ringDeckModal.classList.contains('hidden')) return true;
    const extraModals = [
      el.worldEventsModal, el.questFlowchartModal, el.storyChronicleModal, el.grandAlmanacModal, el.commandPaletteModal,
      el.ancientShrinesModal, el.mapBlueprintsModal, el.audioStudioModal, el.dailyBoardModal,
    ];
    for (const m of extraModals) {
      if (m && !m.classList.contains('hidden')) return true;
    }
    return false;
  }

  function startOverworldLoop() {
    stopOverworldLoop();
    worldLastTs = performance.now();
    const tick = (ts) => {
      if (screen !== 'overworld' || !activeWorldSim || !worldRenderer) return;
      try {
        const dt = Math.max(0, Math.min(0.05, (ts - worldLastTs) / 1000));
        worldLastTs = ts;

        if (isAnyOverworldOverlayOpen()) {
          edgeActions.light = edgeActions.heavy = edgeActions.heavyRelease = edgeActions.dash = edgeActions.backflip = edgeActions.jump = edgeActions.ability0 = edgeActions.ability1 = edgeActions.ability2 = edgeActions.ability3 = edgeActions.spell0 = edgeActions.spell1 = edgeActions.special = edgeActions.instrument = edgeActions.unite = edgeActions.overdrive = edgeActions.cheer = edgeActions.spiritCall = edgeActions.interact = false;
          snapshotCombatGamepadState();
          worldRenderer.render(activeWorldSim);
          worldRafId = requestAnimationFrame(tick);
          return;
        }

        const gp = pollGamepad();
        const coop = state.coopEnabled;
        const kbMoveX =
          (keysDown.has('KeyD') || (!coop && keysDown.has('ArrowRight')) || touchState.right ? 1 : 0) -
          (keysDown.has('KeyA') || (!coop && keysDown.has('ArrowLeft')) || touchState.left ? 1 : 0);
        const kbMoveZ =
          (keysDown.has('KeyS') || (!coop && keysDown.has('ArrowDown')) || touchState.down ? 1 : 0) -
          (keysDown.has('KeyW') || (!coop && keysDown.has('ArrowUp')) || touchState.up ? 1 : 0);
        const moveX = kbMoveX || gp.moveX;
        const moveZ = kbMoveZ || gp.moveZ;
        const guard = keysDown.has('KeyL') || keysDown.has('Digit3') || touchState.guard || gp.guard;

        activeWorldSim.update(dt, {
          moveX,
          moveZ,
          guard,
          interact: edgeActions.interact,
          light: edgeActions.light,
          heavy: edgeActions.heavy,
          heavyHold: keysDown.has('KeyK') || keysDown.has('KeyX') || Boolean(gp.heavyHold),
          heavyRelease: edgeActions.heavyRelease,
          dash: edgeActions.dash,
          backflip: edgeActions.backflip,
          jump: edgeActions.jump,
          ability0: edgeActions.ability0,
          ability1: edgeActions.ability1,
          ability2: edgeActions.ability2,
          ability3: edgeActions.ability3,
          spell0: edgeActions.spell0,
          spell1: edgeActions.spell1,
          special: edgeActions.special,
          instrument: edgeActions.instrument,
          unite: edgeActions.unite,
          overdrive: edgeActions.overdrive,
          cheer: edgeActions.cheer,
          spiritCall: edgeActions.spiritCall,
        });
        edgeActions.light = edgeActions.heavy = edgeActions.heavyRelease = edgeActions.dash = edgeActions.backflip = edgeActions.jump = edgeActions.ability0 = edgeActions.ability1 = edgeActions.ability2 = edgeActions.ability3 = edgeActions.spell0 = edgeActions.spell1 = edgeActions.special = edgeActions.instrument = edgeActions.unite = edgeActions.overdrive = edgeActions.cheer = edgeActions.spiritCall = edgeActions.interact = false;

        worldRenderer.render(activeWorldSim);
        worldRafId = requestAnimationFrame(tick);
      } catch (err) {
        console.error('Overworld loop recovery:', err);
        stopOverworldLoop();
      }
    };
    worldRafId = requestAnimationFrame(tick);
  }

  function stopOverworldLoop() {
    if (worldRafId) cancelAnimationFrame(worldRafId);
    worldRafId = null;
  }

  function openWorldAtlasModal(tab = 'map') {
    if (!el.worldAtlasModal) return;
    activeAtlasTab = tab || 'map';
    el.worldAtlasModal.classList.remove('hidden');
    renderWorldAtlasModal();
    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  function closeWorldAtlasModal() {
    if (!el.worldAtlasModal) return;
    el.worldAtlasModal.classList.add('hidden');
    snapshotCombatGamepadState();
    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  function fastTravelToContinentStage(stageId) {
    if (!WorldContinent) return;
    const res = WorldContinent.fastTravelToStage(state, stageId);
    if (!res.ok) {
      showToast(res.reason || 'Explore this region first!');
      return;
    }
    closeWorldAtlasModal();
    if (screen !== 'overworld') {
      switchScreen('overworld');
    } else if (activeWorldSim) {
      activeWorldSim.roomTransitionTimer = 0.45;
      activeWorldSim.loadOverworldStage(stageId, null, res.spawnX, res.spawnZ);
      updateOverworldStageChrome();
      applyOverworldStageAudio(stageId);
    }
    if (audio && audio.playSwap) audio.playSwap();
    showToast(`🧭 Fast-Traveled to ${res.stage.name}!`);
    autoSave();
  }

  function renderWorldAtlasModal() {
    if (!el.worldAtlasModal || !WorldContinent) return;
    const prog = WorldContinent.summarizeContinentProgress(state, { Schemas });
    if (el.atlasSummary) {
      const cr = prog.cartographer || { icon: '🧭', title: 'Novice Wanderer', pct: 0 };
      el.atlasSummary.textContent =
        `${cr.icon} ${cr.title} (${cr.pct}%) · Regions: ${prog.unlockedRegions}/${prog.totalRegions} · Dungeons: ${prog.unlockedLands}/${prog.totalLands} (${prog.clearedLands}★) · Vistas: ${prog.surveyedVistaCount}/${prog.vistaCount} · Waygates: ${prog.attunedWaygateCount}/${prog.waygateCount} · Stages: ${prog.visitedCount}/${prog.totalStages} · At: ${prog.currentRegion.icon} ${prog.currentStage.name}`;
    }
    if (el.atlasTabs) {
      el.atlasTabs.querySelectorAll('[data-atlas-tab]').forEach((btn) => {
        btn.classList.toggle('btn-primary', btn.dataset.atlasTab === activeAtlasTab);
        btn.onclick = () => {
          activeAtlasTab = btn.dataset.atlasTab;
          renderWorldAtlasModal();
        };
      });
    }
    if (el.atlasTabMap) el.atlasTabMap.classList.toggle('hidden', activeAtlasTab !== 'map');
    if (el.atlasTabRegions) el.atlasTabRegions.classList.toggle('hidden', activeAtlasTab !== 'regions');
    if (el.atlasTabQuests) el.atlasTabQuests.classList.toggle('hidden', activeAtlasTab !== 'quests');

    if (activeAtlasTab === 'map' && el.atlasSvgWrap) {
      const centerAtlasOnPlayer = () => {
        const curNode = el.atlasSvgWrap && el.atlasSvgWrap.querySelector('[data-atlas-cur="1"]');
        if (curNode && typeof curNode.scrollIntoView === 'function') {
          curNode.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'center' });
        }
      };
      if (el.atlasZoomBar) {
        el.atlasZoomBar.innerHTML =
          [100, 160, 240, 320].map((z) =>
            `<button class="btn${activeAtlasZoom === z ? ' btn-primary' : ''}" data-atlas-zoom="${z}" style="font-size:0.69rem;padding:2px 7px;">🔍 ${z}%</button>`
          ).join('') +
          `<button class="btn" id="btn-atlas-cur-reg" style="font-size:0.69rem;padding:2px 7px;">📍 My Region</button>` +
          `<button class="btn" id="btn-atlas-center" style="font-size:0.69rem;padding:2px 7px;">🎯 Center</button>`;
        el.atlasZoomBar.querySelectorAll('[data-atlas-zoom]').forEach((b) => {
          b.onclick = () => {
            activeAtlasZoom = Number(b.dataset.atlasZoom) || 100;
            renderWorldAtlasModal();
          };
        });
        const btnCurReg = document.getElementById('btn-atlas-cur-reg');
        if (btnCurReg) {
          btnCurReg.onclick = () => {
            activeAtlasRegionFilter = prog.currentRegion.id;
            activeAtlasZoom = 100;
            renderWorldAtlasModal();
          };
        }
        const btnCenter = document.getElementById('btn-atlas-center');
        if (btnCenter) btnCenter.onclick = centerAtlasOnPlayer;
      }
      if (el.atlasRegionFilter) {
        const filterBtns = [
          `<button class="btn${activeAtlasRegionFilter === 'all' ? ' btn-primary' : ''}" data-atlas-filter="all" style="font-size:0.69rem;padding:3px 7px;">🗺 Full World (${prog.totalStages})</button>`,
          ...prog.regions.map((r) =>
            `<button class="btn${activeAtlasRegionFilter === r.id ? ' btn-primary' : ''}" data-atlas-filter="${r.id}" style="font-size:0.69rem;padding:3px 7px;border-color:${r.color};">${r.icon} ${r.shortName} (${r.stageCount})</button>`
          ),
        ];
        el.atlasRegionFilter.innerHTML = filterBtns.join('');
        el.atlasRegionFilter.querySelectorAll('[data-atlas-filter]').forEach((b) => {
          b.onclick = () => {
            activeAtlasRegionFilter = b.dataset.atlasFilter || 'all';
            renderWorldAtlasModal();
          };
        });
      }
      el.atlasSvgWrap.innerHTML = WorldContinent.buildWorldAtlasSvg(state, { Schemas, LandMake, regionFilter: activeAtlasRegionFilter });
      const svgEl = el.atlasSvgWrap.querySelector('#world-atlas-svg');
      if (svgEl) {
        svgEl.style.width = `${activeAtlasZoom}%`;
        svgEl.style.maxWidth = 'none';
      }
      el.atlasSvgWrap.querySelectorAll('[data-atlas-stage]').forEach((g) => {
        g.onclick = () => {
          const sid = g.getAttribute('data-atlas-stage');
          if (WorldContinent.canFastTravelTo(state, sid)) {
            fastTravelToContinentStage(sid);
          } else {
            const st = WorldContinent.STAGE_BY_ID[sid];
            const reg = st && WorldContinent.REGION_BY_ID[st.regionId];
            showToast(`🔒 ${st ? st.name : 'Stage'} — ${reg ? WorldContinent.getRegionUnlockHint(reg.id, Schemas) : 'Explore on foot to unlock!'}`);
          }
        };
      });
    }

    if (activeAtlasTab === 'regions' && el.atlasTabRegions) {
      const kindIcon = { hub: '🏡', outpost: '⛺', vista: '🔭', waygate: '🌀', obelisk: '✨', boss_altar: '🔥', final_monument: '👑' };
      el.atlasTabRegions.innerHTML = prog.regions.map((r) => {
        const keyStages = WorldContinent.STAGES.filter((s) =>
          s.regionId === r.id && (s.kind === 'hub' || s.kind === 'land' || s.kind === 'outpost' || s.kind === 'vista' || s.kind === 'waygate' || s.kind === 'obelisk' || s.kind === 'boss_altar' || s.kind === 'final_monument')
        );
        const landBtns = keyStages.map((s) => {
          const art = s.artifactId && Schemas.ARTIFACTS[s.artifactId];
          const open = s.kind === 'land'
            ? WorldContinent.isDungeonGateUnlocked(state, s.id)
            : WorldContinent.canFastTravelTo(state, s.id);
          const pos = s.artifactId && state.placedArtifacts && state.placedArtifacts[s.artifactId];
          const cleared = Boolean(pos && state.grid[pos.row] && state.grid[pos.row][pos.col] && state.grid[pos.row][pos.col].cleared);
          const hasQ = Boolean(s.artifactId && LandMake.getActiveQuestForLand(state, s.artifactId));
          const icon = open ? (art ? art.icon : (kindIcon[s.kind] || '🧭')) : '🔒';
          return `<button class="btn" data-reg-jump="${s.id}" ${open ? '' : 'disabled'} style="font-size:0.73rem;padding:4px 8px;${open ? '' : 'opacity:0.52;'}">${icon} ${art ? art.landName : s.name}${cleared ? ' ★' : ''}${hasQ ? ' (!)' : ''}</button>`;
        }).join('');
        const landMeta = r.landCount > 0 ? `${r.unlockedLandCount}/${r.landCount} Dungeons · ` : `${r.landmarkCount} Landmarks · `;
        return `
          <div style="border:2px solid ${r.unlocked ? r.color : '#c4b69c'};border-radius:10px;padding:9px 11px;margin-bottom:8px;background:${r.unlocked ? '#fffdf5' : '#f2ead8'};">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:4px;">
              <b>${r.icon} ${r.name}</b>
              <span class="muted" style="font-size:0.74rem;">${r.unlocked ? `Open · ${landMeta}${r.visitedCount}/${r.stageCount} Stages` : `🔒 ${r.lockHint}`}</span>
            </div>
            <div class="muted" style="font-size:0.75rem;margin-bottom:6px;">${r.desc}</div>
            <div style="display:flex;gap:5px;flex-wrap:wrap;">${landBtns}</div>
          </div>
        `;
      }).join('');
      el.atlasTabRegions.querySelectorAll('[data-reg-jump]').forEach((btn) => {
        btn.onclick = () => fastTravelToContinentStage(btn.dataset.regJump);
      });
    }

    if (activeAtlasTab === 'quests') {
      renderOverworldQuests();
      renderOverworldOracle();
      renderWorldResonances();
    }
  }

  if (el.btnWorldAtlas) el.btnWorldAtlas.onclick = () => openWorldAtlasModal('map');
  if (el.btnWorldFastHome) el.btnWorldFastHome.onclick = () => switchScreen('home');
  if (el.btnAtlasClose) el.btnAtlasClose.onclick = () => closeWorldAtlasModal();
  if (el.btnAtlasBlueprints) {
    el.btnAtlasBlueprints.onclick = () => {
      closeWorldAtlasModal();
      openMapBlueprintsModal('curated');
    };
  }
  // Bind overworld touch pad buttons
  (function bindWorldTouchPad() {
    const bindHold = (id, key) => {
      const b = document.getElementById(id);
      if (!b) return;
      const on = (ev) => { ev.preventDefault(); touchState[key] = true; };
      const off = (ev) => { ev.preventDefault(); touchState[key] = false; };
      b.addEventListener('pointerdown', on);
      b.addEventListener('pointerup', off);
      b.addEventListener('pointerleave', off);
      b.addEventListener('pointercancel', off);
    };
    bindHold('wtp-up', 'up');
    bindHold('wtp-down', 'down');
    bindHold('wtp-left', 'left');
    bindHold('wtp-right', 'right');
    const bindTap = (id, fn) => {
      const b = document.getElementById(id);
      if (b) b.addEventListener('pointerdown', (ev) => { ev.preventDefault(); fn(); });
    };
    bindTap('wtp-interact', () => { if (activeWorldSim) activeWorldSim.triggerOverworldInteract(true); });
    bindTap('wtp-light', () => { edgeActions.light = true; });
    bindTap('wtp-dash', () => { edgeActions.dash = true; });
    bindTap('wtp-inst', () => { edgeActions.instrument = true; });
    bindTap('wtp-atlas', () => openWorldAtlasModal('map'));
  })();

  function renderOverworld() {
    if (LandMake.syncWorldEvents) LandMake.syncWorldEvents(state);
    if (el.manaDayBanner) {
      const day = LandMake.getManaDay(state);
      const em = Schemas.ELEMENT_META[day.element] || Schemas.ELEMENT_META.light;
      const Qf = window.LOM && window.LOM.QuestFlowchart;
      const dw = Qf ? Qf.getManaDayWeather(day) : { phase: 'Daylight', icon: day.icon, tint: 'transparent', moteColor: em.color, moteChar: '✦' };
      el.manaDayBanner.style.borderColor = em.color;
      const scSnap = LandMake.getStoryProgressionSnapshot ? LandMake.getStoryProgressionSnapshot(state) : null;
      const scCh = scSnap && scSnap.currentChapter;
      const scBadge = scSnap && scSnap.badgeCount > 0 ? ` ✦${scSnap.badgeCount}` : '';
      const scBtnHtml = scCh
        ? `<button id="btn-ow-chronicle" class="btn btn-primary" style="padding:2px 8px;font-size:0.72rem;background:linear-gradient(135deg,#8a4b0f,#c98628);color:#fffdf6;" title="Open 7-Chapter Main Storyline &amp; Fate Theater">📖 Ch.${scCh.roman}${scBadge}</button>`
        : '';
      el.manaDayBanner.innerHTML =
        `<span><b>${dw.icon} ${day.name}</b> <span class="muted">(${dw.phase} · Day ${(state.daysPassed || 0) + 1})</span> — <b>${day.bonus}</b></span>` +
        `<span style="display:flex;gap:5px;align-items:center;flex-wrap:wrap;">` +
        scBtnHtml +
        `<button id="btn-ow-world-events" class="btn btn-primary" style="padding:2px 8px;font-size:0.72rem;" title="Open Living World Events Almanac & Caravan">🌀 Events</button>` +
        `<button id="btn-ow-next-day" class="btn" style="padding:2px 7px;font-size:0.72rem;" title="Advance the 7-Day Mana Calendar">⏭ Next Day</button>` +
        `<button id="btn-ow-flowchart" class="btn btn-primary" style="padding:2px 8px;font-size:0.72rem;">🗺 Flowchart</button>` +
        `</span>`;
      const btnOwChron = document.getElementById('btn-ow-chronicle');
      if (btnOwChron) btnOwChron.onclick = () => openStoryChronicleModal('chapters');
      const btnOwEvents = document.getElementById('btn-ow-world-events');
      if (btnOwEvents) btnOwEvents.onclick = () => openWorldEventsModal();
      const btnNextDay = document.getElementById('btn-ow-next-day');
      if (btnNextDay) {
        btnNextDay.onclick = () => {
          LandMake.advanceManaDay(state);
          audio.playSwap();
          autoSave();
          renderOverworld();
          if (activeWorldSim) activeWorldSim.refreshOverworldStageMeta();
          renderTopStatus();
        };
      }
      const btnOwFlow = document.getElementById('btn-ow-flowchart');
      if (btnOwFlow) btnOwFlow.onclick = () => openQuestFlowchartModal();
    }

    renderWorldEventsTicker();
    updateOverworldStageChrome();
    renderOverworldOracle();
    renderOverworldQuests();
    renderWorldResonances();
    if (activeWorldSim) activeWorldSim.refreshOverworldStageMeta();
  }

  function highlightOracleMove(artifactId, col, row) {
    if (artifactId && Array.isArray(state.inventoryArtifacts) && state.inventoryArtifacts.includes(artifactId)) {
      selectedArtifactId = artifactId;
    }
    inspectedCoord = { col, row };
    oracleHighlightCoord = { col, row };
    if (audio && typeof audio.playSwap === 'function') audio.playSwap();
    renderOverworld();
    syncOverworldCursorDOM();
    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  function executeOraclePlacement(artifactId, col, row) {
    if (!artifactId) return;
    oracleHighlightCoord = null;
    inspectedCoord = { col, row };
    const res = LandMake.placeArtifact(state, artifactId, col, row);
    if (!res.ok) {
      showToast(res.reason || 'Cannot place Artifact there.');
      renderOverworld();
      return;
    }
    if (res.unlockedResonances && res.unlockedResonances.length > 0) {
      audio.playResonance();
      if (gamepadUI) gamepadUI.rumble(110, 0.45, 0.55);
      const rNames = res.unlockedResonances.map((r) => `${r.icon} ${r.name}`).join(', ');
      showToast(`🌳 World Resonance Awakened: ${rNames}!`);
    } else {
      audio.playArtifactPlace();
      if (gamepadUI) gamepadUI.rumble(65, 0.20, 0.38);
      const art = Schemas.ARTIFACTS[artifactId];
      showToast(`✨ ${art ? art.landName : artifactId} manifested at (${col + 1},${row + 1})!`);
    }
    if (res.unlockedQuests && res.unlockedQuests.length > 0) {
      const q = res.unlockedQuests[0];
      showStoryModal({
        icon: q.npcIcon,
        portraitSrc: q.npcPortrait,
        title: `Quest Awakened: ${q.title}`,
        speaker: `${q.npcName} — ${q.npcRole}`,
        body: `"${q.introLine}"`,
        rewardsHtml: `<b>Click ${Schemas.ARTIFACTS[q.targetArtifactId].landName} on the map</b> to begin this episode!`,
        btnLabel: 'To the Map!',
      });
    }
    autoSave();
    checkAchievements();
    renderOverworld();
    renderTopStatus();
    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  function renderOverworldOracle() {
    if (!el.overworldOracle || !OverworldOracle) return;
    const sum = OverworldOracle.summarizeOracle(state, { LandMake, Schemas });
    const mode = oracleActiveTab === 'auto'
      ? (sum.placements.length > 0 ? 'place' : 'expedition')
      : oracleActiveTab;

    const tabBar = `<div style="display:flex;gap:5px;flex-wrap:wrap;margin-bottom:7px;align-items:center;">
      <button class="btn${mode === 'place' ? ' btn-primary' : ''}" data-oracle-tab="place" style="font-size:0.72rem;padding:3px 8px;">🗺 Place (${sum.placements.length})</button>
      <button class="btn${mode === 'expedition' ? ' btn-primary' : ''}" data-oracle-tab="expedition" style="font-size:0.72rem;padding:3px 8px;">⚔ Adventures (${sum.expeditions.length})</button>
      <span class="muted" style="font-size:0.7rem;margin-left:auto;">Resonances: <b>${sum.activeResCount}/${sum.totalResCount}</b></span>
    </div>`;

    let bodyHtml = '';
    if (mode === 'place') {
      if (sum.placements.length === 0) {
        bodyHtml = '<div class="muted" style="font-size:0.75rem;">Satchel empty! Clear a Land Quest or check <b>⚔ Adventures</b> to earn new Artifacts.</div>';
      } else {
        bodyHtml = sum.placements.map((rec, i) => `
          <div class="oracle-row${i === 0 ? ' oracle-top' : ''}">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;">
              <b>#${rec.rank} ${rec.artifact.icon} ${rec.artifact.landName} → (${rec.col + 1},${rec.row + 1})</b>
              <span class="muted" style="font-size:0.68rem;">✦ ${rec.projectedMana} Mana</span>
            </div>
            <div style="color:#4a351e;font-size:0.72rem;margin:3px 0 5px;">${rec.reasons.join(' · ')}</div>
            <div style="display:flex;gap:5px;flex-wrap:wrap;">
              <button class="btn" data-oracle-hl="${rec.artifactId}|${rec.col}|${rec.row}" style="font-size:0.7rem;padding:3px 8px;">🎯 Highlight</button>
              <button class="btn btn-primary" data-oracle-place="${rec.artifactId}|${rec.col}|${rec.row}" style="font-size:0.7rem;padding:3px 9px;">✨ Place Now</button>
            </div>
          </div>
        `).join('');
      }
    } else {
      if (sum.expeditions.length === 0) {
        bodyHtml = '<div class="muted" style="font-size:0.75rem;">Manifest a playable Land from your Artifact Satchel to unlock adventures!</div>';
      } else {
        bodyHtml = sum.expeditions.map((exp, i) => `
          <div class="oracle-row${i === 0 ? ' oracle-top' : ''}">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;">
              <b>#${exp.rank} ${exp.artifact.icon} ${exp.artifact.landName} (${exp.col + 1},${exp.row + 1})</b>
              <span class="muted" style="font-size:0.68rem;">+${exp.lootPct}% Loot</span>
            </div>
            <div style="color:#4a351e;font-size:0.72rem;margin:3px 0 5px;">${exp.tags.join(' · ')}</div>
            <div style="display:flex;gap:5px;flex-wrap:wrap;">
              <button class="btn" data-oracle-focus="${exp.col}|${exp.row}" style="font-size:0.7rem;padding:3px 8px;">🎯 Focus</button>
              <button class="btn btn-primary" data-oracle-enter="${exp.col}|${exp.row}" style="font-size:0.7rem;padding:3px 9px;">⚔ Enter</button>
            </div>
          </div>
        `).join('');
      }
    }

    el.overworldOracle.innerHTML = tabBar + bodyHtml;

    el.overworldOracle.querySelectorAll('[data-oracle-tab]').forEach((btn) => {
      btn.onclick = () => {
        oracleActiveTab = btn.dataset.oracleTab;
        renderOverworldOracle();
      };
    });
    el.overworldOracle.querySelectorAll('[data-oracle-hl]').forEach((btn) => {
      btn.onclick = () => {
        const [artId, cStr, rStr] = btn.dataset.oracleHl.split('|');
        highlightOracleMove(artId, Number(cStr), Number(rStr));
      };
    });
    el.overworldOracle.querySelectorAll('[data-oracle-place]').forEach((btn) => {
      btn.onclick = () => {
        const [artId, cStr, rStr] = btn.dataset.oraclePlace.split('|');
        executeOraclePlacement(artId, Number(cStr), Number(rStr));
      };
    });
    el.overworldOracle.querySelectorAll('[data-oracle-focus]').forEach((btn) => {
      btn.onclick = () => {
        const [cStr, rStr] = btn.dataset.oracleFocus.split('|');
        highlightOracleMove(null, Number(cStr), Number(rStr));
      };
    });
    el.overworldOracle.querySelectorAll('[data-oracle-enter]').forEach((btn) => {
      btn.onclick = () => {
        const [cStr, rStr] = btn.dataset.oracleEnter.split('|');
        const c = Number(cStr);
        const r = Number(rStr);
        const tile = state.grid && state.grid[r] && state.grid[r][c];
        if (tile && tile.artifactId) {
          inspectedCoord = { col: c, row: r };
          oracleHighlightCoord = null;
          promptEnterDungeon(tile);
        }
      };
    });
  }

  function renderWorldEventsTicker() {
    if (!el.worldEventsTicker || !LandMake.summarizeWorldEvents) return;
    const sum = LandMake.summarizeWorldEvents(state);
    if (!sum) return;
    if (sum.playableLandCount < 2) {
      el.worldEventsTicker.innerHTML =
        `<span class="muted"><b>🌀 Living World Events:</b> Place <b>2+ playable Lands</b> to awaken Shifting Mana Rifts, Wandering Caravans &amp; Ley-Line Surges (${sum.playableLandCount}/2).</span>`;
      return;
    }
    const chips = [];
    if (sum.active.rift && !sum.active.rift.resolved) {
      chips.push(
        `<button class="we-ticker-chip" data-we-art="${sum.active.rift.artifactId}" style="border-color:${sum.active.rift.anomaly.color};">🌀 ${sum.active.rift.anomaly.name} @ ${sum.active.rift.landName}</button>`
      );
    }
    if (sum.active.caravan) {
      chips.push(
        `<button class="we-ticker-chip" data-we-art="${sum.active.caravan.artifactId}" style="border-color:#d99126;">🐪 Caravan (${sum.active.caravan.discountPct}% off) @ ${sum.active.caravan.landName}</button>`
      );
    }
    if (sum.active.surge) {
      const se = sum.active.surge.effect;
      chips.push(
        `<button class="we-ticker-chip" data-we-art="${sum.active.surge.artifactId}" style="border-color:${(se && se.color) || '#e6b800'};">⚡ ${se ? se.spiritName : 'Mana'} Surge${sum.active.surge.resolved ? ' ✓' : ''} @ ${sum.active.surge.landName}</button>`
      );
    }
    el.worldEventsTicker.innerHTML =
      `<span style="font-weight:bold;color:#523c28;">✦ Active World Events:</span> ` +
      (chips.length > 0 ? chips.join('') : '<span class="muted">All anomalies stabilized today! Rest or advance day for fresh shifts.</span>') +
      `<button id="btn-ticker-almanac" class="btn" style="margin-left:auto;padding:2px 8px;font-size:0.71rem;">📖 Almanac (${sum.chronicle.totalResolved})</button>`;
    el.worldEventsTicker.querySelectorAll('.we-ticker-chip').forEach((btn) => {
      btn.onclick = () => {
        const artId = btn.dataset.weArt;
        const pos = state.placedArtifacts && state.placedArtifacts[artId];
        if (pos) {
          inspectedCoord = { col: pos.col, row: pos.row };
          syncOverworldCursorDOM();
        }
        openWorldEventsModal();
      };
    });
    const alBtn = document.getElementById('btn-ticker-almanac');
    if (alBtn) alBtn.onclick = () => openWorldEventsModal();
  }

  /** Dynamically size the 6x6 World Parchment square to fit 100% between top chrome and bottom gamepad bar! */
  function fitOverworldGridToViewport() {
    if (screen !== 'overworld') return;
    const wrap = document.getElementById('land-grid-wrap');
    if (!wrap || !wrap.parentElement) return;
    const rect = wrap.getBoundingClientRect();
    const gpBar = document.getElementById('gamepad-bar');
    const gpReserve = gpBar && !gpBar.classList.contains('hidden') ? gpBar.getBoundingClientRect().height + 16 : 16;
    const qtBar = el.quickTravelBar;
    const qtReserve = qtBar ? qtBar.getBoundingClientRect().height + 12 : 0;
    const availH = window.innerHeight - rect.top - gpReserve - qtReserve - 10;
    const availW = wrap.parentElement.clientWidth - 20;
    const target = Math.max(220, Math.min(500, Math.floor(Math.min(availW, availH))));
    wrap.style.width = `${target}px`;
    wrap.style.height = `${target}px`;
  }
  window.addEventListener('resize', () => fitOverworldGridToViewport());
  window.addEventListener('gamepadconnected', () => setTimeout(fitOverworldGridToViewport, 80));
  window.addEventListener('gamepaddisconnected', () => setTimeout(fitOverworldGridToViewport, 80));

  /** Phase 3: Highlight orthogonal neighbor tiles with live Mana Aura preview rings when hovering a placeable cell */
  function updatePlacementAuraPreview() {
    if (!el.gridContainer) return;
    el.gridContainer.querySelectorAll('.grid-cell').forEach((node) => {
      node.classList.remove('preview-aura', 'preview-target');
      node.style.removeProperty('--preview-aura-color');
      node.style.removeProperty('--preview-aura-fill');
    });
    if (!selectedArtifactId || !inspectedCoord) return;
    const { col, row } = inspectedCoord;
    const tile = state.grid[row] && state.grid[row][col];
    if (!tile || tile.artifactId) return;
    const pv = LandMake.previewArtifactPlacement(state, selectedArtifactId, col, row);
    if (!pv.ok || !pv.artifact) return;

    const elMeta = Schemas.ELEMENT_META && Schemas.ELEMENT_META[pv.artifact.primaryElement];
    const auraColor = (elMeta && elMeta.color) || '#56c271';
    const targetNode = el.gridContainer.querySelector(`.grid-cell[data-col="${col}"][data-row="${row}"]`);
    if (targetNode) targetNode.classList.add('preview-target');

    const neighbors = [
      [col - 1, row],
      [col + 1, row],
      [col, row - 1],
      [col, row + 1],
    ];
    for (const [nc, nr] of neighbors) {
      if (nc < 0 || nc >= LandMake.GRID_SIZE || nr < 0 || nr >= LandMake.GRID_SIZE) continue;
      const nb = el.gridContainer.querySelector(`.grid-cell[data-col="${nc}"][data-row="${nr}"]`);
      if (!nb) continue;
      nb.classList.add('preview-aura');
      nb.style.setProperty('--preview-aura-color', auraColor);
      nb.style.setProperty('--preview-aura-fill', `${auraColor}44`);
    }
  }

  /** Step 17 + Phase 3: Draw active Golden Ley-Lines AND live dashed Emerald preview connections on hover! */
  function renderLeyLines() {
    if (!el.leylineOverlay) return;
    const cellCenter = (idx) => idx * 100 + 50;
    const pairs = LandMake.getActiveResonancePairs(state);
    const activeSvg = pairs
      .map(({ from, to }) => {
        const x1 = cellCenter(from.col);
        const y1 = cellCenter(from.row);
        const x2 = cellCenter(to.col);
        const y2 = cellCenter(to.row);
        const mx = (x1 + x2) / 2;
        const my = (y1 + y2) / 2;
        return `
          <line class="ley-line" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" />
          <circle cx="${mx}" cy="${my}" r="8" fill="#ffe066" stroke="#805315" stroke-width="2.5" />
        `;
      })
      .join('');

    let previewSvg = '';
    if (selectedArtifactId && inspectedCoord) {
      const tile = state.grid[inspectedCoord.row] && state.grid[inspectedCoord.row][inspectedCoord.col];
      if (tile && !tile.artifactId) {
        const pv = LandMake.previewArtifactPlacement(state, selectedArtifactId, inspectedCoord.col, inspectedCoord.row);
        if (pv.ok) {
          const cx = cellCenter(inspectedCoord.col);
          const cy = cellCenter(inspectedCoord.row);
          const elMeta = Schemas.ELEMENT_META && Schemas.ELEMENT_META[pv.artifact.primaryElement];
          const auraCol = (elMeta && elMeta.color) || '#56c271';
          // Subtle orthogonal mana radiation tendrils
          const radDirs = [[-1, 0], [1, 0], [0, -1], [0, 1]];
          for (const [dc, dr] of radDirs) {
            const nc = inspectedCoord.col + dc;
            const nr = inspectedCoord.row + dr;
            if (nc < 0 || nc >= LandMake.GRID_SIZE || nr < 0 || nr >= LandMake.GRID_SIZE) continue;
            previewSvg += `<line x1="${cx}" y1="${cy}" x2="${cellCenter(nc)}" y2="${cellCenter(nr)}" stroke="${auraCol}" stroke-width="3" stroke-dasharray="4 6" opacity="0.65" />`;
          }
          // Glowing dashed emerald resonance preview lines to matching adjacent Lands
          for (const rDef of pv.resonances || []) {
            const partnerIds = [rDef.anchor, ...(rDef.partners || [])];
            for (const pId of partnerIds) {
              const pPos = state.placedArtifacts && state.placedArtifacts[pId];
              if (!pPos) continue;
              if (Math.abs(pPos.col - inspectedCoord.col) + Math.abs(pPos.row - inspectedCoord.row) === 1) {
                const px = cellCenter(pPos.col);
                const py = cellCenter(pPos.row);
                previewSvg += `<line class="ley-line-preview" x1="${cx}" y1="${cy}" x2="${px}" y2="${py}" />`;
                previewSvg += `<circle cx="${(cx + px) / 2}" cy="${(cy + py) / 2}" r="7" fill="#a8f0b8" stroke="#1f5c2d" stroke-width="2" />`;
              }
            }
          }
        }
      }
    }

    el.leylineOverlay.innerHTML = activeSvg + previewSvg;
  }

  function renderQuickTravel() {
    if (!el.quickTravelBar) return;
    const placedIds = Object.keys(state.placedArtifacts || {});
    const bpBtnHtml = MapBlueprints
      ? '<button id="btn-map-blueprints" class="btn btn-primary" style="padding:4px 9px;font-size:0.78rem;margin-left:auto;">🗺 Blueprints</button>'
      : '';
    if (placedIds.length === 0) {
      el.quickTravelBar.innerHTML =
        '<span class="muted">Place your Mailbox on the parchment to unlock Quick-Travel.</span>' + bpBtnHtml;
      const bpBtn = document.getElementById('btn-map-blueprints');
      if (bpBtn) bpBtn.onclick = () => openMapBlueprintsModal('curated');
      return;
    }
    el.quickTravelBar.innerHTML =
      '<span class="muted" style="align-self:center;font-weight:bold;">🧭 Quick-Travel:</span>' +
      placedIds
        .map((artId) => {
          const art = Schemas.ARTIFACTS[artId];
          const hasQ = Boolean(LandMake.getActiveQuestForLand(state, artId));
          return `<button class="btn" data-qt="${artId}" style="padding:4px 9px;font-size:0.78rem;">${art.icon} ${art.landName}${hasQ ? ' (!)' : ''}</button>`;
        })
        .join('') +
      bpBtnHtml;
    el.quickTravelBar.querySelectorAll('button[data-qt]').forEach((b) => {
      b.onclick = () => {
        const artId = b.dataset.qt;
        const pos = state.placedArtifacts[artId];
        if (!pos) return;
        inspectedCoord = { col: pos.col, row: pos.row };
        const tile = state.grid[pos.row][pos.col];
        if (Schemas.ARTIFACTS[artId].landType === 'hub') switchScreen('home');
        else promptEnterDungeon(tile);
      };
    });
    const bpBtn = document.getElementById('btn-map-blueprints');
    if (bpBtn) bpBtn.onclick = () => openMapBlueprintsModal('curated');
  }

  function renderWorldResonances() {
    const comp = LandMake.getWorldCompletion(state);
    const allResOn = (state.activeResonances || []).length >= Schemas.WORLD_RESONANCES.length;
    el.worldCompletion.innerHTML = `
      <div><b>Realm Mastery:</b> ${comp.pct}% ${state.finaleCleared ? '🌳✨' : ''}${allResOn ? ' · <span style="color:#427a48;font-weight:bold;">👑 ALL 5 LEY-LINES LIT!</span>' : ''}</div>
      <div class="mana-track" style="margin:4px 0 6px;"><div class="mana-fill" style="width:${comp.pct}%;background:#558b64"></div></div>
      <div class="muted">Lands ${comp.placed}/${comp.totalLands} · Quests ${comp.questsDone}/${comp.totalQuests} · Pets ${comp.petsUnlocked}/${comp.totalPets} · Golem T${comp.golemTier}/3</div>
    `;
    el.overworldResonances.innerHTML = Schemas.WORLD_RESONANCES.map((r) => {
      const on = (state.activeResonances || []).includes(r.id);
      return `<div class="quest-chip ${on ? 'done' : ''}" data-res-id="${r.id}" style="cursor:pointer;" title="Click for placement hint">
        <b>${r.icon} ${r.name}</b> ${on ? '★ ACTIVE' : '<span class="muted">(Dormant · Click for Tip)</span>'}<br>
        <small>${r.desc}</small>
      </div>`;
    }).join('');
    el.overworldResonances.querySelectorAll('.quest-chip').forEach((chip) => {
      chip.onclick = () => {
        const res = Schemas.WORLD_RESONANCES.find((x) => x.id === chip.dataset.resId);
        if (!res) return;
        const aName = Schemas.ARTIFACTS[res.anchor]?.landName || res.anchor;
        const pNames = res.partners.map((pid) => Schemas.ARTIFACTS[pid]?.landName || pid).join(' or ');
        showToast(`${res.icon} ${res.name}: Place ${pNames} directly adjacent (N/S/E/W) to ${aName}!`);
      };
    });
  }

  function renderTileInspector() {
    if (!el.inspectorBox) return;
    const tile = state.grid[inspectedCoord.row][inspectedCoord.col];
    const art = tile.artifactId ? Schemas.ARTIFACTS[tile.artifactId] : null;
    const manaBars = Schemas.ELEMENTS.map((elId) => {
      const m = Schemas.ELEMENT_META[elId];
      const val = tile.mana[elId];
      return `
        <div class="mana-row">
          <span class="mana-lbl">${m.icon} ${m.label}</span>
          <div class="mana-track"><div class="mana-fill" style="width:${(val / 5) * 100}%;background:${m.color}"></div></div>
          <span class="mana-val">${val}</span>
        </div>
      `;
    }).join('');

    const previewSrc = art ? art.mapIcon || art.bgImage : null;
    const previewHtml = previewSrc
      ? `<img class="insp-preview ${art.mapIcon ? 'diorama' : ''}" src="${previewSrc}" alt="${art.landName}" />`
      : '';

    // Step 15: Live Land-Make Placement Preview when hovering an empty tile with a selected Artifact
    let placementPreviewHtml = '';
    if (!art && selectedArtifactId) {
      const pv = LandMake.previewArtifactPlacement(state, selectedArtifactId, tile.col, tile.row);
      if (pv.ok) {
        const resBadges =
          pv.resonances.length > 0
            ? `<div style="color:#427a48;font-weight:bold;margin-top:3px;">★ Awakens Resonance: ${pv.resonances.map((r) => `${r.icon} ${r.name}`).join(', ')}!</div>`
            : '';
        placementPreviewHtml = `
          <div style="background:#eef7e8;border:1px solid #7ab378;border-radius:8px;padding:7px 9px;margin:7px 0;font-size:0.78rem;">
            <div><b>✨ Click to place ${pv.artifact.icon} ${pv.artifact.landName}</b></div>
            <div class="muted">Radiates: ${pv.radiationSummary || 'Gentle Mana'}</div>
            ${resBadges}
          </div>
        `;
      }
    }

    const relocateBtnHtml =
      art && art.id !== 'mailbox'
        ? `<button id="btn-relocate-land" class="btn" style="margin-top:8px;width:100%;font-size:0.78rem;">🗺 Reshape Land — Lift to Satchel (30g)</button>`
        : '';

    const spiritIds = Schemas.MANA_SPIRITS || [];
    const spiritChips = spiritIds.map((spId) => {
      const sm = Schemas.MANA_SPIRIT_META && Schemas.MANA_SPIRIT_META[spId];
      const v = (tile.spirits && tile.spirits[spId]) || 0;
      if (!sm) return '';
      return `<span style="display:inline-flex;align-items:center;gap:2px;padding:2px 5px;border-radius:6px;font-size:0.70rem;border:1px solid ${v > 0 ? sm.color : '#d7c49e'};background:${v > 0 ? '#fffaf0' : 'rgba(240,228,200,0.45)'};opacity:${v > 0 ? 1 : 0.65};">${sm.icon} <b>${sm.name}</b> ${v}</span>`;
    }).join('');
    const domSp = Schemas.MANA_SPIRIT_META && Schemas.MANA_SPIRIT_META[tile.modifiers.dominantSpirit || 'wisp'];
    const distTag = (tile.modifiers.distanceFromHome || 0) > 0
      ? ` · Dist ${tile.modifiers.distanceFromHome} (Lv.${tile.modifiers.enemyLevel || 1} · Rare +${tile.modifiers.rareDropBonusPct || 0}%)`
      : '';
    const domElKey = tile.modifiers.dominantElement || 'light';
    const domElLv = (tile.mana && tile.mana[domElKey]) || 0;
    const spellBonusPct = domElLv * 14;
    const forgeHintHtml = domElLv > 0
      ? `<div style="font-size:0.74rem;color:#5b421f;background:#fff4d4;border:1px solid #d9b86c;border-radius:6px;padding:4px 7px;margin:5px 0;">🎵 <b>${(Schemas.ELEMENT_META[domElKey] && Schemas.ELEMENT_META[domElKey].label) || domElKey} Spell Power: +${spellBonusPct}%</b> · Loot +${tile.modifiers.lootBonusPct || 0}%</div>`
      : '';
    const tileWeList = art && LandMake.getWorldEventsForArtifact ? LandMake.getWorldEventsForArtifact(state, art.id) : [];
    const worldEventBannerHtml = tileWeList.length > 0
      ? `<div style="background:#f8f0ff;border:1.5px solid #9d7bff;border-radius:8px;padding:6px 8px;margin:6px 0;font-size:0.76rem;">` +
        tileWeList.map((ev) => `<div><b>${ev.icon} ${ev.label}</b></div>`).join('') +
        `<button id="btn-insp-world-events" class="btn btn-primary" style="margin-top:5px;width:100%;font-size:0.74rem;padding:4px 8px;">🌀 Open World Events Almanac</button>` +
        `</div>`
      : '';

    el.inspectorBox.innerHTML = `
      ${previewHtml}
      <div class="insp-title">${art ? `${art.icon} ${art.landName}` : `Empty Tile (${tile.col + 1}, ${tile.row + 1})`}</div>
      <div class="insp-sub">${
        art
          ? art.landType === 'hub'
            ? 'Safe Hub — Click tile to Rest, check Journal & Temper Weapons.'
            : `Dungeon — Enemy Lv.${tile.modifiers.enemyLevel || 1} (HP ${tile.modifiers.enemyHpMult}× · Aggro ${tile.modifiers.aggressionMult || 1}× · Rare +${tile.modifiers.rareDropBonusPct || 0}%)`
          : tile.modifiers.totalMana > 0
            ? `Radiated Mana: ${tile.modifiers.totalMana} · Dominant Spirit: ${domSp ? `${domSp.icon} ${domSp.name}` : 'Wisp'}${distTag}`
            : 'Uncharted parchment. Place an adjacent Artifact here.'
      }</div>
      ${worldEventBannerHtml}
      ${forgeHintHtml}
      ${placementPreviewHtml}
      <div style="display:flex;flex-wrap:wrap;gap:4px;margin:6px 0;">${spiritChips}</div>
      <div class="mana-grid">${manaBars}</div>
      ${relocateBtnHtml}
    `;

    const inspWeBtn = document.getElementById('btn-insp-world-events');
    if (inspWeBtn) inspWeBtn.onclick = () => openWorldEventsModal();

    const relBtn = document.getElementById('btn-relocate-land');
    if (relBtn && art) {
      relBtn.onclick = () => {
        const res = LandMake.relocateArtifact(state, art.id);
        if (res.ok) {
          selectedArtifactId = art.id;
          audio.playCard();
          showToast(`🗺 Lifted ${res.artifact.landName} back to Satchel! Click a ★ RES tile to awaken a Resonance!`);
          renderOverworld();
          renderTopStatus();
          autoSave();
        } else {
          showToast(res.reason);
        }
      };
    }
  }

  function renderOverworldQuests() {
    if (!el.questSidebar) return;
    if (state.activeQuests.length === 0 && state.completedQuests.length === 0) {
      el.questSidebar.innerHTML =
        '<p class="muted">Explore <b>Whispering Woods</b> to the East of Home Village Square to awaken your first fairytale!</p>';
      return;
    }
    const items = [];
    for (const qId of state.activeQuests) {
      const q = Schemas.QUESTS.find((x) => x.id === qId);
      items.push(
        `<div class="quest-chip active" data-q-art="${q.targetArtifactId}" style="cursor:pointer;" title="Click to Fast-Travel to ${Schemas.ARTIFACTS[q.targetArtifactId].landName}!"><b>${q.npcIcon} ${q.title}</b><br><small>▶ Click to Travel to ${Schemas.ARTIFACTS[q.targetArtifactId].landName}</small></div>`
      );
    }
    for (const qId of state.completedQuests) {
      const q = Schemas.QUESTS.find((x) => x.id === qId);
      items.push(`<div class="quest-chip done">★ ${q.title} (Clear)</div>`);
    }
    el.questSidebar.innerHTML = items.join('');
    el.questSidebar.querySelectorAll('[data-q-art]').forEach((card) => {
      card.onclick = () => {
        const artId = card.dataset.qArt;
        const st = WorldContinent && WorldContinent.STAGE_BY_ARTIFACT && WorldContinent.STAGE_BY_ARTIFACT[artId];
        if (st) {
          fastTravelToContinentStage(st.id);
          return;
        }
        const pos = state.placedArtifacts && state.placedArtifacts[artId];
        if (!pos) return;
        inspectedCoord = { col: pos.col, row: pos.row };
        promptEnterDungeon(state.grid[pos.row][pos.col]);
      };
    });
  }

  function promptEnterDungeon(tile) {
    const art = Schemas.ARTIFACTS[tile.artifactId];
    const tileEvents = LandMake.getWorldEventsForArtifact ? LandMake.getWorldEventsForArtifact(state, tile.artifactId) : [];
    const activeRift = tileEvents.find((ev) => ev.kind === 'rift');
    const activeCaravan = tileEvents.find((ev) => ev.kind === 'caravan');
    const activeSurge = tileEvents.find((ev) => ev.kind === 'surge');

    // Non-blocking World Event Crossroads: let players choose Rift/Caravan/Surge OR proceed directly into normal Land/Quest!
    if (activeRift || activeCaravan) {
      const choices = [];
      let leadIcon = '🌀';
      let leadTitle = `${art.landName} — Active World Event`;
      let leadSpeaker = 'Living 6×6 Fa\'Diel Phenomenon';
      const descLines = [];

      if (activeRift) {
        leadIcon = '🌀';
        leadTitle = `${art.landName} — ${activeRift.anomaly.icon} ${activeRift.anomaly.name}`;
        descLines.push(`<b>🌀 Shifting Mana Rift:</b> ${activeRift.anomaly.desc}`);
        choices.push({
          label: `🌀 Stabilize ${activeRift.anomaly.name}`,
          sub: '2-Wave Anomaly + Elemental Boss · Bonus Gold, +2 Essences, Material & +1 Spirit Coin',
          primary: true,
          onSelect: () => launchRiftCombat(),
        });
      }
      if (activeCaravan) {
        const disc = WorldEvents ? WorldEvents.computeCaravanDiscountPct(state, Schemas) : 0;
        if (!activeRift) {
          leadIcon = '🐪';
          leadTitle = `${art.landName} — Wandering Caravan Camp`;
        }
        descLines.push(`<b>🐪 Wandering Caravan:</b> Rare rotating Forge Materials, Hybrid Seeds &amp; Spirit Coins (${disc}% off today).`);
        choices.push({
          label: `🐪 Visit Wandering Caravan (${disc}% Off)`,
          sub: activeCaravan.defended ? 'Browse discounted stock & unlocked Starlight Cache!' : 'Trade rare goods or Defend the Caravan for +15% extra discount!',
          primary: !activeRift,
          onSelect: () => openWorldEventsModal(),
        });
      }
      if (activeSurge && activeSurge.effect) {
        descLines.push(`<b>⚡ ${activeSurge.effect.spiritName} Ley-Line Surge:</b> +20% Elem DMG, +25% ST Charge, +40% Loot &amp; +2 Spirit Essences on clear.`);
      }
      choices.push({
        label: `⚔ Enter Normal Land / Quest (${art.landName})`,
        sub: 'Standard exploration & active Storybook Quests remain completely unblocked',
        primary: false,
        onSelect: () => enterLandNormalFlow(tile),
      });

      showStoryModal({
        icon: leadIcon,
        title: leadTitle,
        speaker: leadSpeaker,
        body: 'An anomalous current stirs across this Land on today\'s Mana Calendar. How would you like to proceed?',
        rewardsHtml: descLines.join('<br>'),
        choices,
        btnLabel: '',
      });
      return;
    }

    if (activeSurge && activeSurge.effect && audio && audio.playLeyLineSurge) {
      audio.playLeyLineSurge();
    }
    enterLandNormalFlow(tile);
  }

  function enterLandNormalFlow(tile) {
    const art = Schemas.ARTIFACTS[tile.artifactId];
    const quest = LandMake.getActiveQuestForLand(state, tile.artifactId);
    const ev = Schemas.STORYBOOK_EVENTS && Schemas.STORYBOOK_EVENTS[tile.artifactId];
    // 20/20 Boss Pre-Battle Story Confrontation Banner!
    const encDef = art && art.encounterId && Schemas.ENCOUNTERS && Schemas.ENCOUNTERS[art.encounterId];
    let bossConfrontHtml = '';
    if (encDef && Array.isArray(encDef.waves) && window.LOM && window.LOM.StoryChronicle) {
      let bossId = null;
      for (const wv of encDef.waves) {
        for (const sp of wv || []) {
          if (sp && sp.type && Schemas.ENEMIES[sp.type] && Schemas.ENEMIES[sp.type].isBoss) { bossId = sp.type; break; }
        }
        if (bossId) break;
      }
      const bDlg = bossId && window.LOM.StoryChronicle.getBossDialogue(bossId);
      const bDef = bossId && Schemas.ENEMIES[bossId];
      if (bDlg && bDef) {
        if (LandMake.recordBossConfrontation) LandMake.recordBossConfrontation(state, bossId);
        const domFate = window.LOM.StoryChronicle.getDominantFatePath(state.storyChronicle);
        const fateRetortHtml = domFate && domFate.totalPoints >= 2 && domFate.fateRetort
          ? `<br><span style="color:${domFate.color};font-size:0.75rem;">${domFate.icon} ${domFate.shortName} Vow: ${domFate.fateRetort}</span>`
          : '';
        bossConfrontHtml =
          `<div style="background:linear-gradient(135deg,#2c1928,#47253b);color:#fff7e6;border:1.5px solid #d9a441;border-radius:8px;padding:7px 9px;margin-bottom:8px;text-align:left;font-size:0.8rem;">` +
          `<b>👑 Boss Confrontation — ${bDef.name}:</b> <i>"${bDlg.preBattle}"</i><br>` +
          `<span style="color:#ffe066;">⚔ ${state.hero.name}: "${bDlg.heroRetort}"</span>${fateRetortHtml}` +
          `</div>`;
      }
    }

    // Step 15: Branching Fairytale Crossroads before entering any Land!
    if (ev) {
      const questBanner = bossConfrontHtml + (quest
        ? `<div style="background:#f9eed0;border:1px solid #d9a441;border-radius:8px;padding:7px 9px;margin-bottom:8px;text-align:left;font-size:0.82rem;"><b>📜 Active Episode — ${quest.title}:</b> "${quest.introLine}"</div>`
        : '');
      const choices = ev.choices.map((ch) => ({
        label: ch.label,
        sub: ch.sub,
        onSelect: () => {
          if (ch.costGold) {
            if (state.gold < ch.costGold) {
              showToast(`Need ${ch.costGold}g for ${ch.label} — entering without boon!`);
              startDungeonCombat(tile, null);
              return;
            }
            state.gold -= ch.costGold;
          }
          if (ch.grant) {
            if (ch.grant.gold) state.gold += ch.grant.gold;
            if (ch.grant.material) {
              state.materials[ch.grant.material] = (state.materials[ch.grant.material] || 0) + 1;
            }
          }
          if (ch.diary) state.diary.push(ch.diary);
          audio.playCard();
          renderTopStatus();
          startDungeonCombat(tile, ch.boon || null);
        },
      }));
      showStoryModal({
        icon: quest ? quest.npcIcon : ev.npcIcon,
        portraitSrc: (quest && quest.npcPortrait) || ev.portrait,
        title: quest ? `${art.landName} — ${quest.title}` : `${art.landName} — Fairytale Crossroads`,
        speaker: `${ev.npcName} — ${ev.npcRole}`,
        body: ev.prompt,
        rewardsHtml: `${questBanner}<b>Tile Mana Modifiers:</b> Enemy HP ${tile.modifiers.enemyHpMult}× · Loot Bonus +${tile.modifiers.lootBonusPct}%`,
        choices,
        btnLabel: `Skip Crossroads & Enter ${art.landName} ⚔`,
        onConfirm: () => startDungeonCombat(tile, null),
      });
      return;
    }

    if (quest) {
      showStoryModal({
        icon: quest.npcIcon,
        portraitSrc: quest.npcPortrait,
        title: quest.title,
        speaker: `${quest.npcName} — ${quest.npcRole}`,
        body: `"${quest.introLine}"`,
        rewardsHtml: `<b>Tile Mana Modifiers:</b> Enemy HP ${tile.modifiers.enemyHpMult}× · Loot Bonus +${tile.modifiers.lootBonusPct}%`,
        btnLabel: `Enter ${art.landName} ⚔`,
        onConfirm: () => startDungeonCombat(tile, null),
      });
    } else {
      startDungeonCombat(tile, null);
    }
  }

  // ==================== HOME TREEHOUSE HUB ====================

  let activeHomeWing = HomeWings ? HomeWings.loadSavedWing() : 'all';

  function renderHomeWingBar() {
    if (!HomeWings || !el.homeWingBar) return;
    const counts = HomeWings.getWingCounts();
    const badges = HomeWings.computeWingBadges(state, {
      LOM: window.LOM,
      LandMake,
      GrandAlmanac,
      StarForge,
      VillageTheater,
    });
    activeHomeWing = HomeWings.normalizeWingId(activeHomeWing);

    el.homeWingBar.innerHTML = HomeWings.WINGS.map((w) => {
      const isActive = w.id === activeHomeWing;
      const cnt = counts[w.id] || 0;
      const alertCnt = (badges.byWing && badges.byWing[w.id]) || 0;
      const pipHtml = alertCnt > 0
        ? `<span class="wing-alert-pip" title="${alertCnt} ready action${alertCnt > 1 ? 's' : ''}">★${alertCnt > 1 ? alertCnt : ''}</span>`
        : '';
      return `<button type="button" class="btn home-wing-btn${isActive ? ' active-wing' : ''}" role="tab" aria-selected="${isActive ? 'true' : 'false'}" data-home-wing="${w.id}" title="${w.desc}">${w.icon} ${w.label} <span class="wing-count-badge">${cnt}</span>${pipHtml}</button>`;
    }).join('');

    el.homeWingBar.querySelectorAll('[data-home-wing]').forEach((btn) => {
      btn.onclick = () => selectHomeWing(btn.dataset.homeWing, true);
    });

    if (el.homeWingSubtitle) {
      const def = HomeWings.WING_BY_ID[activeHomeWing] || HomeWings.WINGS[0];
      const wingAlerts = (badges.byWing && badges.byWing[activeHomeWing]) || 0;
      const alertSummary = wingAlerts > 0
        ? ` · ★ ${wingAlerts} actionable reward${wingAlerts > 1 ? 's' : ''} ready`
        : '';
      el.homeWingSubtitle.textContent = `${def.icon} ${def.label}: ${def.desc}${alertSummary}`;
    }

    // Filter Hearth wing buttons cleanly without touching pinned Core buttons
    if (el.homeHearthActions) {
      el.homeHearthActions.querySelectorAll('button[id]').forEach((btn) => {
        const visible = HomeWings.isButtonVisibleInWing(btn.id, activeHomeWing);
        btn.classList.toggle('wing-hidden', !visible);
      });
    }

    // Apply actionable ★ notification pips across Core + Hearth action buttons
    const decorateButton = (btn) => {
      const info = badges.byButton && badges.byButton[btn.id];
      const existingPip = btn.querySelector('.btn-alert-pip');
      if (btn.dataset.baseTitle === undefined) {
        btn.dataset.baseTitle = btn.getAttribute('title') || '';
      }
      if (info) {
        btn.classList.add('wing-has-alert');
        if (!existingPip) {
          const span = document.createElement('span');
          span.className = 'btn-alert-pip';
          span.setAttribute('aria-label', info.reason);
          span.textContent = info.count > 1 ? `★${info.count}` : '★';
          btn.appendChild(span);
        } else {
          existingPip.textContent = info.count > 1 ? `★${info.count}` : '★';
        }
        btn.setAttribute('title', btn.dataset.baseTitle ? `${btn.dataset.baseTitle} · ★ ${info.reason}` : `★ ${info.reason}`);
      } else {
        btn.classList.remove('wing-has-alert');
        if (existingPip) existingPip.remove();
        if (btn.dataset.baseTitle) btn.setAttribute('title', btn.dataset.baseTitle);
        else btn.removeAttribute('title');
      }
    };
    if (el.homeCoreActions) {
      el.homeCoreActions.querySelectorAll('button[id]').forEach(decorateButton);
    }
    if (el.homeHearthActions) {
      el.homeHearthActions.querySelectorAll('button[id]').forEach(decorateButton);
    }
  }

  function selectHomeWing(wingId, preserveFocus = false) {
    if (!HomeWings) return;
    activeHomeWing = HomeWings.saveSelectedWing(wingId);
    if (audio && typeof audio.playSwap === 'function') audio.playSwap();
    renderHomeWingBar();
    if (preserveFocus && el.homeWingBar) {
      const activeBtn = el.homeWingBar.querySelector(`[data-home-wing="${activeHomeWing}"]`);
      if (activeBtn) {
        if (gamepadUI && gamepadUI.activeGamepadMode) {
          gamepadUI._setFocus(activeBtn, true);
        } else if (typeof activeBtn.focus === 'function') {
          activeBtn.focus();
        }
      }
    }
    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  function renderHomeHub() {
    const w = state.hero.weapon;
    const btnMythic = document.getElementById('btn-mythic-rush');
    if (btnMythic) {
      btnMythic.onclick = () => {
        activeEncounterArtifactId = null;
        activeCombat = new Combat25D({
          encounterId: 'mythic_boss_rush',
          worldTier: state.worldTier || 1,
          worldCycle: state.worldCycle || 1,
          instrumentTuning: state.instrumentTuning || {},
          activeAllyMode: state.activeAllyMode || 'pet',
          ngPlusMode: state.ngPlusMode || 'normal',
          tileModifiers: { enemyHpMult: 1, enemyAtkMult: 1, lootBonusPct: 80, totalMana: 10, dominantElement: 'light' },
          heroStats: LandMake.getEffectiveHeroStats(state),
          hero: state.hero,
          corral: state.corral,
          golem: state.golem,
          storyGuest: LandMake.getStoryGuestProfile(state),
          orchard: state.orchard,
      alchemySatchel: state.alchemySatchel,
      spellGrimoire: state.spellGrimoire,
      bossSouls: state.bossSouls,
      bondParlor: state.bondParlor,
      geoAcademy: state.geoAcademy,
      niccoloBazaar: state.niccoloBazaar,
          spiritCoins: state.spiritCoins || 0,
          coopEnabled: state.coopEnabled,
          feelSettings: state.feelSettings,
          onRumble: (d, s, w) => gamepadUI && gamepadUI.rumble(d, s, w),
          audio,
        });
        if (!renderer) renderer = new WatercolorRenderer(el.canvas);
        keysDown.clear();
        switchScreen('combat');
      };
    }
    const btnPantheon = document.getElementById('btn-pantheon-rush');
    if (btnPantheon) {
      btnPantheon.onclick = () => {
        activeEncounterArtifactId = null;
        activeCombat = new Combat25D({
          encounterId: 'pantheon_boss_rush',
          worldTier: state.worldTier || 1,
          worldCycle: state.worldCycle || 1,
          instrumentTuning: state.instrumentTuning || {},
          activeAllyMode: state.activeAllyMode || 'pet',
          ngPlusMode: state.ngPlusMode || 'normal',
          tileModifiers: { enemyHpMult: 1, enemyAtkMult: 1, lootBonusPct: 140, totalMana: 12, dominantElement: 'light' },
          heroStats: LandMake.getEffectiveHeroStats(state),
          hero: state.hero,
          corral: state.corral,
          golem: state.golem,
          storyGuest: LandMake.getStoryGuestProfile(state),
          orchard: state.orchard,
      alchemySatchel: state.alchemySatchel,
      spellGrimoire: state.spellGrimoire,
      bossSouls: state.bossSouls,
      bondParlor: state.bondParlor,
      geoAcademy: state.geoAcademy,
      niccoloBazaar: state.niccoloBazaar,
          spiritCoins: state.spiritCoins || 0,
          coopEnabled: state.coopEnabled,
          feelSettings: state.feelSettings,
          onRumble: (d, s, w) => gamepadUI && gamepadUI.rumble(d, s, w),
          audio,
        });
        if (!renderer) renderer = new WatercolorRenderer(el.canvas);
        keysDown.clear();
        switchScreen('combat');
      };
    }
    const btnEternal = document.getElementById('btn-eternal-rush');
    if (btnEternal) {
      btnEternal.onclick = () => {
        activeEncounterArtifactId = null;
        activeCombat = new Combat25D({
          encounterId: 'eternal_20_boss_rush',
          worldTier: state.worldTier || 1,
          worldCycle: state.worldCycle || 1,
          instrumentTuning: state.instrumentTuning || {},
          activeAllyMode: state.activeAllyMode || 'pet',
          ngPlusMode: state.ngPlusMode || 'normal',
          tileModifiers: { enemyHpMult: 1, enemyAtkMult: 1, lootBonusPct: 260, totalMana: 16, dominantElement: 'light' },
          heroStats: LandMake.getEffectiveHeroStats(state),
          hero: state.hero,
          corral: state.corral,
          golem: state.golem,
          storyGuest: LandMake.getStoryGuestProfile(state),
          orchard: state.orchard,
      alchemySatchel: state.alchemySatchel,
      spellGrimoire: state.spellGrimoire,
      bossSouls: state.bossSouls,
      bondParlor: state.bondParlor,
      geoAcademy: state.geoAcademy,
      niccoloBazaar: state.niccoloBazaar,
          spiritCoins: state.spiritCoins || 0,
          coopEnabled: state.coopEnabled,
          feelSettings: state.feelSettings,
          onRumble: (d, s, w) => gamepadUI && gamepadUI.rumble(d, s, w),
          audio,
        });
        if (!renderer) renderer = new WatercolorRenderer(el.canvas);
        keysDown.clear();
        switchScreen('combat');
      };
    }
    const btnDepth = document.getElementById('btn-expedition-depth');
    if (btnDepth) {
      const dm = window.LOM && window.LOM.DungeonExpeditions
        ? window.LOM.DungeonExpeditions.getExpeditionDepthMeta(state.expeditionDepth || 'deep')
        : { shortLabel: '6-Room' };
      btnDepth.textContent = `🗺 Depth: ${dm.shortLabel}`;
      btnDepth.onclick = () => {
        const next = LandMake.cycleExpeditionDepth(state);
        audio.playSwap();
        showToast(`🗺 Expedition Depth: ${next.label}`);
        renderHomeHub();
      };
    }
    const btnTier = document.getElementById('btn-world-tier');
    if (btnTier) {
      const tm = window.LOM && window.LOM.DungeonExpeditions
        ? window.LOM.DungeonExpeditions.getWorldTierMeta(state.worldTier || 1)
        : { icon: '📖', name: 'Tier I · Storybook' };
      btnTier.textContent = `${tm.icon} ${tm.name}`;
      btnTier.onclick = () => {
        const next = LandMake.cycleWorldTier(state);
        audio.playSwap();
        showToast(`${next.icon} ${next.name} (HP ×${next.hpMult} · Loot ×${next.rewardMult})!`);
        renderHomeHub();
      };
    }
    const btnCycle = document.getElementById('btn-world-cycle');
    if (btnCycle) {
      btnCycle.textContent = `🔄 Cycle ${state.worldCycle || 1} → NG+`;
      btnCycle.onclick = () => {
        const ok = typeof window.confirm === 'function'
          ? window.confirm('Start next World Cycle NG+? Your 6×6 World Map & Quests reset, while Hero Lv, Gear, Pets, Orchard & Gold are kept with +50% Loot/XP!')
          : true;
        if (!ok) return;
        const res = LandMake.startNextWorldCycle(state);
        audio.playFanfare ? audio.playFanfare() : audio.playSwap();
        saveState();
        showToast(`🔄 World Cycle ${res.worldCycle} Begun! (+${(res.worldCycle - 1) * 50}% Loot/XP)`);
        renderAll();
        switchScreen('overworld');
      };
    }
    const btnNgPlus = document.getElementById('btn-ng-plus');
    if (btnNgPlus && window.LOM && window.LOM.NewGamePlus) {
      const ngp = window.LOM.NewGamePlus;
      const unlocked = ngp.isNewGamePlusUnlocked(state);
      const prof = ngp.getDifficultyProfile(state.ngPlusMode || 'normal');
      btnNgPlus.textContent = unlocked
        ? `${prof.icon || '☠'} NG+ (${prof.name})`
        : '🔒 NG+ (Clear Finale)';
      btnNgPlus.onclick = () => openNewGamePlusModal();
    }
    const btnAllyToggle = document.getElementById('btn-ally-mode-toggle');
    if (btnAllyToggle) {
      const mode = state.activeAllyMode === 'golem' ? 'golem' : 'pet';
      btnAllyToggle.textContent = mode === 'golem' ? '⚙ Ally: Golem' : '🐾 Ally: Pet';
      btnAllyToggle.onclick = () => {
        const nextMode = state.activeAllyMode === 'golem' ? 'pet' : 'golem';
        const res = LandMake.setActiveAllyMode(state, nextMode);
        if (res.ok) {
          audio.playSwap();
          showToast(nextMode === 'golem' ? '⚙ Active Ally: Programmed Clockwork Golem!' : '🐾 Active Ally: Monster Corral Pet!');
          autoSave();
          renderHomeHub();
        } else {
          showToast(res.reason);
        }
      };
    }
    const golemGridEl = document.getElementById('home-golem-grid');
    if (golemGridEl && window.LOM && window.LOM.GolemWorkshop) {
      const gw = window.LOM.GolemWorkshop;
      gw.ensureGolemWorkshopState(state.golem);
      const compiled = gw.compileGolemGrid(state.golem.logicGrid);
      const blockOrder = [null, ...Object.keys(gw.LOGIC_BLOCKS)];
      const linkedCells = new Set();
      (compiled.activeLinks || []).forEach((lnk) => {
        linkedCells.add(lnk.a);
        linkedCells.add(lnk.b);
      });
      const presetsHtml = Object.values(gw.TACTICAL_PRESETS || {}).map((pr) =>
        `<button class="btn" data-golem-preset="${pr.id}" title="${pr.desc}" style="padding:3px 7px;font-size:0.69rem;">${pr.icon} ${pr.name}</button>`
      ).join('');
      const cellsHtml = state.golem.logicGrid.map((bid, idx) => {
        const blk = bid ? gw.LOGIC_BLOCKS[bid] : null;
        const isLinked = linkedCells.has(idx);
        const title = blk ? `${blk.name} (${blk.element}) — ${blk.desc}` : 'Empty Logic Slot (click to cycle)';
        return `<button class="btn" data-golem-cell="${idx}" title="${title}" style="position:relative;z-index:1;padding:4px 2px;font-size:0.7rem;min-height:38px;${isLinked ? 'border-color:#d49b27;box-shadow:0 0 0 1px rgba(212,155,39,0.35);' : ''}">${blk ? `${blk.icon} ${blk.name.split(' ')[0]}` : '＋ Empty'}</button>`;
      }).join('');
      const svgLinksHtml = (compiled.activeLinks || []).map((lnk) => {
        const x1 = (lnk.a % 3) * 100 + 50;
        const y1 = Math.floor(lnk.a / 3) * 42 + 21;
        const x2 = (lnk.b % 3) * 100 + 50;
        const y2 = Math.floor(lnk.b / 3) * 42 + 21;
        const mx = (x1 + x2) / 2;
        const my = (y1 + y2) / 2;
        const isSyn = lnk.kind === 'synergy';
        return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${lnk.color}" stroke-width="${isSyn ? 4.5 : 3}" stroke-opacity="0.72" stroke-linecap="round"${isSyn ? '' : ' stroke-dasharray="5 4"'} />
          <circle cx="${mx}" cy="${my}" r="${isSyn ? 5.2 : 3.8}" fill="${lnk.color}" stroke="#2b1e14" stroke-width="1.4" />`;
      }).join('');
      const perks = [];
      if (compiled.hasBeam) perks.push('⚡ BEAM');
      if (compiled.healPulse > 0) perks.push(`💚 +${compiled.healPulse} HP/5s`);
      if (compiled.stChargeBonus > 0) perks.push(`🔋 +${compiled.stChargeBonus} ST`);
      if (compiled.gravitySlow > 0) perks.push(`🌀 ${compiled.gravitySlow.toFixed(1)}s SLOW`);
      const synStr = compiled.synergies.length > 0
        ? compiled.synergies.map((s) => `<b>${s.name}</b>`).join(' · ')
        : 'Place adjacent matching elements or pair blocks for circuits!';
      golemGridEl.innerHTML = `
        <div style="margin-bottom:4px;"><b>3×3 Logic-Block Grid</b> (10 blocks · click cell to cycle) · ATK +${compiled.atkBonus} · DEF +${compiled.defBonus} · SPD +${compiled.speedBonus} · Sync +${Math.round(compiled.syncBonusMult * 100)}%${perks.length ? ` · ${perks.join(' · ')}` : ''}</div>
        <div style="display:flex;gap:4px;flex-wrap:wrap;margin-bottom:5px;align-items:center;"><span class="muted" style="font-size:0.69rem;">Presets:</span>${presetsHtml}</div>
        <div style="position:relative;margin-bottom:5px;">
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;">${cellsHtml}</div>
          <svg id="golem-circuit-svg" viewBox="0 0 300 126" preserveAspectRatio="none" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:2;overflow:visible;">${svgLinksHtml}</svg>
        </div>
        <div class="muted" style="font-size:0.71rem;">Circuits (${compiled.synergies.length}/6): ${synStr}${compiled.elementPairCount > 0 ? ` · ${compiled.elementPairCount} Elem Pair(s)` : ''}</div>
      `;
      golemGridEl.querySelectorAll('[data-golem-preset]').forEach((btn) => {
        btn.onclick = () => {
          const res = LandMake.applyGolemPreset(state, btn.dataset.golemPreset);
          if (res.ok) {
            audio.playSwap();
            showToast(`⚙ Loaded ${res.preset.icon} ${res.preset.name} (${res.compiled.synergies.length} circuits)!`);
            autoSave();
            renderHomeHub();
          }
        };
      });
      golemGridEl.querySelectorAll('[data-golem-cell]').forEach((btn) => {
        btn.onclick = () => {
          const idx = Number(btn.dataset.golemCell);
          const cur = state.golem.logicGrid[idx] || null;
          const next = blockOrder[(blockOrder.indexOf(cur) + 1) % blockOrder.length];
          const res = LandMake.placeGolemLogicBlock(state, idx, next);
          if (res.ok) {
            audio.playSwap();
            autoSave();
            renderHomeHub();
          }
        };
      });
    }
    const instTunerEl = document.getElementById('home-instrument-tuner');
    if (instTunerEl && window.LOM && window.LOM.InstrumentMagic) {
      const im = window.LOM.InstrumentMagic;
      const tuning = im.ensureInstrumentTuning(state);
      const rows = Object.values(Schemas.INSTRUMENTS).map((inst) => {
        const rank = tuning[inst.id] || 0;
        const equipped = state.hero.activeInstrument === inst.id;
        const recipe = im.INSTRUMENT_TUNE_RECIPES && im.INSTRUMENT_TUNE_RECIPES[inst.id];
        const matTitle = recipe ? `Tune using 1 ${recipe.label}` : 'Tune with Material + Essence';
        return `<div style="display:flex;align-items:center;justify-content:space-between;gap:5px;padding:3px 0;border-bottom:1px dashed #e2cfa4;flex-wrap:wrap;">
          <button class="btn ${equipped ? 'btn-primary' : ''}" data-inst-equip="${inst.id}" style="padding:3px 7px;font-size:0.72rem;">${inst.icon} ${inst.name} ${equipped ? '★' : ''}</button>
          <span class="muted" style="font-size:0.71rem;">Rank ${rank}/${im.MAX_TUNING_RANK} (+${rank * 12}%)</span>
          <span style="display:flex;gap:4px;">
            <button class="btn" data-inst-tune="${inst.id}" style="padding:2px 6px;font-size:0.7rem;" ${rank >= im.MAX_TUNING_RANK ? 'disabled' : ''}>✨ Coin</button>
            <button class="btn" data-inst-mat-tune="${inst.id}" title="${matTitle}" style="padding:2px 6px;font-size:0.7rem;" ${rank >= im.MAX_TUNING_RANK ? 'disabled' : ''}>⚒ Mat+Ess</button>
          </span>
        </div>`;
      }).join('');
      instTunerEl.innerHTML = `<div style="margin-bottom:4px;"><b>♪ Combat Instrument Magic Tuner</b> · Spirit Coins: <b>${state.spiritCoins || 0}</b></div>${rows}`;
      instTunerEl.querySelectorAll('[data-inst-equip]').forEach((btn) => {
        btn.onclick = () => {
          LandMake.selectInstrument(state, btn.dataset.instEquip);
          audio.playInstrumentChord(btn.dataset.instEquip, 2);
          showToast(`♪ Equipped ${Schemas.INSTRUMENTS[btn.dataset.instEquip].name}!`);
          autoSave();
          renderHomeHub();
        };
      });
      instTunerEl.querySelectorAll('[data-inst-tune]').forEach((btn) => {
        btn.onclick = () => {
          const res = LandMake.tuneInstrument(state, btn.dataset.instTune, 1);
          if (res.ok) {
            audio.playInstrumentChord(btn.dataset.instTune, res.rank);
            showToast(`♪ Tuned ${Schemas.INSTRUMENTS[btn.dataset.instTune].name} to Rank ${res.rank}!`);
            autoSave();
            renderHomeHub();
            renderTopStatus();
          } else {
            showToast(res.reason);
          }
        };
      });
      instTunerEl.querySelectorAll('[data-inst-mat-tune]').forEach((btn) => {
        btn.onclick = () => {
          const res = LandMake.tuneInstrumentWithMaterial(state, btn.dataset.instMatTune);
          if (res.ok) {
            audio.playInstrumentChord(btn.dataset.instMatTune, res.rank);
            showToast(`⚒ Forged ${Schemas.INSTRUMENTS[btn.dataset.instMatTune].name} to Rank ${res.rank} (${res.recipe.label})!`);
            autoSave();
            renderHomeHub();
            renderTopStatus();
          } else {
            showToast(res.reason);
          }
        };
      });
    }
    const eff = LandMake.getEffectiveHeroStats(state);
    const day = LandMake.getManaDay(state);
    const inf = w.infusedElement ? Schemas.ELEMENT_META[w.infusedElement] : null;
    const petDef = Schemas.PET_SPECIES[state.corral.activeSpecies] || Schemas.PET_SPECIES.rabite;
    const golemNames = ['Brass Golem', 'Mythril Golem', 'Adamant Golem'];
    const gDisplayName = state.golem.customGolemName || golemNames[state.golem.tier - 1];
    const golemStr = state.golem.built
      ? ` · <b>Golem:</b> ⚙ ${gDisplayName} (${state.golem.logic.toUpperCase()})`
      : '';
    const nextXp = LandMake.getXpForNextLevel(state.hero.level || 1);
    const aura = LandMake.getWeaponAuraTier(w.temperLevel || 0);
    const bladeAura = LandMake.getWeaponBladeAura ? LandMake.getWeaponBladeAura(w) : null;
    const auraLabel = bladeAura && bladeAura.label ? `${bladeAura.icon || '✦'} ${bladeAura.label}` : (aura.tier >= 2 ? `✦ ${aura.label} Aura` : '');
    const auraColor = (bladeAura && bladeAura.color) || aura.color || '#ffe066';
    const auraTag = auraLabel ? ` · <span style="color:${auraColor};background:#2c2119;padding:1px 6px;border-radius:6px;font-size:0.78rem;">${auraLabel}</span>` : '';
    const armorDefVal = eff.totalDef || 0;
    const resEntries = Object.entries(eff.elementResistances || {}).filter(([, v]) => v > 0);
    const resTag = resEntries.length > 0
      ? ` · Res: ${resEntries.map(([k, v]) => `${(Schemas.ELEMENT_META[k] && Schemas.ELEMENT_META[k].icon) || k}${v}%`).join(' ')}`
      : '';
    el.homeHeroStats.innerHTML = `
      <div><b>Hero:</b> ${state.hero.name} (<b>Lv.${state.hero.level || 1}</b> · XP ${state.hero.xp || 0}/${nextXp}) · <b>HP:</b> ${state.hero.hp}/${state.hero.maxHp} · <b>DEF:</b> ${armorDefVal}${resTag} · <b>Gold:</b> ${state.gold}g · <b>${day.icon} ${day.name}</b></div>
      <div><b>Active Weapon:</b> ${eff.weaponClass.icon} ${w.name} — <b>${eff.totalAtk} ATK</b> · Crit ${Math.round((eff.critChance || 0.12) * 100)}% · ST ${Math.round(eff.stMult * 100)}% ${inf ? `(${inf.icon} ${inf.label})` : ''}${auraTag}</div>
      <div><b>AI Companion:</b> ${petDef.icon} ${petDef.name} (Lv.${state.corral.petLevel})${golemStr} · <b>ST Art:</b> ${eff.weaponClass.stName}</div>
    `;

    // Step 3 & 6: Trent's Orchard & Monster Corral (+ Lv.5+ Evolution!)
    const c = state.corral;
    const o = state.orchard;
    const lockedLeft = Object.keys(Schemas.PET_SPECIES).filter((id) => !c.unlockedSpecies.includes(id)).length;
    const curPetName = c.customPetName || (c.evolved ? petDef.evolvedName : petDef.name);
    const curPetIcon = c.evolved ? petDef.evolvedIcon : petDef.icon;
    const curPetDesc = c.evolved ? petDef.evolvedDesc : petDef.desc;
    const hearts = '♥'.repeat(c.petBond || 1) + '♡'.repeat(Math.max(0, 5 - (c.petBond || 1)));
    const petPortraitSrc =
      c.activeSpecies === 'polter_box'
        ? 'assets/characters/pet_polter_box.jpg'
        : c.activeSpecies === 'land_dragon'
          ? 'assets/characters/pet_land_dragon.jpg'
          : 'assets/characters/pet_rabite.jpg';
    const hw = window.LOM && window.LOM.HomeWorkshops;
    const petTraits = hw ? hw.summarizePetPersonalityBonuses(c) : { dominantTrait: 'balanced', atkBonus: 0, defBonus: 0, lootBonusPct: 0 };
    const almanacProg = hw && o ? hw.getOrchardAlmanacProgress(o) : null;
    if (el.btnOrchardAlmanac && almanacProg) {
      el.btnOrchardAlmanac.textContent = `📖 Almanac (${almanacProg.discoveredCount}/${almanacProg.totalProduce})`;
    }
    if (hw && o && o.seeds) {
      if (!orchardSeedA || (o.seeds[orchardSeedA] || 0) < 1) {
        orchardSeedA = Object.keys(hw.SEED_CATALOG).find((sid) => (o.seeds[sid] || 0) > 0) || null;
      }
      if (orchardSeedB && (orchardSeedB === orchardSeedA || (o.seeds[orchardSeedB] || 0) < 1)) {
        orchardSeedB = null;
      }
    }
    const seedPouchHtml = hw && o && o.seeds
      ? Object.values(hw.SEED_CATALOG).map((sd) => {
          const qty = o.seeds[sd.id] || 0;
          const isA = orchardSeedA === sd.id;
          const isB = orchardSeedB === sd.id;
          const tag = isA ? ' [1]' : isB ? ' [2]' : '';
          const border = isA ? 'border-color:#d9a441;background:#fdf3d4;' : isB ? 'border-color:#2a9d8f;background:#dff5f1;' : '';
          return `<button class="craft-opt" data-m3-pick-seed="${sd.id}" ${qty < 1 ? 'disabled style="opacity:0.45;padding:3px 6px;font-size:0.73rem;"' : `style="padding:3px 6px;font-size:0.73rem;${border}"`}>${sd.icon} ${sd.name.replace(' Seed', '')} ×${qty}${tag}</button>`;
        }).join(' ') + (orchardSeedB ? ` <button class="craft-opt" data-m3-clear-seed="1" style="padding:3px 6px;font-size:0.72rem;">✕ Single</button>` : '')
      : '';
    let crossPreviewHtml = '';
    if (hw && o && orchardSeedA) {
      const sA = hw.SEED_CATALOG[orchardSeedA];
      if (orchardSeedB) {
        const sB = hw.SEED_CATALOG[orchardSeedB];
        const hyb = hw.getCrossbreedRecipe(orchardSeedA, orchardSeedB);
        const known = hyb && almanacProg && almanacProg.discovered.includes(hyb.id);
        crossPreviewHtml = known
          ? `<div style="font-size:0.74rem;color:#1f6f63;margin-top:3px;">🧬 <b>Crossbreed:</b> ${sA.icon}+${sB.icon} → ${hyb.icon} <b>${hyb.name}</b> (${hyb.desc})</div>`
          : `<div style="font-size:0.74rem;color:#7a4d11;margin-top:3px;">🧬 <b>New Crossbreed:</b> ${sA.icon} ${sA.name} + ${sB.icon} ${sB.name} → ✨ <b>??? Rare Hybrid</b> (+20g &amp; +1 Spirit Coin on 1st harvest!)</div>`;
      } else {
        const baseP = hw.PRODUCE_CATALOG[sA.produceId];
        crossPreviewHtml = `<div class="muted" style="font-size:0.73rem;margin-top:3px;">🌱 <b>Single Seed:</b> ${sA.icon} ${sA.name} → ${baseP.icon} ${baseP.name} (click a 2nd seed to crossbreed!)</div>`;
      }
    }
    const plotsHtml = hw && o
      ? (o.plots || [null, null, null]).map((pl, idx) => {
          if (!pl) {
            if (!orchardSeedA) return `<span class="muted" style="font-size:0.72rem;">P${idx + 1}: Empty</span>`;
            const sA = hw.SEED_CATALOG[orchardSeedA];
            const sB = orchardSeedB ? hw.SEED_CATALOG[orchardSeedB] : null;
            const label = sB ? `🧬 Cross P${idx + 1} (${sA.icon}+${sB.icon})` : `${sA.icon} Plant P${idx + 1}`;
            return `<button class="craft-opt" data-m3-plant="${idx}" style="padding:3px 6px;font-size:0.74rem;">${label}</button>`;
          }
          const pDef = hw.PRODUCE_CATALOG[pl.produceId];
          if (pl.stage >= pl.maxStage) {
            return `<button class="craft-opt" data-m3-harvest="${idx}" style="padding:3px 6px;font-size:0.74rem;border-color:#ffe066;background:#fff8db;">${pDef ? pDef.icon : '✨'} Pick P${idx + 1}</button>`;
          }
          return `<span class="muted" style="font-size:0.74rem;">${pl.isHybrid ? '🧬' : ''}${pDef ? pDef.icon : '🌱'} P${idx + 1} (${pl.stage}/${pl.maxStage})</span>`;
        }).join(' ')
      : '';
    const produceHtml = hw && o && o.produceBag
      ? Object.values(hw.PRODUCE_CATALOG).filter((p) => (o.produceBag[p.id] || 0) > 0).map((p) => {
          const feedBtn = `<button class="craft-opt" data-m3-feed="${p.id}" style="padding:3px 6px;font-size:0.74rem;">${p.icon} Feed ${p.name} (×${o.produceBag[p.id]})</button>`;
          if (!p.isHybrid || !Array.isArray(p.distillSpirits)) return feedBtn;
          const spIcons = p.distillSpirits.map((sp) => (Schemas.MANA_SPIRIT_META[sp] ? Schemas.MANA_SPIRIT_META[sp].icon : sp)).join('+');
          return `${feedBtn}<button class="craft-opt" data-m3-distill="${p.id}" title="Distill 1 ${p.name} into +1 Spirit Essences" style="padding:3px 6px;font-size:0.73rem;border-color:#72efdd;">✦ Distill ${spIcons}</button>`;
        }).join(' ')
      : '';
    const almanacLine = almanacProg
      ? `<div class="muted" style="font-size:0.74rem;">📖 <b>Almanac:</b> ${almanacProg.discoveredCount}/${almanacProg.totalProduce} (${almanacProg.hybridDiscoveredCount}/${almanacProg.totalHybrids} Hybrids) · Bonuses: +${almanacProg.bonusAtk} ATK, +${almanacProg.bonusHp} HP, +${almanacProg.bonusLootPct}% Loot</div>`
      : '';
    el.homeCorralInfo.innerHTML = `
      <div style="display:flex;gap:10px;align-items:center;">
        <img src="${petPortraitSrc}" alt="${curPetName}" style="width:58px;height:58px;border-radius:10px;border:2px solid var(--gold);flex-shrink:0;" />
        <div>
          <div><b>Orchard Ripeness:</b> ${Math.floor(o.ripeness)}% · <b>Basket:</b> ${o.produce} Produce · <b>Eggs:</b> ${c.eggs}</div>
          <div><b>Active Pet:</b> ${curPetIcon} <b>${curPetName}</b> (Lv.${c.petLevel} · <span style="color:#c84b4b;">${hearts}</span> Bond · <b>${petTraits.dominantTrait}</b>) — ${curPetDesc}</div>
          <div class="muted" style="font-size:0.75rem;">Trait Bonuses: +${petTraits.atkBonus} ATK · +${petTraits.defBonus} DEF · +${petTraits.lootBonusPct}% Loot</div>
          ${almanacLine}
          <div class="muted">Unlocked: ${c.unlockedSpecies.map((id) => (c.evolved ? Schemas.PET_SPECIES[id].evolvedIcon : Schemas.PET_SPECIES[id].icon) + ' ' + (c.evolved ? Schemas.PET_SPECIES[id].evolvedName : Schemas.PET_SPECIES[id].name)).join(' · ')}</div>
        </div>
      </div>
      ${seedPouchHtml ? `<div style="display:flex;gap:4px;flex-wrap:wrap;margin-top:6px;align-items:center;"><b>🌰 Seeds:</b> ${seedPouchHtml}</div>${crossPreviewHtml}` : ''}
      ${plotsHtml ? `<div style="display:flex;gap:5px;flex-wrap:wrap;margin-top:5px;align-items:center;"><b>🪴 Plots:</b> ${plotsHtml}</div>` : ''}
      ${produceHtml ? `<div style="display:flex;gap:5px;flex-wrap:wrap;margin-top:4px;align-items:center;"><b>🧺 Raise / Distill:</b> ${produceHtml}</div>` : ''}
    `;
    el.homeCorralInfo.querySelectorAll('[data-m3-pick-seed]').forEach((b) => {
      b.onclick = () => {
        const sid = b.dataset.m3PickSeed;
        if (orchardSeedA === sid) {
          orchardSeedA = orchardSeedB;
          orchardSeedB = null;
        } else if (orchardSeedB === sid) {
          orchardSeedB = null;
        } else if (!orchardSeedA) {
          orchardSeedA = sid;
        } else if (!orchardSeedB) {
          orchardSeedB = sid;
        } else {
          orchardSeedA = orchardSeedB;
          orchardSeedB = sid;
        }
        audio.playUiClick();
        renderHomeHub();
      };
    });
    el.homeCorralInfo.querySelectorAll('[data-m3-clear-seed]').forEach((b) => {
      b.onclick = () => {
        orchardSeedB = null;
        audio.playUiClick();
        renderHomeHub();
      };
    });
    el.homeCorralInfo.querySelectorAll('[data-m3-plant]').forEach((b) => {
      b.onclick = () => {
        const res = LandMake.plantOrchardSeed(state, Number(b.dataset.m3Plant), orchardSeedA, orchardSeedB);
        if (res.ok) {
          audio.playArtifactPlace();
          const msg = res.isHybrid && res.seed2
            ? `🧬 Crossbred ${res.seed.icon} + ${res.seed2.icon}! Clear 2 dungeons to harvest!`
            : `🌱 Planted ${res.seed.name}! Clear 2 dungeons to grow!`;
          showToast(msg);
          autoSave();
          renderHomeHub();
        } else {
          showToast(res.reason);
        }
      };
    });
    el.homeCorralInfo.querySelectorAll('[data-m3-harvest]').forEach((b) => {
      b.onclick = () => {
        const res = LandMake.harvestOrchardPlot(state, Number(b.dataset.m3Harvest));
        if (res.ok) {
          if (res.isFirstDiscovery || res.milestoneHit) audio.playTrophy();
          else audio.playCrystal(2);
          const extra = res.milestoneHit
            ? ` ★ ALMANAC MILESTONE: ${res.unlockedMilestones.map((m) => m.label).join(' · ')}!`
            : res.isFirstDiscovery
              ? ` ✨ NEW ALMANAC ENTRY! (+${res.discoveryGold}g & +${res.discoverySpiritCoins} Spirit Coin!)`
              : '';
          showToast(`🧺 Harvested ×${res.quantity} ${res.produceDef.icon} ${res.produceDef.name}!${extra}`);
          autoSave();
          renderTopStatus();
          renderHomeHub();
        } else {
          showToast(res.reason);
        }
      };
    });
    el.homeCorralInfo.querySelectorAll('[data-m3-feed]').forEach((b) => {
      b.onclick = () => {
        const res = LandMake.feedProduceToPet(state, b.dataset.m3Feed);
        if (res.ok) {
          audio.playHeal();
          showToast(`🐾 Fed ${res.produceDef.name}! Personality: ${res.dominantTrait}!`);
          autoSave();
          renderTopStatus();
          renderHomeHub();
        } else {
          showToast(res.reason);
        }
      };
    });
    el.homeCorralInfo.querySelectorAll('[data-m3-distill]').forEach((b) => {
      b.onclick = () => {
        const res = LandMake.distillOrchardProduce(state, b.dataset.m3Distill);
        if (res.ok) {
          audio.playTemper();
          const spNames = res.spiritsGranted
            .map((sp) => (Schemas.MANA_SPIRIT_META[sp] ? `${Schemas.MANA_SPIRIT_META[sp].icon} ${Schemas.MANA_SPIRIT_META[sp].name}` : sp))
            .join(' + ');
          showToast(`✦ Distilled ${res.produceDef.icon} ${res.produceDef.name} → +1 ${spNames}!`);
          autoSave();
          renderHomeHub();
        } else {
          showToast(res.reason);
        }
      };
    });
    el.btnHatchPet.textContent = c.eggs > 0 && lockedLeft > 0 ? `🥚 Hatch Egg (${c.eggs})` : '🔄 Swap Active Pet';
    el.btnEvolvePet.textContent = c.evolved ? '★ Ascended MAX' : `✨ Evolve (Lv.5 · 80g)`;

    // Phase 4 & 5: Story Guest Party Slot (1 Guest fights alongside 1 Pet or Golem + Bond Auras & Orchard Gifting!)
    const sgBox = document.getElementById('home-story-guests');
    const sgMod = LandMake.StoryGuests || (window.LOM && window.LOM.StoryGuests);
    const hwMod = window.LOM && window.LOM.HomeWorkshops;
    if (sgBox && sgMod) {
      const gs = sgMod.ensureGuestState(state);
      const produceCatalog = (hwMod && hwMod.PRODUCE_CATALOG) || {};
      const bag = (state.orchard && state.orchard.produceBag) || {};
      const activeAura = sgMod.getActiveGuestAura(state);
      const activeAuraBanner = activeAura && activeAura.auraName
        ? `<div style="padding:4px 7px;margin-bottom:5px;border-radius:7px;background:#fff4d4;border:1px solid #d49b27;font-size:0.73rem;">✨ <b>Active Bond Aura:</b> ${activeAura.auraName} (Tier ${activeAura.tier}/3) — ${activeAura.summary}</div>`
        : '';
      const guestCards = Object.values(sgMod.STORY_GUESTS).map((def) => {
        const prog = sgMod.getGuestProgress(state, def.id);
        const favDef = produceCatalog[def.favoriteProduceId] || { icon: '🌿', name: def.favoriteProduceId };
        const thumb = def.portrait
          ? `<img src="${def.portrait}" alt="${def.name}" style="width:38px;height:38px;border-radius:8px;border:2px solid ${def.accent || '#d49b27'};object-fit:cover;flex-shrink:0;" />`
          : '';
        if (!prog.unlocked) {
          return `<div style="opacity:0.65;border:1px dashed #c8b288;border-radius:8px;padding:6px 8px;margin-top:5px;font-size:0.74rem;display:flex;gap:8px;align-items:center;">${thumb}<div>🔒 <b>${def.icon} ${def.name}</b> — ${def.roleLabel}<br><small>Aura: ${def.bondAura.name} (${def.bondAura.summary}) · Loves ${favDef.icon} ${favDef.name}</small></div></div>`;
        }
        const pct = Math.min(100, Math.round((prog.xpIntoLevel / prog.xpForNextLevel) * 100));
        const hasFav = (bag[def.favoriteProduceId] || 0) > 0;
        const anyProduceId = hasFav
          ? def.favoriteProduceId
          : Object.keys(bag).find((pid) => (bag[pid] || 0) > 0 && produceCatalog[pid]) || null;
        const giftProdDef = anyProduceId ? produceCatalog[anyProduceId] : null;
        const giftBtnHtml = !prog.isMax && anyProduceId
          ? `<button class="btn" data-sg-gift="${def.id}" data-sg-produce="${anyProduceId}" style="padding:2px 6px;font-size:0.69rem;${hasFav ? 'border-color:#d49b27;background:#fff4cc;' : ''}">🎁 ${giftProdDef.icon} ${hasFav ? 'Fav +60 XP' : `${giftProdDef.name} +30 XP`}</button>`
          : '';
        const toastBtnHtml = !prog.isMax
          ? `<button class="btn" data-sg-gift="${def.id}" data-sg-produce="hearth_toast" style="padding:2px 6px;font-size:0.69rem;">☕ Toast 15g (+20 XP)</button>`
          : `<span style="font-size:0.69rem;color:#9b6a12;">★ MAX BOND</span>`;
        const nextHint = prog.aura.nextTierLv ? ` · Tier ${prog.aura.tier + 1} at Lv.${prog.aura.nextTierLv}` : ' · MAX Aura!';
        return `<div style="border:1.5px solid ${prog.active ? '#c8553d' : '#d2bc93'};background:${prog.active ? '#fff1d6' : '#fbf5e6'};border-radius:8px;padding:6px 8px;margin-top:5px;font-size:0.74rem;">
          <div style="display:flex;gap:8px;align-items:center;">
            ${thumb}
            <div style="flex:1;min-width:0;">
              <div><b>${prog.active ? '★ ' : ''}${def.icon} ${def.name}</b> <span style="color:#7d5318;">Bond Lv.${prog.level}/${sgMod.MAX_GUEST_LEVEL}</span> · ${def.roleLabel}</div>
              <div style="height:5px;background:#e4d5b4;border-radius:4px;overflow:hidden;margin:3px 0;"><div style="width:${pct}%;height:100%;background:linear-gradient(90deg,#e6a73c,#c8553d);"></div></div>
              <div class="muted" style="font-size:0.69rem;">✨ <b>${prog.aura.auraName}</b> (T${prog.aura.tier}${nextHint}) — ${prog.aura.summary} · Loves ${favDef.icon} ${favDef.name}</div>
            </div>
          </div>
          <div style="display:flex;gap:4px;flex-wrap:wrap;margin-top:5px;">
            <button class="btn ${prog.active ? 'btn-primary' : ''}" data-sg-pick="${def.id}" style="padding:2px 7px;font-size:0.7rem;">${prog.active ? '★ Travelling' : '🤝 Invite'}</button>
            ${giftBtnHtml}
            ${toastBtnHtml}
          </div>
        </div>`;
      }).join('');
      const dismissBtn = gs.activeGuestId
        ? `<button class="craft-opt" data-sg-pick="" style="margin-top:5px;padding:4px 8px;font-size:0.75rem;">Rest Guest at Hearth</button>`
        : '';
      sgBox.innerHTML = `<div style="margin-bottom:4px;">Travel with <b>1 Story Guest</b> + your <b>Pet/Golem</b>! Gift Orchard Produce to deepen Bond & power up their Aura!</div>${activeAuraBanner}${guestCards}${dismissBtn}`;
      sgBox.querySelectorAll('[data-sg-pick]').forEach((btn) => {
        btn.onclick = () => {
          const id = btn.dataset.sgPick || null;
          const res = LandMake.setActiveStoryGuest(state, id);
          if (res.ok) {
            if (audio.playGuestRecruit) audio.playGuestRecruit();
            else audio.playCard();
            showToast(res.guest ? `🤝 ${res.guest.icon} ${res.guest.name} joined your party!` : 'Story Guest resting at Home.');
            renderHomeHub();
            renderTopStatus();
            autoSave();
          } else {
            showToast(res.reason);
          }
        };
      });
      sgBox.querySelectorAll('[data-sg-gift]').forEach((btn) => {
        btn.onclick = () => {
          const guestId = btn.dataset.sgGift;
          const produceId = btn.dataset.sgProduce;
          const res = LandMake.giftStoryGuest(state, guestId, produceId);
          if (res.ok) {
            if (audio.playGuestRecruit) audio.playGuestRecruit();
            else audio.playCard();
            const lvMsg = res.leveledUp ? ` ★ BOND LV.${res.level}!` : '';
            showToast(`${res.isFavorite ? '💛 FAVORITE GIFT!' : '🎁 GIFTED!'} +${res.xpGained} Bond XP${lvMsg} — ${res.bark}`);
            renderHomeHub();
            renderTopStatus();
            autoSave();
          } else {
            showToast(res.reason);
          }
        };
      });
    }

    // Step 3, 12 & 28: Clockwork Golem Workshop (+ Overdrive, Custom Name & Painted Portrait!)
    const g = state.golem;
    const logicDef = Schemas.GOLEM_LOGIC[g.logic] || Schemas.GOLEM_LOGIC.striker;
    const golemImg = '<img src="assets/characters/ally_clockwork_golem.jpg" alt="Clockwork Golem" style="width:54px;height:54px;border-radius:10px;border:2px solid var(--gold);flex-shrink:0;" />';
    el.homeGolemInfo.innerHTML = g.built
      ? `<div style="display:flex;gap:10px;align-items:center;">${golemImg}<div><div><b>Active Chassis:</b> ⚙ <b>${gDisplayName}</b> (Tier ${g.tier}/3${g.tier >= 3 ? ' · ⚡ OVERDRIVE +25% Speed!' : ''})</div>
         <div><b>Logic Block:</b> ${logicDef.icon} <b>${logicDef.name}</b> — ${logicDef.desc}</div></div></div>`
      : `<div style="display:flex;gap:10px;align-items:center;">${golemImg}<div><div><b>Workshop Status:</b> Empty Pedestal — assemble a Clockwork Mana Golem (60g) to fight alongside your Pet!</div>
         <div class="muted">Pre-loaded Logic Block: ${logicDef.icon} ${logicDef.name} (${logicDef.desc})</div></div></div>`;
    el.btnBuildGolem.textContent = !g.built
      ? '⚙ Build Brass Golem (60g)'
      : g.tier < 3
        ? `⚙ Upgrade to ${golemNames[g.tier]} (60g)`
        : '★ Adamant Golem MAX';

    // Step 3: Peddler Pip's Traveling Bazaar & Eccentric NPC Chatter
    el.homeShopList.innerHTML = Schemas.SHOP_WARES.map((ware) => `
      <button class="craft-opt" data-ware="${ware.id}">
        <b>${ware.icon} ${ware.name}</b> (${ware.cost}g)<br><small>${ware.desc}</small>
      </button>
    `).join('');
    el.homeShopList.querySelectorAll('button').forEach((b) => {
      b.onclick = () => {
        const res = LandMake.buyShopItem(state, b.dataset.ware);
        if (res.ok) {
          audio.playBuy();
          showToast(`🪙 Purchased ${res.ware.icon} ${res.ware.name}!`);
          checkAchievements();
          renderHomeHub();
          renderTopStatus();
        } else {
          showToast(res.reason);
        }
      };
    });

    // Step 7: Elemental Spirit Altar Blessings
    el.homeSpiritInfo.innerHTML = `Spirit Coins: <b>✨ ${state.spiritCoins || 0}</b> — Charm hovering Mana Spirits in battle with <b>[I]</b> to earn Coins!`;
    el.homeSpiritBlessings.innerHTML = Schemas.SPIRIT_BLESSINGS.map((b) => {
      const rank = (state.spiritBlessings && state.spiritBlessings[b.id]) || 0;
      return `<button class="craft-opt ${rank >= 3 ? 'selected' : ''}" data-bless="${b.id}">
        <b>${b.icon} ${b.name} (${rank}/3)</b><br><small>${rank >= 3 ? 'MAX RANK' : `${b.costCoins} Coins · ${b.desc}`}</small>
      </button>`;
    }).join('');
    el.homeSpiritBlessings.querySelectorAll('button').forEach((btn) => {
      btn.onclick = () => {
        const res = LandMake.claimSpiritBlessing(state, btn.dataset.bless);
        if (res.ok) {
          audio.playSpiritCharm();
          showToast(`✦ ${res.blessing.icon} ${res.blessing.name} raised to Rank ${res.rank}/3!`);
          renderHomeHub();
          renderTopStatus();
        } else {
          showToast(res.reason);
        }
      };
    });
    el.btnTrophies.textContent = `🏅 Trophies (${(state.achievements || []).length}/${Schemas.ACHIEVEMENTS.length})`;

    // Step 10 & Step 30: Sir Kettleton's Town Noticeboard Errands (+ 1-Click Claim All!)
    const eStats = state.errandStats || { kills: 0, combo: 0, craft: 0, spirits: 0, reactions: 0, spiritCalls: 0 };
    const claimed = state.claimedErrands || [];
    let readyErrandCount = 0;
    el.homeErrands.innerHTML = Schemas.TOWN_ERRANDS.map((er) => {
      const done = claimed.includes(er.id);
      const cur = Math.min(er.target, eStats[er.kind] || 0);
      const ready = !done && cur >= er.target;
      if (ready) readyErrandCount += 1;
      const badge = done ? '✓ CLAIMED' : ready ? '★ CLICK TO CLAIM!' : `${cur}/${er.target}`;
      return `<button class="craft-opt ${ready ? 'selected' : ''}" data-errand="${er.id}" style="opacity:${done ? 0.6 : 1};">
        <b>${er.icon} ${er.title}</b> <small>(${badge})</small><br>
        <small>${er.desc} · <b>${er.rewardLabel}</b></small>
      </button>`;
    }).join('');
    if (el.btnClaimAllErrands) {
      el.btnClaimAllErrands.classList.toggle('hidden', readyErrandCount === 0);
      el.btnClaimAllErrands.classList.toggle('btn-primary', readyErrandCount > 0);
      el.btnClaimAllErrands.textContent = `📌 Claim All (${readyErrandCount})`;
    }
    el.homeErrands.querySelectorAll('button').forEach((btn) => {
      btn.onclick = () => {
        const res = LandMake.claimErrand(state, btn.dataset.errand);
        if (res.ok) {
          audio.playTrophy();
          showToast(`📌 Claimed "${res.errand.title}": ${res.errand.rewardLabel}!`);
          checkAchievements();
          renderHomeHub();
          renderTopStatus();
        } else {
          showToast(res.reason);
        }
      };
    });
    const npcLine = Schemas.NPC_BANTER[banterIdx % Schemas.NPC_BANTER.length];
    const npcImg = npcLine.portrait
      ? `<img src="${npcLine.portrait}" alt="${npcLine.name}" style="width:42px;height:42px;border-radius:8px;border:2px solid #d9a441;vertical-align:middle;margin-right:8px;float:left;" />`
      : '';
    el.homeNpcBanter.innerHTML = `${npcImg}<b>${npcLine.icon} ${npcLine.name}:</b> ${npcLine.line}`;
    el.btnNoFuture.textContent = state.noFutureMode ? '☠ No Future: ON (2× Gold!)' : '☠ No Future: OFF';
    const sealInfo = LandMake.summarizeChallengeSeals(state);
    el.btnChallengeSeals.textContent =
      sealInfo.count > 0
        ? `🔱 Seals: ${sealInfo.count} (+${sealInfo.goldBonusPct}%g)`
        : '🔱 Challenge Seals';
    el.btnCoop.textContent = state.coopEnabled ? '👥 2P Co-Op: ON (Lumi)' : '👥 2P Co-Op: OFF';
    const rushMedalIcon =
      state.bossRushMedal === 'gold' ? '🥇 ' : state.bossRushMedal === 'silver' ? '🥈 ' : state.bossRushMedal === 'bronze' ? '🥉 ' : '';
    el.btnBossRush.textContent =
      state.bossRushBestTime !== null
        ? `🏆 ${rushMedalIcon}Boss Rush (${state.bossRushBestTime}s)`
        : '🏆 Boss Rush Coliseum (🥇≤95s)';
    const spireSum = LandMake.summarizeEndlessSpire(state);
    el.btnEndlessSpire.textContent =
      spireSum.bonusAtk > 0
        ? `🗼 Spire (F${spireSum.bestFloor} · +${spireSum.bonusAtk} ATK/+${spireSum.bonusHp} HP)`
        : (state.endlessBestFloor || 0) > 0
          ? `🗼 Endless Spire (Best F${state.endlessBestFloor} · Next F${spireSum.nextMilestone ? spireSum.nextMilestone.floor : 20})`
          : '🗼 Endless Spire (F5/10/20 Milestones)';
    if (el.btnDailyBoard && DailyChallenges) {
      const dSum = LandMake.summarizeDailyChallenges(state);
      if (dSum) {
        const badge = dSum.chestReady
          ? '🎁 CHEST READY!'
          : dSum.readyCount > 0
            ? `${dSum.readyCount} Ready!`
            : dSum.streak > 0
              ? `🔥 ${dSum.streak}d Streak`
              : `${dSum.claimedCount}/3`;
        el.btnDailyBoard.textContent = `📅 Daily Board (${badge})`;
      }
    }
    const starPts = LandMake.getAvailableStarPoints(state);
    el.btnConstellation.textContent =
      starPts.available > 0
        ? (starPts.treeMaxed ? `🌌 Starlight Exchange (${starPts.available} ★!)` : `🌌 Constellation (${starPts.available} ★!)`)
        : `🌌 Constellation (${starPts.spent}★)`;
    if (el.btnHeroClasses && HeroClasses && LandMake.summarizeHeroClasses) {
      const clsSum = LandMake.summarizeHeroClasses(state);
      if (clsSum) {
        const ac = clsSum.activeClass;
        el.btnHeroClasses.textContent =
          clsSum.promotable.length > 0
            ? `⚜ ${ac.icon} ${ac.name} (${clsSum.promotable.length} PROMOTE!)`
            : `⚜ ${ac.icon} ${ac.name}${clsSum.isActiveMastered ? ' ★' : ` (${clsSum.activeXp}/${clsSum.maxXp})`}`;
      }
    }
    if (el.btnSpellGrimoire && SpellGrimoire && LandMake.summarizeSpellGrimoire) {
      const spSum = LandMake.summarizeSpellGrimoire(state);
      if (spSum) {
        const eqIcons = spSum.bonuses.equipped.filter(Boolean).map((s) => s.icon).join('') || '🔮';
        el.btnSpellGrimoire.textContent =
          spSum.upgradeableCount > 0
            ? `🔮 Spells ${eqIcons} (${spSum.bonuses.unlockedCount}/8 · ${spSum.upgradeableCount} UPGRADE!)`
            : `🔮 Spells ${eqIcons} (${spSum.bonuses.unlockedCount}/8)`;
      }
    }
    if (el.btnBossSouls && BossSouls && LandMake.summarizeBossSouls) {
      const bsSum = LandMake.summarizeBossSouls(state);
      if (bsSum) {
        const majIcon = bsSum.bonuses.majorSoul ? bsSum.bonuses.majorSoul.icon : '💍';
        el.btnBossSouls.textContent =
          bsSum.badgeCount > 0
            ? `💍 Boss Souls ${majIcon} (${bsSum.bonuses.unlockedCount}/20 · ${bsSum.badgeCount}★)`
            : `💍 Boss Souls ${majIcon} (${bsSum.bonuses.unlockedCount}/20)`;
      }
    }
    if (el.btnArmorSmithy && ArmorSmithy && LandMake.summarizeArmorSmithy) {
      const asSum = LandMake.summarizeArmorSmithy(state);
      if (asSum) {
        const set3 = asSum.bonuses.activeThreePieceSet;
        const icon = set3 ? set3.icon : '🛡';
        el.btnArmorSmithy.textContent =
          asSum.forgeableCount > 0
            ? `🛡 Armor ${icon} (${asSum.bonuses.forgedCount}/18 · ${asSum.forgeableCount} FORGE!)`
            : `🛡 Armor ${icon} (${asSum.bonuses.forgedCount}/18)`;
      }
    }
    if (el.btnBossCrucible && BossCrucible && LandMake.summarizeBossCrucible) {
      const bcSum = LandMake.summarizeBossCrucible(state);
      if (bcSum) {
        el.btnBossCrucible.textContent =
          bcSum.unclearedOpenCount > 0
            ? `⚔ 2v2 Crucible (${bcSum.bonuses.clearedCount}/8 · ${bcSum.unclearedOpenCount} OPEN!)`
            : `⚔ 2v2 Crucible (${bcSum.bonuses.clearedCount}/8 · 🥇${bcSum.bonuses.goldCount})`;
      }
    }
    if (el.btnBondParlor && BondParlor && LandMake.summarizeBondParlor) {
      const bpSum = LandMake.summarizeBondParlor(state);
      if (bpSum) {
        el.btnBondParlor.textContent =
          bpSum.readyToPlayCount > 0
            ? `💛 Bond Parlor (${bpSum.bonuses.completedCount}/8 · ${bpSum.readyToPlayCount} NEW!)`
            : `💛 Bond Parlor (${bpSum.bonuses.completedCount}/8 EX)`;
      }
    }
    if (el.btnManaGreenhouse && ManaGreenhouse && LandMake.summarizeManaGreenhouse) {
      const mgSum = LandMake.summarizeManaGreenhouse(state);
      if (mgSum) {
        el.btnManaGreenhouse.textContent =
          mgSum.ripeCount > 0
            ? `🌱 Greenhouse (${mgSum.bonuses.discoveredCount}/12 · ${mgSum.ripeCount} RIPE!)`
            : `🌱 Greenhouse (${mgSum.bonuses.discoveredCount}/12)`;
      }
    }
    if (AncientShrines && LandMake.summarizeAncientShrines) {
      const shSum = LandMake.summarizeAncientShrines(state);
      if (shSum) {
        const lbl = shSum.readyCount > 0
          ? `🏛 Shrines (${shSum.bonuses.awakenedCount}/8 · ${shSum.readyCount} READY!)`
          : `🏛 Shrines (${shSum.bonuses.awakenedCount}/8)`;
        if (el.btnAncientShrines) el.btnAncientShrines.textContent = lbl;
        if (el.btnOverworldShrines) el.btnOverworldShrines.textContent = lbl;
      }
    }
    if (el.btnManaCards && ManaCards && LandMake.summarizeManaCards) {
      const mcSum = LandMake.summarizeManaCards(state);
      if (mcSum) {
        el.btnManaCards.textContent =
          mcSum.undefeatedCount > 0
            ? `🃏 Cards (${mcSum.bonuses.ownedCount}/20 · ${mcSum.bonuses.beatenCount}/4 Rivals)`
            : `🃏 Cards ★ (${mcSum.bonuses.ownedCount}/20)`;
      }
    }
    const curOutfit = Schemas.HERO_OUTFITS[state.hero.outfitId] || Schemas.HERO_OUTFITS.classic;
    el.btnWardrobe.textContent = `👗 ${curOutfit.name}`;
    const nextDay = Schemas.MANA_DAYS[((state.manaDayIdx || 0) + 1) % Schemas.MANA_DAYS.length];
    const restBtn = document.getElementById('btn-rest');
    if (restBtn) restBtn.textContent = `☕ Rest → ${nextDay.icon} ${nextDay.name}`;
    if (el.btnFestivalGift) {
      const isHoly = day.id === 'mana_holy' && state.lastFestivalDay !== (state.daysPassed || 0);
      el.btnFestivalGift.textContent = isHoly ? '🎉 Festival Gift READY!' : '🎉 Festival (Mana Holy)';
      el.btnFestivalGift.classList.toggle('btn-primary', isHoly);
    }

    // Step 29: 1-Click Build Loadout Presets (Slot A / Slot B)
    if (el.homeLoadoutPresets) {
      const presets = state.loadoutPresets || { A: null, B: null };
      el.homeLoadoutPresets.innerHTML = ['A', 'B'].map((slot) => {
        const p = presets[slot];
        const loadLbl = p ? `⚡ Load ${slot} (${p.label})` : `⚡ Load ${slot} (Empty)`;
        return `<button class="btn" data-save-preset="${slot}" style="font-size:0.78rem;padding:5px 9px;">💾 Save ${slot}</button>` +
          `<button class="btn ${p ? 'btn-primary' : ''}" data-load-preset="${slot}" style="font-size:0.78rem;padding:5px 9px;">${loadLbl}</button>`;
      }).join('');
      el.homeLoadoutPresets.querySelectorAll('[data-save-preset]').forEach((b) => {
        b.onclick = () => {
          const res = LandMake.saveLoadoutPreset(state, b.dataset.savePreset);
          if (res.ok) {
            audio.playCard();
            showToast(`💾 Saved Loadout ${res.slotId} (${res.preset.label})!`);
            renderHomeHub();
            autoSave();
          }
        };
      });
      el.homeLoadoutPresets.querySelectorAll('[data-load-preset]').forEach((b) => {
        b.onclick = () => {
          const res = LandMake.applyLoadoutPreset(state, b.dataset.loadPreset);
          if (res.ok) {
            audio.playSwap();
            showToast(`⚡ Equipped Loadout ${res.slotId}: ${res.preset.label} (${res.stats.totalAtk} ATK)!`);
            renderHomeHub();
            renderTopStatus();
            autoSave();
          } else {
            showToast(res.reason);
          }
        };
      });
    }

    // Step 5: Relic & Accessory Forge
    el.homeRelics.innerHTML = Object.values(Schemas.RELICS).map((r) => {
      const unlocked = (state.unlockedRelics || []).includes(r.id);
      const equipped = state.hero.relicId === r.id;
      const mat = Schemas.MATERIALS[r.materialId];
      const statusTxt = equipped
        ? '★ EQUIPPED'
        : unlocked
          ? 'Owned · Click to Equip'
          : `${r.costGold}g + 1 ${mat ? mat.name : r.materialId}`;
      return `<button class="craft-opt ${equipped ? 'selected' : ''}" data-relic="${r.id}">
        <b>${r.icon} ${r.name}</b> <small>(${statusTxt})</small><br><small>${r.desc}</small>
      </button>`;
    }).join('');
    el.homeRelics.querySelectorAll('button').forEach((b) => {
      b.onclick = () => {
        const res = LandMake.craftOrEquipRelic(state, b.dataset.relic);
        if (res.ok) {
          if (res.crafted) audio.playTemper();
          else audio.playSwap();
          showToast(
            res.crafted
              ? `💍 Forged & equipped ${res.relic.icon} ${res.relic.name}!`
              : res.equipped
                ? `Equipped ${res.relic.icon} ${res.relic.name}!`
                : `Unequipped ${res.relic.name}.`
          );
          checkAchievements();
          renderHomeHub();
          renderTopStatus();
        } else {
          showToast(res.reason);
        }
      };
    });

    // 6 Weapon Classes Rack (+ Step 8 Weapon Mastery Lv.1-5!)
    el.homeWeapons.innerHTML = Object.values(Schemas.WEAPON_CLASSES).map((wc) => {
      const mLv = LandMake.getWeaponMasteryLevel(state, wc.id);
      return `
      <button class="craft-opt ${w.classId === wc.id ? 'selected' : ''}" data-wc="${wc.id}" title="${wc.passive || ''}">
        <b>${wc.icon} ${wc.name}</b> <small>Lv.${mLv}${mLv >= 5 ? '★' : ''}</small><br><small>${wc.passive || wc.stName}</small>
      </button>`;
    }).join('');
    el.homeWeapons.querySelectorAll('button').forEach((b) => {
      b.onclick = () => {
        LandMake.switchWeaponClass(state, b.dataset.wc);
        audio.playCard();
        renderHomeHub();
        renderTopStatus();
      };
    });

    // 4 Playable Mana Instruments Shelf
    el.homeInstruments.innerHTML = Object.values(Schemas.INSTRUMENTS).map((inst) => `
      <button class="craft-opt ${state.hero.activeInstrument === inst.id ? 'selected' : ''}" data-inst="${inst.id}">
        <b style="color:${inst.color}">${inst.icon} ${inst.name}</b><br><small>${inst.desc}</small>
      </button>
    `).join('');
    el.homeInstruments.querySelectorAll('button').forEach((b) => {
      b.onclick = () => {
        LandMake.selectInstrument(state, b.dataset.inst);
        audio.playInstrument(b.dataset.inst);
        renderHomeHub();
        renderTopStatus();
      };
    });

    // 3-Slot Mystic Card Tempering Queue (+ Step 12 Secret Forge Synergies!)
    const q = w.mysticCards || [];
    el.homeCardsQueue.innerHTML = [0, 1, 2].map((idx) => {
      const cid = q[idx];
      if (!cid) return '<span class="card-slot empty">Empty Slot</span>';
      const c = Schemas.MYSTIC_CARDS[cid];
      return `<span class="card-slot" style="border-color:${c.color}">${c.icon} ${c.name}</span>`;
    }).join('');
    const activeSyns = LandMake.getActiveForgeSynergies(q);
    const curElMeta = w.infusedElement && w.infusedElement !== 'none' && Schemas.ELEMENT_META[w.infusedElement];
    const affinityLine = `<span>✦ Affinity: <b>${curElMeta ? `${curElMeta.icon} ${curElMeta.label}` : 'Neutral'}</b> · Weakness <b>${(eff.weaknessMult || 1.25).toFixed(2)}×</b> · Coins: <b>${state.spiritCoins || 0}</b></span>`;
    const homeBonus = LandMake.getHomeManaForgeBonus ? LandMake.getHomeManaForgeBonus(state) : { goldDiscountPct: 0, energyGainBonus: 0, totalMana: 0 };
    const cardGoldCost = Math.max(5, Math.round(25 * (1 - homeBonus.goldDiscountPct / 100)));
    el.homeForgeSynergies.innerHTML =
      affinityLine +
      '<br>' +
      (activeSyns.length > 0
        ? activeSyns.map((s) => `<b>★ Forge Synergy Active: ${s.icon} ${s.name}</b> (${s.desc})`).join(' · ')
        : '<i>Combine 2 matching Cards (e.g. Sun God+Moon Goddess, Volcano+Thorns, Ancient Oak+Spring Nymph) for 8 Secret Synergies!</i>');

    // Essence Energy Gauge (0-100 with 40 / 70 / 100 Overcharge Thresholds!)
    const energyEl = document.getElementById('home-forge-energy');
    const fEnergy = Math.max(0, Math.min(100, Math.round(Number(w.forgeEnergy) || 0)));
    const fBon = w.forgeBonus || { atk: 0, critBonus: 0, stMultBonus: 0 };
    if (energyEl) {
      energyEl.innerHTML =
        `<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">` +
        `<span>🔥 <b>Essence Energy: ${fEnergy}/100</b> (Overcharge @ 40 / 70 / 100)</span>` +
        `<span>🏡 Home Mana ${homeBonus.totalMana}: <b>-${homeBonus.goldDiscountPct}% Gold · +${homeBonus.energyGainBonus} Energy</b></span>` +
        `</div>` +
        `<div style="position:relative;height:10px;border-radius:6px;background:#e8d6b3;border:1px solid #c9a45f;margin:5px 0;overflow:hidden;">` +
        `<div style="height:100%;width:${fEnergy}%;background:linear-gradient(90deg,#f5b841,#e05834);transition:width 0.2s;"></div>` +
        `<span style="position:absolute;left:40%;top:0;bottom:0;width:2px;background:#33251a55;"></span>` +
        `<span style="position:absolute;left:70%;top:0;bottom:0;width:2px;background:#33251a55;"></span>` +
        `</div>` +
        `<div class="muted" style="font-size:0.74rem;">Permanent Overcharge Bonuses: <b>+${fBon.atk || 0} ATK</b> · <b>+${Math.round((fBon.critBonus || 0) * 100)}% Crit</b> · <b>+${Math.round((fBon.stMultBonus || 0) * 100)}% ST</b></div>`;
    }
    const cardPreviewEl = document.getElementById('home-card-preview');
    if (cardPreviewEl) {
      cardPreviewEl.innerHTML = 'Hover or focus a Mystic Card to preview <b>ATK / ST / Speed</b> deltas, Energy Overcharge &amp; Synergies.';
    }

    el.homeCardsPool.innerHTML = Object.values(Schemas.MYSTIC_CARDS).map((c) => {
      const cEl = c.element && Schemas.ELEMENT_META[c.element];
      const elBadge = cEl ? ` <small style="color:${cEl.color}">${cEl.icon}</small>` : '';
      return `<div style="display:flex;flex-direction:column;gap:4px;">
        <button class="craft-opt" data-card="${c.id}" data-pay="gold">
          <b style="color:${c.color}">${c.icon} ${c.name}</b>${elBadge} (${cardGoldCost}g)<br><small>${c.desc}</small>
        </button>
        <button class="craft-opt" data-card="${c.id}" data-pay="coin" style="padding:3px 6px;font-size:0.78rem;">
          🪙 Temper w/ 1 Spirit Coin (have ${state.spiritCoins || 0})
        </button>
      </div>`;
    }).join('');
    el.homeCardsPool.querySelectorAll('button').forEach((b) => {
      const showPreview = () => {
        if (!cardPreviewEl || !LandMake.previewMysticCardSlot) return;
        const pv = LandMake.previewMysticCardSlot(state, b.dataset.card);
        if (!pv) return;
        const fmt = (n, suffix = '') => `${n >= 0 ? '+' : ''}${n}${suffix}`;
        const synTxt = pv.newSynergies.length > 0
          ? ` · <b style="color:#2d7a42;">★ Awakens: ${pv.newSynergies.map((s) => s.name).join(', ')}!</b>`
          : '';
        const ovTxt = pv.crossedThresholds.length > 0
          ? ` · <b style="color:#c8553d;">⚡ Overcharge [${pv.crossedThresholds.join('/')}] (+${pv.thresholdBonus.atk} ATK)!</b>`
          : '';
        const evTxt = pv.evictedCard ? ` · Slides out: <i>${pv.evictedCard.name}</i>` : '';
        const nextQ = pv.nextQueue || [];
        const box = (x, label, stroke, fill, dashed) =>
          `<rect x="${x}" y="4" width="118" height="28" rx="6" fill="${fill}" stroke="${stroke}" stroke-width="1.6" ${dashed ? 'stroke-dasharray="4,3"' : ''}/>` +
          `<text x="${x + 59}" y="22" text-anchor="middle" font-size="10" fill="#33251a" font-weight="bold">${label}</text>`;
        const evLabel = pv.evictedCard ? `✕ ${pv.evictedCard.name.slice(0, 12)}` : 'No Evict';
        const s0 = nextQ[0] && Schemas.MYSTIC_CARDS[nextQ[0]] ? Schemas.MYSTIC_CARDS[nextQ[0]].name.slice(0, 12) : 'Empty';
        const s1 = nextQ[1] && Schemas.MYSTIC_CARDS[nextQ[1]] ? Schemas.MYSTIC_CARDS[nextQ[1]].name.slice(0, 12) : 'Empty';
        const s2 = nextQ[2] && Schemas.MYSTIC_CARDS[nextQ[2]] ? Schemas.MYSTIC_CARDS[nextQ[2]].name.slice(0, 12) : pv.card.name.slice(0, 12);
        const shiftSvg =
          `<svg viewBox="0 0 540 36" style="width:100%;max-width:520px;height:36px;display:block;margin-top:4px;">` +
          box(2, evLabel, pv.evictedCard ? '#c8553d' : '#cfae70', pv.evictedCard ? '#ffeae6' : '#f7f1e1', true) +
          `<text x="128" y="22" text-anchor="middle" font-size="13" fill="#9c7c48">←</text>` +
          box(136, s0, '#b0915a', '#fffdf5', false) +
          `<text x="262" y="22" text-anchor="middle" font-size="13" fill="#9c7c48">←</text>` +
          box(270, s1, '#b0915a', '#fffdf5', false) +
          `<text x="396" y="22" text-anchor="middle" font-size="13" fill="#2d7a42">←</text>` +
          box(404, `★ ${s2}`, pv.card.color || '#2d7a42', '#eef9ec', false) +
          `</svg>`;
        cardPreviewEl.innerHTML =
          `<b>Preview ${pv.card.icon} ${pv.card.name}:</b> ` +
          `ATK <b>${fmt(pv.atkDelta)}</b> · ST <b>${fmt(pv.stDeltaPct, '%')}</b> · Spd <b>${fmt(pv.speedDeltaPct, '%')}</b> · Music <b>${fmt(pv.instDelta)}</b> · ` +
          `Energy ${pv.prevEnergy}→<b>${pv.nextEnergy}</b> (+${pv.gain})${evTxt}${synTxt}${ovTxt}${shiftSvg}`;
      };
      b.onmouseenter = showPreview;
      b.onfocus = showPreview;
      b.onclick = () => {
        const useSpiritCoin = b.dataset.pay === 'coin';
        const res = LandMake.slotMysticCard(state, b.dataset.card, 25, useSpiritCoin ? { useSpiritCoin: true } : {});
        if (res.ok) {
          if (res.energy && res.energy.crossedThresholds.length > 0 && audio.playOvercharge) {
            const topTh = res.energy.crossedThresholds[res.energy.crossedThresholds.length - 1];
            audio.playOvercharge(topTh);
          } else {
            audio.playCard();
          }
          const elNote = res.infusedElement && Schemas.ELEMENT_META[res.infusedElement]
            ? ` · ${Schemas.ELEMENT_META[res.infusedElement].icon} ${res.weaknessMult.toFixed(2)}× Weak`
            : '';
          const ovNote = res.energy && res.energy.crossedThresholds.length > 0
            ? ` · ⚡ Overcharge [${res.energy.crossedThresholds.join('/')}] +${res.energy.bonusAdded.atk} ATK!`
            : '';
          const synDisc = res.synergyCodexRes && res.synergyCodexRes.newlyDiscovered.length > 0
            ? ` · 📜 NEW Synergy: +${res.synergyCodexRes.coinsEarned} Coin, +${res.synergyCodexRes.goldEarned}g!`
            : '';
          showToast(`♠ Slotted ${res.card.name}${useSpiritCoin ? ' (1 Spirit Coin)' : ` (${res.goldSpent}g)`}!${elNote}${ovNote}${synDisc}${res.evicted ? ' (Oldest slid out)' : ''}`);
          checkAchievements();
          renderHomeHub();
          renderTopStatus();
          autoSave();
        } else {
          showToast(res.reason);
        }
      };
    });

    // Main 7-Chapter Storyline Banner + Smart Compass + Hearth Skits + Story Arc Progress Summary
    const scSnapHome = LandMake.getStoryProgressionSnapshot ? LandMake.getStoryProgressionSnapshot(state) : null;
    const scCompassHome = LandMake.getStoryCompass ? LandMake.getStoryCompass(state) : null;
    const chNow = scSnapHome && scSnapHome.currentChapter;
    const homeSkitBtn = scSnapHome && scSnapHome.newSkitsCount > 0
      ? `<button id="btn-home-story-skits" class="btn" style="padding:2px 8px;font-size:0.72rem;background:#fff1d6;border-color:#d9822b;">🔥 Hearth Skit ✦${scSnapHome.newSkitsCount}</button>`
      : '';
    const storyChronicleCard = scSnapHome && chNow
      ? `<div style="margin-bottom:8px;padding:8px 10px;border-radius:9px;background:linear-gradient(135deg,#fff8e2,#f5e4bc);border:2px solid #c9922c;font-size:0.79rem;">` +
        `<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:4px;">` +
        `<b>${chNow.icon} Chapter ${chNow.roman}: ${chNow.title}</b>` +
        `<span style="display:flex;gap:4px;flex-wrap:wrap;">${homeSkitBtn}<button id="btn-home-story-chronicle" class="btn btn-primary" style="padding:2px 9px;font-size:0.72rem;">📖 Story Chronicle${scSnapHome.badgeCount > 0 ? ` ✦${scSnapHome.badgeCount}` : ''}</button></span>` +
        `</div>` +
        `<div class="muted" style="font-size:0.74rem;margin-bottom:4px;">${chNow.act} · ${scSnapHome.dominantFate.icon} ${scSnapHome.dominantFate.name} · ${scSnapHome.rankInfo.icon} ${scSnapHome.rankInfo.title} · Campaign ${scSnapHome.overallPct}%</div>` +
        `<div style="height:6px;border-radius:4px;background:#e4d2a8;margin-bottom:5px;overflow:hidden;"><div style="height:100%;width:${chNow.pct}%;background:linear-gradient(90deg,#d9822b,#f4c430);"></div></div>` +
        `<div style="font-size:0.74rem;"><b>🧭 Story Compass:</b> ${scSnapHome.nextStep.label}${scCompassHome && scCompassHome.regionName ? ` <span class="muted">(${scCompassHome.regionName})</span>` : ''}</div>` +
        `</div>`
      : '';
    const sa = window.LOM && window.LOM.StoryArcs ? window.LOM.StoryArcs.getArcProgressSummary(state) : null;
    const arcsHtml = sa
      ? `<div style="margin-bottom:8px;padding:6px 8px;border-radius:8px;background:rgba(255,250,236,0.9);border:1px solid #d5bd8a;font-size:0.78rem;">` +
        `<b>📖 Story Arcs (${sa.completedCount}/${sa.totalArcs}) · Secrets (${sa.secretsCount}/${sa.totalSecrets}):</b><br>` +
        sa.arcs.map((a) => `${a.icon} ${a.title}: <b>${a.doneCount}/${a.totalCount}</b>${a.complete ? ' ★' : ''}`).join(' · ') +
        `</div>`
      : '';
    el.homeQuests.innerHTML = storyChronicleCard + arcsHtml + Schemas.QUESTS.map((q) => {
      const done = state.completedQuests.includes(q.id);
      const act = state.activeQuests.includes(q.id);
      const tag = done ? '★ CLEAR' : act ? '! ACTIVE' : '◇ DORMANT';
      return `<div class="journal-row ${done ? 'done' : act ? 'active' : ''}">
        <div><b>${q.npcIcon} ${q.title}</b> <span class="tag">${tag}</span></div>
        <div class="muted">${q.npcName}: "${done ? q.outroLine : q.introLine}"</div>
      </div>`;
    }).join('');
    const btnHomeChron = document.getElementById('btn-home-story-chronicle');
    if (btnHomeChron) btnHomeChron.onclick = () => openStoryChronicleModal('chapters');
    const btnHomeSkits = document.getElementById('btn-home-story-skits');
    if (btnHomeSkits) btnHomeSkits.onclick = () => openStoryChronicleModal('skits');

    const untoldCount = (state.completedQuests || []).filter(
      (qId) => !(state.cactusTalesTold || []).includes(qId)
    ).length;
    el.btnCactusTale.textContent =
      untoldCount > 0
        ? `🌵 Tell Lil' Sprout (${untoldCount} New!)`
        : `🌵 Lil' Sprout (${(state.cactusTalesTold || []).length}/${Object.keys(Schemas.CACTUS_POEMS || {}).length})`;

    el.homeDiary.innerHTML = state.diary
      .slice(-5)
      .reverse()
      .map((line) => `<li>${line}</li>`)
      .join('');

    // Tempering Picker
    el.temperMaterials.innerHTML = Object.values(Schemas.MATERIALS)
      .map((m) => {
        const cnt = state.materials[m.id] || 0;
        return `<button class="craft-opt ${chosenMaterial === m.id ? 'selected' : ''}" data-mat="${m.id}">
          <b>${m.name}</b> (×${cnt})<br><small>${m.desc}</small>
        </button>`;
      })
      .join('');
    el.temperMaterials.querySelectorAll('button').forEach((b) => {
      b.onclick = () => {
        chosenMaterial = b.dataset.mat;
        renderHomeHub();
      };
    });

    el.temperEssences.innerHTML = Schemas.ELEMENTS.map((elId) => {
      const m = Schemas.ELEMENT_META[elId];
      const cnt = state.essences[elId] || 0;
      return `<button class="craft-opt ${chosenEssence === elId ? 'selected' : ''}" data-ess="${elId}">
        <span style="color:${m.color}">${m.icon} <b>${m.label}</b></span> (×${cnt})
      </button>`;
    }).join('');
    el.temperEssences.querySelectorAll('button').forEach((b) => {
      b.onclick = () => {
        chosenEssence = b.dataset.ess;
        renderHomeHub();
      };
    });

    const matDef = Schemas.MATERIALS[chosenMaterial];
    const essDef = Schemas.ELEMENT_META[chosenEssence];
    el.temperPreview.innerHTML = `Preview: <b>+${matDef.atkBonus} ATK</b> & infuse <b>${essDef.icon} ${essDef.label}</b> (${essDef.effect})`;

    // Milestone 3: Accessibility & Feel Toggles (Home Hearth)
    renderFeelBar(el.homeFeelBar);

    // Milestone 3: 8-Spirit Blacksmithing & Equipment Forging
    renderEightSpiritForge();

    // Milestone 3: 4+4 Ability & ST Deck Customizer (Home Hub)
    renderAbilityAndStDeck(el.homeAbilityDeck, el.homeAbilityPicker, el.homeStDeck, el.homeStPicker, false);

    // Home Hub Master Wing Bar & Actionable ★ Pips
    renderHomeWingBar();

    updateHomeXHintLabel();
    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  function renderFeelBar(container) {
    if (!container) return;
    const feel = state.feelSettings || { shakeIntensity: 'normal', reducedFlash: false };
    const shakeBtns = [
      { id: 'off', label: 'Off' },
      { id: 'low', label: 'Low' },
      { id: 'normal', label: 'Normal' },
    ].map((opt) => `<button class="btn ${feel.shakeIntensity === opt.id ? 'btn-primary' : ''}" data-feel-shake="${opt.id}" style="padding:3px 8px;font-size:0.75rem;">${opt.label}</button>`).join('');
    container.innerHTML = `
      <span><b>🎛 Accessibility &amp; Feel:</b> Screen Shake</span>
      ${shakeBtns}
      <button class="btn ${feel.reducedFlash ? 'btn-primary' : ''}" data-feel-flash="toggle" style="padding:3px 9px;font-size:0.75rem;">
        ${feel.reducedFlash ? '✓ Reduced Flash: ON' : '⚡ Reduced Flash: OFF'}
      </button>
    `;
    container.querySelectorAll('[data-feel-shake]').forEach((b) => {
      b.onclick = () => {
        const next = LandMake.setFeelSettings(state, { shakeIntensity: b.dataset.feelShake });
        if (activeCombat && activeCombat.setFeelSettings) activeCombat.setFeelSettings(next);
        audio.playCard();
        showToast(`🎛 Screen Shake set to ${next.shakeIntensity.toUpperCase()}.`);
        renderFeelBar(el.homeFeelBar);
        renderFeelBar(el.ringFeelBar);
        autoSave();
      };
    });
    const flashBtn = container.querySelector('[data-feel-flash]');
    if (flashBtn) {
      flashBtn.onclick = () => {
        const cur = (state.feelSettings && state.feelSettings.reducedFlash) || false;
        const next = LandMake.setFeelSettings(state, { reducedFlash: !cur });
        if (activeCombat && activeCombat.setFeelSettings) activeCombat.setFeelSettings(next);
        audio.playCard();
        showToast(next.reducedFlash ? '✓ Reduced Flash ON (gentle visual hits).' : '⚡ Reduced Flash OFF (full impact flashes).');
        renderFeelBar(el.homeFeelBar);
        renderFeelBar(el.ringFeelBar);
        autoSave();
      };
    }
  }

  function renderEightSpiritForge() {
    if (!el.forgeEquipSummary || !el.forge8Materials || !el.forge8Spirits || !el.forge8Preview) return;
    const w = state.hero.weapon || {};
    const summary = LandMake.summarizeForgedEquipment(state.hero);
    const wAura = LandMake.getWeaponBladeAura(w);
    const wSpiritTags = (Schemas.MANA_SPIRITS || [])
      .filter((id) => ((w.spiritInfusions && w.spiritInfusions[id]) || 0) > 0)
      .map((id) => `${(Schemas.SPIRIT_FORGE_RECIPES[id] && Schemas.SPIRIT_FORGE_RECIPES[id].icon) || id}×${w.spiritInfusions[id]}`);
    const resList = Object.entries(summary.resistances || {})
      .filter(([, v]) => v > 0)
      .map(([k, v]) => `${(Schemas.ELEMENT_META[k] && Schemas.ELEMENT_META[k].icon) || k} ${v}%`)
      .join(' · ');
    const aMatName = (Schemas.FORGE_MATERIALS && Schemas.FORGE_MATERIALS[summary.armor.materialId || 'iron'] && Schemas.FORGE_MATERIALS[summary.armor.materialId || 'iron'].name) || 'Iron';
    const ForgeCodex = window.LOM && window.LOM.ForgeCodex;
    const wTrait = ForgeCodex ? ForgeCodex.getMaterialTrait(w.materialId || 'iron') : null;
    const aTrait = ForgeCodex ? ForgeCodex.getMaterialTrait(summary.armor.materialId || 'iron') : null;
    const wTraitTxt = wTrait ? ` · Trait: <b>${wTrait.icon} ${wTrait.name}</b> (${wTrait.shortDesc})` : '';
    const aTraitTxt = aTrait ? ` · Trait: <b>${aTrait.icon} ${aTrait.name}</b> (${aTrait.shortDesc})` : '';
    el.forgeEquipSummary.innerHTML = `
      <div><b>⚔ Forged Weapon:</b> ${w.name || 'Blade'} (${summary.weaponMaterial.name}) · Spirits: <b>${wSpiritTags.length > 0 ? wSpiritTags.join(' ') : 'None'}</b> · Aura: <span style="color:${wAura.color};background:#2c2119;padding:1px 6px;border-radius:6px;">✦ ${wAura.label}</span>${wTraitTxt}</div>
      <div><b>🛡 Forged Armor:</b> ${summary.armor.name} (${aMatName}) · <b>${summary.totalDef} DEF</b> · <b>+${summary.armor.hpBonus || 0} Max HP</b>${resList ? ` · Resist: ${resList}` : ''}${aTraitTxt}</div>
    `;
    const metersEl = document.getElementById('forge-8-spirit-meters');
    if (metersEl) {
      const spList = Schemas.MANA_SPIRITS || ['wisp', 'shade', 'dryad', 'aura', 'sala', 'gnome', 'jinn', 'undine'];
      metersEl.innerHTML = spList.map((sid) => {
        const sm = Schemas.MANA_SPIRIT_META[sid] || { name: sid, icon: '✦', color: '#d5bd8a' };
        const wLv = (w.spiritInfusions && w.spiritInfusions[sid]) || 0;
        const aLv = (summary.armor.spiritInfusions && summary.armor.spiritInfusions[sid]) || 0;
        const tot = wLv + aLv;
        const pct = Math.min(100, tot * 20);
        return `<div>
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <b style="color:#463222;">${sm.icon} ${sm.name}</b>
            <span>${tot}</span>
          </div>
          <div style="height:6px;border-radius:4px;background:#eadec2;overflow:hidden;border:1px solid #d5bd8a;">
            <div style="height:100%;width:${pct}%;background:${sm.color};transition:width 0.2s;"></div>
          </div>
        </div>`;
      }).join('');
    }
    if (el.btnForgeSlotWeapon && el.btnForgeSlotArmor) {
      el.btnForgeSlotWeapon.classList.toggle('btn-primary', chosenForgeSlot === 'weapon');
      el.btnForgeSlotArmor.classList.toggle('btn-primary', chosenForgeSlot === 'armor');
    }

    const matInv = state.forgeMaterials || {};
    el.forge8Materials.innerHTML = Object.values(Schemas.FORGE_MATERIALS || {}).map((m) => {
      const cnt = matInv[m.id] || 0;
      const tr = ForgeCodex ? ForgeCodex.getMaterialTrait(m.id) : null;
      return `<button class="craft-opt ${chosenForgeMat === m.id ? 'selected' : ''}" data-fmat="${m.id}">
        <b>${m.icon} ${m.name}</b> (×${cnt})<br><small>${chosenForgeSlot === 'weapon' ? `+${m.weaponAtkBonus || 0} ATK` : `+${m.armorDefBonus || 0} DEF · +${m.armorHpBonus || 0} HP`}${tr ? ` · ${tr.icon} ${tr.shortDesc}` : ''}</small>
      </button>`;
    }).join('');
    el.forge8Materials.querySelectorAll('button').forEach((b) => {
      b.onclick = () => {
        chosenForgeMat = b.dataset.fmat;
        renderEightSpiritForge();
      };
    });

    const spInv = state.spiritEssences || {};
    el.forge8Spirits.innerHTML = Object.values(Schemas.SPIRIT_FORGE_RECIPES || {}).map((sp) => {
      const cnt = spInv[sp.id] || 0;
      const elCnt = (state.essences && state.essences[sp.element]) || 0;
      return `<button class="craft-opt ${chosenForgeSpirit === sp.id ? 'selected' : ''}" data-fspirit="${sp.id}" style="border-color:${chosenForgeSpirit === sp.id ? sp.color : '#d5bd8a'}">
        <b style="color:${sp.color}">${sp.icon} ${sp.name}</b><br><small>Ess ×${cnt} · El ×${elCnt}</small>
      </button>`;
    }).join('');
    el.forge8Spirits.querySelectorAll('button').forEach((b) => {
      b.onclick = () => {
        chosenForgeSpirit = b.dataset.fspirit;
        renderEightSpiritForge();
      };
    });

    const fMat = (Schemas.FORGE_MATERIALS || {})[chosenForgeMat];
    const fSp = (Schemas.SPIRIT_FORGE_RECIPES || {})[chosenForgeSpirit];
    if (fMat && fSp) {
      const wAtk = (fMat.weaponAtkBonus || 0) + ((fSp.weapon && fSp.weapon.atk) || 0);
      const wCrit = Math.round(((fMat.critBonus || 0) + ((fSp.weapon && fSp.weapon.crit) || 0)) * 100);
      const aDef = (fMat.armorDefBonus || 0) + ((fSp.armor && fSp.armor.def) || 0);
      const aHp = (fMat.armorHpBonus || 0) + ((fSp.armor && fSp.armor.hp) || 0);
      const resTxt = fSp.armor && fSp.armor.resistAllPct
        ? `+${fSp.armor.resistAllPct}% ALL Resist`
        : `+${(fSp.armor && fSp.armor.resistPct) || 0}% ${((fSp.armor && fSp.armor.resistEl) || fSp.element).toUpperCase()} Resist`;
      el.forge8Preview.innerHTML = chosenForgeSlot === 'weapon'
        ? `Recipe: <b>${fMat.icon} ${fMat.name}</b> + <b style="color:${fSp.color}">${fSp.icon} ${fSp.name}</b> → <b>+${wAtk} ATK</b> · +${wCrit}% Crit · Aura: <b>${fSp.auraName}</b>`
        : `Recipe: <b>${fMat.icon} ${fMat.name}</b> + <b style="color:${fSp.color}">${fSp.icon} ${fSp.name}</b> → <b>${aDef} DEF</b> · <b>+${aHp} Max HP</b> · <b>${resTxt}</b>`;
    }
  }

  function renderAbilityAndStDeck(abDeckEl, abPickerEl, stDeckEl, stPickerEl, inCombat) {
    if (!abDeckEl || !abPickerEl || !stDeckEl || !stPickerEl) return;
    const abSlots = (state.hero.abilitySlots && state.hero.abilitySlots.length === 4)
      ? state.hero.abilitySlots
      : ['lunge', 'backflip', 'guard', 'jump'];
    const stSlots = (state.hero.stSlots && state.hero.stSlots.length === 4)
      ? state.hero.stSlots
      : [null, null, null, null];
    const unlocked = state.hero.unlockedSTs || [];
    const uses = state.hero.abilityUses || {};

    abDeckEl.innerHTML = abSlots.map((abId, idx) => {
      const def = Schemas.EQUIPABLE_ABILITIES[abId] || Schemas.EQUIPABLE_ABILITIES.lunge;
      return `<button class="craft-opt ${activeAbilityEditSlot === idx ? 'selected' : ''}" data-ab-slot="${idx}">
        <small>Slot ${idx + 1} [${idx + 1}]</small><br><b>${def.icon} ${def.name}</b>
      </button>`;
    }).join('');
    abDeckEl.querySelectorAll('button').forEach((b) => {
      b.onclick = () => {
        activeAbilityEditSlot = Number(b.dataset.abSlot) || 0;
        renderAbilityAndStDeck(abDeckEl, abPickerEl, stDeckEl, stPickerEl, inCombat);
      };
    });

    abPickerEl.innerHTML = Object.values(Schemas.EQUIPABLE_ABILITIES).map((ab) => {
      const equippedIdx = abSlots.indexOf(ab.id);
      const cnt = uses[ab.id] || 0;
      return `<button class="craft-opt ${equippedIdx === activeAbilityEditSlot ? 'selected' : ''}" data-pick-ab="${ab.id}">
        <b>${ab.icon} ${ab.name}</b> ${equippedIdx >= 0 ? `<small>(S${equippedIdx + 1})</small>` : ''}<br>
        <small>${ab.desc} · Uses: ${cnt}</small>
      </button>`;
    }).join('');
    abPickerEl.querySelectorAll('button').forEach((b) => {
      b.onclick = () => {
        const res = LandMake.equipAbilitySlot(state, activeAbilityEditSlot, b.dataset.pickAb);
        if (res.ok) {
          if (activeCombat && activeCombat.setAbilitySlot) activeCombat.setAbilitySlot(activeAbilityEditSlot, b.dataset.pickAb);
          audio.playSwap();
          showToast(`⚡ Slot ${activeAbilityEditSlot + 1} → ${res.ability.icon} ${res.ability.name}!`);
          renderAbilityAndStDeck(abDeckEl, abPickerEl, stDeckEl, stPickerEl, inCombat);
          if (!inCombat) renderHomeHub();
          autoSave();
        }
      };
    });

    const stCatalog = Schemas.SPECIAL_TECHNIQUES || {};
    stDeckEl.innerHTML = stSlots.map((stId, idx) => {
      const def = stId ? stCatalog[stId] : null;
      const isUnlocked = !stId || !def || !def.unlockReq || unlocked.includes(stId);
      const label = def ? `${def.icon} ${def.name}${isUnlocked ? '' : ' 🔒'}` : '★ Weapon Default';
      return `<button class="craft-opt ${activeStEditSlot === idx ? 'selected' : ''}" data-st-slot="${idx}">
        <small>ST Deck ${idx + 1}</small><br><b>${label}</b>
      </button>`;
    }).join('');
    stDeckEl.querySelectorAll('button').forEach((b) => {
      b.onclick = () => {
        activeStEditSlot = Number(b.dataset.stSlot) || 0;
        if (inCombat && activeCombat && activeCombat.selectSTSlot) activeCombat.selectSTSlot(activeStEditSlot);
        renderAbilityAndStDeck(abDeckEl, abPickerEl, stDeckEl, stPickerEl, inCombat);
      };
    });

    const defaultCard = `<button class="craft-opt ${stSlots[activeStEditSlot] === null ? 'selected' : ''}" data-pick-st="__default__">
      <b>★ Weapon Default</b> <small>Always Ready</small><br>
      <small>Use your equipped weapon class's signature Special Technique.</small>
    </button>`;
    stPickerEl.innerHTML = defaultCard + Object.values(stCatalog).map((st) => {
      const isUnlocked = !st.unlockReq || unlocked.includes(st.id);
      const inSlot = stSlots.indexOf(st.id);
      let hint = st.desc;
      if (!isUnlocked && st.unlockReq) {
        if (Array.isArray(st.unlockReq.combo)) {
          const req = st.unlockReq.combo.map((aid) => {
            const ad = Schemas.EQUIPABLE_ABILITIES[aid];
            return `${ad ? ad.name : aid} (${uses[aid] || 0}/${st.unlockReq.usesEach || 2})`;
          }).join(' + ');
          hint = `🔒 Spark Chain: ${req}`;
        } else if (st.unlockReq.ability) {
          const ad = Schemas.EQUIPABLE_ABILITIES[st.unlockReq.ability];
          hint = `🔒 Use ${ad ? ad.name : st.unlockReq.ability} (${uses[st.unlockReq.ability] || 0}/${st.unlockReq.uses || 3})`;
        }
      }
      return `<button class="craft-opt ${inSlot === activeStEditSlot ? 'selected' : ''}" data-pick-st="${st.id}" style="opacity:${isUnlocked ? 1 : 0.62};">
        <b>${st.icon} ${st.name}</b> ${isUnlocked ? (inSlot >= 0 ? `<small>(ST${inSlot + 1})</small>` : '<small>★ Ready</small>') : '<small>🔒</small>'}<br>
        <small>${hint}</small>
      </button>`;
    }).join('');
    stPickerEl.querySelectorAll('button').forEach((b) => {
      b.onclick = () => {
        const picked = b.dataset.pickSt === '__default__' ? null : b.dataset.pickSt;
        const res = LandMake.equipSTSlot(state, activeStEditSlot, picked);
        if (res.ok) {
          if (activeCombat && activeCombat.setSTSlot) activeCombat.setSTSlot(activeStEditSlot, picked);
          audio.playSwap();
          const stDef = picked ? stCatalog[picked] : null;
          showToast(`★ ST Slot ${activeStEditSlot + 1} → ${stDef ? `${stDef.icon} ${stDef.name}` : 'Weapon Default'}!`);
          renderAbilityAndStDeck(abDeckEl, abPickerEl, stDeckEl, stPickerEl, inCombat);
          if (!inCombat) renderHomeHub();
          autoSave();
        } else {
          showToast(res.reason);
        }
      };
    });
  }

  function openCombatDeckModal() {
    if (!el.ringDeckModal) return;
    if (activeCombat && !activeCombat.ringMenuOpen) activeCombat.toggleRingMenu();
    renderAbilityAndStDeck(el.ringAbilityDeck, el.ringAbilityPicker, el.ringStDeck, el.ringStPicker, true);
    renderFeelBar(el.ringFeelBar);
    el.ringDeckModal.classList.remove('hidden');
  }

  function closeCombatDeckModal() {
    if (!el.ringDeckModal) return;
    el.ringDeckModal.classList.add('hidden');
    if (activeCombat && activeCombat.ringMenuOpen) activeCombat.toggleRingMenu();
  }

  if (el.btnForgeSlotWeapon) {
    el.btnForgeSlotWeapon.onclick = () => {
      chosenForgeSlot = 'weapon';
      renderEightSpiritForge();
    };
  }
  if (el.btnForgeSlotArmor) {
    el.btnForgeSlotArmor.onclick = () => {
      chosenForgeSlot = 'armor';
      renderEightSpiritForge();
    };
  }
  if (el.btnForge8Now) {
    el.btnForge8Now.onclick = () => {
      const res = LandMake.forgeEquipment(state, chosenForgeSlot, chosenForgeMat, chosenForgeSpirit);
      if (res.ok) {
        audio.playTemper();
        const fMat = Schemas.FORGE_MATERIALS[chosenForgeMat];
        const fSp = Schemas.SPIRIT_FORGE_RECIPES[chosenForgeSpirit];
        const milestoneNote = res.codexRes && res.codexRes.milestoneHit
          ? ` · 📜 Codex Milestone: +${res.codexRes.bonusAtkAdded} ATK, +${res.codexRes.bonusHpAdded} HP!`
          : res.codexRes && res.codexRes.isNew
            ? ` · 📜 New Recipe Logged (${res.codexRes.totalRecipes})`
            : '';
        showToast(
          (res.slot === 'weapon'
            ? `🔥 Forged ${res.weapon.name} (${fMat.name} + ${fSp.icon} ${fSp.name}) · Aura: ${res.aura.label}!`
            : `🛡 Forged ${res.armor.name} (${res.stats.totalDef} DEF · +${res.armor.hpBonus} Max HP · ${fSp.icon} ${fSp.name} Resist)!`) + milestoneNote
        );
        checkAchievements();
        renderHomeHub();
        renderTopStatus();
        autoSave();
      } else {
        showToast(res.reason);
      }
    };
  }
  if (el.btnCombatDeck) {
    el.btnCombatDeck.onclick = () => {
      if (activeCombat) openCombatDeckModal();
    };
  }
  if (el.btnRingDeckClose) {
    el.btnRingDeckClose.onclick = () => closeCombatDeckModal();
  }

  document.getElementById('btn-rest').onclick = () => {
    LandMake.restAtHome(state);
    audio.playArtifactPlace();
    showToast('☕ Rested by the hearth! HP fully restored.');
    renderHomeHub();
    renderTopStatus();
  };

  document.getElementById('btn-home-back').onclick = () => switchScreen('overworld');

  el.temperBtn.onclick = () => {
    const res = LandMake.temperWeapon(state, chosenMaterial, chosenEssence);
    if (res.ok) {
      audio.playTemper();
      showToast(`⚒ Forged ${res.weapon.name} (${res.weapon.baseAtk + (res.weapon.temperBonusAtk || 0)} ATK)!`);
      autoSave();
      checkAchievements();
      renderHomeHub();
      renderTopStatus();
    } else {
      showToast(res.reason);
    }
  };

  /** Controller-friendly Storybook Name Picker (uses D-Pad/A choices, plus inline custom entry) */
  function openNamePickerModal({ icon, portraitSrc, title, currentName, presets, promptText, onApply }) {
    const choices = presets.map((nm) => ({
      label: `${icon} ${nm}${nm === currentName ? ' (Current)' : ''}`,
      sub: 'Select with Gamepad or Click',
      onSelect: () => onApply(nm),
    }));
    choices.push({
      label: '⌨ Type Custom Name...',
      sub: 'Enter a custom name below',
      onSelect: () => {
        showStoryModal({
          icon,
          portraitSrc,
          title,
          speaker: promptText || `Current: ${currentName}`,
          body: 'Type a custom name and confirm:',
          rewardsHtml:
            '<div style="display:flex;gap:8px;justify-content:center;align-items:center;margin-top:6px;">' +
            '<input id="inline-name-input" type="text" maxlength="24" style="flex:1;max-width:280px;padding:8px 10px;border-radius:8px;border:2px solid #cfae70;background:#fffdf6;color:#33251a;font-family:inherit;font-size:0.95rem;" />' +
            '<button id="inline-name-apply" type="button" class="btn btn-primary">Apply</button>' +
            '</div>',
          btnLabel: 'Cancel',
        });
        const inp = document.getElementById('inline-name-input');
        const applyBtn = document.getElementById('inline-name-apply');
        if (inp) {
          inp.value = currentName || '';
          inp.focus();
          inp.select();
          inp.onkeydown = (ev) => {
            if (ev.key === 'Enter') {
              ev.preventDefault();
              if (applyBtn) applyBtn.click();
            }
          };
        }
        if (applyBtn) {
          applyBtn.onclick = () => {
            const entered = inp ? inp.value.trim() : '';
            el.modal.classList.add('hidden');
            if (entered) onApply(entered);
          };
        }
      },
    });
    showStoryModal({
      icon,
      portraitSrc,
      title,
      speaker: `Current: ${currentName}`,
      body: 'Choose a fairytale name below (100% controller-friendly) or type your own:',
      choices,
      btnLabel: 'Cancel',
    });
  }

  el.btnRenameWeapon.onclick = () => {
    openNamePickerModal({
      icon: '⚔',
      title: 'Engrave Legendary Blade Name',
      currentName: state.hero.weapon.name,
      presets: ['Storybook Blade', 'Dawnpetal Edge', 'Starlight Fang', 'Fa\'Diel Crescent', 'Ember Song', 'World Tree Brand'],
      promptText: 'Engrave a custom legendary name for your forged weapon:',
      onApply: (entered) => {
        const res = LandMake.renameWeapon(state, entered);
        if (res.ok) {
          audio.playTemper();
          showToast(`✍ Engraved blade as "${res.name}"!`);
          renderHomeHub();
          renderTopStatus();
        } else {
          showToast(res.reason);
        }
      },
    });
  };

  el.btnSmartLoadout.onclick = () => {
    const res = LandMake.optimizeHeroLoadout(state);
    if (res.ok) {
      audio.playCard();
      const relStr = res.relic ? ` + ${res.relic.icon} ${res.relic.name}` : '';
      showToast(`✨ Optimized Loadout: ${res.weaponClass.icon} ${res.weaponClass.name}${relStr} (${res.totalAtk} ATK)!`);
      renderHomeHub();
      renderTopStatus();
      autoSave();
    }
  };

  el.btnForgeCodex.onclick = () => {
    const ForgeCodex = window.LOM && window.LOM.ForgeCodex;
    const prog = ForgeCodex ? ForgeCodex.getForgeCodexProgress(state, Schemas.FORGE_SYNERGIES.length) : null;
    const foundSynSet = new Set((prog && prog.synergyIds) || []);
    const synHtml = Schemas.FORGE_SYNERGIES.map((s) => {
      const found = foundSynSet.has(s.id);
      return `<div>${found ? '✅' : '🔒'} <b>${s.icon} ${s.name}:</b> ${found ? s.desc : `Combine ${s.requires.join(' + ')} (+1 Coin & +25g)`}</div>`;
    }).join('');
    const traitHtml = ForgeCodex
      ? Object.values(ForgeCodex.MATERIAL_TRAITS).map((t) => `<div><b>${t.icon} ${t.name}</b> (${t.id}): ${t.shortDesc}</div>`).join('')
      : '';
    const elHtml = Schemas.ELEMENTS.map((id) => {
      const m = Schemas.ELEMENT_META[id];
      return `<div><b style="color:${m.color}">${m.icon} ${m.label} (${m.spirit}):</b> ${m.effect}</div>`;
    }).join('');
    const summaryBanner = prog
      ? `<div style="padding:7px 9px;border-radius:8px;background:#fff4d4;border:1px solid #d5b262;margin-bottom:8px;font-size:0.8rem;">` +
        `<b>📜 Discovery Progress:</b> Synergies <b>${prog.synergiesFound}/${prog.synergiesTotal}</b> · ` +
        `Unique Material×Spirit Recipes <b>${prog.recipesFound}</b> (Next Milestone @ ${prog.nextMilestoneAt}) · ` +
        `Earned: <b>+${prog.bonusAtk} ATK / +${prog.bonusHp} Max HP</b>` +
        `</div>`
      : '';
    showStoryModal({
      icon: '⚒',
      title: 'Master Blacksmith\'s Forge Discovery Notebook',
      speaker: 'Persisted Synergies · Recipe Milestones · 8 Material Traits',
      body: 'Awaken each 2-Card Synergy for +1 Spirit Coin & +25g. Every 4 unique Material×Spirit recipes grants permanent +1 ATK & +10 Max HP (up to 4 milestones)!',
      rewardsHtml:
        `<div style="text-align:left;font-size:0.79rem;line-height:1.48;max-height:270px;overflow:auto;">` +
        summaryBanner +
        `<div style="margin-bottom:6px;"><b>★ Secret 2-Card Mystic Synergies (${prog ? prog.synergiesFound : 0}/${Schemas.FORGE_SYNERGIES.length}):</b>${synHtml}</div>` +
        (traitHtml ? `<div style="margin-bottom:6px;"><b>⚒ 8 Active Forge Material Traits:</b>${traitHtml}</div>` : '') +
        `<div style="margin-bottom:6px;"><b>✦ Elemental Infusion &amp; 3rd-Hit Finishers:</b>${elHtml}</div>` +
        `<div><b>✨ Tempered Weapon Aura Tiers:</b> +3 <b>Runed Gold</b> · +6 <b>Mythril</b> · +9 <b>Celestial Cyan</b></div>` +
        `</div>`,
      btnLabel: 'Back to Anvil',
    });
  };

  // Step 3 Home Hub Action Handlers
  if (el.btnOrchardAlmanac) {
    el.btnOrchardAlmanac.onclick = () => {
      const hw = window.LOM && window.LOM.HomeWorkshops;
      if (!hw) return;
      const prog = hw.getOrchardAlmanacProgress(state.orchard);
      const msHtml = hw.ALMANAC_MILESTONES.map((ms, idx) => {
        const done = idx < prog.milestonesClaimed;
        return `<div style="padding:2px 0;${done ? 'color:#1f6f63;font-weight:700;' : 'color:#7a6448;'}">${done ? '✓' : '○'} ${ms.label}</div>`;
      }).join('');
      const baseHtml = Object.values(hw.PRODUCE_CATALOG)
        .filter((p) => !p.isHybrid)
        .map((p) => {
          const found = prog.discovered.includes(p.id);
          const seedDef = Object.values(hw.SEED_CATALOG).find((s) => s.produceId === p.id);
          return `<div style="padding:2px 0;">${found ? '✓' : '○'} ${p.icon} <b>${p.name}</b> (${seedDef ? `${seedDef.icon} ${seedDef.name}` : 'Single Seed'}) — <span class="muted">${p.desc}</span></div>`;
        })
        .join('');
      const hybridHtml = Object.values(hw.PRODUCE_CATALOG)
        .filter((p) => p.isHybrid)
        .map((p) => {
          const found = prog.discovered.includes(p.id);
          const pairStr = (p.recipe || [])
            .map((sid) => (hw.SEED_CATALOG[sid] ? `${hw.SEED_CATALOG[sid].icon} ${hw.SEED_CATALOG[sid].name.replace(' Seed', '')}` : sid))
            .join(' + ');
          if (!found) {
            return `<div style="padding:2px 0;color:#7a6448;">○ 🧬 <b>??? Undiscovered Hybrid</b> (${pairStr}) — Crossbreed to reveal!</div>`;
          }
          return `<div style="padding:2px 0;">✓ ${p.icon} <b>${p.name}</b> (${pairStr}) — <span class="muted">${p.desc}</span></div>`;
        })
        .join('');
      showStoryModal({
        icon: '📖',
        title: `Trent's Orchard Harvest Almanac (${prog.discoveredCount}/${prog.totalProduce})`,
        speaker: '2-Seed Crossbreeding · Spirit Essence Distillation · Permanent Bonuses',
        body: 'Combine any 2 different Seeds in a plot to crossbreed rare Legend of Mana hybrids! First harvest of each variety grants +20g & +1 Spirit Coin, and rare hybrids can be distilled into 8-Spirit Forge Essences.',
        rewardsHtml:
          `<div style="text-align:left;font-size:0.78rem;line-height:1.45;max-height:270px;overflow:auto;">` +
          `<div style="padding:6px 8px;border-radius:8px;background:#f7efd8;border:1px solid #d9a441;margin-bottom:8px;"><b>Almanac Bonuses Active:</b> +${prog.bonusAtk} Hero ATK · +${prog.bonusHp} Max HP · +${prog.bonusLootPct}% Loot</div>` +
          `<div style="margin-bottom:6px;"><b>★ Discovery Milestones (${prog.milestonesClaimed}/${prog.totalMilestones}):</b>${msHtml}</div>` +
          `<div style="margin-bottom:6px;"><b>🌱 Base Orchard Fruits (4):</b>${baseHtml}</div>` +
          `<div><b>🧬 Rare 2-Seed Hybrid Crossbreeds (${prog.hybridDiscoveredCount}/${prog.totalHybrids}):</b>${hybridHtml}</div>` +
          `</div>`,
        btnLabel: 'Back to Orchard',
      });
    };
  }

  el.btnHarvest.onclick = () => {
    const res = LandMake.harvestOrchard(state);
    if (res.ok) {
      audio.playHarvest();
      showToast(`✿ Harvested +2 ${res.fruit} from Trent's Orchard!`);
      renderHomeHub();
    } else {
      showToast(res.reason);
    }
  };

  el.btnFeedPet.onclick = () => {
    const res = LandMake.feedPet(state);
    if (res.ok) {
      audio.playCard();
      showToast(res.leveled ? `★ Pet grew to Lv.${res.petLevel}! (+15 HP)` : '♪ Fed Pet fresh fruit! (+15 HP)');
      renderHomeHub();
      renderTopStatus();
    } else {
      showToast(res.reason);
    }
  };

  el.btnHatchPet.onclick = () => {
    const res = LandMake.hatchOrSwapPet(state);
    if (res.ok) {
      if (res.hatched) audio.playEggHatch();
      else audio.playCard();
      showToast(res.hatched ? `🥚 Hatched ${res.species.icon} ${res.species.name}!` : `Swapped active Pet to ${res.species.icon} ${res.species.name}!`);
      renderHomeHub();
      renderTopStatus();
    }
  };

  el.btnEvolvePet.onclick = () => {
    const res = LandMake.evolvePet(state, 80);
    if (res.ok) {
      audio.playEvolve();
      showToast(`✨ ASCENDED! Your Corral Pets evolved into ${res.species.evolvedIcon} ${res.species.evolvedName}!`);
      checkAchievements();
      renderHomeHub();
      renderTopStatus();
    } else {
      showToast(res.reason);
    }
  };

  el.btnRenamePet.onclick = () => {
    const cur = state.corral.customPetName || Schemas.PET_SPECIES[state.corral.activeSpecies].name;
    openNamePickerModal({
      icon: '🐾',
      title: 'Name Your Corral Companion',
      currentName: cur,
      presets: ['Mochi', 'Bramble', 'Pippin', 'Ember', 'Cinnamon', 'Starlight'],
      promptText: 'Choose a nickname for your faithful Monster Corral companion:',
      onApply: (entered) => {
        const res = LandMake.renamePet(state, entered);
        if (res.ok) {
          audio.playCard();
          showToast(`♥ Named companion "${res.name}"!`);
          renderHomeHub();
        } else {
          showToast(res.reason);
        }
      },
    });
  };

  el.btnBrewElixir.onclick = () => {
    const res = LandMake.brewEssenceAlchemy(state, 'elixir_fruit');
    if (res.ok) {
      audio.playHeal();
      showToast(res.label);
      renderHomeHub();
      renderTopStatus();
      autoSave();
    } else {
      showToast(res.reason);
    }
  };

  el.btnBrewCharm.onclick = () => {
    const res = LandMake.brewEssenceAlchemy(state, 'spirit_charm');
    if (res.ok) {
      audio.playSpiritCharm();
      showToast(res.label);
      renderHomeHub();
      renderTopStatus();
      autoSave();
    } else {
      showToast(res.reason);
    }
  };

  el.btnNewGamePlus.onclick = () => {
    showStoryModal({
      icon: '🔄',
      portraitSrc: 'assets/characters/lil_sprout.jpg',
      title: 'Begin a NEW GAME+ Storybook Cycle?',
      speaker: 'Keeper of the World Parchment',
      body: 'You KEEP your Tempered Blade, Weapon Mastery, Relics, Pets, Golem, Spirit Blessings, Bestiary & Trophies — and start a fresh 6×6 World Map with +100g & +2 Spirit Coins!',
      choices: [
        {
          label: '🔄 Yes, Begin New Game+ Cycle!',
          sub: 'Weave a brand-new 6×6 realm with all gear & companions intact',
          onSelect: () => {
            const res = LandMake.startNewGamePlus(state);
            audio.playResonance();
            if (gamepadUI) gamepadUI.rumble(120, 0.5, 0.5);
            selectedArtifactId = 'mailbox';
            showToast(`🔄 Started New Game+ Cycle ${res.prestigeLoop}! Place your Mailbox to weave a new realm!`);
            switchScreen('overworld');
          },
        },
        {
          label: 'Cancel — Keep Current Realm',
          sub: 'Return to Home Treehouse',
          onSelect: () => {},
        },
      ],
      btnLabel: 'Cancel',
    });
  };

  function openGamepadSettingsModal(capturingActionId = null) {
    if (!GamepadUI || !gamepadUI) return;
    const s = gamepadUI.settings;
    const fam = s.glyphOverride && s.glyphOverride !== 'auto' ? s.glyphOverride : (gamepadUI.family || 'xbox');
    const ovLbl = s.glyphOverride === 'xbox' ? 'Xbox' : s.glyphOverride === 'playstation' ? 'PlayStation' : s.glyphOverride === 'nintendo' ? 'Nintendo' : `Auto (${fam.toUpperCase()})`;
    const rebindGrid = GamepadUI.ACTION_LABELS.map((a) => {
      const isCap = capturingActionId === a.id;
      const btnLbl = isCap ? '⏳ PRESS BUTTON...' : GamepadUI.getButtonLabel(fam, s.bindings[a.id]);
      return `<button class="btn ${isCap ? 'btn-primary' : ''}" data-rebind="${a.id}" style="font-size:0.76rem;padding:5px 8px;display:flex;justify-content:space-between;align-items:center;gap:6px;">
        <span>${a.label}</span><b>[${btnLbl}]</b>
      </button>`;
    }).join('');
    showStoryModal({
      icon: '🎮',
      title: 'Gamepad Settings & Button Remapping',
      speaker: 'Auto-Glyphs · Stick Deadzone · Rumble · Custom Combat Bindings',
      body: 'Customize deadzone, Switch/PS confirm swap, haptic rumble, or select any action to rebind it (conflicts swap automatically):',
      rewardsHtml:
        `<div id="gp-live-diag" style="background:#f9eed0;border:1px solid #d9a441;border-radius:8px;padding:6px 9px;margin-bottom:8px;font-size:0.76rem;text-align:left;">Checking controller...</div>` +
        `<div style="display:flex;flex-wrap:wrap;gap:6px;justify-content:center;align-items:center;margin-bottom:8px;font-size:0.80rem;">` +
        `<label style="display:flex;align-items:center;gap:6px;"><b>Deadzone (<span id="gp-dz-val">${Math.round(s.deadzone * 100)}%</span>):</b> <input id="gp-dz-slider" type="range" min="0.10" max="0.50" step="0.02" value="${s.deadzone}" /></label>` +
        `<button id="gp-toggle-glyph" class="btn btn-primary" style="font-size:0.76rem;padding:5px 9px;">🎮 Layout: ${ovLbl}</button>` +
        `<button id="gp-toggle-swap" class="btn ${s.swapAB ? 'btn-primary' : ''}" style="font-size:0.76rem;padding:5px 9px;">🔄 Swap Confirm/Cancel (A↔B): ${s.swapAB ? 'ON' : 'OFF'}</button>` +
        `<button id="gp-toggle-rumble" class="btn ${s.rumbleEnabled ? 'btn-primary' : ''}" style="font-size:0.76rem;padding:5px 9px;">📳 Rumble: ${s.rumbleEnabled ? 'ON' : 'OFF'}</button>` +
        `<button id="gp-test-rumble" class="btn" style="font-size:0.76rem;padding:5px 9px;">📳 Test</button>` +
        `<button id="gp-rescan" class="btn" style="font-size:0.76rem;padding:5px 9px;">🔄 Re-Scan</button>` +
        `<button id="gp-reset-binds" class="btn" style="font-size:0.76rem;padding:5px 9px;">↺ Reset Defaults</button>` +
        `</div>` +
        `<div style="display:grid;grid-template-columns:repeat(2,1fr);gap:6px;max-height:190px;overflow:auto;padding-right:4px;">${rebindGrid}</div>`,
      btnLabel: 'Done',
      onConfirm: () => {
        gamepadUI.cancelCapture();
        gamepadUI._updateBar(gamepadUI.opts.getActiveLayer());
      },
      noDuck: true,
    });

    // Populate live diagnostic synchronously on open (never stuck on "Checking controller...")!
    gamepadUI.refreshLiveDiagnostic();
    const rescanBtn = el.modalRewards.querySelector('#gp-rescan');
    if (rescanBtn) {
      rescanBtn.onclick = () => {
        const snap = gamepadUI.refreshLiveDiagnostic();
        audio.playSwap();
        showToast(snap ? `🎮 Detected ${snap.family.toUpperCase()} controller!` : '🔄 Re-scanned! Press A or Start on your controller to wake it.');
      };
    }

    const dzSlider = el.modalRewards.querySelector('#gp-dz-slider');
    const dzVal = el.modalRewards.querySelector('#gp-dz-val');
    if (dzSlider) {
      dzSlider.oninput = () => {
        s.deadzone = Number(dzSlider.value);
        if (dzVal) dzVal.textContent = `${Math.round(s.deadzone * 100)}%`;
        GamepadUI.saveSettings(s);
      };
    }
    const glyphBtn = el.modalRewards.querySelector('#gp-toggle-glyph');
    if (glyphBtn) {
      glyphBtn.onclick = () => {
        const order = ['auto', 'xbox', 'playstation', 'nintendo'];
        const next = order[(order.indexOf(s.glyphOverride || 'auto') + 1) % order.length];
        s.glyphOverride = next;
        GamepadUI.saveSettings(s);
        gamepadUI.family = next === 'auto' ? GamepadUI.detectControllerFamily((gamepadUI._getActivePad() || {}).id) : next;
        gamepadUI._updateBar(gamepadUI.opts.getActiveLayer());
        audio.playSwap();
        showToast(`🎮 Controller Button Prompts: ${next.toUpperCase()}!`);
        openGamepadSettingsModal();
      };
    }
    const swapBtn = el.modalRewards.querySelector('#gp-toggle-swap');
    if (swapBtn) {
      swapBtn.onclick = () => {
        s.swapAB = !s.swapAB;
        GamepadUI.saveSettings(s);
        audio.playSwap();
        showToast(s.swapAB ? '🔄 Swapped Confirm/Cancel (East=Confirm, South=Cancel)!' : 'Restored Standard Confirm/Cancel!');
        openGamepadSettingsModal();
      };
    }
    const rumBtn = el.modalRewards.querySelector('#gp-toggle-rumble');
    if (rumBtn) {
      rumBtn.onclick = () => {
        s.rumbleEnabled = !s.rumbleEnabled;
        GamepadUI.saveSettings(s);
        audio.playSwap();
        if (s.rumbleEnabled) gamepadUI.rumble(80, 0.35, 0.45);
        openGamepadSettingsModal();
      };
    }
    const testBtn = el.modalRewards.querySelector('#gp-test-rumble');
    if (testBtn) {
      testBtn.onclick = () => {
        audio.playParry();
        gamepadUI.rumble(140, 0.65, 0.65);
        showToast('📳 Sent dual-rumble test pulse to connected controller!');
      };
    }
    const resetBtn = el.modalRewards.querySelector('#gp-reset-binds');
    if (resetBtn) {
      resetBtn.onclick = () => {
        gamepadUI.cancelCapture();
        gamepadUI.settings = GamepadUI.createDefaultSettings();
        GamepadUI.saveSettings(gamepadUI.settings);
        audio.playCard();
        showToast('↺ Restored default Gamepad bindings & deadzone!');
        openGamepadSettingsModal();
      };
    }
    el.modalRewards.querySelectorAll('[data-rebind]').forEach((btn) => {
      btn.onclick = () => {
        const actionId = btn.dataset.rebind;
        openGamepadSettingsModal(actionId);
        gamepadUI.captureNextButton((btnIdx) => {
          const res = GamepadUI.rebindAction(gamepadUI.settings, actionId, btnIdx);
          if (res.ok) {
            audio.playCard();
            const lbl = GamepadUI.getButtonLabel(gamepadUI.family, btnIdx);
            showToast(res.swappedWith ? `🎮 Bound ${actionId} -> [${lbl}] (swapped with ${res.swappedWith})!` : `🎮 Bound ${actionId} -> [${lbl}]!`);
            openGamepadSettingsModal();
          }
        });
      };
    });
  }

  if (el.btnGamepadSettings) {
    el.btnGamepadSettings.onclick = () => openGamepadSettingsModal();
  }

  el.btnGuide.onclick = () => {
    showStoryModal({
      icon: '❓',
      portraitSrc: 'assets/characters/hero_portrait.jpg',
      title: "Fa'Diel Chronicles — Adventurer's Guide",
      speaker: 'Legend of Mana–Inspired Systems Reference',
      body: 'Place Artifacts on the 6×6 map to radiate Elemental Mana, awaken World Resonances, and unlock 11 nonlinear fairytale episodes!',
      rewardsHtml:
        '<div style="text-align:left;font-size:0.82rem;line-height:1.55;">' +
        '<b>🗺 Land Make:</b> Adjacent Lands radiate Mana (boosting Loot &amp; shifting Combat Weather) and glow gold when activating a World Resonance.<br>' +
        '<b>⚔ Combat:</b> <kbd>WASD</kbd> Move · <kbd>J</kbd> 3-Hit Light · <kbd>K</kbd> Heavy (Hold to Charge!) · <kbd>Space</kbd> Dash · <kbd>L</kbd> Guard/Golden Parry · <kbd>I</kbd> Mana Instrument (charms floating Spirits!) · <kbd>U</kbd> Special (100% ST) · <kbd>B</kbd> Spirit Call · <kbd>F</kbd> Overdrive · <kbd>R</kbd> Synchro Unite · <kbd>G</kbd> Pet Cheer · <kbd>Q</kbd>/<kbd>E</kbd> Hot-Swap · <kbd>Tab</kbd> Ring Menu · <kbd>H</kbd> Orchard Fruit.<br>' +
        '<b>🎮 Full Gamepad Support (Menus + World Map + Battles):</b> ' +
        '<b>World Map:</b> Stick/D-Pad Move Cursor · <b>A</b> Place/Enter · <b>LB/RB</b> Cycle Artifact · <b>X</b> Mana Lens/Quick-Place · <b>Y</b> Home · <b>RT</b> Next Quest · <b>LT</b> Reshape · <b>Start</b> Save.<br>' +
        '<b>Home Hub &amp; Modals:</b> Stick/D-Pad Navigate · <b>A</b> Select · <b>B</b> Back/Map · <b>LB/RB</b> Switch Column · <b>Y</b> Rest.<br>' +
        '<b>Combat:</b> Stick/D-Pad Move · <b>A</b> Light · <b>X</b> Heavy (Hold Charge) · <b>B</b> Dash · <b>Y</b> Music · <b>LB/LT</b> Parry · <b>RB</b> Special · <b>RT</b> Overdrive · <b>L3</b> Pet Cheer · <b>R3</b> Spirit Call · <b>Start</b> Ring · <b>Select</b> Fruit.<br>' +
        '<b>👥 2P Co-Op:</b> Toggle 2P Co-Op at Home so P2 (Lumi) joins with Arrow Keys + <kbd>O</kbd>/<kbd>P</kbd>/<kbd>/</kbd>!' +
        '</div>',
      btnLabel: 'Back to Adventure',
    });
  };

  el.btnBuildGolem.onclick = () => {
    const res = LandMake.buildOrUpgradeGolem(state, 60);
    if (res.ok) {
      audio.playGolemPunch();
      showToast(`⚙ Assembled ${res.golemName} (Tier ${res.tier})!`);
      checkAchievements();
      renderHomeHub();
      renderTopStatus();
    } else {
      showToast(res.reason);
    }
  };

  el.btnGolemLogic.onclick = () => {
    const logic = LandMake.cycleGolemLogic(state);
    audio.playCard();
    autoSave();
    showToast(`◈ Golem programmed: ${logic.icon} ${logic.name} — ${logic.desc}`);
    renderHomeHub();
    renderTopStatus();
  };

  el.btnRenameGolem.onclick = () => {
    const cur = state.golem.customGolemName || 'Brass Golem';
    openNamePickerModal({
      icon: '⚙',
      portraitSrc: 'assets/characters/ally_clockwork_golem.jpg',
      title: 'Stamp Clockwork Golem Nameplate',
      currentName: cur,
      presets: ['Cogsworth Jr.', 'Tin Knight', 'Brass Titan', 'Aegis VII', 'Pendulum', 'Clockwork Rex'],
      promptText: 'Stamp a custom nameplate onto your Clockwork Golem:',
      onApply: (entered) => {
        const res = LandMake.renameGolem(state, entered);
        if (res.ok) {
          audio.playTemper();
          autoSave();
          showToast(`⚙ Named Golem "${res.name}"!`);
          renderHomeHub();
        } else {
          showToast(res.reason);
        }
      },
    });
  };

  el.btnNpcChat.onclick = () => {
    banterIdx = (banterIdx + 1) % Schemas.NPC_BANTER.length;
    audio.playCrystal();
    renderHomeHub();
  };

  el.btnNoFuture.onclick = () => {
    const on = LandMake.toggleNoFutureMode(state);
    audio.playCard();
    showToast(on ? '☠ NO FUTURE MODE ON — 1.6× Foes, 2× Gold & Bonus Essences!' : 'Classic Storybook difficulty restored.');
    renderHomeHub();
    renderTopStatus();
  };

  el.btnCoop.onclick = () => {
    const on = LandMake.toggleCoopMode(state);
    audio.playSwap();
    showToast(on ? '👥 2P Co-Op Enabled! P1 uses WASD, P2 Lumi uses Arrows + O/P/Slash!' : 'Solo Adventure mode restored.');
    renderHomeHub();
  };

  function closeBossClimaxModal() {
    if (!el.bossClimaxModal) return;
    el.bossClimaxModal.classList.add('hidden');
  }

  function launchBossClimaxBattle(customEnc) {
    if (!customEnc) return;
    closeBossClimaxModal();
    closeAllOverlayModalsForCombat();
    audio.playColiseumStart();
    activeEncounterArtifactId = customEnc.id;
    activeCombat = new Combat25D({
      customEncounter: customEnc,
      tileModifiers: { enemyHpMult: 1.0, enemyAtkMult: 1.0, lootBonusPct: 50, dominantElement: customEnc.primaryElement || 'light' },
      heroStats: LandMake.getEffectiveHeroStats(state),
      hero: state.hero,
      corral: state.corral,
      golem: state.golem,
      storyGuest: LandMake.getStoryGuestProfile(state),
      orchard: state.orchard,
      alchemySatchel: state.alchemySatchel,
      spellGrimoire: state.spellGrimoire,
      bossSouls: state.bossSouls,
      bondParlor: state.bondParlor,
      geoAcademy: state.geoAcademy,
      niccoloBazaar: state.niccoloBazaar,
      spiritCoins: state.spiritCoins || 0,
      coopEnabled: state.coopEnabled,
      feelSettings: state.feelSettings,
      onRumble: (d, s, w) => gamepadUI && gamepadUI.rumble(d, s, w),
      audio,
    });
    if (!renderer) renderer = new WatercolorRenderer(el.canvas);
    keysDown.clear();
    switchScreen('combat');
  }

  function openBossClimaxModal() {
    if (!el.bossClimaxModal || !BossClimax) return;
    closeAllOverlayModalsForCombat(el.bossClimaxModal);
    if (el.bossClimaxFinalGrid) {
      el.bossClimaxFinalGrid.innerHTML = BossClimax.FINAL_BOSSES.map((fb) => {
        const def = Schemas.ENEMIES[fb.id] || {};
        const sfDef = Schemas.ENEMIES[fb.semiFinalBossId] || {};
        return `<div style="padding:10px;border-radius:10px;border:2px solid ${fb.color || '#ffe066'};background:linear-gradient(160deg,#fff9e6,#f4e4c2);display:flex;flex-direction:column;gap:6px;">
          <div style="display:flex;align-items:center;gap:8px;">
            <img src="${def.portrait || ''}" alt="${def.name || ''}" style="width:52px;height:52px;border-radius:8px;border:2px solid ${fb.color || '#d9a441'};object-fit:cover;" />
            <div>
              <div style="font-size:0.7rem;font-weight:700;color:#8c4a08;">👑 ${fb.actLabel}</div>
              <div style="font-size:0.88rem;font-weight:700;color:#2c1d12;">${def.name || fb.id}</div>
              <div style="font-size:0.72rem;color:#5c4530;">3 Phases · Preceded by 🔥 ${sfDef.name || fb.semiFinalBossId}</div>
            </div>
          </div>
          <button class="btn btn-primary" data-launch-final="${fb.climaxId}" style="width:100%;font-size:0.78rem;padding:5px 8px;">👑 Launch 2-Stage Climax</button>
        </div>`;
      }).join('');
      el.bossClimaxFinalGrid.querySelectorAll('[data-launch-final]').forEach((btn) => {
        btn.onclick = () => launchBossClimaxBattle(BossClimax.buildFinalClimaxEncounter(btn.dataset.launchFinal, Schemas));
      });
    }
    if (el.bossClimaxSemiGrid) {
      el.bossClimaxSemiGrid.innerHTML = BossClimax.SEMI_FINAL_BOSSES.map((sf) => {
        const def = Schemas.ENEMIES[sf.id] || {};
        return `<div style="padding:10px;border-radius:10px;border:2px solid ${sf.color || '#ff6b35'};background:linear-gradient(160deg,#fff6ec,#f0dec4);display:flex;flex-direction:column;gap:6px;">
          <div style="display:flex;align-items:center;gap:8px;">
            <img src="${def.portrait || ''}" alt="${def.name || ''}" style="width:48px;height:48px;border-radius:8px;border:2px solid ${sf.color || '#c84b4b'};object-fit:cover;" />
            <div>
              <div style="font-size:0.7rem;font-weight:700;color:#9c2c14;">🔥 ${sf.regionName} Semi-Final</div>
              <div style="font-size:0.86rem;font-weight:700;color:#2c1d12;">${def.name || sf.id}</div>
              <div style="font-size:0.72rem;color:#5c4530;">2 Phases · +${sf.rewardGold}g / +${sf.rewardXp} XP</div>
            </div>
          </div>
          <button class="btn btn-primary" data-launch-semi="${sf.id}" style="width:100%;font-size:0.78rem;padding:5px 8px;">🔥 Fight Semi-Final Boss</button>
        </div>`;
      }).join('');
      el.bossClimaxSemiGrid.querySelectorAll('[data-launch-semi]').forEach((btn) => {
        btn.onclick = () => launchBossClimaxBattle(BossClimax.buildSemiFinalEncounter(btn.dataset.launchSemi, Schemas));
      });
    }
    el.bossClimaxModal.classList.remove('hidden');
  }

  if (el.btnBossClimax) el.btnBossClimax.onclick = () => openBossClimaxModal();
  if (el.btnWorldBossClimax) el.btnWorldBossClimax.onclick = () => openBossClimaxModal();
  if (el.btnBossClimaxClose) el.btnBossClimaxClose.onclick = () => closeBossClimaxModal();

  el.btnBossRush.onclick = () => {
    audio.playColiseumStart();
    activeEncounterArtifactId = 'boss_rush_coliseum';
    activeCombat = new Combat25D({
      encounterId: 'boss_rush_coliseum',
      bossRushBestTime: state.bossRushBestTime,
      tileModifiers: { enemyHpMult: 1.0, enemyAtkMult: 1.0, lootBonusPct: 40, dominantElement: 'light' },
      heroStats: LandMake.getEffectiveHeroStats(state),
      hero: state.hero,
      corral: state.corral,
      golem: state.golem,
      storyGuest: LandMake.getStoryGuestProfile(state),
      orchard: state.orchard,
      alchemySatchel: state.alchemySatchel,
      spellGrimoire: state.spellGrimoire,
      bossSouls: state.bossSouls,
      bondParlor: state.bondParlor,
      geoAcademy: state.geoAcademy,
      niccoloBazaar: state.niccoloBazaar,
      spiritCoins: state.spiritCoins || 0,
      coopEnabled: state.coopEnabled,
      feelSettings: state.feelSettings,
      onRumble: (d, s, w) => gamepadUI && gamepadUI.rumble(d, s, w),
      audio,
    });
    if (!renderer) renderer = new WatercolorRenderer(el.canvas);
    keysDown.clear();
    switchScreen('combat');
  };

  function openSpireBlessingDraftModal(draft) {
    if (!draft || !Array.isArray(draft.choices) || !activeCombat) return;
    closeAllOverlayModalsForCombat();
    keysDown.clear();
    edgeActions.light = edgeActions.heavy = edgeActions.heavyRelease = edgeActions.dash = edgeActions.backflip = edgeActions.jump = edgeActions.ability0 = edgeActions.ability1 = edgeActions.ability2 = edgeActions.ability3 = edgeActions.spell0 = edgeActions.spell1 = edgeActions.special = edgeActions.instrument = edgeActions.unite = edgeActions.overdrive = edgeActions.cheer = edgeActions.spiritCall = false;
    p2EdgeActions.light = p2EdgeActions.heavy = p2EdgeActions.dash = false;
    activeCombat.paused = true;

    let selectedBlessingId = draft.selectedId || null;

    const rows = draft.choices.map((b) => `
      <div class="spire-boon-card" data-spire-card="${b.id}" style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 10px;margin-bottom:7px;border-radius:10px;border:2px solid ${b.color || '#d5bd8a'};background:#fffdf6;text-align:left;cursor:pointer;transition:transform 0.12s ease,box-shadow 0.12s ease,background 0.12s ease;">
        <div>
          <b style="color:#2d2018;">${b.icon} ${b.name}</b><br>
          <small style="color:#6e5a47;">${b.desc}</small>
        </div>
        <button type="button" class="btn" data-spire-boon="${b.id}" style="padding:5px 11px;font-size:0.76rem;flex-shrink:0;">Select</button>
      </div>
    `).join('');

    showStoryModal({
      icon: '🗼',
      title: `Spire Boss Floor ${draft.clearedFloor} Cleared! — Choose a Spire Blessing`,
      speaker: `Paused · Next: Floor ${draft.nextFloor} · Active Run Boons: ${(activeCombat.spireBlessings || []).length}`,
      body: 'Battle is paused! Select 1 of 3 stacking Astral Blessings below, then press Continue to ascend.',
      rewardsHtml: `<div>${rows}</div>`,
      btnLabel: 'Select a Blessing to Continue',
    });

    const syncDraftSelectionUI = () => {
      el.modalRewards.querySelectorAll('[data-spire-card]').forEach((card) => {
        const id = card.dataset.spireCard;
        const isPicked = id === selectedBlessingId;
        const boon = draft.choices.find((c) => c.id === id);
        card.style.background = isPicked ? '#fff3cf' : '#fffdf6';
        card.style.borderColor = isPicked ? '#c87f17' : ((boon && boon.color) || '#d5bd8a');
        card.style.boxShadow = isPicked ? '0 0 0 2px rgba(217,148,38,0.35)' : 'none';
        const btn = card.querySelector('[data-spire-boon]');
        if (btn) {
          btn.textContent = isPicked ? '✓ Selected' : 'Select';
          btn.classList.toggle('btn-primary', isPicked);
        }
      });
      if (selectedBlessingId) {
        el.modalPrimaryBtn.disabled = false;
        el.modalPrimaryBtn.textContent = `Continue to Floor ${draft.nextFloor} ▶`;
      } else {
        el.modalPrimaryBtn.disabled = true;
        el.modalPrimaryBtn.textContent = 'Select a Blessing to Continue';
      }
    };

    const pickBlessing = (boonId) => {
      if (!activeCombat || !activeCombat.pendingSpireDraft) return;
      const sel = activeCombat.selectSpireBlessing(boonId);
      if (!sel.ok) return;
      selectedBlessingId = sel.selectedId;
      audio.playSwap();
      syncDraftSelectionUI();
      if (gamepadUI && gamepadUI.activeGamepadMode && el.modalPrimaryBtn && !el.modalPrimaryBtn.disabled) {
        gamepadUI._setFocus(el.modalPrimaryBtn, true);
      }
    };

    el.modalRewards.querySelectorAll('[data-spire-card]').forEach((card) => {
      card.onclick = () => pickBlessing(card.dataset.spireCard);
    });
    el.modalRewards.querySelectorAll('[data-spire-boon]').forEach((btn) => {
      btn.onclick = (ev) => {
        ev.stopPropagation();
        pickBlessing(btn.dataset.spireBoon);
      };
    });

    el.modalPrimaryBtn.onclick = () => {
      if (!activeCombat || !activeCombat.pendingSpireDraft) {
        hideStoryModal();
        return;
      }
      if (!selectedBlessingId) {
        showToast('🗼 Select a Spire Blessing first!');
        return;
      }
      const picked = activeCombat.confirmSpireBlessing();
      if (!picked.ok) {
        showToast(picked.reason || 'Select a Spire Blessing first!');
        return;
      }
      screen = 'combat';
      if (el.overworldView) el.overworldView.classList.add('hidden');
      if (el.homeView) el.homeView.classList.add('hidden');
      if (el.combatView) el.combatView.classList.remove('hidden');
      closeAllOverlayModalsForCombat();
      keysDown.clear();
      edgeActions.light = edgeActions.heavy = edgeActions.heavyRelease = edgeActions.dash = edgeActions.backflip = edgeActions.jump = edgeActions.ability0 = edgeActions.ability1 = edgeActions.ability2 = edgeActions.ability3 = edgeActions.spell0 = edgeActions.spell1 = edgeActions.special = edgeActions.instrument = edgeActions.unite = edgeActions.overdrive = edgeActions.cheer = edgeActions.spiritCall = false;
      p2EdgeActions.light = p2EdgeActions.heavy = p2EdgeActions.dash = false;
      hideStoryModal();
      snapshotCombatGamepadState();
      if (gamepadUI && typeof gamepadUI.returnToCombat === 'function') {
        gamepadUI.returnToCombat();
      }
      if (typeof window !== 'undefined' && typeof window.scrollTo === 'function') {
        try { window.scrollTo(0, 0); } catch {}
      }
      if (!rafId && activeCombat && activeCombat.status === 'fighting') {
        startCombatLoop();
      }
      showToast(`${picked.blessing.icon} ${picked.blessing.name} active! Ascending to Floor ${picked.nextFloor}!`);
    };

    syncDraftSelectionUI();
    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  el.btnEndlessSpire.onclick = () => {
    audio.playColiseumStart();
    activeEncounterArtifactId = 'endless_mana_spire';
    activeCombat = new Combat25D({
      encounterId: 'endless_mana_spire',
      tileModifiers: { enemyHpMult: 1.0, enemyAtkMult: 1.0, lootBonusPct: 35, totalMana: 6, dominantElement: 'light' },
      heroStats: LandMake.getEffectiveHeroStats(state),
      hero: state.hero,
      corral: state.corral,
      golem: state.golem,
      storyGuest: LandMake.getStoryGuestProfile(state),
      orchard: state.orchard,
      alchemySatchel: state.alchemySatchel,
      spellGrimoire: state.spellGrimoire,
      bossSouls: state.bossSouls,
      bondParlor: state.bondParlor,
      geoAcademy: state.geoAcademy,
      niccoloBazaar: state.niccoloBazaar,
      spiritCoins: state.spiritCoins || 0,
      coopEnabled: state.coopEnabled,
      feelSettings: state.feelSettings,
      onRumble: (d, s, w) => gamepadUI && gamepadUI.rumble(d, s, w),
      onSpireDraftReady: (draft) => openSpireBlessingDraftModal(draft),
      audio,
    });
    if (!renderer) renderer = new WatercolorRenderer(el.canvas);
    keysDown.clear();
    switchScreen('combat');
  };

  el.btnSparringDojo.onclick = () => {
    audio.playSwap();
    activeEncounterArtifactId = 'home_sparring_dojo';
    activeCombat = new Combat25D({
      encounterId: 'home_sparring_dojo',
      tileModifiers: { enemyHpMult: 1.0, enemyAtkMult: 1.0, lootBonusPct: 0, totalMana: 4, dominantElement: 'light' },
      heroStats: LandMake.getEffectiveHeroStats(state),
      hero: state.hero,
      corral: state.corral,
      golem: state.golem,
      storyGuest: LandMake.getStoryGuestProfile(state),
      orchard: state.orchard,
      alchemySatchel: state.alchemySatchel,
      spellGrimoire: state.spellGrimoire,
      bossSouls: state.bossSouls,
      bondParlor: state.bondParlor,
      geoAcademy: state.geoAcademy,
      niccoloBazaar: state.niccoloBazaar,
      spiritCoins: Math.max(2, state.spiritCoins || 0),
      coopEnabled: state.coopEnabled,
      feelSettings: state.feelSettings,
      onRumble: (d, s, w) => gamepadUI && gamepadUI.rumble(d, s, w),
      audio,
    });
    if (!renderer) renderer = new WatercolorRenderer(el.canvas);
    keysDown.clear();
    switchScreen('combat');
  };

  function openConstellationModal(tab = null) {
    const pts = LandMake.getAvailableStarPoints(state);
    const con = LandMake.summarizeConstellation(state);
    const asc = con.ascension || { might: 0, vitality: 0, fortune: 0 };
    const activeTab = tab || (pts.treeMaxed ? 'exchange' : 'stars');

    const walletHtml = `
      <div style="text-align:left;padding:8px 10px;border-radius:10px;border:1.5px solid #d5bd8a;background:#fffaf0;font-size:0.78rem;line-height:1.55;">
        <div><b>★ Starlight Points:</b> <span style="color:#a45a16;font-weight:bold;">${pts.available} Available</span> · Tree: <b>${pts.treeSpent}/${pts.maxTreePoints}</b>${pts.treeMaxed ? ' <span style="color:#2b8a3e;font-weight:bold;">(MAXED!)</span>' : ''} · Exchanged: <b>${pts.otherSpent} ★</b></div>
        <div><b>♾ Astral Infusions:</b> ⚔ Might <b>Lv.${asc.might}</b> (+${asc.might * 2} ATK/+${asc.might * 2} Music) · ❤ Vitality <b>Lv.${asc.vitality}</b> (+${asc.vitality * 15} HP) · 🍀 Fortune <b>Lv.${asc.fortune}</b> (+${asc.fortune * 5}% Loot/+${asc.fortune}% Crit)</div>
        <div style="color:#6e5a47;"><b>Wallet:</b> 💰 ${state.gold || 0}g · ✨ ${state.spiritCoins || 0} Spirit Coins · 💎 ${(state.jumiWorkshop && state.jumiWorkshop.shards) || 0} Shards · 🌸 ${(state.manaLabyrinth && state.manaLabyrinth.astralPetals) || 0} Petals · 🍲 ${(state.hearthKitchen && state.hearthKitchen.pantrySpices) || 0} Spices</div>
      </div>
    `;

    const choices = [];
    if (activeTab === 'stars') {
      choices.push({
        label: `✨ Switch to Starlight Exchange & Astral Infusions (${pts.available} ★ ready)`,
        sub: 'Spend extra Starlight Points on infinite ATK/HP/Loot Infusions, Spirit Coins, Lucre, Jumi Shards, Astral Petals, Spices & Mythic Forge Bundles!',
        onSelect: () => openConstellationModal('exchange'),
      });
      for (const star of Schemas.CONSTELLATION_STARS) {
        const rank = (state.constellation && state.constellation[star.id]) || 0;
        const maxed = rank >= star.maxRank;
        choices.push({
          label: `${star.icon} ${star.name} (${rank}/${star.maxRank})${maxed ? ' ★ MAX' : pts.available > 0 ? ' — Awaken (+1 ★)' : ''}`,
          sub: star.desc,
          onSelect: () => {
            const res = LandMake.allocateConstellationStar(state, star.id);
            if (res.ok) {
              audio.playResonance();
              showToast(`🌌 Awakened ${res.star.icon} ${res.star.name} Rank ${res.rank}/${res.star.maxRank}!`);
              renderHomeHub();
              renderTopStatus();
              autoSave();
              openConstellationModal('stars');
            } else {
              showToast(res.reason);
              openConstellationModal('stars');
            }
          },
        });
      }
      if (pts.treeSpent > 0) {
        choices.push({
          label: `🔄 Respec ${pts.treeSpent} Constellation Tree Points (Free)`,
          sub: 'Refund the 6 Constellation Stars to rebuild freely (permanent Starlight Exchanges & Astral Infusions are kept).',
          onSelect: () => {
            LandMake.respecConstellation(state);
            audio.playCard();
            showToast('🔄 Constellation Tree refunded! Re-weave your Stars freely.');
            renderHomeHub();
            renderTopStatus();
            autoSave();
            openConstellationModal('stars');
          },
        });
      }
    } else {
      choices.push({
        label: `🌌 View 6 Constellation Stars (${pts.treeSpent}/${pts.maxTreePoints}${pts.treeMaxed ? ' ★ MAX' : ''})`,
        sub: pts.treeMaxed
          ? 'All 6 core Constellation Stars are MAXED! Open to inspect or respec your Tree.'
          : 'Switch back to awaken the 6 core Constellation Stars.',
        onSelect: () => openConstellationModal('stars'),
      });
      for (const ex of Schemas.STARLIGHT_EXCHANGES || []) {
        const canAfford = pts.available >= (ex.cost || 1);
        let rankTag = '';
        if (ex.id === 'astral_might') rankTag = ` (Lv.${asc.might})`;
        else if (ex.id === 'astral_vitality') rankTag = ` (Lv.${asc.vitality})`;
        else if (ex.id === 'astral_fortune') rankTag = ` (Lv.${asc.fortune})`;
        choices.push({
          label: `${ex.icon} ${ex.name}${rankTag} — [${ex.cost} ★]${canAfford ? '' : ' (Need ★)'}`,
          sub: ex.desc,
          onSelect: () => {
            const res = LandMake.spendStarlightExchange(state, ex.id);
            if (res.ok) {
              audio.playResonance();
              showToast(`🌌 ${ex.icon} ${res.rewardText}! (${res.remaining} ★ left)`);
              renderHomeHub();
              renderTopStatus();
              autoSave();
              openConstellationModal('exchange');
            } else {
              showToast(res.reason);
              openConstellationModal('exchange');
            }
          },
        });
      }
    }

    showStoryModal({
      icon: activeTab === 'exchange' ? '✨' : '🌌',
      portraitSrc: 'assets/characters/hero_portrait.jpg',
      title: activeTab === 'exchange'
        ? `Starlight Exchange & Astral Infusions (${pts.available} ★ Available)`
        : `Hero Mana Constellation (${pts.available} ★ Available)`,
      speaker: `${state.hero.name} Lv.${state.hero.level || 1} — Earn 1 Starlight Point every Level!`,
      body: activeTab === 'exchange'
        ? 'Transmute overflow Starlight Points into infinite Astral Infusions or cross-system currencies & materials:'
        : 'Weave Starlight Points into 6 fairytale constellations, or open Starlight Exchange to spend overflow points across Fa’Diel:',
      rewardsHtml: walletHtml,
      choices,
      btnLabel: 'Done',
    });
  }

  function openChallengeSealsModal() {
    const sum = LandMake.summarizeChallengeSeals(state);
    const choices = Schemas.CHALLENGE_SEALS.map((s) => {
      const on = sum.active.includes(s.id);
      return {
        label: `${on ? '✓ [ACTIVE]' : '○ [OFF]'} ${s.icon} ${s.name}`,
        sub: s.desc,
        onSelect: () => {
          const res = LandMake.toggleChallengeSeal(state, s.id);
          if (res.ok) {
            audio.playSwap();
            showToast(`${res.seal.icon} ${res.seal.name} ${res.enabled ? 'ACTIVATED!' : 'disabled.'}`);
            renderHomeHub();
            renderTopStatus();
            autoSave();
            openChallengeSealsModal();
          }
        },
      };
    });
    showStoryModal({
      icon: '🔱',
      title: `Storybook Challenge Seals (${sum.count} Active)`,
      speaker: `Bonus: +${sum.goldBonusPct}% Gold & +${sum.xpBonusPct}% XP across all Lands!`,
      body: 'Toggle optional fairytale challenge seals to heighten danger and multiply your spoils:',
      choices,
      btnLabel: 'Done',
    });
  }

  el.btnChallengeSeals.onclick = () => openChallengeSealsModal();

  el.btnConstellation.onclick = () => openConstellationModal();

  el.btnRenameHero.onclick = () => {
    openNamePickerModal({
      icon: '✍',
      portraitSrc: 'assets/characters/hero_portrait.jpg',
      title: 'Sign Your Storybook Chronicle',
      currentName: state.hero.name,
      presets: ['Aurelia', 'Elazul', 'Randi', 'Primm', 'Larc', 'Serafina'],
      promptText: 'Sign your Storybook Chronicle with a custom Hero name:',
      onApply: (entered) => {
        const res = LandMake.renameHero(state, entered);
        if (res.ok) {
          audio.playCard();
          showToast(`✍ Chronicle signed as "${res.name}"!`);
          renderHomeHub();
          renderTopStatus();
          autoSave();
        } else {
          showToast(res.reason);
        }
      },
    });
  };

  el.btnWardrobe.onclick = () => {
    const outfit = LandMake.cycleHeroOutfit(state);
    audio.playSwap();
    showToast(`${outfit.icon} Dressed in ${outfit.name}!`);
    renderHomeHub();
  };

  const openHeroConceptSheet = () => {
    showStoryModal({
      icon: '🎨',
      title: `${state.hero.name} — 1990s JRPG Concept Sheet`,
      speaker: 'Front & Side Turnaround · Warm Ink & Watercolor',
      body: 'Click Wardrobe at Home to switch between 5 hand-painted traveler palettes in 2.5D combat!',
      rewardsHtml: '<img src="assets/characters/hero_concept_sheet.jpg" alt="Hero Concept Sheet" style="width:100%;border-radius:10px;border:2px solid #d9a441;" />',
      btnLabel: 'Close Concept Sheet',
    });
  };
  if (el.btnHeroPortrait) el.btnHeroPortrait.onclick = openHeroConceptSheet;
  else el.homeHeroPortrait.onclick = openHeroConceptSheet;

  // ==================== CHAMBER AUDIO MIXER STUDIO & SANCTUARY SOUNDSCAPES MODAL ====================
  let asActiveTab = 'mixer';
  let asSelectedTrackId = 'town';
  let asSelectedAmbienceId = 'town_hearth';

  function renderAudioStudioModal() {
    if (!el.audioStudioModal || !AudioStudio) return;
    const ostMode = (audio.getSoundtrackMode && audio.getSoundtrackMode()) || 'rearranged';
    const trackMeta = AudioStudio.TRACK_BY_ID[asSelectedTrackId] || AudioStudio.BGM_TRACKS[0];
    const ambMeta = AudioStudio.AMBIENCE_BY_ID[asSelectedAmbienceId] || AudioStudio.AMBIENCE_BEDS[0];
    const customSlots = AudioStudio.loadCustomSoundscapes();
    const savedCount = Object.values(customSlots).filter(Boolean).length;

    if (el.asSummary) {
      el.asSummary.innerHTML =
        `Now Mixing: <b>${trackMeta.icon} ${trackMeta.name}</b> + <b>${ambMeta.icon} ${ambMeta.name}</b> · ` +
        `Synth: <b>${ostMode === 'original' ? '🕹 1999 PS1 Original' : '🎼 Rearranged Orchestra'}</b>`;
    }

    if (el.asTabs) {
      const tabs = [
        { id: 'mixer', label: '🎼 Mixer Deck (15×10)' },
        { id: 'presets', label: '🌟 4 Curated Presets' },
        { id: 'saved', label: `💾 3 Saved Soundscapes (${savedCount}/3)` },
      ];
      el.asTabs.innerHTML = tabs.map((t) =>
        `<button class="btn${asActiveTab === t.id ? ' btn-primary' : ''}" data-as-tab="${t.id}" style="font-size:0.78rem;padding:5px 10px;">${t.label}</button>`
      ).join('');
      el.asTabs.querySelectorAll('[data-as-tab]').forEach((btn) => {
        btn.onclick = () => {
          asActiveTab = btn.dataset.asTab;
          renderAudioStudioModal();
        };
      });
    }

    if (!el.asBody) return;

    if (asActiveTab === 'mixer') {
      const trackBtns = AudioStudio.BGM_TRACKS.map((tr) =>
        `<button class="btn${tr.id === asSelectedTrackId ? ' btn-primary' : ''}" data-as-track="${tr.id}" style="font-size:0.73rem;padding:4px 8px;">${tr.icon} ${tr.name}</button>`
      ).join('');
      const ambBtns = AudioStudio.AMBIENCE_BEDS.map((ab) =>
        `<button class="btn${ab.id === asSelectedAmbienceId ? ' btn-primary' : ''}" data-as-amb="${ab.id}" style="font-size:0.73rem;padding:4px 8px;">${ab.icon} ${ab.name}</button>`
      ).join('');

      el.asBody.innerHTML = `
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;padding:8px 10px;border-radius:9px;border:1.5px solid #cfae70;background:#fff9e8;margin-bottom:10px;font-size:0.78rem;">
          <button id="btn-as-ost-toggle" class="btn btn-primary" style="font-size:0.77rem;padding:4px 11px;">${ostMode === 'original' ? '🕹 OST: Original (1999 Synth)' : '🎼 OST: Rearranged (Orchestra)'}</button>
          <label>🎵 Music <input id="as-vol-music" type="range" min="0" max="1" step="0.05" value="${audio.musicVolume}" /></label>
          <label>⚔ SFX <input id="as-vol-sfx" type="range" min="0" max="1" step="0.05" value="${audio.sfxVolume}" /></label>
        </div>
        <div class="muted" style="font-size:0.74rem;margin-bottom:4px;"><b>1. Chamber Orchestra BGM Track (15 Tracks):</b></div>
        <div style="display:flex;flex-wrap:wrap;gap:5px;margin-bottom:10px;">${trackBtns}</div>
        <div class="muted" style="font-size:0.74rem;margin-bottom:4px;"><b>2. Layered Biome Ambience Bed (10 Procedural Beds + Pure Music):</b></div>
        <div style="display:flex;flex-wrap:wrap;gap:5px;">${ambBtns}</div>
      `;

      const ostBtn = document.getElementById('btn-as-ost-toggle');
      if (ostBtn) {
        ostBtn.onclick = () => {
          const mode = audio.toggleSoundtrackMode();
          syncAudioButtonsAndSliders();
          showToast(mode === 'original' ? '🕹 OST: 1999 Original Synth (same measure!)' : '🎼 OST: Rearranged Chamber Orchestra (same measure!)');
          renderAudioStudioModal();
        };
      }
      const vm = document.getElementById('as-vol-music');
      if (vm) vm.oninput = () => { audio.setMusicVolume(vm.value); syncAudioButtonsAndSliders(); };
      const vs = document.getElementById('as-vol-sfx');
      if (vs) vs.oninput = () => { audio.setSfxVolume(vs.value); syncAudioButtonsAndSliders(); };

      el.asBody.querySelectorAll('[data-as-track]').forEach((btn) => {
        btn.onclick = () => {
          asSelectedTrackId = btn.dataset.asTrack;
          AudioStudio.applySoundscapeToAudio(audio, {
            trackId: asSelectedTrackId,
            ambienceId: asSelectedAmbienceId,
            ostMode: (audio.getSoundtrackMode && audio.getSoundtrackMode()) || 'rearranged',
          });
          if (el.muteBtn) el.muteBtn.textContent = '🔊 Audio: ON';
          syncAudioButtonsAndSliders();
          renderAudioStudioModal();
        };
      });
      el.asBody.querySelectorAll('[data-as-amb]').forEach((btn) => {
        btn.onclick = () => {
          asSelectedAmbienceId = btn.dataset.asAmb;
          AudioStudio.applySoundscapeToAudio(audio, {
            trackId: asSelectedTrackId,
            ambienceId: asSelectedAmbienceId,
            ostMode: (audio.getSoundtrackMode && audio.getSoundtrackMode()) || 'rearranged',
          });
          syncAudioButtonsAndSliders();
          renderAudioStudioModal();
        };
      });
    } else if (asActiveTab === 'presets') {
      el.asBody.innerHTML = `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:8px;">` +
        AudioStudio.CURATED_PRESETS.map((p) => {
          const tr = AudioStudio.TRACK_BY_ID[p.trackId];
          const ab = AudioStudio.AMBIENCE_BY_ID[p.ambienceId];
          return `<div style="padding:10px 12px;border-radius:10px;border:1.5px solid #d5bd8a;background:#fffdf7;font-size:0.78rem;">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:4px;">
              <b>${p.icon} ${p.name}</b>
              <button class="btn btn-primary" data-as-preset="${p.id}" style="font-size:0.72rem;padding:4px 9px;">▶ Play Mix</button>
            </div>
            <div class="muted" style="font-size:0.72rem;margin-bottom:4px;">${p.desc}</div>
            <div style="font-size:0.7rem;color:#5b432c;">${tr ? `${tr.icon} ${tr.name}` : p.trackId} + ${ab ? `${ab.icon} ${ab.name}` : p.ambienceId} · ${p.ostMode === 'original' ? '🕹 1999' : '🎼 Orch'}</div>
          </div>`;
        }).join('') + `</div>`;

      el.asBody.querySelectorAll('[data-as-preset]').forEach((btn) => {
        btn.onclick = () => {
          const p = AudioStudio.PRESET_BY_ID[btn.dataset.asPreset];
          if (!p) return;
          asSelectedTrackId = p.trackId;
          asSelectedAmbienceId = p.ambienceId;
          AudioStudio.applySoundscapeToAudio(audio, p);
          if (el.muteBtn) el.muteBtn.textContent = '🔊 Audio: ON';
          syncAudioButtonsAndSliders();
          showToast(`🎵 Playing Soundscape: ${p.icon} ${p.name}!`);
          renderAudioStudioModal();
        };
      });
    } else {
      el.asBody.innerHTML = `<div style="display:flex;flex-direction:column;gap:8px;">` +
        AudioStudio.SLOT_IDS.map((sid, idx) => {
          const entry = customSlots[sid];
          if (!entry) {
            return `<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:9px 11px;border-radius:9px;border:1.5px dashed #cfae70;background:#fffdf7;font-size:0.78rem;flex-wrap:wrap;">
              <div><b>💾 Custom Soundscape #${idx + 1}</b> <span class="muted">(Empty)</span></div>
              <button class="btn btn-primary" data-as-save="${sid}" style="font-size:0.73rem;padding:4px 10px;">💾 Save Current Mix Here</button>
            </div>`;
          }
          const tr = AudioStudio.TRACK_BY_ID[entry.trackId];
          const ab = AudioStudio.AMBIENCE_BY_ID[entry.ambienceId];
          return `<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:9px 11px;border-radius:9px;border:1.5px solid #d99b38;background:#fff9e6;font-size:0.78rem;flex-wrap:wrap;">
            <div>
              <b>${entry.name}</b>
              <div class="muted" style="font-size:0.71rem;">${tr ? `${tr.icon} ${tr.name}` : entry.trackId} + ${ab ? `${ab.icon} ${ab.name}` : entry.ambienceId} · ${entry.ostMode === 'original' ? '🕹 1999 Original' : '🎼 Rearranged'}</div>
            </div>
            <div style="display:flex;gap:5px;flex-wrap:wrap;">
              <button class="btn btn-primary" data-as-load="${sid}" style="font-size:0.72rem;padding:4px 9px;">▶ Play</button>
              <button class="btn" data-as-save="${sid}" style="font-size:0.72rem;padding:4px 8px;">💾 Overwrite</button>
              <button class="btn" data-as-clear="${sid}" style="font-size:0.72rem;padding:4px 8px;">🗑 Clear</button>
            </div>
          </div>`;
        }).join('') + `</div>`;

      el.asBody.querySelectorAll('[data-as-save]').forEach((btn) => {
        btn.onclick = () => {
          const res = AudioStudio.saveCustomSoundscape(btn.dataset.asSave, {
            trackId: asSelectedTrackId,
            ambienceId: asSelectedAmbienceId,
            ostMode: (audio.getSoundtrackMode && audio.getSoundtrackMode()) || 'rearranged',
          });
          if (res.ok) {
            showToast(`💾 Saved Custom Soundscape "${res.soundscape.name}"!`);
            renderAudioStudioModal();
          }
        };
      });
      el.asBody.querySelectorAll('[data-as-load]').forEach((btn) => {
        btn.onclick = () => {
          const entry = customSlots[btn.dataset.asLoad];
          if (!entry) return;
          asSelectedTrackId = entry.trackId;
          asSelectedAmbienceId = entry.ambienceId;
          AudioStudio.applySoundscapeToAudio(audio, entry);
          if (el.muteBtn) el.muteBtn.textContent = '🔊 Audio: ON';
          syncAudioButtonsAndSliders();
          showToast(`🎵 Loaded Soundscape: ${entry.name}!`);
          renderAudioStudioModal();
        };
      });
      el.asBody.querySelectorAll('[data-as-clear]').forEach((btn) => {
        btn.onclick = () => {
          AudioStudio.clearCustomSoundscape(btn.dataset.asClear);
          showToast('🗑 Cleared Custom Soundscape slot.');
          renderAudioStudioModal();
        };
      });
    }

    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  function openAudioStudioModal(tab) {
    if (!el.audioStudioModal || !AudioStudio) return;
    if (tab) asActiveTab = tab;
    if (audio.bgmMode && AudioStudio.TRACK_BY_ID[audio.bgmMode]) asSelectedTrackId = audio.bgmMode;
    if (audio.ambienceId && AudioStudio.AMBIENCE_BY_ID[audio.ambienceId]) asSelectedAmbienceId = audio.ambienceId;
    if (el.pauseSettingsModal && !el.pauseSettingsModal.classList.contains('hidden')) {
      el.pauseSettingsModal.classList.add('hidden');
    }
    renderAudioStudioModal();
    el.audioStudioModal.classList.remove('hidden');
    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  function closeAudioStudioModal() {
    if (!el.audioStudioModal || el.audioStudioModal.classList.contains('hidden')) return;
    el.audioStudioModal.classList.add('hidden');
    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  if (el.btnAsClose) el.btnAsClose.onclick = () => closeAudioStudioModal();
  if (el.btnJukebox) el.btnJukebox.onclick = () => openAudioStudioModal('mixer');

  // ==================== 6x6 WORLD MAP BLUEPRINTS & CURATED LAYOUTS MODAL ====================
  let bpActiveTab = 'curated';
  let bpImportDraft = '';
  let bpImportPreview = null;

  function renderMapBlueprintsModal() {
    if (!el.mapBlueprintsModal || !MapBlueprints) return;
    const owned = MapBlueprints.getOwnedArtifactSet(state);
    const placedCount = Object.keys(state.placedArtifacts || {}).length;

    if (el.bpSummary) {
      el.bpSummary.innerHTML =
        `Owned Artifacts: <b>${owned.size}/36</b> · Placed on 6×6 Map: <b>${placedCount}</b> · ` +
        `Active World Resonances: <b>${(state.activeResonances || []).length}/${(Schemas.WORLD_RESONANCES || []).length}</b> · Free Safe Rearrange (preserves Cleared Lands!)`;
    }

    if (el.bpTabs) {
      const tabs = [
        { id: 'curated', label: '✨ 3 Curated Master Layouts' },
        { id: 'code', label: '📋 Export / Import Code (FDMP1)' },
      ];
      el.bpTabs.innerHTML = tabs.map((t) =>
        `<button class="btn${bpActiveTab === t.id ? ' btn-primary' : ''}" data-bp-tab="${t.id}" style="font-size:0.78rem;padding:5px 10px;">${t.label}</button>`
      ).join('');
      el.bpTabs.querySelectorAll('[data-bp-tab]').forEach((btn) => {
        btn.onclick = () => {
          bpActiveTab = btn.dataset.bpTab;
          renderMapBlueprintsModal();
        };
      });
    }

    if (!el.bpBody) return;

    if (bpActiveTab === 'curated') {
      const cards = MapBlueprints.CURATED_LAYOUTS.map((lay) => {
        const pv = MapBlueprints.previewBlueprint(state, lay.entries, Schemas);
        const svg = MapBlueprints.buildBlueprintPreviewSvg(lay.entries, pv.ownedSet, Schemas);
        const resNames = pv.resonances.length > 0
          ? pv.resonances.map((r) => `${r.icon} ${r.name}`).join(' · ')
          : 'Collect more partner Artifacts to awaken Resonances!';
        return `<div style="display:flex;gap:12px;align-items:center;padding:10px 12px;border-radius:10px;border:1.5px solid ${lay.color};background:#fffdf7;margin-bottom:9px;flex-wrap:wrap;">
          <div style="flex-shrink:0;">${svg}</div>
          <div style="flex:1;min-width:220px;font-size:0.78rem;">
            <div style="font-size:0.92rem;font-weight:bold;margin-bottom:3px;">${lay.icon} ${lay.name}</div>
            <div class="muted" style="font-size:0.73rem;margin-bottom:5px;">${lay.desc}</div>
            <div style="margin-bottom:4px;">Owned Lands Ready: <b>${pv.ownedCount}/${pv.totalEntries}</b> · Resonances Awakened: <b>${pv.resonances.length}</b></div>
            <div style="font-size:0.71rem;color:#4f7a53;margin-bottom:8px;">${resNames}</div>
            <button class="btn btn-primary" data-bp-apply-layout="${lay.id}" ${pv.ownedCount === 0 ? 'disabled' : ''} style="font-size:0.74rem;padding:5px 11px;">✨ Apply Owned Lands (${pv.ownedCount})</button>
          </div>
        </div>`;
      }).join('');
      el.bpBody.innerHTML = cards;
      el.bpBody.querySelectorAll('[data-bp-apply-layout]').forEach((btn) => {
        btn.onclick = () => {
          const lay = MapBlueprints.LAYOUT_BY_ID[btn.dataset.bpApplyLayout];
          if (!lay) return;
          const res = LandMake.applyMapBlueprintEntries(state, lay.entries);
          if (res.ok) {
            if (res.newlyAwakened.length > 0 && audio.playResonance) audio.playResonance();
            else if (audio.playArtifactPlace) audio.playArtifactPlace();
            autoSave();
            renderOverworld();
            renderTopStatus();
            showToast(`${lay.icon} Applied "${lay.name}": placed ${res.appliedCount} owned Lands (${res.activeResonancesCount} active Resonances)!`);
            renderMapBlueprintsModal();
          } else showToast(res.reason);
        };
      });
    } else {
      const exp = LandMake.exportMapBlueprint(state, (state.hero && state.hero.name) ? `${state.hero.name}'s Fa'Diel` : 'Fa\'Diel Map');
      const curSvg = MapBlueprints.buildBlueprintPreviewSvg(exp.entries, owned, Schemas);
      let previewBlock = '';
      if (bpImportPreview) {
        if (!bpImportPreview.ok) {
          previewBlock = `<div style="padding:7px 9px;border-radius:8px;border:1px solid #c92a2a;background:#fff5f5;color:#c92a2a;font-size:0.75rem;margin-top:8px;">✕ ${bpImportPreview.reason}</div>`;
        } else {
          const pv = MapBlueprints.previewBlueprint(state, bpImportPreview.entries, Schemas);
          const pSvg = MapBlueprints.buildBlueprintPreviewSvg(bpImportPreview.entries, pv.ownedSet, Schemas);
          previewBlock = `<div style="display:flex;gap:12px;align-items:center;padding:9px 11px;border-radius:9px;border:1.5px solid #2f9e44;background:#ebfbee;margin-top:8px;flex-wrap:wrap;">
            <div>${pSvg}</div>
            <div style="flex:1;min-width:200px;font-size:0.76rem;">
              <b>📜 Preview: ${bpImportPreview.name}</b>
              <div style="margin:3px 0;">Owned Lands Ready: <b>${pv.ownedCount}/${pv.totalEntries}</b> · Resonances: <b>${pv.resonances.length}</b></div>
              <button id="btn-bp-apply-import" class="btn btn-primary" ${pv.ownedCount === 0 ? 'disabled' : ''} style="font-size:0.74rem;padding:4px 10px;">✨ Apply Imported Blueprint</button>
            </div>
          </div>`;
        }
      }
      el.bpBody.innerHTML = `
        <div style="display:flex;gap:12px;align-items:center;padding:9px 11px;border-radius:10px;border:1.5px solid #d5bd8a;background:#fffdf7;margin-bottom:10px;flex-wrap:wrap;">
          <div>${curSvg}</div>
          <div style="flex:1;min-width:220px;font-size:0.77rem;">
            <b>📤 Export Current 6×6 Map Blueprint (${exp.count} Lands)</b>
            <textarea id="bp-export-code" readonly rows="2" style="width:100%;margin:5px 0;padding:6px;border-radius:7px;border:1px solid #cfae70;font-family:monospace;font-size:0.72rem;box-sizing:border-box;">${exp.code}</textarea>
            <button id="btn-bp-copy-code" class="btn btn-primary" style="font-size:0.73rem;padding:4px 10px;">📋 Copy FDMP1 Blueprint Code</button>
          </div>
        </div>
        <div style="padding:9px 11px;border-radius:10px;border:1.5px solid #cfae70;background:#fffaf0;font-size:0.77rem;">
          <b>📥 Import &amp; Preview a Shared Blueprint Code</b>
          <textarea id="bp-import-input" rows="2" placeholder="Paste FDMP1:... blueprint code here" style="width:100%;margin:5px 0;padding:6px;border-radius:7px;border:1px solid #cfae70;font-family:monospace;font-size:0.72rem;box-sizing:border-box;">${bpImportDraft}</textarea>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button id="btn-bp-preview-import" class="btn" style="font-size:0.73rem;padding:4px 10px;">🔍 Preview Blueprint</button>
          </div>
          ${previewBlock}
        </div>
      `;
      const copyBtn = document.getElementById('btn-bp-copy-code');
      if (copyBtn) {
        copyBtn.onclick = () => {
          if (navigator && navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(exp.code).then(() => showToast('📋 Copied 6×6 Blueprint Code (FDMP1)!')).catch(() => showToast('📋 Blueprint Code ready to copy!'));
          } else showToast('📋 Blueprint Code ready!');
        };
      }
      const inp = document.getElementById('bp-import-input');
      const prevBtn = document.getElementById('btn-bp-preview-import');
      if (prevBtn) {
        prevBtn.onclick = () => {
          bpImportDraft = inp ? inp.value.trim() : '';
          bpImportPreview = MapBlueprints.parseBlueprintCode(bpImportDraft, Schemas);
          renderMapBlueprintsModal();
        };
      }
      const applyImp = document.getElementById('btn-bp-apply-import');
      if (applyImp && bpImportPreview && bpImportPreview.ok) {
        applyImp.onclick = () => {
          const res = LandMake.applyMapBlueprintCode(state, bpImportDraft);
          if (res.ok) {
            if (res.newlyAwakened.length > 0 && audio.playResonance) audio.playResonance();
            else if (audio.playArtifactPlace) audio.playArtifactPlace();
            autoSave();
            renderOverworld();
            renderTopStatus();
            showToast(`🗺 Applied Imported Blueprint "${res.name}" (${res.appliedCount} owned Lands)!`);
            renderMapBlueprintsModal();
          } else showToast(res.reason);
        };
      }
    }

    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  function openMapBlueprintsModal(tab) {
    if (!el.mapBlueprintsModal || !MapBlueprints) return;
    if (tab) bpActiveTab = tab;
    if (el.pauseSettingsModal && !el.pauseSettingsModal.classList.contains('hidden')) {
      el.pauseSettingsModal.classList.add('hidden');
    }
    renderMapBlueprintsModal();
    el.mapBlueprintsModal.classList.remove('hidden');
    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  function closeMapBlueprintsModal() {
    if (!el.mapBlueprintsModal || el.mapBlueprintsModal.classList.contains('hidden')) return;
    el.mapBlueprintsModal.classList.add('hidden');
    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  if (el.btnBpClose) el.btnBpClose.onclick = () => closeMapBlueprintsModal();

  // ---- 2.5D Combat Mastery & Combo Trials Modal + Live Dojo Launcher ----
  function restoreTrialTempWeapon() {
    if (trialSavedWeaponClassId && state && state.hero && state.hero.weapon) {
      const prevClass = trialSavedWeaponClassId;
      trialSavedWeaponClassId = null;
      if (state.hero.weapon.classId !== prevClass) {
        LandMake.switchWeaponClass(state, prevClass);
      }
    }
  }

  function launchComboTrial(trialId) {
    if (!ComboTrials) return;
    const trial = ComboTrials.getTrialById(trialId);
    if (!trial) {
      showToast('Unknown Combo Trial.');
      return;
    }
    closeComboTrialsModal();
    restoreTrialTempWeapon();
    if (trial.weaponClassId && state && state.hero && state.hero.weapon && state.hero.weapon.classId !== trial.weaponClassId) {
      trialSavedWeaponClassId = state.hero.weapon.classId;
      LandMake.switchWeaponClass(state, trial.weaponClassId);
    }
    audio.playSwap();
    activeEncounterArtifactId = 'home_sparring_dojo';
    activeCombat = new Combat25D({
      encounterId: 'home_sparring_dojo',
      tileModifiers: { enemyHpMult: 1.0, enemyAtkMult: 1.0, lootBonusPct: 0, totalMana: 4, dominantElement: 'light' },
      heroStats: LandMake.getEffectiveHeroStats(state),
      hero: state.hero,
      corral: state.corral,
      golem: state.golem,
      storyGuest: LandMake.getStoryGuestProfile(state),
      orchard: state.orchard,
      alchemySatchel: state.alchemySatchel,
      spellGrimoire: state.spellGrimoire,
      bossSouls: state.bossSouls,
      bondParlor: state.bondParlor,
      geoAcademy: state.geoAcademy,
      niccoloBazaar: state.niccoloBazaar,
      spiritCoins: Math.max(2, state.spiritCoins || 0),
      coopEnabled: state.coopEnabled,
      feelSettings: state.feelSettings,
      comboTrialId: trial.id,
      onComboTrialComplete: (ev) => {
        const res = LandMake.completeComboTrial(state, ev.trialId, ev.elapsedSec);
        if (!res || !res.ok) return;
        autoSave();
        renderTopStatus();
        const rParts = [];
        if (res.isFirstClear && res.rewards) {
          if (res.rewards.gold > 0) rParts.push(`+${res.rewards.gold}g`);
          if (res.rewards.spiritCoins > 0) rParts.push(`+${res.rewards.spiritCoins} 🪙 Spirit Coin`);
          if (res.rewards.masteryXp > 0) rParts.push(`+${res.rewards.masteryXp} Mastery XP`);
        }
        const rewardSummary = res.isFirstClear
          ? `🎁 First-Clear Bounty: ${rParts.join(' · ') || 'Mastery Recorded!'}`
          : (res.isNewBest ? `⚡ New Personal Best: ${res.bestTime.toFixed(1)}s!` : `★ Cleared in ${res.clearTime.toFixed(1)}s (PB ${res.bestTime.toFixed(1)}s)`);
        const nextTrial = res.nextTrialId ? ComboTrials.getTrialById(res.nextTrialId) : null;
        showToast(`🎯 ${res.trial.title} CLEARED (${res.clearTime.toFixed(1)}s)!`);
        const choices = [];
        if (nextTrial && nextTrial.id !== res.trial.id) {
          choices.push({
            label: `⏭ Next Trial: ${nextTrial.icon} ${nextTrial.title}`,
            sub: nextTrial.summary,
            onSelect: () => launchComboTrial(nextTrial.id),
          });
        }
        choices.push({
          label: '🔄 Replay This Trial (Beat Your Best Time)',
          sub: `Current PB: ${res.bestTime.toFixed(1)}s`,
          onSelect: () => launchComboTrial(res.trial.id),
        });
        choices.push({
          label: '🎯 Back to Combo Trials Hub',
          sub: `${res.bonuses.cleared}/${res.bonuses.total} Trials Cleared · ${res.bonuses.icon} ${res.bonuses.title}`,
          onSelect: () => {
            switchScreen('home');
            openComboTrialsModal(activeComboTrialsTab);
          },
        });
        choices.push({
          label: '🏡 Return to Home Treehouse',
          sub: 'Keep practicing or continue your Fa\'Diel adventure.',
          onSelect: () => switchScreen('home'),
        });
        showStoryModal({
          icon: res.trial.icon || '🎯',
          portraitSrc: 'assets/characters/hero_portrait.jpg',
          title: `🎯 Trial Complete: ${res.trial.title}`,
          speaker: `${res.bonuses.icon} ${res.bonuses.title} (${res.bonuses.cleared}/${res.bonuses.total} Mastered)`,
          body: `${res.trial.summary}\n\nClear Time: ${res.clearTime.toFixed(1)}s${res.isNewBest ? ' ★ NEW BEST!' : ` (PB ${res.bestTime.toFixed(1)}s)`}\nSensei Rank Bonus: +${res.bonuses.atkBonus} Hero ATK · +${Math.round((res.bonuses.stMultBonus || 0) * 100)}% ST Gain.`,
          rewardsText: rewardSummary,
          choices,
          primaryLabel: 'Continue Practicing in Dojo',
        });
      },
      onRumble: (d, s, w) => gamepadUI && gamepadUI.rumble(d, s, w),
      audio,
    });
    if (!renderer) renderer = new WatercolorRenderer(el.canvas);
    keysDown.clear();
    switchScreen('combat');
    showToast(`🎯 ${trial.icon} ${trial.title} — ${trial.tip}`);
  }

  function renderComboTrialsModal() {
    if (!el.comboTrialsModal || !ComboTrials) return;
    const sum = ComboTrials.summarizeComboTrials(state);
    const b = sum.bonuses;
    const ct = ComboTrials.ensureComboTrialsState(state);

    if (el.ctSummary) {
      el.ctSummary.textContent =
        `${b.icon} ${b.title} · ${sum.cleared}/${sum.total} Trials Cleared (${sum.pct}%) · Permanent Bonus: +${b.atkBonus} ATK, +${Math.round((b.stMultBonus || 0) * 100)}% ST Gain`;
    }

    if (el.ctMilestones) {
      const mCards = ComboTrials.SENSEI_MILESTONES.map((m) => {
        const unlocked = sum.cleared >= m.count;
        return `<div style="flex:1;min-width:190px;padding:7px 10px;border-radius:9px;border:1.5px solid ${unlocked ? '#40a86b' : '#cbb289'};background:${unlocked ? '#edf9f0' : '#fffdf6'};font-size:0.75rem;">` +
          `<div style="font-weight:bold;color:${unlocked ? '#1e6e42' : '#5c4430'};">${m.icon} ${m.title} (${m.count}/12) ${unlocked ? '✓' : ''}</div>` +
          `<div class="muted" style="font-size:0.72rem;">${m.rewardText}</div>` +
        `</div>`;
      }).join('');
      el.ctMilestones.innerHTML = `<div style="display:flex;gap:8px;flex-wrap:wrap;">${mCards}</div>`;
    }

    if (el.ctTabs) {
      const tabDefs = [
        { id: 'all', icon: '✦', label: `All Trials (${sum.cleared}/${sum.total})` },
        { id: 'core', icon: '⚡', label: `Core Mechanics (${sum.byTrack.core.cleared}/${sum.byTrack.core.total})` },
        { id: 'weapon', icon: '⚔', label: `6-Weapon Mastery (${sum.byTrack.weapon.cleared}/${sum.byTrack.weapon.total})` },
      ];
      el.ctTabs.innerHTML = tabDefs.map((t) =>
        `<button class="btn ${activeComboTrialsTab === t.id ? 'btn-primary' : ''}" data-ct-tab="${t.id}" style="padding:5px 11px;font-size:0.78rem;">${t.icon} ${t.label}</button>`
      ).join('');
      el.ctTabs.querySelectorAll('[data-ct-tab]').forEach((btn) => {
        btn.onclick = () => {
          activeComboTrialsTab = btn.getAttribute('data-ct-tab') || 'all';
          renderComboTrialsModal();
        };
      });
    }

    if (el.ctBody) {
      const trials = ComboTrials.getTrialsByTrack(activeComboTrialsTab);
      el.ctBody.innerHTML = `<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(365px,1fr));gap:9px;">` +
        trials.map((t) => {
          const cleared = Boolean(ct.completed[t.id]);
          const best = typeof ct.bestTimes[t.id] === 'number' ? `${ct.bestTimes[t.id].toFixed(1)}s` : '—';
          const stars = '★'.repeat(t.difficulty) + '☆'.repeat(Math.max(0, 3 - t.difficulty));
          const stepsHtml = t.steps.map((s) =>
            `<div style="font-size:0.73rem;color:${cleared ? '#206a41' : '#4a3525'};">${cleared ? '☑' : '☐'} ${s.label}</div>`
          ).join('');
          const wpnTag = t.weaponClassId
            ? `<span style="padding:1px 6px;border-radius:6px;background:#efe2c7;font-size:0.68rem;font-weight:bold;">Auto-Equips ${t.weaponClassId.toUpperCase()}</span>`
            : `<span style="padding:1px 6px;border-radius:6px;background:#e6f2fa;font-size:0.68rem;font-weight:bold;">${t.sparringMode === 'striker' ? '🥋 Dojo Striker' : t.sparringMode === 'reaction' ? '⚡ Primed Dummy' : '🪵 Sir Strawsworth'}</span>`;
          const rewardStr = `+${t.rewards.gold}g${t.rewards.spiritCoins ? ` · +${t.rewards.spiritCoins} 🪙` : ''} · +${t.rewards.masteryXp} XP`;
          return `<div style="padding:10px 12px;border-radius:10px;border:2px solid ${cleared ? '#44a86e' : '#c9ae82'};background:${cleared ? '#f2fbf4' : '#fffdf7'};display:flex;flex-direction:column;gap:6px;">` +
            `<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">` +
              `<div style="font-weight:bold;font-size:0.9rem;">${t.icon} ${t.order}. ${t.title} ${cleared ? '<span style="color:#1e7a46;">★ CLEAR</span>' : ''}</div>` +
              `<div style="font-size:0.72rem;color:#8c632b;font-weight:bold;">${stars}</div>` +
            `</div>` +
            `<div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">${wpnTag}<span class="muted" style="font-size:0.7rem;">PB: <b>${best}</b> · First-Clear: ${rewardStr}</span></div>` +
            `<div class="muted" style="font-size:0.74rem;">${t.summary}</div>` +
            `<div style="padding:6px 8px;border-radius:7px;background:rgba(130,96,52,0.08);display:flex;flex-direction:column;gap:2px;">${stepsHtml}</div>` +
            `<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-top:auto;">` +
              `<span class="muted" style="font-size:0.69rem;font-style:italic;">💡 ${t.tip}</span>` +
              `<button class="btn ${cleared ? '' : 'btn-primary'}" data-ct-launch="${t.id}" style="padding:5px 12px;font-size:0.78rem;white-space:nowrap;">${cleared ? '🔄 Replay' : '▶ Launch Trial'}</button>` +
            `</div>` +
          `</div>`;
        }).join('') +
      `</div>`;

      el.ctBody.querySelectorAll('[data-ct-launch]').forEach((btn) => {
        btn.onclick = () => launchComboTrial(btn.getAttribute('data-ct-launch'));
      });
    }
    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  function openComboTrialsModal(tab) {
    if (!el.comboTrialsModal || !ComboTrials) return;
    if (tab) activeComboTrialsTab = tab;
    audio.playSwap();
    renderComboTrialsModal();
    el.comboTrialsModal.classList.remove('hidden');
    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  function closeComboTrialsModal() {
    if (!el.comboTrialsModal || el.comboTrialsModal.classList.contains('hidden')) return;
    el.comboTrialsModal.classList.add('hidden');
    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  if (el.btnComboTrials) el.btnComboTrials.onclick = () => openComboTrialsModal('all');
  if (el.btnCtClose) el.btnCtClose.onclick = () => closeComboTrialsModal();

  // ---- Secret of Mana Action-Grid & Companion AI Tactics Modal ----
  function renderCompanionTacticsModal() {
    if (!el.companionTacticsModal || !CompanionTactics) return;
    const sum = LandMake.summarizeCompanionTactics(state);
    const t = sum.tactics;
    const p = sum.profile;
    const fmtSign = (n) => (n > 0 ? `+${n}` : `${n}`);

    if (el.tacSummary) {
      el.tacSummary.textContent =
        `${p.quadrant.icon} ${p.quadrant.label} · Grid (${fmtSign(t.aggression)}, ${fmtSign(t.approach)}) · ` +
        `Ally DMG ${Math.round(p.dmgMult * 100)}% · Attack CD ${Math.round(p.attackCdMult * 100)}% · ` +
        `Speed ${Math.round(p.moveSpeedMult * 100)}% · Magnet +${p.magnetBonus}px · ` +
        `${t.activeGambits.length}/${sum.maxGambits} Gambits Armed`;
    }

    if (el.tacPresets) {
      el.tacPresets.innerHTML = CompanionTactics.PRESETS.map((pr) => {
        const isSel = t.activePresetId === pr.id;
        return `<button class="btn ${isSel ? 'btn-primary' : ''}" data-tac-preset="${pr.id}" title="${pr.desc}" style="padding:5px 11px;font-size:0.78rem;">${pr.icon} ${pr.name}</button>`;
      }).join('');
      el.tacPresets.querySelectorAll('[data-tac-preset]').forEach((btn) => {
        btn.onclick = () => {
          const res = LandMake.applyCompanionTacticalPreset(state, btn.getAttribute('data-tac-preset'));
          if (res.ok) {
            audio.playCard();
            autoSave();
            showToast(`🧭 Tactical Preset Applied: ${res.preset.icon} ${res.preset.name}`);
            renderCompanionTacticsModal();
          }
        };
      });
    }

    if (el.tacBody) {
      const svgHtml = CompanionTactics.buildActionGridSvg(t.aggression, t.approach);
      const armedRows = t.activeGambits.length > 0
        ? t.activeGambits.map((gid, idx) => {
            const g = CompanionTactics.GAMBIT_BY_ID[gid];
            return `<div style="display:flex;align-items:center;justify-content:space-between;gap:6px;padding:6px 9px;border-radius:8px;border:1.5px solid ${g.color};background:#fffdf6;">` +
              `<div style="font-size:0.78rem;"><b>#${idx + 1} ${g.icon} ${g.name}</b> <span class="muted">(${g.trigger})</span></div>` +
              `<div style="display:flex;gap:4px;">` +
                `<button class="btn" data-gambit-up="${gid}" ${idx === 0 ? 'disabled' : ''} style="padding:2px 7px;font-size:0.7rem;">▲</button>` +
                `<button class="btn" data-gambit-down="${gid}" ${idx === t.activeGambits.length - 1 ? 'disabled' : ''} style="padding:2px 7px;font-size:0.7rem;">▼</button>` +
                `<button class="btn" data-gambit-toggle="${gid}" style="padding:2px 7px;font-size:0.7rem;">✕</button>` +
              `</div>` +
            `</div>`;
          }).join('')
        : `<div class="muted" style="font-size:0.76rem;padding:8px;border-radius:8px;border:1.5px dashed #cbb289;">No Gambits armed yet — select up to ${sum.maxGambits} priority rules below or pick a Mana Preset above!</div>`;

      const catalogCards = CompanionTactics.GAMBITS.map((g) => {
        const armedIdx = t.activeGambits.indexOf(g.id);
        const isArmed = armedIdx >= 0;
        const full = !isArmed && t.activeGambits.length >= sum.maxGambits;
        return `<div style="padding:8px 10px;border-radius:9px;border:2px solid ${isArmed ? g.color : '#cbb289'};background:${isArmed ? '#f4fbf5' : '#fffdf7'};display:flex;flex-direction:column;gap:4px;">` +
          `<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">` +
            `<b style="font-size:0.82rem;">${g.icon} ${g.name}</b>` +
            `<span style="font-size:0.68rem;padding:1px 6px;border-radius:6px;background:rgba(130,96,52,0.12);font-weight:bold;">${isArmed ? `PRIORITY #${armedIdx + 1}` : g.trigger}</span>` +
          `</div>` +
          `<div class="muted" style="font-size:0.73rem;">${g.effect}</div>` +
          `<div style="margin-top:auto;display:flex;justify-content:flex-end;">` +
            `<button class="btn ${isArmed ? '' : 'btn-primary'}" data-gambit-toggle="${g.id}" ${full ? 'disabled' : ''} style="padding:4px 10px;font-size:0.74rem;">${isArmed ? '✕ Disarm' : full ? 'Slots Full (3/3)' : '+ Arm Gambit'}</button>` +
          `</div>` +
        `</div>`;
      }).join('');

      el.tacBody.innerHTML =
        `<div style="display:flex;gap:14px;flex-wrap:wrap;align-items:flex-start;margin-bottom:12px;">` +
          `<div style="display:flex;flex-direction:column;align-items:center;gap:7px;">` +
            `<div id="tac-grid-svg-wrap">${svgHtml}</div>` +
            `<div style="display:flex;gap:4px;flex-wrap:wrap;justify-content:center;">` +
              `<button class="btn" id="btn-tac-up" style="padding:3px 9px;font-size:0.72rem;">▲ Close</button>` +
              `<button class="btn" id="btn-tac-down" style="padding:3px 9px;font-size:0.72rem;">▼ Support</button>` +
              `<button class="btn" id="btn-tac-left" style="padding:3px 9px;font-size:0.72rem;">◀ Guard</button>` +
              `<button class="btn" id="btn-tac-right" style="padding:3px 9px;font-size:0.72rem;">▶ Assault</button>` +
              `<button class="btn" id="btn-tac-reset" style="padding:3px 9px;font-size:0.72rem;">⚖ (0,0)</button>` +
            `</div>` +
          `</div>` +
          `<div style="flex:1;min-width:290px;display:flex;flex-direction:column;gap:8px;">` +
            `<div style="padding:9px 11px;border-radius:10px;border:1.5px solid #c6a66e;background:#fff9ea;font-size:0.77rem;">` +
              `<div style="font-weight:bold;margin-bottom:4px;">${p.quadrant.icon} ${p.quadrant.label} · Applies Live to Pet, Golem &amp; Story Guest</div>` +
              `<div style="display:grid;grid-template-columns:repeat(2,minmax(120px,1fr));gap:4px 12px;">` +
                `<span>⚔ Ally DMG: <b>${Math.round(p.dmgMult * 100)}%</b></span>` +
                `<span>⚡ Attack CD: <b>${Math.round(p.attackCdMult * 100)}%</b></span>` +
                `<span>💨 Move Speed: <b>${Math.round(p.moveSpeedMult * 100)}%</b></span>` +
                `<span>✨ Crystal Magnet: <b>+${p.magnetBonus}px</b></span>` +
              `</div>` +
            `</div>` +
            `<div>` +
              `<div style="font-weight:bold;font-size:0.8rem;margin-bottom:5px;">📜 Active Gambit Priority Slots (${t.activeGambits.length}/${sum.maxGambits})</div>` +
              `<div style="display:flex;flex-direction:column;gap:5px;">${armedRows}</div>` +
            `</div>` +
          `</div>` +
        `</div>` +
        `<div style="font-weight:bold;font-size:0.82rem;margin-bottom:6px;">⚙ Programmable Companion Gambit Rules (${sum.totalGambits} Available)</div>` +
        `<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:8px;">${catalogCards}</div>`;

      el.tacBody.querySelectorAll('[data-grid-agg][data-grid-app]').forEach((rect) => {
        rect.onclick = () => {
          const agg = Number(rect.getAttribute('data-grid-agg'));
          const app = Number(rect.getAttribute('data-grid-app'));
          const res = LandMake.setCompanionActionGrid(state, agg, app);
          if (res.ok) {
            audio.playSwap();
            autoSave();
            renderCompanionTacticsModal();
          }
        };
      });
      const nudge = (dAgg, dApp) => {
        const res = LandMake.setCompanionActionGrid(state, t.aggression + dAgg, t.approach + dApp);
        if (res.ok) {
          audio.playSwap();
          autoSave();
          renderCompanionTacticsModal();
        }
      };
      const btnUp = document.getElementById('btn-tac-up');
      const btnDown = document.getElementById('btn-tac-down');
      const btnLeft = document.getElementById('btn-tac-left');
      const btnRight = document.getElementById('btn-tac-right');
      const btnReset = document.getElementById('btn-tac-reset');
      if (btnUp) btnUp.onclick = () => nudge(0, 1);
      if (btnDown) btnDown.onclick = () => nudge(0, -1);
      if (btnLeft) btnLeft.onclick = () => nudge(-1, 0);
      if (btnRight) btnRight.onclick = () => nudge(1, 0);
      if (btnReset) btnReset.onclick = () => {
        LandMake.setCompanionActionGrid(state, 0, 0);
        audio.playSwap();
        autoSave();
        renderCompanionTacticsModal();
      };
      el.tacBody.querySelectorAll('[data-gambit-toggle]').forEach((btn) => {
        btn.onclick = () => {
          const res = LandMake.toggleCompanionGambit(state, btn.getAttribute('data-gambit-toggle'));
          if (res.ok) {
            audio.playCard();
            autoSave();
            renderCompanionTacticsModal();
          } else {
            showToast(res.reason);
          }
        };
      });
      el.tacBody.querySelectorAll('[data-gambit-up]').forEach((btn) => {
        btn.onclick = () => {
          LandMake.reorderCompanionGambit(state, btn.getAttribute('data-gambit-up'), -1);
          audio.playSwap();
          autoSave();
          renderCompanionTacticsModal();
        };
      });
      el.tacBody.querySelectorAll('[data-gambit-down]').forEach((btn) => {
        btn.onclick = () => {
          LandMake.reorderCompanionGambit(state, btn.getAttribute('data-gambit-down'), 1);
          audio.playSwap();
          autoSave();
          renderCompanionTacticsModal();
        };
      });
    }
    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  function openCompanionTacticsModal() {
    if (!el.companionTacticsModal || !CompanionTactics) return;
    audio.playSwap();
    renderCompanionTacticsModal();
    el.companionTacticsModal.classList.remove('hidden');
    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  function closeCompanionTacticsModal() {
    if (!el.companionTacticsModal || el.companionTacticsModal.classList.contains('hidden')) return;
    el.companionTacticsModal.classList.add('hidden');
    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  if (el.btnCompanionTactics) el.btnCompanionTactics.onclick = () => openCompanionTacticsModal();
  if (el.btnTacClose) el.btnTacClose.onclick = () => closeCompanionTacticsModal();

  // ---- Storybook Diorama & Postcard Photo Studio Modal ----
  function renderPhotoStudioCanvas() {
    if (!PhotoStudio || !el.psCanvas) return;
    if (!activePhotoScene) activePhotoScene = PhotoStudio.createDefaultScene(state, Schemas);
    const ctx = el.psCanvas.getContext('2d');
    PhotoStudio.renderPostcardToCanvas(ctx, activePhotoScene, {
      LOM: window.LOM,
      Schemas,
      SpritesLoM: window.LOM.SpritesLoM,
      Assets: window.LOM.Assets,
    });
  }

  function downloadPhotoSvg() {
    if (!PhotoStudio || !activePhotoScene) return;
    const svg = PhotoStudio.buildPostcardSvg(activePhotoScene, Schemas);
    const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `fadiel-postcard-${activePhotoScene.stageId || 'scene'}.svg`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast('🖼 Exported Storybook Postcard (.svg)!');
  }

  function downloadPhotoPng() {
    if (!PhotoStudio || !el.psCanvas) return;
    renderPhotoStudioCanvas();
    try {
      const dataUrl = el.psCanvas.toDataURL('image/png');
      const a = document.createElement('a');
      a.href = dataUrl;
      a.download = `fadiel-postcard-${(activePhotoScene && activePhotoScene.stageId) || 'scene'}.png`;
      a.click();
      showToast('⬇ Downloaded Storybook Postcard (.png)!');
    } catch (_) {
      downloadPhotoSvg();
      showToast('🖼 Browser file:// security blocked PNG — exported crisp SVG Postcard instead!');
    }
  }

  function renderPhotoStudioModal() {
    if (!el.photoStudioModal || !PhotoStudio) return;
    if (!activePhotoScene) activePhotoScene = PhotoStudio.createDefaultScene(state, Schemas);
    activePhotoScene = PhotoStudio.normalizeScene(activePhotoScene, Schemas);
    const stages = PhotoStudio.getStageCatalog(Schemas);
    const bosses = PhotoStudio.getBossCatalog(Schemas);
    const spirits = PhotoStudio.getSpiritCatalog(Schemas);
    const album = PhotoStudio.loadAlbum();
    const curStage = stages.find((s) => s.id === activePhotoScene.stageId) || stages[0];

    if (el.psSummary) {
      el.psSummary.textContent =
        `${stages.length} Painted Stages · ${bosses.length} Boss Cameos · Active: ${curStage ? curStage.label : 'Stage'} · Album ${album.length}/${PhotoStudio.MAX_ALBUM_SLOTS}`;
    }

    renderPhotoStudioCanvas();

    if (el.psTabs) {
      const tabs = [
        { id: 'compose', icon: '🎨', label: 'Compose Diorama' },
        { id: 'presets', icon: '✨', label: `Curated Presets (${PhotoStudio.PRESETS.length})` },
        { id: 'album',   icon: '🖼', label: `Photo Album (${album.length}/${PhotoStudio.MAX_ALBUM_SLOTS})` },
      ];
      el.psTabs.innerHTML = tabs.map((t) =>
        `<button class="btn ${activePhotoTab === t.id ? 'btn-primary' : ''}" data-ps-tab="${t.id}" style="padding:5px 11px;font-size:0.78rem;">${t.icon} ${t.label}</button>`
      ).join('');
      el.psTabs.querySelectorAll('[data-ps-tab]').forEach((btn) => {
        btn.onclick = () => {
          activePhotoTab = btn.getAttribute('data-ps-tab') || 'compose';
          renderPhotoStudioModal();
        };
      });
    }

    if (el.psBody) {
      if (activePhotoTab === 'presets') {
        el.psBody.innerHTML = `<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(360px,1fr));gap:9px;">` +
          PhotoStudio.PRESETS.map((pr) =>
            `<div style="padding:9px 11px;border-radius:10px;border:1.5px solid #c9ae82;background:#fffdf7;display:flex;justify-content:space-between;align-items:center;gap:8px;">` +
              `<div><div style="font-weight:bold;font-size:0.86rem;">${pr.icon} ${pr.name}</div><div class="muted" style="font-size:0.73rem;">“${pr.caption}”</div></div>` +
              `<button class="btn btn-primary" data-ps-preset="${pr.id}" style="padding:5px 11px;font-size:0.76rem;white-space:nowrap;">✨ Load Scene</button>` +
            `</div>`
          ).join('') +
        `</div>`;
        el.psBody.querySelectorAll('[data-ps-preset]').forEach((btn) => {
          btn.onclick = () => {
            const pr = PhotoStudio.PRESET_BY_ID[btn.getAttribute('data-ps-preset')];
            if (!pr) return;
            activePhotoScene = PhotoStudio.normalizeScene(Object.assign({}, pr, { heroName: state.hero.name || 'Storybook Hero' }), Schemas);
            audio.playCard();
            showToast(`✨ Loaded Postcard Preset: ${pr.icon} ${pr.name}`);
            renderPhotoStudioModal();
          };
        });
      } else if (activePhotoTab === 'album') {
        el.psBody.innerHTML = album.length === 0
          ? `<div class="muted" style="padding:12px;border-radius:10px;border:1.5px dashed #cbb289;text-align:center;">Your Storybook Photo Album is empty — compose a diorama and click <b>📸 Save to Album</b>!</div>`
          : `<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(360px,1fr));gap:8px;">` +
              album.map((entry) => {
                const stObj = stages.find((s) => s.id === entry.scene.stageId);
                const frObj = PhotoStudio.FRAME_BY_ID[entry.scene.frameId] || PhotoStudio.FRAMES[0];
                return `<div style="padding:9px 11px;border-radius:10px;border:1.5px solid #c9ae82;background:#fffdf7;display:flex;flex-direction:column;gap:5px;">` +
                  `<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">` +
                    `<b style="font-size:0.84rem;">${frObj.icon} ${stObj ? stObj.label : entry.scene.stageId}</b>` +
                    `<span class="muted" style="font-size:0.7rem;">${entry.savedAt || ''}</span>` +
                  `</div>` +
                  `<div class="muted" style="font-size:0.74rem;font-style:italic;">“${entry.scene.caption}”</div>` +
                  `<div style="display:flex;gap:6px;justify-content:flex-end;">` +
                    `<button class="btn btn-primary" data-ps-load="${entry.id}" style="padding:4px 10px;font-size:0.73rem;">🎨 Load in Studio</button>` +
                    `<button class="btn" data-ps-del="${entry.id}" style="padding:4px 9px;font-size:0.73rem;">🗑 Delete</button>` +
                  `</div>` +
                `</div>`;
              }).join('') +
            `</div>`;
        el.psBody.querySelectorAll('[data-ps-load]').forEach((btn) => {
          btn.onclick = () => {
            const found = album.find((x) => x.id === btn.getAttribute('data-ps-load'));
            if (!found) return;
            activePhotoScene = PhotoStudio.normalizeScene(found.scene, Schemas);
            activePhotoTab = 'compose';
            audio.playSwap();
            showToast('📸 Loaded Postcard from Album!');
            renderPhotoStudioModal();
          };
        });
        el.psBody.querySelectorAll('[data-ps-del]').forEach((btn) => {
          btn.onclick = () => {
            PhotoStudio.deletePostcardFromAlbum(btn.getAttribute('data-ps-del'));
            audio.playSwap();
            renderPhotoStudioModal();
          };
        });
      } else {
        const opt = (val, lbl, cur) => `<option value="${val}" ${cur === val ? 'selected' : ''}>${lbl}</option>`;
        const outfits = Object.values(Schemas.HERO_OUTFITS || {});
        const weapons = Object.values(Schemas.WEAPON_CLASSES || {});
        el.psBody.innerHTML =
          `<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:8px;font-size:0.78rem;">` +
            `<label style="display:flex;flex-direction:column;gap:3px;"><b>🗺 Land Stage (${stages.length})</b><select id="ps-sel-stage" style="padding:5px;border-radius:6px;border:1px solid #c6a66e;">${stages.map((s) => opt(s.id, s.label, activePhotoScene.stageId)).join('')}</select></label>` +
            `<label style="display:flex;flex-direction:column;gap:3px;"><b>🧥 Hero Outfit</b><select id="ps-sel-outfit" style="padding:5px;border-radius:6px;border:1px solid #c6a66e;">${outfits.map((o) => opt(o.id, `${o.icon} ${o.name}`, activePhotoScene.outfitId)).join('')}</select></label>` +
            `<label style="display:flex;flex-direction:column;gap:3px;"><b>⚔ Held Weapon</b><select id="ps-sel-weapon" style="padding:5px;border-radius:6px;border:1px solid #c6a66e;">${weapons.map((w) => opt(w.id, `${w.icon} ${w.name}`, activePhotoScene.weaponClassId)).join('')}</select></label>` +
            `<label style="display:flex;flex-direction:column;gap:3px;"><b>⚡ Hero Pose</b><select id="ps-sel-pose" style="padding:5px;border-radius:6px;border:1px solid #c6a66e;">${PhotoStudio.POSES.map((p) => opt(p.id, `${p.icon} ${p.label}`, activePhotoScene.poseId)).join('')}</select></label>` +
            `<label style="display:flex;flex-direction:column;gap:3px;"><b>🐾 Pet Companion</b><select id="ps-sel-pet" style="padding:5px;border-radius:6px;border:1px solid #c6a66e;">${opt('none', '— Hidden —', activePhotoScene.showPet ? activePhotoScene.petSpecies : 'none')}${opt('rabite', '🐰 Rabite', activePhotoScene.showPet ? activePhotoScene.petSpecies : 'none')}${opt('polter_box', '🎁 Polter Box', activePhotoScene.showPet ? activePhotoScene.petSpecies : 'none')}${opt('land_dragon', '🐉 Land Dragon', activePhotoScene.showPet ? activePhotoScene.petSpecies : 'none')}</select></label>` +
            `<label style="display:flex;flex-direction:column;gap:3px;"><b>✨ Mana Spirit Cameo</b><select id="ps-sel-spirit" style="padding:5px;border-radius:6px;border:1px solid #c6a66e;">${opt('none', '— None —', activePhotoScene.spiritId)}${spirits.map((sp) => opt(sp.id, `${sp.icon} ${sp.label}`, activePhotoScene.spiritId)).join('')}</select></label>` +
            `<label style="display:flex;flex-direction:column;gap:3px;"><b>👑 Boss Portrait Cameo (${bosses.length})</b><select id="ps-sel-boss" style="padding:5px;border-radius:6px;border:1px solid #c6a66e;">${opt('none', '— None —', activePhotoScene.bossId)}${bosses.map((b) => opt(b.id, `👑 ${b.name}`, activePhotoScene.bossId)).join('')}</select></label>` +
            `<label style="display:flex;flex-direction:column;gap:3px;"><b>🌤 Weather Overlay</b><select id="ps-sel-weather" style="padding:5px;border-radius:6px;border:1px solid #c6a66e;">${PhotoStudio.WEATHERS.map((w) => opt(w.id, `${w.icon} ${w.label}`, activePhotoScene.weatherId)).join('')}</select></label>` +
            `<label style="display:flex;flex-direction:column;gap:3px;"><b>🖼 Storybook Frame</b><select id="ps-sel-frame" style="padding:5px;border-radius:6px;border:1px solid #c6a66e;">${PhotoStudio.FRAMES.map((f) => opt(f.id, `${f.icon} ${f.label}`, activePhotoScene.frameId)).join('')}</select></label>` +
            `<label style="display:flex;align-items:center;gap:6px;padding-top:14px;"><input type="checkbox" id="ps-chk-golem" ${activePhotoScene.showGolem ? 'checked' : ''}/> <b>⚙ Include Clockwork Golem</b></label>` +
            `<label style="grid-column:1 / -1;display:flex;flex-direction:column;gap:3px;"><b>✍ Postcard Caption</b><input id="ps-inp-caption" type="text" maxlength="64" value="${activePhotoScene.caption.replace(/"/g, '&quot;')}" style="padding:6px 8px;border-radius:6px;border:1px solid #c6a66e;"/></label>` +
          `</div>`;

        const bindSel = (id, fn) => {
          const node = document.getElementById(id);
          if (node) node.onchange = () => { fn(node); renderPhotoStudioCanvas(); };
        };
        bindSel('ps-sel-stage', (n) => { activePhotoScene.stageId = n.value; });
        bindSel('ps-sel-outfit', (n) => { activePhotoScene.outfitId = n.value; });
        bindSel('ps-sel-weapon', (n) => { activePhotoScene.weaponClassId = n.value; });
        bindSel('ps-sel-pose', (n) => { activePhotoScene.poseId = n.value; });
        bindSel('ps-sel-pet', (n) => {
          if (n.value === 'none') { activePhotoScene.showPet = false; }
          else { activePhotoScene.showPet = true; activePhotoScene.petSpecies = n.value; }
        });
        bindSel('ps-sel-spirit', (n) => { activePhotoScene.spiritId = n.value; });
        bindSel('ps-sel-boss', (n) => { activePhotoScene.bossId = n.value; });
        bindSel('ps-sel-weather', (n) => { activePhotoScene.weatherId = n.value; });
        bindSel('ps-sel-frame', (n) => { activePhotoScene.frameId = n.value; });
        bindSel('ps-chk-golem', (n) => { activePhotoScene.showGolem = Boolean(n.checked); });
        const capInp = document.getElementById('ps-inp-caption');
        if (capInp) {
          capInp.oninput = () => {
            activePhotoScene.caption = capInp.value || 'Greetings from Fa\'Diel!';
            renderPhotoStudioCanvas();
          };
        }
      }
    }
    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  function openPhotoStudioModal(tab) {
    if (!el.photoStudioModal || !PhotoStudio) return;
    if (!activePhotoScene) activePhotoScene = PhotoStudio.createDefaultScene(state, Schemas);
    if (tab) activePhotoTab = tab;
    audio.playSwap();
    renderPhotoStudioModal();
    el.photoStudioModal.classList.remove('hidden');
    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  function closePhotoStudioModal() {
    if (!el.photoStudioModal || el.photoStudioModal.classList.contains('hidden')) return;
    el.photoStudioModal.classList.add('hidden');
    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  if (el.btnPhotoStudio) el.btnPhotoStudio.onclick = () => openPhotoStudioModal('compose');
  if (el.btnPsClose) el.btnPsClose.onclick = () => closePhotoStudioModal();
  if (el.btnPsSave) el.btnPsSave.onclick = () => {
    if (!PhotoStudio || !activePhotoScene) return;
    const res = PhotoStudio.savePostcardToAlbum(activePhotoScene, Schemas);
    audio.playResonance();
    showToast(`📸 Saved Postcard to Storybook Album (${res.count}/${PhotoStudio.MAX_ALBUM_SLOTS})!`);
    renderPhotoStudioModal();
  };
  if (el.btnPsPng) el.btnPsPng.onclick = () => downloadPhotoPng();
  if (el.btnPsSvg) el.btnPsSvg.onclick = () => downloadPhotoSvg();
  if (el.btnPsRandom) el.btnPsRandom.onclick = () => {
    if (!PhotoStudio) return;
    activePhotoScene = PhotoStudio.createRandomScene(Schemas);
    activePhotoScene.heroName = (state && state.hero && state.hero.name) || 'Storybook Hero';
    audio.playCard();
    showToast('🎲 Randomized Storybook Diorama!');
    renderPhotoStudioModal();
  };

  // ---- Fa'Diel World Atlas & Cross-Referenced Lore Encyclopedia Modal ----
  function executeLoreJump(jumpAction) {
    if (!jumpAction) return;
    closeLoreCompendiumModal();
    if (jumpAction.type === 'land') {
      const pos = state.placedArtifacts && state.placedArtifacts[jumpAction.target];
      switchScreen('overworld');
      if (pos) {
        highlightOracleMove(null, pos.col, pos.row);
        showToast(`🗺 Highlighted ${(Schemas.ARTIFACTS[jumpAction.target] && Schemas.ARTIFACTS[jumpAction.target].landName) || jumpAction.target} on 6×6 Map!`);
      }
      return;
    }
    if (jumpAction.type === 'action' && jumpAction.target === 'home') {
      switchScreen('home');
      return;
    }
    if (jumpAction.type === 'modal') {
      if (jumpAction.target === 'codex') { switchScreen('home'); openCodexModal('rematch'); return; }
      if (jumpAction.target === 'village_theater') { switchScreen('home'); openVillageTheaterModal('square'); return; }
      if (jumpAction.target === 'spirit_sanctuary') { switchScreen('home'); openSpiritSanctuaryModal('harmony'); return; }
      if (jumpAction.target === 'quest_flowchart') { openQuestFlowchartModal(); return; }
    }
  }

  function renderLoreCompendiumModal() {
    if (!el.loreCompendiumModal || !LoreCompendium) return;
    const catalog = LoreCompendium.buildLoreCatalog(state, { LOM: window.LOM });
    const results = LoreCompendium.searchLoreCatalog(catalog, activeLoreQuery, activeLoreChapter, activeLoreFilter);
    let selected = catalog.byId[activeLoreEntryId] || null;
    if (!selected || (results.length > 0 && !results.some((r) => r.id === selected.id))) {
      selected = results[0] || catalog.entries[0] || null;
      if (selected) activeLoreEntryId = selected.id;
    }

    if (el.lcSummary) {
      const rk = catalog.scholarRank;
      el.lcSummary.textContent =
        `${rk.icon} ${rk.title} · Discovered ${catalog.discovered}/${catalog.total} Lore Entries (${catalog.pct}%) across 6 Chapters`;
    }

    if (el.lcFilters) {
      const fDefs = [
        { id: 'all', label: 'All' },
        { id: 'discovered', label: '★ Discovered' },
        { id: 'undiscovered', label: '🔒 Unfound' },
      ];
      el.lcFilters.innerHTML = fDefs.map((f) =>
        `<button class="btn ${activeLoreFilter === f.id ? 'btn-primary' : ''}" data-lc-filter="${f.id}" style="padding:4px 8px;font-size:0.72rem;">${f.label}</button>`
      ).join('');
      el.lcFilters.querySelectorAll('[data-lc-filter]').forEach((btn) => {
        btn.onclick = () => {
          activeLoreFilter = btn.getAttribute('data-lc-filter') || 'all';
          renderLoreCompendiumModal();
        };
      });
    }

    if (el.lcChapters) {
      el.lcChapters.innerHTML = LoreCompendium.CHAPTERS.map((ch) => {
        const cnt = ch.id === 'all'
          ? `${catalog.discovered}/${catalog.total}`
          : `${(catalog.byChapter[ch.id] && catalog.byChapter[ch.id].discovered) || 0}/${(catalog.byChapter[ch.id] && catalog.byChapter[ch.id].total) || 0}`;
        return `<button class="btn ${activeLoreChapter === ch.id ? 'btn-primary' : ''}" data-lc-ch="${ch.id}" style="padding:4px 9px;font-size:0.74rem;">${ch.icon} ${ch.shortLabel} (${cnt})</button>`;
      }).join('');
      el.lcChapters.querySelectorAll('[data-lc-ch]').forEach((btn) => {
        btn.onclick = () => {
          activeLoreChapter = btn.getAttribute('data-lc-ch') || 'all';
          renderLoreCompendiumModal();
        };
      });
    }

    if (el.lcList) {
      el.lcList.innerHTML = results.length === 0
        ? `<div class="muted" style="padding:12px;border-radius:8px;border:1.5px dashed #cbb289;font-size:0.78rem;">No lore entries match your filter.</div>`
        : results.map((item) => {
            const isSel = selected && selected.id === item.id;
            return `<button class="btn ${isSel ? 'btn-primary' : ''}" data-lc-entry="${item.id}" style="text-align:left;padding:7px 9px;display:flex;justify-content:space-between;align-items:center;gap:6px;opacity:${item.discovered ? 1 : 0.78};">` +
              `<div style="min-width:0;overflow:hidden;"><div style="font-weight:bold;font-size:0.78rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${item.icon} ${item.title}</div>` +
              `<div style="font-size:0.68rem;opacity:0.8;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${item.subtitle}</div></div>` +
              `<span style="font-size:0.66rem;white-space:nowrap;font-weight:bold;">${item.badgeText}</span>` +
            `</button>`;
          }).join('');
      el.lcList.querySelectorAll('[data-lc-entry]').forEach((btn) => {
        btn.onclick = () => {
          activeLoreEntryId = btn.getAttribute('data-lc-entry');
          audio.playSwap();
          renderLoreCompendiumModal();
        };
      });
    }

    if (el.lcDetail) {
      if (!selected) {
        el.lcDetail.innerHTML = `<div class="muted">Select any entry from the World Atlas to inspect its storybook folio.</div>`;
      } else {
        const imgHtml = selected.image
          ? `<img src="${selected.image}" alt="${selected.title}" style="width:100%;max-height:155px;object-fit:cover;border-radius:8px;border:1.5px solid #c6a66e;margin-bottom:8px;display:block;" onerror="this.style.display='none';" />`
          : '';
        const factsHtml = (selected.facts || []).map((f) => `<div style="font-size:0.76rem;padding:2px 0;">• ${f}</div>`).join('');
        const relChips = (selected.relatedIds || [])
          .map((rid) => catalog.byId[rid])
          .filter(Boolean)
          .map((rel) => `<button class="btn" data-lc-xref="${rel.id}" style="padding:3px 8px;font-size:0.71rem;">${rel.icon} ${rel.title}</button>`)
          .join('');
        const jumpHtml = selected.jumpAction
          ? `<button class="btn btn-primary" id="btn-lc-jump" style="padding:5px 12px;font-size:0.76rem;">${selected.jumpAction.label}</button>`
          : '';
        el.lcDetail.innerHTML =
          imgHtml +
          `<div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;margin-bottom:6px;">` +
            `<div><h3 style="margin:0;font-size:1.02rem;">${selected.icon} ${selected.title}</h3>` +
            `<div class="muted" style="font-size:0.75rem;">${selected.subtitle} · <b>${selected.badgeText}</b></div></div>` +
            jumpHtml +
          `</div>` +
          `<div style="font-size:0.8rem;line-height:1.45;margin-bottom:8px;padding:7px 9px;border-radius:8px;background:rgba(160,120,60,0.08);font-style:italic;">${selected.summary}</div>` +
          `<div style="margin-bottom:9px;">${factsHtml}</div>` +
          (relChips ? `<div style="border-top:1px dashed #d0b88f;padding-top:7px;"><div style="font-weight:bold;font-size:0.74rem;margin-bottom:5px;">🔗 Cross-Referenced Lore Links</div><div style="display:flex;gap:5px;flex-wrap:wrap;">${relChips}</div></div>` : '');

        const jBtn = document.getElementById('btn-lc-jump');
        if (jBtn) jBtn.onclick = () => executeLoreJump(selected.jumpAction);
        el.lcDetail.querySelectorAll('[data-lc-xref]').forEach((btn) => {
          btn.onclick = () => {
            const targetId = btn.getAttribute('data-lc-xref');
            activeLoreEntryId = targetId;
            activeLoreChapter = 'all';
            activeLoreFilter = 'all';
            activeLoreQuery = '';
            if (el.lcSearch) el.lcSearch.value = '';
            audio.playCard();
            renderLoreCompendiumModal();
          };
        });
      }
    }
    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  function openLoreCompendiumModal(chapterId) {
    if (!el.loreCompendiumModal || !LoreCompendium) return;
    if (chapterId) activeLoreChapter = chapterId;
    audio.playSwap();
    if (el.lcSearch) el.lcSearch.value = activeLoreQuery;
    renderLoreCompendiumModal();
    el.loreCompendiumModal.classList.remove('hidden');
    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  function closeLoreCompendiumModal() {
    if (!el.loreCompendiumModal || el.loreCompendiumModal.classList.contains('hidden')) return;
    el.loreCompendiumModal.classList.add('hidden');
    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  if (el.btnLoreCompendium) el.btnLoreCompendium.onclick = () => openLoreCompendiumModal('all');
  if (el.btnLcClose) el.btnLcClose.onclick = () => closeLoreCompendiumModal();
  if (el.lcSearch) {
    el.lcSearch.oninput = () => {
      activeLoreQuery = el.lcSearch.value || '';
      renderLoreCompendiumModal();
    };
  }
  if (el.btnLcCopy) {
    el.btnLcCopy.onclick = () => {
      if (!LoreCompendium) return;
      const cat = LoreCompendium.buildLoreCatalog(state, { LOM: window.LOM });
      const text = LoreCompendium.formatScholarSummaryText(cat, state && state.hero && state.hero.name);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => showToast('📋 Copied Fa\'Diel Scholar Summary!')).catch(() => showToast('📋 Scholar Summary Ready!'));
      } else {
        showToast(`📖 ${cat.scholarRank.icon} ${cat.scholarRank.title} (${cat.discovered}/${cat.total})`);
      }
    };
  }

  // ---- Fa'Diel Artifact Museum & Grand Exhibition Hall Modal ----
  function renderTreasureMuseumModal() {
    if (!el.treasureMuseumModal || !TreasureMuseum) return;
    const sum = LandMake.summarizeTreasureMuseum(state);
    if (!sum) return;
    const b = sum.bonuses;

    if (el.tmSummary) {
      el.tmSummary.textContent =
        `${b.rank.icon} ${b.rank.title} · ${b.discovered}/${b.total} Exhibits (${b.pct}%) · ` +
        `Prestige ${b.prestige}${b.pedestalBoostPct > 0 ? ` (+${b.pedestalBoostPct}% Pedestals)` : ''} · ` +
        `Curator Perks: +${b.defBonus} DEF, +${b.lootBonusPct}% Loot · Visitors: ${sum.museum.totalVisitors}`;
    }

    if (el.btnTmStipend) {
      el.btnTmStipend.disabled = !b.stipendReady;
      el.btnTmStipend.textContent = b.stipendReady
        ? `🎟 Collect Stipend (+${b.projectedGold}g${b.projectedCoins ? ' · +1 🪙' : ''})`
        : '✓ Stipend Collected Today';
    }

    if (el.tmHall) {
      el.tmHall.innerHTML = sum.hallSvg;
    }

    if (el.tmMilestones) {
      el.tmMilestones.innerHTML = `<div style="display:flex;gap:8px;flex-wrap:wrap;">` +
        sum.milestones.map((m) => {
          const unlocked = b.pct >= m.pctThreshold;
          return `<div style="flex:1;min-width:190px;padding:6px 10px;border-radius:9px;border:1.5px solid ${unlocked ? '#40a86b' : '#cbb289'};background:${unlocked ? '#edf9f0' : '#fffdf6'};font-size:0.74rem;">` +
            `<div style="font-weight:bold;color:${unlocked ? '#1e6e42' : '#5c4430'};">${m.icon} ${m.title} (${m.pctThreshold}%) ${unlocked ? '✓' : ''}</div>` +
            `<div class="muted" style="font-size:0.71rem;">${m.rewardText}</div>` +
          `</div>`;
        }).join('') +
      `</div>`;
    }

    if (el.tmTabs) {
      el.tmTabs.innerHTML = sum.galleries.map((g) => {
        const cnt = g.id === 'all'
          ? `${b.discovered}/${b.total}`
          : `${sum.catalog.byGallery[g.id].discovered}/${sum.catalog.byGallery[g.id].total}`;
        return `<button class="btn ${activeMuseumGallery === g.id ? 'btn-primary' : ''}" data-tm-gal="${g.id}" style="padding:4px 9px;font-size:0.74rem;">${g.icon} ${g.shortLabel} (${cnt})</button>`;
      }).join('');
      el.tmTabs.querySelectorAll('[data-tm-gal]').forEach((btn) => {
        btn.onclick = () => {
          activeMuseumGallery = btn.getAttribute('data-tm-gal') || 'all';
          renderTreasureMuseumModal();
        };
      });
    }

    if (el.tmBody) {
      const list = activeMuseumGallery === 'all'
        ? sum.catalog.exhibits
        : sum.catalog.exhibits.filter((ex) => ex.gallery === activeMuseumGallery);
      const featSet = new Set(b.featuredIds);
      el.tmBody.innerHTML = `<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(255px,1fr));gap:8px;">` +
        list.map((ex) => {
          const isPinned = featSet.has(ex.id);
          const thumbHtml = ex.image && ex.discovered
            ? `<img src="${ex.image}" alt="${ex.name}" style="width:42px;height:42px;border-radius:8px;object-fit:cover;border:1.5px solid #c6a66e;flex:0 0 42px;" onerror="this.style.display='none';" />`
            : `<div style="width:42px;height:42px;border-radius:8px;border:1.5px solid #cbb289;background:${ex.discovered ? '#fff5da' : '#eee5d3'};display:flex;align-items:center;justify-content:center;font-size:1.3rem;flex:0 0 42px;">${ex.discovered ? ex.icon : '🔒'}</div>`;
          return `<div style="padding:8px 10px;border-radius:10px;border:2px solid ${isPinned ? '#e6a817' : ex.discovered ? '#8bb892' : '#d5c4a3'};background:${isPinned ? '#fff9e6' : ex.discovered ? '#f6fbf6' : '#faf6ee'};opacity:${ex.discovered ? 1 : 0.72};display:flex;flex-direction:column;gap:5px;">` +
            `<div style="display:flex;gap:8px;align-items:center;">` +
              thumbHtml +
              `<div style="min-width:0;flex:1;">` +
                `<div style="font-weight:bold;font-size:0.8rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${ex.name}</div>` +
                `<div class="muted" style="font-size:0.7rem;">${ex.subtitle} · <b>${ex.badge}</b></div>` +
              `</div>` +
            `</div>` +
            `<div class="muted" style="font-size:0.71rem;font-style:italic;">${ex.note}</div>` +
            `<div style="display:flex;justify-content:space-between;align-items:center;margin-top:auto;">` +
              `<span class="muted" style="font-size:0.68rem;">✦ +${ex.prestigeValue} Prestige</span>` +
              (ex.discovered
                ? `<button class="btn ${isPinned ? '' : 'btn-primary'}" data-tm-pin="${ex.id}" style="padding:3px 9px;font-size:0.71rem;">${isPinned ? '✕ Unpin' : '📌 Pin Pedestal'}</button>`
                : `<span class="muted" style="font-size:0.7rem;">Discover to Exhibit</span>`) +
            `</div>` +
          `</div>`;
        }).join('') +
      `</div>`;

      el.tmBody.querySelectorAll('[data-tm-pin]').forEach((btn) => {
        btn.onclick = () => {
          const res = LandMake.toggleMuseumFeaturedExhibit(state, btn.getAttribute('data-tm-pin'));
          if (res.ok) {
            audio.playCard();
            autoSave();
            showToast(res.action === 'pinned' ? `📌 Pinned ${res.exhibit.icon} ${res.exhibit.name} to Grand Pedestal!` : `Unpinned ${res.exhibit.name}.`);
            renderTreasureMuseumModal();
          } else {
            showToast(res.reason);
          }
        };
      });
    }
    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  function openTreasureMuseumModal(galleryId) {
    if (!el.treasureMuseumModal || !TreasureMuseum) return;
    if (galleryId) activeMuseumGallery = galleryId;
    audio.playSwap();
    renderTreasureMuseumModal();
    el.treasureMuseumModal.classList.remove('hidden');
    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  function closeTreasureMuseumModal() {
    if (!el.treasureMuseumModal || el.treasureMuseumModal.classList.contains('hidden')) return;
    el.treasureMuseumModal.classList.add('hidden');
    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  if (el.btnTreasureMuseum) el.btnTreasureMuseum.onclick = () => openTreasureMuseumModal('all');
  if (el.btnTmClose) el.btnTmClose.onclick = () => closeTreasureMuseumModal();

  // ---- Trials of Mana–Inspired Hero Class & Light/Dark Class Change Sanctuary Modal ----
  let hcActiveTab = 'tree';
  let hcSelectedClassId = null;

  function renderHeroClassesModal() {
    if (!el.heroClassesModal || !HeroClasses || !LandMake.summarizeHeroClasses) return;
    const sum = LandMake.summarizeHeroClasses(state);
    if (!sum) return;
    if (!hcSelectedClassId || !HeroClasses.CLASS_BY_ID[hcSelectedClassId]) {
      hcSelectedClassId = sum.activeClass.id;
    }
    const sel = sum.classes.find((c) => c.id === hcSelectedClassId) || sum.classes[0];
    const b = sum.bonuses;
    const starPts = LandMake.getAvailableStarPoints(state);

    if (el.hcSummary) {
      el.hcSummary.textContent =
        `Active: ${sum.activeClass.icon} ${sum.activeClass.name} (Tier ${sum.activeClass.tier} ${sum.activeClass.alignment.toUpperCase()} · ${sum.activeXp}/${sum.maxXp} XP${sum.isActiveMastered ? ' ★ MASTERED' : ''}) · ` +
        `Unlocked ${sum.unlocked.length}/${HeroClasses.HERO_CLASSES.length} · Mastered ${sum.mastered.length}/${HeroClasses.HERO_CLASSES.length} · ` +
        `Total Bonuses: +${b.atkBonus} ATK · +${b.defBonus} DEF · +${b.hpBonus} HP · +${Math.round(b.critBonus * 100)}% Crit · +${b.bossDmgPct}% Boss`;
    }

    if (el.hcTabs) {
      const tabs = [
        { id: 'tree', label: `🌳 Light/Dark Tree (${sum.unlocked.length}/${HeroClasses.HERO_CLASSES.length})` },
        { id: 'chains', label: `🔗 Chain Abilities (${sum.equippedChains.filter(Boolean).length}/2 Equipped · ${sum.unlockedChains.length} Learned)` },
        { id: 'milestones', label: `👑 Mastery Milestones (${sum.milestones.filter((m) => m.unlocked).length}/${sum.milestones.length})` },
      ];
      el.hcTabs.innerHTML = tabs.map((t) => `
        <button class="btn ${hcActiveTab === t.id ? 'btn-primary' : ''}" data-hc-tab="${t.id}" style="padding:5px 10px;font-size:0.78rem;">${t.label}</button>
      `).join('');
      el.hcTabs.querySelectorAll('[data-hc-tab]').forEach((btn) => {
        btn.onclick = () => {
          hcActiveTab = btn.dataset.hcTab;
          audio.playSwap();
          renderHeroClassesModal();
        };
      });
    }

    if (el.hcBody) {
      if (hcActiveTab === 'tree') {
        const svgHtml = HeroClasses.buildClassTreeSvg(state, sel.id, { LandMake });
        const nodeButtons = sum.classes.map((c) => {
          const tag = c.isActive ? ' [ACTIVE]' : c.isMastered ? ' ★' : c.canUnlock ? ' [NEW!]' : c.isUnlocked ? '' : ' 🔒';
          return `<button class="btn ${c.id === sel.id ? 'btn-primary' : ''}" data-hc-pick="${c.id}" style="padding:4px 8px;font-size:0.73rem;">${c.icon} ${c.name}${tag}</button>`;
        }).join('');

        const s = sel.stats || {};
        const statPills = [
          s.atkBonus ? `+${s.atkBonus} ATK` : '',
          s.defBonus ? `+${s.defBonus} DEF` : '',
          s.hpBonus ? `+${s.hpBonus} Max HP` : '',
          s.critBonus ? `+${Math.round(s.critBonus * 100)}% Crit` : '',
          s.speedBonus ? `+${Math.round(s.speedBonus * 100)}% Speed` : '',
          s.stMultBonus ? `+${Math.round(s.stMultBonus * 100)}% ST` : '',
          s.instBonus ? `+${s.instBonus} Music` : '',
          s.parryBonus ? `+${Math.round(s.parryBonus * 1000)}ms Parry` : '',
          s.hpRegen ? `+${s.hpRegen} HP/s` : '',
          s.lootBonusPct ? `+${s.lootBonusPct}% Loot` : '',
          s.bossDmgPct ? `+${s.bossDmgPct}% Boss` : '',
        ].filter(Boolean).join(' · ');

        const alignLabel = sel.alignment === 'light' ? '☀ LIGHT PATH' : sel.alignment === 'dark' ? '🌙 DARK PATH' : '🧭 NEUTRAL STARTER';
        const alignColor = sel.alignment === 'light' ? '#b87b00' : sel.alignment === 'dark' ? '#7048e8' : '#6e5a47';
        const xpPct = Math.min(100, Math.round((sel.xp / sel.maxXp) * 100));

        let actionBtnsHtml = '';
        if (sel.isActive) {
          actionBtnsHtml = `<span style="font-weight:bold;color:#2b8a3e;font-size:0.82rem;">✓ Currently Equipped Class</span>`;
        } else if (sel.isUnlocked) {
          actionBtnsHtml = `<button class="btn btn-primary" data-hc-equip="${sel.id}" style="padding:6px 12px;font-size:0.8rem;">⚔ Equip ${sel.name}</button>`;
        } else if (sel.canUnlock) {
          const coinBtn = sel.canPayCoins
            ? `<button class="btn btn-primary" data-hc-unlock-coins="${sel.id}" style="padding:6px 12px;font-size:0.78rem;">✨ Promote (${sel.costCoins} Spirit Coin${sel.costCoins > 1 ? 's' : ''})</button>`
            : '';
          const starBtn = sel.canPayStars
            ? `<button class="btn btn-primary" data-hc-unlock-stars="${sel.id}" style="padding:6px 12px;font-size:0.78rem;">🌌 Promote (${sel.costStars} ★ Starlight)</button>`
            : '';
          actionBtnsHtml = `<div style="display:flex;gap:6px;flex-wrap:wrap;">${coinBtn}${starBtn}</div>`;
        } else {
          actionBtnsHtml = `<span style="color:#a45a16;font-size:0.78rem;font-weight:bold;">🔒 ${sel.lockReason}</span>`;
        }

        el.hcBody.innerHTML = `
          <div style="display:grid;grid-template-columns:minmax(280px,1.15fr) minmax(260px,1fr);gap:12px;align-items:start;">
            <div>
              ${svgHtml}
              <div style="display:flex;gap:4px;flex-wrap:wrap;margin-top:8px;justify-content:center;">${nodeButtons}</div>
            </div>
            <div style="padding:11px 12px;border-radius:11px;border:2px solid ${sel.color};background:#fffdf6;">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
                <h3 style="margin:0;font-size:1.05rem;">${sel.icon} ${sel.name}</h3>
                <span style="font-size:0.72rem;font-weight:bold;color:${alignColor};">TIER ${sel.tier} · ${alignLabel}</span>
              </div>
              <p class="muted" style="margin:5px 0 8px;font-size:0.78rem;font-style:italic;">${sel.lore}</p>
              <div style="font-size:0.78rem;padding:6px 8px;border-radius:8px;background:#fff8e4;border:1px solid #e2c992;margin-bottom:7px;">
                <b>Stats:</b> ${statPills}
              </div>
              <div style="font-size:0.78rem;padding:6px 8px;border-radius:8px;background:#f4f0ff;border:1px solid #d0bfff;margin-bottom:7px;">
                <b>⚡ 2.5D Signature Trait — ${sel.trait.name}:</b><br>
                <span style="color:#4a3d63;">${sel.trait.desc}</span>
              </div>
              <div style="font-size:0.78rem;padding:6px 8px;border-radius:8px;background:#ebfbee;border:1px solid #b2f2bb;margin-bottom:8px;">
                <b>🔗 Mastery Chain Ability — ${sel.chain.icon} ${sel.chain.name}:</b> ${sel.isMastered ? '<span style="color:#2b8a3e;font-weight:bold;">UNLOCKED ★</span>' : '<span class="muted">(Unlock at 100 Class XP)</span>'}<br>
                <span style="color:#2d5a3b;">${sel.chain.desc}</span>
              </div>
              <div style="margin-bottom:9px;">
                <div style="display:flex;justify-content:space-between;font-size:0.74rem;margin-bottom:3px;">
                  <span><b>Class Mastery XP</b></span>
                  <span>${sel.xp}/${sel.maxXp}${sel.isMastered ? ' ★ MASTERED' : ''}</span>
                </div>
                <div style="height:8px;border-radius:5px;background:rgba(74,54,34,0.14);overflow:hidden;">
                  <div style="height:100%;width:${xpPct}%;background:${sel.color};"></div>
                </div>
              </div>
              <div style="font-size:0.72rem;color:#6e5a47;margin-bottom:8px;">
                Wallet: ✨ <b>${state.spiritCoins || 0}</b> Spirit Coins · 🌌 <b>${starPts.available} ★</b> Starlight · Hero <b>Lv.${(state.hero && state.hero.level) || 1}</b>
              </div>
              <div>${actionBtnsHtml}</div>
            </div>
          </div>
        `;

        el.hcBody.querySelectorAll('[data-class-node]').forEach((g) => {
          g.onclick = () => {
            hcSelectedClassId = g.dataset.classNode;
            audio.playSwap();
            renderHeroClassesModal();
          };
        });
        el.hcBody.querySelectorAll('[data-hc-pick]').forEach((btn) => {
          btn.onclick = () => {
            hcSelectedClassId = btn.dataset.hcPick;
            audio.playSwap();
            renderHeroClassesModal();
          };
        });
        el.hcBody.querySelectorAll('[data-hc-equip]').forEach((btn) => {
          btn.onclick = () => {
            const res = LandMake.equipHeroClass(state, btn.dataset.hcEquip);
            if (res.ok) {
              audio.playResonance();
              showToast(`⚜ Equipped Class: ${res.cls.icon} ${res.cls.name}!`);
              renderHomeHub();
              renderTopStatus();
              autoSave();
              renderHeroClassesModal();
            } else {
              showToast(res.reason);
            }
          };
        });
        const wireUnlock = (attr, mode) => {
          el.hcBody.querySelectorAll(`[${attr}]`).forEach((btn) => {
            btn.onclick = () => {
              const cid = btn.getAttribute(attr);
              const res = LandMake.unlockHeroClass(state, cid, mode);
              if (res.ok) {
                audio.playVictory();
                showToast(`⚜ CLASS CHANGE! Ascended to ${res.cls.icon} ${res.cls.name} (Tier ${res.cls.tier})!`);
                renderHomeHub();
                renderTopStatus();
                autoSave();
                renderHeroClassesModal();
              } else {
                showToast(res.reason);
              }
            };
          });
        };
        wireUnlock('data-hc-unlock-coins', 'coins');
        wireUnlock('data-hc-unlock-stars', 'starlight');
      } else if (hcActiveTab === 'chains') {
        const slotCards = [0, 1].map((idx) => {
          const chId = sum.equippedChains[idx];
          const ch = chId && HeroClasses.CHAIN_BY_ID[chId];
          return `
            <div style="padding:9px 11px;border-radius:10px;border:2px solid ${ch ? ch.color : '#d5bd8a'};background:${ch ? '#fffdf2' : '#f7f1e1'};display:flex;justify-content:space-between;align-items:center;gap:8px;">
              <div>
                <div style="font-size:0.72rem;font-weight:bold;color:#7a654a;">CHAIN SLOT ${idx + 1}</div>
                <div style="font-weight:bold;font-size:0.9rem;">${ch ? `${ch.icon} ${ch.name}` : 'Empty Chain Slot'}</div>
                <div class="muted" style="font-size:0.76rem;">${ch ? ch.desc : 'Master any class (100 XP) and equip its passive here.'}</div>
              </div>
              ${ch ? `<button class="btn" data-hc-clear-chain="${idx}" style="padding:4px 9px;font-size:0.74rem;">Clear</button>` : ''}
            </div>
          `;
        }).join('');

        const chainRows = sum.classes.map((c) => {
          const ch = c.chain;
          const slot0 = sum.equippedChains[0] === ch.id;
          const slot1 = sum.equippedChains[1] === ch.id;
          const btns = c.isMastered
            ? `<div style="display:flex;gap:5px;flex-shrink:0;">
                <button class="btn ${slot0 ? 'btn-primary' : ''}" data-hc-chain-slot="0" data-hc-chain-id="${ch.id}" style="padding:4px 8px;font-size:0.74rem;">${slot0 ? '✓ Slot 1' : 'Slot 1'}</button>
                <button class="btn ${slot1 ? 'btn-primary' : ''}" data-hc-chain-slot="1" data-hc-chain-id="${ch.id}" style="padding:4px 8px;font-size:0.74rem;">${slot1 ? '✓ Slot 2' : 'Slot 2'}</button>
               </div>`
            : `<span class="muted" style="font-size:0.74rem;flex-shrink:0;">🔒 ${c.xp}/${c.maxXp} XP</span>`;
          return `
            <div style="padding:8px 10px;border-radius:9px;border:1.5px solid ${c.isMastered ? c.color : '#dec99c'};background:${c.isMastered ? '#fffdf6' : '#f5efe0'};display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:6px;">
              <div>
                <b>${ch.icon} ${ch.name}</b> <span class="muted" style="font-size:0.74rem;">(from ${c.icon} ${c.name})</span><br>
                <small style="color:#5b4a38;">${ch.desc}</small>
              </div>
              ${btns}
            </div>
          `;
        }).join('');

        el.hcBody.innerHTML = `
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:10px;">${slotCards}</div>
          <div class="muted" style="font-size:0.76rem;margin-bottom:6px;"><b>All 9 Shareable Class Chain Abilities</b> (Mix Light &amp; Dark passives freely!):</div>
          ${chainRows}
        `;

        el.hcBody.querySelectorAll('[data-hc-clear-chain]').forEach((btn) => {
          btn.onclick = () => {
            LandMake.equipClassChainAbility(state, Number(btn.dataset.hcClearChain), null);
            audio.playSwap();
            renderHomeHub();
            renderTopStatus();
            autoSave();
            renderHeroClassesModal();
          };
        });
        el.hcBody.querySelectorAll('[data-hc-chain-slot]').forEach((btn) => {
          btn.onclick = () => {
            const slotIdx = Number(btn.dataset.hcChainSlot);
            const chId = btn.dataset.hcChainId;
            const res = LandMake.equipClassChainAbility(state, slotIdx, chId);
            if (res.ok) {
              audio.playResonance();
              showToast(`🔗 Equipped ${res.chain.icon} ${res.chain.name} in Chain Slot ${slotIdx + 1}!`);
              renderHomeHub();
              renderTopStatus();
              autoSave();
              renderHeroClassesModal();
            } else {
              showToast(res.reason);
            }
          };
        });
      } else {
        const msRows = sum.milestones.map((m) => `
          <div style="padding:10px 12px;border-radius:10px;border:2px solid ${m.unlocked ? '#2f9e44' : '#d5bd8a'};background:${m.unlocked ? '#ebfbee' : '#fffdf6'};margin-bottom:8px;">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <b>${m.icon} ${m.title}</b>
              <span style="font-size:0.76rem;font-weight:bold;color:${m.unlocked ? '#2b8a3e' : '#7a654a'};">${m.unlocked ? '✓ ACTIVE' : `${sum.mastered.length}/${m.reqMastered} Mastered`}</span>
            </div>
            <div class="muted" style="font-size:0.78rem;margin-top:3px;">${m.desc}</div>
          </div>
        `).join('');
        el.hcBody.innerHTML = `
          <div style="font-size:0.82rem;margin-bottom:8px;">Fight battles with any equipped class to earn <b>Class XP</b> (100 XP = Mastered). Mastery Milestones stack permanently across all classes!</div>
          ${msRows}
        `;
      }
    }

    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  function openHeroClassesModal(tab) {
    if (!el.heroClassesModal || !HeroClasses) return;
    if (tab) hcActiveTab = tab;
    closeAllOverlayModalsForCombat(el.heroClassesModal);
    audio.playSwap();
    renderHeroClassesModal();
    el.heroClassesModal.classList.remove('hidden');
    audio.duckMusic(true);
    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  function closeHeroClassesModal() {
    if (!el.heroClassesModal || el.heroClassesModal.classList.contains('hidden')) return;
    el.heroClassesModal.classList.add('hidden');
    audio.duckMusic(false);
    renderHomeHub();
    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  if (el.btnHeroClasses) el.btnHeroClasses.onclick = () => openHeroClassesModal('tree');
  if (el.btnHcClose) el.btnHcClose.onclick = () => closeHeroClassesModal();

  // ==================== ELEMENTAL SPELLWEAVING & 8-SPIRIT COMBAT GRIMOIRE MODAL ====================
  let sgActiveTab = 'wheel';
  let sgSelectedSpellId = 'wisp_solar_lance';

  function renderSpellGrimoireModal() {
    if (!el.spellGrimoireModal || !SpellGrimoire || !LandMake.summarizeSpellGrimoire) return;
    const sum = LandMake.summarizeSpellGrimoire(state);
    if (!sum) return;
    const b = sum.bonuses;
    const activeCls = HeroClasses && b.activeClassId && HeroClasses.CLASS_BY_ID[b.activeClassId];
    const isLightCaster = b.activeClassId === 'lumina_sage' || b.activeClassId === 'mana_sovereign';
    const isAstral = b.activeClassId === 'astral_nemesis';
    const clsNote = isLightCaster
      ? `<span style="color:#b45309;font-weight:bold;">✨ ${activeCls.icon} ${activeCls.name} Synergy: -25% ST Cost &amp; +20% Spell Power!</span>`
      : isAstral
        ? `<span style="color:#6d28d9;font-weight:bold;">🌌 ${activeCls.icon} ${activeCls.name} Synergy: +40% Spellweave Combo Bonus &amp; +15% Spell Power!</span>`
        : `<span class="muted">Tip: Ascend to Lumina Sage / Mana Sovereign (-25% ST, +20% Power) or Astral Nemesis (+40% Spellweave!)</span>`;

    if (el.sgSummary) {
      el.sgSummary.innerHTML =
        `Unlocked: <b>${b.unlockedCount}/${b.totalSpells}</b> · Mastered (Rank III): <b>${b.masteredCount}/${b.totalSpells}</b> · ` +
        `Casts: <b>${sum.totalCasts}</b> · Spellweaves: <b>${sum.totalSpellweaves}</b> · ` +
        `Gold: <b>${state.gold || 0}g</b> · Coins: <b>${state.spiritCoins || 0} 🪙</b><br>${clsNote}`;
    }

    if (el.sgTabs) {
      const tabs = [
        { id: 'wheel', label: `🔮 8-Spirit Spellwheel${sum.upgradeableCount > 0 ? ` (${sum.upgradeableCount}★)` : ''}` },
        { id: 'pairs', label: `✨ Spellweave Pairs (${SpellGrimoire.SPELLWEAVE_PAIRS.length})` },
        { id: 'milestones', label: `🏆 Archmage Mastery (${sum.milestones.filter((m) => m.unlocked).length}/3)` },
      ];
      el.sgTabs.innerHTML = tabs.map((t) =>
        `<button class="btn${sgActiveTab === t.id ? ' btn-primary' : ''}" data-sg-tab="${t.id}" style="font-size:0.78rem;padding:5px 10px;">${t.label}</button>`
      ).join('');
      el.sgTabs.querySelectorAll('[data-sg-tab]').forEach((btn) => {
        btn.onclick = () => {
          sgActiveTab = btn.dataset.sgTab;
          audio.playSwap();
          renderSpellGrimoireModal();
        };
      });
    }

    if (!el.sgBody) return;

    if (sgActiveTab === 'wheel') {
      const selSpell = sum.spells.find((s) => s.id === sgSelectedSpellId) || sum.spells[0];
      sgSelectedSpellId = selSpell.id;
      const svgHtml = SpellGrimoire.buildSpellwheelSvg(state, sgSelectedSpellId);

      const slotCards = [0, 1].map((idx) => {
        const eq = b.equipped[idx];
        const keyHint = idx === 0 ? '[6] / LB+X' : '[7] / LB+Y';
        return `
          <div style="padding:8px 10px;border-radius:10px;border:2px solid ${eq ? eq.color : '#d5bd8a'};background:${eq ? '#fffdf2' : '#f5efe0'};display:flex;justify-content:space-between;align-items:center;gap:6px;">
            <div>
              <div style="font-size:0.7rem;font-weight:bold;color:#7a654a;">COMBAT SLOT ${idx === 0 ? 'A' : 'B'} · ${keyHint}</div>
              <div style="font-weight:bold;font-size:0.86rem;">${eq ? `${eq.icon} ${eq.name} <small>(Rk ${eq.rank})</small>` : 'Empty Spell Slot'}</div>
              <div class="muted" style="font-size:0.72rem;">${eq ? `${eq.stCost} ST · ${eq.cooldown}s CD · ${eq.powerMult}x Power` : 'Select an unlocked spell below and bind it.'}</div>
            </div>
            ${eq ? `<button class="btn" data-sg-clear-slot="${idx}" style="padding:3px 8px;font-size:0.72rem;">Clear</button>` : ''}
          </div>
        `;
      }).join('');

      const rankStars = selSpell.unlocked ? '★'.repeat(selSpell.rank) + '☆'.repeat(SpellGrimoire.MAX_RANK - selSpell.rank) : '🔒 Locked';
      const getSpiritLabel = (sid) =>
        (Schemas.MANA_SPIRIT_META && Schemas.MANA_SPIRIT_META[sid] && Schemas.MANA_SPIRIT_META[sid].name) ||
        (sid ? sid[0].toUpperCase() + sid.slice(1) : 'Mana');
      const selSpiritName = getSpiritLabel(selSpell.spiritId);
      const essHave = (state.spiritEssences && state.spiritEssences[selSpell.spiritId]) || 0;
      const nextAction = selSpell.mastered
        ? '<span style="color:#2b8a3e;font-weight:bold;font-size:0.8rem;">👑 MAX RANK III MASTERED</span>'
        : `<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px;">
            <button class="btn ${selSpell.canPayEssence ? 'btn-primary' : ''}" data-sg-upgrade-ess="${selSpell.id}" ${selSpell.canPayEssence ? '' : 'disabled'} style="font-size:0.75rem;padding:5px 10px;">
              ${selSpell.unlocked ? `⬆ Rank ${selSpell.rank + 1}` : '✨ Unlock'} (${selSpell.nextCost.essences} ${selSpiritName} Essence [${essHave}] + ${selSpell.nextCost.gold}g)
            </button>
            <button class="btn ${selSpell.canPayCoins ? 'btn-primary' : ''}" data-sg-upgrade-coins="${selSpell.id}" ${selSpell.canPayCoins ? '' : 'disabled'} style="font-size:0.75rem;padding:5px 10px;">
              🪙 ${selSpell.unlocked ? `Rank ${selSpell.rank + 1}` : 'Unlock'} (${selSpell.nextCost.coins} Coins)
            </button>
          </div>`;

      const bindBtns = selSpell.unlocked
        ? `<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:7px;">
            <button class="btn ${selSpell.slotIndex === 0 ? 'btn-primary' : ''}" data-sg-bind-slot="0" data-sg-spell="${selSpell.id}" style="font-size:0.75rem;padding:4px 10px;">${selSpell.slotIndex === 0 ? '✓ Bound to Slot A [6]' : 'Bind Slot A [6]'}</button>
            <button class="btn ${selSpell.slotIndex === 1 ? 'btn-primary' : ''}" data-sg-bind-slot="1" data-sg-spell="${selSpell.id}" style="font-size:0.75rem;padding:4px 10px;">${selSpell.slotIndex === 1 ? '✓ Bound to Slot B [7]' : 'Bind Slot B [7]'}</button>
          </div>`
        : '';

      const quickList = sum.spells.map((sp) => {
        const isSel = sp.id === selSpell.id;
        const slotLbl = sp.slotIndex === 0 ? ' [A]' : sp.slotIndex === 1 ? ' [B]' : '';
        return `<button class="btn${isSel ? ' btn-primary' : ''}" data-sg-select="${sp.id}" style="font-size:0.74rem;padding:4px 8px;border-color:${sp.unlocked ? sp.color : '#cbb68c'};">${sp.icon} ${getSpiritLabel(sp.spiritId)}${sp.unlocked ? ` R${sp.rank}` : ' 🔒'}${slotLbl}${sp.canUpgrade ? ' ★' : ''}</button>`;
      }).join('');

      el.sgBody.innerHTML = `
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:9px;">${slotCards}</div>
        <div style="display:flex;gap:5px;flex-wrap:wrap;margin-bottom:9px;">${quickList}</div>
        <div style="display:grid;grid-template-columns:minmax(260px,360px) 1fr;gap:12px;align-items:start;">
          <div>${svgHtml}</div>
          <div style="padding:11px 13px;border-radius:11px;border:2px solid ${selSpell.color};background:#fffdf6;">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
              <b style="font-size:1.02rem;">${selSpell.icon} ${selSpell.name}</b>
              <span style="font-size:0.8rem;font-weight:bold;color:#b45309;">${rankStars}</span>
            </div>
            <div class="muted" style="font-size:0.74rem;margin:2px 0 6px;">Spirit: <b>${selSpiritName}</b> · Role: <b>${selSpell.role}</b> · Essence: <b>${selSpiritName}</b> (Have: ${essHave})</div>
            <div style="font-size:0.82rem;margin-bottom:8px;">${selSpell.desc}</div>
            <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-bottom:8px;font-size:0.75rem;text-align:center;">
              <div style="padding:5px;border-radius:7px;background:#f7eed9;"><b>${selSpell.computed.stCost} ST</b><br><span class="muted">Cost</span></div>
              <div style="padding:5px;border-radius:7px;background:#f7eed9;"><b>${selSpell.computed.cooldown}s</b><br><span class="muted">Cooldown</span></div>
              <div style="padding:5px;border-radius:7px;background:#f7eed9;"><b>${selSpell.computed.powerMult}x</b><br><span class="muted">Power</span></div>
            </div>
            ${selSpell.computed.healAmt ? `<div style="font-size:0.76rem;color:#2b8a3e;margin-bottom:4px;">💚 Heals <b>+${selSpell.computed.healAmt} HP</b> to Hero &amp; Companion on cast.</div>` : ''}
            ${selSpell.computed.invulnSec ? `<div style="font-size:0.76rem;color:#b45309;margin-bottom:4px;">🛡 Grants <b>${selSpell.computed.invulnSec}s</b> Golden Aegis invulnerability.</div>` : ''}
            <div style="font-size:0.74rem;color:#6d28d9;margin-bottom:6px;">⚡ Chain into another Spell within 4s for <b>+${Math.round((selSpell.computed.spellweaveMult - 1) * 100)}% Spellweave Combo</b>!</div>
            ${bindBtns}
            ${nextAction}
          </div>
        </div>
      `;

      el.sgBody.querySelectorAll('[data-spell-node]').forEach((node) => {
        node.onclick = () => {
          sgSelectedSpellId = node.getAttribute('data-spell-node');
          audio.playSwap();
          renderSpellGrimoireModal();
        };
      });
      el.sgBody.querySelectorAll('[data-sg-select]').forEach((btn) => {
        btn.onclick = () => {
          sgSelectedSpellId = btn.dataset.sgSelect;
          audio.playSwap();
          renderSpellGrimoireModal();
        };
      });
      el.sgBody.querySelectorAll('[data-sg-clear-slot]').forEach((btn) => {
        btn.onclick = () => {
          LandMake.bindSpellSlot(state, Number(btn.dataset.sgClearSlot), null);
          audio.playSwap();
          autoSave();
          renderHomeHub();
          renderSpellGrimoireModal();
        };
      });
      el.sgBody.querySelectorAll('[data-sg-bind-slot]').forEach((btn) => {
        btn.onclick = () => {
          const slotIdx = Number(btn.dataset.sgBindSlot);
          const res = LandMake.bindSpellSlot(state, slotIdx, btn.dataset.sgSpell);
          if (res.ok) {
            audio.playResonance();
            showToast(`🔮 Bound ${res.spell.icon} ${res.spell.name} to Slot ${slotIdx === 0 ? 'A [6]' : 'B [7]'}!`);
            autoSave();
            renderHomeHub();
            renderTopStatus();
            renderSpellGrimoireModal();
          } else {
            showToast(res.reason);
          }
        };
      });
      const wireUpgrade = (attr, mode) => {
        el.sgBody.querySelectorAll(`[${attr}]`).forEach((btn) => {
          btn.onclick = () => {
            const res = LandMake.upgradeOrUnlockSpell(state, btn.getAttribute(attr), mode);
            if (res.ok) {
              audio.playVictory();
              showToast(`🔮 ${res.spell.icon} ${res.spell.name} ${res.rank === 1 ? 'UNLOCKED' : `upgraded to Rank ${res.rank}`}!`);
              autoSave();
              renderHomeHub();
              renderTopStatus();
              renderSpellGrimoireModal();
            } else {
              showToast(res.reason);
            }
          };
        });
      };
      wireUpgrade('data-sg-upgrade-ess', 'essence');
      wireUpgrade('data-sg-upgrade-coins', 'coins');
    } else if (sgActiveTab === 'pairs') {
      const slotA = sum.equippedSlots[0];
      const slotB = sum.equippedSlots[1];
      const activePair = SpellGrimoire.findSpellweavePair(slotA, slotB);
      const pairRows = SpellGrimoire.SPELLWEAVE_PAIRS.map((p) => {
        const spA = SpellGrimoire.SPELL_BY_ID[p.a];
        const spB = SpellGrimoire.SPELL_BY_ID[p.b];
        const isEq = activePair && activePair.name === p.name;
        const canEquip = (state.spellGrimoire && state.spellGrimoire.ranks[p.a] >= 1) && (state.spellGrimoire && state.spellGrimoire.ranks[p.b] >= 1);
        return `
          <div style="padding:10px 12px;border-radius:10px;border:2px solid ${isEq ? p.color : '#d5bd8a'};background:${isEq ? '#fff9e6' : '#fffdf6'};margin-bottom:8px;display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
            <div>
              <b>${p.icon} ${p.name}</b> ${isEq ? '<span style="color:#b45309;font-size:0.74rem;font-weight:bold;">★ EQUIPPED</span>' : ''}
              <div style="font-size:0.76rem;margin-top:2px;">${spA.icon} <b>${spA.name}</b> + ${spB.icon} <b>${spB.name}</b></div>
              <div class="muted" style="font-size:0.74rem;">${p.desc}</div>
            </div>
            ${canEquip
              ? `<button class="btn ${isEq ? '' : 'btn-primary'}" data-sg-equip-pair-a="${p.a}" data-sg-equip-pair-b="${p.b}" style="font-size:0.74rem;padding:5px 10px;">${isEq ? '✓ Active Pair' : '⚡ Bind Pair A+B'}</button>`
              : '<span class="muted" style="font-size:0.72rem;">Unlock both spells</span>'}
          </div>
        `;
      }).join('');
      el.sgBody.innerHTML = `
        <div style="font-size:0.8rem;margin-bottom:8px;">Cast Slot A (<kbd>6</kbd> / <b>LB+X</b>) then Slot B (<kbd>7</kbd> / <b>LB+Y</b>) within <b>4.0 seconds</b> to trigger <b>Spellweave Resonance</b> (+25% power, or +40% as Astral Nemesis)!</div>
        ${pairRows}
      `;
      el.sgBody.querySelectorAll('[data-sg-equip-pair-a]').forEach((btn) => {
        btn.onclick = () => {
          LandMake.bindSpellSlot(state, 0, btn.dataset.sgEquipPairA);
          LandMake.bindSpellSlot(state, 1, btn.dataset.sgEquipPairB);
          audio.playResonance();
          showToast('✨ Spellweave Pair bound to Slots A [6] & B [7]!');
          autoSave();
          renderHomeHub();
          renderSpellGrimoireModal();
        };
      });
    } else {
      const msRows = sum.milestones.map((m) => `
        <div style="padding:10px 12px;border-radius:10px;border:2px solid ${m.unlocked ? '#2f9e44' : '#d5bd8a'};background:${m.unlocked ? '#ebfbee' : '#fffdf6'};margin-bottom:8px;">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <b>${m.icon} ${m.title}</b>
            <span style="font-size:0.76rem;font-weight:bold;color:${m.unlocked ? '#2b8a3e' : '#7a654a'};">${m.unlocked ? '✓ ACTIVE' : 'Locked'}</span>
          </div>
          <div class="muted" style="font-size:0.78rem;margin-top:3px;">${m.desc}</div>
        </div>
      `).join('');
      el.sgBody.innerHTML = `
        <div style="font-size:0.8rem;margin-bottom:8px;">Unlocking &amp; mastering Mana Spirit Spells permanently strengthens your Hero across all Lands, Spires, and Trials!</div>
        ${msRows}
      `;
    }

    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  function openSpellGrimoireModal(tab) {
    if (!el.spellGrimoireModal || !SpellGrimoire) return;
    if (tab) sgActiveTab = tab;
    closeAllOverlayModalsForCombat(el.spellGrimoireModal);
    audio.playSwap();
    renderSpellGrimoireModal();
    el.spellGrimoireModal.classList.remove('hidden');
    audio.duckMusic(true);
    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  function closeSpellGrimoireModal() {
    if (!el.spellGrimoireModal || el.spellGrimoireModal.classList.contains('hidden')) return;
    el.spellGrimoireModal.classList.add('hidden');
    audio.duckMusic(false);
    renderHomeHub();
    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  if (el.btnSpellGrimoire) el.btnSpellGrimoire.onclick = () => openSpellGrimoireModal('wheel');
  if (el.btnSgClose) el.btnSgClose.onclick = () => closeSpellGrimoireModal();

  // ==================== BOSS SOUL ECHOES & ASPECT RINGS MODAL ====================
  let bsActiveTab = 'ring';
  let bsFamilyFilter = 'all';

  function renderBossSoulsModal() {
    if (!el.bossSoulsModal || !BossSouls || !LandMake.summarizeBossSouls) return;
    const sum = LandMake.summarizeBossSouls(state);
    if (!sum) return;
    const b = sum.bonuses;

    if (el.bsSummary) {
      const resTxt = b.activeResonances.length > 0
        ? b.activeResonances.map((r) => `${r.icon} ${r.name}`).join(' · ')
        : 'None active (pair 2+ matching family or Light+Dark!)';
      el.bsSummary.innerHTML =
        `Attuned: <b>${b.unlockedCount}/20</b> · Mastered (Rank III): <b>${b.masteredCount}/20</b> · ` +
        `Combat Procs: <b>${sum.totalProcs}</b> · Ring Bonuses: <b>+${b.atkBonus} ATK, +${b.hpBonus} HP, +${b.bossDmgPct}% Boss</b><br>` +
        `Active Resonances: <b>${resTxt}</b>`;
    }

    if (el.bsTabs) {
      const tabs = [
        { id: 'ring', label: `💍 Aspect Ring & 20 Bosses${sum.badgeCount > 0 ? ` (${sum.badgeCount}★)` : ''}` },
        { id: 'resonances', label: `✨ Ring Resonances (${b.activeResonances.length}/6)` },
        { id: 'milestones', label: `👑 Soulbinder Milestones (${sum.milestones.filter((m) => m.unlocked).length}/3)` },
      ];
      el.bsTabs.innerHTML = tabs.map((t) =>
        `<button class="btn${bsActiveTab === t.id ? ' btn-primary' : ''}" data-bs-tab="${t.id}" style="font-size:0.78rem;padding:5px 10px;">${t.label}</button>`
      ).join('');
      el.bsTabs.querySelectorAll('[data-bs-tab]').forEach((btn) => {
        btn.onclick = () => {
          bsActiveTab = btn.dataset.bsTab;
          audio.playSwap();
          renderBossSoulsModal();
        };
      });
    }

    if (!el.bsBody) return;

    if (bsActiveTab === 'ring') {
      const svgHtml = BossSouls.buildAspectRingSvg(state);
      const slotDefs = [
        { type: 'major', title: 'MAJOR ASPECT (Reactive Trigger)', soul: b.majorSoul, hint: 'Fires its signature Boss Power in 2.5D combat + 50% minor stats!' },
        { type: 'minor0', title: 'MINOR ECHO I (Full Passive)', soul: b.minorSouls[0], hint: 'Grants 100% minor stats & fuels Ring Resonances.' },
        { type: 'minor1', title: 'MINOR ECHO II (Full Passive)', soul: b.minorSouls[1], hint: 'Grants 100% minor stats & fuels Ring Resonances.' },
      ];
      const slotHtml = slotDefs.map((sl) => {
        const s = sl.soul;
        const trig = s && BossSouls.TRIGGER_META[s.trigger];
        return `
          <div style="padding:8px 10px;border-radius:10px;border:2px solid ${s ? s.color : '#d5bd8a'};background:${s ? '#fffdf3' : '#f5efe0'};display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:7px;">
            <div>
              <div style="font-size:0.69rem;font-weight:bold;color:#7a654a;">${sl.title}</div>
              <div style="font-weight:bold;font-size:0.86rem;">${s ? `${s.icon} ${s.name} <small>(Rk ${s.rank})</small>` : 'Empty Socket'}</div>
              <div class="muted" style="font-size:0.72rem;">${s ? (sl.type === 'major' ? `[${trig ? trig.label : 'PROC'} · ${s.cd}s CD] ${s.majorName}: ${s.majorDesc}` : s.minorDesc) : sl.hint}</div>
            </div>
            ${s ? `<button class="btn" data-bs-clear="${sl.type}" style="padding:3px 8px;font-size:0.72rem;flex-shrink:0;">Clear</button>` : ''}
          </div>
        `;
      }).join('');

      const filterBtns = [
        { id: 'all', label: `All (${b.unlockedCount}/20)` },
        ...BossSouls.FAMILIES.map((f) => ({
          id: f.id,
          label: `${f.icon} ${f.name.split(' ')[0]} (${sum.souls.filter((s) => s.family === f.id && s.unlocked).length}/5)`,
        })),
      ].map((fp) =>
        `<button class="btn${bsFamilyFilter === fp.id ? ' btn-primary' : ''}" data-bs-fam="${fp.id}" style="font-size:0.73rem;padding:4px 9px;">${fp.label}</button>`
      ).join('');

      const visibleSouls = bsFamilyFilter === 'all'
        ? sum.souls
        : sum.souls.filter((s) => s.family === bsFamilyFilter);

      const cardsHtml = visibleSouls.map((s) => {
        const fam = BossSouls.FAMILY_BY_ID[s.family];
        const trig = BossSouls.TRIGGER_META[s.trigger];
        const stars = s.unlocked ? '★'.repeat(s.rank) + '☆'.repeat(BossSouls.MAX_RANK - s.rank) : '🔒 Undefeated';
        const slotTag = s.slot === 'major' ? '👑 MAJOR' : s.slot === 'minor0' ? '💍 MINOR I' : s.slot === 'minor1' ? '💍 MINOR II' : '';
        const essHave = (state.essences && state.essences[s.element]) || 0;
        const equipControls = s.unlocked
          ? `<div style="display:flex;gap:4px;flex-wrap:wrap;margin-top:6px;">
              <button class="btn${s.slot === 'major' ? ' btn-primary' : ''}" data-bs-equip-slot="major" data-bs-id="${s.id}" style="font-size:0.7rem;padding:3px 7px;">${s.slot === 'major' ? '✓ Major' : 'Major'}</button>
              <button class="btn${s.slot === 'minor0' ? ' btn-primary' : ''}" data-bs-equip-slot="minor0" data-bs-id="${s.id}" style="font-size:0.7rem;padding:3px 7px;">${s.slot === 'minor0' ? '✓ Minor I' : 'Minor I'}</button>
              <button class="btn${s.slot === 'minor1' ? ' btn-primary' : ''}" data-bs-equip-slot="minor1" data-bs-id="${s.id}" style="font-size:0.7rem;padding:3px 7px;">${s.slot === 'minor1' ? '✓ Minor II' : 'Minor II'}</button>
            </div>`
          : `<div class="muted" style="font-size:0.71rem;margin-top:5px;">⚔ Defeat <b>${s.name}</b> once (Dungeon, Rematch, Spire or Boss Rush) to auto-attune!</div>`;

        const synthControls = s.unlocked && !s.mastered && s.nextCost
          ? `<div style="display:flex;gap:4px;flex-wrap:wrap;margin-top:5px;">
              <button class="btn${s.canPayEssence ? ' btn-primary' : ''}" data-bs-synth-ess="${s.id}" ${s.canPayEssence ? '' : 'disabled'} style="font-size:0.69rem;padding:3px 7px;">⬆ Rk ${s.rank + 1} (${s.nextCost.gold}g + ${s.nextCost.essenceQty} ${s.element} [${essHave}])</button>
              <button class="btn${s.canPayCoins ? ' btn-primary' : ''}" data-bs-synth-coins="${s.id}" ${s.canPayCoins ? '' : 'disabled'} style="font-size:0.69rem;padding:3px 7px;">🪙 ${s.nextCost.coins} Coins</button>
              <span class="muted" style="font-size:0.68rem;align-self:center;">or ${s.kills}/${s.nextCost.reqKills} kills</span>
            </div>`
          : s.mastered
            ? '<div style="font-size:0.71rem;color:#2b8a3e;font-weight:bold;margin-top:4px;">👑 MAX RANK III MASTERED</div>'
            : '';

        return `
          <div style="padding:9px 10px;border-radius:10px;border:2px solid ${s.slot ? s.color : s.unlocked ? '#c9b07e' : '#dcd0b8'};background:${s.unlocked ? '#fffdf7' : '#f3ece0'};opacity:${s.unlocked ? '1' : '0.84'};display:flex;gap:9px;align-items:flex-start;">
            <img src="${s.portrait}" alt="${s.name}" style="width:52px;height:52px;border-radius:8px;object-fit:cover;border:2px solid ${s.color};flex-shrink:0;filter:${s.unlocked ? 'none' : 'grayscale(85%) brightness(0.75)'};" />
            <div style="flex:1;min-width:0;">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;">
                <b style="font-size:0.84rem;">${s.icon} ${s.name}</b>
                <span style="font-size:0.72rem;font-weight:bold;color:#b45309;">${stars} ${slotTag}</span>
              </div>
              <div class="muted" style="font-size:0.7rem;">${fam ? fam.icon + ' ' + fam.name : ''} · Kills: <b>${s.kills}</b> · Major [${trig ? trig.label : 'PROC'} ${s.scaled.cd}s]: <b>${s.majorName}</b></div>
              <div style="font-size:0.72rem;margin-top:2px;"><b>Major:</b> ${s.majorDesc}</div>
              <div class="muted" style="font-size:0.71rem;"><b>Minor:</b> ${s.minorDesc}</div>
              ${equipControls}
              ${synthControls}
            </div>
          </div>
        `;
      }).join('');

      el.bsBody.innerHTML = `
        <div style="display:grid;grid-template-columns:minmax(240px,360px) 1fr;gap:12px;align-items:start;margin-bottom:10px;">
          <div>${svgHtml}</div>
          <div>${slotHtml}</div>
        </div>
        <div style="display:flex;gap:5px;flex-wrap:wrap;margin-bottom:8px;">${filterBtns}</div>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(360px,1fr));gap:8px;">${cardsHtml}</div>
      `;

      el.bsBody.querySelectorAll('[data-bs-fam]').forEach((btn) => {
        btn.onclick = () => {
          bsFamilyFilter = btn.dataset.bsFam;
          audio.playSwap();
          renderBossSoulsModal();
        };
      });
      el.bsBody.querySelectorAll('[data-bs-clear]').forEach((btn) => {
        btn.onclick = () => {
          LandMake.equipBossSoul(state, btn.dataset.bsClear, null);
          audio.playSwap();
          autoSave();
          renderHomeHub();
          renderTopStatus();
          renderBossSoulsModal();
        };
      });
      el.bsBody.querySelectorAll('[data-bs-equip-slot]').forEach((btn) => {
        btn.onclick = () => {
          const slotType = btn.dataset.bsEquipSlot;
          const res = LandMake.equipBossSoul(state, slotType, btn.dataset.bsId);
          if (res.ok) {
            audio.playResonance();
            const label = slotType === 'major' ? 'Major Aspect' : slotType === 'minor0' ? 'Minor I' : 'Minor II';
            showToast(`💍 Socketed ${res.soul.icon} ${res.soul.name} into ${label}!`);
            autoSave();
            renderHomeHub();
            renderTopStatus();
            renderBossSoulsModal();
          } else {
            showToast(res.reason);
          }
        };
      });
      const wireSynth = (attr, mode) => {
        el.bsBody.querySelectorAll(`[${attr}]`).forEach((btn) => {
          btn.onclick = () => {
            const res = LandMake.synthesizeBossSoulRank(state, btn.getAttribute(attr), mode);
            if (res.ok) {
              audio.playVictory();
              showToast(`💍 Synthesized ${res.soul.icon} ${res.soul.name} Echo to Rank ${res.rank}/3!`);
              autoSave();
              renderHomeHub();
              renderTopStatus();
              renderBossSoulsModal();
            } else {
              showToast(res.reason);
            }
          };
        });
      };
      wireSynth('data-bs-synth-ess', 'essence');
      wireSynth('data-bs-synth-coins', 'coins');
    } else if (bsActiveTab === 'resonances') {
      const rows = sum.resonances.map((r) => `
        <div style="padding:10px 12px;border-radius:10px;border:2px solid ${r.active ? r.color : '#d5bd8a'};background:${r.active ? '#fff9e6' : '#fffdf6'};margin-bottom:8px;">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <b>${r.icon} ${r.name}</b>
            <span style="font-size:0.76rem;font-weight:bold;color:${r.active ? '#2b8a3e' : '#7a654a'};">${r.active ? '★ ACTIVE' : 'Inactive'}</span>
          </div>
          <div class="muted" style="font-size:0.78rem;margin-top:3px;">${r.desc}</div>
        </div>
      `).join('');
      el.bsBody.innerHTML = `
        <div style="font-size:0.8rem;margin-bottom:8px;">Combine Boss Soul Families or Light/Dark polarities across your 3 Aspect Ring sockets to awaken stacking <b>Ring Resonances</b>!</div>
        ${rows}
      `;
    } else {
      const msRows = sum.milestones.map((m) => `
        <div style="padding:10px 12px;border-radius:10px;border:2px solid ${m.unlocked ? '#2f9e44' : '#d5bd8a'};background:${m.unlocked ? '#ebfbee' : '#fffdf6'};margin-bottom:8px;">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <b>${m.icon} ${m.title}</b>
            <span style="font-size:0.76rem;font-weight:bold;color:${m.unlocked ? '#2b8a3e' : '#7a654a'};">${m.unlocked ? '✓ ACTIVE' : 'Locked'}</span>
          </div>
          <div class="muted" style="font-size:0.78rem;margin-top:3px;">${m.desc}</div>
        </div>
      `).join('');
      el.bsBody.innerHTML = `
        <div style="font-size:0.8rem;margin-bottom:8px;">Collecting &amp; mastering Boss Soul Echoes empowers your Aspect Ring with stacking Soulbinder blessings (active whenever any Boss Soul Echo is socketed)!</div>
        ${msRows}
      `;
    }

    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  function openBossSoulsModal(tab) {
    if (!el.bossSoulsModal || !BossSouls) return;
    if (tab) bsActiveTab = tab;
    if (LandMake.syncBossSoulsFromBestiary) LandMake.syncBossSoulsFromBestiary(state);
    closeAllOverlayModalsForCombat(el.bossSoulsModal);
    audio.playSwap();
    renderBossSoulsModal();
    el.bossSoulsModal.classList.remove('hidden');
    audio.duckMusic(true);
    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  function closeBossSoulsModal() {
    if (!el.bossSoulsModal || el.bossSoulsModal.classList.contains('hidden')) return;
    el.bossSoulsModal.classList.add('hidden');
    audio.duckMusic(false);
    renderHomeHub();
    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  if (el.btnBossSouls) el.btnBossSouls.onclick = () => openBossSoulsModal('ring');
  if (el.btnBsClose) el.btnBsClose.onclick = () => closeBossSoulsModal();

  // ==================== ARMOR & MANTLE SMITHY MODAL ====================
  let armActiveTab = 'forge';

  function renderArmorSmithyModal() {
    if (!el.armorSmithyModal || !ArmorSmithy || !LandMake.summarizeArmorSmithy) return;
    const sum = LandMake.summarizeArmorSmithy(state);
    if (!sum) return;
    const b = sum.bonuses;

    if (el.armSummary) {
      const setTxt = b.activeThreePieceSet
        ? `${b.activeThreePieceSet.icon} 3pc ${b.activeThreePieceSet.name} (${b.activeTraitName})`
        : b.activeSetBonuses.length > 0
          ? `${b.activeSetBonuses[0].set.icon} 2pc ${b.activeSetBonuses[0].set.name}`
          : 'No Set Bonus active (equip 2 or 3 matching pieces!)';
      el.armSummary.innerHTML =
        `Forged: <b>${b.forgedCount}/18</b> · Masterwork (★3): <b>${b.masterworkCount}/18</b> · ` +
        `Stats: <b>+${b.defBonus} DEF, +${b.hpBonus} HP, +${b.atkBonus} ATK</b> · Gold: <b>${state.gold || 0}g</b> · Coins: <b>${state.spiritCoins || 0} 🪙</b><br>` +
        `Active Set: <b>${setTxt}</b>`;
    }

    if (el.armTabs) {
      const tabs = [
        { id: 'forge', label: `🛡 Forge & Equip${sum.forgeableCount > 0 ? ` (${sum.forgeableCount}★)` : ''}` },
        { id: 'sets', label: `✨ 6 Armor Set Bonuses` },
        { id: 'milestones', label: `🔨 Master Armorer (${sum.milestones.filter((m) => m.unlocked).length}/3)` },
      ];
      el.armTabs.innerHTML = tabs.map((t) =>
        `<button class="btn${armActiveTab === t.id ? ' btn-primary' : ''}" data-arm-tab="${t.id}" style="font-size:0.78rem;padding:5px 10px;">${t.label}</button>`
      ).join('');
      el.armTabs.querySelectorAll('[data-arm-tab]').forEach((btn) => {
        btn.onclick = () => {
          armActiveTab = btn.dataset.armTab;
          audio.playSwap();
          renderArmorSmithyModal();
        };
      });
    }

    if (!el.armBody) return;

    if (armActiveTab === 'forge') {
      const svgHtml = ArmorSmithy.buildArmorPaperdollSvg(state);
      const eqSlots = ArmorSmithy.SLOTS.map((sl) => {
        const piece = b.equippedPieces[sl.id];
        return `
          <div style="padding:7px 10px;border-radius:9px;border:2px solid ${piece ? piece.color : '#d5bd8a'};background:${piece ? '#fffdf4' : '#f5efe0'};display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px;">
            <div>
              <div style="font-size:0.68rem;font-weight:bold;color:#7a654a;">${sl.icon} ${sl.label.toUpperCase()}</div>
              <div style="font-weight:bold;font-size:0.84rem;">${piece ? `${piece.icon} ${piece.name} ${'★'.repeat(piece.stars)}` : 'Empty Slot'}</div>
              <div class="muted" style="font-size:0.71rem;">${piece ? `+${piece.def} DEF · +${piece.hp} HP · +${Math.round(piece.resistPct * 0.45)}% ${piece.element} Resist` : 'Forge a piece below to equip.'}</div>
            </div>
            ${piece ? `<button class="btn" data-arm-clear="${sl.id}" style="padding:3px 8px;font-size:0.72rem;">Unequip</button>` : ''}
          </div>
        `;
      }).join('');

      const setCards = sum.sets.map((set) => {
        const matHave = (state.materials && state.materials[set.materialId]) || 0;
        const pieceRows = set.pieces.map((p) => {
          const starsTxt = p.forged ? '★'.repeat(p.stars) + '☆'.repeat(ArmorSmithy.MAX_STARS - p.stars) : 'Unforged';
          const eqBtn = p.forged
            ? `<button class="btn${p.equipped ? ' btn-primary' : ''}" data-arm-equip-slot="${p.slot}" data-arm-piece="${p.id}" style="font-size:0.7rem;padding:3px 7px;">${p.equipped ? '✓ Equipped' : 'Equip'}</button>`
            : '';
          const forgeBtns = p.masterwork
            ? '<span style="font-size:0.7rem;color:#2b8a3e;font-weight:bold;">👑 ★3 MAX</span>'
            : `<button class="btn${p.canPayMaterial ? ' btn-primary' : ''}" data-arm-forge-mat="${p.id}" ${p.canPayMaterial ? '' : 'disabled'} style="font-size:0.69rem;padding:3px 7px;">${p.forged ? `⬆ ★${p.stars + 1}` : '🔨 Forge'} (${p.nextCost.materialQty} ${set.materialLabel} + ${p.nextCost.gold}g)</button>
               <button class="btn${p.canPayCoins ? ' btn-primary' : ''}" data-arm-forge-coins="${p.id}" ${p.canPayCoins ? '' : 'disabled'} style="font-size:0.69rem;padding:3px 7px;">🪙 ${p.nextCost.coins}c</button>`;
          return `
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;padding:6px 8px;border-radius:8px;background:${p.equipped ? '#fff7dc' : '#fffdf7'};border:1.4px solid ${p.equipped ? set.color : '#e2d3b5'};margin-top:5px;flex-wrap:wrap;">
              <div>
                <b style="font-size:0.78rem;">${p.slotIcon} ${p.name}</b> <span style="font-size:0.71rem;color:#b45309;font-weight:bold;">${starsTxt}</span>
                <div class="muted" style="font-size:0.7rem;">+${p.stats.def} DEF · +${p.stats.hp} HP</div>
              </div>
              <div style="display:flex;gap:4px;flex-wrap:wrap;align-items:center;">${eqBtn}${forgeBtns}</div>
            </div>
          `;
        }).join('');

        return `
          <div style="padding:10px 11px;border-radius:11px;border:2px solid ${set.equippedInSet >= 2 ? set.color : '#d5bd8a'};background:#faf4e4;margin-bottom:9px;">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
              <div>
                <b style="font-size:0.92rem;">${set.icon} ${set.name}</b>
                <span class="muted" style="font-size:0.72rem;"> · Tier ${set.tier} · Material: <b>${set.materialLabel}</b> (Have: ${matHave}) · Equipped: <b>${set.equippedInSet}/3</b></span>
              </div>
              ${set.forgedInSet > 0 ? `<button class="btn btn-primary" data-arm-equip-set="${set.id}" style="font-size:0.72rem;padding:4px 9px;">⚡ Equip Set (${set.forgedInSet}/3)</button>` : ''}
            </div>
            <div class="muted" style="font-size:0.71rem;margin-top:2px;"><b>2pc:</b> ${set.twoPieceDesc} · <b>3pc (${set.threePieceTraitName}):</b> ${set.threePieceDesc}</div>
            ${pieceRows}
          </div>
        `;
      }).join('');

      el.armBody.innerHTML = `
        <div style="display:grid;grid-template-columns:minmax(240px,360px) 1fr;gap:12px;align-items:start;margin-bottom:10px;">
          <div>${svgHtml}</div>
          <div>${eqSlots}</div>
        </div>
        ${setCards}
      `;

      el.armBody.querySelectorAll('[data-arm-clear]').forEach((btn) => {
        btn.onclick = () => {
          LandMake.equipArmorPiece(state, btn.dataset.armClear, null);
          audio.playSwap();
          autoSave();
          renderHomeHub();
          renderTopStatus();
          renderArmorSmithyModal();
        };
      });
      el.armBody.querySelectorAll('[data-arm-equip-slot]').forEach((btn) => {
        btn.onclick = () => {
          const res = LandMake.equipArmorPiece(state, btn.dataset.armEquipSlot, btn.dataset.armPiece);
          if (res.ok) {
            audio.playResonance();
            showToast(`🛡 Equipped ${res.piece.icon} ${res.piece.name}!`);
            autoSave();
            renderHomeHub();
            renderTopStatus();
            renderArmorSmithyModal();
          } else showToast(res.reason);
        };
      });
      el.armBody.querySelectorAll('[data-arm-equip-set]').forEach((btn) => {
        btn.onclick = () => {
          const res = LandMake.equipFullArmorSet(state, btn.dataset.armEquipSet);
          if (res.ok) {
            audio.playResonance();
            showToast(`🛡 Equipped ${res.equippedCount}/3 pieces of ${res.set.icon} ${res.set.name}!`);
            autoSave();
            renderHomeHub();
            renderTopStatus();
            renderArmorSmithyModal();
          } else showToast(res.reason);
        };
      });
      const wireForge = (attr, mode) => {
        el.armBody.querySelectorAll(`[${attr}]`).forEach((btn) => {
          btn.onclick = () => {
            const res = LandMake.forgeOrRefineArmorPiece(state, btn.getAttribute(attr), mode);
            if (res.ok) {
              audio.playVictory();
              showToast(`🔨 ${res.stars === 1 ? 'Forged' : `Refined to ★${res.stars}`}: ${res.piece.icon} ${res.piece.name}!`);
              autoSave();
              renderHomeHub();
              renderTopStatus();
              renderArmorSmithyModal();
            } else showToast(res.reason);
          };
        });
      };
      wireForge('data-arm-forge-mat', 'material');
      wireForge('data-arm-forge-coins', 'coins');
    } else if (armActiveTab === 'sets') {
      const rows = sum.sets.map((s) => `
        <div style="padding:10px 12px;border-radius:10px;border:2px solid ${s.equippedInSet >= 3 ? s.color : '#d5bd8a'};background:${s.equippedInSet >= 3 ? '#fff9e6' : '#fffdf6'};margin-bottom:8px;">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <b>${s.icon} ${s.name} (Tier ${s.tier})</b>
            <span style="font-size:0.76rem;font-weight:bold;color:${s.equippedInSet >= 2 ? '#2b8a3e' : '#7a654a'};">${s.equippedInSet}/3 Equipped</span>
          </div>
          <div style="font-size:0.76rem;margin-top:4px;"><b>2-Piece Bonus:</b> ${s.twoPieceDesc}</div>
          <div style="font-size:0.76rem;margin-top:2px;"><b>3-Piece Combat Trait — ${s.threePieceTraitName}:</b> ${s.threePieceDesc}</div>
        </div>
      `).join('');
      el.armBody.innerHTML = rows;
    } else {
      const msRows = sum.milestones.map((m) => `
        <div style="padding:10px 12px;border-radius:10px;border:2px solid ${m.unlocked ? '#2f9e44' : '#d5bd8a'};background:${m.unlocked ? '#ebfbee' : '#fffdf6'};margin-bottom:8px;">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <b>${m.icon} ${m.title}</b>
            <span style="font-size:0.76rem;font-weight:bold;color:${m.unlocked ? '#2b8a3e' : '#7a654a'};">${m.unlocked ? '✓ ACTIVE' : 'Locked'}</span>
          </div>
          <div class="muted" style="font-size:0.78rem;margin-top:3px;">${m.desc}</div>
        </div>
      `).join('');
      el.armBody.innerHTML = `
        <div style="font-size:0.8rem;margin-bottom:8px;">Forging &amp; refining Armor Sets permanently strengthens your Hero's Workshop craft across all adventures!</div>
        ${msRows}
      `;
    }

    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  function openArmorSmithyModal(tab) {
    if (!el.armorSmithyModal || !ArmorSmithy) return;
    if (tab) armActiveTab = tab;
    closeAllOverlayModalsForCombat(el.armorSmithyModal);
    audio.playSwap();
    renderArmorSmithyModal();
    el.armorSmithyModal.classList.remove('hidden');
    audio.duckMusic(true);
    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  function closeArmorSmithyModal() {
    if (!el.armorSmithyModal || el.armorSmithyModal.classList.contains('hidden')) return;
    el.armorSmithyModal.classList.add('hidden');
    audio.duckMusic(false);
    renderHomeHub();
    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  if (el.btnArmorSmithy) el.btnArmorSmithy.onclick = () => openArmorSmithyModal('forge');
  if (el.btnArmClose) el.btnArmClose.onclick = () => closeArmorSmithyModal();

  // ==================== 2v2 GRAND BOSS TAG-TEAM CRUCIBLE MODAL ====================
  let bcActiveTab = 'ladder';

  function launchBossCrucibleMatch(matchId) {
    if (!BossCrucible || !LandMake.buildCrucibleEncounter) return;
    const built = LandMake.buildCrucibleEncounter(state, matchId);
    if (!built || !built.ok) {
      showToast((built && built.reason) || 'Unable to launch Crucible match.');
      return;
    }
    closeAllOverlayModalsForCombat();
    audio.playColiseumStart();
    activeEncounterArtifactId = 'boss_crucible';
    activeCombat = new Combat25D({
      customEncounter: built.encounter,
      worldTier: state.worldTier || 1,
      worldCycle: state.worldCycle || 1,
      instrumentTuning: state.instrumentTuning || {},
      activeAllyMode: state.activeAllyMode || 'pet',
      ngPlusMode: state.ngPlusMode || 'normal',
      tileModifiers: { enemyHpMult: 1.0, enemyAtkMult: 1.0, lootBonusPct: 45, totalMana: 10, dominantElement: built.match.synergyElement || 'light' },
      heroStats: LandMake.getEffectiveHeroStats(state),
      hero: state.hero,
      corral: state.corral,
      golem: state.golem,
      storyGuest: LandMake.getStoryGuestProfile(state),
      orchard: state.orchard,
      alchemySatchel: state.alchemySatchel,
      spellGrimoire: state.spellGrimoire,
      bossSouls: state.bossSouls,
      bondParlor: state.bondParlor,
      geoAcademy: state.geoAcademy,
      niccoloBazaar: state.niccoloBazaar,
      spiritCoins: state.spiritCoins || 0,
      coopEnabled: state.coopEnabled,
      feelSettings: state.feelSettings,
      onRumble: (d, s, w) => gamepadUI && gamepadUI.rumble(d, s, w),
      audio,
    });
    if (!renderer) renderer = new WatercolorRenderer(el.canvas);
    keysDown.clear();
    switchScreen('combat');
  }

  function renderBossCrucibleModal() {
    if (!el.bossCrucibleModal || !BossCrucible || !LandMake.summarizeBossCrucible) return;
    const sum = LandMake.summarizeBossCrucible(state);
    if (!sum) return;
    const b = sum.bonuses;

    if (el.bcSummary) {
      el.bcSummary.innerHTML =
        `Cleared: <b>${b.clearedCount}/8</b> · Gold Medals: <b>🥇 ${b.goldCount}/8</b> · Total Victories: <b>${b.totalClears}</b> · ` +
        `Champion Bonuses: <b>+${b.atkBonus} ATK, +${b.hpBonus} HP, +${b.bossDmgPct}% Boss DMG</b>`;
    }

    if (el.bcTabs) {
      const tabs = [
        { id: 'ladder', label: `⚔ 8-Tier Duo Ladder${sum.unclearedOpenCount > 0 ? ` (${sum.unclearedOpenCount} OPEN)` : ''}` },
        { id: 'milestones', label: `👑 Champion Milestones (${sum.milestones.filter((m) => m.unlocked).length}/3)` },
        { id: 'records', label: `⏱ Personal Records (${b.clearedCount}/8)` },
      ];
      el.bcTabs.innerHTML = tabs.map((t) =>
        `<button class="btn${bcActiveTab === t.id ? ' btn-primary' : ''}" data-bc-tab="${t.id}" style="font-size:0.78rem;padding:5px 10px;">${t.label}</button>`
      ).join('');
      el.bcTabs.querySelectorAll('[data-bc-tab]').forEach((btn) => {
        btn.onclick = () => {
          bcActiveTab = btn.dataset.bcTab;
          audio.playSwap();
          renderBossCrucibleModal();
        };
      });
    }

    if (!el.bcBody) return;

    if (bcActiveTab === 'ladder') {
      const svgHtml = BossCrucible.buildCrucibleLadderSvg(state);
      const cardsHtml = sum.matches.map((m) => {
        const b0 = Schemas.ENEMIES[m.bosses[0]];
        const b1 = Schemas.ENEMIES[m.bosses[1]];
        const bestTxt = m.bestTime ? `Best: <b>${m.bestTime}s</b> (${m.medalMeta.icon} ${m.medalMeta.label})` : `Par: 🥇≤${m.parTimes.goldSec}s · 🥈≤${m.parTimes.silverSec}s`;
        const launchBtn = m.unlocked
          ? `<button class="btn btn-primary" data-bc-launch="${m.id}" style="font-size:0.74rem;padding:5px 10px;">⚔ Challenge 2v2</button>`
          : `<span class="muted" style="font-size:0.71rem;">🔒 Clear Tier ${m.tier - 1} or defeat both bosses</span>`;
        return `
          <div style="padding:9px 11px;border-radius:10px;border:2px solid ${m.medal === 'gold' ? '#f59f00' : m.unlocked ? m.color : '#d2c2a2'};background:${m.unlocked ? '#fffdf7' : '#f3ece0'};opacity:${m.unlocked ? '1' : '0.82'};display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:7px;">
            <div style="display:flex;gap:8px;align-items:center;flex:1;min-width:250px;">
              <div style="display:flex;gap:3px;flex-shrink:0;">
                <img src="${m.portraits[0]}" alt="${b0 ? b0.name : m.bosses[0]}" style="width:42px;height:42px;border-radius:7px;object-fit:cover;border:1.8px solid ${m.color};" />
                <img src="${m.portraits[1]}" alt="${b1 ? b1.name : m.bosses[1]}" style="width:42px;height:42px;border-radius:7px;object-fit:cover;border:1.8px solid ${m.color};" />
              </div>
              <div>
                <b style="font-size:0.86rem;">Tier ${m.tier}: ${m.icon} ${m.name}</b> ${m.medal !== 'none' ? `<span>${m.medalMeta.icon}</span>` : ''}
                <div class="muted" style="font-size:0.72rem;">${b0 ? b0.name : m.bosses[0]} <b>+</b> ${b1 ? b1.name : m.bosses[1]}</div>
                <div style="font-size:0.71rem;color:#6d28d9;">⚡ Duo Synergy: <b>${m.synergyName}</b> — ${m.synergyDesc}</div>
                <div class="muted" style="font-size:0.7rem;">${bestTxt} · 1st Clear: <b>+${m.firstClearGold}g &amp; +${m.firstClearCoins} 🪙</b></div>
              </div>
            </div>
            <div>${launchBtn}</div>
          </div>
        `;
      }).join('');

      el.bcBody.innerHTML = `${svgHtml}${cardsHtml}`;
      el.bcBody.querySelectorAll('[data-bc-launch]').forEach((btn) => {
        btn.onclick = () => launchBossCrucibleMatch(btn.dataset.bcLaunch);
      });
      el.bcBody.querySelectorAll('[data-crucible-node]').forEach((node) => {
        node.onclick = () => launchBossCrucibleMatch(node.getAttribute('data-crucible-node'));
      });
    } else if (bcActiveTab === 'milestones') {
      el.bcBody.innerHTML = sum.milestones.map((ms) => `
        <div style="padding:10px 12px;border-radius:10px;border:2px solid ${ms.unlocked ? '#2f9e44' : '#d5bd8a'};background:${ms.unlocked ? '#ebfbee' : '#fffdf6'};margin-bottom:8px;">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <b>${ms.icon} ${ms.title}</b>
            <span style="font-size:0.76rem;font-weight:bold;color:${ms.unlocked ? '#2b8a3e' : '#7a654a'};">${ms.unlocked ? '✓ ACTIVE' : 'Locked'}</span>
          </div>
          <div class="muted" style="font-size:0.78rem;margin-top:3px;">${ms.desc}</div>
        </div>
      `).join('');
    } else {
      const recRows = sum.matches.map((m) => `
        <div style="display:flex;justify-content:space-between;align-items:center;padding:7px 10px;border-radius:8px;border:1.4px solid #d5bd8a;background:#fffdf7;margin-bottom:6px;font-size:0.78rem;">
          <div><b>T${m.tier} ${m.icon} ${m.name}</b></div>
          <div>${m.clears > 0 ? `${m.medalMeta.icon} ${m.medalMeta.label} · Best <b>${m.bestTime}s</b> (${m.clears}x)` : '<span class="muted">Not cleared yet</span>'}</div>
        </div>
      `).join('');
      el.bcBody.innerHTML = recRows;
    }

    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  function openBossCrucibleModal(tab) {
    if (!el.bossCrucibleModal || !BossCrucible) return;
    if (tab) bcActiveTab = tab;
    closeAllOverlayModalsForCombat(el.bossCrucibleModal);
    audio.playSwap();
    renderBossCrucibleModal();
    el.bossCrucibleModal.classList.remove('hidden');
    audio.duckMusic(true);
    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  function closeBossCrucibleModal() {
    if (!el.bossCrucibleModal || el.bossCrucibleModal.classList.contains('hidden')) return;
    el.bossCrucibleModal.classList.add('hidden');
    audio.duckMusic(false);
    renderHomeHub();
    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  if (el.btnBossCrucible) el.btnBossCrucible.onclick = () => openBossCrucibleModal('ladder');
  if (el.btnBcClose) el.btnBcClose.onclick = () => closeBossCrucibleModal();

  // ==================== STORY GUEST BOND PARLOR & EX DUAL-UNITE ARTS MODAL ====================
  let parlorActiveTab = 'parlor';
  let parlorSelectedGuestId = 'sir_kettleton';
  let parlorPlayingVignette = false;
  let parlorLastReply = null;

  function renderBondParlorModal() {
    if (!el.bondParlorModal || !BondParlor || !LandMake.summarizeBondParlor) return;
    const sum = LandMake.summarizeBondParlor(state);
    if (!sum) return;
    const b = sum.bonuses;

    if (el.parlorSummary) {
      el.parlorSummary.innerHTML =
        `Heart-to-Hearts: <b>${b.completedCount}/8</b> · EX Dual-Unites Triggered: <b>${sum.totalExUnites}</b> · ` +
        `Fellowship Bonuses: <b>+${b.atkBonus} ATK, +${b.hpBonus} HP, +${b.allyAtkPct}% Ally ATK, +${b.bossDmgPct}% Boss DMG</b>`;
    }

    if (el.parlorTabs) {
      const tabs = [
        { id: 'parlor', label: `💛 Hearth Parlor & Vignettes${sum.readyToPlayCount > 0 ? ` (${sum.readyToPlayCount}★)` : ''}` },
        { id: 'milestones', label: `🌟 Fellowship Milestones (${sum.milestones.filter((m) => m.unlocked).length}/3)` },
      ];
      el.parlorTabs.innerHTML = tabs.map((t) =>
        `<button class="btn${parlorActiveTab === t.id ? ' btn-primary' : ''}" data-parlor-tab="${t.id}" style="font-size:0.78rem;padding:5px 10px;">${t.label}</button>`
      ).join('');
      el.parlorTabs.querySelectorAll('[data-parlor-tab]').forEach((btn) => {
        btn.onclick = () => {
          parlorActiveTab = btn.dataset.parlorTab;
          parlorPlayingVignette = false;
          parlorLastReply = null;
          audio.playSwap();
          renderBondParlorModal();
        };
      });
    }

    if (!el.parlorBody) return;

    if (parlorActiveTab === 'parlor') {
      const sel = sum.guests.find((g) => g.guestId === parlorSelectedGuestId) || sum.guests[0];
      parlorSelectedGuestId = sel.guestId;
      const svgHtml = BondParlor.buildParlorHearthSvg(state, { StoryGuests: window.LOM.StoryGuests });

      const quickPills = sum.guests.map((g) => {
        const isSel = g.guestId === sel.guestId;
        const tag = g.completed ? ' ★EX' : g.unlocked ? ' 💬' : ' 🔒';
        return `<button class="btn${isSel ? ' btn-primary' : ''}" data-parlor-pick="${g.guestId}" style="font-size:0.73rem;padding:4px 8px;border-color:${g.unlocked ? g.color : '#cbb68c'};">${g.icon} ${g.name.split(' ')[0]}${tag}</button>`;
      }).join('');

      const questHint = sel.unlockQuestId && Schemas.QUESTS && Schemas.QUESTS[sel.unlockQuestId]
        ? Schemas.QUESTS[sel.unlockQuestId].title
        : sel.unlockQuestId || 'Story Episode';

      let rightPanelHtml = '';
      if (parlorPlayingVignette && sel.unlocked) {
        const choiceBtns = sel.choices.map((ch) => `
          <button class="btn btn-primary" data-parlor-choice="${ch.id}" style="width:100%;text-align:left;padding:8px 11px;margin-bottom:6px;font-size:0.78rem;">
            ${ch.label}<br><small style="opacity:0.86;">Awards: ${ch.keepsake}</small>
          </button>
        `).join('');
        rightPanelHtml = `
          <div style="padding:12px 13px;border-radius:11px;border:2px solid ${sel.color};background:#fffdf6;">
            <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px;">
              <img src="${sel.portrait}" alt="${sel.name}" style="width:54px;height:54px;border-radius:9px;object-fit:cover;border:2px solid ${sel.color};" />
              <div>
                <b style="font-size:0.96rem;">💛 ${sel.title}</b>
                <div class="muted" style="font-size:0.74rem;">${sel.icon} ${sel.name} — ${sel.guestTitle}</div>
              </div>
            </div>
            <div class="muted" style="font-size:0.76rem;font-style:italic;margin-bottom:7px;">${sel.setting}</div>
            <div style="font-size:0.82rem;margin-bottom:10px;padding:8px 10px;border-radius:8px;background:#f8f0dc;">${sel.prompt}</div>
            ${choiceBtns}
            <button class="btn" id="btn-parlor-cancel-scene" style="font-size:0.73rem;padding:4px 9px;">← Back to Guest Dossier</button>
          </div>
        `;
      } else {
        const favName = (sel.favoriteProduceId && Schemas.PRODUCE_NAMES && Schemas.PRODUCE_NAMES[sel.favoriteProduceId]) || sel.favoriteProduceId || 'Orchard Fruit';
        const favQty = (state.orchard && state.orchard.produceBag && state.orchard.produceBag[sel.favoriteProduceId]) || 0;
        const replyBanner = parlorLastReply
          ? `<div style="padding:8px 10px;border-radius:8px;border:1.5px solid ${sel.color};background:#fff9e6;font-size:0.78rem;margin-bottom:8px;"><b>${sel.icon} ${sel.name}:</b> ${parlorLastReply}</div>`
          : '';
        const actionRow = sel.unlocked
          ? `<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px;">
              <button class="btn btn-primary" id="btn-parlor-play-h2h" style="font-size:0.76rem;padding:5px 11px;">${sel.completed ? '🔁 Replay Heart-to-Heart' : '💛 Begin Heart-to-Heart (Awaken EX Unite!)'}</button>
              <button class="btn${sel.isActive ? '' : ' btn-primary'}" id="btn-parlor-invite" style="font-size:0.75rem;padding:5px 10px;">${sel.isActive ? '✓ Active in Party' : '🤝 Invite to Party'}</button>
              <button class="btn" id="btn-parlor-toast" style="font-size:0.74rem;padding:5px 9px;">☕ Hearth Tea Toast (40g · +20 XP)</button>
              ${favQty > 0 ? `<button class="btn btn-primary" id="btn-parlor-gift-fav" style="font-size:0.74rem;padding:5px 9px;">🎁 Gift ${favName} (${favQty})</button>` : ''}
            </div>`
          : `<div class="muted" style="font-size:0.76rem;margin-top:8px;">🔒 Recruit <b>${sel.name}</b> by completing episode <b>"${questHint}"</b> to unlock their Bond Parlor vignette &amp; EX Dual-Unite Art!</div>`;

        rightPanelHtml = `
          <div style="padding:11px 13px;border-radius:11px;border:2px solid ${sel.color};background:#fffdf6;">
            ${replyBanner}
            <div style="display:flex;align-items:center;gap:10px;margin-bottom:7px;">
              <img src="${sel.portrait}" alt="${sel.name}" style="width:58px;height:58px;border-radius:9px;object-fit:cover;border:2px solid ${sel.color};filter:${sel.unlocked ? 'none' : 'grayscale(85%) brightness(0.75)'};" />
              <div>
                <b style="font-size:0.98rem;">${sel.icon} ${sel.name}</b> ${sel.completed ? '<span style="color:#d97706;font-weight:bold;font-size:0.76rem;">★ EX AWAKENED</span>' : ''}
                <div class="muted" style="font-size:0.74rem;">${sel.guestTitle} · ${sel.roleLabel} · Bond <b>Lv.${sel.bondLv}/5</b> (${sel.bondXp} XP)</div>
                ${sel.keepsake ? `<div style="font-size:0.73rem;color:#b45309;">🎗 <b>${sel.keepsake}</b></div>` : ''}
              </div>
            </div>
            <div style="padding:7px 9px;border-radius:8px;background:#f7eed9;font-size:0.75rem;margin-bottom:6px;">
              <b>🌟 EX Dual-Unite Art — ${sel.exUnite.name}:</b> ${sel.exUnite.desc}
            </div>
            <div class="muted" style="font-size:0.72rem;">Favorite Orchard Gift: <b>${favName}</b> (Basket: ${favQty}) · Vignette: <b>"${sel.title}"</b></div>
            ${actionRow}
          </div>
        `;
      }

      el.parlorBody.innerHTML = `
        <div style="display:flex;gap:5px;flex-wrap:wrap;margin-bottom:9px;">${quickPills}</div>
        <div style="display:grid;grid-template-columns:minmax(240px,360px) 1fr;gap:12px;align-items:start;">
          <div>${svgHtml}</div>
          <div>${rightPanelHtml}</div>
        </div>
      `;

      el.parlorBody.querySelectorAll('[data-parlor-guest]').forEach((node) => {
        node.onclick = () => {
          parlorSelectedGuestId = node.getAttribute('data-parlor-guest');
          parlorPlayingVignette = false;
          parlorLastReply = null;
          audio.playSwap();
          renderBondParlorModal();
        };
      });
      el.parlorBody.querySelectorAll('[data-parlor-pick]').forEach((btn) => {
        btn.onclick = () => {
          parlorSelectedGuestId = btn.dataset.parlorPick;
          parlorPlayingVignette = false;
          parlorLastReply = null;
          audio.playSwap();
          renderBondParlorModal();
        };
      });
      const playBtn = document.getElementById('btn-parlor-play-h2h');
      if (playBtn) {
        playBtn.onclick = () => {
          parlorPlayingVignette = true;
          parlorLastReply = null;
          audio.playSwap();
          renderBondParlorModal();
        };
      }
      const cancelBtn = document.getElementById('btn-parlor-cancel-scene');
      if (cancelBtn) {
        cancelBtn.onclick = () => {
          parlorPlayingVignette = false;
          renderBondParlorModal();
        };
      }
      el.parlorBody.querySelectorAll('[data-parlor-choice]').forEach((btn) => {
        btn.onclick = () => {
          const res = LandMake.completeGuestHeartToHeart(state, sel.guestId, btn.dataset.parlorChoice);
          if (res.ok) {
            parlorPlayingVignette = false;
            parlorLastReply = res.choice.reply;
            audio.playVictory();
            showToast(
              res.firstTime
                ? `💛 ${res.keepsake} earned! EX Dual-Unite "${res.exUnite.name}" AWAKENED (+${res.bondXpGain} Bond XP, +${res.goldGift}g)!`
                : `💛 Replayed Heart-to-Heart — Keepsake updated to ${res.keepsake}!`
            );
            autoSave();
            renderHomeHub();
            renderTopStatus();
            renderBondParlorModal();
          } else showToast(res.reason);
        };
      });
      const invBtn = document.getElementById('btn-parlor-invite');
      if (invBtn) {
        invBtn.onclick = () => {
          const sgMod = window.LOM.StoryGuests;
          if (sgMod && sgMod.setActiveGuest) {
            const res = sgMod.setActiveGuest(state, sel.guestId);
            if (res.ok) {
              audio.playResonance();
              showToast(`🤝 ${sel.icon} ${sel.name} joined your active Party!`);
              autoSave();
              renderHomeHub();
              renderTopStatus();
              renderBondParlorModal();
            } else showToast(res.reason);
          }
        };
      }
      const toastBtn = document.getElementById('btn-parlor-toast');
      if (toastBtn) {
        toastBtn.onclick = () => {
          const sgMod = window.LOM.StoryGuests;
          if (sgMod && sgMod.giftProduceToGuest) {
            const res = sgMod.giftProduceToGuest(state, sel.guestId, 'hearth_toast');
            if (res.ok) {
              audio.playResonance();
              showToast(`☕ Shared Hearth Tea Toast with ${sel.name}! +${res.xpGained} Bond XP (Lv.${res.level})`);
              autoSave();
              renderHomeHub();
              renderTopStatus();
              renderBondParlorModal();
            } else showToast(res.reason);
          }
        };
      }
      const giftBtn = document.getElementById('btn-parlor-gift-fav');
      if (giftBtn) {
        giftBtn.onclick = () => {
          const sgMod = window.LOM.StoryGuests;
          if (sgMod && sgMod.giftProduceToGuest) {
            const res = sgMod.giftProduceToGuest(state, sel.guestId, sel.favoriteProduceId);
            if (res.ok) {
              audio.playVictory();
              showToast(`🎁 ${sel.name} loved their favorite gift! +${res.xpGained} Bond XP (Lv.${res.level})`);
              autoSave();
              renderHomeHub();
              renderTopStatus();
              renderBondParlorModal();
            } else showToast(res.reason);
          }
        };
      }
    } else {
      el.parlorBody.innerHTML = sum.milestones.map((ms) => `
        <div style="padding:10px 12px;border-radius:10px;border:2px solid ${ms.unlocked ? '#2f9e44' : '#d5bd8a'};background:${ms.unlocked ? '#ebfbee' : '#fffdf6'};margin-bottom:8px;">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <b>${ms.icon} ${ms.title}</b>
            <span style="font-size:0.76rem;font-weight:bold;color:${ms.unlocked ? '#2b8a3e' : '#7a654a'};">${ms.unlocked ? '✓ ACTIVE' : 'Locked'}</span>
          </div>
          <div class="muted" style="font-size:0.78rem;margin-top:3px;">${ms.desc}</div>
        </div>
      `).join('');
    }

    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  function openBondParlorModal(tab) {
    if (!el.bondParlorModal || !BondParlor) return;
    if (tab) parlorActiveTab = tab;
    parlorPlayingVignette = false;
    parlorLastReply = null;
    closeAllOverlayModalsForCombat(el.bondParlorModal);
    audio.playSwap();
    renderBondParlorModal();
    el.bondParlorModal.classList.remove('hidden');
    audio.duckMusic(true);
    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  function closeBondParlorModal() {
    if (!el.bondParlorModal || el.bondParlorModal.classList.contains('hidden')) return;
    el.bondParlorModal.classList.add('hidden');
    audio.duckMusic(false);
    renderHomeHub();
    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  if (el.btnBondParlor) el.btnBondParlor.onclick = () => openBondParlorModal('parlor');
  if (el.btnParlorClose) el.btnParlorClose.onclick = () => closeBondParlorModal();

  // ==================== TRENT'S 3x3 BOTANICAL MANA GREENHOUSE MODAL ====================
  let ghActiveTab = 'garden';
  let ghSelectedPlot = 0;
  let ghSelectedSeedId = 'sunseed';
  let ghSelectedSpiritId = 'wisp';

  function renderManaGreenhouseModal() {
    if (!el.manaGreenhouseModal || !ManaGreenhouse || !LandMake.summarizeManaGreenhouse) return;
    const sum = LandMake.summarizeManaGreenhouse(state);
    if (!sum) return;
    const b = sum.bonuses;

    if (el.ghSummary) {
      const dewTxt = b.activeDew
        ? `${b.activeDew.icon} ${b.activeDew.dewName} (${b.activeDew.battlesLeft} battles left)`
        : 'None active (distill any discovered Hybrid in the Almanac!)';
      el.ghSummary.innerHTML =
        `Hybrids Discovered: <b>${b.discoveredCount}/12</b> · Total Harvests: <b>${sum.totalHarvests}</b> · Gold: <b>${state.gold || 0}g</b><br>` +
        `Active Botanical Dew: <b>${dewTxt}</b>`;
    }

    if (el.ghTabs) {
      const tabs = [
        { id: 'garden', label: `🌱 3×3 Greenhouse Garden${sum.ripeCount > 0 ? ` (${sum.ripeCount} RIPE!)` : ''}` },
        { id: 'almanac', label: `🌺 12-Hybrid Almanac (${b.discoveredCount}/12)` },
        { id: 'milestones', label: `🌳 Master Botanist (${sum.milestones.filter((m) => m.unlocked).length}/3)` },
      ];
      el.ghTabs.innerHTML = tabs.map((t) =>
        `<button class="btn${ghActiveTab === t.id ? ' btn-primary' : ''}" data-gh-tab="${t.id}" style="font-size:0.78rem;padding:5px 10px;">${t.label}</button>`
      ).join('');
      el.ghTabs.querySelectorAll('[data-gh-tab]').forEach((btn) => {
        btn.onclick = () => {
          ghActiveTab = btn.dataset.ghTab;
          audio.playSwap();
          renderManaGreenhouseModal();
        };
      });
    }

    if (!el.ghBody) return;

    if (ghActiveTab === 'garden') {
      const svgHtml = ManaGreenhouse.buildGreenhouseSvg(state, ghSelectedPlot);
      const selPlot = sum.plots[ghSelectedPlot] || sum.plots[0];
      const seedBtns = ManaGreenhouse.BASE_SEEDS.map((sd) =>
        `<button class="btn${ghSelectedSeedId === sd.id ? ' btn-primary' : ''}" data-gh-seed="${sd.id}" style="font-size:0.72rem;padding:4px 8px;">${sd.icon} ${sd.name} (${sd.costGold}g)</button>`
      ).join('');
      const spiritBtns = ManaGreenhouse.SPIRIT_DEWS.map((sp) =>
        `<button class="btn${ghSelectedSpiritId === sp.id ? ' btn-primary' : ''}" data-gh-spirit="${sp.id}" style="font-size:0.71rem;padding:3px 7px;">${sp.icon} ${sp.id[0].toUpperCase() + sp.id.slice(1)}</button>`
      ).join('');

      const predTxt = selPlot.predicted
        ? (selPlot.predicted.type === 'hybrid'
            ? `<span style="color:#2b8a3e;font-weight:bold;">🌺 Predicted Hybrid: ${selPlot.predicted.hybrid.icon} ${selPlot.predicted.hybrid.name}!</span>`
            : `<span class="muted">Base Crop (${selPlot.seed.name}) — plant a different seed orthogonally adjacent or water with Spirit Dew to crossbreed!</span>`)
        : '<span class="muted">Empty rich Mana soil — pick a Base Seed below and plant!</span>';

      const plotActions = !selPlot.seed
        ? `<button class="btn btn-primary" id="btn-gh-plant-sel" style="font-size:0.76rem;padding:5px 11px;">🌱 Plant Selected Seed in Plot #${selPlot.idx + 1}</button>`
        : selPlot.ripe
          ? `<button class="btn btn-primary" id="btn-gh-harvest-sel" style="font-size:0.76rem;padding:5px 11px;">🧺 Harvest Plot #${selPlot.idx + 1}</button>
             <button class="btn" id="btn-gh-water-sel" style="font-size:0.74rem;padding:5px 10px;">💧 Infuse ${ghSelectedSpiritId} Dew (${ManaGreenhouse.WATER_COST_GOLD}g)</button>`
          : `<button class="btn btn-primary" id="btn-gh-water-sel" style="font-size:0.76rem;padding:5px 11px;">💧 Water +50% w/ ${ghSelectedSpiritId} Dew (${ManaGreenhouse.WATER_COST_GOLD}g)</button>`;

      el.ghBody.innerHTML = `
        <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
          <button class="btn btn-primary" id="btn-gh-water-all" style="font-size:0.75rem;padding:5px 10px;">🚿 Water All (+50% w/ ${ghSelectedSpiritId})</button>
          <button class="btn ${sum.ripeCount > 0 ? 'btn-primary' : ''}" id="btn-gh-harvest-all" ${sum.ripeCount > 0 ? '' : 'disabled'} style="font-size:0.75rem;padding:5px 10px;">🧺 Harvest All Ripe (${sum.ripeCount})</button>
          <span class="muted" style="font-size:0.72rem;align-self:center;">Crops also grow +50% automatically after every Battle or Hearth Rest!</span>
        </div>
        <div style="display:grid;grid-template-columns:minmax(240px,360px) 1fr;gap:12px;align-items:start;">
          <div>${svgHtml}</div>
          <div style="padding:10px 12px;border-radius:10px;border:2px solid #74b87e;background:#fffdf6;">
            <b style="font-size:0.94rem;">Plot #${selPlot.idx + 1} — ${selPlot.seed ? `${selPlot.seed.icon} ${selPlot.seed.name} (${selPlot.growth}%)` : 'Empty Soil'}</b>
            <div style="font-size:0.75rem;margin:4px 0 8px;">${predTxt}</div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px;">${plotActions}</div>
            <div class="muted" style="font-size:0.71rem;margin-bottom:4px;"><b>1. Select Base Seed to Plant:</b></div>
            <div style="display:flex;gap:4px;flex-wrap:wrap;margin-bottom:8px;">${seedBtns}</div>
            <div class="muted" style="font-size:0.71rem;margin-bottom:4px;"><b>2. Select Mana Spirit Dew for Watering &amp; Golden Mutations:</b></div>
            <div style="display:flex;gap:4px;flex-wrap:wrap;">${spiritBtns}</div>
          </div>
        </div>
      `;

      el.ghBody.querySelectorAll('[data-gh-plot]').forEach((node) => {
        node.onclick = () => {
          ghSelectedPlot = Number(node.getAttribute('data-gh-plot'));
          audio.playSwap();
          renderManaGreenhouseModal();
        };
      });
      el.ghBody.querySelectorAll('[data-gh-seed]').forEach((btn) => {
        btn.onclick = () => {
          ghSelectedSeedId = btn.dataset.ghSeed;
          audio.playSwap();
          renderManaGreenhouseModal();
        };
      });
      el.ghBody.querySelectorAll('[data-gh-spirit]').forEach((btn) => {
        btn.onclick = () => {
          ghSelectedSpiritId = btn.dataset.ghSpirit;
          audio.playSwap();
          renderManaGreenhouseModal();
        };
      });
      const plantBtn = document.getElementById('btn-gh-plant-sel');
      if (plantBtn) {
        plantBtn.onclick = () => {
          const res = LandMake.plantGreenhousePlot(state, ghSelectedPlot, ghSelectedSeedId);
          if (res.ok) {
            audio.playSwap();
            showToast(`🌱 Planted ${res.seed.icon} ${res.seed.name} in Plot #${ghSelectedPlot + 1}!`);
            autoSave();
            renderHomeHub();
            renderTopStatus();
            renderManaGreenhouseModal();
          } else showToast(res.reason);
        };
      }
      const waterBtn = document.getElementById('btn-gh-water-sel');
      if (waterBtn) {
        waterBtn.onclick = () => {
          const res = LandMake.waterGreenhousePlot(state, ghSelectedPlot, ghSelectedSpiritId);
          if (res.ok) {
            audio.playResonance();
            showToast(`💧 Watered Plot #${ghSelectedPlot + 1} (${res.growth}% · ${ghSelectedSpiritId} Dew)!`);
            autoSave();
            renderHomeHub();
            renderTopStatus();
            renderManaGreenhouseModal();
          } else showToast(res.reason);
        };
      }
      const harvBtn = document.getElementById('btn-gh-harvest-sel');
      if (harvBtn) {
        harvBtn.onclick = () => {
          const res = LandMake.harvestGreenhousePlot(state, ghSelectedPlot);
          if (res.ok) {
            audio.playVictory();
            showToast(
              res.isHybrid
                ? `🌺 Harvested ${res.hybrid.icon} ${res.hybrid.name}${res.isNew ? ' (NEW HYBRID!)' : ''}! +${res.goldEarned}g & +1 Orchard Produce!`
                : `🧺 Harvested crop! +${res.goldEarned}g & +1 Orchard Produce!`
            );
            autoSave();
            renderHomeHub();
            renderTopStatus();
            renderManaGreenhouseModal();
          } else showToast(res.reason);
        };
      }
      const waterAllBtn = document.getElementById('btn-gh-water-all');
      if (waterAllBtn) {
        waterAllBtn.onclick = () => {
          const res = LandMake.waterAllGreenhousePlots(state, ghSelectedSpiritId);
          if (res.ok) {
            audio.playResonance();
            showToast(`🚿 Watered ${res.count} plots with ${ghSelectedSpiritId} Dew (-${res.cost}g)!`);
            autoSave();
            renderHomeHub();
            renderTopStatus();
            renderManaGreenhouseModal();
          } else showToast(res.reason);
        };
      }
      const harvAllBtn = document.getElementById('btn-gh-harvest-all');
      if (harvAllBtn) {
        harvAllBtn.onclick = () => {
          const res = LandMake.harvestAllGreenhouseRipe(state);
          if (res.ok) {
            audio.playVictory();
            const newTxt = res.newDiscoveries.length > 0 ? ` · ${res.newDiscoveries.length} NEW HYBRID${res.newDiscoveries.length > 1 ? 'S' : ''}!` : '';
            showToast(`🧺 Harvested ${res.count} crops (+${res.totalGold}g, +${res.count} Produce${newTxt})!`);
            autoSave();
            renderHomeHub();
            renderTopStatus();
            renderManaGreenhouseModal();
          } else showToast(res.reason);
        };
      }
    } else if (ghActiveTab === 'almanac') {
      const cards = sum.hybrids.map((h) => `
        <div style="padding:9px 11px;border-radius:10px;border:2px solid ${h.isActiveDew ? h.color : h.discovered ? '#74b87e' : '#d5bd8a'};background:${h.isActiveDew ? '#fff9e6' : h.discovered ? '#fffdf7' : '#f3ece0'};display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
          <div>
            <b style="font-size:0.84rem;">${h.icon} ${h.discovered ? h.name : '??? Rare Hybrid'}</b>
            <span class="muted" style="font-size:0.71rem;"> · ${h.kind === 'cross' ? 'Adjacent Cross' : 'Spirit Mutation'}${h.discovered ? ` · Harvested ${h.harvestCount}x` : ''}</span>
            <div class="muted" style="font-size:0.72rem;">Recipe: ${h.recipeHint}</div>
            <div style="font-size:0.72rem;color:#2b8a3e;"><b>Dew (${h.dewName}):</b> ${h.dewDesc}</div>
          </div>
          ${h.discovered
            ? `<button class="btn ${h.isActiveDew ? '' : 'btn-primary'}" data-gh-dew="${h.id}" style="font-size:0.72rem;padding:4px 9px;">${h.isActiveDew ? '✓ Active Dew' : '🧪 Distill Dew (40g)'}</button>`
            : '<span class="muted" style="font-size:0.71rem;">🔒 Undiscovered</span>'}
        </div>
      `).join('');
      el.ghBody.innerHTML = `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(360px,1fr));gap:8px;">${cards}</div>`;
      el.ghBody.querySelectorAll('[data-gh-dew]').forEach((btn) => {
        btn.onclick = () => {
          const res = LandMake.distillBotanicalDew(state, btn.dataset.ghDew);
          if (res.ok) {
            audio.playResonance();
            showToast(`🧪 Active Botanical Dew: ${res.hybrid.icon} ${res.hybrid.dewName} (${res.battlesLeft} battles)!`);
            autoSave();
            renderHomeHub();
            renderTopStatus();
            renderManaGreenhouseModal();
          } else showToast(res.reason);
        };
      });
    } else {
      el.ghBody.innerHTML = sum.milestones.map((ms) => `
        <div style="padding:10px 12px;border-radius:10px;border:2px solid ${ms.unlocked ? '#2f9e44' : '#d5bd8a'};background:${ms.unlocked ? '#ebfbee' : '#fffdf6'};margin-bottom:8px;">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <b>${ms.icon} ${ms.title}</b>
            <span style="font-size:0.76rem;font-weight:bold;color:${ms.unlocked ? '#2b8a3e' : '#7a654a'};">${ms.unlocked ? '✓ ACTIVE' : 'Locked'}</span>
          </div>
          <div class="muted" style="font-size:0.78rem;margin-top:3px;">${ms.desc}</div>
        </div>
      `).join('');
    }

    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  function openManaGreenhouseModal(tab) {
    if (!el.manaGreenhouseModal || !ManaGreenhouse) return;
    if (tab) ghActiveTab = tab;
    closeAllOverlayModalsForCombat(el.manaGreenhouseModal);
    audio.playSwap();
    renderManaGreenhouseModal();
    el.manaGreenhouseModal.classList.remove('hidden');
    audio.duckMusic(true);
    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  function closeManaGreenhouseModal() {
    if (!el.manaGreenhouseModal || el.manaGreenhouseModal.classList.contains('hidden')) return;
    el.manaGreenhouseModal.classList.add('hidden');
    audio.duckMusic(false);
    renderHomeHub();
    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  if (el.btnManaGreenhouse) el.btnManaGreenhouse.onclick = () => openManaGreenhouseModal('garden');
  if (el.btnGhClose) el.btnGhClose.onclick = () => closeManaGreenhouseModal();

  // ==================== ANCIENT MANA SHRINES & 6x6 LEY-LINE PUZZLES MODAL ====================
  let shrineActiveTab = 'radar';
  let shrineSelectedId = 'shrine_dawn';
  let shrineShowingRiddle = false;
  let shrineLastReply = null;

  function renderAncientShrinesModal() {
    if (!el.ancientShrinesModal || !AncientShrines || !LandMake.summarizeAncientShrines) return;
    const sum = LandMake.summarizeAncientShrines(state);
    if (!sum) return;
    const b = sum.bonuses;

    if (el.shrineSummary) {
      const sealTxt = b.activeSeal ? `${b.activeSeal.icon} ${b.activeSeal.sealName}` : 'None equipped';
      el.shrineSummary.innerHTML =
        `Awakened: <b>${b.awakenedCount}/8</b> · Ready to Awaken: <b>${sum.readyCount}</b> · Active Seal: <b>${sealTxt}</b><br>` +
        `Total Bonuses: <b>+${b.atkBonus} ATK, +${b.defBonus} DEF, +${b.hpBonus} HP, +${b.bossDmgPct}% Boss DMG, +${b.staggerBonusPct}% Boss Stagger</b>`;
    }

    if (el.shrineTabs) {
      const tabs = [
        { id: 'radar', label: `🏛 6×6 Shrine Radar & Riddles${sum.readyCount > 0 ? ` (${sum.readyCount}★)` : ''}` },
        { id: 'seals', label: `✨ Active Shrine Seals (${b.awakenedCount}/8)` },
        { id: 'milestones', label: `👑 Shrine Milestones (${sum.milestones.filter((m) => m.unlocked).length}/3)` },
      ];
      el.shrineTabs.innerHTML = tabs.map((t) =>
        `<button class="btn${shrineActiveTab === t.id ? ' btn-primary' : ''}" data-shrine-tab="${t.id}" style="font-size:0.78rem;padding:5px 10px;">${t.label}</button>`
      ).join('');
      el.shrineTabs.querySelectorAll('[data-shrine-tab]').forEach((btn) => {
        btn.onclick = () => {
          shrineActiveTab = btn.dataset.shrineTab;
          shrineShowingRiddle = false;
          shrineLastReply = null;
          audio.playSwap();
          renderAncientShrinesModal();
        };
      });
    }

    if (!el.shrineBody) return;

    if (shrineActiveTab === 'radar') {
      const sel = sum.shrines.find((s) => s.id === shrineSelectedId) || sum.shrines[0];
      shrineSelectedId = sel.id;
      const svgHtml = AncientShrines.buildShrineRadarSvg(state, sel.id);
      const quickList = sum.shrines.map((s) => {
        const isSel = s.id === sel.id;
        const tag = s.awakened ? ' ✓' : s.readyToAwaken ? ' ★' : ' 🔒';
        return `<button class="btn${isSel ? ' btn-primary' : ''}" data-shrine-pick="${s.id}" style="font-size:0.72rem;padding:4px 8px;border-color:${s.awakened || s.readyToAwaken ? s.color : '#cbb68c'};">${s.icon} ${s.name.replace('Shrine of ', '').replace('Apex ', '').slice(0, 13)}${tag}</button>`;
      }).join('');

      let rightHtml = '';
      if (shrineShowingRiddle && (sel.readyToAwaken || sel.awakened)) {
        const choiceBtns = sel.choices.map((ch) => `
          <button class="btn btn-primary" data-shrine-choice="${ch.id}" style="width:100%;text-align:left;padding:8px 11px;margin-bottom:6px;font-size:0.78rem;">
            ${ch.label}<br><small style="opacity:0.86;">Grants: ${ch.oathTitle}</small>
          </button>
        `).join('');
        rightHtml = `
          <div style="padding:12px 13px;border-radius:11px;border:2px solid ${sel.color};background:#fffdf6;">
            <b style="font-size:0.98rem;">${sel.icon} ${sel.name} — Shrine Oath Riddle</b>
            <div style="font-size:0.82rem;margin:8px 0 10px;padding:8px 10px;border-radius:8px;background:#f8f0dc;font-style:italic;">${sel.riddlePrompt}</div>
            ${choiceBtns}
            <button class="btn" id="btn-shrine-cancel-riddle" style="font-size:0.73rem;padding:4px 9px;">← Back</button>
          </div>
        `;
      } else {
        const replyHtml = shrineLastReply
          ? `<div style="padding:8px 10px;border-radius:8px;border:1.5px solid ${sel.color};background:#fff9e6;font-size:0.77rem;margin-bottom:8px;"><b>${sel.icon} Ancient Voice:</b> ${shrineLastReply}</div>`
          : '';
        const actionBtns = sel.readyToAwaken
          ? `<button class="btn btn-primary" id="btn-shrine-enter" style="font-size:0.77rem;padding:5px 12px;">✨ Awaken Shrine &amp; Claim Vault!</button>`
          : sel.awakened
            ? `<div style="display:flex;gap:6px;flex-wrap:wrap;">
                 <button class="btn ${sel.isActiveSeal ? '' : 'btn-primary'}" id="btn-shrine-equip" style="font-size:0.75rem;padding:5px 10px;">${sel.isActiveSeal ? '✓ Active Combat Seal' : '🏛 Equip Active Seal'}</button>
                 <button class="btn" id="btn-shrine-enter" style="font-size:0.74rem;padding:5px 10px;">🔁 Revisit Oath Riddle</button>
               </div>`
            : `<div class="muted" style="font-size:0.75rem;">🔒 Align your 6×6 World Map to meet the Ley-Line Condition above to awaken this Shrine!</div>`;

        rightHtml = `
          <div style="padding:11px 13px;border-radius:11px;border:2px solid ${sel.color};background:#fffdf6;">
            ${replyHtml}
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;">
              <b style="font-size:0.98rem;">${sel.icon} ${sel.name}</b>
              <span style="font-size:0.75rem;font-weight:bold;color:${sel.awakened ? '#2b8a3e' : sel.readyToAwaken ? '#d97706' : '#7a654a'};">${sel.awakened ? '✓ AWAKENED' : sel.readyToAwaken ? '★ ALIGNED!' : 'Unaligned'}</span>
            </div>
            <div class="muted" style="font-size:0.73rem;margin:3px 0 6px;">Map Coord: (${sel.coord.col + 1},${sel.coord.row + 1}) · Condition: <b>${sel.conditionLabel}</b> (${sel.condition.progressText})</div>
            ${sel.oathTitle ? `<div style="font-size:0.74rem;color:#b45309;margin-bottom:5px;">📜 <b>${sel.oathTitle}</b></div>` : ''}
            <div style="font-size:0.76rem;margin-bottom:4px;"><b>Permanent Passive:</b> ${sel.passiveDesc}</div>
            <div style="font-size:0.76rem;margin-bottom:6px;"><b>Active Combat Seal (${sel.sealName}):</b> ${sel.sealDesc}</div>
            <div class="muted" style="font-size:0.72rem;margin-bottom:8px;"><b>Treasure Vault:</b> +${sel.vault.gold}g · +${sel.vault.coins} 🪙 Spirit Coins · +${sel.vault.essenceQty} ${sel.vault.essence} Essence</div>
            ${actionBtns}
          </div>
        `;
      }

      el.shrineBody.innerHTML = `
        <div style="display:flex;gap:5px;flex-wrap:wrap;margin-bottom:9px;">${quickList}</div>
        <div style="display:grid;grid-template-columns:minmax(240px,360px) 1fr;gap:12px;align-items:start;">
          <div>${svgHtml}</div>
          <div>${rightHtml}</div>
        </div>
      `;

      el.shrineBody.querySelectorAll('[data-shrine-pin]').forEach((node) => {
        node.onclick = () => {
          shrineSelectedId = node.getAttribute('data-shrine-pin');
          shrineShowingRiddle = false;
          shrineLastReply = null;
          audio.playSwap();
          renderAncientShrinesModal();
        };
      });
      el.shrineBody.querySelectorAll('[data-shrine-pick]').forEach((btn) => {
        btn.onclick = () => {
          shrineSelectedId = btn.dataset.shrinePick;
          shrineShowingRiddle = false;
          shrineLastReply = null;
          audio.playSwap();
          renderAncientShrinesModal();
        };
      });
      const enterBtn = document.getElementById('btn-shrine-enter');
      if (enterBtn) {
        enterBtn.onclick = () => {
          shrineShowingRiddle = true;
          shrineLastReply = null;
          audio.playSwap();
          renderAncientShrinesModal();
        };
      }
      const cancelBtn = document.getElementById('btn-shrine-cancel-riddle');
      if (cancelBtn) {
        cancelBtn.onclick = () => {
          shrineShowingRiddle = false;
          renderAncientShrinesModal();
        };
      }
      el.shrineBody.querySelectorAll('[data-shrine-choice]').forEach((btn) => {
        btn.onclick = () => {
          const res = LandMake.awakenAncientShrine(state, sel.id, btn.dataset.shrineChoice);
          if (res.ok) {
            shrineShowingRiddle = false;
            shrineLastReply = res.choice.reply;
            audio.playVictory();
            showToast(
              res.firstTime
                ? `🏛 Awakened ${res.shrine.icon} ${res.shrine.name}! Vault: +${res.vaultAward.gold}g & +${res.vaultAward.coins} 🪙 Spirit Coins!`
                : `🏛 Renewed Shrine Oath: ${res.choice.oathTitle}!`
            );
            autoSave();
            renderHomeHub();
            renderTopStatus();
            renderAncientShrinesModal();
          } else showToast(res.reason);
        };
      });
      const eqBtn = document.getElementById('btn-shrine-equip');
      if (eqBtn) {
        eqBtn.onclick = () => {
          const res = LandMake.equipAncientShrineSeal(state, sel.id);
          if (res.ok) {
            audio.playResonance();
            showToast(`🏛 Active Combat Seal: ${res.shrine.icon} ${res.shrine.sealName}!`);
            autoSave();
            renderHomeHub();
            renderTopStatus();
            renderAncientShrinesModal();
          } else showToast(res.reason);
        };
      }
    } else if (shrineActiveTab === 'seals') {
      el.shrineBody.innerHTML = sum.shrines.map((s) => `
        <div style="padding:9px 11px;border-radius:10px;border:2px solid ${s.isActiveSeal ? s.color : s.awakened ? '#74b87e' : '#d5bd8a'};background:${s.isActiveSeal ? '#fff9e6' : s.awakened ? '#fffdf7' : '#f3ece0'};margin-bottom:7px;display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
          <div>
            <b>${s.icon} ${s.sealName}</b> <span class="muted" style="font-size:0.72rem;">(${s.name})</span>
            <div style="font-size:0.75rem;">${s.sealDesc}</div>
          </div>
          ${s.awakened
            ? `<button class="btn ${s.isActiveSeal ? '' : 'btn-primary'}" data-shrine-seal-eq="${s.id}" style="font-size:0.73rem;padding:4px 9px;">${s.isActiveSeal ? '✓ Active Seal' : 'Equip Seal'}</button>`
            : '<span class="muted" style="font-size:0.72rem;">🔒 Awaken Shrine first</span>'}
        </div>
      `).join('');
      el.shrineBody.querySelectorAll('[data-shrine-seal-eq]').forEach((btn) => {
        btn.onclick = () => {
          const res = LandMake.equipAncientShrineSeal(state, btn.dataset.shrineSealEq);
          if (res.ok) {
            audio.playResonance();
            showToast(`🏛 Active Seal: ${res.shrine.icon} ${res.shrine.sealName}!`);
            autoSave();
            renderHomeHub();
            renderTopStatus();
            renderAncientShrinesModal();
          }
        };
      });
    } else {
      el.shrineBody.innerHTML = sum.milestones.map((ms) => `
        <div style="padding:10px 12px;border-radius:10px;border:2px solid ${ms.unlocked ? '#2f9e44' : '#d5bd8a'};background:${ms.unlocked ? '#ebfbee' : '#fffdf6'};margin-bottom:8px;">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <b>${ms.icon} ${ms.title}</b>
            <span style="font-size:0.76rem;font-weight:bold;color:${ms.unlocked ? '#2b8a3e' : '#7a654a'};">${ms.unlocked ? '✓ ACTIVE' : 'Locked'}</span>
          </div>
          <div class="muted" style="font-size:0.78rem;margin-top:3px;">${ms.desc}</div>
        </div>
      `).join('');
    }

    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  function openAncientShrinesModal(tab) {
    if (!el.ancientShrinesModal || !AncientShrines) return;
    if (tab) shrineActiveTab = tab;
    shrineShowingRiddle = false;
    shrineLastReply = null;
    closeAllOverlayModalsForCombat(el.ancientShrinesModal);
    audio.playSwap();
    renderAncientShrinesModal();
    el.ancientShrinesModal.classList.remove('hidden');
    audio.duckMusic(true);
    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  function closeAncientShrinesModal() {
    if (!el.ancientShrinesModal || el.ancientShrinesModal.classList.contains('hidden')) return;
    el.ancientShrinesModal.classList.add('hidden');
    audio.duckMusic(false);
    renderHomeHub();
    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  if (el.btnAncientShrines) el.btnAncientShrines.onclick = () => openAncientShrinesModal('radar');
  if (el.btnOverworldShrines) el.btnOverworldShrines.onclick = () => openAncientShrinesModal('radar');
  if (el.btnShrineClose) el.btnShrineClose.onclick = () => closeAncientShrinesModal();

  // ==================== CARDS OF MANA — 3x3 TACTICAL CARD DUEL TAVERN MODAL ====================
  let mcActiveTab = 'duel';
  let mcRivalId = 'rival_kettleton';
  let mcActiveMatch = null;
  let mcSelectedCardId = null;
  let mcActiveDeckSlot = 0;
  let mcLastOutcome = null;

  function _startManaCardMatch(rivalId) {
    if (!ManaCards) return;
    mcRivalId = rivalId || mcRivalId || 'rival_kettleton';
    mcActiveMatch = ManaCards.createDuelMatch(state, mcRivalId);
    mcSelectedCardId = mcActiveMatch.playerHand[0] || null;
    mcLastOutcome = null;
  }

  function renderManaCardsModal() {
    if (!el.manaCardsModal || !ManaCards || !LandMake.summarizeManaCards) return;
    const sum = LandMake.summarizeManaCards(state);
    if (!sum) return;
    const b = sum.bonuses;

    if (el.mcSummary) {
      el.mcSummary.innerHTML =
        `Cards Owned: <b>${b.ownedCount}/20</b> · Rivals Defeated: <b>${b.beatenCount}/4</b> · Total Wins: <b>${b.totalWins}</b> · Gold: <b>${state.gold || 0}g</b><br>` +
        `Champion Bonuses: <b>+${b.atkBonus} ATK, +${Math.round(b.critBonus * 100)}% Crit, +${b.lootBonusPct}% Loot, +${b.bossDmgPct}% Boss DMG</b>`;
    }

    if (el.mcTabs) {
      const tabs = [
        { id: 'duel', label: `🃏 3×3 Duel Table` },
        { id: 'deck', label: `📚 Album & 5-Card Deck (${b.ownedCount}/20)` },
        { id: 'milestones', label: `🏆 Tavern Champion (${sum.milestones.filter((m) => m.unlocked).length}/3)` },
      ];
      el.mcTabs.innerHTML = tabs.map((t) =>
        `<button class="btn${mcActiveTab === t.id ? ' btn-primary' : ''}" data-mc-tab="${t.id}" style="font-size:0.78rem;padding:5px 10px;">${t.label}</button>`
      ).join('');
      el.mcTabs.querySelectorAll('[data-mc-tab]').forEach((btn) => {
        btn.onclick = () => {
          mcActiveTab = btn.dataset.mcTab;
          audio.playSwap();
          renderManaCardsModal();
        };
      });
    }

    if (!el.mcBody) return;

    const elIcons = { earth: '🌿', fire: '🔥', water: '🌊', wind: '🌪', light: '☀', dark: '🌑' };

    if (mcActiveTab === 'duel') {
      if (!mcActiveMatch) _startManaCardMatch(mcRivalId);
      const m = mcActiveMatch;
      if (!mcSelectedCardId || !m.playerHand.includes(mcSelectedCardId)) {
        mcSelectedCardId = m.playerHand[0] || null;
      }

      const rivalBtns = sum.rivals.map((r) => `
        <button class="btn${m.rivalId === r.id ? ' btn-primary' : ''}" data-mc-rival="${r.id}" style="font-size:0.73rem;padding:4px 9px;">
          ${r.icon} ${r.name} (${r.rankLabel})${r.beaten ? ` ✓${r.wins}` : ''}
        </button>
      `).join('');

      const boardHtml = m.board.map((cell) => {
        if (cell.cardId) {
          const card = ManaCards.CARD_BY_ID[cell.cardId];
          const isPlayer = cell.owner === 'player';
          const bonus = cell.tileElement && card.element === cell.tileElement ? 1 : 0;
          const rN = card.ranks[0] + bonus;
          const rE = card.ranks[1] + bonus;
          const rS = card.ranks[2] + bonus;
          const rW = card.ranks[3] + bonus;
          const bg = isPlayer ? 'linear-gradient(145deg,#e7f5ff,#a5d8ff)' : 'linear-gradient(145deg,#fff0f6,#ffc9c9)';
          const border = cell.justFlipped ? '#f59f00' : isPlayer ? '#1c7ed6' : '#c92a2a';
          return `
            <div style="height:86px;border-radius:9px;border:2.5px solid ${border};background:${bg};padding:4px;display:flex;flex-direction:column;justify-content:space-between;align-items:center;position:relative;box-sizing:border-box;">
              <div style="font-size:0.74rem;font-weight:bold;color:#1a1a1a;">${rN}${bonus ? '<span style="color:#2b8a3e;">+</span>' : ''}</div>
              <div style="display:flex;justify-content:space-between;align-items:center;width:100%;padding:0 3px;">
                <span style="font-size:0.74rem;font-weight:bold;">${rW}</span>
                <span style="font-size:1.15rem;">${card.icon}</span>
                <span style="font-size:0.74rem;font-weight:bold;">${rE}</span>
              </div>
              <div style="font-size:0.65rem;font-weight:bold;color:#222;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;">${card.name.slice(0, 11)} · <b>${rS}</b></div>
            </div>
          `;
        }
        const elTag = cell.tileElement ? `${elIcons[cell.tileElement] || '✦'} +1` : '·';
        return `
          <button class="btn" data-mc-cell="${cell.idx}" ${m.status !== 'playing' ? 'disabled' : ''} style="height:86px;border-radius:9px;border:2px dashed ${cell.tileElement ? '#c9a66b' : '#cbb896'};background:${cell.tileElement ? '#fff9e6' : '#f4ecd8'};display:flex;flex-direction:column;justify-content:center;align-items:center;font-size:0.74rem;color:#6b5438;">
            <span style="font-size:1rem;">${cell.tileElement ? (elIcons[cell.tileElement] || '✦') : '+'}</span>
            <span>${elTag}</span>
          </button>
        `;
      }).join('');

      const handHtml = m.playerHand.map((cid) => {
        const c = ManaCards.CARD_BY_ID[cid];
        const isSel = cid === mcSelectedCardId;
        return `
          <button class="btn${isSel ? ' btn-primary' : ''}" data-mc-hand="${cid}" style="width:100%;text-align:left;padding:6px 8px;margin-bottom:5px;border:2px solid ${isSel ? '#1c7ed6' : c.color};display:flex;justify-content:space-between;align-items:center;gap:6px;">
            <div>
              <b style="font-size:0.78rem;">${c.icon} ${c.name}</b> <span class="muted" style="font-size:0.68rem;">${elIcons[c.element] || ''}</span>
              <div style="font-size:0.7rem;font-family:monospace;">N:${c.ranks[0]} E:${c.ranks[1]} S:${c.ranks[2]} W:${c.ranks[3]}</div>
            </div>
            ${isSel ? '<span style="font-size:0.7rem;font-weight:bold;">◀ PICKED</span>' : ''}
          </button>
        `;
      }).join('') || '<div class="muted" style="font-size:0.75rem;">All cards played!</div>';

      const outcomeBanner = m.status !== 'playing'
        ? `<div style="padding:9px 11px;border-radius:9px;border:2px solid ${m.status === 'win' ? '#2b8a3e' : m.status === 'draw' ? '#f59f00' : '#c92a2a'};background:${m.status === 'win' ? '#ebfbee' : m.status === 'draw' ? '#fff9db' : '#fff5f5'};margin-bottom:9px;display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
             <div>
               <b>${m.status === 'win' ? '🏆 VICTORY!' : m.status === 'draw' ? '⚖ DRAW!' : '💀 DEFEAT!'} (${m.playerScore} – ${m.aiScore})</b>
               ${mcLastOutcome && mcLastOutcome.goldEarned ? ` · <b>+${mcLastOutcome.goldEarned}g</b>` : ''}
               ${mcLastOutcome && mcLastOutcome.coinsEarned ? ` · <b>+${mcLastOutcome.coinsEarned} 🪙</b>` : ''}
               ${mcLastOutcome && mcLastOutcome.cardUnlocked ? ` · 🃏 New Card: <b>${mcLastOutcome.cardUnlocked.icon} ${mcLastOutcome.cardUnlocked.name}!</b>` : ''}
             </div>
             <button class="btn btn-primary" id="btn-mc-rematch" style="font-size:0.75rem;padding:4px 11px;">🔁 Play Again</button>
           </div>`
        : '';

      el.mcBody.innerHTML = `
        <div style="display:flex;gap:5px;flex-wrap:wrap;margin-bottom:8px;">${rivalBtns}</div>
        <div style="display:flex;justify-content:space-between;align-items:center;padding:6px 10px;border-radius:8px;background:#2f2219;color:#fff5dc;font-size:0.8rem;margin-bottom:8px;flex-wrap:wrap;gap:6px;">
          <span style="color:#74c0fc;font-weight:bold;">🔵 YOU: ${m.playerScore}</span>
          <span style="font-size:0.74rem;color:#ffe8a3;">${m.lastLog}</span>
          <span style="color:#ff8787;font-weight:bold;">🔴 ${m.rival.icon} ${m.rival.name}: ${m.aiScore}</span>
        </div>
        ${outcomeBanner}
        <div style="display:grid;grid-template-columns:minmax(260px,340px) 1fr;gap:12px;align-items:start;">
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;padding:8px;border-radius:11px;background:#e6d8b9;border:2px solid #c6a86e;">${boardHtml}</div>
          <div>
            <div class="muted" style="font-size:0.73rem;margin-bottom:5px;"><b>Your Hand (Pick a card, then click an open 3×3 tile):</b></div>
            ${handHtml}
            <button class="btn" id="btn-mc-reset" style="font-size:0.72rem;padding:4px 9px;margin-top:4px;">🔄 Restart Match</button>
          </div>
        </div>
      `;

      el.mcBody.querySelectorAll('[data-mc-rival]').forEach((btn) => {
        btn.onclick = () => {
          _startManaCardMatch(btn.dataset.mcRival);
          audio.playSwap();
          renderManaCardsModal();
        };
      });
      el.mcBody.querySelectorAll('[data-mc-hand]').forEach((btn) => {
        btn.onclick = () => {
          mcSelectedCardId = btn.dataset.mcHand;
          audio.playSwap();
          renderManaCardsModal();
        };
      });
      el.mcBody.querySelectorAll('[data-mc-cell]').forEach((btn) => {
        btn.onclick = () => {
          if (!mcSelectedCardId || !mcActiveMatch || mcActiveMatch.status !== 'playing') return;
          const idx = Number(btn.dataset.mcCell);
          const res = ManaCards.playPlayerMoveAndAiReply(mcActiveMatch, idx, mcSelectedCardId);
          if (!res.ok) { showToast(res.reason); return; }
          if (res.playerFlips > 0) audio.playResonance();
          else audio.playSwap();
          if (mcActiveMatch.status !== 'playing') {
            mcLastOutcome = LandMake.recordManaCardDuel(state, mcActiveMatch);
            if (mcActiveMatch.status === 'win') audio.playVictory();
            autoSave();
            renderHomeHub();
            renderTopStatus();
          }
          renderManaCardsModal();
        };
      });
      const remBtn = document.getElementById('btn-mc-rematch');
      if (remBtn) remBtn.onclick = () => { _startManaCardMatch(mcRivalId); audio.playSwap(); renderManaCardsModal(); };
      const rstBtn = document.getElementById('btn-mc-reset');
      if (rstBtn) rstBtn.onclick = () => { _startManaCardMatch(mcRivalId); audio.playSwap(); renderManaCardsModal(); };
    } else if (mcActiveTab === 'deck') {
      const slotBtns = sum.deck.map((cid, idx) => {
        const c = ManaCards.CARD_BY_ID[cid];
        const isSel = idx === mcActiveDeckSlot;
        return `<button class="btn${isSel ? ' btn-primary' : ''}" data-mc-dslot="${idx}" style="font-size:0.74rem;padding:5px 9px;">Slot ${idx + 1}: ${c.icon} ${c.name.slice(0, 12)} (${c.ranks.join('/')})</button>`;
      }).join('');

      const albumCards = ManaCards.CARDS.map((c) => {
        const owned = sum.owned.includes(c.id);
        const inDeck = sum.deck.includes(c.id);
        return `
          <div style="padding:7px 9px;border-radius:9px;border:2px solid ${inDeck ? '#1c7ed6' : owned ? c.color : '#d5c6a8'};background:${owned ? '#fffdf7' : '#f1e9d8'};opacity:${owned ? '1' : '0.78'};display:flex;justify-content:space-between;align-items:center;gap:6px;">
            <div>
              <b style="font-size:0.79rem;">${c.icon} ${c.name}</b> <span class="muted" style="font-size:0.68rem;">[${c.tier.toUpperCase()} · ${elIcons[c.element] || ''}]</span>
              <div style="font-size:0.7rem;font-family:monospace;">N:${c.ranks[0]} · E:${c.ranks[1]} · S:${c.ranks[2]} · W:${c.ranks[3]}</div>
            </div>
            ${owned
              ? `<button class="btn${inDeck ? '' : ' btn-primary'}" data-mc-equip-card="${c.id}" style="font-size:0.7rem;padding:3px 8px;">${inDeck ? 'In Deck' : `Put in Slot ${mcActiveDeckSlot + 1}`}</button>`
              : '<span class="muted" style="font-size:0.69rem;">🔒 Boss / Booster</span>'}
          </div>
        `;
      }).join('');

      el.mcBody.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
          <div style="display:flex;gap:5px;flex-wrap:wrap;">${slotBtns}</div>
          <button class="btn btn-primary" id="btn-mc-booster" style="font-size:0.75rem;padding:5px 11px;">🎁 Buy Booster Pack (${ManaCards.BOOSTER_COST_GOLD}g)</button>
        </div>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:7px;">${albumCards}</div>
      `;

      el.mcBody.querySelectorAll('[data-mc-dslot]').forEach((btn) => {
        btn.onclick = () => { mcActiveDeckSlot = Number(btn.dataset.mcDslot); audio.playSwap(); renderManaCardsModal(); };
      });
      el.mcBody.querySelectorAll('[data-mc-equip-card]').forEach((btn) => {
        btn.onclick = () => {
          const res = LandMake.setManaCardDeckSlot(state, mcActiveDeckSlot, btn.dataset.mcEquipCard);
          if (res.ok) {
            mcActiveMatch = null; // refresh duel hand with new deck
            audio.playResonance();
            showToast(`🃏 Placed ${res.card.icon} ${res.card.name} in Deck Slot ${mcActiveDeckSlot + 1}!`);
            autoSave();
            renderManaCardsModal();
          } else showToast(res.reason);
        };
      });
      const bBtn = document.getElementById('btn-mc-booster');
      if (bBtn) {
        bBtn.onclick = () => {
          const res = LandMake.buyManaCardBooster(state);
          if (res.ok) {
            audio.playVictory();
            showToast(`🎁 Booster Opened! Collected ${res.card.icon} ${res.card.name} (${res.ownedCount}/20)!`);
            autoSave();
            renderHomeHub();
            renderTopStatus();
            renderManaCardsModal();
          } else showToast(res.reason);
        };
      }
    } else {
      el.mcBody.innerHTML = sum.milestones.map((ms) => `
        <div style="padding:10px 12px;border-radius:10px;border:2px solid ${ms.unlocked ? '#2f9e44' : '#d5bd8a'};background:${ms.unlocked ? '#ebfbee' : '#fffdf6'};margin-bottom:8px;">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <b>${ms.icon} ${ms.title}</b>
            <span style="font-size:0.76rem;font-weight:bold;color:${ms.unlocked ? '#2b8a3e' : '#7a654a'};">${ms.unlocked ? '✓ ACTIVE' : 'Locked'}</span>
          </div>
          <div class="muted" style="font-size:0.78rem;margin-top:3px;">${ms.desc}</div>
        </div>
      `).join('');
    }

    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  function openManaCardsModal(tab) {
    if (!el.manaCardsModal || !ManaCards) return;
    if (tab) mcActiveTab = tab;
    if (!mcActiveMatch) _startManaCardMatch(mcRivalId);
    closeAllOverlayModalsForCombat(el.manaCardsModal);
    audio.playSwap();
    renderManaCardsModal();
    el.manaCardsModal.classList.remove('hidden');
    audio.duckMusic(true);
    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  function closeManaCardsModal() {
    if (!el.manaCardsModal || el.manaCardsModal.classList.contains('hidden')) return;
    el.manaCardsModal.classList.add('hidden');
    audio.duckMusic(false);
    renderHomeHub();
    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  if (el.btnManaCards) el.btnManaCards.onclick = () => openManaCardsModal('duel');
  if (el.btnMcClose) el.btnMcClose.onclick = () => closeManaCardsModal();

  // ---- Ulkan Mines Crystal Quarry & 5x5 Subterranean Excavation Modal ----
  let umActiveTab = 'dig';
  let umSelectedTool = 'pickaxe';
  let umActiveExpedition = null;
  let umLastSettlement = null;

  function _startUlkanExpedition(depthId) {
    if (!UlkanMines || !LandMake.startUlkanDig) return false;
    const res = LandMake.startUlkanDig(state, depthId);
    if (!res.ok) {
      showToast(res.reason || 'Cannot enter this mine shaft.');
      return false;
    }
    umActiveExpedition = res.expedition;
    umLastSettlement = null;
    autoSave();
    renderTopStatus();
    return true;
  }

  function renderUlkanMinesModal() {
    if (!el.ulkanMinesModal || !UlkanMines || !LandMake.summarizeUlkanMines) return;
    const sum = LandMake.summarizeUlkanMines(state);
    if (!sum) return;

    if (el.umSummary) {
      const b = sum.bonuses || {};
      const gemTxt = b.activeGemName ? `${b.activeGemIcon || '💎'} ${b.activeGemName}` : 'No Aspect Gem Socketed';
      el.umSummary.textContent = `Digs: ${sum.totalDigs} · Catalog: ${sum.discoveredCount}/${sum.totalCatalog} · Ore Dust: ${sum.oreDust} · Gold: ${state.gold}g · ${gemTxt}`;
    }

    if (el.umTabs) {
      const tabs = [
        { id: 'dig', label: '⛏ 5×5 Dig Shaft' },
        { id: 'catalog', label: `💎 Geodes & Refining (${sum.discoveredCount}/${sum.totalCatalog})` },
        { id: 'milestones', label: `🏆 Master Miner (${(sum.bonuses && sum.bonuses.unlockedMilestones) || 0}/3)` },
      ];
      el.umTabs.innerHTML = tabs
        .map((t) => `<button class="btn ${umActiveTab === t.id ? 'btn-primary' : ''}" data-um-tab="${t.id}" style="padding:5px 11px;font-size:0.78rem;">${t.label}</button>`)
        .join('');
      el.umTabs.querySelectorAll('[data-um-tab]').forEach((btn) => {
        btn.onclick = () => {
          umActiveTab = btn.getAttribute('data-um-tab');
          audio.playSwap();
          renderUlkanMinesModal();
        };
      });
    }

    if (!el.umBody) return;

    if (umActiveTab === 'dig') {
      const depthBtns = sum.depths.map((d) => {
        const active = umActiveExpedition && umActiveExpedition.depthId === d.id;
        const lockTxt = d.unlocked ? (d.permitGold > 0 ? `${d.permitGold}g` : 'Free') : `🔒 ${d.unlockDigs} Digs`;
        return `<button class="btn ${active ? 'btn-primary' : ''}" data-um-depth="${d.id}" ${d.unlocked ? '' : 'disabled'} style="padding:5px 9px;font-size:0.74rem;${d.unlocked ? `border-color:${d.color};` : 'opacity:0.5;'}">${d.icon} ${d.name} (${lockTxt})</button>`;
      }).join('');

      let expHtml = '';
      if (!umActiveExpedition) {
        expHtml = `
          <div style="padding:18px;border-radius:12px;border:1px solid rgba(217,146,82,0.4);background:linear-gradient(135deg, rgba(28,22,18,0.92), rgba(42,30,22,0.88));text-align:center;">
            <div style="font-size:1.1rem;font-weight:700;color:#fde68a;margin-bottom:6px;">⛏ Ready to Descend into Ulkan Mines</div>
            <div class="muted" style="font-size:0.79rem;margin-bottom:12px;">Pick an unlocked shaft above. Use <b>Sonar Ping</b> to reveal hidden Crystals &amp; disarm unstable Fault Veins before swinging your Pickaxe or Seismic Blast!</div>
            <button class="btn btn-primary" data-um-depth="depth_copper" style="padding:7px 16px;">⛏ Enter Copper Gallery (Free)</button>
          </div>
        `;
      } else {
        const exp = umActiveExpedition;
        const stabPct = Math.max(0, Math.min(100, Math.round((exp.stability / exp.maxStability) * 100)));
        const stabColor = stabPct > 50 ? '#4ade80' : stabPct > 25 ? '#fbbf24' : '#f87171';
        const isActive = exp.status === 'active';

        const toolBtns = UlkanMines.MINING_TOOLS.map((t) => {
          const sel = umSelectedTool === t.id;
          return `<button class="btn ${sel ? 'btn-primary' : ''}" data-um-tool="${t.id}" ${isActive ? '' : 'disabled'} style="padding:6px 10px;font-size:0.75rem;" title="${t.desc}">${t.icon} ${t.name} (-${t.stabilityCost}%)</button>`;
        }).join('');

        const cellsHtml = exp.board.map((tile) => {
          const item = tile.findId ? UlkanMines.GEODE_BY_ID[tile.findId] : null;
          let bg = 'rgba(46,38,34,0.92)';
          let border = 'rgba(148,132,118,0.45)';
          let content = '';
          if (tile.layersLeft > 0) {
            if (tile.maxLayers === 3 && tile.layersLeft === 3) bg = 'linear-gradient(135deg,#27222a,#1c1820)';
            else if (tile.layersLeft === 2) bg = 'linear-gradient(135deg,#473c35,#332a25)';
            else bg = 'linear-gradient(135deg,#665649,#4c3f35)';
            if (tile.radar === 'crystal') {
              border = '#facc15';
              content = `<div style="font-size:0.98rem;color:#fde047;">✦</div><div style="font-size:0.62rem;color:#fef08a;">L${tile.layersLeft}</div>`;
            } else if (tile.radar === 'fault') {
              border = '#ef4444';
              content = `<div style="font-size:0.92rem;color:#fca5a5;">⚠</div><div style="font-size:0.62rem;color:#fecaca;">Safe</div>`;
            } else {
              const rockGlyph = tile.layersLeft >= 3 ? '▓▓▓' : tile.layersLeft === 2 ? '▓▓' : '▓';
              content = `<div style="font-size:0.72rem;color:#d6cbc0;letter-spacing:1px;">${rockGlyph}</div><div style="font-size:0.6rem;color:#a89b8e;">${tile.radar === 'clear' ? '·' : `L${tile.layersLeft}`}</div>`;
            }
          } else if (tile.collected && item) {
            bg = 'rgba(30,45,38,0.92)';
            border = item.color || '#fbbf24';
            content = `<div style="font-size:1.1rem;line-height:1;">${item.icon}</div><div style="font-size:0.56rem;color:#fef3c7;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:62px;">${item.name.split(' ')[0]}</div>`;
          } else if (tile.hasFault) {
            bg = 'rgba(58,24,24,0.88)';
            border = 'rgba(248,113,113,0.6)';
            content = `<div style="font-size:0.88rem;color:#f87171;">💥</div><div style="font-size:0.58rem;color:#fca5a5;">Fault</div>`;
          } else {
            bg = 'rgba(22,19,17,0.75)';
            border = 'rgba(92,82,74,0.35)';
            content = `<div style="font-size:0.64rem;color:#78716c;">Dug</div>`;
          }
          return `<button type="button" data-um-tile="${tile.idx}" ${isActive ? '' : 'disabled'} style="height:56px;border-radius:8px;border:2px solid ${border};background:${bg};color:#fff;cursor:${isActive ? 'pointer' : 'default'};display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;padding:2px;">${content}</button>`;
        }).join('');

        let outcomeHtml = '';
        if (!isActive && umLastSettlement) {
          const title = exp.status === 'motherlode'
            ? '✨ MOTHERLODE CLEAR (+40% Gold & +1 Spirit Coin)!'
            : exp.status === 'cave_in'
              ? '🪨 CAVE-IN — Minecart Rescue Retained 50% Haul'
              : '🚂 Extracted Safely with Full Haul!';
          const bgCol = exp.status === 'motherlode' ? 'rgba(234,179,8,0.18)' : exp.status === 'cave_in' ? 'rgba(239,68,68,0.18)' : 'rgba(34,197,94,0.18)';
          outcomeHtml = `
            <div style="margin-top:8px;padding:9px 12px;border-radius:10px;background:${bgCol};border:1px solid rgba(255,255,255,0.2);display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
              <div>
                <div style="font-weight:700;font-size:0.84rem;">${title}</div>
                <div style="font-size:0.75rem;color:#e7e5e4;">Earned +${umLastSettlement.goldEarned}g · +${umLastSettlement.oreDustEarned} Ore Dust${umLastSettlement.coinsEarned ? ` · +${umLastSettlement.coinsEarned} 🪙` : ''}${umLastSettlement.newlyDiscovered.length ? ` · ${umLastSettlement.newlyDiscovered.length} NEW Catalog Find${umLastSettlement.newlyDiscovered.length > 1 ? 's' : ''}!` : ''}</div>
              </div>
              <button class="btn btn-primary" data-um-depth="${exp.depthId}" style="padding:5px 12px;font-size:0.76rem;">⛏ Dig Again</button>
            </div>
          `;
        }

        const logHtml = (exp.log || []).slice(0, 4).map((line) => `<div style="font-size:0.72rem;color:#d6d3d1;">• ${line}</div>`).join('');

        expHtml = `
          <div style="padding:10px 12px;border-radius:12px;border:1px solid rgba(217,146,82,0.42);background:linear-gradient(135deg, rgba(24,20,18,0.95), rgba(38,29,24,0.92));">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px;">
              <div style="font-weight:700;font-size:0.88rem;color:#fde68a;">${exp.depthName} · Finds ${exp.foundIds.length}/${exp.totalFinds} · Haul: ${exp.haulGold}g, ${exp.haulDust} Dust${exp.haulCoins ? `, ${exp.haulCoins} 🪙` : ''}</div>
              ${isActive ? `<button class="btn btn-primary" id="btn-um-extract" style="padding:4px 11px;font-size:0.75rem;">🚂 Extract Haul</button>` : ''}
            </div>
            <div style="margin-bottom:8px;">
              <div style="display:flex;justify-content:space-between;font-size:0.72rem;margin-bottom:2px;">
                <span>Tunnel Stability</span>
                <span style="color:${stabColor};font-weight:700;">${exp.stability}% / ${exp.maxStability}%</span>
              </div>
              <div style="height:8px;border-radius:999px;background:rgba(255,255,255,0.12);overflow:hidden;">
                <div style="width:${stabPct}%;height:100%;background:${stabColor};transition:width 0.18s;"></div>
              </div>
            </div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">${toolBtns}</div>
            <div style="display:grid;grid-template-columns:repeat(5, minmax(54px, 1fr));gap:6px;max-width:390px;margin:0 auto;">${cellsHtml}</div>
            ${outcomeHtml}
            <div style="margin-top:8px;padding-top:6px;border-top:1px solid rgba(255,255,255,0.1);">${logHtml}</div>
          </div>
        `;
      }

      el.umBody.innerHTML = `
        <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">${depthBtns}</div>
        ${expHtml}
      `;

      el.umBody.querySelectorAll('[data-um-depth]').forEach((btn) => {
        btn.onclick = () => {
          const dId = btn.getAttribute('data-um-depth');
          if (umActiveExpedition && umActiveExpedition.status === 'active' && umActiveExpedition.foundIds.length > 0 && !umActiveExpedition.settled) {
            LandMake.settleUlkanDig(state, umActiveExpedition);
          }
          if (_startUlkanExpedition(dId)) {
            audio.playSwap();
            renderUlkanMinesModal();
          }
        };
      });

      el.umBody.querySelectorAll('[data-um-tool]').forEach((btn) => {
        btn.onclick = () => {
          umSelectedTool = btn.getAttribute('data-um-tool');
          audio.playSwap();
          renderUlkanMinesModal();
        };
      });

      el.umBody.querySelectorAll('[data-um-tile]').forEach((btn) => {
        btn.onclick = () => {
          if (!umActiveExpedition || umActiveExpedition.status !== 'active') return;
          const idx = Number(btn.getAttribute('data-um-tile'));
          const res = UlkanMines.applyMiningTool(umActiveExpedition, umSelectedTool, idx);
          if (!res.ok) return;
          if (res.unearthed && res.unearthed.length > 0) audio.playResonance();
          else if (res.toolId === 'sonar') audio.playSwap();
          else audio.playHit(res.toolId === 'seismic');
          if (umActiveExpedition.status === 'motherlode' || umActiveExpedition.status === 'cave_in') {
            umLastSettlement = LandMake.settleUlkanDig(state, umActiveExpedition);
            autoSave();
            renderTopStatus();
            if (umActiveExpedition.status === 'motherlode') {
              showToast(`✨ Motherlode Clear! +${umLastSettlement.goldEarned}g & +${umLastSettlement.oreDustEarned} Ore Dust!`);
            } else {
              showToast(`🪨 Cave-In! Rescued +${umLastSettlement.goldEarned}g & +${umLastSettlement.oreDustEarned} Ore Dust.`);
            }
          }
          renderUlkanMinesModal();
        };
      });

      const extractBtn = el.umBody.querySelector('#btn-um-extract');
      if (extractBtn) {
        extractBtn.onclick = () => {
          if (!umActiveExpedition || umActiveExpedition.settled) return;
          umLastSettlement = LandMake.settleUlkanDig(state, umActiveExpedition);
          audio.playResonance();
          autoSave();
          renderTopStatus();
          showToast(`🚂 Extracted! +${umLastSettlement.goldEarned}g, +${umLastSettlement.oreDustEarned} Ore Dust${umLastSettlement.coinsEarned ? `, +${umLastSettlement.coinsEarned} 🪙` : ''}.`);
          renderUlkanMinesModal();
        };
      }
    } else if (umActiveTab === 'catalog') {
      const gemsHtml = sum.gems.map((g) => {
        const actionBtn = g.equipped
          ? `<button class="btn" data-um-unequip="1" style="padding:4px 10px;font-size:0.74rem;">Unequip</button>`
          : g.crafted
            ? `<button class="btn btn-primary" data-um-equip="${g.id}" style="padding:4px 10px;font-size:0.74rem;">Socket Gem</button>`
            : `<button class="btn btn-primary" data-um-craft="${g.id}" ${g.canCraft ? '' : 'disabled'} style="padding:4px 10px;font-size:0.74rem;">⚒ Refine (${g.dustCost} Dust · ${g.goldCost}g)</button>`;
        return `
          <div style="padding:9px 11px;border-radius:10px;border:1px solid ${g.equipped ? g.color : 'rgba(255,255,255,0.14)'};background:rgba(28,24,22,0.88);display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
            <div>
              <div style="font-weight:700;font-size:0.84rem;color:${g.color};">${g.icon} ${g.name} ${g.equipped ? '<span style="font-size:0.7rem;color:#4ade80;">[ACTIVE]</span>' : ''}</div>
              <div style="font-size:0.75rem;color:#fef3c7;">${g.summary}</div>
              <div class="muted" style="font-size:0.7rem;">${g.lore}</div>
            </div>
            ${actionBtn}
          </div>
        `;
      }).join('');

      const catalogHtml = sum.catalog.map((c) => `
        <div style="padding:7px 9px;border-radius:9px;border:1px solid ${c.discovered ? c.color : 'rgba(255,255,255,0.1)'};background:rgba(24,20,18,0.86);opacity:${c.discovered ? 1 : 0.62};">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:4px;">
            <span style="font-weight:700;font-size:0.77rem;color:${c.discovered ? c.color : '#a8a29e'};">${c.discovered ? `${c.icon} ${c.name}` : '❓ Undiscovered Vein'}</span>
            <span style="font-size:0.66rem;color:#d6d3d1;">D${c.minTier}+ · ${c.rarity}</span>
          </div>
          <div style="font-size:0.69rem;color:#e7e5e4;margin-top:2px;">${c.discovered ? `${c.gold}g · ${c.oreDust} Dust${c.spiritCoins ? ` · ${c.spiritCoins} 🪙` : ''} · Found ×${c.count}` : `Hidden in Depth ${c.minTier}+ strata`}</div>
        </div>
      `).join('');

      el.umBody.innerHTML = `
        <div style="margin-bottom:10px;">
          <div style="font-weight:700;font-size:0.86rem;color:#fde68a;margin-bottom:6px;">🔨 Watts' Dwarven Aspect Gems (1 Active in 2.5D Combat · Ore Dust: ${sum.oreDust} · Gold: ${state.gold}g)</div>
          <div style="display:grid;gap:7px;">${gemsHtml}</div>
        </div>
        <div>
          <div style="font-weight:700;font-size:0.86rem;color:#fde68a;margin-bottom:6px;">💎 Geode, Fossil &amp; Mythic Core Catalog (${sum.discoveredCount}/${sum.totalCatalog})</div>
          <div style="display:grid;grid-template-columns:repeat(auto-fill, minmax(210px, 1fr));gap:6px;">${catalogHtml}</div>
        </div>
      `;

      el.umBody.querySelectorAll('[data-um-craft]').forEach((btn) => {
        btn.onclick = () => {
          const res = LandMake.craftUlkanAspectGem(state, btn.getAttribute('data-um-craft'));
          if (res.ok) {
            audio.playResonance();
            autoSave();
            renderTopStatus();
            showToast(`💎 Watts forged & socketed ${res.gem.name}!`);
            renderUlkanMinesModal();
          } else {
            showToast(res.reason);
          }
        };
      });
      el.umBody.querySelectorAll('[data-um-equip]').forEach((btn) => {
        btn.onclick = () => {
          const res = LandMake.equipUlkanAspectGem(state, btn.getAttribute('data-um-equip'));
          if (res.ok) {
            audio.playSwap();
            autoSave();
            showToast(`💎 Socketed ${res.gem.name} for 2.5D combat!`);
            renderUlkanMinesModal();
          }
        };
      });
      el.umBody.querySelectorAll('[data-um-unequip]').forEach((btn) => {
        btn.onclick = () => {
          LandMake.equipUlkanAspectGem(state, null);
          audio.playSwap();
          autoSave();
          renderUlkanMinesModal();
        };
      });
    } else {
      const b = sum.bonuses || {};
      const milesHtml = sum.milestones.map((m) => `
        <div style="padding:10px 12px;border-radius:10px;border:1px solid ${m.unlocked ? '#fbbf24' : 'rgba(255,255,255,0.14)'};background:rgba(28,24,22,0.88);display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
          <div>
            <div style="font-weight:700;font-size:0.84rem;color:${m.unlocked ? '#fde047' : '#d6d3d1'};">${m.icon} ${m.name} ${m.unlocked ? '✓ UNLOCKED' : ''}</div>
            <div class="muted" style="font-size:0.74rem;">${m.desc}</div>
          </div>
          <div style="font-size:0.74rem;color:#e7e5e4;">Digs ${Math.min(sum.totalDigs, m.reqDigs)}/${m.reqDigs} · Finds ${Math.min(sum.discoveredCount, m.reqDiscovered)}/${m.reqDiscovered}</div>
        </div>
      `).join('');
      const histHtml = (sum.history || []).length
        ? sum.history.map((h) => `<div style="font-size:0.73rem;color:#d6d3d1;">• <b>${h.depthName}</b> (${h.outcome}): ${h.finds}/${h.totalFinds} finds · +${h.gold}g · +${h.oreDust} Dust</div>`).join('')
        : '<div class="muted" style="font-size:0.74rem;">No excavations logged yet. Descend into Copper Gallery to begin!</div>';

      el.umBody.innerHTML = `
        <div style="padding:10px 12px;border-radius:10px;background:rgba(234,179,8,0.1);border:1px solid rgba(251,191,36,0.35);margin-bottom:9px;font-size:0.78rem;">
          <b>Active Ulkan Quarry Combat Bonuses:</b> +${b.atkBonus || 0} ATK · +${b.defBonus || 0} DEF · +${b.hpBonus || 0} HP · +${Math.round((b.critBonus || 0) * 100)}% Crit · +${b.bossDmgPct || 0}% Boss DMG · +${b.staggerBonusPct || 0}% Stagger · +${b.lootBonusPct || 0}% Loot/Gold
        </div>
        <div style="display:grid;gap:7px;margin-bottom:10px;">${milesHtml}</div>
        <div style="padding:9px 11px;border-radius:10px;border:1px solid rgba(255,255,255,0.12);background:rgba(22,19,17,0.85);">
          <div style="font-weight:700;font-size:0.8rem;color:#fde68a;margin-bottom:4px;">📜 Recent Quarry Expeditions (Motherlodes: ${sum.motherlodeClears} · Cave-Ins: ${sum.caveIns})</div>
          ${histHtml}
        </div>
      `;
    }

    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  function openUlkanMinesModal(tab) {
    if (!el.ulkanMinesModal || !UlkanMines) return;
    if (tab) umActiveTab = tab;
    if (!umActiveExpedition) _startUlkanExpedition('depth_copper');
    closeAllOverlayModalsForCombat(el.ulkanMinesModal);
    audio.playSwap();
    renderUlkanMinesModal();
    el.ulkanMinesModal.classList.remove('hidden');
    audio.duckMusic(true);
    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  function closeUlkanMinesModal() {
    if (!el.ulkanMinesModal || el.ulkanMinesModal.classList.contains('hidden')) return;
    el.ulkanMinesModal.classList.add('hidden');
    audio.duckMusic(false);
    renderHomeHub();
    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  if (el.btnUlkanMines) el.btnUlkanMines.onclick = () => openUlkanMinesModal('dig');
  if (el.btnUmClose) el.btnUmClose.onclick = () => closeUlkanMinesModal();

  // ---- Geo Academy of Magic & Mana Conduit Circuitry Modal ----
  let gaActiveTab = 'lab';
  let gaActiveCircuit = null;
  let gaLastSettlement = null;

  function _startGeoThesis(thesisId) {
    if (!GeoAcademy || !LandMake.startGeoThesis) return false;
    const res = LandMake.startGeoThesis(state, thesisId);
    if (!res.ok) {
      showToast(res.reason || 'Thesis locked.');
      return false;
    }
    gaActiveCircuit = res.circuit;
    gaLastSettlement = null;
    return true;
  }

  function _startGeoPractice(tierId) {
    if (!GeoAcademy || !LandMake.startGeoPractice) return false;
    const res = LandMake.startGeoPractice(state, tierId);
    if (!res.ok) {
      showToast(res.reason || 'Practice hall locked.');
      return false;
    }
    gaActiveCircuit = res.circuit;
    gaLastSettlement = null;
    return true;
  }

  function _handleGeoCircuitSolved() {
    if (!gaActiveCircuit || gaActiveCircuit.status !== 'solved' || gaActiveCircuit.settled) return;
    const res = LandMake.settleGeoCircuit(state, gaActiveCircuit);
    if (!res.ok) return;
    gaLastSettlement = res;
    autoSave();
    renderTopStatus();
    if (audio && audio.playArtifact) audio.playArtifact();
    const starTxt = '★'.repeat(res.stars);
    const sigTxt = res.unlockedSigil ? ` · Unlocked ${res.unlockedSigil.icon} ${res.unlockedSigil.name}!` : '';
    showToast(`🎓 Circuit Stabilized (${starTxt})! +${res.creditsEarned} Credits · +${res.goldEarned}G${sigTxt}`);
  }

  function renderGeoAcademyModal() {
    if (!el.geoAcademyModal || !GeoAcademy || !LandMake.summarizeGeoAcademy) return;
    const sum = LandMake.summarizeGeoAcademy(state);
    if (!sum) return;
    const gaState = GeoAcademy.ensureGeoAcademyState(state);

    if (el.gaSummary) {
      const eqTxt = sum.equippedSigil
        ? `${sum.equippedSigil.icon} ${sum.equippedSigil.name} ${'★'.repeat(sum.equippedRank)}`
        : 'No Arcane Sigil Equipped';
      el.gaSummary.textContent = `${sum.rank.icon} ${sum.rank.title} · Theses: ${sum.thesesSolved}/${sum.thesesTotal} · Credits: ${sum.credits} · Gold: ${state.gold}g · Essence: ${state.manaEssence || 0} · ${eqTxt}`;
    }

    if (el.gaTabs) {
      const tabs = [
        { id: 'lab', label: '🔮 Conduit Lab' },
        { id: 'sigils', label: `⚡ Arcane Sigils (${sum.unlockedSigilsCount}/${sum.sigilsTotal})` },
        { id: 'milestones', label: `🏆 Faculty & Milestones (${sum.unlockedMilestones.length}/${sum.milestonesTotal})` },
      ];
      el.gaTabs.innerHTML = tabs
        .map((t) => `<button class="btn ${gaActiveTab === t.id ? 'btn-primary' : ''}" data-ga-tab="${t.id}" style="padding:5px 11px;font-size:0.78rem;">${t.label}</button>`)
        .join('');
      el.gaTabs.querySelectorAll('[data-ga-tab]').forEach((btn) => {
        btn.onclick = () => {
          gaActiveTab = btn.getAttribute('data-ga-tab');
          audio.playSwap();
          renderGeoAcademyModal();
        };
      });
    }

    if (!el.gaBody) return;

    if (gaActiveTab === 'lab') {
      if (!gaActiveCircuit) {
        const nextUnsolved = GeoAcademy.SPIRIT_THESES.find((t) => GeoAcademy.isThesisUnlocked(state, t.id) && !gaState.solvedTheses[t.id]);
        _startGeoThesis((nextUnsolved && nextUnsolved.id) || 'thesis_wisp');
      }
      const c = gaActiveCircuit;
      const tier = GeoAcademy.TIER_BY_ID[c.tierId] || GeoAcademy.ACADEMY_TIERS[0];

      const thesisBtns = GeoAcademy.SPIRIT_THESES.map((t) => {
        const unlocked = GeoAcademy.isThesisUnlocked(state, t.id);
        const solvedRec = gaState.solvedTheses[t.id];
        const isCurrent = c && c.mode === 'thesis' && c.thesisId === t.id;
        const starsTxt = solvedRec ? ` ${'★'.repeat(solvedRec.bestStars || 1)}` : '';
        return `<button class="btn ${isCurrent ? 'btn-primary' : ''}" data-ga-thesis="${t.id}" ${unlocked ? '' : 'disabled'} style="padding:4px 8px;font-size:0.73rem;${unlocked ? '' : 'opacity:0.48;'}">${unlocked ? t.icon : '🔒'} ${t.spiritName}${starsTxt}</button>`;
      }).join('');

      const practiceBtns = GeoAcademy.ACADEMY_TIERS.map((tr) => {
        const unlocked = GeoAcademy.isTierUnlocked(state, tr.id);
        const isCurrent = c && c.mode === 'practice' && c.tierId === tr.id;
        return `<button class="btn ${isCurrent ? 'btn-primary' : ''}" data-ga-practice="${tr.id}" ${unlocked ? '' : 'disabled'} style="padding:4px 8px;font-size:0.72rem;${unlocked ? '' : 'opacity:0.48;'}">${unlocked ? tr.icon : '🔒'} ${tr.gridSize}×${tr.gridSize} ${tr.name.split(' ')[0]}</button>`;
      }).join('');

      const tileSize = c.gridSize === 5 ? 62 : 74;
      const tilesHtml = c.tiles.map((t) => {
        const borderCol = t.kind === 'source'
          ? c.color
          : t.kind === 'sink'
            ? (t.powered ? '#fff9db' : c.color)
            : t.kind === 'prism'
              ? (t.powered ? '#ffd43b' : '#b197fc')
              : t.powered
                ? c.color
                : 'rgba(255,255,255,0.16)';
        const bgCol = t.kind === 'void'
          ? 'rgba(18,14,14,0.92)'
          : t.powered
            ? 'rgba(42,36,56,0.92)'
            : 'rgba(24,20,26,0.88)';
        const glow = t.powered ? `box-shadow:0 0 11px ${c.color}66 inset;` : '';
        const cursor = t.locked || c.status !== 'active' ? 'default' : 'pointer';
        const title = t.kind === 'source'
          ? 'Mana Core (Source)'
          : t.kind === 'sink'
            ? 'Spirit Crystal Sink'
            : t.kind === 'prism'
              ? 'Prism Amplifier (+Bonus Credits & Gold when energized!)'
              : t.kind === 'void'
                ? 'Cracked Void Blocker'
                : 'Click: Rotate CW · Right-Click: Rotate CCW';
        return `<button type="button" data-ga-tile="${t.idx}" title="${title}" style="width:${tileSize}px;height:${tileSize}px;padding:3px;border-radius:9px;border:2px solid ${borderCol};background:${bgCol};${glow}cursor:${cursor};transition:transform 0.1s ease;">${GeoAcademy.renderTileSvg(t, c.color)}</button>`;
      }).join('');

      const hintCost = c.hintsUsed === 0 ? 'Free' : '15G';
      const settleHtml = gaLastSettlement
        ? `<div style="margin-top:8px;padding:9px 11px;border-radius:10px;background:rgba(105,219,124,0.14);border:1px solid rgba(105,219,124,0.45);font-size:0.78rem;">
            <div style="font-weight:700;color:#b2f2bb;">✨ Circuit Stabilized! ${'★'.repeat(gaLastSettlement.stars)} (${gaLastSettlement.moves} moves)${gaLastSettlement.prismOverdrive ? ' · 💎 PRISM OVERDRIVE!' : ''}</div>
            <div style="margin-top:3px;">Earned <b>+${gaLastSettlement.creditsEarned} Credits</b> · <b>+${gaLastSettlement.goldEarned}G</b>${gaLastSettlement.essenceEarned ? ` · <b>+${gaLastSettlement.essenceEarned} Essence</b>` : ''}${gaLastSettlement.spiritCoinsEarned ? ` · <b>+${gaLastSettlement.spiritCoinsEarned} Spirit Coin</b>` : ''}</div>
            ${gaLastSettlement.unlockedSigil ? `<div style="margin-top:3px;color:#ffe066;">⚡ Unlocked Arcane Sigil: <b>${gaLastSettlement.unlockedSigil.icon} ${gaLastSettlement.unlockedSigil.name}</b> (Rank I)!</div>` : ''}
            <div style="margin-top:6px;display:flex;gap:6px;flex-wrap:wrap;">
              <button class="btn btn-primary" id="btn-ga-next-practice" style="padding:4px 10px;font-size:0.74rem;">🎲 New ${tier.name} Practice</button>
              <button class="btn" id="btn-ga-goto-sigils" style="padding:4px 10px;font-size:0.74rem;">⚡ Manage Sigils</button>
            </div>
          </div>`
        : '';

      el.gaBody.innerHTML = `
        <div style="position:relative;border-radius:10px;overflow:hidden;border:1px solid rgba(255,224,102,0.3);margin-bottom:9px;background:linear-gradient(90deg,rgba(22,18,34,0.92),rgba(22,18,34,0.72)),url('${tier.bgImage}') center/cover;">
          <div style="padding:9px 12px;">
            <div style="font-weight:700;font-size:0.86rem;color:${c.color};">${c.icon} ${c.name} <span class="muted" style="font-weight:400;font-size:0.74rem;">(${tier.name} · ${c.gridSize}×${c.gridSize})</span></div>
            <div style="font-size:0.75rem;color:#f1ece1;margin-top:2px;font-style:italic;">${c.facultyQuote}</div>
          </div>
        </div>

        <div style="display:flex;flex-wrap:wrap;gap:5px;align-items:center;margin-bottom:6px;">
          <span class="muted" style="font-size:0.73rem;font-weight:700;">Spirit Theses:</span>
          ${thesisBtns}
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:5px;align-items:center;margin-bottom:9px;">
          <span class="muted" style="font-size:0.73rem;font-weight:700;">Endless Practice (Free):</span>
          ${practiceBtns}
        </div>

        <div style="display:grid;grid-template-columns:auto 1fr;gap:14px;align-items:start;">
          <div style="display:grid;grid-template-columns:repeat(${c.gridSize}, ${tileSize}px);gap:5px;padding:9px;border-radius:12px;background:rgba(16,13,22,0.88);border:1px solid rgba(255,255,255,0.14);">
            ${tilesHtml}
          </div>
          <div style="min-width:220px;">
            <div style="padding:9px 11px;border-radius:10px;background:rgba(28,24,36,0.82);border:1px solid rgba(255,255,255,0.12);font-size:0.78rem;line-height:1.5;">
              <div><b>Sinks Energized:</b> <span style="color:${c.sinksPowered >= c.sinksTotal ? '#69db7c' : '#ffe066'};">${c.sinksPowered} / ${c.sinksTotal}</span></div>
              ${c.prismsTotal > 0 ? `<div><b>💎 Prisms Amplified:</b> <span style="color:${c.prismsPowered >= c.prismsTotal ? '#ffd43b' : '#b197fc'};">${c.prismsPowered} / ${c.prismsTotal}</span> <span class="muted">(+Bonus)</span></div>` : ''}
              <div><b>Rotations:</b> ${c.moves} <span class="muted">(3★ Par ≤ ${c.parMoves}, 0 Hints)</span></div>
              <div class="muted" style="font-size:0.72rem;margin-top:4px;">Left-click pipe = ↻ 90° CW · Right-click = ↺ 90° CCW</div>
              <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px;">
                <button class="btn" id="btn-ga-hint" ${c.status !== 'active' ? 'disabled' : ''} style="padding:5px 10px;font-size:0.75rem;">✨ Mana Hint (${hintCost})</button>
                <button class="btn" id="btn-ga-reset" ${c.settled ? 'disabled' : ''} style="padding:5px 10px;font-size:0.75rem;">↺ Reset Board</button>
              </div>
            </div>
            ${settleHtml}
          </div>
        </div>
      `;

      el.gaBody.querySelectorAll('[data-ga-thesis]').forEach((btn) => {
        btn.onclick = () => {
          const tid = btn.getAttribute('data-ga-thesis');
          if (_startGeoThesis(tid)) {
            audio.playSwap();
            renderGeoAcademyModal();
          }
        };
      });
      el.gaBody.querySelectorAll('[data-ga-practice]').forEach((btn) => {
        btn.onclick = () => {
          const tierId = btn.getAttribute('data-ga-practice');
          if (_startGeoPractice(tierId)) {
            audio.playSwap();
            renderGeoAcademyModal();
          }
        };
      });
      el.gaBody.querySelectorAll('[data-ga-tile]').forEach((btn) => {
        const idx = Number(btn.getAttribute('data-ga-tile'));
        btn.onclick = (ev) => {
          const delta = ev && ev.shiftKey ? -1 : 1;
          const r = GeoAcademy.rotateCircuitTile(gaActiveCircuit, idx, delta);
          if (r.ok) {
            audio.playSwap();
            if (r.solved) _handleGeoCircuitSolved();
            renderGeoAcademyModal();
          }
        };
        btn.oncontextmenu = (ev) => {
          ev.preventDefault();
          const r = GeoAcademy.rotateCircuitTile(gaActiveCircuit, idx, -1);
          if (r.ok) {
            audio.playSwap();
            if (r.solved) _handleGeoCircuitSolved();
            renderGeoAcademyModal();
          }
        };
      });
      const btnHint = el.gaBody.querySelector('#btn-ga-hint');
      if (btnHint) {
        btnHint.onclick = () => {
          const r = GeoAcademy.applyCircuitHint(state, gaActiveCircuit);
          if (!r.ok) {
            showToast(r.reason || 'No hint available.');
            return;
          }
          audio.playSwap();
          renderTopStatus();
          if (r.solved) _handleGeoCircuitSolved();
          renderGeoAcademyModal();
        };
      }
      const btnReset = el.gaBody.querySelector('#btn-ga-reset');
      if (btnReset) {
        btnReset.onclick = () => {
          GeoAcademy.resetCircuitBoard(gaActiveCircuit);
          audio.playSwap();
          renderGeoAcademyModal();
        };
      }
      const btnNextPrac = el.gaBody.querySelector('#btn-ga-next-practice');
      if (btnNextPrac) {
        btnNextPrac.onclick = () => {
          if (_startGeoPractice(c.tierId)) {
            audio.playSwap();
            renderGeoAcademyModal();
          }
        };
      }
      const btnGotoSig = el.gaBody.querySelector('#btn-ga-goto-sigils');
      if (btnGotoSig) {
        btnGotoSig.onclick = () => {
          gaActiveTab = 'sigils';
          audio.playSwap();
          renderGeoAcademyModal();
        };
      }
    } else if (gaActiveTab === 'sigils') {
      const cardsHtml = GeoAcademy.ARCANE_SIGILS.map((s) => {
        const rank = gaState.sigilRanks[s.id] || 0;
        const unlocked = rank >= 1;
        const equipped = gaState.equippedSigilId === s.id;
        const scaled = unlocked ? GeoAcademy.getScaledSigilBonuses(s.id, rank) : s.baseBonuses;
        const statParts = [];
        if (scaled.atkBonus) statParts.push(`+${scaled.atkBonus} ATK`);
        if (scaled.defBonus) statParts.push(`+${scaled.defBonus} DEF`);
        if (scaled.hpBonus) statParts.push(`+${scaled.hpBonus} HP`);
        if (scaled.critBonus) statParts.push(`+${Math.round(scaled.critBonus * 100)}% Crit`);
        if (scaled.stMultBonus) statParts.push(`+${Math.round(scaled.stMultBonus * 100)}% ST`);
        if (scaled.bossDmgPct) statParts.push(`+${scaled.bossDmgPct}% Boss DMG`);
        if (scaled.staggerBonusPct) statParts.push(`+${scaled.staggerBonusPct}% Stagger`);
        if (scaled.lootBonusPct) statParts.push(`+${scaled.lootBonusPct}% Loot`);
        if (scaled.instBonus) statParts.push(`+${scaled.instBonus} Inst`);
        const nextCost = unlocked && rank < 3 ? GeoAcademy.SIGIL_UPGRADE_COSTS[rank + 1] : null;
        const canUpgrade = Boolean(
          nextCost &&
          gaState.credits >= nextCost.credits &&
          (state.gold || 0) >= nextCost.gold &&
          (state.manaEssence || 0) >= nextCost.essence
        );
        const thesis = GeoAcademy.THESIS_BY_ID[s.thesisId];
        return `
          <div style="padding:9px 11px;border-radius:10px;border:1px solid ${equipped ? s.color : 'rgba(255,255,255,0.14)'};background:${equipped ? 'rgba(46,38,64,0.9)' : 'rgba(24,20,28,0.84)'};">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
              <div style="font-weight:700;font-size:0.84rem;color:${unlocked ? s.color : '#8a7f74'};">${s.icon} ${s.name} ${unlocked ? '★'.repeat(rank) : '🔒'}</div>
              ${equipped ? `<span style="font-size:0.7rem;padding:2px 7px;border-radius:99px;background:${s.color}33;color:${s.color};font-weight:700;">EQUIPPED</span>` : ''}
            </div>
            <div style="font-size:0.74rem;color:#e9e1d2;margin-top:3px;"><b>Stats:</b> ${statParts.join(' · ')}</div>
            <div class="muted" style="font-size:0.72rem;margin-top:2px;"><b>2.5D Proc (${s.procName}):</b> ${s.desc}</div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:7px;">
              ${unlocked
                ? `<button class="btn ${equipped ? '' : 'btn-primary'}" data-ga-equip="${equipped ? '' : s.id}" style="padding:4px 10px;font-size:0.73rem;">${equipped ? 'Unequip' : '⚡ Equip Sigil'}</button>`
                : `<span class="muted" style="font-size:0.72rem;">Solve ${thesis ? thesis.name : 'Thesis'} to unlock</span>`
              }
              ${nextCost
                ? `<button class="btn" data-ga-upgrade="${s.id}" ${canUpgrade ? '' : 'disabled'} style="padding:4px 10px;font-size:0.73rem;${canUpgrade ? '' : 'opacity:0.5;'}">⬆ Rank ${rank + 1} (${nextCost.credits} Cr · ${nextCost.gold}G · ${nextCost.essence} Ess)</button>`
                : unlocked ? `<span style="font-size:0.72rem;color:#ffe066;align-self:center;">★ Max Rank III</span>` : ''
              }
            </div>
          </div>
        `;
      }).join('');

      el.gaBody.innerHTML = `
        <div style="padding:8px 11px;border-radius:10px;background:rgba(120,90,220,0.12);border:1px solid rgba(177,151,252,0.35);margin-bottom:9px;font-size:0.77rem;">
          Equip 1 <b>Spirit Arcane Sigil</b> for passive stats, a stacked top-right <b>HUD Pill</b>, and a live <b>2.5D Arcane Circuit Discharge</b> (triggers every 4 Hero hits/spells, 9s CD) with 8-point Rune-Ring VFX!
        </div>
        <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(290px, 1fr));gap:8px;">
          ${cardsHtml}
        </div>
      `;

      el.gaBody.querySelectorAll('[data-ga-equip]').forEach((btn) => {
        btn.onclick = () => {
          const sid = btn.getAttribute('data-ga-equip') || null;
          const r = LandMake.equipGeoSigil(state, sid);
          if (!r.ok) {
            showToast(r.reason || 'Cannot equip Sigil.');
            return;
          }
          audio.playSwap();
          autoSave();
          renderTopStatus();
          renderGeoAcademyModal();
        };
      });
      el.gaBody.querySelectorAll('[data-ga-upgrade]').forEach((btn) => {
        btn.onclick = () => {
          const sid = btn.getAttribute('data-ga-upgrade');
          const r = LandMake.upgradeGeoSigil(state, sid);
          if (!r.ok) {
            showToast(r.reason || 'Cannot upgrade Sigil.');
            return;
          }
          if (audio && audio.playArtifact) audio.playArtifact();
          autoSave();
          renderTopStatus();
          showToast(`⚡ ${r.sigil.name} refined to Rank ${r.rank}!`);
          renderGeoAcademyModal();
        };
      });
    } else {
      const b = sum.bonuses || {};
      const milesHtml = GeoAcademy.ACADEMY_MILESTONES.map((m) => {
        const done = sum.unlockedMilestones.some((u) => u.id === m.id);
        return `
          <div style="padding:8px 11px;border-radius:9px;border:1px solid ${done ? '#69db7c' : 'rgba(255,255,255,0.14)'};background:${done ? 'rgba(60,140,80,0.16)' : 'rgba(24,20,28,0.82)'};font-size:0.77rem;">
            <div style="font-weight:700;color:${done ? '#b2f2bb' : '#f1ece1'};">${done ? '✅' : '⬜'} ${m.icon} ${m.name}</div>
            <div class="muted" style="font-size:0.73rem;margin-top:2px;">${m.desc}</div>
          </div>
        `;
      }).join('');

      const histHtml = sum.history && sum.history.length > 0
        ? sum.history.slice(0, 8).map((h) => `<div style="font-size:0.73rem;padding:3px 0;border-bottom:1px solid rgba(255,255,255,0.06);">${h.mode === 'thesis' ? '📜' : '🎲'} <b>${h.name}</b> · ${'★'.repeat(h.stars)} (${h.moves}m)${h.prismOverdrive ? ' · 💎 Prism' : ''} · +${h.creditsEarned} Cr · +${h.goldEarned}G</div>`).join('')
        : '<div class="muted" style="font-size:0.74rem;">No circuits stabilized yet. Open Conduit Lab to align Wisp\'s Thesis!</div>';

      el.gaBody.innerHTML = `
        <div style="padding:10px 12px;border-radius:10px;background:rgba(255,212,59,0.1);border:1px solid rgba(255,212,59,0.35);margin-bottom:9px;font-size:0.78rem;">
          <div style="font-weight:700;color:${sum.rank.color};">${sum.rank.icon} Current Academic Rank: ${sum.rank.title} (${sum.thesesSolved}/${sum.thesesTotal} Theses · ${sum.totalCircuitsSolved} Total Circuits · ${sum.parThreeStars} Par 3★ · ${sum.totalProcs} 2.5D Procs)</div>
          <div style="font-style:italic;margin-top:3px;color:#f4ebd7;">${sum.rank.quote}</div>
          <div style="margin-top:5px;"><b>Active Geo Academy Combat Bonuses:</b> +${b.atkBonus || 0} ATK · +${b.defBonus || 0} DEF · +${b.hpBonus || 0} HP · +${Math.round((b.critBonus || 0) * 100)}% Crit · +${Math.round((b.stMultBonus || 0) * 100)}% ST · +${b.bossDmgPct || 0}% Boss DMG · +${b.staggerBonusPct || 0}% Stagger · +${b.lootBonusPct || 0}% Loot</div>
        </div>
        <div style="display:grid;gap:7px;margin-bottom:10px;">${milesHtml}</div>
        <div style="padding:9px 11px;border-radius:10px;border:1px solid rgba(255,255,255,0.12);background:rgba(22,19,26,0.85);">
          <div style="font-weight:700;font-size:0.8rem;color:#fde68a;margin-bottom:4px;">📘 Recent Academy Circuit Logs (Prisms Overdriven: ${sum.prismsOverdriven})</div>
          ${histHtml}
        </div>
      `;
    }

    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  function openGeoAcademyModal(tab) {
    if (!el.geoAcademyModal || !GeoAcademy) return;
    if (tab) gaActiveTab = tab;
    closeAllOverlayModalsForCombat(el.geoAcademyModal);
    audio.playSwap();
    renderGeoAcademyModal();
    el.geoAcademyModal.classList.remove('hidden');
    audio.duckMusic(true);
    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  function closeGeoAcademyModal() {
    if (!el.geoAcademyModal || el.geoAcademyModal.classList.contains('hidden')) return;
    el.geoAcademyModal.classList.add('hidden');
    audio.duckMusic(false);
    renderHomeHub();
    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  if (el.btnGeoAcademy) el.btnGeoAcademy.onclick = () => openGeoAcademyModal('lab');
  if (el.btnGaClose) el.btnGaClose.onclick = () => closeGeoAcademyModal();

  // ---- Niccolo's Grand Bazaar & Fa'Diel Trade Caravan Modal ----
  let nbActiveTab = 'market';
  let nbHaggleSession = null;

  function renderNiccoloBazaarModal() {
    if (!el.niccoloBazaarModal || !NiccoloBazaar || !LandMake.summarizeBazaar) return;
    const sum = LandMake.summarizeBazaar(state);
    if (!sum) return;
    const nbState = NiccoloBazaar.ensureBazaarState(state);

    if (el.nbSummary) {
      const eqTxt = sum.equippedSignet
        ? `${sum.equippedSignet.icon} ${sum.equippedSignet.name} ${'★'.repeat(sum.equippedRank)}`
        : 'No Merchant Signet Equipped';
      el.nbSummary.textContent = `${sum.rank.icon} ${sum.rank.title} · Rep: ${sum.reputation} · Marks: ${sum.marks} · Cargo: ${sum.cargoUsed}/${sum.cargoCap} · Gold: ${state.gold}g · ${eqTxt}`;
    }

    if (el.nbTabs) {
      const tabs = [
        { id: 'market', label: `🐫 Trade Caravan (${sum.cargoUsed}/${sum.cargoCap})` },
        { id: 'haggle', label: `⚖️ Curiosity Haggling (${sum.dealsSealed} Deals)` },
        { id: 'signets', label: `🪙 Signets & Guild (${sum.signetsOwnedCount}/${sum.signetsTotal})` },
      ];
      el.nbTabs.innerHTML = tabs
        .map((t) => `<button class="btn ${nbActiveTab === t.id ? 'btn-primary' : ''}" data-nb-tab="${t.id}" style="padding:5px 11px;font-size:0.78rem;">${t.label}</button>`)
        .join('');
      el.nbTabs.querySelectorAll('[data-nb-tab]').forEach((btn) => {
        btn.onclick = () => {
          nbActiveTab = btn.getAttribute('data-nb-tab');
          audio.playSwap();
          renderNiccoloBazaarModal();
        };
      });
    }

    if (!el.nbBody) return;

    if (nbActiveTab === 'market') {
      const snap = NiccoloBazaar.getMarketSnapshot(state);
      const postBtns = NiccoloBazaar.TRADE_POSTS.map((p) => {
        const isHere = p.id === snap.post.id;
        return `<button class="btn ${isHere ? 'btn-primary' : ''}" data-nb-post="${p.id}" style="padding:5px 10px;font-size:0.75rem;">${p.icon} ${p.name}${isHere ? ' (Here)' : ''}</button>`;
      }).join('');

      const rowsHtml = snap.listings.map((item) => {
        const g = item.good;
        const trendTag = item.trend === 'boom'
          ? `<span style="color:#ff8787;font-weight:700;">▲ BOOM</span>`
          : item.trend === 'glut'
            ? `<span style="color:#69db7c;font-weight:700;">▼ GLUT</span>`
            : `<span class="muted">• Steady</span>`;
        const roleTag = item.isSpecialty
          ? `<span style="font-size:0.68rem;color:#69db7c;">Source</span>`
          : item.isDemand
            ? `<span style="font-size:0.68rem;color:#ffd43b;">High Demand</span>`
            : '';
        const diff = item.held > 0 ? item.price - item.avgCost : 0;
        const heldTxt = item.held > 0
          ? `<b>${item.held}</b> <span style="font-size:0.7rem;color:${diff >= 0 ? '#69db7c' : '#ffa8a8'};">(avg ${item.avgCost}G, ${diff >= 0 ? '+' : ''}${diff}G)</span>`
          : `<span class="muted">0</span>`;
        const canBuy = (state.gold || 0) >= item.price && sum.cargoUsed < sum.cargoCap;
        return `
          <div style="display:grid;grid-template-columns:1.5fr 0.7fr 0.85fr 1.1fr auto;gap:8px;align-items:center;padding:6px 8px;border-radius:8px;background:rgba(24,20,26,0.84);border:1px solid rgba(255,255,255,0.09);font-size:0.76rem;">
            <div><b>${g.icon} ${g.name}</b> ${roleTag}<div class="muted" style="font-size:0.69rem;">${g.desc}</div></div>
            <div style="font-weight:700;color:#ffe066;">${item.price}G</div>
            <div>${trendTag}</div>
            <div>Hold: ${heldTxt}</div>
            <div style="display:flex;gap:4px;flex-wrap:wrap;justify-content:flex-end;">
              <button class="btn" data-nb-buy="${g.id}" data-qty="1" ${canBuy ? '' : 'disabled'} style="padding:3px 7px;font-size:0.71rem;${canBuy ? '' : 'opacity:0.45;'}">+1</button>
              <button class="btn" data-nb-sell="${g.id}" data-qty="1" ${item.held > 0 ? '' : 'disabled'} style="padding:3px 7px;font-size:0.71rem;${item.held > 0 ? '' : 'opacity:0.45;'}">Sell 1</button>
              ${item.held > 1 ? `<button class="btn btn-primary" data-nb-sell="${g.id}" data-qty="${item.held}" style="padding:3px 7px;font-size:0.71rem;">All</button>` : ''}
            </div>
          </div>
        `;
      }).join('');

      el.nbBody.innerHTML = `
        <div style="border-radius:10px;overflow:hidden;border:1px solid rgba(255,212,59,0.34);margin-bottom:9px;background:linear-gradient(90deg,rgba(26,20,16,0.92),rgba(26,20,16,0.72)),url('${snap.post.bgImage}') center/cover;">
          <div style="padding:9px 12px;">
            <div style="font-weight:700;font-size:0.88rem;color:${snap.post.color};">${snap.post.icon} ${snap.post.name} <span class="muted" style="font-weight:400;font-size:0.74rem;">· Host: ${snap.post.host} · Cycle #${snap.cycle}</span></div>
            <div style="font-size:0.74rem;color:#f5ebd6;margin-top:2px;">${snap.post.desc}</div>
            <div style="font-size:0.74rem;color:#ffe066;margin-top:4px;">📣 ${snap.rumor.text}</div>
          </div>
        </div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin-bottom:8px;">
          <span class="muted" style="font-size:0.73rem;font-weight:700;">Free Caravan Travel (Advances Cycle):</span>
          ${postBtns}
        </div>
        <div style="display:grid;gap:5px;">${rowsHtml}</div>
      `;

      el.nbBody.querySelectorAll('[data-nb-post]').forEach((btn) => {
        btn.onclick = () => {
          const pid = btn.getAttribute('data-nb-post');
          const r = LandMake.travelBazaarPost(state, pid);
          if (r.ok) {
            audio.playSwap();
            autoSave();
            renderNiccoloBazaarModal();
          }
        };
      });
      el.nbBody.querySelectorAll('[data-nb-buy]').forEach((btn) => {
        btn.onclick = () => {
          const gid = btn.getAttribute('data-nb-buy');
          const qty = Number(btn.getAttribute('data-qty') || 1);
          const r = LandMake.buyBazaarGood(state, gid, qty);
          if (!r.ok) { showToast(r.reason || 'Cannot buy good.'); return; }
          audio.playSwap();
          autoSave();
          renderTopStatus();
          renderNiccoloBazaarModal();
        };
      });
      el.nbBody.querySelectorAll('[data-nb-sell]').forEach((btn) => {
        btn.onclick = () => {
          const gid = btn.getAttribute('data-nb-sell');
          const qty = Number(btn.getAttribute('data-qty') || 1);
          const r = LandMake.sellBazaarGood(state, gid, qty);
          if (!r.ok) { showToast(r.reason || 'Cannot sell good.'); return; }
          if (r.profit > 0 && audio && audio.playArtifact) audio.playArtifact();
          else audio.playSwap();
          autoSave();
          renderTopStatus();
          showToast(`🪙 Sold ${r.qty}× ${r.good.name} for ${r.revenue}G (${r.profit >= 0 ? '+' : ''}${r.profit}G profit · +${r.marksEarned} Marks)!`);
          renderNiccoloBazaarModal();
        };
      });
    } else if (nbActiveTab === 'haggle') {
      if (!nbHaggleSession) {
        const started = LandMake.startBazaarHaggle(state);
        if (started.ok) nbHaggleSession = started.session;
      }
      const s = nbHaggleSession;
      const patColor = s.patience >= 60 ? '#69db7c' : s.patience >= 30 ? '#ffd43b' : '#ff6b6b';
      const active = s.status === 'active';
      const canTactic = active && s.roundsLeft > 0;
      const canSeal = active && (state.gold || 0) >= s.currentPrice;

      const lotBtns = NiccoloBazaar.CURIOSITY_LOTS.map((l) =>
        `<button class="btn ${s.lotId === l.id ? 'btn-primary' : ''}" data-nb-lot="${l.id}" style="padding:4px 8px;font-size:0.72rem;">${l.icon} ${l.name.split(' ')[0]}</button>`
      ).join('');

      const outcomeHtml = s.outcome
        ? `<div style="margin-top:8px;padding:9px 11px;border-radius:10px;background:rgba(105,219,124,0.14);border:1px solid rgba(105,219,124,0.45);font-size:0.78rem;">
            <div style="font-weight:700;color:#b2f2bb;">🤝 Deal Sealed! Grade ${s.outcome.grade} Bargain (Paid ${s.outcome.paidGold}G · Saved ${s.outcome.savings}G)</div>
            <div style="margin-top:3px;">Received: <b>+${s.outcome.materialQty} ${s.outcome.materialId.replace('_', ' ')}</b> · <b>+${s.outcome.essenceEarned} Essence</b>${s.outcome.spiritCoinsEarned ? ` · <b>+${s.outcome.spiritCoinsEarned} Spirit Coin</b>` : ''} · <b>+${s.outcome.marksEarned} Marks</b> · <b>+${s.outcome.repEarned} Rep</b></div>
          </div>`
        : s.status === 'walked'
          ? `<div style="margin-top:8px;padding:9px 11px;border-radius:10px;background:rgba(255,107,107,0.14);border:1px solid rgba(255,107,107,0.45);font-size:0.78rem;color:#ffc9c9;">💨 ${s.lot.npc} walked away! Pick another Curiosity Lot to negotiate fresh.</div>`
          : '';

      const logHtml = s.log.slice(0, 6).map((line) => `<div style="font-size:0.73rem;padding:3px 0;border-bottom:1px solid rgba(255,255,255,0.06);">${line}</div>`).join('');

      el.nbBody.innerHTML = `
        <div style="display:flex;gap:5px;flex-wrap:wrap;align-items:center;margin-bottom:8px;">
          <span class="muted" style="font-size:0.73rem;font-weight:700;">Curiosity Lots:</span>
          ${lotBtns}
          <button class="btn" id="btn-nb-new-lot" style="padding:4px 9px;font-size:0.72rem;">🎲 Random Lot</button>
        </div>

        <div style="padding:11px 13px;border-radius:10px;background:rgba(28,22,30,0.9);border:1px solid rgba(255,212,59,0.34);margin-bottom:8px;">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
            <div>
              <div style="font-weight:700;font-size:0.92rem;color:#ffe066;">${s.lot.icon} ${s.lot.name} <span class="muted" style="font-weight:400;font-size:0.75rem;">(Seller: ${s.lot.npc})</span></div>
              <div style="font-size:0.76rem;margin-top:3px;">
                Asking Price: <b style="color:#ffd43b;font-size:0.9rem;">${s.currentPrice}G</b>
                ${s.appraised ? ` · <span style="color:#69db7c;">Fair Value: ${s.lot.fairValue}G (${s.lot.materialQty}× ${s.lot.materialId.replace('_', ' ')})</span>` : ' · <span class="muted">(Unappraised — Fair Value hidden)</span>'}
              </div>
            </div>
            <div style="min-width:175px;">
              <div style="display:flex;justify-content:space-between;font-size:0.72rem;margin-bottom:3px;">
                <span>${s.lot.npc}'s Patience</span>
                <b style="color:${patColor};">${s.patience}% · ${s.roundsLeft} rounds left</b>
              </div>
              <div style="height:8px;border-radius:99px;background:rgba(255,255,255,0.12);overflow:hidden;">
                <div style="width:${s.patience}%;height:100%;background:${patColor};transition:width 0.15s ease;"></div>
              </div>
            </div>
          </div>

          <div style="display:flex;gap:7px;flex-wrap:wrap;margin-top:10px;">
            <button class="btn" data-nb-act="appraise" ${canTactic && !s.appraised ? '' : 'disabled'} style="padding:6px 11px;font-size:0.76rem;${canTactic && !s.appraised ? '' : 'opacity:0.45;'}">🔍 Appraise (-15% Price, -20% Pat)</button>
            <button class="btn" data-nb-act="charm" ${canTactic && !s.charmed ? '' : 'disabled'} style="padding:6px 11px;font-size:0.76rem;${canTactic && !s.charmed ? '' : 'opacity:0.45;'}">🍵 Charm (-10% Price, +20% Pat)</button>
            <button class="btn" data-nb-act="hardball" ${canTactic ? '' : 'disabled'} style="padding:6px 11px;font-size:0.76rem;${canTactic ? '' : 'opacity:0.45;'}">⚖️ Hardball (-28% Price, -40% Pat)</button>
            <button class="btn btn-primary" data-nb-act="seal" ${canSeal ? '' : 'disabled'} style="padding:6px 12px;font-size:0.76rem;${canSeal ? '' : 'opacity:0.45;'}">🤝 Seal Deal (${s.currentPrice}G)</button>
          </div>
          ${outcomeHtml}
        </div>

        <div style="padding:9px 11px;border-radius:10px;border:1px solid rgba(255,255,255,0.12);background:rgba(20,17,22,0.85);">
          <div style="font-weight:700;font-size:0.78rem;color:#fde68a;margin-bottom:4px;">💬 Negotiation Chatter</div>
          ${logHtml}
        </div>
      `;

      el.nbBody.querySelectorAll('[data-nb-lot]').forEach((btn) => {
        btn.onclick = () => {
          const lid = btn.getAttribute('data-nb-lot');
          const r = LandMake.startBazaarHaggle(state, lid);
          if (r.ok) {
            nbHaggleSession = r.session;
            audio.playSwap();
            renderNiccoloBazaarModal();
          }
        };
      });
      const btnRndLot = el.nbBody.querySelector('#btn-nb-new-lot');
      if (btnRndLot) {
        btnRndLot.onclick = () => {
          const r = LandMake.startBazaarHaggle(state);
          if (r.ok) {
            nbHaggleSession = r.session;
            audio.playSwap();
            renderNiccoloBazaarModal();
          }
        };
      }
      el.nbBody.querySelectorAll('[data-nb-act]').forEach((btn) => {
        btn.onclick = () => {
          const act = btn.getAttribute('data-nb-act');
          const r = LandMake.doBazaarHaggle(state, nbHaggleSession, act);
          if (!r.ok) { showToast(r.reason || 'Action unavailable.'); return; }
          if (act === 'seal' && r.outcome) {
            if (audio && audio.playArtifact) audio.playArtifact();
            autoSave();
            renderTopStatus();
            showToast(`🤝 ${r.outcome.grade}-Rank Deal! +${r.outcome.marksEarned} Marks · +${r.outcome.materialQty} ${r.outcome.materialId}!`);
          } else {
            audio.playSwap();
          }
          renderNiccoloBazaarModal();
        };
      });
    } else {
      const b = sum.bonuses || {};
      const sigCards = NiccoloBazaar.MERCHANT_SIGNETS.map((s) => {
        const rank = nbState.signetRanks[s.id] || 0;
        const owned = rank >= 1;
        const equipped = nbState.equippedSignetId === s.id;
        const scaled = owned ? NiccoloBazaar.getScaledSignetBonuses(s.id, rank) : s.baseBonuses;
        const statParts = [];
        if (scaled.atkBonus) statParts.push(`+${scaled.atkBonus} ATK`);
        if (scaled.defBonus) statParts.push(`+${scaled.defBonus} DEF`);
        if (scaled.hpBonus) statParts.push(`+${scaled.hpBonus} HP`);
        if (scaled.critBonus) statParts.push(`+${Math.round(scaled.critBonus * 100)}% Crit`);
        if (scaled.stMultBonus) statParts.push(`+${Math.round(scaled.stMultBonus * 100)}% ST`);
        if (scaled.bossDmgPct) statParts.push(`+${scaled.bossDmgPct}% Boss DMG`);
        if (scaled.staggerBonusPct) statParts.push(`+${scaled.staggerBonusPct}% Stagger`);
        if (scaled.lootBonusPct) statParts.push(`+${scaled.lootBonusPct}% Loot`);
        if (scaled.instBonus) statParts.push(`+${scaled.instBonus} Inst`);
        const nextCost = rank === 0 ? s.buyCost : rank === 1 ? s.upgrade2 : rank === 2 ? s.upgrade3 : null;
        const repMet = rank > 0 || nbState.reputation >= s.minRep;
        const canAfford = Boolean(
          nextCost && repMet &&
          nbState.marks >= nextCost.marks &&
          (state.gold || 0) >= nextCost.gold &&
          (state.manaEssence || 0) >= (nextCost.essence || 0)
        );
        return `
          <div style="padding:9px 11px;border-radius:10px;border:1px solid ${equipped ? s.color : 'rgba(255,255,255,0.14)'};background:${equipped ? 'rgba(54,42,22,0.9)' : 'rgba(24,20,26,0.84)'};">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
              <div style="font-weight:700;font-size:0.84rem;color:${owned ? s.color : '#a69a8a'};">${s.icon} ${s.name} ${owned ? '★'.repeat(rank) : repMet ? '🛒' : `🔒 (${s.minRep} Rep)`}</div>
              ${equipped ? `<span style="font-size:0.7rem;padding:2px 7px;border-radius:99px;background:${s.color}33;color:${s.color};font-weight:700;">EQUIPPED</span>` : ''}
            </div>
            <div style="font-size:0.74rem;color:#ece3d2;margin-top:3px;"><b>Stats:</b> ${statParts.join(' · ')}</div>
            <div class="muted" style="font-size:0.72rem;margin-top:2px;"><b>2.5D Proc (${s.procName}):</b> ${s.desc}</div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:7px;">
              ${owned ? `<button class="btn ${equipped ? '' : 'btn-primary'}" data-nb-equip="${equipped ? '' : s.id}" style="padding:4px 10px;font-size:0.73rem;">${equipped ? 'Unequip' : '🪙 Equip Signet'}</button>` : ''}
              ${nextCost
                ? `<button class="btn ${owned ? '' : 'btn-primary'}" data-nb-buy-sig="${s.id}" ${canAfford ? '' : 'disabled'} style="padding:4px 10px;font-size:0.73rem;${canAfford ? '' : 'opacity:0.48;'}">${owned ? `⬆ Rank ${rank + 1}` : '🪙 Acquire'} (${nextCost.marks} Mk · ${nextCost.gold}G${nextCost.essence ? ` · ${nextCost.essence} Ess` : ''})</button>`
                : `<span style="font-size:0.72rem;color:#ffd43b;align-self:center;">★ Max Rank III</span>`
              }
            </div>
          </div>
        `;
      }).join('');

      const milesHtml = NiccoloBazaar.BAZAAR_MILESTONES.map((m) => {
        const done = sum.unlockedMilestones.some((u) => u.id === m.id);
        return `
          <div style="padding:7px 10px;border-radius:9px;border:1px solid ${done ? '#69db7c' : 'rgba(255,255,255,0.14)'};background:${done ? 'rgba(60,140,80,0.16)' : 'rgba(24,20,26,0.82)'};font-size:0.76rem;">
            <div style="font-weight:700;color:${done ? '#b2f2bb' : '#f1ece1'};">${done ? '✅' : '⬜'} ${m.icon} ${m.name}</div>
            <div class="muted" style="font-size:0.72rem;margin-top:2px;">${m.desc}</div>
          </div>
        `;
      }).join('');

      el.nbBody.innerHTML = `
        <div style="padding:9px 12px;border-radius:10px;background:rgba(255,212,59,0.11);border:1px solid rgba(255,212,59,0.36);margin-bottom:9px;font-size:0.77rem;">
          <div style="font-weight:700;color:${sum.rank.color};">${sum.rank.icon} ${sum.rank.title} · Cargo Cap: ${sum.cargoCap} Crates · Profit: ${sum.totalProfitGold}G · S-Rank Bargains: ${sum.sRankBargains} · 2.5D Procs: ${sum.totalProcs}</div>
          <div style="font-style:italic;color:#f5ebd6;margin-top:2px;">${sum.rank.banter}</div>
          <div style="margin-top:4px;"><b>Active Bazaar Combat Bonuses:</b> +${b.atkBonus || 0} ATK · +${b.defBonus || 0} DEF · +${b.hpBonus || 0} HP · +${Math.round((b.critBonus || 0) * 100)}% Crit · +${Math.round((b.stMultBonus || 0) * 100)}% ST · +${b.bossDmgPct || 0}% Boss DMG · +${b.staggerBonusPct || 0}% Stagger · +${b.lootBonusPct || 0}% Loot</div>
        </div>
        <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(290px, 1fr));gap:8px;margin-bottom:10px;">
          ${sigCards}
        </div>
        <div style="display:grid;gap:6px;">${milesHtml}</div>
      `;

      el.nbBody.querySelectorAll('[data-nb-equip]').forEach((btn) => {
        btn.onclick = () => {
          const sid = btn.getAttribute('data-nb-equip') || null;
          const r = LandMake.equipBazaarSignet(state, sid);
          if (!r.ok) { showToast(r.reason || 'Cannot equip Signet.'); return; }
          audio.playSwap();
          autoSave();
          renderTopStatus();
          renderNiccoloBazaarModal();
        };
      });
      el.nbBody.querySelectorAll('[data-nb-buy-sig]').forEach((btn) => {
        btn.onclick = () => {
          const sid = btn.getAttribute('data-nb-buy-sig');
          const r = LandMake.acquireBazaarSignet(state, sid);
          if (!r.ok) { showToast(r.reason || 'Cannot acquire Signet.'); return; }
          if (audio && audio.playArtifact) audio.playArtifact();
          autoSave();
          renderTopStatus();
          showToast(`🪙 ${r.signet.name} reached Rank ${r.rank}!`);
          renderNiccoloBazaarModal();
        };
      });
    }

    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  function openNiccoloBazaarModal(tab) {
    if (!el.niccoloBazaarModal || !NiccoloBazaar) return;
    if (tab) nbActiveTab = tab;
    closeAllOverlayModalsForCombat(el.niccoloBazaarModal);
    audio.playSwap();
    renderNiccoloBazaarModal();
    el.niccoloBazaarModal.classList.remove('hidden');
    audio.duckMusic(true);
    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  function closeNiccoloBazaarModal() {
    if (!el.niccoloBazaarModal || el.niccoloBazaarModal.classList.contains('hidden')) return;
    el.niccoloBazaarModal.classList.add('hidden');
    audio.duckMusic(false);
    renderHomeHub();
    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  if (el.btnNiccoloBazaar) el.btnNiccoloBazaar.onclick = () => openNiccoloBazaarModal('market');
  if (el.btnNbClose) el.btnNbClose.onclick = () => closeNiccoloBazaarModal();
  if (el.btnTmStipend) {
    el.btnTmStipend.onclick = () => {
      const res = LandMake.claimMuseumVisitorStipend(state);
      if (res.ok) {
        audio.playResonance();
        autoSave();
        renderTopStatus();
        showToast(`🎟 ${res.visitors} Museum Visitors donated +${res.gold}g${res.spiritCoins ? ` & +${res.spiritCoins} 🪙 Spirit Coin` : ''}!`);
        renderTreasureMuseumModal();
      } else {
        showToast(res.reason);
      }
    };
  }

  function openNewGamePlusModal() {
    const ngp = window.LOM && window.LOM.NewGamePlus;
    if (!ngp) return;
    const modes = ngp.getAvailableModes(state);
    const unlocked = ngp.isNewGamePlusUnlocked(state);
    const rows = modes.map((m) => `
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:7px 0;border-bottom:1px dashed #d5bd8a;text-align:left;">
        <div>
          <b>${m.icon} ${m.name}</b> ${m.badge ? `<span style="color:#a45a16;font-size:0.72rem;">(${m.badge})</span>` : ''}<br>
          <small style="color:#6e5a47;">HP ×${m.hpMult} · ATK ×${m.atkMult} · Aggro ×${m.aggressionMult} · Rare +${m.rareDropBonusPct}%<br>${m.desc}</small>
        </div>
        <button class="btn ${m.id === 'no_future' ? 'btn-primary' : ''}" data-ng-mode="${m.id}" ${unlocked ? '' : 'disabled'}>Start</button>
      </div>
    `).join('');
    showStoryModal({
      icon: '☠',
      title: `New Game+ Difficulty Modes (Runs: ${state.ngPlusCount || 0})`,
      speaker: unlocked ? 'Choose your next cycle challenge!' : 'Clear the Mana Sanctuary Finale to unlock!',
      body: 'Keeps Weapon STs, Tempered Weapons, Golem Logic Grid, Orchard Seeds/Produce, Bestiary & Diary while resetting the 6×6 World Map.',
      rewardsHtml: `<div>${rows}</div>${(state.masteryBadges || []).length ? `<div style="margin-top:8px;font-size:0.76rem;"><b>Badges:</b> ${state.masteryBadges.join(' · ')}</div>` : ''}`,
      btnLabel: 'Close',
    });
    el.modalRewards.querySelectorAll('[data-ng-mode]').forEach((btn) => {
      btn.onclick = () => {
        const res = LandMake.startNewGamePlus(state, btn.dataset.ngMode);
        if (res.ok) {
          audio.playTrophy();
          hideStoryModal();
          saveState();
          showToast(`${res.mode.icon} New Game+ #${res.ngPlusCount} [${res.mode.name}] Started!`);
          renderAll();
          switchScreen('overworld');
        } else {
          showToast(res.reason);
        }
      };
    });
  }

  function startBossRematch(bossId, restoreVitals = false) {
    const res = LandMake.createBossRematchEncounter(state, bossId);
    if (!res.ok) {
      showToast(res.reason);
      return;
    }
    if (restoreVitals && state && state.hero) {
      state.hero.hp = state.hero.maxHp;
    }
    hideStoryModal();
    audio.playColiseumStart();
    activeEncounterArtifactId = 'boss_rematch_arena';
    const prevRmRec = state.bossRematchRecords && state.bossRematchRecords[bossId];
    activeCombat = new Combat25D({
      customEncounter: res.encounter,
      rematchBossId: bossId,
      rematchParTimes: res.parTimes,
      rematchBestTime: prevRmRec && prevRmRec.bestTime !== null ? prevRmRec.bestTime : null,
      artifactId: res.encounter.sourceArtifactId,
      tileModifiers: { enemyHpMult: 1.0, enemyAtkMult: 1.0, lootBonusPct: 30, dominantElement: res.boss.element || 'light' },
      heroStats: LandMake.getEffectiveHeroStats(state),
      hero: state.hero,
      corral: state.corral,
      golem: state.golem,
      storyGuest: LandMake.getStoryGuestProfile(state),
      orchard: state.orchard,
      alchemySatchel: state.alchemySatchel,
      spellGrimoire: state.spellGrimoire,
      bossSouls: state.bossSouls,
      bondParlor: state.bondParlor,
      geoAcademy: state.geoAcademy,
      niccoloBazaar: state.niccoloBazaar,
      spiritCoins: state.spiritCoins || 0,
      activeAllyMode: state.activeAllyMode,
      instrumentTuning: state.instrumentTuning,
      coopEnabled: state.coopEnabled,
      feelSettings: state.feelSettings,
      onRumble: (d, s, w) => gamepadUI && gamepadUI.rumble(d, s, w),
      audio,
    });
    if (!renderer) renderer = new WatercolorRenderer(el.canvas);
    keysDown.clear();
    switchScreen('combat');
    showToast(`👑 Boss Rematch: ${res.boss.name} (🥇 Gold Par: ≤${res.parTimes.goldSec}s)`);
  }

  let activeCodexTab = 'st';
  function openCodexModal(tab) {
    if (tab) activeCodexTab = tab;
    const codexMod = window.LOM && window.LOM.CodexData;
    const rmSum = LandMake.summarizeBossRematch(state);
    const tabsHtml = `
      <div style="display:flex;gap:6px;margin-bottom:8px;flex-wrap:wrap;">
        <button class="btn ${activeCodexTab === 'st' ? 'btn-primary' : ''}" data-codex-tab="st" style="padding:4px 10px;font-size:0.78rem;">⚔ ST Spark Tree</button>
        <button class="btn ${activeCodexTab === 'bestiary' ? 'btn-primary' : ''}" data-codex-tab="bestiary" style="padding:4px 10px;font-size:0.78rem;">📘 Bestiary</button>
        <button class="btn ${activeCodexTab === 'rematch' ? 'btn-primary' : ''}" data-codex-tab="rematch" style="padding:4px 10px;font-size:0.78rem;">👑 Boss Arena (${rmSum.goldCount}/${rmSum.totalBosses} 🥇)</button>
      </div>
    `;
    let contentHtml = '';
    if (activeCodexTab === 'st' && codexMod) {
      const trees = codexMod.buildWeaponSparkCodex(state, Schemas, window.LOM.CombatTuning, window.LOM.WeaponStyles);
      contentHtml = trees.map((t) => {
        const items = t.techniques.map((st) => `
          <div style="padding:4px 6px;border-bottom:1px dashed #e2cfa4;opacity:${st.unlocked ? 1 : 0.72};text-align:left;">
            <b>${st.icon} ${st.name}</b> ${st.unlocked ? '<span style="color:#427a48;font-size:0.7rem;">UNLOCKED</span>' : '<span style="color:#8b5e34;font-size:0.7rem;">LOCKED</span>'}<br>
            <small style="color:#6e5a47;">${st.unlocked ? st.desc : st.hint}</small>
          </div>
        `).join('');
        return `<div style="margin-bottom:8px;padding:6px;border:1px solid #d5bd8a;border-radius:8px;background:#fffdf5;">
          <div style="font-weight:bold;margin-bottom:3px;text-align:left;">${t.icon} ${t.weaponName} (${t.unlockedCount}/${t.totalCount} STs)</div>
          ${items}
        </div>`;
      }).join('');
    } else if (activeCodexTab === 'rematch' && codexMod) {
      const bosses = codexMod.buildBossRematchCodex(state, Schemas, window.LOM.WeaponStyles);
      const nextChip = rmSum.nextMilestone
        ? `Next: <b>${rmSum.nextMilestone.label}</b>`
        : '<b>★ ALL 20 GOLD MEDALS MASTERED!</b>';
      const bannerHtml = `
        <div style="margin-bottom:8px;padding:7px 9px;border-radius:8px;border:1.5px solid #c99a2e;background:linear-gradient(135deg,#fff9e6,#f7e7b8);text-align:left;font-size:0.76rem;">
          <b>🏆 Time-Attack Medals:</b> 🥇 <b>${rmSum.goldCount}/${rmSum.totalBosses}</b> · 🥈 <b>${rmSum.silverCount}</b> · 🥉 <b>${rmSum.bronzeCount}</b> · Unlocked: <b>${rmSum.unlockedCount}/${rmSum.totalBosses}</b><br>
          <span>Permanent Arena Bonus: <b style="color:#427a48;">+${rmSum.bonusAtk} Hero ATK</b> · ${nextChip} · First 🥇 Gold per Boss = <b>+1 ✨ Spirit Coin &amp; +40g</b></span>
        </div>
      `;
      const rowsHtml = bosses.map((b) => {
        const thumb = b.portrait
          ? `<img src="${b.portrait}" alt="${b.name}" loading="lazy" style="width:38px;height:38px;object-fit:cover;border-radius:7px;border:1.5px solid #cfae70;flex-shrink:0;">`
          : '';
        const medalTag = b.medalMeta
          ? `<span style="background:#2d2018;color:${b.medalMeta.color};padding:1px 6px;border-radius:5px;font-size:0.68rem;font-weight:bold;">${b.medalMeta.icon} ${b.medalMeta.label}${b.record.bestTime !== null ? ` · ${b.record.bestTime}s` : ''}</span>`
          : `<span class="muted" style="font-size:0.68rem;">No Medal Yet</span>`;
        const btnHtml = b.unlocked
          ? `<button class="btn btn-primary" data-boss-rematch="${b.id}" style="padding:4px 8px;font-size:0.72rem;">⚔ Rematch</button>`
          : `<span class="muted" style="font-size:0.7rem;">🔒 Defeat in Story</span>`;
        return `<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;text-align:left;padding:6px 4px;border-bottom:1px dashed #d5bd8a;opacity:${b.unlocked ? 1 : 0.65};">
          <div style="display:flex;align-items:center;gap:8px;min-width:0;">
            ${thumb}
            <div>
              <b>${b.isFinale ? '🌳' : '👑'} ${b.name}</b> ${medalTag}<br>
              <small style="color:#6e5a47;">Weak: <b>${b.weaknessLabel}</b> · HP ${b.maxHp} · ATK ${b.atk} · Par: 🥇≤${b.parTimes.goldSec}s · 🥈≤${b.parTimes.silverSec}s</small>
            </div>
          </div>
          <div style="flex-shrink:0;">${btnHtml}</div>
        </div>`;
      }).join('');
      contentHtml = bannerHtml + rowsHtml;
    } else if (codexMod) {
      const foes = codexMod.buildBestiaryCodex(state, Schemas, window.LOM.WeaponStyles);
      contentHtml = foes.map((en) => {
        const thumb = en.isBoss && en.portrait
          ? `<img src="${en.portrait}" alt="${en.name}" loading="lazy" style="width:36px;height:36px;object-fit:cover;border-radius:7px;border:1.5px solid #cfae70;flex-shrink:0;">`
          : '';
        const rematchBtn = en.isBoss && en.encounteredCount >= 1
          ? `<button class="btn" data-boss-rematch="${en.id}" style="padding:3px 7px;font-size:0.68rem;margin-left:4px;">⚔ Rematch</button>`
          : '';
        const actionHtml = en.mastered
          ? `<span style="color:#427a48;font-weight:bold;font-size:0.72rem;">★ MASTERED (+1 ATK)</span>${rematchBtn}`
          : en.canClaim
            ? `<button class="btn btn-primary" data-best-claim="${en.id}" style="padding:3px 7px;font-size:0.7rem;">★ Claim +40g/+1 ATK</button>${rematchBtn}`
            : `<span class="muted" style="font-size:0.7rem;">${Math.min(en.encounteredCount, en.masteryReq)}/${en.masteryReq}</span>`;
        return `<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;text-align:left;padding:5px 0;border-bottom:1px dashed #d5bd8a;">
          <div style="display:flex;align-items:center;gap:8px;">
            ${thumb}
            <div>
              <b>${en.isFinale ? '🌳' : en.isBoss ? '👑' : '•'} ${en.name}</b> — Weak: <b>${en.weaknessLabel}</b> · Defeated: <b>${en.encounteredCount}</b><br>
              <small style="color:#6e5a47;">HP ${en.maxHp} · ATK ${en.atk} · Drops: ${en.drops.materialName} &amp; ${en.drops.essenceName}<br>${en.staggerTip}</small>
            </div>
          </div>
          <div style="flex-shrink:0;display:flex;align-items:center;gap:4px;">${actionHtml}</div>
        </div>`;
      }).join('');
    }
    showStoryModal({
      icon: activeCodexTab === 'st' ? '⚔' : activeCodexTab === 'rematch' ? '👑' : '📘',
      title: 'Fa\'Diel Codex — ST Spark Tree, Bestiary & Boss Arena',
      speaker: `Bestiary Mastered: ${(state.claimedBestiary || []).length} (+${(state.claimedBestiary || []).length} ATK) · Boss Arena: 🥇 ${rmSum.goldCount}/${rmSum.totalBosses} (+${rmSum.bonusAtk} ATK)`,
      body: 'Switch tabs between Weapon ST Spark Hints, Enemy Weaknesses / Drop Tables, and 1-on-1 Boss Time-Attack Rematches.',
      rewardsHtml: `${tabsHtml}<div style="max-height:280px;overflow:auto;padding-right:4px;">${contentHtml}</div>`,
      btnLabel: 'Close Codex',
    });
    el.modalRewards.querySelectorAll('[data-codex-tab]').forEach((btn) => {
      btn.onclick = () => openCodexModal(btn.dataset.codexTab);
    });
    el.modalRewards.querySelectorAll('[data-best-claim]').forEach((btn) => {
      btn.onclick = () => {
        const res = LandMake.claimBestiaryBounty(state, btn.dataset.bestClaim);
        if (res.ok) {
          audio.playTrophy();
          showToast(`📘 Mastered ${res.enemy.name}! +40g & Permanent +1 ATK!`);
          renderHomeHub();
          renderTopStatus();
          autoSave();
          openCodexModal('bestiary');
        }
      };
    });
    el.modalRewards.querySelectorAll('[data-boss-rematch]').forEach((btn) => {
      btn.onclick = () => startBossRematch(btn.dataset.bossRematch);
    });
  }

  function openBestiaryModal() {
    openCodexModal('bestiary');
  }

  el.btnBestiary.onclick = () => openCodexModal('st');
  const btnPauseCodex = document.getElementById('btn-pause-codex');
  if (btnPauseCodex) {
    btnPauseCodex.onclick = () => {
      if (el.pauseSettingsModal) el.pauseSettingsModal.classList.add('hidden');
      openCodexModal('st');
    };
  }

  el.btnTrophies.onclick = () => {
    const unlocked = state.achievements || [];
    const rows = Schemas.ACHIEVEMENTS.map((a) => {
      const done = unlocked.includes(a.id);
      return `<div style="text-align:left;padding:5px 0;border-bottom:1px dashed #d5bd8a;opacity:${done ? 1 : 0.55};">
        <b>${done ? a.icon : '🔒'} ${a.title}</b> ${done ? '<span style="color:#558b64;font-weight:bold;">★ UNLOCKED</span>' : ''}<br>
        <small style="color:#6e5a47;">${a.desc}</small>
      </div>`;
    }).join('');
    showStoryModal({
      icon: '🏅',
      title: `Storybook Trophy Shelf (${unlocked.length}/${Schemas.ACHIEVEMENTS.length})`,
      speaker: `Best Combo Ever: ${state.bestComboEver || 0} Hits · Spirit Coins: ✨ ${state.spiritCoins || 0}`,
      body: 'Collect every fairytale honor across your 6×6 realm to become Fa\'Diel\'s True Storybook Master.',
      rewardsHtml: `<div style="max-height:230px;overflow:auto;padding-right:4px;">${rows}</div>`,
      btnLabel: 'Close Trophies',
    });
  };

  el.btnGallery.onclick = () => {
    const galleryItems = [
      // 31 Unique 960x480 Watercolor Stage Backgrounds (100% of all 31 distinct Lands)
      ['stages', 'assets/backgrounds/home_village.jpg', 'Home Treehouse & Hillside Village'],
      ['stages', 'assets/backgrounds/whispering_woods.jpg', 'Whispering Woods — Sunlit Glade'],
      ['stages', 'assets/backgrounds/ancient_ruins.jpg', 'Singing Meadow — Ancient Forest Ruins'],
      ['stages', 'assets/backgrounds/cinder_market.jpg', 'Cinder Market — Spice Courtyard'],
      ['stages', 'assets/backgrounds/moonlit_marsh.jpg', 'Moonlit Marsh — Willow Pier'],
      ['stages', 'assets/backgrounds/thornspire_keep.jpg', 'Thornspire Keep — Crimson Courtyard'],
      ['stages', 'assets/backgrounds/lumina_sanctuary.jpg', 'Lumina Sanctuary — Crystal Cathedral'],
      ['stages', 'assets/backgrounds/duma_dunes.jpg', 'Duma Dunes — Twilight Desert Oasis'],
      ['stages', 'assets/backgrounds/ss_buccaneer.jpg', 'S.S. Buccaneer — Moonlit Quarterdeck'],
      ['stages', 'assets/backgrounds/junkyard_clockwork.jpg', 'Junkyard of Echoes — Clockwork Courtyard'],
      ['stages', 'assets/backgrounds/jumi_starlight_core.jpg', 'Jumi Starlight Core — Astral Sanctum'],
      ['stages', 'assets/backgrounds/mana_sanctuary.jpg', 'Sanctuary of Mana — World Tree'],
      ['stages', 'assets/backgrounds/madora_beach.jpg', 'Madora Beach — Singing Cove'],
      ['stages', 'assets/backgrounds/fieg_snowfields.jpg', 'Fieg Snowfields — Frostbound Pass'],
      ['stages', 'assets/backgrounds/ulkan_crystal_mines.jpg', 'Ulkan Mines — Crystal Ore Shaft'],
      ['stages', 'assets/backgrounds/tower_of_leires.jpg', 'Tower of Leires — Mirror Apex'],
      ['stages', 'assets/backgrounds/polpota_harbor.jpg', 'Polpota Harbor — Lantern Pier'],
      ['stages', 'assets/backgrounds/sunken_spire.jpg', 'Sunken Spire — Drowned Observatory'],
      ['stages', 'assets/backgrounds/gorgon_crater.jpg', 'Gorgon Crater — Caldera Rim'],
      ['stages', 'assets/backgrounds/celestial_observatory.jpg', 'Celestial Observatory — Starlight Dome'],
      ['stages', 'assets/backgrounds/mindas_ruins.jpg', 'Mindas Ruins — Skyward Courtyard'],
      ['stages', 'assets/backgrounds/tree_of_mana_roots.jpg', 'Tree of Mana Roots — Golden Vault'],
      ['stages', 'assets/backgrounds/mana_sanctuary_apex.jpg', 'Mana Sanctuary Apex — World Tree Crown'],
      ['stages', 'assets/backgrounds/mekiv_caverns.jpg', 'Mekiv Caverns — Crystal Heart'],
      ['stages', 'assets/backgrounds/white_forest.jpg', 'White Forest — Whispering Pines'],
      ['stages', 'assets/backgrounds/lake_kilma.jpg', 'Lake Kilma — Mistfall Cliffs'],
      ['stages', 'assets/backgrounds/gato_grottoes.jpg', 'Gato Grottoes — Ember Sanctum'],
      ['stages', 'assets/backgrounds/underworld_gates.jpg', 'Underworld Gates — Twilight Rift'],
      ['stages', 'assets/backgrounds/citadel_of_eternity.jpg', 'Citadel of Eternity — Astral Throne'],
      ['stages', 'assets/backgrounds/lucemia_spire.jpg', 'Lucemia Spire — Hall of Aeons'],
      ['stages', 'assets/backgrounds/norn_peaks.jpg', 'Norn Peaks — Gale Summit'],
      // 20 Bespoke Watercolor Boss Portraits (20/20 Unique Boss Coverage)
      ['bosses', 'assets/characters/boss_brambelot.jpg', 'Lord Brambelot, Rose Knight'],
      ['bosses', 'assets/characters/boss_aurelion.jpg', "Arch-Dragon Aurelion, Mana's Echo"],
      ['bosses', 'assets/characters/boss_jumi_knight.jpg', "Elazul's Shadow, Jumi Knight"],
      ['bosses', 'assets/characters/boss_veloria.jpg', 'Veloria, Crystal Wyrm'],
      ['bosses', 'assets/characters/boss_ignis.jpg', 'Ignis, Flame Abbot'],
      ['bosses', 'assets/characters/boss_malakor.jpg', 'Malakor, Gatekeeper of Souls'],
      ['bosses', 'assets/characters/boss_noir.jpg', 'Noir, Sovereign of Mirrors'],
      ['bosses', 'assets/characters/boss_seraphina.jpg', "Seraphina, Eternity's Avatar"],
      ['bosses', 'assets/characters/boss_chrono_sphinx.jpg', 'Chrono Sphinx Aeon'],
      ['bosses', 'assets/characters/boss_kraken_thalassa.jpg', 'Kraken Thalassa'],
      ['bosses', 'assets/characters/boss_eclipse_nyx.jpg', 'Eclipse Empress Nyx'],
      ['bosses', 'assets/characters/boss_mana_sovereign.jpg', 'Mana Sovereign Radiance'],
      ['bosses', 'assets/characters/boss_lich_mordecai.jpg', 'Grand Lich Mordecai'],
      ['bosses', 'assets/characters/boss_empress_scyla.jpg', 'Empress Scyla'],
      ['bosses', 'assets/characters/boss_colossus_helios.jpg', 'Colossus Helios'],
      ['bosses', 'assets/characters/boss_clockwork_aion.jpg', 'Clockwork God Aion'],
      ['bosses', 'assets/characters/boss_dragon_nyxar.jpg', 'Abyssal Dragon Nyxar'],
      ['bosses', 'assets/characters/boss_fenrir.jpg', 'World-Eater Fenrir'],
      ['bosses', 'assets/characters/boss_seraphiel.jpg', 'Archon Seraphiel'],
      ['bosses', 'assets/characters/boss_mana_emperor.jpg', 'Infinite Mana Emperor'],
      // 15 Hero, Storyteller, Monster Manual & Companion Portraits
      ['characters', 'assets/characters/hero_concept_sheet.jpg', 'Aurelia — 1990s JRPG Concept Sheet'],
      ['characters', 'assets/characters/hero_portrait.jpg', 'Aurelia — Storybook Bust Portrait'],
      ['characters', 'assets/characters/teacup_spirit.jpg', 'Mossy Teacup Spirit (Monster Manual)'],
      ['characters', 'assets/characters/lil_sprout.jpg', "Lil' Sprout, Diary Chronicler"],
      ['characters', 'assets/characters/npc_peddler_pip.jpg', 'Peddler Pip, Traveling Cat Merchant'],
      ['characters', 'assets/characters/npc_baron_ribbit.jpg', 'Baron Ribbit, Marsh Frog Poet'],
      ['characters', 'assets/characters/npc_pippin_faerie.jpg', 'Pippin, Wind Faerie Bard'],
      ['characters', 'assets/characters/npc_sister_prism.jpg', 'Sister Prism, Crystal Choir Keeper'],
      ['characters', 'assets/characters/npc_captain_dune.jpg', 'Captain Dune, Sandship Navigator'],
      ['characters', 'assets/characters/npc_first_mate_bones.jpg', 'First Mate Bones, Polite Buccaneer'],
      ['characters', 'assets/characters/npc_prof_cogsworth.jpg', 'Professor Cogsworth, Clockmaker'],
      ['characters', 'assets/characters/pet_rabite.jpg', 'Mochi the Rabite (Corral Companion)'],
      ['characters', 'assets/characters/pet_polter_box.jpg', 'Polter Box (Corral Companion)'],
      ['characters', 'assets/characters/pet_land_dragon.jpg', 'Ember the Land Dragon (Corral Companion)'],
      ['characters', 'assets/characters/ally_clockwork_golem.jpg', 'Clockwork Mana Golem (Workshop Ally)'],
      // 13 Artifact Medallions & Land-Make Diorama
      ['artifacts', 'assets/map/castle_island.jpg', 'Land-Make Floating Castle Diorama'],
      ['artifacts', 'assets/icons/artifact_mailbox.jpg', 'Artifact: Winged Brass Mailbox'],
      ['artifacts', 'assets/icons/artifact_mossy_stone.jpg', 'Artifact: Mossy Stone Tablet'],
      ['artifacts', 'assets/icons/artifact_flame_crystal.jpg', 'Artifact: Ruby Flame Crystal'],
      ['artifacts', 'assets/icons/artifact_sunken_bell.jpg', 'Artifact: Water-Lily Sunken Bell'],
      ['artifacts', 'assets/icons/artifact_amber_harp.jpg', 'Artifact: Golden Amber Harp'],
      ['artifacts', 'assets/icons/artifact_crown_of_thorns.jpg', 'Artifact: Crown of Thorns'],
      ['artifacts', 'assets/icons/artifact_glass_prism.jpg', 'Artifact: Cathedral Glass Prism'],
      ['artifacts', 'assets/icons/artifact_pocket_watch.jpg', 'Artifact: Vine Silver Pocket Watch'],
      ['artifacts', 'assets/icons/artifact_sand_hourglass.jpg', 'Artifact: Winged Sand Hourglass'],
      ['artifacts', 'assets/icons/artifact_mana_seed.jpg', 'Artifact: Luminous Seed of Mana'],
      ['artifacts', 'assets/icons/artifact_ghost_compass.jpg', 'Artifact: Spectral Ghostly Compass'],
      ['artifacts', 'assets/icons/artifact_astral_tear.jpg', 'Artifact: Jumi Astral Tear'],
    ];
    const counts = {
      all: galleryItems.length,
      stages: galleryItems.filter((i) => i[0] === 'stages').length,
      bosses: galleryItems.filter((i) => i[0] === 'bosses').length,
      characters: galleryItems.filter((i) => i[0] === 'characters').length,
      artifacts: galleryItems.filter((i) => i[0] === 'artifacts').length,
    };
    const renderCards = (cat) =>
      galleryItems
        .filter((item) => cat === 'all' || item[0] === cat)
        .map(
          ([, src, title]) => `<figure style="margin:0;text-align:center;">
          <img src="${src}" alt="${title}" loading="lazy" style="width:100%;height:86px;object-fit:cover;border-radius:8px;border:2px solid #d9a441;background:#2c2017;" />
          <figcaption style="font-size:0.72rem;color:#4a3520;margin-top:2px;">${title}</figcaption>
        </figure>`
        )
        .join('');
    const tabsHtml = [
      ['all', `All (${counts.all})`],
      ['stages', `Stages (${counts.stages})`],
      ['bosses', `Bosses (${counts.bosses})`],
      ['characters', `Characters (${counts.characters})`],
      ['artifacts', `Artifacts (${counts.artifacts})`],
    ]
      .map(
        ([cat, label]) =>
          `<button type="button" class="btn ${cat === 'all' ? 'btn-primary' : ''}" data-gallery-cat="${cat}" style="padding:4px 8px;font-size:0.72rem;">${label}</button>`
      )
      .join('');
    showStoryModal({
      icon: '🎨',
      title: `Fa'Diel Storybook Art Gallery (${galleryItems.length} Paintings)`,
      speaker: '1990s JRPG Traditional Gouache & Watercolor Collection',
      body: 'Every stage painting, boss illustration, companion portrait, diorama, and artifact medallion crafted for the realm.',
      rewardsHtml: `<div id="gallery-tabs" style="display:flex;flex-wrap:wrap;gap:5px;justify-content:center;margin-bottom:8px;">${tabsHtml}</div><div id="gallery-grid" style="display:grid;grid-template-columns:repeat(2,1fr);gap:8px;max-height:240px;overflow:auto;padding-right:4px;">${renderCards('all')}</div>`,
      btnLabel: 'Close Gallery',
    });
    const tabBtns = Array.from(el.modalRewards.querySelectorAll('[data-gallery-cat]'));
    const gridEl = el.modalRewards.querySelector('#gallery-grid');
    tabBtns.forEach((btn) => {
      btn.onclick = () => {
        const cat = btn.dataset.galleryCat || 'all';
        tabBtns.forEach((b) => b.classList.toggle('btn-primary', b === btn));
        if (gridEl) {
          gridEl.innerHTML = renderCards(cat);
          gridEl.scrollTop = 0;
        }
        audio.playUiClick();
      };
    });
  };

  el.btnCactusTale.onclick = () => {
    const res = LandMake.tellCactusTale(state);
    if (res.ok) {
      audio.playSpiritCharm();
      showStoryModal({
        icon: '🌵',
        portraitSrc: 'assets/characters/lil_sprout.jpg',
        title: `Lil' Sprout Penned ${res.poem.title}!`,
        speaker: `Lil' Sprout — Treehouse Window Chronicler (${res.count}/${res.total} Leaves)`,
        body: `"${res.poem.lines}"`,
        rewardsHtml: '<b>Lil\' Sprout\'s Gift:</b> +20 Gold & +1 Orchard Produce! 🍇',
        btnLabel: 'Aw, Thanks Lil\' Sprout!',
        onConfirm: () => {
          renderHomeHub();
          renderTopStatus();
          autoSave();
        },
      });
    } else {
      showToast(res.reason);
    }
  };

  el.btnFullDiary.onclick = () => {
    const comp = LandMake.getWorldCompletion(state);
    const cf = state.combatFeats || { shadowsteps: 0, airJuggles: 0, propsSmashed: 0 };
    const recordsHtml = `
      <div style="background:#f9eed0;border:1px solid #d9a441;border-radius:8px;padding:7px 9px;margin-bottom:8px;font-size:0.78rem;text-align:left;">
        <b>🏆 Lifetime Storybook Records:</b>
        Best Combo <b>${state.bestComboEver || 0}</b> ·
        Air Juggles <b>${cf.airJuggles || 0}</b> ·
        Shadowsteps <b>${cf.shadowsteps || 0}</b> ·
        Props Smashed <b>${cf.propsSmashed || 0}</b> ·
        Spire Best <b>F${state.endlessBestFloor || 0}</b> ·
        Boss Rush <b>${state.bossRushBestTime !== null ? state.bossRushBestTime + 's' : '—'}</b>
      </div>`;
    const entriesHtml = state.diary
      .slice()
      .reverse()
      .map((line) => `<div style="text-align:left;padding:4px 0;border-bottom:1px dashed #d5bd8a;">🌵 ${line}</div>`)
      .join('');
    showStoryModal({
      icon: '📖',
      portraitSrc: 'assets/characters/lil_sprout.jpg',
      title: `Lil' Sprout's Complete Storybook (${comp.pct}% Mastery)`,
      speaker: `${comp.placed}/${comp.totalLands} Lands · ${comp.questsDone}/${comp.totalQuests} Episodes Cleared`,
      body: 'Every Artifact placed, pet hatched, blade tempered, and fairytale lived is inked forever upon these pages.',
      rewardsHtml: `${recordsHtml}<div style="max-height:200px;overflow:auto;padding-right:4px;">${entriesHtml}</div>`,
      btnLabel: 'Close Storybook',
      noDuck: true,
      onConfirm: () => audio.startBgm('town'),
    });
    audio.startBgm('ending');
  };

  // ==================== 2.5D REAL-TIME COMBAT LOOP ====================

  function startDungeonCombat(tile, storyBoon) {
    const art = Schemas.ARTIFACTS[tile.artifactId];
    const activeQuest = LandMake.getActiveQuestForLand(state, tile.artifactId);
    activeEncounterArtifactId = tile.artifactId;
    activeCombat = new Combat25D({
      encounterId: art.encounterId,
      tileModifiers: tile.modifiers,
      heroStats: LandMake.getEffectiveHeroStats(state),
      hero: state.hero,
      corral: state.corral,
      golem: state.golem,
      storyGuest: LandMake.getStoryGuestProfile(state),
      orchard: state.orchard,
      alchemySatchel: state.alchemySatchel,
      spellGrimoire: state.spellGrimoire,
      bossSouls: state.bossSouls,
      bondParlor: state.bondParlor,
      geoAcademy: state.geoAcademy,
      niccoloBazaar: state.niccoloBazaar,
      spiritCoins: state.spiritCoins || 0,
      coopEnabled: state.coopEnabled,
      feelSettings: state.feelSettings,
      storyBoon: storyBoon || null,
      multiRoom: true,
      expeditionDepth: state.expeditionDepth || 'deep',
      worldTier: state.worldTier || 1,
      worldCycle: state.worldCycle || 1,
      tileMana: tile.mana || null,
      instrumentTuning: state.instrumentTuning || {},
      activeAllyMode: state.activeAllyMode || 'pet',
      ngPlusMode: state.ngPlusMode || 'normal',
      leyLineSurge: tile.modifiers && tile.modifiers.leyLineSurge ? tile.modifiers.leyLineSurge : null,
      questTitle: activeQuest ? activeQuest.title : art.landName,
      questNpc: activeQuest ? `${activeQuest.npcName} — ${activeQuest.npcRole}` : `${art.icon} Frontier Expedition (Lv.${tile.modifiers.enemyLevel || 1})`,
      questPortrait: activeQuest ? activeQuest.npcPortrait : null,
      onRumble: (d, s, w) => gamepadUI && gamepadUI.rumble(d, s, w),
      audio,
    });
    if (!renderer) renderer = new WatercolorRenderer(el.canvas);
    keysDown.clear();
    switchScreen('combat');
  }

  function executeRingMenuSelection() {
    if (!activeCombat || !activeCombat.ringMenuOpen) return;
    const act = activeCombat.getRingMenuAction();
    if (act === 'weapon') {
      const wc = LandMake.cycleWeaponClass(state);
      activeCombat.updateHeroStats(LandMake.getEffectiveHeroStats(state), `${wc.icon} ${wc.name}!`);
      audio.playSwap();
      renderTopStatus();
    } else if (act === 'instrument') {
      const inst = LandMake.cycleInstrument(state);
      activeCombat.updateHeroStats(null, `${inst.icon} ${inst.name}!`);
      audio.playSwap();
      renderTopStatus();
    } else if (act === 'fruit') {
      const res = activeCombat.useOrchardFruit();
      if (!res.ok) showToast(res.reason);
    } else if (act === 'stance') {
      activeCombat.cycleAllyStance();
    } else if (act === 'deck') {
      openCombatDeckModal();
    } else if (act === 'feel') {
      const cur = state.feelSettings || { shakeIntensity: 'normal', reducedFlash: false };
      const order = ['normal', 'low', 'off'];
      const nextShake = order[(order.indexOf(cur.shakeIntensity) + 1) % order.length];
      const nextReduced = nextShake === 'off' ? true : (nextShake === 'normal' ? false : cur.reducedFlash);
      const updated = LandMake.setFeelSettings(state, { shakeIntensity: nextShake, reducedFlash: nextReduced });
      activeCombat.setFeelSettings(updated);
      audio.playCard();
      showToast(`🎛 Feel: Shake ${updated.shakeIntensity.toUpperCase()} · Reduced Flash ${updated.reducedFlash ? 'ON' : 'OFF'}`);
    } else if (act === 'retreat') {
      activeCombat.toggleRingMenu();
      switchScreen('overworld');
    } else {
      activeCombat.toggleRingMenu();
    }
  }

  function pollGamepad() {
    const empty = { moveX: 0, moveZ: 0, guard: false, heavyHold: false, p2: null };
    if (!GamepadUI || !GamepadUI.safeGetGamepads) return empty;
    const connectedPads = GamepadUI.safeGetGamepads().pads;
    const gp = connectedPads[0];
    if (!gp) return empty;

    const readBtn = (pad, idx) => (GamepadUI ? GamepadUI.readGamepadButton(pad, idx) : Boolean(pad.buttons[idx]?.pressed));
    const dz = (gamepadUI && gamepadUI.settings && gamepadUI.settings.deadzone) || 0.24;
    const binds = (gamepadUI && gamepadUI.settings && gamepadUI.settings.bindings) || (GamepadUI && GamepadUI.DEFAULT_BINDINGS) || {
      light: 0, dash: 1, heavy: 2, instrument: 3, guard: 4, special: 5, unite: 6, overdrive: 7, fruit: 8, ring: 9, cheer: 10, spiritCall: 11,
    };
    const okIdx = gamepadUI ? gamepadUI.getConfirmButtonIdx() : 0;
    const backIdx = gamepadUI ? gamepadUI.getCancelButtonIdx() : 1;
    const stick = GamepadUI
      ? GamepadUI.applyRadialDeadzone(gp.axes[0] || 0, gp.axes[1] || 0, dz, 1.0)
      : { x: Math.abs(gp.axes[0] || 0) > dz ? gp.axes[0] : 0, y: Math.abs(gp.axes[1] || 0) > dz ? gp.axes[1] : 0 };
    const rStick = GamepadUI
      ? GamepadUI.applyRadialDeadzone(gp.axes[2] || 0, gp.axes[3] || 0, Math.max(0.35, dz), 1.0)
      : { x: 0, y: 0 };
    const dpad = GamepadUI ? GamepadUI.readGamepadDpad(gp) : { x: 0, y: 0 };

    const pressed = (idx) => readBtn(gp, idx);
    const edge = (idx) => pressed(idx) && !prevPadButtons[idx];
    const released = (idx) => !pressed(idx) && Boolean(prevPadButtons[idx]);

    // Interactive 6-slot Combat Ring Menu navigation when paused!
    if (activeCombat && activeCombat.ringMenuOpen) {
      const spinDir = dpad.x || (Math.abs(stick.x) > 0.45 ? Math.sign(stick.x) : 0) || dpad.y || (Math.abs(stick.y) > 0.45 ? Math.sign(stick.y) : 0);
      if (spinDir !== 0 && spinDir !== prevRingDir) {
        activeCombat.spinRingMenu(spinDir);
      }
      prevRingDir = spinDir;
      if (edge(okIdx)) executeRingMenuSelection();
      else if (edge(backIdx) || edge(binds.ring)) activeCombat.toggleRingMenu();
      prevPadButtons = GamepadUI.snapshotButtons(gp);
      return empty;
    }
    prevRingDir = 0;

    const guardHeld = pressed(binds.guard);
    if (screen === 'overworld' && activeWorldSim) {
      if (edge(binds.fruit)) {
        openWorldAtlasModal('map');
        prevPadButtons = GamepadUI.snapshotButtons(gp);
        return empty;
      }
      if (edge(binds.ring)) {
        openPauseSettingsModal();
        prevPadButtons = GamepadUI.snapshotButtons(gp);
        return empty;
      }
      if (guardHeld && edge(binds.instrument)) {
        switchScreen('home');
        prevPadButtons = GamepadUI.snapshotButtons(gp);
        return empty;
      }
      // Dedicated Gamepad Enter Dungeon / Home Gate button: RB/R1 from anywhere on the stage, OR Confirm (A/Cross) when near the archway!
      if (activeWorldSim.interactPortal && (edge(binds.special) || (activeWorldSim.interactPortal.near && (edge(okIdx) || edge(binds.light))))) {
        prevPadButtons = GamepadUI.snapshotButtons(gp);
        if (gamepadUI) gamepadUI.suppressBriefly(260);
        activeWorldSim.triggerOverworldInteract(true);
        return empty;
      }
    }
    if (guardHeld && edge(binds.dash)) {
      edgeActions.backflip = true;
    } else if (guardHeld && edge(binds.light)) {
      edgeActions.jump = true;
    } else {
      if (edge(binds.light)) edgeActions.light = true;
      if (edge(binds.dash)) edgeActions.dash = true;
    }
    if (guardHeld && edge(binds.heavy)) {
      edgeActions.spell0 = true;
    } else {
      if (edge(binds.heavy)) edgeActions.heavy = true;
      if (released(binds.heavy)) edgeActions.heavyRelease = true;
    }
    if (guardHeld && edge(binds.instrument)) {
      edgeActions.spell1 = true;
    } else if (edge(binds.instrument)) {
      edgeActions.instrument = true;
    }
    if (edge(binds.unite)) edgeActions.unite = true;
    if (edge(binds.special)) edgeActions.special = true;
    if (edge(binds.overdrive)) edgeActions.overdrive = true;
    if (edge(binds.cheer)) edgeActions.cheer = true;
    if (edge(binds.spiritCall)) edgeActions.spiritCall = true;
    if (edge(binds.ring) && activeCombat) activeCombat.toggleRingMenu();
    if (edge(binds.fruit) && activeCombat) {
      const res = activeCombat.useOrchardFruit();
      if (!res.ok) showToast(res.reason);
    }

    // Right-Stick 4-Way Combat Quick-Wheel (Left: Swap Weapon, Right: Swap Music, Up: Unite, Down: Stance!)
    let rDir = '';
    if (Math.hypot(rStick.x, rStick.y) > 0.55) {
      if (Math.abs(rStick.x) >= Math.abs(rStick.y)) rDir = rStick.x < 0 ? 'left' : 'right';
      else rDir = rStick.y < 0 ? 'up' : 'down';
    }
    if (rDir && rDir !== prevRStickDir && activeCombat) {
      if (rDir === 'left') {
        const wc = LandMake.cycleWeaponClass(state);
        activeCombat.updateHeroStats(LandMake.getEffectiveHeroStats(state), `${wc.icon} ${wc.name}!`);
        audio.playSwap();
        renderTopStatus();
      } else if (rDir === 'right') {
        const inst = LandMake.cycleInstrument(state);
        activeCombat.updateHeroStats(null, `${inst.icon} ${inst.name}!`);
        audio.playSwap();
        renderTopStatus();
      } else if (rDir === 'up') {
        edgeActions.unite = true;
      } else if (rDir === 'down') {
        activeCombat.cycleAllyStance();
      }
    }
    prevRStickDir = rDir;

    // Optional 2nd Controller for Drop-In 2P Co-Op (Lumi)!
    let p2Pad = null;
    const gp2 = connectedPads[1];
    if (gp2 && state.coopEnabled) {
      const st2 = GamepadUI ? GamepadUI.applyRadialDeadzone(gp2.axes[0] || 0, gp2.axes[1] || 0, 0.24, 1.0) : { x: 0, y: 0 };
      const dp2 = GamepadUI ? GamepadUI.readGamepadDpad(gp2) : { x: 0, y: 0 };
      const p2Edge = (idx) => readBtn(gp2, idx) && !prevPad2Buttons[idx];
      p2Pad = {
        moveX: dp2.x || st2.x,
        moveZ: dp2.y || st2.y,
        light: p2Edge(0),
        heavy: p2Edge(2),
        dash: p2Edge(1),
      };
      prevPad2Buttons = GamepadUI.snapshotButtons(gp2);
    }

    prevPadButtons = GamepadUI.snapshotButtons(gp);
    return {
      moveX: dpad.x || stick.x,
      moveZ: dpad.y || stick.y,
      guard: pressed(binds.guard),
      heavyHold: pressed(binds.heavy),
      p2: p2Pad,
    };
  }

  function startCombatLoop() {
    lastTs = performance.now();
    const tick = (ts) => {
      if (screen !== 'combat' || !activeCombat) return;
      try {
        const dt = Math.max(0, Math.min(0.05, (ts - lastTs) / 1000));
        lastTs = ts;

        // Milestone 4: Freeze simulation cleanly while Pause/Settings, Ring Deck, Story/Reward Modal, or Spire Blessing Draft is open
        const isPausedModal =
          (el.pauseSettingsModal && !el.pauseSettingsModal.classList.contains('hidden')) ||
          (el.ringDeckModal && !el.ringDeckModal.classList.contains('hidden')) ||
          (el.modal && !el.modal.classList.contains('hidden')) ||
          Boolean(activeCombat && activeCombat.pendingSpireDraft);
        if (isPausedModal) {
          edgeActions.light = edgeActions.heavy = edgeActions.heavyRelease = edgeActions.dash = edgeActions.backflip = edgeActions.jump = edgeActions.ability0 = edgeActions.ability1 = edgeActions.ability2 = edgeActions.ability3 = edgeActions.spell0 = edgeActions.spell1 = edgeActions.special = edgeActions.instrument = edgeActions.unite = edgeActions.overdrive = edgeActions.cheer = edgeActions.spiritCall = false;
          p2EdgeActions.light = p2EdgeActions.heavy = p2EdgeActions.dash = false;
          snapshotCombatGamepadState();
          renderer.render(activeCombat);
          rafId = requestAnimationFrame(tick);
          return;
        }

        const gp = pollGamepad();
        const coop = state.coopEnabled;
        const kbMoveX =
          (keysDown.has('KeyD') || (!coop && keysDown.has('ArrowRight')) || touchState.right ? 1 : 0) -
          (keysDown.has('KeyA') || (!coop && keysDown.has('ArrowLeft')) || touchState.left ? 1 : 0);
        const kbMoveZ =
          (keysDown.has('KeyS') || (!coop && keysDown.has('ArrowDown')) || touchState.down ? 1 : 0) -
          (keysDown.has('KeyW') || (!coop && keysDown.has('ArrowUp')) || touchState.up ? 1 : 0);
        const moveX = kbMoveX || gp.moveX;
        const moveZ = kbMoveZ || gp.moveZ;
        const guard = keysDown.has('KeyL') || keysDown.has('Digit3') || touchState.guard || gp.guard;

        const p2Input = coop
          ? {
              moveX: ((keysDown.has('ArrowRight') ? 1 : 0) - (keysDown.has('ArrowLeft') ? 1 : 0)) || (gp.p2 ? gp.p2.moveX : 0),
              moveZ: ((keysDown.has('ArrowDown') ? 1 : 0) - (keysDown.has('ArrowUp') ? 1 : 0)) || (gp.p2 ? gp.p2.moveZ : 0),
              light: p2EdgeActions.light || Boolean(gp.p2 && gp.p2.light),
              heavy: p2EdgeActions.heavy || Boolean(gp.p2 && gp.p2.heavy),
              dash: p2EdgeActions.dash || Boolean(gp.p2 && gp.p2.dash),
            }
          : null;

        activeCombat.update(dt, {
          moveX,
          moveZ,
          guard,
          light: edgeActions.light,
          heavy: edgeActions.heavy,
          heavyHold: keysDown.has('KeyK') || keysDown.has('KeyX') || Boolean(gp.heavyHold),
          heavyRelease: edgeActions.heavyRelease,
          dash: edgeActions.dash,
          backflip: edgeActions.backflip,
          jump: edgeActions.jump,
          ability0: edgeActions.ability0,
          ability1: edgeActions.ability1,
          ability2: edgeActions.ability2,
          ability3: edgeActions.ability3,
          spell0: edgeActions.spell0,
          spell1: edgeActions.spell1,
          special: edgeActions.special,
          instrument: edgeActions.instrument,
          unite: edgeActions.unite,
          overdrive: edgeActions.overdrive,
          cheer: edgeActions.cheer,
          spiritCall: edgeActions.spiritCall,
          p2: p2Input,
        });
        edgeActions.light = edgeActions.heavy = edgeActions.heavyRelease = edgeActions.dash = edgeActions.backflip = edgeActions.jump = edgeActions.ability0 = edgeActions.ability1 = edgeActions.ability2 = edgeActions.ability3 = edgeActions.spell0 = edgeActions.spell1 = edgeActions.special = edgeActions.instrument = edgeActions.unite = edgeActions.overdrive = edgeActions.cheer = edgeActions.spiritCall = false;
        p2EdgeActions.light = p2EdgeActions.heavy = p2EdgeActions.dash = false;

        renderer.render(activeCombat);

        if (activeCombat.status === 'victory') {
          handleCombatVictory();
          return;
        }
        if (activeCombat.status === 'defeat') {
          handleCombatDefeat();
          return;
        }

        rafId = requestAnimationFrame(tick);
      } catch (err) {
        console.error('Combat loop recovery:', err);
        stopCombatLoop();
        showToast('Returned safely to the World Map after a battle hiccup.');
        switchScreen('overworld');
      }
    };
    rafId = requestAnimationFrame(tick);
  }

  function stopCombatLoop() {
    if (rafId) cancelAnimationFrame(rafId);
    rafId = null;
    restoreTrialTempWeapon();
  }

  function handleCombatVictory() {
    stopCombatLoop();
    const loot = activeCombat.collectedLoot;
    const st = activeCombat.stats || { damageDealt: 0, parriesLanded: 0, spiritsCharmed: 0, totalKills: 0 };
    state.bestComboEver = Math.max(state.bestComboEver || 0, activeCombat.maxCombo || 0);
    LandMake.recordErrandProgress(state, {
      kills: st.totalKills || 0,
      combo: activeCombat.maxCombo || 0,
      spirits: st.spiritsCharmed || 0,
      reactions: st.reactionsTriggered || 0,
      spiritCalls: st.spiritCallsUsed || 0,
    });
    LandMake.recordCombatFeats(state, {
      shadowsteps: st.shadowsteps || 0,
      airJuggles: st.airJuggles || 0,
      propsSmashed: st.propsSmashed || 0,
    });
    if (HallOfFame && LandMake.recordHallOfFameBattle) {
      const bossKillCount = activeCombat.defeatedCounts
        ? Object.entries(activeCombat.defeatedCounts).reduce((acc, [k, v]) => acc + (Schemas.ENEMIES[k] && Schemas.ENEMIES[k].isBoss ? v : 0), 0)
        : 0;
      const hofRec = LandMake.recordHallOfFameBattle(state, {
        isSandbox: activeEncounterArtifactId === 'custom_sandbox',
        victory: true,
        peakHit: st.peakHit || 0,
        maxCombo: activeCombat.maxCombo || 0,
        parries: st.parriesLanded || 0,
        shadowsteps: st.shadowsteps || 0,
        airJuggles: st.airJuggles || 0,
        bossKills: bossKillCount,
      });
      if (hofRec && hofRec.newlyUnlocked && hofRec.newlyUnlocked.length > 0 && audio && audio.playTitleUnlock) {
        audio.playTitleUnlock();
      }
    }
    if (HeroClasses && LandMake.recordClassBattleXp && activeEncounterArtifactId !== 'custom_sandbox' && activeEncounterArtifactId !== 'home_sparring_dojo') {
      const hasBossKill = activeCombat.defeatedCounts
        ? Object.keys(activeCombat.defeatedCounts).some((k) => Schemas.ENEMIES[k] && Schemas.ENEMIES[k].isBoss && activeCombat.defeatedCounts[k] > 0)
        : false;
      const gradeObj = activeCombat.getBattleGrade ? activeCombat.getBattleGrade() : null;
      const classXpGain = (hasBossKill ? 40 : 25) + (gradeObj && String(gradeObj.grade).includes('S') ? 5 : 0);
      const clsRes = LandMake.recordClassBattleXp(state, classXpGain);
      if (clsRes && clsRes.newlyMastered) {
        if (audio && audio.playTrophy) audio.playTrophy();
        showToast(`🌟 CLASS MASTERED: ${clsRes.cls.icon} ${clsRes.cls.name} — Unlocked Chain: ${clsRes.cls.chain.icon} ${clsRes.cls.chain.name}!`);
      }
    }
    const victoryTelHtml =
      CombatTelemetry && activeCombat && typeof activeCombat.getVictoryTelemetrySummary === 'function'
        ? CombatTelemetry.formatVictoryTelemetryHtml(activeCombat.getVictoryTelemetrySummary())
        : '';
    if (activeEncounterArtifactId === 'custom_sandbox' && activeCombat) {
      autoSave();
      renderTopStatus();
      renderHomeHub();
      showStoryModal({
        icon: '🏆',
        title: '🏆 SANDBOX DRILL COMPLETE!',
        speaker: `Custom Boss Arena — Peak Hit: ${st.peakHit || 0} · Max Combo: ${activeCombat.maxCombo || 0} · Parries: ${st.parriesLanded || 0}`,
        body: 'Training telemetry recorded to your Combat Hall of Fame! Adjust modifiers or pick a new Boss to keep mastering your combos.',
        rewardsHtml: victoryTelHtml,
        choices: [
          {
            label: '🏆 Return to Hall & Sandbox',
            primary: true,
            onSelect: () => {
              switchScreen('home');
              openHallOfFameModal('sandbox');
            },
          },
          {
            label: '🏡 Return to Home Hub',
            primary: false,
            onSelect: () => switchScreen('home'),
          },
        ],
      });
      return;
    }
    if (activeEncounterArtifactId !== 'custom_sandbox' && LandMake.consumeFestivalBattle) {
      LandMake.consumeFestivalBattle(state);
    }
    if (activeEncounterArtifactId !== 'custom_sandbox') {
      if (LandMake.advanceGreenhouseGrowth) LandMake.advanceGreenhouseGrowth(state, 50);
      if (LandMake.consumeGreenhouseDewBattle) LandMake.consumeGreenhouseDewBattle(state);
    }
    if (DailyChallenges) {
      LandMake.recordDailyProgress(state, 'win_battles', 1);
      if (activeCombat.encounter && (activeCombat.encounter.isBossRush || activeCombat.encounter.isBossRematch || (activeCombat.defeatedCounts && Object.keys(activeCombat.defeatedCounts).some((k) => Schemas.ENEMIES[k] && Schemas.ENEMIES[k].isBoss)))) {
        LandMake.recordDailyProgress(state, 'defeat_boss', 1);
      }
      if (st.stUsed || st.instrumentsUsed) {
        LandMake.recordDailyProgress(state, 'use_st', (st.stUsed || 0) + (st.instrumentsUsed || 0));
      }
    }
    if (activeEncounterArtifactId === 'boss_crucible' && activeCombat.crucibleMatch) {
      const m = activeCombat.crucibleMatch;
      const res = LandMake.completeBossCrucible(state, m.id, activeCombat.time, activeCombat.defeatedCounts);
      if (loot.spiritCoins) state.spiritCoins = (state.spiritCoins || 0) + loot.spiritCoins;
      checkAchievements();
      autoSave();
      const mm = (res && res.medalMeta) || { icon: '🏆', label: 'CLEAR' };
      showStoryModal({
        icon: mm.icon,
        portraitSrc: m.portraits[0],
        title: `${mm.icon} ${mm.label} MEDAL — 2v2 Crucible T${m.tier}: ${m.name}! (${res.elapsedSec}s)`,
        speaker: `${res.isNewRecord ? '★ NEW DUO RECORD!' : `Best: ${res.record.bestTime}s`} · Par: 🥇≤${m.parTimes.goldSec}s / 🥈≤${m.parTimes.silverSec}s`,
        body: res.firstClear
          ? `Victory over both twin bosses! First-Clear Crucible Bounty & Boss Soul Echo progress recorded!`
          : `Both Tag-Team Bosses defeated in ${res.elapsedSec}s!`,
        rewardsHtml: `<div class="artifact-reward">${mm.icon} Crucible Rewards: <b>+${res.goldAward}g</b> · <b>+${res.coinAward} 🪙 Spirit Coins</b>${res.firstClear ? ' (1st Clear Bonus!)' : ''}</div>` + victoryTelHtml,
        choices: [
          {
            label: '⚔ Return to 2v2 Crucible Ladder',
            primary: true,
            onSelect: () => {
              switchScreen('home');
              openBossCrucibleModal('ladder');
            },
          },
          {
            label: '🏡 Return to Home Hub',
            primary: false,
            onSelect: () => switchScreen('home'),
          },
        ],
      });
      return;
    }
    if (activeEncounterArtifactId === 'boss_rush_coliseum') {
      const rush = LandMake.completeBossRush(state, activeCombat.time, loot, activeCombat.defeatedCounts);
      if (loot.spiritCoins) state.spiritCoins = (state.spiritCoins || 0) + loot.spiritCoins;
      if (LandMake.recordRunChronicle) {
        const tel = activeCombat.getVictoryTelemetrySummary ? activeCombat.getVictoryTelemetrySummary() : null;
        LandMake.recordRunChronicle(state, {
          mode: 'boss_rush',
          title: (activeCombat.encounter && activeCombat.encounter.title) || 'Boss Rush Coliseum',
          outcome: 'cleared',
          grade: (tel && tel.grade) || 'S',
          durationSec: rush.elapsedSec || activeCombat.time || 0,
          peakHit: st.peakHit || 0,
          maxCombo: activeCombat.maxCombo || 0,
          medal: (rush.medalMeta && rush.medalMeta.label) || 'CLEAR',
        });
      }
      checkAchievements();
      autoSave();
      const rmMeta = rush.medalMeta || { icon: '🏆', label: 'CLEAR' };
      showStoryModal({
        icon: rmMeta.icon,
        portraitSrc: 'assets/characters/teacup_spirit.jpg',
        title: `${rmMeta.icon} ${rmMeta.label} MEDAL — Boss Rush Clear! (${rush.elapsedSec}s)`,
        speaker: `Sir Kettleton — ${rush.isNewRecord ? '★ NEW SPEEDRUN RECORD!' : `Best: ${state.bossRushBestTime}s`} · Par: 🥇≤${rush.parTimes.goldSec}s / 🥈≤${rush.parTimes.silverSec}s`,
        body: rush.firstGold
          ? '"Extraordinary speed! First-time 🥇 Gold Coliseum Bounty claimed — tea and golden scones for the champion!"'
          : '"Splendid choreography! Tea and scones for the reigning champions of Fa\'Diel!"',
        rewardsHtml: `<div class="artifact-reward">${rmMeta.icon} Rewards: <b>+${rush.totalGold}g</b> · <b>+1 💎 Star Quartz</b> · <b>+1 🥚 Mystery Egg</b>${rush.firstGold ? ' · <b>+3 ✨ Spirit Coins</b> (1st Gold Bounty!)' : ''}!</div>` + victoryTelHtml,
        btnLabel: 'Return to Home Hub 🏡',
        onConfirm: () => switchScreen('home'),
      });
      return;
    }

    if (activeEncounterArtifactId === 'boss_rematch_arena' && activeCombat.rematchBossId) {
      const rm = LandMake.completeBossRematch(state, activeCombat.rematchBossId, activeCombat.time, loot, activeCombat.defeatedCounts);
      checkAchievements();
      autoSave();
      renderHomeHub();
      renderTopStatus();
      if (rm && rm.ok) {
        const m = rm.medalMeta;
        const nextTip = rm.medal === 'gold'
          ? 'Perfection! Gold Par mastered!'
          : `Gold Par: ≤${rm.parTimes.goldSec}s (Silver ≤${rm.parTimes.silverSec}s)`;
        const nextUnmastered =
          window.LOM && window.LOM.CodexData && typeof window.LOM.CodexData.findNextUnmasteredBoss === 'function'
            ? window.LOM.CodexData.findNextUnmasteredBoss(state, Schemas, rm.boss.id)
            : null;
        const rematchChoices = [
          {
            label: `⚔ Rematch ${rm.boss.name} (Full Heal)`,
            primary: rm.medal !== 'gold',
            onSelect: () => startBossRematch(rm.boss.id, true),
          },
        ];
        if (nextUnmastered) {
          rematchChoices.push({
            label: `👑 Next Unmastered: ${nextUnmastered.name}`,
            primary: rm.medal === 'gold',
            onSelect: () => startBossRematch(nextUnmastered.id, true),
          });
        }
        rematchChoices.push({
          label: 'Return to Boss Arena 👑',
          primary: false,
          onSelect: () => {
            switchScreen('home');
            openCodexModal('rematch');
          },
        });
        showStoryModal({
          icon: m.icon,
          portraitSrc: rm.boss.portrait || 'assets/characters/teacup_spirit.jpg',
          title: `${m.icon} ${m.label} MEDAL — ${rm.boss.name} (${rm.elapsedSec}s)`,
          speaker: `${rm.isNewRecord ? '★ NEW PERSONAL BEST!' : `Personal Best: ${rm.record.bestTime}s`} · ${nextTip}`,
          body: rm.firstGold
            ? `"Brilliant mastery! First-time 🥇 Gold Medal bounty claimed against ${rm.boss.name}!"`
            : `"A commanding 1-on-1 duel against ${rm.boss.name}! Rematch immediately at full HP or challenge your next unmastered Boss."`,
          rewardsHtml:
            `<div class="artifact-reward">${m.icon} Spoils: <b>+${rm.totalGold}g</b>` +
            `${rm.firstGold ? ' · <b>+1 ✨ Spirit Coin</b> (First Gold Bounty!)' : ''}` +
            `${rm.milestoneUnlocked ? `<br>🏆 <b>TROPHY MILESTONE (${rm.milestoneUnlocked.goldCount} Gold Medals): Permanent +${rm.milestoneUnlocked.bonusAtk} Hero ATK!</b>` : ''}` +
            `</div>` +
            `<div style="margin-top:6px;font-size:0.8rem;color:#6e5a47;">Arena Progress: <b>🥇 ${rm.summary.goldCount}/${rm.summary.totalBosses} Gold</b> · Permanent Bonus: <b>+${rm.summary.bonusAtk} ATK</b></div>`,
          choices: rematchChoices,
          btnLabel: '',
          onCancel: () => {
            switchScreen('home');
            openCodexModal('rematch');
          },
        });
        return;
      }
    }

    if (activeEncounterArtifactId === 'guild_contract' && activeCombat) {
      LandMake.restAtHome(state);
      autoSave();
      renderTopStatus();
      renderHomeHub();
      showStoryModal({
        icon: '🛡',
        title: '🛡 Guild Hunt Retreat — Regroup at Home',
        speaker: 'Guild Master',
        body: 'The quarry proved fierce! Your Hero has been restored to full HP at the Home Treehouse — adjust your Risk Affixes or gear and take the contract again!',
        choices: [
          {
            label: '🛡 Return to Guild Hall',
            primary: true,
            onSelect: () => {
              switchScreen('home');
              openGuildHallModal('contracts');
            },
          },
          {
            label: '🏡 Return to Home Hub',
            primary: false,
            onSelect: () => switchScreen('home'),
          },
        ],
      });
      return;
    }

    if (activeEncounterArtifactId === 'mana_labyrinth' && activeCombat) {
      const nodeId = activeCombat.encounter && activeCombat.encounter.labyrinthNodeId;
      const labRes = LandMake.completeLabyrinthCombatNode(state, nodeId, activeCombat.player.hp, loot);
      LandMake.recordBestiaryKills(state, activeCombat.defeatedCounts);
      checkAchievements();
      autoSave();
      renderTopStatus();
      if (labRes && labRes.ok && labRes.victory) {
        if (LandMake.recordRunChronicle) {
          const tel = activeCombat.getVictoryTelemetrySummary ? activeCombat.getVictoryTelemetrySummary() : null;
          LandMake.recordRunChronicle(state, {
            mode: 'labyrinth',
            title: 'Mana Tree Labyrinth',
            outcome: 'conquered',
            grade: (tel && tel.grade) || 'S',
            durationSec: activeCombat.elapsed || activeCombat.time || 0,
            peakHit: st.peakHit || 0,
            maxCombo: activeCombat.maxCombo || 0,
            tier: 7,
            boonsCount: (labRes.boonsCount || (activeCombat.labyrinthModifiers && activeCombat.labyrinthModifiers.boonCount) || 0),
            cursesCount: (labRes.cursesCount || (activeCombat.labyrinthModifiers && activeCombat.labyrinthModifiers.curseCount) || 0),
            petals: labRes.totalPetals || 0,
          });
        }
        if (audio && audio.playAstralMastery) audio.playAstralMastery();
        showStoryModal({
          icon: '🌳',
          title: `🌳✨ MANA TREE LABYRINTH CONQUERED (Clear #${labRes.totalClears})!`,
          speaker: 'The Astral Heart of the Mana Tree',
          body: 'You navigated every branch of the Mana Tree and vanquished the Astral Heart Guardian!',
          rewardsHtml:
            `<div class="artifact-reward">🌸 Banked: <b>+${labRes.totalPetals} Astral Petals</b> · <b>+${labRes.totalGold}g</b> · <b>+${labRes.spiritCoinsGained} ✨ Spirit Coins</b>${labRes.jumiShardsGained ? ` · <b>+${labRes.jumiShardsGained} 💎 Raw Jumi Shard</b>` : ''}!</div>`,
          choices: [
            {
              label: '🌸 Spend Astral Petals (Mastery Tree)',
              primary: true,
              onSelect: () => {
                switchScreen('home');
                openManaLabyrinthModal('mastery');
              },
            },
            {
              label: '🏡 Return to Home Hub',
              primary: false,
              onSelect: () => switchScreen('home'),
            },
          ],
          btnLabel: '',
        });
        return;
      }
      if (audio && audio.playLabyrinthStep) audio.playLabyrinthStep();
      showToast(
        `🌳 Tier ${labRes.node ? labRes.node.tier : ''} Cleared! +${labRes.gainedPetals} 🌸 Petals${labRes.postHeal > 0 ? ` · +${labRes.postHeal} Mana Dew HP` : ''} — Draft an Astral Boon!`
      );
      switchScreen('home');
      openManaLabyrinthModal('map');
      return;
    }

    if (activeEncounterArtifactId === 'world_event_rift' && activeCombat) {
      const anId = (activeCombat.encounter && activeCombat.encounter.riftAnomalyId) || null;
      const riftRes = LandMake.completeRiftEncounter(state, anId, loot);
      LandMake.recordBestiaryKills(state, activeCombat.defeatedCounts);
      if (audio && audio.playRiftWarp) audio.playRiftWarp();
      checkAchievements();
      autoSave();
      renderTopStatus();
      const msHtml = (riftRes.newlyUnlockedMilestones || [])
        .map((m) => `<div class="artifact-reward">${m.icon} <b>WORLD EVENT MILESTONE: ${m.title}!</b> ${m.desc}</div>`)
        .join('');
      showStoryModal({
        icon: '🌀',
        title: `🌀 RIFT STABILIZED — ${riftRes.anomaly.icon} ${riftRes.anomaly.name}!`,
        speaker: `World Events Chronicle (${riftRes.chronicle.totalResolved} Resolved · ${riftRes.chronicle.title})`,
        body: 'The swirling dimensional tear seals shut in a shower of prismatic sparks, leaving rich mana crystal shards in its wake!',
        rewardsHtml:
          `<div class="artifact-reward">🌀 Spoils: <b>+${riftRes.totalGold}g</b> · <b>+${riftRes.essenceQty} ${riftRes.essenceElement} Essence</b> · <b>+1 ${riftRes.rewardMaterial}</b> · <b>+${riftRes.spiritCoinsGained} ✨ Spirit Coin</b>${riftRes.jumiShardsGained ? ` · <b>+${riftRes.jumiShardsGained} 💎 Raw Jumi Shard</b>` : ''}!</div>` +
          msHtml,
        btnLabel: 'Return to 6×6 World Map 🗺',
        onConfirm: () => switchScreen('overworld'),
      });
      return;
    }

    if (activeEncounterArtifactId === 'world_event_caravan' && activeCombat) {
      const carRes = LandMake.completeCaravanDefense(state, loot);
      LandMake.recordBestiaryKills(state, activeCombat.defeatedCounts);
      if (audio && audio.playCaravanBell) audio.playCaravanBell();
      checkAchievements();
      autoSave();
      renderTopStatus();
      const msHtml = (carRes.newlyUnlockedMilestones || [])
        .map((m) => `<div class="artifact-reward">${m.icon} <b>WORLD EVENT MILESTONE: ${m.title}!</b> ${m.desc}</div>`)
        .join('');
      showStoryModal({
        icon: '🐪',
        title: '🐪 CARAVAN DEFENDED!',
        speaker: `Wandering Peddler Guild (${carRes.chronicle.totalResolved} Resolved)`,
        body: '"Splendid swordwork, traveler! Our wagons and starlight crates are safe — enjoy an extra 15% Gratitude Discount and our hidden Starlight Cache!"',
        rewardsHtml:
          `<div class="artifact-reward">🐪 Bounty: <b>+${carRes.totalGold}g</b> · <b>+${carRes.spiritCoinsGained} ✨ Spirit Coin</b>${carRes.jumiShardsGained ? ` · <b>+${carRes.jumiShardsGained} 💎 Raw Jumi Shard</b>` : ''} · <b>🎁 Starlight Cache Unlocked</b> · <b>+15% Caravan Discount Today!</b></div>` +
          msHtml,
        choices: [
          {
            label: '🐪 Shop Wandering Caravan Now',
            primary: true,
            onSelect: () => {
              switchScreen('overworld');
              openWorldEventsModal();
            },
          },
          {
            label: '🗺 Return to 6×6 World Map',
            primary: false,
            onSelect: () => switchScreen('overworld'),
          },
        ],
        btnLabel: '',
      });
      return;
    }

    const gradeInfo = activeCombat.getBattleGrade ? activeCombat.getBattleGrade() : { grade: 'A-RANK', bonusGold: 25, color: '#72efdd' };
    if (gradeInfo.bonusGold > 0) {
      loot.gold = (loot.gold || 0) + gradeInfo.bonusGold;
    }
    LandMake.recordBestiaryKills(state, activeCombat.defeatedCounts);
    const outcome = LandMake.completeEncounter(state, activeEncounterArtifactId, loot);
    const contSync = syncContinentAndNotify(false);
    if (WorldContinent && activeEncounterArtifactId && WorldContinent.STAGE_BY_ARTIFACT[activeEncounterArtifactId]) {
      const landStage = WorldContinent.STAGE_BY_ARTIFACT[activeEncounterArtifactId];
      WorldContinent.travelToStage(state, landStage.id, null);
    }
    checkAchievements();
    const quest = outcome.questCompleted;
    const newArt = outcome.awardedArtifact;

    const comboBonus = activeCombat.maxCombo >= 4 ? activeCombat.maxCombo * 2 : 0;
    const coinTag = loot.spiritCoins ? ` · +${loot.spiritCoins} ✨ Spirit Coin!` : '';
    const xpTag = ` · +${loot.xp || 25} XP`;
    const weatherTag = activeCombat.weather ? `${activeCombat.weather.icon} ${activeCombat.weather.name}` : '';
    let rewardHtml =
      `<div style="margin-bottom:5px;font-size:0.94rem;"><b>Battle Grade:</b> <span style="background:#2d2018;color:${gradeInfo.color};padding:2px 8px;border-radius:7px;font-weight:bold;">${gradeInfo.grade}</span>${gradeInfo.bonusGold > 0 ? ` (+${gradeInfo.bonusGold}g Grade Bonus!)` : ''}</div>` +
      `<div><b>Battle Spoils:</b> +${Math.round(loot.gold * (state.noFutureMode ? 2 : 1))}g${xpTag}${comboBonus > 0 ? ` (incl. +${comboBonus}g Max ${activeCombat.maxCombo}-Hit Combo!)` : ''}${coinTag}${state.noFutureMode ? ' · ☠ 2× NO FUTURE!' : ''}</div>` +
      `<div style="margin-top:6px;padding:6px 8px;border-radius:8px;background:rgba(255,250,236,0.85);border:1px solid #d5bd8a;font-size:0.8rem;">` +
      `<b>⚔ Battle Recap:</b> ${activeCombat.time.toFixed(1)}s · <b>${st.damageDealt} DMG</b> · Max Combo <b>${activeCombat.maxCombo}</b> · Air <b>${st.airJuggles || 0}</b> · Shadowsteps <b>${st.shadowsteps || 0}</b> · Props <b>${st.propsSmashed || 0}</b> · Parries <b>${st.parriesLanded}</b> · ${weatherTag}` +
      `</div>`;
    if (outcome.levelOutcome && outcome.levelOutcome.leveledUp) {
      rewardHtml += `<div class="artifact-reward">★ <b>LEVEL UP!</b> ${state.hero.name} reached <b>Lv.${outcome.levelOutcome.level}</b> (+${outcome.levelOutcome.levelsGained * 6} Max HP &amp; +${outcome.levelOutcome.levelsGained} ATK, Full Heal)!</div>`;
    }
    if (outcome.superbossCleared) {
      audio.startBgm('ending');
      rewardHtml += '<div class="artifact-reward">🌟👑 <b>TRUE STORYBOOK MASTER!</b> You vanquished Elazul\'s Shadow in the Jumi Starlight Core!</div>';
    }
    if (outcome.finaleCleared) {
      audio.startBgm('ending');
      rewardHtml += '<div class="artifact-reward">🌳✨ <b>GRAND FINALE CLEAR!</b> The Mana Tree blooms across Fa\'Diel! Try ☠ No Future Mode or sail on the S.S. Buccaneer!</div>';
    }
    if (outcome.bossEggDrop) {
      rewardHtml += '<div class="artifact-reward">🥚 BOSS BONUS: Obtained a <b>Mystery Monster Egg</b> for your Corral!</div>';
    }
    if (outcome.newlyCompletedArcs && outcome.newlyCompletedArcs.length > 0) {
      for (const arc of outcome.newlyCompletedArcs) {
        rewardHtml += `<div class="artifact-reward"><b>${arc.finaleBanner}</b><br><small>${arc.epilogue} (+${arc.rewardGold}g &amp; Rare Seed!)</small></div>`;
      }
    }
    // 20/20 Boss Defeat Parting Words Card!
    if (activeCombat && activeCombat.encounter && Array.isArray(activeCombat.encounter.waves) && StoryChronicle) {
      let defeatedBossId = null;
      for (const wv of activeCombat.encounter.waves) {
        for (const sp of wv || []) {
          if (sp && sp.type && Schemas.ENEMIES[sp.type] && Schemas.ENEMIES[sp.type].isBoss) { defeatedBossId = sp.type; break; }
        }
        if (defeatedBossId) break;
      }
      const bDlg = defeatedBossId && StoryChronicle.getBossDialogue(defeatedBossId);
      const bDef = defeatedBossId && Schemas.ENEMIES[defeatedBossId];
      if (bDlg && bDef && bDlg.defeatLine) {
        const bPort = bDef.portrait
          ? `<img src="${bDef.portrait}" alt="" style="width:42px;height:42px;border-radius:8px;border:2px solid #d9a441;object-fit:cover;flex-shrink:0;" />`
          : '';
        rewardHtml += `<div class="artifact-reward" style="display:flex;gap:9px;align-items:center;text-align:left;background:linear-gradient(135deg,#2e1c2b,#47283f);color:#fff8ec;border-color:#d9a441;">${bPort}<div><b>👑 ${bDef.name} — Parting Words:</b><br><i style="color:#ffe8a3;">"${bDlg.defeatLine}"</i></div></div>`;
      }
    }
    const scUpd = outcome.storyChronicleUpdate;
    if (scUpd && ((scUpd.newlyReadyChapters && scUpd.newlyReadyChapters.length > 0) || (scUpd.newlyUnlockedChapters && scUpd.newlyUnlockedChapters.length > 0))) {
      for (const ch of scUpd.newlyReadyChapters || []) {
        rewardHtml += `<div class="artifact-reward">📖 <b>MAIN STORY CHAPTER ${ch.roman} COMPLETE: ${ch.title}!</b><br><small>Open Story Chronicle to watch the Chapter Finale, claim +${ch.rewards.gold}g &amp; permanent blessing (${ch.rewards.blessing.label})!</small></div>`;
      }
      for (const ch of scUpd.newlyUnlockedChapters || []) {
        rewardHtml += `<div class="artifact-reward">🎬 <b>NEW STORY CHAPTER UNLOCKED — Chapter ${ch.roman}: ${ch.title}!</b></div>`;
      }
    }
    if (scUpd && scUpd.newlyUnlockedSkits && scUpd.newlyUnlockedSkits.length > 0) {
      rewardHtml += `<div class="artifact-reward">🔥 <b>HEARTH SKIT AVAILABLE:</b> "${scUpd.newlyUnlockedSkits[0].title}" (${scUpd.newlyUnlockedSkits.length} unwatched in Story Chronicle)!</div>`;
    }
    if (outcome.newlyUnlockedSecrets && outcome.newlyUnlockedSecrets.length > 0) {
      for (const sec of outcome.newlyUnlockedSecrets) {
        rewardHtml += `<div class="artifact-reward">${sec.icon} <b>SECRET UNLOCKED: ${sec.title}</b> (+${sec.rewardGold}g!)</div>`;
      }
    }
    if (outcome.newlyUnlockedGuests && outcome.newlyUnlockedGuests.length > 0) {
      for (const gDef of outcome.newlyUnlockedGuests) {
        rewardHtml += `<div class="artifact-reward">🤝 <b>STORY GUEST RECRUITED: ${gDef.icon} ${gDef.name}</b> (${gDef.roleLabel})!<br><small>${gDef.barkJoin}</small></div>`;
      }
    }
    if (outcome.guestXpResult && outcome.guestXpResult.leveledUp) {
      rewardHtml += `<div class="artifact-reward">★ <b>GUEST BOND UP!</b> ${outcome.guestXpResult.guestName} reached <b>Lv.${outcome.guestXpResult.level}</b>!</div>`;
    }
    if (outcome.surgeOutcome && !outcome.surgeOutcome.alreadyChanneled) {
      const so = outcome.surgeOutcome;
      rewardHtml += `<div class="artifact-reward">⚡ <b>LEY-LINE SURGE CHANNELED (${so.spiritName})!</b> +${so.essencesGained} ${so.element} Essence${so.bonusCoin ? ' · +1 ✨ Spirit Coin!' : ''}!</div>`;
      for (const m of so.newlyUnlockedMilestones || []) {
        rewardHtml += `<div class="artifact-reward">${m.icon} <b>WORLD EVENT MILESTONE: ${m.title}!</b> ${m.desc}</div>`;
      }
    }
    if (outcome.jumiShardsGained > 0) {
      rewardHtml += `<div class="artifact-reward">💎 <b>JUMI SHARD FOUND:</b> +${outcome.jumiShardsGained} Raw Jumi Shard for the Jumi Gem-Core Workshop!</div>`;
    }
    if (newArt) {
      const artThumb = newArt.iconImg
        ? `<img src="${newArt.iconImg}" alt="${newArt.name}" style="width:36px;height:36px;border-radius:7px;border:2px solid #d9a441;vertical-align:middle;margin-right:8px;" />`
        : `${newArt.icon} `;
      const newStage = WorldContinent && WorldContinent.STAGE_BY_ARTIFACT[newArt.id];
      const newReg = newStage && WorldContinent.REGION_BY_ID[newStage.regionId];
      rewardHtml += `<div class="artifact-reward">${artThumb}✨ ARTIFACT EARNED &amp; GATE UNSEALED: <b>${newArt.name}</b> → <b>${newArt.landName}</b>${newReg ? ` (${newReg.icon} ${newReg.shortName})` : ''}!</div>`;
    }
    if (contSync && contSync.newlyUnlockedRegions && contSync.newlyUnlockedRegions.length > 0) {
      for (const reg of contSync.newlyUnlockedRegions) {
        rewardHtml += `<div class="artifact-reward">🗺 <b>NEW REGION UNSEALED: ${reg.icon} ${reg.name}!</b> Follow the frontier trails to explore!</div>`;
      }
    }

    const victoryPos = state.placedArtifacts && state.placedArtifacts[activeEncounterArtifactId];
    const victoryChoices = [
      {
        label: newArt ? `🗺 Return to Continent — ${newArt.landName} Unsealed!` : '🗺 Step Outside onto Fa\'Diel Continent',
        sub: 'Walk the 2.5D trails to the next dungeon or press [M] for the World Atlas',
        onSelect: () => {
          if (newArt) selectedArtifactId = newArt.id;
          switchScreen('overworld');
        },
      },
      {
        label: '🏡 Fast-Travel Home (Forge, Constellation & Rest)',
        sub: 'Spend Starlight Points, temper weapons & tell Lil\' Sprout your tale!',
        onSelect: () => {
          if (newArt) selectedArtifactId = newArt.id;
          switchScreen('home');
        },
      },
    ];
    if (victoryPos) {
      victoryChoices.push({
        label: `⚔ Rematch ${Schemas.ARTIFACTS[activeEncounterArtifactId].landName}`,
        sub: 'Replay immediately for Materials, XP & ★ S-RANK mastery!',
        onSelect: () => promptEnterDungeon(state.grid[victoryPos.row][victoryPos.col]),
      });
    }
    const scSnapWin = LandMake.getStoryProgressionSnapshot ? LandMake.getStoryProgressionSnapshot(state) : null;
    if (scSnapWin && scSnapWin.badgeCount > 0) {
      victoryChoices.unshift({
        label: `📖 Continue Main Story — Chapter ${scSnapWin.currentChapter.roman} (${scSnapWin.nextStep.label})`,
        sub: 'Watch new Story Cutscene, choose your Fate Path & claim permanent Chapter Blessings!',
        primary: true,
        onSelect: () => {
          switchScreen('home');
          openStoryChronicleModal('chapters');
        },
      });
    }

    if (gamepadUI) gamepadUI.suppressBriefly(420);
    showStoryModal({
      icon: quest ? quest.npcIcon : '🏆',
      portraitSrc: quest ? quest.npcPortrait : null,
      title: quest ? `★ QUEST COMPLETE: ${quest.title}!` : '★ LAND CLEARED!',
      speaker: quest ? `${quest.npcName} — ${quest.npcRole}` : activeCombat.encounter.title,
      body: quest
        ? `"${quest.outroLine}"`
        : 'The glade falls peaceful once more. Mochi does a celebratory backflip!',
      rewardsHtml: rewardHtml + victoryTelHtml,
      choices: victoryChoices,
      btnLabel: '',
      onCancel: () => {
        if (newArt) selectedArtifactId = newArt.id;
        switchScreen('overworld');
      },
    });
  }

  function handleCombatDefeat() {
    stopCombatLoop();
    if (gamepadUI) gamepadUI.suppressBriefly(420);
    if (activeEncounterArtifactId === 'guild_contract' && activeCombat) {
      LandMake.restAtHome(state);
      autoSave();
      renderTopStatus();
      renderHomeHub();
      showStoryModal({
        icon: '🛡',
        title: '🛡 Guild Hunt Retreat — Regroup at Home',
        speaker: 'Guild Master',
        body: 'The quarry proved fierce! Your Hero has been restored to full HP at the Home Treehouse — adjust your Risk Affixes or gear and take the contract again!',
        choices: [
          {
            label: '🛡 Return to Guild Hall',
            primary: true,
            onSelect: () => {
              switchScreen('home');
              openGuildHallModal('contracts');
            },
          },
          {
            label: '🏡 Return to Home Hub',
            primary: false,
            onSelect: () => switchScreen('home'),
          },
        ],
      });
      return;
    }

    if (activeEncounterArtifactId === 'mana_labyrinth' && activeCombat) {
      const failRes = LandMake.failLabyrinthRun(state);
      LandMake.restAtHome(state);
      autoSave();
      renderTopStatus();
      showStoryModal({
        icon: '🥀',
        title: `Mana Tree Labyrinth — Fell at Tier ${failRes.reachedTier || 1}`,
        speaker: 'Mana Tree Roots',
        body: 'The boughs gently carry you back to the Home Hearth, preserving half of your Astral Petals for permanent Mastery!',
        rewardsHtml: `<div class="artifact-reward">🌸 Salvaged: <b>+${failRes.bankedPetals} Astral Petals (50%)</b> · HP fully restored at Home.</div>`,
        choices: [
          {
            label: '🌸 Open Astral Mastery Tree',
            primary: true,
            onSelect: () => {
              switchScreen('home');
              openManaLabyrinthModal('mastery');
            },
          },
          {
            label: '🏡 Return to Home Hub',
            primary: false,
            onSelect: () => switchScreen('home'),
          },
        ],
        btnLabel: '',
      });
      return;
    }
    if (activeEncounterArtifactId === 'endless_mana_spire' && activeCombat) {
      const res = LandMake.recordEndlessProgress(state, activeCombat.endlessFloor, activeCombat.collectedLoot, activeCombat.defeatedCounts);
      if (HeroClasses && LandMake.recordClassBattleXp && activeCombat.endlessFloor > 1) {
        LandMake.recordClassBattleXp(state, Math.min(100, (activeCombat.endlessFloor - 1) * 15));
      }
      const dailySpireRes = activeCombat.dailySeedKey
        ? LandMake.recordDailySpireResult(state, activeCombat.endlessFloor, activeCombat.dailySeedKey)
        : null;
      if (LandMake.recordRunChronicle) {
        const spStats = activeCombat.stats || {};
        LandMake.recordRunChronicle(state, {
          mode: 'spire',
          title: dailySpireRes ? `Daily Spire (${dailySpireRes.dateKey})` : 'Endless Mana Spire',
          outcome: 'fallen',
          grade: res.reachedFloor >= 15 ? 'S' : res.reachedFloor >= 8 ? 'A' : 'B',
          durationSec: activeCombat.elapsed || activeCombat.time || 0,
          peakHit: spStats.peakHit || 0,
          maxCombo: activeCombat.maxCombo || 0,
          floor: res.reachedFloor || activeCombat.endlessFloor || 1,
          boonsCount: (activeCombat.spireBlessings || []).length,
        });
      }
      checkAchievements();
      LandMake.restAtHome(state);
      const msHtml = (res.newlyClaimedMilestones || []).length > 0
        ? `<div class="artifact-reward">🏆 <b>NEW SPIRE MILESTONE(S):</b> ${res.newlyClaimedMilestones.map((m) => m.label).join(' · ')}</div>`
        : '';
      const dailyHtml = dailySpireRes
        ? `<div class="artifact-reward">📅 <b>Daily Spire (${dailySpireRes.dateKey} · ${dailySpireRes.mutator.icon} ${dailySpireRes.mutator.name}):</b> ${dailySpireRes.isNewDailyBest ? `★ NEW DAILY PB F${dailySpireRes.bestFloor}!` : `Daily PB: F${dailySpireRes.bestFloor}`}</div>`
        : '';
      const ss = res.spireSummary || LandMake.summarizeEndlessSpire(state);
      showStoryModal({
        icon: dailySpireRes ? '📅' : '🗼',
        title: dailySpireRes
          ? `Daily Seeded Spire (${dailySpireRes.dateKey}) — Reached Floor ${res.reachedFloor}!`
          : `Endless Mana Spire — Reached Floor ${res.reachedFloor}!`,
        speaker: `${res.isNewRecord ? '★ NEW SPIRE RECORD!' : `Best Floor: F${state.endlessBestFloor}`} · Permanent Bonus: +${ss.bonusAtk} ATK / +${ss.bonusHp} HP`,
        body: 'You kept every coin, crystal, and Spirit Coin gathered during your climb!',
        rewardsHtml: `<div class="artifact-reward">Banked Spoils: <b>+${res.totalGold}g</b> · Boons Drafted: <b>${(activeCombat.spireBlessings || []).length}</b> · HP fully restored at Home.</div>${dailyHtml}${msHtml}`,
        btnLabel: 'Return to Home Hub',
        onConfirm: () => switchScreen('home'),
      });
      return;
    }
    LandMake.restAtHome(state);
    showStoryModal({
      icon: '🏡',
      title: 'Retreated to Home Treehouse',
      speaker: 'Mochi dragged you safely back to the hearth...',
      body: 'Rest up, temper your blade with collected materials, and venture back out whenever you are ready!',
      rewardsHtml: 'HP fully restored at Home.',
      btnLabel: 'Visit Home Hub',
      onConfirm: () => switchScreen('home'),
    });
  }

  document.getElementById('btn-retreat').onclick = () => {
    stopCombatLoop();
    if (activeEncounterArtifactId === 'endless_mana_spire' && activeCombat && activeCombat.endlessFloor > 1) {
      const res = LandMake.recordEndlessProgress(state, activeCombat.endlessFloor, activeCombat.collectedLoot, activeCombat.defeatedCounts);
      if (HeroClasses && LandMake.recordClassBattleXp) {
        LandMake.recordClassBattleXp(state, Math.min(100, (activeCombat.endlessFloor - 1) * 15));
      }
      if (activeCombat.dailySeedKey) {
        LandMake.recordDailySpireResult(state, activeCombat.endlessFloor, activeCombat.dailySeedKey);
      }
      checkAchievements();
      showToast(`🗼 Banked ${activeCombat.dailySeedKey ? 'Daily' : 'Endless'} Spire spoils from Floor ${res.reachedFloor} (+${res.totalGold}g)!`);
    }
    switchScreen('overworld');
  };

  el.btnCombatUnite.onclick = () => {
    if (!activeCombat) return;
    if (!activeCombat.triggerUniteArt()) {
      showToast('Stand near Pet/Golem/P2 (✦ Synchro) with 60%+ ST for Unite Art!');
    }
  };

  el.btnRingMenu.onclick = () => {
    if (activeCombat) activeCombat.toggleRingMenu();
  };

  el.btnCombatFruit.onclick = () => {
    if (!activeCombat) return;
    const res = activeCombat.useOrchardFruit();
    if (!res.ok) showToast(res.reason);
  };

  el.btnSnapshot.onclick = () => {
    try {
      const dataUrl = el.canvas.toDataURL('image/png');
      const a = document.createElement('a');
      a.href = dataUrl;
      a.download = `fadiel-chronicles-postcard.png`;
      a.click();
      audio.playCrystal();
      showToast('📸 Saved Storybook Postcard PNG!');
    } catch {
      showToast('📸 Snapshot requires serving over HTTP (browser file:// canvas policy).');
    }
  };

  el.btnTouchToggle.onclick = () => {
    el.touchPad.classList.toggle('hidden');
  };

  // Wire Mobile/Tablet Touch Arcade Pad
  function bindTouchHold(id, key) {
    const btn = document.getElementById(id);
    if (!btn) return;
    const on = (ev) => { ev.preventDefault(); touchState[key] = true; };
    const off = () => { touchState[key] = false; };
    btn.addEventListener('pointerdown', on);
    btn.addEventListener('pointerup', off);
    btn.addEventListener('pointerleave', off);
    btn.addEventListener('pointercancel', off);
  }
  bindTouchHold('tp-left', 'left');
  bindTouchHold('tp-right', 'right');
  bindTouchHold('tp-up', 'up');
  bindTouchHold('tp-down', 'down');
  bindTouchHold('tp-guard', 'guard');
  [['tp-light', 'light'], ['tp-heavy', 'heavy'], ['tp-dash', 'dash'], ['tp-inst', 'instrument'], ['tp-special', 'special'], ['tp-unite', 'unite']].forEach(([id, act]) => {
    const btn = document.getElementById(id);
    if (btn) btn.addEventListener('pointerdown', (ev) => { ev.preventDefault(); edgeActions[act] = true; });
  });
  if (typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(pointer: coarse)').matches) {
    el.touchPad.classList.remove('hidden');
  }

  // Milestone 4: Restore persisted Audio Mix on startup & run Asset Preloader with zero-breakage procedural fallbacks
  audio.loadAudioSettings();
  if (el.muteBtn) el.muteBtn.textContent = audio.muted ? '🔇 Audio: OFF' : '🔊 Audio: ON';

  if (window.LOM && window.LOM.Assets && typeof window.LOM.Assets.preload === 'function') {
    window.LOM.Assets.preload(Schemas.ASSET_MANIFEST, (prog) => {
      if (el.assetLoaderFill) el.assetLoaderFill.style.width = `${Math.max(12, prog.pct)}%`;
      if (el.assetLoaderLabel) el.assetLoaderLabel.textContent = `Painting storybook pages... (${prog.completed}/${prog.total})`;
    }).then((summary) => {
      if (el.assetLoaderFill) el.assetLoaderFill.style.width = '100%';
      if (el.assetLoaderLabel) {
        el.assetLoaderLabel.textContent =
          summary.loaded > 0
            ? `✨ Storybook ready (${summary.loaded} painted pages loaded · procedural synth active)`
            : '✨ Storybook ready (procedural watercolor & Web Audio mode)';
      }
      setTimeout(() => {
        if (el.assetLoaderWrap) el.assetLoaderWrap.style.opacity = '0.78';
      }, 400);
    }).catch(() => {
      if (el.assetLoaderFill) el.assetLoaderFill.style.width = '100%';
      if (el.assetLoaderLabel) el.assetLoaderLabel.textContent = '✨ Storybook ready!';
    });
  }

  // Wire Illustrated Storybook Title Screen Overlay (Continue shown ONLY when a valid save exists!)
  function findAnySavedStorybook() {
    try {
      return localStorage.getItem(SAVE_KEY) || LEGACY_SAVE_KEYS.map((k) => localStorage.getItem(k)).find(Boolean) || null;
    } catch {
      return null;
    }
  }
  function refreshTitleContinueButton() {
    const existingSaveRaw = findAnySavedStorybook();
    if (!existingSaveRaw) {
      el.btnTitleContinue.classList.add('hidden');
      el.btnTitleNew.classList.add('btn-primary');
      return;
    }
    const res = LandMake.deserializeGameState(existingSaveRaw);
    if (res.ok && res.state) {
      const landsCnt = Object.keys(res.state.placedArtifacts || {}).length;
      el.btnTitleContinue.textContent = `▶ Continue ${res.state.hero.name} (Lv.${res.state.hero.level || 1} · ${landsCnt}/${Object.keys(Schemas.ARTIFACTS).length} Lands)`;
      el.btnTitleContinue.classList.remove('hidden');
      el.btnTitleContinue.classList.add('btn-primary');
      el.btnTitleNew.classList.remove('btn-primary');
    } else {
      el.btnTitleContinue.classList.add('hidden');
      el.btnTitleNew.classList.add('btn-primary');
    }
  }
  refreshTitleContinueButton();

  el.btnTitleNew.onclick = () => {
    state = LandMake.createInitialGameState();
    LandMake.syncContinentArtifacts(state);
    selectedArtifactId = 'mailbox';
    syncBodyFeelClass();
    el.titleOverlay.classList.add('hidden');
    try {
      audio.unlock();
      audio.playArtifactPlace();
      audio.startBgm('overworld');
    } catch {}
    switchScreen('overworld');
    if (StoryChronicle && typeof playStoryCutscene === 'function') {
      playStoryCutscene('ch1_first_dawn', () => {
        showToast('🌿 Walk East from Home Village Square to reach Whispering Woods, or press [M] for the World Atlas!');
      });
    } else {
      showToast('🌿 Walk East from Home Village Square to reach Whispering Woods, or press [M] for the World Atlas!');
    }
  };
  el.btnTitleContinue.onclick = () => {
    const raw = findAnySavedStorybook();
    const res = raw ? LandMake.deserializeGameState(raw) : null;
    if (res && res.ok && res.state) {
      state = res.state;
      LandMake.syncContinentArtifacts(state);
      if (res.migrated) autoSave();
    }
    syncBodyFeelClass();
    el.titleOverlay.classList.add('hidden');
    try {
      audio.unlock();
      audio.playArtifactPlace();
    } catch {}
    switchScreen('overworld');
    showToast(res && res.migrated ? '📖 Continued & upgraded your Saved Storybook!' : '📖 Continued your Saved Storybook!');
  };

  function syncAudioButtonsAndSliders() {
    if (el.muteBtn) el.muteBtn.textContent = audio.muted ? '🔇 Audio: OFF' : '🔊 Audio: ON';
    if (el.btnPauseMute) el.btnPauseMute.textContent = audio.muted ? '🔇 Mute: ON' : '🔊 Mute: OFF';
    if (el.btnPauseSoundtrackMode && audio.getSoundtrackMode) {
      const m = audio.getSoundtrackMode();
      el.btnPauseSoundtrackMode.textContent = m === 'original' ? '🕹 OST: Original' : '🎼 OST: Rearranged';
    }
    if (el.btnPauseAmbience && audio.getAmbienceEnabled) {
      const on = audio.getAmbienceEnabled();
      el.btnPauseAmbience.textContent = on ? '🌊 Ambience: ON' : '🔇 Ambience: OFF';
    }
    if (el.btnPauseNoEncounters && audio.getNoEncounters) {
      const off = audio.getNoEncounters();
      el.btnPauseNoEncounters.textContent = off ? '🕊 Encounters: OFF' : '⚔ Encounters: ON';
      el.btnPauseNoEncounters.classList.toggle('btn-primary', off);
    }
    if (el.btnPauseDda && audio.getAdaptiveDifficulty) {
      const on = audio.getAdaptiveDifficulty();
      el.btnPauseDda.textContent = on ? '⚖ Adaptive: ON' : '⚖ Adaptive: OFF';
      el.btnPauseDda.classList.toggle('btn-primary', on);
      const dm = window.LOM && window.LOM.DifficultyManager && window.LOM.DifficultyManager.getShared();
      if (dm && typeof dm.setEnabled === 'function') dm.setEnabled(on);
    }
    if (el.sliderVolMaster) el.sliderVolMaster.value = String(audio.masterVolume);
    if (el.sliderVolMusic) el.sliderVolMusic.value = String(audio.musicVolume);
    if (el.sliderVolSfx) el.sliderVolSfx.value = String(audio.sfxVolume);
    if (el.lblVolMaster) el.lblVolMaster.textContent = `${Math.round(audio.masterVolume * 100)}%`;
    if (el.lblVolMusic) el.lblVolMusic.textContent = `${Math.round(audio.musicVolume * 100)}%`;
    if (el.lblVolSfx) el.lblVolSfx.textContent = `${Math.round(audio.sfxVolume * 100)}%`;
  }

  let resetConfirmArmed = false;
  let resetConfirmTimer = null;

  function renderPauseControlsRef(forcedDevice, forcedFamily) {
    if (!el.pauseControlsTitle || !el.pauseControlsList || !GamepadUI || !GamepadUI.getControlsReference) return;
    const device = forcedDevice || (gamepadUI && gamepadUI.lastInputDevice) || 'keyboard';
    const family = forcedFamily || (gamepadUI && gamepadUI.family) || 'xbox';
    const settings = gamepadUI ? gamepadUI.settings : null;
    const ref = GamepadUI.getControlsReference(device, family, settings);
    el.pauseControlsTitle.textContent = ref.title;
    el.pauseControlsList.innerHTML = ref.rows
      .map((r) => `<div class="ctrl-ref-row"><span>${r.action}</span><span class="ctrl-key">${r.prompt}</span></div>`)
      .join('');
  }

  function renderPauseSettings() {
    syncAudioButtonsAndSliders();
    const fs = (state && state.feelSettings) || { shakeIntensity: 'normal', reducedFlash: false };
    const shakeLabels = { off: 'Off', low: 'Low', normal: 'Normal' };
    if (el.btnPauseFeelShake) el.btnPauseFeelShake.textContent = `📳 Shake: ${shakeLabels[fs.shakeIntensity] || 'Normal'}`;
    if (el.btnPauseFeelFlash) el.btnPauseFeelFlash.textContent = fs.reducedFlash ? '✨ Flash: Reduced' : '✨ Flash: Standard';
    if (el.pauseSaveMeta) {
      const landsCnt = Object.keys(state.placedArtifacts || {}).length;
      el.pauseSaveMeta.textContent = `Schema v${Schemas.SAVE_SCHEMA_VERSION} · ${state.hero.name} Lv.${state.hero.level || 1} · ${landsCnt}/${Object.keys(Schemas.ARTIFACTS).length} Lands · ${state.gold}g Lucre · ${(state.completedQuests || []).length} Quests`;
    }
    renderPauseControlsRef();
  }

  function openPauseSettingsModal() {
    if (!el.pauseSettingsModal) return;
    resetConfirmArmed = false;
    if (el.btnPauseResetSave) el.btnPauseResetSave.textContent = '🗑 Reset Save';
    renderPauseSettings();
    el.pauseSettingsModal.classList.remove('hidden');
    audio.duckMusic(true);
    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  function closePauseSettingsModal() {
    if (!el.pauseSettingsModal || el.pauseSettingsModal.classList.contains('hidden')) return;
    el.pauseSettingsModal.classList.add('hidden');
    audio.duckMusic(false);
    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  if (el.btnPauseSettings) el.btnPauseSettings.onclick = () => openPauseSettingsModal();
  if (el.btnPauseResume) el.btnPauseResume.onclick = () => closePauseSettingsModal();
  if (el.sliderVolMaster) {
    el.sliderVolMaster.oninput = () => {
      audio.unlock();
      audio.setMasterVolume(Number(el.sliderVolMaster.value));
      syncAudioButtonsAndSliders();
    };
  }
  if (el.sliderVolMusic) {
    el.sliderVolMusic.oninput = () => {
      audio.unlock();
      audio.setMusicVolume(Number(el.sliderVolMusic.value));
      syncAudioButtonsAndSliders();
    };
  }
  if (el.sliderVolSfx) {
    el.sliderVolSfx.oninput = () => {
      audio.unlock();
      audio.setSfxVolume(Number(el.sliderVolSfx.value));
      syncAudioButtonsAndSliders();
      audio.playSwap();
    };
  }
  if (el.btnPauseMute) {
    el.btnPauseMute.onclick = () => {
      el.muteBtn.click();
      syncAudioButtonsAndSliders();
    };
  }
  if (el.btnPauseSoundtrackMode) {
    el.btnPauseSoundtrackMode.onclick = () => {
      const mode = audio.toggleSoundtrackMode();
      syncAudioButtonsAndSliders();
      showToast(mode === 'original' ? '🕹 Soundtrack: Original 1999 Retro Synth' : '🎼 Soundtrack: Rearranged Chamber Orchestra');
    };
  }
  if (el.btnPauseAmbience) {
    el.btnPauseAmbience.onclick = () => {
      const on = audio.toggleAmbience();
      syncAudioButtonsAndSliders();
      showToast(on ? '🌊 Biome Ambience ON (wind, surf, drips & chimes)' : '🔇 Biome Ambience muted.');
    };
  }
  if (el.btnPauseNoEncounters) {
    el.btnPauseNoEncounters.onclick = () => {
      const off = audio.toggleNoEncounters();
      if (activeCombat && typeof activeCombat.setNoEncounters === 'function') {
        activeCombat.setNoEncounters(off);
      }
      if (activeWorldSim) {
        activeWorldSim.noEncounters = off;
        if (off) activeWorldSim.enemies = [];
        else activeWorldSim.loadOverworldStage(activeWorldSim.worldStageId, null, activeWorldSim.player.x, activeWorldSim.player.z);
      }
      syncAudioButtonsAndSliders();
      showToast(off ? '🕊 No Encounters ON — Standard waves skipped (Bosses & Dojo stay active!)' : '⚔ Enemy Encounters restored to ON.');
    };
  }
  if (el.btnPauseDda) {
    el.btnPauseDda.onclick = () => {
      const on = audio.toggleAdaptiveDifficulty();
      if (activeCombat && typeof activeCombat.setAdaptiveDifficulty === 'function') {
        activeCombat.setAdaptiveDifficulty(on);
      }
      syncAudioButtonsAndSliders();
      showToast(on ? '⚖ Adaptive Difficulty (TTK DDA) ON — Scales cleanly between waves (Press F3 for live HUD)!' : '⚖ Adaptive Difficulty OFF — Standard fixed enemy stats restored.');
    };
  }

  // ==================== RING RING LAND PET EXPEDITION MINI-GAME ====================
  const RingRingLand = window.LOM && window.LOM.RingRingLand;
  let rlSelectedBoardId = 'meadow_trail';
  let rlSelectedBranchIdx = 0;
  let rlAnimNodeId = null;
  let rlAnimTimers = [];
  let rlLastBattle = null;

  function clearRlTimers() {
    for (const tid of rlAnimTimers) clearTimeout(tid);
    rlAnimTimers = [];
  }

  function _renderRlSummaryCard(run) {
    if (!el.ringLandSummaryCard) return;
    if (!run || run.status !== 'victory') {
      el.ringLandSummaryCard.classList.add('hidden');
      return;
    }
    const r = run.rewards || {};
    const statParts = [];
    if (r.statBoosts) {
      if (r.statBoosts.atk) statParts.push(`+${r.statBoosts.atk} ATK`);
      if (r.statBoosts.def) statParts.push(`+${r.statBoosts.def} DEF`);
      if (r.statBoosts.spd) statParts.push(`+${r.statBoosts.spd} SPD`);
    }
    const mats = Object.entries(r.forgeMaterials || {}).map(([k, v]) => `${k}×${v}`).join(', ');
    const seeds = Object.entries(r.seeds || {}).map(([k, v]) => `${k}×${v}`).join(', ');
    const unlocked = (run.newlyUnlockedBoards || []).map((b) => `${b.icon} ${b.name}`).join(', ');
    el.ringLandSummaryCard.classList.remove('hidden');
    el.ringLandSummaryCard.innerHTML =
      `<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;flex-wrap:wrap;gap:6px;">` +
      `<b>🏆 ${run.boardName} — EXPEDITION COMPLETE!</b>` +
      `<span><b>+${r.gold || 0}g</b> · <b>+${r.spiritCoins || 0} Spirit Coin(s)</b> · ${r.battlesWon || 0} Win(s)</span>` +
      `</div>` +
      `<div style="font-size:0.76rem;line-height:1.45;">` +
      `Pet XP: <b>+${r.petXp || 0}</b>` +
      (r.bondGain ? ` · Bond: <b>+♥${r.bondGain}</b>` : '') +
      (statParts.length ? ` · Stats: <b>${statParts.join(', ')}</b>` : '') +
      (mats ? ` · Materials: <b>${mats}</b>` : '') +
      (seeds ? ` · Seeds: <b>${seeds}</b>` : '') +
      (r.relicUnlocked ? ` · <b>👑 Relic Unlocked: ${r.relicUnlocked}!</b>` : '') +
      (unlocked ? `<br><b style="color:#2d7a42;">🔓 New Board Unlocked: ${unlocked}!</b>` : '') +
      `</div>`;
  }

  function _renderRlBattleCard(battle, petMeta, stepText) {
    if (!el.ringLandBattleCard) return;
    if (!battle) {
      el.ringLandBattleCard.classList.add('hidden');
      return;
    }
    const pPct = Math.max(0, Math.min(100, Math.round((battle.curPetHp / Math.max(1, battle.maxPetHp)) * 100)));
    const fPct = Math.max(0, Math.min(100, Math.round((battle.curFoeHp / Math.max(1, battle.startFoeHp)) * 100)));
    el.ringLandBattleCard.classList.remove('hidden');
    el.ringLandBattleCard.innerHTML =
      `<div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:4px;">` +
      `<div style="flex:1;"><b>${petMeta.icon} ${petMeta.name}</b> <small>${battle.curPetHp}/${battle.maxPetHp} HP</small>` +
      `<div style="height:7px;border-radius:4px;background:#e8d3c8;overflow:hidden;border:1px solid #b88a78;"><div style="height:100%;width:${pPct}%;background:#52b788;transition:width 0.2s;"></div></div></div>` +
      `<span style="font-weight:bold;color:#8a2717;">VS</span>` +
      `<div style="flex:1;text-align:right;"><small>${battle.curFoeHp}/${battle.startFoeHp} HP</small> <b>${battle.foe.icon} ${battle.foe.name}</b>` +
      `<div style="height:7px;border-radius:4px;background:#e8d3c8;overflow:hidden;border:1px solid #b88a78;"><div style="height:100%;width:${fPct}%;background:#d94848;transition:width 0.2s;margin-left:auto;"></div></div></div>` +
      `</div>` +
      `<div style="text-align:center;font-weight:bold;color:#5c2c24;">${stepText}</div>`;
  }

  function _playBattleReplay(outcome, petMeta, onDone) {
    if (!outcome || !Array.isArray(outcome.timeline) || outcome.timeline.length === 0) {
      if (onDone) onDone();
      return;
    }
    const view = {
      foe: outcome.foe,
      startFoeHp: outcome.startFoeHp,
      maxPetHp: outcome.maxPetHp,
      curPetHp: outcome.startPetHp,
      curFoeHp: outcome.startFoeHp,
    };
    rlLastBattle = view;
    _renderRlBattleCard(view, petMeta, `⚔ ${petMeta.icon} engages ${outcome.foe.icon} ${outcome.foe.name}!`);
    outcome.timeline.forEach((ev, idx) => {
      const tid = setTimeout(() => {
        view.curPetHp = ev.petHp;
        view.curFoeHp = ev.foeHp;
        const msg = ev.actor === 'pet'
          ? `Round ${ev.round}: ${petMeta.icon} hits for ${ev.dmg}${ev.crit ? ' ★ CRIT!' : '!'}`
          : `Round ${ev.round}: ${outcome.foe.icon} strikes for ${ev.dmg}!`;
        _renderRlBattleCard(view, petMeta, msg);
        if (audio && audio.playHit) audio.playHit(Boolean(ev.crit));
      }, 240 * (idx + 1));
      rlAnimTimers.push(tid);
    });
    const endTid = setTimeout(() => {
      _renderRlBattleCard(
        view,
        petMeta,
        outcome.won ? `🏆 VICTORY vs ${outcome.foe.name}!` : `💫 Tactical Breather vs ${outcome.foe.name}`
      );
      if (onDone) onDone();
    }, 240 * (outcome.timeline.length + 1) + 120);
    rlAnimTimers.push(endTid);
  }

  function renderRingLandModal() {
    if (!RingRingLand || !el.ringLandModal) return;
    RingRingLand.ensureRingLandState(state);
    const rl = state.ringRingLand;
    const boards = RingRingLand.getUnlockedBoards(state);
    if (!boards.some((b) => b.id === rlSelectedBoardId && b.unlocked)) {
      rlSelectedBoardId = boards[0].id;
    }
    const activeRun = rl.activeRun && rl.activeRun.status === 'active' ? rl.activeRun : null;
    const viewBoard = RingRingLand.getBoard(activeRun ? activeRun.boardId : rlSelectedBoardId);
    const petBonus = RingRingLand.getPetBonusStats(state, (activeRun && activeRun.petSpecies) || state.corral.activeSpecies);

    if (el.ringLandStats) {
      const affinity = (activeRun && activeRun.traitAffinity) || (RingRingLand.getPetTraitAffinity ? RingRingLand.getPetTraitAffinity(state) : null);
      const affStr = affinity ? ` · ${affinity.label} (${affinity.desc})` : '';
      el.ringLandStats.textContent =
        `Clears: ${rl.totalClears} · Battles Won: ${rl.battlesWon} · Active Pet Bonus: +${petBonus.atk} ATK / +${petBonus.def} DEF / +${petBonus.spd} SPD · Bond ♥${state.corral.petBond || 1}${affStr}`;
    }
    if (el.ringLandBoards) {
      el.ringLandBoards.innerHTML = boards.map((b) => {
        const isSel = b.id === (activeRun ? activeRun.boardId : rlSelectedBoardId);
        return `<button class="btn ${isSel ? 'btn-primary' : ''}" data-rl-board="${b.id}" ${b.unlocked && !activeRun ? '' : 'disabled'} title="${b.unlocked ? b.name : b.unlockHint}" style="font-size:0.78rem;padding:4px 10px;">${b.icon} ${b.name}${b.unlocked ? '' : ' 🔒'}</button>`;
      }).join('');
      el.ringLandBoards.querySelectorAll('button').forEach((btn) => {
        btn.onclick = () => {
          rlSelectedBoardId = btn.dataset.rlBoard;
          audio.playSwap();
          renderRingLandModal();
        };
      });
    }
    if (el.ringLandPetSelect) {
      const owned = (state.corral && state.corral.unlockedSpecies) || ['rabite'];
      el.ringLandPetSelect.innerHTML = owned.map((spId) => {
        const meta = (Schemas.PET_SPECIES && Schemas.PET_SPECIES[spId]) || { name: spId, icon: '🐾' };
        const sel = spId === ((activeRun && activeRun.petSpecies) || state.corral.activeSpecies) ? 'selected' : '';
        return `<option value="${spId}" ${sel}>${meta.icon} ${meta.name}</option>`;
      }).join('');
      el.ringLandPetSelect.disabled = Boolean(activeRun);
    }
    if (el.btnRingLandStart) el.btnRingLandStart.disabled = Boolean(activeRun);
    if (el.btnRingLandQuick) el.btnRingLandQuick.disabled = Boolean(activeRun);
    if (el.btnRingLandRetreat) el.btnRingLandRetreat.classList.toggle('hidden', !activeRun);
    _renderRlSummaryCard(rl.activeRun);

    // Draw SVG branching board map with actual pet token icon
    if (el.ringLandSvg) {
      const edges = [];
      for (const n of viewBoard.nodes) {
        const x1 = n.x * 6;
        const y1 = n.y * 1.65;
        for (const nid of n.next || []) {
          const target = viewBoard.nodes.find((t) => t.id === nid);
          if (!target) continue;
          const x2 = target.x * 6;
          const y2 = target.y * 1.65;
          edges.push(`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${viewBoard.palette.border}" stroke-width="3" stroke-dasharray="6,4" opacity="0.72" />`);
        }
      }
      const curNodeId = rlAnimNodeId !== null ? rlAnimNodeId : (activeRun ? activeRun.nodeId : (rl.activeRun ? rl.activeRun.nodeId : 0));
      const visited = new Set((activeRun ? activeRun.visitedNodes : (rl.activeRun && rl.activeRun.visitedNodes)) || [0]);
      const petId = (activeRun && activeRun.petSpecies) || (rl.activeRun && rl.activeRun.petSpecies) || state.corral.activeSpecies || 'rabite';
      const petMeta = (Schemas.PET_SPECIES && Schemas.PET_SPECIES[petId]) || { name: petId, icon: '🐾' };
      const nodesSvg = viewBoard.nodes.map((n) => {
        const cx = n.x * 6;
        const cy = n.y * 1.65;
        const isHere = n.id === curNodeId;
        const isVis = visited.has(n.id);
        const fill = isHere ? '#ffe066' : isVis ? '#c9e8b8' : '#fffdf6';
        const stroke = isHere ? '#b85d19' : viewBoard.palette.accent;
        return `<g>
          <circle cx="${cx}" cy="${cy}" r="${isHere ? 18 : 14}" fill="${fill}" stroke="${stroke}" stroke-width="${isHere ? 3.5 : 2}" />
          <text x="${cx}" y="${cy + 5}" text-anchor="middle" font-size="13">${n.icon}</text>
          <text x="${cx}" y="${cy + 29}" text-anchor="middle" font-size="9" fill="#463222" font-weight="bold">${n.label}</text>
        </g>`;
      }).join('');
      const tokenNode = viewBoard.nodes.find((n) => n.id === curNodeId) || viewBoard.nodes[0];
      const tokenSvg = tokenNode
        ? `<g class="${rlAnimNodeId !== null ? 'rl-hopping' : ''}">
             <circle cx="${tokenNode.x * 6}" cy="${tokenNode.y * 1.65 - 24}" r="11" fill="#fffdf6" stroke="#b85d19" stroke-width="2" />
             <text x="${tokenNode.x * 6}" y="${tokenNode.y * 1.65 - 20}" text-anchor="middle" font-size="13">${petMeta.icon}</text>
           </g>`
        : '';
      el.ringLandSvg.innerHTML = edges.join('') + nodesSvg + tokenSvg;
      const mapWrap = el.ringLandSvg.parentElement;
      if (mapWrap) {
        mapWrap.style.background = viewBoard.palette.bg;
        mapWrap.style.borderColor = viewBoard.palette.border;
      }
    }

    // Branch selector when standing at a fork
    if (el.ringLandBranchBar) {
      const branches = activeRun ? RingRingLand.getNextBranchOptions(viewBoard, activeRun.nodeId) : [];
      if (branches.length > 1) {
        rlSelectedBranchIdx = Math.min(rlSelectedBranchIdx, branches.length - 1);
        el.ringLandBranchBar.style.display = 'flex';
        el.ringLandBranchBar.innerHTML =
          '<span style="font-size:0.78rem;font-weight:bold;">🔀 Choose Path:</span>' +
          branches.map((bn, idx) =>
            `<button class="btn ${idx === rlSelectedBranchIdx ? 'btn-primary' : ''}" data-rl-branch="${idx}" style="font-size:0.78rem;padding:3px 10px;">${bn.icon} ${bn.label}</button>`
          ).join('');
        el.ringLandBranchBar.querySelectorAll('button').forEach((btn) => {
          btn.onclick = () => {
            rlSelectedBranchIdx = Number(btn.dataset.rlBranch) || 0;
            audio.playSwap();
            renderRingLandModal();
          };
        });
      } else {
        el.ringLandBranchBar.style.display = 'none';
      }
    }

    // 3 Movement Cards
    if (el.ringLandCards) {
      if (activeRun && activeRun.cards.length > 0) {
        const animLocked = rlAnimNodeId !== null;
        el.ringLandCards.innerHTML = activeRun.cards.map((c, idx) =>
          `<button class="btn btn-primary rl-card-pop" data-rl-card="${idx}" ${animLocked ? 'disabled' : ''} style="flex:1;min-width:140px;padding:8px 10px;text-align:center;">
            <b>${c.icon} ${c.label}</b><br>
            <span style="font-size:0.76rem;">+${c.steps} step${c.steps > 1 ? 's' : ''} · ${c.bonus}</span>
          </button>`
        ).join('');
        el.ringLandCards.querySelectorAll('button').forEach((btn) => {
          btn.onclick = () => {
            clearRlTimers();
            const cIdx = Number(btn.dataset.rlCard) || 0;
            const res = RingRingLand.advanceTurn(state, cIdx, rlSelectedBranchIdx);
            rlSelectedBranchIdx = 0;
            if (!res.ok) return;
            const petMeta = (Schemas.PET_SPECIES && Schemas.PET_SPECIES[res.run.petSpecies]) || { name: res.run.petSpecies, icon: '🐾' };
            const hops = Array.isArray(res.pathSteps) && res.pathSteps.length > 1 ? res.pathSteps.slice(1) : [res.run.nodeId];
            audio.playCard();
            const finishTurn = () => {
              rlAnimNodeId = null;
              if (res.run.status === 'victory') {
                audio.playVictory();
                if (DailyChallenges) LandMake.recordDailyProgress(state, 'ring_land', 1);
                showToast(`🔔 Cleared ${res.board.name}! +${res.run.rewards.gold}g & rare drops!`);
              }
              autoSave();
              renderTopStatus();
              if (screen === 'home') renderHomeHub();
              renderRingLandModal();
            };
            // Animate pet hopping node-by-node with rising chime!
            hops.forEach((nid, hIdx) => {
              const tid = setTimeout(() => {
                rlAnimNodeId = nid;
                if (audio.playCrystal) audio.playCrystal(hIdx);
                renderRingLandModal();
              }, 170 * hIdx);
              rlAnimTimers.push(tid);
            });
            const afterHopTid = setTimeout(() => {
              const battleEv = (res.events || []).find((ev) => ev.result && ev.result.outcome && ev.result.outcome.timeline);
              if (battleEv) {
                _playBattleReplay(battleEv.result.outcome, petMeta, finishTurn);
              } else {
                finishTurn();
              }
            }, 170 * hops.length + 60);
            rlAnimTimers.push(afterHopTid);
          };
        });
      } else {
        el.ringLandCards.innerHTML = '<div class="muted" style="font-size:0.8rem;">Click <b>▶ Start Expedition</b> to draw 3 movement cards, or <b>⚡ Quick Resolve</b> to complete an instant run!</div>';
      }
    }

    // Expedition Log
    if (el.ringLandLog) {
      const logLines = (rl.activeRun && rl.activeRun.log) || ['Send your Monster Corral pet along branching paths to battle, train, and hunt rare Treasures!'];
      el.ringLandLog.innerHTML = logLines.slice(-8).map((line) => `<div>• ${line}</div>`).join('');
      el.ringLandLog.scrollTop = el.ringLandLog.scrollHeight;
    }
  }

  function openRingLandModal() {
    if (!el.ringLandModal || !RingRingLand) return;
    if (el.pauseSettingsModal && !el.pauseSettingsModal.classList.contains('hidden')) {
      el.pauseSettingsModal.classList.add('hidden');
    }
    rlSelectedBranchIdx = 0;
    renderRingLandModal();
    el.ringLandModal.classList.remove('hidden');
    audio.duckMusic(true);
    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  function closeRingLandModal() {
    clearRlTimers();
    rlAnimNodeId = null;
    if (!el.ringLandModal || el.ringLandModal.classList.contains('hidden')) return;
    el.ringLandModal.classList.add('hidden');
    audio.duckMusic(false);
    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  if (el.btnRingLandRetreat) {
    el.btnRingLandRetreat.onclick = () => {
      if (!RingRingLand) return;
      clearRlTimers();
      rlAnimNodeId = null;
      rlLastBattle = null;
      if (el.ringLandBattleCard) el.ringLandBattleCard.classList.add('hidden');
      const res = RingRingLand.retreatExpedition(state);
      if (res.ok) {
        audio.playSwap();
        showToast('🏳 Returned safely with all gathered rewards.');
        autoSave();
        renderRingLandModal();
      }
    };
  }

  if (el.btnOpenRingLand) el.btnOpenRingLand.onclick = () => openRingLandModal();
  if (el.btnPauseRingLand) el.btnPauseRingLand.onclick = () => openRingLandModal();
  if (el.btnRingLandClose) el.btnRingLandClose.onclick = () => closeRingLandModal();

  // ==================== INTERACTIVE STORY ARC & QUEST FLOWCHART ====================
  const QuestFlowchart = window.LOM && window.LOM.QuestFlowchart;
  let qfFilter = 'all';

  function renderQuestFlowchart() {
    if (!QuestFlowchart || !el.questFlowchartModal) return;
    const data = QuestFlowchart.buildQuestFlowchart(state, Schemas, window.LOM && window.LOM.StoryArcs);
    const t = data.totals;
    if (el.qfSummary) {
      el.qfSummary.textContent =
        `Arcs: ${t.completedArcs}/${t.totalArcs} · Quests: ${t.completedQuests}/${t.totalQuests} (${t.activeQuests} active, ${t.readyQuests} ready now) · Secrets: ${t.unlockedSecrets}/${t.totalSecrets}`;
    }
    if (el.qfFilters) {
      const tabs = [
        ['all', `All (${t.totalArcs})`],
        ['ready', `⚡ Ready Now (${t.readyQuests})`],
        ['active', `Active (${t.activeQuests})`],
        ['secrets', `✨ Secrets (${t.unlockedSecrets}/${t.totalSecrets})`],
        ['complete', `✅ Complete (${t.completedArcs})`],
      ];
      el.qfFilters.innerHTML = tabs.map(([id, lbl]) =>
        `<button class="btn ${qfFilter === id ? 'btn-primary' : ''}" data-qf-filter="${id}" style="padding:3px 9px;font-size:0.75rem;">${lbl}</button>`
      ).join('');
      el.qfFilters.querySelectorAll('button').forEach((btn) => {
        btn.onclick = () => {
          qfFilter = btn.dataset.qfFilter || 'all';
          audio.playSwap();
          renderQuestFlowchart();
        };
      });
    }
    if (!el.qfBody) return;
    if (qfFilter === 'secrets') {
      el.qfBody.innerHTML = data.secrets.map((sec) => {
        const reqChips = sec.requirements.map((r) =>
          `<span style="display:inline-block;padding:1px 6px;border-radius:6px;font-size:0.7rem;border:1px solid ${r.met ? '#3a8f49' : '#cfae70'};background:${r.met ? '#e6f6e4' : '#fff8e6'};margin-right:4px;">${r.met ? '✓' : '○'} ${r.label}</span>`
        ).join('');
        return `<div style="padding:8px 10px;border-radius:9px;border:1.5px solid ${sec.unlocked ? '#4d9b58' : '#d5bd8a'};background:${sec.unlocked ? '#eef9ec' : '#fffdf6'};">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;">
            <b>${sec.icon} ${sec.title}</b>
            <span style="font-size:0.72rem;font-weight:bold;color:${sec.unlocked ? '#2d7a42' : '#8a6b38'};">${sec.unlocked ? '★ UNLOCKED' : '🔒 LOCKED'}</span>
          </div>
          <div class="muted" style="font-size:0.74rem;margin:3px 0;">${sec.desc}</div>
          <div>${reqChips}</div>
        </div>`;
      }).join('');
      return;
    }

    const filteredArcs = QuestFlowchart.filterFlowchartArcs(data.arcs, qfFilter);
    if (filteredArcs.length === 0) {
      el.qfBody.innerHTML = '<div class="muted" style="padding:12px;text-align:center;">No Story Arcs match this filter yet. Place more Artifacts or switch filter tabs!</div>';
      return;
    }
    el.qfBody.innerHTML = filteredArcs.map((arc) => {
      const epRows = arc.episodes.map((ep, idx) => {
        const statusCol = ep.status === 'complete' ? '#2d7a42' : ep.status === 'active' ? '#b85d19' : '#6e5a47';
        const badge = ep.status === 'complete' ? '✅ Clear' : ep.status === 'active' ? '⚡ Active' : '◇ Dormant';
        const reqChips = ep.requiredArtifacts.map((ra) => {
          const style = ra.placed
            ? 'border:1px solid #3a8f49;background:#e6f6e4;color:#255c2f;'
            : ra.inInventory
              ? 'border:1px solid #d9822b;background:#fff3e0;color:#8a4b0f;'
              : 'border:1px solid #d0c3ad;background:#f4efe4;color:#7a6a58;';
          return `<span style="display:inline-block;padding:1px 6px;border-radius:6px;font-size:0.68rem;${style}">${ra.placed ? '✓' : ra.inInventory ? '🎒' : '🔒'} ${ra.icon} ${ra.name}</span>`;
        }).join(' ');
        const actionBtn = ep.canJumpNow
          ? `<button class="btn btn-primary" data-qf-jump="${ep.targetArtifactId}" style="padding:2px 8px;font-size:0.7rem;">▶ Enter Land</button>`
          : ep.missingInSatchel
            ? `<button class="btn" data-qf-select="${ep.missingInSatchel.id}" style="padding:2px 8px;font-size:0.7rem;">🎒 Place ${ep.missingInSatchel.name}</button>`
            : '';
        return `<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:5px 8px;border-radius:7px;background:#fffdf6;border:1px solid #e3d5b7;flex-wrap:wrap;">
          <div style="flex:1;min-width:210px;">
            <span style="font-size:0.76rem;font-weight:bold;color:${statusCol};">${idx > 0 ? '→ ' : ''}${ep.npcIcon} ${ep.title}</span>
            <span style="font-size:0.68rem;color:${statusCol};margin-left:5px;">[${badge}]</span>
            <div style="margin-top:3px;display:flex;gap:4px;flex-wrap:wrap;">${reqChips}</div>
          </div>
          ${actionBtn}
        </div>`;
      }).join('');
      return `<div style="padding:8px 10px;border-radius:10px;border:1.5px solid ${arc.complete ? '#4d9b58' : '#cfae70'};background:${arc.complete ? '#f1faf0' : '#faf3e1'};">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:5px;gap:8px;flex-wrap:wrap;">
          <b style="font-size:0.86rem;">${arc.icon} ${arc.title}</b>
          <span style="font-size:0.74rem;font-weight:bold;">${arc.doneCount}/${arc.totalCount} (${arc.pct}%)${arc.complete ? ' ★' : ''}</span>
        </div>
        <div style="height:6px;border-radius:4px;background:#e4d5b4;margin-bottom:6px;overflow:hidden;">
          <div style="height:100%;width:${arc.pct}%;background:linear-gradient(90deg,#62a85f,#e0b64e);"></div>
        </div>
        <div style="display:flex;flex-direction:column;gap:4px;">${epRows}</div>
      </div>`;
    }).join('');

    el.qfBody.querySelectorAll('[data-qf-jump]').forEach((btn) => {
      btn.onclick = () => {
        const artId = btn.dataset.qfJump;
        const pos = state.placedArtifacts && state.placedArtifacts[artId];
        closeQuestFlowchartModal();
        if (pos && state.grid[pos.row] && state.grid[pos.row][pos.col]) {
          startDungeonCombat(state.grid[pos.row][pos.col]);
        }
      };
    });
    el.qfBody.querySelectorAll('[data-qf-select]').forEach((btn) => {
      btn.onclick = () => {
        selectedArtifactId = btn.dataset.qfSelect;
        closeQuestFlowchartModal();
        switchScreen('overworld');
        showToast(`🎒 Selected ${Schemas.ARTIFACTS[selectedArtifactId].name} — pick a glowing tile to place it!`);
      };
    });
  }

  function launchDailySpire() {
    if (!DailyChallenges) return;
    const dSum = LandMake.summarizeDailyChallenges(state);
    closeDailyBoardModal();
    closeAllOverlayModalsForCombat();
    audio.playColiseumStart();
    activeEncounterArtifactId = 'endless_mana_spire';
    activeCombat = new Combat25D({
      encounterId: 'endless_mana_spire',
      dailySeedKey: dSum.dateKey,
      dailySpireBest: dSum.todaySpireBest,
      tileModifiers: { enemyHpMult: 1.0, enemyAtkMult: 1.0, lootBonusPct: 40, totalMana: 6, dominantElement: 'light' },
      heroStats: LandMake.getEffectiveHeroStats(state),
      hero: state.hero,
      corral: state.corral,
      golem: state.golem,
      storyGuest: LandMake.getStoryGuestProfile(state),
      orchard: state.orchard,
      alchemySatchel: state.alchemySatchel,
      spellGrimoire: state.spellGrimoire,
      bossSouls: state.bossSouls,
      bondParlor: state.bondParlor,
      geoAcademy: state.geoAcademy,
      niccoloBazaar: state.niccoloBazaar,
      spiritCoins: state.spiritCoins || 0,
      coopEnabled: state.coopEnabled,
      feelSettings: state.feelSettings,
      onRumble: (d, s, w) => gamepadUI && gamepadUI.rumble(d, s, w),
      onSpireDraftReady: (draft) => openSpireBlessingDraftModal(draft),
      audio,
    });
    if (!renderer) renderer = new WatercolorRenderer(el.canvas);
    keysDown.clear();
    switchScreen('combat');
  }

  function renderDailyBoardModal() {
    if (!DailyChallenges || !el.dailyBoardModal) return;
    const d = LandMake.summarizeDailyChallenges(state);
    if (el.dailyBoardSummary) {
      el.dailyBoardSummary.textContent = `${d.dateKey} · ${d.claimedCount}/3 Claimed · 🔥 ${d.streak}-Day Streak (Best: ${d.bestStreak}d) · Rerolls Left: ${d.rerollsLeft}`;
    }
    if (el.dailySpireCard) {
      const m = d.mutator;
      el.dailySpireCard.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
          <div>
            <div style="font-size:0.75rem;letter-spacing:0.06em;text-transform:uppercase;color:#d6c5ff;">📅 Today's Seeded Mana Spire (${d.dateKey})</div>
            <div style="font-size:1.05rem;font-weight:bold;margin:2px 0;">${m.icon} ${m.name}</div>
            <div style="font-size:0.8rem;color:#e5ddf8;">${m.desc}</div>
            <div style="font-size:0.76rem;color:#ffd166;margin-top:3px;">Today's Best: <b>${d.todaySpireBest > 0 ? `Floor ${d.todaySpireBest}` : 'Not yet attempted'}</b> · Unlimited retries · Deterministic Boss &amp; Blessing seed</div>
          </div>
          <button id="btn-launch-daily-spire" class="btn btn-primary" style="flex-shrink:0;">🗼 Launch Daily Spire</button>
        </div>
      `;
      const launchBtn = document.getElementById('btn-launch-daily-spire');
      if (launchBtn) launchBtn.onclick = () => launchDailySpire();
    }
    if (el.dailyContractsList) {
      el.dailyContractsList.innerHTML = d.contracts.map((c) => {
        const done = (c.progress || 0) >= c.target;
        const pct = Math.min(100, Math.round(((c.progress || 0) / Math.max(1, c.target)) * 100));
        const actionHtml = c.claimed
          ? `<span style="font-size:0.78rem;font-weight:bold;color:#2f855a;">✓ Claimed</span>`
          : done
            ? `<button class="btn btn-primary" data-daily-claim="${c.id}" style="padding:4px 10px;font-size:0.78rem;">Claim (+${c.rewardGold}g, +${c.rewardSpiritCoins}✨)</button>`
            : d.rerollsLeft > 0
              ? `<button class="btn" data-daily-reroll="${c.id}" style="padding:4px 9px;font-size:0.74rem;">🔄 Reroll</button>`
              : `<span class="muted" style="font-size:0.76rem;">${c.progress}/${c.target}</span>`;
        return `
          <div style="padding:8px 10px;border-radius:9px;border:1.5px solid ${c.claimed ? '#9ac4a3' : done ? 'var(--gold)' : '#d9c59d'};background:${c.claimed ? '#f2fbf4' : '#fffdf7'};display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
            <div style="flex:1;min-width:200px;">
              <div style="font-weight:bold;font-size:0.88rem;">${c.icon} ${c.title} <span class="muted" style="font-weight:normal;font-size:0.76rem;">(+${c.rewardGold}g · +${c.rewardSpiritCoins}✨)</span></div>
              <div style="font-size:0.78rem;color:#5c4a38;">${c.desc}</div>
              <div style="height:6px;border-radius:4px;background:#eadbc0;margin-top:5px;overflow:hidden;">
                <div style="height:100%;width:${pct}%;background:${c.claimed ? '#38a169' : done ? '#d99a26' : '#7b61b8'};"></div>
              </div>
            </div>
            <div style="flex-shrink:0;">${actionHtml}</div>
          </div>
        `;
      }).join('');
      el.dailyContractsList.querySelectorAll('[data-daily-claim]').forEach((btn) => {
        btn.onclick = () => {
          const res = LandMake.claimDailyContract(state, btn.dataset.dailyClaim);
          if (res.ok) {
            audio.playTrophy();
            autoSave();
            renderHomeHub();
            renderDailyBoardModal();
            showToast(`📅 Claimed +${res.rewardGold}g & +${res.rewardSpiritCoins} Spirit Coin!`);
          }
        };
      });
      el.dailyContractsList.querySelectorAll('[data-daily-reroll]').forEach((btn) => {
        btn.onclick = () => {
          const res = LandMake.rerollDailyContract(state, btn.dataset.dailyReroll);
          if (res.ok) {
            audio.playSwap();
            autoSave();
            renderDailyBoardModal();
            showToast(`🔄 Rerolled daily contract → ${res.contract.title}`);
          }
        };
      });
    }
    if (el.dailyChestBar) {
      const streakCoins = DailyChallenges.DAILY_CHEST_BASE.spiritCoins + (d.streak >= 3 ? DailyChallenges.DAILY_CHEST_BASE.streak3BonusCoins : 0);
      const msList = d.milestones.map((m) => {
        const got = d.claimedStreakMilestones.includes(m.days);
        return `<span style="margin-right:8px;font-size:0.74rem;color:${got ? '#2f855a' : '#7c6244'};">${got ? '✓' : '○'} ${m.days}d: ${m.title}</span>`;
      }).join('');
      const btnHtml = d.chestClaimed
        ? `<span style="font-weight:bold;color:#2f855a;font-size:0.82rem;">✓ Daily Chest Claimed Today!</span>`
        : d.chestReady
          ? `<button id="btn-claim-daily-chest" class="btn btn-primary">🎁 Claim Daily Chest (+${DailyChallenges.DAILY_CHEST_BASE.gold}g, +${streakCoins}✨)</button>`
          : `<span class="muted" style="font-size:0.78rem;">Claim all 3 daily bounties to unlock (+${DailyChallenges.DAILY_CHEST_BASE.gold}g &amp; +${streakCoins}✨)</span>`;
      el.dailyChestBar.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
          <div>
            <div style="font-weight:bold;font-size:0.88rem;">🎁 Full-Clear Daily Chest &amp; Streak Milestones (🔥 ${d.streak}d)</div>
            <div>${msList}</div>
          </div>
          <div>${btnHtml}</div>
        </div>
      `;
      const chestBtn = document.getElementById('btn-claim-daily-chest');
      if (chestBtn) {
        chestBtn.onclick = () => {
          const res = LandMake.claimDailyFullClearChest(state);
          if (res.ok) {
            audio.playTrophy();
            autoSave();
            renderHomeHub();
            renderDailyBoardModal();
            const msNote = res.unlockedMilestones.length ? ` + ${res.unlockedMilestones.map((m) => m.title).join(', ')}!` : '';
            showToast(`🎁 Daily Chest Claimed! +${res.chestGold}g & +${res.chestCoins}✨ (🔥 ${res.streak}-Day Streak${msNote})`);
          }
        };
      }
    }
    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  function openDailyBoardModal() {
    if (!el.dailyBoardModal || !DailyChallenges) return;
    closeAllOverlayModalsForCombat(el.dailyBoardModal);
    renderDailyBoardModal();
    el.dailyBoardModal.classList.remove('hidden');
    audio.duckMusic(true);
    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  function closeDailyBoardModal() {
    if (!el.dailyBoardModal || el.dailyBoardModal.classList.contains('hidden')) return;
    el.dailyBoardModal.classList.add('hidden');
    audio.duckMusic(false);
    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  if (el.btnDailyBoard) el.btnDailyBoard.onclick = () => openDailyBoardModal();
  if (el.btnDailyClose) el.btnDailyClose.onclick = () => closeDailyBoardModal();

  // ==================== LIVING 6x6 WORLD EVENTS MODAL & LAUNCHERS ====================

  function launchRiftCombat() {
    if (!LandMake.buildRiftEncounter) return;
    const customEnc = LandMake.buildRiftEncounter(state);
    if (!customEnc) {
      showToast('No active Mana Rift on the map today!');
      return;
    }
    closeWorldEventsModal();
    const pos = state.placedArtifacts && state.placedArtifacts[customEnc.artifactId];
    const tile = pos && state.grid[pos.row] && state.grid[pos.row][pos.col];
    activeEncounterArtifactId = 'world_event_rift';
    if (audio && audio.playRiftWarp) audio.playRiftWarp();
    activeCombat = new Combat25D({
      customEncounter: customEnc,
      artifactId: customEnc.artifactId,
      tileModifiers: (tile && tile.modifiers) || { enemyHpMult: 1, enemyAtkMult: 1, lootBonusPct: 30, dominantElement: customEnc.anomaly.element },
      heroStats: LandMake.getEffectiveHeroStats(state),
      hero: state.hero,
      corral: state.corral,
      golem: state.golem,
      storyGuest: LandMake.getStoryGuestProfile(state),
      orchard: state.orchard,
      alchemySatchel: state.alchemySatchel,
      spellGrimoire: state.spellGrimoire,
      bossSouls: state.bossSouls,
      bondParlor: state.bondParlor,
      geoAcademy: state.geoAcademy,
      niccoloBazaar: state.niccoloBazaar,
      spiritCoins: state.spiritCoins || 0,
      coopEnabled: state.coopEnabled,
      feelSettings: state.feelSettings,
      worldTier: state.worldTier || 1,
      worldCycle: state.worldCycle || 1,
      tileMana: (tile && tile.mana) || null,
      instrumentTuning: state.instrumentTuning || {},
      activeAllyMode: state.activeAllyMode || 'pet',
      ngPlusMode: state.ngPlusMode || 'normal',
      questTitle: customEnc.title,
      questNpc: `🌀 ${customEnc.anomaly.name} — ${customEnc.anomaly.desc}`,
      onRumble: (d, s, w) => gamepadUI && gamepadUI.rumble(d, s, w),
      audio,
    });
    if (!renderer) renderer = new WatercolorRenderer(el.canvas);
    keysDown.clear();
    switchScreen('combat');
  }

  function launchCaravanDefenseCombat() {
    if (!LandMake.buildCaravanDefenseEncounter) return;
    const customEnc = LandMake.buildCaravanDefenseEncounter(state);
    if (!customEnc) {
      showToast('Caravan has already been defended today!');
      return;
    }
    closeWorldEventsModal();
    const pos = state.placedArtifacts && state.placedArtifacts[customEnc.artifactId];
    const tile = pos && state.grid[pos.row] && state.grid[pos.row][pos.col];
    activeEncounterArtifactId = 'world_event_caravan';
    if (audio && audio.playCaravanBell) audio.playCaravanBell();
    activeCombat = new Combat25D({
      customEncounter: customEnc,
      artifactId: customEnc.artifactId,
      tileModifiers: (tile && tile.modifiers) || { enemyHpMult: 1, enemyAtkMult: 1, lootBonusPct: 25, dominantElement: 'earth' },
      heroStats: LandMake.getEffectiveHeroStats(state),
      hero: state.hero,
      corral: state.corral,
      golem: state.golem,
      storyGuest: LandMake.getStoryGuestProfile(state),
      orchard: state.orchard,
      alchemySatchel: state.alchemySatchel,
      spellGrimoire: state.spellGrimoire,
      bossSouls: state.bossSouls,
      bondParlor: state.bondParlor,
      geoAcademy: state.geoAcademy,
      niccoloBazaar: state.niccoloBazaar,
      spiritCoins: state.spiritCoins || 0,
      coopEnabled: state.coopEnabled,
      feelSettings: state.feelSettings,
      worldTier: state.worldTier || 1,
      worldCycle: state.worldCycle || 1,
      tileMana: (tile && tile.mana) || null,
      instrumentTuning: state.instrumentTuning || {},
      activeAllyMode: state.activeAllyMode || 'pet',
      ngPlusMode: state.ngPlusMode || 'normal',
      questTitle: customEnc.title,
      questNpc: '🐪 Repel the road raiders to unlock Starlight Cache & +15% Discount!',
      onRumble: (d, s, w) => gamepadUI && gamepadUI.rumble(d, s, w),
      audio,
    });
    if (!renderer) renderer = new WatercolorRenderer(el.canvas);
    keysDown.clear();
    switchScreen('combat');
  }

  function renderWorldEventsModal() {
    if (!el.worldEventsModal || !LandMake.summarizeWorldEvents) return;
    const sum = LandMake.summarizeWorldEvents(state);
    if (!sum) return;
    const dayObj = LandMake.getManaDay(state);
    if (el.weSummary) {
      el.weSummary.innerHTML =
        `Day <b>${sum.day + 1}</b> (${dayObj.icon} ${dayObj.name}) · <b>${sum.playableLandCount}</b> Playable Lands Placed · ` +
        `Gold: <b>${state.gold}g</b> · Chronicle: <b>${sum.chronicle.icon} ${sum.chronicle.title}</b> (${sum.chronicle.totalResolved} Resolved)`;
    }

    if (el.weActiveGrid) {
      if (sum.playableLandCount < 2) {
        el.weActiveGrid.innerHTML =
          `<div style="padding:14px;border-radius:10px;border:1.5px dashed #c99d4b;background:#fffaf0;text-align:center;">` +
          `<b>🗺 Place at least 2 playable Lands on the 6×6 World Map</b> to awaken Shifting Mana Rifts, Wandering Caravans &amp; Elemental Ley-Line Surges!<br>` +
          `<span class="muted">Density scales automatically: 2–3 Lands (1 event) → 4–5 Lands (2 events) → 6+ Lands (full trio simultaneously).</span>` +
          `</div>`;
      } else {
        const cards = [];

        // 1. Shifting Mana Rift card
        if (sum.active.rift) {
          const rf = sum.active.rift;
          const an = rf.anomaly;
          cards.push(
            `<div style="padding:10px 12px;border-radius:10px;border:2px solid ${an.color};background:linear-gradient(135deg,#241838,#1b2436);color:#fff8ec;">` +
            `<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">` +
            `<div><b>🌀 ${an.icon} ${an.name}</b> <span style="opacity:0.85;">@ ${rf.landName}</span></div>` +
            (rf.resolved
              ? `<span style="background:#2b7a3d;color:#fff;padding:2px 8px;border-radius:999px;font-size:0.74rem;font-weight:bold;">✓ Stabilized Today</span>`
              : `<button id="btn-we-launch-rift" class="btn btn-primary" style="padding:5px 12px;font-size:0.8rem;">⚔ Stabilize Mana Rift</button>`) +
            `</div>` +
            `<div style="font-size:0.78rem;margin-top:5px;color:#e6d9ff;">${an.desc}</div>` +
            `<div style="font-size:0.74rem;margin-top:3px;color:#ffd98e;">Rewards: +${an.rewardGoldBase}g base (×${an.goldMult}) · +2 ${an.element} Essence · +1 ${an.rewardMaterial} · +1 ✨ Spirit Coin</div>` +
            `</div>`
          );
        }

        // 2. Wandering Caravan card
        if (sum.active.caravan) {
          const cv = sum.active.caravan;
          const stockHtml = (cv.offerings || [])
            .map(
              (it) =>
                `<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:6px 8px;border-radius:7px;border:1px solid ${it.isBonusRestock ? '#d9a441' : '#dfd0ae'};background:${it.isBonusRestock ? '#fff7d6' : '#fffdf6'};">` +
                `<div style="font-size:0.78rem;"><b>${it.icon} ${it.name}</b>${it.isBonusRestock ? ' <span style="color:#a85c00;font-weight:bold;">★ BONUS</span>' : ''}<br><span class="muted">${it.desc}</span></div>` +
                (it.purchased
                  ? `<span style="font-size:0.74rem;color:#4f7a53;font-weight:bold;">✓ Bought</span>`
                  : `<button class="btn btn-primary we-buy-btn" data-item-id="${it.id}" style="padding:4px 9px;font-size:0.75rem;white-space:nowrap;">${it.finalPrice}g</button>`) +
                `</div>`
            )
            .join('');
          cards.push(
            `<div style="padding:10px 12px;border-radius:10px;border:2px solid #d99126;background:#fffaf0;">` +
            `<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px;">` +
            `<div><b>🐪 Wandering Caravan</b> <span class="muted">@ ${cv.landName} · <b>${cv.discountPct}% Discount</b></span></div>` +
            (cv.defended
              ? `<span style="background:#3e7c47;color:#fff;padding:2px 8px;border-radius:999px;font-size:0.73rem;font-weight:bold;">🛡 Defended (+15% &amp; Bonus Stock)</span>`
              : `<button id="btn-we-defend-caravan" class="btn btn-primary" style="padding:5px 11px;font-size:0.78rem;">⚔ Defend Caravan (+15% &amp; Cache)</button>`) +
            `</div>` +
            `<div style="display:flex;flex-direction:column;gap:5px;">${stockHtml}</div>` +
            `</div>`
          );
        }

        // 3. Elemental Ley-Line Surge card
        if (sum.active.surge && sum.active.surge.effect) {
          const sg = sum.active.surge;
          const se = sg.effect;
          cards.push(
            `<div style="padding:10px 12px;border-radius:10px;border:2px solid ${se.color || '#e6b800'};background:#fffdf0;">` +
            `<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">` +
            `<div><b>⚡ ${se.spiritIcon} ${se.spiritName} Ley-Line Surge</b> <span class="muted">@ ${sg.landName}${se.onResonance ? ' (★ On World Resonance!)' : ''}</span></div>` +
            `<button id="btn-we-enter-surge" class="btn btn-primary" style="padding:5px 11px;font-size:0.78rem;">${sg.resolved ? '⚡ Re-Enter Surged Land' : '⚡ Enter Surged Land'}</button>` +
            `</div>` +
            `<div style="font-size:0.77rem;margin-top:4px;color:#523c28;">Map Effect: <b>+${se.spiritManaBoost} ${se.spiritName} Spirit Mana</b> on tile &amp; 4 neighbors · <b>+${se.lootBonusPct}% Loot</b></div>` +
            `<div style="font-size:0.75rem;color:#6e5a47;">Combat Boon: <b>+20% Elemental DMG · +25% ST Charge</b> · Guaranteed <b>+2 ${se.element} Essence</b> &amp; Spirit Coin chance on first clear today${sg.resolved ? ' (✓ Channeled Today)' : ''}.</div>` +
            `</div>`
          );
        }

        el.weActiveGrid.innerHTML = cards.join('');

        const btnRift = document.getElementById('btn-we-launch-rift');
        if (btnRift) btnRift.onclick = () => launchRiftCombat();
        const btnDefend = document.getElementById('btn-we-defend-caravan');
        if (btnDefend) btnDefend.onclick = () => launchCaravanDefenseCombat();
        const btnSurge = document.getElementById('btn-we-enter-surge');
        if (btnSurge && sum.active.surge) {
          btnSurge.onclick = () => {
            const pos = state.placedArtifacts && state.placedArtifacts[sum.active.surge.artifactId];
            if (!pos) return;
            closeWorldEventsModal();
            if (audio && audio.playLeyLineSurge) audio.playLeyLineSurge();
            enterLandNormalFlow(state.grid[pos.row][pos.col]);
          };
        }
        el.weActiveGrid.querySelectorAll('.we-buy-btn').forEach((btn) => {
          btn.onclick = () => {
            const res = LandMake.purchaseCaravanItem(state, btn.dataset.itemId);
            if (res.ok) {
              if (audio && audio.playBuy) audio.playBuy();
              showToast(`🐪 Purchased ${res.offer.icon} ${res.offer.name} (-${res.offer.finalPrice}g)!`);
              autoSave();
              renderTopStatus();
              renderWorldEventsModal();
              renderOverworld();
            } else {
              showToast(res.reason);
            }
          };
        });
      }
    }

    if (el.weForecast) {
      const fc = sum.forecast;
      const parts = [];
      if (fc.caravan) parts.push(`🐪 Caravan → <b>${fc.caravan.landName}</b>`);
      if (fc.rift) parts.push(`🌀 ${fc.rift.anomaly.icon} ${fc.rift.anomaly.name} → <b>${fc.rift.landName}</b>`);
      if (fc.surge) parts.push(`⚡ Ley-Line Surge → <b>${fc.surge.landName}</b>`);
      el.weForecast.innerHTML =
        `<b>🔮 Tomorrow's Mana Forecast (Day ${fc.nextDay + 1}):</b> ` +
        (parts.length > 0 ? parts.join(' · ') : 'Place 2+ playable Lands to forecast tomorrow\'s shifts.');
    }

    if (el.weChronicle) {
      const ch = sum.chronicle;
      const msChips = (sum.milestones || [])
        .map(
          (m) =>
            `<span style="display:inline-block;padding:2px 7px;margin:2px 4px 0 0;border-radius:7px;border:1px solid ${m.unlocked ? '#3e7c47' : '#d5bd8a'};background:${m.unlocked ? '#e7f6ea' : '#fffdf7'};font-size:0.73rem;">` +
            `${m.unlocked ? '✓' : '○'} ${m.icon} <b>${m.title}</b> (${m.threshold}): +${m.bonusAtk} ATK, +${m.bonusHp} HP, +${m.bonusLootPct}% Loot, ${m.caravanDiscountPct}% VIP` +
            `</span>`
        )
        .join('');
      el.weChronicle.innerHTML =
        `<div><b>📜 World Events Chronicle:</b> <b>${ch.totalResolved}</b> Resolved (🌀 ${ch.riftsStabilized} Rifts · 🐪 ${ch.caravansDefended} Caravans · ⚡ ${ch.surgesChanneled} Surges · ${ch.uniqueRiftsCleared.length}/6 Rift Types)</div>` +
        `<div style="margin-top:4px;">${msChips}</div>`;
    }
    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  function openWorldEventsModal() {
    if (!el.worldEventsModal || !WorldEvents) return;
    if (el.pauseSettingsModal && !el.pauseSettingsModal.classList.contains('hidden')) {
      el.pauseSettingsModal.classList.add('hidden');
    }
    if (LandMake.syncWorldEvents) LandMake.syncWorldEvents(state);
    renderWorldEventsModal();
    el.worldEventsModal.classList.remove('hidden');
    audio.duckMusic(true);
    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  function closeWorldEventsModal() {
    if (!el.worldEventsModal || el.worldEventsModal.classList.contains('hidden')) return;
    el.worldEventsModal.classList.add('hidden');
    audio.duckMusic(false);
    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  if (el.btnWorldEventsClose) el.btnWorldEventsClose.onclick = () => closeWorldEventsModal();

  // ==================== JUMI GEM-CORE WORKSHOP MODAL ====================
  let jumiActiveTab = 'sockets';
  let jumiSelectedSlot = { slotType: 'weapon', slotIdx: 0 };

  function renderJumiWorkshopModal() {
    if (!el.jumiWorkshopModal || !JumiWorkshop || !LandMake.summarizeJumiWorkshop) return;
    const sum = LandMake.summarizeJumiWorkshop(state);
    if (!sum) return;
    const b = sum.bonuses;

    if (el.jumiSummary) {
      el.jumiSummary.innerHTML =
        `Raw Shards: <b>💎 ${sum.shards}</b> · Gold: <b>${state.gold}g</b> · Spirit Coins: <b>✨ ${state.spiritCoins || 0}</b> · ` +
        `Active Bonuses: <b>+${b.atkBonus} ATK, +${b.defBonus} DEF, +${b.hpBonus} HP, +${Math.round(b.critBonus * 100)}% Crit</b> · ` +
        `Almanac: <b>${b.almanac.discoveredCount}/${b.almanac.totalDiscoverables}</b>`;
    }

    if (el.jumiTabs) {
      const tabs = [
        { id: 'sockets', label: `💎 Sockets & Satchel (${sum.gems.length})` },
        { id: 'cut', label: `✂ Cut Base Gems (💎 ${sum.shards})` },
        { id: 'fuse', label: '🌟 Facet Fusion (4 Mythics)' },
        { id: 'almanac', label: `📖 Lapidary Almanac (${b.almanac.discoveredCount}/${b.almanac.totalDiscoverables})` },
      ];
      el.jumiTabs.innerHTML = tabs
        .map((t) => `<button class="btn ${jumiActiveTab === t.id ? 'btn-primary' : ''}" data-jumi-tab="${t.id}" style="padding:4px 10px;font-size:0.78rem;">${t.label}</button>`)
        .join('');
      el.jumiTabs.querySelectorAll('button').forEach((btn) => {
        btn.onclick = () => {
          jumiActiveTab = btn.dataset.jumiTab || 'sockets';
          renderJumiWorkshopModal();
        };
      });
    }

    if (!el.jumiBody) return;

    if (jumiActiveTab === 'sockets') {
      const renderSlotCard = (slotType, idx) => {
        const g = sum.sockets[slotType][idx];
        const sel = jumiSelectedSlot.slotType === slotType && jumiSelectedSlot.slotIdx === idx;
        const label = slotType === 'weapon' ? `⚔ Weapon Socket ${idx + 1}` : `🛡 Armor Socket ${idx + 1}`;
        return (
          `<div style="padding:8px 10px;border-radius:9px;border:2px solid ${sel ? '#c8553d' : (g ? g.color : '#d5bd8a')};background:${sel ? '#fff4e0' : '#fffdf6'};font-size:0.78rem;">` +
          `<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">` +
          `<b>${label}</b>` +
          `<button class="btn ${sel ? 'btn-primary' : ''} jumi-sel-slot" data-slot-type="${slotType}" data-slot-idx="${idx}" style="padding:2px 7px;font-size:0.7rem;">${sel ? '★ Target' : 'Select'}</button>` +
          `</div>` +
          (g
            ? `<div style="margin-top:5px;"><b>${g.icon} ${g.name}</b> <span style="font-size:0.7rem;padding:1px 5px;border-radius:5px;background:#2d2018;color:${g.color};">T${g.tier} ${g.tierLabel}</span></div>` +
              `<div class="muted" style="font-size:0.72rem;margin-top:2px;">${g.proc ? `Proc: ${g.proc.name} (${g.proc.desc})` : ''}</div>` +
              `<button class="btn jumi-unsocket-btn" data-slot-type="${slotType}" data-slot-idx="${idx}" style="margin-top:5px;padding:2px 7px;font-size:0.7rem;">↩ Unsocket</button>`
            : `<div class="muted" style="margin-top:6px;">Empty Socket — select this slot and click any Gem below to equip free!</div>`) +
          `</div>`
        );
      };

      const activeSetsHtml = b.activeSets.length > 0
        ? b.activeSets
            .map(
              (s) =>
                `<div style="padding:5px 8px;border-radius:7px;border:1.5px solid ${s.color};background:#231b35;color:#fff8ec;font-size:0.76rem;">` +
                `<b>${s.icon} ${s.name} ACTIVE</b> — ${s.desc}` +
                `</div>`
            )
            .join('')
        : `<div class="muted" style="font-size:0.76rem;">Socket complementary pairs across Weapon &amp; Armor (e.g. Pearl + Sapphire, Ruby + Topaz, or 2 Mythic Cores) to awaken Named Jumi Resonance Sets!</div>`;

      const gemCardsHtml = sum.gems.length > 0
        ? sum.gems
            .map((g) => {
              const nextMeta = g.tier < 3 ? JumiWorkshop.getPolishTierMeta(g.tier + 1) : null;
              const statsTxt = [
                g.atk ? `+${g.atk} ATK` : '',
                g.def ? `+${g.def} DEF` : '',
                g.hp ? `+${g.hp} HP` : '',
                g.crit ? `+${Math.round(g.crit * 100)}% Crit` : '',
                g.stMult ? `+${Math.round(g.stMult * 100)}% ST` : '',
                g.speed ? `+${Math.round(g.speed * 100)}% Spd` : '',
              ].filter(Boolean).join(' · ');
              const eqTag = g.equippedAt
                ? `<span style="font-size:0.7rem;color:#2b7a3d;font-weight:bold;">Equipped (${g.equippedAt.slotType} #${g.equippedAt.slotIdx + 1})</span>`
                : '';
              return (
                `<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;padding:7px 9px;border-radius:8px;border:1.5px solid ${g.color};background:#fffdf6;font-size:0.78rem;">` +
                `<div>` +
                `<b>${g.icon} ${g.name}</b> <span style="font-size:0.7rem;padding:1px 5px;border-radius:5px;background:#2d2018;color:${g.color};">T${g.tier} ${g.tierLabel}</span> ${eqTag}<br>` +
                `<span style="color:#4b3622;">${statsTxt}</span>` +
                (g.proc ? `<br><span class="muted">⚡ ${g.proc.name}: ${g.proc.desc}</span>` : '') +
                `</div>` +
                `<div style="display:flex;gap:5px;flex-wrap:wrap;">` +
                `<button class="btn btn-primary jumi-equip-btn" data-uid="${g.uid}" style="padding:4px 9px;font-size:0.73rem;">💎 Socket → ${jumiSelectedSlot.slotType === 'weapon' ? 'W' : 'A'}${jumiSelectedSlot.slotIdx + 1}</button>` +
                (nextMeta
                  ? `<button class="btn jumi-polish-btn" data-uid="${g.uid}" style="padding:4px 8px;font-size:0.73rem;">✨ Polish T${nextMeta.tier} (${nextMeta.goldCost}g · ${nextMeta.essenceCost} ${g.element}${nextMeta.spiritCoinCost ? ` · ${nextMeta.spiritCoinCost} Coin` : ''})</button>`
                  : `<span style="font-size:0.72rem;color:#b87b00;font-weight:bold;padding:4px;">★ MAX T3</span>`) +
                `</div>` +
                `</div>`
              );
            })
            .join('')
        : `<div class="muted">No Gems in satchel yet — open the ✂ Cut Base Gems tab!</div>`;

      el.jumiBody.innerHTML =
        `<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">` +
        renderSlotCard('weapon', 0) +
        renderSlotCard('weapon', 1) +
        renderSlotCard('armor', 0) +
        renderSlotCard('armor', 1) +
        `</div>` +
        `<div style="display:flex;flex-direction:column;gap:5px;">${activeSetsHtml}</div>` +
        `<div style="font-weight:bold;font-size:0.82rem;margin-top:2px;">🎒 Jumi Gem Satchel (${sum.gems.length})</div>` +
        `<div style="display:flex;flex-direction:column;gap:6px;">${gemCardsHtml}</div>`;

      el.jumiBody.querySelectorAll('.jumi-sel-slot').forEach((btn) => {
        btn.onclick = () => {
          jumiSelectedSlot = { slotType: btn.dataset.slotType, slotIdx: Number(btn.dataset.slotIdx) };
          renderJumiWorkshopModal();
        };
      });
      el.jumiBody.querySelectorAll('.jumi-unsocket-btn').forEach((btn) => {
        btn.onclick = () => {
          LandMake.socketJumiGem(state, btn.dataset.slotType, Number(btn.dataset.slotIdx), null);
          if (audio && audio.playSwap) audio.playSwap();
          autoSave();
          renderTopStatus();
          if (screen === 'home') renderHomeHub();
          renderJumiWorkshopModal();
        };
      });
      el.jumiBody.querySelectorAll('.jumi-equip-btn').forEach((btn) => {
        btn.onclick = () => {
          const res = LandMake.socketJumiGem(state, jumiSelectedSlot.slotType, jumiSelectedSlot.slotIdx, btn.dataset.uid);
          if (res.ok) {
            if (audio && audio.playGemSocket) audio.playGemSocket();
            if (res.newlyUnlockedSets && res.newlyUnlockedSets.length > 0) {
              showToast(`💎 Jumi Resonance Awakened: ${res.newlyUnlockedSets.map((s) => `${s.icon} ${s.name}`).join(', ')}!`);
            }
            if (res.newlyUnlockedMilestones && res.newlyUnlockedMilestones.length > 0) {
              const m = res.newlyUnlockedMilestones[0];
              showToast(`${m.icon} Lapidary Milestone: ${m.title}! ${m.desc}`);
            }
            autoSave();
            renderTopStatus();
            if (screen === 'home') renderHomeHub();
            renderJumiWorkshopModal();
          } else {
            showToast(res.reason);
          }
        };
      });
      el.jumiBody.querySelectorAll('.jumi-polish-btn').forEach((btn) => {
        btn.onclick = () => {
          const res = LandMake.polishJumiGem(state, btn.dataset.uid);
          if (res.ok) {
            if (audio && audio.playGemSocket) audio.playGemSocket();
            showToast(`✨ Polished ${res.gem.icon} ${res.gem.name} to Tier ${res.gem.tier} (${res.gem.tierLabel})!`);
            autoSave();
            renderTopStatus();
            if (screen === 'home') renderHomeHub();
            renderJumiWorkshopModal();
          } else {
            showToast(res.reason);
          }
        };
      });
    } else if (jumiActiveTab === 'cut') {
      const cutHtml = JumiWorkshop.BASE_GEM_IDS.map((gId) => {
        const def = JumiWorkshop.GEM_CATALOG[gId];
        const essHave = (state.essences && state.essences[def.element]) || 0;
        const canCut = sum.shards >= 1 && (state.gold || 0) >= 30 && essHave >= 1;
        return (
          `<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;padding:8px 10px;border-radius:8px;border:1.5px solid ${def.color};background:#fffdf6;font-size:0.79rem;">` +
          `<div><b>${def.icon} ${def.name}</b> <span class="muted">(${def.element} · Have ${essHave} Essence)</span><br>` +
          `<span class="muted">${def.flavor} · Proc: <b>${def.proc.name}</b> (${def.proc.desc})</span></div>` +
          `<button class="btn ${canCut ? 'btn-primary' : ''} jumi-cut-btn" data-gem-id="${gId}" style="padding:5px 10px;font-size:0.75rem;">✂ Cut (1 Shard · 1 ${def.element} · 30g)</button>` +
          `</div>`
        );
      }).join('');
      el.jumiBody.innerHTML = cutHtml;
      el.jumiBody.querySelectorAll('.jumi-cut-btn').forEach((btn) => {
        btn.onclick = () => {
          const res = LandMake.cutJumiGem(state, btn.dataset.gemId);
          if (res.ok) {
            if (audio && audio.playGemSocket) audio.playGemSocket();
            showToast(`💎 Cut ${res.gem.icon} ${res.gem.name}!`);
            autoSave();
            renderTopStatus();
            if (screen === 'home') renderHomeHub();
            renderJumiWorkshopModal();
          } else {
            showToast(res.reason);
          }
        };
      });
    } else if (jumiActiveTab === 'fuse') {
      const fuseHtml = JumiWorkshop.FUSION_RECIPES.map((rec) => {
        const resDef = JumiWorkshop.GEM_CATALOG[rec.resultGemId];
        const gA = (state.jumiWorkshop && state.jumiWorkshop.gems || []).find((g) => g.gemId === rec.ingredients[0]);
        const gB = (state.jumiWorkshop && state.jumiWorkshop.gems || []).find((g) => g.gemId === rec.ingredients[1] && (!gA || g.uid !== gA.uid));
        const inheritTier = gA && gB ? Math.max(gA.tier, gB.tier) : 1;
        const ready = Boolean(gA && gB && (state.gold || 0) >= rec.goldCost && (state.spiritCoins || 0) >= rec.spiritCoinCost);
        return (
          `<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;padding:9px 11px;border-radius:9px;border:2px solid ${resDef.color};background:linear-gradient(135deg,#221a34,#1a2639);color:#fff8ec;font-size:0.79rem;">` +
          `<div><b>${resDef.icon} ${resDef.name}</b> <span style="color:#ffd43b;">(MYTHIC${gA && gB ? ` → Inherits Tier ${inheritTier}` : ''})</span><br>` +
          `<span style="color:#d6e2ff;">${rec.desc}</span><br>` +
          `<span style="color:#b7f0d8;font-size:0.74rem;">⚡ ${resDef.proc.name}: ${resDef.proc.desc}</span></div>` +
          `<button class="btn ${ready ? 'btn-primary' : ''} jumi-fuse-btn" data-recipe-id="${rec.id}" style="padding:5px 11px;font-size:0.76rem;">🌟 Fuse (${rec.goldCost}g · ${rec.spiritCoinCost} Coin)</button>` +
          `</div>`
        );
      }).join('');
      el.jumiBody.innerHTML = fuseHtml;
      el.jumiBody.querySelectorAll('.jumi-fuse-btn').forEach((btn) => {
        btn.onclick = () => {
          const res = LandMake.fuseJumiGems(state, btn.dataset.recipeId);
          if (res.ok) {
            if (audio && audio.playGemFuse) audio.playGemFuse();
            showToast(`🌟 FACET FUSION! Forged Tier-${res.inheritedTier} ${res.gem.icon} ${res.gem.name}!`);
            autoSave();
            renderTopStatus();
            if (screen === 'home') renderHomeHub();
            renderJumiWorkshopModal();
          } else {
            showToast(res.reason);
          }
        };
      });
    } else {
      const gemsGrid = Object.values(JumiWorkshop.GEM_CATALOG)
        .map((def) => {
          const found = sum.discoveredGems.includes(def.id);
          return `<span style="padding:3px 7px;border-radius:7px;border:1px solid ${found ? def.color : '#cbb894'};background:${found ? '#fffdf5' : '#f1e7d2'};font-size:0.74rem;">${found ? `${def.icon} <b>${def.name}</b>` : '❓ Undiscovered Core'}</span>`;
        })
        .join('');
      const setsList = JumiWorkshop.RESONANCE_SETS
        .map((s) => {
          const found = sum.discoveredSets.includes(s.id);
          return `<div style="padding:5px 8px;border-radius:7px;border:1px solid ${found ? s.color : '#d5bd8a'};background:${found ? '#e9f7ec' : '#fffdf7'};font-size:0.76rem;">${found ? '✓' : '○'} <b>${s.icon} ${s.name}</b> — ${s.desc}</div>`;
        })
        .join('');
      const msList = sum.milestones
        .map((m) => `<div style="padding:4px 8px;border-radius:7px;border:1px solid ${m.unlocked ? '#2b7a3d' : '#d5bd8a'};background:${m.unlocked ? '#e7f6ea' : '#fffaf0'};font-size:0.76rem;">${m.unlocked ? '✓' : '○'} ${m.icon} <b>${m.title}</b> (${m.threshold} Discoveries): ${m.desc}</div>`)
        .join('');
      el.jumiBody.innerHTML =
        `<div style="font-weight:bold;font-size:0.82rem;">💎 Discovered Jumi Cores (${sum.discoveredGems.length}/10)</div>` +
        `<div style="display:flex;gap:5px;flex-wrap:wrap;">${gemsGrid}</div>` +
        `<div style="font-weight:bold;font-size:0.82rem;margin-top:4px;">🌈 Named Jumi Resonance Sets (${sum.discoveredSets.length}/6)</div>` +
        `<div style="display:flex;flex-direction:column;gap:4px;">${setsList}</div>` +
        `<div style="font-weight:bold;font-size:0.82rem;margin-top:4px;">🏆 Permanent Lapidary Milestones</div>` +
        `<div style="display:flex;flex-direction:column;gap:4px;">${msList}</div>`;
    }

    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  function openJumiWorkshopModal(initialTab) {
    if (!el.jumiWorkshopModal || !JumiWorkshop) return;
    if (initialTab) jumiActiveTab = initialTab;
    if (el.pauseSettingsModal && !el.pauseSettingsModal.classList.contains('hidden')) {
      el.pauseSettingsModal.classList.add('hidden');
    }
    renderJumiWorkshopModal();
    el.jumiWorkshopModal.classList.remove('hidden');
    audio.duckMusic(true);
    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  function closeJumiWorkshopModal() {
    if (!el.jumiWorkshopModal || el.jumiWorkshopModal.classList.contains('hidden')) return;
    el.jumiWorkshopModal.classList.add('hidden');
    audio.duckMusic(false);
    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  if (el.btnJumiWorkshop) el.btnJumiWorkshop.onclick = () => openJumiWorkshopModal('sockets');
  if (el.btnJumiClose) el.btnJumiClose.onclick = () => closeJumiWorkshopModal();

  // ==================== STORYBOOK HEARTH KITCHEN & FEAST MODAL ====================
  let kitchenActiveTab = 'recipes';
  let kitchenExpProduce = 'dialaurel';
  let kitchenExpElement = 'fire';

  function renderHearthKitchenModal() {
    if (!el.hearthKitchenModal || !HearthKitchen || !LandMake.summarizeHearthKitchen) return;
    const sum = LandMake.summarizeHearthKitchen(state);
    if (!sum) return;
    const dayObj = LandMake.getManaDay(state);

    if (el.kitchenSummary) {
      const activeTxt = sum.activeFeast
        ? `<b>${sum.activeFeast.masterpiece ? '★ ' : ''}${sum.activeFeast.icon} ${sum.activeFeast.name} (${sum.activeFeast.battlesRemaining}B)</b>`
        : 'None';
      el.kitchenSummary.innerHTML =
        `Active Feast: ${activeTxt} · Gold: <b>${state.gold}g</b> · Pantry Spices: <b>🧂 ${sum.pantrySpices}</b> · ` +
        `Today's Mana Day: <b>${dayObj.icon} ${dayObj.name}</b> (+35% ★ Masterpiece on ${dayObj.element} dishes!) · ` +
        `Chef: <b>${sum.chef.icon} ${sum.chef.title}</b> (${sum.chef.discoveredCount}/${sum.chef.totalRecipes})`;
    }

    if (el.kitchenTabs) {
      const tabs = [
        { id: 'recipes', label: '📖 Recipes (10)' },
        { id: 'experimental', label: '🧪 Experimental Pot' },
        { id: 'bento', label: `🍱 Bento Satchel (${sum.bento.length})` },
        { id: 'cookbook', label: `👨‍🍳 Cookbook & Milestones (${sum.chef.discoveredCount}/10)` },
      ];
      el.kitchenTabs.innerHTML = tabs
        .map((t) => `<button class="btn ${kitchenActiveTab === t.id ? 'btn-primary' : ''}" data-kit-tab="${t.id}" style="padding:4px 10px;font-size:0.78rem;">${t.label}</button>`)
        .join('');
      el.kitchenTabs.querySelectorAll('button').forEach((btn) => {
        btn.onclick = () => {
          kitchenActiveTab = btn.dataset.kitTab || 'recipes';
          renderHearthKitchenModal();
        };
      });
    }

    if (!el.kitchenBody) return;

    const activeBanner = sum.activeFeast
      ? `<div style="padding:8px 10px;border-radius:9px;border:2px solid ${sum.activeFeast.masterpiece ? '#ffe066' : sum.activeFeast.color};background:linear-gradient(135deg,#382516,#261b14);color:#fff8ec;font-size:0.79rem;">` +
        `<b>🍲 ACTIVE PARTY FEAST: ${sum.activeFeast.masterpiece ? '★ MASTERPIECE ' : ''}${sum.activeFeast.icon} ${sum.activeFeast.name}</b> — <b>${sum.activeFeast.battlesRemaining}</b> Battle(s) Remaining` +
        `</div>`
      : `<div style="padding:7px 9px;border-radius:8px;border:1px dashed #c99d4b;background:#fffaf0;font-size:0.77rem;" class="muted">No active Party Feast yet — cook a recipe or serve a packed Bento to buff Hero + Pet/Golem + Story Guest!</div>`;

    if (kitchenActiveTab === 'recipes') {
      const cardsHtml = sum.recipes
        .map((r) => {
          const essHave = (state.essences && state.essences[r.element]) || 0;
          const hasIng = r.produceCount >= 1 || r.canUseSpice;
          const canCook = hasIng && essHave >= 1 && (state.gold || 0) >= r.goldCost;
          const ingTag = r.produceCount >= 1
            ? `Have ${r.produceCount} ${r.produceId}`
            : r.canUseSpice
              ? `Uses 1 🧂 Pantry Spice`
              : `Need 1 ${r.produceId}`;
          const dayMatch = dayObj && dayObj.element === r.element;
          return (
            `<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;padding:8px 10px;border-radius:9px;border:1.5px solid ${r.color};background:${r.tier === 'grand' ? '#fff9ea' : '#fffdf6'};font-size:0.78rem;">` +
            `<div style="max-width:500px;">` +
            `<b>${r.icon} ${r.name}</b> <span style="font-size:0.69rem;padding:1px 5px;border-radius:5px;background:#3d2c1e;color:#fff5dc;">${r.tier === 'grand' ? 'GRAND 5B' : 'EVERYDAY 3B'}</span> ` +
            `${dayMatch ? '<span style="color:#b85c00;font-weight:bold;font-size:0.71rem;">★ Mana Day Bonus!</span>' : ''}<br>` +
            `<span style="color:#4b3622;">${r.desc}</span><br>` +
            `<span class="muted">${ingTag} · 1 ${r.element} Essence (Have ${essHave}) · ${r.goldCost}g · ★ Masterpiece ${r.masterpieceChancePct}%</span>` +
            `</div>` +
            `<div style="display:flex;gap:5px;flex-wrap:wrap;">` +
            `<button class="btn ${canCook ? 'btn-primary' : ''} kit-cook-serve" data-recipe-id="${r.id}" style="padding:4px 9px;font-size:0.73rem;">🍲 Cook &amp; Serve</button>` +
            `<button class="btn kit-cook-bento" data-recipe-id="${r.id}" style="padding:4px 8px;font-size:0.73rem;">🍱 Pack Bento</button>` +
            `</div>` +
            `</div>`
          );
        })
        .join('');
      el.kitchenBody.innerHTML = activeBanner + `<div style="display:flex;flex-direction:column;gap:6px;">${cardsHtml}</div>`;

      const runCook = (recipeId, packBento) => {
        const res = LandMake.cookKitchenRecipe(state, recipeId, { packBento });
        if (res.ok) {
          if (res.masterpiece && audio && audio.playMasterpieceChime) audio.playMasterpieceChime();
          else if (!packBento && audio && audio.playFeastServe) audio.playFeastServe();
          else if (audio && audio.playKitchenSimmer) audio.playKitchenSimmer();
          showToast(
            packBento
              ? `🍱 Packed ${res.masterpiece ? '★ Masterpiece ' : ''}${res.recipe.icon} ${res.recipe.name} (${res.battles}B)!`
              : `🍲 Served ${res.masterpiece ? '★ Masterpiece ' : ''}${res.recipe.icon} ${res.recipe.name} (${res.battles}B) — Full HP & Party Bonded!`
          );
          if (res.newlyUnlockedMilestones && res.newlyUnlockedMilestones.length > 0) {
            const m = res.newlyUnlockedMilestones[0];
            showToast(`${m.icon} Star Chef Milestone: ${m.title}! ${m.desc}`);
          }
          autoSave();
          renderTopStatus();
          if (screen === 'home') renderHomeHub();
          renderHearthKitchenModal();
        } else {
          showToast(res.reason);
        }
      };
      el.kitchenBody.querySelectorAll('.kit-cook-serve').forEach((btn) => {
        btn.onclick = () => runCook(btn.dataset.recipeId, false);
      });
      el.kitchenBody.querySelectorAll('.kit-cook-bento').forEach((btn) => {
        btn.onclick = () => runCook(btn.dataset.recipeId, true);
      });
    } else if (kitchenActiveTab === 'experimental') {
      const HomeWs = window.LOM && window.LOM.HomeWorkshops;
      const prodIds = HomeWs ? Object.keys(HomeWs.PRODUCE_CATALOG) : sum.recipes.map((r) => r.produceId);
      const bag = (state.orchard && state.orchard.produceBag) || {};
      const prodBtns = prodIds
        .map((pid) => {
          const pd = HomeWs && HomeWs.PRODUCE_CATALOG[pid];
          return `<button class="btn ${kitchenExpProduce === pid ? 'btn-primary' : ''} kit-exp-prod" data-prod="${pid}" style="padding:3px 7px;font-size:0.73rem;">${pd ? pd.icon : '🍑'} ${pd ? pd.name : pid} (${bag[pid] || 0})</button>`;
        })
        .join('');
      const elBtns = (Schemas.ELEMENTS || ['fire', 'water', 'earth', 'wind', 'light', 'dark'])
        .map((eId) => {
          const em = Schemas.ELEMENT_META[eId];
          const cnt = (state.essences && state.essences[eId]) || 0;
          return `<button class="btn ${kitchenExpElement === eId ? 'btn-primary' : ''} kit-exp-el" data-el="${eId}" style="padding:3px 8px;font-size:0.73rem;">${em ? em.icon : ''} ${em ? em.label : eId} (${cnt})</button>`;
        })
        .join('');
      el.kitchenBody.innerHTML =
        activeBanner +
        `<div style="padding:10px;border-radius:9px;border:1.5px solid #c99d4b;background:#fffdf5;font-size:0.79rem;">` +
        `<div><b>1. Pick an Orchard Produce Variety:</b></div>` +
        `<div style="display:flex;gap:5px;flex-wrap:wrap;margin:6px 0 10px;">${prodBtns}</div>` +
        `<div><b>2. Pick an Elemental Essence:</b></div>` +
        `<div style="display:flex;gap:5px;flex-wrap:wrap;margin:6px 0 10px;">${elBtns}</div>` +
        `<div class="muted" style="margin-bottom:8px;">Mismatched pairings never waste ingredients — the Hearth whispers a hint!</div>` +
        `<div style="display:flex;gap:8px;flex-wrap:wrap;">` +
        `<button id="btn-kit-exp-serve" class="btn btn-primary">🍲 Simmer &amp; Serve</button>` +
        `<button id="btn-kit-exp-bento" class="btn">🍱 Simmer &amp; Pack Bento</button>` +
        `</div>` +
        `</div>`;

      el.kitchenBody.querySelectorAll('.kit-exp-prod').forEach((b) => {
        b.onclick = () => { kitchenExpProduce = b.dataset.prod; renderHearthKitchenModal(); };
      });
      el.kitchenBody.querySelectorAll('.kit-exp-el').forEach((b) => {
        b.onclick = () => { kitchenExpElement = b.dataset.el; renderHearthKitchenModal(); };
      });
      const runExp = (packBento) => {
        const res = LandMake.cookKitchenExperimental(state, kitchenExpProduce, kitchenExpElement, { packBento });
        if (res.ok) {
          if (res.masterpiece && audio && audio.playMasterpieceChime) audio.playMasterpieceChime();
          else if (audio && audio.playFeastServe) audio.playFeastServe();
          showToast(`✨ Discovered & ${packBento ? 'Packed' : 'Served'} ${res.recipe.icon} ${res.recipe.name}!`);
          autoSave();
          renderTopStatus();
          if (screen === 'home') renderHomeHub();
          renderHearthKitchenModal();
        } else {
          showToast(res.reason);
        }
      };
      const bServe = document.getElementById('btn-kit-exp-serve');
      if (bServe) bServe.onclick = () => runExp(false);
      const bBento = document.getElementById('btn-kit-exp-bento');
      if (bBento) bBento.onclick = () => runExp(true);
    } else if (kitchenActiveTab === 'bento') {
      const bentoCards = sum.bento.length > 0
        ? sum.bento
            .map(
              (b) =>
                `<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;padding:8px 10px;border-radius:8px;border:1.5px solid ${b.color};background:#fffdf6;font-size:0.79rem;">` +
                `<div><b>${b.masterpiece ? '★ Masterpiece ' : ''}${b.icon} ${b.name}</b> <span class="muted">(${b.battles} Battles)</span><br><span class="muted">${b.desc}</span></div>` +
                `<button class="btn btn-primary kit-serve-bento" data-bento-uid="${b.uid}" style="padding:5px 11px;font-size:0.75rem;">🍲 Serve Feast Now</button>` +
                `</div>`
            )
            .join('')
        : `<div class="muted" style="padding:12px;text-align:center;">Your Bento Satchel is empty — pack dishes from the Recipes tab to carry before tough Bosses or Endless Spire runs!</div>`;
      el.kitchenBody.innerHTML = activeBanner + `<div style="display:flex;flex-direction:column;gap:6px;">${bentoCards}</div>`;
      el.kitchenBody.querySelectorAll('.kit-serve-bento').forEach((btn) => {
        btn.onclick = () => {
          const res = LandMake.serveKitchenBento(state, btn.dataset.bentoUid);
          if (res.ok) {
            if (audio && audio.playFeastServe) audio.playFeastServe();
            showToast(`🍲 Served ${res.masterpiece ? '★ Masterpiece ' : ''}${res.recipe.icon} ${res.recipe.name} — Party Full Healed & Bonded!`);
            autoSave();
            renderTopStatus();
            if (screen === 'home') renderHomeHub();
            renderHearthKitchenModal();
          } else {
            showToast(res.reason);
          }
        };
      });
    } else {
      const recChips = sum.recipes
        .map((r) => `<span style="padding:3px 7px;border-radius:7px;border:1px solid ${r.discovered ? r.color : '#cbb894'};background:${r.discovered ? '#fffdf5' : '#f1e7d2'};font-size:0.74rem;">${r.discovered ? `${r.icon} <b>${r.name}</b>` : `❓ ${r.tier === 'grand' ? 'Grand Hybrid Dish' : 'Everyday Dish'}`}</span>`)
        .join('');
      const msList = sum.milestones
        .map((m) => `<div style="padding:5px 8px;border-radius:7px;border:1px solid ${m.unlocked ? '#2b7a3d' : '#d5bd8a'};background:${m.unlocked ? '#e7f6ea' : '#fffaf0'};font-size:0.76rem;">${m.unlocked ? '✓' : '○'} ${m.icon} <b>${m.title}</b> (${m.threshold}/10 Recipes): ${m.desc}</div>`)
        .join('');
      el.kitchenBody.innerHTML =
        activeBanner +
        `<div style="font-weight:bold;font-size:0.82rem;">📖 Discovered Recipes (${sum.chef.discoveredCount}/10) · Cooked: ${sum.totalCooked} · ★ Masterpieces: ${sum.totalMasterpieces}</div>` +
        `<div style="display:flex;gap:5px;flex-wrap:wrap;">${recChips}</div>` +
        `<div style="font-weight:bold;font-size:0.82rem;margin-top:4px;">🏆 Permanent Star Chef Milestones</div>` +
        `<div style="display:flex;flex-direction:column;gap:4px;">${msList}</div>`;
    }

    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  function openHearthKitchenModal(initialTab) {
    if (!el.hearthKitchenModal || !HearthKitchen) return;
    if (initialTab) kitchenActiveTab = initialTab;
    if (el.pauseSettingsModal && !el.pauseSettingsModal.classList.contains('hidden')) {
      el.pauseSettingsModal.classList.add('hidden');
    }
    renderHearthKitchenModal();
    el.hearthKitchenModal.classList.remove('hidden');
    audio.duckMusic(true);
    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  function closeHearthKitchenModal() {
    if (!el.hearthKitchenModal || el.hearthKitchenModal.classList.contains('hidden')) return;
    el.hearthKitchenModal.classList.add('hidden');
    audio.duckMusic(false);
    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  if (el.btnHearthKitchen) el.btnHearthKitchen.onclick = () => openHearthKitchenModal('recipes');
  if (el.btnOrchardKitchen) el.btnOrchardKitchen.onclick = () => openHearthKitchenModal('recipes');
  if (el.btnKitchenClose) el.btnKitchenClose.onclick = () => closeHearthKitchenModal();

  // ==================== BRANCHING MANA TREE LABYRINTH MODAL ====================
  let labActiveTab = 'map';

  function launchLabyrinthCombat(encounter) {
    if (!encounter) return;
    closeManaLabyrinthModal();
    activeEncounterArtifactId = 'mana_labyrinth';
    if (audio && audio.playLabyrinthStep) audio.playLabyrinthStep();
    activeCombat = new Combat25D({
      customEncounter: encounter,
      artifactId: encounter.artifactId || 'mana_seed',
      tileModifiers: { enemyHpMult: 1, enemyAtkMult: 1, lootBonusPct: 35, dominantElement: 'light' },
      heroStats: LandMake.getEffectiveHeroStats(state),
      hero: state.hero,
      corral: state.corral,
      golem: state.golem,
      storyGuest: LandMake.getStoryGuestProfile(state),
      orchard: state.orchard,
      alchemySatchel: state.alchemySatchel,
      spellGrimoire: state.spellGrimoire,
      bossSouls: state.bossSouls,
      bondParlor: state.bondParlor,
      geoAcademy: state.geoAcademy,
      niccoloBazaar: state.niccoloBazaar,
      spiritCoins: state.spiritCoins || 0,
      coopEnabled: state.coopEnabled,
      feelSettings: state.feelSettings,
      worldTier: state.worldTier || 1,
      worldCycle: state.worldCycle || 1,
      instrumentTuning: state.instrumentTuning || {},
      activeAllyMode: state.activeAllyMode || 'pet',
      ngPlusMode: state.ngPlusMode || 'normal',
      questTitle: encounter.title,
      questNpc: `🌳 Mana Tree Labyrinth Tier ${encounter.labyrinthTier}/7`,
      onRumble: (d, s, w) => gamepadUI && gamepadUI.rumble(d, s, w),
      audio,
    });
    if (!renderer) renderer = new WatercolorRenderer(el.canvas);
    keysDown.clear();
    switchScreen('combat');
  }

  function renderManaLabyrinthModal() {
    if (!el.manaLabyrinthModal || !ManaLabyrinth || !LandMake.summarizeManaLabyrinth) return;
    const sum = LandMake.summarizeManaLabyrinth(state);
    if (!sum) return;

    if (el.labSummary) {
      el.labSummary.innerHTML =
        `🌸 Astral Petals: <b>${sum.astralPetals}</b> · Clears: <b>${sum.totalClears}</b> · Best Tier: <b>T${sum.bestTier}/7</b> · ` +
        `Permanent Mastery: <b>+${sum.masteryBonuses.atkBonus} ATK, +${sum.masteryBonuses.defBonus} DEF, +${sum.masteryBonuses.hpBonus} HP, +${Math.round(sum.masteryBonuses.stMultBonus * 100)}% ST</b>`;
    }

    if (el.labTabs) {
      const tabs = [
        { id: 'map', label: sum.activeRun ? `🌳 Active Expedition (T${sum.activeRun.currentTier}/7)` : '🌳 New Expedition' },
        { id: 'mastery', label: `🌸 Astral Mastery (${sum.masteryBonuses.totalMasteryLevels}/18 · 🌸 ${sum.astralPetals})` },
      ];
      el.labTabs.innerHTML = tabs
        .map((t) => `<button class="btn ${labActiveTab === t.id ? 'btn-primary' : ''}" data-lab-tab="${t.id}" style="padding:4px 10px;font-size:0.78rem;">${t.label}</button>`)
        .join('');
      el.labTabs.querySelectorAll('button').forEach((btn) => {
        btn.onclick = () => {
          labActiveTab = btn.dataset.labTab || 'map';
          renderManaLabyrinthModal();
        };
      });
    }

    if (!el.labBody) return;

    if (labActiveTab === 'mastery') {
      const mCards = sum.masteryNodes
        .map((m) => {
          const canBuy = !m.maxed && sum.astralPetals >= m.nextCost;
          return (
            `<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;padding:8px 10px;border-radius:9px;border:1.5px solid ${m.maxed ? '#3e7c47' : '#c99d4b'};background:${m.maxed ? '#e7f6ea' : '#fffdf6'};font-size:0.79rem;">` +
            `<div><b>${m.icon} ${m.name}</b> <span style="font-size:0.72rem;padding:1px 6px;border-radius:5px;background:#2d2018;color:#ffe066;">Lv.${m.level}/${m.maxLevel}</span><br>` +
            `<span class="muted">${m.perLevelDesc}</span></div>` +
            (m.maxed
              ? `<span style="color:#2b7a3d;font-weight:bold;font-size:0.76rem;">★ MAXED</span>`
              : `<button class="btn ${canBuy ? 'btn-primary' : ''} lab-mastery-btn" data-m-id="${m.id}" style="padding:5px 11px;font-size:0.75rem;">🌸 Upgrade (${m.nextCost} Petals)</button>`) +
            `</div>`
          );
        })
        .join('');
      el.labBody.innerHTML = `<div style="display:flex;flex-direction:column;gap:6px;">${mCards}</div>`;
      el.labBody.querySelectorAll('.lab-mastery-btn').forEach((btn) => {
        btn.onclick = () => {
          const res = LandMake.upgradeLabyrinthMastery(state, btn.dataset.mId);
          if (res.ok) {
            if (audio && audio.playAstralMastery) audio.playAstralMastery();
            showToast(`🌳 Awakened ${res.node.icon} ${res.node.name} Lv.${res.level}!`);
            autoSave();
            renderTopStatus();
            if (screen === 'home') renderHomeHub();
            renderManaLabyrinthModal();
          } else {
            showToast(res.reason);
          }
        };
      });
      if (gamepadUI) gamepadUI.syncFocusAfterRender();
      return;
    }

    // Expedition Map Tab
    const run = sum.activeRun;
    if (!run) {
      el.labBody.innerHTML =
        `<div style="padding:16px;border-radius:11px;border:2px solid #5f9e6d;background:linear-gradient(135deg,#1d3326,#1b2638);color:#fff8ec;text-align:center;">` +
        `<div style="font-size:1.05rem;font-weight:bold;margin-bottom:6px;">🌳 Enter the 7-Tier Branching Mana Tree Labyrinth</div>` +
        `<div style="font-size:0.8rem;color:#d6f5df;margin-bottom:12px;">Chart your own path through Combat, Elemental Shrines, Peddler Camps, Cursed Relic Altars, a Tier-4 Guardian Mini-Boss, and the Tier-7 Astral Heart Boss!<br>Run HP persists across rooms (15% Mana Dew recovery). Safe Retreat banks 100% Petals; Defeat salvages 50%.</div>` +
        `<button id="btn-lab-start-run" class="btn btn-primary" style="font-size:0.9rem;padding:8px 18px;">🌳 Begin New Labyrinth Expedition</button>` +
        `</div>`;
      const startBtn = document.getElementById('btn-lab-start-run');
      if (startBtn) {
        startBtn.onclick = () => {
          LandMake.startLabyrinthRun(state);
          if (audio && audio.playLabyrinthStep) audio.playLabyrinthStep();
          autoSave();
          renderManaLabyrinthModal();
        };
      }
      if (gamepadUI) gamepadUI.syncFocusAfterRender();
      return;
    }

    // Build SVG Branching Edges + Clickable Node Overlay
    const nodeById = Object.fromEntries(run.nodes.map((n) => [n.id, n]));
    const reachableSet = new Set(sum.reachableNodeIds || []);
    const svgLines = [];
    for (const n of run.nodes) {
      for (const nextId of n.nextIds || []) {
        const tgt = nodeById[nextId];
        if (!tgt) continue;
        const activeEdge = n.id === run.currentNodeId && reachableSet.has(tgt.id);
        const clearedEdge = n.cleared && tgt.cleared;
        svgLines.push(
          `<line x1="${n.xPct}%" y1="${n.yPct}%" x2="${tgt.xPct}%" y2="${tgt.yPct}%" stroke="${activeEdge ? '#ffe066' : clearedEdge ? '#69db7c' : 'rgba(214,230,210,0.34)'}" stroke-width="${activeEdge ? 3.2 : 1.8}" stroke-dasharray="${activeEdge ? '6 4' : ''}" />`
        );
      }
    }

    const nodeBtnsHtml = run.nodes
      .map((n) => {
        const isReachable = reachableSet.has(n.id);
        const isCurrent = n.id === run.currentNodeId;
        const bg = n.cleared ? '#2e6f40' : isReachable ? '#3b2b1a' : '#1b222e';
        const border = isCurrent ? '#ffe066' : isReachable ? n.color : n.cleared ? '#69db7c' : '#4a5568';
        return (
          `<button class="lab-node-btn" data-node-id="${n.id}" ${isReachable ? '' : 'disabled'} title="Tier ${n.tier}: ${n.label}" ` +
          `style="position:absolute;left:${n.xPct}%;top:${n.yPct}%;transform:translate(-50%,-50%);width:42px;height:42px;border-radius:50%;border:2.5px solid ${border};background:${bg};color:#fff8ec;font-size:1rem;cursor:${isReachable ? 'pointer' : 'default'};box-shadow:${isReachable ? `0 0 12px ${n.color}` : 'none'};opacity:${isReachable || n.cleared || isCurrent ? 1 : 0.55};display:grid;place-items:center;padding:0;">` +
          `${n.cleared ? '✓' : n.icon}` +
          `</button>`
        );
      })
      .join('');

    const boonsBadges = (run.boons || []).map((id) => {
      const b = ManaLabyrinth.BOON_BY_ID[id];
      return b ? `<span style="padding:2px 6px;border-radius:6px;background:#243b2c;border:1px solid ${b.color};color:#e9fff1;font-size:0.7rem;">${b.icon} ${b.name}</span>` : '';
    }).join('');
    const cursesBadges = (run.curses || []).map((id) => {
      const c = ManaLabyrinth.CURSE_BY_ID[id];
      return c ? `<span style="padding:2px 6px;border-radius:6px;background:#3a1d32;border:1px solid ${c.color};color:#ffd9f2;font-size:0.7rem;">${c.icon} ${c.name}</span>` : '';
    }).join('');

    const runHudBar =
      `<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;padding:8px 10px;border-radius:9px;border:1.5px solid #5f9e6d;background:#1a2b24;color:#fff8ec;font-size:0.78rem;">` +
      `<div>❤ Run HP: <b>${run.runHp}/${run.runMaxHp}</b> · 🌸 Pocket Petals: <b>${run.earnedPetals}</b> · 🪙 Pocket Gold: <b>${run.earnedGold}g</b> · Tier <b>${run.currentTier}/7</b></div>` +
      `<button id="btn-lab-retreat" class="btn" style="padding:3px 9px;font-size:0.73rem;">🏃 Retreat &amp; Bank 100%</button>` +
      `</div>` +
      `<div style="display:flex;gap:4px;flex-wrap:wrap;">${boonsBadges}${cursesBadges}</div>`;

    // Pending Event or Boon Draft Panel
    let eventPanelHtml = '';
    if (run.pendingDraft) {
      const draftCards = run.pendingDraft
        .map((bId) => {
          const b = ManaLabyrinth.BOON_BY_ID[bId];
          if (!b) return '';
          return `<button class="btn btn-primary lab-pick-boon" data-boon-id="${b.id}" style="text-align:left;padding:8px 10px;border-color:${b.color};"><b>${b.icon} ${b.name}</b><br><span style="font-size:0.74rem;font-weight:normal;">${b.desc}</span></button>`;
        })
        .join('');
      eventPanelHtml =
        `<div style="padding:10px;border-radius:10px;border:2px solid #ffe066;background:#241c34;color:#fff8ec;">` +
        `<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:7px;">` +
        `<b>✨ Draft 1 Astral Boon</b>` +
        (run.rerollsLeft > 0 ? `<button id="btn-lab-reroll" class="btn" style="padding:3px 9px;font-size:0.74rem;">🎲 Reroll (${run.rerollsLeft})</button>` : '') +
        `</div>` +
        `<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:7px;">${draftCards}</div>` +
        `</div>`;
    } else if (run.pendingEvent) {
      const ev = run.pendingEvent;
      if (ev.kind === 'shrine') {
        eventPanelHtml =
          `<div style="padding:10px;border-radius:10px;border:2px solid #72efdd;background:#1a2e33;color:#fff8ec;">` +
          `<b>✨ Elemental Mana Shrine</b> — Choose a blessing:` +
          `<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px;">` +
          `<button id="btn-lab-shrine-heal" class="btn btn-primary">💚 Channel Shrine Heal (45%+ HP)</button>` +
          `<button id="btn-lab-shrine-boon" class="btn btn-primary">✨ Draft an Astral Boon</button>` +
          `</div></div>`;
      } else if (ev.kind === 'cursed_altar') {
        const cDef = ManaLabyrinth.CURSE_BY_ID[ev.curseId];
        eventPanelHtml =
          `<div style="padding:10px;border-radius:10px;border:2px solid #c77dff;background:#2d1633;color:#fff8ec;">` +
          `<b>🩸 Cursed Relic Altar: ${cDef.icon} ${cDef.name}</b><br>` +
          `<span style="color:#98f5e1;font-size:0.78rem;">Upside: ${cDef.upside} (+2 Instant 🌸 Petals)</span><br>` +
          `<span style="color:#ff9aa2;font-size:0.78rem;">Drawback: ${cDef.drawback}</span>` +
          `<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px;">` +
          `<button id="btn-lab-curse-accept" class="btn btn-primary">🩸 Embrace Curse (+2 Petals)</button>` +
          `<button id="btn-lab-curse-decline" class="btn">🕊 Decline &amp; Continue Safely</button>` +
          `</div></div>`;
      } else if (ev.kind === 'camp') {
        eventPanelHtml =
          `<div style="padding:10px;border-radius:10px;border:2px solid #f4c95d;background:#2e2418;color:#fff8ec;">` +
          `<b>⛺ Wandering Labyrinth Peddler Camp</b> (Gold: <b>${state.gold}g</b>)` +
          `<div style="display:flex;gap:7px;flex-wrap:wrap;margin-top:8px;">` +
          `<button id="btn-lab-camp-tonic" class="btn btn-primary" ${ev.boughtTonic ? 'disabled' : ''}>🧪 Healing Tonic (35g · +55% HP)</button>` +
          `<button id="btn-lab-camp-boon" class="btn btn-primary" ${ev.boughtBoon ? 'disabled' : ''}>📜 Boon Scroll (55g)</button>` +
          `<button id="btn-lab-camp-purify" class="btn" ${run.curses.length === 0 ? 'disabled' : ''}>✨ Purify Curse (45g)</button>` +
          `<button id="btn-lab-camp-leave" class="btn">🚶 Leave Camp</button>` +
          `</div></div>`;
      }
    }

    const mapCanvasHtml =
      `<div style="position:relative;width:100%;height:230px;border-radius:11px;border:2px solid #5f9e6d;background:radial-gradient(circle at 50% 45%,#203c2c,#141d26);overflow:hidden;">` +
      `<svg width="100%" height="100%" style="position:absolute;inset:0;pointer-events:none;">${svgLines.join('')}</svg>` +
      nodeBtnsHtml +
      `<div style="position:absolute;bottom:5px;left:10px;right:10px;display:flex;justify-content:space-between;font-size:0.68rem;color:#c7e5cf;pointer-events:none;">` +
      `<span>T1 Entry</span><span>T2</span><span>T3</span><span>T4 Mini-Boss</span><span>T5</span><span>T6</span><span>T7 Heart Boss</span>` +
      `</div>` +
      `</div>`;

    el.labBody.innerHTML = runHudBar + eventPanelHtml + mapCanvasHtml;

    const btnRetreat = document.getElementById('btn-lab-retreat');
    if (btnRetreat) {
      btnRetreat.onclick = () => {
        const res = LandMake.retreatLabyrinthRun(state);
        if (res.ok) {
          showToast(`🌳 Safe Retreat! Banked +${res.bankedPetals} 🌸 Astral Petals & +${res.bankedGold}g!`);
          autoSave();
          renderTopStatus();
          if (screen === 'home') renderHomeHub();
          renderManaLabyrinthModal();
        }
      };
    }

    el.labBody.querySelectorAll('.lab-node-btn').forEach((btn) => {
      btn.onclick = () => {
        const res = LandMake.enterLabyrinthNode(state, btn.dataset.nodeId);
        if (!res.ok) { showToast(res.reason); return; }
        if (res.requiresCombat && res.encounter) {
          autoSave();
          launchLabyrinthCombat(res.encounter);
          return;
        }
        if (audio && audio.playLabyrinthStep) audio.playLabyrinthStep();
        if (res.sanctuaryHeal) {
          showToast(`🌿 Rest Sanctuary: +${res.sanctuaryHeal} HP & +${res.sanctuaryPetals} 🌸 Petals!`);
        }
        autoSave();
        renderManaLabyrinthModal();
      };
    });

    el.labBody.querySelectorAll('.lab-pick-boon').forEach((btn) => {
      btn.onclick = () => {
        const res = LandMake.resolveLabyrinthEvent(state, 'pick_boon', btn.dataset.boonId);
        if (res.ok) {
          if (audio && audio.playAstralMastery) audio.playAstralMastery();
          showToast(`✨ Drafted ${res.pickedBoon.icon} ${res.pickedBoon.name}!`);
          autoSave();
          renderManaLabyrinthModal();
        } else showToast(res.reason);
      };
    });
    const bReroll = document.getElementById('btn-lab-reroll');
    if (bReroll) bReroll.onclick = () => { LandMake.resolveLabyrinthEvent(state, 'reroll_draft'); audio.playSwap(); autoSave(); renderManaLabyrinthModal(); };
    const bShHeal = document.getElementById('btn-lab-shrine-heal');
    if (bShHeal) bShHeal.onclick = () => { const r = LandMake.resolveLabyrinthEvent(state, 'shrine_heal'); if (r.ok) { audio.playHeal(); showToast(`💚 Shrine healed +${r.healed} HP!`); autoSave(); renderManaLabyrinthModal(); } };
    const bShBoon = document.getElementById('btn-lab-shrine-boon');
    if (bShBoon) bShBoon.onclick = () => { LandMake.resolveLabyrinthEvent(state, 'shrine_boon'); audio.playCard(); autoSave(); renderManaLabyrinthModal(); };
    const bCuAcc = document.getElementById('btn-lab-curse-accept');
    if (bCuAcc) bCuAcc.onclick = () => { const r = LandMake.resolveLabyrinthEvent(state, 'accept_curse'); if (r.ok) { if (audio.playCurseAccept) audio.playCurseAccept(); showToast(`🩸 Embraced ${r.acceptedCurse.name} (+2 🌸 Petals)!`); autoSave(); renderManaLabyrinthModal(); } };
    const bCuDec = document.getElementById('btn-lab-curse-decline');
    if (bCuDec) bCuDec.onclick = () => { LandMake.resolveLabyrinthEvent(state, 'decline_curse'); audio.playSwap(); autoSave(); renderManaLabyrinthModal(); };
    const bCampT = document.getElementById('btn-lab-camp-tonic');
    if (bCampT) bCampT.onclick = () => { const r = LandMake.resolveLabyrinthEvent(state, 'camp_tonic'); if (r.ok) { audio.playHeal(); showToast(`🧪 Drank Tonic (+${r.healed} HP)!`); autoSave(); renderTopStatus(); renderManaLabyrinthModal(); } else showToast(r.reason); };
    const bCampB = document.getElementById('btn-lab-camp-boon');
    if (bCampB) bCampB.onclick = () => { const r = LandMake.resolveLabyrinthEvent(state, 'camp_boon'); if (r.ok) { audio.playBuy(); autoSave(); renderTopStatus(); renderManaLabyrinthModal(); } else showToast(r.reason); };
    const bCampP = document.getElementById('btn-lab-camp-purify');
    if (bCampP) bCampP.onclick = () => { const r = LandMake.resolveLabyrinthEvent(state, 'camp_purify'); if (r.ok) { audio.playHeal(); showToast(`✨ Purified ${r.purifiedCurse.name}!`); autoSave(); renderTopStatus(); renderManaLabyrinthModal(); } else showToast(r.reason); };
    const bCampL = document.getElementById('btn-lab-camp-leave');
    if (bCampL) bCampL.onclick = () => { LandMake.resolveLabyrinthEvent(state, 'camp_leave'); audio.playSwap(); autoSave(); renderManaLabyrinthModal(); };

    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  function openManaLabyrinthModal(initialTab) {
    if (!el.manaLabyrinthModal || !ManaLabyrinth) return;
    if (initialTab) labActiveTab = initialTab;
    if (el.pauseSettingsModal && !el.pauseSettingsModal.classList.contains('hidden')) {
      el.pauseSettingsModal.classList.add('hidden');
    }
    renderManaLabyrinthModal();
    el.manaLabyrinthModal.classList.remove('hidden');
    audio.duckMusic(true);
    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  function closeManaLabyrinthModal() {
    if (!el.manaLabyrinthModal || el.manaLabyrinthModal.classList.contains('hidden')) return;
    el.manaLabyrinthModal.classList.add('hidden');
    audio.duckMusic(false);
    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  if (el.btnManaLabyrinth) el.btnManaLabyrinth.onclick = () => openManaLabyrinthModal('map');
  if (el.btnLabClose) el.btnLabClose.onclick = () => closeManaLabyrinthModal();

  // ==================== WEAPON AWAKENING ART TREES MODAL ====================
  let awSelectedClassId = 'sword';

  function renderWeaponAwakeningModal() {
    if (!el.weaponAwakeningModal || !WeaponAwakening || !LandMake.summarizeWeaponAwakening) return;
    const sum = LandMake.summarizeWeaponAwakening(state);
    if (!sum) return;
    if (!sum.weapons[awSelectedClassId]) awSelectedClassId = (state.hero && state.hero.weapon && state.hero.weapon.classId) || 'sword';
    const wInfo = sum.weapons[awSelectedClassId];
    const ga = sum.grandArms;

    if (el.awSummary) {
      el.awSummary.innerHTML =
        `${wInfo.icon} <b>${wInfo.name}</b> (Mastery Lv.${wInfo.masteryLv}) · ` +
        `Awakening Points: <b>⚡ ${wInfo.apRemaining} Free</b> (${wInfo.apSpent}/${wInfo.apBudget} Spent · Max 6) · ` +
        `Active Path: <b>${wInfo.profile.pathIcon} ${wInfo.profile.pathName}</b>`;
    }

    if (el.awWeaponTabs) {
      el.awWeaponTabs.innerHTML = WeaponAwakening.WEAPON_IDS
        .map((cid) => {
          const w = sum.weapons[cid];
          const eqMark = state.hero && state.hero.weapon && state.hero.weapon.classId === cid ? ' ★' : '';
          return `<button class="btn ${awSelectedClassId === cid ? 'btn-primary' : ''}" data-aw-cid="${cid}" style="padding:4px 9px;font-size:0.76rem;">${w.icon} ${w.name.split(' ').slice(-1)[0]}${eqMark} (${w.apSpent}/6)</button>`;
        })
        .join('') +
        `<button id="btn-aw-respec" class="btn" style="margin-left:auto;padding:4px 9px;font-size:0.75rem;">↩ Free Respec (${wInfo.apSpent} AP)</button>`;
      el.awWeaponTabs.querySelectorAll('button[data-aw-cid]').forEach((btn) => {
        btn.onclick = () => {
          awSelectedClassId = btn.dataset.awCid;
          renderWeaponAwakeningModal();
        };
      });
      const respecBtn = document.getElementById('btn-aw-respec');
      if (respecBtn) {
        respecBtn.onclick = () => {
          if (wInfo.apSpent === 0) { showToast('No Awakening Points spent on this weapon yet.'); return; }
          const res = LandMake.respecWeaponAwakening(state, awSelectedClassId);
          if (res.ok) {
            if (audio && audio.playAwakeningRespec) audio.playAwakeningRespec();
            showToast(`↩ Refunded ${res.refunded} AP for ${wInfo.name}!`);
            autoSave();
            renderTopStatus();
            if (screen === 'home') renderHomeHub();
            renderWeaponAwakeningModal();
          }
        };
      }
    }

    if (el.awBody) {
      const pathCards = wInfo.paths
        .map((p) => {
          const nodeList = p.nodes
            .map((n) => {
              const prevUnlocked = n.tier === 1 || p.nodes.some((x) => x.tier === n.tier - 1 && x.unlocked);
              const canUnlock = !n.unlocked && prevUnlocked && wInfo.apRemaining >= 1;
              return (
                `<div style="padding:7px 9px;border-radius:8px;border:1.5px solid ${n.unlocked ? p.color : '#cbb894'};background:${n.unlocked ? 'rgba(42,30,52,0.92)' : '#fffdf6'};color:${n.unlocked ? '#fff8ec' : '#3d2c1e'};font-size:0.77rem;">` +
                `<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">` +
                `<b>T${n.tier} · ${n.name}${n.finisher ? ' ★' : ''}</b>` +
                (n.unlocked
                  ? `<span style="color:${p.color};font-weight:bold;font-size:0.72rem;">✓ Awakened</span>`
                  : `<button class="btn ${canUnlock ? 'btn-primary' : ''} aw-unlock-btn" data-node-id="${n.id}" style="padding:2px 8px;font-size:0.71rem;">⚡ Awaken (1 AP)</button>`) +
                `</div>` +
                `<div style="margin-top:3px;font-size:0.73rem;opacity:${n.unlocked ? 0.92 : 0.8};">${n.desc}</div>` +
                `</div>`
              );
            })
            .join('');
          return (
            `<div style="padding:10px;border-radius:10px;border:2px solid ${p.active ? p.color : '#d5bd8a'};background:${p.active ? '#fff9ea' : '#f8f2e4'};">` +
            `<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px;">` +
            `<div><b>${p.icon} ${p.name}</b><br><span class="muted" style="font-size:0.73rem;">${p.desc}</span></div>` +
            (p.active
              ? `<span style="background:#2b7a3d;color:#fff;padding:2px 8px;border-radius:999px;font-size:0.71rem;font-weight:bold;white-space:nowrap;">★ ACTIVE</span>`
              : `<button class="btn btn-primary aw-set-path-btn" data-path-id="${p.id}" style="padding:3px 9px;font-size:0.72rem;white-space:nowrap;">Activate Path</button>`) +
            `</div>` +
            `<div style="display:flex;flex-direction:column;gap:6px;">${nodeList}</div>` +
            `</div>`
          );
        })
        .join('');
      el.awBody.innerHTML = `<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">${pathCards}</div>`;

      el.awBody.querySelectorAll('.aw-unlock-btn').forEach((btn) => {
        btn.onclick = () => {
          const res = LandMake.unlockWeaponAwakeningNode(state, awSelectedClassId, btn.dataset.nodeId);
          if (res.ok) {
            if (audio && audio.playAwakeningUnlock) audio.playAwakeningUnlock();
            showToast(`⚡ Awakened ${res.node.name} (${res.path.name} T${res.node.tier})!`);
            if (res.newlyUnlockedMilestones && res.newlyUnlockedMilestones.length > 0) {
              const m = res.newlyUnlockedMilestones[0];
              showToast(`${m.icon} Grand Arms Master: ${m.title}! ${m.desc}`);
            }
            autoSave();
            renderTopStatus();
            if (screen === 'home') renderHomeHub();
            renderWeaponAwakeningModal();
          } else {
            showToast(res.reason);
          }
        };
      });
      el.awBody.querySelectorAll('.aw-set-path-btn').forEach((btn) => {
        btn.onclick = () => {
          const res = LandMake.setWeaponAwakeningPath(state, awSelectedClassId, btn.dataset.pathId);
          if (res.ok) {
            if (audio && audio.playSwap) audio.playSwap();
            showToast(`${res.path.icon} Activated ${res.path.name} for ${wInfo.name}!`);
            autoSave();
            renderTopStatus();
            if (screen === 'home') renderHomeHub();
            renderWeaponAwakeningModal();
          }
        };
      });
    }

    if (el.awGrandBar) {
      const msChips = sum.milestones
        .map(
          (m) =>
            `<span style="display:inline-block;padding:2px 7px;margin:2px 4px 0 0;border-radius:7px;border:1px solid ${m.unlocked ? '#2b7a3d' : '#d5bd8a'};background:${m.unlocked ? '#e7f6ea' : '#fffdf7'};font-size:0.72rem;">` +
            `${m.unlocked ? '✓' : '○'} ${m.icon} <b>${m.title}</b> (${m.threshold}/36): +${m.bonusAtk} ATK, +${Math.round(m.bonusStMult * 100)}% ST, +${m.masteryXpBonusPct}% Mastery XP` +
            `</span>`
        )
        .join('');
      el.awGrandBar.innerHTML =
        `<div><b>🏆 Grand Arms Master:</b> <b>${ga.totalUnlocked}/36</b> Awakening Nodes Unlocked (${ga.icon} ${ga.title})</div>` +
        `<div style="margin-top:3px;">${msChips}</div>`;
    }

    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  function openWeaponAwakeningModal(classId) {
    if (!el.weaponAwakeningModal || !WeaponAwakening) return;
    awSelectedClassId = classId || (state.hero && state.hero.weapon && state.hero.weapon.classId) || 'sword';
    if (el.pauseSettingsModal && !el.pauseSettingsModal.classList.contains('hidden')) {
      el.pauseSettingsModal.classList.add('hidden');
    }
    renderWeaponAwakeningModal();
    el.weaponAwakeningModal.classList.remove('hidden');
    audio.duckMusic(true);
    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  function closeWeaponAwakeningModal() {
    if (!el.weaponAwakeningModal || el.weaponAwakeningModal.classList.contains('hidden')) return;
    el.weaponAwakeningModal.classList.add('hidden');
    audio.duckMusic(false);
    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  if (el.btnWeaponAwakening) el.btnWeaponAwakening.onclick = () => openWeaponAwakeningModal();
  if (el.btnAwClose) el.btnAwClose.onclick = () => closeWeaponAwakeningModal();

  // ==================== 8-SPIRIT RESONANCE SANCTUARY MODAL ====================
  let sanctActiveTab = 'harmony';
  let sanctSelectedSpirit = 'wisp';
  let sanctPlayedNotes = [];

  function playSanctuaryMotifPreview(spiritId) {
    if (!SpiritSanctuary) return;
    const motif = SpiritSanctuary.getSpiritMotif(spiritId);
    motif.forEach((nIdx, i) => {
      setTimeout(() => {
        if (audio && audio.playSanctuaryNote) audio.playSanctuaryNote(nIdx);
        const btn = document.querySelector(`.sanct-chime-btn[data-note-idx="${nIdx}"]`);
        if (btn) {
          btn.style.transform = 'scale(1.08)';
          setTimeout(() => { btn.style.transform = ''; }, 190);
        }
      }, i * 320);
    });
  }

  function handleSanctuaryNoteInput(noteIdx) {
    if (!SpiritSanctuary || !el.spiritSanctuaryModal || el.spiritSanctuaryModal.classList.contains('hidden')) return;
    if (sanctActiveTab !== 'harmony') return;
    const target = SpiritSanctuary.getSpiritMotif(sanctSelectedSpirit);
    if (audio && audio.playSanctuaryNote) audio.playSanctuaryNote(noteIdx);
    sanctPlayedNotes.push(noteIdx);
    if (sanctPlayedNotes.length >= target.length) {
      const notesCopy = sanctPlayedNotes.slice(0, target.length);
      sanctPlayedNotes = [];
      const res = LandMake.resolveSanctuaryHarmony(state, sanctSelectedSpirit, notesCopy);
      if (res.ok) {
        if (res.perfect && audio && audio.playSanctuaryPerfect) audio.playSanctuaryPerfect();
        showToast(
          res.perfect
            ? `✨ PERFECT HARMONY with ${res.spirit.icon} ${res.spirit.name}! +${res.xpGained} XP, +1 Essence & +1 ✨ Spirit Coin (Streak ${res.perfectStreak})!`
            : `🎵 Harmonized with ${res.spirit.icon} ${res.spirit.name} (${Math.round(res.accuracy * 100)}%): +${res.xpGained} XP & +1 Essence!`
        );
        if (res.newlyUnlockedMilestones && res.newlyUnlockedMilestones.length > 0) {
          const m = res.newlyUnlockedMilestones[0];
          showToast(`${m.icon} Grand Mana Harmony: ${m.title}! ${m.desc}`);
        }
        autoSave();
        renderTopStatus();
        if (screen === 'home') renderHomeHub();
        if (screen === 'overworld') renderOverworld();
      } else {
        showToast(res.reason);
      }
    }
    renderSpiritSanctuaryModal();
  }

  function renderSpiritSanctuaryModal() {
    if (!el.spiritSanctuaryModal || !SpiritSanctuary || !LandMake.summarizeSpiritSanctuary) return;
    const sum = LandMake.summarizeSpiritSanctuary(state);
    if (!sum) return;
    const gh = sum.bonuses.grandHarmony;
    const pt = sum.bonuses.patron;

    if (el.sanctSummary) {
      el.sanctSummary.innerHTML =
        `Active Patron: <b>${pt.icon} ${pt.name} Lv.${pt.level}</b> ([B] Spirit Call ×${sum.bonuses.spiritCallMult}) · ` +
        `Combined Levels: <b>${gh.totalLevels}/${gh.maxTotalLevels}</b> (${gh.icon} ${gh.title}) · ` +
        `Spirit Coins: <b>✨ ${state.spiritCoins || 0}</b> · Gold: <b>${state.gold}g</b>`;
    }

    if (el.sanctTabs) {
      const tabs = [
        { id: 'harmony', label: `🎵 Harmony Mini-Game (${sum.freeHarmonyAvailable ? 'FREE!' : '20g'})` },
        { id: 'shrine', label: `✨ 8-Spirit Shrine & Patron (${gh.totalLevels}/40)` },
        { id: 'loom', label: '🧵 Harmonic Loom & Milestones' },
      ];
      el.sanctTabs.innerHTML = tabs
        .map((t) => `<button class="btn ${sanctActiveTab === t.id ? 'btn-primary' : ''}" data-sanct-tab="${t.id}" style="padding:4px 10px;font-size:0.78rem;">${t.label}</button>`)
        .join('');
      el.sanctTabs.querySelectorAll('button').forEach((btn) => {
        btn.onclick = () => {
          sanctActiveTab = btn.dataset.sanctTab || 'harmony';
          sanctPlayedNotes = [];
          renderSpiritSanctuaryModal();
        };
      });
    }

    if (!el.sanctBody) return;

    if (sanctActiveTab === 'harmony') {
      const spInfo = sum.spirits.find((s) => s.id === sanctSelectedSpirit) || sum.spirits[0];
      const spPicker = sum.spirits
        .map((s) => `<button class="btn ${s.id === spInfo.id ? 'btn-primary' : ''} sanct-pick-sp" data-sp-id="${s.id}" style="padding:3px 8px;font-size:0.74rem;">${s.icon} ${s.name} Lv.${s.level}</button>`)
        .join('');
      const motifLabels = spInfo.motif
        .map((nIdx, i) => {
          const note = SpiritSanctuary.CHIME_NOTES[nIdx];
          const done = i < sanctPlayedNotes.length;
          const ok = done && sanctPlayedNotes[i] === nIdx;
          return `<span style="padding:3px 9px;border-radius:7px;border:1.5px solid ${note.color};background:${done ? (ok ? '#2b7a3d' : '#a83232') : '#241c34'};color:#fff8ec;font-weight:bold;font-size:0.8rem;">${note.label} [${note.key}]</span>`;
        })
        .join(' → ');
      const chimeBtns = SpiritSanctuary.CHIME_NOTES
        .map(
          (n) =>
            `<button class="btn btn-primary sanct-chime-btn" data-note-idx="${n.idx}" style="padding:12px 10px;border-color:${n.color};background:linear-gradient(135deg,#2a213b,#1d2b3c);color:#fff8ec;font-size:0.9rem;transition:transform 0.14s ease;">` +
            `<b>🎵 ${n.label}</b><br><span style="font-size:0.72rem;color:${n.color};">Key [${n.key}]</span></button>`
        )
        .join('');

      el.sanctBody.innerHTML =
        `<div style="display:flex;gap:5px;flex-wrap:wrap;">${spPicker}</div>` +
        `<div style="padding:11px 13px;border-radius:10px;border:2px solid ${spInfo.color};background:linear-gradient(135deg,#221a36,#182738);color:#fff8ec;">` +
        `<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">` +
        `<div><b>${spInfo.icon} ${spInfo.name}</b> Lv.${spInfo.level}/5 (${spInfo.xp}${spInfo.nextXp ? `/${spInfo.nextXp}` : ' MAX'} XP) · Streak: <b>${sum.perfectStreak}</b></div>` +
        `<div style="display:flex;gap:6px;flex-wrap:wrap;">` +
        `<button id="btn-sanct-listen" class="btn" style="padding:4px 10px;font-size:0.75rem;">🔊 Listen to Motif</button>` +
        `<button id="btn-sanct-quick" class="btn btn-primary" style="padding:4px 10px;font-size:0.75rem;">⚡ Quick Harmonize (${sum.freeHarmonyAvailable ? 'Free' : '20g'})</button>` +
        `</div></div>` +
        `<div style="margin:10px 0;font-size:0.8rem;"><b>Melody Motif:</b> ${motifLabels}</div>` +
        `<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;">${chimeBtns}</div>` +
        `<div style="margin-top:8px;font-size:0.74rem;color:#d6e2ff;">Play the matching chime sequence (Click or Keys <b>1–4</b>)! Perfect Harmony awards <b>+1 ✨ Spirit Coin</b>, <b>+1 ${spInfo.name} Essence</b> &amp; Streak XP!</div>` +
        `</div>`;

      el.sanctBody.querySelectorAll('.sanct-pick-sp').forEach((btn) => {
        btn.onclick = () => {
          sanctSelectedSpirit = btn.dataset.spId;
          sanctPlayedNotes = [];
          renderSpiritSanctuaryModal();
        };
      });
      el.sanctBody.querySelectorAll('.sanct-chime-btn').forEach((btn) => {
        btn.onclick = () => handleSanctuaryNoteInput(Number(btn.dataset.noteIdx));
      });
      const listenBtn = document.getElementById('btn-sanct-listen');
      if (listenBtn) listenBtn.onclick = () => playSanctuaryMotifPreview(spInfo.id);
      const quickBtn = document.getElementById('btn-sanct-quick');
      if (quickBtn) {
        quickBtn.onclick = () => {
          const res = LandMake.resolveSanctuaryHarmony(state, spInfo.id, [], { quick: true });
          if (res.ok) {
            if (audio && audio.playSpiritCharm) audio.playSpiritCharm();
            showToast(`⚡ Quick Harmonized with ${res.spirit.icon} ${res.spirit.name}: +${res.xpGained} XP & +1 Essence!`);
            autoSave();
            renderTopStatus();
            if (screen === 'home') renderHomeHub();
            renderSpiritSanctuaryModal();
          } else showToast(res.reason);
        };
      }
    } else if (sanctActiveTab === 'shrine') {
      const cards = sum.spirits
        .map(
          (s) =>
            `<div style="padding:8px 10px;border-radius:9px;border:2px solid ${s.isPatron ? s.color : '#d5bd8a'};background:${s.isPatron ? '#fff9e6' : '#fffdf6'};font-size:0.77rem;">` +
            `<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">` +
            `<b>${s.icon} ${s.name} Lv.${s.level}/5</b>` +
            (s.isPatron
              ? `<span style="background:#2b7a3d;color:#fff;padding:2px 7px;border-radius:999px;font-size:0.7rem;font-weight:bold;">★ PATRON</span>`
              : `<button class="btn btn-primary sanct-set-patron" data-sp-id="${s.id}" style="padding:2px 8px;font-size:0.71rem;">Attune Patron</button>`) +
            `</div>` +
            `<div style="margin-top:3px;color:#4b3622;">${s.passivePerLvDesc}</div>` +
            `<div class="muted" style="font-size:0.72rem;">${s.patronDesc}</div>` +
            `<div style="margin-top:5px;display:flex;justify-content:space-between;align-items:center;gap:6px;">` +
            `<span class="muted">XP: ${s.xp}${s.nextXp ? `/${s.nextXp}` : ' (MAX)'}</span>` +
            (s.level < 5
              ? `<button class="btn sanct-tribute-btn" data-sp-id="${s.id}" style="padding:2px 8px;font-size:0.71rem;">✨ Tribute (+40 XP · 1 Coin + 25g)</button>`
              : `<span style="color:#b87b00;font-weight:bold;font-size:0.71rem;">★ MAX LV.5</span>`) +
            `</div></div>`
        )
        .join('');
      el.sanctBody.innerHTML = `<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">${cards}</div>`;
      el.sanctBody.querySelectorAll('.sanct-set-patron').forEach((btn) => {
        btn.onclick = () => {
          const res = LandMake.setSanctuaryPatron(state, btn.dataset.spId);
          if (res.ok) {
            if (audio && audio.playSwap) audio.playSwap();
            showToast(`✨ Attuned Active Patron Spirit: ${res.patron.icon} ${res.patron.name} Lv.${res.level}!`);
            autoSave();
            renderTopStatus();
            if (screen === 'home') renderHomeHub();
            renderSpiritSanctuaryModal();
          }
        };
      });
      el.sanctBody.querySelectorAll('.sanct-tribute-btn').forEach((btn) => {
        btn.onclick = () => {
          const res = LandMake.offerSanctuaryTribute(state, btn.dataset.spId);
          if (res.ok) {
            if (audio && audio.playSanctuaryPerfect) audio.playSanctuaryPerfect();
            showToast(`✨ Honored ${res.spirit.icon} ${res.spirit.name} (+40 XP → Lv.${res.level})!`);
            autoSave();
            renderTopStatus();
            if (screen === 'home') renderHomeHub();
            renderSpiritSanctuaryModal();
          } else showToast(res.reason);
        };
      });
    } else {
      const loomCards = sum.spirits
        .map(
          (s) =>
            `<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;padding:6px 9px;border-radius:8px;border:1px solid ${s.color};background:#fffdf6;font-size:0.77rem;">` +
            `<span><b>${s.icon} ${s.name} Essence:</b> ${s.essenceCount}</span>` +
            `<button class="btn ${s.essenceCount >= 3 ? 'btn-primary' : ''} sanct-weave-btn" data-sp-id="${s.id}" style="padding:3px 9px;font-size:0.72rem;">🧵 Weave 3 → 1 ✨ Coin</button>` +
            `</div>`
        )
        .join('');
      const msCards = sum.milestones
        .map(
          (m) =>
            `<div style="padding:5px 8px;border-radius:7px;border:1px solid ${m.unlocked ? '#2b7a3d' : '#d5bd8a'};background:${m.unlocked ? '#e7f6ea' : '#fffaf0'};font-size:0.76rem;">` +
            `${m.unlocked ? '✓' : '○'} ${m.icon} <b>${m.title}</b> (${m.threshold}/40 Spirit Levels): ${m.desc}</div>`
        )
        .join('');
      el.sanctBody.innerHTML =
        `<div style="font-weight:bold;font-size:0.82rem;">🧵 Harmonic Loom (Weave 3 Spirit Essences → +1 ✨ Spirit Coin · Woven: ${sum.totalCoinsWoven})</div>` +
        `<div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;">${loomCards}</div>` +
        `<div style="font-weight:bold;font-size:0.82rem;margin-top:4px;">🏆 Grand Mana Harmony Milestones (${gh.totalLevels}/40)</div>` +
        `<div style="display:flex;flex-direction:column;gap:4px;">${msCards}</div>`;
      el.sanctBody.querySelectorAll('.sanct-weave-btn').forEach((btn) => {
        btn.onclick = () => {
          const res = LandMake.weaveSanctuarySpiritCoin(state, btn.dataset.spId);
          if (res.ok) {
            if (audio && audio.playSpiritWeave) audio.playSpiritWeave();
            showToast(`🧵 Wove 3× ${res.spirit.icon} ${res.spirit.name} Essence into +1 ✨ Spirit Coin!`);
            autoSave();
            renderTopStatus();
            if (screen === 'home') renderHomeHub();
            renderSpiritSanctuaryModal();
          } else showToast(res.reason);
        };
      });
    }

    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  function openSpiritSanctuaryModal(initialTab) {
    if (!el.spiritSanctuaryModal || !SpiritSanctuary) return;
    if (initialTab) sanctActiveTab = initialTab;
    sanctPlayedNotes = [];
    if (el.pauseSettingsModal && !el.pauseSettingsModal.classList.contains('hidden')) {
      el.pauseSettingsModal.classList.add('hidden');
    }
    renderSpiritSanctuaryModal();
    el.spiritSanctuaryModal.classList.remove('hidden');
    audio.duckMusic(true);
    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  function closeSpiritSanctuaryModal() {
    if (!el.spiritSanctuaryModal || el.spiritSanctuaryModal.classList.contains('hidden')) return;
    el.spiritSanctuaryModal.classList.add('hidden');
    sanctPlayedNotes = [];
    audio.duckMusic(false);
    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  if (el.btnSpiritSanctuary) el.btnSpiritSanctuary.onclick = () => openSpiritSanctuaryModal('harmony');
  if (el.btnSanctClose) el.btnSanctClose.onclick = () => closeSpiritSanctuaryModal();

  // ==================== GRAND CHRONICLE UNIFIED ALMANAC MODAL ====================
  let galmCategory = 'all';

  function jumpToAlmanacPillar(target) {
    closeGrandAlmanacModal();
    if (target === 'overworld') { switchScreen('overworld'); return; }
    if (target === 'flowchart') { openQuestFlowchartModal(); return; }
    if (target === 'world_events') { switchScreen('overworld'); openWorldEventsModal(); return; }
    if (target === 'jumi') { switchScreen('home'); openJumiWorkshopModal('sockets'); return; }
    if (target === 'kitchen') { switchScreen('home'); openHearthKitchenModal('recipes'); return; }
    if (target === 'sanctuary') { switchScreen('home'); openSpiritSanctuaryModal('harmony'); return; }
    if (target === 'awakening') { switchScreen('home'); openWeaponAwakeningModal(); return; }
    if (target === 'labyrinth') { switchScreen('home'); openManaLabyrinthModal('map'); return; }
    if (target === 'rematch') { switchScreen('home'); if (typeof openCodexModal === 'function') openCodexModal('rematch'); return; }
    if (target === 'forge_codex') { switchScreen('home'); if (el.btnForgeCodex) el.btnForgeCodex.click(); return; }
    if (target === 'orchard') { switchScreen('home'); return; }
    if (target === 'spire') { switchScreen('home'); if (el.btnEndlessSpire) el.btnEndlessSpire.click(); return; }
    if (target === 'guild_hall') { switchScreen('home'); openGuildHallModal('contracts'); return; }
    if (target === 'pet_colosseum') { switchScreen('home'); openPetColosseumModal('hatchery'); return; }
    if (target === 'home_estate') { switchScreen('home'); openHomeEstateModal('diorama'); return; }
    if (target === 'arcana_grimoire') { switchScreen('home'); openArcanaGrimoireModal('deck'); return; }
    if (target === 'skyship_fleet') { switchScreen('home'); openSkyshipFleetModal('chart'); return; }
    if (target === 'alchemy_satchel') { switchScreen('home'); openAlchemySatchelModal('elixirs'); return; }
    if (target === 'village_theater') { switchScreen('home'); openVillageTheaterModal('square'); return; }
    if (target === 'concert_hall') { switchScreen('home'); openConcertHallModal('sequencer'); return; }
    if (target === 'star_forge') { switchScreen('home'); openStarForgeModal('forge'); return; }
    if (target === 'hall_of_fame') { switchScreen('home'); openHallOfFameModal('titles'); return; }
    if (target === 'fishing_pier') { switchScreen('home'); openFishingPierModal('cast'); return; }
    if (target === 'seasonal_festivals') { switchScreen('home'); openSeasonalFestivalsModal('grounds'); return; }
    if (target === 'combo_trials') { switchScreen('home'); openComboTrialsModal('all'); return; }
  }

  function renderGrandAlmanacModal() {
    if (!el.grandAlmanacModal || !GrandAlmanac || !LandMake.summarizeGrandAlmanac) return;
    const sum = LandMake.summarizeGrandAlmanac(state);
    if (!sum) return;

    if (el.galmSummary) {
      const spotP = sum.nextRecommendedPillar;
      const nextC = sum.nextCrownTier;
      const spotlightHtml = spotP
        ? `<div style="margin-top:6px;padding:6px 9px;border-radius:8px;border:1.5px solid #e0a526;background:linear-gradient(180deg,#fff9e6,#fff2cc);display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;font-size:0.75rem;">` +
          `<span>🎯 <b>Fastest Path${nextC ? ` to ${nextC.icon} ${nextC.pctThreshold}% Crown` : ''}:</b> ${spotP.icon} <b>${spotP.name}</b> (${spotP.current}/${spotP.max} · ${spotP.pct}%)</span>` +
          `<button class="btn btn-primary galm-spotlight-jump" data-jump="${spotP.jumpTarget}" style="padding:2px 9px;font-size:0.72rem;">↗ Go to ${spotP.jumpLabel}</button>` +
          `</div>`
        : `<div style="margin-top:6px;padding:6px 9px;border-radius:8px;border:1.5px solid #2b7a3d;background:#ebfbee;font-size:0.75rem;">👑 <b>100% Grand Chronicle Mastered!</b> Every single pillar across all of Fa'Diel is complete!</div>`;
      el.galmSummary.innerHTML =
        `Total Chronicle Completion: <b>${sum.totalPct}%</b> (${sum.completedPillars}/${sum.totalPillars} Pillars Mastered) · ` +
        `Title: <b>${sum.bonuses.icon} ${sum.bonuses.title}</b> · ` +
        `Active Crown Bonus: <b>+${sum.bonuses.bonusAtk} ATK, +${sum.bonuses.bonusHp} HP, +${sum.bonuses.bonusLootPct}% Loot${sum.bonuses.bonusCrit ? `, +${Math.round(sum.bonuses.bonusCrit * 100)}% Crit` : ''}</b>` +
        spotlightHtml;
      const spotBtn = el.galmSummary.querySelector('.galm-spotlight-jump');
      if (spotBtn) spotBtn.onclick = () => jumpToAlmanacPillar(spotBtn.dataset.jump);
    }

    if (el.galmCrownBar) {
      el.galmCrownBar.innerHTML = sum.tiers
        .map(
          (t) =>
            `<div style="padding:7px 8px;border-radius:9px;border:2px solid ${t.claimed ? '#2b7a3d' : t.claimable ? '#e6a817' : '#d5bd8a'};background:${t.claimed ? '#e7f6ea' : t.claimable ? '#fff4cc' : '#fffdf6'};font-size:0.73rem;">` +
            `<div style="font-weight:bold;">${t.icon} ${t.pctThreshold}% · ${t.title}</div>` +
            `<div class="muted" style="font-size:0.69rem;margin:2px 0 5px;">${t.desc}</div>` +
            (t.claimed
              ? `<span style="color:#2b7a3d;font-weight:bold;">✓ Claimed</span>`
              : t.claimable
                ? `<button class="btn btn-primary galm-claim-btn" data-tier-id="${t.id}" style="padding:2px 8px;font-size:0.71rem;width:100%;">👑 Claim Crown!</button>`
                : `<span class="muted">Reach ${t.pctThreshold}%</span>`) +
            `</div>`
        )
        .join('');
      el.galmCrownBar.querySelectorAll('.galm-claim-btn').forEach((btn) => {
        btn.onclick = () => {
          const res = LandMake.claimGrandCrownTier(state, btn.dataset.tierId);
          if (res.ok) {
            if (audio && audio.playCrownMilestone) audio.playCrownMilestone();
            showToast(`${res.tier.icon} Claimed ${res.tier.title}! ${res.tier.desc}`);
            autoSave();
            renderTopStatus();
            if (screen === 'home') renderHomeHub();
            renderGrandAlmanacModal();
          } else showToast(res.reason);
        };
      });
    }

    if (el.galmFilters) {
      el.galmFilters.innerHTML = sum.categories
        .map((c) => `<button class="btn ${galmCategory === c.id ? 'btn-primary' : ''}" data-galm-cat="${c.id}" style="padding:3px 9px;font-size:0.75rem;">${c.label}</button>`)
        .join('');
      el.galmFilters.querySelectorAll('button').forEach((btn) => {
        btn.onclick = () => {
          galmCategory = btn.dataset.galmCat || 'all';
          renderGrandAlmanacModal();
        };
      });
    }

    if (el.galmBody) {
      if (galmCategory === 'diploma' && GrandAlmanac.buildDiplomaSvg) {
        const dip = sum.diploma || GrandAlmanac.buildDiplomaData(state);
        const svgStr = GrandAlmanac.buildDiplomaSvg(dip);
        const radarHtml = sum.radarSvg
          ? `<div style="display:flex;gap:12px;flex-wrap:wrap;align-items:center;justify-content:center;padding:10px;border-radius:12px;border:1.5px solid #d5bd8a;background:#fffdf6;margin-bottom:10px;">` +
              `<div style="flex:0 0 280px;">${sum.radarSvg}</div>` +
              `<div style="flex:1;min-width:220px;display:flex;flex-direction:column;gap:5px;">` +
                `<div style="font-weight:bold;font-size:0.86rem;">🕸 5-Axis Mastery Radar (25 Pillars · 5 per Axis)</div>` +
                (sum.radarAxes || []).map((ax) =>
                  `<div style="font-size:0.75rem;display:flex;justify-content:space-between;align-items:center;padding:4px 8px;border-radius:7px;border-left:4px solid ${ax.color};background:rgba(160,120,60,0.08);">` +
                    `<span>${ax.icon} <b>${ax.label}</b> (${ax.completedCount}/${ax.totalCount})</span>` +
                    `<b>${ax.pct}%</b>` +
                  `</div>`
                ).join('') +
              `</div>` +
            `</div>`
          : '';
        el.galmBody.innerHTML =
          `<div style="grid-column:1 / -1;">` +
          radarHtml +
          `<div style="border-radius:12px;overflow:hidden;box-shadow:0 6px 18px rgba(48,30,14,0.18);margin-bottom:9px;">${svgStr}</div>` +
          `<div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center;">` +
          `<button id="btn-galm-copy-diploma" class="btn btn-primary" style="font-size:0.78rem;padding:6px 13px;">📋 Copy Chronicle Diploma Text</button>` +
          `<button id="btn-galm-dl-diploma" class="btn" style="font-size:0.78rem;padding:6px 13px;">⬇ Download SVG Certificate</button>` +
          `</div></div>`;
        const copyBtn = document.getElementById('btn-galm-copy-diploma');
        if (copyBtn) {
          copyBtn.onclick = () => {
            const txt = GrandAlmanac.formatDiplomaText(dip);
            if (navigator && navigator.clipboard && navigator.clipboard.writeText) {
              navigator.clipboard.writeText(txt).then(() => showToast('📋 Copied Storybook Completion Diploma to clipboard!')).catch(() => showToast('🎓 Diploma text ready!'));
            } else showToast('🎓 Diploma text formatted!');
          };
        }
        const dlBtn = document.getElementById('btn-galm-dl-diploma');
        if (dlBtn) {
          dlBtn.onclick = () => {
            try {
              const blob = new Blob([svgStr], { type: 'image/svg+xml;charset=utf-8' });
              const url = URL.createObjectURL(blob);
              const a = document.createElement('a');
              a.href = url;
              a.download = `fadiel_diploma_${dip.issuedDate}.svg`;
              a.click();
              setTimeout(() => URL.revokeObjectURL(url), 1000);
              showToast('⬇ Downloaded Fa\'Diel Storybook Completion Diploma (.svg)!');
            } catch (_) {
              showToast('Could not download SVG in this environment.');
            }
          };
        }
      } else {
        const visible = galmCategory === 'all'
          ? sum.pillars
          : sum.pillars.filter((p) => p.category === galmCategory);
        const radarStripHtml = galmCategory === 'all' && Array.isArray(sum.radarAxes) && sum.radarAxes.length === 5
          ? `<div style="grid-column:1 / -1;display:flex;gap:6px;flex-wrap:wrap;align-items:center;justify-content:space-between;padding:7px 9px;border-radius:9px;border:1.5px solid #d5bd8a;background:#fff9eb;font-size:0.73rem;">` +
              `<div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">` +
                sum.radarAxes.map((ax) => `<span style="padding:2px 7px;border-radius:6px;border-left:3px solid ${ax.color};background:#fffdf7;">${ax.icon} <b>${ax.shortLabel}</b> ${ax.pct}%</span>`).join('') +
              `</div>` +
              `<button class="btn" id="btn-galm-open-radar" style="padding:2px 9px;font-size:0.71rem;">🕸 View Radar &amp; Diploma</button>` +
            `</div>`
          : '';
        el.galmBody.innerHTML = radarStripHtml + visible
          .map(
            (p) =>
              `<div style="padding:8px 10px;border-radius:9px;border:1.5px solid ${p.complete ? '#3e7c47' : '#d5bd8a'};background:${p.complete ? '#eef9f0' : '#fffdf6'};font-size:0.78rem;">` +
              `<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">` +
              `<b>${p.icon} ${p.name}</b>` +
              `<button class="btn galm-jump-btn" data-jump="${p.jumpTarget}" style="padding:2px 7px;font-size:0.7rem;">↗ ${p.jumpLabel}</button>` +
              `</div>` +
              `<div style="display:flex;justify-content:space-between;font-size:0.72rem;margin:4px 0 3px;">` +
              `<span class="muted">${p.current} / ${p.max}${p.complete ? ' ★ MASTERED' : ''}</span>` +
              `<b>${p.pct}%</b>` +
              `</div>` +
              `<div style="height:7px;border-radius:999px;background:#e5d9bc;overflow:hidden;">` +
              `<div style="width:${p.pct}%;height:100%;background:${p.complete ? '#3e7c47' : 'linear-gradient(90deg,#d99126,#f4c95d)'};"></div>` +
              `</div></div>`
          )
          .join('');
        const openRadarBtn = document.getElementById('btn-galm-open-radar');
        if (openRadarBtn) openRadarBtn.onclick = () => { galmCategory = 'diploma'; renderGrandAlmanacModal(); };
        el.galmBody.querySelectorAll('.galm-jump-btn').forEach((btn) => {
          btn.onclick = () => jumpToAlmanacPillar(btn.dataset.jump);
        });
      }
    }

    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  function openGrandAlmanacModal() {
    if (!el.grandAlmanacModal || !GrandAlmanac) return;
    if (el.pauseSettingsModal && !el.pauseSettingsModal.classList.contains('hidden')) {
      el.pauseSettingsModal.classList.add('hidden');
    }
    renderGrandAlmanacModal();
    el.grandAlmanacModal.classList.remove('hidden');
    audio.duckMusic(true);
    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  function closeGrandAlmanacModal() {
    if (!el.grandAlmanacModal || el.grandAlmanacModal.classList.contains('hidden')) return;
    el.grandAlmanacModal.classList.add('hidden');
    audio.duckMusic(false);
    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  if (el.btnGrandAlmanac) el.btnGrandAlmanac.onclick = () => openGrandAlmanacModal();
  if (el.btnHomeAlmanac) el.btnHomeAlmanac.onclick = () => openGrandAlmanacModal();
  if (el.btnGalmClose) el.btnGalmClose.onclick = () => closeGrandAlmanacModal();

  // ==================== GUILD HALL ELEMENTAL BOSS CONTRACTS MODAL ====================
  let guildActiveTab = 'contracts';
  let guildSelectedAffixes = [];

  function launchGuildContractCombat(contractId, affixIds) {
    if (!GuildContracts || !LandMake.buildGuildContractEncounter) return;
    const encounter = LandMake.buildGuildContractEncounter(state, contractId, affixIds);
    if (!encounter) return;
    closeGuildHallModal();
    activeEncounterArtifactId = 'guild_contract';
    if (audio && audio.playGuildHorn) audio.playGuildHorn();
    activeCombat = new Combat25D({
      customEncounter: encounter,
      artifactId: encounter.artifactId || 'mana_seed',
      tileModifiers: { enemyHpMult: 1, enemyAtkMult: 1, lootBonusPct: 40, dominantElement: 'light' },
      heroStats: LandMake.getEffectiveHeroStats(state),
      hero: state.hero,
      corral: state.corral,
      golem: state.golem,
      storyGuest: LandMake.getStoryGuestProfile(state),
      orchard: state.orchard,
      alchemySatchel: state.alchemySatchel,
      spellGrimoire: state.spellGrimoire,
      bossSouls: state.bossSouls,
      bondParlor: state.bondParlor,
      geoAcademy: state.geoAcademy,
      niccoloBazaar: state.niccoloBazaar,
      spiritCoins: state.spiritCoins || 0,
      coopEnabled: state.coopEnabled,
      feelSettings: state.feelSettings,
      worldTier: state.worldTier || 1,
      worldCycle: state.worldCycle || 1,
      instrumentTuning: state.instrumentTuning || {},
      activeAllyMode: state.activeAllyMode || 'pet',
      ngPlusMode: state.ngPlusMode || 'normal',
      questTitle: encounter.title,
      questNpc: `🛡 Guild Boss Contract · ${(encounter.guildAffixes && encounter.guildAffixes.rankMeta && encounter.guildAffixes.rankMeta.label) || 'Rank C'}`,
      onRumble: (d, s, w) => gamepadUI && gamepadUI.rumble(d, s, w),
      audio,
    });
    if (!renderer) renderer = new WatercolorRenderer(el.canvas);
    keysDown.clear();
    switchScreen('combat');
  }

  function renderGuildHallModal() {
    if (!el.guildHallModal || !GuildContracts || !LandMake.summarizeGuildHall) return;
    const sum = LandMake.summarizeGuildHall(state);
    if (!sum) return;
    const h = sum.hunter;
    const mods = GuildContracts.compileAffixModifiers(guildSelectedAffixes);

    if (el.guildSummary) {
      el.guildSummary.innerHTML =
        `🛡 Guild Seals: <b>${h.seals}</b> (Lifetime: <b>${h.lifetimeSeals}</b>) · ` +
        `${h.icon} <b>${h.title}</b> (Rank ${h.rank}/5: <b>+${h.bonusAtk} ATK, +${h.bonusHp} HP, +${h.bossDmgPct}% Boss DMG</b>) · ` +
        `🏆 Raid Trophies: <b>${h.trophyCount}/${h.totalTrophies}</b>`;
    }

    if (el.guildTabs) {
      const tabs = [
        { id: 'contracts', label: `📜 Boss Contracts (${sum.contracts.length})` },
        { id: 'quartermaster', label: `🏪 Quartermaster (🛡 ${h.seals} Seals)` },
        { id: 'ranks', label: `👑 Hunter Ranks & Trophies (${h.trophyCount}/${h.totalTrophies})` },
      ];
      el.guildTabs.innerHTML = tabs
        .map((t) => `<button class="btn ${guildActiveTab === t.id ? 'btn-primary' : ''}" data-guild-tab="${t.id}" style="padding:4px 10px;font-size:0.78rem;">${t.label}</button>`)
        .join('');
      el.guildTabs.querySelectorAll('button').forEach((btn) => {
        btn.onclick = () => {
          guildActiveTab = btn.dataset.guildTab || 'contracts';
          renderGuildHallModal();
        };
      });
    }

    if (!el.guildBody) return;

    if (guildActiveTab === 'contracts') {
      const affixBarHtml = `
        <div style="border:1px solid #d5b47a;border-radius:10px;padding:9px 11px;margin-bottom:10px;background:rgba(255,247,225,0.92);">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px;">
            <div style="font-size:0.8rem;font-weight:bold;">
              ⚔ Risk Affix Picker (${mods.affixCount}/4 Active) —
              <span style="color:${mods.rankMeta.color};text-shadow:0 1px 1px rgba(0,0,0,0.45);">${mods.rankMeta.label}</span>
              · Seal Mult: <b>${mods.sealMult.toFixed(2)}×</b>
            </div>
            <div style="font-size:0.73rem;color:#6c5334;">
              ${mods.rankMeta.grantsTrophy ? '🏆 Rank S/S+ Trophy Eligible (+3 Bonus Seals on 1st Trophy!)' : 'Select 3–4 Affixes for Rank S/S+ Raid Trophies!'}
            </div>
          </div>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;">
            ${sum.affixes
              .map((af) => {
                const on = mods.affixIds.includes(af.id);
                return `<button class="btn guild-affix-btn ${on ? 'btn-primary' : ''}" data-affix-id="${af.id}" style="text-align:left;padding:6px 8px;font-size:0.73rem;border-color:${on ? af.color : '#cbb082'};">
                  <div><b>${on ? '☑' : '☐'} ${af.icon} ${af.name}</b></div>
                  <div style="font-size:0.68rem;opacity:0.9;">${af.desc}</div>
                </button>`;
              })
              .join('')}
          </div>
        </div>`;

      const cardsHtml = `
        <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:8px;">
          ${sum.contracts
            .map((c) => {
              const estSeals = Math.max(1, Math.round(c.baseSeals * mods.sealMult));
              const bossNames = c.bossIds
                .map((bId) => (Schemas.ENEMIES && Schemas.ENEMIES[bId] ? Schemas.ENEMIES[bId].name : bId))
                .join(' → ');
              return `<div style="border:1.5px solid ${c.hasTrophy ? '#e0a800' : c.color};border-radius:10px;padding:9px 11px;background:rgba(255,250,236,0.92);display:flex;flex-direction:column;justify-content:space-between;gap:6px;">
                <div>
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
                    <b style="font-size:0.86rem;">${c.icon} ${c.name}</b>
                    <span style="font-size:0.7rem;padding:2px 6px;border-radius:999px;background:${c.isApexDuo ? '#3d1e4f' : '#2d241c'};color:#ffe9a8;">
                      ${c.isApexDuo ? 'APEX DUO' : c.element.toUpperCase()}
                    </span>
                  </div>
                  <div style="font-size:0.73rem;color:#5d452c;margin-top:3px;">👑 Target: <b>${bossNames}</b></div>
                  <div style="font-size:0.72rem;color:#6c5334;margin-top:2px;">${c.desc}</div>
                </div>
                <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;padding-top:4px;border-top:1px dashed #d7c097;">
                  <div style="font-size:0.72rem;">
                    🛡 <b>+${estSeals} Seals</b> · ${c.hasTrophy ? `🏆 <b>${c.trophyName}</b>` : `Best: <b>${c.bestRank || '—'}</b>`}
                  </div>
                  <button class="btn btn-primary guild-launch-btn" data-contract-id="${c.id}" style="padding:4px 10px;font-size:0.75rem;">⚔ Hunt [${mods.rankMeta.rank}]</button>
                </div>
              </div>`;
            })
            .join('')}
        </div>`;

      el.guildBody.innerHTML = affixBarHtml + cardsHtml;
      el.guildBody.querySelectorAll('.guild-affix-btn').forEach((btn) => {
        btn.onclick = () => {
          const id = btn.dataset.affixId;
          if (guildSelectedAffixes.includes(id)) {
            guildSelectedAffixes = guildSelectedAffixes.filter((x) => x !== id);
          } else if (guildSelectedAffixes.length < 4) {
            guildSelectedAffixes = guildSelectedAffixes.concat(id);
          } else {
            showToast('Maximum 4 Risk Affixes active per Hunt (Rank S+ Sovereign Apex)!');
            return;
          }
          if (audio && audio.playContractStamp) audio.playContractStamp();
          renderGuildHallModal();
        };
      });
      el.guildBody.querySelectorAll('.guild-launch-btn').forEach((btn) => {
        btn.onclick = () => launchGuildContractCombat(btn.dataset.contractId, guildSelectedAffixes);
      });
    } else if (guildActiveTab === 'quartermaster') {
      el.guildBody.innerHTML = `
        <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:8px;">
          ${sum.quartermaster
            .map((it) => {
              const canBuy = h.seals >= it.costSeals;
              return `<div style="border:1.5px solid #c9a66b;border-radius:10px;padding:10px 12px;background:rgba(255,250,236,0.92);display:flex;justify-content:space-between;align-items:center;gap:10px;">
                <div>
                  <div style="font-size:0.86rem;font-weight:bold;">${it.icon} ${it.name}</div>
                  <div style="font-size:0.73rem;color:#6c5334;margin-top:2px;">${it.desc}</div>
                </div>
                <button class="btn ${canBuy ? 'btn-primary' : ''} guild-buy-btn" data-qm-id="${it.id}" ${canBuy ? '' : 'disabled'} style="padding:5px 10px;font-size:0.76rem;white-space:nowrap;">
                  🛡 ${it.costSeals} Seals
                </button>
              </div>`;
            })
            .join('')}
        </div>`;
      el.guildBody.querySelectorAll('.guild-buy-btn').forEach((btn) => {
        btn.onclick = () => {
          const res = LandMake.buyGuildQuartermasterItem(state, btn.dataset.qmId);
          if (!res || !res.ok) {
            showToast((res && res.reason) || 'Unable to exchange Guild Seals.');
            return;
          }
          if (audio && audio.playContractStamp) audio.playContractStamp();
          autoSave();
          renderTopStatus();
          renderHomeHub();
          showToast(`🏪 Claimed ${res.item.icon} ${res.item.name}! (${res.sealsRemaining} Seals left)`);
          renderGuildHallModal();
        };
      });
    } else {
      const ranksHtml = `
        <div style="margin-bottom:10px;">
          <div style="font-size:0.84rem;font-weight:bold;margin-bottom:6px;">👑 Permanent Guild Hunter Ranks (Lifetime Seals: ${h.lifetimeSeals}${h.nextRank ? ` / Next: ${h.nextRank.threshold}` : ' — MAX RANK'})</div>
          <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:6px;">
            ${sum.ranks
              .map(
                (r) => `<div style="border:1.5px solid ${r.unlocked ? '#e0a800' : '#cbb082'};border-radius:9px;padding:7px 8px;background:${r.unlocked ? 'rgba(255,244,196,0.95)' : 'rgba(246,238,220,0.65)'};text-align:center;">
                  <div style="font-size:1.1rem;">${r.icon}</div>
                  <div style="font-size:0.74rem;font-weight:bold;">${r.title}</div>
                  <div style="font-size:0.68rem;color:#6c5334;">${r.threshold} Seals</div>
                  <div style="font-size:0.67rem;margin-top:3px;"><b>+${r.bonusAtk} ATK · +${r.bonusHp} HP · +${r.bossDmgPct}% Boss</b></div>
                </div>`
              )
              .join('')}
          </div>
        </div>`;
      const trophiesHtml = `
        <div>
          <div style="font-size:0.84rem;font-weight:bold;margin-bottom:6px;">🏆 Rank S / S+ Raid Trophies (${h.trophyCount}/${h.totalTrophies})</div>
          <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:7px;">
            ${sum.contracts
              .map(
                (c) => `<div style="border:1.5px solid ${c.hasTrophy ? '#e0a800' : '#cbb082'};border-radius:9px;padding:8px;background:${c.hasTrophy ? 'rgba(255,246,204,0.95)' : 'rgba(245,238,222,0.58)'};text-align:center;">
                  <div style="font-size:1.2rem;">${c.hasTrophy ? '🏆' : '🔒'}</div>
                  <div style="font-size:0.74rem;font-weight:bold;margin-top:2px;">${c.trophyName}</div>
                  <div style="font-size:0.68rem;color:#6c5334;">${c.icon} ${c.name}</div>
                  <div style="font-size:0.67rem;margin-top:2px;">${c.hasTrophy ? `Cleared (${c.bestRank})` : 'Clear at Rank S or S+'}</div>
                </div>`
              )
              .join('')}
          </div>
        </div>`;
      el.guildBody.innerHTML = ranksHtml + trophiesHtml;
    }

    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  function openGuildHallModal(tab) {
    if (!el.guildHallModal || !GuildContracts) return;
    if (tab) guildActiveTab = tab;
    if (el.pauseSettingsModal && !el.pauseSettingsModal.classList.contains('hidden')) {
      el.pauseSettingsModal.classList.add('hidden');
    }
    renderGuildHallModal();
    el.guildHallModal.classList.remove('hidden');
    audio.duckMusic(true);
    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  function closeGuildHallModal() {
    if (!el.guildHallModal || el.guildHallModal.classList.contains('hidden')) return;
    el.guildHallModal.classList.add('hidden');
    audio.duckMusic(false);
    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  if (el.btnGuildHall) el.btnGuildHall.onclick = () => openGuildHallModal('contracts');
  if (el.btnGuildClose) el.btnGuildClose.onclick = () => closeGuildHallModal();

  // ==================== MONSTER CORRAL EVOLUTION & PET COLOSSEUM MODAL ====================
  let petColActiveTab = 'hatchery';

  function renderPetColosseumModal() {
    if (!el.petColosseumModal || !PetColosseum || !LandMake.summarizePetColosseum) return;
    const sum = LandMake.summarizePetColosseum(state);
    if (!sum) return;
    const b = sum.bonuses;
    const ap = b.activePet;

    if (el.petColSummary) {
      el.petColSummary.innerHTML =
        `Active: <b>${ap.icon} ${ap.name}</b> (Stg.${ap.stage} · Lv.${sum.petLevel} · ❤️${sum.petBond}/5) · ` +
        `Species: <b>${b.hatchedCount}/${b.totalSpecies}</b> · Ribbons: <b>${b.ribbonCount}/${b.totalCups}</b> · ` +
        `🏅 Medals: <b>${b.arenaMedals}</b> · Total Aura: <b>+${b.bonusAtk} ATK, +${b.bonusHp} HP, ${b.companionDmgMult.toFixed(2)}× Pet DMG</b>`;
    }

    if (el.petColTabs) {
      const tabs = [
        { id: 'hatchery', label: `🥚 Hatchery & Evolution (${b.hatchedCount}/${b.totalSpecies})` },
        { id: 'arena', label: `🏟 Colosseum Cups (${b.ribbonCount}/${b.totalCups})` },
        { id: 'shop', label: `🏅 Prize Shop (${b.arenaMedals})` },
        { id: 'almanac', label: `👑 Breeder Almanac` },
      ];
      el.petColTabs.innerHTML = tabs
        .map((t) => `<button class="btn ${petColActiveTab === t.id ? 'btn-primary' : ''}" data-petcol-tab="${t.id}" style="padding:4px 10px;font-size:0.78rem;">${t.label}</button>`)
        .join('');
      el.petColTabs.querySelectorAll('button').forEach((btn) => {
        btn.onclick = () => {
          petColActiveTab = btn.dataset.petcolTab || 'hatchery';
          renderPetColosseumModal();
        };
      });
    }

    if (!el.petColBody) return;

    if (petColActiveTab === 'hatchery') {
      const incHtml = `
        <div style="border:1px solid #d5b47a;border-radius:10px;padding:9px 11px;margin-bottom:10px;background:rgba(255,247,225,0.92);">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px;">
            <b style="font-size:0.82rem;">🥚 Elemental Egg Incubator (Eggs: ${sum.eggs} · Anti-Duplicate Guaranteed!)</b>
            <span style="font-size:0.72rem;color:#6c5334;">1 Egg + 1 Essence → hatches unowned species first (or +40 XP, +1 Bond &amp; +2 🏅 Medals)</span>
          </div>
          <div style="display:grid;grid-template-columns:repeat(6,1fr);gap:6px;">
            ${sum.elements
              .map((em) => {
                const canInc = sum.eggs >= 1 && em.essenceCount >= 1;
                return `<button class="btn ${canInc ? 'btn-primary' : ''} petcol-inc-btn" data-inc-el="${em.id}" ${canInc ? '' : 'disabled'} style="padding:6px 5px;font-size:0.72rem;text-align:center;">
                  <div><b>${em.icon} ${em.name}</b></div>
                  <div style="font-size:0.67rem;">${em.owned}/${em.total} · Ess:${em.essenceCount}</div>
                </button>`;
              })
              .join('')}
          </div>
        </div>`;

      const rosterHtml = `
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;">
          ${sum.species
            .map((sp) => {
              const d = sp.display;
              const nextSt = sp.stage + 1;
              const evoHint = sp.stage === 1
                ? `Evolve Stg.2 (Lv.3 + 2 ${sp.elementMeta.icon})`
                : sp.stage === 2
                  ? `Mythic Apex Stg.3 (Lv.6 + 1 Coin/Ribbon)`
                  : '★ MAX STAGE 3';
              return `<div style="border:1.5px solid ${sp.isActive ? '#e0a800' : sp.owned ? sp.color : '#cbb082'};border-radius:10px;padding:8px 10px;background:${sp.owned ? 'rgba(255,250,236,0.94)' : 'rgba(242,235,218,0.58)'};display:flex;flex-direction:column;justify-content:space-between;gap:5px;">
                <div>
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:4px;">
                    <b style="font-size:0.82rem;">${sp.owned ? `${d.icon} ${d.name}` : `🔒 ${sp.stages[0].name}`}</b>
                    <span style="font-size:0.66rem;padding:1px 6px;border-radius:999px;background:#2d241c;color:${sp.elementMeta.color};">${sp.elementMeta.icon} ${sp.owned ? `S${sp.stage}` : 'LOCKED'}</span>
                  </div>
                  <div style="font-size:0.7rem;color:#5d452c;margin-top:2px;">Aura: ${sp.passiveDesc}</div>
                  <div style="font-size:0.68rem;color:#7a5e3c;">Cheer [G]: ${sp.cheerBuff}</div>
                </div>
                ${
                  sp.owned
                    ? `<div style="display:flex;gap:5px;flex-wrap:wrap;padding-top:4px;border-top:1px dashed #d7c097;">
                        <button class="btn ${sp.isActive ? '' : 'btn-primary'} petcol-equip-btn" data-sp-id="${sp.id}" ${sp.isActive ? 'disabled' : ''} style="padding:3px 7px;font-size:0.7rem;flex:1;">${sp.isActive ? '★ Active' : 'Set Active'}</button>
                        ${sp.stage < 3 ? `<button class="btn btn-primary petcol-evolve-btn" data-sp-id="${sp.id}" title="${evoHint}" style="padding:3px 7px;font-size:0.7rem;flex:1;">✨ Stg.${nextSt}</button>` : `<span style="font-size:0.69rem;font-weight:bold;color:#b8860b;align-self:center;">🌟 Apex</span>`}
                      </div>`
                    : `<div style="font-size:0.68rem;color:#8a7254;padding-top:3px;border-top:1px dashed #d7c097;">Incubate with ${sp.elementMeta.icon} ${sp.elementMeta.name} Essence</div>`
                }
              </div>`;
            })
            .join('')}
        </div>`;

      el.petColBody.innerHTML = incHtml + rosterHtml;
      el.petColBody.querySelectorAll('.petcol-inc-btn').forEach((btn) => {
        btn.onclick = () => {
          const res = LandMake.incubateCorralEgg(state, btn.dataset.incEl);
          if (!res || !res.ok) {
            showToast((res && res.reason) || 'Cannot incubate egg.');
            return;
          }
          if (audio && audio.playEggHatch) audio.playEggHatch();
          autoSave();
          renderTopStatus();
          renderHomeHub();
          showToast(res.isNew ? `🥚 Hatched new species: ${res.display.icon} ${res.display.name}!` : `🥚 Duplicate Resonance! +${res.xpGained} Pet XP & +${res.medalsGained} 🏅 Medals!`);
          renderPetColosseumModal();
        };
      });
      el.petColBody.querySelectorAll('.petcol-equip-btn').forEach((btn) => {
        btn.onclick = () => {
          const res = LandMake.setActivePetSpecies(state, btn.dataset.spId);
          if (res && res.ok) {
            if (audio && audio.playSwap) audio.playSwap();
            autoSave();
            renderTopStatus();
            renderHomeHub();
            renderPetColosseumModal();
          }
        };
      });
      el.petColBody.querySelectorAll('.petcol-evolve-btn').forEach((btn) => {
        btn.onclick = () => {
          const res = LandMake.evolveCorralSpecies(state, btn.dataset.spId);
          if (!res || !res.ok) {
            showToast((res && res.reason) || 'Evolution requirements not met.');
            return;
          }
          if (audio && audio.playPetEvolve) audio.playPetEvolve();
          autoSave();
          renderTopStatus();
          renderHomeHub();
          showToast(`✨ Evolved into ${res.display.icon} ${res.display.name} (Stage ${res.newStage})!`);
          renderPetColosseumModal();
        };
      });
    } else if (petColActiveTab === 'arena') {
      const m = sum.activeMatch;
      if (m) {
        const cup = PetColosseum.CUP_BY_ID[m.cupId];
        const pPct = Math.max(0, Math.round((m.player.hp / Math.max(1, m.player.maxHp)) * 100));
        const oPct = Math.max(0, Math.round((m.opponent.hp / Math.max(1, m.opponent.maxHp)) * 100));
        el.petColBody.innerHTML = `
          <div style="border:1.5px solid ${(cup && cup.color) || '#d5b47a'};border-radius:10px;padding:10px 12px;background:rgba(255,250,236,0.95);">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;flex-wrap:wrap;">
              <b>${cup ? `${cup.icon} ${cup.name}` : 'Pet Colosseum'} — Round ${m.roundIdx + 1}/3 · Turn ${m.turn}</b>
              <button class="btn petcol-leave-btn" style="padding:3px 9px;font-size:0.74rem;">${m.status === 'fighting' ? '🏃 Retire Match' : '← Back to Cups'}</button>
            </div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:10px;">
              <div style="border:1px solid #c9a66b;border-radius:9px;padding:8px 10px;background:rgba(235,248,238,0.9);">
                <div style="font-size:0.86rem;font-weight:bold;">${m.player.icon} ${m.player.name} (Stg.${m.player.stage})</div>
                <div style="font-size:0.72rem;color:#4a5d4e;">HP: ${m.player.hp}/${m.player.maxHp} · ATK ${m.player.atk} · DEF ${m.player.def}</div>
                <div style="height:8px;background:#d8e2dc;border-radius:6px;overflow:hidden;margin-top:4px;"><div style="width:${pPct}%;height:100%;background:#40c057;"></div></div>
              </div>
              <div style="border:1px solid #c9a66b;border-radius:9px;padding:8px 10px;background:rgba(253,237,236,0.9);">
                <div style="font-size:0.86rem;font-weight:bold;">${m.opponent.icon} ${m.opponent.name} (${m.opponent.title})</div>
                <div style="font-size:0.72rem;color:#6c3b3b;">HP: ${m.opponent.hp}/${m.opponent.maxHp} · ATK ${m.opponent.atk} · DEF ${m.opponent.def}</div>
                <div style="height:8px;background:#eed9d8;border-radius:6px;overflow:hidden;margin-top:4px;"><div style="width:${oPct}%;height:100%;background:#e03131;"></div></div>
              </div>
            </div>
            ${
              m.status === 'fighting'
                ? `<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:9px;">
                    <button class="btn btn-primary petcol-cmd-btn" data-cmd="assault" style="flex:1;">⚔ Assault Strike</button>
                    <button class="btn petcol-cmd-btn" data-cmd="guard" style="flex:1;">🛡 Guard &amp; Heal (+14% HP)</button>
                    <button class="btn btn-primary petcol-cmd-btn" data-cmd="cheer" ${m.cheerCd > 0 ? 'disabled' : ''} style="flex:1;">🐾✨ Cheer Burst ${m.cheerCd > 0 ? `(CD ${m.cheerCd})` : '(READY!)'}</button>
                  </div>`
                : `<div style="padding:8px;border-radius:8px;margin-bottom:9px;background:${m.status === 'victory' ? 'rgba(255,243,191,0.95)' : 'rgba(248,224,224,0.9)'};font-weight:bold;text-align:center;">
                    ${m.status === 'victory' ? `🏆 CUP CHAMPION! Earned +${m.rewards.medalsEarned} 🏅 Medals &amp; +${m.rewards.goldEarned}g!` : '💫 Defeated! Earned +1 🏅 Consolation Medal &amp; +15 Pet XP.'}
                  </div>`
            }
            <div style="max-height:150px;overflow-y:auto;font-size:0.73rem;font-family:monospace;background:#241c16;color:#f8ebd2;padding:8px 10px;border-radius:8px;line-height:1.45;">
              ${m.log.slice(-10).map((line) => `<div>${line}</div>`).join('')}
            </div>
          </div>`;
        el.petColBody.querySelectorAll('.petcol-cmd-btn').forEach((btn) => {
          btn.onclick = () => {
            const res = LandMake.stepPetColosseumTurn(state, btn.dataset.cmd);
            if (!res || !res.ok) {
              showToast((res && res.reason) || 'Unable to execute turn.');
              return;
            }
            if (res.victory && audio && audio.playColosseumBell) audio.playColosseumBell();
            else if (audio && audio.playSwap) audio.playSwap();
            if (res.finished) {
              autoSave();
              renderTopStatus();
              renderHomeHub();
            }
            renderPetColosseumModal();
          };
        });
        const leaveBtn = el.petColBody.querySelector('.petcol-leave-btn');
        if (leaveBtn) {
          leaveBtn.onclick = () => {
            if (state.petColosseum) state.petColosseum.activeMatch = null;
            renderPetColosseumModal();
          };
        }
      } else {
        el.petColBody.innerHTML = `
          <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:9px;">
            ${sum.cups
              .map(
                (c) => `<div style="border:1.5px solid ${c.won ? '#e0a800' : c.color};border-radius:10px;padding:10px 12px;background:rgba(255,250,236,0.94);display:flex;flex-direction:column;justify-content:space-between;gap:6px;">
                  <div>
                    <div style="display:flex;justify-content:space-between;align-items:center;">
                      <b style="font-size:0.88rem;">${c.icon} ${c.name}</b>
                      <span style="font-size:0.7rem;font-weight:bold;color:${c.won ? '#b8860b' : '#6c5334'};">${c.won ? `🎀 ${c.ribbonName}` : `Rec. Lv.${c.recLevel}+`}</span>
                    </div>
                    <div style="font-size:0.72rem;color:#5d452c;margin-top:3px;">3-Round Bracket · Rewards: <b>+${c.medalReward} 🏅 Medals</b>, <b>+${c.goldReward}g</b>, <b>+${c.xpReward} Pet XP</b></div>
                  </div>
                  <div style="display:flex;gap:6px;padding-top:4px;border-top:1px dashed #d7c097;">
                    <button class="btn btn-primary petcol-start-btn" data-cup-id="${c.id}" style="flex:1;padding:5px 8px;font-size:0.75rem;">⚔ Enter Cup (Tactical)</button>
                    <button class="btn petcol-quick-btn" data-cup-id="${c.id}" style="padding:5px 8px;font-size:0.75rem;">⚡ Quick Resolve</button>
                  </div>
                </div>`
              )
              .join('')}
          </div>`;
        el.petColBody.querySelectorAll('.petcol-start-btn').forEach((btn) => {
          btn.onclick = () => {
            const res = LandMake.startPetColosseumCup(state, btn.dataset.cupId);
            if (res && res.ok) {
              if (audio && audio.playColosseumBell) audio.playColosseumBell();
              renderPetColosseumModal();
            }
          };
        });
        el.petColBody.querySelectorAll('.petcol-quick-btn').forEach((btn) => {
          btn.onclick = () => {
            const res = LandMake.quickResolvePetColosseumCup(state, btn.dataset.cupId);
            if (res && res.ok) {
              if (audio && audio.playColosseumBell) audio.playColosseumBell();
              autoSave();
              renderTopStatus();
              renderHomeHub();
              showToast(res.victory ? `🏆 Quick-Resolved Cup Victory! +${res.rewards.medalsEarned} 🏅 Medals!` : '💫 Quick-Resolve ended in defeat (+1 🏅 Medal & +15 XP).');
              renderPetColosseumModal();
            }
          };
        });
      }
    } else if (petColActiveTab === 'shop') {
      el.petColBody.innerHTML = `
        <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:8px;">
          ${sum.prizeShop
            .map((it) => {
              const canBuy = b.arenaMedals >= it.costMedals;
              return `<div style="border:1.5px solid #c9a66b;border-radius:10px;padding:10px 12px;background:rgba(255,250,236,0.92);display:flex;justify-content:space-between;align-items:center;gap:10px;">
                <div>
                  <div style="font-size:0.86rem;font-weight:bold;">${it.icon} ${it.name}</div>
                  <div style="font-size:0.73rem;color:#6c5334;margin-top:2px;">${it.desc}</div>
                </div>
                <button class="btn ${canBuy ? 'btn-primary' : ''} petcol-buy-btn" data-shop-id="${it.id}" ${canBuy ? '' : 'disabled'} style="padding:5px 10px;font-size:0.76rem;white-space:nowrap;">🏅 ${it.costMedals}</button>
              </div>`;
            })
            .join('')}
        </div>`;
      el.petColBody.querySelectorAll('.petcol-buy-btn').forEach((btn) => {
        btn.onclick = () => {
          const res = LandMake.buyPetColosseumPrize(state, btn.dataset.shopId);
          if (!res || !res.ok) {
            showToast((res && res.reason) || 'Unable to redeem Medals.');
            return;
          }
          if (audio && audio.playContractStamp) audio.playContractStamp();
          autoSave();
          renderTopStatus();
          renderHomeHub();
          showToast(`🏅 Redeemed ${res.item.icon} ${res.item.name}! (${res.medalsRemaining} Medals left)`);
          renderPetColosseumModal();
        };
      });
    } else {
      el.petColBody.innerHTML = `
        <div style="margin-bottom:10px;">
          <div style="font-size:0.84rem;font-weight:bold;margin-bottom:6px;">🐾 Breeder Almanac Milestones (${b.hatchedCount}/${b.totalSpecies} Species · Title: ${b.breederTitle})</div>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;">
            ${sum.milestones
              .map(
                (ms) => `<div style="border:1.5px solid ${ms.unlocked ? '#e0a800' : '#cbb082'};border-radius:9px;padding:9px;background:${ms.unlocked ? 'rgba(255,244,196,0.95)' : 'rgba(246,238,220,0.65)'};text-align:center;">
                  <div style="font-size:1.25rem;">${ms.icon}</div>
                  <div style="font-size:0.78rem;font-weight:bold;">${ms.title} (${ms.threshold}/12)</div>
                  <div style="font-size:0.7rem;color:#5d452c;margin-top:3px;">${ms.desc}</div>
                </div>`
              )
              .join('')}
          </div>
        </div>
        <div>
          <div style="font-size:0.84rem;font-weight:bold;margin-bottom:6px;">🎀 Colosseum Cup Ribbons (${b.ribbonCount}/${b.totalCups} · Each: +1 ATK, +10 HP &amp; +8% Companion DMG${b.grandCrown ? ' · 👑 GRAND BREEDER CROWN ACTIVE!' : ''})</div>
          <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:7px;">
            ${sum.cups
              .map(
                (c) => `<div style="border:1.5px solid ${c.won ? '#e0a800' : '#cbb082'};border-radius:9px;padding:8px;background:${c.won ? 'rgba(255,246,204,0.95)' : 'rgba(245,238,222,0.58)'};text-align:center;">
                  <div style="font-size:1.2rem;">${c.won ? '🎀' : '🔒'}</div>
                  <div style="font-size:0.74rem;font-weight:bold;">${c.ribbonName}</div>
                  <div style="font-size:0.68rem;color:#6c5334;">${c.icon} ${c.name}</div>
                </div>`
              )
              .join('')}
          </div>
        </div>`;
    }

    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  function openPetColosseumModal(tab) {
    if (!el.petColosseumModal || !PetColosseum) return;
    if (tab) petColActiveTab = tab;
    if (el.pauseSettingsModal && !el.pauseSettingsModal.classList.contains('hidden')) {
      el.pauseSettingsModal.classList.add('hidden');
    }
    renderPetColosseumModal();
    el.petColosseumModal.classList.remove('hidden');
    audio.duckMusic(true);
    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  function closePetColosseumModal() {
    if (!el.petColosseumModal || el.petColosseumModal.classList.contains('hidden')) return;
    el.petColosseumModal.classList.add('hidden');
    audio.duckMusic(false);
    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  if (el.btnPetColosseum) el.btnPetColosseum.onclick = () => openPetColosseumModal('hatchery');
  if (el.btnPetColClose) el.btnPetColClose.onclick = () => closePetColosseumModal();

  // ==================== HOME ESTATE & ENCHANTED FURNITURE DIORAMA MODAL ====================
  let estateActiveTab = 'diorama';
  let estateSelectedSlotId = 'centerpiece';

  function renderHomeEstateModal() {
    if (!el.homeEstateModal || !HomeEstate || !LandMake.summarizeHomeEstate) return;
    const sum = LandMake.summarizeHomeEstate(state);
    if (!sum) return;
    const b = sum.bonuses;

    if (el.estateSummary) {
      const setLabel = b.primarySet ? `${b.primarySet.icon} ${b.primarySet.name} (${b.primarySet.tier}pc)` : 'No Set Active (Place 2+ matching style)';
      el.estateSummary.innerHTML =
        `🏡 Comfort: <b>${b.comfort}</b> · Crafted: <b>${b.craftedCount}/${b.totalFurnishings}</b> · ` +
        `Active Set: <b>${setLabel}</b> · Aura: <b>+${b.atkBonus} ATK, +${b.hpBonus} HP, +${b.lootBonusPct}% Loot</b>`;
    }

    if (el.estateTabs) {
      const tabs = [
        { id: 'diorama', label: `🏡 Treehouse Diorama (${b.placedCount}/${b.totalSlots})` },
        { id: 'workshop', label: `🔨 Furniture Workshop (${b.craftedCount}/${b.totalFurnishings})` },
        { id: 'trophies', label: `🏆 Trophy Wall & Sets (${b.trophyWall.totalTrophies})` },
      ];
      el.estateTabs.innerHTML = tabs
        .map((t) => `<button class="btn ${estateActiveTab === t.id ? 'btn-primary' : ''}" data-estate-tab="${t.id}" style="padding:4px 10px;font-size:0.78rem;">${t.label}</button>`)
        .join('');
      el.estateTabs.querySelectorAll('button').forEach((btn) => {
        btn.onclick = () => {
          estateActiveTab = btn.dataset.estateTab || 'diorama';
          renderHomeEstateModal();
        };
      });
    }

    if (!el.estateBody) return;

    if (estateActiveTab === 'diorama') {
      const craftedOpts = sum.catalog.filter((f) => f.crafted);
      const activeSlotObj = sum.slots.find((s) => s.id === estateSelectedSlotId) || sum.slots[0];
      const setsHtml = b.activeSets.length
        ? b.activeSets.map((st) => `<span style="padding:2px 8px;border-radius:999px;background:#2d241c;color:${st.color};font-size:0.72rem;font-weight:bold;">${st.icon} ${st.name} (${st.tier}pc)</span>`).join(' ')
        : `<span class="muted" style="font-size:0.73rem;">Place 2 or 3 furnishings of the same Style to activate Set Synergies!</span>`;

      el.estateBody.innerHTML = `
        <div style="margin-bottom:8px;">${sum.floorplanSvg}</div>
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;padding:7px 10px;border-radius:9px;border:1px solid #d5b47a;background:rgba(255,247,225,0.92);margin-bottom:9px;">
          <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;"><b>Active Sets:</b> ${setsHtml}</div>
          <button id="btn-estate-hospitality" class="btn ${sum.canClaimHospitality ? 'btn-primary' : ''}" ${sum.canClaimHospitality ? '' : 'disabled'} style="padding:4px 10px;font-size:0.75rem;">
            ${sum.canClaimHospitality ? `🎁 Claim Daily Hospitality (+${25 + Math.floor(b.comfort / 2)}g &amp; Essence)` : '✓ Daily Hospitality Claimed'}
          </button>
        </div>
        <div style="border:1.5px solid #c9a66b;border-radius:10px;padding:9px 11px;background:rgba(255,250,236,0.94);">
          <div style="font-size:0.82rem;font-weight:bold;margin-bottom:6px;">
            Selected Slot: ${activeSlotObj.icon} ${activeSlotObj.name} — Currently: ${activeSlotObj.item ? `${activeSlotObj.item.icon} ${activeSlotObj.item.name}` : 'Empty'}
          </div>
          <div style="display:flex;gap:5px;flex-wrap:wrap;margin-bottom:8px;">
            ${sum.slots
              .map(
                (sl) => `<button class="btn ${sl.id === activeSlotObj.id ? 'btn-primary' : ''} estate-slot-btn" data-slot-id="${sl.id}" style="padding:3px 8px;font-size:0.72rem;">${sl.icon} ${sl.name}</button>`
              )
              .join('')}
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button class="btn estate-place-btn" data-furn-id="" style="padding:4px 8px;font-size:0.73rem;">✕ Clear Slot</button>
            ${craftedOpts
              .map((f) => {
                const here = activeSlotObj.furnitureId === f.id;
                return `<button class="btn ${here ? 'btn-primary' : ''} estate-place-btn" data-furn-id="${f.id}" style="padding:4px 8px;font-size:0.73rem;border-color:${f.style.color};">
                  ${f.icon} ${f.name} (${f.style.icon})
                </button>`;
              })
              .join('')}
          </div>
        </div>`;

      el.estateBody.querySelectorAll('.estate-svg-slot, .estate-slot-btn').forEach((node) => {
        node.onclick = () => {
          estateSelectedSlotId = node.dataset.slotId;
          renderHomeEstateModal();
        };
      });
      el.estateBody.querySelectorAll('.estate-place-btn').forEach((btn) => {
        btn.onclick = () => {
          const fid = btn.dataset.furnId || null;
          const res = LandMake.placeEstateFurnishing(state, activeSlotObj.id, fid);
          if (res && res.ok) {
            if (audio && audio.playEstateChime) audio.playEstateChime();
            autoSave();
            renderTopStatus();
            renderHomeHub();
            renderHomeEstateModal();
          }
        };
      });
      const hospBtn = document.getElementById('btn-estate-hospitality');
      if (hospBtn) {
        hospBtn.onclick = () => {
          const res = LandMake.claimEstateHospitality(state);
          if (!res || !res.ok) {
            showToast((res && res.reason) || 'Unable to claim Hospitality.');
            return;
          }
          if (audio && audio.playEstateChime) audio.playEstateChime();
          autoSave();
          renderTopStatus();
          renderHomeHub();
          showToast(`🏡 Estate Hospitality: +${res.goldGain}g & +1 ${res.essenceId.toUpperCase()} Essence${res.bonusSpice ? ' + 1 Spice' : ''}${res.bonusSeed ? ' + 1 Seed' : ''}!`);
          renderHomeEstateModal();
        };
      }
    } else if (estateActiveTab === 'workshop') {
      el.estateBody.innerHTML = `
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;">
          ${sum.catalog
            .map((f) => {
              const essHave = f.costEssence ? (sum.essences[f.costEssence] || 0) : 1;
              const canCraft = !f.crafted && sum.gold >= f.costGold && essHave >= 1;
              return `<div style="border:1.5px solid ${f.crafted ? f.style.color : '#cbb082'};border-radius:10px;padding:8px 10px;background:${f.crafted ? 'rgba(255,250,236,0.95)' : 'rgba(244,236,220,0.72)'};display:flex;flex-direction:column;justify-content:space-between;gap:5px;">
                <div>
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:4px;">
                    <b style="font-size:0.81rem;">${f.icon} ${f.name}</b>
                    <span style="font-size:0.66rem;padding:1px 6px;border-radius:999px;background:#2d241c;color:${f.style.color};">${f.style.icon} ${f.style.name}</span>
                  </div>
                  <div style="font-size:0.71rem;color:#5d452c;margin-top:2px;">Comfort +${f.comfort} · ${f.desc}</div>
                </div>
                <div style="display:flex;justify-content:space-between;align-items:center;padding-top:4px;border-top:1px dashed #d7c097;">
                  ${
                    f.crafted
                      ? `<span style="font-size:0.7rem;font-weight:bold;color:#2b8a3e;">✓ ${f.placedSlotName ? `Placed: ${f.placedSlotName}` : 'Owned (In Storage)'}</span>`
                      : `<span style="font-size:0.7rem;color:#6c5334;">${f.costGold}g${f.costEssence ? ` + 1 ${f.costEssence.toUpperCase()}` : ''}</span>
                         <button class="btn ${canCraft ? 'btn-primary' : ''} estate-craft-btn" data-craft-id="${f.id}" ${canCraft ? '' : 'disabled'} style="padding:3px 8px;font-size:0.71rem;">🔨 Craft</button>`
                  }
                </div>
              </div>`;
            })
            .join('')}
        </div>`;
      el.estateBody.querySelectorAll('.estate-craft-btn').forEach((btn) => {
        btn.onclick = () => {
          const res = LandMake.craftEstateFurnishing(state, btn.dataset.craftId);
          if (!res || !res.ok) {
            showToast((res && res.reason) || 'Unable to craft furnishing.');
            return;
          }
          if (audio && audio.playFurnitureCraft) audio.playFurnitureCraft();
          autoSave();
          renderTopStatus();
          renderHomeHub();
          showToast(`🔨 Crafted ${res.item.icon} ${res.item.name}${res.autoPlacedSlot ? ' (auto-placed in Treehouse!)' : ''}!`);
          renderHomeEstateModal();
        };
      });
    } else {
      const tw = b.trophyWall;
      el.estateBody.innerHTML = `
        <div style="border:1.5px solid #e0a800;border-radius:10px;padding:9px 11px;margin-bottom:9px;background:rgba(255,246,204,0.92);">
          <div style="font-size:0.84rem;font-weight:bold;">🏆 Live Synced Treehouse Trophy Wall (${tw.totalTrophies} Displayed → +${tw.prestigeComfort} Comfort, +${tw.prestigeLootPct}% Loot${tw.prestigeAtk ? `, +${tw.prestigeAtk} ATK` : ' · Display 6+ for +2 ATK'})</div>
          <div style="font-size:0.74rem;color:#5d452c;margin-top:3px;">
            🛡 Guild Raid Trophies: <b>${tw.guildTrophies}/8</b> · 🎀 Pet Colosseum Ribbons: <b>${tw.petRibbons}/4</b> · 👑 Eternal Almanac Crown: <b>${tw.hasEternalCrown ? 'DISPLAYED ★' : 'Locked'}</b>
          </div>
        </div>
        <div style="margin-bottom:9px;">
          <div style="font-size:0.83rem;font-weight:bold;margin-bottom:5px;">✨ Room Style Set Synergies (2-Piece &amp; 3-Piece Bonuses)</div>
          <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:7px;">
            ${sum.styles
              .map(
                (st) => `<div style="border:1.5px solid ${st.color};border-radius:9px;padding:7px 9px;background:rgba(255,250,236,0.92);">
                  <b style="font-size:0.79rem;">${st.icon} ${st.name}</b>
                  <div style="font-size:0.7rem;color:#5d452c;">2pc: ${st.set2Desc}</div>
                  <div style="font-size:0.7rem;color:#3d2814;font-weight:bold;">3pc: ${st.set3Desc}</div>
                </div>`
              )
              .join('')}
          </div>
        </div>
        <div>
          <div style="font-size:0.83rem;font-weight:bold;margin-bottom:5px;">🏰 Master Decorator Milestones (${b.craftedCount}/${b.totalFurnishings} Crafted · Title: ${b.decoratorTitle})</div>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:7px;">
            ${sum.milestones
              .map(
                (ms) => `<div style="border:1.5px solid ${ms.unlocked ? '#e0a800' : '#cbb082'};border-radius:9px;padding:8px;background:${ms.unlocked ? 'rgba(255,244,196,0.95)' : 'rgba(246,238,220,0.65)'};text-align:center;">
                  <div style="font-size:1.15rem;">${ms.icon}</div>
                  <div style="font-size:0.76rem;font-weight:bold;">${ms.title} (${ms.threshold}/12)</div>
                  <div style="font-size:0.69rem;color:#5d452c;">${ms.desc}</div>
                </div>`
              )
              .join('')}
          </div>
        </div>`;
    }

    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  function openHomeEstateModal(tab) {
    if (!el.homeEstateModal || !HomeEstate) return;
    if (tab) estateActiveTab = tab;
    if (el.pauseSettingsModal && !el.pauseSettingsModal.classList.contains('hidden')) {
      el.pauseSettingsModal.classList.add('hidden');
    }
    renderHomeEstateModal();
    el.homeEstateModal.classList.remove('hidden');
    audio.duckMusic(true);
    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  function closeHomeEstateModal() {
    if (!el.homeEstateModal || el.homeEstateModal.classList.contains('hidden')) return;
    el.homeEstateModal.classList.add('hidden');
    audio.duckMusic(false);
    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  if (el.btnHomeEstate) el.btnHomeEstate.onclick = () => openHomeEstateModal('diorama');
  if (el.btnEstateClose) el.btnEstateClose.onclick = () => closeHomeEstateModal();

  // ==================== MYSTIC ARCANA CARD GRIMOIRE & TAROT FOUNDRY MODAL ====================
  let arcanaActiveTab = 'deck';

  function renderArcanaGrimoireModal() {
    if (!el.arcanaGrimoireModal || !ArcanaGrimoire || !LandMake.summarizeArcanaGrimoire) return;
    const sum = LandMake.summarizeArcanaGrimoire(state);
    if (!sum) return;
    const b = sum.bonuses;
    const roman = (r) => (r === 3 ? 'III' : r === 2 ? 'II' : r === 1 ? 'I' : '—');

    if (el.arcanaSummary) {
      el.arcanaSummary.innerHTML =
        `🃏 Awakened: <b>${b.awakenedCount}/${b.totalCards}</b> · ✨ Major Arcana: <b>${b.majorCount}/${b.totalMajor}</b> · ` +
        `Title: <b>${b.title}</b> · Total Aura: <b>+${b.atkBonus} ATK, +${b.hpBonus} HP, +${Math.round(b.critBonus * 100)}% Crit, +${b.bossDmgPct}% Boss DMG</b>`;
    }

    if (el.arcanaTabs) {
      const tabs = [
        { id: 'deck', label: `🃏 Blessing Deck (${b.activeCards.length}/2)` },
        { id: 'minor', label: `📜 Minor Arcana (12)` },
        { id: 'major', label: `✨ Major Foundry (${b.majorCount}/6)` },
        { id: 'album', label: `👑 Album Milestones` },
      ];
      el.arcanaTabs.innerHTML = tabs
        .map((t) => `<button class="btn ${arcanaActiveTab === t.id ? 'btn-primary' : ''}" data-arcana-tab="${t.id}" style="padding:4px 10px;font-size:0.78rem;">${t.label}</button>`)
        .join('');
      el.arcanaTabs.querySelectorAll('button').forEach((btn) => {
        btn.onclick = () => {
          arcanaActiveTab = btn.dataset.arcanaTab || 'deck';
          renderArcanaGrimoireModal();
        };
      });
    }

    if (!el.arcanaBody) return;

    if (arcanaActiveTab === 'deck') {
      const unlocked = sum.minorCards.concat(sum.majorCards).filter((c) => c.unlocked);
      const slotsHtml = [0, 1]
        .map((idx) => {
          const eqId = sum.activeDeck[idx];
          const card = eqId ? unlocked.find((c) => c.id === eqId) : null;
          return `<div style="border:2px solid ${card ? card.color : '#cbb082'};border-radius:11px;padding:10px 12px;background:${card ? 'rgba(255,248,230,0.95)' : 'rgba(244,236,220,0.68)'};">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">
              <b style="font-size:0.86rem;">Tarot Slot ${idx + 1}: ${card ? `${card.icon} ${card.name} (Rank ${roman(card.rank)})` : 'Empty'}</b>
              ${card ? `<button class="btn arcana-equip-btn" data-slot="${idx}" data-card="" style="padding:2px 7px;font-size:0.7rem;">✕ Clear</button>` : ''}
            </div>
            <div style="font-size:0.73rem;color:#5d452c;">${card ? (card.procDesc || card.desc) : 'Equip any awakened Minor or Major Arcana card below to activate its Tarot Blessing & Combat Proc!'}</div>
          </div>`;
        })
        .join('');

      const pickerHtml = unlocked.length
        ? `<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:7px;margin-top:9px;">
            ${unlocked
              .map(
                (c) => `<div style="border:1.5px solid ${c.equippedSlot >= 0 ? '#e0a800' : c.color};border-radius:9px;padding:7px 9px;background:rgba(255,250,236,0.94);">
                  <div style="display:flex;justify-content:space-between;align-items:center;">
                    <b style="font-size:0.78rem;">${c.icon} ${c.name}</b>
                    <span style="font-size:0.66rem;padding:1px 5px;border-radius:999px;background:#2d241c;color:${c.color};">Rk.${roman(c.rank)}</span>
                  </div>
                  <div style="font-size:0.68rem;color:#5d452c;margin:3px 0;">${c.desc}</div>
                  <div style="display:flex;gap:4px;">
                    <button class="btn ${c.equippedSlot === 0 ? '' : 'btn-primary'} arcana-equip-btn" data-slot="0" data-card="${c.id}" ${c.equippedSlot === 0 ? 'disabled' : ''} style="flex:1;padding:2px 5px;font-size:0.68rem;">${c.equippedSlot === 0 ? '★ Slot 1' : 'Slot 1'}</button>
                    <button class="btn ${c.equippedSlot === 1 ? '' : 'btn-primary'} arcana-equip-btn" data-slot="1" data-card="${c.id}" ${c.equippedSlot === 1 ? 'disabled' : ''} style="flex:1;padding:2px 5px;font-size:0.68rem;">${c.equippedSlot === 1 ? '★ Slot 2' : 'Slot 2'}</button>
                  </div>
                </div>`
              )
              .join('')}
          </div>`
        : `<div class="muted" style="margin-top:10px;text-align:center;padding:14px;">No Arcana Cards awakened yet — visit <b>📜 Minor Arcana</b> to awaken your first Tarot cards!</div>`;

      el.arcanaBody.innerHTML = `<div style="display:grid;grid-template-columns:1fr 1fr;gap:9px;">${slotsHtml}</div>${pickerHtml}`;
      el.arcanaBody.querySelectorAll('.arcana-equip-btn').forEach((btn) => {
        btn.onclick = () => {
          const res = LandMake.equipArcanaBlessing(state, Number(btn.dataset.slot), btn.dataset.card || null);
          if (res && res.ok) {
            if (audio && audio.playArcanaAwaken) audio.playArcanaAwaken();
            autoSave();
            renderTopStatus();
            renderHomeHub();
            renderArcanaGrimoireModal();
          }
        };
      });
    } else if (arcanaActiveTab === 'minor') {
      el.arcanaBody.innerHTML = `
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;">
          ${sum.minorCards
            .map((c) => {
              const essHave = sum.essences[c.element] || 0;
              const canAwaken = !c.unlocked && sum.gold >= c.awakenGold && essHave >= 1;
              const canUp = c.unlocked && c.nextRank && sum.gold >= c.upGold && essHave >= c.upEss;
              return `<div style="border:1.5px solid ${c.unlocked ? c.color : '#cbb082'};border-radius:10px;padding:8px 10px;background:${c.unlocked ? 'rgba(255,250,236,0.95)' : 'rgba(244,236,220,0.68)'};display:flex;flex-direction:column;justify-content:space-between;gap:5px;">
                <div>
                  <div style="display:flex;justify-content:space-between;align-items:center;">
                    <b style="font-size:0.81rem;">${c.icon} ${c.name}</b>
                    <span style="font-size:0.66rem;padding:1px 6px;border-radius:999px;background:#2d241c;color:${c.color};">${c.unlocked ? `Rank ${roman(c.rank)}` : 'LOCKED'}</span>
                  </div>
                  <div style="font-size:0.7rem;color:#5d452c;margin-top:2px;">${c.desc}</div>
                </div>
                <div style="display:flex;justify-content:space-between;align-items:center;padding-top:4px;border-top:1px dashed #d7c097;">
                  ${
                    !c.unlocked
                      ? `<span style="font-size:0.68rem;color:#6c5334;">${c.awakenGold}g + 1 ${c.element.toUpperCase()}</span>
                         <button class="btn ${canAwaken ? 'btn-primary' : ''} arcana-awaken-btn" data-card-id="${c.id}" ${canAwaken ? '' : 'disabled'} style="padding:3px 7px;font-size:0.7rem;">Awaken</button>`
                      : c.nextRank
                        ? `<span style="font-size:0.68rem;color:#6c5334;">${c.upGold}g + ${c.upEss} ${c.element.toUpperCase()}</span>
                           <button class="btn ${canUp ? 'btn-primary' : ''} arcana-upgrade-btn" data-card-id="${c.id}" ${canUp ? '' : 'disabled'} style="padding:3px 7px;font-size:0.7rem;">★ Rk.${roman(c.nextRank)}</button>`
                        : `<span style="font-size:0.7rem;font-weight:bold;color:#b8860b;">🌟 MAX RANK III</span>`
                  }
                </div>
              </div>`;
            })
            .join('')}
        </div>`;
      el.arcanaBody.querySelectorAll('.arcana-awaken-btn').forEach((btn) => {
        btn.onclick = () => {
          const res = LandMake.awakenArcanaCard(state, btn.dataset.cardId);
          if (!res || !res.ok) { showToast((res && res.reason) || 'Unable to awaken card.'); return; }
          if (audio && audio.playArcanaAwaken) audio.playArcanaAwaken();
          autoSave(); renderTopStatus(); renderHomeHub();
          showToast(`🃏 Awakened ${res.card.icon} ${res.card.name} (Rank I)!`);
          renderArcanaGrimoireModal();
        };
      });
      el.arcanaBody.querySelectorAll('.arcana-upgrade-btn').forEach((btn) => {
        btn.onclick = () => {
          const res = LandMake.upgradeArcanaCard(state, btn.dataset.cardId);
          if (!res || !res.ok) { showToast((res && res.reason) || 'Unable to evolve card.'); return; }
          if (audio && audio.playArcanaAwaken) audio.playArcanaAwaken();
          autoSave(); renderTopStatus(); renderHomeHub();
          showToast(`✨ Evolved ${res.card.icon} ${res.card.name} to Rank ${roman(res.newRank)}!`);
          renderArcanaGrimoireModal();
        };
      });
    } else if (arcanaActiveTab === 'major') {
      el.arcanaBody.innerHTML = `
        <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:9px;">
          ${sum.majorCards
            .map((c) => {
              const essOk = Object.entries(c.fuseEssences || {}).every(([k, q]) => (sum.essences[k] || 0) >= q);
              const canFuse = !c.unlocked && c.reqsMet && sum.gold >= c.fuseGold && essOk;
              const essHave = sum.essences[c.element] || 0;
              const canUp = c.unlocked && c.nextRank && sum.gold >= c.upGold && essHave >= c.upEss;
              const reqNames = (c.requires || []).map((rid) => (ArcanaGrimoire.ARCANA_BY_ID[rid] ? ArcanaGrimoire.ARCANA_BY_ID[rid].name : rid)).join(' + ');
              return `<div style="border:1.5px solid ${c.unlocked ? c.color : '#cbb082'};border-radius:10px;padding:9px 11px;background:${c.unlocked ? 'rgba(255,248,228,0.96)' : 'rgba(244,236,220,0.72)'};display:flex;flex-direction:column;justify-content:space-between;gap:5px;">
                <div>
                  <div style="display:flex;justify-content:space-between;align-items:center;">
                    <b style="font-size:0.86rem;">${c.icon} ${c.name}</b>
                    <span style="font-size:0.68rem;padding:1px 7px;border-radius:999px;background:#3a1d4f;color:${c.color};">${c.unlocked ? `MAJOR Rk.${roman(c.rank)}` : 'FUSABLE'}</span>
                  </div>
                  <div style="font-size:0.71rem;color:#5d452c;margin-top:2px;"><b>Requires:</b> ${reqNames} (${c.reqsMet ? '✓ Ready' : '🔒 Awaken Both'})</div>
                  <div style="font-size:0.71rem;color:#3d2814;margin-top:2px;">${c.procDesc}</div>
                </div>
                <div style="display:flex;justify-content:space-between;align-items:center;padding-top:5px;border-top:1px dashed #d7c097;">
                  ${
                    !c.unlocked
                      ? `<span style="font-size:0.7rem;color:#6c5334;">${c.fuseGold}g + ${Object.keys(c.fuseEssences).map((k) => `1 ${k.toUpperCase()}`).join(' & ')}</span>
                         <button class="btn ${canFuse ? 'btn-primary' : ''} arcana-fuse-btn" data-card-id="${c.id}" ${canFuse ? '' : 'disabled'} style="padding:4px 9px;font-size:0.73rem;">✨ Fuse Major</button>`
                      : c.nextRank
                        ? `<span style="font-size:0.7rem;color:#6c5334;">${c.upGold}g + ${c.upEss} ${c.element.toUpperCase()}</span>
                           <button class="btn ${canUp ? 'btn-primary' : ''} arcana-upgrade-btn" data-card-id="${c.id}" ${canUp ? '' : 'disabled'} style="padding:4px 9px;font-size:0.73rem;">★ Evolve Rk.${roman(c.nextRank)}</button>`
                        : `<span style="font-size:0.72rem;font-weight:bold;color:#b8860b;">🌟 MYTHIC FOIL RANK III</span>`
                  }
                </div>
              </div>`;
            })
            .join('')}
        </div>`;
      el.arcanaBody.querySelectorAll('.arcana-fuse-btn').forEach((btn) => {
        btn.onclick = () => {
          const res = LandMake.fuseMajorArcanaCard(state, btn.dataset.cardId);
          if (!res || !res.ok) { showToast((res && res.reason) || 'Unable to fuse Major Arcana.'); return; }
          if (audio && audio.playArcanaFuse) audio.playArcanaFuse();
          autoSave(); renderTopStatus(); renderHomeHub();
          showToast(`✨ Fused Major Arcana: ${res.card.icon} ${res.card.name}!`);
          renderArcanaGrimoireModal();
        };
      });
      el.arcanaBody.querySelectorAll('.arcana-upgrade-btn').forEach((btn) => {
        btn.onclick = () => {
          const res = LandMake.upgradeArcanaCard(state, btn.dataset.cardId);
          if (!res || !res.ok) { showToast((res && res.reason) || 'Unable to evolve card.'); return; }
          if (audio && audio.playArcanaAwaken) audio.playArcanaAwaken();
          autoSave(); renderTopStatus(); renderHomeHub();
          showToast(`✨ Evolved ${res.card.icon} ${res.card.name} to Rank ${roman(res.newRank)}!`);
          renderArcanaGrimoireModal();
        };
      });
    } else {
      el.arcanaBody.innerHTML = `
        <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:9px;">
          ${sum.milestones
            .map(
              (ms) => `<div style="border:1.5px solid ${ms.unlocked ? '#e0a800' : '#cbb082'};border-radius:10px;padding:10px 12px;background:${ms.unlocked ? 'rgba(255,244,196,0.95)' : 'rgba(246,238,220,0.68)'};">
                <div style="font-size:1.2rem;">${ms.icon} <b style="font-size:0.86rem;">${ms.title}</b> ${ms.unlocked ? '✓' : '🔒'}</div>
                <div style="font-size:0.74rem;color:#5d452c;margin-top:4px;">${ms.desc}</div>
              </div>`
            )
            .join('')}
        </div>`;
    }

    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  function openArcanaGrimoireModal(tab) {
    if (!el.arcanaGrimoireModal || !ArcanaGrimoire) return;
    if (tab) arcanaActiveTab = tab;
    if (el.pauseSettingsModal && !el.pauseSettingsModal.classList.contains('hidden')) {
      el.pauseSettingsModal.classList.add('hidden');
    }
    renderArcanaGrimoireModal();
    el.arcanaGrimoireModal.classList.remove('hidden');
    audio.duckMusic(true);
    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  function closeArcanaGrimoireModal() {
    if (!el.arcanaGrimoireModal || el.arcanaGrimoireModal.classList.contains('hidden')) return;
    el.arcanaGrimoireModal.classList.add('hidden');
    audio.duckMusic(false);
    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  if (el.btnArcanaGrimoire) el.btnArcanaGrimoire.onclick = () => openArcanaGrimoireModal('deck');
  if (el.btnArcanaClose) el.btnArcanaClose.onclick = () => closeArcanaGrimoireModal();

  // ==================== SS BUCCANEER SKYSHIP & AIRSHIP EXPEDITIONS MODAL ====================
  let skyshipActiveTab = 'chart';

  function renderSkyshipFleetModal() {
    if (!el.skyshipFleetModal || !SkyshipFleet || !LandMake.summarizeSkyshipFleet) return;
    const sum = LandMake.summarizeSkyshipFleet(state);
    if (!sum) return;
    const b = sum.bonuses;

    if (el.skyshipSummary) {
      el.skyshipSummary.innerHTML =
        `Flagship: <b>${b.activeVessel.icon} ${b.activeVessel.name}</b> · ${b.admiralIcon} <b>${b.admiralTitle}</b> (${b.voyagesCompleted} Voyages · Charted ${b.chartedCount}/${b.totalRoutes}) · ` +
        `Hull Lv.${b.upgrades.hull} · Sails Lv.${b.upgrades.sails} · Cannons Lv.${b.upgrades.cannons} · ` +
        `Aura: <b>+${b.atkBonus} ATK, +${b.hpBonus} HP, +${b.lootBonusPct}% Loot${b.skyBarrageStagger ? `, 💣+${b.skyBarrageStagger} Barrage` : ''}</b>`;
    }

    if (el.skyshipTabs) {
      const tabs = [
        { id: 'chart', label: `🗺 Horizon Star-Chart (${b.chartedCount}/${b.totalRoutes})` },
        { id: 'shipyard', label: `⚓ Shipyard & Fleet (${sum.vessels.filter((v) => v.unlocked).length}/3)` },
        { id: 'ranks', label: `👑 Admiral Ranks (${b.voyagesCompleted} Voyages)` },
      ];
      el.skyshipTabs.innerHTML = tabs
        .map((t) => `<button class="btn ${skyshipActiveTab === t.id ? 'btn-primary' : ''}" data-sky-tab="${t.id}" style="padding:4px 10px;font-size:0.78rem;">${t.label}</button>`)
        .join('');
      el.skyshipTabs.querySelectorAll('button').forEach((btn) => {
        btn.onclick = () => {
          skyshipActiveTab = btn.dataset.skyTab || 'chart';
          renderSkyshipFleetModal();
        };
      });
    }

    if (!el.skyshipBody) return;

    if (skyshipActiveTab === 'chart') {
      const v = sum.activeVoyage;
      if (v) {
        const route = SkyshipFleet.ROUTE_BY_ID[v.routeId];
        const enc = v.status === 'sailing' && route ? route.encounters[v.stageIdx] : null;
        el.skyshipBody.innerHTML = `
          <div style="margin-bottom:8px;">${sum.starChartSvg}</div>
          <div style="border:1.5px solid ${(route && route.color) || '#74c0fc'};border-radius:10px;padding:10px 12px;background:rgba(255,250,236,0.95);">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
              <b>${route ? `${route.icon} ${route.name}` : 'Voyage'} — ${v.status === 'sailing' ? `Leg ${v.stageIdx + 1}/2 · Cargo Mult ${v.cargoMult.toFixed(2)}×` : '⚓ Docked at Home Port!'}</b>
              <button class="btn sky-clear-voyage-btn" style="padding:3px 8px;font-size:0.73rem;">← Return to Star-Chart</button>
            </div>
            ${
              enc
                ? `<div style="font-size:0.82rem;margin-bottom:8px;color:#3d2814;">"${enc.prompt}"</div>
                   <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
                     <button class="btn btn-primary sky-choice-btn" data-choice="bold" style="flex:1;">⚡ Bold: ${enc.boldLabel}</button>
                     <button class="btn sky-choice-btn" data-choice="safe" style="flex:1;">🧭 Safe: ${enc.safeLabel}</button>
                   </div>`
                : `<div style="padding:8px;border-radius:8px;background:rgba(255,244,196,0.95);font-weight:bold;margin-bottom:8px;">
                     ⚓ Cargo Delivered: +${v.rewards.goldGain}g · +1 ${v.rewards.essence.toUpperCase()} Essence · ${v.rewards.specialLabel}!
                   </div>`
            }
            <div style="font-size:0.73rem;font-family:monospace;background:#1a2538;color:#e7f5ff;padding:8px 10px;border-radius:8px;line-height:1.45;">
              ${v.log.map((l) => `<div>${l}</div>`).join('')}
            </div>
          </div>`;
        el.skyshipBody.querySelectorAll('.sky-choice-btn').forEach((btn) => {
          btn.onclick = () => {
            const res = LandMake.chooseSkyshipAction(state, btn.dataset.choice);
            if (res && res.ok) {
              if (res.finished && audio && audio.playSkyHorn) audio.playSkyHorn();
              else if (audio && audio.playSwap) audio.playSwap();
              if (res.finished) { autoSave(); renderTopStatus(); renderHomeHub(); }
              renderSkyshipFleetModal();
            }
          };
        });
        const clr = el.skyshipBody.querySelector('.sky-clear-voyage-btn');
        if (clr) {
          clr.onclick = () => {
            if (state.skyshipFleet) state.skyshipFleet.activeVoyage = null;
            renderSkyshipFleetModal();
          };
        }
      } else {
        el.skyshipBody.innerHTML = `
          <div style="margin-bottom:9px;">${sum.starChartSvg}</div>
          <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:8px;">
            ${sum.routes
              .map(
                (r) => `<div style="border:1.5px solid ${r.charted ? '#e0a800' : r.color};border-radius:10px;padding:9px 11px;background:rgba(255,250,236,0.94);display:flex;flex-direction:column;justify-content:space-between;gap:5px;">
                  <div>
                    <div style="display:flex;justify-content:space-between;align-items:center;">
                      <b style="font-size:0.84rem;">${r.icon} ${r.name}</b>
                      <span style="font-size:0.68rem;font-weight:bold;color:${r.charted ? '#b8860b' : '#5d452c'};">${r.charted ? '★ CHARTED' : `Tier ${r.difficulty}`}</span>
                    </div>
                    <div style="font-size:0.71rem;color:#5d452c;margin-top:2px;">Haul: ~${r.baseGold}g+ · 1 ${r.essence.toUpperCase()} Essence · <b>${r.specialLabel}</b></div>
                  </div>
                  <div style="display:flex;gap:6px;padding-top:4px;border-top:1px dashed #d7c097;">
                    <button class="btn btn-primary sky-sail-btn" data-route-id="${r.id}" style="flex:1;padding:4px 8px;font-size:0.73rem;">⛵ Set Sail</button>
                    <button class="btn sky-quick-btn" data-route-id="${r.id}" style="padding:4px 8px;font-size:0.73rem;">⚡ Quick Sail</button>
                  </div>
                </div>`
              )
              .join('')}
          </div>`;
        el.skyshipBody.querySelectorAll('.sky-sail-btn, .sky-route-node').forEach((btn) => {
          btn.onclick = () => {
            const res = LandMake.startSkyshipVoyage(state, btn.dataset.routeId);
            if (res && res.ok) {
              if (audio && audio.playSkyHorn) audio.playSkyHorn();
              renderSkyshipFleetModal();
            }
          };
        });
        el.skyshipBody.querySelectorAll('.sky-quick-btn').forEach((btn) => {
          btn.onclick = () => {
            const res = LandMake.quickSailSkyship(state, btn.dataset.routeId);
            if (res && res.ok && res.rewards) {
              if (audio && audio.playSkyHorn) audio.playSkyHorn();
              autoSave(); renderTopStatus(); renderHomeHub();
              showToast(`⛵ Quick Sail Cargo: +${res.rewards.goldGain}g, +1 ${res.rewards.essence.toUpperCase()} & ${res.rewards.specialLabel}!`);
              renderSkyshipFleetModal();
            }
          };
        });
      }
    } else if (skyshipActiveTab === 'shipyard') {
      el.skyshipBody.innerHTML = `
        <div style="font-size:0.84rem;font-weight:bold;margin-bottom:6px;">⛵ Storybook Airship Fleet</div>
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:11px;">
          ${sum.vessels
            .map((v) => {
              const canUnlock = !v.unlocked && (v.freeUnlockReady || sum.gold >= v.unlockGold);
              return `<div style="border:1.5px solid ${v.isActive ? '#e0a800' : v.color};border-radius:10px;padding:9px 10px;background:${v.unlocked ? 'rgba(255,250,236,0.95)' : 'rgba(244,236,220,0.72)'};display:flex;flex-direction:column;justify-content:space-between;gap:5px;">
                <div>
                  <b style="font-size:0.84rem;">${v.icon} ${v.name}</b>
                  <div style="font-size:0.7rem;color:#5d452c;margin-top:3px;">Cargo +${v.cargoBonusPct}% · ${v.desc}</div>
                </div>
                ${
                  v.unlocked
                    ? `<button class="btn ${v.isActive ? '' : 'btn-primary'} sky-equip-vessel-btn" data-vessel-id="${v.id}" ${v.isActive ? 'disabled' : ''} style="padding:4px 8px;font-size:0.73rem;">${v.isActive ? '★ Active Flagship' : 'Set Flagship'}</button>`
                    : `<button class="btn ${canUnlock ? 'btn-primary' : ''} sky-unlock-vessel-btn" data-vessel-id="${v.id}" ${canUnlock ? '' : 'disabled'} style="padding:4px 8px;font-size:0.73rem;">${v.freeUnlockReady ? '★ Commission Free!' : `Commission (${v.unlockGold}g)`}</button>`
                }
              </div>`;
            })
            .join('')}
        </div>
        <div style="font-size:0.84rem;font-weight:bold;margin-bottom:6px;">🔧 Shared Fleet System Upgrades (Lv.1–5)</div>
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;">
          ${sum.upgrades
            .map((u) => {
              const essHave = sum.essences[u.essence] || 0;
              const canUp = !u.isMax && sum.gold >= u.nextCostGold && essHave >= 1;
              return `<div style="border:1.5px solid #c9a66b;border-radius:10px;padding:9px 10px;background:rgba(255,250,236,0.94);display:flex;flex-direction:column;justify-content:space-between;gap:5px;">
                <div>
                  <div style="display:flex;justify-content:space-between;align-items:center;">
                    <b style="font-size:0.82rem;">${u.icon} ${u.name}</b>
                    <span style="font-size:0.7rem;font-weight:bold;">Lv.${u.level}/${u.maxLevel}</span>
                  </div>
                  <div style="font-size:0.7rem;color:#5d452c;margin-top:2px;">${u.desc}</div>
                </div>
                ${
                  u.isMax
                    ? `<span style="font-size:0.72rem;font-weight:bold;color:#b8860b;">🌟 MAX LEVEL</span>`
                    : `<button class="btn ${canUp ? 'btn-primary' : ''} sky-up-btn" data-sys-id="${u.id}" ${canUp ? '' : 'disabled'} style="padding:4px 8px;font-size:0.72rem;">Upgrade (${u.nextCostGold}g + 1 ${u.essence.toUpperCase()})</button>`
                }
              </div>`;
            })
            .join('')}
        </div>`;
      el.skyshipBody.querySelectorAll('.sky-unlock-vessel-btn').forEach((btn) => {
        btn.onclick = () => {
          const res = LandMake.unlockSkyshipVessel(state, btn.dataset.vesselId);
          if (!res || !res.ok) { showToast((res && res.reason) || 'Unable to commission vessel.'); return; }
          if (audio && audio.playSkyHorn) audio.playSkyHorn();
          autoSave(); renderTopStatus(); renderHomeHub();
          showToast(`⛵ Commissioned ${res.vessel.icon} ${res.vessel.name}!`);
          renderSkyshipFleetModal();
        };
      });
      el.skyshipBody.querySelectorAll('.sky-equip-vessel-btn').forEach((btn) => {
        btn.onclick = () => {
          const res = LandMake.setActiveSkyshipVessel(state, btn.dataset.vesselId);
          if (res && res.ok) {
            if (audio && audio.playSwap) audio.playSwap();
            autoSave(); renderTopStatus(); renderHomeHub();
            renderSkyshipFleetModal();
          }
        };
      });
      el.skyshipBody.querySelectorAll('.sky-up-btn').forEach((btn) => {
        btn.onclick = () => {
          const res = LandMake.upgradeSkyshipSystem(state, btn.dataset.sysId);
          if (!res || !res.ok) { showToast((res && res.reason) || 'Unable to upgrade system.'); return; }
          if (audio && audio.playShipUpgrade) audio.playShipUpgrade();
          autoSave(); renderTopStatus(); renderHomeHub();
          showToast(`🔧 ${res.upgrade.icon} ${res.upgrade.name} upgraded to Lv.${res.newLevel}!`);
          renderSkyshipFleetModal();
        };
      });
    } else {
      el.skyshipBody.innerHTML = `
        <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:9px;">
          ${sum.ranks
            .map(
              (r) => `<div style="border:1.5px solid ${r.unlocked ? '#e0a800' : '#cbb082'};border-radius:10px;padding:10px 12px;background:${r.unlocked ? 'rgba(255,244,196,0.95)' : 'rgba(246,238,220,0.68)'};">
                <div style="font-size:1.2rem;">${r.icon} <b style="font-size:0.86rem;">${r.title} (${r.threshold} Voyages)</b> ${r.unlocked ? '✓' : '🔒'}</div>
                <div style="font-size:0.74rem;color:#5d452c;margin-top:4px;">${r.desc}</div>
              </div>`
            )
            .join('')}
        </div>`;
    }

    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  function openSkyshipFleetModal(tab) {
    if (!el.skyshipFleetModal || !SkyshipFleet) return;
    if (tab) skyshipActiveTab = tab;
    if (el.pauseSettingsModal && !el.pauseSettingsModal.classList.contains('hidden')) {
      el.pauseSettingsModal.classList.add('hidden');
    }
    renderSkyshipFleetModal();
    el.skyshipFleetModal.classList.remove('hidden');
    audio.duckMusic(true);
    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  function closeSkyshipFleetModal() {
    if (!el.skyshipFleetModal || el.skyshipFleetModal.classList.contains('hidden')) return;
    el.skyshipFleetModal.classList.add('hidden');
    audio.duckMusic(false);
    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  if (el.btnSkyshipFleet) el.btnSkyshipFleet.onclick = () => openSkyshipFleetModal('chart');
  if (el.btnSkyshipClose) el.btnSkyshipClose.onclick = () => closeSkyshipFleetModal();

  // ==================== ALCHEMICAL COMBAT POTION BELT & MYTHIC RELIC AWAKENING MODAL ====================
  let alchActiveTab = 'elixirs';

  function renderAlchemySatchelModal() {
    if (!el.alchemySatchelModal || !AlchemySatchel || !LandMake.summarizeAlchemySatchel) return;
    const sum = LandMake.summarizeAlchemySatchel(state);
    if (!sum) return;
    const b = sum.bonuses;

    if (el.alchSummary) {
      const eqText = b.equippedElixir ? `${b.equippedElixir.icon} ${b.equippedElixir.name} (×${b.equippedStock})` : 'None';
      el.alchSummary.innerHTML =
        `⚗ <b>${b.alchemistTitle}</b> (Brewed: <b>${b.totalBrewed}</b> · Potency: <b>${Math.round(b.potencyMult * 100)}%</b>) · ` +
        `Combat Belt [5]: <b>${eqText}</b> · Aura: <b>+${b.atkBonus} ATK, +${b.hpBonus} HP, +${b.bossDmgPct}% Boss DMG</b>`;
    }

    if (el.alchTabs) {
      const tabs = [
        { id: 'elixirs', label: `🧪 Combat Elixirs (6)` },
        { id: 'relics', label: `🌟 Relic Awakening (6)` },
        { id: 'milestones', label: `👑 Master Alchemist (${b.totalBrewed} Brewed)` },
      ];
      el.alchTabs.innerHTML = tabs
        .map((t) => `<button class="btn ${alchActiveTab === t.id ? 'btn-primary' : ''}" data-alch-tab="${t.id}" style="padding:4px 10px;font-size:0.78rem;">${t.label}</button>`)
        .join('');
      el.alchTabs.querySelectorAll('button').forEach((btn) => {
        btn.onclick = () => {
          alchActiveTab = btn.dataset.alchTab || 'elixirs';
          renderAlchemySatchelModal();
        };
      });
    }

    if (!el.alchBody) return;

    if (alchActiveTab === 'elixirs') {
      el.alchBody.innerHTML = `
        <div style="font-size:0.76rem;color:#5d452c;margin-bottom:8px;">
          Press <b>[5]</b> in 2.5D Combat to drink or hurl your equipped Combat Belt Elixir! Master Alchemist Milestones boost potency up to <b>+50%</b>.
        </div>
        <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:8px;">
          ${sum.elixirs
            .map((e) => {
              const essHave = sum.essences[e.element] || 0;
              const canBrew = sum.gold >= e.costGold && essHave >= 1;
              return `<div style="border:1.5px solid ${e.isEquipped ? '#e0a800' : e.color};border-radius:10px;padding:9px 11px;background:rgba(255,250,236,0.94);display:flex;flex-direction:column;justify-content:space-between;gap:5px;">
                <div>
                  <div style="display:flex;justify-content:space-between;align-items:center;">
                    <b style="font-size:0.86rem;">${e.icon} ${e.name}</b>
                    <span style="font-size:0.72rem;font-weight:bold;color:#3d2814;">Stock: ×${e.stock}</span>
                  </div>
                  <div style="font-size:0.71rem;color:#5d452c;margin-top:2px;">${e.desc}</div>
                </div>
                <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;padding-top:4px;border-top:1px dashed #d7c097;">
                  <button class="btn ${canBrew ? 'btn-primary' : ''} alch-brew-btn" data-elx-id="${e.id}" ${canBrew ? '' : 'disabled'} style="flex:1;padding:4px 8px;font-size:0.72rem;">🧪 Brew (${e.costGold}g + 1 ${e.element.toUpperCase()})</button>
                  <button class="btn ${e.isEquipped ? '' : 'btn-primary'} alch-equip-btn" data-elx-id="${e.id}" ${e.isEquipped ? 'disabled' : ''} style="padding:4px 9px;font-size:0.72rem;">${e.isEquipped ? '★ Belt [5]' : 'Equip [5]'}</button>
                </div>
              </div>`;
            })
            .join('')}
        </div>`;
      el.alchBody.querySelectorAll('.alch-brew-btn').forEach((btn) => {
        btn.onclick = () => {
          const res = LandMake.brewAlchemyElixir(state, btn.dataset.elxId);
          if (!res || !res.ok) { showToast((res && res.reason) || 'Unable to brew Elixir.'); return; }
          if (audio && audio.playElixirBrew) audio.playElixirBrew();
          autoSave(); renderTopStatus(); renderHomeHub();
          showToast(`🧪 Brewed ${res.elixir.icon} ${res.elixir.name} (Stock: ×${res.stock})!`);
          renderAlchemySatchelModal();
        };
      });
      el.alchBody.querySelectorAll('.alch-equip-btn').forEach((btn) => {
        btn.onclick = () => {
          const res = LandMake.equipAlchemyElixir(state, btn.dataset.elxId);
          if (res && res.ok) {
            if (audio && audio.playSwap) audio.playSwap();
            autoSave();
            renderAlchemySatchelModal();
          }
        };
      });
    } else if (alchActiveTab === 'relics') {
      el.alchBody.innerHTML = `
        <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:8px;">
          ${sum.relics
            .map((r) => {
              const essHave = sum.essences[r.element] || 0;
              const canAw = r.unlocked && r.nextLv && sum.gold >= r.nextCostGold && essHave >= r.nextCostEss;
              const stars = r.level === 3 ? '★★ MYTHIC' : r.level === 2 ? '★ AWAKENED' : 'BASE Lv.1';
              return `<div style="border:1.5px solid ${r.equipped ? '#e0a800' : r.unlocked ? '#8c6d46' : '#cbb082'};border-radius:10px;padding:9px 11px;background:${r.unlocked ? 'rgba(255,250,236,0.95)' : 'rgba(244,236,220,0.65)'};display:flex;flex-direction:column;justify-content:space-between;gap:5px;">
                <div>
                  <div style="display:flex;justify-content:space-between;align-items:center;">
                    <b style="font-size:0.85rem;">${r.icon} ${r.name}</b>
                    <span style="font-size:0.68rem;padding:1px 6px;border-radius:999px;background:#2d241c;color:#ffe066;">${r.unlocked ? stars : 'LOCKED'}</span>
                  </div>
                  <div style="font-size:0.7rem;color:#5d452c;margin-top:2px;">Base: ${r.baseDesc}</div>
                  <div style="font-size:0.7rem;color:#3d2814;font-weight:bold;margin-top:2px;">Awakening: ${r.awakenDesc}</div>
                </div>
                <div style="display:flex;justify-content:space-between;align-items:center;padding-top:4px;border-top:1px dashed #d7c097;">
                  ${
                    !r.unlocked
                      ? `<span style="font-size:0.7rem;color:#8a7254;">Craft this Relic in Home Forge first</span>`
                      : r.nextLv
                        ? `<span style="font-size:0.7rem;color:#6c5334;">${r.nextCostGold}g + ${r.nextCostEss} ${r.element.toUpperCase()}</span>
                           <button class="btn ${canAw ? 'btn-primary' : ''} alch-awaken-relic-btn" data-relic-id="${r.id}" ${canAw ? '' : 'disabled'} style="padding:4px 9px;font-size:0.72rem;">🌟 Awaken Lv.${r.nextLv}</button>`
                        : `<span style="font-size:0.72rem;font-weight:bold;color:#b8860b;">🌟 MAX MYTHIC ★★</span>`
                  }
                </div>
              </div>`;
            })
            .join('')}
        </div>`;
      el.alchBody.querySelectorAll('.alch-awaken-relic-btn').forEach((btn) => {
        btn.onclick = () => {
          const res = LandMake.awakenHeroRelic(state, btn.dataset.relicId);
          if (!res || !res.ok) { showToast((res && res.reason) || 'Unable to awaken Relic.'); return; }
          if (audio && audio.playRelicAwaken) audio.playRelicAwaken();
          autoSave(); renderTopStatus(); renderHomeHub();
          showToast(`🌟 Awakened Relic to Lv.${res.newLevel}!`);
          renderAlchemySatchelModal();
        };
      });
    } else {
      el.alchBody.innerHTML = `
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;">
          ${sum.milestones
            .map(
              (ms) => `<div style="border:1.5px solid ${ms.unlocked ? '#e0a800' : '#cbb082'};border-radius:10px;padding:10px;background:${ms.unlocked ? 'rgba(255,244,196,0.95)' : 'rgba(246,238,220,0.68)'};text-align:center;">
                <div style="font-size:1.25rem;">${ms.icon}</div>
                <div style="font-size:0.8rem;font-weight:bold;">${ms.title} (${ms.threshold})</div>
                <div style="font-size:0.71rem;color:#5d452c;margin-top:3px;">${ms.desc}</div>
              </div>`
            )
            .join('')}
        </div>`;
    }

    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  function openAlchemySatchelModal(tab) {
    if (!el.alchemySatchelModal || !AlchemySatchel) return;
    if (tab) alchActiveTab = tab;
    if (el.pauseSettingsModal && !el.pauseSettingsModal.classList.contains('hidden')) {
      el.pauseSettingsModal.classList.add('hidden');
    }
    renderAlchemySatchelModal();
    el.alchemySatchelModal.classList.remove('hidden');
    audio.duckMusic(true);
    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  function closeAlchemySatchelModal() {
    if (!el.alchemySatchelModal || el.alchemySatchelModal.classList.contains('hidden')) return;
    el.alchemySatchelModal.classList.add('hidden');
    audio.duckMusic(false);
    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  if (el.btnAlchemySatchel) el.btnAlchemySatchel.onclick = () => openAlchemySatchelModal('elixirs');
  if (el.btnAlchClose) el.btnAlchClose.onclick = () => closeAlchemySatchelModal();

  // ==================== LIVING HOME VILLAGE & CACTUS STORYBOOK THEATER MODAL ====================
  let vilActiveTab = 'square';
  let vilShowAllArchive = false;

  function renderVillageTheaterModal() {
    if (!el.villageTheaterModal || !VillageTheater || !LandMake.summarizeVillageTheater) return;
    const sum = LandMake.summarizeVillageTheater(state);
    if (!sum) return;
    const b = sum.bonuses;

    if (el.vilSummary) {
      const blText = b.activeVillager ? `${b.activeVillager.icon} ${b.activeVillager.blessingName}` : 'None (Befriend & Equip!)';
      el.vilSummary.innerHTML =
        `🏡 Mana Day <b>#${sum.today + 1}</b> · Village Harmony: <b>❤️ ${b.totalHearts}/${b.maxHearts}</b> (<b>${b.harmonyTitle}</b>) · ` +
        `Active Blessing: <b>${blText}</b> · Aura: <b>+${b.atkBonus} ATK, +${b.hpBonus} HP, +${b.lootBonusPct}% Loot</b>`;
    }

    if (el.vilTabs) {
      const tabs = [
        { id: 'square', label: `🏡 Town Square (3 Visitors)` },
        { id: 'cast', label: `💛 Townfolk & Harmony (12)` },
        { id: 'poems', label: `🌵 Cactus Theater (${sum.archive.poems.filter((p) => p.unlocked).length}/${sum.archive.poems.length})` },
        { id: 'crossroads', label: `📖 Crossroads Theater (${sum.archive.crossroads.filter((c) => c.unlocked).length}/${sum.archive.crossroads.length})` },
      ];
      el.vilTabs.innerHTML = tabs
        .map((t) => `<button class="btn ${vilActiveTab === t.id ? 'btn-primary' : ''}" data-vil-tab="${t.id}" style="padding:4px 10px;font-size:0.78rem;">${t.label}</button>`)
        .join('');
      el.vilTabs.querySelectorAll('button').forEach((btn) => {
        btn.onclick = () => {
          vilActiveTab = btn.dataset.vilTab || 'square';
          if ((vilActiveTab === 'poems' || vilActiveTab === 'crossroads') && audio && audio.playTheaterCurtain) {
            audio.playTheaterCurtain();
          }
          renderVillageTheaterModal();
        };
      });
    }

    if (!el.vilBody) return;

    if (vilActiveTab === 'square') {
      el.vilBody.innerHTML = `
        <div style="font-size:0.76rem;color:#5d452c;margin-bottom:8px;">
          3 beloved Fa'Diel townfolk visit Hillside Village each Mana Day! Chat for a free gift (+1 ❤️) and fulfill their Favor (+2 ❤️ &amp; cross-system treasure).
        </div>
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:9px;">
          ${sum.visitors
            .map((v) => {
              const canFavor = !v.favoredToday && sum.gold >= v.favorCostGold;
              return `<div style="border:1.5px solid ${v.color};border-radius:10px;padding:10px;background:rgba(255,250,236,0.95);display:flex;flex-direction:column;justify-content:space-between;gap:6px;">
                <div>
                  <div style="display:flex;justify-content:space-between;align-items:center;">
                    <b style="font-size:0.86rem;">${v.icon} ${v.name}</b>
                    <span style="font-size:0.72rem;font-weight:bold;color:#c92a2a;">❤️ ${v.hearts}/5</span>
                  </div>
                  <div style="font-size:0.69rem;color:#6c5334;">${v.role}</div>
                  <div style="font-size:0.72rem;font-style:italic;color:#3d2814;margin:5px 0;">${v.vignette}</div>
                  <div style="font-size:0.69rem;color:#5d452c;">Blessing: <b>${v.blessingName}</b> (${v.blessingDesc})</div>
                </div>
                <div style="display:flex;flex-direction:column;gap:5px;padding-top:5px;border-top:1px dashed #d7c097;">
                  <button class="btn ${v.chattedToday ? '' : 'btn-primary'} vil-chat-btn" data-vil-id="${v.id}" ${v.chattedToday ? 'disabled' : ''} style="padding:4px 7px;font-size:0.71rem;">
                    ${v.chattedToday ? '✓ Chatted Today' : `💬 Chat (+1 ❤️ · +${v.chatGold}g & ${v.chatEssence.toUpperCase()})`}
                  </button>
                  <button class="btn ${canFavor ? 'btn-primary' : ''} vil-favor-btn" data-vil-id="${v.id}" ${canFavor ? '' : 'disabled'} style="padding:4px 7px;font-size:0.71rem;">
                    ${v.favoredToday ? '✓ Favor Fulfilled' : `🎁 Favor (${v.favorCostGold}g → +2 ❤️ & ${v.favorLabel})`}
                  </button>
                </div>
              </div>`;
            })
            .join('')}
        </div>`;
      el.vilBody.querySelectorAll('.vil-chat-btn').forEach((btn) => {
        btn.onclick = () => {
          const res = LandMake.chatVillageVisitor(state, btn.dataset.vilId);
          if (!res || !res.ok) { showToast((res && res.reason) || 'Unable to chat.'); return; }
          if (audio && audio.playVillageChime) audio.playVillageChime();
          autoSave(); renderTopStatus(); renderHomeHub();
          showToast(`💬 ${res.villager.icon} ${res.villager.name}: +1 ❤️ (${res.hearts}/5) & +${res.goldGain}g!`);
          renderVillageTheaterModal();
        };
      });
      el.vilBody.querySelectorAll('.vil-favor-btn').forEach((btn) => {
        btn.onclick = () => {
          const res = LandMake.fulfillVillageFavor(state, btn.dataset.vilId);
          if (!res || !res.ok) { showToast((res && res.reason) || 'Unable to fulfill favor.'); return; }
          if (audio && audio.playVillageChime) audio.playVillageChime();
          autoSave(); renderTopStatus(); renderHomeHub();
          showToast(`🎁 Helped ${res.villager.icon} ${res.villager.name} (+2 ❤️) → ${res.rewardLabel}!`);
          renderVillageTheaterModal();
        };
      });
    } else if (vilActiveTab === 'cast') {
      const msHtml = `
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:7px;margin-bottom:9px;">
          ${sum.milestones
            .map(
              (ms) => `<div style="border:1.5px solid ${ms.unlocked ? '#e0a800' : '#cbb082'};border-radius:9px;padding:7px;background:${ms.unlocked ? 'rgba(255,244,196,0.95)' : 'rgba(246,238,220,0.68)'};text-align:center;">
                <b style="font-size:0.76rem;">${ms.icon} ${ms.title} (${ms.threshold} ❤️)</b>
                <div style="font-size:0.68rem;color:#5d452c;">${ms.desc}</div>
              </div>`
            )
            .join('')}
        </div>`;
      const castHtml = `
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:7px;">
          ${sum.allCast
            .map(
              (v) => `<div style="border:1.5px solid ${v.isActiveBlessing ? '#e0a800' : v.hearts > 0 ? v.color : '#cbb082'};border-radius:9px;padding:7px 9px;background:rgba(255,250,236,0.94);">
                <div style="display:flex;justify-content:space-between;align-items:center;">
                  <b style="font-size:0.78rem;">${v.icon} ${v.name}</b>
                  <span style="font-size:0.7rem;color:#c92a2a;">❤️ ${v.hearts}/5</span>
                </div>
                <div style="font-size:0.68rem;color:#5d452c;margin:2px 0 4px;">${v.blessingName}: ${v.blessingDesc}</div>
                <button class="btn ${v.isActiveBlessing ? '' : 'btn-primary'} vil-bless-btn" data-vil-id="${v.id}" ${v.hearts < 1 || v.isActiveBlessing ? 'disabled' : ''} style="width:100%;padding:3px 6px;font-size:0.69rem;">
                  ${v.isActiveBlessing ? '★ Active Blessing' : v.hearts >= 1 ? 'Equip Blessing' : '🔒 Chat to Unlock'}
                </button>
              </div>`
            )
            .join('')}
        </div>`;
      el.vilBody.innerHTML = msHtml + castHtml;
      el.vilBody.querySelectorAll('.vil-bless-btn').forEach((btn) => {
        btn.onclick = () => {
          const res = LandMake.setVillageBlessing(state, btn.dataset.vilId);
          if (res && res.ok) {
            if (audio && audio.playVillageChime) audio.playVillageChime();
            autoSave(); renderTopStatus(); renderHomeHub();
            showToast(`🎭 Equipped ${res.villager.icon} ${res.villager.blessingName}!`);
            renderVillageTheaterModal();
          }
        };
      });
    } else {
      const moodBar = `
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:8px;padding:6px 9px;border-radius:8px;background:rgba(255,247,225,0.92);border:1px solid #d5b47a;">
          <div style="display:flex;gap:4px;flex-wrap:wrap;align-items:center;">
            <b style="font-size:0.73rem;">🎵 Theater BGM:</b>
            ${sum.archive.moods.map((m) => `<button class="btn vil-mood-btn" data-mood="${m.id}" style="padding:2px 7px;font-size:0.69rem;">${m.icon} ${m.name}</button>`).join('')}
          </div>
          <button id="btn-vil-toggle-archive" class="btn" style="padding:2px 8px;font-size:0.7rem;">${vilShowAllArchive ? 'Showing: Full Archive' : 'Showing: Unlocked Only'}</button>
        </div>`;

      if (vilActiveTab === 'poems') {
        const list = vilShowAllArchive ? sum.archive.poems : sum.archive.poems.filter((p) => p.unlocked);
        el.vilBody.innerHTML = moodBar + (list.length
          ? `<div style="display:grid;grid-template-columns:repeat(2,1fr);gap:7px;">
              ${list
                .slice(0, 40)
                .map(
                  (p) => `<div style="border:1px solid #c9a66b;border-radius:9px;padding:8px 10px;background:rgba(255,250,236,0.94);">
                    <div style="font-size:0.78rem;font-weight:bold;">🌵 ${p.title} ${p.unlocked ? '' : '<span class="muted">(Archive)</span>'}</div>
                    <div style="font-size:0.72rem;font-style:italic;color:#4a3520;margin-top:3px;">"${p.poem}"</div>
                  </div>`
                )
                .join('')}
            </div>`
          : `<div class="muted" style="text-align:center;padding:16px;">Complete quests to fill Lil' Sprout's Diary — or click <b>Showing: Unlocked Only</b> above to browse the Full 100-Poem Archive!</div>`);
      } else {
        const list = vilShowAllArchive ? sum.archive.crossroads : sum.archive.crossroads.filter((c) => c.unlocked);
        el.vilBody.innerHTML = moodBar + (list.length
          ? `<div style="display:grid;grid-template-columns:repeat(2,1fr);gap:7px;">
              ${list
                .map(
                  (c) => `<div style="border:1px solid #c9a66b;border-radius:9px;padding:8px 10px;background:rgba(255,250,236,0.94);">
                    <div style="font-size:0.8rem;font-weight:bold;">${c.icon} ${c.landName} — ${c.title}</div>
                    <div style="font-size:0.71rem;color:#5d452c;margin:3px 0;"><b>${c.speaker}:</b> "${c.body}"</div>
                    <div style="font-size:0.68rem;color:#7a5e3c;">Choices: ${c.choices.map((ch) => `[${ch.label}]`).join(' · ')}</div>
                  </div>`
                )
                .join('')}
            </div>`
          : `<div class="muted" style="text-align:center;padding:16px;">Place Artifacts on your 6×6 Map to unlock Land Crossroads — or toggle Full Archive above to preview all 35!</div>`);
      }

      el.vilBody.querySelectorAll('.vil-mood-btn').forEach((btn) => {
        btn.onclick = () => {
          if (audio && audio.playBgm) audio.playBgm(btn.dataset.mood);
          showToast(`🎵 Theater Score switched to ${btn.textContent}`);
        };
      });
      const tog = document.getElementById('btn-vil-toggle-archive');
      if (tog) {
        tog.onclick = () => {
          vilShowAllArchive = !vilShowAllArchive;
          renderVillageTheaterModal();
        };
      }
    }

    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  function openVillageTheaterModal(tab) {
    if (!el.villageTheaterModal || !VillageTheater) return;
    if (tab) vilActiveTab = tab;
    if (el.pauseSettingsModal && !el.pauseSettingsModal.classList.contains('hidden')) {
      el.pauseSettingsModal.classList.add('hidden');
    }
    renderVillageTheaterModal();
    el.villageTheaterModal.classList.remove('hidden');
    audio.duckMusic(true);
    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  function closeVillageTheaterModal() {
    if (!el.villageTheaterModal || el.villageTheaterModal.classList.contains('hidden')) return;
    el.villageTheaterModal.classList.add('hidden');
    audio.duckMusic(false);
    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  if (el.btnVillageTheater) el.btnVillageTheater.onclick = () => openVillageTheaterModal('square');
  if (el.btnVilClose) el.btnVilClose.onclick = () => closeVillageTheaterModal();

  // ==================== FA'DIEL GRAND CONCERT HALL & CUSTOM MELODY SEQUENCER MODAL ====================
  let conActiveTab = 'sequencer';

  function renderConcertHallModal() {
    if (!el.concertHallModal || !ConcertHall || !LandMake.summarizeConcertHall) return;
    const sum = LandMake.summarizeConcertHall(state);
    if (!sum) return;
    const b = sum.bonuses;

    if (el.conSummary) {
      const enText = b.activeEncore ? `${b.activeEncore.icon} ${b.activeEncore.name}` : 'None (Perform a Piece & Equip!)';
      el.conSummary.innerHTML =
        `🎼 <b>${b.maestroTitle}</b> (Recitals: <b>${b.totalRecitals}</b> · Pieces: <b>${b.unlockedCount}/${b.totalPieces}</b>) · ` +
        `Active Encore: <b>${enText}</b> · Motif Harmony: <b>${sum.harmony.score}/100 (Rank ${sum.harmony.grade})</b>`;
    }

    if (el.conTabs) {
      const tabs = [
        { id: 'sequencer', label: `🎹 8-Step Sequencer (Rank ${sum.harmony.grade})` },
        { id: 'recitals', label: `🎼 Concert Recitals (${b.unlockedCount}/${b.totalPieces})` },
        { id: 'maestro', label: `👑 Maestro Milestones (${b.totalRecitals})` },
      ];
      el.conTabs.innerHTML = tabs
        .map((t) => `<button class="btn ${conActiveTab === t.id ? 'btn-primary' : ''}" data-con-tab="${t.id}" style="padding:4px 10px;font-size:0.78rem;">${t.label}</button>`)
        .join('');
      el.conTabs.querySelectorAll('button').forEach((btn) => {
        btn.onclick = () => {
          conActiveTab = btn.dataset.conTab || 'sequencer';
          renderConcertHallModal();
        };
      });
    }

    if (!el.conBody) return;

    if (conActiveTab === 'sequencer') {
      const curInst = ConcertHall.INSTRUMENT_BY_ID[sum.motif.instrumentId] || sum.instruments[0];
      const instBar = sum.instruments
        .map(
          (ins) => `<button class="btn ${ins.id === curInst.id ? 'btn-primary' : ''} con-inst-btn" data-inst-id="${ins.id}" style="padding:3px 8px;font-size:0.72rem;">${ins.icon} ${ins.name}</button>`
        )
        .join('');
      const presetBar = sum.presets
        .map(
          (pr) => `<button class="btn con-preset-btn" data-preset-id="${pr.id}" style="padding:3px 8px;font-size:0.71rem;">${pr.icon} ${pr.name}</button>`
        )
        .join('');

      const rows = sum.scaleNotes
        .slice()
        .reverse()
        .map((note) => {
          const cells = sum.motif.steps
            .map((val, stepIdx) => {
              const on = val === note.idx;
              return `<button class="btn con-cell-btn" data-step="${stepIdx}" data-note="${note.idx}" style="padding:6px 4px;font-size:0.72rem;background:${on ? note.color : 'rgba(245,238,220,0.85)'};color:${on ? '#1e140c' : '#8a7254'};font-weight:bold;border-color:${on ? '#2d241c' : '#cbb082'};">
                ${on ? note.label : '·'}
              </button>`;
            })
            .join('');
          return `<div style="display:grid;grid-template-columns:46px repeat(8,1fr);gap:4px;align-items:center;margin-bottom:4px;">
            <span style="font-size:0.72rem;font-weight:bold;color:#4a3520;">${note.label}</span>
            ${cells}
          </div>`;
        })
        .join('');

      el.conBody.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
          <div style="display:flex;gap:5px;flex-wrap:wrap;">${instBar}</div>
          <button id="btn-con-play-motif" class="btn btn-primary" style="padding:5px 12px;font-size:0.78rem;">▶ Play Motif</button>
        </div>
        <div style="border:1.5px solid ${curInst.color};border-radius:10px;padding:10px;background:rgba(255,250,236,0.95);margin-bottom:9px;">
          <div style="font-size:0.74rem;color:#5d452c;margin-bottom:6px;">
            Click any step to compose! Active Notes: <b>${sum.harmony.activeCount}/8</b> · Variety: <b>${sum.harmony.uniqueNotes}/5</b> · Harmony Score: <b>${sum.harmony.score}/100 (Rank ${sum.harmony.grade})</b>
          </div>
          ${rows}
        </div>
        <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;">
          <b style="font-size:0.74rem;">Presets:</b> ${presetBar}
        </div>`;

      el.conBody.querySelectorAll('.con-inst-btn').forEach((btn) => {
        btn.onclick = () => {
          LandMake.setConcertMotifInstrument(state, btn.dataset.instId);
          autoSave();
          renderConcertHallModal();
        };
      });
      el.conBody.querySelectorAll('.con-cell-btn').forEach((btn) => {
        btn.onclick = () => {
          const stepIdx = Number(btn.dataset.step);
          const noteIdx = Number(btn.dataset.note);
          const cur = sum.motif.steps[stepIdx];
          LandMake.setConcertMotifStep(state, stepIdx, cur === noteIdx ? -1 : noteIdx);
          if (cur !== noteIdx && audio && audio.playConcertMotif) {
            audio.playConcertMotif([noteIdx], curInst.wave);
          }
          autoSave();
          renderConcertHallModal();
        };
      });
      el.conBody.querySelectorAll('.con-preset-btn').forEach((btn) => {
        btn.onclick = () => {
          const res = LandMake.applyConcertPresetMotif(state, btn.dataset.presetId);
          if (res && res.ok) {
            const ins = ConcertHall.INSTRUMENT_BY_ID[res.motif.instrumentId] || curInst;
            if (audio && audio.playConcertMotif) audio.playConcertMotif(res.motif.steps, ins.wave);
            autoSave();
            renderConcertHallModal();
          }
        };
      });
      const playBtn = document.getElementById('btn-con-play-motif');
      if (playBtn) {
        playBtn.onclick = () => {
          if (audio && audio.playConcertMotif) audio.playConcertMotif(sum.motif.steps, curInst.wave);
        };
      }
    } else if (conActiveTab === 'recitals') {
      el.conBody.innerHTML = `
        <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:8px;">
          ${sum.pieces
            .map(
              (p) => `<div style="border:1.5px solid ${p.isActiveEncore ? '#e0a800' : p.color};border-radius:10px;padding:9px 11px;background:rgba(255,250,236,0.95);display:flex;flex-direction:column;justify-content:space-between;gap:5px;">
                <div>
                  <div style="display:flex;justify-content:space-between;align-items:center;">
                    <b style="font-size:0.86rem;">${p.icon} ${p.name}</b>
                    <span style="font-size:0.7rem;font-weight:bold;color:#3d2814;">${p.bestGrade ? `Best: Rank ${p.bestGrade}` : '1st Clear: +1 ✨ Coin!'}</span>
                  </div>
                  <div style="font-size:0.71rem;color:#5d452c;margin-top:2px;">Encore Buff: <b>${p.encoreDesc}</b></div>
                </div>
                <div style="display:flex;gap:6px;padding-top:4px;border-top:1px dashed #d7c097;">
                  <button class="btn btn-primary con-perform-btn" data-piece-id="${p.id}" style="flex:1;padding:4px 8px;font-size:0.72rem;">🎵 Perform Recital</button>
                  <button class="btn ${p.isActiveEncore ? '' : 'btn-primary'} con-encore-btn" data-piece-id="${p.id}" ${!p.unlocked || p.isActiveEncore ? 'disabled' : ''} style="padding:4px 8px;font-size:0.72rem;">${p.isActiveEncore ? '★ Active' : p.unlocked ? 'Set Encore' : '🔒'}</button>
                </div>
              </div>`
            )
            .join('')}
        </div>`;
      el.conBody.querySelectorAll('.con-perform-btn').forEach((btn) => {
        btn.onclick = () => {
          const res = LandMake.performConcertRecital(state, btn.dataset.pieceId);
          if (!res || !res.ok) return;
          if (audio && audio.playConcertOvation) audio.playConcertOvation();
          autoSave(); renderTopStatus(); renderHomeHub();
          showToast(`🎵 ${res.piece.icon} ${res.piece.name} [Rank ${res.grade}]! +${res.goldGain}g${res.spiritCoinBonus ? ' + 1 ✨ Spirit Coin!' : ''}`);
          renderConcertHallModal();
        };
      });
      el.conBody.querySelectorAll('.con-encore-btn').forEach((btn) => {
        btn.onclick = () => {
          const res = LandMake.setConcertEncore(state, btn.dataset.pieceId);
          if (res && res.ok) {
            if (audio && audio.playConcertOvation) audio.playConcertOvation();
            autoSave(); renderTopStatus(); renderHomeHub();
            showToast(`🎼 Active Encore: ${res.piece.icon} ${res.piece.name}!`);
            renderConcertHallModal();
          }
        };
      });
    } else {
      el.conBody.innerHTML = `
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;">
          ${sum.milestones
            .map(
              (ms) => `<div style="border:1.5px solid ${ms.unlocked ? '#e0a800' : '#cbb082'};border-radius:10px;padding:10px;background:${ms.unlocked ? 'rgba(255,244,196,0.95)' : 'rgba(246,238,220,0.68)'};text-align:center;">
                <div style="font-size:1.25rem;">${ms.icon}</div>
                <div style="font-size:0.8rem;font-weight:bold;">${ms.title} (${ms.threshold})</div>
                <div style="font-size:0.71rem;color:#5d452c;margin-top:3px;">${ms.desc}</div>
              </div>`
            )
            .join('')}
        </div>`;
    }

    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  function openConcertHallModal(tab) {
    if (!el.concertHallModal || !ConcertHall) return;
    if (tab) conActiveTab = tab;
    if (el.pauseSettingsModal && !el.pauseSettingsModal.classList.contains('hidden')) {
      el.pauseSettingsModal.classList.add('hidden');
    }
    renderConcertHallModal();
    el.concertHallModal.classList.remove('hidden');
    audio.duckMusic(true);
    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  function closeConcertHallModal() {
    if (!el.concertHallModal || el.concertHallModal.classList.contains('hidden')) return;
    el.concertHallModal.classList.add('hidden');
    audio.duckMusic(false);
    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  if (el.btnConcertHall) el.btnConcertHall.onclick = () => openConcertHallModal('sequencer');
  if (el.btnConClose) el.btnConClose.onclick = () => closeConcertHallModal();

  // ==================== CELESTIAL STAR-FORGE & 6 LEGENDARY WEAPONS MODAL ====================
  let sfActiveTab = 'weapons';

  function renderStarForgeModal() {
    if (!el.starForgeModal || !StarForge || !LandMake.summarizeStarForge) return;
    const sum = LandMake.summarizeStarForge(state);
    if (!sum) return;
    const b = sum.bonuses;

    if (el.sfSummary) {
      const awText = b.activeWeapon ? `${b.activeWeapon.icon} ${b.activeWeapon.name} ★${b.activeWeapon.stars}` : `None equipped for ${sum.activeWeaponClassId.toUpperCase()}`;
      el.sfSummary.innerHTML =
        `✨ Forged: <b>${b.forgedCount}/${b.totalWeapons}</b> (<b>${b.smithTitle}</b>) · Active (${sum.activeWeaponClassId.toUpperCase()}): <b>${awText}</b> · ` +
        `Total Bonus: <b>+${b.atkBonus} ATK, +${b.hpBonus} HP, +${b.bossDmgPct}% Boss DMG</b>`;
    }

    if (el.sfTabs) {
      const tabs = [
        { id: 'weapons', label: `✨ 6 Legendary Arms (${b.forgedCount}/6)` },
        { id: 'milestones', label: `👑 Star-Forge Mastery` },
      ];
      el.sfTabs.innerHTML = tabs
        .map((t) => `<button class="btn ${sfActiveTab === t.id ? 'btn-primary' : ''}" data-sf-tab="${t.id}" style="padding:4px 10px;font-size:0.78rem;">${t.label}</button>`)
        .join('');
      el.sfTabs.querySelectorAll('button').forEach((btn) => {
        btn.onclick = () => {
          sfActiveTab = btn.dataset.sfTab || 'weapons';
          renderStarForgeModal();
        };
      });
    }

    if (!el.sfBody) return;

    if (sfActiveTab === 'weapons') {
      el.sfBody.innerHTML = `
        <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:9px;">
          ${sum.weapons
            .map((w) => {
              const matHave = sum.materials[w.costMaterial] || 0;
              const essHave = sum.essences[w.element] || 0;
              const canForge = !w.forged && sum.gold >= w.costGold && matHave >= 1 && essHave >= w.costEssenceQty && sum.spiritCoins >= w.costSpiritCoins;
              const canInfuse = w.forged && w.nextStars && sum.gold >= w.infuseGold && essHave >= w.infuseEss;
              const curAtk = w.baseAtkBonus + Math.max(0, w.stars - 1) * w.perStarAtk;
              return `<div style="border:1.5px solid ${w.equipped ? '#e0a800' : w.forged ? w.color : '#cbb082'};border-radius:10px;padding:9px 11px;background:${w.forged ? 'rgba(255,250,236,0.96)' : 'rgba(244,236,220,0.70)'};display:flex;flex-direction:column;justify-content:space-between;gap:5px;">
                <div>
                  <div style="display:flex;justify-content:space-between;align-items:center;">
                    <b style="font-size:0.88rem;">${w.icon} ${w.name} ${w.forged ? `★${w.stars}` : ''}</b>
                    <span style="font-size:0.68rem;padding:1px 6px;border-radius:999px;background:#2d241c;color:${w.color};">${w.weaponClassId.toUpperCase()}</span>
                  </div>
                  <div style="font-size:0.7rem;color:#6c5334;">${w.subtitle} · <b>+${curAtk} ATK</b></div>
                  <div style="font-size:0.71rem;color:#3d2814;margin-top:3px;"><b>${w.passiveName}:</b> ${w.passiveDesc}</div>
                </div>
                <div style="display:flex;justify-content:space-between;align-items:center;gap:5px;flex-wrap:wrap;padding-top:5px;border-top:1px dashed #d7c097;">
                  ${
                    !w.forged
                      ? `<span style="font-size:0.68rem;color:#6c5334;">${w.costGold}g · 1 ${w.costMaterial.replace('_', ' ')} · ${w.costEssenceQty} ${w.element.toUpperCase()} · 1 ✨ Coin</span>
                         <button class="btn ${canForge ? 'btn-primary' : ''} sf-forge-btn" data-wid="${w.id}" ${canForge ? '' : 'disabled'} style="padding:4px 9px;font-size:0.72rem;">✨ Forge</button>`
                      : `<button class="btn ${w.equipped ? '' : 'btn-primary'} sf-equip-btn" data-wid="${w.id}" style="padding:3px 8px;font-size:0.71rem;">${w.equipped ? '★ Equipped' : 'Equip'}</button>
                         ${
                           w.nextStars
                             ? `<button class="btn ${canInfuse ? 'btn-primary' : ''} sf-infuse-btn" data-wid="${w.id}" ${canInfuse ? '' : 'disabled'} style="padding:3px 8px;font-size:0.71rem;">🌟 ★${w.nextStars} (${w.infuseGold}g + ${w.infuseEss} ${w.element.toUpperCase()})</button>`
                             : `<span style="font-size:0.71rem;font-weight:bold;color:#b8860b;">👑 ★3 CELESTIAL MAX</span>`
                         }`
                  }
                </div>
              </div>`;
            })
            .join('')}
        </div>`;
      el.sfBody.querySelectorAll('.sf-forge-btn').forEach((btn) => {
        btn.onclick = () => {
          const res = LandMake.forgeStarWeapon(state, btn.dataset.wid);
          if (!res || !res.ok) { showToast((res && res.reason) || 'Unable to forge weapon.'); return; }
          if (audio && audio.playStarForge) audio.playStarForge();
          autoSave(); renderTopStatus(); renderHomeHub();
          showToast(`✨ Forged Legendary ${res.weapon.icon} ${res.weapon.name} ★1!`);
          renderStarForgeModal();
        };
      });
      el.sfBody.querySelectorAll('.sf-infuse-btn').forEach((btn) => {
        btn.onclick = () => {
          const res = LandMake.infuseStarWeapon(state, btn.dataset.wid);
          if (!res || !res.ok) { showToast((res && res.reason) || 'Unable to infuse weapon.'); return; }
          if (audio && audio.playStarInfuse) audio.playStarInfuse();
          autoSave(); renderTopStatus(); renderHomeHub();
          showToast(`🌟 ${res.weapon.icon} ${res.weapon.name} ascended to ★${res.newStars}!`);
          renderStarForgeModal();
        };
      });
      el.sfBody.querySelectorAll('.sf-equip-btn').forEach((btn) => {
        btn.onclick = () => {
          const res = LandMake.toggleStarWeaponEquip(state, btn.dataset.wid);
          if (res && res.ok) {
            if (audio && audio.playSwap) audio.playSwap();
            autoSave(); renderTopStatus(); renderHomeHub();
            renderStarForgeModal();
          }
        };
      });
    } else {
      el.sfBody.innerHTML = `
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;">
          ${sum.milestones
            .map(
              (ms) => `<div style="border:1.5px solid ${ms.unlocked ? '#e0a800' : '#cbb082'};border-radius:10px;padding:10px;background:${ms.unlocked ? 'rgba(255,244,196,0.95)' : 'rgba(246,238,220,0.68)'};text-align:center;">
                <div style="font-size:1.25rem;">${ms.icon}</div>
                <div style="font-size:0.8rem;font-weight:bold;">${ms.title} (${ms.threshold}/6)</div>
                <div style="font-size:0.71rem;color:#5d452c;margin-top:3px;">${ms.desc}</div>
              </div>`
            )
            .join('')}
        </div>`;
    }

    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  function openStarForgeModal(tab) {
    if (!el.starForgeModal || !StarForge) return;
    if (tab) sfActiveTab = tab;
    if (el.pauseSettingsModal && !el.pauseSettingsModal.classList.contains('hidden')) {
      el.pauseSettingsModal.classList.add('hidden');
    }
    renderStarForgeModal();
    el.starForgeModal.classList.remove('hidden');
    audio.duckMusic(true);
    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  function closeStarForgeModal() {
    if (!el.starForgeModal || el.starForgeModal.classList.contains('hidden')) return;
    el.starForgeModal.classList.add('hidden');
    audio.duckMusic(false);
    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  if (el.btnStarForge) el.btnStarForge.onclick = () => openStarForgeModal('weapons');
  if (el.btnSfClose) el.btnSfClose.onclick = () => closeStarForgeModal();

  // ==================== COMBAT HALL OF FAME & CUSTOM BOSS ARENA SANDBOX MODAL ====================
  let hofActiveTab = 'sandbox';
  let sandboxCfg = { bossId: 'flame_abbot_ignis', stageId: 'mana_apex', weatherId: 'light', infiniteSt: true, practiceInvuln: true, mythicSparring: false };

  function launchSandboxCombat() {
    if (!HallOfFame || !LandMake.buildCustomSandboxEncounter) return;
    const encounter = LandMake.buildCustomSandboxEncounter(sandboxCfg.bossId, sandboxCfg);
    if (!encounter) return;
    closeHallOfFameModal();
    activeEncounterArtifactId = 'custom_sandbox';
    if (audio && audio.playSandboxBell) audio.playSandboxBell();
    activeCombat = new Combat25D({
      customEncounter: encounter,
      artifactId: 'mana_seed',
      tileModifiers: { enemyHpMult: 1, enemyAtkMult: 1, lootBonusPct: 0, dominantElement: sandboxCfg.weatherId || 'light' },
      heroStats: LandMake.getEffectiveHeroStats(state),
      hero: state.hero,
      corral: state.corral,
      golem: state.golem,
      storyGuest: LandMake.getStoryGuestProfile(state),
      orchard: state.orchard,
      alchemySatchel: state.alchemySatchel,
      spellGrimoire: state.spellGrimoire,
      bossSouls: state.bossSouls,
      bondParlor: state.bondParlor,
      geoAcademy: state.geoAcademy,
      niccoloBazaar: state.niccoloBazaar,
      spiritCoins: state.spiritCoins || 0,
      coopEnabled: state.coopEnabled,
      feelSettings: state.feelSettings,
      worldTier: 1,
      worldCycle: 1,
      instrumentTuning: state.instrumentTuning || {},
      activeAllyMode: state.activeAllyMode || 'pet',
      ngPlusMode: 'normal',
      questTitle: encounter.title,
      questNpc: '🏆 Custom Boss Arena Sandbox',
      onRumble: (d, s, w) => gamepadUI && gamepadUI.rumble(d, s, w),
      audio,
    });
    if (!renderer) renderer = new WatercolorRenderer(el.canvas);
    keysDown.clear();
    switchScreen('combat');
  }

  let hofChronicleFilter = 'all';

  function renderHallOfFameModal() {
    if (!el.hallOfFameModal || !HallOfFame || !LandMake.summarizeHallOfFame) return;
    const sum = LandMake.summarizeHallOfFame(state);
    if (!sum) return;
    const b = sum.bonuses;
    const r = sum.records;

    if (el.hofSummary) {
      const titleText = b.activeTitle ? `${b.activeTitle.icon} ${b.activeTitle.name} (${b.activeTitle.desc})` : 'None equipped';
      el.hofSummary.innerHTML =
        `🏆 Titles: <b>${b.unlockedCount}/${b.totalTitles}</b> · Active Title: <b>${titleText}</b> · ` +
        `Peak Hit: <b>${r.peakHit}</b> · Max Combo: <b>${r.maxCombo}</b> · Bosses Vanquished: <b>${r.totalBossesDefeated}</b>`;
    }

    if (el.hofTabs) {
      const rcCount = (state.runChronicles && Array.isArray(state.runChronicles.runs)) ? state.runChronicles.runs.length : 0;
      const tabs = [
        { id: 'sandbox', label: `🏟 Custom Boss Sandbox (20 Bosses)` },
        { id: 'titles', label: `🏆 Records & Mastery Titles (${b.unlockedCount}/${b.totalTitles})` },
        { id: 'chronicles', label: `📜 Run Chronicles (${rcCount})` },
      ];
      el.hofTabs.innerHTML = tabs
        .map((t) => `<button class="btn ${hofActiveTab === t.id ? 'btn-primary' : ''}" data-hof-tab="${t.id}" style="padding:4px 10px;font-size:0.78rem;">${t.label}</button>`)
        .join('');
      el.hofTabs.querySelectorAll('button').forEach((btn) => {
        btn.onclick = () => {
          hofActiveTab = btn.dataset.hofTab || 'sandbox';
          renderHallOfFameModal();
        };
      });
    }

    if (!el.hofBody) return;

    if (hofActiveTab === 'sandbox') {
      el.hofBody.innerHTML = `
        <div style="border:1.5px solid #b197fc;border-radius:10px;padding:11px 13px;background:rgba(255,250,236,0.95);">
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:9px;margin-bottom:10px;">
            <div>
              <label style="font-size:0.74rem;font-weight:bold;display:block;margin-bottom:4px;">👑 Select Boss (20)</label>
              <select id="hof-sb-boss" style="width:100%;padding:5px;border-radius:6px;border:1px solid #c9a66b;">
                ${sum.bosses.map((bs) => `<option value="${bs.id}" ${bs.id === sandboxCfg.bossId ? 'selected' : ''}>${bs.name} (${bs.element.toUpperCase()})</option>`).join('')}
              </select>
            </div>
            <div>
              <label style="font-size:0.74rem;font-weight:bold;display:block;margin-bottom:4px;">🗺 Select Stage (6)</label>
              <select id="hof-sb-stage" style="width:100%;padding:5px;border-radius:6px;border:1px solid #c9a66b;">
                ${sum.stages.map((st) => `<option value="${st.id}" ${st.id === sandboxCfg.stageId ? 'selected' : ''}>${st.icon} ${st.name}</option>`).join('')}
              </select>
            </div>
            <div>
              <label style="font-size:0.74rem;font-weight:bold;display:block;margin-bottom:4px;">🌦 Mana Weather (6)</label>
              <select id="hof-sb-weather" style="width:100%;padding:5px;border-radius:6px;border:1px solid #c9a66b;">
                ${sum.weathers.map((wt) => `<option value="${wt.id}" ${wt.id === sandboxCfg.weatherId ? 'selected' : ''}>${wt.icon} ${wt.name}</option>`).join('')}
              </select>
            </div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:11px;">
            <button class="btn ${sandboxCfg.infiniteSt ? 'btn-primary' : ''} hof-sb-toggle" data-flag="infiniteSt" style="flex:1;padding:5px 8px;font-size:0.74rem;">${sandboxCfg.infiniteSt ? '☑' : '☐'} ∞ Infinite ST (100%)</button>
            <button class="btn ${sandboxCfg.practiceInvuln ? 'btn-primary' : ''} hof-sb-toggle" data-flag="practiceInvuln" style="flex:1;padding:5px 8px;font-size:0.74rem;">${sandboxCfg.practiceInvuln ? '☑' : '☐'} 🛡 No-KO Practice Mode</button>
            <button class="btn ${sandboxCfg.mythicSparring ? 'btn-primary' : ''} hof-sb-toggle" data-flag="mythicSparring" style="flex:1;padding:5px 8px;font-size:0.74rem;">${sandboxCfg.mythicSparring ? '☑' : '☐'} 🔥 1.5× Mythic Sparring</button>
          </div>
          <button id="btn-hof-launch-sandbox" class="btn btn-primary" style="width:100%;padding:8px;font-size:0.86rem;">⚔ Launch Custom Boss Arena Sandbox</button>
        </div>`;

      const selBoss = document.getElementById('hof-sb-boss');
      const selStage = document.getElementById('hof-sb-stage');
      const selWeather = document.getElementById('hof-sb-weather');
      if (selBoss) selBoss.onchange = () => { sandboxCfg.bossId = selBoss.value; };
      if (selStage) selStage.onchange = () => { sandboxCfg.stageId = selStage.value; };
      if (selWeather) selWeather.onchange = () => { sandboxCfg.weatherId = selWeather.value; };
      el.hofBody.querySelectorAll('.hof-sb-toggle').forEach((btn) => {
        btn.onclick = () => {
          const f = btn.dataset.flag;
          sandboxCfg[f] = !sandboxCfg[f];
          renderHallOfFameModal();
        };
      });
      const launchBtn = document.getElementById('btn-hof-launch-sandbox');
      if (launchBtn) launchBtn.onclick = () => launchSandboxCombat();
    } else if (hofActiveTab === 'chronicles' && RunChronicles && LandMake.summarizeRunChronicles) {
      const rcSum = LandMake.summarizeRunChronicles(state, hofChronicleFilter);
      const bestsHtml = rcSum.bestCards.map((bc) => `
        <div style="padding:8px 10px;border-radius:9px;border:1.5px solid ${bc.best ? bc.color : '#d5bd8a'};background:${bc.best ? '#fffdf7' : '#f4ecd8'};font-size:0.74rem;">
          <div style="font-weight:bold;">${bc.icon} ${bc.label}</div>
          <div style="color:#4a351e;margin-top:3px;">${bc.summaryText}</div>
          ${bc.best ? `<div class="muted" style="font-size:0.68rem;margin-top:2px;">Weapon: ${bc.best.weaponClass}${bc.best.buildName ? ` · ${bc.best.buildName}` : ''} · Grade ${bc.best.grade}</div>` : ''}
        </div>
      `).join('');

      const filterHtml = rcSum.modes.map((m) =>
        `<button class="btn${hofChronicleFilter === m.id ? ' btn-primary' : ''}" data-rc-filter="${m.id}" style="font-size:0.72rem;padding:3px 8px;">${m.icon} ${m.label}</button>`
      ).join('');

      const runsHtml = rcSum.runs.length > 0
        ? rcSum.runs.map((run) => {
            const meta = RunChronicles.MODE_BY_ID[run.mode] || { icon: '📜', color: '#d5bd8a' };
            return `<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:7px 10px;border-radius:9px;border:1.5px solid ${meta.color};background:#fffdf7;margin-bottom:6px;font-size:0.76rem;flex-wrap:wrap;">
              <div>
                <b>${meta.icon} ${run.title}</b>
                <span style="margin-left:5px;padding:1px 6px;border-radius:999px;background:#2b1e14;color:#ffd43b;font-size:0.66rem;font-weight:700;">GRADE ${run.grade}</span>
                <div style="color:#4a351e;font-size:0.72rem;margin-top:2px;">${RunChronicles.formatRunHeadline(run)}</div>
                <div class="muted" style="font-size:0.68rem;">Weapon: ${run.weaponClass}${run.buildName ? ` · Build: ${run.buildName}` : ''} · Max Combo: ${run.maxCombo}</div>
              </div>
              <button class="btn" data-rc-copy="${run.id}" style="font-size:0.7rem;padding:4px 8px;">📋 Copy Run Card</button>
            </div>`;
          }).join('')
        : '<div class="muted" style="padding:10px;text-align:center;font-size:0.77rem;">No archived runs for this filter yet! Complete a Spire climb, Labyrinth clear, Guild Contract, or Boss Rush to chronicle it here.</div>';

      el.hofBody.innerHTML = `
        <div class="muted" style="font-size:0.74rem;margin-bottom:6px;"><b>🏆 Personal-Best Endgame Plaques (Persisted Across NG+):</b></div>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:7px;margin-bottom:10px;">${bestsHtml}</div>
        <div style="display:flex;gap:5px;flex-wrap:wrap;align-items:center;margin-bottom:8px;">
          ${filterHtml}
          ${rcSum.totalStored > 0 ? '<button id="btn-rc-clear" class="btn" style="margin-left:auto;font-size:0.7rem;padding:3px 8px;">🗑 Clear History</button>' : ''}
        </div>
        ${runsHtml}
      `;
      el.hofBody.querySelectorAll('[data-rc-filter]').forEach((btn) => {
        btn.onclick = () => {
          hofChronicleFilter = btn.dataset.rcFilter || 'all';
          renderHallOfFameModal();
        };
      });
      el.hofBody.querySelectorAll('[data-rc-copy]').forEach((btn) => {
        btn.onclick = () => {
          const found = rcSum.runs.find((x) => x.id === btn.dataset.rcCopy);
          if (!found) return;
          const cardText = RunChronicles.formatRunCardText(found, (state.hero && state.hero.name) || 'Hero');
          if (navigator && navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(cardText).then(() => showToast('📋 Copied Run Chronicle Card to clipboard!')).catch(() => showToast('📜 Run Card ready!'));
          } else {
            showToast('📜 Run Card formatted!');
          }
        };
      });
      const clrBtn = document.getElementById('btn-rc-clear');
      if (clrBtn) {
        clrBtn.onclick = () => {
          LandMake.clearRunChronicles(state);
          autoSave();
          showToast('🗑 Cleared recent Run Ledger (Personal Bests preserved!).');
          renderHallOfFameModal();
        };
      }
    } else {
      const statCards = [
        ['⚔ Battles Won', r.battlesWon],
        ['💥 Peak Single Hit', r.peakHit],
        ['🔥 Max Combo', r.maxCombo],
        ['🛡 Lifetime Parries', r.totalParries],
        ['💨 Shadowsteps', r.totalShadowsteps],
        ['🌪 Air-Juggles', r.totalAirJuggles],
        ['👑 Bosses Vanquished', r.totalBossesDefeated],
        ['🧪 Sandbox Drills', r.sandboxSessions],
      ];
      el.hofBody.innerHTML = `
        <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-bottom:10px;">
          ${statCards
            .map(([lbl, val]) => `<div style="border:1px solid #d5b47a;border-radius:8px;padding:6px 8px;background:rgba(255,247,225,0.92);text-align:center;"><div style="font-size:0.68rem;color:#6c5334;">${lbl}</div><div style="font-size:0.95rem;font-weight:bold;">${val}</div></div>`)
            .join('')}
        </div>
        <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:8px;">
          ${sum.titles
            .map(
              (t) => `<div style="border:1.5px solid ${t.isActive ? '#e0a800' : t.unlocked ? t.color : '#cbb082'};border-radius:9px;padding:8px 10px;background:${t.unlocked ? 'rgba(255,250,236,0.95)' : 'rgba(244,236,220,0.65)'};display:flex;justify-content:space-between;align-items:center;gap:8px;">
                <div>
                  <div style="font-size:0.82rem;font-weight:bold;">${t.icon} ${t.name} ${t.unlocked ? '✓' : '🔒'}</div>
                  <div style="font-size:0.69rem;color:#5d452c;">${t.requirement} · <b>${t.desc}</b></div>
                </div>
                <button class="btn ${t.isActive ? '' : 'btn-primary'} hof-title-btn" data-title-id="${t.id}" ${!t.unlocked || t.isActive ? 'disabled' : ''} style="padding:4px 8px;font-size:0.71rem;white-space:nowrap;">${t.isActive ? '★ Equipped' : t.unlocked ? 'Equip' : 'Locked'}</button>
              </div>`
            )
            .join('')}
        </div>`;
      el.hofBody.querySelectorAll('.hof-title-btn').forEach((btn) => {
        btn.onclick = () => {
          const res = LandMake.equipHallOfFameTitle(state, btn.dataset.titleId);
          if (res && res.ok) {
            if (audio && audio.playTitleUnlock) audio.playTitleUnlock();
            autoSave(); renderTopStatus(); renderHomeHub();
            showToast(`🏆 Equipped Mastery Title: ${res.title.icon} ${res.title.name}!`);
            renderHallOfFameModal();
          }
        };
      });
    }

    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  function openHallOfFameModal(tab) {
    if (!el.hallOfFameModal || !HallOfFame) return;
    if (tab) hofActiveTab = tab;
    if (el.pauseSettingsModal && !el.pauseSettingsModal.classList.contains('hidden')) {
      el.pauseSettingsModal.classList.add('hidden');
    }
    renderHallOfFameModal();
    el.hallOfFameModal.classList.remove('hidden');
    audio.duckMusic(true);
    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  function closeHallOfFameModal() {
    if (!el.hallOfFameModal || el.hallOfFameModal.classList.contains('hidden')) return;
    el.hallOfFameModal.classList.add('hidden');
    audio.duckMusic(false);
    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  if (el.btnHallOfFame) el.btnHallOfFame.onclick = () => openHallOfFameModal('sandbox');
  if (el.btnHofClose) el.btnHofClose.onclick = () => closeHallOfFameModal();

  // ==================== FA'DIEL FISHING PIER & RIVER CATCH ALMANAC MODAL ====================
  let fishActiveTab = 'cast';
  let fishCastingActive = false;
  let fishCursorPos = 0.15;
  let fishCursorDir = 1;
  let fishRafId = null;
  let fishLastFrameMs = 0;
  let fishLastResult = null;

  function stopFishingCastLoop() {
    fishCastingActive = false;
    if (fishRafId !== null) {
      cancelAnimationFrame(fishRafId);
      fishRafId = null;
    }
  }

  function startFishingCastLoop() {
    if (!FishingPier) return;
    stopFishingCastLoop();
    const sum = LandMake.summarizeFishingPier(state);
    const spot = sum ? sum.activeSpot : FishingPier.FISHING_SPOTS[0];
    fishCastingActive = true;
    fishCursorPos = 0.08;
    fishCursorDir = 1;
    fishLastFrameMs = performance.now();
    if (audio && typeof audio.playFishingCast === 'function') audio.playFishingCast();
    renderFishingPierModal();

    const step = (now) => {
      if (!fishCastingActive) return;
      const dt = Math.min(0.05, Math.max(0.004, (now - fishLastFrameMs) / 1000));
      fishLastFrameMs = now;
      const speed = (spot && spot.barSpeed) || 1.0;
      fishCursorPos += fishCursorDir * speed * dt;
      if (fishCursorPos >= 1) {
        fishCursorPos = 1;
        fishCursorDir = -1;
      } else if (fishCursorPos <= 0) {
        fishCursorPos = 0;
        fishCursorDir = 1;
      }
      const marker = document.getElementById('fish-timing-cursor');
      if (marker) marker.style.left = `${(fishCursorPos * 100).toFixed(1)}%`;
      fishRafId = requestAnimationFrame(step);
    };
    fishRafId = requestAnimationFrame(step);
  }

  function resolveFishingCast(quickCast) {
    if (!FishingPier) return;
    const timingPos = fishCursorPos;
    stopFishingCastLoop();
    const fp = state.fishingPier || FishingPier.ensureFishingState(state);
    const res = LandMake.castFishingLine(state, {
      spotId: fp.activeSpotId,
      baitId: fp.activeBaitId,
      quickCast: Boolean(quickCast),
      timingPos,
    });
    if (!res.ok) {
      showToast(res.reason || 'Could not cast line.');
      renderFishingPierModal();
      return;
    }
    fishLastResult = res;
    if (res.caught) {
      if (audio && typeof audio.playFishingCatch === 'function') {
        audio.playFishingCatch(res.grade === 'perfect', Boolean(res.fish && res.fish.isLegendary));
      }
      const crownTag = res.isCrown ? ' ★ CROWN!' : '';
      const tideTag = res.tideBonus ? ` · 🌊 Daily Tide +${res.tideBonus.gold}g & +${res.tideBonus.spices} Spice!` : '';
      showToast(`🎣 Caught ${res.fish.icon} ${res.fish.name} (${res.sizeCm}cm${crownTag})${tideTag}`);
      autoSave();
      renderHomeHub();
      renderOverworld();
    } else {
      if (audio && typeof audio.playSwap === 'function') audio.playSwap();
      showToast(res.message);
    }
    renderFishingPierModal();
  }

  function renderFishingPierModal() {
    if (!el.fishingPierModal || !FishingPier || !LandMake.summarizeFishingPier) return;
    const sum = LandMake.summarizeFishingPier(state);
    if (!sum) return;
    const b = sum.bonuses;

    if (el.fishSummary) {
      const featTxt = b.featuredFish ? `${b.featuredFish.icon} ${b.featuredFish.name} (${b.featuredFish.auraDesc})` : 'None displayed';
      el.fishSummary.innerHTML =
        `Almanac: <b>${b.discoveredCount}/${b.totalSpecies}</b> · Crowns: <b>★ ${b.crownCount}</b> · Creel: <b>${sum.creelTotal}</b> · Rank: <b>${b.milestoneIcon} ${b.milestoneTitle}</b> · Aquarium Aura: <b>${featTxt}</b>`;
    }

    if (el.fishTabs) {
      const tabs = [
        { id: 'cast', label: `🎣 Cast & Reel${sum.dailyTideReady ? ' ★' : ''}` },
        { id: 'almanac', label: `📖 Almanac (${b.discoveredCount}/${b.totalSpecies})` },
        { id: 'milestones', label: `🏆 Milestones & Aquarium` },
      ];
      el.fishTabs.innerHTML = tabs.map((t) =>
        `<button class="btn${fishActiveTab === t.id ? ' btn-primary' : ''}" data-fish-tab="${t.id}" style="font-size:0.78rem;padding:5px 10px;">${t.label}</button>`
      ).join('');
      el.fishTabs.querySelectorAll('[data-fish-tab]').forEach((btn) => {
        btn.onclick = () => {
          stopFishingCastLoop();
          fishActiveTab = btn.dataset.fishTab;
          renderFishingPierModal();
        };
      });
    }

    if (!el.fishBody) return;

    if (fishActiveTab === 'cast') {
      const produceBag = (state.orchard && state.orchard.produceBag) || {};
      const totalProduce = Object.values(produceBag).reduce((a, v) => a + (v || 0), 0);
      const spices = (state.hearthKitchen && state.hearthKitchen.pantrySpices) || 0;
      const spot = sum.activeSpot;
      const spotEss = (spot.elements || []).reduce((acc, elId) => acc + ((state.essences && state.essences[elId]) || 0), 0);
      const sweetLeft = ((0.5 - spot.sweetSpotWidth * 0.42) * 100).toFixed(1);
      const sweetW = (spot.sweetSpotWidth * 0.84 * 100).toFixed(1);
      const goodLeft = ((0.5 - spot.sweetSpotWidth * 1.15) * 100).toFixed(1);
      const goodW = (spot.sweetSpotWidth * 2.30 * 100).toFixed(1);

      const spotHtml = FishingPier.FISHING_SPOTS.map((sp) => {
        const active = sp.id === sum.activeSpotId;
        return `<button class="btn${active ? ' btn-primary' : ''}" data-fish-spot="${sp.id}" style="text-align:left;padding:7px 9px;font-size:0.76rem;">
          <div><b>${sp.icon} ${sp.name}</b></div>
          <div class="muted" style="font-size:0.68rem;">${sp.elements.map((e) => e.toUpperCase()).join(' / ')}</div>
        </button>`;
      }).join('');

      const baitHtml = FishingPier.BAITS.map((bt) => {
        const active = bt.id === sum.activeBaitId;
        let stockTxt = '∞ Free';
        if (bt.costKind === 'produce') stockTxt = `Bag: ${totalProduce}`;
        else if (bt.costKind === 'essence') stockTxt = `Ess: ${spotEss}`;
        else if (bt.costKind === 'spice_or_gold') stockTxt = `Spices: ${spices} / ${bt.goldFallback}g`;
        return `<button class="btn${active ? ' btn-primary' : ''}" data-fish-bait="${bt.id}" title="${bt.desc}" style="font-size:0.74rem;padding:5px 9px;">${bt.icon} ${bt.name} <span class="muted">(${stockTxt})</span></button>`;
      }).join('');

      const resultHtml = fishLastResult
        ? (fishLastResult.caught
          ? `<div style="padding:8px 10px;border-radius:8px;border:1.5px solid #2f9e44;background:rgba(235,251,238,0.92);margin-bottom:10px;font-size:0.8rem;">
              <b>${fishLastResult.grade === 'perfect' ? '🌟 PERFECT REEL!' : '🎣 NICE CATCH!'}</b>
              Landed <b>${fishLastResult.fish.icon} ${fishLastResult.fish.name}</b> — <b>${fishLastResult.sizeCm}cm</b>
              ${fishLastResult.isCrown ? '<span style="color:#d9480f;font-weight:700;">★ CROWN SIZE!</span>' : ''}
              ${fishLastResult.isNewDiscovery ? '<span style="color:#1971c2;font-weight:700;"> · NEW ALMANAC ENTRY!</span>' : ''}
              ${fishLastResult.tideBonus ? `<div style="color:#2b8a3e;font-size:0.74rem;">🌊 Daily First-Catch Tide Bonus: +${fishLastResult.tideBonus.gold}g & +${fishLastResult.tideBonus.spices} Hearth Pantry Spice!</div>` : ''}
            </div>`
          : `<div style="padding:8px 10px;border-radius:8px;border:1.5px dashed #e0a526;background:#fff9db;margin-bottom:10px;font-size:0.79rem;">${fishLastResult.message}</div>`)
        : '';

      const creelItems = sum.species.filter((s) => s.inCreel > 0);
      const creelHtml = creelItems.length > 0
        ? creelItems.map((f) => {
            const sellVal = f.sellGold + (f.crown ? Math.round(f.sellGold * 0.25) : 0);
            return `<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:6px 8px;border-radius:8px;border:1px solid #d5bd8a;background:#fffdf5;margin-bottom:5px;font-size:0.77rem;flex-wrap:wrap;">
              <div><b>${f.icon} ${f.name}</b> ×${f.inCreel} <span class="muted">(${f.rarity.toUpperCase()} · ${f.element.toUpperCase()})</span></div>
              <div style="display:flex;gap:5px;">
                <button class="btn" data-fish-sell="${f.id}" style="font-size:0.72rem;padding:4px 8px;">💰 Sell (+${sellVal}g)</button>
                <button class="btn btn-primary" data-fish-fillet="${f.id}" style="font-size:0.72rem;padding:4px 8px;">🍲 Fillet (+${f.filletSpices} Spice &amp; +1 ${f.element.toUpperCase()})</button>
              </div>
            </div>`;
          }).join('')
        : '<div class="muted" style="font-size:0.76rem;">Your creel is empty — cast a line above to haul in freshwater or astral catches!</div>';

      el.fishBody.innerHTML = `
        ${sum.dailyTideReady ? '<div style="padding:6px 9px;border-radius:8px;border:1px solid #4dabf7;background:rgba(231,245,255,0.9);font-size:0.76rem;margin-bottom:8px;">🌊 <b>Daily Tide Bonus Ready:</b> Your first catch today grants <b>+25g &amp; +1 Pantry Spice</b>!</div>' : ''}
        <div class="muted" style="font-size:0.74rem;margin-bottom:4px;"><b>1. Choose Fishing Waters:</b></div>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(165px,1fr));gap:6px;margin-bottom:8px;">${spotHtml}</div>
        <div class="muted" style="font-size:0.74rem;margin-bottom:4px;"><b>2. Choose Bait / Lure:</b> (${sum.activeBait.desc})</div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px;">${baitHtml}</div>
        <div style="padding:10px 12px;border-radius:10px;border:1.5px solid #4dabf7;background:${spot.bgTint};margin-bottom:10px;">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;font-size:0.79rem;">
            <b>${spot.icon} ${spot.name}</b>
            <span class="muted">${fishCastingActive ? 'Press REEL NOW (or Space) inside the Gold Sweet-Spot!' : spot.desc}</span>
          </div>
          <div style="position:relative;height:24px;border-radius:999px;background:rgba(22,48,74,0.82);border:1.5px solid #2b547e;overflow:hidden;margin-bottom:9px;">
            <div style="position:absolute;top:0;bottom:0;left:${goodLeft}%;width:${goodW}%;background:rgba(81,207,102,0.36);"></div>
            <div style="position:absolute;top:0;bottom:0;left:${sweetLeft}%;width:${sweetW}%;background:linear-gradient(90deg,#ffd43b,#fab005,#ffd43b);box-shadow:0 0 10px rgba(255,212,59,0.75);"></div>
            <div id="fish-timing-cursor" style="position:absolute;top:2px;bottom:2px;left:${(fishCursorPos * 100).toFixed(1)}%;width:8px;margin-left:-4px;border-radius:4px;background:#fff;border:1.5px solid #c92a2a;box-shadow:0 0 6px #fff;"></div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            ${fishCastingActive
              ? '<button id="btn-fish-reel" class="btn btn-primary" style="font-weight:700;">⚡ REEL NOW! (Space / A)</button>'
              : '<button id="btn-fish-cast" class="btn btn-primary">🎣 Cast Line (Timing Game)</button>'}
            <button id="btn-fish-quick" class="btn">⚡ Quick-Cast (1-Click)</button>
          </div>
        </div>
        ${resultHtml}
        <div class="muted" style="font-size:0.75rem;margin-bottom:5px;"><b>🧺 Fishing Creel (${sum.creelTotal} held):</b> Sell for Gold or Fillet into Hearth Kitchen Spices &amp; Essences!</div>
        ${creelHtml}
      `;

      el.fishBody.querySelectorAll('[data-fish-spot]').forEach((btn) => {
        btn.onclick = () => {
          stopFishingCastLoop();
          FishingPier.ensureFishingState(state).activeSpotId = btn.dataset.fishSpot;
          renderFishingPierModal();
        };
      });
      el.fishBody.querySelectorAll('[data-fish-bait]').forEach((btn) => {
        btn.onclick = () => {
          FishingPier.ensureFishingState(state).activeBaitId = btn.dataset.fishBait;
          renderFishingPierModal();
        };
      });
      const btnCast = document.getElementById('btn-fish-cast');
      if (btnCast) btnCast.onclick = () => startFishingCastLoop();
      const btnReel = document.getElementById('btn-fish-reel');
      if (btnReel) btnReel.onclick = () => resolveFishingCast(false);
      const btnQuick = document.getElementById('btn-fish-quick');
      if (btnQuick) btnQuick.onclick = () => resolveFishingCast(true);

      el.fishBody.querySelectorAll('[data-fish-sell]').forEach((btn) => {
        btn.onclick = () => {
          const res = LandMake.sellCaughtFish(state, btn.dataset.fishSell);
          if (res.ok) {
            audio.playCoin();
            showToast(`💰 Sold ${res.fish.icon} ${res.fish.name} for +${res.goldGain}g${res.crownBonus ? ` (+${res.crownBonus}g Crown Bonus)` : ''}!`);
            autoSave();
            renderHomeHub();
            renderFishingPierModal();
          } else showToast(res.reason);
        };
      });
      el.fishBody.querySelectorAll('[data-fish-fillet]').forEach((btn) => {
        btn.onclick = () => {
          const res = LandMake.filletCaughtFish(state, btn.dataset.fishFillet);
          if (res.ok) {
            audio.playSpark();
            showToast(`🍲 Filleted ${res.fish.icon} ${res.fish.name}: +${res.spicesGain} Pantry Spice & +1 ${res.essence.toUpperCase()} Essence!`);
            autoSave();
            renderHomeHub();
            renderFishingPierModal();
          } else showToast(res.reason);
        };
      });
    } else if (fishActiveTab === 'almanac') {
      const cardsHtml = sum.species.map((f) => {
        const spot = FishingPier.SPOT_BY_ID[f.spotId];
        return `<div style="padding:8px 10px;border-radius:9px;border:1.5px solid ${f.featured ? '#e0a526' : (f.discovered ? '#74c0fc' : '#d5bd8a')};background:${f.discovered ? '#fffdf7' : '#f3ead8'};font-size:0.76rem;">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
            <b>${f.discovered ? `${f.icon} ${f.name}` : '❓ Uncharted Species'}</b>
            <span class="muted" style="font-size:0.69rem;">${f.rarity.toUpperCase()} · ${spot ? spot.name : ''}</span>
          </div>
          <div class="muted" style="font-size:0.72rem;margin:3px 0;">${f.discovered ? f.flavor : 'Cast at these waters to record this species.'}</div>
          <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;margin-top:4px;">
            <span style="font-size:0.72rem;">${f.discovered ? `Best: <b>${f.bestCm}cm</b> ${f.crown ? '★ CROWN' : `(Crown ≥ ${f.crownCm}cm)`} · Caught: ${f.count} · Aura: <b>${f.auraDesc}</b>` : `Aura: ${f.auraDesc}`}</span>
            ${f.discovered
              ? `<button class="btn${f.featured ? ' btn-primary' : ''}" data-fish-feature="${f.featured ? '' : f.id}" style="font-size:0.71rem;padding:3px 8px;">${f.featured ? '★ Displayed (Remove)' : '🐠 Display in Aquarium'}</button>`
              : ''}
          </div>
        </div>`;
      }).join('');
      el.fishBody.innerHTML = `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:8px;">${cardsHtml}</div>`;
      el.fishBody.querySelectorAll('[data-fish-feature]').forEach((btn) => {
        btn.onclick = () => {
          const fid = btn.dataset.fishFeature || null;
          const res = LandMake.setFeaturedAquariumFish(state, fid);
          if (res.ok) {
            audio.playSwap();
            showToast(res.fish ? `🐠 Displayed ${res.fish.icon} ${res.fish.name} in Aquarium (${res.fish.auraDesc})!` : '🐠 Cleared Aquarium Trophy display.');
            autoSave();
            renderHomeHub();
            renderFishingPierModal();
          } else showToast(res.reason);
        };
      });
    } else {
      const mHtml = sum.milestones.map((m) =>
        `<div style="padding:8px 10px;border-radius:8px;border:1.5px solid ${m.unlocked ? '#2f9e44' : '#d5bd8a'};background:${m.unlocked ? '#ebfbee' : '#fffdf5'};margin-bottom:6px;font-size:0.79rem;">
          <b>${m.icon} ${m.title}</b> (${m.threshold}/12 Species) — ${m.unlocked ? '<span style="color:#2b8a3e;font-weight:700;">UNLOCKED ✓</span>' : `<span class="muted">${b.discoveredCount}/${m.threshold}</span>`}
          <div class="muted" style="font-size:0.73rem;">${m.desc}</div>
        </div>`
      ).join('');
      el.fishBody.innerHTML = `
        <div style="padding:9px 11px;border-radius:9px;border:1.5px solid #4dabf7;background:#e7f5ff;margin-bottom:10px;font-size:0.8rem;">
          <b>🐠 Active Aquarium Showcase:</b> ${b.featuredFish ? `${b.featuredFish.icon} <b>${b.featuredFish.name}</b> — ${b.featuredFish.auraDesc}` : 'None yet — open the Almanac tab to feature any discovered catch!'}
          <div class="muted" style="font-size:0.73rem;margin-top:3px;">Total Casts: ${sum.totalCasts} · Landed: ${sum.totalCaught} · Perfect Reels: ${sum.perfectCatches} · Sold: ${sum.totalSold} · Filleted: ${sum.totalFilleted}</div>
        </div>
        ${mHtml}
      `;
    }

    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  function openFishingPierModal(tab) {
    if (!el.fishingPierModal || !FishingPier) return;
    if (tab) fishActiveTab = tab;
    if (el.pauseSettingsModal && !el.pauseSettingsModal.classList.contains('hidden')) {
      el.pauseSettingsModal.classList.add('hidden');
    }
    renderFishingPierModal();
    el.fishingPierModal.classList.remove('hidden');
    audio.duckMusic(true);
    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  function closeFishingPierModal() {
    stopFishingCastLoop();
    if (!el.fishingPierModal || el.fishingPierModal.classList.contains('hidden')) return;
    el.fishingPierModal.classList.add('hidden');
    audio.duckMusic(false);
    renderHomeWingBar();
    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  if (el.btnFishingPier) el.btnFishingPier.onclick = () => openFishingPierModal('cast');
  if (el.btnFishClose) el.btnFishClose.onclick = () => closeFishingPierModal();

  // ==================== MASTER BUILD LOADOUT PROFILES & BUILD WORKBENCH MODAL ====================
  let bwActiveTab = 'slots';

  function _formatDeltaChip(label, val, suffix = '') {
    if (!val) return '';
    const color = val > 0 ? '#2b8a3e' : '#c92a2a';
    const sign = val > 0 ? '+' : '';
    return `<span style="display:inline-block;padding:1px 6px;border-radius:999px;font-size:0.7rem;font-weight:700;background:${val > 0 ? '#ebfbee' : '#fff5f5'};color:${color};border:1px solid ${color};">${sign}${val}${suffix} ${label}</span>`;
  }

  function renderBuildWorkbenchModal() {
    if (!el.buildWorkbenchModal || !BuildLoadouts || !LandMake.summarizeBuildLoadouts) return;
    const sum = LandMake.summarizeBuildLoadouts(state);
    if (!sum) return;
    const cs = sum.currentStats;

    if (el.bwSummary) {
      el.bwSummary.innerHTML =
        `Current Build: <b>${cs.atk} ATK</b> · <b>${cs.maxHp} HP</b> · <b>${cs.def} DEF</b> · <b>${cs.critPct}% Crit</b> · <b>${cs.stPct}% ST</b> · <b>+${cs.bossDmgPct}% Boss</b> · <b>+${cs.lootPct}% Loot</b> · Saved Slots: <b>${sum.filledCount}/${sum.totalSlots}</b>`;
    }

    if (el.bwTabs) {
      const tabs = [
        { id: 'slots', label: `📋 4 Master Build Slots (${sum.filledCount}/4)` },
        { id: 'archetypes', label: '✨ 3 Smart Auto-Build Archetypes' },
      ];
      el.bwTabs.innerHTML = tabs.map((t) =>
        `<button class="btn${bwActiveTab === t.id ? ' btn-primary' : ''}" data-bw-tab="${t.id}" style="font-size:0.78rem;padding:5px 10px;">${t.label}</button>`
      ).join('');
      el.bwTabs.querySelectorAll('[data-bw-tab]').forEach((btn) => {
        btn.onclick = () => {
          bwActiveTab = btn.dataset.bwTab;
          renderBuildWorkbenchModal();
        };
      });
    }

    if (!el.bwBody) return;

    if (bwActiveTab === 'slots') {
      const cardsHtml = sum.slots.map((sl) => {
        if (!sl.filled) {
          return `<div style="padding:10px 12px;border-radius:10px;border:1.5px dashed #cfae70;background:#fffdf7;font-size:0.78rem;">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
              <div><b>${sl.icon} ${sl.name}</b> <span class="muted">(Empty Slot)</span></div>
              <button class="btn btn-primary" data-bw-save="${sl.id}" style="font-size:0.74rem;padding:5px 10px;">💾 Save Current Build Here</button>
            </div>
            <div class="muted" style="font-size:0.72rem;margin-top:4px;">Captures all 12 RPG systems: Weapon, Star-Forge, Awakening, Instrument, Relic, Jumi Cores, Patron, Elixir, Arcana Deck, Pet/Stance, Golem, Village Blessing, Encore, Title &amp; Aquarium Trophy!</div>
          </div>`;
        }
        const sn = sl.snapshot;
        const d = sl.diff ? sl.diff.delta : {};
        const proj = sl.diff ? sl.diff.projected : cs;
        const diffChips = [
          _formatDeltaChip('ATK', d.atk),
          _formatDeltaChip('HP', d.maxHp),
          _formatDeltaChip('DEF', d.def),
          _formatDeltaChip('Crit', d.critPct, '%'),
          _formatDeltaChip('ST', d.stPct, '%'),
          _formatDeltaChip('Boss', d.bossDmgPct, '%'),
          _formatDeltaChip('Loot', d.lootPct, '%'),
        ].filter(Boolean).join(' ');

        const gearChips = [
          `⚔ ${sn.weaponClassId}`,
          `🎵 ${sn.instrumentId}`,
          sn.relicId ? `💍 ${sn.relicId}` : null,
          `✨ ${sn.patronSpiritId}`,
          `🐾 ${sn.petSpecies} (${sn.companionStance})`,
          sn.equippedElixirId ? `🧪 ${sn.equippedElixirId}` : null,
          Array.isArray(sn.arcanaDeck) && sn.arcanaDeck.filter(Boolean).length ? `🃏 ${sn.arcanaDeck.filter(Boolean).length} Arcana` : null,
          sn.villageBlessingId ? `🎭 ${sn.villageBlessingId}` : null,
          sn.concertEncoreId ? `🎼 ${sn.concertEncoreId}` : null,
          sn.hofTitleId ? `🏆 ${sn.hofTitleId}` : null,
          sn.aquariumFishId ? `🎣 ${sn.aquariumFishId}` : null,
        ].filter(Boolean).map((x) => `<span style="padding:1px 6px;border-radius:6px;background:rgba(213,189,138,0.28);font-size:0.69rem;">${x}</span>`).join(' ');

        return `<div style="padding:10px 12px;border-radius:10px;border:2px solid ${sl.active ? '#d99b38' : '#d5bd8a'};background:${sl.active ? '#fff9e6' : '#fffdf7'};font-size:0.78rem;">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:5px;">
            <div>
              <b>${sl.icon} ${sl.name}</b>
              ${sl.active ? '<span style="margin-left:6px;padding:1px 7px;border-radius:999px;background:#e0a526;color:#241408;font-size:0.68rem;font-weight:800;">★ ACTIVE</span>' : ''}
            </div>
            <div style="font-size:0.72rem;color:#5b432c;">
              <b>${proj.atk} ATK</b> · <b>${proj.maxHp} HP</b> · <b>${proj.def} DEF</b> · <b>${proj.critPct}% Crit</b> · <b>+${proj.bossDmgPct}% Boss</b>
            </div>
          </div>
          <div style="display:flex;gap:4px;flex-wrap:wrap;margin-bottom:6px;">${gearChips}</div>
          <div style="display:flex;gap:5px;flex-wrap:wrap;align-items:center;margin-bottom:7px;">
            <span class="muted" style="font-size:0.7rem;">Diff vs Current:</span>
            ${diffChips || '<span class="muted" style="font-size:0.7rem;">Identical stats</span>'}
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button class="btn btn-primary" data-bw-apply="${sl.id}" style="font-size:0.73rem;padding:4px 10px;">⚡ Equip Loadout</button>
            <button class="btn" data-bw-save="${sl.id}" style="font-size:0.73rem;padding:4px 9px;">💾 Overwrite</button>
            <button class="btn" data-bw-rename="${sl.id}" style="font-size:0.73rem;padding:4px 9px;">✏ Rename</button>
            <button class="btn" data-bw-icon="${sl.id}" style="font-size:0.73rem;padding:4px 9px;">🎨 Icon</button>
            <button class="btn" data-bw-clear="${sl.id}" style="font-size:0.73rem;padding:4px 9px;">🗑 Clear</button>
          </div>
        </div>`;
      }).join('');

      el.bwBody.innerHTML = `<div style="display:flex;flex-direction:column;gap:9px;">${cardsHtml}</div>`;

      el.bwBody.querySelectorAll('[data-bw-save]').forEach((btn) => {
        btn.onclick = () => {
          const res = LandMake.saveMasterBuildProfile(state, btn.dataset.bwSave);
          if (res.ok) {
            if (audio && typeof audio.playLoadoutSave === 'function') audio.playLoadoutSave();
            showToast(`💾 Saved Master Build "${res.profile.icon} ${res.profile.name}"!`);
            autoSave();
            renderHomeHub();
            renderBuildWorkbenchModal();
          } else showToast(res.reason);
        };
      });
      el.bwBody.querySelectorAll('[data-bw-apply]').forEach((btn) => {
        btn.onclick = () => {
          const res = LandMake.applyMasterBuildProfile(state, btn.dataset.bwApply);
          if (res.ok) {
            if (audio && typeof audio.playLoadoutEquip === 'function') audio.playLoadoutEquip();
            showToast(`⚡ Equipped "${res.profile.icon} ${res.profile.name}" across ${res.restoredSystems} RPG systems!`);
            autoSave();
            renderHomeHub();
            renderOverworld();
            renderBuildWorkbenchModal();
          } else showToast(res.reason);
        };
      });
      el.bwBody.querySelectorAll('[data-bw-rename]').forEach((btn) => {
        btn.onclick = () => {
          const sid = btn.dataset.bwRename;
          const existing = state.buildLoadouts && state.buildLoadouts.slots && state.buildLoadouts.slots[sid];
          const nextName = window.prompt('Rename Master Build Profile:', existing ? existing.name : '');
          if (nextName && nextName.trim()) {
            const res = LandMake.renameMasterBuildProfile(state, sid, nextName.trim());
            if (res.ok) {
              audio.playSwap();
              autoSave();
              renderBuildWorkbenchModal();
            }
          }
        };
      });
      el.bwBody.querySelectorAll('[data-bw-icon]').forEach((btn) => {
        btn.onclick = () => {
          const sid = btn.dataset.bwIcon;
          const existing = state.buildLoadouts && state.buildLoadouts.slots && state.buildLoadouts.slots[sid];
          const icons = BuildLoadouts.PROFILE_ICONS;
          const curIdx = existing ? icons.indexOf(existing.icon) : 0;
          const nextIcon = icons[(curIdx + 1) % icons.length];
          const res = LandMake.renameMasterBuildProfile(state, sid, null, nextIcon);
          if (res.ok) {
            audio.playSwap();
            autoSave();
            renderBuildWorkbenchModal();
          }
        };
      });
      el.bwBody.querySelectorAll('[data-bw-clear]').forEach((btn) => {
        btn.onclick = () => {
          const res = LandMake.clearMasterBuildProfile(state, btn.dataset.bwClear);
          if (res.ok) {
            audio.playSwap();
            showToast('🗑 Cleared Master Build Slot.');
            autoSave();
            renderHomeHub();
            renderBuildWorkbenchModal();
          }
        };
      });
    } else {
      const archHtml = sum.archetypes.map((a) => {
        const isLast = sum.lastArchetypeId === a.id;
        return `<div style="padding:11px 13px;border-radius:10px;border:1.5px solid ${isLast ? a.color : '#d5bd8a'};background:#fffdf7;font-size:0.79rem;">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:4px;">
            <b>${a.icon} ${a.name}</b>
            <button class="btn btn-primary" data-bw-arch="${a.id}" style="font-size:0.74rem;padding:5px 11px;">⚡ Auto-Equip Best Owned Gear</button>
          </div>
          <div class="muted" style="font-size:0.73rem;">${a.desc}</div>
        </div>`;
      }).join('');
      el.bwBody.innerHTML = `
        <div class="muted" style="font-size:0.75rem;margin-bottom:8px;">Smart Auto-Build scans ONLY your unlocked Weapons, Star-Forge Arms, Relics, Patrons, Arcana Cards, Village Blessings, Concert Encores, Mastery Titles &amp; Aquarium Trophies to assemble the strongest owned loadout for each playstyle!</div>
        <div style="display:flex;flex-direction:column;gap:9px;">${archHtml}</div>
      `;
      el.bwBody.querySelectorAll('[data-bw-arch]').forEach((btn) => {
        btn.onclick = () => {
          const res = LandMake.applyMasterAutoArchetype(state, btn.dataset.bwArch);
          if (res.ok) {
            if (audio && typeof audio.playLoadoutEquip === 'function') audio.playLoadoutEquip();
            showToast(`✨ Auto-Equipped ${res.archetype.icon} ${res.archetype.name} (${res.stats.atk} ATK · ${res.stats.maxHp} HP · +${res.stats.bossDmgPct}% Boss)!`);
            autoSave();
            renderHomeHub();
            renderOverworld();
            renderBuildWorkbenchModal();
          } else showToast(res.reason);
        };
      });
    }

    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  function openBuildWorkbenchModal(tab) {
    if (!el.buildWorkbenchModal || !BuildLoadouts) return;
    if (tab) bwActiveTab = tab;
    if (el.pauseSettingsModal && !el.pauseSettingsModal.classList.contains('hidden')) {
      el.pauseSettingsModal.classList.add('hidden');
    }
    renderBuildWorkbenchModal();
    el.buildWorkbenchModal.classList.remove('hidden');
    audio.duckMusic(true);
    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  function closeBuildWorkbenchModal() {
    if (!el.buildWorkbenchModal || el.buildWorkbenchModal.classList.contains('hidden')) return;
    el.buildWorkbenchModal.classList.add('hidden');
    audio.duckMusic(false);
    renderHomeWingBar();
    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  if (el.btnBuildWorkbench) el.btnBuildWorkbench.onclick = () => openBuildWorkbenchModal('slots');
  if (el.btnBwClose) el.btnBwClose.onclick = () => closeBuildWorkbenchModal();

  // ==================== FA'DIEL SEASONAL FESTIVALS & MANA CALENDAR MODAL ====================
  let festActiveTab = 'grounds';

  function renderSeasonalFestivalsModal() {
    if (!el.seasonalFestivalsModal || !SeasonalFestivals || !LandMake.summarizeSeasonalFestivals) return;
    const sum = LandMake.summarizeSeasonalFestivals(state);
    if (!sum) return;
    const s = sum.season;
    const b = sum.bonuses;

    if (el.festSummary) {
      const blTxt = b.activeSeason
        ? `${b.activeSeason.icon} ${b.activeSeason.blessingName} (${b.battlesLeft} battles left)`
        : 'None active';
      el.festSummary.innerHTML =
        `Current Season: <b>${s.icon} ${s.name} (${s.seasonLabel} · Day ${sum.dayInSeason}/7)</b> · Stamp Card: <b>${b.uniqueCount}/${b.totalSeasons}</b> · Celebrations: <b>${b.totalCelebrations}</b> · Blessing: <b>${blTxt}</b>`;
    }

    if (el.festTabs) {
      const tabs = [
        { id: 'grounds', label: `🏮 Festival Grounds & Booths${sum.stampReady ? ' ★' : ''}` },
        { id: 'stamps', label: `📜 4-Season Stamp Card (${b.uniqueCount}/4)` },
      ];
      el.festTabs.innerHTML = tabs.map((t) =>
        `<button class="btn${festActiveTab === t.id ? ' btn-primary' : ''}" data-fest-tab="${t.id}" style="font-size:0.78rem;padding:5px 10px;">${t.label}</button>`
      ).join('');
      el.festTabs.querySelectorAll('[data-fest-tab]').forEach((btn) => {
        btn.onclick = () => {
          festActiveTab = btn.dataset.festTab;
          renderSeasonalFestivalsModal();
        };
      });
    }

    if (!el.festBody) return;

    if (festActiveTab === 'grounds') {
      const stallsHtml = sum.stalls.map((st) => `
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:8px 10px;border-radius:9px;border:1.5px solid ${st.bought ? '#3e7c47' : '#d5bd8a'};background:${st.bought ? '#eef9f0' : '#fffdf7'};font-size:0.78rem;flex-wrap:wrap;">
          <div>
            <b>${st.icon} ${st.name}</b>
            <div class="muted" style="font-size:0.72rem;">${st.desc}</div>
          </div>
          ${st.bought
            ? '<span style="color:#2b8a3e;font-weight:700;font-size:0.74rem;">Visited ✓</span>'
            : `<button class="btn btn-primary" data-fest-stall="${st.id}" style="font-size:0.74rem;padding:4px 10px;">💰 Buy (${st.costGold}g)</button>`}
        </div>
      `).join('');

      el.festBody.innerHTML = `
        <div style="padding:11px 13px;border-radius:10px;border:2px solid ${s.color};background:${s.bgTint};margin-bottom:10px;">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:4px;">
            <b style="font-size:0.96rem;">${s.icon} ${s.name} — ${s.seasonLabel} Festival</b>
            <span class="muted" style="font-size:0.73rem;">Next natural turn in ${sum.daysUntilNext} Mana Day${sum.daysUntilNext === 1 ? '' : 's'} · Gold: <b>${state.gold || 0}g</b></span>
          </div>
          <div class="muted" style="font-size:0.76rem;font-style:italic;margin-bottom:7px;">"${s.flavor}"</div>
          <div style="font-size:0.78rem;margin-bottom:8px;"><b>Seasonal Blessing:</b> ${s.icon} <b>${s.blessingName}</b> — ${s.blessingDesc}</div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            ${sum.stampReady
              ? `<button id="btn-fest-celebrate" class="btn btn-primary">🎉 Celebrate &amp; Stamp Season (Free Gift + 3-Battle Blessing!)</button>`
              : `<button class="btn" disabled style="opacity:0.75;">✓ Celebrated This Cycle</button>`}
            <button id="btn-fest-shift" class="btn" title="Light the Seasonal Lantern to invite the next Season right away!">🏮 Lantern Season Shift (${sum.lanternCost}g)</button>
          </div>
        </div>
        <div class="muted" style="font-size:0.75rem;margin-bottom:6px;"><b>🎪 Rotating ${s.seasonLabel} Festival Booths (1 visit each per cycle):</b></div>
        <div style="display:flex;flex-direction:column;gap:7px;">${stallsHtml}</div>
      `;

      const celBtn = document.getElementById('btn-fest-celebrate');
      if (celBtn) {
        celBtn.onclick = () => {
          const res = LandMake.celebrateSeasonalFestival(state);
          if (res.ok) {
            if (audio && typeof audio.playSeasonStamp === 'function') audio.playSeasonStamp();
            showToast(`${res.season.icon} Celebrated ${res.season.name}! +${res.giftGold}g & ${res.season.blessingName} active!`);
            autoSave();
            renderHomeHub();
            renderTopStatus();
            renderSeasonalFestivalsModal();
          } else showToast(res.reason);
        };
      }
      const shiftBtn = document.getElementById('btn-fest-shift');
      if (shiftBtn) {
        shiftBtn.onclick = () => {
          const res = LandMake.shiftFestivalSeason(state);
          if (res.ok) {
            if (audio && typeof audio.playFestivalBell === 'function') audio.playFestivalBell();
            showToast(`🏮 Lantern lit! Fa'Diel welcomes ${res.season.icon} ${res.season.name}!`);
            autoSave();
            renderHomeHub();
            renderTopStatus();
            renderSeasonalFestivalsModal();
          } else showToast(res.reason);
        };
      }
      el.festBody.querySelectorAll('[data-fest-stall]').forEach((btn) => {
        btn.onclick = () => {
          const res = LandMake.buySeasonalStall(state, btn.dataset.festStall);
          if (res.ok) {
            if (audio && typeof audio.playFestivalBell === 'function') audio.playFestivalBell();
            showToast(`${res.stall.icon} Purchased ${res.stall.name}! (${res.stall.desc})`);
            autoSave();
            renderHomeHub();
            renderTopStatus();
            renderSeasonalFestivalsModal();
          } else showToast(res.reason);
        };
      });
    } else {
      const cardHtml = sum.stampCard.map((sc) => `
        <div style="padding:10px;border-radius:9px;border:2px solid ${sc.stamped ? sc.color : '#d5bd8a'};background:${sc.stamped ? '#fffdf7' : '#f4ecd8'};text-align:center;font-size:0.78rem;">
          <div style="font-size:1.5rem;">${sc.icon}</div>
          <div><b>${sc.seasonLabel}</b></div>
          <div class="muted" style="font-size:0.7rem;">${sc.name}</div>
          <div style="margin-top:5px;font-weight:700;color:${sc.stamped ? '#2b8a3e' : '#7a654a'};">${sc.stamped ? '★ STAMPED' : (sc.isCurrent ? '✨ Open Now!' : 'Unstamped')}</div>
        </div>
      `).join('');
      const msHtml = sum.milestones.map((m) => `
        <div style="padding:8px 10px;border-radius:8px;border:1.5px solid ${m.unlocked ? '#2f9e44' : '#d5bd8a'};background:${m.unlocked ? '#ebfbee' : '#fffdf5'};margin-bottom:6px;font-size:0.78rem;">
          <b>${m.icon} ${m.title}</b> — ${m.unlocked ? '<span style="color:#2b8a3e;font-weight:700;">UNLOCKED ✓</span>' : '<span class="muted">Locked</span>'}
          <div class="muted" style="font-size:0.72rem;">${m.desc}</div>
        </div>
      `).join('');
      el.festBody.innerHTML = `
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:8px;margin-bottom:12px;">${cardHtml}</div>
        <div class="muted" style="font-size:0.75rem;margin-bottom:6px;"><b>🏆 Permanent Master of Seasons Milestones:</b></div>
        ${msHtml}
      `;
    }

    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  function openSeasonalFestivalsModal(tab) {
    if (!el.seasonalFestivalsModal || !SeasonalFestivals) return;
    if (tab) festActiveTab = tab;
    closeAllOverlayModalsForCombat(el.seasonalFestivalsModal);
    renderSeasonalFestivalsModal();
    el.seasonalFestivalsModal.classList.remove('hidden');
    audio.duckMusic(true);
    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  function closeSeasonalFestivalsModal() {
    if (!el.seasonalFestivalsModal || el.seasonalFestivalsModal.classList.contains('hidden')) return;
    el.seasonalFestivalsModal.classList.add('hidden');
    audio.duckMusic(false);
    renderHomeWingBar();
    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  if (el.btnSeasonalFestivals) el.btnSeasonalFestivals.onclick = () => openSeasonalFestivalsModal('grounds');
  if (el.btnFestClose) el.btnFestClose.onclick = () => closeSeasonalFestivalsModal();

  // ==================== QUICK-COMMAND PALETTE (CTRL+K / ⌘ JUMP UNIVERSAL LAUNCHER) ====================
  let cmdActiveCat = 'all';
  let cmdSelectedIndex = 0;
  let cmdCurrentResults = [];

  function executeCommandPaletteItem(item) {
    if (!item || !item.action) return;
    if (CommandPalette) CommandPalette.recordRecentId(item.id);
    closeCommandPaletteModal();
    if (audio && typeof audio.playSwap === 'function') audio.playSwap();

    const act = item.action;
    if (act === 'action:rest') {
      switchScreen('home');
      const btn = document.getElementById('btn-rest');
      if (btn) btn.click();
      return;
    }
    if (act === 'action:save') {
      autoSave();
      showToast('💾 Adventure saved to Storybook Shelf!');
      return;
    }
    if (act === 'action:overworld') { switchScreen('overworld'); return; }
    if (act === 'action:home') { switchScreen('home'); return; }
    if (act === 'action:auto_boss') {
      if (LandMake.applyMasterAutoArchetype) {
        const res = LandMake.applyMasterAutoArchetype(state, 'boss_slayer');
        if (res && res.ok) {
          if (audio && audio.playLoadoutEquip) audio.playLoadoutEquip();
          showToast(`⚔ Auto-Equipped Boss-Slayer Vanguard (${res.stats.atk} ATK · +${res.stats.bossDmgPct}% Boss)!`);
          autoSave();
          renderHomeHub();
          renderTopStatus();
        }
      }
      return;
    }
    if (act === 'action:oracle_best') {
      switchScreen('overworld');
      if (OverworldOracle) {
        const sum = OverworldOracle.summarizeOracle(state, { LandMake, Schemas });
        if (sum.bestPlacement) {
          highlightOracleMove(sum.bestPlacement.artifactId, sum.bestPlacement.col, sum.bestPlacement.row);
          showToast(`🧭 Highlighted #1 Oracle Move: ${sum.bestPlacement.artifact.landName} → (${sum.bestPlacement.col + 1},${sum.bestPlacement.row + 1})`);
        } else if (sum.bestExpedition) {
          highlightOracleMove(null, sum.bestExpedition.col, sum.bestExpedition.row);
          showToast(`🧭 Highlighted #1 Ready Adventure: ${sum.bestExpedition.artifact.landName}`);
        }
      }
      return;
    }
    if (act.startsWith('modal:')) {
      const target = act.slice(6);
      if (target === 'grand_almanac') { openGrandAlmanacModal(); return; }
      if (target === 'build_workbench') { switchScreen('home'); openBuildWorkbenchModal('slots'); return; }
      if (target === 'star_forge') { switchScreen('home'); openStarForgeModal('forge'); return; }
      if (target === 'hall_of_fame') { switchScreen('home'); openHallOfFameModal('sandbox'); return; }
      if (target === 'combo_trials') { switchScreen('home'); openComboTrialsModal('all'); return; }
      if (target === 'run_chronicles') { switchScreen('home'); openHallOfFameModal('chronicles'); return; }
      if (target === 'fishing_pier') { switchScreen('home'); openFishingPierModal('cast'); return; }
      if (target === 'seasonal_festivals') { switchScreen('home'); openSeasonalFestivalsModal('grounds'); return; }
      if (target === 'guild_hall') { switchScreen('home'); openGuildHallModal('contracts'); return; }
      if (target === 'pet_colosseum') { switchScreen('home'); openPetColosseumModal('hatchery'); return; }
      if (target === 'companion_tactics') { switchScreen('home'); openCompanionTacticsModal(); return; }
      if (target === 'home_estate') { switchScreen('home'); openHomeEstateModal('diorama'); return; }
      if (target === 'arcana_grimoire') { switchScreen('home'); openArcanaGrimoireModal('deck'); return; }
      if (target === 'skyship_fleet') { switchScreen('home'); openSkyshipFleetModal('chart'); return; }
      if (target === 'alchemy_satchel') { switchScreen('home'); openAlchemySatchelModal('elixirs'); return; }
      if (target === 'village_theater') { switchScreen('home'); openVillageTheaterModal('square'); return; }
      if (target === 'concert_hall') { switchScreen('home'); openConcertHallModal('sequencer'); return; }
      if (target === 'audio_studio') { openAudioStudioModal('mixer'); return; }
      if (target === 'photo_studio') { openPhotoStudioModal('compose'); return; }
      if (target === 'treasure_museum') { switchScreen('home'); openTreasureMuseumModal('all'); return; }
      if (target === 'hero_classes') { switchScreen('home'); openHeroClassesModal('tree'); return; }
      if (target === 'spell_grimoire') { switchScreen('home'); openSpellGrimoireModal('wheel'); return; }
      if (target === 'boss_souls') { switchScreen('home'); openBossSoulsModal('ring'); return; }
      if (target === 'armor_smithy') { switchScreen('home'); openArmorSmithyModal('forge'); return; }
      if (target === 'boss_crucible') { switchScreen('home'); openBossCrucibleModal('ladder'); return; }
      if (target === 'bond_parlor') { switchScreen('home'); openBondParlorModal('parlor'); return; }
      if (target === 'mana_greenhouse') { switchScreen('home'); openManaGreenhouseModal('garden'); return; }
      if (target === 'ancient_shrines') { openAncientShrinesModal('radar'); return; }
      if (target === 'mana_cards') { switchScreen('home'); openManaCardsModal('duel'); return; }
      if (target === 'ulkan_mines') { switchScreen('home'); openUlkanMinesModal('dig'); return; }
      if (target === 'geo_academy') { switchScreen('home'); openGeoAcademyModal('lab'); return; }
      if (target === 'niccolo_bazaar') { switchScreen('home'); openNiccoloBazaarModal('market'); return; }
      if (target === 'jumi_workshop') { switchScreen('home'); openJumiWorkshopModal('sockets'); return; }
      if (target === 'hearth_kitchen') { switchScreen('home'); openHearthKitchenModal('recipes'); return; }
      if (target === 'mana_labyrinth') { switchScreen('home'); openManaLabyrinthModal('map'); return; }
      if (target === 'weapon_awakening') { switchScreen('home'); openWeaponAwakeningModal(); return; }
      if (target === 'spirit_sanctuary') { switchScreen('home'); openSpiritSanctuaryModal('harmony'); return; }
      if (target === 'daily_board') { switchScreen('home'); openDailyBoardModal(); return; }
      if (target === 'world_events') { switchScreen('overworld'); openWorldEventsModal(); return; }
      if (target === 'map_blueprints') { switchScreen('overworld'); openMapBlueprintsModal('curated'); return; }
      if (target === 'quest_flowchart') { openQuestFlowchartModal(); return; }
      if (target === 'ring_land') { switchScreen('home'); openRingLandModal(); return; }
      if (target === 'constellation') { switchScreen('home'); openConstellationModal(); return; }
      if (target === 'codex') { switchScreen('home'); openCodexModal('rematch'); return; }
      if (target === 'lore_compendium') { openLoreCompendiumModal('all'); return; }
      if (target === 'challenge_seals') { switchScreen('home'); openChallengeSealsModal(); return; }
      if (target === 'pause_settings') { openPauseSettingsModal(); return; }
      return;
    }
    if (act.startsWith('land:')) {
      const artId = act.slice(5);
      const pos = state.placedArtifacts && state.placedArtifacts[artId];
      if (pos) {
        switchScreen('overworld');
        highlightOracleMove(null, pos.col, pos.row);
        const tile = state.grid && state.grid[pos.row] && state.grid[pos.row][pos.col];
        if (tile && tile.artifactId) promptEnterDungeon(tile);
      }
      return;
    }
    if (act.startsWith('quest:')) {
      const targetArt = item.targetArtifactId;
      const pos = targetArt && state.placedArtifacts && state.placedArtifacts[targetArt];
      switchScreen('overworld');
      if (pos) {
        highlightOracleMove(null, pos.col, pos.row);
        const tile = state.grid && state.grid[pos.row] && state.grid[pos.row][pos.col];
        if (tile && tile.artifactId) promptEnterDungeon(tile);
      }
    }
  }

  function renderCommandPaletteModal() {
    if (!el.commandPaletteModal || !CommandPalette) return;
    const query = el.cmdSearchInput ? el.cmdSearchInput.value : '';
    cmdCurrentResults = CommandPalette.searchPalette(state, query, cmdActiveCat, { LOM: window.LOM, Schemas, HomeWings });
    if (cmdSelectedIndex >= cmdCurrentResults.length) cmdSelectedIndex = Math.max(0, cmdCurrentResults.length - 1);

    if (el.cmdCats) {
      el.cmdCats.innerHTML = CommandPalette.CATEGORIES.map((c) =>
        `<button type="button" class="btn${cmdActiveCat === c.id ? ' btn-primary' : ''}" data-cmd-cat="${c.id}" style="font-size:0.74rem;padding:4px 9px;">${c.icon} ${c.label}</button>`
      ).join('');
      el.cmdCats.querySelectorAll('[data-cmd-cat]').forEach((btn) => {
        btn.onclick = () => {
          cmdActiveCat = btn.dataset.cmdCat;
          cmdSelectedIndex = 0;
          renderCommandPaletteModal();
        };
      });
    }

    if (!el.cmdList) return;
    if (cmdCurrentResults.length === 0) {
      el.cmdList.innerHTML = '<div class="muted" style="padding:12px;text-align:center;font-size:0.8rem;">No matching Lands, Facilities, Quests, or Actions found.</div>';
      return;
    }

    el.cmdList.innerHTML = cmdCurrentResults.slice(0, 24).map((item, idx) => {
      const isActive = idx === cmdSelectedIndex;
      const recentTag = item.isRecent ? '<span style="padding:1px 6px;border-radius:999px;background:#e7f5ff;color:#1971c2;font-size:0.65rem;font-weight:700;margin-left:5px;">RECENT</span>' : '';
      const alertPip = item.badge ? `<span class="wing-alert-pip" title="${item.badge.reason}">★</span>` : '';
      return `<button type="button" class="cmd-item${isActive ? ' cmd-active' : ''}" data-cmd-idx="${idx}">
        <div>
          <div style="font-size:0.84rem;font-weight:700;">${item.icon} ${item.title}${recentTag}${alertPip}</div>
          <div class="muted" style="font-size:0.72rem;">${item.subtitle}</div>
        </div>
        <span class="muted" style="font-size:0.7rem;white-space:nowrap;">↵ Go</span>
      </button>`;
    }).join('');

    el.cmdList.querySelectorAll('[data-cmd-idx]').forEach((btn) => {
      btn.onclick = () => {
        const idx = Number(btn.dataset.cmdIdx);
        if (cmdCurrentResults[idx]) executeCommandPaletteItem(cmdCurrentResults[idx]);
      };
    });

    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  function openCommandPaletteModal() {
    if (!el.commandPaletteModal || !CommandPalette) return;
    if (screen === 'combat') return;
    if (el.titleOverlay && !el.titleOverlay.classList.contains('hidden')) return;
    cmdSelectedIndex = 0;
    if (el.cmdSearchInput) el.cmdSearchInput.value = '';
    el.commandPaletteModal.classList.remove('hidden');
    renderCommandPaletteModal();
    if (el.cmdSearchInput && !(gamepadUI && gamepadUI.activeGamepadMode)) {
      setTimeout(() => el.cmdSearchInput && el.cmdSearchInput.focus(), 10);
    }
    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  function closeCommandPaletteModal() {
    if (!el.commandPaletteModal || el.commandPaletteModal.classList.contains('hidden')) return;
    el.commandPaletteModal.classList.add('hidden');
    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  if (el.btnCommandPalette) el.btnCommandPalette.onclick = () => openCommandPaletteModal();
  if (el.btnCmdClose) el.btnCmdClose.onclick = () => closeCommandPaletteModal();
  if (el.cmdSearchInput) {
    el.cmdSearchInput.addEventListener('input', () => {
      cmdSelectedIndex = 0;
      renderCommandPaletteModal();
    });
  }

  const StoryChronicle = window.LOM && window.LOM.StoryChronicle;
  let scActiveTab = 'chapters';

  function playStoryCutscene(chapterId, onDone) {
    if (!StoryChronicle) return;
    const ch = StoryChronicle.CHAPTER_BY_ID[chapterId];
    if (!ch || !ch.cutscene) return;
    closeStoryChronicleModal();
    const activeGuestId = state && state.storyGuests && state.storyGuests.activeGuestId;
    const cameoBeat = StoryChronicle.getCompanionCameo ? StoryChronicle.getCompanionCameo(chapterId, activeGuestId) : null;
    const beats = cameoBeat ? [...(ch.cutscene.beats || []), cameoBeat] : (ch.cutscene.beats || []).slice();
    const choices = ch.cutscene.choices || [];
    const sceneBg = ch.cutscene.bgImage || ch.bgImage || null;
    let step = 0;

    const showBeat = () => {
      const b = beats[step];
      if (!b) {
        // Climax Branching Fate Choice!
        const existingChoice = state.storyChronicle && state.storyChronicle.choices && state.storyChronicle.choices[chapterId];
        showStoryModal({
          icon: ch.icon,
          portraitSrc: 'assets/characters/hero_portrait.jpg',
          bgImage: sceneBg,
          sceneBadge: `${ch.act} · Fate Crossroads`,
          title: `${ch.cutscene.title} — Fate Choice`,
          speaker: `Chapter ${ch.roman} Crossroads${existingChoice ? ' (Replay)' : ''}`,
          body: existingChoice
            ? `Your Chronicle already recorded: "${existingChoice.note}" — pick any vow below to revisit its resonance.`
            : 'Your words shape the living Ink of Fa\'Diel and guide your Hero\'s Ending Path:',
          choices: choices.map((c) => ({
            label: c.label,
            sub: c.sub,
            primary: existingChoice ? existingChoice.choiceId === c.id : false,
            onSelect: () => {
              const res = LandMake.recordStoryChoice(state, chapterId, c.id);
              audio.playResonance();
              autoSave();
              renderTopStatus();
              if (screen === 'home') renderHomeHub();
              if (screen === 'overworld') renderOverworld();
              showStoryModal({
                icon: ch.icon,
                portraitSrc: beats[0] ? beats[0].portraitSrc : 'assets/characters/lil_sprout.jpg',
                bgImage: sceneBg,
                sceneBadge: `${StoryChronicle.FATE_PATHS[c.fate].icon} ${StoryChronicle.FATE_PATHS[c.fate].name}`,
                title: `📜 Chronicle Inscribed — Chapter ${ch.roman}`,
                speaker: `${StoryChronicle.FATE_PATHS[c.fate].icon} ${StoryChronicle.FATE_PATHS[c.fate].name}`,
                body: c.reply,
                rewardsHtml: res.alreadyChosen
                  ? `<b>Dominant Fate Path:</b> ${res.dominantFate.icon} ${res.dominantFate.name} (${res.dominantFate.perkLabel})`
                  : `<b>+${c.points} ${StoryChronicle.FATE_PATHS[c.fate].shortName} Fate!</b><br><i>${c.chronicleNote}</i><br><b>Active Path:</b> ${res.dominantFate.icon} ${res.dominantFate.name} (${res.dominantFate.perkLabel})`,
                btnLabel: 'Continue Journey ▸',
                onConfirm: () => { if (typeof onDone === 'function') onDone(); },
              });
            },
          })),
          btnLabel: '',
          onCancel: () => { if (typeof onDone === 'function') onDone(); },
        });
        return;
      }
      showStoryModal({
        icon: b.icon || ch.icon,
        portraitSrc: b.portraitSrc || null,
        bgImage: b.bgImage || sceneBg,
        sceneBadge: `${ch.act} · Scene ${step + 1}/${beats.length}`,
        title: ch.cutscene.title,
        speaker: b.speaker,
        body: b.text,
        btnLabel: step + 1 < beats.length ? 'Next Scene ▸' : 'Make Your Choice ✦',
        onConfirm: () => {
          step += 1;
          showBeat();
        },
        onCancel: () => { if (typeof onDone === 'function') onDone(); },
      });
    };
    showBeat();
  }

  function playChapterClimaxCutscene(chapterId, onDone) {
    if (!StoryChronicle) return;
    const ch = StoryChronicle.CHAPTER_BY_ID[chapterId];
    const climax = ch && ch.climaxCutscene;
    if (!ch || !climax || !Array.isArray(climax.beats) || climax.beats.length === 0) {
      if (typeof onDone === 'function') onDone();
      return;
    }
    closeStoryChronicleModal();
    const beats = climax.beats;
    let step = 0;
    const showBeat = () => {
      const b = beats[step];
      if (!b) {
        if (LandMake.recordClimaxSceneWatched) LandMake.recordClimaxSceneWatched(state, chapterId);
        autoSave();
        if (typeof onDone === 'function') onDone();
        return;
      }
      showStoryModal({
        icon: b.icon || ch.icon,
        portraitSrc: b.portraitSrc || null,
        bgImage: climax.bgImage || ch.bgImage || null,
        sceneBadge: `★ Chapter ${ch.roman} Finale (${step + 1}/${beats.length})`,
        title: climax.title,
        speaker: b.speaker,
        body: b.text,
        btnLabel: step + 1 < beats.length ? 'Next Scene ▸' : 'Conclude Chapter ★',
        onConfirm: () => { step += 1; showBeat(); },
        onCancel: () => { if (typeof onDone === 'function') onDone(); },
      });
    };
    showBeat();
  }

  function playHearthSkit(skitId, onDone) {
    if (!StoryChronicle) return;
    const skit = StoryChronicle.SKIT_BY_ID && StoryChronicle.SKIT_BY_ID[skitId];
    if (!skit) return;
    closeStoryChronicleModal();
    const beats = skit.beats || [];
    const choices = skit.choices || [];
    let step = 0;
    const showBeat = () => {
      const b = beats[step];
      if (!b) {
        const existing = state.storyChronicle && state.storyChronicle.skitChoices && state.storyChronicle.skitChoices[skitId];
        showStoryModal({
          icon: skit.icon,
          portraitSrc: 'assets/characters/hero_portrait.jpg',
          bgImage: skit.bgImage || null,
          sceneBadge: `🔥 Hearth Skit · Chapter ${skit.chapterNum}`,
          title: `${skit.title} — Your Reply`,
          speaker: existing ? 'Hearth Banter (Replay)' : 'Join the Conversation',
          body: 'Your companions turn toward the firelight, waiting for your take:',
          choices: choices.map((c) => ({
            label: c.label,
            sub: `+1 ${StoryChronicle.FATE_PATHS[c.fate].shortName} Fate${existing ? '' : ` · +${skit.rewardGold}g · +${skit.rewardBondXp} Guest Bond XP`}`,
            primary: existing ? existing.choiceId === c.id : false,
            onSelect: () => {
              const res = LandMake.watchStorySkit(state, skitId, c.id);
              audio.playResonance();
              autoSave();
              renderTopStatus();
              if (screen === 'home') renderHomeHub();
              if (screen === 'overworld') renderOverworld();
              showStoryModal({
                icon: skit.icon,
                portraitSrc: beats[0] ? beats[0].portraitSrc : 'assets/characters/lil_sprout.jpg',
                bgImage: skit.bgImage || null,
                sceneBadge: `🔥 Hearth Bond Deepened`,
                title: skit.title,
                speaker: `${StoryChronicle.FATE_PATHS[c.fate].icon} ${StoryChronicle.FATE_PATHS[c.fate].shortName} Resonance`,
                body: c.reply,
                rewardsHtml: res.alreadyWatched
                  ? `<b>Hearth Skit Replayed!</b> Chronicle Rank: ${res.rankInfo.icon} <b>${res.rankInfo.title}</b>`
                  : `<b>+${res.goldAwarded}g Lucre · +1 ${StoryChronicle.FATE_PATHS[c.fate].shortName} Fate${res.bondXpAwarded > 0 ? ` · +${res.bondXpAwarded} Guest Bond XP!` : ''}</b><br>Chronicle Rank: ${res.rankInfo.icon} <b>${res.rankInfo.title}</b>`,
                btnLabel: 'Back to Hearth ▸',
                onConfirm: () => { if (typeof onDone === 'function') onDone(); },
              });
            },
          })),
          btnLabel: '',
          onCancel: () => { if (typeof onDone === 'function') onDone(); },
        });
        return;
      }
      showStoryModal({
        icon: b.icon || skit.icon,
        portraitSrc: b.portraitSrc || null,
        bgImage: skit.bgImage || null,
        sceneBadge: `🔥 Hearth Skit (${step + 1}/${beats.length})`,
        title: skit.title,
        speaker: b.speaker,
        body: b.text,
        btnLabel: step + 1 < beats.length ? 'Next Line ▸' : 'Respond to Party ✦',
        onConfirm: () => { step += 1; showBeat(); },
        onCancel: () => { if (typeof onDone === 'function') onDone(); },
      });
    };
    showBeat();
  }

  function playTrueEndingFinale(onDone) {
    if (!StoryChronicle) return;
    const snap = LandMake.getStoryProgressionSnapshot(state);
    if (!snap) return;
    closeStoryChronicleModal();
    const ep = snap.dominantFate;
    const sgMod = window.LOM && window.LOM.StoryGuests;
    const recruited = (state.storyGuests && Array.isArray(state.storyGuests.unlocked)) ? state.storyGuests.unlocked : [];
    const companionFarewell = recruited.length > 0 && sgMod && sgMod.STORY_GUESTS
      ? {
          speaker: `Farewell Chorus (${recruited.length} Recruited Companions)`,
          icon: '🤝',
          portraitSrc: (sgMod.STORY_GUESTS[recruited[0]] && sgMod.STORY_GUESTS[recruited[0]].portrait) || 'assets/characters/teacup_spirit.jpg',
          bgImage: 'assets/backgrounds/home_village.jpg',
          text: recruited
            .map((id) => sgMod.STORY_GUESTS[id])
            .filter(Boolean)
            .slice(0, 4)
            .map((g) => `${g.icon} ${g.name}: ${g.barkJoin}`)
            .join(' '),
        }
      : null;

    const scenes = [
      ...(ep.endingScenes || []),
      ...(companionFarewell ? [companionFarewell] : []),
      {
        speaker: `${ep.icon} ${ep.epilogueTitle}`,
        icon: '🌟',
        portraitSrc: 'assets/characters/hero_portrait.jpg',
        bgImage: ep.endingBg || 'assets/backgrounds/mana_sanctuary.jpg',
        text: ep.epilogueBody,
        isSummary: true,
      },
    ];
    let step = 0;
    try { audio.startBgm('ending'); } catch {}
    const showScene = () => {
      const s = scenes[step];
      if (!s) {
        if (LandMake.recordEndingWatched) LandMake.recordEndingWatched(state);
        autoSave();
        if (typeof onDone === 'function') onDone();
        return;
      }
      const summaryHtml = s.isSummary
        ? `<div style="text-align:left;padding:8px 10px;border-radius:9px;background:#fff8e6;border:1.5px solid #d9a441;font-size:0.78rem;">` +
          `<b>👑 ${state.hero.name} — ${snap.activeTitle}</b> (${snap.rankInfo.icon} ${snap.rankInfo.title})<br>` +
          `<b>Chapters Sealed:</b> ${snap.claimedCount}/${snap.totalChapters} · <b>Bosses Vanquished:</b> ${snap.bossLog.filter((b) => b.defeated).length}/20 · <b>Hearth Skits:</b> ${snap.watchedSkitsCount}/${snap.totalSkits}<br>` +
          `<b>Fate Path:</b> ${ep.icon} ${ep.name} (${ep.perkLabel})</div>`
        : '';
      showStoryModal({
        icon: s.icon,
        portraitSrc: s.portraitSrc,
        bgImage: s.bgImage,
        sceneBadge: `🌟 TRUE ENDING FINALE (${step + 1}/${scenes.length})`,
        title: ep.epilogueTitle,
        speaker: s.speaker,
        body: s.text,
        rewardsHtml: summaryHtml,
        btnLabel: step + 1 < scenes.length ? 'Next Page ▸' : 'Seal the Storybook 🌟',
        onConfirm: () => { step += 1; showScene(); },
        onCancel: () => { if (typeof onDone === 'function') onDone(); },
      });
    };
    showScene();
  }

  function renderStoryChronicleModal() {
    if (!StoryChronicle || !el.storyChronicleModal) return;
    LandMake.syncStoryChronicle(state);
    const snap = LandMake.getStoryProgressionSnapshot(state);
    const compass = LandMake.getStoryCompass ? LandMake.getStoryCompass(state) : null;
    if (!snap) return;

    if (el.scSummary) {
      el.scSummary.innerHTML =
        `<b>${snap.currentChapter.icon} Chapter ${snap.currentChapter.roman}/${snap.totalChapters}</b> (${snap.overallPct}% Saga) · ` +
        `<b>${snap.rankInfo.icon} ${snap.rankInfo.title}</b> · ` +
        `<b>${snap.dominantFate.icon} ${snap.dominantFate.name}</b> · Title: <b>${snap.activeTitle}</b> · ` +
        `Blessings: <b>+${snap.bonuses.bonusMaxHp} HP / +${snap.bonuses.bonusAtk} ATK / +${snap.bonuses.bonusDef} DEF / +${snap.bonuses.bonusCritPct}% Crit</b>`;
    }
    if (el.scTabs) {
      const tabs = [
        ['chapters', `📖 Chapters (${snap.claimedCount}/${snap.totalChapters})`],
        ['skits', `🔥 Hearth Skits (${snap.watchedSkitsCount}/${snap.totalSkits})${snap.newSkitsCount > 0 ? ` ✦${snap.newSkitsCount}` : ''}`],
        ['fate', `⚖ Fate & Endings (${snap.choicesLedger.length}/${snap.totalChapters})`],
        ['bosses', `🎭 Boss Tales (${snap.bossLog.filter((b) => b.defeated).length}/20)`],
      ];
      el.scTabs.innerHTML = tabs.map(([id, lbl]) =>
        `<button class="btn ${scActiveTab === id ? 'btn-primary' : ''}" data-sc-tab="${id}" style="padding:4px 10px;font-size:0.76rem;">${lbl}</button>`
      ).join('');
      el.scTabs.querySelectorAll('button').forEach((btn) => {
        btn.onclick = () => {
          scActiveTab = btn.dataset.scTab || 'chapters';
          audio.playSwap();
          renderStoryChronicleModal();
        };
      });
    }
    if (!el.scBody) return;

    if (scActiveTab === 'skits') {
      const sgMap = (window.LOM && window.LOM.StoryGuests && window.LOM.StoryGuests.STORY_GUESTS) || {};
      const header = `<div style="padding:8px 10px;border-radius:9px;background:#fff8e6;border:1.5px solid #d9a441;font-size:0.78rem;">` +
        `<b>🔥 Tales by the Hearth (${snap.watchedSkitsCount}/${snap.totalSkits} Shared):</b> Watch multi-character party banter to earn <b>Lucre</b>, <b>Guest Bond XP</b>, <b>Fate Alignment</b> &amp; <b>Chronicle Rank</b>!` +
        `</div>`;
      const cards = snap.skits.map((sk) => {
        const castNames = (sk.participants || []).map((id) => (sgMap[id] ? `${sgMap[id].icon} ${sgMap[id].name}` : id)).join(' · ');
        const btnHtml = sk.unlocked
          ? `<button class="btn ${sk.isNew ? 'btn-primary' : ''}" data-sc-skit="${sk.id}" style="padding:3px 10px;font-size:0.73rem;">${sk.watched ? '🎬 Replay Skit' : '🔥 Watch Skit ✦'}</button>`
          : `<span class="muted" style="font-size:0.72rem;">🔒 Locked (Ch.${sk.chapterNum})</span>`;
        return `<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;padding:8px 10px;border-radius:9px;border:1.5px solid ${sk.watched ? '#4d9b58' : sk.isNew ? '#d9822b' : '#d5c7aa'};background:${sk.watched ? '#f1faf0' : sk.isNew ? '#fffbe6' : '#f5efe1'};opacity:${sk.unlocked ? 1 : 0.7};">
          <div style="flex:1;min-width:200px;">
            <div style="font-size:0.84rem;"><b>${sk.icon} ${sk.title}</b> ${sk.watched ? '<span style="color:#2d7a42;font-size:0.72rem;font-weight:bold;">★ SHARED</span>' : sk.isNew ? '<span style="color:#c96a16;font-size:0.72rem;font-weight:bold;">✦ NEW!</span>' : ''}</div>
            <div class="muted" style="font-size:0.72rem;">Cast: ${castNames || "Lil' Sprout & Hero"} · Reward: +${sk.rewardGold}g · +${sk.rewardBondXp} Bond XP · +1 Fate</div>
          </div>
          <div>${btnHtml}</div>
        </div>`;
      }).join('');
      el.scBody.innerHTML = header + cards;
      el.scBody.querySelectorAll('[data-sc-skit]').forEach((btn) => {
        btn.onclick = () => playHearthSkit(btn.dataset.scSkit, () => openStoryChronicleModal('skits'));
      });
      return;
    }

    if (scActiveTab === 'fate') {
      const totalPts = Math.max(1, snap.dominantFate.totalPoints);
      const bars = StoryChronicle.FATE_IDS.map((fid) => {
        const fp = StoryChronicle.FATE_PATHS[fid];
        const pts = snap.fatePoints[fid] || 0;
        const pct = Math.round((pts / totalPts) * 100);
        const isDom = snap.dominantFate.id === fid && snap.dominantFate.totalPoints > 0;
        return `<div style="padding:7px 9px;border-radius:8px;border:1.5px solid ${isDom ? fp.color : '#d5bd8a'};background:${isDom ? '#fffbe6' : '#fffdf6'};">
          <div style="display:flex;justify-content:space-between;align-items:center;font-size:0.8rem;">
            <b>${fp.icon} ${fp.name}${isDom ? ' ★ ACTIVE PATH' : ''}</b>
            <span><b>${pts}</b> pts</span>
          </div>
          <div class="muted" style="font-size:0.73rem;margin:2px 0 4px;">${fp.virtue} · <b>${fp.perkLabel}</b></div>
          <div style="height:6px;border-radius:4px;background:#e6d9be;overflow:hidden;"><div style="height:100%;width:${pct}%;background:${fp.color};"></div></div>
        </div>`;
      }).join('');
      const ep = snap.dominantFate;
      const playEndBtn = snap.epilogueUnlocked
        ? `<button id="btn-sc-play-ending" class="btn btn-primary" style="margin-top:8px;padding:4px 12px;font-size:0.76rem;background:#d9a441;color:#24170c;">🌟 Play Illustrated True Ending Finale</button>`
        : `<button id="btn-sc-play-ending" class="btn" style="margin-top:8px;padding:4px 10px;font-size:0.73rem;">🔮 Preview Destiny Epilogue Vision</button>`;
      const epCard = `<div style="padding:10px 12px;border-radius:10px;border:2px solid ${ep.color};background:linear-gradient(135deg,#2a1f36,#3e2a4a);color:#fff8e8;">
        <div style="font-weight:bold;font-size:0.88rem;color:${ep.color};margin-bottom:4px;">${snap.epilogueUnlocked ? '🌟 UNLOCKED ENDING' : '🔮 DESTINY EPILOGUE PREVIEW'} — ${ep.epilogueTitle}</div>
        <div style="font-size:0.8rem;line-height:1.45;">${snap.epilogueUnlocked ? ep.epilogueBody : 'Complete Chapter VI or VII to seal your True Epilogue! Your current vows guide Fa\'Diel toward: "' + ep.epilogueTitle + '".'}</div>
        ${playEndBtn}
      </div>`;
      const ledger = snap.choicesLedger.length > 0
        ? snap.choicesLedger.map((c) => {
            const fp = StoryChronicle.FATE_PATHS[c.fate];
            return `<div style="padding:5px 8px;border-radius:7px;background:#fffdf6;border:1px solid #e3d5b7;font-size:0.76rem;"><b>Ch.${c.chapterRoman}</b> (${fp ? fp.icon + ' ' + fp.shortName : c.fate}): ${c.note}</div>`;
          }).join('')
        : '<div class="muted" style="font-size:0.78rem;padding:8px;">Watch Chapter I\'s Story Cutscene to inscribe your very first Fate Choice!</div>';
      const timelineHtml = snap.timeline && snap.timeline.length > 0
        ? snap.timeline.slice(0, 12).map((t) =>
            `<div style="padding:4px 8px;border-radius:6px;background:#faf3e0;border-left:3px solid #c9922c;font-size:0.73rem;">${t.icon} <b>Day ${t.day} · ${t.tag}:</b> ${t.text}</div>`
          ).join('')
        : '<div class="muted" style="font-size:0.74rem;padding:4px 8px;">Your Living Chronicle Timeline records vows, Hearth Skits, boss confrontations, and sealed chapters.</div>';
      el.scBody.innerHTML = `${bars}${epCard}<div style="font-weight:bold;font-size:0.8rem;margin-top:4px;">📜 Inscribed Chronicle Choices</div>${ledger}<div style="font-weight:bold;font-size:0.8rem;margin-top:6px;">🕰 Living Chronicle Timeline</div>${timelineHtml}`;
      const btnPlayEnd = document.getElementById('btn-sc-play-ending');
      if (btnPlayEnd) btnPlayEnd.onclick = () => playTrueEndingFinale(() => openStoryChronicleModal('fate'));
      return;
    }

    if (scActiveTab === 'bosses') {
      el.scBody.innerHTML = snap.bossLog.map((b) => {
        const thumb = b.portrait
          ? `<img src="${b.portrait}" alt="${b.name}" style="width:48px;height:48px;border-radius:8px;border:2px solid ${b.defeated ? '#4d9b58' : b.confronted ? '#c97a16' : '#cfae70'};object-fit:cover;flex-shrink:0;" />`
          : '';
        const badge = b.defeated
          ? '<span style="font-weight:bold;color:#2d7a42;">★ VANQUISHED</span>'
          : b.confronted
            ? '<span style="font-weight:bold;color:#b85d19;">⚔ CONFRONTED</span>'
            : '<span style="font-weight:bold;color:#8a6b38;">◇ AWAITING</span>';
        return `<div style="display:flex;gap:10px;align-items:flex-start;padding:8px 10px;border-radius:9px;border:1.5px solid ${b.defeated ? '#4d9b58' : '#d5bd8a'};background:${b.defeated ? '#f1faf0' : '#fffdf6'};">
          ${thumb}
          <div style="flex:1;font-size:0.76rem;line-height:1.4;">
            <div style="display:flex;justify-content:space-between;gap:6px;flex-wrap:wrap;">
              <b style="font-size:0.84rem;">👑 ${b.name}</b>
              ${badge}
            </div>
            <div><b>Challenge:</b> <i>"${b.preBattle}"</i></div>
            <div style="color:#8a4b0f;"><b>Hero Retort:</b> "${b.heroRetort}"</div>
            <div class="muted"><b>Awakening:</b> ${b.phase2Line}${b.defeated ? `<br><b>Parting Words:</b> <i>"${b.defeatLine}"</i>` : ''}</div>
          </div>
        </div>`;
      }).join('');
      return;
    }

    // Chapters Tab (I - VII) + Interactive SVG Saga Roadmap & Smart Story Compass
    const roadmapSvg = LandMake.buildSagaRoadmapSvg ? LandMake.buildSagaRoadmapSvg(state) : '';
    const guideBanner = `<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;padding:9px 11px;border-radius:10px;background:linear-gradient(135deg,#fff6d6,#f5df9c);border:2px solid #c9922c;">
      <div style="font-size:0.8rem;">
        <b>🧭 Story Compass (Chapter ${snap.currentChapter.roman}):</b> ${snap.nextStep.label}${compass && compass.regionName ? ` <span class="muted">· ${compass.regionName}</span>` : ''}
      </div>
      <button id="btn-sc-continue" class="btn btn-primary" style="padding:4px 12px;font-size:0.78rem;">▶ Continue Story</button>
    </div>`;

    const chCards = snap.chapters.map((ch) => {
      const checksHtml = ch.checklist.map((it) =>
        `<span style="display:inline-block;padding:1px 6px;border-radius:6px;font-size:0.7rem;border:1px solid ${it.met ? '#3a8f49' : '#cfae70'};background:${it.met ? '#e6f6e4' : '#fff8e6'};margin-right:4px;">${it.met ? '✓' : '○'} ${it.label}</span>`
      ).join('');
      const sceneBtn = ch.unlocked
        ? `<button class="btn ${ch.needsCutscene ? 'btn-primary' : ''}" data-sc-scene="${ch.id}" style="padding:3px 9px;font-size:0.73rem;">${ch.watched ? '🎬 Opening Scene' : '🎬 Watch Chapter Cutscene ✦'}</button>`
        : '';
      const climaxBtn = ch.claimed && ch.climaxCutscene
        ? `<button class="btn" data-sc-climax="${ch.id}" style="padding:3px 9px;font-size:0.73rem;">🌟 Finale Scene</button>`
        : '';
      const claimBtn = ch.canClaim
        ? `<button class="btn btn-primary" data-sc-claim="${ch.id}" style="padding:3px 10px;font-size:0.73rem;background:#2f855a;color:#fff;">✨ Claim +${ch.rewards.gold}g &amp; Blessing!</button>`
        : '';
      const statusBadge = ch.claimed
        ? '<span style="color:#2d7a42;font-weight:bold;">★ COMPLETE &amp; CLAIMED</span>'
        : ch.canClaim
          ? '<span style="color:#b85d19;font-weight:bold;">✦ READY TO CLAIM!</span>'
          : ch.unlocked
            ? `<span style="color:#8a4b0f;font-weight:bold;">▶ IN PROGRESS (${ch.pct}%)</span>`
            : '<span class="muted">🔒 LOCKED</span>';
      return `<div style="padding:9px 11px;border-radius:10px;border:1.5px solid ${ch.claimed ? '#4d9b58' : ch.unlocked ? '#c9922c' : '#d5c7aa'};background:${ch.claimed ? '#f1faf0' : ch.unlocked ? '#fffdf6' : '#f5efe1'};opacity:${ch.unlocked ? 1 : 0.72};">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:3px;">
          <b style="font-size:0.88rem;">${ch.icon} Chapter ${ch.roman}: ${ch.title}</b>
          <span style="font-size:0.73rem;">${statusBadge}</span>
        </div>
        <div class="muted" style="font-size:0.74rem;margin-bottom:4px;"><b>${ch.act}</b> — ${ch.synopsis}</div>
        <div style="height:5px;border-radius:4px;background:#e4d5b4;margin-bottom:5px;overflow:hidden;"><div style="height:100%;width:${ch.pct}%;background:${ch.color};"></div></div>
        <div style="margin-bottom:5px;">${checksHtml}</div>
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;">
          <span style="font-size:0.72rem;color:#5c4424;"><b>Blessing:</b> ${ch.rewards.blessing.label} · +${ch.rewards.gold}g · +${ch.rewards.spiritCoins} ✨ Coin${ch.choice ? ` · <i>Vow: ${ch.choice.fate}</i>` : ''}</span>
          <span style="display:flex;gap:5px;flex-wrap:wrap;">${sceneBtn}${climaxBtn}${claimBtn}</span>
        </div>
      </div>`;
    }).join('');

    el.scBody.innerHTML = roadmapSvg + guideBanner + chCards;

    el.scBody.querySelectorAll('[data-roadmap-ch]').forEach((node) => {
      node.onclick = () => {
        const cid = node.getAttribute('data-roadmap-ch');
        const targetCh = snap.chapters.find((c) => c.id === cid);
        if (targetCh && targetCh.unlocked) {
          playStoryCutscene(cid, () => openStoryChronicleModal('chapters'));
        } else {
          showToast('🔒 Complete earlier Chapters to unlock this Chronicle node!');
        }
      };
    });

    const btnCont = document.getElementById('btn-sc-continue');
    if (btnCont) {
      btnCont.onclick = () => {
        const ns = snap.nextStep;
        if (ns.kind === 'cutscene') {
          playStoryCutscene(ns.chapterId, () => openStoryChronicleModal('chapters'));
        } else if (ns.kind === 'claim') {
          const res = LandMake.claimStoryChapter(state, ns.chapterId);
          if (res.ok) {
            audio.playVictory();
            autoSave();
            renderTopStatus();
            if (screen === 'home') renderHomeHub();
            if (screen === 'overworld') renderOverworld();
            showToast(`👑 Chapter ${res.chapter.roman} Complete! +${res.rewards.gold}g & ${res.rewards.blessing.label}!`);
            playChapterClimaxCutscene(res.chapter.id, () => {
              if (res.nextChapter) {
                playStoryCutscene(res.nextChapter.id, () => openStoryChronicleModal('chapters'));
              } else {
                openStoryChronicleModal('fate');
              }
            });
          }
        } else if (ns.kind === 'enter_land' && ns.artifactId && state.placedArtifacts[ns.artifactId]) {
          const pos = state.placedArtifacts[ns.artifactId];
          closeStoryChronicleModal();
          promptEnterDungeon(state.grid[pos.row][pos.col]);
        } else if (ns.kind === 'place_artifact' && ns.artifactId) {
          selectedArtifactId = ns.artifactId;
          closeStoryChronicleModal();
          switchScreen('overworld');
          showToast(`🎒 Selected ${Schemas.ARTIFACTS[ns.artifactId].name} — place it on the World Parchment!`);
        } else {
          closeStoryChronicleModal();
          switchScreen('overworld');
        }
      };
    }

    el.scBody.querySelectorAll('[data-sc-scene]').forEach((btn) => {
      btn.onclick = () => playStoryCutscene(btn.dataset.scScene, () => openStoryChronicleModal('chapters'));
    });
    el.scBody.querySelectorAll('[data-sc-climax]').forEach((btn) => {
      btn.onclick = () => playChapterClimaxCutscene(btn.dataset.scClimax, () => openStoryChronicleModal('chapters'));
    });
    el.scBody.querySelectorAll('[data-sc-claim]').forEach((btn) => {
      btn.onclick = () => {
        const res = LandMake.claimStoryChapter(state, btn.dataset.scClaim);
        if (res.ok) {
          audio.playVictory();
          autoSave();
          renderTopStatus();
          if (screen === 'home') renderHomeHub();
          if (screen === 'overworld') renderOverworld();
          showToast(`👑 Claimed Chapter ${res.chapter.roman}: ${res.rewards.title} (${res.rewards.blessing.label})!`);
          playChapterClimaxCutscene(res.chapter.id, () => {
            if (res.nextChapter) {
              playStoryCutscene(res.nextChapter.id, () => openStoryChronicleModal('chapters'));
            } else {
              playTrueEndingFinale(() => openStoryChronicleModal('fate'));
            }
          });
        }
      };
    });
  }

  function openStoryChronicleModal(tab) {
    if (!el.storyChronicleModal || !StoryChronicle) return;
    if (el.pauseSettingsModal && !el.pauseSettingsModal.classList.contains('hidden')) {
      el.pauseSettingsModal.classList.add('hidden');
    }
    if (tab) scActiveTab = tab;
    renderStoryChronicleModal();
    el.storyChronicleModal.classList.remove('hidden');
    audio.duckMusic(true);
    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  function closeStoryChronicleModal() {
    if (!el.storyChronicleModal || el.storyChronicleModal.classList.contains('hidden')) return;
    el.storyChronicleModal.classList.add('hidden');
    audio.duckMusic(false);
    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  if (el.btnPauseChronicle) el.btnPauseChronicle.onclick = () => openStoryChronicleModal('chapters');
  if (el.btnScClose) el.btnScClose.onclick = () => closeStoryChronicleModal();

  function openQuestFlowchartModal() {
    if (!el.questFlowchartModal || !QuestFlowchart) return;
    if (el.pauseSettingsModal && !el.pauseSettingsModal.classList.contains('hidden')) {
      el.pauseSettingsModal.classList.add('hidden');
    }
    renderQuestFlowchart();
    el.questFlowchartModal.classList.remove('hidden');
    audio.duckMusic(true);
    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  function closeQuestFlowchartModal() {
    if (!el.questFlowchartModal || el.questFlowchartModal.classList.contains('hidden')) return;
    el.questFlowchartModal.classList.add('hidden');
    audio.duckMusic(false);
    if (gamepadUI) gamepadUI.syncFocusAfterRender();
  }

  if (el.btnPauseFlowchart) el.btnPauseFlowchart.onclick = () => openQuestFlowchartModal();
  if (el.btnQfClose) el.btnQfClose.onclick = () => closeQuestFlowchartModal();
  if (el.btnRingLandStart) {
    el.btnRingLandStart.onclick = () => {
      if (!RingRingLand) return;
      const petId = el.ringLandPetSelect ? el.ringLandPetSelect.value : state.corral.activeSpecies;
      const res = RingRingLand.startExpedition(state, rlSelectedBoardId, petId);
      if (res.ok) {
        audio.playCard();
        autoSave();
        renderRingLandModal();
      } else {
        showToast(res.reason);
      }
    };
  }
  if (el.btnRingLandQuick) {
    el.btnRingLandQuick.onclick = () => {
      if (!RingRingLand) return;
      const petId = el.ringLandPetSelect ? el.ringLandPetSelect.value : state.corral.activeSpecies;
      const res = RingRingLand.quickResolveExpedition(state, rlSelectedBoardId, petId);
      if (res.ok) {
        audio.playVictory();
        if (DailyChallenges) LandMake.recordDailyProgress(state, 'ring_land', 1);
        const r = res.run.rewards;
        showToast(`⚡ ${res.board.name} Quick Resolve: +${r.gold}g, +${r.spiritCoins} Coin(s), ${r.battlesWon} win(s)!`);
        autoSave();
        renderTopStatus();
        if (screen === 'home') renderHomeHub();
        renderRingLandModal();
      } else {
        showToast(res.reason);
      }
    };
  }
  if (el.btnPauseFeelShake) {
    el.btnPauseFeelShake.onclick = () => {
      const order = ['normal', 'low', 'off'];
      const cur = (state.feelSettings && state.feelSettings.shakeIntensity) || 'normal';
      const next = order[(order.indexOf(cur) + 1) % order.length];
      LandMake.setFeelSettings(state, { shakeIntensity: next });
      if (activeCombat) activeCombat.feelSettings = { ...state.feelSettings };
      autoSave();
      renderPauseSettings();
      if (screen === 'home') renderHomeHub();
    };
  }
  if (el.btnPauseFeelFlash) {
    el.btnPauseFeelFlash.onclick = () => {
      const cur = Boolean(state.feelSettings && state.feelSettings.reducedFlash);
      LandMake.setFeelSettings(state, { reducedFlash: !cur });
      if (activeCombat) activeCombat.feelSettings = { ...state.feelSettings };
      syncBodyFeelClass();
      autoSave();
      renderPauseSettings();
      if (screen === 'home') renderHomeHub();
    };
  }
  if (el.btnPauseSaveNow) {
    el.btnPauseSaveNow.onclick = () => {
      autoSave();
      audio.playArtifactPlace();
      showToast(`💾 Saved Storybook (Schema v${Schemas.SAVE_SCHEMA_VERSION})!`);
      renderPauseSettings();
    };
  }
  if (el.btnPauseExportJson) {
    el.btnPauseExportJson.onclick = () => {
      const json = LandMake.serializeGameState(state);
      if (el.pauseSaveJson) {
        el.pauseSaveJson.value = json;
        el.pauseSaveJson.focus();
        el.pauseSaveJson.select();
      }
      if (navigator.clipboard) {
        navigator.clipboard.writeText(json).then(() => showToast('📤 Save JSON exported & copied to clipboard!')).catch(() => showToast('📤 Save JSON ready below — copy to back up!'));
      } else {
        showToast('📤 Save JSON exported below!');
      }
    };
  }
  if (el.btnPauseDownloadJson) {
    el.btnPauseDownloadJson.onclick = () => {
      try {
        const json = LandMake.serializeGameState(state);
        const blob = new Blob([json], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `fadiel-save-v${Schemas.SAVE_SCHEMA_VERSION}.json`;
        a.click();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        showToast('⬇ Downloaded Fa\'Diel Save JSON file!');
      } catch {
        showToast('Use Export JSON to copy your save data.');
      }
    };
  }
  if (el.btnPauseImportJson) {
    el.btnPauseImportJson.onclick = () => {
      const raw = el.pauseSaveJson ? el.pauseSaveJson.value.trim() : '';
      if (!raw) {
        showToast('Paste a saved JSON payload (or Share Code) into the box first.');
        return;
      }
      const parsedRes = raw.startsWith('{')
        ? LandMake.deserializeGameState(raw)
        : (() => {
            const legacy = LandMake.importSaveCode(raw);
            return legacy ? { ok: true, state: legacy } : { ok: false, reason: 'Invalid save code' };
          })();
      if (!parsedRes.ok || !parsedRes.state) {
        showToast(`⚠ Could not import save: ${parsedRes.reason || 'Invalid JSON'}`);
        return;
      }
      state = parsedRes.state;
      selectedArtifactId = state.inventoryArtifacts[0] || null;
      syncBodyFeelClass();
      autoSave();
      closePauseSettingsModal();
      audio.playArtifactPlace();
      switchScreen('overworld');
      showToast('📥 Imported Storybook Save successfully!');
    };
  }
  if (el.btnPauseResetSave) {
    el.btnPauseResetSave.onclick = () => {
      if (!resetConfirmArmed) {
        resetConfirmArmed = true;
        el.btnPauseResetSave.textContent = '⚠ Click Again to Confirm Reset';
        clearTimeout(resetConfirmTimer);
        resetConfirmTimer = setTimeout(() => {
          resetConfirmArmed = false;
          if (el.btnPauseResetSave) el.btnPauseResetSave.textContent = '🗑 Reset Save';
        }, 4000);
        return;
      }
      resetConfirmArmed = false;
      clearTimeout(resetConfirmTimer);
      try {
        localStorage.removeItem(SAVE_KEY);
        LEGACY_SAVE_KEYS.forEach((k) => localStorage.removeItem(k));
      } catch {}
      state = LandMake.createInitialGameState();
      selectedArtifactId = 'mailbox';
      syncBodyFeelClass();
      closePauseSettingsModal();
      refreshTitleContinueButton();
      switchScreen('overworld');
      showToast('🗑 Save data cleared — fresh Storybook ready!');
    };
  }

  el.muteBtn.onclick = () => {
    audio.setMuted(!audio.muted);
    syncAudioButtonsAndSliders();
    if (window.parent && window.parent !== window) {
      try {
        window.parent.postMessage({ type: 'FADIEL_MUTE_CHANGED', muted: Boolean(audio.muted) }, '*');
      } catch {}
    }
  };

  // Unlock browser WebAudio cleanly on first user gesture (pointer OR keyboard) per autoplay policies
  function unlockAudioOnGesture() {
    if (!audio.muted) {
      audio.unlock();
      if (!audio.bgmMode) audio.startBgm(screen === 'combat' ? 'combat' : screen === 'home' ? 'town' : 'overworld');
    }
  }
  window.addEventListener('pointerdown', unlockAudioOnGesture, { once: true });
  window.addEventListener('keydown', unlockAudioOnGesture, { once: true });

  el.shareCodeBtn.onclick = () => {
    const code = LandMake.exportSaveCode(state);
    showStoryModal({
      icon: '📋',
      title: 'Storybook Share Code',
      speaker: 'Export or Import Your World Blueprint',
      body: 'Copy your Share Code below to back up your Storybook, or paste another code and press Import:',
      rewardsHtml:
        '<textarea id="inline-share-code" rows="4" style="width:100%;padding:8px;border-radius:8px;border:2px solid #cfae70;background:#fffdf6;color:#33251a;font-family:monospace;font-size:0.78rem;resize:vertical;"></textarea>' +
        '<div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-top:8px;">' +
        '<button id="inline-share-copy" type="button" class="btn">📋 Copy Code</button>' +
        '<button id="inline-share-import" type="button" class="btn btn-primary">📥 Import Code</button>' +
        '</div>',
      btnLabel: 'Close',
    });
    const ta = document.getElementById('inline-share-code');
    const copyBtn = document.getElementById('inline-share-copy');
    const importBtn = document.getElementById('inline-share-import');
    if (ta) {
      ta.value = code;
      ta.focus();
      ta.select();
    }
    if (copyBtn) {
      copyBtn.onclick = () => {
        if (navigator.clipboard && ta) {
          navigator.clipboard.writeText(ta.value).then(() => showToast('📋 Share Code copied to clipboard!')).catch(() => showToast('Select and copy the code above.'));
        } else if (ta) {
          ta.select();
          showToast('Press Ctrl+C to copy the selected Share Code.');
        }
      };
    }
    if (importBtn) {
      importBtn.onclick = () => {
        const entered = ta ? ta.value.trim() : '';
        if (!entered || entered === code) {
          showToast('Paste a different Storybook Share Code first.');
          return;
        }
        const imported = LandMake.importSaveCode(entered);
        if (imported) {
          state = imported;
          el.modal.classList.add('hidden');
          audio.playResonance();
          showToast('📋 Storybook Blueprint Imported!');
          switchScreen('overworld');
        } else {
          showToast('Invalid Storybook Share Code.');
        }
      };
    }
  };

  // Step 16: 3-Slot Storybook Save & Load Shelf (with seamless autosave compatibility)
  const SAVE_SLOTS = [
    { key: SAVE_KEY, label: '📖 Slot I (Primary & Autosave)' },
    { key: `${SAVE_KEY}_slot2`, label: '📘 Slot II (Storybook Shelf)' },
    { key: `${SAVE_KEY}_slot3`, label: '📙 Slot III (Storybook Shelf)' },
  ];

  function describeSaveSlot(slotKey) {
    try {
      const raw =
        localStorage.getItem(slotKey) ||
        (slotKey === SAVE_KEY ? LEGACY_SAVE_KEYS.map((k) => localStorage.getItem(k)).find(Boolean) : null);
      if (!raw) return 'Empty Parchment — No adventure recorded yet.';
      const d = LandMake.deserializeState(raw);
      if (!d) return 'Unreadable Save Data.';
      const lands = Object.keys(d.placedArtifacts || {}).length;
      const qDone = (d.completedQuests || []).length;
      const ts = localStorage.getItem(`${slotKey}_ts`) || '';
      return `${d.hero.name} Lv.${d.hero.level || 1} · ${lands} Lands · ${qDone} Quests · ${d.gold}g${ts ? ` · ${ts}` : ''}`;
    } catch {
      return 'Browser storage unavailable.';
    }
  }

  el.saveBtn.onclick = () => {
    const choices = SAVE_SLOTS.map((slot) => ({
      label: `💾 Save to ${slot.label}`,
      sub: describeSaveSlot(slot.key),
      onSelect: () => {
        try {
          localStorage.setItem(slot.key, LandMake.serializeState(state));
          localStorage.setItem(`${slot.key}_ts`, new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
          audio.playCard();
          showToast(`💾 Saved adventure to ${slot.label}!`);
        } catch {
          showToast('Unable to save in this browser context.');
        }
      },
    }));
    showStoryModal({
      icon: '💾',
      title: 'Save Your Storybook',
      speaker: 'Fa\'Diel Grand Archive — 3 Storybook Slots',
      body: 'Choose which Storybook Shelf slot to ink your current realm, companions, and forged weapons into:',
      choices,
      btnLabel: 'Cancel',
    });
  };

  el.loadBtn.onclick = () => {
    const choices = SAVE_SLOTS.map((slot) => ({
      label: `📖 Load ${slot.label}`,
      sub: describeSaveSlot(slot.key),
      onSelect: () => {
        try {
          const raw =
            localStorage.getItem(slot.key) ||
            (slot.key === SAVE_KEY ? LEGACY_SAVE_KEYS.map((k) => localStorage.getItem(k)).find(Boolean) : null);
          const loaded = raw ? LandMake.deserializeState(raw) : null;
          if (loaded) {
            state = loaded;
            audio.playArtifactPlace();
            showToast(`📖 Loaded ${slot.label}!`);
            switchScreen('overworld');
          } else {
            showToast('That slot is still blank parchment!');
          }
        } catch {
          showToast('Unable to load save.');
        }
      },
    }));
    showStoryModal({
      icon: '📖',
      title: 'Open a Saved Storybook',
      speaker: 'Fa\'Diel Grand Archive — 3 Storybook Slots',
      body: 'Choose a Storybook Shelf slot to resume your journey:',
      choices,
      btnLabel: 'Cancel',
    });
  };

  el.btnFestivalGift.onclick = () => {
    const res = LandMake.claimFestivalGift(state);
    if (res.ok) {
      audio.playTrophy();
      showToast(`🎉 Mana Holy Festival Gift: +35g, +1 Orchard Fruit & +1 ${res.elementMeta.icon} ${res.elementMeta.label} Essence!`);
      renderHomeHub();
      renderTopStatus();
      autoSave();
    } else {
      showToast(res.reason);
    }
  };

  if (el.btnClaimAllErrands) {
    el.btnClaimAllErrands.onclick = () => {
      const res = LandMake.claimAllReadyErrands(state);
      if (res.ok) {
        audio.playTrophy();
        showToast(`📌 Claimed ${res.claimed.length} completed Town Errand${res.claimed.length > 1 ? 's' : ''}!`);
        checkAchievements();
        renderHomeHub();
        renderTopStatus();
        autoSave();
      }
    };
  }

  if (el.btnCombatSpell0) {
    el.btnCombatSpell0.onclick = () => {
      if (activeCombat) {
        const res = activeCombat.castSpellSlot(0);
        if (!res.ok) showToast(res.reason);
      }
    };
  }
  if (el.btnCombatSpell1) {
    el.btnCombatSpell1.onclick = () => {
      if (activeCombat) {
        const res = activeCombat.castSpellSlot(1);
        if (!res.ok) showToast(res.reason);
      }
    };
  }

  el.btnSpiritCall.onclick = () => {
    if (activeCombat && !activeCombat.triggerSpiritSummon()) {
      const rem = activeCombat.spiritSummonCharges || 0;
      showToast(rem <= 0 ? 'No Spirit Calls left! Charm a room Mana Spirit with [I] for +1!' : `Spirit Call recharging (${Math.ceil(activeCombat.spiritSummonCd || 0)}s)!`);
    }
  };

  el.btnCombatOverdrive.onclick = () => {
    if (activeCombat && !activeCombat.triggerOverdrive()) {
      showToast('Mana Overdrive needs 50% ST & off cooldown!');
    }
  };

  el.btnPetCheer.onclick = () => {
    if (activeCombat && !activeCombat.triggerPetCheer()) {
      showToast(`Pet Cheer recharging (${Math.ceil(activeCombat.petCheerCd || 0)}s)!`);
    }
  };

  el.btnAllyStance.onclick = () => {
    if (activeCombat) activeCombat.cycleAllyStance();
  };

  if (el.btnAbilityBackflip) {
    el.btnAbilityBackflip.onclick = () => {
      if (activeCombat) activeCombat.triggerAbilitySlot(1, 0, 0);
    };
  }
  if (el.btnAbilityJump) {
    el.btnAbilityJump.onclick = () => {
      if (activeCombat) activeCombat.triggerAbilitySlot(3, 0, 0);
    };
  }
  if (el.btnCycleSt) {
    el.btnCycleSt.onclick = () => {
      if (activeCombat) {
        const def = activeCombat.cycleActiveST();
        showToast(`★ Active Special Technique: ${def.icon} ${def.name}`);
      }
    };
  }

  // Global Keyboard Wiring (+ Milestone 4: Esc toggles Pause/Settings, H opens Home, M returns to Map, T cycles Companion Stance!)
  window.addEventListener('keydown', (e) => {
    if (el.spiritSanctuaryModal && !el.spiritSanctuaryModal.classList.contains('hidden')) {
      if (e.code === 'Escape') {
        closeSpiritSanctuaryModal();
        return;
      }
      if (sanctActiveTab === 'harmony' && (e.code === 'Digit1' || e.code === 'Digit2' || e.code === 'Digit3' || e.code === 'Digit4')) {
        handleSanctuaryNoteInput(Number(e.code.slice(-1)) - 1);
        return;
      }
    }
    const cmdOpen = Boolean(el.commandPaletteModal && !el.commandPaletteModal.classList.contains('hidden'));
    if ((e.ctrlKey || e.metaKey) && String(e.key || '').toLowerCase() === 'k') {
      if (screen !== 'combat' && (!el.titleOverlay || el.titleOverlay.classList.contains('hidden'))) {
        e.preventDefault();
        if (cmdOpen) closeCommandPaletteModal();
        else openCommandPaletteModal();
        return;
      }
    }
    if (cmdOpen) {
      if (e.code === 'ArrowDown') {
        e.preventDefault();
        if (cmdCurrentResults.length > 0) {
          cmdSelectedIndex = (cmdSelectedIndex + 1) % Math.min(24, cmdCurrentResults.length);
          renderCommandPaletteModal();
        }
        return;
      }
      if (e.code === 'ArrowUp') {
        e.preventDefault();
        if (cmdCurrentResults.length > 0) {
          const cap = Math.min(24, cmdCurrentResults.length);
          cmdSelectedIndex = (cmdSelectedIndex - 1 + cap) % cap;
          renderCommandPaletteModal();
        }
        return;
      }
      if (e.code === 'Enter') {
        e.preventDefault();
        if (cmdCurrentResults[cmdSelectedIndex]) executeCommandPaletteItem(cmdCurrentResults[cmdSelectedIndex]);
        return;
      }
    }
    const activeTag = document.activeElement && document.activeElement.tagName;
    const isTyping = activeTag === 'INPUT' || activeTag === 'TEXTAREA';
    if (!cmdOpen && !isTyping && e.key === '/' && !e.ctrlKey && !e.metaKey && !e.altKey && screen !== 'combat' && (!el.titleOverlay || el.titleOverlay.classList.contains('hidden'))) {
      e.preventDefault();
      openCommandPaletteModal();
      return;
    }
    if (e.code === 'Space' && fishCastingActive && el.fishingPierModal && !el.fishingPierModal.classList.contains('hidden')) {
      e.preventDefault();
      resolveFishingCast(false);
      return;
    }
    if (e.code === 'Escape') {
      if (el.bossClimaxModal && !el.bossClimaxModal.classList.contains('hidden')) {
        closeBossClimaxModal();
        return;
      }
      if (el.worldAtlasModal && !el.worldAtlasModal.classList.contains('hidden')) {
        closeWorldAtlasModal();
        return;
      }
      if (el.niccoloBazaarModal && !el.niccoloBazaarModal.classList.contains('hidden')) {
        closeNiccoloBazaarModal();
        return;
      }
      if (el.geoAcademyModal && !el.geoAcademyModal.classList.contains('hidden')) {
        closeGeoAcademyModal();
        return;
      }
      if (el.ulkanMinesModal && !el.ulkanMinesModal.classList.contains('hidden')) {
        closeUlkanMinesModal();
        return;
      }
      if (el.manaCardsModal && !el.manaCardsModal.classList.contains('hidden')) {
        closeManaCardsModal();
        return;
      }
      if (el.ancientShrinesModal && !el.ancientShrinesModal.classList.contains('hidden')) {
        closeAncientShrinesModal();
        return;
      }
      if (el.manaGreenhouseModal && !el.manaGreenhouseModal.classList.contains('hidden')) {
        closeManaGreenhouseModal();
        return;
      }
      if (el.bondParlorModal && !el.bondParlorModal.classList.contains('hidden')) {
        closeBondParlorModal();
        return;
      }
      if (el.bossCrucibleModal && !el.bossCrucibleModal.classList.contains('hidden')) {
        closeBossCrucibleModal();
        return;
      }
      if (el.armorSmithyModal && !el.armorSmithyModal.classList.contains('hidden')) {
        closeArmorSmithyModal();
        return;
      }
      if (el.bossSoulsModal && !el.bossSoulsModal.classList.contains('hidden')) {
        closeBossSoulsModal();
        return;
      }
      if (el.spellGrimoireModal && !el.spellGrimoireModal.classList.contains('hidden')) {
        closeSpellGrimoireModal();
        return;
      }
      if (el.heroClassesModal && !el.heroClassesModal.classList.contains('hidden')) {
        closeHeroClassesModal();
        return;
      }
      if (el.treasureMuseumModal && !el.treasureMuseumModal.classList.contains('hidden')) {
        closeTreasureMuseumModal();
        return;
      }
      if (el.loreCompendiumModal && !el.loreCompendiumModal.classList.contains('hidden')) {
        closeLoreCompendiumModal();
        return;
      }
      if (el.photoStudioModal && !el.photoStudioModal.classList.contains('hidden')) {
        closePhotoStudioModal();
        return;
      }
      if (el.companionTacticsModal && !el.companionTacticsModal.classList.contains('hidden')) {
        closeCompanionTacticsModal();
        return;
      }
      if (el.comboTrialsModal && !el.comboTrialsModal.classList.contains('hidden')) {
        closeComboTrialsModal();
        return;
      }
      if (el.mapBlueprintsModal && !el.mapBlueprintsModal.classList.contains('hidden')) {
        closeMapBlueprintsModal();
        return;
      }
      if (el.audioStudioModal && !el.audioStudioModal.classList.contains('hidden')) {
        closeAudioStudioModal();
        return;
      }
      if (el.commandPaletteModal && !el.commandPaletteModal.classList.contains('hidden')) {
        closeCommandPaletteModal();
        return;
      }
      if (el.seasonalFestivalsModal && !el.seasonalFestivalsModal.classList.contains('hidden')) {
        closeSeasonalFestivalsModal();
        return;
      }
      if (el.buildWorkbenchModal && !el.buildWorkbenchModal.classList.contains('hidden')) {
        closeBuildWorkbenchModal();
        return;
      }
      if (el.fishingPierModal && !el.fishingPierModal.classList.contains('hidden')) {
        closeFishingPierModal();
        return;
      }
      if (el.hallOfFameModal && !el.hallOfFameModal.classList.contains('hidden')) {
        closeHallOfFameModal();
        return;
      }
      if (el.starForgeModal && !el.starForgeModal.classList.contains('hidden')) {
        closeStarForgeModal();
        return;
      }
      if (el.concertHallModal && !el.concertHallModal.classList.contains('hidden')) {
        closeConcertHallModal();
        return;
      }
      if (el.villageTheaterModal && !el.villageTheaterModal.classList.contains('hidden')) {
        closeVillageTheaterModal();
        return;
      }
      if (el.alchemySatchelModal && !el.alchemySatchelModal.classList.contains('hidden')) {
        closeAlchemySatchelModal();
        return;
      }
      if (el.skyshipFleetModal && !el.skyshipFleetModal.classList.contains('hidden')) {
        closeSkyshipFleetModal();
        return;
      }
      if (el.arcanaGrimoireModal && !el.arcanaGrimoireModal.classList.contains('hidden')) {
        closeArcanaGrimoireModal();
        return;
      }
      if (el.homeEstateModal && !el.homeEstateModal.classList.contains('hidden')) {
        closeHomeEstateModal();
        return;
      }
      if (el.petColosseumModal && !el.petColosseumModal.classList.contains('hidden')) {
        closePetColosseumModal();
        return;
      }
      if (el.guildHallModal && !el.guildHallModal.classList.contains('hidden')) {
        closeGuildHallModal();
        return;
      }
      if (el.grandAlmanacModal && !el.grandAlmanacModal.classList.contains('hidden')) {
        closeGrandAlmanacModal();
        return;
      }
      if (el.weaponAwakeningModal && !el.weaponAwakeningModal.classList.contains('hidden')) {
        closeWeaponAwakeningModal();
        return;
      }
      if (el.manaLabyrinthModal && !el.manaLabyrinthModal.classList.contains('hidden')) {
        closeManaLabyrinthModal();
        return;
      }
      if (el.hearthKitchenModal && !el.hearthKitchenModal.classList.contains('hidden')) {
        closeHearthKitchenModal();
        return;
      }
      if (el.jumiWorkshopModal && !el.jumiWorkshopModal.classList.contains('hidden')) {
        closeJumiWorkshopModal();
        return;
      }
      if (el.worldEventsModal && !el.worldEventsModal.classList.contains('hidden')) {
        closeWorldEventsModal();
        return;
      }
      if (el.dailyBoardModal && !el.dailyBoardModal.classList.contains('hidden')) {
        closeDailyBoardModal();
        return;
      }
      if (el.storyChronicleModal && !el.storyChronicleModal.classList.contains('hidden')) {
        closeStoryChronicleModal();
        return;
      }
      if (el.questFlowchartModal && !el.questFlowchartModal.classList.contains('hidden')) {
        closeQuestFlowchartModal();
        return;
      }
      if (el.ringLandModal && !el.ringLandModal.classList.contains('hidden')) {
        closeRingLandModal();
        return;
      }
      if (el.pauseSettingsModal && !el.pauseSettingsModal.classList.contains('hidden')) {
        closePauseSettingsModal();
        return;
      }
      if (el.ringDeckModal && !el.ringDeckModal.classList.contains('hidden')) {
        closeCombatDeckModal();
        return;
      }
      if (!el.modal.classList.contains('hidden')) {
        closeActiveModalSafely();
        return;
      }
      if (el.titleOverlay.classList.contains('hidden')) {
        openPauseSettingsModal();
        return;
      }
    }
    if (screen === 'overworld' && el.titleOverlay.classList.contains('hidden')) {
      if (e.code === 'KeyM' && !isTyping && el.modal.classList.contains('hidden')) {
        e.preventDefault();
        if (el.bossClimaxModal && !el.bossClimaxModal.classList.contains('hidden')) closeBossClimaxModal();
        else if (el.worldAtlasModal && !el.worldAtlasModal.classList.contains('hidden')) closeWorldAtlasModal();
        else openWorldAtlasModal('map');
        return;
      }
      if (!isAnyOverworldOverlayOpen() && !isTyping) {
        if (e.code === 'KeyH') {
          switchScreen('home');
          return;
        }
        if (e.code === 'KeyE' || e.code === 'Enter') {
          e.preventDefault();
          if (activeWorldSim) activeWorldSim.triggerOverworldInteract(true);
          return;
        }
      }
    } else if (screen === 'home' && el.modal.classList.contains('hidden')) {
      if (e.code === 'KeyM' && !isTyping) {
        switchScreen('overworld');
        return;
      }
    }
    const sim25d = screen === 'combat' ? activeCombat : (screen === 'overworld' ? activeWorldSim : null);
    if (!sim25d) return;
    if (
      (screen === 'overworld' && isAnyOverworldOverlayOpen()) ||
      (el.modal && !el.modal.classList.contains('hidden')) ||
      (el.pauseSettingsModal && !el.pauseSettingsModal.classList.contains('hidden')) ||
      (el.ringDeckModal && !el.ringDeckModal.classList.contains('hidden')) ||
      (activeCombat && activeCombat.pendingSpireDraft)
    ) {
      return;
    }
    if (e.code === 'F3') {
      e.preventDefault();
      const dmMod = window.LOM && window.LOM.DifficultyManager;
      if (dmMod && typeof dmMod.toggleDebugOverlay === 'function') {
        const shown = dmMod.toggleDebugOverlay();
        showToast(shown ? '⚖ DDA Telemetry Overlay ON (F3)' : '⚖ DDA Telemetry Overlay OFF');
      }
      return;
    }
    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space', 'Tab'].includes(e.code)) {
      e.preventDefault();
    }
    if (!keysDown.has(e.code)) {
      if (e.code === 'Tab' && screen === 'combat' && activeCombat) {
        activeCombat.toggleRingMenu();
      }
      if (screen === 'combat' && activeCombat && activeCombat.ringMenuOpen) {
        if (e.code === 'ArrowRight' || e.code === 'KeyD' || e.code === 'ArrowDown' || e.code === 'KeyS') {
          activeCombat.spinRingMenu(1);
          keysDown.add(e.code);
          return;
        }
        if (e.code === 'ArrowLeft' || e.code === 'KeyA' || e.code === 'ArrowUp' || e.code === 'KeyW') {
          activeCombat.spinRingMenu(-1);
          keysDown.add(e.code);
          return;
        }
        if (e.code === 'Enter' || e.code === 'KeyJ') {
          executeRingMenuSelection();
          keysDown.add(e.code);
          return;
        }
      }
      if (e.code === 'KeyT' && sim25d) {
        sim25d.cycleAllyStance();
      }
      if (e.code === 'KeyH' && screen === 'combat' && activeCombat) {
        const res = activeCombat.useOrchardFruit();
        if (!res.ok) showToast(res.reason);
      }
      if (e.code === 'KeyJ' || e.code === 'KeyZ') edgeActions.light = true;
      if (e.code === 'KeyK' || e.code === 'KeyX') edgeActions.heavy = true;
      if (e.code === 'Space' || e.code === 'ShiftLeft' || e.code === 'ShiftRight') edgeActions.dash = true;
      if (e.code === 'Digit1') edgeActions.ability0 = true;
      if (e.code === 'Digit2') edgeActions.ability1 = true;
      if (e.code === 'Digit3') edgeActions.ability2 = true;
      if (e.code === 'Digit4') edgeActions.ability3 = true;
      if (e.code === 'Digit5' && sim25d) {
        const res = sim25d.useEquippedElixir();
        if (!res.ok) showToast(res.reason);
      }
      if (e.code === 'Digit6') edgeActions.spell0 = true;
      if (e.code === 'Digit7') edgeActions.spell1 = true;
      if (e.code === 'KeyN') edgeActions.backflip = true;
      if (e.code === 'KeyM' && screen === 'combat') edgeActions.jump = true;
      if (e.code === 'KeyC' && sim25d) sim25d.cycleActiveST();
      if (e.code === 'KeyU' || e.code === 'KeyV') edgeActions.special = true;
      if (e.code === 'KeyI') edgeActions.instrument = true;
      if (e.code === 'KeyR') edgeActions.unite = true;
      if (e.code === 'KeyF') edgeActions.overdrive = true;
      if (e.code === 'KeyG') edgeActions.cheer = true;
      if (e.code === 'KeyB') edgeActions.spiritCall = true;
      if (e.code === 'KeyO' || e.code === 'Period') p2EdgeActions.light = true;
      if (e.code === 'KeyP' || e.code === 'Comma') p2EdgeActions.heavy = true;
      if (e.code === 'Slash') p2EdgeActions.dash = true;
      if (e.code === 'KeyQ' && sim25d) {
        const wc = LandMake.cycleWeaponClass(state);
        sim25d.updateHeroStats(LandMake.getEffectiveHeroStats(state), `${wc.icon} ${wc.name}!`);
        audio.playSwap();
        renderTopStatus();
      }
      if (e.code === 'KeyE' && screen === 'combat' && activeCombat) {
        const inst = LandMake.cycleInstrument(state);
        activeCombat.updateHeroStats(null, `${inst.icon} ${inst.name}!`);
        audio.playSwap();
        renderTopStatus();
      }
    }
    keysDown.add(e.code);
  });

  window.addEventListener('keyup', (e) => {
    if ((screen === 'combat' || screen === 'overworld') && (e.code === 'KeyK' || e.code === 'KeyX')) {
      edgeActions.heavyRelease = true;
    }
    keysDown.delete(e.code);
  });

  // Home Treehouse & Hillside Village 6-District Console Tabbed Hub (TDZ-safe above GamepadMenuController!)
  const HOME_DISTRICTS = [
    { id: 'hearth',  panel: 'left',  label: '🏡 Hearth & Modes',  getAnchor: () => document.getElementById('btn-rest') },
    { id: 'forge',   panel: 'left',  label: '⚔ Armory & Forge',   getAnchor: () => (el.homeWeapons && el.homeWeapons.querySelector('button')) || el.temperBtn },
    { id: 'relics',  panel: 'left',  label: '💍 Relics & Altar',  getAnchor: () => (el.homeRelics && el.homeRelics.querySelector('button')) || (el.homeSpiritBlessings && el.homeSpiritBlessings.querySelector('button')) },
    { id: 'corral',  panel: 'right', label: '✿ Orchard & Corral', getAnchor: () => el.btnHarvest || el.btnFeedPet },
    { id: 'bazaar',  panel: 'right', label: '⚙ Golem & Bazaar',   getAnchor: () => el.btnBuildGolem || (el.homeShopList && el.homeShopList.querySelector('button')) },
    { id: 'errands', panel: 'right', label: '📌 Errands & Diary', getAnchor: () => (!el.btnClaimAllErrands.classList.contains('hidden') ? el.btnClaimAllErrands : (el.homeErrands && el.homeErrands.querySelector('button')) || el.btnCactusTale) },
  ];
  let activeHomeDistrict = 'hearth';
  let homeDistrictMode = false;

  function getHomeXHintText() {
    if (activeHomeDistrict === 'forge') return 'Temper Blade Now';
    if (activeHomeDistrict === 'relics') return 'Smart Loadout';
    if (activeHomeDistrict === 'corral') {
      return state.orchard && state.orchard.ripeness >= 100 ? 'Harvest Fruit' : 'Feed Pet';
    }
    if (activeHomeDistrict === 'bazaar') return 'Chat with Townfolk';
    if (activeHomeDistrict === 'errands') {
      return el.btnClaimAllErrands && !el.btnClaimAllErrands.classList.contains('hidden')
        ? 'Claim All Errands'
        : 'Tell Lil\' Sprout Tale';
    }
    const day = LandMake.getManaDay(state);
    if (day.id === 'mana_holy' && state.lastFestivalDay !== (state.daysPassed || 0)) return 'Open Festival Gift';
    return LandMake.getAvailableStarPoints(state).available > 0 ? 'Open Constellation' : 'Boss Rush Coliseum';
  }

  function updateHomeXHintLabel() {
    if (el.homeXHint) el.homeXHint.textContent = getHomeXHintText();
  }

  function applyHomeDistrictLayout(districtId, singleRoomMode) {
    homeDistrictMode = Boolean(singleRoomMode);
    if (districtId && districtId !== 'all') activeHomeDistrict = districtId;
    if (el.homeView) {
      el.homeView.classList.toggle('district-mode', homeDistrictMode);
      el.homeView.querySelectorAll('.home-district').forEach((sec) => {
        sec.classList.toggle('active-room', sec.dataset.district === activeHomeDistrict);
      });
    }
    const activeDef = HOME_DISTRICTS.find((d) => d.id === activeHomeDistrict) || HOME_DISTRICTS[0];
    if (el.homePanelLeft) {
      el.homePanelLeft.classList.toggle('panel-empty', homeDistrictMode && activeDef.panel !== 'left');
    }
    if (el.homePanelRight) {
      el.homePanelRight.classList.toggle('panel-empty', homeDistrictMode && activeDef.panel !== 'right');
    }
    if (el.homeSectionTabs) {
      el.homeSectionTabs.querySelectorAll('.home-tab-btn').forEach((btn) => {
        const tabId = btn.dataset.homeTab;
        const isActive = homeDistrictMode ? tabId === activeHomeDistrict : tabId === 'all';
        btn.classList.toggle('active-district', isActive);
      });
    }
    updateHomeXHintLabel();
  }

  function setActiveHomeDistrictPill(districtId) {
    activeHomeDistrict = districtId;
    if (!el.homeSectionTabs) return;
    if (!homeDistrictMode) {
      el.homeSectionTabs.querySelectorAll('.home-tab-btn').forEach((btn) => {
        btn.classList.toggle('active-district', btn.dataset.homeTab === districtId);
      });
    }
    updateHomeXHintLabel();
  }

  function jumpToHomeDistrict(districtId, useGamepadFocus = false) {
    if (districtId === 'all') {
      applyHomeDistrictLayout(activeHomeDistrict, false);
      showToast('📋 Showing All 6 Home Village Districts');
      return document.getElementById('btn-rest');
    }
    const d = HOME_DISTRICTS.find((x) => x.id === districtId) || HOME_DISTRICTS[0];
    applyHomeDistrictLayout(d.id, true);
    const target = d.getAnchor();
    if (target) {
      if (!useGamepadFocus) {
        if (gamepadUI && gamepadUI.activeGamepadMode) gamepadUI._setFocus(target, true);
        else if (typeof target.scrollIntoView === 'function') target.scrollIntoView({ block: 'center', behavior: 'smooth' });
      }
      showToast(`📍 ${d.label}`);
    }
    return target;
  }

  function updateActiveHomeDistrictFromEl(node) {
    if (!node || homeDistrictMode) return;
    if (node.dataset && node.dataset.homeTab && node.dataset.homeTab !== 'all') {
      setActiveHomeDistrictPill(node.dataset.homeTab);
      return;
    }
    const checkBox = (box) => Boolean(box && (box === node || box.contains(node)));
    if (checkBox(el.homeWeapons) || checkBox(el.homeInstruments) || checkBox(el.homeLoadoutPresets) || checkBox(el.homeCardsPool) || checkBox(el.temperMaterials) || checkBox(el.temperEssences) || node === el.temperBtn || node === el.btnRenameWeapon || node === el.btnSmartLoadout || node === el.btnForgeCodex) {
      setActiveHomeDistrictPill('forge');
    } else if (checkBox(el.homeRelics) || checkBox(el.homeSpiritBlessings)) {
      setActiveHomeDistrictPill('relics');
    } else if (node === el.btnHarvest || node === el.btnFeedPet || node === el.btnHatchPet || node === el.btnEvolvePet || node === el.btnRenamePet || node === el.btnBrewElixir || node === el.btnBrewCharm) {
      setActiveHomeDistrictPill('corral');
    } else if (node === el.btnBuildGolem || node === el.btnGolemLogic || node === el.btnRenameGolem || checkBox(el.homeShopList) || node === el.btnNpcChat) {
      setActiveHomeDistrictPill('bazaar');
    } else if (node === el.btnClaimAllErrands || checkBox(el.homeErrands) || node === el.btnCactusTale) {
      setActiveHomeDistrictPill('errands');
    } else {
      setActiveHomeDistrictPill('hearth');
    }
  }

  if (el.homeSectionTabs) {
    el.homeSectionTabs.querySelectorAll('.home-tab-btn').forEach((btn) => {
      btn.onclick = () => {
        audio.playSwap();
        jumpToHomeDistrict(btn.dataset.homeTab, false);
      };
    });
  }

  // Out-of-Battle Full Gamepad Navigation Controller (Title, Modals, 6x6 World Map & Home Hub!)
  function syncOverworldCursorDOM() {
    if (!el.gridContainer) return;
    let activeCell = null;
    el.gridContainer.querySelectorAll('.grid-cell').forEach((cell) => {
      const isCur = Number(cell.dataset.col) === inspectedCoord.col && Number(cell.dataset.row) === inspectedCoord.row;
      cell.classList.toggle('inspected', isCur);
      cell.classList.toggle('gp-focus', Boolean(isCur && gamepadUI && gamepadUI.activeGamepadMode));
      if (isCur) activeCell = cell;
    });
    if (activeCell && gamepadUI && gamepadUI.activeGamepadMode && typeof activeCell.scrollIntoView === 'function') {
      try {
        activeCell.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'smooth' });
      } catch {
        activeCell.scrollIntoView(false);
      }
    }
    renderTileInspector();
    renderLeyLines();
    updatePlacementAuraPreview();
  }

  if (GamepadUI && GamepadUI.GamepadMenuController) {
    gamepadUI = new GamepadUI.GamepadMenuController({
      getActiveLayer: () => {
        if (screen === 'combat' && activeCombat && activeCombat.pendingSpireDraft && el.modal && !el.modal.classList.contains('hidden')) return 'modal';
        if (el.bossClimaxModal && !el.bossClimaxModal.classList.contains('hidden')) return 'pause';
        if (el.worldAtlasModal && !el.worldAtlasModal.classList.contains('hidden')) return 'pause';
        if (el.niccoloBazaarModal && !el.niccoloBazaarModal.classList.contains('hidden')) return 'pause';
        if (el.geoAcademyModal && !el.geoAcademyModal.classList.contains('hidden')) return 'pause';
        if (el.ulkanMinesModal && !el.ulkanMinesModal.classList.contains('hidden')) return 'pause';
        if (el.manaCardsModal && !el.manaCardsModal.classList.contains('hidden')) return 'pause';
        if (el.ancientShrinesModal && !el.ancientShrinesModal.classList.contains('hidden')) return 'pause';
        if (el.manaGreenhouseModal && !el.manaGreenhouseModal.classList.contains('hidden')) return 'pause';
        if (el.bondParlorModal && !el.bondParlorModal.classList.contains('hidden')) return 'pause';
        if (el.bossCrucibleModal && !el.bossCrucibleModal.classList.contains('hidden')) return 'pause';
        if (el.armorSmithyModal && !el.armorSmithyModal.classList.contains('hidden')) return 'pause';
        if (el.bossSoulsModal && !el.bossSoulsModal.classList.contains('hidden')) return 'pause';
        if (el.spellGrimoireModal && !el.spellGrimoireModal.classList.contains('hidden')) return 'pause';
        if (el.heroClassesModal && !el.heroClassesModal.classList.contains('hidden')) return 'pause';
        if (el.treasureMuseumModal && !el.treasureMuseumModal.classList.contains('hidden')) return 'pause';
        if (el.loreCompendiumModal && !el.loreCompendiumModal.classList.contains('hidden')) return 'pause';
        if (el.photoStudioModal && !el.photoStudioModal.classList.contains('hidden')) return 'pause';
        if (el.companionTacticsModal && !el.companionTacticsModal.classList.contains('hidden')) return 'pause';
        if (el.comboTrialsModal && !el.comboTrialsModal.classList.contains('hidden')) return 'pause';
        if (el.mapBlueprintsModal && !el.mapBlueprintsModal.classList.contains('hidden')) return 'pause';
        if (el.audioStudioModal && !el.audioStudioModal.classList.contains('hidden')) return 'pause';
        if (el.commandPaletteModal && !el.commandPaletteModal.classList.contains('hidden')) return 'pause';
        if (el.seasonalFestivalsModal && !el.seasonalFestivalsModal.classList.contains('hidden')) return 'pause';
        if (el.buildWorkbenchModal && !el.buildWorkbenchModal.classList.contains('hidden')) return 'pause';
        if (el.fishingPierModal && !el.fishingPierModal.classList.contains('hidden')) return 'pause';
        if (el.hallOfFameModal && !el.hallOfFameModal.classList.contains('hidden')) return 'pause';
        if (el.starForgeModal && !el.starForgeModal.classList.contains('hidden')) return 'pause';
        if (el.concertHallModal && !el.concertHallModal.classList.contains('hidden')) return 'pause';
        if (el.villageTheaterModal && !el.villageTheaterModal.classList.contains('hidden')) return 'pause';
        if (el.alchemySatchelModal && !el.alchemySatchelModal.classList.contains('hidden')) return 'pause';
        if (el.skyshipFleetModal && !el.skyshipFleetModal.classList.contains('hidden')) return 'pause';
        if (el.arcanaGrimoireModal && !el.arcanaGrimoireModal.classList.contains('hidden')) return 'pause';
        if (el.homeEstateModal && !el.homeEstateModal.classList.contains('hidden')) return 'pause';
        if (el.petColosseumModal && !el.petColosseumModal.classList.contains('hidden')) return 'pause';
        if (el.guildHallModal && !el.guildHallModal.classList.contains('hidden')) return 'pause';
        if (el.grandAlmanacModal && !el.grandAlmanacModal.classList.contains('hidden')) return 'pause';
        if (el.spiritSanctuaryModal && !el.spiritSanctuaryModal.classList.contains('hidden')) return 'pause';
        if (el.weaponAwakeningModal && !el.weaponAwakeningModal.classList.contains('hidden')) return 'pause';
        if (el.manaLabyrinthModal && !el.manaLabyrinthModal.classList.contains('hidden')) return 'pause';
        if (el.hearthKitchenModal && !el.hearthKitchenModal.classList.contains('hidden')) return 'pause';
        if (el.jumiWorkshopModal && !el.jumiWorkshopModal.classList.contains('hidden')) return 'pause';
        if (el.worldEventsModal && !el.worldEventsModal.classList.contains('hidden')) return 'pause';
        if (el.dailyBoardModal && !el.dailyBoardModal.classList.contains('hidden')) return 'pause';
        if (el.storyChronicleModal && !el.storyChronicleModal.classList.contains('hidden')) return 'pause';
        if (el.questFlowchartModal && !el.questFlowchartModal.classList.contains('hidden')) return 'pause';
        if (el.ringLandModal && !el.ringLandModal.classList.contains('hidden')) return 'pause';
        if (el.ringDeckModal && !el.ringDeckModal.classList.contains('hidden')) return 'pause';
        if (el.pauseSettingsModal && !el.pauseSettingsModal.classList.contains('hidden')) return 'pause';
        if (!el.modal.classList.contains('hidden')) return 'modal';
        if (!el.titleOverlay.classList.contains('hidden')) return 'title';
        if (screen === 'combat') return 'combat';
        if (screen === 'home') return 'home';
        return 'combat';
      },
      onInputDeviceChanged: (device, family) => renderPauseControlsRef(device, family),
      onOpenPause: () => openPauseSettingsModal(),
      onPauseClose: () => {
        if (el.bossClimaxModal && !el.bossClimaxModal.classList.contains('hidden')) closeBossClimaxModal();
        else if (el.worldAtlasModal && !el.worldAtlasModal.classList.contains('hidden')) closeWorldAtlasModal();
        else if (el.niccoloBazaarModal && !el.niccoloBazaarModal.classList.contains('hidden')) closeNiccoloBazaarModal();
        else if (el.geoAcademyModal && !el.geoAcademyModal.classList.contains('hidden')) closeGeoAcademyModal();
        else if (el.ulkanMinesModal && !el.ulkanMinesModal.classList.contains('hidden')) closeUlkanMinesModal();
        else if (el.manaCardsModal && !el.manaCardsModal.classList.contains('hidden')) closeManaCardsModal();
        else if (el.ancientShrinesModal && !el.ancientShrinesModal.classList.contains('hidden')) closeAncientShrinesModal();
        else if (el.manaGreenhouseModal && !el.manaGreenhouseModal.classList.contains('hidden')) closeManaGreenhouseModal();
        else if (el.bondParlorModal && !el.bondParlorModal.classList.contains('hidden')) closeBondParlorModal();
        else if (el.bossCrucibleModal && !el.bossCrucibleModal.classList.contains('hidden')) closeBossCrucibleModal();
        else if (el.armorSmithyModal && !el.armorSmithyModal.classList.contains('hidden')) closeArmorSmithyModal();
        else if (el.bossSoulsModal && !el.bossSoulsModal.classList.contains('hidden')) closeBossSoulsModal();
        else if (el.spellGrimoireModal && !el.spellGrimoireModal.classList.contains('hidden')) closeSpellGrimoireModal();
        else if (el.heroClassesModal && !el.heroClassesModal.classList.contains('hidden')) closeHeroClassesModal();
        else if (el.treasureMuseumModal && !el.treasureMuseumModal.classList.contains('hidden')) closeTreasureMuseumModal();
        else if (el.loreCompendiumModal && !el.loreCompendiumModal.classList.contains('hidden')) closeLoreCompendiumModal();
        else if (el.photoStudioModal && !el.photoStudioModal.classList.contains('hidden')) closePhotoStudioModal();
        else if (el.companionTacticsModal && !el.companionTacticsModal.classList.contains('hidden')) closeCompanionTacticsModal();
        else if (el.comboTrialsModal && !el.comboTrialsModal.classList.contains('hidden')) closeComboTrialsModal();
        else if (el.mapBlueprintsModal && !el.mapBlueprintsModal.classList.contains('hidden')) closeMapBlueprintsModal();
        else if (el.audioStudioModal && !el.audioStudioModal.classList.contains('hidden')) closeAudioStudioModal();
        else if (el.commandPaletteModal && !el.commandPaletteModal.classList.contains('hidden')) closeCommandPaletteModal();
        else if (el.seasonalFestivalsModal && !el.seasonalFestivalsModal.classList.contains('hidden')) closeSeasonalFestivalsModal();
        else if (el.buildWorkbenchModal && !el.buildWorkbenchModal.classList.contains('hidden')) closeBuildWorkbenchModal();
        else if (el.fishingPierModal && !el.fishingPierModal.classList.contains('hidden')) closeFishingPierModal();
        else if (el.hallOfFameModal && !el.hallOfFameModal.classList.contains('hidden')) closeHallOfFameModal();
        else if (el.starForgeModal && !el.starForgeModal.classList.contains('hidden')) closeStarForgeModal();
        else if (el.concertHallModal && !el.concertHallModal.classList.contains('hidden')) closeConcertHallModal();
        else if (el.villageTheaterModal && !el.villageTheaterModal.classList.contains('hidden')) closeVillageTheaterModal();
        else if (el.alchemySatchelModal && !el.alchemySatchelModal.classList.contains('hidden')) closeAlchemySatchelModal();
        else if (el.skyshipFleetModal && !el.skyshipFleetModal.classList.contains('hidden')) closeSkyshipFleetModal();
        else if (el.arcanaGrimoireModal && !el.arcanaGrimoireModal.classList.contains('hidden')) closeArcanaGrimoireModal();
        else if (el.homeEstateModal && !el.homeEstateModal.classList.contains('hidden')) closeHomeEstateModal();
        else if (el.petColosseumModal && !el.petColosseumModal.classList.contains('hidden')) closePetColosseumModal();
        else if (el.guildHallModal && !el.guildHallModal.classList.contains('hidden')) closeGuildHallModal();
        else if (el.grandAlmanacModal && !el.grandAlmanacModal.classList.contains('hidden')) closeGrandAlmanacModal();
        else if (el.spiritSanctuaryModal && !el.spiritSanctuaryModal.classList.contains('hidden')) closeSpiritSanctuaryModal();
        else if (el.weaponAwakeningModal && !el.weaponAwakeningModal.classList.contains('hidden')) closeWeaponAwakeningModal();
        else if (el.manaLabyrinthModal && !el.manaLabyrinthModal.classList.contains('hidden')) closeManaLabyrinthModal();
        else if (el.hearthKitchenModal && !el.hearthKitchenModal.classList.contains('hidden')) closeHearthKitchenModal();
        else if (el.jumiWorkshopModal && !el.jumiWorkshopModal.classList.contains('hidden')) closeJumiWorkshopModal();
        else if (el.worldEventsModal && !el.worldEventsModal.classList.contains('hidden')) closeWorldEventsModal();
        else if (el.dailyBoardModal && !el.dailyBoardModal.classList.contains('hidden')) closeDailyBoardModal();
        else if (el.storyChronicleModal && !el.storyChronicleModal.classList.contains('hidden')) closeStoryChronicleModal();
        else if (el.questFlowchartModal && !el.questFlowchartModal.classList.contains('hidden')) closeQuestFlowchartModal();
        else if (el.ringLandModal && !el.ringLandModal.classList.contains('hidden')) closeRingLandModal();
        else if (el.ringDeckModal && !el.ringDeckModal.classList.contains('hidden')) closeCombatDeckModal();
        else closePauseSettingsModal();
      },
      onToast: (msg) => showToast(msg),
      onNavSound: () => audio.playSwap(),
      isRingMenuOpen: () => Boolean(activeCombat && activeCombat.ringMenuOpen),
      isContinentOverworld: () => screen === 'overworld',
      onOverworldSyncCursor: () => syncOverworldCursorDOM(),
      onModalBack: () => closeActiveModalSafely(),
      onOverworldMove: (dx, dy) => {
        inspectedCoord.col = Math.max(0, Math.min(LandMake.GRID_SIZE - 1, inspectedCoord.col + dx));
        inspectedCoord.row = Math.max(0, Math.min(LandMake.GRID_SIZE - 1, inspectedCoord.row + dy));
        audio.playSwap();
        syncOverworldCursorDOM();
      },
      onOverworldConfirm: () => {
        const idx = inspectedCoord.row * LandMake.GRID_SIZE + inspectedCoord.col;
        const cell = el.gridContainer && el.gridContainer.children[idx];
        if (cell) cell.click();
      },
      onOverworldSnapBestTile: () => {
        if (!selectedArtifactId) {
          showToast('No unplaced Artifacts in Satchel to snap to!');
          return;
        }
        let bestRes = null;
        let bestAny = null;
        for (let r = 0; r < LandMake.GRID_SIZE; r++) {
          for (let c = 0; c < LandMake.GRID_SIZE; c++) {
            const pv = LandMake.previewArtifactPlacement(state, selectedArtifactId, c, r);
            if (pv.ok) {
              if (!bestAny) bestAny = { col: c, row: r };
              if (pv.resonances && pv.resonances.length > 0 && !bestRes) {
                bestRes = { col: c, row: r, resName: pv.resonances[0].name };
              }
            }
          }
        }
        const pick = bestRes || bestAny;
        if (pick) {
          inspectedCoord = { col: pick.col, row: pick.row };
          audio.playCard();
          showToast(
            bestRes
              ? `★ Snapped to Resonant Tile (${pick.col + 1},${pick.row + 1}) -> ${bestRes.resName}!`
              : `✨ Snapped to Placeable Tile (${pick.col + 1},${pick.row + 1})!`
          );
          syncOverworldCursorDOM();
        } else {
          showToast('No valid adjacent tile available right now.');
        }
      },
      onOverworldCycleArtifact: (dir) => {
        const list = state.inventoryArtifacts || [];
        if (list.length === 0) {
          showToast('No unplaced Artifacts in satchel.');
          return;
        }
        const curIdx = Math.max(0, list.indexOf(selectedArtifactId));
        selectedArtifactId = list[(curIdx + dir + list.length) % list.length];
        const art = Schemas.ARTIFACTS[selectedArtifactId];
        audio.playCard();
        showToast(`🎒 Selected Artifact: ${art.icon} ${art.name} (${art.landName})`);
        renderOverworld();
      },
      onOverworldHome: () => {
        if (state.placedArtifacts && state.placedArtifacts.mailbox) {
          switchScreen('home');
        } else {
          showToast('Place your Mailbox Artifact on the map first to visit Home!');
        }
      },
      onOverworldLensOrQuick: () => {
        if (
          state.inventoryArtifacts.includes('mailbox') &&
          state.inventoryArtifacts.includes('mossy_stone') &&
          Object.keys(state.placedArtifacts).length === 0
        ) {
          const quickBtn = el.satchelList && el.satchelList.querySelector('button');
          if (quickBtn) {
            quickBtn.click();
            return;
          }
        }
        const order = [null].concat(Schemas.MANA_SPIRITS || ['wisp', 'shade', 'dryad', 'aura', 'sala', 'gnome', 'jinn', 'undine']);
        const idx = order.indexOf(activeManaLens);
        activeManaLens = order[(idx + 1) % order.length];
        audio.playSwap();
        const lm = activeManaLens ? (Schemas.MANA_SPIRIT_META && Schemas.MANA_SPIRIT_META[activeManaLens]) : null;
        showToast(
          lm
            ? `✦ Spirit Lens: ${lm.icon} ${lm.name}`
            : '✦ Spirit Lens: All 8 Spirits'
        );
        renderOverworld();
      },
      onOverworldRelocate: () => {
        const relBtn = document.getElementById('btn-relocate-land');
        if (relBtn) relBtn.click();
        else showToast('Select a placed Dungeon Land to Reshape (30g).');
      },
      onOverworldNextQuest: () => {
        const targetQuest = (state.activeQuests || [])
          .map((qid) => Schemas.QUESTS.find((q) => q.id === qid))
          .find((q) => q && state.placedArtifacts[q.targetArtifactId]);
        if (targetQuest) {
          const pos = state.placedArtifacts[targetQuest.targetArtifactId];
          inspectedCoord = { col: pos.col, row: pos.row };
          audio.playCard();
          showToast(`🧭 Quest Compass -> ${Schemas.ARTIFACTS[targetQuest.targetArtifactId].landName}`);
          syncOverworldCursorDOM();
          return;
        }
        const placedIds = Object.keys(state.placedArtifacts || {});
        if (placedIds.length > 0) {
          const curArt = state.grid[inspectedCoord.row][inspectedCoord.col].artifactId;
          const nextIdx = (placedIds.indexOf(curArt) + 1) % placedIds.length;
          const pos = state.placedArtifacts[placedIds[nextIdx]];
          inspectedCoord = { col: pos.col, row: pos.row };
          audio.playSwap();
          syncOverworldCursorDOM();
        }
      },
      onHomeBack: () => switchScreen('overworld'),
      onHomeRest: () => {
        const restBtn = document.getElementById('btn-rest');
        if (restBtn) restBtn.click();
      },
      onHomeEnterGamepad: () => {
        // Automatically switch Home Treehouse into crisp single-room Console District Mode when using Xbox Controller!
        applyHomeDistrictLayout(activeHomeDistrict || 'hearth', true);
      },
      getHomeXHint: () => getHomeXHintText(),
      onHomeCycleDistrict: (dir) => {
        const order = HOME_DISTRICTS.map((d) => d.id);
        const idx = Math.max(0, order.indexOf(activeHomeDistrict));
        const nextId = order[(idx + dir + order.length) % order.length];
        return jumpToHomeDistrict(nextId, true);
      },
      onHomeTriggerAction: (dir, curEl) => {
        if (activeHomeDistrict === 'forge') {
          if (dir < 0) {
            const wc = LandMake.cycleWeaponClass(state);
            audio.playSwap();
            showToast(`⚔ Equipped ${wc.icon} ${wc.name}!`);
            renderHomeHub();
            renderTopStatus();
            return el.homeWeapons && el.homeWeapons.querySelector(`[data-wc="${wc.id}"]`);
          }
          const inst = LandMake.cycleInstrument(state);
          audio.playSwap();
          showToast(`🎵 Equipped ${inst.icon} ${inst.name}!`);
          renderHomeHub();
          renderTopStatus();
          return el.homeInstruments && el.homeInstruments.querySelector(`[data-inst="${inst.id}"]`);
        }
        if (!homeDistrictMode) {
          // In All-Rooms 2-column view, LT/RT hops across Left <-> Right panel at matching height!
          const curY = curEl ? curEl.getBoundingClientRect().top : 0;
          const targetPanel = curEl && el.homePanelRight && el.homePanelRight.contains(curEl) ? el.homePanelLeft : el.homePanelRight;
          const btns = targetPanel
            ? Array.from(targetPanel.querySelectorAll('button')).filter((b) => !b.classList.contains('hidden') && !b.disabled && b.getBoundingClientRect().height > 0)
            : [];
          let best = btns[0] || null;
          let bestDy = Infinity;
          for (const b of btns) {
            const dy = Math.abs(b.getBoundingClientRect().top - curY);
            if (dy < bestDy) { bestDy = dy; best = b; }
          }
          if (best) audio.playSwap();
          return best;
        }
        // In single-room mode, LT/RT also cleanly flips rooms so triggers always feel responsive!
        const order = HOME_DISTRICTS.map((d) => d.id);
        const idx = Math.max(0, order.indexOf(activeHomeDistrict));
        const nextId = order[(idx + dir + order.length) % order.length];
        audio.playSwap();
        return jumpToHomeDistrict(nextId, true);
      },
      onHomeQuickAction: () => {
        if (activeHomeDistrict === 'forge') {
          if (el.temperBtn) el.temperBtn.click();
          return el.temperBtn;
        }
        if (activeHomeDistrict === 'relics') {
          if (el.btnSmartLoadout) el.btnSmartLoadout.click();
          return el.homeRelics && el.homeRelics.querySelector('button');
        }
        if (activeHomeDistrict === 'corral') {
          if (state.orchard && state.orchard.ripeness >= 100 && el.btnHarvest) {
            el.btnHarvest.click();
            return el.btnHarvest;
          }
          if (el.btnFeedPet) el.btnFeedPet.click();
          return el.btnFeedPet;
        }
        if (activeHomeDistrict === 'bazaar') {
          if (el.btnNpcChat) el.btnNpcChat.click();
          return el.btnNpcChat;
        }
        if (activeHomeDistrict === 'errands') {
          if (el.btnClaimAllErrands && !el.btnClaimAllErrands.classList.contains('hidden')) {
            el.btnClaimAllErrands.click();
            return el.homeErrands && el.homeErrands.querySelector('button');
          }
          if (el.btnCactusTale) el.btnCactusTale.click();
          return el.btnCactusTale;
        }
        // Hearth district: Festival Gift if ready, else Constellation if stars available, else Boss Rush!
        const day = LandMake.getManaDay(state);
        if (day.id === 'mana_holy' && state.lastFestivalDay !== (state.daysPassed || 0) && el.btnFestivalGift) {
          el.btnFestivalGift.click();
          return el.btnFestivalGift;
        }
        if (LandMake.getAvailableStarPoints(state).available > 0 && el.btnConstellation) {
          el.btnConstellation.click();
          return el.btnConstellation;
        }
        if (el.btnBossRush) el.btnBossRush.click();
        return el.btnBossRush;
      },
      onHomeFocusChanged: (focusedEl) => updateActiveHomeDistrictFromEl(focusedEl),
      onOpenSave: () => el.saveBtn.click(),
      onOpenGuide: () => el.btnGuide.click(),
    });
    gamepadUI.start();
  }

  // Vale of Embers embedded host bridge (shows Return buttons & syncs audio mute)
  (function initHostBridge() {
    const params = new URLSearchParams(window.location.search);
    const isEmbedded = params.get('embedded') === '1' || (window.parent && window.parent !== window);
    if (params.get('muted') === '1') {
      audio.setMuted(true);
      if (el.muteBtn) el.muteBtn.textContent = '🔇 Audio: OFF';
    }
    if (isEmbedded) {
      const returnHeaderBtn = document.getElementById('btn-return-voe');
      const returnTitleBtn = document.getElementById('btn-title-return-voe');
      const notifyReturn = () => {
        try {
          audio.setMuted(true);
        } catch {}
        try {
          window.parent.postMessage({ type: 'FADIEL_RETURN' }, '*');
        } catch {}
      };
      if (returnHeaderBtn) {
        returnHeaderBtn.classList.remove('hidden');
        returnHeaderBtn.onclick = notifyReturn;
      }
      if (returnTitleBtn) {
        returnTitleBtn.classList.remove('hidden');
        returnTitleBtn.onclick = notifyReturn;
      }
    }
    window.addEventListener('message', (event) => {
      const msg = event && event.data;
      if (!msg || typeof msg !== 'object') return;
      if (msg.type === 'FADIEL_SET_MUTE') {
        audio.setMuted(Boolean(msg.muted));
        if (el.muteBtn) el.muteBtn.textContent = audio.muted ? '🔇 Audio: OFF' : '🔊 Audio: ON';
      } else if (msg.type === 'FADIEL_FOCUS') {
        try {
          window.focus();
        } catch {}
      }
    });
  })();

  // Boot directly onto the 6x6 Overworld Land-Make Map!
  switchScreen('overworld');
})();
