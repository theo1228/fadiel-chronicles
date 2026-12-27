# Legend of Mana–Inspired 2D/2.5D Action RPG — Vertical Slice Architecture

## 1. Design Goals & Tech Stack
- **Stack:** Modular ES6-compatible JavaScript + HTML5 2D Canvas + WebAudio API (zero external build step; runs directly from `index.html` over `file://` or any HTTP server, and executes headlessly in Node.js for automated logic verification).
- **Separation of Concerns:**
  - `src/data/combat_tuning.js` — Pure extracted helper module holding `COMBAT_TUNING`, `EQUIPABLE_ABILITIES` (all 9 abilities), `SPECIAL_TECHNIQUES` (including Multi-Ability Spark Chains), Z-lane hitbox math, attack phase specs (`startup`/`active`/`recovery`), drop magnet kinematics, rising pitch chime stepping, and Spark evaluation.
  - `src/data/world_scaling.js` — Pure extracted helper module for Distance-from-Home calculations, difficulty tier badges (`T1`–`T3`), tile modifier scaling, placement preview scaling, and Mana Instrument Spirit Coin harvesting.
  - `src/data/tempering_math.js` — Pure extracted helper module for 3-slot Mystic Card push-shift queue math, Secret Forge Synergy detection, elemental affinity/weakness multiplier summation, and elemental weakness/resistance damage (`0.78×` resist).
  - `src/engine/companion_sync.js` — Pure extracted helper module for companion stance normalization/cycling, Heavy Knockback & ST Sync Follow-Up eligibility/damage, and species-specific contextual combat barks.
  - `src/data/saga_expansion.js` — Grand Saga Expansion catalog adding 12 new Lands (24 total), 20 new episodic quests (31 total), 3 new Story Arcs (6 total), 6 new World Resonances (11 total), 12 new regular enemies + 5 new Multi-Phase Bosses (33 total), and the 8-Boss Mythic Coliseum Gauntlet (`mythic_boss_rush`).
  - `src/data/saga_epilogue.js` — Saga Epilogue Expansion filling all **36 tiles** of the 6×6 World Map (+12 Lands → **36 total**, 100% reachable from `apotheosis_of_mana_tree`), +24 Quests → **55 total**, +6 Story Arcs → **12 total**, +4 Secret Encounters → **10 total**, +7 World Resonances → **18 total**, +16 Enemies/Bosses → **49 total / 12 Multi-Phase Bosses**, and the **12-Boss Astral Pantheon Gauntlet** (`pantheon_boss_rush`).
  - `src/data/grand_chronicle.js` — Grand Chronicle Expansion bringing Fa'Diel Chronicles to **36 Lands**, **100 Reachable Quests**, **20 Story Arcs**, **26 World Resonances**, **16 Secret Encounters**, **65 Enemies / 20 Multi-Phase Bosses**, and the **20-Boss Eternal Pantheon Gauntlet** (`eternal_20_boss_rush`).
  - `src/data/dungeon_expeditions.js` — Multi-room expedition depth expander (`standard` 4 / `deep` 6 / `abyssal` 10 / `odyssey` 14 / `eternal` 20-room +350% loot), repeatable **World Tiers I–X** (`1.0×` → `15.0×` HP & rewards), **Lv.200 Hero**, **Lv.25 Mastery**, and infinite **World Cycle NG+**.
  - `src/data/weapon_styles.js` — Pure extracted Milestone 3 helper module for per-weapon Quick/Heavy frame data profiles, weapon-specific ST trees (`Blade Tempest`, `Skewer Comet`, `Whirlwind Kick`, `Meteor Upper`, `Moonbeam Arrow`, `Astral Sanctuary`, `Seismic Crush`), weapon-aware Spark evaluation, and Boss Phase 2/3 elemental shift profiles.
  - `src/data/home_workshops.js` — Pure extracted Milestone 3 helper module for Trent's 3-plot Seed Orchard (`round_seed`, `crooked_seed`, `spiny_seed`, `oblong_seed` → `Dialaurel`, `Spiny Carrot`, `Gold Clover`, `Bellgrapes`) and Monster Corral Pet Personality Raising (`aggressive`, `protective`, `lucky`).
  - `src/data/story_arcs.js` — Pure extracted Milestone 3 helper module grouping the 11 episodes into 3 Story Arcs with Arc Finale banners/epilogues and Mana/Resonance-gated Secret Encounters.
  - `src/data/instrument_magic.js` — Milestone 4 Combat Instrument Magic module: adds *Wisp's Chime* light beam, Spirit Coin tuning (`Lv.0–5`), Land Make room Spirit Mana scaling, harmonic WebAudio chord specs, and Boss elemental-weakness Break/Stagger math.
  - `src/data/golem_workshop.js` — Milestone 4 Clockwork Golem 3×3 Logic-Block Workshop: 6 Logic Blocks, orthogonal element-match & named Circuit Synergies (`Iron Bastion`, `Taunt Crusher`, `Prism Blitz`), live profile compiler, and Pet vs. Golem active ally toggle wired via `companion_sync.js`.
  - `src/data/new_game_plus.js` — Milestone 4 New Game+ Difficulty Modes (`normal`, `nightmare`, `no_future`), exclusive Mystic Card (`eternal_mana_sovereign`) & mastery badges, and explicit carry-over vs. 6×6 World Map reset rules.
  - `src/data/codex_data.js` — Milestone 4 pure view-model builders for the gamepad-friendly **Codex** (`ST Spark Tree` per weapon class with locked hints + `Bestiary` with elemental weaknesses, stagger tips, and drop tables).
  - `src/data/save_schema.js` — Pure extracted Milestone 4 helper module for versioned Save Schema v7 serialization, validation, legacy migration (v1–v6 → v7), graceful recovery, Base64/JSON code export/import, and `summarizeSavePayload()`.
  - `src/data/ring_ring_land.js` — **Ring Ring Land** pet expedition mini-game: 3 unlockable branching boards (`meadow_trail`, `cinder_circuit`, `mana_spire`), 3 movement cards/turn, round-by-round auto-battler `timeline`, `pathSteps` hop animation, `retreatExpedition()`, and `quickResolveExpedition()`.
  - `src/data/biome_audio.js` — **5 bespoke chamber-folk biome tracks** (`biome_desert`, `biome_snow`, `biome_beach`, `biome_mines`, `biome_observatory`), complete 36/36 `LAND_BIOME_MAP`, 8 procedural ambient SFX beds (`ambienceEnabled`), and 5 layered biome atmosphere particle profiles.
  - `src/data/forge_codex.js` — **8 active Forge Material Traits** (`iron`, `dior_wood`, `mythril`, `lorimar_iron`, `dragonbone`, `obsidian`, `alumina`, `adamantite`) + persisted **Forge Discovery Notebook** (`state.forgeCodex`) rewarding first-time Synergies (`+1 Spirit Coin`, `+25g`) and every 4 unique Material×Spirit recipes (`+1 ATK`, `+10 Max HP`, capped at 4 milestones).
  - `src/data/quest_flowchart.js` — Interactive **Story Arc & Quest Dependency Flowchart** (`20 Arcs / 100 Quests / Secret Encounters`), prerequisite artifact chips, 1-click Land/Satchel jump actions, and 7-day **Mana Day Weather** profiles for the 6×6 parchment map.
  - `src/data/world_events.js` — **Living 6×6 World Events**: deterministic Mana Calendar ecosystem scaling across placed Lands (6 Elemental **Shifting Mana Rifts** with mutators & Boss waves, **Wandering Caravan** with adjacent migration, discounted rare stock & Ambush Defense, **Elemental Ley-Line Surges** amplifying tile & neighbor Spirit Mana `+2` + `+40%` Loot + combat boons, Tomorrow's Forecast, and `3/6/12` permanent Chronicle Milestones).
  - `src/data/jumi_workshop.js` — **Jumi Gem-Core Workshop**: 6 Base Elemental Cores + 4 Mythic Hybrid Fused Cores (`Alexandrite`, `Twilight Opal`, `Sunburst Peridot`, `Tear of Jumi`) with Tier 1–3 Polishing, Tier-inheriting Facet Fusion, 2 Weapon + 2 Armor free-swap sockets, 6 cross-socket Named Jumi Resonance Sets (incl. *Sovereign Jumi Heart*), orbiting combat facets, cooldown-gated Combat Procs, Loadout Preset sync, and `4/8/12` Lapidary Almanac Milestones.
  - `src/data/hearth_kitchen.js` — **Storybook Hearth Kitchen & Feast System**: 10 Signature Fairytale Recipes spanning all 10 Orchard produce varieties (4 Everyday 3-battle Dishes + 6 Grand Hybrid 5-battle Feasts), Experimental Pot, Mana-Day ★ Masterpiece quality crits, Serve Now (Full Heal + Guest Bond XP + Pet Bond) & Bento Satchel, multi-battle Party Feast HUD pill, and `3/6/10` permanent Star Chef Milestones.
  - `src/data/mana_labyrinth.js` — **Branching Mana Tree Labyrinth**: 7-Tier visual branching SVG node-map roguelite expedition (Combat, Elite, Elemental Shrines, Peddler Camps, Cursed Relic Altars, Rest Sanctuaries, Tier-4 Guardian Mini-Boss & Tier-7 Astral Heart Final Boss) with persistent Run HP, 8 stackable Astral Boons, 6 risk-reward Cursed Relics, Safe Retreat/Defeat Petal banking, live combat HUD pill, and 6 permanent Lv.0–3 Astral Mastery nodes.
  - `src/data/weapon_awakening.js` — **Weapon Awakening Art Trees**: 6 Weapon Classes × 2 Specialization Paths × 3 Tiers (`36` nodes) with 1 Starter AP + Mastery AP (max 6/weapon), Free Respec, Tier-3 Evolved 3rd-Hit Combo Finishers, live `[Q]`/`[E]` hot-swap HUD sync, Loadout Preset A/B persistence, and `6/12/24` permanent Grand Arms Master Milestones.
  - `src/data/spirit_sanctuary.js` — **8-Spirit Resonance Sanctuary**: 4-Note harmonic call-and-response Spirit-Charming mini-game (Click / Keys `1–4` / Quick Harmonize), Lv.1–5 permanent passives for all 8 Mana Spirits, freely switchable Active Patron Spirit (`+35%` `[B]` Spirit Call & HUD pill), Harmonic Loom Spirit Coin weaving, and `12/24/40` Grand Mana Harmony Milestones (`+1` Home Spirit Mana at 40/40).
  - `src/data/grand_almanac.js` — **Grand Chronicle Unified Almanac v2**: 20 equal-weight gameplay pillar completion tracker (`0–100%`, 5% per pillar across every major system in Fa'Diel Chronicles) with category filters, 1-click deep modal jumps into all 20 hubs, and 5 claimable `25% / 50% / 75% / 90% / 100%` Grandmaster Crown Milestones (`👑 Eternal Crown`).
  - `src/data/guild_contracts.js` — **Guild Hall Elemental Boss Contracts**: 8 curated Mythic Boss hunts (6 single-element + 2 Apex 2-Boss Duos), 6 stackable Risk Affixes (`C`–`S+` Hunt Ranks), S/S+ Raid Trophies, 5 permanent Guild Hunter Ranks (`+ATK`, `+HP`, `+Boss DMG %`), and a 6-item cross-system Guild Quartermaster Exchange.
  - `src/data/pet_colosseum.js` — **Monster Corral Evolution & Pet Colosseum**: 12 collectible Legend of Mana monster species (6 elements × 2) with anti-duplicate Elemental Egg Incubation, 3-Stage Evolution (`Base → Ascended → Mythic Apex`), 4 interactive Pet Colosseum Cups (Tactical Stance Commands + Quick Resolve), Arena Medal Prize Shop, and permanent Breeder Almanac & Cup Ribbon Milestones.
  - `src/data/home_estate.js` — **Home Estate & Enchanted Furniture Diorama**: 6-slot interactive SVG Treehouse floorplan, 12 craftable furnishings across 4 styles (2pc/3pc Room Set Synergies), live Trophy Wall synced to Guild Trophies & Colosseum Ribbons, Daily Estate Hospitality Harvest, and 4/8/12 Master Decorator Milestones.
  - `src/data/arcana_grimoire.js` — **Mystic Arcana Card Grimoire & Tarot Foundry**: 18-card Tarot Album (12 classic Minor Arcana + 6 fusable Secret Legend of Mana Major Arcana), Rank I–III Card Evolution, 2-slot Active Tarot Blessing Deck with live 2.5D combat procs (`Phoenix Rebirth`, `Jester Crit ST`, `Bastion Shockwave`, `Radiant Grace`, `Arcane Echo`, `Dragonic Surge`), and 4 permanent Album Milestones.
  - `src/data/skyship_fleet.js` — **SS Buccaneer Skyship & Airship Expeditions**: 3 unlockable storybook airships, shared Hull/Sails/Cannons Lv.1–5 upgrades, interactive SVG Horizon Star-Chart across 6 uncharted routes with 2-choice Captain Decisions + Quick Sail, Opening Sky-Barrage Boss Stagger, and 4 permanent Sky Admiral Ranks.
  - `src/data/alchemy_satchel.js` — **Alchemical Combat Potion Belt & Mythic Relic Awakening**: 6 brewable active Combat Elixirs & Bombs usable mid-battle via `[5]`, Mythic `Lv.1–3` Relic Awakening for all 6 Relics, and 3 permanent Master Alchemist Milestones (`6/15/30` brewed, up to `+50%` Elixir Potency).
  - `src/data/village_theater.js` — **Living Home Village & Cactus Storybook Theater**: 12 iconic townfolk with deterministic 3-per-Mana-Day visits, Daily Chats, Favor Exchanges, Lv.1–5 Friendship Hearts, Active Townfolk Combat Blessings, 6/18/36 Village Harmony Milestones, and a dual Storybook Replay Theater for all 100 Cactus Poems & 35 Crossroads episodes.
  - `src/data/concert_hall.js` — **Fa'Diel Grand Concert Hall & Custom Melody Sequencer**: interactive 8-step × 5-note Chamber Sequencer across all 6 Mana Instruments with 3 presets & live WebAudio playback, 5 Storybook Concert Pieces unlocking Active Encore Combat Buffs, and 3/8/15 permanent Maestro Milestones.
  - `src/data/star_forge.js` — **Celestial Star-Forge & 6 Legendary Named Weapons**: 6 iconic Legend of Mana Legendary Weapons (1 per weapon class: *Mana Blade*, *Gungnir*, *Mjolnir*, *Artemis Bow*, *Dragon Claws*, *Caduceus*), `★1 → ★3` Star-Infusion refinement, live 2.5D combat passives syncing on `[Q]`/`[E]` hot-swap, and 1/3/6 permanent Star-Forge Mastery Milestones.
  - `src/data/hall_of_fame.js` — **Combat Hall of Fame & Custom Boss Arena Sandbox**: permanent lifetime combat telemetry, 8 unlockable Hero Mastery Titles with equippable passive Flair Auras, and a Custom Boss Arena Sandbox (any of 20 Bosses + 6 Stages + 6 Weathers + Infinite ST / No-KO Practice / 1.5× Mythic Sparring).
  - `src/data/story_guests.js` — 8 recruitable Story Guests with unique Dual-Tech Unite Arts and Sync Follow-Ups.
  - `src/data/fairytale_chronicles.js` — Narrative completion module providing 35/35 playable Land 2-choice `STORYBOOK_EVENTS` and 100/100 Quest `CACTUS_POEMS`.
  - `src/engine/asset_loader.js` — Pure extracted Milestone 4 `AssetLoader` class & singleton with zero-breakage procedural fallbacks for optional backgrounds, portraits, sprites, and audio tracks.
  - `src/data/schemas.js` — Immutable content catalogs (Artifacts, Quests, Enemies, Materials, Essences); re-exports `COMBAT_TUNING`, `EQUIPABLE_ABILITIES`, and `SPECIAL_TECHNIQUES` from `combat_tuning.js`.
  - `src/data/land_make.js` — Pure simulation state for the **6×6 World Grid**, **Elemental Mana Propagation**, **Quest Trigger Evaluation**, and **Weapon Tempering**.
  - `src/engine/combat_25d.js` — Deterministic fixed-timestep **2.5D side-scrolling combat simulation** (`x` horizontal, `z` depth plane, `y` elevation), completely decoupled from rendering.
  - `src/engine/renderer.js` — Hand-painted **storybook watercolor** Canvas renderer (translucent pigment washes, parchment grain, dappled light shafts, Y-sorted 2.5D sprites, squash-and-stretch, hitstop, bouncing damage numbers).
  - `src/engine/audio.js` — Procedural harp, flute, chime, and impact WebAudio synthesizer.
  - `src/main.js` & `index.html` — High-level UI & screen coordinator (`OVERWORLD` ↔ `HOME_HUB` ↔ `COMBAT` ↔ `STORY_CARD`).

---

## 2. Core Data Schemas (JSON-Compatible)

### 2.1 Artifact Schema
Each Artifact manifests a physical Land on the 6×6 grid and radiates Elemental Mana to itself and adjacent tiles.

```json
{
  "id": "mossy_stone",
  "name": "Mossy Stone",
  "landName": "Whispering Woods",
  "landType": "dungeon",
  "icon": "🌿",
  "primaryElement": "earth",
  "baseMana": { "earth": 3, "fire": 0, "water": 1, "wind": 2, "light": 1, "dark": 0 },
  "radiation": { "earth": 2, "water": 1, "wind": 1 },
  "encounterId": "whispering_woods_glade",
  "palette": {
    "sky": "#d9f0d8",
    "washA": "#78b88a",
    "washB": "#f4d78c",
    "ground": "#6e9e63"
  },
  "flavor": "A warm stone braided with singing ferns. Dewdrops whisper old riddles inside."
}
```

### 2.2 6×6 World Map Grid & Mana Propagation Schema
Each cell `(col, row)` in `grid[6][6]` stores:

```json
{
  "col": 2,
  "row": 2,
  "artifactId": "mossy_stone",
  "cleared": false,
  "mana": { "earth": 4, "fire": 0, "water": 2, "wind": 2, "light": 2, "dark": 0 },
  "modifiers": {
    "dominantElement": "earth",
    "enemyHpMult": 1.12,
    "lootBonusPct": 24,
    "dangerTier": 2
  }
}
```

**Mana Propagation Rules (`recalculateMana()`):**
1. Every tile starts at `{ earth: 0, fire: 0, water: 0, wind: 0, light: 0, dark: 0 }`.
2. Each placed Artifact contributes its `baseMana` to its own tile.
3. Each placed Artifact radiates its `radiation` values to all 4 orthogonal neighbors (`(col±1, row)` and `(col, row±1)`), clamped to `[0, 5]`.
4. **Dynamic Gameplay Coupling:**
   - Total tile Mana (`sum`) scales `lootBonusPct = sum * 4%` and `enemyHpMult = 1.0 + max(0, sum - 4) * 0.04`.
   - High Fire/Dark Mana increases enemy aggression; high Earth/Water/Light Mana increases Essence drop rates and unlocks elemental side-quests.

### 2.3 Episodic Nonlinear Quest Schema
Quests are self-contained fairytales that activate dynamically based on map state rather than a linear chapter counter.

```json
{
  "id": "teapots_lost_whistle",
  "title": "The Teapot's Lost Whistle",
  "arc": "Whimsical Folktale",
  "npcName": "Sir Kettleton",
  "npcRole": "Dramatic Talking Teapot",
  "trigger": {
    "requiredArtifacts": ["mailbox", "mossy_stone"],
    "minElementOnLand": { "landArtifact": "mossy_stone", "element": "earth", "level": 3 }
  },
  "targetArtifactId": "mossy_stone",
  "introLine": "Hark, noble traveler! Those bouncy Bramble Slimes pinched my brass whistle! How shall I boil dramatic tea without a proper shriek?!",
  "outroLine": "Fweet-fweet! My glorious whistle sings again! Pray take this Flame Crystal—it kept my saucer toasty!",
  "rewards": {
    "artifactId": "flame_crystal",
    "materials": { "moss_fiber": 2 },
    "essences": { "earth": 2, "light": 1 },
    "gold": 45
  }
}
```

### 2.4 2.5D Combat & Weapon Tempering Schemas
- **2.5D Coordinate Space:** Entities live in `(x, z, y)`:
  - `x`: side-scrolling horizontal axis (`[52, 908]`)
  - `z`: depth axis across the walkable lane (`[270, 442]`) — determines draw order and hitbox depth tolerance (`|dz| <= 30px`)
  - `y`: elevation above the ground shadow (`y >= 0`) for hops, launches, and bouncing crystal drops
- **Weapon State:**
  - `baseAtk`, `temperLevel`, `infusedElement`, `history[]` — tempering consumes 1 Monster Material + 1 Elemental Essence at the Home Hub anvil to boost attack power and coat weapon slashes in elemental effects (Burn / Chill / Stun / Leech / Radiant Crit).

---

## 3. Vertical Slice Playable Loop
1. **Overworld (6×6 Land Make):** Place starter **Mailbox (Home)** on any tile → adjacent tiles glow → place **Mossy Stone (Whispering Woods)** next to Home → watch Earth/Water/Wind/Light Mana radiate across tiles and trigger *"The Teapot's Lost Whistle"*.
2. **Home Hub:** Click **Home** to rest, read Sir Kettleton's quest in the **Journal**, and **Temper** your blade with dropped materials & essences.
3. **2.5D Real-Time Combat:** Click **Whispering Woods** → side-scrolling 2.5D arena with **Light/Heavy combos, Dash, Guard/Parry, Special Technique gauge**, **Mochi the AI Rabite companion**, and **Bramble Slimes** (plus **Cinder Imps** once you unlock & place Cinder Market).
4. **Reward & Expansion:** Win the encounter → earn the **Flame Crystal Artifact** + Materials/Essences → return to the 6×6 Overworld → place **Cinder Market** next to your lands and watch Fire Mana transform neighboring tiles!

---

## 4. Implemented Expansions (Steps 2–5)
- **Step 2 (Storybook Expansion):** 3-Slot Mystic Tempering Card push-shift queue, 4 playable Mana Instruments (`[I]`), 7-Day Fa'Diel Mana Calendar, `localStorage` Save/Load, and multi-phase Boss **Lord Brambelot**.
- **Step 3 (Corral, Golem & Bazaar):** Monster Egg Hatchery (`Rabite`, `Polter Box`, `Baby Land Dragon`), Trent's Orchard ripening & Pet feeding (`Lv.1–10`), Clockwork Golem Workshop (`Brass → Mythril → Adamant` with `Striker`/`Guardian`/`Laser` Logic Blocks), live **Synchro Link** aura, Peddler Pip's Bazaar, NPC banter, and procedural WebAudio BGM sequencer.
- **Step 4 (Mana Tree Finale & World Mastery):** Expanded to **9 Artifacts & 8 Folktales** (adding *Lumina Sanctuary*, *Duma Dunes*, and *Sanctuary of Mana* with 3-phase finale boss **Arch-Dragon Aurelion**), **6 Weapon Classes** (`Sword`, `Spear`, `Hammer`, `Spirit Bow`, `Starlight Gloves`, `Mana Staff`) with mid-combat `[Q]`/`[E]` hot-swapping, **3 World Resonances**, Combo Style Rank meter, Full Lil' Sprout Diary reader, and **No Future Mode** (`1.6×` enemy scaling, `2×` Gold).
- **Step 5 (Relics, Ring Menu, 2P Co-Op & Coliseum):** 4 forgeable Workshop Relics (`Faerie Bell`, `Mirror Charm`, `Dragon Pendant`, `Ring of Mana`), classic `[Tab]` **Mana Ring Menu** pause overlay with `[H]` Orchard Fruit emergency heal, drop-in local **2P Co-Op ("Lumi")**, **Sir Kettleton's 3-Wave Boss Rush Coliseum** with speedrun timer, and an **Illustrated Bestiary**.
- **Step 6 (Complete Storybook Edition):** Expanded to **12 Artifacts, 11 Folktales & 5 World Resonances** (*S.S. Buccaneer*, *Junkyard of Echoes*, and *Jumi Starlight Core* featuring 3-phase blink superboss **Elazul's Shadow**), **Lv.5+ Pet Evolution** (`King Rabite`, `Gilded Emperor Chest`, `Solar Wyrm`), **2 New Relics** (`Corsair's Lucky Coin`, `Jumi Tear Core`), **HTML5 Gamepad API** support, a mobile/tablet **Touch Arcade Pad**, and an **Illustrated Storybook Title Screen**.
- **Step 7 (Spirits, Dual-Tech Unite Arts & Trophies):** Hovering **Elemental Mana Spirits** charmable with `[I]` Mana Instruments for **Spirit Coins**, a Home **Elemental Spirit Altar** with stackable permanent blessings (`Spirit Vigor`, `Spirit Might`, `Spirit Fortune`), **5 Synchro Dual-Tech Unite Arts** (`[R]` at 60% ST), a **10-Trophy Achievement Shelf**, and base64 **Shareable Storybook Save Codes** (`Export/Import`).
- **Step 8 (Endless Spire, Mastery & Wardrobe):** **Weapon Mastery Lv.1–5** per weapon class (`+2 ATK & +5% ST` per rank), the infinite scaling **Endless Mana Spire** (bosses every 3rd floor, mid-floor healing, banked spoils on retreat/defeat), **5 Hero Wardrobe Outfits**, **Sir Kettleton's Musical Jukebox**, and **12 Achievements**.
- **Step 9 (Hand-Painted Storybook Art & Full Orchestral Score):** **20 hand-painted 1990s JRPG gouache & watercolor assets** (6 `960×480` biome stages, floating castle diorama, Hero Concept Sheet & Portrait, 3 Monster Manual portraits for Mossy Teacup Spirit, Lord Brambelot & Arch-Dragon Aurelion, and 8 sliced `128×128` Artifact medallions covering all 12 Lands), an interactive **🎨 Storybook Art Gallery** modal, painted **Boss Portrait Medallions** on the Boss HP bar, and **7 full multi-voice orchestral WebAudio themes** with Concert Hall Reverb & dialogue ducking.
- **Step 10 (Dynamic Mana Weather, Weapon Naming & Town Noticeboard):** 6 live atmospheric **Elemental Mana Weather** particle systems & combat boons driven by 6×6 Land-Make radiation, **Custom Blacksmith Weapon Naming**, **Sir Kettleton's Town Noticeboard** (4 claimable fairytale errands), and a **Post-Battle Performance Recap** telemetry card.
- **Step 11 (Pet Bond, Glowing Resonances, NG+ Prestige & Audio Mixer):** **Pet Naming & 5-Heart Bond System** scaling Synchro Link up to `+25% ATK / +30% ST`, glowing golden **Resonant Land highlights** on the 6×6 map, **New Game+ Storybook Prestige** (fresh 6×6 map keeping gear/pets/relics/trophies), perceptual squared **Music & SFX volume sliders**, and an in-game **❓ Adventurer's Guide**.
- **Step 12 (Secret Forge Synergies, Arena Mana Berries, Lucky Crits & Auto-Save):** 3 discoverable **2-Card Mystic Forge Synergies** (`Faerie Canopy`, `Crimson Fang`, `Astral Choir`), interactive **Arena Mana Berries** (`+20 HP & +25 ST`), **Lucky Critical Strikes (`1.5× DMG`)**, **Golem Naming & Tier-3 Overdrive (`+25%` faster attacks + aura)**, and seamless automatic `localStorage` Auto-Save.
- **Step 13 (Hero RPG Leveling, Elemental Weakness Wheel, Quick-Travel & Photo Mode):** **Hero Leveling (`Lv.1 → Lv.20`, `+6 Max HP & +1 ATK` per level)** with combat XP drops, **Elemental Counter Wheel** (`Fire ↔ Water`, `Earth ↔ Wind`, `Light ↔ Dark` for `+25% WEAKNESS!` hits), an **Overworld Quick-Travel Strip**, and a **📸 Combat Photo Snapshot** postcard exporter.
- **Step 14 (Sparring Dojo, 3rd-Hit Finisher Bursts & Quickstart README):** **Home Treehouse Sparring Grounds** featuring indestructible training dummy **Sir Strawsworth** with a live **DPS & Peak Hit Meter** (starts at `100% ST`), expanded **3rd-Hit Combo Finisher** elemental bursts, **Tomorrow's Mana Day preview** on Rest, and a complete `README.md`.

---

## 5. Milestone 1 — Tactile *Legend of Mana* Combat, Drops & Ability-to-ST Spark Architecture

### 5.1 Centralized Combat Tuning (`src/data/combat_tuning.js`, re-exported via `Schemas.COMBAT_TUNING`)
All core combat frame windows, hitstop durations, knockbacks, drop physics, Z-lane hitbox checks, and single/multi-ability Spark evaluation live as pure functions in `src/data/combat_tuning.js` (and are re-exported on `Schemas` for backward compatibility):
- **Z-Axis Lane Tolerance:** `zLaneTolerance: 26` px (`ARENA.depthHitTol`), mirrored visually by the turquoise Nearest-Target Z-Alignment Reticle and Hero shadow guide ticks in `renderer.js`.
- **Quick 3-Hit Combo:** Explicit `startup (0.025s) → active (0.115s) → recovery (0.08s / 0.14s finisher)` state machine with `3 frames` (`0.050s`) impact hitstop and `130` knockback.
- **Heavy Attack:** Telegraphed `startup (0.12s) → active (0.14s, forward lunge +28px) → recovery (0.16s)` state machine with `5 frames` (`0.083s`) hitstop, directional camera shake, `265` knockback, and `+22` Boss Guard-Break stagger.
- **Physical Drops:** `xpCrystalMagnetRadius: 122`, `coinMagnetRadius: 110`, `bounceGravity: 540`, `bounceRestitution: 0.48`, and `risingPitchWindowSec: 2.2` for consecutive pentatonic pickup chimes (`audio.playCrystal(pitchStep)`).

### 5.2 Equipable Abilities & Mid-Combat "Spark!" ST State Machine
- **4 Equipable Abilities (`Schemas.EQUIPABLE_ABILITIES`):**
  1. **Lunge (`Space` / `1` / Gamepad `B`)**: Forward burst dash with Shadowstep dodge bonus.
  2. **Backflip (`N` / `2` / Gamepad `LB+B`)**: Acrobatic evasive somersault with extended `0.36s` i-frames.
  3. **Guard (`L` / `3` / Gamepad `LB`)**: Defensive brace & golden Perfect Parry counter.
  4. **Jump (`M` / `4` / Gamepad `LB+A`)**: Vertical leap (`vy: 345`) that evades grounded sweeps and enables aerial plunges.
- **Mid-Combat Sparking (`Combat25D.recordAbilityUse`):**
  - Hero persists `abilitySlots`, `abilityUses`, `unlockedSTs`, and `activeSTId` across battles and saves.
  - Reaching an ST's `unlockReq` (`3` uses of `lunge → Rising Crush`, `backflip → Crescent Moon`, `guard → Aegis Counter`, `jump → Sky Plunge`) sparks the technique immediately mid-fight with `+35 ST`, a golden 💡 lightbulb burst, `audio.playSpark()`, and a celebratory banner.
  - Press `U` / `RB` at `100% ST` to execute the active Special Technique with `0.72s` invulnerability, and `C` (or the HUD button) to cycle between Weapon Default ST and Sparked STs.

### 5.3 Visual & Audio Feedback Pipeline
- **`src/engine/sprites_lom.js`**: Articulated *Legend of Mana* chibi-heroic Hero (all 6 visible held weapons, 5 outfits, Heavy wind-up, Backflip spin, Jump, Spark lightbulb), P2 Lumi, 3 Monster Corral Pets, Clockwork Golem, 6 Elemental Mana Spirits, and all 12 bespoke Enemies & Bosses.
- **`src/engine/renderer.js`**: Strict foot-position (`z`) sorting across all actors, props, chests, bouncing **XP Crystals**, and spinning **Lucre Coins**; directional trauma screen shake; hitstop impact flash; ST Callout & Spark pop-up banners; and bottom-left 4-Slot Ability HUD strip showing live cooldowns and Spark progress.

---

## 6. Milestone 2 — 8-Spirit Mana, Distance Scaling, Companion AI & Multi-Room Dungeons

### 6.1 8 Mana Spirits & Distance-from-Home Scaling (`schemas.js`, `src/data/world_scaling.js` & `land_make.js`)
- Every grid tile tracks both legacy 6-element `tile.mana` and the authentic **8 Mana Spirits** (`tile.spirits`: `wisp`, `shade`, `dryad`, `aura`, `sala`, `gnome`, `jinn`, `undine`), propagated orthogonally from each Artifact's `ARTIFACT_SPIRIT_PROFILES` entry.
- `WorldScaling.getDistanceFromHome(placedArtifacts, col, row)` (wrapped by `LandMake.getDistanceFromHome`) and `WorldScaling.computeTileModifiers()` compute Manhattan grid distance from the `mailbox` (Home) tile and drive:
  - `enemyLevel = 1 + dist * 2`
  - `enemyHpMult` (base Mana scaling × `1.0 + max(0, dist - 1) * 0.14`)
  - `aggressionMult` (`1.0 + dist * 0.08 + (sala + shade) * 0.02`, accelerating enemy speed & shortening wind-up frames)
  - `rareDropBonusPct` (`dist * 12 + (aura + shade) * 4`, awarding frontier bonus Material drops)
  - Difficulty tier labels (`T1` Gentle / `T2` Frontier / `T3` Abyssal), surfaced directly on placeable empty tiles in the Land Make map preview.
- Mana Instruments (`[I]`) use `WorldScaling.computeSpiritCoinHarvest()` to award `1` Spirit Coin (`2` on high-Mana `totalMana >= 8` tiles) when charming hovering Spirits, or coax `1` ambient Spirit Coin per room on `totalMana >= 6` tiles.
- `TemperingMath` (`src/data/tempering_math.js`) powers the 3-slot push-shift Mystic Card queue, supporting **Gold (`25g`)**, **Material**, or **1 Spirit Coin** tempering. All 6 elements are represented (including `ocean_spirit` for Water); tempering with a Spirit Coin or Material (or slotting onto a neutral weapon) shifts weapon elemental affinity and stacks matching-element weakness multipliers (up to `1.65×`), while Gold slotting preserves an existing anvil Essence infusion. Also preserves `0.78×` elemental resistance when weapon and enemy elements match.
- `WatercolorRenderer.applyOverworldManaVisual(cell, tile)` surfaces each Land's dominant 8-Spirit icon & `Lv.X` badge directly on the 6×6 World Map, while combat rooms apply the tile's dominant spirit ambient watercolor tint and subtle room boons (`Dryad` vitality, `Jinn` speed, `Aura` Lucre bonus, etc.).

### 6.2 Upgraded 2.5D AI Companion & Sync Follow-Ups (`src/engine/companion_sync.js`, `combat_25d.js` & `sprites_lom.js`)
- Cycleable stances (`[T]` / Gamepad R-Stick Down / `setAllyStance`):
  - **⚔ Aggressive (`assault`)**: Flanks on the opposite X-side of the target from the Hero and dashes in for `+35%` (`+45%` in Aggressive) **Sync Follow-Up** combo strikes on Hero-launched/knocked-back foes.
  - **🛡 Defensive (`guard`)**: Stays tightly beside the Hero for Synchro Link + HP regen and intercepts lunging enemies with stun tackles.
  - **✨ Support (`looter`)**: Sweeps wide for XP Crystals/Lucre Coins and casts periodic `+10 HP & +8 ST` Support Cheers.
- Hero **Heavy Attacks** open a `1.4s` `companionSyncWindow` and **Special Techniques** immediately trigger `_triggerCompanionSyncFollowUp('special_tech')`, displaying species-specific contextual combat barks (`Rabite`, `Polter Box`, `Land Dragon`) via `CompanionSync.getSyncFollowUpBark()`.
- Companion now tracks `hp`/`maxHp` with a downed state (`💫 REVIVE`)—players revive downed companions by standing nearby for `1.2s`, eating Orchard Fruit (`[H]`), or playing Undine's Harp (`[I]`).

### 6.3 Multi-Room Linked Dungeons & Quest Framing (`combat_25d.js`, `renderer.js`, `main.js`)
- Live dungeon runs pass `multiRoom: true` and Quest metadata (`questTitle`, `questNpc`, `questPortrait`), opening Room 1 with an illustrated **"📜 STORYBOOK QUEST START"** scroll banner.
- Clearing non-final rooms opens a glowing right-edge directional exit portal (**`GO ▶▶ ROOM X/Y`**); walking into `x >= 835` transitions cleanly into the next room, and clearing the final room triggers the **"★ QUEST COMPLETE: [Title]!"** fanfare modal awarding the next Artifact.

---

## 7. Milestone 3 — Weapon Styles, Seed Orchard, Pet Personalities, Story Arcs & Boss Phase Shifts
- **Weapon-Specific Combat Styles & ST Trees (`src/data/weapon_styles.js`):** Each weapon class (`sword`, `spear`, `hammer`, `bow`, `gloves`, `staff`) applies distinct Quick/Heavy frame multipliers and stun bonuses, plus 2–3 weapon-specific Sparkable STs (`Blade Tempest`, `Skewer Comet`, `Whirlwind Kick`, `Meteor Upper`, `Moonbeam Arrow`, `Astral Sanctuary`, `Seismic Crush`) wired through `CombatTuning.evaluateAbilitySpark()`.
- **Trent's Seed Orchard & Pet Personality Raising (`src/data/home_workshops.js`):** Plant dropped seeds in 3 Orchard plots; each completed dungeon advances growth by 1 stage and yields Produce (`Dialaurel`, `Spiny Carrot`, `Gold Clover`, `Bellgrapes`). Feeding Produce permanently raises Pet Personality traits (`aggressive`, `protective`, `lucky`) and `traitBonuses`, scaling `CompanionSync.computeSyncFollowUpDamage()` and encounter gold rewards.
- **3 Interwoven Story Arcs & Secret Encounters (`src/data/story_arcs.js`):** Groups all 11 nonlinear episodes into *Faerie & Rose Folktales*, *Jumi Starlight & Mana Finale*, and *Corsair & Clockwork Voyages*, surfacing progress in the Quest Journal, awarding Arc Finale gold/seeds + epilogue banners on completion, and unlocking Resonance/Mana-gated Secret Encounters (`Prismatic Mana Convergence`, `Clockwork Hearth Nexus`).
- **Boss Phase 2 Elemental Shifts & Z-Lane Telegraphs (`weapon_styles.js`, `combat_25d.js`, `renderer.js`):** `Lord Brambelot` (`dark → fire`), `Elazul's Shadow` (`light → dark → light`), and `Arch-Dragon Aurelion` (`light → wind → fire`) shift elements on Phase transitions with elemental banners/bursts, increased stagger on countered-element hits (`+18`), and ground-projected Z-lane telegraph corridors tinted by the boss's active element.
- **8-Spirit Blacksmithing & 4+4 Deck:** 5 classic *Legend of Mana* materials (`Iron`, `Dior Wood`, `Mythril`, `Lorimar Iron`, `Dragonbone`) infused with the 8 Mana Spirits evolve weapon ATK, visual blade aura tiers, armor DEF/Max HP, and elemental damage resistances alongside 9 equipable abilities and branching multi-room dungeons.

---

## 8. Milestone 4 — Persistence, Asset Pipeline & Storybook Polish

### 8.1 Versioned `localStorage` Save-Data Schema (`SAVE_SCHEMA_VERSION = 7`)
- **Storage Keys:**
  - Main Save: `fadiel_chronicles_save_v8` (defined as `Schemas.SAVE_STORAGE_KEY`)
  - Audio Settings: `fadiel_audio_settings_v1` (defined as `Schemas.AUDIO_SETTINGS_KEY`, stores `{ masterVolume, musicVolume, sfxVolume, muted }`)
- **Helpers (`src/data/save_schema.js`, wrapped by `Schemas` & `LandMake`):**
  - `serializeGameState(state)` — stamps `schemaVersion: SAVE_SCHEMA_VERSION` and `savedAt` ISO timestamp, returning a formatted JSON string.
  - `deserializeGameState(raw)` — validates JSON structure, grid integrity (`6×6`), and `schemaVersion`; normalizes `corral.companionStance` cleanly (`assault` / `guard` / `looter`, preserving Support stance across reloads!). Returns `{ ok, state, recovered, migrated, fromVersion, reason }`.
  - `summarizeSavePayload(raw, maxSchemaVersion)` — lightweight summary validator shared in parity with `src/components/FaDielView.tsx`'s `readFaDielSaveSummary()` (reads top-level `gold` with fallback to `hero.gold`, validates 6×6 grid, and rejects future `schemaVersion > 7`).
    - **Legacy saves (`schemaVersion < 7` or unversioned):** Automatically migrated in-place (`migrated: true`) with backfilled `abilitySlots`, `stSlots`, `armor`, `corral.companionStance`, `feelSettings`, `storyGuests`, and recalculated 8-Spirit Mana propagation.
    - **Corrupted JSON, malformed grids, or unsupported future versions:** Logs a `console.warn` and falls back to a fresh initial state (`ok: false, recovered: true`) so the game never crashes.
- **Persisted State Snapshot:**
  ```json
  {
    "schemaVersion": 7,
    "savedAt": "2026-12-16T18:00:00.000Z",
    "grid": "6x6 tiles (artifactId, cleared, mana, spirits[8], modifiers)",
    "inventoryArtifacts": ["..."],
    "hero": {
      "level": 1, "xp": 0, "hp": 100, "maxHp": 100, "baseAtk": 14,
      "abilitySlots": ["lunge", "backflip", "guard", "jump"],
      "abilityUses": {}, "unlockedSTs": [], "stSlots": [null, null, null, null],
      "weapon": { "id": "sword", "materialId": "iron", "spiritInfusions": {}, "temperLevel": 0, "infusedElement": "none" },
      "armor": { "name": "Traveler Tunic", "materialId": "iron", "def": 2, "hpBonus": 0, "spiritInfusions": {} }
    },
    "gold": 50,
    "corral": { "activeSpecies": "rabite", "petLevel": 1, "petBond": 1, "customPetName": "", "companionStance": "assault", "eggs": 1 },
    "completedQuests": [],
    "diary": ["..."],
    "feelSettings": { "shakeIntensity": "normal", "reducedFlash": false }
  }
  ```
- **Auto-Save Triggers:** Automatically writes to `localStorage` when returning to the **Home Hub**, finishing **Weapon Tempering / 8-Spirit Forging**, or completing a **Quest / Combat Victory**.
- **Title Screen & Pause Menu Controls:** Title screen displays **Continue** only when `deserializeGameState(localStorage.getItem(SAVE_STORAGE_KEY)).ok` is `true`, alongside **New Adventure**. The Pause / Settings overlay (`Esc` / Gamepad `Start`) exposes **Save Now**, **Export JSON**, **Download `.json`**, **Import JSON**, and two-click **Reset Save**.

### 8.2 Asset Manifest, Preloader & `assets/` Drop-In Naming Convention
`LOM.AssetLoader` (`src/engine/asset_loader.js`, re-exported via `src/engine/sprites_lom.js`) preloads `Schemas.ASSET_MANIFEST` on startup with a storybook progress bar and enforces the **Zero-Breakage Procedural Fallback Rule**: any missing or failed image/audio file resolves cleanly as `{ status: 'fallback', fallback: true }` and seamlessly uses the built-in procedural watercolor Canvas renderer and Web Audio synth.

Dropping files into `/public/fadiel/assets/` automatically activates them without code edits:

| Asset Category | Drop-In Path & Naming Convention | Procedural Fallback |
| :--- | :--- | :--- |
| **Zone Backgrounds** | `assets/backgrounds/<land_slug>.jpg` (e.g., `whispering_woods.jpg`, `home_hub.jpg`, `thornspire_boss.jpg`, `cinder_market.jpg`, `lumina_sanctuary.jpg`, `duma_dunes.jpg`, `mana_sanctuary.jpg`) | Layered watercolor washes, light shafts & hand-inked silhouettes |
| **Character & Storyteller Portraits** | `assets/characters/<id>.jpg` (e.g., `hero_portrait.jpg`, `lord_brambelot.jpg`, `sir_kettleton.jpg`, `pet_rabite.jpg`) | Stylized storybook portrait badges |
| **Artifact Icons** | `assets/icons/<artifact_id>.jpg` (128×128 medallions) | Emoji & parchment rune tokens |
| **Optional Sprite Overrides** | `assets/sprites/hero.png`, `assets/sprites/enemy_<type>.png` (e.g., `enemy_bramble_slime.png`, `enemy_cinder_imp.png`), `assets/sprites/boss_<type>.png` (e.g., `boss_lord_brambelot.png`) | Articulated Legend of Mana procedural vector/watercolor sprites |
| **Optional BGM Tracks** | `assets/audio/bgm_overworld.ogg` (or `.mp3`), `assets/audio/bgm_town.ogg`, `assets/audio/bgm_combat.ogg`, `assets/audio/bgm_boss.ogg` | Multi-voice chamber-orchestra Web Audio synthesizer with 4-state crossfades |
| **Optional SFX Clips** | `assets/audio/sfx_hit.ogg`, `assets/audio/sfx_parry.ogg`, `assets/audio/sfx_spark.ogg`, `assets/audio/sfx_victory.ogg` (`.ogg` or `.mp3`) | Procedural Web Audio chimes, harp glissandos & impact cues |

### 8.3 Dynamic BGM Crossfade, Storybook Polish & Pause/Settings Overlay
- **4-State Dynamic BGM Crossfading (`src/engine/audio.js`):** `audio.crossfadeBgm(mode, durationSec)` smoothly dips and rises a dedicated `musicCrossfadeBus` gain node across *Overworld Map* (`overworld`), *Home Hub Waltz* (`town`), *Dungeon Exploration* (`combat`), and *Boss Battle* (`boss`), unlocking cleanly on the first `pointerdown` or `keydown` gesture.
- **Storybook Juice (`renderer.js`, `combat_25d.js`, `main.js`):** Parchment-fade screen transitions, iris-wipe dungeon room transitions (soft sepia fade when `reducedFlash` is enabled), color-coded bouncing damage numbers (`normal` white `#fffdf5`, `weakness` large gold `#ffd166`, `resisted` muted gray `#b0b8c1`, `heal` emerald `#4ade80`), zone-specific ambient particles (falling town petals, drifting golden mana motes, rising boss embers), and soft storybook vignette framing.
- **Pause / Settings Overlay (`gamepad_ui.js`, `index.html`, `main.js`):** Accessible via `Esc`, header `⚙ Pause`, or Gamepad `Start`; freezes combat cleanly while open, persists Master/Music/SFX volume + Mute to `localStorage`, and dynamically displays Keyboard or Gamepad (Xbox/PlayStation/Nintendo) controls based on the last used input device.
- **Home Hub Master Wing Bar (`src/data/home_wings.js`, `index.html`, `src/main.js`):** Pure UMD metadata module (`LOM.HomeWings`) partitioning all 42 Hearth buttons into **4 always-pinned Core Quick-Actions** (`#home-core-actions`) + **38 Wing-categorized facilities** across 5 instant filter tabs (`all`, `arenas`, `forge`, `estate`, `modes`), persisting the active Wing in `fadiel_home_wing_v1`, computing zero-mutation actionable `★` notification pips via `computeWingBadges(state, deps)`, and hiding filtered buttons via `.wing-hidden` so `GamepadUI` spatial focus skips them cleanly while `selectHomeWing()` preserves focus.
- **Fa'Diel Fishing Pier & River Catch Almanac (`src/data/fishing_pier.js`, `src/data/save_schema.js`, `src/data/land_make.js`, `src/engine/combat_25d.js`, `src/engine/renderer.js`, `src/engine/audio.js`):** Pure UMD module (`LOM.FishingPier`) providing 4 waters, 4 cross-system bait tiers (Orchard Produce, Spot Essences, Hearth Pantry Spices/Gold), 12 species (incl. 2 Legendary Leviathans) with Crown Size tracking, `evaluateCastTiming()` sweet-spot math + Quick-Cast, Sell/Fillet creel actions, 1-slot Aquarium Trophy Aura stacked into Hero stats & `getFishingHudSnapshot()`, 4/8/12 Master Angler milestones, Save Schema v7 backfill, NG+ persistence, and `playFishingCast` / `playFishingCatch` WebAudio cues.
- **Master Build Loadout Profiles & Build Workbench (`src/data/build_loadouts.js`, `src/data/save_schema.js`, `src/data/land_make.js`, `src/engine/combat_25d.js`, `src/engine/renderer.js`, `src/engine/audio.js`):** Pure UMD module (`LOM.BuildLoadouts`) providing 4 named 12-system build slots (`slot_1..slot_4`), non-mutating clone-based `previewProfileStatDiff()`, strict ownership validation on restore, 3 Smart Auto-Build Archetypes (`boss_slayer`, `arcane_virtuoso`, `aegis_treasure`), `getBuildLoadoutHudSnapshot()` stacked HUD pill, Save Schema v7 backfill, NG+ persistence, and `playLoadoutSave` / `playLoadoutEquip` WebAudio cues.
- **Overworld Resonance Oracle & 6×6 Star-Chart Advisor (`src/data/overworld_oracle.js`, `index.html`, `src/main.js`):** Pure read-only UMD module (`LOM.OverworldOracle`) evaluating all legal `(artifactId, col, row)` placements across newly awakened World Resonances, pending Quest triggers, Home Mana Forge synergy & projected Mana, plus an Expedition Radar ranking active World Events, Quests & uncleared Lands, rendered in `#overworld-oracle` with pulsing `.oracle-beacon` tile highlights and 1-click Highlight / Place / Enter actions.
- **Grand Chronicle Unified Almanac v5 (`src/data/grand_almanac.js`, `src/main.js`):** Aggregates all **25 equal-weight gameplay pillars** (4.0% each, including Combat Mastery Combo Trials), projects them onto a zero-overlap **5×5 SVG Mastery Radar Chart** (`RADAR_AXES` / `computeRadarAxes()` / `buildMasteryRadarSvg()` across *World & Lore*, *Action & Trials*, *Endgame & Pets*, *Forge & Alchemy*, and *Village & Leisure*), exposes `nextRecommendedPillar` + `nextCrownTier` for the live **🎯 Fastest Path to Next Crown** spotlight banner, generates an illustrated v5 SVG Parchment Completion Diploma (`buildDiplomaData()` / `buildDiplomaSvg()` / `formatDiplomaText()`) with 5-Axis breakdown, clipboard copy & `.svg` export, and supports 1-click deep jumps into every modal alongside the 5 Grandmaster Crown tiers (`25/50/75/90/100%`).
- **2.5D Combat Visual Juice & Victory Telemetry (`src/data/combat_telemetry.js`, `src/engine/combat_25d.js`, `src/engine/renderer.js`, `src/main.js`):** Pure UMD helper (`LOM.CombatTelemetry`) supplying 7 elemental watercolor Slash Trail Ribbon palettes (`slashRibbons[]`), Boss Phase II/III watercolor portrait cut-in frames (`bossPhaseCutIn`), an animated circular Style Rank Medallion Ring (`getStyleRankSnapshot()`), and a structured Victory Battle Telemetry Breakdown Card (`buildVictoryTelemetry()` / `formatVictoryTelemetryHtml()`), all respecting `reducedFlash` accessibility settings.
- **Fa'Diel Seasonal Festivals & Mana Calendar (`src/data/seasonal_festivals.js`, `src/data/save_schema.js`, `src/data/land_make.js`, `src/engine/combat_25d.js`, `src/engine/renderer.js`, `src/engine/audio.js`):** Pure UMD module (`LOM.SeasonalFestivals`) rotating 4 Storybook Seasons every 7 Mana Days (+ 35g Lantern Season Shift), offering 12 seasonal Festival Booth stalls, 3-battle Seasonal Blessings stacked into Hero stats & `getFestivalHudSnapshot()`, a 4-Season Stamp Card with permanent milestones, Save Schema v7 backfill, NG+ carryover, and `playFestivalBell` / `playSeasonStamp` WebAudio cues.
- **Quick-Command Palette (`src/data/command_palette.js`, `index.html`, `src/main.js`, `src/engine/gamepad_ui.js`):** Pure UMD launcher (`LOM.CommandPalette`) indexing 34 static Quick Actions & Facility modals plus dynamic Placed Lands and Active Quests, scored multi-token search, 5 category chips, `localStorage` Recent Jumps (`fadiel_cmd_recent_v1`), live `HomeWings` `★` badges, `Ctrl+K` / `/` / `↑↓` / `Enter` keyboard navigation (auto-blocked during active 2.5D combat), and full Gamepad modal layering.
- **Endgame Run Chronicles Archive (`src/data/run_chronicles.js`, `src/data/save_schema.js`, `src/data/land_make.js`, `src/main.js`):** Pure UMD archive (`LOM.RunChronicles`) storing up to 24 recent runs plus NG+-persisted Personal-Best Plaques across Endless Spire, Mana Labyrinth, Guild Boss Contracts & Boss Rush Coliseum, with mode filter chips, `formatRunCardText()` clipboard export, Save Schema v7 backfill, and a dedicated 3rd tab inside `#hall-of-fame-modal`.
- **Chamber Audio Mixer Studio & Sanctuary Soundscapes (`src/data/audio_studio.js`, `index.html`, `src/main.js`, `src/engine/gamepad_ui.js`):** Pure UMD audio studio (`LOM.AudioStudio`) indexing all 15 chamber BGM tracks and 10 procedural Biome Ambience beds (+ pure music), 4 curated sanctuary presets, and 3 `localStorage`-persisted custom soundscape slots (`fadiel_soundscapes_v1`) with `applySoundscapeToAudio()` preserving exact `bgmStep` measure continuity when toggling `rearranged` ↔ `original`.
- **6×6 World Map Blueprint Share & Curated Layouts (`src/data/map_blueprints.js`, `src/data/land_make.js`, `index.html`, `src/main.js`, `src/engine/gamepad_ui.js`):** Pure UMD module (`LOM.MapBlueprints`) implementing compact `FDMP1:` base64url map export/import, 3 curated master resonance layouts (`starter_harmony`, `forge_overdrive`, `resonance_web`), live 6×6 SVG Mini-Grid + Resonance preview (`previewBlueprint()` / `buildBlueprintPreviewSvg()`), and strict ownership-safe non-destructive relocation preserving every Land's `cleared` status.
- **2.5D Combat Mastery & Combo Trials (`src/data/combo_trials.js`, `src/data/save_schema.js`, `src/data/land_make.js`, `src/engine/combat_25d.js`, `src/engine/renderer.js`, `src/main.js`, `src/engine/gamepad_ui.js`):** Pure UMD engine (`LOM.ComboTrials`) defining 12 structured Dojo mastery trials across 2 tracks (6 Core Action Mechanics + 6 Weapon Class Masteries with safe auto-equip/restore), live `Combat25D` trial event tracking (`_recordTrialEvent` / `getComboTrialSnapshot`), Dojo Sparring Striker & vertical dummy juggle physics, zero-KO safety, live stacked Canvas step-checklist HUD card, idempotent first-clear bounties, 4/8/12 permanent Combat Sensei Milestones (`0` baseline bonus on fresh saves), and Save Schema v7 backfill.
- **Secret of Mana Action-Grid & Companion AI Tactics (`src/data/companion_tactics.js`, `src/data/save_schema.js`, `src/data/land_make.js`, `src/engine/combat_25d.js`, `src/engine/renderer.js`, `src/main.js`, `src/engine/gamepad_ui.js`):** Pure UMD engine (`LOM.CompanionTactics`) implementing a clickable 5×5 SVG Action-Grid (`aggression -2..+2 × approach -2..+2`), 4 Mana tactical presets, and 6 programmable Gambit rules (3 active priority slots) compiled via `compileTacticsProfile()` into live Pet, Golem & Story Guest combat AI (`_pickTacticalTarget`, `_applyTacticsAllyDamage`, Emergency Mend, Telegraph Interceptor, Sync-Combo Chain, Crystal Vacuum, Boss Break Punisher, Low-HP Finisher), a stacked `🧭 TACTICS` Canvas HUD pill, and Save Schema v7 backfill (neutral `(0, 0)` on fresh saves).
- **Storybook Diorama & Postcard Photo Studio (`src/data/photo_studio.js`, `src/data/home_wings.js`, `src/data/command_palette.js`, `index.html`, `src/main.js`, `src/engine/gamepad_ui.js`):** Pure UMD studio & canvas compositor (`LOM.PhotoStudio`) combining all 31 painted Land stages, 5 Hero Outfits, 6 Weapon Classes, 6 Action Poses (`SpritesLoM`), Pet, Clockwork Golem, 8 Mana Spirits, 20 Boss Portrait Cameos, 6 Weather overlays, 4 Decorative Storybook Frames, 4 Curated Presets, `createRandomScene()`, PNG download with `file://`-safe `buildPostcardSvg()` fallback, and a 12-slot `localStorage` album (`fadiel_photo_album_v1`) with zero save-schema changes.
- **Fa'Diel World Atlas & Cross-Referenced Lore Encyclopedia (`src/data/lore_compendium.js`, `src/data/home_wings.js`, `src/data/command_palette.js`, `index.html`, `src/main.js`, `src/engine/gamepad_ui.js`):** Pure read-only UMD encyclopedia (`LOM.LoreCompendium`) aggregating all 104 world entities across 6 chapters (`36` Lands/Artifacts, `20` Story Arcs, `20` Bosses, `12` Townfolk, `8` Story Guests, `8` Mana Spirits) with derived live discovery progress, bidirectional cross-reference chips, multi-token search, 5 Scholar Ranks, clipboard summary export, and 1-click gameplay jumps with zero save-schema changes.
- **Fa'Diel Artifact Museum & Grand Exhibition Hall (`src/data/treasure_museum.js`, `src/data/save_schema.js`, `src/data/land_make.js`, `src/data/home_wings.js`, `src/data/command_palette.js`, `index.html`, `src/main.js`, `src/engine/gamepad_ui.js`):** Pure UMD exhibition hall (`LOM.TreasureMuseum`) auto-curating 106 exhibits across 6 galleries (`36` Artifacts, `20` Bosses, `6` Star-Forge Arms, `12` Fish, `18` Arcana, `14` Relics/Cups/Festival Curios), a 3-slot Featured Entrance Pedestal with live SVG Grand Hall Diorama (`buildMuseumHallSvg`, `+15%` Prestige/slot), 5 Museum Ranks, once-per-Mana-Day Visitor Admission Stipends, 25%/50%/85% permanent Curator DEF/Loot milestones (`0` baseline bonus on fresh saves), and Save Schema v7 backfill.

