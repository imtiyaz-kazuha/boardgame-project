/**
 * Stellar Dominion: 4X Galactic Empires — redesigned client
 * Cinematic Canvas 2D renderer with automatic quality scaling, turn-based 4X flow,
 * solo vs AI, and host-authoritative P2P multiplayer.
 *
 * Logic modules reused: hex-engine.js, rules.js, bot-ai.js (unchanged, tested).
 */

// ---------------------------------------------------------------------------
// 1. Constants and globals
// ---------------------------------------------------------------------------
const TAU = Math.PI * 2;
const HEX_SIZE = 46;
const hexEngine = new HexEngine(HEX_SIZE);
const SHIP_ORDER = ['scout', 'colony', 'frigate', 'cruiser', 'dreadnought'];

const $ = (id) => document.getElementById(id);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;

let canvas, ctx, viewportEl;
let dpr = 1;
let state = null;
let myIdx = 0;
let isP2P = false;
let amHost = true;
let peerEngine = null;
let botTimer = null;
let lastConfig = { factions: 4, mode: 'solo' };
let hostSeatCount = 4;

// Selection / camera
let selectedHex = null;
let selectedShipId = null;
let buildHex = null;
let camera = { x: 0, y: 0, zoom: 0.8 };
let fitZoom = 0.8;
let homeCam = { x: 0, y: 0, zoom: 0.8 };
let shakeUntil = 0;

// Visual feedback tracking
let prevFleetPos = new Map();
let prevColonies = new Map();
let shipAnims = new Map();
let particles = [];
let lastBattleCount = 0;
let fogCache = null;
let fogSig = '';
let mapCache = null;
let mapVersion = 0;
let skyCache = null;
let coreSprite = null;
let gameOverShown = false;
let reducedMotion = false;

// ---------------------------------------------------------------------------
// 2. Auto quality system
// ---------------------------------------------------------------------------
const QUALITY_LEVELS = {
  high: { dprCap: 2, ss: 2, stars: 260, nebula: 3, glow: true, particles: 90, fpsCap: 60, twinkle: true, coreSpin: true, trails: true },
  medium: { dprCap: 1.5, ss: 1.5, stars: 150, nebula: 2, glow: false, particles: 45, fpsCap: 45, twinkle: true, coreSpin: true, trails: true },
  low: { dprCap: 1, ss: 1, stars: 70, nebula: 0, glow: false, particles: 14, fpsCap: 30, twinkle: false, coreSpin: false, trails: false }
};
let QUALITY = Object.assign({ level: 'high' }, QUALITY_LEVELS.high);

function detectInitialQuality() {
  let level = 'high';
  const mem = navigator.deviceMemory || 8;
  const cores = navigator.hardwareConcurrency || 8;
  const coarse = window.matchMedia('(pointer: coarse)').matches;
  const smallScreen = Math.min(window.innerWidth, window.innerHeight) < 700;
  if (mem <= 2 || cores <= 2) level = 'low';
  else if ((coarse && smallScreen) || mem <= 4 || cores <= 4) level = 'medium';
  setQuality(level, true);
}

function setQuality(level, silent) {
  if (!QUALITY_LEVELS[level]) return;
  QUALITY = Object.assign({ level }, QUALITY_LEVELS[level]);
  document.body.classList.toggle('low-fx', level !== 'high');
  applyDpr();
  rebuildAllCaches();
  if (!silent) {
    const badge = $('qualityBadge');
    if (badge) {
      badge.textContent = `AUTO QUALITY: ${level.toUpperCase()}`;
      badge.classList.add('show');
      clearTimeout(badge._t);
      badge._t = setTimeout(() => badge.classList.remove('show'), 2600);
    }
  }
  showQualityOnce();
}

function showQualityOnce() {
  const badge = $('qualityBadge');
  if (!badge || badge.dataset.shown) return;
  badge.dataset.shown = '1';
  badge.textContent = `AUTO QUALITY: ${QUALITY.level.toUpperCase()}`;
  badge.classList.add('show');
  setTimeout(() => badge.classList.remove('show'), 3200);
}

function applyDpr() {
  dpr = Math.min(window.devicePixelRatio || 1, QUALITY.dprCap);
  if (!canvas) return;
  const W = viewportEl.clientWidth || window.innerWidth;
  const H = viewportEl.clientHeight || window.innerHeight;
  canvas.width = Math.max(1, Math.round(W * dpr));
  canvas.height = Math.max(1, Math.round(H * dpr));
}

