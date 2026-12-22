/**
 * Milestone 4: Combat Instrument Magic — Spirit Coin Tuning,
 * Land Make Room Mana Scaling, Harmonic Chord Specs & Boss Break/Stagger Math.
 *
 * Pure zero-build UMD/IIFE helper module shared by schemas.js, land_make.js,
 * audio.js, combat_25d.js, main.js, and headless Node verification tests.
 */
(function (root) {
  'use strict';

  const DEFAULT_ELEMENT_COUNTERS = {
    earth: 'wind',
    wind: 'water',
    water: 'fire',
    fire: 'earth',
    light: 'dark',
    dark: 'light',
  };

  const EXTRA_INSTRUMENTS = {
    chime: {
      id: 'chime',
      name: "Wisp's Chime",
      element: 'light',
      spirit: 'wisp',
      icon: '🔔',
      stCost: 35,
      color: '#ffe066',
      desc: 'Radiant Beam: Piercing Wisp light column + heavy Boss Stagger',
    },
    cello: {
      id: 'cello',
      name: "Shade's Cello",
      element: 'dark',
      spirit: 'shade',
      icon: '🌒',
      stCost: 35,
      color: '#b185ff',
      desc: 'Eclipse Nocturne: Dark AoE wave, +12 HP lifesteal drain, 2s Slow & Light-Boss Break',
    },
  };

  const INSTRUMENT_SPELLS = {
    harp: {
      id: 'harp',
      element: 'water',
      spirit: 'undine',
      kind: 'heal_mist',
      name: 'Undine Healing Mist',
      basePower: 24,
      baseStagger: 22,
      chord: [392, 493.88, 587.33, 783.99, 1174.66],
      wave: 'triangle',
    },
    flute: {
      id: 'flute',
      element: 'wind',
      spirit: 'jinn',
      kind: 'gale_notes',
      name: 'Sylphid Gale Aria',
      basePower: 14,
      baseStagger: 24,
      chord: [659.25, 783.99, 987.77, 1318.51],
      wave: 'sine',
    },
    drum: {
      id: 'drum',
      element: 'fire',
      spirit: 'sala',
      kind: 'fire_pillar',
      name: 'Sala Fire Pillar',
      basePower: 28,
      baseStagger: 30,
      chord: [180, 220, 329.63, 440],
      wave: 'sawtooth',
    },
    marimba: {
      id: 'marimba',
      element: 'earth',
      spirit: 'gnome',
      kind: 'seismic_stun',
      name: 'Gnome Seismic Stun',
      basePower: 20,
      baseStagger: 34,
      chord: [523.25, 659.25, 783.99, 1046.5],
      wave: 'triangle',
    },
    chime: {
      id: 'chime',
      element: 'light',
      spirit: 'wisp',
      kind: 'light_beam',
      name: 'Wisp Light Beam',
      basePower: 30,
      baseStagger: 36,
      chord: [587.33, 739.99, 880, 1174.66, 1479.98],
      wave: 'sine',
    },
    cello: {
      id: 'cello',
      element: 'dark',
      spirit: 'shade',
      kind: 'eclipse_nocturne',
      name: 'Shade Eclipse Nocturne',
      basePower: 26,
      baseStagger: 34,
      lifestealHp: 12,
      slowSec: 2.0,
      chord: [130.81, 155.56, 196.0, 233.08, 311.13],
      wave: 'sawtooth',
    },
  };

  const MAX_TUNING_RANK = 5;

  const INSTRUMENT_TUNE_RECIPES = {
    harp:    { forgeMaterial: 'alumina',    essence: 'water', label: 'Alumina + Water Essence' },
    flute:   { forgeMaterial: 'dior_wood',  essence: 'wind',  label: 'Dior Wood + Wind Essence' },
    drum:    { forgeMaterial: 'obsidian',   essence: 'fire',  label: 'Obsidian + Fire Essence' },
    marimba: { forgeMaterial: 'adamantite', essence: 'earth', label: 'Adamantite + Earth Essence' },
    chime:   { forgeMaterial: 'alumina',    essence: 'light', label: 'Alumina + Light Essence' },
    cello:   { forgeMaterial: 'obsidian',   essence: 'dark',  label: 'Obsidian + Dark Essence' },
  };

  function tuneInstrumentWithMaterial(state, instId) {
    if (!state || !INSTRUMENT_SPELLS[instId]) {
      return { ok: false, reason: 'Unknown instrument.' };
    }
    const recipe = INSTRUMENT_TUNE_RECIPES[instId];
    const tuning = ensureInstrumentTuning(state);
    const cur = tuning[instId] || 0;
    if (cur >= MAX_TUNING_RANK) {
      return { ok: false, reason: `Already tuned to max Rank ${MAX_TUNING_RANK}!`, rank: cur };
    }
    const fm = state.forgeMaterials || {};
    const es = state.essences || {};
    if ((fm[recipe.forgeMaterial] || 0) < 1 || (es[recipe.essence] || 0) < 1) {
      return { ok: false, reason: `Need 1 ${recipe.label} to tune.` };
    }
    fm[recipe.forgeMaterial] -= 1;
    es[recipe.essence] -= 1;
    tuning[instId] = cur + 1;
    return { ok: true, instId, rank: tuning[instId], recipe };
  }

  function createDefaultInstrumentTuning() {
    return { harp: 0, flute: 0, drum: 0, marimba: 0, chime: 0, cello: 0 };
  }

  function ensureInstrumentTuning(state) {
    if (!state || typeof state !== 'object') return createDefaultInstrumentTuning();
    const def = createDefaultInstrumentTuning();
    if (!state.instrumentTuning || typeof state.instrumentTuning !== 'object') {
      state.instrumentTuning = def;
      return state.instrumentTuning;
    }
    for (const k of Object.keys(def)) {
      const val = Number(state.instrumentTuning[k]);
      state.instrumentTuning[k] = Number.isFinite(val)
        ? Math.max(0, Math.min(MAX_TUNING_RANK, Math.floor(val)))
        : 0;
    }
    return state.instrumentTuning;
  }

  function tuneInstrumentWithCoins(state, instId, coinCost = 1) {
    if (!state || !INSTRUMENT_SPELLS[instId]) {
      return { ok: false, reason: 'Unknown instrument.' };
    }
    const tuning = ensureInstrumentTuning(state);
    const cur = tuning[instId] || 0;
    if (cur >= MAX_TUNING_RANK) {
      return { ok: false, reason: `Already tuned to max Rank ${MAX_TUNING_RANK}!`, rank: cur };
    }
    const cost = Math.max(1, Math.floor(Number(coinCost) || 1));
    if ((state.spiritCoins || 0) < cost) {
      return { ok: false, reason: `Need ${cost} Spirit Coin${cost > 1 ? 's' : ''} to tune.` };
    }
    state.spiritCoins -= cost;
    tuning[instId] = cur + 1;
    return {
      ok: true,
      instId,
      rank: tuning[instId],
      cost,
      remainingCoins: state.spiritCoins,
    };
  }

  function getRoomElementMana(tileModifiers, tileMana, element) {
    if (!element) return 0;
    if (tileMana && typeof tileMana === 'object' && Number.isFinite(Number(tileMana[element]))) {
      return Math.max(0, Number(tileMana[element]));
    }
    if (tileModifiers && tileModifiers.mana && Number.isFinite(Number(tileModifiers.mana[element]))) {
      return Math.max(0, Number(tileModifiers.mana[element]));
    }
    if (tileModifiers && tileModifiers.dominantElement === element) {
      return Math.min(5, Math.max(0, Math.ceil((Number(tileModifiers.totalMana) || 0) / 2)));
    }
    return 0;
  }

  function computeInstrumentSpell(instId, opts) {
    const o = opts || {};
    const spell = INSTRUMENT_SPELLS[instId] || INSTRUMENT_SPELLS.harp;
    const counters = o.elementCounters || DEFAULT_ELEMENT_COUNTERS;
    const manaLevel = getRoomElementMana(o.tileModifiers, o.tileMana, spell.element);
    const tuningLevel = Math.max(0, Math.min(MAX_TUNING_RANK, Math.floor(Number(o.tuningLevel) || 0)));
    const manaMult = 1 + manaLevel * 0.14;
    const tuningMult = 1 + tuningLevel * 0.12;
    const weatherMult = o.weatherId === spell.element ? 1.15 : 1.0;
    const baseBonus = Number(o.baseBonus) || 0;
    const isWeaknessMatch = Boolean(o.targetElement && counters[spell.element] === o.targetElement);
    const isLandElementMatch = Boolean(
      (o.tileModifiers && o.tileModifiers.dominantElement === spell.element) || manaLevel >= 3
    );
    const harmonicMastery = Boolean(isWeaknessMatch || isLandElementMatch);
    const harmonicMult = harmonicMastery ? 1.10 : 1.0;
    const stRefund = harmonicMastery ? 5 : 0;
    const power = Math.max(1, Math.round((spell.basePower + baseBonus) * manaMult * tuningMult * weatherMult * harmonicMult));
    const stagger = Math.round(spell.baseStagger * manaMult * (isWeaknessMatch ? 2.2 : 1.0));
    const instantBreak = Boolean(isWeaknessMatch && (manaLevel >= 2 || tuningLevel >= 1));

    return {
      instId: spell.id,
      name: spell.name,
      element: spell.element,
      spirit: spell.spirit,
      kind: spell.kind,
      manaLevel,
      tuningLevel,
      manaMult: Number(manaMult.toFixed(3)),
      tuningMult: Number(tuningMult.toFixed(3)),
      weatherMult,
      harmonicMastery,
      harmonicMult,
      stRefund,
      lifestealHp: spell.lifestealHp || 0,
      slowSec: spell.slowSec || 0,
      power,
      stagger,
      isWeaknessMatch,
      instantBreak,
    };
  }

  function getInstrumentChordSpec(instId, manaLevel = 0) {
    const spell = INSTRUMENT_SPELLS[instId] || INSTRUMENT_SPELLS.harp;
    const clampedMana = Math.max(0, Math.min(8, Math.floor(Number(manaLevel) || 0)));
    const notes = spell.chord.slice();
    if (clampedMana >= 3) {
      notes.push(notes[notes.length - 1] * 1.25);
    }
    return {
      instId: spell.id,
      notes,
      wave: spell.wave,
      shimmerGain: Number((0.09 + Math.min(0.06, clampedMana * 0.01)).toFixed(3)),
      duration: Number((0.24 + Math.min(0.18, clampedMana * 0.025)).toFixed(3)),
      stepDelay: 0.048,
    };
  }

  const api = {
    MAX_TUNING_RANK,
    EXTRA_INSTRUMENTS,
    INSTRUMENT_SPELLS,
    INSTRUMENT_TUNE_RECIPES,
    createDefaultInstrumentTuning,
    ensureInstrumentTuning,
    tuneInstrumentWithCoins,
    tuneInstrumentWithMaterial,
    getRoomElementMana,
    computeInstrumentSpell,
    getInstrumentChordSpec,
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.LOM = root.LOM || {};
    root.LOM.InstrumentMagic = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
