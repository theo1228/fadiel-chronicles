/**
 * "Cards of Mana" — Tactical 3x3 Card Duel Tavern (Triple-Triad–Inspired Mini-Game).
 * - 20 Collectible Fa'Diel Cards (6 Starter + 6 Mana Spirit Rares + 8 Mythic Boss Portrait Cards)
 * - Directional N / E / S / W power ranks (1-10) + Elemental Mana Board Tiles (+1 all sides on match!)
 * - 4 Escalating AI Tavern Rivals: Sir Kettleton (Novice), Peddler Pip (Adept), Baron Ribbit (Master), Mana Sovereign Radiance (Grandmaster)
 * - 5-Card Custom Deck Builder, Retroactive Boss/Spirit Unlocks & 90g Booster Packs
 * - 3 Permanent Tavern Champion Milestones (clean Lv.1 baseline) + Save Schema v7 support
 */
(function (root) {
  'use strict';

  const DECK_SIZE = 5;
  const BOOSTER_COST_GOLD = 90;

  // 20 Collectible Fa'Diel Cards: ranks = [N, E, S, W]
  const CARDS = [
    // === 6 STARTER CARDS (Unlocked from Lv.1 so every save can duel immediately!) ===
    { id: 'card_rabite',     name: 'Fluffy Rabite',    tier: 'starter', element: 'earth', icon: '🐰', color: '#8ce99a', ranks: [4, 3, 4, 3], portrait: null, starter: true },
    { id: 'card_kettleton',  name: 'Sir Kettleton',    tier: 'starter', element: 'water', icon: '🫖', color: '#72efdd', ranks: [4, 5, 3, 4], portrait: 'assets/characters/teacup_spirit.jpg', starter: true },
    { id: 'card_pip',        name: 'Peddler Pip',      tier: 'starter', element: 'fire',  icon: '🔥', color: '#ff924c', ranks: [5, 4, 4, 3], portrait: 'assets/characters/npc_peddler_pip.jpg', starter: true },
    { id: 'card_ribbit',     name: 'Baron Ribbit',     tier: 'starter', element: 'earth', icon: '🐸', color: '#5c9e6e', ranks: [3, 4, 5, 5], portrait: 'assets/characters/npc_baron_ribbit.jpg', starter: true },
    { id: 'card_pippin',     name: 'Pippin Faerie',    tier: 'starter', element: 'wind',  icon: '🧚', color: '#74c0fc', ranks: [5, 3, 5, 4], portrait: 'assets/characters/npc_pippin_faerie.jpg', starter: true },
    { id: 'card_slime',      name: 'Bramble Slime',    tier: 'starter', element: 'dark',  icon: '🟢', color: '#b197fc', ranks: [4, 4, 3, 5], portrait: null, starter: true },

    // === 6 MANA SPIRIT RARE CARDS (Unlock via Booster Packs OR Spirit Essences / Spell Grimoire!) ===
    { id: 'card_wisp',       name: 'Wisp of Dawn',     tier: 'rare',    element: 'light', icon: '☀',  color: '#ffe066', ranks: [6, 6, 5, 5], portrait: null, spiritReq: 'wisp' },
    { id: 'card_shade',      name: 'Shade of Dusk',    tier: 'rare',    element: 'dark',  icon: '🌑', color: '#ae3ec9', ranks: [5, 6, 6, 5], portrait: null, spiritReq: 'shade' },
    { id: 'card_sala',       name: 'Sala of Flame',    tier: 'rare',    element: 'fire',  icon: '🔥', color: '#ff6b6b', ranks: [7, 5, 5, 6], portrait: null, spiritReq: 'sala' },
    { id: 'card_undine',     name: 'Undine of Tides',  tier: 'rare',    element: 'water', icon: '🌊', color: '#4dabf7', ranks: [5, 7, 6, 5], portrait: null, spiritReq: 'undine' },
    { id: 'card_gnome',      name: 'Gnome of Stone',   tier: 'rare',    element: 'earth', icon: '🪨', color: '#d4a373', ranks: [6, 5, 7, 5], portrait: null, spiritReq: 'gnome' },
    { id: 'card_jinn',       name: 'Jinn of Gales',    tier: 'rare',    element: 'wind',  icon: '🌪', color: '#20c997', ranks: [5, 5, 6, 7], portrait: null, spiritReq: 'jinn' },

    // === 8 MYTHIC BOSS PORTRAIT CARDS (Auto-unlock retroactively from Bestiary Boss kills OR Booster Packs!) ===
    { id: 'card_brambelot',  name: 'Lord Brambelot',   tier: 'mythic',  element: 'dark',  icon: '🌹', color: '#e64980', ranks: [7, 7, 6, 6], portrait: 'assets/characters/boss_brambelot.jpg', bossReq: 'lord_brambelot' },
    { id: 'card_jumi',       name: "Elazul's Shadow",  tier: 'mythic',  element: 'light', icon: '💎', color: '#4dabf7', ranks: [6, 8, 6, 7], portrait: 'assets/characters/boss_jumi_knight.jpg', bossReq: 'jumi_guardian' },
    { id: 'card_ignis',      name: 'Flame Abbot Ignis',tier: 'mythic',  element: 'fire',  icon: '🔥', color: '#ff5252', ranks: [8, 6, 7, 6], portrait: 'assets/characters/boss_ignis.jpg', bossReq: 'flame_abbot_ignis' },
    { id: 'card_veloria',    name: 'Crystal Veloria',  tier: 'mythic',  element: 'earth', icon: '💠', color: '#40c057', ranks: [6, 7, 8, 7], portrait: 'assets/characters/boss_veloria.jpg', bossReq: 'crystal_wyrm_veloria' },
    { id: 'card_aion',       name: 'Clockwork Aion',   tier: 'mythic',  element: 'wind',  icon: '⚙',  color: '#20c997', ranks: [7, 7, 7, 8], portrait: 'assets/characters/boss_clockwork_aion.jpg', bossReq: 'clockwork_god_aion' },
    { id: 'card_aurelion',   name: 'Arch-Dragon Aurelion', tier: 'mythic', element: 'light', icon: '🐉', color: '#fab005', ranks: [8, 8, 7, 7], portrait: 'assets/characters/boss_aurelion.jpg', bossReq: 'arch_dragon_aurelion' },
    { id: 'card_seraphina',  name: 'Avatar Seraphina', tier: 'mythic',  element: 'light', icon: '🕊', color: '#ffd43b', ranks: [9, 7, 8, 7], portrait: 'assets/characters/boss_seraphina.jpg', bossReq: 'seraphina_mana_avatar' },
    { id: 'card_emperor',    name: 'Mana Emperor',     tier: 'mythic',  element: 'light', icon: '👑', color: '#f59f00', ranks: [9, 9, 8, 8], portrait: 'assets/characters/boss_mana_emperor.jpg', bossReq: 'infinite_mana_emperor' },
  ];

  const CARD_BY_ID = Object.fromEntries(CARDS.map((c) => [c.id, c]));
  const STARTER_IDS = CARDS.filter((c) => c.starter).map((c) => c.id);

  const RIVALS = [
    {
      id: 'rival_kettleton',
      name: 'Sir Kettleton',
      rankLabel: 'Novice Duelist',
      icon: '🫖',
      color: '#72efdd',
      portrait: 'assets/characters/teacup_spirit.jpg',
      aiSkill: 1, // gentle
      deck: ['card_rabite', 'card_kettleton', 'card_slime', 'card_pippin', 'card_pip'],
      rewardGold: 65,
      rewardCoins: 1,
      quote: '"A spot of tactical cardboard over Darjeeling? Delightful!"',
    },
    {
      id: 'rival_pip',
      name: 'Peddler Pip',
      rankLabel: 'Adept Gambler',
      icon: '🔥',
      color: '#ff924c',
      portrait: 'assets/characters/npc_peddler_pip.jpg',
      aiSkill: 2, // greedy flips
      deck: ['card_pip', 'card_sala', 'card_wisp', 'card_kettleton', 'card_brambelot'],
      rewardGold: 115,
      rewardCoins: 1,
      quote: '"Every flip is a bargain—let’s see what your deck’s worth, partner!"',
    },
    {
      id: 'rival_ribbit',
      name: 'Baron Ribbit',
      rankLabel: 'Master Tactician',
      icon: '🐸',
      color: '#5c9e6e',
      portrait: 'assets/characters/npc_baron_ribbit.jpg',
      aiSkill: 3, // flip + elemental bonus + corner defense
      deck: ['card_ribbit', 'card_gnome', 'card_undine', 'card_veloria', 'card_jumi'],
      rewardGold: 180,
      rewardCoins: 2,
      quote: '"Ribbit. Control the corners, master the elements, win the pond."',
    },
    {
      id: 'rival_sovereign',
      name: 'Mana Sovereign',
      rankLabel: 'Grandmaster',
      icon: '👑',
      color: '#f59f00',
      portrait: 'assets/characters/boss_mana_sovereign.jpg',
      aiSkill: 4, // maximum flip + elemental + defensive safety heuristic
      deck: ['card_aurelion', 'card_aion', 'card_ignis', 'card_seraphina', 'card_emperor'],
      rewardGold: 280,
      rewardCoins: 3,
      quote: '"Show me a hand worthy of Fa’Diel’s Crown of Cards!"',
    },
  ];
  const RIVAL_BY_ID = Object.fromEntries(RIVALS.map((r) => [r.id, r]));

  // 3 Permanent Tavern Champion Milestones (strictly gated on wins > 0 / extra cards > 6 so Lv.1 stays clean!)
  const TAVERN_MILESTONES = [
    {
      id: 'cards_regular',
      icon: '🃏',
      title: 'Tavern Card Shark',
      desc: 'Defeat 2 Tavern Rivals -> Permanent +4% Crit Chance & +10% Loot/Lucre.',
      check: (beatenCount) => beatenCount >= 2,
      bonuses: { critBonus: 0.04, lootBonusPct: 10 },
    },
    {
      id: 'cards_collector',
      icon: '📚',
      title: 'Mana Deck Collector',
      desc: 'Collect 12+ Cards of Mana -> Permanent +6 ATK & +5% Crit Chance.',
      check: (beatenCount, ownedCount) => ownedCount >= 12,
      bonuses: { atkBonus: 6, critBonus: 0.05 },
    },
    {
      id: 'cards_grandmaster',
      icon: '👑',
      title: 'Grand Sovereign of Cards',
      desc: 'Defeat all 4 Tavern Rivals & Collect 16+ Cards -> Permanent +10 ATK, +6% Crit, +15% Loot & +10% Boss DMG!',
      check: (beatenCount, ownedCount) => beatenCount >= 4 && ownedCount >= 16,
      bonuses: { atkBonus: 10, critBonus: 0.06, lootBonusPct: 15, bossDmgPct: 10 },
    },
  ];

  const ELEMENTS = ['earth', 'fire', 'water', 'wind', 'light', 'dark'];

  function createDefaultManaCardsState() {
    return {
      owned: STARTER_IDS.slice(),
      deck: STARTER_IDS.slice(0, DECK_SIZE),
      rivalsBeaten: {}, // { [rivalId]: winsCount }
      totalWins: 0,
      totalDuels: 0,
    };
  }

  function syncCardsFromProgress(state) {
    if (!state || typeof state !== 'object') return createDefaultManaCardsState();
    if (!state.manaCards || typeof state.manaCards !== 'object') {
      state.manaCards = createDefaultManaCardsState();
    }
    const mc = state.manaCards;
    if (!Array.isArray(mc.owned)) mc.owned = STARTER_IDS.slice();
    const ownedSet = new Set(mc.owned.filter((id) => Boolean(CARD_BY_ID[id])));
    for (const sid of STARTER_IDS) ownedSet.add(sid);

    // Retroactive Boss & Spirit unlocks!
    const best = (state && state.bestiary) || {};
    const spEss = (state && state.spiritEssences) || {};
    for (const c of CARDS) {
      if (c.bossReq && (best[c.bossReq] || 0) >= 1) ownedSet.add(c.id);
      if (c.spiritReq && (spEss[c.spiritReq] || 0) >= 1) ownedSet.add(c.id);
    }
    mc.owned = Array.from(ownedSet);

    if (!Array.isArray(mc.deck)) mc.deck = STARTER_IDS.slice(0, DECK_SIZE);
    const validDeck = [];
    for (const id of mc.deck) {
      if (ownedSet.has(id) && !validDeck.includes(id) && validDeck.length < DECK_SIZE) {
        validDeck.push(id);
      }
    }
    for (const id of mc.owned) {
      if (validDeck.length >= DECK_SIZE) break;
      if (!validDeck.includes(id)) validDeck.push(id);
    }
    mc.deck = validDeck;

    if (!mc.rivalsBeaten || typeof mc.rivalsBeaten !== 'object') mc.rivalsBeaten = {};
    if (typeof mc.totalWins !== 'number' || !Number.isFinite(mc.totalWins) || mc.totalWins < 0) mc.totalWins = 0;
    if (typeof mc.totalDuels !== 'number' || !Number.isFinite(mc.totalDuels) || mc.totalDuels < 0) mc.totalDuels = 0;
    return mc;
  }

  function ensureManaCardsState(state) {
    return syncCardsFromProgress(state);
  }

  function setDeckSlot(state, slotIdx, cardId) {
    const mc = ensureManaCardsState(state);
    const idx = Number(slotIdx);
    if (!Number.isInteger(idx) || idx < 0 || idx >= DECK_SIZE) return { ok: false, reason: 'Invalid Deck Slot (0-4).' };
    if (!CARD_BY_ID[cardId] || !mc.owned.includes(cardId)) return { ok: false, reason: 'Card not owned.' };
    const existingIdx = mc.deck.indexOf(cardId);
    if (existingIdx >= 0 && existingIdx !== idx) {
      // Clean swap
      const tmp = mc.deck[idx];
      mc.deck[idx] = cardId;
      mc.deck[existingIdx] = tmp;
    } else {
      mc.deck[idx] = cardId;
    }
    return { ok: true, deck: mc.deck.slice(), card: CARD_BY_ID[cardId] };
  }

  function buyCardBoosterPack(state) {
    const mc = ensureManaCardsState(state);
    const unowned = CARDS.filter((c) => !mc.owned.includes(c.id));
    if (unowned.length === 0) return { ok: false, reason: 'You already own all 20/20 Cards of Mana!' };
    if ((state.gold || 0) < BOOSTER_COST_GOLD) {
      return { ok: false, reason: `Need ${BOOSTER_COST_GOLD}g for a Mana Card Booster Pack.` };
    }
    state.gold -= BOOSTER_COST_GOLD;
    // Prefer unlocking Rare spirits first, then Mythic Boss cards deterministically/varied
    const pick = unowned[Math.floor(Math.random() * unowned.length)];
    mc.owned.push(pick.id);
    if (Array.isArray(state.diary)) {
      state.diary.push(`🃏 Opened Cards of Mana Booster: Collected ${pick.icon} ${pick.name}!`);
    }
    return { ok: true, card: pick, ownedCount: mc.owned.length };
  }

  // ==================== 3x3 TACTICAL CARD DUEL ENGINE ====================
  function _effectiveRank(card, sideIdx, tileElement) {
    const base = card.ranks[sideIdx] || 1;
    return base + (tileElement && card.element === tileElement ? 1 : 0);
  }

  function createDuelMatch(state, rivalId, fixedBoardElements = null) {
    const mc = ensureManaCardsState(state);
    const rival = RIVAL_BY_ID[rivalId] || RIVALS[0];
    const boardElements = Array.isArray(fixedBoardElements) && fixedBoardElements.length === 9
      ? fixedBoardElements.slice()
      : Array.from({ length: 9 }, (_, i) => (i % 2 === 0 ? ELEMENTS[(i + rival.aiSkill) % ELEMENTS.length] : null));

    return {
      rivalId: rival.id,
      rival,
      board: Array.from({ length: 9 }, (_, i) => ({
        idx: i,
        tileElement: boardElements[i] || null,
        owner: null, // 'player' | 'ai'
        cardId: null,
        justFlipped: false,
      })),
      playerHand: mc.deck.slice(0, DECK_SIZE),
      aiHand: rival.deck.slice(0, DECK_SIZE),
      turn: 'player',
      status: 'playing', // 'playing' | 'win' | 'loss' | 'draw'
      lastLog: `${rival.icon} ${rival.name}: ${rival.quote}`,
      playerScore: 5,
      aiScore: 5,
      movesPlayed: 0,
    };
  }

  // Adjacent pairs: [neighborIdx, mySideIdx (0=N,1=E,2=S,3=W), theirSideIdx]
  function _getBoardNeighbors(idx) {
    const r = Math.floor(idx / 3);
    const c = idx % 3;
    const out = [];
    if (r > 0) out.push([(r - 1) * 3 + c, 0, 2]);
    if (c < 2) out.push([r * 3 + (c + 1), 1, 3]);
    if (r < 2) out.push([(r + 1) * 3 + c, 2, 0]);
    if (c > 0) out.push([r * 3 + (c - 1), 3, 1]);
    return out;
  }

  function _countFlipsForMove(match, cellIdx, cardId, owner) {
    const cell = match.board[cellIdx];
    const card = CARD_BY_ID[cardId];
    if (!cell || cell.cardId || !card) return [];
    const flipped = [];
    for (const [nIdx, mySide, theirSide] of _getBoardNeighbors(cellIdx)) {
      const nb = match.board[nIdx];
      if (!nb || !nb.cardId || nb.owner === owner) continue;
      const nbCard = CARD_BY_ID[nb.cardId];
      if (!nbCard) continue;
      const myVal = _effectiveRank(card, mySide, cell.tileElement);
      const theirVal = _effectiveRank(nbCard, theirSide, nb.tileElement);
      if (myVal > theirVal) flipped.push(nIdx);
    }
    return flipped;
  }

  function _recountDuelScore(match) {
    let p = match.playerHand.length;
    let a = match.aiHand.length;
    for (const c of match.board) {
      if (c.owner === 'player') p++;
      else if (c.owner === 'ai') a++;
    }
    match.playerScore = p;
    match.aiScore = a;
  }

  function _applyMove(match, cellIdx, cardId, owner) {
    for (const c of match.board) c.justFlipped = false;
    const cell = match.board[cellIdx];
    const hand = owner === 'player' ? match.playerHand : match.aiHand;
    const hPos = hand.indexOf(cardId);
    if (!cell || cell.cardId || hPos < 0) return { ok: false, reason: 'Illegal move.' };

    const flips = _countFlipsForMove(match, cellIdx, cardId, owner);
    hand.splice(hPos, 1);
    cell.owner = owner;
    cell.cardId = cardId;
    for (const fIdx of flips) {
      match.board[fIdx].owner = owner;
      match.board[fIdx].justFlipped = true;
    }
    match.movesPlayed += 1;
    _recountDuelScore(match);

    const card = CARD_BY_ID[cardId];
    const bonusTxt = cell.tileElement && card.element === cell.tileElement ? ' (+1 Mana Tile!)' : '';
    const flipTxt = flips.length > 0 ? ` — Flipped ${flips.length} card${flips.length > 1 ? 's' : ''}!` : '';
    match.lastLog = `${owner === 'player' ? 'You' : match.rival.name} played ${card.icon} ${card.name}${bonusTxt}${flipTxt}`;

    if (match.movesPlayed >= 9) {
      match.status = match.playerScore > match.aiScore ? 'win' : match.playerScore < match.aiScore ? 'loss' : 'draw';
    } else {
      match.turn = owner === 'player' ? 'ai' : 'player';
    }
    return { ok: true, flips: flips.length, status: match.status };
  }

  function chooseAiMove(match) {
    const emptyCells = match.board.filter((c) => !c.cardId).map((c) => c.idx);
    if (emptyCells.length === 0 || match.aiHand.length === 0) return null;
    const skill = (match.rival && match.rival.aiSkill) || 2;
    let best = null;
    let bestScore = -Infinity;

    for (const cardId of match.aiHand) {
      const card = CARD_BY_ID[cardId];
      for (const cellIdx of emptyCells) {
        const flips = _countFlipsForMove(match, cellIdx, cardId, 'ai').length;
        const elemMatch = match.board[cellIdx].tileElement === card.element ? 1 : 0;
        let score = flips * 10;
        if (skill >= 3) {
          score += elemMatch * 3;
          // Corner safety preference
          if (cellIdx === 0 || cellIdx === 2 || cellIdx === 6 || cellIdx === 8) score += 1.5;
        }
        if (skill >= 4) {
          // Minimize exposed low ranks facing empty neighbors
          for (const [nIdx, mySide] of _getBoardNeighbors(cellIdx)) {
            if (!match.board[nIdx].cardId) {
              score += (_effectiveRank(card, mySide, match.board[cellIdx].tileElement) - 5) * 0.4;
            }
          }
        }
        if (skill === 1) {
          score = flips * 4 + (cellIdx % 3); // gentle novice
        }
        if (score > bestScore) {
          bestScore = score;
          best = { cellIdx, cardId };
        }
      }
    }
    return best;
  }

  function playPlayerMoveAndAiReply(match, cellIdx, cardId) {
    if (!match || match.status !== 'playing' || match.turn !== 'player') {
      return { ok: false, reason: 'Not your turn.' };
    }
    const pRes = _applyMove(match, cellIdx, cardId, 'player');
    if (!pRes.ok) return pRes;

    let aiRes = null;
    if (match.status === 'playing' && match.turn === 'ai') {
      const aiChoice = chooseAiMove(match);
      if (aiChoice) {
        aiRes = _applyMove(match, aiChoice.cellIdx, aiChoice.cardId, 'ai');
      }
    }
    return { ok: true, playerFlips: pRes.flips, aiFlips: aiRes ? aiRes.flips : 0, status: match.status };
  }

  function recordDuelOutcome(state, match) {
    const mc = ensureManaCardsState(state);
    if (!match || match.status === 'playing') return { ok: false, reason: 'Match not finished.' };
    const rival = match.rival || RIVAL_BY_ID[match.rivalId];
    mc.totalDuels = (mc.totalDuels || 0) + 1;
    let goldEarned = 0;
    let coinsEarned = 0;
    let cardUnlocked = null;

    if (match.status === 'win') {
      mc.totalWins = (mc.totalWins || 0) + 1;
      const prevWins = mc.rivalsBeaten[rival.id] || 0;
      mc.rivalsBeaten[rival.id] = prevWins + 1;
      const firstWin = prevWins === 0;
      goldEarned = firstWin ? rival.rewardGold : Math.round(rival.rewardGold * 0.5);
      coinsEarned = firstWin ? rival.rewardCoins : (rival.aiSkill >= 3 ? 1 : 0);
      state.gold = (state.gold || 0) + goldEarned;
      state.spiritCoins = (state.spiritCoins || 0) + coinsEarned;

      // First win against any Rival also awards 1 guaranteed new Card from their deck (if unowned)!
      if (firstWin) {
        const prize = (rival.deck || []).find((cid) => !mc.owned.includes(cid)) ||
          CARDS.find((c) => !mc.owned.includes(c.id))?.id;
        if (prize && CARD_BY_ID[prize]) {
          mc.owned.push(prize);
          cardUnlocked = CARD_BY_ID[prize];
        }
      }
      if (Array.isArray(state.diary) && firstWin) {
        state.diary.push(`🃏 Defeated ${rival.icon} ${rival.name} in Cards of Mana (${match.playerScore}-${match.aiScore})!`);
      }
    } else if (match.status === 'draw') {
      goldEarned = 20;
      state.gold = (state.gold || 0) + goldEarned;
    }

    return { ok: true, status: match.status, goldEarned, coinsEarned, cardUnlocked };
  }

  function _readManaCardsSnapshot(state) {
    const raw = (state && state.manaCards && typeof state.manaCards === 'object') ? state.manaCards : null;
    const ownedSet = new Set(Array.isArray(raw && raw.owned) ? raw.owned.filter((id) => Boolean(CARD_BY_ID[id])) : []);
    for (const sid of STARTER_IDS) ownedSet.add(sid);
    const best = (state && state.bestiary) || {};
    const spEss = (state && state.spiritEssences) || {};
    for (const c of CARDS) {
      if (c.bossReq && (best[c.bossReq] || 0) >= 1) ownedSet.add(c.id);
      if (c.spiritReq && (spEss[c.spiritReq] || 0) >= 1) ownedSet.add(c.id);
    }
    const owned = Array.from(ownedSet);
    const rawDeck = Array.isArray(raw && raw.deck) ? raw.deck : STARTER_IDS.slice(0, DECK_SIZE);
    const deck = [];
    for (const id of rawDeck) {
      if (ownedSet.has(id) && !deck.includes(id) && deck.length < DECK_SIZE) deck.push(id);
    }
    for (const id of owned) {
      if (deck.length >= DECK_SIZE) break;
      if (!deck.includes(id)) deck.push(id);
    }
    return {
      owned,
      deck,
      rivalsBeaten: (raw && raw.rivalsBeaten && typeof raw.rivalsBeaten === 'object') ? raw.rivalsBeaten : {},
      totalWins: (raw && typeof raw.totalWins === 'number' && Number.isFinite(raw.totalWins) && raw.totalWins >= 0) ? raw.totalWins : 0,
      totalDuels: (raw && typeof raw.totalDuels === 'number' && Number.isFinite(raw.totalDuels) && raw.totalDuels >= 0) ? raw.totalDuels : 0,
    };
  }

  function getManaCardsBonuses(state) {
    const mc = _readManaCardsSnapshot(state);
    const beatenCount = RIVALS.filter((r) => (mc.rivalsBeaten[r.id] || 0) >= 1).length;
    const ownedCount = mc.owned.length;
    const out = {
      ownedCount,
      totalCards: CARDS.length,
      beatenCount,
      totalRivals: RIVALS.length,
      totalWins: mc.totalWins || 0,
      atkBonus: 0,
      critBonus: 0,
      lootBonusPct: 0,
      bossDmgPct: 0,
    };
    if ((mc.totalWins || 0) > 0) {
      for (const ms of TAVERN_MILESTONES) {
        if (ms.check(beatenCount, ownedCount)) {
          const b = ms.bonuses || {};
          if (b.atkBonus) out.atkBonus += b.atkBonus;
          if (b.critBonus) out.critBonus += b.critBonus;
          if (b.lootBonusPct) out.lootBonusPct += b.lootBonusPct;
          if (b.bossDmgPct) out.bossDmgPct += b.bossDmgPct;
        }
      }
    }
    out.critBonus = Number(out.critBonus.toFixed(3));
    return out;
  }

  function summarizeManaCards(state) {
    const mc = _readManaCardsSnapshot(state);
    const bonuses = getManaCardsBonuses(state);
    const rivals = RIVALS.map((r) => ({
      ...r,
      wins: mc.rivalsBeaten[r.id] || 0,
      beaten: (mc.rivalsBeaten[r.id] || 0) >= 1,
    }));
    const undefeatedCount = rivals.filter((r) => !r.beaten).length;
    return {
      bonuses,
      owned: mc.owned.slice(),
      deck: mc.deck.slice(),
      rivals,
      undefeatedCount,
      badgeCount: undefeatedCount,
      milestones: TAVERN_MILESTONES.map((ms) => ({
        ...ms,
        unlocked: ms.check(bonuses.beatenCount, bonuses.ownedCount),
      })),
    };
  }

  const api = {
    DECK_SIZE,
    BOOSTER_COST_GOLD,
    CARDS,
    CARD_BY_ID,
    STARTER_IDS,
    RIVALS,
    RIVAL_BY_ID,
    TAVERN_MILESTONES,
    createDefaultManaCardsState,
    syncCardsFromProgress,
    ensureManaCardsState,
    setDeckSlot,
    buyCardBoosterPack,
    createDuelMatch,
    chooseAiMove,
    playPlayerMoveAndAiReply,
    recordDuelOutcome,
    getManaCardsBonuses,
    summarizeManaCards,
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.LOM = root.LOM || {};
    root.LOM.ManaCards = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
