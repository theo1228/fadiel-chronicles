#!/usr/bin/env node
/**
 * Zero-dependency Fa'Diel Chronicles Integrity Audit Gate.
 * Verifies:
 *   1. Every entry in asset-manifest.json and Schemas.ASSET_MANIFEST exists on disk
 *   2. SAVE_SCHEMA_VERSION pinned to 7 in src/data/schemas.js
 *   3. Dual-registration of every data/engine JS module in index.html and tests/verify_fadiel.mjs
 *   4. 36/36 Artifacts, 8/8 Mana Spirits, 8/8 Forge Material Traits, 35/35 Crossroads Events,
 *      100/100 Lil' Sprout Poems, and 20/20 bespoke Boss Portraits (all present on disk)
 */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '..');
const fadielRoot = repoRoot;
const srcRoot = path.join(fadielRoot, 'src');

const errors = [];
const checks = [];
function assertCheck(ok, label, detail = '') {
  checks.push({ ok, label, detail });
  if (!ok) errors.push(`${label}${detail ? `: ${detail}` : ''}`);
}

// 1. Dual-registration check
const indexHtml = fs.readFileSync(path.join(fadielRoot, 'index.html'), 'utf8');
const verifySrc = fs.readFileSync(path.join(repoRoot, 'tests/verify_fadiel.mjs'), 'utf8');
const domOnly = new Set(['engine/renderer.js']);
const moduleFiles = [];
for (const sub of ['data', 'engine']) {
  const dir = path.join(srcRoot, sub);
  for (const name of fs.readdirSync(dir).sort()) {
    if (name.endsWith('.js')) moduleFiles.push(`${sub}/${name}`);
  }
}
const missingInHtml = moduleFiles.filter((rel) => !indexHtml.includes(`src/${rel}`));
const missingInVerify = moduleFiles.filter((rel) => !domOnly.has(rel) && !verifySrc.includes(`'${rel}'`));
assertCheck(
  missingInHtml.length === 0,
  `index.html registers all ${moduleFiles.length} data/engine modules`,
  missingInHtml.join(', ')
);
assertCheck(
  missingInVerify.length === 0,
  `verify_fadiel.mjs loads all ${moduleFiles.length - domOnly.size} headless modules`,
  missingInVerify.join(', ')
);

// 2. Load headless Fa'Diel catalog in VM
const sandbox = {
  console, Math, Date, JSON, Set, Map, Array, Object, Number, String, Boolean, RegExp, Error, Promise,
  setTimeout, clearTimeout, Buffer,
  btoa: (str) => Buffer.from(str, 'binary').toString('base64'),
  atob: (str) => Buffer.from(str, 'base64').toString('binary'),
  LOM: {},
};
sandbox.window = sandbox;
sandbox.globalThis = sandbox;
vm.createContext(sandbox);

const loadOrder = [
  'data/saga_expansion.js',
  'data/saga_epilogue.js',
  'data/grand_chronicle.js',
  'data/fairytale_chronicles.js',
  'data/dungeon_expeditions.js',
  'data/instrument_magic.js',
  'data/golem_workshop.js',
  'data/new_game_plus.js',
  'data/codex_data.js',
  'data/weapon_styles.js',
  'data/combat_tuning.js',
  'data/home_workshops.js',
  'data/story_arcs.js',
  'data/story_guests.js',
  'data/schemas.js',
  'data/biome_audio.js',
  'data/forge_codex.js',
  'data/quest_flowchart.js',
  'data/ring_ring_land.js',
  'data/daily_challenges.js',
  'data/world_events.js',
  'data/jumi_workshop.js',
  'data/hearth_kitchen.js',
  'data/mana_labyrinth.js',
  'data/weapon_awakening.js',
  'data/spirit_sanctuary.js',
  'data/grand_almanac.js',
  'data/guild_contracts.js',
  'data/pet_colosseum.js',
  'data/home_estate.js',
  'data/arcana_grimoire.js',
  'data/skyship_fleet.js',
  'data/alchemy_satchel.js',
  'data/village_theater.js',
  'data/concert_hall.js',
  'data/star_forge.js',
  'data/hall_of_fame.js',
  'data/fishing_pier.js',
  'data/hero_classes.js',
  'data/spell_grimoire.js',
  'data/boss_souls.js',
  'data/armor_smithy.js',
  'data/boss_crucible.js',
  'data/bond_parlor.js',
  'data/mana_greenhouse.js',
  'data/ancient_shrines.js',
  'data/mana_cards.js',
  'data/ulkan_mines.js',
  'data/geo_academy.js',
  'data/niccolo_bazaar.js',
  'data/build_loadouts.js',
  'data/overworld_oracle.js',
  'data/combat_telemetry.js',
  'data/seasonal_festivals.js',
  'data/run_chronicles.js',
  'data/audio_studio.js',
  'data/map_blueprints.js',
  'data/combo_trials.js',
  'data/companion_tactics.js',
  'data/photo_studio.js',
  'data/lore_compendium.js',
  'data/treasure_museum.js',
  'data/command_palette.js',
  'data/home_wings.js',
  'data/world_continent.js',
  'data/story_chronicle.js',
  'engine/difficulty_manager.js',
];
for (const rel of loadOrder) {
  const full = path.join(srcRoot, rel);
  vm.runInContext(fs.readFileSync(full, 'utf8'), sandbox, { filename: full });
}

const { Schemas, AlchemySatchel, AncientShrines, ArcanaGrimoire, ArmorSmithy, AudioStudio, BiomeAudio, BondParlor, BossCrucible, BossSouls, BuildLoadouts, CodexData, CombatTelemetry, ComboTrials, CommandPalette, CompanionTactics, ConcertHall, DailyChallenges, DifficultyManager, DungeonExpeditions, FishingPier, ForgeCodex, GeoAcademy, GolemWorkshop, GrandAlmanac, GuildContracts, HallOfFame, HearthKitchen, HeroClasses, HomeEstate, HomeWings, HomeWorkshops, InstrumentMagic, JumiWorkshop, LoreCompendium, ManaCards, ManaGreenhouse, ManaLabyrinth, MapBlueprints, NiccoloBazaar, OverworldOracle, PetColosseum, PhotoStudio, QuestFlowchart, RingRingLand, RunChronicles, SeasonalFestivals, SkyshipFleet, SpellGrimoire, SpiritSanctuary, StarForge, StoryArcs, StoryChronicle, StoryGuests, TreasureMuseum, UlkanMines, VillageTheater, WeaponAwakening, WeaponStyles, WorldContinent, WorldEvents } = sandbox.LOM;

// 3. Save Schema version pinned check
assertCheck(
  Schemas.SAVE_SCHEMA_VERSION === 7,
  `SAVE_SCHEMA_VERSION pinned (${Schemas.SAVE_SCHEMA_VERSION} === 7)`
);

// 4. asset-manifest.json & Schemas.ASSET_MANIFEST disk checks
const manifestJson = JSON.parse(fs.readFileSync(path.join(fadielRoot, 'assets/asset-manifest.json'), 'utf8'));
const manifestMissing = manifestJson.assets.filter((a) => !fs.existsSync(path.join(fadielRoot, a.path)));
assertCheck(
  manifestMissing.length === 0,
  `asset-manifest.json entries exist on disk (${manifestJson.assets.length})`,
  manifestMissing.map((a) => a.path).join(', ')
);

const schemaRequiredAssets = [
  ...(Schemas.ASSET_MANIFEST.backgrounds || []),
  ...(Schemas.ASSET_MANIFEST.portraits || []),
];
const schemaMissing = schemaRequiredAssets.filter((a) => !fs.existsSync(path.join(fadielRoot, a.src)));
assertCheck(
  schemaMissing.length === 0,
  `Schemas.ASSET_MANIFEST backgrounds & portraits exist (${schemaRequiredAssets.length})`,
  schemaMissing.map((a) => a.src).join(', ')
);

// 5. 36-Artifact, 8-Spirit, 8-Material-Trait, 35-Event, 100-Poem & 20-Boss Portrait parity
const artIds = Object.keys(Schemas.ARTIFACTS);
const missSpiritProf = artIds.filter((id) => !Schemas.ARTIFACT_SPIRIT_PROFILES[id]);
const missBiomeMap = artIds.filter((id) => !BiomeAudio.LAND_BIOME_MAP[id]);
assertCheck(artIds.length === 36 && missSpiritProf.length === 0, '36/36 Artifacts have ARTIFACT_SPIRIT_PROFILES', missSpiritProf.join(', '));
assertCheck(artIds.length === 36 && missBiomeMap.length === 0, '36/36 Artifacts have BiomeAudio.LAND_BIOME_MAP', missBiomeMap.join(', '));

const all8 = ['wisp', 'shade', 'dryad', 'aura', 'sala', 'gnome', 'jinn', 'undine'];
const missSpirit = all8.filter((s) => !Schemas.MANA_SPIRITS.includes(s) || !Schemas.MANA_SPIRIT_META[s] || !Schemas.SPIRIT_FORGE_RECIPES[s]);
assertCheck(missSpirit.length === 0, '8/8 Mana Spirits have metadata & forge recipes', missSpirit.join(', '));

const matIds = Object.keys(Schemas.FORGE_MATERIALS);
const missTraits = matIds.filter((id) => !ForgeCodex.MATERIAL_TRAITS[id]);
assertCheck(matIds.length === 8 && missTraits.length === 0, '8/8 Forge Materials have active MATERIAL_TRAITS', missTraits.join(', '));

const playable = Object.values(Schemas.ARTIFACTS).filter((a) => a.landType !== 'hub');
const missEvents = playable.filter((a) => !(Schemas.STORYBOOK_EVENTS[a.id] && Schemas.STORYBOOK_EVENTS[a.id].choices && Schemas.STORYBOOK_EVENTS[a.id].choices.length === 2));
assertCheck(playable.length === 35 && missEvents.length === 0, '35/35 playable Lands have 2-choice STORYBOOK_EVENTS', missEvents.map((a) => a.id).join(', '));

const missPoems = Schemas.QUESTS.filter((q) => !(Schemas.CACTUS_POEMS[q.id] && Schemas.CACTUS_POEMS[q.id].title && Schemas.CACTUS_POEMS[q.id].lines));
assertCheck(Schemas.QUESTS.length === 100 && missPoems.length === 0, '100/100 Quests have CACTUS_POEMS', missPoems.map((q) => q.id).join(', '));

const bosses = Object.values(Schemas.ENEMIES).filter((e) => e.isBoss);
const missBossArt = bosses.filter((b) => !b.portrait || !fs.existsSync(path.join(fadielRoot, b.portrait)));
const uniqueBossArt = new Set(bosses.map((b) => b.portrait));
assertCheck(
  bosses.length === 20 && missBossArt.length === 0 && uniqueBossArt.size === 20,
  `20/20 Bosses have unique bespoke watercolor portraits (${uniqueBossArt.size}/20 unique)`,
  missBossArt.map((b) => b.id).join(', ')
);

// 6. Stage Background & Art Gallery parity
const manifestBgPaths = new Set(manifestJson.assets.map((a) => a.path));
const schemaBgPaths = new Set((Schemas.ASSET_MANIFEST.backgrounds || []).map((a) => a.src));
const artBgIssues = Object.values(Schemas.ARTIFACTS)
  .filter((a) => !a.bgImage || !fs.existsSync(path.join(fadielRoot, a.bgImage)) || !schemaBgPaths.has(a.bgImage) || !manifestBgPaths.has(a.bgImage))
  .map((a) => `${a.id}(${a.bgImage || 'missing'})`);
const uniqueArtBgs = new Set(Object.values(Schemas.ARTIFACTS).map((a) => a.bgImage));
assertCheck(
  artBgIssues.length === 0 && uniqueArtBgs.size >= 31,
  `36/36 Artifacts use manifest-registered existing stage backgrounds (${uniqueArtBgs.size}/31 distinct Lands unique)`,
  artBgIssues.join(', ')
);

const encBgIssues = Object.values(Schemas.ENCOUNTERS || {})
  .filter((enc) => enc && enc.bgImage && !fs.existsSync(path.join(fadielRoot, enc.bgImage)))
  .map((enc) => `${enc.id}(${enc.bgImage})`);
assertCheck(encBgIssues.length === 0, 'All encounter bgImage paths exist on disk', encBgIssues.join(', '));

const mainJsSrc = fs.readFileSync(path.join(srcRoot, 'main.js'), 'utf8');
const galleryBlockMatch = mainJsSrc.match(/const galleryItems = \[([\s\S]*?)\];/);
const gallerySrcs = galleryBlockMatch
  ? Array.from(galleryBlockMatch[1].matchAll(/'(assets\/[^']+)'/g), (m) => m[1])
  : [];
const missingGalleryDisk = gallerySrcs.filter((src) => !fs.existsSync(path.join(fadielRoot, src)));
const missingGalleryBgs = Array.from(schemaBgPaths).filter((src) => !gallerySrcs.includes(src));
assertCheck(
  gallerySrcs.length >= 79 && missingGalleryDisk.length === 0 && missingGalleryBgs.length === 0,
  `Art Gallery lists all ${schemaBgPaths.size} stage backgrounds & valid files (${gallerySrcs.length} paintings)`,
  [...missingGalleryDisk, ...missingGalleryBgs].join(', ')
);

const fcSummary = QuestFlowchart.buildQuestFlowchart({}, Schemas, StoryArcs);
const rlBoard4 = RingRingLand.getBoard('celestial_spire');
assertCheck(
  fcSummary.totals.totalQuests === 100 &&
    RingRingLand.BOARDS.length === 4 &&
    rlBoard4 &&
    rlBoard4.id === 'celestial_spire' &&
    rlBoard4.nodes.length === 12 &&
    Object.keys(RingRingLand.TRAIT_AFFINITIES || {}).length === 4,
  'QuestFlowchart (100 quests) & RingRingLand (4 boards incl. Celestial Spire + 4 trait affinities) valid'
);

// 7. Trent's Orchard 2-Seed Crossbreeding & Harvest Almanac parity
const orchardHybrids = Object.values(HomeWorkshops.PRODUCE_CATALOG).filter((p) => p.isHybrid);
const badDistill = orchardHybrids.filter(
  (p) => !Array.isArray(p.distillSpirits) || p.distillSpirits.length !== 2 || p.distillSpirits.some((sp) => !all8.includes(sp))
);
assertCheck(
  Object.keys(HomeWorkshops.SEED_CATALOG).length === 4 &&
    Object.keys(HomeWorkshops.CROSSBREED_RECIPES).length === 6 &&
    Object.keys(HomeWorkshops.PRODUCE_CATALOG).length === 10 &&
    orchardHybrids.length === 6 &&
    HomeWorkshops.ALMANAC_MILESTONES.length === 3 &&
    badDistill.length === 0,
  'Trent Orchard 4 seeds / 6 crossbreeds / 10 produce / 8-Spirit distill parity',
  badDistill.map((p) => p.id).join(', ')
);

