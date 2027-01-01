/**
 * Fa'Diel Chronicles — Legend of Mana–Inspired 2.5D Painterly Character & Monster Sprite Engine
 * Renders expressive 3.5–4-head chibi-heroic characters, all 6 visible held weapons with
 * elemental infusion & tempering auras, all 5 Hero Outfits, P2 Lumi, all 3 Monster Corral Pets,
 * Workshop Clockwork Golem, all 6 Elemental Mana Spirits, and all 12 bespoke Enemy & Boss rigs
 * with warm sepia-umber hand-inked outlines, gouache gradient shading, and state-reactive poses.
 */
(function (root) {
  const INK = '#2a1c14';
  const INK_SOFT = '#463022';

  const _assetMod =
    typeof module !== 'undefined' && module.exports
      ? require('./asset_loader.js')
      : { AssetLoader: root.LOM && root.LOM.AssetLoader, assets: root.LOM && root.LOM.Assets };
  const AssetLoader = _assetMod.AssetLoader;
  const assets = _assetMod.assets || (AssetLoader ? new AssetLoader() : null);

  const HERO_PALETTES = {
    classic: {
      tunicHi: '#5c83b3', tunicMid: '#3d5a80', tunicLo: '#273a54',
      vest: '#f2e3c2', trim: '#e8b931',
      scarfHi: '#e3645b', scarfLo: '#a1312f',
      hairHi: '#8c583c', hairMid: '#643a24', hairLo: '#432414',
      ribbon: '#f5cb5c', bootHi: '#8a5837', bootLo: '#53321d',
      eye: '#2d6a8e', cloak: '#2f4563',
    },
    forest: {
      tunicHi: '#5ca377', tunicMid: '#3b7a57', tunicLo: '#244d37',
      vest: '#f5eccd', trim: '#e8b931',
      scarfHi: '#f6d55c', scarfLo: '#c98a1e',
      hairHi: '#7b4f36', hairMid: '#5a3825', hairLo: '#3a2215',
      ribbon: '#9ef0c3', bootHi: '#7d5434', bootLo: '#4b311d',
      eye: '#348c55', cloak: '#2c5c41',
    },
    rose: {
      tunicHi: '#83599c', tunicMid: '#5c3b6e', tunicLo: '#392147',
      vest: '#faebf0', trim: '#ffd166',
      scarfHi: '#ff7aa2', scarfLo: '#b53457',
      hairHi: '#eef4fc', hairMid: '#cfdbe8', hairLo: '#99aac2',
      ribbon: '#ffd166', bootHi: '#5b395c', bootLo: '#361f38',
      eye: '#c43b6b', cloak: '#4a295c',
    },
    celestial: {
      tunicHi: '#faf0d2', tunicMid: '#e2cf98', tunicLo: '#b39a5f',
      vest: '#ffffff', trim: '#48e5e0',
      scarfHi: '#72efdd', scarfLo: '#2fa89c',
      hairHi: '#f5cc63', hairMid: '#d49d2d', hairLo: '#9c6c14',
      ribbon: '#ffffff', bootHi: '#b58d4a', bootLo: '#735524',
      eye: '#2ea8a2', cloak: '#d4be80',
    },
    jumi: {
      tunicHi: '#7365c7', tunicMid: '#4b3f94', tunicLo: '#2d2461',
      vest: '#ece9ff', trim: '#72efdd',
      scarfHi: '#cca8ff', scarfLo: '#7c53c2',
      hairHi: '#dfd7ff', hairMid: '#b5a4e6', hairLo: '#7e6db5',
      ribbon: '#72efdd', bootHi: '#4f467a', bootLo: '#2c254d',
      eye: '#5cc8ff', cloak: '#372e73',
    },
  };

  function getElementColor(elId) {
    const meta = root.LOM && root.LOM.Schemas && root.LOM.Schemas.ELEMENT_META;
    if (elId && meta && meta[elId]) return meta[elId].color;
    return null;
  }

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

  function drawGroundedShadow(ctx, x, z, rx, ry, y) {
    const elev = Math.max(0, y || 0);
    const scale = Math.max(0.36, 1 - elev / 155);
    const alphaScale = Math.max(0.32, 1 - elev / 205);
    const srx = Math.max(2, rx * scale);
    const sry = Math.max(1.5, ry * scale);
    ctx.save();
    // 1. Soft angled directional penumbra cast slightly down-right by warm storybook sunlight
    const pen = ctx.createRadialGradient(x + 4, z + 6.5, 1, x + 4, z + 6.5, srx * 1.32);
    pen.addColorStop(0, `rgba(46, 28, 18, ${(0.28 * alphaScale).toFixed(3)})`);
    pen.addColorStop(0.72, `rgba(54, 34, 22, ${(0.14 * alphaScale).toFixed(3)})`);
    pen.addColorStop(1, 'rgba(54, 34, 22, 0)');
    ctx.fillStyle = pen;
    ctx.beginPath();
    ctx.ellipse(x + 4, z + 6.5, srx * 1.32, sry * 1.28, 0.06, 0, Math.PI * 2);
    ctx.fill();
    // 2. Crisp core contact umbra directly beneath boots/feet for strong grounded weight!
    const core = ctx.createRadialGradient(x, z + 5, 1, x, z + 5, srx * 0.88);
    core.addColorStop(0, `rgba(34, 20, 12, ${(0.48 * alphaScale).toFixed(3)})`);
    core.addColorStop(0.70, `rgba(42, 24, 14, ${(0.24 * alphaScale).toFixed(3)})`);
    core.addColorStop(1, 'rgba(42, 24, 14, 0)');
    ctx.fillStyle = core;
    ctx.beginPath();
    ctx.ellipse(x, z + 5, srx * 0.92, sry * 0.88, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  /** Draw a Legend of Mana stylized anime eye with iris color, pupil & dual catchlights */
  function drawManaEye(ctx, x, y, rX, rY, irisColor, mode, facing) {
    ctx.save();
    ctx.translate(x, y);
    if (mode === 'hurt') {
      // Comic wincing '>' / '<' eye
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-rX, -rY * 0.7);
      ctx.lineTo(rX * 0.6, 0);
      ctx.lineTo(-rX, rY * 0.7);
      ctx.stroke();
      ctx.restore();
      return;
    }
    if (mode === 'blink') {
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.9;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-rX, 0.5);
      ctx.quadraticCurveTo(0, rY * 0.6, rX, 0.5);
      ctx.stroke();
      ctx.restore();
      return;
    }
    // Sclera
    ctx.fillStyle = '#fffdf8';
    ctx.beginPath();
    ctx.ellipse(0, 0, rX, rY, 0, 0, Math.PI * 2);
    ctx.fill();
    // Colored iris
    ctx.fillStyle = irisColor || '#2d6a8e';
    ctx.beginPath();
    ctx.ellipse(facing * 0.4, 0.3, rX * 0.78, rY * 0.86, 0, 0, Math.PI * 2);
    ctx.fill();
    // Deep upper pupil crescent
    ctx.fillStyle = '#1b1412';
    ctx.beginPath();
    ctx.ellipse(facing * 0.4, -0.3, rX * 0.48, rY * 0.52, 0, 0, Math.PI * 2);
    ctx.fill();
    // Dual glossy catchlights
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(-rX * 0.25, -rY * 0.35, Math.max(1.0, rX * 0.34), 0, Math.PI * 2);
    ctx.arc(rX * 0.28, rY * 0.32, Math.max(0.65, rX * 0.18), 0, Math.PI * 2);
    ctx.fill();
    // Crisp top lash / fierce brow when attacking
    ctx.strokeStyle = INK;
    ctx.lineWidth = mode === 'fierce' ? 2.1 : 1.6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    if (mode === 'fierce') {
      ctx.moveTo(-rX * 1.15, -rY * 0.95);
      ctx.lineTo(rX * 1.05, -rY * 0.35);
    } else {
      ctx.arc(0, 0.2, rX * 1.05, Math.PI * 1.1, Math.PI * 1.92);
    }
    ctx.stroke();
    ctx.restore();
  }

  /** Draw one of the 6 iconic Legend of Mana weapons in hand (local space: hilt at 0,0 pointing +X/-Y) */
  function drawHeroWeapon(ctx, wcId, opts) {
    const aura = opts.bladeAura || null;
    const elCol = (aura && aura.tier >= 1 ? aura.primaryColor : null) || opts.elColor || null;
    const tLv = opts.temperLevel || 0;
    const chargeGlow = opts.chargePct || 0;
    const auraCol = chargeGlow >= 1
      ? '#ffe066'
      : (aura && aura.tier >= 1 ? aura.primaryColor : null) || elCol || (tLv >= 9 ? '#72efdd' : tLv >= 6 ? '#ffe066' : tLv >= 3 ? '#f4a261' : null);

    ctx.save();
    if (auraCol && (tLv >= 3 || elCol || chargeGlow > 0.2 || (aura && aura.tier >= 1))) {
      ctx.shadowColor = auraCol;
      ctx.shadowBlur = chargeGlow >= 1 ? 16 : (aura && aura.glowStrength ? Math.round(aura.glowStrength * 1.1) : tLv >= 6 ? 11 : 7);
    }

    if (wcId === 'spear') {
      // Mahogany & Brass Gale Lance with fluttering silk pennant
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.6;
      ctx.fillStyle = vGrad(ctx, -22, -2, -22, 2, '#9e683e', '#693f22');
      ctx.beginPath();
      ctx.roundRect(-24, -2.2, 54, 4.4, 2);
      ctx.fill();
      ctx.stroke();
      // Fluttering crimson/gold pennant
      const fl = Math.sin((opts.time || 0) * 11) * 4;
      ctx.fillStyle = elCol || '#e05a47';
      ctx.beginPath();
      ctx.moveTo(22, 2);
      ctx.quadraticCurveTo(14, 11 + fl * 0.5, 4, 13 + fl);
      ctx.lineTo(10, 4);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Brass collar
      ctx.fillStyle = '#f2c14e';
      ctx.fillRect(24, -4, 5, 8);
      ctx.strokeRect(24, -4, 5, 8);
      // Leaf spearhead
      ctx.fillStyle = vGrad(ctx, 28, -7, 28, 7, '#ffffff', elCol || '#cde5f5', '#688ea8');
      ctx.beginPath();
      ctx.moveTo(29, -5.5);
      ctx.quadraticCurveTo(40, -6.5, 50, 0);
      ctx.quadraticCurveTo(40, 6.5, 29, 5.5);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else if (wcId === 'hammer') {
      // Gnome Rune-Stone & Brass Banded Warhammer
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.7;
      ctx.fillStyle = '#804f2c';
      ctx.beginPath();
      ctx.roundRect(-10, -2.6, 34, 5.2, 2);
      ctx.fill();
      ctx.stroke();
      // Oversized storybook mallet head
      ctx.fillStyle = vGrad(ctx, 18, -14, 18, 14, '#dcd2be', '#9e927c', '#695f4e');
      ctx.beginPath();
      ctx.roundRect(17, -14, 18, 28, 5);
      ctx.fill();
      ctx.stroke();
      // Brass reinforcement bands + glowing rune gem
      ctx.fillStyle = '#e8b931';
      ctx.fillRect(17, -11, 18, 4);
      ctx.fillRect(17, 7, 18, 4);
      ctx.strokeRect(17, -11, 18, 4);
      ctx.strokeRect(17, 7, 18, 4);
      ctx.fillStyle = elCol || '#72efdd';
      ctx.beginPath();
      ctx.arc(26, 0, 4.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else if (wcId === 'bow') {
      // Recurved Sylph Longbow + taut string & nocked Mana arrow
      ctx.strokeStyle = '#5c3419';
      ctx.lineWidth = 4.6;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(4, -22);
      ctx.quadraticCurveTo(19, -11, 13, 0);
      ctx.quadraticCurveTo(19, 11, 4, 22);
      ctx.stroke();
      ctx.strokeStyle = '#e8b931';
      ctx.lineWidth = 2;
      ctx.stroke();
      // Bowstring
      ctx.strokeStyle = '#fff9dc';
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(4, -21);
      ctx.lineTo(opts.isDrawing ? -6 : 3, 0);
      ctx.lineTo(4, 21);
      ctx.stroke();
      // Nocked luminous arrow
      ctx.strokeStyle = elCol || '#ffe066';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(opts.isDrawing ? -6 : 2, 0);
      ctx.lineTo(24, 0);
      ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.moveTo(27, 0);
      ctx.lineTo(20, -3.5);
      ctx.lineTo(20, 3.5);
      ctx.closePath();
      ctx.fill();
    } else if (wcId === 'gloves') {
      // Oversized Brass-Studded Tiger Knuckle Gauntlet
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.8;
      ctx.fillStyle = vGrad(ctx, -4, -8, 12, 8, '#f0c451', '#c78128', '#7a4712');
      ctx.beginPath();
      ctx.roundRect(-2, -7.5, 16, 15, 6);
      ctx.fill();
      ctx.stroke();
      // Glowing energy knuckle studs
      ctx.fillStyle = elCol || '#ff9aa2';
      for (const ky of [-4, 0, 4]) {
        ctx.beginPath();
        ctx.arc(12, ky, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (wcId === 'staff') {
      // Twisted Archmage Lumina Rod with floating Mana Crescent & Orb
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.7;
      ctx.fillStyle = '#7c4c2a';
      ctx.beginPath();
      ctx.roundRect(-16, -2.3, 42, 4.6, 2);
      ctx.fill();
      ctx.stroke();
      // Golden crescent cradle
      ctx.strokeStyle = '#f2c14e';
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.arc(31, 0, 8.5, -Math.PI * 0.72, Math.PI * 0.72);
      ctx.stroke();
      // Pulsing levitating Mana orb
      const pulse = 5.4 + Math.sin((opts.time || 0) * 6) * 0.9;
      ctx.fillStyle = rGrad(ctx, 29, -2, 1, 31, 0, pulse, '#ffffff', elCol || '#c59bff', '#5a3a9c');
      ctx.beginPath();
      ctx.arc(31, 0, pulse, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.3;
      ctx.stroke();
    } else {
      // Classic Legend of Mana Broad-Leaf Mana Sword!
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.7;
      // Pommel + Leather Grip
      ctx.fillStyle = '#5c3820';
      ctx.fillRect(-10, -2.5, 11, 5);
      ctx.strokeRect(-10, -2.5, 11, 5);
      ctx.fillStyle = '#f2c14e';
      ctx.beginPath();
      ctx.arc(-11, 0, 3.6, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Ornate Winged Mana Crossguard + Emerald Gem
      ctx.fillStyle = vGrad(ctx, 0, -10, 4, 10, '#ffe896', '#d99a26');
      ctx.beginPath();
      ctx.moveTo(0, -10);
      ctx.lineTo(5, -7);
      ctx.lineTo(5, 7);
      ctx.lineTo(0, 10);
      ctx.lineTo(-2, 5);
      ctx.lineTo(-2, -5);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = elCol || '#4cc98f';
      ctx.beginPath();
      ctx.arc(1.5, 0, 2.7, 0, Math.PI * 2);
      ctx.fill();
      // Broad leaf blade with bright fuller shine
      ctx.fillStyle = vGrad(ctx, 5, -6, 5, 6, '#ffffff', elCol ? '#eef8ff' : '#dce8f2', elCol || '#7e9bb5');
      ctx.beginPath();
      ctx.moveTo(5, -4.5);
      ctx.lineTo(29, -6.2);
      ctx.quadraticCurveTo(37, -4.5, 42, 0);
      ctx.quadraticCurveTo(37, 4.5, 29, 6.2);
      ctx.lineTo(5, 4.5);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Central specular spine
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(7, -0.5);
      ctx.lineTo(35, -0.5);
      ctx.stroke();
    }
    ctx.restore();
  }

  /**
   * 1. HERO — Full Legend of Mana 3.5-Head Chibi-Heroic Protagonist (~74px tall)
   */
  function drawHero(ctx, p, heroState, combat) {
    const t = combat ? combat.time : p.animPhase * 0.2;
    const customHeroSprite = assets.getSprite('hero');
    if (customHeroSprite) {
      drawGroundedShadow(ctx, p.x, p.z, 22, 8, p.y);
      ctx.save();
      ctx.translate(p.x, p.z - (p.y || 0));
      ctx.scale(p.facing || 1, 1);
      if (p.invulnTimer > 0 && Math.floor(t * 20) % 2 === 0) ctx.globalAlpha = 0.65;
      ctx.drawImage(customHeroSprite, -34, -72, 68, 72);
      ctx.restore();
      return;
    }
    const outfitId = (heroState && heroState.outfitId) || 'classic';
    const pal = HERO_PALETTES[outfitId] || HERO_PALETTES.classic;
    const wcId = (heroState && heroState.weapon && heroState.weapon.classId) || 'sword';
    const tLv = (heroState && heroState.weapon && heroState.weapon.temperLevel) || 0;
    const elId = heroState && heroState.weapon && heroState.weapon.infusedElement;
    const elColor = getElementColor(elId);

    // Expressive silhouette watercolor afterimages (uses real painted Hero sprite when available!)
    const Sheets = root.LOM && root.LOM.SpritesSheets;
    for (const a of p.afterimages || []) {
      if (Sheets && Sheets.drawHeroAfterimage && Sheets.drawHeroAfterimage(ctx, a, p)) continue;
      ctx.save();
      ctx.translate(a.x, a.z - 2);
      ctx.scale(a.facing || 1, 1);
      ctx.globalAlpha = a.alpha * 0.55;
      ctx.fillStyle = a.prism ? '#72efdd' : '#ffe896';
      // Flowing silhouette
      ctx.beginPath();
      ctx.moveTo(-14, -4);
      ctx.lineTo(-10, -34);
      ctx.arc(0, -47, 13, Math.PI * 0.9, Math.PI * 2.1);
      ctx.lineTo(13, -4);
      ctx.closePath();
      ctx.fill();
      // Trailing scarf ribbon
      ctx.beginPath();
      ctx.moveTo(-6, -34);
      ctx.quadraticCurveTo(-24, -30, -32, -16);
      ctx.lineTo(-14, -20);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    drawGroundedShadow(ctx, p.x, p.z, 24, 8.5, p.y);

    // Real-time Dual-Tail Verlet Cloth Physics Scarf Ribbons trailing behind Hero in world space!
    if (Array.isArray(p.scarfNodes2) && p.scarfNodes2.length >= 3) {
      const sn2 = p.scarfNodes2;
      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.strokeStyle = INK;
      ctx.lineWidth = p.state === 'dash' ? 8.2 : 6.6;
      ctx.beginPath();
      ctx.moveTo(sn2[0].x, sn2[0].y);
      for (let si = 1; si < sn2.length - 1; si++) {
        ctx.quadraticCurveTo(sn2[si].x, sn2[si].y, (sn2[si].x + sn2[si + 1].x) * 0.5, (sn2[si].y + sn2[si + 1].y) * 0.5);
      }
      ctx.lineTo(sn2[sn2.length - 1].x, sn2[sn2.length - 1].y);
      ctx.stroke();
      ctx.strokeStyle = pal.scarfLo || '#a1312f';
      ctx.lineWidth = p.state === 'dash' ? 5.6 : 4.2;
      ctx.stroke();
      ctx.restore();
    }
    if (Array.isArray(p.scarfNodes) && p.scarfNodes.length >= 4) {
      const sn = p.scarfNodes;
      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      // Warm hand-inked dark sepia contour behind ribbon
      ctx.strokeStyle = INK;
      ctx.lineWidth = p.state === 'dash' ? 11.5 : 9.2;
      ctx.beginPath();
      ctx.moveTo(sn[0].x, sn[0].y);
      for (let si = 1; si < sn.length - 1; si++) {
        const mx = (sn[si].x + sn[si + 1].x) * 0.5;
        const my = (sn[si].y + sn[si + 1].y) * 0.5;
        ctx.quadraticCurveTo(sn[si].x, sn[si].y, mx, my);
      }
      ctx.lineTo(sn[sn.length - 1].x, sn[sn.length - 1].y);
      ctx.stroke();

      // Gouache gradient scarf ribbon fill
      const sg = ctx.createLinearGradient(sn[0].x, sn[0].y, sn[sn.length - 1].x, sn[sn.length - 1].y);
      sg.addColorStop(0, pal.scarfHi || '#e3645b');
      sg.addColorStop(1, pal.scarfLo || '#a1312f');
      ctx.strokeStyle = sg;
      ctx.lineWidth = p.state === 'dash' ? 8.2 : 6.4;
      ctx.stroke();

      // Sunlit upper silk edge highlight
      ctx.strokeStyle = 'rgba(255, 246, 214, 0.45)';
      ctx.lineWidth = 2.0;
      ctx.beginPath();
      ctx.moveTo(sn[0].x, sn[0].y - 1.8);
      for (let si = 1; si < sn.length - 1; si++) {
        const mx = (sn[si].x + sn[si + 1].x) * 0.5;
        const my = (sn[si].y + sn[si + 1].y) * 0.5 - 1.5;
        ctx.quadraticCurveTo(sn[si].x, sn[si].y - 1.5, mx, my);
      }
      ctx.stroke();
      ctx.restore();
    }

    // Real World-Space Multi-Point Weapon Blade-Trail Ribbon (distinct geometry per weapon class!)
    if (Array.isArray(p.bladeTrail) && p.bladeTrail.length >= 2) {
      const bt = p.bladeTrail;
      ctx.save();
      for (let bi = 1; bi < bt.length; bi++) {
        const a = bt[bi - 1];
        const b = bt[bi];
        const alpha = Math.max(0, Math.min(1, b.life / Math.max(0.01, b.maxLife)));
        const col = b.color || '#ffe066';
        const wc = b.wcId || wcId || 'sword';
        if (wc === 'spear' || wc === 'bow') {
          // Piercing Star-Lance Needle Beam / Luminous Light-Arrow Streak
          ctx.globalAlpha = alpha * 0.58;
          ctx.strokeStyle = col;
          ctx.lineWidth = wc === 'spear' ? 7.5 * alpha + 2.5 : 4.2 * alpha + 1.5;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(a.baseX, a.baseY);
          ctx.lineTo(b.tipX, b.tipY);
          ctx.stroke();
          ctx.globalAlpha = alpha * 0.94;
          ctx.strokeStyle = '#fffef2';
          ctx.lineWidth = 2.2 * alpha + 0.8;
          ctx.beginPath();
          ctx.moveTo(a.tipX, a.tipY);
          ctx.lineTo(b.tipX, b.tipY);
          ctx.stroke();
        } else if (wc === 'gloves') {
          // Rapid Twin Shockwave Impact Rings along the strike arc
          ctx.globalAlpha = alpha * 0.68;
          ctx.strokeStyle = col;
          ctx.lineWidth = 2.6 * alpha + 1.0;
          ctx.beginPath();
          ctx.arc(b.tipX, b.tipY, 7 + (1 - alpha) * 14, 0, Math.PI * 2);
          ctx.stroke();
          ctx.globalAlpha = alpha * 0.88;
          ctx.fillStyle = '#fffef2';
          ctx.beginPath();
          ctx.arc(b.tipX, b.tipY, 2.8 * alpha + 1.0, 0, Math.PI * 2);
          ctx.fill();
        } else if (wc === 'staff') {
          // Swirling Starlight Orbs + Ethereal Arcane Stardust Trail
          ctx.globalAlpha = alpha * 0.42;
          ctx.strokeStyle = col;
          ctx.lineWidth = 5.5 * alpha + 1.5;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(a.tipX, a.tipY);
          ctx.lineTo(b.tipX, b.tipY);
          ctx.stroke();
          ctx.globalAlpha = alpha * 0.92;
          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.arc(b.tipX, b.tipY, 4.2 * alpha + 1.2, 0, Math.PI * 2);
          ctx.fill();
        } else {
          // Sword & Hammer Sweeping Gouache Crescent Ribbon (+ extra molten shock-core for Hammer)
          ctx.globalAlpha = alpha * (wc === 'hammer' ? 0.58 : 0.48);
          ctx.fillStyle = col;
          ctx.beginPath();
          ctx.moveTo(a.baseX, a.baseY);
          ctx.lineTo(a.tipX, a.tipY);
          ctx.lineTo(b.tipX, b.tipY);
          ctx.lineTo(b.baseX, b.baseY);
          ctx.closePath();
          ctx.fill();
          ctx.globalAlpha = alpha * 0.90;
          ctx.strokeStyle = '#fffef2';
          ctx.lineWidth = (wc === 'hammer' ? 3.8 : 2.6) * alpha + 1.0;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(a.tipX, a.tipY);
          ctx.lineTo(b.tipX, b.tipY);
          ctx.stroke();
        }
      }
      ctx.restore();
    }

    const moving = p.state === 'move';
    const dashing = p.state === 'dash';
    const rolling = p.state === 'roll';
    const spinning = p.state === 'spin';
    const counterStance = p.state === 'counter_stance';
    const backflipping = p.state === 'backflip';
    const jumping = (p.y || 0) > 8 && !backflipping;
    const attacking = p.state === 'attack' || p.state === 'heavy';
    const isHeavyWindup = p.state === 'heavy' && p.attackPhase === 'startup';
    const guarding = p.state === 'guard';
    const hurt = p.state === 'hurt';
    const special = p.state === 'special';
    const chargePct = Math.min(1, (p.chargeTime || 0) / 0.45);
    const bladeAura = combat && combat.heroStats && combat.heroStats.bladeAura;

    const walkCycle = moving ? p.animPhase : 0;
    const stride = moving ? Math.sin(walkCycle) : 0;
    const strideCos = moving ? Math.cos(walkCycle) : 0;
    const airVy = p.vy || 0;
    const inAir = (p.y || 0) > 4;
    const landPct = Math.max(0, Math.min(1, (p.landSquash || 0) / 0.18));
    const bob = inAir ? 0 : moving ? Math.abs(Math.sin(walkCycle)) * 5.2 : Math.sin(t * 3.2) * 1.8;
    const py = p.z - (p.y || 0) - bob;

    // Fluid anime squash-and-stretch physics (landing impact, jump stretch, breathing, windup coil, attack pop, hurt recoil!)
    let bodySx = 1.0;
    let bodySy = 1.0;
    if (landPct > 0) {
      const sq = Math.sin(landPct * Math.PI);
      bodySx = 1 + sq * 0.19;
      bodySy = 1 - sq * 0.17;
    } else if (inAir) {
      const airStretch = Math.max(-0.1, Math.min(0.14, airVy / 700));
      bodySx = 1 - airStretch * 0.7;
      bodySy = 1 + airStretch;
    } else if (isHeavyWindup || chargePct > 0.15) {
      bodySx = 1.08 + chargePct * 0.05;
      bodySy = 0.92 - chargePct * 0.04;
    } else if (attacking) {
      const sv = p.slashVisual;
      const prog = sv && sv.maxTimer > 0 ? 1 - sv.timer / sv.maxTimer : 0.5;
      const pop = Math.sin(prog * Math.PI);
      bodySx = 1 + pop * 0.10;
      bodySy = 1 - pop * 0.06;
    } else if (dashing) {
      bodySx = 1.15;
      bodySy = 0.88;
    } else if (hurt) {
      bodySx = 0.90;
      bodySy = 1.08;
    } else if (moving) {
      const bounce = Math.abs(stride);
      bodySx = 1 + (1 - bounce) * 0.05 - bounce * 0.03;
      bodySy = 1 - (1 - bounce) * 0.04 + bounce * 0.05;
    } else {
      const breath = Math.sin(t * 3.2);
      bodySx = 1 + breath * 0.022;
      bodySy = 1 - breath * 0.022;
    }

    const clsHud = combat && combat.getHeroClassHudSnapshot ? combat.getHeroClassHudSnapshot() : null;
    const armHud = combat && combat.getArmorSmithyHudSnapshot ? combat.getArmorSmithyHudSnapshot() : null;
    const cloakLift = inAir ? Math.max(-10, Math.min(12, -airVy * 0.035)) : 0;

    ctx.save();
    ctx.translate(p.x, py);

    if (p.invuln > 0 && Math.floor(p.invuln * 24) % 2 === 0 && !dashing && !rolling) {
      ctx.globalAlpha = 0.58;
    }

    // 8-Spirit Forged Blade Aura & Tempered Aura
    if ((bladeAura && bladeAura.tier >= 1) || tLv >= 3) {
      const auraColor = (bladeAura && bladeAura.tier >= 1 ? bladeAura.primaryColor : null) || (tLv >= 9 ? '#72efdd' : tLv >= 6 ? '#ffe066' : '#f4a261');
      ctx.save();
      ctx.globalAlpha = 0.24 + Math.sin(t * 4.5) * 0.08;
      ctx.strokeStyle = auraColor;
      ctx.lineWidth = (bladeAura && bladeAura.tier >= 3) || tLv >= 9 ? 3.2 : 2.2;
      ctx.beginPath();
      ctx.ellipse(0, -28, 25, 36, 0, 0, Math.PI * 2);
      ctx.stroke();
      if (bladeAura && bladeAura.tier >= 2) {
        const orbs = Math.min(4, bladeAura.tier);
        for (let oi = 0; oi < orbs; oi++) {
          const oa = t * 3.2 + (oi * Math.PI * 2) / orbs;
          ctx.fillStyle = oi % 2 === 0 ? bladeAura.primaryColor : bladeAura.secondaryColor;
          ctx.beginPath();
          ctx.arc(Math.cos(oa) * 26, -28 + Math.sin(oa) * 12, 3.0, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.restore();
    }

    // Mana Overdrive Blazing Prism Aura
    if (p.overdriveTimer > 0) {
      ctx.save();
      ctx.globalAlpha = 0.30 + Math.sin(t * 10) * 0.10;
      const odG = rGrad(ctx, 0, -30, 5, 0, -30, 44, '#ffe066', '#72efdd', 'rgba(255, 224, 102, 0)');
      ctx.fillStyle = odG;
      ctx.beginPath();
      ctx.arc(0, -30, 44, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Hold-to-Charge Heavy Power Ring beneath Hero
    if ((p.chargeTime || 0) > 0.08) {
      const ready = chargePct >= 1;
      ctx.save();
      ctx.strokeStyle = ready ? '#ffe066' : '#72efdd';
      ctx.lineWidth = ready ? 3.5 : 2.2;
      ctx.beginPath();
      ctx.ellipse(0, 2, 28, 10.5, 0, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * chargePct);
      ctx.stroke();
      if (ready) {
        ctx.fillStyle = '#ffe066';
        ctx.font = 'bold 10px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.fillText('⚡ CHARGED!', 0, -78);
      }
      ctx.restore();
    }

    // Shadowstep Counter-Crit Halo
    if ((p.shadowstepCritTimer || 0) > 0) {
      ctx.save();
      ctx.strokeStyle = '#e0aaff';
      ctx.lineWidth = 2.6;
      ctx.setLineDash([5, 4]);
      ctx.beginPath();
      ctx.ellipse(0, -28, 29, 40, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = '#ffe066';
      ctx.font = 'bold 9.5px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText('★ CRIT READY', 0, -72);
      ctx.restore();
    }

    // Dynamic body lean, squash-and-stretch & scale (flip along X by facing so all parts mirror cleanly!)
    ctx.save();
    ctx.scale((p.facing || 1) * bodySx, bodySy);
    const flipRot = backflipping
      ? -(1 - Math.max(0, (p.stateTimer || 0) / 0.30)) * Math.PI * 2
      : rolling
        ? (1 - Math.max(0, (p.stateTimer || 0) / 0.28)) * Math.PI * 2
        : 0;
    const lean = backflipping || rolling
      ? 0
      : dashing
        ? 0.27
        : hurt
          ? -0.26
          : isHeavyWindup
            ? -0.26
            : guarding || counterStance
              ? -0.10
              : attacking
                ? (p.comboStep === 2 ? -0.06 : 0.19)
                : jumping
                  ? (airVy > 0 ? 0.12 : -0.06)
                  : moving
                    ? 0.10 + Math.abs(stride) * 0.03
                    : Math.sin(t * 3.2) * 0.015;
    const crouchY = guarding || counterStance ? 4.5 : dashing || rolling ? 5.5 : isHeavyWindup ? 4 : landPct > 0 ? landPct * 4 : 0;
    ctx.translate(0, crouchY);
    if (backflipping || rolling) {
      ctx.translate(0, -26);
      ctx.rotate(flipRot);
      ctx.translate(0, 26);
    } else {
      ctx.rotate(lean);
    }

    // Prefer our hand-painted 8-frame Legend of Mana Hero sprite sheet with 16-slice spine mesh!
    const drewPaintedHero = Boolean(Sheets && Sheets.drawHeroSprite && Sheets.drawHeroSprite(ctx, p, heroState, combat, { size: 116 }));
    if (!drewPaintedHero) {

    // 1. MULTI-SEGMENT PHYSICS-WAVE STORYBOOK SCARF (Behind Back — reacts to dash, run & falling velocity!)
    const scarfWave = Math.sin(t * (moving || dashing ? 14 : 4.2)) * (dashing ? 8.5 : moving ? 5.5 : 3.5);
    const scarfWave2 = Math.sin(t * (moving || dashing ? 14 : 4.2) - 1.1) * (dashing ? 9.5 : 5);
    const scarfExt = dashing ? 16 : moving ? 8 : inAir ? 6 : 0;
    ctx.fillStyle = vGrad(ctx, -6, -38, -36 - scarfExt, -16 - cloakLift, pal.scarfHi, pal.scarfLo);
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.8;
    // Upper scarf tail
    ctx.beginPath();
    ctx.moveTo(-5, -36);
    ctx.quadraticCurveTo(-20 - scarfExt * 0.55, -38 + scarfWave * 0.6 - cloakLift * 0.6, -36 - scarfExt, -24 + scarfWave2 - cloakLift);
    ctx.quadraticCurveTo(-24 - scarfExt * 0.4, -21 + scarfWave * 0.5 - cloakLift * 0.4, -10, -27);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Lower flutter ribbon
    ctx.beginPath();
    ctx.moveTo(-6, -32);
    ctx.quadraticCurveTo(-18 - scarfExt * 0.45, -24 - scarfWave * 0.4 - cloakLift * 0.5, -30 - scarfExt * 0.75, -10 - scarfWave2 * 0.6 - cloakLift * 0.8);
    ctx.lineTo(-14, -18);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // 2. TRAVELER'S BACK CAPELET / CLASS MANTLE HEM
    ctx.fillStyle = (clsHud && clsHud.tier >= 3 && clsHud.color) ? vGrad(ctx, -7, -36, -18, -8, clsHud.color, pal.cloak) : pal.cloak;
    ctx.beginPath();
    ctx.moveTo(-7, -35);
    ctx.quadraticCurveTo(-20 - scarfExt * 0.25, -22 - cloakLift * 0.4, -18 - scarfExt * 0.45, -8 + scarfWave * 0.3 - cloakLift * 0.6);
    ctx.quadraticCurveTo(-7, -6, 5, -10);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // 3. ARTICULATED 2-JOINT BACK LEG (Hip -> Knee Bend -> Cuffed Boot!)
    const backHipAngle = inAir ? 0.55 : dashing ? 0.75 : guarding ? 0.35 : -stride * 0.58;
    const backKneeAngle = inAir ? -0.85 : dashing ? -0.45 : moving ? -Math.max(0, strideCos) * 0.68 : 0.05;
    ctx.save();
    ctx.translate(-5, -15);
    ctx.rotate(backHipAngle);
    ctx.fillStyle = pal.tunicLo;
    ctx.beginPath();
    ctx.roundRect(-4.2, -1, 8.4, 9.5, 3.5);
    ctx.fill();
    ctx.stroke();
    ctx.translate(0, 7.5);
    ctx.rotate(backKneeAngle);
    ctx.fillStyle = pal.bootLo;
    ctx.beginPath();
    ctx.roundRect(-4.5, -1, 9.2, 10.5, 3.5);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = pal.bootHi;
    ctx.beginPath();
    ctx.ellipse(2.2, 9.2, 6.4, 3.8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = pal.vest;
    ctx.fillRect(-5, -1.5, 10.2, 3.4);
    ctx.strokeRect(-5, -1.5, 10.2, 3.4);
    ctx.restore();

    // 4. ARTICULATED BACK ARM (Upper Arm + Forearm + Hand)
    ctx.save();
    ctx.translate(-9, -31);
    ctx.rotate(inAir ? -0.65 : moving ? stride * 0.52 : guarding ? -0.45 : attacking ? -0.65 : 0.22);
    ctx.fillStyle = pal.tunicLo;
    ctx.beginPath();
    ctx.roundRect(-3.6, -2, 7.6, 13.5, 3.5);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#fbe0c4';
    ctx.beginPath();
    ctx.arc(0, 11.5, 3.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    if (wcId === 'gloves') {
      ctx.fillStyle = '#e8b931';
      ctx.beginPath();
      ctx.arc(1, 12.2, 5.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
    ctx.restore();

    // 5. ARTICULATED 2-JOINT FRONT LEG (Hip -> Knee Bend -> Cuffed Boot with Heel Lift!)
    const frontHipAngle = inAir ? -0.62 : dashing ? -0.65 : guarding ? -0.32 : stride * 0.62;
    const frontKneeAngle = inAir ? 0.85 : dashing ? 0.45 : moving ? -Math.max(0, -strideCos) * 0.72 : -0.04;
    ctx.save();
    ctx.translate(4.5, -15);
    ctx.rotate(frontHipAngle);
    ctx.fillStyle = pal.tunicMid;
    ctx.beginPath();
    ctx.roundRect(-4.4, -1, 8.8, 9.5, 3.5);
    ctx.fill();
    ctx.stroke();
    ctx.translate(0, 7.5);
    ctx.rotate(frontKneeAngle);
    ctx.fillStyle = vGrad(ctx, -4.5, -1, 5, 10, pal.bootHi, pal.bootLo);
    ctx.beginPath();
    ctx.roundRect(-4.8, -1, 9.6, 10.5, 3.5);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = pal.bootHi;
    ctx.beginPath();
    ctx.ellipse(2.6, 9.4, 6.8, 4.1, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = pal.vest;
    ctx.fillRect(-5.2, -1.5, 10.6, 3.6);
    ctx.strokeRect(-5.2, -1.5, 10.6, 3.6);
    ctx.restore();

    // 6. LAYERED LEGEND-OF-MANA TRAVELER TUNIC & PLEATED HEM
    ctx.fillStyle = vGrad(ctx, -13, -36, 13, -10, pal.tunicHi, pal.tunicMid, pal.tunicLo);
    ctx.beginPath();
    ctx.moveTo(-10, -36);
    ctx.lineTo(10, -36);
    ctx.lineTo(14, -12);
    ctx.quadraticCurveTo(0, -8, -14, -12);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Gold scalloped hem trim
    ctx.strokeStyle = pal.trim;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(-13, -13);
    ctx.quadraticCurveTo(0, -9.5, 13, -13);
    ctx.stroke();
    // Cream ruffled inner shirt V-front & leather bandolier
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.5;
    ctx.fillStyle = pal.vest;
    ctx.beginPath();
    ctx.moveTo(-4, -36);
    ctx.lineTo(5, -36);
    ctx.lineTo(2, -23);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Leather belt + brass buckle + side pouch
    ctx.fillStyle = '#5c3419';
    ctx.fillRect(-12, -20, 24, 4.6);
    ctx.strokeRect(-12, -20, 24, 4.6);
    ctx.fillStyle = pal.trim;
    ctx.fillRect(1, -20.8, 6, 6.2);
    ctx.strokeRect(1, -20.8, 6, 6.2);
    // Side adventure pouch
    ctx.fillStyle = '#9e6234';
    ctx.beginPath();
    ctx.roundRect(-12.5, -18, 7.5, 7.5, 2.5);
    ctx.fill();
    ctx.stroke();
    // Wrapped scarf collar around neck
    ctx.fillStyle = pal.scarfHi;
    ctx.beginPath();
    ctx.roundRect(-10.5, -39, 21, 6.5, 3);
    ctx.fill();
    ctx.stroke();

    // 7. EXPRESSIVE LEGEND-OF-MANA HEAD, HAIR & HEADBAND RIBBON
    const headY = -50;
    // Back hair volume behind face
    ctx.fillStyle = pal.hairLo;
    ctx.beginPath();
    ctx.arc(-2, headY - 1, 14.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // Soft peach storybook face
    ctx.fillStyle = rGrad(ctx, 3, headY - 3, 2, 0, headY, 15, '#fff0de', '#fbe0c4', '#e8be96');
    ctx.beginPath();
    ctx.ellipse(1, headY + 1, 12.2, 11.8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // Cute ear
    ctx.fillStyle = '#f5cfa8';
    ctx.beginPath();
    ctx.arc(-9.5, headY + 2, 3.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // Rosy storybook blush cheek
    ctx.fillStyle = 'rgba(235, 118, 120, 0.45)';
    ctx.beginPath();
    ctx.ellipse(8.2, headY + 5.2, 3.2, 1.8, 0, 0, Math.PI * 2);
    ctx.fill();
    // Expressive eyes (blink naturally every 3.5s, fierce when attacking/charging!)
    const isBlink = !hurt && !attacking && (t % 3.6 > 3.46);
    const eyeMode = hurt ? 'hurt' : isBlink ? 'blink' : (attacking || chargePct > 0.3 || special) ? 'fierce' : 'normal';
    drawManaEye(ctx, 6.5, headY + 1.5, 3.1, 3.8, pal.eye, eyeMode, 1);
    drawManaEye(ctx, -1.5, headY + 1.8, 2.5, 3.3, pal.eye, eyeMode, 1);
    // Expressive little mouth
    ctx.strokeStyle = '#7c4430';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    if (hurt) {
      ctx.arc(4.5, headY + 7.6, 2.2, Math.PI, Math.PI * 2);
    } else if (attacking || special) {
      ctx.fillStyle = '#a83c3c';
      ctx.ellipse(5, headY + 7.5, 2.6, 2.0, 0, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.moveTo(3, headY + 7.2);
      ctx.quadraticCurveTo(5.2, headY + 8.6, 7.2, headY + 7.0);
    }
    ctx.stroke();

    // Swept spiky Legend of Mana bangs & hair crown (dynamic air-velocity bounce!)
    const hairLift = inAir ? Math.max(-5, Math.min(6, -airVy * 0.018)) : (moving ? Math.abs(stride) * 1.6 : 0);
    ctx.fillStyle = vGrad(ctx, -12, headY - 16, 12, headY, pal.hairHi, pal.hairMid, pal.hairLo);
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(-13, headY + 2);
    ctx.quadraticCurveTo(-17, headY - 12 - hairLift * 0.4, -6, headY - 15 - hairLift * 0.3);
    ctx.lineTo(-9 - scarfExt * 0.15, headY - 20 - hairLift); // iconic dynamic cowlick tuft!
    ctx.lineTo(-1, headY - 15.5 - hairLift * 0.2);
    ctx.quadraticCurveTo(10, headY - 16.5, 14, headY - 4);
    // Spiky bangs framing forehead
    ctx.lineTo(10, headY - 5);
    ctx.lineTo(11, headY - 1.5);
    ctx.lineTo(5.5, headY - 6);
    ctx.lineTo(3, headY - 1.5);
    ctx.lineTo(-2, headY - 6.5);
    ctx.lineTo(-6, headY + 1);
    ctx.lineTo(-9, headY - 3);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Hair glossy watercolor sheen arc
    ctx.strokeStyle = 'rgba(255, 250, 232, 0.55)';
    ctx.lineWidth = 2.2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(1, headY - 9, 8, Math.PI * 1.15, Math.PI * 1.75);
    ctx.stroke();
    // Storybook Headband + Fluttering Ribbon Tail
    ctx.fillStyle = pal.ribbon;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(-12, headY - 11.5, 24, 4, 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-12, headY - 9.5);
    ctx.quadraticCurveTo(-21, headY - 12 + scarfWave * 0.4, -26 - scarfExt * 0.4, headY - 4 + scarfWave * 0.6);
    ctx.lineTo(-18, headY - 4 + scarfWave * 0.3);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // 8. FRONT ARM + VISIBLE HELD WEAPON (Animated Across Every State & Combo Step!)
    let armAngle = -0.35 + Math.sin(t * 3.4) * 0.06;
    let armX = 8;
    let armY = -28;
    if (moving) {
      armAngle = -0.25 - stride * 0.35;
    } else if (dashing) {
      armAngle = -2.25; // sword swept heroically behind during dash!
      armX = 4;
    } else if (guarding) {
      armAngle = -1.35; // raised defensively across body
      armX = 11;
    } else if (special) {
      armAngle = -1.6 + Math.sin(t * 24) * 0.5;
      armX = 10;
      armY = -34;
    } else if (isHeavyWindup) {
      // Dramatic Legend of Mana Heavy Startup Wind-Up pose!
      armAngle = -2.35;
      armX = 2;
      armY = -33;
    } else if (chargePct > 0.1) {
      armAngle = -2.1 - chargePct * 0.45; // dramatic cock-back charge!
      armX = 3;
      armY = -32;
    } else if (attacking) {
      const sv = p.slashVisual;
      const rawP = sv && sv.maxTimer > 0 ? Math.max(0, Math.min(1, 1 - sv.timer / sv.maxTimer)) : 0.6;
      // Snappy easeOutBack curve for crisp Legend of Mana weapon impact & follow-through!
      const prog = rawP < 0.72 ? 1 - Math.pow(1 - rawP / 0.72, 3) : 1 + Math.sin(((rawP - 0.72) / 0.28) * Math.PI) * 0.08;
      if (wcId === 'spear') {
        armAngle = -0.04;
        armX = 10 + Math.sin(Math.min(1, rawP) * Math.PI) * 20;
      } else if (p.state === 'heavy') {
        armAngle = -2.2 + prog * 3.15; // overhead crashing slam
        armX = 13;
      } else if (p.comboStep === 2) {
        armAngle = 1.05 - prog * 2.55; // rising upslash
        armX = 12;
      } else if (p.comboStep === 3) {
        armAngle = -1.8 + prog * 2.95; // spinning finisher
        armX = 15;
      } else {
        armAngle = -1.55 + prog * 2.45; // crisp diagonal cleave
        armX = 12;
      }
    }

    ctx.save();
    ctx.translate(armX, armY);
    // Shoulder pauldron (upgrades visibly when Armor Smithy set or Hero Class Tier 2+ is equipped!)
    const pauldronCol = (armHud && armHud.color) || (clsHud && clsHud.tier >= 2 && clsHud.color) || pal.trim;
    ctx.fillStyle = pauldronCol;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.ellipse(-2, -3, armHud ? 6.6 : 5.4, armHud ? 5.6 : 5.0, -0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    if (armHud && armHud.isThreePiece) {
      ctx.fillStyle = '#fff9db';
      ctx.beginPath();
      ctx.arc(-2, -3.5, 2.2, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.rotate(armAngle);
    // Forearm sleeve
    ctx.fillStyle = pal.tunicHi;
    ctx.beginPath();
    ctx.roundRect(-3, -3.5, 13, 7, 3);
    ctx.fill();
    ctx.stroke();
    // Hand gripping hilt
    ctx.fillStyle = '#fbe0c4';
    ctx.beginPath();
    ctx.arc(10, 0, 3.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // Held Weapon!
    ctx.save();
    ctx.translate(10, 0);
    if (wcId !== 'bow' && wcId !== 'spear' && wcId !== 'gloves') {
      ctx.rotate(-0.25);
    }
    drawHeroWeapon(ctx, wcId, {
      elColor,
      bladeAura,
      temperLevel: tLv,
      chargePct,
      isDrawing: attacking || chargePct > 0.1,
      time: t,
    });
    ctx.restore();
    ctx.restore(); // end front arm
    } // end procedural fallback body

    ctx.restore(); // end flipped body

    // Milestone 3: Counter Stance Radiant Parry Ring & Whirlwind Spin Ring!
    if (counterStance) {
      ctx.save();
      ctx.strokeStyle = '#ffe066';
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.arc(0, -32, 32 + Math.sin(t * 20) * 3, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = '#ffe066';
      ctx.font = 'bold 10px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText('⚡ COUNTER', 0, -72);
      ctx.restore();
    }
    if (spinning) {
      ctx.save();
      ctx.strokeStyle = '#72efdd';
      ctx.lineWidth = 5;
      ctx.globalAlpha = 0.85;
      ctx.beginPath();
      ctx.ellipse(0, -22, 68, 22, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = '#ffe066';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.ellipse(0, -26, 52, 16, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // 9. CELEBRATORY LEGEND-OF-MANA SPARK LIGHTBULB BURST ABOVE HERO!
    if (combat && (combat.sparkBannerTimer || 0) > 1.2) {
      const spPulse = 1 + Math.sin(t * 22) * 0.14;
      ctx.save();
      ctx.translate(0, -82);
      ctx.scale(spPulse, spPulse);
      ctx.fillStyle = 'rgba(255, 224, 102, 0.35)';
      ctx.beginPath();
      ctx.arc(0, 0, 18, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#ffe066';
      ctx.lineWidth = 2.2;
      for (let r = 0; r < 8; r++) {
        const a = (r * Math.PI) / 4 + t * 2;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * 11, Math.sin(a) * 11);
        ctx.lineTo(Math.cos(a) * 19, Math.sin(a) * 19);
        ctx.stroke();
      }
      ctx.font = 'bold 18px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#fff9d6';
      ctx.fillText('💡', 0, 0);
      ctx.restore();
    }

    // 9b. GUARD HEXAGONAL MANA AEGIS BARRIER
    if (guarding) {
      const parryFlash = (p.guardTime || 0) <= 0.24;
      ctx.save();
      ctx.translate(p.facing * 20, -30);
      ctx.fillStyle = parryFlash ? 'rgba(255, 242, 117, 0.30)' : 'rgba(143, 211, 255, 0.22)';
      ctx.strokeStyle = parryFlash ? '#fff275' : '#8fd3ff';
      ctx.lineWidth = parryFlash ? 3.5 : 2.6;
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI) / 3 - Math.PI / 6;
        const hx = Math.cos(a) * 16;
        const hy = Math.sin(a) * 26;
        if (i === 0) ctx.moveTo(hx, hy);
        else ctx.lineTo(hx, hy);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    // 10. SPECIAL TECHNIQUE RADIANT MANA RING
    if (special) {
      const prog = Math.max(0, Math.min(1, 1 - (p.stateTimer || 0) / 0.52));
      ctx.save();
      ctx.strokeStyle = '#ffe066';
      ctx.lineWidth = 5.5 * (1 - prog);
      ctx.beginPath();
      ctx.ellipse(0, -10, 32 + prog * 160, 15 + prog * 70, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = '#72efdd';
      ctx.lineWidth = 3 * (1 - prog);
      ctx.beginPath();
      ctx.ellipse(0, -16, 20 + prog * 115, 10 + prog * 52, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // 11. MULTI-LAYERED PAINTERLY GOUACHE SLASH TRAIL
    if (p.slashVisual) {
      const sv = p.slashVisual;
      const alpha = Math.max(0, sv.timer / sv.maxTimer);
      ctx.save();
      ctx.globalAlpha = alpha * 0.94;
      ctx.strokeStyle = sv.color;
      ctx.lineCap = 'round';
      if (sv.weaponClass === 'spear') {
        ctx.lineWidth = sv.kind === 'heavy' ? 12 : 7;
        ctx.beginPath();
        ctx.moveTo(p.facing * 16, -28);
        ctx.lineTo(p.facing * (sv.range + 6), -28);
        ctx.stroke();
        ctx.strokeStyle = '#fffef2';
        ctx.lineWidth = 3;
        ctx.stroke();
      } else if (sv.weaponClass === 'bow') {
        ctx.lineWidth = 4.2;
        ctx.beginPath();
        if (p.facing > 0) ctx.arc(16, -28, 24, -1.1, 1.1);
        else ctx.arc(-16, -28, 24, Math.PI - 1.1, Math.PI + 1.1);
        ctx.stroke();
      } else if (sv.weaponClass === 'staff') {
        ctx.lineWidth = 4.5;
        ctx.beginPath();
        ctx.arc(p.facing * 28, -28, sv.kind === 'heavy' ? 20 : 13, 0, Math.PI * 2);
        ctx.stroke();
      } else {
        const baseW = sv.weaponClass === 'hammer' ? 20 : sv.weaponClass === 'gloves' ? 13 : sv.kind === 'heavy' ? 16 : 10;
        const r = sv.range * 0.78;
        const startA = p.facing > 0 ? -1.18 : Math.PI - 0.96;
        const endA = p.facing > 0 ? 0.96 : Math.PI + 1.18;
        ctx.save();
        ctx.globalAlpha = alpha * 0.36;
        ctx.lineWidth = baseW + 13;
        ctx.beginPath();
        ctx.arc(p.facing * 12, -28, r, startA, endA);
        ctx.stroke();
        ctx.restore();
        ctx.lineWidth = baseW;
        ctx.beginPath();
        ctx.arc(p.facing * 12, -28, r, startA, endA);
        ctx.stroke();
        ctx.strokeStyle = '#fffef2';
        ctx.lineWidth = 3.4;
        ctx.beginPath();
        ctx.arc(p.facing * 12, -28, r + 2, startA + 0.08, endA - 0.08);
        ctx.stroke();
        const tipA = p.facing > 0 ? endA : startA;
        ctx.fillStyle = '#ffe066';
        ctx.beginPath();
        ctx.arc(p.facing * 12 + Math.cos(tipA) * r, -28 + Math.sin(tipA) * r, sv.kind === 'heavy' ? 6 : 3.8, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    ctx.restore();
  }

  /**
   * 2. P2 CO-OP HEROINE "LUMI" — Articulated Legend of Mana Spellblade (~70px tall)
   */
  function drawPlayer2(ctx, p2, combat) {
    const t = combat ? combat.time : p2.animPhase * 0.2;
    drawGroundedShadow(ctx, p2.x, p2.z, 19, 7, p2.y);

    // 5-Node Verlet Cloth Physics Starlight Ribbon trailing behind Lumi in world space!
    if (Array.isArray(p2.ribbonNodes) && p2.ribbonNodes.length >= 4) {
      const rn = p2.ribbonNodes;
      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.strokeStyle = INK;
      ctx.lineWidth = p2.state === 'dash' ? 9.5 : 7.6;
      ctx.beginPath();
      ctx.moveTo(rn[0].x, rn[0].y);
      for (let ri = 1; ri < rn.length - 1; ri++) {
        ctx.quadraticCurveTo(rn[ri].x, rn[ri].y, (rn[ri].x + rn[ri + 1].x) * 0.5, (rn[ri].y + rn[ri + 1].y) * 0.5);
      }
      ctx.lineTo(rn[rn.length - 1].x, rn[rn.length - 1].y);
      ctx.stroke();
      const rg = ctx.createLinearGradient(rn[0].x, rn[0].y, rn[rn.length - 1].x, rn[rn.length - 1].y);
      rg.addColorStop(0, '#a5f3fc');
      rg.addColorStop(1, '#3b82f6');
      ctx.strokeStyle = rg;
      ctx.lineWidth = p2.state === 'dash' ? 6.6 : 5.0;
      ctx.stroke();
      ctx.restore();
    }
    const moving = p2.state === 'move';
    const stride = moving ? Math.sin(p2.animPhase) : 0;
    const breath2 = Math.sin(t * 3.6);
    const bob = moving ? Math.abs(Math.sin(p2.animPhase)) * 4.8 : breath2 * 1.6;
    const py = p2.z - (p2.y || 0) - bob;

    ctx.save();
    ctx.translate(p2.x, py);
    if (p2.reviveTimer > 0) ctx.globalAlpha = 0.45;

    ctx.save();
    const p2Sx = moving ? 1 + (1 - Math.abs(stride)) * 0.04 : 1 + breath2 * 0.02;
    const p2Sy = moving ? 1 - (1 - Math.abs(stride)) * 0.03 : 1 - breath2 * 0.02;
    ctx.scale((p2.facing || 1) * p2Sx, p2Sy);
    if (moving) ctx.rotate(0.08);
    else if (p2.slashVisual) ctx.rotate(0.16);
    const wave = Math.sin(t * (moving ? 12 : 4)) * 4.5;

    const Sheets2 = root.LOM && root.LOM.SpritesSheets;
    const drewPaintedP2 = Boolean(Sheets2 && Sheets2.drawPlayer2Sprite && Sheets2.drawPlayer2Sprite(ctx, p2, combat));
    if (!drewPaintedP2) {
    // Flowing cerulean spellblade cape
    ctx.fillStyle = vGrad(ctx, -6, -34, -26, -8, '#5cc8ff', '#2b6cb0');
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.7;
    ctx.beginPath();
    ctx.moveTo(-4, -34);
    ctx.quadraticCurveTo(-24, -28 + wave * 0.5, -28, -9 + wave);
    ctx.lineTo(-8, -11);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Boots
    for (const [lx, off] of [[-5 - stride * 6, -1], [5 + stride * 6, 1]]) {
      ctx.fillStyle = off < 0 ? '#2e4a73' : '#4a75b3';
      ctx.beginPath();
      ctx.roundRect(lx - 4.5, -13, 9, 13, 3.5);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#f2f7ff';
      ctx.fillRect(lx - 5, -13.5, 10, 3.2);
      ctx.strokeRect(lx - 5, -13.5, 10, 3.2);
    }

    // Layered Ivory & Sapphire Spellblade Dress-Tunic
    ctx.fillStyle = vGrad(ctx, -11, -34, 11, -10, '#f4f8ff', '#6aa3d8', '#365e8c');
    ctx.beginPath();
    ctx.moveTo(-9, -34);
    ctx.lineTo(9, -34);
    ctx.lineTo(13, -11);
    ctx.quadraticCurveTo(0, -8, -13, -11);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#ffe066';
    ctx.fillRect(-10, -19, 20, 3.5);

    // Head, Silver-Lavender Hair & Flowing Side-Braid
    const hy = -47;
    ctx.fillStyle = '#b4c7e0';
    ctx.beginPath();
    ctx.arc(-2, hy - 1, 13.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // Silver side-braid swinging behind
    ctx.beginPath();
    ctx.moveTo(-10, hy + 2);
    ctx.quadraticCurveTo(-18, hy + 12 + wave * 0.4, -15, hy + 24 + wave * 0.6);
    ctx.lineWidth = 4.5;
    ctx.strokeStyle = '#dce8f8';
    ctx.stroke();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.7;

    ctx.fillStyle = rGrad(ctx, 2, hy - 2, 2, 0, hy, 13, '#fff3e8', '#fce5cf', '#e8c1a0');
    ctx.beginPath();
    ctx.ellipse(1, hy + 1, 11.2, 11, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    const isBlink2 = !p2.slashVisual && ((t + 1.4) % 3.8 > 3.66);
    const eyeMode2 = isBlink2 ? 'blink' : p2.slashVisual ? 'fierce' : 'normal';
    drawManaEye(ctx, 5.8, hy + 1.5, 2.8, 3.5, '#3080d0', eyeMode2, 1);
    drawManaEye(ctx, -1.5, hy + 1.8, 2.2, 3.0, '#3080d0', eyeMode2, 1);
    ctx.fillStyle = vGrad(ctx, -12, hy - 14, 12, hy, '#ffffff', '#d8e6f7', '#9bb5d6');
    ctx.beginPath();
    ctx.arc(0, hy - 4, 12.2, Math.PI * 0.92, Math.PI * 2.08);
    ctx.lineTo(6, hy - 3);
    ctx.lineTo(1, hy - 6);
    ctx.lineTo(-5, hy - 2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Sapphire star hairpin
    ctx.fillStyle = '#5cc8ff';
    ctx.beginPath();
    ctx.arc(-6, hy - 7, 3.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Held Crystal Rapier
    ctx.save();
    ctx.translate(8, -26);
    ctx.rotate(p2.slashVisual ? 0.25 : -0.35);
    ctx.fillStyle = '#ffe066';
    ctx.beginPath();
    ctx.arc(4, 0, 4.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#d4f5ff';
    ctx.beginPath();
    ctx.moveTo(7, -2.4);
    ctx.lineTo(36, 0);
    ctx.lineTo(7, 2.4);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
    } // end procedural P2 fallback

    ctx.restore(); // end flip

    // P2 badge
    ctx.fillStyle = '#9be0ff';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.6;
    ctx.font = 'bold 10px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.strokeText('✦ P2 LUMI', 0, -66);
    ctx.fillText('✦ P2 LUMI', 0, -66);

    if (p2.slashVisual) {
      const sv = p2.slashVisual;
      ctx.globalAlpha = Math.max(0, sv.timer / sv.maxTimer) * 0.9;
      ctx.strokeStyle = sv.color;
      ctx.lineCap = 'round';
      ctx.lineWidth = sv.kind === 'heavy' ? 12 : 8;
      ctx.beginPath();
      const r = sv.range * 0.74;
      if (p2.facing > 0) ctx.arc(12, -26, r, -1.0, 0.85);
      else ctx.arc(-12, -26, r, Math.PI - 0.85, Math.PI + 1.0);
      ctx.stroke();
    }
    ctx.restore();
  }

  /**
   * 3. MONSTER CORRAL PETS — Iconic Legend of Mana Rabite, Polter Box & Land Dragonet!
   */
  function drawPet(ctx, c, combat) {
    const t = combat ? combat.time : c.hopPhase * 0.2;
    drawGroundedShadow(ctx, c.x, c.z, 16, 6, c.y);
    // 4-Node Verlet Comet-Tail Ribbon trailing behind Starlight Kirin Pet!
    if (!c.downed && Array.isArray(c.ribbonNodes) && c.ribbonNodes.length >= 3) {
      const kr = c.ribbonNodes;
      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.globalAlpha = 0.72;
      ctx.strokeStyle = '#ffe066';
      ctx.lineWidth = 6.2;
      ctx.beginPath();
      ctx.moveTo(kr[0].x, kr[0].y);
      for (let ki = 1; ki < kr.length - 1; ki++) {
        ctx.quadraticCurveTo(kr[ki].x, kr[ki].y, (kr[ki].x + kr[ki + 1].x) * 0.5, (kr[ki].y + kr[ki + 1].y) * 0.5);
      }
      ctx.lineTo(kr[kr.length - 1].x, kr[kr.length - 1].y);
      ctx.stroke();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2.4;
      ctx.stroke();
      ctx.restore();
    }
    const cy = c.z - (c.y || 0) - 13;
    const fx = c.facing || 1;
    const sway = Math.sin(c.hopPhase * 1.3);
    const stretch = c.lungeTimer > 0 ? 1.18 : 1 + Math.abs(sway) * 0.06;

    ctx.save();
    ctx.translate(c.x, cy);

    if (c.downed) {
      // Downed Companion curled up with pulsing Golden Revive Ring!
      ctx.save();
      const prog = Math.min(1, (c.reviveProgress || 0) / 1.2);
      ctx.strokeStyle = prog > 0 ? '#7ef2a6' : '#ffd166';
      ctx.lineWidth = 2.6;
      ctx.setLineDash([5, 4]);
      ctx.beginPath();
      ctx.ellipse(0, 12, 24, 9, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      if (prog > 0) {
        ctx.strokeStyle = '#7ef2a6';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.ellipse(0, 12, 24, 9, 0, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * prog);
        ctx.stroke();
      }
      ctx.fillStyle = '#ffe066';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2.6;
      ctx.font = 'bold 10px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.strokeText(prog > 0 ? `♥ REVIVING ${Math.round(prog * 100)}%` : '💫 REVIVE (STAND NEAR)', 0, -18);
      ctx.fillText(prog > 0 ? `♥ REVIVING ${Math.round(prog * 100)}%` : '💫 REVIVE (STAND NEAR)', 0, -18);
      ctx.globalAlpha = 0.55;
      ctx.scale(1.1, 0.72);
      ctx.fillStyle = '#d9cbb3';
      ctx.beginPath();
      ctx.arc(0, 6, 13, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
      ctx.restore();
      return;
    }

    if (c.evolved) {
      ctx.save();
      ctx.globalAlpha = 0.28 + Math.sin(t * 5) * 0.09;
      ctx.fillStyle = '#ffe066';
      ctx.beginPath();
      ctx.arc(0, -4, 26, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    ctx.save();
    ctx.scale(fx * stretch, 2 - stretch);

    const SheetsPet = root.LOM && root.LOM.SpritesSheets;
    const drewPaintedPet = Boolean(SheetsPet && SheetsPet.drawPetSprite && (() => {
      ctx.save();
      ctx.translate(0, 14);
      if (c.lungeTimer > 0) ctx.rotate(0.18);
      else ctx.rotate(sway * 0.06);
      const ok = SheetsPet.drawPetSprite(ctx, c, t, combat);
      ctx.restore();
      return ok;
    })());

    if (!drewPaintedPet) {
    if (c.species === 'polter_box') {
      // Classic Legend of Mana Polter Box Mimic!
      const chomp = c.lungeTimer > 0 ? 10 : Math.abs(sway) * 3.5;
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.9;
      // Wooden chest body with plank shading
      ctx.fillStyle = vGrad(ctx, -16, -6, 16, 13, '#c97b38', '#965120', '#693411');
      ctx.beginPath();
      ctx.roundRect(-16, -6, 32, 19, 4);
      ctx.fill();
      ctx.stroke();
      // Gold corner brackets & straps
      ctx.fillStyle = c.evolved ? '#ffe066' : '#e0a938';
      ctx.fillRect(-16, -2, 32, 4);
      ctx.fillRect(-4, -7, 8, 9);
      ctx.strokeRect(-4, -7, 8, 9);

      // Dark shadowed mouth interior + jagged teeth + whipping crimson tongue!
      if (chomp > 1.2) {
        ctx.fillStyle = '#241218';
        ctx.fillRect(-14, -7 - chomp, 28, chomp + 3);
        // Jagged cartoon fangs
        ctx.fillStyle = '#fffef2';
        for (let tx = -11; tx <= 9; tx += 5) {
          ctx.beginPath();
          ctx.moveTo(tx, -6 - chomp);
          ctx.lineTo(tx + 2.5, -2 - chomp);
          ctx.lineTo(tx + 5, -6 - chomp);
          ctx.closePath();
          ctx.fill();
        }
        // Mischievous curling tongue during chomp lunge!
        if (c.lungeTimer > 0) {
          ctx.fillStyle = '#e63956';
          ctx.beginPath();
          ctx.moveTo(4, -5);
          ctx.quadraticCurveTo(18, -8, 22, 1);
          ctx.quadraticCurveTo(14, 4, 2, -2);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        }
      }
      // Articulated hinged wooden lid
      ctx.save();
      ctx.translate(-15, -7);
      ctx.rotate(-chomp * 0.045);
      ctx.fillStyle = vGrad(ctx, 0, -11, 0, 2, '#dea052', '#a85f27');
      ctx.beginPath();
      ctx.roundRect(-1, -11, 32, 11, [6, 6, 2, 2]);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = c.evolved ? '#ffe066' : '#e0a938';
      ctx.fillRect(6, -11, 4, 11);
      ctx.fillRect(20, -11, 4, 11);
      ctx.restore();

      // Glowing yellow eyes peeking from shadow gap
      ctx.fillStyle = '#ffe966';
      ctx.beginPath();
      ctx.arc(1, -7 - chomp * 0.45, 2.7, 0, Math.PI * 2);
      ctx.arc(8, -7 - chomp * 0.45, 2.7, 0, Math.PI * 2);
      ctx.fill();
    } else if (c.species === 'land_dragon') {
      // Classic Legend of Mana Chibi Land Dragonet!
      const flap = Math.sin(t * 11) * 9;
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.8;
      // Far wing
      ctx.fillStyle = '#d96b38';
      ctx.beginPath();
      ctx.moveTo(-4, -6);
      ctx.quadraticCurveTo(-18, -24 - flap, -24, -8 - flap * 0.4);
      ctx.lineTo(-8, -2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Curling tail + blazing flame spade
      ctx.strokeStyle = '#a82a20';
      ctx.lineWidth = 4;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-11, 5);
      ctx.quadraticCurveTo(-24, 9, -27, -3);
      ctx.stroke();
      ctx.fillStyle = '#ff6b35';
      ctx.beginPath();
      ctx.arc(-28, -5, 5.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffe066';
      ctx.beginPath();
      ctx.arc(-28, -5, 3, 0, Math.PI * 2);
      ctx.fill();
      // Clawed hind & front feet
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.6;
      ctx.fillStyle = '#c43b2f';
      ctx.beginPath();
      ctx.ellipse(-6, 11, 5, 3.5, 0, 0, Math.PI * 2);
      ctx.ellipse(7, 11, 5, 3.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Plump crimson dragon body + ribbed golden belly
      ctx.fillStyle = rGrad(ctx, 2, -4, 3, 0, 1, 16, '#f26a55', '#d63e30', '#96231b');
      ctx.beginPath();
      ctx.ellipse(0, 1, 14.5, 11.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#ffd978';
      ctx.beginPath();
      ctx.ellipse(5, 3, 8, 7, 0.15, 0, Math.PI * 2);
      ctx.fill();
      // Dragon head + snout + twin ivory horns
      ctx.fillStyle = '#e04f3e';
      ctx.beginPath();
      ctx.ellipse(8, -7, 10, 8.2, 0.1, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#fff0c2';
      ctx.beginPath();
      ctx.moveTo(3, -14);
      ctx.lineTo(-2, -23);
      ctx.lineTo(8, -14);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      drawManaEye(ctx, 11.5, -8.5, 2.5, 3.0, '#ffe066', 'normal', 1);
      // Near wing with golden webbing
      ctx.fillStyle = vGrad(ctx, -4, -18, -16, -2, '#ffd166', '#f2873d');
      ctx.beginPath();
      ctx.moveTo(-1, -4);
      ctx.quadraticCurveTo(-14, -22 + flap * 0.7, -21, -6 + flap * 0.4);
      ctx.lineTo(-6, 2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else {
      // Iconic Legend of Mana Golden Rabite ("Mochi")!
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.8;
      // Fluffy white cotton-puff tail
      ctx.fillStyle = '#fffdf5';
      ctx.beginPath();
      ctx.arc(-13, 3, 5.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Back oversized floppy Rabite ear
      ctx.save();
      ctx.translate(-4, -10);
      ctx.rotate(-0.42 + sway * 0.12);
      ctx.fillStyle = '#f2c144';
      ctx.beginPath();
      ctx.ellipse(0, -10, 5.2, 12.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#f7b2a6';
      ctx.beginPath();
      ctx.ellipse(0.6, -9.5, 2.5, 8.2, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      // Tiny animated hopping paws
      ctx.fillStyle = '#f2be3d';
      ctx.beginPath();
      ctx.ellipse(-5, 11.5, 4.5, 3, 0, 0, Math.PI * 2);
      ctx.ellipse(6, 11.5, 4.5, 3, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Plump golden-cream Rabite sphere body with soft watercolor highlight
      ctx.fillStyle = rGrad(ctx, 3, -5, 2, 0, 0, 15.5, '#fff4b8', '#ffda66', '#dba12a');
      ctx.beginPath();
      ctx.ellipse(0, 1, 14.2, 12.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Cream tummy patch
      ctx.fillStyle = '#fff9df';
      ctx.beginPath();
      ctx.ellipse(4, 5, 7.5, 5.5, 0, 0, Math.PI * 2);
      ctx.fill();
      // Front floppy ear
      ctx.save();
      ctx.translate(3, -10);
      ctx.rotate(0.24 - sway * 0.10);
      ctx.fillStyle = '#ffda66';
      ctx.beginPath();
      ctx.ellipse(0, -10, 5.2, 12.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#f7b2a6';
      ctx.beginPath();
      ctx.ellipse(0.6, -9.5, 2.5, 8.2, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      // Big adorable Rabite anime eye, blush & cheeky single fang grin!
      drawManaEye(ctx, 6.5, -2.5, 2.9, 3.6, '#5c3818', 'normal', 1);
      ctx.fillStyle = 'rgba(242, 116, 124, 0.58)';
      ctx.beginPath();
      ctx.ellipse(9.5, 1.8, 3.0, 1.8, 0, 0, Math.PI * 2);
      ctx.fill();
      // Cute Rabite mouth + tiny white tooth
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(5.5, 3.2);
      ctx.quadraticCurveTo(9, 6.2, 12.2, 3.2);
      ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.moveTo(7.5, 4.2);
      ctx.lineTo(8.8, 6.8);
      ctx.lineTo(10.2, 4.2);
      ctx.closePath();
      ctx.fill();
    }
    } // end procedural pet fallback

    // Jeweled Royal Crown atop Ascended Pet!
    if (c.evolved) {
      ctx.fillStyle = '#ffd166';
      ctx.strokeStyle = '#6b470c';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(-7, -15);
      ctx.lineTo(-9, -24);
      ctx.lineTo(-3, -19.5);
      ctx.lineTo(0, -27);
      ctx.lineTo(3, -19.5);
      ctx.lineTo(9, -24);
      ctx.lineTo(7, -15);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#e63956';
      ctx.beginPath();
      ctx.arc(0, -18.5, 2.2, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
    ctx.restore();
  }

  /**
   * 4. WORKSHOP CLOCKWORK GOLEM — Steampunk Legend of Mana Automaton (~74px tall!)
   */
  function drawGolem(ctx, g, combat) {
    const t = combat ? combat.time : g.marchPhase * 0.2;
    drawGroundedShadow(ctx, g.x, g.z, 25, 9, g.y);
    const bob = Math.abs(Math.sin(g.marchPhase)) * 4;
    const gy = g.z - bob;
    const tierPal = [
      { hi: '#f5cc6b', mid: '#d9a441', lo: '#8c5d19' },
      { hi: '#b5dcfa', mid: '#6ea8dc', lo: '#38638c' },
      { hi: '#d6b8ff', mid: '#9766d6', lo: '#543285' },
    ][(g.tier || 1) - 1] || { hi: '#f5cc6b', mid: '#d9a441', lo: '#8c5d19' };
    const punchReach = g.punchAnim > 0 ? 22 : 0;

    ctx.save();
    ctx.translate(g.x, gy);

    if (g.tier >= 3) {
      ctx.save();
      ctx.globalAlpha = 0.24 + Math.sin(t * 5) * 0.08;
      ctx.fillStyle = '#72efdd';
      ctx.beginPath();
      ctx.arc(0, -32, 42, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    ctx.save();
    ctx.scale(g.facing || 1, 1);
    const SheetsGol = root.LOM && root.LOM.SpritesSheets;
    const drewPaintedGolem = Boolean(SheetsGol && SheetsGol.drawGolemSprite && (() => {
      ctx.save();
      if (punchReach > 0) {
        ctx.translate(10, 0);
        ctx.rotate(0.14);
      } else {
        ctx.rotate(Math.sin(g.marchPhase || 0) * 0.05);
      }
      const ok = SheetsGol.drawGolemSprite(ctx, g, t, combat);
      ctx.restore();
      return ok;
    })());
    if (drewPaintedGolem) {
      // Subtle steam puff above painted Clockwork Golem shoulder!
      const steamY = -82 - ((t * 18) % 14);
      ctx.save();
      ctx.globalAlpha = Math.max(0, 1 - ((t * 18) % 14) / 14) * 0.55;
      ctx.fillStyle = '#fff9eb';
      ctx.beginPath();
      ctx.arc(-14, steamY, 4 + ((t * 18) % 14) * 0.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      ctx.restore();
      ctx.restore();
      return;
    }
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2;

    // Tiny puffing brass smokestack on back shoulder
    ctx.fillStyle = '#5c4b42';
    ctx.fillRect(-16, -60, 6, 15);
    ctx.strokeRect(-16, -60, 6, 15);
    const steamY = -64 - ((t * 18) % 14);
    ctx.save();
    ctx.globalAlpha = Math.max(0, 1 - ((t * 18) % 14) / 14) * 0.65;
    ctx.fillStyle = '#fff9eb';
    ctx.beginPath();
    ctx.arc(-13, steamY, 4 + ((t * 18) % 14) * 0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Articulated piston legs & iron stomping feet
    const stride = Math.sin(g.marchPhase) * 5;
    for (const [lx, sy] of [[-12, stride * 0.5], [4, -stride * 0.5]]) {
      ctx.fillStyle = '#4e4238';
      ctx.fillRect(lx, -16 + sy, 9, 14);
      ctx.strokeRect(lx, -16 + sy, 9, 14);
      ctx.fillStyle = tierPal.lo;
      ctx.beginPath();
      ctx.roundRect(lx - 2, -5 + sy, 14, 7, 3);
      ctx.fill();
      ctx.stroke();
    }

    // Beveled riveted clockwork torso
    ctx.fillStyle = vGrad(ctx, -20, -48, 20, -14, tierPal.hi, tierPal.mid, tierPal.lo);
    ctx.beginPath();
    ctx.roundRect(-20, -48, 40, 34, 9);
    ctx.fill();
    ctx.stroke();

    // Recessed Mana Furnace Chest Window with spinning brass gear!
    ctx.fillStyle = '#1e2c33';
    ctx.beginPath();
    ctx.arc(2, -31, 9.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.save();
    ctx.translate(2, -31);
    ctx.rotate(t * 3.5);
    ctx.strokeStyle = '#48e5e0';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(0, 0, 5.5, 0, Math.PI * 2);
    ctx.stroke();
    for (let gi = 0; gi < 6; gi++) {
      const a = (gi * Math.PI) / 3;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * 4, Math.sin(a) * 4);
      ctx.lineTo(Math.cos(a) * 8, Math.sin(a) * 8);
      ctx.stroke();
    }
    ctx.restore();

    // Broad dome pauldrons
    ctx.fillStyle = '#fff2cc';
    ctx.beginPath();
    ctx.arc(-18, -42, 7.5, 0, Math.PI * 2);
    ctx.arc(17, -42, 7.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Spring-loaded Rocket Punch Gauntlet!
    if (punchReach > 0) {
      ctx.strokeStyle = '#48e5e0';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(16, -30);
      ctx.lineTo(18 + punchReach, -30);
      ctx.stroke();
    }
    ctx.fillStyle = vGrad(ctx, 12 + punchReach, -37, 28 + punchReach, -23, tierPal.hi, tierPal.lo);
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(12 + punchReach, -37, 16, 14, 5);
    ctx.fill();
    ctx.stroke();

    // Domed iron head + glowing turquoise cyclops optic visor
    ctx.fillStyle = '#3b332f';
    ctx.beginPath();
    ctx.roundRect(-12, -60, 24, 15, [9, 9, 4, 4]);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#192226';
    ctx.fillRect(-6, -55, 16, 6);
    ctx.fillStyle = '#48e5e0';
    ctx.beginPath();
    ctx.arc(5, -52, 3.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(6, -53, 1.3, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
    ctx.restore();
  }

  /**
   * 5. ELEMENTAL MANA SPIRITS — All 8 Bespoke Hand-Inked Legend of Mana Spirit Silhouettes!
   * (Salamander, Undine, Gnome, Jinn, Shade, Wisp, Dryad, Aura)
   */
  function drawManaSpirit(ctx, sp, t) {
    const bob = Math.sin(sp.bobPhase) * 8.5;
    const sy = sp.z - 48 + bob;
    const flap = Math.sin(t * 13) * 0.34;
    const el = sp.element || 'light';
    const col = sp.color || '#ffe066';
    ctx.save();
    ctx.translate(sp.x, sy);

    // Radiant elemental watercolor aura + orbiting starlight motes
    ctx.save();
    ctx.globalAlpha = 0.34 + Math.sin(sp.bobPhase * 1.5) * 0.12;
    ctx.fillStyle = rGrad(ctx, 0, 0, 2, 0, 0, 32, '#ffffff', col, 'rgba(255,255,255,0)');
    ctx.beginPath();
    ctx.arc(0, 0, 32, 0, Math.PI * 2);
    ctx.fill();
    for (let mi = 0; mi < 3; mi++) {
      const ma = t * 3.4 + (mi * Math.PI * 2) / 3;
      ctx.globalAlpha = 0.78;
      ctx.fillStyle = mi % 2 === 0 ? '#ffffff' : col;
      ctx.beginPath();
      ctx.arc(Math.cos(ma) * 22, Math.sin(ma) * 11, 2.5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // Translucent elemental fairy/spirit wings (fluttering at 60 FPS) — or Hand-Painted Mana Spirit Sheet!
    const SheetsSp = root.LOM && root.LOM.SpritesSheets;
    const drewPaintedSpirit = Boolean(SheetsSp && SheetsSp.drawManaSpiritSprite && SheetsSp.drawManaSpiritSprite(ctx, sp, t));
    if (!drewPaintedSpirit) {
    ctx.fillStyle = el === 'dark' ? 'rgba(180, 130, 255, 0.72)' : 'rgba(255, 255, 245, 0.86)';
    ctx.strokeStyle = col;
    ctx.lineWidth = 1.5;
    for (const dir of [-1, 1]) {
      ctx.save();
      ctx.scale(dir, 1);
      ctx.rotate(-0.26 + flap);
      ctx.beginPath();
      ctx.ellipse(13, -4, el === 'wind' ? 12 : 9.5, 5.2, -0.32, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(9.5, 4, 6.5, 3.6, 0.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    // Bespoke elemental spirit lower tail/robe silhouette!
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.6;
    if (el === 'fire') {
      // Salamander curling flame tail
      ctx.fillStyle = '#ff6b35';
      ctx.beginPath();
      ctx.moveTo(-6, 7);
      ctx.quadraticCurveTo(-16, 15 + Math.sin(t * 14) * 3, -4, 21);
      ctx.quadraticCurveTo(6, 16, 5, 7);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else if (el === 'water') {
      // Undine flowing cerulean mermaid ribbon tail
      ctx.fillStyle = '#4cc9f0';
      ctx.beginPath();
      ctx.moveTo(-6, 6);
      ctx.quadraticCurveTo(-3 + Math.sin(t * 8) * 5, 19, 8, 20);
      ctx.quadraticCurveTo(5, 13, 6, 6);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else if (el === 'dark') {
      // Shade tattered midnight cloak hem
      ctx.fillStyle = '#4c1d95';
      ctx.beginPath();
      ctx.moveTo(-10, 4); ctx.lineTo(-12, 18); ctx.lineTo(-4, 14); ctx.lineTo(2, 19); ctx.lineTo(10, 14); ctx.lineTo(9, 4);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }

    // Expressive glowing spirit body + head
    ctx.fillStyle = rGrad(ctx, -3, -4, 1, 0, 0, 12.5, '#ffffff', col);
    ctx.beginPath();
    ctx.arc(0, -1, 11, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Signature Elemental Headgear / Crown / Lantern!
    if (el === 'fire') {
      // Salamander flickering flame crest
      ctx.fillStyle = '#ffe066';
      ctx.beginPath();
      ctx.moveTo(-6, -10); ctx.lineTo(-2, -20 - Math.sin(t * 18) * 2); ctx.lineTo(2, -13); ctx.lineTo(5, -22); ctx.lineTo(7, -10);
      ctx.closePath(); ctx.fill(); ctx.stroke();
    } else if (el === 'water') {
      // Undine pearl shell tiara
      ctx.fillStyle = '#a5f3fc';
      ctx.beginPath(); ctx.arc(0, -12, 6, Math.PI, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath(); ctx.arc(0, -15, 2.4, 0, Math.PI * 2); ctx.fill();
    } else if (el === 'earth') {
      // Gnome gem-studded dwarf cap & fluffy beard
      ctx.fillStyle = '#8ce99a';
      ctx.beginPath(); ctx.moveTo(-9, -8); ctx.lineTo(2, -22); ctx.lineTo(9, -8); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#fff9db';
      ctx.beginPath(); ctx.ellipse(0, 8, 7, 5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    } else if (el === 'wind') {
      // Jinn curled sultan turban & floating jewel
      ctx.fillStyle = '#b8f2e6';
      ctx.beginPath(); ctx.ellipse(0, -11, 10, 5.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#ffe066';
      ctx.beginPath(); ctx.arc(0, -13, 2.6, 0, Math.PI * 2); ctx.fill();
    } else if (el === 'dark') {
      // Shade pointed shadow wizard hood + glowing violet eyes
      ctx.fillStyle = '#3b0764';
      ctx.beginPath(); ctx.moveTo(-10, -7); ctx.lineTo(-3, -23); ctx.lineTo(10, -7); ctx.closePath(); ctx.fill(); ctx.stroke();
    } else {
      // Wisp / Light / Aura golden sun-halo crown!
      ctx.strokeStyle = '#ffe066';
      ctx.lineWidth = 2.0;
      ctx.beginPath(); ctx.ellipse(0, -16, 10, 3.6, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.6;
    }

    // Shining expressive eyes (luminous gold for Shade, ink with catchlight for others)
    ctx.fillStyle = el === 'dark' ? '#ffe066' : INK;
    ctx.beginPath();
    ctx.arc(-3.6, -1, 1.8, 0, Math.PI * 2);
    ctx.arc(3.6, -1, 1.8, 0, Math.PI * 2);
    ctx.fill();
    if (el !== 'dark') {
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(-4.1, -1.6, 0.7, 0, Math.PI * 2);
      ctx.arc(3.1, -1.6, 0.7, 0, Math.PI * 2);
      ctx.fill();
    }
    } // end procedural Mana Spirit fallback

    // Charm callout
    ctx.fillStyle = '#fff9d6';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.6;
    ctx.font = 'bold 10.5px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.strokeText(`${sp.icon} ${sp.name} ♪[I]`, 0, drewPaintedSpirit ? -44 : -26);
    ctx.fillText(`${sp.icon} ${sp.name} ♪[I]`, 0, drewPaintedSpirit ? -44 : -26);
    ctx.restore();
  }

  /** Helper: height offset for HP bar, crown & windup exclamation per unique enemy species */
  function getEnemyVisualHeight(e) {
    const Sheets = root.LOM && root.LOM.SpritesSheets;
    if (Sheets && Sheets.getSpriteVisualHeight && Sheets.getEnemySpec) {
      const sp = Sheets.getEnemySpec(e);
      if (sp && Sheets.getSheetImage(sp.sheet)) {
        const sh = Sheets.getSpriteVisualHeight(e);
        if (sh) return sh;
      }
    }
    const Bestiary = root.LOM && root.LOM.SpritesBestiary;
    if (Bestiary && Bestiary.getBestiaryVisualHeight) {
      const bh = Bestiary.getBestiaryVisualHeight(e);
      if (bh !== null && bh !== undefined) return bh;
    }
    if (e.isFinale) return 112;
    if (e.isSuperboss) return 96;
    if (e.isBoss) return 98;
    if (e.isDummy) return 76;
    if (e.type === 'phantom_corsair' || e.type === 'prism_golem' || e.type === 'clockwork_doll' || e.type === 'aegis_knight' || e.type === 'astral_mage' || e.type === 'dryad_cleric') return 70;
    if (e.type === 'marsh_wisp' || e.type === 'cinder_imp' || e.type === 'zephyr_sprite') return 62;
    if (e.type === 'sand_scorpion') return 54;
    return 52; // bramble_slime
  }

  /**
   * 6. ALL 65 BESPOKE LEGEND-OF-MANA ENEMIES & 20 UNIQUE BOSSES (100% COVERAGE — ZERO CLONES!)
   */
  function drawEnemy(ctx, e, combat) {
    const t = combat ? combat.time : e.animPhase * 0.2;
    const isHit = e.hitFlash > 0;
    const isChill = e.chillTimer > 0;
    const isBurn = e.burnTimer > 0;
    const isWindup = e.state === 'windup';
    const isStun = e.state === 'stun';
    const isLunge = e.state === 'lunge';
    const inAir = !e.isBoss && (e.y || 0) > 10;

    const shadowR = e.isFinale ? 38 : e.isBoss ? 32 : e.type === 'sand_scorpion' || e.type === 'bramble_stag' ? 28 : e.radius * 1.05;
    drawGroundedShadow(ctx, e.x, e.z, shadowR, shadowR * 0.3, e.y);

    // 5-Node World-Space Verlet Royal Mantle/Cape Ribbon billowing behind Caped Bosses!
    if (e.isBoss && Array.isArray(e.capeNodes) && e.capeNodes.length >= 4) {
      const cn = e.capeNodes;
      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.globalAlpha = 0.86;
      ctx.strokeStyle = INK;
      ctx.lineWidth = e.state === 'lunge' ? 24 : 20;
      ctx.beginPath();
      ctx.moveTo(cn[0].x, cn[0].y);
      for (let ci = 1; ci < cn.length - 1; ci++) {
        ctx.quadraticCurveTo(cn[ci].x, cn[ci].y, (cn[ci].x + cn[ci + 1].x) * 0.5, (cn[ci].y + cn[ci + 1].y) * 0.5);
      }
      ctx.lineTo(cn[cn.length - 1].x, cn[cn.length - 1].y);
      ctx.stroke();
      const cg = ctx.createLinearGradient(cn[0].x, cn[0].y, cn[cn.length - 1].x, cn[cn.length - 1].y);
      cg.addColorStop(0, e.color || '#8c2d52');
      cg.addColorStop(1, e.accent || '#3b1530');
      ctx.strokeStyle = cg;
      ctx.lineWidth = e.state === 'lunge' ? 18 : 15;
      ctx.stroke();
      ctx.strokeStyle = 'rgba(255, 232, 160, 0.45)';
      ctx.lineWidth = 2.4;
      ctx.stroke();
      ctx.restore();
    }

    // Rich directional squash-stretch, hit-recoil spring & windup anticipation coil!
    const hitSpring = isHit ? Math.sin(Math.min(1, e.hitFlash / 0.14) * Math.PI) : 0;
    const recoilX = isHit ? -(e.facing || -1) * hitSpring * (e.isBoss ? 4 : 7) : 0;
    const breathWave = Math.sin(e.animPhase) * (e.isBoss ? 0.032 : 0.068);
    const sx = 1 + breathWave + (isWindup ? 0.11 : 0) + (isLunge ? 0.14 : 0) - hitSpring * 0.12;
    const sy = 1 - breathWave - (isWindup ? 0.10 : 0) - (isLunge ? 0.08 : 0) + hitSpring * 0.14;
    const ey = e.z - (e.y || 0);
    const visH = getEnemyVisualHeight(e);

    ctx.save();
    ctx.translate(e.x + recoilX, ey);

    // Pulsing Windup Anticipation Ground Ring (crisp readable telegraph right under enemy feet!)
    if (isWindup) {
      ctx.save();
      const wp = 0.65 + Math.sin(t * 24) * 0.35;
      ctx.strokeStyle = e.isBoss ? '#ff4d6d' : '#ff8787';
      ctx.globalAlpha = 0.55 * wp;
      ctx.lineWidth = e.isBoss ? 3.0 : 2.0;
      ctx.beginPath();
      ctx.ellipse(0, 4, shadowR * (0.95 + wp * 0.25), shadowR * 0.34 * (0.95 + wp * 0.25), 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // Lunge Speed-Streak Lines behind lunging enemies & bosses!
    if (isLunge) {
      ctx.save();
      const dir = -(e.facing || -1);
      ctx.strokeStyle = e.accent || '#ffe066';
      ctx.globalAlpha = 0.52;
      ctx.lineWidth = e.isBoss ? 3.2 : 2.2;
      ctx.lineCap = 'round';
      for (let li = 0; li < 3; li++) {
        const ly = -visH * (0.25 + li * 0.22);
        const lx = dir * (e.radius * 0.7 + li * 6);
        ctx.beginPath();
        ctx.moveTo(lx, ly);
        ctx.lineTo(lx + dir * (e.isBoss ? 34 : 22), ly);
        ctx.stroke();
      }
      ctx.restore();
    }

    // Optional drop-in PNG sprite override (assets/sprites/enemy_<id>.png or boss_<id>.png)
    const customEnemySprite = assets.getSprite(`enemy_${e.type}`) || assets.getSprite(`boss_${e.type}`);
    if (customEnemySprite) {
      ctx.save();
      ctx.scale((e.facing || -1) * sx, sy);
      const sw = e.isBoss ? 116 : 64;
      const sh = e.isBoss ? 116 : 64;
      ctx.drawImage(customEnemySprite, -sw / 2, -sh, sw, sh);
      if (isHit) {
        ctx.globalCompositeOperation = 'source-atop';
        ctx.fillStyle = 'rgba(255,255,255,0.65)';
        ctx.fillRect(-sw / 2, -sh, sw, sh);
      }
      ctx.restore();
      ctx.restore();
      return;
    }

    // Air-Juggle Ring
    if (!e.isBoss && (e.y || 0) > 14) {
      ctx.save();
      ctx.strokeStyle = 'rgba(114, 239, 221, 0.82)';
      ctx.lineWidth = 2.2;
      ctx.setLineDash([4, 3]);
      ctx.beginPath();
      ctx.arc(0, -visH * 0.45, e.radius + 9, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // Mana-Crowned Elite Halo & Crown
    if (e.isElite) {
      ctx.save();
      ctx.globalAlpha = 0.26 + Math.sin(t * 5) * 0.10;
      ctx.fillStyle = '#ffe066';
      ctx.beginPath();
      ctx.arc(0, -visH * 0.48, e.radius + 15, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
      ctx.font = 'bold 15px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('👑', 0, -visH - 12);
      ctx.restore();
    }

    // Boss Guard-Broken Vulnerability Ring
    if (e.isBoss && e.breakTimer > 0) {
      ctx.save();
      ctx.strokeStyle = '#ffe066';
      ctx.lineWidth = 3.2;
      ctx.setLineDash([6, 4]);
      ctx.beginPath();
      ctx.arc(0, -visH * 0.48, e.radius + 22, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = '#ffe066';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2.8;
      ctx.font = 'bold 11.5px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.strokeText(`💥 BROKEN +50% (${e.breakTimer.toFixed(1)}s)`, 0, -visH - 14);
      ctx.fillText(`💥 BROKEN +50% (${e.breakTimer.toFixed(1)}s)`, 0, -visH - 14);
      ctx.restore();
    }

    // Flip horizontally to match facing (1 = facing right, -1 = facing left) + dynamic combat pose tilt!
    ctx.save();
    ctx.scale((e.facing || -1) * sx, sy);
    if (inAir && !e.isDummy) {
      // Mid-air juggle tumble tilt!
      ctx.translate(0, -visH * 0.4);
      ctx.rotate(-0.28 - Math.sin(t * 14) * 0.14);
      ctx.translate(0, visH * 0.4);
    } else if (isHit && !e.isDummy) {
      ctx.rotate(-0.14 * hitSpring);
    } else if (isStun && !e.isDummy) {
      ctx.rotate(Math.sin(t * 16) * 0.12);
    } else if (isWindup) {
      ctx.rotate(e.isBoss ? -0.09 : -0.17); // crisp anticipation pull-back!
    } else if (isLunge) {
      ctx.rotate(e.isBoss ? 0.12 : 0.20); // fierce forward strike drive!
    }

    // ---- DISPATCH EVERY SINGLE ONE OF THE 65 ENEMIES & 20 BOSSES TO ITS HAND-PAINTED SPRITE SHEET (WITH BESPOKE PROCEDURAL FALLBACK!) ----
    const SheetsE = root.LOM && root.LOM.SpritesSheets;
    const Bestiary = root.LOM && root.LOM.SpritesBestiary;
    if (SheetsE && SheetsE.drawEnemySprite && SheetsE.drawEnemySprite(ctx, e, t, isHit, isChill, isWindup, isLunge, combat)) {
      // Rendered by hand-painted multi-frame Legend of Mana RGBA sprite sheet!
    } else if (Bestiary && Bestiary.drawBestiaryEntity && Bestiary.drawBestiaryEntity(ctx, e, t, isHit, isChill, isWindup, isLunge)) {
      // Rendered by bespoke expansion/epilogue/chronicle boss or mob rig!
    } else if (e.isSuperboss) {
      _drawSuperbossJumi(ctx, e, t, isHit, isWindup, isLunge);
    } else if (e.isFinale) {
      _drawBossAurelion(ctx, e, t, isHit, isWindup, isLunge);
    } else if (e.isBoss) {
      _drawBossBrambelot(ctx, e, t, isHit, isWindup, isLunge);
    } else if (e.isDummy) {
      _drawStrawDummy(ctx, e, t, isHit);
    } else if (e.type === 'bramble_slime') {
      _drawBrambleSlime(ctx, e, t, isHit, isChill, isWindup);
    } else if (e.type === 'cinder_imp') {
      _drawCinderImp(ctx, e, t, isHit, isChill, isWindup);
    } else if (e.type === 'marsh_wisp') {
      _drawLanternWisp(ctx, e, t, isHit, isChill, isWindup);
    } else if (e.type === 'zephyr_sprite') {
      _drawZephyrSprite(ctx, e, t, isHit, isChill, isWindup);
    } else if (e.type === 'prism_golem') {
      _drawPrismSentinel(ctx, e, t, isHit, isChill, isWindup);
    } else if (e.type === 'sand_scorpion') {
      _drawDuneScorpion(ctx, e, t, isHit, isChill, isWindup);
    } else if (e.type === 'phantom_corsair') {
      _drawPhantomCorsair(ctx, e, t, isHit, isChill, isWindup);
    } else if (e.type === 'clockwork_doll') {
      _drawClockworkDoll(ctx, e, t, isHit, isChill, isWindup);
    } else if (e.type === 'aegis_knight') {
      _drawAegisKnight(ctx, e, t, isHit, isChill, isWindup);
    } else if (e.type === 'astral_mage') {
      _drawAstralMage(ctx, e, t, isHit, isChill, isWindup);
    } else if (e.type === 'dryad_cleric') {
      _drawDryadCleric(ctx, e, t, isHit, isChill, isWindup);
    } else if (e.type === 'thorn_wisp_add') {
      _drawThornWispAdd(ctx, e, t, isHit, isChill);
    } else {
      _drawBrambleSlime(ctx, e, t, isHit, isChill, isWindup);
    }

    ctx.restore(); // end flipped body

    // Visual Burn / Chill / Stun Status Overlays right on the monster!
    if (isBurn) {
      ctx.save();
      for (let fi = 0; fi < 3; fi++) {
        const fx = Math.sin(t * 9 + fi * 2.1) * (e.radius * 0.65);
        const fy = -12 - ((t * 36 + fi * 14) % (visH * 0.7));
        ctx.fillStyle = fi % 2 === 0 ? '#ff6b35' : '#ffe066';
        ctx.globalAlpha = 0.78;
        ctx.beginPath();
        ctx.arc(fx, fy, 4.2, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
    if (isChill) {
      ctx.save();
      ctx.strokeStyle = 'rgba(155, 232, 255, 0.85)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-e.radius * 0.8, -6);
      ctx.lineTo(-e.radius * 0.5, -22);
      ctx.lineTo(-e.radius * 0.2, -6);
      ctx.moveTo(e.radius * 0.2, -6);
      ctx.lineTo(e.radius * 0.55, -26);
      ctx.lineTo(e.radius * 0.85, -6);
      ctx.stroke();
      ctx.restore();
    }
    if (isStun && !e.isDummy) {
      ctx.save();
      for (let si = 0; si < 3; si++) {
        const a = t * 6 + (si * Math.PI * 2) / 3;
        const sx = Math.cos(a) * (e.radius * 0.75);
        const sy = -visH + 4 + Math.sin(a) * 5;
        ctx.fillStyle = '#ffe066';
        ctx.font = 'bold 11px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('★', sx, sy);
      }
      ctx.restore();
    }

    ctx.restore();

    // Windup Exclamation Callout
    if (isWindup) {
      ctx.save();
      ctx.fillStyle = '#ff4d4d';
      ctx.strokeStyle = '#fff5dc';
      ctx.lineWidth = 3;
      ctx.font = 'bold 22px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.strokeText('!', e.x, ey - visH - 12);
      ctx.fillText('!', e.x, ey - visH - 12);
      ctx.restore();
    }

    // Crisp Overhead HP Bar + Elemental Affinity + Status Badges for Regular Enemies
    if (!e.isBoss) {
      const bw = 48;
      const bx = e.x - bw / 2;
      const by = ey - visH - 10;
      ctx.fillStyle = 'rgba(36, 26, 20, 0.82)';
      ctx.fillRect(bx - 1, by - 1, bw + 2, 7);
      const dispRatio = Math.max(0, (e.displayHp !== undefined ? e.displayHp : e.hp) / e.maxHp);
      ctx.fillStyle = '#fff1b8';
      ctx.fillRect(bx, by, bw * dispRatio, 5);
      ctx.fillStyle = e.isElite ? '#f4a261' : '#e85d5d';
      ctx.fillRect(bx, by, bw * Math.max(0, e.hp / e.maxHp), 5);

      const schemas = root.LOM && root.LOM.Schemas;
      const elMeta = schemas && schemas.ELEMENT_META && schemas.ELEMENT_META[e.element];
      const heroEl = combat && combat.heroState && combat.heroState.weapon && combat.heroState.weapon.infusedElement;
      const isCountered = Boolean(heroEl && schemas && schemas.ELEMENT_COUNTERS && schemas.ELEMENT_COUNTERS[e.element] === heroEl);
      if (elMeta) {
        ctx.save();
        ctx.font = 'bold 10.5px sans-serif';
        ctx.fillStyle = isCountered ? '#72efdd' : elMeta.color;
        ctx.fillText(isCountered ? `${elMeta.icon}✦` : elMeta.icon, bx + bw + 4, by + 6);
        ctx.restore();
      }
      const badges = [];
      if (isBurn) badges.push('🔥');
      if (isChill) badges.push('❄');
      if (isStun) badges.push('💫');
      if (badges.length > 0) {
        ctx.save();
        ctx.font = '11px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(badges.join(''), e.x, by - 4);
        ctx.restore();
      }
    }
  }

  // ==================== 12 INDIVIDUAL LEGEND-OF-MANA ENEMY & BOSS RIGS ====================

  function _drawBrambleSlime(ctx, e, t, isHit, isChill, isWindup) {
    // Translucent emerald-jade forest slime with suspended bramble vines, blossom bud & glossy specular shine!
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2;
    const baseHi = isHit ? '#ffffff' : isChill ? '#c2f0ff' : '#a8e878';
    const baseMid = isHit ? '#ffffff' : isChill ? '#6ec4eb' : '#58a852';
    const baseLo = isHit ? '#f2f2f2' : isChill ? '#357ca3' : '#2d6634';

    // Juicy teardrop jelly dome
    ctx.fillStyle = rGrad(ctx, -6, -26, 3, 0, -14, 28, baseHi, baseMid, baseLo);
    ctx.beginPath();
    ctx.moveTo(-24, -2);
    ctx.bezierCurveTo(-27, -24, -15, -36, 0, -36);
    ctx.bezierCurveTo(16, -36, 27, -23, 24, -2);
    ctx.quadraticCurveTo(0, 5, -24, -2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    if (!isHit) {
      // Internal coiled thorny bramble vine & floating golden spores visible inside translucent jelly!
      ctx.save();
      ctx.strokeStyle = 'rgba(38, 72, 34, 0.55)';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(-14, -8);
      ctx.bezierCurveTo(-6, -22, 6, -12, 12, -22);
      ctx.stroke();
      ctx.fillStyle = 'rgba(255, 244, 150, 0.85)';
      ctx.beginPath();
      ctx.arc(-8, -16 + Math.sin(t * 4) * 2, 2.2, 0, Math.PI * 2);
      ctx.arc(9, -11 - Math.sin(t * 4.5) * 2, 1.8, 0, Math.PI * 2);
      ctx.fill();
      // Glossy watercolor jelly specular highlight
      ctx.fillStyle = 'rgba(255, 255, 240, 0.58)';
      ctx.beginPath();
      ctx.ellipse(-9, -25, 7, 3.6, -0.45, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Twin fluttering fern leaves + blossoming forest bud on crown!
    const leafSway = Math.sin(t * 6) * 0.16;
    for (const [dir, ang] of [[-1, -0.65], [1, 0.55]]) {
      ctx.save();
      ctx.translate(0, -35);
      ctx.rotate(ang + leafSway * dir);
      ctx.fillStyle = '#8ad65e';
      ctx.beginPath();
      ctx.ellipse(dir * 7, -4, 9, 4.2, dir * 0.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
    ctx.fillStyle = '#ff9eb5';
    ctx.beginPath();
    ctx.arc(0, -39, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#ffe066';
    ctx.beginPath();
    ctx.arc(0, -39, 2.2, 0, Math.PI * 2);
    ctx.fill();

    // Big adorable amber-gold slime eyes + mischievous wobble grin
    drawManaEye(ctx, 9, -17, 3.4, 4.2, '#e89828', isWindup ? 'fierce' : 'normal', 1);
    drawManaEye(ctx, -1, -17, 3.0, 3.8, '#e89828', isWindup ? 'fierce' : 'normal', 1);
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    if (isWindup) {
      ctx.fillStyle = '#6e2329';
      ctx.ellipse(5, -9, 5, 3.4, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else {
      ctx.moveTo(1, -10);
      ctx.quadraticCurveTo(5, -7, 9, -10);
      ctx.stroke();
    }
  }

  function _drawCinderImp(ctx, e, t, isHit, isChill, isWindup) {
    // Winged Crimson Devil-Imp hovering & brandishing an Ember Pitchfork!
    const hover = Math.sin(t * 7.5) * 4.5;
    const wing = Math.sin(t * 16) * 9;
    ctx.save();
    ctx.translate(0, -14 + hover);
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.8;

    // Barbed flame-tipped devil tail
    ctx.strokeStyle = '#8f2419';
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.moveTo(-10, 4);
    ctx.quadraticCurveTo(-24, 10, -25, -4);
    ctx.stroke();
    ctx.fillStyle = '#ffe066';
    ctx.beginPath();
    ctx.moveTo(-25, -10);
    ctx.lineTo(-20, -2);
    ctx.lineTo(-30, -2);
    ctx.closePath();
    ctx.fill();

    // Flapping leathery crimson bat-wings
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.7;
    for (const [wx, dir] of [[-8, -1], [-4, -1]]) {
      ctx.fillStyle = isHit ? '#ffffff' : '#9c2c24';
      ctx.beginPath();
      ctx.moveTo(wx, -10);
      ctx.quadraticCurveTo(wx - 16, -28 - wing, wx - 25, -8 - wing * 0.4);
      ctx.quadraticCurveTo(wx - 15, -4, wx - 5, -2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }

    // Agile imp legs + soot vest torso
    ctx.fillStyle = isHit ? '#ffffff' : isChill ? '#7cc7f2' : '#d94d34';
    ctx.beginPath();
    ctx.roundRect(-9, -14, 18, 21, 7);
    ctx.fill();
    ctx.stroke();
    // Tattered charcoal vest + gold trim
    ctx.fillStyle = '#382a2c';
    ctx.beginPath();
    ctx.moveTo(-9, -13);
    ctx.lineTo(9, -13);
    ctx.lineTo(11, 3);
    ctx.lineTo(4, -1);
    ctx.lineTo(0, 4);
    ctx.lineTo(-5, -1);
    ctx.lineTo(-11, 3);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Expressive mischievous imp head + curved golden horns + pointed ear
    ctx.fillStyle = isHit ? '#ffffff' : isChill ? '#8fd8ff' : '#e85b40';
    ctx.beginPath();
    ctx.arc(1, -24, 11.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // Pointed goblin ear
    ctx.beginPath();
    ctx.moveTo(-8, -24);
    ctx.lineTo(-19, -28);
    ctx.lineTo(-9, -19);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Curved golden horns
    ctx.fillStyle = '#ffd166';
    for (const [hx, dx] of [[-5, -7], [5, 5]]) {
      ctx.beginPath();
      ctx.moveTo(hx, -33);
      ctx.quadraticCurveTo(hx + dx, -45, hx + dx * 0.3, -44);
      ctx.lineTo(hx + 3, -33);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }
    // Sly glowing golden eyes + fanged grin
    drawManaEye(ctx, 6.5, -24, 3.0, 3.4, '#ffe066', 'fierce', 1);
    drawManaEye(ctx, -1, -24, 2.5, 3.0, '#ffe066', 'fierce', 1);
    ctx.fillStyle = '#2b1214';
    ctx.beginPath();
    ctx.arc(4, -18, 4.5, 0, Math.PI);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(2, -18, 2, 2.2);
    ctx.fillRect(6, -18, 2, 2.2);

    // Wielded Crackling Ember Pitchfork!
    ctx.save();
    ctx.translate(10, -8);
    ctx.rotate(isWindup ? -0.95 : -0.15);
    ctx.strokeStyle = '#5c3419';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-10, 8);
    ctx.lineTo(18, -14);
    ctx.stroke();
    // Glowing trident prongs
    ctx.strokeStyle = isWindup ? '#ffe066' : '#ff6b35';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(14, -17);
    ctx.lineTo(22, -23);
    ctx.moveTo(18, -14);
    ctx.lineTo(26, -20);
    ctx.moveTo(21, -10);
    ctx.lineTo(29, -16);
    ctx.stroke();
    ctx.restore();
    ctx.restore();
  }

  function _drawLanternWisp(ctx, e, t, isHit, isChill, isWindup) {
    // Hooded Moonlit Marsh Specter swinging a glowing Brass Lantern + Orbiting Will-o'-Wisps!
    const bob = Math.sin(t * 4.2) * 5;
    ctx.save();
    ctx.translate(0, -10 + bob);
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.8;

    // Translucent ghostly cloak with billowing tattered wisp tails
    ctx.save();
    ctx.globalAlpha = 0.90;
    ctx.fillStyle = isHit
      ? '#ffffff'
      : vGrad(ctx, 0, -48, 0, 8, '#3f689e', '#2c4173', 'rgba(42, 46, 86, 0.25)');
    ctx.beginPath();
    ctx.moveTo(-16, -24);
    ctx.quadraticCurveTo(-20, -46, 0, -52);
    ctx.lineTo(-10, -56); // drooping pointed wizard-cowl tip!
    ctx.quadraticCurveTo(16, -46, 17, -22);
    ctx.lineTo(20, 4);
    // Wavy tattered specter hem
    ctx.quadraticCurveTo(12, -2 + Math.sin(t * 8) * 3, 6, 7);
    ctx.quadraticCurveTo(0, 0, -6, 8);
    ctx.quadraticCurveTo(-13, -1 - Math.sin(t * 8) * 3, -19, 4);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    // Shadowed hood cavity + glowing amethyst eyes
    ctx.fillStyle = '#141426';
    ctx.beginPath();
    ctx.ellipse(4, -33, 9.5, 10, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = isWindup ? '#ff9be6' : '#c5a3ff';
    ctx.beginPath();
    ctx.ellipse(7.5, -33, 2.6, 3.4, 0, 0, Math.PI * 2);
    ctx.ellipse(1.2, -33, 2.2, 3.0, 0, 0, Math.PI * 2);
    ctx.fill();

    // Swinging Ornate Brass Marsh Lantern held forward!
    const swing = Math.sin(t * 5) * 0.25 + (isWindup ? -0.45 : 0);
    ctx.save();
    ctx.translate(18, -22);
    ctx.rotate(swing);
    // Ethereal sleeve holding chain
    ctx.strokeStyle = '#d9a441';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-4, -2);
    ctx.lineTo(4, 6);
    ctx.stroke();
    // Glowing turquoise-gold lantern glass
    ctx.fillStyle = rGrad(ctx, 4, 14, 1, 4, 14, 13, '#ffffff', '#72efdd', 'rgba(114, 239, 221, 0)');
    ctx.beginPath();
    ctx.arc(4, 14, 13, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffe999';
    ctx.strokeStyle = '#5c3c16';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.roundRect(-1, 7, 10, 13, 3);
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    // Two orbiting miniature will-o'-wisp orbs
    for (let wi = 0; wi < 2; wi++) {
      const a = t * 3.2 + wi * Math.PI;
      const wx = Math.cos(a) * 26;
      const wy = -30 + Math.sin(a) * 9;
      ctx.fillStyle = '#9be0ff';
      ctx.beginPath();
      ctx.arc(wx, wy, 3.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(wx, wy, 1.7, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function _drawZephyrSprite(ctx, e, t, isHit, isChill, isWindup) {
    // Graceful Legend of Mana Woodland Wind-Faerie with 4 Gossamer Butterfly Wings & Dandelion Wand!
    const hover = Math.sin(t * 6.5) * 5.5;
    const flap = Math.sin(t * 18) * 0.38;
    ctx.save();
    ctx.translate(0, -14 + hover);
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.6;

    // 4 Iridescent Translucent Gossamer Wings
    ctx.save();
    ctx.fillStyle = 'rgba(220, 255, 226, 0.72)';
    ctx.strokeStyle = '#52b788';
    ctx.lineWidth = 1.5;
    // Upper wing
    ctx.save();
    ctx.translate(-5, -18);
    ctx.rotate(-0.45 + flap);
    ctx.beginPath();
    ctx.ellipse(-12, -5, 15, 8.5, -0.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
    // Lower wing
    ctx.save();
    ctx.translate(-5, -12);
    ctx.rotate(0.25 - flap * 0.8);
    ctx.beginPath();
    ctx.ellipse(-9, 5, 11, 6, 0.35, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
    ctx.restore();

    // Swirling translucent wind ribbon around waist
    ctx.save();
    ctx.strokeStyle = 'rgba(255, 245, 170, 0.72)';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.ellipse(0, -6, 20, 6.5, Math.sin(t * 4) * 0.2, 0, Math.PI * 1.5);
    ctx.stroke();
    ctx.restore();

    // Layered Emerald Petal Dress
    ctx.fillStyle = isHit ? '#ffffff' : isChill ? '#8fd8ff' : vGrad(ctx, 0, -22, 0, 4, '#84e3ad', '#3ba370');
    ctx.beginPath();
    ctx.moveTo(-6, -21);
    ctx.lineTo(6, -21);
    ctx.lineTo(13, 2);
    ctx.lineTo(5, -2);
    ctx.lineTo(0, 4);
    ctx.lineTo(-5, -2);
    ctx.lineTo(-13, 2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Dandelion fluff collar + bright faerie head + leaf crown
    ctx.fillStyle = '#fff9d6';
    ctx.beginPath();
    ctx.ellipse(0, -22, 8.5, 3.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = isHit ? '#ffffff' : '#fce5cf';
    ctx.beginPath();
    ctx.arc(1, -31, 9.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    drawManaEye(ctx, 5.5, -30.5, 2.5, 3.2, '#2d9c6c', isWindup ? 'fierce' : 'normal', 1);
    // Sunlit golden hair + twin leaf antennae
    ctx.fillStyle = '#ffe066';
    ctx.beginPath();
    ctx.arc(0, -34, 10, Math.PI * 0.9, Math.PI * 2.1);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#52b788';
    ctx.beginPath();
    ctx.ellipse(-4, -44, 3, 6, -0.4, 0, Math.PI * 2);
    ctx.ellipse(4, -44, 3, 6, 0.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Dandelion Wind-Chime Wand
    ctx.strokeStyle = '#7c5333';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(8, -14);
    ctx.lineTo(22, -26);
    ctx.stroke();
    ctx.fillStyle = '#fffef0';
    ctx.beginPath();
    ctx.arc(23, -27, 5.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#ffe066';
    ctx.lineWidth = 1.4;
    ctx.stroke();
    ctx.restore();
  }

  function _drawPrismSentinel(ctx, e, t, isHit, isChill, isWindup) {
    // Faceted Floating Crystal Automaton with Astrolabe Gold Ring & Orbiting Crystal Shoulders!
    const hover = Math.sin(t * 4.5) * 5;
    const flare = isWindup ? 8 : 0;
    ctx.save();
    ctx.translate(0, -10 + hover);

    // Rotating etched golden astrolabe halo behind crystal
    ctx.save();
    ctx.translate(0, -28);
    ctx.rotate(t * 1.4);
    ctx.strokeStyle = '#ffe066';
    ctx.lineWidth = 2.2;
    ctx.setLineDash([8, 4]);
    ctx.beginPath();
    ctx.arc(0, 0, 26 + flare * 0.4, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    // Orbiting Floating Crystal Shard Shoulders
    ctx.strokeStyle = '#2c4c6b';
    ctx.lineWidth = 1.8;
    for (const dir of [-1, 1]) {
      const sx = dir * (22 + flare);
      const sy = -30 + Math.sin(t * 5 + dir) * 4;
      ctx.fillStyle = isHit ? '#ffffff' : dir > 0 ? '#a8f0ff' : '#ffd1f5';
      ctx.beginPath();
      ctx.moveTo(sx, sy - 11);
      ctx.lineTo(sx + 6, sy);
      ctx.lineTo(sx, sy + 11);
      ctx.lineTo(sx - 6, sy);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }

    // Main Multi-Faceted Octahedral Crystal Body (4 shading planes!)
    ctx.fillStyle = isHit ? '#ffffff' : isChill ? '#c2f0ff' : '#9ee5ff';
    ctx.beginPath();
    ctx.moveTo(0, -56);
    ctx.lineTo(20, -28);
    ctx.lineTo(0, 0);
    ctx.lineTo(-20, -28);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    if (!isHit) {
      // Top-left bright prism facet
      ctx.fillStyle = 'rgba(255, 255, 255, 0.55)';
      ctx.beginPath();
      ctx.moveTo(0, -56);
      ctx.lineTo(0, -28);
      ctx.lineTo(-20, -28);
      ctx.closePath();
      ctx.fill();
      // Bottom-right lavender refraction facet
      ctx.fillStyle = 'rgba(132, 94, 194, 0.35)';
      ctx.beginPath();
      ctx.moveTo(0, -28);
      ctx.lineTo(20, -28);
      ctx.lineTo(0, 0);
      ctx.closePath();
      ctx.fill();
    }

    // Glowing Celestial Core Eye
    ctx.fillStyle = isWindup ? '#ff6b6b' : '#ffe066';
    ctx.beginPath();
    ctx.arc(4, -28, 6.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(5.5, -29.5, 2.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function _drawDuneScorpion(ctx, e, t, isHit, isChill, isWindup) {
    // Armored Desert Scorpion with 6 Scuttling Legs, Snapping Pincers & 5-Segment Stinger Tail!
    const scuttle = Math.sin(t * 14);
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.8;

    // 6 Scuttling segmented legs
    for (let li = 0; li < 3; li++) {
      const lx = -12 + li * 10;
      const lift = (li % 2 === 0 ? scuttle : -scuttle) * 3.5;
      ctx.strokeStyle = '#5c3614';
      ctx.lineWidth = 2.8;
      ctx.beginPath();
      ctx.moveTo(lx, -10);
      ctx.lineTo(lx - 3, -2 + lift);
      ctx.lineTo(lx - 7, 3 + lift);
      ctx.stroke();
    }

    // 5-Segment Articulated Curved Scorpion Tail (cocks forward during windup!)
    const tailPts = isWindup
      ? [[-18, -16], [-26, -28], [-22, -42], [-8, -48], [6, -42]]
      : [[-18, -15], [-28, -24], [-28, -37], [-17, -44], [-5, -40]];
    for (let ti = 0; ti < tailPts.length; ti++) {
      const [tx, ty] = tailPts[ti];
      ctx.fillStyle = isHit ? '#ffffff' : isChill ? '#7cc7f2' : ti % 2 === 0 ? '#d98f2b' : '#b86e1c';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(tx, ty, 6.2 - ti * 0.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
    // Glowing Venomous Ember Stinger
    const [sx, sy] = tailPts[tailPts.length - 1];
    ctx.fillStyle = isWindup ? '#ffe066' : '#ff4d2e';
    ctx.beginPath();
    ctx.moveTo(sx, sy - 4);
    ctx.lineTo(sx + 13, sy + 2);
    ctx.lineTo(sx, sy + 5);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Layered Amber Chitin Carapace
    ctx.fillStyle = isHit ? '#ffffff' : isChill ? '#7cc7f2' : vGrad(ctx, -20, -26, 20, -4, '#f2bb55', '#cf8425', '#8c4e12');
    ctx.beginPath();
    ctx.ellipse(0, -15, 23, 12.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // Carapace plate ridges
    ctx.strokeStyle = '#6b3b10';
    ctx.lineWidth = 1.5;
    for (const rx of [-8, 0, 8]) {
      ctx.beginPath();
      ctx.arc(rx, -15, 11, -1.1, 1.1);
      ctx.stroke();
    }

    // Oversized Snapping Pincer Claws!
    const snap = isWindup ? 0.45 : Math.abs(Math.sin(t * 5)) * 0.22;
    ctx.save();
    ctx.translate(20, -15);
    ctx.fillStyle = isHit ? '#ffffff' : '#e09630';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.7;
    // Upper pincer
    ctx.save();
    ctx.rotate(-0.35 - snap);
    ctx.beginPath();
    ctx.ellipse(8, -2, 10, 4.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
    // Lower pincer
    ctx.save();
    ctx.rotate(0.35 + snap);
    ctx.beginPath();
    ctx.ellipse(8, 2, 9, 4, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
    ctx.restore();

    // Fierce glowing desert eyes
    drawManaEye(ctx, 14, -18, 2.6, 2.8, '#ff4d2e', 'fierce', 1);
  }

  function _drawPhantomCorsair(ctx, e, t, isHit, isChill, isWindup) {
    // S.S. Buccaneer Ghost Pirate Captain with Tricorn Hat, Billowing Seafoam Coat & Spectral Cutlass!
    const bob = Math.sin(t * 4.5) * 4;
    ctx.save();
    ctx.translate(0, -8 + bob);
    ctx.globalAlpha = 0.90;
    ctx.strokeStyle = '#18324a';
    ctx.lineWidth = 1.9;

    // Billowing Spectral Buccaneer Greatcoat fading into mist below
    ctx.fillStyle = isHit
      ? '#ffffff'
      : vGrad(ctx, 0, -40, 0, 6, '#5699c9', '#2f5f87', 'rgba(47, 95, 135, 0.20)');
    ctx.beginPath();
    ctx.moveTo(-13, -36);
    ctx.lineTo(13, -36);
    ctx.lineTo(18, 4);
    ctx.quadraticCurveTo(8, -2, 2, 6);
    ctx.quadraticCurveTo(-5, 0, -16, 5);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Gold pirate coat buttons & sash
    ctx.fillStyle = '#ffe066';
    ctx.fillRect(-13, -20, 26, 4);
    ctx.beginPath();
    ctx.arc(5, -28, 2, 0, Math.PI * 2);
    ctx.arc(5, -23, 2, 0, Math.PI * 2);
    ctx.fill();

    // Ghostly Skull Visage + Eyepatch + Glowing Cyan Eye
    ctx.fillStyle = isHit ? '#ffffff' : '#d6f4ff';
    ctx.beginPath();
    ctx.arc(1, -44, 11.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // Pirate eyepatch strap
    ctx.strokeStyle = '#1a2736';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-9, -48);
    ctx.lineTo(11, -42);
    ctx.stroke();
    ctx.fillStyle = '#14202e';
    ctx.beginPath();
    ctx.arc(-2, -44, 3.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = isWindup ? '#ffe066' : '#48e5e0';
    ctx.beginPath();
    ctx.arc(6.5, -44, 2.8, 0, Math.PI * 2);
    ctx.fill();

    // Oversized Gold-Trimmed Tricorn Hat + Tattered White Plume!
    ctx.fillStyle = '#1e3045';
    ctx.strokeStyle = '#d9a441';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-24, -50);
    ctx.quadraticCurveTo(-8, -64, 1, -63);
    ctx.quadraticCurveTo(12, -62, 24, -50);
    ctx.quadraticCurveTo(0, -47, -24, -50);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Fluttering ghost feather plume
    ctx.fillStyle = '#d6f8ff';
    ctx.strokeStyle = '#3c7da6';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.ellipse(-14, -60 + Math.sin(t * 7) * 2, 11, 4.5, -0.35, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Raised Glowing Spectral Pirate Cutlass!
    ctx.save();
    ctx.translate(12, -26);
    ctx.rotate(isWindup ? -1.2 : -0.25);
    ctx.fillStyle = '#d9a441';
    ctx.strokeStyle = '#18324a';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(0, 0, 5, -Math.PI / 2, Math.PI / 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#9beeff';
    ctx.beginPath();
    ctx.moveTo(2, -3);
    ctx.quadraticCurveTo(22, -9, 32, -2);
    ctx.quadraticCurveTo(20, 4, 2, 3);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
    ctx.restore();
  }

  function _drawClockworkDoll(ctx, e, t, isHit, isChill, isWindup) {
    // Junkyard of Echoes Fairytale Wind-Up Marionette with Spinning Brass Key & Porcelain Mask!
    const march = Math.sin(t * 10);
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.8;

    // Continuously spinning oversized golden wind-up key on its back!
    ctx.save();
    ctx.translate(-16, -27);
    ctx.strokeStyle = '#e8b931';
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(-9, 0);
    ctx.stroke();
    ctx.save();
    ctx.translate(-12, 0);
    ctx.scale(1, 0.35 + Math.abs(Math.cos(t * 7)) * 0.65);
    ctx.beginPath();
    ctx.arc(0, -5, 5.5, 0, Math.PI * 2);
    ctx.arc(0, 5, 5.5, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
    ctx.restore();

    // Ball-jointed wooden legs
    for (const [lx, sy] of [[-6, march * 4], [6, -march * 4]]) {
      ctx.fillStyle = '#a87032';
      ctx.fillRect(lx - 3, -14 + sy * 0.4, 6, 13);
      ctx.strokeRect(lx - 3, -14 + sy * 0.4, 6, 13);
      ctx.fillStyle = '#ffe066';
      ctx.beginPath();
      ctx.arc(lx, -8 + sy * 0.4, 2.8, 0, Math.PI * 2);
      ctx.fill();
    }

    // Harlequin velvet/brass bodice
    ctx.fillStyle = isHit ? '#ffffff' : vGrad(ctx, -13, -38, 13, -12, '#e3ac4b', '#b57424', '#7a4712');
    ctx.beginPath();
    ctx.roundRect(-13, -38, 26, 26, 7);
    ctx.fill();
    ctx.stroke();
    // Ruffled Victorian jester collar
    ctx.fillStyle = '#fff5e0';
    ctx.beginPath();
    for (let ri = -14; ri <= 14; ri += 7) {
      ctx.arc(ri, -38, 4.5, 0, Math.PI * 2);
    }
    ctx.fill();
    ctx.stroke();

    // Porcelain doll mask head with blush cheeks & button eyes
    ctx.fillStyle = isHit ? '#ffffff' : '#fff8eb';
    ctx.beginPath();
    ctx.arc(0, -49, 11.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = 'rgba(235, 100, 110, 0.55)';
    ctx.beginPath();
    ctx.arc(7, -46, 2.8, 0, Math.PI * 2);
    ctx.arc(-2, -46, 2.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#241a16';
    ctx.beginPath();
    ctx.arc(5.5, -50, 2.4, 0, Math.PI * 2);
    ctx.arc(-1.5, -50, 2.2, 0, Math.PI * 2);
    ctx.fill();
    // Little jester cap + brass bell
    ctx.fillStyle = '#9c364b';
    ctx.beginPath();
    ctx.moveTo(-11, -56);
    ctx.quadraticCurveTo(-4, -70, 9, -63);
    ctx.lineTo(10, -56);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#ffe066';
    ctx.beginPath();
    ctx.arc(10, -63, 3.2, 0, Math.PI * 2);
    ctx.fill();

    // Clock-hand dagger held forward
    ctx.save();
    ctx.translate(12, -26);
    ctx.rotate(isWindup ? -1.1 : 0.15);
    ctx.fillStyle = '#ffe066';
    ctx.beginPath();
    ctx.moveTo(0, -3);
    ctx.lineTo(24, 0);
    ctx.lineTo(0, 3);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  function _drawStrawDummy(ctx, e, t, isHit) {
    const springWobble = Math.abs(e.dummyAngle || 0) > 0.002 ? e.dummyAngle : (isHit ? Math.sin(e.hitFlash * 85) * 0.24 : Math.sin(t * 2) * 0.02);
    ctx.rotate(springWobble);
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2;
    // Oak post & crossbar
    ctx.fillStyle = '#7c5333';
    ctx.fillRect(-4.5, -60, 9, 62);
    ctx.strokeRect(-4.5, -60, 9, 62);
    ctx.fillRect(-30, -40, 60, 7.5);
    ctx.strokeRect(-30, -40, 60, 7.5);
    // Bursting straw tufts at wrists
    ctx.strokeStyle = '#e6bd5a';
    ctx.lineWidth = 2.4;
    for (const dir of [-1, 1]) {
      for (const dy of [-4, 0, 4]) {
        ctx.beginPath();
        ctx.moveTo(dir * 29, -36);
        ctx.lineTo(dir * 38, -36 + dy);
        ctx.stroke();
      }
    }
    // Quilted straw torso + painted bullseye
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2;
    ctx.fillStyle = isHit ? '#ffffff' : vGrad(ctx, -17, -46, 17, -14, '#f5d47a', '#d9a441');
    ctx.beginPath();
    ctx.roundRect(-17, -46, 34, 32, 8);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#c84b4b';
    ctx.beginPath();
    ctx.arc(0, -30, 8.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fff5dc';
    ctx.beginPath();
    ctx.arc(0, -30, 4.2, 0, Math.PI * 2);
    ctx.fill();
    // Stitched smiley burlap head + dented iron kettle helmet + sprout leaf
    ctx.fillStyle = '#ebd4a7';
    ctx.beginPath();
    ctx.arc(0, -58, 12.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = INK;
    ctx.font = 'bold 9px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('x   x', 0, -56);
    ctx.fillStyle = '#5c6b73';
    ctx.beginPath();
    ctx.arc(0, -64, 13.5, Math.PI, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#6ad191';
    ctx.beginPath();
    ctx.ellipse(3, -79, 5, 3, -0.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }

  function _drawBossBrambelot(ctx, e, t, isHit, isWindup, isLunge) {
    // BOSS 1: LORD BRAMBELOT, DRAMATIC ROSE KNIGHT (~102px tall!)
    const stride = Math.sin(e.animPhase) * 5;
    const capeWave = Math.sin(t * 6.5) * 7;

    if (e.phase >= 2) {
      ctx.save();
      ctx.globalAlpha = 0.30 + Math.sin(t * 7) * 0.12;
      ctx.fillStyle = rGrad(ctx, 0, -48, 8, 0, -48, 60, '#ff4d6d', '#8c1d40', 'rgba(255,77,109,0)');
      ctx.beginPath();
      ctx.arc(0, -48, 60, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    ctx.strokeStyle = '#1f1426';
    ctx.lineWidth = 2.3;

    // Billowing Crimson Velvet Rose-Petal Cape
    ctx.fillStyle = vGrad(ctx, -10, -70, -54, -4, '#d93860', '#8f1d3e');
    ctx.beginPath();
    ctx.moveTo(-8, -68);
    ctx.quadraticCurveTo(-46, -54 + capeWave * 0.5, -56, -8 + capeWave);
    ctx.quadraticCurveTo(-34, -2, -12, -8);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Articulated Armored Amethyst Greaves & Spiked Sabatons
    for (const [lx, sy] of [[-12, stride * 0.5], [8, -stride * 0.5]]) {
      ctx.fillStyle = '#3b244a';
      ctx.beginPath();
      ctx.roundRect(lx - 6, -24 + sy, 13, 24, 4);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#ffd166';
      ctx.fillRect(lx - 6, -15 + sy, 13, 4);
    }

    // Broad Gilded Amethyst Cuirass with Crimson Rose Crest
    ctx.fillStyle = isHit ? '#ffffff' : vGrad(ctx, -24, -68, 24, -20, '#80539c', '#54336b', '#301a40');
    ctx.beginPath();
    ctx.roundRect(-23, -68, 46, 48, 11);
    ctx.fill();
    ctx.stroke();
    // Gold filigree chest trim + crimson rose emblem
    ctx.strokeStyle = '#ffd166';
    ctx.lineWidth = 2.4;
    ctx.strokeRect(-16, -61, 32, 34);
    ctx.fillStyle = '#ff4d6d';
    ctx.beginPath();
    ctx.arc(2, -45, 7, 0, Math.PI * 2);
    ctx.fill();

    // Thorny Rose-Vine Pauldrons
    ctx.strokeStyle = '#1f1426';
    ctx.lineWidth = 2.2;
    ctx.fillStyle = '#ffd166';
    for (const px of [-22, 22]) {
      ctx.beginPath();
      ctx.arc(px, -60, 10.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }

    // Ornate Gilded Rose Greathelm + Flowing Rose Plume + Glowing Ruby Visor
    ctx.fillStyle = isHit ? '#ffffff' : vGrad(ctx, -14, -92, 14, -66, '#fff0b3', '#e8b931', '#a67614');
    ctx.beginPath();
    ctx.arc(0, -78, 17, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // Sweeping dramatic crimson rose plume
    ctx.fillStyle = '#ff4d6d';
    ctx.beginPath();
    ctx.moveTo(-4, -93);
    ctx.quadraticCurveTo(-28, -110 + capeWave * 0.4, -36, -84 + capeWave * 0.6);
    ctx.quadraticCurveTo(-18, -88, -2, -90);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Glowing crimson visor eyes
    ctx.fillStyle = '#1f1426';
    ctx.fillRect(0, -82, 15, 6);
    ctx.fillStyle = e.phase >= 2 ? '#ffe066' : '#ff4d6d';
    ctx.beginPath();
    ctx.arc(8, -79, 3, 0, Math.PI * 2);
    ctx.fill();

    // Giant Thorn-Entwined Rose Greatsword!
    ctx.save();
    ctx.translate(22, -46);
    const swAng = isWindup ? -1.85 : isLunge ? 0.55 : -0.45 + Math.sin(t * 3) * 0.08;
    ctx.rotate(swAng);
    if (e.phase >= 2 || isWindup) {
      ctx.shadowColor = '#ff4d6d';
      ctx.shadowBlur = 14;
    }
    ctx.fillStyle = '#ffd166';
    ctx.fillRect(-10, -4, 14, 8);
    ctx.fillRect(2, -13, 6, 26);
    ctx.strokeRect(2, -13, 6, 26);
    ctx.fillStyle = vGrad(ctx, 8, -7, 8, 7, '#ffffff', '#e6c2d6', '#7b4363');
    ctx.beginPath();
    ctx.moveTo(8, -6);
    ctx.lineTo(54, -8);
    ctx.lineTo(66, 0);
    ctx.lineTo(54, 8);
    ctx.lineTo(8, 6);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  function _drawBossAurelion(ctx, e, t, isHit, isWindup, isLunge) {
    // GRAND FINALE BOSS: ARCH-DRAGON AURELION, MANA'S ECHO (~124px Majestic Mana Dragon!)
    const flap = Math.sin(t * 5.2) * 18;
    const hover = Math.sin(t * 3.2) * 6;
    ctx.save();
    ctx.translate(0, hover);

    // Celestial Mana Tree Halo
    ctx.save();
    ctx.globalAlpha = 0.28 + (e.phase >= 2 ? 0.16 : 0) + Math.sin(t * 5) * 0.08;
    ctx.fillStyle = rGrad(ctx, 0, -54, 10, 0, -54, 72, '#ffffff', e.phase === 3 ? '#ffe066' : '#72efdd', 'rgba(114,239,221,0)');
    ctx.beginPath();
    ctx.arc(0, -54, 72, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    ctx.strokeStyle = '#3b2710';
    ctx.lineWidth = 2.4;

    // Sweeping Emerald & Gold Mana Dragon Wing (Back & Front Membranes!)
    ctx.fillStyle = vGrad(ctx, -10, -108, -76, -24, '#84f0b5', '#44a875', '#255c42');
    ctx.beginPath();
    ctx.moveTo(-6, -54);
    ctx.quadraticCurveTo(-52, -118 - flap, -76, -42 - flap * 0.45);
    ctx.quadraticCurveTo(-50, -30, -34, -40);
    ctx.quadraticCurveTo(-24, -22, -10, -32);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Sunlit wing bone struts
    ctx.strokeStyle = '#ffe066';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(-8, -52);
    ctx.lineTo(-68, -44 - flap * 0.4);
    ctx.moveTo(-8, -50);
    ctx.lineTo(-42, -36);
    ctx.stroke();

    // Sweeping Crested Dragon Tail with Mana Crystal Tip
    ctx.strokeStyle = '#b88218';
    ctx.lineWidth = 10;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-22, -26);
    ctx.quadraticCurveTo(-56, -12, -62, -34 + Math.sin(t * 4) * 6);
    ctx.stroke();
    ctx.fillStyle = '#72efdd';
    ctx.strokeStyle = '#254a4a';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-62, -46 + Math.sin(t * 4) * 6);
    ctx.lineTo(-54, -34 + Math.sin(t * 4) * 6);
    ctx.lineTo(-62, -22 + Math.sin(t * 4) * 6);
    ctx.lineTo(-70, -34 + Math.sin(t * 4) * 6);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Clawed Dragon Limbs + Armored Golden Body + Ivory Ribbed Belly
    ctx.strokeStyle = '#3b2710';
    ctx.lineWidth = 2.4;
    ctx.fillStyle = isHit ? '#ffffff' : vGrad(ctx, -28, -64, 28, -14, '#fff0a8', '#e8b931', '#a67414');
    ctx.beginPath();
    ctx.ellipse(0, -40, 32, 26, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // Ivory belly scale plates
    ctx.fillStyle = '#fff8de';
    ctx.beginPath();
    ctx.ellipse(10, -36, 16, 18, 0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Regal Horned Dragon Head + Flowing Emerald Mane + Roaring Jaw on Windup!
    ctx.fillStyle = '#55b884';
    ctx.beginPath();
    ctx.moveTo(4, -74);
    ctx.quadraticCurveTo(-18, -86, -24, -60);
    ctx.lineTo(4, -56);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = isHit ? '#ffffff' : vGrad(ctx, 4, -92, 34, -60, '#fff2b3', '#e8b931');
    ctx.beginPath();
    ctx.ellipse(18, -74, 21, 16, 0.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // Glowing Turquoise Mana Horns
    ctx.fillStyle = e.phase === 3 ? '#ffe066' : '#72efdd';
    ctx.beginPath();
    ctx.moveTo(8, -86);
    ctx.lineTo(-4, -112);
    ctx.lineTo(18, -88);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Roaring fiery-mana mouth during windup!
    if (isWindup || isLunge) {
      ctx.fillStyle = '#72efdd';
      ctx.beginPath();
      ctx.ellipse(32, -66, 9, 6, 0.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
    drawManaEye(ctx, 25, -77, 4.0, 4.4, '#48e5e0', 'fierce', 1);
    ctx.restore();
  }

  function _drawSuperbossJumi(ctx, e, t, isHit, isWindup, isLunge) {
    // SUPERBOSS: ELAZUL'S SHADOW, JUMI STARLIGHT KNIGHT (~102px tall!)
    const hover = Math.sin(t * 4) * 4;
    const cloakWave = Math.sin(t * 7) * 8;
    ctx.save();
    ctx.translate(0, hover);

    // Radiant Starlight Aura
    ctx.save();
    ctx.globalAlpha = 0.30 + Math.sin(t * 6) * 0.10;
    ctx.fillStyle = rGrad(ctx, 0, -48, 8, 0, -48, 62, '#ffffff', e.phase === 3 ? '#ffe066' : '#8d7bff', 'rgba(141,123,255,0)');
    ctx.beginPath();
    ctx.arc(0, -48, 62, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // 3 Orbiting Faceted Jumi Crystal Blades!
    for (let b = 0; b < 3; b++) {
      const ang = t * 3.4 + (b * Math.PI * 2) / 3;
      const bx = Math.cos(ang) * 44;
      const by = -46 + Math.sin(ang) * 18;
      ctx.fillStyle = e.phase === 3 ? '#ffe066' : '#72efdd';
      ctx.strokeStyle = '#1f183b';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(bx, by - 12);
      ctx.lineTo(bx + 6, by);
      ctx.lineTo(bx, by + 12);
      ctx.lineTo(bx - 6, by);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }

    ctx.strokeStyle = '#1f183b';
    ctx.lineWidth = 2.2;

    // Asymmetric Indigo-and-White Starlight Knight Cloak
    ctx.fillStyle = vGrad(ctx, -6, -68, -48, -6, '#5c4eb5', '#2a225c');
    ctx.beginPath();
    ctx.moveTo(-6, -68);
    ctx.quadraticCurveTo(-40, -50 + cloakWave * 0.4, -48, -6 + cloakWave);
    ctx.lineTo(-10, -10);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Knight Greaves
    for (const lx of [-10, 7]) {
      ctx.fillStyle = '#362c6e';
      ctx.beginPath();
      ctx.roundRect(lx - 5, -24, 11, 24, 4);
      ctx.fill();
      ctx.stroke();
    }

    // Ornate Silver-Gilt Lamellar Breastplate + Pulsing Faceted Jumi Core Jewel!
    ctx.fillStyle = isHit ? '#ffffff' : vGrad(ctx, -20, -68, 20, -20, '#8d7bff', '#5b4cb8', '#332873');
    ctx.beginPath();
    ctx.roundRect(-20, -66, 40, 44, 10);
    ctx.fill();
    ctx.stroke();
    // Silver pauldrons
    ctx.fillStyle = '#e6e4fa';
    ctx.beginPath();
    ctx.ellipse(-20, -58, 9, 7, -0.3, 0, Math.PI * 2);
    ctx.ellipse(20, -58, 9, 7, 0.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // Faceted Jumi Starlight Core Gem
    ctx.fillStyle = e.phase === 3 ? '#ffe066' : '#72efdd';
    ctx.beginPath();
    ctx.moveTo(2, -55);
    ctx.lineTo(10, -45);
    ctx.lineTo(2, -35);
    ctx.lineTo(-6, -45);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Flowing Violet-Silver Hair + Crescent Jumi Starlight Helm!
    ctx.fillStyle = '#c5b8f2';
    ctx.beginPath();
    ctx.moveTo(-6, -84);
    ctx.quadraticCurveTo(-28, -86, -32, -62 + cloakWave * 0.4);
    ctx.lineTo(-8, -68);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = isHit ? '#ffffff' : '#edeaff';
    ctx.beginPath();
    ctx.arc(0, -78, 15.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // Luminous starlight visor + crescent crest
    ctx.fillStyle = '#72efdd';
    ctx.fillRect(1, -81, 13, 5);
    ctx.fillStyle = '#ffe066';
    ctx.beginPath();
    ctx.moveTo(0, -92);
    ctx.lineTo(-6, -104);
    ctx.lineTo(3, -96);
    ctx.lineTo(12, -104);
    ctx.lineTo(6, -92);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Towering Prismatic Jumi Greatsword!
    ctx.save();
    ctx.translate(20, -44);
    ctx.rotate(isWindup ? -1.8 : isLunge ? 0.55 : -0.35);
    ctx.shadowColor = e.phase === 3 ? '#ffe066' : '#72efdd';
    ctx.shadowBlur = 16;
    ctx.fillStyle = '#ffe066';
    ctx.fillRect(0, -12, 6, 24);
    ctx.fillStyle = e.phase === 3 ? '#fff5b8' : '#b8fff9';
    ctx.beginPath();
    ctx.moveTo(6, -5.5);
    ctx.lineTo(54, -7);
    ctx.lineTo(66, 0);
    ctx.lineTo(54, 7);
    ctx.lineTo(6, 5.5);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
    ctx.restore();
  }

  /** Milestone 3 Tactical Archetype: Shielded Aegis Knight with Tower Kite Shield! */
  function _drawAegisKnight(ctx, e, t, isHit, isChill, isWindup) {
    const shieldUp = e.shieldFront && (e.guardBrokenTimer || 0) <= 0;
    ctx.save();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.0;
    // Armored cobalt cape
    ctx.fillStyle = '#334d73';
    ctx.beginPath();
    ctx.moveTo(-8, -44);
    ctx.lineTo(-26, -6);
    ctx.lineTo(-4, -8);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Steel breastplate & greaves
    ctx.fillStyle = isHit ? '#ffffff' : isChill ? '#8fd8ff' : vGrad(ctx, -14, -44, 14, -4, '#92b4d4', '#557599', '#324863');
    ctx.beginPath();
    ctx.roundRect(-14, -42, 28, 36, 7);
    ctx.fill();
    ctx.stroke();
    // Visored knight helm + plume
    ctx.fillStyle = '#d4e6f5';
    ctx.beginPath();
    ctx.arc(0, -52, 12.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#e8b931';
    ctx.fillRect(2, -55, 10, 4);
    // Towering Front Aegis Shield (glows blue while intact!)
    if (shieldUp) {
      ctx.save();
      ctx.shadowColor = '#72efdd';
      ctx.shadowBlur = 10;
      ctx.fillStyle = vGrad(ctx, 10, -46, 26, -4, '#e6f5ff', '#7cb3de', '#3d638a');
      ctx.strokeStyle = '#ffe066';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(11, -46);
      ctx.lineTo(25, -42);
      ctx.lineTo(25, -14);
      ctx.lineTo(17, -2);
      ctx.lineTo(11, -14);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    } else {
      ctx.fillStyle = '#ffe066';
      ctx.font = 'bold 10px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('💥OPEN', 0, -68);
    }
    ctx.restore();
  }

  /** Milestone 3 Tactical Archetype: Z-Lane Kiting Astral Mage */
  function _drawAstralMage(ctx, e, t, isHit, isChill, isWindup) {
    const hover = Math.sin(t * 4.5) * 4.5;
    ctx.save();
    ctx.translate(0, -6 + hover);
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.8;
    // Starry violet robes
    ctx.fillStyle = isHit ? '#ffffff' : isChill ? '#8fd8ff' : vGrad(ctx, 0, -40, 0, 2, '#9a7bd6', '#5e439c', '#362366');
    ctx.beginPath();
    ctx.moveTo(-10, -34);
    ctx.lineTo(10, -34);
    ctx.lineTo(16, 2);
    ctx.lineTo(-16, 2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Pointed Storybook Sorcerer Hat + glowing eyes
    ctx.fillStyle = '#241a38';
    ctx.beginPath();
    ctx.arc(0, -42, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffe066';
    ctx.beginPath();
    ctx.arc(4, -42, 2.3, 0, Math.PI * 2);
    ctx.arc(-2, -42, 2.0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#4f3585';
    ctx.beginPath();
    ctx.moveTo(-18, -46);
    ctx.lineTo(18, -46);
    ctx.lineTo(2, -70);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Floating Arcane Orb Staff
    ctx.strokeStyle = '#d9a441';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(15, -4);
    ctx.lineTo(18, -46);
    ctx.stroke();
    ctx.fillStyle = isWindup ? '#ffe066' : '#a8d8ff';
    ctx.beginPath();
    ctx.arc(18, -50, isWindup ? 7.5 : 5.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  /** Milestone 3 Tactical Archetype: Healing / Summoner Dryad Cleric */
  function _drawDryadCleric(ctx, e, t, isHit, isChill, isWindup) {
    const hover = Math.sin(t * 5.2) * 5;
    const channeling = e.state === 'channel_heal';
    ctx.save();
    ctx.translate(0, -10 + hover);
    if (channeling) {
      ctx.save();
      ctx.strokeStyle = '#80ed99';
      ctx.lineWidth = 3.2;
      ctx.setLineDash([6, 4]);
      ctx.beginPath();
      ctx.arc(0, -24, 30 + Math.sin(t * 16) * 4, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.7;
    // Blossom leaf wings
    ctx.fillStyle = 'rgba(144, 245, 178, 0.78)';
    ctx.beginPath();
    ctx.ellipse(-14, -24, 12, 6, -0.35, 0, Math.PI * 2);
    ctx.ellipse(14, -24, 12, 6, 0.35, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // Emerald cleric robe
    ctx.fillStyle = isHit ? '#ffffff' : isChill ? '#8fd8ff' : vGrad(ctx, 0, -34, 0, 2, '#95f2b3', '#3fa364', '#266b40');
    ctx.beginPath();
    ctx.moveTo(-8, -32);
    ctx.lineTo(8, -32);
    ctx.lineTo(14, 2);
    ctx.lineTo(-14, 2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Head + Golden Blossom Halo
    ctx.fillStyle = '#fce5cf';
    ctx.beginPath();
    ctx.arc(0, -40, 9.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = '#ffe066';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.ellipse(0, -53, 11, 3.8, 0, 0, Math.PI * 2);
    ctx.stroke();
    drawManaEye(ctx, 4, -40, 2.2, 2.6, '#2d936c', 'normal', 1);
    ctx.restore();
  }

  function _drawThornWispAdd(ctx, e, t, isHit, isChill) {
    const hover = Math.sin(t * 7) * 4;
    ctx.save();
    ctx.translate(0, -16 + hover);
    ctx.fillStyle = isHit ? '#ffffff' : isChill ? '#8fd8ff' : '#80b918';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(0, 0, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#ffe066';
    ctx.beginPath();
    ctx.arc(4, -2, 2.3, 0, Math.PI * 2);
    ctx.arc(-2, -2, 2.0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  /**
   * Articulated hand-inked watercolor sprites for all 8 recruitable Story Guests.
   * Supports facing, walk bob, lunge swing, hit flash, squash-and-stretch, downed wobble & revive ring.
   */
  function drawStoryGuest(ctx, g, t, combat) {
    if (!g) return;
    const isHit = (g.hitFlash || 0) > 0;
    const facing = g.facing < 0 ? -1 : 1;
    const bob = g.downed ? 0 : Math.sin(g.bobPhase || t * 5) * 2.8;
    const swing = (g.lungeTimer || 0) > 0 ? Math.sin(Math.min(1, g.lungeTimer / 0.24) * Math.PI) : 0;
    const elev = g.y || 0;
    const sx = (g.scaleX || 1) * facing;
    const sy = g.scaleY || 1;

    drawGroundedShadow(ctx, g.x, g.z, 20, 7.5, elev);

    // 4-Node Verlet Cloth Ribbon trailing behind Story Guests!
    if (!g.downed && Array.isArray(g.ribbonNodes) && g.ribbonNodes.length >= 3) {
      const gr = g.ribbonNodes;
      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.globalAlpha = 0.78;
      ctx.strokeStyle = INK;
      ctx.lineWidth = 7.4;
      ctx.beginPath();
      ctx.moveTo(gr[0].x, gr[0].y);
      for (let gi = 1; gi < gr.length - 1; gi++) {
        ctx.quadraticCurveTo(gr[gi].x, gr[gi].y, (gr[gi].x + gr[gi + 1].x) * 0.5, (gr[gi].y + gr[gi + 1].y) * 0.5);
      }
      ctx.lineTo(gr[gr.length - 1].x, gr[gr.length - 1].y);
      ctx.stroke();
      ctx.strokeStyle = g.accent || '#ffe066';
      ctx.lineWidth = 4.6;
      ctx.stroke();
      ctx.restore();
    }

    ctx.save();
    ctx.translate(g.x + facing * swing * 12, g.z - elev + bob);
    if (g.downed) {
      ctx.globalAlpha = 0.65;
      ctx.rotate(facing * 0.28 + Math.sin(t * 6) * 0.04);
      ctx.translate(0, 6);
    }
    ctx.scale(sx, sy);

    // Soft role aura
    if (!g.downed) {
      const aura = ctx.createRadialGradient(0, -18, 4, 0, -18, 28);
      aura.addColorStop(0, `${g.accent || '#ffe066'}55`);
      aura.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = aura;
      ctx.beginPath();
      ctx.arc(0, -18, 28, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.strokeStyle = INK;
    ctx.lineWidth = 2;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';

    const fillTone = (hex) => (isHit ? '#fffdf5' : hex);
    const id = g.id;
    const SheetsGuest = root.LOM && root.LOM.SpritesSheets;
    const drewPaintedGuest = Boolean(SheetsGuest && SheetsGuest.drawStoryGuestSprite && SheetsGuest.drawStoryGuestSprite(ctx, g, t, combat));
    if (drewPaintedGuest) {
      // Skip procedural Sir Kettleton vector body; nameplate & revive ring render cleanly below!
    } else if (id === 'sir_kettleton') {
      // Saucer base & brass feet
      ctx.fillStyle = fillTone('#f4ead2');
      ctx.beginPath();
      ctx.ellipse(0, -2, 17, 5.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Round gleaming teapot body
      ctx.fillStyle = fillTone('#e6b85c');
      ctx.beginPath();
      ctx.ellipse(0, -18, 15, 13, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Curved handle (back) & spout (front)
      ctx.strokeStyle = isHit ? '#fffdf5' : '#9c6e24';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(-13, -18, 7, Math.PI * 0.6, Math.PI * 1.4, false);
      ctx.stroke();
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2;
      ctx.fillStyle = fillTone('#f0cb75');
      ctx.beginPath();
      ctx.moveTo(12, -16);
      ctx.quadraticCurveTo(22, -18, 23 - swing * 2, -26);
      ctx.lineTo(18, -28);
      ctx.quadraticCurveTo(16, -22, 10, -22);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Steam puff at spout
      ctx.fillStyle = 'rgba(240, 255, 252, 0.85)';
      ctx.beginPath();
      ctx.arc(22, -31 - Math.sin(t * 7) * 2, 3.6 + swing * 2.5, 0, Math.PI * 2);
      ctx.fill();
      // Crowned teapot lid & monocle eye
      ctx.fillStyle = fillTone('#fff5d6');
      ctx.beginPath();
      ctx.ellipse(0, -30, 10, 4, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#ffe066';
      ctx.beginPath();
      ctx.arc(0, -35, 3.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      drawManaEye(ctx, 5.5, -19, 3, 3.4, '#2f6f78', g.downed ? 'hurt' : 'normal', 1);
      ctx.strokeStyle = '#ffd166';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(5.5, -19, 5, 0, Math.PI * 2);
      ctx.stroke();
    } else if (id === 'peddler_pip') {
      // Boots & rounded ember-merchant pack
      ctx.fillStyle = fillTone('#4e3629');
      ctx.beginPath();
      ctx.roundRect(-9, -6, 7, 7, 3);
      ctx.roundRect(2, -6, 7, 7, 3);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = fillTone('#8c5132');
      ctx.beginPath();
      ctx.roundRect(-19, -30, 11, 18, 4);
      ctx.fill();
      ctx.stroke();
      // Crimson merchant coat
      ctx.fillStyle = fillTone('#d96b43');
      ctx.beginPath();
      ctx.moveTo(-12, -4);
      ctx.quadraticCurveTo(-11, -26, 0, -28);
      ctx.quadraticCurveTo(11, -26, 12, -4);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Head & jolly beret
      ctx.fillStyle = fillTone('#fce5cf');
      ctx.beginPath();
      ctx.arc(1, -35, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = fillTone('#a83a28');
      ctx.beginPath();
      ctx.ellipse(-1, -43, 12, 5.5, -0.15, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      drawManaEye(ctx, 5, -35, 2.4, 2.8, '#8a3d1f', g.downed ? 'hurt' : 'normal', 1);
      // Swinging cinder lantern weapon
      const armAng = -0.35 + swing * 1.1;
      ctx.save();
      ctx.translate(8, -22);
      ctx.rotate(armAng);
      ctx.fillStyle = fillTone('#ffd166');
      ctx.beginPath();
      ctx.arc(12, 0, 5.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = 'rgba(255, 146, 76, 0.55)';
      ctx.beginPath();
      ctx.arc(12, 0, 9, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    } else if (id === 'baron_ribbit') {
      // Frog boots
      ctx.fillStyle = fillTone('#3e7a4d');
      ctx.beginPath();
      ctx.ellipse(-6, -2, 6, 3.5, 0, 0, Math.PI * 2);
      ctx.ellipse(6, -2, 6, 3.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Tabard armor tunic
      ctx.fillStyle = fillTone('#5c9e6e');
      ctx.beginPath();
      ctx.roundRect(-12, -28, 24, 24, 7);
      ctx.fill();
      ctx.stroke();
      // Frog knight head & proud feather plume
      ctx.fillStyle = fillTone('#78bf80');
      ctx.beginPath();
      ctx.ellipse(0, -34, 13, 10, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = fillTone('#e8d9a8');
      ctx.beginPath();
      ctx.arc(6, -42, 4.5, 0, Math.PI * 2);
      ctx.arc(-4, -42, 4.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#2d4c2b';
      ctx.beginPath();
      ctx.arc(7, -42, 2, 0, Math.PI * 2);
      ctx.arc(-3, -42, 1.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = fillTone('#d9a441');
      ctx.beginPath();
      ctx.moveTo(-6, -45);
      ctx.quadraticCurveTo(-18, -56, -12, -40);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Lily-pad shield
      ctx.fillStyle = fillTone('#8be09e');
      ctx.beginPath();
      ctx.ellipse(12, -18, 8, 11, 0.12, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Rapier thrust on lunge
      ctx.save();
      ctx.translate(6, -20);
      ctx.rotate(-0.18 + swing * 0.45);
      ctx.fillStyle = '#f0f4ff';
      ctx.fillRect(4, -2, 22 + swing * 8, 3.2);
      ctx.strokeRect(4, -2, 22 + swing * 8, 3.2);
      ctx.restore();
    } else if (id === 'pippin') {
      // Fluttering translucent faerie wings
      const flap = Math.sin(t * 15) * 0.35;
      ctx.save();
      ctx.globalAlpha = g.downed ? 0.4 : 0.72;
      ctx.fillStyle = '#d4f3ff';
      ctx.translate(-6, -24);
      ctx.rotate(-0.5 + flap);
      ctx.beginPath();
      ctx.ellipse(-8, -6, 13, 6.5, -0.35, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.rotate(1.0 - flap * 2);
      ctx.beginPath();
      ctx.ellipse(-6, 6, 10, 5, 0.25, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
      // Breezy bard tunic (floating slightly above shadow)
      ctx.fillStyle = fillTone('#7ab8d9');
      ctx.beginPath();
      ctx.moveTo(-10, -8);
      ctx.quadraticCurveTo(-8, -28, 0, -30);
      ctx.quadraticCurveTo(8, -28, 10, -8);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Head & windswept hair
      ctx.fillStyle = fillTone('#fff0de');
      ctx.beginPath();
      ctx.arc(1, -37, 9.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = fillTone('#53a0c2');
      ctx.beginPath();
      ctx.arc(-1, -40, 9.5, Math.PI, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      drawManaEye(ctx, 5, -37, 2.3, 2.7, '#2f6ea8', g.downed ? 'hurt' : 'normal', 1);
      // Golden wind flute
      ctx.save();
      ctx.translate(6, -26);
      ctx.rotate(-0.2 + swing * 0.55);
      ctx.fillStyle = '#ffe066';
      ctx.fillRect(0, -1.8, 18, 3.6);
      ctx.strokeRect(0, -1.8, 18, 3.6);
      ctx.restore();
    } else if (id === 'prof_cogsworth') {
      // Boots & tweed horologist coat
      ctx.fillStyle = fillTone('#3f3328');
      ctx.beginPath();
      ctx.roundRect(-9, -6, 7, 7, 2);
      ctx.roundRect(2, -6, 7, 7, 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = fillTone('#b59255');
      ctx.beginPath();
      ctx.roundRect(-12, -29, 24, 24, 6);
      ctx.fill();
      ctx.stroke();
      // Head + top hat with spinning brass gear
      ctx.fillStyle = fillTone('#fce5cf');
      ctx.beginPath();
      ctx.arc(0, -35, 9.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = fillTone('#42362a');
      ctx.fillRect(-12, -43, 24, 4);
      ctx.fillRect(-8, -55, 16, 13);
      ctx.strokeRect(-8, -55, 16, 13);
      ctx.fillStyle = '#ffe066';
      ctx.beginPath();
      ctx.arc(6, -47, 4.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      drawManaEye(ctx, 4.5, -35, 2.3, 2.6, '#5c4621', g.downed ? 'hurt' : 'normal', 1);
      // Oversized clockwork wrench
      ctx.save();
      ctx.translate(8, -20);
      ctx.rotate(-0.55 + swing * 1.45);
      ctx.fillStyle = fillTone('#d4b46c');
      ctx.fillRect(0, -2.6, 22, 5.2);
      ctx.strokeRect(0, -2.6, 22, 5.2);
      ctx.beginPath();
      ctx.arc(22, 0, 5.5, 0.5, Math.PI * 2 - 0.5);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    } else if (id === 'captain_dune') {
      // Flowing desert cloak
      ctx.fillStyle = fillTone('#c89b54');
      ctx.beginPath();
      ctx.moveTo(-14, -4);
      ctx.quadraticCurveTo(-13, -27, 0, -30);
      ctx.quadraticCurveTo(13, -27, 13, -4);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Cream sash
      ctx.fillStyle = fillTone('#f5e6c4');
      ctx.fillRect(-10, -16, 20, 4.5);
      // Head & flowing turban
      ctx.fillStyle = fillTone('#ecd0b2');
      ctx.beginPath();
      ctx.arc(1, -36, 9.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = fillTone('#f2ead5');
      ctx.beginPath();
      ctx.ellipse(0, -44, 12.5, 6.5, -0.1, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#ffe066';
      ctx.beginPath();
      ctx.arc(6, -44, 3.2, 0, Math.PI * 2);
      ctx.fill();
      drawManaEye(ctx, 5, -36, 2.3, 2.7, '#755020', g.downed ? 'hurt' : 'normal', 1);
      // Curved sand scimitar
      ctx.save();
      ctx.translate(8, -20);
      ctx.rotate(-0.5 + swing * 1.55);
      ctx.fillStyle = '#e8f1ff';
      ctx.beginPath();
      ctx.moveTo(0, -2);
      ctx.quadraticCurveTo(16, -9, 25, 2);
      ctx.quadraticCurveTo(14, -2, 0, 2.5);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    } else if (id === 'sister_prism') {
      // Stained-glass crystalline mantle
      ctx.fillStyle = fillTone('#9dbfe6');
      ctx.beginPath();
      ctx.moveTo(-14, -4);
      ctx.quadraticCurveTo(-11, -28, 0, -32);
      ctx.quadraticCurveTo(11, -28, 14, -4);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = fillTone('#fff3b0');
      ctx.beginPath();
      ctx.moveTo(0, -26);
      ctx.lineTo(6, -12);
      ctx.lineTo(0, -4);
      ctx.lineTo(-6, -12);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Floating prism halo
      ctx.strokeStyle = '#ffe066';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(0, -52 + Math.sin(t * 4) * 1.6, 12, 3.8, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = INK;
      // Head & veil
      ctx.fillStyle = fillTone('#fce5cf');
      ctx.beginPath();
      ctx.arc(0, -38, 9.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      drawManaEye(ctx, 4.5, -38, 2.3, 2.8, '#4a6fb5', g.downed ? 'hurt' : 'normal', 1);
      // Radiant prism staff
      ctx.save();
      ctx.translate(10, -18);
      ctx.rotate(-0.15 + swing * 0.4);
      ctx.fillStyle = '#e8c474';
      ctx.fillRect(-1.5, -22, 3, 34);
      ctx.strokeRect(-1.5, -22, 3, 34);
      ctx.fillStyle = '#fff5b8';
      ctx.beginPath();
      ctx.moveTo(0, -31);
      ctx.lineTo(6, -24);
      ctx.lineTo(0, -17);
      ctx.lineTo(-6, -24);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    } else {
      // first_mate_bones — skeletal corsair coat, feathered tricorn hat & spectral anchor
      ctx.fillStyle = fillTone('#5f6f8a');
      ctx.beginPath();
      ctx.roundRect(-12, -29, 24, 25, 6);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#d9b56c';
      ctx.fillRect(-11, -18, 22, 3.5);
      // Skull head
      ctx.fillStyle = fillTone('#f4f1ea');
      ctx.beginPath();
      ctx.arc(0, -36, 9.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Tricorn hat + feather
      ctx.fillStyle = fillTone('#2e3440');
      ctx.beginPath();
      ctx.moveTo(-15, -41);
      ctx.quadraticCurveTo(0, -56, 15, -41);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#9be0ff';
      ctx.beginPath();
      ctx.ellipse(-9, -48, 7, 3, -0.5, 0, Math.PI * 2);
      ctx.fill();
      // Glowing eye socket
      ctx.fillStyle = g.downed ? '#666' : '#72efdd';
      ctx.beginPath();
      ctx.arc(4.5, -36, 2.6, 0, Math.PI * 2);
      ctx.fill();
      // Spectral anchor swing
      ctx.save();
      ctx.translate(9, -20);
      ctx.rotate(-0.4 + swing * 1.4);
      ctx.fillStyle = '#9be0ff';
      ctx.fillRect(0, -2.5, 22, 5);
      ctx.strokeRect(0, -2.5, 22, 5);
      ctx.beginPath();
      ctx.arc(21, 0, 7, -Math.PI * 0.65, Math.PI * 0.65);
      ctx.stroke();
      ctx.restore();
    }

    ctx.restore();

    // Compact overhead nameplate, mini HP bar & Revive progress ring
    ctx.save();
    ctx.translate(g.x, g.z - elev - 56 + bob * 0.5);
    ctx.fillStyle = 'rgba(42, 30, 20, 0.80)';
    ctx.beginPath();
    ctx.roundRect(-25, 0, 50, 6, 3);
    ctx.fill();
    const hpPct = Math.max(0, Math.min(1, g.hp / Math.max(1, g.maxHp)));
    ctx.fillStyle = g.downed ? '#888' : '#7ef2a6';
    ctx.beginPath();
    ctx.roundRect(-24, 1, 48 * hpPct, 4, 2);
    ctx.fill();

    ctx.font = 'bold 9.5px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillStyle = g.downed ? '#ffe066' : '#fff8e6';
    ctx.fillText(
      g.downed ? `💫 REVIVE ${Math.round(((g.reviveProgress || 0) / 1.2) * 100)}%` : `${g.icon} ${g.name}`,
      0,
      -4
    );
    ctx.restore();
  }

  const api = {
    AssetLoader,
    assets,
    drawHero,
    drawPlayer2,
    drawPet,
    drawGolem,
    drawStoryGuest,
    drawEnemy,
    drawManaSpirit,
    drawHeroWeapon,
    getEnemyVisualHeight,
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.LOM = root.LOM || {};
    root.LOM.SpritesLoM = api;
    root.LOM.AssetLoader = AssetLoader;
    root.LOM.Assets = assets;
  }
})(typeof window !== 'undefined' ? window : globalThis);