// ---------------------------------------------------------------------------
// 3. Small helpers
// ---------------------------------------------------------------------------
function hashStr(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function seededRand(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hexToRgba(hex, alpha) {
  let h = hex.replace('#', '');
  if (h.length === 3) h = h.split('').map(c => c + c).join('');
  const n = parseInt(h, 16);
  const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function cellPx(q, r) {
  return hexEngine.axialToPixel(q, r);
}

function cellKey(q, r) {
  return `${q},${r}`;
}

function getMyPlayer() {
  return state && state.players[myIdx] ? state.players[myIdx] : null;
}

function isMyTurn() {
  return !!state && !state.gameOver && state.currentTurn === myIdx;
}

function authority() {
  return !isP2P || amHost;
}

// ---------------------------------------------------------------------------
// 4. Action rules (turn flow + validation)
// ---------------------------------------------------------------------------
function applyAction(st, actor, action) {
  if (!st || st.gameOver || st.winner != null) return false;
  if (!action || typeof action.type !== 'string') return false;
  if (st.currentTurn !== actor) return false;
  const p = st.players[actor];
  if (!p) return false;
  const apOK = () => st.actionPointsRemaining > 0;

  if (action.type === 'move') {
    if (!apOK()) return false;
    const ship = p.fleets.find(s => s.id === action.shipId);
    if (!ship || ship.hasMovedThisTurn) return false;
    const target = st.map[cellKey(action.q, action.r)];
    if (!target) return false;
    if (hexEngine.distance({ q: ship.q, r: ship.r }, { q: action.q, r: action.r }) !== 1) return false;
    ship.q = action.q;
    ship.r = action.r;
    ship.hasMovedThisTurn = true;
    st.actionPointsRemaining--;
    StellarRules.resolveContestedCombat(st, ship.q, ship.r);
    return true;
  }

  if (action.type === 'colonize') {
    if (!apOK()) return false;
    const ship = p.fleets.find(s => s.id === action.shipId);
    const cell = st.map[cellKey(action.q, action.r)];
    if (!ship || ship.type !== 'colony' || !cell) return false;
    if (!(cell.type.startsWith('planet'))) return false;
    if (cell.colony) return false;
    if (p.minerals < 6 || p.energy < 4) return false;
    p.minerals -= 6;
    p.energy -= 4;
    cell.colony = { owner: actor, level: 1, districts: ['headquarters'] };
    p.fleets = p.fleets.filter(s => s.id !== ship.id);
    st.actionPointsRemaining--;
    return true;
  }

  if (action.type === 'build') {
    if (!apOK()) return false;
    const cell = st.map[cellKey(action.q, action.r)];
    if (!cell || !cell.colony || cell.colony.owner !== actor) return false;
    const type = action.shipType;
    const spec = SHIP_TYPES[type];
    if (!spec) return false;
    if ((type === 'cruiser' || type === 'dreadnought') && !p.unlockedTechs.includes('cruiser_tech')) return false;
    if (p.minerals < spec.cost.minerals || p.energy < spec.cost.energy) return false;
    p.minerals -= spec.cost.minerals;
    p.energy -= spec.cost.energy;
    p.fleets.push({
      id: `f_${actor}_${Date.now().toString(36)}_${Math.floor(Math.random() * 1e6).toString(36)}`,
      owner: actor,
      type,
      q: cell.q,
      r: cell.r,
      hull: spec.hull,
      shields: spec.shields,
      hasMovedThisTurn: true
    });
    st.actionPointsRemaining--;
    return true;
  }

  if (action.type === 'research') {
    if (!apOK()) return false;
    const tech = TECH_TREE.find(t => t.id === action.techId);
    if (!tech || p.unlockedTechs.includes(tech.id)) return false;
    if (p.science < tech.cost) return false;
    p.science -= tech.cost;
    p.unlockedTechs.push(tech.id);
    st.actionPointsRemaining--;
    if (tech.id === 'galactic_nexus') finalizeGame(st);
    return true;
  }

  if (action.type === 'endTurn') {
    advanceTurn(st);
    return true;
  }

  return false;
}

function advanceTurn(st) {
  st.currentTurn = (st.currentTurn + 1) % st.players.length;
  st.actionPointsRemaining = 3;
  if (st.currentTurn === 0) {
    st.round++;
    st.players.forEach((p, idx) => {
      const inc = StellarRules.computePlayerIncome(st, idx);
      p.energy += inc.energy;
      p.minerals += inc.minerals;
      p.science += inc.science;
      p.fleets.forEach(s => { s.hasMovedThisTurn = false; });
    });
  }
  if (st.round > st.maxRounds) finalizeGame(st);
}

function finalizeGame(st) {
  if (st.gameOver) return;
  const scores = {};
  st.players.forEach(p => {
    let score = p.unlockedTechs.length * 10;
    Object.values(st.map).forEach(cell => {
      if (cell.colony && cell.colony.owner === p.id) score += 15;
    });
    score += p.fleets.length * 5;
    if (p.unlockedTechs.includes('galactic_nexus')) score += 30;
    scores[p.id] = score;
  });
  let best = -1, bestScore = -1;
  st.players.forEach(p => {
    if (scores[p.id] > bestScore) { bestScore = scores[p.id]; best = p.id; }
  });
  st.finalScores = scores;
  st.winner = best;
  st.gameOver = true;
}

function refreshFogAll() {
  if (!state) return;
  for (let i = 0; i < state.players.length; i++) StellarRules.updateFogOfWar(state, i);
}

// ---------------------------------------------------------------------------
// 5. Game flow + P2P networking
// ---------------------------------------------------------------------------
function getAdmiralName() {
  const el = $('admiralName');
  const raw = (el && el.value || '').trim();
  return (raw || 'Admiral').slice(0, 18);
}

function sendAction(action) {
  if (!state || state.gameOver) return;
  if (!isMyTurn()) return;
  if (isP2P && !amHost) {
    if (peerEngine) peerEngine.send({ type: 'ACTION', action });
    return;
  }
  if (applyAction(state, myIdx, action)) {
    sfx(action.type === 'move' ? 'move' : action.type === 'research' ? 'tech' : 'build');
    hostAfterChange();
  }
}

function hostAfterChange() {
  if (!state) return;
  refreshFogAll();
  if (isP2P && amHost && peerEngine) {
    peerEngine.send({ type: 'STATE_SYNC', state });
  }
  onStateChanged();
}

function onStateChanged() {
  if (!state) return;
  syncVisualTracking();
  buildFogCache();
  if (state.gameOver && !gameOverShown) showGameOver();
  updateHUD();
  scheduleBotIfNeeded();
}

function newGameVisualReset() {
  selectedHex = null;
  selectedShipId = null;
  buildHex = null;
  prevFleetPos.clear();
  prevColonies.clear();
  shipAnims.clear();
  particles.length = 0;
  lastBattleCount = state ? state.battleLog.length : 0;
  fogSig = '';
  gameOverShown = false;
  rebuildAllCaches();
  syncVisualTracking();
}

function launchSolo(factions) {
  isP2P = false;
  amHost = true;
  myIdx = 0;
  lastConfig = { factions, mode: 'solo' };
  state = StellarRules.createInitialGameState(factions, 4);
  refreshFogAll();
  newGameVisualReset();
  fitCamera(true);
  closeModals();
  updateHUD();
  scheduleBotIfNeeded();
  showToast('Galactic Age Begun', `Commanding the ${FACTIONS[0].name}. ${factions - 1} AI empires await.`, '🚀');
}

function ensurePeer(maxPlayers) {
  if (peerEngine) peerEngine.destroy();
  peerEngine = new MultiPeerEngine({
    gamePrefix: 'stellar',
    maxPlayers,
    onStatus: (msg) => {
      if (!peerEngine) return;
      const id = peerEngine.isHost ? 'hostStatusText' : 'joinStatusText';
      const el = $(id);
      if (el) el.textContent = msg;
      updateConnectedBadge();
    },
    onPlayerJoined: (client) => {
      updateConnectedBadge();
      showToast('Admiral Connected', `${client.name} entered the Command Nexus.`, '👋');
    },
    onPlayerLeft: (client) => {
      updateConnectedBadge();
      if (state && !state.gameOver && client && state.players[client.playerIndex] && !state.players[client.playerIndex].isBot) {
        const p = state.players[client.playerIndex];
        p.isBot = true;
        p.name = p.name + ' (AI)';
        showToast('Link Lost', `${p.name} now flies on autopilot.`, '📡');
        hostAfterChange();
      }
    },
    onData: (data, client) => handlePeerData(data, client)
  });
}

function updateConnectedBadge() {
  const el = $('connectedBadge');
  if (!el || !peerEngine) return;
  el.textContent = `Connected: ${peerEngine.clientConns.length + 1} / ${hostSeatCount} Admirals`;
}

function handlePeerData(data, client) {
  if (!data || !data.type) return;

  if (data.type === '_SYS_ASSIGN_SLOT') {
    if (peerEngine && !peerEngine.isHost) myIdx = peerEngine.myPlayerIndex;
    return;
  }
  if (data.type === 'MATCH_STARTED') {
    if (peerEngine && !peerEngine.isHost) {
      myIdx = peerEngine.myPlayerIndex || 0;
      state = data.state;
      newGameVisualReset();
      fitCamera(true);
      closeModals();
      updateHUD();
      showToast('Galaxy Unveiled', 'The host opened the galactic war!', '🚀');
    }
    return;
  }
  if (data.type === 'STATE_SYNC') {
    if (peerEngine && !peerEngine.isHost) {
      const keep = myIdx;
      state = data.state;
      myIdx = keep;
      onStateChanged();
    }
    return;
  }
  if (data.type === 'ACTION') {
    if (amHost && client && state && applyAction(state, client.playerIndex, data.action)) {
      hostAfterChange();
    }
  }
}

// Bots run on the authority machine, one turn at a time.
function scheduleBotIfNeeded() {
  clearTimeout(botTimer);
  botTimer = null;
  if (!state || state.gameOver || !authority()) return;
  const cur = state.players[state.currentTurn];
  if (!cur || !cur.isBot) return;
  botTimer = setTimeout(runBotTurn, 620);
}

function runBotTurn() {
  botTimer = null;
  if (!state || state.gameOver || !authority()) return;
  const cur = state.players[state.currentTurn];
  if (!cur || !cur.isBot) return;
  state.actionPointsRemaining = 3;
  try {
    StellarBotAI.executeTurn(state, state.currentTurn, hexEngine);
  } catch (err) {
    console.error('Bot turn error:', err);
  }
  advanceTurn(state);
  sfx('move');
  hostAfterChange();
}

// ---------------------------------------------------------------------------
// 6. Audio (tiny synth, optional)
// ---------------------------------------------------------------------------
let audioCtx = null;
function sfx(kind) {
  if (reducedMotion) return;
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    if (!audioCtx) audioCtx = new AC();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const cfg = {
      move: [[330, 0.07, 0], [494, 0.08, 0.06]],
      build: [[523, 0.07, 0], [784, 0.09, 0.07]],
      tech: [[659, 0.08, 0], [880, 0.1, 0.08]],
      win: [[523, 0.1, 0], [659, 0.1, 0.1], [784, 0.22, 0.2]],
      fight: [[140, 0.12, 0], [90, 0.16, 0.08]]
    }[kind] || [];
    cfg.forEach(([f, d, delay]) => {
      const t0 = audioCtx.currentTime + delay;
      const osc = audioCtx.createOscillator();
      const g = audioCtx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(f, t0);
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(0.055, t0 + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + d);
      osc.connect(g).connect(audioCtx.destination);
      osc.start(t0);
      osc.stop(t0 + d + 0.02);
    });
  } catch (e) { /* audio is optional */ }
}

// ---------------------------------------------------------------------------
// 7. Canvas caches (map, fog, sky, core sprite)
// ---------------------------------------------------------------------------
const CELL_THEMES = {
  empty: { tile1: '#0a1024', tile2: '#04070f', edge: 'rgba(56,189,248,0.13)', glow: 'rgba(56,189,248,0.05)' },
  planet_terrestrial: { tile1: '#082a2a', tile2: '#040c12', edge: 'rgba(52,211,153,0.34)', glow: 'rgba(52,211,153,0.09)', planet: { light: '#c7f9dd', mid: '#22c55e', dark: '#064e3b', atmo: 'rgba(110,231,183,0.55)', accent: 'rgba(6,78,59,0.55)' } },
  planet_volcanic: { tile1: '#2b0c0c', tile2: '#0d0507', edge: 'rgba(248,113,113,0.34)', glow: 'rgba(248,113,113,0.09)', planet: { light: '#fecaca', mid: '#dc2626', dark: '#450a0a', atmo: 'rgba(251,146,60,0.6)', accent: 'rgba(251,191,36,0.55)' } },
  planet_oceanic: { tile1: '#07213d', tile2: '#030a15', edge: 'rgba(56,189,248,0.4)', glow: 'rgba(56,189,248,0.1)', planet: { light: '#bae6fd', mid: '#2563eb', dark: '#0b2a66', atmo: 'rgba(125,211,252,0.62)', accent: 'rgba(224,242,254,0.5)' } },
  asteroids: { tile1: '#1b1915', tile2: '#070707', edge: 'rgba(214,211,209,0.22)', glow: 'rgba(214,211,209,0.04)' },
  nebula: { tile1: '#1f0c3d', tile2: '#080414', edge: 'rgba(192,132,252,0.36)', glow: 'rgba(168,85,247,0.13)' },
  alien_vault: { tile1: '#0f2c20', tile2: '#04100a', edge: 'rgba(251,191,36,0.42)', glow: 'rgba(251,191,36,0.11)' },
  galactic_core: { tile1: '#150d36', tile2: '#04030c', edge: 'rgba(167,139,250,0.55)', glow: 'rgba(139,92,246,0.2)' },
  homeworld: { tile1: '#101f3f', tile2: '#050810', edge: 'rgba(255,255,255,0.28)', glow: 'rgba(125,211,252,0.12)' }
};

function planetPaletteForCell(cell) {
  if (cell.type === 'homeworld') {
    const owner = cell.colony ? cell.colony.owner : 0;
    const col = FACTIONS[owner] ? FACTIONS[owner].color : '#38bdf8';
    return { light: '#ffffff', mid: col, dark: '#0b1226', atmo: hexToRgba(col, 0.65), accent: hexToRgba('#ffffff', 0.35) };
  }
  return CELL_THEMES[cell.type] && CELL_THEMES[cell.type].planet ? CELL_THEMES[cell.type].planet : null;
}

function worldBounds() {
  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
  hexEngine.generateMapGrid(4).forEach(h => {
    const pt = cellPx(h.q, h.r);
    minX = Math.min(minX, pt.x - HEX_SIZE);
    maxX = Math.max(maxX, pt.x + HEX_SIZE);
    minY = Math.min(minY, pt.y - HEX_SIZE);
    maxY = Math.max(maxY, pt.y + HEX_SIZE);
  });
  return { minX, maxX, minY, maxY, width: maxX - minX, height: maxY - minY };
}

function rebuildAllCaches() {
  if (!state) return;
  buildMapCache();
  buildCoreSprite();
  buildSkyCache();
  buildFogCache();
}

function buildMapCache() {
  const SS = QUALITY.ss;
  const pad = HEX_SIZE * 1.3;
  const b = worldBounds();
  const w = b.width + pad * 2;
  const h = b.height + pad * 2;
  const m = document.createElement('canvas');
  m.width = Math.ceil(w * SS);
  m.height = Math.ceil(h * SS);
  const c = m.getContext('2d');
  c.scale(SS, SS);
  const originX = b.minX - pad;
  const originY = b.minY - pad;
  c.translate(-originX, -originY);

  Object.values(state.map).forEach(cell => {
    drawCellStatic(c, cell);
  });

  mapVersion++;
  mapCache = { canvas: m, originX, originY, worldW: w, worldH: h, ss: SS };
}

function drawCellStatic(c, cell) {
  const pt = cellPx(cell.q, cell.r);
  const theme = CELL_THEMES[cell.type] || CELL_THEMES.empty;
  const rnd = seededRand(hashStr(`${cell.q},${cell.r},${cell.type}`));

  // Base tile
  hexEngine.drawHexPath(c, pt.x, pt.y, HEX_SIZE - 1.3);
  const g = c.createRadialGradient(pt.x, pt.y - HEX_SIZE * 0.25, HEX_SIZE * 0.12, pt.x, pt.y, HEX_SIZE * 1.08);
  g.addColorStop(0, theme.tile1);
  g.addColorStop(1, theme.tile2);
  c.fillStyle = g;
  c.fill();

  // Soft outer glow tint
  const gg = c.createRadialGradient(pt.x, pt.y, HEX_SIZE * 0.35, pt.x, pt.y, HEX_SIZE * 1.1);
  gg.addColorStop(0, theme.glow);
  gg.addColorStop(1, 'rgba(0,0,0,0)');
  c.fillStyle = gg;
  c.fill();

  // Edge line
  c.strokeStyle = theme.edge;
  c.lineWidth = 1.4;
  c.stroke();

  // Inner top sheen
  c.save();
  hexEngine.drawHexPath(c, pt.x, pt.y, HEX_SIZE - 2.4);
  c.clip();
  const sheen = c.createLinearGradient(0, pt.y - HEX_SIZE, 0, pt.y + HEX_SIZE * 0.3);
  sheen.addColorStop(0, 'rgba(255,255,255,0.06)');
  sheen.addColorStop(1, 'rgba(255,255,255,0)');
  c.fillStyle = sheen;
  c.fillRect(pt.x - HEX_SIZE, pt.y - HEX_SIZE, HEX_SIZE * 2, HEX_SIZE * 2);
  c.restore();

  // Terrain art
  if (cell.type === 'galactic_core') {
    c.beginPath();
    c.arc(pt.x, pt.y, HEX_SIZE * 0.44, 0, TAU);
    c.fillStyle = '#03020b';
    c.fill();
    return;
  }

  if (cell.type.startsWith('planet') || cell.type === 'homeworld') {
    drawPlanet(c, pt.x, pt.y - 2, HEX_SIZE * 0.38, planetPaletteForCell(cell), rnd, cell.type === 'homeworld' ? (cell.colony ? cell.colony.owner : 0) : -1);
    return;
  }

  if (cell.type === 'asteroids') {
    c.save();
    for (let i = 0; i < 8; i++) {
      const ang = rnd() * TAU;
      const rad = HEX_SIZE * (0.1 + rnd() * 0.34);
      const x = pt.x + Math.cos(ang) * rad;
      const y = pt.y + Math.sin(ang) * rad * 0.85;
      const rr = HEX_SIZE * (0.06 + rnd() * 0.075);
      c.beginPath();
      const n = 5 + Math.floor(rnd() * 2);
      for (let k = 0; k < n; k++) {
        const a2 = (k / n) * TAU;
        const rv = rr * (0.7 + rnd() * 0.5);
        const px = x + Math.cos(a2) * rv;
        const py = y + Math.sin(a2) * rv;
        if (k === 0) c.moveTo(px, py); else c.lineTo(px, py);
      }
      c.closePath();
      const rock = c.createLinearGradient(x - rr, y - rr, x + rr, y + rr);
      rock.addColorStop(0, '#9ca3af');
      rock.addColorStop(0.6, '#4b5563');
      rock.addColorStop(1, '#1f2937');
      c.fillStyle = rock;
      c.fill();
      c.strokeStyle = 'rgba(0,0,0,0.55)';
      c.lineWidth = 0.9;
      c.stroke();
    }
    c.restore();
    return;
  }

  if (cell.type === 'nebula') {
    c.save();
    const cols = ['rgba(192,132,252,0.26)', 'rgba(56,189,248,0.20)', 'rgba(236,72,153,0.16)', 'rgba(139,92,246,0.22)'];
    for (let i = 0; i < 4; i++) {
      const x = pt.x + (rnd() - 0.5) * HEX_SIZE * 0.9;
      const y = pt.y + (rnd() - 0.5) * HEX_SIZE * 0.9;
      const r = HEX_SIZE * (0.32 + rnd() * 0.34);
      const rg = c.createRadialGradient(x, y, 0, x, y, r);
      rg.addColorStop(0, cols[i]);
      rg.addColorStop(1, 'rgba(0,0,0,0)');
      c.fillStyle = rg;
      c.beginPath();
      c.arc(x, y, r, 0, TAU);
      c.fill();
    }
    for (let i = 0; i < 10; i++) {
      const x = pt.x + (rnd() - 0.5) * HEX_SIZE * 1.4;
      const y = pt.y + (rnd() - 0.5) * HEX_SIZE * 1.4;
      c.fillStyle = `rgba(255,255,255,${0.25 + rnd() * 0.5})`;
      c.beginPath();
      c.arc(x, y, 0.5 + rnd() * 0.9, 0, TAU);
      c.fill();
    }
    c.restore();
    return;
  }

  if (cell.type === 'alien_vault') {
    c.save();
    const x = pt.x, y = pt.y;
    // Golden concentric rings
    for (let i = 0; i < 3; i++) {
      c.beginPath();
      c.arc(x, y, HEX_SIZE * (0.16 + i * 0.1), rnd() * TAU + i, rnd() * TAU + 2.4 + i);
      c.strokeStyle = `rgba(251,191,36,${0.55 - i * 0.12})`;
      c.lineWidth = 1.6;
      c.stroke();
    }
    // Monolith
    const mg = c.createLinearGradient(x - 6, y - 20, x + 6, y + 18);
    mg.addColorStop(0, '#fde68a');
    mg.addColorStop(0.5, '#b45309');
    mg.addColorStop(1, '#3b1d06');
    c.fillStyle = mg;
    c.beginPath();
    c.moveTo(x - HEX_SIZE * 0.09, y + HEX_SIZE * 0.24);
    c.lineTo(x - HEX_SIZE * 0.06, y - HEX_SIZE * 0.22);
    c.lineTo(x + HEX_SIZE * 0.06, y - HEX_SIZE * 0.22);
    c.lineTo(x + HEX_SIZE * 0.09, y + HEX_SIZE * 0.24);
    c.closePath();
    c.fill();
    c.strokeStyle = 'rgba(0,0,0,0.6)';
    c.lineWidth = 1;
    c.stroke();
    c.fillStyle = 'rgba(254,243,199,0.9)';
    c.beginPath();
    c.arc(x, y - HEX_SIZE * 0.04, HEX_SIZE * 0.045, 0, TAU);
    c.fill();
    c.restore();
    return;
  }

  // Empty deep space: a few faint stars baked in
  for (let i = 0; i < 6; i++) {
    const x = pt.x + (rnd() - 0.5) * HEX_SIZE * 1.3;
    const y = pt.y + (rnd() - 0.5) * HEX_SIZE * 1.3;
    c.fillStyle = `rgba(191,219,254,${0.12 + rnd() * 0.25})`;
    c.beginPath();
    c.arc(x, y, 0.4 + rnd() * 0.7, 0, TAU);
    c.fill();
  }
}

function drawPlanet(c, x, y, r, pal, rnd, homeOwner) {
  c.save();
  // Atmosphere glow
  const glow = c.createRadialGradient(x, y, r * 0.55, x, y, r * 1.9);
  glow.addColorStop(0, pal.atmo);
  glow.addColorStop(0.55, pal.atmo.replace(/[\d.]+\)$/, '0.14)'));
  glow.addColorStop(1, 'rgba(0,0,0,0)');
  c.fillStyle = glow;
  c.beginPath();
  c.arc(x, y, r * 1.9, 0, TAU);
  c.fill();

  // Optional ring behind the planet
  const hasRing = rnd() < 0.4;
  const ringRot = (rnd() - 0.5) * 0.9;
  if (hasRing) {
    c.save();
    c.translate(x, y);
    c.rotate(ringRot);
    c.strokeStyle = pal.atmo.replace(/[\d.]+\)$/, '0.5)');
    c.lineWidth = r * 0.16;
    c.beginPath();
    c.ellipse(0, 0, r * 1.7, r * 0.5, 0, 0, TAU);
    c.stroke();
    c.strokeStyle = pal.atmo.replace(/[\d.]+\)$/, '0.26)');
    c.lineWidth = r * 0.07;
    c.beginPath();
    c.ellipse(0, 0, r * 2.05, r * 0.62, 0, 0, TAU);
    c.stroke();
    c.restore();
  }

  // Body
  const body = c.createRadialGradient(x - r * 0.38, y - r * 0.42, r * 0.06, x, y, r * 1.06);
  body.addColorStop(0, pal.light);
  body.addColorStop(0.42, pal.mid);
  body.addColorStop(1, pal.dark);
  c.beginPath();
  c.arc(x, y, r, 0, TAU);
  c.fillStyle = body;
  c.fill();

  // Surface bands & blobs
  c.save();
  c.beginPath();
  c.arc(x, y, r, 0, TAU);
  c.clip();
  const bandCount = 2 + Math.floor(rnd() * 2);
  for (let i = 0; i < bandCount; i++) {
    const by = y + (rnd() - 0.5) * r * 1.5;
    const bh = r * (0.12 + rnd() * 0.22);
    c.fillStyle = i % 2 ? pal.accent : pal.light;
    c.globalAlpha = 0.22 + rnd() * 0.18;
    c.beginPath();
    c.ellipse(x + (rnd() - 0.5) * r * 0.4, by, r * 1.15, bh, (rnd() - 0.5) * 0.4, 0, TAU);
    c.fill();
  }
  c.globalAlpha = 1;
  // Craters / continents
  for (let i = 0; i < 4; i++) {
    const cx = x + (rnd() - 0.5) * r * 1.5;
    const cy = y + (rnd() - 0.5) * r * 1.5;
    const cr = r * (0.1 + rnd() * 0.22);
    c.fillStyle = i % 2 ? pal.dark : pal.accent;
    c.globalAlpha = 0.4;
    c.beginPath();
    c.arc(cx, cy, cr, 0, TAU);
    c.fill();
  }
  c.globalAlpha = 1;
  // Cloud streaks for homeworld / ocean worlds
  if (homeOwner >= 0) {
    c.fillStyle = 'rgba(255,255,255,0.22)';
    for (let i = 0; i < 3; i++) {
      c.beginPath();
      c.ellipse(x + (rnd() - 0.5) * r, y + (rnd() - 0.5) * r, r * 0.55, r * 0.12, rnd() * TAU, 0, TAU);
      c.fill();
    }
  }
  c.restore();

  // Terminator shade
  const shade = c.createRadialGradient(x - r * 0.45, y - r * 0.45, r * 0.15, x + r * 0.35, y + r * 0.4, r * 1.45);
  shade.addColorStop(0, 'rgba(0,0,0,0)');
  shade.addColorStop(0.62, 'rgba(0,0,0,0.16)');
  shade.addColorStop(1, 'rgba(0,0,0,0.78)');
  c.beginPath();
  c.arc(x, y, r, 0, TAU);
  c.fillStyle = shade;
  c.fill();

  // Rim light
  c.save();
  c.beginPath();
  c.arc(x, y, r * 0.96, -2.5, 0.6);
  c.strokeStyle = pal.atmo;
  c.lineWidth = r * 0.1;
  c.globalAlpha = 0.75;
  c.stroke();
  c.restore();

  // Homeworld orbital station ring
  if (homeOwner >= 0) {
    const col = FACTIONS[homeOwner] ? FACTIONS[homeOwner].color : '#38bdf8';
    c.save();
    c.translate(x, y);
    c.rotate(-0.5);
    c.strokeStyle = hexToRgba(col, 0.85);
    c.lineWidth = 1.6;
    c.setLineDash([4, 3]);
    c.beginPath();
    c.ellipse(0, 0, r * 1.55, r * 0.7, 0, 0, TAU);
    c.stroke();
    c.setLineDash([]);
    // Station dot
    c.fillStyle = '#fff';
    c.beginPath();
    c.arc(r * 1.55, 0, 2.2, 0, TAU);
    c.fill();
    c.fillStyle = col;
    c.beginPath();
    c.arc(r * 1.55, 0, 4, 0, TAU);
    c.globalAlpha = 0.35;
    c.fill();
    c.restore();
  }

  c.restore();
}

