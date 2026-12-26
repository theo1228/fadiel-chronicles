(function (root) {
  'use strict';

  /**
   * Chamber Audio Mixer Studio & Custom Sanctuary Soundscapes
   * Pure zero-build UMD/IIFE module powering:
   *  - Complete 15-Track Chamber Orchestra BGM catalog
   *  - Complete 10-Bed Procedural Biome Ambience catalog (+ 'none')
   *  - 4 Curated Sanctuary Preset Soundscapes
   *  - 3 Persisted Custom Soundscape Slots (`localStorage` key `fadiel_soundscapes_v1`)
   *  - Live soundscape application helper (`applySoundscapeToAudio`) preserving
   *    exact measure continuity (`bgmStep`) when switching Rearranged <-> Original!
   */

  const STORAGE_KEY = 'fadiel_soundscapes_v1';
  const SLOT_IDS = ['soundscape_1', 'soundscape_2', 'soundscape_3'];

  const BGM_TRACKS = [
    { id: 'town',              icon: '🪗', name: 'Hillside Village 3/4 Waltz',    group: 'Classic' },
    { id: 'overworld',         icon: '🗺', name: 'Overworld Orchestra',           group: 'Classic' },
    { id: 'combat',            icon: '🗡', name: 'Classic Dungeon Theme',         group: 'Classic' },
    { id: 'biome_forest',      icon: '🌿', name: 'Whispering Forest Pastoral',    group: 'Biome' },
    { id: 'biome_desert',      icon: '🏜', name: 'Desert Mirage Groove',          group: 'Biome' },
    { id: 'biome_snow',        icon: '❄',  name: 'Fieg Snowfields Serenade',      group: 'Biome' },
    { id: 'biome_beach',       icon: '🐚', name: 'Madora Beach Tide Flute',       group: 'Biome' },
    { id: 'biome_mines',       icon: '💎', name: 'Crystal Mines Marimba',         group: 'Biome' },
    { id: 'biome_clockwork',   icon: '⚙',  name: 'Clockwork Junkyard Box',        group: 'Biome' },
    { id: 'biome_underworld',  icon: '🕯', name: 'Underworld & Crater Nocturne',  group: 'Biome' },
    { id: 'biome_observatory', icon: '🌙', name: 'Starlight Observatory Choir',   group: 'Biome' },
    { id: 'boss',              icon: '👑', name: 'Baroque-Folk Boss Showdown',    group: 'Climax' },
    { id: 'finale',            icon: '🌳', name: 'Sanctuary of Mana Finale',      group: 'Climax' },
    { id: 'superboss',         icon: '🌟', name: 'Jumi Starlight Superboss',      group: 'Climax' },
    { id: 'ending',            icon: '🎹', name: 'Storybook Ending Ballad',       group: 'Classic' },
  ];

  const TRACK_BY_ID = Object.fromEntries(BGM_TRACKS.map((t) => [t.id, t]));

  const AMBIENCE_BEDS = [
    { id: 'none',              icon: '🔇', name: 'No Ambience (Pure Music)' },
    { id: 'town_hearth',       icon: '🔥', name: 'Treehouse Hearth Crackle' },
    { id: 'forest_birds',      icon: '🐦', name: 'Whispering Forest Songbirds' },
    { id: 'ocean_surf',        icon: '🌊', name: 'Polpota Ocean Surf' },
    { id: 'snow_breeze',       icon: '🌨', name: 'Alpine Snowfield Breeze' },
    { id: 'desert_wind',       icon: '🏜', name: 'Duma Canyon Desert Wind' },
    { id: 'cave_drips',        icon: '💧', name: 'Crystal Cavern Echo Drips' },
    { id: 'astral_hum',        icon: '✨', name: 'Astral Observatory Hum' },
    { id: 'sanctuary_chime',   icon: '🔔', name: 'Mana Sanctuary Wind Chimes' },
    { id: 'underworld_embers', icon: '🌋', name: 'Underworld Glowing Embers' },
    { id: 'clockwork_gears',   icon: '⚙',  name: 'Junkyard Clockwork Gears' },
  ];

  const AMBIENCE_BY_ID = Object.fromEntries(AMBIENCE_BEDS.map((a) => [a.id, a]));

  const CURATED_PRESETS = [
    {
      id: 'preset_hearth',
      name: 'Cozy Treehouse Hearth',
      icon: '🏡',
      trackId: 'town',
      ambienceId: 'town_hearth',
      ostMode: 'rearranged',
      desc: 'Warm 3/4 Hillside Village waltz layered over gentle hearth crackle.',
    },
    {
      id: 'preset_starlight',
      name: 'Starlight Observatory Study',
      icon: '🌙',
      trackId: 'biome_observatory',
      ambienceId: 'astral_hum',
      ostMode: 'rearranged',
      desc: 'Luminous choir & music box floating on a serene astral shimmer.',
    },
    {
      id: 'preset_harbor',
      name: 'Polpota Harbor Breeze',
      icon: '🐚',
      trackId: 'biome_beach',
      ambienceId: 'ocean_surf',
      ostMode: 'rearranged',
      desc: 'Sunlit guitar & tide flute paired with rolling Polpota ocean surf.',
    },
    {
      id: 'preset_retro_forge',
      name: '1999 PS1 Forge Anvil',
      icon: '🕹',
      trackId: 'biome_clockwork',
      ambienceId: 'underworld_embers',
      ostMode: 'original',
      desc: 'Nostalgic 1999 retro synth clockwork groove over glowing forge embers.',
    },
  ];

  const PRESET_BY_ID = Object.fromEntries(CURATED_PRESETS.map((p) => [p.id, p]));

  function normalizeMix(mix) {
    const m = mix || {};
    const trackId = TRACK_BY_ID[m.trackId] ? m.trackId : 'town';
    const ambienceId = AMBIENCE_BY_ID[m.ambienceId] ? m.ambienceId : 'town_hearth';
    const ostMode = m.ostMode === 'original' ? 'original' : 'rearranged';
    return { trackId, ambienceId, ostMode };
  }

  function loadCustomSoundscapes(storage) {
    const out = { soundscape_1: null, soundscape_2: null, soundscape_3: null };
    try {
      const store = storage || (typeof localStorage !== 'undefined' ? localStorage : null);
      if (!store || typeof store.getItem !== 'function') return out;
      const raw = store.getItem(STORAGE_KEY);
      if (!raw) return out;
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object') return out;
      for (const sid of SLOT_IDS) {
        const entry = parsed[sid];
        if (entry && typeof entry === 'object' && TRACK_BY_ID[entry.trackId]) {
          const norm = normalizeMix(entry);
          out[sid] = {
            id: sid,
            name: String(entry.name || `Sanctuary Mix #${sid.slice(-1)}`).slice(0, 28),
            trackId: norm.trackId,
            ambienceId: norm.ambienceId,
            ostMode: norm.ostMode,
            savedAt: entry.savedAt || null,
          };
        }
      }
    } catch (_) {
      // Safe fallback
    }
    return out;
  }

  function _persistSoundscapes(slots, storage) {
    try {
      const store = storage || (typeof localStorage !== 'undefined' ? localStorage : null);
      if (store && typeof store.setItem === 'function') {
        store.setItem(STORAGE_KEY, JSON.stringify(slots));
      }
    } catch (_) {
      // Ignore quota/sandbox errors
    }
  }

  function saveCustomSoundscape(slotId, mix, name, storage) {
    if (!SLOT_IDS.includes(slotId)) return { ok: false, reason: 'Invalid Soundscape slot.' };
    const slots = loadCustomSoundscapes(storage);
    const norm = normalizeMix(mix);
    const track = TRACK_BY_ID[norm.trackId];
    const label = typeof name === 'string' && name.trim()
      ? name.trim().slice(0, 28)
      : `${track.icon} ${track.name.split(' ')[0]} Mix`;
    slots[slotId] = {
      id: slotId,
      name: label,
      trackId: norm.trackId,
      ambienceId: norm.ambienceId,
      ostMode: norm.ostMode,
      savedAt: new Date().toISOString(),
    };
    _persistSoundscapes(slots, storage);
    return { ok: true, slotId, soundscape: slots[slotId], slots };
  }

  function clearCustomSoundscape(slotId, storage) {
    if (!SLOT_IDS.includes(slotId)) return { ok: false, reason: 'Invalid Soundscape slot.' };
    const slots = loadCustomSoundscapes(storage);
    slots[slotId] = null;
    _persistSoundscapes(slots, storage);
    return { ok: true, slotId, slots };
  }

  /**
   * Apply a soundscape mix to a live `StorybookAudio` instance.
   * Preserves exact measure continuity (`bgmStep`) when toggling Rearranged <-> Original
   * on the currently playing track!
   */
  function applySoundscapeToAudio(audio, mix) {
    const norm = normalizeMix(mix);
    if (!audio) return { ok: false, mix: norm };
    if (typeof audio.setMuted === 'function') audio.setMuted(false);

    // Switch OST mode without resetting bgmStep!
    if (typeof audio.setSoundtrackMode === 'function') {
      audio.setSoundtrackMode(norm.ostMode, true);
    }

    // Only call startBgm if changing tracks (or if not yet playing) so measure continuity stays intact
    if (audio.bgmMode !== norm.trackId && typeof audio.startBgm === 'function') {
      audio.startBgm(norm.trackId);
    }

    if (norm.ambienceId === 'none') {
      if (typeof audio.stopAmbience === 'function') audio.stopAmbience();
    } else {
      if (typeof audio.setAmbienceEnabled === 'function') audio.setAmbienceEnabled(true);
      if (typeof audio.startAmbience === 'function') audio.startAmbience(norm.ambienceId);
    }

    return { ok: true, mix: norm };
  }

  const AudioStudio = {
    STORAGE_KEY,
    SLOT_IDS,
    BGM_TRACKS,
    TRACK_BY_ID,
    AMBIENCE_BEDS,
    AMBIENCE_BY_ID,
    CURATED_PRESETS,
    PRESET_BY_ID,
    normalizeMix,
    loadCustomSoundscapes,
    saveCustomSoundscape,
    clearCustomSoundscape,
    applySoundscapeToAudio,
  };

  root.LOM = root.LOM || {};
  root.LOM.AudioStudio = AudioStudio;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = AudioStudio;
  }
})(typeof window !== 'undefined' ? window : globalThis);
