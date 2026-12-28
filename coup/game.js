/**
 * Coup: Dystopian Syndicate Engine (2 to 6 Players)
 * Full Game Loop with Autonomous Bluffing/Challenging Bots,
 * P2P WebRTC Multi-Peer Sync, Circular Table Layout & Canvas VFX.
 */

// 5 Cyberpunk Syndicate Character Definitions
const ROLES = {
  DUKE: {
    key: 'duke',
    name: 'Duke',
    icon: '👑',
    cardClass: 'card-duke',
    action: 'Tax (+3 coins)',
    blocks: 'Foreign Aid',
    desc: 'Takes 3 coins from Treasury. Blocks Foreign Aid.'
  },
  ASSASSIN: {
    key: 'assassin',
    name: 'Assassin',
    icon: '🗡️',
    cardClass: 'card-assassin',
    action: 'Assassinate (Pay 3c)',
    blocks: 'None',
    desc: 'Pays 3 coins to assassinate another player\'s influence.'
  },
  CAPTAIN: {
    key: 'captain',
    name: 'Captain',
    icon: '📜',
    cardClass: 'card-captain',
    action: 'Steal 2 coins',
    blocks: 'Stealing',
    desc: 'Steals 2 coins from a target player. Blocks Stealing.'
  },
  AMBASSADOR: {
    key: 'ambassador',
    name: 'Ambassador',
    icon: '🔍',
    cardClass: 'card-ambassador',
    action: 'Exchange 2 cards',
    blocks: 'Stealing',
    desc: 'Draws 2 cards from deck, keeps preferred cards. Blocks Stealing.'
  },
  CONTESSA: {
    key: 'contessa',
    name: 'Contessa',
    icon: '🛡️',
    cardClass: 'card-contessa',
    action: 'None (Defensive)',
    blocks: 'Assassination',
    desc: 'Blocks assassination attempts on yourself.'
  }
};

// 15-Card Master Deck (3 of each role)
function createCoupDeck() {
  const deck = [];
  const roles = [ROLES.DUKE, ROLES.ASSASSIN, ROLES.CAPTAIN, ROLES.AMBASSADOR, ROLES.CONTESSA];
  roles.forEach(role => {
    for (let i = 0; i < 3; i++) {
      deck.push({ ...role, id: `${role.key}_${i}` });
    }
  });
  return shuffleDeck(deck);
}

function shuffleDeck(deck) {
  const d = [...deck];
  for (let i = d.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [d[i], d[j]] = [d[j], d[i]];
  }
  return d;
}

// Game State Object
let coupState = {
  mode: 'bots', // 'bots' or 'p2p'
  hasMatch: false, // true after a match or P2P sync starts
  myPlayerIdx: 0,
  currentTurn: 0,
  treasury: 50,
  deck: [],
  players: [], // Array of { id, name, isBot, coins, cards: [{...role, isAlive: true}] }
  winner: null,
  pendingAction: null, // { actorIdx, actionType, targetIdx, claimedRole, blockedBy: null, blockRole: null }
  reactionState: null // { stage: 'action_challenge_or_block' | 'block_challenge', timeoutId, intervalId, secondsRemaining }
};

let vfxCanvas, vfxCtx;
let activeParticles = [];
let peerEngine = null;
let reactionCountdownTimer = null;
let pendingCardLoss = null; // host only: { playerIdx, callback } while a guest picks a card to lose

// ---------------------------------------------------------------------------
// P2P helpers (host is the single game authority; guests mirror its state)
// ---------------------------------------------------------------------------
function isP2PClient() {
  return coupState.mode === 'p2p' && !!peerEngine && !peerEngine.isHost;
}

function syncCoupState() {
  if (coupState.mode !== 'p2p' || !peerEngine || !peerEngine.isHost) return;
  peerEngine.send({ type: 'STATE_SYNC', state: JSON.parse(JSON.stringify(coupState)) });
}

function sendCoupIntent(intent) {
  if (peerEngine && peerEngine.hostConn && peerEngine.hostConn.open) {
    peerEngine.send({ type: 'INTENT', intent });
  }
}

function doCoupAction(actionType, targetIdx = null) {
  if (isP2PClient()) {
    sendCoupIntent({ kind: 'action', actionType, targetIdx });
    return;
  }
  executeActionPrompt(coupState.myPlayerIdx, actionType, targetIdx);
}

// Audio Sound Synthesis using Web Audio API (Zero downloads / Zero latency)
let audioCtx = null;
function playSound(type) {
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const t = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);

    if (type === 'coin') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(987.77, t); // B5
      osc.frequency.exponentialRampToValueAtTime(1318.51, t + 0.12); // E6
      gain.gain.setValueAtTime(0.2, t);
      gain.gain.exponentialRampToValueAtTime(0.01, t + 0.18);
      osc.start(t);
      osc.stop(t + 0.18);
    } else if (type === 'slash') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(450, t);
      osc.frequency.exponentialRampToValueAtTime(90, t + 0.2);
      gain.gain.setValueAtTime(0.3, t);
      gain.gain.exponentialRampToValueAtTime(0.01, t + 0.22);
      osc.start(t);
      osc.stop(t + 0.22);
    } else if (type === 'alert') {
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(600, t);
      osc.frequency.setValueAtTime(900, t + 0.08);
      gain.gain.setValueAtTime(0.18, t);
      gain.gain.exponentialRampToValueAtTime(0.01, t + 0.25);
      osc.start(t);
      osc.stop(t + 0.25);
    }
  } catch (e) {
    // Audio context allowed after user gesture
  }
}

// Initialize Coup
function initCoup() {
  vfxCanvas = document.getElementById('vfxCanvas');
  vfxCtx = vfxCanvas.getContext('2d');
  resizeVfxCanvas();
  window.addEventListener('resize', () => {
    resizeVfxCanvas();
    renderTableLayout();
  });

  setupUIEventListeners();
  startVfxLoop();

  // Do not start a match behind the lobby. Wait for the player to choose a mode.
  showIdleTable();
}

// Idle table shown while the lobby is open before any match starts
function showIdleTable() {
  setCenterPrompt('Choose a mode in the lobby to start a match.');
  ['actIncome', 'actForeignAid', 'actTax', 'actSteal', 'actAssassinate', 'actExchange', 'actCoup'].forEach(id => {
    const btn = document.getElementById(id);
    if (btn) btn.disabled = true;
  });
  const container = document.getElementById('seatsContainer');
  if (container) container.innerHTML = '';
}

function resizeVfxCanvas() {
  const container = document.querySelector('.table-viewport');
  if (container && vfxCanvas) {
    vfxCanvas.width = container.clientWidth;
    vfxCanvas.height = container.clientHeight;
  }
}

// Start New Match
function startMatch(totalPlayers = 6, humanCount = 1, humanSlots = null) {
  coupState.hasMatch = true;
  const deck = createCoupDeck();
  const nick = document.getElementById('nicknameInput').value.trim() || 'Agent-1';

  coupState.treasury = 50 - (totalPlayers * 2);
  coupState.deck = deck;
  // Fair randomized starting turn across all players
  coupState.currentTurn = Math.floor(Math.random() * totalPlayers);
  coupState.winner = null;
  coupState.pendingAction = null;
  coupState.reactionState = null;
  coupState.awaitingCardLoss = null;
  coupState.awaitingExchange = null;
  pendingCardLoss = null;

  const botNames = ['NeonCipher', 'ViperX', 'BaronBlade', 'GhostOperative', 'NyxSyndicate'];
  const connectedBySeat = {};
  if (peerEngine && peerEngine.isHost) {
    peerEngine.clientConns.forEach(c => { connectedBySeat[c.playerIndex] = c.name; });
  }

  coupState.players = [];
  for (let i = 0; i < totalPlayers; i++) {
    const isHuman = Array.isArray(humanSlots) ? humanSlots.includes(i) : (i < humanCount);
    let pName;
    if (i === 0) pName = nick;
    else if (Array.isArray(humanSlots)) pName = isHuman ? (connectedBySeat[i] || `Agent-${i + 1}`) : botNames[(i - 1) % botNames.length];
    else pName = isHuman ? `Agent-${i + 1}` : botNames[(i - 1) % botNames.length];
    const card1 = { ...coupState.deck.pop(), isAlive: true };
    const card2 = { ...coupState.deck.pop(), isAlive: true };

    coupState.players.push({
      id: i,
      name: pName,
      isBot: !isHuman,
      coins: 2,
      cards: [card1, card2]
    });
  }

  renderTableLayout();
  renderMyHand();
  updateCommandControls();

  const activeP = coupState.players[coupState.currentTurn];
  setCenterPrompt(`Match initiated! It is <strong>${activeP.name}</strong>'s turn.`);

  if (activeP.isBot && !isP2PClient()) {
    setTimeout(handleBotTurn, 900);
  }
}