function buildCoreSprite() {
  const size = 360;
  const m = document.createElement('canvas');
  m.width = size; m.height = size;
  const c = m.getContext('2d');
  const cx = size / 2, cy = size / 2;

  // Deep halo
  const halo = c.createRadialGradient(cx, cy, 10, cx, cy, 172);
  halo.addColorStop(0, 'rgba(167,139,250,0.55)');
  halo.addColorStop(0.35, 'rgba(99,102,241,0.22)');
  halo.addColorStop(1, 'rgba(0,0,0,0)');
  c.fillStyle = halo;
  c.beginPath();
  c.arc(cx, cy, 172, 0, TAU);
  c.fill();

  // Spiral arms (dotted)
  const armColors = ['rgba(125,211,252,', 'rgba(192,132,252,', 'rgba(251,191,36,'];
  for (let arm = 0; arm < 3; arm++) {
    c.save();
    c.translate(cx, cy);
    c.rotate((arm / 3) * TAU);
    for (let i = 0; i < 46; i++) {
      const t = i / 46;
      const ang = t * 3.1;
      const rad = 14 + t * 140;
      const x = Math.cos(ang) * rad;
      const y = Math.sin(ang) * rad;
      const alpha = (1 - t) * 0.55;
      const colBase = armColors[arm % armColors.length];
      const rg = c.createRadialGradient(x, y, 0, x, y, 10 + (1 - t) * 12);
      rg.addColorStop(0, colBase + alpha + ')');
      rg.addColorStop(1, colBase + '0)');
      c.fillStyle = rg;
      c.beginPath();
      c.arc(x, y, 10 + (1 - t) * 12, 0, TAU);
      c.fill();
    }
    c.restore();
  }

  // Bright core
  const core = c.createRadialGradient(cx, cy, 0, cx, cy, 52);
  core.addColorStop(0, 'rgba(255,255,255,1)');
  core.addColorStop(0.25, 'rgba(224,242,254,0.95)');
  core.addColorStop(0.55, 'rgba(125,211,252,0.55)');
  core.addColorStop(1, 'rgba(99,102,241,0)');
  c.fillStyle = core;
  c.beginPath();
  c.arc(cx, cy, 54, 0, TAU);
  c.fill();

  // Event horizon ring
  c.strokeStyle = 'rgba(196,181,253,0.5)';
  c.lineWidth = 1.5;
  c.beginPath();
  c.arc(cx, cy, 30, 0, TAU);
  c.stroke();

  coreSprite = m;
}

