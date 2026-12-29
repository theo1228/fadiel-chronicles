/**
 * Ancient Mana Shrines & 6x6 Overworld Ley-Line Puzzles.
 * - 8 Hidden Ancient Shrines discovered by aligning 6x6 Land-Make Elemental Ley-Lines (retroactive on existing maps!)
 * - 2-Choice Philosophical Shrine Oath Riddles -> Awaken Shrine, claim Treasure Vault (Gold + Spirit Coins + Essences)
 * - Permanent Passive Shrine Blessings + 1 Equippable Active Shrine Seal (live 2.5D combat bonuses + Boss Stagger + HUD Pill)
 * - 3 Permanent Shrine Seeker Milestones (3 / 6 / 8 Awakened) + Interactive 6x6 Shrine Ley-Line Radar SVG + Build Loadouts & Save v7
 */
(function (root) {
  'use strict';

  const SHRINES = [
    {
      id: 'shrine_dawn',
      name: 'Shrine of First Dawn',
      icon: '☀',
      color: '#ffe066',
      element: 'light',
      coord: { col: 0, row: 0 },
      conditionKind: 'element_mana',
      targetElement: 'light',
      targetValue: 4,
      conditionLabel: 'Reach Light Mana ≥ 4 on any 6×6 tile',
      vault: { gold: 130, coins: 2, essence: 'light', essenceQty: 2 },
      passiveDesc: '+3 ATK & +10 Max HP',
      passiveBonuses: { atkBonus: 3, hpBonus: 10 },
      sealName: 'Seal of Solar Radiance',
      sealDesc: '+12% Boss DMG & +15% Boss Stagger in 2.5D combat',
      sealBonuses: { bossDmgPct: 12, staggerBonusPct: 15 },
      riddlePrompt: '"Before the first Land awoke, a single lantern pierced the mist. When radiance breaks across Fa’Diel, what does it reveal?"',
      choices: [
        { id: 'courage', label: '☀ "The courage hidden inside every traveler."', oathTitle: 'Oath of the Bright Lantern', reply: '"Golden truth! The Shrine of First Dawn opens its sunlit vault to you."' },
        { id: 'truth',   label: '✨ "Every secret ley-line waiting to be mapped."', oathTitle: 'Oath of the Morning Star', reply: '"Clear-sighted seer! May dawn’s beam shatter every guardian’s poise."' },
      ],
    },
    {
      id: 'shrine_embers',
      name: 'Shrine of Living Embers',
      icon: '🔥',
      color: '#ff6b6b',
      element: 'fire',
      coord: { col: 5, row: 0 },
      conditionKind: 'element_mana',
      targetElement: 'fire',
      targetValue: 4,
      conditionLabel: 'Reach Fire Mana ≥ 4 on any 6×6 tile',
      vault: { gold: 140, coins: 2, essence: 'fire', essenceQty: 2 },
      passiveDesc: '+4 ATK',
      passiveBonuses: { atkBonus: 4 },
      sealName: 'Seal of the Forge Heart',
      sealDesc: '+10 ATK & +8% Crit Chance in 2.5D combat',
      sealBonuses: { atkBonus: 10, critBonus: 0.08 },
      riddlePrompt: '"Sala’s flame can forge a legendary blade or warm a winter hearth. Which spark guides your hand?"',
      choices: [
        { id: 'anvil',  label: '🔨 "The tireless hammer that tempers destiny."', oathTitle: 'Oath of the Blazing Anvil', reply: '"Spoken like a master smith! Take these volcanic embers and strike true."' },
        { id: 'hearth', label: '🔥 "The fellowship flame that never goes out."', oathTitle: 'Oath of the Undying Hearth', reply: '"Warm and fierce! The Shrine of Living Embers salutes your resolve."' },
      ],
    },
    {
      id: 'shrine_tides',
      name: 'Shrine of Silver Tides',
      icon: '🌊',
      color: '#4dabf7',
      element: 'water',
      coord: { col: 0, row: 5 },
      conditionKind: 'element_mana',
      targetElement: 'water',
      targetValue: 4,
      conditionLabel: 'Reach Water Mana ≥ 4 on any 6×6 tile',
      vault: { gold: 140, coins: 2, essence: 'water', essenceQty: 2 },
      passiveDesc: '+15 Max HP & +4% ST Charge',
      passiveBonuses: { hpBonus: 15, stMultBonus: 0.04 },
      sealName: 'Seal of Eternal Flow',
      sealDesc: '+2.2 HP/s Regen & +14% ST Charge in 2.5D combat',
      sealBonuses: { hpRegen: 2.2, stMultBonus: 0.14 },
      riddlePrompt: '"Undine’s tide yields to every stone yet carves the tallest cliffs. Where lies water’s greatest strength?"',
      choices: [
        { id: 'patience', label: '💧 "In calm persistence that outlasts every storm."', oathTitle: 'Oath of the Still Lake', reply: '"Serene wisdom! Let your Mana flow endlessly through every battle."' },
        { id: 'crest',    label: '🌊 "In the sudden wave that sweeps foes aside!"', oathTitle: 'Oath of the Cresting Tide', reply: '"Bold as a rushing river! The Silver Tides answer your call."' },
      ],
    },
    {
      id: 'shrine_roots',
      name: 'Shrine of Deep Roots',
      icon: '🌿',
      color: '#40c057',
      element: 'earth',
      coord: { col: 5, row: 5 },
      conditionKind: 'element_mana',
      targetElement: 'earth',
      targetValue: 4,
      conditionLabel: 'Reach Earth Mana ≥ 4 on any 6×6 tile',
      vault: { gold: 140, coins: 2, essence: 'earth', essenceQty: 2 },
      passiveDesc: '+5 DEF & +16 Max HP',
      passiveBonuses: { defBonus: 5, hpBonus: 16 },
      sealName: 'Seal of World-Stone',
      sealDesc: '+14 DEF, +45 Max HP & +20% Boss Stagger in 2.5D combat',
      sealBonuses: { defBonus: 14, hpBonus: 45, staggerBonusPct: 20 },
      riddlePrompt: '"Beneath every meadow and cavern, ancient roots hold Fa’Diel together. What anchors a hero when giants strike?"',
      choices: [
        { id: 'roots',   label: '🌳 "Memories of every Land and friend we’ve saved."', oathTitle: 'Oath of the World-Root', reply: '"Unshakable! The deep stones lend their endurance to your stance."' },
        { id: 'bedrock', label: '🪨 "An unyielding guard that turns blows to dust."', oathTitle: 'Oath of the Granite Pillar', reply: '"Steadfast as Gnome’s bastion! Claim the Deep Roots treasure."' },
      ],
    },
    {
      id: 'shrine_gales',
      name: 'Shrine of Azure Gales',
      icon: '🌪',
      color: '#20c997',
      element: 'wind',
      coord: { col: 2, row: 0 },
      conditionKind: 'element_mana',
      targetElement: 'wind',
      targetValue: 4,
      conditionLabel: 'Reach Wind Mana ≥ 4 on any 6×6 tile',
      vault: { gold: 150, coins: 2, essence: 'wind', essenceQty: 2 },
      passiveDesc: '+3% Crit & +5% ST Charge',
      passiveBonuses: { critBonus: 0.03, stMultBonus: 0.05 },
      sealName: 'Seal of Zephyr Tempo',
      sealDesc: '+10% Crit Chance & +15% ST Charge in 2.5D combat',
      sealBonuses: { critBonus: 0.10, stMultBonus: 0.15 },
      riddlePrompt: '"Jinn’s zephyr carries music across all six horizons. What song rides on your blades?"',
      choices: [
        { id: 'freedom', label: '🌬 "The song of open skies and boundless curiosity!"', oathTitle: 'Oath of the Free Wind', reply: '"Light-footed and swift! May every dash strike like lightning."' },
        { id: 'tempo',   label: '🎵 "A breathless crescendo that never drops the combo!"', oathTitle: 'Oath of the Gale Crescendo', reply: '"Exhilarating rhythm! The Azure Gales sing beside you."' },
      ],
    },
    {
      id: 'shrine_twilight',
      name: 'Shrine of Velvet Twilight',
      icon: '🌑',
      color: '#ae3ec9',
      element: 'dark',
      coord: { col: 3, row: 5 },
      conditionKind: 'element_mana',
      targetElement: 'dark',
      targetValue: 4,
      conditionLabel: 'Reach Dark Mana ≥ 4 on any 6×6 tile',
      vault: { gold: 160, coins: 2, essence: 'dark', essenceQty: 2 },
      passiveDesc: '+4 ATK & +4% Boss DMG',
      passiveBonuses: { atkBonus: 4, bossDmgPct: 4 },
      sealName: 'Seal of Eclipse Edge',
      sealDesc: '+11 ATK & +12% Boss DMG in 2.5D combat',
      sealBonuses: { atkBonus: 11, bossDmgPct: 12 },
      riddlePrompt: '"Without Shade’s quiet night, no star could ever be seen. What gift does twilight offer the brave?"',
      choices: [
        { id: 'stars',  label: '🌌 "The stillness to read the constellations above."', oathTitle: 'Oath of the Starlit Dusk', reply: '"Poetic and sharp! The Velvet Twilight grants its astral edge."' },
        { id: 'shadow', label: '🌘 "A phantom step where danger cannot reach."', oathTitle: 'Oath of the Velvet Shadow', reply: '"Silent and decisive! Take Shade’s ancient vault."' },
      ],
    },
    {
      id: 'shrine_convergence',
      name: 'Shrine of Ley Convergence',
      icon: '💠',
      color: '#f59f00',
      element: 'light',
      coord: { col: 1, row: 2 },
      conditionKind: 'max_tile_mana',
      targetValue: 10,
      conditionLabel: 'Create any 6×6 tile with Total Mana ≥ 10',
      vault: { gold: 200, coins: 3, essence: 'light', essenceQty: 3 },
      passiveDesc: '+5 ATK, +20 Max HP & +5% ST Charge',
      passiveBonuses: { atkBonus: 5, hpBonus: 20, stMultBonus: 0.05 },
      sealName: 'Seal of Harmonic Nexus',
      sealDesc: '+9 ATK, +10% Crit, +12% ST Charge & +15% Boss Stagger!',
      sealBonuses: { atkBonus: 9, critBonus: 0.10, stMultBonus: 0.12, staggerBonusPct: 15 },
      riddlePrompt: '"Six elements cross upon a single Land, humming in golden harmony. How does a world-builder weave chaos into song?"',
      choices: [
        { id: 'balance', label: '⚖ "By letting every element answer its neighbor."', oathTitle: 'Oath of the Ley Weaver', reply: '"True Cartographer of Mana! The Convergence Vault opens wide!"' },
        { id: 'surge',   label: '⚡ "By channeling every spark into one dazzling apex!"', oathTitle: 'Oath of the Primal Surge', reply: '"Magnificent power! Let the Harmonic Nexus amplify your strikes!"' },
      ],
    },
    {
      id: 'shrine_mana_tree',
      name: 'Apex Shrine of the Mana Tree',
      icon: '🌳',
      color: '#fab005',
      element: 'light',
      coord: { col: 4, row: 3 },
      conditionKind: 'lands_or_resonances',
      targetLands: 12,
      targetResonances: 2,
      conditionLabel: 'Place 12+ Lands on your 6×6 Map OR trigger 2+ World Resonances',
      vault: { gold: 260, coins: 4, essence: 'light', essenceQty: 3 },
      passiveDesc: '+7 ATK, +30 Max HP & +6% Boss DMG',
      passiveBonuses: { atkBonus: 7, hpBonus: 30, bossDmgPct: 6 },
      sealName: 'Seal of the Mana Sovereign',
      sealDesc: '+12 ATK, +35 Max HP, +14% Boss DMG & +20% Boss Stagger!',
      sealBonuses: { atkBonus: 12, hpBonus: 35, bossDmgPct: 14, staggerBonusPct: 20 },
      riddlePrompt: '"All thirty-six Lands bloom beneath the great boughs of the Mana Tree. Whose story does Fa’Diel truly belong to?"',
      choices: [
        { id: 'everyone', label: '🌍 "Every sprout, spirit, beast, and friend who calls it home."', oathTitle: 'Oath of the Living World', reply: '"The Mana Tree itself rustles in joy! Its golden crown rests upon your Seal."' },
        { id: 'dreamer',  label: '📖 "Every dreamer brave enough to turn the next page!"', oathTitle: 'Oath of the Eternal Storybook', reply: '"Timeless words! Carry the Sovereign Seal into legend!"' },
      ],
    },
  ];

  const SHRINE_BY_ID = Object.fromEntries(SHRINES.map((s) => [s.id, s]));

  // 3 Permanent Shrine Seeker Milestones (gated on awakenedCount > 0 so fresh Lv.1 stays clean!)
  const SHRINE_MILESTONES = [
    {
      id: 'shrine_initiate',
      icon: '🧭',
      title: 'Ley-Line Cartographer',
      desc: 'Awaken 3 Ancient Mana Shrines -> Permanent +5 ATK & +25 Max HP.',
      check: (awakenedCount) => awakenedCount >= 3,
      bonuses: { atkBonus: 5, hpBonus: 25 },
    },
    {
      id: 'shrine_keeper',
      icon: '🏛',
      title: 'Keeper of Ancient Seals',
      desc: 'Awaken 6 Ancient Mana Shrines -> Permanent +9 ATK, +45 Max HP & +8% Boss DMG.',
      check: (awakenedCount) => awakenedCount >= 6,
      bonuses: { atkBonus: 9, hpBonus: 45, bossDmgPct: 8 },
    },
    {
      id: 'shrine_archon',
      icon: '👑',
      title: 'Archon of the Eight Shrines',
      desc: 'Awaken all 8 Ancient Mana Shrines -> Permanent +15 ATK, +70 Max HP, +12% Boss DMG & +10% ST Charge!',
      check: (awakenedCount) => awakenedCount >= 8,
      bonuses: { atkBonus: 15, hpBonus: 70, bossDmgPct: 12, stMultBonus: 0.10 },
    },
  ];

  function createDefaultAncientShrinesState() {
    return {
      awakened: {}, // { [shrineId]: { choiceId, oathTitle } }
      activeSealId: null,
    };
  }

  function ensureAncientShrinesState(state) {
    if (!state || typeof state !== 'object') return createDefaultAncientShrinesState();
    if (!state.ancientShrines || typeof state.ancientShrines !== 'object') {
      state.ancientShrines = createDefaultAncientShrinesState();
    }
    const as = state.ancientShrines;
    if (!as.awakened || typeof as.awakened !== 'object') as.awakened = {};
    for (const k of Object.keys(as.awakened)) {
      if (!SHRINE_BY_ID[k]) delete as.awakened[k];
    }
    if (as.activeSealId && (!SHRINE_BY_ID[as.activeSealId] || !as.awakened[as.activeSealId])) {
      as.activeSealId = null;
    }
    return as;
  }

  function _scanWorldManaStats(state) {
    const maxByEl = { earth: 0, fire: 0, water: 0, wind: 0, light: 0, dark: 0 };
    let maxTotalMana = 0;
    const grid = state && state.grid;
    if (Array.isArray(grid)) {
      for (let r = 0; r < grid.length; r++) {
        const row = grid[r];
        if (!Array.isArray(row)) continue;
        for (let c = 0; c < row.length; c++) {
          const tile = row[c];
          if (!tile || !tile.mana) continue;
          let sum = 0;
          for (const el of Object.keys(maxByEl)) {
            const v = Number(tile.mana[el]) || 0;
            if (v > maxByEl[el]) maxByEl[el] = v;
            sum += v;
          }
          if (sum > maxTotalMana) maxTotalMana = sum;
        }
      }
    }
    const placedCount = state && state.placedArtifacts ? Object.keys(state.placedArtifacts).length : 0;
    const resCount = state && Array.isArray(state.activeResonances) ? state.activeResonances.length : 0;
    return { maxByEl, maxTotalMana, placedCount, resCount };
  }

  function evaluateShrineCondition(state, shrineId, cachedScan = null) {
    const sh = SHRINE_BY_ID[shrineId];
    if (!sh) return { met: false, current: 0, target: 1, progressText: '' };
    const scan = cachedScan || _scanWorldManaStats(state);
    if (sh.conditionKind === 'element_mana') {
      const cur = scan.maxByEl[sh.targetElement] || 0;
      return {
        met: cur >= sh.targetValue,
        current: cur,
        target: sh.targetValue,
        progressText: `${cur}/${sh.targetValue} ${sh.targetElement} Mana`,
      };
    }
    if (sh.conditionKind === 'max_tile_mana') {
      const cur = scan.maxTotalMana;
      return {
        met: cur >= sh.targetValue,
        current: cur,
        target: sh.targetValue,
        progressText: `${cur}/${sh.targetValue} peak tile Mana`,
      };
    }
    // lands_or_resonances
    const met = scan.placedCount >= sh.targetLands || scan.resCount >= sh.targetResonances;
    return {
      met,
      current: Math.max(scan.placedCount, scan.resCount * 6),
      target: sh.targetLands,
      progressText: `${scan.placedCount}/${sh.targetLands} Lands · ${scan.resCount}/${sh.targetResonances} Resonances`,
    };
  }

  function awakenShrine(state, shrineId, choiceId) {
    const as = ensureAncientShrinesState(state);
    const sh = SHRINE_BY_ID[shrineId];
    if (!sh) return { ok: false, reason: 'Unknown Ancient Shrine.' };
    const cond = evaluateShrineCondition(state, shrineId);
    if (!cond.met && !as.awakened[shrineId]) {
      return { ok: false, reason: `Ley-line unaligned: ${sh.conditionLabel} (${cond.progressText}).` };
    }
    const choice = sh.choices.find((c) => c.id === choiceId) || sh.choices[0];
    const firstTime = !as.awakened[shrineId];
    as.awakened[shrineId] = { choiceId: choice.id, oathTitle: choice.oathTitle };
    if (!as.activeSealId) as.activeSealId = shrineId;

    let vaultAward = null;
    if (firstTime) {
      const v = sh.vault;
      state.gold = (state.gold || 0) + v.gold;
      state.spiritCoins = (state.spiritCoins || 0) + v.coins;
      if (!state.essences) state.essences = {};
      state.essences[v.essence] = (state.essences[v.essence] || 0) + v.essenceQty;
      vaultAward = v;
      if (Array.isArray(state.diary)) {
        state.diary.push(`🏛 Awakened ${sh.icon} ${sh.name} (${choice.oathTitle})! Vault: +${v.gold}g & +${v.coins} Spirit Coins!`);
      }
    }
    return { ok: true, shrine: sh, firstTime, choice, vaultAward };
  }

  function equipShrineSeal(state, shrineId) {
    const as = ensureAncientShrinesState(state);
    if (!shrineId) {
      as.activeSealId = null;
      return { ok: true, shrine: null };
    }
    const sh = SHRINE_BY_ID[shrineId];
    if (!sh) return { ok: false, reason: 'Unknown Shrine Seal.' };
    if (!as.awakened[shrineId]) return { ok: false, reason: `Awaken ${sh.name} first!` };
    as.activeSealId = shrineId;
    return { ok: true, shrine: sh };
  }

  function getAncientShrinesBonuses(state) {
    const as = ensureAncientShrinesState(state);
    const awakenedIds = Object.keys(as.awakened).filter((id) => Boolean(SHRINE_BY_ID[id]));
    const awakenedCount = awakenedIds.length;
    const activeSeal = as.activeSealId && SHRINE_BY_ID[as.activeSealId] && as.awakened[as.activeSealId]
      ? SHRINE_BY_ID[as.activeSealId]
      : null;

    const out = {
      awakenedCount,
      totalShrines: SHRINES.length,
      activeSeal,
      atkBonus: 0,
      defBonus: 0,
      hpBonus: 0,
      critBonus: 0,
      stMultBonus: 0,
      hpRegen: 0,
      bossDmgPct: 0,
      staggerBonusPct: 0,
    };

    const addBag = (b) => {
      if (!b) return;
      if (b.atkBonus) out.atkBonus += b.atkBonus;
      if (b.defBonus) out.defBonus += b.defBonus;
      if (b.hpBonus) out.hpBonus += b.hpBonus;
      if (b.critBonus) out.critBonus += b.critBonus;
      if (b.stMultBonus) out.stMultBonus += b.stMultBonus;
      if (b.hpRegen) out.hpRegen += b.hpRegen;
      if (b.bossDmgPct) out.bossDmgPct += b.bossDmgPct;
      if (b.staggerBonusPct) out.staggerBonusPct += b.staggerBonusPct;
    };

    for (const id of awakenedIds) {
      addBag(SHRINE_BY_ID[id].passiveBonuses);
    }
    if (activeSeal) addBag(activeSeal.sealBonuses);
    if (awakenedCount > 0) {
      for (const ms of SHRINE_MILESTONES) {
        if (ms.check(awakenedCount)) addBag(ms.bonuses);
      }
    }

    out.critBonus = Number(out.critBonus.toFixed(3));
    out.stMultBonus = Number(out.stMultBonus.toFixed(3));
    out.hpRegen = Number(out.hpRegen.toFixed(2));
    return out;
  }

  function summarizeAncientShrines(state) {
    const as = ensureAncientShrinesState(state);
    const bonuses = getAncientShrinesBonuses(state);
    const scan = _scanWorldManaStats(state);
    const shrines = SHRINES.map((sh) => {
      const cond = evaluateShrineCondition(state, sh.id, scan);
      const aw = as.awakened[sh.id] || null;
      return {
        ...sh,
        condition: cond,
        readyToAwaken: Boolean(cond.met && !aw),
        awakened: Boolean(aw),
        oathTitle: aw ? aw.oathTitle : null,
        isActiveSeal: as.activeSealId === sh.id,
      };
    });
    const readyCount = shrines.filter((s) => s.readyToAwaken).length;
    return {
      bonuses,
      shrines,
      readyCount,
      badgeCount: readyCount,
      activeSealId: as.activeSealId,
      milestones: SHRINE_MILESTONES.map((ms) => ({
        ...ms,
        unlocked: ms.check(bonuses.awakenedCount),
      })),
    };
  }

  function buildShrineRadarSvg(state, selectedShrineId) {
    const sum = summarizeAncientShrines(state);
    const selId = selectedShrineId && SHRINE_BY_ID[selectedShrineId] ? selectedShrineId : SHRINES[0].id;
    const cell = 34;
    const ox = 78;
    const oy = 12;

    const tiles = [];
    for (let r = 0; r < 6; r++) {
      for (let c = 0; c < 6; c++) {
        const hasLand = Boolean(state && state.grid && state.grid[r] && state.grid[r][c] && state.grid[r][c].artifactId);
        tiles.push(
          `<rect x="${ox + c * cell}" y="${oy + r * cell}" width="${cell - 3}" height="${cell - 3}" rx="5" fill="${hasLand ? 'rgba(217,181,115,0.42)' : 'rgba(180,160,125,0.18)'}" stroke="rgba(165,136,88,0.45)" stroke-width="1" />`
        );
      }
    }

    const pins = sum.shrines.map((sh) => {
      const px = ox + sh.coord.col * cell + (cell - 3) / 2;
      const py = oy + sh.coord.row * cell + (cell - 3) / 2;
      const isSel = sh.id === selId;
      const fill = sh.awakened ? '#fff9e6' : sh.readyToAwaken ? '#fff3bf' : '#ebe3d0';
      const stroke = isSel ? '#c8553d' : sh.isActiveSeal ? '#f59f00' : sh.awakened ? '#2b8a3e' : sh.readyToAwaken ? sh.color : '#a89779';
      return `
        <g data-shrine-pin="${sh.id}" style="cursor:pointer;">
          <circle cx="${px}" cy="${py}" r="${isSel ? 14 : 12}" fill="${fill}" stroke="${stroke}" stroke-width="${isSel || sh.readyToAwaken ? 2.6 : 1.5}" />
          <text x="${px}" y="${py + 4.5}" font-size="12" text-anchor="middle">${sh.icon}</text>
          ${sh.readyToAwaken ? `<circle cx="${px + 10}" cy="${py - 9}" r="4.5" fill="#e64980" />` : ''}
          ${sh.awakened ? `<text x="${px + 10}" y="${py - 7}" font-size="8" font-weight="bold" fill="#2b8a3e" text-anchor="middle">✓</text>` : ''}
        </g>
      `;
    }).join('');

    return `
      <svg viewBox="0 0 360 226" width="100%" style="max-width:360px;display:block;margin:0 auto;background:radial-gradient(circle at 50% 50%,rgba(255,248,225,0.96),rgba(232,218,185,0.95));border:2px solid #c9a66b;border-radius:12px;">
        ${tiles.join('')}
        ${pins}
      </svg>
    `;
  }

  const api = {
    SHRINES,
    SHRINE_BY_ID,
    SHRINE_MILESTONES,
    createDefaultAncientShrinesState,
    ensureAncientShrinesState,
    evaluateShrineCondition,
    awakenShrine,
    equipShrineSeal,
    getAncientShrinesBonuses,
    summarizeAncientShrines,
    buildShrineRadarSvg,
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.LOM = root.LOM || {};
    root.LOM.AncientShrines = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
