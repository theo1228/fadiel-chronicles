(function (root) {
  'use strict';

  /**
   * 2.5D Combat Visual Juice & Victory Telemetry Helper
   * Pure zero-build UMD/IIFE module shared by combat_25d.js, renderer.js, main.js & tests.
   *
   * Provides:
   *  - Element-tinted watercolor Slash Ribbon palettes (`ELEMENT_RIBBON_PALETTES`)
   *  - Animated Style Rank Medallion snapshot (`computeStyleRankSnapshot`)
   *  - Victory Battle Telemetry Breakdown & MVP Combat Highlight (`buildVictoryTelemetry`)
   *  - Clean HTML card formatter for Story Victory Modals (`formatVictoryTelemetryHtml`)
   */

  const ELEMENT_RIBBON_PALETTES = {
    fire:  { core: '#fff3bf', wash: '#ff6b35', glow: '#ffa94d', label: 'Fire' },
    water: { core: '#e7f5ff', wash: '#339af0', glow: '#74c0fc', label: 'Water' },
    earth: { core: '#ebfbee', wash: '#51cf66', glow: '#a9e34b', label: 'Earth' },
    wind:  { core: '#e6fcf5', wash: '#20c997', glow: '#63e6be', label: 'Wind' },
    light: { core: '#fff9db', wash: '#ffd43b', glow: '#ffe066', label: 'Light' },
    dark:  { core: '#f3f0ff', wash: '#845ef7', glow: '#b197fc', label: 'Dark' },
    none:  { core: '#fffdf5', wash: '#e0a526', glow: '#f8d97c', label: 'Steel' },
  };

  const STYLE_TIERS = [
    { rank: 'D',  minCombo: 0,  nextCombo: 4,  color: '#adb5bd', feverPct: 0,  label: 'Warmup' },
    { rank: 'C',  minCombo: 4,  nextCombo: 8,  color: '#74c0fc', feverPct: 10, label: 'Cruising' },
    { rank: 'B',  minCombo: 8,  nextCombo: 14, color: '#69db7c', feverPct: 20, label: 'Bravura' },
    { rank: 'A',  minCombo: 14, nextCombo: 22, color: '#ffa94d', feverPct: 32, label: 'Artful' },
    { rank: 'S',  minCombo: 22, nextCombo: 32, color: '#ffd43b', feverPct: 42, label: 'Sublime' },
    { rank: 'S+', minCombo: 32, nextCombo: 32, color: '#ff6b6b', feverPct: 50, label: 'Sovereign' },
  ];

  function getRibbonPalette(elementId) {
    const key = String(elementId || 'none').toLowerCase();
    return ELEMENT_RIBBON_PALETTES[key] || ELEMENT_RIBBON_PALETTES.none;
  }

  function createSlashRibbonSpec(opts) {
    const o = opts || {};
    const pal = getRibbonPalette(o.element);
    const kind = o.kind || 'light';
    const isHeavy = kind === 'heavy' || kind === 'charged' || kind === 'finisher';
    const isCharged = kind === 'charged' || kind === 'finisher';
    const facing = o.facing === -1 ? -1 : 1;
    const baseRadius = o.radius || (isCharged ? 64 : isHeavy ? 52 : 40);
    const maxLife = isCharged ? 0.34 : isHeavy ? 0.27 : 0.21;
    const sweep = isCharged ? 2.55 : isHeavy ? 2.15 : 1.75;
    const tilt = typeof o.comboStep === 'number' ? (o.comboStep % 2 === 0 ? -0.45 : 0.35) : -0.25;
    const startAngle = facing === 1 ? -sweep * 0.55 + tilt : Math.PI - sweep * 0.45 - tilt;
    const endAngle = startAngle + (facing === 1 ? sweep : -sweep);
    return {
      x: Number(o.x) || 0,
      y: Number(o.y) || 0,
      z: Number(o.z) || 0,
      facing,
      radius: baseRadius,
      width: isCharged ? 16 : isHeavy ? 12 : 8.5,
      startAngle,
      endAngle,
      coreColor: pal.core,
      washColor: pal.wash,
      glowColor: pal.glow,
      kind,
      life: maxLife,
      maxLife,
    };
  }

  function computeStyleRankSnapshot(comboCount) {
    const c = Math.max(0, Math.floor(Number(comboCount) || 0));
    let tier = STYLE_TIERS[0];
    for (const t of STYLE_TIERS) {
      if (c >= t.minCombo) tier = t;
    }
    const span = Math.max(1, tier.nextCombo - tier.minCombo);
    const progress = tier.rank === 'S+' ? 1 : Math.max(0, Math.min(1, (c - tier.minCombo) / span));
    return {
      rank: tier.rank,
      combo: c,
      color: tier.color,
      feverPct: tier.feverPct,
      label: tier.label,
      progress: Number(progress.toFixed(3)),
      active: c >= 3,
    };
  }

  function _pickMvpHighlight(st, maxCombo) {
    const candidates = [
      { score: (st.parriesLanded || 0) * 28, icon: '🛡', title: 'Parry Virtuoso', detail: `${st.parriesLanded || 0} Perfect Parr${(st.parriesLanded || 0) === 1 ? 'y' : 'ies'}` },
      { score: (st.shadowsteps || 0) * 24, icon: '💨', title: 'Shadowstep Dancer', detail: `${st.shadowsteps || 0} Perfect Dodge${(st.shadowsteps || 0) === 1 ? '' : 's'}` },
      { score: (st.reactionsTriggered || 0) * 30, icon: '⚡', title: 'Elemental Maestro', detail: `${st.reactionsTriggered || 0} Elemental Reaction${(st.reactionsTriggered || 0) === 1 ? '' : 's'}` },
      { score: (st.airJuggles || 0) * 22, icon: '🌪', title: 'Skyborne Juggler', detail: `${st.airJuggles || 0} Air Juggle${(st.airJuggles || 0) === 1 ? '' : 's'}` },
      { score: (st.awakenedFinishersUsed || 0) * 26, icon: '✨', title: 'Awakened Blade', detail: `${st.awakenedFinishersUsed || 0} Evolved Finisher${(st.awakenedFinishersUsed || 0) === 1 ? '' : 's'}` },
      { score: (st.instrumentsPlayed || 0) * 20, icon: '🎵', title: 'Harmonic Virtuoso', detail: `${st.instrumentsPlayed || 0} Mana Recital${(st.instrumentsPlayed || 0) === 1 ? '' : 's'}` },
      { score: (maxCombo || 0) * 4.5, icon: '🌟', title: 'Relentless Rhythm', detail: `${maxCombo || 0}-Hit Peak Combo` },
      { score: (st.peakHit || 0) * 0.45, icon: '💥', title: 'Crushing Blow', detail: `${st.peakHit || 0} Peak Single Hit` },
    ];
    candidates.sort((a, b) => b.score - a.score);
    const best = candidates[0];
    if (!best || best.score <= 0) {
      return { icon: '⚔', title: 'Swift Victory', detail: 'Clean storybook skirmish!' };
    }
    return { icon: best.icon, title: best.title, detail: best.detail };
  }

  function buildVictoryTelemetry(combat) {
    const st = (combat && combat.stats) || {};
    const durationSec = Math.max(0.5, Number((combat && combat.elapsed) || 1));
    const totalDmg = Math.max(0, Math.round(st.damageDealt || 0));
    const dps = Math.round(totalDmg / durationSec);
    const maxCombo = Math.max(0, Math.floor((combat && combat.maxCombo) || 0));
    const peakHit = Math.max(0, Math.round(st.peakHit || 0));
    const parries = Math.max(0, Math.floor(st.parriesLanded || 0));
    const shadowsteps = Math.max(0, Math.floor(st.shadowsteps || 0));
    const airJuggles = Math.max(0, Math.floor(st.airJuggles || 0));
    const reactions = Math.max(0, Math.floor(st.reactionsTriggered || 0));
    const crits = Math.max(0, Math.floor(st.critsLanded || 0));
    const hpRatio = combat && combat.player && combat.player.maxHp > 0
      ? Math.max(0, Math.min(1, combat.player.hp / combat.player.maxHp))
      : 1;

    const stylePoints =
      maxCombo * 3 +
      parries * 16 +
      shadowsteps * 14 +
      airJuggles * 10 +
      reactions * 18 +
      (st.awakenedFinishersUsed || 0) * 12 +
      Math.round(hpRatio * 35);

    let grade = 'C';
    let gradeColor = '#74c0fc';
    if (stylePoints >= 115) { grade = 'S+'; gradeColor = '#ff6b6b'; }
    else if (stylePoints >= 85) { grade = 'S'; gradeColor = '#ffd43b'; }
    else if (stylePoints >= 55) { grade = 'A'; gradeColor = '#ffa94d'; }
    else if (stylePoints >= 32) { grade = 'B'; gradeColor = '#69db7c'; }

    const mvp = _pickMvpHighlight(st, maxCombo);

    return {
      grade,
      gradeColor,
      stylePoints,
      durationSec: Number(durationSec.toFixed(1)),
      totalDamage: totalDmg,
      dps,
      peakHit,
      maxCombo,
      parries,
      shadowsteps,
      airJuggles,
      reactions,
      crits,
      hpPct: Math.round(hpRatio * 100),
      mvp,
    };
  }

  function formatVictoryTelemetryHtml(tel) {
    if (!tel) return '';
    return `
      <div style="margin-top:8px;padding:8px 10px;border-radius:9px;border:1.5px solid #d5bd8a;background:rgba(255,250,235,0.92);text-align:left;font-size:0.75rem;">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px;border-bottom:1px dashed #d3b479;padding-bottom:4px;">
          <span><b>📊 Battle Telemetry Breakdown</b> · ${tel.mvp.icon} <b>MVP: ${tel.mvp.title}</b> (${tel.mvp.detail})</span>
          <span style="padding:1px 8px;border-radius:999px;background:#2b1e14;color:${tel.gradeColor};font-weight:800;font-size:0.74rem;">★ GRADE ${tel.grade}</span>
        </div>
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:5px;">
          <div>⏱ Time: <b>${tel.durationSec}s</b></div>
          <div>🔥 DPS: <b>${tel.dps}/s</b></div>
          <div>💥 Peak Hit: <b>${tel.peakHit}</b></div>
          <div>🌟 Max Combo: <b>${tel.maxCombo}</b></div>
          <div>🛡 Parry/Dodge: <b>${tel.parries}/${tel.shadowsteps}</b></div>
          <div>⚡ Juggle/React: <b>${tel.airJuggles}/${tel.reactions}</b></div>
        </div>
      </div>
    `;
  }

  const CombatTelemetry = {
    ELEMENT_RIBBON_PALETTES,
    STYLE_TIERS,
    getRibbonPalette,
    createSlashRibbonSpec,
    computeStyleRankSnapshot,
    buildVictoryTelemetry,
    formatVictoryTelemetryHtml,
  };

  root.LOM = root.LOM || {};
  root.LOM.CombatTelemetry = CombatTelemetry;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = CombatTelemetry;
  }
})(typeof window !== 'undefined' ? window : globalThis);