function buildSkyCache() {
  if (!canvas) return;
  const W = viewportEl.clientWidth || window.innerWidth;
  const H = viewportEl.clientHeight || window.innerHeight;
  const margin = 140;
  const skyDpr = (QUALITY.level === 'high' && dpr >= 2) ? 2 : 1;
  const m = document.createElement('canvas');
  m.width = Math.round((W + margin * 2) * skyDpr);
  m.height = Math.round((H + margin * 2) * skyDpr);
  const c = m.getContext('2d');
  c.scale(skyDpr, skyDpr);
  const w = W + margin * 2;
  const h = H + margin * 2;

  // Base gradient
  const bg = c.createLinearGradient(0, 0, 0, h);
  bg.addColorStop(0, '#02030a');
  bg.addColorStop(0.45, '#050a1c');
  bg.addColorStop(1, '#04060f');
  c.fillStyle = bg;
  c.fillRect(0, 0, w, h);

  // Nebula clouds
  if (QUALITY.nebula > 0) {
    const rnd = seededRand(7919);
    const cols = ['rgba(56,189,248,0.12)', 'rgba(168,85,247,0.12)', 'rgba(236,72,153,0.07)'];
    for (let i = 0; i < QUALITY.nebula; i++) {
      const x = margin + rnd() * W;
      const y = margin + rnd() * H;
      const r = Math.max(W, H) * (0.25 + rnd() * 0.22);
      const rg = c.createRadialGradient(x, y, 0, x, y, r);
      rg.addColorStop(0, cols[i % cols.length]);
      rg.addColorStop(1, 'rgba(0,0,0,0)');
      c.fillStyle = rg;
      c.beginPath();
      c.arc(x, y, r, 0, TAU);
      c.fill();
    }
  }

  // Stars
  const rnd = seededRand(1337);
  const count = QUALITY.stars;
  for (let i = 0; i < count; i++) {
    const x = rnd() * w;
    const y = rnd() * h;
    const rad = 0.35 + rnd() * rnd() * 1.35;
    const a = 0.22 + rnd() * 0.7;
    const tint = rnd();
    c.fillStyle = tint > 0.86 ? `rgba(253,230,138,${a})` : tint > 0.7 ? `rgba(147,197,253,${a})` : tint > 0.55 ? `rgba(216,180,254,${a})` : `rgba(248,250,252,${a})`;
    c.beginPath();
    c.arc(x, y, rad, 0, TAU);
    c.fill();
    if (rad > 1.25) {
      // Cross glint on the biggest stars
      c.strokeStyle = `rgba(255,255,255,${a * 0.35})`;
      c.lineWidth = 0.6;
      c.beginPath();
      c.moveTo(x - rad * 3.2, y);
      c.lineTo(x + rad * 3.2, y);
      c.moveTo(x, y - rad * 3.2);
      c.lineTo(x, y + rad * 3.2);
      c.stroke();
    }
  }
  skyCache = { canvas: m, margin };
}

function buildFogCache() {
  if (!state) return;
  const player = state.players[myIdx];
  if (!player) return;
  if (!mapCache) buildMapCache();
  const m = mapCache;
  const sig = `${mapVersion}|${myIdx}|${player.discoveredHexes.join(',')}`;
  if (fogCache && fogSig === sig && fogCache.ss === m.ss) return;
  fogSig = sig;

  const fc = document.createElement('canvas');
  fc.width = m.canvas.width;
  fc.height = m.canvas.height;
  const c = fc.getContext('2d');
  c.scale(m.ss, m.ss);
  c.translate(-m.originX, -m.originY);

  const discovered = new Set(player.discoveredHexes);
  player.fleets.forEach(s => discovered.add(cellKey(s.q, s.r)));

  Object.values(state.map).forEach(cell => {
    if (discovered.has(cellKey(cell.q, cell.r))) return;
    const pt = cellPx(cell.q, cell.r);
    hexEngine.drawHexPath(c, pt.x, pt.y, HEX_SIZE - 1.3);
    c.fillStyle = 'rgba(3, 5, 13, 0.94)';
    c.fill();
    c.strokeStyle = 'rgba(56, 189, 248, 0.06)';
    c.lineWidth = 1;
    c.stroke();
    const rnd = seededRand(hashStr(cellKey(cell.q, cell.r)));
    for (let i = 0; i < 3; i++) {
      const x = pt.x + (rnd() - 0.5) * HEX_SIZE * 1.2;
      const y = pt.y + (rnd() - 0.5) * HEX_SIZE * 1.2;
      c.fillStyle = `rgba(148,163,184,${0.08 + rnd() * 0.12})`;
      c.beginPath();
      c.arc(x, y, 0.6 + rnd() * 0.5, 0, TAU);
      c.fill();
    }
  });

  fogCache = { canvas: fc, originX: m.originX, originY: m.originY, worldW: m.worldW, worldH: m.worldH, ss: m.ss };
}

// ---------------------------------------------------------------------------
// 8. Particles
// ---------------------------------------------------------------------------
function addParticle(p) {
  if (particles.length >= QUALITY.particles) particles.shift();
  particles.push(p);
}

function spawnRing(x, y, color) {
  addParticle({ type: 'ring', x, y, r: 6, vr: 130, life: 0.5, maxLife: 0.5, color });
}

function spawnBurst(x, y, color, count) {
  const n = Math.min(count, QUALITY.particles);
  for (let i = 0; i < n; i++) {
    const ang = Math.random() * TAU;
    const sp = 30 + Math.random() * 95;
    addParticle({
      type: 'spark', x, y,
      vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp,
      life: 0.45 + Math.random() * 0.55, maxLife: 0.9,
      color, size: 1.2 + Math.random() * 2
    });
  }
}

function updateParticles(dt) {
  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.life -= dt;
    if (p.life <= 0) { particles.splice(i, 1); continue; }
    if (p.type === 'spark') {
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vx *= 0.96;
      p.vy *= 0.96;
    } else if (p.type === 'ring') {
      p.r += p.vr * dt;
    }
  }
}

// ---------------------------------------------------------------------------
// 9. Visual state tracking (animations, combat, colony effects)
// ---------------------------------------------------------------------------
function syncVisualTracking() {
  if (!state) return;
  const now = performance.now();

  // Ship moves
  const cur = new Map();
  state.players.forEach(p => p.fleets.forEach(s => cur.set(s.id, { q: s.q, r: s.r, owner: p.id })));
  cur.forEach((pos, id) => {
    const prev = prevFleetPos.get(id);
    if (prev && (prev.q !== pos.q || prev.r !== pos.r)) {
      const a = cellPx(prev.q, prev.r);
      const b = cellPx(pos.q, pos.r);
      const dist = Math.hypot(b.x - a.x, b.y - a.y);
      if (dist <= HEX_SIZE * 2.4) {
        shipAnims.set(id, { fx: a.x, fy: a.y, tx: b.x, ty: b.y, start: now, dur: clamp(dist * 1.8, 260, 700), owner: pos.owner });
        spawnRing(a.x, a.y, hexAlphaSafe(pos.owner));
      }
    }
  });
  prevFleetPos.clear();
  cur.forEach((v, k) => prevFleetPos.set(k, v));

  // New colonies
  const curCol = new Map();
  Object.values(state.map).forEach(cell => {
    if (cell.colony) curCol.set(cellKey(cell.q, cell.r), cell.colony.owner);
  });
  curCol.forEach((owner, key) => {
    if (prevColonies.size > 0 && !prevColonies.has(key)) {
      const [q, r] = key.split(',').map(Number);
      const pt = cellPx(q, r);
      spawnRing(pt.x, pt.y, hexAlphaSafe(owner));
      const who = FACTIONS[owner] ? FACTIONS[owner].name : 'A faction';
      showToast('Colony Founded', `${who} claimed a new world.`, '🌍');
    }
  });
  prevColonies.clear();
  curCol.forEach((v, k) => prevColonies.set(k, v));

  // Combat flashes
  if (state.battleLog.length > lastBattleCount) {
    const fresh = state.battleLog.slice(lastBattleCount);
    fresh.forEach(rep => {
      const pt = cellPx(rep.q, rep.r);
      spawnBurst(pt.x, pt.y, 'rgba(251,146,60,0.95)', 16);
      spawnBurst(pt.x, pt.y, 'rgba(255,255,255,0.9)', 8);
      spawnRing(pt.x, pt.y, 'rgba(251,191,36,0.9)');
      if (QUALITY.level === 'high') shakeUntil = performance.now() + 200;
    });
    sfx('fight');
    lastBattleCount = state.battleLog.length;
  }
}

