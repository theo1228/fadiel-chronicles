(function (root) {
  'use strict';

  /**
   * Endgame Run Chronicles Archive (Spire, Labyrinth, Guild Hall & Boss Rush)
   * Pure zero-build UMD/IIFE module — Save Schema v7 compatible (additive backfill).
   *
   * - Archives up to MAX_RUNS (24) recent endgame runs across 4 modes:
   *     1. spire      (🗼 Endless Mana Spire)
   *     2. labyrinth  (🌳 Mana Tree Labyrinth)
   *     3. guild      (🛡 Guild Boss Contract)
   *     4. boss_rush  (🏆 Boss Rush Coliseum)
   * - Maintains automatic Personal-Best Showcase Plaques per mode (persisted across NG+)
   * - Provides mode filtering, Copyable Shareable Run Card text (`formatRunCardText`),
   *   and non-mutating summary payloads for the Hall of Fame 3rd tab.
   */

  const MAX_RUNS = 24;

  const MODES = [
    { id: 'all',       icon: '✦',  label: 'All Modes',          color: '#e0a526' },
    { id: 'spire',     icon: '🗼', label: 'Endless Spire',      color: '#b197fc' },
    { id: 'labyrinth', icon: '🌳', label: 'Mana Labyrinth',     color: '#69db7c' },
    { id: 'guild',     icon: '🛡', label: 'Guild Contracts',    color: '#ff922b' },
    { id: 'boss_rush', icon: '🏆', label: 'Boss Rush Coliseum', color: '#ffd43b' },
  ];

  const MODE_BY_ID = Object.fromEntries(MODES.map((m) => [m.id, m]));
  const VALID_RUN_MODES = new Set(['spire', 'labyrinth', 'guild', 'boss_rush']);
  const GUILD_RANK_ORDER = { C: 1, B: 2, A: 3, S: 4, 'S+': 5 };

  function createDefaultRunChroniclesState() {
    return {
      runs: [],
      personalBests: {
        spire: null,
        labyrinth: null,
        guild: null,
        boss_rush: null,
      },
      totalArchived: 0,
    };
  }

  function ensureRunChroniclesState(state) {
    if (!state || typeof state !== 'object') return createDefaultRunChroniclesState();
    const def = createDefaultRunChroniclesState();
    if (!state.runChronicles || typeof state.runChronicles !== 'object') {
      state.runChronicles = def;
      return state.runChronicles;
    }
    const rc = state.runChronicles;
    if (!Array.isArray(rc.runs)) rc.runs = [];
    rc.runs = rc.runs
      .filter((r) => r && typeof r === 'object' && VALID_RUN_MODES.has(r.mode))
      .slice(0, MAX_RUNS);
    if (!rc.personalBests || typeof rc.personalBests !== 'object') {
      rc.personalBests = Object.assign({}, def.personalBests);
    }
    for (const k of VALID_RUN_MODES) {
      if (rc.personalBests[k] !== null && (typeof rc.personalBests[k] !== 'object' || rc.personalBests[k].mode !== k)) {
        rc.personalBests[k] = null;
      }
    }
    if (typeof rc.totalArchived !== 'number' || !Number.isFinite(rc.totalArchived) || rc.totalArchived < 0) {
      rc.totalArchived = rc.runs.length;
    }
    return rc;
  }

  function _isBetterPersonalBest(mode, candidate, existing) {
    if (!existing) return true;
    if (mode === 'spire') {
      return (candidate.floor || 0) > (existing.floor || 0) ||
        ((candidate.floor || 0) === (existing.floor || 0) && (candidate.peakHit || 0) > (existing.peakHit || 0));
    }
    if (mode === 'labyrinth') {
      const cWin = candidate.outcome === 'conquered' ? 1 : 0;
      const eWin = existing.outcome === 'conquered' ? 1 : 0;
      if (cWin !== eWin) return cWin > eWin;
      if ((candidate.tier || 0) !== (existing.tier || 0)) return (candidate.tier || 0) > (existing.tier || 0);
      return (candidate.petals || 0) > (existing.petals || 0);
    }
    if (mode === 'guild') {
      const cRank = GUILD_RANK_ORDER[candidate.huntRank] || 0;
      const eRank = GUILD_RANK_ORDER[existing.huntRank] || 0;
      if (cRank !== eRank) return cRank > eRank;
      return (candidate.seals || 0) > (existing.seals || 0);
    }
    if (mode === 'boss_rush') {
      const cSec = candidate.durationSec > 0 ? candidate.durationSec : 99999;
      const eSec = existing.durationSec > 0 ? existing.durationSec : 99999;
      return cSec < eSec;
    }
    return false;
  }

  function recordEndgameRun(state, entry) {
    const rc = ensureRunChroniclesState(state);
    const e = entry || {};
    if (!VALID_RUN_MODES.has(e.mode)) {
      return { ok: false, reason: 'Invalid Endgame Run Chronicle mode.' };
    }

    const activeWeapon = (state && state.hero && state.hero.weapon && state.hero.weapon.classId) || 'sword';
    const activeBuild = state && state.buildLoadouts && state.buildLoadouts.activeProfileId && state.buildLoadouts.slots && state.buildLoadouts.slots[state.buildLoadouts.activeProfileId]
      ? state.buildLoadouts.slots[state.buildLoadouts.activeProfileId].name
      : null;

    const run = {
      id: `run_${Date.now()}_${rc.totalArchived + 1}`,
      mode: e.mode,
      title: String(e.title || (MODE_BY_ID[e.mode] && MODE_BY_ID[e.mode].label) || e.mode).slice(0, 48),
      outcome: String(e.outcome || 'cleared'),
      grade: String(e.grade || 'A'),
      weaponClass: String(e.weaponClass || activeWeapon),
      buildName: e.buildName !== undefined ? e.buildName : activeBuild,
      durationSec: Number(Math.max(0, Number(e.durationSec) || 0).toFixed(1)),
      peakHit: Math.max(0, Math.round(Number(e.peakHit) || 0)),
      maxCombo: Math.max(0, Math.floor(Number(e.maxCombo) || 0)),
      // Mode-specific fields
      floor: Math.max(0, Math.floor(Number(e.floor) || 0)),
      boonsCount: Math.max(0, Math.floor(Number(e.boonsCount) || 0)),
      tier: Math.max(0, Math.floor(Number(e.tier) || 0)),
      cursesCount: Math.max(0, Math.floor(Number(e.cursesCount) || 0)),
      petals: Math.max(0, Math.floor(Number(e.petals) || 0)),
      huntRank: e.huntRank ? String(e.huntRank) : null,
      affixCount: Math.max(0, Math.floor(Number(e.affixCount) || 0)),
      seals: Math.max(0, Math.floor(Number(e.seals) || 0)),
      medal: e.medal ? String(e.medal) : null,
      recordedAt: new Date().toISOString(),
    };

    rc.runs.unshift(run);
    if (rc.runs.length > MAX_RUNS) rc.runs.length = MAX_RUNS;
    rc.totalArchived += 1;

    const isNewPersonalBest = _isBetterPersonalBest(run.mode, run, rc.personalBests[run.mode]);
    if (isNewPersonalBest) {
      rc.personalBests[run.mode] = Object.assign({}, run);
    }

    return { ok: true, run, isNewPersonalBest, totalArchived: rc.totalArchived };
  }

  function clearRunHistory(state) {
    const rc = ensureRunChroniclesState(state);
    rc.runs = [];
    return { ok: true, preservedBests: Object.values(rc.personalBests).filter(Boolean).length };
  }

  function formatRunHeadline(run) {
    if (!run) return '';
    if (run.mode === 'spire') {
      return `Floor ${run.floor} · ${run.boonsCount} Boon${run.boonsCount === 1 ? '' : 's'} · Peak ${run.peakHit}`;
    }
    if (run.mode === 'labyrinth') {
      return `Tier ${run.tier}/7 (${run.outcome}) · +${run.petals} Petals · ${run.boonsCount} Boons / ${run.cursesCount} Curses`;
    }
    if (run.mode === 'guild') {
      return `Rank ${run.huntRank || 'C'} (${run.affixCount} Affixes) · +${run.seals} Seals · ${run.durationSec}s`;
    }
    if (run.mode === 'boss_rush') {
      return `${run.medal ? `${run.medal.toUpperCase()} Medal · ` : ''}${run.durationSec}s · Peak ${run.peakHit}`;
    }
    return `${run.outcome} · ${run.durationSec}s`;
  }

  function formatRunCardText(run, heroName) {
    if (!run) return '';
    const m = MODE_BY_ID[run.mode] || { icon: '📜', label: run.mode };
    const who = heroName || 'Hero of Fa\'Diel';
    const buildPart = run.buildName ? ` [${run.buildName}]` : '';
    return [
      `${m.icon} Fa'Diel Chronicles — ${run.title}`,
      `Hero: ${who} · Weapon: ${run.weaponClass}${buildPart} · Grade: ${run.grade}`,
      `Result: ${formatRunHeadline(run)}`,
      `Stats: ${run.durationSec}s · Peak Hit ${run.peakHit} · Max Combo ${run.maxCombo}`,
    ].join('\n');
  }

  function summarizeRunChronicles(state, modeFilter = 'all') {
    const rc = ensureRunChroniclesState(state);
    const filter = MODE_BY_ID[modeFilter] ? modeFilter : 'all';
    const filteredRuns = filter === 'all'
      ? rc.runs.slice()
      : rc.runs.filter((r) => r.mode === filter);

    const bestCards = ['spire', 'labyrinth', 'guild', 'boss_rush'].map((mid) => {
      const meta = MODE_BY_ID[mid];
      const best = rc.personalBests[mid] || null;
      return {
        mode: mid,
        icon: meta.icon,
        label: meta.label,
        color: meta.color,
        best,
        summaryText: best ? formatRunHeadline(best) : 'No archived runs yet',
      };
    });

    return {
      filter,
      modes: MODES,
      runs: filteredRuns,
      totalStored: rc.runs.length,
      totalArchived: rc.totalArchived,
      bestCards,
    };
  }

  const RunChronicles = {
    MAX_RUNS,
    MODES,
    MODE_BY_ID,
    createDefaultRunChroniclesState,
    ensureRunChroniclesState,
    recordEndgameRun,
    clearRunHistory,
    formatRunHeadline,
    formatRunCardText,
    summarizeRunChronicles,
  };

  root.LOM = root.LOM || {};
  root.LOM.RunChronicles = RunChronicles;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = RunChronicles;
  }
})(typeof window !== 'undefined' ? window : globalThis);
