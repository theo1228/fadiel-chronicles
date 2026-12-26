(function (root) {
  'use strict';

  /**
   * Fa'Diel Grand Concert Hall & Custom Melody Sequencer for Fa'Diel Chronicles.
   * Zero-build UMD/IIFE module — Save Schema v7 compatible (additive backfill).
   *
   * - Interactive 8-Step x 5-Note Pentatonic Chamber Sequencer across all 6
   *   playable Mana Instruments (Harp, Flute, Drum, Marimba, Chime, Cello).
   * - 3 Built-In Preset Melodies + Live WebAudio Playback & Save v7 persistence.
   * - 5 Storybook Concert Pieces unlocking equippable Active Encore Combat Buffs
   *   + first-performance Spirit Coin Encore bounties.
   * - 3 Permanent Maestro Milestones (3 / 8 / 15 Recitals).
   */

  const SCALE_NOTES = [
    { idx: 0, label: 'C5', freq: 523.25, color: '#4dabf7' },
    { idx: 1, label: 'D5', freq: 587.33, color: '#63e6be' },
    { idx: 2, label: 'E5', freq: 659.25, color: '#ffd43b' },
    { idx: 3, label: 'G5', freq: 783.99, color: '#ff922b' },
    { idx: 4, label: 'A5', freq: 880.00, color: '#b197fc' },
  ];

  const INSTRUMENTS = [
    { id: 'harp',    name: "Undine's Harp",    icon: '🪕', wave: 'triangle', color: '#4dabf7' },
    { id: 'flute',   name: "Sylphid's Flute",  icon: '🪈', wave: 'sine',     color: '#63e6be' },
    { id: 'drum',    name: "Salamando's Drum", icon: '🥁', wave: 'sawtooth', color: '#ff6b4a' },
    { id: 'marimba', name: "Gnome's Marimba",  icon: '🎵', wave: 'triangle', color: '#82c91e' },
    { id: 'chime',   name: "Wisp's Chime",     icon: '🔔', wave: 'sine',     color: '#ffd43b' },
    { id: 'cello',   name: "Shade's Cello",    icon: '🎻', wave: 'sawtooth', color: '#b197fc' },
  ];

  const INSTRUMENT_BY_ID = Object.fromEntries(INSTRUMENTS.map((i) => [i.id, i]));

  const PRESET_MOTIFS = [
    { id: 'mana_lullaby',     name: 'Mana Tree Lullaby', icon: '🌳', instrumentId: 'harp',  steps: [0, 2, 3, 4, 3, 2, 1, 0] },
    { id: 'hillside_dance',   name: 'Hillside Dance',    icon: '🏡', instrumentId: 'flute', steps: [2, 3, 4, 2, 3, 1, 2, 0] },
    { id: 'starlight_fanfare',name: 'Starlight Fanfare', icon: '🌟', instrumentId: 'chime', steps: [0, 0, 2, 3, 4, -1, 3, 4] },
  ];

  const CONCERT_PIECES = [
    {
      id: 'hillside_overture',
      name: 'Hillside Overture',
      icon: '🎶',
      instrumentId: 'harp',
      element: 'earth',
      color: '#82c91e',
      baseGold: 45,
      encoreDesc: '+2 Hero ATK & +8% Boss DMG',
      encore: { atkBonus: 2, bossDmgPct: 8 },
    },
    {
      id: 'lullaby_of_dew',
      name: 'Lullaby of Dew',
      icon: '💧',
      instrumentId: 'flute',
      element: 'water',
      color: '#4dabf7',
      baseGold: 55,
      encoreDesc: '+20 Max HP & +0.5 HP/s Regen',
      encore: { hpBonus: 20, hpRegen: 0.5 },
    },
    {
      id: 'tempest_scherzo',
      name: 'Tempest Scherzo',
      icon: '🍃',
      instrumentId: 'drum',
      element: 'wind',
      color: '#63e6be',
      baseGold: 60,
      encoreDesc: '+6% Move Speed & +4% Crit Chance',
      encore: { speedBonus: 0.06, critBonus: 0.04 },
    },
    {
      id: 'gilded_waltz',
      name: 'Gilded Bazaar Waltz',
      icon: '✨',
      instrumentId: 'marimba',
      element: 'light',
      color: '#ffd43b',
      baseGold: 70,
      encoreDesc: '+18% Loot Bonus & +10% ST Charge',
      encore: { lootBonusPct: 18, stMultBonus: 0.10 },
    },
    {
      id: 'sovereign_requiem',
      name: 'Sovereign Mana Requiem',
      icon: '🌌',
      instrumentId: 'cello',
      element: 'dark',
      color: '#b197fc',
      baseGold: 85,
      encoreDesc: '+8 Instrument Power, +12% ST Charge & +3 ATK',
      encore: { instBonus: 8, stMultBonus: 0.12, atkBonus: 3 },
    },
  ];

  const PIECE_BY_ID = Object.fromEntries(CONCERT_PIECES.map((p) => [p.id, p]));

  const MAESTRO_MILESTONES = [
    { threshold: 3,  id: 'maestro_3',  title: 'Village Minstrel',     icon: '🎵', bonusAtk: 1, bonusHp: 12, bonusInst: 3,  bonusStMult: 0.0,  desc: 'Perform 3 Recitals: +1 ATK, +12 Max HP & +3 Inst Power.' },
    { threshold: 8,  id: 'maestro_8',  title: 'Chamber Virtuoso',     icon: '🎼', bonusAtk: 2, bonusHp: 25, bonusInst: 6,  bonusStMult: 0.06, desc: 'Perform 8 Recitals: +2 ATK, +25 Max HP, +6 Inst Power & +6% ST.' },
    { threshold: 15, id: 'maestro_15', title: 'Grand Mana Conductor', icon: '👑', bonusAtk: 4, bonusHp: 45, bonusInst: 12, bonusStMult: 0.12, desc: 'Perform 15 Recitals: +4 ATK, +45 Max HP, +12 Inst Power & +12% ST.' },
  ];

  function createDefaultConcertState() {
    return {
      customMotif: {
        instrumentId: 'harp',
        steps: [0, 2, 3, 4, 3, 2, 1, 0],
      },
      unlockedPieces: [],
      bestGrades: {},
      activeEncoreId: null,
      totalRecitals: 0,
    };
  }

  function ensureConcertState(state) {
    if (!state || typeof state !== 'object') return createDefaultConcertState();
    const def = createDefaultConcertState();
    if (!state.concertHall || typeof state.concertHall !== 'object') {
      state.concertHall = def;
      return state.concertHall;
    }
    const ch = state.concertHall;
    if (!ch.customMotif || typeof ch.customMotif !== 'object') ch.customMotif = Object.assign({}, def.customMotif);
    if (!INSTRUMENT_BY_ID[ch.customMotif.instrumentId]) ch.customMotif.instrumentId = 'harp';
    if (!Array.isArray(ch.customMotif.steps) || ch.customMotif.steps.length !== 8) {
      ch.customMotif.steps = def.customMotif.steps.slice();
    } else {
      ch.customMotif.steps = ch.customMotif.steps.map((v) => (typeof v === 'number' && v >= -1 && v <= 4 ? Math.floor(v) : -1));
    }
    if (!Array.isArray(ch.unlockedPieces)) ch.unlockedPieces = [];
    ch.unlockedPieces = Array.from(new Set(ch.unlockedPieces.filter((id) => Boolean(PIECE_BY_ID[id]))));
    if (!ch.bestGrades || typeof ch.bestGrades !== 'object') ch.bestGrades = {};
    if (ch.activeEncoreId !== null && (!PIECE_BY_ID[ch.activeEncoreId] || !ch.unlockedPieces.includes(ch.activeEncoreId))) {
      ch.activeEncoreId = null;
    }
    if (typeof ch.totalRecitals !== 'number' || !Number.isFinite(ch.totalRecitals)) ch.totalRecitals = 0;
    return ch;
  }

  function setMotifStep(state, stepIdx, noteIdx) {
    const ch = ensureConcertState(state);
    if (stepIdx < 0 || stepIdx > 7) return { ok: false, reason: 'Invalid step index.' };
    const n = noteIdx === null || noteIdx < 0 ? -1 : Math.min(4, Math.floor(noteIdx));
    ch.customMotif.steps[stepIdx] = n;
    return { ok: true, stepIdx, noteIdx: n, steps: ch.customMotif.steps.slice() };
  }

  function setMotifInstrument(state, instrumentId) {
    const ch = ensureConcertState(state);
    if (!INSTRUMENT_BY_ID[instrumentId]) return { ok: false, reason: 'Unknown Mana Instrument.' };
    ch.customMotif.instrumentId = instrumentId;
    return { ok: true, instrumentId };
  }

  function applyPresetMotif(state, presetId) {
    const ch = ensureConcertState(state);
    const pr = PRESET_MOTIFS.find((p) => p.id === presetId);
    if (!pr) return { ok: false, reason: 'Unknown preset motif.' };
    ch.customMotif = { instrumentId: pr.instrumentId, steps: pr.steps.slice() };
    return { ok: true, preset: pr, motif: ch.customMotif };
  }

  function evaluateMotifHarmony(motif, instrumentTuning) {
    const m = motif || { instrumentId: 'harp', steps: [] };
    const active = (m.steps || []).filter((n) => n >= 0);
    const uniqueNotes = new Set(active).size;
    const tuningLv = (instrumentTuning && instrumentTuning[m.instrumentId]) || 0;
    const score = Math.min(100, 48 + active.length * 4 + uniqueNotes * 5 + tuningLv * 5);
    const grade = score >= 85 ? 'S' : score >= 70 ? 'A' : 'B';
    return { score, grade, activeCount: active.length, uniqueNotes };
  }

  function performConcertPiece(state, pieceId) {
    const ch = ensureConcertState(state);
    const piece = PIECE_BY_ID[pieceId];
    if (!piece) return { ok: false, reason: 'Unknown Concert Piece.' };
    const evalRes = evaluateMotifHarmony(ch.customMotif, state && state.instrumentTuning);
    const gradeMult = evalRes.grade === 'S' ? 1.4 : evalRes.grade === 'A' ? 1.15 : 1.0;
    const goldGain = Math.round(piece.baseGold * gradeMult);
    const firstClear = !ch.unlockedPieces.includes(piece.id);
    if (firstClear) ch.unlockedPieces.push(piece.id);
    const gradeRank = { S: 3, A: 2, B: 1 };
    const prev = ch.bestGrades[piece.id];
    if (!prev || gradeRank[evalRes.grade] > (gradeRank[prev] || 0)) {
      ch.bestGrades[piece.id] = evalRes.grade;
    }
    ch.totalRecitals += 1;
    state.gold = (state.gold || 0) + goldGain;
    state.essences = state.essences || {};
    state.essences[piece.element] = (state.essences[piece.element] || 0) + 1;
    const spiritCoinBonus = firstClear ? 1 : 0;
    if (spiritCoinBonus > 0) state.spiritCoins = (state.spiritCoins || 0) + spiritCoinBonus;

    if (Array.isArray(state.diary)) {
      state.diary.push(`🎵 Grand Concert Hall: Performed ${piece.icon} ${piece.name} [Rank ${evalRes.grade} · ${evalRes.score}pts]! +${goldGain}g & +1 ${piece.element.toUpperCase()} Essence${firstClear ? ' + 1 ✨ Spirit Coin (Standing Ovation!)' : ''}!`);
    }
    return {
      ok: true,
      piece,
      score: evalRes.score,
      grade: evalRes.grade,
      goldGain,
      spiritCoinBonus,
      firstClear,
    };
  }

  function setActiveEncore(state, pieceId) {
    const ch = ensureConcertState(state);
    if (pieceId === null || pieceId === '') {
      ch.activeEncoreId = null;
      return { ok: true, activeEncoreId: null };
    }
    const piece = PIECE_BY_ID[pieceId];
    if (!piece) return { ok: false, reason: 'Unknown Concert Piece.' };
    if (!ch.unlockedPieces.includes(pieceId)) {
      return { ok: false, reason: `Perform "${piece.name}" in the Concert Hall first to unlock its Encore!` };
    }
    ch.activeEncoreId = pieceId;
    return { ok: true, activeEncoreId: pieceId, piece };
  }

  function getConcertBonuses(state) {
    const ch = ensureConcertState(state);
    let msAtk = 0;
    let msHp = 0;
    let msInst = 0;
    let msStMult = 0;
    let maestroTitle = 'Apprentice Bard';
    for (const ms of MAESTRO_MILESTONES) {
      if (ch.totalRecitals >= ms.threshold) {
        msAtk = ms.bonusAtk;
        msHp = ms.bonusHp;
        msInst = ms.bonusInst;
        msStMult = ms.bonusStMult;
        maestroTitle = ms.title;
      }
    }

    const activeEncore = ch.activeEncoreId ? PIECE_BY_ID[ch.activeEncoreId] : null;
    const en = activeEncore ? (activeEncore.encore || {}) : {};

    return {
      totalRecitals: ch.totalRecitals,
      unlockedCount: ch.unlockedPieces.length,
      totalPieces: CONCERT_PIECES.length,
      maestroTitle,
      activeEncore,
      atkBonus: msAtk + (en.atkBonus || 0),
      hpBonus: msHp + (en.hpBonus || 0),
      instBonus: msInst + (en.instBonus || 0),
      stMultBonus: Number((msStMult + (en.stMultBonus || 0)).toFixed(3)),
      speedBonus: Number((en.speedBonus || 0).toFixed(3)),
      critBonus: Number((en.critBonus || 0).toFixed(3)),
      hpRegen: Number((en.hpRegen || 0).toFixed(2)),
      lootBonusPct: en.lootBonusPct || 0,
      bossDmgPct: en.bossDmgPct || 0,
    };
  }

  function summarizeConcertHall(state) {
    const ch = ensureConcertState(state);
    const bonuses = getConcertBonuses(state);
    const harmony = evaluateMotifHarmony(ch.customMotif, state && state.instrumentTuning);
    return {
      bonuses,
      motif: ch.customMotif,
      harmony,
      scaleNotes: SCALE_NOTES,
      instruments: INSTRUMENTS,
      presets: PRESET_MOTIFS,
      pieces: CONCERT_PIECES.map((p) =>
        Object.assign({}, p, {
          unlocked: ch.unlockedPieces.includes(p.id),
          bestGrade: ch.bestGrades[p.id] || null,
          isActiveEncore: ch.activeEncoreId === p.id,
        })
      ),
      milestones: MAESTRO_MILESTONES.map((m) => Object.assign({}, m, { unlocked: ch.totalRecitals >= m.threshold })),
    };
  }

  const api = {
    SCALE_NOTES,
    INSTRUMENTS,
    INSTRUMENT_BY_ID,
    PRESET_MOTIFS,
    CONCERT_PIECES,
    PIECE_BY_ID,
    MAESTRO_MILESTONES,
    createDefaultConcertState,
    ensureConcertState,
    setMotifStep,
    setMotifInstrument,
    applyPresetMotif,
    evaluateMotifHarmony,
    performConcertPiece,
    setActiveEncore,
    getConcertBonuses,
    summarizeConcertHall,
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.LOM = root.LOM || {};
    root.LOM.ConcertHall = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