// 8. 6-Element Playable Mana Instrument Parity (water, wind, fire, earth, light, dark)
const all6Elements = ['earth', 'fire', 'water', 'wind', 'light', 'dark'];
const instList = Object.values(Schemas.INSTRUMENTS || {});
const coveredElements = new Set(instList.map((i) => i.element));
const missInstElem = all6Elements.filter((el) => !coveredElements.has(el));
const badInstSpecs = instList
  .filter((i) => !InstrumentMagic.INSTRUMENT_SPELLS[i.id] || !InstrumentMagic.INSTRUMENT_TUNE_RECIPES[i.id])
  .map((i) => i.id);
assertCheck(
  instList.length === 6 && missInstElem.length === 0 && badInstSpecs.length === 0,
  '6/6 Elements have playable Mana Instruments, spells & tune recipes',
  [...missInstElem, ...badInstSpecs].join(', ')
);

// 9. Biome Audio, Ambience, Atmosphere & Jukebox Parity
const biomeTrackIds = Object.keys(BiomeAudio.BIOME_TRACKS || {});
const missingBiomeAtmos = biomeTrackIds.filter((id) => {
  const b = BiomeAudio.BIOME_TRACKS[id] && BiomeAudio.BIOME_TRACKS[id].biome;
  return !(b && BiomeAudio.BIOME_ATMOSPHERE[b]);
});
const missingJukeboxTracks = biomeTrackIds.filter((id) => !(AudioStudio && AudioStudio.TRACK_BY_ID && AudioStudio.TRACK_BY_ID[id]));
const badAmbienceLands = Object.entries(BiomeAudio.LAND_BIOME_MAP || {})
  .filter(([, cfg]) => !cfg || !BiomeAudio.BIOME_AMBIENCE[cfg.ambience])
  .map(([k]) => k);
assertCheck(
  biomeTrackIds.length >= 8 &&
    Object.keys(BiomeAudio.BIOME_AMBIENCE || {}).length >= 10 &&
    missingBiomeAtmos.length === 0 &&
    missingJukeboxTracks.length === 0 &&
    badAmbienceLands.length === 0,
  `Biome Audio parity (${biomeTrackIds.length} tracks, ${Object.keys(BiomeAudio.BIOME_AMBIENCE || {}).length} ambiences, Jukebox & atmospheres synced)`,
  [...missingBiomeAtmos, ...missingJukeboxTracks, ...badAmbienceLands].join(', ')
);

// 10. Clockwork Golem Workshop 10-Block / 6-Synergy / 3-Preset Parity
const golemBlockIds = Object.keys(GolemWorkshop.LOGIC_BLOCKS || {});
const golemSynergies = GolemWorkshop.NAMED_SYNERGIES || [];
const golemPresets = Object.values(GolemWorkshop.TACTICAL_PRESETS || {});
const badSynergyPairs = golemSynergies
  .filter((s) => !s.pair || s.pair.length !== 2 || !GolemWorkshop.LOGIC_BLOCKS[s.pair[0]] || !GolemWorkshop.LOGIC_BLOCKS[s.pair[1]])
  .map((s) => s.id);
const badPresets = golemPresets
  .filter((pr) => {
    if (!Array.isArray(pr.grid) || pr.grid.length !== 9) return true;
    const comp = GolemWorkshop.compileGolemGrid(pr.grid);
    return comp.synergies.length < 2 || comp.activeLinks.length < 2;
  })
  .map((pr) => pr.id);
assertCheck(
  golemBlockIds.length === 10 &&
    golemSynergies.length === 6 &&
    golemPresets.length === 3 &&
    badSynergyPairs.length === 0 &&
    badPresets.length === 0 &&
    mainJsSrc.includes('golem-circuit-svg') &&
    mainJsSrc.includes('data-golem-preset'),
  `Clockwork Golem Workshop parity (${golemBlockIds.length} blocks, ${golemSynergies.length} circuits, ${golemPresets.length} presets + SVG overlay)`,
  [...badSynergyPairs, ...badPresets].join(', ')
);

// 11. Story Guests Bond Passive Aura & Orchard Gifting Parity
const allGuests = Object.values((StoryGuests && StoryGuests.STORY_GUESTS) || {});
const badGuests = allGuests
  .filter((g) => {
    const hasFav = Boolean(g.favoriteProduceId && HomeWorkshops.PRODUCE_CATALOG[g.favoriteProduceId]);
    const hasAura = Boolean(g.bondAura && g.bondAura.id && Array.isArray(g.bondAura.tiers) && g.bondAura.tiers.length === 3);
    const hasPortrait = Boolean(g.portrait && fs.existsSync(path.join(fadielRoot, g.portrait)));
    return !(hasFav && hasAura && g.giftFavoriteBark && hasPortrait);
  })
  .map((g) => g.id);
assertCheck(
  allGuests.length === 8 &&
    badGuests.length === 0 &&
    mainJsSrc.includes('data-sg-gift'),
  `Story Guests Bond Aura & Orchard Gifting parity (${allGuests.length}/8 guests with 3-tier auras, favorite produce & Parlor gifting)`,
  badGuests.join(', ')
);

// 12. Enemy Numeric Radius & Playable Encounter Artifact Linkage Gate (prevents Canvas2D NaN crashes)
const badEnemyRadius = Object.values(Schemas.ENEMIES || {})
  .filter((e) => !Number.isFinite(e.radius) || e.radius <= 0 || !Number.isFinite(e.maxHp || e.hp))
  .map((e) => e.id);
const badEncArtifact = Object.values(Schemas.ARTIFACTS || {})
  .filter((a) => a.encounterId && (!Schemas.ENCOUNTERS[a.encounterId] || Schemas.ENCOUNTERS[a.encounterId].artifactId !== a.id))
  .map((a) => `${a.id}->${a.encounterId}`);
assertCheck(
  badEnemyRadius.length === 0 && badEncArtifact.length === 0,
  `All ${Object.keys(Schemas.ENEMIES || {}).length} enemies have finite radius/HP & all 35 playable encounters link artifactId`,
  [...badEnemyRadius, ...badEncArtifact].join(', ')
);

// 13. 20-Boss Bestiary Rematch & Time-Attack Medal Arena Parity
const rematchEntries = CodexData && typeof CodexData.buildBossRematchCodex === 'function'
  ? CodexData.buildBossRematchCodex({}, Schemas, WeaponStyles)
  : [];
const badRematchEntries = rematchEntries
  .filter((b) => {
    const p = b.parTimes;
    const validPar = Boolean(p && p.goldSec > 0 && p.goldSec < p.silverSec && p.silverSec < p.bronzeSec);
    const hasPortrait = Boolean(b.portrait && fs.existsSync(path.join(fadielRoot, b.portrait)));
    const hasBg = Boolean(b.bgImage && fs.existsSync(path.join(fadielRoot, b.bgImage)));
    return !(validPar && hasPortrait && hasBg);
  })
  .map((b) => b.id);
assertCheck(
  rematchEntries.length === 20 &&
    Array.isArray(CodexData.BOSS_REMATCH_MILESTONES) &&
    CodexData.BOSS_REMATCH_MILESTONES.length === 3 &&
    badRematchEntries.length === 0 &&
    mainJsSrc.includes('data-boss-rematch') &&
    mainJsSrc.includes('boss_rematch_arena') &&
    Boolean(CodexData.BOSS_RUSH_PAR_TIMES) &&
    fs.readFileSync(path.join(srcRoot, 'engine/renderer.js'), 'utf8').includes('getRematchPaceSnapshot') &&
    fs.readFileSync(path.join(srcRoot, 'engine/renderer.js'), 'utf8').includes('getBossRushPaceSnapshot'),
  `20-Boss Bestiary Rematch & Time-Attack Medal parity (${rematchEntries.length}/20 bosses with ordered par times, portraits, stages, Codex tab & live split HUD)`,
  badRematchEntries.join(', ')
);

// 14. Adaptive Difficulty (TTK DDA) Parity Gate
const ddaDef = (DifficultyManager && DifficultyManager.DEFAULTS) || {};
const rendererSrc = fs.readFileSync(path.join(srcRoot, 'engine/renderer.js'), 'utf8');
assertCheck(
  Boolean(DifficultyManager) &&
    ddaDef.windowSize === 10 &&
    ddaDef.minSamplesBeforeScaling === 3 &&
    ddaDef.minMultiplier === 0.75 &&
    ddaDef.maxMultiplier === 1.50 &&
    ddaDef.bossMinMultiplier === 0.85 &&
    ddaDef.bossMaxMultiplier === 1.30 &&
    ddaDef.deadzoneLow === 0.90 &&
    ddaDef.deadzoneHigh === 1.10 &&
    indexHtml.includes('id="btn-pause-dda"') &&
    mainJsSrc.includes("e.code === 'F3'") &&
    rendererSrc.includes('getDdaSnapshot'),
  `Adaptive Difficulty (TTK DDA) parity (10-kill window, 0.75-1.50 clamp, Boss 0.85-1.30, Pause toggle & F3 HUD badge)`
);

// 15. Endless Mana Spire Floor Milestones, 6-Blessing Draft & 20-Boss Rotation Gate
const spireBossSet = new Set();
for (let f = 3; f <= 60; f += 3) {
  spireBossSet.add(DungeonExpeditions.pickSpireBossForFloor(f, Schemas));
}
const spireDraftSample = DungeonExpeditions.rollSpireBlessingDraft(3, []);
assertCheck(
  Array.isArray(DungeonExpeditions.ENDLESS_SPIRE_MILESTONES) &&
    DungeonExpeditions.ENDLESS_SPIRE_MILESTONES.length === 3 &&
    Array.isArray(DungeonExpeditions.ENDLESS_SPIRE_BLESSINGS) &&
    DungeonExpeditions.ENDLESS_SPIRE_BLESSINGS.length === 6 &&
    spireBossSet.size === 20 &&
    spireDraftSample.length === 3 &&
    mainJsSrc.includes('data-spire-boon') &&
    rendererSrc.includes('getSpireHudSnapshot'),
  `Endless Mana Spire parity (F5/10/20 milestones, 6 blessings, 3-choice draft, 20-Boss rotation & Spire HUD)`
);

// 16. Daily Seeded Challenges, 6 Mutators & Daily Spire Parity Gate
const dailySample = DailyChallenges && DailyChallenges.generateDailyContracts('2026-12-24');
const dailyMutA = DailyChallenges && DailyChallenges.getDailySpireMutator('2026-12-24');
const dailyMutB = DailyChallenges && DailyChallenges.getDailySpireMutator('2026-12-24');
assertCheck(
  Boolean(DailyChallenges) &&
    Array.isArray(DailyChallenges.DAILY_SPIRE_MUTATORS) &&
    DailyChallenges.DAILY_SPIRE_MUTATORS.length === 6 &&
    Array.isArray(DailyChallenges.DAILY_CONTRACT_TEMPLATES) &&
    DailyChallenges.DAILY_CONTRACT_TEMPLATES.length >= 6 &&
    Array.isArray(dailySample) &&
    dailySample.length === 3 &&
    dailyMutA &&
    dailyMutB &&
    dailyMutA.id === dailyMutB.id &&
    indexHtml.includes('id="btn-daily-board"') &&
    indexHtml.includes('id="daily-board-modal"') &&
    mainJsSrc.includes('launchDailySpire') &&
    rendererSrc.includes('dailyMutator'),
  'Daily Seeded Challenges & Daily Spire parity (6 rotating mutators, 3 date-seeded contracts, Daily Board modal & Spire HUD)'
);

// 17. Living 6x6 World Events Parity Gate (6 Rift Anomalies, Caravan, Ley-Line Surge, Milestones, Modal, HUD & Gamepad)
const gamepadUiSrc = fs.readFileSync(path.join(srcRoot, 'engine/gamepad_ui.js'), 'utf8');
const riftElements = new Set((WorldEvents && WorldEvents.RIFT_ANOMALIES || []).map((r) => r.element));
const riftEnemiesValid = Boolean(WorldEvents) && WorldEvents.RIFT_ANOMALIES.every((r) =>
  Schemas.ENEMIES[r.bossId] &&
  Schemas.ENEMIES[r.escortId] &&
  Array.isArray(r.wave1) &&
  r.wave1.length >= 2 &&
  r.wave1.every((id) => Boolean(Schemas.ENEMIES[id]))
);
assertCheck(
  Boolean(WorldEvents) &&
    Array.isArray(WorldEvents.RIFT_ANOMALIES) &&
    WorldEvents.RIFT_ANOMALIES.length === 6 &&
    riftElements.size === 6 &&
    riftEnemiesValid &&
    Array.isArray(WorldEvents.CARAVAN_CATALOG) &&
    WorldEvents.CARAVAN_CATALOG.length >= 8 &&
    Array.isArray(WorldEvents.CHRONICLE_MILESTONES) &&
    WorldEvents.CHRONICLE_MILESTONES.length === 3 &&
    indexHtml.includes('id="world-events-ticker"') &&
    indexHtml.includes('id="world-events-modal"') &&
    mainJsSrc.includes('launchRiftCombat') &&
    mainJsSrc.includes('launchCaravanDefenseCombat') &&
    mainJsSrc.includes('openWorldEventsModal') &&
    rendererSrc.includes('getWorldEventHudSnapshot') &&
    gamepadUiSrc.includes('world-events-modal'),
  'Living 6x6 World Events parity (6 Elemental Rifts, Wandering Caravan, Ley-Line Surges, 3/6/12 Milestones, Almanac modal, HUD & Gamepad)'
);

// 18. Jumi Gem-Core Workshop Parity Gate (6 Base + 4 Mythic Cores, 6 Resonance Sets, 4/8/12 Milestones, Modal, HUD & Gamepad)
const jumiBaseElements = new Set((JumiWorkshop && JumiWorkshop.BASE_GEM_IDS || []).map((id) => JumiWorkshop.GEM_CATALOG[id] && JumiWorkshop.GEM_CATALOG[id].element));
assertCheck(
  Boolean(JumiWorkshop) &&
    Array.isArray(JumiWorkshop.BASE_GEM_IDS) &&
    JumiWorkshop.BASE_GEM_IDS.length === 6 &&
    jumiBaseElements.size === 6 &&
    Array.isArray(JumiWorkshop.MYTHIC_GEM_IDS) &&
    JumiWorkshop.MYTHIC_GEM_IDS.length === 4 &&
    Object.keys(JumiWorkshop.GEM_CATALOG || {}).length === 10 &&
    Array.isArray(JumiWorkshop.FUSION_RECIPES) &&
    JumiWorkshop.FUSION_RECIPES.length === 4 &&
    Array.isArray(JumiWorkshop.RESONANCE_SETS) &&
    JumiWorkshop.RESONANCE_SETS.length === 6 &&
    Array.isArray(JumiWorkshop.LAPIDARY_MILESTONES) &&
    JumiWorkshop.LAPIDARY_MILESTONES.length === 3 &&
    indexHtml.includes('id="btn-jumi-workshop"') &&
    indexHtml.includes('id="jumi-workshop-modal"') &&
    mainJsSrc.includes('openJumiWorkshopModal') &&
    mainJsSrc.includes('renderJumiWorkshopModal') &&
    rendererSrc.includes('getJumiHudSnapshot') &&
    gamepadUiSrc.includes('jumi-workshop-modal'),
  'Jumi Gem-Core Workshop parity (6 Base + 4 Mythic Cores, 6 Resonance Sets, 4/8/12 Milestones, Modal, HUD & Gamepad)'
);