// Render 6-Player Circle Table Layout
function renderTableLayout() {
  const container = document.getElementById('seatsContainer');
  container.innerHTML = '';

  const table = document.getElementById('circleTable');
  const radiusX = table.clientWidth / 2 + 15;
  const radiusY = table.clientHeight / 2 + 5;
  const cx = table.clientWidth / 2;
  const cy = table.clientHeight / 2;

  // Active rival opponents (excluding myPlayerIdx, who is in bottom dock)
  const otherPlayers = coupState.players.filter(p => p.id !== coupState.myPlayerIdx);
  const totalOthers = otherPlayers.length;

  otherPlayers.forEach((p, index) => {
    // Distribute rival seats along the top/side arc of the table (from 170 deg to 10 deg)
    const startAngle = Math.PI * 0.95; // Left-mid
    const endAngle = Math.PI * 0.05;   // Right-mid
    
    // Spread evenly across top arc
    const angle = totalOthers === 1 ? -Math.PI / 2 : startAngle + index * ((2 * Math.PI - (startAngle - endAngle)) / (totalOthers - 1));

    const x = cx + radiusX * Math.cos(angle) - (table.clientWidth <= 360 ? 45 : 60);
    const y = cy + radiusY * Math.sin(angle) - (table.clientWidth <= 360 ? 30 : 40);

    const seat = document.createElement('div');
    seat.id = `seat_${p.id}`;
    seat.className = `player-seat ${isPlayerDead(p) ? 'seat-dead' : ''}`;
    seat.style.left = `${x}px`;
    seat.style.top = `${y}px`;

    const isCurrent = (coupState.currentTurn === p.id && !coupState.winner);

    let cardsHtml = '';
    p.cards.forEach(c => {
      if (c.isAlive) {
        cardsHtml += `<div class="card-mini" title="Active Hidden Card">🂠</div>`;
      } else {
        cardsHtml += `<div class="card-mini card-mini-dead" title="${c.name} (Eliminated)">${c.icon}</div>`;
      }
    });

    // Reaction indicator tag beside player if set
    const reactionTag = p.currentReaction ? `<div style="position:absolute; top:-18px; right:-10px; background:${p.currentReaction.bg}; border:1px solid ${p.currentReaction.border}; color:#fff; border-radius:999px; padding:2px 7px; font-size:0.68rem; font-weight:800; box-shadow:0 0 10px ${p.currentReaction.border}; z-index:20;">${p.currentReaction.text}</div>` : '';

    // Active turn badge indicator
    const turnTag = isCurrent ? `<div style="position:absolute; bottom:-16px; left:50%; transform:translateX(-50%); background:rgba(56, 189, 248, 0.9); color:#0f172a; border-radius:4px; padding:1px 6px; font-size:0.64rem; font-weight:800; white-space:nowrap;">CURRENT TURN</div>` : '';

    seat.innerHTML = `
      <div class="seat-badge ${isCurrent ? 'seat-active' : ''}" style="position:relative;">
        ${reactionTag}
        ${turnTag}
        <div class="seat-name" style="color:#f8fafc;">
          ${p.name} ${p.isBot ? '<span style="font-size:0.68rem; color:#94a3b8;">🤖</span>' : ''}
        </div>
        <div class="seat-info-row">
          <div class="seat-coins">🪙 ${p.coins}</div>
          <div class="seat-cards-inline">${cardsHtml}</div>
        </div>
      </div>
    `;

    container.appendChild(seat);
  });

  document.getElementById('treasuryCoinsCount').textContent = coupState.treasury;
}