function hexAlphaSafe(owner) {
  const col = FACTIONS[owner] ? FACTIONS[owner].color : '#7dd3fc';
  return hexToRgba(col, 0.95);
}

// ---------------------------------------------------------------------------
// 10. Camera and view
// ---------------------------------------------------------------------------
function getViewSize() {
  return { W: viewportEl.clientWidth || window.innerWidth, H: viewportEl.clientHeight || window.innerHeight };
}

function computeFitZoom() {
  const { W, H } = getViewSize();
  const b = worldBounds();
  const mobile = W < 900;
  const padTop = 20, padBottom = mobile ? 210 : 130, padSide = 24;
  const zw = (W - padSide * 2) / b.width;
  const zh = (H - padTop - padBottom) / b.height;
  return clamp(Math.min(zw, zh), 0.3, 1.45);
}

function fitCamera(centerOnHome) {
  const { W, H } = getViewSize();
  const b = worldBounds();
  fitZoom = computeFitZoom();
  if (centerOnHome && state) {
    const home = Object.values(state.map).find(c => c.colony && c.colony.owner === myIdx);
    const pt = home ? cellPx(home.q, home.r) : { x: (b.minX + b.maxX) / 2, y: (b.minY + b.maxY) / 2 };
    camera.zoom = clamp(Math.max(fitZoom * 1.05, 0.5), 0.45, 1.1);
    camera.x = pt.x;
    camera.y = pt.y;
    // Shift a little upward so the dock does not cover the homeworld.
    if (W < 900) camera.y += (H * 0.16) / camera.zoom;
  } else {
    camera.zoom = fitZoom;
    camera.x = (b.minX + b.maxX) / 2;
    camera.y = (b.minY + b.maxY) / 2 - (W < 900 ? 20 : 0);
  }
  homeCam = { x: camera.x, y: camera.y, zoom: camera.zoom };
}

function screenToWorld(sx, sy) {
  const { W, H } = getViewSize();
  return {
    x: camera.x + (sx - W / 2) / camera.zoom,
    y: camera.y + (sy - H / 2) / camera.zoom
  };
}

function zoomAt(newZoom, sx, sy) {
  const { W, H } = getViewSize();
  const wx = camera.x + (sx - W / 2) / camera.zoom;
  const wy = camera.y + (sy - H / 2) / camera.zoom;
  camera.zoom = clamp(newZoom, 0.3, 2.2);
  camera.x = wx - (sx - W / 2) / camera.zoom;
  camera.y = wy - (sy - H / 2) / camera.zoom;
}

// ---------------------------------------------------------------------------
// 11. Main renderer
// ---------------------------------------------------------------------------
function render(now) {
  if (!canvas || !ctx) return;
  const { W, H } = getViewSize();
  if (!W || !H) return;

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, W, H);

  // --- Sky (parallax) ---
  if (skyCache) {
    const px = clamp(-(camera.x - homeCam.x) * 0.06 * camera.zoom, -120, 120);
    const py = clamp(-(camera.y - homeCam.y) * 0.06 * camera.zoom, -120, 120);
    ctx.drawImage(skyCache.canvas, -skyCache.margin + px, -skyCache.margin + py, W + skyCache.margin * 2, H + skyCache.margin * 2);
  } else {
    ctx.fillStyle = '#02030a';
    ctx.fillRect(0, 0, W, H);
  }

  if (!state) return;

  // Screen shake on heavy hits
  let shx = 0, shy = 0;
  if (now < shakeUntil && QUALITY.level === 'high') {
    const k = (shakeUntil - now) / 200;
    shx = (Math.random() - 0.5) * 7 * k;
    shy = (Math.random() - 0.5) * 7 * k;
  }

  // Twinkling foreground stars (screen space)
  if (QUALITY.twinkle) {
    for (let i = 0; i < 12; i++) {
      const sx = ((i * 197.3 + 41) % 1) * W + (i * 173.1) % W * 0.5;
      const x = ((i * 131 + 53) % 97) / 97 * W;
      const y = ((i * 71 + 17) % 89) / 89 * H;
      const a = 0.25 + 0.35 * Math.sin(now / 900 + i * 1.7);
      if (a <= 0.02) continue;
      ctx.fillStyle = `rgba(255,255,255,${a})`;
      ctx.beginPath();
      ctx.arc(x, y, 1 + (i % 3) * 0.4, 0, TAU);
      ctx.fill();
    }
  }

  ctx.save();
  ctx.translate(W / 2 + shx, H / 2 + shy);
  ctx.scale(camera.zoom, camera.zoom);
  ctx.translate(-camera.x, -camera.y);

  // --- Static map layer ---
  if (mapCache) {
    ctx.drawImage(mapCache.canvas, mapCache.originX, mapCache.originY, mapCache.worldW, mapCache.worldH);
  }

  // --- Rotating galactic core ---
  if (coreSprite) {
    const cp = cellPx(0, 0);
    const size = HEX_SIZE * 3.9;
    ctx.save();
    ctx.translate(cp.x, cp.y);
    if (QUALITY.coreSpin && !reducedMotion) ctx.rotate(now / 16000);
    ctx.drawImage(coreSprite, -size / 2, -size / 2, size, size);
    ctx.restore();
  }

  // --- Fog of war ---
  if (fogCache) {
    ctx.drawImage(fogCache.canvas, fogCache.originX, fogCache.originY, fogCache.worldW, fogCache.worldH);
  }

  const me = getMyPlayer();
  const discovered = new Set(me ? me.discoveredHexes : []);
  if (me) me.fleets.forEach(s => discovered.add(cellKey(s.q, s.r)));
  const pulse = reducedMotion ? 0.75 : 0.62 + 0.24 * Math.sin(now / 520);

  // --- Colony borders and structures ---
  Object.values(state.map).forEach(cell => {
    if (!cell.colony) return;
    if (!discovered.has(cellKey(cell.q, cell.r))) return;
    const col = FACTIONS[cell.colony.owner] ? FACTIONS[cell.colony.owner].color : '#7dd3fc';
    const pt = cellPx(cell.q, cell.r);
    ctx.save();
    hexEngine.drawHexPath(ctx, pt.x, pt.y, HEX_SIZE - 2.4);
    ctx.strokeStyle = hexToRgba(col, pulse);
    ctx.lineWidth = 2.4;
    if (QUALITY.glow) {
      ctx.shadowColor = col;
      ctx.shadowBlur = 12;
    }
    ctx.stroke();
    ctx.restore();

    // Colony station glyph (orbital ring + spire)
    ctx.save();
    ctx.translate(pt.x, pt.y + HEX_SIZE * 0.42);
    ctx.strokeStyle = hexToRgba(col, 0.85);
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.ellipse(0, 0, HEX_SIZE * 0.3, HEX_SIZE * 0.11, 0, 0, TAU);
    ctx.stroke();
    ctx.fillStyle = col;
    for (let i = 0; i < 3; i++) {
      const ang = (now / 2200) + i * (TAU / 3);
      ctx.beginPath();
      ctx.arc(Math.cos(ang) * HEX_SIZE * 0.3, Math.sin(ang) * HEX_SIZE * 0.11, 2.1, 0, TAU);
      ctx.fill();
    }
    ctx.beginPath();
    ctx.moveTo(0, -HEX_SIZE * 0.02);
    ctx.lineTo(0, -HEX_SIZE * 0.2);
    ctx.strokeStyle = hexToRgba(col, 0.9);
    ctx.lineWidth = 1.8;
    ctx.stroke();
    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.arc(0, -HEX_SIZE * 0.22, 2.2, 0, TAU);
    ctx.fill();
    ctx.restore();
  });

  // --- Selected hex highlight ---
  if (selectedHex) {
    const cell = state.map[cellKey(selectedHex.q, selectedHex.r)];
    const pt = cellPx(selectedHex.q, selectedHex.r);
    if (cell) {
      ctx.save();
      ctx.translate(pt.x, pt.y);
      if (!reducedMotion) ctx.rotate(now / 9000);
      hexEngine.drawHexPath(ctx, 0, 0, HEX_SIZE - 2.2);
      ctx.strokeStyle = 'rgba(251, 191, 36, 0.95)';
      ctx.lineWidth = 2.4;
      ctx.setLineDash([9, 7]);
      if (QUALITY.glow) {
        ctx.shadowColor = '#fbbf24';
        ctx.shadowBlur = 14;
      }
      ctx.stroke();
      ctx.restore();
    }
  }

  // --- Legal move targets for selected ship ---
  const selShip = me && selectedShipId ? me.fleets.find(s => s.id === selectedShipId) : null;
  const canMoveSel = !!(selShip && isMyTurn() && state.actionPointsRemaining > 0 && !selShip.hasMovedThisTurn);
  if (canMoveSel) {
    hexEngine.getNeighbors(selShip.q, selShip.r).forEach(n => {
      const cell = state.map[cellKey(n.q, n.r)];
      if (!cell) return;
      const pt = cellPx(n.q, n.r);
      const r = HEX_SIZE * 0.2 + (reducedMotion ? 0 : Math.sin(now / 240) * 2);
      ctx.save();
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, r, 0, TAU);
      ctx.fillStyle = 'rgba(125, 211, 252, 0.16)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(125, 211, 252, 0.9)';
      ctx.lineWidth = 2;
      if (QUALITY.glow) {
        ctx.shadowColor = '#38bdf8';
        ctx.shadowBlur = 10;
      }
      ctx.stroke();
      // Small arrow diamond
      ctx.beginPath();
      ctx.moveTo(pt.x, pt.y - 4);
      ctx.lineTo(pt.x + 4, pt.y);
      ctx.lineTo(pt.x, pt.y + 4);
      ctx.lineTo(pt.x - 4, pt.y);
      ctx.closePath();
      ctx.fillStyle = 'rgba(224, 242, 254, 0.95)';
      ctx.fill();
      ctx.restore();
    });
  }

  // --- Ships (with move interpolation) ---
  const nowTs = performance.now();
  const groups = new Map();
  state.players.forEach(p => p.fleets.forEach(s => {
    const k = cellKey(s.q, s.r);
    if (!groups.has(k)) groups.set(k, []);
    groups.get(k).push({ p, s });
  }));

  groups.forEach((list, k) => {
    const visible = discovered.has(k);
    list.forEach((entry, i) => {
      const { p, s } = entry;
      if (p.id !== myIdx && !visible) return;
      const anim = shipAnims.get(s.id);
      let bx, by;
      let angle = -Math.PI / 2;
      if (anim && nowTs < anim.start + anim.dur) {
        const t = clamp((nowTs - anim.start) / anim.dur, 0, 1);
        const ease = 1 - Math.pow(1 - t, 2);
        bx = lerp(anim.fx, anim.tx, ease);
        by = lerp(anim.fy, anim.ty, ease);
        angle = Math.atan2(anim.ty - anim.fy, anim.tx - anim.fx) + Math.PI / 2;
        if (QUALITY.trails && Math.random() < 0.5) {
          addParticle({
            type: 'spark', x: bx - Math.cos(angle - Math.PI / 2) * 8, y: by - Math.sin(angle - Math.PI / 2) * 8,
            vx: (Math.random() - 0.5) * 20, vy: (Math.random() - 0.5) * 20,
            life: 0.35, maxLife: 0.35, color: hexToRgba(FACTIONS[p.id].color, 0.8), size: 1.4
          });
        }
      } else {
        if (anim) shipAnims.delete(s.id);
        const base = cellPx(s.q, s.r);
        bx = base.x;
        by = base.y;
      }
      if (list.length > 1) {
        const offR = HEX_SIZE * 0.34;
        const a = (i / list.length) * TAU + Math.PI / 4;
        bx += Math.cos(a) * offR;
        by += Math.sin(a) * offR;
      } else {
        by -= HEX_SIZE * 0.08;
      }
      // Gentle hover bob
      if (!reducedMotion) by += Math.sin(now / 700 + i * 2 + hashStr(s.id) % 10) * 1.6;

      drawShip(ctx, bx, by, angle, s.type, FACTIONS[p.id].color, now);
      if (s.id === selectedShipId) {
        ctx.save();
        ctx.strokeStyle = 'rgba(251, 191, 36, 0.95)';
        ctx.lineWidth = 2;
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.arc(bx, by, 17, now / 1400, now / 1400 + TAU);
        ctx.stroke();
        ctx.restore();
      }
      // Hull bar if damaged
      const maxHull = SHIP_TYPES[s.type].hull;
      if (s.hull < maxHull) {
        const w = 22, hx = bx - w / 2, hy = by + 18;
        ctx.fillStyle = 'rgba(2,6,23,0.75)';
        ctx.fillRect(hx - 1, hy - 1, w + 2, 5);
        ctx.fillStyle = s.hull / maxHull > 0.5 ? '#34d399' : '#fb7185';
        ctx.fillRect(hx, hy, w * clamp(s.hull / maxHull, 0, 1), 3);
      }
    });
  });

  // --- Particles ---
  particles.forEach(p => {
    const a = clamp(p.life / p.maxLife, 0, 1);
    if (p.type === 'ring') {
      ctx.save();
      ctx.globalAlpha = a * 0.8;
      ctx.strokeStyle = p.color;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, TAU);
      ctx.stroke();
      ctx.restore();
    } else {
      ctx.save();
      ctx.globalAlpha = a;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * (0.5 + a * 0.5), 0, TAU);
      ctx.fill();
      ctx.restore();
    }
  });

  ctx.restore();

  // --- Vignette ---
  const vg = ctx.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.35, W / 2, H / 2, Math.max(W, H) * 0.75);
  vg.addColorStop(0, 'rgba(0,0,0,0)');
  vg.addColorStop(1, 'rgba(0,0,0,0.55)');
  ctx.fillStyle = vg;
  ctx.fillRect(0, 0, W, H);
}

