/**
 * Fa'Diel Chronicles — TTK-Based Dynamic Difficulty Adjustment (DDA) Engine.
 * Parity port of Godot 4.7.2's DifficultyManager singleton:
 *   - 10-kill rolling TTK window (expectedTtk / actualTtk), 3-kill warmup
 *   - Deadzone [0.90, 1.10], clamped multiplier [0.75, 1.50], Boss clamp [0.85, 1.30]
 *   - Excludes bosses, training dummies, and environmental hazards from the rolling window
 *   - Commits pendingMultiplier -> activeMultiplier only on wave/room transitions (never mid-fight)
 *   - Non-linear stat curves (HP ^0.70, ATK ^0.85, tempo ^0.55, speed 0.90-1.14) to avoid damage sponges
 *
 * Pure zero-build UMD/IIFE module.
 */
(function (root) {
  'use strict';

  const KILL_SOURCE = {
    PLAYER: 'player',
    COMPANION: 'companion',
    HAZARD: 'hazard',
    SCRIPTED: 'scripted',
  };

  const DEFAULTS = {
    windowSize: 10,
    minSamplesBeforeScaling: 3,
    minSampleRatio: 0.40,
    maxSampleRatio: 2.50,
    minMultiplier: 0.75,
    maxMultiplier: 1.50,
    bossMinMultiplier: 0.85,
    bossMaxMultiplier: 1.30,
    deadzoneLow: 0.90,
    deadzoneHigh: 1.10,
    smoothingFactor: 0.25,
    sensitivity: 0.65,
  };

  function clamp(v, lo, hi) {
    return Math.max(lo, Math.min(hi, v));
  }

  function estimateExpectedTtk(enemyDef) {
    if (!enemyDef || typeof enemyDef !== 'object') return 4.0;
    if (Number.isFinite(enemyDef.expectedTtk) && enemyDef.expectedTtk > 0.2) {
      return enemyDef.expectedTtk;
    }
    const hp = Math.max(20, Number(enemyDef.maxHp || enemyDef.hp || 60));
    if (enemyDef.isBoss) {
      return Number(clamp(16.0 + hp / 32.0, 16.0, 48.0).toFixed(2));
    }
    return Number(clamp(2.4 + hp / 28.0, 2.5, 16.0).toFixed(2));
  }

  class DifficultyManager {
    constructor(opts) {
      const cfg = Object.assign({}, DEFAULTS, opts || {});
      this.windowSize = cfg.windowSize;
      this.minSamplesBeforeScaling = cfg.minSamplesBeforeScaling;
      this.minSampleRatio = cfg.minSampleRatio;
      this.maxSampleRatio = cfg.maxSampleRatio;
      this.minMultiplier = cfg.minMultiplier;
      this.maxMultiplier = cfg.maxMultiplier;
      this.bossMinMultiplier = cfg.bossMinMultiplier;
      this.bossMaxMultiplier = cfg.bossMaxMultiplier;
      this.deadzoneLow = cfg.deadzoneLow;
      this.deadzoneHigh = cfg.deadzoneHigh;
      this.smoothingFactor = cfg.smoothingFactor;
      this.sensitivity = cfg.sensitivity;

      this.enabled = opts && opts.enabled !== undefined ? Boolean(opts.enabled) : true;
      this.debugVisible = false;
      this._ttkRatios = [];
      this.rollingPerformanceRatio = 1.0;
      this.activeMultiplier = 1.0;
      this.pendingMultiplier = 1.0;
    }

    setEnabled(flag) {
      this.enabled = Boolean(flag);
      return this.enabled;
    }

    isEnabled() {
      return Boolean(this.enabled);
    }

    setDebugVisible(flag) {
      this.debugVisible = Boolean(flag);
      return this.debugVisible;
    }

    toggleDebugOverlay() {
      this.debugVisible = !this.debugVisible;
      return this.debugVisible;
    }

    reset() {
      this._ttkRatios = [];
      this.rollingPerformanceRatio = 1.0;
      this.activeMultiplier = 1.0;
      this.pendingMultiplier = 1.0;
    }

    getSampleCount() {
      return this._ttkRatios.length;
    }

    estimateExpectedTtk(enemyDef) {
      return estimateExpectedTtk(enemyDef);
    }

    /**
     * Records a kill telemetry sample and updates pendingMultiplier (never activeMultiplier mid-fight).
     */
    reportEnemyKilled(opts) {
      const o = opts || {};
      const killSource = o.killSource || KILL_SOURCE.PLAYER;
      if (killSource !== KILL_SOURCE.PLAYER && killSource !== KILL_SOURCE.COMPANION) {
        return false;
      }
      if (o.isBoss || o.isDummy) {
        return false;
      }
      const expectedTtk = Number(o.expectedTtk);
      const actualTtk = Number(o.actualTtk);
      if (!Number.isFinite(expectedTtk) || !Number.isFinite(actualTtk) || expectedTtk <= 0.05 || actualTtk <= 0.0) {
        return false;
      }

      const safeActual = Math.max(actualTtk, 0.15);
      const rawRatio = expectedTtk / safeActual;
      const clampedRatio = clamp(rawRatio, this.minSampleRatio, this.maxSampleRatio);

      this._ttkRatios.push(clampedRatio);
      while (this._ttkRatios.length > this.windowSize) {
        this._ttkRatios.shift();
      }

      this.rollingPerformanceRatio = this._computeRollingAverage();
      this._recomputePendingMultiplier();
      return true;
    }

    /**
     * Commits pendingMultiplier -> activeMultiplier at wave/room boundaries so live enemies never shift mid-fight.
     */
    commitPendingDifficulty() {
      if (!this.enabled) {
        this.activeMultiplier = 1.0;
        return this.activeMultiplier;
      }
      this.activeMultiplier = this.pendingMultiplier;
      return this.activeMultiplier;
    }

    getSpawnMultiplier(isBoss) {
      if (!this.enabled) return 1.0;
      if (isBoss) {
        return clamp(this.activeMultiplier, this.bossMinMultiplier, this.bossMaxMultiplier);
      }
      return clamp(this.activeMultiplier, this.minMultiplier, this.maxMultiplier);
    }

    computeStatCurves(isBoss) {
      const mult = this.getSpawnMultiplier(Boolean(isBoss));
      if (Math.abs(mult - 1.0) < 0.0005) {
        return { mult: 1.0, hpMult: 1.0, atkMult: 1.0, tempoMult: 1.0, speedMult: 1.0 };
      }
      return {
        mult,
        hpMult: Math.pow(mult, 0.70),
        atkMult: Math.pow(mult, 0.85),
        tempoMult: Math.pow(mult, 0.55),
        speedMult: clamp(1.0 + (mult - 1.0) * 0.25, 0.90, 1.14),
      };
    }

    getSnapshot(bypassed) {
      const isBypassed = Boolean(bypassed);
      return {
        enabled: this.enabled,
        bypassed: isBypassed,
        activeMultiplier: isBypassed || !this.enabled ? 1.0 : this.activeMultiplier,
        pendingMultiplier: isBypassed || !this.enabled ? 1.0 : this.pendingMultiplier,
        rollingRatio: this.rollingPerformanceRatio,
        sampleCount: this._ttkRatios.length,
        windowSize: this.windowSize,
        debugVisible: this.debugVisible,
      };
    }

    _computeRollingAverage() {
      if (this._ttkRatios.length === 0) return 1.0;
      let sum = 0.0;
      for (let i = 0; i < this._ttkRatios.length; i++) {
        sum += this._ttkRatios[i];
      }
      return sum / this._ttkRatios.length;
    }

    _recomputePendingMultiplier() {
      if (this._ttkRatios.length < this.minSamplesBeforeScaling) {
        this.pendingMultiplier = 1.0;
        return;
      }
      const ratio = this.rollingPerformanceRatio;
      let target = 1.0;
      if (ratio >= this.deadzoneLow && ratio <= this.deadzoneHigh) {
        target = 1.0;
      } else if (ratio > this.deadzoneHigh) {
        target = 1.0 + (ratio - this.deadzoneHigh) * this.sensitivity;
      } else {
        target = 1.0 - (this.deadzoneLow - ratio) * this.sensitivity;
      }
      target = clamp(target, this.minMultiplier, this.maxMultiplier);
      const next = this.pendingMultiplier + (target - this.pendingMultiplier) * this.smoothingFactor;
      this.pendingMultiplier = clamp(next, this.minMultiplier, this.maxMultiplier);
    }
  }

  const shared = new DifficultyManager();

  const api = {
    KILL_SOURCE,
    DEFAULTS,
    DifficultyManager,
    estimateExpectedTtk,
    createDifficultyManager(opts) {
      return new DifficultyManager(opts);
    },
    getShared() {
      return shared;
    },
    toggleDebugOverlay() {
      return shared.toggleDebugOverlay();
    },
    resetShared() {
      shared.reset();
    },
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.LOM = root.LOM || {};
    root.LOM.DifficultyManager = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
