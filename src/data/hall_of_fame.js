(function (root) {
  'use strict';

  /**
   * Combat Hall of Fame & Custom Boss Arena Sandbox for Fa'Diel Chronicles.
   * Zero-build UMD/IIFE module — Save Schema v7 compatible (additive backfill).
   *
   * - Lifetime Battle Telemetry tracker (Battles Won, Peak Single Hit, Max Combo,
   *   Total Parries, Shadowsteps, Air-Juggles, Bosses Defeated & Sandbox Runs).
   * - 8 Unlockable Hero Mastery Titles with equippable passive Flair Auras.
   * - Custom Boss Arena Sandbox: pick any of 20 Bosses + 6 Signature Stages +
   *   6 Elemental Weathers + Infinite ST / No-Death Practice / 1.5x Mythic Sparring.
   */

  const SANDBOX_STAGES = [
    { id: 'mana_apex',   name: 'Mana Sanctuary Apex',  icon: '🌌', bgImage: 'assets/backgrounds/mana_sanctuary_apex.jpg' },
    { id: 'gorgon',      name: 'Gorgon Crater',        icon: '🌋', bgImage: 'assets/backgrounds/gorgon_crater.jpg' },
    { id: 'underworld',  name: 'Underworld Gates',     icon: '☾',  bgImage: 'assets/backgrounds/underworld_gates.jpg' },
    { id: 'starlight',   name: 'Jumi Starlight Core',  icon: '💎', bgImage: 'assets/backgrounds/jumi_starlight_core.jpg' },
    { id: 'polpota',     name: 'Polpota Harbor',       icon: '🌊', bgImage: 'assets/backgrounds/polpota_harbor.jpg' },
    { id: 'junkyard',    name: 'Clockwork Junkyard',   icon: '⚙',  bgImage: 'assets/backgrounds/junkyard_clockwork.jpg' },
  ];

  const STAGE_BY_ID = Object.fromEntries(SANDBOX_STAGES.map((s) => [s.id, s]));

  const SANDBOX_WEATHERS = [
    { id: 'light', name: 'Radiant Sunbeams', icon: '☀' },
    { id: 'fire',  name: 'Cinder Heatwave',  icon: '🔥' },
    { id: 'water', name: 'Silver Mist',      icon: '💧' },
    { id: 'earth', name: 'Pollen Gale',      icon: '🌿' },
    { id: 'wind',  name: 'Tempest Gusts',    icon: '🍃' },
    { id: 'dark',  name: 'Eclipse Dusk',     icon: '☾' },
  ];

  const MASTERY_TITLES = [
    {
      id: 'first_blood',
      name: "Fa'Diel Vanguard",
      icon: '⚔',
      color: '#ffd43b',
      requirement: 'Win 1 Battle',
      check: (r) => (r.battlesWon || 0) >= 1,
      desc: '+1 Hero ATK & +10 Max HP',
      aura: { atkBonus: 1, hpBonus: 10 },
    },
    {
      id: 'combo_virtuoso',
      name: 'Combo Virtuoso',
      icon: '🔥',
      color: '#ff922b',
      requirement: 'Reach 25+ Max Combo',
      check: (r) => (r.maxCombo || 0) >= 25,
      desc: '+2 Hero ATK & +4% Move Speed',
      aura: { atkBonus: 2, speedBonus: 0.04 },
    },
    {
      id: 'parry_bastion',
      name: 'Aegis Parrymaster',
      icon: '🛡',
      color: '#74c0fc',
      requirement: 'Land 10+ Lifetime Parries',
      check: (r) => (r.totalParries || 0) >= 10,
      desc: '+3 DEF & +0.05s Parry Window',
      aura: { defBonus: 3, parryBonus: 0.05 },
    },
    {
      id: 'shadow_dancer',
      name: 'Phantom Shadowstep',
      icon: '💨',
      color: '#63e6be',
      requirement: 'Execute 10+ Shadowsteps',
      check: (r) => (r.totalShadowsteps || 0) >= 10,
      desc: '+5% Crit Chance & +5% Move Speed',
      aura: { critBonus: 0.05, speedBonus: 0.05 },
    },
    {
      id: 'sky_juggler',
      name: 'Skyward Juggler',
      icon: '🌪',
      color: '#72efdd',
      requirement: 'Land 15+ Air-Juggles',
      check: (r) => (r.totalAirJuggles || 0) >= 15,
      desc: '+2 Hero ATK & +10% ST Charge',
      aura: { atkBonus: 2, stMultBonus: 0.10 },
    },
    {
      id: 'titan_breaker',
      name: 'Titan Breaker',
      icon: '💥',
      color: '#ff6b4a',
      requirement: 'Deal 150+ Peak Single Hit',
      check: (r) => (r.peakHit || 0) >= 150,
      desc: '+3 Hero ATK & +10% Boss DMG',
      aura: { atkBonus: 3, bossDmgPct: 10 },
    },
    {
      id: 'boss_slayer',
      name: 'Pantheon Slayer',
      icon: '👑',
      color: '#ff6ec7',
      requirement: 'Defeat 10+ Bosses',
      check: (r) => (r.totalBossesDefeated || 0) >= 10,
      desc: '+4 Hero ATK, +30 Max HP & +12% Boss DMG',
      aura: { atkBonus: 4, hpBonus: 30, bossDmgPct: 12 },
    },
    {
      id: 'sandbox_savant',
      name: 'Grand Tactician',
      icon: '🧪',
      color: '#b197fc',
      requirement: 'Complete 3+ Sandbox Drills',
      check: (r) => (r.sandboxSessions || 0) >= 3,
      desc: '+2 Hero ATK, +15 Max HP & +8% ST Charge',
      aura: { atkBonus: 2, hpBonus: 15, stMultBonus: 0.08 },
    },
  ];

  const TITLE_BY_ID = Object.fromEntries(MASTERY_TITLES.map((t) => [t.id, t]));

  function createDefaultHallOfFameState() {
    return {
      records: {
        battlesWon: 0,
        peakHit: 0,
        maxCombo: 0,
        totalParries: 0,
        totalShadowsteps: 0,
        totalAirJuggles: 0,
        totalBossesDefeated: 0,
        sandboxSessions: 0,
      },
      unlockedTitles: [],
      activeTitleId: null,
    };
  }

  function ensureHallOfFameState(state) {
    if (!state || typeof state !== 'object') return createDefaultHallOfFameState();
    const def = createDefaultHallOfFameState();
    if (!state.hallOfFame || typeof state.hallOfFame !== 'object') {
      state.hallOfFame = def;
      return state.hallOfFame;
    }
    const hof = state.hallOfFame;
    if (!hof.records || typeof hof.records !== 'object') hof.records = Object.assign({}, def.records);
    for (const k of Object.keys(def.records)) {
      if (typeof hof.records[k] !== 'number' || !Number.isFinite(hof.records[k]) || hof.records[k] < 0) {
        hof.records[k] = 0;
      }
    }
    if (!Array.isArray(hof.unlockedTitles)) hof.unlockedTitles = [];
    hof.unlockedTitles = Array.from(new Set(hof.unlockedTitles.filter((id) => Boolean(TITLE_BY_ID[id]))));
    if (hof.activeTitleId !== null && (!TITLE_BY_ID[hof.activeTitleId] || !hof.unlockedTitles.includes(hof.activeTitleId))) {
      hof.activeTitleId = null;
    }
    return hof;
  }

  function recordBattleTelemetry(state, telemetry) {
    const hof = ensureHallOfFameState(state);
    const t = telemetry || {};
    const r = hof.records;
    if (t.isSandbox) {
      r.sandboxSessions += 1;
    } else if (t.victory !== false) {
      r.battlesWon += 1;
    }
    if (typeof t.peakHit === 'number' && t.peakHit > r.peakHit) r.peakHit = Math.round(t.peakHit);
    if (typeof t.maxCombo === 'number' && t.maxCombo > r.maxCombo) r.maxCombo = Math.round(t.maxCombo);
    if (typeof t.parries === 'number' && t.parries > 0) r.totalParries += Math.round(t.parries);
    if (typeof t.shadowsteps === 'number' && t.shadowsteps > 0) r.totalShadowsteps += Math.round(t.shadowsteps);
    if (typeof t.airJuggles === 'number' && t.airJuggles > 0) r.totalAirJuggles += Math.round(t.airJuggles);
    if (typeof t.bossKills === 'number' && t.bossKills > 0) r.totalBossesDefeated += Math.round(t.bossKills);

    const newlyUnlocked = [];
    for (const title of MASTERY_TITLES) {
      if (!hof.unlockedTitles.includes(title.id) && title.check(r)) {
        hof.unlockedTitles.push(title.id);
        newlyUnlocked.push(title);
        if (Array.isArray(state.diary)) {
          state.diary.push(`🏆 HALL OF FAME TITLE UNLOCKED: ${title.icon} "${title.name}" — ${title.desc}!`);
        }
      }
    }
    return { ok: true, records: Object.assign({}, r), newlyUnlocked };
  }

  function equipMasteryTitle(state, titleId) {
    const hof = ensureHallOfFameState(state);
    if (titleId === null || titleId === '') {
      hof.activeTitleId = null;
      return { ok: true, activeTitleId: null };
    }
    const t = TITLE_BY_ID[titleId];
    if (!t) return { ok: false, reason: 'Unknown Mastery Title.' };
    if (!hof.unlockedTitles.includes(titleId)) {
      return { ok: false, reason: `Unlock "${t.name}" (${t.requirement}) first!` };
    }
    hof.activeTitleId = titleId;
    return { ok: true, activeTitleId: titleId, title: t };
  }

  function buildSandboxEncounter(bossId, options, Schemas) {
    const opts = options || {};
    const enemies = (Schemas && Schemas.ENEMIES) || {};
    const bossDef = enemies[bossId] && enemies[bossId].isBoss ? enemies[bossId] : Object.values(enemies).find((e) => e && e.isBoss);
    if (!bossDef) return null;
    const stage = STAGE_BY_ID[opts.stageId] || SANDBOX_STAGES[0];
    const weatherId = SANDBOX_WEATHERS.some((w) => w.id === opts.weatherId) ? opts.weatherId : 'light';
    return {
      id: `sandbox_${bossDef.id}`,
      title: `🏆 SANDBOX: ${bossDef.name}`,
      artifactId: 'mana_seed',
      bgImage: stage.bgImage,
      isSandbox: true,
      sandboxOptions: {
        bossId: bossDef.id,
        stageId: stage.id,
        weatherId,
        infiniteSt: Boolean(opts.infiniteSt),
        practiceInvuln: Boolean(opts.practiceInvuln),
        mythicSparring: Boolean(opts.mythicSparring),
      },
      waves: [[{ type: bossDef.id, x: 720, z: 360 }]],
    };
  }

  function getHallOfFameBonuses(state) {
    const hof = ensureHallOfFameState(state);
    const activeTitle = hof.activeTitleId ? TITLE_BY_ID[hof.activeTitleId] : null;
    const a = activeTitle ? (activeTitle.aura || {}) : {};
    return {
      unlockedCount: hof.unlockedTitles.length,
      totalTitles: MASTERY_TITLES.length,
      activeTitle,
      atkBonus: a.atkBonus || 0,
      defBonus: a.defBonus || 0,
      hpBonus: a.hpBonus || 0,
      critBonus: a.critBonus || 0,
      speedBonus: a.speedBonus || 0,
      stMultBonus: a.stMultBonus || 0,
      parryBonus: a.parryBonus || 0,
      bossDmgPct: a.bossDmgPct || 0,
    };
  }

  function summarizeHallOfFame(state, Schemas) {
    const hof = ensureHallOfFameState(state);
    const bonuses = getHallOfFameBonuses(state);
    const bosses = Object.values((Schemas && Schemas.ENEMIES) || {})
      .filter((e) => e && e.isBoss)
      .map((b) => ({ id: b.id, name: b.name, element: b.element || 'fire', maxHp: b.maxHp }));
    return {
      records: Object.assign({}, hof.records),
      bonuses,
      bosses,
      stages: SANDBOX_STAGES,
      weathers: SANDBOX_WEATHERS,
      titles: MASTERY_TITLES.map((t) =>
        Object.assign({}, t, {
          unlocked: hof.unlockedTitles.includes(t.id),
          isActive: hof.activeTitleId === t.id,
        })
      ),
    };
  }

  const api = {
    SANDBOX_STAGES,
    STAGE_BY_ID,
    SANDBOX_WEATHERS,
    MASTERY_TITLES,
    TITLE_BY_ID,
    createDefaultHallOfFameState,
    ensureHallOfFameState,
    recordBattleTelemetry,
    equipMasteryTitle,
    buildSandboxEncounter,
    getHallOfFameBonuses,
    summarizeHallOfFame,
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.LOM = root.LOM || {};
    root.LOM.HallOfFame = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
