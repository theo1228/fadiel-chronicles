(function (root) {
  'use strict';

  /**
   * Overworld Resonance Oracle & 6x6 Star-Chart Advisor
   * Pure, read-only strategic intelligence engine for the 6x6 Land Make World Map:
   *  - Scans every Artifact in `state.inventoryArtifacts` across all legal (col, row) tiles
   *  - Scores each candidate placement by:
   *      1. Newly awakened World Resonances (+120 each + permanent stat bonus summary)
   *      2. Pending Quest Prerequisite / Element Unlocks (+70 each)
   *      3. Home Treehouse Forge Mana Synergy (+25 if adjacent to `mailbox`)
   *      4. Projected Tile Total Mana & Distance Loot Bonus
   *  - Returns Top-N ranked placement recommendations (deterministic tie-breaking)
   *  - Also scans placed 6x6 Lands for the Top-N Ready Expeditions (Active World Events,
   *    Active Folktale Quests, and highest-yield uncleared Lands)
   *  - Never mutates `state`.
   */

  const GRID_SIZE = 6;

  function _resolveDeps(deps) {
    const lom = (deps && deps.LOM) || (root && root.LOM) || {};
    const LandMake = (deps && deps.LandMake) || lom.LandMake || null;
    const Schemas = (deps && deps.Schemas) || lom.Schemas || null;
    return { LandMake, Schemas };
  }

  function _getNeighbors(col, row) {
    const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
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

  function _findUnlockedQuestsIfPlaced(state, artifactId, col, row, Schemas) {
    if (!Schemas || !Schemas.QUESTS) return [];
    const completed = new Set(state.completedQuests || []);
    const active = new Set(state.activeQuests || []);
    const placedIds = new Set(Object.keys(state.placedArtifacts || {}));
    placedIds.add(artifactId);

    const art = Schemas.ARTIFACTS && Schemas.ARTIFACTS[artifactId];
    const artBase = (art && art.baseMana) || {};
    const artRad = (art && art.radiation) || {};
    const tileMana = (state.grid && state.grid[row] && state.grid[row][col] && state.grid[row][col].mana) || {};

    const hits = [];
    for (const q of Object.values(Schemas.QUESTS)) {
      if (completed.has(q.id) || active.has(q.id)) continue;
      const trig = q.trigger || {};
      const reqArts = Array.isArray(trig.requiredArtifacts) ? trig.requiredArtifacts : [];
      if (!reqArts.every((id) => placedIds.has(id))) continue;

      // Did placing this artifact newly satisfy requiredArtifacts or minElementOnLand?
      const neededArtifact = reqArts.includes(artifactId) && !state.placedArtifacts[artifactId];
      let satisfiesElement = true;
      let boostedElement = false;
      if (trig.minElementOnLand) {
        const targetId = trig.minElementOnLand.landArtifact;
        const el = trig.minElementOnLand.element;
        const needLv = trig.minElementOnLand.level || 1;
        if (targetId === artifactId) {
          const projectedEl = Math.min(5, (tileMana[el] || 0) + (artBase[el] || 0));
          satisfiesElement = projectedEl >= needLv;
          boostedElement = satisfiesElement;
        } else if (state.placedArtifacts && state.placedArtifacts[targetId]) {
          const pos = state.placedArtifacts[targetId];
          const curTile = state.grid[pos.row][pos.col];
          const curEl = (curTile && curTile.mana && curTile.mana[el]) || 0;
          const isAdj = Math.abs(pos.col - col) + Math.abs(pos.row - row) === 1;
          const nextEl = Math.min(5, curEl + (isAdj ? (artRad[el] || 0) : 0));
          satisfiesElement = nextEl >= needLv;
          boostedElement = isAdj && curEl < needLv && nextEl >= needLv;
        } else {
          satisfiesElement = false;
        }
      }

      if (satisfiesElement && (neededArtifact || boostedElement)) {
        hits.push({
          id: q.id,
          title: q.title,
          arc: q.arc || 'Folktale',
        });
      }
    }
    return hits;
  }

  /**
   * Evaluate all legal (artifactId, col, row) placements and return top `limit` recommendations.
   */
  function recommendPlacements(state, deps, limit = 3) {
    if (!state || !Array.isArray(state.grid) || !Array.isArray(state.inventoryArtifacts)) {
      return [];
    }
    const { LandMake, Schemas } = _resolveDeps(deps);
    if (!LandMake || !Schemas || !Schemas.ARTIFACTS) return [];
    if (state.inventoryArtifacts.length === 0) return [];

    const uniqueSatchel = Array.from(new Set(state.inventoryArtifacts)).filter((id) => Boolean(Schemas.ARTIFACTS[id]));
    const homePos = state.placedArtifacts && state.placedArtifacts.mailbox;
    const candidates = [];

    for (const artifactId of uniqueSatchel) {
      for (let r = 0; r < GRID_SIZE; r++) {
        for (let c = 0; c < GRID_SIZE; c++) {
          const pv = LandMake.previewArtifactPlacement(state, artifactId, c, r);
          if (!pv || !pv.ok) continue;

          const newResonances = Array.isArray(pv.resonances) ? pv.resonances : [];
          const unlockedQuests = _findUnlockedQuestsIfPlaced(state, artifactId, c, r, Schemas);
          const art = pv.artifact || Schemas.ARTIFACTS[artifactId];

          const tileBaseSum = Object.values(art.baseMana || {}).reduce((a, b) => a + b, 0);
          const existingTileMana = (state.grid[r][c].modifiers && state.grid[r][c].modifiers.totalMana) || 0;
          const projectedMana = tileBaseSum + existingTileMana;

          const adjToHome = Boolean(homePos && Math.abs(homePos.col - c) + Math.abs(homePos.row - r) === 1);
          const distLoot = (pv.distanceScaling && pv.distanceScaling.lootBonusPct) || 0;
          const neighborCount = _getNeighbors(c, r).filter((nb) => Boolean(state.grid[nb.row][nb.col].artifactId)).length;

          // Score formula: Resonances > Quest Unlocks > Home Forge Synergy > Projected Mana & Neighbor Density
          let score = 0;
          const reasons = [];

          if (newResonances.length > 0) {
            score += newResonances.length * 120;
            reasons.push(`★ Awakens ${newResonances.map((x) => `${x.icon || '✨'} ${x.name}`).join(', ')}`);
          }
          if (unlockedQuests.length > 0) {
            score += unlockedQuests.length * 70;
            reasons.push(`📖 Unlocks ${unlockedQuests.slice(0, 2).map((q) => `"${q.title}"`).join(', ')}`);
          }
          if (adjToHome) {
            score += 25;
            reasons.push('🏡 Boosts Home Mana Forge');
          }
          if (projectedMana > 0) {
            score += projectedMana * 4;
          }
          if (distLoot > 0) {
            score += Math.round(distLoot * 0.4);
          }
          score += neighborCount * 6;
          if (reasons.length === 0) {
            reasons.push(`✦ Projected ${projectedMana} Mana${distLoot > 0 ? ` · +${distLoot}% Loot` : ''}`);
          }

          candidates.push({
            artifactId,
            artifact: art,
            col: c,
            row: r,
            score,
            newResonances,
            unlockedQuests,
            adjToHome,
            projectedMana,
            distLootPct: distLoot,
            radiationSummary: pv.radiationSummary || '',
            reasons,
          });
        }
      }
    }

    candidates.sort((a, b) =>
      b.score - a.score ||
      b.newResonances.length - a.newResonances.length ||
      b.unlockedQuests.length - a.unlockedQuests.length ||
      b.projectedMana - a.projectedMana ||
      a.row - b.row ||
      a.col - b.col ||
      a.artifactId.localeCompare(b.artifactId)
    );

    // Deduplicate by artifactId first so Top 3 showcases diverse satchel choices when possible,
    // then fill with remaining highest-scoring distinct tiles if fewer than `limit` artifacts exist.
    const picked = [];
    const seenArtifacts = new Set();
    for (const cand of candidates) {
      if (picked.length >= limit) break;
      if (!seenArtifacts.has(cand.artifactId)) {
        seenArtifacts.add(cand.artifactId);
        picked.push(cand);
      }
    }
    if (picked.length < limit) {
      for (const cand of candidates) {
        if (picked.length >= limit) break;
        if (!picked.includes(cand)) picked.push(cand);
      }
    }

    return picked.map((item, idx) => Object.assign({}, item, { rank: idx + 1 }));
  }

  /**
   * Scan placed 6x6 Lands and return the Top `limit` highest-priority ready Expeditions:
   *  1. Active World Events (Shifting Mana Rift, Wandering Caravan, Elemental Ley-Line Surge)
   *  2. Active Folktale Quest Targets
   *  3. Uncleared Playable Lands sorted by total Mana / Loot%
   */
  function recommendExpeditions(state, deps, limit = 3) {
    if (!state || !Array.isArray(state.grid)) return [];
    const { Schemas } = _resolveDeps(deps);
    if (!Schemas || !Schemas.ARTIFACTS) return [];

    const activeQuestByLand = {};
    for (const qid of (state.activeQuests || [])) {
      const q = Schemas.QUESTS && Schemas.QUESTS[qid];
      if (q && q.targetArtifactId) activeQuestByLand[q.targetArtifactId] = q;
    }

    const we = state.worldEvents || {};
    const riftArtId = we.activeRift && !we.activeRift.cleared ? we.activeRift.artifactId : null;
    const caravanArtId = we.caravan && !we.caravan.ambushCleared ? we.caravan.artifactId : null;
    const surgeArtId = we.surge ? we.surge.artifactId : null;

    const list = [];
    for (let r = 0; r < GRID_SIZE; r++) {
      for (let c = 0; c < GRID_SIZE; c++) {
        const tile = state.grid[r][c];
        if (!tile || !tile.artifactId || tile.artifactId === 'mailbox') continue;
        const art = Schemas.ARTIFACTS[tile.artifactId];
        if (!art || art.landType === 'home') continue;

        let score = 0;
        const tags = [];
        let kind = 'explore';

        if (tile.artifactId === riftArtId) {
          score += 160;
          kind = 'world_event';
          tags.push('🌀 Active Mana Rift');
        }
        if (tile.artifactId === caravanArtId) {
          score += 130;
          kind = 'world_event';
          tags.push('🐪 Caravan Ambush');
        }
        if (tile.artifactId === surgeArtId) {
          score += 110;
          kind = 'world_event';
          tags.push('⚡ Ley-Line Surge (+40% Loot)');
        }
        if (activeQuestByLand[tile.artifactId]) {
          score += 120;
          if (kind === 'explore') kind = 'quest';
          tags.push(`📖 Quest: ${activeQuestByLand[tile.artifactId].title}`);
        }
        if (!tile.cleared) {
          score += 60;
          tags.push('✨ First-Clear Bonus');
        }
        const totalMana = (tile.modifiers && tile.modifiers.totalMana) || 0;
        const lootPct = (tile.modifiers && tile.modifiers.lootBonusPct) || 0;
        score += totalMana * 3 + Math.round(lootPct * 0.5);

        list.push({
          artifactId: tile.artifactId,
          artifact: art,
          col: c,
          row: r,
          kind,
          cleared: Boolean(tile.cleared),
          totalMana,
          lootPct,
          score,
          tags: tags.length > 0 ? tags : [`✦ ${totalMana} Mana · +${lootPct}% Loot`],
        });
      }
    }

    list.sort((a, b) => b.score - a.score || a.row - b.row || a.col - b.col);
    return list.slice(0, limit).map((item, idx) => Object.assign({}, item, { rank: idx + 1 }));
  }

  function summarizeOracle(state, deps) {
    const placements = recommendPlacements(state, deps, 3);
    const expeditions = recommendExpeditions(state, deps, 3);
    const satchelCount = Array.isArray(state && state.inventoryArtifacts) ? state.inventoryArtifacts.length : 0;
    const placedCount = state && state.placedArtifacts ? Object.keys(state.placedArtifacts).length : 0;
    const activeResCount = Array.isArray(state && state.activeResonances) ? state.activeResonances.length : 0;
    const totalResCount = deps && deps.Schemas && Array.isArray(deps.Schemas.WORLD_RESONANCES)
      ? deps.Schemas.WORLD_RESONANCES.length
      : (root.LOM && root.LOM.Schemas && Array.isArray(root.LOM.Schemas.WORLD_RESONANCES) ? root.LOM.Schemas.WORLD_RESONANCES.length : 26);

    const bestPlacement = placements[0] || null;
    const bestExpedition = expeditions[0] || null;
    const headline = bestPlacement
      ? `Best Move: Place ${bestPlacement.artifact.icon} ${bestPlacement.artifact.landName} at (${bestPlacement.col + 1},${bestPlacement.row + 1})`
      : (bestExpedition
        ? `Next Adventure: ${bestExpedition.artifact.icon} ${bestExpedition.artifact.landName} (${bestExpedition.tags[0]})`
        : 'All Lands placed — choose any Land on the parchment or visit Home Treehouse!');

    return {
      placements,
      expeditions,
      bestPlacement,
      bestExpedition,
      satchelCount,
      placedCount,
      activeResCount,
      totalResCount,
      headline,
    };
  }

  const OverworldOracle = {
    recommendPlacements,
    recommendExpeditions,
    summarizeOracle,
  };

  root.LOM = root.LOM || {};
  root.LOM.OverworldOracle = OverworldOracle;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = OverworldOracle;
  }
})(typeof window !== 'undefined' ? window : globalThis);
