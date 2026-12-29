/**
 * 2v2 Grand Boss Tag-Team Crucible.
 * - 8 Curated Duo Boss Battles (Tier 1 -> Tier 8 Apex), both bosses fighting simultaneously (~78% HP each)
 * - Telegraphed Duo Synergy Attacks (~10s cadence) + Survivor Vengeance Enrage when 1 boss falls
 * - Gold / Silver / Bronze Time-Attack Medals + First-Clear Gold & Spirit Coin Bounties
 * - Progressive Tiered Unlocks (Tiers 1 & 2 open immediately; Tiers 3-8 unlock on prior tier clear OR defeating both bosses)
 * - 3 Permanent Crucible Champion Milestones + Interactive 8-Tier Tournament Ladder SVG + Save Schema v7 support
 */
(function (root) {
  'use strict';

  const MEDAL_RANK = { none: 0, bronze: 1, silver: 2, gold: 3 };
  const MEDAL_META = {
    none:   { id: 'none',   label: 'Unclear', icon: '—',  color: '#8a7962' },
    bronze: { id: 'bronze', label: 'Bronze',  icon: '🥉', color: '#cd7f32' },
    silver: { id: 'silver', label: 'Silver',  icon: '🥈', color: '#adb5bd' },
    gold:   { id: 'gold',   label: 'Gold',    icon: '🥇', color: '#f59f00' },
  };

  const DUO_MATCHES = [
    {
      id: 'crucible_thorn_prism',
      tier: 1,
      name: 'Knights of Thorn & Prism',
      icon: '🌹',
      color: '#e64980',
      bosses: ['lord_brambelot', 'jumi_guardian'],
      portraits: ['assets/characters/boss_brambelot.jpg', 'assets/characters/boss_jumi_knight.jpg'],
      bgImage: 'assets/backgrounds/jumi_starlight_core.jpg',
      synergyName: 'Briar Prism Cross',
      synergyElement: 'dark',
      synergyColor: '#e64980',
      synergyDesc: 'Rose thorns & Jumi starlight lance converge across the arena!',
      parTimes: { goldSec: 55, silverSec: 85, bronzeSec: 130 },
      firstClearGold: 220,
      firstClearCoins: 2,
      hpScale: 0.78,
      atkScale: 0.92,
      openDefault: true,
    },
    {
      id: 'crucible_caldera_maelstrom',
      tier: 2,
      name: 'Caldera & Maelstrom',
      icon: '🔥',
      color: '#ff6b6b',
      bosses: ['flame_abbot_ignis', 'abyssal_kraken_thalassa'],
      portraits: ['assets/characters/boss_ignis.jpg', 'assets/characters/boss_kraken_thalassa.jpg'],
      bgImage: 'assets/backgrounds/cinder_market.jpg',
      synergyName: 'Steam Cataclysm',
      synergyElement: 'fire',
      synergyColor: '#ff922b',
      synergyDesc: 'Molten fire pillars collide with abyssal tides in boiling shockwaves!',
      parTimes: { goldSec: 60, silverSec: 92, bronzeSec: 140 },
      firstClearGold: 280,
      firstClearCoins: 2,
      hpScale: 0.78,
      atkScale: 0.96,
      openDefault: true,
    },
    {
      id: 'crucible_mirror_underworld',
      tier: 3,
      name: 'Mirrors of the Underworld',
      icon: '🪞',
      color: '#9775fa',
      bosses: ['mirror_phantom_noir', 'dread_lord_malakor'],
      portraits: ['assets/characters/boss_noir.jpg', 'assets/characters/boss_malakor.jpg'],
      bgImage: 'assets/backgrounds/moonlit_marsh.jpg',
      synergyName: 'Soul Mirage Rift',
      synergyElement: 'dark',
      synergyColor: '#9775fa',
      synergyDesc: 'Phantom reflections channel soulfire rings toward the Hero!',
      parTimes: { goldSec: 65, silverSec: 100, bronzeSec: 150 },
      firstClearGold: 340,
      firstClearCoins: 3,
      hpScale: 0.78,
      atkScale: 1.0,
      openDefault: false,
    },
    {
      id: 'crucible_crystal_fang',
      tier: 4,
      name: 'Crystal Fang Tectonics',
      icon: '💠',
      color: '#40c057',
      bosses: ['crystal_wyrm_veloria', 'world_eater_fenrir'],
      portraits: ['assets/characters/boss_veloria.jpg', 'assets/characters/boss_fenrir.jpg'],
      bgImage: 'assets/backgrounds/mekiv_caverns.jpg',
      synergyName: 'Prismatic Quake',
      synergyElement: 'earth',
      synergyColor: '#40c057',
      synergyDesc: 'Emerald crystal spires erupt alongside Fenrir’s seismic shockwaves!',
      parTimes: { goldSec: 70, silverSec: 108, bronzeSec: 160 },
      firstClearGold: 420,
      firstClearCoins: 3,
      hpScale: 0.78,
      atkScale: 1.04,
      openDefault: false,
    },
    {
      id: 'crucible_solar_clockwork',
      tier: 5,
      name: 'Sunforged Chronoworks',
      icon: '⚙',
      color: '#fd7e14',
      bosses: ['solar_colossus_helios', 'clockwork_god_aion'],
      portraits: ['assets/characters/boss_colossus_helios.jpg', 'assets/characters/boss_clockwork_aion.jpg'],
      bgImage: 'assets/backgrounds/junkyard_clockwork.jpg',
      synergyName: 'Solar Tempest Gears',
      synergyElement: 'wind',
      synergyColor: '#fd7e14',
      synergyDesc: 'Clockwork gales accelerate Helios’s scorching meteor salvo!',
      parTimes: { goldSec: 75, silverSec: 115, bronzeSec: 170 },
      firstClearGold: 500,
      firstClearCoins: 4,
      hpScale: 0.78,
      atkScale: 1.08,
      openDefault: false,
    },
    {
      id: 'crucible_twin_wyrms',
      tier: 6,
      name: 'Twin Wyrms of Dawn & Abyss',
      icon: '🐉',
      color: '#fab005',
      bosses: ['arch_dragon_aurelion', 'abyssal_dragon_nyxar'],
      portraits: ['assets/characters/boss_aurelion.jpg', 'assets/characters/boss_dragon_nyxar.jpg'],
      bgImage: 'assets/backgrounds/lucemia_spire.jpg',
      synergyName: 'Twilight Breath Nova',
      synergyElement: 'light',
      synergyColor: '#fab005',
      synergyDesc: 'Radiant dragonfire and void flames detonate in twin constellations!',
      parTimes: { goldSec: 80, silverSec: 122, bronzeSec: 180 },
      firstClearGold: 620,
      firstClearCoins: 4,
      hpScale: 0.78,
      atkScale: 1.12,
      openDefault: false,
    },
    {
      id: 'crucible_seraph_eclipse',
      tier: 7,
      name: 'Seraphim & Eclipse Court',
      icon: '🕊',
      color: '#ae3ec9',
      bosses: ['seraphina_mana_avatar', 'eclipse_empress_nyx'],
      portraits: ['assets/characters/boss_seraphina.jpg', 'assets/characters/boss_eclipse_nyx.jpg'],
      bgImage: 'assets/backgrounds/celestial_observatory.jpg',
      synergyName: 'Astral Umbra Convergence',
      synergyElement: 'dark',
      synergyColor: '#ae3ec9',
      synergyDesc: 'Heavenly Judgement beams cross with Lunar Eclipse meteors!',
      parTimes: { goldSec: 85, silverSec: 130, bronzeSec: 195 },
      firstClearGold: 760,
      firstClearCoins: 5,
      hpScale: 0.78,
      atkScale: 1.16,
      openDefault: false,
    },
    {
      id: 'crucible_infinite_pantheon',
      tier: 8,
      name: 'Pantheon of Infinite Mana',
      icon: '👑',
      color: '#f59f00',
      bosses: ['mana_sovereign_radiance', 'infinite_mana_emperor'],
      portraits: ['assets/characters/boss_mana_sovereign.jpg', 'assets/characters/boss_mana_emperor.jpg'],
      bgImage: 'assets/backgrounds/mana_sanctuary_apex.jpg',
      synergyName: 'Genesis Supernova',
      synergyElement: 'light',
      synergyColor: '#ffe066',
      synergyDesc: 'The twin Sovereigns of Mana rain starlight supernovas across Fa’Diel!',
      parTimes: { goldSec: 95, silverSec: 145, bronzeSec: 215 },
      firstClearGold: 1000,
      firstClearCoins: 7,
      hpScale: 0.78,
      atkScale: 1.22,
      openDefault: false,
    },
  ];

  const MATCH_BY_ID = Object.fromEntries(DUO_MATCHES.map((m) => [m.id, m]));

  // 3 Permanent Crucible Champion Milestones (strictly gated on clearedCount > 0 so Lv.1 stays clean)
  const CRUCIBLE_MILESTONES = [
    {
      id: 'crucible_contender',
      icon: '⚔',
      title: 'Duo Crucible Contender',
      desc: 'Clear 2 Duo Boss Crucible matches -> Permanent +6 ATK & +25 Max HP.',
      check: (clearedCount) => clearedCount >= 2,
      bonuses: { atkBonus: 6, hpBonus: 25 },
    },
    {
      id: 'crucible_gladiator',
      icon: '🏆',
      title: 'Tag-Team Gladiator',
      desc: 'Clear 5 Duo Matches (or earn 3 Gold Medals) -> Permanent +10 ATK, +45 Max HP & +8% Boss DMG.',
      check: (clearedCount, goldCount) => clearedCount >= 5 || goldCount >= 3,
      bonuses: { atkBonus: 10, hpBonus: 45, bossDmgPct: 8 },
    },
    {
      id: 'crucible_sovereign',
      icon: '👑',
      title: 'Grand Champion of the Twin Arena',
      desc: 'Clear all 8 Duo Matches (or earn 6 Gold Medals) -> Permanent +16 ATK, +70 Max HP & +14% Boss DMG!',
      check: (clearedCount, goldCount) => clearedCount >= 8 || goldCount >= 6,
      bonuses: { atkBonus: 16, hpBonus: 70, bossDmgPct: 14 },
    },
  ];

  function createDefaultBossCrucibleState() {
    return {
      records: {}, // { [matchId]: { clears, bestTime, medal } }
      totalClears: 0,
    };
  }

  function ensureBossCrucibleState(state) {
    if (!state || typeof state !== 'object') return createDefaultBossCrucibleState();
    if (!state.bossCrucible || typeof state.bossCrucible !== 'object') {
      state.bossCrucible = createDefaultBossCrucibleState();
    }
    const bc = state.bossCrucible;
    if (!bc.records || typeof bc.records !== 'object') bc.records = {};
    for (const k of Object.keys(bc.records)) {
      if (!MATCH_BY_ID[k]) delete bc.records[k];
      else {
        const rec = bc.records[k];
        if (!rec || typeof rec !== 'object') { delete bc.records[k]; continue; }
        rec.clears = Math.max(0, Math.floor(Number(rec.clears) || 0));
        rec.bestTime = (typeof rec.bestTime === 'number' && Number.isFinite(rec.bestTime) && rec.bestTime > 0) ? rec.bestTime : null;
        if (!MEDAL_META[rec.medal]) rec.medal = rec.clears > 0 ? 'bronze' : 'none';
      }
    }
    if (typeof bc.totalClears !== 'number' || !Number.isFinite(bc.totalClears) || bc.totalClears < 0) {
      bc.totalClears = 0;
    }
    return bc;
  }

  function isMatchUnlocked(state, matchId) {
    const bc = ensureBossCrucibleState(state);
    const m = MATCH_BY_ID[matchId];
    if (!m) return false;
    if (m.openDefault || m.tier <= 2) return true;
    const prev = DUO_MATCHES.find((x) => x.tier === m.tier - 1);
    if (prev && bc.records[prev.id] && bc.records[prev.id].clears > 0) return true;
    // Alternate unlock: both paired bosses already defeated in Bestiary!
    const best = (state && state.bestiary) || {};
    if (m.bosses.every((bid) => (best[bid] || 0) >= 1)) return true;
    return false;
  }

  function evaluateCrucibleMedal(matchId, elapsedSec) {
    const m = MATCH_BY_ID[matchId];
    if (!m) return 'bronze';
    const t = Math.max(0.1, Number(elapsedSec) || 999);
    if (t <= m.parTimes.goldSec) return 'gold';
    if (t <= m.parTimes.silverSec) return 'silver';
    return 'bronze';
  }

  function buildCrucibleEncounter(state, matchId) {
    const m = MATCH_BY_ID[matchId];
    if (!m) return { ok: false, reason: 'Unknown Crucible Duo Match.' };
    if (!isMatchUnlocked(state, matchId)) {
      return { ok: false, reason: `Clear Tier ${m.tier - 1} Crucible (or defeat both bosses in Bestiary) to unlock ${m.name}!` };
    }
    return {
      ok: true,
      match: m,
      encounter: {
        id: m.id,
        name: `2v2 Crucible T${m.tier}: ${m.name}`,
        bgImage: m.bgImage,
        isCrucible: true,
        crucibleMatchId: m.id,
        crucibleMatch: m,
        waves: [[
          { type: m.bosses[0], x: 640, z: 332 },
          { type: m.bosses[1], x: 780, z: 392 },
        ]],
        goldReward: m.firstClearGold,
        xpReward: 120 + m.tier * 35,
      },
    };
  }

  function recordCrucibleClear(state, matchId, elapsedSec) {
    const bc = ensureBossCrucibleState(state);
    const m = MATCH_BY_ID[matchId];
    if (!m) return { ok: false, reason: 'Unknown Crucible Duo Match.' };
    const rounded = Math.max(0.1, Number((Number(elapsedSec) || 1).toFixed(1)));
    const earnedMedal = evaluateCrucibleMedal(matchId, rounded);
    const prev = bc.records[matchId] || { clears: 0, bestTime: null, medal: 'none' };
    const firstClear = prev.clears === 0;
    const isNewRecord = prev.bestTime === null || rounded < prev.bestTime;
    const upgradedMedal = MEDAL_RANK[earnedMedal] > MEDAL_RANK[prev.medal || 'none'];

    bc.records[matchId] = {
      clears: prev.clears + 1,
      bestTime: isNewRecord ? rounded : prev.bestTime,
      medal: upgradedMedal ? earnedMedal : (prev.medal || earnedMedal),
    };
    bc.totalClears = (bc.totalClears || 0) + 1;

    const goldAward = firstClear ? m.firstClearGold : Math.round(m.firstClearGold * 0.45);
    const coinAward = firstClear ? m.firstClearCoins : (earnedMedal === 'gold' && upgradedMedal ? 2 : 1);
    state.gold = (state.gold || 0) + goldAward;
    state.spiritCoins = (state.spiritCoins || 0) + coinAward;

    if (Array.isArray(state.diary)) {
      state.diary.push(`🏆 Cleared 2v2 Crucible T${m.tier}: ${m.name} in ${rounded}s (${MEDAL_META[earnedMedal].icon} ${MEDAL_META[earnedMedal].label})!`);
    }

    return {
      ok: true,
      match: m,
      elapsedSec: rounded,
      medal: earnedMedal,
      medalMeta: MEDAL_META[earnedMedal],
      firstClear,
      isNewRecord,
      upgradedMedal,
      goldAward,
      coinAward,
      record: bc.records[matchId],
    };
  }

  function getBossCrucibleBonuses(state) {
    const bc = ensureBossCrucibleState(state);
    let clearedCount = 0;
    let goldCount = 0;
    for (const m of DUO_MATCHES) {
      const rec = bc.records[m.id];
      if (rec && rec.clears > 0) {
        clearedCount++;
        if (rec.medal === 'gold') goldCount++;
      }
    }
    const out = {
      clearedCount,
      goldCount,
      totalMatches: DUO_MATCHES.length,
      totalClears: bc.totalClears || 0,
      atkBonus: 0,
      hpBonus: 0,
      bossDmgPct: 0,
    };
    if (clearedCount > 0) {
      for (const ms of CRUCIBLE_MILESTONES) {
        if (ms.check(clearedCount, goldCount)) {
          const b = ms.bonuses || {};
          if (b.atkBonus) out.atkBonus += b.atkBonus;
          if (b.hpBonus) out.hpBonus += b.hpBonus;
          if (b.bossDmgPct) out.bossDmgPct += b.bossDmgPct;
        }
      }
    }
    return out;
  }

  function summarizeBossCrucible(state) {
    const bc = ensureBossCrucibleState(state);
    const bonuses = getBossCrucibleBonuses(state);
    const matches = DUO_MATCHES.map((m) => {
      const unlocked = isMatchUnlocked(state, m.id);
      const rec = bc.records[m.id] || { clears: 0, bestTime: null, medal: 'none' };
      return {
        ...m,
        unlocked,
        clears: rec.clears,
        bestTime: rec.bestTime,
        medal: rec.medal,
        medalMeta: MEDAL_META[rec.medal] || MEDAL_META.none,
      };
    });
    const unclearedOpenCount = matches.filter((m) => m.unlocked && m.clears === 0).length;
    return {
      bonuses,
      matches,
      unclearedOpenCount,
      badgeCount: unclearedOpenCount,
      milestones: CRUCIBLE_MILESTONES.map((ms) => ({
        ...ms,
        unlocked: ms.check(bonuses.clearedCount, bonuses.goldCount),
      })),
    };
  }

  function buildCrucibleLadderSvg(state) {
    const sum = summarizeBossCrucible(state);
    const nodes = sum.matches.map((m, idx) => {
      const col = idx % 4;
      const row = Math.floor(idx / 4);
      const x = 18 + col * 86;
      const y = 16 + row * 72;
      const cleared = m.clears > 0;
      const fill = cleared ? '#fff9e6' : m.unlocked ? '#fffdf7' : '#ebe3d0';
      const stroke = m.medal === 'gold' ? '#f59f00' : cleared ? '#2b8a3e' : m.unlocked ? m.color : '#c2b090';
      const badge = m.medal !== 'none' ? m.medalMeta.icon : (m.unlocked ? '⚔' : '🔒');
      return `
        <g data-crucible-node="${m.id}" style="cursor:pointer;">
          <rect x="${x}" y="${y}" width="74" height="54" rx="9" fill="${fill}" stroke="${stroke}" stroke-width="${cleared ? 2.4 : 1.5}" />
          <text x="${x + 37}" y="${y + 15}" font-size="7.5" font-weight="bold" fill="#7a654a" text-anchor="middle">TIER ${m.tier}</text>
          <text x="${x + 37}" y="${y + 32}" font-size="14" text-anchor="middle">${m.icon} ${badge}</text>
          <text x="${x + 37}" y="${y + 46}" font-size="6.8" font-weight="bold" fill="#2d2018" text-anchor="middle">${m.name.slice(0, 13)}</text>
        </g>
      `;
    }).join('');

    return `
      <svg viewBox="0 0 368 158" width="100%" style="max-width:460px;display:block;margin:0 auto 10px;background:radial-gradient(circle at 50% 50%,rgba(255,248,225,0.96),rgba(235,222,190,0.94));border:2px solid #d5bd8a;border-radius:12px;">
        <line x1="55" y1="43" x2="313" y2="43" stroke="#d5bd8a" stroke-width="2" stroke-dasharray="4 3" />
        <line x1="55" y1="115" x2="313" y2="115" stroke="#d5bd8a" stroke-width="2" stroke-dasharray="4 3" />
        <line x1="313" y1="43" x2="55" y2="115" stroke="#d5bd8a" stroke-width="1.5" stroke-dasharray="3 3" opacity="0.55" />
        ${nodes}
      </svg>
    `;
  }

  const api = {
    MEDAL_RANK,
    MEDAL_META,
    DUO_MATCHES,
    MATCH_BY_ID,
    CRUCIBLE_MILESTONES,
    createDefaultBossCrucibleState,
    ensureBossCrucibleState,
    isMatchUnlocked,
    evaluateCrucibleMedal,
    buildCrucibleEncounter,
    recordCrucibleClear,
    getBossCrucibleBonuses,
    summarizeBossCrucible,
    buildCrucibleLadderSvg,
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.LOM = root.LOM || {};
    root.LOM.BossCrucible = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
