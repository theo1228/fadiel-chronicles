(function (root) {
  'use strict';

  /**
   * ⚔️ Secret of Mana Action-Grid & Companion AI Tactics (`LOM.CompanionTactics`)
   * Pure zero-build UMD/IIFE module powering a classic 5×5 Action-Grid Matrix
   * (`aggression` -2..+2 × `approach` -2..+2), 6 programmable Gambit priority rules
   * (up to 3 active slots), 4 one-click Mana tactical presets, an interactive SVG
   * Action-Grid renderer, and live AI multiplier compilation for Pet, Golem & Story Guest.
   *
   * Save Schema Policy: Keeps SAVE_SCHEMA_VERSION = 7 (neutral (0,0) default on fresh saves).
   */

  const GRID_MIN = -2;
  const GRID_MAX = 2;
  const MAX_ACTIVE_GAMBITS = 3;

  const GAMBITS = [
    {
      id: 'emergency_mend',
      icon: '💚',
      name: 'Emergency Mend',
      trigger: 'Hero HP < 50%',
      effect: 'Companion pulses +12 HP recovery (10s CD) & hugs close.',
      shortLabel: 'Mend <50%',
      color: '#51cf66',
    },
    {
      id: 'boss_break_punish',
      icon: '💥',
      name: 'Boss Break Punisher',
      trigger: 'Boss Guard-Broken',
      effect: 'Allies unleash +30% burst DMG & 25% faster attacks on Staggered Bosses.',
      shortLabel: 'Break +30%',
      color: '#ff922b',
    },
    {
      id: 'sync_combo_chain',
      icon: '⚡',
      name: 'Sync-Combo Chain',
      trigger: 'Hero Heavy / ST',
      effect: '-35% Companion Sync cooldown & +15% Sync Follow-Up damage.',
      shortLabel: 'Sync +15%',
      color: '#ffd43b',
    },
    {
      id: 'telegraph_intercept',
      icon: '🛡',
      name: 'Telegraph Interceptor',
      trigger: 'Foe Wind-Up Near Hero',
      effect: 'Companion intercepts lunging foes with a 0.9s stun tackle (6s CD).',
      shortLabel: 'Intercept',
      color: '#74c0fc',
    },
    {
      id: 'crystal_vacuum',
      icon: '✨',
      name: 'Crystal & Berry Vacuum',
      trigger: 'Drops on Field',
      effect: 'Expands Pet pickup magnet (+70px) & grants +4 ST on crystal sweep.',
      shortLabel: 'Vacuum +ST',
      color: '#b197fc',
    },
    {
      id: 'low_hp_finisher',
      icon: '🔥',
      name: 'Low-HP Finisher',
      trigger: 'Enemy HP < 35%',
      effect: 'Allies prioritize wounded foes with +20% execution damage.',
      shortLabel: 'Execute +20%',
      color: '#ff6b6b',
    },
  ];

  const GAMBIT_BY_ID = Object.fromEntries(GAMBITS.map((g) => [g.id, g]));

  const PRESETS = [
    {
      id: 'balanced_classic',
      icon: '⚖',
      name: 'Balanced Classic',
      aggression: 0,
      approach: 0,
      activeGambits: [],
      desc: 'Classic neutral Mana formation — steady flanks, balanced spacing, zero overrides.',
    },
    {
      id: 'vanguard_blitz',
      icon: '⚔',
      name: 'Vanguard Blitz',
      aggression: 2,
      approach: 2,
      activeGambits: ['boss_break_punish', 'sync_combo_chain', 'low_hp_finisher'],
      desc: 'Full-offense Secret of Mana blitz — tight flanking, rapid strikes & Break punishment.',
    },
    {
      id: 'iron_bastion',
      icon: '🛡',
      name: 'Iron Bastion',
      aggression: -2,
      approach: -1,
      activeGambits: ['emergency_mend', 'telegraph_intercept', 'boss_break_punish'],
      desc: 'Protective bodyguard formation — intercepts wind-ups and mends Hero HP under 50%.',
    },
    {
      id: 'astral_support',
      icon: '✨',
      name: 'Astral Support',
      aggression: -1,
      approach: -2,
      activeGambits: ['crystal_vacuum', 'emergency_mend', 'sync_combo_chain'],
      desc: 'Ranged crystal-sweeping & ST-battery formation keeping your ST & HP topped off.',
    },
  ];

  const PRESET_BY_ID = Object.fromEntries(PRESETS.map((p) => [p.id, p]));

  function clampAxis(v) {
    const n = Math.round(Number(v) || 0);
    return Math.max(GRID_MIN, Math.min(GRID_MAX, n));
  }

  function normalizeGambitList(list) {
    if (!Array.isArray(list)) return [];
    const seen = new Set();
    const out = [];
    for (const id of list) {
      if (typeof id === 'string' && GAMBIT_BY_ID[id] && !seen.has(id)) {
        seen.add(id);
        out.push(id);
        if (out.length >= MAX_ACTIVE_GAMBITS) break;
      }
    }
    return out;
  }

  function createDefaultTacticsState() {
    return {
      aggression: 0,
      approach: 0,
      activeGambits: [],
      activePresetId: 'balanced_classic',
    };
  }

  function ensureTacticsState(state) {
    if (!state || typeof state !== 'object') return createDefaultTacticsState();
    const ct = state.companionTactics;
    if (!ct || typeof ct !== 'object') {
      state.companionTactics = createDefaultTacticsState();
      return state.companionTactics;
    }
    ct.aggression = clampAxis(ct.aggression);
    ct.approach = clampAxis(ct.approach);
    ct.activeGambits = normalizeGambitList(ct.activeGambits);
    if (ct.activePresetId && !PRESET_BY_ID[ct.activePresetId]) {
      ct.activePresetId = null;
    }
    return ct;
  }

  function getQuadrantMeta(aggression, approach) {
    const agg = clampAxis(aggression);
    const app = clampAxis(approach);
    if (agg === 0 && app === 0) {
      return { id: 'balanced', icon: '⚖', label: 'Balanced Formation', color: '#e8c474' };
    }
    if (agg >= 1 && app >= 1) {
      return { id: 'vanguard', icon: '⚔', label: 'Vanguard Blitz', color: '#ff8a4c' };
    }
    if (agg >= 1 && app <= 0) {
      return { id: 'skirmisher', icon: '🏹', label: 'Skirmish Striker', color: '#ffd166' };
    }
    if (agg <= -1 && app >= 1) {
      return { id: 'sentinel', icon: '🛡', label: 'Close Sentinel', color: '#74c0fc' };
    }
    if (agg <= -1 && app <= 0) {
      return { id: 'guardian', icon: '💚', label: 'Astral Guardian', color: '#69db7c' };
    }
    return app > 0
      ? { id: 'point', icon: '🐾', label: 'Point Flanker', color: '#ffe066' }
      : { id: 'support', icon: '✨', label: 'Rear Support', color: '#b197fc' };
  }

  /**
   * Compiles raw tactics state into clean live Combat25D modifiers.
   * Neutral (0, 0) with 0 Gambits yields strictly 1.00x / 0-bonus values.
   */
  function compileTacticsProfile(tacticsInput) {
    const raw = (tacticsInput && tacticsInput.companionTactics) ? tacticsInput.companionTactics : tacticsInput;
    const agg = raw ? clampAxis(raw.aggression) : 0;
    const app = raw ? clampAxis(raw.approach) : 0;
    const activeGambits = raw ? normalizeGambitList(raw.activeGambits) : [];
    const gambitSet = new Set(activeGambits);
    const quad = getQuadrantMeta(agg, app);

    // Smooth Action-Grid physics/AI curves (strictly neutral at (0, 0)):
    // aggression (-2..+2): DMG 0.84..1.20x, attack CD 1.16..0.84x, ally mitigation 0.80..1.16x
    // approach (-2..+2): engage spacing +36..-28px, move speed 0.92..1.12x, magnet +48..0px
    const dmgMult = Number((1 + agg * 0.10).toFixed(2));
    const attackCdMult = Number((1 - agg * 0.08).toFixed(2));
    const allyDmgTakenMult = Number((1 + agg * 0.10).toFixed(2));
    const moveSpeedMult = Number((1 + app * 0.06).toFixed(2));
    const preferredSpacingDelta = -app * 14; // +2 => 28px closer, -2 => 28px farther
    const gridMagnetBonus = app < 0 ? Math.abs(app) * 24 : 0;
    const magnetBonus = gridMagnetBonus + (gambitSet.has('crystal_vacuum') ? 70 : 0);

    const isActive = agg !== 0 || app !== 0 || activeGambits.length > 0;
    return {
      aggression: agg,
      approach: app,
      activeGambits,
      activePresetId: (raw && raw.activePresetId) || null,
      quadrant: quad,
      isActive,
      dmgMult,
      attackCdMult,
      allyDmgTakenMult,
      moveSpeedMult,
      preferredSpacingDelta,
      magnetBonus,
      hasEmergencyMend: gambitSet.has('emergency_mend'),
      hasBossBreakPunish: gambitSet.has('boss_break_punish'),
      hasSyncComboChain: gambitSet.has('sync_combo_chain'),
      hasTelegraphIntercept: gambitSet.has('telegraph_intercept'),
      hasCrystalVacuum: gambitSet.has('crystal_vacuum'),
      hasLowHpFinisher: gambitSet.has('low_hp_finisher'),
      gambitDetails: activeGambits.map((id) => GAMBIT_BY_ID[id]).filter(Boolean),
    };
  }

  function setActionGridCoord(state, aggression, approach) {
    if (!state || typeof state !== 'object') return { ok: false, reason: 'Invalid state.' };
    const ct = ensureTacticsState(state);
    ct.aggression = clampAxis(aggression);
    ct.approach = clampAxis(approach);
    ct.activePresetId = _detectMatchingPresetId(ct);
    return { ok: true, tactics: ct, profile: compileTacticsProfile(ct) };
  }

  function toggleGambit(state, gambitId) {
    if (!state || !GAMBIT_BY_ID[gambitId]) return { ok: false, reason: 'Unknown Gambit rule.' };
    const ct = ensureTacticsState(state);
    const idx = ct.activeGambits.indexOf(gambitId);
    let action = 'added';
    if (idx >= 0) {
      ct.activeGambits.splice(idx, 1);
      action = 'removed';
    } else {
      if (ct.activeGambits.length >= MAX_ACTIVE_GAMBITS) {
        return { ok: false, reason: `All ${MAX_ACTIVE_GAMBITS} Gambit priority slots are full! Remove one first.` };
      }
      ct.activeGambits.push(gambitId);
    }
    ct.activePresetId = _detectMatchingPresetId(ct);
    return { ok: true, action, gambit: GAMBIT_BY_ID[gambitId], tactics: ct, profile: compileTacticsProfile(ct) };
  }

  function reorderGambit(state, gambitId, delta) {
    if (!state || !GAMBIT_BY_ID[gambitId]) return { ok: false, reason: 'Unknown Gambit rule.' };
    const ct = ensureTacticsState(state);
    const idx = ct.activeGambits.indexOf(gambitId);
    if (idx < 0) return { ok: false, reason: 'Gambit is not armed.' };
    const nextIdx = Math.max(0, Math.min(ct.activeGambits.length - 1, idx + (delta < 0 ? -1 : 1)));
    if (nextIdx === idx) return { ok: true, moved: false, tactics: ct, profile: compileTacticsProfile(ct) };
    const [item] = ct.activeGambits.splice(idx, 1);
    ct.activeGambits.splice(nextIdx, 0, item);
    ct.activePresetId = _detectMatchingPresetId(ct);
    return { ok: true, moved: true, tactics: ct, profile: compileTacticsProfile(ct) };
  }

  function applyTacticalPreset(state, presetId) {
    const preset = PRESET_BY_ID[presetId];
    if (!state || !preset) return { ok: false, reason: 'Unknown Tactical Preset.' };
    const ct = ensureTacticsState(state);
    ct.aggression = clampAxis(preset.aggression);
    ct.approach = clampAxis(preset.approach);
    ct.activeGambits = normalizeGambitList(preset.activeGambits);
    ct.activePresetId = preset.id;
    return { ok: true, preset, tactics: ct, profile: compileTacticsProfile(ct) };
  }

  function _detectMatchingPresetId(ct) {
    for (const p of PRESETS) {
      if (
        p.aggression === ct.aggression &&
        p.approach === ct.approach &&
        p.activeGambits.length === ct.activeGambits.length &&
        p.activeGambits.every((g, i) => ct.activeGambits[i] === g)
      ) {
        return p.id;
      }
    }
    return null;
  }

  /**
   * Builds a clean 220×220 interactive-ready Secret of Mana 5×5 Action-Grid SVG.
   * X-axis = Aggression (-2 Cautious -> +2 Assault), Y-axis = Approach (+2 Vanguard top -> -2 Support bottom).
   */
  function buildActionGridSvg(aggression, approach) {
    const agg = clampAxis(aggression);
    const app = clampAxis(approach);
    const quad = getQuadrantMeta(agg, app);
    const pad = 28;
    const cell = 32;
    const size = pad * 2 + cell * 5;
    let cellsSvg = '';
    for (let row = 0; row < 5; row++) {
      const yVal = 2 - row; // +2 top .. -2 bottom
      for (let col = 0; col < 5; col++) {
        const xVal = col - 2; // -2 left .. +2 right
        const x = pad + col * cell;
        const y = pad + row * cell;
        const isSel = xVal === agg && yVal === app;
        const isCenter = xVal === 0 && yVal === 0;
        const fill = isSel
          ? quad.color
          : (xVal > 0 && yVal > 0) ? 'rgba(255,138,76,0.16)'
            : (xVal < 0 && yVal < 0) ? 'rgba(105,219,124,0.16)'
              : (xVal < 0 && yVal > 0) ? 'rgba(116,192,252,0.16)'
                : (xVal > 0 && yVal < 0) ? 'rgba(255,209,102,0.16)'
                  : 'rgba(255,250,235,0.65)';
        cellsSvg += `<rect x="${x}" y="${y}" width="${cell - 2}" height="${cell - 2}" rx="5" fill="${fill}" stroke="${isSel ? '#3a2414' : (isCenter ? '#b38b47' : '#d2bc95')}" stroke-width="${isSel ? 2.2 : 1.1}" data-grid-agg="${xVal}" data-grid-app="${yVal}" style="cursor:pointer;"/>`;
        if (isSel) {
          cellsSvg += `<circle cx="${x + (cell - 2) / 2}" cy="${y + (cell - 2) / 2}" r="6" fill="#fffdf6" stroke="#3a2414" stroke-width="1.8" pointer-events="none"/>`;
        } else if (isCenter) {
          cellsSvg += `<circle cx="${x + (cell - 2) / 2}" cy="${y + (cell - 2) / 2}" r="2.5" fill="#a88040" pointer-events="none"/>`;
        }
      }
    }
    return `<svg viewBox="0 0 ${size} ${size}" width="210" height="210" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Secret of Mana 5x5 Companion Action Grid" style="display:block;background:#fcf6e7;border-radius:12px;border:2px solid #c6a66e;">` +
      `<text x="${size / 2}" y="17" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#5c3d22">▲ CLOSE VANGUARD (+2)</text>` +
      `<text x="${size / 2}" y="${size - 9}" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#5c3d22">▼ REAR SUPPORT (-2)</text>` +
      `<text x="11" y="${size / 2}" text-anchor="middle" font-size="9" font-weight="bold" fill="#3a6b8f" transform="rotate(-90 11 ${size / 2})">🛡 CAUTIOUS (-2)</text>` +
      `<text x="${size - 10}" y="${size / 2}" text-anchor="middle" font-size="9" font-weight="bold" fill="#b34a26" transform="rotate(90 ${size - 10} ${size / 2})">⚔ ASSAULT (+2)</text>` +
      cellsSvg +
      `</svg>`;
  }

  function summarizeCompanionTactics(state) {
    const ct = ensureTacticsState(state);
    const profile = compileTacticsProfile(ct);
    const preset = ct.activePresetId ? PRESET_BY_ID[ct.activePresetId] : null;
    return {
      tactics: ct,
      profile,
      preset,
      maxGambits: MAX_ACTIVE_GAMBITS,
      totalGambits: GAMBITS.length,
    };
  }

  const api = {
    GRID_MIN,
    GRID_MAX,
    MAX_ACTIVE_GAMBITS,
    GAMBITS,
    GAMBIT_BY_ID,
    PRESETS,
    PRESET_BY_ID,
    clampAxis,
    normalizeGambitList,
    createDefaultTacticsState,
    ensureTacticsState,
    getQuadrantMeta,
    compileTacticsProfile,
    setActionGridCoord,
    toggleGambit,
    reorderGambit,
    applyTacticalPreset,
    buildActionGridSvg,
    summarizeCompanionTactics,
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.LOM = root.LOM || {};
    root.LOM.CompanionTactics = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