// 19. Storybook Hearth Kitchen & Feast Parity Gate (10 Recipes across all 10 Orchard Varieties, 3/6/10 Star Chef Milestones, Modal, HUD & Gamepad)
const kitchenProduceIds = new Set((HearthKitchen && HearthKitchen.RECIPE_CATALOG || []).map((r) => r.produceId));
const kitchenProducesValid = Boolean(HearthKitchen && HomeWorkshops) && HearthKitchen.RECIPE_CATALOG.every((r) => Boolean(HomeWorkshops.PRODUCE_CATALOG[r.produceId]));
assertCheck(
  Boolean(HearthKitchen) &&
    Array.isArray(HearthKitchen.RECIPE_CATALOG) &&
    HearthKitchen.RECIPE_CATALOG.length === 10 &&
    kitchenProduceIds.size === 10 &&
    kitchenProducesValid &&
    Array.isArray(HearthKitchen.STAR_CHEF_MILESTONES) &&
    HearthKitchen.STAR_CHEF_MILESTONES.length === 3 &&
    indexHtml.includes('id="btn-hearth-kitchen"') &&
    indexHtml.includes('id="btn-orchard-kitchen"') &&
    indexHtml.includes('id="hearth-kitchen-modal"') &&
    mainJsSrc.includes('openHearthKitchenModal') &&
    mainJsSrc.includes('renderHearthKitchenModal') &&
    rendererSrc.includes('getFeastHudSnapshot') &&
    gamepadUiSrc.includes('hearth-kitchen-modal'),
  'Storybook Hearth Kitchen parity (10 Orchard Recipes, Experimental Pot, Bento, 3/6/10 Star Chef Milestones, Modal, HUD & Gamepad)'
);

// 20. Branching Mana Tree Labyrinth Parity Gate (7-Tier SVG Map, 8 Boons, 6 Curses, 6 Mastery Nodes, Modal, HUD & Gamepad)
const sampleLabGraph = ManaLabyrinth && ManaLabyrinth.generateLabyrinthGraph(42);
const labHasT4Mini = Array.isArray(sampleLabGraph) && sampleLabGraph.some((n) => n.tier === 4 && n.kind === 'miniboss');
const labHasT7Boss = Array.isArray(sampleLabGraph) && sampleLabGraph.some((n) => n.tier === 7 && n.kind === 'boss');
assertCheck(
  Boolean(ManaLabyrinth) &&
    Array.isArray(ManaLabyrinth.ASTRAL_BOONS) &&
    ManaLabyrinth.ASTRAL_BOONS.length === 8 &&
    Array.isArray(ManaLabyrinth.CURSED_RELICS) &&
    ManaLabyrinth.CURSED_RELICS.length === 6 &&
    Array.isArray(ManaLabyrinth.ASTRAL_MASTERY_NODES) &&
    ManaLabyrinth.ASTRAL_MASTERY_NODES.length === 6 &&
    labHasT4Mini &&
    labHasT7Boss &&
    indexHtml.includes('id="btn-mana-labyrinth"') &&
    indexHtml.includes('id="mana-labyrinth-modal"') &&
    mainJsSrc.includes('openManaLabyrinthModal') &&
    mainJsSrc.includes('launchLabyrinthCombat') &&
    rendererSrc.includes('getLabyrinthHudSnapshot') &&
    gamepadUiSrc.includes('mana-labyrinth-modal'),
  'Branching Mana Tree Labyrinth parity (7-Tier SVG Map, 8 Boons, 6 Curses, 6 Mastery Nodes, Modal, HUD & Gamepad)'
);

// 21. Weapon Awakening Art Trees Parity Gate (6 Weapons x 2 Paths x 3 Tiers = 36 Nodes, Grand Arms 6/12/24, Modal, HUD & Gamepad)
const awNodeCount = WeaponAwakening
  ? WeaponAwakening.WEAPON_IDS.reduce((acc, cid) => {
      const tree = WeaponAwakening.AWAKENING_TREES[cid];
      return acc + Object.values(tree.paths).reduce((pAcc, p) => pAcc + p.nodes.length, 0);
    }, 0)
  : 0;
const awPathsPerWeaponOk = Boolean(WeaponAwakening) && WeaponAwakening.WEAPON_IDS.every((cid) => {
  const ps = Object.values(WeaponAwakening.AWAKENING_TREES[cid].paths);
  return ps.length === 2 && ps.every((p) => p.nodes.length === 3 && Boolean(p.nodes[2].finisher));
});
assertCheck(
  Boolean(WeaponAwakening) &&
    WeaponAwakening.WEAPON_IDS.length === 6 &&
    awNodeCount === 36 &&
    awPathsPerWeaponOk &&
    Array.isArray(WeaponAwakening.GRAND_ARMS_MILESTONES) &&
    WeaponAwakening.GRAND_ARMS_MILESTONES.length === 3 &&
    indexHtml.includes('id="btn-weapon-awakening"') &&
    indexHtml.includes('id="weapon-awakening-modal"') &&
    mainJsSrc.includes('openWeaponAwakeningModal') &&
    mainJsSrc.includes('renderWeaponAwakeningModal') &&
    rendererSrc.includes('getAwakeningHudSnapshot') &&
    gamepadUiSrc.includes('weapon-awakening-modal'),
  'Weapon Awakening Art Trees parity (6 Weapons x 2 Paths x 3 Tiers = 36 Nodes, Evolved Finishers, Grand Arms 6/12/24, Modal, HUD & Gamepad)'
);

// 22. 8-Spirit Resonance Sanctuary Parity Gate (8 Spirits Lv.1-5, 4 Chime Notes, Harmonic Loom, 12/24/40 Milestones, Modal, HUD & Gamepad)
const sanctAll8Valid = Boolean(SpiritSanctuary) &&
  SpiritSanctuary.SPIRIT_IDS.length === 8 &&
  SpiritSanctuary.SPIRIT_IDS.every((sid) => {
    const def = SpiritSanctuary.SPIRIT_SANCTUARY_CATALOG[sid];
    return Boolean(def && Array.isArray(def.motif) && def.motif.length >= 3 && def.patronAura);
  });
assertCheck(
  sanctAll8Valid &&
    Array.isArray(SpiritSanctuary.CHIME_NOTES) &&
    SpiritSanctuary.CHIME_NOTES.length === 4 &&
    Array.isArray(SpiritSanctuary.GRAND_HARMONY_MILESTONES) &&
    SpiritSanctuary.GRAND_HARMONY_MILESTONES.length === 3 &&
    indexHtml.includes('id="btn-spirit-sanctuary"') &&
    indexHtml.includes('id="spirit-sanctuary-modal"') &&
    mainJsSrc.includes('openSpiritSanctuaryModal') &&
    mainJsSrc.includes('handleSanctuaryNoteInput') &&
    rendererSrc.includes('getPatronHudSnapshot') &&
    gamepadUiSrc.includes('spirit-sanctuary-modal'),
  '8-Spirit Resonance Sanctuary parity (8 Spirits Lv.1-5, 4-Note Harmony Game, Harmonic Loom, 12/24/40 Milestones, Modal, HUD & Gamepad)'
);

// 23. Grand Chronicle Unified Almanac v5 & GitHub Pages Parity Gate (25 Pillars, 5x5 Radar Chart, 5 Crowns, Illustrated v5 SVG Diploma, Spotlight, Deep Jumps & pages.yml)
const pagesWorkflowExists = fs.existsSync(path.join(repoRoot, '.github/workflows/pages.yml'));
const gaRadarFlatIds = Boolean(GrandAlmanac && Array.isArray(GrandAlmanac.RADAR_AXES))
  ? GrandAlmanac.RADAR_AXES.flatMap((ax) => ax.pillarIds || [])
  : [];
const gaRadarUnique = new Set(gaRadarFlatIds);
const gaPillarIdSet = new Set((GrandAlmanac && GrandAlmanac.PILLAR_DEFS ? GrandAlmanac.PILLAR_DEFS : []).map((p) => p.id));
const gaRadarCoversAll25 = gaRadarFlatIds.length === 25 && gaRadarUnique.size === 25 && gaRadarFlatIds.every((id) => gaPillarIdSet.has(id));
assertCheck(
  Boolean(GrandAlmanac) &&
    Array.isArray(GrandAlmanac.PILLAR_DEFS) &&
    GrandAlmanac.PILLAR_DEFS.length === 25 &&
    Array.isArray(GrandAlmanac.RADAR_AXES) &&
    GrandAlmanac.RADAR_AXES.length === 5 &&
    gaRadarCoversAll25 &&
    Array.isArray(GrandAlmanac.ALMANAC_CATEGORIES) &&
    GrandAlmanac.ALMANAC_CATEGORIES.length === 5 &&
    Array.isArray(GrandAlmanac.GRAND_CROWN_TIERS) &&
    GrandAlmanac.GRAND_CROWN_TIERS.length === 5 &&
    typeof GrandAlmanac.computeRadarAxes === 'function' &&
    typeof GrandAlmanac.buildMasteryRadarSvg === 'function' &&
    typeof GrandAlmanac.buildDiplomaSvg === 'function' &&
    typeof GrandAlmanac.formatDiplomaText === 'function' &&
    indexHtml.includes('id="btn-grand-almanac"') &&
    indexHtml.includes('id="btn-home-almanac"') &&
    indexHtml.includes('id="grand-almanac-modal"') &&
    indexHtml.includes('36 Collectible Lands') &&
    mainJsSrc.includes('openGrandAlmanacModal') &&
    mainJsSrc.includes('jumpToAlmanacPillar') &&
    mainJsSrc.includes("target === 'concert_hall'") &&
    mainJsSrc.includes("target === 'star_forge'") &&
    mainJsSrc.includes("target === 'hall_of_fame'") &&
    mainJsSrc.includes("target === 'fishing_pier'") &&
    mainJsSrc.includes("target === 'seasonal_festivals'") &&
    mainJsSrc.includes("target === 'combo_trials'") &&
    mainJsSrc.includes('galm-spotlight-jump') &&
    mainJsSrc.includes('btn-galm-copy-diploma') &&
    gamepadUiSrc.includes('grand-almanac-modal') &&
    pagesWorkflowExists,
  'Grand Chronicle Unified Almanac v5 & GitHub Pages parity (25 Pillars, 5×5 SVG Radar, 5 Crowns, v5 Diploma, Spotlight, Deep Jumps & pages.yml)'
);

// 24. Guild Hall Elemental Boss Contracts Parity Gate (8 Contracts, Valid Bosses & Backgrounds, 6 Affixes, 5 Ranks, 6 Quartermaster Items, UI, HUD & Gamepad)
const guildContractsValid = Boolean(GuildContracts) &&
  Array.isArray(GuildContracts.GUILD_CONTRACTS) &&
  GuildContracts.GUILD_CONTRACTS.length === 8 &&
  GuildContracts.GUILD_CONTRACTS.every(
    (c) =>
      Array.isArray(c.bossIds) &&
      c.bossIds.length >= 1 &&
      c.bossIds.every((bId) => Boolean(Schemas.ENEMIES[bId] && Schemas.ENEMIES[bId].isBoss)) &&
      Boolean(c.bgImage) &&
      fs.existsSync(path.join(fadielRoot, c.bgImage))
  );
assertCheck(
  guildContractsValid &&
    Array.isArray(GuildContracts.RISK_AFFIXES) &&
    GuildContracts.RISK_AFFIXES.length === 6 &&
    Array.isArray(GuildContracts.HUNTER_RANKS) &&
    GuildContracts.HUNTER_RANKS.length === 5 &&
    Array.isArray(GuildContracts.QUARTERMASTER_STOCK) &&
    GuildContracts.QUARTERMASTER_STOCK.length === 6 &&
    indexHtml.includes('id="btn-guild-hall"') &&
    indexHtml.includes('id="guild-hall-modal"') &&
    mainJsSrc.includes('openGuildHallModal') &&
    mainJsSrc.includes('launchGuildContractCombat') &&
    rendererSrc.includes('getGuildHuntHudSnapshot') &&
    gamepadUiSrc.includes('guild-hall-modal'),
  'Guild Hall Elemental Boss Contracts parity (8 Contracts, valid Bosses & Backgrounds, 6 Affixes, 5 Hunter Ranks, 6 Quartermaster Items, UI, HUD & Gamepad)'
);

// 25. Monster Corral Evolution & Pet Colosseum Parity Gate (12 Species x 3 Stages, 6 Elements x 2, 4 Cups, 5 Shop Items, UI, HUD & Gamepad)
const petColSpeciesValid = Boolean(PetColosseum) &&
  Array.isArray(PetColosseum.SPECIES_CATALOG) &&
  PetColosseum.SPECIES_CATALOG.length === 12 &&
  PetColosseum.ELEMENTS.every((el) => PetColosseum.SPECIES_CATALOG.filter((s) => s.element === el).length === 2) &&
  PetColosseum.SPECIES_CATALOG.every(
    (s) => Array.isArray(s.stages) && s.stages.length === 3 && Boolean(Schemas.PET_SPECIES && Schemas.PET_SPECIES[s.id])
  );
const petColCupsValid = Boolean(PetColosseum) &&
  Array.isArray(PetColosseum.COLOSSEUM_CUPS) &&
  PetColosseum.COLOSSEUM_CUPS.length === 4 &&
  PetColosseum.COLOSSEUM_CUPS.every(
    (c) => Array.isArray(c.opponents) && c.opponents.length === 3 && c.opponents.every((o) => Boolean(PetColosseum.SPECIES_BY_ID[o.speciesId]))
  );
assertCheck(
  petColSpeciesValid &&
    petColCupsValid &&
    Array.isArray(PetColosseum.BREEDER_MILESTONES) &&
    PetColosseum.BREEDER_MILESTONES.length === 3 &&
    Array.isArray(PetColosseum.PRIZE_SHOP_STOCK) &&
    PetColosseum.PRIZE_SHOP_STOCK.length === 5 &&
    indexHtml.includes('id="btn-pet-colosseum"') &&
    indexHtml.includes('id="pet-colosseum-modal"') &&
    mainJsSrc.includes('openPetColosseumModal') &&
    mainJsSrc.includes('renderPetColosseumModal') &&
    rendererSrc.includes('getPetColosseumHudSnapshot') &&
    gamepadUiSrc.includes('pet-colosseum-modal'),
  'Monster Corral Evolution & Pet Colosseum parity (12 Species x 3 Stages, 4 Cups, 3 Breeder Milestones, 5 Prize Shop Items, UI, HUD & Gamepad)'
);