// Render Human Player's Hand Cards (Bottom Dock)
function renderMyHand() {
  const container = document.getElementById('myHandCards');
  container.innerHTML = '';

  const me = coupState.players[coupState.myPlayerIdx];
  if (!me) return;

  document.getElementById('myPlayerLabel').textContent = me.name;
  document.getElementById('myCoinBadge').textContent = `🪙 ${me.coins} Coins`;

  me.cards.forEach((card, idx) => {
    const cardEl = document.createElement('div');
    cardEl.className = `character-card ${card.cardClass} ${card.isAlive ? '' : 'card-eliminated'}`;

    cardEl.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center;">
        <span style="font-size:0.75rem; font-weight:800; color:#fbbf24;">INFLUENCE</span>
        ${card.isAlive ? '' : '<span style="font-size:0.75rem; color:#ef4444; font-weight:800;">ELIMINATED</span>'}
      </div>
      <div class="card-portrait">${card.icon}</div>
      <div>
        <div class="card-title">${card.name}</div>
        <div class="card-power">${card.action}</div>
      </div>
    `;

    container.appendChild(cardEl);
  });
}

// Update Active Command Console Buttons
function updateCommandControls() {
  const me = coupState.players[coupState.myPlayerIdx];
  const isMyTurn = (coupState.currentTurn === coupState.myPlayerIdx) && !isPlayerDead(me) && !coupState.winner && !coupState.pendingAction;

  const btnIncome = document.getElementById('actIncome');
  const btnAid = document.getElementById('actForeignAid');
  const btnTax = document.getElementById('actTax');
  const btnSteal = document.getElementById('actSteal');
  const btnAssassinate = document.getElementById('actAssassinate');
  const btnExchange = document.getElementById('actExchange');
  const btnCoup = document.getElementById('actCoup');

  if (!isMyTurn) {
    [btnIncome, btnAid, btnTax, btnSteal, btnAssassinate, btnExchange, btnCoup].forEach(b => b.disabled = true);
    return;
  }

  // Mandatory Coup Rule: If you hold 10 or more coins, you MUST launch Coup
  if (me.coins >= 10) {
    [btnIncome, btnAid, btnTax, btnSteal, btnAssassinate, btnExchange].forEach(b => b.disabled = true);
    btnCoup.disabled = false;
    showToast("Mandatory Coup!", "You hold 10+ coins. You MUST launch a Coup!", "💥");
    return;
  }

  btnIncome.disabled = false;
  btnAid.disabled = false;
  btnTax.disabled = false;
  btnSteal.disabled = (getActiveOpponents(coupState.myPlayerIdx).length === 0);
  btnAssassinate.disabled = (me.coins < 3 || getActiveOpponents(coupState.myPlayerIdx).length === 0);
  btnExchange.disabled = false;
  btnCoup.disabled = (me.coins < 7 || getActiveOpponents(coupState.myPlayerIdx).length === 0);
}

function isPlayerDead(player) {
  return player.cards.every(c => !c.isAlive);
}

function getActiveOpponents(playerIdx) {
  return coupState.players.filter(p => p.id !== playerIdx && !isPlayerDead(p));
}

// ==========================================
// CORE GAME ACTIONS & BLUFFING ENGINE
// ==========================================

function executeActionPrompt(actorIdx, actionType, targetIdx = null) {
  const actor = coupState.players[actorIdx];
  let claimedRole = null;
  let canBeBlocked = false;
  let canBeChallenged = false;

  if (actionType === 'income') {
    actor.coins += 1;
    coupState.treasury -= 1;
    playSound('coin');
    spawnCoinsVFX(actorIdx, 1);
    showToast("Income", `${actor.name} collected 1 Income coin.`, "🪙");
    setCenterPrompt(`<strong>${actor.name}</strong> took 1 Income coin.`);
    finishActionTurn();
    return;
  }

  if (actionType === 'foreign_aid') {
    canBeBlocked = true; // Any player claiming Duke can block
    setCenterPrompt(`<strong>${actor.name}</strong> declared Foreign Aid (+2 coins).`);
  } else if (actionType === 'tax') {
    claimedRole = ROLES.DUKE;
    canBeChallenged = true;
    setCenterPrompt(`<strong>${actor.name}</strong> claims Duke to take 3 Tax coins.`);
  } else if (actionType === 'steal') {
    claimedRole = ROLES.CAPTAIN;
    canBeChallenged = true;
    canBeBlocked = true; // Target can claim Captain or Ambassador
    const target = coupState.players[targetIdx];
    setCenterPrompt(`<strong>${actor.name}</strong> claims Captain to steal 2 coins from <strong>${target.name}</strong>.`);
  } else if (actionType === 'assassinate') {
    claimedRole = ROLES.ASSASSIN;
    canBeChallenged = true;
    canBeBlocked = true; // Target can claim Contessa
    actor.coins -= 3;
    coupState.treasury += 3;
    const target = coupState.players[targetIdx];
    setCenterPrompt(`<strong>${actor.name}</strong> pays 3 coins and claims Assassin targeting <strong>${target.name}</strong>!`);
  } else if (actionType === 'exchange') {
    claimedRole = ROLES.AMBASSADOR;
    canBeChallenged = true;
    setCenterPrompt(`<strong>${actor.name}</strong> claims Ambassador to exchange influence cards.`);
  } else if (actionType === 'coup') {
    actor.coins -= 7;
    coupState.treasury += 7;
    playSound('slash');
    const target = coupState.players[targetIdx];
    spawnAttackVFX(actorIdx, targetIdx, '#ef4444');
    setCenterPrompt(`💥 <strong>${actor.name}</strong> launched an unblockable Coup on <strong>${target.name}</strong>!`);
    showToast("COUP LAUNCHED!", `${actor.name} launched a Coup against ${target.name}!`, "💥");

    // Force target to eliminate a card
    triggerCardLoss(targetIdx, () => {
      finishActionTurn();
    });
    return;
  }

  // Record pending action for Challenge / Block reaction window
  coupState.pendingAction = {
    actorIdx,
    actionType,
    targetIdx,
    claimedRole,
    canBeBlocked,
    canBeChallenged,
    blockedBy: null,
    blockRole: null
  };

  startReactionPhase('action_challenge_or_block');
}

// Clear any active reaction countdown timer
function clearReactionTimer() {
  if (reactionCountdownTimer) {
    clearInterval(reactionCountdownTimer);
    reactionCountdownTimer = null;
  }
}

// Trigger Visual Challenge Splash Alert in center screen
function triggerChallengeSplash(title, subtitle, icon = '⚔️', isSuccess = false) {
  const splash = document.getElementById('centerChallengeSplash');
  if (!splash) return;

  const iconEl = document.getElementById('splashIcon');
  const titleEl = document.getElementById('splashTitle');
  const subEl = document.getElementById('splashSub');

  iconEl.textContent = icon;
  titleEl.textContent = title;
  subEl.textContent = subtitle;

  if (isSuccess) {
    titleEl.style.background = 'linear-gradient(135deg, #10b981, #38bdf8)';
    titleEl.style.webkitBackgroundClip = 'text';
    titleEl.style.webkitTextFillColor = 'transparent';
    iconEl.style.filter = 'drop-shadow(0 0 25px rgba(56, 189, 248, 0.8))';
  } else {
    titleEl.style.background = 'linear-gradient(135deg, #ef4444, #f59e0b)';
    titleEl.style.webkitBackgroundClip = 'text';
    titleEl.style.webkitTextFillColor = 'transparent';
    iconEl.style.filter = 'drop-shadow(0 0 25px rgba(239, 68, 68, 0.8))';
  }

  splash.style.display = 'block';
  requestAnimationFrame(() => {
    splash.style.transform = 'translate(-50%, -50%) scale(1.1)';
    splash.style.opacity = '1';
  });

  setTimeout(() => {
    splash.style.transform = 'translate(-50%, -50%) scale(0.7)';
    splash.style.opacity = '0';
    setTimeout(() => {
      splash.style.display = 'none';
    }, 300);
  }, 1800);
}

// Start Reaction Window (Challenge or Block) with 10-Second Countdown & Specific Descriptions
function startReactionPhase(stage) {
  clearReactionTimer();
  const isClient = isP2PClient();
  coupState.reactionState = { stage, secondsRemaining: 10 };
  const action = coupState.pendingAction;
  const actor = coupState.players[action.actorIdx];
  const target = action.targetIdx !== null ? coupState.players[action.targetIdx] : null;
  const me = coupState.players[coupState.myPlayerIdx];
  const amIAlive = !isPlayerDead(me);

  // Clear previous reaction tags (host only; guests mirror the host state)
  if (!isClient) coupState.players.forEach(p => p.currentReaction = null);
  renderTableLayout();
  if (isClient && me && me.currentReaction) {
    const b = document.getElementById('reactionBanner');
    if (b) b.style.display = 'none';
    return;
  }

  const banner = document.getElementById('reactionBanner');
  const btnChallenge = document.getElementById('btnChallenge');
  const btnBlockCaptain = document.getElementById('btnBlockCaptain');
  const btnBlockAmbassador = document.getElementById('btnBlockAmbassador');
  const btnBlockContessa = document.getElementById('btnBlockContessa');
  const btnBlockDuke = document.getElementById('btnBlockDuke');
  const btnPass = document.getElementById('btnPass');
  const countdownBadge = document.getElementById('reactionCountdownBadge');

  // Reset all block buttons display
  if (btnBlockCaptain) btnBlockCaptain.style.display = 'none';
  if (btnBlockAmbassador) btnBlockAmbassador.style.display = 'none';
  if (btnBlockContessa) btnBlockContessa.style.display = 'none';
  if (btnBlockDuke) btnBlockDuke.style.display = 'none';

  // Human reaction banner eligibility:
  // In stage 1 (action): cannot challenge own action!
  // In stage 2 (block): ANYONE can challenge the blocker, EXCEPT the blocker themselves!
  let canHumanReact = false;
  if (amIAlive) {
    if (stage === 'action_challenge_or_block' && action.actorIdx !== coupState.myPlayerIdx) {
      canHumanReact = true;
    } else if (stage === 'block_challenge' && action.blockedBy !== coupState.myPlayerIdx) {
      canHumanReact = true; // Can challenge the blocker (e.g. guy claiming Contessa)!
    }
  }

  if (canHumanReact) {
    banner.style.display = 'flex';

    if (stage === 'action_challenge_or_block') {
      // ANY LIVING OPPONENT can challenge the action!
      btnChallenge.style.display = action.canBeChallenged ? 'inline-flex' : 'none';

      // Specific descriptive titles for actions
      if (action.actionType === 'steal') {
        const isTarget = (action.targetIdx === coupState.myPlayerIdx);
        document.getElementById('reactionTitle').textContent = `Steal Action (Captain)`;
        document.getElementById('reactionDesc').textContent = isTarget
          ? `${actor.name} is attempting to STEAL 2 coins from YOU! Challenge or Block with Captain/Ambassador!`
          : `${actor.name} claims Captain to steal 2 coins from ${target ? target.name : 'rival'}. (Only ${target ? target.name : 'target'} can block, but YOU can challenge!)`;

        // RULE: ONLY the player being stolen from can BLOCK (with Captain or Ambassador)
        if (isTarget) {
          if (btnBlockCaptain) btnBlockCaptain.style.display = 'inline-flex';
          if (btnBlockAmbassador) btnBlockAmbassador.style.display = 'inline-flex';
        }
      } else if (action.actionType === 'assassinate') {
        const isTarget = (action.targetIdx === coupState.myPlayerIdx);
        document.getElementById('reactionTitle').textContent = `Assassination (Assassin)`;
        document.getElementById('reactionDesc').textContent = isTarget
          ? `⚠️ ${actor.name} is attempting to ASSASSINATE your influence! Challenge their Assassin or Block with Contessa!`
          : `${actor.name} claims Assassin targeting ${target ? target.name : 'rival'}. (Only ${target ? target.name : 'target'} can block, but YOU can challenge!)`;

        // RULE: ONLY the player being assassinated can BLOCK (with Contessa)
        if (isTarget) {
          if (btnBlockContessa) btnBlockContessa.style.display = 'inline-flex';
        }
      } else if (action.actionType === 'foreign_aid') {
        document.getElementById('reactionTitle').textContent = `Foreign Aid (+2 Coins)`;
        document.getElementById('reactionDesc').textContent = `${actor.name} claims Foreign Aid. (ANY player can claim Duke to block!)`;

        // RULE: ANY player can claim Duke to block Foreign Aid!
        if (btnBlockDuke) btnBlockDuke.style.display = 'inline-flex';
      } else if (action.actionType === 'tax') {
        document.getElementById('reactionTitle').textContent = `Tax Action (Duke)`;
        document.getElementById('reactionDesc').textContent = `${actor.name} claims Duke to take 3 Tax coins from Treasury. (Unblockable, but can be challenged!)`;
      } else if (action.actionType === 'exchange') {
        document.getElementById('reactionTitle').textContent = `Exchange Action (Ambassador)`;
        document.getElementById('reactionDesc').textContent = `${actor.name} claims Ambassador to exchange court cards. (Can be challenged!)`;
      } else {
        document.getElementById('reactionTitle').textContent = `Action by ${actor.name}`;
        document.getElementById('reactionDesc').textContent = `Will anyone challenge or block?`;
      }

    } else if (stage === 'block_challenge') {
      const blocker = coupState.players[action.blockedBy];
      // In block challenge: ANYONE can challenge the blocker, block buttons are hidden
      btnChallenge.style.display = 'inline-flex';

      // Explicit description of who blocked what:
      if (action.actionType === 'steal') {
        document.getElementById('reactionTitle').textContent = `Challenge Block of Stealing?`;
        document.getElementById('reactionDesc').textContent = `${blocker.name} claims ${action.blockRole.name} to BLOCK ${actor.name} from stealing!`;
      } else if (action.actionType === 'assassinate') {
        document.getElementById('reactionTitle').textContent = `Challenge Contessa Block?`;
        document.getElementById('reactionDesc').textContent = `${blocker.name} claims CONTESSA to DEFLECT ${actor.name}'s assassination! Call their bluff?`;
      } else if (action.actionType === 'foreign_aid') {
        document.getElementById('reactionTitle').textContent = `Challenge Duke Block?`;
        document.getElementById('reactionDesc').textContent = `${blocker.name} claims DUKE to BLOCK ${actor.name}'s Foreign Aid! Call their bluff?`;
      } else {
        document.getElementById('reactionTitle').textContent = `${blocker.name} claims ${action.blockRole.name} to BLOCK!`;
        document.getElementById('reactionDesc').textContent = `Challenge ${blocker.name}'s claim of ${action.blockRole.name}?`;
      }
    }
  } else {
    banner.style.display = 'none';
  }

  // 10-Second Auto-Pass Countdown Timer
  let seconds = 10;
  countdownBadge.textContent = `⏳ ${seconds}s`;
  countdownBadge.style.color = '#f87171';

  reactionCountdownTimer = setInterval(() => {
    seconds--;
    countdownBadge.textContent = `⏳ ${seconds}s`;
    if (seconds <= 3) {
      countdownBadge.style.color = '#ef4444';
      countdownBadge.style.animation = 'pulse 0.5s infinite';
    }

    if (seconds <= 0) {
      clearReactionTimer();
      banner.style.display = 'none';
      if (!isClient) onReactionTimeout(stage);
    }
  }, 1000);

  // Trigger Autonomous Bots Reaction checks (they think for 2.2 - 3.5s to let human read!)
  if (!isClient) {
    evaluateBotReactions(stage);
    syncCoupState();
  }
}

// When 10-second reaction window expires without challenge:
function onReactionTimeout(stage) {
  if (!coupState.pendingAction) return;
  const action = coupState.pendingAction;

  if (stage === 'action_challenge_or_block') {
    // If no one challenged or blocked within 10s, action succeeds!
    applyActionEffect(action);
  } else if (stage === 'block_challenge') {
    // If no one challenged the block within 10s, block holds! Action is negated.
    showToast("Block Unchallenged", `Block held! Action was prevented.`, "🛡️");
    finishActionTurn();
  }
}

