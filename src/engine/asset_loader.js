/**
 * Milestone 4: Lightweight Asset Manifest & Preloader with Zero-Breakage Procedural Fallbacks.
 * Attempts to load watercolor backgrounds, portraits, optional drop-in sprite PNGs, and
 * optional external BGM/SFX tracks from assets/. Missing or broken files seamlessly resolve
 * to procedural Canvas art and Web Audio synthesis with zero crashes.
 */
(function (root) {
  'use strict';

  class AssetLoader {
    constructor(options) {
      const opts = options || {};
      this.images = new Map();
      this.audioUrls = new Map();
      this.entries = new Map();
      this.imageLoader = opts.imageLoader || null;
      this.audioProber = opts.audioProber || null;
      this.probeOptional = typeof opts.probeOptional === 'boolean' ? opts.probeOptional : null;
      this.loadedCount = 0;
      this.fallbackCount = 0;
      this.totalCount = 0;
      this.ready = false;
    }

    _probeImage(src, timeoutMs = 1800) {
      if (this.imageLoader) {
        return Promise.resolve().then(() => this.imageLoader(src)).catch(() => null);
      }
      if (typeof Image === 'undefined') {
        return Promise.resolve(null);
      }
      return new Promise((resolve) => {
        let settled = false;
        const img = new Image();
        const timer = setTimeout(() => {
          if (!settled) {
            settled = true;
            resolve(null);
          }
        }, timeoutMs);
        img.onload = () => {
          if (!settled) {
            settled = true;
            clearTimeout(timer);
            resolve(img.naturalWidth > 0 ? img : null);
          }
        };
        img.onerror = () => {
          if (!settled) {
            settled = true;
            clearTimeout(timer);
            resolve(null);
          }
        };
        img.src = src;
      });
    }

    async _probeAudioSources(sources, timeoutMs = 900) {
      const list = Array.isArray(sources) ? sources : [sources];
      for (const src of list) {
        if (!src) continue;
        try {
          if (this.audioProber) {
            const ok = await this.audioProber(src);
            if (ok) return src;
            continue;
          }
          if (typeof fetch !== 'function' || (typeof window !== 'undefined' && window.location && window.location.protocol === 'file:')) {
            continue;
          }
          const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
          const timer = setTimeout(() => { if (ctrl) ctrl.abort(); }, timeoutMs);
          const res = await fetch(src, { method: 'HEAD', signal: ctrl ? ctrl.signal : undefined });
          clearTimeout(timer);
          if (res && res.ok) {
            const ct = (res.headers && res.headers.get && res.headers.get('content-type')) || '';
            if (!ct || !ct.includes('text/html')) {
              return src;
            }
          }
        } catch {
          // Optional drop-in audio missing -> silently fall back to procedural Web Audio synth
        }
      }
      return null;
    }

    _shouldProbeOptional(kind) {
      if (this.probeOptional === true) return true;
      if (this.probeOptional === false) return false;
      // Custom injected loaders/probers (e.g., headless tests or explicit integrations) always probe
      if (kind === 'image' && this.imageLoader) return true;
      if (kind === 'audio' && this.audioProber) return true;
      // Opt-in via ?externalAssets=1 query param for users dropping custom sprites/audio into assets/
      if (typeof window !== 'undefined' && window.location && typeof window.location.search === 'string') {
        if (window.location.search.includes('externalAssets=1')) return true;
      }
      return false;
    }

    async preload(manifest, onProgress) {
      const m = manifest || (root.LOM && root.LOM.Schemas && root.LOM.Schemas.ASSET_MANIFEST) || {};
      const imgList = [
        ...(m.backgrounds || []),
        ...(m.portraits || []),
        ...(m.sprites || []),
      ];
      const audioList = [...(m.audio || [])];
      this.totalCount = imgList.length + audioList.length;
      this.loadedCount = 0;
      this.fallbackCount = 0;
      let completed = 0;

      const emit = (label) => {
        if (typeof onProgress === 'function') {
          const pct = this.totalCount > 0 ? Math.round((completed / this.totalCount) * 100) : 100;
          onProgress({ completed, total: this.totalCount, pct, label });
        }
      };

      const tasks = [];
      for (const item of imgList) {
        tasks.push((async () => {
          const skipOptional = Boolean(item.optional) && !this._shouldProbeOptional('image');
          const timeoutMs = item.optional ? 750 : 2000;
          const img = skipOptional ? null : await this._probeImage(item.src, timeoutMs);
          if (img) {
            this.images.set(item.id, img);
            this.images.set(item.src, img);
            this.entries.set(item.id, { status: 'loaded', fallback: false, src: item.src, kind: 'image' });
            this.entries.set(item.src, { status: 'loaded', fallback: false, src: item.src, kind: 'image' });
            this.loadedCount++;
          } else {
            this.entries.set(item.id, { status: 'fallback', fallback: true, src: item.src, kind: 'image' });
            this.entries.set(item.src, { status: 'fallback', fallback: true, src: item.src, kind: 'image' });
            this.fallbackCount++;
          }
          completed++;
          emit(item.id);
        })());
      }

      for (const item of audioList) {
        tasks.push((async () => {
          const skipOptional = Boolean(item.optional) && !this._shouldProbeOptional('audio');
          const foundUrl = skipOptional ? null : await this._probeAudioSources(item.sources || [item.src], 750);
          if (foundUrl) {
            this.audioUrls.set(item.id, foundUrl);
            this.entries.set(item.id, { status: 'loaded', fallback: false, src: foundUrl, kind: item.kind || 'audio' });
            this.loadedCount++;
          } else {
            this.entries.set(item.id, { status: 'fallback', fallback: true, src: null, kind: item.kind || 'audio' });
            this.fallbackCount++;
          }
          completed++;
          emit(item.id);
        })());
      }

      await Promise.all(tasks);
      this.ready = true;
      return this.getSummary();
    }

    getImage(idOrPath) {
      if (!idOrPath) return null;
      return this.images.get(idOrPath) || null;
    }

    getSprite(key) {
      if (!key) return null;
      return this.images.get(key) || this.images.get(`assets/sprites/${key}.png`) || null;
    }

    getAudioUrl(key) {
      if (!key) return null;
      return this.audioUrls.get(key) || null;
    }

    getStatus(idOrPath) {
      return this.entries.get(idOrPath) || { status: 'fallback', fallback: true, src: null };
    }

    /** Resolve an asset key, seamlessly executing proceduralFn when the external file is missing */
    resolveWithFallback(key, proceduralFn) {
      const img = this.getImage(key) || this.getSprite(key);
      if (img) return { source: 'asset', kind: 'image', value: img };
      const audioUrl = this.getAudioUrl(key);
      if (audioUrl) return { source: 'asset', kind: 'audio', value: audioUrl };
      const procVal = typeof proceduralFn === 'function' ? proceduralFn() : proceduralFn;
      return { source: 'procedural', kind: 'fallback', value: procVal };
    }

    getSummary() {
      return {
        ready: this.ready,
        total: this.totalCount,
        loaded: this.loadedCount,
        fallbacks: this.fallbackCount,
      };
    }
  }

  const assets = new AssetLoader();

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { AssetLoader, assets };
  } else {
    root.LOM = root.LOM || {};
    root.LOM.AssetLoader = AssetLoader;
    root.LOM.Assets = assets;
  }
})(typeof window !== 'undefined' ? window : globalThis);
