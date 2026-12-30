(function (root) {
  'use strict';

  /**
   * Quick-Command Palette (Ctrl+K / ⌘ Jump Universal Launcher)
   * Pure zero-build UMD/IIFE module powering instant search & 1-click navigation
   * across all Quick Actions, 26+ Home Hub Facilities & Modals, Placed 6x6 Lands,
   * and Active Folktale Quests — with persisted Recent Jumps & live ★ badges.
   */

  const RECENT_STORAGE_KEY = 'fadiel_cmd_recent_v1';
  const MAX_RECENT = 6;

  const CATEGORIES = [
    { id: 'all',        icon: '✦',  label: 'All' },
    { id: 'actions',    icon: '⚡', label: 'Actions' },
    { id: 'facilities', icon: '🏡', label: 'Facilities' },
    { id: 'lands',      icon: '🗺', label: 'Lands' },
    { id: 'quests',     icon: '📖', label: 'Quests' },
  ];

  const STATIC_ENTRIES = [
    // Quick Actions (6)
    { id: 'act_rest',        category: 'actions', icon: '☕', title: 'Rest by Hearth (Full HP)',        subtitle: 'Restore full Hero HP & Mana at Home Treehouse',         keywords: 'heal rest hp hearth sleep',              action: 'action:rest' },
    { id: 'act_save',        category: 'actions', icon: '💾', title: 'Save Adventure Now',              subtitle: 'Write current progress to localStorage slot',           keywords: 'save backup persist',                    action: 'action:save' },
    { id: 'act_overworld',   category: 'actions', icon: '🗺', title: 'Go to 6×6 World Map',             subtitle: 'Switch to Land Make Overworld Parchment',               keywords: 'map overworld world land make',          action: 'action:overworld' },
    { id: 'act_home',        category: 'actions', icon: '🏡', title: 'Go to Home Treehouse Hub',        subtitle: 'Switch to Home Treehouse & Hillside Village',           keywords: 'home hub treehouse village',             action: 'action:home' },
    { id: 'act_auto_boss',   category: 'actions', icon: '⚔', title: 'Auto-Build: Boss-Slayer Vanguard', subtitle: 'Instantly equip best owned Boss-Slayer gear',           keywords: 'auto build optimize boss gear loadout',  action: 'action:auto_boss' },
    { id: 'act_oracle_best', category: 'actions', icon: '🧭', title: 'Oracle: Highlight Best Placement', subtitle: 'Highlight top Resonance/Quest tile on the 6×6 Map',     keywords: 'oracle advise resonance best move tile', action: 'action:oracle_best' },

    // Facilities & Modals (27)
    { id: 'fac_almanac',      category: 'facilities', icon: '📚', title: 'Grand Chronicle Almanac (25 Pillars & Radar)', subtitle: 'Unified 100% completion tracker, 5-Axis Radar & Crowns', keywords: 'almanac crown completion progress radar diploma', action: 'modal:grand_almanac', badgeBtnId: 'btn-home-almanac' },
    { id: 'fac_workbench',    category: 'facilities', icon: '📋', title: 'Master Build Workbench',               subtitle: '4 Named 12-System Loadout Slots & 3 Auto-Archetypes',  keywords: 'build loadout profile preset workbench',  action: 'modal:build_workbench',    badgeBtnId: 'btn-build-workbench' },
    { id: 'fac_star_forge',   category: 'facilities', icon: '✨', title: 'Celestial Star-Forge',                 subtitle: 'Forge & Star-Infuse 6 Legendary Named Weapons',        keywords: 'star forge legendary weapon mana blade',  action: 'modal:star_forge',         badgeBtnId: 'btn-star-forge' },
    { id: 'fac_hall_of_fame', category: 'facilities', icon: '🏆', title: 'Combat Hall of Fame & Boss Sandbox',   subtitle: 'Lifetime records, 8 Mastery Titles & Custom Boss Arena',keywords: 'hall fame sandbox custom boss title',     action: 'modal:hall_of_fame',       badgeBtnId: 'btn-hall-of-fame' },
    { id: 'fac_combo_trials', category: 'facilities', icon: '🎯', title: '2.5D Combat Mastery & Combo Trials',   subtitle: '12 Dojo Action & 6-Weapon Mastery Trials + Sensei Perks', keywords: 'combo trial dojo parry shadowstep juggle training mastery', action: 'modal:combo_trials' },
    { id: 'fac_run_chronicles', category: 'facilities', icon: '📜', title: 'Endgame Run Chronicles Archive',       subtitle: 'Personal Bests & Recent Spire, Labyrinth, Guild & Boss Rush runs', keywords: 'chronicle history log spire labyrinth guild rush leaderboard', action: 'modal:run_chronicles' },
    { id: 'fac_fishing',      category: 'facilities', icon: '🎣', title: 'Fa\'Diel Fishing Pier & Almanac',      subtitle: '4 Waters, 12 Mana Fish, Aquarium Aura & Filleting',    keywords: 'fish fishing pier river koi aquarium',    action: 'modal:fishing_pier',       badgeBtnId: 'btn-fishing-pier' },
    { id: 'fac_festivals',    category: 'facilities', icon: '🏮', title: 'Seasonal Festivals & Mana Calendar',   subtitle: '4 Storybook Seasons, 12 Booths & Stamp Card',          keywords: 'season festival spring summer autumn winter lantern', action: 'modal:seasonal_festivals', badgeBtnId: 'btn-seasonal-festivals' },
    { id: 'fac_guild',        category: 'facilities', icon: '🛡', title: 'Guild Hall Boss Contracts',            subtitle: '8 Mythic Boss Hunts, Affixes, Ranks & Quartermaster',  keywords: 'guild contract hunt boss seals',          action: 'modal:guild_hall',         badgeBtnId: 'btn-guild-hall' },
    { id: 'fac_boss_crucible',category: 'facilities', icon: '⚔', title: '2v2 Grand Boss Tag-Team Crucible',     subtitle: '8 Curated Duo Boss Battles · Synergy Attacks & Gold Medals', keywords: 'crucible duo 2v2 tag team twin boss tournament ladder medals', action: 'modal:boss_crucible', badgeBtnId: 'btn-boss-crucible' },
    { id: 'fac_pet_col',      category: 'facilities', icon: '🐾', title: 'Pet Evolution & Colosseum',            subtitle: '12 Monster Species, 3-Stage Evolution & 4 Cups',       keywords: 'pet monster corral colosseum egg evolve', action: 'modal:pet_colosseum' },
    { id: 'fac_companion_tactics', category: 'facilities', icon: '🧭', title: 'Action-Grid & Companion AI Tactics', subtitle: 'Secret of Mana 5×5 Action-Grid, 6 Gambits & 4 Presets', keywords: 'action grid secret mana companion tactics ai gambit pet golem guest', action: 'modal:companion_tactics' },
    { id: 'fac_estate',       category: 'facilities', icon: '🏰', title: 'Home Estate Diorama',                  subtitle: '6-Slot SVG Treehouse Floorplan & Daily Hospitality',   keywords: 'estate furniture diorama comfort gift',   action: 'modal:home_estate',        badgeBtnId: 'btn-home-estate' },
    { id: 'fac_arcana',       category: 'facilities', icon: '🃏', title: 'Mystic Arcana Tarot Grimoire',         subtitle: '18 Tarot Cards, Major Fusions & 2-Slot Combat Deck',   keywords: 'arcana card tarot grimoire phoenix',      action: 'modal:arcana_grimoire' },
    { id: 'fac_skyship',      category: 'facilities', icon: '⛵', title: 'SS Buccaneer Skyship Fleet',           subtitle: '3 Airships, Horizon Star-Chart & Cargo Expeditions',   keywords: 'skyship airship buccaneer voyage fleet',  action: 'modal:skyship_fleet',      badgeBtnId: 'btn-skyship-fleet' },
    { id: 'fac_alchemy',      category: 'facilities', icon: '🧪', title: 'Alchemy Potion Belt & Relic Awakening',subtitle: 'Brew 6 Combat Elixirs [5] & Awaken Relics to Mythic',  keywords: 'alchemy potion elixir relic awaken',      action: 'modal:alchemy_satchel' },
    { id: 'fac_village',      category: 'facilities', icon: '🎭', title: 'Living Village & Storybook Theater',   subtitle: '12 Townfolk, Daily Visitors, 100 Poems & Replays',     keywords: 'village townfolk theater cactus poems',   action: 'modal:village_theater',    badgeBtnId: 'btn-village-theater' },
    { id: 'fac_bond_parlor',  category: 'facilities', icon: '💛', title: 'Story Guest Bond Parlor & EX Unite Arts', subtitle: '8 Heart-to-Heart Vignettes, Quick-Gift & Awakened EX Dual-Unites', keywords: 'bond parlor heart to heart story guest unite art kettleton pip ribbit pippin cogsworth dune prism bones', action: 'modal:bond_parlor', badgeBtnId: 'btn-bond-parlor' },
    { id: 'fac_mana_greenhouse', category: 'facilities', icon: '🌱', title: 'Trent\'s 3×3 Botanical Mana Greenhouse', subtitle: 'Plant Seeds, Cross-Pollinate 12 Rare Hybrids & Distill Combat Dews', keywords: 'greenhouse garden trent seed plant water crossbreed hybrid fruit dew botanist', action: 'modal:mana_greenhouse', badgeBtnId: 'btn-mana-greenhouse' },
    { id: 'fac_mana_cards',   category: 'facilities', icon: '🃏', title: 'Cards of Mana — 3×3 Card Duel Tavern', subtitle: 'Playable Triple-Triad Tactical Card Duels, 20 Cards & 4 Rivals', keywords: 'cards of mana triple triad duel tavern deck booster kettleton pip ribbit sovereign', action: 'modal:mana_cards', badgeBtnId: 'btn-mana-cards' },
    { id: 'fac_concert',      category: 'facilities', icon: '🎵', title: 'Grand Concert Hall & Sequencer',       subtitle: '8-Step Chamber Sequencer, 5 Recitals & Encores',       keywords: 'concert hall music sequencer melody encore', action: 'modal:concert_hall' },
    { id: 'fac_audio_studio', category: 'facilities', icon: '🎛', title: 'Chamber Audio Mixer Studio & Jukebox', subtitle: 'Layer 15 BGM Tracks × 10 Biome Ambiences & Soundscapes', keywords: 'jukebox audio mixer studio soundscape ost ambience ps1', action: 'modal:audio_studio' },
    { id: 'fac_photo_studio', category: 'facilities', icon: '📸', title: 'Storybook Diorama & Photo Studio', subtitle: 'Compose 31-Stage JRPG Postcards, Poses, PNG Export & Album', keywords: 'photo studio postcard diorama camera snapshot album png svg', action: 'modal:photo_studio' },
    { id: 'fac_treasure_museum', category: 'facilities', icon: '🏺', title: 'Fa\'Diel Artifact Museum & Grand Hall', subtitle: '6 Curated Galleries (106 Exhibits), 3 Pedestals & Visitor Stipend', keywords: 'museum artifact exhibition gallery pedestal prestige stipend curator', action: 'modal:treasure_museum' },
    { id: 'fac_jumi',         category: 'facilities', icon: '💎', title: 'Jumi Gem-Core Workshop',               subtitle: 'Cut, Polish, Fuse & Socket Elemental Gem-Cores',       keywords: 'jumi gem core shard socket resonance',   action: 'modal:jumi_workshop' },
    { id: 'fac_kitchen',      category: 'facilities', icon: '🍲', title: 'Storybook Hearth Kitchen',             subtitle: 'Cook 10 Fairytale Orchard Recipes & Party Feasts',     keywords: 'kitchen cook recipe feast bento spice',   action: 'modal:hearth_kitchen' },
    { id: 'fac_labyrinth',    category: 'facilities', icon: '🌳', title: 'Mana Tree Labyrinth',                  subtitle: '7-Tier Branching Roguelite Map & Astral Mastery',      keywords: 'labyrinth roguelite petal boon curse',    action: 'modal:mana_labyrinth' },
    { id: 'fac_awakening',    category: 'facilities', icon: '⚡', title: 'Weapon Awakening Art Trees',           subtitle: '36 Specialization Nodes & Evolved 3rd-Hit Finishers',  keywords: 'weapon awakening skill tree finisher',    action: 'modal:weapon_awakening' },
    { id: 'fac_sanctuary',    category: 'facilities', icon: '🎶', title: '8-Spirit Resonance Sanctuary',         subtitle: '4-Note Harmony Game, Patron Spirit & Harmonic Loom',   keywords: 'spirit sanctuary patron harmony loom',    action: 'modal:spirit_sanctuary' },
    { id: 'fac_daily',        category: 'facilities', icon: '📅', title: 'Daily Challenge Board',                subtitle: '3 Seeded Daily Contracts & Daily Spire Mutators',      keywords: 'daily board challenge contract streak',   action: 'modal:daily_board',        badgeBtnId: 'btn-daily-board' },
    { id: 'fac_world_events', category: 'facilities', icon: '🌀', title: 'Living 6×6 World Events Almanac',      subtitle: 'Shifting Mana Rifts, Wandering Caravan & Ley Surges',  keywords: 'world events rift caravan surge',         action: 'modal:world_events' },
    { id: 'fac_ancient_shrines', category: 'facilities', icon: '🏛', title: 'Ancient Mana Shrines (6×6 Ley-Lines)', subtitle: '8 Hidden Overworld Shrines, Oath Riddles, Vaults & Combat Seals', keywords: 'ancient shrines ley line riddle vault seal overworld 6x6 mana tree', action: 'modal:ancient_shrines', badgeBtnId: 'btn-ancient-shrines' },
    { id: 'fac_map_blueprints', category: 'facilities', icon: '🗺', title: '6×6 World Map Blueprints & Layouts',   subtitle: 'Export/Import FDMP1 Map Codes & 3 Curated Master Layouts', keywords: 'blueprint map layout share export import code resonance web', action: 'modal:map_blueprints' },
    { id: 'fac_flowchart',    category: 'facilities', icon: '📜', title: 'Arc & Quest Flowchart (100 Quests)',   subtitle: 'Inspect prerequisite chains & jump to Quest Lands',    keywords: 'quest flowchart story arc progression',   action: 'modal:quest_flowchart' },
    { id: 'fac_ring_land',    category: 'facilities', icon: '🎲', title: 'Ring Ring Land Board Game',            subtitle: '4 Unlockable Boards & Pet Mini-Battle Adventures',     keywords: 'ring land board dice mini game',          action: 'modal:ring_land' },
    { id: 'fac_constellation',category: 'facilities', icon: '🌌', title: 'Hero Mana Constellation Tree',         subtitle: 'Spend Starlight Points for permanent Hero perks',      keywords: 'constellation star points skill tree',    action: 'modal:constellation',      badgeBtnId: 'btn-constellation' },
    { id: 'fac_hero_classes', category: 'facilities', icon: '⚜', title: 'Hero Class Sanctuary (Light & Dark)',  subtitle: '9 Trials-Style Classes, Light/Dark Tree & Chain Abilities', keywords: 'class job promotion light dark paladin warlord reaver sage sovereign nemesis chain ability', action: 'modal:hero_classes', badgeBtnId: 'btn-hero-classes' },
    { id: 'fac_spell_grimoire', category: 'facilities', icon: '🔮', title: 'Elemental Spellweaving Grimoire (8 Spirits)', subtitle: 'Bind 2 Active Mana Spells [6]/[7] · Spellweave Combos & VFX', keywords: 'spell grimoire magic cast wisp shade dryad aura sala gnome jinn undine spellweave', action: 'modal:spell_grimoire', badgeBtnId: 'btn-spell-grimoire' },
    { id: 'fac_boss_souls',   category: 'facilities', icon: '💍', title: 'Boss Soul Echoes & Aspect Rings (20 Bosses)', subtitle: 'Socket 1 Major Aspect + 2 Minor Echoes · 6 Ring Resonances', keywords: 'boss soul echo aspect ring resonance parry dash finisher brambelot aurelion emperor', action: 'modal:boss_souls', badgeBtnId: 'btn-boss-souls' },
    { id: 'fac_armor_smithy', category: 'facilities', icon: '🛡', title: 'Armor & Mantle Smithy (6 Sets / 18 Pieces)', subtitle: 'Forge & Refine Helm, Mail & Mantle · 2pc/3pc Set Bonuses & Prism Shield', keywords: 'armor smithy helm mail robe mantle cloak forge set bonus thorns poise shield', action: 'modal:armor_smithy', badgeBtnId: 'btn-armor-smithy' },
    { id: 'fac_ulkan_mines',  category: 'facilities', icon: '⛏', title: 'Ulkan Mines Crystal Quarry (5×5 Excavation)', subtitle: '4 Depths · Pickaxe/Sonar/Seismic Digging · 16 Geodes & Dwarven Aspect Gems', keywords: 'ulkan mines crystal quarry dig excavate pickaxe sonar seismic watts ore geode fossil dwarven gem', action: 'modal:ulkan_mines', badgeBtnId: 'btn-ulkan-mines' },
    { id: 'fac_geo_academy',  category: 'facilities', icon: '🎓', title: 'Geo Academy of Magic & Mana Conduit Circuitry', subtitle: '4×4/5×5 Rune-Pipe Puzzles · 8 Spirit Theses, Endless Practice & Arcane Sigils', keywords: 'geo academy magic palace arts kathinja esmeralda rune circuit pipe conduit prism thesis sigil discharge', action: 'modal:geo_academy', badgeBtnId: 'btn-geo-academy' },
    { id: 'fac_niccolo_bazaar', category: 'facilities', icon: '🪙', title: "Niccolo's Grand Bazaar & Fa'Diel Trade Caravan", subtitle: '4-Town Commodity Market · 3-Round Patience Haggling & 6 Golden Merchant Signets', keywords: 'niccolo bazaar caravan trade market haggle appraise teapo mark domina polpota signet gold lucre auction', action: 'modal:niccolo_bazaar', badgeBtnId: 'btn-niccolo-bazaar' },
    { id: 'fac_codex',        category: 'facilities', icon: '📘', title: 'Codex, Bestiary & 20-Boss Rematch',    subtitle: 'ST Guide, Bestiary Bounties & Time-Attack Medals',     keywords: 'codex bestiary rematch boss medals',      action: 'modal:codex' },
    { id: 'fac_lore_compendium', category: 'facilities', icon: '📖', title: 'World Atlas & Lore Encyclopedia (104)', subtitle: 'Searchable Cross-Referenced Lands, Arcs, Bosses, NPCs & Spirits', keywords: 'lore atlas encyclopedia wiki story arcs bosses spirits townfolk guests', action: 'modal:lore_compendium' },
    { id: 'fac_seals',        category: 'facilities', icon: '🔱', title: 'Challenge Seals & Modifiers',          subtitle: 'Toggle 4 Stackable Risk-Reward Combat Mutators',       keywords: 'challenge seals difficulty mutator',      action: 'modal:challenge_seals' },
    { id: 'fac_pause',        category: 'facilities', icon: '⚙', title: 'Pause, Audio, Save JSON & Controls',   subtitle: 'OST Mode, Ambience, DDA, No Encounters & Save Export', keywords: 'pause settings audio volume export import save', action: 'modal:pause_settings' },
  ];

  function loadRecentIds(storage) {
    try {
      const store = storage || (typeof localStorage !== 'undefined' ? localStorage : null);
      if (!store || typeof store.getItem !== 'function') return [];
      const raw = store.getItem(RECENT_STORAGE_KEY);
      if (!raw) return [];
      const arr = JSON.parse(raw);
      return Array.isArray(arr) ? arr.filter((x) => typeof x === 'string').slice(0, MAX_RECENT) : [];
    } catch (_) {
      return [];
    }
  }

  function recordRecentId(entryId, storage) {
    if (!entryId || typeof entryId !== 'string') return [];
    const prev = loadRecentIds(storage).filter((id) => id !== entryId);
    const next = [entryId].concat(prev).slice(0, MAX_RECENT);
    try {
      const store = storage || (typeof localStorage !== 'undefined' ? localStorage : null);
      if (store && typeof store.setItem === 'function') {
        store.setItem(RECENT_STORAGE_KEY, JSON.stringify(next));
      }
    } catch (_) {
      // Safe fallback in restricted environments
    }
    return next;
  }

  function buildCatalog(state, deps) {
    const lom = (deps && deps.LOM) || (root && root.LOM) || {};
    const Schemas = (deps && deps.Schemas) || lom.Schemas || null;
    const HomeWings = (deps && deps.HomeWings) || lom.HomeWings || null;

    const badges = HomeWings && typeof HomeWings.computeWingBadges === 'function' && state
      ? HomeWings.computeWingBadges(state, { LOM: lom })
      : { byButton: {} };

    const items = STATIC_ENTRIES.map((e) => {
      const badge = e.badgeBtnId && badges.byButton ? badges.byButton[e.badgeBtnId] || null : null;
      return Object.assign({}, e, { badge });
    });

    // Dynamic Placed Lands (playable Lands currently on the 6x6 grid)
    if (state && state.placedArtifacts && Schemas && Schemas.ARTIFACTS) {
      for (const [artId, pos] of Object.entries(state.placedArtifacts)) {
        const art = Schemas.ARTIFACTS[artId];
        if (!art || art.landType === 'hub' || art.landType === 'home') continue;
        const tile = state.grid && state.grid[pos.row] && state.grid[pos.row][pos.col];
        const cleared = Boolean(tile && tile.cleared);
        const lootPct = (tile && tile.modifiers && tile.modifiers.lootBonusPct) || 0;
        items.push({
          id: `land_${artId}`,
          category: 'lands',
          icon: art.icon || '🗺',
          title: art.landName,
          subtitle: `Tile (${pos.col + 1},${pos.row + 1}) · ${cleared ? '★ Cleared' : '✨ Uncleared'} · +${lootPct}% Loot`,
          keywords: `${art.landName} ${art.name || ''} ${art.primaryElement || ''} land map`,
          action: `land:${artId}`,
          col: pos.col,
          row: pos.row,
          badge: cleared ? null : { count: 1, reason: 'Uncleared Land' },
        });
      }
    }

    // Dynamic Active Quests
    if (state && Array.isArray(state.activeQuests) && Schemas && Schemas.QUESTS) {
      for (const qid of state.activeQuests) {
        const q = Schemas.QUESTS[qid] || (Array.isArray(Schemas.QUESTS) ? Schemas.QUESTS.find((x) => x.id === qid) : null);
        if (!q) continue;
        const targetArt = q.targetArtifactId && Schemas.ARTIFACTS && Schemas.ARTIFACTS[q.targetArtifactId];
        items.push({
          id: `quest_${q.id}`,
          category: 'quests',
          icon: q.npcIcon || '📖',
          title: q.title,
          subtitle: `${q.npcName || 'Storyteller'} · Target: ${targetArt ? targetArt.landName : q.targetArtifactId}`,
          keywords: `${q.title} ${q.npcName || ''} ${q.arc || ''} ${targetArt ? targetArt.landName : ''} quest`,
          action: `quest:${q.id}`,
          targetArtifactId: q.targetArtifactId || null,
          badge: { count: 1, reason: 'Active Quest' },
        });
      }
    }

    return items;
  }

  function _scoreMatch(item, query) {
    if (!query) return 1;
    const q = query.toLowerCase().trim();
    if (!q) return 1;
    const title = String(item.title || '').toLowerCase();
    const sub = String(item.subtitle || '').toLowerCase();
    const kw = String(item.keywords || '').toLowerCase();
    const tokens = q.split(/\s+/).filter(Boolean);

    let score = 0;
    for (const tok of tokens) {
      if (title.startsWith(tok)) score += 60;
      else if (title.includes(tok)) score += 35;
      else if (kw.includes(tok)) score += 20;
      else if (sub.includes(tok)) score += 12;
      else return 0; // All tokens must match
    }
    if (title === q) score += 80;
    if (item.badge) score += 4;
    return score;
  }

  function searchPalette(state, query, categoryId, deps, storage) {
    const cat = categoryId && CATEGORIES.some((c) => c.id === categoryId) ? categoryId : 'all';
    const q = String(query || '').trim();
    const catalog = buildCatalog(state, deps);
    const recentIds = loadRecentIds(storage);
    const recentRank = new Map(recentIds.map((id, idx) => [id, idx]));

    const filtered = [];
    for (const item of catalog) {
      if (cat !== 'all' && item.category !== cat) continue;
      const sc = _scoreMatch(item, q);
      if (sc <= 0) continue;
      const rIdx = recentRank.has(item.id) ? recentRank.get(item.id) : 999;
      filtered.push(Object.assign({}, item, {
        _score: sc,
        isRecent: rIdx < 999,
        _recentIdx: rIdx,
      }));
    }

    filtered.sort((a, b) => {
      if (!q) {
        if (a._recentIdx !== b._recentIdx) return a._recentIdx - b._recentIdx;
        const aBadge = a.badge ? 1 : 0;
        const bBadge = b.badge ? 1 : 0;
        if (aBadge !== bBadge) return bBadge - aBadge;
        return 0;
      }
      return b._score - a._score || a._recentIdx - b._recentIdx || a.title.localeCompare(b.title);
    });

    return filtered;
  }

  const CommandPalette = {
    RECENT_STORAGE_KEY,
    MAX_RECENT,
    CATEGORIES,
    STATIC_ENTRIES,
    loadRecentIds,
    recordRecentId,
    buildCatalog,
    searchPalette,
  };

  root.LOM = root.LOM || {};
  root.LOM.CommandPalette = CommandPalette;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = CommandPalette;
  }
})(typeof window !== 'undefined' ? window : globalThis);
