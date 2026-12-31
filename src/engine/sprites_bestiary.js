/**
 * Fa'Diel Chronicles — Complete Bestiary & Boss Painterly Sprite Engine (SpritesBestiary)
 * Gives EVERY expansion, epilogue, and chronicle enemy (33 regular mobs) and boss (17 bosses)
 * a bespoke, articulated Legend of Mana–inspired hand-inked 2.5D model with fluid animation
 * (breathing, limb/wing/tentacle/tail cycles, windup telegraph charge, lunge smear & recoil).
 * Combined with the 16 base rigs in SpritesLoM, achieves 65/65 enemies and 20/20 bosses unique!
 */
(function (root) {
  const INK = '#2a1c14';

  function vGrad(ctx, x0, y0, x1, y1, c0, c1, c2) {
    const g = ctx.createLinearGradient(x0, y0, x1, y1);
    g.addColorStop(0, c0);
    if (c2) {
      g.addColorStop(0.55, c1);
      g.addColorStop(1, c2);
    } else {
      g.addColorStop(1, c1);
    }
    return g;
  }

  function rGrad(ctx, x0, y0, r0, x1, y1, r1, c0, c1, c2) {
    const g = ctx.createRadialGradient(x0, y0, r0, x1, y1, r1);
    g.addColorStop(0, c0);
    if (c2) {
      g.addColorStop(0.6, c1);
      g.addColorStop(1, c2);
    } else {
      g.addColorStop(1, c1);
    }
    return g;
  }

  function drawEye(ctx, x, y, rX, rY, irisCol, fierce, blink) {
    ctx.save();
    ctx.translate(x, y);
    if (blink) {
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(-rX, 0);
      ctx.quadraticCurveTo(0, rY * 0.5, rX, 0);
      ctx.stroke();
      ctx.restore();
      return;
    }
    ctx.fillStyle = '#fffdf8';
    ctx.beginPath();
    ctx.ellipse(0, 0, rX, rY, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = irisCol || '#ffe066';
    ctx.beginPath();
    ctx.ellipse(0.4, 0.2, rX * 0.76, rY * 0.82, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#1b1412';
    ctx.beginPath();
    ctx.ellipse(0.5, -0.2, rX * 0.42, rY * 0.46, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(-rX * 0.28, -rY * 0.32, Math.max(0.9, rX * 0.3), 0, Math.PI * 2);
    ctx.fill();
    if (fierce) {
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2.0;
      ctx.beginPath();
      ctx.moveTo(-rX * 1.15, -rY * 0.95);
      ctx.lineTo(rX * 1.05, -rY * 0.3);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawBossAura(ctx, t, y, r, innerCol, outerCol, phase) {
    ctx.save();
    ctx.globalAlpha = (phase >= 2 ? 0.34 : 0.22) + Math.sin(t * 6) * 0.08;
    ctx.fillStyle = rGrad(ctx, 0, y, 8, 0, y, r, innerCol, outerCol, 'rgba(255,255,255,0)');
    ctx.beginPath();
    ctx.arc(0, y, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawLungeSmear(ctx, color, x, y, r) {
    ctx.save();
    ctx.globalAlpha = 0.65;
    ctx.strokeStyle = color || '#ffe066';
    ctx.lineWidth = 7;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(x, y, r, -0.95, 0.85);
    ctx.stroke();
    ctx.strokeStyle = '#fffef2';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(x, y, r + 2, -0.82, 0.72);
    ctx.stroke();
    ctx.restore();
  }

  function drawWindupCharge(ctx, t, x, y, color, radius) {
    ctx.save();
    const p = 0.75 + Math.sin(t * 26) * 0.25;
    ctx.globalAlpha = 0.7 * p;
    ctx.fillStyle = rGrad(ctx, x, y, 1, x, y, radius * p, '#ffffff', color || '#ff6b6b', 'rgba(255,255,255,0)');
    ctx.beginPath();
    ctx.arc(x, y, radius * p, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawGear(ctx, x, y, outerR, teeth, angle, fill, stroke) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.fillStyle = fill;
    ctx.strokeStyle = stroke || INK;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    const innerR = outerR * 0.78;
    for (let i = 0; i < teeth * 2; i++) {
      const a = (i * Math.PI) / teeth;
      const rr = i % 2 === 0 ? outerR : innerR;
      const px = Math.cos(a) * rr;
      const py = Math.sin(a) * rr;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#241a15';
    ctx.beginPath();
    ctx.arc(0, 0, outerR * 0.34, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  // ==================== 17 UNIQUE EXPANSION & CHRONICLE BOSS RIGS ====================

  function _drawBossCrystalWyrm(ctx, e, t, isHit, isWindup, isLunge) {
    const hover = Math.sin(t * 3.8) * 5;
    const wave = Math.sin(t * 5.2);
    ctx.save();
    ctx.translate(0, hover);
    drawBossAura(ctx, t, -52, 68, '#ffffff', e.color || '#72efdd', e.phase);
    ctx.strokeStyle = '#1b3842';
    ctx.lineWidth = 2.2;

    // Serpentine articulated crystal wyrm segments (tail to torso)
    for (let i = 5; i >= 0; i--) {
      const sx = -i * 11 - Math.sin(t * 5 + i * 0.7) * 4;
      const sy = -22 - Math.cos(t * 4 + i * 0.65) * 9 - (5 - i) * 4.5;
      const sr = 10 + (5 - i) * 2.8;
      ctx.fillStyle = isHit ? '#ffffff' : vGrad(ctx, sx - sr, sy - sr, sx + sr, sy + sr, '#d8fffb', e.color || '#72efdd', '#2b7a8c');
      ctx.beginPath();
      ctx.ellipse(sx, sy, sr, sr * 0.86, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Jagged dorsal crystal spire on each segment
      ctx.fillStyle = i % 2 === 0 ? (e.accent || '#ffe066') : '#b8fff9';
      ctx.beginPath();
      ctx.moveTo(sx - 5, sy - sr * 0.65);
      ctx.lineTo(sx - 1, sy - sr * 1.45);
      ctx.lineTo(sx + 5, sy - sr * 0.65);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }

    // Sweeping crystal-membrane wing
    const flap = Math.sin(t * 6.2) * 16;
    ctx.fillStyle = 'rgba(114, 239, 221, 0.72)';
    ctx.beginPath();
    ctx.moveTo(-4, -52);
    ctx.quadraticCurveTo(-40, -108 - flap, -64, -48 - flap * 0.4);
    ctx.lineTo(-14, -36);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Faceted crystal dragon head + golden crown horns
    ctx.fillStyle = isHit ? '#ffffff' : vGrad(ctx, 2, -88, 34, -56, '#ffffff', '#72efdd', '#338fa3');
    ctx.beginPath();
    ctx.moveTo(2, -74);
    ctx.lineTo(18, -88);
    ctx.lineTo(36, -74);
    ctx.lineTo(28, -58);
    ctx.lineTo(6, -60);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = e.accent || '#ffe066';
    ctx.beginPath();
    ctx.moveTo(10, -84);
    ctx.lineTo(-4, -108);
    ctx.lineTo(18, -86);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    drawEye(ctx, 22, -74, 3.8, 4.2, '#ffe066', true, false);

    // Orbiting prism shards
    for (let k = 0; k < 4; k++) {
      const a = t * 3.2 + (k * Math.PI) / 2;
      const px = Math.cos(a) * 44;
      const py = -52 + Math.sin(a) * 18;
      ctx.fillStyle = k % 2 === 0 ? '#ffe066' : '#a8fff5';
      ctx.beginPath();
      ctx.moveTo(px, py - 9);
      ctx.lineTo(px + 5, py);
      ctx.lineTo(px, py + 9);
      ctx.lineTo(px - 5, py);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }
    if (isWindup) drawWindupCharge(ctx, t, 36, -66, '#72efdd', 18);
    if (isLunge) drawLungeSmear(ctx, '#72efdd', 24, -64, 34);
    ctx.restore();
  }

  function _drawBossFlameAbbot(ctx, e, t, isHit, isWindup, isLunge) {
    const hover = Math.sin(t * 4.2) * 4;
    const robeWave = Math.sin(t * 6.5) * 5;
    ctx.save();
    ctx.translate(0, hover);
    drawBossAura(ctx, t, -54, 62, '#ffe066', '#ff5722', e.phase);
    ctx.strokeStyle = '#33120b';
    ctx.lineWidth = 2.2;

    // Blazing solar halo ring behind miter
    ctx.save();
    ctx.translate(0, -82);
    ctx.rotate(t * 1.4);
    ctx.strokeStyle = '#ffd166';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(0, 0, 24, 0, Math.PI * 2);
    ctx.stroke();
    for (let r = 0; r < 8; r++) {
      const a = (r * Math.PI) / 4;
      ctx.fillStyle = '#ff6b35';
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * 23, Math.sin(a) * 23);
      ctx.lineTo(Math.cos(a + 0.16) * 32, Math.sin(a + 0.16) * 32);
      ctx.lineTo(Math.cos(a - 0.16) * 32, Math.sin(a - 0.16) * 32);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();

    // Flowing crimson & gold bishop vestments
    ctx.fillStyle = isHit ? '#ffffff' : vGrad(ctx, -26, -70, 26, 0, '#ff7b47', '#c92a2a', '#5c1111');
    ctx.beginPath();
    ctx.moveTo(-18, -68);
    ctx.lineTo(18, -68);
    ctx.lineTo(28 + robeWave * 0.4, -4);
    ctx.quadraticCurveTo(0, 4, -28 + robeWave * 0.4, -4);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Gold ecclesiastical stole
    ctx.fillStyle = '#ffd166';
    ctx.fillRect(-6, -66, 12, 60);
    ctx.strokeRect(-6, -66, 12, 60);

    // Tall Crimson Abbot Miter & bearded ember face
    ctx.fillStyle = '#2b1310';
    ctx.beginPath();
    ctx.arc(0, -76, 13, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    drawEye(ctx, 5, -76, 3.0, 3.2, '#ffe066', true, false);
    drawEye(ctx, -3, -76, 2.5, 2.8, '#ffe066', true, false);
    ctx.fillStyle = '#ff6b35';
    ctx.beginPath();
    ctx.moveTo(-14, -84);
    ctx.lineTo(0, -110);
    ctx.lineTo(14, -84);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#ffd166';
    ctx.fillRect(-14, -87, 28, 5);

    // Molten Flame Crozier Staff
    ctx.save();
    ctx.translate(22, -46);
    ctx.rotate(isWindup ? -0.9 : isLunge ? 0.65 : -0.15 + Math.sin(t * 4) * 0.06);
    ctx.strokeStyle = '#ffd166';
    ctx.lineWidth = 4.5;
    ctx.beginPath();
    ctx.moveTo(0, 42);
    ctx.lineTo(0, -34);
    ctx.arc(9, -34, 9, Math.PI, Math.PI * 2.4);
    ctx.stroke();
    // Blazing ember orb inside crozier
    const fp = 9 + Math.sin(t * 14) * 2.2;
    ctx.fillStyle = rGrad(ctx, 9, -34, 1, 9, -34, fp, '#ffffff', '#ffe066', '#ff4500');
    ctx.beginPath();
    ctx.arc(9, -34, fp, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    if (isWindup) drawWindupCharge(ctx, t, 28, -74, '#ff6b35', 22);
    if (isLunge) drawLungeSmear(ctx, '#ff6b35', 20, -48, 38);
    ctx.restore();
  }

  function _drawBossDreadMalakor(ctx, e, t, isHit, isWindup, isLunge) {
    const hover = Math.sin(t * 3.5) * 6;
    const cloak = Math.sin(t * 6) * 8;
    ctx.save();
    ctx.translate(0, hover);
    drawBossAura(ctx, t, -54, 68, '#ff6b8b', '#5a189a', e.phase);
    ctx.strokeStyle = '#180c24';
    ctx.lineWidth = 2.3;

    // Tattered void-shroud mantle
    ctx.fillStyle = isHit ? '#ffffff' : vGrad(ctx, -28, -74, 28, 2, '#5a189a', '#240046', '#10002b');
    ctx.beginPath();
    ctx.moveTo(-22, -72);
    ctx.lineTo(22, -72);
    ctx.lineTo(32 + cloak * 0.4, -2);
    ctx.lineTo(14, -14);
    ctx.lineTo(0, 2);
    ctx.lineTo(-16, -12);
    ctx.lineTo(-34 + cloak * 0.6, -2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Glowing spectral ribcage sigil
    ctx.strokeStyle = '#ff6b8b';
    ctx.lineWidth = 2.2;
    for (let r = 0; r < 3; r++) {
      ctx.beginPath();
      ctx.moveTo(-10, -56 + r * 8);
      ctx.quadraticCurveTo(0, -52 + r * 8, 10, -56 + r * 8);
      ctx.stroke();
    }

    // Horned Dread Crown & Shadow Hood
    ctx.strokeStyle = '#180c24';
    ctx.fillStyle = '#1a0a2e';
    ctx.beginPath();
    ctx.arc(0, -80, 16, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#d0bfff';
    for (const dir of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(dir * 10, -90);
      ctx.quadraticCurveTo(dir * 28, -110, dir * 18, -116);
      ctx.lineTo(dir * 5, -92);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }
    ctx.fillStyle = '#ff4d6d';
    ctx.beginPath();
    ctx.arc(6, -80, 3.2, 0, Math.PI * 2);
    ctx.arc(-3, -80, 2.8, 0, Math.PI * 2);
    ctx.fill();

    // Orbiting chained soul lanterns
    for (let s = 0; s < 2; s++) {
      const a = t * 2.8 + s * Math.PI;
      const lx = Math.cos(a) * 38;
      const ly = -54 + Math.sin(a) * 14;
      ctx.fillStyle = '#72efdd';
      ctx.beginPath();
      ctx.arc(lx, ly, 5.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }

    // Colossal Soul-Reaper Scythe
    ctx.save();
    ctx.translate(22, -48);
    ctx.rotate(isWindup ? -1.75 : isLunge ? 0.6 : -0.35);
    ctx.strokeStyle = '#5c4b6e';
    ctx.lineWidth = 4.5;
    ctx.beginPath();
    ctx.moveTo(-8, 42);
    ctx.lineTo(14, -46);
    ctx.stroke();
    ctx.fillStyle = vGrad(ctx, 14, -46, -24, -20, '#ffffff', '#ff6b8b', '#7b2cbf');
    ctx.strokeStyle = '#180c24';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(14, -46);
    ctx.quadraticCurveTo(44, -44, 52, -16);
    ctx.quadraticCurveTo(34, -30, 10, -34);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
    if (isWindup) drawWindupCharge(ctx, t, 30, -70, '#ff6b8b', 20);
    if (isLunge) drawLungeSmear(ctx, '#c77dff', 22, -46, 42);
    ctx.restore();
  }

  function _drawBossMirrorNoir(ctx, e, t, isHit, isWindup, isLunge) {
    const hover = Math.sin(t * 4.4) * 5;
    ctx.save();
    ctx.translate(0, hover);
    drawBossAura(ctx, t, -50, 60, '#9be0ff', '#5e548e', e.phase);
    ctx.strokeStyle = '#1d1833';
    ctx.lineWidth = 2.1;

    // Two flanking hovering gilded arcane mirrors
    for (const dir of [-1, 1]) {
      const mx = dir * 36;
      const my = -54 + Math.sin(t * 4 + dir) * 6;
      ctx.save();
      ctx.translate(mx, my);
      ctx.rotate(dir * 0.14);
      ctx.fillStyle = vGrad(ctx, -10, -20, 10, 20, '#ffffff', '#9be0ff', '#5e548e');
      ctx.strokeStyle = '#ffd166';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.ellipse(0, 0, 10, 19, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Diagonal glass glint
      ctx.strokeStyle = 'rgba(255,255,255,0.85)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-5, -10);
      ctx.lineTo(5, 4);
      ctx.stroke();
      ctx.restore();
    }

    // Aristocratic twilight swallowtail coat
    ctx.fillStyle = isHit ? '#ffffff' : vGrad(ctx, -20, -66, 20, -4, '#7a6eb5', '#3d346b', '#1f183b');
    ctx.beginPath();
    ctx.moveTo(-16, -64);
    ctx.lineTo(16, -64);
    ctx.lineTo(22, -4);
    ctx.lineTo(4, -18);
    ctx.lineTo(-4, -18);
    ctx.lineTo(-24, -4);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Silver lace cravat
    ctx.fillStyle = '#e6f5ff';
    ctx.beginPath();
    ctx.moveTo(-5, -64);
    ctx.lineTo(5, -64);
    ctx.lineTo(0, -46);
    ctx.closePath();
    ctx.fill();

    // Porcelain Mirror Mask & Top-Hat Crest
    ctx.fillStyle = '#f8f9fa';
    ctx.beginPath();
    ctx.ellipse(0, -76, 13, 14, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#241b42';
    ctx.beginPath();
    ctx.arc(-4, -76, 12.5, Math.PI * 0.5, Math.PI * 1.5);
    ctx.fill();
    ctx.fillStyle = '#9be0ff';
    ctx.beginPath();
    ctx.arc(5, -77, 2.8, 0, Math.PI * 2);
    ctx.fill();

    // Glass Mirror Rapier
    ctx.save();
    ctx.translate(18, -46);
    ctx.rotate(isWindup ? -1.4 : isLunge ? 0.15 : -0.35);
    ctx.fillStyle = '#ffd166';
    ctx.beginPath();
    ctx.arc(0, 0, 5.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#d4f5ff';
    ctx.beginPath();
    ctx.moveTo(4, -3);
    ctx.lineTo(52, 0);
    ctx.lineTo(4, 3);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
    if (isLunge) drawLungeSmear(ctx, '#9be0ff', 24, -46, 36);
    ctx.restore();
  }

  function _drawBossSeraphina(ctx, e, t, isHit, isWindup, isLunge) {
    const hover = Math.sin(t * 3.2) * 7;
    const flap = Math.sin(t * 5.6) * 10;
    ctx.save();
    ctx.translate(0, hover);
    drawBossAura(ctx, t, -58, 76, '#ffffff', '#ffe066', e.phase);

    // Rotating golden astrolabe Mana rings
    ctx.save();
    ctx.translate(0, -64);
    ctx.strokeStyle = 'rgba(255, 224, 102, 0.85)';
    ctx.lineWidth = 2.4;
    ctx.rotate(t * 0.9);
    ctx.beginPath();
    ctx.ellipse(0, 0, 50, 22, 0.3, 0, Math.PI * 2);
    ctx.stroke();
    ctx.rotate(-t * 1.8);
    ctx.strokeStyle = 'rgba(199, 125, 255, 0.82)';
    ctx.beginPath();
    ctx.ellipse(0, 0, 46, 18, -0.4, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    // 6 Luminous Seraph Wings (3 pairs)
    ctx.strokeStyle = '#5c4218';
    ctx.lineWidth = 1.8;
    for (const [wy, len, angBase] of [[-70, 52, -0.45], [-56, 44, -0.1], [-42, 34, 0.3]]) {
      for (const dir of [-1, 1]) {
        ctx.save();
        ctx.translate(dir * 8, wy);
        ctx.rotate(dir * (angBase + flap * 0.015));
        ctx.fillStyle = vGrad(ctx, 0, -10, dir * len, 8, '#ffffff', '#fff3bf', '#c77dff');
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.quadraticCurveTo(dir * len * 0.6, -16, dir * len, -4);
        ctx.quadraticCurveTo(dir * len * 0.55, 10, 0, 6);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }
    }

    // Flowing Celestial Gown
    ctx.fillStyle = isHit ? '#ffffff' : vGrad(ctx, -18, -68, 18, -2, '#fffef5', '#ffe066', '#b197fc');
    ctx.beginPath();
    ctx.moveTo(-14, -66);
    ctx.lineTo(14, -66);
    ctx.lineTo(24, -4);
    ctx.quadraticCurveTo(0, 4, -24, -4);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Seraphic Head + Crown + Radiant Sun-Spear
    ctx.fillStyle = '#fff0de';
    ctx.beginPath();
    ctx.arc(0, -80, 12.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    drawEye(ctx, 5, -80, 2.8, 3.2, '#7c53c2', isWindup, false);
    drawEye(ctx, -3, -80, 2.4, 2.8, '#7c53c2', isWindup, false);
    ctx.strokeStyle = '#ffe066';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(0, -98, 16, 4.5, 0, 0, Math.PI * 2);
    ctx.stroke();

    ctx.save();
    ctx.translate(20, -54);
    ctx.rotate(isWindup ? -1.1 : isLunge ? 0.2 : -0.35);
    ctx.strokeStyle = '#ffe066';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(-14, 26);
    ctx.lineTo(44, -26);
    ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.moveTo(40, -29);
    ctx.lineTo(58, -38);
    ctx.lineTo(46, -21);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
    if (isLunge) drawLungeSmear(ctx, '#ffe066', 24, -56, 42);
    ctx.restore();
  }

  function _drawBossChronoSphinx(ctx, e, t, isHit, isWindup, isLunge) {
    const flap = Math.sin(t * 5.2) * 14;
    const stride = Math.sin(e.animPhase) * 5;
    ctx.save();
    drawBossAura(ctx, t, -48, 66, '#ffe66d', '#b5838d', e.phase);
    ctx.strokeStyle = '#3b242c';
    ctx.lineWidth = 2.2;

    // Spinning brass clockwork sun-halo behind head
    drawGear(ctx, 10, -72, 26, 12, t * 0.8, 'rgba(255, 230, 109, 0.72)', '#6b4714');

    // Sweeping golden sphinx wings
    ctx.fillStyle = vGrad(ctx, -10, -86, -60, -24, '#fff5cc', '#e8b931', '#a66b38');
    ctx.beginPath();
    ctx.moveTo(-8, -46);
    ctx.quadraticCurveTo(-44, -96 - flap, -62, -38 - flap * 0.4);
    ctx.lineTo(-14, -28);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Muscular crouched lion body & paws
    ctx.fillStyle = isHit ? '#ffffff' : vGrad(ctx, -34, -52, 24, -8, '#e6b89c', '#b5838d', '#6d4c5c');
    ctx.beginPath();
    ctx.ellipse(-8, -28, 30, 19, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // Articulated lion forepaws
    for (const [px, sy] of [[14, stride * 0.5], [26, -stride * 0.5]]) {
      ctx.fillStyle = '#d4a373';
      ctx.beginPath();
      ctx.roundRect(px - 6, -24 + sy, 12, 24, 5);
      ctx.fill();
      ctx.stroke();
    }
    // Hourglass chest core
    ctx.fillStyle = '#72efdd';
    ctx.beginPath();
    ctx.moveTo(6, -42);
    ctx.lineTo(18, -42);
    ctx.lineTo(12, -33);
    ctx.lineTo(18, -24);
    ctx.lineTo(6, -24);
    ctx.lineTo(12, -33);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Nemes Pharaoh Headdress & Regal Sphinx Head
    ctx.fillStyle = '#2b4570';
    ctx.beginPath();
    ctx.moveTo(-2, -84);
    ctx.lineTo(26, -84);
    ctx.lineTo(32, -52);
    ctx.lineTo(-6, -52);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = '#ffe66d';
    ctx.lineWidth = 2.4;
    for (let ny = -78; ny <= -58; ny += 6) {
      ctx.beginPath();
      ctx.moveTo(-2, ny);
      ctx.lineTo(28, ny);
      ctx.stroke();
    }
    ctx.strokeStyle = '#3b242c';
    ctx.fillStyle = '#f4d3a1';
    ctx.beginPath();
    ctx.arc(14, -70, 13, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    drawEye(ctx, 20, -71, 3.2, 3.4, '#48e5e0', true, false);
    if (isWindup) drawWindupCharge(ctx, t, 12, -33, '#ffe66d', 20);
    if (isLunge) drawLungeSmear(ctx, '#ffe66d', 28, -32, 36);
    ctx.restore();
  }

  function _drawBossKraken(ctx, e, t, isHit, isWindup, isLunge) {
    const bob = Math.sin(t * 3.6) * 5;
    ctx.save();
    ctx.translate(0, bob);
    drawBossAura(ctx, t, -48, 68, '#48cae4', '#1d3557', e.phase);
    ctx.strokeStyle = '#0d1b2a';
    ctx.lineWidth = 2.2;

    // 6 Independently Undulating Kraken Tentacles!
    for (let i = 0; i < 6; i++) {
      const baseX = -32 + i * 13;
      const w1 = Math.sin(t * 5.2 + i * 1.1) * 14;
      const w2 = Math.cos(t * 4.4 + i * 0.9) * 12;
      ctx.strokeStyle = isHit ? '#ffffff' : i % 2 === 0 ? '#1d3557' : '#2b507d';
      ctx.lineWidth = 8.5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(baseX, -28);
      ctx.quadraticCurveTo(baseX + w1, -10, baseX + w2 * 1.4, 2);
      ctx.stroke();
      // Bioluminescent cyan suckers
      ctx.fillStyle = '#48cae4';
      ctx.beginPath();
      ctx.arc(baseX + w1 * 0.6, -15, 2.5, 0, Math.PI * 2);
      ctx.arc(baseX + w2, -5, 2.2, 0, Math.PI * 2);
      ctx.fill();
    }

    // Bulbous Armored Abyssal Kraken Mantle & Fin Flaps
    ctx.strokeStyle = '#0d1b2a';
    ctx.lineWidth = 2.4;
    ctx.fillStyle = isHit ? '#ffffff' : vGrad(ctx, -26, -98, 26, -24, '#48cae4', '#1d3557', '#0d1b2a');
    ctx.beginPath();
    ctx.moveTo(-26, -34);
    ctx.bezierCurveTo(-34, -76, -18, -104, 0, -104);
    ctx.bezierCurveTo(22, -104, 34, -74, 26, -34);
    ctx.quadraticCurveTo(0, -24, -26, -34);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Glowing bioluminescent spots
    ctx.fillStyle = '#90e0ef';
    for (const [sx, sy, sr] of [[-12, -74, 4], [10, -82, 3.5], [16, -62, 3]]) {
      ctx.beginPath();
      ctx.arc(sx, sy, sr, 0, Math.PI * 2);
      ctx.fill();
    }
    // Abyssal eyes + Coral Crown
    drawEye(ctx, 12, -46, 4.4, 4.8, '#ffe066', true, false);
    drawEye(ctx, -4, -46, 3.8, 4.2, '#ffe066', true, false);
    ctx.fillStyle = '#ff6b6b';
    ctx.beginPath();
    ctx.moveTo(-14, -96);
    ctx.lineTo(-18, -112);
    ctx.lineTo(-5, -102);
    ctx.lineTo(0, -116);
    ctx.lineTo(6, -102);
    ctx.lineTo(18, -112);
    ctx.lineTo(14, -96);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Coral Sea Trident held in forward tentacle
    ctx.save();
    ctx.translate(30, -34);
    ctx.rotate(isWindup ? -1.1 : isLunge ? 0.55 : -0.2);
    ctx.strokeStyle = '#ffd166';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(0, 26);
    ctx.lineTo(0, -40);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-11, -30);
    ctx.lineTo(-11, -46);
    ctx.moveTo(0, -36);
    ctx.lineTo(0, -52);
    ctx.moveTo(11, -30);
    ctx.lineTo(11, -46);
    ctx.moveTo(-11, -30);
    ctx.lineTo(11, -30);
    ctx.stroke();
    ctx.restore();
    if (isLunge) drawLungeSmear(ctx, '#48cae4', 28, -38, 40);
    ctx.restore();
  }

  function _drawBossEclipseNyx(ctx, e, t, isHit, isWindup, isLunge) {
    const hover = Math.sin(t * 3.4) * 6;
    ctx.save();
    ctx.translate(0, hover);
    drawBossAura(ctx, t, -56, 68, '#e0aaff', '#3c096c', e.phase);
    ctx.strokeStyle = '#180529';
    ctx.lineWidth = 2.1;

    // Giant Glowing Crescent Moon Throne behind Empress
    ctx.fillStyle = vGrad(ctx, -38, -94, 34, -18, '#ffe066', '#e0aaff', '#7b2cbf');
    ctx.beginPath();
    ctx.arc(-6, -54, 42, 0.45, Math.PI * 1.68);
    ctx.arc(8, -54, 32, Math.PI * 1.55, 0.55, true);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Starfield Midnight Gown
    ctx.fillStyle = isHit ? '#ffffff' : vGrad(ctx, -20, -68, 20, -2, '#7b2cbf', '#3c096c', '#10002b');
    ctx.beginPath();
    ctx.moveTo(-14, -64);
    ctx.lineTo(14, -64);
    ctx.lineTo(26, -4);
    ctx.quadraticCurveTo(0, 6, -26, -4);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Twinkling stars on gown
    ctx.fillStyle = '#fff9db';
    for (let st = 0; st < 5; st++) {
      ctx.beginPath();
      ctx.arc(-12 + st * 6, -16 - (st % 3) * 14, 1.8, 0, Math.PI * 2);
      ctx.fill();
    }

    // Head + Eclipsed Sun-Moon Crown
    ctx.fillStyle = '#f3e8ff';
    ctx.beginPath();
    ctx.arc(0, -78, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    drawEye(ctx, 5, -78, 2.8, 3.2, '#c77dff', true, false);
    drawEye(ctx, -3, -78, 2.4, 2.8, '#c77dff', true, false);
    // Eclipsed orb floating above crown
    ctx.fillStyle = '#10002b';
    ctx.strokeStyle = '#ffe066';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.arc(0, -104, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    if (isWindup) drawWindupCharge(ctx, t, 20, -56, '#e0aaff', 22);
    if (isLunge) drawLungeSmear(ctx, '#e0aaff', 20, -52, 40);
    ctx.restore();
  }

  function _drawBossManaRadiance(ctx, e, t, isHit, isWindup, isLunge) {
    const hover = Math.sin(t * 4) * 5;
    ctx.save();
    ctx.translate(0, hover);
    drawBossAura(ctx, t, -54, 72, '#ffffff', '#f59f00', e.phase);
    ctx.strokeStyle = '#4a2e08';
    ctx.lineWidth = 2.2;

    // Radiant Sunburst Feather Cape
    for (let r = 0; r < 9; r++) {
      const a = -Math.PI * 0.9 + (r * Math.PI * 0.8) / 8;
      const len = 46 + (r % 2) * 12 + Math.sin(t * 6 + r) * 4;
      ctx.fillStyle = r % 2 === 0 ? '#fff9db' : '#ffd43b';
      ctx.beginPath();
      ctx.moveTo(0, -54);
      ctx.lineTo(Math.cos(a) * len - 5, -54 + Math.sin(a) * len);
      ctx.lineTo(Math.cos(a) * len + 5, -54 + Math.sin(a) * len);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }

    // White-Gold Solar Plate Armor
    ctx.fillStyle = isHit ? '#ffffff' : vGrad(ctx, -20, -68, 20, -16, '#fff9db', '#f59f00', '#b36b00');
    ctx.beginPath();
    ctx.roundRect(-20, -66, 40, 48, 10);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(0, -46, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Solar Crown Helm
    ctx.fillStyle = '#fff9db';
    ctx.beginPath();
    ctx.arc(0, -80, 15, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#f59f00';
    ctx.fillRect(1, -83, 13, 5);

    // Twin Solar Sun-Blades
    ctx.save();
    ctx.translate(22, -46);
    ctx.rotate(isWindup ? -1.6 : isLunge ? 0.55 : -0.35);
    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = '#f59f00';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(0, -5);
    ctx.lineTo(54, -7);
    ctx.lineTo(66, 0);
    ctx.lineTo(54, 7);
    ctx.lineTo(0, 5);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
    if (isLunge) drawLungeSmear(ctx, '#ffe066', 24, -48, 42);
    ctx.restore();
  }

  function _drawBossGrandLich(ctx, e, t, isHit, isWindup, isLunge) {
    const hover = Math.sin(t * 3.8) * 6;
    ctx.save();
    ctx.translate(0, hover);
    drawBossAura(ctx, t, -54, 66, '#c77dff', '#2b0b3f', e.phase);
    ctx.strokeStyle = '#14051f';
    ctx.lineWidth = 2.2;

    // Floating Royal Necromancer Robes
    ctx.fillStyle = isHit ? '#ffffff' : vGrad(ctx, -22, -70, 22, -2, '#6a2c91', '#2b0b3f', '#12041c');
    ctx.beginPath();
    ctx.moveTo(-18, -68);
    ctx.lineTo(18, -68);
    ctx.lineTo(28, -4);
    ctx.lineTo(10, -14);
    ctx.lineTo(0, 0);
    ctx.lineTo(-10, -14);
    ctx.lineTo(-28, -4);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Pulsing violet phylactery heart
    const ph = 7 + Math.sin(t * 8) * 1.8;
    ctx.fillStyle = '#e0aaff';
    ctx.beginPath();
    ctx.arc(0, -46, ph, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Crowned Lich Skull Head
    ctx.fillStyle = '#ede6d6';
    ctx.beginPath();
    ctx.arc(0, -80, 14, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#14051f';
    ctx.beginPath();
    ctx.ellipse(5, -80, 3.6, 4.2, 0, 0, Math.PI * 2);
    ctx.ellipse(-3, -80, 3.0, 3.6, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#c77dff';
    ctx.beginPath();
    ctx.arc(5, -80, 1.8, 0, Math.PI * 2);
    ctx.arc(-3, -80, 1.5, 0, Math.PI * 2);
    ctx.fill();
    // Jagged iron-gold lich crown
    ctx.fillStyle = '#ffd166';
    ctx.beginPath();
    ctx.moveTo(-13, -90);
    ctx.lineTo(-16, -106);
    ctx.lineTo(-6, -96);
    ctx.lineTo(0, -110);
    ctx.lineTo(6, -96);
    ctx.lineTo(16, -106);
    ctx.lineTo(13, -90);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Orbiting open Grimoire Tome
    const bx = -32;
    const by = -56 + Math.sin(t * 5) * 6;
    ctx.fillStyle = '#fff3bf';
    ctx.strokeStyle = '#5c3419';
    ctx.beginPath();
    ctx.roundRect(bx - 10, by - 7, 20, 14, 2);
    ctx.fill();
    ctx.stroke();

    // Bone Arch-Staff
    ctx.save();
    ctx.translate(22, -46);
    ctx.rotate(isWindup ? -1.0 : -0.15);
    ctx.strokeStyle = '#e8dfd1';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(0, 42);
    ctx.lineTo(0, -38);
    ctx.stroke();
    ctx.fillStyle = '#c77dff';
    ctx.beginPath();
    ctx.arc(0, -44, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
    if (isWindup) drawWindupCharge(ctx, t, 22, -90, '#c77dff', 20);
    if (isLunge) drawLungeSmear(ctx, '#c77dff', 22, -52, 38);
    ctx.restore();
  }

  function _drawBossLeviathanScyla(ctx, e, t, isHit, isWindup, isLunge) {
    const wave = Math.sin(t * 5) * 7;
    ctx.save();
    drawBossAura(ctx, t, -52, 68, '#48cae4', '#023e8a', e.phase);
    ctx.strokeStyle = '#071d3d';
    ctx.lineWidth = 2.2;

    // Coiled Water-Serpent Tail Vortex Base
    ctx.fillStyle = isHit ? '#ffffff' : vGrad(ctx, -34, -36, 34, 4, '#48cae4', '#0077b6', '#023e8a');
    ctx.beginPath();
    ctx.ellipse(0, -14, 34, 15, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(wave * 0.4, -26, 24, 11, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Twin Sea-Serpent Shoulder Heads!
    for (const dir of [-1, 1]) {
      const sy = -62 + Math.sin(t * 6 + dir * 2) * 5;
      ctx.strokeStyle = '#0077b6';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(dir * 10, -46);
      ctx.quadraticCurveTo(dir * 32, -56, dir * 36, sy);
      ctx.stroke();
      ctx.fillStyle = '#48cae4';
      ctx.strokeStyle = '#071d3d';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.ellipse(dir * 38, sy, 9, 6, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }

    // Regal Sea-Empress Torso & Coral Tiara
    ctx.fillStyle = isHit ? '#ffffff' : vGrad(ctx, -15, -68, 15, -24, '#90e0ef', '#0077b6', '#023e8a');
    ctx.beginPath();
    ctx.roundRect(-15, -66, 30, 40, 8);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#d8f3ff';
    ctx.beginPath();
    ctx.arc(0, -78, 12.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    drawEye(ctx, 5, -78, 2.8, 3.2, '#00b4d8', true, false);
    ctx.fillStyle = '#ffd166';
    ctx.beginPath();
    ctx.moveTo(-12, -88);
    ctx.lineTo(0, -104);
    ctx.lineTo(12, -88);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Tidal Halberd
    ctx.save();
    ctx.translate(22, -46);
    ctx.rotate(isWindup ? -1.4 : isLunge ? 0.55 : -0.25);
    ctx.strokeStyle = '#90e0ef';
    ctx.lineWidth = 3.8;
    ctx.beginPath();
    ctx.moveTo(-6, 36);
    ctx.lineTo(10, -44);
    ctx.stroke();
    ctx.fillStyle = '#caf0f8';
    ctx.beginPath();
    ctx.moveTo(10, -44);
    ctx.quadraticCurveTo(32, -36, 26, -16);
    ctx.lineTo(6, -26);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
    if (isLunge) drawLungeSmear(ctx, '#48cae4', 24, -46, 40);
    ctx.restore();
  }

  function _drawBossSolarColossus(ctx, e, t, isHit, isWindup, isLunge) {
    const stride = Math.sin(e.animPhase) * 6;
    ctx.save();
    drawBossAura(ctx, t, -54, 72, '#ffd60a', '#bc3908', e.phase);
    ctx.strokeStyle = '#2b1005';
    ctx.lineWidth = 2.4;

    // Massive molten-bronze titan legs
    for (const [lx, sy] of [[-18, stride * 0.5], [10, -stride * 0.5]]) {
      ctx.fillStyle = '#6e2408';
      ctx.beginPath();
      ctx.roundRect(lx, -28 + sy, 16, 28, 4);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#ffd60a';
      ctx.fillRect(lx, -16 + sy, 16, 4);
    }

    // Colossal Armored Sun-Furnace Torso
    ctx.fillStyle = isHit ? '#ffffff' : vGrad(ctx, -30, -76, 30, -24, '#f48c06', '#bc3908', '#5c1904');
    ctx.beginPath();
    ctx.roundRect(-29, -76, 58, 52, 12);
    ctx.fill();
    ctx.stroke();
    // Blazing Solar Furnace Chest Core
    const coreR = 13 + Math.sin(t * 10) * 2;
    ctx.fillStyle = rGrad(ctx, 2, -50, 2, 2, -50, coreR, '#ffffff', '#ffd60a', '#ff4500');
    ctx.beginPath();
    ctx.arc(2, -50, coreR, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Giant Spiked Sun-Disc Helm
    ctx.fillStyle = '#ffd60a';
    for (let s = 0; s < 10; s++) {
      const a = (s * Math.PI) / 5 + t * 0.4;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * 14, -88 + Math.sin(a) * 14);
      ctx.lineTo(Math.cos(a) * 27, -88 + Math.sin(a) * 27);
      ctx.lineTo(Math.cos(a + 0.25) * 15, -88 + Math.sin(a + 0.25) * 15);
      ctx.closePath();
      ctx.fill();
    }
    ctx.fillStyle = '#9d2c08';
    ctx.beginPath();
    ctx.arc(0, -88, 15, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#fff9db';
    ctx.fillRect(0, -91, 13, 5);

    // Colossal Molten Solar Warhammer
    ctx.save();
    ctx.translate(28, -50);
    ctx.rotate(isWindup ? -1.9 : isLunge ? 0.7 : -0.4);
    ctx.fillStyle = '#5c3419';
    ctx.fillRect(-6, -4, 48, 8);
    ctx.strokeRect(-6, -4, 48, 8);
    ctx.fillStyle = vGrad(ctx, 34, -22, 58, 22, '#ffd60a', '#f48c06', '#9d0208');
    ctx.beginPath();
    ctx.roundRect(34, -20, 24, 40, 6);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
    if (isLunge) drawLungeSmear(ctx, '#ffd60a', 30, -48, 46);
    ctx.restore();
  }

  function _drawBossClockworkAion(ctx, e, t, isHit, isWindup, isLunge) {
    const hover = Math.sin(t * 3.4) * 5;
    ctx.save();
    ctx.translate(0, hover);
    drawBossAura(ctx, t, -56, 72, '#ffe66d', '#6c584c', e.phase);

    // 3 Giant Interlocking Rotating Clock Gears behind shoulders!
    drawGear(ctx, -28, -74, 22, 10, t * 1.1, '#d9a441', INK);
    drawGear(ctx, 26, -74, 20, 10, -t * 1.2, '#e8c474', INK);
    drawGear(ctx, 0, -92, 26, 12, t * 0.75, '#ffe66d', INK);

    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.2;
    // Brass & Ivory Pendulum Deity Torso
    ctx.fillStyle = isHit ? '#ffffff' : vGrad(ctx, -22, -72, 22, -14, '#fff3cf', '#b08968', '#5c4738');
    ctx.beginPath();
    ctx.moveTo(-22, -68);
    ctx.lineTo(22, -68);
    ctx.lineTo(14, -18);
    ctx.lineTo(-14, -18);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Swinging Golden Pendulum below torso
    const pend = Math.sin(t * 5) * 0.4;
    ctx.save();
    ctx.translate(0, -24);
    ctx.rotate(pend);
    ctx.strokeStyle = '#ffe66d';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, 22);
    ctx.stroke();
    ctx.fillStyle = '#ffe66d';
    ctx.beginPath();
    ctx.arc(0, 22, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    // Clock-Face Visor Head
    ctx.fillStyle = '#fff9db';
    ctx.beginPath();
    ctx.arc(0, -82, 16, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = '#241a15';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(0, -82);
    ctx.lineTo(Math.cos(t * 4) * 10, -82 + Math.sin(t * 4) * 10);
    ctx.moveTo(0, -82);
    ctx.lineTo(Math.cos(t * 0.6) * 7, -82 + Math.sin(t * 0.6) * 7);
    ctx.stroke();

    // Gilded Clock-Hand Glaive
    ctx.save();
    ctx.translate(24, -46);
    ctx.rotate(isWindup ? -1.6 : isLunge ? 0.55 : -0.3);
    ctx.fillStyle = '#ffe66d';
    ctx.beginPath();
    ctx.moveTo(-6, -3);
    ctx.lineTo(54, -4);
    ctx.lineTo(68, 0);
    ctx.lineTo(54, 4);
    ctx.lineTo(-6, 3);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
    if (isLunge) drawLungeSmear(ctx, '#ffe66d', 26, -46, 42);
    ctx.restore();
  }

  function _drawBossAbyssalNyxar(ctx, e, t, isHit, isWindup, isLunge) {
    const flap = Math.sin(t * 5.4) * 18;
    const hover = Math.sin(t * 3.5) * 6;
    ctx.save();
    ctx.translate(0, hover);
    drawBossAura(ctx, t, -54, 74, '#9d4edd', '#10002b', e.phase);
    ctx.strokeStyle = '#090014';
    ctx.lineWidth = 2.4;

    // Torn Starlit Abyssal Dragon Wings
    ctx.fillStyle = vGrad(ctx, -10, -110, -76, -24, '#5a189a', '#240046', '#10002b');
    ctx.beginPath();
    ctx.moveTo(-6, -54);
    ctx.quadraticCurveTo(-52, -118 - flap, -78, -42 - flap * 0.45);
    ctx.lineTo(-54, -30);
    ctx.lineTo(-42, -44);
    ctx.lineTo(-26, -24);
    ctx.lineTo(-10, -34);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Violet plasma wing veins
    ctx.strokeStyle = '#e0aaff';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-8, -52);
    ctx.lineTo(-70, -44 - flap * 0.4);
    ctx.stroke();

    // Coiled Void Tail
    ctx.strokeStyle = '#240046';
    ctx.lineWidth = 10;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-22, -26);
    ctx.quadraticCurveTo(-58, -10, -64, -36 + Math.sin(t * 4.5) * 7);
    ctx.stroke();

    // Armored Midnight Dragon Body + Plasma Spine
    ctx.strokeStyle = '#090014';
    ctx.lineWidth = 2.4;
    ctx.fillStyle = isHit ? '#ffffff' : vGrad(ctx, -28, -64, 28, -14, '#5a189a', '#240046', '#10002b');
    ctx.beginPath();
    ctx.ellipse(0, -40, 32, 26, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // Glowing violet rib plates
    ctx.fillStyle = '#c77dff';
    ctx.beginPath();
    ctx.ellipse(10, -36, 14, 16, 0.2, 0, Math.PI * 2);
    ctx.fill();

    // Twin-Horned Abyssal Dragon Head + Glowing Maw
    ctx.fillStyle = isHit ? '#ffffff' : '#240046';
    ctx.beginPath();
    ctx.ellipse(18, -74, 21, 16, 0.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#e0aaff';
    ctx.beginPath();
    ctx.moveTo(6, -86);
    ctx.lineTo(-8, -114);
    ctx.lineTo(16, -88);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    drawEye(ctx, 25, -77, 4.2, 4.6, '#ff4d6d', true, false);
    if (isWindup) drawWindupCharge(ctx, t, 36, -66, '#c77dff', 22);
    if (isLunge) drawLungeSmear(ctx, '#c77dff', 28, -58, 44);
    ctx.restore();
  }

  function _drawBossFenrir(ctx, e, t, isHit, isWindup, isLunge) {
    const stride = Math.sin(e.animPhase * 1.3) * 8;
    ctx.save();
    drawBossAura(ctx, t, -42, 68, '#a3b18a', '#344e41', e.phase);
    ctx.strokeStyle = '#1b261f';
    ctx.lineWidth = 2.4;

    // Bushy Greatwolf Tail
    ctx.fillStyle = '#3a5a40';
    ctx.beginPath();
    ctx.moveTo(-28, -32);
    ctx.quadraticCurveTo(-56, -48 + Math.sin(t * 7) * 6, -54, -22);
    ctx.quadraticCurveTo(-40, -18, -26, -24);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Articulated Muscular Wolf Legs
    for (const [lx, sy] of [[-22, -stride], [-10, stride * 0.7], [10, -stride * 0.7], [22, stride]]) {
      ctx.fillStyle = '#2d4234';
      ctx.beginPath();
      ctx.roundRect(lx - 5, -24 + sy * 0.4, 11, 24, 4);
      ctx.fill();
      ctx.stroke();
    }

    // Primal Mossy Furred Wolf Torso & Thick Shaggy Mane Ruff
    ctx.fillStyle = isHit ? '#ffffff' : vGrad(ctx, -34, -56, 26, -12, '#7a9972', '#3a5a40', '#233829');
    ctx.beginPath();
    ctx.ellipse(-4, -34, 34, 21, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // Shaggy mane spikes + trailing broken mystic iron chains!
    ctx.fillStyle = '#a3b18a';
    ctx.beginPath();
    ctx.moveTo(4, -56);
    ctx.lineTo(24, -60);
    ctx.lineTo(30, -34);
    ctx.lineTo(14, -20);
    ctx.lineTo(0, -36);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = '#adb5bd';
    ctx.lineWidth = 3;
    ctx.setLineDash([5, 3]);
    ctx.beginPath();
    ctx.moveTo(14, -30);
    ctx.quadraticCurveTo(0, -12 + Math.sin(t * 8) * 5, -18, -6);
    ctx.stroke();
    ctx.setLineDash([]);

    // Snapping Fanged Wolf Head & Pointed Ears
    ctx.strokeStyle = '#1b261f';
    ctx.lineWidth = 2.3;
    ctx.fillStyle = isHit ? '#ffffff' : '#4a6b51';
    ctx.beginPath();
    ctx.ellipse(24, -52, 18, 13, 0.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // Ears
    ctx.beginPath();
    ctx.moveTo(12, -62);
    ctx.lineTo(8, -78);
    ctx.lineTo(20, -64);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Snapping fanged jaw
    const jaw = isWindup || isLunge ? 8 : Math.abs(Math.sin(t * 5)) * 3;
    ctx.fillStyle = '#38121a';
    ctx.beginPath();
    ctx.moveTo(26, -48);
    ctx.lineTo(44, -46 + jaw);
    ctx.lineTo(26, -40 + jaw);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(32, -48, 3, 4);
    ctx.fillRect(38, -47, 3, 4);
    drawEye(ctx, 28, -56, 3.8, 3.8, '#72efdd', true, false);
    if (isLunge) drawLungeSmear(ctx, '#a3b18a', 36, -46, 38);
    ctx.restore();
  }

  function _drawBossArchonSeraphiel(ctx, e, t, isHit, isWindup, isLunge) {
    const hover = Math.sin(t * 3.8) * 6;
    const flap = Math.sin(t * 6) * 11;
    ctx.save();
    ctx.translate(0, hover);
    drawBossAura(ctx, t, -58, 72, '#ffffff', '#e9c46a', e.phase);
    ctx.strokeStyle = '#3d2c12';
    ctx.lineWidth = 2.1;

    // 4 Sweeping Armored Angelic Wings
    for (const [wy, len, dir] of [[-68, 54, -1], [-68, 54, 1], [-50, 42, -1], [-50, 42, 1]]) {
      ctx.save();
      ctx.translate(dir * 10, wy);
      ctx.rotate(dir * (-0.3 + flap * 0.016));
      ctx.fillStyle = vGrad(ctx, 0, -12, dir * len, 10, '#ffffff', '#fff3cf', '#e9c46a');
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(dir * len * 0.65, -18, dir * len, -2);
      ctx.quadraticCurveTo(dir * len * 0.5, 10, 0, 7);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    // Alabaster & Gold Archon Plate
    ctx.fillStyle = isHit ? '#ffffff' : vGrad(ctx, -20, -68, 20, -10, '#ffffff', '#f5e6c4', '#c9a24b');
    ctx.beginPath();
    ctx.roundRect(-19, -66, 38, 52, 10);
    ctx.fill();
    ctx.stroke();
    // Visored Winged Helm + Halo
    ctx.fillStyle = '#fff9eb';
    ctx.beginPath();
    ctx.arc(0, -80, 14.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#72efdd';
    ctx.fillRect(1, -83, 12, 4.5);
    ctx.strokeStyle = '#ffe066';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(0, -100, 16, 4.5, 0, 0, Math.PI * 2);
    ctx.stroke();

    // Blazing Judgment Greatsword
    ctx.save();
    ctx.translate(22, -46);
    ctx.rotate(isWindup ? -1.8 : isLunge ? 0.6 : -0.35);
    ctx.fillStyle = '#ffe066';
    ctx.fillRect(0, -13, 6, 26);
    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = '#e9c46a';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(6, -6);
    ctx.lineTo(56, -7);
    ctx.lineTo(68, 0);
    ctx.lineTo(56, 7);
    ctx.lineTo(6, 6);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
    if (isLunge) drawLungeSmear(ctx, '#fff3bf', 26, -48, 44);
    ctx.restore();
  }

  function _drawBossInfiniteEmperor(ctx, e, t, isHit, isWindup, isLunge) {
    const hover = Math.sin(t * 3.0) * 7;
    ctx.save();
    ctx.translate(0, hover);
    drawBossAura(ctx, t, -60, 82, '#ffffff', '#ff9f1c', e.phase);

    // Transcendent Infinity Mandorla Ring + 8 Orbiting Elemental Spirit Gems!
    ctx.save();
    ctx.translate(0, -60);
    ctx.strokeStyle = '#ffe066';
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    ctx.ellipse(-22, 0, 26, 16, 0, 0, Math.PI * 2);
    ctx.ellipse(22, 0, 26, 16, 0, 0, Math.PI * 2);
    ctx.stroke();
    const spiritCols = ['#6ad191', '#ff6b35', '#4ea8de', '#9ef0c3', '#c77dff', '#ffe066', '#ff87b2', '#72efdd'];
    for (let i = 0; i < 8; i++) {
      const a = t * 2.2 + (i * Math.PI) / 4;
      const gx = Math.cos(a) * 52;
      const gy = Math.sin(a) * 26;
      ctx.fillStyle = spiritCols[i];
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(gx, gy, 5.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
    ctx.restore();

    ctx.strokeStyle = '#4a2804';
    ctx.lineWidth = 2.2;
    // Imperial Star-Cloak & Golden Sovereign Robes
    ctx.fillStyle = isHit ? '#ffffff' : vGrad(ctx, -24, -74, 24, -2, '#fffbe6', '#ff9f1c', '#9d4edd');
    ctx.beginPath();
    ctx.moveTo(-20, -70);
    ctx.lineTo(20, -70);
    ctx.lineTo(30, -4);
    ctx.quadraticCurveTo(0, 6, -30, -4);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Imperial Crowned Head
    ctx.fillStyle = '#fff5dc';
    ctx.beginPath();
    ctx.arc(0, -84, 14, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    drawEye(ctx, 5, -84, 3.0, 3.4, '#ff9f1c', true, false);
    drawEye(ctx, -3, -84, 2.5, 3.0, '#ff9f1c', true, false);
    ctx.fillStyle = '#ffe066';
    ctx.beginPath();
    ctx.moveTo(-16, -94);
    ctx.lineTo(-20, -114);
    ctx.lineTo(-6, -100);
    ctx.lineTo(0, -118);
    ctx.lineTo(6, -100);
    ctx.lineTo(20, -114);
    ctx.lineTo(16, -94);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Celestial Infinity Scepter
    ctx.save();
    ctx.translate(24, -50);
    ctx.rotate(isWindup ? -1.2 : isLunge ? 0.5 : -0.2);
    ctx.strokeStyle = '#ffe066';
    ctx.lineWidth = 4.5;
    ctx.beginPath();
    ctx.moveTo(0, 42);
    ctx.lineTo(0, -44);
    ctx.stroke();
    ctx.fillStyle = rGrad(ctx, 0, -50, 2, 0, -50, 13, '#ffffff', '#72efdd', '#ff9f1c');
    ctx.beginPath();
    ctx.arc(0, -50, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
    if (isLunge) drawLungeSmear(ctx, '#ffe066', 24, -52, 46);
    ctx.restore();
  }

  // ==================== 33 UNIQUE EXPANSION & CHRONICLE ENEMY RIGS ====================

  function _drawGlacialYeti(ctx, e, t, isHit, isChill, isWindup) {
    const stride = Math.sin(e.animPhase) * 6;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.0;
    // Heavy stomping legs
    for (const [lx, sy] of [[-12, stride * 0.5], [4, -stride * 0.5]]) {
      ctx.fillStyle = '#5c7c9c';
      ctx.beginPath();
      ctx.roundRect(lx, -16 + sy, 11, 16, 4);
      ctx.fill();
      ctx.stroke();
    }
    // Hulking shaggy white-ice Yeti body
    ctx.fillStyle = isHit ? '#ffffff' : vGrad(ctx, -20, -54, 20, -10, '#f0fbff', e.color || '#9be0ff', '#4a7094');
    ctx.beginPath();
    ctx.ellipse(0, -32, 22, 21, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // Swinging shaggy arms
    ctx.save();
    ctx.translate(16, -38);
    ctx.rotate(isWindup ? -1.4 : Math.sin(e.animPhase) * 0.35);
    ctx.fillStyle = '#d4f1ff';
    ctx.beginPath();
    ctx.roundRect(-5, -4, 12, 24, 5);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
    // Blue-faced Yeti head + curved frost horns
    ctx.fillStyle = isHit ? '#ffffff' : '#3a5a7a';
    ctx.beginPath();
    ctx.arc(4, -46, 11, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#e0f7ff';
    for (const [hx, dx] of [[-3, -8], [9, 6]]) {
      ctx.beginPath();
      ctx.moveTo(hx, -55);
      ctx.lineTo(hx + dx, -68);
      ctx.lineTo(hx + 4, -54);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }
    drawEye(ctx, 9, -47, 2.5, 2.8, '#72efdd', isWindup, false);
    drawEye(ctx, 2, -47, 2.2, 2.6, '#72efdd', isWindup, false);
  }

  function _drawFrostWisp(ctx, e, t, isHit, isChill, isWindup) {
    const hover = Math.sin(t * 5.2) * 6;
    ctx.save();
    ctx.translate(0, -14 + hover);
    ctx.strokeStyle = '#1b4965';
    ctx.lineWidth = 1.7;
    // Swirling ice-mist tail
    ctx.fillStyle = isHit ? '#ffffff' : vGrad(ctx, 0, -34, 0, 12, '#ffffff', e.color || '#b8f2e6', '#4ea8de');
    ctx.beginPath();
    ctx.moveTo(0, -36);
    ctx.bezierCurveTo(20, -28, 18, -4, 0, 10);
    ctx.bezierCurveTo(-18, -4, -20, -28, 0, -36);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Orbiting icicle crystals
    for (let i = 0; i < 3; i++) {
      const a = t * 3.8 + (i * Math.PI * 2) / 3;
      const ix = Math.cos(a) * 22;
      const iy = -14 + Math.sin(a) * 8;
      ctx.fillStyle = '#d8f9ff';
      ctx.beginPath();
      ctx.moveTo(ix, iy - 6);
      ctx.lineTo(ix + 3.5, iy);
      ctx.lineTo(ix, iy + 6);
      ctx.lineTo(ix - 3.5, iy);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }
    drawEye(ctx, 6, -18, 2.6, 3.0, '#4ea8de', isWindup, false);
    drawEye(ctx, -2, -18, 2.4, 2.8, '#4ea8de', isWindup, false);
    ctx.restore();
  }

  function _drawMagmaBeetle(ctx, e, t, isHit, isChill, isWindup) {
    const scuttle = Math.sin(e.animPhase * 2) * 3.5;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.9;
    // 6 Skittering chitin legs
    for (let l = -1; l <= 1; l++) {
      const off = l % 2 === 0 ? scuttle : -scuttle;
      ctx.beginPath();
      ctx.moveTo(l * 11, -8);
      ctx.lineTo(l * 13 + off, 2);
      ctx.stroke();
    }
    // Armored volcanic beetle carapace with glowing molten seam
    ctx.fillStyle = isHit ? '#ffffff' : isChill ? '#7cc7f2' : vGrad(ctx, -22, -32, 22, -4, '#ff7b47', e.color || '#e85d35', '#4a180d');
    ctx.beginPath();
    ctx.ellipse(-2, -16, 22, 14, 0, Math.PI, Math.PI * 2);
    ctx.lineTo(20, -6);
    ctx.quadraticCurveTo(0, -2, -24, -6);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = '#ffd166';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(-18, -16);
    ctx.quadraticCurveTo(-2, -24, 14, -14);
    ctx.stroke();
    // Curved Rhinoceros Horn
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.9;
    ctx.fillStyle = '#ffd166';
    ctx.beginPath();
    ctx.moveTo(16, -12);
    ctx.quadraticCurveTo(32, -14, 30, -28);
    ctx.quadraticCurveTo(24, -19, 14, -18);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    drawEye(ctx, 13, -12, 2.5, 2.5, '#ffe066', isWindup, false);
  }

  function _drawStoneGolemVariant(ctx, e, t, isHit, isChill, isWindup) {
    const stride = Math.sin(e.animPhase) * 5;
    const isScrap = e.type === 'junkyard_golem';
    const isAstral = e.type === 'astral_golem';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.1;

    if (isAstral) {
      ctx.save();
      ctx.strokeStyle = 'rgba(255, 224, 102, 0.72)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(0, -34, 30, 10, Math.sin(t * 2) * 0.25, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }
    // Stomping pillar legs
    for (const [lx, sy] of [[-13, stride * 0.5], [3, -stride * 0.5]]) {
      ctx.fillStyle = isAstral ? '#4a1b7a' : isScrap ? '#5c4b3b' : '#5e564d';
      ctx.beginPath();
      ctx.roundRect(lx, -18 + sy, 11, 18, 3);
      ctx.fill();
      ctx.stroke();
    }
    // Monolithic torso
    ctx.fillStyle = isHit ? '#ffffff' : isChill ? '#7cc7f2' : vGrad(ctx, -20, -56, 20, -14, e.accent || '#d9cbb3', e.color || '#9e8f7b', '#3b322c');
    ctx.beginPath();
    ctx.roundRect(-20, -54, 40, 38, 8);
    ctx.fill();
    ctx.stroke();
    // Variant chest core (mossy rune / spinning brass gear / astral star)
    if (isScrap) {
      drawGear(ctx, 2, -35, 9, 8, t * 2.5, '#f1c40f', INK);
    } else {
      ctx.fillStyle = e.accent || '#6ad191';
      ctx.beginPath();
      ctx.moveTo(2, -43);
      ctx.lineTo(9, -35);
      ctx.lineTo(2, -27);
      ctx.lineTo(-5, -35);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }
    // Swinging heavy fist
    ctx.save();
    ctx.translate(18, -42);
    ctx.rotate(isWindup ? -1.4 : Math.sin(e.animPhase) * 0.3);
    ctx.fillStyle = e.color || '#9e8f7b';
    ctx.beginPath();
    ctx.roundRect(-4, -5, 13, 24, 5);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
    // Stone head + glowing visor rune
    ctx.fillStyle = isAstral ? '#5a189a' : '#73675b';
    ctx.beginPath();
    ctx.roundRect(-11, -66, 22, 14, 5);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = e.accent || '#6ad191';
    ctx.fillRect(0, -61, 9, 4);
  }

  function _drawTideCrab(ctx, e, t, isHit, isChill, isWindup) {
    const scuttle = Math.sin(e.animPhase * 2.4) * 4;
    const snap = isWindup ? 0.55 : Math.abs(Math.sin(t * 7)) * 0.3;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.9;
    // Scuttling legs
    for (let l = -1; l <= 1; l++) {
      ctx.beginPath();
      ctx.moveTo(l * 12, -8);
      ctx.lineTo(l * 16 + (l % 2 ? scuttle : -scuttle), 2);
      ctx.stroke();
    }
    // Wide coral-orange shell
    ctx.fillStyle = isHit ? '#ffffff' : isChill ? '#7cc7f2' : vGrad(ctx, -20, -28, 20, -6, '#ffb199', e.color || '#ff8a65', '#b84228');
    ctx.beginPath();
    ctx.ellipse(0, -14, 21, 12, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // Eyestalks
    for (const ex of [-4, 8]) {
      ctx.beginPath();
      ctx.moveTo(ex, -24);
      ctx.lineTo(ex + 1, -33);
      ctx.stroke();
      drawEye(ctx, ex + 1, -35, 3.0, 3.0, '#1b4965', isWindup, false);
    }
    // Oversized Snapping Front Pincer Claw!
    ctx.save();
    ctx.translate(18, -16);
    ctx.rotate(isWindup ? -0.7 : 0);
    ctx.fillStyle = '#ff6b4a';
    ctx.beginPath();
    ctx.arc(10, 0, 10, snap, Math.PI * 2 - snap);
    ctx.lineTo(10, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  function _drawSirenSpirit(ctx, e, t, isHit, isChill, isWindup) {
    const hover = Math.sin(t * 4.5) * 6;
    const swish = Math.sin(t * 6.2) * 6;
    ctx.save();
    ctx.translate(0, -10 + hover);
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.7;
    // Translucent mermaid fin tail
    ctx.fillStyle = isHit ? '#ffffff' : vGrad(ctx, -10, -22, 10, 14, '#a8fff5', e.color || '#72efdd', '#2b8a9c');
    ctx.beginPath();
    ctx.moveTo(-7, -22);
    ctx.lineTo(7, -22);
    ctx.quadraticCurveTo(10 + swish * 0.5, 0, -4 + swish, 14);
    ctx.lineTo(-14 + swish, 8);
    ctx.quadraticCurveTo(-8, -4, -7, -22);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Flowing sea-foam hair + head
    ctx.fillStyle = '#56cfe1';
    ctx.beginPath();
    ctx.moveTo(-4, -44);
    ctx.quadraticCurveTo(-24, -36 + swish * 0.4, -22, -16);
    ctx.lineTo(-4, -26);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#fce5cf';
    ctx.beginPath();
    ctx.arc(0, -34, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    drawEye(ctx, 4.5, -34, 2.4, 2.8, '#0096c7', isWindup, false);
    // Floating Golden Pearl Harp
    ctx.strokeStyle = '#ffd166';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(16, -24, 8, -Math.PI * 0.6, Math.PI * 0.6);
    ctx.lineTo(14, -31);
    ctx.stroke();
    ctx.restore();
  }

  function _drawQuadrupedBeast(ctx, e, t, isHit, isChill, isWindup) {
    const isKelpie = e.type === 'mist_kelpie';
    const gallop = Math.sin(e.animPhase * 1.6) * 7;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.9;
    // Articulated galloping legs
    for (const [lx, sy] of [[-14, -gallop], [-6, gallop * 0.6], [8, -gallop * 0.6], [15, gallop]]) {
      ctx.fillStyle = isKelpie ? '#3a8fa3' : '#4a6b3d';
      ctx.beginPath();
      ctx.roundRect(lx - 3, -18 + sy * 0.4, 6.5, 18, 3);
      ctx.fill();
      ctx.stroke();
    }
    // Graceful leaping stag / water-kelpie body
    ctx.fillStyle = isHit ? '#ffffff' : isChill ? '#8fd8ff' : vGrad(ctx, -20, -38, 20, -12, e.accent || '#d8f3dc', e.color || '#6ad191', '#265c42');
    ctx.beginPath();
    ctx.ellipse(0, -24, 20, 12, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // Flowing tail (kelpie mist vs stag tuft)
    ctx.fillStyle = e.accent || '#ffe066';
    ctx.beginPath();
    ctx.ellipse(-22, -26 + Math.sin(t * 7) * 3, isKelpie ? 10 : 5, 5, -0.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // Neck & head
    ctx.fillStyle = e.color || '#6ad191';
    ctx.beginPath();
    ctx.roundRect(10, -44, 10, 20, 4);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(18, -46, 10, 7.5, 0.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    drawEye(ctx, 21, -47, 2.4, 2.6, '#ffe066', isWindup, false);
    if (!isKelpie) {
      // Branching Golden Flowering Antlers!
      ctx.strokeStyle = '#e8b931';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(14, -52);
      ctx.lineTo(10, -68);
      ctx.moveTo(12, -60);
      ctx.lineTo(20, -66);
      ctx.moveTo(11, -63);
      ctx.lineTo(4, -67);
      ctx.stroke();
      ctx.fillStyle = '#ff9eb5';
      ctx.beginPath();
      ctx.arc(20, -66, 3.2, 0, Math.PI * 2);
      ctx.arc(10, -68, 3.0, 0, Math.PI * 2);
      ctx.fill();
    } else {
      // Swirling sea-foam crest mane
      ctx.fillStyle = '#d8f9ff';
      ctx.beginPath();
      ctx.moveTo(12, -52);
      ctx.quadraticCurveTo(0, -56, 4, -36);
      ctx.lineTo(14, -38);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }
  }

  function _drawHarpyOrGargoyle(ctx, e, t, isHit, isChill, isWindup) {
    const isGargoyle = e.type === 'stone_gargoyle';
    const isClock = e.type === 'clockwork_harpy';
    const hover = Math.sin(t * 6) * 6;
    const flap = Math.sin(t * 13) * 14;
    ctx.save();
    ctx.translate(0, -14 + hover);
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.9;

    // Wide Flapping Wings (feathered / brass-clockwork / chiseled bat-stone)
    for (const dir of [-1, 1]) {
      ctx.fillStyle = isHit ? '#ffffff' : isClock ? '#d9a441' : isGargoyle ? '#524359' : (e.color || '#a8e6cf');
      ctx.beginPath();
      ctx.moveTo(dir * 6, -24);
      ctx.quadraticCurveTo(dir * 26, -46 - flap, dir * 36, -20 - flap * 0.4);
      ctx.quadraticCurveTo(dir * 22, -12, dir * 8, -14);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }
    // Torso & talons
    ctx.fillStyle = isHit ? '#ffffff' : isChill ? '#8fd8ff' : vGrad(ctx, -10, -34, 10, -4, e.color || '#a8e6cf', '#495057');
    ctx.beginPath();
    ctx.ellipse(0, -18, 11, 14, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // Head + Horns / Crest / Goggles
    ctx.fillStyle = isGargoyle ? '#6c5875' : isClock ? '#e8cfa0' : '#fce5cf';
    ctx.beginPath();
    ctx.arc(1, -36, 9.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    if (isGargoyle) {
      ctx.fillStyle = '#493952';
      ctx.beginPath();
      ctx.moveTo(-4, -44);
      ctx.lineTo(-10, -54);
      ctx.lineTo(2, -45);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      drawEye(ctx, 5, -36, 2.5, 2.6, '#ff4d6d', true, false);
    } else if (isClock) {
      ctx.fillStyle = '#90e0ef';
      ctx.beginPath();
      ctx.arc(5, -36, 3.6, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else {
      ctx.fillStyle = e.accent || '#c77dff';
      ctx.beginPath();
      ctx.moveTo(-6, -42);
      ctx.lineTo(-18, -50);
      ctx.lineTo(-2, -46);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      drawEye(ctx, 5, -36, 2.4, 2.8, '#9d4edd', isWindup, false);
    }
    ctx.restore();
  }

  function _drawSpectralOrPirate(ctx, e, t, isHit, isChill, isWindup) {
    const isChrono = e.type === 'chrono_phantom';
    const isWraith = e.type === 'ghost_sailor';
    const hover = (isChrono || isWraith) ? Math.sin(t * 4.8) * 5 : 0;
    ctx.save();
    ctx.translate(0, hover);
    if (isWraith || isChrono) ctx.globalAlpha = 0.88;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.9;

    // Cloak / Coat body
    ctx.fillStyle = isHit ? '#ffffff' : isChill ? '#8fd8ff' : vGrad(ctx, -14, -44, 14, -2, e.color || '#457b9d', '#1d3557');
    ctx.beginPath();
    ctx.moveTo(-12, -42);
    ctx.lineTo(12, -42);
    ctx.lineTo(16, -4);
    ctx.lineTo(0, isWraith ? 2 : -8);
    ctx.lineTo(-16, -4);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Head + Tricorn Hat / Chrono Hood
    ctx.fillStyle = isWraith ? '#d8ccff' : isChrono ? '#14242b' : '#fce5cf';
    ctx.beginPath();
    ctx.arc(0, -50, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    if (!isChrono) {
      ctx.fillStyle = '#1d2d44';
      ctx.beginPath();
      ctx.moveTo(-19, -54);
      ctx.lineTo(0, -68);
      ctx.lineTo(19, -54);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else {
      ctx.strokeStyle = '#cbf3f0';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(0, -64, 12, 4, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
    drawEye(ctx, 5, -50, 2.5, 2.6, e.accent || '#ffe066', isWindup, false);

    // Cutlass or Phase Blade
    ctx.save();
    ctx.translate(13, -30);
    ctx.rotate(isWindup ? -1.4 : -0.2);
    ctx.fillStyle = isChrono ? '#cbf3f0' : '#e6f0f5';
    ctx.beginPath();
    ctx.moveTo(0, -2.5);
    ctx.quadraticCurveTo(22, -8, 30, 0);
    ctx.lineTo(0, 3);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
    ctx.restore();
  }

  function _drawSeraphOrValkyrie(ctx, e, t, isHit, isChill, isWindup) {
    const isValk = e.type === 'norn_valkyrie' || e.type === 'tempest_valkyrie';
    const hover = Math.sin(t * 4.6) * 5;
    const flap = Math.sin(t * 9) * 8;
    ctx.save();
    ctx.translate(0, -8 + hover);
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.8;

    // Sweeping Luminous Wings
    for (const dir of [-1, 1]) {
      ctx.fillStyle = isValk ? 'rgba(255, 243, 176, 0.86)' : 'rgba(255, 255, 245, 0.9)';
      ctx.beginPath();
      ctx.moveTo(dir * 6, -32);
      ctx.quadraticCurveTo(dir * 28, -50 - flap, dir * 34, -22 - flap * 0.4);
      ctx.lineTo(dir * 8, -20);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }
    // Tunic / Armor Robes
    ctx.fillStyle = isHit ? '#ffffff' : isChill ? '#8fd8ff' : vGrad(ctx, -12, -40, 12, -2, e.accent || '#fff9db', e.color || '#ffe066', '#4a3569');
    ctx.beginPath();
    ctx.moveTo(-10, -38);
    ctx.lineTo(10, -38);
    ctx.lineTo(15, -2);
    ctx.lineTo(-15, -2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Head + Halo / Winged Valkyrie Helm
    ctx.fillStyle = '#fff0de';
    ctx.beginPath();
    ctx.arc(0, -48, 9.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    drawEye(ctx, 4.5, -48, 2.4, 2.8, e.color || '#4895ef', isWindup, false);
    if (isValk) {
      ctx.fillStyle = '#e8e8f0';
      ctx.beginPath();
      ctx.arc(0, -51, 10, Math.PI, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#fff3b0';
      ctx.beginPath();
      ctx.moveTo(-9, -52);
      ctx.lineTo(-18, -62);
      ctx.lineTo(-6, -56);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else {
      ctx.strokeStyle = '#ffe066';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.ellipse(0, -62, 12, 3.6, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
    // Gleaming Lance
    ctx.save();
    ctx.translate(13, -28);
    ctx.rotate(isWindup ? -1.1 : -0.15);
    ctx.strokeStyle = '#ffd166';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-10, 12);
    ctx.lineTo(28, -16);
    ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.moveTo(26, -18);
    ctx.lineTo(38, -24);
    ctx.lineTo(30, -11);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
    ctx.restore();
  }

  function _drawSerpentOrWurm(ctx, e, t, isHit, isChill, isWindup) {
    const isHydra = e.type === 'prismatic_hydra';
    const isWurm = e.type === 'sand_wurm';
    const isBasilisk = e.type === 'deepway_basilisk';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.0;

    // Coiling articulated segments
    for (let i = 4; i >= 0; i--) {
      const sx = -i * 9 - Math.sin(t * 6 + i * 0.8) * 3;
      const sy = -12 - Math.cos(t * 5 + i * 0.7) * 5 - (4 - i) * 2.5;
      const sr = 8 + (4 - i) * 2.2;
      ctx.fillStyle = isHit ? '#ffffff' : isChill ? '#8fd8ff' : vGrad(ctx, sx - sr, sy - sr, sx + sr, sy + sr, e.accent || '#ffe082', e.color || '#c48f5a', '#2b1f14');
      ctx.beginPath();
      ctx.ellipse(sx, sy, sr, sr * 0.85, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }

    if (isHydra) {
      // Three independently bobbing Hydra heads!
      for (let h = -1; h <= 1; h++) {
        const hx = 14 + h * 5 + Math.sin(t * 6 + h * 2) * 3;
        const hy = -42 + Math.abs(h) * 7 + Math.cos(t * 7 + h) * 4;
        ctx.strokeStyle = e.color || '#0077b6';
        ctx.lineWidth = 6.5;
        ctx.beginPath();
        ctx.moveTo(4, -22);
        ctx.quadraticCurveTo(10, hy + 10, hx, hy);
        ctx.stroke();
        ctx.fillStyle = isHit ? '#ffffff' : (e.accent || '#90e0ef');
        ctx.strokeStyle = INK;
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.ellipse(hx + 3, hy, 9, 6.5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        drawEye(ctx, hx + 6, hy - 1, 2.0, 2.2, '#ffe066', isWindup, false);
      }
      return;
    }

    // Single Head (Ringed Sand Wurm Maw / Frilled Basilisk / Magma Leviathan)
    const hy = isWurm ? -28 : -36;
    ctx.fillStyle = isHit ? '#ffffff' : (e.color || '#2d6a4f');
    ctx.beginPath();
    ctx.ellipse(12, hy, 14, 11, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    if (isWurm) {
      ctx.fillStyle = '#38121a';
      ctx.beginPath();
      ctx.ellipse(22, hy, 6, 8, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#fff9db';
      for (let k = -5; k <= 5; k += 5) {
        ctx.fillRect(19, hy + k - 1, 4, 2);
      }
    } else {
      if (isBasilisk) {
        ctx.fillStyle = e.accent || '#95d5b2';
        ctx.beginPath();
        ctx.moveTo(4, hy - 10);
        ctx.lineTo(-8, hy - 22);
        ctx.lineTo(12, hy - 11);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
      drawEye(ctx, 17, hy - 2, 2.8, 3.0, '#ffe066', true, false);
    }
  }

  function _drawDrakeOrWyrmling(ctx, e, t, isHit, isChill, isWindup) {
    const hover = Math.sin(t * 5.8) * 5;
    const flap = Math.sin(t * 12) * 12;
    ctx.save();
    ctx.translate(0, -12 + hover);
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.9;
    // Dragon wings
    ctx.fillStyle = isHit ? '#ffffff' : (e.accent || '#ee9b00');
    ctx.beginPath();
    ctx.moveTo(-4, -22);
    ctx.quadraticCurveTo(-24, -48 - flap, -34, -18 - flap * 0.4);
    ctx.lineTo(-8, -12);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Tail
    ctx.strokeStyle = e.color || '#ae2012';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(-12, -8);
    ctx.quadraticCurveTo(-28, -4, -30, -18);
    ctx.stroke();
    // Drake torso + head + horns
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.9;
    ctx.fillStyle = isHit ? '#ffffff' : isChill ? '#8fd8ff' : vGrad(ctx, -14, -34, 16, -2, e.accent || '#ee9b00', e.color || '#ae2012', '#240014');
    ctx.beginPath();
    ctx.ellipse(0, -16, 16, 12, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(12, -28, 11, 8.5, 0.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#ffe066';
    ctx.beginPath();
    ctx.moveTo(8, -36);
    ctx.lineTo(2, -46);
    ctx.lineTo(13, -36);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    drawEye(ctx, 16, -29, 2.6, 2.8, '#ffe066', true, false);
    ctx.restore();
  }

  function _drawDuneDjinn(ctx, e, t, isHit, isChill, isWindup) {
    const hover = Math.sin(t * 4.5) * 6;
    const swirl = Math.sin(t * 7) * 5;
    ctx.save();
    ctx.translate(0, -8 + hover);
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.9;
    // Swirling golden sand-vortex lower tail
    ctx.fillStyle = isHit ? '#ffffff' : vGrad(ctx, -12, -24, 12, 12, e.accent || '#e9c46a', e.color || '#f4a261', 'rgba(244,162,97,0.3)');
    ctx.beginPath();
    ctx.moveTo(-12, -24);
    ctx.lineTo(12, -24);
    ctx.quadraticCurveTo(8 + swirl, -4, swirl, 12);
    ctx.quadraticCurveTo(-12 + swirl * 0.5, -4, -12, -24);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Muscular Djinn torso & golden bracers
    ctx.fillStyle = isHit ? '#ffffff' : (e.color || '#f4a261');
    ctx.beginPath();
    ctx.roundRect(-14, -44, 28, 22, 8);
    ctx.fill();
    ctx.stroke();
    // Jeweled Turban Head
    ctx.fillStyle = '#e76f51';
    ctx.beginPath();
    ctx.arc(0, -52, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#fff3bf';
    ctx.beginPath();
    ctx.ellipse(0, -58, 12, 6, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#72efdd';
    ctx.beginPath();
    ctx.arc(4, -58, 3, 0, Math.PI * 2);
    ctx.fill();
    drawEye(ctx, 5, -51, 2.5, 2.6, '#ffe066', isWindup, false);
    ctx.restore();
  }

  function _drawAbyssalNautilus(ctx, e, t, isHit, isChill, isWindup) {
    const hover = Math.sin(t * 4) * 5;
    ctx.save();
    ctx.translate(0, -14 + hover);
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.9;
    // Waving tentacles forward
    for (let i = 0; i < 4; i++) {
      const w = Math.sin(t * 7 + i * 1.2) * 5;
      ctx.strokeStyle = '#a8dadc';
      ctx.lineWidth = 3.6;
      ctx.beginPath();
      ctx.moveTo(10, -12 + i * 4);
      ctx.quadraticCurveTo(22, -10 + i * 4 + w, 28, -6 + i * 4 - w);
      ctx.stroke();
    }
    // Spiral Armored Shell
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.0;
    ctx.fillStyle = isHit ? '#ffffff' : isChill ? '#8fd8ff' : vGrad(ctx, -20, -34, 16, 4, '#a8dadc', e.color || '#3b6ea5', '#1d3557');
    ctx.beginPath();
    ctx.arc(-4, -18, 20, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // Spiral ridge
    ctx.strokeStyle = '#e0fbfc';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(-4, -18, 11, 0, Math.PI * 1.5);
    ctx.stroke();
    drawEye(ctx, 12, -14, 3.2, 3.2, '#ffe066', isWindup, false);
    ctx.restore();
  }

  function _drawRootGuardian(ctx, e, t, isHit, isChill, isWindup) {
    const stride = Math.sin(e.animPhase) * 4.5;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.1;
    // Root legs
    for (const [lx, sy] of [[-12, stride * 0.5], [4, -stride * 0.5]]) {
      ctx.fillStyle = '#4a3219';
      ctx.beginPath();
      ctx.roundRect(lx, -18 + sy, 10, 18, 4);
      ctx.fill();
      ctx.stroke();
    }
    // Gnarled treant bark trunk
    ctx.fillStyle = isHit ? '#ffffff' : isChill ? '#8fd8ff' : vGrad(ctx, -18, -56, 18, -12, '#7c5333', '#52341c', '#2e1c0e');
    ctx.beginPath();
    ctx.roundRect(-18, -56, 36, 40, 8);
    ctx.fill();
    ctx.stroke();
    // Lush leaf canopy crown
    ctx.fillStyle = e.color || '#4f772d';
    ctx.beginPath();
    ctx.arc(-10, -60, 13, 0, Math.PI * 2);
    ctx.arc(8, -62, 14, 0, Math.PI * 2);
    ctx.arc(0, -70, 13, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // Glowing forest-spirit eyes in bark
    ctx.fillStyle = e.accent || '#ecf39e';
    ctx.beginPath();
    ctx.arc(8, -42, 3.0, 0, Math.PI * 2);
    ctx.arc(-2, -42, 2.8, 0, Math.PI * 2);
    ctx.fill();
    // Heavy branch fist
    ctx.save();
    ctx.translate(18, -40);
    ctx.rotate(isWindup ? -1.4 : Math.sin(e.animPhase) * 0.3);
    ctx.fillStyle = '#5c3b1e';
    ctx.beginPath();
    ctx.roundRect(-4, -4, 12, 24, 5);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  function _drawPyromancerOrWarden(ctx, e, t, isHit, isChill, isWindup) {
    const isWarden = e.type === 'eclipse_warden';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.0;
    ctx.fillStyle = isHit ? '#ffffff' : isChill ? '#8fd8ff' : vGrad(ctx, -14, -48, 14, -2, e.color || '#c1121f', '#240046');
    ctx.beginPath();
    ctx.moveTo(-13, -46);
    ctx.lineTo(13, -46);
    ctx.lineTo(18, -2);
    ctx.lineTo(-18, -2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = isWarden ? '#10002b' : '#5c0a12';
    ctx.beginPath();
    ctx.arc(0, -54, 11, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    drawEye(ctx, 5, -54, 2.5, 2.8, e.accent || '#ffb703', true, false);
    if (isWarden) {
      // Crescent Eclipse Halberd
      ctx.strokeStyle = '#e0aaff';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(16, -4);
      ctx.lineTo(20, -64);
      ctx.stroke();
      ctx.fillStyle = '#e0aaff';
      ctx.beginPath();
      ctx.arc(20, -56, 10, -Math.PI * 0.5, Math.PI * 0.5);
      ctx.fill();
    } else {
      // Orbiting Fireballs
      for (let f = 0; f < 2; f++) {
        const a = t * 5 + f * Math.PI;
        ctx.fillStyle = '#ffb703';
        ctx.beginPath();
        ctx.arc(Math.cos(a) * 24, -36 + Math.sin(a) * 9, 5, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  // ==================== REGISTRY & DISPATCH ====================
  const BOSS_DRAWERS = {
    crystal_wyrm_veloria: _drawBossCrystalWyrm,
    flame_abbot_ignis: _drawBossFlameAbbot,
    dread_lord_malakor: _drawBossDreadMalakor,
    mirror_phantom_noir: _drawBossMirrorNoir,
    seraphina_mana_avatar: _drawBossSeraphina,
    chrono_sphinx_aeon: _drawBossChronoSphinx,
    abyssal_kraken_thalassa: _drawBossKraken,
    eclipse_empress_nyx: _drawBossEclipseNyx,
    mana_sovereign_radiance: _drawBossManaRadiance,
    grand_lich_mordecai: _drawBossGrandLich,
    leviathan_empress_scyla: _drawBossLeviathanScyla,
    solar_colossus_helios: _drawBossSolarColossus,
    clockwork_god_aion: _drawBossClockworkAion,
    abyssal_dragon_nyxar: _drawBossAbyssalNyxar,
    world_eater_fenrir: _drawBossFenrir,
    celestial_archon_seraphiel: _drawBossArchonSeraphiel,
    infinite_mana_emperor: _drawBossInfiniteEmperor,
  };

  const MOB_DRAWERS = {
    glacial_yeti: _drawGlacialYeti,
    frost_wisp: _drawFrostWisp,
    magma_beetle: _drawMagmaBeetle,
    golem_sentinel: _drawStoneGolemVariant,
    junkyard_golem: _drawStoneGolemVariant,
    astral_golem: _drawStoneGolemVariant,
    tide_crab: _drawTideCrab,
    siren_spirit: _drawSirenSpirit,
    bramble_stag: _drawQuadrupedBeast,
    mist_kelpie: _drawQuadrupedBeast,
    wind_harpy: _drawHarpyOrGargoyle,
    clockwork_harpy: _drawHarpyOrGargoyle,
    stone_gargoyle: _drawHarpyOrGargoyle,
    ghost_sailor: _drawSpectralOrPirate,
    harbor_corsair: _drawSpectralOrPirate,
    chrono_phantom: _drawSpectralOrPirate,
    astral_seraph: _drawSeraphOrValkyrie,
    celestial_seraph: _drawSeraphOrValkyrie,
    mana_seraphim: _drawSeraphOrValkyrie,
    norn_valkyrie: _drawSeraphOrValkyrie,
    tempest_valkyrie: _drawSeraphOrValkyrie,
    sand_wurm: _drawSerpentOrWurm,
    deepway_basilisk: _drawSerpentOrWurm,
    magma_leviathan: _drawSerpentOrWurm,
    prismatic_hydra: _drawSerpentOrWurm,
    crater_drake: _drawDrakeOrWyrmling,
    void_wyrmling: _drawDrakeOrWyrmling,
    dune_djinn: _drawDuneDjinn,
    abyssal_nautilus: _drawAbyssalNautilus,
    root_guardian: _drawRootGuardian,
    tower_pyromancer: _drawPyromancerOrWarden,
    eclipse_warden: _drawPyromancerOrWarden,
  };

  function drawBestiaryEntity(ctx, e, t, isHit, isChill, isWindup, isLunge) {
    const type = e && e.type;
    if (BOSS_DRAWERS[type]) {
      BOSS_DRAWERS[type](ctx, e, t, isHit, isWindup, isLunge);
      return true;
    }
    if (MOB_DRAWERS[type]) {
      MOB_DRAWERS[type](ctx, e, t, isHit, isChill, isWindup);
      return true;
    }
    return false;
  }

  function hasBespokeRig(type) {
    return Boolean(BOSS_DRAWERS[type] || MOB_DRAWERS[type]);
  }

  function getBestiaryVisualHeight(e) {
    if (!e) return 60;
    if (BOSS_DRAWERS[e.type]) {
      if (e.type === 'infinite_mana_emperor' || e.type === 'seraphina_mana_avatar' || e.type === 'abyssal_dragon_nyxar') return 118;
      if (e.type === 'world_eater_fenrir') return 84;
      return 108;
    }
    if (e.type === 'root_guardian' || e.type === 'golem_sentinel' || e.type === 'junkyard_golem' || e.type === 'astral_golem' || e.type === 'glacial_yeti') return 74;
    if (e.type === 'magma_beetle' || e.type === 'tide_crab' || e.type === 'sand_wurm') return 50;
    if (MOB_DRAWERS[e.type]) return 68;
    return null;
  }

  const api = {
    BOSS_DRAWERS,
    MOB_DRAWERS,
    drawBestiaryEntity,
    hasBespokeRig,
    getBestiaryVisualHeight,
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.LOM = root.LOM || {};
    root.LOM.SpritesBestiary = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