// 26. Home Estate & Enchanted Furniture Diorama Parity Gate (6 Slots, 4 Styles x 3 = 12 Furnishings, SVG Floorplan, Trophy Wall Sync, Milestones, UI, HUD & Gamepad)
const estateCatalogValid = Boolean(HomeEstate) &&
  Array.isArray(HomeEstate.ROOM_SLOTS) &&
  HomeEstate.ROOM_SLOTS.length === 6 &&
  Object.keys(HomeEstate.ROOM_STYLES || {}).length === 4 &&
  Array.isArray(HomeEstate.FURNITURE_CATALOG) &&
  HomeEstate.FURNITURE_CATALOG.length === 12 &&
  Object.keys(HomeEstate.ROOM_STYLES).every(
    (sid) => HomeEstate.FURNITURE_CATALOG.filter((f) => f.styleId === sid).length === 3
  );
assertCheck(
  estateCatalogValid &&
    Array.isArray(HomeEstate.DECORATOR_MILESTONES) &&
    HomeEstate.DECORATOR_MILESTONES.length === 3 &&
    typeof HomeEstate.buildEstateFloorplanSvg === 'function' &&
    indexHtml.includes('id="btn-home-estate"') &&
    indexHtml.includes('id="home-estate-modal"') &&
    mainJsSrc.includes('openHomeEstateModal') &&
    mainJsSrc.includes('renderHomeEstateModal') &&
    rendererSrc.includes('getEstateHudSnapshot') &&
    gamepadUiSrc.includes('home-estate-modal'),
  'Home Estate & Enchanted Furniture Diorama parity (6 Slots, 4 Styles x 3 = 12 Furnishings, SVG Floorplan, Trophy Wall, Milestones, UI, HUD & Gamepad)'
);

// 27. Mystic Arcana Card Grimoire & Tarot Foundry Parity Gate (12 Minor + 6 Fusable Major = 18 Cards, Rank I-III, 4 Milestones, Procs, UI, HUD & Gamepad)
const arcanaValid = Boolean(ArcanaGrimoire) &&
  Array.isArray(ArcanaGrimoire.CLASSIC_ARCANA) &&
  ArcanaGrimoire.CLASSIC_ARCANA.length === 12 &&
  ArcanaGrimoire.CLASSIC_ARCANA.every((c) => Boolean(Schemas.MYSTIC_CARDS && Schemas.MYSTIC_CARDS[c.id])) &&
  Array.isArray(ArcanaGrimoire.MAJOR_ARCANA) &&
  ArcanaGrimoire.MAJOR_ARCANA.length === 6 &&
  ArcanaGrimoire.MAJOR_ARCANA.every(
    (c) => Array.isArray(c.requires) && c.requires.length === 2 && c.requires.every((r) => Boolean(ArcanaGrimoire.ARCANA_BY_ID[r])) && Boolean(c.procId)
  );
assertCheck(
  arcanaValid &&
    Array.isArray(ArcanaGrimoire.ALBUM_MILESTONES) &&
    ArcanaGrimoire.ALBUM_MILESTONES.length === 4 &&
    indexHtml.includes('id="btn-arcana-grimoire"') &&
    indexHtml.includes('id="arcana-grimoire-modal"') &&
    mainJsSrc.includes('openArcanaGrimoireModal') &&
    mainJsSrc.includes('renderArcanaGrimoireModal') &&
    rendererSrc.includes('getArcanaHudSnapshot') &&
    gamepadUiSrc.includes('arcana-grimoire-modal'),
  'Mystic Arcana Card Grimoire & Tarot Foundry parity (12 Minor + 6 Major = 18 Cards, Rank I-III, 4 Milestones, Procs, UI, HUD & Gamepad)'
);

// 28. SS Buccaneer Skyship & Airship Expeditions Parity Gate (3 Vessels, 3 Upgrades, 6 Routes x 2 Encounters, 4 Admiral Ranks, SVG Star-Chart, UI, HUD & Gamepad)
const skyshipValid = Boolean(SkyshipFleet) &&
  Array.isArray(SkyshipFleet.VESSELS) &&
  SkyshipFleet.VESSELS.length === 3 &&
  Array.isArray(SkyshipFleet.SHIP_UPGRADES) &&
  SkyshipFleet.SHIP_UPGRADES.length === 3 &&
  Array.isArray(SkyshipFleet.HORIZON_ROUTES) &&
  SkyshipFleet.HORIZON_ROUTES.length === 6 &&
  SkyshipFleet.HORIZON_ROUTES.every((r) => Array.isArray(r.encounters) && r.encounters.length === 2);
assertCheck(
  skyshipValid &&
    Array.isArray(SkyshipFleet.ADMIRAL_RANKS) &&
    SkyshipFleet.ADMIRAL_RANKS.length === 4 &&
    typeof SkyshipFleet.buildStarChartSvg === 'function' &&
    indexHtml.includes('id="btn-skyship-fleet"') &&
    indexHtml.includes('id="skyship-fleet-modal"') &&
    mainJsSrc.includes('openSkyshipFleetModal') &&
    mainJsSrc.includes('renderSkyshipFleetModal') &&
    rendererSrc.includes('getSkyshipHudSnapshot') &&
    gamepadUiSrc.includes('skyship-fleet-modal'),
  'SS Buccaneer Skyship & Airship Expeditions parity (3 Vessels, 3 Upgrades, 6 Routes, 4 Admiral Ranks, SVG Star-Chart, UI, HUD & Gamepad)'
);

// 29. Alchemical Combat Potion Belt & Mythic Relic Awakening Parity Gate (6 Elixirs, 6 Relics Lv.1-3, 3 Milestones, Combat [5], UI, HUD & Gamepad)
const alchemyValid = Boolean(AlchemySatchel) &&
  Array.isArray(AlchemySatchel.ELIXIR_CATALOG) &&
  AlchemySatchel.ELIXIR_CATALOG.length === 6 &&
  Object.keys(AlchemySatchel.RELIC_AWAKENING_DEFS || {}).length === 6 &&
  Object.keys(AlchemySatchel.RELIC_AWAKENING_DEFS).every((rid) => Boolean(Schemas.RELICS && Schemas.RELICS[rid]));
assertCheck(
  alchemyValid &&
    Array.isArray(AlchemySatchel.ALCHEMIST_MILESTONES) &&
    AlchemySatchel.ALCHEMIST_MILESTONES.length === 3 &&
    indexHtml.includes('id="btn-alchemy-satchel"') &&
    indexHtml.includes('id="alchemy-satchel-modal"') &&
    mainJsSrc.includes('openAlchemySatchelModal') &&
    mainJsSrc.includes('useEquippedElixir') &&
    rendererSrc.includes('getAlchemyHudSnapshot') &&
    gamepadUiSrc.includes('alchemy-satchel-modal'),
  'Alchemical Combat Potion Belt & Mythic Relic Awakening parity (6 Elixirs, 6 Relics Lv.1-3, 3 Milestones, Combat [5], UI, HUD & Gamepad)'
);

// 30. Living Home Village & Cactus Storybook Theater Parity Gate (12 Townfolk, 3 Daily Visitors, 3 Harmony Milestones, 100 Poems & 35 Crossroads Archive, UI, HUD & Gamepad)
const vilArchiveSample = VillageTheater && VillageTheater.buildTheaterArchive({ completedQuests: [], placedArtifacts: {} }, Schemas, sandbox.LOM.FairytaleChronicles);
assertCheck(
  Boolean(VillageTheater) &&
    Array.isArray(VillageTheater.TOWNFOLK_CAST) &&
    VillageTheater.TOWNFOLK_CAST.length === 12 &&
    VillageTheater.getDailyVisitors(0).length === 3 &&
    Array.isArray(VillageTheater.HARMONY_MILESTONES) &&
    VillageTheater.HARMONY_MILESTONES.length === 3 &&
    Array.isArray(VillageTheater.THEATER_MOODS) &&
    VillageTheater.THEATER_MOODS.length === 5 &&
    vilArchiveSample &&
    vilArchiveSample.poems.length === 100 &&
    vilArchiveSample.crossroads.length === 35 &&
    indexHtml.includes('id="btn-village-theater"') &&
    indexHtml.includes('id="village-theater-modal"') &&
    mainJsSrc.includes('openVillageTheaterModal') &&
    mainJsSrc.includes('renderVillageTheaterModal') &&
    rendererSrc.includes('getVillageHudSnapshot') &&
    gamepadUiSrc.includes('village-theater-modal'),
  'Living Home Village & Cactus Storybook Theater parity (12 Townfolk, 3 Daily Visitors, 100 Poems & 35 Crossroads Theater, UI, HUD & Gamepad)'
);

// 31. Fa'Diel Grand Concert Hall & Custom Melody Sequencer Parity Gate (6 Instruments, 8-Step Sequencer, 3 Presets, 5 Pieces, 3 Milestones, UI, HUD & Gamepad)
assertCheck(
  Boolean(ConcertHall) &&
    Array.isArray(ConcertHall.INSTRUMENTS) &&
    ConcertHall.INSTRUMENTS.length === 6 &&
    Array.isArray(ConcertHall.SCALE_NOTES) &&
    ConcertHall.SCALE_NOTES.length === 5 &&
    Array.isArray(ConcertHall.PRESET_MOTIFS) &&
    ConcertHall.PRESET_MOTIFS.length === 3 &&
    Array.isArray(ConcertHall.CONCERT_PIECES) &&
    ConcertHall.CONCERT_PIECES.length === 5 &&
    Array.isArray(ConcertHall.MAESTRO_MILESTONES) &&
    ConcertHall.MAESTRO_MILESTONES.length === 3 &&
    indexHtml.includes('id="btn-concert-hall"') &&
    indexHtml.includes('id="concert-hall-modal"') &&
    mainJsSrc.includes('openConcertHallModal') &&
    mainJsSrc.includes('renderConcertHallModal') &&
    rendererSrc.includes('getConcertHudSnapshot') &&
    gamepadUiSrc.includes('concert-hall-modal'),
  'Fa\'Diel Grand Concert Hall & Custom Melody Sequencer parity (6 Instruments, 8-Step Sequencer, 5 Pieces, 3 Milestones, UI, HUD & Gamepad)'
);

// 32. Celestial Star-Forge & 6 Legendary Named Weapons Parity Gate (6 Weapons x 6 Classes, Valid Materials, ★1-★3 Infusion, 3 Milestones, UI, HUD & Gamepad)
const sfClasses = ['sword', 'spear', 'hammer', 'bow', 'gloves', 'staff'];
const starForgeValid = Boolean(StarForge) &&
  Array.isArray(StarForge.LEGENDARY_WEAPONS) &&
  StarForge.LEGENDARY_WEAPONS.length === 6 &&
  sfClasses.every((cls) => Boolean(StarForge.WEAPON_BY_CLASS[cls])) &&
  StarForge.LEGENDARY_WEAPONS.every((w) => Boolean(Schemas.MATERIALS && Schemas.MATERIALS[w.costMaterial]) && Boolean(w.passiveId));
assertCheck(
  starForgeValid &&
    Array.isArray(StarForge.STAR_FORGE_MILESTONES) &&
    StarForge.STAR_FORGE_MILESTONES.length === 3 &&
    indexHtml.includes('id="btn-star-forge"') &&
    indexHtml.includes('id="star-forge-modal"') &&
    mainJsSrc.includes('openStarForgeModal') &&
    mainJsSrc.includes('renderStarForgeModal') &&
    rendererSrc.includes('getStarForgeHudSnapshot') &&
    gamepadUiSrc.includes('star-forge-modal'),
  'Celestial Star-Forge & 6 Legendary Named Weapons parity (6 Weapons x 6 Classes, ★1-★3 Infusion, Passives, Milestones, UI, HUD & Gamepad)'
);

// 33. Combat Hall of Fame & Custom Boss Arena Sandbox Parity Gate (8 Mastery Titles, 6 Valid Stages, 6 Weathers, Sandbox Practice Mods, UI, HUD & Gamepad)
const hofStagesValid = Boolean(HallOfFame) &&
  Array.isArray(HallOfFame.SANDBOX_STAGES) &&
  HallOfFame.SANDBOX_STAGES.length === 6 &&
  HallOfFame.SANDBOX_STAGES.every((st) => Boolean(st.bgImage) && fs.existsSync(path.join(fadielRoot, st.bgImage)));
assertCheck(
  hofStagesValid &&
    Array.isArray(HallOfFame.SANDBOX_WEATHERS) &&
    HallOfFame.SANDBOX_WEATHERS.length === 6 &&
    Array.isArray(HallOfFame.MASTERY_TITLES) &&
    HallOfFame.MASTERY_TITLES.length === 8 &&
    indexHtml.includes('id="btn-hall-of-fame"') &&
    indexHtml.includes('id="hall-of-fame-modal"') &&
    mainJsSrc.includes('openHallOfFameModal') &&
    mainJsSrc.includes('launchSandboxCombat') &&
    rendererSrc.includes('getHallOfFameHudSnapshot') &&
    gamepadUiSrc.includes('hall-of-fame-modal'),
  'Combat Hall of Fame & Custom Boss Arena Sandbox parity (8 Mastery Titles, 6 Valid Stages, 6 Weathers, Sandbox Mods, UI, HUD & Gamepad)'
);

// 34. Home Hub Master Wing Bar & Quick-Launch Parity Gate (5 Wings, 4 Pinned Core + 35 Wing Buttons = 100% Bidirectional DOM Coverage, Actionable ★ Badges & Gamepad Sync)
const coreBlockMatch = indexHtml.match(/<div id="home-core-actions"[\s\S]*?<\/div>/);
const hearthBlockMatch = indexHtml.match(/<div id="home-hearth-actions"[\s\S]*?<\/div>/);
const extractBtnIds = (html) => Array.from((html || '').matchAll(/<button\s+id="([^"]+)"/g)).map((m) => m[1]);
const domCoreIds = extractBtnIds(coreBlockMatch ? coreBlockMatch[0] : '');
const domHearthIds = extractBtnIds(hearthBlockMatch ? hearthBlockMatch[0] : '');
const domAllHearthIds = domCoreIds.concat(domHearthIds);
const missingInWings = HomeWings ? domAllHearthIds.filter((id) => !HomeWings.BUTTON_TO_WING[id]) : ['HomeWings missing'];
const extraInWings = HomeWings ? HomeWings.ALL_HEARTH_BUTTON_IDS.filter((id) => !domAllHearthIds.includes(id)) : [];
assertCheck(
  Boolean(HomeWings) &&
    Array.isArray(HomeWings.WINGS) &&
    HomeWings.WINGS.length === 5 &&
    domCoreIds.length === 4 &&
    domHearthIds.length === HomeWings.WING_BUTTONS.length &&
    missingInWings.length === 0 &&
    extraInWings.length === 0 &&
    indexHtml.includes('id="home-core-actions"') &&
    indexHtml.includes('id="home-wing-bar"') &&
    indexHtml.includes('id="home-hearth-actions"') &&
    mainJsSrc.includes('renderHomeWingBar') &&
    mainJsSrc.includes('selectHomeWing'),
  `Home Hub Master Wing Bar & Quick-Launch parity (5 Wings, 4 Core + ${domHearthIds.length} Wing Buttons = ${domAllHearthIds.length}/${domAllHearthIds.length} 100% DOM Coverage, Live ★ Badges & Gamepad Sync)`,
  missingInWings.length ? `unmapped DOM buttons: ${missingInWings.join(', ')}` : (extraInWings.length ? `missing in DOM: ${extraInWings.join(', ')}` : '')
);