// Autonomous Bot Reaction Evaluation (slower paced to let human think)
function evaluateBotReactions(stage) {
  if (isP2PClient()) return;
  const action = coupState.pendingAction;
  const livingBots = coupState.players.filter(p => p.isBot && !isPlayerDead(p) && p.id !== action.actorIdx);

  // Slower paced thinking timer (2.2s) so player can observe and react first!
  setTimeout(() => {
    if (!coupState.pendingAction || coupState.reactionState?.stage !== stage) return;

    if (stage === 'action_challenge_or_block') {
      // 1. Check if any bot wants to challenge the action
      for (const bot of livingBots) {
        if (action.canBeChallenged && botDecidesToChallenge(bot, action.claimedRole)) {
          bot.currentReaction = { text: '⚔️ CHALLENGE!', bg: '#dc2626', border: '#ef4444' };
          renderTableLayout();
          clearReactionTimer();
          document.getElementById('reactionBanner').style.display = 'none';
          syncCoupState();

          triggerChallengeSplash(`CHALLENGE DECLARED!`, `${bot.name} called ${coupState.players[action.actorIdx].name}'s bluff!`, '⚔️', false);

          setTimeout(() => {
            resolveChallenge(bot.id, action.actorIdx, action.claimedRole, () => {
              finishActionTurn();
            }, () => {
              applyActionEffect(action);
            });
          }, 1500);
          return;
        }
      }

      // 2. Check if a valid bot wants to BLOCK the action
      for (const bot of livingBots) {
        if (action.canBeBlocked) {
          const blockRole = botDecidesToBlock(bot, action);
          if (blockRole) {
            bot.currentReaction = { text: `🛡️ ${blockRole.name}`, bg: '#7c3aed', border: '#a855f7' };
            renderTableLayout();
            declareBlock(bot.id, blockRole);
            return;
          }
        }
      }

      // If bots passed, mark with green ALLOW tags
      livingBots.forEach(b => {
        b.currentReaction = { text: '✓ ALLOW', bg: '#065f46', border: '#10b981' };
      });
      renderTableLayout();
      syncCoupState();

      // Immediate continuation if all living humans have allowed:
      const pendingHumans = coupState.players.filter(h => !h.isBot && !isPlayerDead(h) && h.id !== action.actorIdx && !h.currentReaction);

      if (pendingHumans.length === 0) {
        clearReactionTimer();
        document.getElementById('reactionBanner').style.display = 'none';
        syncCoupState();
        setTimeout(() => {
          if (coupState.pendingAction) {
            applyActionEffect(action);
          }
        }, 500);
      } else {
        syncCoupState();
      }

    } else if (stage === 'block_challenge') {
      // Check if any bot challenges the blocker
      for (const bot of livingBots) {
        if (bot.id !== action.blockedBy && botDecidesToChallenge(bot, action.blockRole)) {
          bot.currentReaction = { text: '⚔️ CHALLENGE!', bg: '#dc2626', border: '#ef4444' };
          renderTableLayout();
          clearReactionTimer();
          document.getElementById('reactionBanner').style.display = 'none';
          syncCoupState();

          triggerChallengeSplash(`BLOCK CHALLENGED!`, `${bot.name} challenged ${coupState.players[action.blockedBy].name}'s ${action.blockRole.name}!`, '⚔️', false);

          setTimeout(() => {
            resolveChallenge(bot.id, action.blockedBy, action.blockRole, () => {
              applyActionEffect(action);
            }, () => {
              finishActionTurn();
            });
          }, 1500);
          return;
        }
      }

      // If bots passed on block
      livingBots.forEach(b => {
        if (b.id !== action.blockedBy) {
          b.currentReaction = { text: '✓ ALLOW', bg: '#065f46', border: '#10b981' };
        }
      });
      renderTableLayout();
      syncCoupState();

      // Immediate continuation if all living humans have allowed the block
      const pendingHumans = coupState.players.filter(h => !h.isBot && !isPlayerDead(h) && h.id !== action.blockedBy && !h.currentReaction);

      if (pendingHumans.length === 0) {
        clearReactionTimer();
        document.getElementById('reactionBanner').style.display = 'none';
        syncCoupState();
        setTimeout(() => {
          showToast("Block Unchallenged", `Block held! Action was prevented.`, "🛡️");
          finishActionTurn();
        }, 500);
      } else {
        syncCoupState();
      }
    }
  }, 2400); // 2.4s thinking delay gives human plenty of time to read and challenge!
}

// Bot Challenge Heuristic (Probabilistic)
function botDecidesToChallenge(bot, claimedRole) {
  if (!claimedRole) return false;
  // Count how many copies of this role the bot itself holds
  const myCopies = bot.cards.filter(c => c.key === claimedRole.key).length;
  // If bot holds 2 copies or 3 copies, chance of opponent holding one is near zero!
  if (myCopies >= 2) return Math.random() < 0.85;
  if (myCopies === 1) return Math.random() < 0.22;
  // Small random skeptic bluff-call
  return Math.random() < 0.08;
}

// Bot Block Decision Heuristic (Strict targeting rules enforcement)
function botDecidesToBlock(bot, action) {
  // Foreign Aid block: ANY living player can claim Duke
  if (action.actionType === 'foreign_aid') {
    const hasDuke = bot.cards.some(c => c.isAlive && c.key === 'duke');
    if (hasDuke || Math.random() < 0.35) return ROLES.DUKE;
  }

  // Steal block: ONLY the victim being stolen from can block! (Can claim Captain or Ambassador)
  if (action.actionType === 'steal') {
    if (action.targetIdx !== bot.id) return null; // Non-targets CANNOT block stealing!

    const hasCaptain = bot.cards.some(c => c.isAlive && c.key === 'captain');
    const hasAmbassador = bot.cards.some(c => c.isAlive && c.key === 'ambassador');

    if (hasCaptain) return ROLES.CAPTAIN;
    if (hasAmbassador) return ROLES.AMBASSADOR;
    // Bluff block with 50% probability
    if (Math.random() < 0.5) return (Math.random() < 0.5 ? ROLES.CAPTAIN : ROLES.AMBASSADOR);
  }

  // Assassination block: ONLY the victim being assassinated can block! (Can claim Contessa)
  if (action.actionType === 'assassinate') {
    if (action.targetIdx !== bot.id) return null; // Non-targets CANNOT block assassination!

    const hasContessa = bot.cards.some(c => c.isAlive && c.key === 'contessa');
    if (hasContessa) return ROLES.CONTESSA;
    if (Math.random() < 0.75) return ROLES.CONTESSA; // Desperate bluff to survive!
  }

  return null;
}

// Declare a Block
function declareBlock(blockerIdx, blockRole) {
  playSound('alert');
  const action = coupState.pendingAction;
  action.blockedBy = blockerIdx;
  action.blockRole = blockRole;

  const blocker = coupState.players[blockerIdx];
  showToast("SHIELD DECLARED!", `${blocker.name} claims ${blockRole.name} to BLOCK the action!`, "🛡️");
  setCenterPrompt(`🛡️ <strong>${blocker.name}</strong> declared block claiming <strong>${blockRole.name}</strong>! Anyone challenge?`);

  spawnShieldVFX(blockerIdx);

  // Transition to Block Challenge window
  startReactionPhase('block_challenge');
}

// Resolve a Challenge (challenger vs claimant)
function resolveChallenge(challengerIdx, claimantIdx, claimedRole, onLieSuccess, onTruthSuccess) {
  const challenger = coupState.players[challengerIdx];
  const claimant = coupState.players[claimantIdx];

  playSound('alert');
  showToast("⚔️ CHALLENGE!", `${challenger.name} challenged ${claimant.name}'s claim of ${claimedRole.name}!`, "⚔️");
  setCenterPrompt(`⚔️ <strong>${challenger.name}</strong> CHALLENGED <strong>${claimant.name}</strong>'s ${claimedRole.name}!`);

  const hasRealCard = claimant.cards.some(c => c.isAlive && c.key === claimedRole.key);

  setTimeout(() => {
    if (hasRealCard) {
      // CLAIMANT WAS TELLING THE TRUTH!
      triggerChallengeSplash(`TRUTH PROVEN!`, `${claimant.name} revealed a REAL ${claimedRole.name}!\n${challenger.name} loses influence!`, '✨', true);
      showToast("TRUTH PROVED!", `${claimant.name} revealed a real ${claimedRole.name}! ${challenger.name} loses influence!`, "✨");

      // Swap claimant card for fresh one from deck
      const realIdx = claimant.cards.findIndex(c => c.isAlive && c.key === claimedRole.key);
      const returned = claimant.cards[realIdx];
      coupState.deck.push(returned);
      coupState.deck = shuffleDeck(coupState.deck);
      claimant.cards[realIdx] = { ...coupState.deck.pop(), isAlive: true };

      renderMyHand();

      // Challenger loses an influence card!
      triggerCardLoss(challengerIdx, () => {
        onTruthSuccess();
      });
    } else {
      // CLAIMANT WAS BLUFFING / LYING!
      triggerChallengeSplash(`BLUFF CAUGHT!`, `${claimant.name} lied about holding ${claimedRole.name}!\n${claimant.name} loses influence!`, '💥', false);
      showToast("BLUFF CAUGHT!", `${claimant.name} was CAUGHT LYING! They lose influence!`, "💥");

      // Claimant loses an influence card!
      triggerCardLoss(claimantIdx, () => {
        onLieSuccess();
      });
    }
  }, 1200);
}

