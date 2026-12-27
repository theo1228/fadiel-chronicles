(function (root) {
  'use strict';

  /**
   * 📖 Fa'Diel World Atlas & Cross-Referenced Lore Encyclopedia (`LOM.LoreCompendium`)
   * Pure read-only zero-build UMD/IIFE module aggregating all 104 iconic world entities
   * across 6 filterable chapters:
   *   - 36 Artifacts & Lands
   *   - 20 Story Arcs
   *   - 20 Bespoke Bosses
   *   - 12 Living Village Townfolk
   *   - 8 Story Guests
   *   - 8 Elemental Mana Spirits
   *
   * Derives discovery progress dynamically from live save state without mutating state
   * or changing SAVE_SCHEMA_VERSION = 7.
   */

  const CHAPTERS = [
    { id: 'all',      icon: '📚', label: 'All Lore',       shortLabel: 'All' },
    { id: 'lands',    icon: '🗺', label: 'Lands & Artifacts', shortLabel: 'Lands' },
    { id: 'arcs',     icon: '📜', label: 'Story Arcs',     shortLabel: 'Arcs' },
    { id: 'bosses',   icon: '👑', label: 'Boss Bestiary',  shortLabel: 'Bosses' },
    { id: 'townfolk', icon: '🎭', label: 'Townfolk',       shortLabel: 'Townfolk' },
    { id: 'guests',   icon: '🤝', label: 'Story Guests',   shortLabel: 'Guests' },
    { id: 'spirits',  icon: '✨', label: 'Mana Spirits',   shortLabel: 'Spirits' },
  ];

  const SCHOLAR_RANKS = [
    { minPct: 0,   icon: '🪶', title: 'Apprentice Page' },
    { minPct: 25,  icon: '📖', title: 'Storybook Chronicler' },
    { minPct: 50,  icon: '🦉', title: 'Domina Archivist' },
    { minPct: 75,  icon: '🌟', title: 'Sage of Fa\'Diel' },
    { minPct: 100, icon: '👑', title: 'Grand Lorekeeper' },
  ];

  function getScholarRank(pct) {
    const p = Math.max(0, Math.min(100, Number(pct) || 0));
    let rank = SCHOLAR_RANKS[0];
    for (const r of SCHOLAR_RANKS) {
      if (p >= r.minPct) rank = r;
    }
    return rank;
  }

  function _unique(arr) {
    return Array.from(new Set((arr || []).filter(Boolean)));
  }

  function _resolveQuestMap(Schemas) {
    const map = {};
    const q = Schemas && Schemas.QUESTS;
    if (!q) return map;
    if (Array.isArray(q)) {
      for (const item of q) {
        if (item && item.id) map[item.id] = item;
      }
    } else if (typeof q === 'object') {
      for (const [k, v] of Object.entries(q)) {
        if (v) map[v.id || k] = v;
      }
    }
    return map;
  }

  /**
   * Pure read-only catalog builder for all 104 Lore entries with cross-reference links.
   */
  function buildLoreCatalog(state, deps) {
    const lom = (deps && deps.LOM) || (root && root.LOM) || {};
    const Schemas = (deps && deps.Schemas) || lom.Schemas || {};
    const StoryArcs = (deps && deps.StoryArcs) || lom.StoryArcs || {};
    const VillageTheater = (deps && deps.VillageTheater) || lom.VillageTheater || {};
    const StoryGuests = (deps && deps.StoryGuests) || lom.StoryGuests || {};
    const BiomeAudio = (deps && deps.BiomeAudio) || lom.BiomeAudio || {};

    const s = state && typeof state === 'object' ? state : {};
    const placed = s.placedArtifacts || {};
    const invSet = new Set(Array.isArray(s.inventoryArtifacts) ? s.inventoryArtifacts : []);
    const completedQuests = new Set(Array.isArray(s.completedQuests) ? s.completedQuests : []);
    const activeQuests = new Set(Array.isArray(s.activeQuests) ? s.activeQuests : []);
    const completedArcs = new Set(Array.isArray(s.completedArcs) ? s.completedArcs : []);
    const bestiary = s.bestiary || {};
    const bossRematch = s.bossRematch || {};
    const vtState = s.villageTheater || {};
    const heartsMap = vtState.hearts || {};
    const sgState = s.storyGuests || {};
    const unlockedGuests = new Set(Array.isArray(sgState.unlocked) ? sgState.unlocked : []);
    const sanctLevels = (s.spiritSanctuary && s.spiritSanctuary.levels) || {};

    const questMap = _resolveQuestMap(Schemas);
    const questsByArtifact = {};
    for (const q of Object.values(questMap)) {
      if (q && q.targetArtifactId) {
        if (!questsByArtifact[q.targetArtifactId]) questsByArtifact[q.targetArtifactId] = [];
        questsByArtifact[q.targetArtifactId].push(q);
      }
    }

    // Map bosses to their source artifact(s) via encounters
    const bossesByArtifact = {};
    const artifactByBoss = {};
    for (const enc of Object.values(Schemas.ENCOUNTERS || {})) {
      if (!enc || !enc.artifactId || !Array.isArray(enc.waves)) continue;
      for (const wave of enc.waves) {
        for (const sp of wave || []) {
          const def = Schemas.ENEMIES && Schemas.ENEMIES[sp.type];
          if (def && def.isBoss) {
            if (!bossesByArtifact[enc.artifactId]) bossesByArtifact[enc.artifactId] = [];
            if (!bossesByArtifact[enc.artifactId].includes(sp.type)) bossesByArtifact[enc.artifactId].push(sp.type);
            if (!artifactByBoss[sp.type]) artifactByBoss[sp.type] = enc.artifactId;
          }
        }
      }
    }

    // Map arcs to artifacts
    const arcsList = Array.isArray(StoryArcs.STORY_ARCS) ? StoryArcs.STORY_ARCS : [];
    const arcsByArtifact = {};
    for (const arc of arcsList) {
      for (const qid of arc.questIds || []) {
        const q = questMap[qid];
        if (q && q.targetArtifactId) {
          if (!arcsByArtifact[q.targetArtifactId]) arcsByArtifact[q.targetArtifactId] = [];
          if (!arcsByArtifact[q.targetArtifactId].includes(arc.id)) arcsByArtifact[q.targetArtifactId].push(arc.id);
        }
      }
    }

    const entries = [];

    // 1. Lands & Artifacts (36)
    const spiritProfiles = Schemas.ARTIFACT_SPIRIT_PROFILES || {};
    const elemMeta = Schemas.ELEMENT_META || {};
    for (const [artId, art] of Object.entries(Schemas.ARTIFACTS || {})) {
      const pos = placed[artId] || null;
      const tile = pos && s.grid && s.grid[pos.row] && s.grid[pos.row][pos.col];
      const discovered = Boolean(pos || invSet.has(artId) || artId === 'mailbox');
      const cleared = Boolean(tile && tile.cleared);
      const spProf = spiritProfiles[artId] || {};
      const activeSpirits = Object.entries(spProf).filter(([, v]) => Number(v) > 0).map(([k]) => k);
      const biomeEntry = BiomeAudio && BiomeAudio.LAND_BIOME_MAP ? BiomeAudio.LAND_BIOME_MAP[artId] : null;
      const el = elemMeta[art.primaryElement] || { icon: '✨', label: art.primaryElement || 'Mana' };
      const landQuests = questsByArtifact[artId] || [];
      const related = _unique([
        ...activeSpirits.map((spId) => `spirit:${spId}`),
        ...(arcsByArtifact[artId] || []).map((arcId) => `arc:${arcId}`),
        ...(bossesByArtifact[artId] || []).map((bId) => `boss:${bId}`),
      ]);
      const facts = [
        `Artifact: ${art.name || artId} (${el.icon} ${el.label})`,
        pos ? `Placed on Map Tile (${pos.col + 1}, ${pos.row + 1})${cleared ? ' · ★ Cleared' : ' · Ready to Explore'}` : (invSet.has(artId) ? 'Held in Artifact Satchel' : 'Undiscovered Artifact'),
        activeSpirits.length > 0 ? `Radiates Spirits: ${activeSpirits.map((k) => `${k.toUpperCase()} +${spProf[k]}`).join(', ')}` : 'Neutral Mana Focus',
        biomeEntry && biomeEntry.theme ? `Biome Score: ${biomeEntry.theme}` : null,
        landQuests.length > 0 ? `Linked Quests (${landQuests.length}): ${landQuests.slice(0, 3).map((q) => q.title).join(' · ')}` : null,
      ].filter(Boolean);

      entries.push({
        id: `land:${artId}`,
        chapter: 'lands',
        entityId: artId,
        icon: art.icon || '🗺',
        title: art.landName || art.name || artId,
        subtitle: `${art.name || artId} · ${el.icon} ${el.label}`,
        image: art.bgImage || art.iconImage || null,
        discovered,
        badgeText: cleared ? '★ Cleared' : pos ? '🗺 Placed' : discovered ? '🎒 Owned' : '🔒 Unfound',
        summary: art.description || art.lore || `A storied realm of Fa'Diel awakened by the ${art.name || artId}.`,
        facts,
        relatedIds: related,
        jumpAction: pos ? { type: 'land', target: artId, label: '🗺 Highlight on 6×6 Map' } : { type: 'modal', target: 'quest_flowchart', label: '📜 View Quest Flowchart' },
        keywords: `${art.landName || ''} ${art.name || ''} ${artId} ${art.primaryElement || ''} ${activeSpirits.join(' ')}`,
      });
    }

    // 2. Story Arcs (20)
    for (const arc of arcsList) {
      const qids = Array.isArray(arc.questIds) ? arc.questIds : [];
      const doneCount = qids.filter((qid) => completedQuests.has(qid)).length;
      const anyActive = qids.some((qid) => activeQuests.has(qid));
      const isComplete = completedArcs.has(arc.id) || (qids.length > 0 && doneCount >= qids.length);
      const discovered = isComplete || doneCount > 0 || anyActive;
      const targetArts = _unique(qids.map((qid) => questMap[qid] && questMap[qid].targetArtifactId));
      const facts = [
        `Progress: ${doneCount}/${qids.length} Quests Completed${isComplete ? ' ★ ARC COMPLETE' : ''}`,
        arc.rewardGold ? `Arc Finale Bounty: +${arc.rewardGold}g${arc.rewardSeed ? ` · ${arc.rewardSeed}` : ''}` : null,
        ...qids.map((qid) => {
          const q = questMap[qid];
          const mark = completedQuests.has(qid) ? '☑' : activeQuests.has(qid) ? '▶' : '☐';
          return `${mark} ${q ? q.title : qid}`;
        }),
      ].filter(Boolean);

      entries.push({
        id: `arc:${arc.id}`,
        chapter: 'arcs',
        entityId: arc.id,
        icon: arc.icon || '📜',
        title: arc.title || arc.id,
        subtitle: `${doneCount}/${qids.length} Quests · ${isComplete ? 'Complete' : discovered ? 'In Progress' : 'Undiscovered'}`,
        image: targetArts[0] && Schemas.ARTIFACTS && Schemas.ARTIFACTS[targetArts[0]] ? Schemas.ARTIFACTS[targetArts[0]].bgImage : null,
        discovered,
        badgeText: isComplete ? '★ Complete' : discovered ? `${doneCount}/${qids.length}` : '🔒 Locked',
        summary: arc.epilogue || `A multi-episode fairytale chronicle spanning ${qids.length} quests across Fa'Diel.`,
        facts,
        relatedIds: _unique(targetArts.map((aid) => `land:${aid}`)),
        jumpAction: { type: 'modal', target: 'quest_flowchart', label: '📜 Open Quest Flowchart' },
        keywords: `${arc.title || ''} ${arc.id} ${qids.join(' ')}`,
      });
    }

    // 3. Boss Bestiary Lore (20)
    const counters = Schemas.ELEMENT_COUNTERS || {};
    for (const [bId, def] of Object.entries(Schemas.ENEMIES || {})) {
      if (!def || !def.isBoss || !def.portrait) continue;
      const kills = Number(bestiary[bId] || 0);
      const rmRec = bossRematch[bId] || null;
      const discovered = kills > 0 || Boolean(rmRec && rmRec.clears > 0);
      const el = elemMeta[def.element] || { icon: '✦', label: def.element || 'Arcane' };
      const weakElId = counters[def.element] || 'light';
      const weakEl = elemMeta[weakElId] || { icon: '✨', label: weakElId };
      const srcArtId = artifactByBoss[bId] || null;
      const related = _unique([
        srcArtId ? `land:${srcArtId}` : null,
        ...(srcArtId && arcsByArtifact[srcArtId] ? arcsByArtifact[srcArtId].map((a) => `arc:${a}`) : []),
      ]);
      const facts = [
        `Affinity: ${el.icon} ${el.label} · Weak to ${weakEl.icon} ${weakEl.label} (+25% DMG)`,
        `Base Stats: ${def.maxHp} HP · ${def.atk} ATK`,
        `Bestiary Defeats: ${kills}${rmRec && rmRec.bestTime ? ` · Rematch PB ${Number(rmRec.bestTime).toFixed(1)}s (${(rmRec.medal || 'clear').toUpperCase()})` : ''}`,
        srcArtId && Schemas.ARTIFACTS && Schemas.ARTIFACTS[srcArtId] ? `Signature Realm: ${Schemas.ARTIFACTS[srcArtId].landName}` : null,
      ].filter(Boolean);

      entries.push({
        id: `boss:${bId}`,
        chapter: 'bosses',
        entityId: bId,
        icon: '👑',
        title: def.name || bId,
        subtitle: `${el.icon} ${el.label} Boss · Weak vs ${weakEl.icon} ${weakEl.label}`,
        image: def.portrait,
        discovered,
        badgeText: rmRec && rmRec.medal === 'gold' ? '🥇 Gold' : discovered ? `⚔ ${kills}x` : '🔒 Unseen',
        summary: def.lore || def.title || `A legendary guardian ruling its storybook stage in Fa'Diel.`,
        facts,
        relatedIds: related,
        jumpAction: { type: 'modal', target: 'codex', label: '👑 Open Boss Rematch Codex' },
        keywords: `${def.name || ''} ${bId} ${def.element || ''} ${weakElId} boss`,
      });
    }

    // 4. Living Village Townfolk (12)
    for (const npc of VillageTheater.TOWNFOLK_CAST || []) {
      const hearts = Number(heartsMap[npc.id] || 0);
      const discovered = hearts > 0;
      const facts = [
        `Role: ${npc.role || 'Hillside Villager'}`,
        `Friendship: ${'♥'.repeat(Math.min(5, hearts))}${'♡'.repeat(Math.max(0, 5 - hearts))} (${hearts}/5 Hearts)`,
        npc.blessing ? `Active Blessing: ${npc.blessing.name || npc.blessing.summary || 'Village Boon'}` : null,
        npc.favoriteQuote ? `Quote: “${npc.favoriteQuote}”` : null,
      ].filter(Boolean);

      entries.push({
        id: `townfolk:${npc.id}`,
        chapter: 'townfolk',
        entityId: npc.id,
        icon: npc.icon || '🎭',
        title: npc.name || npc.id,
        subtitle: `${npc.role || 'Villager'} · ${hearts}/5 Hearts`,
        image: npc.portrait || null,
        discovered,
        badgeText: hearts >= 5 ? '💖 Best Friend' : hearts > 0 ? `♥ ${hearts}/5` : '👋 Unmet',
        summary: npc.bio || npc.desc || `${npc.name} visits the Hillside Village Square to share stories and favors.`,
        facts,
        relatedIds: ['land:mailbox'],
        jumpAction: { type: 'modal', target: 'village_theater', label: '🎭 Visit Hillside Village' },
        keywords: `${npc.name || ''} ${npc.id} ${npc.role || ''} villager townfolk`,
      });
    }

    // 5. Story Guests (8)
    for (const [gId, g] of Object.entries(StoryGuests.STORY_GUESTS || {})) {
      const discovered = unlockedGuests.has(gId);
      const bondXp = Number((sgState.bondXp && sgState.bondXp[gId]) || 0);
      const bondLv = StoryGuests.getGuestLevel ? StoryGuests.getGuestLevel(bondXp) : 1;
      const unlockQ = g.unlockQuestId ? questMap[g.unlockQuestId] : null;
      const unlockLandId = unlockQ && unlockQ.targetArtifactId ? `land:${unlockQ.targetArtifactId}` : null;
      const facts = [
        `Combat Role: ${g.roleLabel || g.role}`,
        `Bond Level: Lv.${bondLv} (${bondXp} Bond XP)`,
        g.bondAura ? `Bond Aura: ${g.bondAura.name} (${g.bondAura.summary})` : null,
        g.uniteArt ? `Synchro Unite Art: ${g.uniteArt.name}` : null,
        g.favoriteProduceId ? `Favorite Orchard Gift: ${g.favoriteProduceId.replace(/_/g, ' ')}` : null,
        unlockQ ? `Recruit Quest: ${unlockQ.title}` : null,
      ].filter(Boolean);

      entries.push({
        id: `guest:${gId}`,
        chapter: 'guests',
        entityId: gId,
        icon: g.icon || '🤝',
        title: g.name || gId,
        subtitle: `${g.title || g.roleLabel || 'Story Guest'} · Bond Lv.${bondLv}`,
        image: g.portrait || null,
        discovered,
        badgeText: discovered ? `🤝 Lv.${bondLv}` : '🔒 Unrecruited',
        summary: g.barkJoin || `${g.name} joins the Hero's dual-party adventures across Fa'Diel.`,
        facts,
        relatedIds: _unique([unlockLandId, 'land:mailbox']),
        jumpAction: { type: 'action', target: 'home', label: '🏡 Visit Guest Parlor' },
        keywords: `${g.name || ''} ${gId} ${g.title || ''} ${g.roleLabel || ''} guest`,
      });
    }

    // 6. 8 Elemental Mana Spirits (8)
    const spiritIds = ['wisp', 'shade', 'dryad', 'aura', 'sala', 'gnome', 'jinn', 'undine'];
    for (const spId of spiritIds) {
      const sp = (Schemas.MANA_SPIRITS && Schemas.MANA_SPIRITS[spId]) || { id: spId, name: spId, icon: '✨', element: 'light' };
      const lv = Number(sanctLevels[spId] || 0);
      const radiatedLands = Object.entries(spiritProfiles)
        .filter(([, prof]) => prof && Number(prof[spId]) > 0)
        .map(([artId]) => artId);
      const facts = [
        `Domain: ${sp.element ? sp.element.toUpperCase() : 'MANA'} · Sanctuary Harmony Lv.${lv}/5`,
        `Resonant Lands (${radiatedLands.length}): ${radiatedLands.slice(0, 4).map((aid) => (Schemas.ARTIFACTS && Schemas.ARTIFACTS[aid] ? Schemas.ARTIFACTS[aid].landName : aid)).join(' · ')}`,
        sp.desc || sp.blessing || 'Radiates elemental Mana across orthogonal neighbors on the 6×6 World Map.',
      ].filter(Boolean);

      entries.push({
        id: `spirit:${spId}`,
        chapter: 'spirits',
        entityId: spId,
        icon: sp.icon || '✨',
        title: `${sp.name || spId} — Spirit of ${(sp.element || 'Mana').toUpperCase()}`,
        subtitle: `Sanctuary Lv.${lv}/5 · ${radiatedLands.length} Resonant Lands`,
        image: null,
        discovered: true, // All 8 foundational Mana Spirits are known in Fa'Diel folklore
        badgeText: lv >= 5 ? '🌟 Lv.5 Max' : `🎵 Lv.${lv}/5`,
        summary: sp.desc || `${sp.name || spId} governs the flow of ${(sp.element || 'elemental')} Mana throughout Fa'Diel's 6×6 grid and Forge.`,
        facts,
        relatedIds: _unique(radiatedLands.slice(0, 6).map((aid) => `land:${aid}`)),
        jumpAction: { type: 'modal', target: 'spirit_sanctuary', label: '🎶 Open Spirit Sanctuary' },
        keywords: `${sp.name || ''} ${spId} ${sp.element || ''} mana spirit`,
      });
    }

    const byId = Object.fromEntries(entries.map((e) => [e.id, e]));
    const byChapter = {};
    for (const ch of CHAPTERS) {
      if (ch.id === 'all') continue;
      const list = entries.filter((e) => e.chapter === ch.id);
      const disc = list.filter((e) => e.discovered).length;
      byChapter[ch.id] = { total: list.length, discovered: disc, pct: list.length ? Math.round((disc / list.length) * 100) : 0 };
    }
    const discoveredTotal = entries.filter((e) => e.discovered).length;
    const pct = entries.length ? Math.round((discoveredTotal / entries.length) * 100) : 0;

    return {
      entries,
      byId,
      byChapter,
      total: entries.length,
      discovered: discoveredTotal,
      pct,
      scholarRank: getScholarRank(pct),
    };
  }

  function searchLoreCatalog(catalog, query, chapterId, filterMode) {
    if (!catalog || !Array.isArray(catalog.entries)) return [];
    const ch = chapterId && chapterId !== 'all' ? chapterId : null;
    const mode = filterMode || 'all';
    const q = String(query || '').trim().toLowerCase();
    const tokens = q ? q.split(/\s+/).filter(Boolean) : [];

    const out = [];
    for (const entry of catalog.entries) {
      if (ch && entry.chapter !== ch) continue;
      if (mode === 'discovered' && !entry.discovered) continue;
      if (mode === 'undiscovered' && entry.discovered) continue;
      if (tokens.length === 0) {
        out.push({ entry, score: entry.discovered ? 2 : 1 });
        continue;
      }
      const hayTitle = String(entry.title || '').toLowerCase();
      const haySub = String(entry.subtitle || '').toLowerCase();
      const hayKw = String(entry.keywords || '').toLowerCase();
      const haySum = String(entry.summary || '').toLowerCase();
      let ok = true;
      let score = 0;
      for (const tok of tokens) {
        if (hayTitle.includes(tok)) score += 10;
        else if (haySub.includes(tok)) score += 6;
        else if (hayKw.includes(tok)) score += 4;
        else if (haySum.includes(tok)) score += 2;
        else { ok = false; break; }
      }
      if (ok) out.push({ entry, score });
    }
    out.sort((a, b) => b.score - a.score);
    return out.map((x) => x.entry);
  }

  function formatScholarSummaryText(catalog, heroName) {
    if (!catalog) return 'Fa\'Diel World Atlas — Unavailable';
    const name = heroName || 'Storybook Hero';
    const r = catalog.scholarRank || getScholarRank(catalog.pct);
    const lines = [
      `📖 Fa'Diel World Atlas & Lore Encyclopedia — ${name}`,
      `${r.icon} Scholar Rank: ${r.title} (${catalog.discovered}/${catalog.total} · ${catalog.pct}%)`,
    ];
    for (const ch of CHAPTERS) {
      if (ch.id === 'all') continue;
      const st = catalog.byChapter[ch.id] || { discovered: 0, total: 0 };
      lines.push(`  ${ch.icon} ${ch.label}: ${st.discovered}/${st.total}`);
    }
    return lines.join('\n');
  }

  const api = {
    CHAPTERS,
    SCHOLAR_RANKS,
    getScholarRank,
    buildLoreCatalog,
    searchLoreCatalog,
    formatScholarSummaryText,
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.LOM = root.LOM || {};
    root.LOM.LoreCompendium = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
