/**
 * Fairytale Chronicles Expansion — Complete 100% Narrative Coverage!
 *
 * Supplies:
 *   - 12 missing Dungeon/Boss Crossroads Events (so 35/35 playable Lands have bespoke 2-choice events)
 *   - 69 missing Lil' Sprout ("Li'l Cactus") 2-line Diary Poems (so 100/100 Quests earn a unique leaf!)
 *
 * Pure zero-build UMD/IIFE data module merged into Schemas at boot.
 */
(function (root) {
  'use strict';

  const CHRONICLE_STORYBOOK_EVENTS = {
    amber_egg: {
      npcName: 'Trent Elder', npcRole: 'Ancient Speaking Orchard Tree', npcIcon: '🌳',
      portrait: 'assets/characters/lil_sprout.jpg',
      prompt: '"Hmm-hmmm... The White Forest hides two paths beneath pale pines: gather warm amber sap, or wake the sleeping stag beetles for rare resin!"',
      choices: [
        {
          id: 'amber_sap', label: '🍯 Drink Golden Sap',
          sub: 'Heal +35% HP & Start with +30% ST',
          boon: { label: '🍯 Amber Sap (+30% ST)', healPct: 0.35, startSt: 30 },
          diary: 'Sipped warm amber sap with Trent Elder beneath White Forest pines.',
        },
        {
          id: 'stag_resin', label: '🦌 Harvest Stag Resin',
          sub: '+1 Moss Fiber & +25g (Foes +12% faster)',
          grant: { gold: 25, material: 'moss_fiber' },
          boon: { label: '🦌 Amber Rush (+22% Loot)', lootPct: 22, enemySpeedMult: 1.12 },
          diary: 'Gathered sparkling Stag Resin in White Forest while the beasts stirred.',
        },
      ],
    },
    emerald_bell: {
      npcName: 'Cartographer Miri', npcRole: 'Pond-Skimming Mapmaker', npcIcon: '🗺',
      portrait: 'assets/characters/npc_baron_ribbit.jpg',
      prompt: '"Listen! Beneath Lake Kilma\'s glassy ripples, emerald bells chime! Shall we harmonize for calm currents, or dive for sunken dew?"',
      choices: [
        {
          id: 'bell_harmony', label: '🔔 Echo the Silver Bell',
          sub: 'Heal +35% HP & Start with +35% ST',
          boon: { label: '🔔 Bell Harmony (+35% ST)', healPct: 0.35, startSt: 35 },
          diary: 'Rang Lake Kilma\'s emerald ripples until the whole cove hummed softly.',
        },
        {
          id: 'dive_dew', label: '💧 Dive for Lake Dew',
          sub: '+1 Moon Dew & +25g (Foes +12% faster)',
          grant: { gold: 25, material: 'moon_dew' },
          boon: { label: '💧 Deep Ripple (+25% Loot)', lootPct: 25, enemySpeedMult: 1.12 },
          diary: 'Dove into shimmering Lake Kilma for a bottle of rare Moon Dew!',
        },
      ],
    },
    ember_crown: {
      npcName: 'Dragonkeeper Sol', npcRole: 'Lantern-Wielding Wyrm Warden', npcIcon: '🔥',
      portrait: 'assets/characters/npc_peddler_pip.jpg',
      prompt: '"Gato Grottoes breathe warm magma tonight! Will you temper your nerve by the shrine brazier, or pry loose a glowing cinder?"',
      choices: [
        {
          id: 'brazier_vow', label: '🕯 Warm Hands at Brazier',
          sub: 'Heal +30% HP & +12% ATK Boon',
          boon: { label: '🕯 Shrine Flame (+12% ATK)', healPct: 0.30, atkBonusPct: 12 },
          diary: 'Warmed my blades beside Gato Grottoes\' singing shrine brazier.',
        },
        {
          id: 'pry_cinder', label: '🔥 Pry Loose Cinder Shard',
          sub: '+1 Cinder Shard & +30g (Foes +15% faster)',
          grant: { gold: 30, material: 'cinder_shard' },
          boon: { label: '🔥 Magma Dare (+28% Loot)', lootPct: 28, enemySpeedMult: 1.15 },
          diary: 'Snagged a sizzling Cinder Shard right out of Gato Grottoes!',
        },
      ],
    },
    ivory_feather: {
      npcName: 'Windrunner Lyra', npcRole: 'Sky-Arch Messenger', npcIcon: '🪽',
      portrait: 'assets/characters/npc_pippin_faerie.jpg',
      prompt: '"Mindas Ruins echo with old wind chimes! Ride a gentle updraft with me, or race the falling pillars for loose feathers?"',
      choices: [
        {
          id: 'updraft_ride', label: '🍃 Catch the Gentle Updraft',
          sub: 'Heal +30% HP & Start with +40% ST',
          boon: { label: '🍃 Sky Updraft (+40% ST)', healPct: 0.30, startSt: 40 },
          diary: 'Glided up Mindas Ruins on a warm sky-breeze with Windrunner Lyra.',
        },
        {
          id: 'pillar_race', label: '🪶 Chase Ivory Plumes',
          sub: '+35g & +25% Loot (Foes +14% faster)',
          grant: { gold: 35 },
          boon: { label: '🪶 Wind Sprint (+25% Loot)', lootPct: 25, enemySpeedMult: 1.14 },
          diary: 'Raced fluttering ivory plumes down Mindas Ruins\' sunlit colonnade!',
        },
      ],
    },
    gilded_compass: {
      npcName: 'First Mate Bones', npcRole: 'Polite Skeleton Buccaneer', npcIcon: '⚓',
      portrait: 'assets/characters/npc_first_mate_bones.jpg',
      prompt: '"Ahoy! Polpota Harbor smells of cinnamon salt-air! Share a quiet dockside chowder, or wager on the brass harbor bell?"',
      choices: [
        {
          id: 'harbor_chowder', label: '🍲 Share Harbor Chowder',
          sub: 'Heal +40% HP & Start with +25% ST',
          boon: { label: '🍲 Warm Chowder (+40% HP)', healPct: 0.40, startSt: 25 },
          diary: 'Split a steaming bowl of harbor chowder with First Mate Bones.',
        },
        {
          id: 'bell_wager', label: '🪙 Ring the Smuggler Bell',
          sub: '+45g Bounty (Foes +14% faster)',
          grant: { gold: 45 },
          boon: { label: '🪙 Corsair Haul (+25% Loot)', lootPct: 25, enemySpeedMult: 1.14 },
          diary: 'Rang Polpota Harbor\'s brass bell and startled every gull on the pier!',
        },
      ],
    },
    void_mirror: {
      npcName: "Elazul's Shadow", npcRole: 'Silent Mirror Duelist', npcIcon: '🪞',
      portrait: 'assets/characters/boss_jumi_knight.jpg',
      prompt: '"The Tower of Leires keeps reflections that outlive us. Will you steady your pulse before the glass, or shatter your own hesitation?"',
      choices: [
        {
          id: 'steady_pulse', label: '☾ Breathe Before the Glass',
          sub: 'Heal +35% HP & Start with +45% ST',
          boon: { label: '☾ Quiet Focus (+45% ST)', healPct: 0.35, startSt: 45 },
          diary: 'Faced my quiet reflection inside the Tower of Leires without blinking.',
        },
        {
          id: 'shatter_doubt', label: '💎 Claim Reflection Shard',
          sub: '+1 Star Quartz & +30g (Foes +16% faster)',
          grant: { gold: 30, material: 'star_quartz' },
          boon: { label: '💎 Mirror Edge (+30% Loot)', lootPct: 30, enemySpeedMult: 1.16 },
          diary: 'Caught a glittering Star Quartz from a cracked mirror in Leires!',
        },
      ],
    },
    sunken_astrolabe: {
      npcName: 'Captain Dune', npcRole: 'Clockwork Sandship Captain', npcIcon: '⏳',
      portrait: 'assets/characters/npc_captain_dune.jpg',
      prompt: '"Sunken Spire turns upside-down beneath the surf! Align the star-ring calmly, or pry a brass sea-gear from the keel?"',
      choices: [
        {
          id: 'align_ring', label: '✨ Align the Star-Ring',
          sub: 'Heal +35% HP & Start with +35% ST',
          boon: { label: '✨ Astral Tide (+35% ST)', healPct: 0.35, startSt: 35 },
          diary: 'Aligned the drowned astrolabe while luminescent fish swam past.',
        },
        {
          id: 'pry_gear', label: '⚙ Salvage Sunken Gear',
          sub: '+1 Clockwork Gear & +25g (Foes +13% faster)',
          grant: { gold: 25, material: 'clockwork_gear' },
          boon: { label: '⚙ Deep Salvage (+25% Loot)', lootPct: 25, enemySpeedMult: 1.13 },
          diary: 'Wrenched a barnacled brass gear free from the Sunken Spire!',
        },
      ],
    },
    clockwork_key: {
      npcName: 'Professor Cogsworth', npcRole: 'Whimsical Clockmaker', npcIcon: '🕰',
      portrait: 'assets/characters/npc_prof_cogsworth.jpg',
      prompt: '"Splendid timing! The Junkyard Automaton hums a waltz at 140 ticks! Oil the peaceful gears, or overwind the prize drum?"',
      choices: [
        {
          id: 'oil_gears', label: '🛢 Oil the Brass Springs',
          sub: 'Heal +30% HP & Start with +40% ST',
          boon: { label: '🛢 Smooth Chime (+40% ST)', healPct: 0.30, startSt: 40 },
          diary: 'Oiled a singing music-box inside the Junkyard Automaton.',
        },
        {
          id: 'overwind_drum', label: '⚙ Overwind Prize Drum',
          sub: '+1 Clockwork Gear & +35g (Foes +15% faster)',
          grant: { gold: 35, material: 'clockwork_gear' },
          boon: { label: '⚙ Overclock Loot (+28% Loot)', lootPct: 28, enemySpeedMult: 1.15 },
          diary: 'Overwound Professor Cogsworth\'s prize drum until sparks giggled!',
        },
      ],
    },
    cinder_tome: {
      npcName: 'Ash Scholar Orin', npcRole: 'Smudge-Nosed Archivist', npcIcon: '📖',
      portrait: 'assets/characters/npc_sister_prism.jpg',
      prompt: '"Sssh! These cinder-bound ledgers sneeze sparks when opened! Read a soothing margin note, or pocket a fiery bookmark?"',
      choices: [
        {
          id: 'margin_note', label: '📚 Read Calming Margin Note',
          sub: 'Heal +30% HP & +12% ATK Boon',
          boon: { label: '📚 Ash Wisdom (+12% ATK)', healPct: 0.30, atkBonusPct: 12 },
          diary: 'Learned a warm sword-rhyme tucked in the margin of the Cinder Tome.',
        },
        {
          id: 'fiery_bookmark', label: '🔥 Take Ember Bookmark',
          sub: '+1 Cinder Shard & +25g (Foes +14% faster)',
          grant: { gold: 25, material: 'cinder_shard' },
          boon: { label: '🔥 Library Spark (+24% Loot)', lootPct: 24, enemySpeedMult: 1.14 },
          diary: 'Borrowed a crackling bookmark while Orin chased dancing ash-moths!',
        },
      ],
    },
    lotus_prism: {
      npcName: 'Windrunner Lyra', npcRole: 'Sky-Arch Messenger', npcIcon: '🪷',
      portrait: 'assets/characters/npc_pippin_faerie.jpg',
      prompt: '"Norn Peaks are crisp as spun sugar today! Pause beside the blooming ice-lotus, or dash down the gale ridge for treasures?"',
      choices: [
        {
          id: 'lotus_breath', label: '🪷 Smell the Ice-Lotus',
          sub: 'Heal +40% HP & Start with +35% ST',
          boon: { label: '🪷 Peak Clarity (+35% ST)', healPct: 0.40, startSt: 35 },
          diary: 'Breathed sparkling snow-air beside a blooming lotus atop Norn Peaks.',
        },
        {
          id: 'gale_ridge', label: '🌬 Dash the Gale Ridge',
          sub: '+1 Moon Dew & +30g (Foes +14% faster)',
          grant: { gold: 30, material: 'moon_dew' },
          boon: { label: '🌬 Ridge Sprint (+26% Loot)', lootPct: 26, enemySpeedMult: 1.14 },
          diary: 'Skimmed the wind-carved ridge of Norn Peaks at dizzying speed!',
        },
      ],
    },
    jade_compass: {
      npcName: 'Dudbear Foreman', npcRole: 'Polka-Dot Tunnel Engineer', npcIcon: '💎',
      portrait: 'assets/characters/npc_baron_ribbit.jpg',
      prompt: '"Dubba-dub! Mekiv Deepway glows jade with singing crystals! Share a mushroom lunch, or tap the echoing crystal vein?"',
      choices: [
        {
          id: 'shroom_lunch', label: '🍄 Share Mushroom Lunch',
          sub: 'Heal +40% HP & +10% ATK Boon',
          boon: { label: '🍄 Dudbear Feast (+40% HP)', healPct: 0.40, atkBonusPct: 10 },
          diary: 'Dubba! Shared warm glowing mushrooms with the Dudbear Foreman.',
        },
        {
          id: 'tap_vein', label: '⛏ Tap Jade Crystal Vein',
          sub: '+1 Star Quartz & +30g (Foes +14% faster)',
          grant: { gold: 30, material: 'star_quartz' },
          boon: { label: '⛏ Crystal Strike (+26% Loot)', lootPct: 26, enemySpeedMult: 1.14 },
          diary: 'Tapped a resonant jade vein that hummed like a giant tuning fork!',
        },
      ],
    },
    phoenix_quill: {
      npcName: 'Dragonkeeper Sol', npcRole: 'Lantern-Wielding Wyrm Warden', npcIcon: '🦚',
      portrait: 'assets/characters/boss_aurelion.jpg',
      prompt: '"Gorgon Crater glows like sunset glass! Bask in the rising phoenix draft, or scoop a cooling scale from the rim?"',
      choices: [
        {
          id: 'phoenix_draft', label: '☀ Bask in Phoenix Draft',
          sub: 'Heal +35% HP & Start with +45% ST',
          boon: { label: '☀ Phoenix Grace (+45% ST)', healPct: 0.35, startSt: 45 },
          diary: 'Felt warm golden feathers drift past above Gorgon Crater.',
        },
        {
          id: 'scoop_scale', label: '🐉 Gather Crater Scale',
          sub: '+1 Dragon Scale & +35g (Foes +16% faster)',
          grant: { gold: 35, material: 'dragon_scale' },
          boon: { label: '🐉 Ember Ascent (+30% Loot)', lootPct: 30, enemySpeedMult: 1.16 },
          diary: 'Scooped a sun-warmed Dragon Scale off the rim of Gorgon Crater!',
        },
      ],
    },
  };

  const CHRONICLE_POEMS = {
    frozen_crown_encore: {
      title: 'Leaf: Lanterns on Fieg Peak',
      lines: 'Teapot hung bright lanterns in the swirling snowy breeze!\nHero thawed the chilly summit while the slimes began to sneeze!',
    },
    spire_of_leires_mirrors: {
      title: 'Leaf: Shattered Mirror Spire',
      lines: 'Seven mirrors showed our faces doing funny victory grins!\nHero dodged the shiny shadows till the glass rang out like wins!',
    },
    trial_of_eternal_citadel_i: {
      title: 'Leaf: Eight Spirits Marching',
      lines: 'Sister Prism hummed a chord for every spirit in the hall!\nHero danced with light and shadow—answered every gentle call!',
    },
    trial_of_eternal_citadel_ii: {
      title: 'Leaf: The Eternal Throne',
      lines: 'Cogsworth wound the golden dial and whispered "tick, hooray!"\nHero kept the Mana heartbeat steady all the way!',
    },
    return_to_whispering_glade: {
      title: 'Leaf: Woods Encore',
      lines: 'Back to mossy Whispering Woods with Kettleton in tow!\nSlimes remembered our big bonks and gave a polite bow!',
    },
    cinder_grand_auction: {
      title: 'Leaf: Pepper-Hot Auction',
      lines: 'Pip yelled "Going once, going twice!" with sparks upon his nose!\nHero won the grandest prize and didn\'t singe a toe!',
    },
    lumina_prism_vigil: {
      title: 'Leaf: Seven Prism Songs',
      lines: 'Stained glass twinkled pink and gold while Sister Prism sighed!\nHero lit all seven beams and rainbows filled the sky!',
    },
    duma_sands_mirage: {
      title: 'Leaf: Mirage Ahoy',
      lines: 'Captain Dune saw ships of sand and shouted "Grab the oar!"\nHero cleared the shimmering mist and found a golden shore!',
    },
    grimoire_of_leires: {
      title: 'Leaf: Sneezing Grimoire',
      lines: 'Ashy books went "achoo-poof!" and scattered warm confetti!\nHero tamed the flaming ink—now Orin\'s notes are steady!',
    },
    gale_sisters_of_norn: {
      title: 'Leaf: Breezy Sisters',
      lines: 'Lyra raced the icy peaks while whistling to the gale!\nHero soared past howling snow and never once grew pale!',
    },
    veins_of_mekiv_deepway: {
      title: 'Leaf: Dubba-Dub Gems',
      lines: 'Dudbears sang in chunky harmony deep underneath the stone!\nHero cracked the shiny vein and brought bright jade back home!',
    },
    heartroots_of_mana: {
      title: 'Leaf: Warm Heartroots',
      lines: 'Trent Elder stretched his sleepy roots and hummed a cradle tune!\nHero tucked the seeds beneath a gentle silver moon!',
    },
    echo_of_whispering_roots: {
      title: 'Leaf: Whispering Echoes',
      lines: 'Old roots told a bedtime joke that made the fern leaves shake!\nHero kept the forest bright for every sprout awake!',
    },
    echo_of_clockwork_foundry: {
      title: 'Leaf: Singing Pistons',
      lines: 'Cogsworth tapped a brass wrench twice and gears began to spin!\nHero kept the rhythm crisp and earned a shiny grin!',
    },
    echo_of_sunken_armada: {
      title: 'Leaf: Sunken Chorus',
      lines: 'Ghostly sails went billowing across the moonlit foam!\nHero guided Captain Dune and all his lanterns home!',
    },
    echo_of_frozen_hearth: {
      title: 'Leaf: Cocoa in Snow',
      lines: 'Pip sold mittens spiced with clove beside a frosty fire!\nHero danced away the chill—our spirits climbed up higher!',
    },
    trial_of_desert_mirror: {
      title: 'Leaf: Glass Dunes Trial',
      lines: 'Nomad Rael flipped gleaming sand and smiled beneath the sun!\nHero caught the mirror beam before the day was done!',
    },
    trial_of_prism_choir: {
      title: 'Leaf: Prism Choir',
      lines: 'Choirs of crystal sang so high my cactus spines went ping!\nHero held the final note and made the rafters ring!',
    },
    trial_of_volcanic_abbot: {
      title: 'Leaf: Abbot of Ash',
      lines: 'Orin turned a scorching page while embers hopped around!\nHero cooled the crater dust with one triumphant bound!',
    },
    trial_of_emerald_gales: {
      title: 'Leaf: Emerald Winds',
      lines: 'Green breezes tangled Lyra\'s cape and spun us twice about!\nHero rode the swirling air and laughed the tempest out!',
    },
    awakening_of_crystal_deep: {
      title: 'Leaf: Crystal Deep',
      lines: 'Dudbears cheered "dubba-hooray!" as caverns beamed with blue!\nHero woke the singing heart that sparkled pure and true!',
    },
    awakening_of_phoenix_sky: {
      title: 'Leaf: Phoenix Sky',
      lines: 'Sol tossed golden feathers up until the clouds turned red!\nHero soared beside the sun with wings of light outspread!',
    },
    awakening_of_midnight_eclipse: {
      title: 'Leaf: Midnight Eclipse',
      lines: 'Vael adjusted velvet lenses looking at the ring!\nHero split the velvet dark and made the starlight sing!',
    },
    symphony_of_thirty_six_lands: {
      title: 'Leaf: Thirty-Six Chords',
      lines: 'Thirty-six bright islands hummed a single warm refrain!\nHero played the whole wide map like music after rain!',
    },
    gc_artisan_1: {
      title: 'Leaf: First Smith\'s Anvil',
      lines: 'Brann struck sparks that smelled like pine and rang the morning air!\nHero held the glowing steel with steady heart and care!',
    },
    gc_artisan_2: {
      title: 'Leaf: Brass Echo Whistle',
      lines: 'Kettleton blew a cheerful note that echoed down the hall!\nHero tuned the pendulum and made the workshop call!',
    },
    gc_artisan_3: {
      title: 'Leaf: Prism Silk Loom',
      lines: 'Sister Prism wove a thread of sunset, dew, and lace!\nHero caught the gleaming spool with quiet, gentle grace!',
    },
    gc_artisan_4: {
      title: 'Leaf: Dudbear Chisel',
      lines: 'Dudbear Chief sang "chip-chip-dub!" and carved a smiling face!\nHero chipped the stubborn stone and won the carving race!',
    },
    gc_artisan_5: {
      title: 'Leaf: Golden Gear Foundry',
      lines: 'Foundry belts went clackety-clink beneath a gilded dome!\nHero aligned the master gear and marched the clockworks home!',
    },
    gc_artisan_6: {
      title: 'Leaf: Guild Masterwork',
      lines: 'Smith Brann wiped a proud soot smudge and raised a gleaming blade!\nHero sealed the artisan vow—the finest ever made!',
    },
    gc_spirit_1: {
      title: 'Leaf: Wisp Dawn Hymn',
      lines: 'Pippin fluttered in the sun and hummed a golden trill!\nHero chased the morning Wisp across the dewdrop hill!',
    },
    gc_spirit_2: {
      title: 'Leaf: Shade Nocturne',
      lines: 'Pip tiptoed past purple shades with whispered cinnamon rhymes!\nHero calmed the midnight hall before the midnight chimes!',
    },
    gc_spirit_3: {
      title: 'Leaf: Dryad Canopy Waltz',
      lines: 'Trent Elder swayed left and right while leafy petals fell!\nHero twirled beneath the boughs and danced the waltz so well!',
    },
    gc_spirit_4: {
      title: 'Leaf: Aura Silver Ballad',
      lines: 'Vael plucked silver starlight notes from way up in the blue!\nHero caught the shining coin and kept the melody true!',
    },
    gc_spirit_5: {
      title: 'Leaf: Salamando War Drum',
      lines: 'Sol beat drums of glowing coal—ba-dum went every spark!\nHero danced the fiery beat and lit the quiet dark!',
    },
    gc_spirit_6: {
      title: 'Leaf: Undine & Gnome Duet',
      lines: 'Water splashed while pebbles tapped a merry river song!\nHero bridged the muddy bank and cheered the spirits on!',
    },
    gc_dragon_1: {
      title: 'Leaf: Scales of Mekiv',
      lines: 'Prism light bounced off warm scales like jewels in a cave!\nHero hummed a calming chord—so gentle, bright, and brave!',
    },
    gc_dragon_2: {
      title: 'Leaf: Roar Above Gorgon',
      lines: 'Dragonkeeper Sol cheered loud as golden thunder broke!\nHero met the soaring wyrm and laughed right through the smoke!',
    },
    gc_dragon_3: {
      title: 'Leaf: Flight of Ivory Wings',
      lines: 'Ivory feathers brushed the wind while Lyra waved below!\nHero glided high and free where silver cloud-streams flow!',
    },
    gc_dragon_4: {
      title: 'Leaf: Glass Dune Wyrm',
      lines: 'Sand wyrm swam through golden glass and kicked a sunny wave!\nHero hopped across its back—so nimble and so brave!',
    },
    gc_dragon_5: {
      title: 'Leaf: Starlight Sovereign',
      lines: 'Elazul nodded silently beside a glowing core!\nHero shone with steadfast light and opened up the door!',
    },
    gc_dragon_6: {
      title: 'Leaf: Six Wyrms Crowned',
      lines: 'Six bright dragons bowed their crests and sang a rumbling hymn!\nHero kept the Mana Tree aglow from root to brim!',
    },
    gc_armada_1: {
      title: 'Leaf: Madora Surf Ghosts',
      lines: 'Captain Dune spotted misty waves that danced upon the bay!\nHero blew the coral flute and steered the fog away!',
    },
    gc_armada_2: {
      title: 'Leaf: Bells Under Kilma',
      lines: 'Miri leaned above the pond and heard a muffled chime!\nHero woke the sunken bells right on the stroke of time!',
    },
    gc_armada_3: {
      title: 'Leaf: Quarterdeck Mutiny',
      lines: 'First Mate Bones clacked both his knees and rallied all the crew!\nHero swept the buccaneers and kept the compass true!',
    },
    gc_armada_4: {
      title: 'Leaf: Astrolabe Trench',
      lines: 'Deep below where lanterns bloom, the brass star-anchor shone!\nHero raised the sunken chart and claimed it as our own!',
    },
    gc_armada_5: {
      title: 'Leaf: Empress Scyla\'s Toll',
      lines: 'Captain Dune paid out a song instead of heavy gold!\nHero calmed the rolling tide—a tale for sailors told!',
    },
    gc_armada_6: {
      title: 'Leaf: Dawn on Polpota',
      lines: 'Morning sun lit Polpota Pier with marmalade and cream!\nHero waved to Bones\'s ship drifting like a dream!',
    },
    gc_clock_1: {
      title: 'Leaf: Echoing Pendulum',
      lines: 'Back and forth the pendulum went humming "soft and slow"!\nHero caught the shiny tick before the chime could go!',
    },
    gc_clock_2: {
      title: 'Leaf: Gearstorm Foundry',
      lines: 'Tiny cogs rained down like peas while Cogsworth ducked his hat!\nHero swept the whirling storm and left the gears all flat!',
    },
    gc_clock_3: {
      title: 'Leaf: Sands vs. Clock',
      lines: 'Rael poured desert hourglass sand beside a racing chime!\nHero froze the tumbling grains and stayed ahead of time!',
    },
    gc_clock_4: {
      title: 'Leaf: Spire Chime',
      lines: 'Crystal bells shook emerald dust from ceilings tall and grand!\nHero struck the steady beat across the ringing land!',
    },
    gc_clock_5: {
      title: 'Leaf: Overclocked Aion',
      lines: 'Cogsworth yelled "Too fast! Too fast!" while springs hopped left and right!\nHero calmed the ticking heart and made the tempo bright!',
    },
    gc_clock_6: {
      title: 'Leaf: Golden Era Reset',
      lines: 'All the clocks struck twelve at once and chimed a brand new start!\nHero tucked a golden key safely in the heart!',
    },
    gc_tree_1: {
      title: 'Leaf: First Sprout Memory',
      lines: 'A tiny sprout waved two green leaves when Fa\'Diel first awoke!\nHero smiled and watered it—that\'s how the magic spoke!',
    },
    gc_tree_2: {
      title: 'Leaf: Snow on Ancient Boughs',
      lines: 'Pippin sprinkled cozy light on branches frosted white!\nHero kept the winter song glowing warm and bright!',
    },
    gc_tree_3: {
      title: 'Leaf: White Stag\'s Blessing',
      lines: 'Pale stag dipped its leafy crown beside the mossy brook!\nHero promised every friend a place inside this book!',
    },
    gc_tree_4: {
      title: 'Leaf: Norn Canopy Breeze',
      lines: 'Lyra spun through fluttering leaves high over mountain snow!\nHero caught the emerald breeze and watched the meadow glow!',
    },
    gc_tree_5: {
      title: 'Leaf: Infinite Spring Roots',
      lines: 'Mana Goddess laughed aloud as buds popped everywhere!\nHero kept the spring alive in fragrant golden air!',
    },
    gc_abyss_1: {
      title: 'Leaf: Crimson Chalice Seal',
      lines: 'Pip held up a ruby cup that glowed with ember sheen!\nHero broke the heavy seal and kept the tavern clean!',
    },
    gc_abyss_2: {
      title: 'Leaf: Shadow Over Lumina',
      lines: 'Darkness crept across the glass where joyful colors played!\nHero shone a crystal beam until the shadows stayed!',
    },
    gc_abyss_3: {
      title: 'Leaf: Observatory Midnight',
      lines: 'Vael watched comets tumble low across the midnight sea!\nHero turned the mirror bright and set the starlight free!',
    },
    gc_abyss_4: {
      title: 'Leaf: Fang of Fenrir',
      lines: 'Sol warned of a giant wolf whose howl shook every hill!\nHero stood without a flinch until the storm grew still!',
    },
    gc_abyss_5: {
      title: 'Leaf: Eclipse Broken',
      lines: 'When the velvet shadow split, a hundred lanterns shone!\nHero raised the dawn again across the starlit throne!',
    },
    gc_hundred_1: {
      title: 'Leaf: Twelve Arc Banner',
      lines: 'Twelve bright ribbons fluttered high above our cozy tree!\nHero stitched them side by side for all the realm to see!',
    },
    gc_hundred_2: {
      title: 'Leaf: Nine Realm Choir',
      lines: 'Seraphina led a song that spanned from hill to foam!\nHero hummed the gentle bass and welcomed everyone home!',
    },
    gc_hundred_3: {
      title: 'Leaf: Sea Kings\' Tribute',
      lines: 'Captain Dune hauled sparkling pearls upon a sunny quay!\nHero shared them with the gulls and cheered the open sea!',
    },
    gc_hundred_4: {
      title: 'Leaf: Final Horizon Vow',
      lines: 'Seraphina traced a line where sky and ocean meet!\nHero stepped into the light with brave and tireless feet!',
    },
    gc_hundred_5: {
      title: 'Leaf C: One Hundred Tales',
      lines: 'One hundred leaves are scribbled full—my spines are bursting proud!\nHero wove a fairytale that sang out clear and loud!',
    },
  };

  const api = {
    CHRONICLE_STORYBOOK_EVENTS,
    CHRONICLE_POEMS,
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.LOM = root.LOM || {};
    root.LOM.FairytaleChronicles = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
