/**
 * Zero-asset procedural WebAudio Storybook Chamber Synthesizer — Step 8+.
 * Audio Bus Architecture (following audio-design best practices):
 *   Master Limiter <- MusicBus <- MusicDuckBus (ducks smoothly under storybook dialogue!)
 *   Master Limiter <- SfxBus (organic +/-4% pitch variation on repeated impacts/slashes)
 *
 * Featured BGM Tracks:
 *   - 'town': 3/4 Chamber Folk Orchestra Waltz (Solo Accordion, Acoustic Nylon Guitar,
 *             Playful Wooden Flute counter-melody, Soft Pizzicato Strings & Glockenspiel Sparkles)
 *   - 'overworld': Pastoral Land-Make harp & flute melody
 *   - 'combat', 'boss', 'finale', 'superboss': Adaptive battle themes
 */
(function (root) {
  'use strict';

  const BGM_PATTERNS = {
    overworld: {
      tempoMs: 370,
      wave: 'triangle',
      gain: 0.036,
      notes: [
        523.25, 659.25, 783.99, 659.25, 587.33, 698.46, 880.0, 698.46,
        523.25, 659.25, 783.99, 1046.5, 880.0, 783.99, 659.25, 587.33,
      ],
      bass: [261.63, 293.66, 220.0, 196.0],
    },
    combat: {
      tempoMs: 220,
      wave: 'triangle',
      gain: 0.04,
      notes: [
        440.0, 523.25, 659.25, 523.25, 587.33, 659.25, 783.99, 659.25,
        880.0, 783.99, 659.25, 587.33, 523.25, 587.33, 659.25, 493.88,
      ],
      bass: [220.0, 196.0, 174.61, 164.81],
    },
    boss: {
      tempoMs: 195,
      wave: 'triangle',
      gain: 0.036,
      notes: [
        329.63, 392.0, 493.88, 523.25, 493.88, 392.0, 369.99, 329.63,
        659.25, 587.33, 523.25, 493.88, 440.0, 493.88, 392.0, 311.13,
      ],
      bass: [164.81, 146.83, 130.81, 123.47],
    },
    finale: {
      tempoMs: 185,
      wave: 'triangle',
      gain: 0.042,
      notes: [
        587.33, 739.99, 880.0, 1174.66, 987.77, 880.0, 739.99, 659.25,
        587.33, 659.25, 739.99, 880.0, 1174.66, 1318.51, 1174.66, 880.0,
      ],
      bass: [293.66, 246.94, 196.0, 220.0],
    },
    superboss: {
      tempoMs: 165,
      wave: 'triangle',
      gain: 0.034,
      notes: [
        659.25, 783.99, 987.77, 1318.51, 1174.66, 987.77, 880.0, 783.99,
        659.25, 880.0, 1046.5, 1318.51, 1479.98, 1318.51, 1174.66, 987.77,
      ],
      bass: [164.81, 196.0, 220.0, 246.94],
    },
  };

  /**
   * 8-Bar Seamless 3/4 Town Waltz Score in F Major (48 eighth-note steps, 275ms/step -> ~109 BPM waltz).
   * Each bar has 6 eighth-note slots: [1, &, 2, &, 3, &].
   * Chords: F -> C/E -> Dm -> Am -> Bb -> F/A -> Gm7 -> C7 (resolves seamlessly back to Bar 1 F!).
   */
  const TOWN_WALTZ = {
    stepMs: 275,
    totalSteps: 48,
    // Beat-1 Pizzicato Bass roots per bar (8 bars)
    pizzBass: [174.61, 164.81, 146.83, 220.0, 233.08, 220.0, 196.0, 130.81],
    // Beat-2 & Beat-3 Acoustic Nylon Guitar waltz chord arpeggios per bar
    guitarChords: [
      [261.63, 349.23, 440.0],  // F
      [261.63, 329.63, 392.0],  // C
      [293.66, 349.23, 440.0],  // Dm
      [261.63, 329.63, 440.0],  // Am
      [233.08, 293.66, 349.23], // Bb
      [261.63, 349.23, 440.0],  // F/A
      [293.66, 349.23, 392.0],  // Gm7
      [261.63, 329.63, 466.16], // C7
    ],
    // Solo Accordion lead melody: [stepIdx, freq, durationSteps]
    accordion: [
      [0, 523.25, 2], [2, 587.33, 1], [3, 659.25, 1], [4, 698.46, 2],
      [6, 659.25, 3], [9, 587.33, 1], [10, 523.25, 2],
      [12, 587.33, 2], [14, 659.25, 1], [15, 698.46, 1], [16, 880.0, 2],
      [18, 783.99, 3], [21, 698.46, 1], [22, 659.25, 2],
      [24, 698.46, 2], [26, 783.99, 1], [27, 880.0, 1], [28, 932.33, 2],
      [30, 880.0, 2], [32, 698.46, 2], [34, 523.25, 2],
      [36, 587.33, 2], [38, 698.46, 2], [40, 659.25, 2],
      [42, 587.33, 2], [44, 523.25, 2], [46, 440.0, 2],
    ],
    // Playful Wooden Flute counter-melody answering phrase peaks
    flute: [
      [4, 1046.5, 2], [8, 987.77, 1], [9, 1046.5, 2],
      [16, 1174.66, 2], [20, 1046.5, 2], [22, 880.0, 2],
      [28, 1396.91, 2], [32, 1174.66, 2], [34, 1046.5, 2],
      [40, 1046.5, 2], [44, 880.0, 2], [46, 1046.5, 2],
    ],
    // Light Glockenspiel sparkles twinkling on sunny downbeats
    glockenspiel: [
      [0, 1396.91], [12, 1760.0], [24, 1864.66], [30, 1396.91], [42, 1567.98],
    ],
  };

  /**
   * 8-Bar Wondrous & Melancholic Fantasy Overworld Orchestral Score (D minor / F major, 32 eighth-note steps, 320ms/step).
   * Progression: Dm -> Bbmaj7 -> F -> C -> Gm7 -> Dm -> Bb -> A7 (seamless nostalgic resolution!).
   */
  const OVERWORLD_ORCH = {
    stepMs: 320,
    totalSteps: 32,
    stringChords: [
      [146.83, 220.0, 293.66, 349.23],  // Dm
      [116.54, 233.08, 293.66, 349.23], // Bbmaj7
      [174.61, 261.63, 349.23, 440.0],  // F
      [130.81, 261.63, 329.63, 392.0],  // C
      [196.0, 293.66, 349.23, 466.16],  // Gm7
      [146.83, 220.0, 293.66, 349.23],  // Dm
      [116.54, 233.08, 293.66, 349.23], // Bb
      [110.0, 220.0, 277.18, 329.63],   // A7
    ],
    harpArps: [
      [293.66, 349.23, 440.0, 587.33],
      [233.08, 293.66, 349.23, 523.25],
      [261.63, 349.23, 440.0, 523.25],
      [261.63, 329.63, 392.0, 523.25],
      [293.66, 349.23, 466.16, 587.33],
      [293.66, 349.23, 440.0, 587.33],
      [233.08, 293.66, 349.23, 466.16],
      [220.0, 277.18, 329.63, 440.0],
    ],
    // Expressive Solo Oboe melody (Bars 1-4: wondrous & poignant)
    oboe: [
      [0, 587.33, 2], [2, 659.25, 1], [3, 698.46, 1],
      [4, 659.25, 2], [6, 587.33, 2],
      [8, 523.25, 3], [11, 587.33, 1],
      [12, 659.25, 4],
    ],
    // Warm French Horn heroic response (Bars 5-8: nostalgic adventure)
    horn: [
      [16, 392.0, 2], [18, 440.0, 1], [19, 466.16, 1],
      [20, 440.0, 2], [22, 349.23, 2],
      [24, 349.23, 2], [26, 392.0, 2],
      [28, 329.63, 3], [31, 293.66, 1],
    ],
    // Delicate Celesta accents shimmering in the hall reverb
    celesta: [
      [0, 1174.66], [4, 1046.5], [8, 1396.91], [14, 1567.98],
      [16, 1174.66], [20, 1396.91], [24, 1174.66], [28, 1318.51],
    ],
  };

  /**
   * 8-Bar Mysterious & Playful PS1 Fairytale Forest Dungeon Score (E minor / Dorian, 32 eighth-note steps, 210ms/step).
   * Bouncy Marimba + Pizzicato Cello + Mischievous Clarinet + Cheeky Bassoon + Wind Chimes/Celesta + Hand Perc/Tambourine!
   */
  const FOREST_DUNGEON = {
    stepMs: 210,
    totalSteps: 32,
    // Bouncy Pizzicato Cello bassline (step -> Hz)
    cello: [
      [0, 164.81], [3, 196.0], [4, 164.81], [6, 146.83],
      [8, 130.81], [11, 146.83], [12, 164.81], [14, 123.47],
      [16, 164.81], [19, 196.0], [20, 220.0], [22, 196.0],
      [24, 146.83], [26, 164.81], [28, 123.47], [30, 146.83],
    ],
    // Bouncy Wooden Marimba ostinato
    marimba: [
      [0, 329.63], [1, 392.0], [2, 493.88], [4, 440.0], [5, 392.0], [6, 329.63],
      [8, 261.63], [9, 329.63], [10, 392.0], [12, 369.99], [13, 329.63], [14, 246.94],
      [16, 329.63], [17, 392.0], [18, 493.88], [20, 587.33], [21, 523.25], [22, 493.88],
      [24, 440.0], [25, 392.0], [26, 369.99], [28, 329.63], [29, 293.66], [30, 246.94],
    ],
    // Mischievous Clarinet melody (Bars 1-4 & Bar 7-8)
    clarinet: [
      [2, 659.25, 1], [3, 739.99, 1], [4, 783.99, 2], [6, 659.25, 1], [7, 587.33, 1],
      [8, 523.25, 2], [10, 587.33, 1], [11, 659.25, 1], [12, 587.33, 2], [14, 493.88, 2],
      [24, 783.99, 1], [25, 739.99, 1], [26, 659.25, 2], [28, 587.33, 1], [29, 659.25, 1], [30, 493.88, 2],
    ],
    // Cheeky Bassoon answering phrase (Bars 5-6)
    bassoon: [
      [16, 246.94, 1], [17, 293.66, 1], [18, 329.63, 2], [20, 369.99, 1], [21, 329.63, 1], [22, 293.66, 2],
    ],
    // Celesta & Wind Chime fairy accents
    chimes: [0, 12, 20, 28],
    celesta: [[4, 1318.51], [14, 1479.98], [22, 1567.98], [30, 1318.51]],
  };

  /**
   * 8-Bar High-Energy 155 BPM Baroque-Folk Orchestral Boss Theme (A Harmonic Minor, 32 eighth-note steps, 193ms/step).
   * Virtuosic Solo Violin + 16th-Note Harpsichord Runs + Thunderous Timpani/Snare Rolls + Heroic Brass + Soaring Choir!
   */
  const BAROQUE_BOSS = {
    stepMs: 193, // 155 BPM eighth-note grid (60000 / 155 / 2 = 193.5ms)
    totalSteps: 32,
    timpani: [
      [0, 110.0], [2, 110.0], [4, 110.0], [6, 82.41],
      [8, 87.31], [10, 87.31], [12, 98.0], [14, 98.0],
      [16, 110.0], [18, 110.0], [20, 130.81], [22, 110.0],
      [24, 98.0], [26, 87.31], [28, 82.41], [30, 82.41],
    ],
    // Choir pads & heroic brass chords per 2-bar harmonic phrase (Am -> F -> G -> E7 -> Am -> C -> Dm -> E7)
    choirChords: [
      [220.0, 261.63, 329.63, 440.0],   // Am
      [174.61, 220.0, 261.63, 349.23],  // F
      [196.0, 246.94, 293.66, 392.0],   // G
      [164.81, 207.65, 246.94, 329.63], // E7 (baroque harmonic minor tension!)
      [220.0, 261.63, 329.63, 440.0],   // Am
      [261.63, 329.63, 392.0, 523.25],  // C
      [146.83, 220.0, 293.66, 349.23],  // Dm
      [164.81, 207.65, 246.94, 329.63], // E7 -> resolves right into Bar 1 Am!
    ],
    // Rapid 16th-note baroque harpsichord pairs triggered on every eighth-note step
    harpsichordRuns: [
      [440.0, 523.25], [659.25, 523.25], [440.0, 659.25], [880.0, 659.25],
      [349.23, 440.0], [523.25, 440.0], [349.23, 523.25], [698.46, 523.25],
      [392.0, 493.88], [587.33, 493.88], [392.0, 587.33], [783.99, 587.33],
      [329.63, 415.30], [493.88, 415.30], [659.25, 493.88], [830.61, 659.25],
      [440.0, 523.25], [659.25, 880.0], [1046.5, 880.0], [659.25, 523.25],
      [523.25, 659.25], [783.99, 659.25], [523.25, 783.99], [1046.5, 783.99],
      [587.33, 698.46], [880.0, 698.46], [587.33, 880.0], [698.46, 587.33],
      [659.25, 830.61], [987.77, 830.61], [659.25, 493.88], [415.30, 329.63],
    ],
    // Virtuosic Solo Violin emotional rapid melody
    violin: [
      [0, 880.0, 2], [2, 1046.5, 1], [3, 987.77, 1],
      [4, 880.0, 1], [5, 783.99, 1], [6, 659.25, 2],
      [8, 698.46, 2], [10, 880.0, 1], [11, 783.99, 1],
      [12, 659.25, 2], [14, 830.61, 2],
      [16, 880.0, 1], [17, 987.77, 1], [18, 1046.5, 2],
      [20, 1318.51, 2], [22, 1174.66, 1], [23, 1046.5, 1],
      [24, 1174.66, 2], [26, 1046.5, 1], [27, 987.77, 1],
      [28, 987.77, 1], [29, 830.61, 1], [30, 659.25, 2],
    ],
    // Heroic Brass Fanfare hits on climactic downbeats
    brassHits: [0, 12, 16, 28],
    snareRolls: [7, 15, 23, 31],
  };

  /**
   * 16-Bar Bittersweet Fairytale Music Box & Solo Piano Ending Ballad (G Major / E Minor, 64 steps, 400ms/step).
   * Gradual Dynamic Swell:
   *   Bars 1-4  (steps  0-15): Intimate Music Box + Tender Solo Piano
   *   Bars 5-8  (steps 16-31): Joined by Mournful Solo Violin
   *   Bars 9-16 (steps 32-63): Full Warm Cello Harmony + Gentle Acoustic Guitar Strumming Swell!
   */
  const ENDING_BALLAD = {
    stepMs: 400,
    totalSteps: 64,
    // 8-bar progression repeated twice: Gmaj7 -> D/F# -> Em9 -> Bm7 -> Cmaj7 -> G/B -> Am7 -> D7sus4
    chords: [
      [196.0, 246.94, 293.66, 369.99],  // Gmaj7
      [185.0, 220.0, 293.66, 369.99],   // D/F#
      [164.81, 246.94, 293.66, 369.99], // Em9
      [123.47, 246.94, 293.66, 369.99], // Bm7
      [130.81, 246.94, 261.63, 329.63], // Cmaj7
      [123.47, 196.0, 293.66, 392.0],   // G/B
      [110.0, 220.0, 261.63, 329.63],   // Am7
      [146.83, 220.0, 261.63, 392.0],   // D7sus4 -> resolves tenderly to Gmaj7
    ],
    // High-register Music Box & Piano lead phrase (repeated with richer accompaniment in second half)
    pianoMelody: [
      [0, 783.99, 2], [2, 739.99, 1], [3, 659.25, 1],
      [4, 587.33, 3], [7, 493.88, 1],
      [8, 523.25, 2], [10, 587.33, 1], [11, 659.25, 1],
      [12, 739.99, 4],
      [16, 783.99, 2], [18, 880.0, 1], [19, 783.99, 1],
      [20, 739.99, 2], [22, 659.25, 2],
      [24, 523.25, 2], [26, 493.88, 1], [27, 440.0, 1],
      [28, 587.33, 4],
    ],
    // Mournful Solo Violin counter-melody entering gently from Bar 5 (steps 16..63)
    violinLine: [
      [16, 493.88, 3], [19, 587.33, 1], [20, 659.25, 4],
      [24, 587.33, 2], [26, 523.25, 2], [28, 493.88, 4],
      [32, 783.99, 3], [35, 739.99, 1], [36, 659.25, 2], [38, 587.33, 2],
      [40, 523.25, 3], [43, 587.33, 1], [44, 739.99, 4],
      [48, 880.0, 2], [50, 783.99, 2], [52, 739.99, 2], [54, 659.25, 2],
      [56, 587.33, 2], [58, 523.25, 2], [60, 587.33, 4],
    ],
  };

  const AUDIO_SETTINGS_KEY =
    (root.LOM && root.LOM.Schemas && root.LOM.Schemas.AUDIO_SETTINGS_KEY) || 'fadiel_audio_settings_v1';

  const BiomeAudio =
    typeof module !== 'undefined' && module.exports
      ? require('../data/biome_audio.js')
      : (root.LOM && root.LOM.BiomeAudio) || null;

  class StorybookAudio {
    constructor() {
      this.ctx = null;
      this.masterBus = null;
      this.musicBus = null;
      this.musicCrossfadeBus = null;
      this.musicDuckBus = null;
      this.reverbBus = null;
      this.sfxBus = null;
      this.muted = false;
      this.masterVolume = 0.90;
      this.musicVolume = 0.85;
      this.sfxVolume = 0.95;
      this.soundtrackMode = 'rearranged'; // 'rearranged' | 'original' (1999 PS1-inspired synth profile)
      this.noEncounters = false;          // HD Remaster QoL: skip standard non-boss waves
      this.ambienceEnabled = true;        // Biome ambient SFX bed toggle (routed via sfxBus)
      this.adaptiveDifficulty = true;     // TTK-based Dynamic Difficulty Adjustment (DDA) toggle
      this.ambienceId = null;
      this.ambienceBus = null;
      this._ambienceNodes = null;
      this._ambienceDripTimer = null;
      this.combatIntensity = 0; // Step 22: 0=normal, 1=heated, 2=Overdrive/Fever/Boss Phase II-III!
      this.bgmMode = null;
      this.bgmTimer = null;
      this.bgmStep = 0;
      this._reverbWetNode = null;
      this._crossfadeTimer = null;
      this._externalBgmEl = null;
      this._unlocked = false;
    }

    _buildHallReverb(ctx) {
      // Procedural warm acoustic concert hall impulse response (1.8s gentle damped decay)
      const rate = ctx.sampleRate || 44100;
      const len = Math.floor(rate * 1.8);
      const buf = ctx.createBuffer(2, len, rate);
      for (let ch = 0; ch < 2; ch++) {
        const data = buf.getChannelData(ch);
        let lp = 0;
        for (let i = 0; i < len; i++) {
          const decay = Math.pow(1 - i / len, 2.6);
          const white = (Math.random() * 2 - 1) * decay;
          lp = lp * 0.72 + white * 0.28; // warm hall damping
          data[i] = lp * 0.35;
        }
      }
      const conv = ctx.createConvolver();
      conv.buffer = buf;
      const wet = ctx.createGain();
      wet.gain.value = this.soundtrackMode === 'original' ? 0.12 : 0.42;
      this._reverbWetNode = wet;
      conv.connect(wet);
      wet.connect(this.musicDuckBus);
      return conv;
    }

    _ensure() {
      if (this.muted || typeof window === 'undefined') return null;
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      if (!this.ctx) {
        this.ctx = new AudioCtx();
        // Bus Layout: Master Limiter <- MusicBus <- MusicDuckBus, and SfxBus
        const limiter = this.ctx.createDynamicsCompressor();
        limiter.threshold.value = -3;
        limiter.knee.value = 12;
        limiter.ratio.value = 6;
        limiter.attack.value = 0.005;
        limiter.release.value = 0.15;
        limiter.connect(this.ctx.destination);

        this.masterBus = this.ctx.createGain();
        this.masterBus.gain.value = this.muted ? 0 : this.masterVolume * this.masterVolume;
        this.masterBus.connect(limiter);

        this.musicBus = this.ctx.createGain();
        this.musicBus.gain.value = this.musicVolume * this.musicVolume;
        this.musicBus.connect(this.masterBus);

        this.musicCrossfadeBus = this.ctx.createGain();
        this.musicCrossfadeBus.gain.value = 1.0;
        this.musicCrossfadeBus.connect(this.musicBus);

        this.musicDuckBus = this.ctx.createGain();
        this.musicDuckBus.gain.value = 1.0;
        this.musicDuckBus.connect(this.musicCrossfadeBus);

        this.reverbBus = this._buildHallReverb(this.ctx);

        this.sfxBus = this.ctx.createGain();
        this.sfxBus.gain.value = this.sfxVolume * this.sfxVolume;
        this.sfxBus.connect(this.masterBus);

        this.ambienceBus = this.ctx.createGain();
        this.ambienceBus.gain.value = this.ambienceEnabled ? 1.0 : 0.0;
        this.ambienceBus.connect(this.sfxBus);
      }
      if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
      return this.ctx;
    }

    /** Milestone 4: Unlock Web Audio cleanly on first user gesture (browser autoplay compliance) */
    unlock() {
      this._unlocked = true;
      const ctx = this._ensure();
      if (ctx && ctx.state === 'suspended') {
        ctx.resume().catch(() => {});
      }
      if (this._externalBgmEl && !this.muted) {
        this._externalBgmEl.play().catch(() => {});
      }
      return Boolean(ctx || this._unlocked);
    }

    _syncExternalBgmGain() {
      if (!this._externalBgmEl) return;
      const g = this.muted ? 0 : Math.max(0, Math.min(1, this.masterVolume * this.musicVolume));
      this._externalBgmEl.volume = g;
    }

    /** Milestone 4: Squared perceptual Master / Music / SFX gain mapping + localStorage persistence */
    setMasterVolume(slider01, persist = true) {
      this.masterVolume = Math.max(0, Math.min(1, Number(slider01) || 0));
      if (this.masterBus) {
        this.masterBus.gain.value = this.muted ? 0 : this.masterVolume * this.masterVolume;
      }
      this._syncExternalBgmGain();
      if (persist) this.saveAudioSettings();
      return this.masterVolume * this.masterVolume;
    }

    /** Step 11: Squared perceptual slider-to-gain mapping per audio-design best practice */
    setMusicVolume(slider01, persist = true) {
      this.musicVolume = Math.max(0, Math.min(1, Number(slider01) || 0));
      if (this.musicBus) this.musicBus.gain.value = this.musicVolume * this.musicVolume;
      this._syncExternalBgmGain();
      if (persist) this.saveAudioSettings();
      return this.musicVolume * this.musicVolume;
    }

    setSfxVolume(slider01, persist = true) {
      this.sfxVolume = Math.max(0, Math.min(1, Number(slider01) || 0));
      if (this.sfxBus) this.sfxBus.gain.value = this.sfxVolume * this.sfxVolume;
      if (persist) this.saveAudioSettings();
      return this.sfxVolume * this.sfxVolume;
    }

    getAudioSettings() {
      return {
        masterVolume: this.masterVolume,
        musicVolume: this.musicVolume,
        sfxVolume: this.sfxVolume,
        muted: this.muted,
        soundtrackMode: this.soundtrackMode,
        noEncounters: this.noEncounters,
        ambienceEnabled: this.ambienceEnabled,
        adaptiveDifficulty: this.adaptiveDifficulty,
      };
    }

    /** Biome Ambient SFX Bed Toggle (persisted in fadiel_audio_settings_v1) */
    getAmbienceEnabled() {
      return Boolean(this.ambienceEnabled);
    }

    setAmbienceEnabled(enabled, persist = true) {
      this.ambienceEnabled = Boolean(enabled);
      if (this.ambienceBus && this.ctx) {
        const now = this.ctx.currentTime;
        this.ambienceBus.gain.cancelScheduledValues(now);
        this.ambienceBus.gain.setValueAtTime(this.ambienceBus.gain.value, now);
        this.ambienceBus.gain.linearRampToValueAtTime(this.ambienceEnabled ? 1.0 : 0.0, now + 0.16);
      }
      if (!this.ambienceEnabled) {
        this._teardownAmbienceNodes();
      } else if (this.ambienceId) {
        this.startAmbience(this.ambienceId);
      }
      if (persist) this.saveAudioSettings();
      return this.ambienceEnabled;
    }

    toggleAmbience(persist = true) {
      return this.setAmbienceEnabled(!this.ambienceEnabled, persist);
    }

    _teardownAmbienceNodes() {
      if (this._ambienceDripTimer) {
        clearInterval(this._ambienceDripTimer);
        this._ambienceDripTimer = null;
      }
      if (this._ambienceNodes) {
        try {
          if (this._ambienceNodes.src) this._ambienceNodes.src.stop();
          if (this._ambienceNodes.lfo) this._ambienceNodes.lfo.stop();
          if (this._ambienceNodes.out) this._ambienceNodes.out.disconnect();
        } catch {}
        this._ambienceNodes = null;
      }
    }

    stopAmbience() {
      this.ambienceId = null;
      this._teardownAmbienceNodes();
    }

    startAmbience(ambienceId) {
      const id = ambienceId || null;
      if (!id) {
        this.stopAmbience();
        return null;
      }
      if (this.ambienceId === id && this._ambienceNodes) return id;
      this.ambienceId = id;
      this._teardownAmbienceNodes();
      if (!this.ambienceEnabled || this.muted) return id;
      const profile = BiomeAudio && BiomeAudio.BIOME_AMBIENCE && BiomeAudio.BIOME_AMBIENCE[id];
      if (!profile) return id;
      const ctx = this._ensure();
      if (!ctx || !this.ambienceBus || typeof ctx.createBuffer !== 'function') return id;
      try {
        const rate = ctx.sampleRate || 44100;
        const len = Math.floor(rate * 2.5);
        const buf = ctx.createBuffer(1, len, rate);
        const data = buf.getChannelData(0);
        let last = 0;
        for (let i = 0; i < len; i++) {
          const white = Math.random() * 2 - 1;
          last = (last + 0.04 * white) / 1.04; // soft pink/brownish noise bed
          data[i] = last * 2.2;
        }
        const src = ctx.createBufferSource();
        src.buffer = buf;
        src.loop = true;

        const filter = ctx.createBiquadFilter();
        filter.type = profile.filterType || 'lowpass';
        filter.frequency.value = profile.freq || 480;
        filter.Q.value = profile.q || 1.0;

        const lfo = ctx.createOscillator();
        lfo.type = 'sine';
        lfo.frequency.value = profile.lfoHz || 0.14;
        const lfoGain = ctx.createGain();
        lfoGain.gain.value = profile.lfoDepth || 180;
        lfo.connect(lfoGain);
        lfoGain.connect(filter.frequency);

        const out = ctx.createGain();
        out.gain.value = profile.gain || 0.025;

        src.connect(filter);
        filter.connect(out);
        out.connect(this.ambienceBus);
        src.start();
        lfo.start();
        this._ambienceNodes = { src, lfo, filter, out };

        if (profile.dripMs > 0 && typeof setInterval !== 'undefined') {
          this._ambienceDripTimer = setInterval(() => {
            if (!this.ambienceEnabled || this.muted || !this.ctx || this.ctx.state !== 'running') return;
            if (id === 'cave_drips') {
              this._tone(1180 + Math.random() * 360, 0.11, 'sine', 0.022, 640);
            } else if (id === 'astral_hum') {
              const notes = [880, 1108.73, 1318.51, 1661.22];
              this._tone(notes[Math.floor(Math.random() * notes.length)], 0.7, 'sine', 0.011);
            } else if (id === 'forest_birds') {
              const base = 1650 + Math.random() * 520;
              this._tone(base, 0.08, 'sine', 0.012, base * 1.18);
              this._tone(base * 1.14, 0.09, 'sine', 0.010, base * 0.96, 0.09);
            } else if (id === 'sanctuary_chime') {
              const notes = [1046.5, 1318.51, 1567.98];
              this._tone(notes[Math.floor(Math.random() * notes.length)], 0.65, 'sine', 0.011);
            } else if (id === 'underworld_embers') {
              const base = 180 + Math.random() * 140;
              this._tone(base, 0.14, 'triangle', 0.016, base * 0.68);
              this._tone(740 + Math.random() * 320, 0.05, 'sine', 0.010, null, 0.06);
            } else if (id === 'clockwork_gears') {
              const tick = Math.random() > 0.5 ? 1480 : 1240;
              this._tone(tick, 0.035, 'triangle', 0.014, tick * 0.82);
              this._tone(tick * 0.78, 0.03, 'triangle', 0.011, null, 0.28);
            }
          }, profile.dripMs);
        }
      } catch {
        // Headless / limited audio environments safely ignore ambience node creation
      }
      return id;
    }

    /** Toggle Rearranged (Chamber Orchestra) vs Original (1999 PS1-inspired retro synth) mid-track without resetting measure! */
    getSoundtrackMode() {
      return this.soundtrackMode === 'original' ? 'original' : 'rearranged';
    }

    setSoundtrackMode(mode, persist = true) {
      const next = mode === 'original' ? 'original' : 'rearranged';
      const changed = this.soundtrackMode !== next;
      this.soundtrackMode = next;
      if (this._reverbWetNode && this.ctx) {
        const now = this.ctx.currentTime;
        const targetWet = next === 'original' ? 0.12 : 0.42;
        this._reverbWetNode.gain.cancelScheduledValues(now);
        this._reverbWetNode.gain.setValueAtTime(Math.max(0.01, this._reverbWetNode.gain.value), now);
        this._reverbWetNode.gain.linearRampToValueAtTime(targetWet, now + 0.18);
      } else if (this._reverbWetNode) {
        this._reverbWetNode.gain.value = next === 'original' ? 0.12 : 0.42;
      }
      // Subtle seamless crossfade swell on the SAME bgmStep (never restarts the measure)
      if (changed && this.ctx && this.musicCrossfadeBus && this.bgmMode) {
        const now = this.ctx.currentTime;
        this.musicCrossfadeBus.gain.cancelScheduledValues(now);
        this.musicCrossfadeBus.gain.setValueAtTime(Math.max(0.15, this.musicCrossfadeBus.gain.value), now);
        this.musicCrossfadeBus.gain.linearRampToValueAtTime(0.42, now + 0.08);
        this.musicCrossfadeBus.gain.linearRampToValueAtTime(1.0, now + 0.26);
      }
      if (persist) this.saveAudioSettings();
      return this.soundtrackMode;
    }

    toggleSoundtrackMode(persist = true) {
      return this.setSoundtrackMode(this.soundtrackMode === 'original' ? 'rearranged' : 'original', persist);
    }

    /** HD Remaster QoL: Enemy Encounters ON/OFF toggle persisted in fadiel_audio_settings_v1 */
    getNoEncounters() {
      return Boolean(this.noEncounters);
    }

    setNoEncounters(enabled, persist = true) {
      this.noEncounters = Boolean(enabled);
      if (persist) this.saveAudioSettings();
      return this.noEncounters;
    }

    toggleNoEncounters(persist = true) {
      return this.setNoEncounters(!this.noEncounters, persist);
    }

    /** TTK-Based Adaptive Difficulty (DDA) toggle persisted in fadiel_audio_settings_v1 */
    getAdaptiveDifficulty() {
      return Boolean(this.adaptiveDifficulty);
    }

    setAdaptiveDifficulty(enabled, persist = true) {
      this.adaptiveDifficulty = Boolean(enabled);
      if (persist) this.saveAudioSettings();
      return this.adaptiveDifficulty;
    }

    toggleAdaptiveDifficulty(persist = true) {
      return this.setAdaptiveDifficulty(!this.adaptiveDifficulty, persist);
    }

    _modeWave(arrangedWave, originalWave = 'triangle') {
      return this.soundtrackMode === 'original' ? originalWave : arrangedWave;
    }

    saveAudioSettings(storage) {
      const store = storage || (typeof localStorage !== 'undefined' ? localStorage : null);
      if (!store || typeof store.setItem !== 'function') return false;
      try {
        store.setItem(AUDIO_SETTINGS_KEY, JSON.stringify(this.getAudioSettings()));
        return true;
      } catch {
        return false;
      }
    }

    loadAudioSettings(storage) {
      const store = storage || (typeof localStorage !== 'undefined' ? localStorage : null);
      if (!store || typeof store.getItem !== 'function') return this.getAudioSettings();
      try {
        const raw = store.getItem(AUDIO_SETTINGS_KEY);
        if (!raw) return this.getAudioSettings();
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') {
          if (typeof parsed.masterVolume === 'number') this.setMasterVolume(parsed.masterVolume, false);
          if (typeof parsed.musicVolume === 'number') this.setMusicVolume(parsed.musicVolume, false);
          if (typeof parsed.sfxVolume === 'number') this.setSfxVolume(parsed.sfxVolume, false);
          if (typeof parsed.muted === 'boolean') this.setMuted(parsed.muted, false);
          if (parsed.soundtrackMode === 'original' || parsed.soundtrackMode === 'rearranged') {
            this.setSoundtrackMode(parsed.soundtrackMode, false);
          }
          if (typeof parsed.noEncounters === 'boolean') {
            this.setNoEncounters(parsed.noEncounters, false);
          }
          if (typeof parsed.ambienceEnabled === 'boolean') {
            this.setAmbienceEnabled(parsed.ambienceEnabled, false);
          }
          if (typeof parsed.adaptiveDifficulty === 'boolean') {
            this.setAdaptiveDifficulty(parsed.adaptiveDifficulty, false);
          }
        }
      } catch {
        // Ignore corrupted audio preferences and keep defaults
      }
      return this.getAudioSettings();
    }

    /** Step 22: Dynamic Adaptive Combat Music Intensity (adds snare/sparkle accents during Overdrive, Fever & Boss Enrage!) */
    setCombatIntensity(level) {
      this.combatIntensity = Math.max(0, Math.min(2, Number(level) || 0));
    }

    /** Smoothly duck music bus (-8 dB) under storybook dialogue modals */
    duckMusic(active) {
      if (!this.ctx || !this.musicDuckBus) return;
      const now = this.ctx.currentTime;
      const target = active ? 0.40 : 1.0;
      this.musicDuckBus.gain.cancelScheduledValues(now);
      this.musicDuckBus.gain.setValueAtTime(Math.max(0.01, this.musicDuckBus.gain.value), now);
      this.musicDuckBus.gain.exponentialRampToValueAtTime(target, now + 0.24);
    }

    _tone(freq, dur, type = 'triangle', gainPeak = 0.12, slideTo = null, delay = 0, bus = 'sfx') {
      const ctx = this._ensure();
      if (!ctx) return;
      const dest = bus === 'music' ? this.musicDuckBus : this.sfxBus;
      const t0 = ctx.currentTime + delay;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = bus === 'music'
        ? this._modeWave(type, type === 'sawtooth' ? 'square' : type === 'sine' ? 'triangle' : type)
        : type;
      osc.frequency.setValueAtTime(freq, t0);
      if (slideTo) osc.frequency.exponentialRampToValueAtTime(Math.max(40, slideTo), t0 + dur);
      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.linearRampToValueAtTime(gainPeak, t0 + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      osc.connect(gain);
      gain.connect(dest);
      osc.start(t0);
      osc.stop(t0 + dur + 0.02);
    }

    // ---- 5-Instrument Chamber Folk Orchestra Voices (Town Waltz) ----

    _voiceAccordion(freq, dur) {
      const ctx = this._ensure();
      if (!ctx) return;
      const t0 = ctx.currentTime;
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1380, t0);
      filter.Q.value = 1.2;

      const env = ctx.createGain();
      env.gain.setValueAtTime(0.0001, t0);
      env.gain.linearRampToValueAtTime(0.044, t0 + 0.045);
      env.gain.setValueAtTime(0.038, t0 + Math.max(0.06, dur * 0.72));
      env.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);

      // Dual slightly detuned reed oscillators for authentic musette accordion warmth
      for (const detune of [-4, 4]) {
        const osc = ctx.createOscillator();
        osc.type = this._modeWave('sawtooth', 'square');
        osc.frequency.setValueAtTime(freq, t0);
        osc.detune.value = this.soundtrackMode === 'original' ? detune * 0.35 : detune;
        osc.connect(filter);
        osc.start(t0);
        osc.stop(t0 + dur + 0.03);
      }
      filter.connect(env);
      env.connect(this.musicDuckBus);
    }

    _voiceGuitar(freq, dur, delay = 0) {
      const ctx = this._ensure();
      if (!ctx) return;
      const t0 = ctx.currentTime + delay;
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1900, t0);
      filter.frequency.exponentialRampToValueAtTime(620, t0 + dur);

      const env = ctx.createGain();
      env.gain.setValueAtTime(0.0001, t0);
      env.gain.linearRampToValueAtTime(0.046, t0 + 0.008);
      env.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);

      const osc = ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, t0);
      osc.connect(filter);
      filter.connect(env);
      env.connect(this.musicDuckBus);
      osc.start(t0);
      osc.stop(t0 + dur + 0.02);
    }

    _voiceFlute(freq, dur) {
      const ctx = this._ensure();
      if (!ctx) return;
      const t0 = ctx.currentTime;
      const env = ctx.createGain();
      env.gain.setValueAtTime(0.0001, t0);
      env.gain.linearRampToValueAtTime(0.030, t0 + 0.055);
      env.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);

      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, t0);
      osc.connect(env);
      env.connect(this.musicDuckBus);
      osc.start(t0);
      osc.stop(t0 + dur + 0.02);
    }

    _voicePizzicato(freq) {
      const ctx = this._ensure();
      if (!ctx) return;
      const t0 = ctx.currentTime;
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(760, t0);
      const env = ctx.createGain();
      env.gain.setValueAtTime(0.0001, t0);
      env.gain.linearRampToValueAtTime(0.075, t0 + 0.007);
      env.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.34);

      const osc = ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, t0);
      osc.connect(filter);
      filter.connect(env);
      env.connect(this.musicDuckBus);
      osc.start(t0);
      osc.stop(t0 + 0.36);
    }

    _voiceGlockenspiel(freq) {
      this._tone(freq, 0.55, 'sine', 0.022, null, 0, 'music');
      this._tone(freq * 2.0, 0.25, 'sine', 0.009, null, 0.005, 'music');
    }

    _tickTownWaltz() {
      const s = this.bgmStep;
      const bar = Math.floor(s / 6);
      const beatInBar = s % 6;
      const stepSec = TOWN_WALTZ.stepMs / 1000;

      // 1. Soft Pizzicato Strings on beat 1 of each 3/4 bar
      if (beatInBar === 0) {
        this._voicePizzicato(TOWN_WALTZ.pizzBass[bar]);
      }
      // 2. Acoustic Nylon-String Guitar gentle waltz strum on beats 2 & 3 (steps 2 & 4)
      if (beatInBar === 2 || beatInBar === 4) {
        const chord = TOWN_WALTZ.guitarChords[bar];
        chord.forEach((f, idx) => this._voiceGuitar(f, stepSec * 1.85, idx * 0.018));
      }
      // 3. Solo Accordion lead melody
      for (const [at, freq, len] of TOWN_WALTZ.accordion) {
        if (at === s) this._voiceAccordion(freq, stepSec * len * 0.96);
      }
      // 4. Playful Wooden Flute counter-melody
      for (const [at, freq, len] of TOWN_WALTZ.flute) {
        if (at === s) this._voiceFlute(freq, stepSec * len * 0.92);
      }
      // 5. Light Glockenspiel sparkles
      for (const [at, freq] of TOWN_WALTZ.glockenspiel) {
        if (at === s) this._voiceGlockenspiel(freq);
      }
      this.bgmStep = (s + 1) % TOWN_WALTZ.totalSteps;
    }

    // ---- 5-Instrument Storybook Orchestra Voices (Overworld Theme + Hall Reverb) ----

    _voiceLegatoStrings(chord, dur) {
      const ctx = this._ensure();
      if (!ctx) return;
      const t0 = ctx.currentTime;
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(920, t0);
      filter.frequency.linearRampToValueAtTime(1250, t0 + dur * 0.45);
      filter.frequency.linearRampToValueAtTime(840, t0 + dur);

      const env = ctx.createGain();
      env.gain.setValueAtTime(0.0001, t0);
      env.gain.linearRampToValueAtTime(0.022, t0 + 0.34);
      env.gain.setValueAtTime(0.020, t0 + Math.max(0.4, dur * 0.75));
      env.gain.exponentialRampToValueAtTime(0.0001, t0 + dur + 0.12);

      for (const f of chord) {
        const osc = ctx.createOscillator();
        osc.type = this._modeWave('sawtooth', 'triangle');
        osc.frequency.setValueAtTime(f, t0);
        osc.detune.value = this.soundtrackMode === 'original' ? 0 : (Math.random() - 0.5) * 6;
        osc.connect(filter);
        osc.start(t0);
        osc.stop(t0 + dur + 0.16);
      }
      filter.connect(env);
      env.connect(this.musicDuckBus);
      if (this.reverbBus) env.connect(this.reverbBus);
    }

    _voiceOboe(freq, dur) {
      const ctx = this._ensure();
      if (!ctx) return;
      const t0 = ctx.currentTime;
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(Math.min(1800, freq * 1.9), t0);
      bp.Q.value = 2.0;

      const env = ctx.createGain();
      env.gain.setValueAtTime(0.0001, t0);
      env.gain.linearRampToValueAtTime(0.052, t0 + 0.065);
      env.gain.setValueAtTime(0.044, t0 + Math.max(0.08, dur * 0.72));
      env.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);

      const osc = ctx.createOscillator();
      osc.type = this._modeWave('sawtooth', 'square');
      osc.frequency.setValueAtTime(freq, t0);
      osc.connect(bp);
      bp.connect(env);
      env.connect(this.musicDuckBus);
      if (this.reverbBus) env.connect(this.reverbBus);
      osc.start(t0);
      osc.stop(t0 + dur + 0.04);
    }

    _voiceFrenchHorn(freq, dur) {
      const ctx = this._ensure();
      if (!ctx) return;
      const t0 = ctx.currentTime;
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(640, t0);
      lp.frequency.linearRampToValueAtTime(1180, t0 + Math.min(0.28, dur * 0.45));
      lp.frequency.linearRampToValueAtTime(720, t0 + dur);

      const env = ctx.createGain();
      env.gain.setValueAtTime(0.0001, t0);
      env.gain.linearRampToValueAtTime(0.058, t0 + 0.095);
      env.gain.setValueAtTime(0.048, t0 + Math.max(0.12, dur * 0.74));
      env.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);

      const osc = ctx.createOscillator();
      osc.type = this._modeWave('sawtooth', 'triangle');
      osc.frequency.setValueAtTime(freq, t0);
      osc.connect(lp);
      lp.connect(env);
      env.connect(this.musicDuckBus);
      if (this.reverbBus) env.connect(this.reverbBus);
      osc.start(t0);
      osc.stop(t0 + dur + 0.05);
    }

    _voiceConcertHarp(notes) {
      const ctx = this._ensure();
      if (!ctx) return;
      notes.forEach((f, idx) => {
        const t0 = ctx.currentTime + idx * 0.075;
        const env = ctx.createGain();
        env.gain.setValueAtTime(0.0001, t0);
        env.gain.linearRampToValueAtTime(0.032, t0 + 0.01);
        env.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.95);
        const osc = ctx.createOscillator();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(f, t0);
        osc.connect(env);
        env.connect(this.musicDuckBus);
        if (this.reverbBus) env.connect(this.reverbBus);
        osc.start(t0);
        osc.stop(t0 + 1.0);
      });
    }

    _voiceCelesta(freq) {
      const ctx = this._ensure();
      if (!ctx) return;
      const t0 = ctx.currentTime;
      const env = ctx.createGain();
      env.gain.setValueAtTime(0.0001, t0);
      env.gain.linearRampToValueAtTime(0.022, t0 + 0.008);
      env.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.85);
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, t0);
      osc.connect(env);
      env.connect(this.musicDuckBus);
      if (this.reverbBus) env.connect(this.reverbBus);
      osc.start(t0);
      osc.stop(t0 + 0.9);
    }

    _tickOverworldOrchestra() {
      const s = this.bgmStep;
      const bar = Math.floor(s / 4);
      const beatInBar = s % 4;
      const stepSec = OVERWORLD_ORCH.stepMs / 1000;

      // 1. Sweeping Legato Strings + Shimmering Concert Harp arpeggio on each bar's downbeat
      if (beatInBar === 0) {
        this._voiceLegatoStrings(OVERWORLD_ORCH.stringChords[bar], stepSec * 4.05);
        this._voiceConcertHarp(OVERWORLD_ORCH.harpArps[bar]);
      }
      // 2. Expressive Solo Oboe (Bars 1-4)
      for (const [at, freq, len] of OVERWORLD_ORCH.oboe) {
        if (at === s) this._voiceOboe(freq, stepSec * len * 0.96);
      }
      // 3. Warm French Horn response (Bars 5-8)
      for (const [at, freq, len] of OVERWORLD_ORCH.horn) {
        if (at === s) this._voiceFrenchHorn(freq, stepSec * len * 0.96);
      }
      // 4. Delicate Celesta sparkles
      for (const [at, freq] of OVERWORLD_ORCH.celesta) {
        if (at === s) this._voiceCelesta(freq);
      }
      this.bgmStep = (s + 1) % OVERWORLD_ORCH.totalSteps;
    }

    // ---- 6-Voice PS1 Fairytale Forest Dungeon Voices ----

    _voiceMarimba(freq) {
      const ctx = this._ensure();
      if (!ctx) return;
      const t0 = ctx.currentTime;
      const env = ctx.createGain();
      env.gain.setValueAtTime(0.0001, t0);
      env.gain.linearRampToValueAtTime(0.056, t0 + 0.006);
      env.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.24);
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, t0);
      osc.connect(env);
      env.connect(this.musicDuckBus);
      if (this.reverbBus) env.connect(this.reverbBus);
      osc.start(t0);
      osc.stop(t0 + 0.26);

      // Woody marimba mallet 4th-harmonic transient click
      const clickEnv = ctx.createGain();
      clickEnv.gain.setValueAtTime(0.018, t0);
      clickEnv.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.045);
      const clickOsc = ctx.createOscillator();
      clickOsc.type = 'triangle';
      clickOsc.frequency.setValueAtTime(freq * 4.0, t0);
      clickOsc.connect(clickEnv);
      clickEnv.connect(this.musicDuckBus);
      clickOsc.start(t0);
      clickOsc.stop(t0 + 0.05);
    }

    _voiceClarinet(freq, dur) {
      const ctx = this._ensure();
      if (!ctx) return;
      const t0 = ctx.currentTime;
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(1320, t0);
      lp.Q.value = 1.6;
      const env = ctx.createGain();
      env.gain.setValueAtTime(0.0001, t0);
      env.gain.linearRampToValueAtTime(0.036, t0 + 0.03);
      env.gain.setValueAtTime(0.030, t0 + Math.max(0.04, dur * 0.72));
      env.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      const osc = ctx.createOscillator();
      osc.type = 'square'; // hollow odd-harmonic clarinet timbre
      osc.frequency.setValueAtTime(freq, t0);
      osc.connect(lp);
      lp.connect(env);
      env.connect(this.musicDuckBus);
      if (this.reverbBus) env.connect(this.reverbBus);
      osc.start(t0);
      osc.stop(t0 + dur + 0.03);
    }

    _voiceBassoon(freq, dur) {
      const ctx = this._ensure();
      if (!ctx) return;
      const t0 = ctx.currentTime;
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(490, t0);
      bp.Q.value = 2.0;
      const env = ctx.createGain();
      env.gain.setValueAtTime(0.0001, t0);
      env.gain.linearRampToValueAtTime(0.068, t0 + 0.035);
      env.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      const osc = ctx.createOscillator();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(freq, t0);
      osc.connect(bp);
      bp.connect(env);
      env.connect(this.musicDuckBus);
      if (this.reverbBus) env.connect(this.reverbBus);
      osc.start(t0);
      osc.stop(t0 + dur + 0.03);
    }

    _voiceWindChimes() {
      const notes = [1975.53, 2217.46, 2637.02, 2959.96];
      notes.forEach((f, idx) => {
        this._tone(f, 0.42, 'sine', 0.011, null, idx * 0.055, 'music');
      });
    }

    _voiceHandPerc(step) {
      const ctx = this._ensure();
      if (!ctx) return;
      const t0 = ctx.currentTime;
      // Soft woodland hand-drum tap on beats 1 & 3 (steps % 4 === 0 or 2)
      if (step % 4 === 0 || step % 4 === 2) {
        const hi = step % 4 === 2;
        this._tone(hi ? 250 : 185, 0.09, 'sine', hi ? 0.036 : 0.048, hi ? 155 : 105, 0, 'music');
      }
      // Light tambourine jingle shake on off-beats (steps % 2 === 1)
      if (step % 2 === 1) {
        const bufLen = Math.floor((ctx.sampleRate || 44100) * 0.045);
        const buf = ctx.createBuffer(1, bufLen, ctx.sampleRate || 44100);
        const data = buf.getChannelData(0);
        for (let i = 0; i < bufLen; i++) {
          data[i] = (Math.random() * 2 - 1) * (1 - i / bufLen);
        }
        const src = ctx.createBufferSource();
        src.buffer = buf;
        const hp = ctx.createBiquadFilter();
        hp.type = 'highpass';
        hp.frequency.value = 6400;
        const g = ctx.createGain();
        g.gain.value = step % 4 === 3 ? 0.028 : 0.016;
        src.connect(hp);
        hp.connect(g);
        g.connect(this.musicDuckBus);
        src.start(t0);
      }
    }

    _tickForestDungeon() {
      const s = this.bgmStep;
      const stepSec = FOREST_DUNGEON.stepMs / 1000;

      // 1. Pizzicato Cello bassline
      for (const [at, freq] of FOREST_DUNGEON.cello) {
        if (at === s) this._voicePizzicato(freq);
      }
      // 2. Bouncy Wooden Marimba ostinato
      for (const [at, freq] of FOREST_DUNGEON.marimba) {
        if (at === s) this._voiceMarimba(freq);
      }
      // 3. Mischievous Clarinet melody
      for (const [at, freq, len] of FOREST_DUNGEON.clarinet) {
        if (at === s) this._voiceClarinet(freq, stepSec * len * 0.94);
      }
      // 4. Cheeky Bassoon answering phrase
      for (const [at, freq, len] of FOREST_DUNGEON.bassoon) {
        if (at === s) this._voiceBassoon(freq, stepSec * len * 0.94);
      }
      // 5. Shimmering Wind Chimes & Celesta
      if (FOREST_DUNGEON.chimes.includes(s)) this._voiceWindChimes();
      for (const [at, freq] of FOREST_DUNGEON.celesta) {
        if (at === s) this._voiceCelesta(freq);
      }
      // 6. Light Hand Percussion & Tambourine
      this._voiceHandPerc(s);

      this.bgmStep = (s + 1) % FOREST_DUNGEON.totalSteps;
    }

    // ---- 6-Voice 155 BPM Baroque-Folk Orchestral Boss Voices ----

    _voiceSoloViolin(freq, dur) {
      const ctx = this._ensure();
      if (!ctx) return;
      const t0 = ctx.currentTime;
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(2650, t0);
      lp.Q.value = 2.4;

      const env = ctx.createGain();
      env.gain.setValueAtTime(0.0001, t0);
      env.gain.linearRampToValueAtTime(0.044, t0 + 0.022);
      env.gain.setValueAtTime(0.036, t0 + Math.max(0.03, dur * 0.72));
      env.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);

      const osc = ctx.createOscillator();
      osc.type = this._modeWave('sawtooth', 'square');
      osc.frequency.setValueAtTime(freq, t0);
      osc.connect(lp);
      lp.connect(env);
      env.connect(this.musicDuckBus);
      if (this.reverbBus) env.connect(this.reverbBus);
      osc.start(t0);
      osc.stop(t0 + dur + 0.03);
    }

    _voiceHarpsichord(freq, delay = 0) {
      const ctx = this._ensure();
      if (!ctx) return;
      const t0 = ctx.currentTime + delay;
      const hp = ctx.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.value = 380;
      const env = ctx.createGain();
      env.gain.setValueAtTime(0.0001, t0);
      env.gain.linearRampToValueAtTime(0.030, t0 + 0.004);
      env.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.14);

      const osc = ctx.createOscillator();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(freq, t0);
      osc.connect(hp);
      hp.connect(env);
      env.connect(this.musicDuckBus);
      osc.start(t0);
      osc.stop(t0 + 0.16);
    }

    _voiceTimpani(freq) {
      const ctx = this._ensure();
      if (!ctx) return;
      const t0 = ctx.currentTime;
      const env = ctx.createGain();
      env.gain.setValueAtTime(0.0001, t0);
      env.gain.linearRampToValueAtTime(0.11, t0 + 0.008);
      env.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.34);
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq * 1.28, t0);
      osc.frequency.exponentialRampToValueAtTime(freq, t0 + 0.09);
      osc.connect(env);
      env.connect(this.musicDuckBus);
      if (this.reverbBus) env.connect(this.reverbBus);
      osc.start(t0);
      osc.stop(t0 + 0.36);
    }

    _voiceSnareHit(delay = 0, gainVal = 0.036) {
      const ctx = this._ensure();
      if (!ctx) return;
      const t0 = ctx.currentTime + delay;
      const bufLen = Math.floor((ctx.sampleRate || 44100) * 0.085);
      const buf = ctx.createBuffer(1, bufLen, ctx.sampleRate || 44100);
      const data = buf.getChannelData(0);
      for (let i = 0; i < bufLen; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / bufLen, 1.8);
      }
      const src = ctx.createBufferSource();
      src.buffer = buf;
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = 2100;
      bp.Q.value = 0.9;
      const g = ctx.createGain();
      g.gain.value = gainVal;
      src.connect(bp);
      bp.connect(g);
      g.connect(this.musicDuckBus);
      src.start(t0);
    }

    _voiceBrassFanfare(chord, dur) {
      const ctx = this._ensure();
      if (!ctx) return;
      const t0 = ctx.currentTime;
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(750, t0);
      lp.frequency.linearRampToValueAtTime(2200, t0 + 0.09);
      lp.frequency.exponentialRampToValueAtTime(980, t0 + dur);

      const env = ctx.createGain();
      env.gain.setValueAtTime(0.0001, t0);
      env.gain.linearRampToValueAtTime(0.034, t0 + 0.045);
      env.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);

      for (const f of chord.slice(0, 3)) {
        const osc = ctx.createOscillator();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(f * 2, t0);
        osc.connect(lp);
        osc.start(t0);
        osc.stop(t0 + dur + 0.04);
      }
      lp.connect(env);
      env.connect(this.musicDuckBus);
      if (this.reverbBus) env.connect(this.reverbBus);
    }

    _voiceChoirPad(chord, dur) {
      const ctx = this._ensure();
      if (!ctx) return;
      const t0 = ctx.currentTime;
      const formant = ctx.createBiquadFilter();
      formant.type = 'bandpass';
      formant.frequency.value = 860; // warm 'Ah' choir formant
      formant.Q.value = 1.4;

      const env = ctx.createGain();
      env.gain.setValueAtTime(0.0001, t0);
      env.gain.linearRampToValueAtTime(0.030, t0 + 0.22);
      env.gain.setValueAtTime(0.025, t0 + Math.max(0.26, dur * 0.75));
      env.gain.exponentialRampToValueAtTime(0.0001, t0 + dur + 0.1);

      for (const f of chord) {
        const osc = ctx.createOscillator();
        osc.type = this._modeWave('triangle', 'square');
        osc.frequency.setValueAtTime(f * 2, t0);
        osc.detune.value = this.soundtrackMode === 'original' ? 0 : (Math.random() - 0.5) * 8;
        osc.connect(formant);
        osc.start(t0);
        osc.stop(t0 + dur + 0.14);
      }
      formant.connect(env);
      env.connect(this.musicDuckBus);
      if (this.reverbBus) env.connect(this.reverbBus);
    }

    _tickBaroqueBoss() {
      const s = this.bgmStep;
      const bar = Math.floor(s / 4);
      const stepSec = BAROQUE_BOSS.stepMs / 1000;

      // 1. Soaring Choir Pads on every bar downbeat
      if (s % 4 === 0) {
        this._voiceChoirPad(BAROQUE_BOSS.choirChords[bar], stepSec * 4.0);
      }
      // 2. Heroic Brass Fanfare hits on dramatic downbeats
      if (BAROQUE_BOSS.brassHits.includes(s)) {
        this._voiceBrassFanfare(BAROQUE_BOSS.choirChords[bar], stepSec * 2.2);
      }
      // 3. Thunderous Timpani & Driving Snare + Baroque Snare Rolls
      for (const [at, freq] of BAROQUE_BOSS.timpani) {
        if (at === s) this._voiceTimpani(freq);
      }
      if (s % 4 === 2) {
        this._voiceSnareHit(0, 0.036);
      }
      if (BAROQUE_BOSS.snareRolls.includes(s)) {
        this._voiceSnareHit(0, 0.026);
        this._voiceSnareHit(stepSec * 0.33, 0.032);
        this._voiceSnareHit(stepSec * 0.66, 0.042);
      }
      // 4. Intricate 16th-note Harpsichord runs
      const runPair = BAROQUE_BOSS.harpsichordRuns[s];
      if (runPair) {
        this._voiceHarpsichord(runPair[0], 0);
        this._voiceHarpsichord(runPair[1], stepSec * 0.5);
      }
      // 5. Virtuosic Solo Violin rapid emotional arpeggios
      for (const [at, freq, len] of BAROQUE_BOSS.violin) {
        if (at === s) this._voiceSoloViolin(freq, stepSec * len * 0.94);
      }

      this.bgmStep = (s + 1) % BAROQUE_BOSS.totalSteps;
    }

    // ---- 5-Voice Bittersweet Storybook Ending Ballad Voices ----

    _voiceMusicBox(freq) {
      const ctx = this._ensure();
      if (!ctx) return;
      const t0 = ctx.currentTime;
      const env = ctx.createGain();
      env.gain.setValueAtTime(0.0001, t0);
      env.gain.linearRampToValueAtTime(0.024, t0 + 0.005);
      env.gain.exponentialRampToValueAtTime(0.0001, t0 + 1.35);
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq * 2.0, t0); // delicate high-register music box tines
      osc.connect(env);
      env.connect(this.musicDuckBus);
      if (this.reverbBus) env.connect(this.reverbBus);
      osc.start(t0);
      osc.stop(t0 + 1.4);

      // Subtle metallic music-box tine ping
      this._tone(freq * 6.0, 0.14, 'sine', 0.005, null, 0, 'music');
    }

    _voicePiano(freq, dur, gainPeak = 0.044) {
      const ctx = this._ensure();
      if (!ctx) return;
      const t0 = ctx.currentTime;
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(1950, t0);
      lp.frequency.exponentialRampToValueAtTime(520, t0 + Math.max(0.4, dur));
      const env = ctx.createGain();
      env.gain.setValueAtTime(0.0001, t0);
      env.gain.linearRampToValueAtTime(gainPeak, t0 + 0.012);
      env.gain.exponentialRampToValueAtTime(0.0001, t0 + Math.max(0.65, dur * 1.15));

      const osc = ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, t0);
      osc.connect(lp);
      lp.connect(env);
      env.connect(this.musicDuckBus);
      if (this.reverbBus) env.connect(this.reverbBus);
      osc.start(t0);
      osc.stop(t0 + Math.max(0.7, dur * 1.2));
    }

    _voiceMournfulViolin(freq, dur) {
      const ctx = this._ensure();
      if (!ctx) return;
      const t0 = ctx.currentTime;
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(1650, t0);
      lp.frequency.linearRampToValueAtTime(2150, t0 + dur * 0.45);
      lp.frequency.linearRampToValueAtTime(1350, t0 + dur);
      const env = ctx.createGain();
      env.gain.setValueAtTime(0.0001, t0);
      env.gain.linearRampToValueAtTime(0.036, t0 + 0.22); // tender slow bow swell
      env.gain.setValueAtTime(0.030, t0 + Math.max(0.28, dur * 0.72));
      env.gain.exponentialRampToValueAtTime(0.0001, t0 + dur + 0.14);

      const osc = ctx.createOscillator();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(freq, t0);
      osc.connect(lp);
      lp.connect(env);
      env.connect(this.musicDuckBus);
      if (this.reverbBus) env.connect(this.reverbBus);
      osc.start(t0);
      osc.stop(t0 + dur + 0.18);
    }

    _voiceCelloPad(freq, dur) {
      const ctx = this._ensure();
      if (!ctx) return;
      const t0 = ctx.currentTime;
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(640, t0);
      const env = ctx.createGain();
      env.gain.setValueAtTime(0.0001, t0);
      env.gain.linearRampToValueAtTime(0.048, t0 + 0.32);
      env.gain.setValueAtTime(0.040, t0 + Math.max(0.36, dur * 0.76));
      env.gain.exponentialRampToValueAtTime(0.0001, t0 + dur + 0.18);

      const osc = ctx.createOscillator();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(freq, t0);
      osc.connect(lp);
      lp.connect(env);
      env.connect(this.musicDuckBus);
      if (this.reverbBus) env.connect(this.reverbBus);
      osc.start(t0);
      osc.stop(t0 + dur + 0.22);
    }

    _tickEndingBallad() {
      const s = this.bgmStep;
      const phaseStep = s % 32;
      const bar = Math.floor(phaseStep / 4);
      const beatInBar = s % 4;
      const stepSec = ENDING_BALLAD.stepMs / 1000;
      const chord = ENDING_BALLAD.chords[bar];

      // 1. Intimate Solo Piano broken accompaniment on every beat
      this._voicePiano(chord[beatInBar % chord.length], stepSec * 2.2, s >= 32 ? 0.042 : 0.034);

      // 2. High-register Music Box & Tender Piano Melody
      for (const [at, freq, len] of ENDING_BALLAD.pianoMelody) {
        if (at === phaseStep) {
          this._voicePiano(freq, stepSec * len * 1.05, 0.046);
          if (s < 32 || beatInBar === 0) this._voiceMusicBox(freq);
        }
      }

      // 3. Mournful Solo Violin joins gently from Bar 5 (step 16+)
      for (const [at, freq, len] of ENDING_BALLAD.violinLine) {
        if (at === s) this._voiceMournfulViolin(freq, stepSec * len * 1.02);
      }

      // 4. Warm Cello Harmony & Gentle Acoustic Guitar Strumming swell in Bars 9-16 (step 32+)
      if (s >= 32) {
        if (beatInBar === 0) {
          this._voiceCelloPad(chord[0] * 0.5, stepSec * 4.1);
          chord.slice(1).forEach((f, idx) => this._voiceGuitar(f, stepSec * 2.6, idx * 0.045));
        } else if (beatInBar === 2) {
          this._voiceGuitar(chord[2], stepSec * 1.9, 0);
        }
      }

      this.bgmStep = (s + 1) % ENDING_BALLAD.totalSteps;
    }

    // ---- Procedural & External Asset Storybook BGM Sequencer with Smooth Crossfading ----

    _resolveExternalAudio(key) {
      const loader = root.LOM && root.LOM.Assets;
      return loader && typeof loader.getAudioUrl === 'function' ? loader.getAudioUrl(key) : null;
    }

    _tryExternalSfx(key) {
      const url = this._resolveExternalAudio(key);
      if (!url || this.muted || typeof Audio === 'undefined') return false;
      try {
        const el = new Audio(url);
        el.volume = Math.max(0, Math.min(1, this.masterVolume * this.sfxVolume));
        el.play().catch(() => {});
        return true;
      } catch {
        return false;
      }
    }

    _stopExternalBgm() {
      if (this._externalBgmEl) {
        try {
          this._externalBgmEl.pause();
          this._externalBgmEl.currentTime = 0;
        } catch {}
        this._externalBgmEl = null;
      }
    }

    _tickBiomeTrack(trackId) {
      const score = BiomeAudio && BiomeAudio.BIOME_TRACKS && BiomeAudio.BIOME_TRACKS[trackId];
      if (!score) return;
      const s = this.bgmStep;
      const bar = Math.floor(s / 4);
      const beatInBar = s % 4;
      const stepSec = score.stepMs / 1000;

      if (beatInBar === 0) {
        if (score.stringChords && score.stringChords[bar]) {
          this._voiceLegatoStrings(score.stringChords[bar], stepSec * 4.05);
        }
        if (score.choirChords && score.choirChords[bar]) {
          this._voiceChoirPad(score.choirChords[bar], stepSec * 4.0);
        }
        if (score.harpArps && score.harpArps[bar]) {
          this._voiceConcertHarp(score.harpArps[bar]);
        }
      }
      if (score.guitarArps && (beatInBar === 0 || beatInBar === 2) && score.guitarArps[bar]) {
        score.guitarArps[bar].forEach((f, idx) => this._voiceGuitar(f, stepSec * 1.9, idx * 0.025));
      }
      if (score.bass) {
        for (const [at, freq] of score.bass) {
          if (at === s) this._voicePizzicato(freq);
        }
      }
      if (score.marimba) {
        for (const [at, freq] of score.marimba) {
          if (at === s) this._voiceMarimba(freq);
        }
      }
      if (score.melody) {
        for (const [at, freq, len] of score.melody) {
          if (at === s) this._voiceFlute(freq, stepSec * len * 0.96);
        }
      }
      if (score.clarinet) {
        for (const [at, freq, len] of score.clarinet) {
          if (at === s) this._voiceClarinet(freq, stepSec * len * 0.94);
        }
      }
      if (score.bassoon) {
        for (const [at, freq, len] of score.bassoon) {
          if (at === s) this._voiceBassoon(freq, stepSec * len * 0.94);
        }
      }
      if (score.violin) {
        for (const [at, freq, len] of score.violin) {
          if (at === s) this._voiceMournfulViolin(freq, stepSec * len * 1.02);
        }
      }
      if (score.sparkles) {
        for (const [at, freq] of score.sparkles) {
          if (at === s) {
            if (score.musicBox && score.musicBox.includes(at)) this._voiceMusicBox(freq * 0.5);
            else this._voiceCelesta(freq);
          }
        }
      }
      if (score.perc) {
        this._voiceHandPerc(s);
      }
      this.bgmStep = (s + 1) % score.totalSteps;
    }

    _startBgmImmediate(target) {
      this._stopExternalBgm();
      if (this.bgmTimer) {
        clearInterval(this.bgmTimer);
        this.bgmTimer = null;
      }
      this.bgmMode = target;
      this.bgmStep = 0;

      // Optional drop-in BGM track (assets/audio/bgm_<mode>.ogg|.mp3) -> seamlessly supersedes synth
      const extUrl = this._resolveExternalAudio(`bgm_${target}`);
      if (extUrl && typeof Audio !== 'undefined') {
        try {
          const el = new Audio(extUrl);
          el.loop = true;
          this._externalBgmEl = el;
          this._syncExternalBgmGain();
          if (!this.muted) el.play().catch(() => {});
          return;
        } catch {
          this._externalBgmEl = null;
        }
      }

      if (typeof window === 'undefined' || typeof setInterval === 'undefined') return;

      if (target === 'town') {
        this.bgmTimer = setInterval(() => {
          if (this.muted || !this.ctx || this.ctx.state !== 'running') return;
          this._tickTownWaltz();
        }, TOWN_WALTZ.stepMs);
        return;
      }

      if (target === 'overworld') {
        this.bgmTimer = setInterval(() => {
          if (this.muted || !this.ctx || this.ctx.state !== 'running') return;
          this._tickOverworldOrchestra();
        }, OVERWORLD_ORCH.stepMs);
        return;
      }

      if (target === 'combat') {
        this.bgmTimer = setInterval(() => {
          if (this.muted || !this.ctx || this.ctx.state !== 'running') return;
          this._tickForestDungeon();
          if (this.combatIntensity >= 2 && this.bgmStep % 2 === 1 && this._voiceSnareHit) {
            this._voiceSnareHit(0, 0.032);
          }
        }, FOREST_DUNGEON.stepMs);
        return;
      }

      if (target === 'boss') {
        this.bgmTimer = setInterval(() => {
          if (this.muted || !this.ctx || this.ctx.state !== 'running') return;
          this._tickBaroqueBoss();
          if (this.combatIntensity >= 2 && this.bgmStep % 4 === 2 && this._voiceCelesta) {
            this._voiceCelesta(880);
          }
        }, BAROQUE_BOSS.stepMs);
        return;
      }

      if (target === 'ending') {
        this.bgmTimer = setInterval(() => {
          if (this.muted || !this.ctx || this.ctx.state !== 'running') return;
          this._tickEndingBallad();
        }, ENDING_BALLAD.stepMs);
        return;
      }

      if (target === 'finale') {
        const pat = BGM_PATTERNS.finale;
        this.bgmTimer = setInterval(() => {
          if (this.muted || !this.ctx || this.ctx.state !== 'running') return;
          const s = this.bgmStep;
          const note = pat.notes[s % pat.notes.length];
          const bass = pat.bass[Math.floor(s / 4) % pat.bass.length];
          if (s % 4 === 0) {
            this._voiceTimpani(bass * 0.5);
            this._voiceLegatoStrings([bass, bass * 1.25, bass * 1.5, bass * 2], 0.85);
            this._voiceConcertHarp([bass * 2, bass * 2.5, bass * 3, bass * 4]);
          }
          if (s % 2 === 0) this._voiceFrenchHorn(note * 0.5, 0.34);
          else this._voiceCelesta(note * 2);
          this._voiceSoloViolin(note, 0.22);
          this.bgmStep = (s + 1) % pat.notes.length;
        }, pat.tempoMs);
        return;
      }

      if (target === 'superboss') {
        const pat = BGM_PATTERNS.superboss;
        this.bgmTimer = setInterval(() => {
          if (this.muted || !this.ctx || this.ctx.state !== 'running') return;
          const s = this.bgmStep;
          const note = pat.notes[s % pat.notes.length];
          const bass = pat.bass[Math.floor(s / 4) % pat.bass.length];
          if (s % 4 === 0) {
            this._voiceTimpani(bass * 0.5);
            this._voiceChoirPad([bass, bass * 1.2, bass * 1.5], 0.72);
          }
          if (s % 2 === 1) this._voiceSnareHit(0, 0.032);
          this._voiceHarpsichord(note, 0);
          this._voiceHarpsichord(note * 0.75, 0.08);
          if (s % 2 === 0) this._voiceSoloViolin(note, 0.28);
          this.bgmStep = (s + 1) % pat.notes.length;
        }, pat.tempoMs);
        return;
      }

      if (BiomeAudio && BiomeAudio.BIOME_TRACKS && BiomeAudio.BIOME_TRACKS[target]) {
        const bScore = BiomeAudio.BIOME_TRACKS[target];
        this.bgmTimer = setInterval(() => {
          if (this.muted || !this.ctx || this.ctx.state !== 'running') return;
          this._tickBiomeTrack(target);
        }, bScore.stepMs);
        return;
      }

      const pat = BGM_PATTERNS[target];
      this.bgmTimer = setInterval(() => {
        if (this.muted || !this.ctx || this.ctx.state !== 'running') return;
        const note = pat.notes[this.bgmStep % pat.notes.length];
        this._tone(note, (pat.tempoMs / 1000) * 1.15, pat.wave, pat.gain, null, 0, 'music');
        if (this.bgmStep % 4 === 0) {
          const bassNote = pat.bass[Math.floor(this.bgmStep / 4) % pat.bass.length];
          this._tone(bassNote, (pat.tempoMs / 1000) * 2.4, 'sine', pat.gain * 0.85, null, 0, 'music');
        }
        this.bgmStep = (this.bgmStep + 1) % pat.notes.length;
      }, pat.tempoMs);
    }

    /**
     * Milestone 4: Dynamic BGM Crossfade across states:
     * 'overworld' (Map), 'town' (Home Hub Waltz), 'combat' (Dungeon), 'boss' (Boss Battle),
     * plus 'finale', 'superboss', 'ending'.
     */
    crossfadeBgm(mode = 'overworld', durationSec = 0.55) {
      const isBiomeTrack = Boolean(BiomeAudio && BiomeAudio.BIOME_TRACKS && BiomeAudio.BIOME_TRACKS[mode]);
      const target = mode === 'town' || mode === 'ending' || isBiomeTrack || BGM_PATTERNS[mode] ? mode : 'overworld';
      if (this.bgmMode === target && (this.bgmTimer || this._externalBgmEl)) return target;
      if (this._crossfadeTimer) {
        clearTimeout(this._crossfadeTimer);
        this._crossfadeTimer = null;
      }
      const hadActive = Boolean(this.bgmMode && (this.bgmTimer || this._externalBgmEl));
      if (!hadActive || !this.ctx || !this.musicCrossfadeBus || typeof setTimeout === 'undefined') {
        this._startBgmImmediate(target);
        if (this.ctx && this.musicCrossfadeBus) {
          const now = this.ctx.currentTime;
          this.musicCrossfadeBus.gain.cancelScheduledValues(now);
          this.musicCrossfadeBus.gain.setValueAtTime(0.02, now);
          this.musicCrossfadeBus.gain.linearRampToValueAtTime(1.0, now + Math.max(0.12, durationSec * 0.55));
        }
        return target;
      }

      const halfSec = Math.max(0.12, durationSec * 0.5);
      const now = this.ctx.currentTime;
      this.musicCrossfadeBus.gain.cancelScheduledValues(now);
      this.musicCrossfadeBus.gain.setValueAtTime(Math.max(0.01, this.musicCrossfadeBus.gain.value), now);
      this.musicCrossfadeBus.gain.linearRampToValueAtTime(0.005, now + halfSec);
      this.bgmMode = target;

      this._crossfadeTimer = setTimeout(() => {
        this._crossfadeTimer = null;
        this._startBgmImmediate(target);
        if (this.ctx && this.musicCrossfadeBus) {
          const t1 = this.ctx.currentTime;
          this.musicCrossfadeBus.gain.cancelScheduledValues(t1);
          this.musicCrossfadeBus.gain.setValueAtTime(0.005, t1);
          this.musicCrossfadeBus.gain.linearRampToValueAtTime(1.0, t1 + halfSec);
        }
      }, Math.round(halfSec * 1000));
      return target;
    }

    startBgm(mode = 'overworld') {
      return this.crossfadeBgm(mode, 0.55);
    }

    stopBgm() {
      if (this._crossfadeTimer) {
        clearTimeout(this._crossfadeTimer);
        this._crossfadeTimer = null;
      }
      if (this.bgmTimer) {
        clearInterval(this.bgmTimer);
        this.bgmTimer = null;
      }
      this._stopExternalBgm();
      this.bgmMode = null;
    }

    setMuted(flag, persist = true) {
      this.muted = Boolean(flag);
      if (this.masterBus) {
        this.masterBus.gain.value = this.muted ? 0 : this.masterVolume * this.masterVolume;
      }
      this._syncExternalBgmGain();
      if (!this.muted) {
        this._ensure();
        if (this._externalBgmEl) this._externalBgmEl.play().catch(() => {});
        if (this.ambienceId && this.ambienceEnabled) this.startAmbience(this.ambienceId);
      } else {
        if (this._externalBgmEl) {
          try { this._externalBgmEl.pause(); } catch {}
        }
        this._teardownAmbienceNodes();
      }
      if (persist) this.saveAudioSettings();
    }

    // ---- SFX Suite (with organic +/-4% pitch variation on repeated hits/slashes) ----

    playArtifactPlace() {
      [392, 493.88, 587.33, 783.99, 987.77].forEach((f, i) =>
        this._tone(f, 0.32, 'triangle', 0.11, null, i * 0.065)
      );
    }

    playSlash(heavy = false) {
      const jitter = 0.96 + Math.random() * 0.08;
      this._tone((heavy ? 240 : 420) * jitter, heavy ? 0.16 : 0.10, 'sawtooth', heavy ? 0.10 : 0.07, (heavy ? 90 : 180) * jitter);
    }

    playHit(heavy = false) {
      if (this._tryExternalSfx('sfx_hit')) return;
      const jitter = 0.96 + Math.random() * 0.08;
      if (heavy) {
        // Weighty Legend of Mana Heavy / Crit impact: low bass thump + resonant metallic crunch
        this._tone(155 * jitter, 0.16, 'sawtooth', 0.14, 58 * jitter);
        this._tone(580 * jitter, 0.12, 'square', 0.10, 140 * jitter, 0.01);
        this._tone(1046.5 * jitter, 0.16, 'triangle', 0.09, null, 0.03);
      } else {
        // Crisp, snappy Quick Attack cut
        this._tone(440 * jitter, 0.085, 'triangle', 0.09, 195 * jitter);
        this._tone(780 * jitter, 0.06, 'square', 0.055, 320 * jitter, 0.01);
      }
    }

    playParry() {
      if (this._tryExternalSfx('sfx_parry')) return;
      this._tone(880, 0.12, 'triangle', 0.13);
      this._tone(1318.5, 0.24, 'triangle', 0.13, null, 0.05);
    }

    playDash() {
      this._tone(520, 0.12, 'sine', 0.07, 260);
    }

    playBackflip() {
      this._tone(440, 0.09, 'sine', 0.08, 760);
      this._tone(660, 0.12, 'triangle', 0.07, 360, 0.05);
    }

    playJump() {
      this._tone(310, 0.13, 'sine', 0.08, 690);
    }

    playSpark() {
      if (this._tryExternalSfx('sfx_spark')) return;
      // Iconic Legend of Mana lightbulb Ability-Spark celebratory arpeggio!
      [659.25, 880.0, 1046.5, 1318.51, 1760.0, 2093.0].forEach((f, i) => {
        this._tone(f, 0.26, 'triangle', 0.12, null, i * 0.045);
        this._tone(f * 0.5, 0.22, 'sine', 0.07, null, i * 0.045);
      });
    }

    playSpecial() {
      [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) =>
        this._tone(f, 0.28, 'triangle', 0.13, null, i * 0.05)
      );
    }

    playInstrument(instId) {
      if (instId === 'harp') {
        [392, 493.88, 587.33, 783.99, 1174.66].forEach((f, i) => this._tone(f, 0.32, 'triangle', 0.11, null, i * 0.055));
      } else if (instId === 'flute') {
        [659.25, 783.99, 987.77, 1318.51].forEach((f, i) => this._tone(f, 0.22, 'sine', 0.10, null, i * 0.06));
      } else if (instId === 'drum') {
        this._tone(180, 0.22, 'sawtooth', 0.15, 62);
        [220, 329.63, 440].forEach((f, i) => this._tone(f, 0.18, 'square', 0.08, null, 0.05 + i * 0.05));
      } else if (instId === 'chime') {
        [587.33, 739.99, 880, 1174.66, 1479.98].forEach((f, i) => this._tone(f, 0.30, 'sine', 0.10, null, i * 0.045));
      } else if (instId === 'cello') {
        this._tone(130.81, 0.42, 'triangle', 0.13, 128.0);
        [130.81, 155.56, 196.0, 233.08, 311.13].forEach((f, i) => this._tone(f, 0.34, 'sawtooth', 0.075, null, i * 0.055));
      } else {
        [523.25, 659.25, 783.99, 659.25, 1046.5].forEach((f, i) => this._tone(f, 0.20, 'triangle', 0.11, null, i * 0.048));
      }
    }

    playInstrumentChord(instId, manaLevel = 0) {
      const im = typeof window !== 'undefined' && window.LOM && window.LOM.InstrumentMagic;
      if (!im || typeof im.getInstrumentChordSpec !== 'function') {
        this.playInstrument(instId);
        return;
      }
      const spec = im.getInstrumentChordSpec(instId, manaLevel);
      if (instId === 'drum') {
        this._tone(180, 0.22, 'sawtooth', 0.15, 62);
      } else if (instId === 'cello') {
        this._tone(130.81, 0.42, 'triangle', 0.12, 128.0);
      }
      spec.notes.forEach((freq, i) => {
        this._tone(freq, spec.duration, spec.wave, spec.shimmerGain, null, i * spec.stepDelay);
      });
    }

    playCard() {
      [587.33, 880, 1174.66].forEach((f, i) => this._tone(f, 0.22, 'triangle', 0.11, null, i * 0.05));
    }

    playBossRoar() {
      this._tone(190, 0.38, 'sawtooth', 0.15, 78);
      this._tone(285, 0.35, 'square', 0.09, 115, 0.06);
    }

    playCrystal(pitchStep = 0) {
      // Rising-pitch Legend of Mana XP Crystal / Lucre Coin chime (climbs bright pentatonic steps!)
      const pentatonic = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24];
      const clamped = Math.max(0, Math.min(pentatonic.length - 1, Math.floor(pitchStep || 0)));
      const ratio = Math.pow(2, pentatonic[clamped] / 12);
      this._tone(880 * ratio, 0.11, 'sine', 0.085);
      this._tone(1174.66 * ratio, 0.16, 'triangle', 0.08, null, 0.035);
    }

    playTemper() {
      this._tone(1240, 0.10, 'square', 0.09, 780);
      [587.33, 880, 1174.66].forEach((f, i) =>
        this._tone(f, 0.26, 'triangle', 0.10, null, 0.06 + i * 0.06)
      );
    }

    playEggHatch() {
      [440, 554.37, 659.25, 880, 1108.73, 1318.5].forEach((f, i) =>
        this._tone(f, 0.24, 'triangle', 0.11, null, i * 0.055)
      );
    }

    playHarvest() {
      [523.25, 659.25, 783.99, 1046.5].forEach((f, i) =>
        this._tone(f, 0.20, 'sine', 0.10, null, i * 0.05)
      );
    }

    playBuy() {
      this._tone(1174.66, 0.09, 'sine', 0.10);
      this._tone(1567.98, 0.18, 'triangle', 0.11, null, 0.05);
    }

    playGolemPunch() {
      this._tone(165, 0.18, 'sawtooth', 0.13, 58);
      this._tone(240, 0.12, 'square', 0.08, 95, 0.02);
    }

    playGolemLaser() {
      this._tone(960, 0.22, 'sine', 0.10, 440);
      this._tone(1440, 0.16, 'triangle', 0.07, 660, 0.02);
    }

    playBow() {
      this._tone(680, 0.09, 'triangle', 0.09, 310);
    }

    playStaff() {
      this._tone(740, 0.14, 'sine', 0.09, 1080);
      this._tone(1110, 0.12, 'triangle', 0.06, 880, 0.03);
    }

    playResonance() {
      [523.25, 659.25, 783.99, 987.77, 1318.51].forEach((f, i) =>
        this._tone(f, 0.30, 'triangle', 0.11, null, i * 0.06)
      );
    }

    playSwap() {
      this._tone(587.33, 0.07, 'sine', 0.08);
      this._tone(880.0, 0.10, 'triangle', 0.08, null, 0.04);
    }

    playUiClick() {
      this.playSwap();
    }

    playCoin() {
      this.playBuy();
    }

    playFanfare() {
      this.playVictory();
    }

    playBgm(mode) {
      this.startBgm(mode);
    }

    playRingOpen() {
      [659.25, 987.77, 1318.51].forEach((f, i) =>
        this._tone(f, 0.18, 'sine', 0.09, null, i * 0.04)
      );
    }

    playHeal() {
      [523.25, 659.25, 783.99, 1046.5].forEach((f, i) =>
        this._tone(f, 0.24, 'triangle', 0.10, null, i * 0.05)
      );
    }

    playColiseumStart() {
      [392.0, 523.25, 659.25, 783.99].forEach((f, i) =>
        this._tone(f, 0.28, 'sawtooth', 0.07, null, i * 0.07)
      );
    }

    playEvolve() {
      [523.25, 659.25, 783.99, 1046.5, 1318.51, 1567.98].forEach((f, i) =>
        this._tone(f, 0.32, 'triangle', 0.12, null, i * 0.065)
      );
    }

    playUniteArt() {
      [587.33, 739.99, 880.0, 1174.66, 1479.98].forEach((f, i) => {
        this._tone(f, 0.34, 'triangle', 0.13, null, i * 0.045);
        this._tone(f * 0.5, 0.34, 'sine', 0.09, null, i * 0.045);
      });
    }

    playSpiritCharm() {
      [880.0, 1046.5, 1318.51, 1567.98, 2093.0].forEach((f, i) =>
        this._tone(f, 0.28, 'sine', 0.09, null, i * 0.05)
      );
    }

    playTrophy() {
      [659.25, 783.99, 1046.5, 1318.51].forEach((f, i) =>
        this._tone(f, 0.30, 'triangle', 0.11, null, i * 0.06)
      );
    }

    playFloorClear() {
      [523.25, 659.25, 783.99, 1046.5, 1318.51].forEach((f, i) =>
        this._tone(f, 0.24, 'sine', 0.10, null, i * 0.045)
      );
    }

    playVictory() {
      [523.25, 659.25, 783.99, 1046.5, 987.77, 1046.5, 1318.5].forEach((f, i) =>
        this._tone(f, 0.30, 'triangle', 0.12, null, i * 0.09)
      );
    }

    /** Role-voiced chamber-orchestra fanfare for Story Guest Dual-Tech Unite Arts */
    playGuestUniteFanfare(role = 'support') {
      const chords = {
        support: [523.25, 659.25, 783.99, 1046.5, 1318.51],
        striker: [392.0, 493.88, 587.33, 783.99, 1174.66],
        guard:   [261.63, 392.0, 523.25, 659.25, 783.99],
        caster:  [587.33, 739.99, 880.0, 1174.66, 1479.98],
        tinker:  [440.0, 554.37, 659.25, 880.0, 1318.51],
      };
      const notes = chords[role] || chords.support;
      notes.forEach((f, i) => {
        this._tone(f, 0.38, 'triangle', 0.12, null, i * 0.048);
        this._tone(f * 0.5, 0.36, 'sine', 0.08, null, i * 0.048);
      });
    }

    /** Warm celesta-and-anvil harmonic chime for Forge Essence Energy Overcharge (40 / 70 / 100) */
    playOvercharge(threshold = 40) {
      const base = threshold >= 100 ? 659.25 : threshold >= 70 ? 587.33 : 523.25;
      const ratios = threshold >= 100 ? [1, 1.25, 1.5, 2.0, 2.5] : [1, 1.25, 1.5, 2.0];
      ratios.forEach((r, i) => {
        this._tone(base * r, 0.36, i === 0 ? 'triangle' : 'sine', 0.11, null, i * 0.055);
      });
    }

    /** Orchestral brass-like swell + elemental chime for Boss Phase II / III shifts */
    playBossPhaseShift(phase = 2, element = 'dark') {
      const rootMap = {
        fire: 220.0,
        water: 196.0,
        earth: 146.83,
        wind: 246.94,
        light: 293.66,
        dark: 164.81,
      };
      const root = rootMap[element] || 164.81;
      const wave = 'triangle';
      const mults = phase >= 3 ? [1, 1.2, 1.5, 2.0, 2.5] : [1, 1.2, 1.5, 2.0];
      this._tone(root * 0.5, 0.65, 'sine', 0.16, root * 0.38, 0);
      mults.forEach((m, i) => {
        this._tone(root * m, 0.42, wave, 0.11, null, 0.06 + i * 0.06);
      });
    }

    /** Whimsical woodwind/harp welcome cadence when recruiting or inviting a Story Guest */
    playGuestRecruit() {
      [523.25, 659.25, 783.99, 987.77, 1046.5].forEach((f, i) =>
        this._tone(f, 0.28, i % 2 === 0 ? 'triangle' : 'sine', 0.10, null, i * 0.055)
      );
    }

    /** Shimmering dimensional chime when entering or stabilizing a Shifting Mana Rift */
    playRiftWarp() {
      [293.66, 369.99, 440.0, 587.33, 880.0].forEach((f, i) => {
        this._tone(f, 0.34, i % 2 === 0 ? 'triangle' : 'sine', 0.11, f * 1.06, i * 0.048);
      });
    }

    /** Warm brass merchant bell & wooden chime for the Wandering Caravan */
    playCaravanBell() {
      [783.99, 1046.5, 1318.51].forEach((f, i) => {
        this._tone(f, 0.26, 'sine', 0.10, null, i * 0.065);
      });
      this._tone(523.25, 0.18, 'triangle', 0.08, null, 0.02);
    }

    /** Rising chamber-harp fifths swell for Elemental Ley-Line Surges */
    playLeyLineSurge() {
      [392.0, 587.33, 783.99, 1174.66, 1567.98].forEach((f, i) => {
        this._tone(f, 0.32, 'triangle', 0.10, null, i * 0.05);
      });
    }

    /** Crystalline lapidary click & harmonic shimmer when socketing a Jumi Star-Gem */
    playGemSocket() {
      [880.0, 1174.66, 1760.0].forEach((f, i) => {
        this._tone(f, 0.22, 'sine', 0.09, null, i * 0.04);
      });
    }

    /** Radiant prism arpeggio when fusing two Jumi Cores into a Mythic Star-Gem */
    playGemFuse() {
      [523.25, 659.25, 783.99, 1046.5, 1318.51, 1567.98, 2093.0].forEach((f, i) => {
        this._tone(f, 0.34, i % 2 === 0 ? 'triangle' : 'sine', 0.11, null, i * 0.045);
      });
    }

    /** Short crystalline resonance ping when a socketed Jumi Gem Proc fires in combat */
    playGemProc(element = 'light') {
      const rootMap = { fire: 783.99, water: 659.25, earth: 523.25, wind: 880.0, light: 1046.5, dark: 587.33 };
      const r = rootMap[element] || 880.0;
      this._tone(r, 0.18, 'sine', 0.09, r * 1.25, 0);
      this._tone(r * 1.5, 0.22, 'triangle', 0.07, null, 0.03);
    }

    /** Cozy Hearth simmering bubble & warm woodwind triad when cooking a dish */
    playKitchenSimmer() {
      [392.0, 493.88, 587.33, 783.99].forEach((f, i) => {
        this._tone(f, 0.22, 'triangle', 0.09, null, i * 0.055);
      });
    }

    /** Sparkling celesta fanfare when rolling a ★ Masterpiece dish */
    playMasterpieceChime() {
      [587.33, 739.99, 880.0, 1174.66, 1479.98, 1760.0].forEach((f, i) => {
        this._tone(f, 0.30, i % 2 === 0 ? 'triangle' : 'sine', 0.11, null, i * 0.045);
      });
    }

    /** Cheerful tavern bell & warm harp cadence when serving a Party Feast */
    playFeastServe() {
      [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
        this._tone(f, 0.28, 'sine', 0.10, null, i * 0.05);
      });
    }

    /** Mystical arbor footstep & leafy chime when advancing to a Mana Labyrinth node */
    playLabyrinthStep() {
      [440.0, 554.37, 659.25].forEach((f, i) => {
        this._tone(f, 0.20, 'triangle', 0.09, null, i * 0.045);
      });
    }

    /** Dark resonant tritone-to-fifth pulse when embracing a Cursed Relic at an Altar */
    playCurseAccept() {
      [220.0, 311.13, 329.63, 164.81].forEach((f, i) => {
        this._tone(f, 0.34, 'sawtooth', 0.07, f * 0.96, i * 0.06);
      });
    }

    /** Ascending Mana Tree harmonic bloom when upgrading permanent Astral Mastery */
    playAstralMastery() {
      [523.25, 659.25, 783.99, 1046.5, 1318.51, 1567.98].forEach((f, i) => {
        this._tone(f, 0.32, i % 2 === 0 ? 'triangle' : 'sine', 0.11, null, i * 0.05);
      });
    }

    /** Crisp blade-resonance chord when unlocking a Weapon Awakening node */
    playAwakeningUnlock() {
      [587.33, 739.99, 880.0, 1174.66].forEach((f, i) => {
        this._tone(f, 0.28, 'triangle', 0.11, null, i * 0.045);
      });
    }

    /** Dramatic soaring brass-chime flare when unleashing a Tier-3 Evolved 3rd-Hit Finisher */
    playAwakenedFinisher() {
      [659.25, 987.77, 1318.51, 1567.98].forEach((f, i) => {
        this._tone(f, 0.24, i === 0 ? 'sawtooth' : 'triangle', 0.09, f * 1.04, i * 0.03);
      });
    }

    /** Clean crystalline reset sweep when freely respeccing a Weapon Awakening Tree */
    playAwakeningRespec() {
      [880.0, 659.25, 523.25].forEach((f, i) => {
        this._tone(f, 0.18, 'sine', 0.08, null, i * 0.04);
      });
    }

    /** Resonant harp chime tone (Do / Mi / Sol / Si) for the 8-Spirit Resonance Sanctuary mini-game */
    playSanctuaryNote(noteIdx = 0) {
      const freqs = [523.25, 659.25, 783.99, 987.77];
      const f = freqs[((noteIdx % 4) + 4) % 4];
      this._tone(f, 0.34, 'triangle', 0.12);
      this._tone(f * 2, 0.24, 'sine', 0.06, null, 0.02);
    }

    /** Shimmering 8-Spirit choir arpeggio on Perfect Harmony resolution */
    playSanctuaryPerfect() {
      [523.25, 659.25, 783.99, 987.77, 1046.5, 1318.51].forEach((f, i) => {
        this._tone(f, 0.32, i % 2 === 0 ? 'triangle' : 'sine', 0.11, null, i * 0.045);
      });
    }

    /** Crisp golden coin-weaving chime for the Harmonic Loom */
    playSpiritWeave() {
      [659.25, 880.0, 1174.66, 1567.98].forEach((f, i) => {
        this._tone(f, 0.26, 'sine', 0.10, null, i * 0.05);
      });
    }

    /** Regal chamber-orchestra crown fanfare when claiming a Grandmaster Crown Milestone */
    playCrownMilestone() {
      [523.25, 659.25, 783.99, 1046.5, 1318.51, 1567.98, 2093.0].forEach((f, i) => {
        this._tone(f, 0.42, i % 2 === 0 ? 'triangle' : 'sine', 0.12, null, i * 0.055);
        if (i < 4) this._tone(f * 0.5, 0.38, 'sine', 0.08, null, i * 0.055);
      });
    }

    /** Deep hunting horn blast when launching a Guild Hall Boss Contract */
    playGuildHorn() {
      [196.0, 293.66, 392.0, 493.88, 587.33].forEach((f, i) => {
        this._tone(f, 0.42, i < 2 ? 'sawtooth' : 'triangle', 0.09, null, i * 0.075);
      });
    }

    /** Crisp wax-seal stamp chime for affix toggle or Quartermaster trade */
    playContractStamp() {
      this._tone(246.94, 0.12, 'triangle', 0.11, null, 0);
      this._tone(587.33, 0.18, 'sine', 0.09, null, 0.055);
    }

    /** Triumphant Guild Hunter Rank-Up fanfare */
    playHunterRankUp() {
      [392.0, 493.88, 587.33, 783.99, 987.77, 1174.66].forEach((f, i) => {
        this._tone(f, 0.36, i % 2 === 0 ? 'triangle' : 'sine', 0.11, null, i * 0.055);
      });
    }

    /** Playful sparkling chime when incubating & hatching a new Monster Egg */
    playEggHatch() {
      [440.0, 554.37, 659.25, 880.0, 1108.73].forEach((f, i) => {
        this._tone(f, 0.24, 'triangle', 0.10, null, i * 0.055);
      });
    }

    /** Radiant ascending arpeggio when a Monster evolves to Stage 2/3 */
    playPetEvolve() {
      [523.25, 659.25, 783.99, 1046.5, 1318.51, 1567.98].forEach((f, i) => {
        this._tone(f, 0.36, i % 2 === 0 ? 'triangle' : 'sine', 0.11, null, i * 0.05);
      });
    }

    /** Crisp brass arena bell when starting or winning a Pet Colosseum Cup */
    playColosseumBell() {
      [329.63, 493.88, 659.25, 987.77].forEach((f, i) => {
        this._tone(f, 0.34, 'triangle', 0.11, null, i * 0.06);
      });
    }

    /** Warm wooden carpentry knock & harp sparkle when crafting Home Estate furniture */
    playFurnitureCraft() {
      this._tone(196.0, 0.10, 'triangle', 0.12, null, 0);
      this._tone(392.0, 0.14, 'triangle', 0.10, null, 0.06);
      this._tone(587.33, 0.24, 'sine', 0.10, null, 0.12);
    }

    /** Cozy treehouse hearth chime when placing furnishings or claiming Daily Hospitality */
    playEstateChime() {
      [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
        this._tone(f, 0.28, 'sine', 0.10, null, i * 0.055);
      });
    }

    /** Mystical crystalline tarot flip chime when awakening or evolving an Arcana card */
    playArcanaAwaken() {
      [440.0, 587.33, 880.0, 1174.66].forEach((f, i) => {
        this._tone(f, 0.28, 'sine', 0.10, null, i * 0.05);
      });
    }

    /** Grand celestial chord when fusing a Secret Legend of Mana Major Arcana */
    playArcanaFuse() {
      [392.0, 523.25, 659.25, 783.99, 1046.5, 1318.51].forEach((f, i) => {
        this._tone(f, 0.38, i % 2 === 0 ? 'triangle' : 'sine', 0.11, null, i * 0.05);
      });
    }

    /** Shimmering flame-bell burst when a Major Arcana combat proc triggers */
    playArcanaProc() {
      [587.33, 880.0, 1174.66, 1760.0].forEach((f, i) => {
        this._tone(f, 0.26, 'triangle', 0.10, null, i * 0.04);
      });
    }

    /** Nautical brass airship horn when departing on a Horizon Voyage */
    playSkyHorn() {
      [220.0, 329.63, 440.0, 554.37].forEach((f, i) => {
        this._tone(f, 0.42, i === 0 ? 'sawtooth' : 'triangle', 0.09, null, i * 0.08);
      });
    }

    /** Booming broadside cannon salute for Sky-Barrage Boss Stagger */
    playSkyCannon() {
      this._tone(110.0, 0.24, 'sawtooth', 0.14, null, 0);
      this._tone(164.81, 0.20, 'triangle', 0.11, null, 0.05);
      this._tone(440.0, 0.22, 'sine', 0.09, null, 0.11);
    }

    /** Crisp shipyard ratchet chime when upgrading Hull / Sails / Cannons */
    playShipUpgrade() {
      [392.0, 523.25, 659.25, 783.99].forEach((f, i) => {
        this._tone(f, 0.24, 'triangle', 0.10, null, i * 0.05);
      });
    }

    /** Bubbling glass flask chime when brewing an Elixir */
    playElixirBrew() {
      [523.25, 698.46, 880.0, 1046.5].forEach((f, i) => {
        this._tone(f, 0.22, 'sine', 0.10, null, i * 0.045);
      });
    }

    /** Refreshing potion quaff chime when drinking a Combat Elixir mid-battle */
    playElixirDrink() {
      [440.0, 659.25, 987.77, 1318.51].forEach((f, i) => {
        this._tone(f, 0.24, 'triangle', 0.10, null, i * 0.04);
      });
    }

    /** Radiant golden chord when awakening a Mythic Relic to ★ / ★★ */
    playRelicAwaken() {
      [440.0, 554.37, 659.25, 880.0, 1108.73, 1318.51].forEach((f, i) => {
        this._tone(f, 0.36, i % 2 === 0 ? 'triangle' : 'sine', 0.11, null, i * 0.05);
      });
    }

    /** Cheerful village bell greeting when chatting or helping Hillside townfolk */
    playVillageChime() {
      [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
        this._tone(f, 0.24, 'triangle', 0.10, null, i * 0.05);
      });
    }

    /** Gentle storybook harp glissando when opening a Cactus or Crossroads replay in the Theater */
    playTheaterCurtain() {
      [392.0, 493.88, 587.33, 783.99, 987.77].forEach((f, i) => {
        this._tone(f, 0.30, 'sine', 0.09, null, i * 0.055);
      });
    }

    /** Plays the player's 8-step custom Concert Hall motif using the chosen Mana Instrument timbre */
    playConcertMotif(steps, waveType) {
      const freqs = [523.25, 587.33, 659.25, 783.99, 880.0];
      const wave = waveType || 'triangle';
      (Array.isArray(steps) ? steps : [0, 2, 3, 4]).forEach((noteIdx, i) => {
        if (typeof noteIdx === 'number' && noteIdx >= 0 && freqs[noteIdx]) {
          this._tone(freqs[noteIdx], 0.24, wave, 0.11, null, i * 0.13);
        }
      });
    }

    /** Grand standing-ovation arpeggio upon completing a Concert Hall Recital */
    playConcertOvation() {
      [523.25, 659.25, 783.99, 1046.5, 1318.51, 1567.98].forEach((f, i) => {
        this._tone(f, 0.36, i % 2 === 0 ? 'triangle' : 'sine', 0.11, null, i * 0.05);
      });
    }

    /** Radiant celestial anvil fanfare when forging a Legendary Named Weapon */
    playStarForge() {
      [392.0, 587.33, 783.99, 1046.5, 1318.51, 1567.98, 2093.0].forEach((f, i) => {
        this._tone(f, 0.42, i % 2 === 0 ? 'triangle' : 'sine', 0.12, null, i * 0.05);
      });
    }

    /** Starlight resonance bell when Star-Infusing a Legendary Weapon (★1->★2->★3) */
    playStarInfuse() {
      [587.33, 880.0, 1174.66, 1760.0].forEach((f, i) => {
        this._tone(f, 0.30, 'sine', 0.11, null, i * 0.05);
      });
    }

    /** Crisp victory trumpet fanfare when unlocking a Hall of Fame Mastery Title */
    playTitleUnlock() {
      [440.0, 554.37, 659.25, 880.0, 1108.73].forEach((f, i) => {
        this._tone(f, 0.34, 'triangle', 0.11, null, i * 0.055);
      });
    }

    /** Clean brass sparring bell when launching a Custom Boss Arena Sandbox drill */
    playSandboxBell() {
      this._tone(523.25, 0.22, 'triangle', 0.11, null, 0);
      this._tone(783.99, 0.30, 'sine', 0.10, null, 0.07);
    }

    /** Soft rippling water plop when casting a fishing line at the Pier */
    playFishingCast() {
      this._tone(392.0, 0.12, 'sine', 0.09, null, 0);
      this._tone(293.66, 0.16, 'sine', 0.08, null, 0.06);
      this._tone(523.25, 0.18, 'triangle', 0.07, null, 0.13);
    }

    /** Joyful watercolor chime arpeggio upon reeling in a river catch (extra sparkle for Perfect/Legendary) */
    playFishingCatch(isPerfect, isLegendary) {
      const notes = isLegendary
        ? [523.25, 659.25, 783.99, 1046.5, 1318.51, 1567.98]
        : isPerfect
          ? [523.25, 659.25, 783.99, 1046.5]
          : [440.0, 554.37, 659.25];
      notes.forEach((f, i) => {
        this._tone(f, 0.28, i % 2 === 0 ? 'triangle' : 'sine', 0.11, null, i * 0.055);
      });
    }

    /** Crisp parchment-seal chime when saving a Master Build Loadout Profile */
    playLoadoutSave() {
      this._tone(440.0, 0.16, 'triangle', 0.10, null, 0);
      this._tone(659.25, 0.24, 'sine', 0.10, null, 0.06);
    }

    /** Heroic armory equip chord when applying a Master Build Profile or Auto-Build Archetype */
    playLoadoutEquip() {
      [392.0, 523.25, 659.25, 783.99].forEach((f, i) => {
        this._tone(f, 0.26, i % 2 === 0 ? 'triangle' : 'sine', 0.11, null, i * 0.045);
      });
    }

    /** Cheerful lantern chime when visiting a Festival Booth or shifting Seasons */
    playFestivalBell() {
      [587.33, 783.99, 1046.5].forEach((f, i) => {
        this._tone(f, 0.28, 'sine', 0.10, null, i * 0.06);
      });
    }

    /** Celebratory seasonal fanfare when stamping the 4-Season Stamp Card & activating a Blessing */
    playSeasonStamp() {
      [523.25, 659.25, 783.99, 1046.5, 1318.51].forEach((f, i) => {
        this._tone(f, 0.34, i % 2 === 0 ? 'triangle' : 'sine', 0.11, null, i * 0.055);
      });
    }

    static getCueList() {
      return ['playGuestUniteFanfare', 'playOvercharge', 'playBossPhaseShift', 'playGuestRecruit'];
    }

    static getWorldEventCueList() {
      return ['playRiftWarp', 'playCaravanBell', 'playLeyLineSurge'];
    }

    static getJumiCueList() {
      return ['playGemSocket', 'playGemFuse', 'playGemProc'];
    }

    static getKitchenCueList() {
      return ['playKitchenSimmer', 'playMasterpieceChime', 'playFeastServe'];
    }

    static getLabyrinthCueList() {
      return ['playLabyrinthStep', 'playCurseAccept', 'playAstralMastery'];
    }

    static getAwakeningCueList() {
      return ['playAwakeningUnlock', 'playAwakenedFinisher', 'playAwakeningRespec'];
    }

    static getSanctuaryCueList() {
      return ['playSanctuaryNote', 'playSanctuaryPerfect', 'playSpiritWeave'];
    }

    static getAlmanacCueList() {
      return ['playCrownMilestone'];
    }

    static getGuildCueList() {
      return ['playGuildHorn', 'playContractStamp', 'playHunterRankUp'];
    }

    static getPetColosseumCueList() {
      return ['playEggHatch', 'playPetEvolve', 'playColosseumBell'];
    }

    static getEstateCueList() {
      return ['playFurnitureCraft', 'playEstateChime'];
    }

    static getArcanaCueList() {
      return ['playArcanaAwaken', 'playArcanaFuse', 'playArcanaProc'];
    }

    static getSkyshipCueList() {
      return ['playSkyHorn', 'playSkyCannon', 'playShipUpgrade'];
    }

    static getAlchemyCueList() {
      return ['playElixirBrew', 'playElixirDrink', 'playRelicAwaken'];
    }

    static getVillageCueList() {
      return ['playVillageChime', 'playTheaterCurtain'];
    }

    static getConcertCueList() {
      return ['playConcertMotif', 'playConcertOvation'];
    }

    static getStarForgeCueList() {
      return ['playStarForge', 'playStarInfuse'];
    }

    static getHallOfFameCueList() {
      return ['playTitleUnlock', 'playSandboxBell'];
    }

    static getFishingCueList() {
      return ['playFishingCast', 'playFishingCatch'];
    }

    static getBuildLoadoutCueList() {
      return ['playLoadoutSave', 'playLoadoutEquip'];
    }

    static getFestivalCueList() {
      return ['playFestivalBell', 'playSeasonStamp'];
    }
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { StorybookAudio, BGM_PATTERNS, TOWN_WALTZ, OVERWORLD_ORCH, FOREST_DUNGEON, BAROQUE_BOSS, ENDING_BALLAD };
  } else {
    root.LOM = root.LOM || {};
    root.LOM.StorybookAudio = StorybookAudio;
  }
})(typeof window !== 'undefined' ? window : globalThis);
