/**
 * Fa'Diel Chronicles — Biome-Specific Audio Themes, Ambient Soundscapes & Atmosphere Profiles.
 *
 * Pure zero-build UMD/IIFE module shared by audio.js, renderer.js, main.js, and verify_fadiel.mjs.
 * Maps all 36 Artifacts (35 playable Lands + Home Hub) plus special arenas to bespoke
 * chamber-folk compositions (with automatic Rearranged / Original mode support),
 * procedural ambient SFX beds, and layered watercolor atmosphere particles.
 */
(function (root) {
  'use strict';

  /**
   * 8 Bespoke Chamber-Folk Biome Compositions.
   * All frequencies are in Hz; played via StorybookAudio's mode-aware orchestral voices
   * so toggling Rearranged <-> Original preserves the exact measure seamlessly.
   */
  const BIOME_TRACKS = {
    biome_desert: {
      id: 'biome_desert',
      biome: 'desert',
      label: '🏜 Desert Mirage (Oud, Flute & Frame Drum)',
      stepMs: 255, // ~118 BPM eighth-note groove (D Phrygian Dominant / Hijaz)
      totalSteps: 32,
      stringChords: [
        [146.83, 185.0, 220.0, 293.66], // Dmaj (Hijaz)
        [155.56, 196.0, 233.08, 311.13], // Eb
        [146.83, 185.0, 220.0, 293.66], // D
        [130.81, 164.81, 196.0, 261.63], // C
        [155.56, 196.0, 233.08, 311.13], // Eb
        [146.83, 185.0, 220.0, 293.66], // D
        [130.81, 155.56, 196.0, 261.63], // Cm
        [146.83, 185.0, 220.0, 293.66], // D
      ],
      guitarArps: [
        [293.66, 369.99, 440.0],
        [311.13, 392.0, 466.16],
        [293.66, 369.99, 440.0],
        [261.63, 329.63, 392.0],
        [311.13, 392.0, 466.16],
        [293.66, 369.99, 440.0],
        [261.63, 311.13, 392.0],
        [293.66, 369.99, 440.0],
      ],
      melody: [
        [0, 587.33, 2], [2, 622.25, 1], [3, 587.33, 1],
        [4, 466.16, 2], [6, 440.0, 2],
        [8, 587.33, 1], [9, 622.25, 1], [10, 739.99, 2], [12, 622.25, 2], [14, 587.33, 2],
        [16, 622.25, 2], [18, 739.99, 2], [20, 783.99, 2], [22, 739.99, 2],
        [24, 622.25, 2], [26, 587.33, 1], [27, 466.16, 1], [28, 440.0, 4],
      ],
      bass: [
        [0, 73.42], [4, 77.78], [8, 73.42], [12, 65.41],
        [16, 77.78], [20, 73.42], [24, 65.41], [28, 73.42],
      ],
      sparkles: [[2, 1174.66], [10, 1479.98], [18, 1244.51], [26, 1174.66]],
      perc: true,
    },

    biome_snow: {
      id: 'biome_snow',
      biome: 'snow',
      label: '❄ Fieg Snowfields (Celesta, Flute & Harp)',
      stepMs: 325, // ~92 BPM serene snowfall (A Minor / Dorian)
      totalSteps: 32,
      stringChords: [
        [220.0, 261.63, 329.63, 392.0], // Am7
        [196.0, 246.94, 293.66, 392.0], // G
        [174.61, 220.0, 261.63, 329.63], // Fmaj7
        [164.81, 196.0, 246.94, 329.63], // Em7
        [146.83, 220.0, 261.63, 349.23], // Dm7
        [174.61, 220.0, 261.63, 329.63], // Fmaj7
        [196.0, 246.94, 293.66, 369.99], // Gmaj7
        [220.0, 261.63, 329.63, 440.0], // Am
      ],
      harpArps: [
        [440.0, 523.25, 659.25, 783.99],
        [392.0, 493.88, 587.33, 783.99],
        [349.23, 440.0, 523.25, 659.25],
        [329.63, 392.0, 493.88, 659.25],
        [293.66, 440.0, 523.25, 698.46],
        [349.23, 440.0, 523.25, 659.25],
        [392.0, 493.88, 587.33, 739.99],
        [440.0, 523.25, 659.25, 880.0],
      ],
      melody: [
        [0, 659.25, 3], [3, 783.99, 1], [4, 739.99, 2], [6, 587.33, 2],
        [8, 659.25, 3], [11, 523.25, 1], [12, 493.88, 4],
        [16, 587.33, 2], [18, 659.25, 2], [20, 783.99, 2], [22, 659.25, 2],
        [24, 587.33, 2], [26, 493.88, 2], [28, 440.0, 4],
      ],
      sparkles: [
        [0, 1760.0], [2, 1318.51], [6, 1567.98], [8, 1396.91],
        [14, 1318.51], [16, 1760.0], [20, 1567.98], [24, 1479.98], [28, 1760.0],
      ],
      musicBox: [0, 8, 16, 24],
    },

    biome_beach: {
      id: 'biome_beach',
      biome: 'beach',
      label: '🐚 Madora Beach (Guitar, Marimba & Tide Flute)',
      stepMs: 272, // ~110 BPM sunlit breeze (F Lydian)
      totalSteps: 32,
      stringChords: [
        [174.61, 220.0, 261.63, 329.63], // Fmaj7
        [196.0, 246.94, 293.66, 392.0], // G
        [164.81, 220.0, 261.63, 329.63], // Em/Am sheen
        [146.83, 220.0, 261.63, 349.23], // Dm7
        [174.61, 220.0, 246.94, 329.63], // F Lydian (#4!)
        [196.0, 246.94, 293.66, 392.0], // G
        [220.0, 261.63, 329.63, 392.0], // Am7
        [196.0, 246.94, 293.66, 349.23], // G7
      ],
      guitarArps: [
        [349.23, 440.0, 523.25],
        [392.0, 493.88, 587.33],
        [329.63, 392.0, 493.88],
        [293.66, 349.23, 440.0],
        [349.23, 440.0, 493.88],
        [392.0, 493.88, 587.33],
        [329.63, 440.0, 523.25],
        [349.23, 392.0, 493.88],
      ],
      marimba: [
        [0, 349.23], [2, 523.25], [3, 493.88], [4, 392.0], [6, 587.33],
        [8, 329.63], [10, 493.88], [12, 293.66], [14, 440.0],
        [16, 349.23], [18, 493.88], [20, 392.0], [22, 587.33],
        [24, 440.0], [26, 523.25], [28, 392.0], [30, 493.88],
      ],
      melody: [
        [0, 698.46, 2], [2, 783.99, 1], [3, 880.0, 1],
        [4, 987.77, 2], [6, 783.99, 2],
        [8, 659.25, 2], [10, 783.99, 2], [12, 698.46, 4],
        [16, 698.46, 1], [17, 783.99, 1], [18, 987.77, 2],
        [20, 1046.5, 2], [22, 987.77, 2],
        [24, 880.0, 2], [26, 783.99, 2], [28, 698.46, 4],
      ],
      sparkles: [[4, 1567.98], [12, 1396.91], [20, 1975.53], [28, 1396.91]],
      bass: [
        [0, 87.31], [4, 98.0], [8, 82.41], [12, 73.42],
        [16, 87.31], [20, 98.0], [24, 110.0], [28, 98.0],
      ],
    },

    biome_mines: {
      id: 'biome_mines',
      biome: 'mines',
      label: '💎 Crystal Mines (Marimba, Clarinet & Bassoon)',
      stepMs: 294, // ~102 BPM echoing cavern (E Minor)
      totalSteps: 32,
      stringChords: [
        [164.81, 196.0, 246.94, 329.63], // Em
        [130.81, 164.81, 196.0, 261.63], // C
        [146.83, 185.0, 220.0, 293.66], // D
        [123.47, 185.0, 246.94, 293.66], // Bm
        [164.81, 196.0, 246.94, 329.63], // Em
        [174.61, 220.0, 261.63, 329.63], // Fmaj7 sheen
        [146.83, 185.0, 220.0, 293.66], // D
        [164.81, 196.0, 246.94, 329.63], // Em
      ],
      marimba: [
        [0, 329.63], [1, 392.0], [2, 493.88], [4, 261.63], [5, 329.63], [6, 392.0],
        [8, 293.66], [9, 369.99], [10, 440.0], [12, 246.94], [14, 369.99],
        [16, 329.63], [17, 493.88], [18, 659.25], [20, 349.23], [22, 440.0],
        [24, 293.66], [26, 440.0], [28, 329.63], [30, 493.88],
      ],
      clarinet: [
        [0, 659.25, 2], [2, 587.33, 1], [3, 493.88, 1], [4, 523.25, 3], [7, 493.88, 1],
        [8, 587.33, 2], [10, 493.88, 2], [12, 440.0, 4],
        [16, 659.25, 2], [18, 783.99, 2], [20, 698.46, 2], [22, 659.25, 2],
        [24, 587.33, 2], [26, 493.88, 2], [28, 493.88, 4],
      ],
      bassoon: [
        [0, 164.81, 2], [4, 130.81, 2], [8, 146.83, 2], [12, 123.47, 2],
        [16, 164.81, 2], [20, 174.61, 2], [24, 146.83, 2], [28, 164.81, 2],
      ],
      sparkles: [[2, 1318.51], [6, 1567.98], [14, 1479.98], [18, 1975.53], [26, 1318.51]],
      perc: true,
    },

    biome_observatory: {
      id: 'biome_observatory',
      biome: 'observatory',
      label: '🌙 Starlight Observatory (Choir, Violin & Music Box)',
      stepMs: 340, // ~88 BPM celestial awe (C# Minor)
      totalSteps: 32,
      choirChords: [
        [138.59, 164.81, 207.65, 277.18], // C#m
        [110.0, 138.59, 164.81, 220.0],   // A
        [123.47, 155.56, 185.0, 246.94],  // B
        [103.83, 123.47, 155.56, 207.65], // G#m
        [138.59, 164.81, 207.65, 277.18], // C#m
        [185.0, 220.0, 277.18, 329.63],   // F#m7
        [110.0, 138.59, 164.81, 207.65],  // Amaj7
        [123.47, 155.56, 185.0, 246.94],  // B
      ],
      harpArps: [
        [277.18, 329.63, 415.3, 554.37],
        [220.0, 277.18, 329.63, 440.0],
        [246.94, 311.13, 369.99, 493.88],
        [207.65, 246.94, 311.13, 415.3],
        [277.18, 329.63, 415.3, 554.37],
        [369.99, 440.0, 554.37, 659.25],
        [220.0, 277.18, 329.63, 415.3],
        [246.94, 311.13, 369.99, 493.88],
      ],
      violin: [
        [0, 554.37, 3], [3, 659.25, 1], [4, 554.37, 2], [6, 440.0, 2],
        [8, 493.88, 3], [11, 554.37, 1], [12, 415.3, 4],
        [16, 659.25, 2], [18, 739.99, 2], [20, 830.61, 2], [22, 659.25, 2],
        [24, 554.37, 2], [26, 493.88, 2], [28, 415.3, 4],
      ],
      sparkles: [
        [0, 1661.22], [4, 1318.51], [8, 1479.98], [12, 1244.51],
        [16, 1661.22], [20, 1975.53], [24, 1318.51], [28, 1661.22],
      ],
      musicBox: [0, 4, 8, 16, 20, 24],
    },

    biome_forest: {
      id: 'biome_forest',
      biome: 'forest',
      label: '🌿 Whispering Forest (Harp, Flute & Clarinet Pastoral)',
      stepMs: 285, // ~105 BPM dappled woodland pastoral (G Major / Lydian)
      totalSteps: 32,
      stringChords: [
        [196.0, 246.94, 293.66, 369.99], // Gmaj7
        [164.81, 196.0, 246.94, 293.66], // Em7
        [130.81, 164.81, 196.0, 246.94], // Cmaj7
        [146.83, 185.0, 220.0, 293.66],  // D
        [196.0, 246.94, 293.66, 369.99], // Gmaj7
        [123.47, 185.0, 220.0, 293.66],  // Bm7
        [130.81, 164.81, 196.0, 246.94], // Cmaj7
        [146.83, 185.0, 220.0, 261.63],  // D7
      ],
      harpArps: [
        [392.0, 493.88, 587.33, 739.99],
        [329.63, 392.0, 493.88, 587.33],
        [261.63, 329.63, 392.0, 493.88],
        [293.66, 369.99, 440.0, 587.33],
        [392.0, 493.88, 587.33, 739.99],
        [246.94, 369.99, 440.0, 587.33],
        [261.63, 329.63, 392.0, 493.88],
        [293.66, 369.99, 440.0, 523.25],
      ],
      melody: [
        [0, 783.99, 2], [2, 739.99, 1], [3, 659.25, 1], [4, 587.33, 2], [6, 659.25, 2],
        [8, 783.99, 2], [10, 880.0, 2], [12, 739.99, 4],
        [16, 783.99, 2], [18, 987.77, 2], [20, 880.0, 2], [22, 739.99, 2],
        [24, 659.25, 2], [26, 587.33, 2], [28, 587.33, 4],
      ],
      clarinet: [
        [4, 493.88, 2], [6, 523.25, 2], [12, 440.0, 2], [14, 493.88, 2],
        [20, 587.33, 2], [22, 493.88, 2], [28, 440.0, 2], [30, 392.0, 2],
      ],
      bass: [
        [0, 98.0], [4, 82.41], [8, 65.41], [12, 73.42],
        [16, 98.0], [20, 123.47], [24, 65.41], [28, 73.42],
      ],
      sparkles: [[2, 1567.98], [10, 1479.98], [18, 1975.53], [26, 1567.98]],
    },

    biome_underworld: {
      id: 'biome_underworld',
      biome: 'underworld',
      label: '🕯 Underworld & Crater (Choir, Violin & Bassoon)',
      stepMs: 265, // ~113 BPM gothic twilight drive (D Harmonic Minor)
      totalSteps: 32,
      choirChords: [
        [146.83, 174.61, 220.0, 293.66], // Dm
        [116.54, 146.83, 174.61, 233.08], // Bb
        [130.81, 164.81, 196.0, 261.63], // C
        [110.0, 138.59, 164.81, 220.0],  // A7 (harmonic minor!)
        [146.83, 174.61, 220.0, 293.66], // Dm
        [196.0, 233.08, 293.66, 349.23], // Gm7
        [116.54, 146.83, 174.61, 220.0], // Bbmaj7
        [110.0, 138.59, 164.81, 220.0],  // A7
      ],
      violin: [
        [0, 587.33, 2], [2, 659.25, 1], [3, 698.46, 1], [4, 659.25, 2], [6, 587.33, 2],
        [8, 523.25, 2], [10, 587.33, 2], [12, 554.37, 4],
        [16, 698.46, 2], [18, 783.99, 2], [20, 880.0, 2], [22, 698.46, 2],
        [24, 659.25, 2], [26, 587.33, 1], [27, 554.37, 1], [28, 440.0, 4],
      ],
      bassoon: [
        [0, 146.83, 2], [2, 174.61, 2], [4, 116.54, 2], [6, 146.83, 2],
        [8, 130.81, 2], [10, 164.81, 2], [12, 110.0, 4],
        [16, 146.83, 2], [18, 174.61, 2], [20, 196.0, 2], [22, 174.61, 2],
        [24, 116.54, 2], [26, 146.83, 2], [28, 110.0, 4],
      ],
      bass: [
        [0, 73.42], [4, 58.27], [8, 65.41], [12, 55.0],
        [16, 73.42], [20, 98.0], [24, 58.27], [28, 55.0],
      ],
      sparkles: [[0, 1174.66], [8, 1046.5], [16, 1396.91], [24, 1108.73]],
      musicBox: [0, 12, 16, 28],
      perc: true,
    },

    biome_clockwork: {
      id: 'biome_clockwork',
      biome: 'clockwork',
      label: '⚙ Clockwork Junkyard (Marimba, Pizzicato & Music Box)',
      stepMs: 258, // ~116 BPM whimsical tick-tock chamber groove (C Mixolydian)
      totalSteps: 32,
      stringChords: [
        [130.81, 164.81, 196.0, 261.63], // C
        [116.54, 146.83, 174.61, 233.08], // Bb
        [174.61, 220.0, 261.63, 349.23], // F
        [196.0, 246.94, 293.66, 392.0],  // G
        [130.81, 164.81, 196.0, 233.08], // C7
        [146.83, 174.61, 220.0, 293.66], // Dm
        [174.61, 220.0, 261.63, 349.23], // F
        [196.0, 246.94, 293.66, 349.23], // G7
      ],
      marimba: [
        [0, 523.25], [1, 392.0], [2, 659.25], [3, 523.25],
        [4, 466.16], [5, 349.23], [6, 587.33], [7, 466.16],
        [8, 523.25], [9, 440.0], [10, 698.46], [11, 523.25],
        [12, 587.33], [13, 493.88], [14, 783.99], [15, 587.33],
        [16, 523.25], [17, 392.0], [18, 659.25], [19, 466.16],
        [20, 587.33], [21, 440.0], [22, 698.46], [23, 587.33],
        [24, 523.25], [25, 440.0], [26, 698.46], [27, 523.25],
        [28, 587.33], [29, 493.88], [30, 698.46], [31, 587.33],
      ],
      clarinet: [
        [0, 659.25, 1], [1, 783.99, 1], [2, 659.25, 2], [4, 587.33, 2], [6, 523.25, 2],
        [8, 698.46, 2], [10, 659.25, 2], [12, 587.33, 3], [15, 523.25, 1],
        [16, 659.25, 2], [18, 932.33, 2], [20, 880.0, 2], [22, 698.46, 2],
        [24, 659.25, 2], [26, 587.33, 2], [28, 523.25, 4],
      ],
      bassoon: [
        [0, 130.81, 2], [4, 116.54, 2], [8, 174.61, 2], [12, 196.0, 2],
        [16, 130.81, 2], [20, 146.83, 2], [24, 174.61, 2], [28, 196.0, 2],
      ],
      bass: [
        [0, 130.81], [2, 196.0], [4, 116.54], [6, 174.61],
        [8, 174.61], [10, 130.81], [12, 196.0], [14, 146.83],
        [16, 130.81], [18, 196.0], [20, 146.83], [22, 220.0],
        [24, 174.61], [26, 130.81], [28, 196.0], [30, 146.83],
      ],
      sparkles: [[0, 1567.98], [4, 1396.91], [8, 1760.0], [12, 1567.98], [16, 2093.0], [24, 1760.0]],
      musicBox: [0, 8, 16, 24],
      perc: true,
    },
  };

  /** Complete 36-Artifact + Special Arena Biome Mapping */
  const LAND_BIOME_MAP = {
    // Home & Dojo
    mailbox:               { biome: 'town',        bgm: 'town',              ambience: 'town_hearth' },
    home_sparring_dojo:    { biome: 'town',        bgm: 'town',              ambience: 'town_hearth' },
    // Forest & Meadow -> Whispering Forest
    mossy_stone:           { biome: 'forest',      bgm: 'biome_forest',      ambience: 'forest_birds' },
    amber_harp:            { biome: 'forest',      bgm: 'biome_forest',      ambience: 'forest_birds' },
    amber_egg:             { biome: 'forest',      bgm: 'biome_forest',      ambience: 'forest_birds' },
    golden_seed_pod:       { biome: 'forest',      bgm: 'biome_forest',      ambience: 'forest_birds' },
    // Desert & Spice Market -> Desert Mirage
    sand_hourglass:        { biome: 'desert',      bgm: 'biome_desert',      ambience: 'desert_wind' },
    glass_sands_hourglass: { biome: 'desert',      bgm: 'biome_desert',      ambience: 'desert_wind' },
    flame_crystal:         { biome: 'desert',      bgm: 'biome_desert',      ambience: 'desert_wind' },
    // Underworld, Volcanic Crater & Sanctums -> Underworld & Crater
    crimson_chalice:       { biome: 'underworld',  bgm: 'biome_underworld',  ambience: 'underworld_embers' },
    ember_crown:           { biome: 'underworld',  bgm: 'biome_underworld',  ambience: 'underworld_embers' },
    phoenix_quill:         { biome: 'underworld',  bgm: 'biome_underworld',  ambience: 'underworld_embers' },
    cinder_tome:           { biome: 'underworld',  bgm: 'biome_underworld',  ambience: 'underworld_embers' },
    // Snow & Alpine Peaks -> Fieg Snowfields
    silver_lantern:        { biome: 'snow',        bgm: 'biome_snow',        ambience: 'snow_breeze' },
    lotus_prism:           { biome: 'snow',        bgm: 'biome_snow',        ambience: 'snow_breeze' },
    // Beaches, Harbor, Ship & Marsh -> Madora Beach
    coral_flute:           { biome: 'beach',       bgm: 'biome_beach',       ambience: 'ocean_surf' },
    gilded_compass:        { biome: 'beach',       bgm: 'biome_beach',       ambience: 'ocean_surf' },
    astral_anchor:         { biome: 'beach',       bgm: 'biome_beach',       ambience: 'ocean_surf' },
    ghost_compass:         { biome: 'beach',       bgm: 'biome_beach',       ambience: 'ocean_surf' },
    sunken_bell:           { biome: 'beach',       bgm: 'biome_beach',       ambience: 'ocean_surf' },
    emerald_bell:          { biome: 'beach',       bgm: 'biome_beach',       ambience: 'ocean_surf' },
    sunken_astrolabe:      { biome: 'beach',       bgm: 'biome_beach',       ambience: 'ocean_surf' },
    // Mines & Caverns -> Crystal Mines
    obsidian_key:          { biome: 'mines',       bgm: 'biome_mines',       ambience: 'cave_drips' },
    starlight_lute:        { biome: 'mines',       bgm: 'biome_mines',       ambience: 'cave_drips' },
    jade_compass:          { biome: 'mines',       bgm: 'biome_mines',       ambience: 'cave_drips' },
    // Clockwork Foundries & Skyward Ruins -> Clockwork Junkyard
    cuckoo_pendulum:       { biome: 'clockwork',   bgm: 'biome_clockwork',   ambience: 'clockwork_gears' },
    clockwork_key:         { biome: 'clockwork',   bgm: 'biome_clockwork',   ambience: 'clockwork_gears' },
    ivory_feather:         { biome: 'clockwork',   bgm: 'biome_clockwork',   ambience: 'clockwork_gears' },
    // Spires, Towers & Celestial Observatory -> Starlight Observatory
    starfall_crown:        { biome: 'observatory', bgm: 'biome_observatory', ambience: 'astral_hum' },
    void_mirror:           { biome: 'observatory', bgm: 'biome_observatory', ambience: 'astral_hum' },
    ivory_chalice:         { biome: 'observatory', bgm: 'biome_observatory', ambience: 'astral_hum' },
    glass_prism:           { biome: 'observatory', bgm: 'biome_observatory', ambience: 'astral_hum' },
    // Signature Boss / Finale / Superboss Arenas
    crown_of_thorns:       { biome: 'observatory', bgm: 'boss',              ambience: 'sanctuary_chime' },
    mana_seed:             { biome: 'sanctuary',   bgm: 'finale',            ambience: 'sanctuary_chime' },
    eternal_prism:         { biome: 'sanctuary',   bgm: 'finale',            ambience: 'sanctuary_chime' },
    astral_tear:           { biome: 'observatory', bgm: 'superboss',         ambience: 'astral_hum' },
    celestial_seed:        { biome: 'observatory', bgm: 'superboss',         ambience: 'astral_hum' },
    boss_rush_coliseum:    { biome: 'sanctuary',   bgm: 'finale',            ambience: 'sanctuary_chime' },
    mythic_boss_rush:      { biome: 'sanctuary',   bgm: 'finale',            ambience: 'sanctuary_chime' },
    pantheon_boss_rush:    { biome: 'sanctuary',   bgm: 'finale',            ambience: 'sanctuary_chime' },
    eternal_20_boss_rush:  { biome: 'sanctuary',   bgm: 'finale',            ambience: 'sanctuary_chime' },
    endless_mana_spire:    { biome: 'observatory', bgm: 'superboss',         ambience: 'astral_hum' },
  };

  /** Procedural WebAudio Ambient Bed Profiles (routed through ambienceBus -> sfxBus) */
  const BIOME_AMBIENCE = {
    desert_wind:       { filterType: 'bandpass', freq: 520,  q: 1.4, gain: 0.032, lfoHz: 0.14, lfoDepth: 220, dripMs: 0 },
    snow_breeze:       { filterType: 'bandpass', freq: 920,  q: 2.2, gain: 0.026, lfoHz: 0.19, lfoDepth: 340, dripMs: 0 },
    ocean_surf:        { filterType: 'lowpass',  freq: 460,  q: 0.7, gain: 0.042, lfoHz: 0.13, lfoDepth: 280, dripMs: 0 },
    cave_drips:        { filterType: 'lowpass',  freq: 320,  q: 1.0, gain: 0.018, lfoHz: 0.08, lfoDepth: 90,  dripMs: 2100 },
    astral_hum:        { filterType: 'bandpass', freq: 680,  q: 3.0, gain: 0.020, lfoHz: 0.11, lfoDepth: 160, dripMs: 2900 },
    forest_birds:      { filterType: 'bandpass', freq: 1100, q: 1.8, gain: 0.015, lfoHz: 0.16, lfoDepth: 260, dripMs: 3400 },
    town_hearth:       { filterType: 'lowpass',  freq: 380,  q: 0.8, gain: 0.014, lfoHz: 0.22, lfoDepth: 120, dripMs: 0 },
    sanctuary_chime:   { filterType: 'bandpass', freq: 780,  q: 2.5, gain: 0.016, lfoHz: 0.09, lfoDepth: 140, dripMs: 3200 },
    underworld_embers: { filterType: 'lowpass',  freq: 260,  q: 1.2, gain: 0.024, lfoHz: 0.10, lfoDepth: 110, dripMs: 1800 },
    clockwork_gears:   { filterType: 'bandpass', freq: 840,  q: 2.8, gain: 0.016, lfoHz: 0.28, lfoDepth: 150, dripMs: 1200 },
  };

  /** Visual Watercolor Atmosphere Specs for renderer.js */
  const BIOME_ATMOSPHERE = {
    desert:      { wash: 'rgba(235, 168, 72, 0.09)',  accent: '#f4c06d', count: 22, label: 'Drifting Sands' },
    snow:        { wash: 'rgba(204, 232, 255, 0.11)', accent: '#eef7ff', count: 30, label: 'Gentle Snowfall' },
    beach:       { wash: 'rgba(92, 200, 224, 0.07)',  accent: '#e0f7fa', count: 20, label: 'Sea Spray' },
    mines:       { wash: 'rgba(46, 78, 92, 0.10)',    accent: '#72efdd', count: 18, label: 'Crystal Dust' },
    observatory: { wash: 'rgba(54, 34, 96, 0.12)',    accent: '#e0c3fc', count: 24, label: 'Starlight Drift' },
    forest:      { wash: 'rgba(130, 198, 118, 0.08)', accent: '#d8f3a2', count: 22, label: 'Sunlit Pollen' },
    underworld:  { wash: 'rgba(122, 26, 56, 0.11)',   accent: '#ff7b54', count: 24, label: 'Twilight Embers' },
    clockwork:   { wash: 'rgba(186, 146, 86, 0.08)',  accent: '#ffd166', count: 18, label: 'Brass Sparks' },
  };

  function resolveLandBiomeEntry(artifactId) {
    return LAND_BIOME_MAP[artifactId] || { biome: 'forest', bgm: 'combat', ambience: 'forest_birds' };
  }

  function resolveLandBiome(artifactId) {
    return resolveLandBiomeEntry(artifactId).biome;
  }

  function resolveBgmTrackForLand(artifactId) {
    return resolveLandBiomeEntry(artifactId).bgm;
  }

  function resolveAmbienceForLand(artifactId) {
    return resolveLandBiomeEntry(artifactId).ambience;
  }

  function getBiomeTrackMeta(trackId) {
    return BIOME_TRACKS[trackId] || null;
  }

  function getBiomeAtmosphere(artifactId) {
    const biome = resolveLandBiome(artifactId);
    return BIOME_ATMOSPHERE[biome] ? Object.assign({ biome }, BIOME_ATMOSPHERE[biome]) : null;
  }

  const api = {
    BIOME_TRACKS,
    LAND_BIOME_MAP,
    BIOME_AMBIENCE,
    BIOME_ATMOSPHERE,
    resolveLandBiomeEntry,
    resolveLandBiome,
    resolveBgmTrackForLand,
    resolveAmbienceForLand,
    getBiomeTrackMeta,
    getBiomeAtmosphere,
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.LOM = root.LOM || {};
    root.LOM.BiomeAudio = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
