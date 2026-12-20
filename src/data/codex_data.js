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

  const api = {
    buildWeaponSparkCodex,
    buildBestiaryCodex,
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.LOM = root.LOM || {};
    root.LOM.CodexData = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