function drawShip(c, x, y, angle, type, color, now) {
  const sc = (HEX_SIZE / 46) * 1.05;
  c.save();
  c.translate(x, y);
  c.rotate(angle);
  c.scale(sc, sc);
  c.lineJoin = 'round';

  // Engine flame
  const flick = reducedMotion ? 0.9 : 0.8 + 0.35 * Math.sin(now / 55 + x);
  const fg = c.createLinearGradient(0, 6, 0, 6 + 14 * flick);
  fg.addColorStop(0, 'rgba(125,211,252,0.95)');
  fg.addColorStop(0.5, hexToRgba(color, 0.75));
  fg.addColorStop(1, 'rgba(125,211,252,0)');
  c.fillStyle = fg;
  c.beginPath();
  c.moveTo(-3.4, 6);
  c.lineTo(0, 6 + 15 * flick);
  c.lineTo(3.4, 6);
  c.closePath();
  c.fill();

  const outline = 'rgba(2, 6, 23, 0.92)';
  const path = new Path2D();
  if (type === 'scout') {
    path.moveTo(0, -11);
    path.lineTo(5.5, 5);
    path.lineTo(2, 2.5);
    path.lineTo(0, 6);
    path.lineTo(-2, 2.5);
    path.lineTo(-5.5, 5);
  } else if (type === 'colony') {
    path.moveTo(0, -10);
    path.quadraticCurveTo(8, -3, 9, 3);
    path.quadraticCurveTo(0, 8, -9, 3);
    path.quadraticCurveTo(-8, -3, 0, -10);
  } else if (type === 'frigate') {
    path.moveTo(0, -13);
    path.lineTo(7, 6);
    path.lineTo(2.4, 3.4);
    path.lineTo(0, 8);
    path.lineTo(-2.4, 3.4);
    path.lineTo(-7, 6);
  } else if (type === 'cruiser') {
    path.moveTo(0, -15);
    path.lineTo(4, -4);
    path.lineTo(9.5, 8);
    path.lineTo(3.4, 5.4);
    path.lineTo(0, 10.5);
    path.lineTo(-3.4, 5.4);
    path.lineTo(-9.5, 8);
    path.lineTo(-4, -4);
  } else {
    // dreadnought
    path.moveTo(0, -18);
    path.lineTo(4.5, -8);
    path.lineTo(8, -5);
    path.lineTo(14, 9);
    path.lineTo(5, 5.5);
    path.lineTo(2.5, 11);
    path.lineTo(-2.5, 11);
    path.lineTo(-5, 5.5);
    path.lineTo(-14, 9);
    path.lineTo(-8, -5);
    path.lineTo(-4.5, -8);
  }
  path.closePath();

  const g = c.createLinearGradient(-10, -12, 10, 10);
  g.addColorStop(0, '#ffffff');
  g.addColorStop(0.25, color);
  g.addColorStop(1, 'rgba(2, 6, 23, 0.9)');
  c.fillStyle = g;
  c.fill(path);
  c.lineWidth = 1.3;
  c.strokeStyle = outline;
  c.stroke(path);

  // Cockpit / core light
  c.fillStyle = 'rgba(255,255,255,0.92)';
  c.beginPath();
  c.arc(0, type === 'colony' ? -1 : -4.5, type === 'colony' ? 2.6 : 1.7, 0, TAU);
  c.fill();
  if (type === 'colony') {
    c.strokeStyle = 'rgba(2,6,23,0.7)';
    c.lineWidth = 1;
    c.beginPath();
    c.ellipse(0, 2.5, 8.6, 3.2, 0, 0, Math.PI);
    c.stroke();
  }
  c.restore();
}

// ---------------------------------------------------------------------------
// 12. Input (pan, zoom, pinch, tap)
// ---------------------------------------------------------------------------
const pointers = new Map();
let dragMoved = false;
let lastPX = 0, lastPY = 0;
let pinchDist = 0, pinchZoomStart = 1;

function pointerMid() {
  const arr = [...pointers.values()];
  const rect = canvas.getBoundingClientRect();
  return { x: (arr[0].x + arr[1].x) / 2 - rect.left, y: (arr[0].y + arr[1].y) / 2 - rect.top };
}

function pointerDist() {
  const arr = [...pointers.values()];
  return Math.hypot(arr[0].x - arr[1].x, arr[0].y - arr[1].y);
}

function setupInput() {
  canvas.addEventListener('pointerdown', (e) => {
    try { canvas.setPointerCapture(e.pointerId); } catch (err) {}
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.size === 1) {
      dragMoved = false;
      lastPX = e.clientX;
      lastPY = e.clientY;
    } else if (pointers.size === 2) {
      pinchDist = pointerDist();
      pinchZoomStart = camera.zoom;
      dragMoved = true;
    }
  });

  canvas.addEventListener('pointermove', (e) => {
    if (!pointers.has(e.pointerId)) return;
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.size === 2) {
      const d = pointerDist();
      if (pinchDist > 0 && d > 0) {
        const mid = pointerMid();
        zoomAt(pinchZoomStart * (d / pinchDist), mid.x, mid.y);
      }
      return;
    }
    if (pointers.size === 1) {
      if (!dragMoved && Math.hypot(e.clientX - lastPX, e.clientY - lastPY) > 6) {
        dragMoved = true;
        canvas.classList.add('dragging');
      }
      if (dragMoved) {
        camera.x -= (e.clientX - lastPX) / camera.zoom;
        camera.y -= (e.clientY - lastPY) / camera.zoom;
      }
      lastPX = e.clientX;
      lastPY = e.clientY;
    }
  });

  const endPointer = (e) => {
    const wasSingle = pointers.size === 1;
    pointers.delete(e.pointerId);
    if (pointers.size === 0) {
      canvas.classList.remove('dragging');
      if (!dragMoved && wasSingle && e.type === 'pointerup') {
        const rect = canvas.getBoundingClientRect();
        handleTap(e.clientX - rect.left, e.clientY - rect.top);
      }
      dragMoved = false;
    }
  };
  canvas.addEventListener('pointerup', endPointer);
  canvas.addEventListener('pointercancel', endPointer);

  canvas.addEventListener('wheel', (e) => {
    e.preventDefault();
    const rect = canvas.getBoundingClientRect();
    const factor = e.deltaY < 0 ? 1.12 : 1 / 1.12;
    zoomAt(camera.zoom * factor, e.clientX - rect.left, e.clientY - rect.top);
  }, { passive: false });
}

