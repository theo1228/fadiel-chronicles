/**
 * Fa'Diel Chronicles — 7-Chapter Main Storyline, Illustrated Opening & Resolution Cutscenes,
 * 16 Multi-Character Party Hearth Skits, 4 Branching Fate Paths & True Endings,
 * 20/20 Boss Confrontations, 6 Chronicle Ranks, SVG Saga Roadmap & Smart Story Compass (LOM.StoryChronicle).
 *
 * Pure zero-build UMD/IIFE module shared by land_make.js, save_schema.js,
 * combat_25d.js, main.js, audit-fadiel.mjs, and verify_fadiel.mjs.
 */
(function (root) {
  'use strict';

  const FATE_PATHS = {
    dawnkeeper: {
      id: 'dawnkeeper',
      name: 'Dawnkeeper of Lumina',
      shortName: 'Dawnkeeper',
      icon: '☀',
      color: '#ffe066',
      virtue: 'Compassion & Renewal',
      perkLabel: '+10% Max HP & +12% Healing Potency',
      bonuses: { hpPct: 10, healMult: 1.12, atkPct: 0, defPct: 0, critPct: 0, goldMult: 1.0, xpMult: 1.0, bossDmgPct: 0 },
      fateRetort: '"Even a wounded heart can still welcome the morning light—lay down your sorrow!"',
      endingBg: 'assets/backgrounds/mana_sanctuary.jpg',
      epilogueTitle: 'Ending I · The Lantern of Unbroken Dawn',
      epilogueBody:
        "Because you answered sorrow with mercy across every torn page of Fa'Diel, the reborn Mana Tree blooms in warm morning gold. Former foes lay down their cursed blades beneath its boughs, and Sir Kettleton brews endless tea for a world that remembers how to forgive.",
      endingScenes: [
        {
          speaker: "Lil' Sprout — Chronicler of the Dawn",
          icon: '☀',
          portraitSrc: 'assets/characters/lil_sprout.jpg',
          bgImage: 'assets/backgrounds/home_village.jpg',
          text: "Morning light spills over the Home Treehouse roof like melted honey. Travelers who once hid behind locked shutters now gather along the garden path, laughing as petals drift across the World Parchment.",
        },
        {
          speaker: 'Mana Sovereign Radiance — Heart of the Reborn Tree',
          icon: '🌳',
          portraitSrc: 'assets/characters/boss_mana_sovereign.jpg',
          bgImage: 'assets/backgrounds/mana_sanctuary.jpg',
          text: "You proved that mercy is not weakness—it is the root that holds the soil together after every storm. Because you chose to heal rather than merely conquer, even the Infinite Sovereign sleeps in peace at last.",
        },
      ],
    },
    wildheart: {
      id: 'wildheart',
      name: 'Wildheart of Dryad',
      shortName: 'Wildheart',
      icon: '🌿',
      color: '#69db7c',
      virtue: 'Courage & Untamed Freedom',
      perkLabel: '+8% ATK, +5% Crit & +6% Boss DMG',
      bonuses: { hpPct: 0, healMult: 1.0, atkPct: 8, defPct: 0, critPct: 5, goldMult: 1.0, xpMult: 1.0, bossDmgPct: 6 },
      fateRetort: '"No cage, curse, or frozen prophecy can hold a free spirit—show me your best!"',
      endingBg: 'assets/backgrounds/ss_buccaneer.jpg',
      epilogueTitle: 'Ending II · Song of the Unbound Frontier',
      epilogueBody:
        "Because you chose daring freedom over gilded cages, Fa'Diel's sixteen regions burst with untamed blossoms and fearless voyagers. Captain Dune's desert banners and the S.S. Buccaneer race across open horizons where no tyrant or frozen prophecy will ever bind mortal dreams again.",
      endingScenes: [
        {
          speaker: 'Captain Dune & First Mate Bones — Voyagers of the Horizon',
          icon: '⚓',
          portraitSrc: 'assets/characters/npc_captain_dune.jpg',
          bgImage: 'assets/backgrounds/ss_buccaneer.jpg',
          text: "The sails of the S.S. Buccaneer snap taut against an emerald trade wind! Across every dune, canyon, and sapphire sea, new trailblazers set out singing the legend of the hero who broke the chains of amber.",
        },
        {
          speaker: "Arch-Dragon Aurelion — Mana's Ancient Echo",
          icon: '🐉',
          portraitSrc: 'assets/characters/boss_aurelion.jpg',
          bgImage: 'assets/backgrounds/norn_peaks.jpg',
          text: "Soar high, Wildheart! The skies of Fa'Diel belong once more to those bold enough to stumble, laugh, and rise again beneath unscripted stars.",
        },
      ],
    },
    starweaver: {
      id: 'starweaver',
      name: 'Starweaver of the Jumi',
      shortName: 'Starweaver',
      icon: '💎',
      color: '#72efdd',
      virtue: 'Wisdom & Prismatic Memory',
      perkLabel: '+8% Crit, +15% XP & +4% Boss DMG',
      bonuses: { hpPct: 0, healMult: 1.0, atkPct: 0, defPct: 0, critPct: 8, goldMult: 1.0, xpMult: 1.15, bossDmgPct: 4 },
      fateRetort: '"Every illusion fractures beneath clear starlight—let the truth shine through!"',
      endingBg: 'assets/backgrounds/jumi_starlight_core.jpg',
      epilogueTitle: 'Ending III · The Cathedral of Living Stars',
      epilogueBody:
        "Because you sought truth beneath every illusion and mended every weeping Jumi tear, the Starlight Core sings in harmony with Geo's ancient academy. Sister Prism and Prof. Cogsworth chart constellations that were lost for nine centuries, illuminating a golden age of wonder.",
      endingScenes: [
        {
          speaker: 'Sister Prism — Oracle of the Reborn Jumi',
          icon: '💎',
          portraitSrc: 'assets/characters/npc_sister_prism.jpg',
          bgImage: 'assets/backgrounds/lumina_sanctuary.jpg',
          text: "Every stained-glass window in Lumina hums like a living harp. Not a single Jumi tear was forgotten—instead, their luminous memories shine across the night sky beside the constellations of Geo.",
        },
        {
          speaker: 'Prof. Cogsworth — Grand Archivist of Fa\'Diel',
          icon: '🦉',
          portraitSrc: 'assets/characters/npc_prof_cogsworth.jpg',
          bgImage: 'assets/backgrounds/celestial_observatory.jpg',
          text: "Hoot—magnificent! Our chronometers chime in flawless harmony with the stars! Future scholars will read your Starweaver Chronicle for a thousand years to come.",
        },
      ],
    },
    sovereign: {
      id: 'sovereign',
      name: 'Chronicle Sovereign',
      shortName: 'Sovereign',
      icon: '⚖',
      color: '#c77dff',
      virtue: 'Resolve & World Balance',
      perkLabel: '+5% ATK, +5% DEF & +12% Gold/XP',
      bonuses: { hpPct: 0, healMult: 1.0, atkPct: 5, defPct: 5, critPct: 2, goldMult: 1.12, xpMult: 1.12, bossDmgPct: 3 },
      fateRetort: '"Balance endures where tyranny fails—for all eight Spirits of Fa\'Diel, stand down!"',
      endingBg: 'assets/backgrounds/mana_sanctuary_apex.jpg',
      epilogueTitle: 'Ending IV · The Crown of Harmonious Seasons',
      epilogueBody:
        "Because you balanced compassion with steel and wonder with resolve, all Eight Mana Spirits bow in equal chorus around your Home Treehouse. Your name is inked into the World Parchment not as a conqueror, but as the keeper who held Fa'Diel's dream together.",
      endingScenes: [
        {
          speaker: 'Seraphina — Avatar of the Reborn Mana Tree',
          icon: '⚖',
          portraitSrc: 'assets/characters/boss_seraphina.jpg',
          bgImage: 'assets/backgrounds/mana_sanctuary_apex.jpg',
          text: "Light and Shadow, Fire and Tide, Earth and Gale—all eight Spirits circle your banner in unbroken cadence. Neither chaos nor frozen stasis rules Fa'Diel today; only the steady heartbeat of living seasons.",
        },
        {
          speaker: "Lil' Sprout — Keeper of the Golden Ledger",
          icon: '👑',
          portraitSrc: 'assets/characters/lil_sprout.jpg',
          bgImage: 'assets/backgrounds/tree_of_mana_roots.jpg',
          text: "The last clasp of the World Parchment shines with sovereign gold. Whenever a new seed falls anywhere across the sixteen regions, the Tree remembers the gentle balance you forged.",
        },
      ],
    },
  };

  const FATE_IDS = Object.keys(FATE_PATHS);

  const CHRONICLE_RANKS = [
    { rank: 1, minScore: 0,  title: 'Page-Turner',         icon: '📄', bonusAtk: 0, bonusDef: 0, bonusHp: 0 },
    { rank: 2, minScore: 4,  title: 'Parchment Keeper',    icon: '📜', bonusAtk: 1, bonusDef: 1, bonusHp: 6 },
    { rank: 3, minScore: 10, title: 'Hearth Tale-Weaver',  icon: '🕯', bonusAtk: 2, bonusDef: 1, bonusHp: 12 },
    { rank: 4, minScore: 18, title: 'Lorewarden of Mana',  icon: '🔮', bonusAtk: 3, bonusDef: 2, bonusHp: 20 },
    { rank: 5, minScore: 28, title: 'Grand Fate-Scribe',   icon: '✦',  bonusAtk: 5, bonusDef: 3, bonusHp: 30 },
    { rank: 6, minScore: 40, title: 'Chronicle Sovereign', icon: '👑', bonusAtk: 7, bonusDef: 5, bonusHp: 45 },
  ];

  const COMPANION_CAMEOS = {
    sir_kettleton: {
      speaker: 'Sir Kettleton (Traveling Companion)',
      icon: '🫖',
      portraitSrc: 'assets/characters/teacup_spirit.jpg',
      linesByAct: [
        '"Fweet-fweet! Fear not, friend—as long as my kettle whistles at your side, no dark tale shall chill our resolve!"',
        '"Splendid courage! After this chapter, I insist on steeping a celebratory pot of Heart Mint tea!"',
        '"Even before gods and dragons, a proper teapot never trembles! Lead onward, my heroic comrade!"',
      ],
    },
    peddler_pip: {
      speaker: 'Peddler Pip (Traveling Companion)',
      icon: '🔥',
      portraitSrc: 'assets/characters/npc_peddler_pip.jpg',
      linesByAct: [
        '"Hoo-wee! Now THIS is a front-row seat to history! Wait \'til Niccolo hears the story we\'re livin\'!"',
        '"Keep your coin-purse tight and your blade bright, partner—I\'ve got plenty of embers left for whatever\'s ahead!"',
        '"From Cinder Market all the way to the roof of the world! No bargain on earth beats fightin\' beside you!"',
      ],
    },
    baron_ribbit: {
      speaker: 'Baron Ribbit (Traveling Companion)',
      icon: '🐸',
      portraitSrc: 'assets/characters/npc_baron_ribbit.jpg',
      linesByAct: [
        '"Ribbit! A knight\'s steel is measured not by its polish, but by the comrades it shields. I stand ready!"',
        '"Through mire, tide, and crystal sorrow, my lily crest remains unbroken at your flank!"',
        '"Should heaven itself test your vow, Baron Ribbit shall leap first into the thunder!"',
      ],
    },
    pippin: {
      speaker: 'Pippin (Traveling Companion)',
      icon: '🧚',
      portraitSrc: 'assets/characters/npc_pippin_faerie.jpg',
      linesByAct: [
        '"♪ Teehee! Don\'t forget to smile—I\'m already composing the chorus for this chapter!"',
        '"Every breeze across Fa\'Diel carries our melody further. Let\'s play a verse they\'ll never forget!"',
        '"Even the Mana Tree is humming along with us now! One grand crescendo together!"',
      ],
    },
    prof_cogsworth: {
      speaker: 'Prof. Cogsworth (Traveling Companion)',
      icon: '⚙',
      portraitSrc: 'assets/characters/npc_prof_cogsworth.jpg',
      linesByAct: [
        '"Hoot! My pocket chronometer predicts a 99.4% likelihood of extraordinary heroism ahead!"',
        '"Fascinating! Every gear of destiny clicks into alignment whenever you take a stand!"',
        '"No frozen clockwork can out-calculate a living heart—my mainspring is wound to maximum!"',
      ],
    },
    captain_dune: {
      speaker: 'Captain Dune (Traveling Companion)',
      icon: '⏳',
      portraitSrc: 'assets/characters/npc_captain_dune.jpg',
      linesByAct: [
        '"Hah! I\'ve crossed the fiercest sandstorms in Duma, and I\'d still rather ride beside you than any king!"',
        '"Keep your boots steady and your gaze on the horizon—fortunes favor blades that never flinch!"',
        '"From golden dunes to the Apex Throne—let\'s carve our names across the sky, partner!"',
      ],
    },
    first_mate_bones: {
      speaker: 'First Mate Bones (Traveling Companion)',
      icon: '☠',
      portraitSrc: 'assets/characters/npc_first_mate_bones.jpg',
      linesByAct: [
        '"Har-har! Me ribs be rattlin\' with excitement! Raise the black-and-gold pennant, cap\'n!"',
        '"Ghostly fog or stormy abyss, old Bones never abandons a shipmate!"',
        '"Wait \'til the crew at Polpota hears we crossed swords with eternity itself—har-har!"',
      ],
    },
    sister_prism: {
      speaker: 'Sister Prism (Traveling Companion)',
      icon: '💎',
      portraitSrc: 'assets/characters/npc_sister_prism.jpg',
      linesByAct: [
        '"My Jumi core glows warmer whenever you speak. May gentle starlight guard every step we take."',
        '"Even in the shadows of ancient grief, your lantern keeps the prism whole."',
        '"All seven rays of Lumina shine with you now—let us bring peace to Fa\'Diel at last."',
      ],
    },
  };

  const CHAPTERS = [
    {
      id: 'ch1_first_dawn',
      num: 1,
      roman: 'I',
      actNum: 1,
      act: 'Act I · Whispering Dawn',
      title: 'The Empty Parchment & The First Dawn',
      subtitle: 'Awaken sleeping Artifacts and kindle the first spark of Fa\'Diel',
      icon: '📜',
      color: '#8ce99a',
      bgImage: 'assets/backgrounds/whispering_woods.jpg',
      featuredArtifactId: 'mossy_stone',
      featuredBossId: 'lord_brambelot',
      synopsis:
        "Nine centuries after the Mana Tree fell into slumber, Fa'Diel lies folded inside enchanted Artifacts. Guided by Lil' Sprout and the ever-polite Sir Kettleton, you unfurl the blank World Parchment to call lost lands back into bloom.",
      requirements: { minPlacedLands: 3, minQuests: 2, orDefeatedBoss: 'lord_brambelot' },
      rewards: {
        gold: 180,
        spiritCoins: 1,
        material: 'moss_fiber',
        title: 'Parchment Awakener',
        blessing: { maxHp: 8, atk: 1, def: 0, critPct: 0, label: '+8 Max HP · +1 ATK' },
      },
      cutscene: {
        title: 'Chapter I · When the Blank Map Breathes',
        bgImage: 'assets/backgrounds/home_village.jpg',
        beats: [
          {
            speaker: "Lil' Sprout — Chronicler of the Home Tree",
            icon: '🌱',
            portraitSrc: 'assets/characters/lil_sprout.jpg',
            text: "Psst! Look closely at the parchment on your table, traveler... It isn't empty at all! The whole continent of Fa'Diel is simply curled up asleep inside the Artifacts we carry, waiting for someone brave enough to dream it awake.",
          },
          {
            speaker: 'Sir Kettleton — Teapot Knight of the Hearth',
            icon: '🫖',
            portraitSrc: 'assets/characters/teacup_spirit.jpg',
            text: "Hmph! Quite right, young sprout! Already the Briar Woods murmur with strange crimson thorns, and poor Peddler Pip's forge-lantern vanished down the road. A hero's first brew must be steeped with purpose!",
          },
          {
            speaker: 'The Hero of Fa\'Diel',
            icon: '⚔',
            portraitSrc: 'assets/characters/hero_portrait.jpg',
            text: 'As the Mossy Stone warms in your palm, golden ink ripples across the parchment—revealing sun-dappled glades, ancient spires, and a distant song calling from the heart of the Mana Tree. How do you swear your first oath?',
          },
        ],
        choices: [
          {
            id: 'ch1_mercy',
            fate: 'dawnkeeper',
            points: 2,
            label: '☀ "I will mend every broken heart this sleeping world left behind."',
            sub: '+2 Dawnkeeper Fate · Kindles gentle Lumina warmth across your Chronicle',
            reply: "Lil' Sprout beams with dewdrops in its eyes. 'Then every tear in Fa'Diel has finally found its lantern!'",
            chronicleNote: 'Swore the Oath of Dawn to heal Fa\'Diel\'s forgotten sorrows.',
          },
          {
            id: 'ch1_courage',
            fate: 'wildheart',
            points: 2,
            label: '🌿 "No thorn, tyrant, or prophecy will keep this frontier caged!"',
            sub: '+2 Wildheart Fate · Awakens fierce Dryad resolve across your Chronicle',
            reply: "Sir Kettleton's lid clatters in applause! 'Splendid fire! Let the brambles tremble before your stride!'",
            chronicleNote: 'Swore the Wildheart Vow to break every ancient chain.',
          },
          {
            id: 'ch1_wonder',
            fate: 'starweaver',
            points: 2,
            label: '💎 "I will uncover every hidden truth sealed inside these Artifacts."',
            sub: '+2 Starweaver Fate · Sharpens Jumi insight across your Chronicle',
            reply: 'The golden ink shimmers with starlight runes. Somewhere far away, a forgotten crystal cathedral chimes in answer.',
            chronicleNote: 'Swore the Starweaver Quest to unveil the secrets of the Artifacts.',
          },
        ],
      },
      climaxCutscene: {
        title: 'Chapter I Finale · The First Ley-Lines Awaken',
        bgImage: 'assets/backgrounds/whispering_woods.jpg',
        beats: [
          {
            speaker: "Lil' Sprout — Chronicler of the Home Tree",
            icon: '🌱',
            portraitSrc: 'assets/characters/lil_sprout.jpg',
            text: "Look! The roots beneath our Home Treehouse are glowing emerald! Three sleeping Lands now breathe together on the Parchment—and their Mana echoes are rolling straight toward Thornspire Keep!",
          },
          {
            speaker: 'Sir Kettleton — Teapot Knight of the Hearth',
            icon: '🫖',
            portraitSrc: 'assets/characters/teacup_spirit.jpg',
            text: "Yet an ominous crimson mist coils over the valley ridges... Baron Ribbit sent word by dragonfly post: Lord Brambelot's roses have turned fierce, and a strange violet sigil burns inside the Grottoes!",
          },
        ],
      },
    },
    {
      id: 'ch2_rose_anvil',
      num: 2,
      roman: 'II',
      actNum: 1,
      act: 'Act I · Whispering Dawn',
      title: 'Rose Thorns & The Smoldering Anvil',
      subtitle: 'Topple Thornspire Keep and calm the volcanic fury of the Grottoes',
      icon: '🌹',
      color: '#ff6b8b',
      bgImage: 'assets/backgrounds/thornspire_keep.jpg',
      featuredArtifactId: 'crown_of_thorns',
      featuredBossId: 'flame_abbot_ignis',
      synopsis:
        "Lord Brambelot's enchanted briars have sealed the valley roads while Flame Abbot Ignis hoards stolen Mana embers deep beneath the Grottoes. Peddler Pip and Baron Ribbit uncover an unsettling sign: both guardians wear cracked Jumi sigils.",
      requirements: { minQuests: 6, minBosses: 2, orCompletedArcs: 1 },
      rewards: {
        gold: 300,
        spiritCoins: 1,
        material: 'astral_gem',
        title: 'Briarbreaker',
        blessing: { maxHp: 10, atk: 2, def: 1, critPct: 0, label: '+10 Max HP · +2 ATK · +1 DEF' },
      },
      cutscene: {
        title: 'Chapter II · The Sigil Beneath the Thorns',
        bgImage: 'assets/backgrounds/thornspire_keep.jpg',
        beats: [
          {
            speaker: 'Baron Ribbit — Knight of the Silver Bell',
            icon: '🐸',
            portraitSrc: 'assets/characters/npc_baron_ribbit.jpg',
            text: "Ribbit! Take a knight's look at this shattered rose-brooch from Thornspire, my friend. Lord Brambelot was once a gentle warden of the glade—something drove his thorns mad with fear of the coming Silence!",
          },
          {
            speaker: 'Peddler Pip — Wandering Tinker of Cinder Market',
            icon: '🎒',
            portraitSrc: 'assets/characters/npc_peddler_pip.jpg',
            text: "And the same violet spark is glowing inside the Grottoes' furnace! Flame Abbot Ignis keeps muttering about an 'Emperor of Frozen Amber' who promised the world would never wilt again if all Mana returned to the Spire!",
          },
          {
            speaker: 'Pippin — Faerie Bard of the Whispering Boughs',
            icon: '🧚',
            portraitSrc: 'assets/characters/npc_pippin_faerie.jpg',
            text: 'My flute hears two songs clashing across the hills—the warmth of hearth-fire and the cold hum of a stopped clock. What shall we tell the frightened folk of the valley?',
          },
        ],
        choices: [
          {
            id: 'ch2_rally',
            fate: 'wildheart',
            points: 2,
            label: '🌿 "Tell them living flames burn brightest when free—never in a cage!"',
            sub: '+2 Wildheart Fate · Inspires bold defiance across the valley',
            reply: 'Pippin plays a soaring gale-reel as Peddler Pip hoists his lantern high. The market erupts in cheers!',
            chronicleNote: 'Rallied the valley folk to defy the promise of frozen eternity.',
          },
          {
            id: 'ch2_comfort',
            fate: 'dawnkeeper',
            points: 2,
            label: '☀ "Promise them we will save Brambelot and Ignis from the curse, not just defeat them."',
            sub: '+2 Dawnkeeper Fate · Deepens compassion for fallen guardians',
            reply: 'Baron Ribbit bows deeply with rapier drawn. "A true paladin\'s vow! Even fallen knights deserve dawn."',
            chronicleNote: 'Vowed to redeem the corrupted wardens rather than condemn them.',
          },
          {
            id: 'ch2_study',
            fate: 'sovereign',
            points: 2,
            label: '⚖ "Trace the violet sigil carefully—we strike only when we know the mastermind."',
            sub: '+2 Sovereign Fate · Sharpens strategic balance across your campaign',
            reply: 'Pip nods admiringly, tucking the sigil shard into velvet. "Smart! A steady hand wins long tales."',
            chronicleNote: 'Charted the mysterious violet sigils linking Fa\'Diel\'s wardens.',
          },
        ],
      },
      climaxCutscene: {
        title: 'Chapter II Finale · Embers of a Larger Plot',
        bgImage: 'assets/backgrounds/gato_grottoes.jpg',
        beats: [
          {
            speaker: 'Peddler Pip — Wandering Tinker of Cinder Market',
            icon: '🎒',
            portraitSrc: 'assets/characters/npc_peddler_pip.jpg',
            text: "Sunlight's pouring back into Thornspire's rose garden and the Grottoes' hearth is calm again! Look what dropped out of the violet sigil—a tiny brass cog stamped with the crest of Polpota Harbor!",
          },
          {
            speaker: 'Baron Ribbit — Knight of the Silver Bell',
            icon: '🐸',
            portraitSrc: 'assets/characters/npc_baron_ribbit.jpg',
            text: "Act I closes in triumph, yet the conspiracy stretches far beyond our green valley. Toward the coastal harbors and the Junkyard of Echoes we ride—where time itself has begun to stutter!",
          },
        ],
      },
    },
    {
      id: 'ch3_tides_clockwork',
      num: 3,
      roman: 'III',
      actNum: 2,
      act: 'Act II · Tides & Pendulums',
      title: 'Tides of the Buccaneer & The Clockwork Choir',
      subtitle: 'Sail ghost-lit harbors and restart the stalled pendulums of time',
      icon: '⚓',
      color: '#4cc9f0',
      bgImage: 'assets/backgrounds/polpota_harbor.jpg',
      featuredArtifactId: 'ghost_compass',
      featuredBossId: 'clockwork_god_aion',
      synopsis:
        "Beyond the emerald valley, salt winds carry ghostly shanties from Polpota Harbor while Professor Cogsworth's brass chimes freeze mid-stroke in the Junkyard of Echoes. Someone is siphoning the rhythm of time itself toward the high spires.",
      requirements: { minPlacedLands: 10, minQuests: 12, orCompletedArcs: 3 },
      rewards: {
        gold: 450,
        spiritCoins: 2,
        material: 'clockwork_gear',
        title: 'Voyager of Tides & Time',
        blessing: { maxHp: 12, atk: 2, def: 2, critPct: 2, label: '+12 Max HP · +2 ATK · +2 DEF · +2% Crit' },
      },
      cutscene: {
        title: 'Chapter III · When the Pendulum Paused',
        bgImage: 'assets/backgrounds/polpota_harbor.jpg',
        beats: [
          {
            speaker: 'First Mate Bones — Spectral Corsair of the S.S. Buccaneer',
            icon: '☠',
            portraitSrc: 'assets/characters/npc_first_mate_bones.jpg',
            text: "Har-har! Ye see that pale aurora coilin' off Polpota's waves? Even the tide's been hesitatin' before it breaks! Me compass spins straight toward the Junkyard's great brass tower—and beyond it, the clouds!",
          },
          {
            speaker: 'Professor Cogsworth — Master Horologist',
            icon: '🦉',
            portraitSrc: 'assets/characters/npc_prof_cogsworth.jpg',
            text: "Hoot—most alarming! My chronometers lost seven full heartbeats last midnight! The ancient Clockwork God Aion is waking inside the spire, attempting to halt decay forever by stopping every clock in Fa'Diel!",
          },
          {
            speaker: 'Captain Dune — Sand-Sailor of Duma',
            icon: '🏜',
            portraitSrc: 'assets/characters/npc_captain_dune.jpg',
            text: 'A world without changing seasons, without sunrise or sunset... sounds like a tomb polished to a mirror shine. Tell me, traveler—what makes a fleeting moment worth fighting for?',
          },
        ],
        choices: [
          {
            id: 'ch3_memory',
            fate: 'starweaver',
            points: 2,
            label: '💎 "Every passing second writes a memory no eternity can counterfeit."',
            sub: '+2 Starweaver Fate · Resonates with the chronometers of Fa\'Diel',
            reply: "Prof. Cogsworth adjusts his monocle, visibly moved. 'Splendidly put! Even brass gears sing sweeter when they know the song has a finale.'",
            chronicleNote: 'Affirmed that fleeting memories give Fa\'Diel its truest brilliance.',
          },
          {
            id: 'ch3_voyage',
            fate: 'wildheart',
            points: 2,
            label: '🌿 "Tomorrow is an uncharted sea—and I mean to sail every wave of it!"',
            sub: '+2 Wildheart Fate · Fuels the sails of the S.S. Buccaneer',
            reply: 'First Mate Bones slams his cutlass on the railing! "THAT be a captain\'s creed! Hoist the starlight sails!"',
            chronicleNote: 'Chose the thrill of uncharted tomorrows over frozen perfection.',
          },
          {
            id: 'ch3_balance',
            fate: 'sovereign',
            points: 2,
            label: '⚖ "Time must flow so old grief can heal and new seeds can sprout."',
            sub: '+2 Sovereign Fate · Restores harmonic cadence to the 7-Day Mana Calendar',
            reply: 'Captain Dune smiles warmly, resting a hand on his scimitars. "Spoken like one fit to guard the Mana Tree."',
            chronicleNote: 'Upheld the natural turning of seasons so healing and growth endure.',
          },
        ],
      },
      climaxCutscene: {
        title: 'Chapter III Finale · The Chime That Freed the Sea',
        bgImage: 'assets/backgrounds/junkyard_clockwork.jpg',
        beats: [
          {
            speaker: 'Professor Cogsworth — Master Horologist',
            icon: '🦉',
            portraitSrc: 'assets/characters/npc_prof_cogsworth.jpg',
            text: "CHIME! Every pendulum from Polpota to the Junkyard swings freely once more! And look inside Aion's core—a fractured jewel pulsing with cerulean sorrow. That is no ordinary crystal... it is a Jumi tear!",
          },
          {
            speaker: 'First Mate Bones — Spectral Corsair of the S.S. Buccaneer',
            icon: '☠',
            portraitSrc: 'assets/characters/npc_first_mate_bones.jpg',
            text: "Then set course for the stained-glass spires of Lumina! Sister Prism has waited centuries for someone bold enough to look past the glass!",
          },
        ],
      },
    },
    {
      id: 'ch4_jumi_tears',
      num: 4,
      roman: 'IV',
      actNum: 2,
      act: 'Act II · Tides & Pendulums',
      title: 'Tears of the Jumi & The Frozen Crown',
      subtitle: 'Unveil the sorrow of the Jumi Knights and shatter the Eclipse seal',
      icon: '💎',
      color: '#a5f3fc',
      bgImage: 'assets/backgrounds/lumina_sanctuary.jpg',
      featuredArtifactId: 'glass_prism',
      featuredBossId: 'jumi_guardian',
      synopsis:
        "Inside Lumina's weeping stained glass, Sister Prism reveals the tragic secret of the Jumi—beings born of living jewels whose stolen cores are being forged into a false Mana Crown by Dread Lord Malakor and the Eclipse Empress.",
      requirements: { minQuests: 22, minBosses: 6, orCompletedArcs: 5 },
      rewards: {
        gold: 650,
        spiritCoins: 2,
        material: 'star_quartz',
        title: 'Keeper of Jumi Tears',
        blessing: { maxHp: 16, atk: 3, def: 2, critPct: 2, label: '+16 Max HP · +3 ATK · +2 DEF · +2% Crit' },
      },
      cutscene: {
        title: 'Chapter IV · The Cathedral of Weeping Light',
        bgImage: 'assets/backgrounds/lumina_sanctuary.jpg',
        beats: [
          {
            speaker: 'Sister Prism — Oracle of the Jumi',
            icon: '🔮',
            portraitSrc: 'assets/characters/npc_sister_prism.jpg',
            text: "Each Jumi carries a single luminous core in place of a mortal heart. When one of us weeps for another, a jewel-tear heals their wound—yet for centuries, hunters stole our tears to hoard immortality.",
          },
          {
            speaker: 'Elazul\'s Shadow — Echo of the Jumi Knight',
            icon: '🛡',
            portraitSrc: 'assets/characters/boss_jumi_knight.jpg',
            text: '"Do not speak of mercy, mortal! We bled in silence while the world forgot our names. Only when the Starlight Core swallows the sky will our shattered kin be whole again!"',
          },
          {
            speaker: 'Sister Prism — Oracle of the Jumi',
            icon: '🔮',
            portraitSrc: 'assets/characters/npc_sister_prism.jpg',
            text: 'No—hatred only fractures the prism further! Traveler, our cores are humming in resonance with your blade. How will you answer the sorrow of the Jumi?',
          },
        ],
        choices: [
          {
            id: 'ch4_mend',
            fate: 'dawnkeeper',
            points: 3,
            label: '☀ "We will return every stolen tear—not a single Jumi will be left in the dark."',
            sub: '+3 Dawnkeeper Fate · Kindles healing starlight inside Lumina Sanctuary',
            reply: "Tears of gentle cyan light shimmer down Sister Prism's cheeks, knitting a crack in the cathedral window.",
            chronicleNote: 'Swore to restore every stolen Jumi core with compassion.',
          },
          {
            id: 'ch4_truth',
            fate: 'starweaver',
            points: 3,
            label: '💎 "Let the Starlight Core sing the truth aloud so the whole world remembers."',
            sub: '+3 Starweaver Fate · Awakens hidden Jumi resonances across the parchment',
            reply: 'The prism chandelier flares into seven-colored brilliance—even Elazul\'s Shadow pauses in quiet awe.',
            chronicleNote: 'Illuminated the forgotten history of the Jumi across Fa\'Diel.',
          },
          {
            id: 'ch4_oath',
            fate: 'sovereign',
            points: 3,
            label: '⚖ "Justice for the fallen, and protection for the living—both stand under my blade."',
            sub: '+3 Sovereign Fate · Forges unbreakable pact with the Jumi Wardens',
            reply: 'The prism hums with steady golden harmony, blessing your steel with crystalline poise.',
            chronicleNote: 'Forged a balanced pact of justice and protection for the Jumi.',
          },
        ],
      },
      climaxCutscene: {
        title: 'Chapter IV Finale · The Prism Mended',
        bgImage: 'assets/backgrounds/jumi_starlight_core.jpg',
        beats: [
          {
            speaker: 'Sister Prism — Oracle of the Jumi',
            icon: '🔮',
            portraitSrc: 'assets/characters/npc_sister_prism.jpg',
            text: "The weeping glass sings in seven pure chords once again! With the stolen cores freed, the veil over the upper skies has lifted—revealing six colossal beacons burning across Fa'Diel's outer frontiers!",
          },
          {
            speaker: 'The Hero of Fa\'Diel',
            icon: '⚔',
            portraitSrc: 'assets/characters/hero_portrait.jpg',
            text: "Act III begins. The Dragons of the Firmament and the Six Regional Wardens have awakened along the road to the Citadel of Eternity. Gather your allies—the Grand Convergence awaits!",
          },
        ],
      },
    },
    {
      id: 'ch5_six_wardens',
      num: 5,
      roman: 'V',
      actNum: 3,
      act: 'Act III · The Grand Convergence',
      title: 'Dragons of the Firmament & The Six Wardens',
      subtitle: 'Overcome the Six Regional Semi-Final Guardians guarding the Apex Road',
      icon: '🐉',
      color: '#ff922b',
      bgImage: 'assets/backgrounds/norn_peaks.jpg',
      featuredArtifactId: 'astral_tear',
      featuredBossId: 'arch_dragon_aurelion',
      synopsis:
        "As the Continent's ley-lines converge, six titanic Semi-Final Wardens—Fenrir, Helios, Thalassa, Aion, Malakor, and Seraphiel—rise alongside the ancient sky-dragons to judge whether mortals have grown wise enough to inherit the Mana Tree.",
      requirements: { minQuests: 35, minBosses: 10, orCompletedArcs: 8 },
      rewards: {
        gold: 950,
        spiritCoins: 3,
        material: 'dragon_scale',
        title: 'Warden-Breaker of the Continent',
        blessing: { maxHp: 20, atk: 4, def: 3, critPct: 3, label: '+20 Max HP · +4 ATK · +3 DEF · +3% Crit' },
      },
      cutscene: {
        title: 'Chapter V · Trial of the Six Horizons',
        bgImage: 'assets/backgrounds/norn_peaks.jpg',
        beats: [
          {
            speaker: "Arch-Dragon Aurelion — Mana's Ancient Echo",
            icon: '🐉',
            portraitSrc: 'assets/characters/boss_aurelion.jpg',
            text: '"Nine hundred winters I have watched kingdoms rise in pride and crumble into ash! Now six mighty Wardens bar the road to the Apex Throne. Prove your bonds are stronger than mortal folly!"',
          },
          {
            speaker: 'The Fellowship of Fa\'Diel',
            icon: '🤝',
            portraitSrc: 'assets/characters/npc_baron_ribbit.jpg',
            text: "Behind you stand the friends you've gathered along every winding trail—Kettleton, Pip, Ribbit, Pippin, Cogsworth, Dune, Bones, Prism, and your faithful Corral companion—weapons raised and spirits bright.",
          },
          {
            speaker: "Arch-Dragon Aurelion — Mana's Ancient Echo",
            icon: '🐉',
            portraitSrc: 'assets/characters/boss_aurelion.jpg',
            text: '"Hmph... You do not walk alone, little spark. Tell this old dragon before the skies ignite: what gives frail mortals the right to reshape Fa\'Diel?"',
          },
        ],
        choices: [
          {
            id: 'ch5_bonds',
            fate: 'dawnkeeper',
            points: 3,
            label: '☀ "Because we carry one another when we stumble—that is stronger than any god."',
            sub: '+3 Dawnkeeper Fate · Strengthens Synchro & Party Bond blessings',
            reply: "Aurelion's golden eyes soften with a rumble like distant summer thunder. 'Then show me the warmth of your fellowship!'",
            chronicleNote: 'Answered Aurelion\'s trial with the unbreakable power of fellowship.',
          },
          {
            id: 'ch5_will',
            fate: 'wildheart',
            points: 3,
            label: '🌿 "Because we refuse to kneel to fate—we write our own dawn!"',
            sub: '+3 Wildheart Fate · Ignites blazing frontier battle-spirit',
            reply: 'Aurelion spreads his solar wings with a triumphant roar! "Hah! Now THAT is the fire that once sang beside the Goddess!"',
            chronicleNote: 'Defied ancient fatalism before the skies of Fa\'Diel.',
          },
          {
            id: 'ch5_harmony',
            fate: 'starweaver',
            points: 3,
            label: '💎 "Because mortals, Spirits, and Beasts belong to one living melody."',
            sub: '+3 Starweaver Fate · Aligns all Eight Spirits behind your banner',
            reply: 'Eight motes of elemental light orbit Aurelion\'s horns in quiet reverence. "Wise beyond your years, Starweaver."',
            chronicleNote: 'Spoke for the shared harmony of mortals, Spirits, and beasts.',
          },
        ],
      },
      climaxCutscene: {
        title: 'Chapter V Finale · The Sky-Bridge Unsealed',
        bgImage: 'assets/backgrounds/citadel_of_eternity.jpg',
        beats: [
          {
            speaker: "Arch-Dragon Aurelion — Mana's Ancient Echo",
            icon: '🐉',
            portraitSrc: 'assets/characters/boss_aurelion.jpg',
            text: '"You have endured the judgment of six horizons! Behold—the golden cloud-bridge to the Mana Sanctuary Apex opens before your boots!"',
          },
          {
            speaker: 'Seraphina — Avatar of the Slumbering Tree',
            icon: '🌟',
            portraitSrc: 'assets/characters/boss_seraphina.jpg',
            text: '"Ascend with all the courage you have gathered, Parchment-Bearer. At the summit waits the Infinite Mana Emperor—still clutching the frozen amber of an age that refused to say goodbye."',
          },
        ],
      },
    },
    {
      id: 'ch6_eternity_apex',
      num: 6,
      roman: 'VI',
      actNum: 3,
      act: 'Act III · The Grand Convergence',
      title: 'The Citadel of Eternity & The Infinite Sovereign',
      subtitle: 'Ascend the Mana Sanctuary Apex and confront the Sovereign of Frozen Amber',
      icon: '👑',
      color: '#c77dff',
      bgImage: 'assets/backgrounds/mana_sanctuary_apex.jpg',
      featuredArtifactId: 'mana_seed',
      featuredBossId: 'infinite_mana_emperor',
      synopsis:
        "At the summit of the Mana Sanctuary Apex stands the Infinite Mana Emperor—the tragic architect who froze Fa'Diel into Artifacts to spare it from ever losing what it loved. Before the final duel, he offers you the Crown of Eternity itself.",
      requirements: { minQuests: 50, minBosses: 14, orDefeatedBoss: 'infinite_mana_emperor' },
      rewards: {
        gold: 1500,
        spiritCoins: 5,
        material: 'astral_gem',
        title: 'Defier of Frozen Eternity',
        blessing: { maxHp: 26, atk: 5, def: 4, critPct: 4, label: '+26 Max HP · +5 ATK · +4 DEF · +4% Crit' },
      },
      cutscene: {
        title: 'Chapter VI · The Offer of Eternal Amber',
        bgImage: 'assets/backgrounds/mana_sanctuary_apex.jpg',
        beats: [
          {
            speaker: 'Infinite Mana Emperor — Sovereign of the Apex',
            icon: '👑',
            portraitSrc: 'assets/characters/boss_mana_emperor.jpg',
            text: '"At last you reach my throne, Parchment-Bearer. Look down upon the worlds you unfolded—bright, fragile, and doomed to fade. Take my hand, and I shall seal every friend you love in flawless, painless eternity."',
          },
          {
            speaker: 'Seraphina — Avatar of the Slumbering Tree',
            icon: '🌟',
            portraitSrc: 'assets/characters/boss_seraphina.jpg',
            text: '"He speaks from an ancient wound, traveler... Long ago he watched a beloved kingdom fade, and swore nothing would ever change again. Yet a tree that never sheds a leaf can never bloom in spring!"',
          },
          {
            speaker: 'Infinite Mana Emperor — Sovereign of the Apex',
            icon: '👑',
            portraitSrc: 'assets/characters/boss_mana_emperor.jpg',
            text: '"Choose, mortal! Will you preserve Fa\'Diel in golden stillness—or shatter my throne and face the storm of living change?"',
          },
        ],
        choices: [
          {
            id: 'ch6_embrace_change',
            fate: 'wildheart',
            points: 4,
            label: '🌿 "Shatter the amber! Even a brief bloom in the sun beats an endless statue!"',
            sub: '+4 Wildheart Fate · Unseals the full blazing fury of the Apex Climax',
            reply: 'The Emperor raises his prismatic blade with a solemn nod. "Then prove your fleeting spark can outshine eternity!"',
            chronicleNote: 'Rejected eternal stasis to let Fa\'Diel live, stumble, and bloom freely.',
          },
          {
            id: 'ch6_forgive_emperor',
            fate: 'dawnkeeper',
            points: 4,
            label: '☀ "We remember those we lost by living fully—let me free you from your grief!"',
            sub: '+4 Dawnkeeper Fate · Pierces the Emperor\'s ancient sorrow with dawn',
            reply: 'For one heartbeat the Sovereign\'s mask trembles. "If such warmth truly endures... strike me down and show me!"',
            chronicleNote: 'Confronted the Infinite Emperor\'s grief with mercy and living hope.',
          },
          {
            id: 'ch6_new_covenant',
            fate: 'sovereign',
            points: 4,
            label: '⚖ "Neither ruin nor stasis—we will build a living covenant that remembers the past."',
            sub: '+4 Sovereign Fate · Establishes the Covenant of the Reborn Tree',
            reply: 'Eight prismatic wings unfurl across the heavens! "A bold decree! Let our blades test this new covenant!"',
            chronicleNote: 'Proclaimed a living covenant honoring memory while welcoming change.',
          },
        ],
      },
      climaxCutscene: {
        title: 'Chapter VI Finale · Dawn Breaks the Amber',
        bgImage: 'assets/backgrounds/mana_sanctuary.jpg',
        beats: [
          {
            speaker: 'Infinite Mana Emperor — Unmasked at Last',
            icon: '👑',
            portraitSrc: 'assets/characters/boss_mana_emperor.jpg',
            text: '"The amber melts... and for the first time in nine hundred years, I feel the cool wind of morning on my face. You were right, Parchment-Bearer. A single living sunrise outshines a frozen throne."',
          },
          {
            speaker: "Lil' Sprout — Chronicler of the Home Tree",
            icon: '🌳',
            portraitSrc: 'assets/characters/lil_sprout.jpg',
            text: "The Great Mana Tree is blossoming across all sixteen regions! Your True Epilogue is now unlocked—whenever you're ready, let's celebrate the Ever-Blooming Tree together!",
          },
        ],
      },
    },
    {
      id: 'ch7_true_epilogue',
      num: 7,
      roman: 'VII',
      actNum: 4,
      act: 'True Epilogue · The Ever-Blooming Tree',
      title: 'The Ever-Blooming Tree & Your Living Legend',
      subtitle: 'Unite the 100 Tales, 20 Bosses & 8 Spirits to ink your True Ending',
      icon: '🌳',
      color: '#ffe066',
      bgImage: 'assets/backgrounds/tree_of_mana_roots.jpg',
      featuredArtifactId: 'mana_seed',
      featuredBossId: 'mana_sovereign_radiance',
      synopsis:
        "The Mana Tree awakens in full watercolor splendor across all sixteen regions of Fa'Diel. Lil' Sprout opens the final gilded leaf of the Chronicle to weave your choices, bonds, and victories into your personalized True Ending.",
      requirements: { minQuests: 75, minBosses: 18, orCompletedArcs: 12 },
      rewards: {
        gold: 2500,
        spiritCoins: 8,
        material: 'astral_gem',
        title: "Chronicle Sovereign of Fa'Diel",
        blessing: { maxHp: 35, atk: 6, def: 5, critPct: 5, label: '+35 Max HP · +6 ATK · +5 DEF · +5% Crit' },
      },
      cutscene: {
        title: 'Chapter VII · The Ever-Blooming Storybook',
        bgImage: 'assets/backgrounds/tree_of_mana_roots.jpg',
        beats: [
          {
            speaker: "Mana Sovereign Radiance — Heart of the Reborn Tree",
            icon: '🌳',
            portraitSrc: 'assets/characters/boss_mana_sovereign.jpg',
            text: "Look upon the canopy you nurtured, beloved traveler. Every Artifact you placed, every wounded spirit you heard, and every song you played has woven itself into the roots of Fa'Diel.",
          },
          {
            speaker: "Lil' Sprout — Chronicler of the Home Tree",
            icon: '🌱',
            portraitSrc: 'assets/characters/lil_sprout.jpg',
            text: "I ran out of ink three times trying to write down all your adventures! Even Sir Kettleton wept straight into the teacup! Tell me—what final dedication shall I sign on the last page of our Storybook?",
          },
        ],
        choices: [
          {
            id: 'ch7_sign_dawn',
            fate: 'dawnkeeper',
            points: 3,
            label: '☀ "May the hearth always stay warm for every wanderer who needs a home."',
            sub: '+3 Dawnkeeper Fate · Seals the Chronicle in Dawnkeeper light',
            reply: "Golden petals drift over your Home Treehouse as the Eight Spirits sing a lullaby of peace.",
            chronicleNote: 'Dedicated the completed Fa\'Diel Chronicle to warmth and homecoming.',
          },
          {
            id: 'ch7_sign_wild',
            fate: 'wildheart',
            points: 3,
            label: '🌿 "This isn\'t the end—there\'s always another horizon beyond the next hill!"',
            sub: '+3 Wildheart Fate · Seals the Chronicle in Wildheart adventure',
            reply: "Lil' Sprout laughs and flips to a fresh blank page! 'Then let's keep walking forever!'",
            chronicleNote: 'Signed the Chronicle as an endless invitation to tomorrow\'s frontier.',
          },
          {
            id: 'ch7_sign_star',
            fate: 'starweaver',
            points: 3,
            label: '💎 "May every star and every Jumi tear remember how brightly we shone."',
            sub: '+3 Starweaver Fate · Seals the Chronicle in Starlight brilliance',
            reply: 'Constellations mirror the World Parchment overhead, glittering like a cathedral of living glass.',
            chronicleNote: 'Inscribed the completed Chronicle among the constellations of Fa\'Diel.',
          },
          {
            id: 'ch7_sign_sov',
            fate: 'sovereign',
            points: 3,
            label: '⚖ "To all who dream—may harmony and courage walk beside you."',
            sub: '+3 Sovereign Fate · Seals the Chronicle in Sovereign balance',
            reply: 'The Mana Tree chimes with all eight elements in perfect chord, crowning you Sovereign of Fa\'Diel.',
            chronicleNote: 'Crowned the Fa\'Diel Chronicle with the eternal chord of harmony.',
          },
        ],
      },
      climaxCutscene: {
        title: 'True Epilogue Sealed · The Legend Never Ends',
        bgImage: 'assets/backgrounds/mana_sanctuary.jpg',
        beats: [
          {
            speaker: "Lil' Sprout — Chronicler of the Home Tree",
            icon: '🌟',
            portraitSrc: 'assets/characters/lil_sprout.jpg',
            text: "Every chapter is sealed in gold leaf! Visit the Fate & Endings tab anytime to replay your Illustrated True Ending Finale with all your companions—and carry your Legend onward into No Future or New Game+!",
          },
        ],
      },
    },
  ];

  const CHAPTER_BY_ID = Object.fromEntries(CHAPTERS.map((c) => [c.id, c]));

  /**
   * 16 Multi-Character Party Hearth Skits ("Tales by the Hearth")!
   * Unlock organically as you progress chapters, recruit Story Guests, and topple bosses.
   */
  const CAMPFIRE_SKITS = [
    {
      id: 'skit_first_kettle',
      title: 'The Great Parchment Tea Ceremony',
      chapterNum: 1,
      icon: '🫖',
      bgImage: 'assets/backgrounds/home_village.jpg',
      participants: ['sir_kettleton'],
      unlock: { minChapterNum: 1 },
      rewardGold: 35,
      rewardBondXp: 25,
      beats: [
        { speaker: 'Sir Kettleton', icon: '🫖', portraitSrc: 'assets/characters/teacup_spirit.jpg', text: "Now hold still, Lil' Sprout! One does NOT unfold an ancient continent on an empty stomach—chamomile first, heroism second!" },
        { speaker: "Lil' Sprout", icon: '🌱', portraitSrc: 'assets/characters/lil_sprout.jpg', text: "Careful, Sir Kettleton—if you spill tea on the World Parchment, we'll accidentally sprout a Teapot Ocean right next to the orchard!" },
        { speaker: 'Sir Kettleton', icon: '🫖', portraitSrc: 'assets/characters/teacup_spirit.jpg', text: "A Teapot Ocean? Hmm... now THERE is a splendid Land-Make idea! What say you, traveler?" },
      ],
      choices: [
        { id: 'toast_warmth', fate: 'dawnkeeper', label: '☀ Raise a teacup to warm hearths & new friends!', reply: "Sir Kettleton's whistle chimes a jubilant C-major!" },
        { id: 'toast_adventure', fate: 'wildheart', label: '🌿 Gulp it down—the woods are waiting!', reply: "Lil' Sprout cheers as Sir Kettleton scrambles to pack a travel thermos!" },
      ],
    },
    {
      id: 'skit_pip_pricing',
      title: 'Cinder Market Tariff Debate',
      chapterNum: 1,
      icon: '🔥',
      bgImage: 'assets/backgrounds/cinder_market.jpg',
      participants: ['sir_kettleton', 'peddler_pip'],
      unlock: { minQuests: 2 },
      rewardGold: 45,
      rewardBondXp: 30,
      beats: [
        { speaker: 'Peddler Pip', icon: '🎒', portraitSrc: 'assets/characters/npc_peddler_pip.jpg', text: "Wait a second, Kettleton—you're tellin' me you pour gourmet Dewdrop Tea for FREE?! You're ruin'in the local beverage economy!" },
        { speaker: 'Sir Kettleton', icon: '🫖', portraitSrc: 'assets/characters/teacup_spirit.jpg', text: "Preposterous! Hospitality cannot be measured in Lucre, you roguish cinder-peddler! Though... I suppose a modest biscuit donation is acceptable." },
        { speaker: 'Peddler Pip', icon: '🎒', portraitSrc: 'assets/characters/npc_peddler_pip.jpg', text: "Aha! Now we're talkin' business! Hero, settle this—should our camp tea be free or a five-Lucre luxury?" },
      ],
      choices: [
        { id: 'free_tea', fate: 'dawnkeeper', label: '☀ Free tea for every weary traveler in Fa\'Diel!', reply: 'Pip sighs and laughs, tossing a handful of roasted chestnuts into the pot anyway.' },
        { id: 'fair_trade', fate: 'sovereign', label: '⚖ Free for friends, premium blend for Niccolo!', reply: 'Both Pip and Kettleton nod enthusiastically—an unbeatable compromise!' },
      ],
    },
    {
      id: 'skit_ribbit_chivalry',
      title: 'Philosophy of the Lily Pond',
      chapterNum: 2,
      icon: '🐸',
      bgImage: 'assets/backgrounds/lake_kilma.jpg',
      participants: ['baron_ribbit', 'pippin'],
      unlock: { minQuests: 4 },
      rewardGold: 45,
      rewardBondXp: 30,
      beats: [
        { speaker: 'Baron Ribbit', icon: '🐸', portraitSrc: 'assets/characters/npc_baron_ribbit.jpg', text: "Ribbit. Observe the dragonfly upon the reed, Pippin. It does not boast of its wings—it simply dances above the ripples." },
        { speaker: 'Pippin', icon: '🧚', portraitSrc: 'assets/characters/npc_pippin_faerie.jpg', text: "Teehee! Easy for you to say, Baron—you literally announce your own name in three-part harmony before every lunge!" },
        { speaker: 'Baron Ribbit', icon: '🐸', portraitSrc: 'assets/characters/npc_baron_ribbit.jpg', text: "Ahem... A knight's heraldry is an exception! Tell her, comrade—is flair not half of chivalry?" },
      ],
      choices: [
        { id: 'flair_yes', fate: 'wildheart', label: '🌿 Bold flair shakes the enemy before the blade even lands!', reply: 'Baron Ribbit puffs his chest proudly while Pippin plays a cheeky fanfare!' },
        { id: 'quiet_grace', fate: 'starweaver', label: '💎 True mastery shines quiet and clear like pond-glass.', reply: 'Baron Ribbit bows thoughtfully, admiring your serene wisdom.' },
      ],
    },
    {
      id: 'skit_thornspire_aftermath',
      title: 'The Rose That Refused to Wilt',
      chapterNum: 2,
      icon: '🌹',
      bgImage: 'assets/backgrounds/thornspire_keep.jpg',
      participants: ['baron_ribbit', 'sir_kettleton'],
      unlock: { minBosses: 1 },
      rewardGold: 50,
      rewardBondXp: 30,
      beats: [
        { speaker: 'Baron Ribbit', icon: '🐸', portraitSrc: 'assets/characters/npc_baron_ribbit.jpg', text: "Lord Brambelot's eyes cleared the moment his curse broke. Even proud thorns only grow so sharp when they're terrified of winter." },
        { speaker: 'Sir Kettleton', icon: '🫖', portraitSrc: 'assets/characters/teacup_spirit.jpg', text: "Indeed... Whoever whispered that promise of 'eternal bloom' to the valley wardens knew exactly which fears to pluck." },
        { speaker: "Lil' Sprout", icon: '🌱', portraitSrc: 'assets/characters/lil_sprout.jpg', text: "I pressed a single sunlit rose petal inside our Chronicle so we never forget why we fight." },
      ],
      choices: [
        { id: 'vow_heal', fate: 'dawnkeeper', label: '☀ Every corrupted guardian deserves a chance at sunrise.', reply: 'The pressed rose petal glows softly between the parchment pages.' },
        { id: 'vow_expose', fate: 'starweaver', label: '💎 We will unmask whoever planted that violet fear.', reply: 'Baron Ribbit sharpens his rapier with quiet determination.' },
      ],
    },
    {
      id: 'skit_pippin_ballad',
      title: 'Ballad of the Hero\'s Footsteps',
      chapterNum: 2,
      icon: '🎵',
      bgImage: 'assets/backgrounds/whispering_woods.jpg',
      participants: ['pippin', 'peddler_pip'],
      unlock: { minChapterNum: 2 },
      rewardGold: 50,
      rewardBondXp: 35,
      beats: [
        { speaker: 'Pippin', icon: '🧚', portraitSrc: 'assets/characters/npc_pippin_faerie.jpg', text: "Wait—what rhymes with 'Fa'Diel'? Steel? Zeal? Oh! 'A hero who made the whole continent heal!'" },
        { speaker: 'Peddler Pip', icon: '🎒', portraitSrc: 'assets/characters/npc_peddler_pip.jpg', text: "Don't forget a verse about my discount ember bombs! 'With Peddler Pip's unbeatable deal!'" },
        { speaker: 'Pippin', icon: '🧚', portraitSrc: 'assets/characters/npc_pippin_faerie.jpg', text: "Hahaha! Alright, Hero—what mood should the chorus of your legend carry?" },
      ],
      choices: [
        { id: 'song_brave', fate: 'wildheart', label: '🌿 A thunderous march for open roads!', reply: 'Pippin launches into an electrifying gale-jig around the campfire!' },
        { id: 'song_gentle', fate: 'dawnkeeper', label: '☀ A warm lantern-lullaby that calls wanderers home.', reply: 'Fireflies drift down from the canopy to dance along with Pippin\'s flute.' },
      ],
    },
    {
      id: 'skit_bones_shanty',
      title: 'Midnight Shanty on the S.S. Buccaneer',
      chapterNum: 3,
      icon: '⚓',
      bgImage: 'assets/backgrounds/ss_buccaneer.jpg',
      participants: ['first_mate_bones', 'pippin'],
      unlock: { minChapterNum: 3 },
      rewardGold: 55,
      rewardBondXp: 35,
      beats: [
        { speaker: 'First Mate Bones', icon: '☠', portraitSrc: 'assets/characters/npc_first_mate_bones.jpg', text: "♪ Fifteen chests on a starlight reef, yo-ho-ho and a cup o' Mana leaf! ♪ Why ain't ye clappin', little faerie?" },
        { speaker: 'Pippin', icon: '🧚', portraitSrc: 'assets/characters/npc_pippin_faerie.jpg', text: "Because you're keeping rhythm by rattling your own elbow, Bones! Here—let my flute add a treble line!" },
        { speaker: 'First Mate Bones', icon: '☠', portraitSrc: 'assets/characters/npc_first_mate_bones.jpg', text: "Har-har! Now THAT'S music fit to wake the Leviathan! Join the chorus, cap'n!" },
      ],
      choices: [
        { id: 'join_shanty', fate: 'wildheart', label: '🌿 Belt out the chorus at the top of your lungs!', reply: 'Even the harbor gulls squawk along in surprisingly decent harmony!' },
        { id: 'steer_stars', fate: 'starweaver', label: '💎 Hum the ancient navigator\'s cadence by starlight.', reply: 'Bones tips his tricorn hat in deep respect—"A true sky-sailor\'s ear!"' },
      ],
    },
    {
      id: 'skit_cogsworth_time',
      title: 'Why Clocks Should Never Stop',
      chapterNum: 3,
      icon: '⚙',
      bgImage: 'assets/backgrounds/junkyard_clockwork.jpg',
      participants: ['prof_cogsworth', 'sir_kettleton'],
      unlock: { minQuests: 10 },
      rewardGold: 60,
      rewardBondXp: 35,
      beats: [
        { speaker: 'Prof. Cogsworth', icon: '🦉', portraitSrc: 'assets/characters/npc_prof_cogsworth.jpg', text: "Hoot... I confess I once admired Aion's designs. An engine that never wears down, a brass flower that never loses a petal..." },
        { speaker: 'Sir Kettleton', icon: '🫖', portraitSrc: 'assets/characters/teacup_spirit.jpg', text: "Yet if time never turned, Professor, tea would never finish steeping! Sweetness requires waiting, warmth, and change." },
        { speaker: 'Prof. Cogsworth', icon: '🦉', portraitSrc: 'assets/characters/npc_prof_cogsworth.jpg', text: "Remarkable philosophy from a teapot! What keeps your own mainspring ticking forward, traveler?" },
      ],
      choices: [
        { id: 'tick_curiosity', fate: 'starweaver', label: '💎 Knowing tomorrow holds mysteries we haven\'t even imagined yet.', reply: 'Prof. Cogsworth polishes his lenses with a beaming smile.' },
        { id: 'tick_balance', fate: 'sovereign', label: '⚖ Every season has its own duty—and its own gift.', reply: 'Both Cogsworth and Kettleton lift their mugs in quiet accord.' },
      ],
    },
    {
      id: 'skit_dune_honor',
      title: 'Sand & Steel: Creed of the Frontier',
      chapterNum: 3,
      icon: '🏜',
      bgImage: 'assets/backgrounds/duma_dunes.jpg',
      participants: ['captain_dune', 'baron_ribbit'],
      unlock: { minBosses: 4 },
      rewardGold: 60,
      rewardBondXp: 40,
      beats: [
        { speaker: 'Captain Dune', icon: '⏳', portraitSrc: 'assets/characters/npc_captain_dune.jpg', text: "You swamp knights carry too many rules, Ribbit! Out on Duma's dunes, the only law is keeping your crew alive 'til sundown." },
        { speaker: 'Baron Ribbit', icon: '🐸', portraitSrc: 'assets/characters/npc_baron_ribbit.jpg', text: "Ribbit! Yet keeping one's comrades safe IS the very heart of knighthood, Captain! We speak the same oath in different dialects." },
        { speaker: 'Captain Dune', icon: '⏳', portraitSrc: 'assets/characters/npc_captain_dune.jpg', text: "Hah! Fair hit, frog knight! Hero—whose code carries further across Fa'Diel?" },
      ],
      choices: [
        { id: 'creed_both', fate: 'sovereign', label: '⚖ Honor and grit belong side by side in the same scabbard.', reply: 'Dune and Ribbit clink scimitar against rapier with twin grins!' },
        { id: 'creed_free', fate: 'wildheart', label: '🌿 Trust your instincts and never leave a friend in the dust!', reply: 'Captain Dune laughs heartily, clapping a hand on your shoulder.' },
      ],
    },
    {
      id: 'skit_prism_tears',
      title: 'Lanterns in the Stained Glass',
      chapterNum: 4,
      icon: '💎',
      bgImage: 'assets/backgrounds/lumina_sanctuary.jpg',
      participants: ['sister_prism', 'pippin'],
      unlock: { minChapterNum: 4 },
      rewardGold: 65,
      rewardBondXp: 40,
      beats: [
        { speaker: 'Sister Prism', icon: '🔮', portraitSrc: 'assets/characters/npc_sister_prism.jpg', text: "For centuries, we Jumi feared showing our light to strangers. Every sparkle felt like a beacon for jewel-hunters..." },
        { speaker: 'Pippin', icon: '🧚', portraitSrc: 'assets/characters/npc_pippin_faerie.jpg', text: "Then let's fill Lumina with so much laughter and music that nobody ever dares treat a living soul like treasure again!" },
        { speaker: 'Sister Prism', icon: '🔮', portraitSrc: 'assets/characters/npc_sister_prism.jpg', text: "Kind faerie... Traveler, do you truly believe mortals and Jumi can share one unbroken sky?" },
      ],
      choices: [
        { id: 'sky_mercy', fate: 'dawnkeeper', label: '☀ As long as we stand together, no Jumi will ever walk afraid again.', reply: 'A warm golden prism-halo blooms softly over Sister Prism\'s palms.' },
        { id: 'sky_truth', fate: 'starweaver', label: '💎 Truth and shared memory will bind our peoples forever.', reply: 'The cathedral crystals chime in serene celestial resonance.' },
      ],
    },
    {
      id: 'skit_prism_cogsworth',
      title: 'Living Crystal vs. Eternal Brass',
      chapterNum: 4,
      icon: '🔮',
      bgImage: 'assets/backgrounds/celestial_observatory.jpg',
      participants: ['sister_prism', 'prof_cogsworth'],
      unlock: { minQuests: 18 },
      rewardGold: 70,
      rewardBondXp: 40,
      beats: [
        { speaker: 'Prof. Cogsworth', icon: '🦉', portraitSrc: 'assets/characters/npc_prof_cogsworth.jpg', text: "Astounding! A Jumi core refracts all eight Mana Spirits without losing a single lumen—my finest prisms can't even manage four!" },
        { speaker: 'Sister Prism', icon: '🔮', portraitSrc: 'assets/characters/npc_sister_prism.jpg', text: "Because a Jumi core is not cut by tools, Professor—it is shaped by the people we love and the promises we keep." },
        { speaker: 'Prof. Cogsworth', icon: '🦉', portraitSrc: 'assets/characters/npc_prof_cogsworth.jpg', text: "Hoot... Perhaps the greatest blueprint in Fa'Diel isn't mechanical at all. What do you think, Hero?" },
      ],
      choices: [
        { id: 'craft_wonder', fate: 'starweaver', label: '💎 Science and spirit shine brightest when they learn from each other.', reply: 'Prism and Cogsworth immediately begin sketching a shared star-chart!' },
        { id: 'craft_heart', fate: 'dawnkeeper', label: '☀ Every masterpiece starts with caring for someone else.', reply: 'Sister Prism smiles gently as Cogsworth quietly writes that line in his journal.' },
      ],
    },
    {
      id: 'skit_bones_dune',
      title: 'Sea Sand & Salt Wind Rivalry',
      chapterNum: 4,
      icon: '🏴‍☠️',
      bgImage: 'assets/backgrounds/madora_beach.jpg',
      participants: ['first_mate_bones', 'captain_dune'],
      unlock: { minBosses: 6 },
      rewardGold: 70,
      rewardBondXp: 40,
      beats: [
        { speaker: 'First Mate Bones', icon: '☠', portraitSrc: 'assets/characters/npc_first_mate_bones.jpg', text: "Har-har! Callin' yerself a 'sand-corsair', Dune? Where's yer kraken? Where's yer salt spray?" },
        { speaker: 'Captain Dune', icon: '⏳', portraitSrc: 'assets/characters/npc_captain_dune.jpg', text: "Try sailing a skiff across a hundred-foot golden dune while a Chrono Sphinx chases your rudder, Bones!" },
        { speaker: 'First Mate Bones', icon: '☠', portraitSrc: 'assets/characters/npc_first_mate_bones.jpg', text: "Touché! Tell ye what—after we save Fa'Diel, we race from Madora Beach to Duma's Spire! Who's yer bet on, Hero?" },
      ],
      choices: [
        { id: 'bet_adventure', fate: 'wildheart', label: '🌿 Forget betting—I\'m entering the race myself!', reply: 'Both captains roar with laughter and swear to save you a starting lane!' },
        { id: 'bet_tie', fate: 'sovereign', label: '⚖ Combine both ships into a Sky-Sand-Sea flagship!', reply: 'Bones and Dune freeze—then grin wildly at the glorious madness of it!' },
      ],
    },
    {
      id: 'skit_six_wardens_council',
      title: 'War Council Beneath the Peaks',
      chapterNum: 5,
      icon: '🐉',
      bgImage: 'assets/backgrounds/norn_peaks.jpg',
      participants: ['baron_ribbit', 'captain_dune', 'sister_prism'],
      unlock: { minChapterNum: 5 },
      rewardGold: 80,
      rewardBondXp: 45,
      beats: [
        { speaker: 'Baron Ribbit', icon: '🐸', portraitSrc: 'assets/characters/npc_baron_ribbit.jpg', text: "Six titanic Wardens stand between us and the Apex—Fenrir's gales, Helios' sunfire, Thalassa's abyss, Aion's gears, Malakor's gloom, and Seraphiel's judgment." },
        { speaker: 'Sister Prism', icon: '🔮', portraitSrc: 'assets/characters/npc_sister_prism.jpg', text: "None of them were born evil. Each guards a pillar of the old world, terrified that letting go means oblivion." },
        { speaker: 'Captain Dune', icon: '⏳', portraitSrc: 'assets/characters/npc_captain_dune.jpg', text: "Then let's show all six that the new world is in steady hands. Give us the word, commander!" },
      ],
      choices: [
        { id: 'council_balance', fate: 'sovereign', label: '⚖ Honor their vigil—and carry the torch forward ourselves.', reply: 'The council raises blades and staves in unified resolve.' },
        { id: 'council_charge', fate: 'wildheart', label: '🌿 No trial too tall—we break through every gate together!', reply: 'A roaring cheer echoes off the snow-dusted peaks!' },
      ],
    },
    {
      id: 'skit_pip_relics',
      title: 'The Priceless Treasure in the Pack',
      chapterNum: 5,
      icon: '🎒',
      bgImage: 'assets/backgrounds/ulkan_crystal_mines.jpg',
      participants: ['peddler_pip', 'first_mate_bones'],
      unlock: { minBosses: 10 },
      rewardGold: 85,
      rewardBondXp: 45,
      beats: [
        { speaker: 'Peddler Pip', icon: '🎒', portraitSrc: 'assets/characters/npc_peddler_pip.jpg', text: "We've hauled adamantite, dragon scales, and astral gems worth a king's castle... yet look what's still wrapped at the bottom of my pack." },
        { speaker: 'First Mate Bones', icon: '☠', portraitSrc: 'assets/characters/npc_first_mate_bones.jpg', text: "Ain't that the bent tin lantern from Cinder Market? Why keep scrap when we're swimming in starlight?" },
        { speaker: 'Peddler Pip', icon: '🎒', portraitSrc: 'assets/characters/npc_peddler_pip.jpg', text: "Because that's the lantern our Hero walked out of the woods to return on Day One! No Lucre on earth buys a friend like that." },
      ],
      choices: [
        { id: 'keep_memories', fate: 'dawnkeeper', label: '☀ Every small kindness we shared is worth more than gold.', reply: 'Pip wipes his eyes quickly—"Aw shucks, must be ember-smoke in here!"' },
        { id: 'chart_treasures', fate: 'starweaver', label: '💎 Every Artifact tells the story of the hands that carried it.', reply: 'Bones claps Pip on the back, nodding solemnly.' },
      ],
    },
    {
      id: 'skit_eve_of_eternity',
      title: 'Campfire on the Eve of Eternity',
      chapterNum: 6,
      icon: '👑',
      bgImage: 'assets/backgrounds/citadel_of_eternity.jpg',
      participants: ['sir_kettleton', 'baron_ribbit', 'sister_prism', 'pippin'],
      unlock: { minChapterNum: 6 },
      rewardGold: 100,
      rewardBondXp: 55,
      beats: [
        { speaker: 'Sir Kettleton', icon: '🫖', portraitSrc: 'assets/characters/teacup_spirit.jpg', text: "Here we are—at the very threshold of the Mana Sanctuary Apex. One last pot of Midnight Mint before we meet the Infinite Sovereign." },
        { speaker: 'Pippin', icon: '🧚', portraitSrc: 'assets/characters/npc_pippin_faerie.jpg', text: "Isn't it funny? We started with a blank map, a mossy rock, and a missing teapot whistle... and now we're standing above the clouds!" },
        { speaker: 'Sister Prism', icon: '🔮', portraitSrc: 'assets/characters/npc_sister_prism.jpg', text: "Whatever waits beyond the golden gates, remember how brightly we shone around this little fire. What promise shall we carry into tomorrow?" },
      ],
      choices: [
        { id: 'eve_dawn', fate: 'dawnkeeper', label: '☀ "We all come home together for breakfast beneath the Tree!"', reply: 'Everyone raises their steaming cups into the starlit sky!' },
        { id: 'eve_sovereign', fate: 'sovereign', label: '⚖ "We face eternity with clear eyes, steady blades, and unshaken hearts."', reply: 'Baron Ribbit salutes as golden aurora ripples across the Citadel spires.' },
      ],
    },
    {
      id: 'skit_mirror_doubt',
      title: 'Reflections Before the Apex',
      chapterNum: 6,
      icon: '🪞',
      bgImage: 'assets/backgrounds/mana_sanctuary_apex.jpg',
      participants: ['prof_cogsworth', 'captain_dune'],
      unlock: { minBosses: 14 },
      rewardGold: 110,
      rewardBondXp: 55,
      beats: [
        { speaker: 'Prof. Cogsworth', icon: '🦉', portraitSrc: 'assets/characters/npc_prof_cogsworth.jpg', text: "The Infinite Emperor froze the world out of grief, not cruelty. Tell me honestly—if you could freeze one joyful afternoon forever, wouldn't you be tempted?" },
        { speaker: 'Captain Dune', icon: '⏳', portraitSrc: 'assets/characters/npc_captain_dune.jpg', text: "For half a heartbeat, maybe. Then I'd miss the sunset, the next port, and the surprise of seeing who walks through the tavern door next." },
        { speaker: 'The Hero of Fa\'Diel', icon: '⚔', portraitSrc: 'assets/characters/hero_portrait.jpg', text: "With the Apex Throne shining ahead, your own reflection gazes back from the crystal floor..." },
      ],
      choices: [
        { id: 'mirror_wild', fate: 'wildheart', label: '🌿 "A story only lives when you dare to turn the next page!"', reply: 'Dune pumps his fist as the crystal floor blazes with verdant light!' },
        { id: 'mirror_star', fate: 'starweaver', label: '💎 "Nothing we love is ever truly lost—it becomes part of who we are."', reply: 'Prof. Cogsworth bows quietly, deeply moved by your clarity.' },
      ],
    },
    {
      id: 'skit_everblooming_feast',
      title: 'The Grand Hearth Feast of Fa\'Diel',
      chapterNum: 7,
      icon: '🌳',
      bgImage: 'assets/backgrounds/tree_of_mana_roots.jpg',
      participants: ['sir_kettleton', 'peddler_pip', 'baron_ribbit', 'pippin', 'prof_cogsworth', 'captain_dune', 'first_mate_bones', 'sister_prism'],
      unlock: { minChapterNum: 7 },
      rewardGold: 150,
      rewardBondXp: 80,
      beats: [
        { speaker: "Lil' Sprout", icon: '🌱', portraitSrc: 'assets/characters/lil_sprout.jpg', text: "Everyone's here! Sir Kettleton's pouring honey-mint tea, Pip's grilling orchard skewers, Bones & Dune are arm-wrestling, and Pippin's leading the Eight Spirits in a waltz!" },
        { speaker: 'Baron Ribbit & Sister Prism', icon: '🌟', portraitSrc: 'assets/characters/npc_sister_prism.jpg', text: "Through thorns, tides, clockwork, and frozen amber—you brought every scattered page of Fa'Diel back into one living family." },
        { speaker: "Lil' Sprout", icon: '🌱', portraitSrc: 'assets/characters/lil_sprout.jpg', text: "Raise your glass, Legend of Fa'Diel—to the story we lived, and every adventure still waiting over the horizon!" },
      ],
      choices: [
        { id: 'feast_dawn', fate: 'dawnkeeper', label: '☀ "To warm hearths and bright mornings across all sixteen regions!"', reply: 'A shower of golden Mana blossoms blankets the entire village square!' },
        { id: 'feast_wild', fate: 'wildheart', label: '🌿 "To the next uncharted horizon—pack your boots, everyone!"', reply: 'The entire fellowship erupts in joyous laughter and clinking mugs!' },
        { id: 'feast_star', fate: 'starweaver', label: '💎 "To every memory and every star that guided us home!"', reply: 'Prismatic constellations shimmer brightly above the reborn Mana Tree.' },
        { id: 'feast_sov', fate: 'sovereign', label: '⚖ "To harmony, courage, and the eternal Storybook of Fa\'Diel!"', reply: 'All Eight Spirits ring out in a resplendent, unforgettable chord!' },
      ],
    },
  ];

  const SKIT_BY_ID = Object.fromEntries(CAMPFIRE_SKITS.map((s) => [s.id, s]));

  /**
   * 20/20 Bespoke Boss Pre-Battle Confrontations, Hero Retorts, Mid-Fight Phase Awakening Lines
   * & Bittersweet Legend-of-Mana Defeat Words!
   */
  const BOSS_DIALOGUES = {
    lord_brambelot: {
      preBattle: "Halt, trespasser! None shall pluck a single blossom from Thornspire while my crimson briars breathe!",
      heroRetort: "Your thorns are choking the whole valley, Brambelot—let us cut away the curse!",
      phase2Line: "🌹 Behold the Rose Knight's true bloom—thorns of crimson fury!",
      defeatLine: "Ah... the sunlight reaches the courtyard again. Thank you, young blade.",
    },
    jumi_guardian: {
      preBattle: "Another mortal come to gawk at weeping crystal? Draw your steel and face the weight of Jumi sorrow!",
      heroRetort: "We came to heal your shattered core—not steal it!",
      phase2Line: "💎 Prism Blink! Feel nine centuries of fractured starlight!",
      defeatLine: "My core... it no longer aches. Tell Sister Prism the light still holds.",
    },
    flame_abbot_ignis: {
      preBattle: "The furnace of the Grottoes must never cool! Offer your weapon to my sacred cinders!",
      heroRetort: "Hearth-fire is meant to warm travelers, not burn them!",
      phase2Line: "🔥 Rise, Cinder Sanctuary! Let the anvil roar in molten wrath!",
      defeatLine: "Hmph... a cleaner flame burns in your heart than in my brazier.",
    },
    dread_lord_malakor: {
      preBattle: "Step beyond the Underworld Gate and abandon every sunlit dream you cling to!",
      heroRetort: "Even in the deepest shadow, the lantern of Fa'Diel won't go out!",
      phase2Line: "💀 The Gate of Souls swings wide—witness the Reaper's eclipse!",
      defeatLine: "Impossible... mortal warmth still pierces the abyss.",
    },
    grand_lich_mordecai: {
      preBattle: "Centuries of forbidden chapters lie bound in my grimoire—and yours ends on this very page!",
      heroRetort: "Then it's time someone wrote a brighter ending!",
      phase2Line: "🕯 Soul Lanterns, converge! Unseal the Necrotic Codex!",
      defeatLine: "A footnote... undone by a wandering storybook hero...",
    },
    arch_dragon_aurelion: {
      preBattle: "Little spark beneath the boughs—show this ancient dragon whether your spirit deserves the sky!",
      heroRetort: "Watch closely, Aurelion! All of Fa'Diel rides beside our blade!",
      phase2Line: "🐉 Solar Ascension! Let the heavens test your resolve!",
      defeatLine: "Magnificent! Fly free, young hero—the firmament remembers your name.",
    },
    crystal_wyrm_veloria: {
      preBattle: "The snowfields keep their silence in diamond frost. Dare you shatter my glacial chorus?",
      heroRetort: "Spring always follows winter, Veloria—even atop Fieg Peak!",
      phase2Line: "❄ Crystalline Tempest! Freeze the very air between your heartbeats!",
      defeatLine: "How warm... the frost melts into clear mountain streams once more.",
    },
    abyssal_dragon_nyxar: {
      preBattle: "I am the shadow cast behind the Mana Tree itself! Kneel before the Eclipse Wyrm!",
      heroRetort: "Shadows only exist where there's light—and we're bringing the dawn!",
      phase2Line: "🌑 Void Supernova! Swallow the stars in abyssal wingbeats!",
      defeatLine: "Even the deepest night must yield when dawn refuses to falter...",
    },
    world_eater_fenrir: {
      preBattle: "GRAAAH! Chains of old gods could not bind my fangs—what hope has a mortal blade?!",
      heroRetort: "We're not here to chain you, Fenrir—we're here to tame the storm!",
      phase2Line: "🐺 Fenrir shatters his ancient chains! Feel the howl of the wild gale!",
      defeatLine: "Hmph... strong fangs, little wolf. The forest bough is yours to walk.",
    },
    chrono_sphinx_aeon: {
      preBattle: "Answer my riddle in steel: what endures when empires turn to desert sand?",
      heroRetort: "The stories we share and the friends we protect!",
      phase2Line: "⏳ Sands of Aeon, reverse! Witness the wrath of forgotten ages!",
      defeatLine: "A worthy answer... pass freely across Duma's golden dunes.",
    },
    abyssal_kraken_thalassa: {
      preBattle: "The deep trench claims every ship that dares forget the sea's majesty!",
      heroRetort: "Fair winds or maelstrom—the S.S. Buccaneer never turns back!",
      phase2Line: "🐙 Abyssal Maelstrom! Let the ocean floor rise to swallow the sky!",
      defeatLine: "The tides calm... sail on, fearless voyagers of the sapphire sea.",
    },
    leviathan_empress_scyla: {
      preBattle: "Hear the siren tide, surface-dweller! My palace beneath the waves shall be your cradle!",
      heroRetort: "Save your lullaby, Empress—our journey is far from over!",
      phase2Line: "🌊 Tidal Sovereign! Crash upon them with seven seas of foam!",
      defeatLine: "Such radiant courage... the harbor waters will carry you gently home.",
    },
    solar_colossus_helios: {
      preBattle: "FORGED IN PRIMEVAL SUNFIRE! STEP INTO THE CRUCIBLE AND BE MEASURED!",
      heroRetort: "Tempered steel fears no furnace—bring everything you've got!",
      phase2Line: "☀ SOLAR MELTDOWN! RADIANCE BEYOND MORTAL MEASURE!",
      defeatLine: "WORTHY STEEL... THE ANCIENT FORGE SALUTES ITS MASTER.",
    },
    clockwork_god_aion: {
      preBattle: "TICK... TOCK... IMPERFECTION DETECTED. INITIATING ETERNAL TIME-LOCK.",
      heroRetort: "Nobody's stopping Fa'Diel's clock on our watch!",
      phase2Line: "⚙ PENDULUM REVERSAL! FREEZE THE GEARS OF DESTINY!",
      defeatLine: "CHIME... RESTORED... PERHAPS UNSCRIPTED TIME HOLDS... BEAUTY...",
    },
    seraphina_mana_avatar: {
      preBattle: "Come forth, bearer of the Parchment. Let the Tree's avatar weigh the dream within your heart.",
      heroRetort: "Every land we awakened is proof—Fa'Diel is ready to bloom again!",
      phase2Line: "🌟 Celestial Awakening! Let the petals of eternity judge your song!",
      defeatLine: "Yes... the Mana Tree hears you clearly now. Walk onward in grace.",
    },
    celestial_archon_seraphiel: {
      preBattle: "Beyond this gate lies the Apex Throne. None pass without enduring the Blade of Judgment!",
      heroRetort: "We've walked every region to stand here—raise your wings, Archon!",
      phase2Line: "⚖ Judgment Unsealed! Lightning of the high firmament, descend!",
      defeatLine: "Your resolve shines without flaw. The Apex Throne awaits you.",
    },
    infinite_mana_emperor: {
      preBattle: "All eight elements bow to my stillness! Why fight for a fleeting world when I offer eternity?!",
      heroRetort: "Because a living moment with friends outshines a thousand frozen centuries!",
      phase2Line: "👑 Infinite Sovereign! Witness the prism of absolute eternity!",
      defeatLine: "Ah... I remember now. The warmth of a single fleeting sunrise... thank you.",
    },
    mana_sovereign_radiance: {
      preBattle: "Beloved child of the Parchment—dance one final chorus with the living heart of Mana!",
      heroRetort: "With joy and gratitude—let's make this finale unforgettable!",
      phase2Line: "🌳 Ever-Blooming Radiance! Let all eight Spirits sing as one!",
      defeatLine: "Marvelous! The Storybook of Fa'Diel shall bloom forever in your hands.",
    },
    eclipse_empress_nyx: {
      preBattle: "Silver moonlight hides every ache. Surrender your blade to the quiet crescent night!",
      heroRetort: "Moonlight and sunlight both belong to Fa'Diel—neither should rule alone!",
      phase2Line: "🌙 Shattered Crescent! Witness the splendor of the Void Eclipse!",
      defeatLine: "A gentle dawn after a long night... perhaps the morning is worth seeing.",
    },
    mirror_phantom_noir: {
      preBattle: "Look into the glass, hero—every doubt you buried wears my face and wields your stance!",
      heroRetort: "I accept every scar and stumble—they're what made me who I am!",
      phase2Line: "🪞 Mirror Shatter! Face the shadow of your own ambition!",
      defeatLine: "No hesitation left in your eyes... the reflection finally smiles back.",
    },
  };

  function createInitialStoryChronicleState() {
    return {
      currentChapterId: CHAPTERS[0].id,
      unlockedChapters: [CHAPTERS[0].id],
      claimedChapters: [],
      watchedCutscenes: [],
      watchedClimaxScenes: [],
      watchedSkits: [],
      skitChoices: {},
      choices: {}, // chapterId -> { choiceId, fate, points, note, chapterRoman, chapterTitle }
      fatePoints: { dawnkeeper: 0, wildheart: 0, starweaver: 0, sovereign: 0 },
      confrontedBosses: [],
      chronicleTimeline: [], // [{ icon, tag, text, day }]
      activeTitle: 'Wandering Parchment-Bearer',
      epilogueUnlocked: false,
      endingWatched: false,
    };
  }

  function normalizeStoryChronicleState(raw) {
    const def = createInitialStoryChronicleState();
    if (!raw || typeof raw !== 'object') return def;
    return {
      currentChapterId: CHAPTER_BY_ID[raw.currentChapterId] ? raw.currentChapterId : def.currentChapterId,
      unlockedChapters: Array.isArray(raw.unlockedChapters)
        ? Array.from(new Set([CHAPTERS[0].id, ...raw.unlockedChapters.filter((id) => Boolean(CHAPTER_BY_ID[id]))]))
        : def.unlockedChapters.slice(),
      claimedChapters: Array.isArray(raw.claimedChapters)
        ? Array.from(new Set(raw.claimedChapters.filter((id) => Boolean(CHAPTER_BY_ID[id]))))
        : [],
      watchedCutscenes: Array.isArray(raw.watchedCutscenes)
        ? Array.from(new Set(raw.watchedCutscenes.filter((id) => Boolean(CHAPTER_BY_ID[id]))))
        : [],
      watchedClimaxScenes: Array.isArray(raw.watchedClimaxScenes)
        ? Array.from(new Set(raw.watchedClimaxScenes.filter((id) => Boolean(CHAPTER_BY_ID[id]))))
        : [],
      watchedSkits: Array.isArray(raw.watchedSkits)
        ? Array.from(new Set(raw.watchedSkits.filter((id) => Boolean(SKIT_BY_ID[id]))))
        : [],
      skitChoices: (raw.skitChoices && typeof raw.skitChoices === 'object') ? { ...raw.skitChoices } : {},
      choices: (raw.choices && typeof raw.choices === 'object') ? { ...raw.choices } : {},
      fatePoints: {
        dawnkeeper: Number(raw.fatePoints && raw.fatePoints.dawnkeeper) || 0,
        wildheart: Number(raw.fatePoints && raw.fatePoints.wildheart) || 0,
        starweaver: Number(raw.fatePoints && raw.fatePoints.starweaver) || 0,
        sovereign: Number(raw.fatePoints && raw.fatePoints.sovereign) || 0,
      },
      confrontedBosses: Array.isArray(raw.confrontedBosses) ? Array.from(new Set(raw.confrontedBosses)) : [],
      chronicleTimeline: Array.isArray(raw.chronicleTimeline) ? raw.chronicleTimeline.slice(-40) : [],
      activeTitle: typeof raw.activeTitle === 'string' && raw.activeTitle ? raw.activeTitle : def.activeTitle,
      epilogueUnlocked: Boolean(raw.epilogueUnlocked),
      endingWatched: Boolean(raw.endingWatched),
    };
  }

  function appendTimelineEntry(state, icon, tag, text) {
    if (!state) return;
    state.storyChronicle = normalizeStoryChronicleState(state.storyChronicle);
    const tl = state.storyChronicle.chronicleTimeline;
    const entry = {
      icon: icon || '📜',
      tag: tag || 'Story',
      text: String(text || ''),
      day: (state.daysPassed || 0) + 1,
    };
    const last = tl[tl.length - 1];
    if (last && last.tag === entry.tag && last.text === entry.text) return;
    tl.push(entry);
    if (tl.length > 40) tl.splice(0, tl.length - 40);
  }

  function getDominantFatePath(scState) {
    const fp = (scState && scState.fatePoints) || {};
    let bestId = 'sovereign';
    let bestScore = -1;
    let total = 0;
    for (const id of FATE_IDS) {
      const v = Number(fp[id]) || 0;
      total += v;
      if (v > bestScore) {
        bestScore = v;
        bestId = id;
      }
    }
    if (total === 0) bestId = 'sovereign';
    return { ...FATE_PATHS[bestId], score: Math.max(0, bestScore), totalPoints: total };
  }

  function getChronicleRank(scState) {
    const norm = normalizeStoryChronicleState(scState);
    const score =
      norm.claimedChapters.length * 4 +
      norm.watchedCutscenes.length * 1 +
      norm.watchedSkits.length * 1 +
      norm.confrontedBosses.length * 1 +
      (norm.endingWatched ? 4 : 0);
    let cur = CHRONICLE_RANKS[0];
    let next = CHRONICLE_RANKS[1] || null;
    for (let i = 0; i < CHRONICLE_RANKS.length; i++) {
      if (score >= CHRONICLE_RANKS[i].minScore) {
        cur = CHRONICLE_RANKS[i];
        next = CHRONICLE_RANKS[i + 1] || null;
      }
    }
    return { ...cur, score, nextRank: next };
  }

  function getStoryChronicleBonuses(scState) {
    const norm = normalizeStoryChronicleState(scState);
    let bonusMaxHp = 0;
    let bonusAtk = 0;
    let bonusDef = 0;
    let bonusCritPct = 0;
    for (const chId of norm.claimedChapters) {
      const ch = CHAPTER_BY_ID[chId];
      if (!ch || !ch.rewards || !ch.rewards.blessing) continue;
      bonusMaxHp += ch.rewards.blessing.maxHp || 0;
      bonusAtk += ch.rewards.blessing.atk || 0;
      bonusDef += ch.rewards.blessing.def || 0;
      bonusCritPct += ch.rewards.blessing.critPct || 0;
    }
    const rankInfo = getChronicleRank(norm);
    bonusMaxHp += rankInfo.bonusHp || 0;
    bonusAtk += rankInfo.bonusAtk || 0;
    bonusDef += rankInfo.bonusDef || 0;

    const dom = getDominantFatePath(norm);
    const activeFateBonus = dom.totalPoints >= 2
      ? dom.bonuses
      : { hpPct: 0, healMult: 1, atkPct: 0, defPct: 0, critPct: 0, goldMult: 1, xpMult: 1, bossDmgPct: 0 };
    return {
      bonusMaxHp,
      bonusAtk,
      bonusDef,
      bonusCritPct: bonusCritPct + (activeFateBonus.critPct || 0),
      hpPct: activeFateBonus.hpPct || 0,
      atkPct: activeFateBonus.atkPct || 0,
      defPct: activeFateBonus.defPct || 0,
      bossDmgPct: activeFateBonus.bossDmgPct || 0,
      healMult: activeFateBonus.healMult || 1.0,
      goldMult: activeFateBonus.goldMult || 1.0,
      xpMult: activeFateBonus.xpMult || 1.0,
      dominantFate: dom,
      rankInfo,
      claimedCount: norm.claimedChapters.length,
    };
  }

  function _collectStateMetrics(state, Schemas) {
    const st = state || {};
    const placedCount = st.placedArtifacts ? Object.keys(st.placedArtifacts).length : 0;
    const completedQuests = Array.isArray(st.completedQuests) ? st.completedQuests.length : 0;
    const completedArcs = Array.isArray(st.completedArcs) ? st.completedArcs.length : 0;
    const bestiary = st.bestiary || {};
    const defeatedBossSet = new Set();
    if (Schemas && Schemas.ENEMIES) {
      for (const [id, def] of Object.entries(Schemas.ENEMIES)) {
        if (def && def.isBoss && (bestiary[id] || 0) > 0) defeatedBossSet.add(id);
      }
    } else {
      for (const [id, cnt] of Object.entries(bestiary)) {
        if (BOSS_DIALOGUES[id] && cnt > 0) defeatedBossSet.add(id);
      }
    }
    return { placedCount, completedQuests, completedArcs, defeatedBossCount: defeatedBossSet.size, defeatedBossSet };
  }

  function evaluateChapterRequirements(ch, state, Schemas) {
    const m = _collectStateMetrics(state, Schemas);
    const req = ch.requirements || {};
    const items = [];
    let primaryMet = true;

    if (typeof req.minPlacedLands === 'number') {
      const ok = m.placedCount >= req.minPlacedLands;
      items.push({ label: `Awaken Lands (${Math.min(m.placedCount, req.minPlacedLands)}/${req.minPlacedLands})`, met: ok, cur: m.placedCount, max: req.minPlacedLands });
      if (!ok) primaryMet = false;
    }
    if (typeof req.minQuests === 'number') {
      const ok = m.completedQuests >= req.minQuests;
      items.push({ label: `Clear Storybook Quests (${Math.min(m.completedQuests, req.minQuests)}/${req.minQuests})`, met: ok, cur: m.completedQuests, max: req.minQuests });
      if (!ok) primaryMet = false;
    }
    if (typeof req.minBosses === 'number') {
      const ok = m.defeatedBossCount >= req.minBosses;
      items.push({ label: `Defeat Unique Bosses (${Math.min(m.defeatedBossCount, req.minBosses)}/${req.minBosses})`, met: ok, cur: m.defeatedBossCount, max: req.minBosses });
      if (!ok) primaryMet = false;
    }

    let altMet = false;
    if (req.orDefeatedBoss) {
      const bOk = m.defeatedBossSet.has(req.orDefeatedBoss);
      const bName = (Schemas && Schemas.ENEMIES && Schemas.ENEMIES[req.orDefeatedBoss] && Schemas.ENEMIES[req.orDefeatedBoss].name) || req.orDefeatedBoss;
      items.push({ label: `Or Vanquish ${bName}`, met: bOk, alt: true });
      if (bOk) altMet = true;
    }
    if (typeof req.orCompletedArcs === 'number') {
      const aOk = m.completedArcs >= req.orCompletedArcs;
      items.push({ label: `Or Complete Story Arcs (${Math.min(m.completedArcs, req.orCompletedArcs)}/${req.orCompletedArcs})`, met: aOk, alt: true });
      if (aOk) altMet = true;
    }

    const complete = primaryMet || altMet;
    const primaryItems = items.filter((it) => !it.alt && typeof it.max === 'number' && it.max > 0);
    const pct = complete
      ? 100
      : primaryItems.length > 0
        ? Math.round((primaryItems.reduce((s, it) => s + Math.min(1, (it.cur || 0) / it.max), 0) / primaryItems.length) * 100)
        : 0;
    return { complete, pct, items };
  }

  function isSkitUnlocked(skit, state, Schemas) {
    if (!skit) return false;
    const sc = normalizeStoryChronicleState(state && state.storyChronicle);
    const m = _collectStateMetrics(state, Schemas);
    const maxUnlockedNum = sc.unlockedChapters.reduce((mx, id) => Math.max(mx, (CHAPTER_BY_ID[id] && CHAPTER_BY_ID[id].num) || 1), 1);
    const u = skit.unlock || {};
    if (typeof u.minChapterNum === 'number' && maxUnlockedNum < u.minChapterNum) return false;
    if (typeof u.minQuests === 'number' && m.completedQuests < u.minQuests) return false;
    if (typeof u.minBosses === 'number' && m.defeatedBossCount < u.minBosses) return false;
    return true;
  }

  function getCompanionCameo(chapterId, activeGuestId) {
    const ch = CHAPTER_BY_ID[chapterId];
    const cameo = activeGuestId && COMPANION_CAMEOS[activeGuestId];
    if (!ch || !cameo) return null;
    const idx = Math.min(cameo.linesByAct.length - 1, Math.max(0, (ch.actNum || 1) - 1));
    return {
      speaker: cameo.speaker,
      icon: cameo.icon,
      portraitSrc: cameo.portraitSrc,
      text: cameo.linesByAct[idx],
    };
  }

  function syncStoryChronicle(state, Schemas) {
    if (!state) return { newlyUnlockedChapters: [], newlyReadyChapters: [], newlyUnlockedSkits: [] };
    state.storyChronicle = normalizeStoryChronicleState(state.storyChronicle);
    const sc = state.storyChronicle;
    const unlockedSet = new Set(sc.unlockedChapters);
    const claimedSet = new Set(sc.claimedChapters);
    const newlyUnlockedChapters = [];
    const newlyReadyChapters = [];

    // Sync any defeated bosses into confrontedBosses
    const m = _collectStateMetrics(state, Schemas);
    for (const bId of m.defeatedBossSet) {
      if (!sc.confrontedBosses.includes(bId)) sc.confrontedBosses.push(bId);
    }

    for (let i = 0; i < CHAPTERS.length; i++) {
      const ch = CHAPTERS[i];
      const prevCh = i > 0 ? CHAPTERS[i - 1] : null;
      const prevDone = !prevCh || claimedSet.has(prevCh.id) || evaluateChapterRequirements(prevCh, state, Schemas).complete;
      if (prevDone && !unlockedSet.has(ch.id)) {
        unlockedSet.add(ch.id);
        sc.unlockedChapters.push(ch.id);
        newlyUnlockedChapters.push(ch);
        appendTimelineEntry(state, ch.icon, `Chapter ${ch.roman}`, `Unlocked Chapter ${ch.roman}: ${ch.title}`);
      }
      if (unlockedSet.has(ch.id) && !claimedSet.has(ch.id)) {
        const ev = evaluateChapterRequirements(ch, state, Schemas);
        if (ev.complete) newlyReadyChapters.push(ch);
      }
    }

    // Current active chapter = first unlocked unclaimed chapter (or final chapter if all claimed)
    let activeId = CHAPTERS[CHAPTERS.length - 1].id;
    for (const ch of CHAPTERS) {
      if (unlockedSet.has(ch.id) && !claimedSet.has(ch.id)) {
        activeId = ch.id;
        break;
      }
    }
    sc.currentChapterId = activeId;
    if (claimedSet.has('ch6_eternity_apex') || claimedSet.has('ch7_true_epilogue')) {
      sc.epilogueUnlocked = true;
    }

    const newlyUnlockedSkits = CAMPFIRE_SKITS.filter(
      (sk) => isSkitUnlocked(sk, state, Schemas) && !sc.watchedSkits.includes(sk.id)
    );
    return { newlyUnlockedChapters, newlyReadyChapters, newlyUnlockedSkits };
  }

  function recordBossConfrontation(state, bossId, Schemas) {
    if (!state || !bossId || !BOSS_DIALOGUES[bossId]) return { ok: false, firstTime: false };
    state.storyChronicle = normalizeStoryChronicleState(state.storyChronicle);
    const sc = state.storyChronicle;
    const firstTime = !sc.confrontedBosses.includes(bossId);
    if (firstTime) {
      sc.confrontedBosses.push(bossId);
      const bName = (Schemas && Schemas.ENEMIES && Schemas.ENEMIES[bossId] && Schemas.ENEMIES[bossId].name) || bossId;
      appendTimelineEntry(state, '👑', 'Boss Encounter', `Confronted ${bName}`);
    }
    return { ok: true, firstTime, dialogue: BOSS_DIALOGUES[bossId] };
  }

  function recordCutsceneChoice(state, chapterId, choiceId) {
    if (!state) return { ok: false, reason: 'Invalid state' };
    state.storyChronicle = normalizeStoryChronicleState(state.storyChronicle);
    const sc = state.storyChronicle;
    const ch = CHAPTER_BY_ID[chapterId];
    if (!ch || !ch.cutscene) return { ok: false, reason: 'Unknown chapter' };
    const choice = (ch.cutscene.choices || []).find((c) => c.id === choiceId);
    if (!choice) return { ok: false, reason: 'Unknown story choice' };

    if (!sc.watchedCutscenes.includes(chapterId)) sc.watchedCutscenes.push(chapterId);
    const alreadyChosen = Boolean(sc.choices[chapterId]);
    if (!alreadyChosen) {
      sc.choices[chapterId] = {
        choiceId: choice.id,
        fate: choice.fate,
        points: choice.points || 2,
        note: choice.chronicleNote || choice.label,
        chapterRoman: ch.roman,
        chapterTitle: ch.title,
      };
      if (sc.fatePoints[choice.fate] !== undefined) {
        sc.fatePoints[choice.fate] += choice.points || 2;
      }
      const fp = FATE_PATHS[choice.fate];
      appendTimelineEntry(state, fp ? fp.icon : '📜', `Ch.${ch.roman} Vow`, choice.chronicleNote || choice.label);
    }
    return {
      ok: true,
      alreadyChosen,
      choice,
      dominantFate: getDominantFatePath(sc),
    };
  }

  function recordClimaxSceneWatched(state, chapterId) {
    if (!state || !CHAPTER_BY_ID[chapterId]) return false;
    state.storyChronicle = normalizeStoryChronicleState(state.storyChronicle);
    if (!state.storyChronicle.watchedClimaxScenes.includes(chapterId)) {
      state.storyChronicle.watchedClimaxScenes.push(chapterId);
    }
    return true;
  }

  function recordEndingWatched(state) {
    if (!state) return false;
    state.storyChronicle = normalizeStoryChronicleState(state.storyChronicle);
    const first = !state.storyChronicle.endingWatched;
    state.storyChronicle.endingWatched = true;
    if (first) {
      const dom = getDominantFatePath(state.storyChronicle);
      appendTimelineEntry(state, '🌟', 'True Ending', `Witnessed ${dom.epilogueTitle}`);
    }
    return true;
  }

  function watchStorySkit(state, skitId, choiceId, deps) {
    if (!state) return { ok: false, reason: 'Invalid state' };
    state.storyChronicle = normalizeStoryChronicleState(state.storyChronicle);
    const sc = state.storyChronicle;
    const skit = SKIT_BY_ID[skitId];
    if (!skit) return { ok: false, reason: 'Unknown Hearth Skit' };
    const Schemas = deps && deps.Schemas;
    if (!isSkitUnlocked(skit, state, Schemas)) return { ok: false, reason: 'Skit not yet unlocked' };
    const choice = (skit.choices || []).find((c) => c.id === choiceId) || skit.choices[0];
    if (!choice) return { ok: false, reason: 'Unknown skit choice' };

    const alreadyWatched = sc.watchedSkits.includes(skitId);
    let goldAwarded = 0;
    let bondXpAwarded = 0;
    if (!alreadyWatched) {
      sc.watchedSkits.push(skitId);
      sc.skitChoices[skitId] = { choiceId: choice.id, fate: choice.fate, title: skit.title };
      if (sc.fatePoints[choice.fate] !== undefined) sc.fatePoints[choice.fate] += 1;
      goldAwarded = skit.rewardGold || 40;
      state.gold = (state.gold || 0) + goldAwarded;
      const StoryGuests = deps && deps.StoryGuests;
      if (StoryGuests && typeof StoryGuests.awardGuestBattleXp === 'function' && state.storyGuests) {
        const unlocked = Array.isArray(state.storyGuests.unlocked) ? state.storyGuests.unlocked : [];
        for (const gId of skit.participants || []) {
          if (unlocked.includes(gId)) {
            StoryGuests.awardGuestBattleXp(state, gId, skit.rewardBondXp || 25);
            bondXpAwarded += skit.rewardBondXp || 25;
          }
        }
      }
      appendTimelineEntry(state, skit.icon, 'Hearth Skit', `Shared "${skit.title}" by the Hearth`);
    }
    return {
      ok: true,
      alreadyWatched,
      skit,
      choice,
      goldAwarded,
      bondXpAwarded,
      dominantFate: getDominantFatePath(sc),
      rankInfo: getChronicleRank(sc),
    };
  }

  function claimChapterMilestone(state, chapterId, Schemas) {
    if (!state) return { ok: false, reason: 'Invalid state' };
    syncStoryChronicle(state, Schemas);
    const sc = state.storyChronicle;
    const ch = CHAPTER_BY_ID[chapterId];
    if (!ch) return { ok: false, reason: 'Unknown chapter' };
    if (sc.claimedChapters.includes(chapterId)) return { ok: false, reason: 'Chapter reward already claimed' };
    const ev = evaluateChapterRequirements(ch, state, Schemas);
    if (!ev.complete) return { ok: false, reason: 'Chapter objectives not yet complete' };

    sc.claimedChapters.push(chapterId);
    if (ch.rewards && ch.rewards.gold) {
      state.gold = (state.gold || 0) + ch.rewards.gold;
    }
    if (ch.rewards && ch.rewards.spiritCoins) {
      state.spiritCoins = (state.spiritCoins || 0) + ch.rewards.spiritCoins;
    }
    if (ch.rewards && ch.rewards.material && state.materials) {
      state.materials[ch.rewards.material] = (state.materials[ch.rewards.material] || 0) + 2;
    }
    if (ch.rewards && ch.rewards.title) {
      sc.activeTitle = ch.rewards.title;
    }
    appendTimelineEntry(state, ch.icon, `Chapter ${ch.roman} Clear`, `Completed "${ch.title}" — Title: ${ch.rewards.title}`);
    const nextIdx = CHAPTERS.findIndex((c) => c.id === chapterId) + 1;
    let nextChapter = null;
    if (nextIdx > 0 && nextIdx < CHAPTERS.length) {
      nextChapter = CHAPTERS[nextIdx];
      if (!sc.unlockedChapters.includes(nextChapter.id)) {
        sc.unlockedChapters.push(nextChapter.id);
      }
    }
    syncStoryChronicle(state, Schemas);
    return {
      ok: true,
      chapter: ch,
      rewards: ch.rewards,
      nextChapter,
      bonuses: getStoryChronicleBonuses(sc),
    };
  }

  function getBossDialogue(bossId) {
    return BOSS_DIALOGUES[bossId] || null;
  }

  function getStoryCompass(state, Schemas, WorldContinent) {
    const snap = getStoryProgressionSnapshot(state, Schemas);
    const ch = snap.currentChapter;
    const ns = snap.nextStep;
    const stage = ns.artifactId && WorldContinent && WorldContinent.STAGE_BY_ARTIFACT
      ? WorldContinent.STAGE_BY_ARTIFACT[ns.artifactId]
      : (ch.featuredArtifactId && WorldContinent && WorldContinent.STAGE_BY_ARTIFACT
        ? WorldContinent.STAGE_BY_ARTIFACT[ch.featuredArtifactId]
        : null);
    const region = stage && WorldContinent && WorldContinent.REGION_BY_ID
      ? WorldContinent.REGION_BY_ID[stage.regionId]
      : null;
    const bossDef = ch.featuredBossId && Schemas && Schemas.ENEMIES ? Schemas.ENEMIES[ch.featuredBossId] : null;
    return {
      chapterId: ch.id,
      chapterRoman: ch.roman,
      chapterTitle: ch.title,
      act: ch.act,
      kind: ns.kind,
      label: ns.label,
      artifactId: ns.artifactId || ch.featuredArtifactId || null,
      skitId: ns.skitId || null,
      regionName: region ? `${region.icon} ${region.name}` : "Fa'Diel Frontier",
      stageId: stage ? stage.id : null,
      featuredBossName: bossDef ? bossDef.name : null,
    };
  }

  function buildSagaRoadmapSvg(state, Schemas) {
    const snap = getStoryProgressionSnapshot(state, Schemas);
    const W = 640;
    const H = 122;
    const padX = 48;
    const stepX = (W - padX * 2) / (CHAPTERS.length - 1);
    const cy = 54;
    const lines = [];
    for (let i = 0; i < snap.chapters.length - 1; i++) {
      const a = snap.chapters[i];
      const b = snap.chapters[i + 1];
      const x1 = padX + i * stepX;
      const x2 = padX + (i + 1) * stepX;
      const active = a.claimed || b.unlocked;
      lines.push(`<line x1="${x1}" y1="${cy}" x2="${x2}" y2="${cy}" stroke="${active ? '#d9a441' : '#d8ccb2'}" stroke-width="${active ? 4 : 2.5}" stroke-dasharray="${active ? '' : '5,4'}" />`);
    }
    const nodes = snap.chapters.map((ch, i) => {
      const x = padX + i * stepX;
      const isCur = ch.id === snap.currentChapter.id;
      const fill = ch.claimed ? '#3a8f49' : ch.canClaim ? '#d97706' : ch.unlocked ? '#fff8df' : '#ece3ce';
      const stroke = ch.claimed ? '#235e2e' : isCur ? '#c97a16' : '#b7a47e';
      const textCol = ch.claimed || ch.canClaim ? '#ffffff' : '#3a2a16';
      const ring = isCur
        ? `<circle cx="${x}" cy="${cy}" r="24" fill="none" stroke="${ch.color}" stroke-width="2.5" stroke-dasharray="4,3" opacity="0.9" />`
        : '';
      return `${ring}<g data-roadmap-ch="${ch.id}" style="cursor:pointer;">
        <circle cx="${x}" cy="${cy}" r="19" fill="${fill}" stroke="${stroke}" stroke-width="2.5" />
        <text x="${x}" y="${cy + 5}" text-anchor="middle" font-size="14" fill="${textCol}">${ch.icon}</text>
        <text x="${x}" y="${cy + 35}" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#4a351e">Ch.${ch.roman}</text>
        <text x="${x}" y="${cy + 48}" text-anchor="middle" font-size="9" fill="#7a6242">${ch.claimed ? '★ Done' : ch.canClaim ? '✦ Claim' : ch.unlocked ? `${ch.pct}%` : '🔒'}</text>
      </g>`;
    }).join('');
    const actLabels = [
      { x: padX + stepX * 0.5, text: 'ACT I · DAWN' },
      { x: padX + stepX * 2.5, text: 'ACT II · TIDES & JUMI' },
      { x: padX + stepX * 4.5, text: 'ACT III · CONVERGENCE' },
      { x: padX + stepX * 6,   text: 'EPILOGUE' },
    ].map((a) => `<text x="${a.x}" y="18" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#7a5b2c" letter-spacing="0.6">${a.text}</text>`).join('');

    return `<svg class="saga-roadmap-svg" viewBox="0 0 ${W} ${H}" width="100%" style="max-height:126px;background:linear-gradient(180deg,#fffaf0,#f6ead0);border:1.5px solid #d5bd8a;border-radius:10px;display:block;">
      ${actLabels}
      ${lines.join('')}
      ${nodes}
    </svg>`;
  }

  function getStoryProgressionSnapshot(state, Schemas) {
    const sc = normalizeStoryChronicleState(state && state.storyChronicle);
    const unlockedSet = new Set(sc.unlockedChapters);
    const claimedSet = new Set(sc.claimedChapters);
    const watchedSet = new Set(sc.watchedCutscenes);
    const climaxSet = new Set(sc.watchedClimaxScenes);
    const watchedSkitSet = new Set(sc.watchedSkits);
    const metrics = _collectStateMetrics(state, Schemas);

    const chapters = CHAPTERS.map((ch, idx) => {
      const prevCh = idx > 0 ? CHAPTERS[idx - 1] : null;
      const prevReady = !prevCh || claimedSet.has(prevCh.id) || evaluateChapterRequirements(prevCh, state, Schemas).complete;
      const unlocked = unlockedSet.has(ch.id) || prevReady;
      const claimed = claimedSet.has(ch.id);
      const ev = evaluateChapterRequirements(ch, state, Schemas);
      const watched = watchedSet.has(ch.id);
      const climaxWatched = climaxSet.has(ch.id);
      const choice = sc.choices[ch.id] || null;
      const canClaim = unlocked && ev.complete && !claimed;
      const needsCutscene = unlocked && !watched;
      return {
        ...ch,
        unlocked,
        claimed,
        watched,
        climaxWatched,
        choice,
        complete: ev.complete,
        pct: claimed ? 100 : ev.pct,
        checklist: ev.items,
        canClaim,
        needsCutscene,
      };
    });

    const skits = CAMPFIRE_SKITS.map((sk) => {
      const unlocked = isSkitUnlocked(sk, state, Schemas);
      const watched = watchedSkitSet.has(sk.id);
      return {
        ...sk,
        unlocked,
        watched,
        isNew: unlocked && !watched,
        choice: sc.skitChoices[sk.id] || null,
      };
    });
    const newSkitsCount = skits.filter((s) => s.isNew).length;
    const watchedSkitsCount = skits.filter((s) => s.watched).length;

    const currentChapter = chapters.find((c) => c.unlocked && !c.claimed) || chapters[chapters.length - 1];
    const completedCount = chapters.filter((c) => c.claimed || c.complete).length;
    const claimedCount = chapters.filter((c) => c.claimed).length;
    const overallPct = Math.round(chapters.reduce((s, c) => s + c.pct, 0) / CHAPTERS.length);
    const pendingRewards = chapters.filter((c) => c.canClaim).length;
    const unwatchedScenes = chapters.filter((c) => c.needsCutscene).length;
    const bonuses = getStoryChronicleBonuses(sc);

    // Recommend the single clearest next step for seamless story momentum!
    let nextStep = { kind: 'explore', label: 'Explore Fa\'Diel & clear quests', artifactId: null, chapterId: currentChapter.id };
    if (currentChapter.needsCutscene) {
      nextStep = { kind: 'cutscene', label: `Watch Chapter ${currentChapter.roman} Story Cutscene`, chapterId: currentChapter.id };
    } else if (currentChapter.canClaim) {
      nextStep = { kind: 'claim', label: `Claim Chapter ${currentChapter.roman} Milestone Reward!`, chapterId: currentChapter.id };
    } else {
      const inv = (state && Array.isArray(state.inventoryArtifacts)) ? state.inventoryArtifacts : [];
      const placed = (state && state.placedArtifacts) || {};
      const featId = currentChapter.featuredArtifactId;
      if (featId && placed[featId]) {
        const landName = (Schemas && Schemas.ARTIFACTS && Schemas.ARTIFACTS[featId] && Schemas.ARTIFACTS[featId].landName) || featId;
        nextStep = { kind: 'enter_land', label: `Venture into ${landName}`, artifactId: featId, chapterId: currentChapter.id };
      } else if (inv.length > 0) {
        const artId = inv[0];
        const artName = (Schemas && Schemas.ARTIFACTS && Schemas.ARTIFACTS[artId] && Schemas.ARTIFACTS[artId].name) || artId;
        nextStep = { kind: 'place_artifact', label: `Place ${artName} on the World Parchment`, artifactId: artId, chapterId: currentChapter.id };
      } else {
        const activeQ = (state && Array.isArray(state.activeQuests) && state.activeQuests[0]) || null;
        const qDef = activeQ && Schemas && Array.isArray(Schemas.QUESTS) ? Schemas.QUESTS.find((q) => q.id === activeQ) : null;
        if (qDef && qDef.targetArtifactId && placed[qDef.targetArtifactId]) {
          nextStep = { kind: 'enter_land', label: `Continue Quest: ${qDef.title}`, artifactId: qDef.targetArtifactId, chapterId: currentChapter.id };
        }
      }
    }

    const bossLog = Object.entries(BOSS_DIALOGUES).map(([id, dlg]) => {
      const def = Schemas && Schemas.ENEMIES && Schemas.ENEMIES[id];
      return {
        id,
        name: (def && def.name) || id,
        portrait: (def && def.portrait) || null,
        element: (def && def.element) || 'light',
        defeated: metrics.defeatedBossSet.has(id),
        confronted: sc.confrontedBosses.includes(id) || metrics.defeatedBossSet.has(id),
        ...dlg,
      };
    });

    return {
      chapters,
      currentChapter,
      completedCount,
      claimedCount,
      totalChapters: CHAPTERS.length,
      overallPct,
      pendingRewards,
      unwatchedScenes,
      skits,
      newSkitsCount,
      watchedSkitsCount,
      totalSkits: CAMPFIRE_SKITS.length,
      badgeCount: pendingRewards + unwatchedScenes + newSkitsCount,
      fatePoints: sc.fatePoints,
      dominantFate: bonuses.dominantFate,
      rankInfo: bonuses.rankInfo,
      bonuses,
      activeTitle: sc.activeTitle,
      epilogueUnlocked: sc.epilogueUnlocked || claimedCount >= 6,
      endingWatched: Boolean(sc.endingWatched),
      choicesLedger: Object.entries(sc.choices).map(([chId, c]) => ({ chapterId: chId, ...c })),
      timeline: sc.chronicleTimeline.slice().reverse(),
      nextStep,
      bossLog,
      metrics,
    };
  }

  const api = {
    FATE_PATHS,
    FATE_IDS,
    CHRONICLE_RANKS,
    COMPANION_CAMEOS,
    CHAPTERS,
    CHAPTER_BY_ID,
    CAMPFIRE_SKITS,
    SKIT_BY_ID,
    BOSS_DIALOGUES,
    createInitialStoryChronicleState,
    normalizeStoryChronicleState,
    appendTimelineEntry,
    getDominantFatePath,
    getChronicleRank,
    getStoryChronicleBonuses,
    evaluateChapterRequirements,
    isSkitUnlocked,
    getCompanionCameo,
    syncStoryChronicle,
    recordBossConfrontation,
    recordCutsceneChoice,
    recordClimaxSceneWatched,
    recordEndingWatched,
    watchStorySkit,
    claimChapterMilestone,
    getBossDialogue,
    getStoryCompass,
    buildSagaRoadmapSvg,
    getStoryProgressionSnapshot,
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.LOM = root.LOM || {};
    root.LOM.StoryChronicle = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
