/**
 * Fa'Diel Chronicles — 7-Chapter Main Storyline, Interactive Cutscenes,
 * 4 Branching Fate Paths, 20/20 Boss Confrontations & Guided Story Progression (LOM.StoryChronicle).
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
      bonuses: { hpPct: 10, healMult: 1.12, atkPct: 0, defPct: 0, critPct: 0, goldMult: 1.0, xpMult: 1.0 },
      epilogueTitle: 'Ending I · The Lantern of Unbroken Dawn',
      epilogueBody:
        "Because you answered sorrow with mercy across every torn page of Fa'Diel, the reborn Mana Tree blooms in warm morning gold. Former foes lay down their cursed blades beneath its boughs, and Sir Kettleton brews endless tea for a world that remembers how to forgive.",
    },
    wildheart: {
      id: 'wildheart',
      name: 'Wildheart of Dryad',
      shortName: 'Wildheart',
      icon: '🌿',
      color: '#69db7c',
      virtue: 'Courage & Untamed Freedom',
      perkLabel: '+8% ATK & +5% Crit Chance',
      bonuses: { hpPct: 0, healMult: 1.0, atkPct: 8, defPct: 0, critPct: 5, goldMult: 1.0, xpMult: 1.0 },
      epilogueTitle: 'Ending II · Song of the Unbound Frontier',
      epilogueBody:
        "Because you chose daring freedom over gilded cages, Fa'Diel's sixteen regions burst with untamed blossoms and fearless voyagers. Captain Dune's desert banners and the S.S. Buccaneer race across open horizons where no tyrant or frozen prophecy will ever bind mortal dreams again.",
    },
    starweaver: {
      id: 'starweaver',
      name: 'Starweaver of the Jumi',
      shortName: 'Starweaver',
      icon: '💎',
      color: '#72efdd',
      virtue: 'Wisdom & Prismatic Memory',
      perkLabel: '+8% Crit & +15% XP Yield',
      bonuses: { hpPct: 0, healMult: 1.0, atkPct: 0, defPct: 0, critPct: 8, goldMult: 1.0, xpMult: 1.15 },
      epilogueTitle: 'Ending III · The Cathedral of Living Stars',
      epilogueBody:
        "Because you sought truth beneath every illusion and mended every weeping Jumi tear, the Starlight Core sings in harmony with Geo's ancient academy. Sister Prism and Prof. Cogsworth chart constellations that were lost for nine centuries, illuminating a golden age of wonder.",
    },
    sovereign: {
      id: 'sovereign',
      name: 'Chronicle Sovereign',
      shortName: 'Sovereign',
      icon: '⚖',
      color: '#c77dff',
      virtue: 'Resolve & World Balance',
      perkLabel: '+5% ATK, +5% DEF & +12% Gold/XP',
      bonuses: { hpPct: 0, healMult: 1.0, atkPct: 5, defPct: 5, critPct: 2, goldMult: 1.12, xpMult: 1.12 },
      epilogueTitle: 'Ending IV · The Crown of Harmonious Seasons',
      epilogueBody:
        "Because you balanced compassion with steel and wonder with resolve, all Eight Mana Spirits bow in equal chorus around your Home Treehouse. Your name is inked into the World Parchment not as a conqueror, but as the keeper who held Fa'Diel's dream together.",
    },
  };

  const FATE_IDS = Object.keys(FATE_PATHS);

  const CHAPTERS = [
    {
      id: 'ch1_first_dawn',
      num: 1,
      roman: 'I',
      act: 'Act I · Whispering Dawn',
      title: 'The Empty Parchment & The First Dawn',
      subtitle: 'Awaken sleeping Artifacts and kindle the first spark of Fa\'Diel',
      icon: '📜',
      color: '#8ce99a',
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
    },
    {
      id: 'ch2_rose_anvil',
      num: 2,
      roman: 'II',
      act: 'Act I · Whispering Dawn',
      title: 'Rose Thorns & The Smoldering Anvil',
      subtitle: 'Topple Thornspire Keep and calm the volcanic fury of the Grottoes',
      icon: '🌹',
      color: '#ff6b8b',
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
    },
    {
      id: 'ch3_tides_clockwork',
      num: 3,
      roman: 'III',
      act: 'Act II · Tides & Pendulums',
      title: 'Tides of the Buccaneer & The Clockwork Choir',
      subtitle: 'Sail ghost-lit harbors and restart the stalled pendulums of time',
      icon: '⚓',
      color: '#4cc9f0',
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
    },
    {
      id: 'ch4_jumi_tears',
      num: 4,
      roman: 'IV',
      act: 'Act II · Tides & Pendulums',
      title: 'Tears of the Jumi & The Frozen Crown',
      subtitle: 'Unveil the sorrow of the Jumi Knights and shatter the Eclipse seal',
      icon: '💎',
      color: '#a5f3fc',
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
    },
    {
      id: 'ch5_six_wardens',
      num: 5,
      roman: 'V',
      act: 'Act III · The Grand Convergence',
      title: 'Dragons of the Firmament & The Six Wardens',
      subtitle: 'Overcome the Six Regional Semi-Final Guardians guarding the Apex Road',
      icon: '🐉',
      color: '#ff922b',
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
    },
    {
      id: 'ch6_eternity_apex',
      num: 6,
      roman: 'VI',
      act: 'Act III · The Grand Convergence',
      title: 'The Citadel of Eternity & The Infinite Sovereign',
      subtitle: 'Ascend the Mana Sanctuary Apex and confront the Sovereign of Frozen Amber',
      icon: '👑',
      color: '#c77dff',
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
    },
    {
      id: 'ch7_true_epilogue',
      num: 7,
      roman: 'VII',
      act: 'True Epilogue · The Ever-Blooming Tree',
      title: 'The Ever-Blooming Tree & Your Living Legend',
      subtitle: 'Unite the 100 Tales, 20 Bosses & 8 Spirits to ink your True Ending',
      icon: '🌳',
      color: '#ffe066',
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
    },
  ];

  const CHAPTER_BY_ID = Object.fromEntries(CHAPTERS.map((c) => [c.id, c]));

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
      choices: {}, // chapterId -> { choiceId, fate, note, chosenAt }
      fatePoints: { dawnkeeper: 0, wildheart: 0, starweaver: 0, sovereign: 0 },
      confrontedBosses: [],
      activeTitle: 'Wandering Parchment-Bearer',
      epilogueUnlocked: false,
    };
  }

  function normalizeStoryChronicleState(raw) {
    const def = createInitialStoryChronicleState();
    if (!raw || typeof raw !== 'object') return def;
    const out = {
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
      choices: (raw.choices && typeof raw.choices === 'object') ? { ...raw.choices } : {},
      fatePoints: {
        dawnkeeper: Number(raw.fatePoints && raw.fatePoints.dawnkeeper) || 0,
        wildheart: Number(raw.fatePoints && raw.fatePoints.wildheart) || 0,
        starweaver: Number(raw.fatePoints && raw.fatePoints.starweaver) || 0,
        sovereign: Number(raw.fatePoints && raw.fatePoints.sovereign) || 0,
      },
      confrontedBosses: Array.isArray(raw.confrontedBosses) ? Array.from(new Set(raw.confrontedBosses)) : [],
      activeTitle: typeof raw.activeTitle === 'string' && raw.activeTitle ? raw.activeTitle : def.activeTitle,
      epilogueUnlocked: Boolean(raw.epilogueUnlocked),
    };
    return out;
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
    const dom = getDominantFatePath(norm);
    const activeFateBonus = dom.totalPoints >= 2 ? dom.bonuses : { hpPct: 0, healMult: 1, atkPct: 0, defPct: 0, critPct: 0, goldMult: 1, xpMult: 1 };
    return {
      bonusMaxHp,
      bonusAtk,
      bonusDef,
      bonusCritPct: bonusCritPct + (activeFateBonus.critPct || 0),
      hpPct: activeFateBonus.hpPct || 0,
      atkPct: activeFateBonus.atkPct || 0,
      defPct: activeFateBonus.defPct || 0,
      healMult: activeFateBonus.healMult || 1.0,
      goldMult: activeFateBonus.goldMult || 1.0,
      xpMult: activeFateBonus.xpMult || 1.0,
      dominantFate: dom,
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

  function syncStoryChronicle(state, Schemas) {
    if (!state) return { newlyUnlockedChapters: [], newlyReadyChapters: [] };
    state.storyChronicle = normalizeStoryChronicleState(state.storyChronicle);
    const sc = state.storyChronicle;
    const unlockedSet = new Set(sc.unlockedChapters);
    const claimedSet = new Set(sc.claimedChapters);
    const newlyUnlockedChapters = [];
    const newlyReadyChapters = [];

    for (let i = 0; i < CHAPTERS.length; i++) {
      const ch = CHAPTERS[i];
      const prevCh = i > 0 ? CHAPTERS[i - 1] : null;
      const prevDone = !prevCh || claimedSet.has(prevCh.id) || evaluateChapterRequirements(prevCh, state, Schemas).complete;
      if (prevDone && !unlockedSet.has(ch.id)) {
        unlockedSet.add(ch.id);
        sc.unlockedChapters.push(ch.id);
        newlyUnlockedChapters.push(ch);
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
    return { newlyUnlockedChapters, newlyReadyChapters };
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
    }
    return {
      ok: true,
      alreadyChosen,
      choice,
      dominantFate: getDominantFatePath(sc),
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

  function getStoryProgressionSnapshot(state, Schemas) {
    const sc = normalizeStoryChronicleState(state && state.storyChronicle);
    const unlockedSet = new Set(sc.unlockedChapters);
    const claimedSet = new Set(sc.claimedChapters);
    const watchedSet = new Set(sc.watchedCutscenes);
    const metrics = _collectStateMetrics(state, Schemas);

    const chapters = CHAPTERS.map((ch, idx) => {
      const prevCh = idx > 0 ? CHAPTERS[idx - 1] : null;
      const prevReady = !prevCh || claimedSet.has(prevCh.id) || evaluateChapterRequirements(prevCh, state, Schemas).complete;
      const unlocked = unlockedSet.has(ch.id) || prevReady;
      const claimed = claimedSet.has(ch.id);
      const ev = evaluateChapterRequirements(ch, state, Schemas);
      const watched = watchedSet.has(ch.id);
      const choice = sc.choices[ch.id] || null;
      const canClaim = unlocked && ev.complete && !claimed;
      const needsCutscene = unlocked && !watched;
      return {
        ...ch,
        unlocked,
        claimed,
        watched,
        choice,
        complete: ev.complete,
        pct: claimed ? 100 : ev.pct,
        checklist: ev.items,
        canClaim,
        needsCutscene,
      };
    });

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
      badgeCount: pendingRewards + unwatchedScenes,
      fatePoints: sc.fatePoints,
      dominantFate: bonuses.dominantFate,
      bonuses,
      activeTitle: sc.activeTitle,
      epilogueUnlocked: sc.epilogueUnlocked || claimedCount >= 6,
      choicesLedger: Object.entries(sc.choices).map(([chId, c]) => ({ chapterId: chId, ...c })),
      nextStep,
      bossLog,
      metrics,
    };
  }

  const api = {
    FATE_PATHS,
    FATE_IDS,
    CHAPTERS,
    CHAPTER_BY_ID,
    BOSS_DIALOGUES,
    createInitialStoryChronicleState,
    normalizeStoryChronicleState,
    getDominantFatePath,
    getStoryChronicleBonuses,
    evaluateChapterRequirements,
    syncStoryChronicle,
    recordCutsceneChoice,
    claimChapterMilestone,
    getBossDialogue,
    getStoryProgressionSnapshot,
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.LOM = root.LOM || {};
    root.LOM.StoryChronicle = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
