/**
 * Fa'Diel Chronicles — Interactive Story Arc Quest Flowchart, Secret Dependency Tracker
 * & 7-Day Mana Calendar Overworld Weather Profiles.
 *
 * Pure zero-build UMD/IIFE module shared by main.js and headless Node verification tests.
 */
(function (root) {
  'use strict';

  const DAY_WEATHER_MAP = {
    mana_holy:  { phase: 'Radiant Dawn',   icon: '✨', tint: 'rgba(255, 240, 178, 0.20)', moteColor: '#ffe066', moteChar: '✦' },
    salamander: { phase: 'Amber Noon',     icon: '🔥', tint: 'rgba(235, 132, 74, 0.16)',  moteColor: '#ff7b47', moteChar: '•' },
    undine:     { phase: 'Misty Morning',  icon: '💧', tint: 'rgba(110, 186, 232, 0.17)', moteColor: '#69c6ff', moteChar: '°' },
    dryad:      { phase: 'Sunlit Canopy',  icon: '🌿', tint: 'rgba(114, 194, 126, 0.16)', moteColor: '#74d680', moteChar: '🍃' },
    jinn:       { phase: 'Breezy Dusk',    icon: '🍃', tint: 'rgba(114, 224, 206, 0.14)', moteColor: '#72efdd', moteChar: '～' },
    gnome:      { phase: 'Ochre Twilight', icon: '◆',  tint: 'rgba(196, 139, 59, 0.16)',  moteColor: '#d9a452', moteChar: '◆' },
    aura:       { phase: 'Starlit Night',  icon: '☾',  tint: 'rgba(72, 54, 128, 0.22)',   moteColor: '#d0bfff', moteChar: '✧' },
  };

  function getManaDayWeather(dayObj) {
    const id = (dayObj && dayObj.id) || 'mana_holy';
    const spec = DAY_WEATHER_MAP[id] || DAY_WEATHER_MAP.mana_holy;
    return Object.assign({ id }, spec);
  }

  function _evalSecretRequirements(sec, state, activeRes, placedCount, maxTileMana, Schemas) {
    const reqs = [];
    const resList = (Schemas && Schemas.WORLD_RESONANCES) || [];
    const resName = (rid) => {
      const r = resList.find((x) => x.id === rid);
      return r ? `${r.icon} ${r.name}` : rid;
    };
    if (sec.requireResonance) {
      reqs.push({ label: `Resonance: ${resName(sec.requireResonance)}`, met: activeRes.has(sec.requireResonance) });
    }
    if (Array.isArray(sec.requireAnyResonance) && sec.requireAnyResonance.length > 0) {
      const anyMet = sec.requireAnyResonance.some((rid) => activeRes.has(rid));
      reqs.push({ label: `Any: ${sec.requireAnyResonance.map(resName).join(' / ')}`, met: anyMet });
    }
    if (typeof sec.orMinTileMana === 'number') {
      reqs.push({ label: `Or Tile Mana ≥ ${sec.orMinTileMana} (now ${maxTileMana})`, met: maxTileMana >= sec.orMinTileMana });
    }
    if (typeof sec.minTileMana === 'number') {
      reqs.push({ label: `Tile Mana ≥ ${sec.minTileMana} (now ${maxTileMana})`, met: maxTileMana >= sec.minTileMana });
    }
    if (typeof sec.minPlacedLands === 'number') {
      reqs.push({ label: `Placed Lands ≥ ${sec.minPlacedLands} (now ${placedCount})`, met: placedCount >= sec.minPlacedLands });
    }
    if (reqs.length === 0) {
      reqs.push({ label: sec.desc || 'Explore Fa\'Diel to reveal', met: false });
    }
    return reqs;
  }

  function buildQuestFlowchart(state, Schemas, StoryArcs) {
    const st = state || {};
    const schemas = Schemas || (typeof module !== 'undefined' && module.exports ? require('./schemas.js') : (root.LOM && root.LOM.Schemas)) || { QUESTS: [], ARTIFACTS: {}, WORLD_RESONANCES: [] };
    const storyArcs = StoryArcs || (typeof module !== 'undefined' && module.exports ? require('./story_arcs.js') : (root.LOM && root.LOM.StoryArcs)) || { STORY_ARCS: [], SECRET_ENCOUNTERS: [] };

    const doneSet = new Set(st.completedQuests || []);
    const activeSet = new Set(st.activeQuests || []);
    const invSet = new Set(st.inventoryArtifacts || []);
    const placedMap = st.placedArtifacts || {};
    const activeRes = new Set(st.activeResonances || []);
    const unlockedSecSet = new Set(st.unlockedSecretEncounters || []);
    const placedCount = Object.keys(placedMap).length;

    let maxTileMana = 0;
    for (const row of st.grid || []) {
      for (const tile of row || []) {
        const tm = (tile && tile.modifiers && tile.modifiers.totalMana) || 0;
        if (tm > maxTileMana) maxTileMana = tm;
      }
    }

    const questMap = new Map();
    for (const q of schemas.QUESTS || []) questMap.set(q.id, q);

    const buildEpisode = (qId) => {
      const q = questMap.get(qId);
      if (!q) return null;
      const reqIds = (q.trigger && Array.isArray(q.trigger.requiredArtifacts)) ? q.trigger.requiredArtifacts : [];
      const requiredArtifacts = reqIds.map((aid) => {
        const art = (schemas.ARTIFACTS && schemas.ARTIFACTS[aid]) || { name: aid, icon: '🗺' };
        return {
          id: aid,
          name: art.name,
          landName: art.landName || art.name,
          icon: art.icon || '🗺',
          placed: Boolean(placedMap[aid]),
          inInventory: invSet.has(aid),
        };
      });
      const status = doneSet.has(q.id) ? 'complete' : activeSet.has(q.id) ? 'active' : 'dormant';
      const targetPlaced = Boolean(q.targetArtifactId && placedMap[q.targetArtifactId]);
      const allReqsPlaced = requiredArtifacts.every((r) => r.placed);
      return {
        id: q.id,
        title: q.title,
        npcName: q.npcName || '',
        npcIcon: q.npcIcon || '📖',
        status,
        targetArtifactId: q.targetArtifactId || null,
        targetPlaced,
        allReqsPlaced,
        canJumpNow: status !== 'complete' && targetPlaced,
        missingInSatchel: requiredArtifacts.find((r) => !r.placed && r.inInventory) || null,
        requiredArtifacts,
      };
    };

    const assignedIds = new Set();
    const arcs = (storyArcs.STORY_ARCS || []).map((arc) => {
      const episodes = [];
      for (const qId of arc.questIds || []) {
        assignedIds.add(qId);
        const ep = buildEpisode(qId);
        if (ep) episodes.push(ep);
      }
      const doneCount = episodes.filter((e) => e.status === 'complete').length;
      const activeCount = episodes.filter((e) => e.status === 'active').length;
      const totalCount = episodes.length;
      return {
        id: arc.id,
        title: arc.title,
        icon: arc.icon || '📖',
        rewardGold: arc.rewardGold || 0,
        doneCount,
        activeCount,
        totalCount,
        complete: totalCount > 0 && doneCount >= totalCount,
        pct: totalCount > 0 ? Math.round((doneCount / totalCount) * 100) : 0,
        episodes,
      };
    });

    const unassignedQuests = [];
    for (const q of schemas.QUESTS || []) {
      if (!assignedIds.has(q.id)) {
        const ep = buildEpisode(q.id);
        if (ep) unassignedQuests.push(ep);
      }
    }

    const secrets = (storyArcs.SECRET_ENCOUNTERS || []).map((sec) => ({
      id: sec.id,
      title: sec.title,
      icon: sec.icon || '✨',
      desc: sec.desc || '',
      rewardGold: sec.rewardGold || 0,
      rewardMaterial: sec.rewardMaterial || null,
      unlocked: unlockedSecSet.has(sec.id),
      requirements: _evalSecretRequirements(sec, st, activeRes, placedCount, maxTileMana, schemas),
    }));

    const readyQuests = [...arcs.flatMap((a) => a.episodes), ...unassignedQuests].filter((e) => e.canJumpNow).length;
    return {
      totals: {
        totalQuests: (schemas.QUESTS || []).length,
        completedQuests: doneSet.size,
        activeQuests: activeSet.size,
        readyQuests,
        totalArcs: arcs.length,
        completedArcs: arcs.filter((a) => a.complete).length,
        totalSecrets: secrets.length,
        unlockedSecrets: secrets.filter((s) => s.unlocked).length,
      },
      arcs,
      unassignedQuests,
      secrets,
    };
  }

  function filterFlowchartArcs(arcs, filterMode) {
    const mode = filterMode || 'all';
    const list = Array.isArray(arcs) ? arcs : [];
    if (mode === 'active') return list.filter((a) => !a.complete && a.activeCount > 0);
    if (mode === 'ready') return list.filter((a) => a.episodes.some((e) => e.canJumpNow));
    if (mode === 'complete') return list.filter((a) => a.complete);
    return list;
  }

  const api = {
    DAY_WEATHER_MAP,
    getManaDayWeather,
    buildQuestFlowchart,
    filterFlowchartArcs,
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.LOM = root.LOM || {};
    root.LOM.QuestFlowchart = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