// Apply Action Effect once permitted
function applyActionEffect(action) {
  const actor = coupState.players[action.actorIdx];

  if (action.actionType === 'foreign_aid') {
    actor.coins += 2;
    coupState.treasury -= 2;
    playSound('coin');
    spawnCoinsVFX(action.actorIdx, 2);
    showToast("Foreign Aid Granted", `${actor.name} received 2 coins.`, "💰");
    finishActionTurn();
  } else if (action.actionType === 'tax') {
    actor.coins += 3;
    coupState.treasury -= 3;
    playSound('coin');
    spawnCoinsVFX(action.actorIdx, 3);
    showToast("Tax Collected", `${actor.name} collected 3 Duke coins.`, "👑");
    finishActionTurn();
  } else if (action.actionType === 'steal') {
    const target = coupState.players[action.targetIdx];
    const stolen = Math.min(2, target.coins);
    target.coins -= stolen;
    actor.coins += stolen;
    playSound('coin');
    spawnCoinsVFX(action.actorIdx, stolen);
    showToast("Coins Stolen", `${actor.name} stole ${stolen} coins from ${target.name}!`, "📜");
    finishActionTurn();
  } else if (action.actionType === 'assassinate') {
    const target = coupState.players[action.targetIdx];
    playSound('slash');
    spawnAttackVFX(action.actorIdx, action.targetIdx, '#f87171');
    showToast("Assassination Successful!", `${target.name}'s influence was eliminated by ${actor.name}!`, "🗡️");
    triggerCardLoss(action.targetIdx, () => {
      finishActionTurn();
    });
  } else if (action.actionType === 'exchange') {
    if (actor.isBot) {
      // Bot ambassador: randomly swaps with court deck
      const bot = actor;
      const drawn = [coupState.deck.pop(), coupState.deck.pop()];
      const pool = [...bot.cards.filter(c => c.isAlive), ...drawn];
      // Keep best cards
      const kept = pool.slice(0, bot.cards.filter(c => c.isAlive).length);
      const returned = pool.slice(bot.cards.filter(c => c.isAlive).length);
      returned.forEach(c => coupState.deck.push(c));
      coupState.deck = shuffleDeck(coupState.deck);

      let aliveIdx = 0;
      bot.cards.forEach((c, idx) => {
        if (c.isAlive) {
          bot.cards[idx] = { ...kept[aliveIdx++], isAlive: true };
        }
      });
      showToast("Ambassador Exchange", `${bot.name} exchanged influence cards with the court deck.`, "🔍");
      finishActionTurn();
    } else {
      // Human ambassador (host or remote guest): host deals 2 cards, the player keeps theirs.
      startExchangeFor(actor.id);
    }
  }
}

// Host: deal 2 cards for a human ambassador exchange and wait for their choice.
function startExchangeFor(playerIdx) {
  const p = coupState.players[playerIdx];
  const livingCards = p.cards.filter(c => c.isAlive);
  const drawn = [coupState.deck.pop(), coupState.deck.pop()];
  coupState.awaitingExchange = { playerIdx, drawn: drawn.map(c => ({ ...c })), keepCount: livingCards.length };
  if (!isP2PClient() && playerIdx === coupState.myPlayerIdx) {
    openAmbassadorModal();
  }
  syncCoupState();
}

// Host: apply the kept card ids chosen by the exchanging player.
function applyExchangeKeep(playerIdx, keptIds) {
  const ax = coupState.awaitingExchange;
  if (!ax || ax.playerIdx !== playerIdx) return;
  const p = coupState.players[playerIdx];
  const livingCards = p.cards.filter(c => c.isAlive);
  const allPool = [...livingCards, ...ax.drawn];
  const kept = [];
  (keptIds || []).forEach(id => {
    const card = allPool.find(c => c.id === id && !kept.includes(c));
    if (card && kept.length < livingCards.length) kept.push(card);
  });
  allPool.forEach(c => {
    if (kept.length < livingCards.length && !kept.includes(c)) kept.push(c);
  });
  allPool.forEach(c => { if (!kept.includes(c)) coupState.deck.push(c); });
  coupState.deck = shuffleDeck(coupState.deck);
  let k = 0;
  p.cards.forEach((c, idx) => {
    if (c.isAlive) p.cards[idx] = { ...kept[k++], isAlive: true };
  });
  coupState.awaitingExchange = null;
  const modal = document.getElementById('exchangeModal');
  if (modal) modal.style.display = 'none';
  if (!isP2PClient()) renderMyHand();
  showToast("Exchange Complete", "Cards swapped with the court deck.", "🔍");
  syncCoupState();
  finishActionTurn();
}

// Trigger Loss of 1 Influence Card
function triggerCardLoss(playerIdx, callback) {
  const p = coupState.players[playerIdx];
  const livingCards = p.cards.filter(c => c.isAlive);

  if (livingCards.length === 0) {
    if (callback) callback();
    return;
  }

  // Only the host (or solo) resolves card loss
  if (isP2PClient()) return;

  // If only 1 living card, auto-eliminate it
  if (livingCards.length === 1) {
    livingCards[0].isAlive = false;
    onCardEliminated(playerIdx, livingCards[0], callback);
    return;
  }

  if (playerIdx === coupState.myPlayerIdx) {
    // Local human gets the choice modal
    openCardLossModal(callback);
  } else if (!p.isBot) {
    // Remote human: publish the prompt and wait for their pick
    pendingCardLoss = { playerIdx, callback };
    coupState.awaitingCardLoss = { playerIdx };
    syncCoupState();
  } else {
    // Bot selects a card to lose (sacrifices duplicate or lower value)
    livingCards[0].isAlive = false;
    onCardEliminated(playerIdx, livingCards[0], callback);
  }
}

// Host: apply a remote human's card loss pick.
function hostApplyCardLossChoice(playerIdx, cardIdx) {
  if (!pendingCardLoss || pendingCardLoss.playerIdx !== playerIdx) return;
  const p = coupState.players[playerIdx];
  const card = p && p.cards[cardIdx];
  if (!card || !card.isAlive) return;
  const cb = pendingCardLoss.callback;
  pendingCardLoss = null;
  coupState.awaitingCardLoss = null;
  card.isAlive = false;
  onCardEliminated(playerIdx, card, cb);
}

function onCardEliminated(playerIdx, deadCard, callback) {
  const p = coupState.players[playerIdx];
  playSound('slash');
  showToast("INFLUENCE LOST!", `${p.name} lost their ${deadCard.name}!`, "☠️");

  if (isPlayerDead(p)) {
    showToast("PLAYER ELIMINATED!", `☠️ ${p.name} has been completely eliminated from the syndicate!`, "🩸");
  }

  renderTableLayout();
  renderMyHand();
  checkVictory();
  syncCoupState();

  if (callback) setTimeout(callback, 800);
}

// Finish Current Turn & Pass to Next Living Player
function finishActionTurn() {
  if (isP2PClient()) return;
  clearReactionTimer();
  document.getElementById('reactionBanner').style.display = 'none';
  coupState.pendingAction = null;
  coupState.reactionState = null;

  renderTableLayout();
  renderMyHand();

  if (checkVictory()) return;

  // Next active turn
  do {
    coupState.currentTurn = (coupState.currentTurn + 1) % coupState.players.length;
  } while (isPlayerDead(coupState.players[coupState.currentTurn]));

  renderTableLayout();
  updateCommandControls();

  const nextP = coupState.players[coupState.currentTurn];
  setCenterPrompt(`It is <strong>${nextP.name}</strong>'s turn.`);
  syncCoupState();

  if (nextP.isBot && !isP2PClient()) {
    // Slower, deliberate pacing for AI turns (2.2s) with current turn highlight
    setTimeout(handleBotTurn, 2200);
  }
}

// Autonomous Bot Turn Decision Making
function handleBotTurn() {
  if (isP2PClient()) return;
  if (coupState.winner || coupState.pendingAction) return;
  const botIdx = coupState.currentTurn;
  const bot = coupState.players[botIdx];
  if (isPlayerDead(bot)) return;

  const opponents = getActiveOpponents(botIdx);
  if (opponents.length === 0) return;

  // Sort opponents by coin threat (target wealthiest rival)
  opponents.sort((a, b) => b.coins - a.coins);
  const primeTarget = opponents[0].id;

  // 1. Mandatory Coup on 10+ coins
  if (bot.coins >= 10) {
    executeActionPrompt(botIdx, 'coup', primeTarget);
    return;
  }

  // 2. Launch Coup on 7+ coins (65% chance)
  if (bot.coins >= 7 && Math.random() < 0.65) {
    executeActionPrompt(botIdx, 'coup', primeTarget);
    return;
  }

  // 3. Assassinate on 3+ coins
  if (bot.coins >= 3 && (bot.cards.some(c => c.isAlive && c.key === 'assassin') || Math.random() < 0.35)) {
    executeActionPrompt(botIdx, 'assassinate', primeTarget);
    return;
  }

  // 4. Steal (Captain)
  if (bot.cards.some(c => c.isAlive && c.key === 'captain') || Math.random() < 0.3) {
    executeActionPrompt(botIdx, 'steal', primeTarget);
    return;
  }

  // 5. Duke Tax (+3)
  if (bot.cards.some(c => c.isAlive && c.key === 'duke') || Math.random() < 0.4) {
    executeActionPrompt(botIdx, 'tax');
    return;
  }

  // 6. Foreign Aid
  if (Math.random() < 0.5) {
    executeActionPrompt(botIdx, 'foreign_aid');
    return;
  }

  // Fallback: Safe Income
  executeActionPrompt(botIdx, 'income');
}

