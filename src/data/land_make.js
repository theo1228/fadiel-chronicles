/**
 * "Land Make" 6x6 World Grid, Elemental Mana Propagation, Quest Evaluator,
 * 3-Slot Mystic Card Tempering, Weapon Switching, 7-Day Mana Calendar & Save/Load.
 */
(function (root) {
  'use strict';

  const Schemas =
    typeof module !== 'undefined' && module.exports
      ? require('./schemas.js')
      : root.LOM.Schemas;

  const WorldScaling =
    typeof module !== 'undefined' && module.exports
      ? require('./world_scaling.js')
      : root.LOM.WorldScaling;

  const TemperingMath =
    typeof module !== 'undefined' && module.exports
      ? require('./tempering_math.js')
      : root.LOM.TemperingMath;

  const GRID_SIZE = 6;
  const SAVE_SCHEMA_VERSION = Schemas.SAVE_SCHEMA_VERSION || 4;

  function emptyMana() {
    return { earth: 0, fire: 0, water: 0, wind: 0, light: 0, dark: 0 };
  }

  function emptySpirits() {
    return { wisp: 0, shade: 0, dryad: 0, aura: 0, sala: 0, gnome: 0, jinn: 0, undine: 0 };
  }

  function getDistanceFromHome(state, col, row) {
    return WorldScaling.getDistanceFromHome(state && state.placedArtifacts, col, row);
  }

  function createInitialGameState() {
    const grid = [];
    for (let r = 0; r < GRID_SIZE; r++) {
      const row = [];
      for (let c = 0; c < GRID_SIZE; c++) {
        row.push({
          col: c,
          row: r,
          artifactId: null,
          cleared: false,
          mana: emptyMana(),
          spirits: emptySpirits(),
          modifiers: {
            dominantElement: 'light',
            dominantSpirit: 'wisp',
            totalMana: 0,
            totalSpiritMana: 0,
            distanceFromHome: 0,
            enemyLevel: 1,
            enemyHpMult: 1.0,
            enemyAtkMult: 1.0,
            aggressionMult: 1.0,
            lootBonusPct: 0,
            rareDropBonusPct: 0,
            dangerTier: 1,
          },
        });
      }
      grid.push(row);
    }

    return {
      schemaVersion: SAVE_SCHEMA_VERSION,
      version: 9,
      gridSize: GRID_SIZE,
      grid,
      manaDayIdx: 0,
      prestigeLoop: 0,
      noFutureMode: false,
      coopEnabled: false,
      finaleCleared: false,
      superbossCleared: false,
      bossRushClears: 0,
      bossRushBestTime: null,
      endlessBestFloor: 0,
      bestComboEver: 0,
      spiritCoins: 1,
      spiritBlessings: { blessing_vigor: 0, blessing_might: 0, blessing_fortune: 0 },
      constellation: {},
      challengeSeals: [],
      weaponMastery: { sword: 0, spear: 0, hammer: 0, bow: 0, gloves: 0, staff: 0 },
      errandStats: { kills: 0, combo: 0, craft: 0, spirits: 0, reactions: 0, spiritCalls: 0 },
      combatFeats: { shadowsteps: 0, airJuggles: 0, propsSmashed: 0 },
      claimedErrands: [],
      cactusTalesTold: [],
      achievements: [],
      activeResonances: [],
      unlockedRelics: [],
      bestiary: {},
      claimedBestiary: [],
      inventoryArtifacts: ['mailbox', 'mossy_stone'],
      placedArtifacts: {},
      activeQuests: [],
      completedQuests: [],
      gold: 50,
      materials: {
        moss_fiber: 1,
        cinder_shard: 0,
        moon_dew: 0,
        dragon_scale: 0,
        clockwork_gear: 0,
        star_quartz: 0,
        astral_gem: 0,
      },
      essences: { earth: 1, fire: 0, water: 0, wind: 1, light: 0, dark: 0 },
      forgeMaterials: { iron: 2, dior_wood: 1, mythril: 0, lorimar_iron: 0, dragonbone: 0 },
      spiritEssences: { wisp: 1, shade: 0, dryad: 1, aura: 0, sala: 1, gnome: 0, jinn: 0, undine: 0 },
      feelSettings: { shakeIntensity: 'normal', reducedFlash: false },
      orchard: { ripeness: 100, produce: 2 },
      lastFestivalDay: -1,
      loadoutPresets: { A: null, B: null },
      corral: {
        eggs: 1,
        activeSpecies: 'rabite',
        unlockedSpecies: ['rabite'],
        petLevel: 1,
        petXp: 0,
        petBond: 1, // 1..5 Affection Hearts boosting Synchro Link!
        customPetName: '',
        evolved: false,
        companionStance: 'assault',
      },
      golem: {
        built: false,
        tier: 1, // 1=Brass, 2=Mythril, 3=Adamant
        logic: 'striker',
        customGolemName: '',
      },
      hero: {
        name: 'Aurelia',
        level: 1,
        xp: 0,
        maxHp: 110,
        hp: 110,
        activeInstrument: 'harp',
        relicId: null,
        outfitId: 'classic',
        abilitySlots: ['lunge', 'backflip', 'guard', 'jump'],
        abilityUses: {
          lunge: 0, backflip: 0, guard: 0, jump: 0,
          roll: 0, grapple: 0, counter: 0, double_jump: 0, spin: 0,
        },
        unlockedSTs: [],
        stSlots: [null, null, null, null],
        activeSTSlot: 0,
        activeSTId: null,
        weapon: {
          classId: 'sword',
          name: 'Storybook Blade',
          materialId: 'iron',
          baseAtk: 14,
          temperBonusAtk: 0,
          temperLevel: 0,
          infusedElement: null,
          spiritInfusions: emptySpirits(),
          mysticCards: [], // Classic 3-slot push-shift Mystic Card queue!
          history: [],
        },
        armor: {
          name: 'Traveler Tunic',
          materialId: 'iron',
          baseDef: 2,
          temperBonusDef: 0,
          hpBonus: 0,
          forgeLevel: 0,
          spiritInfusions: emptySpirits(),
          resistances: emptyMana(),
          history: [],
        },
      },
      diary: [
        'Lil\' Sprout: "An empty map waits like fresh watercolor paper! Place your Mailbox to begin."',
      ],
    };
  }

  function getNeighbors(col, row) {
    const dirs = [[0, -1], [1, 0], [0, 1], [-1, 0]];
    const out = [];
    for (const [dc, dr] of dirs) {
      const nc = col + dc;
      const nr = row + dr;
      if (nc >= 0 && nc < GRID_SIZE && nr >= 0 && nr < GRID_SIZE) {
        out.push({ col: nc, row: nr });
      }
    }
    return out;
  }

  function getManaDay(state) {
    const list = Schemas.MANA_DAYS;
    return list[((state.manaDayIdx || 0) % list.length + list.length) % list.length];
  }

  function advanceManaDay(state) {
    state.manaDayIdx = ((state.manaDayIdx || 0) + 1) % Schemas.MANA_DAYS.length;
    if (state.orchard) {
      state.orchard.ripeness = Math.min(100, (state.orchard.ripeness || 0) + 40);
    }
    return getManaDay(state);
  }

  function harvestOrchard(state) {
    if (!state.orchard || state.orchard.ripeness < 100) {
      return { ok: false, reason: `Orchard is ${Math.floor(state.orchard?.ripeness || 0)}% ripe—rest or battle to ripen!` };
    }
    state.orchard.ripeness = 0;
    state.orchard.produce += 2;
    const fruit = Schemas.PRODUCE_NAMES[(state.manaDayIdx + state.orchard.produce) % Schemas.PRODUCE_NAMES.length];
    state.diary.push(`Harvested 2 fresh ${fruit} from Trent's Orchard!`);
    return { ok: true, fruit, produce: state.orchard.produce };
  }

  function feedPet(state) {
    if (!state.orchard || state.orchard.produce < 1) {
      return { ok: false, reason: 'No Orchard Produce left! Harvest Trent\'s Orchard or visit Pip\'s Bazaar.' };
    }
    state.orchard.produce -= 1;
    const c = state.corral;
    let leveled = false;
    if (c.petLevel < 10) {
      c.petXp += 35;
      while (c.petXp >= c.petLevel * 30 && c.petLevel < 10) {
        c.petXp -= c.petLevel * 30;
        c.petLevel += 1;
        leveled = true;
      }
    }
    state.hero.hp = Math.min(state.hero.maxHp, state.hero.hp + 15);
    c.petBond = Math.min(5, (c.petBond || 1) + 1);
    const sp = Schemas.PET_SPECIES[c.activeSpecies];
    const pName = c.customPetName || sp.name;
    state.diary.push(leveled ? `${pName} grew to Lv.${c.petLevel} (Bond ♥${c.petBond}/5)!` : `Fed ${pName} fresh orchard fruit (Bond ♥${c.petBond}/5)!`);
    return { ok: true, leveled, petLevel: c.petLevel, petBond: c.petBond };
  }

  function hatchOrSwapPet(state) {
    const c = state.corral;
    const allOrder = Object.keys(Schemas.PET_SPECIES);
    if (c.eggs > 0) {
      const locked = allOrder.find((id) => !c.unlockedSpecies.includes(id));
      if (locked) {
        c.eggs -= 1;
        c.unlockedSpecies.push(locked);
        c.activeSpecies = locked;
        const sp = Schemas.PET_SPECIES[locked];
        state.diary.push(`Hatched a Mystery Egg -> ${sp.name} joined the Monster Corral!`);
        return { ok: true, hatched: true, species: sp };
      }
    }
    const idx = c.unlockedSpecies.indexOf(c.activeSpecies);
    c.activeSpecies = c.unlockedSpecies[(idx + 1) % c.unlockedSpecies.length];
    return { ok: true, hatched: false, species: Schemas.PET_SPECIES[c.activeSpecies] };
  }

  /** Step 6: Evolve your Corral Pet into its Ascended Form once Lv.5+! */
  function evolvePet(state, costGold = 80) {
    const c = state.corral;
    if (c.evolved) return { ok: false, reason: 'Your Monster Corral Pets are already Ascended!' };
    if (c.petLevel < 5) return { ok: false, reason: `Feed your Pet to Lv.5 first (currently Lv.${c.petLevel})!` };
    if (state.gold < costGold) return { ok: false, reason: `Need ${costGold}g for Pet Evolution Ceremony.` };
    state.gold -= costGold;
    c.evolved = true;
    c.petBond = 5;
    const sp = Schemas.PET_SPECIES[c.activeSpecies];
    state.diary.push(`✨ EVOLUTION! ${sp.name} ascended into ${sp.evolvedIcon} ${sp.evolvedName}!`);
    return { ok: true, species: sp };
  }

  /** Step 11: Custom Companion Pet Naming */
  function renamePet(state, newName) {
    const cleaned = String(newName || '').trim().slice(0, 22);
    if (!cleaned) return { ok: false, reason: 'Please enter a valid Pet name.' };
    state.corral.customPetName = cleaned;
    state.diary.push(`Named faithful Corral companion "${cleaned}"!`);
    return { ok: true, name: cleaned };
  }

  /** Step 11: New Game+ Storybook Prestige — Keep gear/pets/golem/blessings/trophies on a fresh 6x6 parchment! */
  function startNewGamePlus(state) {
    for (let r = 0; r < GRID_SIZE; r++) {
      for (let c = 0; c < GRID_SIZE; c++) {
        state.grid[r][c].artifactId = null;
        state.grid[r][c].cleared = false;
        state.grid[r][c].mana = emptyMana();
      }
    }
    state.prestigeLoop = (state.prestigeLoop || 0) + 1;
    state.inventoryArtifacts = ['mailbox', 'mossy_stone'];
    state.placedArtifacts = {};
    state.activeQuests = [];
    state.completedQuests = [];
    state.activeResonances = [];
    state.gold += 100;
    state.spiritCoins = (state.spiritCoins || 0) + 2;
    state.hero.hp = state.hero.maxHp;
    recalculateMana(state);
    evaluateResonances(state);
    state.diary.push(`✨ Began NEW GAME+ Cycle ${state.prestigeLoop}! Kept all gear, pets, relics & trophies (+100g & +2 Spirit Coins)!`);
    return { ok: true, prestigeLoop: state.prestigeLoop };
  }

  function buildOrUpgradeGolem(state, costGold = 60) {
    const g = state.golem;
    if (g.built && g.tier >= 3) return { ok: false, reason: 'Adamant Golem is already at MAX Tier 3!' };
    if (state.gold < costGold) return { ok: false, reason: `Need ${costGold}g to build/upgrade your Golem.` };
    state.gold -= costGold;
    if (!g.built) {
      g.built = true;
      g.tier = 1;
    } else {
      g.tier = Math.min(3, g.tier + 1);
    }
    const names = ['Brass Golem', 'Mythril Golem', 'Adamant Golem'];
    const gName = names[g.tier - 1];
    state.diary.push(`Golem Workshop assembled ${gName} (Logic: ${g.logic.toUpperCase()})!`);
    return { ok: true, golemName: gName, tier: g.tier };
  }

  function cycleGolemLogic(state) {
    const order = Object.keys(Schemas.GOLEM_LOGIC);
    const idx = order.indexOf(state.golem.logic);
    state.golem.logic = order[(idx + 1) % order.length];
    return Schemas.GOLEM_LOGIC[state.golem.logic];
  }

  /** Step 12: Custom Clockwork Golem Naming */
  function renameGolem(state, newName) {
    const cleaned = String(newName || '').trim().slice(0, 22);
    if (!cleaned) return { ok: false, reason: 'Please enter a valid Golem name.' };
    state.golem.customGolemName = cleaned;
    state.diary.push(`Workshop stamped Clockwork Golem nameplate: "${cleaned}"!`);
    return { ok: true, name: cleaned };
  }

  /** Step 12: Evaluate Active Secret Mystic Card Forge Synergies */
  function getActiveForgeSynergies(cards) {
    return TemperingMath.getActiveForgeSynergies(cards, Schemas.FORGE_SYNERGIES);
  }

  function buyShopItem(state, wareId) {
    const ware = Schemas.SHOP_WARES.find((w) => w.id === wareId);
    if (!ware) return { ok: false, reason: 'Unknown bazaar item.' };
    if (state.gold < ware.cost) return { ok: false, reason: `Need ${ware.cost}g for ${ware.name}.` };
    state.gold -= ware.cost;
    if (ware.kind === 'egg') state.corral.eggs += 1;
    else if (ware.kind === 'produce') state.orchard.produce += 2;
    else if (ware.kind === 'material') state.materials[ware.itemId] = (state.materials[ware.itemId] || 0) + 1;
    else if (ware.kind === 'essence') state.essences[ware.itemId] = (state.essences[ware.itemId] || 0) + 1;
    else if (ware.kind === 'forgeMaterial') {
      if (!state.forgeMaterials) state.forgeMaterials = { iron: 0, dior_wood: 0, mythril: 0, lorimar_iron: 0, dragonbone: 0 };
      state.forgeMaterials[ware.itemId] = (state.forgeMaterials[ware.itemId] || 0) + 1;
    }
    state.diary.push(`Bought ${ware.name} from Peddler Pip's Bazaar!`);
    return { ok: true, ware };
  }

  function summarizeCardBonuses(cards, infusedElement) {
    return TemperingMath.summarizeCardBonuses(cards, Schemas.MYSTIC_CARDS, infusedElement);
  }

  function summarizeResonances(state) {
    let hpBonus = 0;
    let atkBonus = 0;
    let stMult = 1.0;
    let lootBonus = 0;
    for (const rid of state.activeResonances || []) {
      const r = Schemas.WORLD_RESONANCES.find((x) => x.id === rid);
      if (!r) continue;
      hpBonus += r.hpBonus || 0;
      atkBonus += r.atkBonus || 0;
      stMult *= r.stMult || 1.0;
      lootBonus += r.lootBonus || 0;
    }
    return { hpBonus, atkBonus, stMult, lootBonus };
  }

  function evaluateResonances(state) {
    const active = [];
    for (const res of Schemas.WORLD_RESONANCES) {
      const pos = state.placedArtifacts[res.anchor];
      if (!pos) continue;
      const nbs = getNeighbors(pos.col, pos.row);
      const hit = nbs.some((nb) => {
        const nbArt = state.grid[nb.row][nb.col].artifactId;
        return nbArt && res.partners.includes(nbArt);
      });
      if (hit) active.push(res.id);
    }
    const prev = state.activeResonances || [];
    const newlyActivated = active.filter((id) => !prev.includes(id));
    state.activeResonances = active;

    // Apply Hero Level + Resonance + Relic + Spirit Altar Max HP bonus cleanly
    const sum = summarizeResonances(state);
    const relic = state.hero && state.hero.relicId ? Schemas.RELICS[state.hero.relicId] : null;
    const sb = summarizeSpiritBlessings(state);
    const lvBonusHp = Math.max(0, ((state.hero && state.hero.level) || 1) - 1) * 6;
    const armorHpBonus = (state.hero && state.hero.armor && state.hero.armor.hpBonus) || 0;
    const targetMaxHp = 110 + lvBonusHp + sum.hpBonus + (relic ? relic.hpBonus || 0 : 0) + sb.hpBonus + armorHpBonus;
    if (state.hero) {
      const delta = targetMaxHp - state.hero.maxHp;
      state.hero.maxHp = targetMaxHp;
      if (delta > 0) state.hero.hp = Math.min(state.hero.maxHp, state.hero.hp + delta);
      else state.hero.hp = Math.min(state.hero.maxHp, state.hero.hp);
    }
    return newlyActivated.map((id) => Schemas.WORLD_RESONANCES.find((x) => x.id === id)).filter(Boolean);
  }

  function summarizeSpiritBlessings(state) {
    const counts = state.spiritBlessings || {};
    let hpBonus = 0;
    let atkBonus = 0;
    let lootBonus = 0;
    for (const b of Schemas.SPIRIT_BLESSINGS) {
      const n = counts[b.id] || 0;
      hpBonus += (b.hpBonus || 0) * n;
      atkBonus += (b.atkBonus || 0) * n;
      lootBonus += (b.lootBonus || 0) * n;
    }
    return { hpBonus, atkBonus, lootBonus };
  }

  function claimSpiritBlessing(state, blessingId) {
    const b = Schemas.SPIRIT_BLESSINGS.find((x) => x.id === blessingId);
    if (!b) return { ok: false, reason: 'Unknown Spirit Blessing.' };
    if (!state.spiritBlessings) state.spiritBlessings = { blessing_vigor: 0, blessing_might: 0, blessing_fortune: 0 };
    const cur = state.spiritBlessings[blessingId] || 0;
    if (cur >= 3) return { ok: false, reason: `${b.name} is already at MAX rank (3/3)!` };
    if ((state.spiritCoins || 0) < b.costCoins) {
      return { ok: false, reason: `Need ${b.costCoins} Spirit Coins (play [I] near floating Mana Spirits in combat!).` };
    }
    state.spiritCoins -= b.costCoins;
    state.spiritBlessings[blessingId] = cur + 1;
    evaluateResonances(state);
    state.diary.push(`✦ Spirit Altar bestowed ${b.icon} ${b.name} (Rank ${cur + 1}/3)!`);
    return { ok: true, blessing: b, rank: cur + 1 };
  }

  function getWeaponMasteryLevel(state, classId) {
    const xp = (state.weaponMastery && state.weaponMastery[classId]) || 0;
    return Math.min(5, 1 + Math.floor(xp / 25));
  }

  function addWeaponMasteryXp(state, classId, xpGain = 25) {
    if (!state.weaponMastery) state.weaponMastery = { sword: 0, spear: 0, hammer: 0, bow: 0, gloves: 0, staff: 0 };
    const before = getWeaponMasteryLevel(state, classId);
    state.weaponMastery[classId] = Math.min(100, (state.weaponMastery[classId] || 0) + xpGain);
    const after = getWeaponMasteryLevel(state, classId);
    if (after > before) {
      const wc = Schemas.WEAPON_CLASSES[classId];
      state.diary.push(`⚔ ${wc ? wc.name : classId} Mastery rose to Lv.${after}/5!`);
    }
    return { level: after, leveledUp: after > before };
  }

  function cycleHeroOutfit(state) {
    const order = Object.keys(Schemas.HERO_OUTFITS);
    const cur = state.hero.outfitId || 'classic';
    const nextId = order[(order.indexOf(cur) + 1) % order.length];
    state.hero.outfitId = nextId;
    return Schemas.HERO_OUTFITS[nextId];
  }

  /** Step 10: Custom Blacksmith Weapon Naming */
  function renameWeapon(state, newName) {
    const cleaned = String(newName || '').trim().slice(0, 28);
    if (!cleaned) return { ok: false, reason: 'Please enter a valid weapon name.' };
    state.hero.weapon.customName = cleaned;
    state.hero.weapon.name = cleaned;
    state.diary.push(`Blacksmith engraved custom blade name: "${cleaned}"!`);
    return { ok: true, name: cleaned };
  }

  /** Step 25: Custom Hero Name Personalization */
  function renameHero(state, newName) {
    const cleaned = String(newName || '').trim().slice(0, 20);
    if (!cleaned) return { ok: false, reason: 'Please enter a valid hero name.' };
    state.hero.name = cleaned;
    state.diary.push(`Storybook chronicle signed under the name "${cleaned}"!`);
    return { ok: true, name: cleaned };
  }

  /** Step 10 & Step 30: Track & Claim Town Noticeboard Fairytale Errands */
  function recordErrandProgress(state, delta) {
    if (!state.errandStats) state.errandStats = { kills: 0, combo: 0, craft: 0, spirits: 0, reactions: 0, spiritCalls: 0 };
    const s = state.errandStats;
    if (delta.kills) s.kills = (s.kills || 0) + delta.kills;
    if (delta.combo) s.combo = Math.max(s.combo || 0, delta.combo);
    if (delta.craft) s.craft = (s.craft || 0) + delta.craft;
    if (delta.spirits) s.spirits = (s.spirits || 0) + delta.spirits;
    if (delta.reactions) s.reactions = (s.reactions || 0) + delta.reactions;
    if (delta.spiritCalls) s.spiritCalls = (s.spiritCalls || 0) + delta.spiritCalls;
  }

  function claimAllReadyErrands(state) {
    const claimedList = [];
    for (const er of Schemas.TOWN_ERRANDS) {
      const res = claimErrand(state, er.id);
      if (res.ok) claimedList.push(res.errand);
    }
    return { ok: claimedList.length > 0, claimed: claimedList };
  }

  function claimErrand(state, errandId) {
    const er = Schemas.TOWN_ERRANDS.find((x) => x.id === errandId);
    if (!er) return { ok: false, reason: 'Unknown errand.' };
    if (!Array.isArray(state.claimedErrands)) state.claimedErrands = [];
    if (state.claimedErrands.includes(errandId)) return { ok: false, reason: 'Errand reward already claimed!' };
    const progress = (state.errandStats && state.errandStats[er.kind]) || 0;
    if (progress < er.target) {
      return { ok: false, reason: `Progress: ${progress}/${er.target} — ${er.desc}` };
    }
    state.claimedErrands.push(errandId);
    state.gold += er.rewardGold;
    if (er.bonus.produce && state.orchard) state.orchard.produce += er.bonus.produce;
    if (er.bonus.spiritCoins) state.spiritCoins = (state.spiritCoins || 0) + er.bonus.spiritCoins;
    if (er.bonus.material) state.materials[er.bonus.material] = (state.materials[er.bonus.material] || 0) + 1;
    if (er.bonus.egg && state.corral) state.corral.eggs += er.bonus.egg;
    state.diary.push(`📌 Completed Town Errand "${er.title}" (${er.rewardLabel})!`);
    return { ok: true, errand: er };
  }

  function getXpForNextLevel(level) {
    return 40 + (Math.max(1, level) - 1) * 35;
  }

  /** Step 13: Award Hero XP & Level Up (Lv.1 -> Lv.20: +6 Max HP & +1 ATK per level!) */
  function addHeroXp(state, xpGain) {
    const h = state.hero;
    if (!h) return { leveledUp: false, level: 1, levelsGained: 0 };
    if (!h.level) h.level = 1;
    if (!h.xp) h.xp = 0;
    const before = h.level;
    if (h.level < 20) {
      h.xp += Math.max(0, Math.round(xpGain || 0));
      while (h.level < 20 && h.xp >= getXpForNextLevel(h.level)) {
        h.xp -= getXpForNextLevel(h.level);
        h.level += 1;
      }
    }
    const levelsGained = h.level - before;
    if (levelsGained > 0) {
      evaluateResonances(state);
      h.hp = h.maxHp;
      state.diary.push(`★ LEVEL UP! ${h.name} reached Hero Lv.${h.level} (+${levelsGained * 6} Max HP & +${levelsGained} ATK)!`);
    }
    return { leveledUp: levelsGained > 0, level: h.level, levelsGained, nextXp: getXpForNextLevel(h.level) };
  }

  function recordEndlessProgress(state, reachedFloor, battleLoot, killsMap) {
    recordBestiaryKills(state, killsMap);
    const isNewRecord = reachedFloor > (state.endlessBestFloor || 0);
    if (isNewRecord) state.endlessBestFloor = reachedFloor;
    const loot = battleLoot || { gold: 0, spiritCoins: 0, materials: {}, essences: {} };
    const goldMult = state.noFutureMode ? 2.0 : 1.0;
    const totalGold = Math.round((loot.gold || 0) * goldMult);
    state.gold += totalGold;
    if (loot.spiritCoins) state.spiritCoins = (state.spiritCoins || 0) + loot.spiritCoins;
    for (const [mId, qty] of Object.entries(loot.materials || {})) {
      state.materials[mId] = (state.materials[mId] || 0) + qty;
    }
    for (const [eId, qty] of Object.entries(loot.essences || {})) {
      state.essences[eId] = (state.essences[eId] || 0) + qty;
    }
    if (reachedFloor >= 2) {
      addWeaponMasteryXp(state, state.hero.weapon.classId, Math.min(50, reachedFloor * 10));
    }
    advanceManaDay(state);
    state.diary.push(`🗼 Climbed Endless Mana Spire to Floor ${reachedFloor} (+${totalGold}g)!`);
    return { reachedFloor, isNewRecord, totalGold };
  }

  /** Step 16: Track lifetime combat feats (Shadowsteps, Air Juggles, Smashed Props) */
  function recordCombatFeats(state, delta) {
    if (!state.combatFeats) state.combatFeats = { shadowsteps: 0, airJuggles: 0, propsSmashed: 0 };
    if (delta.shadowsteps) state.combatFeats.shadowsteps += delta.shadowsteps;
    if (delta.airJuggles) state.combatFeats.airJuggles += delta.airJuggles;
    if (delta.propsSmashed) state.combatFeats.propsSmashed += delta.propsSmashed;
  }

  /** Step 16: Tempered Weapon Visual Aura Tier (1=Steel, 2=Runed Gold, 3=Mythril, 4=Celestial) */
  function getWeaponAuraTier(temperLevel) {
    const lv = temperLevel || 0;
    if (lv >= 9) return { tier: 4, label: 'Celestial', color: '#72efdd', glow: 16 };
    if (lv >= 6) return { tier: 3, label: 'Mythril', color: '#ffe066', glow: 12 };
    if (lv >= 3) return { tier: 2, label: 'Runed', color: '#f4a261', glow: 8 };
    return { tier: 1, label: 'Tempered', color: '#ffffff', glow: 0 };
  }

  function evaluateAchievements(state) {
    if (!Array.isArray(state.achievements)) state.achievements = [];
    const maxMastery = Object.keys(Schemas.WEAPON_CLASSES).reduce(
      (mx, cid) => Math.max(mx, getWeaponMasteryLevel(state, cid)),
      1
    );
    const cf = state.combatFeats || {};
    const checks = {
      first_land: Object.keys(state.placedArtifacts || {}).length >= 2,
      resonance_master: (state.activeResonances || []).length >= 2,
      master_smith: (state.hero?.weapon?.temperLevel || 0) >= 3,
      pet_whisperer: Boolean(state.corral?.evolved),
      golem_architect: Boolean(state.golem?.built && state.golem.tier >= 3),
      relic_collector: (state.unlockedRelics || []).length >= 3,
      combo_master: (state.bestComboEver || 0) >= 15,
      coliseum_champ: (state.bossRushClears || 0) >= 1,
      mana_tree_hero: Boolean(state.finaleCleared),
      jumi_legend: Boolean(state.superbossCleared),
      weapon_grandmaster: maxMastery >= 5,
      spire_climber: (state.endlessBestFloor || 0) >= 5,
      shadowstep_master: (cf.shadowsteps || 0) >= 3,
      air_acrobat: (cf.airJuggles || 0) >= 5,
      prop_smasher: (cf.propsSmashed || 0) >= 6,
      poet_muse: (state.cactusTalesTold || []).length >= 3,
    };
    const newlyUnlocked = [];
    for (const ach of Schemas.ACHIEVEMENTS) {
      if (!state.achievements.includes(ach.id) && checks[ach.id]) {
        state.achievements.push(ach.id);
        newlyUnlocked.push(ach);
        state.diary.push(`🏅 Trophy Unlocked: ${ach.icon} ${ach.title}!`);
      }
    }
    return newlyUnlocked;
  }

  function exportSaveCode(state) {
    const json = serializeState(state);
    if (typeof btoa === 'function') {
      return btoa(unescape(encodeURIComponent(json)));
    }
    return Buffer.from(json, 'utf8').toString('base64');
  }

  function importSaveCode(code) {
    try {
      const cleaned = String(code || '').trim();
      if (!cleaned) return null;
      if (cleaned.startsWith('{')) {
        return deserializeState(cleaned);
      }
      const json =
        typeof atob === 'function'
          ? decodeURIComponent(escape(atob(cleaned)))
          : Buffer.from(cleaned, 'base64').toString('utf8');
      return deserializeState(json);
    } catch {
      return null;
    }
  }

  function craftOrEquipRelic(state, relicId) {
    const relic = Schemas.RELICS[relicId];
    if (!relic) return { ok: false, reason: 'Unknown relic.' };
    if (!Array.isArray(state.unlockedRelics)) state.unlockedRelics = [];
    if (state.unlockedRelics.includes(relicId)) {
      state.hero.relicId = state.hero.relicId === relicId ? null : relicId;
      evaluateResonances(state);
      return { ok: true, crafted: false, equipped: state.hero.relicId === relicId, relic };
    }
    if (state.gold < relic.costGold) {
      return { ok: false, reason: `Need ${relic.costGold}g to forge ${relic.name}.` };
    }
    if ((state.materials[relic.materialId] || 0) < 1) {
      const mat = Schemas.MATERIALS[relic.materialId];
      return { ok: false, reason: `Need 1 ${mat ? mat.name : relic.materialId} to forge ${relic.name}.` };
    }
    state.gold -= relic.costGold;
    state.materials[relic.materialId] -= 1;
    state.unlockedRelics.push(relicId);
    state.hero.relicId = relicId;
    if (!state.errandStats) state.errandStats = { kills: 0, combo: 0, craft: 0, spirits: 0 };
    state.errandStats.craft = (state.errandStats.craft || 0) + 1;
    evaluateResonances(state);
    state.diary.push(`Forged & equipped ${relic.icon} ${relic.name} (${relic.desc})!`);
    return { ok: true, crafted: true, equipped: true, relic };
  }

  function toggleCoopMode(state) {
    state.coopEnabled = !state.coopEnabled;
    return state.coopEnabled;
  }

  function recordBestiaryKills(state, killsMap) {
    if (!state.bestiary) state.bestiary = {};
    for (const [enemyId, count] of Object.entries(killsMap || {})) {
      state.bestiary[enemyId] = (state.bestiary[enemyId] || 0) + count;
    }
  }

  function completeBossRush(state, elapsedSec, battleLoot, killsMap) {
    recordBestiaryKills(state, killsMap);
    state.bossRushClears = (state.bossRushClears || 0) + 1;
    const rounded = Number((elapsedSec || 0).toFixed(1));
    const isNewRecord = state.bossRushBestTime === null || rounded < state.bossRushBestTime;
    if (isNewRecord) state.bossRushBestTime = rounded;

    const loot = battleLoot || { gold: 0, materials: {}, essences: {} };
    const goldMult = state.noFutureMode ? 2.0 : 1.0;
    const totalGold = Math.round((250 + (loot.gold || 0)) * goldMult);
    state.gold += totalGold;
    state.materials.star_quartz = (state.materials.star_quartz || 0) + 1;
    if (state.corral) state.corral.eggs += 1;
    for (const [mId, qty] of Object.entries(loot.materials || {})) {
      state.materials[mId] = (state.materials[mId] || 0) + qty;
    }
    for (const [eId, qty] of Object.entries(loot.essences || {})) {
      state.essences[eId] = (state.essences[eId] || 0) + qty;
    }
    advanceManaDay(state);
    state.diary.push(`🏆 Conquered Sir Kettleton's Boss Rush Coliseum in ${rounded}s (+${totalGold}g & Star Quartz)!`);
    return { elapsedSec: rounded, isNewRecord, totalGold, bossRushClears: state.bossRushClears };
  }

  function toggleNoFutureMode(state) {
    state.noFutureMode = !state.noFutureMode;
    state.diary.push(
      state.noFutureMode
        ? 'Awakened NO FUTURE MODE! Enemies grow ferocious (1.6×), but spoils double (2.0×)!'
        : 'Returned to Classic Storybook difficulty.'
    );
    return state.noFutureMode;
  }

  function getWorldCompletion(state) {
    const totalLands = Object.keys(Schemas.ARTIFACTS).length;
    const placed = Object.keys(state.placedArtifacts || {}).length;
    const totalQuests = Schemas.QUESTS.length;
    const questsDone = (state.completedQuests || []).length;
    const totalPets = Object.keys(Schemas.PET_SPECIES).length;
    const petsUnlocked = (state.corral?.unlockedSpecies || []).length;
    const golemTier = state.golem?.built ? state.golem.tier : 0;
    const score =
      (placed / totalLands) * 35 +
      (questsDone / totalQuests) * 40 +
      (petsUnlocked / totalPets) * 15 +
      (golemTier / 3) * 10;
    return {
      placed,
      totalLands,
      questsDone,
      totalQuests,
      petsUnlocked,
      totalPets,
      golemTier,
      pct: Math.min(100, Math.round(score)),
    };
  }

  function getEffectiveHeroStats(state) {
    const w = state.hero.weapon;
    const wClass = Schemas.WEAPON_CLASSES[w.classId] || Schemas.WEAPON_CLASSES.sword;
    const cards = summarizeCardBonuses(w.mysticCards, w.infusedElement);
    const day = getManaDay(state);
    const res = summarizeResonances(state);
    const relic = state.hero.relicId ? Schemas.RELICS[state.hero.relicId] : null;
    const sb = summarizeSpiritBlessings(state);
    const con = summarizeConstellation(state);
    const forgeSyns = getActiveForgeSynergies(w.mysticCards);
    let synAtk = 0;
    let synCrit = 0;
    let synSt = 1.0;
    let synSpd = 1.0;
    let synInst = 0;
    for (const s of forgeSyns) {
      synAtk += s.atkBonus || 0;
      synCrit += s.critBonus || 0;
      synSt *= s.stMult || 1.0;
      synSpd *= s.speedMult || 1.0;
      synInst += s.instBonus || 0;
    }
    const masteryLv = getWeaponMasteryLevel(state, w.classId);
    const masteryAtk = (masteryLv - 1) * 2;
    const masterySt = 1 + (masteryLv - 1) * 0.05;
    const heroLvAtk = Math.max(0, ((state.hero && state.hero.level) || 1) - 1);
    const bestiaryAtk = Array.isArray(state.claimedBestiary) ? state.claimedBestiary.length : 0;
    const forged = summarizeForgedEquipment(state.hero);
    const bladeAura = getWeaponBladeAura(w);
    return {
      weaponClass: wClass,
      masteryLv,
      relic,
      forgeSynergies: forgeSyns,
      weaponMaterial: forged.weaponMaterial,
      armor: forged.armor,
      bladeAura,
      weaknessMult: cards.weaknessMult,
      cardElement: cards.cardElement,
      totalDef: forged.totalDef,
      elementResistances: forged.resistances,
      critChance: Number((0.12 + synCrit + con.critBonus + forged.weaponCritBonus).toFixed(2)),
      totalAtk:
        wClass.baseAtk +
        (w.temperBonusAtk || 0) +
        forged.weaponAtkBonus +
        cards.atkBonus +
        (day.atkBonus || 0) +
        res.atkBonus +
        (relic ? relic.atkBonus || 0 : 0) +
        sb.atkBonus +
        con.atkBonus +
        masteryAtk +
        synAtk +
        heroLvAtk +
        bestiaryAtk,
      stMult:
        cards.stMult *
        (day.stBonus || 1.0) *
        res.stMult *
        (relic ? relic.stMult || 1.0 : 1.0) *
        masterySt *
        synSt *
        con.stMult *
        forged.weaponStMult,
      speedMult:
        wClass.speedMult *
        cards.speedMult *
        (relic ? relic.speedMult || 1.0 : 1.0) *
        synSpd *
        (1 + forged.weaponSpeedBonus),
      instBonus: cards.instBonus + synInst + con.instBonus,
      dayLootBonus: (day.lootBonus || 0) + res.lootBonus + (relic ? relic.lootBonus || 0 : 0) + sb.lootBonus + con.lootBonus,
      parryWindowBonus: (relic ? relic.parryWindowBonus || 0 : 0) + con.parryBonus,
      allyAtkMult: con.allyAtkMult,
      overdriveBonusSec: con.odSecBonus,
      hpRegen: relic ? relic.hpRegen || 0 : 0,
      noFutureMode: Boolean(state.noFutureMode),
      challengeSeals: Array.isArray(state.challengeSeals) ? state.challengeSeals.slice() : [],
    };
  }

  /** Milestone 3: Derive evolving visual Blade Aura from forged Material + dominant 8-Spirit infusion + temperLevel */
  function getWeaponBladeAura(weapon) {
    const w = weapon || {};
    const matDef = (Schemas.FORGE_MATERIALS && Schemas.FORGE_MATERIALS[w.materialId || 'iron']) || {
      id: 'iron', name: 'Iron', tier: 1, color: '#9aa5b1', auraBase: '#c8d6e5',
    };
    const spMap = w.spiritInfusions || {};
    let domSpId = null;
    let domSpVal = 0;
    let totalSp = 0;
    for (const spId of Schemas.MANA_SPIRITS || []) {
      const v = spMap[spId] || 0;
      totalSp += v;
      if (v > domSpVal) {
        domSpVal = v;
        domSpId = spId;
      }
    }
    const recipe = domSpId && Schemas.SPIRIT_FORGE_RECIPES ? Schemas.SPIRIT_FORGE_RECIPES[domSpId] : null;
    const temperLv = w.temperLevel || 0;
    const baseTier = getWeaponAuraTier(temperLv);
    const tier = Math.min(5, Math.max(baseTier.tier, matDef.tier, totalSp > 0 ? 2 + Math.min(3, totalSp) : 1));
    const color = recipe ? recipe.color : matDef.tier >= 2 ? matDef.auraBase : baseTier.color;
    const label = recipe
      ? `${matDef.name} · ${recipe.auraName}`
      : matDef.tier >= 2
        ? `${matDef.name} Sheen`
        : baseTier.label;
    const glow = recipe ? Math.min(20, 8 + totalSp * 3 + matDef.tier) : matDef.tier >= 2 ? 6 + matDef.tier * 2 : baseTier.glow;
    return {
      tier,
      label,
      color,
      glow,
      materialId: matDef.id,
      materialColor: matDef.color,
      dominantSpirit: domSpId,
      totalSpiritLevels: totalSp,
    };
  }

  /** Milestone 3: Aggregate forged Weapon Material + 8-Spirit infusions + Armor DEF/HP/Elemental Resistances */
  function summarizeForgedEquipment(hero) {
    const w = (hero && hero.weapon) || {};
    const ar = (hero && hero.armor) || {
      name: 'Traveler Tunic',
      materialId: 'iron',
      baseDef: 2,
      temperBonusDef: 0,
      hpBonus: 0,
      forgeLevel: 0,
      spiritInfusions: emptySpirits(),
      resistances: emptyMana(),
    };
    const wMat = (Schemas.FORGE_MATERIALS && Schemas.FORGE_MATERIALS[w.materialId || 'iron']) || {
      id: 'iron', name: 'Iron', weaponAtkBonus: 0, critBonus: 0, stMultBonus: 0, color: '#9aa5b1',
    };
    const aMat = (Schemas.FORGE_MATERIALS && Schemas.FORGE_MATERIALS[ar.materialId || 'iron']) || {
      id: 'iron', name: 'Iron', armorDefBonus: 2, armorHpBonus: 0, color: '#9aa5b1',
    };

    let weaponAtkBonus = wMat.weaponAtkBonus || 0;
    let weaponCritBonus = wMat.critBonus || 0;
    let weaponStMult = 1 + (wMat.stMultBonus || 0);
    let weaponSpeedBonus = 0;

    const wSpirits = w.spiritInfusions || {};
    for (const spId of Schemas.MANA_SPIRITS || []) {
      const lv = wSpirits[spId] || 0;
      if (lv <= 0) continue;
      const rec = Schemas.SPIRIT_FORGE_RECIPES && Schemas.SPIRIT_FORGE_RECIPES[spId];
      if (!rec || !rec.weapon) continue;
      weaponAtkBonus += (rec.weapon.atk || 0) * lv;
      weaponCritBonus += (rec.weapon.crit || 0) * lv;
      weaponStMult += (rec.weapon.stMult || 0) * lv;
      weaponSpeedBonus += (rec.weapon.speed || 0) * lv;
    }

    let totalDef = (aMat.armorDefBonus || 2) + (ar.temperBonusDef || 0);
    const resistances = emptyMana();
    const aSpirits = ar.spiritInfusions || {};
    for (const spId of Schemas.MANA_SPIRITS || []) {
      const lv = aSpirits[spId] || 0;
      if (lv <= 0) continue;
      const rec = Schemas.SPIRIT_FORGE_RECIPES && Schemas.SPIRIT_FORGE_RECIPES[spId];
      if (!rec || !rec.armor) continue;
      if (rec.armor.resistAllPct) {
        for (const elId of Schemas.ELEMENTS) {
          resistances[elId] = Math.min(75, resistances[elId] + rec.armor.resistAllPct * lv);
        }
      }
      if (rec.armor.resistEl && rec.armor.resistPct) {
        resistances[rec.armor.resistEl] = Math.min(75, resistances[rec.armor.resistEl] + rec.armor.resistPct * lv);
      }
    }
    return {
      weaponMaterial: wMat,
      armor: ar,
      weaponAtkBonus,
      weaponCritBonus,
      weaponStMult,
      weaponSpeedBonus,
      totalDef,
      resistances,
    };
  }

  /** Milestone 3: Full 8-Spirit Blacksmithing & Equipment Forging (Weapons & Armor!) */
  function forgeEquipment(state, slot, materialId, spiritId) {
    if (slot !== 'weapon' && slot !== 'armor') return { ok: false, reason: 'Choose Weapon or Armor slot.' };
    const mat = Schemas.FORGE_MATERIALS && Schemas.FORGE_MATERIALS[materialId];
    if (!mat) return { ok: false, reason: 'Unknown forging material.' };
    const rec = spiritId ? Schemas.SPIRIT_FORGE_RECIPES && Schemas.SPIRIT_FORGE_RECIPES[spiritId] : null;
    if (spiritId && !rec) return { ok: false, reason: 'Unknown Mana Spirit.' };

    if (!state.forgeMaterials) state.forgeMaterials = { iron: 2, dior_wood: 1, mythril: 0, lorimar_iron: 0, dragonbone: 0 };
    if (!state.spiritEssences) state.spiritEssences = emptySpirits();
    if ((state.forgeMaterials[materialId] || 0) < 1) {
      return { ok: false, reason: `Need 1 ${mat.icon} ${mat.name} (buy at Pip's Bazaar or raid Secret Vaults!).` };
    }
    if (rec) {
      const hasSp = (state.spiritEssences[spiritId] || 0) >= 1;
      const hasEl = (state.essences && state.essences[rec.element] || 0) >= 1;
      if (!hasSp && !hasEl) {
        return { ok: false, reason: `Need 1 ${rec.icon} ${rec.name} Spirit Essence (or ${rec.element} Essence)!` };
      }
      if (hasSp) state.spiritEssences[spiritId] -= 1;
      else state.essences[rec.element] -= 1;
    }
    state.forgeMaterials[materialId] -= 1;

    if (slot === 'weapon') {
      const w = state.hero.weapon;
      const wc = Schemas.WEAPON_CLASSES[w.classId] || Schemas.WEAPON_CLASSES.sword;
      w.materialId = materialId;
      w.temperLevel = (w.temperLevel || 0) + 1;
      if (!w.spiritInfusions) w.spiritInfusions = emptySpirits();
      if (rec) {
        w.spiritInfusions[spiritId] = (w.spiritInfusions[spiritId] || 0) + 1;
        w.infusedElement = rec.element;
      }
      if (!Array.isArray(w.history)) w.history = [];
      w.history.push(`${mat.name}${rec ? ` + ${rec.name}` : ''}`);
      if (!w.customName) {
        w.name = rec ? `${mat.name} ${wc.name} [${rec.name}]` : `${mat.name} ${wc.name}`;
      }
      recordErrandProgress(state, { craft: 1 });
      const aura = getWeaponBladeAura(w);
      state.diary.push(`⚒ Forged ${w.name} (${mat.name}${rec ? ` · ${rec.icon} ${rec.name}` : ''}) — Blade Aura: ${aura.label}!`);
      return { ok: true, slot: 'weapon', weapon: w, aura, stats: getEffectiveHeroStats(state) };
    }

    // Armor Forging
    if (!state.hero.armor) {
      state.hero.armor = {
        name: 'Traveler Tunic', materialId: 'iron', baseDef: 2, temperBonusDef: 0, hpBonus: 0,
        forgeLevel: 0, spiritInfusions: emptySpirits(), resistances: emptyMana(), history: [],
      };
    }
    const ar = state.hero.armor;
    ar.materialId = materialId;
    ar.baseDef = mat.armorDefBonus || 2;
    ar.forgeLevel = (ar.forgeLevel || 0) + 1;
    if (!ar.spiritInfusions) ar.spiritInfusions = emptySpirits();
    let spiritHpTotal = 0;
    let spiritDefTotal = 0;
    if (rec) {
      ar.spiritInfusions[spiritId] = (ar.spiritInfusions[spiritId] || 0) + 1;
    }
    for (const spId of Schemas.MANA_SPIRITS || []) {
      const lv = ar.spiritInfusions[spId] || 0;
      const spRec = Schemas.SPIRIT_FORGE_RECIPES && Schemas.SPIRIT_FORGE_RECIPES[spId];
      if (lv > 0 && spRec && spRec.armor) {
        spiritHpTotal += (spRec.armor.hp || 0) * lv;
        spiritDefTotal += (spRec.armor.def || 0) * lv;
      }
    }
    ar.temperBonusDef = spiritDefTotal;
    ar.hpBonus = (mat.armorHpBonus || 0) + spiritHpTotal;
    ar.name = rec ? `${mat.name} Mail [${rec.name}]` : `${mat.name} Mail`;
    if (!Array.isArray(ar.history)) ar.history = [];
    ar.history.push(`${mat.name}${rec ? ` + ${rec.name}` : ''}`);
    const forgedSum = summarizeForgedEquipment(state.hero);
    ar.resistances = forgedSum.resistances;
    evaluateResonances(state);
    recordErrandProgress(state, { craft: 1 });
    state.diary.push(`🛡 Forged ${ar.name} (${forgedSum.totalDef} DEF, +${ar.hpBonus} HP)!`);
    return { ok: true, slot: 'armor', armor: ar, stats: getEffectiveHeroStats(state) };
  }

  /** Milestone 3: Swap Equipable Ability into any of the 4 Ability Slots (auto-swaps duplicates) */
  function equipAbilitySlot(state, slotIdx, abilityId) {
    const idx = Number(slotIdx);
    if (idx < 0 || idx > 3) return { ok: false, reason: 'Invalid ability slot (0..3).' };
    const ab = Schemas.EQUIPABLE_ABILITIES && Schemas.EQUIPABLE_ABILITIES[abilityId];
    if (!ab) return { ok: false, reason: 'Unknown ability.' };
    if (!Array.isArray(state.hero.abilitySlots) || state.hero.abilitySlots.length !== 4) {
      state.hero.abilitySlots = ['lunge', 'backflip', 'guard', 'jump'];
    }
    const existingIdx = state.hero.abilitySlots.indexOf(abilityId);
    if (existingIdx >= 0 && existingIdx !== idx) {
      const prev = state.hero.abilitySlots[idx];
      state.hero.abilitySlots[idx] = abilityId;
      state.hero.abilitySlots[existingIdx] = prev;
    } else {
      state.hero.abilitySlots[idx] = abilityId;
    }
    if (!state.hero.abilityUses) state.hero.abilityUses = {};
    if (state.hero.abilityUses[abilityId] === undefined) state.hero.abilityUses[abilityId] = 0;
    return { ok: true, abilitySlots: state.hero.abilitySlots.slice(), ability: ab };
  }

  /** Milestone 3: Equip any unlocked ST (or null for Weapon Default) into 4-Slot ST Deck */
  function equipSTSlot(state, slotIdx, stId) {
    const idx = Number(slotIdx);
    if (idx < 0 || idx > 3) return { ok: false, reason: 'Invalid ST deck slot (0..3).' };
    if (stId !== null) {
      const stDef = Schemas.SPECIAL_TECHNIQUES && Schemas.SPECIAL_TECHNIQUES[stId];
      if (!stDef) return { ok: false, reason: 'Unknown Special Technique.' };
      if (stDef.unlockReq && !(state.hero.unlockedSTs || []).includes(stId)) {
        return { ok: false, reason: `Spark ${stDef.name} in combat first!` };
      }
    }
    if (!Array.isArray(state.hero.stSlots) || state.hero.stSlots.length !== 4) {
      state.hero.stSlots = [null, null, null, null];
    }
    state.hero.stSlots[idx] = stId;
    if ((state.hero.activeSTSlot || 0) === idx) {
      state.hero.activeSTId = stId;
    }
    return { ok: true, stSlots: state.hero.stSlots.slice(), slotIdx: idx, stId };
  }

  /** Milestone 3: Accessibility & Feel Toggles (Screen Shake Intensity & Reduced Flash) */
  function setFeelSettings(state, patch) {
    if (!state.feelSettings) state.feelSettings = { shakeIntensity: 'normal', reducedFlash: false };
    if (patch && ['off', 'low', 'normal'].includes(patch.shakeIntensity)) {
      state.feelSettings.shakeIntensity = patch.shakeIntensity;
    }
    if (patch && typeof patch.reducedFlash === 'boolean') {
      state.feelSettings.reducedFlash = patch.reducedFlash;
    }
    return { ...state.feelSettings };
  }

  function cycleWeaponClass(state) {
    const order = Object.keys(Schemas.WEAPON_CLASSES);
    const idx = order.indexOf(state.hero.weapon.classId);
    const nextId = order[(idx + 1) % order.length];
    switchWeaponClass(state, nextId);
    return Schemas.WEAPON_CLASSES[nextId];
  }

  function cycleInstrument(state) {
    const order = Object.keys(Schemas.INSTRUMENTS);
    const idx = order.indexOf(state.hero.activeInstrument);
    const nextId = order[(idx + 1) % order.length];
    selectInstrument(state, nextId);
    return Schemas.INSTRUMENTS[nextId];
  }

  function switchWeaponClass(state, classId) {
    const wc = Schemas.WEAPON_CLASSES[classId];
    if (!wc) return { ok: false, reason: 'Unknown weapon class.' };
    const w = state.hero.weapon;
    w.classId = classId;
    w.baseAtk = wc.baseAtk;
    const elTag = w.infusedElement ? `${Schemas.ELEMENT_META[w.infusedElement].label} ` : '';
    w.name = w.customName ? w.customName : w.temperLevel > 0 ? `${elTag}${wc.name} +${w.temperLevel}` : wc.name;
    return { ok: true, weapon: w };
  }

  function selectInstrument(state, instId) {
    if (!Schemas.INSTRUMENTS[instId]) return false;
    state.hero.activeInstrument = instId;
    return true;
  }

  function slotMysticCard(state, cardId, costGold = 25, opts = {}) {
    const card = Schemas.MYSTIC_CARDS[cardId];
    if (!card) return { ok: false, reason: 'Unknown Mystic Card.' };
    let costKind = 'gold';
    if (opts && opts.useSpiritCoin) {
      if ((state.spiritCoins || 0) < 1) return { ok: false, reason: `Need 1 Spirit Coin to temper ${card.name}.` };
      state.spiritCoins -= 1;
      costKind = 'spirit_coin';
    } else if (opts && opts.useMaterial && card.materialId) {
      if ((state.materials[card.materialId] || 0) < 1) {
        const mat = Schemas.MATERIALS[card.materialId];
        return { ok: false, reason: `Need 1 ${mat ? mat.name : card.materialId} to temper ${card.name}.` };
      }
      state.materials[card.materialId] -= 1;
      costKind = 'material';
    } else {
      if (state.gold < costGold) return { ok: false, reason: `Need ${costGold}g to slot ${card.name}.` };
      state.gold -= costGold;
    }
    const pushed = TemperingMath.pushMysticCard(state.hero.weapon.mysticCards || [], cardId, 3);
    const q = pushed.queue;
    const evicted = pushed.evicted;
    state.hero.weapon.mysticCards = q;
    const shouldShiftAffinity = Boolean(
      card.element &&
        (!state.hero.weapon.infusedElement ||
          state.hero.weapon.infusedElement === 'none' ||
          (opts && (opts.useSpiritCoin || opts.useMaterial || opts.shiftAffinity)))
    );
    if (shouldShiftAffinity) {
      state.hero.weapon.infusedElement = card.element;
    }
    const cardSummary = summarizeCardBonuses(q, state.hero.weapon.infusedElement);
    const costTxt = costKind === 'spirit_coin' ? '1 Spirit Coin' : costKind === 'material' ? card.materialId : `${costGold}g`;
    state.diary.push(`Slotted ${card.name} (${costTxt}) into weapon tempering queue!`);
    return {
      ok: true,
      card,
      evicted,
      queue: q,
      costKind,
      infusedElement: state.hero.weapon.infusedElement,
      weaknessMult: cardSummary.weaknessMult,
    };
  }

  function canPlaceArtifact(state, artifactId, col, row) {
    if (col < 0 || col >= GRID_SIZE || row < 0 || row >= GRID_SIZE) return { ok: false, reason: 'Out of map bounds.' };
    if (!Schemas.ARTIFACTS[artifactId]) return { ok: false, reason: 'Unknown Artifact.' };
    if (!state.inventoryArtifacts.includes(artifactId)) return { ok: false, reason: 'Artifact not in satchel.' };
    if (state.placedArtifacts[artifactId]) return { ok: false, reason: 'Artifact already placed.' };
    if (state.grid[row][col].artifactId !== null) return { ok: false, reason: 'Tile already holds a Land.' };

    const placedCount = Object.keys(state.placedArtifacts).length;
    if (placedCount === 0) {
      if (artifactId !== 'mailbox') return { ok: false, reason: 'Place your Mailbox (Home) first to anchor the realm!' };
      return { ok: true, reason: 'Anchor Home anywhere on the 6×6 parchment.' };
    }
    const adj = getNeighbors(col, row).some((n) => state.grid[n.row][n.col].artifactId !== null);
    if (!adj) return { ok: false, reason: 'Place adjacent to an existing Land tile.' };
    return { ok: true, reason: 'Valid adjacent Land site.' };
  }

  function recalculateMana(state) {
    const spiritIds = Schemas.MANA_SPIRITS || ['wisp', 'shade', 'dryad', 'aura', 'sala', 'gnome', 'jinn', 'undine'];
    const spiritProfiles = Schemas.ARTIFACT_SPIRIT_PROFILES || {};
    for (let r = 0; r < GRID_SIZE; r++) {
      for (let c = 0; c < GRID_SIZE; c++) {
        state.grid[r][c].mana = emptyMana();
        state.grid[r][c].spirits = emptySpirits();
      }
    }
    for (const [artId, pos] of Object.entries(state.placedArtifacts)) {
      const art = Schemas.ARTIFACTS[artId];
      if (!art) continue;
      const spProf = spiritProfiles[artId] || { base: {}, radiation: {} };
      const selfTile = state.grid[pos.row][pos.col];
      for (const el of Schemas.ELEMENTS) {
        selfTile.mana[el] = Math.min(5, selfTile.mana[el] + (art.baseMana[el] || 0));
      }
      for (const sp of spiritIds) {
        selfTile.spirits[sp] = Math.min(5, selfTile.spirits[sp] + ((spProf.base && spProf.base[sp]) || 0));
      }
      for (const nb of getNeighbors(pos.col, pos.row)) {
        const nbTile = state.grid[nb.row][nb.col];
        for (const el of Schemas.ELEMENTS) {
          const rad = (art.radiation && art.radiation[el]) || 0;
          if (rad > 0) nbTile.mana[el] = Math.min(5, nbTile.mana[el] + rad);
        }
        for (const sp of spiritIds) {
          const sRad = (spProf.radiation && spProf.radiation[sp]) || 0;
          if (sRad > 0) nbTile.spirits[sp] = Math.min(5, nbTile.spirits[sp] + sRad);
        }
      }
    }
    for (let r = 0; r < GRID_SIZE; r++) {
      for (let c = 0; c < GRID_SIZE; c++) {
        const tile = state.grid[r][c];
        const dist = getDistanceFromHome(state, c, r);
        tile.modifiers = WorldScaling.computeTileModifiers(tile.mana, tile.spirits, dist, Schemas.ELEMENTS, spiritIds);
      }
    }
  }

  function evaluateQuests(state) {
    const newlyUnlocked = [];
    for (const q of Schemas.QUESTS) {
      if (state.completedQuests.includes(q.id) || state.activeQuests.includes(q.id)) continue;
      const reqs = q.trigger.requiredArtifacts || [];
      if (reqs.every((id) => Boolean(state.placedArtifacts[id]))) {
        state.activeQuests.push(q.id);
        newlyUnlocked.push(q);
        state.diary.push(`Storybook Quest Awakened: "${q.title}" (${q.npcName})!`);
      }
    }
    return newlyUnlocked;
  }

  function placeArtifact(state, artifactId, col, row) {
    const check = canPlaceArtifact(state, artifactId, col, row);
    if (!check.ok) return { ok: false, reason: check.reason, unlockedQuests: [] };

    state.grid[row][col].artifactId = artifactId;
    if (Array.isArray(state.clearedLands) && state.clearedLands.includes(artifactId)) {
      state.grid[row][col].cleared = true;
    }
    state.placedArtifacts[artifactId] = { col, row };
    state.inventoryArtifacts = state.inventoryArtifacts.filter((id) => id !== artifactId);
    recalculateMana(state);
    const unlockedResonances = evaluateResonances(state);
    for (const r of unlockedResonances) {
      state.diary.push(`World Resonance Awakened: ${r.icon} ${r.name} (${r.desc})!`);
    }
    const unlockedQuests = evaluateQuests(state);
    const art = Schemas.ARTIFACTS[artifactId];
    state.diary.push(`Placed ${art.name} at (${col + 1},${row + 1}) -> ${art.landName} bloomed onto the map!`);
    return { ok: true, tile: state.grid[row][col], unlockedQuests, unlockedResonances };
  }

  function getActiveQuestForLand(state, artifactId) {
    for (const qId of state.activeQuests) {
      const q = Schemas.QUESTS.find((item) => item.id === qId);
      if (q && q.targetArtifactId === artifactId) return q;
    }
    return null;
  }

  function completeEncounter(state, artifactId, battleLoot) {
    const pos = state.placedArtifacts[artifactId];
    if (pos) state.grid[pos.row][pos.col].cleared = true;
    addWeaponMasteryXp(state, state.hero.weapon.classId, 25);
    advanceManaDay(state);
    if (state.orchard) state.orchard.ripeness = Math.min(100, state.orchard.ripeness + 35);
    let bossEggDrop = false;
    let finaleClearedNow = false;
    let superbossClearedNow = false;
    const artDef = Schemas.ARTIFACTS[artifactId];
    if ((artDef?.landType === 'boss' || artDef?.landType === 'finale' || artDef?.landType === 'secret_boss') && state.corral) {
      state.corral.eggs += 1;
      bossEggDrop = true;
    }
    if (artDef?.landType === 'finale') {
      state.finaleCleared = true;
      finaleClearedNow = true;
      state.diary.push('★ GRAND FINALE CLEAR! The Mana Tree blooms eternal across Fa\'Diel!');
    }
    if (artDef?.landType === 'secret_boss') {
      state.superbossCleared = true;
      superbossClearedNow = true;
      state.diary.push('🌟 TRUE MASTER! Vanquished Elazul\'s Shadow in the Jumi Starlight Core!');
    }

    const loot = battleLoot || { gold: 0, materials: {}, essences: {} };
    const goldMult = state.noFutureMode ? 2.0 : 1.0;
    state.gold += Math.round((loot.gold || 0) * goldMult);
    if (loot.spiritCoins) state.spiritCoins = (state.spiritCoins || 0) + loot.spiritCoins;
    const levelOutcome = addHeroXp(state, (loot.xp || 25) * (state.noFutureMode ? 1.5 : 1.0));
    for (const [mId, qty] of Object.entries(loot.materials || {})) {
      state.materials[mId] = (state.materials[mId] || 0) + qty;
    }
    for (const [eId, qty] of Object.entries(loot.essences || {})) {
      state.essences[eId] = (state.essences[eId] || 0) + qty + (state.noFutureMode ? 1 : 0);
    }
    if (!state.forgeMaterials) state.forgeMaterials = { iron: 2, dior_wood: 1, mythril: 0, lorimar_iron: 0, dragonbone: 0 };
    for (const [fmId, qty] of Object.entries(loot.forgeMaterials || {})) {
      state.forgeMaterials[fmId] = (state.forgeMaterials[fmId] || 0) + qty;
    }
    if (!state.spiritEssences) state.spiritEssences = emptySpirits();
    for (const [spId, qty] of Object.entries(loot.spiritEssences || {})) {
      state.spiritEssences[spId] = (state.spiritEssences[spId] || 0) + qty;
    }

    const quest = getActiveQuestForLand(state, artifactId);
    let awardedArtifact = null;
    if (quest) {
      state.activeQuests = state.activeQuests.filter((id) => id !== quest.id);
      state.completedQuests.push(quest.id);
      state.gold += quest.rewards.gold || 0;
      for (const [mId, qty] of Object.entries(quest.rewards.materials || {})) {
        state.materials[mId] = (state.materials[mId] || 0) + qty;
      }
      for (const [eId, qty] of Object.entries(quest.rewards.essences || {})) {
        state.essences[eId] = (state.essences[eId] || 0) + qty;
      }
      if (
        quest.rewards.artifactId &&
        !state.placedArtifacts[quest.rewards.artifactId] &&
        !state.inventoryArtifacts.includes(quest.rewards.artifactId)
      ) {
        state.inventoryArtifacts.push(quest.rewards.artifactId);
        awardedArtifact = Schemas.ARTIFACTS[quest.rewards.artifactId];
      }
      state.diary.push(
        `Completed "${quest.title}"! ${awardedArtifact ? 'Earned Artifact: ' + awardedArtifact.name + '!' : 'Earned legendary spoils!'}`
      );
    }
    return { questCompleted: quest, awardedArtifact, bossEggDrop, finaleCleared: finaleClearedNow, superbossCleared: superbossClearedNow, levelOutcome };
  }

  function restAtHome(state) {
    state.hero.hp = state.hero.maxHp;
    advanceManaDay(state);
    return state.hero.hp;
  }

  function temperWeapon(state, materialId, essenceId) {
    const mat = Schemas.MATERIALS[materialId];
    const el = Schemas.ELEMENT_META[essenceId];
    if (!mat || !el) return { ok: false, reason: 'Invalid material or essence.' };
    if ((state.materials[materialId] || 0) < 1) return { ok: false, reason: `Need 1 ${mat.name}.` };
    if ((state.essences[essenceId] || 0) < 1) return { ok: false, reason: `Need 1 ${el.label} Essence.` };

    state.materials[materialId] -= 1;
    state.essences[essenceId] -= 1;
    const w = state.hero.weapon;
    const wc = Schemas.WEAPON_CLASSES[w.classId] || Schemas.WEAPON_CLASSES.sword;
    w.temperBonusAtk = (w.temperBonusAtk || 0) + mat.atkBonus;
    w.temperLevel += 1;
    w.infusedElement = essenceId;
    w.history.push(`${mat.name} + ${el.label}`);
    if (!w.customName) w.name = `${el.label} ${wc.name} +${w.temperLevel}`;
    if (!state.errandStats) state.errandStats = { kills: 0, combo: 0, craft: 0, spirits: 0 };
    state.errandStats.craft = (state.errandStats.craft || 0) + 1;
    state.diary.push(`Tempered ${w.name} using ${mat.name} & ${el.label} Essence!`);
    return { ok: true, weapon: w };
  }

  function _warnSave(msg, detail) {
    if (typeof console !== 'undefined' && typeof console.warn === 'function') {
      if (detail !== undefined) console.warn(`[Fa'Diel Save] ${msg}`, detail);
      else console.warn(`[Fa'Diel Save] ${msg}`);
    }
  }

  /**
   * Milestone 4: Versioned Save Serialization.
   * Captures schemaVersion, savedAt timestamp, placed Artifacts & 8-Spirit Mana grid,
   * Hero stats/level/Lucre, Abilities & ST Deck, forged/tempered weapon & armor,
   * Companion stats & stance, completed quests, Cactus Diary, and feel settings.
   */
  function serializeGameState(state) {
    if (!state || typeof state !== 'object') {
      throw new Error('Cannot serialize invalid game state');
    }
    const payload = {
      ...state,
      schemaVersion: SAVE_SCHEMA_VERSION,
      savedAt: new Date().toISOString(),
    };
    return JSON.stringify(payload);
  }

  /**
   * Milestone 4: Versioned Save Deserialization & Graceful Recovery.
   * Never crashes on corrupted, truncated, or outdated payloads.
   * Returns { ok, state, recovered, migrated, fromVersion, reason }.
   */
  function deserializeGameState(raw, options) {
    const opts = options || {};
    const fallback = (reason) => {
      if (!opts.silent) _warnSave(`Falling back to fresh Adventure state: ${reason}`);
      return {
        ok: false,
        recovered: true,
        migrated: false,
        fromVersion: null,
        reason,
        state: createInitialGameState(),
      };
    };

    try {
      if (raw === null || raw === undefined || raw === '') {
        return fallback('Empty save payload');
      }
      const parsed = typeof raw === 'string' ? JSON.parse(raw) : JSON.parse(JSON.stringify(raw));
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
        return fallback('Save payload is not an object');
      }
      if (!Array.isArray(parsed.grid) || parsed.grid.length !== GRID_SIZE) {
        return fallback('Missing or corrupted 6x6 world grid');
      }
      for (let r = 0; r < GRID_SIZE; r++) {
        if (!Array.isArray(parsed.grid[r]) || parsed.grid[r].length !== GRID_SIZE) {
          return fallback(`Corrupted grid row ${r}`);
        }
        for (let c = 0; c < GRID_SIZE; c++) {
          const tile = parsed.grid[r][c];
          if (!tile || typeof tile !== 'object') {
            return fallback(`Corrupted tile at (${c},${r})`);
          }
          if (tile.col === undefined) tile.col = c;
          if (tile.row === undefined) tile.row = r;
          if (tile.artifactId === undefined) tile.artifactId = null;
          if (tile.cleared === undefined) tile.cleared = false;
          if (!tile.mana || typeof tile.mana !== 'object') tile.mana = emptyMana();
          if (!tile.spirits || typeof tile.spirits !== 'object') tile.spirits = emptySpirits();
          if (!tile.modifiers || typeof tile.modifiers !== 'object') {
            tile.modifiers = {
              dominantElement: 'light', dominantSpirit: 'wisp', totalMana: 0, totalSpiritMana: 0,
              distanceFromHome: 0, enemyLevel: 1, enemyHpMult: 1.0, enemyAtkMult: 1.0,
              aggressionMult: 1.0, lootBonusPct: 0, rareDropBonusPct: 0, dangerTier: 1,
            };
          }
        }
      }

      const rawSchemaVer = typeof parsed.schemaVersion === 'number'
        ? parsed.schemaVersion
        : (typeof parsed.version === 'number' ? 1 : 0);
      let migrated = false;

      if (rawSchemaVer > SAVE_SCHEMA_VERSION) {
        return fallback(`Unsupported future schemaVersion ${rawSchemaVer} (current: ${SAVE_SCHEMA_VERSION})`);
      }
      if (rawSchemaVer < SAVE_SCHEMA_VERSION) {
        migrated = true;
        if (!opts.silent) {
          _warnSave(`Migrating save from schema v${rawSchemaVer} to v${SAVE_SCHEMA_VERSION}.`);
        }
      }

      const defaults = createInitialGameState();
      if (!parsed.placedArtifacts || typeof parsed.placedArtifacts !== 'object') parsed.placedArtifacts = {};
      if (!Array.isArray(parsed.inventoryArtifacts)) parsed.inventoryArtifacts = defaults.inventoryArtifacts.slice();
      if (!Array.isArray(parsed.activeQuests)) parsed.activeQuests = [];
      if (!Array.isArray(parsed.completedQuests)) parsed.completedQuests = [];
      if (typeof parsed.gold !== 'number' || !Number.isFinite(parsed.gold)) parsed.gold = defaults.gold;
      if (!parsed.materials || typeof parsed.materials !== 'object') parsed.materials = { ...defaults.materials };
      if (!parsed.essences || typeof parsed.essences !== 'object') parsed.essences = { ...defaults.essences };
      if (!Array.isArray(parsed.diary)) parsed.diary = defaults.diary.slice();
      if (!parsed.hero || typeof parsed.hero !== 'object') parsed.hero = defaults.hero;
      if (!parsed.hero.weapon || typeof parsed.hero.weapon !== 'object') parsed.hero.weapon = defaults.hero.weapon;
      if (!Array.isArray(parsed.hero.weapon.mysticCards)) parsed.hero.weapon.mysticCards = [];
      if (!Array.isArray(parsed.hero.weapon.history)) parsed.hero.weapon.history = [];
      if (typeof parsed.hero.maxHp !== 'number' || parsed.hero.maxHp <= 0) parsed.hero.maxHp = defaults.hero.maxHp;
      if (typeof parsed.hero.hp !== 'number' || parsed.hero.hp < 0) parsed.hero.hp = parsed.hero.maxHp;
      if (!parsed.hero.name) parsed.hero.name = defaults.hero.name;
      if (!parsed.hero.activeInstrument) parsed.hero.activeInstrument = 'harp';

      if (!parsed.orchard) parsed.orchard = { ripeness: 100, produce: 2 };
      if (!parsed.corral) {
        parsed.corral = { ...defaults.corral };
      }
      if (!['assault', 'support', 'guard'].includes(parsed.corral.companionStance)) {
        parsed.corral.companionStance = 'assault';
      }
      if (!parsed.golem) parsed.golem = { built: false, tier: 1, logic: 'striker', customGolemName: '' };
      if (parsed.golem.customGolemName === undefined) parsed.golem.customGolemName = '';
      if (parsed.corral && parsed.corral.evolved === undefined) parsed.corral.evolved = false;
      if (parsed.corral && parsed.corral.petBond === undefined) parsed.corral.petBond = 1;
      if (parsed.corral && parsed.corral.customPetName === undefined) parsed.corral.customPetName = '';
      if (parsed.prestigeLoop === undefined) parsed.prestigeLoop = 0;
      if (parsed.materials) {
        if (parsed.materials.star_quartz === undefined) parsed.materials.star_quartz = 0;
        if (parsed.materials.clockwork_gear === undefined) parsed.materials.clockwork_gear = 0;
        if (parsed.materials.astral_gem === undefined) parsed.materials.astral_gem = 0;
      }
      if (parsed.noFutureMode === undefined) parsed.noFutureMode = false;
      if (parsed.coopEnabled === undefined) parsed.coopEnabled = false;
      if (parsed.finaleCleared === undefined) parsed.finaleCleared = false;
      if (parsed.superbossCleared === undefined) parsed.superbossCleared = false;
      if (parsed.bossRushClears === undefined) parsed.bossRushClears = 0;
      if (parsed.bossRushBestTime === undefined) parsed.bossRushBestTime = null;
      if (parsed.endlessBestFloor === undefined) parsed.endlessBestFloor = 0;
      if (parsed.bestComboEver === undefined) parsed.bestComboEver = 0;
      if (parsed.spiritCoins === undefined) parsed.spiritCoins = 1;
      if (!parsed.spiritBlessings) parsed.spiritBlessings = { blessing_vigor: 0, blessing_might: 0, blessing_fortune: 0 };
      if (!parsed.constellation) parsed.constellation = {};
      if (!Array.isArray(parsed.challengeSeals)) parsed.challengeSeals = [];
      if (!parsed.weaponMastery) parsed.weaponMastery = { sword: 0, spear: 0, hammer: 0, bow: 0, gloves: 0, staff: 0 };
      if (!parsed.errandStats) parsed.errandStats = { kills: 0, combo: 0, craft: 0, spirits: 0 };
      if (!parsed.combatFeats) parsed.combatFeats = { shadowsteps: 0, airJuggles: 0, propsSmashed: 0 };
      if (!Array.isArray(parsed.claimedErrands)) parsed.claimedErrands = [];
      if (!Array.isArray(parsed.cactusTalesTold)) parsed.cactusTalesTold = [];
      if (!Array.isArray(parsed.achievements)) parsed.achievements = [];
      if (parsed.hero && !parsed.hero.outfitId) parsed.hero.outfitId = 'classic';
      if (parsed.hero && !parsed.hero.level) parsed.hero.level = 1;
      if (parsed.hero && parsed.hero.xp === undefined) parsed.hero.xp = 0;
      if (!Array.isArray(parsed.activeResonances)) parsed.activeResonances = [];
      if (!Array.isArray(parsed.unlockedRelics)) parsed.unlockedRelics = [];
      if (parsed.lastFestivalDay === undefined) parsed.lastFestivalDay = -1;
      if (!parsed.loadoutPresets) parsed.loadoutPresets = { A: null, B: null };
      if (!parsed.bestiary) parsed.bestiary = {};
      if (!Array.isArray(parsed.claimedBestiary)) parsed.claimedBestiary = [];
      if (parsed.hero && parsed.hero.relicId === undefined) parsed.hero.relicId = null;
      if (parsed.hero && !Array.isArray(parsed.hero.abilitySlots)) parsed.hero.abilitySlots = ['lunge', 'backflip', 'guard', 'jump'];
      if (parsed.hero && !parsed.hero.abilityUses) {
        parsed.hero.abilityUses = { lunge: 0, backflip: 0, guard: 0, jump: 0, roll: 0, grapple: 0, counter: 0, double_jump: 0, spin: 0 };
      } else if (parsed.hero && parsed.hero.abilityUses) {
        for (const abId of Object.keys(Schemas.EQUIPABLE_ABILITIES || {})) {
          if (parsed.hero.abilityUses[abId] === undefined) parsed.hero.abilityUses[abId] = 0;
        }
      }
      if (parsed.hero && !Array.isArray(parsed.hero.unlockedSTs)) parsed.hero.unlockedSTs = [];
      if (parsed.hero && !Array.isArray(parsed.hero.stSlots)) parsed.hero.stSlots = [null, null, null, null];
      if (parsed.hero && parsed.hero.activeSTSlot === undefined) parsed.hero.activeSTSlot = 0;
      if (parsed.hero && parsed.hero.activeSTId === undefined) parsed.hero.activeSTId = null;
      if (parsed.hero && parsed.hero.weapon) {
        if (!parsed.hero.weapon.materialId) parsed.hero.weapon.materialId = 'iron';
        if (!parsed.hero.weapon.spiritInfusions) parsed.hero.weapon.spiritInfusions = emptySpirits();
      }
      if (parsed.hero && !parsed.hero.armor) {
        parsed.hero.armor = {
          name: 'Traveler Tunic', materialId: 'iron', baseDef: 2, temperBonusDef: 0, hpBonus: 0,
          forgeLevel: 0, spiritInfusions: emptySpirits(), resistances: emptyMana(), history: [],
        };
      }
      if (!parsed.forgeMaterials) parsed.forgeMaterials = { iron: 2, dior_wood: 1, mythril: 0, lorimar_iron: 0, dragonbone: 0 };
      if (!parsed.spiritEssences) parsed.spiritEssences = { wisp: 1, shade: 0, dryad: 1, aura: 0, sala: 1, gnome: 0, jinn: 0, undine: 0 };
      if (!parsed.feelSettings) parsed.feelSettings = { shakeIntensity: 'normal', reducedFlash: false };

      parsed.schemaVersion = SAVE_SCHEMA_VERSION;
      recalculateMana(parsed);
      evaluateResonances(parsed);
      return {
        ok: true,
        recovered: false,
        migrated,
        fromVersion: rawSchemaVer,
        reason: null,
        state: parsed,
      };
    } catch (err) {
      return fallback(`Corrupted JSON (${err && err.message ? err.message : 'parse error'})`);
    }
  }

  function serializeState(state) {
    return serializeGameState(state);
  }

  function deserializeState(jsonStr) {
    const res = deserializeGameState(jsonStr);
    return res.ok ? res.state : null;
  }

  /** Step 15: Preview Land-Make Resonances & Mana Radiation before placing an Artifact */
  function previewArtifactPlacement(state, artifactId, col, row) {
    const check = canPlaceArtifact(state, artifactId, col, row);
    if (!check.ok) return { ok: false, reason: check.reason, resonances: [], radiationSummary: '' };
    const art = Schemas.ARTIFACTS[artifactId];
    if (!art) return { ok: false, reason: 'Unknown artifact.', resonances: [], radiationSummary: '' };

    const neighborArtIds = new Set(
      getNeighbors(col, row)
        .map((nb) => state.grid[nb.row][nb.col].artifactId)
        .filter(Boolean)
    );
    const resonances = [];
    for (const res of Schemas.WORLD_RESONANCES) {
      if ((state.activeResonances || []).includes(res.id)) continue;
      const connectsAsAnchor = res.anchor === artifactId && res.partners.some((p) => neighborArtIds.has(p));
      const connectsAsPartner = res.partners.includes(artifactId) && neighborArtIds.has(res.anchor);
      if (connectsAsAnchor || connectsAsPartner) {
        resonances.push(res);
      }
    }
    const radPairs = Object.entries(art.radiation || {}).map(([elId, amt]) => {
      const m = Schemas.ELEMENT_META[elId];
      return `${m.icon}+${amt} ${m.label}`;
    });
    const projectedMana = Object.values(art.baseMana || {}).reduce((a, b) => a + b, 0) +
      ((state.grid[row][col].modifiers && state.grid[row][col].modifiers.totalMana) || 0);
    return {
      ok: true,
      artifact: art,
      resonances,
      radiationSummary: radPairs.join(' · '),
      distanceScaling: WorldScaling.previewDistanceScaling(state.placedArtifacts, col, row, projectedMana),
    };
  }

  /** Step 15: Tell Lil' Sprout ("Li'l Cactus") about a completed episode for a custom poem + reward! */
  function tellCactusTale(state) {
    if (!Array.isArray(state.cactusTalesTold)) state.cactusTalesTold = [];
    const untoldId = (state.completedQuests || []).find((qId) => !state.cactusTalesTold.includes(qId));
    if (!untoldId) {
      const count = state.cactusTalesTold.length;
      const total = Object.keys(Schemas.CACTUS_POEMS || {}).length;
      return {
        ok: false,
        count,
        total,
        reason:
          count === 0
            ? 'Clear a Land Quest first, then return to share the tale with Lil\' Sprout!'
            : `Lil' Sprout already penned all ${count} of your cleared tales! Clear another Land Episode to inspire a new Leaf!`,
      };
    }
    const poem = (Schemas.CACTUS_POEMS && Schemas.CACTUS_POEMS[untoldId]) || {
      title: `Leaf #${state.cactusTalesTold.length + 1}`,
      lines: 'Hero swung a shiny sword across the painted hill!\nLil\' Sprout cheered so hard my flowerpot stood still!',
    };
    state.cactusTalesTold.push(untoldId);
    state.gold += 20;
    state.orchard.produce += 1;
    state.diary.push(`🌵 ${poem.title}: "${poem.lines.replace('\n', ' ')}" (+20g & +1 Fruit)`);
    return {
      ok: true,
      questId: untoldId,
      poem,
      count: state.cactusTalesTold.length,
      total: Object.keys(Schemas.CACTUS_POEMS || {}).length,
    };
  }

  /** Step 17: Reshape Your Realm — Lift a placed Land back into your Satchel (30g) to optimize World Resonances! */
  function relocateArtifact(state, artifactId) {
    if (artifactId === 'mailbox') return { ok: false, reason: 'Home Treehouse is rooted forever as your realm anchor!' };
    const pos = state.placedArtifacts && state.placedArtifacts[artifactId];
    if (!pos) return { ok: false, reason: 'That Land is not currently placed on the map.' };
    if (state.gold < 30) return { ok: false, reason: 'Need 30g for a Cartographer Relocation Scroll!' };

    const tile = state.grid[pos.row][pos.col];
    if (!Array.isArray(state.clearedLands)) state.clearedLands = [];
    if (tile.cleared && !state.clearedLands.includes(artifactId)) {
      state.clearedLands.push(artifactId);
    }
    state.gold -= 30;
    tile.artifactId = null;
    tile.cleared = false;
    delete state.placedArtifacts[artifactId];
    if (!state.inventoryArtifacts.includes(artifactId)) {
      state.inventoryArtifacts.unshift(artifactId);
    }
    recalculateMana(state);
    evaluateResonances(state);
    const art = Schemas.ARTIFACTS[artifactId];
    state.diary.push(`🗺 Reshaped realm: lifted ${art.name} (${art.landName}) back into Satchel (-30g).`);
    return { ok: true, artifact: art };
  }

  /** Step 17: Exact coordinate pairs of every active adjacent World Resonance for SVG Ley-Line rendering */
  function getActiveResonancePairs(state) {
    const pairs = [];
    const placed = state.placedArtifacts || {};
    for (const res of Schemas.WORLD_RESONANCES) {
      const aPos = placed[res.anchor];
      if (!aPos) continue;
      for (const pId of res.partners) {
        const pPos = placed[pId];
        if (!pPos) continue;
        if (Math.abs(aPos.col - pPos.col) + Math.abs(aPos.row - pPos.row) === 1) {
          pairs.push({ res, from: aPos, to: pPos });
        }
      }
    }
    return pairs;
  }

  /** Step 17: Surplus Elemental Essence Alchemy Bench at Home */
  function brewEssenceAlchemy(state, recipeId) {
    if (recipeId === 'elixir_fruit') {
      if ((state.essences.water || 0) < 1 || (state.essences.earth || 0) < 1) {
        return { ok: false, reason: 'Need 1 Water + 1 Earth Essence to brew Mana Fruit Elixir!' };
      }
      state.essences.water -= 1;
      state.essences.earth -= 1;
      state.orchard.produce = (state.orchard.produce || 0) + 2;
      state.hero.hp = Math.min(state.hero.maxHp, state.hero.hp + 20);
      recordErrandProgress(state, { craft: 1 });
      state.diary.push('🧪 Brewed Dew & Moss Elixir: +2 Orchard Produce & +20 HP!');
      return { ok: true, label: '🧪 Dew & Moss Elixir (+2 Produce & +20 HP)' };
    }
    if (recipeId === 'spirit_charm') {
      if ((state.essences.fire || 0) < 1 || (state.essences.wind || 0) < 1) {
        return { ok: false, reason: 'Need 1 Fire + 1 Wind Essence to forge a Spirit Coin!' };
      }
      state.essences.fire -= 1;
      state.essences.wind -= 1;
      state.spiritCoins = (state.spiritCoins || 0) + 1;
      recordErrandProgress(state, { craft: 1 });
      state.diary.push('✨ Synthesized Ember & Gale Charm: +1 Spirit Coin!');
      return { ok: true, label: '✨ Ember & Gale Charm (+1 Spirit Coin!)' };
    }
    return { ok: false, reason: 'Unknown alchemy recipe.' };
  }

  /** Step 19: 1-Click Smart Loadout Optimizer — equips highest-Mastery/ATK Weapon Class & strongest owned Relic */
  function optimizeHeroLoadout(state) {
    let bestWcId = state.hero.weapon.classId;
    let bestScore = -1;
    for (const wc of Object.values(Schemas.WEAPON_CLASSES)) {
      const mLv = getWeaponMasteryLevel(state, wc.id);
      const score = wc.baseAtk + (mLv - 1) * 2 + (wc.ranged ? 1 : 0);
      if (score > bestScore) {
        bestScore = score;
        bestWcId = wc.id;
      }
    }
    switchWeaponClass(state, bestWcId);
    const owned = state.unlockedRelics || [];
    if (owned.length > 0) {
      let bestRelic = owned[0];
      let bestRScore = -1;
      for (const rId of owned) {
        const r = Schemas.RELICS[rId];
        if (!r) continue;
        const rs = (r.atkBonus || 0) * 3 + (r.hpRegen || 0) * 5 + (r.lootBonus || 0) * 0.25 + ((r.stMult || 1) - 1) * 20;
        if (rs > bestRScore) {
          bestRScore = rs;
          bestRelic = rId;
        }
      }
      state.hero.relicId = bestRelic;
    }
    const eff = getEffectiveHeroStats(state);
    return {
      ok: true,
      weaponClass: eff.weaponClass,
      relic: eff.relic,
      totalAtk: eff.totalAtk,
    };
  }

  /** Step 23: Hero Mana Constellation Skill Tree — 1 Starlight Point per Hero Level (+1 starter point!) */
  function getAvailableStarPoints(state) {
    const total = (state.hero && state.hero.level) || 1;
    const spent = Object.values(state.constellation || {}).reduce((acc, v) => acc + (v || 0), 0);
    return { total, spent, available: Math.max(0, total - spent) };
  }

  function summarizeConstellation(state) {
    const c = state.constellation || {};
    let atkBonus = 0;
    let critBonus = 0;
    let hpBonus = 0;
    let parryBonus = 0;
    let instBonus = 0;
    let stMult = 1.0;
    let allyAtkMult = 1.0;
    let lootBonus = 0;
    let odSecBonus = 0;
    for (const star of Schemas.CONSTELLATION_STARS || []) {
      const rank = c[star.id] || 0;
      if (rank <= 0) continue;
      if (star.atkPerRank) atkBonus += star.atkPerRank * rank;
      if (star.critPerRank) critBonus += star.critPerRank * rank;
      if (star.hpPerRank) hpBonus += star.hpPerRank * rank;
      if (star.parryPerRank) parryBonus += star.parryPerRank * rank;
      if (star.instPerRank) instBonus += star.instPerRank * rank;
      if (star.stPerRank) stMult += star.stPerRank * rank;
      if (star.allyPerRank) allyAtkMult += star.allyPerRank * rank;
      if (star.lootPerRank) lootBonus += star.lootPerRank * rank;
      if (star.odSecPerRank) odSecBonus += star.odSecPerRank * rank;
    }
    return { atkBonus, critBonus, hpBonus, parryBonus, instBonus, stMult, allyAtkMult, lootBonus, odSecBonus };
  }

  function allocateConstellationStar(state, starId) {
    const star = (Schemas.CONSTELLATION_STARS || []).find((s) => s.id === starId);
    if (!star) return { ok: false, reason: 'Unknown Constellation star.' };
    if (!state.constellation) state.constellation = {};
    const cur = state.constellation[starId] || 0;
    if (cur >= star.maxRank) return { ok: false, reason: `${star.name} is already MAX Rank (${star.maxRank}/${star.maxRank})!` };
    const pts = getAvailableStarPoints(state);
    if (pts.available < 1) return { ok: false, reason: 'No Starlight Points available! Level up in battle to earn more.' };
    state.constellation[starId] = cur + 1;
    if (star.hpPerRank) {
      state.hero.maxHp += star.hpPerRank;
      state.hero.hp += star.hpPerRank;
    }
    state.diary.push(`🌌 Awakened Constellation Star: ${star.icon} ${star.name} Rank ${cur + 1}/${star.maxRank}!`);
    return { ok: true, star, rank: cur + 1 };
  }

  function respecConstellation(state) {
    const oldCon = summarizeConstellation(state);
    if (oldCon.hpBonus > 0) {
      state.hero.maxHp = Math.max(80, state.hero.maxHp - oldCon.hpBonus);
      state.hero.hp = Math.min(state.hero.hp, state.hero.maxHp);
    }
    state.constellation = {};
    return { ok: true, points: getAvailableStarPoints(state).available };
  }

  /** Step 24: Toggle optional Risk-Reward Storybook Challenge Seals */
  function toggleChallengeSeal(state, sealId) {
    const seal = (Schemas.CHALLENGE_SEALS || []).find((s) => s.id === sealId);
    if (!seal) return { ok: false, reason: 'Unknown Challenge Seal.' };
    if (!Array.isArray(state.challengeSeals)) state.challengeSeals = [];
    const idx = state.challengeSeals.indexOf(sealId);
    let enabled = false;
    if (idx >= 0) {
      state.challengeSeals.splice(idx, 1);
    } else {
      state.challengeSeals.push(sealId);
      enabled = true;
    }
    return { ok: true, seal, enabled, count: state.challengeSeals.length };
  }

  function summarizeChallengeSeals(state) {
    const active = Array.isArray(state.challengeSeals) ? state.challengeSeals : [];
    let goldBonusPct = 0;
    let xpBonusPct = 0;
    for (const id of active) {
      const s = (Schemas.CHALLENGE_SEALS || []).find((x) => x.id === id);
      if (s) {
        goldBonusPct += s.goldBonusPct || 0;
        xpBonusPct += s.xpBonusPct || 0;
      }
    }
    return { active, count: active.length, goldBonusPct, xpBonusPct };
  }

  /** Step 27: Bestiary Mastery Scholar Bounties (5 kills regular / 1 kill Boss -> +40g & permanent +1 ATK!) */
  function claimBestiaryBounty(state, enemyId) {
    const def = Schemas.ENEMIES && Schemas.ENEMIES[enemyId];
    if (!def || def.isDummy) return { ok: false, reason: 'Invalid Bestiary entry.' };
    if (!Array.isArray(state.claimedBestiary)) state.claimedBestiary = [];
    if (state.claimedBestiary.includes(enemyId)) return { ok: false, reason: 'Scholar Bounty already claimed!' };
    const req = def.isBoss ? 1 : 5;
    const kills = (state.bestiary && state.bestiary[enemyId]) || 0;
    if (kills < req) return { ok: false, reason: `Defeat ${req - kills} more ${def.name} (${kills}/${req}) to master!` };
    state.claimedBestiary.push(enemyId);
    state.gold += 40;
    state.diary.push(`📘 Mastered Bestiary Entry: ${def.name} (+40g & permanent +1 ATK)!`);
    return { ok: true, enemy: def, totalMastered: state.claimedBestiary.length };
  }

  /** Step 28: Claim Free Mana Holy Day Town Festival Gift Box (once per Mana Holy Day cycle!) */
  function claimFestivalGift(state) {
    const day = getManaDay(state);
    if (day.id !== 'mana_holy') {
      return { ok: false, reason: `Next Town Festival is on ✨ Mana Holy Day (Today: ${day.icon} ${day.name}). Rest by the Hearth to advance days!` };
    }
    const cycleStamp = state.daysPassed || 0;
    if (state.lastFestivalDay === cycleStamp) {
      return { ok: false, reason: 'You already opened today\'s Mana Holy Festival Gift Box!' };
    }
    state.lastFestivalDay = cycleStamp;
    const bonusEl = Schemas.ELEMENTS[cycleStamp % Schemas.ELEMENTS.length];
    state.gold += 35;
    state.orchard.produce = (state.orchard.produce || 0) + 1;
    state.essences[bonusEl] = (state.essences[bonusEl] || 0) + 1;
    const em = Schemas.ELEMENT_META[bonusEl];
    state.diary.push(`🎉 Celebrated Mana Holy Festival at Home: +35g, +1 Fruit & +1 ${em.label} Essence!`);
    return { ok: true, elementMeta: em };
  }

  /** Step 29: Save & 1-Click Apply Custom Hero Loadout Presets (Slot A / Slot B) */
  function saveLoadoutPreset(state, slotId) {
    if (slotId !== 'A' && slotId !== 'B') return { ok: false, reason: 'Invalid Loadout Slot.' };
    if (!state.loadoutPresets) state.loadoutPresets = { A: null, B: null };
    const wc = Schemas.WEAPON_CLASSES[state.hero.weapon.classId] || Schemas.WEAPON_CLASSES.sword;
    const preset = {
      weaponClassId: wc.id,
      instrumentId: state.hero.activeInstrument || 'harp',
      relicId: state.hero.relicId || null,
      petSpecies: (state.corral && state.corral.activeSpecies) || 'rabite',
      golemLogic: (state.golem && state.golem.logic) || 'striker',
      label: `${wc.icon} ${wc.name.split(' ')[0]}`,
    };
    state.loadoutPresets[slotId] = preset;
    return { ok: true, slotId, preset };
  }

  function applyLoadoutPreset(state, slotId) {
    if (slotId !== 'A' && slotId !== 'B') return { ok: false, reason: 'Invalid Loadout Slot.' };
    const preset = state.loadoutPresets && state.loadoutPresets[slotId];
    if (!preset) return { ok: false, reason: `Loadout ${slotId} is empty — click Save ${slotId} first!` };
    if (Schemas.WEAPON_CLASSES[preset.weaponClassId]) {
      switchWeaponClass(state, preset.weaponClassId);
    }
    if (Schemas.INSTRUMENTS[preset.instrumentId]) {
      selectInstrument(state, preset.instrumentId);
    }
    if (preset.relicId && (state.unlockedRelics || []).includes(preset.relicId)) {
      state.hero.relicId = preset.relicId;
    } else if (!preset.relicId) {
      state.hero.relicId = null;
    }
    if (state.corral && preset.petSpecies && (state.corral.unlockedSpecies || []).includes(preset.petSpecies)) {
      state.corral.activeSpecies = preset.petSpecies;
    }
    if (state.golem && preset.golemLogic && Schemas.GOLEM_LOGIC[preset.golemLogic]) {
      state.golem.logic = preset.golemLogic;
    }
    return { ok: true, slotId, preset, stats: getEffectiveHeroStats(state) };
  }

  const api = {
    GRID_SIZE,
    createInitialGameState,
    getNeighbors,
    getDistanceFromHome,
    getManaDay,
    advanceManaDay,
    harvestOrchard,
    feedPet,
    hatchOrSwapPet,
    evolvePet,
    renamePet,
    startNewGamePlus,
    buildOrUpgradeGolem,
    cycleGolemLogic,
    renameGolem,
    getActiveForgeSynergies,
    buyShopItem,
    summarizeCardBonuses,
    summarizeResonances,
    summarizeSpiritBlessings,
    getAvailableStarPoints,
    summarizeConstellation,
    allocateConstellationStar,
    respecConstellation,
    toggleChallengeSeal,
    summarizeChallengeSeals,
    claimSpiritBlessing,
    getWeaponMasteryLevel,
    addWeaponMasteryXp,
    getXpForNextLevel,
    addHeroXp,
    cycleHeroOutfit,
    renameHero,
    renameWeapon,
    recordErrandProgress,
    recordCombatFeats,
    getWeaponAuraTier,
    claimErrand,
    claimAllReadyErrands,
    recordEndlessProgress,
    evaluateResonances,
    getActiveResonancePairs,
    evaluateAchievements,
    toggleNoFutureMode,
    toggleCoopMode,
    craftOrEquipRelic,
    recordBestiaryKills,
    claimBestiaryBounty,
    claimFestivalGift,
    saveLoadoutPreset,
    applyLoadoutPreset,
    completeBossRush,
    getWorldCompletion,
    getEffectiveHeroStats,
    switchWeaponClass,
    cycleWeaponClass,
    selectInstrument,
    cycleInstrument,
    slotMysticCard,
    canPlaceArtifact,
    previewArtifactPlacement,
    relocateArtifact,
    brewEssenceAlchemy,
    optimizeHeroLoadout,
    tellCactusTale,
    recalculateMana,
    evaluateQuests,
    placeArtifact,
    getActiveQuestForLand,
    completeEncounter,
    restAtHome,
    temperWeapon,
    forgeEquipment,
    getWeaponBladeAura,
    summarizeForgedEquipment,
    equipAbilitySlot,
    equipSTSlot,
    setFeelSettings,
    SAVE_SCHEMA_VERSION,
    serializeGameState,
    deserializeGameState,
    serializeState,
    deserializeState,
    exportSaveCode,
    importSaveCode,
  };

  // Also expose versioned serialization helpers directly on Schemas for convenience
  if (Schemas && typeof Schemas === 'object') {
    Schemas.serializeGameState = serializeGameState;
    Schemas.deserializeGameState = deserializeGameState;
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.LOM = root.LOM || {};
    root.LOM.LandMake = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