// 35. Fa'Diel Fishing Pier & River Catch Almanac Parity Gate (4 Spots, 4 Baits, 12 Species incl. 2 Legendaries, 3 Milestones, UI, HUD & Gamepad)
const fishingValid = Boolean(FishingPier) &&
  Array.isArray(FishingPier.FISHING_SPOTS) &&
  FishingPier.FISHING_SPOTS.length === 4 &&
  Array.isArray(FishingPier.BAITS) &&
  FishingPier.BAITS.length === 4 &&
  Array.isArray(FishingPier.FISH_CATALOG) &&
  FishingPier.FISH_CATALOG.length === 12 &&
  FishingPier.FISH_CATALOG.filter((f) => f.isLegendary).length === 2 &&
  FishingPier.FISH_CATALOG.every((f) => Boolean(FishingPier.SPOT_BY_ID[f.spotId]) && f.crownCm <= f.maxCm && f.minCm < f.crownCm) &&
  Array.isArray(FishingPier.ANGLER_MILESTONES) &&
  FishingPier.ANGLER_MILESTONES.length === 3;
assertCheck(
  fishingValid &&
    indexHtml.includes('id="btn-fishing-pier"') &&
    indexHtml.includes('id="fishing-pier-modal"') &&
    mainJsSrc.includes('openFishingPierModal') &&
    mainJsSrc.includes('renderFishingPierModal') &&
    rendererSrc.includes('getFishingHudSnapshot') &&
    gamepadUiSrc.includes('fishing-pier-modal'),
  'Fa\'Diel Fishing Pier & River Catch Almanac parity (4 Spots, 4 Baits, 12 Fish incl. 2 Legendaries, 3 Milestones, UI, HUD & Gamepad)'
);

// 36. Master Build Loadout Profiles & Build Workbench Parity Gate (4 Slots, 6 Icons, 3 Auto-Archetypes, 12-System Snapshot/Restore, UI, HUD & Gamepad)
assertCheck(
  Boolean(BuildLoadouts) &&
    Array.isArray(BuildLoadouts.SLOT_IDS) &&
    BuildLoadouts.SLOT_IDS.length === 4 &&
    Array.isArray(BuildLoadouts.PROFILE_ICONS) &&
    BuildLoadouts.PROFILE_ICONS.length === 6 &&
    Array.isArray(BuildLoadouts.AUTO_ARCHETYPES) &&
    BuildLoadouts.AUTO_ARCHETYPES.length === 3 &&
    indexHtml.includes('id="btn-build-workbench"') &&
    indexHtml.includes('id="build-workbench-modal"') &&
    mainJsSrc.includes('openBuildWorkbenchModal') &&
    mainJsSrc.includes('renderBuildWorkbenchModal') &&
    rendererSrc.includes('getBuildLoadoutHudSnapshot') &&
    gamepadUiSrc.includes('build-workbench-modal'),
  'Master Build Loadout Profiles & Build Workbench parity (4 Slots, 3 Auto-Build Archetypes, Stat Diff, UI, HUD & Gamepad)'
);

// 37. Overworld Resonance Oracle & 6x6 Star-Chart Advisor Parity Gate (Non-Mutating Placement Ranking, Expedition Radar, Beacon & UI)
assertCheck(
  Boolean(OverworldOracle) &&
    typeof OverworldOracle.recommendPlacements === 'function' &&
    typeof OverworldOracle.recommendExpeditions === 'function' &&
    typeof OverworldOracle.summarizeOracle === 'function' &&
    indexHtml.includes('id="overworld-oracle"') &&
    indexHtml.includes('.oracle-beacon') &&
    mainJsSrc.includes('renderOverworldOracle') &&
    mainJsSrc.includes('highlightOracleMove') &&
    mainJsSrc.includes('executeOraclePlacement'),
  'Overworld Resonance Oracle & 6x6 Star-Chart Advisor parity (Top-3 Placement Ranking, Expedition Radar, Pulsing Beacon & UI)'
);

// 38. 2.5D Combat Visual Juice & Victory Telemetry Breakdown Parity Gate (7 Element Ribbon Palettes, 6 Style Tiers, Boss Phase Cut-In, Victory Card & reducedFlash)
assertCheck(
  Boolean(CombatTelemetry) &&
    Object.keys(CombatTelemetry.ELEMENT_RIBBON_PALETTES || {}).length === 7 &&
    Array.isArray(CombatTelemetry.STYLE_TIERS) &&
    CombatTelemetry.STYLE_TIERS.length === 6 &&
    typeof CombatTelemetry.createSlashRibbonSpec === 'function' &&
    typeof CombatTelemetry.buildVictoryTelemetry === 'function' &&
    typeof CombatTelemetry.formatVictoryTelemetryHtml === 'function' &&
    rendererSrc.includes('_drawSlashRibbons') &&
    rendererSrc.includes('bossPhaseCutIn') &&
    rendererSrc.includes('getStyleRankSnapshot') &&
    mainJsSrc.includes('formatVictoryTelemetryHtml'),
  '2.5D Combat Visual Juice & Victory Telemetry parity (Element Slash Ribbons, Boss Phase Cut-In, Style Medallion Ring, Victory Card & reducedFlash)'
);

// 39. Fa'Diel Seasonal Festivals & Mana Calendar Almanac Parity Gate (4 Seasons, 12 Stalls, 3 Milestones, Lantern Shift, UI, HUD & Gamepad)
const festValid = Boolean(SeasonalFestivals) &&
  Array.isArray(SeasonalFestivals.SEASONS) &&
  SeasonalFestivals.SEASONS.length === 4 &&
  SeasonalFestivals.SEASONS.every((s) => Array.isArray(s.stalls) && s.stalls.length === 3 && Boolean(s.blessing)) &&
  Array.isArray(SeasonalFestivals.SEASON_MILESTONES) &&
  SeasonalFestivals.SEASON_MILESTONES.length === 3;
assertCheck(
  festValid &&
    indexHtml.includes('id="btn-seasonal-festivals"') &&
    indexHtml.includes('id="seasonal-festivals-modal"') &&
    mainJsSrc.includes('openSeasonalFestivalsModal') &&
    mainJsSrc.includes('renderSeasonalFestivalsModal') &&
    rendererSrc.includes('getFestivalHudSnapshot') &&
    gamepadUiSrc.includes('seasonal-festivals-modal'),
  'Fa\'Diel Seasonal Festivals & Mana Calendar parity (4 Seasons, 12 Stalls, 3 Milestones, Blessings, UI, HUD & Gamepad)'
);

// 40. Quick-Command Palette (Ctrl+K / ⌘ Jump Universal Launcher) Parity Gate (5 Categories, 33+ Static Entries, Dynamic Lands & Quests, Recent Jumps, UI & Gamepad)
assertCheck(
  Boolean(CommandPalette) &&
    Array.isArray(CommandPalette.CATEGORIES) &&
    CommandPalette.CATEGORIES.length === 5 &&
    Array.isArray(CommandPalette.STATIC_ENTRIES) &&
    CommandPalette.STATIC_ENTRIES.length >= 33 &&
    typeof CommandPalette.searchPalette === 'function' &&
    typeof CommandPalette.recordRecentId === 'function' &&
    indexHtml.includes('id="btn-command-palette"') &&
    indexHtml.includes('id="command-palette-modal"') &&
    indexHtml.includes('id="cmd-search-input"') &&
    mainJsSrc.includes('openCommandPaletteModal') &&
    mainJsSrc.includes('executeCommandPaletteItem') &&
    gamepadUiSrc.includes('command-palette-modal'),
  'Quick-Command Palette (Ctrl+K / ⌘ Jump) parity (5 Categories, 33+ Static Entries, Dynamic Lands/Quests, Recent Jumps, UI & Gamepad)'
);

// 41. Endgame Run Chronicles Archive Parity Gate (4 Endgame Modes, 24-Run Cap, Personal Bests, Shareable Run Card, Save v7 & Hall of Fame Tab)
assertCheck(
  Boolean(RunChronicles) &&
    RunChronicles.MAX_RUNS === 24 &&
    Array.isArray(RunChronicles.MODES) &&
    RunChronicles.MODES.length === 5 &&
    typeof RunChronicles.recordEndgameRun === 'function' &&
    typeof RunChronicles.formatRunCardText === 'function' &&
    typeof RunChronicles.summarizeRunChronicles === 'function' &&
    mainJsSrc.includes("hofActiveTab === 'chronicles'") &&
    mainJsSrc.includes('recordRunChronicle') &&
    mainJsSrc.includes("target === 'run_chronicles'"),
  'Endgame Run Chronicles Archive parity (4 Endgame Modes, 24-Run Ledger, Personal Bests, Copy Run Card & Hall of Fame Tab)'
);

// 42. Chamber Audio Mixer Studio & Sanctuary Soundscapes Parity Gate (15 BGM Tracks, 10 Biome Ambiences + None, 4 Presets, 3 Custom Slots, Measure-Preserving OST, UI & Gamepad)
const studioAmbValid = Boolean(AudioStudio) &&
  Array.isArray(AudioStudio.BGM_TRACKS) &&
  AudioStudio.BGM_TRACKS.length === 15 &&
  Array.isArray(AudioStudio.AMBIENCE_BEDS) &&
  AudioStudio.AMBIENCE_BEDS.length === 11 &&
  Object.keys(BiomeAudio.BIOME_AMBIENCE || {}).every((aid) => Boolean(AudioStudio.AMBIENCE_BY_ID[aid])) &&
  Array.isArray(AudioStudio.CURATED_PRESETS) &&
  AudioStudio.CURATED_PRESETS.length === 4 &&
  Array.isArray(AudioStudio.SLOT_IDS) &&
  AudioStudio.SLOT_IDS.length === 3;
assertCheck(
  studioAmbValid &&
    indexHtml.includes('id="audio-studio-modal"') &&
    mainJsSrc.includes('openAudioStudioModal') &&
    mainJsSrc.includes('renderAudioStudioModal') &&
    mainJsSrc.includes("target === 'audio_studio'") &&
    gamepadUiSrc.includes('audio-studio-modal'),
  'Chamber Audio Mixer Studio & Sanctuary Soundscapes parity (15 BGM × 10 Ambiences, 4 Presets, 3 Custom Slots, Measure-Preserving OST, UI & Gamepad)'
);

// 43. 6x6 World Map Blueprint Share & Curated Master Layouts Parity Gate (FDMP1 Codec, 3 Curated Layouts w/ Valid Artifacts, SVG Mini-Grid, Ownership Guard, UI & Gamepad)
const bpLayoutsValid = Boolean(MapBlueprints) &&
  Array.isArray(MapBlueprints.CURATED_LAYOUTS) &&
  MapBlueprints.CURATED_LAYOUTS.length === 3 &&
  MapBlueprints.CURATED_LAYOUTS.every((l) =>
    Array.isArray(l.entries) &&
    l.entries.length >= 7 &&
    l.entries.every((e) => Boolean(Schemas.ARTIFACTS[e.artifactId]) && e.col >= 0 && e.col < 6 && e.row >= 0 && e.row < 6)
  );
assertCheck(
  bpLayoutsValid &&
    typeof MapBlueprints.exportBlueprintCode === 'function' &&
    typeof MapBlueprints.parseBlueprintCode === 'function' &&
    typeof MapBlueprints.buildBlueprintPreviewSvg === 'function' &&
    typeof MapBlueprints.applyBlueprint === 'function' &&
    indexHtml.includes('id="map-blueprints-modal"') &&
    mainJsSrc.includes('openMapBlueprintsModal') &&
    mainJsSrc.includes('renderMapBlueprintsModal') &&
    mainJsSrc.includes("target === 'map_blueprints'") &&
    gamepadUiSrc.includes('map-blueprints-modal'),
  '6x6 World Map Blueprint Share & Curated Layouts parity (FDMP1 Codec, 3 Valid Layouts, SVG Preview, Ownership Guard, UI & Gamepad)'
);

// 44. 2.5D Combat Mastery & Combo Trials Parity Gate (12 Trials / 2 Tracks, 6 Weapons, 3 Sensei Milestones, Live Combat25D & Renderer HUD, UI & Gamepad)
const combatJsSrc = fs.readFileSync(path.join(srcRoot, 'engine/combat_25d.js'), 'utf8');
const rendererJsSrc = fs.readFileSync(path.join(srcRoot, 'engine/renderer.js'), 'utf8');
const saveSchemaSrc = fs.readFileSync(path.join(srcRoot, 'data/save_schema.js'), 'utf8');
const ctWeaponIds = Boolean(ComboTrials)
  ? ComboTrials.TRIALS.filter((t) => t.track === 'weapon').map((t) => t.weaponClassId)
  : [];
const ctAllWeaponsCovered = ['sword', 'spear', 'hammer', 'bow', 'gloves', 'staff'].every((wc) => ctWeaponIds.includes(wc));
assertCheck(
  Boolean(ComboTrials) &&
    Array.isArray(ComboTrials.TRACKS) &&
    ComboTrials.TRACKS.length === 2 &&
    Array.isArray(ComboTrials.TRIALS) &&
    ComboTrials.TRIALS.length === 12 &&
    ComboTrials.TRIALS.filter((t) => t.track === 'core').length === 6 &&
    ctAllWeaponsCovered &&
    Array.isArray(ComboTrials.SENSEI_MILESTONES) &&
    ComboTrials.SENSEI_MILESTONES.length === 3 &&
    typeof ComboTrials.createTrialRuntime === 'function' &&
    typeof ComboTrials.recordTrialEvent === 'function' &&
    typeof ComboTrials.completeTrial === 'function' &&
    saveSchemaSrc.includes('comboTrials') &&
    combatJsSrc.includes('getComboTrialSnapshot') &&
    combatJsSrc.includes('_recordTrialEvent') &&
    rendererJsSrc.includes('getComboTrialSnapshot') &&
    indexHtml.includes('id="combo-trials-modal"') &&
    indexHtml.includes('id="btn-combo-trials"') &&
    mainJsSrc.includes('launchComboTrial') &&
    mainJsSrc.includes('openComboTrialsModal') &&
    mainJsSrc.includes("target === 'combo_trials'") &&
    gamepadUiSrc.includes('combo-trials-modal'),
  '2.5D Combat Mastery & Combo Trials parity (12 Trials / 2 Tracks, 6 Weapons, 3 Sensei Milestones, Live Dojo HUD, Save v7, UI & Gamepad)'
);