// Draw the victory modal for the given winner
function showCoupVictory(winnerIdx) {
  const winner = coupState.players[winnerIdx];
  if (!winner) return;
  const modal = document.getElementById('victoryModal');
  document.getElementById('victoryWinnerTitle').textContent = `${winner.name} Reigns Supreme!`;
  document.getElementById('victoryWinnerSubtitle').textContent = `With unmatched cunning and deception, ${winner.name} eliminated all other syndicate agents!`;
  modal.style.display = 'flex';
  spawnVictoryConfetti();
}

// Check Victory Condition (Last player alive)
function checkVictory() {
  if (isP2PClient()) return false;
  const living = coupState.players.filter(p => !isPlayerDead(p));
  if (living.length === 1) {
    coupState.winner = living[0].id;
    const winner = living[0];
    showToast("👑 SYNDICATE WON!", `${winner.name} eliminated all rivals and seized total control of the syndicate!`, "🏆");
    syncCoupState();
    showCoupVictory(winner.id);
    return true;
  }
  return false;
}

// Ambassador Modal Logic (reads the 2 dealt cards from state.awaitingExchange)
function openAmbassadorModal() {
  const ax = coupState.awaitingExchange;
  if (!ax) return;
  const modal = document.getElementById('exchangeModal');
  const container = document.getElementById('exchangeCardsContainer');
  const btn = document.getElementById('confirmExchangeBtn');
  container.innerHTML = '';

  const me = coupState.players[coupState.myPlayerIdx];
  const livingCards = me.cards.filter(c => c.isAlive);
  const neededKeepCount = ax.keepCount || livingCards.length;
  document.getElementById('keepCountLabel').textContent = neededKeepCount;

  const drawn = ax.drawn || [];
  const allPool = [...livingCards, ...drawn];
  const selectedCards = [];
  btn.disabled = true;

  allPool.forEach((card, idx) => {
    const cardEl = document.createElement('div');
    cardEl.className = `character-card ${card.cardClass}`;
    cardEl.style.cursor = 'pointer';
    cardEl.innerHTML = `
      <div style="font-size:0.75rem; font-weight:800; color:#fbbf24;">SELECT TO KEEP</div>
      <div class="card-portrait">${card.icon}</div>
      <div class="card-title">${card.name}</div>
    `;

    cardEl.addEventListener('click', () => {
      const foundIdx = selectedCards.indexOf(card);
      if (foundIdx >= 0) {
        selectedCards.splice(foundIdx, 1);
        cardEl.style.transform = 'none';
        cardEl.style.borderColor = 'rgba(255,255,255,0.15)';
      } else {
        if (selectedCards.length < neededKeepCount) {
          selectedCards.push(card);
          cardEl.style.transform = 'translateY(-10px)';
          cardEl.style.borderColor = '#34d399';
        }
      }
      btn.disabled = (selectedCards.length !== neededKeepCount);
    });

    container.appendChild(cardEl);
  });

  btn.onclick = () => {
    const keptIds = selectedCards.map(c => c.id);
    modal.style.display = 'none';
    if (isP2PClient()) {
      sendCoupIntent({ kind: 'exchangeKeep', ids: keptIds });
      return;
    }
    applyExchangeKeep(coupState.myPlayerIdx, keptIds);
  };

  modal.style.display = 'flex';
}

// Card Loss Modal for Human Player
function openCardLossModal(callback) {
  const modal = document.getElementById('cardLossModal');
  const container = document.getElementById('lossCardsContainer');
  container.innerHTML = '';

  const me = coupState.players[coupState.myPlayerIdx];
  me.cards.forEach((card, idx) => {
    if (!card.isAlive) return;

    const cardEl = document.createElement('div');
    cardEl.className = `character-card ${card.cardClass}`;
    cardEl.style.cursor = 'pointer';
    cardEl.innerHTML = `
      <div style="font-size:0.75rem; font-weight:800; color:#ef4444;">CLICK TO SACRIFICE</div>
      <div class="card-portrait">${card.icon}</div>
      <div class="card-title">${card.name}</div>
    `;

    cardEl.addEventListener('click', () => {
      modal.style.display = 'none';
      if (isP2PClient()) {
        sendCoupIntent({ kind: 'loseCard', cardIdx: idx });
        return;
      }
      card.isAlive = false;
      onCardEliminated(coupState.myPlayerIdx, card, callback);
    });

    container.appendChild(cardEl);
  });

  modal.style.display = 'flex';
}

// Helper Target Picker
function openTargetPicker(title, onSelect) {
  const modal = document.getElementById('targetPickerModal');
  const container = document.getElementById('targetPickerButtons');
  document.getElementById('targetModalTitle').textContent = title;
  container.innerHTML = '';

  const opponents = getActiveOpponents(coupState.myPlayerIdx);
  opponents.forEach(p => {
    const btn = document.createElement('button');
    btn.className = 'target-player-btn';
    btn.innerHTML = `
      <div>${p.name}</div>
      <div style="font-size:0.75rem; color:#fbbf24;">🪙 ${p.coins} Coins</div>
    `;
    btn.addEventListener('click', () => {
      modal.style.display = 'none';
      onSelect(p.id);
    });
    container.appendChild(btn);
  });

  document.getElementById('closeTargetPickerBtn').onclick = () => {
    modal.style.display = 'none';
  };

  modal.style.display = 'flex';
}

function setCenterPrompt(html) {
  document.getElementById('centerActionPrompt').innerHTML = html;
}

// UI Event Listeners
function setupUIEventListeners() {
  document.getElementById('actIncome').addEventListener('click', () => doCoupAction('income'));
  document.getElementById('actForeignAid').addEventListener('click', () => doCoupAction('foreign_aid'));
  document.getElementById('actTax').addEventListener('click', () => doCoupAction('tax'));
  document.getElementById('actExchange').addEventListener('click', () => doCoupAction('exchange'));

  document.getElementById('actSteal').addEventListener('click', () => {
    openTargetPicker("Select Player to Steal 2 Coins From", (targetId) => {
      doCoupAction('steal', targetId);
    });
  });

  document.getElementById('actAssassinate').addEventListener('click', () => {
    openTargetPicker("Select Target for Assassination (Pay 3c)", (targetId) => {
      doCoupAction('assassinate', targetId);
    });
  });

  document.getElementById('actCoup').addEventListener('click', () => {
    openTargetPicker("Launch Unblockable Coup (Pay 7c)", (targetId) => {
      doCoupAction('coup', targetId);
    });
  });

  // Challenge / Block Buttons
  document.getElementById('btnChallenge').addEventListener('click', () => {
    clearReactionTimer();
    document.getElementById('reactionBanner').style.display = 'none';
    if (!coupState.pendingAction) return;
    if (isP2PClient()) { sendCoupIntent({ kind: 'challenge' }); return; }
    hostHandleChallenge(coupState.myPlayerIdx);
  });

  // Block Button Listeners with specific role declarations
  const setupBlockBtn = (btnId, role) => {
    const btn = document.getElementById(btnId);
    if (!btn) return;
    btn.addEventListener('click', () => {
      clearReactionTimer();
      document.getElementById('reactionBanner').style.display = 'none';
      if (!coupState.pendingAction) return;
      if (isP2PClient()) { sendCoupIntent({ kind: 'block', roleKey: role.key }); return; }
      const p = coupState.players[coupState.myPlayerIdx];
      p.currentReaction = { text: `🛡️ ${role.name}`, bg: '#7c3aed', border: '#a855f7' };
      declareBlock(coupState.myPlayerIdx, role);
    });
  };

  setupBlockBtn('btnBlockCaptain', ROLES.CAPTAIN);
  setupBlockBtn('btnBlockAmbassador', ROLES.AMBASSADOR);
  setupBlockBtn('btnBlockContessa', ROLES.CONTESSA);
  setupBlockBtn('btnBlockDuke', ROLES.DUKE);

  document.getElementById('btnPass').addEventListener('click', () => {
    clearReactionTimer();
    document.getElementById('reactionBanner').style.display = 'none';
    if (!coupState.pendingAction) return;
    if (isP2PClient()) { sendCoupIntent({ kind: 'pass' }); return; }
    hostHandlePass(coupState.myPlayerIdx);
  });

  // Modals & Navigation
  document.getElementById('openRulesBtn').onclick = () => document.getElementById('rulesModal').style.display = 'flex';
  document.getElementById('closeRulesBtn').onclick = () => document.getElementById('rulesModal').style.display = 'none';
  document.getElementById('openLobbyBtn').onclick = () => {
    document.getElementById('lobbyModal').style.display = 'flex';
    document.getElementById('hostRoomBtn').style.display = '';
    const waitArea = document.getElementById('hostWaitingArea');
    if (waitArea) waitArea.style.display = 'none';
  };
  document.getElementById('closeLobbyBtn').onclick = () => {
    document.getElementById('lobbyModal').style.display = 'none';
    if (!coupState.hasMatch) {
      startMatch(6, 1);
      showToast("Syndicate Deployed", "Table set with You + 5 Tactical Bots!", "🤖");
    }
  };
  document.getElementById('rematchBtn').onclick = () => {
    document.getElementById('victoryModal').style.display = 'none';
    startMatch(coupState.players.length, 1);
  };

  setupLobbyEvents();
}

