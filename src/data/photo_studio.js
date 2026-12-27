(function (root) {
  'use strict';

  /**
   * 📸 Storybook Diorama & Postcard Photo Studio (`LOM.PhotoStudio`)
   * Pure zero-build UMD/IIFE module powering custom 1990s JRPG watercolor postcard
   * composition across all 31 hand-painted Land stages, 5 Hero Outfits, 6 Weapon Classes,
   * 6 Action Poses, Pet / Golem / 8 Mana Spirit cameos, 20 Boss portrait medallions,
   * 6 Weather overlays, 4 Decorative Storybook Frames, 4 Curated Presets, PNG/SVG export,
   * and a 12-Slot localStorage Photo Album (`fadiel_photo_album_v1`).
   */

  const STORAGE_KEY = 'fadiel_photo_album_v1';
  const MAX_ALBUM_SLOTS = 12;

  const POSES = [
    { id: 'idle',    icon: '🧍', label: 'Heroic Stance',  state: 'idle',    comboStep: 1, y: 0,  overdrive: false },
    { id: 'slash',   icon: '⚔',  label: '3rd-Hit Slash',  state: 'attack',  comboStep: 3, y: 0,  overdrive: false },
    { id: 'charged', icon: '⚡', label: 'Charged Strike', state: 'heavy',   comboStep: 3, y: 0,  overdrive: true  },
    { id: 'victory', icon: '✨', label: 'Victory Cheer',  state: 'special', comboStep: 3, y: 6,  overdrive: true  },
    { id: 'leap',    icon: '🌪', label: 'Skyborne Leap',  state: 'jump',    comboStep: 2, y: 34, overdrive: false },
    { id: 'guard',   icon: '🛡', label: 'Aegis Guard',    state: 'guard',   comboStep: 1, y: 0,  overdrive: false },
  ];
  const POSE_BY_ID = Object.fromEntries(POSES.map((p) => [p.id, p]));

  const WEATHERS = [
    { id: 'clear',     icon: '☀',  label: 'Sunlit Clear',    color: '#ffe8a3' },
    { id: 'petals',    icon: '🌸', label: 'Blossom Petals',  color: '#ff9ec2' },
    { id: 'embers',    icon: '🔥', label: 'Forge Embers',    color: '#ff7b47' },
    { id: 'starlight', icon: '✦',  label: 'Starlight Motes', color: '#ffd43b' },
    { id: 'snow',      icon: '❄',  label: 'Fieg Snowfall',   color: '#dff6ff' },
    { id: 'rain',      icon: '💧', label: 'Lake Kilma Rain', color: '#74c0fc' },
  ];
  const WEATHER_BY_ID = Object.fromEntries(WEATHERS.map((w) => [w.id, w]));

  const FRAMES = [
    {
      id: 'gilded_parchment',
      icon: '📜',
      label: 'Gilded Parchment',
      outer: '#c89b46',
      inner: '#f6e7c1',
      plaqueBg: 'rgba(38, 25, 16, 0.86)',
      plaqueText: '#fff3d1',
      accent: '#ffd166',
    },
    {
      id: 'watercolor_ribbon',
      icon: '🎀',
      label: 'Watercolor Ribbon',
      outer: '#d96b88',
      inner: '#ffe8ef',
      plaqueBg: 'rgba(66, 26, 42, 0.86)',
      plaqueText: '#fff0f5',
      accent: '#ff9ec2',
    },
    {
      id: 'pressed_botanical',
      icon: '🌿',
      label: 'Pressed Botanical',
      outer: '#3f8a5b',
      inner: '#e3f7e8',
      plaqueBg: 'rgba(22, 46, 33, 0.86)',
      plaqueText: '#e9fce9',
      accent: '#7ef2a6',
    },
    {
      id: 'starlight_crest',
      icon: '🌌',
      label: 'Starlight Crest',
      outer: '#6b5ce7',
      inner: '#d7e3ff',
      plaqueBg: 'rgba(20, 22, 48, 0.90)',
      plaqueText: '#eef2ff',
      accent: '#72efdd',
    },
  ];
  const FRAME_BY_ID = Object.fromEntries(FRAMES.map((f) => [f.id, f]));

  const PRESETS = [
    {
      id: 'treehouse_sunset',
      icon: '🏡',
      name: 'Home Treehouse Sunset',
      stageId: 'bg_home_village',
      outfitId: 'classic',
      weaponClassId: 'sword',
      poseId: 'victory',
      showPet: true,
      petSpecies: 'rabite',
      showGolem: false,
      spiritId: 'dryad',
      bossId: 'none',
      weatherId: 'petals',
      frameId: 'gilded_parchment',
      caption: 'Greetings from the Hillside Treehouse!',
    },
    {
      id: 'dragon_summit',
      icon: '🐉',
      name: 'Dragon Summit Showdown',
      stageId: 'bg_norn_peaks',
      outfitId: 'rose',
      weaponClassId: 'spear',
      poseId: 'charged',
      showPet: true,
      petSpecies: 'land_dragon',
      showGolem: true,
      spiritId: 'sala',
      bossId: 'arch_dragon_aurelion',
      weatherId: 'embers',
      frameId: 'watercolor_ribbon',
      caption: 'Before the Wings of Arch-Dragon Aurelion!',
    },
    {
      id: 'orchard_picnic',
      icon: '🌸',
      name: 'Whispering Woods Picnic',
      stageId: 'bg_whispering_woods',
      outfitId: 'forest',
      weaponClassId: 'bow',
      poseId: 'idle',
      showPet: true,
      petSpecies: 'rabite',
      showGolem: false,
      spiritId: 'undine',
      bossId: 'none',
      weatherId: 'petals',
      frameId: 'pressed_botanical',
      caption: 'Afternoon Mana Breeze under the Canopy',
    },
    {
      id: 'astral_finale',
      icon: '✨',
      name: 'Astral Starlight Finale',
      stageId: 'bg_mana_sanctuary',
      outfitId: 'celestial',
      weaponClassId: 'staff',
      poseId: 'leap',
      showPet: true,
      petSpecies: 'polter_box',
      showGolem: true,
      spiritId: 'wisp',
      bossId: 'seraphina_mana_avatar',
      weatherId: 'starlight',
      frameId: 'starlight_crest',
      caption: 'Chronicle of the World Tree Awakened!',
    },
  ];
  const PRESET_BY_ID = Object.fromEntries(PRESETS.map((p) => [p.id, p]));

  const SAMPLE_CAPTIONS = [
    'Memories of a Golden Fa\'Diel Afternoon',
    'Where the Ley-Lines Sing in Harmony',
    'Wishing You Fair Winds from Domina!',
    'Cactus Wrote a Poem About Today!',
    'Beneath the Branches of the Mana Tree',
    'Another Tale Bound in Watercolor Ink',
  ];

  function _titleFromBgId(id) {
    return String(id || 'bg_home_village')
      .replace(/^bg_/, '')
      .split('_')
      .map((w) => (w ? w[0].toUpperCase() + w.slice(1) : ''))
      .join(' ');
  }

  function getStageCatalog(Schemas) {
    const manifestBgs = (Schemas && Schemas.ASSET_MANIFEST && Array.isArray(Schemas.ASSET_MANIFEST.backgrounds))
      ? Schemas.ASSET_MANIFEST.backgrounds
      : [];
    const artByBg = {};
    if (Schemas && Schemas.ARTIFACTS) {
      for (const art of Object.values(Schemas.ARTIFACTS)) {
        if (art && art.bgImage && !artByBg[art.bgImage]) {
          artByBg[art.bgImage] = art;
        }
      }
    }
    const seenSrc = new Set();
    const out = [];
    for (const bg of manifestBgs) {
      if (!bg || !bg.src || seenSrc.has(bg.src)) continue;
      if (bg.id === 'bg_floating_castle') continue; // Diorama emblem, not a Land stage
      seenSrc.add(bg.src);
      const art = artByBg[bg.src];
      out.push({
        id: bg.id,
        label: art ? art.landName : _titleFromBgId(bg.id),
        src: bg.src,
        element: (art && art.primaryElement) || 'light',
      });
    }
    return out;
  }

  function getBossCatalog(Schemas) {
    if (!Schemas || !Schemas.ENEMIES) return [];
    const out = [];
    for (const [id, def] of Object.entries(Schemas.ENEMIES)) {
      if (def && def.isBoss && def.portrait) {
        out.push({
          id,
          name: def.name || id,
          element: def.element || 'dark',
          portrait: def.portrait,
        });
      }
    }
    return out;
  }

  function getSpiritCatalog(Schemas) {
    const spirits = (Schemas && Schemas.MANA_SPIRITS) || {};
    const ids = ['wisp', 'shade', 'dryad', 'aura', 'sala', 'gnome', 'jinn', 'undine'];
    return ids.map((id) => {
      const sp = spirits[id] || { id, name: id, icon: '✦', color: '#ffe066', element: 'light' };
      return {
        id,
        label: sp.name || id,
        icon: sp.icon || '✦',
        color: sp.color || '#ffe066',
        element: sp.element || 'light',
      };
    });
  }

  function createDefaultScene(state, Schemas) {
    const stages = getStageCatalog(Schemas);
    const defaultStage = stages.find((s) => s.id === 'bg_home_village') || stages[0] || { id: 'bg_home_village', src: 'assets/backgrounds/home_village.jpg' };
    const hero = (state && state.hero) || {};
    const corral = (state && state.corral) || {};
    return {
      stageId: defaultStage.id,
      outfitId: hero.outfitId || 'classic',
      weaponClassId: (hero.weapon && hero.weapon.classId) || 'sword',
      weaponElement: (hero.weapon && hero.weapon.infusedElement) || 'none',
      poseId: 'victory',
      showPet: true,
      petSpecies: corral.activeSpecies || 'rabite',
      showGolem: Boolean(state && state.golem && state.golem.built),
      golemTier: (state && state.golem && state.golem.tier) || 1,
      spiritId: 'wisp',
      bossId: 'none',
      weatherId: 'petals',
      frameId: 'gilded_parchment',
      caption: 'Greetings from Fa\'Diel Chronicles!',
      heroName: hero.name || 'Storybook Hero',
    };
  }

  function normalizeScene(input, Schemas) {
    const base = createDefaultScene(null, Schemas);
    const s = Object.assign({}, base, input || {});
    const stages = getStageCatalog(Schemas);
    if (stages.length > 0 && !stages.some((st) => st.id === s.stageId)) {
      s.stageId = stages[0].id;
    }
    const validOutfits = ['classic', 'forest', 'rose', 'celestial', 'jumi'];
    if (!validOutfits.includes(s.outfitId)) s.outfitId = 'classic';
    const validWeapons = ['sword', 'spear', 'hammer', 'bow', 'gloves', 'staff'];
    if (!validWeapons.includes(s.weaponClassId)) s.weaponClassId = 'sword';
    if (!POSE_BY_ID[s.poseId]) s.poseId = 'idle';
    if (!WEATHER_BY_ID[s.weatherId]) s.weatherId = 'clear';
    if (!FRAME_BY_ID[s.frameId]) s.frameId = 'gilded_parchment';
    const validPets = ['rabite', 'polter_box', 'land_dragon'];
    if (!validPets.includes(s.petSpecies)) s.petSpecies = 'rabite';
    const validSpirits = ['none', 'wisp', 'shade', 'dryad', 'aura', 'sala', 'gnome', 'jinn', 'undine'];
    if (!validSpirits.includes(s.spiritId)) s.spiritId = 'wisp';
    const bosses = getBossCatalog(Schemas);
    if (s.bossId !== 'none' && !bosses.some((b) => b.id === s.bossId)) s.bossId = 'none';
    s.showPet = Boolean(s.showPet);
    s.showGolem = Boolean(s.showGolem);
    s.golemTier = Math.max(1, Math.min(3, Math.floor(Number(s.golemTier) || 1)));
    s.caption = String(s.caption || '').trim().slice(0, 64) || 'Greetings from Fa\'Diel!';
    s.heroName = String(s.heroName || 'Storybook Hero').trim().slice(0, 28) || 'Storybook Hero';
    return s;
  }

  function createRandomScene(Schemas, seedInput) {
    let seed = typeof seedInput === 'number' && Number.isFinite(seedInput) ? Math.abs(Math.floor(seedInput)) : Math.floor(Math.random() * 100000);
    const nextRand = () => {
      seed = (seed * 1664525 + 1013904223) % 4294967296;
      return seed / 4294967296;
    };
    const pick = (arr) => arr[Math.floor(nextRand() * arr.length) % arr.length];
    const stages = getStageCatalog(Schemas);
    const bosses = getBossCatalog(Schemas);
    const outfits = ['classic', 'forest', 'rose', 'celestial', 'jumi'];
    const weapons = ['sword', 'spear', 'hammer', 'bow', 'gloves', 'staff'];
    const pets = ['rabite', 'polter_box', 'land_dragon'];
    const spirits = ['wisp', 'shade', 'dryad', 'aura', 'sala', 'gnome', 'jinn', 'undine'];
    return normalizeScene({
      stageId: stages.length ? pick(stages).id : 'bg_home_village',
      outfitId: pick(outfits),
      weaponClassId: pick(weapons),
      poseId: pick(POSES).id,
      showPet: nextRand() > 0.2,
      petSpecies: pick(pets),
      showGolem: nextRand() > 0.55,
      golemTier: 1 + Math.floor(nextRand() * 3),
      spiritId: pick(spirits),
      bossId: bosses.length && nextRand() > 0.45 ? pick(bosses).id : 'none',
      weatherId: pick(WEATHERS).id,
      frameId: pick(FRAMES).id,
      caption: pick(SAMPLE_CAPTIONS),
    }, Schemas);
  }

  function loadAlbum(storage) {
    try {
      const store = storage || (typeof localStorage !== 'undefined' ? localStorage : null);
      if (!store || typeof store.getItem !== 'function') return [];
      const raw = store.getItem(STORAGE_KEY);
      if (!raw) return [];
      const arr = JSON.parse(raw);
      return Array.isArray(arr) ? arr.slice(0, MAX_ALBUM_SLOTS) : [];
    } catch (_) {
      return [];
    }
  }

  function savePostcardToAlbum(sceneInput, Schemas, storage) {
    const clean = normalizeScene(sceneInput, Schemas);
    const album = loadAlbum(storage);
    const entry = {
      id: `pc_${Date.now().toString(36)}_${Math.floor(Math.random() * 9999).toString(36)}`,
      savedAt: new Date().toISOString().slice(0, 10),
      scene: clean,
    };
    const next = [entry].concat(album).slice(0, MAX_ALBUM_SLOTS);
    try {
      const store = storage || (typeof localStorage !== 'undefined' ? localStorage : null);
      if (store && typeof store.setItem === 'function') {
        store.setItem(STORAGE_KEY, JSON.stringify(next));
      }
    } catch (_) {
      // Safe fallback in restricted environments
    }
    return { ok: true, entry, count: next.length, album: next };
  }

  function deletePostcardFromAlbum(entryId, storage) {
    const album = loadAlbum(storage);
    const next = album.filter((e) => e && e.id !== entryId);
    try {
      const store = storage || (typeof localStorage !== 'undefined' ? localStorage : null);
      if (store && typeof store.setItem === 'function') {
        store.setItem(STORAGE_KEY, JSON.stringify(next));
      }
    } catch (_) {
      // Safe fallback
    }
    return { ok: true, count: next.length, album: next };
  }

  function _drawWeatherOverlay(ctx, w, h, weatherId) {
    if (!weatherId || weatherId === 'clear') return;
    ctx.save();
    for (let i = 0; i < 28; i++) {
      const px = ((i * 97 + 41) % (w - 40)) + 20;
      const py = ((i * 53 + 29) % (h - 70)) + 22;
      if (weatherId === 'petals') {
        ctx.fillStyle = i % 2 === 0 ? 'rgba(255, 179, 209, 0.85)' : 'rgba(255, 224, 236, 0.80)';
        ctx.beginPath();
        ctx.ellipse(px, py, 5.5, 3, (i % 5) * 0.5, 0, Math.PI * 2);
        ctx.fill();
      } else if (weatherId === 'embers') {
        ctx.fillStyle = i % 2 === 0 ? 'rgba(255, 138, 60, 0.90)' : 'rgba(255, 214, 102, 0.85)';
        ctx.beginPath();
        ctx.arc(px, py, 2.6 + (i % 3), 0, Math.PI * 2);
        ctx.fill();
      } else if (weatherId === 'starlight') {
        ctx.fillStyle = i % 2 === 0 ? 'rgba(255, 244, 170, 0.92)' : 'rgba(130, 238, 228, 0.88)';
        ctx.beginPath();
        ctx.arc(px, py, 2 + (i % 3), 0, Math.PI * 2);
        ctx.fill();
      } else if (weatherId === 'snow') {
        ctx.fillStyle = 'rgba(244, 252, 255, 0.88)';
        ctx.beginPath();
        ctx.arc(px, py, 2.5 + (i % 3), 0, Math.PI * 2);
        ctx.fill();
      } else if (weatherId === 'rain') {
        ctx.strokeStyle = 'rgba(148, 210, 255, 0.62)';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(px - 6, py + 14);
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  /**
   * Composites a live 640×360 storybook postcard directly onto a 2D canvas context.
   */
  function renderPostcardToCanvas(ctx, sceneInput, deps) {
    if (!ctx || !ctx.canvas) return false;
    const w = ctx.canvas.width || 640;
    const h = ctx.canvas.height || 360;
    const lom = (deps && deps.LOM) || (root && root.LOM) || {};
    const Schemas = (deps && deps.Schemas) || lom.Schemas || null;
    const Sprites = (deps && deps.SpritesLoM) || lom.SpritesLoM || null;
    const Assets = (deps && deps.Assets) || lom.Assets || (Sprites && Sprites.assets) || null;
    const scene = normalizeScene(sceneInput, Schemas);
    const stages = getStageCatalog(Schemas);
    const stageMeta = stages.find((st) => st.id === scene.stageId) || stages[0] || { id: 'bg_home_village', label: 'Home Treehouse', src: 'assets/backgrounds/home_village.jpg', element: 'light' };
    const frame = FRAME_BY_ID[scene.frameId] || FRAMES[0];
    const pose = POSE_BY_ID[scene.poseId] || POSES[0];

    ctx.save();
    ctx.clearRect(0, 0, w, h);

    // 1. Hand-painted stage background OR procedural watercolor fallback
    const bgImg = Assets && typeof Assets.getImage === 'function' ? Assets.getImage(stageMeta.src) : null;
    if (bgImg && bgImg.complete && bgImg.naturalWidth > 0) {
      ctx.drawImage(bgImg, 0, 0, w, h);
    } else {
      const grad = ctx.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, '#547aa5');
      grad.addColorStop(0.58, '#e8cfa0');
      grad.addColorStop(1, '#638a5e');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);
      // Warm painted horizon hills
      ctx.fillStyle = 'rgba(74, 114, 78, 0.55)';
      ctx.beginPath();
      ctx.ellipse(w * 0.25, h * 0.72, 220, 75, 0, 0, Math.PI * 2);
      ctx.ellipse(w * 0.78, h * 0.70, 250, 82, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // Soft warm vignette wash
    const vig = ctx.createRadialGradient(w * 0.5, h * 0.48, w * 0.22, w * 0.5, h * 0.5, w * 0.65);
    vig.addColorStop(0, 'rgba(255,248,224,0)');
    vig.addColorStop(1, 'rgba(32,18,10,0.34)');
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, w, h);

    // 2. Live SpritesLoM Diorama Cast
    const mockCombat = { time: 1.6, weather: { id: scene.weatherId } };
    if (Sprites) {
      // Optional Clockwork Golem (back-left)
      if (scene.showGolem && typeof Sprites.drawGolem === 'function') {
        Sprites.drawGolem(ctx, {
          x: Math.round(w * 0.26),
          z: Math.round(h * 0.76),
          y: 0,
          facing: 1,
          tier: scene.golemTier,
          marchPhase: 1.2,
          punchAnim: 0,
        }, mockCombat);
      }

      // Hero centerpiece
      if (typeof Sprites.drawHero === 'function') {
        const mockPlayer = {
          x: Math.round(w * 0.48),
          z: Math.round(h * 0.77),
          y: pose.y,
          facing: 1,
          state: pose.state,
          comboStep: pose.comboStep,
          attackPhase: pose.state === 'attack' || pose.state === 'heavy' ? 'active' : 'none',
          attackElapsed: 0.08,
          animPhase: 2.4,
          invulnTimer: 0,
          overdriveTimer: pose.overdrive ? 3.0 : 0,
          afterimages: [],
        };
        const mockHeroState = {
          outfitId: scene.outfitId,
          weapon: {
            classId: scene.weaponClassId,
            temperLevel: 4,
            infusedElement: scene.weaponElement || 'light',
          },
        };
        Sprites.drawHero(ctx, mockPlayer, mockHeroState, mockCombat);
      }

      // Optional Monster Corral Pet (front-right)
      if (scene.showPet && typeof Sprites.drawPet === 'function') {
        Sprites.drawPet(ctx, {
          x: Math.round(w * 0.63),
          z: Math.round(h * 0.79),
          y: 0,
          facing: -1,
          species: scene.petSpecies,
          evolved: true,
          hopPhase: 1.5,
          lungeTimer: 0,
          downed: false,
        }, mockCombat);
      }

      // Optional Floating Elemental Mana Spirit
      if (scene.spiritId && scene.spiritId !== 'none' && typeof Sprites.drawManaSpirit === 'function') {
        const spMeta = getSpiritCatalog(Schemas).find((sp) => sp.id === scene.spiritId) || { color: '#ffe066', label: 'Wisp' };
        Sprites.drawManaSpirit(ctx, {
          x: Math.round(w * 0.36),
          z: Math.round(h * 0.56),
          bobPhase: 1.4,
          color: spMeta.color,
          name: spMeta.label,
        }, 1.6);
      }
    }

    // 3. Optional Framed Boss Watercolor Cameo Medallion (top-right corner)
    if (scene.bossId && scene.bossId !== 'none') {
      const bossMeta = getBossCatalog(Schemas).find((b) => b.id === scene.bossId);
      if (bossMeta) {
        const bx = w - 82;
        const by = 78;
        const br = 44;
        ctx.save();
        ctx.beginPath();
        ctx.arc(bx, by, br + 4, 0, Math.PI * 2);
        ctx.fillStyle = frame.outer;
        ctx.fill();
        ctx.beginPath();
        ctx.arc(bx, by, br, 0, Math.PI * 2);
        ctx.clip();
        const bImg = Assets && typeof Assets.getImage === 'function' ? Assets.getImage(bossMeta.portrait) : null;
        if (bImg && bImg.complete && bImg.naturalWidth > 0) {
          ctx.drawImage(bImg, bx - br, by - br, br * 2, br * 2);
        } else {
          ctx.fillStyle = '#3a2232';
          ctx.fillRect(bx - br, by - br, br * 2, br * 2);
          ctx.fillStyle = '#ffe066';
          ctx.font = 'bold 26px serif';
          ctx.textAlign = 'center';
          ctx.fillText('👑', bx, by + 10);
        }
        ctx.restore();
        ctx.save();
        ctx.fillStyle = frame.plaqueBg;
        ctx.strokeStyle = frame.accent;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.roundRect(bx - 64, by + br + 6, 128, 19, 8);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = frame.plaqueText;
        ctx.font = 'bold 9.5px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.fillText(`👑 ${bossMeta.name}`.slice(0, 22), bx, by + br + 19);
        ctx.restore();
      }
    }

    // 4. Weather Overlay
    _drawWeatherOverlay(ctx, w, h, scene.weatherId);

    // 5. Decorative Storybook Frame & Calligraphy Caption Banner
    ctx.strokeStyle = frame.outer;
    ctx.lineWidth = 12;
    ctx.strokeRect(6, 6, w - 12, h - 12);
    ctx.strokeStyle = frame.inner;
    ctx.lineWidth = 2.5;
    ctx.strokeRect(14, 14, w - 28, h - 28);

    // Top-left stage stamp pill
    ctx.fillStyle = frame.plaqueBg;
    ctx.strokeStyle = frame.accent;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(22, 22, Math.min(260, stageMeta.label.length * 7.8 + 42), 26, 11);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = frame.plaqueText;
    ctx.font = 'bold 11.5px Georgia, serif';
    ctx.textAlign = 'left';
    ctx.fillText(`${frame.icon} ${stageMeta.label}`, 32, 39);

    // Bottom calligraphy caption banner
    ctx.fillStyle = frame.plaqueBg;
    ctx.strokeStyle = frame.accent;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.roundRect(22, h - 54, w - 44, 34, 10);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = frame.plaqueText;
    ctx.font = 'italic bold 13px Georgia, serif';
    ctx.textAlign = 'left';
    ctx.fillText(`“${scene.caption}”`, 34, h - 33);
    ctx.fillStyle = frame.accent;
    ctx.font = 'bold 10.5px monospace';
    ctx.textAlign = 'right';
    ctx.fillText(`— ${scene.heroName} · Fa'Diel`, w - 34, h - 33);

    ctx.restore();
    return true;
  }

  function _escXml(str) {
    return String(str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  /**
   * Builds a crisp self-contained 640×360 SVG Storybook Postcard (file://-safe export fallback).
   */
  function buildPostcardSvg(sceneInput, Schemas) {
    const scene = normalizeScene(sceneInput, Schemas);
    const stages = getStageCatalog(Schemas);
    const stageMeta = stages.find((st) => st.id === scene.stageId) || { label: 'Home Treehouse', element: 'light' };
    const frame = FRAME_BY_ID[scene.frameId] || FRAMES[0];
    const pose = POSE_BY_ID[scene.poseId] || POSES[0];
    const weather = WEATHER_BY_ID[scene.weatherId] || WEATHERS[0];
    const bossMeta = scene.bossId !== 'none' ? getBossCatalog(Schemas).find((b) => b.id === scene.bossId) : null;
    const spMeta = scene.spiritId !== 'none' ? getSpiritCatalog(Schemas).find((sp) => sp.id === scene.spiritId) : null;

    const castTags = [
      `⚔ ${scene.outfitId.toUpperCase()} (${scene.weaponClassId.toUpperCase()}) · ${pose.label}`,
      scene.showPet ? `🐾 Pet: ${scene.petSpecies}` : null,
      scene.showGolem ? `⚙ Golem T${scene.golemTier}` : null,
      spMeta ? `${spMeta.icon} Spirit: ${spMeta.label}` : null,
      bossMeta ? `👑 Cameo: ${bossMeta.name}` : null,
    ].filter(Boolean);

    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360" width="640" height="360">` +
      `<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">` +
      `<stop offset="0%" stop-color="#3c5a8a"/><stop offset="55%" stop-color="#e5c898"/><stop offset="100%" stop-color="#4e7a56"/>` +
      `</linearGradient></defs>` +
      `<rect width="640" height="360" fill="url(#sky)"/>` +
      `<ellipse cx="180" cy="272" rx="230" ry="76" fill="rgba(54,94,62,0.58)"/>` +
      `<ellipse cx="480" cy="264" rx="240" ry="82" fill="rgba(42,76,56,0.52)"/>` +
      `<rect x="6" y="6" width="628" height="348" fill="none" stroke="${frame.outer}" stroke-width="12" rx="6"/>` +
      `<rect x="14" y="14" width="612" height="332" fill="none" stroke="${frame.inner}" stroke-width="2.5" rx="4"/>` +
      `<rect x="26" y="24" width="320" height="30" rx="12" fill="${frame.plaqueBg}" stroke="${frame.accent}" stroke-width="1.5"/>` +
      `<text x="40" y="44" font-family="Georgia,serif" font-size="13" font-weight="bold" fill="${frame.plaqueText}">${_escXml(frame.icon + ' ' + stageMeta.label + ' · ' + weather.icon + ' ' + weather.label)}</text>` +
      `<rect x="44" y="96" width="552" height="176" rx="14" fill="rgba(255,250,235,0.88)" stroke="${frame.outer}" stroke-width="2"/>` +
      `<text x="320" y="132" text-anchor="middle" font-family="Georgia,serif" font-size="18" font-weight="bold" fill="#3a2414">📸 Fa'Diel Chronicles Storybook Postcard</text>` +
      castTags.map((line, i) => `<text x="320" y="${164 + i * 22}" text-anchor="middle" font-family="Georgia,serif" font-size="13" fill="#4f3520">${_escXml(line)}</text>`).join('') +
      `<rect x="24" y="302" width="592" height="36" rx="10" fill="${frame.plaqueBg}" stroke="${frame.accent}" stroke-width="1.5"/>` +
      `<text x="38" y="325" font-family="Georgia,serif" font-size="13" font-style="italic" font-weight="bold" fill="${frame.plaqueText}">“${_escXml(scene.caption)}”</text>` +
      `<text x="602" y="325" text-anchor="end" font-family="monospace" font-size="11" font-weight="bold" fill="${frame.accent}">— ${_escXml(scene.heroName)}</text>` +
      `</svg>`;
  }

  const api = {
    STORAGE_KEY,
    MAX_ALBUM_SLOTS,
    POSES,
    POSE_BY_ID,
    WEATHERS,
    WEATHER_BY_ID,
    FRAMES,
    FRAME_BY_ID,
    PRESETS,
    PRESET_BY_ID,
    getStageCatalog,
    getBossCatalog,
    getSpiritCatalog,
    createDefaultScene,
    normalizeScene,
    createRandomScene,
    loadAlbum,
    savePostcardToAlbum,
    deletePostcardFromAlbum,
    renderPostcardToCanvas,
    buildPostcardSvg,
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.LOM = root.LOM || {};
    root.LOM.PhotoStudio = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
