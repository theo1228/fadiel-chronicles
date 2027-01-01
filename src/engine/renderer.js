/**
 * Hand-Painted Storybook Watercolor 2.5D Canvas Renderer.
 * Renders soft translucent pigment washes, dappled sunlight, depth-sorted (by Z)
 * expressive 2D sprites, slash arcs, bouncing crystals, and crisp storybook HUD bars.
 */
(function (root) {
  'use strict';

  class WatercolorRenderer {
    constructor(canvas) {
      this.canvas = canvas;
      this.ctx = canvas.getContext('2d');
      this.w = 960;
      this.h = 480;
      this.dpr = (typeof window !== 'undefined' && window.devicePixelRatio) ? Math.min(2, Math.max(1, window.devicePixelRatio)) : 1;
      if (this.dpr > 1 && canvas && typeof canvas.width === 'number') {
        const targetW = Math.round(this.w * this.dpr);
        const targetH = Math.round(this.h * this.dpr);
        if (canvas.width !== targetW || canvas.height !== targetH) {
          canvas.width = targetW;
          canvas.height = targetH;
        }
      }
      this.bgCache = {};
    }

    _getBgImage(src) {
      if (!src) return null;
      const preloaded = root.LOM && root.LOM.Assets && root.LOM.Assets.getImage(src);
      if (preloaded) return preloaded;
      if (typeof Image === 'undefined') return null;
      if (!this.bgCache[src]) {
        const img = new Image();
        img.src = src;
        this.bgCache[src] = img;
      }
      const cached = this.bgCache[src];
      return cached.complete && cached.naturalWidth > 0 ? cached : null;
    }

    render(combat) {
      const ctx = this.ctx;
      if (ctx.setTransform) {
        ctx.setTransform(this.dpr || 1, 0, 0, this.dpr || 1, 0, 0);
      }
      ctx.imageSmoothingEnabled = true;
      if (typeof ctx.imageSmoothingQuality !== 'undefined') {
        ctx.imageSmoothingQuality = 'high';
      }
      const pal = combat.artifact.palette || {
        sky: '#dff2dd',
        washA: '#6ab187',
        washB: '#f2d98a',
        ground: '#6d9b5f',
      };

      ctx.save();
      if (combat.zoomPulse > 0.002) {
        const s = 1 + combat.zoomPulse;
        ctx.translate(this.w / 2, this.h / 2);
        ctx.scale(s, s);
        ctx.translate(-this.w / 2, -this.h / 2);
      }
      if (combat.shake > 0.2) {
        // Directional trauma screen shake: kicks along the strike vector with smooth sine oscillation!
        const dirBiasX = (combat.shakeDirX || 0) * combat.shake * 0.72;
        const dirBiasY = (combat.shakeDirY || 0) * combat.shake * 0.55;
        const oscX = Math.sin(combat.time * 58 + combat.shake) * combat.shake * 0.62;
        const oscY = Math.cos(combat.time * 47 + combat.shake) * combat.shake * 0.45;
        ctx.translate(dirBiasX + oscX, dirBiasY + oscY);
      }

      const camX = combat.cameraX || 0;
      const camY = combat.cameraY || 0;
      const stageW = combat.stageWidth || this.w;
      const stageH = combat.stageHeight || this.h;
      const isOpenField = Boolean(combat.overworldMode && stageH > this.h);

      const bgImg = this._getBgImage(combat.artifact && combat.artifact.bgImage);
      if (!isOpenField) {
        if (bgImg) {
          if (stageW > this.w) {
            // Seamless mirrored horizontal parallax across wide panoramic stages
            const bgScroll = camX * 0.55;
            const firstTile = Math.floor(bgScroll / this.w);
            for (let ti = firstTile; ti <= firstTile + 1; ti++) {
              const tx = ti * this.w - bgScroll;
              ctx.save();
              if (Math.abs(ti) % 2 === 1) {
                ctx.translate(tx + this.w, 0);
                ctx.scale(-1, 1);
                ctx.drawImage(bgImg, 0, 0, this.w, this.h);
              } else {
                ctx.drawImage(bgImg, tx, 0, this.w, this.h);
              }
              ctx.restore();
            }
          } else {
            ctx.drawImage(bgImg, 0, 0, this.w, this.h);
          }
          if (combat.artifact.bgTint) {
            ctx.fillStyle = combat.artifact.bgTint;
            ctx.fillRect(0, 0, this.w, this.h);
          }
          // Milestone 2: Subtle 8-Spirit Dominant Mana Ambient Room Tint!
          if (combat.dominantSpiritMeta && combat.dominantSpiritMeta.ambientTint) {
            ctx.fillStyle = combat.dominantSpiritMeta.ambientTint;
            ctx.fillRect(0, 0, this.w, this.h);
          }
        } else {
          this._drawWatercolorBackdrop(ctx, pal, combat.time);
          this._drawWalkableLane(ctx, pal);
        }
      }

      // ---- WORLD-SPACE 2D CAMERA LAYER (scrolls smoothly in BOTH X & Y across huge open fields!) ----
      ctx.save();
      if (camX > 0.01 || camY > 0.01) ctx.translate(-camX, -camY);

      if (isOpenField) {
        this._drawOpenFieldTerrain(ctx, combat, stageW, stageH, camX, camY, bgImg);
      } else if (combat.overworldMode && stageW > this.w) {
        this._drawOverworldRoadMarkers(ctx, combat, stageW);
      }
      if (combat.synchroActive) {
        this._drawSynchroLink(ctx, combat);
      }
      this._drawManaWell(ctx, combat);
      this._drawDungeonPuzzles(ctx, combat);
      this._drawGroundSigils(ctx, combat);
      const weVisual = combat.getWorldEventHudSnapshot ? combat.getWorldEventHudSnapshot() : null;
      if (weVisual) {
        ctx.save();
        if (weVisual.auraTint) {
          ctx.fillStyle = weVisual.auraTint;
          ctx.fillRect(camX, camY, this.w, this.h);
        }
        const pulse = 0.55 + 0.45 * Math.sin((combat.time || 0) * 3.6);
        ctx.strokeStyle = weVisual.color || '#ffe066';
        ctx.globalAlpha = 0.22 + 0.18 * pulse;
        ctx.lineWidth = weVisual.kind === 'rift' ? 2.6 : 2.0;
        ctx.beginPath();
        ctx.ellipse(stageW * 0.5, isOpenField ? stageH * 0.5 : 362, 165 + pulse * 14, 38 + pulse * 4, 0, 0, Math.PI * 2);
        ctx.stroke();
        if (weVisual.kind === 'surge' || weVisual.kind === 'rift') {
          ctx.setLineDash([8, 6]);
          ctx.beginPath();
          ctx.ellipse(stageW * 0.5, isOpenField ? stageH * 0.5 : 362, 220 - pulse * 10, 50 - pulse * 3, 0, 0, Math.PI * 2);
          ctx.stroke();
          ctx.setLineDash([]);
        }
        ctx.restore();
      }
      if (combat.roomCleared && (combat.exitPortal || (combat.roomExits && (combat.roomExits.east || combat.roomExits.north || combat.roomExits.west || combat.roomExits.south)))) {
        this._drawRoomExitPortal(ctx, combat);
      }
      if (combat.overworldMode) {
        this._drawOverworldLandmarks(ctx, combat);
      }
      this._drawArenaHazards(ctx, combat);
      this._drawFootprints(ctx, combat);
      this._drawGroundImpacts(ctx, combat);
      this._drawMeteorTelegraphs(ctx, combat);
      this._drawEnemyTelegraphs(ctx, combat);
      this._drawTargetReticle(ctx, combat);

      // Depth-sort all 2.5D world scenery, actors, destructible props, chests & crystals by their Z plane
      // with smooth 2.5D Isometric Perspective Z-Depth Scaling (0.91x far lane -> 1.07x foreground lane)!
      const drawables = [];
      const zScale = (z) => this._getZDepthScale(z, combat);
      const pushScaled = (x, z, drawFn) => {
        drawables.push({
          z,
          fn: () => {
            const zs = zScale(z);
            if (Math.abs(zs - 1) > 0.002) {
              ctx.save();
              ctx.translate(x, z);
              ctx.scale(zs, zs);
              ctx.translate(-x, -z);
              drawFn();
              ctx.restore();
            } else {
              drawFn();
            }
          },
        });
      };
      if (isOpenField && Array.isArray(combat.worldScenery)) {
        for (const sc of combat.worldScenery) {
          if (sc.x < camX - 130 || sc.x > camX + this.w + 130 || sc.z < camY - 120 || sc.z > camY + this.h + 150) continue;
          drawables.push({ z: sc.z, fn: () => this._drawWorldSceneryProp(ctx, sc, combat) });
        }
      }
      for (const ch of combat.treasureChests || []) {
        pushScaled(ch.x, ch.z, () => this._drawTreasureChest(ctx, ch, combat.time));
      }
      for (const prop of combat.arenaProps || []) {
        if (prop.intact) {
          pushScaled(prop.x, prop.z, () => this._drawArenaProp(ctx, prop, combat.time));
        }
      }
      for (const cr of combat.crystals) {
        drawables.push({ z: cr.z, fn: () => this._drawCrystal(ctx, cr, combat.time) });
      }
      for (const pk of combat.arenaPickups || []) {
        pushScaled(pk.x, pk.z, () => this._drawManaBerry(ctx, pk, combat.time));
      }
      pushScaled(combat.companion.x, combat.companion.z, () => this._drawPet(ctx, combat.companion, combat));
      if (combat.golem) {
        pushScaled(combat.golem.x, combat.golem.z, () => this._drawGolem(ctx, combat.golem, combat));
      }
      if (combat.storyGuest) {
        pushScaled(combat.storyGuest.x, combat.storyGuest.z, () => this._drawStoryGuest(ctx, combat.storyGuest, combat));
      }
      if (combat.player2) {
        pushScaled(combat.player2.x, combat.player2.z, () => this._drawPlayer2(ctx, combat.player2, combat));
      }
      if (combat.manaSpirit && !combat.manaSpirit.charmed) {
        pushScaled(combat.manaSpirit.x, combat.manaSpirit.z, () => this._drawManaSpirit(ctx, combat.manaSpirit, combat.time));
      }
      for (const ds of combat.dissolves || []) {
        pushScaled(ds.x, ds.z, () => this._drawEnemyDissolve(ctx, ds));
      }
      for (const e of combat.enemies) {
        if (e.hp > 0) {
          pushScaled(e.x, e.z, () => this._drawEnemy(ctx, e, combat));
        }
      }
      for (const pr of combat.projectiles || []) {
        drawables.push({ z: pr.z, fn: () => this._drawProjectile(ctx, pr, combat.time) });
      }
      pushScaled(combat.player.x, combat.player.z, () => this._drawPlayer(ctx, combat.player, combat.heroState, combat));
      drawables.sort((a, b) => a.z - b.z);
      for (const item of drawables) item.fn();

      // World-space Combat VFX, Particles & Floating Numbers
      this._drawSlashRibbons(ctx, combat);
      this._drawImpactSparks(ctx, combat);
      this._drawSpellVfx(ctx, combat);
      this._drawBossSoulVfx(ctx, combat);
      this._drawArmorVfx(ctx, combat);
      this._drawGuestUniteVfx(ctx, combat);
      this._drawGeoSigilVfx(ctx, combat);
      this._drawBazaarSignetVfx(ctx, combat);
      this._drawParticles(ctx, combat.particles);
      this._drawFloatingTexts(ctx, combat.floatingTexts);
      ctx.restore();
      // ---- END WORLD-SPACE CAMERA LAYER ----

      // Screen-space Ambient Motes, Weather, Biome Atmosphere, Spirit Summon & HUD
      this._drawAmbientMotes(ctx, combat.time, combat.artifact && combat.artifact.primaryElement, combat);
      if (combat.spiritSummonVisual) {
        this._drawSpiritSummon(ctx, combat);
      }
      this._drawBiomeAtmosphere(ctx, combat);
      this._drawWeather(ctx, combat);

      // Storybook vignette frame, hitstop impact flash, iris-wipe / parchment room transition (respecting reducedFlash!), combat HUD & Ring Menu
      const reducedFlash = Boolean(combat.feelSettings && combat.feelSettings.reducedFlash);
      if ((combat.roomTransitionTimer || 0) > 0) {
        const progress = Math.max(0, Math.min(1, combat.roomTransitionTimer / 0.45));
        ctx.save();
        if (reducedFlash) {
          ctx.fillStyle = `rgba(42, 31, 24, ${progress * 0.35})`;
          ctx.fillRect(0, 0, this.w, this.h);
        } else {
          // Artistic Storybook Iris-Wipe with warm parchment veil
          const cx = this.w * 0.5;
          const cy = this.h * 0.52;
          const maxR = Math.hypot(cx, cy) + 30;
          const irisR = Math.max(20, maxR * (1 - progress * 0.88));
          ctx.fillStyle = `rgba(247, 236, 206, ${Math.min(0.92, progress * 1.15)})`;
          ctx.beginPath();
          ctx.rect(0, 0, this.w, this.h);
          ctx.arc(cx, cy, irisR, 0, Math.PI * 2, true);
          ctx.fill('evenodd');
        }
        ctx.restore();
      }
      if (!reducedFlash && (combat.hitstopFlash || 0) > 0) {
        ctx.save();
        ctx.fillStyle = `rgba(255, 250, 224, ${Math.min(0.22, combat.hitstopFlash * 1.6)})`;
        ctx.fillRect(0, 0, this.w, this.h);
        ctx.restore();
      }
      this._drawPaperGrain(ctx);
      this._drawVignette(ctx, combat);
      this._drawCombatHUD(ctx, combat);
      if (combat.ringMenuOpen) {
        this._drawRingMenuOverlay(ctx, combat);
      }

      ctx.restore();
    }

    _drawGuestUniteVfx(ctx, combat) {
      const list = combat && combat.guestUniteVfx;
      if (!Array.isArray(list) || list.length === 0) return;
      const reduced = Boolean(combat.feelSettings && combat.feelSettings.reducedFlash);
      for (const fx of list) {
        const t = Math.max(0, Math.min(1, fx.life / (fx.maxLife || 0.95)));
        const p = 1 - t;
        const alpha = (reduced ? 0.42 : 0.88) * t;
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.strokeStyle = fx.color || '#ffe066';
        ctx.fillStyle = fx.color || '#ffe066';

        // Watercolor Dual-Unite Starburst linking Hero + Story Guest
        const cx = (fx.x + fx.px) * 0.5;
        const cz = (fx.z + fx.pz) * 0.5 - 20;
        const rad = 45 + p * 220;
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        ctx.ellipse(cx, cz, rad, rad * 0.42, 0, 0, Math.PI * 2);
        ctx.stroke();

        // Guest-specific signature geometry
        if (fx.kind === 'prism_rays' || fx.kind === 'clockwork_pendulum') {
          const rays = fx.kind === 'prism_rays' ? 7 : 12;
          for (let i = 0; i < rays; i++) {
            const ang = (i / rays) * Math.PI * 2 + p * 1.4;
            ctx.lineWidth = 2.4;
            ctx.beginPath();
            ctx.moveTo(cx, cz);
            ctx.lineTo(cx + Math.cos(ang) * rad * 1.25, cz + Math.sin(ang) * rad * 0.58);
            ctx.stroke();
          }
        } else if (fx.kind === 'ember_rain' || fx.kind === 'spectral_broadside') {
          for (let i = 0; i < 6; i++) {
            const sx = cx - 180 + i * 72 + p * (fx.facing || 1) * 90;
            const sy = cz - 90 + p * 130 + (i % 2) * 24;
            ctx.beginPath();
            ctx.arc(sx, sy, 10 + (1 - p) * 8, 0, Math.PI * 2);
            ctx.fill();
          }
        } else {
          // Royal Teacup Dome / Lily Crest / Zephyr Spiral / Hourglass Vortex
          ctx.lineWidth = 2.2;
          ctx.setLineDash([8, 6]);
          ctx.beginPath();
          ctx.ellipse(cx, cz, rad * 0.68, rad * 0.30, p * 0.6, 0, Math.PI * 2);
          ctx.stroke();
          ctx.setLineDash([]);
        }
        ctx.restore();
      }
    }

    _drawGeoSigilVfx(ctx, combat) {
      const list = combat && combat.geoSigilVfx;
      if (!Array.isArray(list) || list.length === 0) return;
      const reduced = Boolean(combat.feelSettings && combat.feelSettings.reducedFlash);
      for (const fx of list) {
        const t = Math.max(0, Math.min(1, fx.life / (fx.maxLife || 0.85)));
        const p = 1 - t;
        const alpha = (reduced ? 0.42 : 0.88) * t;
        const rx = 28 + p * ((fx.rad || 185) * 0.72);
        const ry = rx * 0.44;
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.strokeStyle = fx.color || '#ffe066';
        ctx.fillStyle = fx.color || '#ffe066';

        // Outer glowing Mana Conduit Rune-Ring
        ctx.lineWidth = 3.2;
        ctx.beginPath();
        ctx.ellipse(fx.x, fx.z, rx, ry, 0, 0, Math.PI * 2);
        ctx.stroke();

        // Inner dashed geometric astrolabe ring
        ctx.lineWidth = 1.8;
        ctx.setLineDash([7, 5]);
        ctx.beginPath();
        ctx.ellipse(fx.x, fx.z, rx * 0.68, ry * 0.68, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);

        // 8 rotating Mana Conduit nodes & inscribed circuit spokes
        for (let i = 0; i < 8; i++) {
          const ang = (i / 8) * Math.PI * 2 + p * 1.6;
          const nx = fx.x + Math.cos(ang) * rx;
          const ny = fx.z + Math.sin(ang) * ry;
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(fx.x, fx.z);
          ctx.lineTo(nx, ny);
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(nx, ny, 3.2 + (1 - p) * 2.2, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
    }

    _drawBazaarSignetVfx(ctx, combat) {
      const list = combat && combat.bazaarSignetVfx;
      if (!Array.isArray(list) || list.length === 0) return;
      const reduced = Boolean(combat.feelSettings && combat.feelSettings.reducedFlash);
      for (const fx of list) {
        const t = Math.max(0, Math.min(1, fx.life / (fx.maxLife || 0.85)));
        const p = 1 - t;
        const alpha = (reduced ? 0.42 : 0.90) * t;
        const rx = 26 + p * ((fx.rad || 185) * 0.74);
        const ry = rx * 0.42;
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.strokeStyle = fx.color || '#ffd43b';
        ctx.fillStyle = '#ffe066';

        // Golden starburst wave
        ctx.lineWidth = 3.0;
        ctx.beginPath();
        ctx.ellipse(fx.x, fx.z, rx, ry, 0, 0, Math.PI * 2);
        ctx.stroke();

        // 10 orbiting spinning Lucre coins spiraling upward/outward
        for (let i = 0; i < 10; i++) {
          const ang = (i / 10) * Math.PI * 2 + p * 3.1;
          const cx = fx.x + Math.cos(ang) * rx * 0.92;
          const cy = fx.z + Math.sin(ang) * ry * 0.92 - p * 36 - (i % 3) * 8;
          const spinW = Math.max(1.5, Math.abs(Math.cos(p * 9 + i)) * 5.2);
          ctx.beginPath();
          ctx.ellipse(cx, cy, spinW, 5.2, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.lineWidth = 1.1;
          ctx.stroke();
        }
        ctx.restore();
      }
    }

    _drawArmorVfx(ctx, combat) {
      const list = combat && combat.armorVfx;
      if (!Array.isArray(list) || list.length === 0) return;
      const reduced = Boolean(combat.feelSettings && combat.feelSettings.reducedFlash);
      for (const fx of list) {
        const t = Math.max(0, Math.min(1, fx.life / (fx.maxLife || 0.5)));
        const p = 1 - t;
        ctx.save();
        ctx.globalAlpha = (reduced ? 0.38 : 0.78) * t;
        ctx.strokeStyle = fx.color || '#ae3ec9';
        ctx.lineWidth = 2.8;
        const rad = 24 + p * 86;
        ctx.beginPath();
        ctx.ellipse(fx.x, fx.z - 16, rad, rad * 0.52, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
    }

    _drawBossSoulVfx(ctx, combat) {
      const list = combat && combat.bossSoulVfx;
      if (!Array.isArray(list) || list.length === 0) return;
      const reduced = Boolean(combat.feelSettings && combat.feelSettings.reducedFlash);
      for (const fx of list) {
        const t = Math.max(0, Math.min(1, fx.life / (fx.maxLife || 0.68)));
        const p = 1 - t;
        const alpha = (reduced ? 0.42 : 0.85) * t;
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.strokeStyle = fx.color || '#ffe066';
        ctx.lineWidth = 3.2;
        const rad = 26 + p * 124;
        ctx.beginPath();
        ctx.ellipse(fx.x, fx.z - 6, rad, rad * 0.44, 0, 0, Math.PI * 2);
        ctx.stroke();

        // Inner rune ring & radiant spokes
        ctx.lineWidth = 1.8;
        ctx.setLineDash([7, 5]);
        ctx.beginPath();
        ctx.ellipse(fx.x, fx.z - 6, rad * 0.66, rad * 0.28, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);

        if (fx.kind === 'dragon_breath') {
          const dir = fx.facing || 1;
          const grad = ctx.createLinearGradient(fx.x, fx.z - 28, fx.x + dir * 360, fx.z - 28);
          grad.addColorStop(0, fx.color || '#fab005');
          grad.addColorStop(1, 'rgba(255,255,255,0)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.roundRect(dir > 0 ? fx.x : fx.x - 360, fx.z - 46, 360, 32 * (0.4 + t * 0.6), 14);
          ctx.fill();
        } else {
          ctx.fillStyle = fx.color || '#ffe066';
          ctx.globalAlpha = alpha * 0.24;
          ctx.beginPath();
          ctx.ellipse(fx.x, fx.z - 12, rad * 0.82, rad * 0.36, 0, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
    }

    _drawSpellVfx(ctx, combat) {
      const list = combat && combat.spellVfx;
      if (!Array.isArray(list) || list.length === 0) return;
      const reducedFlash = Boolean(combat.feelSettings && combat.feelSettings.reducedFlash);
      for (const fx of list) {
        const t = Math.max(0, Math.min(1, fx.life / (fx.maxLife || 0.7)));
        const prog = 1 - t;
        const alpha = (reducedFlash ? 0.45 : 0.82) * t;
        ctx.save();
        ctx.globalAlpha = alpha;
        if (fx.kind === 'solar_beam') {
          const x0 = fx.x + fx.facing * 20;
          const x1 = fx.facing > 0 ? this.w - 10 : 10;
          const h = Math.max(4, (fx.isSpellweave ? 34 : 24) * t);
          ctx.fillStyle = fx.color;
          ctx.fillRect(Math.min(x0, x1), fx.z - 28 - h / 2, Math.abs(x1 - x0), h);
          ctx.fillStyle = fx.accent;
          ctx.fillRect(Math.min(x0, x1), fx.z - 28 - h * 0.25, Math.abs(x1 - x0), h * 0.5);
        } else if (fx.kind === 'eclipse_vortex') {
          const r = Math.max(8, (1 - prog * 0.55) * 95);
          ctx.strokeStyle = fx.color;
          ctx.lineWidth = 4;
          ctx.beginPath();
          ctx.ellipse(fx.x, fx.z - 12, r, r * 0.42, 0, 0, Math.PI * 2);
          ctx.stroke();
          ctx.fillStyle = 'rgba(42, 18, 72, 0.55)';
          ctx.beginPath();
          ctx.ellipse(fx.x, fx.z - 12, r * 0.65, r * 0.28, 0, 0, Math.PI * 2);
          ctx.fill();
        } else if (fx.kind === 'mana_bloom' || fx.kind === 'golden_aegis') {
          const r = Math.max(10, 26 + prog * 115);
          ctx.strokeStyle = fx.color;
          ctx.lineWidth = 3.2;
          ctx.beginPath();
          ctx.ellipse(fx.x, fx.z - 8, r, r * 0.44, 0, 0, Math.PI * 2);
          ctx.stroke();
          ctx.fillStyle = fx.accent;
          ctx.globalAlpha = alpha * 0.28;
          ctx.beginPath();
          ctx.arc(fx.x, fx.z - 24, r * 0.52, 0, Math.PI * 2);
          ctx.fill();
        } else if (fx.kind === 'crimson_meteor') {
          const dropY = (1 - Math.min(1, prog * 2.2)) * 240;
          const r = Math.max(8, 28 + prog * 70);
          ctx.fillStyle = fx.color;
          ctx.beginPath();
          ctx.arc(fx.x, fx.z - 22 - dropY, 24 * t + 6, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = fx.accent;
          ctx.lineWidth = 3.5;
          ctx.beginPath();
          ctx.ellipse(fx.x, fx.z, r, r * 0.36, 0, 0, Math.PI * 2);
          ctx.stroke();
        } else if (fx.kind === 'terra_fissure') {
          const r = Math.max(12, 30 + prog * 130);
          ctx.strokeStyle = fx.color;
          ctx.lineWidth = 5;
          ctx.beginPath();
          ctx.moveTo(fx.x - r, fx.z + 4);
          ctx.lineTo(fx.x - r * 0.4, fx.z - 10);
          ctx.lineTo(fx.x + r * 0.35, fx.z + 8);
          ctx.lineTo(fx.x + r, fx.z - 6);
          ctx.stroke();
        } else if (fx.kind === 'tempest_cyclone') {
          for (let ring = 0; ring < 3; ring++) {
            const ry = fx.z - 10 - ring * 26 - prog * 18;
            const rr = Math.max(8, (24 + ring * 18) * (0.7 + prog * 0.5));
            ctx.strokeStyle = ring % 2 === 0 ? fx.color : fx.accent;
            ctx.lineWidth = 2.6;
            ctx.beginPath();
            ctx.ellipse(fx.x, ry, rr, rr * 0.34, 0, 0, Math.PI * 2);
            ctx.stroke();
          }
        } else if (fx.kind === 'tidal_surge') {
          const waveX = fx.x + fx.facing * (prog * 360);
          ctx.fillStyle = fx.color;
          ctx.beginPath();
          ctx.ellipse(waveX, fx.z - 18, 42, 74, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = fx.accent;
          ctx.lineWidth = 3;
          ctx.stroke();
        }
        ctx.restore();
      }
    }

    _drawSlashRibbons(ctx, combat) {
      const ribbons = combat && combat.slashRibbons;
      if (!Array.isArray(ribbons) || ribbons.length === 0) return;
      const reducedFlash = Boolean(combat.feelSettings && combat.feelSettings.reducedFlash);
      for (const rb of ribbons) {
        const t = Math.max(0, Math.min(1, rb.life / (rb.maxLife || 0.25)));
        const alphaScale = reducedFlash ? 0.55 : 0.92;
        const cx = rb.x;
        const cy = rb.z - (rb.y || 0) - 26;
        const ccw = rb.facing === -1;
        ctx.save();
        ctx.lineCap = 'round';
        // Outer elemental watercolor wash
        ctx.globalAlpha = t * 0.52 * alphaScale;
        ctx.strokeStyle = rb.washColor || '#e0a526';
        ctx.lineWidth = (rb.width || 10) * (0.65 + t * 0.55);
        ctx.beginPath();
        ctx.arc(cx, cy, rb.radius || 44, rb.startAngle, rb.endAngle, ccw);
        ctx.stroke();
        // Bright ink-cream inner core
        ctx.globalAlpha = t * 0.85 * alphaScale;
        ctx.strokeStyle = rb.coreColor || '#fffdf5';
        ctx.lineWidth = Math.max(2.2, (rb.width || 10) * 0.34 * t);
        ctx.beginPath();
        ctx.arc(cx, cy, (rb.radius || 44) + 2, rb.startAngle, rb.endAngle, ccw);
        ctx.stroke();
        // Leading-edge tip spark
        if (!reducedFlash) {
          const tipX = cx + Math.cos(rb.endAngle) * (rb.radius || 44);
          const tipY = cy + Math.sin(rb.endAngle) * (rb.radius || 44);
          ctx.globalAlpha = t * 0.9;
          ctx.fillStyle = rb.glowColor || '#ffe066';
          ctx.beginPath();
          ctx.arc(tipX, tipY, rb.kind === 'charged' || rb.kind === 'finisher' ? 5.2 * t : 3.2 * t, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
    }

    /** Directional Anime Hit-Impact Starbursts (expanding shock-rings + radial slash-sparks + crit lens flare!) */
    _drawImpactSparks(ctx, combat) {
      const sparks = combat && combat.impactSparks;
      if (!Array.isArray(sparks) || sparks.length === 0) return;
      const reducedFlash = Boolean(combat.feelSettings && combat.feelSettings.reducedFlash);
      for (const sp of sparks) {
        const pct = Math.max(0, Math.min(1, sp.life / Math.max(0.01, sp.maxLife)));
        const prog = 1 - pct;
        const cx = sp.x;
        const cy = sp.z - (sp.y || 34);
        const col = sp.color || '#ffe066';
        const baseR = sp.isCrit ? 34 : sp.isHeavy ? 26 : 18;
        ctx.save();
        ctx.translate(cx, cy);
        // 1. Expanding shockwave impact ring
        ctx.globalAlpha = pct * (reducedFlash ? 0.45 : 0.78);
        ctx.strokeStyle = col;
        ctx.lineWidth = (sp.isCrit ? 4.2 : 2.6) * pct + 0.8;
        ctx.beginPath();
        ctx.arc(0, 0, baseR * (0.28 + prog * 1.15), 0, Math.PI * 2);
        ctx.stroke();

        // 2. Directional razor impact speed-sparks spraying outward along strike vector
        const count = sp.isCrit ? 8 : sp.isHeavy ? 7 : 5;
        ctx.lineCap = 'round';
        for (let i = 0; i < count; i++) {
          const spread = ((i / Math.max(1, count - 1)) - 0.5) * 2.1 + Math.sin((sp.seed || 0) + i * 2.3) * 0.25;
          const ang = (sp.dir < 0 ? Math.PI : 0) + spread;
          const r0 = baseR * (0.18 + prog * 0.65);
          const r1 = baseR * (0.55 + prog * 1.45);
          ctx.globalAlpha = pct * (reducedFlash ? 0.5 : 0.90);
          ctx.strokeStyle = i % 2 === 0 ? '#ffffff' : col;
          ctx.lineWidth = (i % 2 === 0 ? 2.6 : 1.9) * pct + 0.6;
          ctx.beginPath();
          ctx.moveTo(Math.cos(ang) * r0, Math.sin(ang) * r0);
          ctx.lineTo(Math.cos(ang) * r1, Math.sin(ang) * r1);
          ctx.stroke();
        }

        // 3. Golden 4-Point Anime Cross-Lens Flare Flash on Crits & Heavy Slams!
        if (!reducedFlash && (sp.isCrit || sp.isHeavy)) {
          const flareR = baseR * (0.95 - prog * 0.35);
          ctx.globalAlpha = pct * 0.92;
          ctx.fillStyle = '#ffffff';
          ctx.strokeStyle = col;
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          for (let k = 0; k < 8; k++) {
            const ka = (k * Math.PI) / 4;
            const rr = k % 2 === 0 ? flareR : flareR * 0.18;
            if (k === 0) ctx.moveTo(Math.cos(ka) * rr, Math.sin(ka) * rr);
            else ctx.lineTo(Math.cos(ka) * rr, Math.sin(ka) * rr);
          }
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        }
        ctx.restore();
      }
    }

    _drawAmbientMotes(ctx, t, primaryEl, combat) {
      // Milestone 4: Zone-aware storybook ambient particles (low-cost, 16-22 particles)
      const artId = combat && combat.artifact && combat.artifact.id;
      const isTownOrMeadow = artId === 'mailbox' || artId === 'amber_harp' || Boolean(combat && combat.encounter && combat.encounter.isDojo);
      const isBossOrEmber =
        Boolean(combat && combat.getActiveBoss && combat.getActiveBoss()) ||
        primaryEl === 'fire' ||
        artId === 'crown_of_thorns' ||
        artId === 'flame_crystal';

      const moteColors = {
        earth: '#dff7b0',
        fire: '#ffb35c',
        water: '#a8e6ff',
        wind: '#c7ffe0',
        light: '#ffe896',
        dark: '#dec2ff',
      };
      ctx.save();

      // Gentle breathing dappled sunbeams
      ctx.globalAlpha = isBossOrEmber ? 0.05 : 0.08 + Math.sin(t * 1.1) * 0.025;
      ctx.fillStyle = isBossOrEmber ? '#ffd0a6' : '#fff5c2';
      for (let i = 0; i < 3; i++) {
        const bx = 170 + i * 280;
        ctx.beginPath();
        ctx.moveTo(bx, 0);
        ctx.lineTo(bx + 70, 0);
        ctx.lineTo(bx - 65, 320);
        ctx.lineTo(bx - 125, 320);
        ctx.closePath();
        ctx.fill();
      }

      if (isTownOrMeadow) {
        // Falling soft storybook cherry/cream petals drifting diagonally
        const petalColors = ['#ffd6e0', '#fff0d4', '#ffccd5', '#e8f7d4'];
        for (let i = 0; i < 18; i++) {
          const px = (i * 61 + t * (22 + (i % 3) * 8) + Math.sin(t * 1.6 + i) * 18) % (this.w + 40) - 20;
          const py = (i * 37 + t * (26 + (i % 4) * 7)) % (this.h - 20);
          const rot = t * (1.2 + (i % 3) * 0.4) + i;
          ctx.save();
          ctx.translate(px, py);
          ctx.rotate(rot);
          ctx.globalAlpha = 0.62;
          ctx.fillStyle = petalColors[i % petalColors.length];
          ctx.beginPath();
          ctx.ellipse(0, 0, 4.2, 2.2, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      } else if (isBossOrEmber) {
        // Rising glowing embers & warm atmospheric dust in Boss / Fire / Thornspire arenas
        for (let i = 0; i < 20; i++) {
          const ex = (i * 53 + Math.sin(t * 1.8 + i) * 24 + t * 8) % this.w;
          const ey = this.h - ((i * 31 + t * (34 + (i % 5) * 9)) % (this.h - 30));
          ctx.globalAlpha = 0.35 + 0.45 * Math.abs(Math.sin(t * 3 + i));
          ctx.fillStyle = i % 3 === 0 ? '#ffe066' : i % 2 === 0 ? '#ff7b54' : '#f2d0a7';
          ctx.beginPath();
          ctx.arc(ex, ey, 1.5 + (i % 3) * 0.9, 0, Math.PI * 2);
          ctx.fill();
        }
      } else {
        // Drifting golden mana motes & gentle pollen
        ctx.fillStyle = moteColors[primaryEl] || '#ffe896';
        for (let i = 0; i < 18; i++) {
          const mx = (i * 73 + t * (12 + (i % 4) * 5)) % this.w;
          const my = 44 + ((i * 49 + Math.sin(t * 1.4 + i) * 26) % 280);
          ctx.globalAlpha = 0.45 + 0.35 * Math.sin(t * 2.2 + i);
          ctx.beginPath();
          ctx.arc(mx, my, 1.8 + (i % 3) * 0.9, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.restore();
    }

    _drawWatercolorBackdrop(ctx, pal, t) {
      // Base warm parchment sky gradient
      const skyG = ctx.createLinearGradient(0, 0, 0, 270);
      skyG.addColorStop(0, '#fcf6e6');
      skyG.addColorStop(0.55, pal.sky);
      skyG.addColorStop(1, pal.washA);
      ctx.fillStyle = skyG;
      ctx.fillRect(0, 0, this.w, this.h);

      // Translucent watercolor pigment washes
      const washes = [
        { x: 180, y: 95, r: 210, c: pal.washB, a: 0.28 },
        { x: 520, y: 120, r: 240, c: pal.washA, a: 0.24 },
        { x: 810, y: 85, r: 200, c: pal.washB, a: 0.26 },
      ];
      for (const w of washes) {
        const g = ctx.createRadialGradient(w.x, w.y, 12, w.x, w.y, w.r);
        g.addColorStop(0, w.c);
        g.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.save();
        ctx.globalAlpha = w.a;
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(w.x, w.y, w.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Soft painted distant hills
      ctx.save();
      ctx.fillStyle = pal.washA;
      ctx.globalAlpha = 0.42;
      ctx.beginPath();
      ctx.moveTo(0, 250);
      ctx.quadraticCurveTo(180, 145, 370, 218);
      ctx.quadraticCurveTo(610, 130, 960, 225);
      ctx.lineTo(960, 280);
      ctx.lineTo(0, 280);
      ctx.closePath();
      ctx.fill();

      // Storybook tree canopies / silhouette arches along back ridge
      ctx.fillStyle = '#3f6a4b';
      ctx.globalAlpha = 0.45;
      const trees = [70, 165, 290, 445, 620, 760, 885];
      trees.forEach((tx, idx) => {
        const tr = 42 + (idx % 3) * 14;
        ctx.beginPath();
        ctx.arc(tx, 215 - (idx % 2) * 16, tr, 0, Math.PI * 2);
        ctx.fill();
      });

      // Dappled warm golden sunbeams
      ctx.globalAlpha = 0.14 + Math.sin(t * 1.1) * 0.03;
      ctx.fillStyle = '#fff3b8';
      for (let i = 0; i < 4; i++) {
        const bx = 130 + i * 220;
        ctx.beginPath();
        ctx.moveTo(bx, 0);
        ctx.lineTo(bx + 75, 0);
        ctx.lineTo(bx - 60, 310);
        ctx.lineTo(bx - 125, 310);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    }

    _drawWalkableLane(ctx, pal) {
      // Main 2.5D walkable ground plane (z: 262..480)
      const g = ctx.createLinearGradient(0, 258, 0, this.h);
      g.addColorStop(0, pal.ground);
      g.addColorStop(0.28, '#d9c69e');
      g.addColorStop(0.75, '#cbb185');
      g.addColorStop(1, '#9f855c');
      ctx.fillStyle = g;
      ctx.fillRect(0, 258, this.w, this.h - 258);

      // Soft mossy upper border edge
      ctx.fillStyle = pal.ground;
      ctx.globalAlpha = 0.65;
      ctx.fillRect(0, 256, this.w, 16);
      ctx.globalAlpha = 1;

      // Subtle painted flagstones & wildflower tufts for depth cues
      ctx.save();
      for (let i = 0; i < 14; i++) {
        const sx = 48 + i * 68 + (i % 2) * 12;
        const sy = 305 + (i % 3) * 44;
        ctx.fillStyle = 'rgba(255, 248, 224, 0.25)';
        ctx.beginPath();
        ctx.ellipse(sx, sy, 22, 8, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      const flowers = [
        [90, 272, '#ffd166'], [260, 269, '#ff9aa2'], [520, 274, '#fff3b0'],
        [740, 270, '#c7ceea'], [860, 273, '#ffd166'], [140, 456, '#ff9aa2'],
        [420, 460, '#fff3b0'], [780, 458, '#a8e6cf'],
      ];
      for (const [fx, fy, fc] of flowers) {
        ctx.fillStyle = fc;
        ctx.beginPath();
        ctx.arc(fx, fy, 3.5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    _drawShadow(ctx, x, z, rx, ry, yHeight = 0) {
      const scale = Math.max(0.45, 1 - yHeight / 180);
      ctx.save();
      ctx.fillStyle = 'rgba(42, 30, 22, 0.30)';
      ctx.beginPath();
      ctx.ellipse(x, z + 6, rx * scale, ry * scale, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    _drawPlayer(ctx, p, heroState, combat) {
      // Hero Class Light/Dark Ground Aura Ring (subtle watercolor halo around feet)
      const clsHud = combat && combat.getHeroClassHudSnapshot ? combat.getHeroClassHudSnapshot() : null;
      if (clsHud && clsHud.tier >= 2) {
        const reducedFlash = Boolean(combat.feelSettings && combat.feelSettings.reducedFlash);
        const pulse = reducedFlash ? 1.0 : 0.92 + Math.sin((combat.time || 0) * 4.2) * 0.08;
        const rx = (clsHud.tier >= 4 ? 32 : clsHud.tier === 3 ? 27 : 22) * pulse;
        const ry = rx * 0.36;
        ctx.save();
        ctx.globalAlpha = reducedFlash ? 0.35 : 0.55;
        ctx.strokeStyle = clsHud.color;
        ctx.lineWidth = clsHud.tier >= 4 ? 2.6 : 1.8;
        ctx.beginPath();
        ctx.ellipse(p.x, p.z + 5, rx, ry, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = clsHud.auraColor;
        ctx.beginPath();
        ctx.ellipse(p.x, p.z + 5, rx * 0.82, ry * 0.82, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      // Armor & Mantle Smithy Visual Aura / Jumi Prism Shield Dome around Hero
      const armHud = combat && combat.getArmorSmithyHudSnapshot ? combat.getArmorSmithyHudSnapshot() : null;
      if (armHud && (armHud.prismShield > 0 || armHud.isThreePiece)) {
        const reducedFlash = Boolean(combat.feelSettings && combat.feelSettings.reducedFlash);
        ctx.save();
        if (armHud.prismShield > 0) {
          ctx.globalAlpha = reducedFlash ? 0.25 : 0.42;
          ctx.strokeStyle = '#e599f7';
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.ellipse(p.x, p.z - 22 - (p.y || 0), 26, 32, 0, 0, Math.PI * 2);
          ctx.stroke();
          ctx.fillStyle = 'rgba(174, 62, 201, 0.14)';
          ctx.fill();
        } else if (armHud.isThreePiece) {
          ctx.globalAlpha = reducedFlash ? 0.24 : 0.38;
          ctx.strokeStyle = armHud.color || '#ffe066';
          ctx.lineWidth = 1.6;
          ctx.setLineDash([5, 4]);
          ctx.beginPath();
          ctx.ellipse(p.x, p.z + 2, 26, 10, 0, 0, Math.PI * 2);
          ctx.stroke();
          ctx.setLineDash([]);
        }
        ctx.restore();
      }
      // Trent's Mana Greenhouse Active Botanical Dew Floating Petals around Hero
      const dewHudP = combat && combat.getGreenhouseDewHudSnapshot ? combat.getGreenhouseDewHudSnapshot() : null;
      if (dewHudP) {
        const reducedFlash = Boolean(combat.feelSettings && combat.feelSettings.reducedFlash);
        const t = combat.time || 0;
        ctx.save();
        ctx.globalAlpha = reducedFlash ? 0.35 : 0.72;
        ctx.fillStyle = dewHudP.color || '#69db7c';
        for (let i = 0; i < 3; i++) {
          const ang = t * 2.2 + (i * Math.PI * 2) / 3;
          const px = p.x + Math.cos(ang) * 24;
          const py = p.z - 22 - (p.y || 0) + Math.sin(ang) * 10;
          ctx.beginPath();
          ctx.ellipse(px, py, 3.6, 2.0, ang, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
      if (root.LOM && root.LOM.SpritesLoM && root.LOM.SpritesLoM.drawHero) {
        root.LOM.SpritesLoM.drawHero(ctx, p, heroState, combat);
        return;
      }
      // Dash & Step 20 Mana Overdrive rainbow afterimages
      for (const a of p.afterimages) {
        ctx.save();
        ctx.globalAlpha = a.alpha * 0.65;
        ctx.fillStyle = a.prism ? '#72efdd' : '#ffe999';
        ctx.beginPath();
        ctx.ellipse(a.x, a.z - 22, 14, 22, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      this._drawShadow(ctx, p.x, p.z, 19, 7, p.y);
      const bob = p.state === 'move' ? Math.abs(Math.sin(p.animPhase)) * 5 : Math.sin(p.animPhase) * 1.6;
      const py = p.z - p.y - bob;

      ctx.save();
      ctx.translate(p.x, py);
      if (p.invuln > 0 && Math.floor(p.invuln * 24) % 2 === 0 && p.state !== 'dash') {
        ctx.globalAlpha = 0.55;
      }

      // Step 16: Tempered Weapon Tier Aura (+3 Runed / +6 Mythril / +9 Celestial) & Shadowstep Counter-Crit Halo!
      const tLv = (heroState && heroState.weapon && heroState.weapon.temperLevel) || 0;
      if (tLv >= 3) {
        const auraColor = tLv >= 9 ? '#72efdd' : tLv >= 6 ? '#ffe066' : '#f4a261';
        ctx.save();
        ctx.globalAlpha = 0.22 + Math.sin(p.animPhase * 1.6) * 0.08;
        ctx.strokeStyle = auraColor;
        ctx.lineWidth = tLv >= 9 ? 3.2 : 2.2;
        ctx.beginPath();
        ctx.ellipse(0, -18, 22, 30, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
      // Step 20: Mana Overdrive Blazing Golden-Prism Aura around Hero!
      if (p.overdriveTimer > 0) {
        ctx.save();
        ctx.globalAlpha = 0.28 + Math.sin(p.animPhase * 3.5) * 0.12;
        const odG = ctx.createRadialGradient(0, -22, 4, 0, -22, 36);
        odG.addColorStop(0, '#ffe066');
        odG.addColorStop(0.6, '#72efdd');
        odG.addColorStop(1, 'rgba(255, 224, 102, 0)');
        ctx.fillStyle = odG;
        ctx.beginPath();
        ctx.arc(0, -22, 36, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      // Step 26: Classic Secret/Legend of Mana Hold-to-Charge Heavy Power Ring beneath Hero!
      if (p.chargeTime > 0.08) {
        const cPct = Math.min(1, p.chargeTime / 0.45);
        const ready = cPct >= 1;
        ctx.save();
        ctx.strokeStyle = ready ? '#ffe066' : '#72efdd';
        ctx.lineWidth = ready ? 3.5 : 2.2;
        ctx.beginPath();
        ctx.ellipse(0, 0, 26, 10, 0, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * cPct);
        ctx.stroke();
        if (ready) {
          ctx.fillStyle = '#ffe066';
          ctx.font = 'bold 9px sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('⚡ CHARGED!', 0, -64);
        }
        ctx.restore();
      }
      if (p.shadowstepCritTimer > 0) {
        ctx.save();
        ctx.strokeStyle = '#e0aaff';
        ctx.lineWidth = 2.6;
        ctx.setLineDash([5, 4]);
        ctx.beginPath();
        ctx.ellipse(0, -20, 26, 34, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#ffe066';
        ctx.font = 'bold 9px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('★ CRIT READY', 0, -56);
        ctx.restore();
      }

      // Jumi Gem-Core Workshop: Orbiting crystalline facets around the Hero!
      const jumiVisual = combat.getJumiHudSnapshot ? combat.getJumiHudSnapshot() : null;
      if (jumiVisual && jumiVisual.colors && jumiVisual.colors.length > 0) {
        ctx.save();
        const t = combat.time || 0;
        const flare = jumiVisual.flashTimer > 0 ? 1 + jumiVisual.flashTimer * 0.75 : 1.0;
        if (jumiVisual.isSovereignCrown) {
          ctx.strokeStyle = 'rgba(255, 224, 102, 0.55)';
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.ellipse(0, -22, 27 * flare, 10 * flare, 0, 0, Math.PI * 2);
          ctx.stroke();
        }
        const nGems = jumiVisual.colors.length;
        for (let gi = 0; gi < nGems; gi++) {
          const ang = t * 2.4 + (gi * Math.PI * 2) / nGems;
          const gx = Math.cos(ang) * 24 * flare;
          const gy = -22 + Math.sin(ang) * 9 * flare;
          const sz = (jumiVisual.flashTimer > 0 ? 5.2 : 3.8);
          ctx.fillStyle = jumiVisual.colors[gi] || '#72efdd';
          ctx.strokeStyle = '#fffaf0';
          ctx.lineWidth = 1.1;
          ctx.beginPath();
          ctx.moveTo(gx, gy - sz);
          ctx.lineTo(gx + sz * 0.75, gy);
          ctx.lineTo(gx, gy + sz);
          ctx.lineTo(gx - sz * 0.75, gy);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        }
        ctx.restore();
      }

      // Flowing storybook scarf (Step 8 Wardrobe Palette!)
      const outfits = root.LOM && root.LOM.Schemas && root.LOM.Schemas.HERO_OUTFITS;
      const outfit = (outfits && heroState && outfits[heroState.outfitId]) || {
        tunic: '#3d5a80',
        scarf: '#c84b4b',
        hair: '#6c3f2b',
        ribbon: '#e8b931',
      };
      ctx.fillStyle = outfit.scarf;
      ctx.beginPath();
      ctx.moveTo(-p.facing * 6, -24);
      ctx.quadraticCurveTo(-p.facing * 26, -20 + Math.sin(p.animPhase) * 4, -p.facing * 28, -8);
      ctx.lineTo(-p.facing * 12, -10);
      ctx.closePath();
      ctx.fill();

      // Adventurer tunic & boots
      ctx.fillStyle = outfit.tunic;
      ctx.strokeStyle = '#2b211a';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(-11, -24, 22, 22, 6);
      ctx.fill();
      ctx.stroke();

      // Gold belt sash
      ctx.fillStyle = '#f2c14e';
      ctx.fillRect(-11, -12, 22, 4);

      // Expressive head & hair
      ctx.fillStyle = '#fbe0c4';
      ctx.beginPath();
      ctx.arc(0, -33, 11.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Storybook hair + ribbon
      ctx.fillStyle = outfit.hair;
      ctx.beginPath();
      ctx.arc(0, -36, 12, Math.PI, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = outfit.ribbon;
      ctx.fillRect(-11, -39, 22, 3.5);

      // Bright eyes
      ctx.fillStyle = '#241a16';
      ctx.beginPath();
      ctx.arc(p.facing * 4.5, -32.5, 1.8, 0, Math.PI * 2);
      ctx.fill();

      // Guard golden barrier arc
      if (p.state === 'guard') {
        ctx.strokeStyle = p.guardTime <= 0.24 ? '#fff275' : '#8fd3ff';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(p.facing * 8, -20, 26, -0.9, 0.9, p.facing < 0);
        ctx.stroke();
      }

      // Special Technique radiant ring
      if (p.state === 'special') {
        const prog = 1 - p.stateTimer / 0.52;
        ctx.strokeStyle = '#ffe066';
        ctx.lineWidth = 5 * (1 - prog);
        ctx.beginPath();
        ctx.ellipse(0, -8, 30 + prog * 155, 14 + prog * 68, 0, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Crisp weapon-specific melee slash visual (Sword arc, Spear thrust, Hammer smash)
      if (p.slashVisual) {
        const sv = p.slashVisual;
        const alpha = Math.max(0, sv.timer / sv.maxTimer);
        ctx.save();
        ctx.globalAlpha = alpha * 0.92;
        ctx.strokeStyle = sv.color;
        ctx.lineCap = 'round';
        if (sv.weaponClass === 'spear') {
          ctx.lineWidth = sv.kind === 'heavy' ? 10 : 6;
          ctx.beginPath();
          ctx.moveTo(p.facing * 12, -20);
          ctx.lineTo(p.facing * sv.range, -20);
          ctx.stroke();
          ctx.strokeStyle = '#fffef2';
          ctx.lineWidth = 2.5;
          ctx.stroke();
        } else if (sv.weaponClass === 'bow') {
          ctx.lineWidth = 4;
          ctx.beginPath();
          if (p.facing > 0) ctx.arc(12, -22, 22, -1.1, 1.1);
          else ctx.arc(-12, -22, 22, Math.PI - 1.1, Math.PI + 1.1);
          ctx.stroke();
        } else if (sv.weaponClass === 'staff') {
          ctx.lineWidth = 4;
          ctx.beginPath();
          ctx.arc(p.facing * 24, -22, sv.kind === 'heavy' ? 18 : 12, 0, Math.PI * 2);
          ctx.stroke();
        } else {
          // Step 17: Multi-Layered Painterly Gouache Slash Trail!
          const baseW = sv.weaponClass === 'hammer' ? 18 : sv.weaponClass === 'gloves' ? 12 : sv.kind === 'heavy' ? 14 : 9;
          const r = sv.range * 0.74;
          const startA = p.facing > 0 ? -1.12 : Math.PI - 0.92;
          const endA = p.facing > 0 ? 0.92 : Math.PI + 1.12;
          // 1. Soft translucent watercolor outer pigment bloom
          ctx.save();
          ctx.globalAlpha = alpha * 0.34;
          ctx.lineWidth = baseW + 12;
          ctx.beginPath();
          ctx.arc(p.facing * 10, -20, r, startA, endA);
          ctx.stroke();
          ctx.restore();
          // 2. Vibrant core gouache crescent
          ctx.lineWidth = baseW;
          ctx.beginPath();
          ctx.arc(p.facing * 10, -20, r, startA, endA);
          ctx.stroke();
          // 3. Crisp bright storybook ink-white edge
          ctx.strokeStyle = '#fffef2';
          ctx.lineWidth = 3.2;
          ctx.beginPath();
          ctx.arc(p.facing * 10, -20, r + 2, startA + 0.08, endA - 0.08);
          ctx.stroke();
          // 4. Glowing spark at slash tip
          const tipA = p.facing > 0 ? endA : startA;
          ctx.fillStyle = '#ffe066';
          ctx.beginPath();
          ctx.arc(p.facing * 10 + Math.cos(tipA) * r, -20 + Math.sin(tipA) * r, sv.kind === 'heavy' ? 5.5 : 3.5, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      ctx.restore();
    }

    _drawPlayer2(ctx, p2, combat) {
      if (root.LOM && root.LOM.SpritesLoM && root.LOM.SpritesLoM.drawPlayer2) {
        root.LOM.SpritesLoM.drawPlayer2(ctx, p2, combat);
        return;
      }
      this._drawShadow(ctx, p2.x, p2.z, 17, 6.5, p2.y);
      const bob = p2.state === 'move' ? Math.abs(Math.sin(p2.animPhase)) * 4.5 : Math.sin(p2.animPhase) * 1.4;
      const py = p2.z - p2.y - bob;

      ctx.save();
      ctx.translate(p2.x, py);
      if (p2.reviveTimer > 0) ctx.globalAlpha = 0.45;

      // Flowing sapphire spellblade scarf
      ctx.fillStyle = '#3ea2d4';
      ctx.beginPath();
      ctx.moveTo(-p2.facing * 5, -22);
      ctx.quadraticCurveTo(-p2.facing * 24, -18 + Math.sin(p2.animPhase) * 3, -p2.facing * 26, -7);
      ctx.lineTo(-p2.facing * 10, -9);
      ctx.closePath();
      ctx.fill();

      // Ivory & sapphire tunic
      ctx.fillStyle = '#5f8bb8';
      ctx.strokeStyle = '#1f2b3a';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(-10, -23, 20, 21, 6);
      ctx.fill();
      ctx.stroke();

      // Head & silver hair
      ctx.fillStyle = '#fce5cf';
      ctx.beginPath();
      ctx.arc(0, -32, 10.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#dce8f5';
      ctx.beginPath();
      ctx.arc(0, -35, 11, Math.PI, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#241a16';
      ctx.beginPath();
      ctx.arc(p2.facing * 4, -31.5, 1.7, 0, Math.PI * 2);
      ctx.fill();

      // Crisp P2 label
      ctx.fillStyle = '#9be0ff';
      ctx.font = 'bold 10px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('P2 LUMI', 0, -49);

      if (p2.slashVisual) {
        const sv = p2.slashVisual;
        ctx.globalAlpha = Math.max(0, sv.timer / sv.maxTimer) * 0.9;
        ctx.strokeStyle = sv.color;
        ctx.lineCap = 'round';
        ctx.lineWidth = sv.kind === 'heavy' ? 11 : 7;
        ctx.beginPath();
        const r = sv.range * 0.7;
        if (p2.facing > 0) ctx.arc(10, -20, r, -1.0, 0.85);
        else ctx.arc(-10, -20, r, Math.PI - 0.85, Math.PI + 1.0);
        ctx.stroke();
      }
      ctx.restore();
    }

    _drawRingMenuOverlay(ctx, combat) {
      const cx = this.w / 2;
      const cy = this.h / 2 - 14;
      // Smooth real-time visual easing for the rotating Ring Command wheel while paused
      const nowMs = typeof performance !== 'undefined' ? performance.now() : Date.now();
      const visualDt = Math.min(0.05, Math.max(0.008, this._lastRingMs ? (nowMs - this._lastRingMs) / 1000 : 0.016));
      this._lastRingMs = nowMs;
      const easeRate = 1 - Math.exp(-13 * visualDt);
      combat.ringAngle = (combat.ringAngle || 0) + ((combat.ringTargetAngle || 0) - (combat.ringAngle || 0)) * easeRate;
      combat.ringOpenProgress = Math.min(1, (combat.ringOpenProgress || 0) + visualDt * 5.2);
      const openEase = 1 - Math.pow(1 - combat.ringOpenProgress, 3);
      const wheelScale = 0.72 + openEase * 0.28;
      const rot = combat.ringAngle || 0;

      ctx.save();
      ctx.fillStyle = `rgba(32, 22, 14, ${(0.56 * openEase).toFixed(3)})`;
      ctx.fillRect(0, 0, this.w, this.h);

      // Rotating golden storybook ring + decorative compass ticks
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(rot);
      ctx.strokeStyle = '#ffe066';
      ctx.lineWidth = 3.2;
      ctx.setLineDash([12, 7]);
      ctx.beginPath();
      ctx.arc(0, 0, 114 * wheelScale, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.strokeStyle = 'rgba(232, 196, 116, 0.5)';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(0, 0, 146 * wheelScale, 0, Math.PI * 2);
      ctx.stroke();
      for (let t = 0; t < 8; t++) {
        const ta = -Math.PI / 2 + t * (Math.PI / 4);
        ctx.fillStyle = t === 0 ? '#ffe066' : 'rgba(255, 224, 102, 0.65)';
        ctx.beginPath();
        ctx.arc(Math.cos(ta) * 114 * wheelScale, Math.sin(ta) * 114 * wheelScale, 4, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      // Top pointer arrow showing active Ring Command slot
      ctx.fillStyle = '#ffe066';
      ctx.beginPath();
      ctx.moveTo(cx, cy - 68 * wheelScale);
      ctx.lineTo(cx - 7, cy - 82 * wheelScale);
      ctx.lineTo(cx + 7, cy - 82 * wheelScale);
      ctx.closePath();
      ctx.fill();

      // Center Ring Menu Banner
      ctx.fillStyle = 'rgba(42, 30, 20, 0.94)';
      ctx.strokeStyle = '#e8c474';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.arc(cx, cy, 56 * wheelScale, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#ffe8a3';
      ctx.font = 'bold 14px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText('RING MENU', cx, cy - 4);
      ctx.fillStyle = '#dce8d5';
      ctx.font = '11px sans-serif';
      ctx.fillText('PAUSED', cx, cy + 14);

      const produceCnt = combat.orchard ? combat.orchard.produce : 0;
      const stanceLbl = combat.allyStance === 'guard' ? '🛡 Guard' : combat.allyStance === 'looter' ? '✨ Support' : '⚔ Assault';
      const shakeLbl = (combat.feelSettings && combat.feelSettings.shakeIntensity) || 'normal';
      const flashLbl = combat.feelSettings && combat.feelSettings.reducedFlash ? 'Calm' : 'Full';
      // Exact clockwise order matching combat.getRingMenuAction()
      const nodes = [
        { idx: 0, baseAng: -Math.PI / 2,        icon: combat.heroStats.weaponClass.icon, lbl: `[Q] ${combat.heroStats.weaponClass.name}` },
        { idx: 1, baseAng: -Math.PI / 4,        icon: '🍇', lbl: `[H] Fruit (×${produceCnt})` },
        { idx: 2, baseAng: 0,                   icon: '🐾', lbl: `[T] ${stanceLbl}` },
        { idx: 3, baseAng: Math.PI / 4,         icon: '🎵', lbl: '[E] Instrument' },
        { idx: 4, baseAng: Math.PI / 2,         icon: '🗺', lbl: 'Retreat to Map' },
        { idx: 5, baseAng: (3 * Math.PI) / 4,   icon: '▶',  lbl: '[Tab] Resume' },
        { idx: 6, baseAng: Math.PI,             icon: '⚡', lbl: 'Ability/ST Deck' },
        { idx: 7, baseAng: (-3 * Math.PI) / 4,  icon: '⚙', lbl: `Feel: ${shakeLbl}/${flashLbl}` },
      ];
      const activeIdx = combat.ringCursor || 0;
      for (const nd of nodes) {
        const isSel = nd.idx === activeIdx;
        const ang = nd.baseAng + rot;
        const nx = cx + Math.cos(ang) * 180 * wheelScale;
        const ny = cy + Math.sin(ang) * 108 * wheelScale;
        const pillW = isSel ? 172 : 156;
        const pillH = isSel ? 40 : 35;
        ctx.save();
        if (isSel) {
          ctx.shadowColor = 'rgba(255, 224, 102, 0.92)';
          ctx.shadowBlur = 16;
        }
        ctx.fillStyle = isSel ? '#fff3c4' : 'rgba(255, 249, 232, 0.92)';
        ctx.strokeStyle = isSel ? '#c8553d' : '#d9a441';
        ctx.lineWidth = isSel ? 3.5 : 2.1;
        ctx.beginPath();
        ctx.roundRect(nx - pillW / 2, ny - pillH / 2, pillW, pillH, 12);
        ctx.fill();
        ctx.stroke();
        ctx.shadowBlur = 0;
        ctx.fillStyle = isSel ? '#6e1d0f' : '#2e2014';
        ctx.font = isSel ? 'bold 11.5px Georgia, serif' : 'bold 10.5px Georgia, serif';
        ctx.fillText(`${isSel ? '▸ ' : ''}${nd.icon} ${nd.lbl}`, nx, ny + 4);
        ctx.restore();
      }

      // Live Forged Gear & Controls Card at bottom of Ring Menu Pause Overlay
      ctx.fillStyle = 'rgba(34, 24, 16, 0.92)';
      ctx.strokeStyle = '#e8c474';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.roundRect(cx - 310, this.h - 92, 620, 74, 10);
      ctx.fill();
      ctx.stroke();
      const wc = combat.heroStats.weaponClass;
      const critPct = Math.round(((combat.heroStats.critChance || 0.12) + (wc.id === 'bow' ? 0.15 : 0)) * 100);
      const defVal = combat.heroStats.totalDef || 0;
      const auraLbl = combat.heroStats.bladeAura ? ` · ✨${combat.heroStats.bladeAura.label}` : '';
      ctx.fillStyle = '#ffe8a3';
      ctx.font = 'bold 12px Georgia, serif';
      ctx.fillText(
        `${wc.icon} ${wc.name} (${combat.heroStats.totalAtk} ATK · ${defVal} DEF · ${critPct}% Crit${auraLbl})`,
        cx,
        this.h - 68
      );
      ctx.fillStyle = '#dce8d5';
      ctx.font = '11px sans-serif';
      ctx.fillText(
        'Ring Wheel: Spin Arrows / Stick · Enter / A Activate (incl. Deck & Feel!) · Tab / B Resume',
        cx,
        this.h - 48
      );
      ctx.fillStyle = '#ffd166';
      ctx.fillText(
        'Abilities: [1-4] Equipped Slots · [J] Light · [K] Hold Heavy · [U] ST · [V] Cycle ST · [I] Music',
        cx,
        this.h - 30
      );
      ctx.restore();
    }

    _drawManaSpirit(ctx, sp, t) {
      if (root.LOM && root.LOM.SpritesLoM && root.LOM.SpritesLoM.drawManaSpirit) {
        root.LOM.SpritesLoM.drawManaSpirit(ctx, sp, t || 0);
        return;
      }
      const bob = Math.sin(sp.bobPhase) * 7;
      const sy = sp.z - 42 + bob;
      ctx.save();
      ctx.translate(sp.x, sy);
      // Radiant elemental halo
      ctx.globalAlpha = 0.32 + Math.sin(sp.bobPhase * 1.5) * 0.1;
      ctx.fillStyle = sp.color;
      ctx.beginPath();
      ctx.arc(0, 0, 22, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;

      // Translucent sprite wings
      ctx.fillStyle = 'rgba(255, 255, 245, 0.78)';
      ctx.beginPath();
      ctx.ellipse(-11, -3, 7, 4, -0.4, 0, Math.PI * 2);
      ctx.ellipse(11, -3, 7, 4, 0.4, 0, Math.PI * 2);
      ctx.fill();

      // Glowing spirit orb core
      ctx.fillStyle = sp.color;
      ctx.strokeStyle = '#fffdf0';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 0, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Charm callout tag
      ctx.fillStyle = '#fff9d6';
      ctx.font = 'bold 10px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText(`${sp.icon} ${sp.name} ♪[I]`, 0, -18);
      ctx.restore();
    }

    /** Smooth 2.5D Isometric Perspective Z-Depth Scale (0.91x far lane -> 1.07x foreground lane!) */
    _getZDepthScale(z, combat) {
      if (!combat || combat.openFieldMode) return 1.0;
      const minZ = typeof combat.arenaMinZ === 'number' ? combat.arenaMinZ : 278;
      const maxZ = typeof combat.arenaMaxZ === 'number' ? combat.arenaMaxZ : 442;
      const span = Math.max(1, maxZ - minZ);
      const t = Math.max(0, Math.min(1, ((z || minZ) - minZ) / span));
      return 0.91 + t * 0.16;
    }

    _drawSynchroLink(ctx, combat) {
      const p = combat.player;
      const ally =
        combat.synchroTarget === 'p2' && combat.player2
          ? combat.player2
          : combat.synchroTarget === 'guest' && combat.storyGuest
            ? combat.storyGuest
            : combat.synchroTarget === 'golem' && combat.golem
              ? combat.golem
              : combat.companion;
      if (!ally) return;
      const t = combat.time || 0;
      const mainCol = combat.synchroTarget === 'guest' && combat.storyGuest
        ? (combat.storyGuest.accent || '#ffe066')
        : combat.synchroTarget === 'p2'
          ? '#74c0fc'
          : '#ffe066';
      const midX = (p.x + ally.x) * 0.5;
      const midY = Math.min(p.z, ally.z) - 44 + Math.sin(t * 6) * 5;
      ctx.save();
      // 1. Soft luminous outer Mana Silk Tether Ribbon
      ctx.globalAlpha = 0.36;
      ctx.strokeStyle = mainCol;
      ctx.lineWidth = 8.5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(p.x, p.z - 22);
      ctx.quadraticCurveTo(midX, midY, ally.x, ally.z - 22);
      ctx.stroke();

      // 2. Twin intertwined harmonic energy strands + travelling resonance pearls!
      ctx.globalAlpha = 0.88;
      ctx.strokeStyle = '#fffef2';
      ctx.lineWidth = 2.2;
      ctx.setLineDash([8, 6]);
      ctx.lineDashOffset = -t * 36;
      ctx.beginPath();
      ctx.moveTo(p.x, p.z - 22);
      ctx.quadraticCurveTo(midX, midY - 6, ally.x, ally.z - 22);
      ctx.stroke();

      ctx.strokeStyle = '#72efdd';
      ctx.lineWidth = 2.0;
      ctx.lineDashOffset = t * 32;
      ctx.beginPath();
      ctx.moveTo(p.x, p.z - 22);
      ctx.quadraticCurveTo(midX, midY + 6, ally.x, ally.z - 22);
      ctx.stroke();
      ctx.setLineDash([]);

      for (let oi = 0; oi < 3; oi++) {
        const u = (t * 0.75 + oi / 3) % 1;
        const iu = 1 - u;
        const ox = iu * iu * p.x + 2 * iu * u * midX + u * u * ally.x;
        const oy = iu * iu * (p.z - 22) + 2 * iu * u * midY + u * u * (ally.z - 22);
        ctx.fillStyle = oi % 2 === 0 ? '#ffffff' : mainCol;
        ctx.beginPath(); ctx.arc(ox, oy, 3.6, 0, Math.PI * 2); ctx.fill();
      }

      // Soft pulsing Synchro aura rings under hero & ally
      const pulse = 0.22 + Math.sin(t * 7) * 0.08;
      ctx.fillStyle = `rgba(255, 226, 110, ${pulse})`;
      ctx.beginPath();
      ctx.ellipse(p.x, p.z + 4, 28, 10, 0, 0, Math.PI * 2);
      ctx.ellipse(ally.x, ally.z + 4, 24, 9, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    _drawPet(ctx, c, combat) {
      if (root.LOM && root.LOM.SpritesLoM && root.LOM.SpritesLoM.drawPet) {
        root.LOM.SpritesLoM.drawPet(ctx, c, combat);
        return;
      }
      this._drawShadow(ctx, c.x, c.z, 13, 5, c.y);
      const cy = c.z - c.y - 10;
      ctx.save();
      ctx.translate(c.x, cy);
      const fx = c.facing;
      const sway = Math.sin(c.hopPhase * 1.2) * 3;

      if (c.evolved) {
        // Ascended golden radiance aura behind evolved Pet
        ctx.save();
        ctx.globalAlpha = 0.28 + Math.sin(c.hopPhase * 1.5) * 0.08;
        ctx.fillStyle = '#ffe066';
        ctx.beginPath();
        ctx.arc(0, -2, 20, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      if (c.species === 'polter_box') {
        // Living Wooden & Gold Treasure Chest (Polter Box)
        const chomp = c.lungeTimer > 0 ? 7 : Math.abs(Math.sin(c.hopPhase)) * 2.5;
        ctx.fillStyle = '#9c5a27';
        ctx.strokeStyle = '#3b2010';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.roundRect(-13, -7, 26, 17, 3);
        ctx.fill();
        ctx.stroke();

        // Hinged chomping lid
        ctx.fillStyle = '#b56c30';
        ctx.beginPath();
        ctx.roundRect(-14, -15 - chomp, 28, 9, 3);
        ctx.fill();
        ctx.stroke();

        // Gold trim bands & keyhole clasp
        ctx.fillStyle = '#f5c84c';
        ctx.fillRect(-13, -1, 26, 3);
        ctx.fillRect(-3, -6, 6, 8);

        // Glowing mischievous eyes peeking from inside the lid!
        ctx.fillStyle = '#ffe966';
        ctx.beginPath();
        ctx.arc(fx * 3 - 3, -7 - chomp * 0.4, 2.2, 0, Math.PI * 2);
        ctx.arc(fx * 3 + 4, -7 - chomp * 0.4, 2.2, 0, Math.PI * 2);
        ctx.fill();
      } else if (c.species === 'land_dragon') {
        // Fluttering Crimson & Gold Baby Land Dragonet
        const wingFlap = Math.sin(c.hopPhase * 1.8) * 7;

        // Tail + flame tip
        ctx.strokeStyle = '#b32d22';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(-fx * 9, 3);
        ctx.quadraticCurveTo(-fx * 18, 6, -fx * 21, -2);
        ctx.stroke();
        ctx.fillStyle = '#ffb703';
        ctx.beginPath();
        ctx.arc(-fx * 22, -4, 3.8, 0, Math.PI * 2);
        ctx.fill();

        // Fluttering gold-rimmed wings
        ctx.fillStyle = '#f4a261';
        ctx.strokeStyle = '#5c1e16';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.ellipse(-fx * 6, -10 - wingFlap * 0.5, 9, 5, -0.45 * fx, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Crimson body + golden belly
        ctx.fillStyle = '#e04f3e';
        ctx.beginPath();
        ctx.ellipse(0, 0, 12, 10, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#ffd166';
        ctx.beginPath();
        ctx.ellipse(fx * 3, 2, 6, 6, 0, 0, Math.PI * 2);
        ctx.fill();

        // Snout horns & bright eye
        ctx.fillStyle = '#ffd166';
        ctx.beginPath();
        ctx.moveTo(-fx * 2, -10);
        ctx.lineTo(-fx * 5, -17);
        ctx.lineTo(fx * 2, -11);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#241510';
        ctx.beginPath();
        ctx.arc(fx * 6, -3, 2.0, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // Classic Golden Rabite (Mochi)
        ctx.fillStyle = '#fffaf0';
        ctx.beginPath();
        ctx.arc(-fx * 10, 2, 4.5, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#f6c945';
        ctx.strokeStyle = '#5c4119';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.ellipse(-fx * 4, -14, 4, 10, (-0.3 + sway * 0.04) * fx, 0, Math.PI * 2);
        ctx.ellipse(fx * 4, -14, 4, 10, (0.3 + sway * 0.04) * fx, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#ffda66';
        ctx.beginPath();
        ctx.arc(0, 0, 11.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#2c1e16';
        ctx.beginPath();
        ctx.arc(fx * 5, -2, 1.8, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = 'rgba(242, 116, 124, 0.72)';
        ctx.beginPath();
        ctx.arc(fx * 7, 1.5, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }

      if (c.evolved) {
        // Tiny golden Royal Crown perched atop evolved Pet!
        ctx.fillStyle = '#ffd166';
        ctx.strokeStyle = '#6b470c';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(-6, -15);
        ctx.lineTo(-7, -23);
        ctx.lineTo(-2, -19);
        ctx.lineTo(0, -25);
        ctx.lineTo(2, -19);
        ctx.lineTo(7, -23);
        ctx.lineTo(6, -15);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }

      ctx.restore();
    }

    /** Articulated Legend of Mana sprite for all 8 Story Guests (fallback medallion if SpritesLoM absent) */
    _drawStoryGuest(ctx, g, combat) {
      if (!g) return;
      if (root.LOM && root.LOM.SpritesLoM && root.LOM.SpritesLoM.drawStoryGuest) {
        root.LOM.SpritesLoM.drawStoryGuest(ctx, g, (combat && combat.time) || 0, combat);
        return;
      }
      const bob = g.downed ? 0 : Math.sin(g.bobPhase || 0) * 3.5;
      const lungeX = g.lungeTimer > 0 ? g.facing * Math.sin(g.lungeTimer * 13) * 10 : 0;
      const x = g.x + lungeX;
      const y = g.z - (g.y || 0) + bob;

      // Grounded soft shadow
      ctx.save();
      ctx.fillStyle = 'rgba(42, 26, 15, 0.30)';
      ctx.beginPath();
      ctx.ellipse(g.x, g.z + 5, 19, 7, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      ctx.save();
      ctx.translate(x, y - 28);
      if (g.downed) ctx.globalAlpha = 0.55;

      // Warm watercolor halo aura
      const aura = ctx.createRadialGradient(0, 0, 4, 0, 0, 26);
      aura.addColorStop(0, `${g.accent || '#ffe066'}88`);
      aura.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = aura;
      ctx.beginPath();
      ctx.arc(0, 0, 26, 0, Math.PI * 2);
      ctx.fill();

      // Cloaked parchment body base + portrait medallion
      ctx.fillStyle = g.color || '#d9a441';
      ctx.strokeStyle = '#33251a';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(-14, 10, 28, 20, 8);
      ctx.fill();
      ctx.stroke();

      const img = g.portrait ? this._getBgImage(g.portrait) : null;
      ctx.save();
      ctx.beginPath();
      ctx.arc(0, -2, 18, 0, Math.PI * 2);
      ctx.clip();
      if (img) {
        ctx.drawImage(img, -18, -20, 36, 36);
      } else {
        ctx.fillStyle = '#fff5dc';
        ctx.fillRect(-18, -20, 36, 36);
        ctx.font = '20px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(g.icon || '✨', 0, 5);
      }
      ctx.restore();

      // Gold portrait ring
      ctx.strokeStyle = g.downed ? '#999' : '#ffe066';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.arc(0, -2, 18, 0, Math.PI * 2);
      ctx.stroke();

      // Nameplate & mini HP bar
      ctx.fillStyle = 'rgba(42, 30, 20, 0.78)';
      ctx.beginPath();
      ctx.roundRect(-24, -33, 48, 6, 3);
      ctx.fill();
      const hpPct = Math.max(0, Math.min(1, g.hp / Math.max(1, g.maxHp)));
      ctx.fillStyle = g.downed ? '#888' : '#7ef2a6';
      ctx.beginPath();
      ctx.roundRect(-23, -32, 46 * hpPct, 4, 2);
      ctx.fill();

      ctx.font = 'bold 9.5px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = g.downed ? '#ffe066' : '#fff8e6';
      ctx.fillText(g.downed ? `💫 REVIVE ${Math.round(((g.reviveProgress || 0) / 1.2) * 100)}%` : `${g.icon} ${g.name}`, 0, -37);
      ctx.restore();
    }

    _drawGolem(ctx, g, combat) {
      if (root.LOM && root.LOM.SpritesLoM && root.LOM.SpritesLoM.drawGolem) {
        root.LOM.SpritesLoM.drawGolem(ctx, g, combat);
        return;
      }
      this._drawShadow(ctx, g.x, g.z, 21, 7.5, g.y);
      const bob = Math.abs(Math.sin(g.marchPhase)) * 3.5;
      const gy = g.z - bob;
      const fx = g.facing;
      const chassisColors = ['#d9a441', '#7bb6e8', '#a678de'];
      const bodyCol = chassisColors[(g.tier || 1) - 1] || '#d9a441';
      const punchReach = g.punchAnim > 0 ? 15 : 0;

      ctx.save();
      ctx.translate(g.x, gy);

      if (g.tier >= 3) {
        // Tier 3 Adamant Golem Overdrive Aura!
        ctx.save();
        ctx.globalAlpha = 0.25 + Math.sin(g.marchPhase * 2) * 0.1;
        ctx.fillStyle = '#72efdd';
        ctx.beginPath();
        ctx.arc(0, -24, 34, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Animated piston legs
      const stride = Math.sin(g.marchPhase) * 4;
      ctx.fillStyle = '#4e4238';
      ctx.strokeStyle = '#241c17';
      ctx.lineWidth = 2;
      ctx.fillRect(-11, -11 + stride * 0.5, 8, 12);
      ctx.strokeRect(-11, -11 + stride * 0.5, 8, 12);
      ctx.fillRect(3, -11 - stride * 0.5, 8, 12);
      ctx.strokeRect(3, -11 - stride * 0.5, 8, 12);

      // Chunky beveled clockwork torso
      ctx.fillStyle = bodyCol;
      ctx.beginPath();
      ctx.roundRect(-17, -40, 34, 30, 7);
      ctx.fill();
      ctx.stroke();

      // Shoulder pauldrons
      ctx.fillStyle = '#fff3cf';
      ctx.beginPath();
      ctx.arc(-15, -35, 6, 0, Math.PI * 2);
      ctx.arc(15, -35, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Lunging clockwork gauntlet
      ctx.fillStyle = bodyCol;
      ctx.beginPath();
      ctx.roundRect(fx * (12 + punchReach) - 6, -28, 12, 11, 4);
      ctx.fill();
      ctx.stroke();

      // Glowing turquoise logic-core eye & head dome
      ctx.fillStyle = '#3b332f';
      ctx.beginPath();
      ctx.roundRect(-10, -49, 20, 12, 5);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#48e5e0';
      ctx.beginPath();
      ctx.arc(fx * 3, -43, 3.8, 0, Math.PI * 2);
      ctx.fill();

      // Chest logic core glyph
      ctx.fillStyle = '#48e5e0';
      ctx.beginPath();
      ctx.arc(0, -25, 4.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    }

    _drawEnemyDissolve(ctx, ds) {
      const Sheets = root.LOM && root.LOM.SpritesSheets;
      if (Sheets && Sheets.drawDissolveSprite) {
        Sheets.drawDissolveSprite(ctx, ds);
      }
      const pct = Math.max(0, Math.min(1, ds.life / Math.max(0.01, ds.maxLife)));
      const prog = 1 - pct;
      const baseRad = Math.max(4, Number(ds.radius) || 22);
      ctx.save();
      ctx.translate(ds.x, ds.z - (ds.y || 0) - 16);
      // Expanding golden-white Legend of Mana defeat ring
      ctx.globalAlpha = pct * 0.72;
      ctx.strokeStyle = '#fff9d6';
      ctx.lineWidth = Math.max(0.5, (ds.isBoss ? 4.5 : 3) * pct);
      ctx.beginPath();
      const rx = Math.max(1, baseRad * (0.8 + prog * 1.4));
      const ry = Math.max(1, baseRad * 0.36 * (0.8 + prog * 1.4));
      ctx.ellipse(0, 12, rx, ry, 0, 0, Math.PI * 2);
      ctx.stroke();
      // Rising spiral Mana motes
      const moteCount = ds.isBoss ? 10 : 6;
      for (let i = 0; i < moteCount; i++) {
        const a = (i * Math.PI * 2) / moteCount + prog * 3.8;
        const r = baseRad * (0.5 + prog * 0.9);
        const mx = Math.cos(a) * r;
        const my = -prog * (ds.isBoss ? 48 : 34) + Math.sin(a) * 8;
        ctx.fillStyle = i % 2 === 0 ? '#fffef0' : ds.color;
        ctx.beginPath();
        ctx.arc(mx, my, Math.max(0.5, (ds.isBoss ? 4.5 : 3.2) * pct), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    _drawEnemy(ctx, e, combat) {
      if (root.LOM && root.LOM.SpritesLoM && root.LOM.SpritesLoM.drawEnemy) {
        root.LOM.SpritesLoM.drawEnemy(ctx, e, combat);
        return;
      }
      this._drawShadow(ctx, e.x, e.z, e.radius * 0.9, 6.5, e.y);
      const squash = 1 + Math.sin(e.animPhase) * (e.isBoss ? 0.04 : 0.08);
      const ey = e.z - e.y;

      ctx.save();
      ctx.translate(e.x, ey);
      if (!e.isBoss && e.y > 14) {
        // Step 15: Beat-'em-Up Air-Juggle Ring indicator (+25% AIR COMBO window!)
        ctx.save();
        ctx.strokeStyle = 'rgba(114, 239, 221, 0.78)';
        ctx.lineWidth = 2;
        ctx.setLineDash([4, 3]);
        ctx.beginPath();
        ctx.arc(0, -e.radius * 0.9, e.radius + 7, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
      // Step 19: Mana-Crowned High-Mana Elite Golden Halo & Crown!
      if (e.isElite) {
        ctx.save();
        ctx.globalAlpha = 0.28 + Math.sin(e.animPhase * 2) * 0.10;
        ctx.fillStyle = '#ffe066';
        ctx.beginPath();
        ctx.arc(0, -e.radius, e.radius + 11, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
        ctx.font = 'bold 14px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('👑', 0, -e.radius * 2.1 - 6);
        ctx.restore();
      }
      // Step 18: Guard-Broken Boss Vulnerability Ring & Floating Stars
      if (e.isBoss && e.breakTimer > 0) {
        ctx.save();
        ctx.strokeStyle = '#ffe066';
        ctx.lineWidth = 3;
        ctx.setLineDash([6, 4]);
        ctx.beginPath();
        ctx.arc(0, -e.radius * 1.0, e.radius + 16, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#ffe066';
        ctx.font = 'bold 11px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(`💥 BROKEN +50% (${e.breakTimer.toFixed(1)}s)`, 0, -e.radius * 2.15 - 10);
        ctx.restore();
      }
      ctx.scale(squash, 2 - squash);

      if (e.isSuperboss) {
        // Secret Postgame Superboss: Elazul's Shadow, Jumi Starlight Knight!
        ctx.save();
        ctx.globalAlpha = 0.30 + Math.sin(e.animPhase * 2.5) * 0.10;
        ctx.fillStyle = e.phase === 3 ? '#ffe066' : '#8d7bff';
        ctx.beginPath();
        ctx.arc(0, -34, 48, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // Orbiting Prismatic Crystal Blades
        for (let b = 0; b < 3; b++) {
          const ang = e.animPhase * 1.6 + (b * Math.PI * 2) / 3;
          const bx = Math.cos(ang) * 38;
          const by = -34 + Math.sin(ang) * 16;
          ctx.fillStyle = '#72efdd';
          ctx.beginPath();
          ctx.moveTo(bx, by - 9);
          ctx.lineTo(bx + 5, by);
          ctx.lineTo(bx, by + 9);
          ctx.lineTo(bx - 5, by);
          ctx.closePath();
          ctx.fill();
        }

        // Indigo crystal cloak & knight armor
        ctx.fillStyle = e.hitFlash > 0 ? '#ffffff' : e.color;
        ctx.strokeStyle = '#1f183b';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.roundRect(-18, -50, 36, 46, 8);
        ctx.fill();
        ctx.stroke();

        // Glowing Jumi chest jewel core
        ctx.fillStyle = '#72efdd';
        ctx.beginPath();
        ctx.arc(0, -32, 6, 0, Math.PI * 2);
        ctx.fill();

        // Knight helm + luminous visor
        ctx.fillStyle = '#e6e4fa';
        ctx.beginPath();
        ctx.arc(0, -58, 14, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#72efdd';
        ctx.fillRect(e.facing > 0 ? 2 : -12, -61, 10, 4);
      } else if (e.isFinale) {
        // Grand Finale Boss: Arch-Dragon Aurelion, Mana's Echo!
        const flap = Math.sin(e.animPhase * 1.3) * 14;
        // Shimmering Mana Tree celestial halo
        ctx.save();
        ctx.globalAlpha = 0.25 + (e.phase >= 2 ? 0.16 : 0) + Math.sin(e.animPhase * 2) * 0.08;
        ctx.fillStyle = e.phase === 3 ? '#ffe066' : '#72efdd';
        ctx.beginPath();
        ctx.arc(0, -40, 56, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // Sweeping watercolor dragon wings
        ctx.fillStyle = '#55b884';
        ctx.strokeStyle = '#2d4739';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(-e.facing * 6, -42);
        ctx.quadraticCurveTo(-e.facing * 44, -84 - flap, -e.facing * 56, -24 - flap * 0.4);
        ctx.lineTo(-e.facing * 12, -20);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Armored golden dragon body
        ctx.fillStyle = e.hitFlash > 0 ? '#ffffff' : e.color;
        ctx.strokeStyle = '#473014';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.ellipse(0, -32, 26, 22, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Cresting dragon head + glowing Mana horns
        ctx.beginPath();
        ctx.arc(e.facing * 14, -56, 16, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#72efdd';
        ctx.beginPath();
        ctx.moveTo(e.facing * 8, -68);
        ctx.lineTo(e.facing * 2, -88);
        ctx.lineTo(e.facing * 16, -70);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#241810';
        ctx.beginPath();
        ctx.arc(e.facing * 21, -58, 3, 0, Math.PI * 2);
        ctx.fill();
      } else if (e.isBoss) {
        // Boss: Lord Brambelot, Dramatic Rose Knight!
        if (e.phase === 2) {
          ctx.save();
          ctx.globalAlpha = 0.28 + Math.sin(e.animPhase * 2) * 0.12;
          ctx.fillStyle = '#ff4d6d';
          ctx.beginPath();
          ctx.arc(0, -30, 44, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
        // Flowing rose cape
        ctx.fillStyle = '#b53457';
        ctx.beginPath();
        ctx.moveTo(-e.facing * 8, -46);
        ctx.lineTo(-e.facing * 42, -6);
        ctx.lineTo(-e.facing * 12, -4);
        ctx.closePath();
        ctx.fill();

        // Armored knight torso
        ctx.fillStyle = e.hitFlash > 0 ? '#ffffff' : e.color;
        ctx.strokeStyle = '#241826';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.roundRect(-20, -48, 40, 44, 9);
        ctx.fill();
        ctx.stroke();

        // Ornate rose-plume helmet & visor
        ctx.fillStyle = '#ffd166';
        ctx.beginPath();
        ctx.arc(0, -56, 15, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#ff5c8a';
        ctx.beginPath();
        ctx.ellipse(-e.facing * 6, -73, 14, 7, -0.3 * e.facing, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#241826';
        ctx.fillRect(e.facing > 0 ? 2 : -14, -59, 12, 4);
      } else if (e.isDummy) {
        // Sir Strawsworth: Storybook Straw Training Dummy (wobbles when struck!)
        const wobble = e.hitFlash > 0 ? Math.sin(e.hitFlash * 85) * 0.22 : 0;
        ctx.rotate(wobble);
        // Wooden post & crossbar arms
        ctx.fillStyle = '#7c5333';
        ctx.strokeStyle = '#332014';
        ctx.lineWidth = 2;
        ctx.fillRect(-4, -52, 8, 54);
        ctx.strokeRect(-4, -52, 8, 54);
        ctx.fillRect(-26, -34, 52, 7);
        ctx.strokeRect(-26, -34, 52, 7);
        // Bundled golden straw torso
        ctx.fillStyle = e.hitFlash > 0 ? '#ffffff' : '#e6bd5a';
        ctx.beginPath();
        ctx.roundRect(-15, -40, 30, 28, 7);
        ctx.fill();
        ctx.stroke();
        // Rope belt + target bullseye
        ctx.fillStyle = '#c84b4b';
        ctx.beginPath();
        ctx.arc(0, -26, 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#fff5dc';
        ctx.beginPath();
        ctx.arc(0, -26, 3.5, 0, Math.PI * 2);
        ctx.fill();
        // Burlap head & tilted training kettle helmet
        ctx.fillStyle = '#e8cfa0';
        ctx.beginPath();
        ctx.arc(0, -52, 11, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#5c6b73';
        ctx.beginPath();
        ctx.arc(0, -57, 12, Math.PI, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      } else if (e.type === 'phantom_corsair') {
        // Spectral Pirate Buccaneer (S.S. Buccaneer)
        ctx.globalAlpha = 0.88;
        ctx.fillStyle = e.hitFlash > 0 ? '#ffffff' : e.color;
        ctx.strokeStyle = '#1b3147';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(-13, -34, 26, 30, 8);
        ctx.fill();
        ctx.stroke();
        // Tricorn pirate hat
        ctx.fillStyle = '#243447';
        ctx.beginPath();
        ctx.moveTo(-20, -34);
        ctx.lineTo(0, -48);
        ctx.lineTo(20, -34);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = e.accent;
        ctx.beginPath();
        ctx.arc(e.facing * 5, -24, 2.5, 0, Math.PI * 2);
        ctx.fill();
      } else if (e.type === 'clockwork_doll') {
        // Wind-up Brass Marionette (Junkyard of Echoes)
        ctx.fillStyle = e.hitFlash > 0 ? '#ffffff' : e.color;
        ctx.strokeStyle = '#3d2814';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(-12, -32, 24, 28, 6);
        ctx.fill();
        ctx.stroke();
        // Spinning brass wind-up key on back
        ctx.strokeStyle = e.accent;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(-e.facing * 18, -20, 6, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#ffe8a3';
        ctx.beginPath();
        ctx.arc(0, -40, 10, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#241a16';
        ctx.beginPath();
        ctx.arc(e.facing * 4, -40, 2, 0, Math.PI * 2);
        ctx.fill();
      } else if (e.type === 'prism_golem') {
        // Faceted Floating Crystal Sentinel (Lumina Sanctuary)
        const hover = Math.sin(e.animPhase) * 4;
        ctx.fillStyle = e.hitFlash > 0 ? '#ffffff' : e.chillTimer > 0 ? '#9be0ff' : e.color;
        ctx.strokeStyle = '#2c4c6b';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(0, -44 + hover);
        ctx.lineTo(18, -22 + hover);
        ctx.lineTo(0, 0 + hover);
        ctx.lineTo(-18, -22 + hover);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = e.accent;
        ctx.beginPath();
        ctx.arc(e.facing * 4, -22 + hover, 4.5, 0, Math.PI * 2);
        ctx.fill();
      } else if (e.type === 'sand_scorpion') {
        // Armored Desert Scorpion (Duma Dunes)
        ctx.fillStyle = e.hitFlash > 0 ? '#ffffff' : e.chillTimer > 0 ? '#7cc7f2' : e.color;
        ctx.strokeStyle = '#4a2e14';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(0, -11, 22, 12, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        // Curled glowing stinger tail
        ctx.strokeStyle = e.accent;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(-e.facing * 16, -12);
        ctx.quadraticCurveTo(-e.facing * 28, -36, -e.facing * 6, -34);
        ctx.stroke();
        ctx.fillStyle = '#241a16';
        ctx.beginPath();
        ctx.arc(e.facing * 12, -13, 2.4, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // Standard storybook enemy body
        ctx.fillStyle = e.hitFlash > 0 ? '#ffffff' : e.chillTimer > 0 ? '#7cc7f2' : e.color;
        ctx.strokeStyle = '#2d231b';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(0, -14, e.radius, Math.PI, Math.PI * 2);
        ctx.quadraticCurveTo(e.radius, 2, 0, 2);
        ctx.quadraticCurveTo(-e.radius, 2, -e.radius, -14);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = e.accent;
        ctx.beginPath();
        ctx.ellipse(0, -e.radius - 13, 6, 9, 0.25, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#241a16';
        ctx.beginPath();
        ctx.arc(e.facing * 5 - 3, -15, 2.3, 0, Math.PI * 2);
        ctx.arc(e.facing * 5 + 5, -15, 2.3, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      if (e.state === 'windup') {
        ctx.save();
        ctx.fillStyle = '#ff4d4d';
        ctx.font = 'bold 20px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.fillText('!', e.x, ey - (e.isBoss ? 86 : e.radius + 26));
        ctx.restore();
      }

      if (!e.isBoss) {
        const bw = 44;
        const bx = e.x - bw / 2;
        const by = ey - e.radius - 26;
        ctx.fillStyle = 'rgba(36, 26, 20, 0.78)';
        ctx.fillRect(bx - 1, by - 1, bw + 2, 7);
        // Step 22: Silky trailing white-gold damage drain bar!
        const dispRatio = Math.max(0, (e.displayHp !== undefined ? e.displayHp : e.hp) / e.maxHp);
        ctx.fillStyle = '#fff1b8';
        ctx.fillRect(bx, by, bw * dispRatio, 5);
        ctx.fillStyle = e.isElite ? '#f4a261' : '#e85d5d';
        ctx.fillRect(bx, by, bw * Math.max(0, e.hp / e.maxHp), 5);

        // Step 22 & 23: Elemental Affinity Icon, Weapon Counter WEAK tag & Status Badges!
        const schemas = root.LOM && root.LOM.Schemas;
        const elMeta = schemas && schemas.ELEMENT_META && schemas.ELEMENT_META[e.element];
        const heroEl = combat && combat.heroState && combat.heroState.weapon && combat.heroState.weapon.infusedElement;
        const isCountered = Boolean(heroEl && schemas && schemas.ELEMENT_COUNTERS && schemas.ELEMENT_COUNTERS[e.element] === heroEl);
        if (elMeta) {
          ctx.save();
          ctx.font = 'bold 10px sans-serif';
          ctx.fillStyle = isCountered ? '#72efdd' : elMeta.color;
          ctx.fillText(isCountered ? `${elMeta.icon}✦` : elMeta.icon, bx + bw + 4, by + 6);
          ctx.restore();
        }
        const badges = [];
        if (e.burnTimer > 0) badges.push('🔥');
        if (e.chillTimer > 0) badges.push('❄');
        if (e.state === 'stun') badges.push('💫');
        if (badges.length > 0) {
          ctx.save();
          ctx.font = '11px sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText(badges.join(''), e.x, by - 4);
          ctx.restore();
        }
      }
    }

    /** Persistent Fading 2.5D Ground Footprints, Boss Claw Imprints & Water Ripples! */
    _drawFootprints(ctx, combat) {
      const list = combat && combat.footprints;
      if (!Array.isArray(list) || list.length === 0) return;
      for (const fp of list) {
        const pct = Math.max(0, Math.min(1, fp.life / Math.max(0.01, fp.maxLife)));
        const prog = 1 - pct;
        ctx.save();
        ctx.translate(fp.x, fp.z);
        if (fp.kind === 'water_ripple') {
          ctx.globalAlpha = pct * 0.52;
          ctx.strokeStyle = fp.color || '#72efdd';
          ctx.lineWidth = 1.6;
          const r = 8 + prog * 18;
          ctx.beginPath(); ctx.ellipse(0, 0, r, r * 0.34, 0, 0, Math.PI * 2); ctx.stroke();
        } else if (fp.kind === 'boss_claw') {
          ctx.globalAlpha = pct * 0.45;
          ctx.strokeStyle = fp.color || '#ffe066';
          ctx.lineWidth = 2.2;
          ctx.beginPath(); ctx.ellipse(0, 0, 14, 5.5, 0, 0, Math.PI * 2); ctx.stroke();
          ctx.fillStyle = 'rgba(32, 18, 12, 0.36)';
          ctx.beginPath(); ctx.ellipse(0, 0, 10, 4, 0, 0, Math.PI * 2); ctx.fill();
        } else {
          ctx.globalAlpha = pct * 0.42;
          ctx.fillStyle = fp.color || 'rgba(42, 26, 16, 0.34)';
          ctx.beginPath(); ctx.ellipse(0, 0, 5.2, 2.2, 0, 0, Math.PI * 2); ctx.fill();
        }
        ctx.restore();
      }
    }

    /** Expanding 2.5D Arena Floor Impact Shockwaves & Cracks (Heavy Slams, Boss Landings, Air-Juggle Bounces!) */
    _drawGroundImpacts(ctx, combat) {
      const list = combat && combat.groundImpacts;
      if (!Array.isArray(list) || list.length === 0) return;
      for (const gi of list) {
        const pct = Math.max(0, Math.min(1, gi.life / Math.max(0.01, gi.maxLife)));
        const prog = 1 - pct;
        const r = (gi.radius || 52) * (0.28 + prog * 0.92);
        const ry = r * 0.34;
        const col = gi.color || '#ffe066';
        ctx.save();
        ctx.translate(gi.x, gi.z);
        // Outer expanding dust/mana wave
        ctx.globalAlpha = pct * 0.72;
        ctx.strokeStyle = col;
        ctx.lineWidth = (gi.heavy ? 4.4 : 2.6) * pct + 0.8;
        ctx.beginPath();
        ctx.ellipse(0, 0, r, ry, 0, 0, Math.PI * 2);
        ctx.stroke();
        // Inner luminous echo ring
        ctx.globalAlpha = pct * 0.45;
        ctx.strokeStyle = '#fffef2';
        ctx.lineWidth = 1.8 * pct + 0.6;
        ctx.beginPath();
        ctx.ellipse(0, 0, r * 0.66, ry * 0.66, 0, 0, Math.PI * 2);
        ctx.stroke();
        // Radiating ground-crack fissures on heavy/boss impacts!
        if (gi.heavy) {
          ctx.globalAlpha = pct * 0.56;
          ctx.strokeStyle = '#3b2416';
          ctx.lineWidth = 2.0 * pct + 0.6;
          for (let ci = 0; ci < 6; ci++) {
            const ca = (ci / 6) * Math.PI * 2 + (gi.seed || 0);
            ctx.beginPath();
            ctx.moveTo(Math.cos(ca) * r * 0.18, Math.sin(ca) * ry * 0.18);
            ctx.lineTo(Math.cos(ca + 0.12) * r * 0.52, Math.sin(ca + 0.12) * ry * 0.52);
            ctx.lineTo(Math.cos(ca) * r * 0.84, Math.sin(ca) * ry * 0.84);
            ctx.stroke();
          }
        }
        ctx.restore();
      }
    }

    _drawProjectile(ctx, pr, t) {
      const time = t || 0;
      if (pr.isLightBeam) {
        ctx.save();
        ctx.globalAlpha = 0.72;
        const grad = ctx.createLinearGradient(pr.x - 36, pr.z - 22, pr.x + 12, pr.z - 22);
        grad.addColorStop(0, 'rgba(255,224,102,0)');
        grad.addColorStop(0.5, '#ffe066');
        grad.addColorStop(1, '#ffffff');
        ctx.fillStyle = grad;
        ctx.fillRect(pr.x - 36, pr.z - 38, 48, 30);
        ctx.globalAlpha = 1;
        ctx.fillStyle = '#fffef2';
        ctx.font = 'bold 20px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.fillText('✦', pr.x, pr.z - 16);
        ctx.restore();
        return;
      }
      this._drawShadow(ctx, pr.x, pr.z, 8.5, 3.2, 18);
      ctx.save();
      const col = pr.color || '#ffe066';
      // Tapered world-space comet ribbon trail!
      if (Array.isArray(pr.trail) && pr.trail.length >= 2) {
        ctx.lineCap = 'round';
        for (let ti = 1; ti < pr.trail.length; ti++) {
          const a = pr.trail[ti - 1];
          const b = pr.trail[ti];
          const frac = ti / pr.trail.length;
          ctx.globalAlpha = frac * 0.58;
          ctx.strokeStyle = col;
          ctx.lineWidth = frac * 11 + 1.5;
          ctx.beginPath();
          ctx.moveTo(a.x, a.z - 20);
          ctx.lineTo(b.x, b.z - 20);
          ctx.stroke();
          ctx.globalAlpha = frac * 0.85;
          ctx.strokeStyle = '#fffef2';
          ctx.lineWidth = frac * 3.5 + 0.6;
          ctx.stroke();
        }
      }
      // Radiant watercolor halo + spinning 4-point star glint core!
      const py = pr.z - 20;
      ctx.globalAlpha = 0.42;
      const g = ctx.createRadialGradient(pr.x, py, 2, pr.x, py, 19);
      g.addColorStop(0, '#ffffff');
      g.addColorStop(0.5, col);
      g.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(pr.x, py, 19, 0, Math.PI * 2);
      ctx.fill();

      ctx.globalAlpha = 1;
      ctx.fillStyle = col;
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(pr.x, py, 8.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Rotating starlight sparkles orbiting projectile
      const rot = time * 9 + (pr.x || 0) * 0.04;
      ctx.fillStyle = '#fffef2';
      ctx.font = 'bold 13px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText(pr.glyph || '✦', pr.x + Math.cos(rot) * 1.2, py + 4.5);
      ctx.restore();
    }

    _drawCrystal(ctx, cr, t) {
      this._drawShadow(ctx, cr.x, cr.z, cr.kind === 'xp_crystal' ? 7.5 : 6.5, 2.8, cr.y);
      const cy = cr.z - cr.y - 9 + Math.sin(t * 7 + cr.x) * 2.2;
      ctx.save();
      ctx.translate(cr.x, cy);
      if (cr.kind === 'xp_crystal') {
        // Luminous Hand-Painted Legend of Mana Emerald-Cyan XP Crystal Cluster!
        ctx.save();
        ctx.globalAlpha = 0.34 + Math.sin(t * 9 + cr.x) * 0.12;
        ctx.fillStyle = '#5ef2c8';
        ctx.beginPath();
        ctx.arc(0, 0, 14, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
        const SheetsCr = root.LOM && root.LOM.SpritesSheets;
        if (!(SheetsCr && SheetsCr.drawPickupSprite && SheetsCr.drawPickupSprite(ctx, 'xp_crystal', t, 30))) {
        ctx.fillStyle = '#5ef2c8';
        ctx.strokeStyle = '#1b4f45';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(0, -10);
        ctx.lineTo(7, -2);
        ctx.lineTo(5, 8);
        ctx.lineTo(0, 10);
        ctx.lineTo(-5, 8);
        ctx.lineTo(-7, -2);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = 'rgba(255, 255, 255, 0.78)';
        ctx.beginPath();
        ctx.moveTo(0, -8);
        ctx.lineTo(-4, -2);
        ctx.lineTo(0, 2);
        ctx.closePath();
        ctx.fill();
        }
      } else if (cr.kind === 'lucre' || cr.kind === 'gold') {
        // Gleaming Spinning Golden Lucre Coin!
        const spinW = Math.max(2.2, Math.abs(Math.cos(t * 7.5 + cr.x * 0.1)) * 7.2);
        ctx.fillStyle = '#ffd166';
        ctx.strokeStyle = '#734b12';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.ellipse(0, 0, spinW, 7.5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        if (spinW > 3.5) {
          ctx.fillStyle = '#fff9d6';
          ctx.beginPath();
          ctx.ellipse(-spinW * 0.25, -2, spinW * 0.28, 3, 0, 0, Math.PI * 2);
          ctx.fill();
        }
      } else {
        ctx.fillStyle = cr.color;
        ctx.strokeStyle = '#fff9e6';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(0, -8);
        ctx.lineTo(6, 0);
        ctx.lineTo(0, 8);
        ctx.lineTo(-6, 0);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
      ctx.restore();
    }

    _drawManaBerry(ctx, pk, t) {
      this._drawShadow(ctx, pk.x, pk.z, 9, 3.5, 10);
      const by = pk.z - 14 + Math.sin(pk.bob + t) * 4;
      ctx.save();
      ctx.translate(pk.x, by);
      // Warm healing glow
      ctx.globalAlpha = 0.28 + Math.sin(t * 5) * 0.1;
      ctx.fillStyle = '#ffe066';
      ctx.beginPath();
      ctx.arc(0, 0, 18, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
      const SheetsPk = root.LOM && root.LOM.SpritesSheets;
      if (!(SheetsPk && SheetsPk.drawPickupSprite && SheetsPk.drawPickupSprite(ctx, 'mana_berry', t, 38))) {
      // Plump golden-rose Mana Berry + emerald leaf crown
      ctx.fillStyle = '#ff6b8b';
      ctx.strokeStyle = '#5c1e2e';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(0, 2, 9, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#6ad191';
      ctx.beginPath();
      ctx.ellipse(-4, -7, 5, 2.5, -0.4, 0, Math.PI * 2);
      ctx.ellipse(4, -7, 5, 2.5, 0.4, 0, Math.PI * 2);
      ctx.fill();
      }
      ctx.restore();
    }

    /** Step 22: Boss Phase II/III Telegraphed Arcane Meteor Warning Rings */
    _drawMeteorTelegraphs(ctx, combat) {
      for (const mt of combat.meteorStrikes || []) {
        const prog = 1 - mt.timer / mt.maxTimer;
        ctx.save();
        ctx.translate(mt.x, mt.z);
        ctx.fillStyle = 'rgba(255, 77, 109, 0.16)';
        ctx.strokeStyle = mt.color;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.ellipse(0, 0, mt.radius, mt.radius * 0.42, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        // Expanding inner impact countdown ring
        ctx.fillStyle = 'rgba(255, 224, 102, 0.32)';
        ctx.beginPath();
        ctx.ellipse(0, 0, mt.radius * prog, mt.radius * 0.42 * prog, 0, 0, Math.PI * 2);
        ctx.fill();
        // Descending starlight meteor shaft
        const dropY = -280 * (1 - prog);
        ctx.fillStyle = mt.color;
        ctx.beginPath();
        ctx.arc(0, dropY, 10 + prog * 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    /** Step 16: Painted Ground Danger Telegraphs for Enemy/Boss Lunges (Parry & Shadowstep readability!) */
    _drawEnemyTelegraphs(ctx, combat) {
      const zTol = (root.LOM && root.LOM.CombatTuning && root.LOM.CombatTuning.COMBAT_TUNING.zLaneTolerance) || 26;
      const elMetaMap = (root.LOM && root.LOM.Schemas && root.LOM.Schemas.ELEMENT_META) || {};
      for (const e of combat.enemies || []) {
        if (e.hp <= 0 || e.state !== 'windup') continue;
        const reach = e.isBoss ? 128 : 90;
        const cx = e.x + e.facing * (reach * 0.48);
        const pulse = 0.5 + 0.5 * Math.sin(combat.time * 26);
        const elCol = (e.isBoss && elMetaMap[e.element] && elMetaMap[e.element].color) || '#ff8fa3';
        ctx.save();
        if (e.isBoss) {
          // Ground-projected Z-lane telegraph corridor tinted by active Boss Phase Element
          const laneX = e.facing > 0 ? e.x - 10 : e.x - reach - 36;
          const laneW = reach + 46;
          const laneY = e.z - zTol;
          const laneH = zTol * 2;
          ctx.fillStyle = `rgba(255, 77, 109, ${0.14 + pulse * 0.12})`;
          ctx.fillRect(laneX, laneY, laneW, laneH);
          ctx.strokeStyle = elCol;
          ctx.lineWidth = 2.2;
          ctx.setLineDash([8, 5]);
          ctx.strokeRect(laneX, laneY, laneW, laneH);
          ctx.setLineDash([]);
        }
        ctx.fillStyle = e.isBoss
          ? `rgba(255, 77, 109, ${0.18 + pulse * 0.16})`
          : `rgba(232, 93, 53, ${0.16 + pulse * 0.14})`;
        ctx.strokeStyle = e.isBoss ? elCol : '#ffd166';
        ctx.lineWidth = 2;
        ctx.setLineDash([6, 4]);
        ctx.beginPath();
        ctx.ellipse(cx, e.z, reach * 0.55, e.isBoss ? 22 : 16, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }
    }

    /** Step 16: Hand-Painted Destructible Storybook Arena Props (Urns, Braziers, Shrooms, Pillars) */
    _drawArenaProp(ctx, prop, t) {
      this._drawShadow(ctx, prop.x, prop.z, 17, 6, 0);
      ctx.save();
      ctx.translate(prop.x, prop.z);
      const glint = 0.55 + Math.sin(t * 4.5 + prop.x * 0.03) * 0.35;

      const SheetsPr = root.LOM && root.LOM.SpritesSheets;
      if (SheetsPr && SheetsPr.drawArenaPropSprite && SheetsPr.drawArenaPropSprite(ctx, prop, t)) {
        // Rendered via bespoke hand-painted arena_props_sheet.png!
      } else if (prop.kind === 'treasure_urn') {
        ctx.fillStyle = '#c88246';
        ctx.strokeStyle = '#3b2416';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(0, -14, 14, 16, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#ffe066';
        ctx.fillRect(-12, -16, 24, 4);
        ctx.fillStyle = '#a66230';
        ctx.beginPath();
        ctx.roundRect(-8, -32, 16, 6, 3);
        ctx.fill();
        ctx.stroke();
      } else if (prop.kind === 'ember_brazier') {
        ctx.fillStyle = '#5c4b42';
        ctx.strokeStyle = '#241a14';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(-11, 0);
        ctx.lineTo(-14, -18);
        ctx.lineTo(14, -18);
        ctx.lineTo(11, 0);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        // Flickering watercolor flame
        ctx.fillStyle = '#ff6b35';
        ctx.beginPath();
        ctx.arc(0, -24 + Math.sin(t * 14) * 2, 10, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#ffe066';
        ctx.beginPath();
        ctx.arc(0, -23, 5.5, 0, Math.PI * 2);
        ctx.fill();
      } else if (prop.kind === 'mana_shroom') {
        ctx.fillStyle = '#f2e6cf';
        ctx.strokeStyle = '#3b2d21';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.roundRect(-6, -18, 12, 18, 4);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#4ab888';
        ctx.beginPath();
        ctx.ellipse(0, -20, 17, 11, 0, Math.PI, Math.PI * 2);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#b9fbc0';
        ctx.beginPath();
        ctx.arc(-6, -24, 3, 0, Math.PI * 2);
        ctx.arc(5, -23, 2.5, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // crystal_pillar
        ctx.fillStyle = '#845ec2';
        ctx.strokeStyle = '#2c1e4a';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(0, -38);
        ctx.lineTo(12, -20);
        ctx.lineTo(8, 0);
        ctx.lineTo(-8, 0);
        ctx.lineTo(-12, -20);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#a8d8ff';
        ctx.globalAlpha = 0.65;
        ctx.beginPath();
        ctx.moveTo(0, -35);
        ctx.lineTo(5, -18);
        ctx.lineTo(0, -6);
        ctx.lineTo(-5, -18);
        ctx.closePath();
        ctx.fill();
      }

      // Subtle golden interactive sparkle above prop
      ctx.globalAlpha = glint;
      ctx.fillStyle = prop.accent || '#ffe066';
      ctx.font = 'bold 11px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('✦', 0, -40);
      ctx.restore();
    }

    /** Step 21: Shimmering Interactive Elemental Mana Well (stand inside to absorb +30 ST & +15 HP!) */
    _drawManaWell(ctx, combat) {
      const w = combat.manaWell;
      if (!w) return;
      const pulse = 0.5 + 0.5 * Math.sin(combat.time * 6);
      const pct = Math.min(1, w.charge / 1.1);
      ctx.save();
      ctx.translate(w.x, w.z);
      ctx.globalAlpha = 0.22 + pulse * 0.14;
      ctx.fillStyle = w.color;
      ctx.beginPath();
      ctx.ellipse(0, 0, 44, 18, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 0.92;
      ctx.strokeStyle = w.color;
      ctx.lineWidth = 2.4;
      ctx.setLineDash([7, 5]);
      ctx.beginPath();
      ctx.ellipse(0, 0, 44, 18, 0, 0, Math.PI * 2);
      ctx.stroke();
      if (pct > 0) {
        ctx.setLineDash([]);
        ctx.strokeStyle = '#ffe066';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.ellipse(0, 0, 44, 18, 0, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * pct);
        ctx.stroke();
      }
      ctx.fillStyle = '#fff8dc';
      ctx.font = 'bold 10px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(pct > 0 ? `${w.icon} ABSORBING ${Math.round(pct * 100)}%` : `${w.icon} MANA WELL (STAND)`, 0, -22);
      ctx.restore();
    }

    /** Step 19: Expanding Elemental Mana Ground Rune Sigil */
    _drawGroundSigils(ctx, combat) {
      for (const sg of combat.groundSigils || []) {
        const prog = 1 - sg.life / sg.maxLife;
        const r = 18 + prog * sg.maxR;
        ctx.save();
        ctx.globalAlpha = Math.max(0, (1 - prog) * 0.78);
        ctx.strokeStyle = sg.color;
        ctx.lineWidth = 3 * (1 - prog * 0.6);
        ctx.beginPath();
        ctx.ellipse(sg.x, sg.z, r, r * 0.42, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([6, 6]);
        ctx.beginPath();
        ctx.ellipse(sg.x, sg.z, r * 0.72, r * 0.30, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
    }

    /** Step 19: Hand-Drawn Interactive Storybook Treasure Chest */
    _drawTreasureChest(ctx, ch, t) {
      this._drawShadow(ctx, ch.x, ch.z, 18, 6.5, ch.y);
      ctx.save();
      ctx.globalAlpha = ch.fade;
      ctx.translate(ch.x, ch.z - ch.y);
      // Warm golden shimmer behind unopened chest
      if (!ch.opened) {
        ctx.save();
        ctx.globalAlpha = 0.28 + Math.sin(t * 7) * 0.12;
        ctx.fillStyle = '#ffe066';
        ctx.beginPath();
        ctx.arc(0, -18, 28, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      const SheetsCh = root.LOM && root.LOM.SpritesSheets;
      const drewChest = Boolean(SheetsCh && SheetsCh.drawTreasureChestSprite && SheetsCh.drawTreasureChestSprite(ctx, ch, t));
      if (!drewChest) {
      // Chest wood body + brass trim
      ctx.fillStyle = '#8b5128';
      ctx.strokeStyle = '#2d1a0d';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(-16, -20, 32, 20, 4);
      ctx.fill();
      ctx.stroke();
      // Lid (tilted open if opened)
      ctx.fillStyle = ch.opened ? '#5c3317' : '#a86432';
      ctx.beginPath();
      ctx.roundRect(-17, ch.opened ? -31 : -26, 34, 9, 4);
      ctx.fill();
      ctx.stroke();
      // Gold clasp & trim bands
      ctx.fillStyle = '#ffd166';
      ctx.fillRect(-12, -20, 4, 20);
      ctx.fillRect(8, -20, 4, 20);
      ctx.fillRect(-4, -17, 8, 6);
      }
      if (!ch.opened) {
        ctx.fillStyle = '#fff5c2';
        ctx.font = 'bold 10px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('🎁 OPEN', 0, drewChest ? -58 : -33);
      }
      ctx.restore();
    }

    _drawBiomeAtmosphere(ctx, combat) {
      const ba = typeof window !== 'undefined' && window.LOM && window.LOM.BiomeAudio;
      if (!ba || typeof ba.getBiomeAtmosphere !== 'function') return;
      const artId = combat.artifact && combat.artifact.id;
      const spec = ba.getBiomeAtmosphere(artId);
      if (!spec) return;
      const t = combat.time || 0;
      ctx.save();
      // Subtle painterly biome atmospheric wash
      ctx.fillStyle = spec.wash;
      ctx.fillRect(0, 0, this.w, this.h);

      if (spec.biome === 'desert') {
        // Sweeping golden sand sheets & warm dust motes
        ctx.strokeStyle = 'rgba(244, 198, 114, 0.34)';
        ctx.lineWidth = 2.0;
        for (let i = 0; i < 6; i++) {
          const sx = ((i * 210 + t * (120 + i * 18)) % (this.w + 260)) - 130;
          const sy = 150 + i * 52 + Math.sin(t * 1.4 + i) * 14;
          ctx.beginPath();
          ctx.moveTo(sx, sy);
          ctx.quadraticCurveTo(sx + 65, sy - 10, sx + 135, sy + 4);
          ctx.stroke();
        }
        ctx.fillStyle = spec.accent;
        for (let i = 0; i < spec.count; i++) {
          const px = ((i * 79 + t * (95 + (i % 5) * 16)) % this.w + this.w) % this.w;
          const py = 120 + ((i * 43 + Math.sin(t * 2 + i) * 18) % 330);
          ctx.globalAlpha = 0.28 + (i % 3) * 0.14;
          ctx.beginPath();
          ctx.arc(px, py, 1.5 + (i % 2), 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (spec.biome === 'snow') {
        // Layered softly swaying snowfall
        ctx.fillStyle = spec.accent;
        for (let i = 0; i < spec.count; i++) {
          const depth = 0.65 + (i % 3) * 0.35;
          const px = ((i * 91 + Math.sin(t * 0.9 * depth + i) * 28 + t * 22 * depth) % this.w + this.w) % this.w;
          const py = ((i * 53 + t * 44 * depth) % this.h + this.h) % this.h;
          ctx.globalAlpha = 0.42 + (i % 3) * 0.18;
          ctx.beginPath();
          ctx.arc(px, py, 1.8 * depth, 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (spec.biome === 'beach') {
        // Rising sea-spray sparkles & sunlit aqua glints
        for (let i = 0; i < spec.count; i++) {
          const px = ((i * 87 + Math.sin(t * 1.3 + i) * 22 + t * 26) % this.w + this.w) % this.w;
          const py = 260 + ((i * 39 - t * (16 + (i % 4) * 5)) % 190 + 190) % 190;
          ctx.globalAlpha = 0.28 + Math.abs(Math.sin(t * 3 + i)) * 0.48;
          ctx.fillStyle = i % 3 === 0 ? '#fff6b3' : spec.accent;
          ctx.beginPath();
          ctx.arc(px, py, 1.8 + (i % 2) * 0.9, 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (spec.biome === 'mines') {
        // Glowing mineral crystal dust (cyan / emerald / amber)
        const colors = ['#72efdd', '#ffd166', '#95d5b2'];
        for (let i = 0; i < spec.count; i++) {
          const px = (i * 101 + Math.sin(t * 0.7 + i) * 26) % this.w;
          const py = 70 + ((i * 67 + Math.cos(t * 0.8 + i) * 20) % 360);
          ctx.globalAlpha = 0.25 + Math.abs(Math.sin(t * 2.4 + i * 1.3)) * 0.55;
          ctx.fillStyle = colors[i % colors.length];
          ctx.beginPath();
          ctx.moveTo(px, py - 3.5);
          ctx.lineTo(px + 2.5, py);
          ctx.lineTo(px, py + 3.5);
          ctx.lineTo(px - 2.5, py);
          ctx.closePath();
          ctx.fill();
        }
      } else if (spec.biome === 'observatory') {
        // Twinkling starfield & drifting diagonal shooting starlight streaks
        for (let i = 0; i < spec.count; i++) {
          const sx = (i * 73 + 29) % this.w;
          const sy = 20 + ((i * 41) % 210);
          ctx.globalAlpha = 0.22 + Math.abs(Math.sin(t * 2.2 + i * 1.7)) * 0.65;
          ctx.fillStyle = i % 4 === 0 ? '#ffe8a3' : spec.accent;
          ctx.beginPath();
          ctx.arc(sx, sy, 1.4 + (i % 3) * 0.7, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.strokeStyle = 'rgba(232, 212, 255, 0.46)';
        ctx.lineWidth = 1.6;
        for (let j = 0; j < 2; j++) {
          const phase = ((t * 0.35 + j * 0.5) % 1);
          const lx = this.w - phase * (this.w + 180) + j * 90;
          const ly = 24 + j * 58 + phase * 115;
          ctx.globalAlpha = Math.sin(phase * Math.PI) * 0.65;
          ctx.beginPath();
          ctx.moveTo(lx, ly);
          ctx.lineTo(lx + 46, ly - 22);
          ctx.stroke();
        }
      } else if (spec.biome === 'forest') {
        // Warm sun-dappled woodland pollen & gently drifting emerald leaves
        for (let i = 0; i < spec.count; i++) {
          const px = ((i * 83 + Math.sin(t * 0.8 + i) * 32 + t * 18) % this.w + this.w) % this.w;
          const py = ((i * 59 + t * (14 + (i % 3) * 6) + Math.cos(t * 1.1 + i) * 10) % this.h + this.h) % this.h;
          ctx.globalAlpha = 0.26 + Math.abs(Math.sin(t * 1.9 + i)) * 0.42;
          ctx.fillStyle = i % 3 === 0 ? '#7cc47f' : spec.accent;
          ctx.beginPath();
          ctx.ellipse(px, py, 2.8, 1.5, Math.sin(t + i) * 0.7, 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (spec.biome === 'underworld') {
        // Rising volcanic embers & floating amethyst twilight spirit wisps
        for (let i = 0; i < spec.count; i++) {
          const px = ((i * 77 + Math.sin(t * 1.2 + i) * 26) % this.w + this.w) % this.w;
          const py = this.h - ((i * 49 + t * (28 + (i % 4) * 10)) % this.h);
          ctx.globalAlpha = 0.28 + Math.abs(Math.sin(t * 3.1 + i)) * 0.52;
          ctx.fillStyle = i % 3 === 0 ? '#c77dff' : spec.accent;
          ctx.beginPath();
          ctx.arc(px, py, i % 3 === 0 ? 2.6 : 1.9, 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (spec.biome === 'clockwork') {
        // Floating golden brass dust & tiny glinting escapement sparks
        for (let i = 0; i < spec.count; i++) {
          const px = ((i * 97 + Math.sin(t * 1.1 + i) * 18 + t * 14) % this.w + this.w) % this.w;
          const py = 65 + ((i * 61 + Math.cos(t * 0.9 + i) * 18) % 360);
          ctx.globalAlpha = 0.24 + Math.abs(Math.sin(t * 3.4 + i * 1.2)) * 0.54;
          ctx.strokeStyle = i % 2 === 0 ? spec.accent : '#e9c46a';
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.arc(px, py, 2.6 + (i % 2), 0, Math.PI * 2);
          ctx.stroke();
        }
      }
      ctx.restore();
    }

    _drawWeather(ctx, combat) {
      const w = combat.weather;
      if (!w) return;
      const t = combat.time;
      ctx.save();
      if (w.id === 'water') {
        ctx.strokeStyle = 'rgba(155, 224, 255, 0.42)';
        ctx.lineWidth = 1.4;
        for (let i = 0; i < 26; i++) {
          const rx = ((i * 97 - t * 140) % this.w + this.w) % this.w;
          const ry = (i * 61 + t * 340) % this.h;
          ctx.beginPath();
          ctx.moveTo(rx, ry);
          ctx.lineTo(rx - 6, ry + 14);
          ctx.stroke();
        }
      } else if (w.id === 'fire') {
        for (let i = 0; i < 18; i++) {
          const ex = (i * 113 + Math.sin(t * 2 + i) * 28) % this.w;
          const ey = this.h - ((i * 59 + t * (48 + (i % 4) * 14)) % this.h);
          ctx.globalAlpha = 0.5 + Math.sin(t * 5 + i) * 0.3;
          ctx.fillStyle = i % 2 === 0 ? '#ffd166' : '#ff6b35';
          ctx.beginPath();
          ctx.arc(ex, ey, 2.2 + (i % 2), 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (w.id === 'wind' || w.id === 'earth') {
        for (let i = 0; i < 16; i++) {
          const lx = (i * 107 + t * (w.id === 'wind' ? 95 : 42)) % this.w;
          const ly = (i * 71 + t * 38 + Math.sin(t * 2.5 + i) * 18) % this.h;
          ctx.globalAlpha = 0.65;
          ctx.fillStyle = w.color;
          ctx.beginPath();
          ctx.ellipse(lx, ly, 4.5, 2.4, t + i, 0, Math.PI * 2);
          ctx.fill();
        }
      } else {
        // Light starlight motes or Dark twilight fireflies
        for (let i = 0; i < 16; i++) {
          const fx = (i * 103 + Math.sin(t * 1.1 + i) * 35 + this.w) % this.w;
          const fy = 60 + ((i * 67 + Math.cos(t * 1.3 + i) * 22) % 360);
          ctx.globalAlpha = 0.35 + Math.abs(Math.sin(t * 3 + i)) * 0.55;
          ctx.fillStyle = w.color;
          ctx.beginPath();
          ctx.arc(fx, fy, 2.5 + (i % 2) * 0.8, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.restore();
    }

    _drawParticles(ctx, particles) {
      for (const pt of particles) {
        ctx.save();
        ctx.globalAlpha = Math.max(0, pt.life / pt.maxLife);
        ctx.fillStyle = pt.color;
        const px = pt.x;
        const py = pt.z - pt.y;
        if (pt.size >= 4.2) {
          // Step 25: Crisp 4-point storybook star-spark on heavy/crit/parry impacts!
          const r = pt.size * 1.45;
          ctx.beginPath();
          ctx.moveTo(px, py - r);
          ctx.lineTo(px + r * 0.32, py - r * 0.32);
          ctx.lineTo(px + r, py);
          ctx.lineTo(px + r * 0.32, py + r * 0.32);
          ctx.lineTo(px, py + r);
          ctx.lineTo(px - r * 0.32, py + r * 0.32);
          ctx.lineTo(px - r, py);
          ctx.lineTo(px - r * 0.32, py - r * 0.32);
          ctx.closePath();
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(px, py, pt.size, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
    }

    _drawFloatingTexts(ctx, texts) {
      for (const ft of texts) {
        ctx.save();
        const age = ft.maxLife - ft.life;
        // Milestone 4: Crisp bouncing damage numbers with hitType scaling & storybook ink outline
        const baseScale = ft.scale || (ft.big ? 1.12 : 1.0);
        const popScale = age < 0.14 ? baseScale * (1.0 + (1 - age / 0.14) * (ft.big ? 0.36 : 0.18)) : baseScale;
        ctx.globalAlpha = Math.max(0, Math.min(1, (ft.life / ft.maxLife) * 1.35));
        ctx.translate(ft.x, ft.y);
        if (Math.abs(popScale - 1) > 0.001) ctx.scale(popScale, popScale);
        const fontPx = ft.hitType === 'weakness' ? 19 : ft.big ? 17 : ft.hitType === 'resisted' ? 12 : 14;
        ctx.font = `bold ${fontPx}px Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.lineJoin = 'round';
        ctx.lineWidth = ft.big ? 3.8 : 3.0;
        ctx.strokeStyle = ft.hitType === 'resisted' ? 'rgba(26, 28, 34, 0.82)' : 'rgba(34, 22, 16, 0.92)';
        ctx.strokeText(ft.text, 0, 0);
        ctx.fillStyle = ft.color;
        ctx.fillText(ft.text, 0, 0);
        ctx.restore();
      }
    }

    _ensurePaperGrainCanvas() {
      if (this._paperGrainCanvas || typeof document === 'undefined') return this._paperGrainCanvas || null;
      try {
        const c = document.createElement('canvas');
        c.width = 160;
        c.height = 160;
        const g = c.getContext('2d');
        if (!g) return null;
        // Deterministic cold-press watercolor paper tooth (no per-frame noise!)
        let seed = 1337;
        const rand = () => {
          seed = (seed * 16807) % 2147483647;
          return (seed - 1) / 2147483646;
        };
        g.fillStyle = 'rgba(248, 238, 214, 0.0)';
        g.fillRect(0, 0, 160, 160);
        for (let i = 0; i < 650; i++) {
          const x = rand() * 160;
          const y = rand() * 160;
          const w = 1 + rand() * 3.5;
          const h = 1 + rand() * 1.5;
          g.fillStyle = rand() > 0.5 ? 'rgba(92, 62, 34, 0.055)' : 'rgba(255, 249, 232, 0.08)';
          g.fillRect(x, y, w, h);
        }
        this._paperGrainCanvas = c;
        return c;
      } catch {
        return null;
      }
    }

    _drawPaperGrain(ctx) {
      const grain = this._ensurePaperGrainCanvas();
      if (!grain) return;
      ctx.save();
      const pat = ctx.createPattern(grain, 'repeat');
      if (pat) {
        ctx.fillStyle = pat;
        ctx.fillRect(0, 0, this.w, this.h);
      }
      ctx.restore();
    }

    _drawVignette(ctx, combat) {
      const boss = combat && combat.getActiveBoss ? combat.getActiveBoss() : null;
      const bossEnraged = Boolean(boss && boss.phase >= 2);
      const grad = ctx.createRadialGradient(this.w / 2, this.h / 2, 235, this.w / 2, this.h / 2, 565);
      grad.addColorStop(0, 'rgba(255, 244, 214, 0.02)');
      grad.addColorStop(0.74, 'rgba(68, 44, 22, 0.07)');
      grad.addColorStop(1, bossEnraged ? 'rgba(96, 26, 48, 0.34)' : 'rgba(72, 46, 22, 0.24)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, this.w, this.h);
    }

    _drawCombatHUD(ctx, combat) {
      const p = combat.player;
      const w = combat.heroState.weapon;

      // Top-left Storybook Hero Plaque (+ Painted 1990s JRPG Portrait Medallion!)
      ctx.save();
      ctx.fillStyle = 'rgba(42, 31, 24, 0.84)';
      ctx.strokeStyle = '#e8c474';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(14, 12, 336, 72, 10);
      ctx.fill();
      ctx.stroke();

      const portrait = this._getBgImage('assets/characters/hero_portrait.jpg');
      const ox = portrait ? 58 : 0;
      if (portrait) {
        ctx.save();
        ctx.beginPath();
        ctx.roundRect(22, 20, 52, 56, 8);
        ctx.clip();
        ctx.drawImage(portrait, 22, 20, 52, 56);
        ctx.restore();
        ctx.strokeStyle = '#e8c474';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.roundRect(22, 20, 52, 56, 8);
        ctx.stroke();
      }

      ctx.fillStyle = '#fff5dc';
      ctx.font = 'bold 12px Georgia, serif';
      ctx.fillText(`${combat.heroState.name} Lv.${combat.heroState.level || 1} · ${w.name} (${combat.heroStats.totalAtk} ATK)`, 26 + ox, 29);

      // HP Bar
      ctx.fillStyle = '#2d201c';
      ctx.fillRect(26 + ox, 36, 174, 11);
      ctx.fillStyle = '#e05a5a';
      ctx.fillRect(26 + ox, 36, 174 * Math.max(0, p.hp / p.maxHp), 11);
      ctx.fillStyle = '#fff8eb';
      ctx.font = 'bold 10px sans-serif';
      ctx.fillText(`HP ${p.hp}/${p.maxHp}`, 206 + ox, 45);

      // Special Technique (ST) Gauge + Active ST Name & Readiness
      const stReady = p.st >= 100;
      const activeST = combat.getActiveSTDef ? combat.getActiveSTDef() : null;
      ctx.fillStyle = '#2d201c';
      ctx.fillRect(26 + ox, 52, 174, 11);
      ctx.fillStyle = stReady ? '#ffe066' : '#58b4d1';
      ctx.fillRect(26 + ox, 52, 174 * (p.st / 100), 11);
      ctx.fillStyle = stReady ? '#ffe066' : p.st >= 35 ? '#98f5c1' : '#cdebf5';
      const stShort = activeST ? activeST.name.slice(0, 12) : 'ST';
      ctx.fillText(stReady ? `★ ${stShort} [U]!` : p.st >= 35 ? `♪[I] · ST ${Math.floor(p.st)}%` : `ST ${Math.floor(p.st)}%`, 206 + ox, 61);
      // Step 21: Active Weapon-Class Passive subtitle
      const wcPassive = combat.heroStats && combat.heroStats.weaponClass && combat.heroStats.weaponClass.passive;
      if (wcPassive) {
        ctx.fillStyle = '#d7cbb4';
        ctx.font = '9px sans-serif';
        ctx.fillText(`✦ ${wcPassive}`, 26 + ox, 76);
      }

      // Milestone 1 & 3: Bottom-Left Legend of Mana 4-Slot Equipable Abilities HUD Strip (All 9 Abilities + Spark Chain Progress!)
      if (combat.abilitySlots && combat.abilitySlots.length > 0) {
        const schemas = root.LOM && root.LOM.Schemas;
        const abDefs = (schemas && schemas.EQUIPABLE_ABILITIES) || {};
        const stDefs = Object.values((schemas && schemas.SPECIAL_TECHNIQUES) || {});
        const hasBoss = Boolean(combat.getActiveBoss && combat.getActiveBoss());
        const slotW = 92;
        const slotH = 36;
        const startX = 14;
        const startY = hasBoss ? this.h - 104 : this.h - 48;
        for (let i = 0; i < Math.min(4, combat.abilitySlots.length); i++) {
          const abId = combat.abilitySlots[i];
          const ab = abDefs[abId];
          if (!ab) continue;
          const sx = startX + i * (slotW + 5);
          const cdMap = {
            lunge: p.dashCd || 0,
            backflip: p.backflipCd || 0,
            jump: p.jumpCd || 0,
            roll: p.rollCd || 0,
            grapple: p.grappleCd || 0,
            counter: p.counterCd || 0,
            spin: p.spinCd || 0,
            double_jump: 0,
            guard: 0,
          };
          const cd = cdMap[abId] || 0;
          const reqST = stDefs.find((s) => s.unlockReq && (s.unlockReq.abilityId === abId || (Array.isArray(s.unlockReq.abilities) && s.unlockReq.abilities.includes(abId))));
          const sparked = Boolean(reqST && (combat.unlockedSTs || []).includes(reqST.id));
          const uses = (combat.abilityUses && combat.abilityUses[abId]) || 0;
          const reqN = (reqST && reqST.unlockReq && (reqST.unlockReq.uses || reqST.unlockReq.usesEach)) || 3;

          ctx.fillStyle = cd > 0 ? 'rgba(30, 22, 18, 0.72)' : 'rgba(42, 31, 24, 0.88)';
          ctx.strokeStyle = sparked ? '#ffe066' : cd > 0 ? '#7d6b58' : '#d9a441';
          ctx.lineWidth = sparked ? 2 : 1.4;
          ctx.beginPath();
          ctx.roundRect(sx, startY, slotW, slotH, 7);
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = cd > 0 ? '#a89a88' : '#fff5dc';
          ctx.font = 'bold 10px Georgia, serif';
          ctx.fillText(`${ab.icon} ${ab.name}`, sx + 6, startY + 14);
          ctx.fillStyle = sparked ? '#ffe066' : '#a8e6cf';
          ctx.font = 'bold 8.5px sans-serif';
          const sparkTxt = cd > 0 ? `${cd.toFixed(1)}s` : sparked ? '💡ST' : `${Math.min(uses, reqN)}/${reqN}`;
          ctx.fillText(`[${i + 1}] ${sparkTxt}`, sx + 6, startY + 29);
        }
      }

      // Expansive 2.5D Continent Corner Minimap & Wide Stage Horizon Progress Bar
      if (combat.overworldMode && combat.overworldMinimap) {
        this._drawOverworldMinimap(ctx, combat);
      }
      if (combat.overworldMode && (combat.stageWidth || 960) > this.w) {
        this._drawOverworldHorizonBar(ctx, combat);
      }

      // Milestone 3: Compact Branching Dungeon Mini-Map HUD (Bottom-Right when in multiRoom!)
      if (combat.dungeonBranch && !combat.getActiveBoss()) {
        const db = combat.dungeonBranch;
        const mx = this.w - 138;
        const my = this.h - 74;
        ctx.save();
        ctx.fillStyle = 'rgba(34, 24, 16, 0.84)';
        ctx.strokeStyle = '#e8c474';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.roundRect(mx, my, 124, 62, 8);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#ffe8a3';
        ctx.font = 'bold 8.5px sans-serif';
        ctx.fillText('🗺 BRANCH MAP', mx + 8, my + 12);

        const drawNode = (nx, ny, id, glyph, unlocked = true) => {
          const cur = db.currentRoomId === id;
          const clr = Boolean(db.cleared[id]);
          ctx.fillStyle = cur ? '#ffe066' : clr ? '#6ad191' : unlocked ? 'rgba(255,245,220,0.32)' : 'rgba(120,100,90,0.22)';
          ctx.strokeStyle = cur ? '#ffffff' : '#d9a441';
          ctx.lineWidth = cur ? 2 : 1;
          ctx.beginPath();
          ctx.roundRect(nx - 8, ny - 6, 16, 12, 3);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = cur || clr ? '#24180e' : '#fff5dc';
          ctx.font = 'bold 8px sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText(glyph, nx, ny + 3);
          ctx.textAlign = 'left';
        };
        // West Shrine -> Main 0 -> Main 1..N + North Vault above Main 0
        ctx.strokeStyle = 'rgba(232, 196, 116, 0.55)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(mx + 22, my + 44);
        ctx.lineTo(mx + 104, my + 44);
        ctx.moveTo(mx + 46, my + 44);
        ctx.lineTo(mx + 46, my + 24);
        ctx.stroke();
        drawNode(mx + 22, my + 44, 'spirit_shrine', '✦', db.westUnlocked);
        drawNode(mx + 46, my + 24, 'secret_treasure', '💎', db.northUnlocked);
        drawNode(mx + 46, my + 44, 'main_0', '1', true);
        if (db.mainWaveCount >= 2) drawNode(mx + 74, my + 44, 'main_1', '2', true);
        if (db.mainWaveCount >= 3) drawNode(mx + 102, my + 44, 'main_2', '👑', true);
        ctx.restore();
      }

      // Step 4 & 17: Combo Counter, Animated Style Rank Medallion Ring & Fever Multiplier
      if (combat.comboCount >= 2) {
        const feverBonus = combat.getStyleRankBonus ? Math.round((combat.getStyleRankBonus() - 1) * 100) : 0;
        const styleSnap = combat.getStyleRankSnapshot ? combat.getStyleRankSnapshot() : null;
        const badgeW = feverBonus > 0 ? 238 : 178;
        ctx.fillStyle = 'rgba(42, 26, 18, 0.88)';
        ctx.strokeStyle = combat.comboCount >= 12 ? '#ffe066' : combat.comboCount >= 7 ? '#72efdd' : '#f4a261';
        ctx.lineWidth = combat.comboCount >= 7 ? 2.4 : 2;
        ctx.beginPath();
        ctx.roundRect(14, 90, badgeW, 30, 8);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#ffe066';
        ctx.font = 'bold 12px Georgia, serif';
        const feverStr = feverBonus > 0 ? ` (+${feverBonus}% FEVER!)` : '';
        ctx.fillText(`${combat.comboCount} HIT · ${combat.getStyleRank()}${feverStr}`, 24, 110);

        if (styleSnap && styleSnap.active) {
          ctx.save();
          const mx = 14 + badgeW + 22;
          const my = 105;
          const r = 15;
          ctx.fillStyle = 'rgba(34, 22, 16, 0.92)';
          ctx.beginPath();
          ctx.arc(mx, my, r, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = 'rgba(255, 245, 220, 0.22)';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.arc(mx, my, r - 2, 0, Math.PI * 2);
          ctx.stroke();
          ctx.strokeStyle = styleSnap.color || '#ffd43b';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.arc(mx, my, r - 2, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * Math.max(0.08, styleSnap.progress));
          ctx.stroke();
          ctx.fillStyle = styleSnap.color || '#ffd43b';
          ctx.font = 'bold 11px Georgia, serif';
          ctx.textAlign = 'center';
          ctx.fillText(styleSnap.rank, mx, my + 4);
          ctx.restore();
        }
      }
      const isNoFuture = Boolean((combat.heroStats && combat.heroStats.noFutureMode) || combat.ngPlusMode === 'no_future');
      const isNightmare = !isNoFuture && combat.ngPlusMode === 'nightmare';
      if (isNoFuture || isNightmare) {
        ctx.fillStyle = isNoFuture ? 'rgba(130, 24, 38, 0.9)' : 'rgba(62, 30, 96, 0.92)';
        ctx.strokeStyle = isNoFuture ? '#ff8fa3' : '#d0bfff';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.roundRect(260, 90, 122, 26, 7);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = isNoFuture ? '#ffe5ec' : '#f3f0ff';
        ctx.font = 'bold 11px sans-serif';
        ctx.fillText(isNoFuture ? '☠ NO FUTURE' : '🌙 NIGHTMARE', 272, 107);
      }
      if (combat.activeSeals && combat.activeSeals.length > 0) {
        const sx = (isNoFuture || isNightmare) ? 390 : 260;
        ctx.fillStyle = 'rgba(72, 34, 96, 0.9)';
        ctx.strokeStyle = '#e0aaff';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.roundRect(sx, 90, 118, 26, 7);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#f3d9fa';
        ctx.font = 'bold 11px sans-serif';
        ctx.fillText(`🔱 ${combat.activeSeals.length} SEAL${combat.activeSeals.length > 1 ? 'S' : ''} ON`, sx + 12, 107);
      }

      // Step 20: Mana Overdrive Golden Watercolor Screen Edge Glow & Active Countdown Pill!
      if (p.overdriveTimer > 0) {
        ctx.save();
        ctx.strokeStyle = 'rgba(255, 224, 102, 0.55)';
        ctx.lineWidth = 8;
        ctx.strokeRect(4, 4, this.w - 8, this.h - 8);
        ctx.fillStyle = 'rgba(54, 28, 14, 0.90)';
        ctx.strokeStyle = '#ffe066';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(14, 126, 204, 24, 7);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#ffe066';
        ctx.font = 'bold 11px sans-serif';
        ctx.fillText(`🔥 OVERDRIVE ACTIVE (${p.overdriveTimer.toFixed(1)}s)`, 24, 142);
        ctx.restore();
      } else if (p.overdriveCd <= 0 && p.st >= 50) {
        ctx.fillStyle = 'rgba(42, 31, 24, 0.80)';
        ctx.strokeStyle = '#ff9f43';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.roundRect(14, 126, 174, 22, 7);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#ffd166';
        ctx.font = 'bold 10px sans-serif';
        ctx.fillText('🔥 OVERDRIVE READY [F]!', 24, 141);
      }

      // Dedicated Storybook Boss Health & Stagger Break Bar (or Side-by-Side Twin Boss Bars in 2v2 Crucible!)
      const crucHud = combat.getCrucibleHudSnapshot ? combat.getCrucibleHudSnapshot() : null;
      const boss = combat.getActiveBoss ? combat.getActiveBoss() : null;
      if (crucHud && crucHud.bosses && crucHud.bosses.length >= 2) {
        const barY = this.h - 102;
        const barW = 294;
        const startXs = [180, 486];
        for (let bi = 0; bi < 2; bi++) {
          const b = crucHud.bosses[bi];
          if (!b) continue;
          const bx0 = startXs[bi];
          const dead = b.hp <= 0;
          ctx.save();
          ctx.fillStyle = dead ? 'rgba(30, 22, 26, 0.65)' : 'rgba(36, 20, 34, 0.90)';
          ctx.strokeStyle = dead ? '#6e5e5e' : b.breakTimer > 0 ? '#72efdd' : b.vengeanceEnraged ? '#ff4d6d' : '#e8c474';
          ctx.lineWidth = b.vengeanceEnraged ? 2.4 : 1.8;
          ctx.beginPath();
          ctx.roundRect(bx0, barY, barW, 44, 9);
          ctx.fill();
          ctx.stroke();

          const bPort = this._getBgImage(b.portrait);
          const ox = bPort ? 40 : 0;
          if (bPort) {
            ctx.save();
            ctx.beginPath();
            ctx.roundRect(bx0 + 6, barY + 5, 34, 34, 5);
            ctx.clip();
            ctx.drawImage(bPort, bx0 + 6, barY + 5, 34, 34);
            ctx.restore();
          }
          ctx.fillStyle = dead ? '#9a8c8c' : b.vengeanceEnraged ? '#ff8787' : '#ffe5ec';
          ctx.font = 'bold 10.5px Georgia, serif';
          const tag = dead ? ' ✕ KO' : b.breakTimer > 0 ? ' 💥BRK' : b.vengeanceEnraged ? ' 🔥VENG' : '';
          ctx.fillText(`${b.name.slice(0, 18)}${tag}`, bx0 + 10 + ox, barY + 16);
          const trackW = barW - 18 - ox;
          ctx.fillStyle = '#2a1826';
          ctx.fillRect(bx0 + 10 + ox, barY + 22, trackW, 8);
          if (!dead) {
            const dRatio = Math.max(0, (b.displayHp !== undefined ? b.displayHp : b.hp) / b.maxHp);
            ctx.fillStyle = '#fff1b8';
            ctx.fillRect(bx0 + 10 + ox, barY + 22, trackW * dRatio, 8);
            ctx.fillStyle = b.vengeanceEnraged ? '#ff4d6d' : '#c84b6b';
            ctx.fillRect(bx0 + 10 + ox, barY + 22, trackW * Math.max(0, b.hp / b.maxHp), 8);
          }
          if (b.maxStagger > 0 && !dead) {
            const stR = b.breakTimer > 0 ? b.breakTimer / 3.2 : Math.min(1, (b.stagger || 0) / b.maxStagger);
            ctx.fillStyle = '#221520';
            ctx.fillRect(bx0 + 10 + ox, barY + 34, trackW, 4);
            ctx.fillStyle = b.breakTimer > 0 ? '#72efdd' : '#ffd166';
            ctx.fillRect(bx0 + 10 + ox, barY + 34, trackW * stR, 4);
          }
          ctx.restore();
        }
        // Top-Center 2v2 Crucible Timer & Synergy Telegraph Pill
        ctx.save();
        const cw = 330;
        const cx0 = this.w / 2 - cw / 2;
        ctx.fillStyle = 'rgba(38, 22, 34, 0.90)';
        ctx.strokeStyle = crucHud.vengeanceActive ? '#ff4d6d' : (crucHud.match.color || '#ffe066');
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(cx0, 12, cw, 32, 8);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#ffe8a3';
        ctx.font = 'bold 10.5px monospace';
        ctx.textAlign = 'center';
        const synTxt = crucHud.vengeanceActive ? '🔥 VENGEANCE!' : `⚡Syn ${crucHud.synergyCd.toFixed(1)}s`;
        ctx.fillText(`⚔ 2v2 T${crucHud.match.tier} · ${crucHud.elapsed.toFixed(1)}s / 🥇${crucHud.goldSec}s · ${synTxt}`, this.w / 2, 32);
        ctx.restore();
      } else if (boss) {
        ctx.fillStyle = 'rgba(36, 20, 34, 0.90)';
        ctx.strokeStyle = boss.breakTimer > 0 ? '#72efdd' : boss.phase === 3 ? '#ffe066' : boss.phase === 2 ? '#ff6b8b' : '#e8c474';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.roundRect(180, this.h - 58, 600, 48, 10);
        ctx.fill();
        ctx.stroke();

        const bPort = this._getBgImage(boss.portrait);
        const bx = bPort ? 46 : 0;
        if (bPort) {
          ctx.save();
          ctx.beginPath();
          ctx.roundRect(188, this.h - 53, 38, 38, 6);
          ctx.clip();
          ctx.drawImage(bPort, 188, this.h - 53, 38, 38);
          ctx.restore();
          ctx.strokeStyle = '#e8c474';
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.roundRect(188, this.h - 53, 38, 38, 6);
          ctx.stroke();
        }

        ctx.fillStyle = boss.breakTimer > 0 ? '#72efdd' : '#ffe5ec';
        ctx.font = 'bold 12px Georgia, serif';
        const tierPrefix = boss.isTrueFinal
          ? '👑 TRUE FINAL BOSS · '
          : (boss.isFinalBoss || boss.isFinale)
            ? '👑 FINAL BOSS · '
            : boss.isSemiFinal
              ? '🔥 SEMI-FINAL BOSS · '
              : boss.isSuperboss
                ? '🌟 SUPERBOSS · '
                : '👑 ';
        const phaseTxt = boss.breakTimer > 0
          ? ` — 💥 GUARD BROKEN! (+50% DMG · ${boss.breakTimer.toFixed(1)}s)`
          : boss.phase === 3 ? ' — PHASE III' : boss.phase === 2 ? ' — PHASE II' : '';
        const schemas = root.LOM && root.LOM.Schemas;
        const bEl = schemas && schemas.ELEMENT_META && schemas.ELEMENT_META[boss.element];
        const hEl = combat.heroState && combat.heroState.weapon && combat.heroState.weapon.infusedElement;
        const bWeak = Boolean(hEl && schemas && schemas.ELEMENT_COUNTERS && schemas.ELEMENT_COUNTERS[boss.element] === hEl);
        const elTag = bEl ? ` [${bEl.icon}${bWeak ? ' ✦WEAK!' : ''}]` : '';
        ctx.fillText(`${tierPrefix}${boss.name}${elTag}${phaseTxt}`, 196 + bx, this.h - 40);

        // Live Boss Phase Diamond Pips on top-right of Boss HP Plaque!
        const totalPhases = boss.maxPhases || ((boss.isFinalBoss || boss.isFinale || boss.isSuperboss) ? 3 : 2);
        const remPhases = Math.max(1, totalPhases - (boss.phase || 1) + 1);
        ctx.save();
        ctx.textAlign = 'right';
        ctx.font = 'bold 11px sans-serif';
        let pipStr = '';
        for (let pi = 0; pi < totalPhases; pi++) pipStr += pi < remPhases ? '◆ ' : '◇ ';
        ctx.fillStyle = (boss.isFinalBoss || boss.isFinale) ? '#ffe066' : boss.isSemiFinal ? '#ff8757' : '#e8c474';
        ctx.fillText(pipStr.trim(), 770, this.h - 40);
        ctx.restore();
        ctx.fillStyle = '#2a1826';
        ctx.fillRect(196 + bx, this.h - 32, 568 - bx, 9);
        // Step 30: Silky Trailing White-Gold Boss HP Drain Bar!
        const bossDispRatio = Math.max(0, (boss.displayHp !== undefined ? boss.displayHp : boss.hp) / boss.maxHp);
        ctx.fillStyle = '#fff1b8';
        ctx.fillRect(196 + bx, this.h - 32, (568 - bx) * bossDispRatio, 9);
        ctx.fillStyle = boss.isSuperboss
          ? '#8d7bff'
          : (boss.isFinalBoss || boss.isFinale)
            ? (boss.phase === 3 ? '#ffe066' : boss.phase === 2 ? '#72efdd' : '#ff9f1c')
            : boss.isSemiFinal
              ? (boss.phase >= 2 ? '#ff4d6d' : '#ff6b35')
              : boss.phase === 2 ? '#ff4d6d' : '#c84b6b';
        ctx.fillRect(196 + bx, this.h - 32, (568 - bx) * Math.max(0, boss.hp / boss.maxHp), 9);

        // Step 18: Golden Boss Stagger Gauge right beneath HP Bar!
        if (boss.maxStagger > 0) {
          const stagRatio = boss.breakTimer > 0 ? boss.breakTimer / 3.2 : Math.min(1, (boss.stagger || 0) / boss.maxStagger);
          ctx.fillStyle = '#221520';
          ctx.fillRect(196 + bx, this.h - 19, 568 - bx, 5);
          ctx.fillStyle = boss.breakTimer > 0 ? '#72efdd' : '#ffd166';
          ctx.fillRect(196 + bx, this.h - 19, (568 - bx) * stagRatio, 5);
        }
      }

      // Top-center Boss Rush Timer, Endless Spire Floor, or Training Dojo DPS Plaque
      if (combat.encounter && (combat.encounter.isBossRush || combat.encounter.isEndless || combat.encounter.isDojo)) {
        ctx.fillStyle = 'rgba(42, 31, 24, 0.86)';
        ctx.strokeStyle = '#ffe066';
        ctx.lineWidth = 2;
        const trialSnapTop = combat.getComboTrialSnapshot ? combat.getComboTrialSnapshot() : null;
        const pw = trialSnapTop ? 316 : combat.encounter.isDojo ? 250 : 168;
        ctx.beginPath();
        ctx.roundRect(this.w / 2 - pw / 2, 12, pw, 32, 8);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = trialSnapTop && trialSnapTop.completed ? '#98f5e1' : '#ffe066';
        ctx.font = 'bold 12px monospace';
        ctx.textAlign = 'center';
        const dps = combat.time > 0.5 ? Math.round((combat.stats.damageDealt || 0) / combat.time) : 0;
        const txt = trialSnapTop
          ? (trialSnapTop.completed
              ? `🎯 TRIAL CLEAR! ${trialSnapTop.title} (${trialSnapTop.elapsed.toFixed(1)}s)`
              : `🎯 ${trialSnapTop.icon} ${trialSnapTop.title} · ${trialSnapTop.elapsed.toFixed(1)}s`)
          : combat.encounter.isDojo
            ? `🪵 DOJO · Peak ${combat.stats.peakHit || 0} · ${dps} DPS`
            : combat.encounter.isEndless
              ? `🗼 FLOOR ${combat.endlessFloor}`
              : `🏆 ${combat.time.toFixed(1)}s`;
        ctx.fillText(txt, this.w / 2, 33);
        ctx.textAlign = 'left';
      } else if (combat.encounter && combat.encounter.waves && combat.encounter.waves.length > 1) {
        // Step 19: Top-Center Storybook Wave Progress Pips!
        const totalW = combat.encounter.waves.length;
        const pipSpan = totalW * 26;
        const startX = this.w / 2 - pipSpan / 2;
        ctx.fillStyle = 'rgba(42, 31, 24, 0.78)';
        ctx.strokeStyle = '#e8c474';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.roundRect(startX - 14, 14, pipSpan + 28, 24, 12);
        ctx.fill();
        ctx.stroke();
        for (let wi = 0; wi < totalW; wi++) {
          const px = startX + wi * 26 + 13;
          const isCur = wi === combat.waveIdx;
          const isDone = wi < combat.waveIdx;
          const hasBoss = (combat.encounter.waves[wi] || []).some((sp) => {
            const s = root.LOM && root.LOM.Schemas && root.LOM.Schemas.ENEMIES[sp.type];
            return s && s.isBoss;
          });
          ctx.fillStyle = isDone ? '#6ad191' : isCur ? '#ffe066' : 'rgba(255,245,220,0.28)';
          ctx.beginPath();
          ctx.arc(px, 26, isCur ? 6.5 : 4.5, 0, Math.PI * 2);
          ctx.fill();
          if (hasBoss) {
            ctx.font = '9px sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText('👑', px, 29);
            ctx.textAlign = 'left';
          }
        }
      }

      // Top-right Encounter, Wave, Allies & Synchro Plaque (+ Step 28 Painted Pet Portrait Medallion!)
      ctx.fillStyle = 'rgba(42, 31, 24, 0.84)';
      ctx.strokeStyle = combat.synchroActive ? '#ffe066' : '#e8c474';
      ctx.beginPath();
      ctx.roundRect(this.w - 306, 12, 292, 62, 10);
      ctx.fill();
      ctx.stroke();

      const petPortraitMap = {
        rabite: 'assets/characters/pet_rabite.jpg',
        polter_box: 'assets/characters/pet_polter_box.jpg',
        land_dragon: 'assets/characters/pet_land_dragon.jpg',
      };
      const petImg = this._getBgImage(petPortraitMap[combat.companion && combat.companion.species]);
      if (petImg) {
        ctx.save();
        ctx.beginPath();
        ctx.roundRect(this.w - 60, 19, 40, 48, 7);
        ctx.clip();
        ctx.drawImage(petImg, this.w - 60, 19, 40, 48);
        ctx.restore();
        ctx.strokeStyle = combat.synchroActive ? '#ffe066' : '#d9a441';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.roundRect(this.w - 60, 19, 40, 48, 7);
        ctx.stroke();
      }

      ctx.fillStyle = '#ffe8a3';
      ctx.font = 'bold 12px Georgia, serif';
      ctx.fillText(combat.encounter.title, this.w - 294, 30);
      ctx.fillStyle = '#dce8d5';
      ctx.font = '10.5px sans-serif';
      const golemTag = combat.golem ? ` · ⚙T${combat.golem.tier}` : '';
      const stanceBadge = combat.getAllyStanceLabel ? combat.getAllyStanceLabel() : '⚔ Aggressive';
      if (combat.overworldMode && combat.overworldRegion) {
        const reg = combat.overworldRegion;
        const stKind = combat.overworldStage && combat.overworldStage.kind;
        const kindTag = stKind === 'hub'
          ? 'Safe Village'
          : stKind === 'outpost'
            ? '⛺ Frontier Outpost'
            : stKind === 'vista'
              ? '🔭 Scenic Vista'
              : stKind === 'waygate'
                ? '🌀 Ancient Waygate'
                : stKind === 'obelisk'
                ? '✨ Mana Obelisk'
                : stKind === 'boss_altar'
                  ? '🔥 Semi-Final Altar'
                  : stKind === 'final_monument'
                    ? '👑 Final Monument'
                    : stKind === 'land'
                      ? `Dungeon Gate · Lv.${combat.enemyLevel || 1}`
                      : `Scenic Trail · Tier ${reg.dangerTier}`;
        ctx.fillText(`${reg.shortName} · ${kindTag}`, this.w - 294, 46);
      } else {
        const roomPrefix = combat.multiRoom ? 'Room' : 'W';
        const lvTag = (combat.enemyLevel || 1) > 1 ? ` · Lv.${combat.enemyLevel}` : '';
        const spiritMeta = combat.dominantSpiritMeta;
        const spiritBadge = spiritMeta ? ` · ${spiritMeta.icon}${spiritMeta.name}` : '';
        ctx.fillText(
          `${roomPrefix}${combat.waveIdx + 1}/${combat.encounter.waves.length}${lvTag}${spiritBadge} · ${stanceBadge}${golemTag}`,
          this.w - 294,
          46
        );
      }
      // Companion HP mini-bar inside Top-Right Plaque!
      if (combat.companion && combat.companion.maxHp) {
        const cRatio = Math.max(0, (combat.companion.hp || 0) / combat.companion.maxHp);
        ctx.fillStyle = '#241a15';
        ctx.fillRect(this.w - 294, 51, 86, 4);
        ctx.fillStyle = combat.companion.downed ? '#ff6b6b' : '#7ef2a6';
        ctx.fillRect(this.w - 294, 51, 86 * cRatio, 4);
      }
      const uniteReady = combat.synchroActive && combat.player.st >= 60;
      const sBon = combat.getSynchroBonus ? combat.getSynchroBonus() : { atkMult: 1.1, stMult: 1.15 };
      const atkPct = Math.round((sBon.atkMult - 1) * 100);
      const stPct = Math.round((sBon.stMult - 1) * 100);
      ctx.fillStyle = combat.companion && combat.companion.downed ? '#ff9aa2' : uniteReady ? '#98f5e1' : combat.synchroActive ? '#ffe066' : '#a8a090';
      ctx.font = 'bold 10px sans-serif';
      ctx.fillText(
        combat.companion && combat.companion.downed
          ? '💫 Companion DOWN — Stand near or [H]!'
          : uniteReady
            ? `★ UNITE [R]! (♥${combat.companion.bond || 1} +${atkPct}% ATK)`
            : combat.synchroActive
              ? `✦ SYNCHRO ♥${combat.companion.bond || 1} (+${atkPct}% ATK/+${stPct}% ST)`
              : 'Stand near Pet/Golem for ✦ Synchro',
        this.w - 294,
        66
      );

      // Top-Right Upper Plaques (Weather in combat + Story Guest) — keep right combat lane clear for approaching enemies!
      const weatherShown = Boolean(combat.weather && !combat.overworldMode);
      const guestShown = Boolean(combat.storyGuest);
      if (weatherShown) {
        ctx.fillStyle = 'rgba(42, 31, 24, 0.78)';
        ctx.strokeStyle = combat.weather.color;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.roundRect(this.w - 306, 76, 292, 22, 6);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#fff5dc';
        ctx.font = 'bold 10px sans-serif';
        ctx.fillText(`${combat.weather.icon} ${combat.weather.name} · ${combat.weather.boon}`, this.w - 294, 91);
      }

      if (guestShown) {
        const sg = combat.storyGuest;
        const gy = weatherShown ? 104 : 78;
        const gx = this.w - 236;
        const gw = 222;
        const gh = 42;
        const guestSynched = combat.synchroActive && combat.synchroTarget === 'guest';
        const guestUniteReady = guestSynched && combat.player.st >= 60 && !sg.downed;
        ctx.save();
        ctx.fillStyle = 'rgba(42, 31, 24, 0.84)';
        ctx.strokeStyle = sg.downed ? '#ff6b6b' : guestUniteReady ? '#ffe066' : (sg.accent || '#d9a441');
        ctx.lineWidth = guestUniteReady ? 2.2 : 1.5;
        ctx.beginPath();
        ctx.roundRect(gx, gy, gw, gh, 8);
        ctx.fill();
        ctx.stroke();

        const sgImg = sg.portrait ? this._getBgImage(sg.portrait) : null;
        if (sgImg) {
          ctx.save();
          ctx.beginPath();
          ctx.roundRect(gx + 6, gy + 5, 32, 32, 6);
          ctx.clip();
          ctx.drawImage(sgImg, gx + 6, gy + 5, 32, 32);
          ctx.restore();
        }
        const tx = sgImg ? gx + 45 : gx + 10;
        ctx.textAlign = 'left';
        ctx.fillStyle = '#fff5dc';
        ctx.font = 'bold 10.5px Georgia, serif';
        const encHud = combat.getGuestEncoreHudSnapshot ? combat.getGuestEncoreHudSnapshot() : null;
        const exBadge = encHud && encHud.isExAwakened ? ' ★EX' : '';
        ctx.fillText(`${sg.icon} ${sg.name} Lv.${sg.level || 1}${exBadge}`, tx, gy + 15);

        const gHpRatio = Math.max(0, Math.min(1, (sg.hp || 0) / Math.max(1, sg.maxHp || 1)));
        ctx.fillStyle = '#241a15';
        ctx.fillRect(tx, gy + 20, gw - (tx - gx) - 10, 5);
        ctx.fillStyle = sg.downed ? '#ff6b6b' : '#7ef2a6';
        ctx.fillRect(tx, gy + 20, (gw - (tx - gx) - 10) * gHpRatio, 5);

        ctx.font = 'bold 9.2px sans-serif';
        ctx.fillStyle = sg.downed ? '#ff9aa2' : (encHud && encHud.encoreActive) ? '#ffe066' : guestUniteReady ? '#ffe066' : guestSynched ? '#98f5e1' : '#d5c7ad';
        const statusTxt = sg.downed
          ? `💫 DOWN — Stand near (${Math.round(((sg.reviveProgress || 0) / 1.2) * 100)}%)`
          : (encHud && encHud.encoreActive)
            ? `🌟 ENCORE +15% ATK (${encHud.encoreTimer}s)`
            : guestUniteReady
              ? `★ [R] ${(encHud && encHud.exName) || (sg.uniteArt ? sg.uniteArt.name : 'Guest Unite')}!`
              : guestSynched
                ? '♥ SYNCHRO LINKED (Need 60 ST)'
                : sg.roleLabel || 'Story Guest';
        ctx.fillText(statusTxt, tx, gy + 36);
        ctx.restore();
      }

      // Active-mode top-right pills (derived strictly from active upper plaques; passive build buffs move to the Top-Center Sky Icon Strip!)
      let nextRightY = 78 + (weatherShown ? 26 : 0) + (guestShown ? 48 : 0);

      if (combat.noEncounters) {
        ctx.save();
        ctx.fillStyle = 'rgba(32, 60, 48, 0.90)';
        ctx.strokeStyle = '#95d5b2';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.roundRect(this.w - 154, nextRightY, 140, 20, 10);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#d8f3dc';
        ctx.font = 'bold 10px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('🕊 NO ENCOUNTERS', this.w - 84, nextRightY + 14);
        ctx.restore();
        nextRightY += 24;
      }

      const ddaSnap = combat.getDdaSnapshot ? combat.getDdaSnapshot() : null;
      if (ddaSnap && ddaSnap.debugVisible) {
        ctx.save();
        const pillW = 226;
        const pillX = this.w - pillW - 14;
        ctx.fillStyle = 'rgba(34, 24, 46, 0.92)';
        ctx.strokeStyle = ddaSnap.bypassed ? '#c9a66b' : ddaSnap.enabled ? '#72efdd' : '#9aa5b1';
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.roundRect(pillX, nextRightY, pillW, 20, 10);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = ddaSnap.bypassed ? '#ffe8a3' : ddaSnap.enabled ? '#d8fff8' : '#d3dce6';
        ctx.font = 'bold 9.5px monospace';
        ctx.textAlign = 'center';
        const ddaLabel = ddaSnap.bypassed
          ? '⚖ DDA BYPASSED (TIME-ATTACK)'
          : !ddaSnap.enabled
            ? '⚖ DDA OFF (1.00×) [F3]'
            : `⚖ DDA ${ddaSnap.activeMultiplier.toFixed(2)}× (P:${ddaSnap.pendingMultiplier.toFixed(2)}) · TTK ${ddaSnap.rollingRatio.toFixed(2)} · ${ddaSnap.sampleCount}/${ddaSnap.windowSize}`;
        ctx.fillText(ddaLabel, pillX + pillW / 2, nextRightY + 13.5);
        ctx.restore();
        nextRightY += 24;
      }

      const trialHud = combat.getComboTrialSnapshot ? combat.getComboTrialSnapshot() : null;
      if (trialHud) {
        ctx.save();
        const cardY = nextRightY;
        const cardW = 256;
        const cardX = this.w - cardW - 14;
        const stepH = 19;
        const cardH = 54 + trialHud.steps.length * stepH;
        ctx.fillStyle = trialHud.completed ? 'rgba(22, 52, 40, 0.94)' : 'rgba(32, 23, 18, 0.92)';
        ctx.strokeStyle = trialHud.completed ? '#69db7c' : '#ffe066';
        ctx.lineWidth = trialHud.completed ? 2.0 : 1.5;
        ctx.beginPath();
        ctx.roundRect(cardX, cardY, cardW, cardH, 10);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = trialHud.completed ? '#b2f2bb' : '#ffe066';
        ctx.font = 'bold 10.5px monospace';
        ctx.textAlign = 'left';
        ctx.fillText(`${trialHud.icon} ${trialHud.title}`.slice(0, 26), cardX + 10, cardY + 16);
        ctx.textAlign = 'right';
        ctx.fillStyle = trialHud.completed ? '#69db7c' : '#e8d8be';
        ctx.fillText(trialHud.completed ? `★ ${trialHud.elapsed.toFixed(1)}s` : `${trialHud.elapsed.toFixed(1)}s`, cardX + cardW - 10, cardY + 16);

        for (let si = 0; si < trialHud.steps.length; si++) {
          const stp = trialHud.steps[si];
          const sy = cardY + 34 + si * stepH;
          ctx.textAlign = 'left';
          ctx.fillStyle = stp.done ? '#69db7c' : '#f4e6cc';
          ctx.font = stp.done ? 'bold 10px sans-serif' : '10px sans-serif';
          const shortLbl = stp.label.length > 29 ? `${stp.label.slice(0, 28)}…` : stp.label;
          ctx.fillText(`${stp.done ? '☑' : '☐'} ${shortLbl}`, cardX + 10, sy);
          ctx.textAlign = 'right';
          ctx.fillStyle = stp.done ? '#69db7c' : '#ffd166';
          ctx.font = 'bold 10px monospace';
          ctx.fillText(`${stp.current}/${stp.target}`, cardX + cardW - 10, sy);
        }

        const barY = cardY + cardH - 14;
        const barW = cardW - 20;
        const ratio = trialHud.totalSteps > 0 ? trialHud.doneSteps / trialHud.totalSteps : 0;
        ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
        ctx.fillRect(cardX + 10, barY, barW, 5);
        ctx.fillStyle = trialHud.completed ? '#69db7c' : '#ffd166';
        ctx.fillRect(cardX + 10, barY, Math.round(barW * ratio), 5);
        ctx.restore();
        nextRightY += cardH + 6;
      }

      const rmPace =
        (combat.getRematchPaceSnapshot ? combat.getRematchPaceSnapshot() : null) ||
        (combat.getBossRushPaceSnapshot ? combat.getBossRushPaceSnapshot() : null);
      const isRushPace = Boolean(!combat.encounter?.isBossRematch && combat.encounter?.isBossRush);
      if (rmPace) {
        ctx.save();
        const pulse = rmPace.warnGold ? 0.55 + 0.45 * Math.sin((combat.time || 0) * 14) : 1.0;
        const medalIcon = rmPace.currentMedal === 'gold' ? '🥇' : rmPace.currentMedal === 'silver' ? '🥈' : '🥉';
        const strokeCol = rmPace.warnGold
          ? `rgba(255, 168, 42, ${pulse.toFixed(2)})`
          : rmPace.currentMedal === 'gold'
            ? '#ffd166'
            : rmPace.currentMedal === 'silver'
              ? '#c5d3e0'
              : '#d99152';
        const textCol = rmPace.warnGold
          ? '#ffd166'
          : rmPace.currentMedal === 'gold'
            ? '#fff2b2'
            : rmPace.currentMedal === 'silver'
              ? '#e6f0fa'
              : '#f5cfa8';
        const targetPart = rmPace.targetSec !== null ? ` / ${rmPace.targetSec}s` : ' (CLEAR)';
        const pbPart = rmPace.bestTime !== null ? ` · PB ${rmPace.bestTime.toFixed(1)}s` : '';
        const prefix = isRushPace ? `🏆 ${medalIcon} ` : `${medalIcon} `;
        const paceLabel = `${prefix}${rmPace.elapsedSec.toFixed(1)}s${targetPart}${pbPart}`;
        const pillW = Math.max(176, Math.min(246, paceLabel.length * 6.8 + 20));
        const pillX = this.w - pillW - 14;
        ctx.fillStyle = rmPace.warnGold ? 'rgba(66, 36, 14, 0.94)' : 'rgba(34, 24, 18, 0.92)';
        ctx.strokeStyle = strokeCol;
        ctx.lineWidth = rmPace.warnGold ? 2.0 : 1.4;
        ctx.beginPath();
        ctx.roundRect(pillX, nextRightY, pillW, 20, 10);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = textCol;
        ctx.font = 'bold 10px monospace';
        ctx.textAlign = 'center';
        ctx.fillText(paceLabel, pillX + pillW / 2, nextRightY + 13.5);
        ctx.restore();
        nextRightY += 24;
      }

      const spireHud = combat.getSpireHudSnapshot ? combat.getSpireHudSnapshot() : null;
      if (spireHud) {
        ctx.save();
        const boonCount = spireHud.activeBlessings.length;
        const mut = spireHud.dailyMutator;
        const spireLabel = mut
          ? `📅 DAILY F${spireHud.floor} · ${mut.icon} ${mut.name}${spireHud.dailySpireBest > 0 ? ` · PB F${spireHud.dailySpireBest}` : ''}`
          : `🗼 SPIRE F${spireHud.floor} · ${boonCount} BOON${boonCount === 1 ? '' : 'S'}${spireHud.floor % 3 === 0 ? ' · 👑 BOSS' : ''}`;
        const pillW = Math.max(168, Math.min(286, spireLabel.length * 6.5 + 20));
        const pillX = this.w - pillW - 14;
        ctx.fillStyle = mut ? 'rgba(22, 34, 52, 0.94)' : 'rgba(30, 22, 48, 0.92)';
        ctx.strokeStyle = spireHud.floor % 3 === 0 ? '#ffd166' : (mut ? (mut.color || '#72efdd') : '#c77dff');
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.roundRect(pillX, nextRightY, pillW, 20, 10);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = spireHud.floor % 3 === 0 ? '#fff2b2' : (mut ? '#e0fbfc' : '#f0dcff');
        ctx.font = 'bold 10px monospace';
        ctx.textAlign = 'center';
        ctx.fillText(spireLabel, pillX + pillW / 2, nextRightY + 13.5);
        ctx.restore();
        nextRightY += 24;
      }

      const weHud = combat.getWorldEventHudSnapshot ? combat.getWorldEventHudSnapshot() : null;
      if (weHud) {
        ctx.save();
        const weLabel = weHud.label;
        const pillW = Math.max(178, Math.min(290, weLabel.length * 6.3 + 22));
        const pillX = this.w - pillW - 14;
        ctx.fillStyle = weHud.kind === 'rift'
          ? 'rgba(34, 18, 52, 0.94)'
          : weHud.kind === 'surge'
            ? 'rgba(42, 34, 16, 0.92)'
            : 'rgba(46, 32, 18, 0.92)';
        ctx.strokeStyle = weHud.color || '#ffe066';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.roundRect(pillX, nextRightY, pillW, 20, 10);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#fff8dc';
        ctx.font = 'bold 9.8px monospace';
        ctx.textAlign = 'center';
        ctx.fillText(weLabel, pillX + pillW / 2, nextRightY + 13.5);
        ctx.restore();
        nextRightY += 24;
      }

      const labHud = combat.getLabyrinthHudSnapshot ? combat.getLabyrinthHudSnapshot() : null;
      if (labHud) {
        ctx.save();
        const lLabel = labHud.label;
        const pillW = Math.max(176, Math.min(290, lLabel.length * 6.3 + 22));
        const pillX = this.w - pillW - 14;
        ctx.fillStyle = labHud.curseCount > 0 ? 'rgba(44, 18, 42, 0.94)' : 'rgba(20, 44, 32, 0.93)';
        ctx.strokeStyle = labHud.tier >= 7 ? '#ffe066' : (labHud.curseCount > 0 ? '#c77dff' : '#69db7c');
        ctx.lineWidth = labHud.tier >= 7 ? 1.9 : 1.4;
        ctx.beginPath();
        ctx.roundRect(pillX, nextRightY, pillW, 20, 10);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#e9fff1';
        ctx.font = 'bold 9.8px monospace';
        ctx.textAlign = 'center';
        ctx.fillText(lLabel, pillX + pillW / 2, nextRightY + 13.5);
        ctx.restore();
        nextRightY += 24;
      }

      const guildHud = combat.getGuildHuntHudSnapshot ? combat.getGuildHuntHudSnapshot() : null;
      if (guildHud) {
        ctx.save();
        const gLabel = guildHud.label;
        const pillW = Math.max(180, Math.min(290, gLabel.length * 6.3 + 22));
        const pillX = this.w - pillW - 14;
        ctx.fillStyle = 'rgba(34, 20, 26, 0.92)';
        ctx.strokeStyle = guildHud.color || '#ffd43b';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.roundRect(pillX, nextRightY, pillW, 20, 10);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#fff3d6';
        ctx.font = 'bold 9.8px monospace';
        ctx.textAlign = 'center';
        ctx.fillText(gLabel, pillX + pillW / 2, nextRightY + 13.5);
        ctx.restore();
        nextRightY += 24;
      }

      // Collect all passive/build buff snapshots into a single compact Top-Center Sky Icon Strip
      // so the right side of the screen stays unobstructed for approaching enemies!
      const jumiHud = combat.getJumiHudSnapshot ? combat.getJumiHudSnapshot() : null;
      const feastHud = combat.getFeastHudSnapshot ? combat.getFeastHudSnapshot() : null;
      const awHud = combat.getAwakeningHudSnapshot ? combat.getAwakeningHudSnapshot() : null;
      const patHud = combat.getPatronHudSnapshot ? combat.getPatronHudSnapshot() : null;
      const petColHud = combat.getPetColosseumHudSnapshot ? combat.getPetColosseumHudSnapshot() : null;
      const estateHud = combat.getEstateHudSnapshot ? combat.getEstateHudSnapshot() : null;
      const arcanaHud = combat.getArcanaHudSnapshot ? combat.getArcanaHudSnapshot() : null;
      const skyshipHud = combat.getSkyshipHudSnapshot ? combat.getSkyshipHudSnapshot() : null;
      const alchemyHud = combat.getAlchemyHudSnapshot ? combat.getAlchemyHudSnapshot() : null;
      const villageHud = combat.getVillageHudSnapshot ? combat.getVillageHudSnapshot() : null;
      const concertHud = combat.getConcertHudSnapshot ? combat.getConcertHudSnapshot() : null;
      const starForgeHud = combat.getStarForgeHudSnapshot ? combat.getStarForgeHudSnapshot() : null;
      const hofHud = combat.getHallOfFameHudSnapshot ? combat.getHallOfFameHudSnapshot() : null;
      const fishingHud = combat.getFishingHudSnapshot ? combat.getFishingHudSnapshot() : null;
      const buildHud = combat.getBuildLoadoutHudSnapshot ? combat.getBuildLoadoutHudSnapshot() : null;
      const festHud = combat.getFestivalHudSnapshot ? combat.getFestivalHudSnapshot() : null;
      const tacticsHud = combat.getCompanionTacticsHudSnapshot ? combat.getCompanionTacticsHudSnapshot() : null;
      const classHud = combat.getHeroClassHudSnapshot ? combat.getHeroClassHudSnapshot() : null;
      const geoHud = combat.getGeoSigilHudSnapshot ? combat.getGeoSigilHudSnapshot() : null;
      const bazHud = combat.getBazaarSignetHudSnapshot ? combat.getBazaarSignetHudSnapshot() : null;
      const armHud = combat.getArmorSmithyHudSnapshot ? combat.getArmorSmithyHudSnapshot() : null;
      const dewHud = combat.getGreenhouseDewHudSnapshot ? combat.getGreenhouseDewHudSnapshot() : null;
      const shHud = combat.getShrineSealHudSnapshot ? combat.getShrineSealHudSnapshot() : null;

      // Live timed / mode-only alerts still show cleanly in top-right sky when active
      if (hofHud && hofHud.isSandbox) {
        ctx.save();
        const pillW = Math.max(150, Math.min(240, hofHud.label.length * 6.5 + 20));
        const pillX = this.w - pillW - 14;
        ctx.fillStyle = 'rgba(34, 24, 52, 0.92)';
        ctx.strokeStyle = hofHud.color || '#b197fc';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.roundRect(pillX, nextRightY, pillW, 20, 10);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#fff3bf';
        ctx.font = 'bold 9.6px monospace';
        ctx.textAlign = 'center';
        ctx.fillText(hofHud.label, pillX + pillW / 2, nextRightY + 13.5);
        ctx.restore();
        nextRightY += 24;
      }

      if (alchemyHud && alchemyHud.active) {
        ctx.save();
        const pillW = Math.max(166, Math.min(250, alchemyHud.label.length * 6.5 + 20));
        const pillX = this.w - pillW - 14;
        ctx.fillStyle = 'rgba(20, 48, 42, 0.94)';
        ctx.strokeStyle = alchemyHud.color || '#63e6be';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.roundRect(pillX, nextRightY, pillW, 20, 10);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#e6fcf5';
        ctx.font = 'bold 9.6px monospace';
        ctx.textAlign = 'center';
        ctx.fillText(alchemyHud.label, pillX + pillW / 2, nextRightY + 13.5);
        ctx.restore();
        nextRightY += 24;
      }

      if (!combat.overworldMode && (combat.crystalRushTimer || 0) > 0) {
        ctx.save();
        const pillW = 192;
        const pillX = this.w - pillW - 14;
        ctx.fillStyle = 'rgba(42, 31, 24, 0.84)';
        ctx.strokeStyle = '#ffe066';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.roundRect(pillX, nextRightY, pillW, 20, 6);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#ffe066';
        ctx.font = 'bold 10px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(`⚡ CRYSTAL RUSH ×${combat.crystalChainCount || 3} (+22% SPD)`, pillX + pillW / 2, nextRightY + 14);
        ctx.restore();
        nextRightY += 24;
      }

      // Compact Top-Center Sky Passive Buff Icon Strip (dungeon/combat only; hidden in overworld so Open Field Radar & right screen stay clear!)
      if (!combat.overworldMode) {
        const buffChips = [];
        if (armHud) {
          const shieldPct = armHud.prismShieldMax > 0 ? Math.max(0, Math.min(1, armHud.prismShield / armHud.prismShieldMax)) : null;
          buffChips.push({ icon: armHud.icon || '🛡', color: armHud.prismShield > 0 ? '#e599f7' : (armHud.color || '#d9a441'), highlight: armHud.prismShield > 0, progress: shieldPct, progColor: '#e599f7' });
        }
        if (classHud) buffChips.push({ icon: '⚜', color: classHud.color || '#d9a441', highlight: classHud.tier >= 3 });
        if (awHud) buffChips.push({ icon: awHud.pathIcon || '⚡', color: awHud.color || '#ffe066', highlight: Boolean(awHud.hasFinisher) });
        if (jumiHud) buffChips.push({ icon: '💎', color: jumiHud.flashTimer > 0 ? jumiHud.flashColor : (jumiHud.isSovereignCrown ? '#ffe066' : '#72efdd'), highlight: jumiHud.flashTimer > 0 });
        if (geoHud) buffChips.push({ icon: geoHud.icon || '🔮', color: geoHud.color || '#66d9e8', highlight: Boolean(geoHud.ready) });
        if (bazHud) buffChips.push({ icon: bazHud.icon || '🪙', color: bazHud.color || '#ffd43b', highlight: Boolean(bazHud.ready) });
        if (patHud) buffChips.push({ icon: patHud.icon || '✨', color: patHud.color || '#ffe066' });
        if (feastHud) buffChips.push({ icon: feastHud.icon || '🍲', color: feastHud.masterpiece ? '#ffe066' : (feastHud.color || '#f4a261'), highlight: Boolean(feastHud.masterpiece) });
        if (dewHud) buffChips.push({ icon: dewHud.icon || '🌿', color: dewHud.color || '#69db7c' });
        if (shHud) buffChips.push({ icon: shHud.icon || '🏛', color: shHud.color || '#ffe066' });
        if (combat.storyBoon && combat.storyBoon.label) buffChips.push({ icon: '✦', color: '#e8c474' });
        if (starForgeHud) buffChips.push({ icon: starForgeHud.icon || '⭐', color: starForgeHud.color || '#ffe066' });
        if (arcanaHud) buffChips.push({ icon: '🃏', color: arcanaHud.color || '#b197fc' });
        if (skyshipHud) buffChips.push({ icon: skyshipHud.icon || '⛵', color: skyshipHud.color || '#74c0fc' });
        if (alchemyHud && !alchemyHud.active) buffChips.push({ icon: '🧪', color: alchemyHud.color || '#63e6be' });
        if (estateHud) buffChips.push({ icon: '🏡', color: estateHud.color || '#ffd43b' });
        if (petColHud) buffChips.push({ icon: '🐾', color: petColHud.color || '#ffd43b' });
        if (villageHud) buffChips.push({ icon: villageHud.icon || '🎭', color: villageHud.color || '#ffd43b' });
        if (concertHud) buffChips.push({ icon: concertHud.icon || '🎵', color: concertHud.color || '#b197fc' });
        if (festHud) buffChips.push({ icon: '🏮', color: festHud.color || '#ff87b2' });
        if (fishingHud) buffChips.push({ icon: '🎣', color: fishingHud.color || '#4dabf7' });
        if (tacticsHud) buffChips.push({ icon: '🧭', color: tacticsHud.color || '#74c0fc' });
        if (buildHud) buffChips.push({ icon: '📋', color: buildHud.color || '#ffd43b' });
        if (hofHud && !hofHud.isSandbox) buffChips.push({ icon: '🏆', color: hofHud.color || '#ffe066' });

        if (buffChips.length > 0) {
          ctx.save();
          const hasTopHeader = Boolean(
            (crucHud && crucHud.bosses && crucHud.bosses.length >= 2) ||
            (combat.encounter && (combat.encounter.isBossRush || combat.encounter.isEndless || combat.encounter.isDojo || (combat.encounter.waves && combat.encounter.waves.length > 1)))
          );
          const chipY = hasTopHeader ? 48 : 14;
          const maxVisible = 11;
          const overflow = buffChips.length > maxVisible ? buffChips.length - (maxVisible - 1) : 0;
          const shown = overflow > 0 ? buffChips.slice(0, maxVisible - 1) : buffChips;
          const totalSlots = shown.length + (overflow > 0 ? 1 : 0);
          const chipW = 24;
          const chipH = 20;
          const gap = 4;
          const stripW = totalSlots * chipW + (totalSlots - 1) * gap;
          const startX = Math.round(451 - stripW / 2);

          for (let ci = 0; ci < shown.length; ci++) {
            const ch = shown[ci];
            const cx = startX + ci * (chipW + gap);
            ctx.fillStyle = 'rgba(30, 22, 18, 0.80)';
            ctx.strokeStyle = ch.color || '#e8c474';
            ctx.lineWidth = ch.highlight ? 1.8 : 1.1;
            ctx.beginPath();
            ctx.roundRect(cx, chipY, chipW, chipH, 6);
            ctx.fill();
            ctx.stroke();
            if (typeof ch.progress === 'number' && ch.progress > 0) {
              ctx.fillStyle = ch.progColor || '#e599f7';
              ctx.fillRect(cx + 2, chipY + chipH - 3.5, (chipW - 4) * ch.progress, 2.5);
            }
            ctx.font = '11px sans-serif';
            ctx.textAlign = 'center';
            ctx.fillStyle = '#fff9db';
            ctx.fillText(ch.icon, cx + chipW / 2, chipY + 14);
          }

          if (overflow > 0) {
            const ox = startX + shown.length * (chipW + gap);
            ctx.fillStyle = 'rgba(44, 32, 20, 0.86)';
            ctx.strokeStyle = '#ffe066';
            ctx.lineWidth = 1.2;
            ctx.beginPath();
            ctx.roundRect(ox, chipY, chipW, chipH, 6);
            ctx.fill();
            ctx.stroke();
            ctx.font = 'bold 9.5px monospace';
            ctx.textAlign = 'center';
            ctx.fillStyle = '#ffe066';
            ctx.fillText(`+${overflow}`, ox + chipW / 2, chipY + 13.5);
          }
          ctx.restore();
        }
      }

      // Bottom-Left 8-Spirit Spellweaving Active Slots Strip ([6] / LB+X & [7] / LB+Y)
      const spellHud = combat.getSpellGrimoireHudSnapshot ? combat.getSpellGrimoireHudSnapshot() : null;
      if (spellHud && Array.isArray(spellHud.slots)) {
        ctx.save();
        const baseX = 14;
        const baseY = this.h - 46;
        spellHud.slots.forEach((sl, idx) => {
          if (!sl) return;
          const sx = baseX + idx * 176;
          const sw = 168;
          const sh = 32;
          const weaveGlow = Boolean(spellHud.weaveRem > 0 && spellHud.lastSpellId && spellHud.lastSpellId !== sl.id && sl.ready);
          ctx.fillStyle = sl.ready ? 'rgba(30, 22, 42, 0.90)' : 'rgba(28, 24, 24, 0.72)';
          ctx.strokeStyle = weaveGlow ? '#ffe066' : sl.ready ? (sl.color || '#d9a441') : 'rgba(180,165,140,0.45)';
          ctx.lineWidth = weaveGlow ? 2.4 : 1.5;
          ctx.beginPath();
          ctx.roundRect(sx, baseY, sw, sh, 9);
          ctx.fill();
          ctx.stroke();
          if (sl.cd > 0 && sl.maxCd > 0) {
            const pct = Math.max(0, Math.min(1, sl.cd / sl.maxCd));
            ctx.fillStyle = 'rgba(255, 255, 255, 0.14)';
            ctx.fillRect(sx + 2, baseY + sh - 5, (sw - 4) * (1 - pct), 3);
          }
          ctx.fillStyle = sl.ready ? '#fff9db' : '#b8ad9c';
          ctx.font = 'bold 9.5px monospace';
          ctx.textAlign = 'left';
          const keyLbl = idx === 0 ? '[6]' : '[7]';
          const rightLbl = sl.cd > 0 ? `${sl.cd}s` : `${sl.stCost}ST`;
          ctx.fillText(`${keyLbl} ${sl.icon} ${sl.name.slice(0, 12)}`, sx + 7, baseY + 13.5);
          ctx.fillStyle = weaveGlow ? '#ffe066' : sl.ready ? '#8ce99a' : '#ffa8a8';
          ctx.font = 'bold 8.8px monospace';
          ctx.fillText(weaveGlow ? `✨ WEAVE! (${spellHud.weaveRem}s)` : `${'★'.repeat(sl.rank)} · ${rightLbl}`, sx + 7, baseY + 25.5);
        });
        ctx.restore();
      }

      // Compact Major Boss Aspect Ring Pill beside Bottom-Left Spell Strip
      const bsHud = combat.getBossSoulHudSnapshot ? combat.getBossSoulHudSnapshot() : null;
      if (bsHud) {
        ctx.save();
        const bx = 366;
        const by = this.h - 46;
        const bw = 188;
        const bh = 32;
        ctx.fillStyle = bsHud.ready ? 'rgba(38, 22, 34, 0.90)' : 'rgba(28, 24, 24, 0.72)';
        ctx.strokeStyle = bsHud.ready ? (bsHud.color || '#ffe066') : 'rgba(180,165,140,0.45)';
        ctx.lineWidth = bsHud.ready ? 2.0 : 1.4;
        ctx.beginPath();
        ctx.roundRect(bx, by, bw, bh, 9);
        ctx.fill();
        ctx.stroke();
        if (bsHud.cd > 0 && bsHud.maxCd > 0) {
          const pct = Math.max(0, Math.min(1, bsHud.cd / bsHud.maxCd));
          ctx.fillStyle = 'rgba(255, 255, 255, 0.16)';
          ctx.fillRect(bx + 2, by + bh - 5, (bw - 4) * (1 - pct), 3);
        }
        ctx.fillStyle = bsHud.ready ? '#fff9db' : '#b8ad9c';
        ctx.font = 'bold 9.5px monospace';
        ctx.textAlign = 'left';
        ctx.fillText(`💍 ${bsHud.icon} ${bsHud.name.slice(0, 14)}`, bx + 7, by + 13.5);
        ctx.fillStyle = bsHud.ready ? (bsHud.color || '#ffe066') : '#ffa8a8';
        ctx.font = 'bold 8.6px monospace';
        const statusTxt = bsHud.cd > 0 ? `${bsHud.cd}s CD` : `READY · ${bsHud.triggerLabel}`;
        ctx.fillText(`${'★'.repeat(bsHud.rank)} · ${statusTxt}${bsHud.resCount > 0 ? ` · ${bsHud.resCount}R` : ''}`, bx + 7, by + 25.5);
        ctx.restore();
      }

      if (!combat.secondWindUsed && combat.player.hp > 0 && combat.player.hp <= combat.player.maxHp * 0.42 && combat.player.st >= 50) {
        ctx.fillStyle = 'rgba(42, 31, 24, 0.86)';
        ctx.strokeStyle = '#ffe066';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.roundRect(14, 152, 186, 20, 6);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#ffe066';
        ctx.font = 'bold 10px sans-serif';
        ctx.fillText('✨ SECOND WIND READY (50 ST)', 24, 166);
      }

      // Milestone 2: Fairytale "QUEST START: [Title]" Scroll Card on Room 1 entry!
      if (combat.questStartBanner && combat.questStartBanner.timer > 0) {
        const qb = combat.questStartBanner;
        const fade = qb.timer < 0.45 ? qb.timer / 0.45 : Math.min(1, (qb.maxTimer - qb.timer) / 0.25);
        ctx.save();
        ctx.globalAlpha = fade;
        ctx.fillStyle = 'rgba(42, 28, 16, 0.92)';
        ctx.strokeStyle = '#e8c474';
        ctx.lineWidth = 2.8;
        ctx.beginPath();
        ctx.roundRect(this.w / 2 - 250, 92, 500, 74, 14);
        ctx.fill();
        ctx.stroke();
        const qImg = this._getBgImage(qb.portrait);
        if (qImg) {
          ctx.save();
          ctx.beginPath();
          ctx.roundRect(this.w / 2 - 238, 100, 56, 56, 9);
          ctx.clip();
          ctx.drawImage(qImg, this.w / 2 - 238, 100, 56, 56);
          ctx.restore();
          ctx.strokeStyle = '#ffe066';
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.roundRect(this.w / 2 - 238, 100, 56, 56, 9);
          ctx.stroke();
        }
        ctx.fillStyle = '#ffe066';
        ctx.font = 'bold 11px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('📜  STORYBOOK QUEST START  📜', this.w / 2 + (qImg ? 22 : 0), 114);
        ctx.fillStyle = '#fffaf0';
        ctx.font = 'bold 21px Georgia, serif';
        ctx.fillText(qb.title, this.w / 2 + (qImg ? 22 : 0), 139);
        if (qb.npc) {
          ctx.fillStyle = '#d8e8c8';
          ctx.font = 'italic 11px Georgia, serif';
          ctx.fillText(qb.npc, this.w / 2 + (qImg ? 22 : 0), 156);
        }
        ctx.restore();
      } else if (combat.bossIntro && combat.bossIntro.timer > 0) {
        const bi = combat.bossIntro;
        const progress = 1 - bi.timer / bi.maxTimer;
        const slideIn = Math.min(1, progress * 5);
        const fadeOut = bi.timer < 0.4 ? bi.timer / 0.4 : 1;
        ctx.save();
        ctx.globalAlpha = fadeOut;
        const bannerY = 128;
        const slideX = (1 - slideIn) * -140;
        ctx.translate(slideX, 0);
        const grad = ctx.createLinearGradient(0, bannerY, this.w, bannerY);
        grad.addColorStop(0, 'rgba(34, 18, 32, 0.94)');
        grad.addColorStop(0.7, 'rgba(66, 30, 52, 0.88)');
        grad.addColorStop(1, 'rgba(34, 18, 32, 0.0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, bannerY, this.w, 82);
        ctx.fillStyle = '#e8c474';
        ctx.fillRect(0, bannerY, this.w * 0.82, 2.5);
        ctx.fillRect(0, bannerY + 80, this.w * 0.82, 2.5);

        const bImg = this._getBgImage(bi.portrait);
        let tx = 44;
        if (bImg) {
          ctx.save();
          ctx.beginPath();
          ctx.roundRect(34, bannerY + 7, 68, 68, 10);
          ctx.clip();
          ctx.drawImage(bImg, 34, bannerY + 7, 68, 68);
          ctx.restore();
          ctx.strokeStyle = '#ffe066';
          ctx.lineWidth = 2.4;
          ctx.beginPath();
          ctx.roundRect(34, bannerY + 7, 68, 68, 10);
          ctx.stroke();
          tx = 118;
        }
        ctx.fillStyle = bi.bossTier === 'final' ? '#ffe066' : bi.bossTier === 'semi_final' ? '#ff8757' : '#ffd166';
        ctx.font = 'bold 11.5px sans-serif';
        const introIcon = bi.bossTier === 'final' ? '👑' : bi.bossTier === 'semi_final' ? '🔥' : '★';
        ctx.fillText(`${introIcon} ${bi.subtitle} ${introIcon}`, tx, bannerY + 24);
        ctx.fillStyle = '#fff8eb';
        ctx.font = 'bold 24px Georgia, serif';
        ctx.fillText(bi.name, tx, bannerY + 52);
        ctx.fillStyle = '#72efdd';
        ctx.font = 'bold 12px sans-serif';
        ctx.fillText(`Elemental Counter Hint: Weak vs ${bi.weakIcon} ${bi.weakLabel} (+25% DMG)`, tx, bannerY + 71);
        ctx.restore();
      } else if (combat.bossPhaseCutIn && combat.bossPhaseCutIn.timer > 0) {
        // Boss Phase II/III Theatrical Watercolor Portrait Cut-In Banner (respects reducedFlash)
        const pc = combat.bossPhaseCutIn;
        const reducedFlash = Boolean(combat.feelSettings && combat.feelSettings.reducedFlash);
        const age = pc.maxTimer - pc.timer;
        const slideIn = reducedFlash ? 1 : Math.min(1, age / 0.24);
        const fadeOut = Math.min(1, pc.timer / 0.35);
        ctx.save();
        ctx.globalAlpha = fadeOut * (reducedFlash ? 0.9 : 1);
        const bannerY = 126;
        const slideX = (1 - slideIn) * 150;
        ctx.translate(slideX, 0);
        const grad = ctx.createLinearGradient(this.w, bannerY, 0, bannerY);
        grad.addColorStop(0, 'rgba(32, 16, 38, 0.94)');
        grad.addColorStop(0.72, 'rgba(58, 24, 52, 0.88)');
        grad.addColorStop(1, 'rgba(32, 16, 38, 0.0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, bannerY, this.w, 78);
        ctx.fillStyle = pc.elementColor || '#ffd43b';
        ctx.fillRect(this.w * 0.18, bannerY, this.w * 0.82, 2.5);
        ctx.fillRect(this.w * 0.18, bannerY + 76, this.w * 0.82, 2.5);

        const pImg = pc.portrait ? this._getBgImage(pc.portrait) : null;
        const rx = this.w - 42;
        if (pImg) {
          ctx.save();
          ctx.beginPath();
          ctx.roundRect(this.w - 102, bannerY + 6, 66, 66, 10);
          ctx.clip();
          ctx.drawImage(pImg, this.w - 102, bannerY + 6, 66, 66);
          ctx.restore();
          ctx.strokeStyle = pc.elementColor || '#ffd43b';
          ctx.lineWidth = 2.4;
          ctx.beginPath();
          ctx.roundRect(this.w - 102, bannerY + 6, 66, 66, 10);
          ctx.stroke();
        }
        ctx.textAlign = 'right';
        const textX = pImg ? this.w - 116 : rx;
        ctx.fillStyle = pc.elementColor || '#ffd43b';
        ctx.font = 'bold 11px sans-serif';
        ctx.fillText(`${pc.elementIcon} PHASE ${pc.phaseNum === 3 ? 'III' : 'II'} SHIFT · ${pc.elementLabel.toUpperCase()} ATTUNEMENT`, textX, bannerY + 23);
        ctx.fillStyle = '#fff8eb';
        ctx.font = 'bold 21px Georgia, serif';
        ctx.fillText(pc.name, textX, bannerY + 49);
        ctx.fillStyle = '#ffe066';
        ctx.font = 'bold 12px sans-serif';
        ctx.fillText(pc.phaseLabel, textX, bannerY + 68);
        ctx.restore();
      } else if ((combat.sparkBannerTimer || 0) > 0) {
        // Celebratory Legend of Mana Mid-Combat "SPARK!" New ST Unlock Pop-Up!
        const fade = Math.min(1, combat.sparkBannerTimer / 0.45);
        ctx.save();
        ctx.globalAlpha = fade;
        ctx.fillStyle = 'rgba(46, 30, 12, 0.92)';
        ctx.strokeStyle = '#ffe066';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.roundRect(this.w / 2 - 260, 102, 520, 62, 12);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#ffe066';
        ctx.font = 'bold 21px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.fillText(combat.sparkBannerText || '💡 SPARK! NEW ST UNLOCKED!', this.w / 2, 130);
        ctx.fillStyle = '#fff5dc';
        ctx.font = 'bold 11.5px sans-serif';
        ctx.fillText(combat.sparkBannerSub || 'Press [U] / RB at 100% ST to unleash!', this.w / 2, 152);
        ctx.restore();
      } else if (combat.specialBannerTimer > 0) {
        ctx.save();
        const accent = combat.specialBannerColor || '#ffe066';
        const enterPct = Math.min(1, (1.35 - Math.min(1.35, combat.specialBannerTimer)) / 0.14);
        const popScale = 1 + (1 - enterPct) * 0.16;
        const alpha = Math.min(1, combat.specialBannerTimer / 0.25);
        ctx.globalAlpha = alpha;
        // Subtle elemental diagonal storybook speedlines (respects reducedFlash)
        if (!(combat.feelSettings && combat.feelSettings.reducedFlash)) {
          ctx.strokeStyle = accent;
          ctx.globalAlpha = alpha * 0.22;
          ctx.lineWidth = 2;
          for (let i = 0; i < 12; i++) {
            const sx = ((i * 97 + combat.time * 420) % (this.w + 180)) - 90;
            ctx.beginPath();
            ctx.moveTo(sx, 106);
            ctx.lineTo(sx + 68, 164);
            ctx.stroke();
          }
          ctx.globalAlpha = alpha;
        }
        const stGrad = ctx.createLinearGradient(0, 108, this.w, 108);
        stGrad.addColorStop(0, 'rgba(34, 22, 14, 0.06)');
        stGrad.addColorStop(0.18, 'rgba(46, 30, 16, 0.90)');
        stGrad.addColorStop(0.5, 'rgba(66, 42, 20, 0.94)');
        stGrad.addColorStop(0.82, 'rgba(46, 30, 16, 0.90)');
        stGrad.addColorStop(1, 'rgba(34, 22, 14, 0.06)');
        ctx.fillStyle = stGrad;
        ctx.fillRect(0, 108, this.w, 56);
        ctx.fillStyle = accent;
        ctx.fillRect(0, 108, this.w, 3);
        ctx.fillRect(0, 161, this.w, 3);
        ctx.translate(this.w / 2, 144);
        ctx.scale(popScale, popScale);
        ctx.font = 'bold 26px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.shadowColor = accent;
        ctx.shadowBlur = 12;
        ctx.fillStyle = '#fff9e6';
        ctx.fillText(combat.specialBannerText, 0, 0);
        ctx.restore();
      } else if (combat.waveBannerTimer > 0) {
        ctx.fillStyle = 'rgba(34, 22, 14, 0.62)';
        ctx.fillRect(this.w / 2 - 150, 96, 300, 34);
        ctx.fillStyle = '#fff5dc';
        ctx.font = 'bold 15px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.fillText(
          combat.overworldMode && combat.overworldStage && combat.overworldRegion
            ? `${combat.overworldRegion.icon} ${combat.overworldStage.name} — ${combat.overworldRegion.shortName}`
            : combat.encounter.isEndless
              ? `— 🗼 SPIRE FLOOR ${combat.endlessFloor} —`
              : combat.multiRoom
                ? `— Room ${combat.waveIdx + 1} of ${combat.encounter.waves.length} —`
                : `— Wave ${combat.waveIdx + 1} of ${combat.encounter.waves.length} —`,
          this.w / 2,
          118
        );
      }
      ctx.restore();
    }

    /** Step 29: Radiant Watercolor Elemental Spirit Avatar Halo during Spirit Call ([C]) */
    _drawSpiritSummon(ctx, combat) {
      const sv = combat.spiritSummonVisual;
      if (!sv) return;
      const pct = sv.timer / sv.maxTimer;
      const alpha = pct < 0.25 ? pct / 0.25 : pct > 0.85 ? (1 - pct) / 0.15 : 1;
      const cx = this.w / 2;
      const cy = 200 - (1 - pct) * 26;
      const r = 82 + (1 - pct) * 58;
      ctx.save();
      ctx.globalAlpha = Math.max(0, Math.min(1, alpha)) * 0.88;
      const grad = ctx.createRadialGradient(cx, cy, 8, cx, cy, r * 1.45);
      grad.addColorStop(0, '#fffbe6');
      grad.addColorStop(0.38, sv.color);
      grad.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(cx, cy, r * 1.45, 0, Math.PI * 2);
      ctx.fill();

      // Rotating 8-point watercolor rune star
      ctx.translate(cx, cy);
      ctx.rotate(combat.time * 2.2);
      ctx.strokeStyle = '#fff5cc';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      for (let i = 0; i < 8; i++) {
        const ang = (Math.PI * 2 * i) / 8;
        const rad = i % 2 === 0 ? r * 0.78 : r * 0.36;
        const px = Math.cos(ang) * rad;
        const py = Math.sin(ang) * rad;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.stroke();
      ctx.rotate(-combat.time * 2.2);

      // Floating Elemental Spirit Emblem
      ctx.font = 'bold 54px serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#fffdf5';
      ctx.fillText(sv.icon, 0, -4);
      ctx.font = 'bold 14px Georgia, serif';
      ctx.fillStyle = '#ffe8a3';
      ctx.fillText(sv.name.toUpperCase(), 0, 44);
      ctx.restore();
    }

    /** Milestone 3: Pressure Plates & Destructible Shortcut Walls */
    _drawDungeonPuzzles(ctx, combat) {
      // 1. Pressure Plates
      for (const pl of combat.pressurePlates || []) {
        ctx.save();
        ctx.translate(pl.x, pl.z);
        ctx.fillStyle = pl.pressed ? 'rgba(114, 239, 221, 0.34)' : 'rgba(255, 224, 102, 0.20)';
        ctx.strokeStyle = pl.pressed ? '#72efdd' : '#ffe066';
        ctx.lineWidth = pl.pressed ? 2.8 : 2.0;
        ctx.beginPath();
        ctx.ellipse(0, 0, pl.radius || 30, 12, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = pl.pressed ? '#72efdd' : '#fff3c4';
        ctx.font = 'bold 9.5px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(pl.pressed ? '✦ SHRINE UNSEALED' : '⬇ STEP RUNE PLATE', 0, -15);
        ctx.restore();
      }

      // 2. Destructible Shortcut Walls (North Vault)
      for (const wall of combat.shortcutWalls || []) {
        ctx.save();
        ctx.translate(wall.x, wall.z);
        if (wall.broken) {
          ctx.fillStyle = 'rgba(255, 224, 102, 0.24)';
          ctx.strokeStyle = '#ffe066';
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.roundRect(-42, -30, 84, 34, 18);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#ffe066';
          ctx.font = 'bold 10px Georgia, serif';
          ctx.textAlign = 'center';
          ctx.fillText('▲ SECRET ARCHWAY', 0, -34);
        } else {
          ctx.fillStyle = '#7d6b5a';
          ctx.strokeStyle = '#332419';
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.roundRect(-42, -34, 84, 36, 5);
          ctx.fill();
          ctx.stroke();
          // Glowing fracture cracks
          ctx.strokeStyle = '#ffe066';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(-14, -30);
          ctx.lineTo(-2, -16);
          ctx.lineTo(12, -26);
          ctx.lineTo(4, -6);
          ctx.stroke();
          ctx.fillStyle = '#fff5dc';
          ctx.font = 'bold 9.5px sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('💥 CRACKED WALL (HEAVY)', 0, -39);
        }
        ctx.restore();
      }
    }

    /** Milestone 3: Telegraphed Boss Arena Set-Piece Zones & Detonations */
    _drawArenaHazards(ctx, combat) {
      for (const hz of combat.arenaHazards || []) {
        const isTele = hz.telegraphTimer > 0;
        const pct = isTele ? 1 - hz.telegraphTimer / Math.max(0.1, hz.maxTelegraph || 1.25) : 1;
        ctx.save();
        if (hz.pattern === 'cross_pillars' && Array.isArray(hz.pillars)) {
          for (const pil of hz.pillars) {
            ctx.fillStyle = isTele ? 'rgba(255, 107, 139, 0.18)' : hz.color;
            ctx.globalAlpha = isTele ? 0.45 + pct * 0.35 : 0.72;
            ctx.beginPath();
            ctx.ellipse(pil.x, pil.z, pil.r, pil.r * 0.42, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = hz.color;
            ctx.lineWidth = isTele ? 2.5 : 4;
            ctx.stroke();
            if (!isTele) {
              ctx.fillRect(pil.x - pil.r * 0.4, 40, pil.r * 0.8, pil.z - 40);
            }
          }
        } else {
          // Horizontal lane sweep / beam corridor
          const yTop = (hz.z || 360) - (hz.halfZ || 34);
          const h = (hz.halfZ || 34) * 2;
          ctx.fillStyle = hz.color;
          ctx.globalAlpha = isTele ? 0.16 + pct * 0.24 : 0.65;
          ctx.fillRect(40, yTop, this.w - 80, h);
          ctx.globalAlpha = 0.9;
          ctx.strokeStyle = isTele ? '#ffe066' : '#ffffff';
          ctx.lineWidth = isTele ? 2 : 3.5;
          ctx.strokeRect(40, yTop, this.w - 80, h);
          if (isTele) {
            ctx.fillStyle = '#fff5dc';
            ctx.font = 'bold 11px Georgia, serif';
            ctx.textAlign = 'center';
            ctx.fillText(`⚠ ${hz.name.toUpperCase()} (${hz.telegraphTimer.toFixed(1)}s)`, this.w / 2, yTop + 16);
          }
        }
        ctx.restore();
      }
    }

    /** Milestone 2 & 3: Glowing Directional Exit Portals (North / East / West / South) for Branching Dungeons! */
    _drawRoomExitPortal(ctx, combat) {
      const pulse = Math.sin(combat.time * 7);
      const exits = combat.roomExits || {};
      const eastEx = exits.east || (combat.exitPortal ? { dir: 'east', x: combat.exitPortal.x, z: combat.exitPortal.z, unlocked: true, label: `ROOM ${combat.exitPortal.nextRoom}/${combat.exitPortal.totalRooms}` } : null);

      const drawBadge = (x, y, title, sub, color, unlocked) => {
        ctx.save();
        ctx.translate(x, y);
        ctx.fillStyle = unlocked ? 'rgba(42, 28, 16, 0.88)' : 'rgba(34, 26, 22, 0.72)';
        ctx.strokeStyle = unlocked ? color : '#8d7f70';
        ctx.lineWidth = unlocked ? 2.4 : 1.5;
        ctx.beginPath();
        ctx.roundRect(-64, -22, 128, 44, 11);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = unlocked ? color : '#b8aa99';
        ctx.font = 'bold 13px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.fillText(title, 0, -2);
        ctx.fillStyle = '#fff5dc';
        ctx.font = 'bold 9.5px sans-serif';
        ctx.fillText(sub, 0, 14);
        ctx.restore();
      };

      const stageW = combat.stageWidth || this.w;
      const stageH = combat.stageHeight || this.h;
      const isOpenField = Boolean(combat.overworldMode && stageH > this.h);
      const midX = Math.round(stageW / 2);
      const midZ = Math.round(stageH / 2);

      if (eastEx) {
        const eastUnlocked = eastEx.unlocked !== false;
        const exX = eastEx.x || (stageW - 42);
        const exZ = eastEx.z || (isOpenField ? midZ : 360);
        const g = ctx.createRadialGradient(exX, exZ, 6, exX, exZ, 58);
        g.addColorStop(0, eastUnlocked ? 'rgba(255, 240, 150, 0.78)' : 'rgba(180, 170, 160, 0.35)');
        g.addColorStop(0.6, eastUnlocked ? 'rgba(114, 239, 221, 0.36)' : 'rgba(120, 110, 105, 0.16)');
        g.addColorStop(1, 'rgba(114, 239, 221, 0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.ellipse(exX, exZ, 48, 28, 0, 0, Math.PI * 2);
        ctx.fill();
        drawBadge(
          stageW - 90 + (eastUnlocked ? pulse * 6 : 0),
          isOpenField ? exZ - 64 : 246,
          eastUnlocked ? (combat.overworldMode ? 'EAST ▶▶' : 'GO  ▶▶') : '🔒 EAST',
          eastEx.label,
          eastEx.regionColor || '#ffe066',
          eastUnlocked
        );
      }
      if (exits.north) {
        const nx = exits.north.x || midX;
        const nz = exits.north.z || 156;
        if (isOpenField && exits.north.unlocked) {
          const g = ctx.createRadialGradient(nx, nz, 6, nx, nz, 54);
          g.addColorStop(0, 'rgba(255, 240, 150, 0.72)');
          g.addColorStop(1, 'rgba(255, 240, 150, 0)');
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.ellipse(nx, nz, 52, 24, 0, 0, Math.PI * 2);
          ctx.fill();
        }
        drawBadge(nx, isOpenField ? nz - 34 + (exits.north.unlocked ? pulse * 4 : 0) : 224 + (exits.north.unlocked ? pulse * 4 : 0), exits.north.unlocked ? '▲ NORTH' : '🔒 NORTH', exits.north.label, exits.north.regionColor || '#ffe066', exits.north.unlocked);
      }
      if (exits.west) {
        const westUnlocked = exits.west.unlocked !== false;
        const wx = exits.west.x || 76;
        const wz = exits.west.z || (isOpenField ? midZ : 360);
        if (combat.overworldMode && westUnlocked) {
          const g = ctx.createRadialGradient(wx, wz, 6, wx, wz, 54);
          g.addColorStop(0, 'rgba(114, 239, 221, 0.68)');
          g.addColorStop(1, 'rgba(114, 239, 221, 0)');
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.ellipse(wx, wz, 46, 26, 0, 0, Math.PI * 2);
          ctx.fill();
        }
        drawBadge(92 - (westUnlocked ? pulse * 6 : 0), isOpenField ? wz - 64 : 246, westUnlocked ? '◀◀ WEST' : '🔒 WEST', exits.west.label, exits.west.regionColor || '#72efdd', westUnlocked);
      }
      if (exits.south) {
        const southUnlocked = exits.south.unlocked !== false;
        const sx = exits.south.x || midX;
        const sz = exits.south.z || (stageH - 84);
        if (isOpenField && southUnlocked) {
          const g = ctx.createRadialGradient(sx, sz, 6, sx, sz, 54);
          g.addColorStop(0, 'rgba(255, 240, 150, 0.72)');
          g.addColorStop(1, 'rgba(255, 240, 150, 0)');
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.ellipse(sx, sz, 52, 24, 0, 0, Math.PI * 2);
          ctx.fill();
        }
        drawBadge(sx, isOpenField ? sz - 42 - (southUnlocked ? pulse * 4 : 0) : this.h - 76 - (southUnlocked ? pulse * 4 : 0), southUnlocked ? '▼ SOUTH' : '🔒 SOUTH', exits.south.label, exits.south.regionColor || '#ffe066', southUnlocked);
      }
    }

    /** Expansive 2.5D Open Field: Hand-Painted Watercolor Biome Terrain, Northern Vista & Crossroads */
    _drawOpenFieldTerrain(ctx, combat, stageW, stageH, camX, camY, bgImg) {
      const regId = (combat.overworldRegion && combat.overworldRegion.id) || 'emerald_vale';
      const themes = {
        emerald_vale:        { baseA: '#8ec07c', baseB: '#6da362', wash: '#b5d99c', road: '#d9be8b', roadEdge: '#a98956', plaza: '#e6d3a7', pool: '#6ec4c7', poolRim: '#a9e3d8' },
        ember_wastes:        { baseA: '#d99a6c', baseB: '#b86b45', wash: '#ecc28b', road: '#c89b6e', roadEdge: '#8f5936', plaza: '#deb788', pool: '#f76707', poolRim: '#ffd43b' },
        sunken_coast:        { baseA: '#78b7b0', baseB: '#4e8e94', wash: '#a8d8cc', road: '#e2d0a2', roadEdge: '#ad9462', plaza: '#eadcb6', pool: '#38a3b8', poolRim: '#b2f2ef' },
        frostbound_peaks:    { baseA: '#cfe3f5', baseB: '#9ebdd9', wash: '#eaf4fc', road: '#c4cdd6', roadEdge: '#8496a8', plaza: '#dde6ef', pool: '#74c0fc', poolRim: '#e7f5ff' },
        shadowed_depths:     { baseA: '#6c5a82', baseB: '#483a5e', wash: '#8a74a8', road: '#8c7e96', roadEdge: '#554761', plaza: '#a697b3', pool: '#5f3dc4', poolRim: '#b197fc' },
        starlight_sanctuary: { baseA: '#e6d49c', baseB: '#bfa66b', wash: '#f8ecc0', road: '#f7edd2', roadEdge: '#c8a65a', plaza: '#fff6db', pool: '#ffe066', poolRim: '#fff9db' },
        amber_savanna:       { baseA: '#dfb35c', baseB: '#bc8635', wash: '#f2d488', road: '#c9975a', roadEdge: '#8f602e', plaza: '#e8c487', pool: '#4dabf7', poolRim: '#d0ebff' },
        jade_archipelago:    { baseA: '#54b89c', baseB: '#2e887a', wash: '#8fdcc6', road: '#dfc994', roadEdge: '#9e8452', plaza: '#ead9ae', pool: '#15aabf', poolRim: '#99e9f2' },
        skyborne_archipelago:{ baseA: '#a8d5f2', baseB: '#73b0dc', wash: '#e4f4ff', road: '#f4efe2', roadEdge: '#b8b09c', plaza: '#fffaf0', pool: '#a5d8ff', poolRim: '#ffffff' },
        astral_expanse:      { baseA: '#58447e', baseB: '#332452', wash: '#7e63ad', road: '#9a84b8', roadEdge: '#563e78', plaza: '#b7a0d6', pool: '#ae3ec9', poolRim: '#eebefa' },
        obsidian_caldera:    { baseA: '#634141', baseB: '#3d2224', wash: '#8c534c', road: '#755c58', roadEdge: '#402c2a', plaza: '#947670', pool: '#ff5722', poolRim: '#ffca28' },
        crimson_autumnwood:  { baseA: '#d4824c', baseB: '#a8532a', wash: '#eba86e', road: '#e0c08d', roadEdge: '#9e723d', plaza: '#edd2a4', pool: '#4ea8de', poolRim: '#bde0fe' },
        boreal_tundra:       { baseA: '#b8e1f0', baseB: '#7cb5d1', wash: '#dff5fc', road: '#d8e6ed', roadEdge: '#84a6b8', plaza: '#ecf6fa', pool: '#3bc9db', poolRim: '#e3fafc' },
        mirage_wastes:       { baseA: '#e8c474', baseB: '#c99342', wash: '#f7dfa1', road: '#d9b066', roadEdge: '#9c7130', plaza: '#f0d295', pool: '#22b8cf', poolRim: '#c5f6fa' },
        leviathan_abyss:     { baseA: '#3b739c', baseB: '#1c446b', wash: '#609cc4', road: '#8cb3c9', roadEdge: '#4a6e85', plaza: '#a8cadb', pool: '#12b886', poolRim: '#96f2d7' },
        lunaria_isles:       { baseA: '#5f558c', baseB: '#3b3363', wash: '#867cb8', road: '#c8c4dc', roadEdge: '#7b7499', plaza: '#dedbf0', pool: '#748ffc', poolRim: '#dbe4ff' },
      };
      const th = themes[regId] || themes.emerald_vale;
      const midX = Math.round(stageW / 2);
      const midZ = Math.round(stageH / 2);

      ctx.save();
      // 1. Base sprawling watercolor field gradient
      const fieldGrad = ctx.createLinearGradient(0, 120, 0, stageH);
      fieldGrad.addColorStop(0, th.wash);
      fieldGrad.addColorStop(0.45, th.baseA);
      fieldGrad.addColorStop(1, th.baseB);
      ctx.fillStyle = fieldGrad;
      ctx.fillRect(0, 0, stageW, stageH);

      // 2. Soft organic watercolor terrain pigment blooms across the visible viewport
      const step = 320;
      const x0 = Math.max(0, Math.floor(camX / step) * step - step);
      const x1 = Math.min(stageW, camX + this.w + step);
      const y0 = Math.max(160, Math.floor(camY / step) * step - step);
      const y1 = Math.min(stageH, camY + this.h + step);
      for (let gx = x0; gx <= x1; gx += step) {
        for (let gy = y0; gy <= y1; gy += step) {
          const h = ((gx * 73 + gy * 137) % 100) / 100;
          ctx.fillStyle = h > 0.5 ? `${th.wash}44` : `${th.baseB}38`;
          ctx.beginPath();
          ctx.ellipse(gx + h * 90, gy + (1 - h) * 70, 130 + h * 50, 75 + h * 35, (h - 0.5) * 0.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // 2b. Natural off-road Biome Lagoons / Lava Fissures / Star-Glass Pools on huge 6400x3840 open fields!
      if (stageW >= 4800 && th.pool) {
        const pools = [
          { px: Math.round(stageW * 0.23), pz: Math.round(stageH * 0.26), rx: 220, ry: 96 },
          { px: Math.round(stageW * 0.77), pz: Math.round(stageH * 0.74), rx: 240, ry: 105 },
        ];
        const rip = Math.sin((combat.time || 0) * 2.4) * 6;
        for (const pl of pools) {
          if (pl.px + pl.rx < camX - 40 || pl.px - pl.rx > camX + this.w + 40 || pl.pz + pl.ry < camY - 40 || pl.pz - pl.ry > camY + this.h + 40) continue;
          ctx.fillStyle = `${th.poolRim}88`;
          ctx.beginPath(); ctx.ellipse(pl.px, pl.pz, pl.rx + 18, pl.ry + 12, 0.08, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = `${th.pool}aa`;
          ctx.beginPath(); ctx.ellipse(pl.px, pl.pz, pl.rx, pl.ry, 0.08, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = `${th.poolRim}aa`;
          ctx.lineWidth = 2;
          ctx.beginPath(); ctx.ellipse(pl.px, pl.pz, pl.rx * 0.55 + rip, pl.ry * 0.45 + rip * 0.4, 0.08, 0, Math.PI * 2); ctx.stroke();
        }
      }

      // 3. Northern Scenic Painted Horizon Vista (seamless mirrored art feathered into the meadow!)
      if (bgImg && camY < 340) {
        const vistaH = 260;
        const bgScroll = camX * 0.45;
        const firstTile = Math.floor(bgScroll / this.w);
        ctx.save();
        ctx.beginPath();
        ctx.rect(0, 0, stageW, vistaH);
        ctx.clip();
        for (let ti = firstTile; ti <= firstTile + 2; ti++) {
          const tx = camX + ti * this.w - bgScroll;
          ctx.save();
          if (Math.abs(ti) % 2 === 1) {
            ctx.translate(tx + this.w, 0);
            ctx.scale(-1, 1);
            ctx.drawImage(bgImg, 0, 0, this.w, vistaH);
          } else {
            ctx.drawImage(bgImg, tx, 0, this.w, vistaH);
          }
          ctx.restore();
        }
        const fade = ctx.createLinearGradient(0, vistaH - 110, 0, vistaH);
        fade.addColorStop(0, 'rgba(0,0,0,0)');
        fade.addColorStop(1, th.wash);
        ctx.fillStyle = fade;
        ctx.fillRect(0, vistaH - 110, stageW, 110);
        ctx.restore();
      }

      // 4. Winding Storybook Crossroads leading cleanly to every active N/S/E/W exit
      const exits = combat.roomExits || {};
      const drawRoad = (xA, yA, xB, yB) => {
        ctx.lineCap = 'round';
        ctx.strokeStyle = th.roadEdge;
        ctx.lineWidth = 104;
        ctx.beginPath();
        ctx.moveTo(xA, yA);
        ctx.lineTo(xB, yB);
        ctx.stroke();
        ctx.strokeStyle = th.road;
        ctx.lineWidth = 86;
        ctx.beginPath();
        ctx.moveTo(xA, yA);
        ctx.lineTo(xB, yB);
        ctx.stroke();
      };
      if (exits.west)  drawRoad(40, midZ, midX, midZ);
      if (exits.east)  drawRoad(midX, midZ, stageW - 40, midZ);
      if (exits.north) drawRoad(midX, 130, midX, midZ);
      if (exits.south) drawRoad(midX, midZ, midX, stageH - 50);

      // Stepping stones along the active roads
      ctx.fillStyle = 'rgba(255, 248, 224, 0.38)';
      if (exits.west || exits.east) {
        const rxStart = exits.west ? 140 : midX;
        const rxEnd = exits.east ? stageW - 140 : midX;
        for (let sx = rxStart; sx <= rxEnd; sx += 110) {
          ctx.beginPath();
          ctx.ellipse(sx, midZ + ((sx % 220 === 0) ? -10 : 10), 16, 7, 0, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      if (exits.north || exits.south) {
        const rzStart = exits.north ? 210 : midZ;
        const rzEnd = exits.south ? stageH - 130 : midZ;
        for (let sz = rzStart; sz <= rzEnd; sz += 95) {
          ctx.beginPath();
          ctx.ellipse(midX + ((sz % 190 === 0) ? -12 : 12), sz, 15, 7, 0, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // 5. Central Stone Courtyard / Crossroads Plaza
      ctx.fillStyle = th.roadEdge;
      ctx.beginPath();
      ctx.ellipse(midX, midZ, 156, 94, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = th.plaza;
      ctx.beginPath();
      ctx.ellipse(midX, midZ, 142, 84, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(255, 248, 220, 0.55)';
      ctx.lineWidth = 2;
      ctx.setLineDash([8, 6]);
      ctx.beginPath();
      ctx.ellipse(midX, midZ, 122, 70, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      // Subtle 8-Spirit Ambient Tint over the field
      if (combat.dominantSpiritMeta && combat.dominantSpiritMeta.ambientTint) {
        ctx.fillStyle = combat.dominantSpiritMeta.ambientTint;
        ctx.fillRect(camX, camY, this.w, this.h);
      }
      ctx.restore();
    }

    /** Depth-Sorted 2.5D Open-Field Watercolor Scenery (Trees, Pines, Palms, Crystals, Ruins, Lanterns) */
    _drawWorldSceneryProp(ctx, sc, combat) {
      const s = sc.scale || 1;
      const sway = Math.sin((combat.time || 0) * 1.8 + sc.x * 0.02) * 2.5;
      ctx.save();
      ctx.translate(sc.x, sc.z);
      ctx.scale(s * (sc.flip || 1), s);

      // Soft ground shadow
      ctx.fillStyle = 'rgba(30, 20, 12, 0.22)';
      ctx.beginPath();
      ctx.ellipse(0, 4, sc.kind === 'flower' ? 12 : 24, sc.kind === 'flower' ? 5 : 9, 0, 0, Math.PI * 2);
      ctx.fill();

      if (sc.kind === 'tree') {
        ctx.fillStyle = '#6e4728';
        ctx.fillRect(-7, -42, 14, 44);
        ctx.fillStyle = '#3f784c';
        ctx.beginPath(); ctx.arc(sway * 0.5, -62, 34, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#5da167';
        ctx.beginPath(); ctx.arc(-14 + sway, -54, 24, 0, Math.PI * 2); ctx.arc(16 + sway, -52, 22, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#92cf82';
        ctx.beginPath(); ctx.arc(-4 + sway, -70, 18, 0, Math.PI * 2); ctx.fill();
      } else if (sc.kind === 'pine') {
        ctx.fillStyle = '#5c3f28';
        ctx.fillRect(-5, -24, 10, 26);
        const tiers = [[-22, 30, '#3e6d6c'], [-44, 24, '#4e8583'], [-64, 18, '#d9eefc']];
        for (const [ty, rad, col] of tiers) {
          ctx.fillStyle = col;
          ctx.beginPath();
          ctx.moveTo(sway * 0.4, ty - 24);
          ctx.lineTo(-rad, ty + 6);
          ctx.lineTo(rad, ty + 6);
          ctx.closePath();
          ctx.fill();
        }
      } else if (sc.kind === 'palm') {
        ctx.strokeStyle = '#8b5e34';
        ctx.lineWidth = 9;
        ctx.beginPath(); ctx.moveTo(0, 2); ctx.quadraticCurveTo(10, -34, 4 + sway, -68); ctx.stroke();
        ctx.fillStyle = '#4f9a5b';
        for (const ang of [-2.4, -1.6, -0.8, -0.1, 0.5]) {
          ctx.save();
          ctx.translate(4 + sway, -68);
          ctx.rotate(ang);
          ctx.beginPath(); ctx.ellipse(22, 0, 24, 7, 0, 0, Math.PI * 2); ctx.fill();
          ctx.restore();
        }
      } else if (sc.kind === 'dead_tree') {
        ctx.strokeStyle = '#3c2e47';
        ctx.lineWidth = 8;
        ctx.beginPath(); ctx.moveTo(0, 2); ctx.lineTo(-2, -52); ctx.stroke();
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(-2, -32); ctx.lineTo(-24, -56);
        ctx.moveTo(-2, -40); ctx.lineTo(22, -64);
        ctx.moveTo(-2, -50); ctx.lineTo(-10, -74);
        ctx.stroke();
      } else if (sc.kind === 'crystal') {
        ctx.fillStyle = '#72efdd';
        ctx.strokeStyle = '#2d6a7a';
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(0, -54); ctx.lineTo(14, -14); ctx.lineTo(8, 2); ctx.lineTo(-10, 2); ctx.lineTo(-15, -18); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.fillStyle = 'rgba(255,255,255,0.55)';
        ctx.beginPath(); ctx.moveTo(0, -50); ctx.lineTo(5, -16); ctx.lineTo(-3, -10); ctx.closePath(); ctx.fill();
      } else if (sc.kind === 'pillar') {
        ctx.fillStyle = '#cbbba0';
        ctx.strokeStyle = '#6c5d49';
        ctx.lineWidth = 2;
        ctx.fillRect(-13, -54, 26, 56);
        ctx.strokeRect(-13, -54, 26, 56);
        ctx.fillStyle = '#dfd2ba';
        ctx.fillRect(-17, -60, 34, 9);
        ctx.strokeRect(-17, -60, 34, 9);
      } else if (sc.kind === 'cactus') {
        ctx.fillStyle = '#538d4e';
        ctx.strokeStyle = '#2f522b';
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.roundRect(-8, -54, 16, 56, 7); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.roundRect(-22, -38, 14, 10, 4); ctx.roundRect(-22, -48, 9, 18, 4); ctx.fill();
        ctx.beginPath(); ctx.roundRect(8, -32, 14, 10, 4); ctx.roundRect(13, -44, 9, 20, 4); ctx.fill();
      } else if (sc.kind === 'lantern' || sc.kind === 'brazier') {
        ctx.fillStyle = '#543c28';
        ctx.fillRect(-3, -42, 6, 44);
        ctx.fillStyle = '#ffe066';
        ctx.beginPath(); ctx.arc(0, -45, 7, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = 'rgba(255, 224, 102, 0.25)';
        ctx.beginPath(); ctx.arc(0, -45, 18, 0, Math.PI * 2); ctx.fill();
      } else if (sc.kind === 'bush' || sc.kind === 'coral') {
        ctx.fillStyle = sc.kind === 'coral' ? '#e76f51' : '#538d58';
        ctx.beginPath(); ctx.arc(-10, -10, 14, 0, Math.PI * 2); ctx.arc(10, -10, 13, 0, Math.PI * 2); ctx.arc(0, -18, 15, 0, Math.PI * 2); ctx.fill();
      } else if (sc.kind === 'acacia') {
        // Flat-topped Sunspire Savanna acacia tree
        ctx.strokeStyle = '#6f4a24';
        ctx.lineWidth = 8;
        ctx.beginPath(); ctx.moveTo(0, 2); ctx.quadraticCurveTo(-6, -24, 2, -48); ctx.stroke();
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(0, -34); ctx.lineTo(-22, -52);
        ctx.moveTo(2, -38); ctx.lineTo(24, -52);
        ctx.stroke();
        ctx.fillStyle = '#5c7e32';
        ctx.beginPath(); ctx.ellipse(sway * 0.4, -56, 40, 11, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#8aa844';
        ctx.beginPath(); ctx.ellipse(-10 + sway * 0.5, -60, 24, 8, 0, 0, Math.PI * 2); ctx.ellipse(14 + sway * 0.5, -59, 20, 7, 0, 0, Math.PI * 2); ctx.fill();
      } else if (sc.kind === 'bamboo') {
        // Jade Archipelago swaying emerald bamboo cluster
        for (const [bx, bh] of [[-9, 64], [0, 76], [9, 58]]) {
          ctx.strokeStyle = '#2d8a68';
          ctx.lineWidth = 4.5;
          ctx.beginPath(); ctx.moveTo(bx, 2); ctx.quadraticCurveTo(bx + sway * 0.4, -bh * 0.5, bx + sway, -bh); ctx.stroke();
          ctx.fillStyle = '#70d6a3';
          ctx.beginPath(); ctx.ellipse(bx + sway + 8, -bh + 6, 10, 3.5, 0.3, 0, Math.PI * 2); ctx.fill();
          ctx.beginPath(); ctx.ellipse(bx + sway - 8, -bh + 14, 9, 3.2, -0.35, 0, Math.PI * 2); ctx.fill();
        }
      } else if (sc.kind === 'windmill') {
        // Skyborne Highlands marble & brass wind-vane tower
        ctx.fillStyle = '#ece6d8';
        ctx.strokeStyle = '#787062';
        ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.moveTo(-11, 2); ctx.lineTo(-7, -56); ctx.lineTo(7, -56); ctx.lineTo(11, 2); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#4ea8de';
        ctx.beginPath(); ctx.arc(0, -56, 9, Math.PI, 0); ctx.fill();
        const spin = (combat.time || 0) * 1.4 + sc.x * 0.01;
        ctx.save();
        ctx.translate(0, -52);
        ctx.rotate(spin);
        ctx.strokeStyle = '#c8963e';
        ctx.lineWidth = 2.5;
        for (let b = 0; b < 4; b++) {
          ctx.rotate(Math.PI / 2);
          ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -24); ctx.stroke();
          ctx.fillStyle = 'rgba(255, 250, 232, 0.85)';
          ctx.fillRect(2, -22, 6, 16);
        }
        ctx.restore();
      } else if (sc.kind === 'monolith') {
        // Astral Rift floating star-obsidian monolith shard
        const hover = Math.sin((combat.time || 0) * 2.4 + sc.x * 0.03) * 4;
        ctx.fillStyle = '#2a1b45';
        ctx.strokeStyle = '#c77dff';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(0, -68 + hover);
        ctx.lineTo(13, -36 + hover);
        ctx.lineTo(8, -8 + hover);
        ctx.lineTo(-8, -8 + hover);
        ctx.lineTo(-13, -36 + hover);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#e0aaff';
        ctx.beginPath(); ctx.arc(0, -38 + hover, 4, 0, Math.PI * 2); ctx.fill();
      } else if (sc.kind === 'lava_spire') {
        // Obsidian Caldera jagged basalt spire with molten fissures
        ctx.fillStyle = '#2b1e24';
        ctx.strokeStyle = '#140c10';
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(-18, 2); ctx.lineTo(-9, -46); ctx.lineTo(0, -76); ctx.lineTo(12, -42); ctx.lineTo(19, 2); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.strokeStyle = '#ff6b35';
        ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.moveTo(-2, -62); ctx.lineTo(3, -34); ctx.lineTo(-4, -10); ctx.stroke();
      } else if (sc.kind === 'maple_tree') {
        // Crimson Autumnwood fiery scarlet & gold maple tree
        ctx.fillStyle = '#5e3a22';
        ctx.fillRect(-6, -42, 12, 44);
        ctx.fillStyle = '#c92a2a';
        ctx.beginPath(); ctx.arc(sway * 0.5, -62, 33, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#e8590c';
        ctx.beginPath(); ctx.arc(-15 + sway, -54, 22, 0, Math.PI * 2); ctx.arc(16 + sway, -52, 21, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#fcc419';
        ctx.beginPath(); ctx.arc(-2 + sway, -70, 15, 0, Math.PI * 2); ctx.fill();
      } else if (sc.kind === 'ice_arch') {
        // Boreal Tundra glacial crystal arch
        ctx.strokeStyle = '#74c0fc';
        ctx.lineWidth = 10;
        ctx.beginPath(); ctx.arc(0, -4, 30, Math.PI, 0); ctx.stroke();
        ctx.strokeStyle = '#e7f5ff';
        ctx.lineWidth = 4;
        ctx.beginPath(); ctx.arc(0, -5, 30, Math.PI * 1.1, -0.1); ctx.stroke();
      } else if (sc.kind === 'pyramid') {
        // Mirage Wastes stepped golden sandstone pyramid ruin
        ctx.fillStyle = '#d9a05b';
        ctx.strokeStyle = '#7a5020';
        ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.moveTo(-30, 2); ctx.lineTo(0, -52); ctx.lineTo(30, 2); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#f2c97d';
        ctx.beginPath(); ctx.moveTo(-28, 1); ctx.lineTo(0, -50); ctx.lineTo(3, 1); ctx.closePath(); ctx.fill();
      } else if (sc.kind === 'kelp_pillar') {
        // Leviathan Abyss swaying bioluminescent deep-sea kelp fronds
        for (const [kx, kh] of [[-10, 62], [0, 74], [10, 56]]) {
          ctx.strokeStyle = '#0ca678';
          ctx.lineWidth = 6;
          ctx.beginPath(); ctx.moveTo(kx, 2); ctx.quadraticCurveTo(kx + sway * 1.2, -kh * 0.5, kx - sway, -kh); ctx.stroke();
          ctx.fillStyle = '#63e6be';
          ctx.beginPath(); ctx.arc(kx - sway, -kh, 4.5, 0, Math.PI * 2); ctx.fill();
        }
      } else if (sc.kind === 'moon_arch') {
        // Lunaria Isles silver crescent moonstone arch with glowing lunar orb
        ctx.strokeStyle = '#c5c9e8';
        ctx.lineWidth = 7;
        ctx.beginPath(); ctx.arc(0, -14, 28, Math.PI * 0.95, 0.05); ctx.stroke();
        ctx.fillStyle = '#dbe4ff';
        ctx.beginPath(); ctx.arc(0, -34 + Math.sin((combat.time || 0) * 3) * 3, 7, 0, Math.PI * 2); ctx.fill();
      } else if (sc.kind === 'flower') {
        const cols = ['#ffd166', '#ff8fa3', '#fff5dc'];
        for (let i = 0; i < 3; i++) {
          ctx.fillStyle = cols[i];
          ctx.beginPath(); ctx.arc(-8 + i * 8, -7 - (i % 2) * 5, 4.5, 0, Math.PI * 2); ctx.fill();
        }
      } else {
        // Watercolor boulder / rock
        ctx.fillStyle = '#8b8378';
        ctx.strokeStyle = '#4e473f';
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.ellipse(0, -9, 22, 14, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      }
      ctx.restore();
    }

    /** Expansive 2.5D Continent: Subtle Watercolor Trail Stones & Mile-Markers across Wide Scrolling Stages */
    _drawOverworldRoadMarkers(ctx, combat, stageW) {
      ctx.save();
      // Soft hand-painted trail wash along the walkable Z lane
      const roadGrad = ctx.createLinearGradient(0, 290, 0, 444);
      roadGrad.addColorStop(0, 'rgba(247, 232, 194, 0.04)');
      roadGrad.addColorStop(0.5, 'rgba(242, 220, 170, 0.14)');
      roadGrad.addColorStop(1, 'rgba(72, 48, 24, 0.08)');
      ctx.fillStyle = roadGrad;
      ctx.fillRect(0, 290, stageW, 154);

      // Stepping stones & wooden lantern posts every 360px so scrolling speed is vivid
      for (let mx = 180; mx < stageW - 120; mx += 360) {
        ctx.fillStyle = 'rgba(255, 245, 215, 0.22)';
        ctx.beginPath();
        ctx.ellipse(mx, 368, 26, 8, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = 'rgba(92, 62, 34, 0.35)';
        ctx.fillRect(mx - 2, 262, 4, 24);
        ctx.fillStyle = 'rgba(255, 228, 130, 0.65)';
        ctx.beginPath();
        ctx.arc(mx, 260, 4.5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    /** Expansive 2.5D Continent: Wooden Signposts, Traveler's Campfire & Glowing Dungeon Gate / Home Doorway */
    _drawOverworldLandmarks(ctx, combat) {
      const pulse = 0.5 + 0.5 * Math.sin((combat.time || 0) * 4.5);
      const stageW = combat.stageWidth || this.w;

      // 1. Wooden Trail Signposts along the road
      const signs = (combat.worldSignposts && combat.worldSignposts.length > 0)
        ? combat.worldSignposts
        : (combat.worldSignpost ? [combat.worldSignpost] : []);
      for (const sign of signs) {
        ctx.save();
        ctx.fillStyle = 'rgba(32, 20, 12, 0.28)';
        ctx.beginPath();
        ctx.ellipse(sign.x, sign.z + 4, 18, 7, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#6b4423';
        ctx.fillRect(sign.x - 4, sign.z - 42, 8, 44);
        ctx.fillStyle = '#a8703b';
        ctx.strokeStyle = '#3b2412';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(sign.x - 24, sign.z - 46, 48, 22, 4);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#fff5dc';
        ctx.font = 'bold 11px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('🪧', sign.x, sign.z - 31);

        if (sign.near) {
          ctx.font = 'bold 10.5px Georgia, serif';
          const tw = Math.min(460, Math.max(200, ctx.measureText(sign.text).width + 26));
          const bx = Math.max(16, Math.min(stageW - tw - 16, sign.x - tw / 2));
          const by = sign.z - 84;
          ctx.fillStyle = 'rgba(255, 250, 234, 0.96)';
          ctx.strokeStyle = '#c8963e';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.roundRect(bx, by, tw, 28, 8);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#33251a';
          ctx.textAlign = 'center';
          ctx.fillText(sign.text, bx + tw / 2, by + 18, tw - 16);
        }
        ctx.restore();
      }

      // 2. Traveler's Campfire OR Grand Glowing Dungeon Gate / Home Treehouse Archway
      const pt = combat.interactPortal;
      if (pt) {
        ctx.save();
        if (pt.kind === 'obelisk') {
          const lev = Math.sin((combat.time || 0) * 3.5) * 6;
          const col = pt.color || '#72efdd';
          const og = ctx.createRadialGradient(pt.x, pt.z - 22, 6, pt.x, pt.z - 22, 74 + pulse * 14);
          og.addColorStop(0, 'rgba(255, 252, 224, 0.72)');
          og.addColorStop(0.55, `${col}44`);
          og.addColorStop(1, 'rgba(255,255,255,0)');
          ctx.fillStyle = og;
          ctx.beginPath();
          ctx.ellipse(pt.x, pt.z, 62 + pulse * 8, 22 + pulse * 3, 0, 0, Math.PI * 2);
          ctx.fill();

          // Stone pedestal & levitating crystal Mana Obelisk
          ctx.fillStyle = '#5c4b3b';
          ctx.strokeStyle = '#24180e';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.ellipse(pt.x, pt.z, 28, 10, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = col;
          ctx.beginPath();
          ctx.moveTo(pt.x, pt.z - 72 + lev);
          ctx.lineTo(pt.x + 15, pt.z - 38 + lev);
          ctx.lineTo(pt.x, pt.z - 12 + lev);
          ctx.lineTo(pt.x - 15, pt.z - 38 + lev);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();

          const labelW = 248;
          const ly = pt.z - 108 - (pt.near ? pulse * 3 : 0);
          ctx.fillStyle = pt.near ? 'rgba(20, 44, 48, 0.94)' : 'rgba(26, 30, 42, 0.84)';
          ctx.strokeStyle = pt.near ? '#ffe066' : col;
          ctx.lineWidth = pt.near ? 2.2 : 1.5;
          ctx.beginPath();
          ctx.roundRect(pt.x - labelW / 2, ly, labelW, 38, 10);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#ffe8a3';
          ctx.font = 'bold 11px Georgia, serif';
          ctx.textAlign = 'center';
          ctx.fillText(`✨ ${pt.title}`, pt.x, ly + 15);
          ctx.fillStyle = pt.near ? '#72efdd' : '#e6dcc5';
          ctx.font = 'bold 9px sans-serif';
          ctx.fillText(pt.near ? '[E] / [A] / [RB] → Claim Full Heal +60g!' : pt.subtitle, pt.x, ly + 30);
          ctx.restore();
          return;
        }
        if (pt.kind === 'outpost') {
          const col = pt.color || '#f4a261';
          const og = ctx.createRadialGradient(pt.x, pt.z - 12, 8, pt.x, pt.z - 12, 78 + pulse * 10);
          og.addColorStop(0, 'rgba(255, 240, 180, 0.7)');
          og.addColorStop(0.55, `${col}3d`);
          og.addColorStop(1, 'rgba(255,255,255,0)');
          ctx.fillStyle = og;
          ctx.beginPath();
          ctx.ellipse(pt.x, pt.z, 72 + pulse * 6, 26, 0, 0, Math.PI * 2);
          ctx.fill();

          // Storybook Frontier Pavilion Tent
          ctx.fillStyle = '#fff5dc';
          ctx.strokeStyle = '#4a2e16';
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.moveTo(pt.x - 42, pt.z + 2);
          ctx.lineTo(pt.x - 36, pt.z - 36);
          ctx.lineTo(pt.x, pt.z - 64);
          ctx.lineTo(pt.x + 36, pt.z - 36);
          ctx.lineTo(pt.x + 42, pt.z + 2);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();

          // Colored striped awning triangles
          ctx.fillStyle = col;
          ctx.beginPath();
          ctx.moveTo(pt.x, pt.z - 64);
          ctx.lineTo(pt.x - 18, pt.z - 34);
          ctx.lineTo(pt.x + 18, pt.z - 34);
          ctx.closePath();
          ctx.fill();
          // Warm doorway
          ctx.fillStyle = '#3b2412';
          ctx.beginPath();
          ctx.roundRect(pt.x - 12, pt.z - 26, 24, 28, [10, 10, 0, 0]);
          ctx.fill();
          // Pennant flag on roof
          ctx.strokeStyle = '#5c3b1e';
          ctx.lineWidth = 2.5;
          ctx.beginPath(); ctx.moveTo(pt.x, pt.z - 64); ctx.lineTo(pt.x, pt.z - 82); ctx.stroke();
          ctx.fillStyle = '#ffe066';
          ctx.beginPath(); ctx.moveTo(pt.x, pt.z - 82); ctx.lineTo(pt.x + 18, pt.z - 76); ctx.lineTo(pt.x, pt.z - 70); ctx.closePath(); ctx.fill();

          const labelW = 258;
          const ly = pt.z - 122 - (pt.near ? pulse * 3 : 0);
          ctx.fillStyle = pt.near ? 'rgba(46, 30, 14, 0.95)' : 'rgba(34, 24, 16, 0.84)';
          ctx.strokeStyle = pt.near ? '#ffe066' : col;
          ctx.lineWidth = pt.near ? 2.2 : 1.5;
          ctx.beginPath();
          ctx.roundRect(pt.x - labelW / 2, ly, labelW, 38, 10);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#ffe8a3';
          ctx.font = 'bold 11px Georgia, serif';
          ctx.textAlign = 'center';
          ctx.fillText(`⛺ ${pt.title}`, pt.x, ly + 15, labelW - 14);
          ctx.fillStyle = pt.near ? '#72efdd' : '#e6dcc5';
          ctx.font = 'bold 9px sans-serif';
          ctx.fillText(pt.near ? '[E] / [A] / [RB] → Rest & Claim Supplies!' : pt.subtitle, pt.x, ly + 30, labelW - 14);
          ctx.restore();
          return;
        }
        if (pt.kind === 'vista') {
          const col = '#4cc9f0';
          const vg = ctx.createRadialGradient(pt.x, pt.z - 16, 6, pt.x, pt.z - 16, 76 + pulse * 14);
          vg.addColorStop(0, 'rgba(165, 243, 252, 0.72)');
          vg.addColorStop(0.55, 'rgba(76, 201, 240, 0.28)');
          vg.addColorStop(1, 'rgba(76, 201, 240, 0)');
          ctx.fillStyle = vg;
          ctx.beginPath();
          ctx.ellipse(pt.x, pt.z, 64 + pulse * 8, 22 + pulse * 3, 0, 0, Math.PI * 2);
          ctx.fill();

          // Stone Cartographer's Overlook Pedestal & Brass Spyglass
          ctx.fillStyle = '#d5c7ad';
          ctx.strokeStyle = '#4a3d2d';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.roundRect(pt.x - 18, pt.z - 28, 36, 30, 5);
          ctx.fill();
          ctx.stroke();
          // Brass spyglass pointing toward the horizon
          ctx.strokeStyle = '#d9a441';
          ctx.lineWidth = 6;
          ctx.beginPath();
          ctx.moveTo(pt.x - 14, pt.z - 36);
          ctx.lineTo(pt.x + 20, pt.z - 54);
          ctx.stroke();
          ctx.fillStyle = '#a5f3fc';
          ctx.beginPath(); ctx.arc(pt.x + 21, pt.z - 54, 5, 0, Math.PI * 2); ctx.fill();

          const labelW = 262;
          const ly = pt.z - 102 - (pt.near ? pulse * 3 : 0);
          ctx.fillStyle = pt.near ? 'rgba(14, 38, 56, 0.95)' : 'rgba(22, 30, 46, 0.84)';
          ctx.strokeStyle = pt.near ? '#ffe066' : col;
          ctx.lineWidth = pt.near ? 2.2 : 1.5;
          ctx.beginPath();
          ctx.roundRect(pt.x - labelW / 2, ly, labelW, 38, 10);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#a5f3fc';
          ctx.font = 'bold 11px Georgia, serif';
          ctx.textAlign = 'center';
          ctx.fillText(`🔭 ${pt.title}`, pt.x, ly + 15, labelW - 14);
          ctx.fillStyle = pt.near ? '#ffe066' : '#e6dcc5';
          ctx.font = 'bold 9px sans-serif';
          ctx.fillText(pt.near ? '[E] / [A] / [RB] → Survey Horizon & Reveal Atlas!' : pt.subtitle, pt.x, ly + 30, labelW - 14);
          ctx.restore();
          return;
        }
        if (pt.kind === 'waygate') {
          const rot = (combat.time || 0) * 1.8;
          const wg = ctx.createRadialGradient(pt.x, pt.z - 26, 6, pt.x, pt.z - 26, 84 + pulse * 14);
          wg.addColorStop(0, 'rgba(229, 219, 255, 0.85)');
          wg.addColorStop(0.5, 'rgba(151, 117, 250, 0.42)');
          wg.addColorStop(1, 'rgba(112, 72, 232, 0)');
          ctx.fillStyle = wg;
          ctx.beginPath(); ctx.ellipse(pt.x, pt.z, 72 + pulse * 8, 25 + pulse * 3, 0, 0, Math.PI * 2); ctx.fill();

          // Ancient Stone & Swirling Arcane Warp Ring
          ctx.strokeStyle = '#7950f2';
          ctx.lineWidth = 6;
          ctx.beginPath(); ctx.arc(pt.x, pt.z - 34, 34, 0, Math.PI * 2); ctx.stroke();
          ctx.save();
          ctx.translate(pt.x, pt.z - 34);
          ctx.rotate(rot);
          ctx.strokeStyle = '#ffe066';
          ctx.lineWidth = 2.5;
          ctx.setLineDash([8, 6]);
          ctx.beginPath(); ctx.arc(0, 0, 26, 0, Math.PI * 2); ctx.stroke();
          ctx.setLineDash([]);
          ctx.restore();
          ctx.fillStyle = 'rgba(177, 151, 252, 0.52)';
          ctx.beginPath(); ctx.arc(pt.x, pt.z - 34, 21, 0, Math.PI * 2); ctx.fill();
          ctx.font = '20px sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('🌀', pt.x, pt.z - 27);

          const labelW = 274;
          const ly = pt.z - 114 - (pt.near ? pulse * 3 : 0);
          ctx.fillStyle = pt.near ? 'rgba(34, 18, 66, 0.95)' : 'rgba(26, 18, 48, 0.85)';
          ctx.strokeStyle = pt.near ? '#ffe066' : '#b197fc';
          ctx.lineWidth = pt.near ? 2.4 : 1.6;
          ctx.beginPath(); ctx.roundRect(pt.x - labelW / 2, ly, labelW, 38, 10); ctx.fill(); ctx.stroke();
          ctx.fillStyle = '#e5dbff';
          ctx.font = 'bold 11px Georgia, serif';
          ctx.textAlign = 'center';
          ctx.fillText(`🌀 ${pt.title}`, pt.x, ly + 15, labelW - 14);
          ctx.fillStyle = pt.near ? '#ffe066' : '#d0bfff';
          ctx.font = 'bold 9px sans-serif';
          ctx.fillText(pt.near ? '[E] / [A] / [RB] → Warp Across Fa\'Diel!' : pt.subtitle, pt.x, ly + 30, labelW - 14);
          ctx.restore();
          return;
        }
        if (pt.kind === 'campfire') {
          const glow = ctx.createRadialGradient(pt.x, pt.z - 6, 6, pt.x, pt.z - 6, 74 + pulse * 14);
          glow.addColorStop(0, 'rgba(255, 224, 102, 0.65)');
          glow.addColorStop(0.5, 'rgba(255, 146, 43, 0.28)');
          glow.addColorStop(1, 'rgba(255, 146, 43, 0)');
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.ellipse(pt.x, pt.z, 68 + pulse * 10, 24 + pulse * 4, 0, 0, Math.PI * 2);
          ctx.fill();

          // Stone ring & crossed logs
          ctx.fillStyle = '#5c4b3b';
          for (let i = 0; i < 6; i++) {
            const ang = (i / 6) * Math.PI * 2;
            ctx.beginPath();
            ctx.ellipse(pt.x + Math.cos(ang) * 20, pt.z + Math.sin(ang) * 7, 6, 4, 0, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.strokeStyle = '#6b3e1e';
          ctx.lineWidth = 5;
          ctx.beginPath();
          ctx.moveTo(pt.x - 14, pt.z + 2);
          ctx.lineTo(pt.x + 14, pt.z - 6);
          ctx.moveTo(pt.x + 14, pt.z + 2);
          ctx.lineTo(pt.x - 14, pt.z - 6);
          ctx.stroke();

          // Flickering watercolor flame
          const flick = Math.sin((combat.time || 0) * 14) * 3;
          ctx.fillStyle = '#ff6b35';
          ctx.beginPath();
          ctx.moveTo(pt.x - 12, pt.z - 2);
          ctx.quadraticCurveTo(pt.x + flick, pt.z - 34 - pulse * 6, pt.x + 12, pt.z - 2);
          ctx.fill();
          ctx.fillStyle = '#ffe066';
          ctx.beginPath();
          ctx.moveTo(pt.x - 6, pt.z - 3);
          ctx.quadraticCurveTo(pt.x - flick * 0.6, pt.z - 22 - pulse * 4, pt.x + 6, pt.z - 3);
          ctx.fill();

          const labelW = 236;
          const ly = pt.z - 76 - (pt.near ? pulse * 3 : 0);
          ctx.fillStyle = pt.near ? 'rgba(46, 30, 14, 0.94)' : 'rgba(34, 24, 16, 0.80)';
          ctx.strokeStyle = pt.near ? '#ffe066' : '#ff922b';
          ctx.lineWidth = pt.near ? 2.2 : 1.4;
          ctx.beginPath();
          ctx.roundRect(pt.x - labelW / 2, ly, labelW, 38, 10);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#ffe8a3';
          ctx.font = 'bold 11px Georgia, serif';
          ctx.textAlign = 'center';
          ctx.fillText('🔥 Traveler\'s Campfire', pt.x, ly + 15);
          ctx.fillStyle = pt.near ? '#72efdd' : '#e6dcc5';
          ctx.font = 'bold 9px sans-serif';
          ctx.fillText(pt.near ? '[E] / [A] / [RB] → Rest & Heal (+40% HP)' : 'Warm Hearth · Stand near to Heal', pt.x, ly + 30);
          ctx.restore();
          return;
        }

        const col = pt.unlocked ? (pt.color || '#ffe066') : '#9aa0a6';
        const rg = ctx.createRadialGradient(pt.x, pt.z, 8, pt.x, pt.z, 62 + pulse * 10);
        rg.addColorStop(0, pt.unlocked ? 'rgba(255, 244, 178, 0.72)' : 'rgba(140, 140, 150, 0.35)');
        rg.addColorStop(0.55, pt.unlocked ? `${col}55` : 'rgba(90, 90, 100, 0.16)');
        rg.addColorStop(1, 'rgba(255, 255, 255, 0)');
        ctx.fillStyle = rg;
        ctx.beginPath();
        ctx.ellipse(pt.x, pt.z, 60 + pulse * 8, 22 + pulse * 3, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = pt.unlocked ? col : '#7d8087';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.arc(pt.x, pt.z - 22, 34, Math.PI, 0, false);
        ctx.lineTo(pt.x + 34, pt.z + 2);
        ctx.moveTo(pt.x - 34, pt.z - 22);
        ctx.lineTo(pt.x - 34, pt.z + 2);
        ctx.stroke();

        ctx.fillStyle = pt.unlocked ? `${col}44` : 'rgba(40, 38, 46, 0.55)';
        ctx.beginPath();
        ctx.arc(pt.x, pt.z - 22, 29, Math.PI, 0, false);
        ctx.lineTo(pt.x + 29, pt.z);
        ctx.lineTo(pt.x - 29, pt.z);
        ctx.closePath();
        ctx.fill();

        ctx.font = '22px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(pt.unlocked ? pt.icon : '🔒', pt.x, pt.z - 16);

        const labelW = 246;
        const ly = pt.z - 94 - (pt.near ? pulse * 4 : 0);
        ctx.fillStyle = pt.near ? 'rgba(46, 30, 14, 0.94)' : 'rgba(34, 24, 16, 0.84)';
        ctx.strokeStyle = pt.near ? '#ffe066' : col;
        ctx.lineWidth = pt.near ? 2.4 : 1.6;
        ctx.beginPath();
        ctx.roundRect(pt.x - labelW / 2, ly, labelW, 40, 10);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = pt.unlocked ? '#ffe8a3' : '#cfd4da';
        ctx.font = 'bold 11.5px Georgia, serif';
        const badgePrefix = pt.hasQuest ? '❗ ' : pt.cleared ? '★ ' : '';
        ctx.fillText(`${badgePrefix}${pt.title}`, pt.x, ly + 16, labelW - 14);
        ctx.fillStyle = pt.near && pt.unlocked ? '#72efdd' : '#e6dcc5';
        ctx.font = 'bold 9.5px sans-serif';
        ctx.fillText(
          pt.near && pt.unlocked
            ? (pt.kind === 'home'
              ? '[E] / [A] / [RB] → Open Home Treehouse'
              : pt.kind === 'boss_altar'
                ? '[E] / [A] / [RB] → Fight Semi-Final Boss!'
                : pt.kind === 'final_monument'
                  ? '[E] / [A] / [RB] → Launch Grand Final Climax!'
                  : '[E] / [A] / [RB] → Enter Dungeon!')
            : pt.unlocked
              ? `${pt.subtitle} · [E / RB]`
              : pt.subtitle,
          pt.x,
          ly + 31,
          labelW - 14
        );
        ctx.restore();
      }
    }

    /** Expansive 2.5D Open Field: Live 2D Field Radar showing Hero (X,Z), Roads, Landmarks, Chests, Spirits & Wildlife */
    _drawOverworldHorizonBar(ctx, combat) {
      const stageW = combat.stageWidth || 2400;
      const stageH = combat.stageHeight || 1440;
      const boxW = 148;
      const boxH = 82;
      const bx = Math.round((this.w - boxW) / 2);
      const by = 12;
      const pad = 10;
      const innerW = boxW - pad * 2;
      const innerH = boxH - pad * 2 - 10;
      const mapX = (wx) => bx + pad + Math.max(0, Math.min(1, wx / stageW)) * innerW;
      const mapY = (wz) => by + 16 + Math.max(0, Math.min(1, wz / stageH)) * innerH;
      const exits = combat.roomExits || {};

      ctx.save();
      ctx.fillStyle = 'rgba(34, 24, 16, 0.84)';
      ctx.strokeStyle = '#d9a441';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(bx, by, boxW, boxH, 9);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#ffe8a3';
      ctx.font = 'bold 8px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('🧭 OPEN FIELD RADAR', bx + boxW / 2, by + 11);

      // Roads to active N/S/E/W exits
      const mx = mapX(stageW / 2);
      const my = mapY(stageH / 2);
      ctx.strokeStyle = 'rgba(232, 196, 116, 0.55)';
      ctx.lineWidth = 2.5;
      if (exits.west)  { ctx.beginPath(); ctx.moveTo(bx + pad, my); ctx.lineTo(mx, my); ctx.stroke(); }
      if (exits.east)  { ctx.beginPath(); ctx.moveTo(mx, my); ctx.lineTo(bx + boxW - pad, my); ctx.stroke(); }
      if (exits.north) { ctx.beginPath(); ctx.moveTo(mx, by + 16); ctx.lineTo(mx, my); ctx.stroke(); }
      if (exits.south) { ctx.beginPath(); ctx.moveTo(mx, my); ctx.lineTo(mx, by + boxH - 6); ctx.stroke(); }

      // Treasure chest & Mana Spirit pips
      for (const ch of combat.treasureChests || []) {
        ctx.fillStyle = '#ffd43b';
        ctx.fillRect(mapX(ch.x) - 2.5, mapY(ch.z) - 2.5, 5, 5);
      }
      if (combat.manaSpirit && !combat.manaSpirit.charmed) {
        ctx.fillStyle = '#a5f3fc';
        ctx.beginPath(); ctx.arc(mapX(combat.manaSpirit.x), mapY(combat.manaSpirit.z), 2.8, 0, Math.PI * 2); ctx.fill();
      }
      // Roaming wildlife pips
      ctx.fillStyle = '#ff6b6b';
      for (const e of combat.enemies || []) {
        if (e.hp <= 0) continue;
        ctx.beginPath(); ctx.arc(mapX(e.x), mapY(e.z), 2.2, 0, Math.PI * 2); ctx.fill();
      }
      // Center landmark (Dungeon Gate / Home / Campfire)
      const pt = combat.interactPortal;
      if (pt) {
        ctx.fillStyle = pt.unlocked ? (pt.color || '#ffe066') : '#9aa0a6';
        ctx.beginPath(); ctx.arc(mapX(pt.x), mapY(pt.z), 4.2, 0, Math.PI * 2); ctx.fill();
      }
      // Hero pulsing dot
      const hx = mapX(combat.player.x || 0);
      const hy = mapY(combat.player.z || 0);
      ctx.fillStyle = '#72efdd';
      ctx.strokeStyle = '#1f140c';
      ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.arc(hx, hy, 4.4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.restore();
    }

    /** Colossal 2.5D Continent: Local 11x11 Neighborhood Minimap (Bottom-Right) */
    _drawOverworldMinimap(ctx, combat) {
      const mm = combat.overworldMinimap;
      if (!mm || !Array.isArray(mm.nodes)) return;
      const boxW = 180;
      const boxH = 142;
      const mx = this.w - boxW - 14;
      const my = this.h - boxH - 12;
      const cx = mx + boxW / 2;
      const cy = my + boxH / 2 + 7;
      const stepX = 14.2;
      const stepY = 10.6;

      ctx.save();
      ctx.fillStyle = 'rgba(34, 24, 16, 0.86)';
      ctx.strokeStyle = '#e8c474';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.roundRect(mx, my, boxW, boxH, 10);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#ffe8a3';
      ctx.font = 'bold 8.5px sans-serif';
      ctx.fillText('🗺 WORLD 11×11 [M]', mx + 8, my + 13);

      // Roads
      for (const ed of mm.edges || []) {
        ctx.strokeStyle = ed.unlocked ? 'rgba(232, 196, 116, 0.72)' : 'rgba(150, 140, 128, 0.35)';
        ctx.lineWidth = ed.unlocked ? 1.5 : 1.0;
        ctx.beginPath();
        ctx.moveTo(cx + ed.x1 * stepX, cy + ed.y1 * stepY);
        ctx.lineTo(cx + ed.x2 * stepX, cy + ed.y2 * stepY);
        ctx.stroke();
      }

      // Nodes
      for (const n of mm.nodes) {
        const nx = cx + n.dx * stepX;
        const ny = cy + n.dy * stepY;
        const r = n.isCurrent ? 5.2 : n.kind === 'hub' || n.kind === 'final_monument' || n.kind === 'waygate' ? 4.8 : n.kind === 'land' || n.kind === 'boss_altar' || n.kind === 'outpost' ? 4.0 : n.kind === 'obelisk' || n.kind === 'vista' ? 3.5 : 2.3;
        ctx.fillStyle = n.isCurrent
          ? '#ffe066'
          : n.kind === 'hub'
            ? '#f8d97c'
            : n.kind === 'final_monument'
              ? '#ffd43b'
              : n.kind === 'boss_altar'
                ? '#ff6b35'
                : n.kind === 'waygate'
                  ? '#b197fc'
                  : n.kind === 'outpost'
                    ? '#f4a261'
                    : n.kind === 'vista'
                      ? '#4cc9f0'
                      : n.kind === 'obelisk'
                        ? '#72efdd'
                        : n.kind === 'land'
                          ? (n.gateOpen ? (n.cleared ? '#6ad191' : n.color) : '#7c756c')
                          : (n.visited ? '#fff5dc' : n.walkable ? '#b5a58a' : '#5e564e');
        ctx.strokeStyle = n.isCurrent ? '#ff595e' : '#24180e';
        ctx.lineWidth = n.isCurrent ? 2 : 1;
        ctx.beginPath();
        ctx.arc(nx, ny, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        if (n.hasQuest) {
          ctx.fillStyle = '#ff4d4d';
          ctx.beginPath();
          ctx.arc(nx + 5, ny - 5, 3, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.restore();
    }

    /** Milestone 2: Surface Dominant 8-Spirit Mana & Distance Level visually on Overworld Grid Tiles */
    static applyOverworldManaVisual(cell, tile) {
      if (!cell || !tile || !tile.modifiers) return;
      const schemas = root.LOM && root.LOM.Schemas;
      const spMeta = schemas && schemas.MANA_SPIRIT_META && schemas.MANA_SPIRIT_META[tile.modifiers.dominantSpirit];
      if (!spMeta || (tile.modifiers.totalSpiritMana || 0) <= 0) return;
      cell.style.setProperty('--spirit-col', spMeta.color);
      if (tile.artifactId && tile.artifactId !== 'mailbox') {
        const lv = tile.modifiers.enemyLevel || 1;
        const badge = document.createElement('span');
        badge.className = 'cell-spirit-pip';
        badge.title = `Dominant Spirit: ${spMeta.name} · Enemy Lv.${lv} (Dist ${tile.modifiers.distanceFromHome || 0})`;
        badge.style.borderColor = spMeta.color;
        badge.textContent = `${spMeta.icon}Lv${lv}`;
        cell.appendChild(badge);
      }
    }

    /** Step 30: 2.5D Nearest-Target Ground Lock & Z-Plane Alignment Reticle */
    _drawTargetReticle(ctx, combat) {
      const target = combat.getNearestEnemy ? combat.getNearestEnemy() : null;
      if (!target) return;
      const zTol = (root.LOM && root.LOM.CombatTuning && root.LOM.CombatTuning.COMBAT_TUNING.zLaneTolerance)
        || (root.LOM && root.LOM.Schemas && root.LOM.Schemas.COMBAT_TUNING && root.LOM.Schemas.COMBAT_TUNING.zLaneTolerance)
        || 26;
      const zAligned = Math.abs(target.z - combat.player.z) <= zTol;
      const t = combat.time || 0;
      const pulse = 1 + Math.sin(t * 7.5) * 0.06;
      const tRad = Number.isFinite(target.radius) && target.radius > 0 ? target.radius : (target.isBoss ? 38 : 24);
      const rx = (tRad + 12) * pulse;
      const rz = (tRad * 0.40 + 4.5) * pulse;
      const ringCol = zAligned ? '#72efdd' : '#ffe066';
      ctx.save();
      // 1. Rotating Legend of Mana Brass-and-Starlight Astrolabe Outer Ring
      ctx.globalAlpha = zAligned ? 0.86 : 0.56;
      ctx.strokeStyle = ringCol;
      ctx.lineWidth = zAligned ? 2.4 : 1.6;
      ctx.setLineDash([9, 5]);
      ctx.lineDashOffset = -t * 24;
      ctx.beginPath();
      ctx.ellipse(target.x, target.z + 2, rx, rz, 0, 0, Math.PI * 2);
      ctx.stroke();
      // 2. Counter-rotating Inner Starlight Ring
      ctx.lineDashOffset = t * 18;
      ctx.lineWidth = 1.2;
      ctx.globalAlpha = zAligned ? 0.62 : 0.36;
      ctx.beginPath();
      ctx.ellipse(target.x, target.z + 2, rx * 0.78, rz * 0.78, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      // 3. 4 Orbiting Diamond Astrolabe Markers around the target ring
      for (let i = 0; i < 4; i++) {
        const a = t * (zAligned ? 1.8 : 1.0) + (i * Math.PI) / 2;
        const mx = target.x + Math.cos(a) * rx;
        const my = target.z + 2 + Math.sin(a) * rz;
        ctx.globalAlpha = zAligned ? 0.95 : 0.65;
        ctx.fillStyle = i % 2 === 0 ? '#ffffff' : ringCol;
        ctx.beginPath();
        ctx.moveTo(mx, my - 3.6); ctx.lineTo(mx + 3.6, my); ctx.lineTo(mx, my + 3.6); ctx.lineTo(mx - 3.6, my);
        ctx.closePath();
        ctx.fill();
      }
      if (Math.abs(target.x - combat.player.x) <= 190) {
        // Subtle ground-lane guide ticks beside the Hero's shadow to mirror Z-alignment
        ctx.globalAlpha = zAligned ? 0.92 : 0.45;
        ctx.fillStyle = ringCol;
        ctx.fillRect(combat.player.x - 24, combat.player.z + 1, 6, 2.2);
        ctx.fillRect(combat.player.x + 18, combat.player.z + 1, 6, 2.2);
      }
      ctx.restore();
    }
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { WatercolorRenderer };
  } else {
    root.LOM = root.LOM || {};
    root.LOM.WatercolorRenderer = WatercolorRenderer;
  }
})(typeof window !== 'undefined' ? window : globalThis);
