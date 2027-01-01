import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const fadielRoot = path.resolve(__dirname, '../src');
const sandbox = {
  console,
  Math,
  Date,
  JSON,
  Set,
  Map,
  Array,
  Object,
  Number,
  String,
  Boolean,
  RegExp,
  Error,
  Promise,
  setTimeout,
  clearTimeout,
  Buffer,
  btoa: (str) => Buffer.from(str, 'binary').toString('base64'),
  atob: (str) => Buffer.from(str, 'base64').toString('binary'),
  LOM: {},
};
sandbox.window = sandbox;
sandbox.globalThis = sandbox;
vm.createContext(sandbox);

for (const rel of [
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
  'data/boss_climax.js',
  'data/world_scaling.js',
  'data/tempering_math.js',
  'data/ring_ring_land.js',
  'data/forge_codex.js',
  'data/quest_flowchart.js',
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
  'data/save_schema.js',
  'data/land_make.js',
  'engine/asset_loader.js',
  'engine/sprites_sheets.js',
  'engine/sprites_bestiary.js',
  'engine/sprites_lom.js',
  'data/biome_audio.js',
  'engine/audio.js',
  'engine/difficulty_manager.js',
  'engine/companion_sync.js',
  'engine/combat_25d.js',
  'engine/gamepad_ui.js',
]) {
  const fullPath = path.join(fadielRoot, rel);
  vm.runInContext(fs.readFileSync(fullPath, 'utf8'), sandbox, { filename: fullPath });
}

const SagaExpansion = sandbox.LOM.SagaExpansion;
const DailyChallenges = sandbox.LOM.DailyChallenges;
const WorldEvents = sandbox.LOM.WorldEvents;
const JumiWorkshop = sandbox.LOM.JumiWorkshop;
const HearthKitchen = sandbox.LOM.HearthKitchen;
const ManaLabyrinth = sandbox.LOM.ManaLabyrinth;
const WeaponAwakening = sandbox.LOM.WeaponAwakening;
const SpiritSanctuary = sandbox.LOM.SpiritSanctuary;
const GrandAlmanac = sandbox.LOM.GrandAlmanac;
const GuildContracts = sandbox.LOM.GuildContracts;
const PetColosseum = sandbox.LOM.PetColosseum;
const HomeEstate = sandbox.LOM.HomeEstate;
const ArcanaGrimoire = sandbox.LOM.ArcanaGrimoire;
const SkyshipFleet = sandbox.LOM.SkyshipFleet;
const AlchemySatchel = sandbox.LOM.AlchemySatchel;
const VillageTheater = sandbox.LOM.VillageTheater;
const ConcertHall = sandbox.LOM.ConcertHall;
const HeroClasses = sandbox.LOM.HeroClasses;
const SpellGrimoire = sandbox.LOM.SpellGrimoire;
const BossSouls = sandbox.LOM.BossSouls;
const ArmorSmithy = sandbox.LOM.ArmorSmithy;
const BossCrucible = sandbox.LOM.BossCrucible;
const BondParlor = sandbox.LOM.BondParlor;
const ManaGreenhouse = sandbox.LOM.ManaGreenhouse;
const AncientShrines = sandbox.LOM.AncientShrines;
const ManaCards = sandbox.LOM.ManaCards;
const UlkanMines = sandbox.LOM.UlkanMines;
const GeoAcademy = sandbox.LOM.GeoAcademy;
const NiccoloBazaar = sandbox.LOM.NiccoloBazaar;
const StarForge = sandbox.LOM.StarForge;
const HallOfFame = sandbox.LOM.HallOfFame;
const DifficultyManager = sandbox.LOM.DifficultyManager;
const SagaEpilogue = sandbox.LOM.SagaEpilogue;
const GrandChronicle = sandbox.LOM.GrandChronicle;
const DungeonExpeditions = sandbox.LOM.DungeonExpeditions;
const InstrumentMagic = sandbox.LOM.InstrumentMagic;
const GolemWorkshop = sandbox.LOM.GolemWorkshop;
const NewGamePlus = sandbox.LOM.NewGamePlus;
const CodexData = sandbox.LOM.CodexData;
const WeaponStyles = sandbox.LOM.WeaponStyles;
const CombatTuning = sandbox.LOM.CombatTuning;
const HomeWorkshops = sandbox.LOM.HomeWorkshops;
const StoryArcs = sandbox.LOM.StoryArcs;
const WorldScaling = sandbox.LOM.WorldScaling;
const TemperingMath = sandbox.LOM.TemperingMath;
const SaveSchema = sandbox.LOM.SaveSchema;
const Schemas = sandbox.LOM.Schemas;
const LandMake = sandbox.LOM.LandMake;
const { Combat25D, StorybookAudio, AssetLoader, CompanionSync } = sandbox.LOM;
const GamepadUI = sandbox.LOM.GamepadUI;

let passed = 0;
function check(cond, name) {
  assert.ok(cond, `FAILED: ${name}`);
  passed++;
}

// 1. Land Make 6x6 Grid & Starter Artifact Rules
const state = LandMake.createInitialGameState();
check(state.grid.length === 6 && state.grid[0].length === 6, 'grid_is_6x6');
check(!LandMake.canPlaceArtifact(state, 'mossy_stone', 2, 2).ok, 'requires_home_placed_first');

const resHome = LandMake.placeArtifact(state, 'mailbox', 2, 2);
check(resHome.ok && state.grid[2][2].artifactId === 'mailbox', 'places_home_on_grid');
check(!LandMake.canPlaceArtifact(state, 'mossy_stone', 0, 0).ok, 'rejects_non_adjacent_land');

const resWoods = LandMake.placeArtifact(state, 'mossy_stone', 3, 2);
check(resWoods.ok && state.grid[2][3].artifactId === 'mossy_stone', 'places_whispering_woods_adjacent_to_home');

// 2. Elemental Mana Propagation & Dynamic Modifiers
const homeTile = state.grid[2][2];
const woodsTile = state.grid[2][3];
check(homeTile.mana.earth >= 3, 'woods_radiates_earth_mana_to_home');
check(woodsTile.mana.earth >= 4 && woodsTile.mana.light >= 2, 'home_radiates_light_and_earth_to_woods');
check(woodsTile.modifiers.lootBonusPct > 0, 'mana_boosts_tile_loot_bonus');

// 3. Episodic Nonlinear Quest Trigger
check(state.activeQuests.includes('teapots_lost_whistle'), 'triggers_teapots_lost_whistle_quest');
check(resWoods.unlockedQuests.length === 1, 'reports_newly_unlocked_quest');

// 4. Home Hub Rest & Weapon Tempering
state.hero.hp = 40;
LandMake.restAtHome(state);
check(state.hero.hp === state.hero.maxHp, 'home_rest_restores_full_hp');

const atkBefore = LandMake.getEffectiveHeroStats(state).totalAtk;
const tRes = LandMake.temperWeapon(state, 'moss_fiber', 'earth');
check(tRes.ok && LandMake.getEffectiveHeroStats(state).totalAtk === atkBefore + 3 && state.hero.weapon.infusedElement === 'earth', 'temper_boosts_atk_and_infuses_earth');

// 5. 2.5D Real-Time Beat-'em-Up Combat (Hitboxes, Parry, Dash, ST, AI Companion, Win Loop)
const combat = new Combat25D({
  encounterId: 'whispering_woods_glade',
  tileModifiers: woodsTile.modifiers,
  hero: state.hero,
});
check(combat.enemies.length === 2 && combat.status === 'fighting', 'spawns_wave_1_bramble_slimes');

// Test Dash i-frames
check(combat.triggerDash(1, 0) && combat.player.state === 'dash' && combat.player.invuln > 0, 'dash_grants_iframes');
for (let i = 0; i < 12; i++) combat.update(0.03, {});

// Test Light 3-hit combo & Heavy hitbox on Wave 1 enemy
const e0 = combat.enemies[0];
combat.player.x = e0.x - 42;
combat.player.z = e0.z;
combat.player.facing = 1;
const hp0 = e0.hp;
combat.triggerLightAttack();
combat.update(0.03, {});
check(e0.hp < hp0 && combat.player.st > 25, 'light_attack_hits_and_charges_st');

// Test Perfect Parry (+30 ST & enemy stun)
combat.player.state = 'guard';
combat.player.guardTime = 0.05;
combat.player.invuln = 0;
const stPreParry = combat.player.st;
combat._hitPlayer(e0.atk, e0);
check(combat.player.st >= stPreParry + 30 && e0.state === 'stun', 'perfect_parry_grants_st_and_stuns_attacker');

// Test Rechargeable Special Technique (SOLAR CYCLONE)
combat.player.st = 100;
combat.player.state = 'idle';
const hpPreSt = e0.hp;
check(combat.triggerSpecialTechnique() && combat.player.st === 0 && e0.hp < hpPreSt, 'special_technique_deals_aoe_damage');

// Finish all waves cleanly to verify Victory & Artifact Reward Loop
for (let step = 0; step < 600 && combat.status === 'fighting'; step++) {
  const living = combat.enemies.find((e) => e.hp > 0);
  if (living) {
    combat.player.x = living.x - 38;
    combat.player.z = living.z;
    combat.player.facing = 1;
    combat.player.hp = combat.player.maxHp;
    combat.update(0.04, { heavy: step % 5 === 0, light: step % 2 === 0 });
  } else {
    combat.update(0.04, {});
  }
}
check(combat.status === 'victory', 'clearing_all_waves_triggers_victory');
check(combat.collectedLoot.gold > 0, 'victory_collects_bouncing_loot_crystals');

// 6. Complete Encounter -> Awards Flame Crystal -> Place Cinder Market -> Fire Mana Radiates!
const outcome = LandMake.completeEncounter(state, 'mossy_stone', combat.collectedLoot);
check(outcome.questCompleted?.id === 'teapots_lost_whistle', 'completes_active_episodic_quest');
check(outcome.awardedArtifact?.id === 'flame_crystal', 'awards_flame_crystal_artifact');
check(state.inventoryArtifacts.includes('flame_crystal'), 'adds_flame_crystal_to_satchel');

const resMarket = LandMake.placeArtifact(state, 'flame_crystal', 3, 3);
check(resMarket.ok && state.grid[2][3].mana.fire >= 2, 'cinder_market_radiates_fire_mana_to_whispering_woods');
check(state.activeQuests.includes('embers_of_peddler_pip'), 'placing_flame_crystal_triggers_folktale_ii');

// 7. Step 2: 3 Weapon Classes, 3-Slot Mystic Card Push-Shift Queue & Save/Load
LandMake.switchWeaponClass(state, 'spear');
check(state.hero.weapon.classId === 'spear', 'switches_to_windlance_spear');
state.gold = 200;
LandMake.slotMysticCard(state, 'pixie', 25);
LandMake.slotMysticCard(state, 'sorcerer', 25);
LandMake.slotMysticCard(state, 'bed_of_thorns', 25);
const c4 = LandMake.slotMysticCard(state, 'world_tree', 25);
check(state.hero.weapon.mysticCards.length === 3 && c4.evicted === 'pixie', 'mystic_card_3_slot_queue_evicts_oldest');

const serialized = LandMake.serializeState(state);
const restored = LandMake.deserializeState(serialized);
check(restored && restored.hero.weapon.classId === 'spear' && restored.hero.weapon.mysticCards.length === 3, 'save_load_preserves_grid_weapon_and_cards');

// 8. Step 2: Playable Mana Instruments & Multi-Phase Boss (Lord Brambelot)
LandMake.selectInstrument(state, 'flute');
const bossBattle = new Combat25D({
  encounterId: 'thornspire_boss_hall',
  tileModifiers: { enemyHpMult: 1, enemyAtkMult: 1, lootBonusPct: 20, dominantElement: 'dark' },
  heroStats: LandMake.getEffectiveHeroStats(state),
  hero: state.hero,
});
const boss = bossBattle.getActiveBoss();
check(boss && boss.id && boss.isBoss && boss.phase === 1, 'spawns_lord_brambelot_phase_1');
bossBattle.player.st = 50;
check(bossBattle.triggerInstrument() && bossBattle.projectiles.length === 4, 'flute_instrument_fires_4_wind_notes');
bossBattle._damageEnemy(boss, Math.ceil(boss.maxHp * 0.55), 1, true, false);
check(boss.phase === 2, 'boss_enters_phase_2_enrage_at_half_hp');

// 9. Step 3: Trent's Orchard, Monster Egg Hatchery, Golem Workshop & Peddler Pip's Bazaar
state.orchard.ripeness = 100;
const harv = LandMake.harvestOrchard(state);
check(harv.ok && state.orchard.produce >= 4 && state.orchard.ripeness === 0, 'harvest_orchard_yields_produce');

const feedRes = LandMake.feedPet(state);
check(feedRes.ok && feedRes.leveled && state.corral.petLevel >= 2, 'feeding_pet_levels_up_from_1_to_2');

const hatch1 = LandMake.hatchOrSwapPet(state);
check(hatch1.ok && hatch1.hatched && state.corral.activeSpecies === 'polter_box', 'hatches_polter_box_from_starter_egg');

state.gold = 300;
const buyEgg = LandMake.buyShopItem(state, 'buy_egg');
check(buyEgg.ok && state.corral.eggs === 1, 'buys_mystery_egg_from_bazaar');
const hatch2 = LandMake.hatchOrSwapPet(state);
check(hatch2.ok && hatch2.hatched && state.corral.activeSpecies === 'land_dragon', 'hatches_land_dragon_from_bazaar_egg');

const gBuild = LandMake.buildOrUpgradeGolem(state, 60);
check(gBuild.ok && state.golem.built && state.golem.tier === 1, 'builds_tier_1_brass_golem');
const gUp = LandMake.buildOrUpgradeGolem(state, 60);
check(gUp.ok && state.golem.tier === 2, 'upgrades_to_tier_2_mythril_golem');
LandMake.cycleGolemLogic(state); // guardian
const logicLaser = LandMake.cycleGolemLogic(state); // laser
check(logicLaser.id === 'laser' && state.golem.logic === 'laser', 'cycles_golem_logic_to_laser');

// 10. Step 3: 2.5D Combat with Land Dragon Fireball, Laser Golem, Polter Box Gold-Chomp & Synchro Link
const s3Battle = new Combat25D({
  encounterId: 'whispering_woods_glade',
  tileModifiers: woodsTile.modifiers,
  heroStats: LandMake.getEffectiveHeroStats(state),
  hero: state.hero,
  corral: state.corral,
  golem: state.golem,
});
check(s3Battle.companion.species === 'land_dragon' && s3Battle.golem && s3Battle.golem.logic === 'laser', 'spawns_land_dragon_and_laser_golem');

// Synchro Link activates when Hero stands near Pet/Golem
s3Battle.player.x = s3Battle.companion.x + 20;
s3Battle.player.z = s3Battle.companion.z;
s3Battle.update(0.03, {});
check(s3Battle.synchroActive === true, 'synchro_link_activates_near_companion');

// Align Land Dragon & Laser Golem with first enemy to verify fireball + laser beam firing
const foe = s3Battle.enemies[0];
s3Battle.companion.x = foe.x - 120;
s3Battle.companion.z = foe.z;
s3Battle.companion.attackCd = 0;
s3Battle.golem.x = foe.x - 160;
s3Battle.golem.z = foe.z;
s3Battle.golem.attackCd = 0;
s3Battle.update(0.03, {});
check(s3Battle.projectiles.some((pr) => pr.glyph === '🔥' && pr.appliesBurn), 'land_dragon_fires_burn_fireball');
check(s3Battle.projectiles.some((pr) => pr.glyph === '⚡' && pr.piercing), 'laser_golem_fires_piercing_logic_beam');

// Verify Polter Box chomp grants +5g directly
const mimicBattle = new Combat25D({
  encounterId: 'whispering_woods_glade',
  tileModifiers: woodsTile.modifiers,
  heroStats: LandMake.getEffectiveHeroStats(state),
  hero: state.hero,
  corral: { activeSpecies: 'polter_box', petLevel: 2 },
  golem: null,
});
mimicBattle.companion.x = mimicBattle.enemies[0].x - 32;
mimicBattle.companion.z = mimicBattle.enemies[0].z;
mimicBattle.companion.attackCd = 0;
mimicBattle.update(0.03, {});
check(mimicBattle.collectedLoot.gold >= 5, 'polter_box_chomp_grants_bonus_gold');

// 11. Step 4: World Resonances, 6 Weapon Classes (Bow/Gloves/Staff), Combo Rank, Finale Dragon & No Future Mode
const expectedResMaxHp = 110 + Math.max(0, (state.hero.level || 1) - 1) * 6 + 15;
check(state.activeResonances.includes('hearth_meadow') && state.hero.maxHp === expectedResMaxHp, 'hearth_meadow_resonance_boosts_max_hp');

// Test Bow (ranged 7-arrow Starfall Volley), Gloves (Meteor Palm), and Staff (Astral Supernova + Heal)
LandMake.switchWeaponClass(state, 'bow');
const bowFight = new Combat25D({
  encounterId: 'lumina_sanctuary_nave',
  tileModifiers: { enemyHpMult: 1, enemyAtkMult: 1, lootBonusPct: 10, dominantElement: 'light' },
  heroStats: LandMake.getEffectiveHeroStats(state),
  hero: state.hero,
  corral: state.corral,
  golem: state.golem,
});
bowFight.triggerLightAttack();
check(bowFight.projectiles.some((pr) => pr.glyph === '➤'), 'spirit_bow_fires_starlight_arrow');
bowFight.player.st = 100;
bowFight.player.state = 'idle';
bowFight.triggerSpecialTechnique();
check(bowFight.projectiles.filter((pr) => pr.glyph === '★' && pr.piercing).length === 7, 'bow_st_fires_7_piercing_starfall_arrows');

LandMake.switchWeaponClass(state, 'staff');
bowFight.updateHeroStats(LandMake.getEffectiveHeroStats(state));
bowFight.player.hp = 60;
bowFight.player.st = 100;
bowFight.player.state = 'idle';
bowFight.triggerSpecialTechnique();
check(bowFight.player.hp === 95 && bowFight.comboCount >= 1, 'staff_supernova_heals_hero_and_builds_combo');

// Test 3-Phase Grand Finale Boss (Arch-Dragon Aurelion) + No Future Mode (1.6x HP)
LandMake.toggleNoFutureMode(state);
check(state.noFutureMode === true, 'toggles_no_future_mode_on');
const finaleFight = new Combat25D({
  encounterId: 'mana_tree_sanctuary',
  tileModifiers: { enemyHpMult: 1, enemyAtkMult: 1, lootBonusPct: 30, dominantElement: 'light' },
  heroStats: LandMake.getEffectiveHeroStats(state),
  hero: state.hero,
  corral: state.corral,
  golem: state.golem,
});
// Advance to Wave 2 (Arch-Dragon Aurelion)
finaleFight._spawnWave(1);
const dragon = finaleFight.getActiveBoss();
check(dragon && dragon.isFinale && dragon.maxHp === Math.round(310 * 1.6), 'no_future_scales_finale_dragon_hp_1_6x');
const _savedRand = Math.random;
Math.random = () => 0.99; // Disable random crit variance for deterministic phase threshold check
try {
  finaleFight._damageEnemy(dragon, Math.ceil(dragon.maxHp * 0.40), 1, true, false);
  check(dragon.phase === 2, 'finale_dragon_enters_phase_2_at_65pct_hp');
  finaleFight._damageEnemy(dragon, Math.ceil(dragon.maxHp * 0.35), 1, true, false);
  check(dragon.phase === 3, 'finale_dragon_enters_phase_3_at_30pct_hp');
} finally {
  Math.random = _savedRand;
}

// Complete Sanctuary of Mana -> sets finaleCleared & grants 2x No Future Gold
state.inventoryArtifacts.push('glass_prism', 'sand_hourglass', 'mana_seed');
LandMake.placeArtifact(state, 'glass_prism', 2, 1);
LandMake.placeArtifact(state, 'mana_seed', 3, 1);
check(state.activeResonances.includes('star_cathedral'), 'star_cathedral_resonance_activates_when_prism_adjacent_to_mana_seed');
const goldBeforeFinale = state.gold;
const finOut = LandMake.completeEncounter(state, 'mana_seed', { gold: 100, materials: {}, essences: { light: 1 } });
check(finOut.finaleCleared && state.finaleCleared && state.gold >= goldBeforeFinale + 200, 'finale_clear_sets_trophy_and_doubles_no_future_gold');
const comp = LandMake.getWorldCompletion(state);
check(comp.totalLands === 36 && comp.pct > 0, 'world_completion_tracks_36_lands_and_mastery_pct');

// 12. Step 5: Relic Forge, Ring Menu Pause & Fruit Heal, Drop-In 2P Co-Op, Bestiary & Boss Rush Coliseum
state.gold = 300;
state.materials.star_quartz = 2;
const relicRes = LandMake.craftOrEquipRelic(state, 'mana_ring');
check(relicRes.ok && relicRes.crafted && state.hero.relicId === 'mana_ring', 'crafts_and_equips_ring_of_mana_relic');
check(LandMake.getEffectiveHeroStats(state).hpRegen === 2.0, 'ring_of_mana_grants_hp_regen');

LandMake.toggleCoopMode(state);
check(state.coopEnabled === true, 'toggles_2p_coop_mode_on');

state.orchard.produce = 3;
const rushBattle = new Combat25D({
  encounterId: 'boss_rush_coliseum',
  tileModifiers: { enemyHpMult: 1, enemyAtkMult: 1, lootBonusPct: 40, dominantElement: 'light' },
  heroStats: LandMake.getEffectiveHeroStats(state),
  hero: state.hero,
  corral: state.corral,
  golem: state.golem,
  orchard: state.orchard,
  coopEnabled: state.coopEnabled,
});
check(rushBattle.player2 && rushBattle.encounter.waves.length === 3, 'boss_rush_spawns_3_waves_and_p2_lumi');

// Ring Menu pauses simulation cleanly
check(rushBattle.toggleRingMenu() === true && rushBattle.paused === true, 'ring_menu_pauses_combat');
const tPaused = rushBattle.time;
rushBattle.update(0.05, { moveX: 1 });
check(rushBattle.time === tPaused, 'paused_combat_freezes_simulation_time');
rushBattle.toggleRingMenu();

// Orchard Fruit emergency heal in battle
rushBattle.player.hp = 50;
const healRes = rushBattle.useOrchardFruit();
check(healRes.ok && rushBattle.player.hp === 95 && state.orchard.produce === 2, 'orchard_fruit_heals_hero_in_combat');

// Player 2 (Lumi) attacks enemy + Ring of Mana regens HP + Bestiary records kills
const targetE = rushBattle.enemies[0];
rushBattle.player2.x = targetE.x - 36;
rushBattle.player2.z = targetE.z;
rushBattle.player2.facing = 1;
const hpPreP2 = targetE.hp;
rushBattle.update(0.04, { p2: { light: true } });
rushBattle.update(0.04, {});
check(targetE.hp < hpPreP2, 'player_2_lumi_deals_melee_damage_in_coop');

// Ring of Mana auto-regen ticks over 0.6s
rushBattle.player.hp = 80;
for (let i = 0; i < 15; i++) rushBattle.update(0.04, {});
check(rushBattle.player.hp >= 81, 'ring_of_mana_auto_regens_hp_over_time');

// Bestiary & Boss Rush Completion
const rushOut = LandMake.completeBossRush(state, 42.5, { gold: 50, materials: {}, essences: {} }, { lord_brambelot: 1, arch_dragon_aurelion: 1 });
check(rushOut.isNewRecord && state.bossRushBestTime === 42.5 && state.bestiary.arch_dragon_aurelion === 1, 'boss_rush_records_best_time_and_bestiary');

// 13. Step 6: Pet Evolution (Lv.5+), Jumi Core Relic, 12 Lands & Secret Jumi Superboss
state.corral.petLevel = 5;
state.gold = 400;
const evoRes = LandMake.evolvePet(state, 80);
check(evoRes.ok && state.corral.evolved === true, 'evolves_pet_at_lv5');

// Test Solar Wyrm triple-fireball volley & Jumi Superboss 3-phase Blink Starburst
state.corral.activeSpecies = 'land_dragon';
state.materials.astral_gem = 1;
const jumiRelic = LandMake.craftOrEquipRelic(state, 'jumi_core');
check(jumiRelic.ok && state.hero.relicId === 'jumi_core', 'crafts_mythic_jumi_tear_core_relic');

const superBattle = new Combat25D({
  encounterId: 'jumi_starlight_arena',
  tileModifiers: { enemyHpMult: 1, enemyAtkMult: 1, lootBonusPct: 50, dominantElement: 'light' },
  heroStats: LandMake.getEffectiveHeroStats(state),
  hero: state.hero,
  corral: state.corral,
  golem: state.golem,
});
const jumiBoss = superBattle.getActiveBoss();
check(jumiBoss && jumiBoss.isSuperboss && superBattle.companion.evolved, 'spawns_jumi_superboss_and_evolved_solar_wyrm');

superBattle.companion.x = jumiBoss.x - 120;
superBattle.companion.z = jumiBoss.z;
superBattle.companion.attackCd = 0;
superBattle.update(0.03, {});
check(superBattle.projectiles.filter((pr) => pr.glyph === '🔥').length === 3, 'evolved_solar_wyrm_fires_triple_fireballs');

const _savedRandJumi = Math.random;
Math.random = () => 0.99;
try {
  superBattle._damageEnemy(jumiBoss, Math.ceil(jumiBoss.maxHp * 0.40), 1, true, false);
  check(jumiBoss.phase === 2, 'jumi_superboss_enters_phase_2');
  superBattle._damageEnemy(jumiBoss, Math.ceil(jumiBoss.maxHp * 0.36), 1, true, false);
  check(jumiBoss.phase === 3, 'jumi_superboss_enters_phase_3');
} finally {
  Math.random = _savedRandJumi;
}

// Place postgame Lands & verify Eternal Clockwork Resonance + Superboss Clear flag
state.inventoryArtifacts.push('cuckoo_pendulum', 'astral_tear');
LandMake.placeArtifact(state, 'cuckoo_pendulum', 4, 1);
LandMake.placeArtifact(state, 'astral_tear', 5, 1);
check(state.activeResonances.includes('eternal_clockwork'), 'eternal_clockwork_resonance_activates');
const sbOut = LandMake.completeEncounter(state, 'astral_tear', { gold: 200, materials: {}, essences: {} });
check(sbOut.superbossCleared && state.superbossCleared === true, 'clearing_jumi_core_sets_superboss_master_crown');

// 14. Step 7: Elemental Mana Spirit Catching, Spirit Altar Blessings, Dual-Tech Unite Arts, Achievements & Save Codes
const spiritBattle = new Combat25D({
  encounterId: 'whispering_woods_glade',
  tileModifiers: { enemyHpMult: 1, enemyAtkMult: 1, lootBonusPct: 25, totalMana: 6, dominantElement: 'wind' },
  heroStats: LandMake.getEffectiveHeroStats(state),
  hero: state.hero,
  corral: { activeSpecies: 'polter_box', petLevel: 5, evolved: true },
  golem: state.golem,
  coopEnabled: true,
});
check(spiritBattle.manaSpirit && !spiritBattle.manaSpirit.charmed && spiritBattle.manaSpirit.name === 'Sylphid', 'spawns_hovering_sylphid_mana_spirit');

// Playing Mana Instrument charms the Spirit -> +1 Spirit Coin & +40 ST
spiritBattle.player.st = 40;
spiritBattle.triggerInstrument();
check(spiritBattle.manaSpirit.charmed && spiritBattle.collectedLoot.spiritCoins === 1, 'instrument_charms_mana_spirit_for_coin');

// Dual-Tech Unite Art with Polter Box -> Golden Jackpot Vault (+40g & room-wide DMG)
spiritBattle.player.x = spiritBattle.companion.x + 12;
spiritBattle.player.z = spiritBattle.companion.z;
spiritBattle.player2.x = 800; // keep P2 farther so pet is Synchro target
spiritBattle.golem.x = 800;
spiritBattle._updateSynchro();
spiritBattle.player.st = 70;
const goldBeforeUnite = spiritBattle.collectedLoot.gold;
check(spiritBattle.triggerUniteArt() && spiritBattle.collectedLoot.gold === goldBeforeUnite + 40 && spiritBattle.specialBannerText.includes('JACKPOT'), 'dual_tech_unite_art_triggers_golden_jackpot_vault');

// Spirit Altar Blessing consumes 2 Spirit Coins & boosts permanent ATK
state.spiritCoins = 3;
const atkPreBless = LandMake.getEffectiveHeroStats(state).totalAtk;
const bRes = LandMake.claimSpiritBlessing(state, 'blessing_might');
check(bRes.ok && LandMake.getEffectiveHeroStats(state).totalAtk === atkPreBless + 3 && state.spiritCoins === 1, 'spirit_altar_blessing_permanently_boosts_atk');

// Achievement Evaluation & Base64 Share Code Export/Import Roundtrip
const unlockedTrophies = LandMake.evaluateAchievements(state);
check(state.achievements.includes('jumi_legend') && state.achievements.includes('pet_whisperer') && unlockedTrophies.length >= 4, 'achievement_system_unlocks_earned_trophies');

const shareCode = LandMake.exportSaveCode(state);
const importedState = LandMake.importSaveCode(shareCode);
check(importedState && importedState.superbossCleared === true && importedState.achievements.includes('jumi_legend'), 'save_code_export_import_roundtrips_full_state');

// 15. Step 8: Weapon Mastery Levels, Hero Wardrobe & Endless Mana Spire
const atkBeforeMastery = LandMake.getEffectiveHeroStats(state).totalAtk;
LandMake.addWeaponMasteryXp(state, state.hero.weapon.classId, 100);
check(LandMake.getWeaponMasteryLevel(state, state.hero.weapon.classId) >= 5, 'weapon_mastery_reaches_at_least_lv5');
check(LandMake.getEffectiveHeroStats(state).totalAtk > atkBeforeMastery, 'weapon_mastery_boosts_effective_atk');

const outfit2 = LandMake.cycleHeroOutfit(state);
check(outfit2.id === 'forest' && state.hero.outfitId === 'forest', 'wardrobe_cycles_hero_outfit');

const spire = new Combat25D({
  encounterId: 'endless_mana_spire',
  tileModifiers: { enemyHpMult: 1, enemyAtkMult: 1, lootBonusPct: 35, totalMana: 6, dominantElement: 'light' },
  heroStats: LandMake.getEffectiveHeroStats(state),
  hero: state.hero,
  corral: state.corral,
  golem: state.golem,
});
check(spire.endlessFloor === 1 && spire.enemies.length >= 2, 'endless_spire_spawns_floor_1');
// Defeat Floor 1 & Floor 2 -> advances to Boss Floor 3!
for (const e of spire.enemies) e.hp = 0;
spire.update(0.03, {});
check(spire.endlessFloor === 2, 'clearing_floor_1_advances_to_floor_2');
for (const e of spire.enemies) e.hp = 0;
spire.update(0.03, {});
check(spire.endlessFloor === 3 && spire.getActiveBoss() !== null, 'floor_3_spawns_spire_boss');

LandMake.recordEndlessProgress(state, 5, { gold: 150, spiritCoins: 1, materials: {}, essences: {} }, {});
LandMake.evaluateAchievements(state);
check(state.endlessBestFloor === 5 && state.achievements.includes('spire_climber') && state.achievements.includes('weapon_grandmaster'), 'step_8_achievements_and_spire_record_saved');

// 16. Step 9: Complete 12/12 Painted Artifact Icon Coverage & Boss Portraits
const allArts = Object.values(Schemas.ARTIFACTS);
check(allArts.every((a) => Boolean(a.bgImage) && Boolean(a.iconImg)), 'all_12_artifacts_have_painted_bg_and_icon');
check(Boolean(Schemas.ENEMIES.lord_brambelot.portrait) && Boolean(Schemas.ENEMIES.arch_dragon_aurelion.portrait), 'main_bosses_have_monster_manual_portraits');

// 17. Step 10: Elemental Mana Weather, Blacksmith Custom Weapon Naming, Noticeboard Errands & Combat Telemetry
const rn = LandMake.renameWeapon(state, 'Excalibur of Domina');
check(rn.ok && state.hero.weapon.name === 'Excalibur of Domina' && state.hero.weapon.customName === 'Excalibur of Domina', 'blacksmith_custom_weapon_naming_persists');

LandMake.recordErrandProgress(state, { kills: 4, combo: 10, spirits: 2 });
const goldPreErrand = state.gold;
const claimRes = LandMake.claimErrand(state, 'errand_slay');
check(claimRes.ok && state.gold === goldPreErrand + 60 && state.claimedErrands.includes('errand_slay'), 'noticeboard_errand_claims_reward_cleanly');

const fireFight = new Combat25D({
  encounterId: 'cinder_market_plaza',
  tileModifiers: { enemyHpMult: 1, enemyAtkMult: 1, lootBonusPct: 15, totalMana: 5, dominantElement: 'fire' },
  heroStats: LandMake.getEffectiveHeroStats(state),
  hero: state.hero,
  corral: state.corral,
});
check(fireFight.weather && fireFight.weather.id === 'fire', 'dominant_fire_mana_triggers_hearth_embers_weather');
fireFight._damageEnemy(fireFight.enemies[0], 20, 1, true, false);
check(fireFight.stats.damageDealt >= 22, 'fire_weather_boosts_heavy_damage_and_tracks_telemetry');

// 18. Step 11: Pet Naming, Bond Hearts scaling Synchro Link, New Game+ Prestige & Squared Volume Sliders
const pNameRes = LandMake.renamePet(state, 'Sir Fluffkins');
check(pNameRes.ok && state.corral.customPetName === 'Sir Fluffkins', 'renames_corral_pet_cleanly');

const bondFight = new Combat25D({
  encounterId: 'whispering_woods_glade',
  tileModifiers: { enemyHpMult: 1, enemyAtkMult: 1, lootBonusPct: 10, totalMana: 4, dominantElement: 'earth' },
  heroStats: LandMake.getEffectiveHeroStats(state),
  hero: state.hero,
  corral: { activeSpecies: 'rabite', petLevel: 5, petBond: 5, customPetName: 'Sir Fluffkins', evolved: true },
});
check(bondFight.companion.name === 'Sir Fluffkins' && bondFight.getSynchroBonus().atkMult >= 1.25, 'pet_bond_5_hearts_boosts_synchro_to_25pct_atk');

const savedWeaponName = state.hero.weapon.name;
const ngp = LandMake.startNewGamePlus(state);
check(ngp.ok && state.prestigeLoop === 1 && Object.keys(state.placedArtifacts).length === 0 && state.hero.weapon.name === savedWeaponName, 'new_game_plus_resets_map_while_preserving_gear_and_trophies');

const testAudio = new StorybookAudio();
check(Math.abs(testAudio.setMusicVolume(0.5) - 0.25) < 0.001 && Math.abs(testAudio.setSfxVolume(0.5) - 0.25) < 0.001, 'audio_volume_sliders_apply_perceptual_square_curve');

// 19. Step 12: Secret Forge Synergies, Golem Naming, Arena Mana Berry Pickups & Tier-3 Overdrive
const syns = LandMake.getActiveForgeSynergies(['bed_of_thorns', 'sacred_beast']);
check(syns.length === 1 && syns[0].id === 'crimson_fang', 'detects_crimson_fang_secret_forge_synergy');

const gNameRes = LandMake.renameGolem(state, 'Clockwork Titan');
check(gNameRes.ok && state.golem.customGolemName === 'Clockwork Titan', 'renames_clockwork_golem_cleanly');

state.golem.built = true;
state.golem.tier = 3;
const berryFight = new Combat25D({
  encounterId: 'whispering_woods_glade',
  tileModifiers: { enemyHpMult: 1, enemyAtkMult: 1, lootBonusPct: 10, totalMana: 4, dominantElement: 'earth' },
  heroStats: LandMake.getEffectiveHeroStats(state),
  hero: state.hero,
  corral: state.corral,
  golem: state.golem,
});
check(berryFight.arenaPickups.length === 1 && berryFight.golem.name === 'Clockwork Titan', 'spawns_arena_mana_berry_and_named_t3_golem');
berryFight.player.hp = 60;
berryFight.player.st = 10;
berryFight.player.x = berryFight.arenaPickups[0].x;
berryFight.player.z = berryFight.arenaPickups[0].z;
berryFight.update(0.03, {});
check(berryFight.arenaPickups.length === 0 && berryFight.player.hp === 70 && berryFight.player.st === 25, 'picking_up_arena_mana_berry_restores_hp_and_st');

// 20. Step 13: Hero RPG Leveling (Lv.1->Lv.20), Elemental Counter Weakness (+25%) & XP Drops
state.hero.level = 1;
state.hero.xp = 0;
LandMake.evaluateResonances(state);
const hpPreLv = state.hero.maxHp;
const atkPreLv = LandMake.getEffectiveHeroStats(state).totalAtk;
const lvOut = LandMake.addHeroXp(state, 120); // Lv.1 (40) -> Lv.2 (75) -> Lv.3!
check(lvOut.leveledUp && state.hero.level >= 3 && state.hero.maxHp >= hpPreLv + 12 && LandMake.getEffectiveHeroStats(state).totalAtk >= atkPreLv + 2, 'hero_leveling_boosts_max_hp_and_atk');

state.hero.weapon.infusedElement = 'water';
const elemFight = new Combat25D({
  encounterId: 'cinder_market_plaza',
  tileModifiers: { enemyHpMult: 1, enemyAtkMult: 1, lootBonusPct: 10, totalMana: 3, dominantElement: 'water' },
  heroStats: LandMake.getEffectiveHeroStats(state),
  hero: state.hero,
  corral: state.corral,
});
const imp = elemFight.enemies.find((e) => e.element === 'fire');
const impHpBefore = imp.hp;
elemFight._damageEnemy(imp, 20, 1, false, true); // isSpecial=true avoids random crit variance
check(impHpBefore - imp.hp === 25, 'water_blade_deals_25pct_weakness_bonus_to_fire_imp');
elemFight._damageEnemy(imp, imp.hp, 1, false, true);
check(elemFight.collectedLoot.xp >= 18, 'defeating_enemy_awards_hero_xp');

// 21. Step 14: Home Treehouse Sparring Dojo (Indestructible Training Dummy & Peak Hit Meter)
const dojo = new Combat25D({
  encounterId: 'home_sparring_dojo',
  tileModifiers: { enemyHpMult: 1, enemyAtkMult: 1, lootBonusPct: 0, totalMana: 4, dominantElement: 'light' },
  heroStats: LandMake.getEffectiveHeroStats(state),
  hero: state.hero,
  corral: state.corral,
  golem: state.golem,
});
check(dojo.player.st === 100 && dojo.enemies[0].isDummy === true, 'sparring_dojo_starts_full_st_with_straw_dummy');
dojo._damageEnemy(dojo.enemies[0], 9800, 1, true, true);
check(dojo.enemies[0].hp === dojo.enemies[0].maxHp && dojo.stats.peakHit >= 9800, 'training_dummy_refills_hp_and_records_peak_hit');

// 22. Steps 15-25: Fairytale Crossroads, Air-Juggle, Destructible Props, Relocation, Alchemy, Constellation, Seals, Overdrive & Battle Grade
const rnHero = LandMake.renameHero(state, 'Seraphina');
check(rnHero.ok && state.hero.name === 'Seraphina', 'renames_hero_and_records_in_diary');

state.completedQuests.push('teapots_lost_whistle'); // NG+ above cleared quest log; record cleared episode for Lil' Sprout!
const cactusRes = LandMake.tellCactusTale(state);
check(cactusRes.ok && cactusRes.poem && state.cactusTalesTold.length >= 1, 'lil_sprout_pens_custom_poem_for_cleared_quest');

state.essences.water = 2;
state.essences.earth = 2;
const alchRes = LandMake.brewEssenceAlchemy(state, 'elixir_fruit');
check(alchRes.ok, 'essence_alchemy_brews_fruit_elixir');

const starPtsBefore = LandMake.getAvailableStarPoints(state).available;
check(starPtsBefore >= 1, 'leveled_hero_has_starlight_points');
const allocRes = LandMake.allocateConstellationStar(state, 'overdrive_heart');
check(allocRes.ok && allocRes.rank === 1, 'allocates_mana_constellation_star');
const respecRes = LandMake.respecConstellation(state);
check(respecRes.ok && LandMake.getAvailableStarPoints(state).spent === 0, 'respecs_constellation_stars_for_free');

const sealToggle = LandMake.toggleChallengeSeal(state, 'crowned_legion');
check(sealToggle.ok && sealToggle.enabled && LandMake.summarizeChallengeSeals(state).goldBonusPct >= 30, 'toggles_challenge_seal_and_computes_bonus');

const s25Fight = new Combat25D({
  encounterId: 'whispering_woods_glade',
  tileModifiers: { enemyHpMult: 1, enemyAtkMult: 1, lootBonusPct: 15, totalMana: 9, dominantElement: 'earth' },
  heroStats: LandMake.getEffectiveHeroStats(state),
  hero: state.hero,
  corral: state.corral,
  golem: state.golem,
  storyBoon: { label: 'Tea', startSt: 35 },
});
check(s25Fight.arenaProps.length >= 2 && s25Fight.enemies.some((e) => e.isElite), 'spawns_arena_props_and_high_mana_crowned_elite');
check(s25Fight.cycleAllyStance() === 'guard', 'cycles_companion_tactical_stance');
check(s25Fight.triggerOverdrive() === true && s25Fight.player.overdriveTimer >= 7.0, 'triggers_mana_overdrive_at_50_st');
const grade = s25Fight.getBattleGrade();
check(grade && typeof grade.grade === 'string' && typeof grade.bonusGold === 'number', 'computes_jrpg_battle_grade');

// Step 26: Hold-to-Charge Heavy Power Strike!
s25Fight.player.chargeTime = 0.50;
check(s25Fight.triggerHeavyAttack(true) === true && s25Fight.player.isChargedStrike === true, 'releases_charged_heavy_power_strike');

// Step 27: Bestiary Mastery Scholar Bounties & Elemental Reactions
state.bestiary.bramble_slime = 5;
const atkPreBest = LandMake.getEffectiveHeroStats(state).totalAtk;
const bestBounty = LandMake.claimBestiaryBounty(state, 'bramble_slime');
check(bestBounty.ok && LandMake.getEffectiveHeroStats(state).totalAtk === atkPreBest + 1, 'bestiary_mastery_bounty_grants_permanent_atk');

// Step 28: Pet Cheer Surge & Mana Holy Day Festival Gift
check(s25Fight.triggerPetCheer() === true && s25Fight.petCheerCd > 0, 'pet_cheer_surge_triggers_and_enters_cooldown');
state.manaDayIdx = 0;
state.lastFestivalDay = -1;
const festRes = LandMake.claimFestivalGift(state);
check(festRes.ok && festRes.elementMeta, 'claims_mana_holy_festival_gift_box');

// Step 29: Elemental Spirit Call ([B]), Mana Crystal Surge Chains & 1-Click Loadout Presets (A/B)
check(s25Fight.triggerSpiritSummon() === true && s25Fight.spiritSummonVisual !== null && s25Fight.spiritSummonCd > 0, 'triggers_elemental_spirit_call_summon');
s25Fight._collectCrystal({ kind: 'gold', value: 5, label: '+5g', color: '#ffe066' });
s25Fight._collectCrystal({ kind: 'gold', value: 5, label: '+5g', color: '#ffe066' });
s25Fight._collectCrystal({ kind: 'gold', value: 5, label: '+5g', color: '#ffe066' });
check(s25Fight.crystalChainCount === 3 && s25Fight.crystalRushTimer > 0, 'crystal_surge_chain_triggers_speed_rush');
LandMake.switchWeaponClass(state, 'hammer');
state.golem.logic = 'laser';
const saveA = LandMake.saveLoadoutPreset(state, 'A');
LandMake.switchWeaponClass(state, 'bow');
state.golem.logic = 'striker';
const loadA = LandMake.applyLoadoutPreset(state, 'A');
check(saveA.ok && loadA.ok && state.hero.weapon.classId === 'hammer' && state.golem.logic === 'laser', 'saves_and_restores_1_click_loadout_preset_and_golem_logic');

// Step 30: All 12 Artifacts Uniquely Painted, Second Wind Miracle Survival, Leaf I Poem & Claim All Errands
const uniqueIcons = new Set(Object.values(Schemas.ARTIFACTS).map((a) => a.iconImg));
check(uniqueIcons.size >= 12, 'all_24_artifacts_use_painted_icon_medallions');
s25Fight.secondWindUsed = false;
s25Fight.player.invuln = 0;
s25Fight.player.state = 'idle';
s25Fight.player.hp = 10;
s25Fight.player.st = 60;
s25Fight._hitPlayer(50, null);
check(s25Fight.secondWindUsed === true && s25Fight.player.hp >= 18 && s25Fight.status === 'fighting', 'second_wind_miracle_saves_hero_at_50_st');
check(Boolean(Schemas.CACTUS_POEMS.teapots_lost_whistle), 'cactus_poem_leaf_1_matches_quest_1_id');
LandMake.recordErrandProgress(state, { reactions: 3, spiritCalls: 2 });
const claimAll = LandMake.claimAllReadyErrands(state);
check(claimAll.ok && claimAll.claimed.length >= 2, 'claim_all_ready_errands_claims_new_elemental_and_spirit_errands');

// Step 31: Out-of-Battle Gamepad UI Navigation Helpers (Radial Deadzone & 2D Spatial Neighbor)
const dzZero = GamepadUI.applyRadialDeadzone(0.1, 0.1, 0.25);
check(dzZero.x === 0 && dzZero.y === 0, 'radial_deadzone_zeros_inside_threshold');
const dzMid = GamepadUI.applyRadialDeadzone(0.625, 0, 0.25);
check(Math.abs(dzMid.x - 0.5) < 0.01 && dzMid.y === 0, 'radial_deadzone_rescales_smoothly_from_edge');
const dzDiag = GamepadUI.applyRadialDeadzone(1, 1, 0.25);
check(Math.hypot(dzDiag.x, dzDiag.y) <= 1.001, 'radial_deadzone_caps_diagonal_magnitude_to_1');
const curBox = { left: 0, top: 0, right: 100, bottom: 40, width: 100, height: 40 };
const cands = [
  { el: 'rightBtn', rect: { left: 120, top: 0, right: 220, bottom: 40, width: 100, height: 40 } },
  { el: 'downBtn', rect: { left: 0, top: 60, right: 100, bottom: 100, width: 100, height: 40 } },
  { el: 'farDiag', rect: { left: 260, top: 200, right: 360, bottom: 240, width: 100, height: 40 } },
];
check(GamepadUI.findSpatialNeighbor(curBox, cands, 1, 0) === 'rightBtn', 'spatial_nav_selects_right_neighbor');
check(GamepadUI.findSpatialNeighbor(curBox, cands, 0, 1) === 'downBtn', 'spatial_nav_selects_down_neighbor');

// Step 32: Controller-Family Glyphs, Analog Trigger Threshold & Interactive 6-Slot Ring Menu Spin
check(GamepadUI.detectControllerFamily('Sony Interactive Entertainment DualSense Wireless Controller') === 'playstation', 'detects_playstation_controller_family');
check(GamepadUI.detectControllerFamily('Nintendo Switch Pro Controller (057e)') === 'nintendo', 'detects_nintendo_controller_family');
check(GamepadUI.detectControllerFamily('Xbox Wireless Controller (STANDARD GAMEPAD Vendor: 045e Product: 0b13)') === 'xbox', 'detects_xbox_wireless_controller_as_xbox_not_playstation');
check(GamepadUI.detectControllerFamily('Wireless Controller (STANDARD GAMEPAD Vendor: 054c Product: 0ce6)') === 'playstation', 'detects_sony_wireless_controller_as_playstation');
check(GamepadUI.readGamepadButton({ buttons: [{ pressed: false, value: 0.65 }] }, 0) === true, 'reads_analog_trigger_above_threshold');
check(GamepadUI.readGamepadButton({ buttons: [{ pressed: false, value: 0.10 }] }, 0) === false, 'ignores_analog_trigger_noise_below_threshold');
s25Fight.toggleRingMenu();
check(s25Fight.ringMenuOpen && s25Fight.getRingMenuAction() === 'weapon', 'opens_interactive_ring_menu_at_slot_0');
s25Fight.spinRingMenu(1);
check(s25Fight.getRingMenuAction() === 'fruit', 'spins_ring_menu_clockwise_to_fruit');
s25Fight.toggleRingMenu();

// Step 33: Conflict-Swapping Gamepad Rebinding & 150ms Combat Input Buffer
const gpCfg = GamepadUI.createDefaultSettings();
const reb = GamepadUI.rebindAction(gpCfg, 'light', 2);
check(reb.ok && gpCfg.bindings.light === 2 && gpCfg.bindings.heavy === 0 && reb.swappedWith === 'heavy', 'rebind_swaps_conflicting_gamepad_button_cleanly');
s25Fight.player.state = 'idle';
s25Fight.hitstop = 0.04;
s25Fight.update(0.02, { light: true });
check(s25Fight.player.state === 'idle' && s25Fight._hasBuffered('light'), 'buffers_discrete_press_during_hitstop');
s25Fight.update(0.03, {});
s25Fight.update(0.02, {});
check(s25Fight.player.state === 'attack' && !s25Fight._hasBuffered('light'), 'consumes_buffered_press_on_first_unfrozen_frame');

// Step 34: Home Hub Cross-Axis Overlap Spatial Navigation (wide button directly below narrow button beats closer off-column center)
const narrowTop = { left: 10, top: 0, right: 90, bottom: 36, width: 80, height: 36 };
const homeStackCands = [
  { el: 'wideDirectlyBelow', rect: { left: 0, top: 52, right: 300, bottom: 92, width: 300, height: 40 } },
  { el: 'offColumnNarrow',   rect: { left: 120, top: 48, right: 200, bottom: 88, width: 80, height: 40 } },
];
check(GamepadUI.findSpatialNeighbor(narrowTop, homeStackCands, 0, 1) === 'wideDirectlyBelow', 'spatial_nav_prefers_horizontally_overlapping_button_below');
check(GamepadUI.readGamepadButton({ mapping: '', buttons: [], axes: [0, 0, 0.8, 0, 0, 0.9] }, 6) === true, 'reads_non_standard_xbox_lt_axis_cleanly');
check(GamepadUI.readGamepadButton({ mapping: '', buttons: [], axes: [0, 0, -1.0, 0, 0, 0.9] }, 7) === true, 'reads_non_standard_xbox_rt_axis_cleanly');

// Milestone 1: Centralized Combat Tuning, Crisp Z-Lane Hitboxes, Startup/Active/Recovery Phases,
// Physical Bouncing XP Crystals & Lucre Coins, Rising-Pitch Chimes, Abilities & Mid-Combat ST Sparking!
check(
  Schemas.COMBAT_TUNING &&
    Schemas.COMBAT_TUNING.zLaneTolerance === 26 &&
    Schemas.COMBAT_TUNING.heavyAttack.startupSec > Schemas.COMBAT_TUNING.quickCombo.startupSec &&
    Schemas.COMBAT_TUNING.heavyAttack.hitstopSec >= 0.075,
  'centralized_combat_tuning_defines_z_tolerance_phases_and_hitstop'
);
check(
  Schemas.EQUIPABLE_ABILITIES &&
    ['lunge', 'backflip', 'guard', 'jump'].every((k) => Boolean(Schemas.EQUIPABLE_ABILITIES[k])) &&
    Schemas.SPECIAL_TECHNIQUES &&
    ['rising_crush', 'crescent_moon', 'aegis_counter', 'sky_plunge'].every((k) => Boolean(Schemas.SPECIAL_TECHNIQUES[k])),
  'defines_4_equipable_abilities_and_4_sparkable_special_techniques'
);

const m1State = LandMake.createInitialGameState();
const m1Fight = new Combat25D({
  encounterId: 'whispering_woods_glade',
  tileModifiers: { enemyHpMult: 1, enemyAtkMult: 1, lootBonusPct: 10, dominantElement: 'earth' },
  heroStats: LandMake.getEffectiveHeroStats(m1State),
  hero: m1State.hero,
  corral: m1State.corral,
});

// 1. Strict Z-Axis Lane Tolerance: Misses when |dz| > zLaneTolerance, hits when aligned!
m1Fight.companion.attackCd = 99; // isolate Hero hitbox checks from AI companion attacks
m1Fight.player.invuln = 99;
const zTarget = m1Fight.enemies[0];
zTarget.hp = 200;
zTarget.maxHp = 200;
m1Fight.player.x = zTarget.x - 42;
m1Fight.player.z = zTarget.z + Schemas.COMBAT_TUNING.zLaneTolerance + 14; // clearly out of lane
m1Fight.player.facing = 1;
const hpPreMiss = zTarget.hp;
m1Fight.triggerLightAttack();
m1Fight.update(0.04, {});
check(zTarget.hp === hpPreMiss, 'melee_hitbox_rejects_enemy_outside_z_lane_tolerance');

// Finish recovery & re-align inside Z-lane
for (let i = 0; i < 8; i++) m1Fight.update(0.04, {});
m1Fight.player.x = zTarget.x - 42;
m1Fight.player.z = zTarget.z + 10; // inside 26px Z-lane
const hpPreHit = zTarget.hp;
m1Fight.triggerLightAttack();
check(m1Fight.player.attackPhase === 'startup', 'quick_attack_begins_in_startup_phase');
m1Fight.update(0.04, {});
check(m1Fight.player.attackPhase === 'active' && zTarget.hp < hpPreHit && m1Fight.hitstop >= 0.04, 'quick_attack_transitions_to_active_hits_in_lane_and_applies_hitstop');
for (let i = 0; i < 9; i++) m1Fight.update(0.04, {});
check(m1Fight.player.state === 'idle' && m1Fight.player.attackPhase === 'none', 'quick_attack_completes_recovery_back_to_idle');

// 2. Heavy Attack explicit startup wind-up -> active lunge & knockback -> recovery!
m1Fight.hitstop = 0;
m1Fight.player.x = zTarget.x - 62;
m1Fight.player.z = zTarget.z;
const xPreHeavy = m1Fight.player.x;
const hpPreHeavy = zTarget.hp;
check(m1Fight.triggerHeavyAttack(false) && m1Fight.player.attackPhase === 'startup', 'heavy_attack_begins_in_telegraphed_startup_phase');
m1Fight.update(0.04, {});
check(m1Fight.player.attackPhase === 'startup' && zTarget.hp === hpPreHeavy, 'heavy_attack_does_not_deal_damage_during_startup_windup');
m1Fight.update(0.05, {});
m1Fight.update(0.05, {});
check(
  m1Fight.player.attackPhase === 'active' &&
    m1Fight.player.x > xPreHeavy &&
    zTarget.hp < hpPreHeavy &&
    m1Fight.hitstop >= 0.075 &&
    m1Fight.shakeDirX === 1,
  'heavy_attack_lunges_deals_damage_and_triggers_5_frame_hitstop_with_directional_shake'
);

// 3. Bouncing XP Crystals & Lucre Coins on defeat + ground magnetization + rising pitch step!
m1Fight.hitstop = 0;
m1Fight.crystals = [];
const xpPreKill = m1Fight.collectedLoot.xp;
m1Fight._damageEnemy(zTarget, zTarget.hp + 50, 1, true, true);
const spawnedXpOrbs = m1Fight.crystals.filter((c) => c.kind === 'xp_crystal');
const spawnedLucre = m1Fight.crystals.filter((c) => c.kind === 'lucre');
check(spawnedXpOrbs.length >= 1 && spawnedLucre.length >= 1, 'enemy_defeat_spawns_physical_xp_crystals_and_lucre_coins');
const xpAfterKillBeforePickup = m1Fight.collectedLoot.xp;
// Position player near dropped crystals and step physics so they bounce & magnetize in!
m1Fight.player.x = spawnedXpOrbs[0].x + 50;
m1Fight.player.z = spawnedXpOrbs[0].z;
for (let i = 0; i < 20; i++) m1Fight.update(0.04, {});
check(
  m1Fight.stats.xpCrystalsCollected >= 1 &&
    m1Fight.collectedLoot.xp > xpAfterKillBeforePickup &&
    m1Fight.crystalPitchStep >= 1,
  'xp_crystals_magnetize_grant_xp_and_advance_rising_pitch_chime_step'
);

// 4. Equipable Abilities (Backflip, Jump, Guard, Lunge) & Mid-Combat "Spark!" ST Unlocking!
m1Fight.hitstop = 0;
m1Fight.player.state = 'idle';
m1Fight.player.invuln = 0;
m1Fight.player.backflipCd = 0;
check(m1Fight.triggerBackflip() && m1Fight.player.state === 'backflip' && m1Fight.player.invuln > 0.3, 'backflip_ability_grants_extended_iframes');
for (let i = 0; i < 12; i++) m1Fight.update(0.04, {});
m1Fight.player.backflipCd = 0;
m1Fight.triggerBackflip();
for (let i = 0; i < 12; i++) m1Fight.update(0.04, {});
m1Fight.player.backflipCd = 0;
m1Fight.triggerBackflip(); // 3rd Backflip -> SPARKS Crescent Moon ST mid-combat!
check(
  m1Fight.unlockedSTs.includes('crescent_moon') &&
    m1Fight.activeSTId === 'crescent_moon' &&
    m1Fight.sparkBannerTimer > 1.5 &&
    m1State.hero.unlockedSTs.includes('crescent_moon'),
  'using_backflip_3_times_sparks_crescent_moon_st_mid_combat_and_persists_to_hero'
);

// Jump Ability & Sparked ST execution with full invulnerability!
m1Fight.hitstop = 0;
m1Fight.player.state = 'idle';
m1Fight.player.y = 0;
m1Fight.player.jumpCd = 0;
check(m1Fight.triggerJump() && m1Fight.player.vy > 300, 'jump_ability_launches_hero_vertically');
m1Fight.player.state = 'idle';
m1Fight.player.invuln = 0;
m1Fight.player.st = 100;
const secondEnemy = m1Fight.enemies.find((e) => e.hp > 0);
if (secondEnemy) {
  m1Fight.player.x = secondEnemy.x - 40;
  m1Fight.player.z = secondEnemy.z;
  const hpPreSparkST = secondEnemy.hp;
  check(
    m1Fight.triggerSpecialTechnique() &&
      m1Fight.player.invuln >= 0.7 &&
      m1Fight.player.st === 0 &&
      secondEnemy.hp < hpPreSparkST &&
      m1Fight.specialBannerText.includes('CRESCENT MOON'),
    'sparked_st_executes_with_invulnerability_banner_and_aoe_damage'
  );
}
const hudLbls = GamepadUI.getAbilityHudLabels('xbox', GamepadUI.createDefaultSettings());
check(hudLbls.quick === 'A' && hudLbls.heavy === 'X' && hudLbls.special === 'RB' && hudLbls.abilities.backflip === 'LB+B', 'gamepad_ability_hud_labels_expose_xbox_glyphs');

// Milestone 2: 8-Spirit Mana Propagation, Distance-from-Home Scaling, Companion Flanking/Stances/Revive & Multi-Room Dungeons!
check(
  Array.isArray(Schemas.MANA_SPIRITS) &&
    Schemas.MANA_SPIRITS.length === 8 &&
    ['wisp', 'shade', 'dryad', 'aura', 'sala', 'gnome', 'jinn', 'undine'].every((sp) => Boolean(Schemas.MANA_SPIRIT_META[sp])),
  'defines_all_8_legend_of_mana_spirits'
);

const m2State = LandMake.createInitialGameState();
m2State.inventoryArtifacts.push('flame_crystal', 'sunken_bell');
LandMake.placeArtifact(m2State, 'mailbox', 0, 0);
LandMake.placeArtifact(m2State, 'mossy_stone', 1, 0);   // Distance 1 from Home
LandMake.placeArtifact(m2State, 'flame_crystal', 2, 0); // Distance 2 from Home
LandMake.placeArtifact(m2State, 'sunken_bell', 3, 0);   // Distance 3 from Home

const nearTile = m2State.grid[0][1];
const farTile = m2State.grid[0][3];
check(
  nearTile.spirits.dryad >= 3 &&
    nearTile.spirits.wisp >= 1 &&
    farTile.spirits.undine >= 3 &&
    farTile.spirits.sala >= 1,
  '8_spirit_mana_propagates_to_self_and_orthogonal_neighbors'
);
check(
  LandMake.getDistanceFromHome(m2State, 1, 0) === 1 &&
    LandMake.getDistanceFromHome(m2State, 3, 0) === 3 &&
    farTile.modifiers.enemyLevel > nearTile.modifiers.enemyLevel &&
    farTile.modifiers.enemyHpMult > nearTile.modifiers.enemyHpMult &&
    farTile.modifiers.aggressionMult > nearTile.modifiers.aggressionMult &&
    farTile.modifiers.rareDropBonusPct > nearTile.modifiers.rareDropBonusPct,
  'distance_from_home_scales_enemy_level_hp_aggression_and_rare_drops'
);

// Companion Stances (Aggressive/Defensive/Support), Flanking, Knockback Combo & Downed/Revive Loop!
const m2Fight = new Combat25D({
  encounterId: 'whispering_woods_glade',
  tileModifiers: farTile.modifiers,
  heroStats: LandMake.getEffectiveHeroStats(m2State),
  hero: m2State.hero,
  corral: m2State.corral,
  multiRoom: true,
  questTitle: "The Teapot's Lost Whistle",
  questNpc: 'Sir Kettleton',
});
check(m2Fight.questStartBanner && m2Fight.questStartBanner.title === "The Teapot's Lost Whistle", 'multi_room_dungeon_displays_quest_start_banner');
check(m2Fight.enemyLevel === farTile.modifiers.enemyLevel && m2Fight.enemies[0].level === farTile.modifiers.enemyLevel, 'combat_enemies_inherit_distance_scaled_level');

// Test Stance aliases & labels
check(m2Fight.setAllyStance('support') === 'looter' && m2Fight.getAllyStanceLabel().includes('Support'), 'supports_support_companion_stance');
check(m2Fight.setAllyStance('defensive') === 'guard' && m2Fight.getAllyStanceLabel().includes('Defensive'), 'supports_defensive_companion_stance');
check(m2Fight.setAllyStance('aggressive') === 'assault' && m2Fight.getAllyStanceLabel().includes('Aggressive'), 'supports_aggressive_companion_stance');

// Test Companion Downed & Stand-Near Revive!
m2Fight.player.invuln = 99;
m2Fight.companion.hp = 10;
m2Fight.companion.invuln = 0;
m2Fight.damageCompanion(50);
check(m2Fight.companion.downed === true && m2Fight.companion.hp === 0, 'companion_enters_downed_state_at_zero_hp');
m2Fight.player.x = m2Fight.companion.x + 12;
m2Fight.player.z = m2Fight.companion.z;
for (let i = 0; i < 35; i++) m2Fight.update(0.04, {});
check(m2Fight.companion.downed === false && m2Fight.companion.hp > 0, 'standing_near_downed_companion_revives_it');

// Test Multi-Room Linked Dungeon Progression (Room 1 Clear -> Exit Portal -> Walk Right -> Room 2 -> Victory!)
for (const e of m2Fight.enemies) e.hp = 0;
m2Fight.update(0.04, {});
check(m2Fight.roomCleared === true && m2Fight.exitPortal !== null && m2Fight.waveIdx === 0, 'clearing_room_1_opens_glowing_directional_exit_portal');
m2Fight.player.x = 850;
m2Fight.update(0.04, {});
check(m2Fight.waveIdx === 1 && m2Fight.roomCleared === false && m2Fight.player.x < 200 && m2Fight.enemies.length > 0, 'walking_into_exit_portal_advances_to_room_2');
for (const e of m2Fight.enemies) e.hp = 0;
m2Fight.update(0.04, {});
check(m2Fight.status === 'victory', 'clearing_final_linked_room_triggers_victory');

// ==================== MILESTONE 3 TESTS ====================

// 1. Full 8-Spirit Blacksmithing & Equipment Forging (Materials, 8 Spirits, Armor DEF/Resists & Blade Auras)
check(
  Schemas.FORGE_MATERIALS &&
    ['iron', 'dior_wood', 'mythril', 'lorimar_iron', 'dragonbone'].every((id) => Boolean(Schemas.FORGE_MATERIALS[id])) &&
    Schemas.SPIRIT_FORGE_RECIPES &&
    ['wisp', 'shade', 'dryad', 'aura', 'sala', 'gnome', 'jinn', 'undine'].every((id) => Boolean(Schemas.SPIRIT_FORGE_RECIPES[id])),
  'm3_defines_5_classic_lom_materials_and_8_mana_spirit_forge_recipes'
);

const m3State = LandMake.createInitialGameState();
m3State.forgeMaterials.dragonbone = 2;
m3State.forgeMaterials.lorimar_iron = 2;
m3State.spiritEssences.sala = 2;
m3State.spiritEssences.undine = 2;
m3State.spiritEssences.wisp = 2;

const baseStatsM3 = LandMake.getEffectiveHeroStats(m3State);
const forgeWepRes = LandMake.forgeEquipment(m3State, 'weapon', 'dragonbone', 'sala');
check(
  forgeWepRes.ok &&
    m3State.hero.weapon.materialId === 'dragonbone' &&
    (m3State.hero.weapon.spiritInfusions.sala || 0) >= 1 &&
    LandMake.getEffectiveHeroStats(m3State).totalAtk > baseStatsM3.totalAtk &&
    LandMake.getWeaponBladeAura(m3State.hero.weapon).color === Schemas.SPIRIT_FORGE_RECIPES.sala.color,
  'm3_forging_weapon_with_dragonbone_and_sala_upgrades_atk_and_evolves_blade_aura'
);
const forgeWepRes2 = LandMake.forgeEquipment(m3State, 'weapon', 'dragonbone', 'wisp');
check(
  forgeWepRes2.ok &&
    LandMake.getWeaponBladeAura(m3State.hero.weapon).tier >= 3 &&
    LandMake.getWeaponBladeAura(m3State.hero.weapon).totalSpiritLevels === 2,
  'm3_multi_spirit_weapon_forging_evolves_blade_aura_tier'
);

const hpBeforeArmor = m3State.hero.maxHp;
const forgeArmRes = LandMake.forgeEquipment(m3State, 'armor', 'lorimar_iron', 'undine');
const statsAfterArmor = LandMake.getEffectiveHeroStats(m3State);
check(
  forgeArmRes.ok &&
    m3State.hero.armor.materialId === 'lorimar_iron' &&
    m3State.hero.maxHp > hpBeforeArmor &&
    statsAfterArmor.totalDef >= 10 &&
    (statsAfterArmor.elementResistances.water || 0) >= 20,
  'm3_forging_armor_with_lorimar_iron_and_undine_boosts_def_max_hp_and_water_resist'
);

// Verify Armor DEF + Elemental Resistance actually reduces incoming combat damage!
const bareState = LandMake.createInitialGameState();
const bareCombat = new Combat25D({
  encounterId: 'whispering_woods_glade',
  tileModifiers: { enemyHpMult: 1, enemyAtkMult: 1, lootBonusPct: 0, dominantElement: 'water' },
  heroStats: LandMake.getEffectiveHeroStats(bareState),
  hero: bareState.hero,
});
const armoredCombat = new Combat25D({
  encounterId: 'whispering_woods_glade',
  tileModifiers: { enemyHpMult: 1, enemyAtkMult: 1, lootBonusPct: 0, dominantElement: 'water' },
  heroStats: LandMake.getEffectiveHeroStats(m3State),
  hero: m3State.hero,
});
bareCombat.player.invuln = 0;
armoredCombat.player.invuln = 0;
const bareHp0 = bareCombat.player.hp;
const armHp0 = armoredCombat.player.hp;
bareCombat._hitPlayer(30, 1, 'water');
armoredCombat._hitPlayer(30, 1, 'water');
check(
  armHp0 - armoredCombat.player.hp < bareHp0 - bareCombat.player.hp,
  'm3_forged_armor_def_and_elemental_resistance_mitigate_incoming_damage'
);

// 2. Ability & ST Deck Customizer (9 Abilities, 4+4 Slots, Multi-Ability Spark Chains & Ring Menu Deck)
check(
  ['lunge', 'backflip', 'guard', 'jump', 'roll', 'grapple', 'counter', 'double_jump', 'spin'].every(
    (id) => Boolean(Schemas.EQUIPABLE_ABILITIES[id])
  ),
  'm3_defines_all_9_equipable_abilities'
);
check(
  LandMake.equipAbilitySlot(m3State, 0, 'roll').ok &&
    LandMake.equipAbilitySlot(m3State, 1, 'spin').ok &&
    LandMake.equipAbilitySlot(m3State, 2, 'counter').ok &&
    LandMake.equipAbilitySlot(m3State, 3, 'double_jump').ok &&
    m3State.hero.abilitySlots.join(',') === 'roll,spin,counter,double_jump',
  'm3_can_customize_all_4_ability_slots_freely'
);

const deckFight = new Combat25D({
  encounterId: 'whispering_woods_glade',
  tileModifiers: { enemyHpMult: 1, enemyAtkMult: 1, lootBonusPct: 0, dominantElement: 'earth' },
  heroStats: LandMake.getEffectiveHeroStats(m3State),
  hero: m3State.hero,
  corral: m3State.corral,
});
// Verify all 5 new abilities execute cleanly in combat!
for (const e of deckFight.enemies) { e.maxHp = 500; e.hp = 500; }
deckFight.player.rollCd = 0;
check(deckFight.triggerAbilitySlot(0, 1, 0) && deckFight.player.state === 'roll' && deckFight.player.invuln > 0.25, 'm3_roll_ability_tumbles_with_iframes');
deckFight.player.state = 'idle';
deckFight.player.spinCd = 0;
const spinTarget = deckFight.enemies[0];
deckFight.player.x = spinTarget.x - 30;
deckFight.player.z = spinTarget.z;
const hpPreSpin = spinTarget.hp;
check(deckFight.triggerAbilitySlot(1, 0, 0) && deckFight.player.state === 'spin' && spinTarget.hp < hpPreSpin, 'm3_spin_ability_cleaves_nearby_enemies');

// Counter Stance riposte on incoming hit!
deckFight.player.state = 'idle';
deckFight.player.invuln = 0;
deckFight.player.counterCd = 0;
check(deckFight.triggerAbilitySlot(2, 0, 0) && deckFight.player.counterStanceTimer > 0.3, 'm3_counter_ability_activates_counter_stance');
const hpPreCounter = deckFight.player.hp;
const enemyHpPreCounter = spinTarget.hp;
deckFight._hitPlayer(20, -1, 'earth', spinTarget);
check(
  deckFight.player.hp === hpPreCounter && spinTarget.hp < enemyHpPreCounter,
  'm3_counter_stance_negates_damage_and_ripostes_attacker'
);

// Double Jump air launch!
deckFight.player.state = 'idle';
deckFight.player.y = 0;
deckFight.player.vy = 0;
deckFight.player.jumpCd = 0;
deckFight.triggerJump();
check(deckFight.player.y >= 0 && deckFight.player.vy > 200, 'm3_first_jump_lifts_hero');
deckFight.player.y = 45;
deckFight.player.vy = -50;
check(deckFight.triggerDoubleJump() && deckFight.player.airJumpsUsed === 1 && deckFight.player.vy > 250, 'm3_double_jump_launches_second_time_midair');

// Grapple throw!
deckFight.player.state = 'idle';
deckFight.player.y = 0;
deckFight.player.grappleCd = 0;
const grapTarget = deckFight.enemies.find((e) => e.hp > 0);
deckFight.player.x = grapTarget.x - 35;
deckFight.player.z = grapTarget.z;
const hpPreGrap = grapTarget.hp;
check(deckFight.triggerGrapple() && grapTarget.hp < hpPreGrap, 'm3_grapple_ability_throws_enemy_and_deals_damage');

// Multi-Ability Spark Chains: Lunge + Jump -> Dragon Dive, Roll + Spin -> Cyclone Tempest!
deckFight.recordAbilityUse('lunge');
deckFight.recordAbilityUse('lunge');
deckFight.recordAbilityUse('jump');
deckFight.recordAbilityUse('jump');
check(
  deckFight.unlockedSTs.includes('dragon_dive') && m3State.hero.unlockedSTs.includes('dragon_dive'),
  'm3_lunge_plus_jump_sparks_dragon_dive_multi_ability_chain'
);
deckFight.recordAbilityUse('roll');
deckFight.recordAbilityUse('roll');
deckFight.recordAbilityUse('spin');
deckFight.recordAbilityUse('spin');
check(
  deckFight.unlockedSTs.includes('cyclone_tempest'),
  'm3_roll_plus_spin_sparks_cyclone_tempest_multi_ability_chain'
);

// Swap 4 ST Deck Slots & execute Dragon Dive!
check(
  LandMake.equipSTSlot(m3State, 0, 'dragon_dive').ok &&
    deckFight.setSTSlot(0, 'dragon_dive') &&
    deckFight.selectSTSlot(0) &&
    deckFight.activeSTId === 'dragon_dive',
  'm3_st_deck_slot_customization_equips_and_selects_dragon_dive'
);
deckFight.player.state = 'idle';
deckFight.player.st = 100;
const diveTarget = deckFight.enemies.find((e) => e.hp > 0);
if (diveTarget) {
  deckFight.player.x = diveTarget.x - 60;
  deckFight.player.z = diveTarget.z;
  const hpPreDive = diveTarget.hp;
  check(
    deckFight.triggerSpecialTechnique() && diveTarget.hp < hpPreDive && deckFight.specialBannerText.includes('DRAGON DIVE'),
    'm3_dragon_dive_spark_chain_st_executes_and_damages_enemies'
  );
}
const ringSample = [0, 1, 6, 7].map((i) => { deckFight.ringCursor = i; return deckFight.getRingMenuAction(); });
check(
  ringSample[0] === 'weapon' && ringSample[1] === 'fruit' && ringSample[2] === 'deck' && ringSample[3] === 'feel',
  'm3_ring_menu_exposes_deck_and_feel_while_preserving_legacy_indices'
);

// 3. Branching Multi-Room Dungeons & Environmental Puzzles (Pressure Plate, Shortcut Wall, Secret Vault & Spirit Shrine)
const branchFight = new Combat25D({
  encounterId: 'whispering_woods_glade',
  tileModifiers: { enemyHpMult: 1, enemyAtkMult: 1, lootBonusPct: 10, dominantElement: 'earth' },
  heroStats: LandMake.getEffectiveHeroStats(m3State),
  hero: m3State.hero,
  corral: m3State.corral,
  multiRoom: true,
});
check(
  branchFight.dungeonBranch &&
    branchFight.pressurePlates.length >= 1 &&
    branchFight.shortcutWalls.length >= 1,
  'm3_branching_dungeon_spawns_pressure_plate_and_destructible_shortcut_wall'
);

// Step on Pressure Plate to unseal West Spirit Shrine!
const plate = branchFight.pressurePlates[0];
branchFight.player.x = plate.x;
branchFight.player.z = plate.z;
branchFight.update(0.04, {});
check(plate.pressed === true && branchFight.dungeonBranch.westUnlocked === true, 'm3_stepping_on_pressure_plate_unseals_west_spirit_shrine');

// Shatter Cracked Shortcut Wall with Heavy Strike to unseal North Secret Vault!
const wall = branchFight.shortcutWalls[0];
branchFight.player.x = wall.x - 45;
branchFight.player.z = wall.z;
branchFight.player.facing = 1;
for (let hit = 0; hit < 4 && !wall.broken; hit++) {
  branchFight._checkShortcutWallHit(true, false, wall.x, wall.z, 90, 60);
}
check(wall.broken === true && branchFight.dungeonBranch.northUnlocked === true, 'm3_heavy_strikes_shatter_shortcut_wall_and_unseal_north_secret_vault');

// Clear Main Room 0 -> North, West, and East exits open!
for (const e of branchFight.enemies) e.hp = 0;
branchFight.update(0.04, {});
check(
  branchFight.roomCleared &&
    branchFight.roomExits.north &&
    branchFight.roomExits.west &&
    branchFight.roomExits.east,
  'm3_clearing_hub_room_opens_north_west_and_east_directional_exits'
);

// Enter West Spirit Shrine -> heals hero & awards guaranteed Mana Spirit essence!
const hpPreShrine = (branchFight.player.hp = 35);
const spiritEssPre = Object.values(branchFight.collectedLoot.spiritEssences || {}).reduce((a, b) => a + b, 0);
check(
  branchFight.enterRoomExit('west') &&
    branchFight.dungeonBranch.currentRoomId === 'spirit_shrine' &&
    branchFight.player.hp > hpPreShrine &&
    Object.values(branchFight.collectedLoot.spiritEssences || {}).reduce((a, b) => a + b, 0) > spiritEssPre,
  'm3_entering_west_spirit_shrine_heals_hero_and_grants_spirit_essence'
);
// Clear any shrine guardian & return East to main_0, then enter North Secret Treasure Vault & clear it for rare forge materials!
for (const e of branchFight.enemies) e.hp = 0;
branchFight.update(0.04, {});
check(branchFight.enterRoomExit('east') && branchFight.dungeonBranch.currentRoomId === 'main_0', 'm3_can_return_from_spirit_shrine_to_main_hub');
check(branchFight.enterRoomExit('north') && branchFight.dungeonBranch.currentRoomId === 'secret_treasure' && branchFight.enemies.length > 0, 'm3_entering_north_secret_vault_spawns_vault_guardians');
const goldPreVault = branchFight.collectedLoot.gold;
for (const e of branchFight.enemies) e.hp = 0;
branchFight.update(0.04, {});
const forgedMatLoot = Object.values(branchFight.collectedLoot.forgeMaterials || {}).reduce((a, b) => a + b, 0);
check(
  branchFight.dungeonBranch.secretLooted === true &&
    branchFight.collectedLoot.gold > goldPreVault &&
    forgedMatLoot >= 1,
  'm3_clearing_north_secret_vault_awards_bonus_gold_and_rare_forge_materials'
);
check(branchFight.enterRoomExit('south') && branchFight.dungeonBranch.currentRoomId === 'main_0', 'm3_returning_south_restores_main_hub');
check(branchFight.enterRoomExit('east') && branchFight.waveIdx === 1, 'm3_east_exit_continues_main_dungeon_path');

// 4. Distinct Enemy Archetypes (Shielded Knight, Kiting Mage, Healing/Summoner Cleric), Boss Set-Pieces & Feel Toggles
const tacFight = new Combat25D({
  encounterId: 'lumina_sanctuary_nave',
  tileModifiers: { enemyHpMult: 1, enemyAtkMult: 1, lootBonusPct: 0, dominantElement: 'light' },
  heroStats: LandMake.getEffectiveHeroStats(m3State),
  hero: m3State.hero,
  corral: m3State.corral,
});
const knight = tacFight.enemies.find((e) => e.type === 'aegis_knight');
const mage = tacFight.enemies.find((e) => e.type === 'astral_mage');
check(Boolean(knight) && Boolean(mage), 'm3_lumina_sanctuary_spawns_shielded_knight_and_kiting_mage');

// Shielded Knight blocks frontal light attack, takes damage on flank, and breaks guard on Heavy!
knight.facing = -1; // facing left
knight.guardBrokenTimer = 0;
const knightHp0 = knight.hp;
tacFight.player.x = knight.x - 45; // in front of knight
tacFight._damageEnemy(knight, 25, 1, false, false, { attackerX: tacFight.player.x });
check(knight.hp === knightHp0, 'm3_shielded_knight_blocks_frontal_light_attack');

// Flank from behind (companion or player at knight.x + 50 while knight faces left)
tacFight._damageEnemy(knight, 25, -1, false, false, { attackerX: knight.x + 50 });
check(knight.hp < knightHp0, 'm3_flanking_shielded_knight_from_behind_bypasses_shield');

// Heavy strike from front triggers Guard Break!
const knightHpPreBreak = knight.hp;
tacFight._damageEnemy(knight, 25, 1, true, false, { attackerX: knight.x - 45 });
check(knight.guardBrokenTimer > 1.5 && knight.hp < knightHpPreBreak, 'm3_heavy_attack_guard_breaks_shielded_knight');

// Dryad Cleric healing channel (interruptible!) in Lumina Sanctuary wave 1
tacFight.waveIdx = 1;
tacFight._spawnWave(1);
const cleric = tacFight.enemies.find((e) => e.type === 'dryad_cleric');
check(Boolean(cleric), 'm3_lumina_sanctuary_wave_2_spawns_dryad_cleric_healer');
cleric.state = 'channel_heal';
cleric.stateTimer = 0.85;
tacFight._damageEnemy(cleric, 15, 1, false, false);
check(cleric.state === 'stun', 'm3_hitting_dryad_cleric_interrupts_heal_channel');

// Boss telegraphed Arena Set-Piece spawns hazards and detonates cleanly!
const clericFight = new Combat25D({
  encounterId: 'thornspire_boss_hall',
  tileModifiers: { enemyHpMult: 1, enemyAtkMult: 1, lootBonusPct: 0, dominantElement: 'earth' },
  heroStats: LandMake.getEffectiveHeroStats(m3State),
  hero: m3State.hero,
  corral: m3State.corral,
});
const m3Boss = clericFight.enemies.find((e) => e.type === 'lord_brambelot');
check(Boolean(m3Boss), 'm3_boss_hall_spawns_lord_brambelot');
m3Boss.setPieceCd = 0.01;
clericFight.arenaHazards = [];
clericFight.player.invuln = 99;
clericFight.update(0.05, {});
check(clericFight.arenaHazards.length >= 1, 'm3_boss_triggers_telegraphed_arena_set_piece_hazards');

// Accessibility & Feel Toggles (Shake Intensity: off / low / normal & Reduced Flash)
const feelOff = LandMake.setFeelSettings(m3State, { shakeIntensity: 'off', reducedFlash: true });
check(feelOff.shakeIntensity === 'off' && feelOff.reducedFlash === true, 'm3_feel_settings_update_and_persist_on_state');
const savedFeelRaw = LandMake.serializeState(m3State);
const loadedFeel = LandMake.deserializeState(savedFeelRaw);
check(
  loadedFeel.feelSettings.shakeIntensity === 'off' &&
    loadedFeel.feelSettings.reducedFlash === true &&
    loadedFeel.hero.armor.materialId === 'lorimar_iron' &&
    loadedFeel.hero.abilitySlots.join(',') === 'roll,spin,counter,double_jump',
  'm3_forged_equipment_custom_deck_and_feel_settings_survive_save_load'
);

clericFight.setFeelSettings({ shakeIntensity: 'off', reducedFlash: true });
clericFight.shake = 0;
clericFight.hitstopFlash = 0;
clericFight._triggerFlash(0.12);
clericFight.shake = Math.max(clericFight.shake, 14 * clericFight.getShakeMultiplier());
check(clericFight.shake === 0 && clericFight.hitstopFlash === 0, 'm3_feel_toggles_zero_out_shake_and_flash_when_off_and_reduced');
clericFight.setFeelSettings({ shakeIntensity: 'low', reducedFlash: false });
clericFight._triggerFlash(0.1);
check(clericFight.getShakeMultiplier() === 0.45 && clericFight.hitstopFlash > 0, 'm3_feel_low_shake_scales_multiplier_and_allows_flash_when_disabled');

// ==================== MILESTONE 4 TESTS ====================

// 1. Versioned Save Schema & serializeGameState / deserializeGameState Round-Trip Fidelity
check(
  Number.isInteger(Schemas.SAVE_SCHEMA_VERSION) &&
    Schemas.SAVE_SCHEMA_VERSION >= 4 &&
    typeof Schemas.serializeGameState === 'function' &&
    typeof Schemas.deserializeGameState === 'function' &&
    typeof LandMake.serializeGameState === 'function' &&
    typeof LandMake.deserializeGameState === 'function',
  'm4_exposes_versioned_save_schema_and_serialization_helpers'
);

const m4State = LandMake.createInitialGameState();
m4State.inventoryArtifacts.push('flame_crystal', 'sunken_bell');
LandMake.placeArtifact(m4State, 'mailbox', 1, 1);
LandMake.placeArtifact(m4State, 'mossy_stone', 2, 1);
LandMake.placeArtifact(m4State, 'flame_crystal', 2, 2);
m4State.hero.level = 7;
m4State.hero.xp = 42;
m4State.gold = 345;
m4State.hero.abilitySlots = ['lunge', 'roll', 'counter', 'double_jump'];
m4State.hero.unlockedSTs = ['rising_crush', 'dragon_dive'];
m4State.hero.stSlots = ['dragon_dive', 'rising_crush', null, null];
m4State.forgeMaterials.dragonbone = 3;
m4State.spiritEssences.sala = 2;
LandMake.forgeEquipment(m4State, 'weapon', 'dragonbone', 'sala');
m4State.corral.customPetName = 'Pippin';
m4State.corral.petLevel = 4;
m4State.corral.petBond = 3;
m4State.corral.companionStance = 'guard';
m4State.completedQuests.push('teapots_lost_whistle');
m4State.diary.push('Day 3: Sir Kettleton sang in B-flat after recovering his whistle.');
m4State.feelSettings = { shakeIntensity: 'low', reducedFlash: true };

const serializedV4 = Schemas.serializeGameState(m4State);
const parsedV4 = JSON.parse(serializedV4);
check(
  parsedV4.schemaVersion === Schemas.SAVE_SCHEMA_VERSION &&
    typeof parsedV4.savedAt === 'string' &&
    parsedV4.corral.companionStance === 'guard',
  'm4_serialized_payload_stamps_schema_version_and_metadata'
);

const restoredV4 = Schemas.deserializeGameState(serializedV4, { silent: true });
check(
  restoredV4.ok === true &&
    restoredV4.recovered === false &&
    restoredV4.state.schemaVersion === Schemas.SAVE_SCHEMA_VERSION &&
    restoredV4.state.grid[1][1].artifactId === 'mailbox' &&
    restoredV4.state.grid[1][2].artifactId === 'mossy_stone' &&
    restoredV4.state.grid[2][2].artifactId === 'flame_crystal' &&
    restoredV4.state.grid[1][2].spirits.dryad >= 3 &&
    restoredV4.state.grid[1][2].spirits.sala >= 1 &&
    restoredV4.state.hero.level === 7 &&
    restoredV4.state.gold === 345 &&
    restoredV4.state.hero.abilitySlots.join(',') === 'lunge,roll,counter,double_jump' &&
    restoredV4.state.hero.unlockedSTs.includes('dragon_dive') &&
    restoredV4.state.hero.stSlots[0] === 'dragon_dive' &&
    restoredV4.state.hero.weapon.materialId === 'dragonbone' &&
    (restoredV4.state.hero.weapon.spiritInfusions.sala || 0) >= 1 &&
    restoredV4.state.corral.customPetName === 'Pippin' &&
    restoredV4.state.corral.petLevel === 4 &&
    restoredV4.state.corral.companionStance === 'guard' &&
    restoredV4.state.completedQuests.includes('teapots_lost_whistle') &&
    restoredV4.state.diary.some((d) => d.includes('Sir Kettleton sang in B-flat')) &&
    restoredV4.state.feelSettings.shakeIntensity === 'low' &&
    restoredV4.state.feelSettings.reducedFlash === true,
  'm4_serialize_deserialize_round_trip_preserves_full_game_state_and_8_spirit_grid'
);

// Raw JSON import via importSaveCode (in addition to base64 code)
const jsonImportState = LandMake.importSaveCode(serializedV4);
check(
  Boolean(jsonImportState) && jsonImportState.gold === 345 && jsonImportState.hero.level === 7,
  'm4_import_save_code_accepts_raw_json_exports'
);

// 2. Corrupted, Empty, Legacy-Version & Future-Version Save Recovery (never crashes!)
const corruptJsonRes = Schemas.deserializeGameState('{not valid json!!!', { silent: true });
check(
  corruptJsonRes.ok === false &&
    corruptJsonRes.recovered === true &&
    corruptJsonRes.state &&
    Array.isArray(corruptJsonRes.state.grid) &&
    corruptJsonRes.state.grid.length === 6,
  'm4_corrupted_json_recovers_gracefully_with_fresh_state_without_crashing'
);

const brokenGridRes = Schemas.deserializeGameState(JSON.stringify({ schemaVersion: 4, grid: 'broken', hero: null }), { silent: true });
check(
  brokenGridRes.ok === false &&
    brokenGridRes.recovered === true &&
    brokenGridRes.state.grid.length === 6,
  'm4_malformed_grid_payload_recovers_gracefully'
);

const futureVerRes = Schemas.deserializeGameState(JSON.stringify({ schemaVersion: 999, grid: m4State.grid, hero: m4State.hero }), { silent: true });
check(
  futureVerRes.ok === false &&
    futureVerRes.recovered === true &&
    /newer|unsupported/i.test(futureVerRes.reason || ''),
  'm4_future_schema_version_fails_safely_with_recovery_fallback'
);

const legacyPayload = JSON.parse(serializedV4);
delete legacyPayload.schemaVersion;
delete legacyPayload.corral.companionStance;
delete legacyPayload.hero.stSlots;
delete legacyPayload.feelSettings;
const migratedLegacyRes = Schemas.deserializeGameState(JSON.stringify(legacyPayload), { silent: true });
check(
  migratedLegacyRes.ok === true &&
    migratedLegacyRes.migrated === true &&
    migratedLegacyRes.fromVersion === 1 &&
    migratedLegacyRes.state.schemaVersion === Schemas.SAVE_SCHEMA_VERSION &&
    migratedLegacyRes.state.corral.companionStance === 'assault' &&
    Array.isArray(migratedLegacyRes.state.hero.stSlots) &&
    migratedLegacyRes.state.hero.stSlots.length === 4 &&
    migratedLegacyRes.state.grid[1][2].spirits.dryad >= 3,
  'm4_outdated_v1_save_migrates_cleanly_to_current_schema_version'
);

// 3. Asset Manifest & Preloader with Zero-Breakage Procedural Fallback Resolution
check(
  Schemas.ASSET_MANIFEST &&
    Array.isArray(Schemas.ASSET_MANIFEST.backgrounds) &&
    Schemas.ASSET_MANIFEST.backgrounds.length >= 12 &&
    Array.isArray(Schemas.ASSET_MANIFEST.sprites) &&
    Array.isArray(Schemas.ASSET_MANIFEST.audio) &&
    Schemas.ASSET_MANIFEST.audio.length >= 4 &&
    typeof AssetLoader === 'function',
  'm4_defines_asset_manifest_and_asset_loader'
);

const testLoader = new AssetLoader({
  imageLoader: async (src) => {
    if (src.includes('whispering_woods')) return { naturalWidth: 960, naturalHeight: 480, complete: true, src };
    throw new Error('404 Not Found');
  },
  audioProber: async (src) => src.endsWith('bgm_overworld.mp3'),
});

await testLoader.preload({
  backgrounds: [
    { id: 'bg_ok', src: 'assets/backgrounds/whispering_woods.jpg' },
  ],
  sprites: [
    { id: 'sprite_missing', src: 'assets/sprites/missing_hero.png', optional: true },
  ],
  audio: [
    { id: 'bgm_overworld', sources: ['assets/audio/bgm_overworld.ogg', 'assets/audio/bgm_overworld.mp3'], kind: 'bgm', optional: true },
    { id: 'bgm_boss', sources: ['assets/audio/bgm_boss.ogg'], kind: 'bgm', optional: true },
  ],
});

const loadedBg = testLoader.resolveWithFallback('bg_ok', () => 'procedural-bg');
const missingSprite = testLoader.resolveWithFallback('sprite_missing', () => 'procedural-hero');
const loadedBgm = testLoader.getAudioUrl('bgm_overworld');
const missingBgm = testLoader.getAudioUrl('bgm_boss');
const summary = testLoader.getSummary();

check(
  loadedBg.source === 'asset' &&
    loadedBg.value.naturalWidth === 960 &&
    missingSprite.source === 'procedural' &&
    missingSprite.value === 'procedural-hero' &&
    loadedBgm === 'assets/audio/bgm_overworld.mp3' &&
    missingBgm === null &&
    summary.loaded === 2 &&
    summary.fallbacks === 2 &&
    summary.total === 4,
  'm4_asset_loader_resolves_available_assets_and_falls_back_cleanly_when_missing'
);

// 4. Audio Settings Persistence (Master/Music/SFX/Mute) & 4-State Dynamic BGM Crossfade
const mockStore = {};
sandbox.localStorage = {
  getItem: (k) => (k in mockStore ? mockStore[k] : null),
  setItem: (k, v) => { mockStore[k] = String(v); },
  removeItem: (k) => { delete mockStore[k]; },
};
const m4Audio = new StorybookAudio();
m4Audio.setMasterVolume(0.75);
m4Audio.setMusicVolume(0.6);
m4Audio.setSfxVolume(0.9);
m4Audio.muted = true;
m4Audio.saveAudioSettings();

const m4AudioReloaded = new StorybookAudio();
m4AudioReloaded.loadAudioSettings();
check(
  Math.abs(m4AudioReloaded.masterVolume - 0.75) < 0.01 &&
    Math.abs(m4AudioReloaded.musicVolume - 0.6) < 0.01 &&
    Math.abs(m4AudioReloaded.sfxVolume - 0.9) < 0.01 &&
    m4AudioReloaded.muted === true,
  'm4_audio_settings_persist_and_restore_from_local_storage'
);

m4AudioReloaded.muted = false;
m4AudioReloaded.crossfadeBgm('overworld', 0.4);
const mode1 = m4AudioReloaded.bgmMode;
m4AudioReloaded.crossfadeBgm('town', 0.4);
const mode2 = m4AudioReloaded.bgmMode;
m4AudioReloaded.crossfadeBgm('combat', 0.4);
const mode3 = m4AudioReloaded.bgmMode;
m4AudioReloaded.crossfadeBgm('boss', 0.4);
const mode4 = m4AudioReloaded.bgmMode;
check(
  mode1 === 'overworld' && mode2 === 'town' && mode3 === 'combat' && mode4 === 'boss',
  'm4_audio_crossfades_across_overworld_town_combat_and_boss_states'
);

// 5. Floating Damage Number Color-Coding (Normal White, Weakness Gold/Large, Resisted Gray, Heal Emerald) & Stance Persistence
const styleNormal = Combat25D.getHitNumberStyle('normal');
const styleWeak = Combat25D.getHitNumberStyle('weakness');
const styleResist = Combat25D.getHitNumberStyle('resisted');
const styleHeal = Combat25D.getHitNumberStyle('heal');
check(
  styleNormal.color === '#fffdf5' &&
    styleWeak.color === '#ffd166' &&
    styleWeak.scale > styleNormal.scale &&
    styleResist.color === '#b0b8c1' &&
    styleHeal.color === '#4ade80',
  'm4_floating_damage_number_styles_match_storybook_hit_type_palette'
);

const m4Combat = new Combat25D({
  encounterId: 'cinder_market_alley',
  tileModifiers: { enemyHpMult: 1, enemyAtkMult: 1, lootBonusPct: 0, dominantElement: 'fire' },
  heroStats: { ...LandMake.getEffectiveHeroStats(m4State), infusedElement: 'water' },
  hero: m4State.hero,
  corral: m4State.corral,
});
check(m4Combat.allyStance === 'guard', 'm4_combat_restores_persisted_companion_stance');
m4Combat.setAllyStance('looter');
check(m4State.corral.companionStance === 'looter', 'm4_changing_companion_stance_persists_to_corral_state');

const fireImp = m4Combat.enemies.find((e) => e.element === 'fire');
if (fireImp) {
  m4Combat.floatingTexts = [];
  m4Combat._damageEnemy(fireImp, 20, 1, false, false);
  const weakPop = m4Combat.floatingTexts.find((ft) => ft.hitType === 'weakness');
  check(Boolean(weakPop) && weakPop.color === '#ffd166' && weakPop.scale > 1.15, 'm4_elemental_weakness_hit_spawns_large_gold_damage_number');

  // Same-element (fire vs fire) spawns muted gray resisted damage number!
  m4Combat.heroStats.infusedElement = 'fire';
  m4Combat.floatingTexts = [];
  m4Combat._damageEnemy(fireImp, 20, 1, false, false);
  const resistPop = m4Combat.floatingTexts.find((ft) => ft.hitType === 'resisted');
  check(Boolean(resistPop) && resistPop.color === '#b0b8c1', 'm4_elemental_resistance_hit_spawns_muted_gray_damage_number');
}

// 6. Dynamic Controls Reference (Keyboard vs Gamepad auto-switching)
const kbRef = GamepadUI.getControlsReference('keyboard', 'xbox', GamepadUI.createDefaultSettings());
const gpRef = GamepadUI.getControlsReference('gamepad', 'playstation', GamepadUI.createDefaultSettings());
check(
  kbRef.device === 'keyboard' &&
    kbRef.rows.some((r) => r.prompt.includes('W A S D')) &&
    kbRef.rows.some((r) => r.prompt.includes('Esc')) &&
    gpRef.device === 'gamepad' &&
    gpRef.rows.some((r) => r.prompt.includes('✕') || r.prompt.includes('□') || r.prompt.includes('Cross')) &&
    gpRef.rows.some((r) => /Options|Start|Menu/i.test(r.prompt)),
  'm4_controls_reference_adapts_dynamically_between_keyboard_and_gamepad_families'
);

// Modular Helper Unit Tests (combat_tuning.js, world_scaling.js, tempering_math.js, companion_sync.js)
// 1. CombatTuning: Z-lane boundaries, melee hitbox, attack phases, single & Spark Chain unlocks, drop magnet & pitch step
check(
  CombatTuning.isWithinZLane(360, 386) === true &&
    CombatTuning.isWithinZLane(360, 386.1) === false,
  'combat_tuning_z_lane_exact_boundary'
);
check(
  CombatTuning.checkMeleeHitbox({ x: 100, z: 360, facing: 1 }, { x: 150, z: 375 }, 60) === true &&
    CombatTuning.checkMeleeHitbox({ x: 100, z: 360, facing: -1 }, { x: 150, z: 360 }, 60) === false &&
    CombatTuning.checkMeleeHitbox({ x: 100, z: 360, facing: 1 }, { x: 86, z: 360 }, 60) === true &&
    CombatTuning.checkMeleeHitbox({ x: 100, z: 360, facing: 1 }, { x: 150, z: 390 }, 60) === false,
  'combat_tuning_melee_hitbox_facing_rear_and_lane_checks'
);
const qSpec = CombatTuning.buildQuickAttackSpec(1, 1.0);
const qFinSpec = CombatTuning.buildQuickAttackSpec(3, 1.0);
const hSpec = CombatTuning.buildHeavyAttackSpec(false, 1.0);
const hChgSpec = CombatTuning.buildHeavyAttackSpec(true, 1.0);
check(
  qFinSpec.recovery > qSpec.recovery &&
    hSpec.startup > qSpec.startup &&
    hChgSpec.startup < hSpec.startup &&
    CombatTuning.getAttackPhase(0.01, hSpec) === 'startup' &&
    CombatTuning.getAttackPhase(hSpec.startup + 0.01, hSpec) === 'active' &&
    CombatTuning.getAttackPhase(hSpec.startup + hSpec.active + 0.01, hSpec) === 'recovery',
  'combat_tuning_attack_specs_and_phase_transitions'
);
const spSingle = CombatTuning.evaluateAbilitySpark('lunge', { lunge: 3 }, []);
const spDup = CombatTuning.evaluateAbilitySpark('lunge', { lunge: 3 }, ['rising_crush']);
const spChain = CombatTuning.evaluateAbilitySpark('jump', { lunge: 2, jump: 2 }, ['rising_crush']);
check(
  spSingle && spSingle.st.id === 'rising_crush' && !spSingle.isChain &&
    spDup === null &&
    spChain && spChain.st.id === 'dragon_dive' && spChain.isChain,
  'combat_tuning_evaluate_ability_spark_single_dedup_and_chain'
);
const magOut = CombatTuning.computeDropMagnetVector({ x: 0, z: 0 }, 200, 0, 120, 0.016);
const magIn = CombatTuning.computeDropMagnetVector({ x: 0, z: 0 }, 60, 0, 120, 0.016);
check(
  magOut.magnetized === false && magOut.dx === 0 &&
    magIn.magnetized === true && magIn.dx > 0,
  'combat_tuning_drop_magnet_vector_radius_and_direction'
);
const pStep1 = CombatTuning.advanceRisingPitchStep(0);
const pStepMax = CombatTuning.advanceRisingPitchStep(CombatTuning.COMBAT_TUNING.drops.maxPitchStep);
check(
  pStep1.playStep === 0 && pStep1.nextStep === 1 &&
    pStepMax.nextStep === CombatTuning.COMBAT_TUNING.drops.maxPitchStep,
  'combat_tuning_rising_pitch_step_increments_and_clamps'
);
check(
  Schemas.COMBAT_TUNING === CombatTuning.COMBAT_TUNING &&
    Schemas.EQUIPABLE_ABILITIES === CombatTuning.EQUIPABLE_ABILITIES &&
    Schemas.SPECIAL_TECHNIQUES === CombatTuning.SPECIAL_TECHNIQUES,
  'schemas_reexports_combat_tuning_tables_by_reference'
);

// 2. WorldScaling: distance from Home, tiers, tile modifiers, placement preview & Spirit Coin harvest
const wsPlaced = { mailbox: { col: 1, row: 1 } };
check(
  WorldScaling.getDistanceFromHome(wsPlaced, 1, 1) === 0 &&
    WorldScaling.getDistanceFromHome(wsPlaced, 4, 3) === 5 &&
    WorldScaling.getDifficultyTierMeta(1, 4).shortBadge === 'T1' &&
    WorldScaling.getDifficultyTierMeta(2, 4).shortBadge === 'T2' &&
    WorldScaling.getDifficultyTierMeta(4, 4).shortBadge === 'T3',
  'world_scaling_distance_and_difficulty_tiers'
);
const wsModFar = WorldScaling.computeTileModifiers(
  { earth: 1, fire: 4, water: 0, wind: 0, light: 1, dark: 3 },
  { sala: 4, shade: 3, aura: 2 },
  4
);
check(
  wsModFar.enemyLevel === 9 &&
    wsModFar.dangerTier === 3 &&
    wsModFar.rareDropBonusPct === 4 * 12 + 5 * 4 &&
    wsModFar.tierLabel === 'Tier III · Abyssal',
  'world_scaling_compute_tile_modifiers_scales_tier_level_and_rare_drops'
);
const modPrevState = LandMake.createInitialGameState();
LandMake.placeArtifact(modPrevState, 'mailbox', 0, 0);
LandMake.placeArtifact(modPrevState, 'mossy_stone', 1, 0);
modPrevState.inventoryArtifacts.push('flame_crystal', 'sunken_bell', 'amber_harp');
LandMake.placeArtifact(modPrevState, 'flame_crystal', 2, 0);
LandMake.placeArtifact(modPrevState, 'sunken_bell', 3, 0);
const modPrev = LandMake.previewArtifactPlacement(modPrevState, 'amber_harp', 4, 0);
check(
  modPrev.ok &&
    modPrev.distanceScaling &&
    modPrev.distanceScaling.distance === 4 &&
    modPrev.distanceScaling.shortBadge === 'T3',
  'land_make_preview_surfaces_distance_scaling_tier'
);
check(
  WorldScaling.computeSpiritCoinHarvest({ totalMana: 6 }, true, false).coins === 1 &&
    WorldScaling.computeSpiritCoinHarvest({ totalMana: 9 }, true, false).coins === 2 &&
    WorldScaling.computeSpiritCoinHarvest({ totalMana: 7 }, false, false).kind === 'ambient_mana' &&
    WorldScaling.computeSpiritCoinHarvest({ totalMana: 7 }, false, true).coins === 0 &&
    WorldScaling.computeSpiritCoinHarvest({ totalMana: 3 }, false, false).coins === 0,
  'world_scaling_spirit_coin_harvest_charm_bonus_and_ambient_coax'
);

// 3. TemperingMath: Mystic Card queue, elemental weakness amplification & 0.78x resistance
const tmPush = TemperingMath.pushMysticCard(['a', 'b', 'c'], 'd', 3);
check(
  tmPush.evicted === 'a' && tmPush.queue.length === 3 && tmPush.queue[2] === 'd',
  'tempering_math_push_evicts_oldest_card'
);
const tmSum = TemperingMath.summarizeCardBonuses(['ocean_spirit', 'pixie'], Schemas.MYSTIC_CARDS, 'water');
check(
  tmSum.matchingElementCount === 1 && Math.abs(tmSum.weaknessMult - 1.37) < 0.001,
  'tempering_math_matching_element_boosts_weakness_multiplier'
);
const tmWeak = TemperingMath.computeElementalWeaknessDamage(20, 'water', 'fire', Schemas.ELEMENT_COUNTERS, tmSum.weaknessMult, false);
const tmRes = TemperingMath.computeElementalWeaknessDamage(20, 'water', 'water', Schemas.ELEMENT_COUNTERS, tmSum.weaknessMult, false);
const tmDummy = TemperingMath.computeElementalWeaknessDamage(20, 'water', 'water', Schemas.ELEMENT_COUNTERS, tmSum.weaknessMult, true);
check(
  tmWeak.isWeakness && tmWeak.damage === 27 &&
    tmRes.isResisted && tmRes.damage === 16 &&
    !tmDummy.isResisted && tmDummy.damage === 20,
  'tempering_math_computes_amplified_weakness_and_resistance_damage'
);

const coinState = LandMake.createInitialGameState();
coinState.spiritCoins = 2;
const coinSlot = LandMake.slotMysticCard(coinState, 'ocean_spirit', 25, { useSpiritCoin: true });
check(
  coinSlot.ok &&
    coinSlot.costKind === 'spirit_coin' &&
    coinState.spiritCoins === 1 &&
    coinState.hero.weapon.infusedElement === 'water' &&
    Math.abs(LandMake.getEffectiveHeroStats(coinState).weaknessMult - 1.37) < 0.001,
  'slot_mystic_card_spends_spirit_coin_shifts_affinity_and_boosts_weakness'
);
const coinFight = new Combat25D({
  encounterId: 'cinder_market_plaza',
  tileModifiers: { enemyHpMult: 1, enemyAtkMult: 1, lootBonusPct: 10, totalMana: 8, dominantElement: 'water' },
  heroStats: LandMake.getEffectiveHeroStats(coinState),
  hero: coinState.hero,
  corral: coinState.corral,
});
const fireFoe = coinFight.enemies.find((e) => e.element === 'fire');
const fireHpPre = fireFoe.hp;
coinFight._damageEnemy(fireFoe, 20, 1, false, true);
check(fireHpPre - fireFoe.hp === 27, 'combat_applies_mystic_card_amplified_weakness_damage');

coinFight.player.st = 50;
coinFight.manaSpirit = null;
const coinsBeforeInst = coinFight.collectedLoot.spiritCoins || 0;
check(
  coinFight.triggerInstrument() && coinFight.collectedLoot.spiritCoins === coinsBeforeInst + 1 && coinFight.ambientSpiritHarvested === true,
  'mana_instrument_coaxes_ambient_spirit_coin_on_high_mana_tile'
);

// 4. CompanionSync: stances, damage scaling, species barks & ST/Heavy sync follow-ups
check(
  CompanionSync.normalizeStance('aggressive') === 'assault' &&
    CompanionSync.normalizeStance('defensive') === 'guard' &&
    CompanionSync.normalizeStance('support') === 'looter' &&
    CompanionSync.cycleStance('assault').next === 'guard' &&
    CompanionSync.computeSyncFollowUpDamage(10, 'special_tech', 'assault') > CompanionSync.computeSyncFollowUpDamage(10, 'heavy_knockback', 'guard') &&
    CompanionSync.getSyncFollowUpBark('rabite', 'special_tech', 'assault').text.includes('Poyo') &&
    CompanionSync.getSyncFollowUpBark('polter_box', 'heavy_knockback', 'assault').text.includes('Mine now') &&
    CompanionSync.getSyncFollowUpBark('land_dragon', 'special_tech', 'assault').text.includes('Wyrmfire'),
  'companion_sync_stance_damage_and_species_barks'
);
coinFight.player.st = 100;
coinFight.player.state = 'idle';
coinFight.companion.downed = false;
coinFight.companion.syncCd = 0;
const stSyncTarget = coinFight.enemies.find((e) => e.hp > 0);
stSyncTarget.hp = 250;
stSyncTarget.maxHp = 250;
coinFight.player.x = stSyncTarget.x - 40;
coinFight.player.z = stSyncTarget.z;
const syncPre = coinFight.stats.companionSyncFollowUps;
coinFight.triggerSpecialTechnique();
check(
  coinFight.stats.companionSyncFollowUps === syncPre + 1 && Boolean(coinFight.lastCompanionBark),
  'special_technique_triggers_companion_sync_follow_up_with_bark'
);
coinFight.player.invuln = 99;
const kbTarget = coinFight.enemies.find((e) => e.hp > 0);
if (kbTarget) {
  kbTarget.hp = 200;
  kbTarget.maxHp = 200;
  coinFight._damageEnemy(kbTarget, 15, 1, true, false);
  check(
    coinFight.companionSyncWindow && coinFight.companionSyncWindow.targetId === kbTarget.id,
    'heavy_attack_opens_companion_sync_window'
  );
}
const modPadLbls = GamepadUI.getAbilityHudLabels('xbox', GamepadUI.createDefaultSettings());
check(
  Boolean(modPadLbls.instrument) && modPadLbls.stance === 'R-Stick ↓',
  'gamepad_ability_hud_labels_expose_instrument_and_stance'
);

// 5. Milestone 4 Modularization & Regression Tests (save_schema.js & asset_loader.js)
check(
  SaveSchema.normalizePersistedStance('looter') === 'looter' &&
    SaveSchema.normalizePersistedStance('support') === 'looter' &&
    SaveSchema.normalizePersistedStance('defensive') === 'guard' &&
    SaveSchema.normalizePersistedStance('unknown') === 'assault',
  'save_schema_normalizes_persisted_companion_stances'
);

const looterSave = LandMake.createInitialGameState();
looterSave.gold = 777;
looterSave.hero.level = 5;
looterSave.corral.companionStance = 'looter';
LandMake.placeArtifact(looterSave, 'mailbox', 1, 1);
const looterJson = LandMake.serializeGameState(looterSave);
const looterRestored = LandMake.deserializeGameState(looterJson, { silent: true });
check(
  looterRestored.ok && looterRestored.state.corral.companionStance === 'looter',
  'save_schema_preserves_looter_support_stance_across_round_trip'
);

const saveSum = SaveSchema.summarizeSavePayload(looterJson, Schemas.SAVE_SCHEMA_VERSION);
const futurePayload = JSON.parse(looterJson);
futurePayload.schemaVersion = 99;
check(
  saveSum &&
    saveSum.gold === 777 &&
    saveSum.level === 5 &&
    saveSum.placedLands === 1 &&
    SaveSchema.summarizeSavePayload('{broken', Schemas.SAVE_SCHEMA_VERSION) === null &&
    SaveSchema.summarizeSavePayload(JSON.stringify(futurePayload), Schemas.SAVE_SCHEMA_VERSION) === null,
  'save_schema_summarize_payload_reads_top_level_gold_and_rejects_corrupt_or_future'
);

check(
  AssetLoader === sandbox.LOM.SpritesLoM.AssetLoader &&
    sandbox.LOM.Assets === sandbox.LOM.SpritesLoM.assets,
  'sprites_lom_reexports_extracted_asset_loader_by_reference'
);

// 6. Milestone 3 Replayability Tests: Weapon Styles & ST Trees, Seed Orchard & Pet Personalities,
// Story Arcs & Secret Encounters, Boss Phase 2 Elemental Shifts, and Save Schema v4 -> v5 Migration!
const glQuick = WeaponStyles.buildStyledQuickSpec('gloves', 1, 1.0, CombatTuning.COMBAT_TUNING);
const hmQuick = WeaponStyles.buildStyledQuickSpec('hammer', 1, 1.0, CombatTuning.COMBAT_TUNING);
check(
  glQuick.startup < hmQuick.startup &&
    glQuick.recovery < hmQuick.recovery &&
    WeaponStyles.getWeaponSTTree('gloves', Schemas.SPECIAL_TECHNIQUES).length === 3 &&
    WeaponStyles.getWeaponSTTree('spear', Schemas.SPECIAL_TECHNIQUES).length === 2,
  'm3_weapon_styles_differentiate_frame_data_and_st_trees'
);

const wsSparkState = LandMake.createInitialGameState();
LandMake.switchWeaponClass(wsSparkState, 'gloves');
const wsCombat = new Combat25D({
  encounterId: 'whispering_woods_glade',
  tileModifiers: { enemyHpMult: 1, enemyAtkMult: 1, lootBonusPct: 0, totalMana: 5, dominantElement: 'light' },
  heroStats: LandMake.getEffectiveHeroStats(wsSparkState),
  hero: wsSparkState.hero,
  corral: wsSparkState.corral,
});
wsCombat.recordAbilityUse('backflip');
const sparkedKick = wsCombat.recordAbilityUse('backflip');
check(
  sparkedKick && sparkedKick.id === 'whirlwind_kick' && wsCombat.unlockedSTs.includes('whirlwind_kick'),
  'm3_gloves_backflip_2x_sparks_whirlwind_kick'
);
wsCombat.player.st = 100;
wsCombat.player.state = 'idle';
const wkTarget = wsCombat.enemies[0];
wkTarget.hp = 200;
wkTarget.maxHp = 200;
wsCombat.player.x = wkTarget.x - 40;
wsCombat.player.z = wkTarget.z;
check(
  wsCombat.triggerSpecialTechnique() && wkTarget.hp < 200 && wkTarget.state === 'stun',
  'm3_executes_whirlwind_kick_weapon_style_st'
);

// Spear + Lunge 2x -> Skewer Comet
LandMake.switchWeaponClass(wsSparkState, 'spear');
wsCombat.updateHeroStats(LandMake.getEffectiveHeroStats(wsSparkState));
wsCombat.recordAbilityUse('lunge');
const sparkedComet = wsCombat.recordAbilityUse('lunge');
check(
  sparkedComet && sparkedComet.id === 'skewer_comet' && wsCombat.getActiveSTDef().id === 'skewer_comet',
  'm3_spear_lunge_2x_sparks_skewer_comet'
);

// Orchard Seed Planting, Per-Dungeon Growth, Harvest & Pet Personality Raising
const farmState = LandMake.createInitialGameState();
LandMake.placeArtifact(farmState, 'mailbox', 2, 2);
LandMake.placeArtifact(farmState, 'mossy_stone', 3, 2);
check(LandMake.plantOrchardSeed(farmState, 0, 'round_seed').ok, 'm3_plants_round_seed_in_orchard_plot_0');
check(!LandMake.harvestOrchardPlot(farmState, 0).ok, 'm3_rejects_unripe_orchard_plot_harvest');
LandMake.completeEncounter(farmState, 'mossy_stone', { gold: 20, materials: {}, essences: {} });
check(farmState.orchard.plots[0].stage === 1, 'm3_completing_dungeon_advances_orchard_plot_stage');
LandMake.completeEncounter(farmState, 'mossy_stone', { gold: 20, materials: {}, essences: {} });
const harvPlot = LandMake.harvestOrchardPlot(farmState, 0);
check(
  harvPlot.ok && harvPlot.produceDef.id === 'dialaurel' && farmState.orchard.produceBag.dialaurel >= 2,
  'm3_harvesting_ripe_plot_yields_dialaurel_produce'
);
const baseFollow = CompanionSync.computeSyncFollowUpDamage(12, 'special_tech', 'assault');
const fedRes = LandMake.feedProduceToPet(farmState, 'dialaurel');
const petTraits = HomeWorkshops.summarizePetPersonalityBonuses(farmState.corral);
const boostFollow = CompanionSync.computeSyncFollowUpDamage(12, 'special_tech', 'assault', petTraits);
check(
  fedRes.ok &&
    fedRes.dominantTrait === 'aggressive' &&
    petTraits.atkBonus === 2 &&
    boostFollow > baseFollow,
  'm3_feeding_dialaurel_shifts_pet_personality_and_boosts_sync_follow_up'
);

// Story Arcs & Secret Encounters
const arcState = LandMake.createInitialGameState();
arcState.completedQuests = [
  'teapots_lost_whistle',
  'embers_of_peddler_pip',
  'frogs_of_the_silver_bell',
  'ballad_of_the_faerie_bard',
  'duel_of_thornspire',
];
const goldPreArc = arcState.gold;
const newlyDoneArcs = LandMake.evaluateStoryArcs(arcState);
check(
  newlyDoneArcs.length === 1 &&
    newlyDoneArcs[0].id === 'faerie_rose_arc' &&
    arcState.completedArcs.includes('faerie_rose_arc') &&
    arcState.gold === goldPreArc + 150,
  'm3_story_arc_completion_grants_finale_reward_and_tracks_progress'
);
arcState.activeResonances = ['star_cathedral'];
const secUnlocked = LandMake.evaluateSecretEncounters(arcState);
check(
  secUnlocked.some((s) => s.id === 'prismatic_mana_convergence') &&
    arcState.unlockedSecretEncounters.includes('prismatic_mana_convergence'),
  'm3_resonance_gates_unlock_secret_encounters'
);

// Boss Phase 2 Elemental Shifts
const shiftBoss = new Combat25D({
  encounterId: 'thornspire_boss_hall',
  tileModifiers: { enemyHpMult: 1, enemyAtkMult: 1, lootBonusPct: 0, totalMana: 5, dominantElement: 'dark' },
  heroStats: LandMake.getEffectiveHeroStats(wsSparkState),
  hero: wsSparkState.hero,
  corral: wsSparkState.corral,
});
const bramb = shiftBoss.getActiveBoss();
const preShiftEl = bramb.element;
shiftBoss._damageEnemy(bramb, Math.ceil(bramb.maxHp * 0.55), 1, true, false);
check(
  bramb.phase === 2 && preShiftEl === 'dark' && bramb.element === 'fire' && shiftBoss.specialBannerText.includes('FLAME SHIFT'),
  'm3_boss_phase_2_shifts_element_and_updates_banner'
);

// Save Schema v4 -> v5 Migration
const v4Payload = JSON.parse(LandMake.serializeGameState(farmState));
v4Payload.schemaVersion = 4;
delete v4Payload.orchard.plots;
delete v4Payload.orchard.seeds;
delete v4Payload.orchard.produceBag;
delete v4Payload.corral.personality;
delete v4Payload.corral.traitBonuses;
delete v4Payload.completedArcs;
delete v4Payload.unlockedSecretEncounters;
const v5Mig = LandMake.deserializeGameState(JSON.stringify(v4Payload), { silent: true });
check(
  v5Mig.ok &&
    v5Mig.migrated === true &&
    v5Mig.fromVersion === 4 &&
    v5Mig.state.schemaVersion === 7 &&
    Array.isArray(v5Mig.state.orchard.plots) &&
    v5Mig.state.orchard.plots.length === 3 &&
    typeof v5Mig.state.orchard.seeds === 'object' &&
    typeof v5Mig.state.corral.personality === 'object' &&
    Array.isArray(v5Mig.state.completedArcs) &&
    Array.isArray(v5Mig.state.unlockedSecretEncounters) &&
    v5Mig.state.expeditionDepth === 'deep' &&
    v5Mig.state.worldTier === 1,
  'm3_save_schema_v4_migrates_cleanly_to_v6_with_orchard_corral_arcs_and_saga'
);

// 7. Grand Saga Expansion Tests: 24 Lands, 30 Quests, 6 Arcs, 33 Enemies/Bosses,
// 4/6-Room Expeditions, World Tiers I-IV, Lv.50 Hero / Lv.10 Mastery & 8-Boss Mythic Gauntlet!
check(
  Object.keys(Schemas.ARTIFACTS).length === 36 &&
    Schemas.QUESTS.length === 100 &&
    StoryArcs.STORY_ARCS.length === 20 &&
    StoryArcs.SECRET_ENCOUNTERS.length === 16 &&
    Schemas.WORLD_RESONANCES.length === 26 &&
    Object.keys(Schemas.ENEMIES).length === 65 &&
    Schemas.ENCOUNTERS.mythic_boss_rush.waves.length === 8 &&
    Schemas.ENCOUNTERS.pantheon_boss_rush.waves.length === 12 &&
    Schemas.ENCOUNTERS.eternal_20_boss_rush.waves.length === 20,
  'grand_chronicle_merges_36_lands_100_quests_20_arcs_65_enemies_and_20_boss_gauntlet'
);
check(
  Object.values(GrandChronicle.CHRONICLE_ENEMIES).every((e) => typeof e.maxHp === 'number' && e.maxHp > 0 && Boolean(Schemas.MATERIALS[e.drops.material]) && Boolean(Schemas.ELEMENT_META[e.drops.essence])) &&
    WeaponStyles.getBossPhaseShift('infinite_mana_emperor', 3).element === 'dark',
  'grand_chronicle_enemies_drops_and_phase_shifts_are_valid'
);

// Full DAG Reachability Proof: 36/36 Artifacts & 55/55 Quests reachable from starter state!
{
  const owned = new Set(LandMake.createInitialGameState().inventoryArtifacts);
  const doneQuests = new Set();
  let progressed = true;
  while (progressed) {
    progressed = false;
    for (const q of Schemas.QUESTS) {
      if (doneQuests.has(q.id)) continue;
      const reqs = (q.trigger && q.trigger.requiredArtifacts) || [];
      if (reqs.every((id) => owned.has(id))) {
        doneQuests.add(q.id);
        progressed = true;
        if (q.rewards && q.rewards.artifactId) owned.add(q.rewards.artifactId);
      }
    }
  }
  check(
    owned.size === Object.keys(Schemas.ARTIFACTS).length && doneQuests.size === Schemas.QUESTS.length,
    `full_dag_reachability_all_${owned.size}_artifacts_and_${doneQuests.size}_quests_unlocked`
  );
}

check(
  Object.values(SagaEpilogue.SAGA_EPILOGUE_ARTIFACTS).every((a) => Boolean(Schemas.ENCOUNTERS[a.encounterId] && a.bgImage && a.iconImg)) &&
    Object.values(SagaEpilogue.SAGA_EPILOGUE_ENEMIES).every((e) => typeof e.maxHp === 'number' && e.maxHp > 0 && Boolean(Schemas.MATERIALS[e.drops.material]) && Boolean(Schemas.ELEMENT_META[e.drops.essence])),
  'saga_epilogue_all_artifacts_encounters_and_enemies_are_valid'
);

// Every Saga Artifact references valid encounterId & every Saga Enemy has numeric maxHp/atk/valid drops
check(
  Object.values(SagaExpansion.SAGA_ARTIFACTS).every((a) => Boolean(Schemas.ENCOUNTERS[a.encounterId] && a.bgImage && a.iconImg)) &&
    Object.values(SagaExpansion.SAGA_ENEMIES).every((e) => typeof e.maxHp === 'number' && e.maxHp > 0 && Boolean(Schemas.MATERIALS[e.drops.material]) && Boolean(Schemas.ELEMENT_META[e.drops.essence])),
  'saga_expansion_all_artifacts_encounters_and_enemies_are_valid'
);

// Expedition Depth Wave Expansion
const baseEnc = Schemas.ENCOUNTERS.whispering_woods_glade;
const bossEnc = Schemas.ENCOUNTERS.thornspire_boss_hall;
check(
  DungeonExpeditions.expandEncounterWaves(baseEnc, { expeditionDepth: 'classic' }).length === baseEnc.waves.length &&
    DungeonExpeditions.expandEncounterWaves(baseEnc, { expeditionDepth: 'standard' }).length === 4 &&
    DungeonExpeditions.expandEncounterWaves(baseEnc, { expeditionDepth: 'deep' }).length === 6 &&
    DungeonExpeditions.expandEncounterWaves(baseEnc, { expeditionDepth: 'abyssal' }).length === 10 &&
    DungeonExpeditions.expandEncounterWaves(baseEnc, { expeditionDepth: 'odyssey' }).length === 14 &&
    DungeonExpeditions.expandEncounterWaves(baseEnc, { expeditionDepth: 'eternal' }).length === 20 &&
    DungeonExpeditions.expandEncounterWaves(bossEnc, { expeditionDepth: 'standard' }).length === 3 &&
    DungeonExpeditions.expandEncounterWaves(bossEnc, { expeditionDepth: 'deep' }).length === 5 &&
    DungeonExpeditions.expandEncounterWaves(bossEnc, { expeditionDepth: 'abyssal' }).length === 8 &&
    DungeonExpeditions.expandEncounterWaves(bossEnc, { expeditionDepth: 'odyssey' }).length === 11 &&
    DungeonExpeditions.expandEncounterWaves(bossEnc, { expeditionDepth: 'eternal' }).length === 16,
  'dungeon_expeditions_expands_normal_and_boss_encounters_up_to_20_rooms'
);

// New Boss Phase 2/3 Elemental Shifts
check(
  WeaponStyles.getBossPhaseShift('crystal_wyrm_veloria', 2).element === 'water' &&
    WeaponStyles.getBossPhaseShift('flame_abbot_ignis', 2).element === 'light' &&
    WeaponStyles.getBossPhaseShift('dread_lord_malakor', 2).element === 'fire' &&
    WeaponStyles.getBossPhaseShift('dread_lord_malakor', 3).element === 'dark' &&
    WeaponStyles.getBossPhaseShift('mirror_phantom_noir', 2).element === 'wind' &&
    WeaponStyles.getBossPhaseShift('seraphina_mana_avatar', 2).element === 'fire' &&
    WeaponStyles.getBossPhaseShift('seraphina_mana_avatar', 3).element === 'dark' &&
    WeaponStyles.getBossPhaseShift('chrono_sphinx_aeon', 2).element === 'wind' &&
    WeaponStyles.getBossPhaseShift('abyssal_kraken_thalassa', 3).element === 'wind' &&
    WeaponStyles.getBossPhaseShift('eclipse_empress_nyx', 2).element === 'fire' &&
    WeaponStyles.getBossPhaseShift('mana_sovereign_radiance', 3).element === 'dark',
  'saga_bosses_have_distinct_phase_2_and_3_elemental_shifts'
);

// Lv.200 Hero Cap, Lv.25 Weapon Mastery Cap, World Tiers I-X, Eternal 20-Room Odyssey & World Cycle NG+!
const capState = LandMake.createInitialGameState();
check(capState.expeditionDepth === 'deep' && capState.worldCycle === 1, 'new_game_defaults_to_deep_6_room_and_cycle_1');
LandMake.addHeroXp(capState, 10000000);
LandMake.addWeaponMasteryXp(capState, 'sword', 3500);
check(
  capState.hero.level === 200 && LandMake.getWeaponMasteryLevel(capState, 'sword') === 25,
  'grand_chronicle_extends_hero_cap_to_lv200_and_weapon_mastery_to_lv25'
);
check(
  DungeonExpeditions.getWorldTierMeta(6).hpMult === 4.8 &&
    DungeonExpeditions.getWorldTierMeta(10).hpMult === 15.0 &&
    DungeonExpeditions.getWorldTierMeta(10).rewardMult === 15.0,
  'world_tier_10_infinite_legend_scaling_is_active'
);
// Test World Cycle NG+ progression & enemy scaling
const cycRes = LandMake.startNextWorldCycle(capState);
check(
  cycRes.worldCycle === 2 && capState.worldCycle === 2 && capState.hero.level === 200 && capState.completedQuests.length === 0,
  'world_cycle_ng_plus_resets_map_and_preserves_hero_progress'
);
capState.worldCycle = 1; // reset for tier 4 baseline comparison below
const pantheon = new Combat25D({
  encounterId: 'pantheon_boss_rush',
  worldTier: 1,
  tileModifiers: { enemyHpMult: 1, enemyAtkMult: 1, lootBonusPct: 140, totalMana: 12, dominantElement: 'light' },
  heroStats: LandMake.getEffectiveHeroStats(capState),
  hero: capState.hero,
  corral: capState.corral,
});
check(pantheon.encounter.waves.length === 12 && pantheon.getActiveBoss() !== null, 'pantheon_boss_rush_has_12_boss_waves');

LandMake.cycleWorldTier(capState); // Tier 2
check(capState.worldTier === 2, 'cycles_world_tier_to_2');
const wt1Fight = new Combat25D({
  encounterId: 'fieg_snowfields_pass',
  expeditionDepth: 'deep',
  worldTier: 1,
  tileModifiers: { enemyHpMult: 1, enemyAtkMult: 1, lootBonusPct: 0, totalMana: 4, dominantElement: 'water' },
  heroStats: LandMake.getEffectiveHeroStats(capState),
  hero: capState.hero,
  corral: capState.corral,
});
const wt4Fight = new Combat25D({
  encounterId: 'fieg_snowfields_pass',
  expeditionDepth: 'deep',
  worldTier: 4,
  tileModifiers: { enemyHpMult: 1, enemyAtkMult: 1, lootBonusPct: 0, totalMana: 4, dominantElement: 'water' },
  heroStats: LandMake.getEffectiveHeroStats(capState),
  hero: capState.hero,
  corral: capState.corral,
});
check(
  wt1Fight.encounter.waves.length === 6 &&
    wt4Fight.enemies[0].maxHp > wt1Fight.enemies[0].maxHp * 2.4 &&
    wt4Fight.enemies[0].atk > wt1Fight.enemies[0].atk * 1.8,
  'deep_marathon_spawns_6_rooms_and_world_tier_4_scales_enemies'
);

// Mythic 8-Boss Gauntlet spawns cleanly!
const mythic = new Combat25D({
  encounterId: 'mythic_boss_rush',
  worldTier: 1,
  tileModifiers: { enemyHpMult: 1, enemyAtkMult: 1, lootBonusPct: 80, totalMana: 10, dominantElement: 'light' },
  heroStats: LandMake.getEffectiveHeroStats(capState),
  hero: capState.hero,
  corral: capState.corral,
});
check(mythic.encounter.waves.length === 8 && mythic.getActiveBoss() !== null, 'mythic_boss_rush_has_8_boss_waves');

// World Tier 4 + Deep Marathon reward multiplier in completeEncounter
capState.worldTier = 4;
capState.expeditionDepth = 'deep';
capState.gold = 0;
LandMake.completeEncounter(capState, 'mailbox', { gold: 100, materials: {}, essences: {} });
check(capState.gold >= Math.round(100 * 3.2 * 1.6), 'world_tier_4_and_deep_marathon_multiply_encounter_gold');

// Save Schema v5 -> v6 Migration
const v5Payload = JSON.parse(LandMake.serializeGameState(capState));
v5Payload.schemaVersion = 5;
delete v5Payload.expeditionDepth;
delete v5Payload.worldTier;
const v6Mig = LandMake.deserializeGameState(JSON.stringify(v5Payload), { silent: true });
check(
  v6Mig.ok &&
    v6Mig.migrated === true &&
    v6Mig.fromVersion === 5 &&
    v6Mig.state.schemaVersion === 7 &&
    v6Mig.state.expeditionDepth === 'standard' &&
    v6Mig.state.worldTier === 1,
  'saga_save_schema_v5_migrates_cleanly_to_v7'
);

// ==================== MILESTONE 4: INSTRUMENT MAGIC, GOLEM 3x3, NG+ MODES & CODEX ====================

// 1. Instrument Magic Mana-level scaling, Spirit Coin tuning & Wisp's Chime Boss Break
const lowManaSpell = InstrumentMagic.computeInstrumentSpell('drum', {
  tileMana: { fire: 0 },
  tuningLevel: 0,
  targetElement: 'earth',
});
const highManaSpell = InstrumentMagic.computeInstrumentSpell('drum', {
  tileMana: { fire: 5 },
  tuningLevel: 2,
  targetElement: 'earth',
});
check(
  highManaSpell.manaLevel === 5 &&
    highManaSpell.power > lowManaSpell.power * 1.9 &&
    highManaSpell.isWeaknessMatch === true &&
    highManaSpell.instantBreak === true &&
    highManaSpell.stagger > lowManaSpell.stagger * 1.5,
  'm4_instrument_magic_scales_with_room_mana_tuning_and_weakness_break'
);
const chimeState = LandMake.createInitialGameState();
chimeState.spiritCoins = 5;
const tuneRes = LandMake.tuneInstrument(chimeState, 'chime', 1);
check(
  Boolean(Schemas.INSTRUMENTS.chime) &&
    tuneRes.ok &&
    tuneRes.rank === 1 &&
    chimeState.spiritCoins === 4 &&
    InstrumentMagic.getInstrumentChordSpec('chime', 4).notes.length >= 6,
  'm4_wisps_chime_tuning_spends_spirit_coin_and_expands_chord'
);
LandMake.selectInstrument(chimeState, 'chime');
const chimeFight = new Combat25D({
  encounterId: 'thornspire_boss_hall',
  tileModifiers: { enemyHpMult: 1, enemyAtkMult: 1, lootBonusPct: 0, totalMana: 6, dominantElement: 'light' },
  tileMana: { light: 4, earth: 2 },
  instrumentTuning: chimeState.instrumentTuning,
  heroStats: LandMake.getEffectiveHeroStats(chimeState),
  hero: chimeState.hero,
  corral: chimeState.corral,
});
chimeFight._spawnWave(1);
chimeFight.player.st = 100;
const chimeBoss = chimeFight.getActiveBoss();
if (chimeBoss) {
  chimeBoss.element = 'dark'; // Wisp Light beats Dark -> instantBreak!
  chimeFight.player.x = chimeBoss.x - 160;
  chimeFight.player.z = chimeBoss.z;
  chimeFight.player.facing = 1;
}
const triggeredChime = chimeFight.triggerInstrument();
check(
  triggeredChime === true &&
    chimeFight.projectiles.some((pr) => pr.isLightBeam === true) &&
    (!chimeBoss || chimeBoss.breakTimer > 0),
  'm4_combat_instrument_chime_fires_light_beam_and_breaks_weak_boss'
);

// 2. Golem 3x3 Logic-Block Workshop, Element/Circuit Synergies & CompanionSync Profile
const gState = LandMake.createInitialGameState();
gState.golem.built = true;
gState.golem.tier = 2;
LandMake.placeGolemLogicBlock(gState, 0, 'guard_player');
LandMake.placeGolemLogicBlock(gState, 1, 'counter_sync'); // Iron Bastion Circuit!
LandMake.placeGolemLogicBlock(gState, 3, 'draw_aggro');
LandMake.placeGolemLogicBlock(gState, 4, 'heavy_slam');   // Taunt Crusher Circuit!
LandMake.placeGolemLogicBlock(gState, 6, 'flank_enemy');
LandMake.placeGolemLogicBlock(gState, 7, 'elemental_beam'); // Prism Blitz Circuit!
const compiledGrid = GolemWorkshop.compileGolemGrid(gState.golem.logicGrid);
check(
  compiledGrid.blockCount === 6 &&
    compiledGrid.hasBeam === true &&
    compiledGrid.synergies.length === 3 &&
    compiledGrid.atkBonus >= 25 &&
    compiledGrid.defBonus >= 10 &&
    compiledGrid.syncBonusMult >= 0.70,
  'm4_golem_3x3_grid_compiles_all_three_circuit_synergies'
);
const allyToggle = LandMake.setActiveAllyMode(gState, 'golem');
const allyProf = CompanionSync.compileAllyProfile(gState.corral, gState.golem, gState.activeAllyMode);
check(
  allyToggle.ok &&
    allyProf.mode === 'golem' &&
    allyProf.hasBeam === true &&
    CompanionSync.getGolemSyncBark(allyProf, 'special_tech').text.includes('SYNC'),
  'm4_golem_workshop_toggles_active_ally_mode_and_compiles_sync_profile'
);

// 3. New Game+ Difficulty Modes ("Normal", "Nightmare", "No Future") & Carry-Over Rules
const ngState = LandMake.createInitialGameState();
check(LandMake.isNewGamePlusUnlocked(ngState) === false, 'm4_ng_plus_locked_before_finale');
const lockedRes = LandMake.startNewGamePlus(ngState, 'nightmare');
check(lockedRes.ok === false, 'm4_ng_plus_rejects_start_before_finale');

ngState.finaleCleared = true;
ngState.hero.unlockedSTs = ['rising_crush', 'skewer_comet'];
ngState.hero.weapon.temperBonusAtk = 14;
ngState.bestiary = { bramble_slime: 7 };
ngState.diary.push('Cleared Mana Sanctuary!');
ngState.golem.built = true;
LandMake.placeGolemLogicBlock(ngState, 0, 'elemental_beam');
ngState.placedArtifacts = { mailbox: { col: 0, row: 0 }, mossy_stone: { col: 1, row: 0 } };
ngState.completedQuests = ['teapots_lost_whistle'];

const nfStart = LandMake.startNewGamePlus(ngState, 'no_future');
check(
  nfStart.ok === true &&
    ngState.ngPlusMode === 'no_future' &&
    ngState.ngPlusCount === 1 &&
    Object.keys(ngState.placedArtifacts).length === 0 &&
    ngState.completedQuests.length === 0 &&
    ngState.hero.unlockedSTs.includes('skewer_comet') &&
    ngState.hero.weapon.temperBonusAtk === 14 &&
    ngState.bestiary.bramble_slime === 7 &&
    ngState.golem.logicGrid[0] === 'elemental_beam' &&
    ngState.unlockedExclusiveCards.includes('eternal_mana_sovereign') &&
    ngState.masteryBadges.length >= 1 &&
    Boolean(Schemas.MYSTIC_CARDS.eternal_mana_sovereign),
  'm4_ng_plus_no_future_resets_map_and_carries_over_all_progression'
);

const ngNormFight = new Combat25D({
  encounterId: 'whispering_woods_glade',
  ngPlusMode: 'normal',
  tileModifiers: { enemyHpMult: 1, enemyAtkMult: 1, lootBonusPct: 0, totalMana: 2, dominantElement: 'earth' },
  heroStats: LandMake.getEffectiveHeroStats(ngState),
  hero: ngState.hero,
  corral: ngState.corral,
});
const ngNfFight = new Combat25D({
  encounterId: 'whispering_woods_glade',
  ngPlusMode: 'no_future',
  tileModifiers: { enemyHpMult: 1, enemyAtkMult: 1, lootBonusPct: 0, totalMana: 2, dominantElement: 'earth' },
  heroStats: LandMake.getEffectiveHeroStats(ngState),
  hero: ngState.hero,
  corral: ngState.corral,
});
check(
  ngNfFight.enemies[0].maxHp > ngNormFight.enemies[0].maxHp * 2.1 &&
    ngNfFight.enemies[0].atk > ngNormFight.enemies[0].atk * 1.7,
  'm4_ng_plus_no_future_scales_enemy_hp_and_atk'
);

// 4. Codex Data (ST Spark Tree & Bestiary Weaknesses/Stagger Tips)
const sparkCodex = CodexData.buildWeaponSparkCodex(ngState, Schemas, CombatTuning, WeaponStyles);
const bestCodex = CodexData.buildBestiaryCodex(ngState, Schemas, WeaponStyles);
const spearTree = sparkCodex.find((t) => t.weaponId === 'spear');
const slimeEntry = bestCodex.find((e) => e.id === 'bramble_slime');
check(
  sparkCodex.length === 6 &&
    Boolean(spearTree && spearTree.techniques.some((st) => st.id === 'skewer_comet' && st.unlocked)) &&
    Boolean(slimeEntry && slimeEntry.encounteredCount === 7 && slimeEntry.weaknessLabel.length > 0 && slimeEntry.staggerTip.length > 0),
  'm4_codex_builds_st_spark_trees_and_bestiary_weakness_entries'
);

// 5. Save Schema v6 -> v7 Migration
const v6Payload = JSON.parse(LandMake.serializeGameState(ngState));
v6Payload.schemaVersion = 6;
delete v6Payload.instrumentTuning;
delete v6Payload.activeAllyMode;
delete v6Payload.ngPlusMode;
delete v6Payload.ngPlusCount;
delete v6Payload.masteryBadges;
delete v6Payload.unlockedExclusiveCards;
delete v6Payload.golem.logicGrid;
const v7Mig = LandMake.deserializeGameState(JSON.stringify(v6Payload), { silent: true });
check(
  v7Mig.ok &&
    v7Mig.migrated === true &&
    v7Mig.fromVersion === 6 &&
    v7Mig.state.schemaVersion === 7 &&
    typeof v7Mig.state.instrumentTuning === 'object' &&
    v7Mig.state.instrumentTuning.chime === 0 &&
    Array.isArray(v7Mig.state.golem.logicGrid) &&
    v7Mig.state.golem.logicGrid.length === 9 &&
    v7Mig.state.activeAllyMode === 'pet' &&
    v7Mig.state.ngPlusMode === 'no_future' &&
    Array.isArray(v7Mig.state.masteryBadges) &&
    Array.isArray(v7Mig.state.unlockedExclusiveCards),
  'm4_save_schema_v6_migrates_cleanly_to_v7'
);

// --- Phase 2 & Phase 4 Verification: Smooth Ring Wheel, ST Banner Accent & Dual-Party Story Guests ---
const StoryGuests = sandbox.LOM.StoryGuests;
const SpritesLoM = sandbox.LOM.SpritesLoM;
check(Boolean(StoryGuests && StoryGuests.GUEST_IDS.length === 8), 'phase4_story_guests_catalog_has_all_8_guests');
check(
  StoryGuests.GUEST_IDS.every((id) => {
    const d = StoryGuests.getGuestDef(id);
    return Boolean(d && d.uniteArt && d.uniteArt.name && d.syncBark && d.portrait);
  }),
  'phase4_all_8_story_guests_have_unite_art_sync_bark_and_portrait'
);
check(Boolean(SpritesLoM && typeof SpritesLoM.drawStoryGuest === 'function'), 'phase4_sprites_lom_exports_drawStoryGuest');

// 1. Ring Command smooth rotational angle targets
const ringFight = new Combat25D({
  encounterId: 'whispering_woods_glade',
  heroStats: LandMake.getEffectiveHeroStats(ngState),
  hero: ngState.hero,
  corral: ngState.corral,
  orchard: ngState.orchard,
});
ringFight.toggleRingMenu();
const startAngle = ringFight.ringTargetAngle;
ringFight.spinRingMenu(1);
const spunRight = ringFight.ringTargetAngle;
ringFight.spinRingMenu(-1);
const spunBack = ringFight.ringTargetAngle;
check(
  ringFight.ringMenuOpen &&
    spunRight < startAngle &&
    Math.abs(spunBack - startAngle) < 1e-6,
  'phase2_ring_command_tracks_smooth_rotational_angle'
);
ringFight.toggleRingMenu();

// 2. ST Callout Banner sets elemental/ST accent color
ringFight.player.st = 100;
const firedSt = ringFight.triggerSpecialTechnique();
check(
  firedSt && ringFight.specialBannerTimer > 0 && typeof ringFight.specialBannerColor === 'string' && ringFight.specialBannerColor.length > 0,
  'phase2_special_tech_sets_banner_accent_color'
);

// 3. Story Guest retroactive unlock & active selection via Save Migration
const guestState = LandMake.createInitialGameState();
guestState.completedQuests.push('teapots_lost_whistle', 'embers_of_peddler_pip');
delete guestState.storyGuests;
const migratedGuest = LandMake.deserializeGameState(JSON.stringify(guestState), { silent: true });
check(
  migratedGuest.ok &&
    migratedGuest.state.storyGuests.unlocked.includes('sir_kettleton') &&
    migratedGuest.state.storyGuests.unlocked.includes('peddler_pip') &&
    migratedGuest.state.storyGuests.activeGuestId === 'sir_kettleton',
  'phase4_story_guests_unlock_retroactively_on_load'
);

// 4. Dual-Party Combat: 1 Story Guest + 1 Pet active simultaneously + Tea Heal + Fruit Revive + Bond XP
const sgProfile = LandMake.getStoryGuestProfile(migratedGuest.state);
const dualFight = new Combat25D({
  encounterId: 'whispering_woods_glade',
  heroStats: LandMake.getEffectiveHeroStats(migratedGuest.state),
  hero: migratedGuest.state.hero,
  corral: migratedGuest.state.corral,
  storyGuest: sgProfile,
  orchard: { ripeness: 100, produce: 2 },
});
check(
  Boolean(dualFight.companion && dualFight.storyGuest && dualFight.storyGuest.id === 'sir_kettleton'),
  'phase4_dual_party_runs_pet_and_story_guest_simultaneously'
);
dualFight.player.hp = 40;
dualFight.player.st = 10;
dualFight.storyGuest.supportCd = 0;
dualFight._updateStoryGuest(0.05);
check(
  dualFight.player.hp > 40 && dualFight.player.st > 10,
  'phase4_story_guest_support_ai_heals_and_restores_st'
);
dualFight.storyGuest.downed = true;
dualFight.storyGuest.hp = 0;
dualFight.useOrchardFruit();
check(
  !dualFight.storyGuest.downed && dualFight.storyGuest.hp > 0,
  'phase4_orchard_fruit_revives_downed_story_guest'
);
const xpRes = StoryGuests.awardGuestBattleXp(migratedGuest.state, 'sir_kettleton', 65);
check(
  xpRes.ok && xpRes.leveledUp && xpRes.level === 2,
  'phase4_story_guest_bond_xp_levels_up'
);
const sgRoundtrip = LandMake.deserializeGameState(LandMake.serializeGameState(migratedGuest.state), { silent: true });
check(
  sgRoundtrip.ok && sgRoundtrip.state.schemaVersion === 7 && sgRoundtrip.state.storyGuests.bondXp.sir_kettleton === 65,
  'phase5_story_guest_state_roundtrips_save_v7'
);

// 5. Retroactive unlock for all 3 new portrait-ready Guests (Captain Dune, Sister Prism, First Mate Bones)
const eightState = LandMake.createInitialGameState();
eightState.completedQuests.push('chronicles_of_sand_bard', 'weeping_stained_glass', 'ballad_of_sunken_galley');
delete eightState.storyGuests;
const eightMig = LandMake.deserializeGameState(JSON.stringify(eightState), { silent: true });
check(
  eightMig.ok &&
    eightMig.state.storyGuests.unlocked.includes('captain_dune') &&
    eightMig.state.storyGuests.unlocked.includes('sister_prism') &&
    eightMig.state.storyGuests.unlocked.includes('first_mate_bones'),
  'phase4_three_new_story_guests_unlock_retroactively'
);

// 6. Guest Synchro Link + Unique Dual-Tech Unite Art ([R]) + Sync Follow-Up + Fair Damage Cap + Hitstop Guard
LandMake.setActiveStoryGuest(eightMig.state, 'sister_prism');
const sgUniteFight = new Combat25D({
  encounterId: 'whispering_woods_glade',
  heroStats: LandMake.getEffectiveHeroStats(eightMig.state),
  hero: eightMig.state.hero,
  corral: eightMig.state.corral,
  storyGuest: LandMake.getStoryGuestProfile(eightMig.state),
});
sgUniteFight.player.x = 300;
sgUniteFight.player.z = 350;
sgUniteFight.companion.x = 760;
sgUniteFight.companion.z = 350;
sgUniteFight.storyGuest.x = 330;
sgUniteFight.storyGuest.z = 350;
sgUniteFight._updateSynchro();
check(
  sgUniteFight.synchroActive && sgUniteFight.synchroTarget === 'guest',
  'phase4_synchro_links_to_nearest_story_guest'
);
sgUniteFight.player.st = 80;
sgUniteFight.player.hp = 50;
const enemyHpBefore = sgUniteFight.enemies[0].hp;
const uniteFired = sgUniteFight.triggerUniteArt();
check(
  uniteFired &&
    sgUniteFight.specialBannerText.includes('CATHEDRAL PRISM NOVA') &&
    sgUniteFight.player.hp > 50 &&
    sgUniteFight.player.st < 80 &&
    sgUniteFight.enemies[0].hp < enemyHpBefore,
  'phase4_guest_dual_tech_unite_art_executes_with_unique_banner_and_heal'
);

sgUniteFight.storyGuest.syncCd = 0;
const syncOk = sgUniteFight._triggerGuestSyncFollowUp('heavy_knockback', sgUniteFight.enemies[0]);
check(
  syncOk && sgUniteFight.storyGuest.syncCd > 0 && sgUniteFight.storyGuest.scaleX > 1,
  'phase4_guest_sync_followup_fires_with_squash_and_bark'
);

const preHp = sgUniteFight.storyGuest.hp;
sgUniteFight.damageStoryGuest(999);
const loss = preHp - sgUniteFight.storyGuest.hp;
check(
  loss <= Math.round(sgUniteFight.storyGuest.maxHp * 0.28) && sgUniteFight.storyGuest.hp > 0,
  'phase4_guest_enemy_damage_capped_never_oneshot'
);

sgUniteFight.hitstop = 0.12;
sgUniteFight._applyHitstop(0.04);
check(sgUniteFight.hitstop === 0.12, 'phase4_hitstop_guard_prevents_shorter_overlap_overwrite');

// --- Crafting & Forge Upgrade Verification (12+1 Cards, 8 Synergies, 8 Materials, Essence Energy & Inst Tuning) ---
check(Object.keys(Schemas.MYSTIC_CARDS).length >= 12, 'forge_upgrade_has_12_plus_mystic_cards');
check(Schemas.FORGE_SYNERGIES.length === 8, 'forge_upgrade_has_8_secret_synergies');
check(Object.keys(Schemas.FORGE_MATERIALS).length === 8, 'forge_upgrade_has_8_forge_materials');
check(
  Boolean(Schemas.FORGE_MATERIALS.obsidian && Schemas.FORGE_MATERIALS.alumina && Schemas.FORGE_MATERIALS.adamantite),
  'forge_upgrade_adds_obsidian_alumina_adamantite'
);

// Live Tempering Preview is pure (does not mutate weapon) and reports new synergies & Energy Overcharge
const fState = LandMake.createInitialGameState();
fState.gold = 300;
LandMake.placeArtifact(fState, 'mailbox', 2, 2);
LandMake.placeArtifact(fState, 'mossy_stone', 3, 2);
const homeBonus = LandMake.getHomeManaForgeBonus(fState);
check(homeBonus.goldDiscountPct > 0 && homeBonus.energyGainBonus > 0, 'forge_home_mana_provides_discount_and_energy_bonus');

fState.hero.weapon.mysticCards = ['sun_god'];
fState.hero.weapon.forgeEnergy = 25;
const pvRes = LandMake.previewMysticCardSlot(fState, 'moon_goddess');
check(
  Boolean(
    pvRes &&
      pvRes.newSynergies.some((s) => s.id === 'eclipse_hymn') &&
      pvRes.crossedThresholds.includes(40) &&
      fState.hero.weapon.forgeEnergy === 25 &&
      fState.hero.weapon.mysticCards.length === 1
  ),
  'forge_preview_is_pure_and_detects_synergy_and_overcharge'
);

const atkBeforeOv = LandMake.getEffectiveHeroStats(fState).totalAtk;
const slot1 = LandMake.slotMysticCard(fState, 'moon_goddess', 25);
const slot2 = LandMake.slotMysticCard(fState, 'volcano', 25);
const slot3 = LandMake.slotMysticCard(fState, 'bed_of_thorns', 25);
const atkAfterOv = LandMake.getEffectiveHeroStats(fState).totalAtk;
check(
  slot1.ok && slot2.ok && slot3.ok &&
    slot1.goldSpent < 25 &&
    fState.hero.weapon.forgeBonus.atk >= 2 &&
    atkAfterOv > atkBeforeOv &&
    slot3.evicted === 'sun_god',
  'forge_essence_energy_overcharges_and_boosts_weapon_permanently'
);

// Material + Essence Instrument Tuning
fState.forgeMaterials.obsidian = 1;
fState.essences.fire = 1;
const matTuneRes = LandMake.tuneInstrumentWithMaterial(fState, 'drum');
check(
  matTuneRes.ok && matTuneRes.rank === 1 && fState.forgeMaterials.obsidian === 0 && fState.essences.fire === 0,
  'forge_instrument_tuning_supports_material_and_essence'
);

// Save v7 backfill & roundtrip
const fRound = LandMake.deserializeGameState(LandMake.serializeGameState(fState), { silent: true });
check(
  fRound.ok &&
    fRound.state.schemaVersion === 7 &&
    fRound.state.hero.weapon.forgeBonus.atk === fState.hero.weapon.forgeBonus.atk &&
    typeof fRound.state.forgeMaterials.adamantite === 'number',
  'forge_upgrade_roundtrips_save_v7'
);

// --- Fairytale Chronicles 100% Narrative Coverage Verification ---
const allPlayableLands = Object.values(Schemas.ARTIFACTS).filter((a) => a.landType !== 'hub');
const missingEvents = allPlayableLands.filter(
  (a) => !(Schemas.STORYBOOK_EVENTS && Schemas.STORYBOOK_EVENTS[a.id] && Schemas.STORYBOOK_EVENTS[a.id].choices && Schemas.STORYBOOK_EVENTS[a.id].choices.length === 2)
);
check(
  allPlayableLands.length === 35 && missingEvents.length === 0,
  'fairytale_all_35_playable_lands_have_2_choice_crossroads_events'
);
const missingPoems = Schemas.QUESTS.filter(
  (q) => !(Schemas.CACTUS_POEMS && Schemas.CACTUS_POEMS[q.id] && Schemas.CACTUS_POEMS[q.id].title && Schemas.CACTUS_POEMS[q.id].lines)
);
check(
  Schemas.QUESTS.length === 100 && missingPoems.length === 0,
  'fairytale_all_100_quests_have_bespoke_lil_sprout_poems'
);

// --- Chamber-Orchestra Audio Cues Verification ---
const ChamberAudio = sandbox.LOM.StorybookAudio;
const chamberAudio = new ChamberAudio();
check(
  Boolean(
    typeof chamberAudio.playGuestUniteFanfare === 'function' &&
      typeof chamberAudio.playOvercharge === 'function' &&
      typeof chamberAudio.playBossPhaseShift === 'function' &&
      typeof chamberAudio.playGuestRecruit === 'function' &&
      ChamberAudio.getCueList().length === 4
  ),
  'audio_chamber_orchestra_cues_exported'
);
chamberAudio.playGuestUniteFanfare('caster');
chamberAudio.playOvercharge(100);
chamberAudio.playBossPhaseShift(3, 'light');
chamberAudio.playGuestRecruit();
check(true, 'audio_chamber_orchestra_cues_safe_headless');

// ==================== HD REMASTER FEATURES VERIFICATION ====================
const RingRingLand = sandbox.LOM.RingRingLand;
check(Boolean(RingRingLand && Array.isArray(RingRingLand.BOARDS) && RingRingLand.BOARDS.length === 4), 'ring_ring_land_module_loaded_with_4_boards');

// 1. Ring Ring Land start, branching turn progression & Quick Resolve rewards + Save v7 backfill
const rlState = LandMake.createInitialGameState();
const startGold = rlState.gold;
const startCoins = rlState.spiritCoins;
let detSeed = 0;
const detRng = () => {
  detSeed = (detSeed + 0.37) % 1;
  return detSeed;
};
const rlStart = RingRingLand.startExpedition(rlState, 'meadow_trail', 'rabite', detRng);
check(
  rlStart.ok && rlStart.run.status === 'active' && rlStart.run.cards.length === 3,
  'ring_ring_land_start_draws_3_cards'
);
const rlTurn = RingRingLand.advanceTurn(rlState, 0, 1, detRng);
check(
  rlTurn.ok && rlTurn.run.turn === 1 && rlTurn.run.visitedNodes.length >= 2 && Array.isArray(rlTurn.pathSteps) && rlTurn.pathSteps.length >= 2,
  'ring_ring_land_advance_turn_moves_pet'
);
const rlRetreatState = LandMake.createInitialGameState();
RingRingLand.startExpedition(rlRetreatState, 'meadow_trail', 'rabite', detRng);
const rlRet = RingRingLand.retreatExpedition(rlRetreatState);
check(rlRet.ok && rlRet.run.status === 'retreated' && rlRet.run.cards.length === 0, 'ring_ring_land_retreat_exits_cleanly');

const rlBattleState = LandMake.createInitialGameState();
RingRingLand.startExpedition(rlBattleState, 'meadow_trail', 'rabite', () => 0.25);
let foundTimeline = false;
for (let step = 0; step < 8 && rlBattleState.ringRingLand.activeRun.status === 'active'; step++) {
  const tr = RingRingLand.advanceTurn(rlBattleState, 0, 0, () => 0.25);
  const bev = (tr.events || []).find((e) => e.result && e.result.outcome && Array.isArray(e.result.outcome.timeline));
  if (bev && bev.result.outcome.timeline.length > 0) {
    const entry = bev.result.outcome.timeline[0];
    foundTimeline = Boolean((entry.actor === 'pet' || entry.actor === 'foe') && typeof entry.petHp === 'number' && typeof entry.foeHp === 'number');
    break;
  }
}
check(foundTimeline, 'ring_ring_land_battle_produces_round_timeline');
const rlQuick = RingRingLand.quickResolveExpedition(rlState, 'meadow_trail', 'rabite', detRng);
check(
  rlQuick.ok &&
    rlQuick.run.status === 'victory' &&
    rlState.ringRingLand.totalClears >= 1 &&
    rlState.gold > startGold &&
    rlState.spiritCoins > startCoins &&
    rlState.ringRingLand.unlockedBoards.includes('cinder_circuit'),
  'ring_ring_land_quick_resolve_grants_rewards_and_unlocks_board'
);

// Save v7 backfill when ringRingLand is missing from legacy save
const legacyNoRl = JSON.parse(LandMake.serializeGameState(LandMake.createInitialGameState()));
delete legacyNoRl.ringRingLand;
const rlMigrated = LandMake.deserializeGameState(JSON.stringify(legacyNoRl), { silent: true });
check(
  rlMigrated.ok &&
    rlMigrated.state.schemaVersion === 7 &&
    rlMigrated.state.ringRingLand &&
    rlMigrated.state.ringRingLand.unlockedBoards.includes('meadow_trail'),
  'ring_ring_land_save_v7_backfill_preserves_schema_7'
);

// 2. No Encounters Toggle (persisted + skips regular waves while keeping Boss, Coliseum & Dojo!)
const memStore = new Map();
const fakeStorage = {
  getItem: (k) => (memStore.has(k) ? memStore.get(k) : null),
  setItem: (k, v) => memStore.set(k, String(v)),
};
const hdAudio = new ChamberAudio();
hdAudio.setNoEncounters(false, false);
hdAudio.setSoundtrackMode('rearranged', false);
hdAudio.bgmMode = 'overworld';
hdAudio.bgmStep = 13;
const switchedMode = hdAudio.toggleSoundtrackMode(false);
check(
  switchedMode === 'original' &&
    hdAudio.getSoundtrackMode() === 'original' &&
    hdAudio.bgmStep === 13 &&
    hdAudio._modeWave('sawtooth', 'square') === 'square',
  'soundtrack_mode_switches_without_resetting_measure'
);
hdAudio.setNoEncounters(true, false);
hdAudio.saveAudioSettings(fakeStorage);
const hdAudio2 = new ChamberAudio();
hdAudio2.loadAudioSettings(fakeStorage);
check(
  hdAudio2.getNoEncounters() === true && hdAudio2.getSoundtrackMode() === 'original',
  'audio_settings_persist_no_encounters_and_soundtrack_mode'
);

// Non-boss wave skipped
const calmHeroState = LandMake.createInitialGameState();
const calmCombat = new Combat25D({
  encounterId: 'whispering_woods_glade',
  hero: calmHeroState.hero,
  corral: calmHeroState.corral,
  multiRoom: true,
  noEncounters: true,
});
check(
  calmCombat.enemies.length === 0 && calmCombat.skippedEncounterWaves === 1 && calmCombat.roomCleared === true,
  'no_encounters_skips_standard_wave_and_clears_room'
);

// Boss wave still spawns!
const bossWaveId = Object.keys(Schemas.ENCOUNTERS).find((eid) => {
  const enc = Schemas.ENCOUNTERS[eid];
  return !enc.isBossRush && !enc.isDojo && !enc.isEndless && enc.waves && enc.waves[0] && enc.waves[0].some((s) => Schemas.ENEMIES[s.type] && Schemas.ENEMIES[s.type].isBoss);
});
check(Boolean(bossWaveId), 'found_boss_first_wave_encounter_for_test');
const bossCombat = new Combat25D({
  encounterId: bossWaveId,
  hero: calmHeroState.hero,
  corral: calmHeroState.corral,
  noEncounters: true,
});
check(
  bossCombat.enemies.some((e) => e.isBoss),
  'no_encounters_keeps_quest_bosses_playable'
);

// Boss Rush Coliseum & Sparring Dojo remain playable
const rushCombat = new Combat25D({
  encounterId: 'boss_rush_coliseum',
  hero: calmHeroState.hero,
  corral: calmHeroState.corral,
  noEncounters: true,
});
const dojoCombat = new Combat25D({
  encounterId: 'home_sparring_dojo',
  hero: calmHeroState.hero,
  corral: calmHeroState.corral,
  noEncounters: true,
});
check(
  rushCombat.enemies.length > 0 && dojoCombat.enemies.length > 0,
  'no_encounters_keeps_coliseum_and_dojo_playable'
);

// 3. Full 8-Element Mana Parity Audit (all 36 Artifacts + recipes + metadata + radiation)
const allArtIds = Object.keys(Schemas.ARTIFACTS);
const missingProfiles = allArtIds.filter((id) => !Schemas.ARTIFACT_SPIRIT_PROFILES[id]);
const all8 = ['wisp', 'shade', 'dryad', 'aura', 'sala', 'gnome', 'jinn', 'undine'];
check(
  allArtIds.length === 36 &&
    missingProfiles.length === 0 &&
    all8.every((s) => Schemas.MANA_SPIRITS.includes(s) && Schemas.MANA_SPIRIT_META[s] && Schemas.SPIRIT_FORGE_RECIPES[s]),
  'mana_8_element_parity_all_36_artifacts_and_recipes'
);

const parityState = LandMake.createInitialGameState();
parityState.inventoryArtifacts.push('eternal_prism');
LandMake.placeArtifact(parityState, 'mailbox', 2, 2);
LandMake.placeArtifact(parityState, 'eternal_prism', 2, 3);
const prismTile = parityState.grid[3][2];
check(
  all8.every((s) => (prismTile.spirits[s] || 0) > 0),
  'mana_8_element_epilogue_artifact_radiates_all_8_spirits'
);

// ==================== BIOME AUDIO & ATMOSPHERE VERIFICATION ====================
const BiomeAudio = sandbox.LOM.BiomeAudio;
const expectedBiomeTracks = [
  'biome_desert',
  'biome_snow',
  'biome_beach',
  'biome_mines',
  'biome_observatory',
  'biome_forest',
  'biome_underworld',
  'biome_clockwork',
];
check(
  Boolean(BiomeAudio && expectedBiomeTracks.every((id) => BiomeAudio.BIOME_TRACKS[id] && BiomeAudio.BIOME_TRACKS[id].totalSteps === 32)),
  'biome_audio_defines_all_8_chamber_folk_tracks'
);

const all36ArtIds = Object.keys(Schemas.ARTIFACTS);
const unmappedLands = all36ArtIds.filter((id) => !BiomeAudio.LAND_BIOME_MAP[id]);
check(
  all36ArtIds.length === 36 && unmappedLands.length === 0,
  'biome_audio_maps_all_36_artifacts_to_biomes_and_bgm'
);

check(
  BiomeAudio.resolveBgmTrackForLand('sand_hourglass') === 'biome_desert' &&
    BiomeAudio.resolveBgmTrackForLand('silver_lantern') === 'biome_snow' &&
    BiomeAudio.resolveBgmTrackForLand('coral_flute') === 'biome_beach' &&
    BiomeAudio.resolveBgmTrackForLand('obsidian_key') === 'biome_mines' &&
    BiomeAudio.resolveBgmTrackForLand('starfall_crown') === 'biome_observatory' &&
    BiomeAudio.resolveBgmTrackForLand('mossy_stone') === 'biome_forest' &&
    BiomeAudio.resolveBgmTrackForLand('amber_egg') === 'biome_forest' &&
    BiomeAudio.resolveBgmTrackForLand('crimson_chalice') === 'biome_underworld' &&
    BiomeAudio.resolveBgmTrackForLand('phoenix_quill') === 'biome_underworld' &&
    BiomeAudio.resolveBgmTrackForLand('cuckoo_pendulum') === 'biome_clockwork' &&
    BiomeAudio.resolveBgmTrackForLand('ivory_feather') === 'biome_clockwork',
  'biome_audio_routes_signature_lands_to_matching_tracks'
);

check(
  expectedBiomeTracks.every((id) => {
    const bio = BiomeAudio.BIOME_TRACKS[id].biome;
    return Boolean(BiomeAudio.BIOME_ATMOSPHERE[bio] && BiomeAudio.BIOME_ATMOSPHERE[bio].count > 0);
  }) &&
    Boolean(BiomeAudio.BIOME_AMBIENCE.underworld_embers && BiomeAudio.BIOME_AMBIENCE.clockwork_gears),
  'biome_audio_defines_atmosphere_profiles_for_all_8_biomes_and_10_ambiences'
);

const bAudio = new ChamberAudio();
for (const tid of expectedBiomeTracks) {
  bAudio.bgmMode = tid;
  bAudio.bgmStep = 0;
  bAudio.setSoundtrackMode('rearranged', false);
  bAudio._tickBiomeTrack(tid);
  const stepAfterArranged = bAudio.bgmStep;
  bAudio.setSoundtrackMode('original', false);
  check(bAudio.bgmStep === stepAfterArranged, `biome_audio_${tid}_preserves_measure_on_mode_switch`);
  bAudio._tickBiomeTrack(tid);
}
bAudio.startAmbience('ocean_surf');
bAudio.setAmbienceEnabled(false, false);
bAudio.saveAudioSettings(fakeStorage);
const bAudio2 = new ChamberAudio();
bAudio2.loadAudioSettings(fakeStorage);
check(
  bAudio2.getAmbienceEnabled() === false,
  'biome_audio_persists_ambience_enabled_setting'
);
bAudio.stopAmbience();
check(bAudio.ambienceId === null, 'biome_audio_stop_ambience_safe_headless');

// ==================== FORGE CODEX & MATERIAL TRAITS VERIFICATION ====================
const ForgeCodex = sandbox.LOM.ForgeCodex;
const matIds = Object.keys(Schemas.FORGE_MATERIALS);
check(
  Boolean(ForgeCodex && matIds.length === 8 && matIds.every((id) => ForgeCodex.MATERIAL_TRAITS[id])),
  'forge_codex_defines_traits_for_all_8_materials'
);

// First-time Synergy discovery grants +1 Spirit Coin & +25g (no duplicate payout)
const fcState = LandMake.createInitialGameState();
fcState.gold = 200;
const preSynCoins = fcState.spiritCoins;
LandMake.slotMysticCard(fcState, 'pixie', 25);
const synSlotRes = LandMake.slotMysticCard(fcState, 'world_tree', 25);
check(
  synSlotRes.ok &&
    synSlotRes.synergyCodexRes &&
    synSlotRes.synergyCodexRes.newlyDiscovered.some((s) => s.id === 'faerie_canopy') &&
    fcState.spiritCoins === preSynCoins + 1 &&
    fcState.forgeCodex.synergies.includes('faerie_canopy'),
  'forge_codex_synergy_discovery_grants_coin_and_gold_once'
);
const goldBeforeDup = fcState.gold;
const coinBeforeDup = fcState.spiritCoins;
ForgeCodex.recordSynergyDiscoveries(fcState, [{ id: 'faerie_canopy', name: 'Faerie Canopy' }]);
check(
  fcState.gold === goldBeforeDup && fcState.spiritCoins === coinBeforeDup,
  'forge_codex_synergy_discovery_does_not_double_pay'
);

// 4 unique Material x Spirit recipes trigger permanent +1 ATK & +10 Max HP milestone
const startMaxHp = fcState.hero.maxHp;
fcState.forgeMaterials.iron = 5;
fcState.forgeMaterials.mythril = 5;
fcState.spiritEssences.wisp = 5;
fcState.spiritEssences.sala = 5;
LandMake.forgeEquipment(fcState, 'weapon', 'iron', 'wisp');
LandMake.forgeEquipment(fcState, 'weapon', 'iron', 'sala');
LandMake.forgeEquipment(fcState, 'weapon', 'mythril', 'wisp');
const m4 = LandMake.forgeEquipment(fcState, 'weapon', 'mythril', 'sala');
check(
  m4.ok &&
    m4.codexRes &&
    m4.codexRes.milestoneHit === true &&
    fcState.forgeCodex.bonusAtk === 1 &&
    fcState.forgeCodex.bonusHp === 10 &&
    fcState.hero.maxHp === startMaxHp + 10,
  'forge_codex_4_recipes_unlock_atk_and_hp_milestone'
);

// Save v7 backfill when forgeCodex is missing
const legacyNoFc = JSON.parse(LandMake.serializeGameState(fcState));
delete legacyNoFc.forgeCodex;
const fcBackfill = LandMake.deserializeGameState(JSON.stringify(legacyNoFc), { silent: true });
check(
  fcBackfill.ok && fcBackfill.state.schemaVersion === 7 && fcBackfill.state.forgeCodex && Array.isArray(fcBackfill.state.forgeCodex.recipes),
  'forge_codex_save_v7_backfill_preserves_schema_7'
);

// Active combat material traits: dragonbone Boss DMG, obsidian Heavy Burn, alumina Music Power
const traitState = LandMake.createInitialGameState();
traitState.hero.weapon.materialId = 'alumina';
const aluminaEff = LandMake.getEffectiveHeroStats(traitState);
check(aluminaEff.instBonus >= 8, 'forge_material_trait_alumina_boosts_instrument_power');

traitState.hero.weapon.materialId = 'obsidian';
const obsCombat = new Combat25D({
  encounterId: 'whispering_woods_glade',
  hero: traitState.hero,
  heroStats: LandMake.getEffectiveHeroStats(traitState),
  corral: traitState.corral,
});
const obsTarget = obsCombat.enemies[0];
obsCombat._damageEnemy(obsTarget, 10, 1, true, false);
check(obsTarget.burnTimer > 0, 'forge_material_trait_obsidian_ignites_on_heavy');

// ==================== QUEST FLOWCHART & DAY WEATHER VERIFICATION ====================
const QuestFlowchart = sandbox.LOM.QuestFlowchart;
const qfState = LandMake.createInitialGameState();
LandMake.placeArtifact(qfState, 'mailbox', 2, 2);
LandMake.placeArtifact(qfState, 'mossy_stone', 2, 3);
const qfData = QuestFlowchart.buildQuestFlowchart(qfState, Schemas, sandbox.LOM.StoryArcs);
check(
  Boolean(
    qfData &&
      qfData.totals.totalQuests === 100 &&
      qfData.totals.totalArcs === sandbox.LOM.StoryArcs.STORY_ARCS.length &&
      qfData.totals.totalSecrets === sandbox.LOM.StoryArcs.SECRET_ENCOUNTERS.length
  ),
  'quest_flowchart_covers_all_quests_arcs_and_secrets'
);
const firstActiveEp = qfData.arcs.flatMap((a) => a.episodes).find((e) => e.status === 'active');
check(
  Boolean(firstActiveEp && firstActiveEp.requiredArtifacts.every((r) => r.placed)),
  'quest_flowchart_marks_placed_prerequisites_and_active_status'
);
check(
  QuestFlowchart.filterFlowchartArcs(qfData.arcs, 'active').length > 0 &&
    QuestFlowchart.filterFlowchartArcs(qfData.arcs, 'complete').length === 0,
  'quest_flowchart_filters_arcs_by_status'
);
check(
  Schemas.MANA_DAYS.every((d) => {
    const w = QuestFlowchart.getManaDayWeather(d);
    return Boolean(w && w.phase && w.tint && w.moteColor);
  }),
  'quest_flowchart_maps_all_7_mana_days_to_weather_profiles'
);

// 20/20 Boss Portrait Coverage Gate (20/20 unique bespoke watercolor portraits!)
const allBosses = Object.values(Schemas.ENEMIES).filter((e) => e.isBoss);
const bossesWithoutPortrait = allBosses.filter((b) => !b.portrait);
const uniqueBossPortraits = new Set(allBosses.map((b) => b.portrait));
check(
  allBosses.length === 20 &&
    bossesWithoutPortrait.length === 0 &&
    uniqueBossPortraits.size === 20 &&
    Schemas.ENEMIES.crystal_wyrm_veloria.portrait === 'assets/characters/boss_veloria.jpg' &&
    Schemas.ENEMIES.flame_abbot_ignis.portrait === 'assets/characters/boss_ignis.jpg' &&
    Schemas.ENEMIES.dread_lord_malakor.portrait === 'assets/characters/boss_malakor.jpg' &&
    Schemas.ENEMIES.mirror_phantom_noir.portrait === 'assets/characters/boss_noir.jpg' &&
    Schemas.ENEMIES.seraphina_mana_avatar.portrait === 'assets/characters/boss_seraphina.jpg',
  'all_20_bosses_have_bespoke_watercolor_portraits'
);

// Stage Background Manifest & Wiring Coverage Gate (31/31 distinct named Lands!)
const registeredBgSrcs = new Set((Schemas.ASSET_MANIFEST.backgrounds || []).map((b) => b.src));
const uniqueArtifactBgSrcs = new Set(Object.values(Schemas.ARTIFACTS).map((a) => a.bgImage));
check(
  registeredBgSrcs.size >= 31 &&
    uniqueArtifactBgSrcs.size >= 31 &&
    Object.values(Schemas.ARTIFACTS).every((a) => a.bgImage && registeredBgSrcs.has(a.bgImage)),
  'all_36_artifacts_map_to_registered_stage_backgrounds_with_31_of_31_distinct_lands'
);
check(
  Schemas.ARTIFACTS.ivory_feather.bgImage === 'assets/backgrounds/mindas_ruins.jpg' &&
    Schemas.ARTIFACTS.golden_seed_pod.bgImage === 'assets/backgrounds/tree_of_mana_roots.jpg' &&
    Schemas.ARTIFACTS.eternal_prism.bgImage === 'assets/backgrounds/mana_sanctuary_apex.jpg' &&
    Schemas.ARTIFACTS.starlight_lute.bgImage === 'assets/backgrounds/mekiv_caverns.jpg' &&
    Schemas.ARTIFACTS.jade_compass.bgImage === 'assets/backgrounds/mekiv_caverns.jpg' &&
    Schemas.ARTIFACTS.amber_egg.bgImage === 'assets/backgrounds/white_forest.jpg' &&
    Schemas.ARTIFACTS.emerald_bell.bgImage === 'assets/backgrounds/lake_kilma.jpg' &&
    Schemas.ARTIFACTS.ember_crown.bgImage === 'assets/backgrounds/gato_grottoes.jpg' &&
    Schemas.ARTIFACTS.crimson_chalice.bgImage === 'assets/backgrounds/underworld_gates.jpg' &&
    Schemas.ARTIFACTS.celestial_seed.bgImage === 'assets/backgrounds/citadel_of_eternity.jpg' &&
    Schemas.ARTIFACTS.ivory_chalice.bgImage === 'assets/backgrounds/lucemia_spire.jpg' &&
    Schemas.ARTIFACTS.lotus_prism.bgImage === 'assets/backgrounds/norn_peaks.jpg' &&
    Schemas.ENCOUNTERS.mana_roots_labyrinth.bgImage === 'assets/backgrounds/tree_of_mana_roots.jpg' &&
    Schemas.ENCOUNTERS.mana_sanctuary_apex_throne.bgImage === 'assets/backgrounds/mana_sanctuary_apex.jpg' &&
    Schemas.ENCOUNTERS.lucemia_spire_apex.bgImage === 'assets/backgrounds/lucemia_spire.jpg' &&
    Schemas.ENCOUNTERS.norn_peaks_ridge.bgImage === 'assets/backgrounds/norn_peaks.jpg' &&
    Schemas.ENCOUNTERS.secret_chrono_rift.bgImage === 'assets/backgrounds/lucemia_spire.jpg' &&
    Schemas.ENCOUNTERS.chronicle_mordecai.bgImage === 'assets/backgrounds/underworld_gates.jpg' &&
    Schemas.ENCOUNTERS.chronicle_seraphiel.bgImage === 'assets/backgrounds/citadel_of_eternity.jpg',
  'all_31_distinct_watercolor_stage_backgrounds_and_chronicle_arenas_wired'
);

// ==================== TRENT'S ORCHARD 2-SEED CROSSBREEDING, DISTILLATION & HARVEST ALMANAC ====================
const ocState = LandMake.createInitialGameState();
LandMake.placeArtifact(ocState, 'mailbox', 2, 2);
LandMake.placeArtifact(ocState, 'mossy_stone', 3, 2);

// Symmetric unordered 2-seed crossbreed lookup across all 6 pairs
check(
  HomeWorkshops.getCrossbreedRecipe('round_seed', 'crooked_seed')?.id === 'heart_mint' &&
    HomeWorkshops.getCrossbreedRecipe('crooked_seed', 'round_seed')?.id === 'heart_mint' &&
    HomeWorkshops.getCrossbreedRecipe('round_seed', 'spiny_seed')?.id === 'bumpkin' &&
    HomeWorkshops.getCrossbreedRecipe('round_seed', 'oblong_seed')?.id === 'mangoelephant' &&
    HomeWorkshops.getCrossbreedRecipe('crooked_seed', 'spiny_seed')?.id === 'loquat_shoes' &&
    HomeWorkshops.getCrossbreedRecipe('crooked_seed', 'oblong_seed')?.id === 'citrullus' &&
    HomeWorkshops.getCrossbreedRecipe('spiny_seed', 'oblong_seed')?.id === 'starburst_fruit',
  'orchard_crossbreed_recipes_cover_all_6_symmetric_seed_pairs'
);

// Plant 2-seed crossbreed (Round + Crooked -> Heart Mint), grow 2 stages, harvest & claim first-discovery bonus
const preGold = ocState.gold;
const preCoins = ocState.spiritCoins;
const preRound = ocState.orchard.seeds.round_seed;
const preCrooked = ocState.orchard.seeds.crooked_seed;
const crossPlant = LandMake.plantOrchardSeed(ocState, 0, 'round_seed', 'crooked_seed');
check(
  crossPlant.ok &&
    crossPlant.isHybrid &&
    crossPlant.expectedProduce.id === 'heart_mint' &&
    ocState.orchard.seeds.round_seed === preRound - 1 &&
    ocState.orchard.seeds.crooked_seed === preCrooked - 1,
  'orchard_crossbreed_planting_consumes_both_seeds_and_sets_hybrid_plot'
);
HomeWorkshops.advanceOrchardGrowth(ocState.orchard, 2);
const crossHarv = LandMake.harvestOrchardPlot(ocState, 0);
check(
  crossHarv.ok &&
    crossHarv.produceDef.id === 'heart_mint' &&
    crossHarv.isHybrid &&
    crossHarv.isFirstDiscovery &&
    ocState.gold === preGold + 20 &&
    ocState.spiritCoins === preCoins + 1 &&
    ocState.orchard.produceBag.heart_mint === 2 &&
    ocState.orchard.almanac.discovered.includes('heart_mint'),
  'orchard_hybrid_harvest_grants_produce_and_first_discovery_rewards'
);

// Distilling hybrid produce into 8-Spirit Forge Essences (+1 Wisp & +1 Undine) & rejecting base fruit
const preWisp = ocState.spiritEssences.wisp || 0;
const preUndine = ocState.spiritEssences.undine || 0;
const distRes = LandMake.distillOrchardProduce(ocState, 'heart_mint');
const badDistRes = LandMake.distillOrchardProduce(ocState, 'dialaurel');
check(
  distRes.ok &&
    !badDistRes.ok &&
    ocState.orchard.produceBag.heart_mint === 1 &&
    ocState.spiritEssences.wisp === preWisp + 1 &&
    ocState.spiritEssences.undine === preUndine + 1,
  'orchard_hybrid_distillation_grants_target_spirit_essences_and_rejects_base_fruit'
);

// Harvest Almanac milestones at 4, 7, and 10 varieties grant permanent +2 ATK, +20 Max HP & +5% Loot
const msState = LandMake.createInitialGameState();
const baseAtkBeforeMs = LandMake.getEffectiveHeroStats(msState).totalAtk;
const baseLootBeforeMs = LandMake.getEffectiveHeroStats(msState).dayLootBonus;
const baseMaxHpBeforeMs = msState.hero.maxHp;
const allProduceIds = Object.keys(HomeWorkshops.PRODUCE_CATALOG);
for (const pid of allProduceIds) {
  msState.orchard.plots[0] = { seedId: 'round_seed', seedId2: null, isHybrid: Boolean(HomeWorkshops.PRODUCE_CATALOG[pid].isHybrid), produceId: pid, stage: 2, maxStage: 2 };
  LandMake.harvestOrchardPlot(msState, 0);
}
const msProg = HomeWorkshops.getOrchardAlmanacProgress(msState.orchard);
const effAfterMs = LandMake.getEffectiveHeroStats(msState);
check(
  msProg.discoveredCount === 10 &&
    msProg.milestonesClaimed === 3 &&
    msProg.bonusAtk === 2 &&
    msProg.bonusHp === 20 &&
    msProg.bonusLootPct === 5 &&
    effAfterMs.totalAtk === baseAtkBeforeMs + 2 &&
    effAfterMs.dayLootBonus === baseLootBeforeMs + 5 &&
    msState.hero.maxHp === baseMaxHpBeforeMs + 20,
  'orchard_almanac_milestones_grant_permanent_atk_hp_and_loot_bonuses'
);

// Save v7 backfill preserves schemaVersion = 7 when legacy save lacks orchard.almanac
const legacyOrchardSave = JSON.parse(LandMake.serializeGameState(msState));
delete legacyOrchardSave.orchard.almanac;
const orchardBackfill = LandMake.deserializeGameState(JSON.stringify(legacyOrchardSave), { silent: true });
check(
  orchardBackfill.ok &&
    orchardBackfill.state.schemaVersion === 7 &&
    orchardBackfill.state.orchard.almanac &&
    Array.isArray(orchardBackfill.state.orchard.almanac.discovered) &&
    typeof orchardBackfill.state.orchard.produceBag.starburst_fruit === 'number',
  'orchard_almanac_save_v7_backfill_preserves_schema_7'
);

// ==================== 6-ELEMENT MANA INSTRUMENTS (SHADE'S CELLO & HARMONIC MASTERY) ====================
const all6InstElems = ['earth', 'fire', 'water', 'wind', 'light', 'dark'];
const instElemsPresent = new Set(Object.values(Schemas.INSTRUMENTS).map((i) => i.element));
check(
  Object.keys(Schemas.INSTRUMENTS).length === 6 &&
    all6InstElems.every((el) => instElemsPresent.has(el)) &&
    Boolean(Schemas.INSTRUMENTS.cello) &&
    Schemas.INSTRUMENTS.cello.element === 'dark',
  'all_6_elements_have_playable_mana_instruments_including_shades_cello'
);

// Harmonic Mastery boosts power (+10%) & grants +5 ST refund when matching Land Mana or countering Boss Element
const celloBaseSpell = InstrumentMagic.computeInstrumentSpell('cello', {
  tileMana: { dark: 0 },
  tileModifiers: { dominantElement: 'earth' },
  targetElement: 'fire',
  elementCounters: Schemas.ELEMENT_COUNTERS,
});
const celloHarmonicSpell = InstrumentMagic.computeInstrumentSpell('cello', {
  tileMana: { dark: 3 },
  tileModifiers: { dominantElement: 'dark' },
  targetElement: 'light',
  elementCounters: Schemas.ELEMENT_COUNTERS,
});
check(
  !celloBaseSpell.harmonicMastery &&
    celloBaseSpell.stRefund === 0 &&
    celloHarmonicSpell.harmonicMastery &&
    celloHarmonicSpell.stRefund === 5 &&
    celloHarmonicSpell.instantBreak &&
    celloHarmonicSpell.power > celloBaseSpell.power,
  'shades_cello_harmonic_mastery_boosts_power_refunds_st_and_breaks_light_boss'
);

// Combat execution: Shade's Cello deals Dark AoE, drains +12 HP, slows enemies, refunds +5 ST on Harmonic Mastery
const celloState = LandMake.createInitialGameState();
LandMake.selectInstrument(celloState, 'cello');
celloState.spiritCoins = 2;
check(LandMake.tuneInstrument(celloState, 'cello', 1).ok && celloState.instrumentTuning.cello === 1, 'shades_cello_tunes_with_spirit_coins');
const celloFight = new Combat25D({
  encounterId: 'whispering_woods_glade',
  tileMana: { dark: 3 },
  tileModifiers: { enemyHpMult: 1, enemyAtkMult: 1, lootBonusPct: 10, dominantElement: 'dark' },
  heroStats: LandMake.getEffectiveHeroStats(celloState),
  hero: celloState.hero,
  corral: celloState.corral,
  instrumentTuning: celloState.instrumentTuning,
});
celloFight.player.hp = 50;
celloFight.player.maxHp = 100;
celloFight.player.st = 50;
const cTarget = celloFight.enemies[0];
cTarget.hp = 200;
cTarget.maxHp = 200;
cTarget.x = celloFight.player.x + 80;
cTarget.z = celloFight.player.z;
const celloFired = celloFight.triggerInstrument();
check(
  celloFired &&
    cTarget.hp < 200 &&
    cTarget.chillTimer >= 2.0 &&
    celloFight.player.hp === 62 &&
    celloFight.player.st === 20,
  'shades_cello_combat_aoe_lifesteals_12_hp_slows_and_refunds_5_st_harmonic_mastery'
);

// Save v7 backfill preserves schemaVersion === 7 and adds cello tuning key for legacy saves
const legacyNoCello = JSON.parse(LandMake.serializeGameState(celloState));
delete legacyNoCello.instrumentTuning.cello;
const celloBackfill = LandMake.deserializeGameState(JSON.stringify(legacyNoCello), { silent: true });
check(
  celloBackfill.ok && celloBackfill.state.schemaVersion === 7 && celloBackfill.state.instrumentTuning.cello === 0,
  'shades_cello_save_v7_backfill_preserves_schema_7'
);

// === CLOCKWORK GOLEM WORKSHOP UPGRADE (10 LOGIC BLOCKS, 6 CIRCUITS, 3 PRESETS, SVG LINKS & LIVE COMBAT PERKS) ===
check(
  Object.keys(GolemWorkshop.LOGIC_BLOCKS).length === 10 &&
    Boolean(GolemWorkshop.LOGIC_BLOCKS.mana_dynamo) &&
    Boolean(GolemWorkshop.LOGIC_BLOCKS.repair_pulse) &&
    Boolean(GolemWorkshop.LOGIC_BLOCKS.gravity_well) &&
    Boolean(GolemWorkshop.LOGIC_BLOCKS.overclock_core) &&
    GolemWorkshop.NAMED_SYNERGIES.length === 6 &&
    Object.keys(GolemWorkshop.TACTICAL_PRESETS).length === 3,
  'golem_workshop_upgrade_10_blocks_6_synergies_3_presets'
);

const gwState = LandMake.createInitialGameState();
gwState.gold = 300;
LandMake.buildOrUpgradeGolem(gwState);
LandMake.setActiveAllyMode(gwState, 'golem');

const aegisRes = LandMake.applyGolemPreset(gwState, 'aegis_bastion');
check(
  aegisRes.ok &&
    aegisRes.compiled.synergies.length === 2 &&
    aegisRes.compiled.synergies.some((s) => s.id === 'iron_bastion') &&
    aegisRes.compiled.synergies.some((s) => s.id === 'aegis_mender') &&
    aegisRes.compiled.healPulse === 10 &&
    aegisRes.compiled.gravitySlow >= 2.0 &&
    aegisRes.compiled.activeLinks.length >= 3,
  'golem_preset_aegis_bastion_compiles_circuits_and_svg_links'
);

const artilleryRes = LandMake.applyGolemPreset(gwState, 'beam_artillery');
check(
  artilleryRes.ok &&
    artilleryRes.compiled.synergies.length === 2 &&
    artilleryRes.compiled.synergies.some((s) => s.id === 'prism_blitz') &&
    artilleryRes.compiled.synergies.some((s) => s.id === 'starlight_dynamo') &&
    artilleryRes.compiled.hasBeam === true &&
    artilleryRes.compiled.stChargeBonus === 8 &&
    artilleryRes.compiled.healPulse === 6 &&
    artilleryRes.compiled.activeLinks.length >= 3,
  'golem_preset_beam_artillery_compiles_starlight_dynamo_and_beam'
);

const strikerRes = LandMake.applyGolemPreset(gwState, 'overclock_striker');
check(
  strikerRes.ok &&
    strikerRes.compiled.synergies.length === 2 &&
    strikerRes.compiled.synergies.some((s) => s.id === 'taunt_crusher') &&
    strikerRes.compiled.synergies.some((s) => s.id === 'singularity_overdrive') &&
    strikerRes.compiled.speedBonus >= 40 &&
    strikerRes.compiled.gravitySlow >= 2.0 &&
    strikerRes.compiled.activeLinks.length >= 3,
  'golem_preset_overclock_striker_compiles_singularity_overdrive'
);

// Live Combat25D verification: Repair Pulse healing + Gravity Well slow (Aegis Bastion)
LandMake.applyGolemPreset(gwState, 'aegis_bastion');
const gwFightAegis = new Combat25D({
  encounterId: 'whispering_woods_glade',
  tileMana: { water: 2, earth: 2, dark: 1 },
  tileModifiers: { enemyHpMult: 1, enemyAtkMult: 1, lootBonusPct: 10, dominantElement: 'water' },
  hero: gwState.hero,
  corral: gwState.corral,
  golem: gwState.golem,
  activeAllyMode: 'golem',
  heroStats: LandMake.getEffectiveHeroStats(gwState),
});
gwFightAegis.player.hp = 50;
gwFightAegis.player.maxHp = 120;
const gwFoe1 = gwFightAegis.enemies[0];
gwFoe1.hp = 200;
gwFoe1.x = gwFightAegis.golem.x + 50;
gwFoe1.z = gwFightAegis.golem.z;
gwFightAegis.golem.attackCd = 0;
gwFightAegis.golem.healPulseTimer = 0.02;
gwFightAegis._updateGolem(0.05);
check(
  gwFightAegis.player.hp === 60 && gwFoe1.chillTimer >= 2.0,
  'golem_combat_repair_pulse_heals_hero_and_gravity_well_chills_foe'
);

// Live Combat25D verification: Mana Dynamo ST charge + Beam Gravity Slow
LandMake.applyGolemPreset(gwState, 'beam_artillery');
LandMake.placeGolemLogicBlock(gwState, 4, 'gravity_well');
const gwFightBeam = new Combat25D({
  encounterId: 'whispering_woods_glade',
  tileMana: { light: 2, wind: 2, dark: 1 },
  tileModifiers: { enemyHpMult: 1, enemyAtkMult: 1, lootBonusPct: 10, dominantElement: 'light' },
  hero: gwState.hero,
  corral: gwState.corral,
  golem: gwState.golem,
  activeAllyMode: 'golem',
  heroStats: LandMake.getEffectiveHeroStats(gwState),
});
gwFightBeam.player.st = 10;
const gwFoe2 = gwFightBeam.enemies[0];
gwFoe2.hp = 200;
gwFoe2.x = gwFightBeam.golem.x + 120;
gwFoe2.z = gwFightBeam.golem.z;
gwFightBeam.golem.attackCd = 0;
gwFightBeam._updateGolem(0.05);
const stAfterBeam = gwFightBeam.player.st;
const beamProj = gwFightBeam.projectiles.find((pr) => pr.fromPlayer && pr.piercing && pr.gravitySlow >= 2.0);
// Advance combat until beam hits gwFoe2
for (let step = 0; step < 10 && (!gwFoe2.chillTimer || gwFoe2.chillTimer <= 0); step++) {
  gwFightBeam.update(0.05, {});
}
check(
  stAfterBeam === 18 && Boolean(beamProj) && gwFoe2.chillTimer >= 2.0,
  'golem_combat_mana_dynamo_charges_st_and_beam_applies_gravity_slow'
);

// Save v7 legacy backfill auto-unlocks all 10 Logic Blocks while keeping schemaVersion === 7
const legacy6Blocks = JSON.parse(LandMake.serializeGameState(gwState));
legacy6Blocks.golem.unlockedBlocks = ['guard_player', 'flank_enemy', 'heavy_slam', 'elemental_beam', 'counter_sync', 'draw_aggro'];
const gwBackfill = LandMake.deserializeGameState(JSON.stringify(legacy6Blocks), { silent: true });
check(
  gwBackfill.ok &&
    gwBackfill.state.schemaVersion === 7 &&
    gwBackfill.state.golem.unlockedBlocks.length === 10 &&
    gwBackfill.state.golem.unlockedBlocks.includes('mana_dynamo') &&
    gwBackfill.state.golem.unlockedBlocks.includes('overclock_core'),
  'golem_workshop_save_v7_backfill_unlocks_all_10_blocks'
);

// === STORY GUESTS BOND PASSIVE AURAS, MILESTONES & ORCHARD GIFTING ===
const sgDefs = Object.values(StoryGuests.STORY_GUESTS);
check(
  sgDefs.length === 8 &&
    sgDefs.every(
      (g) =>
        Boolean(HomeWorkshops.PRODUCE_CATALOG[g.favoriteProduceId]) &&
        Boolean(g.giftFavoriteBark) &&
        g.bondAura &&
        g.bondAura.tiers.length === 3
    ),
  'story_guests_all_8_have_favorite_produce_and_3_tier_bond_auras'
);

const bondState = LandMake.createInitialGameState();
bondState.gold = 200;
bondState.storyGuests.unlocked = ['sir_kettleton', 'captain_dune'];
const baseStatsNoGuest = LandMake.getEffectiveHeroStats(bondState);
LandMake.setActiveStoryGuest(bondState, 'captain_dune');
const statsDuneLv1 = LandMake.getEffectiveHeroStats(bondState);
check(
  statsDuneLv1.totalAtk === baseStatsNoGuest.totalAtk + 3 &&
    statsDuneLv1.critChance >= Number((baseStatsNoGuest.critChance + 0.04).toFixed(2)) &&
    statsDuneLv1.guestAura.tier === 1 &&
    statsDuneLv1.guestAura.auraName === "Corsair's Edge",
  'story_guest_bond_aura_applies_to_effective_hero_stats_at_lv1'
);

// Favorite Produce gifting (+60 XP) vs Standard Produce (+30 XP) vs Hearth Toast (15g / +20 XP)
LandMake.setActiveStoryGuest(bondState, 'sir_kettleton');
bondState.orchard.produceBag.heart_mint = 2;
bondState.orchard.produceBag.dialaurel = 1;
const favGift = LandMake.giftStoryGuest(bondState, 'sir_kettleton', 'heart_mint');
const stdGift = LandMake.giftStoryGuest(bondState, 'sir_kettleton', 'dialaurel');
const bondPreGold = bondState.gold;
const toastGift = LandMake.giftStoryGuest(bondState, 'sir_kettleton', 'hearth_toast');
check(
  favGift.ok &&
    favGift.isFavorite === true &&
    favGift.xpGained === 60 &&
    favGift.leveledUp === true &&
    favGift.level === 2 &&
    bondState.orchard.produceBag.heart_mint === 1 &&
    stdGift.ok &&
    stdGift.isFavorite === false &&
    stdGift.xpGained === 30 &&
    toastGift.ok &&
    toastGift.xpGained === 20 &&
    bondState.gold === bondPreGold - 15 &&
    bondState.storyGuests.bondXp.sir_kettleton === 110,
  'story_guest_orchard_gifting_favorite_standard_and_hearth_toast'
);

// Bond Milestones at Lv.3 & Lv.5 scale Hero Aura + Guest Unite Art + actionCd
const kettleLv1Prof = StoryGuests.getGuestCombatProfile('sir_kettleton', 0);
bondState.storyGuests.bondXp.sir_kettleton = 120; // Lv.3
const kettleLv3Prof = StoryGuests.getGuestCombatProfile('sir_kettleton', 120);
const statsKettleLv3 = LandMake.getEffectiveHeroStats(bondState);
bondState.storyGuests.bondXp.sir_kettleton = 240; // Lv.5
const kettleLv5Prof = StoryGuests.getGuestCombatProfile('sir_kettleton', 240);
const statsKettleLv5 = LandMake.getEffectiveHeroStats(bondState);
check(
  kettleLv3Prof.bondTier === 2 &&
    kettleLv3Prof.uniteArt.dmgMult > kettleLv1Prof.uniteArt.dmgMult &&
    kettleLv3Prof.uniteArt.healAmt > kettleLv1Prof.uniteArt.healAmt &&
    statsKettleLv3.totalDef === baseStatsNoGuest.totalDef + 4 &&
    kettleLv5Prof.bondTier === 3 &&
    kettleLv5Prof.uniteArt.dmgMult > kettleLv3Prof.uniteArt.dmgMult &&
    kettleLv5Prof.actionCd < kettleLv1Prof.actionCd &&
    statsKettleLv5.totalDef === baseStatsNoGuest.totalDef + 6 &&
    statsKettleLv5.guestHpRegen === 1.2,
  'story_guest_bond_milestones_lv3_and_lv5_scale_aura_and_unite_art'
);

// Save v7 round-trip preserves guest bondXp and schemaVersion === 7
const bondSaved = LandMake.serializeGameState(bondState);
const bondLoaded = LandMake.deserializeGameState(bondSaved, { silent: true });
check(
  bondLoaded.ok &&
    bondLoaded.state.schemaVersion === 7 &&
    bondLoaded.state.storyGuests.bondXp.sir_kettleton === 240 &&
    bondLoaded.state.storyGuests.activeGuestId === 'sir_kettleton',
  'story_guest_bond_xp_roundtrips_cleanly_under_save_v7'
);

// === RING RING LAND 4TH BOARD (CELESTIAL CLOCKWORK SPIRE) & PET TRAIT AFFINITIES ===
const celBoard = RingRingLand.getBoard('celestial_spire');
check(
  RingRingLand.BOARDS.length === 4 &&
    celBoard &&
    celBoard.id === 'celestial_spire' &&
    celBoard.difficulty === 4 &&
    celBoard.nodes.length === 12 &&
    celBoard.boss.name === 'Chrono Mecha-Rabite' &&
    Object.keys(RingRingLand.TRAIT_AFFINITIES).length === 4,
  'ring_ring_land_4th_board_celestial_spire_and_trait_affinities_defined'
);

const celState = LandMake.createInitialGameState();
celState.corral.personality = { aggressive: 1, protective: 1, lucky: 6 }; // Lucky Seeker!
const luckAff = RingRingLand.getPetTraitAffinity(celState);
const lockedCel = RingRingLand.startExpedition(celState, 'celestial_spire', 'rabite', () => 0.3);
celState.ringRingLand.totalClears = 3;
RingRingLand.syncUnlockedBoards(celState);
const celQuick = RingRingLand.quickResolveExpedition(celState, 'celestial_spire', 'rabite', () => 0.35);
check(
  luckAff.id === 'lucky' &&
    luckAff.goldMult === 1.25 &&
    luckAff.bonusTreasure === true &&
    lockedCel.ok === false &&
    celQuick.ok === true &&
    celQuick.summary.boardId === 'celestial_spire' &&
    celQuick.summary.traitAffinity.id === 'lucky' &&
    celQuick.summary.rewards.gold >= Math.round(320 * 1.25) &&
    celQuick.summary.rewards.spiritCoins >= 4,
  'ring_ring_land_celestial_spire_unlocks_at_3_clears_and_applies_lucky_affinity'
);

const aggState = LandMake.createInitialGameState();
aggState.corral.personality = { aggressive: 8, protective: 0, lucky: 0 };
const proState = LandMake.createInitialGameState();
proState.corral.personality = { aggressive: 0, protective: 8, lucky: 0 };
check(
  RingRingLand.getPetTraitAffinity(aggState).id === 'aggressive' &&
    RingRingLand.getPetTraitAffinity(aggState).atkMult === 1.20 &&
    RingRingLand.getPetTraitAffinity(proState).id === 'protective' &&
    RingRingLand.getPetTraitAffinity(proState).dmgTakenMult === 0.75,
  'ring_ring_land_aggressive_and_protective_trait_affinities_resolve'
);

// === REGRESSION: DUMA DESERT & ALL 35 PLAYABLE LANDS HAVE FINITE ENEMY RADII & VALID ARTIFACT LINKS ===
const badRadiusIds = Object.values(Schemas.ENEMIES)
  .filter((e) => !Number.isFinite(e.radius) || e.radius <= 0)
  .map((e) => e.id);
check(badRadiusIds.length === 0, 'all_65_enemies_define_positive_finite_radius');

const dumaState = LandMake.createInitialGameState();
const dumaArt = Schemas.ARTIFACTS.glass_sands_hourglass;
const dumaBattle = new Combat25D({
  encounterId: dumaArt.encounterId,
  tileModifiers: { enemyHpMult: 1, enemyAtkMult: 1, lootBonusPct: 10, dominantElement: 'fire' },
  heroStats: LandMake.getEffectiveHeroStats(dumaState),
  hero: dumaState.hero,
  corral: dumaState.corral,
  golem: dumaState.golem,
  multiRoom: true,
  expeditionDepth: 'deep',
  tileMana: dumaArt.baseMana,
});
dumaBattle.update(0.05, {});
check(
  dumaBattle.artifact.id === 'glass_sands_hourglass' &&
    dumaBattle.enemies.length >= 2 &&
    dumaBattle.enemies.every((e) => Number.isFinite(e.radius) && e.radius > 0),
  'duma_desert_spawns_valid_artifact_and_finite_enemy_radii'
);

// === 20-BOSS BESTIARY REMATCH & TIME-ATTACK MEDAL ARENA ===
const rmState = LandMake.createInitialGameState();
const rmEntries = CodexData.buildBossRematchCodex(rmState, Schemas, WeaponStyles);
check(
  rmEntries.length === 20 &&
    rmEntries.every((b) => b.parTimes.goldSec > 0 && b.parTimes.goldSec < b.parTimes.silverSec && b.parTimes.silverSec < b.parTimes.bronzeSec && !b.unlocked),
  'boss_rematch_codex_lists_all_20_bosses_with_ordered_par_times'
);

const firstBossId = rmEntries[0].id;
const lockedAttempt = LandMake.createBossRematchEncounter(rmState, firstBossId);
rmState.bestiary[firstBossId] = 1;
const unlockedAttempt = LandMake.createBossRematchEncounter(rmState, firstBossId);
check(
  lockedAttempt.ok === false &&
    unlockedAttempt.ok === true &&
    unlockedAttempt.encounter.isBossRematch === true &&
    unlockedAttempt.encounter.waves.length === 1 &&
    unlockedAttempt.encounter.waves[0][0].type === firstBossId,
  'boss_rematch_requires_story_defeat_then_builds_1v1_encounter'
);

// Spawns cleanly in Combat25D even when No Encounters QoL is enabled
const rmBattle = new Combat25D({
  customEncounter: unlockedAttempt.encounter,
  rematchBossId: firstBossId,
  artifactId: unlockedAttempt.encounter.sourceArtifactId,
  tileModifiers: { enemyHpMult: 1, enemyAtkMult: 1, lootBonusPct: 30, dominantElement: 'light' },
  heroStats: LandMake.getEffectiveHeroStats(rmState),
  hero: rmState.hero,
  corral: rmState.corral,
  golem: rmState.golem,
  noEncounters: true,
});
rmBattle.update(0.05, {});
check(
  rmBattle.rematchBossId === firstBossId &&
    rmBattle.enemies.length === 1 &&
    rmBattle.enemies[0].type === firstBossId &&
    rmBattle.skippedEncounterWaves === 0,
  'boss_rematch_combat25d_spawns_1v1_boss_bypassing_no_encounters'
);

// Medal progression (Bronze -> Silver -> Gold), no downgrade on slower clear, and one-time First-Gold bounty
const par0 = unlockedAttempt.parTimes;
const coinsBefore = rmState.spiritCoins;
const bronzeRun = LandMake.completeBossRematch(rmState, firstBossId, par0.bronzeSec + 12, { gold: 0, materials: {}, essences: {} });
const silverRun = LandMake.completeBossRematch(rmState, firstBossId, par0.silverSec - 1, { gold: 0, materials: {}, essences: {} });
const goldRun = LandMake.completeBossRematch(rmState, firstBossId, par0.goldSec - 4, { gold: 0, materials: {}, essences: {} });
const slowRepeat = LandMake.completeBossRematch(rmState, firstBossId, par0.bronzeSec + 20, { gold: 0, materials: {}, essences: {} });
const repeatGold = LandMake.completeBossRematch(rmState, firstBossId, par0.goldSec - 6, { gold: 0, materials: {}, essences: {} });
check(
  bronzeRun.ok &&
    bronzeRun.medal === 'bronze' &&
    bronzeRun.firstGold === false &&
    silverRun.medal === 'silver' &&
    goldRun.medal === 'gold' &&
    goldRun.firstGold === true &&
    goldRun.goldBounty === 40 &&
    goldRun.spiritCoinsEarned === 1 &&
    rmState.spiritCoins === coinsBefore + 1 &&
    slowRepeat.record.medal === 'gold' &&
    repeatGold.firstGold === false &&
    repeatGold.record.bestTime === Number((par0.goldSec - 6).toFixed(1)),
  'boss_rematch_medals_upgrade_without_downgrade_and_first_gold_bounty_grants_once'
);

// Permanent Hero ATK milestones at 5 / 10 / 20 Gold Medals (+1 / +2 / +4 ATK)
const baseAtkBeforeMilestones = LandMake.getEffectiveHeroStats(rmState).totalAtk;
for (let i = 1; i < 5; i++) {
  const b = rmEntries[i];
  rmState.bestiary[b.id] = 1;
  LandMake.completeBossRematch(rmState, b.id, b.parTimes.goldSec - 2, {});
}
const atkAt5 = LandMake.getEffectiveHeroStats(rmState);
for (let i = 5; i < 10; i++) {
  const b = rmEntries[i];
  rmState.bestiary[b.id] = 1;
  LandMake.completeBossRematch(rmState, b.id, b.parTimes.goldSec - 2, {});
}
const atkAt10 = LandMake.getEffectiveHeroStats(rmState);
for (let i = 10; i < 20; i++) {
  const b = rmEntries[i];
  rmState.bestiary[b.id] = 1;
  LandMake.completeBossRematch(rmState, b.id, b.parTimes.goldSec - 2, {});
}
const atkAt20 = LandMake.getEffectiveHeroStats(rmState);
check(
  atkAt5.bossRematchBonusAtk === 1 &&
    atkAt5.totalAtk === baseAtkBeforeMilestones + 1 &&
    atkAt10.bossRematchBonusAtk === 2 &&
    atkAt10.totalAtk === baseAtkBeforeMilestones + 2 &&
    atkAt20.bossRematchBonusAtk === 4 &&
    atkAt20.totalAtk === baseAtkBeforeMilestones + 4 &&
    LandMake.summarizeBossRematch(rmState).goldCount === 20,
  'boss_rematch_5_10_20_gold_milestones_award_1_2_4_permanent_hero_atk'
);

// Save v7 round-trip & legacy backfill preserves schemaVersion === 7
const rmSaved = LandMake.serializeGameState(rmState);
const rmLoaded = LandMake.deserializeGameState(rmSaved, { silent: true });
const rmLegacyPayload = JSON.parse(rmSaved);
delete rmLegacyPayload.bossRematchRecords;
const rmLegacyLoaded = LandMake.deserializeGameState(JSON.stringify(rmLegacyPayload), { silent: true });
check(
  rmLoaded.ok &&
    rmLoaded.state.schemaVersion === 7 &&
    Object.keys(rmLoaded.state.bossRematchRecords).length === 20 &&
    rmLegacyLoaded.ok &&
    rmLegacyLoaded.state.schemaVersion === 7 &&
    rmLegacyLoaded.state.bossRematchRecords &&
    typeof rmLegacyLoaded.state.bossRematchRecords === 'object',
  'boss_rematch_records_roundtrip_and_backfill_cleanly_under_save_v7'
);

// === TTK-BASED DYNAMIC DIFFICULTY ADJUSTMENT (DDA) PARITY ===
const dm = DifficultyManager.createDifficultyManager();
// 1. Warmup (<3 kills stays 1.0) + deadzone [0.90, 1.10] stays 1.0 + boss & hazard exclusion
dm.reportEnemyKilled({ expectedTtk: 4.0, actualTtk: 1.0, isBoss: false, killSource: 'player' });
dm.reportEnemyKilled({ expectedTtk: 4.0, actualTtk: 1.0, isBoss: false, killSource: 'player' });
const pendingAfter2 = dm.pendingMultiplier;
dm.reportEnemyKilled({ expectedTtk: 4.0, actualTtk: 1.0, isBoss: true, killSource: 'player' });
dm.reportEnemyKilled({ expectedTtk: 4.0, actualTtk: 0.5, isBoss: false, killSource: 'hazard' });
dm.reportEnemyKilled({ expectedTtk: 4.0, actualTtk: 0.5, isBoss: false, isDummy: true, killSource: 'player' });
check(
  pendingAfter2 === 1.0 &&
    dm.getSampleCount() === 2 &&
    dm.activeMultiplier === 1.0,
  'dda_warmup_boss_hazard_dummy_exclusion_and_no_midfight_mutation'
);

// 2. Fast kills ramp pendingMultiplier upward (clamped <= 1.50), activeMultiplier stays 1.0 until commit
for (let i = 0; i < 10; i++) {
  dm.reportEnemyKilled({ expectedTtk: 5.0, actualTtk: 1.5, isBoss: false, killSource: 'player' });
}
const fastPending = dm.pendingMultiplier;
const activeBeforeCommit = dm.activeMultiplier;
dm.commitPendingDifficulty();
const bossSpawnMult = dm.getSpawnMultiplier(true);
const regSpawnMult = dm.getSpawnMultiplier(false);
check(
  fastPending > 1.15 &&
    fastPending <= 1.50 &&
    activeBeforeCommit === 1.0 &&
    dm.activeMultiplier === fastPending &&
    bossSpawnMult <= 1.30 &&
    regSpawnMult === fastPending,
  'dda_fast_kills_ramp_pending_commit_on_wave_and_clamp_boss'
);

// 3. Deadzone [0.90, 1.10] keeps multiplier steady at 1.0, slow kills ease down >= 0.75
const dmDz = DifficultyManager.createDifficultyManager();
for (let i = 0; i < 5; i++) {
  dmDz.reportEnemyKilled({ expectedTtk: 4.0, actualTtk: 3.85, isBoss: false, killSource: 'player' });
}
const dmSlow = DifficultyManager.createDifficultyManager();
for (let i = 0; i < 12; i++) {
  dmSlow.reportEnemyKilled({ expectedTtk: 3.0, actualTtk: 10.0, isBoss: false, killSource: 'player' });
}
check(
  dmDz.pendingMultiplier === 1.0 &&
    dmSlow.pendingMultiplier < 0.95 &&
    dmSlow.pendingMultiplier >= 0.75,
  'dda_deadzone_holds_1x_and_slow_kills_ease_within_075_floor'
);

// 4. Combat25D wave scaling applies sub-linear curves & live TTK reporting; Boss Rematch/Rush/Dojo bypass DDA at 1.00x
const ddaState = LandMake.createInitialGameState();
const dmLive = DifficultyManager.createDifficultyManager();
dmLive.activeMultiplier = 1.45;
dmLive.pendingMultiplier = 1.45;
const ddaBattle = new Combat25D({
  encounterId: 'whispering_woods_glade',
  tileModifiers: { enemyHpMult: 1, enemyAtkMult: 1, lootBonusPct: 0, dominantElement: 'earth' },
  heroStats: LandMake.getEffectiveHeroStats(ddaState),
  hero: ddaState.hero,
  corral: ddaState.corral,
  golem: ddaState.golem,
  difficultyManager: dmLive,
  adaptiveDifficulty: true,
});
const baseSlimeHp = Schemas.ENEMIES.bramble_slime.maxHp;
const scaledSlime = ddaBattle.enemies[0];
// Kill enemy via player damage -> sample recorded; kill second via hazard -> ignored!
ddaBattle.time = 2.0;
ddaBattle._damageEnemy(scaledSlime, 9999, 1, true, false);
const countAfterPlayerDdaKill = dmLive.getSampleCount();
if (ddaBattle.enemies.length > 1) {
  const hazTarget = ddaBattle.enemies[1];
  ddaBattle._damageEnemy(hazTarget, 9999, 1, true, false, { killSource: 'hazard' });
}
const countAfterHazardDdaKill = dmLive.getSampleCount();

// Protected Time-Attack Boss Rematch bypasses DDA cleanly at 1.00x
ddaState.bestiary.lord_brambelot = 1;
const rmEnc = LandMake.createBossRematchEncounter(ddaState, 'lord_brambelot');
const ddaRematchBattle = new Combat25D({
  customEncounter: rmEnc.encounter,
  rematchBossId: 'lord_brambelot',
  artifactId: rmEnc.encounter.sourceArtifactId,
  tileModifiers: { enemyHpMult: 1, enemyAtkMult: 1, lootBonusPct: 0, dominantElement: 'earth' },
  heroStats: LandMake.getEffectiveHeroStats(ddaState),
  hero: ddaState.hero,
  corral: ddaState.corral,
  golem: ddaState.golem,
  difficultyManager: dmLive,
  adaptiveDifficulty: true,
});
check(
  scaledSlime.ddaAppliedMult === 1.45 &&
    scaledSlime.maxHp > baseSlimeHp &&
    scaledSlime.maxHp < Math.round(baseSlimeHp * 1.45) &&
    countAfterPlayerDdaKill === 1 &&
    countAfterHazardDdaKill === 1 &&
    ddaRematchBattle.isDdaBypassed() === true &&
    ddaRematchBattle.enemies[0].ddaAppliedMult === 1.0 &&
    ddaRematchBattle.getDdaSnapshot().bypassed === true,
  'dda_combat25d_nonlinear_scaling_live_ttk_hazard_exclusion_and_time_attack_bypass'
);

// 5. StorybookAudio persists adaptiveDifficulty in fadiel_audio_settings_v1 without resetting bgmStep
const memStoreDda = new Map();
const mockStorageDda = {
  getItem: (k) => (memStoreDda.has(k) ? memStoreDda.get(k) : null),
  setItem: (k, v) => memStoreDda.set(k, String(v)),
};
const ddaAudio = new sandbox.LOM.StorybookAudio();
ddaAudio.bgmStep = 14;
ddaAudio.setAdaptiveDifficulty(false, false);
ddaAudio.saveAudioSettings(mockStorageDda);
const ddaAudio2 = new sandbox.LOM.StorybookAudio();
ddaAudio2.loadAudioSettings(mockStorageDda);
check(
  ddaAudio.bgmStep === 14 &&
    ddaAudio.getAdaptiveDifficulty() === false &&
    ddaAudio2.getAdaptiveDifficulty() === false &&
    ddaAudio2.getAudioSettings().adaptiveDifficulty === false,
  'dda_adaptive_difficulty_persists_in_audio_settings_without_resetting_bgm_step'
);

// Clean up shared singleton state after tests
DifficultyManager.resetShared();

// === LIVE BOSS REMATCH SPLIT-TIMER PACE HUD SNAPSHOT ===
const paceState = LandMake.createInitialGameState();
paceState.bestiary.lord_brambelot = 1;
const paceEnc = LandMake.createBossRematchEncounter(paceState, 'lord_brambelot');
const paceBattle = new Combat25D({
  customEncounter: paceEnc.encounter,
  rematchBossId: 'lord_brambelot',
  rematchParTimes: paceEnc.parTimes,
  rematchBestTime: 19.4,
  artifactId: paceEnc.encounter.sourceArtifactId,
  tileModifiers: { enemyHpMult: 1, enemyAtkMult: 1, lootBonusPct: 0, dominantElement: 'earth' },
  heroStats: LandMake.getEffectiveHeroStats(paceState),
  hero: paceState.hero,
  corral: paceState.corral,
  golem: paceState.golem,
});
paceBattle.time = 10.0;
const pGold = paceBattle.getRematchPaceSnapshot();
paceBattle.time = paceEnc.parTimes.goldSec - 2.5;
const pWarn = paceBattle.getRematchPaceSnapshot();
paceBattle.time = paceEnc.parTimes.goldSec + 4.0;
const pSilver = paceBattle.getRematchPaceSnapshot();
paceBattle.time = paceEnc.parTimes.silverSec + 8.0;
const pBronze = paceBattle.getRematchPaceSnapshot();
const nonRematchBattle = new Combat25D({
  encounterId: 'whispering_woods_glade',
  tileModifiers: { enemyHpMult: 1, enemyAtkMult: 1, lootBonusPct: 0, dominantElement: 'earth' },
  heroStats: LandMake.getEffectiveHeroStats(paceState),
  hero: paceState.hero,
  corral: paceState.corral,
  golem: paceState.golem,
});
check(
  pGold &&
    pGold.currentMedal === 'gold' &&
    pGold.warnGold === false &&
    pGold.bestTime === 19.4 &&
    pWarn.currentMedal === 'gold' &&
    pWarn.warnGold === true &&
    pSilver.currentMedal === 'silver' &&
    pSilver.targetSec === paceEnc.parTimes.silverSec &&
    pBronze.currentMedal === 'bronze' &&
    pBronze.targetSec === null &&
    nonRematchBattle.getRematchPaceSnapshot() === null,
  'boss_rematch_live_split_timer_pace_tracks_gold_warning_silver_bronze_and_pb'
);

// === ENDLESS MANA SPIRE OVERHAUL: 20-BOSS ROTATION, F5/10/20 MILESTONES & BLESSING DRAFT ===
const DungeonExp = sandbox.LOM.DungeonExpeditions;
const spireBossIds = new Set();
for (let f = 3; f <= 60; f += 3) {
  spireBossIds.add(DungeonExp.pickSpireBossForFloor(f, Schemas));
}
check(
  spireBossIds.size === 20 &&
    DungeonExp.ENDLESS_SPIRE_MILESTONES.length === 3 &&
    DungeonExp.ENDLESS_SPIRE_BLESSINGS.length === 6,
  'endless_spire_rotates_all_20_bosses_and_defines_3_milestones_6_blessings'
);

// Permanent Floor 5 / 10 / 20 Milestones (+1/+2/+4 ATK, +10/+20/+40 HP, one-time Spirit Coins & Star Quartz)
const spState = LandMake.createInitialGameState();
const baseSpAtk = LandMake.getEffectiveHeroStats(spState).totalAtk;
const baseSpHp = spState.hero.maxHp;
const baseSpCoins = spState.spiritCoins;
const baseSpQuartz = spState.materials.star_quartz || 0;

const spF5 = LandMake.recordEndlessProgress(spState, 5, { gold: 100 });
const statsAtF5 = LandMake.getEffectiveHeroStats(spState);
const spF5Repeat = LandMake.recordEndlessProgress(spState, 5, { gold: 50 });
const spF10 = LandMake.recordEndlessProgress(spState, 10, { gold: 200 });
const statsAtF10 = LandMake.getEffectiveHeroStats(spState);
const spF20 = LandMake.recordEndlessProgress(spState, 20, { gold: 400 });
const statsAtF20 = LandMake.getEffectiveHeroStats(spState);
// Verify spireBonusAtk directly contributes +4 to totalAtk on identical day/mastery state
const clonedZeroSpire = Object.assign({}, spState, { endlessBestFloor: 0, endlessMilestonesClaimed: [] });
const statsWithoutSpire = LandMake.getEffectiveHeroStats(clonedZeroSpire);
check(
  spF5.newlyClaimedMilestones.length === 1 &&
    spF5Repeat.newlyClaimedMilestones.length === 0 &&
    statsAtF5.spireBonusAtk === 1 &&
    statsAtF5.spireBonusHp === 10 &&
    spState.hero.maxHp === baseSpHp + 40 &&
    statsAtF10.spireBonusAtk === 2 &&
    statsAtF10.spireBonusHp === 20 &&
    statsAtF20.spireBonusAtk === 4 &&
    statsAtF20.spireBonusHp === 40 &&
    statsAtF20.totalAtk === statsWithoutSpire.totalAtk + 4 &&
    spState.spiritCoins === baseSpCoins + 10 &&
    spState.materials.star_quartz === baseSpQuartz + 6 &&
    spF10.newlyClaimedMilestones.length === 1 &&
    spF20.newlyClaimedMilestones.length === 1,
  'endless_spire_f5_f10_f20_milestones_award_permanent_atk_hp_and_onetime_bounties'
);

// Boss Floor 3 clear opens 3-choice Spire Blessing Draft, pauses, and choosing applies boon & advances to Floor 4
let draftHookFired = null;
const spCombat = new Combat25D({
  encounterId: 'endless_mana_spire',
  tileModifiers: { enemyHpMult: 1, enemyAtkMult: 1, lootBonusPct: 35, totalMana: 6, dominantElement: 'light' },
  heroStats: LandMake.getEffectiveHeroStats(spState),
  hero: spState.hero,
  corral: spState.corral,
  golem: spState.golem,
  onSpireDraftReady: (d) => { draftHookFired = d; },
});
spCombat._spawnEndlessFloor(3);
const f3Boss = spCombat.enemies[0];
const f3IsBoss = Boolean(f3Boss && f3Boss.isBoss);
// Kill F3 boss and tick update to trigger Boss Floor 3 Blessing Draft!
f3Boss.hp = 0;
spCombat.update(0.05, {});
const draftChoices = spCombat.pendingSpireDraft && spCombat.pendingSpireDraft.choices;
const atkBeforeBoon = spCombat.heroStats.totalAtk;
const maxHpBeforeBoon = spCombat.player.maxHp;
const chosenId = draftChoices ? draftChoices[0].id : null;
const pickRes = chosenId ? spCombat.chooseSpireBlessing(chosenId) : { ok: false };
const hudAfterPick = spCombat.getSpireHudSnapshot();
check(
  f3IsBoss &&
    draftHookFired !== null &&
    Array.isArray(draftChoices) &&
    draftChoices.length === 3 &&
    pickRes.ok === true &&
    spCombat.paused === false &&
    spCombat.endlessFloor === 4 &&
    hudAfterPick &&
    hudAfterPick.floor === 4 &&
    hudAfterPick.activeBlessings.length === 1 &&
    (spCombat.heroStats.totalAtk >= atkBeforeBoon || spCombat.player.maxHp >= maxHpBeforeBoon),
  'endless_spire_boss_floor_3_triggers_3choice_blessing_draft_and_advances_to_floor_4'
);

// Save v7 round-trip & legacy backfill preserves endlessMilestonesClaimed & schemaVersion === 7
const spSaved = LandMake.serializeGameState(spState);
const spLoaded = LandMake.deserializeGameState(spSaved, { silent: true });
const spLegacy = JSON.parse(spSaved);
delete spLegacy.endlessMilestonesClaimed;
const spLegacyLoaded = LandMake.deserializeGameState(JSON.stringify(spLegacy), { silent: true });
check(
  spLoaded.ok &&
    spLoaded.state.schemaVersion === 7 &&
    spLoaded.state.endlessMilestonesClaimed.length === 3 &&
    spLegacyLoaded.ok &&
    spLegacyLoaded.state.schemaVersion === 7 &&
    Array.isArray(spLegacyLoaded.state.endlessMilestonesClaimed),
  'endless_spire_milestones_roundtrip_and_backfill_cleanly_under_save_v7'
);

// === NEXT UNMASTERED BOSS HELPER FOR INSTANT REMATCH LOOP ===
const nuState = LandMake.createInitialGameState();
const allRmBosses = CodexData.buildBossRematchCodex(nuState, Schemas, WeaponStyles);
const nb0 = allRmBosses[0];
const nb1 = allRmBosses[1];
const nb2 = allRmBosses[2];
nuState.bestiary[nb0.id] = 1;
nuState.bestiary[nb1.id] = 1;
nuState.bestiary[nb2.id] = 1;
const pickAfter0 = CodexData.findNextUnmasteredBoss(nuState, Schemas, nb0.id);
LandMake.completeBossRematch(nuState, nb1.id, nb1.parTimes.goldSec - 2, {});
const pickAfter0Skip1 = CodexData.findNextUnmasteredBoss(nuState, Schemas, nb0.id);
const pickWrapFrom2 = CodexData.findNextUnmasteredBoss(nuState, Schemas, nb2.id);
LandMake.completeBossRematch(nuState, nb0.id, nb0.parTimes.goldSec - 2, {});
LandMake.completeBossRematch(nuState, nb2.id, nb2.parTimes.goldSec - 2, {});
const pickWhenAllGold = CodexData.findNextUnmasteredBoss(nuState, Schemas, nb0.id);
check(
  pickAfter0 &&
    pickAfter0.id === nb1.id &&
    pickAfter0Skip1 &&
    pickAfter0Skip1.id === nb2.id &&
    pickWrapFrom2 &&
    pickWrapFrom2.id === nb0.id &&
    pickWhenAllGold === null,
  'codex_find_next_unmastered_boss_skips_gold_wraps_and_returns_null_when_all_gold'
);

// === BOSS RUSH COLISEUM TIME-ATTACK MEDALS, FIRST-GOLD BOUNTY & LIVE SPLIT HUD ===
const rushState = LandMake.createInitialGameState();
const rushCoinsBefore = rushState.spiritCoins;
const rBrz = LandMake.completeBossRush(rushState, 175.0, { gold: 0 });
const rSlv = LandMake.completeBossRush(rushState, 120.0, { gold: 0 });
const rGld = LandMake.completeBossRush(rushState, 82.4, { gold: 0 });
const rSlow = LandMake.completeBossRush(rushState, 190.0, { gold: 0 });
const rGld2 = LandMake.completeBossRush(rushState, 75.0, { gold: 0 });
const rushMedalCombat = new Combat25D({
  encounterId: 'boss_rush_coliseum',
  bossRushBestTime: rushState.bossRushBestTime,
  tileModifiers: { enemyHpMult: 1, enemyAtkMult: 1, lootBonusPct: 40, dominantElement: 'light' },
  heroStats: LandMake.getEffectiveHeroStats(rushState),
  hero: rushState.hero,
  corral: rushState.corral,
  golem: rushState.golem,
});
rushMedalCombat.time = 88.0; // Within 10s warning window before 95s Gold Par!
const rushPaceWarn = rushMedalCombat.getBossRushPaceSnapshot();
rushMedalCombat.time = 130.0;
const rushPaceSilver = rushMedalCombat.getBossRushPaceSnapshot();
const rushSaved = LandMake.serializeGameState(rushState);
const rushLegacy = JSON.parse(rushSaved);
delete rushLegacy.bossRushMedal;
delete rushLegacy.bossRushGoldClaimed;
const rushLoaded = LandMake.deserializeGameState(JSON.stringify(rushLegacy), { silent: true });
check(
  rBrz.medal === 'bronze' &&
    rSlv.medal === 'silver' &&
    rGld.medal === 'gold' &&
    rGld.firstGold === true &&
    rGld.spiritCoinsEarned === 3 &&
    rGld.goldBounty === 150 &&
    rushState.spiritCoins === rushCoinsBefore + 3 &&
    rushState.bossRushMedal === 'gold' &&
    rSlow.medal === 'bronze' &&
    rGld2.firstGold === false &&
    rushPaceWarn &&
    rushPaceWarn.currentMedal === 'gold' &&
    rushPaceWarn.warnGold === true &&
    rushPaceWarn.bestTime === 75.0 &&
    rushPaceSilver.currentMedal === 'silver' &&
    rushLoaded.ok &&
    rushLoaded.state.schemaVersion === 7 &&
    rushLoaded.state.bossRushMedal === null &&
    rushLoaded.state.bossRushGoldClaimed === false,
  'boss_rush_coliseum_medals_first_gold_bounty_live_pace_and_save_v7_backfill'
);

// === DAILY SEEDED CHALLENGES, 6 SPIRE MUTATORS, STREAK CHEST & SAVE V7 BACKFILL ===
const dailyState = LandMake.createInitialGameState();
const dDay1 = '2026-12-22';
const dDay2 = '2026-12-23';
const dDay3 = '2026-12-24';
const dSum1 = DailyChallenges.summarizeDailyState(dailyState, dDay1);
const dMut1a = DailyChallenges.getDailySpireMutator(dDay1);
const dMut1b = DailyChallenges.getDailySpireMutator(dDay1);
const dBoss3a = DailyChallenges.pickDailySpireBossForFloor(dDay1, 3, Schemas);
const dBoss3b = DailyChallenges.pickDailySpireBossForFloor(dDay1, 3, Schemas);
const dDraft = DailyChallenges.rollDailySpireBlessingDraft(dDay1, 3, [], DungeonExpeditions);
const reroll1 = DailyChallenges.rerollDailyContract(dailyState, dSum1.contracts[0].id, dDay1);
const reroll2 = DailyChallenges.rerollDailyContract(dailyState, dSum1.contracts[1].id, dDay1);
// Complete & claim all 3 contracts on Day 1, Day 2, Day 3 to verify 3-day streak & milestone!
const claimDay = (dateKey) => {
  const s = DailyChallenges.summarizeDailyState(dailyState, dateKey);
  for (const c of s.contracts) {
    DailyChallenges.recordDailyProgress(dailyState, c.eventType, c.target, dateKey);
    const cr = DailyChallenges.claimDailyContract(dailyState, c.id, dateKey);
    assert.equal(cr.ok, true);
  }
  return DailyChallenges.claimDailyFullClearChest(dailyState, dateKey);
};
const chest1 = claimDay(dDay1);
const chest2 = claimDay(dDay2);
const chest3 = claimDay(dDay3);
const chest3Dup = DailyChallenges.claimDailyFullClearChest(dailyState, dDay3);
const dSpireRec = DailyChallenges.recordDailySpireResult(dailyState, 4, dDay3);
const dSpireCombat = new Combat25D({
  encounterId: 'endless_mana_spire',
  dailySeedKey: dDay3,
  dailySpireBest: dSpireRec.bestFloor,
  tileModifiers: { enemyHpMult: 1, enemyAtkMult: 1, lootBonusPct: 40, dominantElement: 'light' },
  heroStats: LandMake.getEffectiveHeroStats(dailyState),
  hero: dailyState.hero,
  corral: dailyState.corral,
  golem: dailyState.golem,
});
const dSpireHud = dSpireCombat.getSpireHudSnapshot();
const dSaved = LandMake.serializeGameState(dailyState);
const dLegacy = JSON.parse(dSaved);
delete dLegacy.dailyChallenges;
const dLoaded = LandMake.deserializeGameState(JSON.stringify(dLegacy), { silent: true });
check(
  DailyChallenges.DAILY_SPIRE_MUTATORS.length === 6 &&
    dMut1a.id === dMut1b.id &&
    dBoss3a === dBoss3b &&
    dDraft.length === 3 &&
    reroll1.ok === true &&
    reroll2.ok === false &&
    chest1.ok &&
    chest1.streak === 1 &&
    chest2.ok &&
    chest2.streak === 2 &&
    chest3.ok &&
    chest3.streak === 3 &&
    chest3.unlockedMilestones.some((m) => m.days === 3) &&
    chest3Dup.ok === false &&
    dSpireRec.isNewDailyBest === true &&
    dSpireRec.bestFloor === 4 &&
    dSpireHud &&
    dSpireHud.dailySeedKey === dDay3 &&
    dSpireHud.dailyMutator &&
    dSpireHud.dailySpireBest === 4 &&
    dLoaded.ok &&
    dLoaded.state.schemaVersion === 7 &&
    dLoaded.state.dailyChallenges &&
    Array.isArray(dLoaded.state.dailyChallenges.contracts) &&
    dLoaded.state.dailyChallenges.contracts.length === 3,
  'daily_seeded_challenges_6_mutators_streak_milestones_spire_hud_and_save_v7_backfill'
);

// === COMBAT DIFFICULTY OVERHAUL: ANTI-STUNLOCK POISE, BOSS ARMOR & TOTAL ATK SOFT-CAP ===
const poiseState = LandMake.createInitialGameState();
const poiseFight = new Combat25D({
  encounterId: 'moss_glade_skirmish',
  tileModifiers: { enemyHpMult: 1, enemyAtkMult: 1, lootBonusPct: 0, dominantElement: 'earth' },
  heroStats: { ...LandMake.getEffectiveHeroStats(poiseState), totalAtk: 60 },
  hero: poiseState.hero,
  corral: poiseState.corral,
  golem: poiseState.golem,
});
const pEnemy = poiseFight.enemies[0];
pEnemy.hp = 500;
pEnemy.maxHp = 500;
// 3 consecutive light stun hits trigger anti-stunlock Poise super-armor!
poiseFight._damageEnemy(pEnemy, 10, 1, false, false);
poiseFight._damageEnemy(pEnemy, 10, 1, false, false);
poiseFight._damageEnemy(pEnemy, 10, 1, false, false);
const poiseActive = (pEnemy.poiseArmorTimer || 0) > 1.5;
pEnemy.state = 'windup';
pEnemy.stateTimer = 0.25;
poiseFight._damageEnemy(pEnemy, 10, 1, false, false);
const resistedStunlock = pEnemy.state === 'windup';
check(
  poiseFight.heroStats.totalAtk < 60 &&
    poiseFight.heroStats.totalAtk > 35 &&
    poiseActive &&
    resistedStunlock,
  'combat_difficulty_overhaul_poise_super_armor_and_atk_soft_cap'
);

// === LIVING 6x6 WORLD EVENTS: RIFTS, CARAVAN, LEY-LINE SURGE, MILESTONES, RESHAPE, NG+ & SAVE v7 ===
const weState = LandMake.createInitialGameState();
weState.gold = 500;
weState.inventoryArtifacts = [
  'mailbox',
  'mossy_stone',
  'flame_crystal',
  'sunken_bell',
  'amber_harp',
  'crown_of_thorns',
  'glass_prism',
];
// 0-1 playable Lands -> 0 events
LandMake.placeArtifact(weState, 'mailbox', 2, 2);
LandMake.placeArtifact(weState, 'mossy_stone', 3, 2);
const weSum1 = LandMake.summarizeWorldEvents(weState);
// 2 playable Lands -> 1 event
LandMake.placeArtifact(weState, 'flame_crystal', 3, 3);
const weSum2 = LandMake.summarizeWorldEvents(weState);
const countEvents = (s) => (s.active.rift ? 1 : 0) + (s.active.caravan ? 1 : 0) + (s.active.surge ? 1 : 0);
// 4 playable Lands -> 2 events
LandMake.placeArtifact(weState, 'sunken_bell', 2, 3);
LandMake.placeArtifact(weState, 'amber_harp', 1, 3);
const weSum4 = LandMake.summarizeWorldEvents(weState);
// 6 playable Lands -> full trio (Caravan + Rift + Ley-Line Surge) on 3 distinct Lands!
LandMake.placeArtifact(weState, 'crown_of_thorns', 1, 2);
LandMake.placeArtifact(weState, 'glass_prism', 1, 1);
const weSum6 = LandMake.summarizeWorldEvents(weState);
const trioArts = new Set([
  weSum6.active.rift && weSum6.active.rift.artifactId,
  weSum6.active.caravan && weSum6.active.caravan.artifactId,
  weSum6.active.surge && weSum6.active.surge.artifactId,
].filter(Boolean));

// Forecast vs next day deterministic parity
const weForecast = WorldEvents.forecastNextDay(weState, Schemas);
LandMake.advanceManaDay(weState);
const weNextSum = LandMake.summarizeWorldEvents(weState);
const forecastMatched =
  weForecast.caravan &&
  weNextSum.active.caravan &&
  weForecast.caravan.artifactId === weNextSum.active.caravan.artifactId &&
  weForecast.rift &&
  weNextSum.active.rift &&
  weForecast.rift.artifactId === weNextSum.active.rift.artifactId &&
  weForecast.surge &&
  weNextSum.active.surge &&
  weForecast.surge.artifactId === weNextSum.active.surge.artifactId;

// Ley-Line Surge amplifies tile & neighbor Spirit Mana + Loot + Combat Boon + HUD snapshot
const surgeArtId = weNextSum.active.surge.artifactId;
const surgePos = weState.placedArtifacts[surgeArtId];
const surgeTile = weState.grid[surgePos.row][surgePos.col];
const hadSurgeOnTileBeforeClear = Boolean(surgeTile.modifiers.leyLineSurge);
const surgeCombat = new Combat25D({
  encounterId: Schemas.ARTIFACTS[surgeArtId].encounterId,
  artifactId: surgeArtId,
  tileModifiers: surgeTile.modifiers,
  leyLineSurge: surgeTile.modifiers.leyLineSurge,
  heroStats: LandMake.getEffectiveHeroStats(weState),
  hero: weState.hero,
  corral: weState.corral,
  golem: weState.golem,
});
const surgeHud = surgeCombat.getWorldEventHudSnapshot();
const surgeNormalComplete = LandMake.completeEncounter(weState, surgeArtId, { gold: 30, xp: 20 });

// Rift Anomaly Combat: No Encounters preserves waves, TTK DDA stays active (not bypassed), HUD badge active, completion awards spoils
const riftEnc = LandMake.buildRiftEncounter(weState);
const riftCombat = new Combat25D({
  customEncounter: riftEnc,
  artifactId: riftEnc.artifactId,
  noEncounters: true,
  tileModifiers: { enemyHpMult: 1, enemyAtkMult: 1, lootBonusPct: 20, dominantElement: riftEnc.anomaly.element },
  heroStats: LandMake.getEffectiveHeroStats(weState),
  hero: weState.hero,
  corral: weState.corral,
  golem: weState.golem,
});
const riftHud = riftCombat.getWorldEventHudSnapshot();
const riftDdaSnap = riftCombat.getDdaSnapshot();
const riftComplete = LandMake.completeRiftEncounter(weState, riftEnc.riftAnomalyId, { gold: 40 });

// Wandering Caravan: purchase item, block duplicate, Defend Caravan unlocks bonus stock & +15% discount & triggers 3-event Milestone!
const carOffersBefore = WorldEvents.getCaravanOfferings(weState, Schemas);
const discBefore = WorldEvents.computeCaravanDiscountPct(weState, Schemas);
const buyOk = LandMake.purchaseCaravanItem(weState, carOffersBefore[0].id);
const buyDup = LandMake.purchaseCaravanItem(weState, carOffersBefore[0].id);
const carDefEnc = LandMake.buildCaravanDefenseEncounter(weState);
const carDefCombat = new Combat25D({
  customEncounter: carDefEnc,
  artifactId: carDefEnc.artifactId,
  noEncounters: true,
  tileModifiers: { enemyHpMult: 1, enemyAtkMult: 1, lootBonusPct: 20, dominantElement: 'earth' },
  heroStats: LandMake.getEffectiveHeroStats(weState),
  hero: weState.hero,
  corral: weState.corral,
  golem: weState.golem,
});
const carDefHud = carDefCombat.getWorldEventHudSnapshot();
const hpBeforeMilestone = weState.hero.maxHp;
const carDefDone = LandMake.completeCaravanDefense(weState, { gold: 35 });
const hpAfterMilestone = weState.hero.maxHp;
const carOffersAfter = WorldEvents.getCaravanOfferings(weState, Schemas);
const discAfter = WorldEvents.computeCaravanDiscountPct(weState, Schemas);
const effAfterMilestone = LandMake.getEffectiveHeroStats(weState);

// Reshape Land carries attached event with its Artifact to new coordinates ((2,1) is always adjacent to Home at (2,2))
const carArtId = weState.worldEvents.active.caravan.artifactId;
const relocLift = LandMake.relocateArtifact(weState, carArtId);
const relocPlace = LandMake.placeArtifact(weState, carArtId, 2, 1);
const carStillOnArt = weState.worldEvents.active.caravan && weState.worldEvents.active.caravan.artifactId === carArtId;

// Save Schema v7 backfill & NG+ Chronicle preservation
const weSerialized = LandMake.serializeGameState(weState);
const weLegacy = JSON.parse(weSerialized);
delete weLegacy.worldEvents;
delete weLegacy.daysPassed;
const weDeserialized = LandMake.deserializeGameState(JSON.stringify(weLegacy), { silent: true });

LandMake.startNewGamePlus(weState);
const ngChronicleKept = weState.worldEvents.chronicle.totalResolved === 3 && weState.worldEvents.active.rift === null && weState.worldEvents.active.caravan === null;
const weAudioInst = new sandbox.LOM.StorybookAudio();
weAudioInst.playRiftWarp();
weAudioInst.playCaravanBell();
weAudioInst.playLeyLineSurge();
const weAudioCues = sandbox.LOM.StorybookAudio.getWorldEventCueList();

check(
  countEvents(weSum1) === 0 &&
    countEvents(weSum2) === 1 &&
    countEvents(weSum4) === 2 &&
    countEvents(weSum6) === 3 &&
    trioArts.size === 3 &&
    forecastMatched,
  'living_world_events_progressive_scaling_and_forecast_parity'
);
check(
  hadSurgeOnTileBeforeClear &&
    surgeHud &&
    surgeHud.kind === 'surge' &&
    surgeNormalComplete.surgeOutcome &&
    !surgeNormalComplete.surgeOutcome.alreadyChanneled,
  'living_world_events_leyline_surge_map_boost_combat_boon_and_channel'
);
check(
  Boolean(riftEnc) &&
    riftCombat.enemies.length > 0 &&
    riftHud &&
    riftHud.kind === 'rift' &&
    riftDdaSnap &&
    riftDdaSnap.bypassed === false &&
    riftComplete.ok,
  'living_world_events_mana_rift_no_encounters_dda_and_stabilize'
);
check(
  buyOk.ok &&
    buyDup.ok === false &&
    carDefCombat.enemies.length > 0 &&
    carDefHud &&
    carDefHud.kind === 'caravan_defense' &&
    carDefDone.ok &&
    carDefDone.newlyUnlockedMilestones.length === 1 &&
    carDefDone.newlyUnlockedMilestones[0].id === 'leyline_wayfarer' &&
    carOffersAfter.some((o) => o.id === WorldEvents.CARAVAN_BONUS_ITEM.id) &&
    discAfter > discBefore &&
    effAfterMilestone.worldEventsBonusAtk === 1 &&
    effAfterMilestone.worldEventsBonusHp === 10 &&
    hpAfterMilestone >= hpBeforeMilestone + 10,
  'living_world_events_caravan_trade_defense_and_chronicle_milestones'
);
check(
  relocLift.ok &&
    relocPlace.ok &&
    carStillOnArt &&
    weDeserialized.ok &&
    weDeserialized.state.schemaVersion === 7 &&
    Boolean(weDeserialized.state.worldEvents) &&
    ngChronicleKept &&
    weState.hero.maxHp === 120 &&
    weAudioCues.includes('playRiftWarp') &&
    weAudioCues.includes('playCaravanBell') &&
    weAudioCues.includes('playLeyLineSurge'),
  'living_world_events_reshape_ngplus_save_v7_backfill_and_audio_cues'
);

// === JUMI GEM-CORE WORKSHOP: CUT, POLISH, TIER-INHERITING FUSION, 4 SOCKETS, 6 RESONANCE SETS, PROCS, PRESETS, NG+ & SAVE v7 ===
const jState = LandMake.createInitialGameState();
jState.gold = 900;
jState.spiritCoins = 5;
jState.essences = { earth: 10, fire: 10, water: 10, wind: 10, light: 10, dark: 10 };
const jInitSum = LandMake.summarizeJumiWorkshop(jState);
// Starter 2 shards + 1 Tier-1 Pearl Core
LandMake.awardJumiShards(jState, 4, 'Test');
const cutRuby = LandMake.cutJumiGem(jState, 'ruby');
const cutSaph = LandMake.cutJumiGem(jState, 'sapphire');
const cutOnyx = LandMake.cutJumiGem(jState, 'onyx');
const cutEmerald = LandMake.cutJumiGem(jState, 'emerald');
const cutPearl2 = LandMake.cutJumiGem(jState, 'pearl');
const polRuby = LandMake.polishJumiGem(jState, cutRuby.gem.uid); // Ruby -> Tier 2
const fuseAlex = LandMake.fuseJumiGems(jState, 'fuse_alexandrite', cutRuby.gem.uid, cutSaph.gem.uid); // Inherits Tier 2!
const fuseOpal = LandMake.fuseJumiGems(jState, 'fuse_twilight_opal', cutPearl2.gem.uid, cutOnyx.gem.uid); // Tier 1

check(
  jInitSum.shards === 2 &&
    jInitSum.gems.length === 1 &&
    jInitSum.gems[0].gemId === 'pearl' &&
    cutRuby.ok &&
    cutSaph.ok &&
    polRuby.ok &&
    polRuby.gem.tier === 2 &&
    fuseAlex.ok &&
    fuseAlex.gem.gemId === 'alexandrite' &&
    fuseAlex.inheritedTier === 2 &&
    fuseOpal.ok &&
    fuseOpal.gem.gemId === 'twilight_opal',
  'jumi_workshop_starter_cut_polish_and_tier_inheriting_fusion'
);

// Socket 2 Mythics + Emerald + Starter Pearl across 4 sockets -> 4 Resonance Sets incl. Sovereign Jumi Heart + Lapidary Milestone!
const sW0 = LandMake.socketJumiGem(jState, 'weapon', 0, fuseAlex.gem.uid);
const sW1 = LandMake.socketJumiGem(jState, 'weapon', 1, fuseOpal.gem.uid);
const sA0 = LandMake.socketJumiGem(jState, 'armor', 0, cutEmerald.gem.uid);
const sA1 = LandMake.socketJumiGem(jState, 'armor', 1, 'gem_1');
const jEff = LandMake.getEffectiveHeroStats(jState);
const jActiveSetIds = new Set(jEff.jumiProfile.activeSets.map((s) => s.id));

check(
  sW0.ok &&
    sW1.ok &&
    sA0.ok &&
    sA1.ok &&
    jActiveSetIds.has('alexandrite_prism') &&
    jActiveSetIds.has('onyx_eclipse') &&
    jActiveSetIds.has('emerald_bastion') &&
    jActiveSetIds.has('sovereign_jumi_heart') &&
    jEff.jumiProfile.isSovereignCrown === true &&
    jEff.jumiProfile.procCdMult === 0.8 &&
    jEff.jumiBonusAtk > 0 &&
    jEff.jumiBonusDef > 0 &&
    jEff.jumiBonusHp > 0 &&
    jState.hero.maxHp >= 110 + jEff.jumiBonusHp &&
    jEff.jumiProfile.almanac.tier >= 2,
  'jumi_workshop_4_sockets_resonance_sets_sovereign_crown_and_milestones'
);

// Combat procs, Sovereign cooldown scaling & HUD snapshot
const jCombat = new Combat25D({
  encounterId: 'moss_glade_skirmish',
  tileModifiers: { enemyHpMult: 1, enemyAtkMult: 1, lootBonusPct: 0, dominantElement: 'earth' },
  heroStats: jEff,
  hero: jState.hero,
  corral: jState.corral,
  golem: jState.golem,
});
const jHud = jCombat.getJumiHudSnapshot();
const jFoe = jCombat.enemies[0];
jFoe.hp = 400;
jFoe.maxHp = 400;
jFoe.x = jCombat.player.x + 50;
jFoe.z = jCombat.player.z;
const hpBeforeProc = jFoe.hp;
const fired1 = jCombat._triggerJumiProcs('crit', jFoe);
const fired2Immediate = jCombat._triggerJumiProcs('crit', jFoe); // On cooldown!
check(
  jHud &&
    jHud.socketedCount === 4 &&
    jHud.isSovereignCrown === true &&
    jHud.colors.length === 4 &&
    fired1 >= 1 &&
    fired2Immediate === 0 &&
    jFoe.hp < hpBeforeProc &&
    jCombat.stats.jumiProcsTriggered >= 1 &&
    jCombat.jumiProcFlashTimer > 0,
  'jumi_workshop_combat_procs_cooldown_and_hud_snapshot'
);

// Loadout Preset A saves & restores all 4 Jumi sockets + Rift awards Raw Jumi Shard
const presetSave = LandMake.saveLoadoutPreset(jState, 'A');
LandMake.socketJumiGem(jState, 'weapon', 0, null);
LandMake.socketJumiGem(jState, 'armor', 1, null);
const afterClearCount = JumiWorkshop.getSocketedGems(jState).length;
const presetLoad = LandMake.applyLoadoutPreset(jState, 'A');
const afterRestoreCount = JumiWorkshop.getSocketedGems(jState).length;
const shardsBeforeRift = jState.jumiWorkshop.shards;
const riftShardRes = LandMake.completeRiftEncounter(jState, 'pyroclasm_rift', { gold: 20 });
check(
  presetSave.ok &&
    afterClearCount === 2 &&
    presetLoad.ok &&
    afterRestoreCount === 4 &&
    riftShardRes.jumiShardsGained === 1 &&
    jState.jumiWorkshop.shards === shardsBeforeRift + 1,
  'jumi_workshop_loadout_presets_and_shard_drops'
);

// Save Schema v7 backfill, NG+ carryover & Audio cues
const jSaved = LandMake.serializeGameState(jState);
const jLegacy = JSON.parse(jSaved);
delete jLegacy.jumiWorkshop;
const jBackfilled = LandMake.deserializeGameState(JSON.stringify(jLegacy), { silent: true });
const gemCountBeforeNg = jState.jumiWorkshop.gems.length;
LandMake.startNewGamePlus(jState);
const jAudio = new sandbox.LOM.StorybookAudio();
jAudio.playGemSocket();
jAudio.playGemFuse();
jAudio.playGemProc('fire');
const jCues = sandbox.LOM.StorybookAudio.getJumiCueList();

check(
  jBackfilled.ok &&
    jBackfilled.state.schemaVersion === 7 &&
    jBackfilled.state.jumiWorkshop.shards === 2 &&
    jBackfilled.state.jumiWorkshop.gems.length === 1 &&
    jState.jumiWorkshop.gems.length === gemCountBeforeNg &&
    JumiWorkshop.getSocketedGems(jState).length === 4 &&
    jCues.includes('playGemSocket') &&
    jCues.includes('playGemFuse') &&
    jCues.includes('playGemProc'),
  'jumi_workshop_save_v7_backfill_ngplus_carryover_and_audio_cues'
);

// === STORYBOOK HEARTH KITCHEN & FEAST SYSTEM: 10 RECIPES, EXPERIMENTAL POT, MASTERPIECE, BENTO, MILESTONES, COMBAT HUD & SAVE v7 ===
const kState = LandMake.createInitialGameState();
kState.gold = 500;
kState.essences = { earth: 6, fire: 6, water: 6, wind: 6, light: 6, dark: 6 };
kState.hero.hp = 40;
kState.corral.petBond = 1;
const kGuestUnlock = sandbox.LOM.StoryGuests.ensureGuestState(kState);
kGuestUnlock.unlocked.push('sir_kettleton');
kGuestUnlock.activeGuestId = 'sir_kettleton';
kGuestUnlock.bondXp.sir_kettleton = 0;

const kInitSum = LandMake.summarizeHearthKitchen(kState);
const servedStarter = LandMake.serveKitchenBento(kState, 'bento_1');
check(
  kInitSum.pantrySpices === 2 &&
    kInitSum.bento.length === 1 &&
    kInitSum.bento[0].recipeId === 'bellgrape_honey_tart' &&
    servedStarter.ok &&
    kState.hero.hp === kState.hero.maxHp &&
    kState.corral.petBond === 2 &&
    kState.storyGuests.bondXp.sir_kettleton >= 15 &&
    kState.hearthKitchen.activeFeast &&
    kState.hearthKitchen.activeFeast.battlesRemaining === 3,
  'hearth_kitchen_starter_bento_serve_bonding_and_full_heal'
);

// Experimental Pot: mismatch saves ingredients & hints; matching Masterpiece scales buffs +25% & +1 battle!
const expMismatch = LandMake.cookKitchenExperimental(kState, 'dialaurel', 'water');
const spicesAfterMismatch = kState.hearthKitchen.pantrySpices;
const expMasterpiece = LandMake.cookKitchenExperimental(kState, 'dialaurel', 'fire', { packBento: true, forceMasterpiece: true });
const cookCarrot = LandMake.cookKitchenRecipe(kState, 'golden_carrot_potage', { packBento: false, forceMasterpiece: true });
check(
  expMismatch.ok === false &&
    expMismatch.mismatch === true &&
    spicesAfterMismatch === 2 &&
    expMasterpiece.ok &&
    expMasterpiece.packed === true &&
    expMasterpiece.masterpiece === true &&
    expMasterpiece.battles === 4 &&
    cookCarrot.ok &&
    cookCarrot.masterpiece === true &&
    cookCarrot.battles === 4 &&
    cookCarrot.activeFeast.buffs.hpBonus === 23,
  'hearth_kitchen_experimental_pot_safe_mismatch_masterpiece_and_bento'
);

// 3 recipes discovered -> Hearth Apprentice Milestone (+1 ATK, +10 HP, +10% Orchard Fruit Heal) + Combat HUD Pill
const kEff = LandMake.getEffectiveHeroStats(kState);
const kCombat = new Combat25D({
  encounterId: 'moss_glade_skirmish',
  tileModifiers: { enemyHpMult: 1, enemyAtkMult: 1, lootBonusPct: 0, dominantElement: 'earth' },
  heroStats: kEff,
  hero: kState.hero,
  corral: kState.corral,
  golem: kState.golem,
  orchard: { produce: 2 },
});
const kFeastHud = kCombat.getFeastHudSnapshot();
kCombat.player.hp = 50;
const kFruitRes = kCombat.useOrchardFruit();
check(
  kEff.orchardHealBonusPct === 10 &&
    kEff.kitchenBonusAtk >= 1 &&
    kEff.kitchenBonusHp >= 33 &&
    kFeastHud &&
    kFeastHud.masterpiece === true &&
    kFeastHud.battlesRemaining === 4 &&
    kFruitRes.ok &&
    kCombat.player.hp === 100,
  'hearth_kitchen_star_chef_milestones_combat_hud_and_orchard_heal'
);

// Battle tick spares Sparring Dojo, decrements on real clear & expires cleanly
const dojoTick = LandMake.consumeFeastBattle(kState, { isDojo: true });
LandMake.placeArtifact(kState, 'mailbox', 2, 2);
LandMake.placeArtifact(kState, 'mossy_stone', 3, 2);
const enc1 = LandMake.completeEncounter(kState, 'mossy_stone', { gold: 20, xp: 20 });
LandMake.consumeFeastBattle(kState);
LandMake.consumeFeastBattle(kState);
const expTick = LandMake.consumeFeastBattle(kState);
check(
  dojoTick.consumed === false &&
    dojoTick.remaining === 4 &&
    enc1.feastTick &&
    enc1.feastTick.consumed === true &&
    enc1.feastTick.remaining === 3 &&
    expTick.expired === true &&
    kState.hearthKitchen.activeFeast === null,
  'hearth_kitchen_battle_tick_spares_dojo_and_expires_cleanly'
);

// Save Schema v7 backfill, NG+ carryover & Audio cues
const kSaved = LandMake.serializeGameState(kState);
const kLegacy = JSON.parse(kSaved);
delete kLegacy.hearthKitchen;
const kBackfilled = LandMake.deserializeGameState(JSON.stringify(kLegacy), { silent: true });
const discBeforeNg = kState.hearthKitchen.cookbook.discoveredRecipes.length;
const bentoBeforeNg = kState.hearthKitchen.bento.length;
LandMake.startNewGamePlus(kState);
const kAudio = new sandbox.LOM.StorybookAudio();
kAudio.playKitchenSimmer();
kAudio.playMasterpieceChime();
kAudio.playFeastServe();
const kCues = sandbox.LOM.StorybookAudio.getKitchenCueList();

check(
  kBackfilled.ok &&
    kBackfilled.state.schemaVersion === 7 &&
    kBackfilled.state.hearthKitchen.pantrySpices === 2 &&
    kBackfilled.state.hearthKitchen.bento.length === 1 &&
    kState.hearthKitchen.cookbook.discoveredRecipes.length === discBeforeNg &&
    kState.hearthKitchen.bento.length === bentoBeforeNg &&
    kCues.includes('playKitchenSimmer') &&
    kCues.includes('playMasterpieceChime') &&
    kCues.includes('playFeastServe'),
  'hearth_kitchen_save_v7_backfill_ngplus_carryover_and_audio_cues'
);

// === BRANCHING MANA TREE LABYRINTH: 7-TIER GRAPH, BOONS, CURSES, COMBAT, RETREAT/DEFEAT, MASTERY, NG+ & SAVE v7 ===
const lState = LandMake.createInitialGameState();
lState.gold = 400;
const labStart = LandMake.startLabyrinthRun(lState, { seed: 42 });
const lRun = labStart.run;
const lTiers = new Set(lRun.nodes.map((n) => n.tier));
const lAllForward = lRun.nodes.every((n) => n.tier === 7 ? n.nextIds.length === 0 : n.nextIds.length >= 1);
const lT4 = lRun.nodes.find((n) => n.tier === 4);
const lT7 = lRun.nodes.find((n) => n.tier === 7);
check(
  labStart.ok &&
    lTiers.size === 7 &&
    lAllForward &&
    lT4 && lT4.kind === 'miniboss' &&
    lT7 && lT7.kind === 'boss',
  'mana_labyrinth_7_tier_branching_graph_connectivity'
);

// Enter Tier-1 combat with No Encounters ON -> enemies preserved, TTK DDA active, persistent HP, HUD pill & Boon Draft
const t1Reachable = ManaLabyrinth.getReachableNodeIds(lRun);
const enterT1 = LandMake.enterLabyrinthNode(lState, t1Reachable[0]);
const lCombat = new Combat25D({
  customEncounter: enterT1.encounter,
  artifactId: 'mana_seed',
  noEncounters: true,
  tileModifiers: { enemyHpMult: 1, enemyAtkMult: 1, lootBonusPct: 30, dominantElement: 'light' },
  heroStats: LandMake.getEffectiveHeroStats(lState),
  hero: lState.hero,
  corral: lState.corral,
  golem: lState.golem,
});
const lHud = lCombat.getLabyrinthHudSnapshot();
const lDda = lCombat.getDdaSnapshot();
const compT1 = LandMake.completeLabyrinthCombatNode(lState, t1Reachable[0], 70, { gold: 25 });
const pickBoon1 = LandMake.resolveLabyrinthEvent(lState, 'pick_boon', compT1.pendingDraft[0]);
check(
  enterT1.ok &&
    enterT1.requiresCombat === true &&
    lCombat.enemies.length > 0 &&
    lHud && lHud.tier === 1 &&
    lDda && lDda.bypassed === false &&
    compT1.ok &&
    compT1.gainedPetals >= 2 &&
    compT1.runHp > 70 &&
    pickBoon1.ok &&
    lRun.boons.length === 1,
  'mana_labyrinth_combat_modifiers_no_encounters_dda_hp_carryover_and_hud'
);

// Test Cursed Altar accept (+2 petals), Safe Retreat (100% bank), and Defeat (50% salvage)
const cursedNode = lRun.nodes.find((n) => n.kind === 'cursed_altar');
lRun.currentNodeId = lRun.nodes.find((n) => n.nextIds.includes(cursedNode.id)).id;
const enterCurse = LandMake.enterLabyrinthNode(lState, cursedNode.id);
const acceptCurse = LandMake.resolveLabyrinthEvent(lState, 'accept_curse');
const pocketBeforeRetreat = lRun.earnedPetals;
const retreatRes = LandMake.retreatLabyrinthRun(lState);

const failStart = LandMake.startLabyrinthRun(lState, { seed: 77 });
failStart.run.earnedPetals = 5;
const failRes = LandMake.failLabyrinthRun(lState);
check(
  enterCurse.ok &&
    acceptCurse.ok &&
    acceptCurse.bonusPetals === 2 &&
    retreatRes.ok &&
    retreatRes.bankedPetals === pocketBeforeRetreat &&
    failRes.ok &&
    failRes.bankedPetals === 3,
  'mana_labyrinth_shrine_cursed_altar_camp_and_retreat_vs_defeat_banking'
);

// Tier-7 Final Boss Victory + Permanent Astral Mastery upgrades boost global ATK & Max HP!
const bossRunRes = LandMake.startLabyrinthRun(lState, { seed: 99 });
const t7Node = bossRunRes.run.nodes.find((n) => n.tier === 7);
bossRunRes.run.pendingCombatNodeId = t7Node.id;
const bossClear = LandMake.completeLabyrinthCombatNode(lState, t7Node.id, 90, { gold: 50 });
const hpBeforeMast = lState.hero.maxHp;
const upMight = LandMake.upgradeLabyrinthMastery(lState, 'root_of_might');
const upVigor = LandMake.upgradeLabyrinthMastery(lState, 'canopy_of_vigor');
const effAfterMast = LandMake.getEffectiveHeroStats(lState);
check(
  bossClear.ok &&
    bossClear.victory === true &&
    bossClear.totalClears === 1 &&
    bossClear.jumiShardsGained === 1 &&
    upMight.ok &&
    upVigor.ok &&
    effAfterMast.labyrinthBonusAtk === 1 &&
    effAfterMast.labyrinthBonusHp === 12 &&
    lState.hero.maxHp >= hpBeforeMast + 12,
  'mana_labyrinth_tier7_boss_clear_and_permanent_astral_mastery_upgrades'
);

// Save Schema v7 backfill, NG+ carryover (clears activeRun, preserves Mastery/Petals) & Audio cues
LandMake.startLabyrinthRun(lState, { seed: 123 });
const lSaved = LandMake.serializeGameState(lState);
const lLegacy = JSON.parse(lSaved);
delete lLegacy.manaLabyrinth;
const lBackfilled = LandMake.deserializeGameState(JSON.stringify(lLegacy), { silent: true });
const petalsBeforeNg = lState.manaLabyrinth.astralPetals;
LandMake.startNewGamePlus(lState);
const lAudio = new sandbox.LOM.StorybookAudio();
lAudio.playLabyrinthStep();
lAudio.playCurseAccept();
lAudio.playAstralMastery();
const lCues = sandbox.LOM.StorybookAudio.getLabyrinthCueList();
check(
  lBackfilled.ok &&
    lBackfilled.state.schemaVersion === 7 &&
    Boolean(lBackfilled.state.manaLabyrinth) &&
    lState.manaLabyrinth.activeRun === null &&
    lState.manaLabyrinth.astralPetals === petalsBeforeNg &&
    lState.manaLabyrinth.mastery.root_of_might === 1 &&
    lState.manaLabyrinth.totalClears === 1 &&
    lCues.includes('playLabyrinthStep') &&
    lCues.includes('playCurseAccept') &&
    lCues.includes('playAstralMastery'),
  'mana_labyrinth_save_v7_backfill_ngplus_carryover_and_audio_cues'
);

// === WEAPON AWAKENING ART TREES: 36 NODES, STARTER AP, PREREQS, RESPEC, EVOLVED FINISHERS, HOT-SWAP, PRESETS, GRAND ARMS & SAVE v7 ===
const awState = LandMake.createInitialGameState();
// Starter 1 AP at Lv.1 allows immediate Tier 1 unlock, blocks skipping to Tier 2 or exceeding AP budget, and Free Respec refunds cleanly!
const awSkipFail = LandMake.unlockWeaponAwakeningNode(awState, 'sword', 'sword_a2');
const awSwordT1 = LandMake.unlockWeaponAwakeningNode(awState, 'sword', 'sword_a1');
const awNoApFail = LandMake.unlockWeaponAwakeningNode(awState, 'sword', 'sword_a2');
const awRespec = LandMake.respecWeaponAwakening(awState, 'sword');
check(
  awSkipFail.ok === false &&
    awSwordT1.ok === true &&
    awSwordT1.apRemaining === 0 &&
    awNoApFail.ok === false &&
    awRespec.ok === true &&
    awRespec.refunded === 1,
  'weapon_awakening_starter_ap_prerequisites_and_free_respec'
);

// Raise Sword & Bow Mastery to Lv.4 -> unlock full 3-tier paths -> verify Tier-3 Evolved Finisher & live [Q]/[E] hot-swap HUD pill!
awState.weaponMastery.sword = 100; // Lv.5 -> 5 AP
awState.weaponMastery.bow = 100;   // Lv.5 -> 5 AP
LandMake.unlockWeaponAwakeningNode(awState, 'sword', 'sword_a1');
LandMake.unlockWeaponAwakeningNode(awState, 'sword', 'sword_a2');
const awSwordT3 = LandMake.unlockWeaponAwakeningNode(awState, 'sword', 'sword_a3');
LandMake.unlockWeaponAwakeningNode(awState, 'bow', 'bow_a1');
LandMake.unlockWeaponAwakeningNode(awState, 'bow', 'bow_a2');
const awBowT3 = LandMake.unlockWeaponAwakeningNode(awState, 'bow', 'bow_a3');
// 6 total nodes unlocked across Sword + Bow -> Grand Arms Disciple Milestone (+1 ATK, +5% ST, +10% Mastery XP)!
const xpWithGrand = LandMake.addWeaponMasteryXp(awState, 'spear', 25);

const awCombat = new Combat25D({
  encounterId: 'moss_glade_skirmish',
  tileModifiers: { enemyHpMult: 1, enemyAtkMult: 1, lootBonusPct: 0, dominantElement: 'earth' },
  heroStats: LandMake.getEffectiveHeroStats(awState),
  hero: awState.hero,
  corral: awState.corral,
  golem: awState.golem,
});
const hudSword = awCombat.getAwakeningHudSnapshot();
const awFoe = awCombat.enemies[0];
awFoe.hp = 400;
awFoe.maxHp = 400;
awFoe.x = awCombat.player.x + 50;
awFoe.z = awCombat.player.z;
const foeHpBeforeFin = awFoe.hp;
const finFired = awCombat._triggerAwakenedFinisher(awCombat.player);
// Hot-swap to Bow mid-combat via updateHeroStats -> Awakening HUD pill switches immediately to Moonlight Ranger!
LandMake.switchWeaponClass(awState, 'bow');
awCombat.updateHeroStats(LandMake.getEffectiveHeroStats(awState), 'Bow!');
const hudBow = awCombat.getAwakeningHudSnapshot();
const projBeforeBowFin = awCombat.projectiles.length;
awCombat._triggerAwakenedFinisher(awCombat.player);
const projAfterBowFin = awCombat.projectiles.length;

check(
  awSwordT3.ok &&
    awBowT3.ok &&
    awBowT3.newlyUnlockedMilestones.some((m) => m.id === 'arms_disciple') &&
    xpWithGrand.xpApplied === 28 &&
    hudSword && hudSword.pathId === 'paladin_aegis' && hudSword.hasFinisher === true &&
    finFired === true &&
    awFoe.hp < foeHpBeforeFin &&
    awCombat.stats.awakenedFinishersUsed === 2 &&
    hudBow && hudBow.pathId === 'moonlight_ranger' && hudBow.hasFinisher === true &&
    projAfterBowFin === projBeforeBowFin + 3,
  'weapon_awakening_evolved_finishers_live_hotswap_and_grand_arms_milestone'
);

// Loadout Preset A saves & restores Active Path switches cleanly
LandMake.setWeaponAwakeningPath(awState, 'sword', 'tempest_blade');
const awPresetSave = LandMake.saveLoadoutPreset(awState, 'A');
LandMake.setWeaponAwakeningPath(awState, 'sword', 'paladin_aegis');
const awPresetLoad = LandMake.applyLoadoutPreset(awState, 'A');
const restoredSwordPath = awState.weaponAwakening.activePaths.sword;

// Save Schema v7 backfill, NG+ carryover & Audio cues
const awSaved = LandMake.serializeGameState(awState);
const awLegacy = JSON.parse(awSaved);
delete awLegacy.weaponAwakening;
const awBackfilled = LandMake.deserializeGameState(JSON.stringify(awLegacy), { silent: true });
const unlockedBeforeNg = WeaponAwakening.getTotalUnlockedCount(awState);
LandMake.startNewGamePlus(awState);
const awAudio = new sandbox.LOM.StorybookAudio();
awAudio.playAwakeningUnlock();
awAudio.playAwakenedFinisher();
awAudio.playAwakeningRespec();
const awCues = sandbox.LOM.StorybookAudio.getAwakeningCueList();

check(
  awPresetSave.ok &&
    awPresetLoad.ok &&
    restoredSwordPath === 'tempest_blade' &&
    awBackfilled.ok &&
    awBackfilled.state.schemaVersion === 7 &&
    Boolean(awBackfilled.state.weaponAwakening) &&
    WeaponAwakening.getTotalUnlockedCount(awState) === unlockedBeforeNg &&
    awCues.includes('playAwakeningUnlock') &&
    awCues.includes('playAwakenedFinisher') &&
    awCues.includes('playAwakeningRespec'),
  'weapon_awakening_presets_save_v7_backfill_ngplus_and_audio_cues'
);

// === 8-SPIRIT RESONANCE SANCTUARY: 4-NOTE HARMONY, QUICK CHARM, HARMONIC LOOM, PATRON HUD, 40/40 HOME MANA, NG+ & SAVE v7 ===
const sState = LandMake.createInitialGameState();
sState.gold = 300;
sState.spiritEssences.sala = 4;
const salaMotif = SpiritSanctuary.getSpiritMotif('sala');
// Free daily Harmony Session with Perfect motif -> +XP, +1 Essence, +1 Spirit Coin, streak=1!
const hPerf = LandMake.resolveSanctuaryHarmony(sState, 'sala', salaMotif);
// Second session same day costs 20g (Quick Harmonize)
const hQuick = LandMake.resolveSanctuaryHarmony(sState, 'sala', [], { quick: true });
// Harmonic Loom weaves 3 Sala Spirit Essences -> +1 Spirit Coin; Tribute offers 1 Coin + 25g -> +40 XP
const weaveOk = LandMake.weaveSanctuarySpiritCoin(sState, 'sala');
const tribOk = LandMake.offerSanctuaryTribute(sState, 'sala');
const setPat = LandMake.setSanctuaryPatron(sState, 'sala');

check(
  hPerf.ok &&
    hPerf.freeSession === true &&
    hPerf.perfect === true &&
    hPerf.spiritCoinsGained === 1 &&
    hPerf.perfectStreak === 1 &&
    hQuick.ok &&
    hQuick.freeSession === false &&
    hQuick.goldCost === 20 &&
    weaveOk.ok &&
    tribOk.ok &&
    tribOk.level >= 3 &&
    setPat.ok &&
    setPat.patron.id === 'sala',
  'spirit_sanctuary_harmony_minigame_quick_charm_loom_tribute_and_patron'
);

// Test 40/40 Grand Mana Harmony (Voice of the Mana Tree) -> +1 Spirit Mana on Home & neighbors + Combat Patron HUD!
LandMake.placeArtifact(sState, 'mailbox', 2, 2);
LandMake.placeArtifact(sState, 'mossy_stone', 3, 2);
const homeWispBefore = sState.grid[2][2].spirits.wisp;
for (const sid of SpiritSanctuary.SPIRIT_IDS) {
  sState.spiritSanctuary.spiritXp[sid] = 300; // Lv.5 each -> 40/40!
}
LandMake.recalculateMana(sState);
LandMake.evaluateResonances(sState);
const homeWispAfter = sState.grid[2][2].spirits.wisp;
const sEff = LandMake.getEffectiveHeroStats(sState);
const sCombat = new Combat25D({
  encounterId: 'moss_glade_skirmish',
  tileModifiers: { enemyHpMult: 1, enemyAtkMult: 1, lootBonusPct: 0, dominantElement: 'earth' },
  heroStats: sEff,
  hero: sState.hero,
  corral: sState.corral,
  golem: sState.golem,
});
const patHud = sCombat.getPatronHudSnapshot();
check(
  SpiritSanctuary.getTotalSpiritLevels(sState) === 40 &&
    homeWispAfter === Math.min(5, homeWispBefore + 1) &&
    sEff.sanctuaryProfile.spiritCallMult === 1.7 &&
    sEff.sanctuaryBonusAtk >= 12 &&
    sEff.sanctuaryBonusHp >= 74 &&
    patHud && patHud.id === 'sala' && patHud.level === 5,
  'spirit_sanctuary_40_40_grand_harmony_home_mana_and_patron_hud'
);

// Save Schema v7 backfill, NG+ carryover & Audio cues
const sSaved = LandMake.serializeGameState(sState);
const sLegacy = JSON.parse(sSaved);
delete sLegacy.spiritSanctuary;
const sBackfilled = LandMake.deserializeGameState(JSON.stringify(sLegacy), { silent: true });
LandMake.startNewGamePlus(sState);
const sAudio = new sandbox.LOM.StorybookAudio();
sAudio.playSanctuaryNote(0);
sAudio.playSanctuaryNote(3);
sAudio.playSanctuaryPerfect();
sAudio.playSpiritWeave();
const sCues = sandbox.LOM.StorybookAudio.getSanctuaryCueList();
check(
  sBackfilled.ok &&
    sBackfilled.state.schemaVersion === 7 &&
    Boolean(sBackfilled.state.spiritSanctuary) &&
    SpiritSanctuary.getTotalSpiritLevels(sState) === 40 &&
    sState.spiritSanctuary.activePatronId === 'sala' &&
    sCues.includes('playSanctuaryNote') &&
    sCues.includes('playSanctuaryPerfect') &&
    sCues.includes('playSpiritWeave'),
  'spirit_sanctuary_save_v7_backfill_ngplus_carryover_and_audio_cues'
);

// === GRAND CHRONICLE UNIFIED ALMANAC v4: 24 PILLARS, SVG DIPLOMA, FASTEST PATH SPOTLIGHT, 25/50/75/90/100% CROWNS, ETERNAL CROWN, NG+, SAVE v7 & AUDIO ===
const gaState = LandMake.createInitialGameState();
gaState.hero.name = 'Seraphina';
const gaInit = LandMake.summarizeGrandAlmanac(gaState);
// Cannot claim 25% Crown before reaching 25%
const earlyClaim = LandMake.claimGrandCrownTier(gaState, 'crown_25');

// Push 6 full pillars to 100% -> 6/24 = 25.0%+
gaState.endlessBestFloor = 20;
gaState.worldEvents.chronicle.totalResolved = 12;
gaState.hearthKitchen.cookbook.discoveredRecipes = HearthKitchen.RECIPE_CATALOG.map((r) => r.id);
gaState.guildHall.trophyIds = GuildContracts.GUILD_CONTRACTS.map((c) => c.id);
gaState.skyshipFleet.chartedRouteIds = SkyshipFleet.HORIZON_ROUTES.map((r) => r.id);
gaState.concertHall.unlockedPieces = ConcertHall.CONCERT_PIECES.map((p) => p.id);
const ga25 = LandMake.summarizeGrandAlmanac(gaState);
const hpBeforeCrown = gaState.hero.maxHp;
const goldBeforeCrown = gaState.gold;
const claim25 = LandMake.claimGrandCrownTier(gaState, 'crown_25');
const dup25 = LandMake.claimGrandCrownTier(gaState, 'crown_25');
const effCrown25 = LandMake.getEffectiveHeroStats(gaState);

// Max all 25 pillars -> 100.0% Eternal Sovereign Crown!
for (const id of Object.keys(Schemas.ARTIFACTS)) gaState.placedArtifacts[id] = { col: 0, row: 0 };
gaState.completedQuests = Schemas.QUESTS.map((q) => q.id);
gaState.jumiWorkshop.almanac.discoveredGems = Object.keys(JumiWorkshop.GEM_CATALOG);
gaState.jumiWorkshop.almanac.discoveredSets = JumiWorkshop.RESONANCE_SETS.map((s) => s.id);
gaState.orchard.almanac.discovered = Object.keys(HomeWorkshops.PRODUCE_CATALOG);
gaState.forgeCodex.synergies = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
gaState.forgeCodex.recipes = ['1', '2', '3', '4', '5', '6', '7', '8'];
for (const sid of SpiritSanctuary.SPIRIT_IDS) gaState.spiritSanctuary.spiritXp[sid] = 300;
for (const cid of WeaponAwakening.WEAPON_IDS) {
  gaState.weaponAwakening.unlocked[cid] = Object.values(WeaponAwakening.AWAKENING_TREES[cid].paths).flatMap((p) => p.nodes.map((n) => n.id));
}
for (const m of ManaLabyrinth.ASTRAL_MASTERY_NODES) gaState.manaLabyrinth.mastery[m.id] = m.maxLevel;
for (const b of Object.values(Schemas.ENEMIES).filter((e) => e.isBoss)) {
  gaState.bossRematchRecords[b.id] = { bestMedal: 'gold', bestTime: 25 };
}
for (const sp of PetColosseum.SPECIES_CATALOG) gaState.petColosseum.speciesStages[sp.id] = 3;
gaState.petColosseum.cupRibbons = PetColosseum.COLOSSEUM_CUPS.map((c) => c.id);
gaState.homeEstate.craftedIds = HomeEstate.FURNITURE_CATALOG.map((f) => f.id);
for (const ac of ArcanaGrimoire.ARCANA_CATALOG) gaState.arcanaGrimoire.cardRanks[ac.id] = 3;
gaState.alchemySatchel.totalBrewed = 10;
for (const rid of Object.keys(AlchemySatchel.RELIC_AWAKENING_DEFS)) gaState.alchemySatchel.relicAwakenings[rid] = 3;
for (const vil of VillageTheater.TOWNFOLK_CAST) gaState.villageTheater.hearts[vil.id] = 5;
for (const leg of sandbox.LOM.StarForge.LEGENDARY_WEAPONS) gaState.starForge.forgedStars[leg.id] = 1;
gaState.hallOfFame.unlockedTitles = sandbox.LOM.HallOfFame.MASTERY_TITLES.map((t) => t.id);
for (const fi of sandbox.LOM.FishingPier.FISH_CATALOG) gaState.fishingPier.discovered[fi.id] = { count: 1, bestCm: fi.crownCm, crown: true };
gaState.seasonalFestivals.stampedSeasons = sandbox.LOM.SeasonalFestivals.SEASONS.map((s) => s.id);
for (const tr of sandbox.LOM.ComboTrials.TRIALS) gaState.comboTrials.completed[tr.id] = true;

const ga100 = LandMake.summarizeGrandAlmanac(gaState);
const gaRadarSvg = ga100.radarSvg || GrandAlmanac.buildMasteryRadarSvg(ga100.radarAxes);
const claim90 = LandMake.claimGrandCrownTier(gaState, 'crown_90');
const claim100 = LandMake.claimGrandCrownTier(gaState, 'crown_100');
const effCrown100 = LandMake.getEffectiveHeroStats(gaState);
const gaDiploma = GrandAlmanac.buildDiplomaData(gaState);
const gaDiplomaSvg = GrandAlmanac.buildDiplomaSvg(gaDiploma);
const gaDiplomaTxt = GrandAlmanac.formatDiplomaText(gaDiploma);

// Save Schema v7 backfill, NG+ carryover & Audio cue
const gaSaved = LandMake.serializeGameState(gaState);
const gaLegacy = JSON.parse(gaSaved);
delete gaLegacy.grandAlmanac;
const gaBackfilled = LandMake.deserializeGameState(JSON.stringify(gaLegacy), { silent: true });
LandMake.startNewGamePlus(gaState);
const gaAudio = new sandbox.LOM.StorybookAudio();
gaAudio.playCrownMilestone();
const gaCues = sandbox.LOM.StorybookAudio.getAlmanacCueList();

check(
  gaInit.pillars.length === 25 &&
    Array.isArray(gaInit.radarAxes) && gaInit.radarAxes.length === 5 &&
    Boolean(gaInit.nextRecommendedPillar) &&
    gaInit.nextCrownTier && gaInit.nextCrownTier.id === 'crown_25' &&
    earlyClaim.ok === false &&
    ga25.totalPct >= 25 &&
    claim25.ok &&
    dup25.ok === false &&
    gaState.gold >= goldBeforeCrown + 200 &&
    effCrown25.grandCrownBonusAtk === 2 &&
    gaState.hero.maxHp >= hpBeforeCrown + 20 &&
    ga100.totalPct === 100 &&
    ga100.completedPillars === 25 &&
    ga100.radarAxes.every((ax) => ax.pct === 100 && ax.completedCount === 5) &&
    gaRadarSvg.startsWith('<svg') && gaRadarSvg.includes('100%') &&
    ga100.nextRecommendedPillar === null &&
    claim90.ok &&
    claim100.ok &&
    effCrown100.hasEternalCrown === true &&
    effCrown100.grandCrownBonusAtk === 12 &&
    gaDiploma.heroName === 'Seraphina' &&
    gaDiploma.totalPillars === 25 &&
    gaDiplomaSvg.startsWith('<svg') && gaDiplomaSvg.includes('Seraphina') && gaDiplomaSvg.includes('25-Pillar Grand Edition') &&
    gaDiplomaTxt.includes('Seraphina') && gaDiplomaTxt.includes('25/25 Pillars') && gaDiplomaTxt.includes('5-Axis Mastery:') &&
    gaBackfilled.ok &&
    gaBackfilled.state.schemaVersion === 7 &&
    Boolean(gaBackfilled.state.grandAlmanac) &&
    gaState.grandAlmanac.claimedTiers.includes('crown_100') &&
    gaCues.includes('playCrownMilestone'),
  'grand_almanac_25_pillars_5x5_radar_5_crowns_v5_diploma_spotlight_eternal_badge_save_v7_ngplus_and_audio'
);

// === GUILD HALL ELEMENTAL BOSS CONTRACTS: 8 CONTRACTS, 6 AFFIXES, RANK C-S+, COMBAT ENFORCEMENT, QUARTERMASTER, RANKS, SAVE v7, NG+ & AUDIO ===
const ghState = LandMake.createInitialGameState();
const ghMod0 = GuildContracts.compileAffixModifiers([]);
const ghMod1 = GuildContracts.compileAffixModifiers(['infernal_aura']);
const ghMod2 = GuildContracts.compileAffixModifiers(['infernal_aura', 'adamant_carapace']);
const ghMod3 = GuildContracts.compileAffixModifiers(['infernal_aura', 'adamant_carapace', 'stagger_ward']);
const ghMod4 = GuildContracts.compileAffixModifiers(['adamant_carapace', 'stagger_ward', 'frenzy_enrage', 'eclipse_shroud']);
check(
  ghMod0.rankMeta.rank === 'C' &&
    ghMod1.rankMeta.rank === 'B' &&
    ghMod2.rankMeta.rank === 'A' &&
    ghMod3.rankMeta.rank === 'S' &&
    ghMod4.rankMeta.rank === 'S+' &&
    ghMod4.rankMeta.grantsTrophy === true &&
    ghMod4.lockOrchardFruit === true &&
    ghMod4.bossStaggerBarMult === 1.4 &&
    ghMod4.bossHpMult === 1.35,
  'guild_contracts_affix_ranks_c_through_s_plus_and_modifiers'
);

// Build standard (C) vs S+ (4 affixes) Apex Duo encounter & verify No Encounters preservation, DDA bypass, Stagger Ward, Eclipse Shroud & Frenzy Enrage
const ghBaseEnc = LandMake.buildGuildContractEncounter(ghState, 'apex_duo_flame_tide', []);
const ghApexEnc = LandMake.buildGuildContractEncounter(ghState, 'apex_duo_flame_tide', ['adamant_carapace', 'stagger_ward', 'frenzy_enrage', 'eclipse_shroud']);
const ghBaseFight = new Combat25D({
  customEncounter: ghBaseEnc,
  heroStats: LandMake.getEffectiveHeroStats(ghState),
  hero: ghState.hero,
  corral: ghState.corral,
  orchard: ghState.orchard,
  noEncounters: true,
});
const ghApexFight = new Combat25D({
  customEncounter: ghApexEnc,
  heroStats: LandMake.getEffectiveHeroStats(ghState),
  hero: ghState.hero,
  corral: ghState.corral,
  orchard: ghState.orchard,
  noEncounters: true,
});
const ghBaseBoss = ghBaseFight.enemies[0];
const ghApexBoss = ghApexFight.enemies[0];
const ghFruitBlocked = ghApexFight.useOrchardFruit();
const ghHudSnap = ghApexFight.getGuildHuntHudSnapshot();

// Verify Frenzy Enrage (+25% Boss ATK below 50% HP)
ghApexFight.player.invuln = 0;
ghApexFight.player.hp = ghApexFight.player.maxHp;
ghApexBoss.hp = ghApexBoss.maxHp;
ghApexFight._hitPlayer(20, ghApexBoss, 'fire');
const dmgHighHp = ghApexFight.player.maxHp - ghApexFight.player.hp;
ghApexFight.player.invuln = 0;
ghApexFight.player.hp = ghApexFight.player.maxHp;
ghApexBoss.hp = Math.floor(ghApexBoss.maxHp * 0.4);
ghApexFight._hitPlayer(20, ghApexBoss, 'fire');
const dmgEnraged = ghApexFight.player.maxHp - ghApexFight.player.hp;

check(
  ghApexEnc.waves.length === 2 &&
    ghApexFight.enemies.length === 1 &&
    ghApexFight.isDdaBypassed() === true &&
    ghApexBoss.maxHp > ghBaseBoss.maxHp &&
    ghApexBoss.maxStagger === Math.round(ghBaseBoss.maxStagger * 1.4) &&
    ghFruitBlocked.ok === false &&
    ghHudSnap && ghHudSnap.rank === 'S+' && ghHudSnap.affixCount === 4 &&
    dmgEnraged > dmgHighHp,
  'guild_contracts_combat_affixes_dda_bypass_no_encounters_and_hud'
);

// Complete Rank S+ Contract -> Trophy + Bonus Seals + Hunter Rank Up + Boss DMG% Bonus + Quartermaster Exchange + Save v7 + NG+ + Audio
const ghAtkBefore = LandMake.getEffectiveHeroStats(ghState).totalAtk;
const ghHpBefore = ghState.hero.maxHp;
const ghClear = LandMake.completeGuildContract(ghState, 'apex_duo_flame_tide', ['adamant_carapace', 'stagger_ward', 'frenzy_enrage', 'eclipse_shroud'], { gold: 50 });
const ghStatsAfter = LandMake.getEffectiveHeroStats(ghState);
const shardsBefore = ghState.jumiWorkshop.shards;
const sealsBeforeBuy = ghState.guildHall.seals;
const lifetimeBeforeBuy = ghState.guildHall.lifetimeSeals;
const qmBuy = LandMake.buyGuildQuartermasterItem(ghState, 'qm_jumi_shard');

// Verify Hunter Rank Boss DMG % applies to Bosses in combat (100% deterministic: critChance 0 & fixed Math.random)
const _ghOrigRandom = sandbox.Math.random;
let bossDmgNoRank = 0;
let bossDmgWithRank = 0;
try {
  sandbox.Math.random = () => 0.5;
  const ghNoRankFight = new Combat25D({
    customEncounter: ghBaseEnc,
    heroStats: Object.assign({}, ghStatsAfter, { guildBossDmgPct: 0, critChance: 0 }),
    hero: ghState.hero,
    corral: ghState.corral,
  });
  const ghBonusFight = new Combat25D({
    customEncounter: ghBaseEnc,
    heroStats: Object.assign({}, ghStatsAfter, { critChance: 0 }),
    hero: ghState.hero,
    corral: ghState.corral,
  });
  const bossHpBeforeNoRank = ghNoRankFight.enemies[0].hp;
  ghNoRankFight._damageEnemy(ghNoRankFight.enemies[0], 40, 1, false, false);
  bossDmgNoRank = bossHpBeforeNoRank - ghNoRankFight.enemies[0].hp;

  const bossHpBeforeRankHit = ghBonusFight.enemies[0].hp;
  ghBonusFight._damageEnemy(ghBonusFight.enemies[0], 40, 1, false, false);
  bossDmgWithRank = bossHpBeforeRankHit - ghBonusFight.enemies[0].hp;
} finally {
  sandbox.Math.random = _ghOrigRandom;
}

const ghSaved = LandMake.serializeGameState(ghState);
const ghLegacy = JSON.parse(ghSaved);
delete ghLegacy.guildHall;
const ghBackfilled = LandMake.deserializeGameState(JSON.stringify(ghLegacy), { silent: true });
LandMake.startNewGamePlus(ghState);
const ghAudio = new sandbox.LOM.StorybookAudio();
ghAudio.playGuildHorn();
ghAudio.playContractStamp();
ghAudio.playHunterRankUp();
const ghCues = sandbox.LOM.StorybookAudio.getGuildCueList();

check(
  ghClear.ok &&
    ghClear.firstTrophy === true &&
    ghClear.rankedUp === true &&
    ghStatsAfter.guildBonusAtk >= 1 &&
    ghStatsAfter.guildBossDmgPct >= 5 &&
    ghStatsAfter.totalAtk > ghAtkBefore &&
    ghState.hero.maxHp > ghHpBefore &&
    bossDmgWithRank > bossDmgNoRank &&
    qmBuy.ok &&
    ghState.jumiWorkshop.shards === shardsBefore + 1 &&
    ghState.guildHall.seals === sealsBeforeBuy - 3 &&
    ghState.guildHall.lifetimeSeals === lifetimeBeforeBuy &&
    ghBackfilled.ok &&
    ghBackfilled.state.schemaVersion === 7 &&
    Boolean(ghBackfilled.state.guildHall) &&
    ghState.guildHall.trophyIds.includes('apex_duo_flame_tide') &&
    ghCues.includes('playGuildHorn') &&
    ghCues.includes('playContractStamp') &&
    ghCues.includes('playHunterRankUp'),
  'guild_contracts_trophy_rankup_quartermaster_save_v7_ngplus_and_audio'
);

// === MONSTER CORRAL EVOLUTION & PET COLOSSEUM: 12 SPECIES, ANTI-DUPLICATE INCUBATION, 3-STAGE EVOLUTION, 4 CUPS, SHOP, COMBAT HUD, SAVE v7, NG+ & AUDIO ===
const pcState = LandMake.createInitialGameState();
pcState.corral.eggs = 5;
pcState.essences.fire = 6;
pcState.essences.water = 3;
pcState.essences.wind = 3;
pcState.spiritCoins = 2;

// Anti-duplicate Fire incubation: hatches land_dragon, then mushboom, then duplicate resonance (+40 XP & +2 Medals)
const inc1 = LandMake.incubateCorralEgg(pcState, 'fire');
const inc2 = LandMake.incubateCorralEgg(pcState, 'fire');
const inc3 = LandMake.incubateCorralEgg(pcState, 'fire');
// Hatch 1 Water species -> 4 total species (triggers Breeder Milestone #1!)
const inc4 = LandMake.incubateCorralEgg(pcState, 'water');
check(
  inc1.ok && inc1.isNew && inc1.species.id === 'land_dragon' &&
    inc2.ok && inc2.isNew && inc2.species.id === 'mushboom' &&
    inc3.ok && inc3.isNew === false && inc3.medalsGained === 2 &&
    inc4.ok && inc4.isNew && inc4.species.id === 'sahagin' &&
    Object.keys(pcState.petColosseum.speciesStages).length === 4,
  'pet_colosseum_anti_duplicate_elemental_incubation_and_duplicate_medals'
);

// 3-Stage Evolution Ladder + Active Stats + Combat25D Companion & Cheer Surge & HUD Pill
LandMake.setActivePetSpecies(pcState, 'land_dragon');
const evoTooLow = LandMake.evolveCorralSpecies(pcState, 'land_dragon');
pcState.corral.petLevel = 6;
const atkBeforeEvo = LandMake.getEffectiveHeroStats(pcState).totalAtk;
const evo2 = LandMake.evolveCorralSpecies(pcState, 'land_dragon');
const evo3 = LandMake.evolveCorralSpecies(pcState, 'land_dragon');
const pcStatsAfterEvo = LandMake.getEffectiveHeroStats(pcState);
const pcFight = new Combat25D({
  encounterId: 'whispering_woods_glade',
  heroStats: pcStatsAfterEvo,
  hero: pcState.hero,
  corral: pcState.corral,
});
const cheerOk = pcFight.triggerPetCheer();
const pcHud = pcFight.getPetColosseumHudSnapshot();
check(
  evoTooLow.ok === false &&
    evo2.ok && evo2.newStage === 2 &&
    evo3.ok && evo3.newStage === 3 &&
    pcStatsAfterEvo.totalAtk > atkBeforeEvo &&
    pcStatsAfterEvo.allyAtkMult >= 1.75 &&
    pcFight.companion.stage === 3 &&
    pcFight.companion.name === 'Emperor Ignis Bahamut' &&
    cheerOk === true &&
    pcHud && pcHud.stage === 3 && pcHud.label.includes('STG.3'),
  'pet_colosseum_3_stage_evolution_hero_stats_combat_cheer_and_hud'
);

// Tactical Cup Start + Turn + Quick Resolve Cup Victory + Prize Shop + Save v7 + NG+ + Audio
const startCup = LandMake.startPetColosseumCup(pcState, 'bronze_meadow');
const turn1 = LandMake.stepPetColosseumTurn(pcState, 'cheer');
const turn2 = LandMake.stepPetColosseumTurn(pcState, 'guard');
const quickCup = LandMake.quickResolvePetColosseumCup(pcState, 'bronze_meadow');
const eggsBeforeBuy = pcState.corral.eggs;
const pcBuyEgg = LandMake.buyPetColosseumPrize(pcState, 'pc_mystery_egg');

const pcSaved = LandMake.serializeGameState(pcState);
const pcLegacy = JSON.parse(pcSaved);
delete pcLegacy.petColosseum;
const pcBackfilled = LandMake.deserializeGameState(JSON.stringify(pcLegacy), { silent: true });
LandMake.startNewGamePlus(pcState);
const pcAudio = new sandbox.LOM.StorybookAudio();
pcAudio.playEggHatch();
pcAudio.playPetEvolve();
pcAudio.playColosseumBell();
const pcCues = sandbox.LOM.StorybookAudio.getPetColosseumCueList();

check(
  startCup.ok &&
    turn1.ok &&
    turn2.ok &&
    quickCup.ok && quickCup.victory === true &&
    pcState.petColosseum.cupRibbons.includes('bronze_meadow') &&
    pcBuyEgg.ok &&
    pcState.corral.eggs === eggsBeforeBuy + 1 &&
    pcBackfilled.ok &&
    pcBackfilled.state.schemaVersion === 7 &&
    Boolean(pcBackfilled.state.petColosseum) &&
    pcState.petColosseum.cupRibbons.includes('bronze_meadow') &&
    pcCues.includes('playEggHatch') &&
    pcCues.includes('playPetEvolve') &&
    pcCues.includes('playColosseumBell'),
  'pet_colosseum_tactical_and_quick_cups_shop_save_v7_ngplus_and_audio'
);

// === HOME ESTATE & ENCHANTED FURNITURE DIORAMA: 6 SLOTS, 12 FURNISHINGS, 2PC/3PC SETS, SVG FLOORPLAN, TROPHY WALL, HOSPITALITY, HUD, SAVE v7, NG+ & AUDIO ===
const heState = LandMake.createInitialGameState();
heState.gold = 500;
heState.essences.fire = 3;
heState.essences.water = 3;
heState.essences.light = 3;
const heHpBefore = heState.hero.maxHp;

// Place starter rug + craft 2 Cozy Hearth furnishings -> auto-placed -> triggers 3-Piece Cozy Hearth Set Synergy!
const pl0 = LandMake.placeEstateFurnishing(heState, 'centerpiece', 'plush_rabite_rug');
const cr1 = LandMake.craftEstateFurnishing(heState, 'amber_mana_brazier');
const cr2 = LandMake.craftEstateFurnishing(heState, 'kettleton_tea_service');
const cr3 = LandMake.craftEstateFurnishing(heState, 'starlight_bookshelf'); // 4th crafted -> Decorator Milestone #1!
const heSummary = LandMake.summarizeHomeEstate(heState);
const heStats = LandMake.getEffectiveHeroStats(heState);

// Sync Live Trophy Wall (4 Guild Trophies + 2 Pet Ribbons = 6 -> +2 ATK prestige!)
heState.guildHall.trophyIds = ['cinder_sanctuary_purge', 'abyssal_trench_hunt', 'crystal_wyrm_extermination', 'clockwork_sovereign_trial'];
heState.petColosseum.cupRibbons = ['bronze_meadow', 'silver_tide'];
const heTwBonuses = HomeEstate.getEstateBonuses(heState);

// Combat HUD snapshot reflects 3pc Cozy Hearth set
const heFight = new Combat25D({
  encounterId: 'whispering_woods_glade',
  heroStats: LandMake.getEffectiveHeroStats(heState),
  hero: heState.hero,
  corral: heState.corral,
});
const heHud = heFight.getEstateHudSnapshot();

// Daily Estate Hospitality Gift (once per day, Comfort >= 50 grants Pantry Spice)
const spicesBefore = heState.hearthKitchen.pantrySpices;
const hosp1 = LandMake.claimEstateHospitality(heState);
const hospDup = LandMake.claimEstateHospitality(heState);

// Save Schema v7 backfill, NG+ carryover & Audio cues
const heSaved = LandMake.serializeGameState(heState);
const heLegacy = JSON.parse(heSaved);
delete heLegacy.homeEstate;
const heBackfilled = LandMake.deserializeGameState(JSON.stringify(heLegacy), { silent: true });
LandMake.startNewGamePlus(heState);
const heAudio = new sandbox.LOM.StorybookAudio();
heAudio.playFurnitureCraft();
heAudio.playEstateChime();
const heCues = sandbox.LOM.StorybookAudio.getEstateCueList();

check(
  pl0.ok && cr1.ok && cr2.ok && cr3.ok &&
    heSummary.floorplanSvg.includes('<svg') &&
    heSummary.bonuses.primarySet &&
    heSummary.bonuses.primarySet.id === 'cozy_hearth' &&
    heSummary.bonuses.primarySet.tier === 3 &&
    heState.hero.maxHp > heHpBefore + 40 &&
    heStats.orchardHealBonusPct >= 35 &&
    heTwBonuses.trophyWall.totalTrophies === 6 &&
    heTwBonuses.trophyWall.prestigeAtk === 2 &&
    heHud && heHud.tier === 3 && heHud.label.includes('COZY HEARTH') &&
    hosp1.ok && hosp1.bonusSpice === 1 &&
    heState.hearthKitchen.pantrySpices === spicesBefore + 1 &&
    hospDup.ok === false &&
    heBackfilled.ok &&
    heBackfilled.state.schemaVersion === 7 &&
    Boolean(heBackfilled.state.homeEstate) &&
    heState.homeEstate.craftedIds.includes('kettleton_tea_service') &&
    heCues.includes('playFurnitureCraft') &&
    heCues.includes('playEstateChime'),
  'home_estate_diorama_sets_trophy_wall_hospitality_hud_save_v7_ngplus_and_audio'
);

// === MYSTIC ARCANA CARD GRIMOIRE & TAROT FOUNDRY: 18 CARDS, FUSION, RANK I-III, 2-CARD DECK, LIVE COMBAT PROCS, HUD, SAVE v7, NG+ & AUDIO ===
const agState = LandMake.createInitialGameState();
agState.gold = 1200;
agState.essences = { earth: 10, fire: 10, water: 10, wind: 10, light: 10, dark: 10 };

// Cannot fuse Major Arcana before awakening its 2 prerequisites
const earlyFuse = LandMake.fuseMajorArcanaCard(agState, 'phoenix_rebirth');
const aw1 = LandMake.awakenArcanaCard(agState, 'volcano');
const aw2 = LandMake.awakenArcanaCard(agState, 'sun_god');
const aw3 = LandMake.awakenArcanaCard(agState, 'pixie');
const aw4 = LandMake.awakenArcanaCard(agState, 'moon_goddess');
const fusePhx = LandMake.fuseMajorArcanaCard(agState, 'phoenix_rebirth');
const fuseJst = LandMake.fuseMajorArcanaCard(agState, 'clown_of_fate'); // 6th awakened card -> Milestone #1!
const upPhx2 = LandMake.upgradeArcanaCard(agState, 'phoenix_rebirth');
const upPhx3 = LandMake.upgradeArcanaCard(agState, 'phoenix_rebirth');
const hpBeforeDeck = agState.hero.maxHp;
const eq0 = LandMake.equipArcanaBlessing(agState, 0, 'phoenix_rebirth');
const eq1 = LandMake.equipArcanaBlessing(agState, 1, 'clown_of_fate');
const agStats = LandMake.getEffectiveHeroStats(agState);

// Verify Live Combat Procs (Phoenix Rebirth fatal hit survival + Jester Crit ST Surge) & HUD Pill
const agFight = new Combat25D({
  encounterId: 'whispering_woods_glade',
  heroStats: agStats,
  hero: agState.hero,
  corral: agState.corral,
});
const agHud = agFight.getArcanaHudSnapshot();
agFight.player.st = 10;
agFight.player.shadowstepCritTimer = 1.0;
agFight._damageEnemy(agFight.enemies[0], 20, 1, false, false);
const stAfterJesterCrit = agFight.player.st;

// Fatal blow with 0 ST (no Second Wind) -> Phoenix Rebirth saves Hero!
agFight.player.st = 0;
agFight.player.invuln = 0;
agFight.player.hp = 10;
agFight._hitPlayer(999, agFight.enemies[0], 'fire');
const revivedHp = agFight.player.hp;

// Save Schema v7 backfill, NG+ carryover & Audio cues
const agSaved = LandMake.serializeGameState(agState);
const agLegacy = JSON.parse(agSaved);
delete agLegacy.arcanaGrimoire;
const agBackfilled = LandMake.deserializeGameState(JSON.stringify(agLegacy), { silent: true });
LandMake.startNewGamePlus(agState);
const agAudio = new sandbox.LOM.StorybookAudio();
agAudio.playArcanaAwaken();
agAudio.playArcanaFuse();
agAudio.playArcanaProc();
const agCues = sandbox.LOM.StorybookAudio.getArcanaCueList();

check(
  earlyFuse.ok === false &&
    aw1.ok && aw2.ok && aw3.ok && aw4.ok &&
    fusePhx.ok && fuseJst.ok &&
    upPhx2.ok && upPhx3.ok && upPhx3.newRank === 3 &&
    eq0.ok && eq1.ok &&
    agState.hero.maxHp > hpBeforeDeck + 30 &&
    agStats.arcanaBonusAtk >= 6 &&
    agHud && agHud.count === 2 && agHud.label.includes('PHOENIX') &&
    stAfterJesterCrit >= 15 &&
    agFight.phoenixRebirthUsed === true &&
    revivedHp >= Math.round(agFight.player.maxHp * 0.5) &&
    agFight.status === 'fighting' &&
    agBackfilled.ok &&
    agBackfilled.state.schemaVersion === 7 &&
    Boolean(agBackfilled.state.arcanaGrimoire) &&
    agState.arcanaGrimoire.cardRanks.phoenix_rebirth === 3 &&
    agCues.includes('playArcanaAwaken') &&
    agCues.includes('playArcanaFuse') &&
    agCues.includes('playArcanaProc'),
  'arcana_grimoire_fusion_ranks_deck_live_procs_hud_save_v7_ngplus_and_audio'
);

// === SS BUCCANEER SKYSHIP & AIRSHIP EXPEDITIONS: 3 VESSELS, 3 UPGRADES, 6 ROUTES, CAPTAIN CHOICES, SKY-BARRAGE, HUD, SAVE v7, NG+ & AUDIO ===
const skState = LandMake.createInitialGameState();
skState.gold = 400;
skState.essences = { earth: 5, fire: 5, water: 5, wind: 5, light: 5, dark: 5 };
const shardsBeforeSky = skState.jumiWorkshop.shards;
const petalsBeforeSky = skState.manaLabyrinth.astralPetals;

// 1. Interactive 2-Stage Captain Voyage on Starlight Nebula -> Raw Jumi Shard!
const vStart = LandMake.startSkyshipVoyage(skState, 'starlight_nebula');
const vLeg1 = LandMake.chooseSkyshipAction(skState, 'bold');
const vLeg2 = LandMake.chooseSkyshipAction(skState, 'safe');

// 2. Two Quick Sails -> reaches 3 Voyages -> Admiral Rank 1 + Free SS Buccaneer commission!
const q1 = LandMake.quickSailSkyship(skState, 'sovereign_horizon');
const q2 = LandMake.quickSailSkyship(skState, 'emerald_cloudbank');
const freeBuc = LandMake.unlockSkyshipVessel(skState, 'ss_buccaneer');
const upHull = LandMake.upgradeSkyshipSystem(skState, 'hull');
const upCan = LandMake.upgradeSkyshipSystem(skState, 'cannons');
const skSum = LandMake.summarizeSkyshipFleet(skState);
const skStats = LandMake.getEffectiveHeroStats(skState);

// 3. Combat Opening Sky-Barrage (+12 Boss Stagger on first Boss hit) & HUD Pill
const skEnc = LandMake.buildGuildContractEncounter(skState, 'cinder_sanctuary_purge', []);
const skFight = new Combat25D({
  customEncounter: skEnc,
  heroStats: skStats,
  hero: skState.hero,
  corral: skState.corral,
});
const skHud = skFight.getSkyshipHudSnapshot();
skFight._damageEnemy(skFight.enemies[0], 15, 1, false, false);
const bossStaggerAfterBarrage = skFight.enemies[0].stagger;

// 4. Save Schema v7 backfill, NG+ carryover & Audio cues
const skSaved = LandMake.serializeGameState(skState);
const skLegacy = JSON.parse(skSaved);
delete skLegacy.skyshipFleet;
const skBackfilled = LandMake.deserializeGameState(JSON.stringify(skLegacy), { silent: true });
LandMake.startNewGamePlus(skState);
const skAudio = new sandbox.LOM.StorybookAudio();
skAudio.playSkyHorn();
skAudio.playSkyCannon();
skAudio.playShipUpgrade();
const skCues = sandbox.LOM.StorybookAudio.getSkyshipCueList();

check(
  vStart.ok && vLeg1.ok && !vLeg1.finished && vLeg2.ok && vLeg2.finished &&
    skState.jumiWorkshop.shards === shardsBeforeSky + 1 &&
    q1.ok && q2.ok &&
    skState.manaLabyrinth.astralPetals === petalsBeforeSky + 2 &&
    freeBuc.ok && freeBuc.freeByVoyages === true &&
    upHull.ok && upCan.ok &&
    skSum.starChartSvg.includes('<svg') &&
    skSum.bonuses.rank >= 1 &&
    skStats.skyshipBonusAtk >= 5 &&
    skStats.skyshipBossDmgPct >= 14 &&
    skHud && skHud.vesselId === 'ss_buccaneer' && skHud.label.includes('SS BUCCANEER') &&
    skFight.skyBarrageFired === true &&
    bossStaggerAfterBarrage >= 12 &&
    skBackfilled.ok &&
    skBackfilled.state.schemaVersion === 7 &&
    Boolean(skBackfilled.state.skyshipFleet) &&
    skState.skyshipFleet.unlockedVessels.includes('ss_buccaneer') &&
    skCues.includes('playSkyHorn') &&
    skCues.includes('playSkyCannon') &&
    skCues.includes('playShipUpgrade'),
  'skyship_fleet_voyages_upgrades_barrage_hud_save_v7_ngplus_and_audio'
);

// === ALCHEMICAL COMBAT POTION BELT & MYTHIC RELIC AWAKENING: 6 ELIXIRS, RELIC LV.1-3, MILESTONES, COMBAT USE, HUD, SAVE v7, NG+ & AUDIO ===
const alState = LandMake.createInitialGameState();
alState.gold = 900;
alState.essences = { earth: 10, fire: 10, water: 10, wind: 10, light: 10, dark: 10 };
alState.unlockedRelics.push('dragon_pendant');
alState.hero.relicId = 'dragon_pendant';
LandMake.evaluateResonances(alState);
const alHpBefore = alState.hero.maxHp;

// Brew 6 Elixirs -> triggers Apprentice Brewer (+15% Elixir Potency, +1 ATK, +10 HP)!
LandMake.brewAlchemyElixir(alState, 'titan_brew');
LandMake.brewAlchemyElixir(alState, 'stagger_bomb');
LandMake.brewAlchemyElixir(alState, 'phoenix_balm');
LandMake.brewAlchemyElixir(alState, 'mana_tonic');
LandMake.brewAlchemyElixir(alState, 'gale_draught');
LandMake.brewAlchemyElixir(alState, 'radiant_salve');

// Awaken Dragon Pendant to Lv.2 & Lv.3 (Mythic ★★)
const rAw2 = LandMake.awakenHeroRelic(alState, 'dragon_pendant');
const rAw3 = LandMake.awakenHeroRelic(alState, 'dragon_pendant');
const alStats = LandMake.getEffectiveHeroStats(alState);

// Mid-battle Elixir consumption: Titan Brew (timed ATK buff), Stagger Bomb (AoE + Boss Stagger), Phoenix Balm (Full HP + Invuln)
const alEnc = LandMake.buildGuildContractEncounter(alState, 'cinder_sanctuary_purge', []);
const alFight = new Combat25D({
  customEncounter: alEnc,
  heroStats: alStats,
  hero: alState.hero,
  corral: alState.corral,
  alchemySatchel: alState.alchemySatchel,
});
LandMake.equipAlchemyElixir(alState, 'titan_brew');
const useTitan = alFight.useEquippedElixir();
const alHudActive = alFight.getAlchemyHudSnapshot();
LandMake.equipAlchemyElixir(alState, 'stagger_bomb');
const useBomb = alFight.useEquippedElixir();
const bossStagAfterBomb = alFight.enemies[0].stagger;
alFight.player.hp = 15;
LandMake.equipAlchemyElixir(alState, 'phoenix_balm');
const useBalm = alFight.useEquippedElixir();

// Save Schema v7 backfill, NG+ carryover & Audio cues
const alSaved = LandMake.serializeGameState(alState);
const alLegacy = JSON.parse(alSaved);
delete alLegacy.alchemySatchel;
const alBackfilled = LandMake.deserializeGameState(JSON.stringify(alLegacy), { silent: true });
LandMake.startNewGamePlus(alState);
const alAudio = new sandbox.LOM.StorybookAudio();
alAudio.playElixirBrew();
alAudio.playElixirDrink();
alAudio.playRelicAwaken();
const alCues = sandbox.LOM.StorybookAudio.getAlchemyCueList();

check(
  rAw2.ok && rAw3.ok && rAw3.newLevel === 3 &&
    alState.hero.maxHp >= alHpBefore + 40 &&
    alStats.alchemyBonusAtk >= 7 &&
    alStats.alchemyBossDmgPct >= 12 &&
    alStats.alchemyProfile.potencyBonusPct === 15 &&
    useTitan.ok && alFight.elixirBuff && alFight.elixirBuff.timer > 12 &&
    alHudActive && alHudActive.active === true && alHudActive.label.includes('TITAN BREW') &&
    useBomb.ok && bossStagAfterBomb >= 60 &&
    useBalm.ok && alFight.player.hp === alFight.player.maxHp && alFight.player.invuln >= 2.5 &&
    alBackfilled.ok &&
    alBackfilled.state.schemaVersion === 7 &&
    Boolean(alBackfilled.state.alchemySatchel) &&
    alState.alchemySatchel.relicAwakenings.dragon_pendant === 3 &&
    alCues.includes('playElixirBrew') &&
    alCues.includes('playElixirDrink') &&
    alCues.includes('playRelicAwaken'),
  'alchemy_satchel_elixirs_relic_awakening_combat_use_hud_save_v7_ngplus_and_audio'
);

// === LIVING HOME VILLAGE & CACTUS STORYBOOK THEATER: 12 TOWNFOLK, 3 DAILY VISITORS, FAVORS, BLESSINGS, 100/35 THEATER, HUD, SAVE v7, NG+ & AUDIO ===
const vtState = LandMake.createInitialGameState();
vtState.gold = 300;
const day0Vis = VillageTheater.getDailyVisitors(0).map((v) => v.id);
const day1Vis = VillageTheater.getDailyVisitors(1).map((v) => v.id);
const shardsBeforeVil = vtState.jumiWorkshop.shards;

// Chat & Favor with Elazul (+3 Hearts + 1 Raw Jumi Shard) + Sir Kettleton (+3 Hearts) -> 6 Hearts -> Friendly Neighbor Milestone!
const chEl = LandMake.chatVillageVisitor(vtState, 'elazul');
const chElDup = LandMake.chatVillageVisitor(vtState, 'elazul');
const favEl = LandMake.fulfillVillageFavor(vtState, 'elazul');
const chKet = LandMake.chatVillageVisitor(vtState, 'sir_kettleton');
const favKet = LandMake.fulfillVillageFavor(vtState, 'sir_kettleton');
const setBl = LandMake.setVillageBlessing(vtState, 'elazul');
const vtSum = LandMake.summarizeVillageTheater(vtState);
const vtStats = LandMake.getEffectiveHeroStats(vtState);

// Combat HUD snapshot reflects Active Village Blessing
const vtFight = new Combat25D({
  encounterId: 'whispering_woods_glade',
  heroStats: vtStats,
  hero: vtState.hero,
  corral: vtState.corral,
});
const vtHud = vtFight.getVillageHudSnapshot();

// Save Schema v7 backfill, NG+ carryover & Audio cues
const vtSaved = LandMake.serializeGameState(vtState);
const vtLegacy = JSON.parse(vtSaved);
delete vtLegacy.villageTheater;
const vtBackfilled = LandMake.deserializeGameState(JSON.stringify(vtLegacy), { silent: true });
LandMake.startNewGamePlus(vtState);
const vtAudio = new sandbox.LOM.StorybookAudio();
vtAudio.playVillageChime();
vtAudio.playTheaterCurtain();
const vtCues = sandbox.LOM.StorybookAudio.getVillageCueList();

check(
  day0Vis.length === 3 && day1Vis.length === 3 && day0Vis[0] !== day1Vis[0] &&
    chEl.ok && chElDup.ok === false && favEl.ok &&
    vtState.jumiWorkshop.shards === shardsBeforeVil + 1 &&
    chKet.ok && favKet.ok &&
    vtSum.bonuses.totalHearts === 6 &&
    setBl.ok &&
    vtStats.villageBonusAtk >= 4 &&
    vtStats.villageBossDmgPct === 8 &&
    vtHud && vtHud.id === 'elazul' && vtHud.label.includes('LAPIS KNIGHT'),
  'village_theater_visitors_favors_harmony_and_combat_hud'
);

check(
  vtSum.archive.poems.length === 100 &&
    vtSum.archive.crossroads.length === 35 &&
    vtBackfilled.ok &&
    vtBackfilled.state.schemaVersion === 7 &&
    Boolean(vtBackfilled.state.villageTheater) &&
    vtState.villageTheater.hearts.elazul === 3 &&
    vtCues.includes('playVillageChime') &&
    vtCues.includes('playTheaterCurtain'),
  'village_theater_100_poems_35_crossroads_save_v7_ngplus_and_audio'
);

// === FA'DIEL GRAND CONCERT HALL & CUSTOM MELODY SEQUENCER: 8-STEP SEQUENCER, 5 PIECES, ENCORE HUD, MAESTRO MILESTONES, SAVE v7, NG+ & AUDIO ===
const chState = LandMake.createInitialGameState();
const coinsBeforeCon = chState.spiritCoins || 0;
const setInst = LandMake.setConcertMotifInstrument(chState, 'cello');
const setStep = LandMake.setConcertMotifStep(chState, 0, 4);
const applyPre = LandMake.applyConcertPresetMotif(chState, 'mana_lullaby');
const rec1 = LandMake.performConcertRecital(chState, 'hillside_overture');
const rec2 = LandMake.performConcertRecital(chState, 'lullaby_of_dew');
const rec3 = LandMake.performConcertRecital(chState, 'sovereign_requiem'); // 3rd recital -> Village Minstrel Milestone!
const setEn = LandMake.setConcertEncore(chState, 'sovereign_requiem');
const chStats = LandMake.getEffectiveHeroStats(chState);

// Combat HUD snapshot reflects Active Encore
const chFight = new Combat25D({
  encounterId: 'whispering_woods_glade',
  heroStats: chStats,
  hero: chState.hero,
  corral: chState.corral,
});
const chHud = chFight.getConcertHudSnapshot();

// Save Schema v7 backfill, NG+ carryover & Audio cues
const chSaved = LandMake.serializeGameState(chState);
const chLegacy = JSON.parse(chSaved);
delete chLegacy.concertHall;
const chBackfilled = LandMake.deserializeGameState(JSON.stringify(chLegacy), { silent: true });
LandMake.startNewGamePlus(chState);
const chAudio = new sandbox.LOM.StorybookAudio();
chAudio.playConcertMotif([0, 2, 3, 4], 'triangle');
chAudio.playConcertOvation();
const chCues = sandbox.LOM.StorybookAudio.getConcertCueList();

check(
  setInst.ok && setStep.ok && applyPre.ok &&
    rec1.ok && rec1.grade === 'S' && rec1.spiritCoinBonus === 1 &&
    rec2.ok && rec3.ok &&
    chState.spiritCoins >= coinsBeforeCon + 3 &&
    setEn.ok &&
    chStats.concertBonusAtk >= 4 &&
    chStats.concertBonusHp >= 12 &&
    chHud && chHud.id === 'sovereign_requiem' && chHud.label.includes('SOVEREIGN MANA REQUIEM') &&
    chBackfilled.ok &&
    chBackfilled.state.schemaVersion === 7 &&
    Boolean(chBackfilled.state.concertHall) &&
    chState.concertHall.unlockedPieces.includes('sovereign_requiem') &&
    chCues.includes('playConcertMotif') &&
    chCues.includes('playConcertOvation'),
  'concert_hall_sequencer_recitals_encore_hud_save_v7_ngplus_and_audio'
);

// === CELESTIAL STAR-FORGE & 6 LEGENDARY NAMED WEAPONS: FORGE, ★1-★3 INFUSION, LIVE PASSIVES, HOT-SWAP HUD, SAVE v7, NG+ & AUDIO ===
const sfState = LandMake.createInitialGameState();
sfState.gold = 1200;
sfState.spiritCoins = 5;
sfState.materials.star_quartz = 4;
sfState.essences = { earth: 10, fire: 10, water: 10, wind: 10, light: 10, dark: 10 };
const sfHpBefore = sfState.hero.maxHp;

const fgBlade = LandMake.forgeStarWeapon(sfState, 'mana_blade');
const fgMjolnir = LandMake.forgeStarWeapon(sfState, 'mjolnir');
const inf2 = LandMake.infuseStarWeapon(sfState, 'mana_blade');
const inf3 = LandMake.infuseStarWeapon(sfState, 'mana_blade');
const sfStatsSword = LandMake.getEffectiveHeroStats(sfState);

// Combat: Mana Blade ★3 heals +9 HP on Heavy strike & displays HUD pill; hot-swap to Hammer switches HUD to Mjolnir!
const sfEnc = LandMake.buildGuildContractEncounter(sfState, 'cinder_sanctuary_purge', []);
const sfFight = new Combat25D({
  customEncounter: sfEnc,
  heroStats: sfStatsSword,
  hero: sfState.hero,
  corral: sfState.corral,
});
const sfHudBlade = sfFight.getStarForgeHudSnapshot();
sfFight.player.hp = 50;
sfFight._damageEnemy(sfFight.enemies[0], 25, 1, true, false);
const hpAfterManaBladeWave = sfFight.player.hp;

// Hot-swap to Hammer -> Mjolnir ★1 activates immediately!
LandMake.switchWeaponClass(sfState, 'hammer');
sfFight.updateHeroStats(LandMake.getEffectiveHeroStats(sfState));
const sfHudMjolnir = sfFight.getStarForgeHudSnapshot();

// Save Schema v7 backfill, NG+ carryover & Audio cues
const sfSaved = LandMake.serializeGameState(sfState);
const sfLegacy = JSON.parse(sfSaved);
delete sfLegacy.starForge;
const sfBackfilled = LandMake.deserializeGameState(JSON.stringify(sfLegacy), { silent: true });
LandMake.startNewGamePlus(sfState);
const sfAudio = new sandbox.LOM.StorybookAudio();
sfAudio.playStarForge();
sfAudio.playStarInfuse();
const sfCues = sandbox.LOM.StorybookAudio.getStarForgeCueList();

check(
  fgBlade.ok && fgMjolnir.ok &&
    inf2.ok && inf3.ok && inf3.newStars === 3 &&
    sfState.hero.maxHp >= sfHpBefore + 20 &&
    sfStatsSword.starForgeBonusAtk >= 20 &&
    sfStatsSword.starForgeBossDmgPct >= 5 &&
    sfHudBlade && sfHudBlade.id === 'mana_blade' && sfHudBlade.stars === 3 &&
    hpAfterManaBladeWave === 59 &&
    sfHudMjolnir && sfHudMjolnir.id === 'mjolnir' && sfHudMjolnir.stars === 1 &&
    sfBackfilled.ok &&
    sfBackfilled.state.schemaVersion === 7 &&
    Boolean(sfBackfilled.state.starForge) &&
    sfState.starForge.forgedStars.mana_blade === 3 &&
    sfCues.includes('playStarForge') &&
    sfCues.includes('playStarInfuse'),
  'star_forge_6_legendary_weapons_infusion_passives_hotswap_hud_save_v7_ngplus_and_audio'
);

// === COMBAT HALL OF FAME & CUSTOM BOSS ARENA SANDBOX: TELEMETRY, 8 TITLES, SANDBOX PRACTICE MODS, HUD, SAVE v7, NG+ & AUDIO ===
const hofState = LandMake.createInitialGameState();
const hofHpBefore = hofState.hero.maxHp;
const recRes = LandMake.recordHallOfFameBattle(hofState, {
  victory: true,
  peakHit: 210,
  maxCombo: 32,
  parries: 12,
  bossKills: 10,
});
const eqTitle = LandMake.equipHallOfFameTitle(hofState, 'boss_slayer');
const hofStats = LandMake.getEffectiveHeroStats(hofState);

// Build Custom Boss Arena Sandbox (Infinite ST, No-KO Practice, 1.5x Mythic Sparring)
const sbStd = LandMake.buildCustomSandboxEncounter('flame_abbot_ignis', { stageId: 'gorgon', weatherId: 'fire', infiniteSt: false, practiceInvuln: false, mythicSparring: false });
const sbMythic = LandMake.buildCustomSandboxEncounter('flame_abbot_ignis', { stageId: 'gorgon', weatherId: 'fire', infiniteSt: true, practiceInvuln: true, mythicSparring: true });
const sbStdFight = new Combat25D({ customEncounter: sbStd, heroStats: hofStats, hero: hofState.hero, corral: hofState.corral, noEncounters: true });
const sbFight = new Combat25D({ customEncounter: sbMythic, heroStats: hofStats, hero: hofState.hero, corral: hofState.corral, noEncounters: true });
sbFight.player.st = 5;
sbFight.update(0.05, {});
const stRefilled = sbFight.player.st;
sbFight.player.invuln = 0;
sbFight.player.hp = 10;
sbFight._hitPlayer(999, sbFight.enemies[0], 'fire');
const practiceHp = sbFight.player.hp;
const sbHud = sbFight.getHallOfFameHudSnapshot();

// Save Schema v7 backfill, NG+ carryover & Audio cues
const hofSaved = LandMake.serializeGameState(hofState);
const hofLegacy = JSON.parse(hofSaved);
delete hofLegacy.hallOfFame;
const hofBackfilled = LandMake.deserializeGameState(JSON.stringify(hofLegacy), { silent: true });
LandMake.startNewGamePlus(hofState);
const hofAudio = new sandbox.LOM.StorybookAudio();
hofAudio.playTitleUnlock();
hofAudio.playSandboxBell();
const hofCues = sandbox.LOM.StorybookAudio.getHallOfFameCueList();

check(
  recRes.ok && recRes.newlyUnlocked.length >= 4 &&
    eqTitle.ok &&
    hofStats.hofBonusAtk === 4 &&
    hofStats.hofBossDmgPct === 12 &&
    hofState.hero.maxHp >= hofHpBefore + 30 &&
    sbFight.isDdaBypassed() === true &&
    sbFight.enemies.length === 1 &&
    sbFight.enemies[0].maxHp > sbStdFight.enemies[0].maxHp &&
    stRefilled === 100 &&
    practiceHp === 1 &&
    sbFight.status === 'fighting' &&
    sbHud && sbHud.isSandbox === true && sbHud.label.includes('∞ST') &&
    hofBackfilled.ok &&
    hofBackfilled.state.schemaVersion === 7 &&
    Boolean(hofBackfilled.state.hallOfFame) &&
    hofState.hallOfFame.unlockedTitles.includes('boss_slayer') &&
    hofCues.includes('playTitleUnlock') &&
    hofCues.includes('playSandboxBell'),
  'hall_of_fame_telemetry_titles_sandbox_practice_hud_save_v7_ngplus_and_audio'
);

// === HOME HUB MASTER WING BAR & QUICK-LAUNCH: 5 WINGS, 39-BUTTON COVERAGE, PERSISTENCE & LIVE ACTIONABLE ★ BADGES ===
const HomeWings = sandbox.LOM.HomeWings;
const hwCounts = HomeWings.getWingCounts();
const hwUniqueIds = new Set(HomeWings.ALL_HEARTH_BUTTON_IDS);
const hwSpecificSum = hwCounts.arenas + hwCounts.forge + hwCounts.estate + hwCounts.modes;
const hwMockStore = {
  _map: {},
  getItem(k) { return Object.prototype.hasOwnProperty.call(this._map, k) ? this._map[k] : null; },
  setItem(k, v) { this._map[k] = String(v); },
};
HomeWings.saveSelectedWing('forge', hwMockStore);
const hwLoadedValid = HomeWings.loadSavedWing(hwMockStore);
HomeWings.saveSelectedWing('nonexistent_wing', hwMockStore);
const hwLoadedFallback = HomeWings.loadSavedWing(hwMockStore);

const hwState = LandMake.createInitialGameState();
// Set up multi-wing actionable state without mutating via computeWingBadges
hwState.daysPassed = 6; // Mana Holy Day (6 % 7 === 6)
hwState.lastFestivalDay = -1;
hwState.gold = 999;
hwState.spiritCoins = 3;
hwState.materials.astral_gem = 2; // Makes Star-Forge Caduceus craftable
hwState.essences.dark = 4;
hwState.essences.light = 4;
hwState.guildHall.seals = 8; // Guild Quartermaster stock ready
hwState.hallOfFame.unlockedTitles = ['boss_slayer'];
hwState.hallOfFame.activeTitleId = null;
hwState.skyshipFleet.activeVoyage = { routeId: 'coral_atoll', vesselId: 'skiff', stageIdx: 0, cargoMult: 1, status: 'sailing', log: [], rewards: null };
hwState.dailyChallenges.contracts[0].progress = hwState.dailyChallenges.contracts[0].target;
hwState.dailyChallenges.contracts[0].claimed = false;
const hwSnapshotBefore = JSON.stringify(hwState);
const hwBadges = HomeWings.computeWingBadges(hwState, { LOM: sandbox.LOM });
const hwSnapshotAfter = JSON.stringify(hwState);

// Resolve hospitality & festival & verify those specific badges clear
hwState.homeEstate.lastHospitalityDay = 6;
hwState.lastFestivalDay = 6;
hwState.skyshipFleet.activeVoyage.status = 'docked';
const hwBadgesAfter = HomeWings.computeWingBadges(hwState, { LOM: sandbox.LOM });

check(
  HomeWings.WINGS.length === 5 &&
    hwCounts.core === 4 &&
    hwCounts.all === HomeWings.WING_BUTTONS.length &&
    hwCounts.total === HomeWings.ALL_HEARTH_BUTTON_IDS.length &&
    hwUniqueIds.size === HomeWings.ALL_HEARTH_BUTTON_IDS.length &&
    hwSpecificSum === hwCounts.all &&
    HomeWings.getButtonsForWing('all').length === hwCounts.all &&
    HomeWings.getButtonsForWing('arenas').length === hwCounts.arenas &&
    HomeWings.isButtonVisibleInWing('btn-rest', 'forge') === true &&
    HomeWings.isButtonVisibleInWing('btn-star-forge', 'forge') === true &&
    HomeWings.isButtonVisibleInWing('btn-boss-rush', 'forge') === false &&
    HomeWings.isButtonVisibleInWing('btn-boss-rush', 'all') === true &&
    hwLoadedValid === 'forge' &&
    hwLoadedFallback === 'all' &&
    hwSnapshotBefore === hwSnapshotAfter &&
    Boolean(hwBadges.byButton['btn-festival-gift']) &&
    Boolean(hwBadges.byButton['btn-star-forge']) &&
    Boolean(hwBadges.byButton['btn-build-workbench']) &&
    Boolean(hwBadges.byButton['btn-home-estate']) &&
    Boolean(hwBadges.byButton['btn-skyship-fleet']) &&
    Boolean(hwBadges.byButton['btn-fishing-pier']) &&
    Boolean(hwBadges.byButton['btn-seasonal-festivals']) &&
    Boolean(hwBadges.byButton['btn-village-theater']) &&
    Boolean(hwBadges.byButton['btn-daily-board']) &&
    Boolean(hwBadges.byButton['btn-guild-hall']) &&
    Boolean(hwBadges.byButton['btn-hall-of-fame']) &&
    hwBadges.byWing.arenas >= 2 &&
    hwBadges.byWing.forge >= 1 &&
    hwBadges.byWing.estate >= 5 &&
    hwBadges.byWing.core === 1 &&
    !hwBadgesAfter.byButton['btn-home-estate'] &&
    !hwBadgesAfter.byButton['btn-festival-gift'] &&
    !hwBadgesAfter.byButton['btn-skyship-fleet'],
  'home_wings_5_tabs_39_buttons_filtering_storage_and_readonly_actionable_badges'
);

// === FA'DIEL FISHING PIER & RIVER CATCH ALMANAC: TIMING BAR, 4 SPOTS/BAITS, 12 FISH, SELL/FILLET, AQUARIUM AURA, HUD, SAVE v7, NG+ & AUDIO ===
const FishingPier = sandbox.LOM.FishingPier;
const fpState = LandMake.createInitialGameState();
const fpHpBefore = fpState.hero.maxHp;

// Timing evaluation checks (Perfect center, Good shoulder, Slip edge)
const fpPerf = FishingPier.evaluateCastTiming('hillside_creek', 0.50);
const fpGood = FishingPier.evaluateCastTiming('hillside_creek', 0.72);
const fpSlip = FishingPier.evaluateCastTiming('hillside_creek', 0.04);

// Slip cast consumes bait & returns caught: false without crash
const fpSlipRes = LandMake.castFishingLine(fpState, { spotId: 'hillside_creek', baitId: 'river_worm', timingPos: 0.02 });

// Perfect catch with deterministic rng at Astral Falls using Starlight Lure (uses Pantry Spice)
const fpSpicesBefore = fpState.hearthKitchen.pantrySpices;
const fpCatchRes = LandMake.castFishingLine(fpState, {
  spotId: 'astral_falls',
  baitId: 'starlight_lure',
  timingPos: 0.50,
  rng: () => 0.96, // Lands Legendary Abyssal Leviathan Eel at Crown size!
});
// Second cast using Orchard Berry Lure (consumes 1 produce from produceBag)
const fpProduceBefore = Object.values(fpState.orchard.produceBag).reduce((a, b) => a + (b || 0), 0);
const fpOrchardCatch = LandMake.castFishingLine(fpState, {
  spotId: 'hillside_creek',
  baitId: 'orchard_lure',
  quickCast: true,
  rng: () => 0.5,
});
const fpProduceAfter = Object.values(fpState.orchard.produceBag).reduce((a, b) => a + (b || 0), 0);

// Fillet first catch for Hearth Kitchen Spices & Essence, sell second catch for Gold
const fpSpicesBeforeFillet = fpState.hearthKitchen.pantrySpices;
const fpFilletRes = LandMake.filletCaughtFish(fpState, fpCatchRes.fish.id);
const fpGoldBeforeSell = fpState.gold;
const fpSellRes = LandMake.sellCaughtFish(fpState, fpOrchardCatch.fish.id);

// Discover 4 total species to trigger Creekside Angler Milestone + Feature Legendary in Aquarium
fpState.fishingPier.discovered.moss_loach = { count: 1, bestCm: 40, crown: true };
fpState.fishingPier.discovered.gale_mackerel = { count: 1, bestCm: 60, crown: true };
fpState.fishingPier.discovered.prism_trout = { count: 1, bestCm: 66, crown: true };
const fpFeatRes = LandMake.setFeaturedAquariumFish(fpState, fpCatchRes.fish.id);
const fpStats = LandMake.getEffectiveHeroStats(fpState);
const fpFight = new Combat25D({
  encounterId: 'whispering_woods_glade',
  heroStats: fpStats,
  hero: fpState.hero,
  corral: fpState.corral,
  noEncounters: true,
});
const fpHud = fpFight.getFishingHudSnapshot();

// Save Schema v7 backfill, NG+ carryover & Audio cues
const fpSaved = LandMake.serializeGameState(fpState);
const fpLegacy = JSON.parse(fpSaved);
delete fpLegacy.fishingPier;
const fpBackfilled = LandMake.deserializeGameState(JSON.stringify(fpLegacy), { silent: true });
LandMake.startNewGamePlus(fpState);
const fpAudio = new sandbox.LOM.StorybookAudio();
fpAudio.playFishingCast();
fpAudio.playFishingCatch(true, true);
const fpCues = sandbox.LOM.StorybookAudio.getFishingCueList();

check(
  fpPerf === 'perfect' &&
    fpGood === 'good' &&
    fpSlip === 'slip' &&
    fpSlipRes.ok && fpSlipRes.caught === false && fpSlipRes.grade === 'slip' &&
    fpCatchRes.ok && fpCatchRes.caught === true && fpCatchRes.grade === 'perfect' &&
    fpCatchRes.fish.id === 'abyssal_leviathan_eel' &&
    fpCatchRes.isCrown === true &&
    Boolean(fpCatchRes.tideBonus) &&
    fpState.hearthKitchen.pantrySpices === fpSpicesBefore - 1 + 1 + fpFilletRes.spicesGain &&
    fpOrchardCatch.ok && fpOrchardCatch.caught === true &&
    fpProduceAfter === fpProduceBefore - 1 &&
    fpFilletRes.ok && fpState.hearthKitchen.pantrySpices > fpSpicesBeforeFillet &&
    fpSellRes.ok && fpState.gold > fpGoldBeforeSell &&
    fpFeatRes.ok && fpFeatRes.featuredFishId === 'abyssal_leviathan_eel' &&
    fpStats.fishingBonusAtk === 7 && // +2 (4-species milestone) + 5 (Abyssal Leviathan Eel)
    fpStats.fishingBossDmgPct === 10 &&
    fpState.hero.maxHp >= fpHpBefore + 15 &&
    fpHud && fpHud.id === 'abyssal_leviathan_eel' &&
    fpBackfilled.ok &&
    fpBackfilled.state.schemaVersion === 7 &&
    Boolean(fpBackfilled.state.fishingPier) &&
    Boolean(fpState.fishingPier.discovered.abyssal_leviathan_eel) &&
    fpCues.includes('playFishingCast') &&
    fpCues.includes('playFishingCatch'),
  'fishing_pier_timing_baits_12_species_fillet_sell_aquarium_hud_save_v7_ngplus_and_audio'
);

// === MASTER BUILD LOADOUT PROFILES & BUILD WORKBENCH: 4 SLOTS, 12-SYSTEM SNAPSHOT/RESTORE, STAT DIFF, 3 AUTO-ARCHETYPES, HUD, SAVE v7, NG+ & AUDIO ===
const BuildLoadouts = sandbox.LOM.BuildLoadouts;
const bwState = LandMake.createInitialGameState();
// Populate rich multi-system unlockables
bwState.unlockedRelics.push('dragon_pendant');
bwState.hero.relicId = 'dragon_pendant';
LandMake.switchWeaponClass(bwState, 'hammer');
LandMake.selectInstrument(bwState, 'drum');
bwState.spiritSanctuary.activePatronId = 'sala';
bwState.alchemySatchel.equippedElixirId = 'titan_brew';
bwState.arcanaGrimoire.cardRanks.sun_god = 2;
bwState.arcanaGrimoire.activeDeck = ['sun_god', null];
bwState.corral.companionStance = 'assault';
bwState.golem.logic = 'striker';
bwState.hallOfFame.unlockedTitles = ['boss_slayer'];
bwState.hallOfFame.activeTitleId = 'boss_slayer';
bwState.fishingPier.discovered.abyssal_leviathan_eel = { count: 1, bestCm: 400, crown: true };
bwState.fishingPier.featuredFishId = 'abyssal_leviathan_eel';
LandMake.evaluateResonances(bwState);

// Save Slot 1 & rename + icon
const bwSave1 = LandMake.saveMasterBuildProfile(bwState, 'slot_1', { name: 'Titan Crusher', icon: '🔥' });
const bwRename1 = LandMake.renameMasterBuildProfile(bwState, 'slot_1', 'Dragon Buster', '👑');

// Switch hero to a totally different minimalist setup
LandMake.switchWeaponClass(bwState, 'staff');
LandMake.selectInstrument(bwState, 'harp');
bwState.hero.relicId = null;
bwState.spiritSanctuary.activePatronId = 'wisp';
bwState.arcanaGrimoire.activeDeck = [null, null];
bwState.hallOfFame.activeTitleId = null;
bwState.fishingPier.featuredFishId = null;
bwState.corral.companionStance = 'looter';
LandMake.evaluateResonances(bwState);

// Preview non-mutating Stat Diff of Slot 1 vs current Staff build
const bwSnapBeforeDiff = JSON.stringify(bwState);
const bwSummary = LandMake.summarizeBuildLoadouts(bwState);
const bwSnapAfterDiff = JSON.stringify(bwState);
const bwSlot1Info = bwSummary.slots.find((s) => s.id === 'slot_1');

// Apply Slot 1 -> restores all 12 systems cleanly
const bwApply1 = LandMake.applyMasterBuildProfile(bwState, 'slot_1');
const bwRestored = {
  weapon: bwState.hero.weapon.classId,
  instrument: bwState.hero.activeInstrument,
  relic: bwState.hero.relicId,
  patron: bwState.spiritSanctuary.activePatronId,
  arcana0: bwState.arcanaGrimoire.activeDeck[0],
  title: bwState.hallOfFame.activeTitleId,
  fish: bwState.fishingPier.featuredFishId,
  stance: bwState.corral.companionStance,
};
const bwStatsAfterApply = LandMake.getEffectiveHeroStats(bwState);
const bwFight = new Combat25D({
  encounterId: 'whispering_woods_glade',
  heroStats: bwStatsAfterApply,
  hero: bwState.hero,
  corral: bwState.corral,
  noEncounters: true,
});
const bwHud = bwFight.getBuildLoadoutHudSnapshot();

// Test Smart Auto-Build Archetypes (Arcane ST Virtuoso -> switches to Staff & Wisp; Boss-Slayer -> switches to Hammer & Assault)
const bwArchArcane = LandMake.applyMasterAutoArchetype(bwState, 'arcane_virtuoso');
const bwWeaponAfterArcane = bwState.hero.weapon.classId;
const bwArchBoss = LandMake.applyMasterAutoArchetype(bwState, 'boss_slayer');
const bwWeaponAfterBoss = bwState.hero.weapon.classId;
const bwArchAegis = LandMake.applyMasterAutoArchetype(bwState, 'aegis_treasure');
const bwStanceAfterAegis = bwState.corral.companionStance;

// Save Schema v7 backfill, NG+ carryover & Audio cues
const bwSaved = LandMake.serializeGameState(bwState);
const bwLegacy = JSON.parse(bwSaved);
delete bwLegacy.buildLoadouts;
const bwBackfilled = LandMake.deserializeGameState(JSON.stringify(bwLegacy), { silent: true });
LandMake.startNewGamePlus(bwState);
const bwAudio = new sandbox.LOM.StorybookAudio();
bwAudio.playLoadoutSave();
bwAudio.playLoadoutEquip();
const bwCues = sandbox.LOM.StorybookAudio.getBuildLoadoutCueList();

check(
  bwSave1.ok &&
    bwRename1.ok && bwRename1.profile.name === 'Dragon Buster' && bwRename1.profile.icon === '👑' &&
    bwSnapBeforeDiff === bwSnapAfterDiff &&
    bwSlot1Info && bwSlot1Info.diff && bwSlot1Info.diff.delta.atk > 0 && bwSlot1Info.diff.delta.bossDmgPct >= 22 &&
    bwApply1.ok &&
    bwRestored.weapon === 'hammer' &&
    bwRestored.instrument === 'drum' &&
    bwRestored.relic === 'dragon_pendant' &&
    bwRestored.patron === 'sala' &&
    bwRestored.arcana0 === 'sun_god' &&
    bwRestored.title === 'boss_slayer' &&
    bwRestored.fish === 'abyssal_leviathan_eel' &&
    bwRestored.stance === 'assault' &&
    bwHud && bwHud.label.includes('DRAGON BUSTER') &&
    bwArchArcane.ok && bwWeaponAfterArcane === 'staff' &&
    bwArchBoss.ok && bwWeaponAfterBoss === 'hammer' &&
    bwArchAegis.ok && bwStanceAfterAegis === 'looter' &&
    bwBackfilled.ok &&
    bwBackfilled.state.schemaVersion === 7 &&
    Boolean(bwBackfilled.state.buildLoadouts) &&
    Boolean(bwState.buildLoadouts.slots.slot_1) &&
    bwCues.includes('playLoadoutSave') &&
    bwCues.includes('playLoadoutEquip'),
  'build_loadouts_4_slots_12_systems_diff_auto_archetypes_hud_save_v7_ngplus_and_audio'
);

// === OVERWORLD RESONANCE ORACLE & 6x6 STAR-CHART ADVISOR: TOP-3 PLACEMENT RANKING, RESONANCE & QUEST SCORING, EXPEDITION RADAR & READ-ONLY SAFETY ===
const OverworldOracle = sandbox.LOM.OverworldOracle;
const ooState = LandMake.createInitialGameState();
// Place Home at (2,2), put mossy_stone + flame_crystal in satchel -> placing mossy_stone adjacent to mailbox awakens Hearth Meadow + unlocks Teapot's Lost Whistle!
LandMake.placeArtifact(ooState, 'mailbox', 2, 2);
if (!ooState.inventoryArtifacts.includes('mossy_stone')) ooState.inventoryArtifacts.push('mossy_stone');
if (!ooState.inventoryArtifacts.includes('flame_crystal')) ooState.inventoryArtifacts.push('flame_crystal');

const ooSnapBefore = JSON.stringify(ooState);
const ooSum = OverworldOracle.summarizeOracle(ooState, { LandMake, Schemas });
const ooSnapAfter = JSON.stringify(ooState);
const ooBest = ooSum.bestPlacement;
const ooBestIsAdjToHome = Boolean(ooBest && (Math.abs(ooBest.col - 2) + Math.abs(ooBest.row - 2) === 1));

// Execute the top recommendation and verify Expedition Radar immediately highlights the newly placed Quest/Unclear Land!
const ooPlaceRes = LandMake.placeArtifact(ooState, ooBest.artifactId, ooBest.col, ooBest.row);
const ooExpAfter = OverworldOracle.recommendExpeditions(ooState, { LandMake, Schemas }, 3);
const ooSumAfter = OverworldOracle.summarizeOracle(ooState, { LandMake, Schemas });

check(
  ooSnapBefore === ooSnapAfter &&
    ooSum.placements.length >= 2 &&
    Boolean(ooBest) &&
    ooBest.rank === 1 &&
    ooBest.artifactId === 'mossy_stone' &&
    ooBestIsAdjToHome &&
    ooBest.newResonances.length >= 1 &&
    ooBest.unlockedQuests.length >= 1 &&
    ooPlaceRes.ok &&
    ooExpAfter.length >= 1 &&
    ooExpAfter[0].artifactId === 'mossy_stone' &&
    typeof ooSumAfter.headline === 'string' &&
    ooSumAfter.headline.length > 0,
  'overworld_oracle_readonly_resonance_quest_ranking_and_expedition_radar'
);

// === 2.5D COMBAT VISUAL JUICE & VICTORY TELEMETRY BREAKDOWN: SLASH RIBBONS, BOSS PHASE CUT-IN, STYLE MEDALLION & VICTORY CARD ===
const CombatTelemetry = sandbox.LOM.CombatTelemetry;
const vjState = LandMake.createInitialGameState();
vjState.hero.weapon.infusedElement = 'fire';
const vjStats = LandMake.getEffectiveHeroStats(vjState);
const vjFight = new Combat25D({
  customEncounter: LandMake.buildCustomSandboxEncounter('lord_brambelot', {}),
  heroStats: vjStats,
  hero: vjState.hero,
  corral: vjState.corral,
  noEncounters: true,
});

// Trigger light & charged heavy attacks -> verify Fire-tinted slash ribbons spawn and decay cleanly
vjFight.triggerLightAttack();
vjFight.player.state = 'idle';
vjFight.player.stateTimer = 0;
vjFight.triggerHeavyAttack(true);
const vjRibbonsSpawned = vjFight.slashRibbons.length;
const vjFirstRibbonWash = vjFight.slashRibbons[0] && vjFight.slashRibbons[0].washColor;
for (let i = 0; i < 12; i++) vjFight.update(0.04, {}); // Advance 0.48s past maxLife (0.34s)
const vjRibbonsAfterDecay = vjFight.slashRibbons.length;

// Push boss below Phase II threshold -> verify Boss Phase Portrait Cut-In triggers with portrait & decays
const vjBoss = vjFight.enemies.find((e) => e.isBoss);
if (vjBoss) {
  vjBoss.hp = Math.floor(vjBoss.maxHp * 0.45);
  vjFight._damageEnemy(vjBoss, 15, 1, false, false);
}
const vjCutIn = vjFight.bossPhaseCutIn;

// Verify Style Rank Medallion Snapshot & Victory Telemetry Breakdown
vjFight.comboCount = 24;
vjFight.maxCombo = 24;
vjFight.elapsed = 12.5;
vjFight.stats.damageDealt = 1250;
vjFight.stats.peakHit = 188;
vjFight.stats.parriesLanded = 4;
vjFight.stats.shadowsteps = 3;
vjFight.stats.reactionsTriggered = 2;
const vjStyle = vjFight.getStyleRankSnapshot();
const vjTel = vjFight.getVictoryTelemetrySummary();
const vjHtml = CombatTelemetry.formatVictoryTelemetryHtml(vjTel);

check(
  vjRibbonsSpawned === 2 &&
    vjFirstRibbonWash === CombatTelemetry.ELEMENT_RIBBON_PALETTES.fire.wash &&
    vjRibbonsAfterDecay === 0 &&
    Boolean(vjCutIn) &&
    vjCutIn.phaseNum === 2 &&
    Boolean(vjCutIn.portrait) &&
    vjStyle.rank === 'S' &&
    vjStyle.active === true &&
    vjStyle.progress > 0 &&
    vjTel &&
    vjTel.grade === 'S+' &&
    vjTel.dps === 100 &&
    vjTel.peakHit === 188 &&
    vjTel.mvp && vjTel.mvp.title === 'Parry Virtuoso' &&
    vjHtml.includes('Battle Telemetry Breakdown') &&
    vjHtml.includes('GRADE S+'),
  'combat_visual_juice_slash_ribbons_boss_phase_cutin_style_medallion_and_victory_telemetry'
);

// === FA'DIEL SEASONAL FESTIVALS & MANA CALENDAR ALMANAC: 4 SEASONS, 12 STALLS, BLESSING DECAY, LANTERN SHIFT, STAMP CARD, HUD, SAVE v7, NG+ & AUDIO ===
const SeasonalFestivals = sandbox.LOM.SeasonalFestivals;
const festState = LandMake.createInitialGameState();
festState.gold = 500;
const festHpBefore = festState.hero.maxHp;

// Cycle 0: Blossom Moon Fair (Spring) -> celebrate, buy Dewdrop Jumi Shard stall, verify duplicate blocked
const festSum0 = LandMake.summarizeSeasonalFestivals(festState);
const festCel0 = LandMake.celebrateSeasonalFestival(festState);
const festCelDup = LandMake.celebrateSeasonalFestival(festState);
const festShardsBefore = festState.jumiWorkshop.shards;
const festBuy0 = LandMake.buySeasonalStall(festState, 'blossom_shard');
const festBuyDup = LandMake.buySeasonalStall(festState, 'blossom_shard');

// Shift Season via Lantern (35g) -> Sunfire Forge Jubilee (Summer) -> celebrate -> unlocks 2-Season Milestone (+2 ATK, +15 HP) + Solar Anvil (+4 ATK, +8% Boss DMG)
const festShift1 = LandMake.shiftFestivalSeason(festState);
const festCel1 = LandMake.celebrateSeasonalFestival(festState);
const festStatsSum = LandMake.getEffectiveHeroStats(festState);
const festFight = new Combat25D({
  encounterId: 'whispering_woods_glade',
  heroStats: festStatsSum,
  hero: festState.hero,
  corral: festState.corral,
  noEncounters: true,
});
const festHud = festFight.getFestivalHudSnapshot();

// Consume 3 battles -> blessing expires cleanly
LandMake.consumeFestivalBattle(festState);
LandMake.consumeFestivalBattle(festState);
const festExpRes = LandMake.consumeFestivalBattle(festState);

// Save Schema v7 backfill, NG+ carryover & Audio cues
const festSaved = LandMake.serializeGameState(festState);
const festLegacy = JSON.parse(festSaved);
delete festLegacy.seasonalFestivals;
const festBackfilled = LandMake.deserializeGameState(JSON.stringify(festLegacy), { silent: true });
LandMake.startNewGamePlus(festState);
const festAudio = new sandbox.LOM.StorybookAudio();
festAudio.playFestivalBell();
festAudio.playSeasonStamp();
const festCues = sandbox.LOM.StorybookAudio.getFestivalCueList();

check(
  festSum0.season.id === 'blossom_moon' &&
    festCel0.ok && festCel0.isFirstSeasonStamp === true &&
    festCelDup.ok === false &&
    festBuy0.ok && festState.jumiWorkshop.shards === festShardsBefore + 1 &&
    festBuyDup.ok === false &&
    festShift1.ok && festShift1.season.id === 'sunfire_forge' &&
    festCel1.ok &&
    festStatsSum.festivalBonusAtk === 6 && // +2 (2-Season Milestone) + 4 (Solar Anvil Blessing)
    festStatsSum.festivalBossDmgPct === 8 &&
    festState.hero.maxHp >= festHpBefore + 15 &&
    festHud && festHud.id === 'sunfire_forge' && festHud.battlesLeft === 3 &&
    festExpRes && festExpRes.expired === true && festState.seasonalFestivals.activeBlessing === null &&
    festBackfilled.ok &&
    festBackfilled.state.schemaVersion === 7 &&
    Boolean(festBackfilled.state.seasonalFestivals) &&
    festState.seasonalFestivals.stampedSeasons.length === 2 &&
    festCues.includes('playFestivalBell') &&
    festCues.includes('playSeasonStamp'),
  'seasonal_festivals_4_seasons_stalls_lantern_shift_blessing_hud_save_v7_ngplus_and_audio'
);

// === QUICK-COMMAND PALETTE (CTRL+K / ⌘ JUMP): 5 CATEGORIES, 33+ ENTRIES, DYNAMIC LANDS & QUESTS, SCORED SEARCH & RECENT JUMPS ===
const CommandPalette = sandbox.LOM.CommandPalette;
const cmdState = LandMake.createInitialGameState();
LandMake.placeArtifact(cmdState, 'mailbox', 2, 2);
if (!cmdState.inventoryArtifacts.includes('mossy_stone')) cmdState.inventoryArtifacts.push('mossy_stone');
LandMake.placeArtifact(cmdState, 'mossy_stone', 3, 2);

const cmdMockStore = {
  _map: {},
  getItem(k) { return Object.prototype.hasOwnProperty.call(this._map, k) ? this._map[k] : null; },
  setItem(k, v) { this._map[k] = String(v); },
};

const cmdAll = CommandPalette.searchPalette(cmdState, '', 'all', { LOM: sandbox.LOM }, cmdMockStore);
const cmdLands = CommandPalette.searchPalette(cmdState, '', 'lands', { LOM: sandbox.LOM }, cmdMockStore);
const cmdQuests = CommandPalette.searchPalette(cmdState, '', 'quests', { LOM: sandbox.LOM }, cmdMockStore);
const cmdFishSearch = CommandPalette.searchPalette(cmdState, 'fish', 'all', { LOM: sandbox.LOM }, cmdMockStore);
const cmdLandSearch = CommandPalette.searchPalette(cmdState, 'whispering', 'all', { LOM: sandbox.LOM }, cmdMockStore);

// Record a recent jump and confirm it sorts to #1 on empty query
CommandPalette.recordRecentId('fac_fishing', cmdMockStore);
const cmdAfterRecent = CommandPalette.searchPalette(cmdState, '', 'all', { LOM: sandbox.LOM }, cmdMockStore);
const cmdRecentList = CommandPalette.loadRecentIds(cmdMockStore);

check(
  CommandPalette.CATEGORIES.length === 5 &&
    CommandPalette.STATIC_ENTRIES.length >= 33 &&
    cmdAll.length >= 35 &&
    cmdLands.some((x) => x.action === 'land:mossy_stone') &&
    cmdQuests.length >= 1 &&
    cmdFishSearch.length >= 1 && cmdFishSearch[0].id === 'fac_fishing' &&
    cmdLandSearch.some((x) => x.action === 'land:mossy_stone') &&
    cmdRecentList[0] === 'fac_fishing' &&
    cmdAfterRecent[0].id === 'fac_fishing' &&
    cmdAfterRecent[0].isRecent === true,
  'command_palette_categories_dynamic_lands_quests_scored_search_and_recent_jumps'
);

// === ENDGAME RUN CHRONICLES ARCHIVE: 4 MODES, 24-RUN CAP, PERSONAL BESTS, SHAREABLE CARD, SAVE v7 & NG+ ===
const RunChronicles = sandbox.LOM.RunChronicles;
const rcState = LandMake.createInitialGameState();
const rcR1 = LandMake.recordRunChronicle(rcState, { mode: 'spire', title: 'Endless Mana Spire', floor: 9, boonsCount: 3, peakHit: 180, maxCombo: 22, durationSec: 120, grade: 'A' });
const rcR2 = LandMake.recordRunChronicle(rcState, { mode: 'spire', title: 'Endless Mana Spire', floor: 16, boonsCount: 5, peakHit: 240, maxCombo: 34, durationSec: 215, grade: 'S' });
const rcR3 = LandMake.recordRunChronicle(rcState, { mode: 'labyrinth', title: 'Mana Tree Labyrinth', outcome: 'conquered', tier: 7, boonsCount: 4, cursesCount: 2, petals: 14, durationSec: 185, grade: 'S' });
const rcR4 = LandMake.recordRunChronicle(rcState, { mode: 'guild', title: 'Apex Duo: Flame & Tide', huntRank: 'S+', affixCount: 4, seals: 12, peakHit: 295, durationSec: 64.5, grade: 'S+' });
const rcR5 = LandMake.recordRunChronicle(rcState, { mode: 'boss_rush', title: 'Boss Rush Coliseum', medal: 'gold', durationSec: 52.3, peakHit: 260, grade: 'S+' });
const rcR6 = LandMake.recordRunChronicle(rcState, { mode: 'boss_rush', title: 'Boss Rush Coliseum', medal: 'silver', durationSec: 78.9, peakHit: 210, grade: 'A' });

// Verify 24-run cap (6 + 20 = 26 -> trimmed to 24 while keeping guild run in ledger!)
for (let i = 0; i < 20; i++) {
  LandMake.recordRunChronicle(rcState, { mode: 'spire', title: `Climb #${i}`, floor: 3, boonsCount: 1, peakHit: 90, durationSec: 30, grade: 'B' });
}

const rcSumAll = LandMake.summarizeRunChronicles(rcState, 'all');
const rcSumGuild = LandMake.summarizeRunChronicles(rcState, 'guild');
const rcCard = RunChronicles.formatRunCardText(rcR4.run, 'Lumina');
const rcCleared = LandMake.clearRunChronicles(rcState);

// Save Schema v7 backfill & NG+ carryover
const rcSaved = LandMake.serializeGameState(rcState);
const rcLegacy = JSON.parse(rcSaved);
delete rcLegacy.runChronicles;
const rcBackfilled = LandMake.deserializeGameState(JSON.stringify(rcLegacy), { silent: true });
LandMake.startNewGamePlus(rcState);

check(
  rcR1.ok && rcR1.isNewPersonalBest === true &&
    rcR2.ok && rcR2.isNewPersonalBest === true &&
    rcR3.ok && rcR4.ok && rcR5.ok &&
    rcR6.ok && rcR6.isNewPersonalBest === false && // 78.9s slower than 52.3s PB!
    rcSumAll.runs.length === 24 &&
    rcSumAll.totalArchived === 26 &&
    rcSumAll.bestCards.find((b) => b.mode === 'spire').best.floor === 16 &&
    rcSumAll.bestCards.find((b) => b.mode === 'labyrinth').best.outcome === 'conquered' &&
    rcSumAll.bestCards.find((b) => b.mode === 'guild').best.huntRank === 'S+' &&
    rcSumAll.bestCards.find((b) => b.mode === 'boss_rush').best.durationSec === 52.3 &&
    rcSumGuild.runs.length === 1 &&
    rcCard.includes('Apex Duo: Flame & Tide') && rcCard.includes('Rank S+') &&
    rcCleared.ok && rcCleared.preservedBests === 4 &&
    rcState.runChronicles.runs.length === 0 &&
    rcState.runChronicles.personalBests.spire.floor === 16 &&
    rcBackfilled.ok &&
    rcBackfilled.state.schemaVersion === 7 &&
    Boolean(rcBackfilled.state.runChronicles),
  'run_chronicles_4_modes_24_cap_personal_bests_card_clear_save_v7_and_ngplus'
);

// === CHAMBER AUDIO MIXER STUDIO & SANCTUARY SOUNDSCAPES: 15 BGM x 10 AMBIENCES, 4 PRESETS, 3 CUSTOM SLOTS & MEASURE-PRESERVING OST SWITCH ===
const AudioStudio = sandbox.LOM.AudioStudio;
const asMockStore = {
  _map: {},
  getItem(k) { return Object.prototype.hasOwnProperty.call(this._map, k) ? this._map[k] : null; },
  setItem(k, v) { this._map[k] = String(v); },
};

const asSave1 = AudioStudio.saveCustomSoundscape(
  'soundscape_1',
  { trackId: 'biome_observatory', ambienceId: 'astral_hum', ostMode: 'original' },
  'Midnight Observatory',
  asMockStore
);
const asLoaded = AudioStudio.loadCustomSoundscapes(asMockStore);

// Verify applySoundscapeToAudio preserves exact bgmStep when toggling Rearranged <-> Original on the SAME track!
const asAudio = new sandbox.LOM.StorybookAudio();
asAudio.bgmMode = 'biome_observatory';
asAudio.bgmStep = 14;
asAudio.soundtrackMode = 'rearranged';
AudioStudio.applySoundscapeToAudio(asAudio, {
  trackId: 'biome_observatory',
  ambienceId: 'astral_hum',
  ostMode: 'original',
});
const asStepPreserved = asAudio.bgmStep;
const asOstSwitched = asAudio.getSoundtrackMode();
const asAmbActive = asAudio.ambienceId;

// Clear custom slot
const asClear1 = AudioStudio.clearCustomSoundscape('soundscape_1', asMockStore);
const asAfterClear = AudioStudio.loadCustomSoundscapes(asMockStore);

check(
  AudioStudio.BGM_TRACKS.length === 15 &&
    AudioStudio.AMBIENCE_BEDS.length === 11 &&
    AudioStudio.CURATED_PRESETS.length === 4 &&
    AudioStudio.SLOT_IDS.length === 3 &&
    asSave1.ok &&
    asLoaded.soundscape_1 &&
    asLoaded.soundscape_1.name === 'Midnight Observatory' &&
    asLoaded.soundscape_1.trackId === 'biome_observatory' &&
    asLoaded.soundscape_1.ambienceId === 'astral_hum' &&
    asLoaded.soundscape_1.ostMode === 'original' &&
    asStepPreserved === 14 &&
    asOstSwitched === 'original' &&
    asAmbActive === 'astral_hum' &&
    asClear1.ok &&
    asAfterClear.soundscape_1 === null,
  'audio_studio_15_tracks_10_ambiences_4_presets_3_custom_slots_and_measure_preserving_ost'
);

// === 6x6 WORLD MAP BLUEPRINT SHARE & CURATED MASTER LAYOUTS: FDMP1 ROUNDTRIP, OWNERSHIP GUARD, CLEARED PRESERVATION, RESONANCES & SVG PREVIEW ===
const MapBlueprints = sandbox.LOM.MapBlueprints;
const bpState = LandMake.createInitialGameState();
// Give player 5 artifacts (mailbox, mossy_stone, flame_crystal, sunken_bell, glass_prism) and clear mossy_stone!
LandMake.placeArtifact(bpState, 'mailbox', 0, 0);
if (!bpState.inventoryArtifacts.includes('mossy_stone')) bpState.inventoryArtifacts.push('mossy_stone');
if (!bpState.inventoryArtifacts.includes('flame_crystal')) bpState.inventoryArtifacts.push('flame_crystal');
if (!bpState.inventoryArtifacts.includes('sunken_bell')) bpState.inventoryArtifacts.push('sunken_bell');
if (!bpState.inventoryArtifacts.includes('glass_prism')) bpState.inventoryArtifacts.push('glass_prism');
LandMake.placeArtifact(bpState, 'mossy_stone', 1, 0);
bpState.grid[0][1].cleared = true; // Must survive relocation!

// Apply Starter Harmony Circle (7 entries, player owns 5 -> should place ONLY 5 owned, never conjure unowned!)
const bpStarter = MapBlueprints.LAYOUT_BY_ID.starter_harmony;
const bpPreview = MapBlueprints.previewBlueprint(bpState, bpStarter.entries, Schemas);
const bpSvg = MapBlueprints.buildBlueprintPreviewSvg(bpStarter.entries, bpPreview.ownedSet, Schemas);
const bpApply = LandMake.applyMapBlueprintEntries(bpState, bpStarter.entries);
const bpMossyPos = bpState.placedArtifacts.mossy_stone;
const bpMossyStillCleared = Boolean(bpMossyPos && bpState.grid[bpMossyPos.row][bpMossyPos.col].cleared);
const bpOwnedAfterApply = MapBlueprints.getOwnedArtifactSet(bpState).size;

// Export FDMP1 code -> parse -> re-apply cleanly, and verify invalid code rejection
const bpExport = LandMake.exportMapBlueprint(bpState, 'Harmony Test');
const bpParsed = MapBlueprints.parseBlueprintCode(bpExport.code, Schemas);
const bpBad = MapBlueprints.parseBlueprintCode('INVALID_CODE', Schemas);
const bpReapply = LandMake.applyMapBlueprintCode(bpState, bpExport.code);

check(
  bpPreview.ownedCount === 5 &&
    bpPreview.missingCount === 2 &&
    bpPreview.resonances.length >= 2 &&
    bpSvg.startsWith('<svg') &&
    bpApply.ok &&
    bpApply.appliedCount === 5 &&
    bpMossyPos && bpMossyPos.col === 3 && bpMossyPos.row === 2 &&
    bpMossyStillCleared === true &&
    bpOwnedAfterApply === 5 &&
    !bpState.placedArtifacts.crown_of_thorns && // Ownership guard: never conjured!
    bpState.activeResonances.includes('hearth_meadow') &&
    bpState.activeResonances.includes('forge_embers') &&
    bpExport.ok && bpExport.code.startsWith('FDMP1:') &&
    bpParsed.ok && bpParsed.entries.length === 5 &&
    bpBad.ok === false &&
    bpReapply.ok && bpReapply.appliedCount === 5,
  'map_blueprints_fdmp1_roundtrip_ownership_guard_cleared_preservation_resonances_and_svg'
);

// === 2.5D COMBAT MASTERY & COMBO TRIALS: 12 TRIALS, LIVE DOJO EXECUTION, REACTION/JUGGLE/PARRY/OVERDRIVE/BOW, MILESTONES & SAVE v7 ===
const ComboTrials = sandbox.LOM.ComboTrials;
const ctState = LandMake.createInitialGameState();
const ctFreshEff = LandMake.getEffectiveHeroStats(ctState);
const ctFreshSum = LandMake.summarizeComboTrials(ctState);

// 1) Live Combat25D trial: core_finisher_charge (3-hit combo finisher + charged heavy)
let ctCompletePayload = null;
const ctFight1 = new Combat25D({
  encounterId: 'home_sparring_dojo',
  tileModifiers: { enemyHpMult: 1.0, enemyAtkMult: 1.0, lootBonusPct: 0, totalMana: 4, dominantElement: 'light' },
  heroStats: LandMake.getEffectiveHeroStats(ctState),
  hero: ctState.hero,
  corral: ctState.corral,
  golem: ctState.golem,
  comboTrialId: 'core_finisher_charge',
  onComboTrialComplete: (ev) => { ctCompletePayload = ev; },
});
ctFight1.player.x = 570;
ctFight1.player.z = 360;
ctFight1.player.facing = 1;
const ctDummy1 = ctFight1.enemies[0];
// Land 3-hit combo finisher + charged heavy hit directly through Combat25D
ctFight1.player.isChargedStrike = false;
ctFight1._damageEnemy(ctDummy1, 12, 1, false, false, { isFinisher: true });
ctFight1.player.isChargedStrike = true;
ctFight1._damageEnemy(ctDummy1, 24, 1, true, false, { isCharged: true });
const ctSnap1 = ctFight1.getComboTrialSnapshot();

// 2) Live Combat25D trial: core_reaction (auto fire primer + frost-primed Sir Strawsworth -> Instrument + Heavy -> Thermal Shatter!)
const ctFightReact = new Combat25D({
  encounterId: 'home_sparring_dojo',
  tileModifiers: { enemyHpMult: 1.0, enemyAtkMult: 1.0, lootBonusPct: 0, totalMana: 4, dominantElement: 'light' },
  heroStats: LandMake.getEffectiveHeroStats(ctState),
  hero: ctState.hero,
  corral: ctState.corral,
  golem: ctState.golem,
  comboTrialId: 'core_reaction',
});
ctFightReact.player.x = 570;
ctFightReact.player.z = 360;
ctFightReact.player.st = 100;
ctFightReact.triggerInstrument();
ctFightReact._damageEnemy(ctFightReact.enemies[0], 18, 1, true, false);
const ctSnapReact = ctFightReact.getComboTrialSnapshot();

// 3) Live Combat25D trial: core_air_juggle (Sir Strawsworth launches vertically & takes air-juggle hits!)
const ctFightAir = new Combat25D({
  encounterId: 'home_sparring_dojo',
  tileModifiers: { enemyHpMult: 1.0, enemyAtkMult: 1.0, lootBonusPct: 0, totalMana: 4, dominantElement: 'light' },
  heroStats: LandMake.getEffectiveHeroStats(ctState),
  hero: ctState.hero,
  corral: ctState.corral,
  golem: ctState.golem,
  comboTrialId: 'core_air_juggle',
});
ctFightAir._damageEnemy(ctFightAir.enemies[0], 15, 1, true, false); // Launches dummy vy > 0
for (let i = 0; i < 6; i++) ctFightAir.update(0.04, {}); // Clears 0.083s hitstop & lifts dummy aloft
const ctDummyAirHeight = ctFightAir.enemies[0].y;
ctFightAir._damageEnemy(ctFightAir.enemies[0], 10, 1, false, false);
ctFightAir._damageEnemy(ctFightAir.enemies[0], 10, 1, false, false);
const ctSnapAir = ctFightAir.getComboTrialSnapshot();

// 4) Live Combat25D trial: core_parry (Dojo Striker spawn + Zero-KO Dojo recovery + 2 Perfect Parries)
const ctFightParry = new Combat25D({
  encounterId: 'home_sparring_dojo',
  tileModifiers: { enemyHpMult: 1.0, enemyAtkMult: 1.0, lootBonusPct: 0, totalMana: 4, dominantElement: 'light' },
  heroStats: LandMake.getEffectiveHeroStats(ctState),
  hero: ctState.hero,
  corral: ctState.corral,
  golem: ctState.golem,
  comboTrialId: 'core_parry',
});
const ctStriker = ctFightParry.enemies[0];
// Verify Dojo zero-KO safety
ctFightParry.player.hp = 1;
ctFightParry.player.invuln = 0;
ctFightParry.player.state = 'idle';
ctFightParry._hitPlayer(999, ctStriker, 'earth');
const ctZeroKoAlive = ctFightParry.status === 'fighting' && ctFightParry.player.hp > 0;
// Trigger 2 Perfect Parries
ctFightParry.player.invuln = 0;
ctFightParry.player.state = 'guard';
ctFightParry.player.guardTime = 0.05;
ctFightParry._hitPlayer(10, ctStriker, 'earth');
ctFightParry.player.invuln = 0;
ctFightParry.player.state = 'guard';
ctFightParry.player.guardTime = 0.05;
ctFightParry._hitPlayer(10, ctStriker, 'earth');
const ctSnapParry = ctFightParry.getComboTrialSnapshot();

// 5) Live Combat25D trial: core_overdrive_unite (auto ST refill + Synchro ready -> [F] Overdrive + [R] Unite Art)
const ctFightOd = new Combat25D({
  encounterId: 'home_sparring_dojo',
  tileModifiers: { enemyHpMult: 1.0, enemyAtkMult: 1.0, lootBonusPct: 0, totalMana: 4, dominantElement: 'light' },
  heroStats: LandMake.getEffectiveHeroStats(ctState),
  hero: ctState.hero,
  corral: ctState.corral,
  golem: ctState.golem,
  comboTrialId: 'core_overdrive_unite',
});
ctFightOd.update(0.05, {});
ctFightOd.player.st = 100;
ctFightOd.triggerOverdrive();
ctFightOd.player.st = 100;
ctFightOd.triggerUniteArt();
const ctSnapOd = ctFightOd.getComboTrialSnapshot();

// 6) First-clear bounties, idempotency, PB time tracking, 4/8/12 Sensei Milestones & Save Schema v7 backfill
const ctGold0 = ctState.gold;
const ctCoins0 = ctState.spiritCoins;
const ctRes1 = LandMake.completeComboTrial(ctState, 'core_finisher_charge', 14.6);
const ctGoldAfter1 = ctState.gold;
const ctRes1ReplaySlower = LandMake.completeComboTrial(ctState, 'core_finisher_charge', 18.2);
const ctGoldAfterReplay = ctState.gold;
const ctRes1ReplayFaster = LandMake.completeComboTrial(ctState, 'core_finisher_charge', 9.4);

// Clear 3 more trials -> 4/12 (Dojo Disciple: +1 ATK, +5% ST)
LandMake.completeComboTrial(ctState, 'core_shadowstep', 11.0);
LandMake.completeComboTrial(ctState, 'core_parry', 12.0);
LandMake.completeComboTrial(ctState, 'core_air_juggle', 10.5);
const ctEff4 = LandMake.getEffectiveHeroStats(ctState);

// Clear remaining 8 trials -> 12/12 (Grandmaster Sensei: +4 ATK, +10% ST, hasSenseiCrown)
for (const tr of ComboTrials.TRIALS) {
  if (!ctState.comboTrials.completed[tr.id]) {
    LandMake.completeComboTrial(ctState, tr.id, 10.0);
  }
}
const ctEff12 = LandMake.getEffectiveHeroStats(ctState);
const ctSum12 = LandMake.summarizeComboTrials(ctState);

// Save Schema v7 round-trip & legacy backfill
const ctSerialized = LandMake.serializeGameState(ctState);
const ctDeser = LandMake.deserializeGameState(ctSerialized, { silent: true });
const ctLegacyObj = JSON.parse(ctSerialized);
delete ctLegacyObj.comboTrials;
const ctBackfilled = LandMake.deserializeGameState(JSON.stringify(ctLegacyObj), { silent: true });

check(
  ComboTrials.TRIALS.length === 12 &&
    ComboTrials.TRACKS.length === 2 &&
    ctFreshSum.cleared === 0 &&
    ctFreshEff.comboTrialBonusAtk === 0 &&
    ctCompletePayload && ctCompletePayload.trialId === 'core_finisher_charge' &&
    ctSnap1 && ctSnap1.completed === true &&
    ctSnapReact && ctSnapReact.completed === true &&
    ctDummyAirHeight > 14 &&
    ctSnapAir && ctSnapAir.completed === true &&
    Boolean(ctStriker && ctStriker.isTrialStriker) &&
    ctZeroKoAlive === true &&
    ctSnapParry && ctSnapParry.completed === true &&
    ctSnapOd && ctSnapOd.completed === true &&
    ctRes1.ok && ctRes1.isFirstClear === true && ctGoldAfter1 === ctGold0 + 35 &&
    ctRes1ReplaySlower.isFirstClear === false && ctGoldAfterReplay === ctGoldAfter1 && ctRes1ReplaySlower.bestTime === 14.6 &&
    ctRes1ReplayFaster.isNewBest === true && ctRes1ReplayFaster.bestTime === 9.4 &&
    ctState.spiritCoins > ctCoins0 &&
    ctEff4.comboTrialBonusAtk === 1 &&
    ctEff4.comboTrialProfile.stMultBonus === 0.05 &&
    ctEff12.comboTrialBonusAtk === 4 &&
    ctEff12.comboTrialProfile.stMultBonus === 0.10 &&
    ctEff12.comboTrialProfile.hasSenseiCrown === true &&
    ctSum12.cleared === 12 && ctSum12.pct === 100 &&
    ctDeser.ok && ctDeser.state.schemaVersion === 7 && Object.keys(ctDeser.state.comboTrials.completed).length === 12 &&
    ctBackfilled.ok && ctBackfilled.state.schemaVersion === 7 && Boolean(ctBackfilled.state.comboTrials) &&
    HomeWings.BUTTON_TO_WING['btn-combo-trials'] === 'arenas' &&
    CommandPalette.STATIC_ENTRIES.some((e) => e.id === 'fac_combo_trials'),
  'combo_trials_12_trials_live_dojo_mechanics_striker_zero_ko_milestones_and_save_v7'
);

// === SECRET OF MANA ACTION-GRID & COMPANION AI TACTICS: 5x5 GRID, 6 GAMBITS/3 SLOTS, 4 PRESETS, LIVE AI PROCS, HUD & SAVE v7 ===
const CompanionTactics = sandbox.LOM.CompanionTactics;
const tacState = LandMake.createInitialGameState();
const tacFreshSum = LandMake.summarizeCompanionTactics(tacState);

// Neutral fresh-save fight has no HUD pill & neutral 1.00x multipliers
const tacFreshFight = new Combat25D({
  encounterId: 'whispering_woods_glade',
  tileModifiers: { enemyHpMult: 1.0, enemyAtkMult: 1.0, lootBonusPct: 0, totalMana: 2, dominantElement: 'earth' },
  heroStats: LandMake.getEffectiveHeroStats(tacState),
  hero: tacState.hero,
  corral: tacState.corral,
  golem: tacState.golem,
});
const tacFreshHud = tacFreshFight.getCompanionTacticsHudSnapshot();

// Test clamping, SVG generation, 4 Presets, 3-slot Gambit cap & Priority Reorder
const tacClamp = LandMake.setCompanionActionGrid(tacState, 99, -99);
const tacClampedAgg = tacClamp.tactics.aggression;
const tacClampedApp = tacClamp.tactics.approach;
const tacSvg = CompanionTactics.buildActionGridSvg(tacState.companionTactics.aggression, tacState.companionTactics.approach);
const tacSvgCells = (tacSvg.match(/data-grid-agg="/g) || []).length;
const tacPresetVB = LandMake.applyCompanionTacticalPreset(tacState, 'vanguard_blitz');
const tacCapOverflow = LandMake.toggleCompanionGambit(tacState, 'emergency_mend'); // 4th gambit rejected!
const tacReorder = LandMake.reorderCompanionGambit(tacState, 'low_hp_finisher', -1); // moves index 2 -> 1

// Apply Iron Bastion (-2, -1) + live Combat25D tests for Emergency Mend & Telegraph Intercept
LandMake.applyCompanionTacticalPreset(tacState, 'iron_bastion');
const tacFightBastion = new Combat25D({
  encounterId: 'whispering_woods_glade',
  tileModifiers: { enemyHpMult: 1.0, enemyAtkMult: 1.0, lootBonusPct: 0, totalMana: 2, dominantElement: 'earth' },
  heroStats: LandMake.getEffectiveHeroStats(tacState),
  hero: tacState.hero,
  corral: tacState.corral,
  golem: tacState.golem,
});
const tacHudBastion = tacFightBastion.getCompanionTacticsHudSnapshot();
// Trigger Emergency Mend (Hero HP < 50%)
tacFightBastion.player.hp = 30;
const tacHpBeforeMend = tacFightBastion.player.hp;
// Trigger Telegraph Intercept (Enemy in windup near Hero)
const tacEnemy0 = tacFightBastion.enemies[0];
tacEnemy0.x = tacFightBastion.player.x + 80;
tacEnemy0.z = tacFightBastion.player.z;
tacEnemy0.state = 'windup';
tacEnemy0.stateTimer = 0.6;
tacFightBastion._updateCompanion(0.05);
const tacHpAfterMend = tacFightBastion.player.hp;
const tacEnemyStunned = tacEnemy0.state === 'stun';

// Apply Vanguard Blitz (+2, +2) -> Boss Break Punisher, Sync-Combo Chain & Low-HP Finisher
LandMake.applyCompanionTacticalPreset(tacState, 'vanguard_blitz');
const tacFightBlitz = new Combat25D({
  encounterId: 'whispering_woods_glade',
  tileModifiers: { enemyHpMult: 1.0, enemyAtkMult: 1.0, lootBonusPct: 0, totalMana: 2, dominantElement: 'earth' },
  heroStats: LandMake.getEffectiveHeroStats(tacState),
  hero: tacState.hero,
  corral: tacState.corral,
  golem: tacState.golem,
});
const tacLowFoe = tacFightBlitz.enemies[0];
tacLowFoe.hp = Math.max(1, Math.floor(tacLowFoe.maxHp * 0.25));
const tacDmgNormal = tacFightBlitz._applyTacticsAllyDamage(20, { isBoss: false, hp: 100, maxHp: 100 });
const tacDmgLowHp = tacFightBlitz._applyTacticsAllyDamage(20, tacLowFoe);
const tacDmgBrokenBoss = tacFightBlitz._applyTacticsAllyDamage(20, { isBoss: true, breakTimer: 2.0, hp: 200, maxHp: 200 });
tacFightBlitz._triggerCompanionSyncFollowUp('special_tech', tacLowFoe);
const tacSyncCdReduced = tacFightBlitz.companion.syncCd;

// Apply Astral Support (-1, -2) -> Crystal Vacuum (+70px magnet & +4 ST on crystal sweep!)
LandMake.applyCompanionTacticalPreset(tacState, 'astral_support');
const tacFightSupport = new Combat25D({
  encounterId: 'whispering_woods_glade',
  tileModifiers: { enemyHpMult: 1.0, enemyAtkMult: 1.0, lootBonusPct: 0, totalMana: 2, dominantElement: 'earth' },
  heroStats: LandMake.getEffectiveHeroStats(tacState),
  hero: tacState.hero,
  corral: tacState.corral,
  golem: tacState.golem,
});
tacFightSupport.player.st = 20;
tacFightSupport._collectCrystal({ kind: 'xp_crystal', value: 10 });
const tacStAfterCrystal = tacFightSupport.player.st;

// Save Schema v7 round-trip & legacy backfill
const tacSerialized = LandMake.serializeGameState(tacState);
const tacDeser = LandMake.deserializeGameState(tacSerialized, { silent: true });
const tacLegacy = JSON.parse(tacSerialized);
delete tacLegacy.companionTactics;
const tacBackfilled = LandMake.deserializeGameState(JSON.stringify(tacLegacy), { silent: true });

check(
  CompanionTactics.GAMBITS.length === 6 &&
    CompanionTactics.PRESETS.length === 4 &&
    tacFreshSum.profile.isActive === false &&
    tacFreshSum.profile.dmgMult === 1 &&
    tacFreshSum.profile.magnetBonus === 0 &&
    tacFreshHud === null &&
    tacClamp.ok && tacClampedAgg === 2 && tacClampedApp === -2 &&
    tacSvg.startsWith('<svg') && tacSvgCells === 25 &&
    tacPresetVB.ok && tacPresetVB.profile.dmgMult === 1.2 &&
    tacCapOverflow.ok === false &&
    tacReorder.ok && tacReorder.moved === true &&
    Boolean(tacHudBastion && tacHudBastion.gambitCount === 3) &&
    tacHpAfterMend === tacHpBeforeMend + 12 &&
    tacEnemyStunned === true &&
    tacDmgNormal === 24 && // 20 * 1.20
    tacDmgLowHp === 29 && // 20 * 1.20 * 1.20 = 28.8 -> 29
    tacDmgBrokenBoss === 31 && // 20 * 1.20 * 1.30 = 31.2 -> 31
    tacSyncCdReduced < 2.0 && // 2.4 * 0.65 = 1.56s
    tacFightSupport.tacticsProfile.magnetBonus >= 118 && // 48 (approach -2) + 70 (crystal_vacuum)
    tacStAfterCrystal >= 24 &&
    tacDeser.ok && tacDeser.state.schemaVersion === 7 && tacDeser.state.companionTactics.activePresetId === 'astral_support' &&
    tacBackfilled.ok && tacBackfilled.state.schemaVersion === 7 && tacBackfilled.state.companionTactics.aggression === 0 &&
    HomeWings.BUTTON_TO_WING['btn-companion-tactics'] === 'arenas' &&
    CommandPalette.STATIC_ENTRIES.some((e) => e.id === 'fac_companion_tactics'),
  'companion_tactics_5x5_action_grid_6_gambits_4_presets_live_ai_procs_hud_and_save_v7'
);

// === STORYBOOK DIORAMA & POSTCARD PHOTO STUDIO: 31 STAGES, 20 BOSSES, 6 POSES, 4 FRAMES, 4 PRESETS, RANDOMIZER, 12-SLOT ALBUM & SVG EXPORT ===
const PhotoStudio = sandbox.LOM.PhotoStudio;
const psState = LandMake.createInitialGameState();
const psStages = PhotoStudio.getStageCatalog(Schemas);
const psBosses = PhotoStudio.getBossCatalog(Schemas);
const psSpirits = PhotoStudio.getSpiritCatalog(Schemas);
const psDefault = PhotoStudio.createDefaultScene(psState, Schemas);
const psSanitized = PhotoStudio.normalizeScene({
  stageId: 'invalid_stage_id',
  outfitId: 'invalid_outfit',
  weaponClassId: 'invalid_weapon',
  poseId: 'invalid_pose',
  bossId: 'invalid_boss',
  frameId: 'invalid_frame',
  caption: '  Custom Sunset Postcard!  ',
}, Schemas);
const psRand = PhotoStudio.createRandomScene(Schemas, 12345);
const psSvg = PhotoStudio.buildPostcardSvg(
  Object.assign({}, PhotoStudio.PRESET_BY_ID.dragon_summit, { heroName: 'Lumina' }),
  Schemas
);

const psMockStore = {
  _map: {},
  getItem(k) { return Object.prototype.hasOwnProperty.call(this._map, k) ? this._map[k] : null; },
  setItem(k, v) { this._map[k] = String(v); },
};
let psFirstEntryId = null;
for (let i = 0; i < 15; i++) {
  const saved = PhotoStudio.savePostcardToAlbum(
    Object.assign({}, psDefault, { caption: `Postcard #${i + 1}` }),
    Schemas,
    psMockStore
  );
  if (i === 14) psFirstEntryId = saved.entry.id;
}
const psAlbumFull = PhotoStudio.loadAlbum(psMockStore);
const psAfterDel = PhotoStudio.deletePostcardFromAlbum(psFirstEntryId, psMockStore);

check(
  psStages.length === 31 &&
    psBosses.length === 20 &&
    psSpirits.length === 8 &&
    PhotoStudio.POSES.length === 6 &&
    PhotoStudio.WEATHERS.length === 6 &&
    PhotoStudio.FRAMES.length === 4 &&
    PhotoStudio.PRESETS.length === 4 &&
    psSanitized.stageId === psStages[0].id &&
    psSanitized.outfitId === 'classic' &&
    psSanitized.weaponClassId === 'sword' &&
    psSanitized.bossId === 'none' &&
    psSanitized.caption === 'Custom Sunset Postcard!' &&
    psStages.some((s) => s.id === psRand.stageId) &&
    psSvg.startsWith('<svg') &&
    psSvg.includes('Arch-Dragon Aurelion') &&
    psSvg.includes('Lumina') &&
    psAlbumFull.length === 12 &&
    psAlbumFull[0].scene.caption === 'Postcard #15' &&
    psAfterDel.ok && psAfterDel.count === 11 &&
    HomeWings.BUTTON_TO_WING['btn-photo-studio'] === 'estate' &&
    CommandPalette.STATIC_ENTRIES.some((e) => e.id === 'fac_photo_studio'),
  'photo_studio_31_stages_20_bosses_6_poses_4_frames_presets_randomizer_12_slot_album_and_svg'
);

// === FA'DIEL WORLD ATLAS & CROSS-REFERENCED LORE ENCYCLOPEDIA: 104 ENTRIES, 6 CHAPTERS, READ-ONLY, LIVE DISCOVERY, CROSS-REFS & SEARCH ===
const LoreCompendium = sandbox.LOM.LoreCompendium;
const lcState = LandMake.createInitialGameState();
const lcSnapBefore = JSON.stringify(lcState);
const lcCat0 = LoreCompendium.buildLoreCatalog(lcState, { LOM: sandbox.LOM });
const lcSnapAfter = JSON.stringify(lcState);

// Progress save state & confirm live derived discovery climbs cleanly
LandMake.placeArtifact(lcState, 'mailbox', 2, 2);
if (!lcState.inventoryArtifacts.includes('crown_of_thorns')) lcState.inventoryArtifacts.push('crown_of_thorns');
LandMake.placeArtifact(lcState, 'crown_of_thorns', 3, 2);
lcState.bestiary.lord_brambelot = 2;
lcState.villageTheater.hearts[VillageTheater.TOWNFOLK_CAST[0].id] = 3;
lcState.storyGuests.unlocked.push('sir_kettleton');
lcState.completedQuests.push('teapots_lost_whistle');
const lcCat1 = LoreCompendium.buildLoreCatalog(lcState, { LOM: sandbox.LOM });

const lcThornLand = lcCat1.byId['land:crown_of_thorns'];
const lcBrambelot = lcCat1.byId['boss:lord_brambelot'];
const lcSearchBoss = LoreCompendium.searchLoreCatalog(lcCat1, 'brambelot', 'bosses', 'discovered');
const lcSearchUndisc = LoreCompendium.searchLoreCatalog(lcCat1, '', 'bosses', 'undiscovered');
const lcSummaryTxt = LoreCompendium.formatScholarSummaryText(lcCat1, 'Aurelia');

check(
  lcSnapBefore === lcSnapAfter &&
    lcCat0.total === 104 &&
    lcCat0.byChapter.lands.total === 36 &&
    lcCat0.byChapter.arcs.total === 20 &&
    lcCat0.byChapter.bosses.total === 20 &&
    lcCat0.byChapter.townfolk.total === 12 &&
    lcCat0.byChapter.guests.total === 8 &&
    lcCat0.byChapter.spirits.total === 8 &&
    lcCat1.discovered > lcCat0.discovered &&
    Boolean(lcThornLand && lcThornLand.discovered && lcThornLand.relatedIds.includes('boss:lord_brambelot')) &&
    Boolean(lcBrambelot && lcBrambelot.discovered && lcBrambelot.relatedIds.includes('land:crown_of_thorns')) &&
    lcSearchBoss.length === 1 && lcSearchBoss[0].id === 'boss:lord_brambelot' &&
    lcSearchUndisc.length === 19 &&
    LoreCompendium.getScholarRank(100).title === 'Grand Lorekeeper' &&
    lcSummaryTxt.includes('Aurelia') &&
    lcSummaryTxt.includes('Lands & Artifacts') &&
    HomeWings.BUTTON_TO_WING['btn-lore-compendium'] === 'modes' &&
    CommandPalette.STATIC_ENTRIES.some((e) => e.id === 'fac_lore_compendium'),
  'lore_compendium_104_entries_6_chapters_read_only_live_discovery_cross_refs_search_and_ranks'
);

// === FA'DIEL ARTIFACT MUSEUM & GRAND EXHIBITION HALL: 106 EXHIBITS / 6 GALLERIES, 3 PEDESTALS, SVG HALL, STIPEND, CURATOR MILESTONES & SAVE v7 ===
const TreasureMuseum = sandbox.LOM.TreasureMuseum;
const tmState = LandMake.createInitialGameState();
const tmFreshEff = LandMake.getEffectiveHeroStats(tmState);
const tmFreshSum = LandMake.summarizeTreasureMuseum(tmState);

// Ownership guard: cannot pin undiscovered boss
const tmPinLocked = LandMake.toggleMuseumFeaturedExhibit(tmState, 'boss:arch_dragon_aurelion');

// Populate 55+ exhibits (>= 50% -> Master Archivist: +2 DEF, +10% Loot & +1 Spirit Coin stipend!)
for (const aid of Object.keys(Schemas.ARTIFACTS)) tmState.placedArtifacts[aid] = { col: 0, row: 0 };
for (const b of Object.values(Schemas.ENEMIES).filter((e) => e.isBoss)) tmState.bestiary[b.id] = 1;
const tmMidSum = LandMake.summarizeTreasureMuseum(tmState);
const tmBasePrestige = tmMidSum.bonuses.basePrestige;

// Pin 3 pedestals -> +45% Prestige boost, 4th rejected
const tmPin1 = LandMake.toggleMuseumFeaturedExhibit(tmState, 'art:mailbox');
const tmPin2 = LandMake.toggleMuseumFeaturedExhibit(tmState, 'boss:lord_brambelot');
const tmPin3 = LandMake.toggleMuseumFeaturedExhibit(tmState, 'boss:arch_dragon_aurelion');
const tmPin4 = LandMake.toggleMuseumFeaturedExhibit(tmState, 'art:mossy_stone');
const tmPinnedSum = LandMake.summarizeTreasureMuseum(tmState);
const tmEff50 = LandMake.getEffectiveHeroStats(tmState);

// Claim daily visitor stipend -> Gold + 1 Spirit Coin; same-day duplicate blocked; next Mana Day succeeds
const tmGold0 = tmState.gold;
const tmCoins0 = tmState.spiritCoins;
const tmStip1 = LandMake.claimMuseumVisitorStipend(tmState);
const tmStipDup = LandMake.claimMuseumVisitorStipend(tmState);
tmState.daysPassed = (tmState.daysPassed || 0) + 1;
const tmStipNext = LandMake.claimMuseumVisitorStipend(tmState);

// Reach >= 85% -> Grand Museum Patron (+3 DEF, +15% Loot)
for (const w of StarForge.LEGENDARY_WEAPONS) tmState.starForge.forgedStars[w.id] = 2;
for (const f of FishingPier.FISH_CATALOG) tmState.fishingPier.discovered[f.id] = { count: 1, bestCm: f.crownCm, crown: true };
for (const c of ArcanaGrimoire.ARCANA_CATALOG) tmState.arcanaGrimoire.cardRanks[c.id] = 2;
const tmEff85 = LandMake.getEffectiveHeroStats(tmState);

// Save Schema v7 round-trip & legacy backfill
const tmSer = LandMake.serializeGameState(tmState);
const tmDeser = LandMake.deserializeGameState(tmSer, { silent: true });
const tmLeg = JSON.parse(tmSer);
delete tmLeg.treasureMuseum;
const tmBackfilled = LandMake.deserializeGameState(JSON.stringify(tmLeg), { silent: true });

check(
  tmFreshSum.catalog.total === 106 &&
    tmFreshSum.catalog.byGallery.artifacts.total === 36 &&
    tmFreshSum.catalog.byGallery.bosses.total === 20 &&
    tmFreshSum.catalog.byGallery.star_forge.total === 6 &&
    tmFreshSum.catalog.byGallery.fishing.total === 12 &&
    tmFreshSum.catalog.byGallery.arcana.total === 18 &&
    tmFreshSum.catalog.byGallery.curios.total === 14 &&
    tmFreshEff.museumBonusDef === 0 &&
    tmFreshEff.museumBonusLootPct === 0 &&
    tmPinLocked.ok === false &&
    tmPin1.ok && tmPin2.ok && tmPin3.ok && tmPin4.ok === false &&
    tmPinnedSum.bonuses.pedestalBoostPct === 45 &&
    tmPinnedSum.bonuses.prestige === Math.round(tmBasePrestige * 1.45) &&
    tmPinnedSum.hallSvg.startsWith('<svg') && tmPinnedSum.hallSvg.includes('Lord Brambelot') &&
    tmEff50.museumBonusDef === 2 && tmEff50.museumBonusLootPct === 10 &&
    tmStip1.ok && tmStip1.gold >= 20 && tmStip1.spiritCoins === 1 &&
    tmState.gold > tmGold0 && tmState.spiritCoins >= tmCoins0 + 1 &&
    tmStipDup.ok === false &&
    tmStipNext.ok &&
    tmEff85.museumBonusDef === 3 && tmEff85.museumBonusLootPct === 15 &&
    tmDeser.ok && tmDeser.state.schemaVersion === 7 && tmDeser.state.treasureMuseum.featuredIds.length === 3 &&
    tmBackfilled.ok && tmBackfilled.state.schemaVersion === 7 && Array.isArray(tmBackfilled.state.treasureMuseum.featuredIds) &&
    HomeWings.BUTTON_TO_WING['btn-treasure-museum'] === 'estate' &&
    CommandPalette.STATIC_ENTRIES.some((e) => e.id === 'fac_treasure_museum'),
  'treasure_museum_106_exhibits_6_galleries_3_pedestals_svg_hall_stipend_curator_milestones_and_save_v7'
);

// === REGRESSION: MULTI-ROOM DUNGEON + STORY GUEST ACTIVE ATTACK + BOSS VICTORY + AUDIO ALIASES ===
const regState = LandMake.createInitialGameState();
LandMake.placeArtifact(regState, 'mailbox', 2, 2);
if (!regState.inventoryArtifacts.includes('crown_of_thorns')) regState.inventoryArtifacts.push('crown_of_thorns');
LandMake.placeArtifact(regState, 'crown_of_thorns', 3, 2);
regState.golem.built = true;
regState.storyGuests.unlocked.push('sir_kettleton');
regState.storyGuests.activeGuestId = 'sir_kettleton';
const regTile = regState.grid[2][3];
const regFight = new Combat25D({
  encounterId: Schemas.ARTIFACTS.crown_of_thorns.encounterId,
  tileModifiers: regTile.modifiers,
  heroStats: LandMake.getEffectiveHeroStats(regState),
  hero: regState.hero,
  corral: regState.corral,
  golem: regState.golem,
  storyGuest: LandMake.getStoryGuestProfile(regState),
  orchard: regState.orchard,
  alchemySatchel: regState.alchemySatchel,
  multiRoom: true,
  expeditionDepth: 'deep',
  tileMana: regTile.mana,
});
// Ensure Story Guest actively attacks (was crashing on ReferenceError: nearestDist is not defined) and moves cleanly across rooms to Boss Victory!
regFight.storyGuest.actionCd = 0;
regFight.storyGuest.x = regFight.enemies[0].x - 30;
regFight.storyGuest.z = regFight.enemies[0].z;
for (let f = 0; f < 300 && regFight.status === 'fighting'; f++) {
  const foe = regFight.enemies.find((e) => e.hp > 0);
  if (foe && f % 6 === 0) {
    regFight._damageEnemy(foe, Math.max(12, Math.ceil(foe.maxHp * 0.35)), 1, true, false);
  }
  regFight.update(0.04, { moveX: regFight.roomCleared ? 1 : 0 });
  if (regFight.roomCleared) {
    regFight.player.x = 860;
    regFight.update(0.04, { moveX: 1 });
  }
}
const regAudio = new sandbox.LOM.StorybookAudio();
regAudio.playUiClick();
regAudio.playCoin();
regAudio.playFanfare();
check(
  regFight.status === 'victory' &&
    regFight.waveIdx === regFight.encounter.waves.length - 1 &&
    Boolean(regFight.defeatedCounts.lord_brambelot >= 1) &&
    typeof regAudio.playUiClick === 'function' &&
    typeof regAudio.playCoin === 'function' &&
    typeof regAudio.playFanfare === 'function' &&
    typeof regAudio.playBgm === 'function',
  'regression_story_guest_active_combat_multi_room_transition_boss_victory_and_audio_aliases'
);

// Regression test: Endless Spire stays paused while selecting a Boss Floor Blessing reward until Continue is confirmed
const spirePauseState = LandMake.createInitialGameState();
const spirePauseFight = new Combat25D({
  encounterId: 'endless_mana_spire',
  tileModifiers: { enemyHpMult: 1.0, enemyAtkMult: 1.0, lootBonusPct: 35, totalMana: 6, dominantElement: 'light' },
  heroStats: LandMake.getEffectiveHeroStats(spirePauseState),
  hero: spirePauseState.hero,
  corral: spirePauseState.corral,
  golem: spirePauseState.golem,
  orchard: spirePauseState.orchard,
  alchemySatchel: spirePauseState.alchemySatchel,
});
spirePauseFight._spawnEndlessFloor(3);
spirePauseFight.enemies[0].hp = 0;
spirePauseFight.update(0.05, {});
const timeAtDraftStart = spirePauseFight.time;
const ringBlockedDuringDraft = spirePauseFight.toggleRingMenu() === false;
// Repeated updates before selecting & confirming must stay frozen on Floor 3
for (let i = 0; i < 10; i++) spirePauseFight.update(0.05, { moveX: 1, light: true });
const confirmBeforeSelect = spirePauseFight.confirmSpireBlessing();
const selChoice = spirePauseFight.pendingSpireDraft && spirePauseFight.pendingSpireDraft.choices[1];
const selRes = selChoice ? spirePauseFight.selectSpireBlessing(selChoice.id) : { ok: false };
// Even after selecting the reward, Spire MUST stay paused until Continue (confirmSpireBlessing) is pressed!
for (let i = 0; i < 10; i++) spirePauseFight.update(0.05, { moveX: 1, light: true });
const stillPausedAfterSelect =
  spirePauseFight.paused === true &&
  spirePauseFight.endlessFloor === 3 &&
  spirePauseFight.time === timeAtDraftStart &&
  Boolean(spirePauseFight.pendingSpireDraft && spirePauseFight.pendingSpireDraft.selectedId === selChoice.id);
const confirmAfterSelect = spirePauseFight.confirmSpireBlessing();
spirePauseFight.update(0.05, {});
check(
  ringBlockedDuringDraft &&
    confirmBeforeSelect.ok === false &&
    selRes.ok === true &&
    stillPausedAfterSelect &&
    confirmAfterSelect.ok === true &&
    spirePauseFight.paused === false &&
    spirePauseFight.pendingSpireDraft === null &&
    spirePauseFight.endlessFloor === 4 &&
    spirePauseFight.time > timeAtDraftStart,
  'regression_endless_spire_pauses_during_blessing_selection_until_continue'
);

// Regression test: GamepadUI.returnToCombat() & syncFocusAfterRender() cleanly release modal DOM focus back to combat
let gpMockBlurred = false;
let gpMockLayer = 'modal';
const gpMockBtn = {
  classList: { remove() {}, add() {} },
  blur() { gpMockBlurred = true; },
};
const gpCtrl = new sandbox.LOM.GamepadUI.GamepadMenuController({
  getActiveLayer: () => gpMockLayer,
});
gpCtrl.activeGamepadMode = true;
gpCtrl.lastLayer = 'modal';
gpCtrl.headerFocusActive = true;
gpCtrl.focusedEl = gpMockBtn;
gpCtrl.focusedKey = '#modal-primary-btn';
gpCtrl.prevDir = { dx: 0, dy: 1 };
gpMockLayer = 'combat';
gpCtrl.returnToCombat();
check(
  gpMockBlurred === true &&
    gpCtrl.focusedEl === null &&
    gpCtrl.focusedKey === null &&
    gpCtrl.lastLayer === 'combat' &&
    gpCtrl.headerFocusActive === false &&
    gpCtrl.prevDir.dx === 0 &&
    gpCtrl.prevDir.dy === 0,
  'regression_gamepad_return_to_combat_clears_modal_focus_and_restores_battle_layer'
);

// Regression test: All feature modals (incl. Seasonal Festivals) use fixed overlay CSS & Story Modal sits above them (z-index 90 > 80)
const regHtml = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const regModalIds = [...regHtml.matchAll(/id="([a-z0-9-]+-modal)"/g)].map((m) => m[1]);
const regFixedBlockMatch = regHtml.match(/#pause-settings-modal[^{]*\{[\s\S]*?\}/);
const regFixedCss = regFixedBlockMatch ? regFixedBlockMatch[0] : '';
const regStoryZMatch = regHtml.match(/#story-modal\s*\{[\s\S]*?z-index:\s*(\d+)/);
const regFixedZMatch = regFixedCss.match(/z-index:\s*(\d+)/);
const regMissingFixed = regModalIds.filter(
  (id) => id !== 'story-modal' && id !== 'ring-deck-modal' && !regFixedCss.includes(`#${id}`)
);
check(
  regModalIds.includes('seasonal-festivals-modal') &&
    regMissingFixed.length === 0 &&
    regStoryZMatch &&
    regFixedZMatch &&
    Number(regStoryZMatch[1]) > Number(regFixedZMatch[1]),
  'regression_all_feature_modals_fixed_overlay_and_story_modal_on_top'
);

// Feature test: Overflow Constellation Starlight Points -> Astral Infusions & Cross-System Exchanges (Save v7 + Exploit-Proof Respec)
const slState = LandMake.createInitialGameState();
slState.hero.level = 28; // 18 max Constellation tree points + 10 overflow Starlight Points!
for (const star of Schemas.CONSTELLATION_STARS) {
  for (let r = 0; r < star.maxRank; r++) {
    const rAlloc = LandMake.allocateConstellationStar(slState, star.id);
    if (!rAlloc.ok) throw new Error(`Failed allocating ${star.id}: ${rAlloc.reason}`);
  }
}
const slPtsMaxed = LandMake.getAvailableStarPoints(slState);
const slStatsBefore = LandMake.getEffectiveHeroStats(slState);
const slHpBefore = slState.hero.maxHp;
const slGoldBefore = slState.gold;
const slCoinsBefore = slState.spiritCoins;
const slShardsBefore = slState.jumiWorkshop.shards;
const slPetalsBefore = slState.manaLabyrinth.astralPetals;
const slSpicesBefore = slState.hearthKitchen.pantrySpices;
const slMythrilBefore = slState.forgeMaterials.mythril || 0;
const slWispBefore = slState.spiritEssences.wisp || 0;

const exMight = LandMake.spendStarlightExchange(slState, 'astral_might');
const exVit = LandMake.spendStarlightExchange(slState, 'astral_vitality');
const exFort = LandMake.spendStarlightExchange(slState, 'astral_fortune');
const exCoins = LandMake.spendStarlightExchange(slState, 'exchange_spirit_coins');
const exGold = LandMake.spendStarlightExchange(slState, 'exchange_gold_vault');
const exShards = LandMake.spendStarlightExchange(slState, 'exchange_jumi_shards');
const exPetals = LandMake.spendStarlightExchange(slState, 'exchange_astral_petals');
const exKitchen = LandMake.spendStarlightExchange(slState, 'exchange_kitchen_orchard');
const exForge = LandMake.spendStarlightExchange(slState, 'exchange_forge_bundle'); // 2 stars -> total 10 overflow stars spent!
const exOverdraft = LandMake.spendStarlightExchange(slState, 'exchange_gold_vault'); // Should fail with 0 left!

const slPtsAfter = LandMake.getAvailableStarPoints(slState);
const slStatsAfter = LandMake.getEffectiveHeroStats(slState);

// Respec must ONLY refund the 18 Constellation Tree stars and MUST keep permanent exchanges & Astral Vitality HP!
const slRespec = LandMake.respecConstellation(slState);
const slPtsAfterRespec = LandMake.getAvailableStarPoints(slState);

// Save Schema v7 round-trip preserves starlightSpentOther & starlightAscension (and backfills legacy saves)
const slSaved = LandMake.serializeGameState(slState);
const slLoaded = LandMake.deserializeGameState(slSaved, { silent: true });
const slLegacyObj = JSON.parse(slSaved);
delete slLegacyObj.starlightSpentOther;
delete slLegacyObj.starlightAscension;
const slBackfilled = LandMake.deserializeGameState(JSON.stringify(slLegacyObj), { silent: true });
check(
  slPtsMaxed.treeMaxed === true &&
    slPtsMaxed.treeSpent === 18 &&
    slPtsMaxed.available === 10 &&
    exMight.ok &&
    exVit.ok &&
    exFort.ok &&
    exCoins.ok &&
    exGold.ok &&
    exShards.ok &&
    exPetals.ok &&
    exKitchen.ok &&
    exForge.ok &&
    exOverdraft.ok === false &&
    slPtsAfter.available === 0 &&
    slPtsAfter.otherSpent === 10 &&
    slStatsAfter.totalAtk === slStatsBefore.totalAtk + 2 &&
    slStatsAfter.dayLootBonus === slStatsBefore.dayLootBonus + 5 &&
    slStatsAfter.instBonus === slStatsBefore.instBonus + 2 &&
    Math.round((slStatsAfter.critChance - slStatsBefore.critChance) * 100) === 1 &&
    slState.hero.maxHp === slHpBefore + 15 - 30 && // +15 vitality, then -30 iron_buckler on respec!
    slState.gold === slGoldBefore + 250 &&
    slState.spiritCoins === slCoinsBefore + 3 &&
    slState.jumiWorkshop.shards === slShardsBefore + 3 &&
    slState.manaLabyrinth.astralPetals === slPetalsBefore + 25 &&
    slState.hearthKitchen.pantrySpices === slSpicesBefore + 4 &&
    slState.forgeMaterials.mythril === slMythrilBefore + 1 &&
    slState.spiritEssences.wisp === slWispBefore + 1 &&
    slRespec.ok &&
    slPtsAfterRespec.available === 18 &&
    slPtsAfterRespec.otherSpent === 10 &&
    slLoaded.ok &&
    slLoaded.state.starlightSpentOther === 10 &&
    slLoaded.state.starlightAscension.might === 1 &&
    slLoaded.state.starlightAscension.vitality === 1 &&
    slLoaded.state.starlightAscension.fortune === 1 &&
    slBackfilled.ok &&
    slBackfilled.state.starlightSpentOther === 0 &&
    slBackfilled.state.starlightAscension.might === 0,
  'constellation_overflow_starlight_exchanges_astral_infusions_and_respec_safety'
);

// Feature test: Trials of Mana–Style Hero Class & Light/Dark Class Change System (9 Classes, Promotions via Coins & Starlight, Mastery, 2 Chain Slots, Build Loadouts, 2.5D Combat Procs, SVG Tree & Save v7)
const hcState = LandMake.createInitialGameState();
const hcInit = LandMake.summarizeHeroClasses(hcState);
// Cannot unlock Tier 2 at Lv.1
const hcEarlyUnlock = LandMake.unlockHeroClass(hcState, 'dawn_knight', 'coins');
// Raise to Lv.15 with Spirit Coins + Starlight Points
hcState.hero.level = 15;
hcState.spiritCoins = 10;
// Unlock Light path with Spirit Coins (Dawn Knight -> Grand Paladin -> Mana Sovereign)
const hcDawn = LandMake.unlockHeroClass(hcState, 'dawn_knight', 'coins');
const hcPaladin = LandMake.unlockHeroClass(hcState, 'grand_paladin', 'coins');
const hcSov = LandMake.unlockHeroClass(hcState, 'mana_sovereign', 'coins');
// Unlock Dark path using Starlight Points (Dusk Striker -> Eclipse Warlord)
const hcStarsBefore = LandMake.getAvailableStarPoints(hcState).available;
const hcDusk = LandMake.unlockHeroClass(hcState, 'dusk_striker', 'starlight');
const hcWarlord = LandMake.unlockHeroClass(hcState, 'eclipse_warlord', 'starlight');
const hcStarsAfter = LandMake.getAvailableStarPoints(hcState).available;
// Master Eclipse Warlord & Mana Sovereign (100 Class XP each -> unlocks 2 Chain Abilities + Dual Disciple Milestone!)
const hcXp1 = LandMake.recordClassBattleXp(hcState, 100); // Active is eclipse_warlord
LandMake.equipHeroClass(hcState, 'mana_sovereign');
const hcXp2 = LandMake.recordClassBattleXp(hcState, 100);
// Mix Light & Dark Chain Abilities across Slot 1 & Slot 2!
const hcCh0 = LandMake.equipClassChainAbility(hcState, 0, 'chain_eclipse_warlord');
const hcCh1 = LandMake.equipClassChainAbility(hcState, 1, 'chain_mana_sovereign');
const hcStatsSov = LandMake.getEffectiveHeroStats(hcState);
const hcSvg = HeroClasses.buildClassTreeSvg(hcState, 'mana_sovereign', { LandMake });

// Build Loadouts capture & restore active Hero Class + Chain Abilities!
const hcBuildSave = LandMake.saveMasterBuildProfile(hcState, 'slot_1', { name: 'Light Sovereign' });
LandMake.equipHeroClass(hcState, 'eclipse_warlord');
LandMake.equipClassChainAbility(hcState, 1, null);
const hcBuildLoad = LandMake.applyMasterBuildProfile(hcState, 'slot_1');
const hcRestoredOk = hcState.heroClasses.activeClassId === 'mana_sovereign' && hcState.heroClasses.equippedChains[1] === 'chain_mana_sovereign';

// Live 2.5D Combat: Mana Sovereign HP bonus, HUD snapshot & Sovereign Radiance Parry Trait proc!
const hcFight = new Combat25D({
  encounterId: 'whispering_woods_1',
  tileModifiers: { enemyHpMult: 1.0, enemyAtkMult: 1.0, lootBonusPct: 0, dominantElement: 'light' },
  heroStats: hcStatsSov,
  hero: hcState.hero,
  corral: hcState.corral,
  golem: hcState.golem,
});
const hcHudSnap = hcFight.getHeroClassHudSnapshot();
hcFight.player.hp = Math.max(1, hcFight.player.maxHp - 40);
const hcHpPreParry = hcFight.player.hp;
hcFight._triggerHeroClassParryTrait(hcFight.player);
const hcParryHealed = hcFight.player.hp === hcHpPreParry + 24 && hcFight.classBastionEmpowered === true;

// Save Schema v7 round-trip & legacy backfill
const hcSer = LandMake.serializeGameState(hcState);
const hcDeser = LandMake.deserializeGameState(hcSer, { silent: true });
const hcLegacyObj = JSON.parse(hcSer);
delete hcLegacyObj.heroClasses;
const hcBackfilled = LandMake.deserializeGameState(JSON.stringify(hcLegacyObj), { silent: true });

check(
  Boolean(hcInit) &&
    hcInit.activeClass.id === 'mana_wanderer' &&
    hcEarlyUnlock.ok === false &&
    hcDawn.ok &&
    hcPaladin.ok &&
    hcSov.ok &&
    hcDusk.ok &&
    hcWarlord.ok &&
    hcStarsBefore - hcStarsAfter === 3 && // 1 star (Dusk) + 2 stars (Warlord)
    hcXp1.newlyMastered === true &&
    hcXp2.newlyMastered === true &&
    hcXp2.newlyClaimedMilestones.some((m) => m.id === 'class_initiate') &&
    hcCh0.ok &&
    hcCh1.ok &&
    hcStatsSov.classBonusAtk === 25 && // 10 (Sov) + 6 (Titan Breaker) + 6 (Crown) + 3 (Dual Disciple)
    hcStatsSov.classBossDmgPct >= 25 &&
    hcSvg.includes('<svg') &&
    hcSvg.includes('data-class-node="mana_sovereign"') &&
    hcSvg.includes('data-class-node="astral_nemesis"') &&
    hcBuildSave.ok &&
    hcBuildLoad.ok &&
    hcRestoredOk &&
    Boolean(hcHudSnap) &&
    hcHudSnap.label.includes('MANA SOVEREIGN') &&
    hcHudSnap.label.includes('2 CHAINS') &&
    hcFight.player.maxHp >= hcState.hero.maxHp + hcStatsSov.classBonusHp &&
    hcParryHealed &&
    hcDeser.ok &&
    hcDeser.state.heroClasses.activeClassId === 'mana_sovereign' &&
    hcDeser.state.heroClasses.mastered.length === 2 &&
    hcBackfilled.ok &&
    hcBackfilled.state.heroClasses.activeClassId === 'mana_wanderer',
  'hero_classes_light_dark_tree_promotions_chains_loadouts_combat_procs_and_save_v7'
);

// Feature test: Elemental Spellweaving & 8-Spirit Combat Grimoire (8 Spells, Rank I->III via Essences/Coins, Hero Class Synergies, Spellweave Resonance + Thermal Shatter, Build Loadouts, SVG Wheel, 2.5D Combat & Save v7)
const sgState = LandMake.createInitialGameState();
const sgInit = LandMake.summarizeSpellGrimoire(sgState);
// Default starter spell Wisp Solar Lance Rank I is unlocked & bound in Slot A, zero passive bloat at Lv.1
const sgInitOk =
  sgInit.bonuses.unlockedCount === 1 &&
  sgInit.equippedSlots[0] === 'wisp_solar_lance' &&
  sgInit.equippedSlots[1] === null &&
  sgInit.bonuses.atkBonus === 0;

// Unlock Sala Crimson Meteor (Essence+Gold) & Undine Tidal Surge (Spirit Coins), then upgrade Solar Lance to Rank II
sgState.gold = 2000;
sgState.spiritCoins = 12;
sgState.spiritEssences = { wisp: 6, shade: 6, dryad: 6, aura: 6, sala: 6, gnome: 6, jinn: 6, undine: 6 };
const sgSala = LandMake.upgradeOrUnlockSpell(sgState, 'sala_crimson_meteor', 'essence');
const sgUndine = LandMake.upgradeOrUnlockSpell(sgState, 'undine_tidal_surge', 'coins');
const sgWispR2 = LandMake.upgradeOrUnlockSpell(sgState, 'wisp_solar_lance', 'essence');
const sgBind0 = LandMake.bindSpellSlot(sgState, 0, 'sala_crimson_meteor');
const sgBind1 = LandMake.bindSpellSlot(sgState, 1, 'undine_tidal_surge');

// Archmage Milestone 1 (3+ Spells Unlocked -> +3 Music Power, +5% ST Charge)
const sgBonuses3 = SpellGrimoire.getSpellGrimoireBonuses(sgState);
const sgMilestone1Ok = sgBonuses3.unlockedCount === 3 && sgBonuses3.instBonus === 3 && sgBonuses3.stMultBonus === 0.05;

// Hero Class Synergies: Lumina Sage (-25% ST & +20% Power) vs Astral Nemesis (1.40x Spellweave Combo!)
const sgBaseSala = SpellGrimoire.getSpellStatsAtRank(SpellGrimoire.SPELL_BY_ID.sala_crimson_meteor, 1, null);
const sgSageSala = SpellGrimoire.getSpellStatsAtRank(SpellGrimoire.SPELL_BY_ID.sala_crimson_meteor, 1, 'lumina_sage');
const sgAstralSala = SpellGrimoire.getSpellStatsAtRank(SpellGrimoire.SPELL_BY_ID.sala_crimson_meteor, 1, 'astral_nemesis');
const sgClassSynergyOk =
  sgSageSala.stCost < sgBaseSala.stCost &&
  sgSageSala.powerMult > sgBaseSala.powerMult &&
  sgAstralSala.spellweaveMult === 1.4 &&
  sgBaseSala.spellweaveMult === 1.25;

// Build Loadouts capture & restore active spellSlots
const sgBuildSave = LandMake.saveMasterBuildProfile(sgState, 'slot_2', { name: 'Thermal Cataclysm Mage' });
LandMake.bindSpellSlot(sgState, 0, 'wisp_solar_lance');
LandMake.bindSpellSlot(sgState, 1, null);
const sgBuildLoad = LandMake.applyMasterBuildProfile(sgState, 'slot_2');
const sgLoadoutOk =
  sgBuildSave.ok &&
  sgBuildLoad.ok &&
  sgState.spellGrimoire.equippedSlots[0] === 'sala_crimson_meteor' &&
  sgState.spellGrimoire.equippedSlots[1] === 'undine_tidal_surge';

// Live 2.5D Combat: Cast Slot A (Crimson Meteor -> primes Fire) then Slot B (Tidal Surge -> Spellweave Thermal Cataclysm + Thermal Shatter!)
const sgFight = new Combat25D({
  encounterId: 'whispering_woods_1',
  tileModifiers: { enemyHpMult: 1.0, enemyAtkMult: 1.0, lootBonusPct: 0, dominantElement: 'fire' },
  heroStats: LandMake.getEffectiveHeroStats(sgState),
  hero: sgState.hero,
  corral: sgState.corral,
  golem: sgState.golem,
  spellGrimoire: sgState.spellGrimoire,
});
sgFight.player.st = 100;
const sgTarget = sgFight.enemies[0];
sgTarget.x = sgFight.player.x + 95;
sgTarget.z = sgFight.player.z;
sgTarget.hp = 500;
sgTarget.maxHp = 500;
const sgCast0 = sgFight.castSpellSlot(0);
const sgCast1 = sgFight.castSpellSlot(1);
const sgHudSnap = sgFight.getSpellGrimoireHudSnapshot();
const sgSvg = SpellGrimoire.buildSpellwheelSvg(sgState, 'sala_crimson_meteor');

// Save Schema v7 round-trip & legacy backfill
const sgSer = LandMake.serializeGameState(sgState);
const sgDeser = LandMake.deserializeGameState(sgSer, { silent: true });
const sgLegacyObj = JSON.parse(sgSer);
delete sgLegacyObj.spellGrimoire;
const sgBackfilled = LandMake.deserializeGameState(JSON.stringify(sgLegacyObj), { silent: true });

check(
  sgInitOk &&
    sgSala.ok &&
    sgUndine.ok &&
    sgWispR2.ok &&
    sgWispR2.rank === 2 &&
    sgBind0.ok &&
    sgBind1.ok &&
    sgMilestone1Ok &&
    sgClassSynergyOk &&
    sgLoadoutOk &&
    sgCast0.ok &&
    sgCast1.ok &&
    sgCast1.isSpellweave === true &&
    sgCast1.weavePair &&
    sgCast1.weavePair.name === 'Thermal Cataclysm' &&
    sgFight.stats.spellsCast === 2 &&
    sgFight.stats.spellweavesTriggered === 1 &&
    sgState.spellGrimoire.totalCasts === 2 &&
    sgState.spellGrimoire.totalSpellweaves === 1 &&
    sgFight.spellVfx.length >= 2 &&
    Boolean(sgHudSnap) &&
    sgHudSnap.slots.length === 2 &&
    sgHudSnap.slots[0].cd > 0 &&
    sgHudSnap.slots[1].cd > 0 &&
    sgSvg.includes('<svg') &&
    sgSvg.includes('data-spell-node="sala_crimson_meteor"') &&
    sgSvg.includes('Thermal Cataclysm') &&
    sgDeser.ok &&
    sgDeser.state.spellGrimoire.ranks.wisp_solar_lance === 2 &&
    sgDeser.state.spellGrimoire.equippedSlots[1] === 'undine_tidal_surge' &&
    sgBackfilled.ok &&
    sgBackfilled.state.spellGrimoire.equippedSlots[0] === 'wisp_solar_lance',
  'spell_grimoire_8_spirits_ranks_class_synergies_spellweave_combat_vfx_loadouts_and_save_v7'
);

// Feature test: Boss Soul Echoes & Aspect Rings (20 Bosses, Retroactive Bestiary Sync, Dual-Path Rank I-III, 3-Slot Ring & 6 Resonances, Build Loadouts, 2.5D Procs/VFX/HUD, SVG Ring & Save v7)
const bsState = LandMake.createInitialGameState();
const bsInit = LandMake.summarizeBossSouls(bsState);
const bsInitStats = LandMake.getEffectiveHeroStats(bsState);
const bsCleanLv1 =
  bsInit.bonuses.unlockedCount === 0 &&
  bsInitStats.bossSoulBonusAtk === 0 &&
  bsInitStats.bossSoulBonusHp === 0;

// Record 5 distinct Boss defeats (retroactive Bestiary -> auto-attunes Rank I, II at 3 kills, III at 6 kills + Echo Seeker milestone!)
LandMake.recordBestiaryKills(bsState, {
  lord_brambelot: 3,        // Rank II automatically
  arch_dragon_aurelion: 6,  // Rank III automatically
  jumi_guardian: 1,         // Rank I
  flame_abbot_ignis: 1,     // Rank I
  abyssal_kraken_thalassa: 1, // Rank I
});
const bsAfterKills = LandMake.summarizeBossSouls(bsState);
const bsRetroOk =
  bsAfterKills.bonuses.unlockedCount === 5 &&
  bsAfterKills.bonuses.masteredCount === 1 &&
  bsState.bossSouls.ranks.lord_brambelot === 2 &&
  bsState.bossSouls.ranks.arch_dragon_aurelion === 3 &&
  bsAfterKills.milestones.some((m) => m.id === 'soul_seeker' && m.unlocked);

// Dual-Path Synthesis: Essence+Gold (jumi_guardian -> Rank II) AND Spirit Coins (flame_abbot_ignis -> Rank II)
bsState.gold = 2000;
bsState.spiritCoins = 10;
bsState.essences = { light: 6, fire: 6, water: 6, dark: 6, earth: 6, wind: 6 };
const bsSynthEss = LandMake.synthesizeBossSoulRank(bsState, 'jumi_guardian', 'essence');
const bsSynthCoins = LandMake.synthesizeBossSoulRank(bsState, 'flame_abbot_ignis', 'coins');

// Socket 3-Slot Aspect Ring: Major = jumi_guardian (light, knights), Minor I = lord_brambelot (dark, knights), Minor II = arch_dragon_aurelion (light, wyrms)
// Activates 2 Named Ring Resonances simultaneously: Jumi & Briar Covenant + Twilight Monarchs!
const bsEqM = LandMake.equipBossSoul(bsState, 'major', 'jumi_guardian');
const bsEq0 = LandMake.equipBossSoul(bsState, 'minor0', 'lord_brambelot');
const bsEq1 = LandMake.equipBossSoul(bsState, 'minor1', 'arch_dragon_aurelion');
const bsRingBonuses = BossSouls.getBossSoulBonuses(bsState);
const bsResIds = bsRingBonuses.activeResonances.map((r) => r.id);
const bsRingOk =
  bsEqM.ok &&
  bsEq0.ok &&
  bsEq1.ok &&
  bsResIds.includes('res_knights_oath') &&
  bsResIds.includes('res_twilight_monarchs') &&
  bsRingBonuses.atkBonus >= 30 &&
  bsRingBonuses.procPowerPct >= 15;

// Build Loadouts capture & restore bossSoulRing
const bsBuildSave = LandMake.saveMasterBuildProfile(bsState, 'slot_3', { name: 'Jumi Twilight Ring' });
LandMake.equipBossSoul(bsState, 'major', 'flame_abbot_ignis');
LandMake.equipBossSoul(bsState, 'minor1', null);
const bsBuildLoad = LandMake.applyMasterBuildProfile(bsState, 'slot_3');
const bsLoadoutOk =
  bsBuildSave.ok &&
  bsBuildLoad.ok &&
  bsState.bossSouls.majorId === 'jumi_guardian' &&
  bsState.bossSouls.minorIds[1] === 'arch_dragon_aurelion';

// Live 2.5D Combat: triggerBossAspect('parry') fires Jumi Prism Counter, damages nearby enemy, spawns bossSoulVfx, sets CD & updates HUD snapshot
const bsFight = new Combat25D({
  encounterId: 'whispering_woods_1',
  tileModifiers: { enemyHpMult: 1.0, enemyAtkMult: 1.0, lootBonusPct: 0, dominantElement: 'light' },
  heroStats: LandMake.getEffectiveHeroStats(bsState),
  hero: bsState.hero,
  corral: bsState.corral,
  golem: bsState.golem,
  bossSouls: bsState.bossSouls,
});
const bsTarget = bsFight.enemies[0];
bsTarget.x = bsFight.player.x + 80;
bsTarget.z = bsFight.player.z;
bsTarget.hp = 500;
bsTarget.maxHp = 500;
const bsProc1 = bsFight.triggerBossAspect('parry', bsTarget);
const bsProcBlockedCd = bsFight.triggerBossAspect('parry', bsTarget); // blocked by CD
const bsHudSnap = bsFight.getBossSoulHudSnapshot();
const bsSvg = BossSouls.buildAspectRingSvg(bsState);

// Save Schema v7 round-trip & legacy backfill (retroactively restores unlocked Boss Souls from Bestiary!)
const bsSer = LandMake.serializeGameState(bsState);
const bsDeser = LandMake.deserializeGameState(bsSer, { silent: true });
const bsLegacyObj = JSON.parse(bsSer);
delete bsLegacyObj.bossSouls;
const bsBackfilled = LandMake.deserializeGameState(JSON.stringify(bsLegacyObj), { silent: true });

check(
  bsCleanLv1 &&
    bsRetroOk &&
    bsSynthEss.ok &&
    bsSynthEss.rank === 2 &&
    bsSynthCoins.ok &&
    bsSynthCoins.rank === 2 &&
    bsRingOk &&
    bsLoadoutOk &&
    bsProc1.ok &&
    bsProc1.hits >= 1 &&
    bsProcBlockedCd.ok === false &&
    bsFight.stats.bossSoulProcs === 1 &&
    bsState.bossSouls.totalProcs === 1 &&
    bsFight.bossSoulVfx.length === 1 &&
    Boolean(bsHudSnap) &&
    bsHudSnap.id === 'jumi_guardian' &&
    bsHudSnap.triggerLabel === 'PARRY' &&
    bsHudSnap.cd > 0 &&
    bsSvg.includes('<svg') &&
    bsSvg.includes('MAJOR ASPECT') &&
    bsSvg.includes('2 RES') &&
    bsDeser.ok &&
    bsDeser.state.bossSouls.majorId === 'jumi_guardian' &&
    bsDeser.state.bossSouls.ranks.jumi_guardian === 2 &&
    bsBackfilled.ok &&
    bsBackfilled.state.bossSouls.ranks.arch_dragon_aurelion === 3 &&
    bsBackfilled.state.bossSouls.ranks.lord_brambelot === 2,
  'boss_souls_20_bosses_retroactive_sync_dual_synthesis_3slot_ring_resonances_combat_procs_and_save_v7'
);

// Feature test: Armor & Mantle Smithy (6 Sets / 18 Pieces, Dual-Path Forge & ★1->★3 Refine, 2pc/3pc Set Bonuses, Jumi Prism Shield + Ember Thorns in 2.5D Combat, Build Loadouts, SVG Paperdoll & Save v7)
const armState = LandMake.createInitialGameState();
const armInitStats = LandMake.getEffectiveHeroStats(armState);
const armCleanLv1 =
  armInitStats.armorSmithyBonusDef === 0 &&
  armInitStats.armorSmithyBonusHp === 0 &&
  armInitStats.armorSmithyBonusAtk === 0;

// Forge full 3-piece Astral Jumi Regalia (via Materials+Gold & Spirit Coins) + refine Crown to ★2, plus 3pc Cinderforged Plate
armState.gold = 6000;
armState.spiritCoins = 25;
armState.materials = { astral_gem: 10, cinder_shard: 10, moss_fiber: 10 };
const armJumiH = LandMake.forgeOrRefineArmorPiece(armState, 'astral_jumi_regalia:helm', 'material');
const armJumiH2 = LandMake.forgeOrRefineArmorPiece(armState, 'astral_jumi_regalia:helm', 'material'); // ★2
const armJumiM = LandMake.forgeOrRefineArmorPiece(armState, 'astral_jumi_regalia:mail', 'coins');
const armJumiC = LandMake.forgeOrRefineArmorPiece(armState, 'astral_jumi_regalia:mantle', 'material');
const armEqFull = LandMake.equipFullArmorSet(armState, 'astral_jumi_regalia');

// Also forge 3pc Cinderforged Plate -> hits 6 forged pieces -> Hearth Armorer Milestone unlocked!
LandMake.forgeOrRefineArmorPiece(armState, 'cinderforged_plate:helm', 'material');
LandMake.forgeOrRefineArmorPiece(armState, 'cinderforged_plate:mail', 'material');
LandMake.forgeOrRefineArmorPiece(armState, 'cinderforged_plate:mantle', 'coins');

const armStatsJumi = LandMake.getEffectiveHeroStats(armState);
const armJumiOk =
  armJumiH.ok &&
  armJumiH2.ok &&
  armJumiH2.stars === 2 &&
  armJumiM.ok &&
  armJumiC.ok &&
  armEqFull.ok &&
  armEqFull.equippedCount === 3 &&
  armStatsJumi.armorSmithyProfile.activeTraitId === 'jumi_prism_shield' &&
  armStatsJumi.armorSmithyProfile.prismShieldHp >= 45 &&
  armStatsJumi.armorSmithyBonusDef >= 60 &&
  LandMake.summarizeArmorSmithy(armState).milestones.some((m) => m.id === 'armorer_apprentice' && m.unlocked);

// Build Loadouts capture & restore armorSmithyEquipped
const armBuildSave = LandMake.saveMasterBuildProfile(armState, 'slot_4', { name: 'Astral Jumi Tank' });
LandMake.equipFullArmorSet(armState, 'cinderforged_plate');
const armSwitchedToCinder = armState.armorSmithy.equipped.mail === 'cinderforged_plate:mail';
const armBuildLoad = LandMake.applyMasterBuildProfile(armState, 'slot_4');
const armLoadoutOk =
  armBuildSave.ok &&
  armSwitchedToCinder &&
  armBuildLoad.ok &&
  armState.armorSmithy.equipped.mail === 'astral_jumi_regalia:mail';

// Live 2.5D Combat: Jumi Prism Shield absorbs incoming damage cleanly before Hero HP & updates HUD snapshot
const armFight = new Combat25D({
  encounterId: 'whispering_woods_1',
  tileModifiers: { enemyHpMult: 1.0, enemyAtkMult: 1.0, lootBonusPct: 0, dominantElement: 'light' },
  heroStats: LandMake.getEffectiveHeroStats(armState),
  hero: armState.hero,
  corral: armState.corral,
  golem: armState.golem,
});
const armShieldStart = armFight.armorPrismShield;
const armHpBefore = armFight.player.hp;
armFight._hitPlayer(25, armFight.enemies[0], 'fire');
const armShieldAbsorbed = armFight.armorPrismShield < armShieldStart && armFight.player.hp === armHpBefore;
const armHudSnap = armFight.getArmorSmithyHudSnapshot();
const armSvg = ArmorSmithy.buildArmorPaperdollSvg(armState);

// Save Schema v7 round-trip & legacy backfill
const armSer = LandMake.serializeGameState(armState);
const armDeser = LandMake.deserializeGameState(armSer, { silent: true });
const armLegacyObj = JSON.parse(armSer);
delete armLegacyObj.armorSmithy;
const armBackfilled = LandMake.deserializeGameState(JSON.stringify(armLegacyObj), { silent: true });

check(
  armCleanLv1 &&
    armJumiOk &&
    armLoadoutOk &&
    armShieldStart >= 45 &&
    armShieldAbsorbed &&
    armFight.stats.armorProcs >= 1 &&
    armFight.armorVfx.length >= 1 &&
    Boolean(armHudSnap) &&
    armHudSnap.isThreePiece === true &&
    armHudSnap.prismShieldMax >= 45 &&
    armSvg.includes('<svg') &&
    armSvg.includes('JUMI PRISM SHIELD') &&
    armDeser.ok &&
    armDeser.state.armorSmithy.forged['astral_jumi_regalia:helm'] === 2 &&
    armDeser.state.armorSmithy.equipped.mail === 'astral_jumi_regalia:mail' &&
    armBackfilled.ok &&
    armBackfilled.state.armorSmithy.equipped.helm === null,
  'armor_smithy_6_sets_18_pieces_star_refinement_prism_shield_combat_loadouts_paperdoll_and_save_v7'
);

// Feature test: 2v2 Grand Boss Tag-Team Crucible (8 Duo Matches, Progressive Unlocks, Live 2-Boss Spawn, Duo Synergy Hazard, Survivor Vengeance Enrage, Gold/Silver Medals, Milestones, SVG Ladder & Save v7)
const bcState = LandMake.createInitialGameState();
const bcInit = LandMake.summarizeBossCrucible(bcState);
const bcInitStats = LandMake.getEffectiveHeroStats(bcState);
const bcCleanLv1 =
  bcInit.bonuses.clearedCount === 0 &&
  bcInitStats.crucibleBonusAtk === 0 &&
  bcInitStats.crucibleBonusHp === 0 &&
  BossCrucible.isMatchUnlocked(bcState, 'crucible_thorn_prism') === true &&
  BossCrucible.isMatchUnlocked(bcState, 'crucible_caldera_maelstrom') === true &&
  BossCrucible.isMatchUnlocked(bcState, 'crucible_mirror_underworld') === false;

// Build & launch Tier 1 Duo Boss battle in 2.5D Combat
const bcBuilt = LandMake.buildCrucibleEncounter(bcState, 'crucible_thorn_prism');
const bcFight = new Combat25D({
  customEncounter: bcBuilt.encounter,
  tileModifiers: { enemyHpMult: 1.0, enemyAtkMult: 1.0, lootBonusPct: 45, dominantElement: 'dark' },
  heroStats: LandMake.getEffectiveHeroStats(bcState),
  hero: bcState.hero,
  corral: bcState.corral,
  golem: bcState.golem,
});
const bcLivingStart = bcFight.enemies.filter((e) => e.isBoss && e.hp > 0);
// Trigger Duo Synergy Attack -> spawns twin telegraphed meteors
const bcSynFired = bcFight._triggerCrucibleDuoSynergy(bcLivingStart);
const bcMeteorsSpawned = bcFight.meteorStrikes.length >= 2 && bcFight.crucibleSynergyCount === 1;
// Defeat 1st Boss -> triggers Vengeance Enrage on surviving partner!
const bcFirstBoss = bcLivingStart[0];
const bcSecondBoss = bcLivingStart[1];
const bcSpeedBeforeVeng = bcSecondBoss.speed;
bcFirstBoss.hp = 0;
bcFight._onEnemyDefeated(bcFirstBoss);
const bcVengeanceOk =
  bcFight.crucibleVengeanceTriggered === true &&
  bcSecondBoss.vengeanceEnraged === true &&
  bcSecondBoss.speed > bcSpeedBeforeVeng;
const bcHudSnap = bcFight.getCrucibleHudSnapshot();

// Record Tier 1 Gold Clear + Tier 2 Silver Clear -> unlocks Tier 3 & Crucible Contender Milestone (+6 ATK, +25 HP)!
const bcRes1 = LandMake.completeBossCrucible(bcState, 'crucible_thorn_prism', 42.5, { lord_brambelot: 1, jumi_guardian: 1 });
const bcRes2 = LandMake.completeBossCrucible(bcState, 'crucible_caldera_maelstrom', 78.0, { flame_abbot_ignis: 1, abyssal_kraken_thalassa: 1 });
const bcTier3Unlocked = BossCrucible.isMatchUnlocked(bcState, 'crucible_mirror_underworld');
const bcPostStats = LandMake.getEffectiveHeroStats(bcState);
const bcSvg = BossCrucible.buildCrucibleLadderSvg(bcState);

// Save Schema v7 round-trip & legacy backfill
const bcSer = LandMake.serializeGameState(bcState);
const bcDeser = LandMake.deserializeGameState(bcSer, { silent: true });
const bcLegacyObj = JSON.parse(bcSer);
delete bcLegacyObj.bossCrucible;
const bcBackfilled = LandMake.deserializeGameState(JSON.stringify(bcLegacyObj), { silent: true });

check(
  bcCleanLv1 &&
    bcBuilt.ok &&
    bcLivingStart.length === 2 &&
    bcSynFired &&
    bcMeteorsSpawned &&
    bcVengeanceOk &&
    Boolean(bcHudSnap) &&
    bcHudSnap.bosses.length === 2 &&
    bcHudSnap.vengeanceActive === true &&
    bcRes1.ok &&
    bcRes1.medal === 'gold' &&
    bcRes1.firstClear === true &&
    bcRes2.ok &&
    bcRes2.medal === 'silver' &&
    bcTier3Unlocked === true &&
    bcPostStats.crucibleBonusAtk === 6 &&
    bcPostStats.crucibleBonusHp === 25 &&
    bcState.bestiary.lord_brambelot >= 1 &&
    bcSvg.includes('<svg') &&
    bcSvg.includes('data-crucible-node="crucible_infinite_pantheon"') &&
    bcDeser.ok &&
    bcDeser.state.bossCrucible.records.crucible_thorn_prism.medal === 'gold' &&
    bcBackfilled.ok &&
    bcBackfilled.state.bossCrucible.totalClears === 0,
  'boss_crucible_8_duos_synergy_vengeance_twin_hud_medals_milestones_ladder_and_save_v7'
);

// Feature test: Story Guest Bond Parlor & EX Dual-Unite Arts (8 Vignettes, 2-Choice Keepsakes, Fellowship Milestones, Live 2.5D EX Dual-Unite + 10s Party Encore + Watercolor VFX, Hearth SVG & Save v7)
const parlorState = LandMake.createInitialGameState();
const parlorInitStats = LandMake.getEffectiveHeroStats(parlorState);
const parlorCleanLv1 =
  parlorInitStats.bondParlorBonusAtk === 0 &&
  parlorInitStats.bondParlorBonusHp === 0 &&
  BondParlor.canPlayHeartToHeart(parlorState, 'sir_kettleton').ok === false; // locked until recruited

// Recruit Sir Kettleton & Peddler Pip, then complete both Heart-to-Hearts -> unlocks Fellowship Milestone 1 (+4 ATK, +15% Ally ATK) & awakens EX Dual-Unite Arts!
parlorState.storyGuests = { unlocked: ['sir_kettleton', 'peddler_pip'], activeGuestId: 'sir_kettleton', bondXp: { sir_kettleton: 0, peddler_pip: 0 } };
const parlorH2H1 = LandMake.completeGuestHeartToHeart(parlorState, 'sir_kettleton', 'warmth');
const parlorH2H2 = LandMake.completeGuestHeartToHeart(parlorState, 'peddler_pip', 'fortune');
const parlorPostStats = LandMake.getEffectiveHeroStats(parlorState);
const parlorMilestone1Ok =
  parlorH2H1.ok &&
  parlorH2H1.firstTime === true &&
  parlorH2H1.keepsake === 'Keepsake of the Warm Hearth' &&
  parlorState.storyGuests.bondXp.sir_kettleton === 45 &&
  parlorH2H2.ok &&
  parlorPostStats.bondParlorBonusAtk === 4 &&
  parlorPostStats.bondParlorProfile.awakenedGuestIds.includes('sir_kettleton');

// Live 2.5D Combat: Trigger Guest Unite [R] with awakened Sir Kettleton -> EX Dual-Unite fires, activates 10s Party Encore (+15% ATK) & spawns bespoke watercolor VFX!
const parlorFight = new Combat25D({
  encounterId: 'whispering_woods_1',
  tileModifiers: { enemyHpMult: 1.0, enemyAtkMult: 1.0, lootBonusPct: 0, dominantElement: 'water' },
  heroStats: parlorPostStats,
  hero: parlorState.hero,
  corral: parlorState.corral,
  golem: parlorState.golem,
  storyGuest: LandMake.getStoryGuestProfile(parlorState),
  bondParlor: parlorState.bondParlor,
});
parlorFight.player.st = 100;
parlorFight.synchroActive = true;
parlorFight.synchroTarget = 'guest';
parlorFight.storyGuest.x = parlorFight.player.x + 24;
parlorFight.storyGuest.z = parlorFight.player.z;
const parlorUniteFired = parlorFight.triggerUniteArt();
const parlorEncoreHud = parlorFight.getGuestEncoreHudSnapshot();
const parlorSvg = BondParlor.buildParlorHearthSvg(parlorState, { StoryGuests: sandbox.LOM.StoryGuests });

// Save Schema v7 round-trip & legacy backfill
const parlorSer = LandMake.serializeGameState(parlorState);
const parlorDeser = LandMake.deserializeGameState(parlorSer, { silent: true });
const parlorLegacyObj = JSON.parse(parlorSer);
delete parlorLegacyObj.bondParlor;
const parlorBackfilled = LandMake.deserializeGameState(JSON.stringify(parlorLegacyObj), { silent: true });

check(
  parlorCleanLv1 &&
    parlorMilestone1Ok &&
    parlorUniteFired === true &&
    parlorFight.stats.exUnitesUsed === 1 &&
    parlorState.bondParlor.totalExUnites === 1 &&
    parlorFight.guestUniteVfx.length === 1 &&
    parlorFight.guestUniteVfx[0].kind === 'teacup_dome' &&
    Boolean(parlorFight.guestEncoreBuff) &&
    parlorFight.guestEncoreBuff.atkMult === 1.15 &&
    Boolean(parlorEncoreHud) &&
    parlorEncoreHud.isExAwakened === true &&
    parlorEncoreHud.encoreActive === true &&
    parlorSvg.includes('<svg') &&
    parlorSvg.includes('BOND PARLOR') &&
    parlorSvg.includes('data-parlor-guest="sir_kettleton"') &&
    parlorDeser.ok &&
    parlorDeser.state.bondParlor.completed.sir_kettleton.choiceId === 'warmth' &&
    parlorBackfilled.ok &&
    Object.keys(parlorBackfilled.state.bondParlor.completed).length === 0,
  'bond_parlor_8_heart_to_hearts_keepsakes_ex_dual_unite_encore_vfx_hearth_svg_and_save_v7'
);

// Feature test: Trent's 3x3 Botanical Mana Greenhouse (4 Base Seeds, Adjacent Cross-Pollination, Spirit Dew Mutations, Rest/Water Growth, Active 4-Battle Dew Blessing + 2.5D HUD, 3x3 SVG & Save v7)
const mghState = LandMake.createInitialGameState();
const mghInitStats = LandMake.getEffectiveHeroStats(mghState);
const mghCleanLv1 =
  mghInitStats.greenhouseBonusAtk === 0 &&
  mghInitStats.greenhouseBonusHp === 0 &&
  mghState.manaGreenhouse.plots.length === 9;

// Plant adjacent Sunseed (plot 0) + Ember Root (plot 1) -> Solaris Firefruit cross-pollination!
// Plant Starlight Spore (plot 4) and water with Wisp Dew -> World-Tree Golden Seed Spirit mutation!
mghState.gold = 2000;
const mghP0 = LandMake.plantGreenhousePlot(mghState, 0, 'sunseed');
const mghP1 = LandMake.plantGreenhousePlot(mghState, 1, 'ember_root');
const mghP4 = LandMake.plantGreenhousePlot(mghState, 4, 'starlight_spore');
// Water plot 4 with Wisp Dew (+50% -> 75%), then Rest at Home (+50% to all -> 100% ripe on plot 4, 75% on 0 & 1), then Water All (+50% -> all 100% ripe!)
const mghW4 = LandMake.waterGreenhousePlot(mghState, 4, 'wisp');
LandMake.restAtHome(mghState);
LandMake.waterAllGreenhousePlots(mghState, null);
const mghHarvAll = LandMake.harvestAllGreenhouseRipe(mghState);

// Distill World-Tree Ambrosia Dew (4 battles -> +12 ATK, +40 Max HP, +12% Boss DMG, +20 HP Room Heal!)
const mghDew = LandMake.distillBotanicalDew(mghState, 'hyb_worldtree_seed');
const mghDewStats = LandMake.getEffectiveHeroStats(mghState);

// Live 2.5D Combat: Dew HUD snapshot & HP boost active
const mghFight = new Combat25D({
  encounterId: 'whispering_woods_1',
  tileModifiers: { enemyHpMult: 1.0, enemyAtkMult: 1.0, lootBonusPct: 0, dominantElement: 'light' },
  heroStats: mghDewStats,
  hero: mghState.hero,
  corral: mghState.corral,
  golem: mghState.golem,
});
const mghHudSnap = mghFight.getGreenhouseDewHudSnapshot();
const mghSvg = ManaGreenhouse.buildGreenhouseSvg(mghState, 0);

// Consume 1 Dew battle charge -> 3 left
LandMake.consumeGreenhouseDewBattle(mghState);

// Save Schema v7 round-trip & legacy backfill
const mghSer = LandMake.serializeGameState(mghState);
const mghDeser = LandMake.deserializeGameState(mghSer, { silent: true });
const mghLegacyObj = JSON.parse(mghSer);
delete mghLegacyObj.manaGreenhouse;
const mghBackfilled = LandMake.deserializeGameState(JSON.stringify(mghLegacyObj), { silent: true });

check(
  mghCleanLv1 &&
    mghP0.ok &&
    mghP1.ok &&
    mghP4.ok &&
    mghW4.ok &&
    mghHarvAll.ok &&
    mghHarvAll.count === 3 &&
    mghState.manaGreenhouse.discovered.hyb_solar_pepper >= 1 &&
    mghState.manaGreenhouse.discovered.hyb_worldtree_seed >= 1 &&
    mghDew.ok &&
    mghDewStats.greenhouseBonusAtk === 12 &&
    mghDewStats.greenhouseBonusHp === 40 &&
    mghDewStats.greenhouseBossDmgPct === 12 &&
    Boolean(mghHudSnap) &&
    mghHudSnap.id === 'hyb_worldtree_seed' &&
    mghHudSnap.battlesLeft === 4 &&
    mghState.manaGreenhouse.activeDew.battlesLeft === 3 &&
    mghSvg.includes('<svg') &&
    mghSvg.includes('data-gh-plot="8"') &&
    mghDeser.ok &&
    mghDeser.state.manaGreenhouse.activeDew.hybridId === 'hyb_worldtree_seed' &&
    mghBackfilled.ok &&
    mghBackfilled.state.manaGreenhouse.plots.length === 9,
  'mana_greenhouse_3x3_crossbreed_spirit_mutations_rest_growth_combat_dew_svg_and_save_v7'
);

// Feature test: Ancient Mana Shrines & 6x6 Overworld Ley-Line Puzzles (8 Shrines, Retroactive 6x6 Mana Detection, 2-Choice Oath Riddles, Treasure Vaults, Active Combat Seal + HUD, Build Loadouts, 3 Milestones, SVG Radar & Save v7)
const shState = LandMake.createInitialGameState();
const shInitStats = LandMake.getEffectiveHeroStats(shState);
const shCleanLv1 =
  shInitStats.shrineBonusAtk === 0 &&
  shInitStats.shrineBonusHp === 0 &&
  AncientShrines.evaluateShrineCondition(shState, 'shrine_dawn').met === false;

// Align 6x6 World Map ley-lines: set tile (2,2) mana so Light/Fire/Convergence conditions are met!
shState.grid[2][2].mana = { earth: 2, fire: 5, water: 2, wind: 2, light: 5, dark: 1 };
const shGoldBefore = shState.gold || 0;
const shCoinsBefore = shState.spiritCoins || 0;
const shAw1 = LandMake.awakenAncientShrine(shState, 'shrine_dawn', 'courage');
const shAw2 = LandMake.awakenAncientShrine(shState, 'shrine_embers', 'anvil');
const shAw3 = LandMake.awakenAncientShrine(shState, 'shrine_convergence', 'balance'); // 3rd Shrine -> Ley-Line Cartographer Milestone!
const shEquipConv = LandMake.equipAncientShrineSeal(shState, 'shrine_convergence');
const shPostStats = LandMake.getEffectiveHeroStats(shState);

// Build Loadouts capture & restore activeShrineSealId
const shBuildSave = LandMake.saveMasterBuildProfile(shState, 'slot_1', { name: 'Shrine Nexus' });
LandMake.equipAncientShrineSeal(shState, 'shrine_dawn');
const shBuildLoad = LandMake.applyMasterBuildProfile(shState, 'slot_1');
const shLoadoutOk =
  shBuildSave.ok &&
  shBuildLoad.ok &&
  shState.ancientShrines.activeSealId === 'shrine_convergence';

// Live 2.5D Combat: Shrine Seal HUD snapshot & Boss Stagger / ATK bonuses active
const shFight = new Combat25D({
  encounterId: 'whispering_woods_1',
  tileModifiers: { enemyHpMult: 1.0, enemyAtkMult: 1.0, lootBonusPct: 0, dominantElement: 'light' },
  heroStats: shPostStats,
  hero: shState.hero,
  corral: shState.corral,
  golem: shState.golem,
});
const shHudSnap = shFight.getShrineSealHudSnapshot();
const shSvg = AncientShrines.buildShrineRadarSvg(shState, 'shrine_convergence');

// Save Schema v7 round-trip & legacy backfill
const shSer = LandMake.serializeGameState(shState);
const shDeser = LandMake.deserializeGameState(shSer, { silent: true });
const shLegacyObj = JSON.parse(shSer);
delete shLegacyObj.ancientShrines;
const shBackfilled = LandMake.deserializeGameState(JSON.stringify(shLegacyObj), { silent: true });

check(
  shCleanLv1 &&
    shAw1.ok &&
    shAw1.firstTime === true &&
    shAw2.ok &&
    shAw3.ok &&
    shEquipConv.ok &&
    (shState.gold - shGoldBefore) >= 470 &&
    (shState.spiritCoins - shCoinsBefore) >= 7 &&
    shPostStats.shrineBonusAtk >= 26 && // 3+4+5 (passives) + 9 (Convergence seal) + 5 (Cartographer milestone)
    shPostStats.shrineProfile.staggerBonusPct === 15 &&
    LandMake.summarizeAncientShrines(shState).milestones.some((m) => m.id === 'shrine_initiate' && m.unlocked) &&
    shLoadoutOk &&
    Boolean(shHudSnap) &&
    shHudSnap.id === 'shrine_convergence' &&
    shHudSnap.awakenedCount === 3 &&
    shSvg.includes('<svg') &&
    shSvg.includes('data-shrine-pin="shrine_mana_tree"') &&
    shDeser.ok &&
    shDeser.state.ancientShrines.activeSealId === 'shrine_convergence' &&
    shBackfilled.ok &&
    shBackfilled.state.ancientShrines.activeSealId === null,
  'ancient_shrines_8_leyline_puzzles_oath_riddles_vaults_combat_seals_loadouts_radar_and_save_v7'
);

// Feature test: Cards of Mana Tactical 3x3 Card Duel Tavern (20 Cards, Retroactive Boss Card Unlock, Deck Builder, Booster Pack, Full 3x3 Duel + Elemental Tile Flip, Champion Milestones & Save v7)
const mcState = LandMake.createInitialGameState();
const mcInitStats = LandMake.getEffectiveHeroStats(mcState);
const mcCleanLv1 =
  mcInitStats.manaCardsBonusAtk === 0 &&
  mcState.manaCards.owned.length === 6 &&
  mcState.manaCards.deck.length === 5;

// Retroactive Mythic Boss Card unlocks from Bestiary + Booster Pack purchase + Deck Builder slot swap
mcState.gold = 2000;
mcState.bestiary = { infinite_mana_emperor: 1, arch_dragon_aurelion: 1, seraphina_mana_avatar: 1, lord_brambelot: 1, jumi_guardian: 1, flame_abbot_ignis: 1 };
ManaCards.syncCardsFromProgress(mcState);
const mcPack = LandMake.buyManaCardBooster(mcState);
const mcSetDeck0 = LandMake.setManaCardDeckSlot(mcState, 0, 'card_emperor');
const mcSetDeck1 = LandMake.setManaCardDeckSlot(mcState, 1, 'card_aurelion');
const mcSetDeck2 = LandMake.setManaCardDeckSlot(mcState, 2, 'card_seraphina');
const mcSetDeck3 = LandMake.setManaCardDeckSlot(mcState, 3, 'card_brambelot');
const mcSetDeck4 = LandMake.setManaCardDeckSlot(mcState, 4, 'card_jumi');

// Play a complete 3x3 Duel against Sir Kettleton (using our 5-Mythic deck -> guaranteed victory!)
const mcMatch = ManaCards.createDuelMatch(mcState, 'rival_kettleton', ['light', null, 'light', null, 'light', null, 'light', null, 'light']);
let mcTurns = 0;
while (mcMatch.status === 'playing' && mcTurns < 10) {
  const emptyCell = mcMatch.board.find((c) => !c.cardId);
  const nextCard = mcMatch.playerHand[0];
  if (!emptyCell || !nextCard) break;
  ManaCards.playPlayerMoveAndAiReply(mcMatch, emptyCell.idx, nextCard);
  mcTurns++;
}
const mcRecorded = LandMake.recordManaCardDuel(mcState, mcMatch);
const mcPostStats = LandMake.getEffectiveHeroStats(mcState); // 13+ owned cards & >=1 win -> Mana Deck Collector Milestone (+6 ATK, +5% Crit)!

// Save Schema v7 round-trip & legacy backfill
const mcSer = LandMake.serializeGameState(mcState);
const mcDeser = LandMake.deserializeGameState(mcSer, { silent: true });
const mcLegacyObj = JSON.parse(mcSer);
delete mcLegacyObj.manaCards;
const mcBackfilled = LandMake.deserializeGameState(JSON.stringify(mcLegacyObj), { silent: true });

check(
  mcCleanLv1 &&
    mcPack.ok &&
    mcSetDeck0.ok &&
    mcSetDeck1.ok &&
    mcSetDeck2.ok &&
    mcState.manaCards.owned.length >= 13 &&
    mcState.manaCards.deck[0] === 'card_emperor' &&
    mcMatch.status === 'win' &&
    mcMatch.movesPlayed === 9 &&
    mcRecorded.ok &&
    mcRecorded.goldEarned >= 65 &&
    mcState.manaCards.totalWins === 1 &&
    mcPostStats.manaCardsBonusAtk === 6 &&
    mcDeser.ok &&
    mcDeser.state.manaCards.deck[0] === 'card_emperor' &&
    mcBackfilled.ok &&
    mcBackfilled.state.manaCards.owned.includes('card_emperor'), // retroactively restored from Bestiary!
  'mana_cards_20_cards_3x3_tactical_duel_ai_deck_builder_booster_milestones_and_save_v7'
);

// Feature test: Ulkan Mines Crystal Quarry & 5x5 Subterranean Excavation (4 Depths, 16 Finds, Pickaxe/Sonar/Seismic, Motherlode & Cave-In, 4 Dwarven Aspect Gems, 3 Milestones & Save v7)
const umState = LandMake.createInitialGameState();
const umInitStats = LandMake.getEffectiveHeroStats(umState);
const umCleanLv1 =
  umInitStats.ulkanMinesBonusAtk === 0 &&
  umInitStats.ulkanMinesBonusHp === 0 &&
  umInitStats.ulkanMinesBossDmgPct === 0 &&
  umState.ulkanMines.totalDigs === 0 &&
  umState.ulkanMines.oreDust === 0;

// Locked depth guard (Mythril requires 3 digs)
const umLockedCheck = LandMake.startUlkanDig(umState, 'depth_mythril', 101);

// Free Copper Gallery dig: Sonar ping + precision Pickaxe clear -> Motherlode (+40% Gold & +1 Spirit Coin)
const umDigRes = LandMake.startUlkanDig(umState, 'depth_copper', 4242);
const umExp = umDigRes.expedition;
const umSonarTile = umExp.board.find((t) => t.findId);
const umSonarRes = UlkanMines.applyMiningTool(umExp, 'sonar', umSonarTile.idx);
// Dig all 5 hidden crystal tiles cleanly to trigger Motherlode Clear!
umExp.board.filter((t) => t.findId).forEach((t) => {
  while (t.layersLeft > 0 && umExp.status === 'active') {
    UlkanMines.applyMiningTool(umExp, 'pickaxe', t.idx);
  }
});
const umGoldBefore = umState.gold;
const umCoinsBefore = umState.spiritCoins || 0;
const umSettled = LandMake.settleUlkanDig(umState, umExp);
const umGoldDelta1 = umState.gold - umGoldBefore;
const umCoinsDelta1 = (umState.spiritCoins || 0) - umCoinsBefore;

// Also test Seismic Blast + Cave-In 50% retention on a second dig
const umDig2 = LandMake.startUlkanDig(umState, 'depth_copper', 7777).expedition;
const umFirstFind2 = umDig2.board.find((t) => t.findId);
while (umFirstFind2.layersLeft > 0 && umDig2.status === 'active') {
  UlkanMines.applyMiningTool(umDig2, 'pickaxe', umFirstFind2.idx);
}
while (umDig2.status === 'active') {
  UlkanMines.applyMiningTool(umDig2, 'seismic', 12);
}
const umSettled2 = LandMake.settleUlkanDig(umState, umDig2);

// Craft & Socket Watts' Pyrite Ember Aspect Gem (+6 ATK, +12% Boss DMG, +10% Stagger)
umState.gold = 500;
umState.ulkanMines.oreDust = Math.max(umState.ulkanMines.oreDust, 12);
// Ensure at least 4 unique finds discovered for Milestone 1 check
['find_copper_nugget', 'find_pyrite_spark', 'find_gnome_basalt', 'find_rabite_amber'].forEach((fid) => {
  if (!umState.ulkanMines.discovered.includes(fid)) umState.ulkanMines.discovered.push(fid);
});
const umCraft = LandMake.craftUlkanAspectGem(umState, 'gem_pyrite_ember');
const umPostStats = LandMake.getEffectiveHeroStats(umState);
// Milestone 1 (+5 ATK, +4% Crit) + Pyrite Ember (+6 ATK, +12% Boss DMG, +10% Stagger) -> +11 ATK, +12% Boss DMG, +10% Stagger

// Save Schema v7 round-trip & legacy backfill
const umSer = LandMake.serializeGameState(umState);
const umDeser = LandMake.deserializeGameState(umSer, { silent: true });
const umLegacyObj = JSON.parse(umSer);
delete umLegacyObj.ulkanMines;
const umBackfilled = LandMake.deserializeGameState(JSON.stringify(umLegacyObj), { silent: true });

check(
  umCleanLv1 &&
    !umLockedCheck.ok &&
    umDigRes.ok &&
    umSonarRes.ok &&
    umSonarRes.sonarCrystals >= 1 &&
    umExp.status === 'motherlode' &&
    umSettled.ok &&
    umSettled.goldEarned > umExp.haulGold && // +40% Motherlode Gold bonus!
    umGoldDelta1 === umSettled.goldEarned &&
    umCoinsDelta1 >= 1 &&
    umDig2.status === 'cave_in' &&
    umSettled2.ok &&
    umState.ulkanMines.caveIns === 1 &&
    umCraft.ok &&
    umState.ulkanMines.equippedGemId === 'gem_pyrite_ember' &&
    umPostStats.ulkanMinesBonusAtk === 11 &&
    umPostStats.ulkanMinesBossDmgPct === 12 &&
    umPostStats.ulkanMinesProfile.staggerBonusPct === 10 &&
    umDeser.ok &&
    umDeser.state.ulkanMines.equippedGemId === 'gem_pyrite_ember' &&
    umBackfilled.ok &&
    umBackfilled.state.ulkanMines.totalDigs === 0,
  'ulkan_mines_4_depths_16_finds_3_tools_motherlode_cavein_aspect_gems_milestones_and_save_v7'
);

// Feature test: Geo Academy of Magic & Mana Conduit Circuitry (4 Tiers, 8 Spirit Theses, Procedural Practice, Hint/Reset, 8 Upgradeable Sigils, Loadout Restore, 2.5D Discharge Proc + HUD Pill & Save v7)
{
  const geoState = LandMake.createInitialGameState();
  const geoInitStats = LandMake.getEffectiveHeroStats(geoState);
  const geoCleanLv1 =
    geoInitStats.geoAcademyBonusAtk === 0 &&
    geoInitStats.geoAcademyBonusDef === 0 &&
    geoInitStats.geoAcademyBonusHp === 0 &&
    geoInitStats.geoAcademyBossDmgPct === 0 &&
    geoState.geoAcademy.credits === 0 &&
    geoState.geoAcademy.totalCircuitsSolved === 0;

  // Tier gating check: Sala (Tier 2) locked until 2 Theses solved
  const geoLockedSala = LandMake.startGeoThesis(geoState, 'thesis_sala');

  // Helper: align every rotatable solution-path tile to its solvedRot via rotateCircuitTile
  const solveCircuitCleanly = (circuit) => {
    for (const t of circuit.tiles) {
      if (t.locked || !t.isSolutionPath || t.kind === 'cross') continue;
      let guard = 0;
      while (circuit.status === 'active' && guard < 4) {
        const curMask = GeoAcademy.getTileMask(t);
        const solvedMask = GeoAcademy.rotateMask(GeoAcademy.PIPE_BASE_MASK[t.kind], t.solvedRot);
        if (curMask === solvedMask) break;
        GeoAcademy.rotateCircuitTile(circuit, t.idx, 1);
        guard++;
      }
    }
  };

  // Test Hint + Reset Board on Wisp's Thesis before cleanly solving
  const geoWispStart = LandMake.startGeoThesis(geoState, 'thesis_wisp');
  const geoHint1 = GeoAcademy.applyCircuitHint(geoState, geoWispStart.circuit);
  const geoSvgSample = GeoAcademy.renderTileSvg(geoWispStart.circuit.tiles[0], '#ffe066');
  GeoAcademy.resetCircuitBoard(geoWispStart.circuit);
  const geoResetOk = geoWispStart.circuit.moves === 0 && geoWispStart.circuit.status === 'active';

  // Solve all 8 handcrafted Spirit Theses in ascending tier order and verify every single one starts unsolved, solves cleanly, energizes Prisms, unlocks its Sigil, and advances Rank to Arch-Dean!
  let geoAll8SolvedOk = true;
  let geoPrismsEnergizedCount = 0;
  for (const th of GeoAcademy.SPIRIT_THESES) {
    const started = LandMake.startGeoThesis(geoState, th.id);
    if (!started.ok || started.circuit.status !== 'active') {
      geoAll8SolvedOk = false;
      break;
    }
    solveCircuitCleanly(started.circuit);
    if (started.circuit.status !== 'solved') {
      geoAll8SolvedOk = false;
      break;
    }
    if (started.circuit.prismsTotal > 0 && started.circuit.prismsPowered >= started.circuit.prismsTotal) {
      geoPrismsEnergizedCount += 1;
    }
    const settled = LandMake.settleGeoCircuit(geoState, started.circuit);
    if (!settled.ok || !settled.unlockedSigil || settled.unlockedSigil.id !== th.sigilId) {
      geoAll8SolvedOk = false;
      break;
    }
  }

  // Verify Endless Procedural Practice Generator produces guaranteed solvable circuits across all 4 tiers!
  let geoPracticeAllOk = true;
  for (let ti = 0; ti < GeoAcademy.ACADEMY_TIERS.length; ti++) {
    const tier = GeoAcademy.ACADEMY_TIERS[ti];
    const pr = LandMake.startGeoPractice(geoState, tier.id, 9001 + ti * 313);
    if (!pr.ok || pr.circuit.status !== 'active') {
      geoPracticeAllOk = false;
      break;
    }
    solveCircuitCleanly(pr.circuit);
    if (pr.circuit.status !== 'solved') {
      geoPracticeAllOk = false;
      break;
    }
    const settledPr = LandMake.settleGeoCircuit(geoState, pr.circuit);
    if (!settledPr.ok || settledPr.creditsEarned <= 0) {
      geoPracticeAllOk = false;
      break;
    }
  }

  // Equip & upgrade Aura's Sovereign Prism Sigil Rank I -> II -> III
  geoState.gold += 500;
  geoState.manaEssence += 20;
  geoState.geoAcademy.credits += 100;
  const geoEqAura = LandMake.equipGeoSigil(geoState, 'sigil_aura');
  const geoUp2 = LandMake.upgradeGeoSigil(geoState, 'sigil_aura');
  const geoUp3 = LandMake.upgradeGeoSigil(geoState, 'sigil_aura');
  const geoSum = LandMake.summarizeGeoAcademy(geoState);
  const geoPostStats = LandMake.getEffectiveHeroStats(geoState);

  // Build Loadouts snapshot & restore of equippedGeoSigilId
  const geoLoadoutSave = BuildLoadouts.saveBuildProfile(geoState, 'slot_1', { name: 'Arch-Dean Prism' }, { LOM: sandbox.LOM });
  LandMake.equipGeoSigil(geoState, 'sigil_wisp');
  const geoLoadoutApply = BuildLoadouts.applyBuildProfile(geoState, 'slot_1', { LOM: sandbox.LOM });
  const geoLoadoutRestored = geoLoadoutSave.ok && geoLoadoutApply.ok && geoState.geoAcademy.equippedSigilId === 'sigil_aura';

  // Live 2.5D Combat integration: HUD snapshot + 4-hit Arcane Circuit Discharge proc + Rune-Ring VFX!
  const geoCombat = new Combat25D({
    encounterId: 'whispering_woods_1',
    tileModifiers: { enemyHpMult: 1.0, enemyAtkMult: 1.0, lootBonusPct: 0, dominantElement: 'light' },
    heroStats: geoPostStats,
    hero: geoState.hero,
    corral: geoState.corral,
    golem: geoState.golem,
    geoAcademy: geoState.geoAcademy,
  });
  const geoHudBefore = geoCombat.getGeoSigilHudSnapshot();
  // Trigger 4 hits to fire Arcane Circuit Discharge!
  let geoProcFired = false;
  for (let h = 0; h < 4; h++) {
    const r = geoCombat._chargeGeoSigilDischarge(geoCombat.enemies[0] || null);
    if (r && r.fired) geoProcFired = true;
  }
  const geoHudAfter = geoCombat.getGeoSigilHudSnapshot();

  // Save Schema v7 round-trip & legacy backfill
  const geoSer = LandMake.serializeGameState(geoState);
  const geoDeser = LandMake.deserializeGameState(geoSer, { silent: true });
  const geoLegacyObj = JSON.parse(geoSer);
  delete geoLegacyObj.geoAcademy;
  const geoBackfilled = LandMake.deserializeGameState(JSON.stringify(geoLegacyObj), { silent: true });

  check(
    geoCleanLv1 &&
      !geoLockedSala.ok &&
      geoWispStart.ok &&
      geoHint1.ok &&
      geoHint1.costGold === 0 &&
      geoSvgSample.includes('<svg') &&
      geoResetOk &&
      geoAll8SolvedOk &&
      geoPrismsEnergizedCount === 6 && // Tiers 2, 3, 4 (6 theses) all have Prisms!
      geoPracticeAllOk &&
      geoEqAura.ok &&
      geoUp2.ok &&
      geoUp2.rank === 2 &&
      geoUp3.ok &&
      geoUp3.rank === 3 &&
      geoSum.rank.id === 'rank_archdean' &&
      geoSum.unlockedMilestones.length === 3 &&
      geoPostStats.geoAcademyBonusAtk > 0 &&
      geoPostStats.geoAcademyBossDmgPct > 0 &&
      geoLoadoutRestored &&
      Boolean(geoHudBefore && geoHudBefore.ready && geoHudBefore.rank === 3) &&
      geoProcFired &&
      geoCombat.stats.geoSigilProcs === 1 &&
      geoCombat.geoSigilVfx.length >= 1 &&
      geoState.geoAcademy.totalProcs >= 1 &&
      Boolean(geoHudAfter && !geoHudAfter.ready && geoHudAfter.cd > 0) &&
      geoDeser.ok &&
      geoDeser.state.geoAcademy.equippedSigilId === 'sigil_aura' &&
      geoDeser.state.geoAcademy.sigilRanks.sigil_aura === 3 &&
      geoBackfilled.ok &&
      geoBackfilled.state.geoAcademy.totalCircuitsSolved === 0,
    'geo_academy_4_tiers_8_theses_procedural_practice_8_sigils_loadouts_25d_proc_vfx_hud_and_save_v7'
  );
}

// Feature test: Niccolo's Grand Bazaar & Fa'Diel Trade Caravan (4 Posts, 8 Goods, Free Travel Arbitrage, 3-Round Patience Haggling, 6 Upgradeable Signets, Loadouts, 2.5D Lucre Proc + VFX + HUD & Save v7)
{
  const nbState = LandMake.createInitialGameState();
  const nbInitStats = LandMake.getEffectiveHeroStats(nbState);
  const nbCleanLv1 =
    nbInitStats.bazaarBonusAtk === 0 &&
    nbInitStats.bazaarBonusDef === 0 &&
    nbInitStats.bazaarBonusHp === 0 &&
    nbInitStats.bazaarBossDmgPct === 0 &&
    nbState.niccoloBazaar.reputation === 0 &&
    nbState.niccoloBazaar.marks === 0;

  // Regional Caravan trading: buy specialty Rabite Velvet at Domina, travel to Geo (high demand), sell for Gold + Marks + Rep!
  nbState.gold = 300;
  const nbBuy = LandMake.buyBazaarGood(nbState, 'good_rabite_silk', 3);
  const nbCargoAfterBuy = NiccoloBazaar.getCargoUsed(nbState);
  const nbTravel = LandMake.travelBazaarPost(nbState, 'post_geo');
  const nbSell = LandMake.sellBazaarGood(nbState, 'good_rabite_silk', 3);

  // Interactive 3-Round Patience Haggling: Appraise -> Charm -> Hardball -> Seal Deal for S-Rank Bargain + real Forge Material!
  const nbMatBefore = (nbState.materials && nbState.materials.moon_dew) || 0;
  const nbHagStart = LandMake.startBazaarHaggle(nbState, 'lot_teapo_amphora', 4444);
  const nbSess = nbHagStart.session;
  const nbActApp = LandMake.doBazaarHaggle(nbState, nbSess, 'appraise');
  const nbActCharm = LandMake.doBazaarHaggle(nbState, nbSess, 'charm');
  const nbActHard = LandMake.doBazaarHaggle(nbState, nbSess, 'hardball');
  const nbActSeal = LandMake.doBazaarHaggle(nbState, nbSess, 'seal');
  const nbMatDelta = ((nbState.materials && nbState.materials.moon_dew) || 0) - nbMatBefore;

  // Patience depletion walk-away check (3x Hardball = -120% Patience -> walked!)
  const nbWalkStart = LandMake.startBazaarHaggle(nbState, 'lot_domina_crate', 5555);
  LandMake.doBazaarHaggle(nbState, nbWalkStart.session, 'hardball');
  LandMake.doBazaarHaggle(nbState, nbWalkStart.session, 'hardball');
  const nbWalkEnd = LandMake.doBazaarHaggle(nbState, nbWalkStart.session, 'hardball');

  // Acquire & upgrade Signets + verify Milestones & Sovereign of Lucre Rank
  nbState.gold = 3000;
  nbState.manaEssence = 30;
  nbState.niccoloBazaar.marks = 500;
  nbState.niccoloBazaar.reputation = 200;
  nbState.niccoloBazaar.totalProfitGold = 200;
  nbState.niccoloBazaar.dealsSealed = 5;
  const nbBuy1 = LandMake.acquireBazaarSignet(nbState, 'signet_lucky_coin');
  const nbBuy2 = LandMake.acquireBazaarSignet(nbState, 'signet_velvet_ledger');
  const nbBuy3 = LandMake.acquireBazaarSignet(nbState, 'signet_bullion_crest');
  const nbBuy4 = LandMake.acquireBazaarSignet(nbState, 'signet_royal_brooch');
  const nbUp2 = LandMake.acquireBazaarSignet(nbState, 'signet_royal_brooch');
  const nbUp3 = LandMake.acquireBazaarSignet(nbState, 'signet_royal_brooch');
  const nbEqRoyal = LandMake.equipBazaarSignet(nbState, 'signet_royal_brooch');
  const nbSum = LandMake.summarizeBazaar(nbState);
  const nbPostStats = LandMake.getEffectiveHeroStats(nbState);

  // Build Loadouts snapshot & restore of equippedBazaarSignetId
  const nbLoSave = BuildLoadouts.saveBuildProfile(nbState, 'slot_2', { name: 'Lucre Sovereign' }, { LOM: sandbox.LOM });
  LandMake.equipBazaarSignet(nbState, 'signet_lucky_coin');
  const nbLoApply = BuildLoadouts.applyBuildProfile(nbState, 'slot_2', { LOM: sandbox.LOM });
  const nbLoRestored = nbLoSave.ok && nbLoApply.ok && nbState.niccoloBazaar.equippedSignetId === 'signet_royal_brooch';

  // Live 2.5D Combat integration: HUD pill snapshot + Golden Lucre Proc + Coin-Spiral VFX!
  const nbCombat = new Combat25D({
    encounterId: 'whispering_woods_1',
    tileModifiers: { enemyHpMult: 1.0, enemyAtkMult: 1.0, lootBonusPct: 0, dominantElement: 'gold' },
    heroStats: nbPostStats,
    hero: nbState.hero,
    corral: nbState.corral,
    golem: nbState.golem,
    niccoloBazaar: nbState.niccoloBazaar,
  });
  const nbHudBefore = nbCombat.getBazaarSignetHudSnapshot();
  const nbProcRes = nbCombat.triggerBazaarSignetProc('crit', nbCombat.enemies[0] || null);
  const nbHudAfter = nbCombat.getBazaarSignetHudSnapshot();

  // Save Schema v7 round-trip & legacy backfill
  const nbSer = LandMake.serializeGameState(nbState);
  const nbDeser = LandMake.deserializeGameState(nbSer, { silent: true });
  const nbLegacy = JSON.parse(nbSer);
  delete nbLegacy.niccoloBazaar;
  const nbBackfilled = LandMake.deserializeGameState(JSON.stringify(nbLegacy), { silent: true });

  check(
    nbCleanLv1 &&
      nbBuy.ok &&
      nbCargoAfterBuy === 3 &&
      nbTravel.ok &&
      nbTravel.cycle === 2 &&
      nbSell.ok &&
      nbSell.marksEarned >= 1 &&
      nbHagStart.ok &&
      nbActApp.ok &&
      nbActCharm.ok &&
      nbActHard.ok &&
      nbActSeal.ok &&
      nbActSeal.outcome.grade === 'S' &&
      nbMatDelta === 2 &&
      nbWalkEnd.ok &&
      nbWalkStart.session.status === 'walked' &&
      nbBuy1.ok && nbBuy2.ok && nbBuy3.ok && nbBuy4.ok &&
      nbUp2.ok && nbUp2.rank === 2 &&
      nbUp3.ok && nbUp3.rank === 3 &&
      nbEqRoyal.ok &&
      nbSum.rank.id === 'guild_sovereign' &&
      nbSum.cargoCap === 22 &&
      nbSum.unlockedMilestones.length === 3 &&
      nbPostStats.bazaarBonusAtk > 0 &&
      nbPostStats.bazaarBossDmgPct > 0 &&
      nbLoRestored &&
      Boolean(nbHudBefore && nbHudBefore.ready && nbHudBefore.rank === 3) &&
      nbProcRes.ok && nbProcRes.fired && nbProcRes.goldBonus > 0 &&
      nbCombat.stats.bazaarSignetProcs === 1 &&
      nbCombat.bazaarSignetVfx.length >= 1 &&
      nbState.niccoloBazaar.totalProcs >= 1 &&
      Boolean(nbHudAfter && !nbHudAfter.ready && nbHudAfter.cd > 0) &&
      nbDeser.ok &&
      nbDeser.state.niccoloBazaar.equippedSignetId === 'signet_royal_brooch' &&
      nbDeser.state.niccoloBazaar.signetRanks.signet_royal_brooch === 3 &&
      nbBackfilled.ok &&
      nbBackfilled.state.niccoloBazaar.cycle === 1,
    'niccolo_bazaar_4_posts_8_goods_haggling_6_signets_loadouts_25d_proc_vfx_hud_and_save_v7'
  );
}

// Verify AssetLoader skips optional drop-in sprite/audio network probes by default (zero startup 404 noise)
{
  let optProbeCalls = 0;
  const silentLoader = new AssetLoader({
    probeOptional: false,
    imageLoader: async () => { optProbeCalls++; return null; },
    audioProber: async () => { optProbeCalls++; return false; },
  });
  const silentSum = await silentLoader.preload({
    sprites: [{ id: 'hero', src: 'assets/sprites/hero.png', optional: true }],
    audio: [{ id: 'bgm_overworld', sources: ['assets/audio/bgm_overworld.ogg'], kind: 'bgm', optional: true }],
  });
  check(
    optProbeCalls === 0 &&
      silentSum.ready === true &&
      silentSum.fallbacks === 2 &&
      silentLoader.getStatus('hero').fallback === true &&
      silentLoader.getStatus('bgm_overworld').fallback === true,
    'asset_loader_skips_optional_dropin_probes_by_default_zero_404_noise'
  );
}

// Expansive 2.5D Interconnected Continent World verification (71 stages, 6 regions, 36/36 Artifacts, step-by-step progression BFS, 2.5D trail traversal, optional wildlife, No-Encounters, rescue, fast travel & Save v7)
{
  const WorldContinent = sandbox.LOM.WorldContinent;
  assert.ok(WorldContinent, 'WorldContinent module loaded');

  // 1. Graph integrity: unique coords, bidirectional orthogonal links, full connectivity
  const opp = { north: 'south', south: 'north', east: 'west', west: 'east' };
  const delta = { north: [0, -1], south: [0, 1], east: [1, 0], west: [-1, 0] };
  const coordSet = new Set();
  let graphOk = WorldContinent.REGIONS.length === 16 && WorldContinent.STAGES.length >= 1250;
  for (const st of WorldContinent.STAGES) {
    const key = `${st.wx},${st.wy}`;
    if (coordSet.has(key)) graphOk = false;
    coordSet.add(key);
    for (const [dir, tid] of Object.entries(st.exits || {})) {
      const nb = WorldContinent.STAGE_BY_ID[tid];
      const [dx, dy] = delta[dir];
      if (!nb || nb.exits[opp[dir]] !== st.id || nb.wx - st.wx !== dx || nb.wy - st.wy !== dy) {
        graphOk = false;
      }
    }
  }
  const allVis = new Set(['home_village_square']);
  const q = ['home_village_square'];
  while (q.length) {
    const cur = WorldContinent.STAGE_BY_ID[q.shift()];
    for (const nb of Object.values(cur.exits || {})) {
      if (!allVis.has(nb)) { allVis.add(nb); q.push(nb); }
    }
  }
  check(
    graphOk &&
      allVis.size === WorldContinent.STAGES.length &&
      Object.keys(Schemas.ARTIFACTS).every((id) => Boolean(WorldContinent.STAGE_BY_ARTIFACT[id])),
    'world_continent_71_stages_6_regions_bidirectional_orthogonal_and_36_artifacts_mapped'
  );

  // 2. Step-by-step Artifact progression reachability: every earned Artifact is immediately reachable on foot!
  const progState = LandMake.createInitialGameState();
  LandMake.syncContinentArtifacts(progState);
  const canWalkTo = (st, targetStageId) => {
    const vis = new Set(['home_village_square']);
    const bfs = ['home_village_square'];
    while (bfs.length) {
      const cid = bfs.shift();
      if (cid === targetStageId) return true;
      const cur = WorldContinent.STAGE_BY_ID[cid];
      for (const nb of Object.values(cur.exits || {})) {
        if (!vis.has(nb) && WorldContinent.isStageWalkable(st, nb)) {
          vis.add(nb);
          bfs.push(nb);
        }
      }
    }
    return false;
  };
  // Outer wilderness trails across all 5 outer regions are freely walkable early;
  // Dungeon Gates require their Artifact, and Astral Inner Sanctums stay sealed until a Starlight Artifact is earned!
  let allReachableOnUnlock = canWalkTo(progState, 'whispering_woods_gate') &&
    WorldContinent.isDungeonGateUnlocked(progState, 'whispering_woods_gate') &&
    canWalkTo(progState, 'ember_border_arch') &&
    canWalkTo(progState, 'cinder_market_gate') &&
    !WorldContinent.isDungeonGateUnlocked(progState, 'cinder_market_gate') &&
    !WorldContinent.isStageWalkable(progState, 'mana_sanctuary_gate');
  for (const artId of Object.keys(Schemas.ARTIFACTS)) {
    if (!progState.placedArtifacts[artId]) progState.inventoryArtifacts.push(artId);
    LandMake.syncContinentArtifacts(progState);
    const st = WorldContinent.STAGE_BY_ARTIFACT[artId];
    if (!st || !canWalkTo(progState, st.id) || !WorldContinent.isDungeonGateUnlocked(progState, st.id)) {
      allReachableOnUnlock = false;
    }
  }
  check(
    allReachableOnUnlock &&
      Object.keys(progState.placedArtifacts).length === 36 &&
      progState.activeResonances.length >= 5,
    'world_continent_automatic_artifact_sync_unseals_every_region_and_dungeon_reachably'
  );

  // 3. 2.5D Overworld Engine traversal, optional wildlife bypass, sealed region guard, interact portal, No-Encounters, rescue & Save v7
  const owState = LandMake.createInitialGameState();
  const initSync = LandMake.syncContinentArtifacts(owState);
  let stageChanges = 0;
  let interactedPortal = null;
  let bankedGold = 0;
  const owSim = new Combat25D({
    overworldMode: true,
    worldState: owState,
    worldLandMake: LandMake,
    worldStageId: 'home_village_square',
    encounterId: 'whispering_woods_glade',
    heroStats: LandMake.getEffectiveHeroStats(owState),
    hero: owState.hero,
    corral: owState.corral,
    golem: owState.golem,
    noEncounters: false,
    onOverworldStageChange: () => { stageChanges += 1; },
    onOverworldInteract: (pt) => { interactedPortal = pt; },
    onOverworldLootBank: (loot) => { bankedGold += loot.gold || 0; },
  });
  const homeCalm = owSim.worldStageId === 'home_village_square' && owSim.stageWidth === 3800 && owSim.stageHeight === 2400 && owSim.worldScenery.length >= 70 && owSim.enemies.length === 0 && owSim.interactPortal && owSim.interactPortal.kind === 'home';
  const movedToCross = owSim.enterOverworldExit('east');
  const crossHasWild = owSim.worldStageId === 'emerald_crossroads' && owSim.stageWidth === 6400 && owSim.stageHeight === 3840 && owSim.enemies.length >= 8 && owSim.roomTransitionTimer > 0;
  // Test full 2D open-field camera scrolling (BOTH X & Y!) & Traveler's Campfire rest/heal!
  owSim.player.x = 1200;
  owSim.player.z = 1120;
  owSim.player.hp = Math.max(1, owSim.player.maxHp - 40);
  for (let fi = 0; fi < 20; fi++) owSim.update(0.05, {});
  const cameraScrolled = owSim.cameraX > 500 && owSim.cameraY > 600;
  const hpBeforeCamp = owSim.player.hp;
  const campRestOk = owSim.interactPortal && owSim.interactPortal.kind === 'campfire' && owSim.triggerOverworldInteract(true) && owSim.player.hp > hpBeforeCamp;
  // Walk right past live roaming wildlife into Whispering Woods Glade!
  const bypassedWild = owSim.enterOverworldExit('east');
  const atWoods = owSim.worldStageId === 'whispering_woods_gate' && owSim.interactPortal && owSim.interactPortal.kind === 'dungeon' && owSim.interactPortal.unlocked;
  const interactOk = owSim.triggerOverworldInteract(true) && interactedPortal && interactedPortal.artifactId === 'mossy_stone';
  // Open wilderness lets you walk east into Ember Wastes right away, while Cinder Market's Dungeon Gate stays sealed until Flame Crystal is earned!
  const enteredEmber = owSim.enterOverworldExit('east') && owSim.worldStageId === 'ember_border_arch';
  const enteredCinder = owSim.enterOverworldExit('east') && owSim.worldStageId === 'cinder_market_gate';
  const cinderGateLockedBefore = owSim.interactPortal && owSim.interactPortal.unlocked === false && owSim.triggerOverworldInteract(true) === false;
  // Earn Flame Crystal -> auto-sync unseals Cinder Market's Dungeon Gate immediately!
  owState.inventoryArtifacts.push('flame_crystal');
  const emberSync = LandMake.syncContinentArtifacts(owState);
  owSim.refreshOverworldStageMeta();
  const cinderGateOpenAfter = owSim.interactPortal && owSim.interactPortal.unlocked === true;
  // Astral Inner Sanctum stays sealed until Starlight Sanctuary artifact is earned
  const innerSanctumBlocked = !WorldContinent.isStageWalkable(owState, 'mana_sanctuary_gate');
  // Defeating trail wildlife awards +15g without triggering combat 'victory' status
  for (const e of owSim.enemies) e.hp = 0;
  owSim.update(0.016, {});
  const trailClearedNoVictory = owSim.status === 'fighting' && owSim.overworldTrailCleared === true && bankedGold >= 15;
  // Rescue on lethal damage in overworld (never triggers 'defeat')
  owSim.player.hp = 1;
  owSim.player.invuln = 0;
  owSim.player.st = 0;
  owSim._hitPlayer(999, null, 'fire');
  const rescuedHome = owSim.status === 'fighting' && owSim.worldStageId === 'home_village_square' && owSim.player.hp > 0;
  // No-Encounters peaceful overworld trails
  const quietSim = new Combat25D({
    overworldMode: true,
    worldState: owState,
    worldLandMake: LandMake,
    worldStageId: 'emerald_crossroads',
    encounterId: 'whispering_woods_glade',
    heroStats: LandMake.getEffectiveHeroStats(owState),
    hero: owState.hero,
    corral: owState.corral,
    noEncounters: true,
  });
  const quietTrailOk = quietSim.enemies.length === 0;
  // Fast travel & Save Schema v7 roundtrip + legacy backfill
  const ftOk = LandMake.fastTravelToWorldStage(owState, 'cinder_market_gate').ok && owState.worldTravel.currentStageId === 'cinder_market_gate';
  const ftLockedReject = !LandMake.fastTravelToWorldStage(owState, 'mana_apex_gate').ok;
  const atlasSvg = WorldContinent.buildWorldAtlasSvg(owState, { Schemas, LandMake });
  const owSer = LandMake.serializeGameState(owState);
  const owDeser = LandMake.deserializeGameState(owSer, { silent: true });
  const owLegacy = JSON.parse(owSer);
  delete owLegacy.worldTravel;
  const owBackfill = LandMake.deserializeGameState(JSON.stringify(owLegacy), { silent: true });
  const gpXboxRef = GamepadUI.getControlsReference('gamepad', 'xbox');
  const gpPsRef = GamepadUI.getControlsReference('gamepad', 'playstation');
  const gpEnterXbox = gpXboxRef.rows.some((r) => /Enter Dungeon/i.test(r.action) && r.prompt.includes('RB'));
  const gpEnterPs = gpPsRef.rows.some((r) => /Enter Dungeon/i.test(r.action) && r.prompt.includes('R1'));

  check(
    initSync.newlyManifested.length >= 2 &&
      homeCalm &&
      movedToCross &&
      crossHasWild &&
      cameraScrolled &&
      campRestOk &&
      bypassedWild &&
      atWoods &&
      interactOk &&
      enteredEmber &&
      enteredCinder &&
      cinderGateLockedBefore &&
      emberSync.newlyUnlockedRegions.some((r) => r.id === 'ember_wastes') &&
      cinderGateOpenAfter &&
      innerSanctumBlocked &&
      stageChanges >= 4 &&
      trailClearedNoVictory &&
      rescuedHome &&
      quietTrailOk &&
      ftOk &&
      ftLockedReject &&
      atlasSvg.includes('world-atlas-svg') &&
      gpEnterXbox &&
      gpEnterPs &&
      owDeser.ok &&
      owDeser.state.worldTravel.currentStageId === 'cinder_market_gate' &&
      owBackfill.ok &&
      owBackfill.state.worldTravel.currentStageId === 'home_village_square',
    'world_continent_25d_traversal_optional_wildlife_unsealing_no_encounters_rescue_atlas_and_save_v7'
  );
}

// ---------- Bestiary 65/65 Unique Sprite Coverage & Hero Animation Motion Physics ----------
{
  const Bestiary = sandbox.LOM.SpritesBestiary;
  const baseRigs = new Set([
    'bramble_slime', 'cinder_imp', 'marsh_wisp', 'zephyr_sprite', 'lord_brambelot',
    'prism_golem', 'sand_scorpion', 'arch_dragon_aurelion', 'phantom_corsair', 'clockwork_doll',
    'jumi_guardian', 'aegis_knight', 'astral_mage', 'dryad_cleric', 'thorn_wisp_add', 'straw_dummy',
  ]);
  const allIds = Object.keys(Schemas.ENEMIES || {});
  const uncovered = allIds.filter((id) => !baseRigs.has(id) && !(Bestiary && Bestiary.hasBespokeRig(id)));
  const allBosses = Object.values(Schemas.ENEMIES || {}).filter((e) => e.isBoss);
  const uncoveredBosses = allBosses.filter((b) => !baseRigs.has(b.id) && !(Bestiary && Bestiary.BOSS_DRAWERS[b.id]));

  // Verify hero jump landing triggers landSquash & running spawns footstep dust particles
  const animState = LandMake.createInitialGameState();
  const animCombat = new Combat25D({
    encounterId: 'whispering_woods_1',
    tileModifiers: { enemyHpMult: 1.0, enemyAtkMult: 1.0, lootBonusPct: 0, dominantElement: 'earth' },
    heroStats: LandMake.getEffectiveHeroStats(animState),
    hero: animState.hero,
    corral: animState.corral,
    golem: animState.golem,
  });
  animCombat.player.y = 14;
  animCombat.player.vy = -240;
  for (let fi = 0; fi < 4; fi++) animCombat.update(0.04, {});
  const landedSquash = (animCombat.player.landSquash || 0) > 0;
  const beforeDust = animCombat.particles.length;
  animCombat.player.stepDustCd = 0;
  animCombat.update(0.04, { moveX: 1, moveZ: 0 });
  const spawnedFootDust = animCombat.particles.length > beforeDust;

  const Sheets = sandbox.LOM.SpritesSheets;
  const sheetFilesExist = Object.values(Sheets.SHEETS).every((s) => fs.existsSync(path.resolve(__dirname, '..', s.src)));
  const nonDummyIds = allIds.filter((id) => id !== 'straw_dummy');
  const unmappedSheets = nonDummyIds.filter((id) => !Sheets.ENEMY_SHEET_MAP[id]);
  const fIdle = Sheets.selectHeroFrame({ state: 'idle', y: 0 }, 0);
  const fRun1 = Sheets.selectHeroFrame({ state: 'move', y: 0, animPhase: 0.2 }, 0);
  const fRun2 = Sheets.selectHeroFrame({ state: 'move', y: 0, animPhase: 1.5 }, 1);
  const fRun3 = Sheets.selectHeroFrame({ state: 'move', y: 0, animPhase: 2.7 }, 2);
  const fRun4 = Sheets.selectHeroFrame({ state: 'move', y: 0, animPhase: 3.9 }, 3);
  const fJumpUp = Sheets.selectHeroFrame({ state: 'move', y: 24, vy: 120 }, 1);
  const fJumpDn = Sheets.selectHeroFrame({ state: 'move', y: 24, vy: -120 }, 1);
  const fDash = Sheets.selectHeroFrame({ state: 'dash', y: 0 }, 1);
  const fWind = Sheets.selectHeroFrame({ state: 'heavy', attackPhase: 'startup', y: 0 }, 1);
  const fSlash1 = Sheets.selectHeroFrame({ state: 'attack', comboStep: 1, attackPhase: 'active', y: 0, slashVisual: { timer: 0.05, maxTimer: 0.22 } }, 1);
  const fSlash2 = Sheets.selectHeroFrame({ state: 'attack', comboStep: 2, attackPhase: 'active', y: 0, slashVisual: { timer: 0.05, maxTimer: 0.22 } }, 1);
  const fSlash3 = Sheets.selectHeroFrame({ state: 'attack', comboStep: 3, attackPhase: 'active', y: 0, slashVisual: { timer: 0.05, maxTimer: 0.22 } }, 1);
  const fHeavy = Sheets.selectHeroFrame({ state: 'heavy', attackPhase: 'active', y: 0, slashVisual: { timer: 0.05, maxTimer: 0.22 } }, 1);
  const fGuard = Sheets.selectHeroFrame({ state: 'guard', y: 0 }, 1);
  const fHurt = Sheets.selectHeroFrame({ state: 'hurt', y: 0 }, 1);
  const fWin = Sheets.selectHeroFrame({ state: 'victory', y: 0 }, 1);
  const distinctHeroFrames = new Set([fIdle, fRun1, fRun2, fRun3, fRun4, fJumpUp, fJumpDn, fDash, fWind, fSlash1, fSlash2, fSlash3, fHeavy, fGuard, fHurt, fWin].map((f) => f.join(','))).size === 16;

  // Verify 23 RGBA Sprite Sheets, 12-Frame HD P2 Lumi, 40+/44 Unique Non-Boss Monsters, 20/20 Unique Bosses, 8/8 Unique Story Guests, Wing-Flap & Scissor-Stride Meshes, Ally PoseBlend & Weapon Blade-Trail!
  const p2Frames = [
    Sheets.selectPlayer2Frame({ state: 'idle', y: 0 }, 0),
    Sheets.selectPlayer2Frame({ state: 'move', y: 0, animPhase: 0.2 }, 0),
    Sheets.selectPlayer2Frame({ state: 'move', y: 0, animPhase: 1.5 }, 1),
    Sheets.selectPlayer2Frame({ state: 'move', y: 0, animPhase: 2.7 }, 2),
    Sheets.selectPlayer2Frame({ state: 'move', y: 20 }, 1),
    Sheets.selectPlayer2Frame({ state: 'dash', y: 0 }, 1),
    Sheets.selectPlayer2Frame({ state: 'attack', attackPhase: 'startup', y: 0 }, 1),
    Sheets.selectPlayer2Frame({ state: 'attack', comboStep: 1, y: 0, slashVisual: { timer: 0.06, maxTimer: 0.22 } }, 1),
    Sheets.selectPlayer2Frame({ state: 'heavy', y: 0, slashVisual: { timer: 0.06, maxTimer: 0.22 } }, 1),
    Sheets.selectPlayer2Frame({ state: 'special', y: 0 }, 1),
    Sheets.selectPlayer2Frame({ state: 'guard', y: 0 }, 1),
    Sheets.selectPlayer2Frame({ state: 'victory', y: 0 }, 1),
  ];
  const distinctP2Frames = new Set(p2Frames.map((f) => f.join(','))).size === 12;
  const allArchValid = Object.values(Sheets.ENEMY_SHEET_MAP).every((spec) => Boolean(spec.arch && Sheets.ARCHETYPE_ANIM && Sheets.ARCHETYPE_ANIM[spec.arch]));
  const attachCount = Object.keys(Sheets.MODEL_ATTACHMENTS || {}).length;
  const all20BossesHaveAttachments = allBosses.every((b) => Boolean(Sheets.MODEL_ATTACHMENTS && Sheets.MODEL_ATTACHMENTS[b.id]));
  const uniqueBossSprites = new Set(allBosses.map((b) => {
    const sp = Sheets.ENEMY_SHEET_MAP[b.id];
    return sp ? `${sp.sheet}:${sp.idle.join(',')}` : '';
  })).size === 20;
  const nonBossIds = nonDummyIds.filter((id) => !Schemas.ENEMIES[id].isBoss);
  const uniqueNonBossSprites = new Set(nonBossIds.map((id) => {
    const sp = Sheets.ENEMY_SHEET_MAP[id];
    return sp ? `${sp.sheet}:${sp.idle.join(',')}` : '';
  })).size;
  const guestEntries = Object.keys(sandbox.LOM.StoryGuests.STORY_GUESTS || {}).map((gid) => Sheets.STORY_GUEST_SHEET_MAP[gid]);
  const all8GuestsUnique = guestEntries.length === 8 &&
    guestEntries.every((sp) => Boolean(sp && Sheets.SHEETS[sp.sheet] && sp.atkSheet && Sheets.SHEETS[sp.atkSheet])) &&
    new Set(guestEntries.map((sp) => `${sp.sheet}:${sp.idle.join(',')}`)).size === 8;
  const zeroRecolorEnemies = nonDummyIds.every((id) => !Sheets.ENEMY_SHEET_MAP[id].filter);
  const all64HaveAttachments = nonDummyIds.every((id) => Boolean(Sheets.MODEL_ATTACHMENTS && Sheets.MODEL_ATTACHMENTS[id]));
  const all8SpiritsMapped = ['wisp', 'shade', 'salamander', 'undine', 'gnome', 'jinn', 'dryad', 'luna'].every((k) => Boolean(Sheets.MANA_SPIRIT_SHEET_MAP && Sheets.MANA_SPIRIT_SHEET_MAP[k]));
  const all12PetsUnique = Object.keys(Schemas.PET_SPECIES || {}).length === 12 &&
    Object.keys(Schemas.PET_SPECIES).every((pid) => Boolean(Sheets.PET_SHEET_MAP && Sheets.PET_SHEET_MAP[pid] && Sheets.SHEETS[Sheets.PET_SHEET_MAP[pid].sheet])) &&
    new Set(Object.keys(Schemas.PET_SPECIES).map((pid) => `${Sheets.PET_SHEET_MAP[pid].sheet}:${Sheets.PET_SHEET_MAP[pid].idle.join(',')}`)).size === 12;
  const dummyHasPaintedSprite = Boolean(Sheets.ENEMY_SHEET_MAP.straw_dummy && Sheets.getEnemySpec({ isDummy: true, type: 'straw_dummy' }));
  const all5NonSwordWeaponsMapped = ['spear', 'hammer', 'bow', 'gloves', 'staff'].every((wc) => Boolean(Sheets.selectHeroWeaponSheetFrame({ state: 'attack', attackPhase: 'active', y: 0 }, wc))) &&
    Boolean(Sheets.selectHeroWeaponSheetFrame({ state: 'special', y: 0 }, 'sword'));
  const endgameOutfitsAndRemapReady = Boolean(Sheets.HERO_OUTFIT_SHEET_MAP && Sheets.HERO_OUTFIT_SHEET_MAP.celestial && Sheets.HERO_OUTFIT_SHEET_MAP.jumi) &&
    ['forest', 'rose', 'celestial', 'jumi'].every((oid) => Boolean(Sheets.HERO_OUTFIT_PALETTE_REMAP && Sheets.HERO_OUTFIT_PALETTE_REMAP[oid]));
  const awakenedBossesReady = ['arch_dragon_aurelion', 'infinite_mana_emperor', 'mana_sovereign_radiance', 'eclipse_empress_nyx'].every((bid) => Boolean(Sheets.BOSS_AWAKENED_MAP && Sheets.BOSS_AWAKENED_MAP[bid]));
  const arenaPropsReady = ['treasure_urn', 'ember_brazier', 'mana_shroom', 'crystal_pillar', 'chest_closed', 'chest_open', 'mana_berry', 'xp_crystal'].every((pk) => Boolean(Sheets.ARENA_PROP_MAP && Sheets.ARENA_PROP_MAP[pk]));
  const biomeLightingReady = Boolean(
    Sheets.BIOME_LIGHTING &&
    typeof Sheets.getBiomeLightingProfile === 'function' &&
    Sheets.getBiomeLightingProfile({ artifact: { id: 'fieg_snowfields', primaryElement: 'water' } }).reflective === true &&
    Sheets.getBiomeLightingProfile({ artifact: { id: 'gorgon_crater', primaryElement: 'fire' } }).rim === 'rim_fire' &&
    typeof Sheets.drawActorFloorReflection === 'function' &&
    typeof Sheets.drawCastSilhouetteShadow === 'function' &&
    typeof Sheets.drawBiaxialLive2DMesh === 'function' &&
    typeof Sheets.drawActorEmote === 'function' &&
    typeof Sheets.drawChargeVortex === 'function' &&
    typeof Sheets.drawElementalTelegraphAura === 'function' &&
    typeof Sheets.drawWingtipVortexes === 'function' &&
    typeof Sheets.drawBreakShards === 'function' &&
    typeof Sheets.drawEliteDiadem === 'function' &&
    typeof Sheets.drawVolumetricOrbit === 'function' &&
    typeof Sheets.drawHeroEquipmentAuras === 'function' &&
    typeof Sheets.drawHeroStyleAura === 'function' &&
    typeof Sheets.drawHeroPrismShield === 'function' &&
    typeof Sheets.drawWeaknessResonanceBurst === 'function' &&
    typeof Sheets.drawBossSignatureLungeVfx === 'function'
  );
  const scarfBeforeX = animCombat.player.scarfNodes && animCombat.player.scarfNodes[4] ? animCombat.player.scarfNodes[4].x : 0;
  const scarf2BeforeX = animCombat.player.scarfNodes2 && animCombat.player.scarfNodes2[3] ? animCombat.player.scarfNodes2[3].x : 0;
  animCombat.update(0.05, { moveX: -1, moveZ: 0 });
  const heroTurnSquashed = (animCombat.player.turnSquash || 0) > 0 && animCombat.player.facing === -1;
  for (let fi = 0; fi < 5; fi++) animCombat.update(0.05, { moveX: -1, moveZ: 0 });
  const scarfMoved = animCombat.player.scarfNodes && Math.abs(animCombat.player.scarfNodes[4].x - scarfBeforeX) > 6 && (animCombat.player.moveBlend || 0) > 0.4;
  const scarf2Moved = Boolean(animCombat.player.scarfNodes2 && Math.abs(animCombat.player.scarfNodes2[3].x - scarf2BeforeX) > 5);
  animCombat.player.y = 0;
  animCombat.triggerDoubleJump();
  const jumpRingTriggered = (animCombat.player.jumpRingTimer || 0) > 0;
  animCombat.player.state = 'attack';
  animCombat.player.stateTimer = 0.25;
  animCombat.player.attackPhase = 'active';
  animCombat.player.slashVisual = { timer: 0.14, maxTimer: 0.22, color: '#ffe066', range: 60 };
  animCombat._updatePlayer(0.03, {});
  animCombat.player.state = 'attack';
  animCombat.player.slashVisual = { timer: 0.08, maxTimer: 0.22, color: '#ffe066', range: 60 };
  animCombat._updatePlayer(0.03, {});
  const bladeTrailRecorded = Array.isArray(animCombat.player.bladeTrail) && animCombat.player.bladeTrail.length >= 2 && Boolean(animCombat.player.bladeTrail[0].wcId);
  let allyPoseMorphed = false;
  if (animCombat.companion) {
    animCombat.companion.lungeTimer = 0.28;
    animCombat._updatePlayer(0.06, {});
    allyPoseMorphed = (animCombat.companion.poseBlend || 0) > 0.35;
  }
  const coopAnimCombat = new sandbox.LOM.Combat25D({
    encounterId: 'whispering_woods_glade',
    artifactId: 'mossy_stone',
    hero: sandbox.LOM.LandMake.createInitialGameState().hero,
    coopEnabled: true,
    storyGuest: { id: 'baron_ribbit', name: 'Baron Ribbit', accent: '#51cf66', hp: 120, maxHp: 120 },
  });
  const p2RibBefore = coopAnimCombat.player2 && coopAnimCombat.player2.ribbonNodes ? coopAnimCombat.player2.ribbonNodes[4].x : 0;
  for (let fi = 0; fi < 5; fi++) coopAnimCombat._updatePlayer2(0.05, { moveX: 1, moveZ: 0 });
  const p2RibbonMoved = Boolean(coopAnimCombat.player2 && coopAnimCombat.player2.ribbonNodes && Math.abs(coopAnimCombat.player2.ribbonNodes[4].x - p2RibBefore) > 5);
  coopAnimCombat._updatePlayer(0.05, {});
  const guestRibbonReady = Boolean(coopAnimCombat.storyGuest && Array.isArray(coopAnimCombat.storyGuest.ribbonNodes) && coopAnimCombat.storyGuest.ribbonNodes.length === 4);
  const freshEnemySpawned = Boolean(coopAnimCombat.enemies[0] && (coopAnimCombat.enemies[0].spawnAnim || 0) > 0.2);

  // Test Boss Verlet Cape Physics on Lord Brambelot
  const bossCapeCombat = new sandbox.LOM.Combat25D({
    encounterId: 'thornspire_boss_hall',
    artifactId: 'crown_of_thorns',
    hero: sandbox.LOM.LandMake.createInitialGameState().hero,
  });
  for (let fi = 0; fi < 4; fi++) bossCapeCombat._updateEnemies(0.05);
  const bossCapeUpdated = Boolean(bossCapeCombat.enemies[0] && Array.isArray(bossCapeCombat.enemies[0].capeNodes) && bossCapeCombat.enemies[0].capeNodes.length === 5);
  let bossPhaseMorphTriggered = false;
  if (bossCapeCombat.enemies[0]) {
    const b0 = bossCapeCombat.enemies[0];
    b0.hp = Math.round(b0.maxHp * 0.52);
    bossCapeCombat._damageEnemy(b0, Math.round(b0.maxHp * 0.10), 1, true, false);
    bossPhaseMorphTriggered = b0.phase === 2 && (b0.phaseTransformTimer || 0) > 0.4;
  }

  const testMob = animCombat.enemies[0];
  let enemyPoseMorphed = false;
  let enemyTurnSquashed = false;
  let enemyImpactSquashed = false;
  let enemyHitRecoiled = false;
  let impactSparkSpawned = false;
  let groundImpactSpawned = false;
  let projTrailRecorded = false;
  let enemyWindupProg = false;
  let enemyAirBounce = false;
  if (testMob) {
    testMob.hp = Math.max(testMob.hp, 200);
    const sparksBefore = (animCombat.impactSparks || []).length;
    const giBefore = (animCombat.groundImpacts || []).length;
    animCombat._damageEnemy(testMob, 10, 1, true, false);
    enemyImpactSquashed = (testMob.impactSquash || 0) > 0;
    enemyHitRecoiled = (testMob.hitRecoil || 0) > 0.5 && testMob.hitDir === 1;
    impactSparkSpawned = (animCombat.impactSparks || []).length > sparksBefore;
    groundImpactSpawned = (animCombat.groundImpacts || []).length > giBefore;
    testMob.state = 'windup';
    testMob.windupSec = 0.5;
    testMob.stateTimer = 0.2;
    animCombat._updateEnemies(0.05);
    enemyWindupProg = (testMob.windupProg || 0) > 0.4;
    testMob.y = 4;
    testMob.vy = -180;
    testMob.impactSquash = 0;
    animCombat._updateEnemies(0.05);
    enemyAirBounce = testMob.y === 0 && (testMob.impactSquash || 0) > 0.05;
    testMob.state = 'lunge';
    testMob.facing = testMob.prevFacing === -1 ? 1 : -1;
    animCombat._updateEnemies(0.05);
    enemyPoseMorphed = (testMob.poseBlend || 0) > 0.35;
    enemyTurnSquashed = (testMob.turnSquash || 0) > 0;
  }
  animCombat.projectiles.push({ x: 180, z: 360, vx: 240, vz: 0, life: 1.0, fromPlayer: true, dmg: 5, color: '#ffe066', hitIds: new Set() });
  animCombat._updateProjectiles(0.03);
  animCombat._updateProjectiles(0.03);
  projTrailRecorded = Boolean(animCombat.projectiles[0] && Array.isArray(animCombat.projectiles[0].trail) && animCombat.projectiles[0].trail.length >= 2);

  check(
    Boolean(Bestiary && typeof Bestiary.drawBestiaryEntity === 'function') &&
      Boolean(Sheets && typeof Sheets.drawHeroSprite === 'function' && typeof Sheets.selectHeroWeaponSheetFrame === 'function' && typeof Sheets.selectHeroOutfitSheetFrame === 'function' && typeof Sheets.drawArenaPropSprite === 'function' && typeof Sheets.drawTreasureChestSprite === 'function' && typeof Sheets.drawPickupSprite === 'function' && typeof Sheets.drawSmoothSpineMesh === 'function' && typeof Sheets.drawWingFlapMesh === 'function' && typeof Sheets.drawScissorStrideMesh === 'function' && typeof Sheets.drawSerpentCoilMesh === 'function' && typeof Sheets.drawSlimeJellyMesh === 'function' && typeof Sheets.drawActorStatusVfx === 'function' && typeof Sheets.drawManaSpiritSprite === 'function' && typeof Sheets.drawCrossfadedSpineMesh === 'function' && typeof Sheets.drawStunStars === 'function' && typeof Sheets.drawArmorSpecularSheen === 'function' && typeof Sheets.drawActorGroundAura === 'function') &&
      Object.keys(Sheets.SHEETS).length >= 33 &&
      sheetFilesExist &&
      unmappedSheets.length === 0 &&
      distinctHeroFrames &&
      distinctP2Frames &&
      uniqueBossSprites &&
      uniqueNonBossSprites === 44 &&
      zeroRecolorEnemies &&
      allArchValid &&
      attachCount >= 64 &&
      all64HaveAttachments &&
      all20BossesHaveAttachments &&
      all8GuestsUnique &&
      all8SpiritsMapped &&
      all12PetsUnique &&
      dummyHasPaintedSprite &&
      all5NonSwordWeaponsMapped &&
      endgameOutfitsAndRemapReady &&
      awakenedBossesReady &&
      arenaPropsReady &&
      biomeLightingReady &&
      bossPhaseMorphTriggered &&
      heroTurnSquashed &&
      scarfMoved &&
      scarf2Moved &&
      p2RibbonMoved &&
      guestRibbonReady &&
      bossCapeUpdated &&
      freshEnemySpawned &&
      jumpRingTriggered &&
      bladeTrailRecorded &&
      allyPoseMorphed &&
      enemyPoseMorphed &&
      enemyTurnSquashed &&
      enemyImpactSquashed &&
      enemyHitRecoiled &&
      enemyWindupProg &&
      enemyAirBounce &&
      impactSparkSpawned &&
      groundImpactSpawned &&
      projTrailRecorded &&
      allIds.length === 65 &&
      uncovered.length === 0 &&
      allBosses.length === 20 &&
      uncoveredBosses.length === 0 &&
      landedSquash &&
      spawnedFootDust,
    'bestiary_65_enemies_33_sheets_awakened_bosses_endgame_outfits_selective_remap_arena_props_and_phase_morph'
  );
}

// ---------- Semi-Final Bosses (6) & 3-Phase Grand Final Boss Climaxes (4) ----------
{
  const BossClimax = sandbox.LOM.BossClimax;
  const semiCount = Object.values(Schemas.ENEMIES).filter((e) => e.isBoss && e.isSemiFinal).length;
  const finalCount = Object.values(Schemas.ENEMIES).filter((e) => e.isBoss && e.isFinalBoss && e.maxPhases === 3).length;
  const sfEnc = BossClimax.buildSemiFinalEncounter('world_eater_fenrir', Schemas);
  const finEnc = BossClimax.buildFinalClimaxEncounter('climax_true_emperor', Schemas);

  const clState = LandMake.createInitialGameState();
  const sfFight = new Combat25D({
    customEncounter: sfEnc,
    tileModifiers: { enemyHpMult: 1, enemyAtkMult: 1, lootBonusPct: 50, dominantElement: 'earth' },
    heroStats: LandMake.getEffectiveHeroStats(clState),
    hero: clState.hero,
    corral: clState.corral,
    golem: clState.golem,
  });
  const sfBoss = sfFight.enemies[0];
  const sfIntroTier = sfFight.bossIntro && sfFight.bossIntro.bossTier === 'semi_final';
  // Trigger Semi-Final Phase II shockwave ring cleanly across 50% HP threshold
  const projBeforeSf = sfFight.projectiles.length;
  sfBoss.hp = Math.round(sfBoss.maxHp * 0.51);
  sfFight._damageEnemy(sfBoss, Math.round(sfBoss.maxHp * 0.08), 1, true, false);
  const sfPhase2Ok = sfBoss.phase === 2 && sfFight.projectiles.length >= projBeforeSf + 6;

  // Test 2-Stage Semi-Final -> 3-Phase True Final Boss Climax!
  const finFight = new Combat25D({
    customEncounter: finEnc,
    tileModifiers: { enemyHpMult: 1, enemyAtkMult: 1, lootBonusPct: 50, dominantElement: 'light' },
    heroStats: LandMake.getEffectiveHeroStats(clState),
    hero: clState.hero,
    corral: clState.corral,
    golem: clState.golem,
  });
  const wave1Semi = Boolean(finFight.enemies[0] && finFight.enemies[0].type === 'celestial_archon_seraphiel' && finFight.enemies[0].isSemiFinal);
  // Advance cleanly to Wave 2 (True Final Boss: Infinite Mana Emperor)
  finFight.enemies = [];
  finFight.waveIdx = 1;
  finFight._spawnWave(1);
  const trueFinal = finFight.enemies[0];
  const wave2Final = Boolean(trueFinal && trueFinal.type === 'infinite_mana_emperor' && trueFinal.isFinalBoss && trueFinal.isTrueFinal && finFight.bossIntro && finFight.bossIntro.bossTier === 'final');
  trueFinal.hp = Math.round(trueFinal.maxHp * 0.66);
  finFight._damageEnemy(trueFinal, Math.round(trueFinal.maxHp * 0.08), 1, true, false);
  const reachedPhase2 = trueFinal.phase === 2;
  const projBeforeP3 = finFight.projectiles.length;
  trueFinal.hp = Math.round(trueFinal.maxHp * 0.31);
  finFight._damageEnemy(trueFinal, Math.round(trueFinal.maxHp * 0.08), 1, true, false);
  const reachedPhase3 = trueFinal.phase === 3 && finFight.projectiles.length >= projBeforeP3 + 8;

  check(
    Boolean(BossClimax) &&
      semiCount === 6 &&
      finalCount === 4 &&
      sfIntroTier &&
      sfPhase2Ok &&
      finEnc.waves.length === 2 &&
      wave1Semi &&
      wave2Final &&
      reachedPhase2 &&
      reachedPhase3,
    'semi_final_6_bosses_and_4_three_phase_final_boss_climaxes'
  );
}

// ---------- Colossal 1,312-Stage 16-Region 6400x3840 Grand World, Outposts, Vistas, Waygates, Cartographer Ranks, 11x11 Minimap & Zoomable Atlas ----------
{
  const WC = sandbox.LOM.WorldContinent;
  const expState = LandMake.createInitialGameState();
  const obeliskCount = WC.STAGES.filter((s) => s.kind === 'obelisk').length;
  const outpostCount = WC.STAGES.filter((s) => s.kind === 'outpost').length;
  const vistaCount = WC.STAGES.filter((s) => s.kind === 'vista').length;
  const waygateCount = WC.STAGES.filter((s) => s.kind === 'waygate').length;
  const altarCount = WC.STAGES.filter((s) => s.kind === 'boss_altar').length;
  const monumentCount = WC.STAGES.filter((s) => s.kind === 'final_monument').length;
  const mm11 = WC.getLocalMinimapData(expState, 'home_village_square', { LandMake });
  const hasDx5 = mm11.nodes.some((n) => Math.abs(n.dx) === 5 || Math.abs(n.dy) === 5);

  // Test interactive Mana Obelisk full heal + 60g Lucre blessing
  let obBankedGold = 0;
  const obSim = new Combat25D({
    overworldMode: true,
    worldState: expState,
    worldLandMake: LandMake,
    worldStageId: 'emerald_obelisk_glade',
    encounterId: 'whispering_woods_glade',
    heroStats: LandMake.getEffectiveHeroStats(expState),
    hero: expState.hero,
    corral: expState.corral,
    golem: expState.golem,
    onOverworldLootBank: (loot) => { obBankedGold += loot.gold || 0; },
  });
  obSim.player.hp = 10;
  obSim.player.st = 0;
  const obOk = obSim.triggerOverworldInteract(true);
  const obHealedAndPaid = obOk && obSim.player.hp === obSim.player.maxHp && obSim.player.st === 100 && obBankedGold >= 60;

  // Test Frontier Outpost peaceful waystation (0 enemies, full heal + 45g/+15XP daily supply cache)
  let opGold = 0, opXp = 0;
  const opSim = new Combat25D({
    overworldMode: true,
    worldState: expState,
    worldLandMake: LandMake,
    worldStageId: 'savanna_caravan_outpost',
    encounterId: 'whispering_woods_glade',
    heroStats: LandMake.getEffectiveHeroStats(expState),
    hero: expState.hero,
    corral: expState.corral,
    golem: expState.golem,
    onOverworldLootBank: (loot) => { opGold += loot.gold || 0; opXp += loot.xp || 0; },
  });
  opSim.player.hp = 12;
  opSim.player.st = 0;
  const opOk = opSim.enemies.length === 0 && opSim.triggerOverworldInteract(true) && opSim.player.hp === opSim.player.maxHp && opGold >= 45 && opXp >= 15;

  // Test Scenic Vista Beacon surveying (reveals radius-3 7x7 neighboring stages onto Atlas + awards +80g/+30XP & promotes Cartographer Rank!)
  const visitedBeforeVista = expState.worldTravel.visitedStages.length;
  let vistaGold = 0, vistaXp = 0;
  const vistaSim = new Combat25D({
    overworldMode: true,
    worldState: expState,
    worldLandMake: LandMake,
    worldStageId: 'caldera_vista_north',
    encounterId: 'whispering_woods_glade',
    heroStats: LandMake.getEffectiveHeroStats(expState),
    hero: expState.hero,
    corral: expState.corral,
    golem: expState.golem,
    onOverworldLootBank: (loot) => { vistaGold += loot.gold || 0; vistaXp += loot.xp || 0; },
  });
  const vistaOk = vistaSim.triggerOverworldInteract(true) &&
    expState.worldTravel.surveyedVistas.includes('caldera_vista_north') &&
    expState.worldTravel.visitedStages.length >= visitedBeforeVista + 30 &&
    vistaGold >= 80 && vistaXp >= 30;
  const cartRankAfterVista = WC.getCartographerRank(expState);
  const rankPromoted = cartRankAfterVista.rank >= 2 && cartRankAfterVista.visitedCount >= 25;

  // Test Ancient Cardinal Waygate attunement (+100g/+40XP) & instant cross-continent ring warp!
  let wgGold = 0, wgXp = 0;
  const wgSim = new Combat25D({
    overworldMode: true,
    worldState: expState,
    worldLandMake: LandMake,
    worldStageId: 'waygate_north',
    encounterId: 'whispering_woods_glade',
    heroStats: LandMake.getEffectiveHeroStats(expState),
    hero: expState.hero,
    corral: expState.corral,
    golem: expState.golem,
    onOverworldLootBank: (loot) => { wgGold += loot.gold || 0; wgXp += loot.xp || 0; },
  });
  const waygateOk = wgSim.enemies.length === 0 &&
    wgSim.triggerOverworldInteract(true) &&
    expState.worldTravel.attunedWaygates.includes('waygate_north') &&
    wgSim.worldStageId === 'waygate_ne' &&
    wgGold >= 100 && wgXp >= 40;

  // Test region-zoomed World Atlas SVG + all 10 new biome scenery props
  const zoomedAtlasSvg = WC.buildWorldAtlasSvg(expState, { Schemas, LandMake, regionFilter: 'lunaria_isles' });
  const zoomOk = zoomedAtlasSvg.includes('world-atlas-svg') && zoomedAtlasSvg.includes('LUNARIA ISLES') && !zoomedAtlasSvg.includes('OBSIDIAN CALDERA');
  const newSceneryOk =
    WC.getStageScenery('savanna_caravan_outpost').some((sc) => sc.kind === 'acacia') &&
    WC.getStageScenery('jade_harbor_outpost').some((sc) => sc.kind === 'bamboo') &&
    WC.getStageScenery('skyborne_cloud_outpost').some((sc) => sc.kind === 'windmill') &&
    WC.getStageScenery('astral_watch_outpost').some((sc) => sc.kind === 'monolith') &&
    WC.getStageScenery('caldera_outpost').some((sc) => sc.kind === 'lava_spire') &&
    WC.getStageScenery('autumn_outpost').some((sc) => sc.kind === 'maple_tree') &&
    WC.getStageScenery('boreal_outpost').some((sc) => sc.kind === 'ice_arch') &&
    WC.getStageScenery('mirage_outpost').some((sc) => sc.kind === 'pyramid') &&
    WC.getStageScenery('abyss_outpost').some((sc) => sc.kind === 'kelp_pillar') &&
    WC.getStageScenery('lunaria_outpost').some((sc) => sc.kind === 'moon_arch');

  // Verify Save Schema v7 preserves surveyedVistas, claimedOutposts & attunedWaygates
  const grandSer = LandMake.serializeGameState(expState);
  const grandDeser = LandMake.deserializeGameState(grandSer, { silent: true });
  const grandSaveOk = grandDeser.ok &&
    grandDeser.state.worldTravel.surveyedVistas.includes('caldera_vista_north') &&
    grandDeser.state.worldTravel.claimedOutposts.includes('savanna_caravan_outpost') &&
    grandDeser.state.worldTravel.attunedWaygates.includes('waygate_north');

  check(
    WC.REGIONS.length === 16 &&
      WC.STAGES.length >= 1250 &&
      WC.getStageWidth('emerald_crossroads') === 6400 &&
      WC.getStageHeight('emerald_crossroads') === 3840 &&
      WC.getStageScenery('emerald_crossroads').length >= 120 &&
      outpostCount === 16 &&
      obeliskCount === 16 &&
      vistaCount === 24 &&
      waygateCount === 8 &&
      altarCount === 6 &&
      monumentCount === 4 &&
      hasDx5 &&
      obHealedAndPaid &&
      opOk &&
      vistaOk &&
      rankPromoted &&
      waygateOk &&
      zoomOk &&
      newSceneryOk &&
      grandSaveOk,
    'colossal_grand_world_1312_stages_16_regions_6400x3840_fields_outposts_vistas_waygates_11x11_minimap_and_zoom_atlas'
  );
}

// 7-Chapter Main Storyline, Interactive Cutscenes, 4 Branching Fate Paths & 20/20 Boss Confrontations Tests
{
  const SC = sandbox.LOM.StoryChronicle;
  const scState = LandMake.createInitialGameState();
  const snap0 = LandMake.getStoryProgressionSnapshot(scState);
  const allBossIds = Object.entries(Schemas.ENEMIES)
    .filter(([, e]) => e && e.isBoss)
    .map(([id]) => id);
  const all20BossDlgs = allBossIds.length === 20 &&
    allBossIds.every((id) => {
      const d = SC.getBossDialogue(id);
      return Boolean(d && d.preBattle && d.heroRetort && d.phase2Line && d.defeatLine);
    });

  // Record Chapter I choice -> Dawnkeeper +2, verify idempotency on replay
  const ch1ChoiceRes = LandMake.recordStoryChoice(scState, 'ch1_first_dawn', 'ch1_mercy');
  const ch1ReplayRes = LandMake.recordStoryChoice(scState, 'ch1_first_dawn', 'ch1_courage');
  const choiceIdempotent = ch1ChoiceRes.ok && !ch1ChoiceRes.alreadyChosen &&
    ch1ReplayRes.ok && ch1ReplayRes.alreadyChosen &&
    scState.storyChronicle.fatePoints.dawnkeeper === 2 &&
    scState.storyChronicle.fatePoints.wildheart === 0 &&
    SC.getDominantFatePath(scState.storyChronicle).id === 'dawnkeeper';

  // Fulfill Chapter I via alternate boss defeat (lord_brambelot) & claim milestone
  const beforeStats = LandMake.getEffectiveHeroStats(scState);
  const beforeGold = scState.gold;
  const beforeCoins = scState.spiritCoins;
  const beforeMoss = scState.materials.moss_fiber || 0;
  scState.bestiary.lord_brambelot = 1;
  const syncRes = LandMake.syncStoryChronicle(scState);
  const claimRes = LandMake.claimStoryChapter(scState, 'ch1_first_dawn');
  const afterStats = LandMake.getEffectiveHeroStats(scState);
  const ch1ClaimOk = claimRes.ok &&
    scState.gold === beforeGold + 180 &&
    scState.spiritCoins === beforeCoins + 1 &&
    scState.materials.moss_fiber === beforeMoss + 2 &&
    scState.storyChronicle.claimedChapters.includes('ch1_first_dawn') &&
    scState.storyChronicle.unlockedChapters.includes('ch2_rose_anvil') &&
    scState.storyChronicle.currentChapterId === 'ch2_rose_anvil' &&
    scState.storyChronicle.activeTitle === 'Parchment Awakener' &&
    afterStats.storyChronicleBonusHp === Math.round(scState.hero.maxHp * 0.10) + 8 + 6 &&
    afterStats.storyChronicleBonusAtk === 2 &&
    afterStats.totalAtk === beforeStats.totalAtk + 2;

  // Verify Chapter Max HP blessing & Dawnkeeper +10% Max HP Fate Perk apply inside Combat25D!
  const scCombat = new Combat25D({
    encounterId: 'whispering_woods_glade',
    heroStats: afterStats,
    hero: scState.hero,
    corral: scState.corral,
    golem: scState.golem,
  });
  const baseCombat = new Combat25D({
    encounterId: 'whispering_woods_glade',
    heroStats: beforeStats,
    hero: scState.hero,
    corral: scState.corral,
    golem: scState.golem,
  });
  // Before claim: Dawnkeeper already had 2 pts (+10% HP = +10 HP). After claim: Ch.1 (+8 HP) + Chronicle Rank 2 (+6 HP) = +14 HP delta!
  const expectedHpDelta = afterStats.storyChronicleBonusHp - beforeStats.storyChronicleBonusHp;
  const combatHpBlessingOk = expectedHpDelta >= 8 && scCombat.player.maxHp === baseCombat.player.maxHp + expectedHpDelta;

  // Test Hearth Skit unlocking, watching (+gold, +Fate, +Guest Bond XP), idempotency, Companion Cameos, Boss Confrontation, Climax & Ending, SVG Roadmap & Story Compass!
  scState.storyGuests.unlocked.push('sir_kettleton');
  scState.storyGuests.activeGuestId = 'sir_kettleton';
  const kettleXpBefore = (scState.storyGuests.bondXp && scState.storyGuests.bondXp.sir_kettleton) || 0;
  const goldBeforeSkit = scState.gold;
  const skitRes = LandMake.watchStorySkit(scState, 'skit_first_kettle', 'toast_warmth');
  const skitReplay = LandMake.watchStorySkit(scState, 'skit_first_kettle', 'toast_adventure');
  const lockedSkitRes = LandMake.watchStorySkit(scState, 'skit_everblooming_feast', 'feast_dawn');
  const skitOk = skitRes.ok && !skitRes.alreadyWatched &&
    skitReplay.ok && skitReplay.alreadyWatched &&
    !lockedSkitRes.ok &&
    scState.gold === goldBeforeSkit + 35 &&
    scState.storyChronicle.fatePoints.dawnkeeper === 3 &&
    ((scState.storyGuests.bondXp && scState.storyGuests.bondXp.sir_kettleton) || 0) >= kettleXpBefore + 25;

  const cameoBeat = SC.getCompanionCameo('ch2_rose_anvil', 'sir_kettleton');
  const confRes = LandMake.recordBossConfrontation(scState, 'flame_abbot_ignis');
  const climaxOk = LandMake.recordClimaxSceneWatched(scState, 'ch1_first_dawn');
  const endingOk = LandMake.recordEndingWatched(scState);
  const roadmapSvg = LandMake.buildSagaRoadmapSvg(scState);
  const compass = LandMake.getStoryCompass(scState);

  // Test Wildheart Fate Path % ATK & Boss DMG multiplier in getEffectiveHeroStats
  const wildState = LandMake.createInitialGameState();
  const baseWildStats = LandMake.getEffectiveHeroStats(wildState);
  LandMake.recordStoryChoice(wildState, 'ch1_first_dawn', 'ch1_courage');
  const activeWildStats = LandMake.getEffectiveHeroStats(wildState);
  const fateStatPerkOk = activeWildStats.totalAtk > baseWildStats.totalAtk && activeWildStats.storyChronicleBossDmgPct === 6;

  // Verify Save Schema v7 round-trip preserves all V2 storyChronicle fields
  const scSer = LandMake.serializeGameState(scState);
  const scDeser = LandMake.deserializeGameState(scSer, { silent: true });
  const scSaveOk = scDeser.ok &&
    scDeser.state.storyChronicle.claimedChapters.includes('ch1_first_dawn') &&
    scDeser.state.storyChronicle.unlockedChapters.includes('ch2_rose_anvil') &&
    scDeser.state.storyChronicle.fatePoints.dawnkeeper === 3 &&
    scDeser.state.storyChronicle.choices.ch1_first_dawn.choiceId === 'ch1_mercy' &&
    scDeser.state.storyChronicle.watchedSkits.includes('skit_first_kettle') &&
    scDeser.state.storyChronicle.watchedClimaxScenes.includes('ch1_first_dawn') &&
    scDeser.state.storyChronicle.confrontedBosses.includes('flame_abbot_ignis') &&
    scDeser.state.storyChronicle.endingWatched === true &&
    scDeser.state.storyChronicle.chronicleTimeline.length >= 3 &&
    scDeser.state.storyChronicle.activeTitle === 'Parchment Awakener';

  // Verify snapshot guidance transitions cleanly after watching Ch.1 & advancing to Ch.2
  const snapAfter = LandMake.getStoryProgressionSnapshot(scState);
  const snapOk = snap0.chapters.length === 7 &&
    snap0.totalSkits === 16 &&
    snap0.nextStep.kind === 'cutscene' &&
    snapAfter.currentChapter.id === 'ch2_rose_anvil' &&
    snapAfter.claimedCount === 1 &&
    snapAfter.watchedSkitsCount === 1 &&
    snapAfter.bossLog.length === 20 &&
    snapAfter.rankInfo.rank >= 2 &&
    snapAfter.nextStep.kind === 'cutscene';

  check(
    Boolean(SC) &&
      SC.CHAPTERS.length === 7 &&
      SC.CAMPFIRE_SKITS.length === 16 &&
      SC.CHRONICLE_RANKS.length === 6 &&
      SC.FATE_IDS.length === 4 &&
      all20BossDlgs &&
      choiceIdempotent &&
      syncRes.newlyReadyChapters.some((c) => c.id === 'ch1_first_dawn') &&
      ch1ClaimOk &&
      combatHpBlessingOk &&
      skitOk &&
      Boolean(cameoBeat && cameoBeat.text) &&
      confRes.ok && confRes.firstTime &&
      climaxOk && endingOk &&
      roadmapSvg.includes('saga-roadmap-svg') && roadmapSvg.includes('ch7_true_epilogue') &&
      Boolean(compass && compass.chapterId === 'ch2_rose_anvil' && compass.regionName) &&
      fateStatPerkOk &&
      scSaveOk &&
      snapOk,
    'story_chronicle_v2_7_chapters_16_skits_8_cameos_4_fates_endings_6_ranks_20_bosses_roadmap_compass_and_save_v7_roundtrip'
  );
}

console.log(`LOM_VERTICAL_SLICE_TESTS: ${passed} passed, 0 failed`);