// 45. Secret of Mana Action-Grid & Companion AI Tactics Parity Gate (5x5 Grid, 6 Gambits / 3 Slots, 4 Presets, SVG Grid, Live Combat AI & HUD, Save v7, UI & Gamepad)
assertCheck(
  Boolean(CompanionTactics) &&
    CompanionTactics.GRID_MIN === -2 &&
    CompanionTactics.GRID_MAX === 2 &&
    CompanionTactics.MAX_ACTIVE_GAMBITS === 3 &&
    Array.isArray(CompanionTactics.GAMBITS) &&
    CompanionTactics.GAMBITS.length === 6 &&
    Array.isArray(CompanionTactics.PRESETS) &&
    CompanionTactics.PRESETS.length === 4 &&
    typeof CompanionTactics.compileTacticsProfile === 'function' &&
    typeof CompanionTactics.buildActionGridSvg === 'function' &&
    saveSchemaSrc.includes('companionTactics') &&
    combatJsSrc.includes('getCompanionTacticsHudSnapshot') &&
    combatJsSrc.includes('_pickTacticalTarget') &&
    rendererJsSrc.includes('getCompanionTacticsHudSnapshot') &&
    indexHtml.includes('id="companion-tactics-modal"') &&
    indexHtml.includes('id="btn-companion-tactics"') &&
    mainJsSrc.includes('openCompanionTacticsModal') &&
    mainJsSrc.includes("target === 'companion_tactics'") &&
    gamepadUiSrc.includes('companion-tactics-modal'),
  'Secret of Mana Action-Grid & Companion AI Tactics parity (5×5 Grid, 6 Gambits/3 Slots, 4 Presets, Live AI & HUD, Save v7, UI & Gamepad)'
);

// 46. Storybook Diorama & Postcard Photo Studio Parity Gate (31 Stages, 20 Boss Cameos, 6 Poses, 6 Weathers, 4 Frames, 4 Presets, 12-Slot Album, SVG/PNG Export, UI & Gamepad)
const psStages = PhotoStudio ? PhotoStudio.getStageCatalog(Schemas) : [];
const psBosses = PhotoStudio ? PhotoStudio.getBossCatalog(Schemas) : [];
const psSpirits = PhotoStudio ? PhotoStudio.getSpiritCatalog(Schemas) : [];
const psPresetsValid = Boolean(PhotoStudio) &&
  Array.isArray(PhotoStudio.PRESETS) &&
  PhotoStudio.PRESETS.length === 4 &&
  PhotoStudio.PRESETS.every((pr) => psStages.some((st) => st.id === pr.stageId));
assertCheck(
  Boolean(PhotoStudio) &&
    psStages.length === 31 &&
    psBosses.length === 20 &&
    psSpirits.length === 8 &&
    PhotoStudio.POSES.length === 6 &&
    PhotoStudio.WEATHERS.length === 6 &&
    PhotoStudio.FRAMES.length === 4 &&
    PhotoStudio.MAX_ALBUM_SLOTS === 12 &&
    psPresetsValid &&
    typeof PhotoStudio.renderPostcardToCanvas === 'function' &&
    typeof PhotoStudio.buildPostcardSvg === 'function' &&
    indexHtml.includes('id="photo-studio-modal"') &&
    indexHtml.includes('id="photo-studio-canvas"') &&
    indexHtml.includes('id="btn-photo-studio"') &&
    mainJsSrc.includes('openPhotoStudioModal') &&
    mainJsSrc.includes("target === 'photo_studio'") &&
    gamepadUiSrc.includes('photo-studio-modal'),
  'Storybook Diorama & Postcard Photo Studio parity (31 Stages, 20 Bosses, 6 Poses, 6 Weathers, 4 Frames, 4 Presets, 12-Slot Album, UI & Gamepad)'
);

// 47. Fa'Diel World Atlas & Cross-Referenced Lore Encyclopedia Parity Gate (104 Entries across 6 Chapters, 5 Scholar Ranks, Search, Cross-Refs, UI & Gamepad)
const lcSampleCatalog = LoreCompendium ? LoreCompendium.buildLoreCatalog({}, { LOM: sandbox.LOM }) : null;
assertCheck(
  Boolean(LoreCompendium) &&
    Array.isArray(LoreCompendium.CHAPTERS) &&
    LoreCompendium.CHAPTERS.length === 7 &&
    Array.isArray(LoreCompendium.SCHOLAR_RANKS) &&
    LoreCompendium.SCHOLAR_RANKS.length === 5 &&
    Boolean(lcSampleCatalog) &&
    lcSampleCatalog.total === 104 &&
    lcSampleCatalog.byChapter.lands.total === 36 &&
    lcSampleCatalog.byChapter.arcs.total === 20 &&
    lcSampleCatalog.byChapter.bosses.total === 20 &&
    lcSampleCatalog.byChapter.townfolk.total === 12 &&
    lcSampleCatalog.byChapter.guests.total === 8 &&
    lcSampleCatalog.byChapter.spirits.total === 8 &&
    typeof LoreCompendium.searchLoreCatalog === 'function' &&
    typeof LoreCompendium.formatScholarSummaryText === 'function' &&
    indexHtml.includes('id="lore-compendium-modal"') &&
    indexHtml.includes('id="btn-lore-compendium"') &&
    mainJsSrc.includes('openLoreCompendiumModal') &&
    mainJsSrc.includes("target === 'lore_compendium'") &&
    gamepadUiSrc.includes('lore-compendium-modal'),
  'Fa\'Diel World Atlas & Cross-Referenced Lore Encyclopedia parity (104 Entries / 6 Chapters, 5 Scholar Ranks, Search, Cross-Refs, UI & Gamepad)'
);

// 48. Fa'Diel Artifact Museum & Grand Exhibition Hall Parity Gate (106 Exhibits across 6 Galleries, 3 Pedestals, SVG Hall, 5 Ranks, 3 Milestones, Daily Stipend, Save v7, UI & Gamepad)
const tmSampleCat = TreasureMuseum ? TreasureMuseum.buildMuseumCatalog({}, { LOM: sandbox.LOM }) : null;
assertCheck(
  Boolean(TreasureMuseum) &&
    TreasureMuseum.MAX_FEATURED === 3 &&
    Array.isArray(TreasureMuseum.GALLERIES) &&
    TreasureMuseum.GALLERIES.length === 7 &&
    Array.isArray(TreasureMuseum.MUSEUM_RANKS) &&
    TreasureMuseum.MUSEUM_RANKS.length === 5 &&
    Array.isArray(TreasureMuseum.CURATOR_MILESTONES) &&
    TreasureMuseum.CURATOR_MILESTONES.length === 3 &&
    Boolean(tmSampleCat) &&
    tmSampleCat.total === 106 &&
    tmSampleCat.byGallery.artifacts.total === 36 &&
    tmSampleCat.byGallery.bosses.total === 20 &&
    tmSampleCat.byGallery.star_forge.total === 6 &&
    tmSampleCat.byGallery.fishing.total === 12 &&
    tmSampleCat.byGallery.arcana.total === 18 &&
    tmSampleCat.byGallery.curios.total === 14 &&
    typeof TreasureMuseum.buildMuseumHallSvg === 'function' &&
    typeof TreasureMuseum.claimVisitorStipend === 'function' &&
    saveSchemaSrc.includes('treasureMuseum') &&
    indexHtml.includes('id="treasure-museum-modal"') &&
    indexHtml.includes('id="btn-treasure-museum"') &&
    mainJsSrc.includes('openTreasureMuseumModal') &&
    mainJsSrc.includes("target === 'treasure_museum'") &&
    gamepadUiSrc.includes('treasure-museum-modal'),
  'Fa\'Diel Artifact Museum & Grand Exhibition Hall parity (106 Exhibits / 6 Galleries, 3 Pedestals, SVG Hall, Stipend, Milestones, Save v7, UI & Gamepad)'
);

// 49. Trials of Mana–Style Hero Class & Light/Dark Class Change Parity Gate (9 Classes / 4 Tiers, Light & Dark Paths, 9 Chain Abilities / 2 Slots, 3 Milestones, SVG Tree, Combat Procs & HUD, Save v7, UI & Gamepad)
assertCheck(
  Boolean(HeroClasses) &&
    HeroClasses.CLASS_MASTERY_XP === 100 &&
    HeroClasses.MAX_EQUIPPED_CHAINS === 2 &&
    Array.isArray(HeroClasses.HERO_CLASSES) &&
    HeroClasses.HERO_CLASSES.length === 9 &&
    HeroClasses.HERO_CLASSES.filter((c) => c.alignment === 'light').length === 4 &&
    HeroClasses.HERO_CLASSES.filter((c) => c.alignment === 'dark').length === 4 &&
    Array.isArray(HeroClasses.CLASS_MASTERY_MILESTONES) &&
    HeroClasses.CLASS_MASTERY_MILESTONES.length === 3 &&
    typeof HeroClasses.buildClassTreeSvg === 'function' &&
    typeof HeroClasses.unlockHeroClass === 'function' &&
    typeof HeroClasses.equipChainAbility === 'function' &&
    saveSchemaSrc.includes('heroClasses') &&
    combatJsSrc.includes('getHeroClassHudSnapshot') &&
    combatJsSrc.includes('_triggerHeroClassParryTrait') &&
    rendererJsSrc.includes('getHeroClassHudSnapshot') &&
    indexHtml.includes('id="hero-classes-modal"') &&
    indexHtml.includes('id="btn-hero-classes"') &&
    mainJsSrc.includes('openHeroClassesModal') &&
    mainJsSrc.includes("target === 'hero_classes'") &&
    gamepadUiSrc.includes('hero-classes-modal'),
  'Trials of Mana–Style Hero Class & Light/Dark Class Change parity (9 Classes / 4 Tiers, 2 Chain Slots, 3 Milestones, SVG Tree, Combat Procs & HUD, Save v7, UI & Gamepad)'
);

// 50. Elemental Spellweaving & 8-Spirit Combat Grimoire Parity Gate (8 Spells / Rank I-III, 2 Combat Slots, 6 Named Spellweave Pairs, 3 Archmage Milestones, SVG Wheel, 2.5D Casting/VFX/HUD, Save v7, UI & Gamepad)
assertCheck(
  Boolean(SpellGrimoire) &&
    SpellGrimoire.MAX_RANK === 3 &&
    SpellGrimoire.MAX_SLOTS === 2 &&
    Array.isArray(SpellGrimoire.SPELLS) &&
    SpellGrimoire.SPELLS.length === 8 &&
    Array.isArray(SpellGrimoire.SPELLWEAVE_PAIRS) &&
    SpellGrimoire.SPELLWEAVE_PAIRS.length === 6 &&
    Array.isArray(SpellGrimoire.ARCHMAGE_MILESTONES) &&
    SpellGrimoire.ARCHMAGE_MILESTONES.length === 3 &&
    typeof SpellGrimoire.buildSpellwheelSvg === 'function' &&
    typeof SpellGrimoire.upgradeOrUnlockSpell === 'function' &&
    typeof SpellGrimoire.bindSpellSlot === 'function' &&
    saveSchemaSrc.includes('spellGrimoire') &&
    combatJsSrc.includes('castSpellSlot') &&
    combatJsSrc.includes('getSpellGrimoireHudSnapshot') &&
    rendererJsSrc.includes('_drawSpellVfx') &&
    rendererJsSrc.includes('getSpellGrimoireHudSnapshot') &&
    indexHtml.includes('id="spell-grimoire-modal"') &&
    indexHtml.includes('id="btn-spell-grimoire"') &&
    indexHtml.includes('id="btn-combat-spell0"') &&
    indexHtml.includes('id="btn-combat-spell1"') &&
    mainJsSrc.includes('openSpellGrimoireModal') &&
    mainJsSrc.includes("target === 'spell_grimoire'") &&
    gamepadUiSrc.includes('spell-grimoire-modal'),
  'Elemental Spellweaving & 8-Spirit Combat Grimoire parity (8 Spells / Rank I-III, 2 Slots, 6 Pairs, 3 Milestones, SVG Wheel, 2.5D VFX/HUD, Save v7, UI & Gamepad)'
);

// 51. Boss Soul Echoes & Aspect Rings Parity Gate (20 Bosses / 4 Families, 3-Slot Ring, 6 Resonances, 3 Milestones, Portraits on Disk, 2.5D Triggers/VFX/HUD, Save v7, UI & Gamepad)
const bsAllValid =
  Boolean(BossSouls) &&
  Array.isArray(BossSouls.BOSS_SOULS) &&
  BossSouls.BOSS_SOULS.length === 20 &&
  BossSouls.BOSS_SOULS.every((s) => Schemas.ENEMIES[s.id] && Schemas.ENEMIES[s.id].isBoss && fs.existsSync(path.join(fadielRoot, s.portrait)));
assertCheck(
  bsAllValid &&
    BossSouls.MAX_RANK === 3 &&
    Array.isArray(BossSouls.FAMILIES) &&
    BossSouls.FAMILIES.length === 4 &&
    Array.isArray(BossSouls.RING_RESONANCES) &&
    BossSouls.RING_RESONANCES.length === 6 &&
    Array.isArray(BossSouls.SOULBINDER_MILESTONES) &&
    BossSouls.SOULBINDER_MILESTONES.length === 3 &&
    typeof BossSouls.buildAspectRingSvg === 'function' &&
    typeof BossSouls.syncBossSoulsFromBestiary === 'function' &&
    typeof BossSouls.equipBossSoul === 'function' &&
    typeof BossSouls.synthesizeSoulRank === 'function' &&
    saveSchemaSrc.includes('bossSouls') &&
    combatJsSrc.includes('triggerBossAspect') &&
    combatJsSrc.includes('getBossSoulHudSnapshot') &&
    rendererJsSrc.includes('_drawBossSoulVfx') &&
    rendererJsSrc.includes('getBossSoulHudSnapshot') &&
    indexHtml.includes('id="boss-souls-modal"') &&
    indexHtml.includes('id="btn-boss-souls"') &&
    mainJsSrc.includes('openBossSoulsModal') &&
    mainJsSrc.includes("target === 'boss_souls'") &&
    gamepadUiSrc.includes('boss-souls-modal'),
  'Boss Soul Echoes & Aspect Rings parity (20 Bosses / 4 Families, 3-Slot Ring, 6 Resonances, 3 Milestones, 2.5D Procs/VFX/HUD, Save v7, UI & Gamepad)'
);

