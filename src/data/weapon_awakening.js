(function (root) {
  'use strict';

  /**
   * Weapon Awakening Art Trees for Fa'Diel Chronicles.
   * Zero-build UMD/IIFE module — Save Schema v7 compatible (additive backfill).
   *
   * 6 Weapon Classes x 2 Specialization Paths x 3 Tiers = 36 Awakening Nodes:
   *   - Each weapon earns 1 Starter AP + 1 AP per Weapon Mastery level (max 6 AP/weapon)
   *   - Free Path Switching & Free Respec anytime
   *   - Tier-3 nodes unlock signature Evolved 3rd-Hit Combo Finishers in Combat25D
   *   - Cross-Weapon Grand Arms Master Milestones at 6 / 12 / 24 total unlocked nodes
   */

  const WEAPON_IDS = ['sword', 'spear', 'hammer', 'bow', 'gloves', 'staff'];

  const AWAKENING_TREES = {
    sword: {
      classId: 'sword',
      name: 'Storybook Sword',
      icon: '⚔',
      paths: {
        paladin_aegis: {
          id: 'paladin_aegis',
          name: 'Paladin Aegis',
          icon: '🛡',
          color: '#ffe066',
          desc: 'Stalwart knightly stance amplifying Perfect Parries & radiant counter-waves.',
          nodes: [
            { id: 'sword_a1', tier: 1, name: 'Vanguard Stance', desc: '+2 DEF · +0.04s Parry Window', mods: { defBonus: 2, parryWindowBonus: 0.04 } },
            { id: 'sword_a2', tier: 2, name: 'Sanctified Riposte', desc: '+3 ATK · Perfect Parries heal +10 HP', mods: { atkBonus: 3, parryHeal: 10 } },
            {
              id: 'sword_a3',
              tier: 3,
              name: 'Aegis Radiance',
              desc: 'Evolved 3rd-Hit Finisher: Radiant shockwave (+8 HP heal & +20 Boss Stagger)',
              mods: { atkBonus: 2 },
              finisher: { id: 'aegis_radiance', name: 'AEGIS RADIANCE', icon: '🛡', color: '#ffe066', kind: 'aoe_heal_stagger', dmgMult: 1.05, heal: 8, stagger: 20, stGain: 6 },
            },
          ],
        },
        tempest_blade: {
          id: 'tempest_blade',
          name: 'Tempest Blademaster',
          icon: '🌪',
          color: '#72efdd',
          desc: 'Swift wind-carved swordplay fueling rapid ST charge & twin crescent waves.',
          nodes: [
            { id: 'sword_b1', tier: 1, name: 'Gale Footwork', desc: '+8% Move Speed · +4% Crit', mods: { speedBonus: 0.08, critBonus: 0.04 } },
            { id: 'sword_b2', tier: 2, name: 'Cyclone Cadence', desc: '+4 ATK · +12% ST Charge', mods: { atkBonus: 4, stMultBonus: 0.12 } },
            {
              id: 'sword_b3',
              tier: 3,
              name: 'Twin Crescent Gale',
              desc: 'Evolved 3rd-Hit Finisher: Piercing twin wind-crescent blade waves',
              mods: { critBonus: 0.04 },
              finisher: { id: 'twin_crescent_gale', name: 'TWIN CRESCENT GALE', icon: '🌪', color: '#72efdd', kind: 'twin_projectile', dmgMult: 0.95, stGain: 8 },
            },
          ],
        },
      },
    },

    spear: {
      classId: 'spear',
      name: 'Starlight Spear',
      icon: '🔱',
      paths: {
        skyward_dragoon: {
          id: 'skyward_dragoon',
          name: 'Skyward Dragoon',
          icon: '🦅',
          color: '#74c0fc',
          desc: 'Soaring aerial spear mastery multiplying Air-Juggles & meteor slams.',
          nodes: [
            { id: 'spear_a1', tier: 1, name: 'Soaring Vault', desc: '+20% Air-Juggle DMG · +2 ATK', mods: { airJuggleBonus: 0.2, atkBonus: 2 } },
            { id: 'spear_a2', tier: 2, name: 'Cloudstrider', desc: '+10% Move Speed · +6% Crit', mods: { speedBonus: 0.1, critBonus: 0.06 } },
            {
              id: 'spear_a3',
              tier: 3,
              name: 'Meteor Dive',
              desc: 'Evolved 3rd-Hit Finisher: Launches foes skyward & slams with starlight shockwave',
              mods: { atkBonus: 2 },
              finisher: { id: 'meteor_dive', name: 'METEOR DIVE', icon: '☄', color: '#74c0fc', kind: 'launch_aoe', dmgMult: 1.15, stagger: 16 },
            },
          ],
        },
        lancer_skewer: {
          id: 'lancer_skewer',
          name: 'Lancer Skewer',
          icon: '⚡',
          color: '#ffd43b',
          desc: 'Precision Z-lane thrusting amplifying Dash-Strikes & piercing comets.',
          nodes: [
            { id: 'spear_b1', tier: 1, name: 'Needle Point', desc: '+4 ATK · +6% Crit', mods: { atkBonus: 4, critBonus: 0.06 } },
            { id: 'spear_b2', tier: 2, name: 'Momentum Thrust', desc: '+15% ST Charge · +15% Dash-Strike DMG', mods: { stMultBonus: 0.15, dashStrikeBonus: 0.15 } },
            {
              id: 'spear_b3',
              tier: 3,
              name: 'Comet Skewer',
              desc: 'Evolved 3rd-Hit Finisher: Piercing starlight lance beam across the lane',
              mods: { critBonus: 0.04 },
              finisher: { id: 'comet_skewer', name: 'COMET SKEWER', icon: '⚡', color: '#ffd43b', kind: 'pierce_beam', dmgMult: 1.2, stGain: 10 },
            },
          ],
        },
      },
    },

    hammer: {
      classId: 'hammer',
      name: 'Titan Hammer',
      icon: '🔨',
      paths: {
        earthshaker_titan: {
          id: 'earthshaker_titan',
          name: 'Earthshaker Titan',
          icon: '⛰',
          color: '#82c91e',
          desc: 'Colossal Boss Guard-Break specialist shattering shields & armor.',
          nodes: [
            { id: 'hammer_a1', tier: 1, name: 'Granite Grip', desc: '+25% Boss Guard-Break · +2 DEF', mods: { staggerMult: 1.25, defBonus: 2 } },
            { id: 'hammer_a2', tier: 2, name: 'Colossus Frame', desc: '+4 ATK · +18 Max HP', mods: { atkBonus: 4, hpBonus: 18 } },
            {
              id: 'hammer_a3',
              tier: 3,
              name: 'Tectonic Quake',
              desc: 'Evolved 3rd-Hit Finisher: Tremor wave dealing +32 Boss Guard-Break Stagger',
              mods: { defBonus: 2 },
              finisher: { id: 'tectonic_quake', name: 'TECTONIC QUAKE', icon: '⛰', color: '#82c91e', kind: 'aoe_heal_stagger', dmgMult: 1.15, heal: 0, stagger: 32, stGain: 6 },
            },
          ],
        },
        molten_forge: {
          id: 'molten_forge',
          name: 'Molten Forge',
          icon: '🔥',
          color: '#ff6b4a',
          desc: 'Superheated Charged Heavy strikes igniting arenas in cinder blasts.',
          nodes: [
            { id: 'hammer_b1', tier: 1, name: 'Anvil Temper', desc: '+15% Heavy/Charged DMG · +3 ATK', mods: { heavyDmgBonus: 0.15, atkBonus: 3 } },
            { id: 'hammer_b2', tier: 2, name: 'Smelter\'s Fury', desc: '+8% Crit · +12% ST Charge', mods: { critBonus: 0.08, stMultBonus: 0.12 } },
            {
              id: 'hammer_b3',
              tier: 3,
              name: 'Cinder Anvil Slam',
              desc: 'Evolved 3rd-Hit Finisher: Fiery AoE eruption inflicting Burn on all nearby foes',
              mods: { atkBonus: 3 },
              finisher: { id: 'cinder_anvil_slam', name: 'CINDER ANVIL SLAM', icon: '🔥', color: '#ff6b4a', kind: 'burn_nova', dmgMult: 1.25, stagger: 18 },
            },
          ],
        },
      },
    },

    bow: {
      classId: 'bow',
      name: 'Spirit Bow',
      icon: '🏹',
      paths: {
        moonlight_ranger: {
          id: 'moonlight_ranger',
          name: 'Moonlight Ranger',
          icon: '🌙',
          color: '#9be0ff',
          desc: 'Lethal critical precision unleashing triple starlight arrow volleys.',
          nodes: [
            { id: 'bow_a1', tier: 1, name: 'Lunar Sight', desc: '+8% Crit · +6% Move Speed', mods: { critBonus: 0.08, speedBonus: 0.06 } },
            { id: 'bow_a2', tier: 2, name: 'Silver Draw', desc: '+4 ATK · +12% Crit DMG', mods: { atkBonus: 4, critDmgBonus: 0.12 } },
            {
              id: 'bow_a3',
              tier: 3,
              name: 'Triple Starlight Volley',
              desc: 'Evolved 3rd-Hit Finisher: Fires a 3-arrow fan of radiant starlight bolts',
              mods: { critBonus: 0.04 },
              finisher: { id: 'triple_starlight_volley', name: 'TRIPLE STARLIGHT VOLLEY', icon: '🌙', color: '#9be0ff', kind: 'triple_fan', dmgMult: 0.85, stGain: 8 },
            },
          ],
        },
        spirit_marksman: {
          id: 'spirit_marksman',
          name: 'Spirit Marksman',
          icon: '✨',
          color: '#c77dff',
          desc: 'Elemental sniper feeding rapid ST gauge & weakness amplification.',
          nodes: [
            { id: 'bow_b1', tier: 1, name: 'Mana Quiver', desc: '+15% ST Charge · +2 ATK', mods: { stMultBonus: 0.15, atkBonus: 2 } },
            { id: 'bow_b2', tier: 2, name: 'Prism Fletching', desc: '+12% Elemental Weakness · +6% Crit', mods: { weaknessMultBonus: 0.12, critBonus: 0.06 } },
            {
              id: 'bow_b3',
              tier: 3,
              name: 'Piercing Astral Arrow',
              desc: 'Evolved 3rd-Hit Finisher: Piercing astral bolt refunding +12 ST',
              mods: { stMultBonus: 0.1 },
              finisher: { id: 'piercing_astral_arrow', name: 'PIERCING ASTRAL ARROW', icon: '✨', color: '#c77dff', kind: 'pierce_beam', dmgMult: 1.15, stGain: 12 },
            },
          ],
        },
      },
    },

    gloves: {
      classId: 'gloves',
      name: 'Starlight Gloves',
      icon: '🥊',
      paths: {
        cyclone_brawler: {
          id: 'cyclone_brawler',
          name: 'Cyclone Brawler',
          icon: '💨',
          color: '#63e6be',
          desc: 'Relentless high-speed combo flurry tearing through waves with vortexes.',
          nodes: [
            { id: 'gloves_a1', tier: 1, name: 'Lightning Jab', desc: '+10% Move Speed · +5% Crit', mods: { speedBonus: 0.1, critBonus: 0.05 } },
            { id: 'gloves_a2', tier: 2, name: 'Combo Tempo', desc: '+3 ATK · +15% ST Charge', mods: { atkBonus: 3, stMultBonus: 0.15 } },
            {
              id: 'gloves_a3',
              tier: 3,
              name: 'Flurry Vortex',
              desc: 'Evolved 3rd-Hit Finisher: Cyclone burst launching foes & refunding +10 ST',
              mods: { speedBonus: 0.05 },
              finisher: { id: 'flurry_vortex', name: 'FLURRY VORTEX', icon: '💨', color: '#63e6be', kind: 'launch_aoe', dmgMult: 1.15, stagger: 16, stGain: 10 },
            },
          ],
        },
        iron_ki_monk: {
          id: 'iron_ki_monk',
          name: 'Iron Ki Monk',
          icon: '🧘',
          color: '#ffd166',
          desc: 'Disciplined martial vitality blending Guard-Break palms & self-healing.',
          nodes: [
            { id: 'gloves_b1', tier: 1, name: 'Diamond Palm', desc: '+3 DEF · +20% Boss Guard-Break', mods: { defBonus: 3, staggerMult: 1.2 } },
            { id: 'gloves_b2', tier: 2, name: 'Inner Meridian', desc: '+4 ATK · +15 Max HP', mods: { atkBonus: 4, hpBonus: 15 } },
            {
              id: 'gloves_b3',
              tier: 3,
              name: 'Healing Palm Surge',
              desc: 'Evolved 3rd-Hit Finisher: Ki shockwave restoring +12 HP & +22 Stagger',
              mods: { hpBonus: 10 },
              finisher: { id: 'healing_palm_surge', name: 'HEALING PALM SURGE', icon: '🧘', color: '#ffd166', kind: 'aoe_heal_stagger', dmgMult: 1.05, heal: 12, stagger: 22, stGain: 6 },
            },
          ],
        },
      },
    },

    staff: {
      classId: 'staff',
      name: 'Mana Staff',
      icon: '🪄',
      paths: {
        astral_archmage: {
          id: 'astral_archmage',
          name: 'Astral Archmage',
          icon: '🌌',
          color: '#b197fc',
          desc: 'High-potency elemental sorcery detonating arcane nova orbs.',
          nodes: [
            { id: 'staff_a1', tier: 1, name: 'Arcane Focus', desc: '+15% Elemental Weakness · +3 ATK', mods: { weaknessMultBonus: 0.15, atkBonus: 3 } },
            { id: 'staff_a2', tier: 2, name: 'Starlight Conduit', desc: '+8% Crit · +12% ST Charge', mods: { critBonus: 0.08, stMultBonus: 0.12 } },
            {
              id: 'staff_a3',
              tier: 3,
              name: 'Nova Orb',
              desc: 'Evolved 3rd-Hit Finisher: Arcane orb detonating in a wide elemental nova',
              mods: { atkBonus: 3 },
              finisher: { id: 'nova_orb', name: 'NOVA ORB', icon: '🌌', color: '#b197fc', kind: 'burn_nova', dmgMult: 1.25, stagger: 18, stGain: 8 },
            },
          ],
        },
        harmonic_cantor: {
          id: 'harmonic_cantor',
          name: 'Harmonic Cantor',
          icon: '🎵',
          color: '#72efdd',
          desc: 'Chamber-music mage empowering Mana Instruments & restorative starlight.',
          nodes: [
            { id: 'staff_b1', tier: 1, name: 'Resonant Chord', desc: '+18 Instrument Power · +15% ST Charge', mods: { instBonus: 18, stMultBonus: 0.15 } },
            { id: 'staff_b2', tier: 2, name: 'Lullaby Aura', desc: '+2 DEF · +0.5 HP/s Regen', mods: { defBonus: 2, hpRegen: 0.5 } },
            {
              id: 'staff_b3',
              tier: 3,
              name: 'Starlight Mend',
              desc: 'Evolved 3rd-Hit Finisher: Harmonic wave restoring +10 HP & +12 ST',
              mods: { instBonus: 10 },
              finisher: { id: 'starlight_mend', name: 'STARLIGHT MEND', icon: '🎵', color: '#72efdd', kind: 'aoe_heal_stagger', dmgMult: 0.95, heal: 10, stagger: 12, stGain: 12 },
            },
          ],
        },
      },
    },
  };

  const GRAND_ARMS_MILESTONES = [
    {
      id: 'arms_disciple',
      threshold: 6,
      title: 'Arms Disciple',
      icon: '⚔',
      bonusAtk: 1,
      bonusStMult: 0.05,
      masteryXpBonusPct: 10,
      desc: 'Permanent +1 ATK, +5% ST Charge & +10% Weapon Mastery XP Gain.',
    },
    {
      id: 'blademaster_virtuoso',
      threshold: 12,
      title: 'Blademaster Virtuoso',
      icon: '🌟',
      bonusAtk: 2,
      bonusStMult: 0.1,
      masteryXpBonusPct: 20,
      desc: 'Permanent +2 ATK, +10% ST Charge & +20% Weapon Mastery XP Gain.',
    },
    {
      id: 'grand_arms_sovereign',
      threshold: 24,
      title: 'Grand Arms Sovereign',
      icon: '👑',
      bonusAtk: 3,
      bonusStMult: 0.15,
      masteryXpBonusPct: 30,
      desc: 'Permanent +3 ATK, +15% ST Charge & +30% Weapon Mastery XP Gain.',
    },
  ];

  function createDefaultAwakeningState() {
    const unlocked = {};
    const activePaths = {};
    for (const cid of WEAPON_IDS) {
      unlocked[cid] = [];
      const firstPathId = Object.keys(AWAKENING_TREES[cid].paths)[0];
      activePaths[cid] = firstPathId;
    }
    return {
      unlocked,
      activePaths,
      milestonesClaimed: [],
      totalRespecs: 0,
    };
  }

  function ensureAwakeningState(state) {
    if (!state || typeof state !== 'object') return createDefaultAwakeningState();
    const def = createDefaultAwakeningState();
    if (!state.weaponAwakening || typeof state.weaponAwakening !== 'object') {
      state.weaponAwakening = def;
      return state.weaponAwakening;
    }
    const wa = state.weaponAwakening;
    if (!wa.unlocked || typeof wa.unlocked !== 'object') wa.unlocked = Object.assign({}, def.unlocked);
    if (!wa.activePaths || typeof wa.activePaths !== 'object') wa.activePaths = Object.assign({}, def.activePaths);
    if (!Array.isArray(wa.milestonesClaimed)) wa.milestonesClaimed = [];
    if (typeof wa.totalRespecs !== 'number' || !Number.isFinite(wa.totalRespecs)) wa.totalRespecs = 0;

    for (const cid of WEAPON_IDS) {
      const tree = AWAKENING_TREES[cid];
      const validNodeIds = new Set();
      for (const p of Object.values(tree.paths)) {
        for (const n of p.nodes) validNodeIds.add(n.id);
      }
      const arr = Array.isArray(wa.unlocked[cid]) ? wa.unlocked[cid] : [];
      wa.unlocked[cid] = Array.from(new Set(arr.filter((id) => validNodeIds.has(id))));
      if (!tree.paths[wa.activePaths[cid]]) {
        wa.activePaths[cid] = Object.keys(tree.paths)[0];
      }
    }
    return wa;
  }

  function getWeaponApBudget(masteryLv) {
    const lv = Math.max(1, Math.floor(masteryLv || 1));
    return Math.min(6, 1 + (lv - 1));
  }

  function getTotalUnlockedCount(state) {
    const wa = ensureAwakeningState(state);
    let total = 0;
    for (const cid of WEAPON_IDS) {
      total += (wa.unlocked[cid] || []).length;
    }
    return total;
  }

  function getGrandArmsBonuses(state) {
    const totalUnlocked = getTotalUnlockedCount(state);
    let best = null;
    for (const m of GRAND_ARMS_MILESTONES) {
      if (totalUnlocked >= m.threshold) best = m;
    }
    return {
      totalUnlocked,
      totalNodes: 36,
      tier: best ? GRAND_ARMS_MILESTONES.indexOf(best) + 1 : 0,
      title: best ? best.title : 'Initiate',
      icon: best ? best.icon : '🗡',
      bonusAtk: best ? best.bonusAtk : 0,
      bonusStMult: best ? best.bonusStMult : 0,
      masteryXpBonusPct: best ? best.masteryXpBonusPct : 0,
      nextMilestone: GRAND_ARMS_MILESTONES.find((m) => totalUnlocked < m.threshold) || null,
    };
  }

  function _checkGrandArmsMilestones(state) {
    const wa = ensureAwakeningState(state);
    const total = getTotalUnlockedCount(state);
    const newlyUnlocked = [];
    for (const m of GRAND_ARMS_MILESTONES) {
      if (total >= m.threshold && !wa.milestonesClaimed.includes(m.id)) {
        wa.milestonesClaimed.push(m.id);
        newlyUnlocked.push(m);
        if (Array.isArray(state.diary)) {
          state.diary.push(`${m.icon} GRAND ARMS MILESTONE: "${m.title}" (${m.threshold}/36 Awakening Nodes)! ${m.desc}`);
        }
      }
    }
    return newlyUnlocked;
  }

  function _findNodeInTree(classId, nodeId) {
    const tree = AWAKENING_TREES[classId];
    if (!tree) return null;
    for (const pathObj of Object.values(tree.paths)) {
      const node = pathObj.nodes.find((n) => n.id === nodeId);
      if (node) return { tree, path: pathObj, node };
    }
    return null;
  }

  function unlockNode(state, classId, nodeId, masteryLv) {
    const wa = ensureAwakeningState(state);
    const found = _findNodeInTree(classId, nodeId);
    if (!found) return { ok: false, reason: 'Unknown Weapon Awakening node.' };
    const { path, node } = found;
    const unlockedList = wa.unlocked[classId];
    if (unlockedList.includes(node.id)) return { ok: false, reason: `${node.name} is already awakened!` };

    // Enforce Tier 1 -> 2 -> 3 prerequisite within the same path
    if (node.tier > 1) {
      const prevNode = path.nodes.find((n) => n.tier === node.tier - 1);
      if (prevNode && !unlockedList.includes(prevNode.id)) {
        return { ok: false, reason: `Awaken Tier ${prevNode.tier} (${prevNode.name}) first!` };
      }
    }

    const budget = getWeaponApBudget(masteryLv);
    const remaining = budget - unlockedList.length;
    if (remaining < 1) {
      return { ok: false, reason: `No Awakening Points left for ${found.tree.name} (Raise Weapon Mastery Lv. to earn more AP, or Free Respec!).` };
    }

    unlockedList.push(node.id);
    // Switch active path automatically when unlocking Tier 1 of a path if current path has no unlocked nodes
    const curPathObj = found.tree.paths[wa.activePaths[classId]];
    const curPathCount = curPathObj ? curPathObj.nodes.filter((n) => unlockedList.includes(n.id)).length : 0;
    if (curPathCount === 0 || wa.activePaths[classId] !== path.id && unlockedList.length === 1) {
      wa.activePaths[classId] = path.id;
    }

    const newlyUnlockedMilestones = _checkGrandArmsMilestones(state);
    if (Array.isArray(state.diary)) {
      state.diary.push(`⚡ AWAKENED ${found.tree.icon} ${node.name} (${path.name} T${node.tier}): ${node.desc}!`);
    }
    return {
      ok: true,
      classId,
      path,
      node,
      apRemaining: budget - unlockedList.length,
      newlyUnlockedMilestones,
      profile: getActiveAwakeningProfile(state, classId),
    };
  }

  function setActivePath(state, classId, pathId) {
    const wa = ensureAwakeningState(state);
    const tree = AWAKENING_TREES[classId];
    if (!tree || !tree.paths[pathId]) return { ok: false, reason: 'Invalid Awakening Path.' };
    wa.activePaths[classId] = pathId;
    return { ok: true, classId, path: tree.paths[pathId], profile: getActiveAwakeningProfile(state, classId) };
  }

  function respecWeapon(state, classId) {
    const wa = ensureAwakeningState(state);
    const tree = AWAKENING_TREES[classId];
    if (!tree) return { ok: false, reason: 'Unknown Weapon Class.' };
    const refunded = (wa.unlocked[classId] || []).length;
    wa.unlocked[classId] = [];
    wa.totalRespecs += 1;
    return { ok: true, classId, refunded, profile: getActiveAwakeningProfile(state, classId) };
  }

  function getActiveAwakeningProfile(state, classId) {
    const wa = ensureAwakeningState(state);
    const cid = AWAKENING_TREES[classId] ? classId : 'sword';
    const tree = AWAKENING_TREES[cid];
    const pathId = wa.activePaths[cid] || Object.keys(tree.paths)[0];
    const path = tree.paths[pathId];
    const unlockedSet = new Set(wa.unlocked[cid] || []);
    const grand = getGrandArmsBonuses(state);

    let atkBonus = grand.bonusAtk || 0;
    let defBonus = 0;
    let hpBonus = 0;
    let critBonus = 0;
    let critDmgBonus = 0;
    let stMultBonus = grand.bonusStMult || 0;
    let speedBonus = 0;
    let weaknessMultBonus = 0;
    let parryWindowBonus = 0;
    let parryHeal = 0;
    let instBonus = 0;
    let hpRegen = 0;
    let staggerMult = 1.0;
    let airJuggleBonus = 0;
    let dashStrikeBonus = 0;
    let heavyDmgBonus = 0;
    let activePathUnlocked = 0;
    let evolvedFinisher = null;

    for (const node of path.nodes) {
      if (!unlockedSet.has(node.id)) continue;
      activePathUnlocked += 1;
      const m = node.mods || {};
      atkBonus += m.atkBonus || 0;
      defBonus += m.defBonus || 0;
      hpBonus += m.hpBonus || 0;
      critBonus += m.critBonus || 0;
      critDmgBonus += m.critDmgBonus || 0;
      stMultBonus += m.stMultBonus || 0;
      speedBonus += m.speedBonus || 0;
      weaknessMultBonus += m.weaknessMultBonus || 0;
      parryWindowBonus += m.parryWindowBonus || 0;
      parryHeal += m.parryHeal || 0;
      instBonus += m.instBonus || 0;
      hpRegen += m.hpRegen || 0;
      if (m.staggerMult && m.staggerMult > 1.0) staggerMult *= m.staggerMult;
      airJuggleBonus += m.airJuggleBonus || 0;
      dashStrikeBonus += m.dashStrikeBonus || 0;
      heavyDmgBonus += m.heavyDmgBonus || 0;
      if (node.finisher) evolvedFinisher = node.finisher;
    }

    return {
      classId: cid,
      weaponName: tree.name,
      weaponIcon: tree.icon,
      pathId: path.id,
      pathName: path.name,
      pathIcon: path.icon,
      color: path.color,
      activePathUnlocked,
      hasFinisher: Boolean(evolvedFinisher),
      evolvedFinisher,
      atkBonus,
      defBonus,
      hpBonus,
      critBonus: Number(critBonus.toFixed(3)),
      critDmgBonus: Number(critDmgBonus.toFixed(3)),
      stMultBonus: Number(stMultBonus.toFixed(3)),
      speedBonus: Number(speedBonus.toFixed(3)),
      weaknessMultBonus: Number(weaknessMultBonus.toFixed(3)),
      parryWindowBonus: Number(parryWindowBonus.toFixed(3)),
      parryHeal,
      instBonus,
      hpRegen: Number(hpRegen.toFixed(2)),
      staggerMult: Number(staggerMult.toFixed(3)),
      airJuggleBonus: Number(airJuggleBonus.toFixed(3)),
      dashStrikeBonus: Number(dashStrikeBonus.toFixed(3)),
      heavyDmgBonus: Number(heavyDmgBonus.toFixed(3)),
      grandArms: grand,
    };
  }

  function snapshotActivePaths(state) {
    const wa = ensureAwakeningState(state);
    return Object.assign({}, wa.activePaths);
  }

  function restoreActivePaths(state, saved) {
    const wa = ensureAwakeningState(state);
    if (!saved || typeof saved !== 'object') return false;
    for (const cid of WEAPON_IDS) {
      if (saved[cid] && AWAKENING_TREES[cid].paths[saved[cid]]) {
        wa.activePaths[cid] = saved[cid];
      }
    }
    return true;
  }

  function summarizeAwakening(state, getMasteryLvFn) {
    const wa = ensureAwakeningState(state);
    const grand = getGrandArmsBonuses(state);
    const weapons = {};
    for (const cid of WEAPON_IDS) {
      const tree = AWAKENING_TREES[cid];
      const masteryLv = typeof getMasteryLvFn === 'function' ? getMasteryLvFn(state, cid) : 1;
      const budget = getWeaponApBudget(masteryLv);
      const spent = (wa.unlocked[cid] || []).length;
      weapons[cid] = {
        classId: cid,
        name: tree.name,
        icon: tree.icon,
        masteryLv,
        apBudget: budget,
        apSpent: spent,
        apRemaining: Math.max(0, budget - spent),
        activePathId: wa.activePaths[cid],
        unlockedIds: (wa.unlocked[cid] || []).slice(),
        paths: Object.values(tree.paths).map((p) => ({
          ...p,
          active: wa.activePaths[cid] === p.id,
          nodes: p.nodes.map((n) => ({
            ...n,
            unlocked: (wa.unlocked[cid] || []).includes(n.id),
          })),
        })),
        profile: getActiveAwakeningProfile(state, cid),
      };
    }
    return {
      weapons,
      grandArms: grand,
      milestones: GRAND_ARMS_MILESTONES.map((m) =>
        Object.assign({}, m, { unlocked: grand.totalUnlocked >= m.threshold })
      ),
      totalRespecs: wa.totalRespecs,
    };
  }

  const api = {
    WEAPON_IDS,
    AWAKENING_TREES,
    GRAND_ARMS_MILESTONES,
    createDefaultAwakeningState,
    ensureAwakeningState,
    getWeaponApBudget,
    getTotalUnlockedCount,
    getGrandArmsBonuses,
    unlockNode,
    setActivePath,
    respecWeapon,
    getActiveAwakeningProfile,
    snapshotActivePaths,
    restoreActivePaths,
    summarizeAwakening,
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.LOM = root.LOM || {};
    root.LOM.WeaponAwakening = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
