/**
 * Milestone 4: Unified In-Game Codex View-Model Builders.
 * Powers the gamepad-friendly Codex modal tabs:
 *   1. ST Spark Tree (per weapon class, unlocked STs + locked Ability/Weapon hints)
 *   2. Bestiary (encountered enemies & bosses, weaknesses, stagger tips, drop tables)
 *
 * Pure zero-build UMD/IIFE helper module.
 */
(function (root) {
  'use strict';

  function _findWeaknessElement(enemyElement, elementCounters) {
    const counters = elementCounters || {
      earth: 'wind',
      wind: 'water',
      water: 'fire',
      fire: 'earth',
      light: 'dark',
      dark: 'light',
    };
    for (const [attacker, beats] of Object.entries(counters)) {
      if (beats === enemyElement) return attacker;
    }
    return 'light';
  }

  function buildWeaponSparkCodex(state, Schemas, CombatTuning, WeaponStyles) {
    const hero = (state && state.hero) || {};
    const unlockedSet = new Set(Array.isArray(hero.unlockedSTs) ? hero.unlockedSTs : []);
    const abilityUses = hero.abilityUses || {};
    const allSTs = (CombatTuning && CombatTuning.SPECIAL_TECHNIQUES) || (Schemas && Schemas.SPECIAL_TECHNIQUES) || {};
    const styleSTs = (WeaponStyles && WeaponStyles.WEAPON_STYLE_STS) || {};
    const abilities = (CombatTuning && CombatTuning.EQUIPABLE_ABILITIES) || (Schemas && Schemas.EQUIPABLE_ABILITIES) || {};
    const weaponClasses = (Schemas && Schemas.WEAPON_CLASSES) || {};

    return Object.values(weaponClasses).map((wc) => {
      const entries = [];
      const seen = new Set();

      // Default base ST for the class
      if (wc.stName) {
        const defId = `${wc.id}_default_st`;
        seen.add(defId);
        entries.push({
          id: defId,
          name: wc.stName,
          icon: wc.icon || '⚔',
          unlocked: true,
          isDefault: true,
          uses: 0,
          reqUses: 0,
          hint: 'Always available when this weapon is equipped.',
          desc: wc.stDesc || `Signature ${wc.name} Special Technique.`,
        });
      }

      // Weapon-specific & universal sparkable STs
      const pool = Object.values(allSTs).concat(Object.values(styleSTs));
      for (const st of pool) {
        if (!st || seen.has(st.id)) continue;
        if (st.weaponClass && st.weaponClass !== wc.id) continue;
        seen.add(st.id);

        const unlocked = unlockedSet.has(st.id);
        let uses = 0;
        let reqUses = 0;
        let hint = 'Sparked mid-combat via active Abilities.';

        if (st.unlockReq && st.unlockReq.abilityId) {
          const ab = abilities[st.unlockReq.abilityId];
          const abName = ab ? ab.name : st.unlockReq.abilityId;
          uses = abilityUses[st.unlockReq.abilityId] || 0;
          reqUses = st.unlockReq.uses || 2;
          const clsLabel = st.unlockReq.weaponClass ? `${wc.name} + ` : '';
          hint = unlocked
            ? `Sparked via ${clsLabel}${abName}!`
            : `Spark Hint: Use ${clsLabel}${abName} (${Math.min(uses, reqUses)}/${reqUses})`;
        } else if (st.chainReq && Array.isArray(st.chainReq.abilities)) {
          const names = st.chainReq.abilities.map((id) => (abilities[id] ? abilities[id].name : id)).join(' + ');
          hint = unlocked ? `Spark Chain unlocked: ${names}!` : `Spark Chain Hint: Combine ${names} in combat!`;
        }

        entries.push({
          id: st.id,
          name: unlocked ? st.name : `??? (${st.weaponClass ? wc.name : 'Universal'} ST)`,
          rawName: st.name,
          icon: unlocked ? (st.icon || '★') : '🔒',
          unlocked,
          isDefault: false,
          uses,
          reqUses,
          hint,
          desc: unlocked ? (st.desc || '') : hint,
        });
      }

      return {
        weaponId: wc.id,
        weaponName: wc.name,
        icon: wc.icon || '⚔',
        unlockedCount: entries.filter((e) => e.unlocked).length,
        totalCount: entries.length,
        techniques: entries,
      };
    });
  }

  function buildBestiaryCodex(state, Schemas, WeaponStyles) {
    const best = (state && state.bestiary) || {};
    const claimed = (state && Array.isArray(state.claimedBestiary)) ? state.claimedBestiary : [];
    const elMeta = (Schemas && Schemas.ELEMENT_META) || {};
    const mats = (Schemas && Schemas.MATERIALS) || {};
    const counters = (Schemas && Schemas.ELEMENT_COUNTERS) || null;
    const enemies = (Schemas && Schemas.ENEMIES) || {};

    return Object.values(enemies)
      .filter((en) => en && !en.isDummy)
      .map((en) => {
        const count = best[en.id] || 0;
        const req = en.isBoss ? 1 : 5;
        const weaknessEl = _findWeaknessElement(en.element, counters);
        const weakMeta = elMeta[weaknessEl] || { label: weaknessEl, icon: '✦', color: '#ffe066' };
        const phase2 = WeaponStyles && en.isBoss ? WeaponStyles.getBossPhaseShift(en.id, 2) : null;
        const phase3 = WeaponStyles && en.isBoss ? WeaponStyles.getBossPhaseShift(en.id, 3) : null;
        const matDef = en.drops && en.drops.material ? mats[en.drops.material] : null;
        const essDef = en.drops && en.drops.essence ? elMeta[en.drops.essence] : null;
        const staggerTip = en.isBoss
          ? `Hit with ${weakMeta.icon} ${weakMeta.label} Instrument Magic or Heavy/ST finishers to trigger Boss Break!`
          : `Weak to ${weakMeta.icon} ${weakMeta.label} attacks & Heavy Guard-Break.`;

        return {
          id: en.id,
          name: en.name,
          isBoss: Boolean(en.isBoss),
          isFinale: Boolean(en.isFinale),
          element: en.element,
          weaknessElement: weaknessEl,
          weaknessLabel: `${weakMeta.icon} ${weakMeta.label}`,
          maxHp: en.maxHp,
          atk: en.atk,
          portrait: en.portrait || null,
          encounteredCount: count,
          masteryReq: req,
          mastered: claimed.includes(en.id),
          canClaim: !claimed.includes(en.id) && count >= req,
          staggerTip,
          phaseShifts: [phase2, phase3].filter(Boolean),
          drops: {
            materialName: matDef ? matDef.name : (en.drops && en.drops.material) || 'Material',
            essenceName: essDef ? essDef.label : (en.drops && en.drops.essence) || 'Essence',
            gold: (en.drops && en.drops.gold) || 0,
          },
        };
      });
  }

  const BOSS_REMATCH_MILESTONES = [
    { golds: 5, bonusAtk: 1, label: '5 Gold Medals: +1 Hero ATK' },
    { golds: 10, bonusAtk: 2, label: '10 Gold Medals: +2 Hero ATK' },
    { golds: 20, bonusAtk: 4, label: '20/20 Grandmaster: +4 Hero ATK' },
  ];

  const MEDAL_RANK = { none: 0, bronze: 1, silver: 2, gold: 3 };

  const MEDAL_META = {
    gold: { id: 'gold', icon: '🥇', label: 'GOLD', color: '#d4a017' },
    silver: { id: 'silver', icon: '🥈', label: 'SILVER', color: '#7c8b99' },
    bronze: { id: 'bronze', icon: '🥉', label: 'BRONZE', color: '#b87333' },
  };

  const BOSS_RUSH_PAR_TIMES = { goldSec: 95, silverSec: 150, bronzeSec: 210 };

  function evaluateBossRushMedal(elapsedSec) {
    const t = Math.max(0.1, Number(elapsedSec) || 0);
    if (t <= BOSS_RUSH_PAR_TIMES.goldSec) return 'gold';
    if (t <= BOSS_RUSH_PAR_TIMES.silverSec) return 'silver';
    return 'bronze';
  }

  function getBossParTimes(bossDef) {
    const hp = Math.max(100, Number((bossDef && (bossDef.maxHp || bossDef.hp)) || 220));
    const goldSec = Math.round(25 + Math.min(55, hp / 35));
    const silverSec = Math.round(goldSec * 1.55);
    const bronzeSec = Math.round(goldSec * 2.2);
    return { goldSec, silverSec, bronzeSec };
  }

  function evaluateBossMedal(bossDef, elapsedSec) {
    const t = Math.max(0.1, Number(elapsedSec) || 0);
    const par = getBossParTimes(bossDef);
    if (t <= par.goldSec) return 'gold';
    if (t <= par.silverSec) return 'silver';
    return 'bronze';
  }

  function findBossOriginEncounter(bossId, Schemas) {
    const encounters = (Schemas && Schemas.ENCOUNTERS) || {};
    const artifacts = (Schemas && Schemas.ARTIFACTS) || {};
    for (const enc of Object.values(encounters)) {
      if (!enc || enc.isBossRush || enc.isEndless || enc.isDojo) continue;
      if (!Array.isArray(enc.waves)) continue;
      const found = enc.waves.some((wave) =>
        Array.isArray(wave) && wave.some((sp) => sp && sp.type === bossId)
      );
      if (found) {
        const art = enc.artifactId ? artifacts[enc.artifactId] : null;
        return {
          encounterId: enc.id,
          bgImage: enc.bgImage || (art && art.bgImage) || 'assets/backgrounds/mana_sanctuary.jpg',
          artifactId: enc.artifactId || 'mana_seed',
          landName: (art && art.landName) || enc.name || 'Boss Rematch Arena',
        };
      }
    }
    return {
      encounterId: 'mana_sanctuary_finale',
      bgImage: 'assets/backgrounds/mana_sanctuary.jpg',
      artifactId: 'mana_seed',
      landName: 'Mana Sanctuary Arena',
    };
  }

  function summarizeBossRematchProgress(state, Schemas) {
    const enemies = (Schemas && Schemas.ENEMIES) || {};
    const bosses = Object.values(enemies).filter((en) => en && en.isBoss && !en.isDummy);
    const best = (state && state.bestiary) || {};
    const records = (state && state.bossRematchRecords) || {};
    let unlockedCount = 0;
    let clearedCount = 0;
    let goldCount = 0;
    let silverCount = 0;
    let bronzeCount = 0;

    for (const b of bosses) {
      if ((best[b.id] || 0) >= 1) unlockedCount += 1;
      const rec = records[b.id];
      if (rec && (rec.clears || 0) >= 1) clearedCount += 1;
      const medal = rec && rec.medal;
      if (medal === 'gold') goldCount += 1;
      else if (medal === 'silver') silverCount += 1;
      else if (medal === 'bronze') bronzeCount += 1;
    }

    let bonusAtk = 0;
    let nextMilestone = null;
    for (const m of BOSS_REMATCH_MILESTONES) {
      if (goldCount >= m.golds) {
        bonusAtk = m.bonusAtk;
      } else if (!nextMilestone) {
        nextMilestone = m;
      }
    }

    return {
      totalBosses: bosses.length,
      unlockedCount,
      clearedCount,
      goldCount,
      silverCount,
      bronzeCount,
      bonusAtk,
      nextMilestone,
      milestones: BOSS_REMATCH_MILESTONES,
    };
  }

  function buildBossRematchCodex(state, Schemas, WeaponStyles) {
    const best = (state && state.bestiary) || {};
    const records = (state && state.bossRematchRecords) || {};
    const elMeta = (Schemas && Schemas.ELEMENT_META) || {};
    const counters = (Schemas && Schemas.ELEMENT_COUNTERS) || null;
    const enemies = (Schemas && Schemas.ENEMIES) || {};

    return Object.values(enemies)
      .filter((en) => en && en.isBoss && !en.isDummy)
      .sort((a, b) => (a.maxHp || 0) - (b.maxHp || 0))
      .map((en) => {
        const count = best[en.id] || 0;
        const unlocked = count >= 1;
        const weaknessEl = _findWeaknessElement(en.element, counters);
        const weakMeta = elMeta[weaknessEl] || { label: weaknessEl, icon: '✦', color: '#ffe066' };
        const parTimes = getBossParTimes(en);
        const rawRec = records[en.id] || null;
        const record = rawRec
          ? {
              bestTime: rawRec.bestTime !== undefined ? rawRec.bestTime : null,
              medal: rawRec.medal || null,
              clears: rawRec.clears || 0,
              goldClaimed: Boolean(rawRec.goldClaimed),
            }
          : { bestTime: null, medal: null, clears: 0, goldClaimed: false };
        const origin = findBossOriginEncounter(en.id, Schemas);
        const phase2 = WeaponStyles ? WeaponStyles.getBossPhaseShift(en.id, 2) : null;
        const phase3 = WeaponStyles ? WeaponStyles.getBossPhaseShift(en.id, 3) : null;

        return {
          id: en.id,
          name: en.name,
          isFinale: Boolean(en.isFinale),
          element: en.element,
          weaknessElement: weaknessEl,
          weaknessLabel: `${weakMeta.icon} ${weakMeta.label}`,
          maxHp: en.maxHp,
          atk: en.atk,
          portrait: en.portrait || null,
          unlocked,
          defeatedCount: count,
          parTimes,
          record,
          medalMeta: record.medal ? MEDAL_META[record.medal] || null : null,
          bgImage: origin.bgImage,
          sourceArtifactId: origin.artifactId,
          landName: origin.landName,
          staggerTip: `Hit with ${weakMeta.icon} ${weakMeta.label} Instrument Magic or Heavy/ST finishers to trigger Boss Break!`,
          phaseShifts: [phase2, phase3].filter(Boolean),
        };
      });
  }

  function findNextUnmasteredBoss(state, Schemas, currentBossId) {
    const list = buildBossRematchCodex(state, Schemas);
    if (!list.length) return null;
    const startIdx = currentBossId ? list.findIndex((b) => b.id === currentBossId) : -1;
    for (let offset = 1; offset <= list.length; offset++) {
      const idx = (startIdx + offset) % list.length;
      const cand = list[idx];
      if (cand.id === currentBossId) continue;
      if (cand.unlocked && (!cand.record || cand.record.medal !== 'gold')) {
        return cand;
      }
    }
    return null;
  }

  const api = {
    BOSS_REMATCH_MILESTONES,
    BOSS_RUSH_PAR_TIMES,
    MEDAL_RANK,
    MEDAL_META,
    getBossParTimes,
    evaluateBossMedal,
    evaluateBossRushMedal,
    findBossOriginEncounter,
    summarizeBossRematchProgress,
    findNextUnmasteredBoss,
    buildWeaponSparkCodex,
    buildBestiaryCodex,
    buildBossRematchCodex,
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.LOM = root.LOM || {};
    root.LOM.CodexData = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
