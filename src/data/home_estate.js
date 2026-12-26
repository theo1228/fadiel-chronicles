(function (root) {
  'use strict';

  /**
   * Home Estate & Enchanted Furniture Diorama for Fa'Diel Chronicles.
   * Zero-build UMD/IIFE module — Save Schema v7 compatible (additive backfill).
   *
   * - 6 Interactive Treehouse Interior Slots rendered on a Watercolor SVG Floorplan.
   * - 12 Craftable Enchanted Furnishings across 4 Thematic Styles (3 pieces each).
   * - 2-Piece & 3-Piece Room Style Set Synergies + 4/8/12 Master Decorator Milestones.
   * - Live Trophy Wall synced to Guild Raid Trophies (0-8), Pet Colosseum Ribbons (0-4)
   *   & Grand Almanac Crowns.
   * - Daily Home Estate Hospitality Harvest scaled by Comfort Score.
   */

  const ROOM_SLOTS = [
    { id: 'hearth', name: 'Hearth Alcove', icon: '🔥', x: 96, y: 78 },
    { id: 'study_alcove', name: 'Study Alcove', icon: '📖', x: 260, y: 72 },
    { id: 'trophy_wall', name: 'Grand Trophy Wall', icon: '🏆', x: 430, y: 72 },
    { id: 'window_nook', name: 'Sunlit Window Nook', icon: '🪟', x: 105, y: 185 },
    { id: 'centerpiece', name: 'Parlor Centerpiece', icon: '✨', x: 265, y: 175 },
    { id: 'garden_balcony', name: 'Treehouse Balcony', icon: '🌿', x: 435, y: 185 },
  ];

  const SLOT_BY_ID = Object.fromEntries(ROOM_SLOTS.map((s) => [s.id, s]));

  const ROOM_STYLES = {
    cozy_hearth: {
      id: 'cozy_hearth',
      name: 'Cozy Hearth',
      icon: '🔥',
      color: '#ff922b',
      set2Desc: '+15 Max HP & +10% Orchard Heal',
      set3Desc: '+30 Max HP, +20% Orchard Heal & +2 DEF',
      set2: { hpBonus: 15, orchardHealPct: 10 },
      set3: { hpBonus: 30, orchardHealPct: 20, defBonus: 2 },
    },
    arcane_study: {
      id: 'arcane_study',
      name: 'Arcane Study',
      icon: '📖',
      color: '#74c0fc',
      set2Desc: '+12% ST Charge & +3% Crit',
      set3Desc: '+22% ST Charge, +6% Crit & +5 Inst Power',
      set2: { stMultBonus: 0.12, critBonus: 0.03 },
      set3: { stMultBonus: 0.22, critBonus: 0.06, instBonus: 5 },
    },
    mana_conservatory: {
      id: 'mana_conservatory',
      name: 'Mana Conservatory',
      icon: '🌿',
      color: '#63e6be',
      set2Desc: '+0.5 HP/s Regen & +10% Loot',
      set3Desc: '+1.0 HP/s Regen, +20% Loot & +15 Max HP',
      set2: { hpRegen: 0.5, lootBonusPct: 10 },
      set3: { hpRegen: 1.0, lootBonusPct: 20, hpBonus: 15 },
    },
    grand_trophy_hall: {
      id: 'grand_trophy_hall',
      name: 'Grand Trophy Hall',
      icon: '🏆',
      color: '#ffd43b',
      set2Desc: '+3 ATK & +8% Boss DMG',
      set3Desc: '+6 ATK, +16% Boss DMG & +15% Companion DMG',
      set2: { atkBonus: 3, bossDmgPct: 8 },
      set3: { atkBonus: 6, bossDmgPct: 16, companionDmgPct: 15 },
    },
  };

  const FURNITURE_CATALOG = [
    // COZY HEARTH (3)
    {
      id: 'plush_rabite_rug',
      name: 'Plush Rabite Rug',
      icon: '🧶',
      styleId: 'cozy_hearth',
      preferredSlot: 'centerpiece',
      starter: true,
      costGold: 0,
      costEssence: null,
      comfort: 10,
      desc: '+8 Max HP & +5% Orchard Heal',
      bonuses: { hpBonus: 8, orchardHealPct: 5 },
    },
    {
      id: 'amber_mana_brazier',
      name: 'Amber Mana Brazier',
      icon: '🔥',
      styleId: 'cozy_hearth',
      preferredSlot: 'hearth',
      costGold: 45,
      costEssence: 'fire',
      comfort: 15,
      desc: '+10 Max HP & +1 Hero ATK',
      bonuses: { hpBonus: 10, atkBonus: 1 },
    },
    {
      id: 'kettleton_tea_service',
      name: 'Sir Kettleton\'s Tea Service',
      icon: '🫖',
      styleId: 'cozy_hearth',
      preferredSlot: 'window_nook',
      costGold: 60,
      costEssence: 'water',
      comfort: 18,
      desc: '+12 Max HP & +10% Orchard Heal',
      bonuses: { hpBonus: 12, orchardHealPct: 10 },
    },
    // ARCANE STUDY (3)
    {
      id: 'starlight_bookshelf',
      name: 'Starlight Grimoire Shelf',
      icon: '📚',
      styleId: 'arcane_study',
      preferredSlot: 'study_alcove',
      costGold: 55,
      costEssence: 'light',
      comfort: 16,
      desc: '+8% ST Charge & +2% Crit',
      bonuses: { stMultBonus: 0.08, critBonus: 0.02 },
    },
    {
      id: 'clockwork_orrery',
      name: 'Clockwork Mana Orrery',
      icon: '🪐',
      styleId: 'arcane_study',
      preferredSlot: 'centerpiece',
      costGold: 75,
      costEssence: 'wind',
      comfort: 20,
      desc: '+10% ST Charge & +3% Move Speed',
      bonuses: { stMultBonus: 0.10, speedBonus: 0.03 },
    },
    {
      id: 'jumi_prism_chandelier',
      name: 'Jumi Prism Chandelier',
      icon: '💎',
      styleId: 'arcane_study',
      preferredSlot: 'trophy_wall',
      costGold: 90,
      costEssence: 'dark',
      comfort: 22,
      desc: '+4% Crit & +3 Instrument Power',
      bonuses: { critBonus: 0.04, instBonus: 3 },
    },
    // MANA CONSERVATORY (3)
    {
      id: 'cactus_terrarium',
      name: 'Lil\' Sprout Cactus Terrarium',
      icon: '🌵',
      styleId: 'mana_conservatory',
      preferredSlot: 'window_nook',
      costGold: 50,
      costEssence: 'earth',
      comfort: 15,
      desc: '+0.3 HP/s Regen & +6% Loot',
      bonuses: { hpRegen: 0.3, lootBonusPct: 6 },
    },
    {
      id: 'whispering_bonsai_arch',
      name: 'Whispering Bonsai Arch',
      icon: '🌳',
      styleId: 'mana_conservatory',
      preferredSlot: 'garden_balcony',
      costGold: 70,
      costEssence: 'earth',
      comfort: 19,
      desc: '+0.4 HP/s Regen & +10% Loot',
      bonuses: { hpRegen: 0.4, lootBonusPct: 10 },
    },
    {
      id: 'undine_crystal_fountain',
      name: 'Undine Crystal Fountain',
      icon: '⛲',
      styleId: 'mana_conservatory',
      preferredSlot: 'hearth',
      costGold: 85,
      costEssence: 'water',
      comfort: 21,
      desc: '+15 Max HP & +0.4 HP/s Regen',
      bonuses: { hpBonus: 15, hpRegen: 0.4 },
    },
    // GRAND TROPHY HALL (3)
    {
      id: 'heroic_weapon_rack',
      name: 'Heroic Weapon Display Rack',
      icon: '⚔',
      styleId: 'grand_trophy_hall',
      preferredSlot: 'study_alcove',
      costGold: 65,
      costEssence: 'fire',
      comfort: 18,
      desc: '+2 Hero ATK & +2 DEF',
      bonuses: { atkBonus: 2, defBonus: 2 },
    },
    {
      id: 'sovereign_banner_tapestry',
      name: 'Sovereign Guild Tapestry',
      icon: '🚩',
      styleId: 'grand_trophy_hall',
      preferredSlot: 'trophy_wall',
      costGold: 80,
      costEssence: 'light',
      comfort: 22,
      desc: '+3 Hero ATK & +6% Boss DMG',
      bonuses: { atkBonus: 3, bossDmgPct: 6 },
    },
    {
      id: 'golden_golem_pedestal',
      name: 'Golden Golem Pedestal',
      icon: '🗿',
      styleId: 'grand_trophy_hall',
      preferredSlot: 'garden_balcony',
      costGold: 95,
      costEssence: 'wind',
      comfort: 24,
      desc: '+2 Hero ATK & +12% Companion DMG',
      bonuses: { atkBonus: 2, companionDmgPct: 12 },
    },
  ];

  const FURNITURE_BY_ID = Object.fromEntries(FURNITURE_CATALOG.map((f) => [f.id, f]));

  const DECORATOR_MILESTONES = [
    { threshold: 4, id: 'dec_4', title: 'Cozy Homesteader', icon: '🏡', bonusAtk: 1, bonusHp: 12, bonusLootPct: 5, desc: 'Craft 4 Furnishings: +1 ATK, +12 Max HP & +5% Loot.' },
    { threshold: 8, id: 'dec_8', title: 'Royal Interior Artisan', icon: '🛋', bonusAtk: 2, bonusHp: 25, bonusLootPct: 10, desc: 'Craft 8 Furnishings: +2 ATK, +25 Max HP & +10% Loot.' },
    { threshold: 12, id: 'dec_12', title: 'Grand Treehouse Architect', icon: '🏰', bonusAtk: 4, bonusHp: 45, bonusLootPct: 18, desc: 'Craft all 12 Furnishings: +4 ATK, +45 Max HP & +18% Loot.' },
  ];

  const ROTATING_ESSENCES = ['earth', 'fire', 'water', 'wind', 'light', 'dark'];

  function createDefaultEstateState() {
    return {
      craftedIds: ['plush_rabite_rug'],
      slots: {
        hearth: null,
        study_alcove: null,
        trophy_wall: null,
        window_nook: null,
        centerpiece: null,
        garden_balcony: null,
      },
      lastHospitalityDay: -1,
      totalHospitalities: 0,
    };
  }

  function ensureEstateState(state) {
    if (!state || typeof state !== 'object') return createDefaultEstateState();
    const def = createDefaultEstateState();
    if (!state.homeEstate || typeof state.homeEstate !== 'object') {
      state.homeEstate = def;
      return state.homeEstate;
    }
    const he = state.homeEstate;
    if (!Array.isArray(he.craftedIds)) he.craftedIds = ['plush_rabite_rug'];
    if (!he.craftedIds.includes('plush_rabite_rug')) he.craftedIds.unshift('plush_rabite_rug');
    he.craftedIds = Array.from(new Set(he.craftedIds.filter((id) => Boolean(FURNITURE_BY_ID[id]))));
    if (!he.slots || typeof he.slots !== 'object') he.slots = Object.assign({}, def.slots);
    for (const sl of ROOM_SLOTS) {
      const fid = he.slots[sl.id];
      if (fid !== null && (!FURNITURE_BY_ID[fid] || !he.craftedIds.includes(fid))) {
        he.slots[sl.id] = null;
      }
    }
    if (typeof he.lastHospitalityDay !== 'number' || !Number.isFinite(he.lastHospitalityDay)) he.lastHospitalityDay = -1;
    if (typeof he.totalHospitalities !== 'number' || !Number.isFinite(he.totalHospitalities)) he.totalHospitalities = 0;
    return he;
  }

  function craftFurnishing(state, furnitureId) {
    const he = ensureEstateState(state);
    const item = FURNITURE_BY_ID[furnitureId];
    if (!item) return { ok: false, reason: 'Unknown furnishing.' };
    if (he.craftedIds.includes(furnitureId)) return { ok: false, reason: 'Already crafted!' };
    const gold = state.gold || 0;
    if (gold < item.costGold) {
      return { ok: false, reason: `Need ${item.costGold}g (have ${gold}g).` };
    }
    if (item.costEssence) {
      const essHave = (state.essences && state.essences[item.costEssence]) || 0;
      if (essHave < 1) {
        return { ok: false, reason: `Need 1 ${item.costEssence.toUpperCase()} Essence.` };
      }
      state.essences[item.costEssence] = essHave - 1;
    }
    state.gold = gold - item.costGold;
    he.craftedIds.push(furnitureId);

    // Auto-place into its preferred slot if empty
    let autoPlacedSlot = null;
    if (item.preferredSlot && he.slots[item.preferredSlot] === null) {
      he.slots[item.preferredSlot] = furnitureId;
      autoPlacedSlot = item.preferredSlot;
    }
    if (Array.isArray(state.diary)) {
      state.diary.push(`🏡 Home Estate: Crafted ${item.icon} ${item.name} (${ROOM_STYLES[item.styleId].name} Style)!`);
    }
    return { ok: true, item, autoPlacedSlot };
  }

  function placeFurnishing(state, slotId, furnitureId) {
    const he = ensureEstateState(state);
    if (!SLOT_BY_ID[slotId]) return { ok: false, reason: 'Invalid Treehouse room slot.' };
    if (furnitureId === null || furnitureId === '') {
      he.slots[slotId] = null;
      return { ok: true, slotId, furnitureId: null };
    }
    if (!FURNITURE_BY_ID[furnitureId] || !he.craftedIds.includes(furnitureId)) {
      return { ok: false, reason: 'Craft this furnishing before placing it.' };
    }
    // Remove from any other slot first (each furnishing is unique)
    for (const sl of ROOM_SLOTS) {
      if (he.slots[sl.id] === furnitureId) he.slots[sl.id] = null;
    }
    he.slots[slotId] = furnitureId;
    return { ok: true, slotId, furnitureId };
  }

  function getTrophyWallSync(state) {
    const guildTrophies = (state && state.guildHall && Array.isArray(state.guildHall.trophyIds)) ? state.guildHall.trophyIds.length : 0;
    const petRibbons = (state && state.petColosseum && Array.isArray(state.petColosseum.cupRibbons)) ? state.petColosseum.cupRibbons.length : 0;
    const hasEternalCrown = Boolean(state && state.grandAlmanac && Array.isArray(state.grandAlmanac.claimedTiers) && state.grandAlmanac.claimedTiers.includes('crown_100'));
    const totalTrophies = guildTrophies + petRibbons + (hasEternalCrown ? 1 : 0);
    return {
      guildTrophies,
      petRibbons,
      hasEternalCrown,
      totalTrophies,
      prestigeLootPct: totalTrophies,
      prestigeComfort: totalTrophies * 2,
      prestigeAtk: totalTrophies >= 6 ? 2 : 0,
    };
  }

  function getEstateBonuses(state) {
    const he = ensureEstateState(state);
    const trophyWall = getTrophyWallSync(state);
    const styleCounts = {};
    let comfort = trophyWall.prestigeComfort;
    let atkBonus = trophyWall.prestigeAtk;
    let defBonus = 0;
    let hpBonus = 0;
    let critBonus = 0;
    let stMultBonus = 0;
    let speedBonus = 0;
    let instBonus = 0;
    let hpRegen = 0;
    let lootBonusPct = trophyWall.prestigeLootPct;
    let orchardHealPct = 0;
    let bossDmgPct = 0;
    let companionDmgPct = 0;

    // 1. Placed Furnishings
    let placedCount = 0;
    for (const sl of ROOM_SLOTS) {
      const fid = he.slots[sl.id];
      const item = fid ? FURNITURE_BY_ID[fid] : null;
      if (!item) continue;
      placedCount += 1;
      comfort += item.comfort || 0;
      styleCounts[item.styleId] = (styleCounts[item.styleId] || 0) + 1;
      const b = item.bonuses || {};
      atkBonus += b.atkBonus || 0;
      defBonus += b.defBonus || 0;
      hpBonus += b.hpBonus || 0;
      critBonus += b.critBonus || 0;
      stMultBonus += b.stMultBonus || 0;
      speedBonus += b.speedBonus || 0;
      instBonus += b.instBonus || 0;
      hpRegen += b.hpRegen || 0;
      lootBonusPct += b.lootBonusPct || 0;
      orchardHealPct += b.orchardHealPct || 0;
      bossDmgPct += b.bossDmgPct || 0;
      companionDmgPct += b.companionDmgPct || 0;
    }

    // 2. Room Style Set Synergies (2pc / 3pc)
    const activeSets = [];
    for (const st of Object.values(ROOM_STYLES)) {
      const cnt = styleCounts[st.id] || 0;
      if (cnt >= 2) {
        const tier = cnt >= 3 ? 3 : 2;
        const sb = tier === 3 ? st.set3 : st.set2;
        activeSets.push({ id: st.id, name: st.name, icon: st.icon, color: st.color, count: cnt, tier });
        atkBonus += sb.atkBonus || 0;
        defBonus += sb.defBonus || 0;
        hpBonus += sb.hpBonus || 0;
        critBonus += sb.critBonus || 0;
        stMultBonus += sb.stMultBonus || 0;
        instBonus += sb.instBonus || 0;
        hpRegen += sb.hpRegen || 0;
        lootBonusPct += sb.lootBonusPct || 0;
        orchardHealPct += sb.orchardHealPct || 0;
        bossDmgPct += sb.bossDmgPct || 0;
        companionDmgPct += sb.companionDmgPct || 0;
      }
    }
    activeSets.sort((a, b) => b.tier - a.tier || b.count - a.count);

    // 3. Permanent Master Decorator Milestones (4 / 8 / 12 crafted)
    const craftedCount = he.craftedIds.length;
    let msAtk = 0;
    let msHp = 0;
    let msLoot = 0;
    let decoratorTitle = 'Treehouse Tenant';
    for (const ms of DECORATOR_MILESTONES) {
      if (craftedCount >= ms.threshold) {
        msAtk = ms.bonusAtk;
        msHp = ms.bonusHp;
        msLoot = ms.bonusLootPct;
        decoratorTitle = ms.title;
      }
    }
    atkBonus += msAtk;
    hpBonus += msHp;
    lootBonusPct += msLoot;

    const primarySet = activeSets[0] || null;
    return {
      comfort,
      craftedCount,
      totalFurnishings: FURNITURE_CATALOG.length,
      placedCount,
      totalSlots: ROOM_SLOTS.length,
      decoratorTitle,
      trophyWall,
      activeSets,
      primarySet,
      atkBonus,
      defBonus,
      hpBonus,
      critBonus: Number(critBonus.toFixed(3)),
      stMultBonus: Number(stMultBonus.toFixed(3)),
      speedBonus: Number(speedBonus.toFixed(3)),
      instBonus,
      hpRegen: Number(hpRegen.toFixed(2)),
      lootBonusPct,
      orchardHealPct,
      bossDmgPct,
      companionDmgPct,
    };
  }

  function claimDailyHospitality(state) {
    const he = ensureEstateState(state);
    const today = typeof state.daysPassed === 'number' ? state.daysPassed : 0;
    if (he.lastHospitalityDay === today) {
      return { ok: false, reason: 'Already collected today\'s Estate Hospitality Gift! Advance a Mana Day to refresh.' };
    }
    const bonuses = getEstateBonuses(state);
    const goldGain = 25 + Math.floor(bonuses.comfort / 2);
    const essId = ROTATING_ESSENCES[Math.abs(today) % ROTATING_ESSENCES.length];
    state.gold = (state.gold || 0) + goldGain;
    state.essences = state.essences || {};
    state.essences[essId] = (state.essences[essId] || 0) + 1;

    let bonusSpice = 0;
    if (bonuses.comfort >= 50 && state.hearthKitchen) {
      state.hearthKitchen.pantrySpices = (state.hearthKitchen.pantrySpices || 0) + 1;
      bonusSpice = 1;
    }
    let bonusSeed = false;
    if (bonuses.comfort >= 90 && state.orchard && state.orchard.seeds) {
      state.orchard.seeds.round_seed = (state.orchard.seeds.round_seed || 0) + 1;
      bonusSeed = true;
    }

    he.lastHospitalityDay = today;
    he.totalHospitalities += 1;
    if (Array.isArray(state.diary)) {
      state.diary.push(`🏡 Estate Hospitality (Comfort ${bonuses.comfort}): Collected +${goldGain}g & +1 ${essId.toUpperCase()} Essence${bonusSpice ? ' + 1 Pantry Spice' : ''}${bonusSeed ? ' + 1 Round Seed' : ''}!`);
    }
    return { ok: true, goldGain, essenceId: essId, bonusSpice, bonusSeed, comfort: bonuses.comfort };
  }

  function buildEstateFloorplanSvg(summary) {
    const s = summary || { slots: [], bonuses: { trophyWall: { totalTrophies: 0 }, comfort: 0 } };
    const slotNodes = (s.slots || [])
      .map((sl) => {
        const it = sl.item;
        const fill = it ? '#fff6d8' : '#efe3c8';
        const stroke = it ? ROOM_STYLES[it.styleId].color : '#b89f76';
        return `<g class="estate-svg-slot" data-slot-id="${sl.id}" style="cursor:pointer;">
          <rect x="${sl.x - 68}" y="${sl.y - 34}" width="136" height="68" rx="11" fill="${fill}" stroke="${stroke}" stroke-width="${it ? 2.4 : 1.5}" stroke-dasharray="${it ? '' : '4 3'}" />
          <text x="${sl.x}" y="${sl.y - 14}" text-anchor="middle" font-size="10" font-weight="bold" fill="#6b4f31">${sl.icon} ${sl.name}</text>
          <text x="${sl.x}" y="${sl.y + 8}" text-anchor="middle" font-size="18">${it ? it.icon : '＋'}</text>
          <text x="${sl.x}" y="${sl.y + 24}" text-anchor="middle" font-size="9.5" font-weight="bold" fill="${it ? '#3d2814' : '#8a7254'}">${it ? it.name.slice(0, 19) : 'Empty Slot'}</text>
        </g>`;
      })
      .join('');

    const tw = (s.bonuses && s.bonuses.trophyWall) || { guildTrophies: 0, petRibbons: 0, totalTrophies: 0 };
    return `<svg viewBox="0 0 530 250" width="100%" style="display:block;border-radius:10px;border:1.5px solid #c9a66b;background:linear-gradient(180deg,#f9eed2 0%,#f0dcb3 100%);">
      <rect x="12" y="12" width="506" height="226" rx="14" fill="rgba(255,251,240,0.55)" stroke="#b89157" stroke-width="2" />
      <text x="265" y="29" text-anchor="middle" font-size="11" font-weight="bold" fill="#5c3d1e">🏡 TREEHOUSE INTERIOR FLOORPLAN · COMFORT ${s.bonuses ? s.bonuses.comfort : 0} · 🏆 TROPHY WALL (${tw.totalTrophies})</text>
      ${slotNodes}
    </svg>`;
  }

  function summarizeHomeEstate(state) {
    const he = ensureEstateState(state);
    const bonuses = getEstateBonuses(state);
    const today = typeof state.daysPassed === 'number' ? state.daysPassed : 0;
    const slots = ROOM_SLOTS.map((sl) => {
      const fid = he.slots[sl.id];
      return Object.assign({}, sl, {
        furnitureId: fid,
        item: fid ? FURNITURE_BY_ID[fid] : null,
      });
    });
    const catalog = FURNITURE_CATALOG.map((f) => {
      const crafted = he.craftedIds.includes(f.id);
      const placedSlot = ROOM_SLOTS.find((sl) => he.slots[sl.id] === f.id);
      return Object.assign({}, f, {
        style: ROOM_STYLES[f.styleId],
        crafted,
        placedSlotId: placedSlot ? placedSlot.id : null,
        placedSlotName: placedSlot ? placedSlot.name : null,
      });
    });
    const out = {
      bonuses,
      canClaimHospitality: he.lastHospitalityDay !== today,
      totalHospitalities: he.totalHospitalities,
      gold: (state && state.gold) || 0,
      essences: Object.assign({}, (state && state.essences) || {}),
      slots,
      catalog,
      styles: Object.values(ROOM_STYLES),
      milestones: DECORATOR_MILESTONES.map((m) => Object.assign({}, m, { unlocked: bonuses.craftedCount >= m.threshold })),
    };
    out.floorplanSvg = buildEstateFloorplanSvg(out);
    return out;
  }

  const api = {
    ROOM_SLOTS,
    SLOT_BY_ID,
    ROOM_STYLES,
    FURNITURE_CATALOG,
    FURNITURE_BY_ID,
    DECORATOR_MILESTONES,
    createDefaultEstateState,
    ensureEstateState,
    craftFurnishing,
    placeFurnishing,
    getTrophyWallSync,
    getEstateBonuses,
    claimDailyHospitality,
    buildEstateFloorplanSvg,
    summarizeHomeEstate,
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.LOM = root.LOM || {};
    root.LOM.HomeEstate = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
