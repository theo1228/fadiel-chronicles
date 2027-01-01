/**
 * Full-Game Gamepad UI, Settings, Interactive Remapping, Controller-Family Glyphs & Haptic Engine.
 * Supports:
 *   - Persistent Settings (Stick Deadzone, Rumble ON/OFF, Switch/PS A<->B Confirm Swap, Combat Rebinds)
 *   - Conflict-Swapping Rebinding + Live Button Capture Mode + Live Pad Tester
 *   - Title Screen, Storybook Modals (Choices, Sliders, Scrollable Lists), 6x6 Overworld & Home Hub
 *   - Controller Family Auto-Glyphs (PlayStation, Nintendo, Xbox/Standard)
 *   - Analog Trigger Thresholds, Linux D-Pad Axis Fallback & Dual-Rumble Haptics
 */
(function (root) {
  'use strict';

  const SETTINGS_KEY = 'fadiel_gamepad_settings_v1';

  const DEFAULT_BINDINGS = {
    light: 0,      // A / Cross
    dash: 1,       // B / Circle
    heavy: 2,      // X / Square
    instrument: 3, // Y / Triangle
    guard: 4,      // LB / L1
    special: 5,    // RB / R1
    unite: 6,      // LT / L2
    overdrive: 7,  // RT / R2
    fruit: 8,      // Select / Share
    ring: 9,       // Start / Options
    cheer: 10,     // L3
    spiritCall: 11,// R3
  };

  const ACTION_LABELS = [
    { id: 'light',      label: '⚔ Light 3-Combo' },
    { id: 'heavy',      label: '💥 Heavy / Hold-Charge' },
    { id: 'dash',       label: '💨 Dash / Shadowstep' },
    { id: 'instrument', label: '🎵 Mana Instrument' },
    { id: 'guard',      label: '🛡 Guard & Parry' },
    { id: 'special',    label: '★ Special Technique' },
    { id: 'unite',      label: '🌟 Synchro Unite Art' },
    { id: 'overdrive',  label: '🔥 Mana Overdrive' },
    { id: 'cheer',      label: '🐾 Pet Cheer Surge' },
    { id: 'spiritCall', label: '✨ Elemental Spirit Call' },
    { id: 'fruit',      label: '🍇 Orchard Fruit Heal' },
    { id: 'ring',       label: '💍 Ring Menu (Pause)' },
  ];

  function createDefaultSettings() {
    return {
      deadzone: 0.24,
      rumbleEnabled: true,
      swapAB: false,
      glyphOverride: 'auto', // 'auto' | 'xbox' | 'playstation' | 'nintendo'
      bindings: Object.assign({}, DEFAULT_BINDINGS),
    };
  }

  function loadSettings() {
    const def = createDefaultSettings();
    try {
      if (typeof window === 'undefined' || !window.localStorage) return def;
      const raw = window.localStorage.getItem(SETTINGS_KEY);
      if (!raw) return def;
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object') return def;
      const dz = Number(parsed.deadzone);
      const gov = ['auto', 'xbox', 'playstation', 'nintendo'].includes(parsed.glyphOverride) ? parsed.glyphOverride : 'auto';
      return {
        deadzone: Number.isFinite(dz) ? Math.max(0.10, Math.min(0.55, dz)) : def.deadzone,
        rumbleEnabled: parsed.rumbleEnabled !== false,
        swapAB: Boolean(parsed.swapAB),
        glyphOverride: gov,
        bindings: Object.assign({}, DEFAULT_BINDINGS, parsed.bindings || {}),
      };
    } catch {
      return def;
    }
  }

  function saveSettings(settings) {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        window.localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
      }
    } catch {
      // Ignore storage restrictions
    }
  }

  /**
   * Rebind a combat action to a gamepad button index, swapping cleanly on conflict
   * so no two combat actions collide and no action is ever left unbound.
   */
  function rebindAction(settings, actionId, buttonIdx) {
    if (!settings || !settings.bindings || !(actionId in DEFAULT_BINDINGS)) {
      return { ok: false, reason: 'Unknown action.' };
    }
    const idx = Number(buttonIdx);
    if (!Number.isInteger(idx) || idx < 0 || idx > 15) {
      return { ok: false, reason: 'Invalid button index.' };
    }
    const prevIdx = settings.bindings[actionId];
    let swappedWith = null;
    for (const key of Object.keys(settings.bindings)) {
      if (key !== actionId && settings.bindings[key] === idx) {
        settings.bindings[key] = prevIdx;
        swappedWith = key;
        break;
      }
    }
    settings.bindings[actionId] = idx;
    saveSettings(settings);
    return { ok: true, actionId, buttonIdx: idx, swappedWith };
  }

  /**
   * True radial deadzone with smooth rescaling from deadzone edge to 1.0.
   */
  function applyRadialDeadzone(rawX, rawY, dead = 0.24, curve = 1.0) {
    const x = Number(rawX) || 0;
    const y = Number(rawY) || 0;
    if (dead < 0 || dead >= 1 || curve <= 0) return { x: 0, y: 0 };
    const mag = Math.hypot(x, y);
    if (mag <= dead) return { x: 0, y: 0 };
    const scaled = Math.min((mag - dead) / (1 - dead), 1);
    const outMag = Math.pow(scaled, curve);
    return {
      x: (x / mag) * outMag,
      y: (y / mag) * outMag,
    };
  }

  /** Detect controller glyph family from Web Gamepad API `id` string (Xbox checked FIRST!) */
  function detectControllerFamily(padId) {
    const id = String(padId || '').toLowerCase();
    if (/xbox|microsoft|xinput|045e/.test(id)) return 'xbox';
    if (/nintendo|switch|pro controller|joy-con|057e/.test(id)) return 'nintendo';
    if (/dualsense|dualshock|playstation|sony|054c|^wireless controller\b/.test(id)) return 'playstation';
    return 'xbox';
  }

  const GLYPHS = {
    xbox:        { 0: 'A', 1: 'B', 2: 'X', 3: 'Y', 4: 'LB', 5: 'RB', 6: 'LT', 7: 'RT', 8: 'Select', 9: 'Start', 10: 'L3', 11: 'R3', 12: 'D-Up', 13: 'D-Down', 14: 'D-Left', 15: 'D-Right' },
    playstation: { 0: '✕', 1: '○', 2: '□', 3: '△', 4: 'L1', 5: 'R1', 6: 'L2', 7: 'R2', 8: 'Share',  9: 'Options', 10: 'L3', 11: 'R3', 12: 'D-Up', 13: 'D-Down', 14: 'D-Left', 15: 'D-Right' },
    nintendo:    { 0: 'B', 1: 'A', 2: 'Y', 3: 'X', 4: 'L',  5: 'R',  6: 'ZL', 7: 'ZR', 8: '-',      9: '+',       10: 'LS', 11: 'RS', 12: 'D-Up', 13: 'D-Down', 14: 'D-Left', 15: 'D-Right' },
  };

  function getButtonLabel(family, idx) {
    const map = GLYPHS[family] || GLYPHS.xbox;
    return map[idx] || `Btn ${idx}`;
  }

  function getGlyphs(padId) {
    const fam = detectControllerFamily(padId);
    const m = GLYPHS[fam] || GLYPHS.xbox;
    return { a: m[0], b: m[1], x: m[2], y: m[3], lb: m[4], rb: m[5], lt: m[6], rt: m[7], select: m[8], start: m[9], l3: m[10], r3: m[11] };
  }

  /** Read button cleanly, including analog triggers (.value > 0.35) & non-standard Xbox Linux LT/RT axes */
  function readGamepadButton(gp, idx) {
    const btn = gp && gp.buttons && gp.buttons[idx];
    if (btn && (btn.pressed || (typeof btn.value === 'number' && btn.value > 0.35))) return true;
    if (gp && gp.mapping !== 'standard' && gp.axes) {
      if (idx === 6 && gp.axes.length > 2 && gp.axes[2] > 0.25) return true;
      if (idx === 7 && gp.axes.length > 5 && gp.axes[5] > 0.25) return true;
    }
    return false;
  }

  /** Read D-Pad with Linux/Chrome axes[6]/axes[7] fallback when digital buttons aren't mapped */
  function readGamepadDpad(gp) {
    if (!gp) return { x: 0, y: 0 };
    let x = (readGamepadButton(gp, 15) ? 1 : 0) - (readGamepadButton(gp, 14) ? 1 : 0);
    let y = (readGamepadButton(gp, 13) ? 1 : 0) - (readGamepadButton(gp, 12) ? 1 : 0);
    if (x === 0 && gp.axes && gp.axes.length >= 8 && Math.abs(gp.axes[6] || 0) > 0.5) {
      x = Math.sign(gp.axes[6]);
    }
    if (y === 0 && gp.axes && gp.axes.length >= 8 && Math.abs(gp.axes[7] || 0) > 0.5) {
      y = Math.sign(gp.axes[7]);
    }
    return { x, y };
  }

  /** Safe button snapshot array (works even if gp.buttons is a non-Array GamepadButtonList) */
  function snapshotButtons(gp) {
    const out = [];
    const len = gp && gp.buttons ? gp.buttons.length : 0;
    for (let i = 0; i < len; i++) {
      out.push(readGamepadButton(gp, i));
    }
    return out;
  }

  /** Safe Gamepad list reader that catches SecurityError on insecure origins (e.g. 0.0.0.0) */
  function safeGetGamepads() {
    if (typeof navigator === 'undefined' || typeof navigator.getGamepads !== 'function') {
      return { pads: [], error: 'Browser does not expose navigator.getGamepads().' };
    }
    try {
      const raw = navigator.getGamepads();
      const pads = [];
      if (raw) {
        for (let i = 0; i < raw.length; i++) {
          if (raw[i] && raw[i].connected !== false) pads.push(raw[i]);
        }
      }
      return { pads, error: null };
    } catch (err) {
      return { pads: [], error: String((err && err.message) || err) };
    }
  }
  function rumbleGamepad(gp, durationMs = 70, strong = 0.35, weak = 0.35) {
    try {
      const act = gp && gp.vibrationActuator;
      if (act && typeof act.playEffect === 'function') {
        act.playEffect('dual-rumble', {
          startDelay: 0,
          duration: durationMs,
          strongMagnitude: Math.max(0, Math.min(1, strong)),
          weakMagnitude: Math.max(0, Math.min(1, weak)),
        });
      }
    } catch {
      // Ignore browsers/pads without haptic support
    }
  }

  /**
   * Geometric 2D spatial focus neighbor search (Up/Down/Left/Right) with cross-axis overlap preference.
   * Uses edge-to-edge perpendicular gap (0 when overlapping!) so wide/narrow buttons stacked in grids
   * or flex-wrap rows always step directly up/down without skipping sideways.
   */
  function findSpatialNeighbor(curRect, candidates, dx, dy) {
    if (!curRect || !Array.isArray(candidates) || candidates.length === 0) return null;
    const cx = curRect.left + curRect.width / 2;
    const cy = curRect.top + curRect.height / 2;
    let best = null;
    let bestScore = Infinity;

    for (const c of candidates) {
      const r = c.rect;
      if (!r || r.width <= 0 || r.height <= 0) continue;
      const tx = r.left + r.width / 2;
      const ty = r.top + r.height / 2;
      const vx = tx - cx;
      const vy = ty - cy;
      const primary = vx * dx + vy * dy;
      if (primary <= 4) continue;

      let crossGap = 0;
      if (dy !== 0) {
        // Horizontal interval gap between curRect and candidate rect (0 if horizontally overlapping!)
        if (r.right < curRect.left) crossGap = curRect.left - r.right;
        else if (r.left > curRect.right) crossGap = r.left - curRect.right;
        else crossGap = Math.abs(vx) * 0.15;
      } else {
        // Vertical interval gap between curRect and candidate rect (0 if on the same row!)
        if (r.bottom < curRect.top) crossGap = curRect.top - r.bottom;
        else if (r.top > curRect.bottom) crossGap = r.top - curRect.bottom;
        else crossGap = Math.abs(vy) * 0.15;
      }

      const score = primary + crossGap * 3.4;
      if (score < bestScore) {
        bestScore = score;
        best = c.el;
      }
    }
    return best;
  }

  function isElementVisible(node) {
    if (!node || !node.isConnected) return false;
    if (node.disabled) return false;
    if (node.classList && node.classList.contains('hidden')) return false;
    const r = node.getBoundingClientRect();
    return r.width > 0 && r.height > 0;
  }

  class GamepadMenuController {
    constructor(opts) {
      this.opts = opts || {};
      this.settings = loadSettings();
      this.connected = false;
      this.activeGamepadMode = false;
      this.lastInputDevice = 'keyboard';
      this.family = 'xbox';
      this.headerFocusActive = false;
      this.captureCallback = null;
      this.focusedEl = null;
      this.focusedKey = null;
      this.lastLayer = null;
      this.prevButtons = [];
      this.prevDir = { dx: 0, dy: 0 };
      this.repeatTimer = 0;
      this.lockoutUntil = 0;
      this.lastTs = 0;
      this.rafId = null;
      this.apiError = null;
      this.lastError = null;

      this._onConnect = this._onConnect.bind(this);
      this._onDisconnect = this._onDisconnect.bind(this);
      this._onMouseDown = this._onMouseDown.bind(this);
      this._onKeyDown = this._onKeyDown.bind(this);
      this._tick = this._tick.bind(this);
    }

    setLastInputDevice(device) {
      const next = device === 'gamepad' ? 'gamepad' : 'keyboard';
      if (this.lastInputDevice !== next) {
        this.lastInputDevice = next;
        if (this.opts.onInputDeviceChanged) {
          this.opts.onInputDeviceChanged(next, this.family);
        }
      }
    }

    start() {
      if (typeof window === 'undefined') return;
      window.addEventListener('gamepadconnected', this._onConnect);
      window.addEventListener('gamepaddisconnected', this._onDisconnect);
      window.addEventListener('mousedown', this._onMouseDown, { passive: true });
      window.addEventListener('keydown', this._onKeyDown, { passive: true });
      this.lastTs = performance.now();
      this.rafId = requestAnimationFrame(this._tick);
    }

    stop() {
      if (this.rafId) cancelAnimationFrame(this.rafId);
      this.rafId = null;
      if (typeof window !== 'undefined') {
        window.removeEventListener('gamepadconnected', this._onConnect);
        window.removeEventListener('gamepaddisconnected', this._onDisconnect);
        window.removeEventListener('mousedown', this._onMouseDown);
        window.removeEventListener('keydown', this._onKeyDown);
      }
    }

    suppressBriefly(ms = 220) {
      this.lockoutUntil = (typeof performance !== 'undefined' ? performance.now() : Date.now()) + ms;
    }

    /** Enter one-shot capture mode to bind the next pressed button index */
    captureNextButton(cb) {
      this.captureCallback = typeof cb === 'function' ? cb : null;
      this.suppressBriefly(180);
    }

    cancelCapture() {
      this.captureCallback = null;
    }

    getConfirmButtonIdx() {
      return this.settings.swapAB ? 1 : 0;
    }

    getCancelButtonIdx() {
      return this.settings.swapAB ? 0 : 1;
    }

    rumble(durationMs = 70, strong = 0.35, weak = 0.35) {
      if (!this.settings.rumbleEnabled) return;
      const gp = this._getActivePad();
      if (gp) rumbleGamepad(gp, durationMs, strong, weak);
    }

    getPadSnapshot() {
      const gp = this._getActivePad();
      if (!gp) return null;
      const pressedBtns = [];
      for (let i = 0; i < gp.buttons.length; i++) {
        if (readGamepadButton(gp, i)) pressedBtns.push(`${i}:${getButtonLabel(this.family, i)}`);
      }
      return {
        id: gp.id,
        family: this.family,
        stick: applyRadialDeadzone(gp.axes[0] || 0, gp.axes[1] || 0, this.settings.deadzone, 1.0),
        rawX: Number((gp.axes[0] || 0).toFixed(2)),
        rawY: Number((gp.axes[1] || 0).toFixed(2)),
        pressedBtns,
      };
    }

    _getFocusKey(el) {
      if (!el) return null;
      if (el.id) return `#${el.id}`;
      const attrs = ['data-home-tab', 'data-wc', 'data-inst', 'data-card', 'data-mat', 'data-ess', 'data-relic', 'data-ware', 'data-bless', 'data-errand', 'data-save-preset', 'data-load-preset', 'data-choice', 'data-bgm', 'data-rebind'];
      for (const a of attrs) {
        const v = el.getAttribute && el.getAttribute(a);
        if (v !== null && v !== undefined && v !== '') return `[${a}="${v}"]`;
      }
      return null;
    }

    syncFocusAfterRender() {
      const layer = this.opts.getActiveLayer ? this.opts.getActiveLayer() : 'overworld';
      if (layer !== 'overworld' && layer !== 'home') this.headerFocusActive = false;
      if (layer === 'combat') {
        this.lastLayer = 'combat';
        this.prevDir = { dx: 0, dy: 0 };
        this._clearDomFocus();
        this._updateBar('combat');
        return;
      }
      if (!this.activeGamepadMode) return;
      if (layer === 'overworld' && !this.headerFocusActive) {
        this._clearDomFocus();
        this._updateBar(layer);
        return;
      }
      const targetLayer = (layer === 'overworld' || layer === 'home') && this.headerFocusActive ? 'header' : layer;
      if (!this.focusedEl || !isElementVisible(this.focusedEl) || !this._isInLayer(this.focusedEl, targetLayer)) {
        const box = this._getLayerContainer(targetLayer);
        let restored = null;
        if (box && this.focusedKey) {
          try {
            const candidate = box.querySelector(this.focusedKey);
            if (candidate && isElementVisible(candidate)) restored = candidate;
          } catch {
            // Ignore malformed selector
          }
        }
        if (restored) {
          this._setFocus(restored, false);
        } else {
          const list = this._getLayerFocusable(targetLayer);
          if (list.length > 0) this._setFocus(list[0], false);
        }
      }
      if (layer === 'home' && this.opts.onHomeFocusChanged) {
        this.opts.onHomeFocusChanged(this.focusedEl);
      }
      this._updateBar(layer);
    }

    returnToCombat() {
      this.headerFocusActive = false;
      this.lastLayer = 'combat';
      this.prevDir = { dx: 0, dy: 0 };
      this.repeatTimer = 0;
      this._clearDomFocus();
      const gp = this._getActivePad();
      if (gp) this.prevButtons = snapshotButtons(gp);
      this.suppressBriefly(160);
      this._updateBar('combat');
    }

    getEffectiveFamily(padId) {
      if (this.settings && this.settings.glyphOverride && this.settings.glyphOverride !== 'auto') {
        return this.settings.glyphOverride;
      }
      return detectControllerFamily(padId);
    }

    _onConnect(ev) {
      const gp = (ev && ev.gamepad) || this._getActivePad();
      this.connected = true;
      this.activeGamepadMode = true;
      this.family = this.getEffectiveFamily(gp && gp.id);
      this.setLastInputDevice('gamepad');
      const layer = this.opts.getActiveLayer ? this.opts.getActiveLayer() : 'overworld';
      this._updateBar(layer);
      this.syncFocusAfterRender();
      if (this.settings.rumbleEnabled) rumbleGamepad(gp, 90, 0.25, 0.45);
      const famLabel = this.family === 'playstation' ? 'PlayStation' : this.family === 'nintendo' ? 'Nintendo' : 'Xbox/Standard';
      if (this.opts.onToast) this.opts.onToast(`🎮 ${famLabel} Gamepad ready across all menus, World Map & battles!`);
    }

    _onDisconnect() {
      const gp = this._getActivePad();
      this.connected = Boolean(gp);
      if (!this.connected) {
        this.activeGamepadMode = false;
        this.headerFocusActive = false;
        this.captureCallback = null;
        this.setLastInputDevice('keyboard');
        this._clearDomFocus();
        this._updateBar(null);
      }
    }

    _onMouseDown() {
      this.headerFocusActive = false;
      this.setLastInputDevice('keyboard');
      this._clearDomFocus();
    }

    _onKeyDown() {
      this.setLastInputDevice('keyboard');
    }

    _getActivePad() {
      const res = safeGetGamepads();
      this.apiError = res.error;
      return res.pads[0] || null;
    }

    /** Immediately inspect & render live controller diagnostics into #gp-live-diag */
    refreshLiveDiagnostic() {
      const liveDiag = typeof document !== 'undefined' ? document.getElementById('gp-live-diag') : null;
      if (!liveDiag) return null;
      const gp = this._getActivePad();
      const secure = typeof window === 'undefined' ? true : window.isSecureContext !== false;
      const host = typeof location !== 'undefined' ? location.hostname : '';
      const isZeroHost = host === '0.0.0.0';

      if (this.apiError) {
        const localhostHint = isZeroHost
          ? `<br><a href="http://localhost:${location.port || '8080'}${location.pathname}" style="color:#b52b3b;font-weight:bold;">👉 Click here to open http://localhost:${location.port || '8080'} (fixes Chrome Gamepad block!)</a>`
          : '';
        liveDiag.innerHTML =
          `<b style="color:#b52b3b;">⚠ Gamepad API Blocked:</b> ${this.apiError}${localhostHint}`;
        return null;
      }

      if (gp) {
        const nextFam = this.getEffectiveFamily(gp.id);
        this.connected = true;
        this.family = nextFam;
        const snap = this.getPadSnapshot();
        const errNote = this.lastError ? `<br><span style="color:#b52b3b;">Last notice: ${this.lastError}</span>` : '';
        liveDiag.innerHTML =
          `<b style="color:#2b7a3d;">✓ Connected:</b> ${snap.id.slice(0, 48)} <b>(${snap.family.toUpperCase()} · ${gp.mapping || 'raw'})</b><br>` +
          `<b>Stick:</b> X=${snap.stick.x.toFixed(2)}, Y=${snap.stick.y.toFixed(2)} (Raw ${snap.rawX}, ${snap.rawY}) · ` +
          `<b>Buttons:</b> ${snap.pressedBtns.length > 0 ? snap.pressedBtns.join(', ') : 'None pressed'}${errNote}`;
        return snap;
      }

      const secureWarn = !secure || isZeroHost
        ? `<br><b style="color:#b52b3b;">⚠ Insecure URL (${typeof location !== 'undefined' ? location.origin : ''}):</b> Chrome disables controllers on <code>0.0.0.0</code> or LAN HTTP! ` +
          (isZeroHost
            ? `<a href="http://localhost:${location.port || '8080'}${location.pathname}" style="color:#b52b3b;font-weight:bold;">👉 Switch to http://localhost:${location.port || '8080'}</a>`
            : 'Open via <b>http://localhost:8080</b> or <b>https://</b>.')
        : '';
      const errNote = this.lastError ? `<br><span style="color:#b52b3b;">Debug error: ${this.lastError}</span>` : '';
      liveDiag.innerHTML =
        `<b>No Controller Active Yet (0 pads seen by browser):</b> Plug in or pair your Xbox Controller, click inside this page, and press <b>A</b> or <b>Start</b> to wake it.${secureWarn}${errNote}`;
      return null;
    }

    _getLayerContainer(layer) {
      if (layer === 'pause') {
        const bcxModal = document.getElementById('boss-climax-modal');
        if (bcxModal && !bcxModal.classList.contains('hidden')) return bcxModal;
        const waModal = document.getElementById('world-atlas-modal');
        if (waModal && !waModal.classList.contains('hidden')) return waModal;
        const nbModal = document.getElementById('niccolo-bazaar-modal');
        if (nbModal && !nbModal.classList.contains('hidden')) return nbModal;
        const gaModal = document.getElementById('geo-academy-modal');
        if (gaModal && !gaModal.classList.contains('hidden')) return gaModal;
        const umModal = document.getElementById('ulkan-mines-modal');
        if (umModal && !umModal.classList.contains('hidden')) return umModal;
        const mcModal = document.getElementById('mana-cards-modal');
        if (mcModal && !mcModal.classList.contains('hidden')) return mcModal;
        const shModal = document.getElementById('ancient-shrines-modal');
        if (shModal && !shModal.classList.contains('hidden')) return shModal;
        const ghModal = document.getElementById('mana-greenhouse-modal');
        if (ghModal && !ghModal.classList.contains('hidden')) return ghModal;
        const parlorModal = document.getElementById('bond-parlor-modal');
        if (parlorModal && !parlorModal.classList.contains('hidden')) return parlorModal;
        const bcModal = document.getElementById('boss-crucible-modal');
        if (bcModal && !bcModal.classList.contains('hidden')) return bcModal;
        const armModal = document.getElementById('armor-smithy-modal');
        if (armModal && !armModal.classList.contains('hidden')) return armModal;
        const bsModal = document.getElementById('boss-souls-modal');
        if (bsModal && !bsModal.classList.contains('hidden')) return bsModal;
        const sgModal = document.getElementById('spell-grimoire-modal');
        if (sgModal && !sgModal.classList.contains('hidden')) return sgModal;
        const hcModal = document.getElementById('hero-classes-modal');
        if (hcModal && !hcModal.classList.contains('hidden')) return hcModal;
        const tmModal = document.getElementById('treasure-museum-modal');
        if (tmModal && !tmModal.classList.contains('hidden')) return tmModal;
        const lcModal = document.getElementById('lore-compendium-modal');
        if (lcModal && !lcModal.classList.contains('hidden')) return lcModal;
        const psModal = document.getElementById('photo-studio-modal');
        if (psModal && !psModal.classList.contains('hidden')) return psModal;
        const tacModal = document.getElementById('companion-tactics-modal');
        if (tacModal && !tacModal.classList.contains('hidden')) return tacModal;
        const ctModal = document.getElementById('combo-trials-modal');
        if (ctModal && !ctModal.classList.contains('hidden')) return ctModal;
        const bpModal = document.getElementById('map-blueprints-modal');
        if (bpModal && !bpModal.classList.contains('hidden')) return bpModal;
        const asModal = document.getElementById('audio-studio-modal');
        if (asModal && !asModal.classList.contains('hidden')) return asModal;
        const cmdModal = document.getElementById('command-palette-modal');
        if (cmdModal && !cmdModal.classList.contains('hidden')) return cmdModal;
        const festModal = document.getElementById('seasonal-festivals-modal');
        if (festModal && !festModal.classList.contains('hidden')) return festModal;
        const bwModal = document.getElementById('build-workbench-modal');
        if (bwModal && !bwModal.classList.contains('hidden')) return bwModal;
        const fishModal = document.getElementById('fishing-pier-modal');
        if (fishModal && !fishModal.classList.contains('hidden')) return fishModal;
        const hofModal = document.getElementById('hall-of-fame-modal');
        if (hofModal && !hofModal.classList.contains('hidden')) return hofModal;
        const sfModal = document.getElementById('star-forge-modal');
        if (sfModal && !sfModal.classList.contains('hidden')) return sfModal;
        const ch = document.getElementById('concert-hall-modal');
        if (ch && !ch.classList.contains('hidden')) return ch;
        const vt = document.getElementById('village-theater-modal');
        if (vt && !vt.classList.contains('hidden')) return vt;
        const as = document.getElementById('alchemy-satchel-modal');
        if (as && !as.classList.contains('hidden')) return as;
        const sf = document.getElementById('skyship-fleet-modal');
        if (sf && !sf.classList.contains('hidden')) return sf;
        const ag = document.getElementById('arcana-grimoire-modal');
        if (ag && !ag.classList.contains('hidden')) return ag;
        const he = document.getElementById('home-estate-modal');
        if (he && !he.classList.contains('hidden')) return he;
        const pc = document.getElementById('pet-colosseum-modal');
        if (pc && !pc.classList.contains('hidden')) return pc;
        const gh = document.getElementById('guild-hall-modal');
        if (gh && !gh.classList.contains('hidden')) return gh;
        const ga = document.getElementById('grand-almanac-modal');
        if (ga && !ga.classList.contains('hidden')) return ga;
        const ss = document.getElementById('spirit-sanctuary-modal');
        if (ss && !ss.classList.contains('hidden')) return ss;
        const wa = document.getElementById('weapon-awakening-modal');
        if (wa && !wa.classList.contains('hidden')) return wa;
        const ml = document.getElementById('mana-labyrinth-modal');
        if (ml && !ml.classList.contains('hidden')) return ml;
        const hk = document.getElementById('hearth-kitchen-modal');
        if (hk && !hk.classList.contains('hidden')) return hk;
        const jw = document.getElementById('jumi-workshop-modal');
        if (jw && !jw.classList.contains('hidden')) return jw;
        const we = document.getElementById('world-events-modal');
        if (we && !we.classList.contains('hidden')) return we;
        const db = document.getElementById('daily-board-modal');
        if (db && !db.classList.contains('hidden')) return db;
        const sc = document.getElementById('story-chronicle-modal');
        if (sc && !sc.classList.contains('hidden')) return sc;
        const qf = document.getElementById('quest-flowchart-modal');
        if (qf && !qf.classList.contains('hidden')) return qf;
        const rl = document.getElementById('ring-land-modal');
        if (rl && !rl.classList.contains('hidden')) return rl;
        const rd = document.getElementById('ring-deck-modal');
        if (rd && !rd.classList.contains('hidden')) return rd;
        return document.getElementById('pause-settings-modal');
      }
      if (layer === 'modal') return document.getElementById('story-modal');
      if (layer === 'title') return document.getElementById('title-overlay');
      if (layer === 'home') return document.getElementById('home-view');
      if (layer === 'header') return document.querySelector('header');
      return null;
    }

    _isInLayer(node, layer) {
      const box = this._getLayerContainer(layer);
      return Boolean(box && node && box.contains(node));
    }

    _getLayerFocusable(layer) {
      const box = this._getLayerContainer(layer);
      if (!box) return [];
      const raw = Array.from(box.querySelectorAll('button, input[type="range"]'));
      return raw.filter(isElementVisible);
    }

    _clearDomFocus() {
      if (this.focusedEl && this.focusedEl.classList) {
        this.focusedEl.classList.remove('gp-focus');
      }
      if (this.focusedEl && typeof this.focusedEl.blur === 'function') {
        try { this.focusedEl.blur(); } catch {}
      }
      if (typeof document !== 'undefined' && document.activeElement && typeof document.activeElement.blur === 'function') {
        const tag = document.activeElement.tagName;
        if (tag === 'BUTTON' || tag === 'INPUT' || tag === 'SELECT' || tag === 'A') {
          try { document.activeElement.blur(); } catch {}
        }
      }
      this.focusedEl = null;
      this.focusedKey = null;
    }

    _setFocus(el, scroll = true) {
      if (!el) return;
      if (this.focusedEl && this.focusedEl !== el && this.focusedEl.classList) {
        this.focusedEl.classList.remove('gp-focus');
      }
      this.focusedEl = el;
      this.focusedKey = this._getFocusKey(el);
      el.classList.add('gp-focus');
      if (typeof el.focus === 'function') {
        try {
          el.focus({ preventScroll: true });
        } catch {
          // Ignore non-focusable element
        }
      }
      if (this.opts.onHomeFocusChanged && this._isInLayer(el, 'home')) {
        this.opts.onHomeFocusChanged(el);
      }
      if (scroll && typeof el.scrollIntoView === 'function') {
        const inHome = this._isInLayer(el, 'home');
        try {
          el.scrollIntoView({ block: inHome ? 'center' : 'nearest', inline: 'nearest', behavior: 'smooth' });
        } catch {
          el.scrollIntoView(false);
        }
      }
    }

    _scrollModalContainer(deltaPx) {
      const rewards = document.getElementById('modal-rewards');
      const card = document.querySelector('#story-modal .modal-card');
      const scrollables = [];
      if (rewards) {
        scrollables.push(rewards);
        scrollables.push(...Array.from(rewards.querySelectorAll('div')));
      }
      if (card) scrollables.push(card);
      const box = scrollables.find((d) => d && d.scrollHeight > d.clientHeight + 6);
      if (box) {
        box.scrollTop += deltaPx;
        return true;
      }
      return false;
    }

    _updateBar(layer) {
      if (typeof document === 'undefined') return;
      const bar = document.getElementById('gamepad-bar');
      if (!bar) return;
      if (!this.connected && !this.activeGamepadMode) {
        bar.classList.add('hidden');
        return;
      }
      bar.classList.remove('hidden');
      const bLbl = (idx) => getButtonLabel(this.family, idx);
      const pill = (idx, cls) => `<span class="gp-pill ${cls}">${bLbl(idx)}</span>`;
      const okIdx = this.getConfirmButtonIdx();
      const backIdx = this.getCancelButtonIdx();
      const okP = pill(okIdx, okIdx === 0 ? 'gp-a' : 'gp-b');
      const backP = pill(backIdx, backIdx === 1 ? 'gp-b' : 'gp-a');
      const xP = pill(2, 'gp-x');
      const yP = pill(3, 'gp-y');
      const lbP = pill(4, 'gp-bump');
      const rbP = pill(5, 'gp-bump');
      const ltP = pill(6, 'gp-bump');
      const rtP = pill(7, 'gp-bump');
      const viewP = pill(8, 'gp-bump');
      const menuP = pill(9, 'gp-bump');
      const b = this.settings.bindings;

      if (this.captureCallback) {
        bar.innerHTML = '🎮 <b>Remapping:</b> Press ANY Gamepad button to assign it to this combat action...';
        return;
      }
      const ringOpen = Boolean(this.opts.isRingMenuOpen && this.opts.isRingMenuOpen());
      if (layer === 'combat' && ringOpen) {
        bar.innerHTML = `🎮 <b>Ring Menu:</b> D-Pad/Stick Spin Wheel · ${okP} Activate Slot · ${backP} / ${pill(b.ring, 'gp-bump')} Resume Battle`;
        return;
      }
      const isContinent = Boolean(this.opts.isContinentOverworld && this.opts.isContinentOverworld());
      if (layer === 'combat' && isContinent) {
        bar.innerHTML = `🎮 <b>Fa'Diel Continent:</b> Stick/D-Pad Walk · ${pill(b.special, 'gp-bump')} / ${okP} (at Gate) Enter Dungeon/Home · ${pill(b.fruit, 'gp-bump')} World Atlas · ${lbP}+${yP} Home · ${pill(b.dash, 'gp-b')} Dash · ${pill(b.instrument, 'gp-y')} Music · ${menuP} Pause`;
        return;
      }
      if ((layer === 'overworld' || layer === 'home') && this.headerFocusActive) {
        bar.innerHTML = `🎮 <b>Top Bar:</b> D-Pad/Stick Select (Save/Load/Share/Gamepad/Guide/Audio) · ${okP} Activate · ${backP} Return to ${layer === 'home' ? 'Home Village' : '6×6 Map'}`;
        return;
      }
      const xHint = (this.opts.getHomeXHint && this.opts.getHomeXHint()) || 'Quick Action';
      const hints = {
        title: `🎮 <b>Title:</b> D-Pad/Stick Select · ${okP} / ${menuP} Begin Storybook`,
        modal: `🎮 <b>Menu:</b> D-Pad/Stick Choose · <b>R-Stick</b> Scroll · ${okP} Confirm · ${backP} Back/Close`,
        overworld: `🎮 <b>World Map:</b> Stick/D-Pad Move · ${okP} Place/Enter · ${backP} Top Bar · ${pill(10, 'gp-bump')} Best Tile · ${lbP}/${rbP} Artifact · ${xP} Lens/Quick · ${yP} Home · ${rtP} Quest · ${menuP} Save`,
        home: `🎮 <b>Home Village:</b> Stick/D-Pad Move · ${okP} Select · ${backP} World Map · ${lbP}/${rbP} Switch Room · ${yP} Rest · ${xP} ${xHint} · ${viewP} Top Bar · ${menuP} Save`,
        combat: `🎮 <b>Combat:</b> Move · ${pill(b.light, 'gp-a')} Quick · ${pill(b.heavy, 'gp-x')} Heavy · ${pill(b.special, 'gp-bump')} ST · ${pill(b.dash, 'gp-b')} Lunge · ${pill(b.guard, 'gp-bump')} Guard · ${pill(b.guard, 'gp-bump')}+${pill(b.dash, 'gp-b')} Backflip · ${pill(b.guard, 'gp-bump')}+${pill(b.light, 'gp-a')} Jump · ${pill(b.instrument, 'gp-y')} Music · ${pill(b.ring, 'gp-bump')} Ring`,
      };
      bar.innerHTML = hints[layer] || hints.overworld;
    }

    _tick(ts) {
      try {
        const dt = Math.min(0.1, Math.max(0, (ts - this.lastTs) / 1000));
        this.lastTs = ts;

        const gp = this._getActivePad();
        const layer = this.opts.getActiveLayer ? this.opts.getActiveLayer() : 'overworld';

        // Always update live diagnostic readout inside the Gamepad Settings modal if open
        this.refreshLiveDiagnostic();

        if (gp) {
          const nextFam = this.getEffectiveFamily(gp.id);
          if (!this.connected || nextFam !== this.family) {
            this.connected = true;
            this.activeGamepadMode = true;
            this.family = nextFam;
            if (layer === 'home' && this.opts.onHomeEnterGamepad) {
              this.opts.onHomeEnterGamepad();
            }
            this._updateBar(layer);
          }

          const pressed = (idx) => readGamepadButton(gp, idx);
          const edge = (idx) => pressed(idx) && !this.prevButtons[idx];

          // One-shot interactive button capture for Remapping Modal!
          if (this.captureCallback && performance.now() >= this.lockoutUntil) {
            const btnLen = gp.buttons ? Math.min(16, gp.buttons.length) : 0;
            for (let bi = 0; bi < btnLen; bi++) {
              if (edge(bi)) {
                const cb = this.captureCallback;
                this.captureCallback = null;
                this.suppressBriefly(240);
                this.prevButtons = snapshotButtons(gp);
                cb(bi);
                this._updateBar(layer);
                return;
              }
            }
            this.prevButtons = snapshotButtons(gp);
            return;
          }

          if (layer !== this.lastLayer) {
            const prevLayer = this.lastLayer;
            this.lastLayer = layer;
            this.headerFocusActive = false;
            if (layer === 'home' && this.opts.onHomeEnterGamepad) {
              this.opts.onHomeEnterGamepad();
            }
            this._updateBar(layer);
            if (layer === 'modal' || layer === 'pause' || layer === 'title' || layer === 'home') {
              // Extra lockout when transitioning from fast-paced combat into a Victory/Defeat modal!
              this.suppressBriefly(prevLayer === 'combat' && layer === 'modal' ? 420 : 180);
              const list = this._getLayerFocusable(layer);
              if (list.length > 0) {
                let initial = list[0];
                if (layer === 'title') {
                  const cont = document.getElementById('btn-title-continue');
                  if (cont && isElementVisible(cont)) initial = cont;
                } else if (layer === 'home') {
                  const activeRoomBtn = document.querySelector('#home-view .home-district.active-room button:not(.hidden)');
                  const restBtn = document.getElementById('btn-rest');
                  if (activeRoomBtn && isElementVisible(activeRoomBtn)) initial = activeRoomBtn;
                  else if (restBtn && isElementVisible(restBtn)) initial = restBtn;
                }
                this._setFocus(initial, layer === 'modal' || layer === 'pause');
              }
            } else {
              this._clearDomFocus();
            }
          } else if (layer === 'combat') {
            this._updateBar(layer);
          }

          if (layer !== 'combat') {
            const menuDz = Math.max(0.30, this.settings.deadzone);
            const stick = applyRadialDeadzone(gp.axes[0] || 0, gp.axes[1] || 0, menuDz, 1.0);
            const rStick = applyRadialDeadzone(gp.axes[2] || 0, gp.axes[3] || 0, menuDz, 1.0);
            const dpad = readGamepadDpad(gp);

            if (Math.abs(rStick.y) > 0.15) {
              if (layer === 'modal') {
                this._scrollModalContainer(rStick.y * 420 * dt);
              } else if (layer === 'home' && typeof window !== 'undefined') {
                window.scrollBy(0, rStick.y * 520 * dt);
              }
            }

            let dx = dpad.x || (Math.abs(stick.x) >= Math.abs(stick.y) && Math.abs(stick.x) > 0.30 ? Math.sign(stick.x) : 0);
            let dy = dpad.y || (Math.abs(stick.y) > Math.abs(stick.x) && Math.abs(stick.y) > 0.30 ? Math.sign(stick.y) : 0);
            if (dx !== 0 && dy !== 0) {
              if (Math.abs(stick.x) >= Math.abs(stick.y)) dy = 0;
              else dx = 0;
            }

            let fireDir = false;
            if (dx !== 0 || dy !== 0) {
              this.activeGamepadMode = true;
              this.setLastInputDevice('gamepad');
              if (dx !== this.prevDir.dx || dy !== this.prevDir.dy) {
                fireDir = true;
                this.repeatTimer = 0.27;
              } else {
                this.repeatTimer -= dt;
                if (this.repeatTimer <= 0) {
                  fireDir = true;
                  this.repeatTimer = 0.11;
                }
              }
            } else {
              this.repeatTimer = 0;
            }
            this.prevDir = { dx, dy };

            if (performance.now() >= this.lockoutUntil) {
              const anyBtn = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].some(edge);
              if (anyBtn) {
                this.activeGamepadMode = true;
                this.setLastInputDevice('gamepad');
                this._updateBar(layer);
              }
              if (layer === 'pause') {
                this._handlePauseModal(dx, dy, fireDir, edge);
              } else if (layer === 'modal') {
                this._handleModal(dx, dy, fireDir, edge);
              } else if (layer === 'title') {
                this._handleTitle(dx, dy, fireDir, edge);
              } else if (layer === 'overworld') {
                if (this.headerFocusActive) this._handleHeader(dx, dy, fireDir, edge, 'overworld');
                else this._handleOverworld(dx, dy, fireDir, edge);
              } else if (layer === 'home') {
                if (this.headerFocusActive) this._handleHeader(dx, dy, fireDir, edge, 'home');
                else this._handleHome(dx, dy, fireDir, edge);
              }
            }
          } else {
            this.prevDir = { dx: 0, dy: 0 };
          }

          this.prevButtons = snapshotButtons(gp);
        } else if (this.connected) {
          this._onDisconnect();
        }
      } catch (err) {
        this.lastError = String((err && err.message) || err);
      } finally {
        this.rafId = requestAnimationFrame(this._tick);
      }
    }

    _handleTitle(dx, dy, fireDir, edge) {
      const list = this._getLayerFocusable('title');
      if (list.length === 0) return;
      if (!this.focusedEl || !list.includes(this.focusedEl)) {
        this._setFocus(list[0], false);
      }
      if (fireDir && list.length > 1) {
        const idx = list.indexOf(this.focusedEl);
        const step = dx !== 0 ? dx : dy;
        const next = list[(idx + (step > 0 ? 1 : -1) + list.length) % list.length];
        this._setFocus(next);
        if (this.opts.onNavSound) this.opts.onNavSound();
      }
      if (edge(this.getConfirmButtonIdx()) || edge(9)) {
        this.suppressBriefly(240);
        if (this.focusedEl) this.focusedEl.click();
      }
    }

    _handleHeader(dx, dy, fireDir, edge, returnLayer = 'overworld') {
      const list = this._getLayerFocusable('header');
      if (list.length === 0) {
        this.headerFocusActive = false;
        this._updateBar(returnLayer);
        return;
      }
      if (!this.focusedEl || !list.includes(this.focusedEl)) {
        this._setFocus(list[0], false);
      }
      if (fireDir && list.length > 1) {
        const idx = list.indexOf(this.focusedEl);
        const step = dx !== 0 ? dx : dy;
        const next = list[(idx + (step > 0 ? 1 : -1) + list.length) % list.length];
        this._setFocus(next);
        if (this.opts.onNavSound) this.opts.onNavSound();
      }
      if (edge(this.getConfirmButtonIdx())) {
        this.suppressBriefly(220);
        if (this.focusedEl) this.focusedEl.click();
      } else if (edge(this.getCancelButtonIdx()) || (returnLayer === 'home' && edge(8))) {
        this.headerFocusActive = false;
        this._clearDomFocus();
        this._updateBar(returnLayer);
        if (returnLayer === 'overworld' && this.opts.onOverworldSyncCursor) this.opts.onOverworldSyncCursor();
        else if (returnLayer === 'home') this.syncFocusAfterRender();
        if (this.opts.onNavSound) this.opts.onNavSound();
      }
    }

    _handleModal(dx, dy, fireDir, edge) {
      const list = this._getLayerFocusable('modal');
      if (list.length === 0) return;
      if (!this.focusedEl || !list.includes(this.focusedEl)) {
        this._setFocus(list[0], false);
      }

      if (fireDir && this.focusedEl && this.focusedEl.tagName === 'INPUT' && this.focusedEl.type === 'range' && dx !== 0) {
        const step = Number(this.focusedEl.step) || 0.02;
        const cur = Number(this.focusedEl.value) || 0;
        const nextVal = Math.max(Number(this.focusedEl.min) || 0, Math.min(Number(this.focusedEl.max) || 1, cur + dx * step));
        this.focusedEl.value = String(Math.round(nextVal * 100) / 100);
        this.focusedEl.dispatchEvent(new Event('input', { bubbles: true }));
        if (this.opts.onNavSound) this.opts.onNavSound();
        return;
      }

      if (fireDir && list.length === 1 && dy !== 0) {
        this._scrollModalContainer(dy * 72);
        return;
      }

      if (fireDir && list.length > 1) {
        const curRect = this.focusedEl.getBoundingClientRect();
        const candidates = list.filter((e) => e !== this.focusedEl).map((e) => ({ el: e, rect: e.getBoundingClientRect() }));
        let next = findSpatialNeighbor(curRect, candidates, dx, dy);
        if (!next) {
          const idx = list.indexOf(this.focusedEl);
          const dir = dy !== 0 ? dy : dx;
          next = list[(idx + (dir > 0 ? 1 : -1) + list.length) % list.length];
        }
        if (next) {
          this._setFocus(next);
          if (this.opts.onNavSound) this.opts.onNavSound();
        }
      }

      if (edge(this.getConfirmButtonIdx())) {
        this.suppressBriefly(220);
        if (this.focusedEl && this.focusedEl.tagName === 'BUTTON') {
          this.focusedEl.click();
        }
      } else if (edge(this.getCancelButtonIdx())) {
        this.suppressBriefly(220);
        if (this.opts.onModalBack) this.opts.onModalBack();
      }
    }

    _handlePauseModal(dx, dy, fireDir, edge) {
      const list = this._getLayerFocusable('pause');
      if (list.length === 0) return;
      if (!this.focusedEl || !list.includes(this.focusedEl)) {
        this._setFocus(list[0], false);
      }
      if (fireDir && this.focusedEl && this.focusedEl.tagName === 'INPUT' && this.focusedEl.type === 'range' && dx !== 0) {
        const step = Number(this.focusedEl.step) || 0.05;
        const cur = Number(this.focusedEl.value) || 0;
        const nextVal = Math.max(Number(this.focusedEl.min) || 0, Math.min(Number(this.focusedEl.max) || 1, cur + dx * step));
        this.focusedEl.value = String(Math.round(nextVal * 100) / 100);
        this.focusedEl.dispatchEvent(new Event('input', { bubbles: true }));
        if (this.opts.onNavSound) this.opts.onNavSound();
        return;
      }
      if (fireDir && list.length > 1) {
        const curRect = this.focusedEl.getBoundingClientRect();
        const candidates = list.filter((e) => e !== this.focusedEl).map((e) => ({ el: e, rect: e.getBoundingClientRect() }));
        let next = findSpatialNeighbor(curRect, candidates, dx, dy);
        if (!next) {
          const idx = list.indexOf(this.focusedEl);
          const dir = dy !== 0 ? dy : dx;
          next = list[(idx + (dir > 0 ? 1 : -1) + list.length) % list.length];
        }
        if (next) {
          this._setFocus(next);
          if (this.opts.onNavSound) this.opts.onNavSound();
        }
      }
      if (edge(this.getConfirmButtonIdx())) {
        this.suppressBriefly(220);
        if (this.focusedEl && this.focusedEl.tagName === 'BUTTON') this.focusedEl.click();
      } else if (edge(this.getCancelButtonIdx()) || edge(9)) {
        this.suppressBriefly(220);
        if (this.opts.onPauseClose) this.opts.onPauseClose();
      }
    }

    _handleOverworld(dx, dy, fireDir, edge) {
      if (fireDir && this.opts.onOverworldMove) {
        this.opts.onOverworldMove(dx, dy);
      }
      if (edge(this.getConfirmButtonIdx()) && this.opts.onOverworldConfirm) {
        this.suppressBriefly(220);
        this.opts.onOverworldConfirm();
      } else if (edge(this.getCancelButtonIdx())) {
        const headerBtns = this._getLayerFocusable('header');
        if (headerBtns.length > 0) {
          this.headerFocusActive = true;
          this._setFocus(headerBtns[0], false);
          this._updateBar('overworld');
          if (this.opts.onNavSound) this.opts.onNavSound();
        }
      } else if (edge(10) && this.opts.onOverworldSnapBestTile) {
        this.opts.onOverworldSnapBestTile();
      } else if (edge(4) && this.opts.onOverworldCycleArtifact) {
        this.opts.onOverworldCycleArtifact(-1);
      } else if (edge(5) && this.opts.onOverworldCycleArtifact) {
        this.opts.onOverworldCycleArtifact(1);
      } else if (edge(3) && this.opts.onOverworldHome) {
        this.suppressBriefly(220);
        this.opts.onOverworldHome();
      } else if (edge(2) && this.opts.onOverworldLensOrQuick) {
        this.opts.onOverworldLensOrQuick();
      } else if (edge(6) && this.opts.onOverworldRelocate) {
        this.suppressBriefly(220);
        this.opts.onOverworldRelocate();
      } else if (edge(7) && this.opts.onOverworldNextQuest) {
        this.opts.onOverworldNextQuest();
      } else if (edge(9) && (this.opts.onOpenPause || this.opts.onOpenSave)) {
        this.suppressBriefly(220);
        if (this.opts.onOpenPause) this.opts.onOpenPause();
        else this.opts.onOpenSave();
      } else if (edge(8) && this.opts.onOpenGuide) {
        this.suppressBriefly(220);
        this.opts.onOpenGuide();
      }
    }

    _handleHome(dx, dy, fireDir, edge) {
      const list = this._getLayerFocusable('home');
      if (list.length === 0) return;
      if (!this.focusedEl || !list.includes(this.focusedEl)) {
        // Default initial focus to #btn-rest (skipping tab bar pills so first press is immediate Hearth action)
        const restBtn = document.getElementById('btn-rest');
        this._setFocus(restBtn && list.includes(restBtn) ? restBtn : list[0], false);
      }

      if (fireDir && list.length > 1) {
        const curRect = this.focusedEl.getBoundingClientRect();
        const curPanel = this.focusedEl.closest ? this.focusedEl.closest('.panel, #home-section-tabs') : null;
        const others = list.filter((e) => e !== this.focusedEl);
        let next = null;

        if (dy !== 0) {
          // Up/Down stays cleanly inside the current panel first (never accidentally leaping across columns!)
          const samePanel = curPanel
            ? others.filter((e) => e.closest && e.closest('.panel, #home-section-tabs') === curPanel)
            : others;
          next = findSpatialNeighbor(
            curRect,
            samePanel.map((e) => ({ el: e, rect: e.getBoundingClientRect() })),
            0,
            dy
          );
          // From the top row of either panel, Up smoothly enters the #home-section-tabs bar!
          if (!next && dy < 0 && curPanel && curPanel.id !== 'home-section-tabs') {
            const tabBar = document.getElementById('home-section-tabs');
            if (tabBar) {
              const tabCands = others.filter((e) => tabBar.contains(e)).map((e) => ({ el: e, rect: e.getBoundingClientRect() }));
              next = findSpatialNeighbor(curRect, tabCands, 0, -1);
            }
          } else if (!next && dy > 0 && curPanel && curPanel.id === 'home-section-tabs') {
            next = findSpatialNeighbor(
              curRect,
              others.map((e) => ({ el: e, rect: e.getBoundingClientRect() })),
              0,
              1
            );
          }
        } else if (dx !== 0) {
          // Left/Right prefers same panel first, then smoothly crosses into the neighboring panel!
          const samePanel = curPanel
            ? others.filter((e) => e.closest && e.closest('.panel, #home-section-tabs') === curPanel)
            : others;
          const sameRowInPanel = samePanel.filter((e) => {
            const r = e.getBoundingClientRect();
            return Math.abs((r.top + r.bottom) / 2 - (curRect.top + curRect.bottom) / 2) <= Math.max(curRect.height, r.height) * 0.8;
          });
          next = findSpatialNeighbor(
            curRect,
            sameRowInPanel.map((e) => ({ el: e, rect: e.getBoundingClientRect() })),
            dx,
            0
          );
          if (!next) {
            // Cross smoothly into the adjacent column at the nearest vertical alignment!
            next = findSpatialNeighbor(
              curRect,
              others.map((e) => ({ el: e, rect: e.getBoundingClientRect() })),
              dx,
              0
            );
          }
        }

        if (next) {
          this._setFocus(next);
          if (this.opts.onNavSound) this.opts.onNavSound();
        }
      }

      // LB / RB cycles cleanly through the 6 Home Village Rooms (Hearth, Forge, Relics, Corral, Bazaar, Errands)!
      if ((edge(4) || edge(5)) && this.opts.onHomeCycleDistrict) {
        const target = this.opts.onHomeCycleDistrict(edge(5) ? 1 : -1);
        if (target && isElementVisible(target)) {
          this._setFocus(target, true);
          this._updateBar('home');
          if (this.opts.onNavSound) this.opts.onNavSound();
        }
        return;
      }

      // LT / RT: Cycle Weapon/Instrument in Forge, hop columns in All view, or quick-step rooms!
      if ((edge(6) || edge(7)) && this.opts.onHomeTriggerAction) {
        const target = this.opts.onHomeTriggerAction(edge(7) ? 1 : -1, this.focusedEl);
        if (target && isElementVisible(target)) {
          this._setFocus(target, true);
          this._updateBar('home');
        }
        return;
      }

      if (edge(this.getConfirmButtonIdx())) {
        this.suppressBriefly(180);
        if (this.focusedEl) this.focusedEl.click();
      } else if (edge(this.getCancelButtonIdx()) && this.opts.onHomeBack) {
        this.suppressBriefly(220);
        this.opts.onHomeBack();
      } else if (edge(3) && this.opts.onHomeRest) {
        this.suppressBriefly(180);
        this.opts.onHomeRest();
      } else if (edge(2) && this.opts.onHomeQuickAction) {
        this.suppressBriefly(180);
        const target = this.opts.onHomeQuickAction();
        if (target && isElementVisible(target)) {
          this._setFocus(target, true);
        }
        this._updateBar('home');
      } else if (edge(9) && (this.opts.onOpenPause || this.opts.onOpenSave)) {
        this.suppressBriefly(220);
        if (this.opts.onOpenPause) this.opts.onOpenPause();
        else this.opts.onOpenSave();
      } else if (edge(8)) {
        // Select toggles Top Header Bar right from Home Hub (Save, Load, Share, Gamepad, Guide, Audio!)
        const headerBtns = this._getLayerFocusable('header');
        if (headerBtns.length > 0) {
          this.headerFocusActive = true;
          this._setFocus(headerBtns[0], false);
          this._updateBar('home');
          if (this.opts.onNavSound) this.opts.onNavSound();
        }
      }
    }
  }

  function getAbilityHudLabels(family, settings) {
    const fam = family || 'xbox';
    const b = (settings && settings.bindings) || DEFAULT_BINDINGS;
    const g = (idx) => getButtonLabel(fam, idx);
    return {
      quick: g(b.light),
      heavy: g(b.heavy),
      special: g(b.special),
      abilities: {
        lunge: g(b.dash),
        backflip: `${g(b.guard)}+${g(b.dash)}`,
        guard: g(b.guard),
        jump: `${g(b.guard)}+${g(b.light)}`,
      },
      instrument: g(b.instrument),
      stance: 'R-Stick ↓',
    };
  }

  /**
   * Milestone 4: Dynamic Controls Reference tailored to the last active input device
   * ('keyboard' or 'gamepad' with Xbox / PlayStation / Nintendo controller glyphs).
   */
  function getControlsReference(device = 'keyboard', family = 'xbox', settings = null) {
    if (device === 'gamepad') {
      const fam = family || 'xbox';
      const b = (settings && settings.bindings) || DEFAULT_BINDINGS;
      const g = (idx) => getButtonLabel(fam, idx);
      const famTitle = fam === 'playstation' ? 'PlayStation' : fam === 'nintendo' ? 'Nintendo' : 'Xbox / Standard';
      return {
        device: 'gamepad',
        title: `🎮 Gamepad Controls (${famTitle})`,
        rows: [
          { action: 'Move / Navigate',     prompt: 'Left Stick / D-Pad' },
          { action: 'Enter Dungeon / Home Gate', prompt: `${g(b.special)} (or ${g(settings && settings.swapAB ? 1 : 0)} at Gate)` },
          { action: 'Continent World Atlas', prompt: g(b.fruit) },
          { action: 'Quick 3-Hit Combo',   prompt: g(b.light) },
          { action: 'Heavy / Guard-Break', prompt: `${g(b.heavy)} (Hold to Charge)` },
          { action: 'Special Technique',   prompt: g(b.special) },
          { action: 'Lunge / Guard',       prompt: `${g(b.dash)} / ${g(b.guard)}` },
          { action: 'Backflip / Jump',     prompt: `${g(b.guard)}+${g(b.dash)} / ${g(b.guard)}+${g(b.light)}` },
          { action: 'Mana Instrument',     prompt: g(b.instrument) },
          { action: 'Unite / Overdrive',   prompt: `${g(b.unite)} / ${g(b.overdrive)}` },
          { action: 'Ring Menu / Pause',   prompt: g(b.ring) },
          { action: 'Codex Tabs (ST/Foes)', prompt: `${g(b.guard)} / ${g(b.special)}` },
        ],
      };
    }
    return {
      device: 'keyboard',
      title: '⌨ Keyboard Controls',
      rows: [
        { action: 'Move (2.5D Lanes)',   prompt: 'W A S D' },
        { action: 'Enter Dungeon / Home Gate', prompt: 'E / Enter' },
        { action: 'Continent World Atlas', prompt: 'M' },
        { action: 'Quick 3-Hit Combo',   prompt: 'J (or Z)' },
        { action: 'Heavy / Guard-Break', prompt: 'K (or X · Hold to Charge)' },
        { action: 'Special Technique',   prompt: 'U (Cycle Deck: C)' },
        { action: 'Ability Slots 1–4',   prompt: '1 2 3 4 (or Space / N / L / M)' },
        { action: 'Mana Instrument',     prompt: 'I' },
        { action: 'Overdrive / Unite',   prompt: 'F / R' },
        { action: 'Companion Stance',    prompt: 'T (Cheer: G · Heal: H)' },
        { action: 'Ring Menu / Pause',   prompt: 'Tab / Esc' },
        { action: 'Codex (ST & Bestiary)', prompt: 'Home / Pause -> Codex' },
      ],
    };
  }

  const api = {
    DEFAULT_BINDINGS,
    ACTION_LABELS,
    createDefaultSettings,
    loadSettings,
    saveSettings,
    rebindAction,
    applyRadialDeadzone,
    detectControllerFamily,
    getButtonLabel,
    getGlyphs,
    getAbilityHudLabels,
    getControlsReference,
    readGamepadButton,
    readGamepadDpad,
    snapshotButtons,
    safeGetGamepads,
    rumbleGamepad,
    findSpatialNeighbor,
    GamepadMenuController,
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.LOM = root.LOM || {};
    root.LOM.GamepadUI = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