function handleTap(sx, sy) {
  if (!state || state.gameOver) return;
  const world = screenToWorld(sx, sy);
  const hc = hexEngine.pixelToAxial(world.x, world.y);
  const cell = state.map[cellKey(hc.q, hc.r)];
  const me = getMyPlayer();
  if (!cell || !me) {
    selectedHex = null;
    selectedShipId = null;
    updateDock();
    return;
  }

  // If a ship is selected and the tap is a legal neighbor, move there.
  if (selectedShipId && isMyTurn() && state.actionPointsRemaining > 0) {
    const ship = me.fleets.find(s => s.id === selectedShipId);
    if (ship && !ship.hasMovedThisTurn && !(ship.q === hc.q && ship.r === hc.r) &&
        hexEngine.distance({ q: ship.q, r: ship.r }, { q: hc.q, r: hc.r }) === 1) {
      sendAction({ type: 'move', shipId: ship.id, q: hc.q, r: hc.r });
      selectedHex = hc;
      updateDock();
      return;
    }
  }

  selectedHex = hc;
  const ownShipsHere = me.fleets.filter(s => s.q === hc.q && s.r === hc.r);
  if (ownShipsHere.length) {
    const curIdx = ownShipsHere.findIndex(s => s.id === selectedShipId);
    const next = ownShipsHere[(curIdx + 1) % ownShipsHere.length];
    selectedShipId = next.id;
  } else {
    selectedShipId = null;
  }
  updateDock();
}

// ---------------------------------------------------------------------------
// 13. HUD, dock, panels, modals
// ---------------------------------------------------------------------------
function updateHUD() {
  if (!state) return;
  const p = state.players[myIdx];
  if (!p) return;
  const inc = StellarRules.computePlayerIncome(state, myIdx);

  $('resEnergy').textContent = p.energy;
  $('rateEnergy').textContent = `+${inc.energy}`;
  $('resMinerals').textContent = p.minerals;
  $('rateMinerals').textContent = `+${inc.minerals}`;
  $('resScience').textContent = p.science;
  $('rateScience').textContent = `+${inc.science}`;

  const pips = $('apPips');
  let pipHtml = '';
  for (let i = 0; i < 3; i++) {
    pipHtml += `<span class="ap-pip${i < state.actionPointsRemaining && isMyTurn() ? ' on' : ''}"></span>`;
  }
  pips.innerHTML = pipHtml;

  $('roundBadge').textContent = `R${state.round}/${state.maxRounds}`;

  const chip = $('turnChip');
  if (state.gameOver) {
    chip.textContent = 'Galaxy Settled';
    chip.className = 'turn-chip over';
  } else if (state.currentTurn === myIdx) {
    chip.textContent = 'Your Turn';
    chip.className = 'turn-chip';
  } else {
    const cur = state.players[state.currentTurn];
    chip.textContent = `${cur.name}${cur.isBot ? ' (AI)' : ''} is moving`;
    chip.className = 'turn-chip wait';
  }

  $('endTurnBtn').disabled = !isMyTurn();

  renderEmpirePanel();
  updateDock();
}