// ---------------------------------------------------------------------------
// Host-side reaction handlers (shared by local host and guest intents)
// ---------------------------------------------------------------------------
function hostHandleChallenge(playerIdx) {
  const action = coupState.pendingAction;
  const rs = coupState.reactionState;
  if (!action || !rs) return;
  const p = coupState.players[playerIdx];
  if (!p || isPlayerDead(p)) return;
  const stage = rs.stage;
  if (stage === 'action_challenge_or_block') {
    if (action.actorIdx === playerIdx || !action.canBeChallenged || !action.claimedRole) return;
    p.currentReaction = { text: '⚔️ CHALLENGE!', bg: '#dc2626', border: '#ef4444' };
    renderTableLayout();
    clearReactionTimer();
    document.getElementById('reactionBanner').style.display = 'none';
    syncCoupState();
    resolveChallenge(playerIdx, action.actorIdx, action.claimedRole, () => {
      finishActionTurn();
    }, () => {
      applyActionEffect(action);
    });
  } else if (stage === 'block_challenge') {
    if (action.blockedBy === playerIdx || !action.blockRole) return;
    p.currentReaction = { text: '⚔️ CHALLENGE!', bg: '#dc2626', border: '#ef4444' };
    renderTableLayout();
    clearReactionTimer();
    document.getElementById('reactionBanner').style.display = 'none';
    syncCoupState();
    resolveChallenge(playerIdx, action.blockedBy, action.blockRole, () => {
      applyActionEffect(action);
    }, () => {
      finishActionTurn();
    });
  }
}

function hostHandleBlock(playerIdx, roleKey) {
  const action = coupState.pendingAction;
  const rs = coupState.reactionState;
  if (!action || !rs || rs.stage !== 'action_challenge_or_block') return;
  const role = Object.values(ROLES).find(r => r.key === roleKey);
  if (!role) return;
  const p = coupState.players[playerIdx];
  if (!p || isPlayerDead(p) || action.actorIdx === playerIdx) return;
  if (action.actionType === 'steal') {
    if (action.targetIdx !== playerIdx || (role.key !== 'captain' && role.key !== 'ambassador')) return;
  } else if (action.actionType === 'assassinate') {
    if (action.targetIdx !== playerIdx || role.key !== 'contessa') return;
  } else if (action.actionType === 'foreign_aid') {
    if (role.key !== 'duke') return;
  } else {
    return;
  }
  p.currentReaction = { text: `🛡️ ${role.name}`, bg: '#7c3aed', border: '#a855f7' };
  clearReactionTimer();
  document.getElementById('reactionBanner').style.display = 'none';
  declareBlock(playerIdx, role);
}

function hostHandlePass(playerIdx) {
  const action = coupState.pendingAction;
  const rs = coupState.reactionState;
  if (!action || !rs) return;
  const p = coupState.players[playerIdx];
  if (!p) return;
  p.currentReaction = { text: '✓ ALLOW', bg: '#065f46', border: '#10b981' };
  renderTableLayout();

  const stage = rs.stage;
  const closedBy = stage === 'action_challenge_or_block' ? action.actorIdx : action.blockedBy;
  const pendingHumans = coupState.players.filter(h => !h.isBot && !isPlayerDead(h) && h.id !== closedBy && !h.currentReaction);
  const livingBots = coupState.players.filter(b => b.isBot && !isPlayerDead(b) && b.id !== closedBy);
  const allBotsAllowed = livingBots.every(b => b.currentReaction && b.currentReaction.text === '✓ ALLOW');

  if (pendingHumans.length === 0 && allBotsAllowed) {
    clearReactionTimer();
    document.getElementById('reactionBanner').style.display = 'none';
    if (stage === 'action_challenge_or_block') {
      showToast("All Players Allowed", "No challenges declared. Action executing immediately!", "✓");
      applyActionEffect(action);
    } else {
      showToast("Block Allowed", "Block held uncontested! Action prevented.", "🛡️");
      finishActionTurn();
    }
  } else {
    syncCoupState();
  }
}

function setupLobbyEvents() {
  const tabBots = document.getElementById('tabBots');
  const tabCreate = document.getElementById('tabCreate');
  const tabJoin = document.getElementById('tabJoin');
  const viewBots = document.getElementById('viewBots');
  const viewCreate = document.getElementById('viewCreate');
  const viewJoin = document.getElementById('viewJoin');

  function switchTab(t) {
    [tabBots, tabCreate, tabJoin].forEach(b => b.classList.remove('active'));
    viewBots.style.display = 'none';
    viewCreate.style.display = 'none';
    viewJoin.style.display = 'none';

    if (t === 'bots') {
      tabBots.classList.add('active');
      viewBots.style.display = 'block';
    } else if (t === 'create') {
      tabCreate.classList.add('active');
      viewCreate.style.display = 'block';
    } else {
      tabJoin.classList.add('active');
      viewJoin.style.display = 'block';
    }
  }

  tabBots.onclick = () => switchTab('bots');
  tabCreate.onclick = () => switchTab('create');
  tabJoin.onclick = () => switchTab('join');

  document.getElementById('startSoloBotsBtn').onclick = () => {
    const totalCount = parseInt(document.getElementById('botCountSelect').value, 10);
    document.getElementById('lobbyModal').style.display = 'none';
    startMatch(totalCount, 1);
    showToast("Syndicate Deployed", `Table set with You + ${totalCount - 1} Tactical Bots!`, "🤖");
  };

  document.getElementById('hostRoomBtn').onclick = () => {
    const totalCount = parseInt(document.getElementById('totalSeatsSelect').value, 10);
    const humanCount = parseInt(document.getElementById('humanCountSelect').value, 10);
    const roomCode = document.getElementById('roomNameInput').value.trim();

    coupState.mode = 'p2p';
    coupState.myPlayerIdx = 0;
    initMultiP2P(totalCount);
    const hostNick = document.getElementById('nicknameInput').value.trim() || 'Agent-1';
    peerEngine.myName = hostNick;
    const code = peerEngine.initHost(roomCode);

    document.getElementById('hostRoomBtn').style.display = 'none';
    document.getElementById('hostWaitingArea').style.display = 'block';
    const shareInput = document.getElementById('shareLinkInput');
    shareInput.value = `${window.location.origin}${window.location.pathname}?room=${code}`;
    // Bring the Start button into view on small screens
    setTimeout(() => {
      const waitArea = document.getElementById('hostWaitingArea');
      if (waitArea && waitArea.scrollIntoView) waitArea.scrollIntoView({ block: 'nearest' });
    }, 50);
  };

  document.getElementById('startMultiplayerMatchBtn').onclick = () => {
    document.getElementById('lobbyModal').style.display = 'none';
    const totalCount = parseInt(document.getElementById('totalSeatsSelect').value, 10);
    const hostNick = document.getElementById('nicknameInput').value.trim() || 'Agent-1';
    if (peerEngine) peerEngine.myName = hostNick;
    // Real connected guests take their slots; empty seats become bots.
    const slots = [0];
    if (peerEngine) {
      peerEngine.clientConns.forEach(c => { if (c.playerIndex < totalCount) slots.push(c.playerIndex); });
    }
    coupState.mode = 'p2p';
    coupState.myPlayerIdx = 0;
    startMatch(totalCount, slots.length, slots);
    syncCoupState();
  };

  document.getElementById('connectRoomBtn').onclick = () => {
    const nick = document.getElementById('nicknameInput').value.trim() || 'Agent-2';
    const code = document.getElementById('joinRoomCodeInput').value.trim();
    if (!code) {
      alert("Please enter target room code!");
      return;
    }
    coupState.mode = 'p2p';
    initMultiP2P(6);
    peerEngine.initJoin(code, nick);
  };
}

function initMultiP2P(maxPlayers = 6) {
  if (peerEngine) peerEngine.destroy();

  const lobbyModal = document.getElementById('lobbyModal');

  peerEngine = new MultiPeerEngine({
    gamePrefix: 'coup',
    maxPlayers: maxPlayers,
    onStatus: (status) => {
      const el = document.getElementById('joinStatusText');
      if (el) el.textContent = status;
      const countEl = document.getElementById('waitingCountText');
      if (countEl && peerEngine.isHost) {
        countEl.textContent = `Connected: ${peerEngine.clientConns.length + 1} / ${maxPlayers} Players`;
      }
    },
    onPlayerJoined: (client) => {
      const countEl = document.getElementById('waitingCountText');
      if (countEl) countEl.textContent = `Connected: ${peerEngine.clientConns.length + 1} / ${maxPlayers} Players`;
      showToast("Agent Infiltrated", `${client.name} joined the syndicate table!`, "👋");
    },
    onData: (data, client) => {
      if (!data || !data.type) return;
      if (data.type === 'STATE_SYNC') {
        if (!peerEngine.isHost) applyCoupState(data.state);
        return;
      }
      if (data.type === 'INTENT') {
        if (peerEngine.isHost && client) handleCoupIntent(client.playerIndex, data.intent);
        return;
      }
      if (data.type === '_SYS_ASSIGN_SLOT') {
        coupState.myPlayerIdx = data.playerIndex;
        showToast("Role Assigned", `You joined as Agent #${data.playerIndex + 1}!`, "🎭");
        const statusEl = document.getElementById('joinStatusText');
        if (statusEl) {
          statusEl.textContent = `Connected as Agent #${data.playerIndex + 1} (${data.totalConnected}/${data.maxPlayers}). Waiting for host...`;
        }
      } else if (data.type === '_SYS_LOBBY_UPDATE') {
        const statusEl = document.getElementById('joinStatusText');
        if (statusEl) {
          statusEl.textContent = `Connected: ${data.totalConnected} / ${data.maxPlayers} Agents. Waiting for host...`;
        }
      }
    }
  });
}

