/**
 * Milestone 3: Interwoven Multi-Episode Story Arcs, Arc Finale Epilogues &
 * Mana/Resonance-Gated Secret Encounters.
 *
 * Pure zero-build UMD/IIFE helper module shared by land_make.js
 * and headless Node verification tests.
 */
(function (root) {
  'use strict';

  const STORY_ARCS = [
    {
      id: 'faerie_rose_arc',
      title: 'Arc I: Faerie & Rose Folktales',
      icon: '🌹',
      questIds: [
        'teapots_lost_whistle',
        'embers_of_peddler_pip',
        'frogs_of_the_silver_bell',
        'ballad_of_the_faerie_bard',
        'duel_of_thornspire',
      ],
      finaleBanner: '🌹 ARC FINALE: ROSE & FAERIE CHRONICLE COMPLETE! 🌹',
      epilogue: "From Sir Kettleton's brass whistle to Lord Brambelot's fallen thorns, the wooded vales sing in peace once more.",
      rewardGold: 150,
      rewardSeed: 'oblong_seed',
    },
    {
      id: 'jumi_sanctuary_arc',
      title: 'Arc II: Jumi Starlight & Mana Finale',
      icon: '💎',
      questIds: [
        'weeping_stained_glass',
        'chronicles_of_sand_bard',
        'awakening_of_mana_goddess',
        'elegy_of_crystal_knight',
      ],
      finaleBanner: '💎 ARC FINALE: JUMI STARLIGHT & MANA SANCTUARY COMPLETE! 💎',
      epilogue: 'The prism of Lumina and the Astral Tear shine unbroken beneath the reborn Mana Tree.',
      rewardGold: 250,
      rewardSeed: 'spiny_seed',
    },
    {
      id: 'corsair_clockwork_arc',
      title: 'Arc III: Corsair & Clockwork Voyages',
      icon: '⚓',
      questIds: [
        'ballad_of_sunken_galley',
        'windup_tea_party',
      ],
      finaleBanner: '⚓ ARC FINALE: CORSAIR & CLOCKWORK CHRONICLE COMPLETE! ⚓',
      epilogue: "Captain Bones' galley sails fair winds while Professor Cogsworth's chimes keep time across Fa'Diel.",
      rewardGold: 180,
      rewardSeed: 'crooked_seed',
    },
  ];

  const SECRET_ENCOUNTERS = [
    {
      id: 'prismatic_mana_convergence',
      title: 'Secret: Prismatic Mana Convergence',
      icon: '✨',
      requireResonance: 'star_cathedral',
      orMinTileMana: 9,
      rewardGold: 150,
      rewardMaterial: 'astral_gem',
      desc: 'Awaken Star Cathedral Resonance or raise any Land to Mana ≥ 9 to reveal a hidden Mana-Crowned bounty!',
    },
    {
      id: 'crimson_clockwork_nexus',
      title: 'Secret: Clockwork Hearth Nexus',
      icon: '⚙',
      requireAnyResonance: ['eternal_clockwork', 'ember_hearth'],
      minPlacedLands: 4,
      rewardGold: 120,
      rewardMaterial: 'clockwork_gear',
      desc: 'Awaken Eternal Clockwork or Ember Hearth with 4+ placed Lands to uncover a hidden automaton cache!',
    },
  ];

  const SagaExpansion =
    typeof module !== 'undefined' && module.exports
      ? require('./saga_expansion.js')
      : (root.LOM && root.LOM.SagaExpansion) || null;
  if (SagaExpansion) {
    if (Array.isArray(SagaExpansion.SAGA_ARCS)) {
      STORY_ARCS.push(...SagaExpansion.SAGA_ARCS);
    }
    if (Array.isArray(SagaExpansion.SAGA_SECRET_ENCOUNTERS)) {
      SECRET_ENCOUNTERS.push(...SagaExpansion.SAGA_SECRET_ENCOUNTERS);
    }
  }

  const SagaEpilogue =
    typeof module !== 'undefined' && module.exports
      ? require('./saga_epilogue.js')
      : (root.LOM && root.LOM.SagaEpilogue) || null;
  if (SagaEpilogue) {
    if (Array.isArray(SagaEpilogue.SAGA_EPILOGUE_ARCS)) {
      STORY_ARCS.push(...SagaEpilogue.SAGA_EPILOGUE_ARCS);
    }
    if (Array.isArray(SagaEpilogue.SAGA_EPILOGUE_SECRET_ENCOUNTERS)) {
      SECRET_ENCOUNTERS.push(...SagaEpilogue.SAGA_EPILOGUE_SECRET_ENCOUNTERS);
    }
  }

  const GrandChronicle =
    typeof module !== 'undefined' && module.exports
      ? require('./grand_chronicle.js')
      : (root.LOM && root.LOM.GrandChronicle) || null;
  if (GrandChronicle) {
    if (Array.isArray(GrandChronicle.CHRONICLE_ARCS)) {
      STORY_ARCS.push(...GrandChronicle.CHRONICLE_ARCS);
    }
    if (Array.isArray(GrandChronicle.CHRONICLE_SECRET_ENCOUNTERS)) {
      SECRET_ENCOUNTERS.push(...GrandChronicle.CHRONICLE_SECRET_ENCOUNTERS);
    }
  }

  function evaluateStoryArcs(completedQuests, prevCompletedArcs) {
    const doneSet = new Set(completedQuests || []);
    const prevSet = new Set(prevCompletedArcs || []);
    const arcs = [];
    const completedArcIds = [];
    const newlyCompletedArcs = [];

    for (const arc of STORY_ARCS) {
      const totalCount = arc.questIds.length;
      const doneCount = arc.questIds.filter((qId) => doneSet.has(qId)).length;
      const complete = doneCount >= totalCount && totalCount > 0;
      const pct = totalCount > 0 ? Math.round((doneCount / totalCount) * 100) : 0;
      arcs.push({ ...arc, doneCount, totalCount, complete, pct });
      if (complete) {
        completedArcIds.push(arc.id);
        if (!prevSet.has(arc.id)) {
          newlyCompletedArcs.push(arc);
        }
      }
    }
    return { arcs, completedArcIds, newlyCompletedArcs };
  }

  function evaluateSecretEncounters(state) {
    if (!state) return { unlocked: [], newlyUnlocked: [] };
    const activeRes = new Set(state.activeResonances || []);
    const unlockedSet = new Set(state.unlockedSecretEncounters || []);
    const placedCount = state.placedArtifacts ? Object.keys(state.placedArtifacts).length : 0;
    let maxTileMana = 0;
    for (const row of state.grid || []) {
      for (const tile of row || []) {
        const tm = (tile && tile.modifiers && tile.modifiers.totalMana) || 0;
        if (tm > maxTileMana) maxTileMana = tm;
      }
    }

    const newlyUnlocked = [];
    for (const sec of SECRET_ENCOUNTERS) {
      if (unlockedSet.has(sec.id)) continue;
      let met = false;
      if (sec.requireResonance && activeRes.has(sec.requireResonance)) met = true;
      if (sec.orMinTileMana && maxTileMana >= sec.orMinTileMana) met = true;
      if (Array.isArray(sec.requireAnyResonance) && sec.minPlacedLands) {
        if (placedCount >= sec.minPlacedLands && sec.requireAnyResonance.some((r) => activeRes.has(r))) {
          met = true;
        }
      }
      if (met) {
        unlockedSet.add(sec.id);
        newlyUnlocked.push(sec);
      }
    }
    return { unlocked: Array.from(unlockedSet), newlyUnlocked };
  }

  function getArcProgressSummary(state) {
    const evalRes = evaluateStoryArcs(state && state.completedQuests, state && state.completedArcs);
    const totalArcs = STORY_ARCS.length;
    const completedCount = evalRes.completedArcIds.length;
    const secretsCount = (state && Array.isArray(state.unlockedSecretEncounters)) ? state.unlockedSecretEncounters.length : 0;
    return {
      arcs: evalRes.arcs,
      completedCount,
      totalArcs,
      secretsCount,
      totalSecrets: SECRET_ENCOUNTERS.length,
    };
  }

  const api = {
    STORY_ARCS,
    SECRET_ENCOUNTERS,
    evaluateStoryArcs,
    evaluateSecretEncounters,
    getArcProgressSummary,
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.LOM = root.LOM || {};
    root.LOM.StoryArcs = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
