/**
 * Story Guest Bond Parlor & Awakened EX Dual-Unite Arts.
 * - 8 Bespoke 2-Choice Heart-to-Heart Storybook Vignettes (1:1 parity with all 8 Story Guests in story_guests.js)
 * - Completing a Guest's Heart-to-Heart awards Bond XP (+45), a Personality Keepsake Motto, Lucre Gift (+80g),
 *   and awakens their EX Dual-Unite Art (+35% DMG, +10 Boss Stagger, custom 2.5D Watercolor VFX & 10s Party Encore Buff!)
 * - 3 Permanent Fellowship Milestones (2 / 5 / 8 Heart-to-Hearts completed)
 * - Interactive Hearth Tea-Table SVG Diorama + Quick-Invite & Quick-Gift + Save Schema v7 support
 */
(function (root) {
  'use strict';

  const HEART_TO_HEARTS = [
    {
      guestId: 'sir_kettleton',
      title: 'The Whistle That Remembered Spring',
      icon: '🫖',
      color: '#72efdd',
      setting: 'Steam curls lazily from the treehouse hearth while Sir Kettleton polishes his brass lid with a tiny lace handkerchief.',
      prompt: '"Tell me truthfully, dear friend—when the kettle whistles in the quiet of Fa’Diel, do you hear a call to battle, or an invitation to linger over warm scones?"',
      choices: [
        {
          id: 'warmth',
          label: '☕ "A promise that home is always waiting for us."',
          keepsake: 'Keepsake of the Warm Hearth',
          reply: '"Splendidly spoken! Why, my lid is rattling with sheer sentiment! Let our very next tea-pour wash every sorrow from the battlefield!"',
        },
        {
          id: 'whistle',
          label: '🎵 "A battle-hymn in three-quarter teapot time!"',
          keepsake: 'Keepsake of the Brass Whistle',
          reply: '"Ha-HA! A connoisseur of percussive porcelain! Together we shall conduct a tempest worthy of the royal saucers!"',
        },
      ],
      exUnite: {
        name: 'Royal Dewdrop Teahouse',
        vfxKind: 'teacup_dome',
        encoreName: 'Steeping Encore (+15% ATK)',
        desc: '+35% Unite DMG, +10 Boss Stagger, Royal Steam Dome VFX & 10s Party Encore (+15% ATK)!',
      },
    },
    {
      guestId: 'peddler_pip',
      title: 'The Priceless Cinder Ledger',
      icon: '🔥',
      color: '#ff924c',
      setting: 'Peddler Pip spreads velvet pouches and glowing volcanic marbles across the parlor rug, tallying receipts by candlelight.',
      prompt: '"I’ve traded across thirty-six Lands, partner, and still can’t put a price tag on a good traveling companion. How should we list our partnership in my grand ledger?"',
      choices: [
        {
          id: 'fortune',
          label: '💰 "Co-Founders of the Golden Cinder Syndicate!"',
          keepsake: 'Keepsake of the Golden Receipt',
          reply: '"NOW you’re talkin’! Fifty-fifty split on glory, and 100% fireworks on the monsters—sign right here in ember ink!"',
        },
        {
          id: 'hearthfire',
          label: '🔥 "Two sparks keeping Fa’Diel bright."',
          keepsake: 'Keepsake of the Unpriced Ember',
          reply: '"Aww, shucks—you’re gonna fog up my brass monocle! Tell ya what: next battle, the premium inferno fireworks are on the house!"',
        },
      ],
      exUnite: {
        name: 'Grand Ember Liquidation',
        vfxKind: 'ember_rain',
        encoreName: 'Blazing Deal (+15% ATK)',
        desc: '+35% Unite DMG, +10 Boss Stagger, Golden Ember Rain VFX & 10s Party Encore (+15% ATK)!',
      },
    },
    {
      guestId: 'baron_ribbit',
      title: 'Reflections on a Still Pond',
      icon: '🐸',
      color: '#69db7c',
      setting: 'Baron Ribbit sits cross-legged atop an overturned teacup, gazing solemnly at a floating lily petal in a porcelain bowl.',
      prompt: '"Ribbit. A shield bears scars so comrades need not. Tell me, fellow knight—what makes a vow truly unbreakable?"',
      choices: [
        {
          id: 'chivalry',
          label: '🛡 "Standing shoulder-to-shoulder when the storm breaks."',
          keepsake: 'Keepsake of the Lily Crest',
          reply: '"Ribbit... Most noble! My sword and my finest umbrella are yours until the last star fades above Lake Kilma!"',
        },
        {
          id: 'leap',
          label: '🌿 "Leaping boldly before doubt can croak!"',
          keepsake: 'Keepsake of the Fearless Leap',
          reply: '"Hah! A philosopher of momentum! Very well—let our next Bastion Strike shake the very reeds of heaven!"',
        },
      ],
      exUnite: {
        name: 'Sovereign Lily Fortress',
        vfxKind: 'lily_crest',
        encoreName: 'Knight’s Vow (+15% ATK)',
        desc: '+35% Unite DMG, +10 Boss Stagger, Giant Lily Crest VFX & 10s Party Encore (+15% ATK)!',
      },
    },
    {
      guestId: 'pippin',
      title: 'The Song the Wind Forgot',
      icon: '🧚',
      color: '#74c0fc',
      setting: 'Pippin hovers near the parlor rafters, plucking gossamer harp strings that make dandelion seeds swirl in tiny galaxies.',
      prompt: '"Every Land hums a secret note, you know! I’ve been composing a duet just for us—should the final cadence soar like a gale, or shimmer like starlight?"',
      choices: [
        {
          id: 'gale',
          label: '🌪 "Soar like a wild mountain zephyr!"',
          keepsake: 'Keepsake of the Gale Chord',
          reply: '"Tee-hee! Hold onto your cloak—when we play that finale, even the clouds will dance in double-time!"',
        },
        {
          id: 'starlight',
          label: '✨ "Shimmer like moonbeams over the Mana Tree."',
          keepsake: 'Keepsake of the Starlight Aria',
          reply: '"Ooh, dreamy! Listen closely next battle—the wind spirits themselves are going to sing backup for us!"',
        },
      ],
      exUnite: {
        name: 'Celestial Zephyr Concerto',
        vfxKind: 'zephyr_spiral',
        encoreName: 'Gale Allegro (+15% ATK)',
        desc: '+35% Unite DMG, +10 Boss Stagger, Zephyr Harp Spiral VFX & 10s Party Encore (+15% ATK)!',
      },
    },
    {
      guestId: 'prof_cogsworth',
      title: 'The Thirteenth Chime of Precision',
      icon: '⚙',
      color: '#f59f00',
      setting: 'Prof. Cogsworth adjusts a floating brass astrolabe whose miniature gears tick in perfect sync with your heartbeat.',
      prompt: '"Fascinating! My pocket chronometer insists our teamwork defies probability by 142.8%! What variable did my equations overlook?"',
      choices: [
        {
          id: 'trust',
          label: '🧭 "Unquantifiable trust between friends."',
          keepsake: 'Keepsake of the Golden Mainspring',
          reply: '"Splendid anomaly! I shall recalibrate my pendulum for maximum heartwarming torque—watch what happens on the thirteenth chime!"',
        },
        {
          id: 'improvisation',
          label: '⚡ "Pure storybook improvisation!"',
          keepsake: 'Keepsake of the Wild Cog',
          reply: '"Chaotic brilliance! Very well, I’ll remove the safety governor on the Grand Pendulum—stand back for magnificent acoustics!"',
        },
      ],
      exUnite: {
        name: 'Chronometric Grand Chime',
        vfxKind: 'clockwork_pendulum',
        encoreName: 'Overclocked Tempo (+15% ATK)',
        desc: '+35% Unite DMG, +10 Boss Stagger, Clockwork Pendulum Arc VFX & 10s Party Encore (+15% ATK)!',
      },
    },
    {
      guestId: 'captain_dune',
      title: 'Charting the Sunlit Mirage',
      icon: '🏜',
      color: '#fab005',
      setting: 'Captain Dune unrolls a sun-bleached desert star-chart weighted down with amber compasses and warm cinnamon dates.',
      prompt: '"The Duma sands swallow ordinary footprints before sunset, matey. What mark do you want our crew to leave across Fa’Diel?"',
      choices: [
        {
          id: 'horizon',
          label: '☀ "A trail of legends for every dreamer to follow!"',
          keepsake: 'Keepsake of the Sun Compass',
          reply: '"Aye, now THAT’S a heading worth sailing! Raise the desert sails—next time we strike together, we’ll turn the whole horizon to gold!"',
        },
        {
          id: 'oasis',
          label: '🌴 "An oasis of courage wherever folks are lost."',
          keepsake: 'Keepsake of the Golden Hourglass',
          reply: '"Hah—a true captain’s heart! Pour another cup of spiced tea, friend; the Sands of Eternity answer our call!"',
        },
      ],
      exUnite: {
        name: 'Mirage Sovereign Tempest',
        vfxKind: 'hourglass_vortex',
        encoreName: 'Corsair Tailwind (+15% ATK)',
        desc: '+35% Unite DMG, +10 Boss Stagger, Golden Hourglass Vortex VFX & 10s Party Encore (+15% ATK)!',
      },
    },
    {
      guestId: 'sister_prism',
      title: 'Seven Colors Through One Window',
      icon: '💎',
      color: '#e599f7',
      setting: 'Afternoon light streams through Sister Prism’s crystal lantern, painting the parlor floorboards in stained-glass rainbows.',
      prompt: '"Even a fractured jewel scatters light into seven hues of grace. Which color speaks truest to your spirit today?"',
      choices: [
        {
          id: 'gold',
          label: '🌟 "Radiant gold—warmth that shelters the weary."',
          keepsake: 'Keepsake of the Sunlit Pane',
          reply: '"May that gentle brilliance never dim. When our blades cross in Unite, every facet of the cathedral shall sing with us."',
        },
        {
          id: 'violet',
          label: '🔮 "Starlight violet—wonder at every mystery ahead."',
          keepsake: 'Keepsake of the Astral Prism',
          reply: '"How luminous! Look closely when our Prism Nova blooms—you will see all seven heavens shining back."',
        },
      ],
      exUnite: {
        name: 'Sanctuary Sevenfold Prism',
        vfxKind: 'prism_rays',
        encoreName: 'Cathedral Radiance (+15% ATK)',
        desc: '+35% Unite DMG, +10 Boss Stagger, Stained-Glass Prism Rays VFX & 10s Party Encore (+15% ATK)!',
      },
    },
    {
      guestId: 'first_mate_bones',
      title: 'Shanty of the Midnight Galleon',
      icon: '☠',
      color: '#b197fc',
      setting: 'First Mate Bones taps a cheerful rhythm on his ribs with a silver spyglass while ghostly lanterns bob lazily near the ceiling.',
      prompt: '"Yohoho! Even after a hundred winters at sea, my old bones rattle loudest when we charge into danger together! What’s our crew’s battle cry, Cap’n?"',
      choices: [
        {
          id: 'broadside',
          label: '⚓ "All cannons to starlight—full spectral broadside!"',
          keepsake: 'Keepsake of the Silver Spyglass',
          reply: '"YOHOHO! Music to my marrow! Next time we Unite, the whole Phantom Armada is firing a twenty-one-gun salute!"',
        },
        {
          id: 'shanty',
          label: '🎵 "Sing loud enough to wake the horizon!"',
          keepsake: 'Keepsake of the Ghost Shanty',
          reply: '"Aye, Cap’n! No monster in Fa’Diel can stand against a crew that laughs in the face of the storm!"',
        },
      ],
      exUnite: {
        name: 'Phantom Armada Broadside',
        vfxKind: 'spectral_broadside',
        encoreName: 'Buccaneer Spirit (+15% ATK)',
        desc: '+35% Unite DMG, +10 Boss Stagger, Spectral Galleon Broadside VFX & 10s Party Encore (+15% ATK)!',
      },
    },
  ];

  const H2H_BY_GUEST = Object.fromEntries(HEART_TO_HEARTS.map((h) => [h.guestId, h]));

  // 3 Permanent Fellowship Milestones (gated on completedCount > 0 so Lv.1 stays clean!)
  const FELLOWSHIP_MILESTONES = [
    {
      id: 'fellowship_tea',
      icon: '☕',
      title: 'Kindred Hearth Companions',
      desc: 'Complete 2 Guest Heart-to-Hearts -> Permanent +4 ATK & +15% Ally ATK.',
      check: (completedCount) => completedCount >= 2,
      bonuses: { atkBonus: 4, allyAtkPct: 15 },
    },
    {
      id: 'fellowship_circle',
      icon: '🎶',
      title: 'Circle of Fairytale Friends',
      desc: 'Complete 5 Guest Heart-to-Hearts -> Permanent +8 ATK, +30 Max HP & +20% Ally ATK.',
      check: (completedCount) => completedCount >= 5,
      bonuses: { atkBonus: 8, hpBonus: 30, allyAtkPct: 20 },
    },
    {
      id: 'fellowship_eternal',
      icon: '🌟',
      title: 'Eternal Fellowship of Fa’Diel',
      desc: 'Complete all 8 Guest Heart-to-Hearts -> Permanent +14 ATK, +55 Max HP, +30% Ally ATK & +12% Boss DMG!',
      check: (completedCount) => completedCount >= 8,
      bonuses: { atkBonus: 14, hpBonus: 55, allyAtkPct: 30, bossDmgPct: 12 },
    },
  ];

  function createDefaultBondParlorState() {
    return {
      completed: {}, // { [guestId]: { choiceId, keepsake, completedAt } }
      totalExUnites: 0,
    };
  }

  function ensureBondParlorState(state) {
    if (!state || typeof state !== 'object') return createDefaultBondParlorState();
    if (!state.bondParlor || typeof state.bondParlor !== 'object') {
      state.bondParlor = createDefaultBondParlorState();
    }
    const bp = state.bondParlor;
    if (!bp.completed || typeof bp.completed !== 'object') bp.completed = {};
    for (const k of Object.keys(bp.completed)) {
      if (!H2H_BY_GUEST[k]) delete bp.completed[k];
    }
    if (typeof bp.totalExUnites !== 'number' || !Number.isFinite(bp.totalExUnites) || bp.totalExUnites < 0) {
      bp.totalExUnites = 0;
    }
    return bp;
  }

  function _getUnlockedGuestIds(state) {
    const sg = state && state.storyGuests;
    return Array.isArray(sg && sg.unlocked) ? sg.unlocked : [];
  }

  function canPlayHeartToHeart(state, guestId) {
    const h = H2H_BY_GUEST[guestId];
    if (!h) return { ok: false, reason: 'Unknown Story Guest vignette.' };
    const unlocked = _getUnlockedGuestIds(state);
    if (!unlocked.includes(guestId)) {
      return { ok: false, locked: true, reason: 'Recruit this Story Guest first to invite them to the Bond Parlor.' };
    }
    return { ok: true, h2h: h };
  }

  function completeHeartToHeart(state, guestId, choiceId) {
    const bp = ensureBondParlorState(state);
    const chk = canPlayHeartToHeart(state, guestId);
    if (!chk.ok) return chk;
    const h = chk.h2h;
    const choice = h.choices.find((c) => c.id === choiceId) || h.choices[0];
    const firstTime = !bp.completed[guestId];

    bp.completed[guestId] = {
      choiceId: choice.id,
      keepsake: choice.keepsake,
    };

    let bondXpGain = 0;
    let goldGift = 0;
    if (firstTime) {
      bondXpGain = 45;
      goldGift = 80;
      if (!state.storyGuests) state.storyGuests = { unlocked: [guestId], activeGuestId: guestId, bondXp: {} };
      if (!state.storyGuests.bondXp) state.storyGuests.bondXp = {};
      state.storyGuests.bondXp[guestId] = (state.storyGuests.bondXp[guestId] || 0) + bondXpGain;
      state.gold = (state.gold || 0) + goldGift;
      if (Array.isArray(state.diary)) {
        state.diary.push(`💛 Heart-to-Heart with ${h.icon} ${guestId.replace(/_/g, ' ')}: Earned ${choice.keepsake} & awakened EX Dual-Unite (${h.exUnite.name})!`);
      }
    }

    return {
      ok: true,
      guestId,
      firstTime,
      choice,
      keepsake: choice.keepsake,
      exUnite: h.exUnite,
      bondXpGain,
      goldGift,
    };
  }

  function isGuestExAwakened(state, guestId) {
    const bp = ensureBondParlorState(state);
    return Boolean(guestId && bp.completed[guestId]);
  }

  function getBondParlorBonuses(state) {
    const bp = ensureBondParlorState(state);
    const completedIds = Object.keys(bp.completed).filter((id) => Boolean(H2H_BY_GUEST[id]));
    const completedCount = completedIds.length;
    const out = {
      completedCount,
      totalGuests: HEART_TO_HEARTS.length,
      awakenedGuestIds: completedIds,
      atkBonus: 0,
      hpBonus: 0,
      allyAtkPct: 0,
      bossDmgPct: 0,
      exMap: Object.fromEntries(
        completedIds.map((gid) => [gid, H2H_BY_GUEST[gid].exUnite])
      ),
    };
    if (completedCount > 0) {
      for (const ms of FELLOWSHIP_MILESTONES) {
        if (ms.check(completedCount)) {
          const b = ms.bonuses || {};
          if (b.atkBonus) out.atkBonus += b.atkBonus;
          if (b.hpBonus) out.hpBonus += b.hpBonus;
          if (b.allyAtkPct) out.allyAtkPct += b.allyAtkPct;
          if (b.bossDmgPct) out.bossDmgPct += b.bossDmgPct;
        }
      }
    }
    return out;
  }

  function summarizeBondParlor(state, deps) {
    const bp = ensureBondParlorState(state);
    const bonuses = getBondParlorBonuses(state);
    const StoryGuests = (deps && deps.StoryGuests) || (root.LOM && root.LOM.StoryGuests) || null;
    const unlockedIds = _getUnlockedGuestIds(state);
    const activeGuestId = (state && state.storyGuests && state.storyGuests.activeGuestId) || null;
    const bondXpMap = (state && state.storyGuests && state.storyGuests.bondXp) || {};

    const guests = HEART_TO_HEARTS.map((h) => {
      const def = StoryGuests && StoryGuests.STORY_GUESTS ? StoryGuests.STORY_GUESTS[h.guestId] : null;
      const unlocked = unlockedIds.includes(h.guestId);
      const bondXp = Number(bondXpMap[h.guestId]) || 0;
      const bondLv = StoryGuests && StoryGuests.getGuestLevel ? StoryGuests.getGuestLevel(bondXp) : Math.min(5, 1 + Math.floor(bondXp / 60));
      const done = bp.completed[h.guestId] || null;
      return {
        ...h,
        name: (def && def.name) || h.guestId,
        guestTitle: (def && def.title) || 'Story Guest',
        portrait: (def && def.portrait) || 'assets/characters/teacup_spirit.jpg',
        roleLabel: (def && def.roleLabel) || 'Ally',
        favoriteProduceId: (def && def.favoriteProduceId) || null,
        unlockQuestId: (def && def.unlockQuestId) || null,
        unlocked,
        isActive: activeGuestId === h.guestId,
        bondXp,
        bondLv,
        completed: Boolean(done),
        keepsake: done ? done.keepsake : null,
        choiceId: done ? done.choiceId : null,
      };
    });

    const readyToPlayCount = guests.filter((g) => g.unlocked && !g.completed).length;
    return {
      bonuses,
      guests,
      activeGuestId,
      totalExUnites: bp.totalExUnites || 0,
      readyToPlayCount,
      badgeCount: readyToPlayCount,
      milestones: FELLOWSHIP_MILESTONES.map((m) => ({
        ...m,
        unlocked: m.check(bonuses.completedCount),
      })),
    };
  }

  function buildParlorHearthSvg(state, deps) {
    const sum = summarizeBondParlor(state, deps);
    const cx = 180;
    const cy = 112;
    const rx = 128;
    const ry = 76;

    const seats = sum.guests.map((g, i) => {
      const ang = -Math.PI / 2 + (i / sum.guests.length) * Math.PI * 2;
      const x = Math.round(cx + Math.cos(ang) * rx);
      const y = Math.round(cy + Math.sin(ang) * ry);
      const fill = g.completed ? '#fff9e6' : g.unlocked ? '#fffdf7' : '#ebe3d0';
      const stroke = g.isActive ? '#e64980' : g.completed ? '#f59f00' : g.unlocked ? g.color : '#c0ae8f';
      const tag = g.completed ? '★EX' : g.unlocked ? '💬' : '🔒';
      return `
        <g data-parlor-guest="${g.guestId}" style="cursor:pointer;">
          <line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="${g.completed ? g.color : 'rgba(180,150,100,0.35)'}" stroke-width="${g.completed ? 2 : 1.2}" stroke-dasharray="${g.completed ? 'none' : '3 3'}" />
          <circle cx="${x}" cy="${y}" r="20" fill="${fill}" stroke="${stroke}" stroke-width="${g.isActive || g.completed ? 2.8 : 1.5}" />
          <text x="${x}" y="${y + 6}" font-size="15" text-anchor="middle">${g.icon}</text>
          <text x="${x + 15}" y="${y - 12}" font-size="7.5" font-weight="bold" fill="${g.completed ? '#d97706' : '#5b4a38'}" text-anchor="middle">${tag}</text>
          <text x="${x}" y="${y + 30}" font-size="7.3" font-weight="${g.isActive ? 'bold' : 'normal'}" fill="#2d2018" text-anchor="middle">${g.name.slice(0, 14)}</text>
        </g>
      `;
    }).join('');

    return `
      <svg viewBox="0 0 360 226" width="100%" style="max-width:360px;display:block;margin:0 auto;background:radial-gradient(circle at 50% 50%,rgba(255,248,225,0.96),rgba(235,222,190,0.94));border:2px solid #d5bd8a;border-radius:12px;">
        <ellipse cx="${cx}" cy="${cy}" rx="54" ry="34" fill="#c79557" stroke="#6f4824" stroke-width="2.4" />
        <ellipse cx="${cx}" cy="${cy}" rx="44" ry="26" fill="#dfb57d" opacity="0.65" />
        <text x="${cx}" y="${cy - 3}" font-size="14" text-anchor="middle">🫖💛</text>
        <text x="${cx}" y="${cy + 12}" font-size="7.5" font-weight="bold" fill="#3a2310" text-anchor="middle">BOND PARLOR</text>
        <text x="${cx}" y="${cy + 21}" font-size="6.8" fill="#5b3a1b" text-anchor="middle">${sum.bonuses.completedCount}/8 EX UNITE</text>
        ${seats}
      </svg>
    `;
  }

  const api = {
    HEART_TO_HEARTS,
    H2H_BY_GUEST,
    FELLOWSHIP_MILESTONES,
    createDefaultBondParlorState,
    ensureBondParlorState,
    canPlayHeartToHeart,
    completeHeartToHeart,
    isGuestExAwakened,
    getBondParlorBonuses,
    summarizeBondParlor,
    buildParlorHearthSvg,
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.LOM = root.LOM || {};
    root.LOM.BondParlor = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