// Guest: mirror the host's game state and refresh every panel.
function applyCoupState(state) {
  if (!state) return;
  const myIdx = peerEngine ? peerEngine.myPlayerIndex : (state.myPlayerIdx || 0);
  const firstSync = coupState.mode !== 'p2p';
  coupState = state;
  coupState.hasMatch = true;
  coupState.myPlayerIdx = myIdx;
  coupState.mode = 'p2p';

  const lobbyModal = document.getElementById('lobbyModal');
  if (lobbyModal) lobbyModal.style.display = 'none';
  if (firstSync) showToast("Syndicate Deployed", "Host launched the Coup match!", "🚀");

  renderTableLayout();
  renderMyHand();
  updateCommandControls();

  if (coupState.winner !== null && coupState.winner !== undefined) {
    const vm = document.getElementById('victoryModal');
    if (vm && vm.style.display !== 'flex') showCoupVictory(coupState.winner);
  }

  // Reaction banner (only if this guest may still react)
  const banner = document.getElementById('reactionBanner');
  if (coupState.pendingAction && coupState.reactionState && coupState.winner === null) {
    const me = coupState.players[myIdx];
    if (me && !isPlayerDead(me) && !me.currentReaction) {
      startReactionPhase(coupState.reactionState.stage);
    } else if (banner) {
      clearReactionTimer();
      banner.style.display = 'none';
    }
  } else if (banner) {
    clearReactionTimer();
    banner.style.display = 'none';
  }

  // Card loss prompt
  const lossModal = document.getElementById('cardLossModal');
  if (coupState.awaitingCardLoss && coupState.awaitingCardLoss.playerIdx === myIdx) {
    openCardLossModal(null);
  } else if (lossModal) {
    lossModal.style.display = 'none';
  }

  // Ambassador exchange prompt
  const exModal = document.getElementById('exchangeModal');
  if (coupState.awaitingExchange && coupState.awaitingExchange.playerIdx === myIdx) {
    if (exModal && exModal.style.display !== 'flex') openAmbassadorModal();
  } else if (exModal) {
    exModal.style.display = 'none';
  }
}

// Host: handle a request from a guest (identified by its player slot).
function handleCoupIntent(playerIdx, intent) {
  if (!intent) return;
  const p = coupState.players[playerIdx];
  if (!p) return;

  if (intent.kind === 'action') {
    if (coupState.winner !== null || coupState.pendingAction || coupState.awaitingCardLoss || coupState.awaitingExchange) return;
    if (coupState.currentTurn !== playerIdx || isPlayerDead(p)) return;
    const at = intent.actionType;
    if (!['income', 'foreign_aid', 'tax', 'exchange', 'steal', 'assassinate', 'coup'].includes(at)) return;
    let targetIdx = intent.targetIdx;
    if (at === 'steal' || at === 'assassinate' || at === 'coup') {
      const t = coupState.players[targetIdx];
      if (!t || t.id === playerIdx || isPlayerDead(t)) return;
    } else {
      targetIdx = null;
    }
    executeActionPrompt(playerIdx, at, targetIdx);
  } else if (intent.kind === 'challenge') {
    hostHandleChallenge(playerIdx);
  } else if (intent.kind === 'block') {
    hostHandleBlock(playerIdx, intent.roleKey);
  } else if (intent.kind === 'pass') {
    hostHandlePass(playerIdx);
  } else if (intent.kind === 'loseCard') {
    hostApplyCardLossChoice(playerIdx, intent.cardIdx);
  } else if (intent.kind === 'exchangeKeep') {
    if (coupState.awaitingExchange && coupState.awaitingExchange.playerIdx === playerIdx) {
      applyExchangeKeep(playerIdx, intent.ids || []);
    }
  }
}

// ==========================================
// VFX PARTICLE ENGINE (Sparks, Coins, Slashes)
// ==========================================

function startVfxLoop() {
  function loop() {
    vfxCtx.clearRect(0, 0, vfxCanvas.width, vfxCanvas.height);

    for (let i = activeParticles.length - 1; i >= 0; i--) {
      const p = activeParticles[i];
      p.life -= 0.016;
      if (p.life <= 0) {
        activeParticles.splice(i, 1);
        continue;
      }

      p.x += p.vx;
      p.y += p.vy;
      p.alpha = Math.max(0, p.life / p.maxLife);

      vfxCtx.save();
      vfxCtx.globalAlpha = p.alpha;
      vfxCtx.fillStyle = p.color;

      if (p.type === 'coin') {
        vfxCtx.beginPath();
        vfxCtx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        vfxCtx.fill();
      } else if (p.type === 'slash') {
        vfxCtx.strokeStyle = p.color;
        vfxCtx.lineWidth = p.size;
        vfxCtx.beginPath();
        vfxCtx.moveTo(p.x, p.y);
        vfxCtx.lineTo(p.x + p.vx * 3, p.y + p.vy * 3);
        vfxCtx.stroke();
      }

      vfxCtx.restore();
    }

    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
}

function getSeatCenter(playerIdx) {
  const seat = document.getElementById(`seat_${playerIdx}`);
  if (!seat) return { x: vfxCanvas.width / 2, y: vfxCanvas.height / 2 };
  const rect = seat.getBoundingClientRect();
  const canvasRect = vfxCanvas.getBoundingClientRect();
  return {
    x: rect.left - canvasRect.left + rect.width / 2,
    y: rect.top - canvasRect.top + rect.height / 2
  };
}

function spawnCoinsVFX(playerIdx, amount) {
  const pt = getSeatCenter(playerIdx);
  for (let i = 0; i < amount * 8; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 2 + Math.random() * 4;
    activeParticles.push({
      type: 'coin',
      x: pt.x,
      y: pt.y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 2,
      size: 4 + Math.random() * 3,
      color: '#facc15',
      life: 0.6 + Math.random() * 0.3,
      maxLife: 0.9
    });
  }
}

function spawnAttackVFX(fromIdx, toIdx, color = '#ef4444') {
  const p1 = getSeatCenter(fromIdx);
  const p2 = getSeatCenter(toIdx);

  for (let i = 0; i < 24; i++) {
    activeParticles.push({
      type: 'slash',
      x: p2.x + (Math.random() - 0.5) * 30,
      y: p2.y + (Math.random() - 0.5) * 30,
      vx: (Math.random() - 0.5) * 8,
      vy: (Math.random() - 0.5) * 8,
      size: 3 + Math.random() * 3,
      color: color,
      life: 0.5 + Math.random() * 0.4,
      maxLife: 0.9
    });
  }
}

function spawnShieldVFX(playerIdx) {
  const pt = getSeatCenter(playerIdx);
  for (let i = 0; i < 16; i++) {
    const angle = Math.random() * Math.PI * 2;
    activeParticles.push({
      type: 'coin',
      x: pt.x,
      y: pt.y,
      vx: Math.cos(angle) * 3,
      vy: Math.sin(angle) * 3,
      size: 3,
      color: '#a855f7',
      life: 0.5,
      maxLife: 0.5
    });
  }
}

function spawnVictoryConfetti() {
  const colors = ['#f59e0b', '#38bdf8', '#a855f7', '#ef4444', '#10b981'];
  for (let i = 0; i < 100; i++) {
    activeParticles.push({
      type: 'coin',
      x: vfxCanvas.width / 2,
      y: vfxCanvas.height / 2,
      vx: (Math.random() - 0.5) * 14,
      vy: (Math.random() - 0.5) * 14,
      size: 4 + Math.random() * 4,
      color: colors[Math.floor(Math.random() * colors.length)],
      life: 1.5 + Math.random() * 1.0,
      maxLife: 2.5
    });
  }
}

function showToast(title, desc, icon = 'ℹ️') {
  const container = document.getElementById('toastContainer');
  if (!container) return;

  // Do not pop notifications over the lobby modal
  const lobby = document.getElementById('lobbyModal');
  if (lobby && lobby.style.display !== 'none') return;

  // Keep max 2 toasts on mobile so screen doesn't clutter
  if (container.children.length >= 2) {
    const oldest = container.firstChild;
    oldest.remove();
  }

  const toast = document.createElement('div');
  toast.className = 'toast-box';
  toast.innerHTML = `
    <div style="font-size:1.2rem; flex-shrink:0;">${icon}</div>
    <div style="flex:1; min-width:0;">
      <div style="font-weight:800; font-size:0.85rem; line-height:1.2;">${title}</div>
      <div style="font-size:0.75rem; color:#94a3b8; line-height:1.3; margin-top:2px;">${desc}</div>
    </div>
  `;
  container.appendChild(toast);
  requestAnimationFrame(() => toast.classList.add('toast-show'));
  setTimeout(() => {
    toast.classList.remove('toast-show');
    setTimeout(() => toast.remove(), 300);
  }, 2400);
}

window.addEventListener('DOMContentLoaded', () => {
  initCoup();

  const params = new URLSearchParams(window.location.search);
  const room = params.get('room');
  if (room) {
    document.getElementById('lobbyModal').style.display = 'flex';
    document.getElementById('tabJoin').click();
    document.getElementById('joinRoomCodeInput').value = room;
  }
});
