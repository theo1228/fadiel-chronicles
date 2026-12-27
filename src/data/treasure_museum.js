(function (root) {
  'use strict';

  /**
   * 🏺 Fa'Diel Artifact Museum & Grand Exhibition Hall (`LOM.TreasureMuseum`)
   * Pure zero-build UMD/IIFE module curating 106 collectible exhibits across
   * 6 auto-populated galleries (36 Artifacts, 20 Bosses, 6 Celestial Star-Forge Arms,
   * 12 Mana Fish, 18 Arcana Cards, 14 Relics/Cups/Festival Curios), a 3-slot
   * Featured Entrance Pedestal with live SVG Hall Diorama, 5 Museum Ranks,
   * once-per-Mana-Day Visitor Admission Stipends & 3 permanent Curator Milestones.
   *
   * Save Schema Policy: Keeps SAVE_SCHEMA_VERSION = 7 (0 baseline bonus on fresh saves).
   */

  const MAX_FEATURED = 3;

  const GALLERIES = [
    { id: 'all',        icon: '🏛', label: 'All Exhibits',     shortLabel: 'All' },
    { id: 'artifacts',  icon: '🗺', label: 'Mana Artifacts',   shortLabel: 'Artifacts' },
    { id: 'bosses',     icon: '👑', label: 'Fallen Titans',    shortLabel: 'Titans' },
    { id: 'star_forge', icon: '✨', label: 'Celestial Armory', shortLabel: 'Armory' },
    { id: 'fishing',    icon: '🎣', label: 'River Curiosities',shortLabel: 'Fish' },
    { id: 'arcana',     icon: '🃏', label: 'Tarot Vault',      shortLabel: 'Arcana' },
    { id: 'curios',     icon: '🏺', label: 'Relics & Curios',  shortLabel: 'Curios' },
  ];

  const MUSEUM_RANKS = [
    { minPct: 0,  icon: '🪶', title: 'Curio Corner' },
    { minPct: 20, icon: '🖼', title: 'Hillside Gallery' },
    { minPct: 45, icon: '🏛', title: 'Domina Conservatory' },
    { minPct: 70, icon: '🌟', title: 'Royal Mana Archive' },
    { minPct: 90, icon: '👑', title: 'Eternal Grand Museum' },
  ];

  const CURATOR_MILESTONES = [
    {
      pctThreshold: 25,
      icon: '🥉',
      title: 'Associate Curator',
      defBonus: 1,
      lootBonusPct: 5,
      rewardText: '+1 Hero DEF · +5% Loot Bonus',
    },
    {
      pctThreshold: 50,
      icon: '🥈',
      title: 'Master Archivist',
      defBonus: 2,
      lootBonusPct: 10,
      rewardText: '+2 Hero DEF · +10% Loot Bonus · +1 Spirit Coin on Daily Stipend',
    },
    {
      pctThreshold: 85,
      icon: '👑',
      title: 'Grand Museum Patron',
      defBonus: 3,
      lootBonusPct: 15,
      rewardText: '+3 Hero DEF · +15% Loot Bonus · Eternal Grand Museum Crest',
    },
  ];

  function createDefaultMuseumState() {
    return {
      featuredIds: [],
      lastStipendDay: -1,
      totalVisitors: 0,
      totalStipendGold: 0,
    };
  }

  function ensureMuseumState(state) {
    if (!state || typeof state !== 'object') return createDefaultMuseumState();
    const tm = state.treasureMuseum;
    if (!tm || typeof tm !== 'object') {
      state.treasureMuseum = createDefaultMuseumState();
      return state.treasureMuseum;
    }
    if (!Array.isArray(tm.featuredIds)) tm.featuredIds = [];
    tm.featuredIds = Array.from(new Set(tm.featuredIds.filter((id) => typeof id === 'string'))).slice(0, MAX_FEATURED);
    if (typeof tm.lastStipendDay !== 'number' || !Number.isFinite(tm.lastStipendDay)) tm.lastStipendDay = -1;
    if (typeof tm.totalVisitors !== 'number' || !Number.isFinite(tm.totalVisitors) || tm.totalVisitors < 0) tm.totalVisitors = 0;
    if (typeof tm.totalStipendGold !== 'number' || !Number.isFinite(tm.totalStipendGold) || tm.totalStipendGold < 0) tm.totalStipendGold = 0;
    return tm;
  }

  function getMuseumRank(pct) {
    const p = Math.max(0, Math.min(100, Number(pct) || 0));
    let rank = MUSEUM_RANKS[0];
    for (const r of MUSEUM_RANKS) {
      if (p >= r.minPct) rank = r;
    }
    return rank;
  }

  function _resolveDeps(deps) {
    const lom = (deps && deps.LOM) || (root && root.LOM) || {};
    return {
      Schemas: (deps && deps.Schemas) || lom.Schemas || {},
      StarForge: (deps && deps.StarForge) || lom.StarForge || {},
      FishingPier: (deps && deps.FishingPier) || lom.FishingPier || {},
      ArcanaGrimoire: (deps && deps.ArcanaGrimoire) || lom.ArcanaGrimoire || {},
      PetColosseum: (deps && deps.PetColosseum) || lom.PetColosseum || {},
      SeasonalFestivals: (deps && deps.SeasonalFestivals) || lom.SeasonalFestivals || {},
    };
  }

  /**
   * Builds the complete 106-exhibit catalog reflecting live save discoveries.
   * Pure read-only with respect to `state`.
   */
  function buildMuseumCatalog(state, deps) {
    const d = _resolveDeps(deps);
    const s = state && typeof state === 'object' ? state : {};
    const placed = s.placedArtifacts || {};
    const invSet = new Set(Array.isArray(s.inventoryArtifacts) ? s.inventoryArtifacts : []);
    const bestiary = s.bestiary || {};
    const rematch = s.bossRematchRecords || s.bossRematch || {};
    const forgedStars = (s.starForge && s.starForge.forgedStars) || {};
    const fishDisc = (s.fishingPier && s.fishingPier.discovered) || {};
    const arcanaRanks = (s.arcanaGrimoire && s.arcanaGrimoire.cardRanks) || {};
    const ownedRelics = new Set(Array.isArray(s.ownedRelics) ? s.ownedRelics : []);
    if (s.hero && s.hero.relicId) ownedRelics.add(s.hero.relicId);
    const cupRibbons = new Set((s.petColosseum && Array.isArray(s.petColosseum.cupRibbons)) ? s.petColosseum.cupRibbons : []);
    const stampedSeasons = new Set((s.seasonalFestivals && Array.isArray(s.seasonalFestivals.stampedSeasons)) ? s.seasonalFestivals.stampedSeasons : []);

    const exhibits = [];

    // 1. Mana Tree Artifacts (36)
    for (const [artId, art] of Object.entries(d.Schemas.ARTIFACTS || {})) {
      const discovered = Boolean(placed[artId] || invSet.has(artId));
      exhibits.push({
        id: `art:${artId}`,
        gallery: 'artifacts',
        icon: art.icon || '🗺',
        name: art.name || artId,
        subtitle: art.landName || artId,
        image: art.iconImage || art.bgImage || null,
        discovered,
        prestigeValue: 10,
        badge: placed[artId] ? '🗺 Placed' : discovered ? '🎒 Collected' : '🔒 Unfound',
        note: `Awakens ${art.landName || artId} (${(art.primaryElement || 'mana').toUpperCase()} affinity).`,
      });
    }

    // 2. Hall of Fallen Titans (20 Bosses)
    for (const [bId, def] of Object.entries(d.Schemas.ENEMIES || {})) {
      if (!def || !def.isBoss || !def.portrait) continue;
      const kills = Number(bestiary[bId] || 0);
      const rm = rematch[bId] || null;
      const discovered = kills > 0 || Boolean(rm && (rm.bestMedal || rm.clears > 0));
      exhibits.push({
        id: `boss:${bId}`,
        gallery: 'bosses',
        icon: '👑',
        name: def.name || bId,
        subtitle: `${(def.element || 'dark').toUpperCase()} Titan Trophy`,
        image: def.portrait,
        discovered,
        prestigeValue: 18,
        badge: rm && rm.bestMedal === 'gold' ? '🥇 Gold Trophy' : discovered ? `⚔ ${Math.max(1, kills)}×` : '🔒 Undefeated',
        note: `Commemorative marble bust honoring victory over ${def.name || bId}.`,
      });
    }

    // 3. Celestial Star-Forge Armory (6 Legendary Weapons)
    for (const w of d.StarForge.LEGENDARY_WEAPONS || []) {
      const stars = Number(forgedStars[w.id] || 0);
      const discovered = stars >= 1;
      exhibits.push({
        id: `star:${w.id}`,
        gallery: 'star_forge',
        icon: w.icon || '✨',
        name: w.name || w.id,
        subtitle: `Legendary ${(w.weaponClassId || 'weapon').toUpperCase()}`,
        image: null,
        discovered,
        prestigeValue: 30,
        badge: discovered ? `★${stars} Forged` : '🔒 Unforged',
        note: w.lore || w.passiveDesc || `A mythic Star-Forge blade enshrined in celestial light.`,
      });
    }

    // 4. River & Sea Curiosities (12 Mana Fish)
    for (const f of d.FishingPier.FISH_CATALOG || []) {
      const rec = fishDisc[f.id] || null;
      const discovered = Boolean(rec && rec.count > 0);
      const isCrown = Boolean(rec && rec.crown);
      exhibits.push({
        id: `fish:${f.id}`,
        gallery: 'fishing',
        icon: f.icon || '🐟',
        name: f.name || f.id,
        subtitle: f.rarity ? `${f.rarity.toUpperCase()} Specimen` : 'River Specimen',
        image: null,
        discovered,
        prestigeValue: f.rarity === 'legendary' ? 28 : 14,
        badge: isCrown ? `👑 ${rec.bestCm}cm Crown` : discovered ? `${rec.bestCm || f.minCm}cm Caught` : '🔒 Uncaught',
        note: f.desc || `Preserved in an enchanted Undine glass vivarium.`,
      });
    }

    // 5. Tarot & Mystic Vault (18 Arcana Cards)
    for (const c of d.ArcanaGrimoire.ARCANA_CATALOG || []) {
      const rank = Number(arcanaRanks[c.id] || 0);
      const discovered = rank >= 1;
      exhibits.push({
        id: `arcana:${c.id}`,
        gallery: 'arcana',
        icon: c.icon || '🃏',
        name: c.name || c.id,
        subtitle: c.tier === 'major' ? 'Major Arcana Folio' : 'Minor Arcana Folio',
        image: null,
        discovered,
        prestigeValue: c.tier === 'major' ? 24 : 12,
        badge: discovered ? `Rank ${'I'.repeat(Math.min(3, rank))}` : '🔒 Sealed',
        note: c.desc || `Illuminated Mana tarot plate bound in gold leaf.`,
      });
    }

    // 6. Relics & Folk Curios (6 Relics + 4 Colosseum Cups + 4 Seasonal Stamps = 14)
    for (const [rId, rel] of Object.entries(d.Schemas.RELICS || {})) {
      const discovered = ownedRelics.has(rId);
      exhibits.push({
        id: `relic:${rId}`,
        gallery: 'curios',
        icon: rel.icon || '🏺',
        name: rel.name || rId,
        subtitle: 'Forged Storybook Relic',
        image: null,
        discovered,
        prestigeValue: 20,
        badge: discovered ? '✦ Enshrined' : '🔒 Uncrafted',
        note: rel.desc || `An heirloom charm crafted at the Home Treehouse forge.`,
      });
    }
    for (const cup of d.PetColosseum.COLOSSEUM_CUPS || []) {
      const discovered = cupRibbons.has(cup.id);
      exhibits.push({
        id: `cup:${cup.id}`,
        gallery: 'curios',
        icon: cup.icon || '🏆',
        name: `${cup.name} Ribbon`,
        subtitle: 'Pet Colosseum Championship',
        image: null,
        discovered,
        prestigeValue: 22,
        badge: discovered ? '🏅 Champion' : '🔒 Unwon',
        note: `Silk championship banner won in the Fa'Diel Pet Colosseum.`,
      });
    }
    for (const sea of d.SeasonalFestivals.SEASONS || []) {
      const discovered = stampedSeasons.has(sea.id);
      exhibits.push({
        id: `season:${sea.id}`,
        gallery: 'curios',
        icon: sea.icon || '🏮',
        name: `${sea.name} Lantern`,
        subtitle: 'Seasonal Festival Keepsake',
        image: null,
        discovered,
        prestigeValue: 20,
        badge: discovered ? '🏮 Stamped' : '🔒 Unvisited',
        note: `Commemorative festival lantern lit during ${sea.name}.`,
      });
    }

    const byId = Object.fromEntries(exhibits.map((e) => [e.id, e]));
    const byGallery = {};
    for (const g of GALLERIES) {
      if (g.id === 'all') continue;
      const list = exhibits.filter((e) => e.gallery === g.id);
      const disc = list.filter((e) => e.discovered).length;
      byGallery[g.id] = { total: list.length, discovered: disc, pct: list.length ? Math.round((disc / list.length) * 100) : 0 };
    }
    const discoveredCount = exhibits.filter((e) => e.discovered).length;
    const pct = exhibits.length ? Math.round((discoveredCount / exhibits.length) * 100) : 0;
    const basePrestige = exhibits.reduce((acc, e) => acc + (e.discovered ? e.prestigeValue : 0), 0);

    return {
      exhibits,
      byId,
      byGallery,
      total: exhibits.length,
      discovered: discoveredCount,
      pct,
      basePrestige,
    };
  }

  function getMuseumBonuses(state, deps) {
    const cat = buildMuseumCatalog(state, deps);
    const tm = ensureMuseumState(state);
    const validFeatured = tm.featuredIds.filter((id) => cat.byId[id] && cat.byId[id].discovered);
    const pedestalMult = 1 + validFeatured.length * 0.15;
    const prestige = Math.round(cat.basePrestige * pedestalMult);
    const rank = getMuseumRank(cat.pct);

    let defBonus = 0;
    let lootBonusPct = 0;
    let milestoneTitle = 'Apprentice Collector';
    let milestoneIcon = '🪶';
    let tierReached = 0;
    for (let i = 0; i < CURATOR_MILESTONES.length; i++) {
      const m = CURATOR_MILESTONES[i];
      if (cat.pct >= m.pctThreshold) {
        defBonus = m.defBonus;
        lootBonusPct = m.lootBonusPct;
        milestoneTitle = m.title;
        milestoneIcon = m.icon;
        tierReached = i + 1;
      }
    }
    const nextMilestone = CURATOR_MILESTONES.find((m) => cat.pct < m.pctThreshold) || null;
    const today = typeof (state && state.daysPassed) === 'number' ? Math.floor(state.daysPassed) : 0;
    const stipendReady = tm.lastStipendDay !== today && cat.discovered > 0;
    const projectedGold = Math.min(180, 20 + Math.round(prestige * 0.12));
    const projectedCoins = cat.pct >= 50 ? 1 : 0;

    return {
      discovered: cat.discovered,
      total: cat.total,
      pct: cat.pct,
      basePrestige: cat.basePrestige,
      prestige,
      featuredIds: validFeatured,
      pedestalBoostPct: validFeatured.length * 15,
      rank,
      defBonus,
      lootBonusPct,
      milestoneTitle,
      milestoneIcon,
      tierReached,
      nextMilestone,
      stipendReady,
      projectedGold,
      projectedCoins,
    };
  }

  function toggleFeaturedExhibit(state, exhibitId, deps) {
    if (!state || typeof state !== 'object') return { ok: false, reason: 'Invalid state.' };
    const tm = ensureMuseumState(state);
    const cat = buildMuseumCatalog(state, deps);
    const ex = cat.byId[exhibitId];
    if (!ex) return { ok: false, reason: 'Unknown museum exhibit.' };
    if (!ex.discovered) return { ok: false, reason: `Discover "${ex.name}" first before pinning it to a Pedestal!` };

    const idx = tm.featuredIds.indexOf(exhibitId);
    let action = 'pinned';
    if (idx >= 0) {
      tm.featuredIds.splice(idx, 1);
      action = 'unpinned';
    } else {
      if (tm.featuredIds.length >= MAX_FEATURED) {
        return { ok: false, reason: `All ${MAX_FEATURED} Grand Pedestals are occupied! Unpin one first.` };
      }
      tm.featuredIds.push(exhibitId);
    }
    return { ok: true, action, exhibit: ex, featuredIds: tm.featuredIds.slice(), bonuses: getMuseumBonuses(state, deps) };
  }

  function claimVisitorStipend(state, deps) {
    if (!state || typeof state !== 'object') return { ok: false, reason: 'Invalid state.' };
    const tm = ensureMuseumState(state);
    const b = getMuseumBonuses(state, deps);
    const today = typeof state.daysPassed === 'number' ? Math.floor(state.daysPassed) : 0;
    if (tm.lastStipendDay === today) {
      return { ok: false, reason: 'Today\'s Museum Visitor Admission Stipend was already collected! Rest at the Hearth to advance the Mana Day.' };
    }
    const gold = b.projectedGold;
    const spiritCoins = b.projectedCoins;
    const visitors = Math.max(4, Math.round(4 + b.prestige * 0.06));
    tm.lastStipendDay = today;
    tm.totalVisitors = (tm.totalVisitors || 0) + visitors;
    tm.totalStipendGold = (tm.totalStipendGold || 0) + gold;
    state.gold = (state.gold || 0) + gold;
    if (state.hero) state.hero.gold = state.gold;
    if (spiritCoins > 0) state.spiritCoins = (state.spiritCoins || 0) + spiritCoins;
    return { ok: true, gold, spiritCoins, visitors, totalVisitors: tm.totalVisitors, bonuses: getMuseumBonuses(state, deps) };
  }

  function _escXml(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  /**
   * Builds an illuminated 640×175 SVG Grand Entrance Hall Diorama displaying the 3 Featured Pedestals.
   */
  function buildMuseumHallSvg(featuredExhibits, rank, prestige) {
    const slots = [0, 1, 2];
    const rk = rank || MUSEUM_RANKS[0];
    const pedSvg = slots.map((i) => {
      const cx = 140 + i * 180;
      const ex = (featuredExhibits || [])[i] || null;
      return `<g>` +
        `<polygon points="${cx - 46},148 ${cx + 46},148 ${cx + 36},114 ${cx - 36},114" fill="#d9c08c" stroke="#8a6532" stroke-width="1.8" />` +
        `<rect x="${cx - 42}" y="106" width="84" height="10" rx="3" fill="#f5e3b8" stroke="#8a6532" stroke-width="1.5" />` +
        (ex
          ? `<circle cx="${cx}" cy="74" r="28" fill="rgba(255,224,102,0.28)" />` +
            `<text x="${cx}" y="84" text-anchor="middle" font-size="28">${_escXml(ex.icon)}</text>` +
            `<text x="${cx}" y="135" text-anchor="middle" font-family="Georgia,serif" font-size="10" font-weight="bold" fill="#3a2414">${_escXml(ex.name.slice(0, 16))}</text>`
          : `<text x="${cx}" y="82" text-anchor="middle" font-size="18" fill="#a88b5a">✦</text>` +
            `<text x="${cx}" y="135" text-anchor="middle" font-family="Georgia,serif" font-size="9.5" fill="#7c6340">Open Pedestal #${i + 1}</text>`) +
        `</g>`;
    }).join('');

    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 168" width="100%" role="img" aria-label="Fa'Diel Grand Museum Entrance Hall" style="display:block;border-radius:11px;border:2px solid #c6a66e;">` +
      `<defs><linearGradient id="musBg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#3a271c"/><stop offset="68%" stop-color="#5a3f2b"/><stop offset="100%" stop-color="#7c5b3b"/></linearGradient></defs>` +
      `<rect width="640" height="168" fill="url(#musBg)" />` +
      `<rect x="14" y="12" width="612" height="26" rx="8" fill="rgba(255,248,228,0.92)" stroke="#cfa866" stroke-width="1.4" />` +
      `<text x="26" y="29" font-family="Georgia,serif" font-size="12" font-weight="bold" fill="#3a2414">${_escXml(rk.icon + ' ' + rk.title)} — Grand Entrance Hall</text>` +
      `<text x="614" y="29" text-anchor="end" font-family="monospace" font-size="11" font-weight="bold" fill="#8b5a1e">PRESTIGE ${Number(prestige || 0)}</text>` +
      pedSvg +
      `</svg>`;
  }

  function summarizeTreasureMuseum(state, deps) {
    const tm = ensureMuseumState(state);
    const cat = buildMuseumCatalog(state, deps);
    const bonuses = getMuseumBonuses(state, deps);
    const featuredExhibits = bonuses.featuredIds.map((id) => cat.byId[id]).filter(Boolean);
    const hallSvg = buildMuseumHallSvg(featuredExhibits, bonuses.rank, bonuses.prestige);
    return {
      museum: tm,
      catalog: cat,
      bonuses,
      featuredExhibits,
      hallSvg,
      galleries: GALLERIES,
      milestones: CURATOR_MILESTONES,
    };
  }

  const api = {
    MAX_FEATURED,
    GALLERIES,
    MUSEUM_RANKS,
    CURATOR_MILESTONES,
    createDefaultMuseumState,
    ensureMuseumState,
    getMuseumRank,
    buildMuseumCatalog,
    getMuseumBonuses,
    toggleFeaturedExhibit,
    claimVisitorStipend,
    buildMuseumHallSvg,
    summarizeTreasureMuseum,
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.LOM = root.LOM || {};
    root.LOM.TreasureMuseum = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