// 52. Armor & Mantle Smithy Parity Gate (6 Sets x 3 Slots = 18 Pieces, ★1-★3 Refinement, 6 Live 2.5D Set Traits, 3 Milestones, SVG Paperdoll, Build Loadouts, Save v7, UI & Gamepad)
const armAllMatsValid =
  Boolean(ArmorSmithy) &&
  Array.isArray(ArmorSmithy.ARMOR_SETS) &&
  ArmorSmithy.ARMOR_SETS.length === 6 &&
  Array.isArray(ArmorSmithy.PIECES) &&
  ArmorSmithy.PIECES.length === 18 &&
  ArmorSmithy.ARMOR_SETS.every((s) => Boolean(Schemas.MATERIALS[s.materialId]));
assertCheck(
  armAllMatsValid &&
    ArmorSmithy.MAX_STARS === 3 &&
    Array.isArray(ArmorSmithy.SLOTS) &&
    ArmorSmithy.SLOTS.length === 3 &&
    Array.isArray(ArmorSmithy.ARMORER_MILESTONES) &&
    ArmorSmithy.ARMORER_MILESTONES.length === 3 &&
    typeof ArmorSmithy.buildArmorPaperdollSvg === 'function' &&
    typeof ArmorSmithy.forgeOrRefineArmorPiece === 'function' &&
    typeof ArmorSmithy.equipFullArmorSet === 'function' &&
    saveSchemaSrc.includes('armorSmithy') &&
    combatJsSrc.includes('getArmorSmithyHudSnapshot') &&
    combatJsSrc.includes('_triggerArmorTrait') &&
    rendererJsSrc.includes('_drawArmorVfx') &&
    rendererJsSrc.includes('getArmorSmithyHudSnapshot') &&
    indexHtml.includes('id="armor-smithy-modal"') &&
    indexHtml.includes('id="btn-armor-smithy"') &&
    mainJsSrc.includes('openArmorSmithyModal') &&
    mainJsSrc.includes("target === 'armor_smithy'") &&
    gamepadUiSrc.includes('armor-smithy-modal'),
  'Armor & Mantle Smithy parity (6 Sets / 18 Pieces, ★1-★3, 6 2.5D Traits & Prism Shield, 3 Milestones, SVG Paperdoll, Save v7, UI & Gamepad)'
);

// 53. 2v2 Grand Boss Tag-Team Crucible Parity Gate (8 Duo Boss Matches, Valid Bosses/Portraits/Stages, Synergy Hazards, Vengeance Enrage, Twin HUD, 3 Milestones, SVG Ladder, Save v7, UI & Gamepad)
const bcAllValid =
  Boolean(BossCrucible) &&
  Array.isArray(BossCrucible.DUO_MATCHES) &&
  BossCrucible.DUO_MATCHES.length === 8 &&
  BossCrucible.DUO_MATCHES.every((m) =>
    m.bosses.length === 2 &&
    m.bosses.every((bid) => Schemas.ENEMIES[bid] && Schemas.ENEMIES[bid].isBoss) &&
    m.portraits.every((p) => fs.existsSync(path.join(fadielRoot, p))) &&
    fs.existsSync(path.join(fadielRoot, m.bgImage))
  );
assertCheck(
  bcAllValid &&
    Array.isArray(BossCrucible.CRUCIBLE_MILESTONES) &&
    BossCrucible.CRUCIBLE_MILESTONES.length === 3 &&
    typeof BossCrucible.buildCrucibleEncounter === 'function' &&
    typeof BossCrucible.recordCrucibleClear === 'function' &&
    typeof BossCrucible.buildCrucibleLadderSvg === 'function' &&
    saveSchemaSrc.includes('bossCrucible') &&
    combatJsSrc.includes('getCrucibleHudSnapshot') &&
    combatJsSrc.includes('_triggerCrucibleDuoSynergy') &&
    rendererJsSrc.includes('getCrucibleHudSnapshot') &&
    indexHtml.includes('id="boss-crucible-modal"') &&
    indexHtml.includes('id="btn-boss-crucible"') &&
    mainJsSrc.includes('openBossCrucibleModal') &&
    mainJsSrc.includes("target === 'boss_crucible'") &&
    gamepadUiSrc.includes('boss-crucible-modal'),
  '2v2 Grand Boss Tag-Team Crucible parity (8 Duo Matches, Synergy Hazards, Vengeance Enrage, Twin Boss HUD, 3 Milestones, SVG Ladder, Save v7, UI & Gamepad)'
);

// 54. Story Guest Bond Parlor & EX Dual-Unite Arts Parity Gate (8/8 Story Guest 2-Choice Vignettes, 8 EX Dual-Unite Arts, 3 Milestones, Hearth SVG, 2.5D Encore & VFX/HUD, Save v7, UI & Gamepad)
const bpAllValid =
  Boolean(BondParlor) &&
  Array.isArray(BondParlor.HEART_TO_HEARTS) &&
  BondParlor.HEART_TO_HEARTS.length === 8 &&
  BondParlor.HEART_TO_HEARTS.every((h) =>
    StoryGuests && StoryGuests.STORY_GUESTS && Boolean(StoryGuests.STORY_GUESTS[h.guestId]) &&
    Array.isArray(h.choices) && h.choices.length === 2 &&
    h.exUnite && h.exUnite.name && h.exUnite.vfxKind
  );
assertCheck(
  bpAllValid &&
    Array.isArray(BondParlor.FELLOWSHIP_MILESTONES) &&
    BondParlor.FELLOWSHIP_MILESTONES.length === 3 &&
    typeof BondParlor.completeHeartToHeart === 'function' &&
    typeof BondParlor.buildParlorHearthSvg === 'function' &&
    saveSchemaSrc.includes('bondParlor') &&
    combatJsSrc.includes('getGuestEncoreHudSnapshot') &&
    combatJsSrc.includes('guestEncoreBuff') &&
    rendererJsSrc.includes('_drawGuestUniteVfx') &&
    rendererJsSrc.includes('getGuestEncoreHudSnapshot') &&
    indexHtml.includes('id="bond-parlor-modal"') &&
    indexHtml.includes('id="btn-bond-parlor"') &&
    mainJsSrc.includes('openBondParlorModal') &&
    mainJsSrc.includes("target === 'bond_parlor'") &&
    gamepadUiSrc.includes('bond-parlor-modal'),
  'Story Guest Bond Parlor & EX Dual-Unite Arts parity (8/8 2-Choice Vignettes, 8 EX Dual-Unites & VFX, 3 Milestones, Hearth SVG, Save v7, UI & Gamepad)'
);

// 55. Trent's 3x3 Botanical Mana Greenhouse Parity Gate (9-Plot 3x3 Grid, 4 Seeds, 8 Spirit Dews, 12 Rare Hybrids, Active Combat Dew, 3 Milestones, SVG Diorama, Save v7, UI & Gamepad)
assertCheck(
  Boolean(ManaGreenhouse) &&
    ManaGreenhouse.GRID_SIZE === 3 &&
    ManaGreenhouse.PLOT_COUNT === 9 &&
    Array.isArray(ManaGreenhouse.BASE_SEEDS) &&
    ManaGreenhouse.BASE_SEEDS.length === 4 &&
    Array.isArray(ManaGreenhouse.SPIRIT_DEWS) &&
    ManaGreenhouse.SPIRIT_DEWS.length === 8 &&
    Array.isArray(ManaGreenhouse.HYBRIDS) &&
    ManaGreenhouse.HYBRIDS.length === 12 &&
    Array.isArray(ManaGreenhouse.BOTANIST_MILESTONES) &&
    ManaGreenhouse.BOTANIST_MILESTONES.length === 3 &&
    typeof ManaGreenhouse.buildGreenhouseSvg === 'function' &&
    typeof ManaGreenhouse.harvestAllRipe === 'function' &&
    typeof ManaGreenhouse.distillBotanicalDew === 'function' &&
    saveSchemaSrc.includes('manaGreenhouse') &&
    combatJsSrc.includes('getGreenhouseDewHudSnapshot') &&
    rendererJsSrc.includes('getGreenhouseDewHudSnapshot') &&
    indexHtml.includes('id="mana-greenhouse-modal"') &&
    indexHtml.includes('id="btn-mana-greenhouse"') &&
    mainJsSrc.includes('openManaGreenhouseModal') &&
    mainJsSrc.includes("target === 'mana_greenhouse'") &&
    gamepadUiSrc.includes('mana-greenhouse-modal'),
  "Trent's 3x3 Botanical Mana Greenhouse parity (9 Plots, 4 Seeds, 8 Spirit Dews, 12 Hybrids, Combat Dew HUD, 3 Milestones, SVG Diorama, Save v7, UI & Gamepad)"
);

// 56. Ancient Mana Shrines & 6x6 Overworld Ley-Line Puzzles Parity Gate (8 Shrines, 2-Choice Oath Riddles, Treasure Vaults, Active Combat Seals, 3 Milestones, 6x6 SVG Radar, Build Loadouts, Save v7, UI & Gamepad)
const shAllValid =
  Boolean(AncientShrines) &&
  Array.isArray(AncientShrines.SHRINES) &&
  AncientShrines.SHRINES.length === 8 &&
  AncientShrines.SHRINES.every((s) => Array.isArray(s.choices) && s.choices.length === 2 && s.vault && s.sealName);
assertCheck(
  shAllValid &&
    Array.isArray(AncientShrines.SHRINE_MILESTONES) &&
    AncientShrines.SHRINE_MILESTONES.length === 3 &&
    typeof AncientShrines.buildShrineRadarSvg === 'function' &&
    typeof AncientShrines.awakenShrine === 'function' &&
    typeof AncientShrines.equipShrineSeal === 'function' &&
    saveSchemaSrc.includes('ancientShrines') &&
    combatJsSrc.includes('getShrineSealHudSnapshot') &&
    rendererJsSrc.includes('getShrineSealHudSnapshot') &&
    indexHtml.includes('id="ancient-shrines-modal"') &&
    indexHtml.includes('id="btn-ancient-shrines"') &&
    indexHtml.includes('id="btn-overworld-shrines"') &&
    mainJsSrc.includes('openAncientShrinesModal') &&
    mainJsSrc.includes("target === 'ancient_shrines'") &&
    gamepadUiSrc.includes('ancient-shrines-modal'),
  'Ancient Mana Shrines & 6x6 Ley-Line Puzzles parity (8 Shrines, 2-Choice Riddles, Vaults, Combat Seals & HUD, 3 Milestones, SVG Radar, Save v7, UI & Gamepad)'
);

// 57. Cards of Mana Tactical 3x3 Card Duel Tavern Parity Gate (20 Cards, 4 AI Rivals, Portraits on Disk, 3x3 Duel Engine, 3 Champion Milestones, Save v7, UI & Gamepad)
const mcAllValid =
  Boolean(ManaCards) &&
  Array.isArray(ManaCards.CARDS) &&
  ManaCards.CARDS.length === 20 &&
  ManaCards.CARDS.every((c) => Array.isArray(c.ranks) && c.ranks.length === 4 && (!c.portrait || fs.existsSync(path.join(fadielRoot, c.portrait)))) &&
  Array.isArray(ManaCards.RIVALS) &&
  ManaCards.RIVALS.length === 4 &&
  ManaCards.RIVALS.every((r) => fs.existsSync(path.join(fadielRoot, r.portrait)));
assertCheck(
  mcAllValid &&
    Array.isArray(ManaCards.TAVERN_MILESTONES) &&
    ManaCards.TAVERN_MILESTONES.length === 3 &&
    typeof ManaCards.createDuelMatch === 'function' &&
    typeof ManaCards.playPlayerMoveAndAiReply === 'function' &&
    typeof ManaCards.recordDuelOutcome === 'function' &&
    saveSchemaSrc.includes('manaCards') &&
    indexHtml.includes('id="mana-cards-modal"') &&
    indexHtml.includes('id="btn-mana-cards"') &&
    mainJsSrc.includes('openManaCardsModal') &&
    mainJsSrc.includes("target === 'mana_cards'") &&
    gamepadUiSrc.includes('mana-cards-modal'),
  'Cards of Mana Tactical 3x3 Card Duel Tavern parity (20 Cards, 4 AI Rivals, 3x3 Engine, 3 Milestones, Save v7, UI & Gamepad)'
);

// 58. Ulkan Mines Crystal Quarry & 5x5 Subterranean Excavation Parity Gate (4 Depths, 16 Finds, 3 Tools, 4 Dwarven Aspect Gems, 3 Milestones, Save v7, UI & Gamepad)
const umAllValid =
  Boolean(UlkanMines) &&
  Array.isArray(UlkanMines.MINE_DEPTHS) &&
  UlkanMines.MINE_DEPTHS.length === 4 &&
  UlkanMines.MINE_DEPTHS.every((d) => fs.existsSync(path.join(fadielRoot, d.bgImage))) &&
  Array.isArray(UlkanMines.GEODE_CATALOG) &&
  UlkanMines.GEODE_CATALOG.length === 16 &&
  Array.isArray(UlkanMines.MINING_TOOLS) &&
  UlkanMines.MINING_TOOLS.length === 3 &&
  Array.isArray(UlkanMines.ASPECT_GEMS) &&
  UlkanMines.ASPECT_GEMS.length === 4 &&
  Array.isArray(UlkanMines.MINER_MILESTONES) &&
  UlkanMines.MINER_MILESTONES.length === 3;
assertCheck(
  umAllValid &&
    typeof UlkanMines.createDigExpedition === 'function' &&
    typeof UlkanMines.applyMiningTool === 'function' &&
    typeof UlkanMines.settleExpedition === 'function' &&
    typeof UlkanMines.craftAspectGem === 'function' &&
    saveSchemaSrc.includes('ulkanMines') &&
    indexHtml.includes('id="ulkan-mines-modal"') &&
    indexHtml.includes('id="btn-ulkan-mines"') &&
    mainJsSrc.includes('openUlkanMinesModal') &&
    mainJsSrc.includes("target === 'ulkan_mines'") &&
    gamepadUiSrc.includes('ulkan-mines-modal'),
  'Ulkan Mines Crystal Quarry & 5x5 Subterranean Excavation parity (4 Depths, 16 Finds, 3 Tools, 4 Aspect Gems, 3 Milestones, Save v7, UI & Gamepad)'
);

// 59. Geo Academy of Magic & Mana Conduit Circuitry Parity Gate (4 Tiers, 8 Spirit Theses, 8 Upgradeable Arcane Sigils, 4 Ranks, 3 Milestones, 2.5D Proc/VFX/HUD, Save v7, UI & Gamepad)
const gaAllValid =
  Boolean(GeoAcademy) &&
  Array.isArray(GeoAcademy.ACADEMY_TIERS) &&
  GeoAcademy.ACADEMY_TIERS.length === 4 &&
  GeoAcademy.ACADEMY_TIERS.every((t) => fs.existsSync(path.join(fadielRoot, t.bgImage))) &&
  Array.isArray(GeoAcademy.SPIRIT_THESES) &&
  GeoAcademy.SPIRIT_THESES.length === 8 &&
  Array.isArray(GeoAcademy.ARCANE_SIGILS) &&
  GeoAcademy.ARCANE_SIGILS.length === 8 &&
  Array.isArray(GeoAcademy.ACADEMIC_RANKS) &&
  GeoAcademy.ACADEMIC_RANKS.length === 4 &&
  Array.isArray(GeoAcademy.ACADEMY_MILESTONES) &&
  GeoAcademy.ACADEMY_MILESTONES.length === 3;
