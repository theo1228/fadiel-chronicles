/**
 * Milestone 4: Clockwork Golem 3x3 Logic-Block Workshop.
 * Arranges Logic Blocks onto a 3x3 Behavior Grid, detects orthogonal element-match
 * pairs and named Circuit Synergies, and compiles a live behavior profile consumed
 * by companion_sync.js and combat_25d.js.
 *
 * Pure zero-build UMD/IIFE helper module.
 */
(function (root) {
  'use strict';

  const LOGIC_BLOCKS = {
    guard_player: {
      id: 'guard_player', name: 'Guard Player', icon: '🛡', element: 'earth', role: 'guard',
      atk: 1, def: 4, speed: 0, stagger: 4, syncMult: 0.08, aggro: 1, beam: false,
      desc: 'Intercepts attacks near the Hero & boosts DEF',
    },
    flank_enemy: {
      id: 'flank_enemy', name: 'Flank Enemy', icon: '⚡', element: 'wind', role: 'flank',
      atk: 4, def: 0, speed: 18, stagger: 4, syncMult: 0.10, aggro: 0, beam: false,
      desc: 'Darts behind targets for swift strikes',
    },
    heavy_slam: {
      id: 'heavy_slam', name: 'Heavy Slam', icon: '🔨', element: 'fire', role: 'slam',
      atk: 6, def: 1, speed: 0, stagger: 16, syncMult: 0.08, aggro: 1, beam: false,
      desc: 'Crushing overhead blow with Boss Stagger',
    },
    elemental_beam: {
      id: 'elemental_beam', name: 'Elemental Beam', icon: '✨', element: 'light', role: 'beam',
      atk: 5, def: 0, speed: 6, stagger: 8, syncMult: 0.12, aggro: 0, beam: true,
      desc: 'Fires piercing Mana beams down the Z-lane',
    },
    counter_sync: {
      id: 'counter_sync', name: 'Counter-Sync', icon: '🔄', element: 'water', role: 'sync',
      atk: 3, def: 2, speed: 4, stagger: 6, syncMult: 0.25, aggro: 0, beam: false,
      desc: 'Amplifies Heavy & ST Sync Follow-Up combos',
    },
    draw_aggro: {
      id: 'draw_aggro', name: 'Draw Aggro', icon: '📢', element: 'dark', role: 'taunt',
      atk: 2, def: 3, speed: 0, stagger: 8, syncMult: 0.06, aggro: 3, beam: false,
      desc: 'Taunts foes toward the Golem to protect the Hero',
    },
    mana_dynamo: {
      id: 'mana_dynamo', name: 'Mana Dynamo', icon: '🔋', element: 'light', role: 'dynamo',
      atk: 2, def: 1, speed: 4, stagger: 4, syncMult: 0.14, aggro: 0, beam: false,
      stChargeBonus: 4,
      desc: 'Channels Mana arcs to charge Hero ST on Golem attacks',
    },
    repair_pulse: {
      id: 'repair_pulse', name: 'Repair Pulse', icon: '💚', element: 'water', role: 'mender',
      atk: 1, def: 3, speed: 0, stagger: 2, syncMult: 0.10, aggro: 0, beam: false,
      healPulse: 6,
      desc: 'Emits a soothing Mana pulse every 5s to heal the Hero',
    },
    gravity_well: {
      id: 'gravity_well', name: 'Gravity Well', icon: '🌀', element: 'dark', role: 'control',
      atk: 3, def: 2, speed: 0, stagger: 12, syncMult: 0.08, aggro: 2, beam: false,
      gravitySlow: 2.0,
      desc: 'Warps gravity on Golem hits to chill & slow nearby foes',
    },
    overclock_core: {
      id: 'overclock_core', name: 'Overclock Core', icon: '🔥', element: 'fire', role: 'overclock',
      atk: 5, def: 0, speed: 22, stagger: 8, syncMult: 0.12, aggro: 0, beam: false,
      desc: 'Supercharges servos for high-velocity strikes & ATK',
    },
  };

  const NAMED_SYNERGIES = [
    {
      id: 'iron_bastion',
      name: 'Iron Bastion Circuit',
      pair: ['guard_player', 'counter_sync'],
      atkBonus: 0,
      defBonus: 3,
      speedBonus: 0,
      staggerBonus: 0,
      syncBonusMult: 0.15,
      healPulseBonus: 0,
      stChargeBonus: 0,
      desc: 'Guard Player + Counter-Sync: +3 DEF & +15% Sync DMG',
    },
    {
      id: 'taunt_crusher',
      name: 'Taunt Crusher Circuit',
      pair: ['draw_aggro', 'heavy_slam'],
      atkBonus: 4,
      defBonus: 0,
      speedBonus: 0,
      staggerBonus: 12,
      syncBonusMult: 0,
      healPulseBonus: 0,
      stChargeBonus: 0,
      desc: 'Draw Aggro + Heavy Slam: +4 ATK & +12 Stagger',
    },
    {
      id: 'prism_blitz',
      name: 'Prism Blitz Circuit',
      pair: ['flank_enemy', 'elemental_beam'],
      atkBonus: 4,
      defBonus: 0,
      speedBonus: 14,
      staggerBonus: 0,
      syncBonusMult: 0,
      healPulseBonus: 0,
      stChargeBonus: 0,
      desc: 'Flank Enemy + Elemental Beam: +4 ATK & +14 Speed',
    },
    {
      id: 'aegis_mender',
      name: 'Aegis Mender Circuit',
      pair: ['guard_player', 'repair_pulse'],
      atkBonus: 0,
      defBonus: 4,
      speedBonus: 0,
      staggerBonus: 0,
      syncBonusMult: 0,
      healPulseBonus: 4,
      stChargeBonus: 0,
      desc: 'Guard Player + Repair Pulse: +4 DEF & +4 Repair Pulse HP/5s',
    },
    {
      id: 'starlight_dynamo',
      name: 'Starlight Dynamo Circuit',
      pair: ['elemental_beam', 'mana_dynamo'],
      atkBonus: 4,
      defBonus: 0,
      speedBonus: 0,
      staggerBonus: 0,
      syncBonusMult: 0.12,
      healPulseBonus: 0,
      stChargeBonus: 4,
      desc: 'Elemental Beam + Mana Dynamo: +4 ATK, +4 ST Charge & +12% Sync',
    },
    {
      id: 'singularity_overdrive',
      name: 'Singularity Overdrive Circuit',
      pair: ['gravity_well', 'overclock_core'],
      atkBonus: 5,
      defBonus: 0,
      speedBonus: 14,
      staggerBonus: 10,
      syncBonusMult: 0,
      healPulseBonus: 0,
      stChargeBonus: 0,
      desc: 'Gravity Well + Overclock Core: +5 ATK, +14 Speed & +10 Stagger',
    },
  ];

  const TACTICAL_PRESETS = {
    aegis_bastion: {
      id: 'aegis_bastion',
      name: 'Aegis Bastion',
      icon: '🛡',
      logic: 'guardian',
      desc: 'Iron Bastion + Aegis Mender tank build with Repair Pulse & Gravity slow',
      grid: ['guard_player', 'counter_sync', null, 'repair_pulse', 'draw_aggro', 'gravity_well', null, null, null],
    },
    beam_artillery: {
      id: 'beam_artillery',
      name: 'Beam Artillery',
      icon: '⚡',
      logic: 'laser',
      desc: 'Prism Blitz + Starlight Dynamo piercing beam & fast ST battery',
      grid: ['flank_enemy', 'elemental_beam', 'mana_dynamo', null, 'repair_pulse', 'counter_sync', null, null, null],
    },
    overclock_striker: {
      id: 'overclock_striker',
      name: 'Overclock Striker',
      icon: '🔥',
      logic: 'striker',
      desc: 'Taunt Crusher + Singularity Overdrive high-speed boss stagger rusher',
      grid: ['draw_aggro', 'heavy_slam', 'overclock_core', null, 'flank_enemy', 'gravity_well', null, null, null],
    },
  };

  const ORTHOGONAL_EDGES = [
    [0, 1], [1, 2], [3, 4], [4, 5], [6, 7], [7, 8], // horizontal
    [0, 3], [3, 6], [1, 4], [4, 7], [2, 5], [5, 8], // vertical
  ];

  function createDefaultGolemGrid() {
    return ['guard_player', 'heavy_slam', null, null, 'counter_sync', null, null, null, null];
  }

  function createDefaultUnlockedBlocks() {
    return Object.keys(LOGIC_BLOCKS);
  }

  function ensureGolemWorkshopState(golem) {
    if (!golem || typeof golem !== 'object') {
      return {
        built: false,
        tier: 0,
        logic: 'striker',
        logicGrid: createDefaultGolemGrid(),
        unlockedBlocks: createDefaultUnlockedBlocks(),
        activeAllyMode: 'pet',
      };
    }
    if (!Array.isArray(golem.logicGrid) || golem.logicGrid.length !== 9) {
      golem.logicGrid = createDefaultGolemGrid();
    } else {
      for (let i = 0; i < 9; i++) {
        if (golem.logicGrid[i] !== null && !LOGIC_BLOCKS[golem.logicGrid[i]]) {
          golem.logicGrid[i] = null;
        }
      }
    }
    const allBlockIds = createDefaultUnlockedBlocks();
    if (!Array.isArray(golem.unlockedBlocks) || golem.unlockedBlocks.length === 0) {
      golem.unlockedBlocks = allBlockIds;
    } else {
      for (const bid of allBlockIds) {
        if (!golem.unlockedBlocks.includes(bid)) {
          golem.unlockedBlocks.push(bid);
        }
      }
    }
    if (golem.activeAllyMode !== 'pet' && golem.activeAllyMode !== 'golem') {
      golem.activeAllyMode = 'pet';
    }
    return golem;
  }

  function compileGolemGrid(grid) {
    const cells = Array.isArray(grid) && grid.length === 9 ? grid : createDefaultGolemGrid();
    let blockCount = 0;
    let atkBonus = 0;
    let defBonus = 0;
    let speedBonus = 0;
    let staggerBonus = 0;
    let aggroPull = 0;
    let syncBonusMult = 0;
    let healPulse = 0;
    let stChargeBonus = 0;
    let gravitySlow = 0;
    let hasBeam = false;
    const roleCounts = {};
    const elementCounts = {};

    for (let i = 0; i < 9; i++) {
      const id = cells[i];
      const blk = id ? LOGIC_BLOCKS[id] : null;
      if (!blk) continue;
      blockCount += 1;
      atkBonus += blk.atk || 0;
      defBonus += blk.def || 0;
      speedBonus += blk.speed || 0;
      staggerBonus += blk.stagger || 0;
      aggroPull += blk.aggro || 0;
      syncBonusMult += blk.syncMult || 0;
      healPulse += blk.healPulse || 0;
      stChargeBonus += blk.stChargeBonus || 0;
      gravitySlow = Math.max(gravitySlow, blk.gravitySlow || 0);
      if (blk.beam) hasBeam = true;
      roleCounts[blk.role] = (roleCounts[blk.role] || 0) + 1;
      elementCounts[blk.element] = (elementCounts[blk.element] || 0) + 1;
    }

    let elementPairCount = 0;
    const foundSynergyIds = new Set();
    const synergies = [];
    const activeLinks = [];

    for (const [a, b] of ORTHOGONAL_EDGES) {
      const idA = cells[a];
      const idB = cells[b];
      if (!idA || !idB) continue;
      const blkA = LOGIC_BLOCKS[idA];
      const blkB = LOGIC_BLOCKS[idB];
      if (!blkA || !blkB) continue;

      let matchedSynergy = null;
      for (const syn of NAMED_SYNERGIES) {
        const match =
          (idA === syn.pair[0] && idB === syn.pair[1]) ||
          (idA === syn.pair[1] && idB === syn.pair[0]);
        if (match) {
          matchedSynergy = syn;
          if (!foundSynergyIds.has(syn.id)) {
            foundSynergyIds.add(syn.id);
            synergies.push(syn);
            atkBonus += syn.atkBonus || 0;
            defBonus += syn.defBonus || 0;
            speedBonus += syn.speedBonus || 0;
            staggerBonus += syn.staggerBonus || 0;
            syncBonusMult += syn.syncBonusMult || 0;
            healPulse += syn.healPulseBonus || 0;
            stChargeBonus += syn.stChargeBonus || 0;
          }
          break;
        }
      }

      if (blkA.element === blkB.element) {
        elementPairCount += 1;
        atkBonus += 2;
        defBonus += 1;
        syncBonusMult += 0.08;
        if (!matchedSynergy) {
          activeLinks.push({
            a,
            b,
            kind: 'element',
            color: '#48e5e0',
            label: `${blkA.element.toUpperCase()} Pair`,
          });
        }
      }

      if (matchedSynergy) {
        activeLinks.push({
          a,
          b,
          kind: 'synergy',
          synergyId: matchedSynergy.id,
          color: '#ffd166',
          label: matchedSynergy.name,
        });
      }
    }

    let primaryRole = 'striker';
    let bestRoleCount = 0;
    for (const [role, cnt] of Object.entries(roleCounts)) {
      if (cnt > bestRoleCount) {
        bestRoleCount = cnt;
        primaryRole = role;
      }
    }

    let dominantElement = 'earth';
    let bestElCount = 0;
    for (const [el, cnt] of Object.entries(elementCounts)) {
      if (cnt > bestElCount) {
        bestElCount = cnt;
        dominantElement = el;
      }
    }

    return {
      blockCount,
      primaryRole,
      dominantElement,
      hasBeam,
      atkBonus,
      defBonus,
      speedBonus,
      staggerBonus,
      aggroPull,
      syncBonusMult: Number(syncBonusMult.toFixed(3)),
      healPulse,
      stChargeBonus,
      gravitySlow: Number(gravitySlow.toFixed(2)),
      elementPairCount,
      synergies,
      activeLinks,
    };
  }

  function placeLogicBlock(golem, cellIdx, blockId) {
    ensureGolemWorkshopState(golem);
    const idx = Number(cellIdx);
    if (!Number.isInteger(idx) || idx < 0 || idx > 8) {
      return { ok: false, reason: 'Cell index must be between 0 and 8.' };
    }
    if (blockId !== null && blockId !== undefined && blockId !== '') {
      if (!LOGIC_BLOCKS[blockId]) {
        return { ok: false, reason: 'Unknown Logic Block.' };
      }
      if (!golem.unlockedBlocks.includes(blockId)) {
        return { ok: false, reason: 'Logic Block is locked.' };
      }
      golem.logicGrid[idx] = blockId;
    } else {
      golem.logicGrid[idx] = null;
    }
    return {
      ok: true,
      cellIdx: idx,
      blockId: golem.logicGrid[idx],
      compiled: compileGolemGrid(golem.logicGrid),
    };
  }

  function applyPreset(golem, presetId) {
    ensureGolemWorkshopState(golem);
    const preset = TACTICAL_PRESETS[presetId];
    if (!preset) {
      return { ok: false, reason: 'Unknown Golem Tactical Preset.' };
    }
    golem.logicGrid = preset.grid.slice();
    if (preset.logic) golem.logic = preset.logic;
    return {
      ok: true,
      presetId: preset.id,
      preset,
      compiled: compileGolemGrid(golem.logicGrid),
    };
  }

  function setActiveAllyMode(state, mode) {
    if (!state || typeof state !== 'object') {
      return { ok: false, reason: 'Invalid game state.' };
    }
    const norm = mode === 'golem' ? 'golem' : 'pet';
    if (norm === 'golem' && (!state.golem || !state.golem.built)) {
      return { ok: false, reason: 'Build your Clockwork Golem at Home first.' };
    }
    state.activeAllyMode = norm;
    if (state.golem) state.golem.activeAllyMode = norm;
    return { ok: true, activeAllyMode: norm };
  }

  const api = {
    LOGIC_BLOCKS,
    NAMED_SYNERGIES,
    TACTICAL_PRESETS,
    ORTHOGONAL_EDGES,
    createDefaultGolemGrid,
    createDefaultUnlockedBlocks,
    ensureGolemWorkshopState,
    placeLogicBlock,
    applyPreset,
    compileGolemGrid,
    setActiveAllyMode,
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.LOM = root.LOM || {};
    root.LOM.GolemWorkshop = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
