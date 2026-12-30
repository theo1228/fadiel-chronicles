(function (root) {
  'use strict';

  /**
   * Master Build Loadout Profiles & Build Workbench
   * - 4 Named Master Build Profiles (slot_1..slot_4) capturing & restoring 12 RPG systems in 1 click:
   *     1. Weapon Class + Awakening Paths
   *     2. Celestial Star-Forge Equipped Arms
   *     3. Playable Mana Instrument
   *     4. Equipped Relic
   *     5. Jumi Gem-Core Sockets
   *     6. Spirit Sanctuary Active Patron Spirit
   *     7. Alchemy Combat Belt Elixir
   *     8. Arcana Tarot 2-Slot Deck
   *     9. Monster Corral Pet Species & Tactical Stance
   *    10. Clockwork Golem Logic Mode
   *    11. Living Village Blessing & Concert Hall Encore
   *    12. Hall of Fame Mastery Title & Fishing Pier Aquarium Trophy
   * - Live Stat Diff Preview (non-mutating clone simulation)
   * - 3 Smart Auto-Build Archetypes (Boss-Slayer Vanguard, Arcane ST Virtuoso, Aegis & Treasure Seeker)
   * - Active Build Combat HUD Pill (`📋 BUILD`)
   */

  const SLOT_IDS = ['slot_1', 'slot_2', 'slot_3', 'slot_4'];

  const DEFAULT_SLOT_META = {
    slot_1: { name: 'Vanguard Loadout', icon: '⚔', color: '#ff8787' },
    slot_2: { name: 'Arcane Loadout', icon: '✨', color: '#74c0fc' },
    slot_3: { name: 'Aegis Loadout', icon: '🛡', color: '#69db7c' },
    slot_4: { name: 'Mythic Loadout', icon: '👑', color: '#ffd43b' },
  };

  const PROFILE_ICONS = ['⚔', '✨', '🛡', '🍀', '🔥', '👑'];

  const AUTO_ARCHETYPES = [
    {
      id: 'boss_slayer',
      name: 'Boss-Slayer Vanguard',
      icon: '⚔',
      color: '#ff8787',
      preferredStance: 'assault',
      preferredGolemLogic: 'striker',
      preferredPatron: 'sala',
      preferredWeapons: ['hammer', 'sword', 'gloves', 'spear', 'bow', 'staff'],
      weights: { atkBonus: 6, bossDmgPct: 3.5, critBonus: 180, stMultBonus: 40, defBonus: 1, hpBonus: 0.25, lootBonusPct: 0.2, instBonus: 0.5 },
      desc: 'Maximizes Hero ATK, Boss DMG%, Crit Chance & Assault companion aggression across all owned gear.',
    },
    {
      id: 'arcane_virtuoso',
      name: 'Arcane ST Virtuoso',
      icon: '✨',
      color: '#74c0fc',
      preferredStance: 'assault',
      preferredGolemLogic: 'striker',
      preferredPatron: 'wisp',
      preferredWeapons: ['staff', 'bow', 'spear', 'sword', 'gloves', 'hammer'],
      weights: { stMultBonus: 220, instBonus: 5.5, critBonus: 120, atkBonus: 3.2, bossDmgPct: 1.8, hpBonus: 0.3, defBonus: 0.8, lootBonusPct: 0.5 },
      desc: 'Maximizes ST Charge speed, Mana Instrument Power & elemental spell synergy across all owned gear.',
    },
    {
      id: 'aegis_treasure',
      name: 'Aegis & Treasure Seeker',
      icon: '🛡',
      color: '#69db7c',
      preferredStance: 'looter',
      preferredGolemLogic: 'guardian',
      preferredPatron: 'aura',
      preferredWeapons: ['sword', 'spear', 'staff', 'bow', 'hammer', 'gloves'],
      weights: { hpBonus: 1.5, defBonus: 8, lootBonusPct: 4.5, hpRegen: 35, atkBonus: 2.0, bossDmgPct: 1.0, critBonus: 40, stMultBonus: 30 },
      desc: 'Maximizes Max HP, DEF, HP Regen, Loot% & Treasure/Guardian companion support across all owned gear.',
    },
  ];

  const ARCHETYPE_BY_ID = Object.fromEntries(AUTO_ARCHETYPES.map((a) => [a.id, a]));

  function createDefaultBuildLoadoutsState() {
    return {
      slots: {
        slot_1: null,
        slot_2: null,
        slot_3: null,
        slot_4: null,
      },
      activeProfileId: null,
      lastArchetypeId: null,
      totalApplies: 0,
    };
  }

  function ensureBuildLoadoutsState(state) {
    if (!state || typeof state !== 'object') return createDefaultBuildLoadoutsState();
    const def = createDefaultBuildLoadoutsState();
    if (!state.buildLoadouts || typeof state.buildLoadouts !== 'object') {
      state.buildLoadouts = def;
      return state.buildLoadouts;
    }
    const bl = state.buildLoadouts;
    if (!bl.slots || typeof bl.slots !== 'object') bl.slots = Object.assign({}, def.slots);
    for (const sid of SLOT_IDS) {
      const entry = bl.slots[sid];
      if (!entry || typeof entry !== 'object' || !entry.snapshot || typeof entry.snapshot !== 'object') {
        bl.slots[sid] = null;
      } else {
        const meta = DEFAULT_SLOT_META[sid];
        entry.id = sid;
        entry.name = String(entry.name || meta.name).slice(0, 28);
        entry.icon = PROFILE_ICONS.includes(entry.icon) ? entry.icon : meta.icon;
        entry.color = entry.color || meta.color;
      }
    }
    if (bl.activeProfileId !== null && (!SLOT_IDS.includes(bl.activeProfileId) || !bl.slots[bl.activeProfileId])) {
      bl.activeProfileId = null;
    }
    if (bl.lastArchetypeId !== null && !ARCHETYPE_BY_ID[bl.lastArchetypeId]) {
      bl.lastArchetypeId = null;
    }
    if (typeof bl.totalApplies !== 'number' || !Number.isFinite(bl.totalApplies) || bl.totalApplies < 0) {
      bl.totalApplies = 0;
    }
    return bl;
  }

  function _resolveDeps(deps) {
    const lom = (deps && deps.LOM) || (root && root.LOM) || {};
    return {
      Schemas: (deps && deps.Schemas) || lom.Schemas || null,
      JumiWorkshop: (deps && deps.JumiWorkshop) || lom.JumiWorkshop || null,
      WeaponAwakening: (deps && deps.WeaponAwakening) || lom.WeaponAwakening || null,
      SpiritSanctuary: (deps && deps.SpiritSanctuary) || lom.SpiritSanctuary || null,
      AlchemySatchel: (deps && deps.AlchemySatchel) || lom.AlchemySatchel || null,
      ArcanaGrimoire: (deps && deps.ArcanaGrimoire) || lom.ArcanaGrimoire || null,
      VillageTheater: (deps && deps.VillageTheater) || lom.VillageTheater || null,
      ConcertHall: (deps && deps.ConcertHall) || lom.ConcertHall || null,
      StarForge: (deps && deps.StarForge) || lom.StarForge || null,
      HallOfFame: (deps && deps.HallOfFame) || lom.HallOfFame || null,
      FishingPier: (deps && deps.FishingPier) || lom.FishingPier || null,
      HeroClasses: (deps && deps.HeroClasses) || lom.HeroClasses || null,
      SpellGrimoire: (deps && deps.SpellGrimoire) || lom.SpellGrimoire || null,
      BossSouls: (deps && deps.BossSouls) || lom.BossSouls || null,
      ArmorSmithy: (deps && deps.ArmorSmithy) || lom.ArmorSmithy || null,
      AncientShrines: (deps && deps.AncientShrines) || lom.AncientShrines || null,
      GeoAcademy: (deps && deps.GeoAcademy) || lom.GeoAcademy || null,
      NiccoloBazaar: (deps && deps.NiccoloBazaar) || lom.NiccoloBazaar || null,
      getEffectiveHeroStats: (deps && deps.getEffectiveHeroStats) || (lom.LandMake && lom.LandMake.getEffectiveHeroStats) || null,
      evaluateResonances: (deps && deps.evaluateResonances) || (lom.LandMake && lom.LandMake.evaluateResonances) || null,
      switchWeaponClass: (deps && deps.switchWeaponClass) || (lom.LandMake && lom.LandMake.switchWeaponClass) || null,
      selectInstrument: (deps && deps.selectInstrument) || (lom.LandMake && lom.LandMake.selectInstrument) || null,
    };
  }

  function _readStatFingerprint(state, d) {
    const eff = d.getEffectiveHeroStats ? d.getEffectiveHeroStats(state) : null;
    const bossDmgPct = eff
      ? (eff.guildBossDmgPct || 0) +
        (eff.estateBossDmgPct || 0) +
        (eff.arcanaBossDmgPct || 0) +
        (eff.skyshipBossDmgPct || 0) +
        (eff.alchemyBossDmgPct || 0) +
        (eff.villageBossDmgPct || 0) +
        (eff.concertBossDmgPct || 0) +
        (eff.starForgeBossDmgPct || 0) +
        (eff.hofBossDmgPct || 0) +
        (eff.fishingBossDmgPct || 0) +
        (eff.classBossDmgPct || 0) +
        (eff.spellBossDmgPct || 0) +
        (eff.bossSoulBossDmgPct || 0) +
        (eff.armorSmithyBossDmgPct || 0) +
        (eff.crucibleBossDmgPct || 0) +
        (eff.bondParlorBossDmgPct || 0) +
        (eff.greenhouseBossDmgPct || 0) +
        (eff.shrineBossDmgPct || 0) +
        (eff.manaCardsBossDmgPct || 0) +
        (eff.ulkanMinesBossDmgPct || 0) +
        (eff.geoAcademyBossDmgPct || 0) +
        (eff.bazaarBossDmgPct || 0)
      : 0;
    return {
      atk: eff ? eff.totalAtk : (state.hero && state.hero.baseAtk) || 14,
      maxHp: (state.hero && state.hero.maxHp) || 110,
      def: eff ? eff.totalDef : 0,
      critPct: eff ? Math.round((eff.critChance || 0.12) * 100) : 12,
      stPct: eff ? Math.round((eff.stMult || 1) * 100) : 100,
      bossDmgPct,
      lootPct: eff ? (eff.dayLootBonus || 0) : 0,
    };
  }

  function captureCurrentBuildSnapshot(state, deps) {
    const d = _resolveDeps(deps);
    const hero = state.hero || {};
    const weapon = hero.weapon || {};
    const corral = state.corral || {};
    const golem = state.golem || {};
    return {
      weaponClassId: weapon.classId || 'sword',
      instrumentId: hero.activeInstrument || 'harp',
      relicId: hero.relicId || null,
      jumiSockets: d.JumiWorkshop && typeof d.JumiWorkshop.snapshotSockets === 'function'
        ? d.JumiWorkshop.snapshotSockets(state)
        : null,
      awakeningPaths: d.WeaponAwakening && typeof d.WeaponAwakening.snapshotActivePaths === 'function'
        ? d.WeaponAwakening.snapshotActivePaths(state)
        : null,
      starForgeEquipped: state.starForge && state.starForge.equippedByClass
        ? Object.assign({}, state.starForge.equippedByClass)
        : {},
      patronSpiritId: (state.spiritSanctuary && state.spiritSanctuary.activePatronId) || 'wisp',
      equippedElixirId: (state.alchemySatchel && state.alchemySatchel.equippedElixirId) || null,
      arcanaDeck: state.arcanaGrimoire && Array.isArray(state.arcanaGrimoire.activeDeck)
        ? state.arcanaGrimoire.activeDeck.slice(0, 2)
        : [null, null],
      petSpecies: corral.activeSpecies || 'rabite',
      companionStance: corral.companionStance || 'assault',
      golemLogic: golem.logic || 'striker',
      villageBlessingId: (state.villageTheater && state.villageTheater.activeBlessingId) || null,
      concertEncoreId: (state.concertHall && state.concertHall.activeEncoreId) || null,
      hofTitleId: (state.hallOfFame && state.hallOfFame.activeTitleId) || null,
      aquariumFishId: (state.fishingPier && state.fishingPier.featuredFishId) || null,
      heroClassId: (state.heroClasses && state.heroClasses.activeClassId) || 'mana_wanderer',
      heroClassChains: state.heroClasses && Array.isArray(state.heroClasses.equippedChains)
        ? state.heroClasses.equippedChains.slice(0, 2)
        : [null, null],
      spellSlots: state.spellGrimoire && Array.isArray(state.spellGrimoire.equippedSlots)
        ? state.spellGrimoire.equippedSlots.slice(0, 2)
        : ['wisp_solar_lance', null],
      bossSoulRing: state.bossSouls
        ? {
            majorId: state.bossSouls.majorId || null,
            minorIds: Array.isArray(state.bossSouls.minorIds) ? state.bossSouls.minorIds.slice(0, 2) : [null, null],
          }
        : { majorId: null, minorIds: [null, null] },
      armorSmithyEquipped: state.armorSmithy && state.armorSmithy.equipped
        ? Object.assign({ helm: null, mail: null, mantle: null }, state.armorSmithy.equipped)
        : { helm: null, mail: null, mantle: null },
      activeShrineSealId: (state.ancientShrines && state.ancientShrines.activeSealId) || null,
      equippedGeoSigilId: (state.geoAcademy && state.geoAcademy.equippedSigilId) || null,
      equippedBazaarSignetId: (state.niccoloBazaar && state.niccoloBazaar.equippedSignetId) || null,
    };
  }

  function saveBuildProfile(state, slotId, meta, deps) {
    if (!SLOT_IDS.includes(slotId)) return { ok: false, reason: 'Invalid Master Build Slot.' };
    const bl = ensureBuildLoadoutsState(state);
    const d = _resolveDeps(deps);
    const defMeta = DEFAULT_SLOT_META[slotId];
    const existing = bl.slots[slotId];
    const m = meta || {};
    const rawName = typeof m.name === 'string' && m.name.trim()
      ? m.name.trim()
      : (existing ? existing.name : defMeta.name);
    const icon = PROFILE_ICONS.includes(m.icon)
      ? m.icon
      : (existing ? existing.icon : defMeta.icon);

    const snapshot = captureCurrentBuildSnapshot(state, d);
    const stats = _readStatFingerprint(state, d);
    bl.slots[slotId] = {
      id: slotId,
      name: rawName.slice(0, 28),
      icon,
      color: defMeta.color,
      savedAt: new Date().toISOString(),
      snapshot,
      cachedStats: stats,
    };
    bl.activeProfileId = slotId;
    return { ok: true, slotId, profile: bl.slots[slotId] };
  }

  function renameBuildProfile(state, slotId, name, icon) {
    if (!SLOT_IDS.includes(slotId)) return { ok: false, reason: 'Invalid Master Build Slot.' };
    const bl = ensureBuildLoadoutsState(state);
    const prof = bl.slots[slotId];
    if (!prof) return { ok: false, reason: 'Save a build into this slot before renaming it.' };
    if (typeof name === 'string' && name.trim()) {
      prof.name = name.trim().slice(0, 28);
    }
    if (icon && PROFILE_ICONS.includes(icon)) {
      prof.icon = icon;
    }
    return { ok: true, slotId, profile: prof };
  }

  function clearBuildProfile(state, slotId) {
    if (!SLOT_IDS.includes(slotId)) return { ok: false, reason: 'Invalid Master Build Slot.' };
    const bl = ensureBuildLoadoutsState(state);
    bl.slots[slotId] = null;
    if (bl.activeProfileId === slotId) bl.activeProfileId = null;
    return { ok: true, slotId };
  }

  function _applySnapshotToState(state, snap, d) {
    let appliedSystems = 0;

    // 1. Weapon Class
    if (snap.weaponClassId && d.Schemas && d.Schemas.WEAPON_CLASSES && d.Schemas.WEAPON_CLASSES[snap.weaponClassId]) {
      if (d.switchWeaponClass) d.switchWeaponClass(state, snap.weaponClassId);
      else if (state.hero && state.hero.weapon) state.hero.weapon.classId = snap.weaponClassId;
      appliedSystems += 1;
    }

    // 2. Awakening Paths
    if (snap.awakeningPaths && d.WeaponAwakening && typeof d.WeaponAwakening.restoreActivePaths === 'function') {
      d.WeaponAwakening.restoreActivePaths(state, snap.awakeningPaths);
      appliedSystems += 1;
    }

    // 3. Celestial Star-Forge Equipped Arms (only restore forged weapons)
    if (snap.starForgeEquipped && state.starForge && state.starForge.forgedStars) {
      const nextEq = {};
      for (const cls of Object.keys(snap.starForgeEquipped)) {
        const wid = snap.starForgeEquipped[cls];
        if (wid && state.starForge.forgedStars[wid] >= 1) {
          nextEq[cls] = wid;
        }
      }
      state.starForge.equippedByClass = nextEq;
      appliedSystems += 1;
    }

    // 4. Playable Mana Instrument
    if (snap.instrumentId && d.Schemas && d.Schemas.INSTRUMENTS && d.Schemas.INSTRUMENTS[snap.instrumentId]) {
      if (d.selectInstrument) d.selectInstrument(state, snap.instrumentId);
      else if (state.hero) state.hero.activeInstrument = snap.instrumentId;
      appliedSystems += 1;
    }

    // 5. Relic (validate unlocked)
    if (state.hero) {
      if (snap.relicId && Array.isArray(state.unlockedRelics) && state.unlockedRelics.includes(snap.relicId)) {
        state.hero.relicId = snap.relicId;
      } else if (!snap.relicId) {
        state.hero.relicId = null;
      }
      appliedSystems += 1;
    }

    // 6. Jumi Gem-Core Sockets
    if (snap.jumiSockets && d.JumiWorkshop && typeof d.JumiWorkshop.restoreSockets === 'function') {
      d.JumiWorkshop.restoreSockets(state, snap.jumiSockets);
      appliedSystems += 1;
    }

    // 7. Spirit Sanctuary Active Patron
    if (snap.patronSpiritId && state.spiritSanctuary && d.SpiritSanctuary && d.SpiritSanctuary.SPIRIT_SANCTUARY_CATALOG && d.SpiritSanctuary.SPIRIT_SANCTUARY_CATALOG[snap.patronSpiritId]) {
      state.spiritSanctuary.activePatronId = snap.patronSpiritId;
      appliedSystems += 1;
    }

    // 8. Alchemy Combat Belt Elixir
    if (state.alchemySatchel) {
      if (!snap.equippedElixirId) {
        state.alchemySatchel.equippedElixirId = null;
      } else if (d.AlchemySatchel && d.AlchemySatchel.ELIXIR_BY_ID && d.AlchemySatchel.ELIXIR_BY_ID[snap.equippedElixirId]) {
        state.alchemySatchel.equippedElixirId = snap.equippedElixirId;
      }
      appliedSystems += 1;
    }

    // 9. Arcana Tarot 2-Slot Deck (only restore unlocked cards)
    if (state.arcanaGrimoire && Array.isArray(snap.arcanaDeck)) {
      const ranks = state.arcanaGrimoire.cardRanks || {};
      const nextDeck = [null, null];
      for (let i = 0; i < 2; i++) {
        const cid = snap.arcanaDeck[i];
        if (cid && ranks[cid] >= 1 && !nextDeck.includes(cid)) {
          nextDeck[i] = cid;
        }
      }
      state.arcanaGrimoire.activeDeck = nextDeck;
      appliedSystems += 1;
    }

    // 10. Pet Species & Tactical Stance
    if (state.corral) {
      if (snap.petSpecies && Array.isArray(state.corral.unlockedSpecies) && state.corral.unlockedSpecies.includes(snap.petSpecies)) {
        state.corral.activeSpecies = snap.petSpecies;
      }
      if (snap.companionStance === 'assault' || snap.companionStance === 'guard' || snap.companionStance === 'looter') {
        state.corral.companionStance = snap.companionStance;
      }
      appliedSystems += 1;
    }

    // 11. Clockwork Golem Logic
    if (state.golem && (snap.golemLogic === 'striker' || snap.golemLogic === 'guardian' || snap.golemLogic === 'support')) {
      state.golem.logic = snap.golemLogic;
      appliedSystems += 1;
    }

    // 12. Village Blessing, Concert Encore, Hall Title & Aquarium Trophy
    if (state.villageTheater) {
      const vb = snap.villageBlessingId;
      state.villageTheater.activeBlessingId = vb && state.villageTheater.hearts && state.villageTheater.hearts[vb] >= 1 ? vb : null;
    }
    if (state.concertHall) {
      const ce = snap.concertEncoreId;
      state.concertHall.activeEncoreId = ce && Array.isArray(state.concertHall.unlockedPieces) && state.concertHall.unlockedPieces.includes(ce) ? ce : null;
    }
    if (state.hallOfFame) {
      const ht = snap.hofTitleId;
      state.hallOfFame.activeTitleId = ht && Array.isArray(state.hallOfFame.unlockedTitles) && state.hallOfFame.unlockedTitles.includes(ht) ? ht : null;
    }
    if (state.fishingPier) {
      const af = snap.aquariumFishId;
      state.fishingPier.featuredFishId = af && state.fishingPier.discovered && state.fishingPier.discovered[af] ? af : null;
    }
    if (state.heroClasses) {
      if (snap.heroClassId && Array.isArray(state.heroClasses.unlocked) && state.heroClasses.unlocked.includes(snap.heroClassId)) {
        state.heroClasses.activeClassId = snap.heroClassId;
      }
      if (Array.isArray(snap.heroClassChains) && d.HeroClasses && typeof d.HeroClasses.equipChainAbility === 'function') {
        d.HeroClasses.equipChainAbility(state, 0, snap.heroClassChains[0] || null);
        d.HeroClasses.equipChainAbility(state, 1, snap.heroClassChains[1] || null);
      }
    }
    if (state.spellGrimoire && Array.isArray(snap.spellSlots) && d.SpellGrimoire && typeof d.SpellGrimoire.bindSpellSlot === 'function') {
      d.SpellGrimoire.bindSpellSlot(state, 0, snap.spellSlots[0] || null);
      d.SpellGrimoire.bindSpellSlot(state, 1, snap.spellSlots[1] || null);
    }
    if (state.bossSouls && snap.bossSoulRing && d.BossSouls && typeof d.BossSouls.equipBossSoul === 'function') {
      d.BossSouls.equipBossSoul(state, 'major', snap.bossSoulRing.majorId || null);
      const mins = Array.isArray(snap.bossSoulRing.minorIds) ? snap.bossSoulRing.minorIds : [null, null];
      d.BossSouls.equipBossSoul(state, 'minor0', mins[0] || null);
      d.BossSouls.equipBossSoul(state, 'minor1', mins[1] || null);
    }
    if (state.armorSmithy && snap.armorSmithyEquipped && d.ArmorSmithy && typeof d.ArmorSmithy.equipArmorPiece === 'function') {
      d.ArmorSmithy.equipArmorPiece(state, 'helm', snap.armorSmithyEquipped.helm || null);
      d.ArmorSmithy.equipArmorPiece(state, 'mail', snap.armorSmithyEquipped.mail || null);
      d.ArmorSmithy.equipArmorPiece(state, 'mantle', snap.armorSmithyEquipped.mantle || null);
    }
    if (state.ancientShrines && snap.activeShrineSealId !== undefined && d.AncientShrines && typeof d.AncientShrines.equipShrineSeal === 'function') {
      d.AncientShrines.equipShrineSeal(state, snap.activeShrineSealId || null);
    }
    if (state.geoAcademy && snap.equippedGeoSigilId !== undefined && d.GeoAcademy && typeof d.GeoAcademy.equipArcaneSigil === 'function') {
      d.GeoAcademy.equipArcaneSigil(state, snap.equippedGeoSigilId || null);
    }
    if (state.niccoloBazaar && snap.equippedBazaarSignetId !== undefined && d.NiccoloBazaar && typeof d.NiccoloBazaar.equipMerchantSignet === 'function') {
      d.NiccoloBazaar.equipMerchantSignet(state, snap.equippedBazaarSignetId || null);
    }
    appliedSystems += 1;

    if (d.evaluateResonances) d.evaluateResonances(state);
    return appliedSystems;
  }

  function applyBuildProfile(state, slotId, deps) {
    if (!SLOT_IDS.includes(slotId)) return { ok: false, reason: 'Invalid Master Build Slot.' };
    const bl = ensureBuildLoadoutsState(state);
    const prof = bl.slots[slotId];
    if (!prof || !prof.snapshot) {
      return { ok: false, reason: `Slot ${slotId.replace('slot_', '#')} is empty — save your current build first!` };
    }
    const d = _resolveDeps(deps);
    const restoredSystems = _applySnapshotToState(state, prof.snapshot, d);
    bl.activeProfileId = slotId;
    bl.totalApplies += 1;
    prof.cachedStats = _readStatFingerprint(state, d);
    return { ok: true, slotId, profile: prof, restoredSystems, stats: prof.cachedStats };
  }

  function previewProfileStatDiff(state, slotId, deps) {
    const bl = ensureBuildLoadoutsState(state);
    const prof = bl.slots[slotId];
    if (!prof || !prof.snapshot) return null;
    const d = _resolveDeps(deps);
    const current = _readStatFingerprint(state, d);
    let projected = prof.cachedStats || current;
    try {
      const clone = JSON.parse(JSON.stringify(state));
      _applySnapshotToState(clone, prof.snapshot, d);
      projected = _readStatFingerprint(clone, d);
    } catch (_) {
      // Fallback to cachedStats
    }
    return {
      current,
      projected,
      delta: {
        atk: projected.atk - current.atk,
        maxHp: projected.maxHp - current.maxHp,
        def: projected.def - current.def,
        critPct: projected.critPct - current.critPct,
        stPct: projected.stPct - current.stPct,
        bossDmgPct: projected.bossDmgPct - current.bossDmgPct,
        lootPct: projected.lootPct - current.lootPct,
      },
    };
  }

  function _scoreObj(obj, weights) {
    if (!obj || typeof obj !== 'object') return 0;
    let total = 0;
    for (const k of Object.keys(weights)) {
      const val = obj[k];
      if (typeof val === 'number' && Number.isFinite(val)) {
        total += val * weights[k];
      }
    }
    return total;
  }

  /**
   * Smart Auto-Build Archetype Optimizer:
   * Scans ONLY the hero's currently owned/unlocked equipment across all 12 systems
   * and equips the highest-scoring combination for the requested archetype.
   */
  function applyAutoArchetype(state, archetypeId, deps) {
    const arch = ARCHETYPE_BY_ID[archetypeId];
    if (!arch) return { ok: false, reason: 'Unknown Auto-Build Archetype.' };
    const bl = ensureBuildLoadoutsState(state);
    const d = _resolveDeps(deps);
    const w = arch.weights;
    const changes = [];

    // 1. Best Weapon Class (prefer forged Star-Forge weapons matching archetype priority)
    let chosenClass = arch.preferredWeapons[0];
    if (state.starForge && state.starForge.forgedStars && d.StarForge && d.StarForge.WEAPON_BY_CLASS) {
      const forgedPreferred = arch.preferredWeapons.find((cls) => {
        const leg = d.StarForge.WEAPON_BY_CLASS[cls];
        return leg && state.starForge.forgedStars[leg.id] >= 1;
      });
      if (forgedPreferred) {
        chosenClass = forgedPreferred;
        const leg = d.StarForge.WEAPON_BY_CLASS[forgedPreferred];
        state.starForge.equippedByClass = state.starForge.equippedByClass || {};
        state.starForge.equippedByClass[forgedPreferred] = leg.id;
        changes.push(`Star-Forge: ${leg.name}`);
      }
    }
    if (d.switchWeaponClass) d.switchWeaponClass(state, chosenClass);
    else if (state.hero && state.hero.weapon) state.hero.weapon.classId = chosenClass;
    changes.push(`Weapon: ${chosenClass}`);

    // 2. Best Unlocked Relic
    if (d.Schemas && d.Schemas.RELICS && Array.isArray(state.unlockedRelics) && state.unlockedRelics.length > 0) {
      let bestRelic = null;
      let bestScore = -Infinity;
      for (const rid of state.unlockedRelics) {
        const r = d.Schemas.RELICS[rid];
        if (!r) continue;
        const sc = _scoreObj({
          atkBonus: r.atkBonus || 0,
          hpBonus: r.hpBonus || 0,
          stMultBonus: (r.stMult || 1) - 1,
          lootBonusPct: r.lootBonus || 0,
          hpRegen: r.hpRegen || 0,
        }, w);
        if (sc > bestScore) { bestScore = sc; bestRelic = r; }
      }
      if (bestRelic) {
        state.hero.relicId = bestRelic.id;
        changes.push(`Relic: ${bestRelic.name}`);
      }
    }

    // 3. Best Spirit Sanctuary Patron
    if (state.spiritSanctuary && d.SpiritSanctuary && d.SpiritSanctuary.SPIRIT_SANCTUARY_CATALOG) {
      let bestPatron = arch.preferredPatron || 'wisp';
      let bestScore = -Infinity;
      for (const sp of Object.values(d.SpiritSanctuary.SPIRIT_SANCTUARY_CATALOG)) {
        const sc = _scoreObj(sp.patronAura || {}, w);
        if (sc > bestScore) { bestScore = sc; bestPatron = sp.id; }
      }
      state.spiritSanctuary.activePatronId = bestPatron;
      changes.push(`Patron: ${bestPatron}`);
    }

    // 4. Top 2 Unlocked Arcana Tarot Cards
    if (state.arcanaGrimoire && state.arcanaGrimoire.cardRanks && d.ArcanaGrimoire && d.ArcanaGrimoire.ARCANA_BY_ID) {
      const unlockedCards = Object.keys(state.arcanaGrimoire.cardRanks)
        .filter((cid) => state.arcanaGrimoire.cardRanks[cid] >= 1 && d.ArcanaGrimoire.ARCANA_BY_ID[cid])
        .map((cid) => {
          const c = d.ArcanaGrimoire.ARCANA_BY_ID[cid];
          const rk = state.arcanaGrimoire.cardRanks[cid] || 1;
          return { cid, score: _scoreObj(c.bonuses || {}, w) * (1 + (rk - 1) * 0.35) + (c.tier === 'major' ? 8 : 0) };
        })
        .sort((a, b) => b.score - a.score);
      if (unlockedCards.length > 0) {
        state.arcanaGrimoire.activeDeck = [
          unlockedCards[0] ? unlockedCards[0].cid : null,
          unlockedCards[1] ? unlockedCards[1].cid : null,
        ];
        changes.push(`Arcana: ${state.arcanaGrimoire.activeDeck.filter(Boolean).length} equipped`);
      }
    }

    // 5. Best Unlocked Village Blessing
    if (state.villageTheater && state.villageTheater.hearts && d.VillageTheater && d.VillageTheater.TOWNFOLK_BY_ID) {
      let bestId = null;
      let bestScore = -Infinity;
      for (const vid of Object.keys(state.villageTheater.hearts)) {
        if ((state.villageTheater.hearts[vid] || 0) < 1) continue;
        const v = d.VillageTheater.TOWNFOLK_BY_ID[vid];
        if (!v) continue;
        const sc = _scoreObj(v.blessing || {}, w);
        if (sc > bestScore) { bestScore = sc; bestId = vid; }
      }
      if (bestId) {
        state.villageTheater.activeBlessingId = bestId;
        changes.push(`Village Blessing: ${bestId}`);
      }
    }

    // 6. Best Unlocked Concert Encore
    if (state.concertHall && Array.isArray(state.concertHall.unlockedPieces) && d.ConcertHall && d.ConcertHall.PIECE_BY_ID) {
      let bestId = null;
      let bestScore = -Infinity;
      for (const pid of state.concertHall.unlockedPieces) {
        const p = d.ConcertHall.PIECE_BY_ID[pid];
        if (!p) continue;
        const sc = _scoreObj(p.encore || {}, w);
        if (sc > bestScore) { bestScore = sc; bestId = pid; }
      }
      if (bestId) {
        state.concertHall.activeEncoreId = bestId;
        changes.push(`Encore: ${bestId}`);
      }
    }

    // 7. Best Unlocked Hall of Fame Mastery Title
    if (state.hallOfFame && Array.isArray(state.hallOfFame.unlockedTitles) && d.HallOfFame && d.HallOfFame.TITLE_BY_ID) {
      let bestId = null;
      let bestScore = -Infinity;
      for (const tid of state.hallOfFame.unlockedTitles) {
        const t = d.HallOfFame.TITLE_BY_ID[tid];
        if (!t) continue;
        const sc = _scoreObj(t.aura || {}, w);
        if (sc > bestScore) { bestScore = sc; bestId = tid; }
      }
      if (bestId) {
        state.hallOfFame.activeTitleId = bestId;
        changes.push(`Title: ${bestId}`);
      }
    }

    // 8. Best Discovered Aquarium Trophy Fish
    if (state.fishingPier && state.fishingPier.discovered && d.FishingPier && d.FishingPier.FISH_BY_ID) {
      let bestId = null;
      let bestScore = -Infinity;
      for (const fid of Object.keys(state.fishingPier.discovered)) {
        const f = d.FishingPier.FISH_BY_ID[fid];
        if (!f) continue;
        const sc = _scoreObj(f.aura || {}, w);
        if (sc > bestScore) { bestScore = sc; bestId = fid; }
      }
      if (bestId) {
        state.fishingPier.featuredFishId = bestId;
        changes.push(`Aquarium: ${bestId}`);
      }
    }

    // 9. Companion Stance & Golem Logic
    if (state.corral) {
      state.corral.companionStance = arch.preferredStance;
      changes.push(`Stance: ${arch.preferredStance}`);
    }
    if (state.golem) {
      state.golem.logic = arch.preferredGolemLogic;
    }

    bl.lastArchetypeId = arch.id;
    bl.activeProfileId = null;
    bl.totalApplies += 1;
    if (d.evaluateResonances) d.evaluateResonances(state);
    return {
      ok: true,
      archetype: arch,
      changes,
      stats: _readStatFingerprint(state, d),
    };
  }

  function getActiveBuildHudSnapshot(state) {
    if (!state || typeof state !== 'object' || !state.buildLoadouts) return null;
    const bl = state.buildLoadouts;
    if (!bl.activeProfileId || !bl.slots || !bl.slots[bl.activeProfileId]) return null;
    const prof = bl.slots[bl.activeProfileId];
    return {
      id: prof.id,
      icon: prof.icon || '📋',
      name: prof.name || 'Build',
      color: prof.color || '#ffd43b',
      label: `📋 ${prof.icon} ${prof.name.toUpperCase()}`,
    };
  }

  function summarizeBuildLoadouts(state, deps) {
    const bl = ensureBuildLoadoutsState(state);
    const d = _resolveDeps(deps);
    const currentSnapshot = captureCurrentBuildSnapshot(state, d);
    const currentStats = _readStatFingerprint(state, d);
    const slots = SLOT_IDS.map((sid) => {
      const prof = bl.slots[sid];
      const defMeta = DEFAULT_SLOT_META[sid];
      const diff = prof ? previewProfileStatDiff(state, sid, d) : null;
      return {
        id: sid,
        filled: Boolean(prof),
        active: bl.activeProfileId === sid,
        name: prof ? prof.name : defMeta.name,
        icon: prof ? prof.icon : defMeta.icon,
        color: prof ? prof.color : defMeta.color,
        savedAt: prof ? prof.savedAt : null,
        snapshot: prof ? prof.snapshot : null,
        diff,
      };
    });
    const filledCount = slots.filter((s) => s.filled).length;
    return {
      slots,
      filledCount,
      totalSlots: SLOT_IDS.length,
      activeProfileId: bl.activeProfileId,
      lastArchetypeId: bl.lastArchetypeId,
      totalApplies: bl.totalApplies,
      currentSnapshot,
      currentStats,
      archetypes: AUTO_ARCHETYPES,
    };
  }

  const BuildLoadouts = {
    SLOT_IDS,
    DEFAULT_SLOT_META,
    PROFILE_ICONS,
    AUTO_ARCHETYPES,
    ARCHETYPE_BY_ID,
    createDefaultBuildLoadoutsState,
    ensureBuildLoadoutsState,
    captureCurrentBuildSnapshot,
    saveBuildProfile,
    renameBuildProfile,
    clearBuildProfile,
    applyBuildProfile,
    previewProfileStatDiff,
    applyAutoArchetype,
    getActiveBuildHudSnapshot,
    summarizeBuildLoadouts,
  };

  root.LOM = root.LOM || {};
  root.LOM.BuildLoadouts = BuildLoadouts;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = BuildLoadouts;
  }
})(typeof window !== 'undefined' ? window : globalThis);