function renderEmpirePanel() {
  const panel = $('empirePanel');
  if (!panel || !state) return;
  let html = '<div class="emp-title">Galactic Powers</div>';
  state.players.forEach((p, idx) => {
    let colonies = 0, ships = 0;
    Object.values(state.map).forEach(c => { if (c.colony && c.colony.owner === idx) colonies++; });
    p.fleets.forEach(() => ships++);
    const col = FACTIONS[idx] ? FACTIONS[idx].color : '#fff';
    const short = p.name.split(' ')[0];
    html += `
      <div class="emp-row${state.currentTurn === idx && !state.gameOver ? ' active' : ''}">
        <span class="emp-dot" style="background:${col};color:${col};"></span>
        <span class="emp-name">${escapeHtml(short)}${idx === myIdx ? ' (you)' : p.isBot ? ' 🤖' : ''}</span>
        <span class="emp-badge">🏙 ${colonies} · 🛸 ${ships} · 🔬 ${p.unlockedTechs.length}</span>
      </div>`;
  });
  panel.innerHTML = html;
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function updateDock() {
  if (!state) return;
  const me = getMyPlayer();
  if (!me) return;
  const cell = selectedHex ? state.map[cellKey(selectedHex.q, selectedHex.r)] : null;
  const ship = selectedShipId ? me.fleets.find(s => s.id === selectedShipId) : null;
  if (selectedShipId && !ship) selectedShipId = null;
  const myTurn = isMyTurn();
  const ap = state.actionPointsRemaining;

  const titleEl = $('inspectTitle');
  const subEl = $('inspectSub');
  const chipsEl = $('inspectChips');
  chipsEl.innerHTML = '';

  if (!cell) {
    titleEl.textContent = '🪐 Select a sector';
    if (!myTurn && !state.gameOver) {
      const cur = state.players[state.currentTurn];
      subEl.textContent = `${cur.name}${cur.isBot ? ' (AI)' : ''} is moving…`;
    } else {
      subEl.textContent = 'Tap a sector to scan it. Tap your ship, then tap a glowing neighbor to move.';
    }
  } else {
    const icon = cell.type === 'galactic_core' ? '🌀'
      : cell.type === 'homeworld' ? '🏛️'
      : cell.type.startsWith('planet_terrestrial') ? '🌍'
      : cell.type === 'planet_volcanic' ? '🌋'
      : cell.type === 'planet_oceanic' ? '🌊'
      : cell.type === 'asteroids' ? '🪨'
      : cell.type === 'nebula' ? '✨'
      : cell.type === 'alien_vault' ? '🏛️' : '🌌';
    titleEl.textContent = `${icon} ${cell.name}`;
    const bits = [];
    if (cell.colony) {
      const ownerF = FACTIONS[cell.colony.owner];
      bits.push(`${ownerF.name} colony`);
    }
    if (ship) {
      const spec = SHIP_TYPES[ship.type];
      bits.push(`${spec.name} · Hull ${ship.hull}/${spec.hull} · Atk ${spec.attack}${ship.hasMovedThisTurn ? ' · moved' : ''}`);
    }
    if (myTurn && ap <= 0) bits.push('No action points left — end turn.');
    else if (ship && myTurn && ap > 0 && !ship.hasMovedThisTurn) bits.push('Tap a glowing neighbor to move.');
    else if (!myTurn) bits.push('Other empires are taking their turns…');
    subEl.textContent = bits.length ? bits.join(' • ') : 'Tap one of your ships here to select it.';

    const addChip = (text, cls) => {
      const el = document.createElement('span');
      el.className = 'chip' + (cls ? ' ' + cls : '');
      el.textContent = text;
      chipsEl.appendChild(el);
    };
    if (cell.energy) addChip(`⚡ +${cell.energy}`, 'energy');
    if (cell.minerals) addChip(`🪨 +${cell.minerals}`, 'minerals');
    if (cell.science) addChip(`🔬 +${cell.science}`, 'science');
    if (cell.colony) {
      addChip(`🏳️ ${FACTIONS[cell.colony.owner].flag} ${FACTIONS[cell.colony.owner].name}`, 'owner');
    }
    const hiddenEnemy = !me.discoveredHexes.includes(cellKey(cell.q, cell.r));
    if (hiddenEnemy && !cell.colony) addChip('Unscanned');
  }

  // Colonize
  const canColonize = !!(cell && ship && ship.type === 'colony' && myTurn && ap > 0 &&
    cell.type.startsWith('planet') && !cell.colony && me.minerals >= 6 && me.energy >= 4 &&
    ship.q === cell.q && ship.r === cell.r);
  const colBtn = $('actColonize');
  colBtn.disabled = !canColonize;
  colBtn.onclick = () => {
    if (!canColonize) return;
    sendAction({ type: 'colonize', shipId: ship.id, q: cell.q, r: cell.r });
    selectedShipId = null;
    updateDock();
  };

  // Build ship
  const canBuild = !!(cell && cell.colony && cell.colony.owner === myIdx && myTurn && ap > 0);
  const buildBtn = $('actBuild');
  buildBtn.disabled = !canBuild;
  buildBtn.onclick = () => {
    if (!canBuild) return;
    buildHex = { q: cell.q, r: cell.r };
    openBuildModal();
  };

  // Research
  const resBtn = $('actResearch');
  resBtn.disabled = !(myTurn && ap > 0);
  resBtn.onclick = () => openTechModal();
}

function openModal(id) {
  const el = $(id);
  if (el) el.style.display = 'flex';
}
function closeModal(id) {
  const el = $(id);
  if (el) el.style.display = 'none';
}
function closeModals() {
  ['lobbyModal', 'techModal', 'buildModal', 'rulesModal', 'gameOverModal'].forEach(closeModal);
}

function openTechModal() {
  if (!state) return;
  renderTechList();
  openModal('techModal');
}

function renderTechList() {
  const list = $('techList');
  if (!list || !state) return;
  const p = getMyPlayer();
  const myTurn = isMyTurn();
  const ap = state.actionPointsRemaining;
  list.innerHTML = '';
  TECH_TREE.forEach(tech => {
    const unlocked = p.unlockedTechs.includes(tech.id);
    const affordable = myTurn && ap > 0 && p.science >= tech.cost;
    const card = document.createElement('div');
    card.className = 'tech-card' + (unlocked ? ' unlocked' : affordable ? '' : ' locked');
    card.innerHTML = `
      <div class="tech-head">
        <span class="tech-tier">Tier ${tech.tier}</span>
        <span class="tech-ic">${tech.icon}</span>
      </div>
      <div class="tech-name">${escapeHtml(tech.name)}</div>
      <div class="tech-desc">${escapeHtml(tech.desc)}</div>
      <div class="tech-head" style="margin-top:7px; margin-bottom:0;">
        <span class="tech-cost">${unlocked ? '✓ RESEARCHED' : `🔬 ${tech.cost} Science`}</span>
        ${!unlocked && !affordable ? `<span class="tech-cost" style="color:#8fa3c4;">${!myTurn ? 'not your turn' : ap <= 0 ? 'no AP' : 'need science'}</span>` : ''}
      </div>
    `;
    if (!unlocked) {
      card.addEventListener('click', () => {
        if (!affordable) {
          showToast('Cannot Research', !myTurn ? 'Wait for your turn.' : ap <= 0 ? 'No action points left.' : `Needs ${tech.cost} 🔬 Science.`, '⚠️');
          return;
        }
        sendAction({ type: 'research', techId: tech.id });
        renderTechList();
      });
    }
    list.appendChild(card);
  });
}

function openBuildModal() {
  if (!state) return;
  renderBuildList();
  openModal('buildModal');
}

function renderBuildList() {
  const list = $('buildList');
  const sub = $('buildSub');
  if (!list || !state || !buildHex) return;
  const cell = state.map[cellKey(buildHex.q, buildHex.r)];
  const p = getMyPlayer();
  const myTurn = isMyTurn();
  const ap = state.actionPointsRemaining;
  if (cell && sub) sub.textContent = `Shipyard: ${cell.name}. Each build costs 1 Action Point.`;
  list.innerHTML = '';
  SHIP_ORDER.forEach(type => {
    const spec = SHIP_TYPES[type];
    const techLocked = (type === 'cruiser' || type === 'dreadnought') && !p.unlockedTechs.includes('cruiser_tech');
    const afford = p.minerals >= spec.cost.minerals && p.energy >= spec.cost.energy;
    const can = myTurn && ap > 0 && afford && !techLocked;
    const row = document.createElement('div');
    row.className = 'build-row';
    row.innerHTML = `
      <div class="build-ic">${spec.icon}</div>
      <div class="build-info">
        <div class="build-name">${escapeHtml(spec.name)}</div>
        <div class="build-stats">🪨 ${spec.cost.minerals} · ⚡ ${spec.cost.energy} · Hull ${spec.hull} · Atk ${spec.attack} · Upkeep ${spec.upkeep}</div>
        ${techLocked ? '<div class="build-stats" style="color:#fca5a5;">Requires Capital Ship Engineering</div>' : ''}
      </div>
      <button class="build-btn" ${can ? '' : 'disabled'}>Build</button>
    `;
    const btn = row.querySelector('button');
    btn.onclick = () => {
      if (!can) return;
      sendAction({ type: 'build', shipType: type, q: buildHex.q, r: buildHex.r });
      closeModal('buildModal');
      showToast('Ship Commissioned', `${spec.name} launched from ${cell.name}.`, spec.icon);
    };
    list.appendChild(row);
  });
}

function showGameOver() {
  gameOverShown = true;
  const winner = state.players[state.winner];
  $('gameOverTitle').textContent = state.winner === myIdx ? '👑 Dominion Achieved!' : `👑 ${winner.name} Wins`;
  $('gameOverSub').textContent = state.winner === myIdx
    ? `Your empire rules the galaxy with ${state.finalScores[myIdx]} Dominion points.`
    : `${winner.name} claimed the galaxy with ${state.finalScores[state.winner]} Dominion points.`;
  const rows = $('gameOverRows');
  rows.innerHTML = '';
  const sorted = state.players.slice().sort((a, b) => (state.finalScores[b.id] || 0) - (state.finalScores[a.id] || 0));
  sorted.forEach((p, i) => {
    const col = FACTIONS[p.id] ? FACTIONS[p.id].color : '#fff';
    const row = document.createElement('div');
    row.className = 'score-row' + (p.id === state.winner ? ' win' : '');
    row.innerHTML = `
      <span style="width:10px;height:10px;border-radius:50%;background:${col};box-shadow:0 0 8px ${col};"></span>
      <span style="flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${i === 0 ? '👑' : '#' + (i + 1)} ${escapeHtml(p.name)}${p.id === myIdx ? ' (you)' : ''}</span>
      <span style="color:#fde68a;">${state.finalScores[p.id] || 0} pts</span>
    `;
    rows.appendChild(row);
  });
  openModal('gameOverModal');
  if (state.winner === myIdx) sfx('win');
}

// ---------------------------------------------------------------------------
// 14. Lobby wiring
// ---------------------------------------------------------------------------
function switchLobbyTab(tab) {
  const map = { solo: ['viewSolo', 'tabSolo'], host: ['viewHost', 'tabHost'], join: ['viewJoin', 'tabJoin'] };
  Object.keys(map).forEach(k => {
    $(map[k][0]).style.display = k === tab ? 'block' : 'none';
    $(map[k][1]).classList.toggle('active', k === tab);
  });
}

function wireUI() {
  // Lobby
  $('tabSolo').onclick = () => switchLobbyTab('solo');
  $('tabHost').onclick = () => switchLobbyTab('host');
  $('tabJoin').onclick = () => switchLobbyTab('join');
  $('openLobbyBtn').onclick = () => openModal('lobbyModal');
  $('closeLobbyBtn').onclick = () => closeModal('lobbyModal');

  $('startSoloBtn').onclick = () => {
    launchSolo(parseInt($('soloFactions').value, 10) || 4);
  };

  $('hostRoomBtn').onclick = () => {
    isP2P = true;
    amHost = true;
    hostSeatCount = 4;
    const name = getAdmiralName();
    ensurePeer(4);
    peerEngine.myName = name;
    const code = peerEngine.initHost('');
    $('hostWaitingArea').style.display = 'block';
    $('shareLinkInput').value = `${window.location.origin}${window.location.pathname}?room=${code}`;
    updateConnectedBadge();
  };

  $('startMultiBtn').onclick = () => {
    if (!peerEngine) return;
    isP2P = true;
    amHost = true;
    myIdx = 0;
    const names = new Array(4).fill(null);
    const bots = new Array(4).fill(true);
    names[0] = getAdmiralName();
    bots[0] = false;
    peerEngine.clientConns.forEach(c => {
      const seat = c.playerIndex;
      if (seat > 0 && seat < 4) {
        names[seat] = (c.name && c.name.trim()) || `Admiral ${seat + 1}`;
        bots[seat] = false;
      }
    });
    const botNames = ['Archon Zor', 'Matriarch Syl', 'Warlord Kael'];
    let bi = 0;
    for (let i = 0; i < 4; i++) if (!names[i]) names[i] = botNames[bi++ % botNames.length];

    state = StellarRules.createInitialGameState(4, 4);
    state.players.forEach((p, i) => {
      p.name = names[i];
      p.isBot = bots[i];
    });
    lastConfig = { factions: 4, mode: 'p2p' };
    refreshFogAll();
    newGameVisualReset();
    fitCamera(true);
    closeModals();
    updateHUD();
    peerEngine.send({ type: 'MATCH_STARTED', state });
    hostAfterChange();
    showToast('Galactic War Begun', 'Multiplayer match is live across all sectors.', '🚀');
  };

  $('connectRoomBtn').onclick = () => {
    const code = $('joinRoomInput').value.trim();
    if (!code) { $('joinStatusText').textContent = 'Enter a room code first.'; return; }
    isP2P = true;
    amHost = false;
    ensurePeer(4);
    peerEngine.initJoin(code, getAdmiralName());
    $('joinStatusText').textContent = `Joining ${code.toUpperCase()}…`;
  };

  // Top bar actions
  $('endTurnBtn').onclick = () => {
    if (!isMyTurn()) return;
    sendAction({ type: 'endTurn' });
  };
  $('openTechBtn').onclick = () => openTechModal();
  $('openRulesBtn').onclick = () => openModal('rulesModal');
  $('closeTechBtn').onclick = () => closeModal('techModal');
  $('closeBuildBtn').onclick = () => closeModal('buildModal');
  $('closeRulesBtn').onclick = () => closeModal('rulesModal');

  $('playAgainBtn').onclick = () => {
    closeModal('gameOverModal');
    if (!isP2P) launchSolo(lastConfig.factions);
    else window.location.reload();
  };

  // Map tools
  $('zoomInBtn').onclick = () => {
    const { W, H } = getViewSize();
    zoomAt(camera.zoom * 1.22, W / 2, H / 2);
  };
  $('zoomOutBtn').onclick = () => {
    const { W, H } = getViewSize();
    zoomAt(camera.zoom / 1.22, W / 2, H / 2);
  };
  $('homeBtn').onclick = () => fitCamera(true);

  // Resize
  let resizeTimer = null;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      applyDpr();
      buildSkyCache();
      fitPendingResize();
    }, 120);
  });
}

function fitPendingResize() {
  if (!state) return;
  fitZoom = computeFitZoom();
  if (camera.zoom < 0.3) camera.zoom = fitZoom;
}

// ---------------------------------------------------------------------------
// 15. Toasts
// ---------------------------------------------------------------------------
function showToast(title, desc, icon = 'ℹ️') {
  const container = $('toastContainer');
  if (!container) return;
  while (container.children.length >= 3) container.removeChild(container.firstChild);
  const toast = document.createElement('div');
  toast.className = 'toast-box';
  toast.innerHTML = `
    <div style="font-size:1.25rem; line-height:1.1;">${icon}</div>
    <div style="flex:1; min-width:0;">
      <div class="toast-title">${escapeHtml(title)}</div>
      <div class="toast-desc">${escapeHtml(desc)}</div>
    </div>`;
  container.appendChild(toast);
  requestAnimationFrame(() => toast.classList.add('toast-show'));
  setTimeout(() => {
    toast.classList.remove('toast-show');
    setTimeout(() => toast.remove(), 320);
  }, 3000);
}

// ---------------------------------------------------------------------------
// 16. Render loop with FPS auto-downgrade
// ---------------------------------------------------------------------------
let lastFrame = 0;
let fpsTimer = 0;
let fpsFrames = 0;
let perfChecked = false;

function loop(now) {
  requestAnimationFrame(loop);
  const interval = 1000 / QUALITY.fpsCap;
  if (now - lastFrame < interval - 1) return;
  const dt = Math.min(0.05, (now - lastFrame) / 1000 || 0.016);
  lastFrame = now;

  if (state) updateParticles(dt);
  render(now);

  // Auto quality: if the device struggles for a while, step the quality down.
  if (!perfChecked && state) {
    fpsFrames++;
    fpsTimer += dt;
    if (fpsTimer >= 1.8) {
      const fps = fpsFrames / fpsTimer;
      fpsFrames = 0;
      fpsTimer = 0;
      if (fps < 34 && QUALITY.level !== 'low') {
        setQuality(QUALITY.level === 'high' ? 'medium' : 'low');
      } else if (fps >= 34) {
        perfChecked = true; // stable, stop checking
      }
    }
  }
}

// ---------------------------------------------------------------------------
// 17. Init
// ---------------------------------------------------------------------------
function initStellar() {
  canvas = $('hexCanvas');
  ctx = canvas.getContext('2d', { alpha: false });
  viewportEl = $('viewport');
  reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  detectInitialQuality();
  buildSkyCache();
  wireUI();
  setupInput();

  // Auto-fill room code from ?room= link
  const params = new URLSearchParams(window.location.search);
  const roomCode = params.get('room');
  if (roomCode) {
    switchLobbyTab('join');
    $('joinRoomInput').value = roomCode.slice(0, 12);
  }

  updateHUD();
  openModal('lobbyModal');
  requestAnimationFrame(loop);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initStellar);
} else {
  initStellar();
}