assertCheck(
  gaAllValid &&
    typeof GeoAcademy.startThesisCircuit === 'function' &&
    typeof GeoAcademy.startPracticeCircuit === 'function' &&
    typeof GeoAcademy.rotateCircuitTile === 'function' &&
    typeof GeoAcademy.applyCircuitHint === 'function' &&
    typeof GeoAcademy.settleCircuit === 'function' &&
    typeof GeoAcademy.equipArcaneSigil === 'function' &&
    typeof GeoAcademy.upgradeArcaneSigil === 'function' &&
    typeof GeoAcademy.renderTileSvg === 'function' &&
    saveSchemaSrc.includes('geoAcademy') &&
    indexHtml.includes('id="geo-academy-modal"') &&
    indexHtml.includes('id="btn-geo-academy"') &&
    mainJsSrc.includes('openGeoAcademyModal') &&
    mainJsSrc.includes("target === 'geo_academy'") &&
    gamepadUiSrc.includes('geo-academy-modal') &&
    combatJsSrc.includes('getGeoSigilHudSnapshot') &&
    rendererSrc.includes('_drawGeoSigilVfx'),
  'Geo Academy of Magic & Mana Conduit Circuitry parity (4 Tiers, 8 Theses, 8 Sigils, 4 Ranks, 3 Milestones, 2.5D Proc/VFX/HUD, Save v7, UI & Gamepad)'
);

// 60. Niccolo's Grand Bazaar & Fa'Diel Trade Caravan Parity Gate (4 Trade Posts, 8 Goods, 6 Curiosity Lots, 6 Upgradeable Signets, 4 Ranks, 3 Milestones, 2.5D Proc/VFX/HUD, Save v7, UI & Gamepad)
const nbAllValid =
  Boolean(NiccoloBazaar) &&
  Array.isArray(NiccoloBazaar.TRADE_POSTS) &&
  NiccoloBazaar.TRADE_POSTS.length === 4 &&
  NiccoloBazaar.TRADE_POSTS.every((p) => fs.existsSync(path.join(fadielRoot, p.bgImage))) &&
  Array.isArray(NiccoloBazaar.TRADE_GOODS) &&
  NiccoloBazaar.TRADE_GOODS.length === 8 &&
  Array.isArray(NiccoloBazaar.CURIOSITY_LOTS) &&
  NiccoloBazaar.CURIOSITY_LOTS.length === 6 &&
  Array.isArray(NiccoloBazaar.MERCHANT_SIGNETS) &&
  NiccoloBazaar.MERCHANT_SIGNETS.length === 6 &&
  Array.isArray(NiccoloBazaar.GUILD_RANKS) &&
  NiccoloBazaar.GUILD_RANKS.length === 4 &&
  Array.isArray(NiccoloBazaar.BAZAAR_MILESTONES) &&
  NiccoloBazaar.BAZAAR_MILESTONES.length === 3;
assertCheck(
  nbAllValid &&
    typeof NiccoloBazaar.getMarketSnapshot === 'function' &&
    typeof NiccoloBazaar.travelToTradePost === 'function' &&
    typeof NiccoloBazaar.buyTradeGood === 'function' &&
    typeof NiccoloBazaar.sellTradeGood === 'function' &&
    typeof NiccoloBazaar.startHaggleSession === 'function' &&
    typeof NiccoloBazaar.performHaggleAction === 'function' &&
    typeof NiccoloBazaar.acquireOrUpgradeSignet === 'function' &&
    typeof NiccoloBazaar.equipMerchantSignet === 'function' &&
    saveSchemaSrc.includes('niccoloBazaar') &&
    indexHtml.includes('id="niccolo-bazaar-modal"') &&
    indexHtml.includes('id="btn-niccolo-bazaar"') &&
    mainJsSrc.includes('openNiccoloBazaarModal') &&
    mainJsSrc.includes("target === 'niccolo_bazaar'") &&
    gamepadUiSrc.includes('niccolo-bazaar-modal') &&
    combatJsSrc.includes('getBazaarSignetHudSnapshot') &&
    rendererSrc.includes('_drawBazaarSignetVfx'),
  "Niccolo's Grand Bazaar & Fa'Diel Trade Caravan parity (4 Posts, 8 Goods, 6 Lots, 6 Signets, 4 Ranks, 3 Milestones, 2.5D Proc/VFX/HUD, Save v7, UI & Gamepad)"
);

// 61. Expansive 2.5D Interconnected Continent World Parity Gate (6 Regions, 70+ Stages, 36/36 Artifacts, Bidirectional Graph, 2.5D Exploration, World Atlas, Save v7 & Gamepad)
const wcOpp = { north: 'south', south: 'north', east: 'west', west: 'east' };
const wcStages = (WorldContinent && WorldContinent.STAGES) || [];
const wcBgsOk = wcStages.every((s) => Boolean(s.bgImage) && fs.existsSync(path.join(fadielRoot, s.bgImage)));
const wcBidirOk = wcStages.every((s) =>
  Object.entries(s.exits || {}).every(([dir, tid]) => {
    const t = WorldContinent.STAGE_BY_ID[tid];
    return Boolean(t && t.exits && t.exits[wcOpp[dir]] === s.id);
  })
);
const wcVisited = new Set();
if (WorldContinent && WorldContinent.STAGE_BY_ID.home_village_square) {
  const bfs = ['home_village_square'];
  wcVisited.add('home_village_square');
  while (bfs.length > 0) {
    const cur = WorldContinent.STAGE_BY_ID[bfs.shift()];
    for (const nb of Object.values(cur.exits || {})) {
      if (!wcVisited.has(nb)) {
        wcVisited.add(nb);
        bfs.push(nb);
      }
    }
  }
}
const wcAll36Mapped = Boolean(WorldContinent) && Object.keys(Schemas.ARTIFACTS).every(
  (id) => Boolean(WorldContinent.STAGE_BY_ARTIFACT[id] && WorldContinent.CANONICAL_RESONANCE_COORDS[id])
);
assertCheck(
  Boolean(WorldContinent) &&
    Array.isArray(WorldContinent.REGIONS) &&
    WorldContinent.REGIONS.length === 16 &&
    wcStages.length >= 1250 &&
    typeof WorldContinent.getStageWidth === 'function' &&
    WorldContinent.getStageWidth('emerald_crossroads') >= 6400 &&
    typeof WorldContinent.getStageHeight === 'function' &&
    WorldContinent.getStageHeight('emerald_crossroads') >= 3840 &&
    typeof WorldContinent.getStageScenery === 'function' &&
    WorldContinent.getStageScenery('emerald_crossroads').length >= 120 &&
    wcStages.filter((s) => s.kind === 'outpost').length === 16 &&
    wcStages.filter((s) => s.kind === 'obelisk').length === 16 &&
    wcStages.filter((s) => s.kind === 'vista').length === 24 &&
    wcStages.filter((s) => s.kind === 'waygate').length === 8 &&
    wcBgsOk &&
    wcBidirOk &&
    wcVisited.size === wcStages.length &&
    wcAll36Mapped &&
    saveSchemaSrc.includes('worldTravel') &&
    indexHtml.includes('id="world-canvas"') &&
    indexHtml.includes('id="world-atlas-modal"') &&
    indexHtml.includes('id="atlas-zoom-bar"') &&
    indexHtml.includes('id="atlas-region-filter"') &&
    indexHtml.includes('id="btn-world-atlas"') &&
    combatJsSrc.includes('loadOverworldStage') &&
    combatJsSrc.includes('enterOverworldExit') &&
    rendererSrc.includes('_drawOpenFieldTerrain') &&
    rendererSrc.includes('_drawWorldSceneryProp') &&
    rendererSrc.includes('_drawOverworldLandmarks') &&
    rendererSrc.includes('_drawOverworldHorizonBar') &&
    rendererSrc.includes('_drawOverworldMinimap') &&
    gamepadUiSrc.includes('world-atlas-modal'),
  `Colossal 2.5D Interconnected Grand World parity (16 Regions, ${wcStages.length} Open-Field 6400×3840 Stages, 36/36 Artifacts, 16 Outposts, 16 Obelisks, 24 Vistas, 8 Waygates, 11×11 Minimap & Zoomable World Atlas)`
);

// 62. 7-Chapter Main Storyline, Interactive Opening & Finale Cutscenes, 16 Hearth Skits, 8 Companion Cameos, 4 Fate Paths & Endings, 20/20 Boss Confrontations, SVG Saga Roadmap & Smart Compass Parity Gate
const scAllBossIds = Object.entries(Schemas.ENEMIES || {})
  .filter(([, e]) => e && e.isBoss)
  .map(([id]) => id);
const scMissingBossDlgs = StoryChronicle
  ? scAllBossIds.filter((id) => {
      const d = StoryChronicle.getBossDialogue(id);
      return !(d && d.preBattle && d.heroRetort && d.phase2Line && d.defeatLine);
    })
  : ['StoryChronicle missing'];
const scMissingAssets = StoryChronicle
  ? [
      ...StoryChronicle.CHAPTERS.flatMap((ch) => [
        ch.bgImage,
        ch.cutscene && ch.cutscene.bgImage,
        ch.climaxCutscene && ch.climaxCutscene.bgImage,
        ...((ch.cutscene && ch.cutscene.beats) || []).map((b) => b.portraitSrc),
        ...((ch.climaxCutscene && ch.climaxCutscene.beats) || []).map((b) => b.portraitSrc),
      ]),
      ...StoryChronicle.CAMPFIRE_SKITS.flatMap((sk) => [
        sk.bgImage,
        ...(sk.beats || []).map((b) => b.portraitSrc),
      ]),
      ...Object.values(StoryChronicle.FATE_PATHS).flatMap((fp) => [
        fp.endingBg,
        ...(fp.endingScenes || []).flatMap((s) => [s.portraitSrc, s.bgImage]),
      ]),
      ...Object.values(StoryChronicle.COMPANION_CAMEOS || {}).map((c) => c.portraitSrc),
    ].filter((p) => !p || !fs.existsSync(path.join(fadielRoot, p)))
  : ['StoryChronicle missing'];
const scSkitsValid = Boolean(StoryChronicle) &&
  Array.isArray(StoryChronicle.CAMPFIRE_SKITS) &&
  StoryChronicle.CAMPFIRE_SKITS.length === 16 &&
  StoryChronicle.CAMPFIRE_SKITS.every((sk) =>
    Array.isArray(sk.beats) && sk.beats.length >= 2 &&
    Array.isArray(sk.choices) && sk.choices.length >= 2 &&
    (sk.participants || []).every((gid) => Boolean(StoryGuests && StoryGuests.STORY_GUESTS && StoryGuests.STORY_GUESTS[gid]))
  );
const scCameosValid = Boolean(StoryChronicle && StoryChronicle.COMPANION_CAMEOS && StoryGuests && StoryGuests.STORY_GUESTS) &&
  Object.keys(StoryGuests.STORY_GUESTS).every((gid) => Boolean(StoryChronicle.COMPANION_CAMEOS[gid]));
const scChaptersValid = Boolean(StoryChronicle) &&
  Array.isArray(StoryChronicle.CHAPTERS) &&
  StoryChronicle.CHAPTERS.length === 7 &&
  Array.isArray(StoryChronicle.FATE_IDS) &&
  StoryChronicle.FATE_IDS.length === 4 &&
  Array.isArray(StoryChronicle.CHRONICLE_RANKS) &&
  StoryChronicle.CHRONICLE_RANKS.length === 6 &&
  StoryChronicle.CHAPTERS.every((ch) =>
    Boolean(Schemas.ARTIFACTS && Schemas.ARTIFACTS[ch.featuredArtifactId]) &&
    Boolean(Schemas.ENEMIES && Schemas.ENEMIES[ch.featuredBossId]) &&
    Boolean(Schemas.MATERIALS && Schemas.MATERIALS[ch.rewards && ch.rewards.material]) &&
    ch.cutscene && Array.isArray(ch.cutscene.beats) && ch.cutscene.beats.length >= 2 &&
    Array.isArray(ch.cutscene.choices) && ch.cutscene.choices.length >= 3 &&
    ch.climaxCutscene && Array.isArray(ch.climaxCutscene.beats) && ch.climaxCutscene.beats.length >= 1
  );
assertCheck(
  scChaptersValid &&
    scSkitsValid &&
    scCameosValid &&
    scAllBossIds.length === 20 &&
    scMissingBossDlgs.length === 0 &&
    scMissingAssets.length === 0 &&
    typeof StoryChronicle.buildSagaRoadmapSvg === 'function' &&
    typeof StoryChronicle.getStoryCompass === 'function' &&
    typeof StoryChronicle.watchStorySkit === 'function' &&
    saveSchemaSrc.includes('storyChronicle') &&
    indexHtml.includes('id="story-chronicle-modal"') &&
    indexHtml.includes('id="btn-pause-chronicle"') &&
    mainJsSrc.includes('openStoryChronicleModal') &&
    mainJsSrc.includes('playStoryCutscene') &&
    mainJsSrc.includes('playChapterClimaxCutscene') &&
    mainJsSrc.includes('playHearthSkit') &&
    mainJsSrc.includes('playTrueEndingFinale') &&
    gamepadUiSrc.includes('story-chronicle-modal') &&
    combatJsSrc.includes('storyChronicleBonusHp') &&
    combatJsSrc.includes('storyChronicleBossDmgPct') &&
    combatJsSrc.includes('bossDlg.phase2Line'),
  '7-Chapter Main Storyline & Guided Progression V2 parity (7 Chapters + Finale Scenes, 16 Hearth Skits, 8 Cameos, 4 Fate Paths & Endings, 6 Ranks, 20/20 Boss Dialogues, SVG Roadmap, Compass & Save v7)',
  scMissingBossDlgs.length
    ? `missing boss dialogues: ${scMissingBossDlgs.join(', ')}`
    : scMissingAssets.length
      ? `missing story assets: ${Array.from(new Set(scMissingAssets)).join(', ')}`
      : ''
);

// Print summary
for (const c of checks) {
  console.log(`${c.ok ? 'PASS' : 'FAIL'}  ${c.label}${!c.ok && c.detail ? ` -> ${c.detail}` : ''}`);
}
if (errors.length > 0) {
  console.error(`\nFADIEL_AUDIT_FAILED: ${errors.length} issue(s)`);
  process.exit(1);
}
console.log(`\nFADIEL_AUDIT_OK: ${checks.length}/${checks.length} checks passed`);
