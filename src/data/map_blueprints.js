(function (root) {
  'use strict';

  /**
   * 6x6 World Map Blueprint Share & Curated Master Layouts
   * Pure zero-build UMD/IIFE module — zero save-schema breaking changes.
   *
   * - Compact human-safe Blueprint Code format: `FDMP1:<base64url JSON>`
   * - Strict ownership guard: NEVER conjures unowned Artifacts and NEVER loses
   *   already-owned Artifacts; preserves every Land's `cleared` status on relocation!
   * - Non-mutating Resonance Preview (`previewBlueprint`) + 6x6 Mini-Grid SVG renderer
   * - 3 Curated Master Map Layouts:
   *     1. 🌿 Starter Harmony Circle
   *     2. ⚒ Home Forge Overdrive
   *     3. ✨ Grand Ley-Line Resonance Web
   */

  const CODE_PREFIX = 'FDMP1:';
  const GRID_SIZE = 6;

  const CURATED_LAYOUTS = [
    {
      id: 'starter_harmony',
      name: 'Starter Harmony Circle',
      icon: '🌿',
      color: '#558b64',
      desc: 'Centers Home at (3,3) ringed by early Lands to awaken Hearth & Meadow, Forge of Embers & Cathedral of Stars!',
      entries: [
        { artifactId: 'mailbox',         col: 2, row: 2 },
        { artifactId: 'mossy_stone',     col: 3, row: 2 },
        { artifactId: 'flame_crystal',   col: 2, row: 3 },
        { artifactId: 'sunken_bell',     col: 3, row: 3 },
        { artifactId: 'amber_harp',      col: 1, row: 2 },
        { artifactId: 'glass_prism',     col: 2, row: 1 },
        { artifactId: 'crown_of_thorns', col: 3, row: 1 },
      ],
    },
    {
      id: 'forge_overdrive',
      name: 'Home Forge Overdrive',
      icon: '⚒',
      color: '#e07a22',
      desc: 'Surrounds Home Treehouse with high-radiation Spirits to supercharge Weapon Tempering & awaken 4+ Resonances!',
      entries: [
        { artifactId: 'mailbox',         col: 2, row: 2 },
        { artifactId: 'flame_crystal',   col: 2, row: 1 },
        { artifactId: 'mossy_stone',     col: 3, row: 2 },
        { artifactId: 'glass_prism',     col: 1, row: 2 },
        { artifactId: 'cuckoo_pendulum', col: 2, row: 3 },
        { artifactId: 'sunken_bell',     col: 3, row: 1 },
        { artifactId: 'ghost_compass',   col: 3, row: 0 },
        { artifactId: 'mana_seed',       col: 2, row: 4 },
        { artifactId: 'astral_tear',     col: 1, row: 3 },
      ],
    },
    {
      id: 'resonance_web',
      name: 'Grand Ley-Line Resonance Web',
      icon: '✨',
      color: '#9c6ade',
      desc: 'Interlocking 12-Artifact web engineered to awaken all 5 core World Resonances simultaneously when owned!',
      entries: [
        { artifactId: 'mailbox',         col: 2, row: 2 },
        { artifactId: 'mossy_stone',     col: 3, row: 2 },
        { artifactId: 'amber_harp',      col: 1, row: 2 },
        { artifactId: 'flame_crystal',   col: 2, row: 3 },
        { artifactId: 'sunken_bell',     col: 3, row: 3 },
        { artifactId: 'sand_hourglass',  col: 2, row: 4 },
        { artifactId: 'ghost_compass',   col: 4, row: 3 },
        { artifactId: 'glass_prism',     col: 2, row: 1 },
        { artifactId: 'crown_of_thorns', col: 3, row: 1 },
        { artifactId: 'mana_seed',       col: 1, row: 1 },
        { artifactId: 'cuckoo_pendulum', col: 1, row: 3 },
        { artifactId: 'astral_tear',     col: 0, row: 3 },
      ],
    },
  ];

  const LAYOUT_BY_ID = Object.fromEntries(CURATED_LAYOUTS.map((l) => [l.id, l]));

  function _toBase64(str) {
    if (typeof btoa === 'function') return btoa(unescape(encodeURIComponent(str)));
    if (typeof Buffer !== 'undefined') return Buffer.from(str, 'utf8').toString('base64');
    return '';
  }

  function _fromBase64(b64) {
    if (typeof atob === 'function') return decodeURIComponent(escape(atob(b64)));
    if (typeof Buffer !== 'undefined') return Buffer.from(b64, 'base64').toString('utf8');
    return '';
  }

  function extractEntriesFromState(state) {
    if (!state || !state.placedArtifacts) return [];
    const out = [];
    for (const [artifactId, pos] of Object.entries(state.placedArtifacts)) {
      if (!pos || typeof pos.col !== 'number' || typeof pos.row !== 'number') continue;
      if (pos.col < 0 || pos.col >= GRID_SIZE || pos.row < 0 || pos.row >= GRID_SIZE) continue;
      out.push({ artifactId, col: Math.floor(pos.col), row: Math.floor(pos.row) });
    }
    out.sort((a, b) => a.row - b.row || a.col - b.col || a.artifactId.localeCompare(b.artifactId));
    return out;
  }

  function exportBlueprintCode(state, label) {
    const entries = extractEntriesFromState(state);
    const payload = {
      v: 1,
      n: String(label || 'Fa\'Diel World Map').slice(0, 32),
      e: entries.map((x) => [x.artifactId, x.col, x.row]),
    };
    const b64 = _toBase64(JSON.stringify(payload)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    return {
      ok: true,
      code: `${CODE_PREFIX}${b64}`,
      count: entries.length,
      entries,
    };
  }

  function parseBlueprintCode(code, Schemas) {
    const raw = String(code || '').trim();
    if (!raw.startsWith(CODE_PREFIX)) {
      return { ok: false, reason: `Blueprint code must start with "${CODE_PREFIX}".` };
    }
    try {
      let b64 = raw.slice(CODE_PREFIX.length).replace(/-/g, '+').replace(/_/g, '/');
      while (b64.length % 4 !== 0) b64 += '=';
      const json = JSON.parse(_fromBase64(b64));
      if (!json || json.v !== 1 || !Array.isArray(json.e)) {
        return { ok: false, reason: 'Unrecognized blueprint payload format.' };
      }
      const seenArt = new Set();
      const seenCell = new Set();
      const entries = [];
      for (const tup of json.e) {
        if (!Array.isArray(tup) || tup.length < 3) continue;
        const artId = String(tup[0]);
        const col = Math.floor(Number(tup[1]));
        const row = Math.floor(Number(tup[2]));
        if (col < 0 || col >= GRID_SIZE || row < 0 || row >= GRID_SIZE) continue;
        if (Schemas && Schemas.ARTIFACTS && !Schemas.ARTIFACTS[artId]) continue;
        const cellKey = `${col},${row}`;
        if (seenArt.has(artId) || seenCell.has(cellKey)) continue;
        seenArt.add(artId);
        seenCell.add(cellKey);
        entries.push({ artifactId: artId, col, row });
      }
      if (entries.length === 0) {
        return { ok: false, reason: 'Blueprint contains no valid Land placements.' };
      }
      return {
        ok: true,
        name: String(json.n || 'Imported Blueprint').slice(0, 32),
        entries,
      };
    } catch (err) {
      return { ok: false, reason: 'Invalid or corrupted Blueprint Code.' };
    }
  }

  function getOwnedArtifactSet(state) {
    const owned = new Set();
    if (!state || typeof state !== 'object') return owned;
    for (const id of Object.keys(state.placedArtifacts || {})) owned.add(id);
    for (const id of (state.inventoryArtifacts || [])) owned.add(id);
    return owned;
  }

  function previewBlueprint(state, entries, Schemas) {
    const owned = getOwnedArtifactSet(state);
    const list = Array.isArray(entries) ? entries : [];
    const ownedEntries = list.filter((e) => owned.has(e.artifactId));
    const missingEntries = list.filter((e) => !owned.has(e.artifactId));

    // Evaluate awakened World Resonances among ownedEntries
    const posByArt = Object.fromEntries(ownedEntries.map((e) => [e.artifactId, e]));
    const resonances = [];
    const resList = (Schemas && Array.isArray(Schemas.WORLD_RESONANCES)) ? Schemas.WORLD_RESONANCES : [];
    for (const r of resList) {
      const a = posByArt[r.anchor];
      if (!a) continue;
      const hit = (r.partners || []).some((pid) => {
        const p = posByArt[pid];
        return p && (Math.abs(a.col - p.col) + Math.abs(a.row - p.row) === 1);
      });
      if (hit) resonances.push(r);
    }

    return {
      totalEntries: list.length,
      ownedCount: ownedEntries.length,
      missingCount: missingEntries.length,
      ownedEntries,
      missingEntries,
      resonances,
      ownedSet: owned,
    };
  }

  function buildBlueprintPreviewSvg(entries, ownedSet, Schemas) {
    const map = {};
    for (const e of (Array.isArray(entries) ? entries : [])) {
      map[`${e.col},${e.row}`] = e.artifactId;
    }
    const cells = [];
    for (let r = 0; r < GRID_SIZE; r++) {
      for (let c = 0; c < GRID_SIZE; c++) {
        const x = 6 + c * 30;
        const y = 6 + r * 30;
        const artId = map[`${c},${r}`];
        const art = artId && Schemas && Schemas.ARTIFACTS ? Schemas.ARTIFACTS[artId] : null;
        const isOwned = Boolean(artId && ownedSet && ownedSet.has(artId));
        const fill = !artId ? '#efe4cc' : isOwned ? '#e6f5e1' : '#f7efe0';
        const stroke = !artId ? '#d2bc92' : isOwned ? '#3e7c47' : '#c99b4a';
        const dash = artId && !isOwned ? ' stroke-dasharray="3 2"' : '';
        const icon = art ? art.icon : (artId ? '✦' : '');
        cells.push(
          `<g>` +
          `<rect x="${x}" y="${y}" width="26" height="26" rx="5" fill="${fill}" stroke="${stroke}" stroke-width="${isOwned ? 1.8 : 1.1}"${dash} />` +
          (icon ? `<text x="${x + 13}" y="${y + 18}" text-anchor="middle" font-size="13" opacity="${isOwned ? 1 : 0.45}">${icon}</text>` : '') +
          `</g>`
        );
      }
    }
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 190 190" width="144" height="144" role="img" aria-label="6x6 Blueprint Mini-Grid Preview">` +
      `<rect x="1" y="1" width="188" height="188" rx="10" fill="#fbf3df" stroke="#c49f5e" stroke-width="2" />` +
      cells.join('') +
      `</svg>`;
  }

  /**
   * Apply a Blueprint or Curated Master Layout cleanly:
   *  - Strictly rearranges ONLY Artifacts already owned by the player (never conjures unowned Lands!)
   *  - Preserves every Land's `cleared` status
   *  - Preserves already-placed Artifacts not in the blueprint (relocating displaced ones safely to inventory)
   */
  function applyBlueprint(state, entries, deps) {
    if (!state || !Array.isArray(state.grid)) {
      return { ok: false, reason: 'Invalid game state.' };
    }
    const lom = (deps && deps.LOM) || (root && root.LOM) || {};
    const Schemas = (deps && deps.Schemas) || lom.Schemas || null;
    const recalculateMana = (deps && deps.recalculateMana) || (lom.LandMake && lom.LandMake.recalculateMana) || null;
    const evaluateResonances = (deps && deps.evaluateResonances) || (lom.LandMake && lom.LandMake.evaluateResonances) || null;
    const evaluateQuests = (deps && deps.evaluateQuests) || (lom.LandMake && lom.LandMake.evaluateQuests) || null;
    const emptyMana = (deps && deps.emptyMana) || (() => ({ earth: 0, fire: 0, water: 0, wind: 0, light: 0, dark: 0 }));

    const owned = getOwnedArtifactSet(state);
    const validOwnedEntries = (Array.isArray(entries) ? entries : []).filter((e) =>
      e &&
      owned.has(e.artifactId) &&
      (!Schemas || !Schemas.ARTIFACTS || Boolean(Schemas.ARTIFACTS[e.artifactId])) &&
      e.col >= 0 && e.col < GRID_SIZE && e.row >= 0 && e.row < GRID_SIZE
    );
    if (validOwnedEntries.length === 0) {
      return { ok: false, reason: 'You do not own any of the Artifacts referenced in this Blueprint yet!' };
    }

    // Record cleared flags & existing non-blueprint placed Lands
    const clearedByArt = {};
    const extrasPreviouslyPlaced = [];
    const bpArtIds = new Set(validOwnedEntries.map((e) => e.artifactId));
    const bpCoords = new Set(validOwnedEntries.map((e) => `${e.col},${e.row}`));

    for (let r = 0; r < GRID_SIZE; r++) {
      for (let c = 0; c < GRID_SIZE; c++) {
        const tile = state.grid[r][c];
        if (tile && tile.artifactId) {
          clearedByArt[tile.artifactId] = Boolean(tile.cleared);
          if (!bpArtIds.has(tile.artifactId)) {
            extrasPreviouslyPlaced.push({ artifactId: tile.artifactId, col: c, row: r });
          }
          tile.artifactId = null;
          tile.cleared = false;
          tile.mana = emptyMana();
        }
      }
    }

    // Rebuild placedArtifacts & inventoryArtifacts preserving 100% of owned artifacts
    state.placedArtifacts = {};
    const placedSet = new Set();

    // 1. Place all owned Blueprint entries
    for (const e of validOwnedEntries) {
      const tile = state.grid[e.row][e.col];
      tile.artifactId = e.artifactId;
      tile.cleared = Boolean(clearedByArt[e.artifactId]);
      state.placedArtifacts[e.artifactId] = { col: e.col, row: e.row };
      placedSet.add(e.artifactId);
    }

    // 2. Keep previously placed non-blueprint Lands if their cell is still free; otherwise return safely to satchel
    let returnedToSatchel = 0;
    for (const ex of extrasPreviouslyPlaced) {
      const key = `${ex.col},${ex.row}`;
      if (!bpCoords.has(key) && !state.grid[ex.row][ex.col].artifactId) {
        state.grid[ex.row][ex.col].artifactId = ex.artifactId;
        state.grid[ex.row][ex.col].cleared = Boolean(clearedByArt[ex.artifactId]);
        state.placedArtifacts[ex.artifactId] = { col: ex.col, row: ex.row };
        placedSet.add(ex.artifactId);
      } else {
        returnedToSatchel += 1;
      }
    }

    // 3. Reconstruct inventoryArtifacts = every owned Artifact not currently placed
    const nextInventory = [];
    for (const id of owned) {
      if (!placedSet.has(id)) nextInventory.push(id);
    }
    state.inventoryArtifacts = nextInventory;

    if (recalculateMana) recalculateMana(state);
    const newlyAwakened = evaluateResonances ? evaluateResonances(state) : [];
    const unlockedQuests = evaluateQuests ? evaluateQuests(state) : [];

    return {
      ok: true,
      appliedCount: validOwnedEntries.length,
      returnedToSatchel,
      activeResonancesCount: Array.isArray(state.activeResonances) ? state.activeResonances.length : 0,
      newlyAwakened: newlyAwakened || [],
      unlockedQuests: unlockedQuests || [],
    };
  }

  const MapBlueprints = {
    CODE_PREFIX,
    CURATED_LAYOUTS,
    LAYOUT_BY_ID,
    extractEntriesFromState,
    exportBlueprintCode,
    parseBlueprintCode,
    getOwnedArtifactSet,
    previewBlueprint,
    buildBlueprintPreviewSvg,
    applyBlueprint,
  };

  root.LOM = root.LOM || {};
  root.LOM.MapBlueprints = MapBlueprints;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = MapBlueprints;
  }
})(typeof window !== 'undefined' ? window : globalThis);
