---
description: Repository invariants and workflow guardrails for Fa'Diel Chronicles.
---

# Fa'Diel Chronicles — Repository Guidelines

## Architecture
- **Zero-build vanilla JS + HTML5 Canvas + WebAudio** (`file://` and HTTP compatible).
- Every module uses the UMD/IIFE wrapper `(function (root) { ... })(typeof window !== 'undefined' ? window : globalThis);` and registers on `root.LOM.*` / `module.exports`.

## Critical Invariants
1. **Save Schema (`SAVE_SCHEMA_VERSION = 7`)**: Backfill new state fields in both `src/data/save_schema.js` (`deserializeGameState`) and `src/data/land_make.js` (`createInitialGameState`).
2. **Dual-register every new JS module** in dependency order in BOTH:
   - `index.html` (`<script src="src/...js?v=..."></script>` before callers)
   - `tests/verify_fadiel.mjs` (VM loader array)
3. **36-Artifact / 100-Quest / 20-Boss Parity**: Every Artifact must have entries in `Schemas.ARTIFACTS`, `Schemas.ARTIFACT_SPIRIT_PROFILES` (base + saga + `saga_epilogue.js`), and `BiomeAudio.LAND_BIOME_MAP` (`src/data/biome_audio.js`). Every playable Land (35/35) requires a 2-choice `STORYBOOK_EVENTS` entry, every Quest (100/100) requires a `CACTUS_POEMS` entry, and every Boss (20/20) requires an existing portrait file.
4. **Audio Settings & Continuity**: Persist audio/QoL flags (`masterVolume`, `musicVolume`, `sfxVolume`, `muted`, `soundtrackMode`, `noEncounters`, `ambienceEnabled`) in `fadiel_audio_settings_v1` via `StorybookAudio.getAudioSettings()`. Switching `soundtrackMode` (`rearranged` ↔ `original`) must never reset `this.bgmStep` or stop `this.bgmTimer`—crossfade gently on the same measure.
5. **HUD & Gamepad Layering**:
   - Top-right badges in `src/engine/renderer.js` share space below the main plaque (`weather` pill → `storyGuest` plaque → status badges). Always derive vertical offsets from active upper plaques (`78 + (combat.weather ? 26 : 0) + (combat.storyGuest ? 48 : 0)`).
   - New modal overlays launchable from Pause/Home must be checked in `gamepad_ui.js` (`layer === 'pause'` / focus container lookup) before falling back to `#pause-settings-modal`, plus handled in `main.js` `Escape` keydown and `getActiveLayer()`.

## Verification Commands
- `npm run audit && npm test`
